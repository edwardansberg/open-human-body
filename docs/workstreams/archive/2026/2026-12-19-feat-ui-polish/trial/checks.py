# Goal 16: writes checks.json for the picture tool, whose scripts read the panel's names, states and focus in the page:
# python -I checks.py <out-name>. Each check's result is in results.json under "out".
import json, sys
W = "await new Promise(r=>setTimeout(r,{}));"
start = "await app.setMoveMode(true); " + W.format(1500)
neck = "const sel=document.getElementById('move-joint'); sel.value='neck'; sel.dispatchEvent(new Event('change',{bubbles:true})); " + W.format(800)
names = start + """
const st=document.getElementById('move-status'); const r={};
r.status={role:st.getAttribute('role'), display:getComputedStyle(st).display, hidden:st.hidden, text:st.textContent};
r.lead=document.querySelector('.move-lead')?.textContent;
r.help=document.querySelector('.move-help')?.textContent;
r.groups=[...document.querySelectorAll('.stride-choose')].map(g=>({role:g.getAttribute('role'), name:document.getElementById(g.getAttribute('aria-labelledby'))?.textContent, buttons:g.querySelectorAll('button').length}));
""" + neck + """
r.sliders=[...document.querySelectorAll('#move-sliders input[type=range]')].map(i=>({label:i.labels[0]?.textContent, ends:document.getElementById(i.getAttribute('aria-describedby'))?.textContent, valuetext:i.getAttribute('aria-valuetext')}));
r.shows=[...document.querySelectorAll('.move-show')].map(b=>b.getAttribute('aria-label'));
r.folds=[...document.querySelectorAll('#move-section details')].map(d=>({summary:d.querySelector(':scope > summary')?.textContent, tag:d.tagName}));
return r;"""
redraw = start + neck + """
const r={}; const find=t=>[...document.querySelectorAll('#move-section details')].find(d=>d.querySelector('summary').textContent.startsWith(t));
app.setJointAngle('neck','flexion',10); """ + W.format(1500) + """
const a=find('Where the roles'); a.open=true; """ + W.format(100) + """ a.querySelector('summary').focus();
app.setJointAngle('neck','flexion',35); """ + W.format(1500) + """
const b=find('Where the roles'); r.roles={drawnAnew:a!==b, open:b.open, focused:document.activeElement===b.querySelector('summary')};
const m=find('Where this joint turns'); m.open=true; """ + W.format(100) + """
sel.value=[...sel.options].find(o=>o.value!=='neck').value; sel.dispatchEvent(new Event('change',{bubbles:true})); """ + W.format(800) + """
sel.value='neck'; sel.dispatchEvent(new Event('change',{bubbles:true})); """ + W.format(800) + """
r.measured={open:find('Where this joint turns').open};
app.setJointAngle('neck','flexion',0); """ + W.format(1500) + """
const walk=[...document.querySelectorAll('.stride-options button')].find(b=>b.textContent==='Walking'); walk.focus(); walk.click(); """ + W.format(1500) + """
r.afterChoose={text:document.activeElement.textContent, cls:document.activeElement.className};
const leave=[...document.querySelectorAll('.stride-buttons button')].find(b=>b.textContent==='Leave'); leave.focus(); leave.click(); """ + W.format(1500) + """
r.afterLeave={text:document.activeElement.textContent, tag:document.activeElement.tagName};
await app.chooseAnimation('deep-breath', 20); """ + W.format(800) + """
const t=find('Takes part'); t.open=true; """ + W.format(100) + """ t.querySelector('summary').focus();
await app.chooseAnimation('deep-breath', 80); """ + W.format(1200) + """
const t2=find('Takes part'); r.takesPart={open:t2.open, focused:document.activeElement===t2.querySelector('summary')};
return r;"""
plan = {"base": "http://localhost:5173/", "shots": [
  dict(name="check-names-1280", width=1280, height=800, script=names),
  dict(name="check-names-380", width=380, height=719, script=names),
  dict(name="check-redraw-1280", width=1280, height=800, script=redraw),
]}
json.dump(plan, open('checks.json', 'w'))
