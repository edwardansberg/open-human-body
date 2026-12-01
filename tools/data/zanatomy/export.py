# Exports the parts this project takes from Z-Anatomy. Run by Blender:
#
#   blender --background --factory-startup --disable-autoexec <Startup.blend> \
#       --python tools/data/zanatomy/export.py -- <output directory>
#
# Taken: the lobes of the lungs, the nerves that leave the head or lie outside
# it, and the spinal cord with its roots and ganglia. Not taken: anything of
# the inner ear and the kidney, which Z-Anatomy adapted from models that allow
# no commercial use; and everything BodyParts3D already has.
#
# Output: one OBJ file per part, in Z-Anatomy's own coordinates (metres, z
# up); for the fit onto the BodyParts3D body, the points of every bone and of
# a few organs as "anchors" (they are measured, not published); and
# manifest.json, which lists both. Scripts inside the .blend file are not run.
import json
import os
import re
import sys

import bpy
from mathutils import Vector

out_dir = sys.argv[sys.argv.index("--") + 1]
os.makedirs(out_dir, exist_ok=True)

OUTSIDE_HEAD = {"Neck", "Trunk", "Thorax", "Abdomen", "Pelvis", "Back", "Left upper limb", "Right upper limb", "Left lower limb", "Right lower limb"}
NERVE_COLLECTIONS = {"Nerves", "Peripheral nervous system"}
# Names that belong to the inner ear model, whose licence allows no commercial use.
NOT_TAKEN = re.compile(r"cochlea|vestibul|semicircular|ampulla|saccul|utric|kidney|renal", re.I)
# Labels, lines and insertion areas of the atlas carry these suffixes.
HELPER_SUFFIX = re.compile(r"\.(j|i|t|o\d*[lr]?|e\d*[lr]?)$")
# Organs whose position helps to place the lungs. Not the kidney: it comes
# from a model that allows no commercial use.
ORGAN_ANCHORS = {"Left ventricle", "Right ventricle", "Left atrium", "Right atrium", "Diaphragm", "Trachea", "Stomach", "Spleen", "Urinary bladder"}
SPINAL = {
    "White matter of spinal cord": "cord",
    "Spinal ganglion.l": "cord",
    "Spinal ganglion.r": "cord",
}


def category_of(obj):
    name = obj.name
    if obj.type not in {"MESH", "CURVE"} or HELPER_SUFFIX.search(name) or NOT_TAKEN.search(name):
        return None
    if obj.type == "MESH" and len(obj.data.polygons) == 0:
        return None
    collections = {c.name for c in obj.users_collection}
    if name in SPINAL:
        return SPINAL[name]
    if "Lungs" in collections and obj.type == "MESH" and "lobe" in name.lower():
        return "lung"
    if collections & NERVE_COLLECTIONS:
        if re.search(r"root of spinal nerve|cauda equina", name, re.I):
            return "cord"
        if "Head" in collections and not (collections & OUTSIDE_HEAD):
            return None  # a nerve that stays inside the head
        return "nerve"
    return None


def world_box(obj):
    corners = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
    return (
        [round(min(c[k] for c in corners), 6) for k in range(3)],
        [round(max(c[k] for c in corners), 6) for k in range(3)],
    )


selected = [(obj, category_of(obj)) for obj in bpy.data.objects]
selected = [(obj, category) for obj, category in selected if category]

# Evaluation (curve bevels, modifiers) needs the objects in the view layer;
# many collections of the atlas are switched off.
scene = bpy.context.scene
staging = bpy.data.collections.new("OHB export")
scene.collection.children.link(staging)
for obj, _ in selected:
    obj.hide_viewport = False
    obj.hide_render = False
    obj.hide_set(False) if obj.name in bpy.context.view_layer.objects else None
    if obj.name not in staging.objects:
        staging.objects.link(obj)
bpy.context.view_layer.update()
depsgraph = bpy.context.evaluated_depsgraph_get()

parts = []
empty = []
used = set()
for obj, category in sorted(selected, key=lambda item: item[0].name):
    evaluated = obj.evaluated_get(depsgraph)
    mesh = bpy.data.meshes.new_from_object(evaluated, preserve_all_data_layers=False, depsgraph=depsgraph)
    mesh.calc_loop_triangles()
    if len(mesh.loop_triangles) == 0:
        empty.append(obj.name)
        bpy.data.meshes.remove(mesh)
        continue
    slug = re.sub(r"[^a-z0-9]+", "-", obj.name.lower()).strip("-")
    while slug in used:
        slug += "-x"
    used.add(slug)
    matrix = obj.matrix_world
    with open(os.path.join(out_dir, slug + ".obj"), "w", encoding="utf-8") as handle:
        handle.write("# from Z-Anatomy, CC BY-SA 4.0: " + obj.name + "\n")
        for vertex in mesh.vertices:
            p = matrix @ vertex.co
            handle.write("v %.6f %.6f %.6f\n" % (p.x, p.y, p.z))
        for triangle in mesh.loop_triangles:
            a, b, c = triangle.vertices
            handle.write("f %d %d %d\n" % (a + 1, b + 1, c + 1))
    lo, hi = world_box(obj)
    parts.append(
        {
            "file": slug + ".obj",
            "name": obj.name,
            "min": lo,
            "max": hi,
            "type": obj.type,
            "category": category,
            "collections": sorted(c.name for c in obj.users_collection if c.name != "OHB export"),
            "vertices": len(mesh.vertices),
            "triangles": len(mesh.loop_triangles),
        }
    )
    bpy.data.meshes.remove(mesh)

anchors = []
os.makedirs(os.path.join(out_dir, "anchors"), exist_ok=True)
for obj in sorted(bpy.data.objects, key=lambda o: o.name):
    if obj.type != "MESH" or len(obj.data.polygons) <= 50 or HELPER_SUFFIX.search(obj.name):
        continue
    is_bone = "1: Skeletal system" in {c.name for c in obj.users_collection}
    if not is_bone and obj.name not in ORGAN_ANCHORS:
        continue
    slug = re.sub(r"[^a-z0-9]+", "-", obj.name.lower()).strip("-")
    matrix = obj.matrix_world
    obj.data.calc_loop_triangles()
    with open(os.path.join(out_dir, "anchors", slug + ".obj"), "w", encoding="utf-8") as handle:
        for vertex in obj.data.vertices:
            p = matrix @ vertex.co
            handle.write("v %.6f %.6f %.6f\n" % (p.x, p.y, p.z))
        for triangle in obj.data.loop_triangles:
            a, b, c = triangle.vertices
            handle.write("f %d %d %d\n" % (a + 1, b + 1, c + 1))
    anchors.append({"name": obj.name, "file": "anchors/" + slug + ".obj", "kind": "bone" if is_bone else "organ"})

manifest = {
    "source": "Z-Anatomy",
    "blender": bpy.app.version_string,
    "units": "metres; x to the body's left, y to the back, z up",
    "parts": parts,
    "anchors": anchors,
    "empty": empty,
}
with open(os.path.join(out_dir, "manifest.json"), "w", encoding="utf-8") as handle:
    json.dump(manifest, handle, indent=1)
if empty:
    print("export: left out, no geometry: " + ", ".join(empty))
print("export: %d parts, %d anchors written to %s" % (len(parts), len(anchors), out_dir))
