// The statues of Parliament Square and Whitehall that come from scans, on plinths built here.
import{Frame,MAT}from'./builder.js?v=9e65f2b7';import{sign}from'./facade.js?v=9e65f2b7';
const R=Math.PI/180;
// a stack of blocks facing hd: each tier is half width, half depth at its foot and head, then its two heights above the ground
function plinth(ctx,x,y,hd,T,m,C,lines=[]){const{B,raw}=ctx,g=raw(x,y),a=hd*R,f=[Math.sin(a),Math.cos(a)],r=[f[1],-f[0]],W=(u,v)=>[x+r[0]*u+f[0]*v,y+r[1]*u+f[1]*v],V=[[-1,-1],[1,-1],[1,1],[-1,1]];B.sel(x,y,'hero');B.bake=true;B.m=m;B.c=C;B.flag=0;B.ao=1;B.emis=0;
  T.forEach(([w,d,w1,d1,h0,h1],k)=>{for(let i=0;i<4;i++){const a=V[i],b=V[(i+1)%4],A=W(a[0]*w,a[1]*d),Q=W(b[0]*w,b[1]*d),D=W(b[0]*w1,b[1]*d1),E=W(a[0]*w1,a[1]*d1),dx=Q[0]-A[0],dy=Q[1]-A[1],q=Math.hypot(dx,dy),n=[dy/q*.998,-dx/q*.998],P=(p,h,u)=>B.v(p[0],p[1],g+h,n[0],n[1],.05,u,g+h,1/2048,1/2048,h<.1?.75:1),j=[P(A,h0,-q/2),P(Q,h0,q/2),P(D,h1,q/2),P(E,h1,-q/2)];B.tri(j[0],j[1],j[2]);B.tri(j[0],j[2],j[3])}
    B.poly(V.map(a=>W(a[0]*w1,a[1]*d1)),[],g+h1,1,ctx.triF);const p=T[k-1];if(p&&(w>p[2]+.02||d>p[3]+.02))B.poly(V.map(a=>W(a[0]*w,a[1]*d)).reverse(),[],g+h0,-1,ctx.triF)});B.bake=false;
  // lettering on the front face
  for(const[t,h,z,d,w,c,back]of lines){const F=back?new Frame([W(-w,-d),W(w,-d)]):new Frame([W(w,d),W(-w,d)]);F.R=null;const q=ctx.txt?.(t,'serif');if(q){const s=Math.min(q.w/64*h/2,w*.94);sign(B,F,w-s,w+s,g+z-h/2,g+z+h/2,.012,q,c)}}
  const w=T[0][0],d=T[0][1];for(const[a,b]of[[[-w,-d],[w,-d]],[[w,-d],[w,d]],[[w,d],[-w,d]],[[-w,d],[-w,-d]]])ctx.colliders.push(['w',...W(...a),...W(...b)]);return g+T.at(-1)[5]}
export const FIGURES=[
  // Ivor Roberts-Jones, 1973: islands of Portland stone round a tall granite block
  ['churchill',-266.2,-990.4,122,[[1.75,1.75,1.75,1.75,-.2,.16],[1.42,1.42,1.42,1.42,.16,.34],[1.06,1.06,1.03,1.03,.34,2.44]],MAT.GRANITE,[150,146,140],[['CHURCHILL',.34,1.72,1.055,1,[54,50,46]]]],
  // Glynn Williams, 2007: the slate of north Wales
  ['lloydgeorge',-284.2,-996.6,140,[[.95,.95,.95,.95,-.2,.1],[.74,.74,.72,.72,.1,1.62]],MAT.PLAIN,[86,84,94],[['DAVID',.15,1.32,.742,.7,[206,204,200]],['LLOYD GEORGE',.15,1.12,.746,.7,[206,204,200]],['1863 – 1945',.11,.9,.75,.7,[206,204,200]]]],
  // Thomas Woolner, 1876
  ['palmerston',-310.2,-993.2,150,[[1.35,1.35,1.35,1.35,-.2,.3],[1.12,1.12,1.12,1.12,.3,.52],[.92,.92,.9,.9,.52,2.3],[1.02,1.02,1.08,1.08,2.3,2.48],[.9,.9,.88,.88,2.48,2.62]],MAT.GRANITE,[164,150,142],[['PALMERSTON',.2,1.5,.918,.88,[60,54,50]]]],
  // Matthew Noble, 1876
  ['peel',-325.8,-1033.6,86,[[1.4,1.4,1.4,1.4,-.2,.3],[1.16,1.16,1.16,1.16,.3,.54],[.96,.96,.94,.94,.54,2.4],[1.06,1.06,1.12,1.12,2.4,2.6],[.94,.94,.92,.92,2.6,2.76]],MAT.GRANITE,[158,150,146],[['PEEL',.26,1.6,.958,.92,[60,54,50]]]]];
export function parliament(ctx){
  // nobody stands inside a plinth
  for(const k of Object.keys(ctx.inst||{}))if(/^(p|w|people|per|walk|stand)/.test(k)&&Array.isArray(ctx.inst[k]))ctx.inst[k]=ctx.inst[k].filter(v=>!FIGURES.some(f=>Math.hypot(v[0]-f[1],v[1]-f[2])<2.2));
for(const[k,x,y,hd,...p]of FIGURES){const h=plinth(ctx,x,y,hd,...p);ctx.statues.push({k,x,y,h:h-.01,hd,s:1})}
  // John Mills's memorial to the women of the war stands on its own granite kerb in the middle of Whitehall
  const h=plinth(ctx,-246.3,-693.3,80,[[3.,1.45,3.,1.45,-.1,.12]],MAT.GRANITE,[128,126,124]);ctx.statues.push({k:'women',x:-246.3,y:-693.3,h:h-.01,hd:80,s:1});
  const a=80*R,f=[Math.sin(a),Math.cos(a)],r=[f[1],-f[0]],q=ctx.txt?.('THE WOMEN OF WORLD WAR II','serif');for(const k of[-1,1]){const d=k>0?.772:.68,W=u=>[-246.3+r[0]*u+f[0]*d*k,-693.3+r[1]*u+f[1]*d*k],F=new Frame([W(2*k),W(-2*k)]);F.R=null;ctx.B.sel(-246.3,-693.3,'hero');if(q)sign(ctx.B,F,2-Math.min(1.85,q.w/64*.17),2+Math.min(1.85,q.w/64*.17),h+1.26,h+1.6,.004,q,[196,158,84])}}
