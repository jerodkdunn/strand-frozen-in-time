// Wigmore Street: the Wigmore Hall (Bechstein Hall, T. E. Collcutt, 1901) and, across the way, Debenham & Freebody's great shop (Wallace & Gibson, 1908).
// Measured from nine street views and four openly licensed photographs; each camera was solved against surveyed corners and repeated points.
// s runs along a wall from its left-hand corner as one faces it from outside (for the shop: from its east end westward); d outward; h above sea level.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{glass,sign}from'./facade.js?v=9e65f2b7';
import{lump}from'./orders.js?v=9e65f2b7';
import{ring}from'./stmartin.js?v=9e65f2b7';
const KEY='wigmore',HALL=10331,SHOP=10455,PI=Math.PI;
let B,ctx,low,seed=7;
const set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f},k3=(c,k)=>c.map(v=>Math.min(255,v*k));
const TIL=[193,187,186],COLM=[97,102,93],CAPG=[50,58,52],BRZ=Object.assign([34,27,23],{mt:.8}),IRN=[30,34,32],GIR=[38,46,40],OAK=[70,46,31],SLT=[104,110,120],LED=[128,132,136],GLZ=[62,66,68];
const TER=[182,128,101],POR=[178,172,159],WHT=[234,232,226],RED=[102,64,54],STO=[184,166,130];
const tile=(k=1)=>set(MAT.ASHLAR,k3(TIL,k)),carv=(k=1)=>set(MAT.PLAIN,k3(TIL,k)),iron=()=>set(MAT.PLAIN,IRN),slate=()=>set(MAT.SLATE,SLT),lead=()=>set(MAT.LEAD,LED);
const terra=(k=1)=>set(MAT.BLOCK,k3(TER,k)),terc=(k=1)=>set(MAT.PLAIN,k3(TER,k)),port=(k=1)=>set(MAT.ASHLAR,k3(POR,k)),porc=(k=1)=>set(MAT.PLAIN,k3(POR,k));
const sel=(F,s,kind='hero')=>{const p=F.at(s,0);B.sel(p[0],p[1],kind)};
const baked=f=>{const b=B.bake;B.bake=true;f();B.bake=b};
const lit=(F,h0,h1,r)=>{F.R=B.rect(F.L,h1-h0,r);F.R.y0=h0;F.R.pts=F.p;return F},dark=F=>{F.R=null;return F};
const inside=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
// ---- general tools
// a flat quad between any four local points; `to` says roughly which way it looks
function quad(F,a,b,c,d,to,pl='f',ao){const u=[0,1,2].map(i=>c[i]-a[i]),v=[0,1,2].map(i=>d[i]-b[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n);if(l<1e-7)return;n=n.map(x=>x/l);if(n[0]*to[0]+n[1]*to[1]+n[2]*to[2]<0)n=n.map(x=>-x);B.q(F,a,b,c,d,n,Math.abs(n[1])>.85?'t':Math.abs(n[0])>.7?'s':pl,ao)}
// wall with rectangular holes [a,z,y0,y1]
function wall(F,a,z,y0,y1,d,H=[]){H=H.filter(q=>q[1]>a+.001&&q[0]<z-.001&&q[3]>y0+.001&&q[2]<y1-.001);const Y=[...new Set([y0,y1,...H.flatMap(q=>[q[2],q[3]])].filter(y=>y>=y0&&y<=y1))].sort((p,q)=>p-q);
  for(let i=0;i<Y.length-1;i++){const u=Y[i],v=Y[i+1];if(v-u<.003)continue;let x=a;for(const q of H.filter(q=>q[2]<=u+.001&&q[3]>=v-.001).sort((p,q)=>p[0]-q[0])){if(q[0]>x)B.panel(F,x,q[0],u,v,d);x=Math.max(x,q[1])}if(z>x)B.panel(F,x,z,u,v,d)}}
// the sides, sill and head of a square opening
function rec(F,a,z,y0,y1,d,dep,o={}){const e=d-dep,w=[.85,.5,.5,.8];B.q(F,[a,y0,d],[a,y0,e],[a,y1,e],[a,y1,d],[1,0,0],'s',w);B.q(F,[z,y0,d],[z,y0,e],[z,y1,e],[z,y1,d],[-1,0,0],'s',w);if(!o.nosill)B.q(F,[a,y0,d],[z,y0,d],[z,y0,e],[a,y0,e],[0,1,0],'t',[1,1,.6,.6]);if(!o.arch)B.q(F,[a,y1,d],[z,y1,d],[z,y1,e],[a,y1,e],[0,-1,0],'t',[.6,.6,.35,.35])}
// round or flattened arch of half width w and rise r springing at sp: soffit, and the wall up to `top`
function arch(F,c,w,r,sp,top,d,dep,n=14){if(low)n=8;for(let i=0;i<n;i++){const t=PI*(1-i/n),u=PI*(1-(i+1)/n),p=[c+Math.cos(t)*w,sp+Math.sin(t)*r],q=[c+Math.cos(u)*w,sp+Math.sin(u)*r],m=(t+u)/2;
  if(top!=null)B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],top,d],[p[0],top,d],[0,0,1],'f',[.9,.9,1,1]);if(dep){const N=[-Math.cos(m)*r,-Math.sin(m)*w,0],l=Math.hypot(...N);B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],q[1],d-dep],[p[0],p[1],d-dep],[N[0]/l,N[1]/l,0],'s',[.8,.8,.42,.42])}}}
// archivolt: bands [r0,r1,d0,d1] outward from the opening (w: width factor for flattened arches is not needed here)
const vault=(F,c,sp,bands,n=20,a0=0,a1=PI)=>{for(const[r0,r1,d0,d1]of bands)ring(B,F,c,sp,r0,r1,d0,d1,low?10:n,a0,a1)};
const mo=(F,a,z,h,d,p,o={m0:0,m1:0})=>B.mould(F,a,z,p.map(q=>[q[0]+d,q[1]+h]),o);
// grooved courses
function chan(F,a,z,y0,y1,d,n,g=.06){if(low||n<1){B.panel(F,a,z,y0,y1,d);return}const q=(y1-y0)/n,t=.028,e=d-g;for(let i=0;i<n;i++){const u=y0+i*q+(i?t:0),v=y0+(i+1)*q-(i<n-1?t:0);B.q(F,[a,u,d],[z,u,d],[z,v,d],[a,v,d],[0,0,1]);if(i<n-1){const w=v+2*t;B.q(F,[a,v,d],[z,v,d],[z,v,e],[a,v,e],[0,1,0],'t',[.95,.95,.65,.65]);B.q(F,[a,v,e],[z,v,e],[z,w,e],[a,w,e],[0,0,1],'f',[.62,.62,.5,.5]);B.q(F,[a,w,d],[z,w,d],[z,w,e],[a,w,e],[0,-1,0],'t',[.6,.6,.45,.45])}}}
const dent=(F,a,z,y0,y1,d0,d1,st,fr=.5)=>{if(low)return;const n=Math.max(1,Math.round((z-a)/st)),w=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*w;B.box(F,c-w*fr/2,c+w*fr/2,y0,y1,d0,d1,'flrb',.85)}};
// sashes: glass, with a proud wooden frame for near views
function win(F,c,w,y0,y1,d,dep,t,col,o={}){rec(F,c-w,c+w,y0,y1,d,dep,{arch:o.r,nosill:o.nosill});if(o.r)arch(F,c,w,o.r,y1,null,d,dep,o.n??10);glass(B,F,c-w,c+w,y0,y1+(o.r||0),d-dep,t,(seed=(seed*73+41)%251),col,o.r?{arch:o.r}:{})}
// carved relief: the highest of a set of rounded bosses and cords is raised from the ground, its slopes cut steep.  Items: ['o',x,y,rx,ry,depth,turn] boss, ['c',[[x,y]..],r,depth] cord, ['r',x,y,R,r,depth] ring (y upward from y0)
function relief(F,c,y0,w,h,d,L,nx,ny,sharp=.55){if(low){nx=Math.max(4,Math.round(nx*.4));ny=Math.max(4,Math.round(ny*.4))}
  const f=(x,y)=>{let m=0;for(const q of L){let v=0,z=q[5];if(q[0]==='o'){const t=q[6]||0,a=x-q[1],b=y-q[2],C=Math.cos(t),S=Math.sin(t),u=(a*C+b*S)/q[3],e=(-a*S+b*C)/q[4],g=1-u*u-e*e;if(g>0)v=Math.pow(g,sharp)*z}else if(q[0]==='r'){const e=(Math.hypot(x-q[1],y-q[2])-q[3])/q[4];if(Math.abs(e)<1)v=Math.pow(1-e*e,sharp)*z}else{z=q[3];let b=9;for(let i=0;i<q[1].length-1;i++){const[p0,p1]=q[1][i],[r0,r1]=q[1][i+1],ux=r0-p0,uy=r1-p1,t=Math.max(0,Math.min(1,((x-p0)*ux+(y-p1)*uy)/(ux*ux+uy*uy||1)));b=Math.min(b,Math.hypot(x-p0-ux*t,y-p1-uy*t))}const e=b/q[2];if(e<1)v=Math.pow(1-e*e,sharp)*z}if(v>m)m=v}return m};
  const H=[],mx=Math.max(...L.map(q=>q[0]==='c'?q[3]:q[5])),e=Math.min(w/nx,h/ny)*.5;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=(i/nx-.5)*w,y=j/ny*h;H.push([x,y,i%nx&&j%ny?f(x,y):0])}
  const V=H.map(([x,y,z])=>{const gx=(f(x+e,y)-f(x-e,y))/(2*e),gy=(f(x,y+e)-f(x,y-e))/(2*e),l=Math.hypot(gx,gy,1);return[c+x,y0+y,z,-gx/l,-gy/l,1/l,.42+.58*Math.min(1,z/(mx*.7))]}),I=[];
  const v=i=>I[i]??=B.fv(F,V[i][0],V[i][1],d+V[i][2]-.004,V[i][3],V[i][4],V[i][5],V[i][0],V[i][1],V[i][6]);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,q=[a,a+1,a+nx+2,a+nx+1];if(q.every(k=>V[k][2]<.004))continue;const[p,r,s,t]=q.map(v);if(Math.abs(V[q[0]][2]-V[q[2]][2])<Math.abs(V[q[1]][2]-V[q[3]][2])){B.tri(p,r,s);B.tri(p,s,t)}else{B.tri(p,r,t);B.tri(r,s,t)}}}
const spiral=(x,y,r,sg,a0=0,n=12,tn=1.4)=>Array.from({length:n+1},(_,i)=>{const t=i/n,R=r*(1-t*.85),a=a0+sg*t*tn*2*PI;return[x+Math.cos(a)*R,y+Math.sin(a)*R]});
// oval shield with scrolled rim, a shell above and a drop of fruit below, in a box w by h
const shield=(w,h,k=.16)=>{const a=w*.5,y=h*.5,L=[['o',0,y,a*.46,h*.22,k*.72],['c',Array.from({length:17},(_,i)=>[Math.cos(i*PI/8)*a*.52,y+Math.sin(i*PI/8)*h*.25]),a*.085,k]];
  for(const e of[-1,1])L.push(['c',spiral(e*a*.58,y+h*.24,a*.26,-e,e<0?-.5:PI+.5),a*.085,k*.85],['c',spiral(e*a*.54,y-h*.23,a*.23,e,e<0?.5:PI-.5),a*.085,k*.8],['c',[[e*a*.86,y+h*.13],[e*a*.7,y+h*.02],[e*a*.84,y-h*.13]],a*.1,k*.6],['o',e*a*.2,h*.9,a*.1,h*.06,k*.7,-e*.5],['o',e*a*.36,h*.85,a*.1,h*.055,k*.6,-e*1]);
  L.push(['o',0,h*.83,a*.17,h*.07,k*1.1],['o',0,h*.94,a*.1,h*.055,k*.75],['o',0,h*.165,a*.17,h*.05,k*.8],['o',0,h*.09,a*.12,h*.035,k*.7],['o',0,h*.035,a*.08,h*.025,k*.6]);return L};
// lion mask
const lion=(w,h)=>{const L=[['o',0,h*.5,w*.27,h*.3,.2],['o',0,h*.38,w*.13,h*.13,.3],['o',0,h*.5,w*.055,h*.17,.29],['o',-w*.13,h*.56,w*.1,h*.06,.24,.3],['o',w*.13,h*.56,w*.1,h*.06,.24,-.3],['o',-w*.08,h*.3,w*.09,h*.06,.27],['o',w*.08,h*.3,w*.09,h*.06,.27],['o',0,h*.2,w*.1,h*.06,.2]];for(let i=0;i<12;i++){const a=i*PI/6;L.push(['o',Math.cos(a)*w*.36,h*.5+Math.sin(a)*h*.38,w*.14,h*.09,.16+.03*(i%2),a])}return L};
const drop=(w,h,k=.12)=>{const L=[];for(let i=0;i<7;i++){const t=i/6,r=w*(.34+.14*Math.sin(t*PI))*(1-.35*t);L.push(['o',(i%2?1:-1)*w*.14*(1-t),h*(1-t*.9)-r*.3,r,h*.1,k*(1-.3*t),(i%2?1:-1)*.5])}L.push(['o',0,h*.03,w*.12,h*.05,k*.6]);return L};
// railing of flat uprights with a scroll in every other bay
function rail(F,a,z,y,d,h,o={}){iron();const n=Math.max(2,Math.round((z-a)/(low?.5:o.st??.13)));B.box(F,a,z,y+h-.05,y+h,d-.03,d+.03,'ftb');B.box(F,a,z,y+.05,y+.09,d-.02,d+.02,'ft');if(o.mid&&!low)B.box(F,a,z,y+h*.72,y+h*.72+.03,d-.015,d+.015,'f');
  for(let i=0;i<=n;i++){const c=a+(z-a)*i/n,t=low?.018:.011;B.box(F,c-t,c+t,y,y+h-.03,d-t,d+t,low?'f':'flr')}if(!low&&o.scroll){const m=Math.max(1,Math.round((z-a)/.55)),w=(z-a)/m;for(let i=0;i<m;i++)ring(B,F,a+(i+.5)*w,y+h*.4,w*.24,w*.24+.022,d-.012,d+.016,10)}}
const back=F=>{const G=F.rev??=new Frame([...F.p].reverse());G.R=null;return G};
// a bar between two map points [x,y,h]
function bar(a,b,r,n=5){const d=[0,1,2].map(i=>b[i]-a[i]),l=Math.hypot(...d),t=d.map(v=>v/l),u=Math.abs(t[2])>.9?[1,0,0]:[0,0,1],p=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],pl=Math.hypot(...p),q=p.map(v=>v/pl),w=[t[1]*q[2]-t[2]*q[1],t[2]*q[0]-t[0]*q[2],t[0]*q[1]-t[1]*q[0]],I=[];if(low)n=3;
  for(let i=0;i<=n;i++){const e=i*2*PI/n,c=Math.cos(e),s=Math.sin(e),N=q.map((v,k)=>v*c+w[k]*s);I.push([a,b].map(o=>B.v(o[0]+N[0]*r,o[1]+N[1]*r,o[2]+N[2]*r,...N,0,0,1/2048,1/2048,1)))}for(let i=0;i<n;i++){B.tri(I[i][0],I[i+1][0],I[i+1][1]);B.tri(I[i][0],I[i+1][1],I[i][1])}}
const P3=(F,s,h,d)=>{const p=F.at(s,d);return[p[0],p[1],h]};
// sloping map polygon [[x,y,h]..] that looks upward
function slope(P,ao=1){const a=P[0],b=P[1],c=P[2],u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>c[i]-a[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l*(n[2]<0?-1:1));const h=Math.hypot(n[0],n[1]),t=h>.05?[-n[1]/h,n[0]/h]:[1,0];const I=P.map(p=>B.v(...p,...n,p[0]*t[0]+p[1]*t[1],h>.05?p[2]/h:p[0]*-t[1]+p[1]*t[0],1/2048,1/2048,ao));for(let i=1;i<I.length-1;i++)B.tri(I[0],I[i],I[i+1])}
// ==================================================================== Debenham & Freebody
const A0=[-1744.155,739.213],TX=[-.96208,-.27277],NX=[-.27277,.96208],K=28.234,D=.67;
const sp=(s,d)=>[A0[0]+TX[0]*s+NX[0]*d,A0[1]+TX[1]*s+NX[1]*d];
const C1=sp(63.66,0),C2=[-1807.05,719],WD=[.2811,-.9597],CH=Math.hypot(C2[0]-C1[0],C2[1]-C1[1]),S2=63.66+CH,WL=66.15,W_=s=>S2+s;
const wp=s=>[C2[0]+WD[0]*s,C2[1]+WD[1]*s];
const OUT=[[-1722.28,702.31],[-1727.65,721.04],[-1737.86,718.29],[-1744.25,739.55],[-1804.88,722.36],[-1806.59,720.53],[-1806.99,718.49],[-1788.35,655.54],[-1787.87,653.92],[-1771.45,658.63],[-1768.51,659.75],[-1768.91,661.1],[-1775.34,683.04],[-1768.8,684.94],[-1769.94,688.94],[-1739.31,697.53]];
const E0=.25,WE=22.3,WF=26.2;            // start of the front; the end of the old west wall and of its last bay
const Z={g:23.6,imp:29.25,c1:33.2,m0:33.95,m1:36.1,f:36.65,cap:43.45,top:45.3};
const PV=[4.94,51.52],WC=[11.06,14.30,17.54,20.78,35.69,38.93,42.17,45.41,57.72,60.96];
// the blocks that stand forward of the wings
const BL=[[E0,9.44,D],[9.44,K-5.95,0],[K-5.95,K+5.95,D],[K+5.95,47.02,0],[47.02,56.02,D],[56.02,W_(9.3),0]];
const AR=[[4.94,2.65,29.75,D],[K-15.571,2.48,29.62,0],[K-9.061,2.48,29.62,0],[K+9.061,2.48,29.62,0],[K+15.571,2.48,29.62,0],[51.52,2.65,29.75,D],[59.34,2.48,29.62,0],[W_(4.6),2.48,29.62,0]];
const DR=(S2+63.66)/2,DW=1.02;                   // the splayed corner
// a shopfront behind an arch: dark framed fanlight, fascia, plate glass, stone step
function shopArch(F,c,w,sp,d,o={}){const q=d-.8,zf=o.zf??29.72;
  glass(B,F,c-w,c+w,zf,sp+w,q,low?0:1,(seed=(seed*73+41)%251),BRZ,{arch:w});set(MAT.PLAIN,BRZ);
  B.box(F,c-w,c+w,zf-.14,zf,q-.02,q+.16,'fbt');B.panel(F,c-w,c+w,zf-.95,zf-.14,q+.05);B.box(F,c-w,c+w,zf-1.05,zf-.95,q,q+.14,'fbt');
  const y1=zf-1.05,n=o.n??3,ps=[];for(let i=0;i<=n;i++)ps.push(c-w+2*w*i/n);for(let i=0;i<n;i++){const door=o.door===i;glass(B,F,ps[i],ps[i+1],door?24.05:24.75,y1,q-(door?.5:0),2,(seed=(seed*73+41)%251),BRZ)}
  for(let i=1;i<n;i++)B.box(F,ps[i]-.05,ps[i]+.05,24.2,y1,q-.5,q+.06,'flr');
  if(!low){for(const k of[-.5,0,.5]){const y=sp+Math.sqrt(1-k*k)*w;B.box(F,c+k*w-.045,c+k*w+.045,zf,y,q,q+.09,'flr')}B.box(F,c-w,c+w,sp+.02,sp+.1,q,q+.07,'ftb');ring(B,F,c,sp,w-.1,w,q,q+.1,16,0,PI);ring(B,F,c,sp,w*.55,w*.55+.06,q,q+.06,12,0,PI)}
  tile(.86);for(let i=0;i<n;i++)if(o.door!==i)B.box(F,ps[i],ps[i+1],Z.g,24.75,q-.3,q+.1,'ft');else B.box(F,ps[i],ps[i+1],Z.g,24.15,q-.9,q+.2,'ft');
  set(MAT.PLAIN,[40,36,34]);if(o.door!=null)for(const e of[0,1])B.q(F,[ps[o.door+e],24.1,q-.5],[ps[o.door+e],24.1,q],[ps[o.door+e],y1,q],[ps[o.door+e],y1,q-.5],[e?-1:1,0,0],'s')}
// one pier of the arcade: plinth and impost run round it into the openings
function pierTrim(F,a,z,d,o={}){const e0=o.l===0?0:.09,e1=o.r===0?0:.09;tile(.97);B.box(F,a-e0*1.4,z+e1*1.4,Z.g,24.72,d-.75,d+.16,'flrt');B.mould(F,a-e0,z+e1,[[d+.16,24.72],[d+.12,24.8],[d+.13,24.9],[d+.05,25],[d,25.08]],{m0:0,m1:0});
  B.box(F,a-e0*.6,z+e1*.6,29.22,29.3,d-.75,d+.07,'flrb');B.box(F,a-e0,z+e1,29.3,29.42,d-.75,d+.12,'flrb');B.box(F,a-e0*1.5,z+e1*1.5,29.42,29.55,d-.75,d+.19,'flrtb')}
function arcade(F){tile(.93);const H=AR.map(([c,w])=>[c-w,c+w,Z.g,Z.c1]),dr=[DR-DW,DR+DW,Z.g,28.0],cw=3.2;
  for(const[a,z,d]of BL){const h=[...H,dr,[K-cw,K+cw,Z.g,Z.c1]];sel(F,(a+z)/2);tile(.93);baked(()=>{wall(F,a,z,Z.g,Z.c1,d,h);if(d)B.box(F,a,z,Z.g,Z.top,-.05,d,'lr')})}
  for(const[c,w,s,d]of AR){sel(F,c);tile(.93);baked(()=>{arch(F,c,w,w,s,Z.c1,d,.8,16);for(const e of[-1,1])B.q(F,[c+e*w,Z.g,d],[c+e*w,Z.g,d-.8],[c+e*w,s,d-.8],[c+e*w,s,d],[-e,0,0],'s',[.85,.45,.45,.85])});
    shopArch(F,c,w,s,d,{n:w>2.6?4:3,door:c<6?0:c>50&&c<53?1:null});
    carv(.96);const r=w;vault(F,c,s,w>2.6?[[r,r+.16,d,d+.05],[r+.16,r+.36,d,d+.1],[r+.36,r+.52,d,d+.17]]:[[r,r+.2,d,d+.05],[r+.2,r+.5,d,d+.1],[r+.5,r+.66,d,d+.17]],22);
    // lion keystones
    B.box(F,c-.34,c+.34,s+w-.1,33.25,d,d+.2,'flrb');sel(F,c,'hi');relief(F,c,s+w-.12,.95,1.25,d+.2,lion(.95,1.2),18,20);sel(F,c)}
  // piers between openings
  const E=[...AR.map(([c,w,,d])=>[c-w,c+w]),[K-cw,K+cw]].sort((p,q)=>p[0]-q[0]);let x=E0;const seg=[];for(const[a,z]of E){seg.push([x,a]);x=z}seg.push([x,W_(9.3)]);
  for(const[a,z]of seg)for(const[p,q,d]of BL){const u=Math.max(a,p),v=Math.min(z,q);if(v-u<.06)continue;sel(F,(u+v)/2);if(u<DR&&v>DR){pierTrim(F,u,DR-DW,d);pierTrim(F,DR+DW,v,d);continue}pierTrim(F,u,v,d,{l:u>a+.01?0:1,r:v<z-.01?0:1})}
  // carved drops on the piers of the pavilions
  for(const c of PV)for(const e of[-1,1]){const s=c+e*3.72;sel(F,s,'hi');carv();for(const k of[-1,1]){relief(F,s+k*.66,27.2,.3,1.95,D,drop(.3,1.95,.1),8,26);B.box(F,s+k*.44-.02,s+k*.44+.02,25.6,28.3,D,D+.04,'flrtb')}relief(F,s,28.1,.85,1.1,D,shield(.85,1.1,.16),18,22)}
  for(const e of[-1,1]){const s=K+e*3.5;sel(F,s,'hi');carv();relief(F,s,26.9,.28,2.2,D,drop(.28,2.2,.1),8,26);relief(F,K+e*4.45,29.0,.7,.75,D,shield(.7,.75,.13),14,14)}
  // the splayed corner: a door with a flat hood and the street names
  sel(F,DR);tile(.9);rec(F,DR-DW,DR+DW,Z.g,28,0,.55);for(let i=0;i<2;i++)glass(B,F,DR-DW+i*DW,DR-DW+(i+1)*DW,24.7,28,-.55,2,9+i,BRZ);B.box(F,DR-DW,DR+DW,Z.g,24.7,-.9,-.4,'ft');set(MAT.PLAIN,BRZ);B.box(F,DR-DW,DR+DW,27.1,27.25,-.55,-.45,'ftb');B.box(F,DR-.05,DR+.05,24.7,28,-.55,-.46,'flr');carv();B.box(F,DR-DW-.16,DR-DW,Z.g,28.16,0,.08,'flr');B.box(F,DR+DW,DR+DW+.16,Z.g,28.16,0,.08,'flr');B.box(F,DR-DW,DR+DW,28,28.16,0,.08,'fb');
  {const t=ctx.txt('WIGMORE ST W1','sans'),u=ctx.txt('WELBECK ST W1','sans');if(t)for(const[q,s]of[[t,62.7],[u,W_(1.05)]]){set(MAT.PLAIN,[238,238,234]);B.box(F,s-.55,s+.55,28.35,28.7,.02,.05,'flrtb');sign(B,F,s-.48,s+.48,28.43,28.62,.056,q,[30,30,32])}}
  // cornice over the arcade
  for(const[a,z,d]of BL){sel(F,(a+z)/2);tile(1.02);baked(()=>mo(F,a,z,Z.c1,d,[[0,0],[.05,.03],[.07,.12],[.04,.16],[.05,.3],[.12,.34],[.3,.42],[.34,.5],[.34,.62],[.27,.66],[.05,.75],[0,.75]]))}}
// ---- the middle storey in grooved courses
const MW=[];for(const c of WC)MW.push([c-.98,c+.98,1]);for(const c of PV)MW.push([c-2.86,c-1.92,0],[c-.95,c+.95,1],[c+1.92,c+2.86,0]);for(const e of[-1,1])MW.push([K+e*4.4-.35,K+e*4.4+.35,0],[K+e*2.4-.4,K+e*2.4+.4,0]);MW.push([K-.6,K+.6,2],[DR-.72,DR+.72,0]);for(const s of[2.98,6.22])MW.push([W_(s)-.98,W_(s)+.98,1]);
function middle(F){const y0=34.0,y1=35.95;
  for(const[a,z,d]of BL){const H=MW.filter(q=>q[0]>a&&q[1]<z).sort((p,q)=>p[0]-q[0]);let x=a;tile();sel(F,(a+z)/2);baked(()=>{for(const q of[...H,[z,z]]){const br=F.breaks(x,q[0]);for(let i=0;i<br.length-1;i++)chan(F,br[i],br[i+1],Z.m0,Z.m1,d,5);x=q[1]}});
    for(const[u,v,t]of H){tile(.96);B.panel(F,u,v,y1,Z.m1,d);const s=(u+v)/2,w=(v-u)/2;win(F,s,w,t===2?33.95:y0,y1,d,.5,0,GLZ);if(t===1){carv();const p=F.at(s,d-.2);B.lathe(p[0],p[1],[[.2,y0],[.2,y0+.1],[.15,y0+.16],[.16,y0+.6],[.135,y1-.28],[.18,y1-.24],[.14,y1-.18],[.22,y1-.08],[.22,y1]],low?6:10)}
      if(!low){carv();B.box(F,u-.06,v+.06,y0-.07,y0,d,d+.07,'flrtb')}}}
  for(const[a,z,d]of BL){sel(F,(a+z)/2);tile(1.02);baked(()=>mo(F,a,z,Z.m1,d,[[0,0],[.06,.05],[.08,.15],[.2,.22],[.25,.3],[.25,.42],[.14,.47],[.05,.55],[0,.55]]))}
  // iron lamps on brackets
  for(const[s,d]of[[1.1,D],[8.9,D],[15.92,0],[K-3.45,D],[K+3.45,D],[40.55,0],[47.6,D],[55.4,D],[59.34,0],[W_(4.6),0],[W_(9.1),0]])lampB(F,s,d)}
function lampB(F,s,d){sel(F,s,'hi');iron();const P=(h,x)=>P3(F,s,h,d+x),y=35.55;B.box(F,s-.06,s+.06,y-.85,y+.25,d,d+.05,'flrtb');bar(P(y,0),P(y,1.15),.024);bar(P(y-.75,.02),P(y-.1,.95),.018);if(!low){const c=[];for(let i=0;i<=14;i++){const t=i/14,a=-PI/2+t*3.2*PI/1.3,r=.26*(1-t*.75);c.push(P(y-.34+Math.sin(a)*r,.36+Math.cos(a)*r))}for(let i=0;i<14;i++)bar(c[i],c[i+1],.014,4);bar(P(y+.25,.02),P(y+.02,.6),.014,4)}
  const p=P(0,1.1);B.lathe(p[0],p[1],[[.02,y],[.02,y-.14],[.1,y-.18],[.13,y-.26],[0,y-.25]].reverse(),8);set(MAT.PLAIN,[240,238,228]);B.lathe(p[0],p[1],[[0,y-.66],[.13,y-.61],[.2,y-.48],[.2,y-.4],[.13,y-.27],[0,y-.24]],low?6:12);ctx.glow.push([p[0],p[1],y-.45,.5])}
// ---- the two upper storeys
function pil(F,c,w,d,x){tile(1.03);sel(F,c);B.box(F,c-w/2-.07,c+w/2+.07,Z.f,Z.f+.42,d,d+x+.07,'flrt');B.mould(F,c-w/2-.05,c+w/2+.05,[[d+x+.07,Z.f+.42],[d+x+.02,Z.f+.5],[d+x+.05,Z.f+.56],[d+x,Z.f+.64]],{m0:0,m1:0});baked(()=>B.box(F,c-w/2,c+w/2,Z.f+.5,42.8,d,d+x,'flr'));carv();B.box(F,c-w/2-.03,c+w/2+.03,42.78,42.84,d,d+x+.04,'flrtb');B.box(F,c-w/2+.03,c+w/2-.03,42.84,43.3,d,d+x+.02,'flr');B.box(F,c-w/2-.1,c+w/2+.1,43.3,43.45,d,d+x+.13,'flrb');
  if(!low){sel(F,c,'hi');const L=[];for(const e of[-1,0,1])L.push(['o',e*w*.3,.2,w*.17,.2,.1],['o',e*w*.3,.36,w*.13,.07,.16]);for(const e of[-1,1])L.push(['r',e*w*.36,.4,.07,.035,.14]);relief(F,c,42.82,w*1.1,.5,d+x+.02,L,16,9);relief(F,c,41.35,w*.55,1.3,d+x,drop(w*.5,1.3,.08),8,14);
    for(const e of[-1,1])B.box(F,c+e*w*.4-.025,c+e*w*.4+.025,Z.f+.9,42.5,d+x,d+x+.03,'flrtb')}}
function bay(F,c,d){sel(F,c);carv();
  // moulded frame round the lower window, panel with an oval boss, sill, arched window
  win(F,c,.58,37.62,39.5,d,.42,0,GLZ);win(F,c,.56,40.78,42.44,d,.42,0,GLZ,{r:.56});tile();
  carv(1.03);for(const e of[-1,1]){B.box(F,c+e*.68-.1,c+e*.68+.1,37.3,39.62,d,d+.07,'flrt')}B.box(F,c-.78,c+.78,39.5,39.64,d,d+.09,'flrtb');B.box(F,c-.86,c+.86,37.44,37.62,d,d+.14,'flrtb');
  mo(F,c-.95,c+.95,40.52,d,[[0,0],[.1,.04],[.16,.12],[.16,.22],[0,.24]]);vault(F,c,42.44,[[.56,.68,d,d+.06],[.68,.8,d,d+.11]],14);for(const e of[-1,1])B.box(F,c+e*.68-.12,c+e*.68+.12,40.76,42.44,d,d+.06,'flr');B.box(F,c-.95,c-.56,42.34,42.46,d,d+.1,'flrtb');B.box(F,c+.56,c+.95,42.34,42.46,d,d+.1,'flrtb');
  B.q(F,[c-.11,42.95,d+.15],[c+.11,42.95,d+.15],[c+.16,43.36,d+.2],[c-.16,43.36,d+.2],[0,0,1]);B.box(F,c-.14,c+.14,42.95,43.36,d,d+.15,'lrb');
  if(!low){sel(F,c,'hi');carv();relief(F,c,39.66,1.3,.84,d,[['r',0,.42,.3,.05,.06],['o',0,.42,.24,.3,.1],['c',spiral(-.44,.52,.17,1,0,8,1.2),.05,.09],['c',spiral(.44,.52,.17,-1,PI,8,1.2),.05,.09],['o',-.45,.18,.17,.07,.07,.5],['o',.45,.18,.17,.07,.07,-.5]],22,14)}}
function entab(F,a,z,d,o={}){const e={m0:o.l?1:0,m1:o.r?1:0},pr=[[-.05,0],[.1,0],[.1,.13],[.14,.15],[.14,.28],[.2,.32],[.21,.4],[.08,.42],[.08,1.0],[.13,1.03],[.15,1.09],[.15,1.24],[.3,1.26],[.52,1.28],[.54,1.42],[.58,1.45],[.66,1.55],[.66,1.61],[.1,1.64],[.1,1.85],[-.3,1.85]];sel(F,(a+z)/2);tile(1.03);baked(()=>{mo(F,o.l?a+d:a,o.r?z-d:z,Z.cap,d,pr,e);if(o.l){const G=dark(new Frame([sp(a,0),sp(a,d)]));mo(G,0,G.L,Z.cap,0,pr,{m0:-1,m1:1})}if(o.r){const G=dark(new Frame([sp(z,d),sp(z,0)]));mo(G,0,G.L,Z.cap,0,pr,{m0:1,m1:-1})}});carv(1.02);dent(F,a+.05,z-.05,Z.cap+1.1,Z.cap+1.22,d+.15,d+.27,.24,.55)}
function upper(F){for(const[a,z,d]of BL){if(d)continue;const ws=WC.filter(c=>c>a&&c<z).map(c=>[c]);if(z>70)ws.push([DR],[W_(2.98)],[W_(6.22)]);
    const H=ws.flatMap(([c])=>[[c-.58,c+.58,37.62,39.5],[c-.56,c+.56,40.78,43.0]]);sel(F,(a+z)/2);tile();baked(()=>wall(F,a,z,Z.f,Z.cap,d,H));for(const[c]of ws){tile();arch(F,c,.56,.56,42.44,43.0,d,0,10);bay(F,c,d)}
    entab(F,a,z,d)}
  for(const e of[-1,1])for(const[o,w]of[[9.076,.95],[12.316,.95],[15.556,.95],[18.35,.62],[6.4,.62]])pil(F,K+e*o,w,0,.2);
  for(const[c,w]of[[56.4,.62],[59.34,.95],[62.55,.95],[W_(1.15),.95],[W_(4.6),.95],[W_(8.0),.95]])pil(F,c,w,0,.2);
  // shields on the piers of the splayed corner
  sel(F,DR,'hi');carv();for(const s of[62.55,W_(1.15)])relief(F,s,42.3,1.05,1.9,.34,shield(1.05,1.9,.2),26,40)}
// a pier of alternating quoins with a flat strip between, and a carved shield at its head running up over the cornice
function quoins(F,c,w,d){sel(F,c);const y0=Z.f,y1=Z.cap,n=16,q=(y1-y0)/n;tile();baked(()=>B.panel(F,c-w/2,c+w/2,y0,y1,d));tile(1.03);if(!low){carv(.62);for(const e of[-1,1]){const x=c+e*(w/2-.23);B.panel(F,x-.23,x+.23,y0,y1,d+.006)}tile(1.03);for(let i=0;i<n;i++)for(const e of[-1,1]){const x=c+e*(w/2-.23);B.box(F,x-.23,x+.23,y0+i*q+.025,y0+(i+1)*q-.025,d,d+.09,'flrtb')}}
  carv();sel(F,c,'hi');relief(F,c,42.45,1.3,2.05,d+.1,shield(1.3,2.05,.26),30,44)}
// giant column of green marble with a bronze-green capital
function column(F,c,d,y0,y1,r,o={}){const p=F.at(c,d),[x,y]=p;sel(F,c);carv();B.box(F,c-r*1.4,c+r*1.4,y0,y0+.16,d-r*1.4,d+r*1.4,'flrt');const b=y0+.16;baked(()=>{B.lathe(x,y,[[r*1.36,b],[r*1.4,b+.06],[r*1.34,b+.13],[r*1.14,b+.17],[r*1.12,b+.22],[r*1.22,b+.26],[r*1.16,b+.32],[r*1.02,b+.34]],20);set(MAT.PLAIN,o.c??COLM);const t=y1-r*2.55;B.lathe(x,y,[[r*1.02,b+.34],[r,b+.44],[r*.985,b+1.6],[r*.93,b+(t-b)*.6],[r*.84,t-.06],[r*.9,t-.05],[r*.9,t]],low?12:22)});
  const t=y1-r*2.55,h=r*2.55,q=r*.84;set(MAT.PLAIN,o.g??CAPG);B.lathe(x,y,[[q,t],[q*1.02,t+h*.1],[q*1.0,t+h*.4],[q*1.2,t+h*.66],[q*1.5,t+h*.84]],low?8:16);B.box(F,c-q*1.5,c+q*1.5,t+h*.86,y1,d-q*1.5,d+q*1.5,'flrb');
  if(low)return;for(let k=0;k<2;k++)for(let i=0;i<8;i++){const a=(i+k*.5)*PI/4,u=Math.cos(a),v=Math.sin(a),R=q*(1.02+k*.03),y2=t+h*(.38+k*.24),W=q*.34,m=(R,h)=>[x+u*R,y+v*R,h],T=[-v,u];const rows=[[R,t+h*.02,W],[R*1.06,t+h*.2,W*1.05],[R*1.16,y2-.03,W*.85],[R*1.42,y2+.02,W*.55],[R*1.46,y2-h*.07,W*.2]];const I=rows.map(([r1,h1,w])=>{const p=m(r1,h1);return[-1,0,1].map(e=>B.v(p[0]+T[0]*e*w-(e?u*.03:0),p[1]+T[1]*e*w-(e?v*.03:0),p[2],u*.8+T[0]*e*.5,v*.8+T[1]*e*.5,.2,0,0,1/2048,1/2048,e?.6:1))});for(let j=0;j<rows.length-1;j++)for(const e of[0,1]){B.tri(I[j][e],I[j][e+1],I[j+1][e+1]);B.tri(I[j][e],I[j+1][e+1],I[j+1][e])}}
  for(let i=0;i<4;i++){const e=i&1?1:-1,f=i&2?1:-1,c0=c+e*q*1.32,d0=d+f*q*1.32,g=F.at(c0,d0);B.lathe(g[0],g[1],[[0,t+h*.56],[q*.22,t+h*.6],[q*.3,t+h*.7],[q*.24,t+h*.8],[q*.14,t+h*.87]],7)}}
function backBays(F,c,dB,o){const H=[];for(const[x,w]of o.ws)H.push([c+x-w,c+x+w,37.55,39.7],[c+x-w,c+x+w,40.86,o.up]);sel(F,c);tile(.94);const h=o.hw;baked(()=>{wall(F,c-h,c+h,Z.f,Z.cap,dB,H)});for(const e of[-1,1])B.q(F,[c+e*h,Z.f,D],[c+e*h,Z.f,dB],[c+e*h,Z.cap,dB],[c+e*h,Z.cap,D],[-e,0,0],'s',[.9,.5,.4,.8]);
  B.q(F,[c-h,Z.f,D],[c+h,Z.f,D],[c+h,Z.f,dB],[c-h,Z.f,dB],[0,1,0],'t',[1,1,.6,.6]);B.q(F,[c-h,Z.cap,D],[c+h,Z.cap,D],[c+h,Z.cap,dB],[c-h,Z.cap,dB],[0,-1,0],'t',[.55,.55,.3,.3]);
  for(const[x,w]of o.ws)for(const[y0,y1]of[[37.55,39.7],[40.86,o.up]]){const s=c+x,r=o.ar&&w<.5&&y0<38?w:0;if(r){tile(.94);arch(F,s,w,w,y1-r,y1,dB,0,10)}win(F,s,w,y0,y1-r,dB,.3,0,GLZ,r?{r}:{});carv();B.box(F,s-w-.14,s-w,y0,y1+.14,dB,dB+.08,'flrt');B.box(F,s+w,s+w+.14,y0,y1+.14,dB,dB+.08,'flrt');B.box(F,s-w,s+w,y1,y1+.14,dB,dB+.08,'ftb');B.box(F,s-w-.2,s+w+.2,y0-.14,y0,dB,dB+.15,'flrtb')}}
// half-width w, rise r over the chord at height y: points of a segmental curve
const segc=(c,w,y,r,n)=>{const R=(w*w+r*r)/(2*r),a=Math.asin(Math.min(1,w/R)),b=w>R*.9999||r>w?PI-a:a;return Array.from({length:n+1},(_,i)=>{const t=-b+2*b*i/n;return[c+Math.sin(t)*R,y+r-R+Math.cos(t)*R]})};
// a great curved pediment: [half width, rise, y, d] outer edge, inner edge, back edge, and how deep the vault goes back
function segPed(F,c,o){const n=low?10:26,O=segc(c,o.w,o.y,o.r,n),I=segc(c,o.w-o.t,o.y,o.r-o.t,n),M=segc(c,o.w-o.t*.45,o.y,o.r-o.t*.45,n),J=segc(c,o.bw,o.y,o.br,n),d=o.d,m=[c,o.y];
  tile(1.03);baked(()=>{for(let i=0;i<n;i++){const p=j=>[j[i],j[i+1]],[a,b]=p(O),[e,f]=p(M),[g,h]=p(I),[k,l]=p(J),out=[(a[0]+b[0])/2-c,(a[1]+b[1])/2-o.y+.6,0],inn=out.map(v=>-v);
      quad(F,[...e,d],[...f,d],[...b,d+.14],[...a,d+.14],[0,0,1]);quad(F,[...g,d-.06],[...h,d-.06],[...f,d-.06],[...e,d-.06],[0,0,1]);quad(F,[...e,d],[...f,d],[...f,d-.06],[...e,d-.06],inn,'s');
      quad(F,[...g,d-.06],[...h,d-.06],[...l,o.db],[...k,o.db],[inn[0],inn[1],.3],'s',[.85,.85,.45,.45]);B.q(F,[...a,d+.14],[...b,d+.14],[b[0],b[1],o.dz],[a[0],a[1],o.dz],[0,1,0].map((v,q)=>q<2?out[q]/Math.hypot(...out):0),'t');
      quad(F,[k[0],o.y,o.db],[l[0],o.y,o.db],[...l,o.db],[...k,o.db],[0,0,1],'f',[.8,.8,.5,.5])}
    // feet of the curve
    for(const e of[-1,1]){const P=[[c+e*o.w,o.y,d+.14],[c+e*(o.w-o.t),o.y,d-.06],[c+e*o.bw,o.y,o.db],[c+e*o.w,o.y,o.dz]];quad(F,...P,[0,-1,0],'t')}});
}
function pavilion(F,c,a,z){const d=D;
  quoins(F,(a+c-3.1)/2,c-3.1-a,d);quoins(F,(z+c+3.1)/2,z-c-3.1,d);sel(F,c);
  backBays(F,c,-.15,{hw:3.1,up:43.0,ws:[[-2.4,.38],[0,.57],[2.4,.38]]});for(const e of[-1,1])column(F,c+e*1.45,.3,Z.f,Z.cap,.36);
  // little pediment on brackets over the middle window
  sel(F,c);carv();mo(F,c-.95,c+.95,39.85,-.15,[[0,0],[.1,.03],[.3,.12],[.3,.22],[0,.24]]);for(const e of[-1,1]){quad(F,[c+e*.95,40.09,.15],[c,40.5,.15],[c,40.62,.15],[c+e*.95,40.2,.15],[0,0,1]);quad(F,[c+e*.95,40.2,.15],[c,40.62,.15],[c,40.62,-.15],[c+e*.95,40.2,-.15],[0,1,0]);B.box(F,c+e*.78-.09,c+e*.78+.09,39.35,39.86,-.15,.05,'flrb')}B.q(F,[c-.9,40.09,-.02],[c+.9,40.09,-.02],[c,40.5,-.02],[c,40.5,-.02],[0,0,1],'f',[.7,.7,.7,.7]);
  // balcony on two scrolls
  carv();const y=36.65,w=1.95,pj=D+1.45;baked(()=>B.box(F,c-w,c+w,36.28,y,d,pj,'flrtb'));mo(F,c-w,c+w,36.3,pj,[[0,0],[.05,.05],[.1,.16],[.1,.3],[0,.35]]);for(const e of[-1,1]){const s=c+e*1.5,P=[[0,35.0],[.16,35.05],[.2,35.25],[.14,35.45],[.3,35.7],[.75,35.9],[1.1,35.95],[1.22,36.1],[1.2,36.28],[0,36.28]].map(q=>[q[0]+d,q[1]]);B.mould(F,s-.17,s+.17,P,{m0:0,m1:0});}
  rail(F,c-w+.06,c+w-.06,y,pj-.06,.82,{scroll:1,mid:1});for(const e of[-1,1]){const G=new Frame(e<0?[F.at(c-w+.06,pj-.06),F.at(c-w+.06,d)].map(p=>[p[0],p[1]]):[F.at(c+w-.06,d),F.at(c+w-.06,pj-.06)].map(p=>[p[0],p[1]]));G.R=null;G.ax=G.p[0][0];rail(new Frame(G.p),0,G.L,y,0,.82)}
  rail(F,c-3.05,c-1.95,y,d-.1,.62);rail(F,c+1.95,c+3.05,y,d-.1,.62);
  // entablature, breaking forward over the end piers
  entab(F,a,z,d);entab(F,a,c-3.05,d+.1,{l:a>1});entab(F,c+3.05,z,d+.1,{r:1});
  // attic pediment with its deep vault, a dark window, and a shield on top
  sel(F,c);tile(1.02);baked(()=>{B.panel(F,a,z,45.25,45.45,d+.4)});
  segPed(F,c,{w:4.54,r:3.1,y:45.3,t:.62,d:1.32,bw:3.05,br:2.2,db:.5,dz:-4.2});
  if(!low){carv(.96);const M=segc(c,4.54-.72,45.3,3.1-.72,24);for(let i=1;i<24;i++){const[x,y]=M[i];B.box(F,x-.1,x+.1,y-.06,y+.16,.66,1.22,'flrb')}}
  win(F,c,.58,45.95,46.95,.72,.16,0,GLZ);carv();for(const e of[-1,1]){B.box(F,c+e*.74-.15,c+e*.74+.15,45.6,47.1,.5,.72,'flrt');B.box(F,c+e*1.5-.17,c+e*1.5+.17,45.3,46.9,.5,.68,'flrt');if(!low){relief(F,c+e*1.5,45.5,.4,1.3,.68,drop(.4,1.3,.1),7,14);relief(F,c+e*2.15,45.4,.9,.9,.5,[['c',spiral(-e*.1,.45,.34,e,PI/2),.09,.16],['o',e*.25,.18,.2,.12,.12]],14,14)}}B.box(F,c-.9,c+.9,46.95,47.12,.5,.78,'flrtb');B.box(F,c-.9,c+.9,45.78,45.95,.5,.8,'flrtb');
  if(!low)relief(F,c,47.05,.9,.5,.52,[['o',0,.2,.3,.2,.16],['o',-.3,.12,.16,.08,.12],['o',.3,.12,.16,.08,.12]],12,8);
  B.box(F,c-.42,c+.42,48.1,48.62,.7,1.5,'flrt');sel(F,c,'hi');relief(F,c,48.05,1.3,1.5,1.5,shield(1.3,1.5,.26),28,32);relief(back(F),F.L-c,48.05,1.3,1.35,-1.28,shield(1.3,1.35,.2),14,14);}
function centre(F){const c=K,d=D,a=K-5.95,z=K+5.95;
  // ---- the great door
  sel(F,c);tile(.93);baked(()=>{for(const e of[-1,1]){const p=c+e*2.6,q=c+e*3.2;B.panel(F,Math.min(p,q),Math.max(p,q),29.55,Z.c1,d);B.q(F,[q,Z.g,d],[q,Z.g,d-1.25],[q,29.55,d-1.25],[q,29.55,d],[-e,0,0],'s',[.85,.4,.4,.85]);B.q(F,[p,29.55,d],[q,29.55,d],[q,29.55,d-1.25],[p,29.55,d-1.25],[0,-1,0],'t',[.5,.5,.3,.3])}arch(F,c,2.6,2.6,29.55,Z.c1,d,1.05,18)});
  carv();vault(F,c,29.55,[[2.6,2.74,d,d+.08],[2.74,3.0,d,d+.02],[3.0,3.16,d,d+.16]],26);if(!low){for(let i=0;i<44;i++){const t=(i+.5)/44*PI,r=2.87;lump(B,F,c+Math.cos(t)*r,29.55+Math.sin(t)*r,.075,.135,.14,d+.02,t-PI/2)}}
  for(const e of[-1,1]){B.box(F,c+e*2.9-.34,c+e*2.9+.34,29.2,29.55,d-.55,d+.1,'flrb');column(F,c+e*2.9,d-.22,24.2,29.2,.23);B.box(F,c+e*2.9-.34,c+e*2.9+.34,Z.g,24.2,d-.6,d+.12,'flrt')}
  const q=d-1.25,oak=(k=1)=>set(MAT.PLAIN,k3(OAK,k));glass(B,F,c-2.6,c+2.6,29.6,32.15,d-1.0,1,11,BRZ,{arch:2.4});oak(.7);B.panel(F,c-3.2,c+3.2,28.1,29.75,q);B.box(F,c-3.2,c+3.2,29.45,29.62,q,q+.25,'fbt');
  for(const e of[-1,1]){const m=c+e*1.3;glass(B,F,m-.95,m+.95,26.95,27.95,q-.04,0,31+e,OAK,{arch:.42});oak();B.box(F,m-1.13,m-.95,24.1,28.1,q-.05,q+.08,'flr');B.box(F,m+.95,m+1.13,24.1,28.1,q-.05,q+.08,'flr');B.panel(F,m-.95,m+.95,27.96,28.1,q);B.box(F,m-.95,m+.95,26.8,26.97,q-.05,q+.05,'ftb');
    for(let k=0;k<2;k++){const x=m-.95+k*.95;oak();B.panel(F,x,x+.95,Z.g,25.15,q-.03);B.panel(F,x,x+.95,26.55,26.82,q-.03);B.box(F,x,x+.2,25.15,26.55,q-.06,q-.03,'fr');B.box(F,x+.75,x+.95,25.15,26.55,q-.06,q-.03,'fl');glass(B,F,x+.2,x+.75,25.15,26.55,q-.07,3,41+k,OAK);if(!low){oak(1.25);B.box(F,x+.18,x+.77,24.35,25.0,q-.03,q+.01,'flrtb');set(MAT.PLAIN,[176,140,66]);B.box(F,x+(k?.06:.83),x+(k?.12:.89),25.4,26.3,q-.02,q+.05,'flrtb')}}}
  oak(.9);B.box(F,c-.17,c+.17,Z.g,28.1,q-.05,q+.1,'flr');for(const e of[-1,1]){const u=c+e*2.43,v=c+e*3.2;B.panel(F,Math.min(u,v),Math.max(u,v),Z.g,28.1,q)}tile(.85);B.box(F,c-3.2,c+3.2,Z.g,24.12,q-.3,d+.35,'ftlr');
  // slit windows with hoods and drops, and the number of the house
  for(const e of[-1,1]){const s=c+e*4.45;sel(F,s);set(MAT.PLAIN,[26,26,28]);for(const[y0,y1,w]of[[30.85,32.1,.22],[28.0,28.95,.2]]){B.panel(F,s-w,s+w,y0,y1,d+.012);carv();B.box(F,s-w-.1,s-w,y0,y1+.1,d,d+.1,'flrt');B.box(F,s+w,s+w+.1,y0,y1+.1,d,d+.1,'flrt');B.box(F,s-w,s+w,y1,y1+.1,d,d+.1,'fb');B.box(F,s-w-.18,s+w+.18,y0-.12,y0,d,d+.16,'flrtb');mo(F,s-w-.25,s+w+.25,y1+.1,d,[[0,0],[.08,.03],[.24,.12],[.24,.2],[0,.27]]);set(MAT.PLAIN,[26,26,28])}
    if(!low){sel(F,s,'hi');carv();relief(F,s,29.9,.55,.8,d,drop(.55,.8,.14),9,12);relief(F,s,32.42,.7,.5,d,[['o',0,.2,.22,.18,.16],['c',spiral(-.2,.2,.12,1,0,7,1),.04,.12],['c',spiral(.2,.2,.12,-1,PI,7,1),.04,.12]],12,9);relief(F,s,27.25,.5,.6,d,drop(.5,.6,.1),8,9);const t=ctx.txt('33','serif');sign(B,F,s-.28,s+.28,26.55,26.98,d+.02,t,[120,112,102])}}
  // ---- keystone group and balcony
  sel(F,c);carv();const pj=d+1.15;B.mould(F,c-.55,c+.55,[[d,31.7],[d+.22,31.75],[d+.3,32.0],[d+.42,32.4],[d+.85,32.75],[d+.95,32.95],[d,32.95]],{m0:0,m1:0});baked(()=>B.box(F,c-1.42,c+1.42,32.95,33.72,d,pj,'flrtb'));mo(F,c-1.42,c+1.42,33.0,pj,[[0,0],[.04,.04],[.04,.2],[.1,.28],[.14,.5],[.14,.64],[0,.72]]);
  sel(F,c,'hi');{const L=[];for(const e of[-1,1]){const c=(p,r,z)=>L.push(['c',p.map(q=>[e*q[0],q[1]]),r,z]);L.push(['o',e*.74,1.34,.13,.15,.56],['o',e*.76,1.42,.16,.1,.48]);c([[.8,1.12],[.92,.78]],.17,.5);c([[.76,1.08],[.6,.95],[.48,1.08]],.065,.56);c([[.9,1.12],[1.1,.98],[1.05,.8]],.065,.44);c([[.95,.72],[1.22,.52],[1.46,.66]],.1,.42);c([[.9,.68],[.92,.36],[1.12,.14]],.09,.46);c([[.98,1.2],[1.26,1.24],[1.5,1.0],[1.58,.8]],.1,.2);c(spiral(.45,.28,.2,-1,PI,9,1.1),.06,.4)}for(const q of L)if(q[0]==='c')q[1]=q[1].map(p=>[p[0]*.76,p[1]]);else{q[1]*=.76;q[3]*=.9}relief(F,c,31.52,2.6,1.44,d+.06,L,52,32)}relief(F,c,31.5,1.0,1.35,d+.36,shield(1.0,1.35,.24),26,30);
  rail(F,c-1.36,c+1.36,33.72,pj-.08,1.0,{scroll:1,mid:1});for(const e of[-1,1]){const p=F.at(c+e*1.36,pj-.08),r=F.at(c+e*1.36,d),G=new Frame(e<0?[[p[0],p[1]],[r[0],r[1]]]:[[r[0],r[1]],[p[0],p[1]]]);G.R=null;rail(G,0,G.L,33.72,0,1.0)}
  // door on the balcony
  sel(F,c);carv();for(const e of[-1,1]){B.box(F,c+e*.72-.12,c+e*.72+.12,33.95,36.1,d,d+.14,'flrt');B.box(F,c+e*.9-.08,c+e*.9+.08,35.7,36.15,d,d+.14,'flrtb')}B.box(F,c-.84,c+.84,35.95,36.15,d,d+.16,'flrtb');
  // ---- upper storeys behind two giant columns
  quoins(F,c-4.6,2.7,d);quoins(F,c+4.6,2.7,d);backBays(F,c,-.93,{ar:1,hw:3.25,up:42.85,ws:[[-2.35,.42],[0,.55],[2.35,.42]]});for(const e of[-1,1])column(F,c+e*1.47,.25,Z.f,Z.cap,.38);
  tile(.97);for(const e of[-1,1])baked(()=>B.box(F,c+e*1.47-.36,c+e*1.47+.36,Z.f,Z.cap,-.93,-.45,'flr'));carv();for(const e of[-1,0,1])vault(F,c+e*2.35,39.2,[[.56,.74,-.93,-.8]],12);
  // the middle window's own pediment, standing on a pair of brackets
  const pd=.1;for(const e of[-1,1]){B.box(F,c+e*.95-.16,c+e*.95+.16,36.8,39.0,-.93,pd-.2,'flr');B.box(F,c+e*.95-.22,c+e*.95+.22,38.85,39.1,-.93,pd,'flrtb')}mo(F,c-1.25,c+1.25,39.1,-.93,[[0,0],[.9,.02],[1.0,.12],[1.1,.2],[0,.26]]);segPed(F,c,{w:1.3,r:.72,y:39.36,t:.2,d:.1,bw:1.0,br:.5,db:-.3,dz:-.93});B.box(F,c-.16,c+.16,39.3,39.8,-.3,.02,'flrt');
  if(!low){sel(F,c,'hi');relief(F,c,36.95,1.9,2.0,-.12,[['c',spiral(-.72,1.6,.2,1,0,9,1.2),.07,.22],['c',spiral(.72,1.6,.2,-1,PI,9,1.2),.07,.22],['o',-.74,1.2,.1,.2,.16],['o',.74,1.2,.1,.2,.16]],26,26)}
  // shield over the balcony door, breaking up between the columns
  B.q(F,[c-1.0,36.68,d-.05],[c+1.0,36.68,d-.05],[c,37.45,d-.05],[c,37.45,d-.05],[0,0,1]);for(const e of[-1,1])quad(F,[c+e*1.15,36.66,d+.2],[c+e*1.15,36.8,d+.2],[c,37.62,d+.2],[c,37.45,d+.2],[0,0,1]),quad(F,[c+e*1.15,36.8,d+.2],[c,37.62,d+.2],[c,37.62,d-.25],[c+e*1.15,36.8,d-.25],[0,1,0]),quad(F,[c+e*1.15,36.66,d+.2],[c,37.45,d+.2],[c,37.45,d-.05],[c+e*1.15,36.66,d-.05],[0,-1,0]);B.q(F,[c-1.1,36.7,d-.25],[c+1.1,36.7,d-.25],[c,37.6,d-.25],[c,37.6,d-.25],[0,0,-1]);
  sel(F,c,'hi');relief(F,c,36.5,1.0,1.4,d+.12,shield(1.0,1.4,.24),26,34);sel(F,c);
  entab(F,a,z,d);entab(F,a,c-3.2,d+.1,{l:1});entab(F,c+3.2,z,d+.1,{r:1});for(const e of[-1,1]){tile(1.03);B.box(F,c+e*1.47-.55,c+e*1.47+.55,Z.cap+.02,Z.cap+.98,d,d+.24,'flrb')}
  // ---- the attic: two carved piers, a lunette with seated figures, and the great arched pediment
  tile();baked(()=>{for(const e of[-1,1]){const p=c+e*3.3,r=c+e*5.9,u=Math.min(p,r),v=Math.max(p,r);B.panel(F,u,v,Z.top-.1,48.3,d+.1);B.q(F,[p,45.2,d+.1],[p,45.2,-.6],[p,49.3,-.6],[p,49.3,d+.1],[-e,0,0],'s',[.9,.5,.5,.9]);B.q(F,[r,45.2,d+.1],[r,45.2,-4.4],[r,49.3,-4.4],[r,49.3,d+.1],[e,0,0],'s')}
    B.panel(F,c-3.3,c+3.3,Z.top-.1,49.4,-.25)});
  for(const e of[-1,1]){const u=c+e*4.6;tile(1.02);baked(()=>{mo(F,u-1.32+(e<0?d+.1:0),u+1.32-(e>0?d+.1:0),48.3,d+.1,[[0,0],[.06,.04],[.1,.16],[.3,.26],[.34,.42],[.44,.6],[.44,.76],[-.3,.82]],{m0:e<0?1:0,m1:e>0?1:0})});const G=dark(new Frame(e>0?[sp(c+5.92,d+.1),sp(c+5.92,-4.4)]:[sp(c-5.92,-4.4),sp(c-5.92,d+.1)]));
    // the east end of the attic looks east, the west end west: wall frames run the way round that keeps the outside on the right
    baked(()=>B.mould(G,0,G.L,[[0,48.3],[.06,48.34],[.1,48.46],[.3,48.56],[.34,48.72],[.44,48.9],[.44,49.06],[-.3,49.12]],{m0:e>0?1:0,m1:e>0?0:1}));
    carv();for(const k of[-1,1])B.box(F,u+k*1.0-.13,u+k*1.0+.13,45.2,48.3,d+.1,d+.2,'flr');sel(F,u,'hi');relief(F,u,47.45,1.15,1.75,d+.3,shield(1.15,1.75,.3),26,38);B.box(F,u-.3,u+.3,47.9,48.9,d+.1,d+.34,'flrb');relief(F,u,46.3,.9,1.1,d+.1,[['o',0,.9,.1,.14,.12],['o',0,.66,.08,.1,.1],['o',0,.48,.06,.08,.08],['c',[[-.4,.2],[-.2,.12],[0,.2],[.2,.12],[.4,.2]],.05,.07]],16,18);sel(F,c)}
  segPed(F,c,{w:5.85,r:2.75,y:49.3,t:.58,d:1.12,bw:4.5,br:2.05,db:.05,dz:-4.6});
  tile();for(const e of[-1,1]){const p=c+e*3.3,q=c+e*5.9;baked(()=>B.box(F,Math.min(p,q),Math.max(p,q),49.0,49.34,-4.5,d+.38,'flrt'))}B.box(F,c-3.3,c+3.3,49.2,49.34,-.3,.06,'fb');
  // lunette, its figures and the small keyed window
  sel(F,c);tile(.9);carv();vault(F,c,45.95,[[2.42,2.62,-.25,.3],[2.62,2.9,-.25,.45]],22);for(const e of[-1,1])B.box(F,c+e*2.66-.26,c+e*2.66+.26,45.2,45.97,-.25,.47,'flrt');B.q(F,[c-3.3,45.3,d+.1],[c+3.3,45.3,d+.1],[c+3.3,45.3,-.25],[c-3.3,45.3,-.25],[0,1,0],'t');
  glass(B,F,c-.48,c+.48,45.75,47.2,-.1,0,77,GLZ,{arch:.48});carv();B.box(F,c-.68,c-.48,45.4,46.75,-.25,.05,'flrt');B.box(F,c+.48,c+.68,45.4,46.75,-.25,.05,'flrt');vault(F,c,46.72,[[.48,.7,-.25,.05]],12);B.box(F,c-.14,c+.14,47.1,47.75,-.25,.2,'flrtb');
  carv();for(const e of[-1,1]){B.box(F,c+e*1.34-.95,c+e*1.34+.95,45.3,45.72,-.25,.4,'flrt');figure(F,c+e*1.34,45.7,e)}
  sel(F,c,'hi');arms(F,c,49.1);
  sel(F,c);carv();B.box(F,c-.35,c+.35,51.75,52.5,.5,1.35,'flrt');relief(F,c,51.5,1.5,1.35,1.34,shield(1.5,1.35,.22),20,18);relief(back(F),F.L-c,51.5,1.5,1.35,-.52,shield(1.5,1.35,.2),14,12)}
// a seated half-draped figure in high relief: turned to the window, the legs stretched out under the arch
function figure(F,s,y,e){sel(F,s,'hi');carv(1.02);const L=[],o=(x,h,a,b,z,t=0)=>L.push(['o',e*x,h,a,b,z,e*t]),c=(p,r,z)=>L.push(['c',p.map(q=>[e*q[0],q[1]]),r,z]);
  o(-.06,1.78,.115,.17,.64);o(-.03,1.84,.15,.17,.54);o(.12,1.84,.07,.08,.46);c([[-.04,1.62],[-.02,1.45]],.07,.52);                       // head, hair, neck
  c([[-.24,1.38],[.22,1.4]],.115,.56);o(-.11,1.24,.13,.13,.64);o(.12,1.25,.13,.13,.64);c([[0,1.3],[.04,.86]],.2,.54);                  // shoulders, breast, body
  c([[-.3,1.36],[-.44,1.08],[-.36,.84]],.075,.56);c([[-.36,.84],[-.1,.78]],.06,.64);c([[.27,1.38],[.48,1.14],[.72,.98]],.075,.52);o(.78,.94,.08,.06,.54); // arms
  o(.05,.68,.34,.22,.6);c([[.05,.68],[.45,.78],[.66,.66]],.19,.66);c([[.66,.66],[.78,.3],[.95,.06]],.14,.6);c([[0,.62],[.3,.5],[.42,.36]],.17,.7);c([[.42,.36],[.5,.1]],.13,.6); // lap and legs
  for(const[a,b]of[[.1,.0],[.24,.1],[.4,.22],[.56,.34]])c([[a,.62],[a+.06,.34],[b+.34,.04]],.035,.7);c([[-.3,.72],[-.34,.3],[-.22,.05]],.12,.44);c([[-.18,.66],[-.16,.3],[0,.05]],.1,.52);c([[.2,1.34],[.02,1.0],[-.24,.82]],.04,.64); // folds
  relief(F,s,y,2.1,2.2,-.24,L,54,56,.6)}
// royal arms with supporters
function arms(F,c,y){carv(1.02);const L=[['o',0,.92,.36,.5,.3],['c',Array.from({length:17},(_,i)=>[Math.cos(i*PI/8)*.43,.92+Math.sin(i*PI/8)*.56]),.07,.44],['c',[[-.36,.92],[.36,.92]],.03,.37],['c',[[0,.42],[0,1.42]],.03,.37],['o',0,1.66,.2,.13,.46],['c',[[-.2,1.78],[-.12,1.95],[0,2.0],[.12,1.95],[.2,1.78]],.045,.44],['o',0,2.05,.05,.06,.42],['c',[[-1.62,.08],[-.8,.14],[0,.24],[.8,.14],[1.62,.08]],.08,.3]];
  for(const e of[-1,1]){const c=(p,r,z)=>L.push(['c',p.map(q=>[e*q[0],q[1]]),r,z]);c([[1.08,.55],[.97,.85],[.84,1.18]],.17,.38);c([[.84,1.2],[.62,1.3],[.5,1.18]],.06,.46);c([[.86,1.05],[.66,.98],[.5,1.02]],.06,.44);c([[1.06,.56],[.84,.46],[.78,.2]],.085,.42);c([[1.12,.52],[1.22,.3],[1.06,.16]],.085,.34);c([[1.16,.5],[1.42,.62],[1.5,.95],[1.36,1.22],[1.48,1.45]],.042,.26);c([[.3,1.6],[.5,1.72],[.62,1.9]],.06,.24);
    if(e<0)L.push(['o',-.76,1.5,.14,.15,.5],['o',-.86,1.42,.2,.24,.4]);else{c([[.86,1.25],[.82,1.52]],.12,.42);c([[.82,1.56],[.64,1.44]],.075,.48);c([[.74,1.62],[.62,1.98]],.028,.44)}}
  relief(F,c,y,3.5,2.15,.04,L,84,50)}
// ---- canopy over the great door: green iron and glass
function canopyS(F){const a=K-3.02,z=K+3.02,d0=D+.08,d1=D+3.15,y0=28.68,y1=29.38;sel(F,K);const gr=(k=1)=>set(MAT.PLAIN,k3(GIR,k)),p=(s,d)=>F.at(s,d).slice(0,2),cw=dark(new Frame([p(a,d0),p(a,d1),p(z,d1),p(z,d0)]));
  gr();baked(()=>{{const q=cw;B.mould(q,0,q.L,[[-.14,y0],[.03,y0],[.06,y0+.05],[.06,y0+.12],[0,y0+.14],[0,y1-.16],[.06,y1-.13],[.12,y1-.05],[.12,y1],[-.14,y1]],{m0:0,m1:0});B.mould(back(q),0,q.L,[[.14,y0],[.14,y1]],{m0:.0001,m1:.0001})}});
  for(let i=0;i<3;i++){const s0=cw.S[i],s1=cw.S[i+1],m=(s0+s1)/2,R=.2,y=(y0+y1)/2;set(MAT.PLAIN,[176,180,168]);for(const[p,q]of[[s0+.44,m-.24],[m+.24,s1-.44]])B.panel(cw,p,q,y0+.19,y1-.2,.006);if(low)continue;gr(2.1);for(const c of[s0+.22,m,s1-.22]){ring(B,cw,c,y,.13,.19,0,.05,14);ring(B,cw,c,y,.03,.085,0,.06,10)}
    gr(1.5);for(const[p,q]of[[s0+.44,m-.24],[m+.24,s1-.44]]){const n=Math.max(2,Math.round((q-p)/.36)),w=(q-p)/n;for(const k of[0,PI])for(let j=0;j<n*6;j++){const f=j=>[p+w*j/6,y+Math.sin(j/6*PI+k)*.13],a=f(j),b=f(j+1),t=.014;B.q(cw,[a[0],a[1]-t,.02],[b[0],b[1]-t,.02],[b[0],b[1]+t,.02],[a[0],a[1]+t,.02],[0,0,1])}}}
  // glass roof, hipped to the wall, and glass ceiling between ribs
  const n=6,yt=y1+.38;set(MAT.PLAIN,[126,146,142]);const Rf=[[...p(a,d1),y1],[...p(z,d1),y1],[...p(z-1.2,d0+.9),yt],[...p(a+1.2,d0+.9),yt]];slope(Rf);slope([[...p(z,d1),y1],[...p(z,d0),y1],[...p(z-1.2,d0),yt],[...p(z-1.2,d0+.9),yt]]);slope([[...p(a,d0),y1],[...p(a,d1),y1],[...p(a+1.2,d0+.9),yt],[...p(a+1.2,d0),yt]]);slope([[...p(a+1.2,d0+.9),yt],[...p(z-1.2,d0+.9),yt],[...p(z-1.2,d0),yt],[...p(a+1.2,d0),yt]]);
  set(MAT.PLAIN,[152,162,156]);B.q(F,[a,y0+.3,d0],[z,y0+.3,d0],[z,y0+.3,d1],[a,y0+.3,d1],[0,-1,0],'t',[.7,.7,1,1]);gr();for(let i=1;i<n;i++){const s=a+(z-a)*i/n;B.box(F,s-.035,s+.035,y0+.16,y0+.31,d0,d1-.1,'lrb')}for(const d of[d0+1,d0+2])B.box(F,a,z,y0+.2,y0+.31,d-.03,d+.03,'fb');
  for(const e of[-1,1]){const s=K+e*2.94;B.box(F,s-.07,s+.07,27.7,28.75,d0-.08,d0+.02,'flrb');const C=[];for(let i=0;i<=6;i++){const t=i/6*PI/2;C.push([d0+1.3*(1-Math.cos(t)),27.75+.98*Math.sin(t)])}for(let i=0;i<6;i++)quad(F,[s-.03,C[i][1],C[i][0]],[s+.03,C[i][1],C[i][0]],[s+.03,C[i+1][1],C[i+1][0]],[s-.03,C[i+1][1],C[i+1][0]],[0,-1,1]),bar(P3(F,s,C[i][1],C[i][0]),P3(F,s,C[i+1][1],C[i+1][0]),.035,5)}
  for(const s of[K-1.6,K+1.6]){const q=F.at(s,d0+1.6);ctx.glow.push([q[0],q[1],y0+.1,.7])}}
// ---- tower
const TS=28.05,TD=-4.6;
const octo=(ap,rot=0)=>{const c=sp(TS,TD),R=ap/Math.cos(PI/8),P=[];for(let i=0;i<=8;i++){const a=(i-.5)*PI/4+rot,u=Math.cos(a)*R,v=Math.sin(a)*R;P.push([c[0]+NX[0]*u-NX[1]*v,c[1]+NX[1]*u+NX[0]*v])}const F=new Frame(P,Math.tan(PI/8),Math.tan(PI/8));F.R=null;return F};
function tower(){const ctr=sp(TS,TD);B.sel(ctr[0],ctr[1],'hero');const T=octo(3.85),f=T.L/8;tile(1.03);baked(()=>{B.panel(T,0,T.L,45.3,55);B.mould(T,0,T.L,[[0,51.9],[.1,51.95],[.1,52.15],[0,52.2]]);B.mould(T,0,T.L,[[0,54.75],[.05,54.8],[.05,54.95],[.14,55.05],[.28,55.15],[.3,55.35],[.42,55.55],[.42,55.7],[-.7,55.9]])});
  for(let i=0;i<8;i++){const c=(i+.5)*f,card=i%2===0;if(!card){carv();glass(B,T,c-.45,c+.45,52.75,54.1,.03,0,i*9,GLZ);B.box(T,c-.6,c-.45,52.6,54.2,0,.14,'flrt');B.box(T,c+.45,c+.6,52.6,54.2,0,.14,'flrt');B.box(T,c-.68,c+.68,54.1,54.28,0,.2,'flrtb');B.box(T,c-.68,c+.68,52.6,52.75,0,.2,'flrtb')}else if(!low){carv();B.box(T,c-1.1,c+1.1,52.7,54.3,0,.06,'flrtb')}
    for(const e of[0])B.box(T,i*f-.0+.02,i*f+.3,52.25,54.75,0,.1,'flrtb'),B.box(T,(i+1)*f-.3,(i+1)*f-.02,52.25,54.75,0,.1,'flrtb')}
  // pedestal stage
  const Q=octo(2.75),q=Q.L/8;tile(1.03);baked(()=>{B.panel(Q,0,Q.L,55.6,57.2);B.mould(Q,0,Q.L,[[0,57.0],[.1,57.05],[.16,57.2],[.16,57.3],[-1.2,57.36]])});for(let i=0;i<8;i+=2){const c=(i+.5)*q;carv();B.box(Q,c-.95,c+.95,55.7,56.5,0,.42,'flrt');for(const e of[-1,1]){quad(Q,[c+e*1.05,56.5,.55],[c+e*1.05,56.62,.55],[c,57.15,.55],[c,57.0,.55],[0,0,1]);quad(Q,[c+e*1.05,56.62,.55],[c,57.15,.55],[c,57.15,0],[c+e*1.05,56.62,0],[0,1,0])}B.q(Q,[c-1,56.5,.44],[c+1,56.5,.44],[c,57.05,.44],[c,57.05,.44],[0,0,1],'f',[.8,.8,.8,.8]);B.box(Q,c-1.05,c+1.05,56.38,56.5,0,.55,'flrb')}
  // lantern: solid diagonal faces, tall openings to the four quarters with little balconies
  const R=octo(1.95),r=R.L/8,y0=57.3,y1=62.2;for(let i=0;i<8;i++){const a=i*r,c=a+r/2;if(i%2){tile(1.03);baked(()=>B.panel(R,a,a+r,y0,y1,0));carv();B.box(R,c-.5,c+.5,58.2,61.2,0,.05,'flrtb');if(!low)relief(R,c,61.0,.9,.9,.05,shield(.9,.9,.16),12,12)}
    else{tile();const w=.52;baked(()=>{wall(R,a,a+r,y0,y1,0,[[c-w,c+w,57.9,61.4]]);arch(R,c,w,w,60.88,61.4,0,.35,10)});rec(R,c-w,c+w,57.9,60.88,0,.35,{arch:1});set(MAT.PLAIN,[22,22,24]);B.panel(R,c-w,c+w,57.9,61.4,-.34);carv();vault(R,c,60.88,[[w,w+.16,0,.1]],12);B.box(R,c-.8,c+.8,57.62,57.86,0,.55,'flrtb');B.box(R,c-.16,c+.16,61.3,61.9,0,.22,'flrtb');if(!low)rail(R,c-.74,c+.74,57.86,.48,.6)}}
  for(let i=0;i<4;i++)for(const e of[-1,1]){const a=PI/4+i*PI/2+e*PI/6*.82,x=ctr[0]+(NX[0]*Math.cos(a)-NX[1]*Math.sin(a))*2.3,y=ctr[1]+(NX[1]*Math.cos(a)+NX[0]*Math.sin(a))*2.3;carv();baked(()=>B.lathe(x,y,[[.36,57.3],[.36,57.42],[.3,57.5],[.32,57.58],[.27,57.66],[.27,59],[.225,61.55],[.27,61.6],[.25,61.68],[.33,62.05],[.38,62.1],[.38,62.2]],low?8:14));
    if(!low)for(let j=0;j<4;j++){const t=a+PI/4+j*PI/2;B.lathe(x+Math.cos(t)*.3,y+Math.sin(t)*.3,[[0,61.72],[.1,61.8],[.11,61.92],[.05,62.05]],6)}
    tile(1.03);const u=[NX[0]*Math.cos(a)-NX[1]*Math.sin(a),NX[1]*Math.cos(a)+NX[0]*Math.sin(a)],g=[[x-u[0]*.5+u[1]*.4,y-u[1]*.5-u[0]*.4],[x+u[0]*.38+u[1]*.4,y+u[1]*.38-u[0]*.4],[x+u[0]*.38-u[1]*.4,y+u[1]*.38+u[0]*.4],[x-u[0]*.5-u[1]*.4,y-u[1]*.5+u[0]*.4]],H=dark(new Frame(g));baked(()=>{B.mould(H,0,H.L,[[-.3,62.2],[0,62.2],[0,62.5],[.05,62.52],[.05,62.7],[0,62.72],[0,63.15],[.08,63.25],[.25,63.35],[.3,63.55],[.3,63.65],[-.3,63.72]],{m0:0,m1:0})});
    carv();B.lathe(x,y,[[.2,63.65],[.2,63.85],[.09,63.95],[.2,64.2],[.22,64.35],[.08,64.55],[0,64.75]],low?6:8)}
  tile(1.03);const S=octo(2.1);baked(()=>B.mould(S,0,S.L,[[-.2,62.2],[0,62.2],[0,62.5],[.05,62.52],[.05,62.7],[0,62.72],[0,63.15],[.08,63.25],[.25,63.35],[.3,63.55],[.3,63.65],[-.1,63.75]]));
  // scrolled attic, platform and staff
  const V=octo(1);carv(1.03);baked(()=>B.mould(V,0,V.L,[[1.0,63.7],[1.0,63.95],[.8,64.0],[.55,64.5],[.38,65.1],[.3,65.65],[.38,65.75],[.55,65.9],[.58,66.05],[-.98,66.1]]));if(!low)for(let i=0;i<8;i++){const c=(i+.5)*V.L/8;B.mould(V,c-.13,c+.13,[[.9,63.9],[1.3,63.95],[1.34,64.2],[1.15,64.4],[.85,64.5],[.68,64.9],[.55,65.4],[.62,65.55],[.5,65.7],[.3,65.7]],{m0:0,m1:0})}
  const Y=octo(1.45);rail(Y,0,Y.L,66.08,0,.75,{st:.18});set(MAT.PLAIN,[226,226,222]);B.lathe(ctr[0],ctr[1],[[.3,66.05],[.3,66.3],[.075,66.5],[.06,69.5],[.035,72.6],[.09,72.66],[.09,72.78],[0,72.85]],8);
  // flag
  const fl=(u,v)=>[ctr[0]+.06+u*1.75,ctr[1]-.25*u+Math.sin(u*6)*.16*Math.sqrt(u),72.4-v*1.1-u*u*.55];set(MAT.PLAIN,[84,112,158]);const n=low?4:9;for(const s of[1,-1]){const I=[];for(let i=0;i<=n;i++)for(let j=0;j<=1;j++)I.push(B.v(...fl(i/n,j),.25*s,-.96*s,.1,i/n,j,1/2048,1/2048,1));for(let i=0;i<n;i++){const k=i*2;B.tri(I[k],I[k+2],I[k+3]);B.tri(I[k],I[k+3],I[k+1])}}}
// ---- the older part of the Welbeck Street side beyond the corner block, and its curved end bay
function west(F){const w=W_,a=w(9.3),z=w(WE),e=w(WF),bs=[10.8,14.05,17.3,20.5].map(w),ar=[12.37,18.97].map(w);sel(F,w(16));tile(.97);
  const H=[...ar.map(c=>[c-2.48,c+2.48,Z.g,Z.c1]),...bs.flatMap(c=>[[c-.72,c+.72,34.1,36.2],[c-.62,c+.62,37.7,39.4],[c-.62,c+.62,41,42.75]])];baked(()=>wall(F,a,z,Z.g,44,0,H));
  for(const c of ar){tile(.95);baked(()=>{arch(F,c,2.48,2.48,29.62,Z.c1,0,.8,16);for(const k of[-1,1])B.q(F,[c+k*2.48,Z.g,0],[c+k*2.48,Z.g,-.8],[c+k*2.48,29.62,-.8],[c+k*2.48,29.62,0],[-k,0,0],'s',[.85,.45,.45,.85])});shopArch(F,c,2.48,29.62,0,{n:3});carv(.96);vault(F,c,29.62,[[2.48,2.68,0,.05],[2.68,2.98,0,.1],[2.98,3.14,0,.17]],22);B.box(F,c-.3,c+.3,32,33.2,0,.2,'flrb')}
  pierTrim(F,a,ar[0]-2.48,0,{l:0});pierTrim(F,ar[0]+2.48,ar[1]-2.48,0);pierTrim(F,ar[1]+2.48,z,0,{r:0});
  for(const c of bs){tile();win(F,c,.72,34.1,36.2,0,.42,0,GLZ);win(F,c,.62,37.7,39.4,0,.42,0,GLZ);arch(F,c,.62,.62,42.13,42.75,0,0,10);win(F,c,.62,41,42.13,0,.42,0,GLZ,{r:.62});carv();vault(F,c,42.13,[[.62,.8,0,.1]],12);B.box(F,c-.85,c+.85,40.78,41,0,.14,'flrtb');B.box(F,c-.8,c+.8,37.5,37.7,0,.12,'flrtb');B.box(F,c-.8,c-.62,37.7,39.5,0,.07,'flrt');B.box(F,c+.62,c+.8,37.7,39.5,0,.07,'flrt');B.box(F,c-.8,c+.8,39.4,39.55,0,.09,'flrtb');B.box(F,c-.9,c+.9,36.5,37.25,0,.05,'flrtb');B.box(F,c-.14,c+.14,42.7,43.15,0,.18,'flrb')}
  for(const c of[(bs[0]+bs[1])/2,(bs[1]+bs[2])/2,(bs[2]+bs[3])/2,a+.45,z-.45]){tile(1.02);B.box(F,c-.4,c+.4,33.95,40.1,0,.12,'flrt');B.box(F,c-.4,c+.4,40.6,43.6,0,.12,'flrt')}
  const cor=(u,v,h,x)=>{tile(1.03);baked(()=>mo(F,u,v,h,0,[[0,0],[x*.25,.04],[x*.3,.14],[x*.8,.22],[x,.32],[x,.44],[0,.5]]))};cor(a,z,Z.c1,.35);cor(a,z,40.15,.5);cor(a,z,43.6,.75);
  tile();B.box(F,a,z,44.1,44.9,-.4,.05,'ft');for(const c of[a+.5,...bs.slice(0,3).map((c,i)=>(c+bs[i+1])/2),z-.5])B.box(F,c-.45,c+.45,44.1,45.35,-.45,.15,'flrt');
  // end bay: shallow bow with the staff door
  const B3=[[z,0],[z+.6,.55],[e-.6,.55],[e,0]].map(q=>F.at(...q).slice(0,2)),G=lit(new Frame(B3),Z.g,46.5,1.1),c=G.L/2;tile();B.sel(...B3[1],'hero');baked(()=>{wall(G,0,G.L,Z.g,46.2,0,[[c-.75,c+.75,Z.g,27.6],[c-.7,c+.7,34.1,36.3],[c-.7,c+.7,37.6,39.4],[c-.7,c+.7,41,43]])});win(G,c,.75,24,27.6,0,.5,5,GLZ);B.panel(G,c-.75,c+.75,Z.g,24,0);for(const[y0,y1]of[[34.1,36.3],[37.6,39.4],[41,43]])win(G,c,.7,y0,y1,0,.4,0,GLZ);carv();for(const y of[27.9,40.1,44])baked(()=>B.mould(G,0,G.L,[[0,y-.2],[.2,y-.1],[.4,y+.05],[.4,y+.2],[0,y+.3]]));mo(G,c-1.1,c+1.1,39.6,0,[[0,0],[.3,.1],[.3,.25],[0,.3]]);B.poly([F.at(z,-1),...B3,F.at(e,-1)].map(p=>p.slice(0,2)).reverse(),[],46.2,1,ctx.triF);
  baked(()=>{tile();for(const[s,k]of[[z,-1],[e,1]])B.q(F,[s,44,0],[s,44,-2.7],[s,46.2,-2.7],[s,46.2,0],[k,0,0],'s')})}
// ---- roofs of the shop
function dormer(F,c,w,y0,y1,d,bk,o={}){sel(F,c);set(MAT.LEAD,[92,98,108]);B.box(F,c-w/2,c+w/2,y0,y1,bk,d,'lrt');B.panel(F,c-w/2,c+w/2,y0,y1,d);glass(B,F,c-w/2+.16,c+w/2-.16,y0+.2,y1-.2,d+.012,0,(c*13)&255,[70,78,90]);B.box(F,c-w/2-.14,c+w/2+.14,y1-.02,y1+.13,bk,d+.22,'flrtb');if(!low&&!o.plain){B.box(F,c-w/2,c-w/2+.14,y0,y1,d,d+.06,'fr');B.box(F,c+w/2-.14,c+w/2,y0,y1,d,d+.06,'fl')}if(o.rail&&!low)rail(F,c-w/2,c+w/2,y1+.12,d+.1,.7,{st:.2})}
function roofs(F,RA){const e=W_(WF);
  slate();sel(F,30);for(const[a,z]of[[E0,30],[30,S2],[S2,e]]){sel(F,(a+z)/2);baked(()=>B.mould(F,a,z,[[-.3,45.2],[-.3,45.35],[-2.7,52.5]],{m0:.0001,m1:.0001}))}
  tile();for(const[a,z]of[[9.44,K-5.95],[K+5.95,47.02],[56.02,W_(9.3)]]){sel(F,(a+z)/2);B.box(F,a,z,45.28,45.62,-.35,-.05,'ft')}
  const ped=(s,w=.75)=>{sel(F,s);tile(1.02);B.box(F,s-w/2,s+w/2,45.28,46.7,-.75,.08,'flrt');B.box(F,s-w/2-.08,s+w/2+.08,46.7,46.95,-.8,.16,'flrtb')};
  for(const k of[-1,1])for(const o of[9.076,12.316,15.556])ped(K+k*o);ped(59.34);ped(W_(4.6));for(const k of[-1,1])for(const o of[6.5,18.3])ped(K+k*o,.5);
  for(const k of[-1,1])for(const o of[7.456,10.696,13.936,17.176]){const s=K+k*o;dormer(F,s,1.7,48.1,50,-1.15,-2.6,{rail:1});dormer(F,s,1.75,51.7,53.5,-2.35,-4.4)}
  for(const s of[2.2,5,7.8,48.5,51.5,54.5])dormer(F,s,1.75,51.7,53.5,-2.35,-4.4);
  for(const s of[10.8,14.05,17.3,20.5,24].map(W_)){dormer(F,s,1.7,47.3,49.2,-.9,-2.6);dormer(F,s,1.7,51.5,53.2,-2.3,-4.4)}
  // leaded hip over the corner
  const q=(s,d)=>F.at(s,d).slice(0,2),b=[q(56.6,-2.2),q(57.2,-.75),q(63.66,-.75),q(S2,-.75),q(W_(8.6),-.75),q(W_(9.0),-2.2)],ap=[q(60.2,-4.6),q(61.9,-4.6),q(W_(1.9),-4.4),q(W_(4.4),-4.6)],y0=45.6,y1=54.4,t=[ap[0],ap[0],ap[1],ap[2],ap[3],ap[3]];sel(F,63);set(MAT.LEAD,[176,178,180]);
  baked(()=>{for(let i=0;i<5;i++){const A=[...b[i],y0],C=[...b[i+1],y0],E=[...t[i+1],y1],G=[...t[i],y1];slope(t[i]===t[i+1]?[A,C,E]:[A,C,E,G])}});
  for(let i=0;i<5;i++)bar([...b[i],y0],[...t[i],y1+.03],.06,5);slope([...ap.map(p=>[...p,y1]),[...sp(60.2,-7),52.5]]);for(let i=0;i<3;i++)bar([...ap[i],y1],[...ap[i+1],y1],.08,5);
  dormer(F,58.7,1.5,48.3,50.4,-1.3,-3.5);dormer(F,61.6,1.5,48.3,50.4,-1.3,-3.5);dormer(F,W_(3),1.5,48.3,50.4,-1.3,-3.5);dormer(F,W_(6.2),1.5,48.3,50.4,-1.3,-3.5);
  sel(F,DR);tile(1.02);baked(()=>{B.box(F,DR-1.3,DR+1.3,45.25,47.3,-.7,.25,'flrt');mo(F,DR-1.45,DR+1.45,47.3,.25,[[0,0],[.12,.06],[.25,.2],[.25,.32],[-.9,.4]])});carv();for(const k of[-1,1])B.box(F,DR+k*1.55-.22,DR+k*1.55+.22,45.25,46.6,-.6,.15,'flrt');sel(F,DR,'hi');relief(F,DR,45.5,1.9,1.9,.25,shield(1.7,1.9,.28),22,20);
  // flat top, and the setback storey over the modern wings
  const n=RA.S.length;
  const fr=[sp(E0,-2.7),q(63.66,-2.7),q(S2,-2.7),q(e,-2.7)],RI=(f=>f.S.map((v,i)=>f.at(v,-2.2).slice(0,2)))(new Frame([wp(WF),[-1788.2,655],[-1768.3,660.2],[-1775.34,683.04],[-1768.8,684.94],[-1769.94,688.94],[-1739.31,697.53],[-1722.28,702.31],[-1727.65,721.04],[-1737.86,718.29]]));lead();B.sel(-1780,700,'hero');const lid=[...fr,...RI];baked(()=>B.poly(lid,[],52.5,1,ctx.triF));
  const TR=[...RA.p,...RI.slice().reverse()];set(MAT.PLAIN,[176,174,168]);B.poly(TR,[],47.6,1,ctx.triF);
  const U=lit(new Frame(RI),47.6,52.6,1.6);baked(()=>{set(MAT.PLAIN,[196,196,192]);B.panel(U,0,U.L,52.1,52.55,0);B.mould(U,0,U.L,[[0,52.0],[.45,52.05],[.45,52.3],[-.3,52.55]])});for(let i=0;i<U.S.length-1;i++){const a=U.S[i],z=U.S[i+1],m=Math.max(1,Math.round((z-a)/3.2));for(let j=0;j<m;j++)glass(B,U,a+(z-a)*j/m,a+(z-a)*(j+1)/m,47.6,52.1,0,4,(i*17+j*7)&255,[150,154,156])}
  // rooflights and plant on the flat (guessed: no photograph shows this roof)
  B.sel(...sp(32,-14),'hero');const on=(s,d,w,l,h,f)=>{const c=[sp(s-w/2,d-l/2),sp(s-w/2,d+l/2),sp(s+w/2,d+l/2),sp(s+w/2,d-l/2)].map(p=>p.slice(0,2)).reverse(),G=dark(new Frame([...c,c[0]])),y=52.5;f(G,y,h,c)},top=(c,y)=>B.poly(c,[],y,1,ctx.triF);
  for(const[s,d,w,l]of[[30,-9,9,2.4],[42,-9,9,2.4],[36,-15,16,3]])on(s,d,w,l,.9,(G,y,h,c)=>{set(MAT.PLAIN,[196,196,192]);B.panel(G,0,G.L,y,y+.35,0);const m=[(c[0][0]+c[2][0])/2,(c[0][1]+c[2][1])/2];set(MAT.LEAD,[120,134,144]);for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4],q=p=>[m[0]+(p[0]-m[0])*.55,m[1]+(p[1]-m[1])*.3,y+h];slope([[...a,y+.35],[...b,y+.35],q(b),q(a)])}top(c.map(p=>[m[0]+(p[0]-m[0])*.55,m[1]+(p[1]-m[1])*.3]),y+h)});
  for(const[s,d,w,l,h]of[[24.5,-17,4,3,2.2],[48,-16,5,3.4,2],[54,-11,2,2,1.3],[26,-10,1.6,1.6,1.2]])on(s,d,w,l,h,(G,y,h,c)=>{set(MAT.PLAIN,[168,170,168]);B.panel(G,0,G.L,y,y+h,0);top(c,y+h);if(!low){set(MAT.PLAIN,[120,124,124]);for(let i=1;i<6;i++)B.box(G,.12,G.L-.12,y+h*i/6.5,y+h*i/6.5+.05,0,.04,'ftb')}});
  // the tall roof behind the east end, with its brown brick gable and stack on the party wall
  const g=(d,h)=>[...sp(E0,d),h],prof=[[-9.4,54.7],[-11.6,60.9],[-22.0,59.6]],far=21.6,h=(d,y)=>[...sp(far,d),y];B.sel(...sp(5,-12),'hero');const BRN=[120,92,74];
  const EP=lit(new Frame([RA.p[n-1],sp(E0,0)]),24,61,1.3),L=EP.L,u=d=>L+d;set(MAT.BRICK,BRN);baked(()=>{B.panel(EP,0,L-4.2,24,52.5,0);tile();B.panel(EP,L-4.2,L,24,45.3,0);B.box(EP,L-4.2,L-.1,45.3,46.2,-.3,0,'f');
    set(MAT.BRICK,BRN);B.q(EP,[u(-5.7),52.4,0],[u(-4),52.4,0],[u(-4),55,0],[u(-5.7),55,0],[0,0,1]);B.q(EP,[u(-4),45.3,0],[u(-4),45.3,-1.3],[u(-4),55,-1.3],[u(-4),55,0],[1,0,0],'s');B.q(EP,[u(-5.7),52.4,0],[u(-5.7),52.4,-1.3],[u(-5.7),55,-1.3],[u(-5.7),55,0],[-1,0,0],'s');B.q(EP,[u(-5.7),55,0],[u(-4),55,0],[u(-4),55,-1.3],[u(-5.7),55,-1.3],[0,1,0],'t');B.panel(new Frame([sp(E0+1.3,0),sp(E0+1.3,-8)]),4,5.7,52.4,55,0);
    B.q(EP,[u(-9.4),52.4,0],[u(-5.7),52.4,0],[u(-5.7),53.6,0],[u(-9.4),54.7,0],[0,0,1]);B.q(EP,[0,52.4,0],[u(-9.4),52.4,0],[u(-9.4),54.7,0],[0,54.7,0],[0,0,1]);B.q(EP,[0,54.7,0],[u(-9.4),54.7,0],[u(-11.6),60.9,0],[0,59.6,0],[0,0,1]);
    lead();slope([g(-5.7,53.6),h(-5.7,53.6),h(-9.4,54.7),g(-9.4,54.7)]);set(MAT.LEAD,[140,142,142]);const W0=dark(new Frame([sp(E0,-5.7),sp(far,-5.7)]));B.panel(W0,0,W0.L,52.4,53.6,0);
    slate();slope([g(-9.4,54.7),h(-9.4,54.7),h(-11.6,60.9),g(-11.6,60.9)]);lead();slope([g(-11.6,60.9),h(-11.6,60.9),h(-22,59.6),g(-22,59.6)]);
    set(MAT.BRICK,BRN);const W1=dark(new Frame([sp(far,-5.7),sp(far,-22)]));B.q(W1,[0,52.4,0],[16.3,52.4,0],[16.3,54.7,0],[3.7,54.7,0],[0,0,1]);B.q(W1,[0,52.4,0],[3.7,54.7,0],[0,53.6,0],[0,53.6,0],[0,0,1]);B.q(W1,[3.7,54.7,0],[16.3,54.7,0],[16.3,59.6,0],[5.9,60.9,0],[0,0,1]);const W2=dark(new Frame([sp(far,-22),sp(E0,-22)]));B.panel(W2,0,W2.L,47.6,59.6,0)});
  terc(.9);for(let i=0;i<3;i++){const p=sp(E0+.65,-4.35-i*.5);B.lathe(p[0],p[1],[[.14,55],[.16,55.1],[.13,55.2],[.12,55.8],[.16,55.85],[.16,55.95],[.09,55.95]],8)}
  // the white end wall of the pavilion over the neighbours' roofs
  sel(F,1);tile(.98);const c=PV[0],w=dark(new Frame([sp(E0+.03,-4.2),sp(E0+.03,D)]));baked(()=>{B.box(w,0,w.L-1.2,45.2,47.3,-.35,0,'flrt');B.panel(dark(new Frame([sp(E0+.38,-.53),sp(E0+.38,-4.2)])),0,3.67,45.2,47.3,0)})}
// ---- the rebuilt wings round the rest of the block: white stone grid (only the Welbeck Street part shows in the photographs)
function wings(RA){const MST=[222,218,208],ys=[[24.9,28.9],[30.2,33.4],[34.6,37.6],[38.8,41.8],[43,46]];for(let i=0;i<RA.S.length-1;i++){const a=RA.S[i],z=RA.S[i+1],l=z-a,m=Math.max(1,Math.round(l/2.9)),w=l/m,H=[];B.sel(...RA.at((a+z)/2,0).slice(0,2),'hero');if(l>1.6)for(let j=0;j<m;j++)for(const[u,v]of(i===0&&j<2?[[24.3,45.6]]:ys))H.push([a+j*w+w*.17,a+(j+1)*w-w*.17,u,v]);set(MAT.ASHLAR,MST);baked(()=>{wall(RA,a,z,23,47.6,0,H)});
    for(const[u,v,p,q]of H){rec(RA,u,v,p,q,0,.45);glass(B,RA,u,v,p,q,-.45,p<26?2:4,(seed=(seed*73+41)%251),[84,86,86]);if(!low){set(MAT.ASHLAR,MST);B.box(RA,u-.06,v+.06,p-.1,p,0,.08,'flrtb')}set(MAT.ASHLAR,MST)}
    set(MAT.PLAIN,MST);B.mould(RA,a,z,[[0,29.4],[.12,29.45],[.12,29.7],[0,29.75]],{m0:0,m1:0});B.mould(RA,a,z,[[0,47.1],[.25,47.2],[.25,47.55],[-.4,47.65]],{m0:0,m1:0})}}
function shop(){const F=lit(new Frame([sp(0,0),C1,C2,wp(WF)]),Z.g,49.4,.5);B.bake=false;
  const RA=lit(new Frame([wp(WF),...OUT.slice(7),...OUT.slice(0,3)]),23,48,1.4);
  arcade(F);middle(F);upper(F);for(const[i,c]of PV.entries())pavilion(F,c,...(i?[47.02,56.02]:[E0,9.44]));centre(F);west(F);wings(RA);roofs(F,RA);tower();canopyS(F)}
// ==================================================================== The Wigmore Hall
const H0=[-1781.39,750.58],H1=[-1767.93,754.25],HL=Math.hypot(H1[0]-H0[0],H1[1]-H0[1]),HT=[(H1[0]-H0[0])/HL,(H1[1]-H0[1])/HL],hp=(s,d)=>[H0[0]+HT[0]*s+HT[1]*d,H0[1]+HT[1]*s-HT[0]*d];
const HC=6.975,BC=[2.1,11.85],PR=[[0,.5],[3.73,4.42],[9.53,10.22],[13.45,HL]],G0=23.6,GR=24.12,HD=-11.6;
const LGT=[70,72,70],leads=(F,c,w,y0,y1,d,dep,o={})=>win(F,c,w,y0,y1,d,dep,low?1:10,LGT,o);
// white sash frame with a transom and one mullion, and a fan of leaded lights over it
function white(F,c,w,y0,ysp,r,d,o={}){const t=o.t??.07;set(MAT.PLAIN,WHT);B.box(F,c-w,c+w,y0,y0+t,d,d+.06,'ft');B.box(F,c-w,c-w+t,y0,ysp,d,d+.06,'fr');B.box(F,c+w-t,c+w,y0,ysp,d,d+.06,'fl');B.box(F,c-w,c+w,ysp-t/2,ysp+t/2,d,d+.08,'ftb');for(const k of o.m??[0])B.box(F,c+k*w-t/2,c+k*w+t/2,y0,ysp,d,d+.07,'flr');if(r){ring(B,F,c,ysp,r-t,r,d,d+.06,low?8:14,0,PI);if(!low&&o.fan){ring(B,F,c,ysp,r*.5,r*.5+.045,d,d+.05,10,0,PI);for(let i=1;i<o.fan;i++){const a=PI*i/o.fan,u=Math.cos(a),v=Math.sin(a),q=.022,A=r*.5,Z=r-t;B.q(F,[c+u*A-v*q,ysp+v*A+u*q,d+.04],[c+u*Z-v*q,ysp+v*Z+u*q,d+.04],[c+u*Z+v*q,ysp+v*Z-u*q,d+.04],[c+u*A+v*q,ysp+v*A-u*q,d+.04],[0,0,1])}}}}
const strg=(F,a,z,h,d,x,t,o)=>baked(()=>mo(F,a,z,h,d,[[0,0],[x*.3,t*.05],[x*.38,t*.3],[x*.75,t*.45],[x*.8,t*.6],[x,t*.7],[x,t*.92],[0,t]],o));
// rounded stones one on another: a column of drums, every other one swelling
function drums(F,c,d,r,y0,y1){const p=F.at(c,d),n=9,q=(y1-y0)/n,P=[];for(let i=0;i<n;i++){const a=y0+i*q,R=i%2?r*1.24:r*.96;P.push([R-.02,a+.005],[R,a+.03],[R,a+q-.03],[R-.02,a+q-.005])}baked(()=>B.lathe(p[0],p[1],low?[[r*1.1,y0],[r*1.05,y1]]:P,low?8:16))}
// a round boss standing straight out of the wall
function disc(F,x,h,r,d0,d1,n){const q=i=>{const a=i/n*2*PI;return[x+Math.cos(a)*r,h+Math.sin(a)*r]};for(let i=0;i<n;i++){const a=q(i),b=q(i+1),m=(i+.5)/n*2*PI;B.q(F,[x,h,d1],[...a,d1],[...b,d1],[...b,d1],[0,0,1]);B.q(F,[...b,d1],[...a,d1],[...a,d0],[...b,d0],[Math.cos(m),Math.sin(m),0],'s',[1,1,.5,.5])}}
function hallDoor(F,c,right){const d=.1,w=1.1,sp=27.6,r=.43,top=30.5;sel(F,c);port();
  const a=c<HC?.5:10.22,z=c<HC?3.73:13.45;baked(()=>{for(const[u,v]of[[a,c-w],[c+w,z]])chan(F,u,v,G0,top,0,14);wall(F,c-w,c+w,G0,top,0,[[c-w,c+w,G0,28.03]]);arch(F,c,w,r,sp,28.03,0,right?1.4:.9,12);for(const e of[-1,1])B.q(F,[c+e*w,G0,0],[c+e*w,G0,-1.4],[c+e*w,sp,-1.4],[c+e*w,sp,0],[-e,0,0],'s',[.85,.4,.4,.85])});
  // blocked jambs and the long stones of the flat arch
  porc();if(!low)for(let i=0;i<8;i++){if(i%2)continue;const y=24.45+i*.39;for(const e of[-1,1])B.box(F,e<0?c-w-.44:c+w-.07,e<0?c-w+.07:c+w+.44,y+.01,y+.41,-.3,.2,'flrtb')}
  const AP=t=>{const R=(w*w+r*r)/(2*r);return[c+Math.sin(t)*R,sp+r-R+Math.cos(t)*R,Math.sin(t),Math.cos(t)]},tm=Math.asin(w/((w*w+r*r)/(2*r)));for(let k=0;k<7;k++){const t0=-tm+2*tm*k/7+.008,t1=-tm+2*tm*(k+1)/7-.008,h=k%2?.34:.58,x=k%2?.06:.24,p=AP(t0),q=AP(t1),P=[p,q].map(v=>[v[0]+v[2]*h,v[1]+v[3]*h]);B.q(F,[p[0],p[1],x],[q[0],q[1],x],[...P[1],x],[...P[0],x],[0,0,1]);quad(F,[...P[0],x],[...P[1],x],[...P[1],0],[...P[0],0],[0,1,0]);quad(F,[p[0],p[1],x],[...P[0],x],[...P[0],0],[p[0],p[1],0],[-1,0,0],'s',[.8,.8,.35,.35]);quad(F,[q[0],q[1],x],[...P[1],x],[...P[1],0],[q[0],q[1],0],[1,0,0],'s',[.8,.8,.35,.35]);quad(F,[p[0],p[1],x],[q[0],q[1],x],[q[0],q[1],-.1],[p[0],p[1],-.1],[0,-1,0])}
  // engaged columns of drums on pedestals, with swagged Ionic heads and a block of entablature
  for(const e of[-1,1]){const s=c+e*1.85;porc();B.box(F,s-.36,s+.36,G0,24.5,0,.5,'flrt');B.mould(F,s-.36,s+.36,[[.5,24.5],[.44,24.56],[.46,24.66],[.4,24.72],[0,24.72]],{m0:0,m1:0});drums(F,s,.16,.25,24.72,27.45);
    const p=F.at(s,.16);B.lathe(p[0],p[1],[[.22,27.43],[.26,27.47],[.26,27.52],[.22,27.55],[.22,27.9]],low?8:14);B.box(F,s-.36,s+.36,27.9,28.0,0,.5,'flrtb');if(!low)for(const k of[-1,1]){disc(F,s+k*.24,27.75,.14,.02,.44,14);disc(F,s+k*.24,27.75,.1,.44,.462,12);disc(F,s+k*.24,27.75,.04,.462,.5,8)}B.box(F,s-.24,s+.24,27.74,27.88,0,.42,'flrtb');if(!low)for(let i=-2;i<3;i++)lump(B,F,s+i*.075,27.5+.022*i*i,.05,.042,.05,.27+.012*(4-i*i));
    B.box(F,s-.34,s+.34,28.0,28.42,0,.46,'flrb');baked(()=>mo(F,s-.34,s+.34,28.42,.46,[[0,0],[.06,.03],[.08,.14],[.24,.22],[.26,.33],[-.46,.36]],{m0:1,m1:1}));for(const k of[-1,1]){const S=dark(new Frame(k<0?[F.at(s-.34,0),F.at(s-.34,.46)].map(p=>p.slice(0,2)):[F.at(s+.34,.46),F.at(s+.34,0)].map(p=>p.slice(0,2))));mo(S,0,S.L,28.42,0,[[0,0],[.06,.03],[.08,.14],[.24,.22],[.26,.33],[0,.36]],k<0?{m0:0,m1:1}:{m0:1,m1:0})}}
  // open pediment: raking cornices over a curved label
  const y0=28.6,ya=29.74,W=2.3,gx=.3;baked(()=>{for(const e of[-1,1]){const l=Math.hypot(W,ya-y0),n=[e*(ya-y0)/l,W/l],A=[c+e*W,y0],Z=[c+e*gx,ya-(ya-y0)*gx/W],o=(p,h,d)=>[p[0]+n[0]*h,p[1]+n[1]*h,d],pr=[[0,.05],[0,.34],[.1,.36],[.12,.54],[.19,.57],[.27,.64],[.33,.64],[.35,0]];for(let i=0;i<pr.length-1;i++){const[h0,d0]=pr[i],[h1,d1]=pr[i+1];if(h0===h1)quad(F,o(A,h0,d0),o(Z,h0,d0),o(Z,h1,d1),o(A,h1,d1),[0,-1,0],'t',[.45,.45,.7,.7]);else quad(F,o(A,h0,d0),o(Z,h0,d0),o(Z,h1,d1),o(A,h1,d1),i===pr.length-2?[0,1,0]:[0,-.05,1])}
      const E=pr.map(([h,d])=>o(A,h,d));const E2=pr.map(([h,d])=>o(Z,h,d));for(let i=1;i<E.length-1;i++){quad(F,E[0],E[i],E[i+1],E[i+1],[e,-.3,0],'s');quad(F,E2[0],E2[i],E2[i+1],E2[i+1],[-e,.3,0],'s')}
      if(!low)for(let i=0;i<9;i++){const t=(i+.5)/9*.84+.02,x=c+e*W*(1-t),y=y0+(ya-y0)*t,q=.07;const V=[[x-q,y-e*-0-q*(ya-y0)/W*-e],[x+q,y-q*(ya-y0)/W*e]];B.q(F,[V[0][0],V[0][1]-.1,.47],[V[1][0],V[1][1]-.1,.47],[V[1][0],V[1][1]+.02,.47],[V[0][0],V[0][1]+.02,.47],[0,0,1]);B.q(F,[V[0][0],V[0][1]-.1,.05],[V[1][0],V[1][1]-.1,.05],[V[1][0],V[1][1]-.1,.47],[V[0][0],V[0][1]-.1,.47],[0,-1,0],'t',[.5,.5,.7,.7]);for(const k of[0,1])B.q(F,[V[k][0],V[k][1]-.1,.47],[V[k][0],V[k][1]-.1,.05],[V[k][0],V[k][1]+.02,.05],[V[k][0],V[k][1]+.02,.47],[k?1:-1,0,0],'s')}}});
  porc(.97);{const n=low?6:14,O=segc(c,1.52,28.3,.78,n),I=segc(c,1.34,28.3,.6,n);for(let i=0;i<n;i++){quad(F,[...I[i],.2],[...I[i+1],.2],[...O[i+1],.34],[...O[i],.34],[0,0,1]);quad(F,[...O[i],.34],[...O[i+1],.34],[...O[i+1],0],[...O[i],0],[0,1,0]);quad(F,[...I[i],.2],[...I[i+1],.2],[...I[i+1],0],[...I[i],0],[0,-1,0])}}
  // floor of the porch in black and white marble, running out over the pavement
  const fy=right?24.17:24.1,D1=1.55;set(MAT.PLAIN,[226,224,218]);B.box(F,c-1.95,c+1.95,G0,fy,-2.2,D1,'flrt');set(MAT.PLAIN,[34,34,36]);const tl=(x,y,u,v)=>B.q(F,[c+x,fy+.006,y],[c+x+u,fy+.006,y],[c+x+u,fy+.006,y+v],[c+x,fy+.006,y+v],[0,1,0],'t');for(const e of[0,1])for(let i=0;i<6;i++)tl(-1.8+i*.62+e*.1,e?1.02:.3,.36,.36);for(let i=0;i<3;i++)for(const x of[-1.3,1.05])tl(x,-.35-i*.62,.3,.3);tl(-1.05,.62,2.1,.04);tl(-1.05,-.12,2.1,.04);
  // the doors
  if(!right){const q=-.42;glass(B,F,c-w,c+w,26.95,sp+r,q,3,61,[28,21,18],{arch:r});set(MAT.PLAIN,[34,26,24]);B.box(F,c-w,c+w,26.82,26.97,q,q+.06,'ftb');for(const e of[-1,1]){const u=Math.min(c,c+e*w),v=Math.max(c,c+e*w);B.panel(F,u,v,fy,26.84,q);if(!low){set(MAT.PLAIN,[44,34,30]);for(const[y0,y1]of[[24.4,25.1],[25.3,26.6]])B.box(F,u+.14,v-.14,y0,y1,q,q+.035,'flrtb');set(MAT.PLAIN,[186,146,70]);const m=c+e*.16;for(let i=0;i<8;i++){const f=i=>c+e*(.14+.13*Math.abs(Math.sin(i/8*PI)*(i<4?1:.6)));bar(P3(F,f(i),25.0+i*.1,q+.09),P3(F,f(i+1),25.1+i*.1,q+.09),.017,4)}B.box(F,m-.02+e*.5,m+.02+e*.5,25.3,25.5,q,q+.05,'flrt');set(MAT.PLAIN,[34,26,24])}}
    if(!low){set(MAT.PLAIN,[176,140,72]);for(const[y,h]of[[25.0,.3],[25.55,.4],[26.3,.3]])B.box(F,c+1.25,c+1.5,y,y+h,.12,.15,'flrtb')}}
  else{const q=-1.4;set(MAT.PLAIN,[46,25,18]);B.panel(F,c-w,c+w,sp-.5,sp+r,q+.02);for(let i=0;i<4;i++){const x=c-w+i*w/2;glass(B,F,x+.07,x+w/2-.07,24.9,27.0,q,3,70+i,[46,25,18]);B.panel(F,x,x+w/2,fy,24.9,q+.03);B.box(F,x-.0,x+.07,fy,27.1,q,q+.06,'fr');B.box(F,x+w/2-.07,x+w/2,fy,27.1,q,q+.06,'fl');if(!low){set(MAT.PLAIN,[190,150,76]);B.box(F,x+.1,x+w/2-.1,25.35,25.4,q+.05,q+.1,'ftb');set(MAT.PLAIN,[46,25,18])}}B.box(F,c-w,c+w,27.0,27.12,q,q+.1,'ftb');
    }}
// a bay window of three sides: corbelled foot, two storeys of lights, and a carved parapet
function oriel(F,c){const px=.72,hw=.55,bw=1.46,P=(k=0)=>[[c-bw-k*.4,0],[c-hw-k*.41,px+k],[c+hw+k*.41,px+k],[c+bw+k*.4,0]].map(q=>F.at(...q).slice(0,2)),O=dark(new Frame(P())),S=O.S;O.R=null;sel(F,c);
  const facet=i=>{const G=new Frame([O.p[i],O.p[i+1]]);G.R=null;return G},G=[0,1,2].map(facet),y=[30.45,30.75,31.68,32.2,32.83,33.05,35.22,35.35,35.9,36.46,36.72];
  // foot: a splayed stone corbel on two brackets
  port();baked(()=>{const A=P(.06),Z=[[c-bw*.72,.02],[c-hw*.8,.12],[c+hw*.8,.12],[c+bw*.72,.02]].map(q=>F.at(...q).slice(0,2));for(let i=0;i<3;i++){const q=[[...Z[i],29.85],[...Z[i+1],29.85],[...A[i+1],30.3],[...A[i],30.3]],L=new Frame([A[i],A[i+1]]);const n=[L.nx,L.ny];const I=q.map((p,j)=>B.v(...p,n[0]*.55,n[1]*.55,-.8,p[0],p[2],1/2048,1/2048,j<2?.5:.85));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}const T=dark(new Frame(A));B.mould(T,0,T.L,[[0,30.3],[.03,30.31],[.03,30.42],[-.08,30.48]]);B.poly([...Z].map(p=>p),[],29.85,-1,ctx.triF)});
  porc();for(const e of[-1,1])B.mould(F,c+e*.34-.13,c+e*.34+.13,[[.1,29.85],[.35,29.88],[.5,29.98],[.52,30.1],[.84,30.18],[.86,30.34],[.1,30.34]],{m0:0,m1:0});
  baked(()=>{for(let i=0;i<3;i++){const g=G[i],m=g.L/2,w=i===1?.36:.4;terra();wall(g,0,g.L,y[0],y[8],0,[[m-w,m+w,y[1]-.12,y[2]],[m-w,m+w,y[5],y[6]]]);B.panel(g,0,g.L,y[8],y[10]-.1,-.04)}});
  for(let i=0;i<3;i++){const g=G[i],m=g.L/2,w=i===1?.36:.4;terc(.95);leads(g,m,w,y[1]-.12,y[2],0,.13);terc(.95);leads(g,m,w,y[5],y[6],0,.13);terc(1.02);B.box(g,m-w,m+w,34.2,34.42,-.2,-.02,'ftb');if(!low){for(const e of[-1,1])for(const[a,b]of[[y[1]-.12,y[2]],[y[5],y[6]]])B.box(g,m+e*(w+.05)-.05,m+e*(w+.05)+.05,a,b+.06,0,.035,'flrt');
      B.box(g,.1,g.L-.1,36.0,36.03,-.04,.0,'ft');sel(F,c,'hi');relief(g,m,35.97,g.L*.72,.42,-.035,[['c',spiral(-.2,.2,.13,1,0,8,1.2),.04,.07],['c',spiral(.2,.2,.13,-1,PI,8,1.2),.04,.07],['o',0,.2,.1,.15,.09],['o',-.36,.2,.07,.12,.06],['o',.36,.2,.07,.12,.06]],18,10);sel(F,c)}}
  terc();const tr=(h,x,t)=>{baked(()=>B.mould(O,0,O.L,[[0,h],[x*.3,h+t*.08],[x*.4,h+t*.35],[x*.8,h+t*.5],[x,h+t*.65],[x,h+t*.9],[0,h+t]],{m0:-.4,m1:-.4}))};tr(31.78,.2,.42);tr(32.78,.17,.25);tr(35.32,.28,.6);tr(36.42,.17,.3);if(!low)for(const g of G)dent(g,.06,g.L-.06,35.42,35.52,.02,.1,.1,.5);
  lead();B.poly([...O.p],[],36.7,1,ctx.triF);terra();B.poly([...O.p],[],30.45,-1,ctx.triF)}
function topWindows(F,cs,w,a,z){const sp=38.265-w,y0=36.72;for(const c of cs){sel(F,c);terra();arch(F,c,w,w,sp,sp+w,0,0,10);terc(.96);rec(F,c-w,c+w,y0,sp,0,.09,{arch:1});arch(F,c,w,w,sp,null,0,.09,10);glass(B,F,c-w,c+w,y0,sp+w,-.09,low?1:10,(c*17)&255,LGT,{arch:w});white(F,c,w,y0,sp-.02,w,-.08,{t:.05});
    terc(1.03);vault(F,c,sp,[[w,w+.1,0,.04],[w+.1,w+.2,0,.09]],12);for(const e of[-1,1])B.box(F,c+e*(w+.11)-.11,c+e*(w+.11)+.11,sp-.16,sp,0,.11,'flrtb');B.box(F,c-.07,c+.07,sp+w,sp+w+.3,0,.13,'flrtb')}
  // the string above lifts over each keystone
  terc(1.03);let x=a;const hs=sp+w+.2;for(const c of[...cs,null]){const e=c===null?z:c-.14;mo(F,x,e,hs,0,[[0,0],[.07,.02],[.1,.1],[0,.13]]);if(c!==null){mo(F,c-.14,c+.14,hs+.09,0,[[0,0],[.1,.02],[.14,.1],[0,.13]]);x=c+.14}}}
function hallFront(F){const c=HC,a=4.42,z=9.53;
  for(const[i,b]of BC.entries())hallDoor(F,b,i===1);
  // ---- restaurant window between
  sel(F,c);const X0=4.7,X1=9.25,yT=28.0;port();baked(()=>{wall(F,a,z,G0,28.9,0,[[X0,X1,G0,yT]])});rec(F,X0,X1,G0,yT,0,.32,{nosill:1});porc();if(!low)for(const[p,q]of[[a,X0],[X1,z]])for(let i=0;i<9;i++)B.box(F,p,q,24.3+i*.41+.02,24.3+(i+1)*.41-.02,0,.08,'flrtb');
  set(MAT.PLAIN,[28,26,26]);const n=3,q=-.3;B.box(F,X0,X1,26.78,26.92,q,q+.1,'ftb');for(let i=0;i<n;i++)glass(B,F,X0+(X1-X0)*i/n,X0+(X1-X0)*(i+1)/n,24.75,26.78,q,3,31+i,[28,26,26]);B.panel(F,X0,X1,26.92,yT,q-.04);glass(B,F,X0,X1,26.95,27.85,q,3,35,[28,26,26]);if(!low)for(let i=0;i<=22;i++)B.box(F,X0+(X1-X0)*i/22-.02,X0+(X1-X0)*i/22+.02,26.92,yT,q,q+.05,'flr');B.panel(F,X0,X1,G0,24.75,q+.02);
  port();B.box(F,5.7,8.25,28.08,28.42,0,.06,'flrtb');baked(()=>mo(F,a,z,28.45,0,[[0,0],[.08,.03],[.1,.12],[.14,.14],[.14,.24],[.3,.28],[.36,.4],[.36,.47],[0,.5]]));porc();dent(F,a,z,28.57,28.69,.1,.22,.15,.55);
  // ---- terracotta: two round-headed windows, mullioned lights, arched lights, carved frieze
  const r1=[c-1.285,c+1.285],w1=.92,s1=30.71,cs=[c-1.63,c,c+1.63];terra();
  baked(()=>wall(F,a,z,28.94,39.1,0,[...r1.map(x=>[x-w1,x+w1,29.4,s1+w1]),...cs.flatMap(x=>[[x-.62,x+.62,33.05,35.2],[x-.64,x+.64,36.72,38.265]])]));
  for(const x of r1){terra();arch(F,x,w1,w1,s1,s1+w1,0,0,14);terc(.95);rec(F,x-w1,x+w1,29.4,s1,0,.36,{arch:1});arch(F,x,w1,w1,s1,null,0,.36,14);glass(B,F,x-w1,x+w1,29.4,s1+w1,-.36,low?1:10,(x*31)&255,LGT,{arch:w1});white(F,x,w1,29.4,s1-.04,w1,-.34,{t:.07,m:[-.42,.42],fan:5});
    terc(1.03);vault(F,x,s1,[[w1,w1+.11,0,.05],[w1+.11,w1+.25,0,.12]],18);if(!low)for(let i=0;i<22;i++){const t=(i+.5)/22*PI;lump(B,F,x+Math.cos(t)*(w1+.17),s1+Math.sin(t)*(w1+.17),.03,.03,.04,.12)}for(const e of[-1,1]){B.box(F,x+e*(w1+.17)-.18,x+e*(w1+.17)+.18,s1-.14,s1,0,.14,'flrtb')}B.box(F,x-.09,x+.09,s1+w1+.02,s1+w1+.42,0,.17,'flrtb');B.box(F,x-.16,x+.16,s1+w1+.3,s1+w1+.4,0,.2,'flrtb')}
  terc();B.box(F,a,z,29.2,29.4,0,.13,'flrtb');for(const[u,v]of[[a,r1[0]-w1],[r1[0]+w1,r1[1]-w1],[r1[1]+w1,z]])B.panel(F,u,v,29.4,30.57,.05);
  strg(F,a,z,31.97,0,.22,.33);strg(F,a,z,32.8,0,.16,.24);strg(F,a,z,35.55,0,.24,.35);strg(F,a,z,36.42,0,.17,.24);
  for(const x of cs){terc(.95);rec(F,x-.62,x+.62,33.05,35.2,0,.14);for(const e of[-1,1])glass(B,F,x+(e<0?-.62:.07),x+(e<0?-.07:.62),33.05,35.2,-.14,low?1:10,((x+e)*29)&255,LGT);terc(1.02);B.box(F,x-.07,x+.07,33.05,35.2,-.14,-.02,'flr');B.box(F,x-.62,x+.62,34.2,34.45,-.14,-.03,'ftb');if(!low){for(const e of[-1,1])B.box(F,x+e*.68-.06,x+e*.68+.06,33.05,35.3,0,.05,'flrt');B.box(F,x-.74,x+.74,35.2,35.32,0,.06,'flrtb')}}
  topWindows(F,cs,.64,a,z);sel(F,c,'hi');if(!low){terc(1.02);for(let i=0;i<5;i++){const x=a+(i+.5)*(z-a)/5,f=[['o',0,.24,.09,.13,.13],['o',0,.37,.12,.05,.1]];for(const e of[-1,1])f.push(['c',spiral(e*.28,.2,.12,e,e>0?PI:0,9,1.3),.035,.08],['c',[[e*.08,.3],[e*.2,.34],[e*.36,.32]],.03,.08],['o',e*.44,.2,.05,.13,.07],['o',e*.2,.08,.09,.035,.06,e*.4]);relief(F,x,38.6,1.02,.46,.0,f,28,13)}}
  // ---- side bays
  for(const[i,b]of BC.entries()){sel(F,b);const u=i?10.22:.5,v=i?13.45:3.73,w=[b-.86,b+.86];terra();baked(()=>wall(F,u,v,30.5,39.1,0,w.map(x=>[x-.6,x+.6,36.72,38.265])));topWindows(F,w,.6,u,v);oriel(F,b)}
  // ---- giant piers and the crowning cornice
  for(const[p,q]of PR){sel(F,(p+q)/2);port();baked(()=>chan(F,p,q,G0,30.5,.07,16));B.box(F,p,q,30.45,30.5,0,.07,'lrt');for(const[s,n]of[[p,-1],[q,1]])B.q(F,[s,G0,0],[s,G0,.07],[s,30.5,.07],[s,30.5,0],[n,0,0],'s');terra(1.02);baked(()=>B.box(F,p,q,30.49,39.12,0,.13,'flrb'));terc();B.box(F,p-.03,q+.03,39.0,39.12,0,.17,'flrb')}
  sel(F,c);terc(.98);baked(()=>mo(F,0,HL,39.1,0,[[0,0],[.08,.02],[.1,.1],[.1,.17],[.16,.2],[.18,.29],[.24,.36],[.26,.44],[-.5,.5]]));lead();B.box(F,-.02,HL+.02,39.545,39.605,.0,.285,'flrtb');terc(.98);dent(F,.05,HL-.05,39.21,39.28,.08,.15,.11,.55);
  parapets(F)}
// the scalloped parapets, the gable and its urns
function parapets(F){const y=39.58,top=s=>{ // one side bay, s from its outer end pier to the gable pier, 0..1
    const L=3.1,x=s*L,sc=(x,a,b)=>{const t=(x-a)/(b-a);return .72-.6*Math.sqrt(Math.max(0,1-(2*t-1)**2))};return x<.35||x>L-.35?.76:x<1.45?sc(x,.35,1.45):x<1.65?.76:sc(x,1.65,L-.35)};
  for(const e of[0,1]){const f=s=>e?HL-.66-s*3.1:.66+s*3.1,n=low?12:38;sel(F,BC[e]);for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,ya=y+top(a),yb=y+top(b),p=f(a),q=f(b);terra();B.q(F,[p,y-.1,.02],[q,y-.1,.02],[q,yb,.02],[p,ya,.02],[0,0,1]);B.q(F,[p,y-.1,-.28],[q,y-.1,-.28],[q,yb,-.28],[p,ya,-.28],[0,0,-1]);terc(1.03);const t=.09;quad(F,[p,ya+.02,.1],[q,yb+.02,.1],[q,yb+.02,-.32],[p,ya+.02,-.32],[0,1,0]);quad(F,[p,ya-t,.1],[q,yb-t,.1],[q,yb+.02,.1],[p,ya+.02,.1],[0,0,1]);quad(F,[p,ya-t,.1],[q,yb-t,.1],[q,yb-t,.02],[p,ya-t,.02],[0,-1,0])}
    const p=e?HL-.66:0,q=e?HL:.66;terra();baked(()=>B.box(F,p,q,y-.1,40.55,-.4,.1,'flrt'));terc();B.box(F,p-.05,q+.05,40.5,40.66,-.45,.17,'flrtb');if(!low){const u=Math.min(f(.1),f(.9)),v=Math.max(f(.1),f(.9));rail(F,u,v,y,-.18,.6)}
    // white dormer of three lights under a lunette
    const c=BC[e],d=-1.35,w=1.12,y0=40.15,y1=41.65;set(MAT.PLAIN,WHT);baked(()=>{B.box(F,c-w,c+w,39.55,y1,-3.4,d,'lr')});B.panel(F,c-w,c+w,39.55,y0,d);for(let i=0;i<3;i++)glass(B,F,c-w+.1+i*(2*w-.2)/3,c-w+.1+(i+1)*(2*w-.2)/3,y0,y1-.12,d-.03,low?1:10,(i*9+e*40)&255,LGT);for(let i=0;i<4;i++){const x=c-w+.1+i*(2*w-.2)/3;B.box(F,x-.06,x+.06,y0-.05,y1-.1,d-.05,d+.05,'flr')}B.box(F,c-w,c+w,y0-.1,y0,d-.05,d+.1,'ftb');B.panel(F,c-w,c+w,y1-.14,y1,d+.04);mo(F,c-w-.1,c+w+.1,y1,d+.04,[[0,0],[.1,.05],[.22,.12],[.22,.2],[0,.24]]);
    lead();baked(()=>{B.box(F,c-w-.1,c+w+.1,y1+.1,y1+.22,-3.6,d+.1,'t')});const N=low?6:14,O=segc(c,.52,y1+.2,.46,N);set(MAT.PLAIN,WHT);for(let i=0;i<N;i++){B.q(F,[O[i][0],y1+.2,d+.05],[O[i+1][0],y1+.2,d+.05],[...O[i+1],d+.05],[...O[i],d+.05],[0,0,1],'f',[.75,.75,.6,.6])}vault(F,c,y1+.2,[[.43,.54,d+.05,d+.2]],14);lead();for(let i=0;i<N;i++){const m=[O[i][0]+O[i+1][0]-2*c,O[i][1]+O[i+1][1]-2*y1,0];quad(F,[...O[i],d+.05],[...O[i+1],d+.05],[...O[i+1],-3.6],[...O[i],-3.6],m)}}
  // gable wall between slanting edges, pierced by three lights and a round one
  const c=HC,hw=v=>v>44?.78-(v-44)*.42:2.6-(v-39.58)*(1.82/4.42),top2=45.35;terra();sel(F,c);const H=[[c-1.84,c-.74,39.72,41.2],[c-.56,c+.56,39.72,41.98],[c+.74,c+1.84,39.72,41.2],[c-.38,c+.38,42.67,43.43]],Y=[...new Set([39.55,44,top2,...H.flatMap(q=>[q[2],q[3]])])].sort((p,q)=>p-q);
  baked(()=>{for(let i=0;i<Y.length-1;i++){const u=Y[i],v=Y[i+1],h=H.filter(q=>q[2]<=u+.001&&q[3]>=v-.001).sort((p,q)=>p[0]-q[0]);let A=[c-hw(u),c-hw(v)];for(const q of[...h,[c+hw(u),c+hw(v),0,0]]){const Z=q[3]?[q[0],q[0]]:[q[0],q[1]];B.q(F,[A[0],u,0],[Z[0],u,0],[Z[1],v,0],[A[1],v,0],[0,0,1]);A=[q[1],q[1]]}
      B.q(F,[c-hw(u),u,-.5],[c+hw(u),u,-.5],[c+hw(v),v,-.5],[c-hw(v),v,-.5],[0,0,-1])}
    arch(F,c,.56,.56,41.42,41.98,0,0,10);ringHole(F,c,43.05,.38)});
  for(const e of[-1,1]){terc(.95);win(F,c+e*1.29,.55,39.72,41.2,0,.08,low?1:10,LGT);white(F,c+e*1.29,.55,39.72,41.2,0,-.07,{t:.05})}terc(.95);win(F,c,.56,39.72,41.42,0,.08,low?1:10,LGT,{r:.56});white(F,c,.56,39.72,41.42,.56,-.07,{t:.05});
  glass(B,F,c-.38,c+.38,42.67,43.43,-.3,3,5,LGT,{arch:.38});terc(.9);for(let i=0;i<14;i++){const a=i/14*2*PI,b=(i+1)/14*2*PI,m=(a+b)/2;B.q(F,[c+Math.cos(a)*.38,43.05+Math.sin(a)*.38,0],[c+Math.cos(b)*.38,43.05+Math.sin(b)*.38,0],[c+Math.cos(b)*.38,43.05+Math.sin(b)*.38,-.3],[c+Math.cos(a)*.38,43.05+Math.sin(a)*.38,-.3],[-Math.cos(m),-Math.sin(m),0],'s',[.8,.8,.45,.45])}
  terc(1.03);vault(F,c,43.05,[[.38,.47,0,.06],[.47,.58,0,.12]],low?10:22,0,2*PI);for(let k=0;k<4;k++){const a=k*PI/2,x=c+Math.cos(a)*.5,h=43.05+Math.sin(a)*.5;B.box(F,x-.1,x+.1,h-.12,h+.12,0,.17,'flrtb')}if(!low)relief(F,c,42.28,1.0,.36,0,[['c',spiral(-.2,.2,.12,1,0,8,1),.05,.1],['c',spiral(.2,.2,.12,-1,PI,8,1),.05,.1],['o',0,.15,.1,.12,.12]],14,8);
  mo(F,c-.98,c+.98,43.84,0,[[0,0],[.06,.03],[.1,.1],[.2,.16],[.2,.24],[0,.28]]);B.box(F,c-.12,c+.12,43.66,44.16,0,.24,'flrtb');
  // label over the lights, stepping up round the middle one
  const lb=(a,z,h)=>mo(F,a,z,h,0,[[0,0],[.08,.03],[.12,.1],[0,.14]]);lb(c-hw(41.7),c-.76,41.6);lb(c+.76,c+hw(41.7),41.6);vault(F,c,41.42,[[.72,.84,0,.1]],14,.34,PI-.34);B.box(F,c-.09,c+.09,41.98,42.45,0,.14,'flrtb');B.box(F,c-1.75,c-.74,39.55,39.68,0,.14,'flrtb');B.box(F,c+.74,c+1.75,39.55,39.68,0,.14,'flrtb');
  // coping
  for(const e of[-1,1])for(const[u,v]of[[39.58,44],[44,top2]]){const a=c+e*hw(u),b=c+e*hw(v),n=[e*(v-u),Math.abs(a-b),0],x=.1;terc(1.04);baked(()=>{quad(F,[a+e*x,u,.1],[b+e*x,v,.1],[b+e*x,v,-.55],[a+e*x,u,-.55],n);quad(F,[a-e*.05,u,.1],[b-e*.05,v,.1],[b+e*x,v,.1],[a+e*x,u,.1],[0,0,1]);quad(F,[a-e*.05,u,.1],[b-e*.05,v,.1],[b-e*.05,v,0],[a-e*.05,u,0],n.map(q=>-q));quad(F,[a-e*.0,u,-.55],[b,v,-.55],[b+e*x,v,-.55],[a+e*x,u,-.55],[0,0,-1])})}
  // pedestal and ball
  const p=F.at(c,-.22);terc(1.03);baked(()=>{B.box(F,c-.2,c+.2,45.1,45.95,-.42,-.02,'flrt');B.box(back(F),F.L-c-.2,F.L-c+.2,45.1,45.95,.0,.42,'f')});B.box(F,c-.27,c+.27,45.95,46.05,-.49,.05,'flrtb');B.lathe(p[0],p[1],[[.22,46.05],[.2,46.2],[.1,46.34],[.07,46.5],[.1,46.56],[.17,46.64],[.21,46.78],[.17,46.92],[.09,46.99],[0,47.0]],low?8:14);
  // kneeler piers with gadrooned urns
  for(const[a,z]of[PR[1],PR[2]]){const m=(a+z)/2;terra();baked(()=>{B.box(F,a,z,39.55,41.32,-.5,.1,'flrt')});terc();B.box(F,a-.08,z+.08,40.5,40.66,-.5,.17,'flrtb');B.box(F,a-.06,z+.06,41.3,41.44,-.55,.16,'flrtb');const q=F.at(m,-.2);B.lathe(q[0],q[1],[[.2,41.44],[.2,41.55],[.11,41.63],[.11,41.72],[.17,41.76],[.12,41.8],[.29,42.0],[.32,42.14],[.26,42.24],[.1,42.34],[.08,42.42],[.12,42.5],[.08,42.6],[0,42.63]],low?8:14)}}
// wall round a circular hole inside its square
function ringHole(F,c,h,r){const n=16;for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,s=t=>{const k=r/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t)));return[c+Math.cos(t)*k,h+Math.sin(t)*k,0]};B.q(F,[c+Math.cos(a)*r,h+Math.sin(a)*r,0],[c+Math.cos(b)*r,h+Math.sin(b)*r,0],s(b),s(a),[0,0,1])}}
// ---- the famous canopy: a glass roof with its gable to the street, hung on scrolled bars
function canopyH(F){const c=11.87,w=1.52,D1=3.15,y0=27.42,y1=27.86,yr=28.82,blk=(k=1)=>set(MAT.PLAIN,k3([24,26,26],k));sel(F,c);const pt=(s,d)=>F.at(s,d).slice(0,2),C=dark(new Frame([pt(c-w,0),pt(c-w,D1),pt(c+w,D1),pt(c+w,0)]));
  blk();baked(()=>{B.mould(C,0,C.L,[[-.08,y0],[.02,y0],[.04,y0+.04],[.0,y0+.07],[.0,y1-.07],[.05,y1-.05],[.08,y1],[-.08,y1]],{m0:0,m1:0});B.mould(back(C),0,C.L,[[.08,y0],[.08,y1]],{m0:.0001,m1:.0001})});
  // lettering on both long sides, and a fretted band across the front
  const t=ctx.txt('WIGMORE  HALL','serif');if(t)for(const k of[0,2]){const a=C.S[k],z=C.S[k+1],m=(a+z)/2;sign(B,C,m-1.12,m+1.12,y0+.09,y1-.09,.022,t,[206,210,208]);if(!low){set(MAT.PLAIN,[206,210,208]);for(const e of[-1,1]){const x=m+e*1.36;ring(B,C,x,(y0+y1)/2,.05,.075,0,.02,8);for(const q of[-.13,.13])B.box(C,x+q-.012,x+q+.012,y0+.1,y1-.1,0,.02,'f');for(const[u,v]of[[.06,.08],[-.06,.08],[.06,-.08],[-.06,-.08]])B.box(C,x+u-.014,x+u+.014,(y0+y1)/2+v-.02,(y0+y1)/2+v+.02,0,.02,'f')}}}
  if(!low){set(MAT.PLAIN,[84,92,90]);const a=C.S[1]+.12,z=C.S[2]-.12;for(let i=0;i<30;i++){const x=a+(z-a)*(i+.5)/30;if(i%6<4)B.box(C,x-.014,x+.014,y0+.11,y1-.11,0,.022,'f');else if(i%6===4)ring(B,C,x+(z-a)/60,(y0+y1)/2,.05,.08,0,.022,8)}}
  // slopes of green glass with lead rolls
  const E=.14,G_=[132,152,146],hi=(s,d,h)=>[...pt(s,d),h],yg=-.02;for(const e of[-1,1]){const Q=[hi(c+e*(w+E),D1+.05,y1-.03),hi(c+e*(w+E),0,y1-.03),hi(c,0,yr),hi(c,D1+.05,yr)];set(MAT.PLAIN,G_);slope(Q);const I=Q.map(p=>{const n=[F.tx*e*.5,F.ty*e*.5,-.83];return B.v(p[0],p[1],p[2]-.025,...n.map(v=>-v*-1),0,0,1/2048,1/2048,.9)});B.c=[168,190,182];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3]);
    blk();const n=6;for(let i=0;i<=n;i++){const d=(D1+.02)*i/n;bar(hi(c+e*(w+.05),d,y1+.02),hi(c,d,yr+.01),.022,4)}for(const k of[.5])bar(hi(c+e*w*k,0,y1+(yr-y1)*(1-k)-.05),hi(c+e*w*k,D1,y1+(yr-y1)*(1-k)-.05),.02,4)}
  bar(hi(c,0,yr+.02),hi(c,D1+.05,yr+.02),.04,5);for(let i=1;i<4;i++)bar(hi(c-w,D1*i/4,y1-.1),hi(c+w,D1*i/4,y1-.1),.025,4);
  // gable: glass behind a wreath and festoons of iron
  set(MAT.PLAIN,[150,170,162]);const g=dark(new Frame([pt(c-w,D1-.02),pt(c+w,D1-.02)]));B.q(g,[0,y1,0],[2*w,y1,0],[w,yr,0],[w,yr,0],[0,0,1]);B.q(g,[0,y1,-.01],[2*w,y1,-.01],[w,yr,-.01],[w,yr,-.01],[0,0,-1]);blk(1.2);for(const e of[-1,1]){const a=[w+e*w,y1],b=[w,yr],t=.07;quad(g,[...a,.05],[...b,.05],[b[0],b[1]-t*1.6,.05],[a[0]-e*t*2.2,a[1],.05],[0,0,1])}
  if(!low){blk(1.5);const y=(y1+yr)/2-.06;for(let i=0;i<14;i++){const a=i/14*2*PI;lump(B,g,w+Math.cos(a)*.17,y+Math.sin(a)*.22,.055,.035,.05,.02,a+PI/2)}for(const e of[-1,1]){const f=(x0,y0,x1,dr)=>{for(let i=0;i<7;i++){const u=i/6,x=x0+(x1-x0)*u,h=y0-dr*(1-(2*u-1)**2);lump(B,g,w+e*x,h,.045,.03,.04,.02,0)}};f(.24,y+.2,.62,.28);f(.66,y-.02,1.02,.16);for(const[x,h]of[[.24,y+.18],[.64,y+.02],[1.03,y-.06]])B.box(g,w+e*x-.012,w+e*x+.012,y1,h,.0,.03,'flr')}bar(hi(c,D1,yr-.1),hi(c,D1,y+.2),.02,4)}
  // lamps: a flame-shaped white glass on each front corner and on the point of the gable
  for(const[s,h]of[[c-w,y1],[c+w,y1],[c,yr]]){const p=pt(s,D1);blk();B.box(F,s-.07,s+.07,h-.02,h+.14,D1-.07,D1+.07,'flrtb');B.lathe(p[0],p[1],[[.05,h+.12],[.05,h+.17],[.13,h+.22],[.14,h+.27],[.05,h+.3]],8);set(MAT.PLAIN,[246,240,220]);B.lathe(p[0],p[1],[[.07,h+.3],[.13,h+.4],[.13,h+.47],[.08,h+.6],[.03,h+.7],[0,h+.73]],low?6:10);ctx.glow.push([p[0],p[1],h+.45,.35])}
  // hanging bars from the wall, with scrolls
  for(const e of[-1,1]){const A=P3(F,c+e*1.72,30.05,.08),Z=P3(F,c+e*(w-.02),y1+.06,D1-.12),L=t=>A.map((v,i)=>v+(Z[i]-v)*t);blk();B.box(F,c+e*1.72-.07,c+e*1.72+.07,29.97,30.13,.05,.12,'flrtb');bar(A,Z,.02,5);if(!low){const X=pt(c+e*1.7,0),Y=pt(c+e*1.55,D1),S=dark(new Frame(e<0?[X,Y]:[Y,X]));const at=t=>[S.L*(e<0?t:1-t),30.05+(y1+.06-30.05)*t];for(const[t,k]of[[.26,.6],[.52,1],[.78,.6]]){const[x,h]=at(t);for(const u of[-1,1])for(const v of[-1,1]){const q=spiral(u*.17*k,v*.14*k,.1*k,u*v,u>0?PI:0,9,1.1).map(p=>{const w=S.at(x+p[0],0);return[w[0],w[1],h+p[1]]});for(let i=0;i<q.length-1;i++)bar(q[i],q[i+1],.011,3)}if(k===1){const a=S.at(x,0);bar([a[0],a[1],h-.42],[a[0],a[1],h+.38],.014,3)}}}}
  // curved struts from the wall below
  for(const e of[-1,1]){const s=c+e*(w+.02);let p=null;blk();for(let i=0;i<=6;i++){const t=i/6*PI/2,q=P3(F,s,26.4+1.02*Math.sin(t),.1+.9*(1-Math.cos(t)));if(p)bar(p,q,.028,4);p=q}B.box(F,s-.05,s+.05,24.9,26.45,.05,.12,'flr')}
  // glazed poster stands on black posts with brass collars, either side of the way in
  for(const e of[-1,1]){const s=c+e*1.36,S=dark(new Frame(e<0?[pt(s,.3),pt(s,1.75)]:[pt(s,1.75),pt(s,.3)]));for(let i=0;i<4;i++){const q=S.at(S.L*i/3,0);blk();B.lathe(q[0],q[1],[[.055,24.1],[.055,25.55],[.032,25.6],[.032,27.45]],low?5:8);if(!low){set(MAT.PLAIN,[140,112,62]);B.lathe(q[0],q[1],[[.05,25.5],[.065,25.53],[.065,25.6],[.045,25.64]],8);B.lathe(q[0],q[1],[[.034,27.28],[.045,27.3],[.045,27.35],[.03,27.38]],8)}ctx.colliders.push([q[0],q[1],.15])}
    ctx.colliders.push(['w',...S.p[0],...S.p[1]]);for(const G of[S,back(S)]){blk();B.box(G,0,G.L,24.25,25.5,-.01,.05,'ftb');for(const[a,z,C]of[[.08,G.L/2-.04,[214,222,220]],[G.L/2+.04,G.L-.08,[196,150,136]]]){set(MAT.PLAIN,C);B.panel(G,a,z,24.34,25.42,.055);if(!low){set(MAT.PLAIN,k3(C,.62));for(let i=0;i<7;i++)B.panel(G,a+.1,z-.1-(i*37%5)*.06,24.45+i*.125,24.5+i*.125,.058)}}}
    if(e<0){const q=S.at(S.L*.66,0);ctx.glow.push([q[0],q[1],27.2,.3])}}}
function area(F){ // railings round the restaurant's area, with planting behind and a lectern for the menu
  const a=3.95,z=9.7,d=1.5,k=24.38,pt=(s,d)=>F.at(s,d).slice(0,2);sel(F,7);port(.95);const C=dark(new Frame([pt(a,.1),pt(a,d),pt(z,d),pt(z,.1)]));baked(()=>{B.mould(C,0,C.L,[[.12,G0],[.12,k-.04],[.08,k],[-.12,k]],{m0:0,m1:0})});B.mould(back(C),0,C.L,[[.12,k-.3],[.12,k]],{m0:.0001,m1:.0001});set(MAT.PLAIN,[38,40,36]);B.poly([pt(a,-.1),pt(a,d),pt(z,d),pt(z,-.1)].reverse(),[],24.2,1,ctx.triF);
  const n=low?16:52,I=[26,28,30];set(MAT.PLAIN,I);for(let i=0;i<C.S.length-1;i++){const u=C.S[i],v=C.S[i+1];B.box(C,u,v,25.12,25.16,-.02,.02,'ftb');const m=Math.max(1,Math.round((v-u)/(C.L/n)));for(let j=0;j<=m;j++){const q=C.at(u+(v-u)*j/m,0),big=j%6===0;B.lathe(q[0],q[1],big?[[.03,k],[.03,25.2],[.05,25.24],[.05,25.3],[.02,25.34],[.045,25.42],[0,25.5]]:[[.012,k],[.012,25.2],[.03,25.27],[0,25.36]],big&&!low?6:4)}ctx.colliders.push(['w',...C.p[i],...C.p[i+1]])}
  if(!low)for(let i=0;i<64;i++){const u=i/63,x=a+.25+(z-a-.5)*u,h=.1+.16*Math.abs(Math.sin(i*2.7)),p=pt(x,1.02+.3*Math.sin(i*5.1)),q=.07+.03*Math.sin(i*3.3);set(MAT.PLAIN,i%7===1?[128,84,60]:i%9===4?[120,58,58]:i%3?[40,52,34]:[58,66,42]);B.lathe(p[0],p[1],[[q*.5,24.25],[q,24.3+h*.5],[q*.6,24.3+h],[0,24.34+h]],5)}
  const p=pt(9.15,1.45);set(MAT.PLAIN,I);B.lathe(p[0],p[1],[[.03,24.3],[.03,25.9]],5);quad(F,[8.7,25.75,1.72],[9.6,25.75,1.72],[9.6,26.1,1.3],[8.7,26.1,1.3],[0,1,1]);set(MAT.PLAIN,[222,222,216]);quad(F,[9.0,25.79,1.7],[9.5,25.79,1.7],[9.5,26.09,1.34],[9.0,26.09,1.34],[0,1,1]);
  const t=ctx.txt('RESTAURANT','sans');set(MAT.PLAIN,[44,46,48]);B.box(F,9.9,11.0,26.72,27.02,.9,.95,'flrtb');sign(B,F,10.0,10.9,26.79,26.95,.955,t,[226,226,222]);bar(P3(F,10.0,27.0,.92),P3(F,10.0,27.5,.92),.015,4);bar(P3(F,10.9,27.0,.92),P3(F,10.9,27.5,.92),.015,4)}
// ---- what stands behind the front: the chambers' slate roof, the long hall, and the brick house on Welbeck Way
const HP=[[-1785.69,766.29],H0,H1,[-1784.61,813.34],[-1797.58,809.72],[-1789,778.37]],lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],STK=[150,126,92];
function hallBehind(F){const el=Math.hypot(HP[3][0]-H1[0],HP[3][1]-H1[1]),e=t=>lerp(H1,HP[3],t/el),w1=t=>lerp(H0,HP[0],t/16.29),w2=t=>lerp(HP[4],HP[5],t/32.5),RD=10.4;B.sel(-1780,765,'hero');
  const EA=lit(new Frame([H1,HP[3]]),20.8,45.5,1.3),WA=lit(new Frame([HP[4],HP[5],HP[0],H0]),20.8,45.5,1.3),h1=33.2,yB=34.9;const brick=()=>set(MAT.BRICK,STK);
  const fe=12.1,fw=11.3,wl=WA.L,Ea=e(fe),Wa=w1(fw);
  brick();baked(()=>{B.panel(EA,0,fe,20.8,40,0);B.panel(EA,fe,el-RD,20.8,h1,0);B.panel(EA,el-RD,el,20.8,yB,0);B.panel(WA,0,RD,20.8,yB,0);B.panel(WA,RD,wl-fw,20.8,h1,0);B.panel(WA,wl-fw,wl,20.8,40,0);const K=dark(new Frame([Ea,Wa]));B.panel(K,0,K.L,h1-.5,40.2,0)});
  // slate roof of the front block, its stacks, and the roof behind the gable
  const r0=39.58,r1=44.4,q=(s,d,h)=>[...hp(s,d),h];slate();baked(()=>{slope([q(0,-.45,r0),q(HL,-.45,r0),q(HL,-3.9,r1),q(0,-3.9,r1)]);slope([[...Wa,r0],[...Ea,r0],q(HL,-7.9,r1),q(0,-7.9,r1)]);lead();slope([q(0,-3.9,r1),q(HL,-3.9,r1),q(HL,-7.9,r1),q(0,-7.9,r1)]);brick();
    for(const[f,s0]of[[EA,0],[WA,1]]){const x=d=>s0?wl+d:-d;const P=[[x(-.45),39.55,0],[x(-3.9),r1,0],[x(-7.9),r1,0],[x(s0?-fw:-fe),39.55,0]];B.q(f,P[0],P[1],P[2],P[3],[0,0,1])}
    slate();const c=HC,hw=2.55;for(const k of[-1,1])slope([q(c+k*hw,-.3,39.58),q(c+k*hw,-3.6,39.58),q(c,-6,44.75),q(c,-.3,44.75)])});lead();bar(q(HC,-.5,44.77),q(HC,-5.5,44.77),.07,5);bar(q(0,-3.9,r1),q(HL,-3.9,r1),.08,5);B.q(F,[HC-2.5,39.58,-.45],[HC+2.5,39.58,-.45],[HC,44.7,-.45],[HC,44.7,-.45],[0,0,-1]);
  const stack=(s,d,w,l,y1,n)=>{set(MAT.BRICK,[146,78,58]);baked(()=>{B.box(F,s-w/2,s+w/2,39.55,y1,d-l,d,'flrt');B.box(back(F),F.L-s-w/2,F.L-s+w/2,39.55,y1,-d,-d+l,'f')});port(.9);B.box(F,s-w/2-.07,s+w/2+.07,y1-.25,y1-.05,d-l-.07,d+.07,'flrtb');terc(.9);for(let i=0;i<n;i++){const p=F.at(s,d-l*(i+.5)/n);B.lathe(p[0],p[1],[[.13,y1],[.15,y1+.1],[.11,y1+.18],[.1,y1+.65],[.14,y1+.7],[.14,y1+.78],[.07,y1+.78]],low?6:8)}};stack(.42,-5.2,.7,2,45.2,4);stack(HL-.42,-5.2,.7,2,45.0,4);
  // the hall: a long pitched roof with a glazed ridge light over the barrel vault
  const A=lerp(Wa,Ea,.5),Ze=e(el-RD),Zw=w2(RD),Zm=lerp(Zw,Ze,.5),yr=38.1,at=t=>[...lerp(A,Zm,t),yr],W=[Wa,HP[0],HP[5],Zw],tw=[0,.18,.55,1];slate();baked(()=>{for(let i=0;i<4;i++){const a=i/4,b=(i+1)/4;slope([[...lerp(Ea,Ze,a),h1],[...lerp(Ea,Ze,b),h1],at(b),at(a)])}for(let i=0;i<3;i++){const u=[...W[i],h1],v=[...W[i+1],h1],p=at(tw[i]),r=at(tw[i+1]);slope([u,v,r]);slope([u,r,p])}});
  const S=dark(new Frame([lerp(A,Zm,.1),lerp(A,Zm,.9)])),T=back(S);for(const f of[S,T]){set(MAT.PLAIN,[150,154,154]);B.box(f,0,f.L,yr-.9,yr+.25,0,.75,'f');B.box(f,0,f.L,yr+.2,yr+.3,0,.82,'ftb');const n=low?6:18;for(let i=0;i<n;i++){const a=f.L*i/n,b=f.L*(i+1)/n;glass(B,f,a+.05,b-.05,yr-.45,yr+.18,.757,3,i*11&255,[120,126,126])}set(MAT.PLAIN,[148,164,166]);quad(f,[0,yr+.3,.82],[f.L,yr+.3,.82],[f.L,yr+.85,0],[0,yr+.85,0],[0,1,.6]);set(MAT.PLAIN,[120,124,124]);if(!low)for(let i=0;i<=n;i++){const s=f.L*i/n;bar(P3(f,s,yr+.32,.82),P3(f,s,yr+.87,0),.025,3)}}
  for(const[s,n]of[[0,-1],[S.L,1]]){set(MAT.PLAIN,[150,154,154]);B.q(S,[s,yr-.9,-.75],[s,yr-.9,.75],[s,yr+.3,.75],[s,yr+.3,-.75],[n,0,0],'s');B.q(S,[s,yr+.3,-.8],[s,yr+.3,.8],[s,yr+.85,0],[s,yr+.85,0],[n,0,0],'s')}
  // the house on Welbeck Way: flat roof
  lead();baked(()=>{B.poly([Ze,HP[3],HP[4],Zw],[],yB-.35,1,ctx.triF);brick();const K=dark(new Frame([Zw,Ze]));B.panel(K,0,K.L,h1-.3,yB,0);B.panel(back(K),0,K.L,yB-.4,yB,.3);B.box(K,0,K.L,yB-.02,yB+.05,-.3,.05,'ftb');
    for(const f of[new Frame([e(el-RD),HP[3]]),new Frame([HP[4],w2(RD)])]){f.R=null;port(.9);B.box(f,0,f.L,yB-.02,yB+.05,-.3,.05,'ftb');brick();B.panel(back(f),0,f.L,yB-.4,yB,.3)}})}
// Welbeck Way: stone ground storey with the artistes' entrance, red doors, and three rows of white casements under lead-topped bands
function rear(){const F=lit(new Frame([HP[3],HP[4]]),20.8,35.6,.5),g=21.42,L=F.L;B.sel(-1791,811,'hero');const br=()=>set(MAT.BRICK,RED),st=(k=1)=>set(MAT.ASHLAR,k3(STO,k)),y=v=>g+v;
  const R3=[[.55,2.55],[3.6,5.8],[6.75,9.05],[10.2,12.5]],W1=[[3.4,4.95,3.5,5.95],[6.8,9.15,4.55,5.95],[11.1,12.75,4.5,5.95]],H=[...R3.flatMap(([a,z])=>[[a,z,y(7.75),y(9.15)],[a,z,y(10.95),y(12.3)]]),...W1.map(q=>[q[0],q[1],y(q[2]),y(q[3])]),[.25,1.6,20.8,y(2.55)],[2.65,2.95,y(1.45),y(2.3)],[3.45,3.8,y(1.45),y(2.3)],[4.75,5.05,y(1.45),y(2.3)],[5.55,5.9,y(1.45),y(2.3)],[6.85,9.1,20.8,y(2.95)],[11.25,13.0,20.8,y(2.6)]];
  br();baked(()=>wall(F,0,L,y(3.3),y(13.5),0,H));st();baked(()=>wall(F,0,L,20.8,y(3.3),.04,H));port(.92);B.box(F,0,L,y(13.45),y(13.6),-.3,.07,'ftb');br();B.panel(back(F),0,L,y(13)-.1,y(13.5),.3);
  // white casements
  const cas=(a,z,y0,y1,n)=>{const d=-.12;st(.9);rec(F,a,z,y0,y1,0,.12);const w=(z-a)/n;for(let i=0;i<n;i++)glass(B,F,a+i*w,a+(i+1)*w,y0,y1,d,1,(a*23+i*7)&255,WHT);set(MAT.PLAIN,WHT);for(let i=0;i<=n;i++)B.box(F,a+i*w-.05,a+i*w+.05,y0,y1,d,d+.07,'flr');B.box(F,a,z,y0,y0+.08,d,d+.07,'ft');B.box(F,a,z,y1-.08,y1,d,d+.07,'fb');if(y1-y0<2)B.box(F,a,z,y0+(y1-y0)*.62,y0+(y1-y0)*.62+.06,d,d+.06,'ftb');else B.box(F,a,z,y0+1.4,y0+1.52,d,d+.07,'ftb')};
  for(const[a,z]of R3){cas(a,z,y(7.75),y(9.15),3);cas(a,z,y(10.95),y(12.3),3)}for(const q of W1)cas(q[0],q[1],y(q[2]),y(q[3]),q[0]>6&&q[0]<8?3:2);
  for(const[a,z,h]of[[.3,L-.3,9.22],[.3,L-.3,12.38],[3.1,L-.25,6.02]]){set(MAT.PLAIN,WHT);mo(F,a,z,y(h),0,[[0,0],[.05,.02],[.07,.12],[.2,.2],[.2,.26],[0,.26]]);lead();B.box(F,a-.02,z+.02,y(h)+.26,y(h)+.31,0,.23,'flrt')}st(.85);for(const[a,z,h]of[[.3,L-.3,7.6],[.3,L-.3,10.8],[6.5,L-.25,4.38]])B.box(F,a,z,y(h),y(h)+.14,0,.1,'flrtb');
  // the stone storey: cornice, hooded ends, lettering, doors
  st();baked(()=>mo(F,0,L,y(3.05),.04,[[0,0],[.06,.03],[.09,.12],[.22,.18],[.22,.26],[0,.3]]));
  for(const[c,w,r]of[[.98,1.0,.9],[12.05,1.45,1.05]]){const n=low?8:16,O=segc(c,w,y(3.2),r,n);st(.95);baked(()=>{for(let i=0;i<n;i++){B.q(F,[O[i][0],y(3.2),.07],[O[i+1][0],y(3.2),.07],[...O[i+1],.07],[...O[i],.07],[0,0,1],'f',[1,1,.7,.7])}});vault(F,c,y(3.2)+r-(w*w+r*r)/(2*r),[[(w*w+r*r)/(2*r)-.16,(w*w+r*r)/(2*r)+.02,.05,.34]],n,PI/2-Math.asin(Math.min(1,w/((w*w+r*r)/(2*r)))),PI/2+Math.asin(Math.min(1,w/((w*w+r*r)/(2*r)))));lead();for(let i=0;i<n;i++)quad(F,[O[i][0],O[i][1]+.03,.37],[O[i+1][0],O[i+1][1]+.03,.37],[O[i+1][0],O[i+1][1]+.1,0],[O[i][0],O[i][1]+.1,0],[O[i][0]-c,1,0])}
  const sg=(t,a,z,h0,h1)=>{const q=ctx.txt(t,'serif');st(1.04);B.box(F,a-.1,z+.1,h0-.08,h1+.08,.04,.09,'flrtb');sign(B,F,a,z,h0,h1,.095,q,[48,42,36])};sg('WIGMORE HALL',2.75,5.75,y(2.58),y(2.92));sg('ARTISTES ENTRANCE',.14,1.72,y(2.66),y(2.84));sg('EMERGENCY EXIT',11.0,13.1,y(2.72),y(2.95));
  for(const[a,z]of[[2.65,2.95],[3.45,3.8],[4.75,5.05],[5.55,5.9]]){st(.9);rec(F,a,z,y(1.45),y(2.3),.04,.2);glass(B,F,a,z,y(1.45),y(2.3),-.16,1,(a*9)&255,WHT)}st(1.03);B.box(F,2.2,6.1,y(1.25),y(1.42),.04,.12,'flrtb');
  const red=(k=1)=>set(MAT.PLAIN,k3([132,18,26],k));st(.85);for(const[a,z,h,d]of[[.25,1.6,2.55,.6],[6.85,9.1,2.95,.22],[11.25,13.0,2.6,.65]])rec(F,a,z,g-.5,y(h),.04,d+.04,{nosill:1});
  red();B.panel(F,6.85,9.1,20.8,y(2.3),-.22);set(MAT.PLAIN,[226,226,222]);B.panel(F,6.85,9.1,y(2.3),y(2.95),-.2);red(.9);B.box(F,6.85,9.1,y(2.24),y(2.34),-.22,-.1,'ftb');for(const[a,z]of[[6.95,7.95],[8.0,9.0]]){glass(B,F,a+.06,z-.06,y(1.5),y(2.18),-.205,3,8,[132,18,26]);red(1.1);B.box(F,a,z,20.8,y(.5),-.22,-.19,'flrt')}set(MAT.PLAIN,[90,10,16]);B.box(F,7.96,7.99,20.8,y(2.24),-.22,-.205,'f');
  red();B.panel(F,11.25,13.0,20.8,y(2.6),-.65);if(!low){red(1.12);for(const[a,z]of[[11.32,12.1],[12.16,12.94]])for(const[u,v]of[[.15,.7],[.8,1.5],[1.6,2.4]])B.box(F,a,z,y(u),y(v),-.65,-.62,'flrtb')}set(MAT.PLAIN,[86,58,40]);B.panel(F,.25,1.6,20.8,y(2.55),-.6);glass(B,F,.45,1.4,y(.9),y(2.3),-.59,3,4,[120,24,28]);
  // brick panels let into the stone, the round window, the iron rainwater pipe
  br();for(const[a,z]of[[2.1,6.2],[9.55,10.55]])B.box(F,a,z,y(a<5?.1:.35),y(a<5?1.15:2.7),.04,.055,'flrtb');for(const c of[.98]){const h=y(5.15);set(MAT.PLAIN,[40,42,44]);glass(B,F,c-.4,c+.4,h-.4,h+.4,.02,1,3,WHT,{arch:.4});st();vault(F,c,h,[[.4,.52,0,.08],[.52,.7,0,.16]],low?10:20,0,2*PI);B.box(F,c-.12,c+.12,h+.5,h+.9,0,.2,'flrtb')}
  set(MAT.PLAIN,[62,70,84]);for(const s of[.02,L-.05]){const p=F.at(s,.12);B.lathe(p[0],p[1],[[.07,g-.2],[.07,y(13.3)],[.14,y(13.4)],[.14,y(13.6)]],6)}
  const q=F.at(.9,.8);ctx.glow.push([q[0],q[1],y(2.4),.5])}
function hall(){const F=lit(new Frame([H0,H1]),G0,46.5,.35);hallFront(F);canopyH(F);area(F);hallBehind(F);rear()}
export function plan(c){const D=c.D;
  // the survey's ground sags toward the front of the hall; the pavement is level there
  {const g=D.hc;for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const x=g.x0+i*g.d-H0[0],y=g.y0+j*g.d-H0[1],s=x*HT[0]+y*HT[1],d=x*HT[1]-y*HT[0],h=24.05+.006*s;if(s>-9&&s<22&&d>-7&&d<5&&g.v[j*g.nx+i]<h*100)g.v[j*g.nx+i]=Math.round(h*100)}}
  for(const b of D.b)if([HALL,SHOP].includes(b.i)||[HALL,SHOP].includes(b.o))b.hero=KEY;
  // keep trees, people and street furniture out of the porches, the railings and from under the canopies
  const box=(f,a,z,d0,d1)=>{const P=[f(a,d0),f(a,d1),f(z,d1),f(z,d0)];return(x,y)=>inside(P,x,y)},Z=[box(hp,-.3,HL+.3,-1,3.9),box(sp,K-4,K+4,-1,4.3),box(sp,0,67,-1,1.1)],hit=(x,y)=>Z.some(z=>z(x,y));
  const T=D.pt.tree,k=T.map(([x,y])=>!hit(x,y));D.pt.tree=T.filter((_,i)=>k[i]);D.th=D.th.filter((_,i)=>k[i]);for(const n in c.inst){const l=c.inst[n];if(Array.isArray(l)&&n!=='tree')c.inst[n]=l.filter(q=>!hit(q[0],q[1]))}
  if(D.fence)D.fence=D.fence.filter(f=>f[0]===2||!f[1].some(p=>hit(p[0],p[1])))}
export function build(c){ctx=c;B=c.B;low=B.low;seed=7;const b=B.bake;B.ao=1;B.flag=0;B.emis=0;B.bake=false;shop();hall();B.bake=b;B.flag=0}
