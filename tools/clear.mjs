// clearance map around a spot: node tools/clear.mjs x y half step [lens]
import fs from'fs';import{generate}from'../src/core.js';import{ShapeUtils,Vector2}from'../vendor/package/build/three.module.js';
const tri=(p,h)=>ShapeUtils.triangulateShape(p.map(q=>new Vector2(...q)),h.map(r=>r.map(q=>new Vector2(...q))));const D=JSON.parse(fs.readFileSync('dist/core.json'));const w=console.warn;console.warn=()=>{};const G=generate(D,tri);
for(const a of process.argv.slice(2)){const[cx,cy,R,st]=a.split(',').map(Number),S=[];
 for(const[k,m]of G.B.chunks){if(/marks|ground/.test(k))continue;const p=m.pos.a,I=m.idx.a,n=m.idx.n;for(let i=0;i<n;i+=3){const v=[0,1,2].map(j=>{const o=I[i+j]*3;return[p[o],-p[o+2],p[o+1]]});if(Math.max(...v.map(q=>q[0]))<cx-R-1||Math.min(...v.map(q=>q[0]))>cx+R+1||Math.max(...v.map(q=>q[1]))<cy-R-1||Math.min(...v.map(q=>q[1]))>cy+R+1)continue;S.push(v)}}
 console.log(a,S.length,'tris; digits = clearance in 0.2 m steps, # = under 0.2');
 // slice each triangle at body heights into segments
 const seg=[];for(const v of S){const g=G.raw(cx,cy);for(const h of[.5,1,1.5,1.9]){const z=g+h,q=[];for(let i=0;i<3;i++){const A=v[i],B=v[(i+1)%3];if((A[2]-z)*(B[2]-z)<0){const t=(z-A[2])/(B[2]-A[2]);q.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}if(q.length===2)seg.push(q)}}
 for(let y=cy+R;y>=cy-R;y-=st){let l=String(y.toFixed(1)).padStart(7)+' ';for(let x=cx-R;x<=cx+R;x+=st){let d=9;for(const[A,B]of seg){const dx=B[0]-A[0],dy=B[1]-A[1],t=Math.max(0,Math.min(1,((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy||1)));d=Math.min(d,Math.hypot(x-A[0]-dx*t,y-A[1]-dy*t))}l+=d<.2?'#':Math.min(9,d/.2|0)}console.log(l)}}
