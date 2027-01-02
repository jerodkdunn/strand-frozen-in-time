// Boadicea and Her Daughters (Thomas Thornycroft, modelled 1856-83, cast and set up 1902; plinth by T. G. Jackson), at the north-west end of Westminster Bridge.
// Laid out from eight photographs solved together: u runs to the group's own left (east), v forward (south), y up from the top of the bronze base.
import{MAT,Frame}from'./builder.js?v=89e9b3a4';
import{sign}from'./facade.js?v=89e9b3a4';
export const HD=184.8,C=[-79.63,-966.83];
const a=HD*Math.PI/180,FW=[Math.sin(a),Math.cos(a)],LF=[-Math.cos(a),Math.sin(a)];
const W=(u,v)=>[C[0]+LF[0]*u+FW[0]*v,C[1]+LF[1]*u+FW[1]*v];
const inv=(x,y)=>{x-=C[0];y-=C[1];return[x*LF[0]+y*LF[1],x*FW[0]+y*FW[1]]};
const clear=(x,y,m=.3)=>{const[u,v]=inv(x,y);return Math.abs(u)<2.5+m&&Math.abs(v)<3.1+m};
// the granite wall that runs north from the plinth above the river stairs
const WALL=[[-81.52,-964.5],[-80.6,-954.2],[-79.55,-942.6],[-78.72,-933.4]];
const nearWall=(x,y,m)=>{for(let i=0;i<WALL.length-1;i++){const[p,q]=[WALL[i],WALL[i+1]],dx=q[0]-p[0],dy=q[1]-p[1],t=Math.max(0,Math.min(1,((x-p[0])*dx+(y-p[1])*dy)/(dx*dx+dy*dy)));if(Math.hypot(x-p[0]-dx*t-.25,y-p[1]-dy*t)<m)return true}return false};
export function plan(ctx){const{D}=ctx,bad=(x,y,m=.4)=>clear(x,y,m)||nearWall(x,y,m+.4);
  if(D.pt?.tree){const T=D.pt.tree,k=T.map(p=>!bad(p[0],p[1],1.2)&&!(clear(p[0],p[1],7)));D.pt.tree=T.filter((_,i)=>k[i]);if(D.th?.length===T.length)D.th=D.th.filter((_,i)=>k[i])}
  if(ctx.inst)for(const n of['person','lamp','bench','bin','bollard','signal','post','car','cab','bus','phone','shelter'])if(ctx.inst[n]?.filter)ctx.inst[n]=ctx.inst[n].filter(p=>!bad(p[0],p[1],n==='car'||n==='cab'||n==='bus'?1.5:.5));
  if(D.fence?.filter)D.fence=D.fence.filter(f=>{const p=f.p||f[0]||f;try{const x=p[0]?.[0]??p[0],y=p[0]?.[1]??p[1];const s=Math.abs(x)>2000?.01:1;return!bad(x*s,y*s,1)}catch{return true}})}
const G=[128,121,113];
// plan of the shaft, clockwise from the middle of the left side seen from above; both ends step forward and then bow
function ring(low){const P=[],n=low?6:14,X=2.075,Z=2.305,bx=1.575,bz=2.43,b0=1.2,s=.285,R=(b0*b0+s*s)/(2*s),half=Math.asin(b0/R);
  const end=k=>{const Q=[[X,Z],[bx,Z],[bx,bz]];for(let i=0;i<=n;i++){const t=half*(1-2*i/n);Q.push([Math.sin(t)*R,bz+s-R+Math.cos(t)*R])}Q.push([-bx,bz],[-bx,Z],[-X,Z]);return k>0?Q:Q.map(q=>[-q[0],-q[1]])};
  P.push([X,0],...end(1),[-X,0],...end(-1),[X,0]);return P}
// cut and gilded letters, following the bow
const GILT=Object.assign([176,136,62],{mt:.95}),WORN=[109.120,84.320,38.440];
function say(B,ctx,F,s,h,H,t,c=GILT,squeeze=1){const e=ctx.txt(t,'serif');if(!e)return;const w=e.w/64*H*squeeze,s0=s-w/2,br=F.breaks(s0,s0+w);
  const m=B.m,c0=B.c,f=B.flag;for(let i=0;i<br.length-1;i++){const a=br[i],b=br[i+1],q={x:e.x+e.w*(a-s0)/w-(i?1.5:0),w:e.w*(b-a)/w+(i?1.5:0)+(i<br.length-2?1.5:0)};sign(B,F,a,b,h-H/2,h+H/2,.006,{...e,...q},c)}B.m=m;B.c=c0;B.flag=f}
export function build(ctx){const{B}=ctx,low=B.low,g=Math.min(ctx.GH(...W(0,4.2)),ctx.GH(...W(-3,-3)),ctx.GH(...W(3,-3))),H=12.0,Y=y=>H+y;
  const set=(m,c)=>{B.m=m;B.c=c;B.flag=0},pts=ring(low).map(p=>W(...p)).reverse();
  B.sel(...C,'hero');const F=new Frame(pts,0,0);F.R=null;const L=F.L,M=(pr,o)=>B.mould(F,0,L,pr,{m0:1e-9,m1:1e-9,...o});
  // distance along the plan of the point nearest to (u,v)
  const S=(u,v)=>{const p=W(u,v);let b=1e9,r=0;for(let i=0;i<pts.length-1;i++){const[a,q]=[pts[i],pts[i+1]],dx=q[0]-a[0],dy=q[1]-a[1],l=Math.hypot(dx,dy),t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l/l)),d=Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t);if(d<b){b=d;r=F.S[i]+t*l}}return r};
  const J=[-1.545,-2.20],D=[70,66,61];set(MAT.PLAIN,G);B.bake=true;
  {const pr=[[0,Y(-2.80)]];for(const j of[...J].reverse())pr.push([0,Y(j-.007)],[-.012,Y(j-.002)],[-.012,Y(j+.002)],[0,Y(j+.007)]);pr.push([0,Y(-.845)]);if(low)M([[0,Y(-2.80)],[0,Y(-.845)]]);else M(pr)}
  M([[0,Y(-.845)],[.030,Y(-.843)],[.030,Y(-.812)],[.040,Y(-.806)],[.052,Y(-.778)],[.082,Y(-.744)],[.125,Y(-.716)],[.175,Y(-.702)],[.210,Y(-.698)],[.210,Y(-.664)],[.350,Y(-.658)],[.355,Y(-.652)],[.355,Y(-.532)],[.360,Y(-.527)],[.390,Y(-.524)],[.395,Y(-.518)],[.395,Y(-.425)],[.388,Y(-.418)],[-.120,Y(-.355)],[-.125,Y(-.350)],[-.125,Y(-.135)],[-.17,Y(-.130)]]);
  M([[.09,g-.6],[.09,Y(-2.93)],[.080,Y(-2.918)],[.052,Y(-2.905)],[.024,Y(-2.870)],[.006,Y(-2.825)],[0,Y(-2.80)]]);B.bake=false;
  // upright joints, staggered course by course, and the drip lines of the cornice blocks
  if(!low){set(MAT.PLAIN,D);const V=(s,a,b,d=.0025)=>B.panel(F,s-.0035,s+.0035,Y(a),Y(b),d),
    two=(u,v)=>[[u,v],[-u,-v],[-u,v],[u,-v]];
    for(const v of[-.56,.87])for(const u of[-2.075,2.075])V(S(u,v),-1.538,-.846);for(const v of[-1.83,-.46,.62,1.88])for(const u of[-2.075,2.075])V(S(u,v),-2.193,-1.552);for(const v of[-1.2,.1,1.3])for(const u of[-2.075,2.075])V(S(u,v),-2.79,-2.207);
    for(const[u,v]of two(.92,2.6))V(S(u,v),-1.538,-.846);for(const[u,v]of two(1.31,2.43))V(S(u,v),-2.79,-2.207);for(const k of[-1,1])for(const u of[-.7,.7])V(S(u,k*2.68),-2.193,-1.552);
    const c=(u,v)=>{const s=S(u,v);V(s,-.530,-.654,.3575);B.panel(F,s-.0035,s+.0035,Y(-.652),Y(-.534),.3575);B.panel(F,s-.0035,s+.0035,Y(-.517),Y(-.427),.3975);B.panel(F,s-.0035,s+.0035,Y(-.345),Y(-.14),-.1225)};
    for(const v of[-1.5,-.55,.45,1.45])for(const u of[-2.075,2.075])c(u,v);for(const k of[-1,1])for(const u of[-.45,.45])c(u,k*2.7)}
  // iron gratings under the cornice
  const grate=(u,v,w,a,b)=>{const s=S(u,v);set(MAT.PLAIN,[24,24,25]);B.panel(F,s-w/2,s+w/2,Y(a),Y(b),.003);if(low)return;set(MAT.PLAIN,[44,43,42]);const n=5;for(let i=0;i<n;i++){const y=a+(b-a)*(i+.5)/n;B.box(F,s-w/2+.01,s+w/2-.01,Y(y-.007),Y(y+.007),.003,.014,'fltrb')}for(let x=-w/2+.02;x<w/2;x+=.055)B.box(F,s+x-.004,s+x+.004,Y(a),Y(b),.003,.011,'flr')};
  grate(0,2.715,.33,-.985,-.848);grate(0,-2.715,.33,-.985,-.848);grate(-2.075,.09,.31,-1.005,-.865);grate(2.075,.09,.31,-1.005,-.865);
  // inscriptions
  {const f=S(-.125,2.715);[['BOADICEA',-1.44,.165],['(BOUDICCA)',-1.665,.125],['QUEEN OF THE ICENI',-1.84,.125],['WHO DIED A.D. 61',-2.015,.125],['AFTER LEADING HER PEOPLE',-2.315,.125],['AGAINST THE ROMAN INVADER',-2.49,.125]].forEach(([t,y,h])=>say(B,ctx,F,S(0,2.715),Y(y),h,t));
   const r=S(-2.075,0);['THIS STATUE BY THOMAS THORNYCROFT','WAS PRESENTED TO LONDON BY HIS SON','SIR JOHN ISAAC THORNYCROFT C.E.','AND PLACED HERE BY THE LONDON COUNTY COUNCIL','A.D. 1902'].forEach((t,i)=>say(B,ctx,F,r,Y(-1.62-.115*i),.088,t,WORN));
   const l=S(2.075,0);['REGIONS CAESAR NEVER KNEW','THY POSTERITY SHALL SWAY'].forEach((t,i)=>say(B,ctx,F,l,Y(-1.74-.2*i),.15,t,WORN))}
  // the bronze base
  set(MAT.PLAIN,[33,34,35]);M([[-.17,Y(-.135)],[-.165,Y(-.05)],[-.235,Y(0)]]);
  {const Q=[];for(const s of F.S.slice(0,-1)){const q=F.at(s,-.234);Q.push([q[0],q[1]])}B.poly(Q,[],Y(0),1,ctx.triF)}
  // granite parapet above the river stairs
  {const P=WALL.slice(),two=[...P].reverse(),off=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return[p[0]+dy/l*.46,p[1]-dx/l*.46]});
   set(MAT.GRANITE,G);for(let i=0;i<P.length-1;i++){B.sel((P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2,'hi');const a=P[i],b=P[i+1],g0=Math.min(ctx.GH(a[0]-.6,a[1]),ctx.GH(b[0]-.6,b[1]),ctx.GH(a[0]+1,a[1]),ctx.GH(b[0]+1,b[1]))-.4;
    for(const[p,q]of[[b,a],[off[i],off[i+1]]]){const E=new Frame([p,q]);B.mould(E,0,E.L,[[.05,g0],[.05,Y(-3.62)],[.0,Y(-3.57)],[0,Y(-2.955)],[.045,Y(-2.945)],[.045,Y(-2.80)],[.02,Y(-2.765)],[-.232,Y(-2.75)]],{m0:0,m1:0})}
    ctx.colliders.push(['w',a[0]+.0,a[1],b[0]+.0,b[1]])}}
  // nobody walks through it
  {const c=[[-2.17,-2.4],[-1.66,-2.52],[-1,-2.72],[0,-2.81],[1,-2.72],[1.66,-2.52],[2.17,-2.4],[2.17,2.4],[1.66,2.52],[1,2.72],[0,2.81],[-1,2.72],[-1.66,2.52],[-2.17,2.4]].map(p=>W(...p));c.forEach((p,i)=>{const q=c[(i+1)%c.length];ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])})}
  // the bronzes, all modelled round one origin
  const look=[[.013,.013,.013,.42],[.026,.027,.026,.5],0,280];for(const k of['boudh1','boudh2','boudwomen','boudchariot'])ctx.statues.push({k,fig:1,x:C[0],y:C[1],h:H,hd:HD,s:1,look});
}
