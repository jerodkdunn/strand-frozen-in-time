// heroes_list.mjs: which building rows a landmark module draws (or clears), for every piece -> stdout JSON {piece:[row,...]}
import fs from'fs';import{generate}from'../src/core.js';import{generateArea}from'../src/area.js';import{marksIn}from'../src/marks.js';import{ShapeUtils,Vector2}from'../vendor/package/build/three.module.js';
const SG=b=>JSON.stringify([b.p,b.e,b.nh,b.rf,b.sg,b.bd,b.fs,b.rs,b.up]);
const tri=(p,h)=>ShapeUtils.triangulateShape(p.map(q=>new Vector2(...q)),h.map(r=>r.map(q=>new Vector2(...q)))),out={};console.log=console.error;
for(const n of process.argv.slice(2)){const core=n==='core',D=JSON.parse(fs.readFileSync(core?'dist/core.json':`data/area_${n}.json`)),before=D.b.map(b=>[b,SG(b)]);
  const K={},M=(await marksIn(core?[-560,-400,500,340]:D.box)).map(m=>({...m,plan:c=>{const was=D.b.map(b=>[b,SG(b),b.hero]);m.plan?.(c);const now=new Set(D.b);for(const[b,p,h]of was)if(!now.has(b)||b.hero!==h||SG(b)!==p)K[b.i]??=m.key}}));
  (core?generate:generateArea)(D,tri,{low:true,marks:M});
  const now=new Set(D.b);out[n]=before.filter(([b,p])=>b.hero||!now.has(b)||SG(b)!==p).map(([b,p])=>[b.i,JSON.parse(p)[0].slice(0,2),K[b.i]||''])}
fs.writeFileSync(process.env.OUT||"/tmp/s/shf/heroes.json",JSON.stringify(out));
