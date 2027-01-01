// Small monuments round Trafalgar Square: George Washington, the three admirals on the north wall, Oscar Wilde, In the Beginning.
import{MAT,Frame}from'./builder.js?v=b37083e9';
import{sign}from'./facade.js?v=b37083e9';
import{wallPlan,wall}from'./lm_trafsmall_wall.js?v=b37083e9';
import{stonesPlan,stones}from'./lm_trafsmall_stones.js?v=b37083e9';
export const WAS={x:-346.7,y:-122.2,hd:166};
// kerbed edge and back edge of the lawn he stands on (lawns.js), for its level
const LAWN=[[-362.9,-120.1],[-358.8,-118.9],[-332,-111.6],[-363.06,-120.1],[-361.12,-127.56],[-333.56,-120.16],[-331.66,-118.64],[-330.84,-117.94],[-330,-116.58],[-329.6,-114.6],[-330.4,-112.2],[-331.9,-111.5]];
/** a place with its own axes: u to the left of somebody facing heading hd, v forward */
export function place(x,y,hd){const a=hd*Math.PI/180,f=[Math.sin(a),Math.cos(a)],l=[-f[1],f[0]];return(u,v)=>[x+l[0]*u+f[0]*v,y+l[1]*u+f[1]*v]}
/** closed rectangle half u, half v, anticlockwise seen from above (so its faces look outwards), starting at the front right corner (front side first) */
export function block(W,u,v){const F=new Frame([[-u,v],[u,v],[u,-v],[-u,-v],[-u,v]].map(p=>W(...p)));F.R=null;return F}
/** letters of height H round the point s,h of a frame */
export function say(B,ctx,F,s,h,H,t,c,o={}){const e=ctx.txt(t,o.f||'serif');if(!e)return;const w=e.w/64*H*(o.k||1);sign(B,F,s-w/2,s+w/2,h-H/2,h+H/2,o.d??.003,e,c)}
export function clearing(ctx,bad,kinds=['person','lamp','bench','bin','bollard','signal','post','car','cab','bus','phone','shelter']){const{D}=ctx;
  if(D.pt?.tree){const T=D.pt.tree,k=T.map(p=>!bad(p[0],p[1],'tree'));D.pt.tree=T.filter((_,i)=>k[i]);if(D.th?.length===T.length)D.th=D.th.filter((_,i)=>k[i])}
  if(ctx.inst)for(const n of kinds)if(ctx.inst[n]?.filter)ctx.inst[n]=ctx.inst[n].filter(p=>!bad(p[0],p[1],n))}
export function plan(ctx){clearing(ctx,(x,y)=>Math.hypot(x-WAS.x,y-WAS.y)<1.3);wallPlan(ctx);stonesPlan(ctx)}
function washington(ctx){const{B}=ctx,low=B.low,W=place(WAS.x,WAS.y,WAS.hd),g=Math.max(...LAWN.map(p=>ctx.GH(...p)))+.16,H=g+1.546,Y=y=>H+y,set=(m,c)=>{B.m=m;B.c=c;B.flag=0};
  B.sel(WAS.x,WAS.y,'hero');const F=block(W,.487,.404),M=(F,pr)=>B.mould(F,0,F.L,pr,{m0:1,m1:1}),fs=F.L-.487;
  // the back comes first in the path, so find the middle of each face by its place
  const mid=(u,v)=>{const p=W(u,v);let b=1e9,r=0;for(let s=0;s<F.L;s+=.01){const q=F.at(s,0),d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<b){b=d;r=s}}return r};
  set(MAT.PLAIN,[150,140,122]);B.poly([[-.80,-.72],[.80,-.72],[.80,.72],[-.80,.72]].map(p=>W(...p)),[],g+.012,1,ctx.triF);
  B.bake=true;set(MAT.PLAIN,[206,201,188]);M(F,[[.166,g-.15],[.168,Y(-1.364)],[.161,Y(-1.357)],[.06,Y(-1.355)]]);M(F,[[.087,Y(-1.357)],[.091,Y(-1.142)],[.084,Y(-1.135)],[0,Y(-1.133)]]);
  set(MAT.PLAIN,[186,179,166]);M(F,[[.014,Y(-1.14)],[.0015,Y(-.139)],[-.003,Y(-.134)],[-.09,Y(-.132)]]);B.bake=false;
  const Z=block(W,.416,.334);set(MAT.PLAIN,[33,30,28]);M(Z,[[.002,Y(-.134)],[0,Y(-.04)]]);
  const f=mid(0,.404),INK=[58,54,48],G=[150,146,138];[['PRESENTED·TO·THE·PEOPLE·OF',-.345],['GREAT·BRITAIN·AND·IRELAND',-.405],['BY·THE·COMMONWEALTH·OF',-.465],['VIRGINIA·1921',-.525]].forEach(([t,y])=>say(B,ctx,F,f,Y(y),.062,t,INK,{d:.0125}));
  say(B,ctx,F,f,Y(-1.215),.056,'REDEDICATED IN HONOUR OF',G,{d:.094});say(B,ctx,F,f,Y(-1.272),.056,'OUR ENDURING FRIENDSHIP',G,{d:.094});say(B,ctx,F,f,Y(-1.45),.07,'2025',G,{d:.170});
  {const p=W(0,.334);let b=1e9,r=0;for(let s=0;s<Z.L;s+=.01){const q=Z.at(s,0),d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<b){b=d;r=s}}say(B,ctx,Z,r,Y(-.095),.070,'GEORGE WASHINGTON',[92,84,72],{d:.004})}
  const c=[[-.655,.582],[.655,.582],[.655,-.582],[-.655,-.582]].map(p=>W(...p));c.forEach((p,i)=>{const q=c[(i+1)%4];ctx.colliders.push(['w',...p,...q])});
  const look=[[.015,.0135,.012,.45],[.036,.032,.028,.5],0,280];for(const k of['washington','washhead'])ctx.statues.push({k,fig:1,x:WAS.x,y:WAS.y,h:H,hd:WAS.hd,s:1,look})}
export function build(ctx){washington(ctx);wall(ctx);stones(ctx)}
