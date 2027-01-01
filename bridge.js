import{bikes}from'./cycle.js?v=89b7047f';
// Waterloo Bridge, joined to Lancaster Place, and the boats and piers moored beside it.
import{MAT,Frame,rng}from'./builder.js?v=89b7047f';
const A=[306.7,26.1],TX=Math.sin(150.91*Math.PI/180),TY=Math.cos(150.91*Math.PI/180),NX=TY,NY=-TX,W=12.5,TOP=14.5,S0=-34,S1=520; // s runs south from the north abutment, d is + to the west
export const bridgePt=(s,d)=>[A[0]+TX*s+NX*d,A[1]+TY*s+NY*d];
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
// height of the deck at a point, or null when it is not on the bridge
export function deck(x,y,raw){const u=x-A[0],v=y-A[1],s=u*TX+v*TY,d=u*NX+v*NY;if(s<S0-.02||s>S1+.02||Math.abs(d)>W+.02)return null;const k=ease((s-S0)/16);return{s,d,h:(raw(x,y)*(1-k)+TOP*k)+(Math.abs(d)>8.9?.12*k:-.1*(1-k))}}
export const DECK={TOP,W,S0,S1};
export function bridge(ctx){
  const{B,raw,D}=ctx,set=(m,c,f=0,e=0)=>{B.m=m;B.c=c;B.flag=f;B.emis=e},F=new Frame([A,bridgePt(1,0)]);F.R=null;F.L=S1;B.ao=1;B.bake=false;
  const ST=[206,203,194],DK=[176,173,164],H=(s,d)=>{const p=bridgePt(s,d);return deck(p[0],p[1],raw).h};
  const cell=s=>{const p=bridgePt(s,0);B.sel(p[0],p[1],'hero')};
  // roadway and footways; the approach is gridded because it blends into Lancaster Place
  const lt=s=>.62+.38*ease((s+34)/40),strip=(d0,d1,m,c)=>{for(let s=S0;s<S1;){const e=s<-16?s+3:Math.min(S1,s<380?s+36.5:S1);cell((s+e)/2);set(m,c);const y=(q,d)=>H(q,d===d0?d0+.01:d1-.01)+(s<-16?.02:0);B.q(F,[s,y(s,d1),d1],[e,y(e,d1),d1],[e,y(e,d0),d0],[s,y(s,d0),d0],[0,1,0],'t',[lt(s),lt(e),lt(e),lt(s)]);s=e}};
  for(const[a,b]of[[-8.9,-4.5],[-4.5,0],[0,4.5],[4.5,8.9]])strip(a,b,MAT.ASPHALT,[80,81,84]);strip(8.9,12.2,MAT.YORK,[172,164,150]);strip(-12.2,-8.9,MAT.YORK,[172,164,150]);
  const len=(s0,s1,f)=>{for(let s=s0;s<s1-.01;){const e=Math.min(s1,s+73);cell((s+e)/2);f(s,e);s=e}};
  len(-18,S1,(s,e)=>{for(const k of[-1,1]){const d=(a,b)=>k>0?[a,b]:[-b,-a];set(MAT.PLAIN,[150,148,144]);B.box(F,s,e,TOP-.02,TOP+.13,...d(8.75,8.95),k>0?'tb':'ft');if(k>0)B.q(F,[s,TOP-.02,8.75],[e,TOP-.02,8.75],[e,TOP+.13,8.75],[s,TOP+.13,8.75],[0,0,-1])}});
  const back=(s,e,h0,h1,d)=>B.q(F,[s,h0,d],[e,h0,d],[e,h1,d],[s,h1,d],[0,0,-1]);
  // parapet: a low Portland plinth with a steel rail on it
  len(-26,S1,(s,e)=>{for(const k of[-1,1]){const lo=k>0?12.15:-12.5,hi=k>0?12.5:-12.15,h0=s<-17?9:TOP-.2;set(MAT.PLAIN,ST);B.box(F,s,e,h0,TOP+.72,lo,hi,'ftlr');back(s,e,h0,TOP+.72,lo);
      set(MAT.PLAIN,[120,124,126]);const m=(lo+hi)/2;B.box(F,s,e,TOP+1.1,TOP+1.17,m-.05,m+.05,'ftb');back(s,e,TOP+1.1,TOP+1.17,m-.05);if(s<380)for(let q=s+.4;q<e;q+=B.low?4.9:2.43)B.box(F,q,q+.05,TOP+.72,TOP+1.1,m-.03,m+.03,'flr'),back(q,q+.05,TOP+.72,TOP+1.1,m-.03)}});
  // face of the deck above the arches
  len(-24,S1,(s,e)=>{set(MAT.PLAIN,ST);for(const k of[-1,1]){const o=12.72*k,i=12.4*k;B.box(F,s,e,TOP-.55,TOP-.12,Math.min(o,i),Math.max(o,i),'ftb');back(s,e,TOP-.55,TOP-.12,Math.min(o,i))}});
  // north abutment, five shallow river spans, then the South Bank viaduct
  const S=[14,87,160,233,306,379];cell(0);set(MAT.ASHLAR,[190,186,176]);B.box(F,-24,S[0],-1,TOP-.3,-12.4,12.4,'fr');back(-24,S[0],-1,TOP-.3,-12.4);
  cell(400);B.box(F,S[5],S1,2,TOP-.3,-12.4,12.4,'fl');back(S[5],S1,2,TOP-.3,-12.4);
  const N=B.low?10:18,crown=TOP-1.25,ar=t=>crown-6.6*Math.pow(Math.abs(t*2-1),2.3);
  for(let i=0;i<5;i++){const a=S[i],l=S[i+1]-a;for(let j=0;j<N;j++){const t0=j/N,t1=(j+1)/N,s0=a+l*t0,s1=a+l*t1,h0=ar(t0),h1=ar(t1);cell(a+l/2);set(MAT.PLAIN,ST);
      B.q(F,[s0,h0,12.4],[s1,h1,12.4],[s1,TOP-.5,12.4],[s0,TOP-.5,12.4],[0,0,1]);B.q(F,[s0,h0,-12.4],[s1,h1,-12.4],[s1,TOP-.5,-12.4],[s0,TOP-.5,-12.4],[0,0,-1]);
      // twin box beams with a gap between, dark under the deck
      const n=[(h1-h0),-(s1-s0),0],q=Math.hypot(n[0],n[1]);n[0]/=q;n[1]/=q;set(MAT.PLAIN,DK);for(const[u,v]of[[-12.4,-4.6],[4.6,12.4]])B.q(F,[s0,h0,u],[s1,h1,u],[s1,h1,v],[s0,h0,v],n,'t',[.55,.55,.55,.55]);
      set(MAT.PLAIN,[120,118,112]);B.q(F,[s0,TOP-.9,-4.6],[s1,TOP-.9,-4.6],[s1,TOP-.9,4.6],[s0,TOP-.9,4.6],[0,-1,0],'t',[.3,.3,.3,.3]);for(const k of[-1,1])B.q(F,[s0,h0,4.6*k],[s1,h1,4.6*k],[s1,TOP-.9,4.6*k],[s0,TOP-.9,4.6*k],[0,0,-k],'f',[.4,.4,.3,.3])}}
  for(let i=1;i<5;i++){cell(S[i]);set(MAT.ASHLAR,[176,172,164]);B.box(F,S[i]-1.7,S[i]+1.7,-1,crown-6.4,-12.9,12.9,'flrt');back(S[i]-1.7,S[i]+1.7,-1,crown-6.4,-12.9);set(MAT.PLAIN,[150,147,140]);B.box(F,S[i]-3,S[i]+3,-1,2.1,-15,15,'flrt');back(S[i]-3,S[i]+3,-1,2.1,-15)}
  // lane lines
  const line=(d,w,on,off,c)=>{for(let s=-14;s<S1-4;s+=on+off){const p=bridgePt(s,0);if(s>390)break;B.sel(p[0],p[1],'marks');set(MAT.PLAIN,c);B.q(F,[s,TOP+.012,d+w],[s+on,TOP+.012,d+w],[s+on,TOP+.012,d-w],[s,TOP+.012,d-w],[0,1,0],'t')}};
  const w=[214,214,206];line(.16,.05,24,0,w);line(-.16,.05,24,0,w);line(3.35,.06,2,4,w);line(-3.35,.06,2,4,w);line(6.72,.12,24,0,w);line(-6.72,.12,24,0,w);{const L=[];for(let s=6;s<380;s+=30)for(const k of[-1,1]){const p=bridgePt(s,k*7.7);L.push([p[0],p[1],151+(k>0?180:0)])}bikes(ctx,L,()=>TOP+.014)}line(8.45,.05,24,0,[206,164,52]);line(-8.45,.05,24,0,[206,164,52]);
  boats(ctx,set)
}
const SHIPS=[
  [[[16.2,-560.8],[5.6,-623.2],[-10.6,-620.5],[0,-558]],4.6,[24,26,30],{two:1,fun:[196,60,40],mast:[-.36,.36]}],
  [[[670.7,89.7],[753.4,98.5],[754.5,88.5],[671.8,79.7]],5,[228,230,230],{two:1,fun:[206,176,96],mast:[-.3,.2]}],
  [[[517.3,60.3],[543,67.5],[544.7,61.4],[519,54.2]],2.6,[30,60,50],{}],[[[596.2,67.5],[555.9,58.1],[554.5,64.1],[594.8,73.5]],2,[60,64,70],{}]];
// what stands on the deck: added after the street props are placed
export function bridgeProps(ctx,O){
  const r=rng(1945);for(const k in O)O[k]=O[k].filter(v=>{const q=deck(v[0],v[1],ctx.raw);return!q||q.s<-10});
  ctx.colliders.splice(0,ctx.colliders.length,...ctx.colliders.filter(c=>{if(c[0]==='w')return true;const q=deck(c[0],c[1],ctx.raw);return!q||q.s<-10}));
  const S=151,put=(k,s,d,h)=>{const p=bridgePt(s,d);O[k].push([p[0],p[1],h,1]);ctx.colliders.push([p[0],p[1],k==='bus'?2.2:1.5])};
  put('bus',150,-5.1,S);put('cab',122,-1.75,S);put('car',196,-1.75,S);put('bus',268,-5.1,S);put('bus',96,5.1,S+180);put('cab',64,1.75,S+180);put('car',178,1.75,S+180);put('cab',236,5.1,S+180);put('bus',318,5.1,S+180);
  for(let s=8;s<380;s+=36.5)for(const d of[-9.35,9.35]){const p=bridgePt(s,d);O.lamp.push([p[0],p[1],S+90,0]);ctx.colliders.push([p[0],p[1],.25])}
  for(let i=0;i<34;i++){const s=4+r()*330,d=(r()<.5?-1:1)*(10+r()*1.5),p=bridgePt(s,d);O.person.push([p[0],p[1],(r()<.5?S:S+180)+(r()-.5)*10,.93+r()*.12,Math.floor(r()*5)])}
}
function boats(ctx,set){
  const{B,D}=ctx,WL=.9;
  const hull=(c,ux,uy,l,w,h,col,n=9)=>{ // pointed at both ends of the long axis, flared slightly
    const P=(t,k,z)=>{const e=Math.abs(t),b=e<.62?1:Math.sqrt(Math.max(0,1-((e-.62)/.38)**2)),f=.82+.18*z/h;return[c[0]+ux*t*l/2-uy*k*w/2*b*f,c[1]+uy*t*l/2+ux*k*w/2*b*f]};
    for(const k of[-1,1])for(let i=0;i<n;i++){const t0=-1+2*i/n,t1=-1+2*(i+1)/n,a=k>0?t1:t0,b=k>0?t0:t1,G=new Frame([P(a,k,0),P(b,k,0)]);set(MAT.PLAIN,[120,40,34]);const quad=(z0,z1)=>{const p=[P(a,k,z0),P(b,k,z0),P(b,k,z1),P(a,k,z1)],z=[z0,z0,z1,z1],id=p.map((q,j)=>B.v(q[0],q[1],WL+z[j],G.nx,G.ny,.05,j,z[j],0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};quad(-.6,.25);set(MAT.PLAIN,col);quad(.25,h);set(MAT.PLAIN,[150,140,122]);const m0=P(a,0,h),m1=P(b,0,h),q=[P(a,k,h),P(b,k,h),m1,m0].map(q=>B.v(q[0],q[1],WL+h-.12,0,0,1,q[0],q[1],0,0,1));B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}};
  const box=(c,ux,uy,t0,t1,w,h0,h1,col,f=0,e=0)=>{const p=(t,k)=>[c[0]+ux*t-uy*k,c[1]+uy*t+ux*k],q=[p(t0,-w/2),p(t1,-w/2),p(t1,w/2),p(t0,w/2),p(t0,-w/2)];set(MAT.PLAIN,col,f,e);for(let i=0;i<4;i++){const G=new Frame([q[i],q[i+1]]);G.R=null;B.box(G,0,G.L,h0,h1,-.1,0,'f')}const id=q.slice(0,4).map(v=>B.v(v[0],v[1],h1,0,0,1,v[0],v[1],0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};
  const WH=[232,234,234],GL=[40,50,58];
  const cab=(c,ux,uy,t0,t1,w,h,H,roof=WH)=>{box(c,ux,uy,t0,t1,w,h,h+.9,WH);box(c,ux,uy,t0+.05,t1-.05,w-.1,h+.9,h+H-.35,GL);for(let t=t0;t<=t1+.01;t+=Math.max(2.2,(t1-t0)/8))box(c,ux,uy,Math.min(t,t1-.16),Math.min(t,t1-.16)+.16,w+.02,h+.9,h+H-.35,WH);box(c,ux,uy,t0-.25,t1+.25,w+.5,h+H-.35,h+H,roof)};
  const ship=(c,ux,uy,l,w,h,hull_,o={})=>{B.sel(c[0],c[1],'hero');hull(c,ux,uy,l,w,h,hull_);const d=WL+h-.12;cab(c,ux,uy,-l*.3,l*.24,w*.66,d,2.5);if(o.two)cab(c,ux,uy,-l*.16,l*.14,w*.5,d+2.5,2.4);if(o.fun){const p=[c[0]-ux*l*.04,c[1]-uy*l*.04];set(MAT.PLAIN,o.fun);B.lathe(p[0],p[1],[[w*.13,d+2.4],[w*.13,d+6.6],[w*.14,d+6.7],[0,d+6.7]],10)}for(const t of o.mast||[]){set(MAT.PLAIN,[70,72,74]);B.lathe(c[0]+ux*l*t,c[1]+uy*l*t,[[.14,d],[.07,d+11],[0,d+11]],6)}};
  const ax=q=>{const a=Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),b=Math.hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]),[p,r,l,w]=a>b?[q[0],q[1],a,b]:[q[1],q[2],b,a];return[[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2],(r[0]-p[0])/l,(r[1]-p[1])/l,l,w]};
  for(const[n,q]of D.boats||[]){const[c,ux,uy,l,w]=ax(q);B.sel(c[0],c[1],'hero');
    const W2=Math.min(w,12);box(c,ux,uy,-l/2,l/2,W2,WL-.5,WL+.9,[74,78,82]);
    if(/Lifeboat/.test(n)){cab(c,ux,uy,-l*.4,l*.12,W2*.55,WL+.9,3.3,[30,60,120]);cab(c,ux,uy,-l*.3,-l*.02,W2*.42,WL+4.2,2.6,[30,60,120]);for(const[t,k]of[[.3,.72],[-.08,.78]])ship([c[0]+ux*l*t-uy*W2*k,c[1]+uy*l*t+ux*W2*k],ux,uy,9,3,1.2,[236,110,30])}
    else{cab(c,ux,uy,-l*.36,l*.36,W2*.6,WL+.9,3);for(const t of[-.46,.46]){set(MAT.PLAIN,[60,62,64]);B.lathe(c[0]+ux*l*t,c[1]+uy*l*t,[[.4,-1],[.4,7.4],[0,7.8]],8)}}}
  for(const[q,h,col,o]of SHIPS){const[c,ux,uy,l,w]=ax(q);ship(c,ux,uy,l,w,h,col,o)}
}
