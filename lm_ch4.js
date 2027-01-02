// Channel 4, 124 Horseferry Road (Richard Rogers Partnership, 1994): two office wings at right angles, joined at the corner by a hollow curved wall of hung glass between two steel
// stair drums; a stack of glazed meeting rooms to the left, and to the right its twin with the red duct, the outside lifts and the flues; in front, on the stepped forecourt, the big "4".
// Everything about the entrance and the "4" measured from photographs whose cameras were solved together (corners agree to a few centimetres); the far sides of the wings follow the survey outline.
// Entrance frame: p runs in along the axis of symmetry, q to its left (north). Heights above sea level.
import{MAT,Frame}from'./builder.js?v=2d380640';
import{glass}from'./facade.js?v=2d380640';
import{set,lit,bare,flat,run,clear,inPoly,bx}from'./lm_parklane_kit.js?v=2d380640';
export const AT=[-698,-1541];
const KEY='ch4',IDS=new Set([23554,23555]);
const STL=[74,78,82],PAN=[112,117,120],LGT=[146,151,153],RED=[98,46,35],DRK=[52,55,58],GFR=[74,80,84],CONC=[150,149,143],PAV=[196,195,188],BLK=[34,34,36],SS=[196,198,198],FOUR=[66,70,74],FACE=[138,143,147],ROOF=[138,140,140];
const O=[-716.1,-1532.45],a=[.924,-.383],n=[.383,.924],X=(p,q)=>[O[0]+a[0]*p+n[0]*q,O[1]+a[1]*p+n[1]*q];
const K=[.924,.3825],S=[.3825,-.924],mv=(p,d,t)=>[p[0]+d[0]*t,p[1]+d[1]*t];      // along Chadwick Street going east, along Horseferry Road going south
const FL=[7.05,10.35,13.75,17.1,20.55];                                          // floor levels of the entrance and above
let B,low,ctx;
const m=(c,t=MAT.PLAIN)=>set(B,t,c);
// square bar between two points in space; w thick, its faces along the axis and across it
function bar(A,Z,w,w2=w,up=[a[0],a[1],0]){const d=[Z[0]-A[0],Z[1]-A[1],Z[2]-A[2]],l=Math.hypot(...d);if(l<.01)return;const e=d.map(v=>v/l);let k=Math.abs(e[0]*up[0]+e[1]*up[1]+e[2]*up[2])>.9?[n[0],n[1],0]:up;
  const c=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],nn=v=>{const g=Math.hypot(...v);return v.map(t=>t/g)},s=nn(c(e,k)),t=nn(c(s,e)),P=(T,i,j)=>[T[0]+s[0]*i*w/2+t[0]*j*w2/2,T[1]+s[1]*i*w/2+t[1]*j*w2/2,T[2]+s[2]*i*w/2+t[2]*j*w2/2];
  for(const[i,j,i2,j2,N]of[[-1,1,1,1,t],[1,1,1,-1,s],[1,-1,-1,-1,t.map(v=>-v)],[-1,-1,-1,1,s.map(v=>-v)]]){const q=[P(A,i,j),P(A,i2,j2),P(Z,i2,j2),P(Z,i,j)].map((p,h)=>B.v(p[0],p[1],p[2],N[0],N[1],N[2],h===1||h===2?w:0,h>1?l:0,1/2048,1/2048,1));B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}
const V=(p,q,h)=>[...X(p,q),h];
// one piece of the "4": ring of corners [q,h] in the plane p, carried back by dep as an open steel cage
const MAINW=.2;
function cage(p,ring,dep,o={}){const N=ring.length,bk=p+dep;for(let i=0;i<N;i++){const A=ring[i],Z=ring[(i+1)%N],l=Math.hypot(Z[0]-A[0],Z[1]-A[1]);m(o.c||FACE);bar(V(p,...A),V(p,...Z),MAINW);m(FOUR);bar(V(bk,...A),V(bk,...Z),MAINW);bar(V(p,...A),V(bk,...A),MAINW*.85);
    // lacing between front and back along each side
    const k=Math.max(1,Math.round(l/dep/(low?1.6:1.15))),L=t=>[A[0]+(Z[0]-A[0])*t,A[1]+(Z[1]-A[1])*t];if(l>.9)for(let j=0;j<k;j++){const f=j%2?bk:p,g=j%2?p:bk;bar(V(f,...L(j/k)),V(g,...L((j+1)/k)),.11);if(j&&!low&&k>3)bar(V(p,...L(j/k)),V(bk,...L(j/k)),.09)}}
  m(FOUR)}
function four(){const at=X(-9,0);B.sel(...at,'hero');const R=(q0,q1,h0,h1)=>[[q0,h0],[q1,h0],[q1,h1],[q0,h1]];
  cage(-13.83,R(-.37,.7,6.48,9.42),1.75);                                        // foot of the stem
  cage(-12.5,R(-.36,4.0,9.8,10.86),1.65);                                        // cross bar
  cage(-11.1,R(4.17,5.52,6.7,8.08),1.65);                                        // small piece low on the left
  cage(-11.08,[[.9,13.38],[.9,15.4],[3.92,11.5],[2.5,11.5]],1.6);                 // slope
  cage(-9.62,[[-.34,11.6],[-.37,17.7],[.9,15.98],[.9,11.6]],1.6);                 // upper stem, left
  cage(-8.05,[[-.45,16.5],[-.45,18.72],[-.73,19.1],[-1.86,18.24]],1.45);               // the tip
  cage(-6.78,[[-1.75,8.24],[-1.75,18.68],[-.45,16.7],[-.39,8.3]],1.6);            // tall stem
  cage(-8.2,R(-3.12,-.52,6.66,7.9),1.55);                                        // foot
  cage(-5.0,R(-4.1,-1.9,10.98,12.35),1.5);                                       // end of the cross bar
  // ties between neighbouring pieces
  for(const[u,v]of[[V(-9.9,.2,9.8),V(-9.5,.2,11.6)],[V(-10.9,2.2,10.86),V(-10.4,2.6,11.5)],[V(-12.2,.2,9.42),V(-12.0,.2,9.8)],[V(-9.5,.9,14.6),V(-9.3,.9,14.6)],[V(-9.5,.9,12.9),V(-9.3,.9,13.5)],[V(-8.1,-.37,17.4),V(-7.9,-.45,17.4)],[V(-6.9,-1.2,17.6),V(-6.7,-1.2,17.8)],[V(-8.1,-.3,12.6),V(-6.7,-.45,12.6)],[V(-5.3,-1.75,12.2),V(-4.9,-1.9,12.2)],[V(-5.3,-1.75,11.1),V(-4.9,-1.9,11.1)],[V(-6.2,-1,7.9),V(-6.2,-1,8.3)],[V(-5.6,-1.6,7.9),V(-5.6,-1.6,8.3)],[V(-12.1,.5,7.4),V(-11.1,4.17,7.4)]])bar(u,v,.2);
  // legs on their steel sleds, each in a bed of black gravel
  const legs=(p0,p1,q0,q1,z,t,br)=>{m(LGT);const C=[[p0,q0],[p0,q1],[p1,q1],[p1,q0]];C.forEach(([p,q],i)=>{const[P,Q]=C[(i+1)%4];bar(V(p,q,z+.1),V(p,q,t),.2);if(br){bar(V(p,q,z+.35),V(P,Q,t-.15),.11);bar(V(p,q,z+(t-z)*.55),V(P,Q,z+(t-z)*.55),.11)}});for(const q of[q0,q1])bar(V(p0-1,q,z+.02),V(p1+1,q,z+.02),.3,.22);m(BLK);const g=[X(p0-1.1,q1+.5),X(p0-1.1,q0-.5),X(p1+1.1,q0-.5),X(p1+1.1,q1+.5)],F=g.map(([x,y],i)=>B.v(x,y,RZ(i<2?p0-1.1:p1+1.1)+.13,0,0,1,x,y,1/2048,1/2048,1));B.tri(F[0],F[1],F[2]);B.tri(F[0],F[2],F[3])};
  legs(-13.5,-12.3,-.2,.5,5.25,6.48,1);legs(-7.3,-5.6,-1.65,-.5,6.1,low?6.7:8.3);
  for(const[p,q]of[[-13,0],[-6.5,-1],[-7.5,-2.4]])ctx.colliders.push([...X(p,q),1.1])}
// ---------------------------------------------------------------- the stepped forecourt
const RZ=p=>Math.max(4.78,7.2+.16*p),RIM=[[-732.5,-1540.4],[-733.1,-1537.6],[-733.2,-1534.6],[-732.9,-1531.8],[-732.2,-1529.2],[-731.2,-1526.7],[-729.8,-1524.3],[-728.4,-1522.6],[-726.9,-1521],[-724.9,-1519.4],[-722.7,-1518]];
function court(){B.sel(...X(-9,0),'base');const inv=([x,y])=>[(x-O[0])*a[0]+(y-O[1])*a[1],(x-O[0])*n[0]+(y-O[1])*n[1]],pq=RIM.map(inv),W=[...RIM],top=p=>RZ(inv(p)[0]);
  // slope: strips from the rim to the glass wall, side by side
  m(PAV,MAT.YORK);const nq=low?10:20,np=low?5:9,q0=-8.6,q1=9.6,edge=q=>{let b=-15;for(let i=0;i<pq.length-1;i++){const[A,Z]=[pq[i],pq[i+1]];if((A[1]-q)*(Z[1]-q)<=0)b=A[0]+(Z[0]-A[0])*(q-A[1])/(Z[1]-A[1]||1)}return b},G=[];
  for(let i=0;i<=nq;i++){const q=q0+(q1-q0)*i/nq,e=edge(q);G.push([]);for(let j=0;j<=np;j++){const p=e+(6-e)*j/np,w=X(p,q);G[i].push(B.v(w[0],w[1],RZ(p),-.158*a[0],-.158*a[1],.987,w[0],w[1],1/2048,1/2048,1))}}
  for(let i=0;i<nq;i++)for(let j=0;j<np;j++){B.tri(G[i][j],G[i][j+1],G[i+1][j+1]);B.tri(G[i][j],G[i+1][j+1],G[i+1][j])}
  // rim: a dark granite kerb
  m([120,120,118],MAT.GRANITE);for(let i=0;i<W.length-1;i++){const F=bare([W[i+1],W[i]]),z0=Math.min(ctx.GH(...W[i]),ctx.GH(...W[i+1]))-.15,t0=top(W[i+1]),t1=top(W[i]);B.q(F,[0,z0,0],[F.L,z0,0],[F.L,t1,0],[0,t0,0],[0,0,1]);B.q(F,[0,t0+.012,0],[F.L,t1+.012,0],[F.L,t1+.012,-.35],[0,t0+.012,-.35],[0,1,0],'t')}
  // the long shallow slope is crossed by low dark ribs
  B.sel(...X(-9,0),'hero');for(let k=0;k<9;k++){const p=-14+k*1.23,half=6.9-.43*k,h=RZ(p),F=bare([X(p,half),X(p,-half)]);m(BLK);B.box(F,0,F.L,h-.05,h+.075,-.13,0,low?'ft':'flrt')}
  // stainless rails on splayed posts up both sides
  for(const s of[1,-1]){const P=k=>[-14.4+k*2.05,s*(7.5-k*.78)];const L={};for(let k=0;k<6;k++){const[p,q]=P(k),z=RZ(p)+.05;m(SS);bar(V(p,q,z),V(p+.12,q,z+1.0),.06,.1);for(const d of low?[0]:[0,.14,.28]){const t=V(p+.15,q+s*d,z+1.05-d*.35);if(L[d])bar(L[d],t,.05);L[d]=t}m([150,150,148]);const g=X(p-.3,q-s*.5);if(!low)B.lathe(g[0],g[1],[[.11,z],[.11,z+.28],[0,z+.29]],8)}
    // the low concrete wall beside the ramp, under the tower
    if(s<0)continue;const A=X(-3.6,s*5.6),Z=X(s>0?-9.6:-11.2,s*(s>0?9.9:10.3)),c=s>0?[A,Z]:[Z,A],F=bare(c);m(CONC,MAT.CONCRETE);B.sel(...A,'base');B.box(F,0,F.L,4.2,6.62,-.28,0,'flrt');B.sel(...A,'hero');m(SS);const e=low?2:5;for(let i=0;i<=e;i++){const g=F.at(.1+(F.L-.2)*i/e,-.14);bar([g[0],g[1],6.6],[g[0],g[1],7.6],.05)}const g=F.at(.1,-.14),h=F.at(F.L-.1,-.14);bar([g[0],g[1],7.62],[h[0],h[1],7.62],.06);ctx.colliders.push(['w',...c[0],...c[1]])}
  m(BLK);
}
// ---------------------------------------------------------------- stair drums
function drum(q){const[x,y]=X(0,q),r=1.2,sg=low?12:22;B.sel(x,y,'hero');m(PAN);const pr=[[r,4.3]];for(const[z0,z1]of[[9.67,10.46],[13.3,14.07],[16.65,17.48],[20.13,20.8]]){pr.push([r,z0-.06],[r+.03,z0-.05],[r+.03,z0],[r-.06,z0]);B.lathe(x,y,pr.splice(0),sg,{ur:r});m(DRK);B.lathe(x,y,[[r-.06,z0],[r-.06,z1]],sg,{ur:r});m(PAN);pr.push([r-.06,z1],[r+.03,z1],[r+.03,z1+.05],[r,z1+.06])}
  pr.push([r,23.2],[r+.05,23.22],[r+.05,23.34],[r-.1,23.42],[0,23.5]);B.lathe(x,y,pr,sg,{ur:r});
  // joints of the steel panels
  if(!low){m(STL);for(const z of[8.2,11.6,12.5,15.0,15.9,18.3,19.2,21.7,22.5])B.lathe(x,y,[[r+.004,z],[r+.012,z+.01],[r+.012,z+.035],[r+.004,z+.045]],sg,{ur:r})}ctx.colliders.push([x,y,r+.1])}
// ---------------------------------------------------------------- stack of glazed boxes: front from A to Z (walking with the stack on the left), back dep
function stack(A,Z,dep,o){const F=lit(B,[A,Z],4.3,24,.7),L=F.L;B.sel(...F.at(L/2,-1).slice(0,2),'hero');const inw=F.at(0,-1),I=[inw[0]-A[0],inw[1]-A[1]],lv=o.lv;
  const sides=[bare([mv(A,I,dep),A]),bare([Z,mv(Z,I,dep)])];
  for(const[z0,z1]of lv){glass(B,F,.24,L-.24,z0+.02,z1-.02,-.12,4,Math.round(z0*7+o.sd)&255,GFR);
    m(LGT);if(!low)B.box(F,.24,L-.24,z0+.9,z0+.95,-.11,-.05,'ft');                     // rail across the pane
    m(STL);for(const[u,v]of[[0,.24],[L-.24,L]])B.box(F,u,v,z0,z1,-.3,0,'flr');
    B.bake=true;B.panel(F,0,.02,z0,z1);B.bake=false}
  // belts between: two flanges and a web
  m(STL);B.bake=true;for(const[z0,z1]of o.belts){B.panel(F,0,L,z0,z1,-.05);B.bake=false;for(const z of[z0,z1-.13])B.box(F,-.06,L+.06,z,z+.13,-.3,.08,low?'ftb':'flrtb');for(const u of[.3,L-.3])if(!low)B.box(F,u-.03,u+.03,z0+.13,z1-.13,-.05,.06,'flr');B.bake=true}B.bake=false;
  // flanks: grey panels with a strip of glass at the front
  for(const[i,E]of sides.entries()){const g=i?[.1,1.5]:[E.L-1.5,E.L-.1],w=i?[1.5,E.L]:[0,E.L-1.5];for(const[z0,z1]of lv)glass(B,E,...g,z0,z1,-.05,4,Math.round(z0*5+i*90+o.sd)&255,GFR);
    for(const[z0,z1]of o.belts){m(STL);B.box(E,0,E.L,z0,z1,-.1,.03,low?'f':'ftb')}for(const[z0,z1]of lv){m(PAN);B.panel(E,...w,z0,z1);if(!low){m(STL);for(let u=w[0]+1.2;u<w[1]-.3;u+=1.2)B.box(E,u-.02,u+.02,z0,z1,0,.015,'f');B.box(E,w[0],w[1],(z0+z1)/2-.02,(z0+z1)/2+.02,0,.015,'f')}}
    if(o.struts)strut(E,i?1.1:E.L-1.1,o)}
  const P=[mv(A,I,dep),A,Z,mv(Z,I,dep)],t=lv.at(-1)[1]+.14;m(STL);if(o.soffit)flat(ctx,P,lv[0][0]-.55,-1);
  m(LGT);const R=[mv(mv(A,I,.5),S0(A,Z),.35),mv(mv(Z,I,.5),S0(Z,A),.35),mv(Z,I,dep),mv(A,I,dep)];run(ctx,R,[[0,t-.02],[0,t+.62],[-.12,t+.7]],{});flat(ctx,R,t+.62,1);
  // walkway rail on the roof
  if(!low){m(DRK);for(let i=0;i<4;i++){const u=R[i],v=R[(i+1)%4];bar([...u,t+1],[...v,t+1],.05);}}return F}
const S0=(A,Z)=>{const l=Math.hypot(Z[0]-A[0],Z[1]-A[1]);return[(Z[0]-A[0])/l,(Z[1]-A[1])/l]};
// the red outriggers beside the meeting rooms: spindle-shaped members pinned together in front of each floor
function strut(E,u,o){const y=[...o.belts.map(b=>(b[0]+b[1])/2)].sort((p,q)=>p-q);y.push(o.lv.at(-1)[1]-.05);const P=(s,h,d)=>{const q=E.at(s,d);return[q[0],q[1],h]},N=[E.at(0,1)[0]-E.at(0,0)[0],E.at(0,1)[1]-E.at(0,0)[1],0];m(RED);
  const sp=(h0,h1)=>{const k=h0+(h1-h0)*.62;for(const[p,q,w0,w1]of[[h0,k,.14,.34],[k,h1,.34,.14]]){const c=(h,w)=>[[u-.1,w],[u+.1,w],[u+.1,-w],[u-.1,-w]].map(([s,d])=>P(s,h,.6+d/2)),lo=c(p,w0),hi=c(q,w1),nr=[[N[0],N[1]],[E.tx??0,E.ty??0],[-N[0],-N[1]],[0,0]];for(let i=0;i<4;i++){const A=lo[i],Bb=lo[(i+1)%4],C=hi[(i+1)%4],D=hi[i],x=[Bb[0]-A[0],Bb[1]-A[1]],l=Math.hypot(...x)||1,no=[x[1]/l,-x[0]/l],mid=E.at(u,.6),sg=(A[0]+Bb[0])/2-mid[0],sh=(A[1]+Bb[1])/2-mid[1],f=no[0]*sg+no[1]*sh<0?-1:1,q4=[A,Bb,C,D].map(v=>B.v(v[0],v[1],v[2],no[0]*f,no[1]*f,0,0,v[2],1/2048,1/2048,1));B.tri(q4[0],q4[1],q4[2]);B.tri(q4[0],q4[2],q4[3])}}};
  sp(6.4,y[0]);for(let i=0;i<y.length-1;i++)sp(y[i],y[i+1]);
  for(const h of y){m(RED);bar(P(u,h,0),P(u,h+.12,.62),.14,.26,[0,0,1]);if(!low){m(LGT);bar(P(u-.14,h+.12,.6),P(u+.14,h+.12,.6),.16)}}}
// ---------------------------------------------------------------- the hung glass wall
const ARC=(r,pc,k)=>Array.from({length:k+1},(_,i)=>{const t=Math.PI*i/k;return X(pc+Math.sin(t)*r,Math.cos(t)*r)});
function curtain(){const k=low?8:14,r=4.85,pts=[X(.9,r),...ARC(r,1.35,k),X(.9,-r)],F=bare(pts),J=F.s||null;B.sel(...X(4,0),'hero');const Y=[...FL,23.75],seg=[];let s=0;for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push([s,s+l]);s+=l}
  for(let i=1;i<seg.length-1;i++)for(let j=0;j<Y.length-1;j++){const E=bare([pts[i],pts[i+1]]),door=j===0&&Math.abs(i-(seg.length-1)/2)<1.1;const h=(Y[j]+Y[j+1])/2;
      if(low||door)glass(B,E,0,E.L,Y[j],Y[j+1],0,4,(i*13+j*41)&255,GFR);else{glass(B,E,0,E.L,Y[j],h,0,4,(i*13+j*41)&255,GFR);glass(B,E,0,E.L,h,Y[j+1],0,4,(i*13+j*41+7)&255,GFR)}
      // floor edges and their rails showing through
      m(j?LGT:STL);if(j<5&&j)B.box(E,0,E.L,Y[j]-.1,Y[j]+.06,0,.035,'ftb');if(!low&&j<5&&j){m(SS);B.box(E,0,E.L,Y[j]+.98,Y[j]+1.02,0,.03,'ft')}}
  // ring beam of red tube with its hangers
  m(RED);const R=ARC(r-.25,1.35,low?8:16);for(let i=0;i<R.length-1;i++)bar([...R[i],24],[...R[i+1],24],.2,.2,[0,0,1]);for(const e of[1,-1])bar([...X(1.35,e*(r-.25)),24],[...X(-.3,e*(r-.05)),23.6],.18);
  if(!low){m(LGT);for(let i=1;i<R.length-1;i++){bar([...R[i],24],[R[i][0],R[i][1],23.3],.09)}
    // steel legs holding the ring, seen over the roof
    m(STL);for(const t of[.28,.5,.72]){const u=Math.PI*t,g=X(1.35+Math.sin(u)*(r+.1),Math.cos(u)*(r+.1)),h=X(1.35+Math.sin(u)*(r+4.6),Math.cos(u)*(r+4.6));bar([...g,23.8],[...h,20.9],.2);bar([...g,20.9],[...h,20.9],.14)}
    // tension cables in front of the glass
    m(DRK);for(const t of[.2,.35,.5,.65,.8]){const u=Math.PI*t,w=[1.35+Math.sin(u)*(r-.7),Math.cos(u)*(r-.7)],o=[1.35+Math.sin(u)*(r-.05),Math.cos(u)*(r-.05)];bar(V(...o,7.3),V(...w,15.3),.025);bar(V(...w,15.3),V(...o,23.6),.025);for(const h of[11.5,15.3,19])bar(V(...o,h),V(...w.map((v,i)=>v+(o[i]-v)*Math.abs(h-15.3)/8),h),.03)}}
  // sloping glass roof from the ring down to the floor behind, on steel ribs
  {const N=low?6:12,I=ARC(r+.02,1.35,N),J=ARC(r+4.7,1.35,N);for(let i=0;i<N;i++){const q=[[...I[i],23.6],[...I[i+1],23.6],[...J[i+1],20.6],[...J[i],20.6]],u=Math.PI*(i+.5)/N,nx=(a[0]*Math.sin(u)+n[0]*Math.cos(u))*.54,ny=(a[1]*Math.sin(u)+n[1]*Math.cos(u))*.54;m([104,128,132]);const w=q.map(([x,y,h])=>B.v(x,y,h,nx,ny,.84,x,y,1/2048,1/2048,1));B.tri(w[0],w[1],w[2]);B.tri(w[0],w[2],w[3]);if(!low){m(STL);bar(q[0].map((v,k)=>v+(k===2?.05:0)),q[3].map((v,k)=>v+(k===2?.05:0)),.07);const M=[q[0],q[3],q[1],q[2]];bar(M[0].map((v,k)=>(v+M[1][k])/2+(k===2?.05:0)),M[2].map((v,k)=>(v+M[3][k])/2+(k===2?.05:0)),.05)}}
    // its open ends, closed in glass-grey
    m([88,104,108]);for(const i of[0,N]){const A=I[i],Z=J[i],F=i?bare([Z,A]):bare([A,Z]);const g=i?[[0,20.1],[F.L,20.1],[F.L,23.6],[0,20.6]]:[[0,20.1],[F.L,20.1],[F.L,20.6],[0,23.6]];B.q(F,...g.map(([s,h])=>[s,h,0]),[0,0,1]);B.q(F,...g.map(([s,h])=>[s,h,0]).reverse(),[0,0,-1])}}
  // entrance: a glass canopy on struts over the doors
  m(STL);const c=[X(-.6,2),X(-.6,-2),X(6,-2),X(6,2)];B.sel(...X(1,0),'hero');{const h=9.55;for(const q of[-2,-1,0,1,2])bar(V(-.9,q,h-.25),V(5.9,q,h+.25),.09);for(const p of[-.8,1.4,3.6])bar(V(p,-2.1,h-.2+(p+.9)*.07),V(p,2.1,h-.2+(p+.9)*.07),.08);m([150,176,172]);const q=[[-1,-2.2],[-1,2.2],[5.9,2.2],[5.9,-2.2]];for(const s of[1,-1]){const w=q.map(([p,y])=>{const t=X(p,y);return B.v(t[0],t[1],h-.14+(p+.9)*.074+s*.01,0,0,s,t[0],t[1],1/2048,1/2048,1)});B.tri(w[0],w[1],w[2]);B.tri(w[0],w[2],w[3])}}
  for(let i=0;i<pts.length-1;i++)ctx.colliders.push(['w',...pts[i],...pts[i+1]])}
// ---------------------------------------------------------------- office wings
// a street wall in bays: steel uprights, panes with a dark transom, grey floor bands
function office(A,Z,o={}){const F=lit(B,[A,Z],4.2,o.top??21.2,.9),L=F.L,nb=Math.max(1,Math.round(L/(o.b||3.3))),w=L/nb,top=o.top??20.05;B.sel(...F.at(L/2,-1).slice(0,2),'hero');const Y=[...FL.slice(0,4),top];m(STL);B.bake=true;B.panel(F,0,L,4.2,Y[0]-.35);for(let j=0;j<5;j++)B.panel(F,0,L,Y[j]-.35,Math.min(Y[j]+.28,(o.top??21.2)));B.bake=false;for(let j=0;j<5;j++)B.box(F,0,L,Y[j]-.35,Y[j]+.28,-.24,-.004,'tb');
  for(let j=0;j<4;j++){const y0=Y[j]+.28,y1=Y[j+1]-.35;for(let i=0;i<nb;i++){const s=i*w,N=low?1:2;for(let k=0;k<N;k++)glass(B,F,s+.08+(w-.16)*k/N,s+.08+(w-.16)*(k+1)/N,y0,y1,-.18,4,(i*29+j*53+k*11+(o.sd||0))&255,GFR);
      if(!low){m(DRK);B.box(F,s+.08,s+w-.08,y0+.95,y0+1.06,-.18,-.06,'ftb');B.box(F,s+.08,s+w-.08,y1-.62,y1-.52,-.18,-.06,'ftb')}}
    m(PAN);B.box(F,0,L,Y[j]-.1,Y[j]+.1,0,.14,low?'f':'ftb')}
  m(PAN);B.box(F,0,L,top-.1,top+.28,0,.2,'ftb');for(let i=0;i<=nb;i++){const s=Math.min(L-.08,Math.max(.08,i*w));m(STL);B.box(F,s-.09,s+.09,4.2,top-.1,-.18,.1,'flr')}
  // dark glazed openings in the base
  if(!o.blank)for(let i=0;i<nb;i++){const s=i*w;if(w>2)glass(B,F,s+.3,s+w-.3,4.75,6.45,.03,4,(i*31+(o.sd||0))&255,DRK)}ctx.colliders.push(['w',...A,...Z])}
const T1A=[-719.9,-1521.6],T1B=[-718.1,-1525.7],T2L=[-719.47,-1537.08],T2R=[-722.89,-1538.35],DS=S0(T2L,T2R),C0=[-724.1,-1539.25],CE=mv(C0,S,7.7);
const BODY=[[-713.2,-1516.4],mv(T1A,K,7.2),mv(T1B,K,5.2),X(.6,6.6),X(.9,4.85),...ARC(4.85,1.35,8).slice(1,-1),X(.9,-4.85),X(.6,-6.6),mv(T2L,S,5.2),mv(CE,K,2.2),mv(CE,S,.9),[-726.63,-1551.0],[-714.2,-1586.76],[-708.21,-1588.23],[-700.73,-1587.71],[-702.12,-1582.58],[-696.54,-1580.66],[-700.37,-1561.75],[-695.71,-1558.82],[-691.94,-1555.61],[-688.86,-1551.69],[-686.33,-1546.84],[-684.56,-1540.83],[-684.1,-1534.9],[-684.65,-1529.83],[-653.92,-1516.65],[-650.89,-1507.81],[-654.06,-1506],[-658.41,-1503.91]];
function wings(){const P=BODY,N=P.length,near=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<.01;const from=P.findIndex(p=>near(p,[-726.63,-1551]));
  for(let i=from;i<N;i++){const A=P[i],Z=P[(i+1)%N],l=Math.hypot(Z[0]-A[0],Z[1]-A[1]);office(A,Z,{sd:i*17,b:l<12?l/Math.max(1,Math.round(l/3.2)):3.3,blank:l<5})}
  office(P[0],P[1],{sd:5,b:2.4,blank:true});office(P[from-1],P[from],{sd:9,b:2.5,blank:true});
  for(const[i,j]of[[1,2],[2,3],[from-4,from-3]]){const F=bare([P[i],P[j]]);B.sel(...P[i],'hero');m(DRK);B.panel(F,0,F.L,4.3,20.6);ctx.colliders.push(['w',...P[i],...P[j]])}
  B.sel(...X(14,0),'hero');m(ROOF,MAT.LEAD);B.bake=false;flat(ctx,P,20.15,1);
  // parapet lip, plant rooms and masts
  for(const[c,d,l,w,h]of[[[-703,-1521],[.96,.28],30,6,2.9],[[-716.5,-1556],S,24,7,2.9]]){const e=[d[1],-d[0]],k=[mv(c,e,-w/2),mv(c,e,w/2),mv(mv(c,d,l),e,w/2),mv(mv(c,d,l),e,-w/2)],q=(k[1][0]-k[0][0])*(k[2][1]-k[1][1])-(k[1][1]-k[0][1])*(k[2][0]-k[1][0])>0?k:k.reverse(),z=20.1;m(PAN);run(ctx,q,[[0,z],[0,z+h],[.1,z+h],[.1,z+h+.15],[-.2,z+h+.2]]);flat(ctx,q,z+h+.15,1);if(!low){m(STL);for(const[i,A]of q.entries()){const F=bare([A,q[(i+1)%4]]);for(let u=1;u<F.L-.4;u+=1)B.box(F,u-.02,u+.02,z,z+h,0,.05,'flr')}}}
  m(LGT);for(const[x,y,h]of[[-711.07,-1551.33,31],[-710.95,-1554.51,29.5],[-700.11,-1529.21,26],[-691.4,-1526.71,26]]){B.lathe(x,y,[[.09,20.5],[.07,h-1.5],[.03,h],[0,h]],6);if(!low)for(const z of[h-1.2,h-2.2])bar([x-.5,y,z],[x+.5,y,z],.05)}}
// ---------------------------------------------------------------- right-hand tower: duct, lifts, plant and flues
function service(){const W=bare([C0,CE]),D=bare([mv(T2R,DS,.28),C0]);B.sel(...C0,'hero');const pq=(s,d)=>W.at(s,d).slice(0,2);      // W: the lift face, looking on Horseferry Road; D: the duct, beside the tower
  const c=[mv(mv(C0,S,2),K,1.5),mv(CE,K,1.5),mv(CE,K,6.2),mv(mv(C0,S,2),K,6.2)];m(STL);run(ctx,c,[[0,4.3],[0,25.4],[.08,25.4],[.08,25.7]]);flat(ctx,c,25.7,1);for(let i=0;i<4;i++)ctx.colliders.push(['w',...c[i],...c[(i+1)%4]]);
  const H=lit(B,[c[0],c[1]],4.3,25.4,.7);m(PAN);B.bake=true;B.panel(H,0,H.L,4.3,25.4,.02);B.bake=false;if(!low){m(STL);for(let h=7.5;h<25;h+=1.15)B.box(H,0,H.L,h,h+.035,.02,.035,'f')}
  // red duct: folded plates between two channels, a double band at each floor
  const w=D.L;m(CONC,MAT.CONCRETE);B.box(D,0,w,4.3,6.7,-1.7,.05,'flrt');m(RED);B.box(D,.08,w-.05,6.7,26.2,-1.5,-.02,'flrt');for(let i=0;i<(low?9:20);i++){const h=7.35+i*(low?2.05:.965);B.box(D,.06,w-.03,h,h+.07,-.02,.1,low?'f':'ftb')}for(const s of[.06,w-.05])B.box(D,s-.06,s+.06,6.7,26.3,-.1,.15,'flr');
  // lift guides: red tubes carried clear on brackets, steel rails and ladders between
  const tube=(s,d,r,h0,h1,c)=>{const q=W.at(s,d);m(c);B.lathe(q[0],q[1],[[r,h0],[r,h1],[0,h1+.05]],low?6:8)};
  for(const s of[.35,2.65,4.75,6.9]){tube(s,0,.11,5.9,25,RED);m(RED);for(let h=7.6;h<24.8;h+=low?4.6:1.53)B.box(W,s-.24,s+.24,h,h+.1,-.3,.1,low?'f':'ftb')}
  m(LGT);for(const s of[.75,1.15,1.85,2.25,3.05,3.45,3.95,4.35,5.2,5.6,6.1,6.5])if(!low||s%.5<.2)B.box(W,s-.05,s+.05,5.9,25,-.35,-.2,'flr');
  m(DRK);for(const h of[10.1,14.05,18,22.4]){B.box(W,.2,W.L-.2,h,h+.25,-1.48,-.5,low?'f':'ftb')}
  m(RED);for(const s of[.35,2.65,4.75,6.9])bar([...pq(s,0),25],[...pq(s,-1.5),25],.14,.14,[0,0,1]);bar([...pq(.35,0),25],[...pq(6.9,0),25],.16,.16,[0,0,1]);
  // glass cars with domed steel caps, one of them high up, and the glazed landing at the foot
  const car=(s,d,h,w,hh=2.15)=>{const E=(u0,u1,d0,d1)=>bare([pq(u0,d0),pq(u1,d1)]);for(const e of[E(s-w,s+w,d+w,d+w),E(s+w,s+w,d+w,d-w),E(s-w,s-w,d-w,d+w)])glass(B,e,0,e.L,h,h+hh,0,4,Math.round(s*20),[150,166,164]);const q=pq(s,d);m(LGT);B.lathe(...q,[[w+.1,h-.28],[w+.12,h],[w*.9,h]],low?8:14);B.lathe(...q,[[w*.9,h+hh-.02],[w+.22,h+hh],[w+.22,h+hh+.28],[w*.75,h+hh+.52],[.2,h+hh+.62],[0,h+hh+.64]],low?8:16)};
  car(1.5,1.1,6.05,.68,2.4);car(3.7,.35,15.2,.6);car(5.8,.35,6.1,.6);
  // low concrete wall of the landing with its glass screen
  const P=[[-726.3,-1538.5],[-728.38,-1541.16],[-722.34,-1547.06],[-721,-1546.4]],E=bare([P[1],P[2]]),N=bare([P[0],P[1]]);m(CONC,MAT.CONCRETE);B.sel(...P[1],'hero');for(const F of[E,N]){B.panel(F,0,F.L,4.2,5.85);B.q(F,[0,5.85,0],[F.L,5.85,0],[F.L,5.85,-.25],[0,5.85,-.25],[0,1,0],'t')}{const B0=bare([mv(T2R,DS,.2),P[0]]);B.panel(B0,0,B0.L,4.2,6.4)}
  m(PAV,MAT.YORK);flat(ctx,[P[0],P[1],P[2],P[3],mv(T2R,S,.5)],5.84,1);for(const F of[E,N]){const a0=F===E?.6:0;{const e=Math.min(F.L,a0+5),z=(s,h)=>{const q=F.at(s,-.12);return[q[0],q[1],h]};m(SS);bar(z(a0,7.85),z(e,7.85),.03);bar(z(a0,5.9),z(e,5.9),.05);for(let u=a0;u<=e+.01;u+=(e-a0)/3)bar(z(u,5.85),z(u,7.85),.03)}ctx.colliders.push(['w',...F.at(0,0).slice(0,2),...F.at(F.L,0).slice(0,2)])}
  // flues and the frame on top
  for(const[x,y,r,h]of[[-714.6,-1538.9,.3,31],[-713.4,-1541.2,.42,29.6],[-712.5,-1543.4,.42,29.6]]){m(LGT);B.lathe(x,y,[[r,20],[r,h],[r-.06,h],[r-.06,h-.4]],low?8:16,{ur:r});m(STL);for(const z of[25,28])B.lathe(x,y,[[r,z],[r+.05,z+.02],[r+.05,z+.1],[r,z+.12]],low?8:16)}
  m(RED);const C=[pq(2.3,-1.9),pq(7.2,-1.9),pq(7.2,-5.8),pq(2.3,-5.8)],z=25.7;C.forEach((q,i)=>{const w=C[(i+1)%4];bar([...q,z],[...q,z+2.4],.18);bar([...q,z+2.4],[...w,z+2.4],.18);if(!low)bar([...q,z],[...w,z+2.4],.08)});
  m(PAN);const pl=[pq(2.8,-2.5),pq(6.7,-2.5),pq(6.7,-5.3),pq(2.8,-5.3)];run(ctx,pl,[[0,z],[0,z+1.8]]);flat(ctx,pl,z+1.8,1)}
// paving over what the old outlines leave open round the building
let FOOT=[];
function ground(){B.sel(...X(-9,0),'base');m([176,175,169],MAT.YORK);for(const P of FOOT){const T=ctx.triF(P,[]),Q=P.map(([x,y])=>B.v(x,y,ctx.GH(x,y)+.03,0,0,1,x,y,1/2048,1/2048,1));for(const[i,j,k]of T)B.tri(Q[i],Q[j],Q[k])}}
export function plan(k){const{D}=k;FOOT=[];for(const b of D.b)if(IDS.has(b.i)||IDS.has(b.o)){b.hero=KEY;const q=[];for(let i=0;i<b.p.length;i+=2)q.push([b.p[i]/100,b.p[i+1]/100]);let A=0;q.forEach((u,i)=>{const v=q[(i+1)%q.length];A+=u[0]*v[1]-v[0]*u[1]});FOOT.push(A<0?q.reverse():q)}const inn=(x,y)=>inPoly(BODY,x,y)||inPoly([...RIM,[-712,-1517],[-708,-1534],[-718,-1546],[-729,-1543]],x,y);clear(k,inn);const I=k.inst;for(const t of['person','bench','lamp','bin','post'])if(Array.isArray(I[t]))I[t]=I[t].filter(q=>!inn(q[0],q[1]))}
export function build(k){ctx=k;B=k.B;low=B.low;ctx.glow||=[];B.flag=0;B.emis=0;B.ao=1;B.p2=0;B.bake=false;
  ground();wings();drum(6);drum(-6);
  stack(T1A,T1B,8.6,{lv:[[10.6,13.15],[13.75,16.5],[17.1,20.0],[20.6,23.0]],belts:[[10,10.6],[13.15,13.75],[16.5,17.1],[20,20.6]],sd:3,struts:true,soffit:true});
  stack(T2L,T2R,6,{lv:[[6.8,10.1],[10.75,14.05],[14.7,18],[18.65,22.75]],belts:[[10.1,10.75],[14.05,14.7],[18,18.65]],sd:60});
  service();curtain();court();four();B.bake=false;B.flag=0;B.emis=0}
