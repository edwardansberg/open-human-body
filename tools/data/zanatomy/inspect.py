# Lists what a Z-Anatomy .blend file contains. Run by Blender, not by Python:
#
#   blender --background --factory-startup --disable-autoexec <file.blend> \
#       --python tools/data/zanatomy/inspect.py -- <out.json>
#
# Writes one JSON file: the collections with their object counts, and every
# object with its type, collections, world bounding box and size. Nothing in
# the .blend file is run: scripts in it stay disabled.
#
# Box and size are those of the object as Blender shows it: with its
# modifiers applied and a curve turned into its tube, which is what the
# export writes. The box is the box of the points themselves; Blender's own
# bound_box is a box in the object's frame, and turned into the world's frame
# it grows, for a long thin object that lies askew to ten times its width.
import json
import sys

import bpy
import numpy as np
from mathutils import Vector

out_path = sys.argv[sys.argv.index("--") + 1]

# Evaluation needs the objects in the view layer; many collections of the
# atlas are switched off.
scene = bpy.context.scene
staging = bpy.data.collections.new("OHB inventory")
scene.collection.children.link(staging)
shaped = [obj for obj in bpy.data.objects if obj.type in {"MESH", "CURVE"}]
for obj in shaped:
    obj.hide_viewport = False
    obj.hide_render = False
    if obj.name not in staging.objects:
        staging.objects.link(obj)
bpy.context.view_layer.update()
depsgraph = bpy.context.evaluated_depsgraph_get()


def corner_box(obj):
    corners = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
    lo = [min(c[k] for c in corners) for k in range(3)]
    hi = [max(c[k] for c in corners) for k in range(3)]
    return [round(v, 5) for v in lo], [round(v, 5) for v in hi]


def measure(obj):
    """The world box, the vertices and the faces of the object as it is shown."""
    if obj.type not in {"MESH", "CURVE"}:
        lo, hi = corner_box(obj)
        return lo, hi, 0, 0
    evaluated = obj.evaluated_get(depsgraph)
    try:
        mesh = bpy.data.meshes.new_from_object(evaluated, preserve_all_data_layers=False, depsgraph=depsgraph)
    except RuntimeError:
        lo, hi = corner_box(obj)
        return lo, hi, 0, 0
    count = len(mesh.vertices)
    faces = len(mesh.polygons)
    if count == 0:
        bpy.data.meshes.remove(mesh)
        lo, hi = corner_box(obj)
        return lo, hi, 0, 0
    flat = np.empty(count * 3, dtype=np.float64)
    mesh.vertices.foreach_get("co", flat)
    bpy.data.meshes.remove(mesh)
    matrix = np.array(obj.matrix_world)
    world = flat.reshape(-1, 3) @ matrix[:3, :3].T + matrix[:3, 3]
    lo = [round(float(v), 5) for v in world.min(axis=0)]
    hi = [round(float(v), 5) for v in world.max(axis=0)]
    return lo, hi, count, faces


objects = []
for obj in bpy.data.objects:
    lo, hi, vertices, faces = measure(obj)
    entry = {
        "name": obj.name,
        "type": obj.type,
        "collections": [c.name for c in obj.users_collection if c.name != "OHB inventory"],
        "parent": obj.parent.name if obj.parent else None,
        "min": lo,
        "max": hi,
    }
    if obj.type in {"MESH", "CURVE"}:
        # As shown: after modifiers, and for a curve after its bevel.
        entry["vertices"] = vertices
        entry["polygons"] = faces
    if obj.type == "CURVE":
        entry["splines"] = len(obj.data.splines)
        entry["bevel"] = round(obj.data.bevel_depth, 6)
    objects.append(entry)


def tree(collection, depth=0):
    return {
        "name": collection.name,
        "objects": len(collection.objects),
        "all_objects": len(collection.all_objects),
        "children": [tree(child, depth + 1) for child in collection.children if child.name != "OHB inventory"],
    }


result = {
    "blender": bpy.app.version_string,
    "file": bpy.data.filepath,
    "unit_scale": bpy.context.scene.unit_settings.scale_length,
    "scenes": [{"name": s.name, "collections": tree(s.collection)} for s in bpy.data.scenes],
    "objects": objects,
}
with open(out_path, "w", encoding="utf-8") as handle:
    json.dump(result, handle)
print(f"inspect: {len(objects)} objects written to {out_path}")
