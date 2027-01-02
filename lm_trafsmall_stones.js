// A Conversation with Oscar Wilde (Maggi Hambling, 1998) in Adelaide Street and In the Beginning (Mike Chapman, 1999) under the portico of St Martin-in-the-Fields.
// The granite was measured from six photographs solved together (tools/fit/wilde.py), the stone block from five (tools/fit/begin.py).
import{MAT}from'./builder.js?v=bfe8897f';
import{SW,SH}from'./brands.js?v=bfe8897f';
import{place,clearing}from'./lm_trafsmall.js?v=bfe8897f';
// foot of the bench and its heading toward the head end; the wall of the churchyard and the plane tree behind it fixed both
export const WILDE={x:-228.82,y:-123.77,hd:8};
// length, kinks, heights and half widths: foot, foot slab meets seat, seat meets slope, head
const ST=[[0,.864,.196],[.649,.703,.296],[2.306,.686,.552],[3.165,1.205,.274]],TREE=[-230.9,-117.3];
const W=place(WILDE.x,WILDE.y,WILDE.hd),P=(x,y,v)=>{const q=W(-x,v);return[q[0],q[1],y]};
const fract=x=>x-Math.floor(x),hash=(i,j)=>fract(Math.sin(i*127.1+j*311.7)*43758.5453),noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,s=a*a*(3-2*a),t=b*b*(3-2*b);return(hash(i,j)*(1-s)+hash(i+1,j)*s)*(1-t)+(hash(i,j+1)*(1-s)+hash(i+1,j+1)*s)*t};
const nrm=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;return n.map(k=>k/l)};
/** one line of lettering lying in any plane: middle m, unit vectors along the line and up the letters, width w */
function line(B,e,m,r,u,w,c,H){if(!e)return;const h=H?H/2:w*64/e.w/2,n=[r[1]*u[2]-r[2]*u[1],r[2]*u[0]-r[0]*u[2],r[0]*u[1]-r[1]*u[0]],U=[(e.x+1.5)/SW,(e.x+e.w-1.5)/SW],V=[(e.y+62.5)/SH,(e.y+1.5)/SH],f=B.flag,k=B.c,o=B.m;B.m=MAT.PLAIN;B.c=c;B.flag=2;
  const i=[[0,0],[1,0],[1,1],[0,1]].map(([a,b])=>{const p=m.map((q,j)=>q+r[j]*(a-.5)*w+u[j]*(b*2-1)*h+n[j]*.0015);return B.v(...p,...n,U[a],V[b],1/2048,1/2048)});B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3]);B.flag=f;B.c=k;B.m=o}
export function stonesPlan(ctx){const{D}=ctx;
  clearing(ctx,(x,y,k)=>{if(k==='tree')return false;const dx=x-WILDE.x,dy=y-WILDE.y,a=WILDE.hd*Math.PI/180,v=dx*Math.sin(a)+dy*Math.cos(a),u=dx*Math.cos(a)-dy*Math.sin(a);return v>-.6&&v<3.8&&Math.abs(u)<1.1});
  clearing(ctx,(x,y,k)=>k!=='tree'&&Math.hypot(x-BIRTH.x,y-BIRTH.y)<1.5);
  // the plane tree by the churchyard wall stands beyond the head, not beside the seat
  const t=D.pt?.tree?.find(p=>Math.hypot(p[0]+231.16,p[1]+121.45)<.5);if(t){t[0]=TREE[0];t[1]=TREE[1]}}
function wilde(ctx){const{B}=ctx,low=B.low,g=ctx.GH(WILDE.x+.2,WILDE.y+1.6),C=.022;B.sel(WILDE.x,WILDE.y,'hero');B.m=MAT.PLAIN;B.flag=0;B.emis=0;
  // dark green granite, clouded with brown: the colour is laid on the corners of a net
  const stone=(x,y,z,k)=>{const a=noise(x*3.1+y*2.3+7,z*4.3-y*3.7),b=noise(x*9+z*5+a*5,y*9-z*6+a*4),t=Math.pow(Math.abs(a-.5)*2,.7)*.5+b*.5,v=(.72+.55*b)*k;return[(25+17*(1-t))*v,(30+15*(1-t))*v,(28+8*(1-t))*v]};
  const net=(a,b,c,d,nu,nv,k)=>{const n=nrm(a,b,c),G=[];if(low){nu=Math.ceil(nu/4);nv=Math.ceil(nv/3)}for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=i/nu,t=j/nv,p=[0,1,2].map(q=>(a[q]*(1-s)+b[q]*s)*(1-t)+(d[q]*(1-s)+c[q]*s)*t);B.c=stone(p[0]-WILDE.x,p[2]-g,p[1]-WILDE.y,k).map(x=>Math.round(Math.min(255,x)));G.push(B.v(...p,...n,p[0],p[2],1/2048,1/2048,1))}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const q=j*(nu+1)+i;B.tri(G[q],G[q+1],G[q+nu+2]);B.tri(G[q],G[q+nu+2],G[q+nu+1])}};
  const T=(i,s,d=0,e=0)=>P(s*(ST[i][2]-d),g+ST[i][1]-e,ST[i][0]),n=(a,b)=>Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.11));
  for(let i=0;i<3;i++){for(const s of[1,-1]){const a=T(i,s,0,C),b=T(i+1,s,0,C),c0=[a[0],a[1],g+.015],c1=[b[0],b[1],g+.015];s>0?net(c0,c1,b,a,n(a,b),6,1):net(c1,c0,a,b,n(a,b),6,1);const A=T(i,s,C),Q=T(i+1,s,C);s>0?net(a,b,Q,A,n(a,b),1,2.3):net(b,a,A,Q,n(a,b),1,2.3)}
    net(T(i,1,C),T(i+1,1,C),T(i+1,-1,C),T(i,-1,C),n(T(i,1),T(i+1,1)),5,1.75)}
  for(const[i,s]of[[0,-1],[3,1]]){const L=T(i,s,0,C),R=T(i,-s,0,C);net([L[0],L[1],g+.015],[R[0],R[1],g+.015],R,L,4,8,1);net(L,R,T(i,-s,C),T(i,s,C),4,1,2.2)}
  // recess at the foot
  B.c=[14,14,13];const e0=ST[0][0]+.03,e3=ST[3][0]-.03,ft=(i,s)=>P(s*(ST[i][2]-.03),g-.08,i===0?e0:i===3?e3:ST[i][0]);for(const[i,k,s,o]of[[0,1,1,1],[1,2,1,1],[2,3,1,1],[0,1,-1,-1],[1,2,-1,-1],[2,3,-1,-1],[0,0,-1,1],[3,3,1,1]]){const a=ft(i,s),b=ft(k,i===k?-s:s),m=nrm(a,b,[a[0],a[1],a[2]+1]).map(x=>x*o),id=[a,b,[b[0],b[1],g+.02],[a[0],a[1],g+.02]].map(p=>B.v(...p,...m,0,0,1/2048,1/2048));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}
  // lettering on both ends and on the slab at the foot
  const d=place(0,0,WILDE.hd),east=d(-1,0),fwd=d(0,1),INK=[134,130,118],up=[0,0,1];
  for(const[i,s,y]of[[0,1,[.078,.114,.150,.187,.224]],[3,-1,[.080,.126,.187,.245,.305]]]){const r=[east[0]*s,east[1]*s,0],w=ST[i][2]*2;['A','CONVERSATION','WITH','OSCAR WILDE','1854 ~ 1900'].forEach((t,j)=>line(B,ctx.txt(t,'hum'),P(0,g+ST[i][1]-y[j],ST[i][0]),r,up,w*[.30,.70,.34,.84,.56][j],INK))}
  const sl=(ST[1][1]-ST[0][1])/ST[1][0],l=Math.hypot(1,sl),uq=[-fwd[0]/l,-fwd[1]/l,-sl/l],rq=[-east[0],-east[1],0];['“We are all','in the gutter,','but some of us','are looking at','the stars.”'].forEach((t,j)=>{const v=.115+j*.100;line(B,ctx.txt(t,'script'),P(0,g+ST[0][1]+sl*v,v),rq,uq,[.24,.27,.33,.37,.30][j],[132,130,120])});
  const O=ST.map(s=>P(s[2],0,s[0])).concat([...ST].reverse().map(s=>P(-s[2],0,s[0])));O.forEach((p,i)=>{const q=O[(i+1)%O.length];ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])});
  const o=P(0,0,2.72);ctx.statues.push({k:'wilde',fig:1,x:o[0],y:o[1],h:g+.78,hd:WILDE.hd+180,s:1,look:[[.020,.021,.018,.5],[.085,.072,.048,.62],0,110]})}
// In the Beginning: a block of Portland stone under the portico of the church, in the bay of the great door, turned a fifth of a right angle from the line of the columns, as the gallery opposite stands in photograph 335
export const BIRTH={x:-304.10,y:-108.60,hd:198.9,h:15.55};
const Q=(x,z,h)=>{const a=(180-BIRTH.hd)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return[BIRTH.x+x*c+z*s,BIRTH.y-z*c+x*s,BIRTH.h+h]};
function beginning(ctx){const{B}=ctx,d=(x,z)=>{const a=Q(x,z,0),b=Q(0,0,0);return[a[0]-b[0],a[1]-b[1],0]},up=[0,0,1];B.sel(BIRTH.x,BIRTH.y,'hero');B.flag=0;B.emis=0;
  for(const k of['begin_block','begin_child']){const c=k==='begin_child',p=c?Q(-.20,-.17,1.40):Q(0,0,0);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h:p[2],hd:BIRTH.hd,s:1,look:c?[[.50,.445,.355,1],[.33,.28,.205,.75],1,150]:[[.385,.345,.280,1],[.240,.203,.155,.85],1,150]})}
  // the words run round the four sides: cut by hand, a plain light roman
  const INK=[98,92,79],L=(t,f,m,r,w,H,k=INK)=>line(B,ctx.txt(t,f),m,r,up,w,k,H);
  L('IN THE BEGINNING','times',Q(.5385,-.015,.992),d(0,-1),.85,.092,[62,56,46]);L('WAS THE WORD','times',Q(-.03,-.4590,.992),d(-1,0),.78,.092);L('AND THE WORD BECAME FLESH','times',Q(-.6812,.0,.975),d(0,1),.70,.080);L('& LIVED AMONG US','times',Q(.045,.4190,.992),d(1,0),.93,.092);L('St John 1:14','script',Q(.26,.4190,.895),d(1,0),.29,.060);
  // the step set before the east side
  const S=[[.663,.305],[.938,.305],[.938,-.314],[.663,-.314]],C=.008;B.m=MAT.PLAIN;B.c=[146,141,129];const q=(P,n)=>{const i=P.map(p=>B.v(...p,...n,p[0]+p[1],p[2],1/2048,1/2048));B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])};
  const cx=.8005,cz=-.0045,T=S.map(([x,z])=>[x-Math.sign(x-cx)*C,z-Math.sign(z-cz)*C]);
  for(let i=0;i<4;i++){const j=(i+1)%4,[a,b]=[S[i],S[j]],n=d(Math.abs(a[1]-b[1])<.01?0:Math.sign(a[0]-cx),Math.abs(a[1]-b[1])<.01?Math.sign(a[1]-cz):0);q([Q(...a,0),Q(...b,0),Q(...b,.296-C),Q(...a,.296-C)],n);q([Q(...a,.296-C),Q(...b,.296-C),Q(...T[j],.296),Q(...T[i],.296)],[n[0]*.7,n[1]*.7,.7])}
  B.c=[149,144,132];q(T.map(p=>Q(...p,.296)),[0,0,1]);
  const O=[[-.70,.417],[.537,.417],[.537,.305],[.938,.305],[.938,-.314],[.537,-.314],[.537,-.457],[-.70,-.457]].map(p=>Q(...p,0));O.forEach((p,i)=>{const r=O[(i+1)%O.length];ctx.colliders.push(['w',p[0],p[1],r[0],r[1]])})}
export function stones(ctx){wilde(ctx);beginning(ctx)}
