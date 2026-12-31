import fs from'fs';import{generate}from'../src/core.js';import{ShapeUtils,Vector2}from'../vendor/package/build/three.module.js';
const tri=(p,h)=>ShapeUtils.triangulateShape(p.map(q=>new Vector2(...q)),h.map(r=>r.map(q=>new Vector2(...q))));
const D=JSON.parse(fs.readFileSync('dist/core.json'));const t=Date.now();const G=generate(D,tri);
const s={};for(const[k,m]of G.B.chunks){const q=k.split('|')[0];s[q]??={n:0,t:0,v:0};s[q].n++;s[q].t+=m.tris;s[q].v+=m.nv}
console.log(Date.now()-t,'ms',s,'signs',G.signs.length,'atlas y',G.B.shy+G.B.shh,'rects',G.B.rects.length,'bakeTris',G.B.bakeTris.length/9|0);
