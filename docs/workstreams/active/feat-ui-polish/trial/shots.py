# Goal 16: writes the picture tool's plans, before2.json and after2.json: python -I shots.py before|after
import json, sys
W = "await new Promise(r=>setTimeout(r,{}));"
neck = "await app.setMoveMode(true); " + W.format(1500) + " const sel=document.getElementById('move-joint'); sel.value='neck'; sel.dispatchEvent(new Event('change',{bubbles:true})); " + W.format(800) + " return sel.value;"
neckMoved = "await app.setMoveMode(true); " + W.format(1500) + " app.setJointAngle('neck','flexion',25); " + W.format(1500) + " return document.getElementById('move-joint').value;"
walk = "await app.setMoveMode(true); await app.chooseAnimation('walking', 30); " + W.format(800)
deep = "await app.setMoveMode(true); await app.chooseAnimation('deep-breath', 50); " + W.format(800)
sel = "const p = app.catalog.parts.find(x => x.name.toLowerCase() === 'left femur'); app.selectById(p.id, false); " + W.format(800) + " return p.id;"
drawer = "document.getElementById('btn-panels').click(); " + W.format(800) + " return 1;"
phoneMeasure = """const R=q=>document.querySelector(q).getBoundingClientRect(); const sb=R('#sidebar'); const lis=[...document.querySelectorAll('#move-sliders > li')]; const ends=document.querySelector('.move-ends').getBoundingClientRect();
return { topbar: Math.round(R('.topbar').height), view: Math.round(R('#view').height), panel: [Math.round(sb.top), Math.round(sb.bottom)], firstEndsBottom: Math.round(ends.bottom), secondTop: Math.round(lis[1].getBoundingClientRect().top), chooser: [...document.querySelectorAll('.stride-options button')].map(b=>Math.round(b.getBoundingClientRect().height)), show: Math.round(document.querySelector('.move-show').getBoundingClientRect().height), scrollW: document.documentElement.scrollWidth, walkingTop: Math.round([...document.querySelectorAll('.stride-options button')][0].getBoundingClientRect().top) };"""
deskMeasure = """const head=document.getElementById('move-heading').getBoundingClientRect().top; const walk=[...document.querySelectorAll('.stride-options button')][0].getBoundingClientRect().top; const lines = e => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight));
return { walkingBelowHeading: Math.round(walk-head), titles: [...document.querySelectorAll('.move-sliders label')].map(l=>Math.round(l.getBoundingClientRect().height)), ends: [...document.querySelectorAll('.move-ends')].map(e=>Math.round(e.getBoundingClientRect().height)), panelW: Math.round(document.getElementById('sidebar').getBoundingClientRect().width), view: Math.round(document.getElementById('view').getBoundingClientRect().width) };"""
foldsOpen = "for (const d of document.querySelectorAll('#move-section details')) d.open = true; await new Promise(r=>setTimeout(r,300)); const f=document.querySelector('.move-measured, #btn-rest'); const sb=document.getElementById('sidebar'); sb.scrollTop = f.getBoundingClientRect().top - sb.getBoundingClientRect().top + sb.scrollTop - 380; await new Promise(r=>setTimeout(r,300)); return sb.scrollTop;"
def S(name,w,h,script,post=None): 
    d=dict(name=name,width=w,height=h,script=script)
    if post: d['post']=post
    return d
def shots(k):
    return [
      S(f"{k}-1280-neck",1280,800,neck,deskMeasure), S(f"{k}-1280-neck-moved",1280,800,neckMoved),
      S(f"{k}-1280-neck-moved-folds",1280,800,neckMoved,foldsOpen),
      S(f"{k}-1280-walking",1280,800,walk), S(f"{k}-1280-deep-breath",1280,800,deep),
      S(f"{k}-1280-selected",1280,800,sel),
      S(f"{k}-1024-neck",1024,640,neck,deskMeasure),
      S(f"{k}-1780x1900-neck-moved",1780,1900,neckMoved,deskMeasure),
      S(f"{k}-380-neck",380,719,neck,phoneMeasure), S(f"{k}-380-neck-moved",380,719,neckMoved),
      S(f"{k}-380-walking",380,719,walk), S(f"{k}-380-deep-breath",380,719,deep),
      S(f"{k}-380-selected",380,719,sel), S(f"{k}-380-drawer",380,719,drawer),
    ]
k=sys.argv[1]; import os
trial=os.path.dirname(os.path.abspath(__file__)).replace('\\','/')+'/'
plan={"base":"http://localhost:5173/","shots":shots(k)}
if k=='after': plan['css']=trial+'polish.css'; plan['js']=trial+'polish.js'
json.dump(plan,open(f'{k}2.json','w'))
