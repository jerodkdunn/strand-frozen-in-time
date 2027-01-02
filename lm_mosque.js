// London Central Mosque (Frederick Gibberd, 1977). Measured from six photographs solved together with the surveyed plan.
// Axes: a runs along the qibla (119 degrees) from the middle of the prayer hall, b to its left; heights are above sea level.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
const O=[-2918.98,2117.64],A=[.87527,-.48362],E=[.48362,.87527],PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot;
const P=(a,b)=>[O[0]+A[0]*a+E[0]*b,O[1]+A[1]*a+E[1]*b],AB=(x,y)=>[(x-O[0])*A[0]+(y-O[1])*A[1],(x-O[0])*E[0]+(y-O[1])*E[1]];
// levels: court, springing and crown of the arches, underside and top of the fascia, roof deck
const Z0=35.05,SP=42.7,CR=44.1,HF=44.45,HP=45.68,RF=44.75,BAY=3.57,HW=1.595;
// dome: middle, radius, underside of the lip, crown
const DM=[2.1,-.1],RD=11.25,HR=48.98,HA=60.75,DRUM=10.75;
// minaret: middle and radii of shaft, gallery and lantern
const MN=[-17.15,10.35],RS=2.46,RG=3.56,RL=1.28;
const CONC=[196,187,172],CONC2=[174,166,153],FASC=[168,159,146],GREY=[150,145,135],PALE=[196,210,213],BRZ=Object.assign([62,42,38],{mt:.8}),RED=[72,32,24],SHD=[96,91,84],COP=[224,148,80],TARN=[60,53,52];
const RING=[[-65.7,-18],[-65.7,-27.7],[-57.25,-27.7],[-57.2,16.9],[-25.1,16.9],[-25.2,-27.1],[-14.7,-27.1],[-14.7,-14.25],[14.4,-14.25],[14.4,14.3],[-14.2,14.25],[-14.2,27.1],[-54.5,27.1],[-54.5,20.15],[-66.9,20.1],[-66.9,-2.7],[-71.65,-2.7],[-71.7,-18]];
// how each side is filled: g glass to the floor, h glass over a red panel, b blank pale panel, u open to the car park beneath
const SIDE=['g','g','u','g','g','g','bggg','h','b','h','gggb','g','g','g','gbg','b','g','b'];
const FLAT=[[-21.8,-31.1],[-52.6,-31.1],[-52.6,-39.65],[-21.8,-39.65]],STAIR=[[-52.85,-27.4],[-57.1,-27.4],[-57.1,-31.5],[-52.85,-31.5]];
const MINE=new Set([19520,19521,19528]);
let B,ctx,low;
const mt=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f;B.emis=0;B.p2=0},hash=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>y!==p[j][1]>y&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
export function plan(c){const{D}=c;for(const b of D.b)if(MINE.has(b.i)||MINE.has(b.o))b.hero='mosque';
  const mine=(x,y)=>{const[a,b]=AB(x,y);return inP(RING,a,b)||inP(FLAT,a,b)||inP(STAIR,a,b)||a>-26&&a<15&&b>-15&&b<15},keep=D.pt.tree.map(t=>!mine(...t));D.pt.tree=D.pt.tree.filter((_,i)=>keep[i]);D.th=D.th.filter((_,i)=>keep[i]);
  for(const k in c.inst)if(Array.isArray(c.inst[k]))c.inst[k]=c.inst[k].filter(q=>{const[a,b]=AB(q[0],q[1]);return!mine(q[0],q[1])&&!(/^(car|cab|bus)$/.test(k)&&a>-58&&a<-24&&b>-32&&b<18)})}
// the four-centred arch of every opening, as [offset, height] from the left springing over the crown to the right; k shrinks it for the glass
const ARC=[[1,0],[.987,.19],[.953,.35],[.875,.482],[.771,.585],[.633,.702],[.483,.807],[.25,.914],[0,1]];
const arch=(c,w,sp,cr)=>{const R=low?ARC.filter((_,i)=>[0,2,4,6,8].includes(i)):ARC,Q=R.map(([x,y])=>[x*w,sp+y*(cr-sp)]);return[...Q.map(q=>[c-q[0],q[1]]),...Q.slice(0,-1).reverse().map(q=>[c+q[0],q[1]])]};
function pane(F,pts,d,seed){const M0=B.M,S=[B.m,B.c,B.emis,B.p2,B.flag],xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.min(255,Math.round((x1-x0)*12));B.emis=Math.min(255,Math.round((y1-y0)*12));B.p2=seed&255;B.flag=4;B.c=BRZ;
  const V=(s,y)=>B.fv(F,s,y,d,0,0,1,(s-x0)/(x1-x0),(y-y0)/(y1-y0),.8),z=V((x0+x1)/2,y0+(y1-y0)*.5),I=pts.map(p=>V(...p));for(let i=0;i<I.length;i++)B.tri(z,I[i],I[(i+1)%I.length]);B.M=M0;[B.m,B.c,B.emis,B.p2,B.flag]=S}
const on=(Q,x)=>{for(let i=1;i<Q.length;i++)if(x<=Q[i][0]+1e-6){const a=Q[i-1],b=Q[i],t=(x-a[0])/(b[0]-a[0]||1);return a[1]+(b[1]-a[1])*t}return Q[Q.length-1][1]};
// one bay of the frame between s0 and s1
function bay(F,s0,s1,kind,base,seed){const c=(s0+s1)/2,w=Math.min(HW,(s1-s0)/2-.16),Q=arch(c,w,SP,CR),D=kind==='b'?.16:.3,n=Q.length,col=kind==='b'?CONC2:CONC;
  mt(MAT.CONCRETE,col);B.bake=true;B.panel(F,s0,c-w,base,HF);B.panel(F,c+w,s1,base,HF);for(let i=0;i<n-1;i++)B.q(F,[Q[i][0],Q[i][1],0],[Q[i+1][0],Q[i+1][1],0],[Q[i+1][0],HF,0],[Q[i][0],HF,0],[0,0,1]);B.bake=false;
  // splayed reveal
  const g=kind==='b'?.05:.13,G=arch(c,w-g,SP-.04,CR-g*1.6),bot=kind==='u'?Z0-.2:base;B.q(F,[c-w,bot,0],[c-w,SP,0],[c-w+g,SP-.04,-D],[c-w+g,bot,-D],[.958,0,.287],'s',[.8,.9,.6,.5]);B.q(F,[c+w,bot,0],[c+w,SP,0],[c+w-g,SP-.04,-D],[c+w-g,bot,-D],[-.958,0,.287],'s',[.8,.9,.6,.5]);
  for(let i=0;i<n-1;i++){const a=Q[i],b=Q[i+1],p=G[i],q=G[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=hyp(dx,dy);B.q(F,[a[0],a[1],0],[b[0],b[1],0],[q[0],q[1],-D],[p[0],p[1],-D],[dy/l*.93,-dx/l*.93,.37],'s',[.72,.72,.45,.45])}
  const W=w-g;if(kind==='b'){mt(MAT.STUCCO,PALE);const V=(s,y)=>B.fv(F,s,y,-D,0,0,1,s,y,.93),z=V(c,SP),I=[[c-W,base],[c+W,base],...[...G].reverse()].map(p=>V(...p));for(let i=0;i<I.length;i++)B.tri(z,I[i],I[(i+1)%I.length]);return}
  if(kind!=='u'){B.q(F,[c-w,base,0],[c+w,base,0],[c+w,base,-D-.02],[c-w,base,-D-.02],[0,1,0],'t',.85);B.panel(F,c-w,c+w,base,Z0+.62,-D-.01)}
  const sill=kind==='u'?Z0+2.3:kind==='h'?Z0+2.5:Math.max(Z0+.15,base+.1);
  pane(F,[[c-W,sill],[c+W,sill],...[...G].reverse()],-D,seed);
  mt(MAT.PLAIN,BRZ);const m=.045,y1=x=>on(G,x);for(const t of low?[-.2,.2]:[-.6,-.2,.2,.6]){const x=c+t*W;B.box(F,x-m,x+m,sill,y1(x),-D,-D+.09,low?'f':'flr')}
  for(const y of low?[Z0+5.1]:[Z0+3.3,Z0+5.1,Z0+5.95,Z0+6.8])B.box(F,c-W,c+W,y-.04,y+.04,-D,-D+.06,low?'f':'ft');
  if(kind==='u'&&!low)for(const[y,z]of[[Z0+5.22,Z0+5.86],[Z0+7.25,Z0+7.95]])for(const t of[-.4,.4]){const x=c+t*W,e=W*.17;for(const[a,b,p,q]of[[x-e,x+e,y,y+.06],[x-e,x+e,z-.06,z],[x-e,x-e+.06,y,z],[x+e-.06,x+e,y,z]])B.box(F,a,b,p,q,-D+.02,-D+.1,'flrtb')}
  if(kind==='u'){ // over the car park: a dark beam, and the gloom beneath
    B.box(F,c-W,c+W,sill-.22,sill,-D-.1,-D+.1,'fb')}
  if(kind==='h'){mt(MAT.PLAIN,RED);B.panel(F,c-W,c+W,base,sill,-D+.02);if(!low){mt(MAT.PLAIN,[78,32,26]);for(let i=1;i<14;i++){const x=c-W+2*W*i/14;B.panel(F,x-.03,x+.03,base,sill-.1,-D+.03)}mt(MAT.PLAIN,BRZ);B.box(F,c-W,c+W,sill-.1,sill+.06,-D,-D+.12,'ftb')}}}
// fascia: a deep precast band standing forward of the frame, jointed at every bay
function fascia(F,n,h0=HF,h1=HP,x=.14){const L=F.L;mt(MAT.CONCRETE,FASC);B.bake=true;B.mould(F,0,L,[[0,h0+.02],[x,h0+.02],[x,h1]],{});B.bake=false;B.q(F,[-F.k0*x,h1,x],[L+F.k1*x,h1,x],[L-F.k1*.3,h1,-.3],[F.k0*.3,h1,-.3],[0,1,0],'t');B.q(F,[0,h1,-.3],[L,h1,-.3],[L,RF-.1,-.3],[0,RF-.1,-.3],[0,0,-1],'f',.8);
  if(low)return;mt(MAT.PLAIN,SHD);B.panel(F,.1,L-.1,h0-.1,h0-.02,.012);mt(MAT.PLAIN,[150,142,130]);for(let i=1;i<n;i++){const s=L*i/n;B.panel(F,s-.012,s+.012,h0+.02,h1,x+.008);B.panel(F,s-.012,s+.012,Z0,h0,.008)}}
function walls(){const n=RING.length;for(let i=0;i<n;i++){const p=RING[i],q=RING[(i+1)%n],o=RING[(i+n-1)%n],r=RING[(i+2)%n],turn=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])),F=new Frame([P(...p),P(...q)],turn(o,p,q),turn(p,q,r)),L=F.L,ga=[0,.25,.5,.75,1].map(t=>ctx.raw(...P(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t))),gl=Math.min(...ga)-.4,base=Math.min(Z0+.45,Math.max(Z0-.1,Z0+.45)),hall=i>=7&&i<=9;
    F.R=B.rect(L,HP-gl,L>20?.9:.6);F.R.y0=gl;F.R.pts=F.p;B.sel(...P((p[0]+q[0])/2,(p[1]+q[1])/2),'hero');const nb=Math.max(1,Math.round(L/BAY)),w=L/nb,K=SIDE[i],b0=i===2?Z0-.1:hall?Z0+.45:Z0;
    for(let k=0;k<nb;k++){const kd=K[Math.min(k,K.length-1)];bay(F,k*w,(k+1)*w,K.length>1&&K.endsWith('b')&&k===nb-1?'b':K.length>1&&K.endsWith('b')&&K[0]!=='b'?'g':kd,b0,i*31+k*7)}
    // plinth down to the ground outside
    mt(MAT.CONCRETE,CONC2);B.bake=true;B.panel(F,hall?-.08*F.k0:0,hall?L+.08*F.k1:L,gl,b0,hall?.08:0);B.bake=false;if(hall)B.q(F,[-.08*F.k0,b0,.08],[L+.08*F.k1,b0,.08],[L,b0,-.3],[0,b0,-.3],[0,1,0],'t');
    fascia(F,nb);ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
  // flat roofs behind the fascias, and the gloom inside the car park
  const roof=(q,h)=>{B.sel(...P(...q[0]),'hero');mt(MAT.LEAD,[138,136,130]);B.bake=true;B.poly(q.map(p=>P(...p)),[],h,1,ctx.triF);B.bake=false};roof(RING,RF);
  B.sel(...P(-60,-5),'hero');mt(MAT.PLAIN,[30,30,30]);{const F=new Frame([P(-63.5,-27),P(-63.5,16.5)]);F.R=null;B.panel(F,0,F.L,Z0-.2,Z0+2.4);mt(MAT.ASPHALT,[62,62,64],1);B.poly([[-63.5,-27.3],[-57.4,-27.3],[-57.4,16.7],[-63.5,16.7]].map(p=>P(...p)),[],Z0+.02,1,ctx.triF);mt(MAT.CONCRETE,[84,82,78]);B.poly([[-63.5,-27.3],[-57.4,-27.3],[-57.4,16.7],[-63.5,16.7]].map(p=>P(...p)),[],Z0+2.1,-1,ctx.triF,{ao:.5})}
  // the mihrab swells out of the qibla wall
  B.sel(...P(15,0),'hero');mt(MAT.STUCCO,[200,211,212]);const r=1.8,g=ctx.raw(...P(17,0))-.3,pr=[[r,g],[r,39.1]];for(let i=1;i<=(low?3:6);i++){const t=i/(low?3:6)*PI/2;pr.push([r*cos(t),39.1+r*sin(t)])}const a0=Math.atan2(A[1],A[0])-PI/2;B.bake=true;B.lathe(...P(14.3,.45),pr,low?12:20,{a0,a1:a0+PI});B.bake=false}
const lath=(a,b,pr,n,o)=>B.lathe(...P(a,b),pr,n,o);
// balls and crescent: s = size, the sickle stands across the line to the park and opens up and to the north
function finial(a,b,h,s){mt(MAT.PLAIN,[150,122,92],12);let y=h-.05;for(const r of[.36,.29,.22]){const R=r*s,pr=[];for(let i=0;i<=(low?4:8);i++){const t=-PI/2+PI*i/(low?4:8);pr.push([R*cos(t)+.001,y+R+R*sin(t)])}lath(a,b,pr,low?6:12);y+=R*1.93}
  const e=[.15,.989],R=.6*s,cy=y+R*.97,cu=.0,n=low?10:22,ga=1.05;let pv=null;for(let i=0;i<=n;i++){const t=ga+.38+(2*PI-.76)*i/n,k=sin(PI*i/n),w=.015*s+.15*s*k,ro=R,ri=R-w*1.5,th=.02*s+.05*s*k,q=(r,z)=>{const x=r*cos(t),p=P(a+e[0]*(cu+x)+e[1]*z,b+e[1]*(cu+x)-e[0]*z);return[...p,cy+r*sin(t)]},row=[q(ro,0),q((ro+ri)/2,th),q(ri,0),q((ro+ri)/2,-th)];
    if(pv)for(let j=0;j<4;j++){const a=pv[j],b=pv[(j+1)%4],c=row[(j+1)%4],d=row[j],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...N)||1,m=row.reduce((s,p)=>s.map((x,i)=>x+p[i]/4),[0,0,0]),sg=(a[0]-m[0])*N[0]+(a[1]-m[1])*N[1]+(a[2]-m[2])*N[2]+(b[0]-m[0])*N[0]+(b[1]-m[1])*N[1]+(b[2]-m[2])*N[2]<0?-1:1;N=N.map(x=>x/l*sg);const id=[a,b,c,d].map(p=>B.v(p[0],p[1],p[2],...N,0,0,0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}pv=row}}
// the dome: twenty gores of gilded copper sheets in courses, the upper ones gone dark, with a standing seam on each gore line
const PROF=[[.985,0],[1,.06],[1,.23],[.988,.31],[.965,.385],[.925,.462],[.87,.54],[.80,.615],[.715,.687],[.61,.755],[.49,.818],[.355,.875],[.215,.925],[.09,.965],[.02,.985]];
const prof=t=>{const x=t*(PROF.length-1),i=Math.min(PROF.length-2,x|0),f=x-i,a=PROF[i],b=PROF[i+1];return[(a[0]+(b[0]-a[0])*f)*RD,HR+(a[1]+(b[1]-a[1])*f)/.985*(HA-HR)]};
function dome(){const N=20,sub=low?2:4,M=low?12:26;B.sel(...P(...DM),'hero');
  // drum
  mt(MAT.CONCRETE,CONC);B.bake=true;lath(...DM,[[DRUM,RF-.1],[DRUM,HR+.1]],low?40:60);B.bake=false;if(!low){mt(MAT.PLAIN,[160,148,128]);for(let i=0;i<24;i++){const t=(i+.5)/24*2*PI,p=[DM[0]+(DRUM+.012)*cos(t),DM[1]+(DRUM+.012)*sin(t)],F=new Frame([P(p[0]+.02*sin(t),p[1]-.02*cos(t)),P(p[0]-.02*sin(t),p[1]+.02*cos(t))]);F.R=null;B.panel(F,0,F.L,RF,HR)}}
  // dark soffit and lip
  mt(MAT.PLAIN,[70,54,42]);lath(...DM,[[DRUM-.05,HR+.12],[RD*.985,HR+.02]],low?40:60);mt(MAT.PLAIN,[196,130,74],12);lath(...DM,[[RD*.99,HR],[RD+.05,HR+.05],[RD+.05,HR+.2],[RD*.995,HR+.24]],low?40:80);
  // courses of equal height along the curve
  const L=[0];for(let i=1;i<=200;i++){const a=prof((i-1)/200),b=prof(i/200);L.push(L[i-1]+hyp(b[0]-a[0],b[1]-a[1]))}const at=s=>{let i=1;while(i<200&&L[i]<s)i++;return prof((i-1+(s-L[i-1])/(L[i]-L[i-1]))/200)};
  for(let j=0;j<M;j++){const p=at(L[200]*j/M),q=at(L[200]*(j+1)/M),t=(j+.5)/M,nr=q[1]-p[1],nh=p[0]-q[0],l=hyp(nr,nh);
    for(let g=0;g<N;g++)for(let k=0;k<sub;k++){const a0=(g+k/sub)/N*2*PI,a1=(g+(k+1)/sub)/N*2*PI,r=hash(g*4+k,j),r2=hash(j*3+1,g*5+k*2),dark=t>.37-(r-.5)*.22||t>.16&&r>.95,brown=!dark&&t>.2+r2*.14,v=.9+.16*r2;
      if(dark){const u=t>.5?1.25:1;mt(MAT.LEAD,[TARN[0]*v*u+(t>.85?14:0),TARN[1]*v*u+(t>.85?24:0),TARN[2]*v*u+(t>.85?22:0)])}else if(brown)mt(MAT.PLAIN,[188*v,122*v,68*v],12);else mt(MAT.PLAIN,[COP[0]*v,COP[1]*v*(.97+.06*r),COP[2]*v*(.94+.12*r)],12);
      const tl=(hash(g+k*7,j*2)-.5)*(low?0:.02),V=(a,[R,h],e)=>{const c=cos(a),s=sin(a),x=c*nr/l-s*e,y=s*nr/l+c*e,X=P(DM[0]+R*c,DM[1]+R*s);return B.v(X[0],X[1],h,A[0]*x+E[0]*y,A[1]*x+E[1]*y,nh/l+tl,a*R,h,1/2048,1/2048,1)};
      const I=[V(a0,p,tl),V(a1,p,tl),V(a1,q,tl),V(a0,q,tl)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}
  B.bake=true;{const c=B.M;B.sel(...P(...DM),'hero');const T=B.bakeTris;if(T){const n=20,Q=[0,.25,.45,.62,.8,1].map(prof),W=(a,[r,h])=>{const p=P(DM[0]+r*.99*cos(a),DM[1]+r*.99*sin(a));return[p[0],h,-p[1]]};for(let i=0;i<n;i++)for(let j=0;j<Q.length-1;j++){const a=i/n*2*PI,b=(i+1)/n*2*PI;T.push(...W(a,Q[j]),...W(b,Q[j]),...W(b,Q[j+1]),...W(a,Q[j]),...W(b,Q[j+1]),...W(a,Q[j+1]));B.bakeCol?.push(...COP,...COP)}}B.M=c}B.bake=false;
  // seams
  const ns=low?8:18;for(let g=0;g<N;g++){const a=g/N*2*PI,c=cos(a),s=sin(a);let pv=null;for(let i=0;i<=ns;i++){const t=i/ns,[R,h]=at(L[200]*t),w=.045,o=.06,q=[[0,w],[o,0],[0,-w]].map(([d,e])=>[...P(DM[0]+(R+d)*c-s*e,DM[1]+(R+d)*s+c*e),h+(t>.6?d:0)]);if(pv){t>.72?mt(MAT.LEAD,[120,104,86]):mt(MAT.PLAIN,[226,158,92],12);for(const k of[0,1]){const e=k?-1:1,x=c*.7-s*e*.7,y=s*.7+c*e*.7,I=[pv[k],pv[k+1],q[k+1],q[k]].map(p=>B.v(...p,A[0]*x+E[0]*y,A[1]*x+E[1]*y,t>.6?.5:.1,0,0,0,0,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}pv=q}}
  mt(MAT.LEAD,[116,112,104]);lath(...DM,[[.95,HA-.32],[.9,HA-.16],[.25,HA+.02],[0,HA+.04]],low?8:16);finial(...DM,HA,1.3)}
function minaret(){const hb=68.9,[a,b]=MN,n=low?16:32,HT=75.5,FB=68.7;B.sel(...P(a,b),'hero');mt(MAT.CONCRETE,[196,187,172]);B.bake=true;lath(a,b,[[RS,RF-.2],[RS,67.75]],n);lath(a,b,[[RS+.06,67.75],[RS+.14,68.1],[RS+.34,68.6],[RS+.66,69.15],[RG-.28,69.4]],n);B.bake=false;mt(MAT.PLAIN,[120,112,100]);lath(a,b,[[RS+.01,67.66],[RS+.07,67.75]],n);
  // gallery: twelve sides, a fin on every corner, arched openings over a pierced white rail
  const RI=RG*cos(PI/12)-.1,N=12;mt(MAT.CONCRETE,CONC2);B.poly(Array.from({length:N},(_,i)=>P(a+RG*cos(i/N*2*PI)*.985,b+RG*sin(i/N*2*PI)*.985)),[],69.4,-1,ctx.triF,{ao:.55});B.poly(Array.from({length:N},(_,i)=>P(a+RG*cos(i/N*2*PI)*.96,b+RG*sin(i/N*2*PI)*.96)),[],69.85,1,ctx.triF,{ao:.7});B.bake=true;B.poly(Array.from({length:N},(_,i)=>P(a+RG*cos(i/N*2*PI)*.985,b+RG*sin(i/N*2*PI)*.985)),[],HT-.12,1,ctx.triF);B.bake=false;B.poly(Array.from({length:N},(_,i)=>P(a+RG*cos(i/N*2*PI)*.95,b+RG*sin(i/N*2*PI)*.95)),[],HT-.5,-1,ctx.triF,{ao:.45});
  for(let i=0;i<N;i++){const t0=i/N*2*PI,t1=(i+1)/N*2*PI,p=P(a+RG*.97*cos(t0),b+RG*.97*sin(t0)),q=P(a+RG*.97*cos(t1),b+RG*.97*sin(t1)),F=new Frame([p,q],.27,.27),G=new Frame([q,p]);F.R=G.R=null;const L=F.L,c=L/2,w=L/2-.2,Q=arch(c,w,HT-1.45,HT-.55),y0=69.35,y1=69.95;mt(MAT.CONCRETE,CONC);B.bake=true;B.panel(F,0,L,y0,y1);B.panel(F,0,c-w,y1,HT);B.panel(F,c+w,L,y1,HT);for(let j=0;j<Q.length-1;j++){B.q(F,[...Q[j],0],[...Q[j+1],0],[Q[j+1][0],HT,0],[Q[j][0],HT,0],[0,0,1]);}B.bake=false;
    for(let j=0;j<Q.length-1;j++){const u=Q[j],v=Q[j+1],dx=v[0]-u[0],dy=v[1]-u[1],l=hyp(dx,dy);B.q(F,[...u,0],[...v,0],[...v,-.22],[...u,-.22],[dy/l,-dx/l,0],'s',.6);B.q(F,[...u,-.22],[...v,-.22],[v[0],HT,-.22],[u[0],HT,-.22],[0,0,-1],'f',.5)}
    for(const e of[-1,1]){const x=c+e*w;B.q(F,[x,y1,0],[x,Q[0][1],0],[x,Q[0][1],-.22],[x,y1,-.22],[-e,0,0],'s',.7);B.panel(G,e<0?L-(c-w):0,e<0?L:L-(c+w),y1,HT,.22-.44)}
    B.panel(G,0,L,y0,y1,-.2,[.6,.6,.6,.6]);
    mt(MAT.PLAIN,[232,232,230]);B.panel(F,c-w+.05,c+w-.05,y1,y1+1.1,-.06);B.q(F,[c-w+.05,y1,-.08],[c+w-.05,y1,-.08],[c+w-.05,y1+1.1,-.08],[c-w+.05,y1+1.1,-.08],[0,0,-1],'f',.7);if(!low){mt(MAT.PLAIN,[186,186,184]);for(let k=1;k<7;k++){const x=c-w+.05+(2*w-.1)*k/7;B.panel(F,x-.025,x+.025,y1+.08,y1+1.02,-.05)}for(const y of[.3,.55,.8])B.panel(F,c-w+.1,c+w-.1,y1+y-.02,y1+y+.02,-.045)}
    // fin
    const fx=cos(t0),fy=sin(t0),g=.13,f=new Frame([P(a+RG*fx*.9+fy*g,b+RG*fy*.9-fx*g),P(a+RG*fx*.9-fy*g,b+RG*fy*.9+fx*g)]);f.R=null;mt(MAT.CONCRETE,CONC);B.box(f,0,2*g,FB,HT+.22,-.1,RG*.1+.2,'flrtb')}
  // the lantern runs up through the gallery to its cap
  mt(MAT.CONCRETE,[196,187,172]);B.bake=true;lath(a,b,[[RL,69.8],[RL,80.55]],low?12:24);B.bake=false;mt(MAT.LEAD,[150,138,118]);lath(a,b,[[RL+.02,80.5],[RL+.08,80.52],[RL+.08,80.66],[RL*.97,80.92],[RL*.8,81.2],[RL*.5,81.42],[RL*.2,81.5],[0,81.52]],low?12:24);finial(a,b,81.45,.95)}
// the block of flats and offices along the south-west of the court, with its stair
function south(){const h1=42.75,g=34.3,wall=(R,i,h)=>{const p=R[i],q=R[(i+1)%R.length],F=new Frame([P(...p),P(...q)],1,1);B.sel(...P((p[0]+q[0])/2,(p[1]+q[1])/2),'hero');F.R=B.rect(F.L,h-g+.6,.8);F.R.y0=g-.6;F.R.pts=F.p;mt(MAT.CONCRETE,GREY);ctx.colliders.push(['w',...F.p[0],...F.p[1]]);return F};
  const rl=(F,a,z,y0,y1,sd,ar)=>{const c=(a+z)/2,w=(z-a)/2,Q=ar?arch(c,w,y1-.62,y1):[[a,y1],[z,y1]];if(ar)for(let i=0;i<Q.length-1;i++)B.q(F,[...Q[i],-.1],[...Q[i+1],-.1],[Q[i+1][0],y1+.01,-.1],[Q[i][0],y1+.01,-.1],[0,0,1],'f',.7);pane(F,[[a,y0],[z,y0],...[...Q].reverse()],-.22,sd);mt(MAT.PLAIN,BRZ);for(const t of low?[.5]:[.33,.67])B.box(F,a+(z-a)*t-.035,a+(z-a)*t+.035,y0,y1-(ar?.3:0),-.22,-.15,'flr');B.box(F,a,z,y0+.75,y0+.82,-.22,-.15,'ft')};
  // window bays: a sunk dark panel from sill to parapet on each floor; c = middle, measured along the long outer side
  const OUT=[[2.7,1],[7.7,2],[11.1,1],[13.9,1],[16.2,0],[19.2,1],[22.4,1],[25.2,0],[28.2,1]];
  for(let i=0;i<4;i++){const F=wall(FLAT,i,h1),L=F.L,long=L>20;let x=0;const W=long?OUT:[[L*.3,1],[L*.7,1]];
    B.bake=true;for(const[c,k]of W){const w=k===1?1.12:.6;B.panel(F,x,c-w,g-.6,h1-.02);x=c+w}B.panel(F,x,L,g-.6,h1-.02);B.bake=false;
    for(const[c,k]of W){const w=k===1?1.12:.6;for(const[b0,b1]of[[g-.6,38.7],[38.7,h1-.02]]){const hi=b1>40.5,y0=k===2?(hi?40.7:37.2):hi?39.85:36.1,y1=hi?41.65:38.1,t=hi?h1-.62:38.7;mt(MAT.CONCRETE,k===1?[106,102,95]:GREY);B.panel(F,c-w,c+w,b0,y0,-.1);if(k===1){B.panel(F,c-w,c-.86,y0,y1,-.1);B.panel(F,c+.86,c+w,y0,y1,-.1)}B.panel(F,c-w,c+w,y1,t,-.1);if(hi){mt(MAT.CONCRETE,GREY);B.panel(F,c-w,c+w,t,b1);B.q(F,[c-w,t,0],[c+w,t,0],[c+w,t,-.1],[c-w,t,-.1],[0,-1,0],'t',.5)}for(const e of[-1,1])B.q(F,[c+e*w,b0,0],[c+e*w,t,0],[c+e*w,t,-.1],[c+e*w,b0,-.1],[-e,0,0],'s',.6);rl(F,c-(k===1?.86:w),c+(k===1?.86:w),y0,y1,i*40+Math.round(c*9)+(hi?5:0),k===1)}}
    mt(MAT.LEAD,[150,148,140]);B.box(F,-.03,L+.03,h1-.05,h1+.03,-.35,.05,'ftlr');B.q(F,[0,h1,-.35],[L,h1,-.35],[L,h1-.8,-.35],[0,h1-.8,-.35],[0,0,-1],'f',.8);if(!low){mt(MAT.PLAIN,[150,142,130]);for(let y=g+.9;y<h1-.3;y+=.9){let x=0;for(const[c,k]of[...W,[L+9,1]]){const w=k===1?1.12:.6;B.panel(F,x,Math.min(L,c-w),y-.008,y+.008,.006);x=c+w}}}}
  B.sel(...P(-37,-35),'hero');mt(MAT.LEAD,[138,136,130]);B.bake=true;B.poly(FLAT.map(p=>P(...p)),[],42.1,1,ctx.triF);
  // red standing-seam roofs
  const red=(a0,a1,b0,b1,h0,h)=>{B.sel(...P(a0,b0),'hero');mt(MAT.PLAIN,[86,36,32]);B.bake=true;const i=1.15,C=[[a0,b0],[a1,b0],[a1,b1],[a0,b1]],T=[[a0+i,b0+i],[a1-i,b0+i],[a1-i,b1-i],[a0+i,b1-i]];for(let k=0;k<4;k++){const F=new Frame([P(...C[k]),P(...C[(k+1)%4])]);F.R=null;const L=F.L;B.q(F,[0,h0,0],[L,h0,0],[L-i,h,-i],[i,h,-i],[0,.6,.7]);B.bake=false;if(!low){mt(MAT.PLAIN,[66,28,25]);const n=Math.round(L/.62);for(let j=1;j<n;j++){const s=L*j/n,t=Math.min(1,s/i,(L-s)/i),e=i*t,y=h0+(h-h0)*t;B.q(F,[s-.03,h0,.045],[s+.03,h0,.045],[s+.03,y,-e+.045],[s-.03,y,-e+.045],[0,.6,.7])}mt(MAT.PLAIN,[86,36,32])}B.bake=true}B.poly(T.map(p=>P(...p)),[],h,1,ctx.triF);B.bake=false};
  red(-45.7,-39.5,-38.2,-32.6,42.1,44.5);red(-52,-16.6,18.4,25.6,RF,47.3);B.bake=false;
  // ventilators on the long roof, louvre on the small one
  for(const a of[-44,-34.3,-24.6]){B.sel(...P(a,22),'hero');mt(MAT.PLAIN,[96,38,33]);lath(a,22,[[.8,47.2],[.8,47.75],[1.05,47.8],[1.05,47.95],[.6,48.3],[0,48.4]],low?8:16)}
  for(let i=0;i<4;i++){const F=wall(STAIR,i,46.8);B.bake=true;B.panel(F,0,F.L,g-.6,46.8);B.bake=false}B.sel(...P(-55,-29),'hero');mt(MAT.LEAD,[138,136,130]);B.poly(STAIR.map(p=>P(...p)),[],46.8,1,ctx.triF)}
// the court: planters before the car park, and lamps on posts
function court(){const r=(a,b,h,R,c)=>{mt(MAT.PLAIN,c);lath(a,b,[[R*.72,h],[R,h+R*1.9],[R*.86,h+R*1.9],[R*.84,h+R*1.75],[0,h+R*1.75]],low?8:14);mt(MAT.GRASS,[58,84,40]);lath(a,b,[[R*.8,h+R*1.7],[R*1.25,h+R*2.5],[R*.8,h+R*3.3],[0,h+R*3.6]],low?5:8);ctx.colliders.push([...P(a,b),R])};
  for(let i=0;i<13;i++){const b=-25.9+i*3.57;B.sel(...P(-56,b),'hi');const z=ctx.raw(...P(-56.4,b));r(-56.45,b-.5,z,.28,[176,178,178]);r(-56.45,b+.45,z,.33,[176,178,178])}r(-54.9,-4.6,ctx.raw(...P(-54.9,-4.6)),.55,[226,226,222]);r(-54.9,6.1,ctx.raw(...P(-54.9,6.1)),.55,[226,226,222]);
  for(const[a,b]of[[-50,-20],[-50,10],[-32,-20],[-32,10]]){const[x,y]=P(a,b),z=ctx.raw(x,y);B.sel(x,y,'base');mt(MAT.PLAIN,[40,42,44]);B.lathe(x,y,[[.09,z],[.06,z+.4],[.05,z+3.2],[.1,z+3.25]],6);mt(MAT.PLAIN,[240,240,236]);B.emis=40;B.lathe(x,y,[[.08,z+3.22],[.2,z+3.34],[.25,z+3.5],[.2,z+3.66],[0,z+3.75]],10);B.emis=0;ctx.colliders.push([x,y,.12]);ctx.glow.push([x,y,z+3.5,1])}}
// the yard between the hall and the railings is a grass bank; it lies on the survey's own triangles
const YARD=[[-2952.6,2077.2],[-2867.4,2103.5],[-2865.2,2105.2],[-2864.4,2107.2],[-2864.5,2109.9],[-2865.9,2111.1],[-2886.8,2132.2],[-2903,2150],[-2914.6,2165.6],[-2915.8,2149],[-2922.6,2136.9],[-2897.8,2123.2],[-2912.8,2096.2],[-2938.4,2110.3],[-2945.3,2098.6]];
function yard(){const g=ctx.D.g,V=g.v,I=g.i,T=ctx.triF(YARD,[]),tr=[];const flat=[];for(const t of T)flat.push(...(Array.isArray(t)?t:[t]));for(let i=0;i<flat.length;i+=3){const q=[YARD[flat[i]],YARD[flat[i+1]],YARD[flat[i+2]]];if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])<0)q.reverse();tr.push(q)}
  const clip=(p,a,b)=>{const o=[],f=q=>(b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]);for(let i=0;i<p.length;i++){const u=p[i],v=p[(i+1)%p.length],s=f(u),t=f(v);if(s>=0)o.push(u);if(s>=0!==t>=0){const k=s/(s-t);o.push([u[0]+(v[0]-u[0])*k,u[1]+(v[1]-u[1])*k])}}return o};
  B.sel(-2895,2110,'ground');mt(MAT.GRASS,[78,98,46],1);for(let i=0;i<I.length;i+=3){let q=[0,1,2].map(k=>[V[I[i+k]*3]/100,V[I[i+k]*3+1]/100]);if(q.every(p=>p[0]<-2955||p[1]<2075||p[1]>2168||p[0]>-2862))continue;const area=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]);if(area<0)q.reverse();const H=q.map(a=>ctx.raw0(...a)),W=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]),at=a=>{const u=((q[1][0]-a[0])*(q[2][1]-a[1])-(q[1][1]-a[1])*(q[2][0]-a[0]))/W,v=((q[2][0]-a[0])*(q[0][1]-a[1])-(q[2][1]-a[1])*(q[0][0]-a[0]))/W;return H[0]*u+H[1]*v+H[2]*(1-u-v)+.045};if(Math.abs(W)<1e-6)continue;
    for(const t of tr){let p=q;for(let k=0;k<3&&p.length;k++)p=clip(p,t[k],t[(k+1)%3]);if(p.length<3)continue;const v=p.map(a=>B.v(a[0],a[1],at(a),0,0,1,a[0],a[1],0,0,1));for(let j=2;j<v.length;j++)B.tri(v[0],v[j-1],v[j])}}}
export function build(c){ctx=c;B=c.B;low=B.low;B.R=null;B.ao=1;walls();dome();minaret();south();court();yard();B.bake=false;mt(MAT.PLAIN,CONC)}
