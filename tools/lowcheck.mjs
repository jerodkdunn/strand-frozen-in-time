// lowcheck.mjs [area...]: the headset version must lay out the same lit walls as the full one, or the baked light lands on the wrong faces
import fs from'fs';import{generate}from'../src/core.js';import{generateArea}from'../src/area.js';import{marksIn}from'../src/marks.js';import{ShapeUtils,Vector2}from'../vendor/package/build/three.module.js';
const tri=(p,h)=>ShapeUtils.triangulateShape(p.map(q=>new Vector2(...q)),h.map(r=>r.map(q=>new Vector2(...q))));
for(const n of process.argv.slice(2)){const core=n==='core',t=fs.readFileSync(core?'dist/core.json':`data/area_${n}.json`),run=async low=>{const D=JSON.parse(t);return(core?generate:generateArea)(D,tri,{low,marks:await marksIn(core?[-560,-400,500,340]:D.box)}).B};
  const a=(await run(false)).rects,b=(await run(true)).rects;let i=0;const s=r=>[r.x,r.y,r.w,r.h].join();while(i<a.length&&i<b.length&&s(a[i])===s(b[i]))i++;const at=r=>r&&r.pts?.[0]?.map(v=>Math.round(v)).join();
  console.log(n,i===a.length&&a.length===b.length?'same '+a.length:`DIFFERS at ${i} of ${a.length}/${b.length}: ${at(a[i])} ${s(a[i])} | ${at(b[i])} ${s(b[i])}`)}
