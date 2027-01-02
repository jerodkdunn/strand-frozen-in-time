// Portcullis House, Bridge Street and Victoria Embankment (Michael Hopkins and Partners, 1993-2001).
// Plan from the survey outline; pier spacing, storey levels and the lines of the roof read from photographs whose cameras were solved together (typical miss 2-5 cm on the piers).
// a runs east along Bridge Street from the middle of the building, b runs north; heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{glass,sign}from'./facade.js?v=4d62eca2';
const MID=[-156.93,-941.80],E=[.99907,-.043115],N=[.043115,.99907],P=(a,b)=>[MID[0]+E[0]*a+N[0]*b,MID[1]+E[1]*a+N[1]*b];
const PITCH=3.595,DS=26.97,DN=26.95,DE=37.45,CX=-.43,CXN=1,CY=-.4,HALFS=9.5*PITCH,HALFE=6.5*PITCH,EDGE=.62;
// storeys: foot of the bronze panel, sill, sun shelf, foot and head of the light above it
const ST=[[12.25,13.25,15.59,15.72,16.7],[16.75,17.7,19.47,19.57,20.4],[20.43,21.43,23.17,23.25,24.07],[24.13,25.15,26.85,26.95,27.41]];
const CAP=[11.98,16.45,20.18,23.9],HW=[.59,.5,.43,.365,.3],PTOP=27.6,GUT=28.07,ATT=30.35,RID=36,RI=4.6,AI=.75,FI=10,CI=14.9,T=44.55,FL=8.05;
const SAND=[[186,160,140],[178,152,133],[193,168,146],[174,149,133]],CAPC=[222,214,198],BRZ=Object.assign([76,76,71],{mt:.8}),BRD=[38,37,35],ROOF=[70,67,60],ROOFD=[58,56,51],DARK=[16,16,17],STEP=[176,164,146];
let B,ctx,low,sd;
const mt=(c,m=MAT.PLAIN)=>{B.m=m;B.c=c;B.flag=0},big=f=>{const b=B.bake;B.bake=true;f();B.bake=b};
const sel=(F,s,k='hero',d=0)=>{const p=F.at(s,d);B.sel(p[0],p[1],k)};
const lit=(F,h0,H,r)=>{F.R=B.rect(F.L,H,r);F.R.y0=h0;F.R.pts=F.p;return F};
const inside=(x,y,m=0)=>{const u=x-MID[0],v=y-MID[1],a=u*E[0]+v*E[1],b=u*N[0]+v*N[1];return Math.abs(a)<DE+.6+m&&Math.abs(b)<DN+.6+m};
export function plan(c){const D=c.D;for(const b of D.b)if(b.i===28484||b.o===28484)b.hero='portcullis';
  const keep=D.pt.tree.map(t=>!inside(t[0],t[1],1));D.pt.tree=D.pt.tree.filter((_,i)=>keep[i]);D.th=D.th.filter((_,i)=>keep[i]);
  for(const k in c.inst)if(Array.isArray(c.inst[k]))c.inst[k]=c.inst[k].filter(q=>typeof q[0]!=='number'||!inside(q[0],q[1],.5));
  D.fence=D.fence.filter(f=>!f[1].some?.(p=>inside(p[0],p[1],.3)))}
// a flat face between any four points of the plan (a,b,h), lit by the open sky
function face(Q,ao=1){const p=Q.map(q=>[...P(q[0],q[1]),q[2]]),u=p[1].map((v,i)=>v-p[0][i]),w=p[p.length-1].map((v,i)=>v-p[0][i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1,s=n[2]<0?-1/l:1/l;
  const id=p.map((v,i)=>B.v(v[0],v[1],v[2],n[0]*s,n[1]*s,n[2]*s,Q[i][0]+Q[i][1],v[2],1/2048,1/2048,Array.isArray(ao)?ao[i]:ao));for(let i=1;i<id.length-1;i++)B.tri(id[0],id[i],id[i+1])}
// many-sided cone with sharp arrises
function facets(x,y,rings,n){const t=i=>(i+.5)*2*Math.PI/n;for(let j=0;j<rings.length-1;j++){const[r0,h0,c]=rings[j],[r1,h1]=rings[j+1];if(c)mt(c);const k=r0-r1,l=Math.hypot(k,h1-h0)||1,nr=(h1-h0)/l,nh=k/l;
    for(let i=0;i<n;i++){const a=t(i),b=t(i+1),m=(a+b)/2,V=(q,r,h)=>B.v(x+Math.cos(q)*r,y+Math.sin(q)*r,h,Math.cos(m)*nr,Math.sin(m)*nr,nh,q*r,h,1/2048,1/2048,nh<-.3?.5:1),A=V(a,r0,h0),C=V(b,r0,h0);if(r1<.01){B.tri(A,C,V(m,0,h1));continue}const D=V(b,r1,h1),G=V(a,r1,h1);B.tri(A,C,D);B.tri(A,D,G)}}}
// ------------------------------------------------------------------- one front
// piers at s = EDGE + i*PITCH. boxes: which bays stand forward as glazed boxes; first: whether the first floor does too
function front(F,n,o){const X=i=>EDGE+i*PITCH,half=PITCH/2;
  for(let i=0;i<n;i++){pier(F,X(i),i,o)}
  for(let i=0;i<n-1;i++)bay(F,X(i)+half,o.box.includes(i+1),o.first,o,i);
  // bronze ducts on both sides of every pier, widening as the stone narrows
  for(let i=0;i<n;i++){const c=X(i),a=i?c-half+.9:0,z=i<n-1?c+half-.9:F.L;sel(F,c);mt(BRZ);big(()=>B.panel(F,a,z,12.2,27.85,-.38));
    for(const[e,s]of[[1,i?a:null],[-1,i<n-1?z:null]])if(s!=null)B.q(F,[s,12.2,-.38],[s,12.2,-.66],[s,27.85,-.66],[s,27.85,-.38],[-e,0,0],'s',[.8,.5,.5,.8]);
    if(!low){sel(F,c,'hi');mt(BRD);for(let h=13.05;h<27.55;h+=.93)B.panel(F,a,z,h,h+.022,-.376);for(const e of[-1,1]){const s=e<0?a:z;if(i+e>=0&&i+e<n)B.box(F,s-(e>0?.07:0),s+(e<0?.07:0),12.25,28,-.38,-.31,'flr')}}}
  // gutter: one long dark bronze tray, propped from the pier heads
  sel(F,F.L/2);mt(BRD);big(()=>B.mould(F,0,F.L,[[-.45,27.7],[.05,27.77],[.76,27.89],[.84,27.93],[.84,GUT],[-.2,GUT]],{m0:1e-9,m1:1e-9}));mt(BRZ);B.box(F,0,F.L,GUT-.06,GUT+.02,.84,.9,'ftb');
  if(!low)for(let i=0;i<n;i++){sel(F,X(i),'hi');mt(BRD);for(const e of[-1,1])bar(F,[X(i),27.55,.06],[X(i)+e*.95,27.87,.66],.045);B.box(F,X(i)-.12,X(i)+.12,27.47,27.73,-.3,.1,'flrb')}
}
function bar(F,a,b,r){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...u),n1=[-u[1]/l,u[0]/l,0],k=Math.hypot(...n1)||1;n1[0]/=k;n1[1]/=k;const n2=[u[1]*n1[2]-u[2]*n1[1],u[2]*n1[0]-u[0]*n1[2],u[0]*n1[1]-u[1]*n1[0]].map(v=>v/l);
  for(const[p,q]of[[n1,n2],[n2,n1]])for(const e of[-1,1]){const O=(v,s)=>v.map((t,i)=>t+p[i]*e*r+q[i]*s*r);B.q(F,O(a,-1),O(a,1),O(b,1),O(b,-1),p.map(v=>v*e),'f')}}
// stone pier: five lifts, each narrower than the one below, with a white cap and a black bolt head at every floor
function pier(F,s,i,o){const g=groundAt(F,s),f0=o.step?Math.max(FL-.05,g+.22):g+.34;sel(F,s);
  big(()=>{mt(STEP,MAT.ASHLAR);B.box(F,s-.78,s+.78,g-.35,f0-.2,-1.5,.2,'flrt');B.mould(F,s-.78,s+.78,[[.2,f0-.2],[.2,f0-.12],[0,f0+.14]],{m0:1e-9,m1:1e-9});
    for(const e of[-1,1])B.q(F,[s+e*.78,f0-.2,.2],[s+e*.78,f0-.2,-1.5],[s+e*HW[0],f0+.14,-1.5],[s+e*HW[0],f0+.14,0],[e*.85,.5,0],'s');
    for(let k=0;k<5;k++){const w=HW[k],y0=k?CAP[k-1]+.26:f0+.14,y1=k<4?CAP[k]-.3:PTOP,dp=k?-.4:-1.5,d=-.012*k,nc=low?1:Math.round((y1-y0)/.45);
      for(let j=0;j<nc;j++){const a=y0+(y1-y0)*j/nc,b=y0+(y1-y0)*(j+1)/nc;mt(SAND[low?0:(i*7+k*5+j*3+(j*j>>1))%4],MAT.ASHLAR);B.box(F,s-w,s+w,a,b,dp,d,'flr');if(!low&&j){B.bake=false;sel(F,s,'hi');mt([92,80,72]);B.box(F,s-w-.004,s+w+.004,a-.009,a+.009,dp,d+.004,'flr');sel(F,s);B.bake=true}}
      if(k===4){B.q(F,[s-w,y1,d],[s+w,y1,d],[s+w,y1,dp],[s-w,y1,dp],[0,1,0],'t');break}
      const v=HW[k+1],c=CAP[k],z0=c-.3,z1=c+.26;mt(CAPC,MAT.CONCRETE);const pr=low?[[w+.05,z0],[w+.05,c-.08],[v,z1]]:[[w+.05,z0],[w+.05,c-.13],[w-.01,c+.02],[v+.012,c+.15],[v,z1]];
      for(let j=0;j<pr.length-1;j++){const[p,a]=pr[j],[q,b]=pr[j+1];B.q(F,[s-p,a,.03],[s+p,a,.03],[s+q,b,.03-.03*(j+1)/pr.length],[s-q,b,.03-.03*(j+1)/pr.length],[0,0,1]);for(const e of[-1,1])B.q(F,[s+e*p,a,.03],[s+e*p,a,dp],[s+e*q,b,dp],[s+e*q,b,.02],[e*.9,p>q?.4:0,0],'s')}
      B.q(F,[s-w-.05,z0,.03],[s+w+.05,z0,.03],[s+w+.05,z0,-.2],[s-w-.05,z0,-.2],[0,-1,0],'t',.5)}});
  if(!low){for(let k=0;k<4;k++){const r=.155,h=CAP[k]-.01,m=10;for(const[R,d,c]of[[r+.05,.045,BRZ],[r,.055,DARK]]){mt(c);const z=B.fv(F,s,h,d,0,0,1,s,h),id=[];for(let q=0;q<=m;q++){const t=q*2*Math.PI/m;id.push(B.fv(F,s+Math.cos(t)*R,h+Math.sin(t)*R,d,0,0,1,s,h))}for(let q=0;q<m;q++)B.tri(z,id[q],id[q+1])}}}
  else for(let k=0;k<4;k++){mt(DARK);B.panel(F,s-.15,s+.15,CAP[k]-.16,CAP[k]+.14,.04)}
  const p=F.at(s-.6,-.6),q=F.at(s+.6,-.6);ctx.colliders.push([...F.at(s,-.5),.75])}
const groundAt=(F,s,d=.8)=>{const p=F.at(s,d);return ctx.GH(p[0],p[1])};
function bay(F,c,box,first,o,i){const w=.9,G=-.64;sel(F,c);mt(DARK);B.panel(F,c-w-.03,c+w+.03,12.25,27.85,G-.06);
  for(let k=0;k<4;k++){const[y0,y1,sh,u0,u1]=ST[k],bx=box&&(k||first),d=bx?-.04:G;
    glass(B,F,c-w+.05,c+w-.05,u0,u1,G,4,(sd=sd*5+37&255),BRD);
    glass(B,F,c-w+.05,c+w-.05,y1,sh-.05,d,4,(sd=sd*5+37&255),BRD);
    mt(BRD);big(()=>{B.panel(F,c-w,c+w,y0,y1,G+.06);B.box(F,c-w,c+w,u1,k<3?ST[k+1][0]:27.95,G,G+.12,'fb')});
    for(const e of[-.28,.28])B.box(F,c+e*2-.035,c+e*2+.035,y1,sh-.05,d,d+.06,low?'f':'flr');
    if(!low)for(let j=0;j<4;j++){const h=y0+.1+(y1-y0-.14)*j/4;if(bx&&h>y1-.75)continue;B.box(F,c-w,c+w,h,h+.1,G+.06,G+.13,'ftb')}
    if(bx)big(()=>{const b0=y1-.34,b1=y1-.74,x=w+.02;mt(BRD);for(const e of[-1,1]){B.q(F,[c+e*x,b0,-.38],[c+e*x,b0,.0],[c+e*x,sh,.0],[c+e*x,sh,-.38],[e,0,0],'s',[.7,1,1,.7]);B.q(F,[c+e*x,b1,-.38],[c+e*x,b0,.0],[c+e*x,b0,-.38],[c+e*x,b0,-.38],[e,0,0],'s')}
      mt(BRZ);B.panel(F,c-x,c+x,b0,y1,.0);B.q(F,[c-x,b1,-.38],[c+x,b1,-.38],[c+x,b0,.0],[c-x,b0,.0],[0,-.75,.66],'f',[.6,.6,.85,.85]);B.box(F,c-x,c+x,sh-.06,sh,-.1,.02,'fb');B.box(F,c-x,c-x+.07,y1,sh,-.1,.02,'fr');B.box(F,c+x-.07,c+x,y1,sh,-.1,.02,'fl')});
    // sun shelf: bronze tray with cast glass blocks
    shelf(F,c,sh,k)}
  // arcade: white shallow arch between the capitals, glass well back
  const e0=HW[0]-.02,hw=PITCH/2-e0,g=groundAt(F,c),Y=x=>11.75+.42*(1-x*x/hw/hw),n=low?4:8;mt(CAPC,MAT.STUCCO);
  big(()=>{for(let j=0;j<n;j++){const a=-hw+2*hw*j/n,b=-hw+2*hw*(j+1)/n,A=Y(a),Z=Y(b),t=x=>Math.min(12.27,Y(x)+.15),m=(a+b)/2;B.q(F,[c+a,A,-.06],[c+b,Z,-.06],[c+b,t(b),-.06],[c+a,t(a),-.06],[0,0,1]);B.q(F,[c+a,A,-.06],[c+b,Z,-.06],[c+b,Z,-.7],[c+a,A,-.7],[m*.4,-.9,0],'t',.55)}mt(BRD);B.panel(F,c-hw,c+hw,11.8,12.3,-.1)});
  const bk=-1.45,fl=o.step?Math.max(FL,g+.1):g+.14;big(()=>{mt(DARK);B.q(F,[c-hw,12.15,-.1],[c+hw,12.15,-.1],[c+hw,12.15,bk],[c-hw,12.15,bk],[0,-1,0],'t',.35);mt(STEP,MAT.YORK);B.q(F,[c-half(),fl,.05],[c+half(),fl,.05],[c+half(),fl,bk],[c-half(),fl,bk],[0,1,0],'t',[.9,.9,.5,.5]);
    mt(STEP,MAT.ASHLAR);B.panel(F,c-1.25,c+1.25,g-.4,fl,.05)});
  const shop=o.shop?.(i);glass(B,F,c-hw,c+hw,10.7,12.15,bk,4,(sd=sd*5+37&255),BRD);
  if(shop==='open'){mt([96,92,86]);B.panel(F,c-hw,c+hw,fl,10.65,-7);mt([60,56,52]);for(const e of[-1,1])B.q(F,[c+e*hw,fl,bk],[c+e*hw,fl,-7],[c+e*hw,10.7,-7],[c+e*hw,10.7,bk],[-e,0,0],'s',[.8,.35,.35,.8]);B.q(F,[c-hw,fl,bk],[c+hw,fl,bk],[c+hw,fl,-7],[c-hw,fl,-7],[0,1,0],'t',[.7,.7,.3,.3]);mt([220,214,200]);B.q(F,[c-hw,10.65,bk],[c+hw,10.65,bk],[c+hw,10.65,-7],[c-hw,10.65,-7],[0,-1,0],'t',.6)}
  else glass(B,F,c-hw,c+hw,fl,10.65,bk,shop||4,(sd=sd*5+37&255),BRD);
  mt(BRD);B.box(F,c-hw,c+hw,10.63,10.72,bk,bk+.1,'ftb');if(shop!=='open')for(const e of[-.4,.4])B.box(F,c+e*hw*1.2-.03,c+e*hw*1.2+.03,fl,12.05,bk,bk+.07,'flr')}
const half=()=>PITCH/2;
function shelf(F,c,h,k){const x=1.08,d=.42,G=-.6;mt(BRD);big(()=>B.box(F,c-x,c+x,h-.06,h+.05,G,d,low?'ftblr':'ftlr'));if(low)return;sel(F,c,'hi');B.box(F,c-x-.02,c+x+.02,h-.08,h+.07,d,d+.04,'flrtb');
  B.q(F,[c-x,h-.06,G],[c+x,h-.06,G],[c+x,h-.06,d],[c-x,h-.06,d],[0,-1,0],'t',.6);mt([112,130,120]);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const a=c-x+.08+i*(2*x-.06)/3,z=a+(2*x-.06)/3-.1,u=G+.1+j*.5,v=u+.4;B.q(F,[a,h-.066,u],[z,h-.066,u],[z,h-.066,v],[a,h-.066,v],[0,-1,0],'t',1)}sel(F,c)}
// ------------------------------------------------------------------- roof over one front, in the front's own measure
// fans: [first pier, last pier, left and right limit of the fan at the ridge]; glassed: bays between fans that are roof lights
function roof(F,n,fans,glassed){const X=i=>EDGE+(i-1)*PITCH,S=(t,o=0)=>{const d=-AI-(RI-AI)*t,h=ATT+(RID-ATT)*t;return[h+o*.53,d+o*.85]},L=.6,nrm=[0,.53,.848];
  const qd=(a0,a1,t0,b0,b1,t1,o=0,ao=1)=>{const[h0,d0]=S(t0,o),[h1,d1]=S(t1,o);B.q(F,[a0,h0,d0],[a1,h0,d0],[b1,h1,d1],[b0,h1,d1],nrm,'f',[ao,ao,ao,ao])};
  const edge=[];
  for(const[i0,i1,l,r]of fans){const m=i1-i0+1,top=k=>l+(r-l)*k/m,w=.75,bd=(k)=>k===0?X(i0)-w:k===m?X(i1)+w:null;
    // edges of duct k (0-based) at the foot, at the springing of the triangles and at the ridge
    const mid=k=>{const q=(a,t)=>a+(top(k)-a)*t;if(k===0)return q(X(i0)-w,L);if(k===m)return q(X(i1)+w,L);return(X(i0+k-1)+X(i0+k))/2*(1-L)+top(k)*L};
    edge.push([X(i0)-w,mid(0),top(0),X(i1)+w,mid(m),top(m)]);
    for(let k=0;k<m;k++){const c=X(i0+k);sel(F,c);const A=[c-w,mid(k),top(k)],Z=[c+w,mid(k+1),top(k+1)],at=(E,t)=>t<L?E[0]+(E[1]-E[0])*t/L:E[1]+(E[2]-E[1])*(t-L)/(1-L);
      big(()=>{mt(ROOF);const N=low?2:12;for(let j=0;j<N;j++){const t0=low?[0,L][j]:j/N,t1=low?[L,1][j]:(j+1)/N,o=low?.1:.14;const[h0,d0]=S(t0,o),[h1,d1]=S(t1,low?o:.085);B.q(F,[at(A,t0),h0,d0],[at(Z,t0),h0,d0],[at(Z,t1),h1,d1],[at(A,t1),h1,d1],nrm,'f');if(!low){const[h2,d2]=S(t0,.085);mt(BRD);B.q(F,[at(A,t0),h2,d2],[at(Z,t0),h2,d2],[at(Z,t0),h0,d0],[at(A,t0),h0,d0],[0,-.85,.53],'f',.7);mt(ROOF)}}
        // sides of the duct down to the recess
        for(const[E,e]of[[A,-1],[Z,1]]){mt(BRD);const[h0,d0]=S(0,.15),[h1,d1]=S(L,.15),[h2,d2]=S(0,-.5),[h3,d3]=S(L,-.1);B.q(F,[E[0],h0,d0],[E[0],h2,d2],[E[1],h3,d3],[E[1],h1,d1],[e,0,0],'s',.8)}});
      if(!low){mt(BRD);for(const[u,o]of[[A,.17],[Z,.17]])for(const[t0,t1]of[[0,L],[L,1]]){const a=at(u,t0),b=at(u,t1),[h0,d0]=S(t0,o),[h1,d1]=S(t1,o),x=.04;B.q(F,[a-x,h0,d0],[a+x,h0,d0],[b+x,h1,d1],[b-x,h1,d1],nrm)}const[h0,d0]=S(0,.16),[h1,d1]=S(1,.16),ca=(A[2]+Z[2])/2;B.q(F,[c-.025,h0,d0],[c+.025,h0,d0],[ca+.025,h1,d1],[ca-.025,h1,d1],nrm)}
      // foot of the duct, leaning back from the gutter
      sel(F,c);big(()=>{mt(ROOF);const f0=[GUT,-.12],f1=[ATT+.08,-AI+.13];B.q(F,[c-w,f0[0],f0[1]],[c+w,f0[0],f0[1]],[c+w,f1[0],f1[1]],[c-w,f1[0],f1[1]],[0,.22,.975]);mt(BRD);for(const e of[-1,1])B.q(F,[c+e*w,f0[0],f0[1]],[c+e*w,f0[0],-1.3],[c+e*w,f1[0]+.3,-1.3],[c+e*w,f1[0],f1[1]],[e,0,0],'s',.8)});
      if(!low){mt(BRD);const y=(h)=>-.12-(h-GUT)*.22+.012;for(const h of[28.6,29.15,29.7])B.q(F,[c-w,h,y(h)],[c+w,h,y(h)],[c+w,h+.035,y(h+.035)],[c-w,h+.035,y(h+.035)],[0,.22,.975]);sel(F,c,'hi');for(const e of[-.3,.3])bar(F,[c+e,GUT,y(GUT)],[c+e,29.65,y(29.65)],.018),bar(F,[c+e,29.65,y(29.65)],[c,30.25,y(30.25)],.018)}}}
  // the triangles and trapezia between the ducts
  for(let i=1;i<n;i++){const c=X(i)+half(),sp=!fans.some(f=>i>=f[0]&&i<f[1]);sel(F,c);const gl=glassed.includes(i);
    if(sp){const k=fans.findIndex(f=>f[1]===i),a=edge[k],b=edge[k+1],l=[a[3],a[4],a[5]],r=[b[0],b[1],b[2]];
      mt(gl?[150,170,180]:[44,43,40],gl?MAT.PLAIN:MAT.CONCRETE);const o=-.35;big(()=>qd(l[0],r[0],0,l[1],r[1],L,gl?-.12:o,gl?1:.75));if(gl&&!low){mt(BRD);for(let j=1;j<4;j++){const t=j/4,u=l[0]+(r[0]-l[0])*t,v=l[1]+(r[1]-l[1])*t;qd(u-.04,u+.04,0,v-.04,v+.04,L,-.07)}}
      mt(ROOF);big(()=>{qd(l[1],r[1],L,l[2],r[2],1,.02);const[h0,d0]=S(L,.02),[h1,d1]=S(L,o);mt(BRD);B.q(F,[l[1],h1,d1],[r[1],h1,d1],[r[1],h0,d0],[l[1],h0,d0],[0,-.85,.53],'f',.5)});
      if(!low){sel(F,c,'hi');mt(BRD);for(let j=1;j<6;j++){const t=L+(1-L)*j/6,q=(u,v)=>u+(v-u)*(t-L)/(1-L);qd(q(l[1],l[2]),q(r[1],r[2]),t,q(l[1],l[2]),q(r[1],r[2]),t+.005,.035)}for(let j=1;j<4;j++)qd(l[1]+(r[1]-l[1])*j/4-.02,l[1]+(r[1]-l[1])*j/4+.02,L,l[2]+(r[2]-l[2])*j/4-.02,l[2]+(r[2]-l[2])*j/4+.02,1,.035)}}
    else{const[i0,i1,l,r]=fans.find(f=>i>=f[0]&&i<f[1]),m=i1-i0+1,k=i-i0+1,top=l+(r-l)*k/m,ap=c*(1-L)+top*L;mt([44,43,40],MAT.CONCRETE);big(()=>{const[h0,d0]=S(0,-.45),[h1,d1]=S(L,-.02);B.q(F,[X(i)+.75,h0,d0],[X(i+1)-.75,h0,d0],[ap+.02,h1,d1],[ap-.02,h1,d1],nrm,'f',.75)})}
    // attic window under its glass hood
    sel(F,c);glass(B,F,c-1.03,c+1.03,GUT+.05,30.1,-1.0,4,(sd=sd*5+37&255),BRD);mt(BRD);B.box(F,c-1.04,c+1.04,30.05,30.5,-1.05,-.8,'ftb');B.q(F,[c-1.04,GUT+.04,-.1],[c+1.04,GUT+.04,-.1],[c+1.04,GUT+.04,-1],[c-1.04,GUT+.04,-1],[0,1,0],'t',.7);
    big(()=>{const a=[30.47,-.85],b=[30.07,.55];if(!low){sel(F,c,'hi');mt([112,130,120]);for(let u=0;u<3;u++)for(let v=0;v<2;v++){const p=c-1.0+u*.69,t0=.1+v*.45,t1=t0+.38,y=t=>a[0]-.066+(b[0]-a[0])*t,z=t=>a[1]+(b[1]-a[1])*t;B.q(F,[p,y(t0),z(t0)],[p+.6,y(t0),z(t0)],[p+.6,y(t1),z(t1)],[p,y(t1),z(t1)],[0,-.96,-.25],'t')}sel(F,c)}B.q(F,[c-1.08,a[0],a[1]],[c+1.08,a[0],a[1]],[c+1.08,b[0],b[1]],[c-1.08,b[0],b[1]],[0,.96,.25],'t');mt(BRD);B.q(F,[c-1.08,a[0]-.06,a[1]],[c+1.08,a[0]-.06,a[1]],[c+1.08,b[0]-.06,b[1]],[c-1.08,b[0]-.06,b[1]],[0,-.96,-.25],'t',.7);B.box(F,c-1.12,c+1.12,b[0]-.12,b[0]+.04,b[1]-.03,b[1]+.04,'flrtb')});
    if(!low){sel(F,c,'hi');mt([150,160,158]);B.q(F,[c-.95,30.75,-1.02],[c+.95,30.75,-1.02],[c+.95,30.51,-.72],[c-.95,30.51,-.72],[0,.78,.62],'t')}}
}
// ------------------------------------------------------------------- rounded corners
function corner(ca,cb,ra,rb,a0){const n=7,pts=[];for(let i=0;i<=n;i++){const t=a0+Math.PI/2*i/n;pts.push(P(ca+Math.cos(t)*(ra-.38),cb+Math.sin(t)*(rb-.38)))}
  const F=new Frame(pts);lit(F,5,24,.8);const L=F.L,m=F.at(L/2,0);sel(F,L/2);const g=Math.min(groundAt(F,0),groundAt(F,L/2),groundAt(F,L));
  big(()=>{mt(DARK);B.panel(F,0,L,g-.3,12.15,-1.1);mt(BRZ);B.panel(F,0,L,27.41,27.95,0);B.panel(F,0,L,12.15,12.27,.1);});mt(CAPC,MAT.STUCCO);B.box(F,0,L,11.95,12.17,-.3,.12,'ftb');
  mt(DARK);B.box(F,0,L,11.85,11.95,-1.1,.05,'fb');const fl=Math.max(FL,g+.1);for(let i=0;i<n;i++){const s0=F.S[i]+.03,s1=F.S[i+1]-.03;glass(B,F,s0,s1,fl,10.65,-1.05,4,(sd=sd*5+37&255),BRD);glass(B,F,s0,s1,11,11.85,-1.05,4,(sd=sd*5+37&255),BRD)}
  mt(STEP,MAT.ASHLAR);big(()=>B.box(F,0,L,g-.4,fl,-1.2,.25,'ft'));
  for(let k=0;k<4;k++){const[y0,y1,sh,u0,u1]=ST[k];mt(BRZ);big(()=>{B.panel(F,0,L,k?ST[k-1][4]:y0,y1,0)});if(!low){mt(BRD);for(let j=0;j<5;j++){const h=y0+.05+(y1-y0-.1)*j/5;B.box(F,0,L,h,h+.1,0,.06,'ftb')}}
    for(let i=1;i<n-1;i++){const s0=F.S[i]+.035,s1=F.S[i+1]-.035;glass(B,F,s0,s1,y1,sh-.04,-.05,4,(sd=sd*5+37&255),BRD);glass(B,F,s0,s1,u0,u1,-.05,4,(sd=sd*5+37&255),BRD)}
    mt(BRZ);for(const i of[0,n-1])B.panel(F,F.S[i],F.S[i+1],y1,u1,0);mt(BRD);for(let i=1;i<n;i++)B.box(F,F.S[i]-.04,F.S[i]+.04,y1,u1,-.05,.04,'flr');B.box(F,F.S[1],F.S[n-1],u1-.02,u1+.05,-.05,.05,'ftb');
    ring(ca,cb,ra,rb,a0,.58,sh,1)}
  ring(ca,cb,ra,rb,a0,.95,GUT-.1,0);
  // attic and the hood over it
  const arc=(ins,h,t)=>[ca+Math.cos(t)*(ra-ins),cb+Math.sin(t)*(rb-ins),h],ap=[Math.sign(ca-CX)*(DE-RI),cb>CY?DN-RI:RI-DS,RID],sx=Math.sign(ca-CX),sy=Math.sign(cb-CY);
  for(let i=0;i<n;i++){const t0=a0+Math.PI/2*i/n,t1=a0+Math.PI/2*(i+1)/n,w=i>0&&i<n-1;mt(w?[46,54,58]:ROOF);big(()=>face([arc(.15,GUT,t0),arc(.15,GUT,t1),arc(.75,ATT-.3,t1),arc(.75,ATT-.3,t0)]));mt(ROOF);big(()=>{face([arc(.6,ATT-.3,t0),arc(.6,ATT-.3,t1),arc(.75,ATT+.05,t1),arc(.75,ATT+.05,t0)]);face([arc(.75,ATT,t0),arc(.75,ATT,t1),ap])})}
  ring(ca,cb,ra-.6,rb-.6,a0,.62,ATT-.2,1,.25)}
// flat curved shelf standing out from the corner
function ring(ca,cb,ra,rb,a0,w,h,ribs,up=0){const n=low?8:14,V=(t,k)=>{const f=Math.sin(Math.max(0,Math.min(1,(t-a0)/(Math.PI/2)))*Math.PI)**.5;return[ca+Math.cos(t)*(ra-.4+(w*f+.38)*k),cb+Math.sin(t)*(rb-.4+(w*f+.38)*k)]};sel(new Frame([P(ca,cb),P(ca+1,cb)]),0);mt(BRD);
  big(()=>{for(let i=0;i<n;i++){const t0=a0+Math.PI/2*i/n,t1=a0+Math.PI/2*(i+1)/n,a=V(t0,0),b=V(t1,0),c=V(t1,1),d=V(t0,1),u=ribs?1:1;face([[...a,h+.05],[...b,h+.05],[...c,h+.05+up],[...d,h+.05+up]]);
      const Q=[[...a,h-.03],[...b,h-.03],[...c,h-.03+up],[...d,h-.03+up]].map(q=>[...P(q[0],q[1]),q[2]]),id=Q.map(q=>B.v(q[0],q[1],q[2],0,0,-1,q[0],q[1],1/2048,1/2048,.6));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3]);
      const F=new Frame([P(...d),P(...c)]);F.R=null;B.q(F,[0,h-.05+up,0],[F.L,h-.05+up,0],[F.L,h+.08+up,0],[0,h+.08+up,0],[0,0,1])}})}
function chimney(x,y){B.sel(x,y,'hero');const n=low?10:16;
  big(()=>{facets(x,y,[[2.5,RID-1.2,BRD],[2.95,RID+.05,BRD],[3.08,RID+.16,BRD],[3.08,RID+1.25,ROOFD],[3.0,RID+1.32,ROOFD],[1.88,RID+2.4,BRD],[1.88,RID+3.05,ROOFD],[1.8,RID+3.12,ROOFD],[1.04,RID+3.75]],n)});
  mt([146,142,126]);big(()=>facets(x,y,[[1.0,RID+3.7],[1.0,T-1.0]],low?10:16));mt(BRD);const rg=low?[]:[0,1,2,3,4].map(i=>RID+4.2+i*(T-1.35-RID-4.2)/4);
  for(const h of rg)B.lathe(x,y,[[1.0,h-.03],[1.05,h-.02],[1.05,h+.05],[1.0,h+.06]],16);if(!low)for(let i=0;i<8;i++){const t=(i+.5)*Math.PI/4,c=Math.cos(t),s=Math.sin(t),F=new Frame([[x+c*1.0+s*.035,y+s*1.0-c*.035],[x+c*1.0-s*.035,y+s*1.0+c*.035]]);F.R=null;B.box(F,0,F.L,RID+3.7,T-1,0,.05,'flr')}
  big(()=>facets(x,y,[[1.0,T-1.06,BRD],[1.17,T-1,BRD],[1.17,T-.84,ROOFD],[1.13,T-.84,ROOFD],[1.13,T-.1,BRD],[1.17,T-.1,BRD],[1.17,T],[1.02,T],[1.02,T-.5,DARK],[0,T-.5]],low?10:16));
  if(!low){B.sel(x,y,'hi');mt(BRZ);for(const h of[.32,.5,.68,.86,1.04])B.lathe(x,y,[[3.08,RID+h-.02],[3.13,RID+h],[3.08,RID+h+.06]],16);for(const h of[2.52,2.68,2.84])B.lathe(x,y,[[1.88,RID+h-.02],[1.92,RID+h],[1.88,RID+h+.05]],16)}}
// ------------------------------------------------------------------- the whole
export function build(c){ctx=c;B=c.B;low=B.low;sd=7;B.ao=1;B.emis=0;
  const sA=CX-HALFS-EDGE,sZ=CX+HALFS+EDGE,eA=CY-HALFE-EDGE,eZ=CY+HALFE+EDGE,nA=CXN-HALFS-EDGE,nZ=CXN+HALFS+EDGE,mk=(p,q)=>lit(new Frame([p,q]),5,24,.8);
  const S=mk(P(sA,-DS),P(sZ,-DS)),Ea=mk(P(DE,eA),P(DE,eZ)),No=mk(P(nZ,DN),P(nA,DN)),W=mk(P(-DE,eZ),P(-DE,eA));
  const SB=[1,2,5,6,9,10,11,14,15,18,19],EB=[1,2,5,6,8,9,12,13];
  front(S,20,{box:SB,shop:i=>i>=8&&i<=10?'open':2});front(Ea,14,{box:EB,first:1,step:1});for(let j=0;j<7;j++){mt(STEP,MAT.ASHLAR);sel(Ea,Ea.L/2);big(()=>B.box(Ea,.1,Ea.L-.1,5.6,FL-.1-.155*j,0,.26+.34*j,'flrt'))}front(No,20,{box:SB});front(W,14,{box:EB,first:1});
  const la=(x,y)=>{const u=x-MID[0],v=y-MID[1];return[u*E[0]+v*E[1],u*N[0]+v*N[1]]};
  const CHS=[[-188.03,-959.82],[-172.14,-960.52],[-157.8,-961.28],[-143.45,-961.86],[-127.62,-962.64],[-127.05,-950.41],[-126.38,-936.07],[-125.75,-923.72],[-141.6,-923.03],[-156.04,-922.34],[-170.41,-921.63],[-186.25,-920.93],[-186.83,-933.2],[-187.47,-947.53]],C=CHS.map(p=>la(...p));
  const r=2.34,ea=DE-RI,eb=DS-RI,en=DN-RI;
  // fans in the measure of each front
  const fs=[[1,4,-ea-sA,C[0][0]+r-sA],[5,8,C[1][0]-r-sA,C[1][0]+r-sA],[9,12,C[2][0]-r-sA,C[2][0]+r-sA],[13,16,C[3][0]-r-sA,C[3][0]+r-sA],[17,20,C[4][0]-r-sA,ea-sA]];
  const fn=[[1,4,nZ-ea,nZ-C[7][0]+r],[5,8,nZ-C[8][0]-r,nZ-C[8][0]+r],[9,12,nZ-C[9][0]-r,nZ-C[9][0]+r],[13,16,nZ-C[10][0]-r,nZ-C[10][0]+r],[17,20,nZ-C[11][0]-r,nZ+ea]];
  const fe=[[1,3,-eb-eA,C[4][1]+r-eA],[4,7,C[5][1]-r-eA,C[5][1]+r-eA],[8,11,C[6][1]-r-eA,C[6][1]+r-eA],[12,14,C[7][1]-r-eA,en-eA]];
  const fw=[[1,3,eZ-en,eZ-C[11][1]+r],[4,7,eZ-C[12][1]-r,eZ-C[12][1]+r],[8,11,eZ-C[13][1]-r,eZ-C[13][1]+r],[12,14,eZ-C[0][1]-r,eZ+eb]];
  for(const[F,n,f,g]of[[S,20,fs,[8,12]],[Ea,14,fe,[7]],[No,20,fn,[8,12]],[W,14,fw,[7]]]){const R=F.R;F.R=null;roof(F,n,f,g);F.R=R}
  // corners
  corner(sZ,eA,DE-sZ,DS+eA,-Math.PI/2);corner(nZ,eZ,DE-nZ,DN-eZ,0);corner(nA,eZ,DE+nA,DN-eZ,Math.PI/2);corner(sA,eA,DE+sA,DS+eA,Math.PI);
  // flat walk along the top, and the slopes down to the court
  const Q=(i,h)=>[[-(DE-i),-(DS-i),h],[DE-i,-(DS-i),h],[DE-i,DN-i,h],[-(DE-i),DN-i,h]],o=Q(RI,RID),m=Q(FI,RID),q=Q(CI,30.05),w=Q(CI,16.25),v=Q(CI,18);
  B.sel(...MID,'hero');big(()=>{for(let i=0;i<4;i++){const j=(i+1)%4;mt([128,120,106]);face([o[i],o[j],m[j],m[i]]);mt(ROOF);face([m[i],m[j],q[j],q[i]])}});
  if(!low)for(let i=0;i<4;i++){const j=(i+1)%4,n=Math.round(Math.hypot(o[j][0]-o[i][0],o[j][1]-o[i][1])/1.8);mt(ROOFD);for(let k=1;k<n;k++){const t=k/n,X=(a,b,e)=>[a[0]+(b[0]-a[0])*(t+e/n),a[1]+(b[1]-a[1])*(t+e/n),a[2]+.03];face([X(o[i],o[j],-.02),X(o[i],o[j],.02),X(m[i],m[j],.02),X(m[i],m[j],-.02)])}}
  // court: bronze and glass storeys above a shallow glass vault
  for(let i=0;i<4;i++){const j=(i+1)%4,F=new Frame([P(q[j][0],q[j][1]),P(q[i][0],q[i][1])]);F.R=null;const n=Math.round(F.L/PITCH),p=F.L/n;sel(F,F.L/2);big(()=>{mt(BRZ);B.panel(F,0,F.L,16,30.1,0,.8)});for(let k=0;k<3;k++){const h=18+k*3.9;for(let u=0;u<n;u++)glass(B,F,u*p+.5,u*p+p-.5,h,h+2.5,.02,low?4:3,(sd=sd*5+37&255),BRD)}}
  const k1=Q(CI+5.5,20.05);B.sel(...MID,'hero');for(let i=0;i<4;i++){const j=(i+1)%4;mt([128,146,150]);face([v[i],v[j],k1[j],k1[i]]);const n=Math.round(Math.hypot(v[j][0]-v[i][0],v[j][1]-v[i][1])/3.566);mt([196,180,150]);if(!low)for(let u=0;u<=n;u++){const t=u/n,X=(a,b,e)=>[a[0]+(b[0]-a[0])*Math.max(0,Math.min(1,t+e)),a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,t+e)),a[2]+.06];face([X(v[i],v[j],-.004),X(v[i],v[j],.004),X(k1[i],k1[j],.006),X(k1[i],k1[j],-.006)])}}mt([128,146,150]);face(k1);
  for(const p of CHS)chimney(...p);
  // the flagpole over the Bridge Street corner
  {const p=P(35.2,-24.6);B.sel(...p,'hero');mt([58,54,50]);B.lathe(...p,[[.34,30.05],[.3,31],[.17,31.05],[.1,44],[.16,44.1],[0,44.3]],8)}
  // glass canopies: over the members' door on the Embankment and over the way into the Underground
  canopy(Ea,EDGE+5*PITCH,EDGE+9*PITCH,12.35);canopy(S,EDGE+7.9*PITCH,EDGE+10.85*PITCH,12.05);
  tubeSigns(S);
  const K=[[sA-3,-DS-.1],[sZ+1,-DS-.1],[DE+.1,eA-1],[DE+.1,eZ+1],[nZ+1,DN+.1],[nA-1,DN+.1],[-DE-.1,eZ+1],[-DE-.1,eA-1]];for(let i=0;i<8;i++){const a=P(...K[i].map((v,k)=>v)),b=P(...K[(i+1)%8]);ctx.colliders.push(['w',...a,...b])}
}
function canopy(F,s0,s1,h){const n=5,w=(s1-s0);sel(F,(s0+s1)/2);for(let j=0;j<n;j++){const d0=.1+j*.64,d1=d0+.8,y=h-.03*j;mt([118,150,142]);B.q(F,[s0,y+.09,d0],[s1,y+.09,d0],[s1,y,d1],[s0,y,d1],[0,.97,.22],'t');B.q(F,[s0,y+.075,d0],[s1,y+.075,d0],[s1,y-.015,d1],[s0,y-.015,d1],[0,-.97,-.22],'t',.8);B.box(F,s0,s1,y-.02,y+.01,d1,d1+.012,'f')}
  mt([150,152,150]);const m=Math.round(w/PITCH);for(let i=0;i<=m;i++){const s=s0+.2+(w-.4)*i/m;bar(F,[s,h-.15,0],[s,h-.1,3.3],.045);if(!low)bar(F,[s,h-.5,.0],[s,h-.12,1.8],.03)}}
function tubeSigns(F){const c=EDGE+9.5*PITCH,q=ctx.txt?.('WESTMINSTER STATION','sans')||ctx.txt?.('WESTMINSTER STATION','serif');sel(F,c,'hi');const h0=10.75,h1=11.25;mt([22,38,120]);B.box(F,c-4.9,c+4.9,h0,h1,-.5,-.42,'flrtb');if(q){const w=1.08;sign(B,F,c-w,c+w,10.92,11.1,-.41,q,[236,236,232])}
  // the roundel hung from the canopy
  for(const e of[-1,1]){const s=c+e*(4.9+PITCH*.62),h=10.35,d=.5,m=low?12:24,R=(r0,r1,x)=>{for(let i=0;i<m;i++){const a=i*2*Math.PI/m,b=(i+1)*2*Math.PI/m,X=(t,r)=>[s+Math.cos(t)*r,h+Math.sin(t)*r,x];B.q(F,X(a,r0),X(b,r0),X(b,r1),X(a,r1),[0,0,1])}};mt([206,24,36]);R(.3,.46,d);mt([236,236,232]);R(0,.3,d);mt([22,38,120]);B.box(F,s-.58,s+.58,h-.1,h+.1,d-.03,d+.02,'flrtb')}}
