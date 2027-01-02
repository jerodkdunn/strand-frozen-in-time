// Victoria Coach Station, the departures building (Wallis, Gilbert & Partners 1932): set out from nine street photographs solved together.
// Axes: P is the Buckingham Palace Road front, K the corner, E Elizabeth Street; s runs left to right facing the wall, d stands out to the street, heights are above sea level.
import{MAT,Frame}from'./builder.js?v=3c857997';
import{glass,sign}from'./facade.js?v=3c857997';
export const NUM=[13614,28955,28956,28957,28959,28960,28977];
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot;
let ctx,B,low,seed=3;
const mt=(m,c,k=1)=>{B.m=m;B.c=k===1?c:c.map(v=>v*k);B.flag=0;B.p2=0;B.emis=0},bake=(b,f)=>{const o=B.bake;B.bake=b;f();B.bake=o};
const hi=f=>{if(low)return;const k=B.kind,m=B.M;B.kind='hi';B.M=B.mesh('hi');f();B.kind=k;B.M=m},big=f=>{if(!low)f()};
// a wall path whose light is baked, from height h0 to h1
const lit=(pts,h0,h1,res=.5)=>{const F=new Frame(pts),R=B.rect(F.L,h1-h0,res);R.y0=h0;R.pts=F.p;F.R=R;return F};
// flat wall a..z, h0..h1 standing at d, with rectangular openings H=[[s0,s1,h0,h1],...] left out
function wall(F,a,z,h0,h1,d=0,H=[]){H=H.filter(o=>o[1]>a+.001&&o[0]<z-.001&&o[3]>h0+.001&&o[2]<h1-.001);const ys=[...new Set([h0,h1,...H.flatMap(o=>[o[2],o[3]]).filter(y=>y>h0&&y<h1)].map(y=>+y.toFixed(4)))].sort((p,q)=>p-q);
  for(let i=0;i<ys.length-1;i++){const y0=ys[i],y1=ys[i+1],m=(y0+y1)/2;let s=a;for(const o of H.filter(o=>o[2]<m&&o[3]>m).sort((p,q)=>p[0]-q[0])){if(o[0]>s)B.panel(F,s,o[0],y0,y1,d);s=Math.max(s,o[1])}if(s<z)B.panel(F,s,z,y0,y1,d)}}
// the four sides of an opening, from d back to d-dep
function rev(F,a,b,c,e,d,dep,f='lrtb'){const q=F.breaks(a,b);if(f.includes('l'))B.q(F,[a,c,d],[a,c,d-dep],[a,e,d-dep],[a,e,d],[1,0,0],'s',[.85,.5,.5,.8]);if(f.includes('r'))B.q(F,[b,c,d],[b,c,d-dep],[b,e,d-dep],[b,e,d],[-1,0,0],'s',[.85,.5,.5,.8]);
  for(let i=0;i<q.length-1;i++){if(f.includes('b'))B.q(F,[q[i],c,d],[q[i+1],c,d],[q[i+1],c,d-dep],[q[i],c,d-dep],[0,1,0],'t',[1,1,.6,.6]);if(f.includes('t'))B.q(F,[q[i],e,d],[q[i+1],e,d],[q[i+1],e,d-dep],[q[i],e,d-dep],[0,-1,0],'t',[.6,.6,.35,.35])}}
const gl=(F,a,b,c,e,d,type,col,o)=>{const q=F.breaks(a,b);for(let i=0;i<q.length-1;i++)glass(B,F,q[i],q[i+1],c,e,d,type,(seed+=17)&255,col,o)};
// a metal window: glass in a plain border, nx upright and ny level bars, each [place 0..1]
function win(F,a,b,c,e,d,col,ny=[],nx=[],t=.05){gl(F,a,b,c,e,d,4,col);if(low&&t<.07)return;mt(MAT.PLAIN,col);const f=()=>{for(const y of ny){const h=c+(e-c)*y;B.box(F,a,b,h-t/2,h+t/2,d,d+.045,'ft')}for(const x of nx){const s=a+(b-a)*x;B.box(F,s-t/2,s+t/2,c,e,d,d+.05,'flr')}};f()}
const ring=(x,y,r)=>Array.from({length:24},(_,i)=>[x+cos(i*PI/12)*r,y+sin(i*PI/12)*r]);
// filled outline facing the street, points [s,h]
function fill(F,pts,d,ao=1){const c=pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0]),V=p=>B.fv(F,p[0],p[1],d,0,0,1,p[0],p[1],ao),m=V(c),v=pts.map(V);for(let i=0;i<v.length;i++)B.tri(m,v[i],v[(i+1)%v.length])}
const flat=(pts,h,up=1)=>B.poly(pts,[],h,up,ctx.triF);
// plan axes: each street front has s along the wall (facing the street, left to right) and d standing out from it
const ax=(o,e)=>{const l=hyp(e[0]-o[0],e[1]-o[1]),t=[(e[0]-o[0])/l,(e[1]-o[1])/l],f=(s,d=0)=>[o[0]+t[0]*s+t[1]*d,o[1]+t[1]*s-t[0]*d];f.L=l;return f};
const C0=[-1771.31,-1928.89],C1=[-1773.98,-1918.33],P=ax([-1794.19,-1966.9],C0),K=ax(C0,C1),E=ax(C1,[-1830.69,-1891.82]),W=ax([-1830.21,-2020.31],[-1794.38,-1967.14]);
const CREAM=[224,217,199],CAP=[150,150,138],STEEL=[38,36,34],GREEN=[62,76,44],FLUTE=[176,168,150],BLUE=[26,58,140],DARK=[26,26,25],SLAB=[206,196,176],SPAN=[92,98,106],IRON=[34,36,36];
const SILL=[13.9,17.95,22.0,26.05],GH_=1.8,ROOF=29.6,PAR=29.95,AT=32.5,TS=35.6,TW=37.4,TA=.1,TB=10.8,TD=-2.1,SA=-2.0,SB=12.9,SD=-4.0,TBACK=-15.5,NH=32.05;
const paint=(k=1)=>mt(MAT.STUCCO,CREAM,k),foot=(x,y,e=.4)=>ctx.GH(x,y)-e;
// wall path with both ends rounded: front on plane A from s0 to s1, set back by off
function rounded(A,s0,s1,r,back,off=0,n=6,sq=0){const p=[A(s0,off-back)];if(sq)p.push(...Array.from({length:n+1},(_,i)=>A(s0+r*i/n*.999,i?off:off)));else for(let i=0;i<=n;i++){const a=PI*(1-i/(2*n));p.push(A(s0+r+cos(a)*r,off-r+sin(a)*r))}for(let i=0;i<=n;i++){const a=PI/2*(1-i/n);p.push(A(s1-r+cos(a)*r,off-r+sin(a)*r))}p.push(A(s1,off-back));return p}
const SILLP=y=>[[0,y-.5],[.16,y-.47],[.2,y-.4],[.28,y-.37],[.3,y-.2],[.22,y-.15],[.2,y-.03],[0,y]],HEADP=y=>[[0,y],[.34,y+.03],[.36,y+.16],[.42,y+.2],[.42,y+.36],[.3,y+.43],[0,y+.5]];
const strings=(F,a,z,r)=>{mt(MAT.STUCCO,CREAM,.86);const y=SILL[r];B.mould(F,a,z,low?[[0,y-.5],[.3,y-.37],[.3,y-.15],[0,y]]:SILLP(y),{m0:0,m1:0});B.mould(F,a,z,low?[[0,y+GH_],[.4,y+GH_+.05],[.42,y+GH_+.38],[0,y+GH_+.5]]:HEADP(y+GH_),{m0:0,m1:0})};
const quad=(F,s,h)=>hi(()=>{mt(MAT.PLAIN,[70,66,58]);for(const a of[-.14,.14])for(const b of[-.14,.14])B.panel(F,s+a-.085,s+a+.085,h+b-.085,h+b+.085,.016)});
// fluted pale band
const flutes=(F,a,b,y0,y1,d0,d1,w=.16)=>{mt(MAT.STUCCO,FLUTE);B.box(F,a,b,y0,y1,d0,d1,'flrtb');big(()=>{mt(MAT.STUCCO,FLUTE,1.12);const n=Math.round((b-a)/w);for(let i=0;i<n;i++){const s=a+(i+.5)*(b-a)/n;B.box(F,s-w*.28,s+w*.28,y0,y1,d1,d1+.05,'flr')}})};
// one office wing: four continuous window bands with rounded ends, parapet, attic set back behind it
function wing(A,s0,s1,cs,depth,hole0,atk,sq=0){const r=1.6,back=4.4,F=lit(rounded(A,s0,s1,r,back,0,6,sq),13.35,PAR,.55),n=6,X=s=>s-s0-r+F.S[n+1],L0=F.S[1],L1=F.S[F.S.length-2],arc=F.S[n+1]-F.S[1],H=[],wins=[];
  for(let q=0;q<4;q++){const y=SILL[q],row=[];const lim=q||!hole0?1e9:hole0;for(const c of cs)if(c<lim)row.push([X(c)-.86,X(c)+.86]);if(!sq)row.push([L0+arc*.3,L0+arc*.98]);if(lim>1e8)row.push([L1-arc*.98,L1-arc*.3]);if(lim<1e8)row.push([X(hole0)-.95,X(hole0)-.05]);for(const o of row){H.push([o[0],o[1],y,y+GH_]);wins.push([...o,y,q])}}
  const bays=hole0?BAYS.map(b=>[X(b),X(b+3.3),13.35,15.55]).concat([[X(21.72),X(22.42),13.35,15.7]]):[];paint();bake(true,()=>wall(F,0,F.L,13.35,PAR,0,[...H,...bays]));
  for(const[a,b,y]of wins){paint(.95);rev(F,a,b,y,y+GH_,0,.2,low?'lr':'lrtb');win(F,a,b,y,y+GH_,-.2,STEEL,[.34,.67],[],.06)}
  for(let q=0;q<4;q++)strings(F,sq?L0:L0-.9,q||!hole0?F.S[F.S.length-2]+.9:X(hole0)+.3,q);
  for(let q=0;q<4;q++)for(const c of cs)if(q||!hole0||c<hole0)quad(F,X(c),SILL[q]-1.07);
  hi(()=>{paint(.8);for(const e of[L0+arc*.5,L0+arc+1.6,L0+arc+3.9,L1-arc*.5,L1-arc-1.6,L1-arc-3.9])for(const k of[-.2,0,.2])B.box(F,e+k-.06,e+k+.06,PAR-.62,PAR-.02,0,.04,'flrb')});
  // parapet inside and roof
  paint(.9);bake(true,()=>{const q=F.p;flat([...q,A(s1,-depth),A(s0,-depth)],ROOF)});mt(MAT.LEAD,CAP);B.mould(F,0,F.L,[[0,PAR],[.05,PAR],[.05,PAR+.06],[-.35,PAR+.06],[-.35,ROOF]],{m0:0,m1:0});
  // attic
  const a0=s0+atk[0],a1=s1-atk[1],G=lit(rounded(A,a0,a1,1.5,5,-1.7),ROOF,AT+.2,.8),Y=s=>s-a0-1.5+G.S[n+1],hs=cs.filter(c=>c>a0+1.8&&c<a1-1.8).map(c=>[Y(c)-.8,Y(c)+.8,ROOF+1.05,ROOF+2.25]);paint(.97);bake(true,()=>wall(G,0,G.L,ROOF,AT,0,hs));for(const o of hs){paint(.9);rev(G,...o,0,.14,'lrtb');win(G,...o,-.14,STEEL,[.5],[])}
  mt(MAT.STUCCO,CREAM,.9);B.mould(G,0,G.L,[[0,AT-.34],[.16,AT-.3],[.16,AT-.02],[.2,AT],[.2,AT+.1],[0,AT+.14]],{m0:0,m1:0});mt(MAT.LEAD,CAP);bake(true,()=>flat([...G.p.map((_,i)=>{const t=G.at(G.S[i],.2);return[t[0],t[1]]}),A(a1,-depth+1.5),A(a0,-depth+1.5)],AT+.12));
  {const R=lit([A(a1,-depth+1.5),A(a0,-depth+1.5)],ROOF,AT+.2,1);paint(.93);bake(true,()=>wall(R,0,R.L,ROOF,AT+.12));for(const[p,q]of[[A(a1,-7.4),A(a1,-depth+1.5)],[A(a0,-depth+1.5),A(a0,-7.4)]]){const S=lit([p,q],ROOF,AT+.2,1.2);bake(true,()=>wall(S,0,S.L,ROOF,AT+.12))}}
  // back towards the yard, and the two ends
  const g=foot(...A((s0+s1)/2,-depth-1)),R=lit([A(s1,-depth),A(s0,-depth)],g,PAR,.8),hb=[];for(let q=-1;q<4;q++)for(const c of cs)hb.push([s1-c-.8,s1-c+.8,13.9+4.05*q+.3,13.9+4.05*q+1.9]);paint(.95);bake(true,()=>wall(R,0,R.L,g,PAR,0,hb));for(const o of hb){if(!low)rev(R,...o,0,.15,'lrb');win(R,...o,-.15,STEEL,[.34,.67],[.5])}mt(MAT.LEAD,CAP);B.box(R,0,R.L,PAR,PAR+.06,-.35,.05,'ftb');
  for(const[p,q]of[[A(s1,-back),A(s1,-depth)],[A(s0,-depth),A(s0,-back)]]){const S=lit([p,q],13.35,PAR,1);paint(.95);bake(true,()=>wall(S,0,S.L,13.35,PAR))}
  return{F,X}}
const BAYS=Array.from({length:10},(_,i)=>24.5+5.31*i);
const zig=(F,a,b,y0,y1,d,col,w=.28)=>hi(()=>{mt(MAT.PLAIN,col);const t=.035,n=Math.round((y1-y0)/w/1.15);for(const s of[a,b-t])B.box(F,s,s+t,y0,y1,d,d+.05,'flr');for(let i=0;i<n;i++){const h=y0+(y1-y0)*i/n,k=y0+(y1-y0)*(i+1)/n,p=i%2?a:b,q=i%2?b:a;B.q(F,[p,h,d+.04],[p,h+.055,d+.04],[q,k,d+.04],[q,k-.055,d+.04],[0,0,1])}});
// group of ground-floor lights: recess, tall metal windows above a fluted band, display windows below
function group(F,X,a,b,L,top,bot,fb,y0){const hole=[X(a),X(b),y0,top+.1];paint(.95);rev(F,...hole,0,.38,'lrtb');const q=L.map(l=>[X(l[0]),X(l[1])]);bake(false,()=>wall(F,hole[0],hole[1],y0,top+.1,-.38,q.flatMap(l=>[[l[0],l[1],bot,top],[l[0],l[1],y0+.35,fb]])));
  for(const[i,l]of q.entries()){const w=l[1]-l[0];win(F,l[0],l[1],bot,top,-.5,DARK,[.33,.67],w>3?[.335,.665]:[],.06);rev(F,l[0],l[1],bot,top,-.38,.12,'lrt');if(w>3)for(const s of[l[0]+w*.335-.42,l[0]+w*.665,l[0]])zig(F,s+.05,s+.37,bot+.05,top-.05,-.5,[60,58,54]);else for(const s of[l[0]+.06,l[1]-.38])zig(F,s,s+.32,bot+.05,top-.05,-.5,[60,58,54]);
    mt(MAT.PLAIN,[142,164,164]);B.panel(F,l[0],l[1],y0+.35,fb,-.46);hi(()=>{mt(MAT.PLAIN,[92,112,114]);for(const[p,q,u,v]of[[.1,w-.1,.12,.16],[.1,w-.1,fb-y0-.55,fb-y0-.51]])B.panel(F,l[0]+p,l[0]+q,y0+.35+u,y0+.35+v,-.455)});rev(F,l[0],l[1],y0+.35,fb,-.38,.08,'lrb')}
  flutes(F,hole[0],hole[1],fb,fb+.66,-.38,-.06)}
const rail=(A,s0,s1,d,h=1.15)=>{const p=A(s0,d),F=new Frame([p,A(s1,d)]),g=ctx.GH(...A((s0+s1)/2,d>2?4.5:3))-.06;mt(MAT.PLAIN,IRON);for(const y of[.34,h-.12])B.box(F,0,F.L,g+y,g+y+.04,-.02,.02,'ftb');mt(MAT.PLAIN,GREEN);B.box(F,0,F.L,g-.2,g+.24,-.12,.12,'flrt');{const Q=new Frame([A(s1,d),p]);Q.R=null;B.panel(Q,0,Q.L,g-.2,g+.24,.12)}hi(()=>{mt(MAT.PLAIN,IRON);const n=Math.round(F.L/.14);for(let i=0;i<=n;i++){const s=F.L*i/n;B.box(F,s-.011,s+.011,g,g+h+(i%2?.05:0),-.011,.011,'flr')}});ctx.colliders.push(['w',...p,...A(s1,d)])};
function bpr(){const X=s=>s+.35,g=foot(-1793,-1969,.6),F=lit([P(-.35),P(39.2)],g,13.4,.45),G1=[26.5,37.25],m=s=>42.2-s,LT=[[26.8,28.65],[29.4,33.9],[34.8,36.75]],Lm=LT.map(l=>[m(l[1]),m(l[0])]).reverse(),y0=5.2;
  const hs=[[X(G1[0]),X(G1[1]),y0,11.2],[X(m(G1[1])),X(m(G1[0])),y0,11.2],[X(18.2),X(23.8),g,9.5],[X(18.9),X(23.05),10.35,11.2]];paint();bake(true,()=>wall(F,0,F.L,g,13.4,0,hs));group(F,X,...G1,LT,11.1,9.1,8.4,y0);group(F,X,m(G1[1]),m(G1[0]),Lm,11.1,9.1,8.4,y0);
  // doors under the canopy
  const a=X(18.2),b=X(23.8);mt(MAT.PLAIN,GREEN);rev(F,a,b,g,9.5,0,1.7,'lrt');B.panel(F,a,b,g,9.5,-1.7);const D0=5.45;mt(MAT.PLAIN,[214,218,212]);B.box(F,X(18.95),X(23.05),8.1,8.55,-1.7,-1.6,'flrtb');mt(MAT.YORK,[150,148,140]);B.box(F,a,b,g,D0,-1.7,.5,'ft');for(let i=0;i<4;i++){const s=X(19)+i*1.01;gl(F,s,s+.98,D0,8.06,-1.6,4,[196,206,200]);mt(MAT.PLAIN,[206,214,208]);for(const y of[.25,.5,.75])B.box(F,s,s+.98,D0+2.44*y-.03,D0+2.44*y+.03,-1.6,-1.56,'f')}
  ctx.glow.push([...P(21,-.8),9.2,.6]);
  // canopy and its stepped scrolls
  const c0=X(16.6),c1=X(25.35);paint();bake(true,()=>{B.box(F,c0,c1,9.66,10.18,0,1.7,'flrtb')});paint(.9);B.box(F,c0+.1,c1-.1,10.18,10.34,0,1.55,'flrt');B.box(F,c0+.25,c1-.25,9.52,9.66,0,1.4,'flrb');
  for(const[a,b,e]of[[17.15,18.95,1],[23.0,24.8,-1]])for(let i=0;i<4;i++){const y=10.34+i*.235,p=X(a),q=X(b),R=.72-.0*i,pr=[];paint(1-.02*(i%2));const N=low?3:7,S=[];for(let j=0;j<=N;j++){const t=PI/2*j/N;S.push(e>0?[q-R+sin(t)*R,cos(t)*R]:[p+R-sin(t)*R,cos(t)*R])}const run=e>0?[[p,R],...S]:[...S.reverse(),[q,R]];for(let j=0;j<run.length-1;j++){const u=run[j],v=run[j+1],l=hyp(v[0]-u[0],v[1]-u[1])||1,n=[-(v[1]-u[1])/l,0,(v[0]-u[0])/l];B.q(F,[u[0],y,u[1]],[v[0],y,v[1]],[v[0],y+.19,v[1]],[u[0],y+.19,u[1]],n);B.q(F,[u[0],y+.19,u[1]],[v[0],y+.19,v[1]],[v[0],y+.19,0],[u[0],y+.19,0],[0,1,0],'t');big(()=>B.q(F,[u[0],y,u[1]],[v[0],y,v[1]],[v[0],y,0],[u[0],y,0],[0,-1,0],'t',[.5,.5,.3,.3]))}if(e>0)B.q(F,[p,y,0],[p,y,R],[p,y+.19,R],[p,y+.19,0],[-1,0,0],'s');else B.q(F,[q,y,0],[q,y,R],[q,y+.19,R],[q,y+.19,0],[1,0,0],'s')}
  rev(F,X(18.9),X(23.05),10.35,11.2,0,.5);win(F,X(18.9),X(23.05),10.35,11.2,-.5,DARK,[.5],[.25,.5,.75]);
  // three winged discs over the door
  hi(()=>{const c=X(21.1),h=13.0;mt(MAT.PLAIN,[120,116,104]);for(const e of[-1,1])fill(F,[[c+e*.25,h+.1],[c+e*.72,h],[c+e*.5,h-.12],[c+e*.15,h-.12]],.04);for(const[x,y]of[[-.25,.06],[.25,.06],[0,-.1]])fill(F,ring(c+x,h+y,.14),.06)});
  for(let k=0;k<14;k++)quad(F,X(35.83-2.69*k),12.83);
  mt(MAT.PLAIN,GREEN);B.box(F,X(37.25),X(39.2),g,7,0,.03,'ft');
  for(const[a,b]of[[24.9,30],[30,35],[35,39.4],[39.4,43.9],[4.2,9],[9,13.4],[13.4,17.2]])rail(P,a,b,2.2)}
// corner block: slit windows, big signboard, recessed entrance
function corner(){const g=foot(...K(5,1),.6),TOP=13.85,A=lit([P(39.2),C0],g,TOP,.35),F=lit([C0,C1],g,TOP,.35),Z=lit([C1,E(7.2)],g,TOP,.35);paint();
  const a=[41.35-39.2,42.4-39.2,7,11.2],z=[2.75,3.6,7,11.1],hk=[.45,10.1,g,11.55];bake(true,()=>{wall(A,0,A.L,g,TOP,0,[a]);wall(F,0,F.L,g,TOP,0,[hk]);wall(Z,0,Z.L,g,TOP,0,[z])});
  for(const[S,o]of[[A,a],[Z,z]]){paint(.92);rev(S,...o,0,.3);win(S,...o,-.3,DARK,[1/7,2/7,3/7,4/7,5/7,6/7],[.5])}
  // vertical joint beside the wing and block courses
  big(()=>{mt(MAT.STUCCO,CREAM,.55);B.panel(A,.02,.1,g,13.3,.004);B.panel(A,.32,.38,g,13.3,.004);B.panel(Z,6.95,7.05,g,13.3,.004)});
  hi(()=>{mt(MAT.STUCCO,CREAM,.82);for(const[S,o]of[[A,a],[Z,z]])for(let i=0;i<17;i++){const y=7.2+i*.37;if(y>o[3]){B.panel(S,.4,S.L-.3,y,y+.018,.003)}else{B.panel(S,.4,o[0]-.2,y,y+.018,.003);B.panel(S,o[1]+.2,S.L-.3,y,y+.018,.003)}}});
  mt(MAT.PLAIN,GREEN);for(const[S,p,q]of[[A,.35,A.L+.03],[F,-.03,.45],[F,10.1,F.L+.03],[Z,-.03,Z.L]])B.box(S,p,q,g,7.42,0,.03,'flrt');
  paint(.86);const pr=[[0,13.3],[.14,13.34],[.2,13.5],[.3,13.55],[.3,13.72],[.2,13.78],[.2,TOP],[-.3,TOP]];B.mould(A,0,A.L,pr,{m0:0,m1:.27});B.mould(F,0,F.L,pr,{m0:.27,m1:.5});B.mould(Z,0,Z.L,pr,{m0:.5,m1:0});
  mt(MAT.LEAD,CAP);bake(true,()=>flat([P(39.2),C0,C1,E(7.2),E(9,-12),K(5,-13),P(37,-12)],13.72));
  // entrance recess
  const ins=[[.45,0],[1.9,-1.7],[2.5,-1.7],[2.5,-2.2],[7.85,-2.2],[7.85,-1.7],[8.5,-1.7],[10.1,0]];for(let i=0;i<ins.length-1;i++){const S=new Frame([K(...ins[i]),K(...ins[i+1])]);S.R=null;paint(.93);const aw=i===3;if(!aw)B.panel(S,0,S.L,g,11.55,0,[.75,.75,.6,.6]);mt(MAT.PLAIN,GREEN);if(!aw)B.box(S,-.03,S.L+.03,g,7.42,0,.03,'ft')
    if(aw){const D0=6.42;mt(MAT.PLAIN,[40,42,44]);B.panel(S,-.1,S.L+.1,g,10.8,-.14);paint(.8);B.panel(S,0,S.L,10.75,11.55,0);win(S,.1,S.L-.1,9.35,10.75,-.05,[150,150,146],[.25,.5,.75],[.3,.38,.66,.74],.08);mt(MAT.PLAIN,DARK);B.box(S,0,S.L,8.95,9.35,-.1,.1,'flrtb');big(()=>{for(const[t,x,w]of[['Tickets',.5,.75],['Departures',2.2,1.05],['Information',4.0,1.1]])sign(B,S,x,x+w,9.03,9.27,.11,ctx.txt(t,'sans'),[235,235,230])});mt(MAT.PLAIN,[176,180,178]);B.box(S,0,S.L,8.72,8.95,-.1,.14,'flrtb');for(const[p,q]of[[.15,1.2],[1.2,2.6],[2.7,4.1],[4.1,5.2]])gl(S,p,q,D0,8.72,-.08,4,[170,176,174]);mt(MAT.YORK,[150,148,140]);B.box(S,0,S.L,g,D0,-.1,.02,'ft')}}
  paint(.9);flat([...ins.map(p=>K(...p))],11.55,-1);ctx.glow.push([...K(5.2,-1),10.6,1]);
  paint();bake(true,()=>B.box(F,.45,10.1,11.55,11.98,0,.16,'flrb'));mt(MAT.PLAIN,BLUE);bake(true,()=>B.box(F,.38,10.62,11.94,13.42,0,.22,'flrtb'));
  sign(B,F,1.25,9.75,12.2,13.16,.25,ctx.txt('VICTORIA COACH STATION','sans'),[244,244,240]);
  const round=(S,x,y,r,d)=>{const o=ring(x,y,r),i=ring(x,y,r*.68);mt(MAT.PLAIN,[236,176,36]);for(let j=0;j<24;j++){const k=(j+1)%24;B.q(S,[...o[j],d],[...o[k],d],[...i[k],d],[...i[j],d],[0,0,1])}mt(MAT.PLAIN,[30,48,140]);B.box(S,x-r*1.25,x+r*1.25,y-r*.17,y+r*.17,d-.01,d+.02,'f')};
  
  // hanging roundel on a mast, one on each side
  for(const[A_,s]of[[P,42.0],[E,1.9]])for(const e of[1,-1]){const q=[A_(s,.15),A_(s,2.1)],S=new Frame(e>0?q:[q[1],q[0]]);S.R=null;round(S,.95,12.5,.6,.03);mt(MAT.PLAIN,[190,190,184]);B.box(S,e>0?.05:1.8,e>0?.15:1.9,10.2,15.4,0,.05,'flr');big(()=>{B.box(S,0,1.9,12.55,12.65,-.0,.02,'f')})}
  hi(()=>{for(const[S,s]of[[A,3.15],[Z,1.2]]){mt(MAT.PLAIN,[236,236,232]);B.box(S,s,s+1.5,10.75,11.3,0,.04,'flrtb');const T=S===A?['BUCKINGHAM','PALACE ROAD SW1']:['ELIZABETH','STREET SW1'];sign(B,S,s+.07,s+.95,11.03,11.25,.045,ctx.txt(T[0],'sans'),[20,20,20]);sign(B,S,s+.07,s+1.38,10.8,11.02,.045,ctx.txt(T[1],'sans'),[20,20,20])}})}
// stepped tower behind the corner
function tower(){const f=(p,q,h0,h1,res=.5)=>lit([K(...p),K(...q)],h0,h1,res),b0=13.6,cw=.78,rows=[1,2,3].map(q=>[SILL[q]+.05,SILL[q]+1.95]),front=f([TA,TD],[TB,TD],b0,TW,.35),W3=TB-TA;
  const sl=[[3.1,4.16],[4.82,5.88],[6.54,7.6]].map(o=>[o[0]-TA,o[1]-TA]),top=31.3,H=rows.flatMap(([a,b])=>[[0,cw,a,b],[W3-cw,W3,a,b]]);
  paint();bake(true,()=>{wall(front,0,W3,b0,NH,0,[...H,...sl.map(o=>[...o,b0,top])]);wall(front,.85,W3-.85,NH,TS,0);B.box(front,.85,W3-.85,NH,TS,-.35,0,'lr');for(const[a,c]of[[.3,.85],[W3-.85,W3-.3]])B.box(front,a,c,NH,TS,-.6,-.35,'ft');B.box(front,0,W3,NH-.01,NH,-.6,0,'t')});
  for(const o of sl){paint(.9);rev(front,...o,b0,top,0,.5,'lrt');for(let q=0;q<5;q++){const y=q<4?SILL[q]:30.05,y0=q===4?28.9:y,e=q===4?30.4:y+GH_;const yb=q<4?y:28.95;
      win(front,o[0],o[1],q===4?29.35:y,q===4?30.75:y+1.5,-.48,DARK,[.5],[],.05);if(q<4){const s0=y+1.5,s1=q===3?29.35:SILL[q+1];mt(MAT.STUCCO,CREAM,.9);B.box(front,o[0],o[1],s0,s1,-.5,-.3,'ftb');big(()=>{for(const k of[.14,.38,.62,.86]){const s=o[0]+(o[1]-o[0])*k;B.box(front,s-.05,s+.05,s0,s1,-.3,-.2,'flr')}})}}
    big(()=>{paint();for(const k of[.17,.5,.83])B.lathe(...K(TA+o[0]+(o[1]-o[0])*k,TD-.22),[[.0,30.72],[.1,30.82],[.115,31.25]],8)});mt(MAT.STUCCO,CREAM,.85);B.box(front,o[0]-.02,o[1]+.02,top+.3,top+.36,0,.03,'ftb')}
  // crown, a hand's breadth behind the shaft
  paint(1);bake(true,()=>{B.box(front,.62,W3-.62,TS,TW,-.6,-.5,'f');B.box(front,.85,W3-.85,TS-.01,TS,-.6,0,'t')});
  const depth=TBACK-TD,sides=[[f([TA,TBACK],[TA,TD],b0,TW,.5),1],[f([TB,TD],[TB,TBACK],b0,TW,.5),0]];
  for(const[S,l]of sides){const L=S.L,at=d=>l?L+d:-d,Hs=rows.map(([a,b])=>[l?L-cw:0,l?L:cw,a,b]),c0=SD-TD,lo=[at(c0)+(l?0:-1.1),at(c0)+(l?1.1:0),14.0,15.75];paint();bake(true,()=>{wall(S,0,L,b0,NH,0,[...Hs,lo]);B.box(S,0,L,NH-.01,NH,-.35,0,'t');B.box(S,l?0:.35,l?L-.35:L,NH,TS,-.7,-.3,'ft');B.box(S,l?0:.5,l?L-.5:L,TS,TW,-.7,-.62,'f')});for(const o of[...Hs,lo]){paint(.9);rev(S,...o,0,.16,(o===lo?l?'r':'l':l?'l':'r')+'tb');win(S,...o,-.16,DARK,[.33,.67],[],.06)}
    big(()=>{const n=8;for(let i=0;i<n;i++){const s=at(-1.3-1.68*i);for(const[k,t]of[[-.15,.62],[0,.78],[.15,.62]]){paint(.8);B.box(S,s+k-.055,s+k+.055,TS+.55,TS+.55+t,-.62,-.57,'flrt')}}})}
  for(const o of H){paint(.9);rev(front,...o,0,.16,(o[0]<1?'r':'l')+'tb');win(front,...o,-.16,DARK,[.33,.67],[],.06)}
  // dark posts on the corners of the corner windows
  const post=(s,d,y0,y1,sg)=>{mt(MAT.PLAIN,DARK);const S=new Frame([K(s-.16,d),K(s+.16,d)]);S.R=null;const e=sg<0?[.2,.36]:[-.04,.12];B.box(S,.16-(sg<0?-.0:.14),.16+(sg<0?.14:0),y0,y1,-.14,-.02,'flr')};
  for(const[a,b]of rows){post(TA,TD,a,b,-1);post(TB,TD,a,b,1);post(SA,SD,a,b,-1);post(SB,SD,a,b,1)}
  big(()=>{for(let i=0;i<6;i++){const s=1.15+i*1.68;for(const[k,t]of[[-.15,.62],[0,.78],[.15,.62]]){paint(.8);B.box(front,s+k-.055,s+k+.055,TS+.55,TS+.55+t,-.5,-.45,'flrt')}}});
  // proud middle panel, and ribbed clasps round the corners
  paint();for(const[x,sg]of[[TA,-1],[TB,1]]){const Sd=sides[sg<0?0:1],S=Sd[0];for(let i=0;i<3;i++){const y=30.55+i*.52,o=.2-.03*i;paint(.97);const a=sg<0?-o:W3-.55,b=sg<0?.55:W3+o;B.box(front,a,b,y,y+.2,0,o,'flrtb');B.box(S,Sd[1]?S.L-.55:-o,Sd[1]?S.L+o:.55,y,y+.2,0,o,'flrtb')}}
  {const R=f([TB,TBACK],[TA,TBACK],b0,TW,.8);paint(.95);bake(true,()=>wall(R,0,R.L,b0,TW))}
  const rim=[[TA+.62,TD-.5],[TB-.62,TD-.5],[TB-.62,TBACK],[TA+.62,TBACK]].map(p=>K(...p));mt(MAT.LEAD,CAP);bake(true,()=>flat(rim,TW-.5));B.mould(new Frame([...rim.slice(3),...rim.slice(0,3)]),0,1e-9,[[0,0],[0,0]]);{const Q=new Frame([rim[3],rim[0],rim[1],rim[2]]);Q.R=null;mt(MAT.STUCCO,CREAM,.9);B.mould(Q,0,Q.L,[[.0,TW-.14],[.14,TW-.1],[.14,TW],[-.2,TW],[-.2,TW-.5]],{m0:0,m1:0})}
  // shoulders with their stepped and rounded tops
  for(const sg of[-1,1]){const a=sg<0?SA:TB,b=sg<0?TA:SB,F=f([a,SD],[b,SD],b0,34,.5),L=F.L,hs=rows.map(([p,q])=>[sg<0?0:L-cw,sg<0?cw:L,p,q]),lo=[sg<0?L-1.1:0,sg<0?L:1.1,14.0,15.75],SHT=30.5;paint();bake(true,()=>wall(F,0,L,b0,SHT,0,[...hs,lo]));
    for(const o of[...hs,lo]){paint(.9);rev(F,...o,0,.16,((o===lo)===(sg<0)?'l':'r')+'tb');win(F,...o,-.16,DARK,[.33,.67],[],.06)}
    const X=sg<0?SA:SB,S=sg<0?f([X,-14],[X,SD],b0,34,.6):f([X,SD],[X,-14],b0,34,.6),hz=rows.map(([p,q])=>[sg<0?S.L-cw:0,sg<0?S.L:cw,p,q]);paint();bake(true,()=>wall(S,0,S.L,b0,SHT,0,hz));for(const o of hz){paint(.9);rev(S,...o,0,.16,(sg<0?'l':'r')+'tb');win(S,...o,-.16,DARK,[.33,.67],[],.06)}
    mt(MAT.STUCCO,CREAM,.9);bake(true,()=>flat([K(a,SD),K(b,SD),K(b,-14),K(a,-14)],SHT));
    // fins: [inner s, outer s, top, length]; the top is level in front and rolls down to the back in a quarter round
    for(const[p,q,t,l]of[[0,1.05,32.75,1.6],[.5,1.6,32.0,3.6],[1.1,2.1,31.1,5.2]]){const s0=sg<0?TA-q:TB+p,s1=sg<0?TA-p:TB+q,N=low?4:10,pts=[[SD,SHT],[SD,t],[SD-.7,t]],rr=t-SHT+.0;for(let i=1;i<=N;i++){const u=PI/2*i/N;pts.push([SD-.7-sin(u)*(l-.7),SHT+cos(u)*rr])}
      const D=new Frame([K(s0,0),K(s1,0)]);D.R=null;paint();bake(true,()=>{B.q(D,[0,SHT,SD],[D.L,SHT,SD],[D.L,t,SD],[0,t,SD],[0,0,1]);for(let i=1;i<pts.length-1;i++){const u=pts[i],v=pts[i+1],k=hyp(u[0]-v[0],u[1]-v[1])||1,n=[0,(u[0]-v[0])/k,-(u[1]-v[1])/k];B.q(D,[0,u[1],u[0]],[D.L,u[1],u[0]],[D.L,v[1],v[0]],[0,v[1],v[0]],n,'t')}});
      const o=sg<0?0:D.L,ns=sg<0?-1:1;for(let i=1;i<pts.length-1;i++)B.q(D,[o,SHT,pts[i][0]],[o,pts[i][1],pts[i][0]],[o,pts[i+1][1],pts[i+1][0]],[o,SHT,pts[i+1][0]],[ns,0,0],'s')}}
  // aerial tubes, floodlights on their bracket
  big(()=>{mt(MAT.PLAIN,[226,226,220]);for(const[s,d,y]of[[TA-.14,TD-1.2,34.2],[TA-.14,TD-2.6,33.9],[TA+.2,TD+.14,35],[TB-.2,TD+.14,34.6]])B.lathe(...K(s,d),[[0,y-.05],[.1,y],[.1,y+2.1],[0,y+2.2]],8);mt(MAT.PLAIN,[120,118,112]);const F=new Frame([K(0,TD),K(11,TD)]);F.R=null;for(const s of[2.8,8.1]){B.box(F,s,s+.05,35.2,35.25,0,1.5,'lrtb');B.q(F,[s,34.5,0],[s+.06,34.5,0],[s+.06,35.2,1.5],[s,35.2,1.5],[0,-.7,.7])}B.box(F,2.4,8.5,35.2,35.26,1.45,1.5,'ftb');mt(MAT.PLAIN,[24,24,24]);for(const s of[3.2,7.4])B.box(F,s,s+.6,34.65,35.15,1.2,1.65,'flrtb')});
  ctx.glow.push([...K(5.4,-.6),15.2,.5])}
function elizabeth(){const y9=78.86,g=foot(...E(40,1),.7),pts=rounded(E,7.2,y9,1.6,4.4).slice(7);pts[0]=E(7.2);const F=lit(pts,g,13.4,.45),X=s=>s-7.2,L=F.L,gr=[9.2,20.4],hs=[[X(gr[0]),X(gr[1]),5.55,11.0],[X(21.72),X(22.42),7,13.4]];
  const shop=BAYS.map((x,i)=>i?[X(x-.4),X(x+4.2),g,8.2]:[X(23.6),X(28.6),g,8.1]);for(const x of BAYS)hs.push([X(x),X(x+3.3),9.5,13.4]);paint();bake(true,()=>wall(F,0,L,g,13.4,0,[...hs,...shop]));
  group(F,X,...gr,[[10,11.8],[12.8,17.4],[18.4,20.2]],10.9,8.8,8.1,5.55);
  const U=wing(E,8.7,y9,Array.from({length:25},(_,k)=>10.95+2.715*k),12.5,19.5,[2.2,2.2]);
  // brown strip window and the tall bays run through both stretches of wall
  const pane=(a,b,y0,y1,d,fn)=>fn(y0<13.4?F:U.F,y0<13.4?X:U.X);
  for(const[S,Y,y0,y1]of[[F,X,7,13.4],[U.F,U.X,13.35,15.7]]){paint(.92);rev(S,Y(21.72),Y(22.42),y0,y1,0,.2,S===F?'lrb':'lrt');mt(MAT.PLAIN,[52,38,32]);B.panel(S,Y(21.72),Y(22.42),y0,y1,-.2)}
  for(const x of BAYS){for(const[S,Y,y0,y1]of[[F,X,9.5,13.4],[U.F,U.X,13.4,15.55]]){paint(.93);rev(S,Y(x),Y(x+3.3),y0,y1,0,.3,S===F?'lrb':'lrt');const Lg=[[0,.86],[1.24,2.06],[2.44,3.3]];for(const[a,b]of Lg){if(S===F){win(S,Y(x+a),Y(x+b),9.5,11.1,-.3,DARK,[.35],[]);flutes(S,Y(x+a),Y(x+b),11.1,12.2,-.35,-.22,.15);win(S,Y(x+a),Y(x+b),12.2,13.4,-.3,DARK,[.5],[])}else win(S,Y(x+a),Y(x+b),13.35,15.55,-.3,DARK,[.3,.68],[])}
      for(const[a,b]of[[.86,1.24],[2.06,2.44]]){paint(.98);B.box(S,Y(x+a),Y(x+b),S===F?y0:13.35,y1,-.35,-.06,'flr');hi(()=>{paint(.84);const n=Math.round((y1-y0)/.42);for(let i=0;i<n;i++){const h=y0+(i+.15)*(y1-y0)/n,p=Y(x+a)+.05,q=Y(x+b)-.05,m=(p+q)/2;B.q(S,[p,h,-.05],[m,h+.2,-.03],[m,h+.29,-.03],[p,h+.09,-.05],[0,.2,1]);B.q(S,[m,h+.2,-.03],[q,h,-.05],[q,h+.09,-.05],[m,h+.29,-.03],[0,.2,1])}})}}
    // the little strip of wall between the two stretches
    }
  // street level
  for(const[i,o]of shop.entries()){const gr_=ctx.GH(...E(o[0]+7.2+2,1)),[a,b]=o,top=o[3];if(!i){paint(.9);rev(F,a,b,g,top,0,2.4,'lrt');paint(.85);B.panel(F,a,b,g,top,-2.4);for(let k=0;k<3;k++)gl(F,a+.5+k*1.35,a+1.8+k*1.35,gr_+.1,gr_+2.3,-2.35,4,[190,200,196]);mt(MAT.PLAIN,GREEN);B.box(F,a,b,g,gr_+.08,-2.4,0,'t');ctx.glow.push([...E(26.1,-1),7.6,.7]);continue}
    paint(.9);rev(F,a,b,g,top,0,.35,'lrt');mt(MAT.PLAIN,GREEN);B.box(F,a,b,g,gr_+.5,-.5,-.2,'ft');if(i===1||i===6)gl(F,a+.03,b-.03,gr_+.5,7.45,-.3,8,[40,44,44]);else{mt(MAT.PLAIN,[176,206,210]);B.panel(F,a,b,gr_+.5,7.45,-.3);mt(MAT.PLAIN,[120,34,38]);B.panel(F,a,b,gr_+1.0,gr_+1.12,-.296)}mt(MAT.PLAIN,[74,62,58]);B.box(F,a,b,7.45,top,-.4,-.25,'fb');hi(()=>{mt(MAT.PLAIN,[40,34,32]);for(let k=0;k<5;k++)B.panel(F,a,b,7.52+k*.13,7.58+k*.13,-.245)});ctx.glow.push([...E(o[0]+9.5,.3),7.2,.35])}
  mt(MAT.PLAIN,GREEN);let s=0;for(const o of[[X(9.9),X(20.3)],...shop]){if(o[0]>s+.05){const gg=ctx.GH(...E((s+o[0])/2+7.2,1));B.box(F,s,o[0],g,gg+.42,0,.04,'flrt')}s=o[1]}B.box(F,s,X(y9-1.6),g,ctx.GH(...E(76,1))+.42,0,.04,'flrt');
  for(const c of[10.95,13.665,16.38,19.1])quad(F,X(c),12.83);rail(E,8.8,14.8,1.3);rail(E,14.8,20.8,1.3);
  {const R=lit([E(y9,-4.4),E(y9,-12.5)],g,13.4,.9);paint(.94);bake(true,()=>wall(R,0,R.L,g,13.4))}}
// plainer wing of about 1960 towards Semley Place
function west(){const g=foot(-1812,-1996,.6),L=W.L,T=26.4,F=lit([W(0),W(L)],g,T,.5),n=8,w=L/n,DP=13.2,hs=[];const ent=4;for(let i=0;i<n;i++){const a=i*w+.32,b=(i+1)*w-.32;hs.push([a,b,g,i===ent?7.9:7.85],[a,b,9.25,10.8])}mt(MAT.CONCRETE,SLAB);bake(true,()=>wall(F,0,L,g,T,0,hs));
  for(let i=0;i<n;i++){const a=i*w+.32,b=(i+1)*w-.32,y=ctx.GH(...W((a+b)/2,1));mt(MAT.PLAIN,[120,124,130]);rev(F,a,b,g,7.85,0,.35,'lrt');rev(F,a,b,9.25,10.8,0,.3);if(i!==ent){for(let k=0;k<4;k++){const p=a+(b-a)*k/4,q=a+(b-a)*(k+1)/4;gl(F,p+.03,q-.03,y+.55,7.3,-.33,4,[120,126,128]);gl(F,p+.03,q-.03,7.33,7.85,-.33,4,[120,126,128])}mt(MAT.PLAIN,[126,130,132]);B.box(F,a,b,g,y+.55,-.4,-.2,'ft')}else{paint(1.05);B.box(F,a,a+2,g,7.9,-1.8,0,'flr');B.box(F,b-2,b,g,7.9,-1.8,0,'flr');for(let k=0;k<3;k++)gl(F,a+2+k*(b-a-4)/3,a+2+(k+1)*(b-a-4)/3,y+.15,7.7,-1.7,4,[196,206,204]);ctx.glow.push([...W((a+b)/2,-.8),7.5,.5])}
    if(i===ent){mt(MAT.PLAIN,[108,106,104]);B.panel(F,a,b,9.25,10.8,-.12)}else for(let k=0;k<4;k++)gl(F,a+(b-a)*k/4+.02,a+(b-a)*(k+1)/4-.02,9.25,10.8,-.28,4,[150,154,156]);
    mt(MAT.PLAIN,i===ent?[226,222,212]:SPAN);B.box(F,a-.32,b+.32,7.85,9.25,0,.06,'flrtb');mt(MAT.BRICK,[58,58,62]);B.box(F,a-.64,a,g,10.8,0,.04,'flr')}
  mt(MAT.CONCRETE,SLAB);bake(true,()=>B.box(F,0,L,10.85,12.55,0,.14,'flrtb'));
  // light metal curtain wall, four storeys
  for(let q=0;q<4;q++){const y=12.6+q*3.38,m=Math.round(L/1.34);mt(MAT.PLAIN,[128,140,146]);B.panel(F,.2,L-.2,y+2.3,y+3.34,.1);for(let i=0;i<m;i++){const a=.2+(L-.4)*i/m,b=.2+(L-.4)*(i+1)/m;gl(F,a+.03,b-.03,y+.05,y+2.28,.1,4,[186,192,192],{})}}
  mt(MAT.PLAIN,[190,194,192]);big(()=>{const m=Math.round(L/1.34);for(let i=0;i<=m;i++){const s=.2+(L-.4)*i/m;B.box(F,s-.03,s+.03,12.6,T-.3,.08,.19,'flr')}});for(let q=0;q<5;q++)B.box(F,0,L,12.55+q*3.38,12.64+q*3.38,.08,.2,'ftb');mt(MAT.CONCRETE,SLAB,.95);B.box(F,0,L,T-.35,T+.15,-.4,.22,'flrtb');
  const c=[W(0),W(L),W(L,-DP),W(0,-DP)];mt(MAT.LEAD,CAP);bake(true,()=>flat(c,T-.1));for(const[p,q]of[[1,2],[2,3],[3,0]]){const S=lit([c[p],c[q]],g,T+.1,.8),h=[];if(p===2)for(let r=0;r<6;r++)for(let i=0;i<24;i++)h.push([.6+i*2.65,2.6+i*2.65,6.3+r*3.38,7.9+r*3.38]);mt(MAT.BRICK,[168,150,128]);bake(true,()=>wall(S,0,S.L,g,T+.1,0,h));for(const o of h){if(!low)rev(S,...o,0,.1,'lb');gl(S,...o,-.1,3,[200,202,198])}}
  mt(MAT.CONCRETE,[170,166,156]);bake(true,()=>{for(const[s,w2,h]of[[18,7,2.6],[46,5,2.2]]){const S=new Frame([W(s,-4),W(s+w2,-4)]);S.R=null;B.box(S,0,w2,T-.1,T+h,-5,0,'flrt');const Q=new Frame([W(s+w2,-9),W(s,-9)]);Q.R=null;B.panel(Q,0,w2,T-.1,T+h,0)}})}
// coaches stand under the sheds and in the open yard
function coach(x,y,hd,col,k){const c=cos(hd),s=sin(hd),g=ctx.GH(x,y),p=(a,b)=>[x+c*a-s*b,y+s*a+c*b],L=6.1,w=1.26,side=(a,b,i)=>{const F=new Frame([a,b]);F.R=null;const l=F.L,end=i%2;mt(MAT.PLAIN,col);B.panel(F,0,l,g+.38,g+1.5,0);B.panel(F,0,l,g+3.0,g+3.55,0);mt(MAT.PLAIN,[22,26,30]);B.panel(F,0,l,g+(end?1.2:1.5),g+3.0,.006);if(!end){mt(MAT.PLAIN,k);B.panel(F,.4,l*.45,g+.75,g+1.3,.008);mt(MAT.PLAIN,[20,20,20]);for(const q of[i?2.9:2.7,i?9.5:9.3]){fill(F,ring(q,g+.5,.56),.01);mt(MAT.PLAIN,[120,122,124]);fill(F,ring(q,g+.5,.28),.014);mt(MAT.PLAIN,[20,20,20])}hi(()=>{mt(MAT.PLAIN,[60,64,68]);for(let q=1;q<8;q++)B.panel(F,l*q/8-.02,l*q/8+.02,g+1.5,g+3,.01)})}else big(()=>{mt(MAT.PLAIN,[240,236,214]);for(const q of[.18,l-.5])B.panel(F,q,q+.32,g+.7,g+.95,.01)})};
  const q=[p(-L,-w),p(L,-w),p(L,w),p(-L,w)];side(q[0],q[1],0);side(q[1],q[2],1);side(q[2],q[3],2);side(q[3],q[0],3);mt(MAT.PLAIN,col);flat(q,g+3.55);mt(MAT.PLAIN,[14,14,14]);flat(q,g+.38,-1);ctx.colliders.push(['w',...q[0],...q[1]],['w',...q[1],...q[2]],['w',...q[2],...q[3]],['w',...q[3],...q[0]])}
// flat shed on posts: outline runs clockwise seen from above so that the edges face out
function shed(pts,h,t,posts){mt(MAT.LEAD,[132,134,132]);bake(true,()=>flat(pts,h));mt(MAT.STUCCO,CREAM,.92);bake(true,()=>flat(pts,h-t,-1));mt(MAT.ASPHALT,[92,92,90]);B.poly(pts,[],(x,y)=>ctx.GH(x,y)-.02,1,ctx.triF);for(let i=0;i<pts.length;i++){const F=new Frame([pts[i],pts[(i+1)%pts.length]]);F.R=null;B.box(F,0,F.L,h-t,h+.12,-.2,0,'ft');hi(()=>{mt(MAT.PLAIN,GREEN);B.box(F,0,F.L,h-t,h-t+.16,0,.02,'f')})}mt(MAT.PLAIN,[214,212,200]);for(const[x,y]of posts){const g=ctx.GH(x,y)-.1;B.lathe(x,y,[[.16,g],[.16,h-t]],8);ctx.colliders.push([x,y,.2])}}
function yard(){const A=[[-1874.53,-1931.53],[-1868.87,-1922.19],[-1864.34,-1914.7],[-1856.79,-1902.24],[-1895.77,-1878.74],[-1913.51,-1908.04],[-1901.16,-1915.49]].reverse();const ar=A.reduce((t,p,i)=>{const q=A[(i+1)%A.length];return t+p[0]*q[1]-q[0]*p[1]},0);if(ar<0)A.reverse();const g=ctx.GH(-1870,-1918),h=g+7.4;
  const a=[-1856.79,-1902.24],u=[-.8567,.5159],v=[-.5159,-.8567],posts=[];for(let i=0;i<5;i++)for(let j=0;j<3;j++)posts.push([a[0]+u[0]*(2+i*10)+v[0]*(2+j*14.5),a[1]+u[1]*(2+i*10)+v[1]*(2+j*14.5)]);shed(A,h,.9,posts.filter(p=>inP(p,A)));big(()=>{for(let i=0;i<4;i++)for(let j=0;j<2;j++){const p=(s,t)=>[a[0]+u[0]*(6+i*9.5+s)+v[0]*(5+j*14+t),a[1]+u[1]*(6+i*9.5+s)+v[1]*(5+j*14+t)],q=[p(0,0),p(6.5,0),p(6.5,7),p(0,7)];if(q.every(k=>inP(k,A))){mt(MAT.PLAIN,[176,192,196]);flat(q,h+.3);mt(MAT.PLAIN,[190,190,186]);for(let k=0;k<4;k++){const F=new Frame([q[(k+1)%4],q[k]]);F.R=null;B.panel(F,0,F.L,h,h+.3,0)}}}});
  // glazed concourse roof between the two wings
  const c0=[-1850.84,-1895.38],c1=[-1861.08,-1916.54],c2=[-1797.87,-1946.98],c3=[-1788.84,-1931.96],Q=[c0,c1,c2,c3],eh=g+5.4,rh=g+8.2,m=(p,q,t=.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],r0=m(c0,c1),r1=m(c3,c2);
  const S=new Frame([c1,c2]);S.R=null;const Ls=S.L;mt(MAT.STUCCO,CREAM,.95);B.box(S,0,Ls,eh-.7,eh+.1,-.25,0,'ftb');for(let i=0;i<12;i++){const p=Ls*i/12,q=Ls*(i+1)/12,y=ctx.GH(...m(c1,c2,(i+.5)/12));gl(S,p+.15,q-.15,y+.05,eh-.7,-.15,i%3===1?5:4,[200,206,204]);mt(MAT.STUCCO,CREAM,.95);B.box(S,p-.15,p+.15,y-.3,eh,-.25,.03,'flr')}ctx.colliders.push(['w',...c1,...c2]);
  const slope=(p,q,r,s)=>{const n=low?8:24;const F=new Frame([p,q]);for(let i=0;i<n;i++){const t=i/n,t2=(i+1)/n,A1=m(p,q,t),B1=m(p,q,t2),C1_=m(s,r,t2),D1=m(s,r,t),W1=(o,h)=>B.v(o[0],o[1],h,F.nx*.6,F.ny*.6,.8,0,0,.0005,.0005,1);mt(MAT.PLAIN,i%2?[150,166,170]:[158,173,176]);const I=[W1(A1,eh),W1(B1,eh),W1(C1_,rh),W1(D1,rh)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}};slope(c1,c2,r1,r0);slope(c3,c0,r0,r1);
  {const F=new Frame([c0,c1]);F.R=null;mt(MAT.STUCCO,CREAM,.95);const y=ctx.GH(...c1)-.3,L=F.L;B.panel(F,0,L,y,eh,0);fill(F,[[0,eh],[L,eh],[L/2,rh]],0)}
  mt(MAT.YORK,[150,148,140]);B.poly([c0,c1,c2,c3],[],(x,y)=>ctx.GH(x,y)-.03,1,ctx.triF);
  // parking bays nose in to the concourse
  const t=[(c2[0]-c1[0])/Ls,(c2[1]-c1[1])/Ls],o=[t[1],-t[0]],cols=[[[236,236,234],[200,40,48]],[[232,232,236],[30,70,160]],[[28,92,70],[230,226,200]],[[238,238,236],[30,70,160]],[[238,238,234],[200,40,48]]];[[9,0],[20,1],[31,2],[46.5,3],[57,4]].forEach(([s,k])=>{const z=Math.atan2(-o[1],-o[0]);coach(c1[0]+t[0]*s+o[0]*8.6,c1[1]+t[1]*s+o[1]*8.6,z,...cols[k])});
  const k=[a[0]+u[0]*17+v[0]*9,a[1]+u[1]*17+v[1]*9];coach(k[0],k[1],Math.atan2(u[1],u[0]),...cols[3]);coach(k[0]+v[0]*12,k[1]+v[1]*12,Math.atan2(u[1],u[0]),...cols[0]);
  // low buildings towards Semley Place, and the strip north of the Elizabeth Street wing
  const low1=[[-1840.63,-2011.84],[-1832.92,-2000.38],[-1838.62,-1996.56],[-1846.17,-1991.51],[-1855.54,-1985.22],[-1863.64,-1996.46],[-1853.59,-2003.32],[-1846,-2008.24]];block(low1,9.5,MAT.BRICK,[160,128,100],3);block([[-1917.05,-1905.9],[-1913.53,-1908.03],[-1895.77,-1878.72],[-1856.77,-1902.25],[-1854.76,-1903.43],[-1850.86,-1895.37],[-1853.57,-1894.07],[-1855.44,-1897.57],[-1878.5,-1885.06],[-1895.27,-1875.2]],5,MAT.STUCCO,CREAM,1);block([[-1864.32,-1914.71],[-1861.1,-1916.53],[-1854.77,-1903.45],[-1856.77,-1902.25]],5.6,MAT.STUCCO,CREAM,1)}
// paving carried in to the foot of the walls at the level of the street: the survey's ground sinks into the railed areas there
function apron(A,s0,s1,d0,d1,n,far=4.5){mt(MAT.YORK,[150,148,140]);const Y=s=>ctx.GH(...A(s,far))-.06,V=(s,d,h,nx=0,ny=0,nh=1)=>{const q=A(s,d);return B.v(q[0],q[1],h,nx,ny,nh,q[0],q[1],.0005,.0005,1)};for(let i=0;i<n;i++){const a=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n,p=[V(a,d1,Y(a)),V(b,d1,Y(b)),V(b,d0,Y(b)),V(a,d0,Y(a))];B.tri(p[0],p[1],p[2]);B.tri(p[0],p[2],p[3])}}
const inP=(p,A)=>{let c=false;for(let i=0,j=A.length-1;i<A.length;j=i++)if((A[i][1]>p[1])!==(A[j][1]>p[1])&&p[0]<(A[j][0]-A[i][0])*(p[1]-A[i][1])/(A[j][1]-A[i][1])+A[i][0])c=!c;return c};
function block(pts,h,m,col,fl){const ar=pts.reduce((t,p,i)=>{const q=pts[(i+1)%pts.length];return t+p[0]*q[1]-q[0]*p[1]},0);if(ar<0)pts=pts.slice().reverse();const g=ctx.GH(...pts[0]),T=g+h;for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],F=lit([a,b],g-.5,T+.1,1),hs=[],n=Math.floor(F.L/2.8);for(let r=0;r<fl;r++)for(let k=0;k<n;k++){const c=F.L*(k+.5)/n;hs.push([c-.7,c+.7,g+.9+r*3.1,g+2.5+r*3.1])}mt(m,col);bake(true,()=>wall(F,0,F.L,g-.5,T,0,hs));for(const o of hs){if(!low)rev(F,...o,0,.12,'lrb');gl(F,...o,-.12,3,[206,206,200])}mt(MAT.STUCCO,CREAM,.9);B.box(F,0,F.L,T-.1,T+.1,-.3,.05,'ftb');ctx.colliders.push(['w',...a,...b])}mt(MAT.LEAD,CAP);bake(true,()=>flat(pts,T))}
const SITE=[[-1771.31,-1928.89],[-1773.98,-1918.33],E(78.86),E(78.86,-12.5),[-1856.79,-1902.24],[-1895.77,-1878.74],[-1913.51,-1908.04],[-1874.53,-1931.53],[-1861.08,-1916.54],[-1797.87,-1946.98],[-1805.52,-1959.68],[-1838.62,-1996.56],[-1855.54,-1985.22],[-1863.64,-1996.46],[-1840.63,-2011.84],[-1830.21,-2020.31],[-1794.38,-1967.14]];
const near=(p,e=.6)=>inP(p,SITE)||SITE.some((a,i)=>{const b=SITE[(i+1)%SITE.length],l=hyp(b[0]-a[0],b[1]-a[1])||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/l/l));return hyp(p[0]-a[0]-(b[0]-a[0])*t,p[1]-a[1]-(b[1]-a[1])*t)<e});
export function plan(c){const D=c.D;if(D.pt?.post_box)D.pt.post_box=D.pt.post_box.filter(p=>!near(p,4.5));for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='coachstn';if(D.pt?.tree){const k=D.pt.tree.map(t=>!near(t,1));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}for(const k of['person','lamp','bench','car','bin','cab','bike','bus'])if(c.inst?.[k])c.inst[k]=c.inst[k].filter(q=>!near(q,1));if(D.fence)D.fence=D.fence.filter(f=>!f[1].some(p=>near(p,0)))}
function pillar(x,y){const g=ctx.GH(x,y)-.05,c=[178,26,30];for(const e of[-.2,.2])for(const[col,pr]of[[[18,18,18],[[.25,g],[.25,g+.2],[.23,g+.22]]],[c,[[.22,g+.2],[.22,g+1.22],[.28,g+1.26],[.28,g+1.36],[.2,g+1.44],[0,g+1.48]]]]){mt(MAT.PLAIN,col);B.lathe(x+.52*e*2*.5,y+.86*e*2*.5,pr,12)}ctx.colliders.push([x,y,.45])}
export function build(c){ctx=c;B=c.B;low=!!B.low;B.R=null;B.flag=0;B.ao=1;B.emis=0;B.p2=0;seed=3;
  B.sel(...P(20,-4),'hero');bpr();wing(P,-.3,39.3,Array.from({length:14},(_,k)=>35.83-2.69*k).reverse(),13.4,0,[1,3.4],1);mt(MAT.STUCCO,CREAM,.95);for(const[A,s,w,d]of[[P,6,5,-9],[E,70,5,-8.5]]){const F=new Frame([A(s,d+4),A(s+w,d+4)]),Q=new Frame([A(s+w,d),A(s,d)]);F.R=Q.R=null;bake(true,()=>{B.box(F,0,w,AT,AT+2.3,-4,0,'flrt');B.panel(Q,0,w,AT,AT+2.3,0)})}B.sel(...K(5,-4),'hero');apron(P,-.3,44.4,-.1,3.6,12);apron(K,-.5,11.4,-2.3,3.6,6);apron(E,-.3,79,-.1,1.6,20,3);corner();tower();pillar(...P(37.2,4.3));B.sel(...E(40,-4),'hero');elizabeth();B.sel(...W(32,-4),'hero');west();B.sel(-1850,-1925,'hero');yard();
  const q=[W(0),W(W.L),P(0),P(39.2),C0,K(1.9,-1.7),K(8.5,-1.7),C1,E(23.6),E(23.6,-2.3),E(28.6,-2.3),E(28.6),E(78.86),E(78.86,-12.5),[-1850.84,-1895.38],[-1861.08,-1916.54]];for(let i=0;i<q.length-1;i++)c.colliders.push(['w',...q[i],...q[i+1]]);for(const[a,b]of[[[-1797.87,-1946.98],W(W.L,-13.2)],[W(W.L,-13.2),W(0,-13.2)]])c.colliders.push(['w',...a,...b])}
