# Goal 16: writes keys.json, a walk with the keyboard alone through Move, a movement and a process, at 1280 by 800 and
# 380 by 719, for the picture tool (shoot.mjs): python -I keys.py
import json
view = "(window.__v = JSON.stringify(app.getView()), true)"
moved = "JSON.stringify(app.getView()) !== window.__v"
fold = "[...document.querySelectorAll('#move-section details')].find(d => d.querySelector('summary').textContent.startsWith('{}')).open"
ring = "getComputedStyle(document.activeElement).outlineStyle + ' ' + getComputedStyle(document.activeElement).outlineColor"
def walk(desktop):
    steps = [
        {"seek": "Move"}, {"key": "Enter"}, {"wait": 1500},
        {"check": "document.getElementById('btn-move').getAttribute('aria-pressed')", "label": "Move is on"},
    ]
    if desktop:
        steps += [{"seek": "How Move works"}, {"key": "Enter"}, {"check": fold.format("How Move works"), "label": "How Move works opens"}, {"key": "Enter"}]
    steps += [
        {"seek": "Walking"}, {"check": ring, "label": "focus ring on Walking"},
        {"key": "Enter"}, {"wait": 1500}, {"check": "document.activeElement.textContent", "label": "focus after choosing Walking"},
        {"key": "Enter"}, {"wait": 800}, {"check": "document.querySelector('.stride-play').getAttribute('aria-pressed')", "label": "Enter on Play plays"},
        {"key": "Enter"}, {"wait": 500}, {"check": "document.querySelector('.stride-play').getAttribute('aria-pressed')", "label": "Enter again pauses"},
        {"seek": "input#move-stride-at"}, {"check": "document.activeElement.value", "label": "stride before"},
        {"key": "ArrowRight", "times": 4}, {"wait": 400}, {"check": "document.activeElement.value", "label": "stride after four arrows"},
        {"check": view}, {"seek": "From the side"}, {"key": "Enter"}, {"wait": 1200}, {"check": moved, "label": "From the side moves the view"},
        {"seek": "About walking"}, {"key": "Space"}, {"check": fold.format("About walking"), "label": "Space opens About walking"},
        {"seek": "Leave"}, {"key": "Enter"}, {"wait": 1500}, {"check": "document.activeElement.textContent", "label": "focus after Leave"},
        {"seek": "A deep breath"}, {"key": "Enter"}, {"wait": 1500}, {"check": "document.activeElement.textContent", "label": "focus after choosing A deep breath"},
        {"check": view}, {"seek": "Go to the chest"}, {"key": "Enter"}, {"wait": 1200}, {"check": moved, "label": "Go to the chest moves the view"},
        {"seek": "Takes part"}, {"key": "Enter"}, {"check": fold.format("Takes part"), "label": "Enter opens Takes part"},
        {"seek": "Leave"}, {"key": "Enter"}, {"wait": 1500},
        {"seek": "input#move-"}, {"key": "ArrowRight", "times": 5}, {"wait": 5000},
        {"check": "document.activeElement.id + ' ' + document.activeElement.value + ' ' + document.activeElement.getAttribute('aria-valuetext')", "label": "a joint's slider by arrows"},
        {"check": view}, {"seek": "Show"}, {"key": "Enter"}, {"wait": 1200}, {"check": moved, "label": "Show moves the view"},
        {"seek": "Where the roles"}, {"key": "Enter"}, {"check": fold.format("Where the roles"), "label": "Enter opens the roles"},
        {"seek": "Rest position"}, {"key": "Enter"}, {"wait": 1500},
        {"check": "[...document.querySelectorAll('#move-sliders input[type=range]')].every(i => Number(i.value) === 0)", "label": "Rest position by Enter"},
    ]
    if not desktop:
        steps += [{"seek": "Layers", "shift": True}, {"key": "Enter"}, {"wait": 800}, {"check": "document.getElementById('app').classList.contains('panels-open')", "label": "Layers opens the drawer"}]
    return steps
plan = {"base": "http://localhost:5173/", "shots": [
    dict(name="keys-1280", width=1280, height=800, keys=walk(True), waitMs=300),
    dict(name="keys-380", width=380, height=719, keys=walk(False), waitMs=300),
]}
json.dump(plan, open('keys.json', 'w'))

# The accessibility tree, as Chrome gives it to a screen reader, with the neck bent and with a deep breath chosen.
W = "await new Promise(r=>setTimeout(r,{}));"
roles = ["status", "group", "heading", "button", "slider", "DisclosureTriangle", "combobox"]
neck = "await app.setMoveMode(true); " + W.format(1500) + " const sel=document.getElementById('move-joint'); sel.value='neck'; sel.dispatchEvent(new Event('change',{bubbles:true})); app.setJointAngle('neck','flexion',20); " + W.format(2500) + " document.querySelector('.move-help').open = true; " + W.format(300)
breath = "await app.setMoveMode(true); await app.chooseAnimation('deep-breath', 50); " + W.format(1000) + " document.querySelector('.stride-about').open = true; " + W.format(300)
json.dump({"base": "http://localhost:5173/", "shots": [
    dict(name="ax-1280-neck", width=1280, height=800, script=neck, ax=roles, waitMs=100),
    dict(name="ax-380-breath", width=380, height=719, script=breath, ax=roles, waitMs=100),
]}, open('ax.json', 'w'))
