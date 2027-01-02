// The Arch (Henry Moore, 1980): travertine, 6 m high, on the east bank of the Long Water. The form is taken from the outlines of seven solved street photographs (tools/sculpt/moorearch.py).
import{MAT}from'./builder.js?v=8b7ed1b1';
const FEET=[[-.65,1.35,.55],[.35,1.35,.55],[0,-1.15,.55],[.8,-1.15,.55]],X=-3511.98,Y=-239.54;
// the spear railing beside the path, from the camera track of the photographs
const RAIL=[[-3504.6,-203],[-3503.9,-214],[-3503.4,-224],[-3502.9,-233],[-3501.2,-240],[-3498.6,-249],[-3496.2,-260]];
export function plan(c){const{D}=c;const far=p=>Math.hypot(p[0]-X,p[1]-Y)>6.5;
  if(D.pt?.tree){const k=D.pt.tree.map(far);D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  if(D.fence&&!D.fence.some(f=>f[1]===RAIL))D.fence.push([0,RAIL])}
export function build(ctx){const{B}=ctx,g=ctx.GH(X,Y);
  ctx.statues.push({k:'moorearch',fig:1,x:X,y:Y,h:g-.02,hd:180,s:1,look:[[.50,.475,.42,1],[.60,.57,.51,.7],1,120]});
  // the worn ring of bare earth about the feet
  B.sel(X,Y,'hero');B.m=MAT.PLAIN;B.c=[104,86,62];B.flag=1;const n=B.low?14:32,R=[];for(let i=0;i<n;i++){const a=i/n*2*Math.PI,r=1+.07*Math.sin(3*a+1)+.05*Math.sin(5*a);R.push([X+Math.cos(a)*2.55*r,Y+Math.sin(a)*2.6*r])}
  for(let i=0;i<n;i++){const p=R[i],q=R[(i+1)%n],v=(x,y)=>B.v(x,y,ctx.GH(x,y)+.03,0,0,1,x*.3,y*.3,0,0,1);B.tri(v(X,Y),v(...p),v(...q))}B.flag=0;
  // the two feet stop the walker
  for(const[x,y,r]of FEET)ctx.colliders.push([X+x,Y+y,r]);
}
