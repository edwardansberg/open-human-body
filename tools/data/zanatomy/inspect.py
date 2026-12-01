# Lists what a Z-Anatomy .blend file contains. Run by Blender, not by Python:
#
#   blender --background --factory-startup --disable-autoexec <file.blend> \
#       --python tools/data/zanatomy/inspect.py -- <out.json>
#
# Writes one JSON file: the collections with their object counts, and every
# object with its type, collections, world bounding box and size. Nothing in
# the .blend file is run: scripts in it stay disabled.
import json
import sys

import bpy
from mathutils import Vector

out_path = sys.argv[sys.argv.index("--") + 1]


def world_box(obj):
    corners = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
    lo = [min(c[k] for c in corners) for k in range(3)]
    hi = [max(c[k] for c in corners) for k in range(3)]
    return [round(v, 5) for v in lo], [round(v, 5) for v in hi]


objects = []
for obj in bpy.data.objects:
    lo, hi = world_box(obj)
    entry = {
        "name": obj.name,
        "type": obj.type,
        "collections": [c.name for c in obj.users_collection],
        "parent": obj.parent.name if obj.parent else None,
        "min": lo,
        "max": hi,
    }
    if obj.type == "MESH":
        entry["vertices"] = len(obj.data.vertices)
        entry["polygons"] = len(obj.data.polygons)
    if obj.type == "CURVE":
        entry["splines"] = len(obj.data.splines)
        entry["bevel"] = round(obj.data.bevel_depth, 6)
    objects.append(entry)


def tree(collection, depth=0):
    return {
        "name": collection.name,
        "objects": len(collection.objects),
        "all_objects": len(collection.all_objects),
        "children": [tree(child, depth + 1) for child in collection.children],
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
