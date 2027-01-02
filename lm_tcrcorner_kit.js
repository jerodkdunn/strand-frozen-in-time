// Small tools for the crossroads at Tottenham Court Road: clear glass, shop windows, posters, makers' marks and round walls.
import{tools}from'./lm_cx_kit.js?v=bfe8897f';
import{MAT}from'./builder.js?v=bfe8897f';
import{glass,sign}from'./facade.js?v=bfe8897f';
import{putMark}from'./brands.js?v=bfe8897f';
import{MARK,WHO}from'./logos.js?v=bfe8897f';
export const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,mix=(a,b,t)=>a+(b-a)*t,sh=(c,k)=>c.map(v=>Math.min(255,v*k));
export const lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)],unit=(a,b)=>{const l=hyp(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
const h11=p=>{p=p*.1031%1;p*=p+33.33;p*=p+p;return p%1};
// numbers for the window shader: one whose room shows no curtain, one whose display is of a wanted kind
export const bare=n=>{let s=n&255;while(h11(s*2.3+5)<.8)s=(s*37+59)&255;return s};
export function kit2(ctx){
  const T=tools(ctx),{B,low,set,pl,fr,at,sel,face}=T;
  const hi=f=>{if(low)return;const k=B.kind,M=B.M;B.kind='hi';B.M=B.mesh('hi');f();B.kind=k;B.M=M};
  // clear glass on a wall
  const clear=(F,a,z,h0,h1,d,c=[150,172,172])=>{const k=B.M;B.M=B.mesh('clear');set(MAT.PLAIN,c,13);B.panel(F,a,z,h0,h1,d);B.flag=0;B.M=k};
  // a window with a room behind it
  const win=(F,a,z,h0,h1,d,t,c,s)=>{const k=B.kind,M=B.M;at(F,(a+z)/2);glass(B,F,a,z,h0,h1,d,t,s,c);B.kind=k;B.M=M;B.flag=0;B.emis=0};
  // the same, with the room's ceiling kept out of sight: an office seen from the street
  const office=(F,a,z,h0,h1,d,c,s,k=.72)=>{const q=B.kind,M0=B.M;at(F,(a+z)/2);B.M=B.mesh(B.kind==='hero'?'hglass':'glass');const m=B.m,e=B.emis,p2=B.p2;B.m=Math.min(255,Math.round((z-a)*12));B.emis=Math.min(255,Math.round((h1-h0)/k*12));B.p2=s;B.flag=4;B.c=c;const V=(u,v)=>B.fv(F,mix(a,z,u),mix(h0,h1,v),d,0,0,1,u,v*k,v?.7:.85),i=[V(0,0),V(1,0),V(1,1),V(0,1)];B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3]);B.m=m;B.emis=e;B.p2=p2;B.flag=0;B.kind=q;B.M=M0};
  const who=n=>{const q=WHO.find(w=>w[0].test(n));return q?[q[1],q[2]]:[-1,-1]};
  // a maker's mark; side 0 = the sign, 1 = the small badge
  const logo=(F,n,c,y,W,H,d,on,ink,side=0,own=1)=>{const q=who(n),i=q[side]>=0?q[side]:q[1-side];if(i<0||!MARK[i])return 0;const w=putMark(B,F,ctx,sign,i,c,y,W,H,d,on,ink,own);B.flag=0;B.emis=0;return w};
  const lit=(c,e,f)=>{set(MAT.PLAIN,c,6);B.emis=e;f();B.flag=0;B.emis=0};
  // flat shape on a wall, points [s,h]
  const shape=(F,P,d,ao=1)=>{const id=P.map(p=>B.fv(F,p[0],p[1],d,0,0,1,p[0],p[1],ao));for(const[a,b,c]of ctx.triF(P,[]))B.tri(id[a],id[b],id[c])};
  const line=(F,s,h0,h1,w,d)=>B.panel(F,s-w/2,s+w/2,h0,h1,d);
  const vert=(F,t,c,y0,H,d,col,f='sans')=>{[...t].forEach((l,i)=>{const q=ctx.txt(l,f);if(q)sign(B,F,c-q.w/128*H,c+q.w/128*H,y0-(i+1)*H*.86,y0-(i+1)*H*.86+H,d,q,col)});B.flag=0};
  const wallOff=(L,z)=>{for(let i=0;i<L.length-1;i++)T.post(L[i],L[i+1],z)};
  const glow=(x,y,h,k)=>ctx.glow?.push([x,y,h,k]);
  return{...T,ctx,hi,clear,win,office,logo,lit,shape,line,vert,wallOff,glow,sign}}
