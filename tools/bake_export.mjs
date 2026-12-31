import fs from'fs';import{generate}from'../src/core.js';import{ShapeUtils,Vector2}from'../vendor/package/build/three.module.js';
const tri=(p,h)=>ShapeUtils.triangulateShape(p.map(q=>new Vector2(...q)),h.map(r=>r.map(q=>new Vector2(...q))));
import{generateArea}from'../src/area.js';import{marksIn}from'../src/marks.js';const AN=process.argv[2]; // an area's name, or nothing for the first piece
const D=JSON.parse(fs.readFileSync(AN?`data/area_${AN}.json`:'dist/core.json')),BX=AN?D.box:[-560,-400,500,340];const G=(AN?generateArea:generate)(D,tri,{bake:true,marks:await marksIn(BX)}),B=G.B;
const nT=B.bakeTris.length/9;const L=[];
for(const l of G.inst.lamp){const h=G.GH(l[0],l[1]);L.push(l[0],h+(l[3]?5.1:7.2),-l[1],l[3]?1:1.7)}
for(const g of G.glow)L.push(g[0],g[2],-g[1],g[3]);
const EM=[];for(const[p,h0]of G.shopEm)for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1)continue;const nx=(b[1]-a[1])/l*.06,ny=-(b[0]-a[0])/l*.06;const A=[a[0]+nx,h0+.6,-(a[1]+ny)],Bb=[b[0]+nx,h0+.6,-(b[1]+ny)];EM.push(...A,...Bb,Bb[0],h0+3.2,Bb[2],...A,Bb[0],h0+3.2,Bb[2],A[0],h0+3.2,A[2])}
const R=[];const RP=[];for(const r of B.rects){R.push(r.x,r.y,r.w,r.h,r.L,r.H,r.y0,r.pts.length,RP.length/2);for(const p of r.pts)RP.push(p[0],p[1])}
// ground sample heights 0.5 m
const gw=Math.round((BX[2]-BX[0])*2),gh=Math.round((BX[3]-BX[1])*2),g=new Float32Array(gw*gh);for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)g[j*gw+i]=G.GH(BX[0]+(i+.5)*.5,BX[3]-(j+.5)*.5);
const f32=a=>Buffer.from(Float32Array.from(a).buffer);const hd=Buffer.from(Int32Array.from([nT,EM.length/9,L.length/4,R.length/9,RP.length/2,2048,2048,gw,gh]).buffer);
const T_=AN||'core';fs.writeFileSync(`data/bake-${T_}.meta`,JSON.stringify({gw,gh,x0:BX[0],y1:BX[3],rows:B.shy+B.shh}));fs.writeFileSync(AN?`data/bake-${AN}.bin`:'data/bake.bin',Buffer.concat([hd,f32(B.bakeTris),Buffer.from(Uint8Array.from(B.bakeCol)),f32(EM),f32(L),f32(R),f32(RP),Buffer.from(g.buffer)]));
console.log({nT,em:EM.length/9,lamps:L.length/4,rects:R.length/9,atlas:B.shy+B.shh});console.log(Object.fromEntries(Object.entries(G.inst).map(([k,v])=>[k,v.length])));
