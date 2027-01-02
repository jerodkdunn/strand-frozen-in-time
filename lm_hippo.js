// The London Hippodrome, Cranbourn Street and Charing Cross Road (Frank Matcham, 1900): red terracotta fronts with shallow oriels,
// a round turret at each end, and on the cut corner a pedimented bay, a square tower and an open crown carrying a chariot.
// Set out from eleven street photographs whose cameras were solved together with the survey outline.
// One path P runs round the public sides: Leicester Court, the west turret, Cranbourn Street (s), the cut corner, Charing Cross Road (u), the north turret.
// s and u are metres along the two fronts, d stands out towards the street, heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{SW,SH}from'./brands.js?v=87c20b03';
import{glass,sign}from'./facade.js?v=87c20b03';
import{lump,ionic,ionPilaster,swag}from'./orders.js?v=87c20b03';
import{kit}from'./lm_mch_kit.js?v=87c20b03';
const KEY='hippo',NUM=[39,40],PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,min=Math.min,max=Math.max,abs=Math.abs;
const TC=[180,126,89],TCD=[160,104,64],LEA=[104,110,114],SLT=[74,76,82],BLK=[22,23,26],GRN=[58,60,63],FRM=[62,38,32],BRK=[146,92,72],DRS=[214,206,188],CRN=[54,46,39],LET=[238,238,234],GOLD=Object.assign([150,112,54],{mt:.95});
// ---------------------------------------------------------------- setting out
const O=[-453.52,159.94],T=(l=>[39.37/l,15.08/l])(hyp(39.37,15.08)),N=[T[1],-T[0]],S=(s,d=0)=>[O[0]+T[0]*s+N[0]*d,O[1]+T[1]*s+N[1]*d];
const V=S(44.25),T2=(a=>[sin(a),cos(a)])(Math.atan2(1.76,27.68)-.0059),N2=[T2[1],-T2[0]],X=(u,d=0)=>[V[0]+T2[0]*u+N2[0]*d,V[1]+T2[1]*u+N2[1]*d];
const TH=125.85*PI/180,TO=[sin(TH),cos(TH)],TR=[-TO[1],TO[0]],K0=(l,b)=>[V[0]+TR[0]*(l+.28)+TO[0]*b,V[1]+TR[1]*(l+.28)+TO[1]*b]; // the corner's own axes: l along the cut, b out over the street
const CW=[-454.6,161.25],RW=1.58,NWc=[-465.2,210.9],NE=[-419.46,205.53];
const G0=19.2,GF=20.3,F1=24.85,E1=27.25,C1=27.95,B1=28.95,E3=34.46,CT=38,PT=39.02;
const ang=(n)=>Math.atan2(n[1],n[0]);
const arcPts=(c,r,a,b,n)=>[...Array(n+1)].map((_,i)=>{const t=a+(b-a)*i/n;return[c[0]+cos(t)*r,c[1]+sin(t)*r]});
const wd=(()=>{const dx=CW[0]-1.55-NWc[0],dy=CW[1]-NWc[1],l=hyp(dx,dy);return[dx/l,dy/l]})(),NW=[wd[1],-wd[0]];
// north turret: a circle touching both the road front and the return
const RN=1.4,nb=[-419.46-(-411.58),205.53-204.78],nl=hyp(...nb),NB=[nb[1]/nl,-nb[0]/nl],CN=(()=>{const a=X(0,-RN),p=[-411.58-NB[0]*RN,204.78-NB[1]*RN],t=((p[0]-a[0])*NB[0]+(p[1]-a[1])*NB[1])/(T2[0]*NB[0]+T2[1]*NB[1]);return[a[0]+T2[0]*t,a[1]+T2[1]*t]})();
const AW=arcPts(CW,RW,ang(NW),ang(N),8),AN=arcPts(CN,RN,ang(N2),ang(NB),6);
const PP=[NWc,...AW,S(40.95),K0(-2.8,-2.05),K0(2.4,-2.05),X(3.42),...AN,NE];
const SITE=[NWc,S(-2.2),S(-.5,.6),S(33,.6),S(42,2.7),K0(0,2.6),X(3,2.7),X(18,.6),X(29,.6),NE].map(p=>p);
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
// the building itself, and the strip of Cranbourn Street in front of it, where the photographs of 2021 to 2026 show no trees
const FRONT=[S(-6,.5),S(-6,14),S(33,14),S(33,.5)];
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero=KEY;if(!D.pt)return;const k=kit(ctx,O,0),out=D.pt.tree&&D.pt.tree.map(t=>inP(FRONT,t[0],t[1]));if(out){if(D.th)D.th=D.th.filter((_,i)=>!out[i]);D.pt.tree=D.pt.tree.filter((_,i)=>!out[i])}k.sweep(D,(x,y)=>inP(SITE,x,y))}
// ---------------------------------------------------------------- hand tools
let ctx,K,B,low,P,oS,oX,oC,oA,oN,LC;
const mt=(m,c,k=1)=>{B.m=m;B.c=k===1?c:c.map(v=>min(255,v*k));B.flag=0;B.p2=0;B.emis=0};
const tc=(k=1)=>mt(MAT.ASHLAR,TC,k),pl=(k=1)=>mt(MAT.PLAIN,TC,k),le=(k=1)=>mt(MAT.LEAD,LEA,k),bk=(k=1)=>mt(MAT.PLAIN,BLK,k),ir=()=>mt(MAT.PLAIN,[32,34,36]),fr=()=>mt(MAT.PLAIN,FRM);
const bake=f=>K.bake(true,f),fine=f=>{if(!low)f()};
const at=(F,s,kind='hero')=>{const p=F.at(s,0);B.sel(p[0],p[1],kind)};
const near=(F,s,f)=>{if(low)return;at(F,s,'hi');f();at(F,s)};
const H=(c,w,y0,y1)=>({a:c-w,z:c+w,y0,y1});
let seed=3;
// window in an opening: frame of dark red wood, one sash over the other or a pair of casements
function win(F,c,w,y0,y1,d=0,o={}){const D=o.D??.24;seed=(seed*7+13)&255;if(low){glass(B,F,c-w,c+w,y0,y1,d-.08,4,seed,FRM,o.arch?{arch:o.arch}:{});if(o.n===2){fr();B.panel(F,c-.07,c+.07,y0,y1,d-.05)}return}
  pl(.94);if(!o.arch)K.rev(F,{a:c-w,z:c+w,y0,y1},d,D);glass(B,F,c-w,c+w,y0,y1,d-D+.02,4,seed,FRM,o.arch?{arch:o.arch}:{});
  const g=o.D2??.07;fr();const q=(a,z,u,v)=>B.box(F,a,z,u,v,d-D,d-D+g,v-u>z-a?'flr':'ftb');if(o.n===2)q(c-.085,c+.085,y0,y1);if(o.n===3){q(c-w*.36,c-w*.36+.09,y0,y1-.02);q(c+w*.36-.09,c+w*.36,y0,y1-.02)}
  const m=y0+(y1-y0)*(o.m??.5);if(o.m!==0)q(c-w+.05,c+w-.05,m-.03,m+.03);if(o.sill){pl();B.box(F,c-w-.1,c+w+.1,y0-.12,y0,d,d+.1,'flrtb')}}
const lat=(F,s,d,p,n)=>{const q=F.at(s,d);B.lathe(q[0],q[1],p,n,{F:F.R?{R:F.R,nx:q[4],ny:q[5],tx:q[2],ty:q[3]}:null,s})};
const open=f=>{const M=B.M;B.M=B.mesh('marks');f();B.M=M}; // lettering and railings: see-through, so they cast no solid shadow
const sld=(F,a,z,pr,o={})=>B.mould(F,a,z,pr,{m0:0,m1:0,...o});
// arch: wall round a round or elliptical head between r0 and r1, soffit, moulded ring
function arch(F,c,w,y0,y1,r0,r1,d,dep,o={}){const ey=o.rise??w,n=low?6:12,sp=y1-ey;if(r0<y0-.01)B.panel(F,c-w,c+w,r0,y0,d);if(r1>y1+.01)B.panel(F,c-w,c+w,y1,r1,d);
  for(let i=0;i<n;i++){const t=PI*(n-i)/n,u=PI*(n-i-1)/n,p=[c+cos(t)*w,sp+sin(t)*ey],q=[c+cos(u)*w,sp+sin(u)*ey],m=(t+u)/2;B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],y1,d],[p[0],y1,d],[0,0,1]);B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],q[1],d-dep],[p[0],p[1],d-dep],[-cos(m),-sin(m),0],'s',[.75,.75,.35,.35])}
  const e=[.75,.4,.4,.8];B.q(F,[c-w,y0,d],[c-w,y0,d-dep],[c-w,sp,d-dep],[c-w,sp,d],[1,0,0],'s',e);B.q(F,[c+w,y0,d],[c+w,y0,d-dep],[c+w,sp,d-dep],[c+w,sp,d],[-1,0,0],'s',e);B.q(F,[c-w,y0,d],[c+w,y0,d],[c+w,y0,d-dep],[c-w,y0,d-dep],[0,1,0],'t',[.9,.9,.5,.5]);
  if(o.ring)ring(F,c,sp,w,o.ring,ey/w,d,o.x??.1,0,PI,o.pr)}
// moulded ring of radius r..r+t standing x out of the plane d
function ring(F,c,h,r,t,ey,d,x,a0=0,a1=2*PI,pr){const n=max(4,Math.round((low?6:14)*(a1-a0)/PI)),Q=(!low&&pr)||(low?[[0,x],[1,x],[1,0]]:[[0,x*.7],[.35,x*.7],[.45,x],[.9,x],[1,0]]);for(let i=0;i<n;i++){const s=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,m=(s+u)/2,G=(v,q)=>{const R=r+q[0]*t;return[c+cos(v)*R,h+sin(v)*(R-r+r*ey),d+q[1]]};for(let j=0;j<Q.length-1;j++){const k=Q[j],l=Q[j+1],dr=(l[0]-k[0])*t,dx=l[1]-k[1],L=hyp(dr,dx)||1;B.q(F,G(s,k),G(u,k),G(u,l),G(s,l),[-cos(m)*dx/L,-sin(m)*dx/L,dr/L])}if(!low)B.q(F,G(s,[0,0]),G(u,[0,0]),G(u,Q[0]),G(s,Q[0]),[-cos(m),-sin(m),0],'s')}}
// flat shape of any outline, front face and edge, in a frame
function shape(F,pts,d0,d,ao=1){const I=pts.map(p=>B.fv(F,p[0],p[1],d,0,0,1,p[0],p[1],ao));for(const t of ctx.triF(pts,[]))B.tri(I[t[0]],I[t[1]],I[t[2]]);if(d0==null)return;let A=0;pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length];A+=a[0]*b[1]-b[0]*a[1]});const k=A>0?1:-1;pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length],l=hyp(b[0]-a[0],b[1]-a[1]);if(l>.001)B.q(F,[a[0],a[1],d0],[b[0],b[1],d0],[b[0],b[1],d],[a[0],a[1],d],[k*(b[1]-a[1])/l,-k*(b[0]-a[0])/l,0],'s',[.6,.6,1,1])})}
// turned balusters under a rail
function bal(F,a,z,h,ht,d,o={}){const w=.24,L=z-a;if(L<.3)return;pl();if(low){B.box(F,a,z,h,h+ht,d-w,d,'ft');if(o.back)B.q(F,[a,h,d-w],[z,h,d-w],[z,h+ht,d-w],[a,h+ht,d-w],[0,0,-1]);return}
  B.box(F,a,z,h,h+.14,d-w,d,'ft');B.box(F,a,z,h+ht-.16,h+ht,d-w-.03,d+.04,'ftb');if(o.back)for(const[u,v]of[[h,h+.14],[h+ht-.16,h+ht]])B.q(F,[a,u,d-w],[z,u,d-w],[z,v,d-w],[a,v,d-w],[0,0,-1]);
  const np=max(1,Math.round(L/(o.pier||2.8))),pw=o.pw??.34;for(let i=o.in?1:0;i<=np-(o.in?1:0);i++){const c=a+pw/2+(L-pw)*i/np;B.box(F,c-pw/2,c+pw/2,h,h+ht+.03,d-w-.05,d+.07,'flrt')}
  for(let i=0;i<np;i++){const x=a+pw+(L-pw)*i/np,y=a+(L-pw)*(i+1)/np,n=max(1,Math.floor((y-x)/.25));for(let k=0;k<n;k++){const c=x+(k+.5)*(y-x)/n,m=d-w/2,y0=h+.14,y1=h+.14+(ht-.3)*.36,y2=h+ht-.16;for(const[A,Z,r,s]of[[y0,y1,.045,.095],[y1,y2,.095,.045]]){B.q(F,[c-r,A,m],[c,A,m+r],[c,Z,m+s],[c-s,Z,m],[-.7,0,.7]);B.q(F,[c,A,m+r],[c+r,A,m],[c+s,Z,m],[c,Z,m+s],[.7,0,.7])}}}}
// iron railing in the plane d
function rail(F,a,z,y,h,d){ir();B.flag=10;const x=F.breaks(a,z);open(()=>{for(let i=0;i<x.length-1;i++)for(const e of[1,-1]){const v=[[x[i],0],[x[i+1],0],[x[i+1],h],[x[i],h]].map(([s,t])=>B.fv(F,s,y+t,d,0,0,e,s,t,1));B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}});B.flag=0;ir();B.box(F,a,z,y+h-.05,y+h,d-.03,d+.03,'ft');fine(()=>B.box(F,a,z,y+.05,y+.1,d-.025,d+.025,'ft'))}
// carved shield and scrolls filling a small field
function carv(F,c,y,w,h,d,n=5){if(low)return;pl(.93);lump(B,F,c,y,w*.26,h*.44,.1,d);for(let i=1;i<n;i++){const t=i/(n-1);for(const e of[-1,1])lump(B,F,c+e*w*(.24+.26*t),y+h*(.24-.5*t)*(i%2?1:.4),w*.13,h*.2,.075,d,e*.7)}}
// the great scrolled brackets of the first floor: profile swings in from the foot and out under the cornice
const SCR=[[.34,0],[.36,.06],[.2,.2],[.1,.4],[.12,.56],[.26,.72],[.44,.84],[.5,.94],[.5,1]];
function scroll(F,c,w,n,y0=F1,y1=E1,k=1,d=0){pl();const q=(low?[SCR[0],SCR[3],SCR[6],SCR[8]]:SCR).map(p=>[d+p[0]*k,y0+p[1]*(y1-y0)]);for(const e of[-1,1]){const s=c+e*w/2;for(let j=0;j<q.length-1;j++){const u=q[j],v=q[j+1],o=low?0:.05*k;if(u[0]-o>d+.03||v[0]-o>d+.03)B.q(F,[s,u[1],d-.02],[s,v[1],d-.02],[s,v[1],max(d,v[0]-o)],[s,u[1],max(d,u[0]-o)],[e,0,0],'s',[.5,.5,.9,.9])}}if(low){sld(F,c-w/2,c+w/2,q);return}sld(F,c-w/2,c+w/2,q.map(p=>[p[0]-.05*k,p[1]]));const g=w/n;for(let i=0;i<n;i++)sld(F,c-w/2+g*(i+.14),c-w/2+g*(i+.86),q);B.box(F,c-w/2-.03,c+w/2+.03,y1-.16,y1,d,d+.54*k,'flrb');for(const e of[-1,1])lump(B,F,c+e*w*.3,y1-.34,w*.17,.14,.1,d+.42*k)}
// carved console with a mask, the smaller supports beside a window
function term(F,c,w,d,y0=F1+.45,y1=E1){scroll(F,c,w,1,y0,y1,.86,d);if(low)return;pl(.95);lump(B,F,c,y1-.42,w*.34,.2,.14,d+.36);lump(B,F,c,y1-.85,w*.3,.26,.1,d+.2);lump(B,F,c,y0+.72,w*.24,.3,.08,d+.1)}
const csign=(F,t,f,a,z,y0,h,d,col,rise=()=>0,n=14)=>{const e=ctx.txt?.(t,f);if(!e)return;const m=B.m,c=B.c,fl=B.flag;B.m=MAT.PLAIN;B.c=col;B.flag=2;const u=k=>(e.x+1.5+(e.w-3)*k)/SW,v1=(e.y+1.5)/SH,v0=(e.y+62.5)/SH;open(()=>{for(let i=0;i<n;i++){const p=i/n,q=(i+1)/n,A=a+(z-a)*p,Z=a+(z-a)*q,I=[[A,y0+rise(p),u(p),v0],[Z,y0+rise(q),u(q),v0],[Z,y0+h+rise(q),u(q),v1],[A,y0+h+rise(p),u(p),v1]].map(r=>B.fv(F,r[0],r[1],d,0,0,1,r[2],r[3],1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}});B.m=m;B.c=c;B.flag=fl};
const put=(F,t,c,w,y0,h,d,col=LET,f='serif')=>{const e=ctx.txt?.(t,f);if(e)open(()=>sign(B,F,c-w/2,c+w/2,y0,y0+h,d,e,col))};
// ---------------------------------------------------------------- ground floor
function pillar(F,c,w=.84){const g=GF;mt(MAT.GRANITE,GRN);bake(()=>{B.box(F,c-w/2,c+w/2,G0,23.95,0,.14,'flr')});B.box(F,c-w/2-.05,c+w/2+.05,G0,g+.45,0,.2,'flrt');pl();sld(F,c-w/2-.02,c+w/2+.02,low?[[.14,23.95],[.34,24.7],[.34,F1]]:[[.14,23.95],[.2,24],[.2,24.1],[.15,24.15],[.17,24.35],[.3,24.6],[.36,24.68],[.36,F1]]);fine(()=>{for(const e of[-.24,0,.24])lump(B,F,c+e*w,24.45,.09,.17,.08,.18)})}
// shopfront between two pillars: lights over a transom, doors in the middle
function shop(F,a,z,o={}){const d=-.16,c=(a+z)/2,w=z-a,g=GF;bk();bake(()=>{B.panel(F,a,z,G0,F1,d-.3);B.panel(F,a-.36,a,G0,F1,-.02);B.panel(F,z,z+.34,G0,F1,-.02)});for(const[q,e]of[[a,1],[z,-1]])B.q(F,[q,G0,d-.3],[q,F1,d-.3],[q,F1,-.02],[q,G0,-.02],[e,0,0],'s',[.4,.4,.8,.8]);
  bk(1.2);B.box(F,a,z,23.95,24.74,d-.3,.1,'flrb');B.box(F,a,z,24.74,F1,0,.16,'ftlr');if(o.t)put(F,o.t,c,min(w*.88,o.t.length*.4),24.02,.55,.115);
  const n=o.n||3,cols=[...Array(n)].map((_,i)=>[a+.06+(w-.12)*i/n+.04,a+.06+(w-.12)*(i+1)/n-.04]);
  for(const[i,[p,q]]of cols.entries()){const door=o.door&&i===(n>>1);if(o.pale)mt(MAT.PLAIN,[222,221,214]);if(o.pale)B.panel(F,p,q,22.9,23.9,d-.03);else glass(B,F,p,q,22.9,23.9,d-.03,4,(seed+=31)&255,BLK);glass(B,F,p,q,door?g+.08:g+.5,22.72,d-.03,door?5:2,(seed+=29)&255,BLK)}
  bk();if(!o.door)B.box(F,a,z,G0,g+.46,d-.3,d+.04,'ft');B.box(F,a,z,22.72,22.9,d-.05,d+.07,'ftb');for(let i=0;i<=n;i++){const s=a+.06+(w-.12)*i/n;B.box(F,s-.05,s+.05,g,23.95,d-.05,d+.05,'flr')}
  if(o.door){const[p,q]=cols[n>>1],m=(p+q)/2;B.box(F,m-.04,m+.04,g,22.72,d-.03,d+.02,'flr');B.box(F,a,p,G0,g+.46,d-.3,d+.04,'ftr');B.box(F,q,z,G0,g+.46,d-.3,d+.04,'ftl')}}
// ---------------------------------------------------------------- first floor
const RC=-.42;
function first(F,c,hw=2.3){const y1=E1,ops=[H(c,.78,25.35,27.05),H(c-1.72,.3,25.35,26.85),H(c+1.72,.3,25.35,26.85)];bake(()=>{tc(.92);K.wall(F,c-hw,c+hw,F1,y1,RC,ops)});win(F,c,.78,25.35,27.05,RC,{n:2,m:.66,D:.16});for(const e of[-1,1])win(F,c+e*1.72,.3,25.35,26.85,RC,{D:.16});
  pl();for(const e of[-1,1]){const s=c+e*hw;B.q(F,[s,F1,RC],[s,F1,0],[s,y1,0],[s,y1,RC],[-e,0,0],'s',[.5,.85,.8,.45])}B.q(F,[c-hw,y1,RC],[c+hw,y1,RC],[c+hw,y1,0],[c-hw,y1,0],[0,-1,0],'t',[.3,.3,.6,.6]);B.q(F,[c-hw,F1+.02,RC],[c+hw,F1+.02,RC],[c+hw,F1+.02,0],[c-hw,F1+.02,0],[0,1,0],'t',[.5,.5,.9,.9]);
  // bulging sill under the middle light, leafwork on its belly
  sld(F,c-1.5,c+1.5,low?[[0,F1-.1],[.36,F1+.1],[.3,25.3],[RC,25.32]]:[[.05,F1-.12],[.2,F1-.06],[.34,F1+.06],[.37,F1+.18],[.28,F1+.3],[.3,F1+.34],[.38,F1+.38],[.38,F1+.46],[RC,F1+.48]]);near(F,c,()=>{pl(.95);for(let i=0;i<9;i++)lump(B,F,c-1.28+i*.32,F1+.1,.14,.12,.07,.33)});
  for(const e of[-1,1])term(F,c+e*1.12,.36,-.1,F1+.48,y1);
  // curling lintels over the side lights
  if(!low)for(const e of[-1,1]){const a=c+e*1.3,z=c+e*hw,n=8,d=.06;pl();const L=i=>[a+(z-a)*i/n,y1-.1-.26*abs(2*i/n-1)**3*(i/n>.5?1.25:.7)];for(let i=0;i<n;i++){let p=L(i),q=L(i+1);if(p[0]>q[0])[p,q]=[q,p];B.q(F,[...p,d],[...q,d],[q[0],y1,d],[p[0],y1,d],[0,0,1]);B.q(F,[...p,d-.3],[...q,d-.3],[...q,d],[...p,d],[0,-1,0],'t',[.4,.4,.7,.7])}}}
// ---------------------------------------------------------------- second and third floors
const OW=[[-2.05,0],[-1.32,.32],[1.32,.32],[2.05,0]];
function oriel(F,c,o={}){const G=new Frame(OW.map(q=>F.at(c+q[0],q[1]).slice(0,2)));{const R=B.rect(G.L,E3-C1,.45);R.y0=C1;R.pts=G.p;G.R=R}
  const m=G.L/2,a=.47,z=G.L-.47,w2=[28.98,30.87],w3=[32.32,34];
  bake(()=>{tc();K.wall(G,0,G.L,C1,E3,0,[H(m,.68,...w2),H(m,.68,...w3),H(a,.25,...w2),H(a,.25,...w3),H(z,.25,...w2),H(z,.25,...w3)])});
  for(const t of[w2,w3]){win(G,m,.68,...t,0,{n:2});win(G,a,.25,...t,0);win(G,z,.25,...t,0)}
  const Q=low?[[0,31.86],[.21,32.02],[.21,32.14],[0,32.15]]:[[0,31.8],[.05,31.84],[.07,31.92],[.17,31.98],[.21,32.03],[.21,32.14],[0,32.16]];pl();bake(()=>{B.mould(G,0,G.L,Q,{m0:0,m1:0});B.mould(G,0,G.L,low?[[0,34.08],[.28,34.3],[.28,34.42],[0,E3]]:[[0,34.04],[.06,34.08],[.08,34.17],[.2,34.24],[.24,34.3],[.3,34.34],[.3,34.43],[0,E3]],{m0:0,m1:0})});
  le();{const q=OW.map(p=>F.at(c+p[0]*1.06,p[1]+.26).slice(0,2));B.poly([...q.slice(0),],[],E3+.01,1,ctx.triF);B.poly(OW.map(p=>F.at(c+p[0],p[1]+.2).slice(0,2)),[],32.165,1,ctx.triF)}
  if(o.iron)rail(G,.02,G.L-.02,32.15,.5,.16);else{le();B.box(G,.1,G.L-.1,32.15,32.24,0,.18,'ft')}
  if(low)return;const[sx,sy]=F.at(c,0);B.sel(sx,sy,'hi');
  // flat pilasters by the lights, tapering consoles on the floor above
  pl();for(const e of[-1,1]){const s=m+e*1.0;B.box(G,s-.2,s+.2,B1,29.15,0,.1,'flrt');B.box(G,s-.16,s+.16,29.15,30.72,0,.06,'flr');sld(G,s-.18,s+.18,[[.06,30.7],[.1,30.76],[.08,30.8],[.14,30.88],[.14,30.95],[0,30.96]]);
    sld(G,s-.11,s+.11,[[0,32.28],[.06,32.36],[.05,32.5],[.07,33.2],[.17,33.7],[.19,33.86],[.19,34.02]]);B.box(G,s-.2,s-.13,32.3,34.02,0,.03,'flr');B.box(G,s+.13,s+.2,32.3,34.02,0,.03,'flr')}
  for(const s of[.1,G.L-.1])for(const t of[w2,w3])B.box(G,s-.07,s+.07,t[0],t[1]+.04,0,.05,'flr');
  B.mould(G,0,G.L,[[0,30.95],[.05,30.98],[.09,31.05],[.09,31.1],[0,31.13]],{m0:0,m1:0});
  // band between the floors: a lozenge in a sunk field
  for(const[p,q,y,v]of[[m-1.14,m+1.14,31.2,31.25],[m-1.14,m+1.14,31.68,31.73],[m-1.14,m-1.09,31.25,31.68],[m+1.09,m+1.14,31.25,31.68]])B.box(G,p,q,y,v,0,.035,'flrtb');shape(G,[[m-.55,31.46],[m,31.29],[m+.55,31.46],[m,31.64]],0,.05);lump(B,G,m,31.46,.14,.1,.06,.05);for(const e of[-1,1])lump(B,G,m+e*.82,31.46,.16,.09,.05,0);
  B.sel(sx,sy,'hero')}
// attic over a bay: two small lights between carved half rounds, a hollowed parapet with lead on its dips
function attic(F,c,hw,o={}){const n=o.n??2,x=o.x??.62,w=.37,y=[35.92,37.22],cs=n===2?[c-x,c+x]:[c];bake(()=>{tc();K.wall(F,c-hw,c+hw,E3-.35,37.45,0,cs.map(s=>H(s,w,...y)))});for(const s of cs)win(F,s,w,...y,0,{D:.2});
  const A=[],M=low?12:36;for(let i=0;i<=M;i++){const t=(i/M*2-1)*hw,q=abs(t),f=n===2?q<.2?.06:q<1.2?-.36*(1-((q-.7)/.5)**4):q<1.5?.06:-.02:q<.62?-.34*(1-(q/.62)**4):q<.8?.05:-.12;A.push([c+t,35.72+f])}
  tc(.98);bake(()=>{for(let i=0;i<M;i++)B.q(F,[A[i][0],E3-.02,.15],[A[i+1][0],E3-.02,.15],[A[i+1][0],A[i+1][1],.15],[A[i][0],A[i][1],.15],[0,0,1])});
  for(let i=0;i<M;i++){const p=A[i],q=A[i+1],l=hyp(q[0]-p[0],q[1]-p[1]),nn=[-(q[1]-p[1])/l,(q[0]-p[0])/l,0];mt(MAT.LEAD,[112,110,106]);B.q(F,[...p,0],[...q,0],[...q,.24],[...p,.24],nn,'t',[.6,.6,1,1]);pl();B.q(F,[p[0],p[1]-.07,.24],[q[0],q[1]-.07,.24],[...q,.24],[...p,.24],[0,0,1]);if(!low)B.q(F,[p[0],p[1]-.1,.15],[q[0],q[1]-.1,.15],[q[0],q[1]-.07,.24],[p[0],p[1]-.07,.24],[0,-.95,.3])}
  near(F,c,()=>{pl();for(const s of cs){for(const e of[-1,1])B.box(F,s+e*(w+.07)-.07,s+e*(w+.07)+.07,y[0],y[1]+.1,0,.05,'flr');B.box(F,s-w-.14,s+w+.14,y[1]+.02,y[1]+.14,0,.07,'flrtb')}
    if(hw>2)for(const e of[-1,1]){const s=c+e*(x+w+.18),a0=e>0?0:PI/2;ring(F,s,36.0,.72,.13,1,0,.07,a0,a0+PI/2);for(let k=0;k<5;k++){const t=a0+PI/2*(k+.5)/5;lump(B,F,s+cos(t)*.45,36+sin(t)*.45,.2,.09,.07,0,t)}lump(B,F,s+e*.16,36.14,.15,.13,.1,0)}carv(F,c,35.05,1.1,.5,.15,4)})}
// wall and its strip between two bays, with the arch that joins their cornices
function between(F,a,z,o={}){const c=(a+z)/2;bake(()=>{tc();B.panel(F,a,z,C1,o.top??E3-.3,0)});if(o.bare)return;near(F,c,()=>{pl();const w=min(.46,(z-a)/2-.1);B.box(F,c-w,c+w,B1,33.9,0,.07,'flr');B.box(F,c-w-.05,c+w+.05,B1,29.2,0,.11,'flrt');sld(F,c-w-.02,c+w+.02,[[.07,33.86],[.11,33.92],[.14,34.02],[.14,34.08],[0,34.1]]);for(const e of[-.22,0,.22])B.box(F,c+e-.06,c+e+.06,29.3,30.9,.07,.1,'flr');ring(F,c,34.1,w-.06,.14,1,.0,.12,0,PI)})}
const PRI=(x=.61)=>low?[[0,E1],[.2,27.5],[x,27.75],[x,27.92],[0,C1]]:[[0,E1],[.05,E1+.02],[.06,E1+.2],[.12,E1+.24],[.16,27.56],[.4,27.66],[.46,27.74],[x-.04,27.78],[x,27.86],[x,27.92],[0,C1]];
const PRM=()=>low?[[0,37.35],[.2,37.6],[.55,37.8],[.55,CT],[-.1,CT+.05]]:[[0,37.2],[.05,37.24],[.07,37.4],[.16,37.46],[.2,37.62],[.44,37.68],[.48,37.8],[.55,37.86],[.55,CT],[-.1,CT+.05]];
// small pediment with a lead roof on the first-floor cornice
function ped1(F,c){const w=1.07,y=27.92,h=.74,d=.61;pl(.94);bake(()=>{const I=[[c-w,y],[c+w,y],[c,y+h]].map(p=>B.fv(F,p[0],p[1],d-.12,0,0,1,p[0],p[1],.9));B.tri(...I)});pl();for(const e of[-1,1]){const l=hyp(w,h),n=[e*h/l,w/l,0],p=c+e*(w+.05);B.q(F,[p,y,d+.02],[c,y+h,d+.02],[c,y+h+.13,d+.02],[p,y+.1,d+.02],[0,0,1]);B.q(F,[p,y,d-.12],[c,y+h,d-.12],[c,y+h,d+.02],[p,y,d+.02],[-n[0],-n[1],0],'t',[.5,.5,.5,.5]);le();B.q(F,[p,y+.1,d+.02],[c,y+h+.13,d+.02],[c,y+h+.13,-.02],[p,y+.1,-.02],n,'t');pl()}fine(()=>lump(B,F,c,y+.26,.3,.17,.08,d-.12))}
// one whole oriel bay; its neighbours draw the walls between
function bay(F,c,o={}){at(F,c);first(F,c);oriel(F,c,o);attic(F,c,2.3);ped1(F,c);}
// narrow bay with a gable over the cornice: paired small lights between giant pilasters
function gabled(F,c,o={}){at(F,c);const hp=o.hp??2.3,y=C1,cs=[c-.62,c+.62],A=!o.one;
  bake(()=>{tc();K.wall(F,c-hp,c+hp,C1,37.45,0,A?[...cs.flatMap(s=>[H(s,.37,29.1,30.75),H(s,.37,32.35,33.9)]),H(c,.4,35.95,37.15)]:[H(c,.5,29.1,30.9),H(c,.5,32.4,33.7),H(c,.4,35.95,37.15)])});
  if(A){for(const s of cs){win(F,s,.37,29.1,30.75);win(F,s,.37,32.35,33.9)}}else{win(F,c,.5,29.1,30.9);win(F,c,.5,32.4,33.7)}win(F,c,.4,35.95,37.15);
  for(const e of[-1,1]){pl();ionPilaster(B,F,c+e*(hp-.02),.74,B1,35.35,.24);tc();bake(()=>B.box(F,c+e*(hp-.02)-.42,c+e*(hp-.02)+.42,35.35,37.3,0,.28,'flr'));fine(()=>{pl();for(const k of[-.2,0,.2])B.box(F,c+e*(hp-.02)+k-.055,c+e*(hp-.02)+k+.055,29.5,32,.24,.275,'flrt')})}
  pl();bake(()=>{sld(F,c-hp+.4,c+hp-.4,[[0,31.9],[.12,31.96],[.32,32.05],[.32,32.17],[0,32.2]]);sld(F,c-hp+.4,c+hp-.4,[[0,34.5],[.08,34.55],[.2,34.68],[.2,34.78],[0,34.82]])});
  near(F,c,()=>{pl();if(A){for(const e of[-1,0,1])for(const[u,v]of[[29.05,30.8],[32.3,33.95]]){const s=c+e*1.12*(e?1:0);sld(F,s-.1,s+.1,[[.02,u],[.06,u+.1],[.06,v-.6],[.18,v-.1],[.18,v+.05]])}for(const v of[30.85,34.0])B.box(F,c-1.3,c+1.3,v,v+.14,0,.14,'flrtb')}else for(const e of[-1,1])for(let k=0;k<6;k++)B.box(F,c+e*.72-.18,c+e*.72+.18,32.35+k*.25,32.52+k*.25,0,.07,'flrtb');carv(F,c,35.2,1.9,.5,.0,5);carv(F,c,31.45,1.6,.4,0,5);for(const e of[-1,1])carv(F,c+e*1.1,36.5,.8,1,0,4)});
  // first floor: arched or plain light between the brackets
  if(A){bake(()=>{tc(.92);arch(F,c,1.15,24.95,27.1,F1,E1,-.05,.9,{ring:.24,x:.12,rise:1.1});for(const e of[-1,1])B.panel(F,min(c+e*1.15,c+e*hp),max(c+e*1.15,c+e*hp),F1,E1,-.05);mt(MAT.PLAIN,[50,44,42]);B.panel(F,c-1.15,c+1.15,24.9,27.15,-.8)});
    // the iron charioteer before the arch
    if(!low){ir();emblem(F,c,24.95,2.05,.12,0)}}
  else{bake(()=>{tc(.92);K.wall(F,c-hp,c+hp,F1,E1,0,[H(c,.55,25.35,27)])});win(F,c,.55,25.35,27,0,{n:2,m:.66})}
  pl();bal(F,c-hp+.45,c+hp-.45,C1,1,.3,{pier:3.6});
  // gable: two carved piers, tablet, cornice and a deep shell hood under a lead barrel
  const d=.12,pf=A?.46:0,w=o.gw??1.95,p=.68,y2=40.95;bake(()=>{tc();B.box(F,c-w,c+w,CT,y2,-1.6,d-.18,'flr');for(const e of[-1,1])B.box(F,c+e*(w-p/2)-p/2,c+e*(w-p/2)+p/2,CT,y2,-1.6,d+pf,'flr')});
  pl();const Cn=(a,z,y,x,d0=d)=>bake(()=>sld(F,a,z,low?[[d0,y-.26],[d0+x,y-.1],[d0+x,y],[d0-.6,y+.03]]:[[d0,y-.3],[d0+.06,y-.26],[d0+.07,y-.18],[d0+x*.8,y-.12],[d0+x,y-.07],[d0+x,y],[d0-.6,y+.03]]));for(const e of[-1,1]){Cn(c+e*(w-p/2)-p/2-.05,c+e*(w-p/2)+p/2+.05,y2+.1,.24,d+pf);Cn(c+e*(w-p/2)-p/2-.04,c+e*(w-p/2)+p/2+.04,38.6,.12,d+pf)}Cn(c-w+p,c+w-p,y2+.02,.14,d-.18);
  fine(()=>{pl();for(const e of[-1,1])for(let k=0;k<3;k++)lump(B,F,c+e*(w-p/2),39+k*.62,.2,.28,.09,d+pf);ring(F,c,39.55,.95,.16,.42,d-.18,.12,0,PI);B.box(F,c-1.05,c+1.05,38.75,38.9,d-.18,d,'flrtb');lump(B,F,c,40.35,.24,.3,.14,d-.18);for(const e of[-1,1])lump(B,F,c+e*.5,40.35,.3,.14,.1,d-.18,e*-.4)});
  // hood
  const FO=Object.assign(Object.create(Frame.prototype),F,{R:null}),sp=y2+.1,r=w-.3,ry=1.95,n=low?8:16,Dp=o.dp??-1.75,Pt=(t,k,dd)=>[c+cos(t)*(r+k),sp+sin(t)*(ry+k),dd];for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,m=(t+u)/2;pl(.9);bake(()=>{B.q(F,Pt(t,0,d),Pt(u,0,d),Pt(u,0,d-.5),Pt(t,0,d-.5),[-cos(m),-sin(m),0],'s',[.8,.8,.45,.45]);B.q(F,[c,sp,d-.5],Pt(t,0,d-.5),Pt(u,0,d-.5),[c,sp,d-.5],[0,0,1],'f',[.8,.6,.6,.8])});pl();for(const[k,l,a,b]of[[0,.14,0,0],[.14,.14,0,.14],[.14,.3,.14,.14],[.3,.3,.14,-.2]])B.q(F,Pt(t,k,d+a),Pt(u,k,d+a),Pt(u,l,d+b),Pt(t,l,d+b),k===l?[cos(m)*(k<.2?-1:1),sin(m)*(k<.2?-1:1),0]:[0,0,1],k===l?'s':'f');le();bake(()=>B.q(FO,Pt(t,.3,d-.2),Pt(u,.3,d-.2),Pt(u,.3,Dp),Pt(t,.3,Dp),[cos(m),sin(m),0],'s'));B.q(F,[c,sp,Dp],Pt(t,.3,Dp),Pt(u,.3,Dp),[c,sp,Dp],[0,0,-1])}
  for(const e of[-1,1]){tc(.9);B.q(F,[c+e*w,CT,-1.6],[c+e*w,CT,Dp],[c+e*w,sp,Dp],[c+e*w,sp,-1.6],[e,0,0],'s')}tc(.9);B.q(F,[c-w,CT,Dp],[c+w,CT,Dp],[c+w,sp,Dp],[c-w,sp,Dp],[0,0,-1]);
  fine(()=>{pl(.97);for(let i=0;i<7;i++){const t=PI*(i+.5)/7;lump(B,F,c+cos(t)*.95,sp+.2+sin(t)*1.0,.5,.15,.1,d-.5,t)}lump(B,F,c,sp+.4,.26,.45,.3,d-.45);lump(B,F,c,sp+1.05,.15,.18,.24,d-.45);for(const e of[-1,1])lump(B,F,c+e*.42,sp+.35,.28,.14,.2,d-.45,e*.5)});
  // lip of the lead turned up over the arch; a youth sits on each pier
  if(!low){le(.9);for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,m=(t+u)/2,k=.3+.13*sin(m);B.q(FO,Pt(t,.3,d-.25),Pt(u,.3,d-.25),Pt(u,k,d+.1),Pt(t,k,d+.1),[cos(m),sin(m),-.3],'s');B.q(F,Pt(t,.3,d+.1),Pt(u,.3,d+.1),Pt(u,k,d+.1),Pt(t,k,d+.1),[0,0,1])}}
  if(A)for(const e of[-1,1]){const q=F.at(c+e*(w-p/2),d+.36);ctx.statues?.push({k:'hiposeat',fig:1,x:q[0],y:q[1],h:y2+.1,hd:Math.atan2(q[4],q[5])*180/PI-e*12,s:1.28,look:LSTONE})}
  {const q=F.at(c,d-.45),h=sp+ry+.1;mt(MAT.PLAIN,[92,74,62]);B.lathe(q[0],q[1],low?[[.3,h],[.2,h+.4],[0,h+1.7]]:[[.3,h-.1],[.34,h+.04],[.3,h+.1],[.24,h+.18],[.3,h+.34],[.12,h+1.72],[.06,h+1.8],[0,h+1.84]],low?4:8)}}
// flat chariot and pair, as on the building's signs: h metres high with its whip, wheels and hooves at y, standing d out (drawn on a grid of 728 steps, downwards)
const EMB=[[[375,200],[400,206],[430,222],[456,245],[490,278],[478,290],[440,287],[428,294],[448,314],[478,342],[500,380],[512,425],[516,480],[500,504],[474,504],[446,522],[388,546],[378,572],[384,600],[404,640],[430,706],[408,714],[378,674],[356,632],[334,600],[326,572],[318,600],[322,628],[350,668],[380,704],[362,712],[330,684],[304,650],[284,624],[272,590],[262,640],[240,664],[216,674],[222,650],[210,636],[222,610],[216,560],[212,500],[228,462],[262,440],[320,434],[352,418],[364,392],[352,350],[336,310],[326,270],[334,240],[350,220]],
[[474,512],[500,514],[526,520],[530,548],[508,580],[478,602],[470,592],[496,562],[504,538],[490,524]],[[394,552],[450,534],[474,540],[456,560],[456,600],[474,636],[504,660],[530,694],[514,700],[488,672],[452,646],[438,612],[416,588],[398,574]],
[[500,326],[494,296],[506,268],[530,248],[560,240],[600,246],[616,252],[620,300],[612,340],[600,348],[588,338],[582,312],[572,306],[572,336],[588,370],[612,384],[640,374],[664,380],[700,436],[690,448],[672,442],[654,408],[640,408],[636,432],[640,456],[668,480],[710,534],[690,548],[674,530],[650,490],[632,474],[600,480],[560,468],[540,476],[526,470],[524,426],[513,378]],
[[310,166],[294,200],[302,236],[288,290],[312,326],[340,350],[338,362],[300,358],[298,420],[270,430],[244,442],[226,440],[230,400],[222,346],[206,300],[190,270],[202,262],[222,280],[246,290],[258,280],[250,240],[262,200],[276,174]],
[[226,446],[200,490],[184,540],[188,580],[196,632],[176,640],[164,590],[152,552],[172,500],[194,460]]],
WHIP=[[122,48],[150,8],[184,-12],[222,-12],[262,20],[290,80],[312,130],[326,168],[345,176],[361,150],[356,112],[330,96],[280,98],[226,128],[198,180],[191,230],[202,272]];
function emblem(F,c,y,h,d,th=.05){const k=h/728,Q=p=>[c+(p[0]-342)*k,y+(714-p[1])*k];for(const p of EMB)shape(F,p.map(Q),th?d-th:null,d);const w=Q([112,640]),t=Q([144,620]);ring(F,w[0],w[1],30*k,14*k,2.1,d-.02,.03);if(!low)ring(F,t[0],t[1],26*k,11*k,2.2,d-.03,.03,-PI*.5,PI*.6);
  for(let i=0;i<WHIP.length-1;i++){const a=WHIP[i],b=WHIP[i+1],l=hyp(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*7,(b[0]-a[0])/l*7];shape(F,[[a[0]+n[0],a[1]+n[1]],[a[0]-n[0],a[1]-n[1]],[b[0]-n[0],b[1]-n[1]],[b[0]+n[0],b[1]+n[1]]].map(Q),null,d)}}
// narrow bay beside the cut corner: one light a floor, carved heads, a little pediment in the frieze
function narrow(F,c,q0,q1){at(F,c);const w=.41,a=q0,z=q1;bake(()=>{tc();K.wall(F,a,z,C1,37.45,0,[H(c,w,29.05,30.9),H(c,w,32.3,33.95)]);tc(.95);arch(F,c,.68,25.2,27.0,F1,E1,0,.4,{ring:.3,x:.14,rise:.6});for(const[p,q]of[[a,c-.68],[c+.68,z]])B.panel(F,p,q,F1,E1,0)});win(F,c,w,29.05,30.9,0);win(F,c,w,32.3,33.95,0);glass(B,F,c-.68,c+.68,25.2,27.0,-.34,4,9,FRM,{arch:.6});fr();B.box(F,c-.05,c+.05,25.2,26.4,-.34,-.26,'flr');B.box(F,c-.66,c+.66,26.36,26.48,-.34,-.24,'ftb');
  pl();bake(()=>{sld(F,c-.95,c+.95,[[0,31.98],[.06,32.02],[.18,32.1],[.2,32.18],[0,32.2]]);sld(F,c-.8,c+.8,[[0,34.08],[.06,34.1],[.16,34.2],[.16,34.28],[0,34.3]])});
  fine(()=>{pl();for(const e of[-1,1]){B.box(F,c+e*.58-.14,c+e*.58+.14,29,30.95,0,.08,'flr');sld(F,c+e*.6-.14,c+e*.6+.14,[[0,32.2],[.08,32.3],[.06,32.5],[.08,33.5],[.16,33.9],[.16,34.08]]);lump(B,F,c+e*.72,34.42,.1,.14,.1,.06)}B.box(F,c-.78,c+.78,30.98,31.16,0,.14,'flrtb');ring(F,c,34.32,.58,.14,1.05,0,.1,0,PI);carv(F,c,34.62,.8,.5,0,5);
    carv(F,c,36.95,1.5,.5,0,6);carv(F,c,31.5,.9,.34,0,4)});
  {const y=36.35,pw=.92,r=.52;pl();B.box(F,c-pw,c+pw,y-.1,y,0,.2,'flrtb');const I=[[c-pw,y],[c+pw,y],[c,y+r]].map(p=>B.fv(F,p[0],p[1],.1,0,0,1,p[0],p[1],.9));B.tri(...I);for(const e of[-1,1]){const l=hyp(pw,r);B.q(F,[c+e*pw,y,.2],[c,y+r,.2],[c,y+r+.11,.2],[c+e*pw,y+.1,.2],[0,0,1]);B.q(F,[c+e*pw,y+.1,.2],[c,y+r+.11,.2],[c,y+r+.11,0],[c+e*pw,y+.1,0],[e*r/l,pw/l,0],'t')}}
  bal(F,c-.9,c+.9,C1,1,.28,{pier:4})}
// giant pilaster with its bracket below and its blocks above
function giant(F,c,w=.72,o={}){at(F,c);pl();ionPilaster(B,F,c,w,B1,35.35,.24);tc();bake(()=>{B.box(F,c-w/2-.06,c+w/2+.06,C1,B1,0,.34,'flrt');B.box(F,c-w/2-.05,c+w/2+.05,35.35,37.3,0,.28,'flr')});pl();sld(F,c-w/2-.05,c+w/2+.05,[[.28,35.75],[.36,35.84],[.36,35.92],[.28,35.94]]);scroll(F,c,w+.06,4,F1,E1,.8);fine(()=>{pl();for(const k of[-.22,0,.22])B.box(F,c+k*w/.72-.06,c+k*w/.72+.06,29.45,32.2,.24,.28,'flrt')})}
// ---------------------------------------------------------------- round turrets
function turret(C,R,n,d1){const[x,y]=C;B.sel(x,y,'hero');/* the drum takes its light from a strip of its own wrapped round it */const M=20,pts=[...Array(M+1)].map((_,i)=>[x+cos(2*PI*i/M)*1.5,y+sin(2*PI*i/M)*1.5]),DF=new Frame(pts),DR=B.rect(DF.L,6.6,.5);DR.y0=38;DR.pts=DF.p;
  const La=(p,s=24)=>{const S=low?14:s,rows=p.map(([r,h],j)=>{const a=p[max(0,j-1)],b=p[min(p.length-1,j+1)];let nr=b[1]-a[1],nh=a[0]-b[0];const l=hyp(nr,nh)||1;nr/=l;nh/=l;return[...Array(S+1)].map((_,i)=>{const t=2*PI*i/S,c=cos(t),n=sin(t),m=B.lmuv(DR,DF.L*i/S,min(44.5,h));return B.v(x+c*r,y+n*r,h,c*nr,n*nr,nh,2*PI*i/S*1.4,h,m[0],m[1],nh<-.5?.55:1)})});for(let j=0;j<rows.length-1;j++)for(let i=0;i<S;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],d=rows[j+1][i];if(p[j][0]>1e-4)B.tri(a,b,c);if(p[j+1][0]>1e-4)B.tri(a,c,d)}};tc();bake(()=>La([[R+.1,CT],[R+.1,39.3],[R-.04,39.34]]));pl();La(low?[[R+.1,39.2],[R+.2,39.3],[R-.1,39.5],[1.43,39.95]]:[[R+.1,39.16],[R+.2,39.22],[R+.2,39.34],[R-.02,39.42],[1.62,39.5],[1.62,39.85],[1.7,39.9],[1.7,39.98],[1.45,40.06]]);tc();bake(()=>La([[1.42,40],[1.42,42]]));
  pl();bake(()=>La(low?[[1.42,41.75],[1.72,42.2],[1.72,42.42],[1.3,42.5]]:[[1.42,41.7],[1.5,41.74],[1.5,41.9],[1.56,41.94],[1.6,42.12],[1.72,42.2],[1.76,42.3],[1.76,42.42],[1.34,42.5]]));
  le();const D=[[1.38,42.46],[1.4,42.9],[1.34,43.35],[1.16,43.8],[.86,44.16],[.5,44.38]];bake(()=>B.lathe(x,y,low?[D[0],D[2],D[3],D[4],D[5]]:D,24));mt(MAT.LEAD,[74,76,78]);B.lathe(x,y,[[.58,44.24],[.76,44.36],[.76,44.5],[.6,44.56],[.5,44.84],[0,44.94]],8);
  const a0=ang(d1);for(let i=0;i<8;i++){const a=a0+i*PI/4,hd=i%2===0,F=new Frame([1,-1].map(k=>[x+cos(a)*1.4+sin(a)*k*.62,y+sin(a)*1.4-cos(a)*k*.62]));{const u=((a+PI*2*3)%(2*PI))/(2*PI)*DF.L;const v=min(DF.L-1.24,max(0,u-.62));F.R={...DR,x:DR.x+v/DF.L*(DR.w-1),w:1+1.24/DF.L*(DR.w-1),L:1.24}}/* light between two small pilasters */
    if(!hd){mt(MAT.PLAIN,[44,42,42]);B.panel(F,.3,.94,40.3,41.55,.03)}if(low)continue;if(!hd){pl();for(const s of[.16,1.08])B.box(F,s-.13,s+.13,40.06,41.72,-.1,.1,'flr');for(const s of[.46,.62,.78])mt(MAT.PLAIN,[96,76,58]),B.box(F,s-.012,s+.012,40.3,41.55,.03,.06,'flr');for(const h of[40.6,40.9,41.2])B.box(F,.3,.94,h,h+.025,.03,.06,'ftb');pl();B.box(F,.26,.98,41.55,41.66,0,.08,'flrtb');B.box(F,.26,.98,40.2,40.3,0,.1,'flrtb');continue}
    // curved hood on the cornice
    if(!low){pl();for(const s of[.2,1.04])B.box(F,s-.14,s+.14,40.06,41.72,-.1,.1,'flr')}pl();ring(F,.62,42.44,.6,.13,.62,.16,.16,0,PI);shape(F,[...Array(9)].map((_,k)=>{const t=PI*k/8;return[.62+cos(t)*.62,42.44+sin(t)*.4]}),null,.16);lump(B,F,.62,42.6,.2,.14,.08,.16);le();for(let k=0;k<6;k++){const t=PI*k/6,u=PI*(k+1)/6,q=(v,d)=>[.62+cos(v)*.73,42.44+sin(v)*.5,d];B.q(F,q(t,.3),q(u,.3),q(u,-.3),q(t,-.3),[cos((t+u)/2),sin((t+u)/2),0],'s')}}
  if(!low){le(1.06);for(let i=0;i<12;i++){const a=i*PI/6;for(let j=0;j<D.length-1;j++){const[p,h]=D[j],[q,g]=D[j+1],X=(r,e,o)=>[x+cos(a+e/max(r,.2))*(r+o),y+sin(a+e/max(r,.2))*(r+o)],nn=[cos(a)*.8,sin(a)*.8,.6],v=(r,e,o,hh)=>B.v(...X(r,e,o),hh+o*.5,...nn,0,hh,1/2048,1/2048,1);const I=[v(p,-.03,.03,h),v(p,.03,.03,h),v(q,.03,.03,g),v(q,-.03,.03,g)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}}}
// the rounded corner below a turret, from its floor of glass to the eye in the attic
function roundbay(F,a,z,o={}){const c=(a+z)/2,L=z-a;at(F,c);const wo=[H(c,.47,29.05,30.95),H(c,.47,32.3,34.05)];bake(()=>{tc();K.wall(F,a,z,C1,37.45,0,wo)});for(const q of wo)win(F,c,.47,q.y0,q.y1,0);
  // first floor: a deep hollow with two lights and a carved figure on the pier between them
  bake(()=>{tc(.9);B.panel(F,a,z,F1,E1,o.plain?0:-.55)});if(o.plain)win(F,c,.47,25.35,27.05,0,{D:.05});else{for(const e of[-1,1]){glass(B,F,c+e*.42-.26,c+e*.42+.26,25.45,26.95,-.5,4,(seed+=19)&255,FRM)}pl(.96);B.box(F,c-.14,c+.14,F1+.4,E1,-.55,-.15,'flr');fine(()=>{pl(.95);for(const[h,r,g]of[[26.9,.13,.16],[26.45,.2,.3],[25.9,.15,.36],[25.55,.17,.2]])lump(B,F,c,h,r,g,.16,-.17)});pl();B.q(F,[a,E1,-.55],[z,E1,-.55],[z,E1,0],[a,E1,0],[0,-1,0],'t',[.3,.3,.6,.6]);
    sld(F,a+.42,z-.42,low?[[0,F1-.1],[.2,F1+.3],[-.5,F1+.42]]:[[0,F1-.1],[.12,F1],[.2,F1+.14],[.14,F1+.26],[.2,F1+.3],[.24,F1+.4],[-.5,F1+.42]]);fine(()=>{pl(.95);for(let i=0;i<7;i++)lump(B,F,c-.72+i*.24,F1+.12,.1,.11,.07,.17)});for(const e of[-1,1])if(!low){const n=6,p0=c+e*.16,p1=c+e*.95,d=.05,Y=i=>E1-.08-.34*abs(2*i/n-1)**2.5;for(let i=0;i<n;i++){let p=[p0+(p1-p0)*i/n,Y(i)],q=[p0+(p1-p0)*(i+1)/n,Y(i+1)];if(p[0]>q[0])[p,q]=[q,p];pl();B.q(F,[...p,d],[...q,d],[q[0],E1,d],[p[0],E1,d],[0,0,1]);B.q(F,[...p,-.3],[...q,-.3],[...q,d],[...p,d],[0,-1,0],'t',[.4,.4,.7,.7])}}}
  for(const e of[-1,1]){const s=e<0?a+.3:z-.3;giant(F,s,.56)}
  pl();bake(()=>{sld(F,c-.82,c+.82,[[0,31.98],[.14,32.08],[.16,32.18],[0,32.2]]);sld(F,c-.8,c+.8,[[0,34.14],[.14,34.24],[.14,34.32],[0,34.34]])});
  near(F,c,()=>{pl();for(const e of[-1,1]){B.box(F,c+e*.62-.12,c+e*.62+.12,29,31,0,.07,'flr');sld(F,c+e*.62-.11,c+e*.62+.11,[[0,32.2],[.08,32.3],[.06,32.5],[.08,33.5],[.15,33.9],[.15,34.14]])}B.box(F,c-.78,c+.78,31,31.14,0,.12,'flrtb');ring(F,c,34.36,.62,.14,1,0,.1,0,PI);carv(F,c,34.66,.85,.5,0,6);for(const e of[-1,1])lump(B,F,c+e*.7,34.5,.1,.16,.1,.05);
    ring(F,c,36.45,.36,.16,1.2,0,.1);for(const e of[-1,1])for(let k=0;k<4;k++)lump(B,F,c+e*.74,37-k*.3,.12,.15,.1,0);sld(F,a+.6,z-.6,[[0,35.75],[.08,35.84],[.08,35.92],[0,35.94]])});
  glass(B,F,c-.34,c+.34,36.04,36.86,.03,4,41,FRM,{arch:.34});
  bal(F,c-.75,c+.75,C1,1,.2,{pier:4})}
// ---------------------------------------------------------------- the cut corner
function corner(F,o,L){ // o: running number where the cut begins; the middle of its opening lies 2.8 on
  const c=o+2.8,a=o,z=o+L,D=-.75;at(F,c);
  // pale recess between two giant columns
  bake(()=>{tc(.95);for(const[p,q]of[[a,c-1.62],[c+1.62,z]]){B.panel(F,p,q,F1,E1,0);B.panel(F,p,q,C1,38.2,0)}B.panel(F,c-1.62,c+1.62,35.1,38.2,0);B.panel(F,c-1.62,c+1.62,C1,35.1,D);
    arch(F,c,1.28,25.15,27.05,F1,E1,0,.5,{ring:.34,x:.16,rise:1.2,pr:[[0,0],[.2,.1],[.5,.12],[.6,.2],[.95,.2],[1,0]]});for(const e of[-1,1])B.panel(F,min(c+e*1.28,c+e*1.62),max(c+e*1.28,c+e*1.62),F1,E1,0)});
  pl(.9);B.q(F,[c-1.62,C1,0],[c-1.62,C1,D],[c-1.62,35.1,D],[c-1.62,35.1,0],[1,0,0],'s',[.8,.45,.45,.8]);B.q(F,[c+1.62,C1,0],[c+1.62,C1,D],[c+1.62,35.1,D],[c+1.62,35.1,0],[-1,0,0],'s',[.8,.45,.45,.8]);B.q(F,[c-1.62,35.1,0],[c+1.62,35.1,0],[c+1.62,35.1,D],[c-1.62,35.1,D],[0,-1,0],'t',[.5,.5,.3,.3]);
  glass(B,F,c-1.28,c+1.28,25.15,27.05,-.42,4,77,FRM,{arch:1.2});fr();for(const e of[-.62,-.02,.58])B.box(F,c+e,c+e+.07,25.15,26.95-abs(e)*.3,-.42,-.32,'flr');B.box(F,c-1.26,c+1.26,26.1,26.2,-.42,-.3,'ftb');
  // the two tall floors: three lights each, the middle one under an arch
  for(const[y0,y1]of[[28.95,31],[32.2,34]])for(const[p,q]of[[-1.5,-.72],[-.6,.6],[.72,1.5]])glass(B,F,c+p,c+q,y0,y1,D+.06,4,(seed+=23)&255,FRM);
  pl();for(const e of[-.66,.66]){for(const[y0,y1]of[[28.95,31],[32.2,34]]){lat(F,c+e,D+.16,low?[[.09,y0],[.08,y1]]:[[.13,y0],[.13,y0+.12],[.09,y0+.18],[.08,y1-.25],[.14,y1-.06],[.14,y1]],low?4:8)}}
  bake(()=>{B.box(F,c-1.62,c+1.62,31,32.2,D,D+.3,'ftb');B.box(F,c-1.62,c+1.62,34,34.3,D,D+.42,'ftb');sld(F,c-1.62,c+1.62,[[D+.3,31.9],[D+.46,32.02],[D+.46,32.16],[D+.2,32.2]])});
  mt(MAT.PLAIN,[60,36,30]);B.panel(F,c-.78,c+.78,34.3,35.1,D+.03);pl();ring(F,c,34.3,.74,.24,1,D+.03,.3,0,PI);fine(()=>{pl();lump(B,F,c,31.55,.3,.26,.14,D+.3);for(const e of[-1,1]){lump(B,F,c+e*.7,31.55,.34,.13,.1,D+.3,e*-.3);for(let k=0;k<3;k++)lump(B,F,c+e*1.28,34.45+k*.24,.2,.13,.14,D+.2)}B.box(F,c-.13,c+.13,34.95,35.75,-.1,.16,'flrb')});
  // eye in the tympanum
  ring(F,c,36.85,.5,.32,1.15,0,.16);pl(.96);ring(F,c,36.85,.88,.2,1.1,0,.1);glass(B,F,c-.5,c+.5,36.27,37.43,.02,1,12,[40,40,42],{arch:.5});fine(()=>{pl();for(const t of[0,1,2,3])lump(B,F,c+cos(t*PI/2)*.72,36.85+sin(t*PI/2)*.8,.14,.14,.2,.06);for(const e of[-1,1]){lump(B,F,c+e*1.25,36.5,.34,.28,.12,0,e*-.5);lump(B,F,c+e*1.15,36.05,.3,.2,.1,0)}});
  pl();bake(()=>sld(F,c-1.95,c+1.95,[[0,35.4],[.08,35.45],[.08,35.62],[.2,35.74],[.22,35.9],[0,35.94]]));
  // columns, the brackets they stand on and the entablature blocks above
  const C=[[c-2.31,.11],[c+2.24,.085]];for(const[s,d]of C){pl();ionic(B,F,s,d,.37,B1,35.35,{half:1});tc();bake(()=>{B.box(F,s-.46,s+.46,C1,B1,0,.62,'flrt');B.box(F,s-.42,s+.42,35.35,36.1,0,.56,'flrb')});pl();bake(()=>B.mould(F,s-.42,s+.42,low?[[.56,36.05],[1,36.4],[1,36.56],[0,36.58]]:[[.56,35.7],[.64,35.78],[.64,35.86],[.56,35.9],[.56,36.1],[.64,36.16],[.68,36.3],[.9,36.36],[.98,36.44],[.98,36.56],[0,36.58]],{m0:.5,m1:.5}));scroll(F,s,.86,4,F1,E1,1.05,.02);bake(()=>{tc();B.box(F,s-.42,s+.42,36.56,37.3,0,.24,'flr')})}
  // the pediment: two heavy raking cornices
  {const f=3.14,y0=36.56,y1=38.74,ca=.66,d0=0,l=hyp(f,y1-y0),th=.5,nx=(y1-y0)/l,ny=f/l,Rk=low?[[.1,-th],[.58,-.1],[.58,0],[-2.6,0]]:[[.1,-th],[.16,-th+.04],[.2,-.28],[.44,-.2],[.5,-.12],[.58,-.08],[.58,0],[-2.6,0]];
    for(const e of[-1,1]){const M=(s,h,k)=>[c+s*e*f,y0+(y1-y0)*(1-s)+k/ny*1,h];pl();bake(()=>{for(let j=0;j<Rk.length-1;j++){const[da,ka]=Rk[j],[db,kb]=Rk[j+1],top=db<-1;if(top)le();const dd=db-da,dk=kb-ka,L=hyp(dd,dk)||1,nn=[e*nx*(-dd/L)*(top?1:1),ny*(-dd/L),dk/L];B.q(F,M(1,da,ka),M(0,da,ka),M(0,db,kb),M(1,db,kb),nn,abs(dd)>abs(dk)?'t':'f',top?[1,1,1,1]:[.85,.85,1,1])}});pl();const e0=[c+e*f,y0];B.q(F,[e0[0],y0-.5,-.2],[e0[0],y0-.5,.5],[e0[0],y0,.58],[e0[0],y0,-.2],[e,0,0],'s')}
    tc(.95);if(!low)for(const e of[-1,1]){pl();for(let k=1;k<11;k++){const t=k/11.5,s=c+e*f*t,h=y1-(y1-y0)*t-.36;B.box(F,s-.07,s+.07,h-.07,h+.07,.1,.36,'flrb')}}}
  bal(F,c-1.85,c+1.8,C1,1,.3,{pier:4.5});
  // the lit sign hung between the columns
  if(1){const d=.95;ir();B.box(F,c-1.5,c+1.9,30.1,30.14,0,d,'f');const em=B.emis;mt(MAT.PLAIN,[226,228,246]);B.emis=80;B.flag=6;open(()=>emblem(F,c,29.63,4.05,d,0));B.emis=em;B.flag=0;put(F,'THE',c+.1,.95,29.1,.54,d,[240,241,250]);put(F,'HIPPODROME',c+.1,3.15,28.5,.64,d,[240,241,250]);put(F,'CASINO',c+.1,1.85,27.95,.6,d,[240,241,250]);ctx.glow?.push([...F.at(c,1.1).slice(0,2),30.5,1])}}
// square tower with scrolled shoulders
const rc=(l0,l1,b0,b1)=>[[l0,b0],[l1,b0],[l1,b1],[l0,b1]];
function tower(){const J=Object.create(K);J.P=(u,v)=>K0(u,-v);/* v runs inwards */
  const rg=(w,b0,b1)=>[[-w,-b0],[w,-b0],[w,-b1],[-w,-b1]];const fr4=(w,b0,b1,h0,h1,res)=>{const p=rg(w,b0,b1);return p.map((a,i)=>{const b=p[(i+1)%4],F=new Frame([J.P(...a),J.P(...b)],1,1);if(h0!=null){const R=B.rect(F.L,h1-h0,res);R.y0=h0;R.pts=F.p;F.R=R}return F})};
  const[cx,cy]=K0(0,-5.5);B.sel(cx,cy,'hero');const W=2.58,b0=-2.22,b1=-8.95,A=fr4(W,b0,b1,37.9,42,.5),SD=[2,2,2,2];
  A.forEach((F,i)=>{const L=F.L;tc();bake(()=>B.panel(F,0,L,37.9,42,0));pl();
    for(const[h,x]of[[39.72,.2]])bake(()=>B.mould(F,0,L,low?[[0,h-.3],[x,h-.1],[x,h],[0,h+.04]]:[[0,h-.34],[.05,h-.3],[.07,h-.2],[x,h-.1],[x,h],[0,h+.05]]));
    bake(()=>B.mould(F,0,L,low?[[0,41.7],[.36,42.05],[.36,42.25],[-.3,42.3]]:[[0,41.56],[.06,41.6],[.08,41.78],[.14,41.84],[.18,41.96],[.3,42.02],[.36,42.1],[.36,42.25],[-.3,42.3]]));
    // corner piers below, scrolls standing on them
    for(const s of[.42,L-.42]){tc();bake(()=>{B.box(F,s-.42,s+.42,38,39.6,0,.16,'flr')});pl();B.mould(F,s-.42,s+.42,[[.16,39.5],[.34,39.64],[.34,39.76],[.1,39.8]],{m0:.6,m1:.6});
      sld(F,s-.3,s+.3,(low?[[.3,39.78],[.46,40.15],[.08,41.1],[.14,41.6]]:[[.3,39.78],[.46,39.9],[.52,40.1],[.46,40.32],[.3,40.5],[.14,40.8],[.08,41.1],[.12,41.34],[.24,41.44],[.24,41.58]]));fine(()=>{for(const e of[-.18,.18])sld(F,s+e-.05,s+e+.05,[[.34,39.84],[.5,39.92],[.56,40.1],[.5,40.34],[.34,40.54],[.18,40.82],[.12,41.1],[.15,41.34]])})}
    if(i===0){tc();fine(()=>{for(const[p,q,y,v]of[[1.1,L-1.1,40.02,40.1],[1.1,L-1.1,41.44,41.5]])B.box(F,p,q,y,v,0,.08,'flrtb');lump(B,F,1.25,41.2,.22,.22,.12,0);lump(B,F,L-1.25,41.2,.22,.22,.12,0)});put(F,'LONDON',L/2,1.75,40.72,.5,.03,TCD,'serif');put(F,'HIPPODROME',L/2,2.25,40.16,.44,.03,TCD,'serif')}
    else fine(()=>{pl();for(const[p,q,y,v]of[[1.15,L-1.15,40.05,40.12],[1.15,L-1.15,41.3,41.37],[1.15,1.22,40.12,41.3],[L-1.22,L-1.15,40.12,41.3]])B.box(F,p,q,y,v,0,.05,'flrtb')});
    bal(F,.5,L-.5,42.27,.92,.1,{pier:9,back:1,pw:.2});tc();B.box(F,-.16,.66,42.27,43.24,-.66,.16,'fl');B.box(F,L-.66,L+.16,42.27,43.24,-.66,.16,'fr');pl();B.box(F,-.22,.7,43.2,43.34,-.7,.22,'flrtb');B.box(F,L-.7,L+.22,43.2,43.34,-.7,.22,'flrtb')});
  le();B.poly(rg(W-.2,b0-.2,b1+.2).map(p=>J.P(...p)),[],42.32,1,ctx.triF);
  const up=[CRN[0]*.8,CRN[1]*.8,CRN[2]*.8];for(const[l,b]of[[-W+.22,b0-.25],[W-.22,b0-.25],[W-.22,b1+.25],[-W+.22,b1+.25]]){const p=K0(l,b);mt(MAT.PLAIN,up);B.lathe(p[0],p[1],(low?[[.2,0],[.08,.3],[.3,.75],[0,.95]]:[[.26,0],[.26,.07],[.12,.14],[.08,.3],[.13,.38],[.3,.55],[.32,.72],[.24,.78],[.34,.86],[.33,.92],[.1,.97],[0,1]]).map(([r,h])=>[r,43.34+h]),low?5:10)}
  crown()}
// ---------------------------------------------------------------- the open crown
const CRC=-5.4,CV=[[-1.3,2.8],[1.3,2.8],[2.18,1.94],[2.18,-1.94],[1.3,-2.8],[-1.3,-2.8],[-2.18,-1.94],[-2.18,1.94]],CI=CV.map(p=>[p[0]*.4,p[1]*.46]);
// from foot to collar: how far in, and how high
const prof=t=>{const v=max(0,(t-.14)/.86),q=1-(1-v)**1.6;return[v>=1?0:(1-q**2.75)**.52,t<.14?42.3+t*5:43+q*3.72]};
const V3=(l,b,h)=>[...K0(l,b+CRC),h];
function crown(){const pt=(x,t,off=0)=>{const[f,h]=prof(t),i=Math.floor(x)%8,g=x-Math.floor(x),j=(i+1)%8,a=[CV[i][0]*(1-g)+CV[j][0]*g,CV[i][1]*(1-g)+CV[j][1]*g],b=[CI[i][0]*(1-g)+CI[j][0]*g,CI[i][1]*(1-g)+CI[j][1]*g],l=hyp(...a);return V3((b[0]+(a[0]-b[0])*f)+a[0]/l*off,(b[1]+(a[1]-b[1])*f)+a[1]/l*off,h)};
  const[cx,cy]=K0(0,CRC);B.sel(cx,cy,'hero');const st=(k=1)=>mt(MAT.PLAIN,CRN,k);const nT=low?7:12;
  const face=(a,b,c,d,o)=>{const u=b.map((v,i)=>v-a[i]),v=d.map((w,i)=>w-a[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...n)||1,m=[0,1,2].map(i=>(a[i]+b[i]+c[i]+d[i])/4-o[i]),s=m[0]*n[0]+m[1]*n[1]+m[2]*n[2]<0?-1/l:1/l;n=n.map(q=>q*s);const I=[a,b,c,d].map(p=>B.v(p[0],p[1],p[2],...n,p[0]+p[1],p[2],1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])};
  // square bar drawn through points, r half thick
  const bar=(Q,r,r2=r,closed=0)=>{const n=Q.length,S=Q.map((p,i)=>{const a=Q[closed?(i+n-1)%n:max(0,i-1)],b=Q[closed?(i+1)%n:min(n-1,i+1)];let t=b.map((v,k)=>v-a[k]),l=hyp(...t)||1;t=t.map(v=>v/l);const o=[p[0]-cx,p[1]-cy,0];const ol=hyp(...o)||1;let s=[t[1]*o[2]/ol-t[2]*o[1]/ol,t[2]*o[0]/ol-t[0]*o[2]/ol,t[0]*o[1]/ol-t[1]*o[0]/ol];l=hyp(...s)||1;s=s.map(v=>v/l);const q=[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]];return[[1,1],[-1,1],[-1,-1],[1,-1]].map(([e,g])=>p.map((v,k)=>v+s[k]*e*r+q[k]*g*r2))});for(let i=0;i<(closed?n:n-1);i++){const A=S[i],C=S[(i+1)%n],m=[0,1,2].map(k=>(Q[i][k]+Q[(i+1)%n][k])/2);for(let k=0;k<4;k++)face(A[k],A[(k+1)%4],C[(k+1)%4],C[k],m)}};
  const run=(x,a,b,n,off)=>[...Array(n+1)].map((_,i)=>pt(x,a+(b-a)*i/n,off));
  const o0=B.bake;B.bake=true;st();for(let i=0;i<8;i++){bar(run(i,0,1,nT,0),.2,.2)}B.bake=o0;if(!low){st(1.1);for(let i=0;i<8;i++)bar(run(i,.06,.98,10,.22),.07,.05)}
  // feet and collars
  st(.95);for(let i=0;i<8;i++){const q=CV[i];const F=new Frame([K0(q[0]-.26,q[1]+CRC+.26),K0(q[0]+.26,q[1]+CRC+.26)]);B.box(F,0,.52,42.3,42.75,-.52,0,'flrt')}
  const ell=(x0,x1,t0,t1,r,n=low?8:14,r2=r)=>{const xm=(x0+x1)/2,tm=(t0+t1)/2,Q=[...Array(n)].map((_,i)=>{const a=2*PI*i/n;return pt(xm+cos(a)*(x1-x0)/2,tm+sin(a)*(t1-t0)/2,-.02)});bar(Q,r,r2,1)};
  // the narrow sides: a plate pierced with a column of ovals
  for(const i of[1,3,5,7]){st(.92);const T=[[.1,.27],[.27,.45],[.45,.63],[.63,.8],[.8,.95]];if(low){bar(run(i+.5,0,1,6,-.05),.09,.05);for(const[a,b]of T)ell(i+.16,i+.84,a,b,.05,6);continue}
    for(const[a,b]of T){const n=16,xm=i+.5,tm=(a+b)/2,Qh=[],Qo=[];for(let k=0;k<n;k++){const t=2*PI*(k+.5)/n,c=cos(t),s=sin(t),m=max(abs(c),abs(s));Qh.push([xm+c*.3,tm+s*(b-a)*.4]);Qo.push([xm+c/m*.42,tm+s/m*(b-a)*.5])}for(let k=0;k<n;k++){const j=(k+1)%n;for(const off of[.06,-.08]){const q=[Qh[k],Qh[j],Qo[j],Qo[k]].map(p=>pt(p[0],p[1],off));const m=q[0].map((v,z)=>(q[0][z]+q[2][z])/2),o=off>0?[cx,cy,m[2]]:[m[0]+(m[0]-cx),m[1]+(m[1]-cy),m[2]];face(...q,o)}face(pt(...Qh[k],.06),pt(...Qh[j],.06),pt(...Qh[j],-.08),pt(...Qh[k],-.08),pt(xm+(cos(2*PI*(k+1)/n))*.6,tm+sin(2*PI*(k+1)/n)*(b-a)*.8,0))}}}
  // the wide sides: one tall oval with a round over it, slim mullions, beads in the corners
  for(const i of[0,2,4,6]){const n=i%4===0;st(.96);const w=n?.27:.2,c=i+.5;ell(c-w,c+w,.06,.6,.1,low?10:18,.1);ell(c-w*.86,c+w*.86,.6,.84,.09,low?8:14,.09);for(const e of[-1,1]){const x=c+e*(n?.34:.27);bar(run(x,0,.9,low?4:9,-.02),.08,.07);if(low)continue;for(const[a,b]of n?[[.56,.68],[.7,.8]]:[[.2,.36],[.38,.5],[.52,.63],[.65,.75]])ell(x+e*.035,x+e*(n?.13:.19),a,b,.05,8,.05);for(const t of[.1,.34,.6]){const p=pt(x,t,0);B.lathe(p[0],p[1],[[.05,p[2]-.14],[.11,p[2]],[.05,p[2]+.14]],6)}}}
  // collar, plinth and its cornice
  const sq=(w,d)=>[[-w,d+CRC+.12],[w,d+CRC+.12],[w,-d+CRC+.12],[-w,-d+CRC+.12]].map(p=>[p[0],-p[1]]),J=Object.create(K);J.P=(u,v)=>K0(u,-v);const lo=(L,cap)=>{for(let i=0;i<L.length-1;i++){const[p0,h0]=L[i],[p1,h1]=L[i+1];for(let k=0;k<4;k++){const a=V3a(p0[k],h0),b=V3a(p0[(k+1)%4],h0),c=V3a(p1[(k+1)%4],h1),d=V3a(p1[k],h1);face(a,b,c,d,[cx,cy,(h0+h1)/2])}}if(cap)B.poly(L[L.length-1][0].map(p=>K0(p[0],-p[1])),[],L[L.length-1][1],1,ctx.triF)},V3a=(p,h)=>[...K0(p[0],-p[1]),h];
  st();bake(()=>lo(low?[[sq(1,1.55),46.6],[sq(.62,1.44),47.3],[sq(.42,1.32),47.6],[sq(.4,1.3),48.3],[sq(.54,1.45),48.45],[sq(.54,1.45),48.61]]:[[sq(.84,1.3),46.5],[sq(1,1.55),46.62],[sq(1.02,1.58),46.78],[sq(.86,1.5),46.9],[sq(.8,1.52),47.1],[sq(.64,1.44),47.3],[sq(.52,1.38),47.46],[sq(.44,1.34),47.6],[sq(.4,1.3),47.8],[sq(.4,1.3),48.22],[sq(.46,1.36),48.3],[sq(.52,1.43),48.4],[sq(.55,1.46),48.48],[sq(.55,1.46),48.61]],1));
  if(low)B.poly(sq(.54,1.45).map(p=>K0(p[0],-p[1])),[],48.61,1,ctx.triF)}
// ---------------------------------------------------------------- roofs, back and the long canopy
function roofs(){const q=(pts,c,m=MAT.SLATE,n)=>{mt(m,c);const a=pts[0],u=pts[1].map((v,i)=>v-a[i]),v=pts[2].map((w,i)=>w-a[i]);let nn=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...nn)||1,s=nn[2]<-1e-6||(abs(nn[2])<1e-6&&n&&nn[0]*n[0]+nn[1]*n[1]<0)?-1/l:1/l;nn=nn.map(k=>k*s);const t=hyp(u[0],u[1])||1,I=pts.map(p=>B.v(...p,...nn,((p[0]-a[0])*u[0]+(p[1]-a[1])*u[1])/t,hyp(p[2]-a[2],((p[0]-a[0])*u[1]-(p[1]-a[1])*u[0])/t),1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);if(I[3]!=null)B.tri(I[0],I[2],I[3])};
  const Z=(f,s,d,h)=>[...f(s,-d),h];B.sel(...S(18,-10),'hero');bake(()=>{mt(MAT.ASPHALT,[108,108,106]);B.poly(PP,[],CT+.1,1,ctx.triF);
    for(const[a,b]of[[.2,37.2]]){q([Z(S,a,1.1,38.2),Z(S,b,1.1,38.2),Z(S,b,5.2,41.4),Z(S,a,5.2,41.4)],SLT);q([Z(S,a,5.2,41.4),Z(S,b,5.2,41.4),Z(S,b,9.4,38.2),Z(S,a,9.4,38.2)],SLT)}
    for(const[s,n]of[[.2,[-T[0],-T[1]]],[37.2,T]])q([Z(S,s,1.1,38.2),Z(S,s,5.2,41.4),Z(S,s,9.4,38.2)],TCD,MAT.BRICK,n);
    q([Z(X,6.5,1.1,38.2),Z(X,24.4,1.1,38.2),Z(X,24.4,5,41.7),Z(X,6.5,5,41.7)],SLT);q([Z(X,6.5,5,41.7),Z(X,24.4,5,41.7),Z(X,24.4,8.4,38.2),Z(X,6.5,8.4,38.2)],SLT);for(const[s,n]of[[6.5,[-T2[0],-T2[1]]],[24.4,T2]])q([Z(X,s,1.1,38.2),Z(X,s,5,41.7),Z(X,s,8.4,38.2)],TCD,MAT.BRICK,n);
    // the auditorium under its big low roof
    {const p=[[2,11],[31,11],[31,37],[6,42]].map(([s,v])=>S(s,-v)),F=new Frame([...p,p[0]]);mt(MAT.BRICK,BRK,.9);B.panel(F,0,F.L,38,40);mt(MAT.LEAD,LEA,.9);const c=[S(8,-25.5),S(28,-25.5)],h=41.6,e=p.map(r=>[...r,40]);q([e[0],e[1],[...c[1],h],[...c[0],h]],[128,132,134],MAT.LEAD);q([e[1],e[2],[...c[1],h]],[128,132,134],MAT.LEAD);q([e[2],e[3],[...c[0],h],[...c[1],h]],[128,132,134],MAT.LEAD);q([e[3],e[0],[...c[0],h]],[128,132,134],MAT.LEAD)}});
  // stepped chimneys behind the corner tower and along the ridge
  const ch=(f,s,d,w,dp,h0,h1,n)=>{const F=new Frame([f(s-w/2,-d),f(s+w/2,-d)]),step=(a,z,h)=>{mt(MAT.BRICK,[158,104,76]);bake(()=>{B.box(F,a,z,h0,h,-dp,0,'flrt');const G=new Frame([F.at(z,-dp).slice(0,2),F.at(a,-dp).slice(0,2)]);B.panel(G,0,z-a,h0,h,0)});pl(.95);for(const[u,x]of[[h-.3,.09]])B.box(F,a-x,z+x,u,h+.02,-dp-x,x,'flrtb')};for(let i=0;i<n;i++)step(w*i/n,w*(i+1)/n-.02,h1-abs(i-(n-1)/2)*.38);if(!low){mt(MAT.PLAIN,[158,98,70]);for(let i=0;i<n;i++){const p=F.at(w*(i+.5)/n,-dp/2);B.lathe(p[0],p[1],[[.15,h1-abs(i-(n-1)/2)*.38],[.13,h1+.5-abs(i-(n-1)/2)*.38],[.16,h1+.55-abs(i-(n-1)/2)*.38],[.08,h1+.55-abs(i-(n-1)/2)*.38]],6)}}};
  ch(S,36.6,3.2,2.3,1.2,38,43.6,4);ch(S,15.9,1.5,1.1,.6,39,41.5,2);ch(S,15.2,4.4,1.9,.9,39,43,3);ch(S,25.4,4.4,1.9,.9,39,42.6,3);
}
function back(Nf){const L=Nf.L,rows=[[21.9,24.6],[25.8,27.6],[29,30.8],[32.2,34],[35.2,36.7]],n=Math.round(L/3.3);at(Nf,L/2);const cs=[...Array(n)].map((_,i)=>(i+.5)*L/n),ops=cs.flatMap(c=>rows.map(r=>H(c,.55,...r)));bake(()=>{mt(MAT.BRICK,BRK);K.wall(Nf,0,L,G0,38.3,0,ops)});for(const q of ops){seed=(seed+41)&255;if(!low){mt(MAT.PLAIN,BRK,.9);K.rev(Nf,q,0,.14)}glass(B,Nf,q.a,q.z,q.y0,q.y1,low?-.02:-.12,0,seed,DRS);if(!low){mt(MAT.PLAIN,DRS);B.box(Nf,q.a-.12,q.z+.12,q.y1,q.y1+.22,0,.05,'flrtb');B.box(Nf,q.a-.1,q.z+.1,q.y0-.12,q.y0,0,.1,'flrtb')}}
  mt(MAT.PLAIN,DRS);for(const h of[25.1,31.6])B.box(Nf,0,L,h,h+.2,0,.08,'ftb');B.mould(Nf,0,L,[[0,37.7],[.1,37.8],[.3,38.1],[.3,38.3],[-.3,38.34]],{m0:0,m1:0});bk();B.box(Nf,L*.42-2.2,L*.42+2.2,24.75,25.5,0,.14,'flrtb');put(Nf,'HIPPODROME',L*.42,3.7,24.85,.54,.155)}
// Leicester Court beyond the first bay: plainer terracotta, then brick
function court(F,z){const a=max(.02,z-11.2);at(F,z-5);const cs=[z-9.6,z-7.6,z-4.6,z-2.2].map(c=>c),ops=cs.flatMap(c=>[H(c,.45,25.5,27.2),H(c,.45,29.1,30.9),H(c,.45,32.4,34)]);bake(()=>{tc(.97);K.wall(F,a,z,F1,36.2,0,ops);mt(MAT.STUCCO,TC,.8);B.panel(F,a,z,G0,F1,-.02)});for(const q of ops)win(F,(q.a+q.z)/2,.45,q.y0,q.y1,0,{sill:1});pl();for(const[y,x]of[[28.1,.4],[35.2,.36],[F1+.1,.2]])bake(()=>sld(F,a,z,[[0,y-.36],[.1,y-.3],[x,y-.14],[x,y],[0,y+.03]]));bake(()=>{tc();B.panel(F,a,z,36.2,37.2,0);B.q(F,[z,36,0],[z,36,-3],[z,38.1,-3],[z,38.1,0],[-1,0,0],'s')});
  for(let i=0;i<3;i++){const p=a+.4+i*(z-a-.8)/3;shop(F,p,p+(z-a-.8)/3-.5,{n:3,door:i===1})}
  const n=Math.round(a/3.4),c2=[...Array(n)].map((_,i)=>(i+.5)*a/n),o2=c2.flatMap(c=>[[22,24],[25.8,27.5],[29,30.7],[32.2,33.9]].map(r=>H(c,.5,...r)));at(F,a/2);bake(()=>{mt(MAT.BRICK,BRK,.9);K.wall(F,0,a,G0,38.2,0,o2)});for(const q of o2)glass(B,F,q.a,q.z,q.y0,q.y1,-.06,0,(seed+=37)&255,DRS);mt(MAT.PLAIN,DRS,.9);B.box(F,0,a,38.05,38.3,-.3,.14,'ftb')}
// black canopy from the last shop in Cranbourn Street round the corner, glass on iron, its gabled front over the doors
function canopy(){const D=2.6,z0=23.3,z1=24.16,A=[S(33.1,.2),S(33.1,D)],n1=S(0,D),n3=X(0,D),xl=(p,d,q,e)=>{const k=d[0]*e[1]-d[1]*e[0],t=((q[0]-p[0])*e[1]-(q[1]-p[1])*e[0])/k;return[p[0]+d[0]*t,p[1]+d[1]*t]},cf=K0(0,1.2),c1=xl(n1,T,cf,TR),c2=xl(n3,T2,cf,TR),E=[X(17.2,D),X(17.2,.2)],pts=[...A,c1,c2,...E];B.sel(...K0(0,0),'hero');
  const Fs=pts.slice(0,-1).map((p,i)=>new Frame([p,pts[i+1]],i===2||i===3?.3:i===0?0:0,0)),f2=Fs[2];Fs.forEach((F,i)=>{const L=F.L;bk(1.1);bake(()=>{B.panel(F,0,L,z0,z1,0)});B.q(F,[0,z0,-.14],[L,z0,-.14],[L,z1,-.14],[0,z1,-.14],[0,0,-1]);B.q(F,[0,z0,-.14],[L,z0,-.14],[L,z0,0],[0,z0,0],[0,-1,0],'t');bk(1.5);for(const h of[z0,z1-.07])B.box(F,0,L,h,h+.07,0,.05,'ftb');if(i!==2)rail(F,.03,L-.03,z1,.5,-.07);if(!low&&i!==2){ir();for(let k=0,n=Math.round(L/1.3);k<=n;k++){const q=F.at(min(L-.02,max(.02,k*L/n)),-.07);B.lathe(q[0],q[1],[[.03,z1],[.03,z1+.55],[.07,z1+.62],[.015,z1+.78]],4)}}});
  // glass slopes up to the wall
  const M=B.M,W=[S(33.1,.1),S(40.9,.1),K0(-2.4,-1.9),K0(2.2,-1.9),X(3.5,.1),X(17.2,.1)],E2=[pts[1],c1,c1,c2,c2,E[0]];mt(MAT.PLAIN,[120,140,146]);B.flag=13;B.M=B.mesh('clear');for(let i=0;i<5;i++){const q=[[...E2[i],z1-.05],[...E2[i+1],z1-.05],[...W[i+1],25.02],[...W[i],25.02]];for(const s of[1,-1]){const I=q.map(p=>B.v(...p,0,0,s,p[0],p[1],1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}B.M=M;B.flag=0;
  ir();const rib=(a,b,ha,hb)=>{const F=new Frame([a,b]);for(const e of[.035,-.035])B.q(F,[0,ha-.1,e],[F.L,hb-.1,e],[F.L,hb+.03,e],[0,ha+.03,e],[0,0,Math.sign(e)]);B.q(F,[0,ha-.1,-.035],[F.L,hb-.1,-.035],[F.L,hb-.1,.035],[0,ha-.1,.035],[0,-1,0],'t')},nr=low?4:9;for(let i=0;i<=nr;i++){const t=i/nr;rib(S(33.3+t*7.4,D),S(33.3+t*7.4,.05),z1-.04,25.02)}for(let i=0;i<=nr;i++){const u=3.6+(13.4)*i/nr;rib(X(u,D),X(u,.05),z1-.04,25.02)}for(let i=0;i<=4;i++){const t=i/4;rib([c1[0]+(c2[0]-c1[0])*t,c1[1]+(c2[1]-c1[1])*t],K0(-2.4+4.6*t,-1.9),z1-.04,25.02)}
  // front over the doors: fascia rising to a flat arch
  {const L=f2.L,n=low?8:16,rise=t=>.62*(1-(2*t-1)**2),top=t=>.1+.95*(1-abs(2*t-1)),d=.16;for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,a=L*t,b=L*u,ya=rise(t),yb=rise(u),Ya=top(t),Yb=top(u);bk(1.1);B.q(f2,[a,z0+ya*.8,d],[b,z0+yb*.8,d],[b,z1+Yb,d],[a,z1+Ya,d],[0,0,1]);B.q(f2,[a,z0+ya*.8,-.14],[b,z0+yb*.8,-.14],[b,z0+yb*.8,d],[a,z0+ya*.8,d],[0,-1,0],'t');B.q(f2,[a,z1+Ya,-.2],[b,z1+Yb,-.2],[b,z0,-.2],[a,z0,-.2],[0,0,-1]);mt(MAT.LEAD,[96,104,110]);B.q(f2,[a,z1+Ya,d+.06],[b,z1+Yb,d+.06],[b,z1+Yb,-1.2],[a,z1+Ya,-1.2],[0,1,0],'t');bk(1.8);B.q(f2,[a,z1-.07+Ya,d+.06],[b,z1-.07+Yb,d+.06],[b,z1+Yb,d+.06],[a,z1+Ya,d+.06],[0,0,1])}
    csign(f2,'HIPPODROME CASINO','serif',.5,L-.5,z0+.22,.5,d+.03,LET,t=>rise(.1+t*.8)*.86,low?8:16)}
  const F0=Fs[1],F3=Fs[3];put(Fs[0],'CASINO',Fs[0].L/2,1.9,z0+.22,.5,.06);put(F0,'HIPPODROME CASINO',F0.L/2-.2,6.7,z0+.16,.64,.06);put(F3,'HIPPODROME CASINO',F3.L/2,6.2,z0+.16,.62,.06);if(!low)for(const[F,s]of[[F0,F0.L-.55],[F3,.55]]){mt(MAT.PLAIN,[120,122,190]);emblem(F,s,z0+.12,.66,.06,0)}
  // lamps under the glass, and iron stays to the wall
  for(const p of[S(36,1.5),K0(0,-.6),X(7,1.5),X(13,1.5)]){bk(2);if(!low)B.lathe(p[0],p[1],[[.12,z1-.2],[.12,z1-.1],[0,z1-.08]],6);ctx.glow?.push([p[0],p[1],z0+.3,.8])}}
// doors under the corner arch
function doors(F,o,L){const c=o+2.8;at(F,c);mt(MAT.GRANITE,GRN);bake(()=>{B.panel(F,o,o+.72,G0,F1,0);B.panel(F,o+L-.5,o+L,G0,F1,0);B.panel(F,o+.72,o+L-.5,23.3,F1,0)});bk();bake(()=>{B.panel(F,o+.72,o+L-.5,G0,23.3,-1.1);B.panel(F,o+.72,o+L-.5,G0,GF-.1,0)});K.rev(F,{a:o+.72,z:o+L-.5,y0:GF-.1,y1:23.3},0,1.1);const a=o+.72,z=o+L-.5,n=4;for(let i=0;i<n;i++)glass(B,F,a+(z-a)*i/n+.05,a+(z-a)*(i+1)/n-.05,GF+.05,22.9,-1.05,5,(seed+=33)&255,BLK);put(F,'HIPPODROME CASINO',c,2.7,23.5,.34,.03,[190,192,206]);mt(MAT.PLAIN,[40,44,92]);for(const s of[o+.36,o+L-.25])B.box(F,s-.22,s+.22,21.3,22.9,0,.05,'flrtb')}
// ---------------------------------------------------------------- everything in its place
export function build(c){if(c.guest)return;ctx=c;K=kit(c,O,0);B=c.B;low=!!B.low;B.flag=0;seed=3;P=new Frame(PP);{const R=B.rect(P.L,21.4,.5);R.y0=18.7;R.pts=P.p;P.R=R}
  const iA=1,iS=iA+8,iC=iS+2,iX=iC+2,iN=iX+6;oA=P.S[iA];oS=P.S[iS]+.54;oC=P.S[iC];oX=P.S[iX]-3.42;oN=P.S[iN-6+0];LC=P.S[iC+1]-P.S[iC];
  const sS=s=>oS+s,sX=u=>oX+u,F=P,aE=P.S[iS],xE=(P.S[iX+1]-oX),nE=P.S[iN+1]-0;
  // west turret and Leicester Court
  const wb=oA-3.1;roundbay(F,oA,aE);turret(CW,RW,1,N);bay(F,wb,{});for(const[a,z]of[[wb+2.05,oA]])between(F,a,z,{bare:1});between(F,wb-3.6,wb-2.05);giant(F,wb-3.05,.7);
  bake(()=>{tc();for(const[a,z]of[[wb+2.3,oA],[wb-3.6,wb-2.3]]){B.panel(F,a,z,F1,E1,0);B.panel(F,a,z,E3-.35,37.45,0)}});court(F,wb-3.6);
  // Cranbourn Street
  const CS=[2.57,8.17,13.77,24.49,30.09,35.69];CS.forEach((s,i)=>bay(F,sS(s),{iron:i<3}));gabled(F,sS(19.13),{hp:2.38});const cn=sS(39.19);narrow(F,cn,sS(37.55),sS(40.95));giant(F,sS(37.84));giant(F,sS(40.54),.72);
  const edge=[-.54,...CS.slice(0,3).flatMap(s=>[s-2.3,s+2.3]),19.13-2.38,19.13+2.38,...CS.slice(3).flatMap(s=>[s-2.3,s+2.3]),37.55];
  for(let i=0;i<edge.length;i+=2){const a=sS(edge[i]),z=sS(edge[i+1]);if(z-a<.02)continue;at(F,(a+z)/2);tc();bake(()=>{B.panel(F,a,z,F1,E1,0);B.panel(F,a,z,E3-.35,37.45,0)})}
  const gap=[[-.54,.52],[4.62,6.12],[10.22,11.72],[15.82,16.75],[21.51,22.44],[26.54,28.04],[32.14,33.64],[37.74,37.55]];for(const[a,z]of gap)if(z>a)between(F,sS(a),sS(z),{bare:z-a<1.2});bake(()=>{tc();B.panel(F,sS(37.5),sS(37.56),C1,37.4,0)});
  const PL=[5.37,10.97,16.66,21.6,27.29,32.89];for(const s of PL){at(F,sS(s));scroll(F,sS(s),.94,4)}
  // shops
  const SH1=['HIPPODROME','CASINO','HIPPODROME'];at(F,sS(0));for(const s of[-.34,...PL,38.2])pillar(F,sS(s));[[.08,4.95],[5.79,10.55],[11.39,16.24]].forEach(([a,z],i)=>{at(F,sS((a+z)/2));shop(F,sS(a),sS(z),{t:SH1[i],pale:1,door:i===1})});at(F,sS(24));shop(F,sS(22.02),sS(26.87),{t:'HIPPODROME',door:1,n:4});shop(F,sS(27.71),sS(32.47),{n:4,door:1});shop(F,sS(33.31),sS(37.78),{n:3});shop(F,sS(38.62),sS(40.95),{n:2});
  bake(()=>{bk();B.panel(F,sS(37.78),sS(40.95),G0,F1,-.4)});
  {const a=sS(17.08),z=sS(21.18),c=(a+z)/2;at(F,c);bk();bake(()=>{B.panel(F,a,z,G0,F1,-1.3);B.panel(F,a,z,G0,GF-.2,0)});K.rev(F,{a,z,y0:GF-.2,y1:F1},0,1.3,0);for(let i=0;i<3;i++)glass(B,F,a+.1+i*1.3,a+1.3+i*1.3,GF+.05,22.9,-1.25,5,(seed+=21)&255,BLK);bk(1.15);bake(()=>B.box(F,a-.25,z+.25,23.9,24.7,0,1.35,'flrtb'));put(F,'HIPPODROME',c,3.3,24.02,.52,1.37);rail(F,a-.2,z+.2,24.7,.45,1.3);bk(1.4);B.box(F,c-1.15,c+1.15,22.95,23.75,.2,.95,'flrtb');put(F,'THE RING',c,1.9,23.38,.3,.97,[240,214,150],'sans');put(F,'TONIGHT AT EIGHT',c,2,23.05,.22,.97,LET,'sans');
    // show sign standing out from the wall
    const G=new Frame([F.at(a-.3,1.6).slice(0,2),F.at(a-.3,.25).slice(0,2)].reverse());for(const[h0,h1]of[[25.5,27.2]]){const A=F.at(a-.35,.35),Z=F.at(a-.35,1.75);for(const fl of[0,1]){const Q=new Frame(fl?[Z.slice(0,2),A.slice(0,2)]:[A.slice(0,2),Z.slice(0,2)]),d=.11;bk();B.box(Q,0,Q.L,h0,h1,0,d,'flrtb');put(Q,'THE',Q.L/2,.6,h1-.5,.36,d+.02,LET,'sans');put(Q,'RING',Q.L/2,1.05,h1-.95,.42,d+.02,[240,214,150],'sans');put(Q,'LIVE',Q.L/2,.95,h1-1.5,.4,d+.02,LET,'sans')}}}
  // corner shop under the west turret, and the court side
  {const a=oA+.1,z=aE-.1;at(F,(a+z)/2);bk();bake(()=>B.panel(F,oA-.2,aE+.2,G0,F1,-.3));bk(1.2);B.box(F,a,z,23.95,24.74,-.3,.14,'ftb');B.box(F,a,z,24.74,F1,0,.2,'ft');mt(MAT.PLAIN,[15,19,40]);B.panel(F,a,z,22.35,23.9,-.12);glass(B,F,a+.5,z-.5,GF+.05,22.3,-.14,5,19,BLK);bk();B.box(F,a,z,22.22,22.38,-.2,-.06,'ftb');csign(F,'HIPPODROME','serif',a+.1,z-.1,24.04,.52,.16,LET,()=>0,10);csign(F,'CASINO','serif',a+.75,z-.75,22.84,.34,-.1,[206,210,222],()=>0,6);pillar(F,oA-.2,.6)}
  at(F,wb);pillar(F,wb-3.05,.8);shop(F,wb-2.65,oA-.5,{t:'HIPPODROME',door:1});
  // the cut corner
  corner(F,oC,LC);doors(F,oC,LC);{at(F,oC);const a=sS(40.95),b=P.S[iC],c2=P.S[iC+1],d2=sX(3.42);tc();bake(()=>{for(const[p,q]of[[a,b],[c2,d2]]){B.panel(F,p,q,F1,38.1,0);mt(MAT.GRANITE,GRN);B.panel(F,p,q,G0,F1,0);tc()}})}
  // solid arrises where the planes of the corner meet
  for(const i of[iC-1,iC,iC+1,iX]){const q=F.at(P.S[i],-.07),r=F.at(P.S[i],.5),l=hyp(r[0]-q[0],r[1]-q[1]),n=[(r[0]-q[0])/l,(r[1]-q[1])/l],t=[-n[1],n[0]],G=new Frame([[q[0]-t[0]*.1,q[1]-t[1]*.1],[q[0]+t[0]*.1,q[1]+t[1]*.1]]);G.R=null;const pn=(h0,h1,k)=>{const R={...P.R,x:P.R.x+P.S[i]/P.L*(P.R.w-1)-.1,w:1.2,L:.2};G.R=R;k();B.box(G,0,.2,h0,h1,-.1,.05,'flr')};at(F,P.S[i]);pn(G0,F1,()=>mt(MAT.PLAIN,GRN,.8));pn(F1,37.9,()=>pl())}
  // Charing Cross Road
  const nx=sX(5.53);narrow(F,nx,sX(3.42),sX(7.2));giant(F,sX(4.16),.72);giant(F,sX(6.9),.72);bay(F,sX(10.06),{iron:1});bay(F,sX(16.08),{});gabled(F,sX(20.85),{one:1,hp:1.75,gw:1.55,dp:-1.7});
  // end bay: paired lights, round-headed on the third floor, quoins at its edge
  const ec=sX(24.6),e0=sX(22.9),e1=P.S[iX+1];{at(F,ec);const cs=[ec-.72,ec+.72],O3=[];bake(()=>{tc();K.wall(F,e0,e1,C1,37.45,0,cs.flatMap(s=>[H(s,.42,29.05,30.85),H(s,.42,32.3,34),H(s,.36,35.95,37.15)]));for(const s of cs)arch(F,s,.42,32.3,34,32.3,34,0,.22,{ring:.14,x:.08});K.wall(F,e0,e1,F1,E1,0,cs.map(s=>H(s,.42,25.35,27)))});for(const s of cs){win(F,s,.42,29.05,30.85);win(F,s,.42,25.35,27);win(F,s,.36,35.95,37.15);glass(B,F,s-.42,s+.42,32.3,34,-.18,4,(seed+=27)&255,FRM,{arch:.42})}pl();bake(()=>{sld(F,ec-1.5,ec+1.5,[[0,31.95],[.14,32.05],[.16,32.18],[0,32.2]]);sld(F,ec-1.5,ec+1.5,[[0,34.5],[.16,34.64],[.16,34.74],[0,34.76]])});ped1(F,ec);fine(()=>{for(let k=0;k<17;k++){const h=29+k*.5,w=k%2?.28:.42;B.box(F,e1-w-.02,e1+.3,h,h+.44,0,.06,'flt')}carv(F,ec,35.2,1.7,.5,0,5);carv(F,ec,31.5,1.5,.4,0,5)});scroll(F,e0+.1,.6,3);scroll(F,e1-.3,.6,3);bal(F,e0+.2,e1-.3,C1,1,.24,{pier:2})}
  for(const[a,z,top]of[[7.2,7.76],[12.36,13.78],[18.38,19.1],[22.6,22.9]].map(q=>[sX(q[0]),sX(q[1])])){at(F,(a+z)/2);tc();bake(()=>{B.panel(F,a,z,F1,E1,0);B.panel(F,a,z,E3-.35,37.45,0)})}for(const[a,z]of[[7.2,8.01],[12.11,14.03],[18.13,19.1],[22.6,22.9]])between(F,sX(a),sX(z),{bare:z-a<1.2});scroll(F,sX(13.07),.94,4);scroll(F,sX(18.72),.7,4);scroll(F,sX(22.75),.7,3);
  for(const u of[13.07,18.72,22.75])pillar(F,sX(u),.7);at(F,sX(8));pillar(F,sX(7),.7);[[3.8,6.65,2],[7.35,12.72,4],[13.42,18.37,4],[19.07,22.4,3],[23.1,(xE)-.1,3]].forEach(([a,z,n],i)=>shop(F,sX(a),sX(z),{n,door:i===2||i===3}));bake(()=>{bk();B.panel(F,sX(3.42),sX(7.3),G0,F1,-.45)});
  // north turret and the return
  {const a=P.S[iX+1],z=P.S[iX+7],m=(a+z)/2;roundbay(F,a,z,{plain:1});turret(CN,RN,1,N2);at(F,m);bk();bake(()=>B.panel(F,a,z,G0,F1,0));const q=P.L;at(F,q-3);const cs=[z+2.1,z+5.2].filter(s=>s<q-.6),ops=cs.flatMap(s=>[H(s,.5,25.35,27),H(s,.5,29.05,30.85),H(s,.5,32.3,34),H(s,.4,35.95,37.15)]);bake(()=>{tc();K.wall(F,z,q,F1,37.45,0,ops);bk();B.panel(F,z,q,G0,F1,0)});for(const o of ops)win(F,(o.a+o.z)/2,(o.z-o.a)/2,o.y0,o.y1,0,{sill:1});const q2=F.at(q,0);tc();bake(()=>B.q(F,[q,G0,0],[q,G0,-1],[q,39,-1],[q,39,0],[1,0,0],'s'))}
  // cornices and parapets that run right round
  const wS=wb-3.6,cA=P.S[iC],cB=P.S[iC+1],q=P.L;pl();at(F,sS(20));bake(()=>{B.mould(F,wS,q,PRI(),{m0:0,m1:0});B.mould(F,wS,cA+1.1,PRM(),{m0:0,m1:0});B.mould(F,cB-.95,q,PRM(),{m0:0,m1:0})});
  // floor levels above the shops where no sill covers the joint
  bake(()=>{B.mould(F,wS,q,[[0,F1-.1],[.16,F1-.06],[.18,F1],[0,F1+.05]],{m0:0,m1:0})});
  if(!low){for(const[a,z]of[[wS,cA],[cB,q]]){const n=Math.round((z-a)/.46);for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;if(i%40===0)at(F,s,'hi');B.box(F,s-.1,s+.1,37.48,37.62,0,.34,'flrb')}}}
  at(F,sS(10));for(const[a,z]of[[.5,4.9],[5.84,10.5],[11.44,16.2],[22.1,26.8],[27.76,32.4],[33.3,37.4]]){at(F,sS(a+2));bal(F,sS(a),sS(z),CT+.04,.98,.02,{back:1,pier:2.4})}bal(F,sS(38.25),sS(40.1),CT+.04,.98,.02,{back:1,pier:3});bal(F,wb-2.6,oA-.3,CT+.04,.98,.02,{back:1,pier:2.4});
  at(F,sX(10));for(const[a,z]of[[4.6,6.5],[7.35,12.6],[13.5,18.6],[22.9,xE]])bal(F,sX(a),sX(z),CT+.04,.98,.02,{back:1,pier:2.5});bal(F,P.S[iX+7]+.2,q,CT+.04,.98,.02,{back:1,pier:2.5});
  for(const[s,k]of[...[.1,5.37,10.97,16.5,21.8,27.29,32.89,37.84,40.54].map(s=>[sS(s),s>37?1:0]),...[4.16,6.9,13.07,18.9,22.75].map((u,i)=>[sX(u),i<2?1:0]),[wb-3.05,0]]){at(F,s);tc();B.box(F,s-.42,s+.42,CT+.03,PT+.06,-.5,.12,'flrt');const G=new Frame([F.at(s+.42,-.5).slice(0,2),F.at(s-.42,-.5).slice(0,2)]);B.panel(G,0,.84,CT,PT+.06,0);pl();B.box(F,s-.48,s+.48,PT,PT+.14,-.56,.18,'flrtb');if(k){const p=F.at(s,-.2);if(s<sS(39)||s>sX(6)){/* a helmeted guard on his pedestal */tc();B.box(F,s-.34,s+.34,PT+.14,PT+.34,-.5,.12,'flrt');ctx.statues?.push({k:'hiposoldier',fig:1,x:p[0],y:p[1],h:PT+.34,hd:s<sS(41)?Math.atan2(N[0],N[1])*180/PI:Math.atan2(N2[0],N2[1])*180/PI,s:1.02,look:LSTONE})}else{le();}}
    else if(!low){const p=F.at(s,-.2);mt(MAT.PLAIN,[74,68,62]);B.lathe(p[0],p[1],[[.2,PT+.12],[.12,PT+.25],[.3,PT+.34],[.32,PT+.46],[.2,PT+.62],[0,PT+.68]],8)}}
  tower();roofs();const Nf=new Frame([NE,NWc]);{const R=B.rect(Nf.L,19.4,.7);R.y0=19;R.pts=Nf.p;Nf.R=R}back(Nf);canopy();
  // letters down the west turret and round its first floor
  {const m=(oA+aE)/2;at(F,m);const d=.95;ir();const p=F.at(m,d),t=[p[2],p[3]],G=new Frame([[p[0]-t[0],p[1]-t[1]],[p[0]+t[0],p[1]+t[1]]]);B.box(G,.98,1.02,28.9,39.3,-.1,-.06,'flrt');for(const h of[29.3,32,35,38.6])B.box(G,.98,1.02,h,h+.04,-d,-.06,'flrtb');[...'HIPPODROME'].forEach((ch,i)=>{put(G,ch,1,ch==='I'?.72:ch==='M'||ch==='O'?.98:.86,38.2-i*1.0,.94,.0,LET);const H2=new Frame([G.p[1],G.p[0]])});csign(F,'CASINO','serif',oA-.1,aE+.1,28.05,.98,.62,LET,()=>0,12);ctx.glow?.push([p[0],p[1],34,.6])}
  // the group on the crown
  // the group on the crown: driver and car, and his two horses (the rearing pair made for Boudicca's chariot, at about half size)
  for(const[k,x,z,s]of[['hippochariot',0,.28,1.06],['hippoh1',.40,.44,.52],['hippoh2',-.24,.38,.52]]){const p=K0(x,CRC+.12+z);ctx.statues?.push({k,fig:1,x:p[0],y:p[1],h:48.61,hd:125.85,s,look:LCAR})}
  const Cc=[...PP,PP[0]];for(let i=0;i<Cc.length-1;i++)ctx.colliders.push(['w',...Cc[i],...Cc[i+1]]);B.bake=false;B.flag=0;B.emis=0}
const LSTONE=[[.25,.14,.078,.02],[.10,.055,.03,.5],0,120],LCAR=[[.045,.036,.029,.10],[.06,.052,.044,.5],0,200];
