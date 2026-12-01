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
import numpy as np
from mathutils import Vector

out_path = sys.argv[sys.argv.index("--") + 1]


def world_box(obj):
    # The box of the points themselves. Blender's own bound_box is a box in
    # the object's frame: turned into the world's frame it grows, for a long
    # thin object that lies askew to ten times its true width.
    points = None
    if obj.type == "MESH" and len(obj.data.vertices) > 0:
        flat = np.empty(len(obj.data.vertices) * 3, dtype=np.float64)
        obj.data.vertices.foreach_get("co", flat)
        points = flat.reshape(-1, 3)
        margin = 0.0
    elif obj.type == "CURVE":
        rows = []
        for spline in obj.data.splines:
            rows.extend(tuple(point.co)[:3] for point in spline.bezier_points)
            rows.extend(tuple(point.co)[:3] for point in spline.points)
        if rows:
            points = np.array(rows, dtype=np.float64)
        margin = obj.data.bevel_depth
    if points is None:
        corners = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
        lo = [min(c[k] for c in corners) for k in range(3)]
        hi = [max(c[k] for c in corners) for k in range(3)]
        return [round(v, 5) for v in lo], [round(v, 5) for v in hi]
    matrix = np.array(obj.matrix_world)
    world = points @ matrix[:3, :3].T + matrix[:3, 3]
    scale = float(np.abs(np.linalg.det(matrix[:3, :3])) ** (1 / 3))
    lo = world.min(axis=0) - margin * scale
    hi = world.max(axis=0) + margin * scale
    return [round(float(v), 5) for v in lo], [round(float(v), 5) for v in hi]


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
