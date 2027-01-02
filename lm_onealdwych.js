// One Aldwych, built in 1907 as the offices of the Morning Post (Mewes and Davis, a steel frame dressed in Norwegian granite), since 1998 a hotel.
// A long thin wedge with a round prow. Plan, levels and bays are triangulated from street photographs with solved cameras, the roof from the 1 m survey from the air: see CREDITS.txt.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{sign}from'./facade.js?v=87c20b03';
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,LU=1/2048,mix=(a,b,t)=>a+(b-a)*t,RAD=PI/180,brg=b=>[sin(b*RAD),cos(b*RAD)],HOTEL=623;
const STONE=[181,173,158],PALE=[188,181,167],GRAN=[170,165,156],DARK=[118,112,102],FRAME=[25,28,29],IRON=[29,36,35],COPPER=[118,176,149],COPD=[92,146,124],SLATE=[84,83,77],GILT=Object.assign([206,164,74],{mt:.95}),BLACK=[17,18,20];
// ---------------------------------------------------------------- the plan: one path round the block, the street on the right hand
const C=[231.09,195.61],R=4.05,NW=238.3,NA=83.7,NX=325.3,BEND=.0052/RAD,RNW=1.9,RNE=3;
const S={};const PATH=(()=>{
  const nW=brg(NW),dW=brg(NW-90),nX=brg(NX),dX=brg(NX-90),P0=[C[0]+nW[0]*R,C[1]+nW[1]*R],X0=[230.4+nX[0]*.9,244.27+nX[1]*.9];
  const on=(p,q,n)=>(p[0]-q[0])*n[0]+(p[1]-q[1])*n[1],add=(p,d,k)=>[p[0]+d[0]*k,p[1]+d[1]*k];
  const meet=r=>{const a=-r+on(P0,[0,0],nW),b=-r+on(X0,[0,0],nX),D=nW[0]*nX[1]-nW[1]*nX[0];return[(a*nX[1]-b*nW[1])/D,(b*nW[0]-a*nX[0])/D]},cw=meet(RNW);
  // the bowed front to Aldwych, up to where a corner of radius RNE meets Exeter Street
  const A=[add(C,brg(NA),R)],H=[NA-90];const st=.05;let L=0;for(;;){const h=H[H.length-1]+BEND*st,p=add(A[A.length-1],brg(h),st);A.push(p);H.push(h);L+=st;if(on(add(p,brg(h+90),-RNE),X0,nX)>-RNE||L>60)break}
  const hE=H[H.length-1],ce=add(A[A.length-1],brg(hE+90),-RNE),x0=add(ce,nX,RNE),x1=add(cw,nX,RNW),LX=hyp(x1[0]-x0[0],x1[1]-x0[1]);S.LX=LX;S.pX=(LX-.85)/7.38;const seam=.5+3.63*S.pX;S.seam=seam;
  const o=[add(x0,dX,seam)];let s=0;const put=p=>{const q=o[o.length-1];s+=hyp(p[0]-q[0],p[1]-q[1]);o.push(p);return s},arc=(c,r,a,b,n)=>{for(let i=1;i<=n;i++)put(add(c,brg(a+(b-a)*i/n),r))};
  put(x1);S.nw0=s;arc(cw,RNW,NX,NW,5);S.w0=s;put(P0);S.p0=s;arc(C,R,NW,NA,18);S.p1=s;const n=8,m=A.length-1;for(let i=1;i<=n;i++)put(A[Math.round(m*i/n)]);S.a1=s;arc(ce,RNE,hE+90,NX-360,8);S.x0=s;put(o[0]);S.L=s;S.ce=ce;S.cw=cw;S.hE=hE;S.x0w=x0;S.dW=dW;S.P0=P0;return o})();
S.ax=(S.p0+S.p1)/2;const OV=1.3,DEG=(S.p1-S.p0)/(NW-NA);// the axis of the prow; metres along the wall for each degree round it (+ towards Aldwych)
const pro=d=>S.ax+d*DEG;
// ---------------------------------------------------------------- the levels, metres above the sea
const Z={cr:20.8,st:21.88,s1:22.2,w1:[23.1,25.45],w2:[26.35,28.78],w3:[30.0,31.95],en:32.3,co:33.05,at:[33.6,35.85],pa:36.85,eave:36.5,brk:42.8,rf:43.3,plant:46.5};
// ---------------------------------------------------------------- the bays: c centre, u half width upstairs, k n|q|c|p, g what stands at street level, a half width of the arch
const BAYS=(()=>{const W=s=>S.p0-(39.39-s),o=[],b=(c,k,g,u=.7,a=1.15)=>o.push({c,k,g,u,a});
  // Wellington Street, north to south (distances along the surveyed wall)
  b(W(.35),'n','shut');b(W(4.25),'n','doors');b(W(7.95),'n','shop');b(W(11.7),'n','shop');b(W(16),'c','shop',.86,1.27);b(W(20.24),'n','win');b(W(23.97),'n','win');b(W(27.7),'n','win');b(W(31.34),'n','win');
  const q=W(35.12),f=pro(-78.3);b(q,'q','oc',.69);b(f,'n','big',.79,1.25);b(S.ax,'p','gate',1.06,1.25);
  // Aldwych, by three frames looking down it from the north that agree within .1 m: gate, banded bay, four windows, the hotel's door, four more, banded bay, and one arch before the corner turns
  b(pro(78.3),'n','gates',.79,1.25);const q2=S.p1+3.8,e2=S.p1+41.76,p=(e2-q2)/10.16;b(q2,'q','oc',.69);for(let i=0;i<4;i++)b(q2+(.97+i)*p,'n','tall');b(q2+5.08*p,'c','ent',.86,1.27);for(let i=0;i<4;i++)b(q2+(6.19+i)*p,'n','shop');b(e2,'q','oc',.69);b(e2+4.5,'n','shop');S.p=p;
  // the nose of the corner, and Exeter Street: arch, banded bay, four plain ones, banded bay with a carved oval, arch
  b(S.a1+2.75,'n','name',.79,1.25);const X=(k,...a)=>{const s=.5+k*S.pX;b(s<S.seam?S.x0+s:s-S.seam,...a)};X(0,'n','shop');X(1.13,'q','ocx',.69);for(let i=0;i<4;i++){X(2.13+i,'n','shop');o[o.length-1].plain=1}X(6.38,'q','ocx',.69);o[o.length-1].oval=1;X(7.38,'n','shop');
  return o.sort((a,b)=>a.c-b.c)})();
const inQ=s=>BAYS.some(b=>b.k==='q'&&Math.abs(s-b.c)<2.1);
// the edges of the cells: each bay owns the wall half way to its neighbours, a banded bay just its own width
BAYS.forEach((b,i)=>{const p=BAYS[i-1],n=BAYS[i+1],m=(a,z)=>a.k==='q'?a.c+2.1:z.k==='q'?z.c-2.1:(a.c+z.c)/2;b.s0=p?m(p,b):0;b.s1=n?m(b,n):S.L});
export const SPEC={F:()=>new Frame(PATH),BAYS,S,pro,Z};
export const RING=PATH.slice(0,-1);
// ================================================================
const ours=b=>{b.p=RING.flatMap(p=>[Math.round(p[0]*100),Math.round(p[1]*100)]);b.e=RING.map(()=>2);b.nh=RING.map(()=>0);delete b.up};
export function plan(ctx){const b=ctx.D.b.find(b=>b.i===HOTEL);if(!b)return;b.hero='onealdwych';delete b.sg;delete b.fs}// its outline is handed over in build(), when every other plan has had its turn
export function build(ctx){
  const{B,triF}=ctx,low=!!B.low,raw=ctx.raw,b0=ctx.D.b.find(b=>b.i===HOTEL);if(b0)ours(b0);
  B.R=null;B.flag=0;B.emis=0;B.ao=1;B.bake=false;B.p2=0;
  const F=new Frame(PATH);{const T=B.rect(F.L,25.6,.5);T.y0=14.6;T.pts=F.p;F.R=T}
  const set=(m,c,e=0)=>{B.m=m;B.c=c;B.flag=0;B.emis=e},sel=(s,k='hero')=>{const p=F.at(s,0);B.sel(p[0],p[1],k)},G=s=>{const p=F.at(s,.4);return raw(p[0],p[1])};
  const LOOK={wall:()=>set(MAT.ASHLAR,STONE),band:()=>set(low?MAT.RUSTIC:MAT.STUCCO,GRAN),trim:()=>set(MAT.STUCCO,PALE),deep:()=>set(MAT.STUCCO,DARK),frame:()=>set(MAT.PLAIN,FRAME),iron:()=>set(MAT.PLAIN,IRON),gilt:()=>set(MAT.METAL,GILT)};
  let lite=low;// the lane side is drawn more simply
  const near=s=>{lite=low||s<S.nw0-1.5||s>S.x0+1.5};
  // ---- small tools in the wall's own space: along, up, out
  const t3=(a,b,c,ref=[0,0,1],ao=1)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...n);if(l<1e-9)return;if(n[0]*ref[0]+n[1]*ref[1]+n[2]*ref[2]<0)n=n.map(q=>-q);n=n.map(q=>q/l);const k=[a,b,c].map((p,i)=>B.fv(F,p[0],p[1],p[2],n[0],n[1],n[2],p[0],p[1],Array.isArray(ao)?ao[i]:ao));B.tri(...k)};
  const q4=(a,b,c,d,ref,ao=1)=>{const A=Array.isArray(ao)?ao:[ao,ao,ao,ao];t3(a,b,c,ref,[A[0],A[1],A[2]]);t3(a,c,d,ref,[A[0],A[2],A[3]])};
  const clip=(P,a,z)=>{const f=(Q,x,sg)=>{const o=[];for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length],u=(p[0]-x)*sg,v=(q[0]-x)*sg;if(u>=-1e-7)o.push(p);if(u*v<-1e-12){const t=u/(u-v);o.push([x,p[1]+(q[1]-p[1])*t])}}return o};return f(f(P,a,1),z,-1)};
  // a flat figure on the (bent) wall
  const sheet=(P,d,ao=1)=>{let a=1e9,z=-1e9;for(const p of P){a=Math.min(a,p[0]);z=Math.max(z,p[0])}const br=F.breaks(a,z);for(let i=0;i<br.length-1;i++){const Q=br.length>2?clip(P,br[i],br[i+1]):P;if(Q.length<3)continue;const id=Q.map(p=>B.fv(F,p[0],p[1],d,0,0,1,p[0],p[1],ao));for(const t of triF(Q,[]))B.tri(id[t[0]],id[t[1]],id[t[2]])}};
  // a raised block: figure on top, its edges sloping back to the joint. A point with a third number keeps the edge that starts there square
  const blk=(P,d0,d1,w=.022)=>{sheet(P,d1);let A=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]});const g=A>0?1:-1;P.forEach((p,i)=>{if(p[2])return;const q=P[(i+1)%P.length],l=hyp(q[0]-p[0],q[1]-p[1]);if(l<.03)return;const nx=(q[1]-p[1])/l*g,ny=-(q[0]-p[0])/l*g;if(ny>.97)return;const br=Math.abs(q[0]-p[0])>.3?F.breaks(Math.min(p[0],q[0]),Math.max(p[0],q[0])):[0,1],m=br.length-1;for(let k=0;k<m;k++){const X=t=>[mix(p[0],q[0],t),mix(p[1],q[1],t)],T=i=>m<2?br[i]&&i?1:0:(br[i]-p[0])/(q[0]-p[0]),u=X(m<2?0:T(k)),v=X(m<2?1:T(k+1));q4([u[0],u[1],d1],[v[0],v[1],d1],[v[0]+nx*w,v[1]+ny*w,d0],[u[0]+nx*w,u[1]+ny*w,d0],[nx,ny,w/(d1-d0)],[.9,.9,.5,.5])}})};
  const bar=(a,z,y0,y1,d0,d1)=>{const br=F.breaks(a,z);for(let i=0;i<br.length-1;i++){const u=br[i],v=br[i+1];q4([u,y0,d1],[v,y0,d1],[v,y1,d1],[u,y1,d1],[0,0,1]);if(y1<18.2)q4([u,y1,d1],[v,y1,d1],[v,y1+.022,d0],[u,y1+.022,d0],[0,1,.4],[.95,.95,.55,.55]);q4([u,y0,d1],[v,y0,d1],[v,y0-.022,d0],[u,y0-.022,d0],[0,-1,.4],[.7,.7,.45,.45])}};
  const ARC=low?6:10,arcY=(o,s)=>{const t=Math.max(0,1-((s-o.c)/o.r)**2);return o.sp+Math.sqrt(t)*o.r},arcS=(o,a,z)=>{const r=[a,z];for(let i=1;i<ARC;i++){const s=o.c-cos(PI*i/ARC)*o.r;if(s>a+.01&&s<z-.01)r.push(s)}for(const s of F.breaks(a,z))r.push(s);r.sort((p,q)=>p-q);return r.filter((v,i)=>i===0||i===r.length-1||v-r[i-1]>1e-4&&z-v>1e-4)};
  // a wall with holes: ops {a,z,list:[[bottom,top,arch?],...]} arch = {c,r,sp}
  const wall=(s0,s1,h0,h1,d,ops)=>{let s=s0;for(const o of[...ops].sort((a,b)=>a.a-b.a)){B.panel(F,s,o.a,h0,h1,d);let y=h0;for(const[c,t,ar]of o.list){B.panel(F,o.a,o.z,y,c,d);if(ar){const q=arcS(ar,o.a,o.z);for(let i=0;i<q.length-1;i++)B.q(F,[q[i],arcY(ar,q[i]),d],[q[i+1],arcY(ar,q[i+1]),d],[q[i+1],h1,d],[q[i],h1,d],[0,0,1]);y=h1}else y=t}B.panel(F,o.a,o.z,y,h1,d);s=o.z}B.panel(F,s,s1,h0,h1,d)};
  const jamb=(a,z,c,t,d1,d0,ar)=>{const y=ar?ar.sp:t;B.q(F,[a,c,d1],[a,c,d0],[a,y,d0],[a,y,d1],[1,0,0],'s',[.85,.5,.5,.85]);B.q(F,[z,c,d1],[z,c,d0],[z,y,d0],[z,y,d1],[-1,0,0],'s',[.85,.5,.5,.85]);const br=F.breaks(a,z);for(let i=0;i<br.length-1;i++){const u=br[i],v=br[i+1];B.q(F,[u,c,d1],[v,c,d1],[v,c,d0],[u,c,d0],[0,1,0],'t',[1,1,.6,.6]);if(!ar)B.q(F,[u,t,d1],[v,t,d1],[v,t,d0],[u,t,d0],[0,-1,0],'t',[.6,.6,.32,.32])}
    if(ar){const q=arcS(ar,a,z);for(let i=0;i<q.length-1;i++){const u=q[i],v=q[i+1],m=(u+v)/2-ar.c,k=arcY(ar,(u+v)/2)-ar.sp,l=hyp(m,k)||1;B.q(F,[u,arcY(ar,u),d1],[v,arcY(ar,v),d1],[v,arcY(ar,v),d0],[u,arcY(ar,u),d0],[-m/l,-k/l,0],'s',[.75,.75,.4,.4])}}};
  // one sheet of glass with the room behind it
  const pane=(a,z,y0,y1,d,seed,ar)=>{const M0=B.M,m=B.m,c=B.c,e=B.emis,p2=B.p2,f=B.flag,w=z-a,h=y1-y0;B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.min(255,Math.round(w*12));B.emis=Math.min(255,Math.round(h*12));B.p2=seed&255;B.flag=3;B.c=FRAME;const V=(s,y,k)=>B.fv(F,s,y,d,0,0,1,(s-a)/w,(y-y0)/h,k),q=ar?arcS(ar,a,z):F.breaks(a,z);for(let i=0;i<q.length-1;i++){const t0=ar?Math.max(y0+.01,arcY(ar,q[i])):y1,t1=ar?Math.max(y0+.01,arcY(ar,q[i+1])):y1,I=[V(q[i],y0,.8),V(q[i+1],y0,.8),V(q[i+1],t1,.64),V(q[i],t0,.64)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}B.M=M0;B.m=m;B.c=c;B.emis=e;B.p2=p2;B.flag=f};
  // metal window: vs = upright bars, hs = rails (fractions or levels)
  const light=(a,z,y0,y1,d,seed,vs,hs,o={})=>{pane(a,z,y0,y1,d,seed,o.ar);if(!o.deep&&!low){vs=[...vs,.03/(z-a),1-.03/(z-a)];hs=[...hs,y0+.035,...(o.ar?[]:[y1-.035])]}LOOK.frame();const t=o.t||.035,x=d+.07,T=s=>o.ar?arcY(o.ar,s):y1;if(low){vs=vs.filter(v=>v>.05&&v<.95);hs=hs.slice(-1)}if(lite||!o.deep){for(const v of vs){const s=mix(a,z,v);B.panel(F,Math.max(a,s-t),Math.min(z,s+t),y0,T(s),x)}for(const h of hs)B.panel(F,a,z,h-t,h+t,x);if(o.ar&&!low){const r=o.ar.r,n=ARC;for(let i=0;i<n;i++){const P=(k,q)=>[o.ar.c+cos(PI*k/n)*q,o.ar.sp+sin(PI*k/n)*q,x];q4(P(i,r),P(i+1,r),P(i+1,r-.07),P(i,r-.07),[0,0,1],.8)}}return}if(!o.ar){B.box(F,a,z,y1-.07,y1,d,x,'fb');B.box(F,a,z,y0,y0+.08,d,x,'ft');B.box(F,a,a+.06,y0,y1,d,x,'fr');B.box(F,z-.06,z,y0,y1,d,x,'fl')}
    else{B.box(F,a,a+.06,y0,o.ar.sp,d,x,'fr');B.box(F,z-.06,z,y0,o.ar.sp,d,x,'fl');const r=o.ar.r,n=ARC;for(let i=0;i<n;i++){const p=[i,i+1].map(k=>PI*k/n),P=(t,k)=>[o.ar.c+cos(t)*k,o.ar.sp+sin(t)*k,x];q4(P(p[0],r),P(p[1],r),P(p[1],r-.07),P(p[0],r-.07),[0,0,1],.8)}}
    for(const v of vs){const s=mix(a,z,v);B.box(F,s-t,s+t,y0,T(s),d,x,low?'f':'flr')}for(const h of hs)B.box(F,a,z,h-t,h+t,d,x,low?'f':'ftb')};
  // ---- carving: cut in facets so that every leaf has an edge and a shadow
  const chain=(P,r,d=0)=>{for(let i=0;i<P.length-1;i++){const p=P[i],q=P[i+1],l=hyp(q[0]-p[0],q[1]-p[1]);if(l<.01)continue;if(lite){const n=[-(q[1]-p[1])/l,(q[0]-p[0])/l];for(const e of[-1,1])q4([p[0]+n[0]*r*e,p[1]+n[1]*r*e,d],[q[0]+n[0]*r*e,q[1]+n[1]*r*e,d],[q[0],q[1],d+r],[p[0],p[1],d+r],[n[0]*e,n[1]*e,.7],[.6,.6,1,1]);continue}const t=[(q[0]-p[0])/l,(q[1]-p[1])/l],n=[-t[1],t[0]];if(r<.125){const e=[q[0]+t[0]*l*.15,q[1]+t[1]*l*.15];for(const g of[-1,1])q4([p[0]+n[0]*r*.7*g,p[1]+n[1]*r*.7*g,d],[e[0]+n[0]*r*g,e[1]+n[1]*r*g,d],[e[0],e[1],d+r*.95],[p[0],p[1],d+r*.6],[n[0]*g-t[0]*.2,n[1]*g-t[1]*.2,.8],[.5,.6,1,.7]);t3([e[0]-n[0]*r,e[1]-n[1]*r,d],[e[0]+n[0]*r,e[1]+n[1]*r,d],[e[0],e[1],d+r*.95],[t[0],t[1],.1],.45);continue}const e=[q[0]+t[0]*l*.18,q[1]+t[1]*l*.18],X=(o,k)=>[[-1,0],[-.55,.9],[.55,.9],[1,0]].map(([a,b])=>[o[0]+n[0]*a*k*r,o[1]+n[1]*a*k*r,d+b*k*r]),A=X(p,.72),E=X(e,1);for(let j=0;j<3;j++){const a=[-.8,0,.8][j];q4(A[j],A[j+1],E[j+1],E[j],[n[0]*a-t[0]*.3,n[1]*a-t[1]*.3,1-Math.abs(a)*.5],[.55,.55,1,1])}t3(E[0],E[1],E[2],[t[0],t[1],.1],.45);t3(E[0],E[2],E[3],[t[0],t[1],.1],.45)}};
  const leaf=(s,h,a,l,w,d=0,up=.05)=>{const t=[cos(a),sin(a)],n=[-t[1],t[0]],X=(u,v,z)=>[s+t[0]*u+n[0]*v,h+t[1]*u+n[1]*v,d+z],o=X(0,0,.02),m=X(l*.5,0,up),e=X(l*.94,0,up*.75);for(const g of[1,-1]){const p=X(l*.3,g*w*.48,.006),q=X(l*.74,g*w*.42,.012),k=g>0?1:.82,N=[n[0]*g,n[1]*g,1.1];t3(o,p,m,N,k);q4(p,q,e,m,N,[k*.8,k*.8,k,k]);t3(q,X(l,0,.01),e,[t[0]+N[0]*.5,t[1]+N[1]*.5,1],k*.8)}};
  // a fruit or a rose: a faceted dome
  const bud=(s,h,rx,ry=rx,z=rx*.8,d=0,n=5)=>{const V=(a,k,y)=>{const c=cos(a),q=sin(a),l=hyp(c*.9*k+.001,q*.9*k,.35+y);return B.fv(F,s+c*rx*k,h+q*ry*k,d+z*y,c*.9*k/l,q*.9*k/l,(.35+y)/l,s,h,y?1:.5)},t=V(0,0,1);let p=[V(0,1,0),V(0,.78,.68)];for(let i=1;i<=n;i++){const a=i*2*PI/n,q=[V(a,1,0),V(a,.78,.68)];B.tri(p[0],q[0],q[1]);B.tri(p[0],q[1],p[1]);B.tri(p[1],q[1],t);p=q}};
  // a festoon of bay, swelling to the middle: a round core clothed in broad leaves that lie along it
  const bay=(P,r,d=0)=>{if(low){chain(P,r,d);return}const n=P.length-1,f=i=>r*(.6+.4*sin(PI*i/n));for(let i=0;i<n;i++){const p=P[i],q=P[i+1],l=hyp(q[0]-p[0],q[1]-p[1]),a=Math.atan2(q[1]-p[1],q[0]-p[0])*1,m=i<n/2?[1,p]:[-1,q],A=m[0]>0?a:a+PI,o=m[1],N=[-sin(a),cos(a)],k=f(i+.5);for(const e of[-1,1])q4([p[0]+N[0]*e*f(i)*.8,p[1]+N[1]*e*f(i)*.8,d],[q[0]+N[0]*e*f(i+1)*.8,q[1]+N[1]*e*f(i+1)*.8,d],[q[0],q[1],d+f(i+1)*.8],[p[0],p[1],d+f(i)*.8],[N[0]*e,N[1]*e,.8],[.45,.45,.7,.7]);
    for(const e of[-1,1])leaf(o[0]+N[0]*e*k*.45,o[1]+N[1]*e*k*.45,A+e*m[0]*.42,l*1.35,k*1.05,d+k*.35,k*.32);leaf(o[0],o[1],A,l*1.3,k*1.05,d+k*.72,k*.28)}};
  // the great brackets: a scaled scroll on three pearls, a fluted shaft drawn in below, a block and a leaf under it
  const bracket=(c,w,y0,y1,x)=>{const h=y1-y0,Y=k=>y0+h*k;B.box(F,c-w*.56,c+w*.56,y1-.07,y1,0,x+.04,'flrb');
    corbel(c,w,low?[[.1,Y(.27)],[.2,Y(.58)],[x,Y(.72)],[x,Y(.9)],[.1,y1]]:[[x*.4,Y(.6)],[x*.72,Y(.63)],[x*.93,Y(.7)],[x,Y(.78)],[x*.95,Y(.86)],[x*.78,Y(.93)],[x*.5,Y(.96)]]);if(low)return;
    for(const e of[-1,1]){const q=c+e*w/2,C0=[q,Y(.78),x*.55],X=(i,r)=>[q,C0[1]+sin(i*PI/4)*r,C0[2]+cos(i*PI/4)*r];B.q(F,[q,Y(.6),0],[q,Y(.6),x*.45],[q,Y(.96),x*.5],[q,Y(.96),0],[e,0,0],'s',[.5,.7,.7,.5]);for(let i=0;i<8;i++){t3(C0,X(i,h*.17),X(i+1,h*.17),[e,0,0],.75);q4(X(i,h*.13).map((v,k)=>k?v:v+e*.02),X(i+1,h*.13).map((v,k)=>k?v:v+e*.02),X(i+1,h*.07).map((v,k)=>k?v:v+e*.02),X(i,h*.07).map((v,k)=>k?v:v+e*.02),[e,0,0])}}
    for(let q=0;q<2;q++)for(let k=q?-1:-1.5;k<=(q?1:1.5);k++)leaf(c+k*w*.23,Y(.9-.1*q),-PI/2,h*.12,w*.27,x*(q?1.0:.93),.02);
    B.box(F,c-w*.48,c+w*.48,Y(.55),Y(.6),0,x*.72,'flrb');for(let k=-1;k<=1;k++)bud(c+k*w*.28,Y(.615),w*.085,w*.085,.05,x*.72);
    {const A=w*.42,E=w*.34,d0=x*.55,d1=x*.3,g=(k,y,d)=>[c+mix(A,E,y)*k,mix(Y(.55),Y(.27),y),mix(d0,d1,y)+d];q4(g(-1,1,0),g(1,1,0),g(1,0,0),g(-1,0,0),[0,0,1],[.72,.72,.72,.72]);for(const e of[-1,1]){const a=g(e,0,0),b=g(e,1,0);q4([a[0],a[1],0],a,b,[b[0],b[1],0],[e,0,0],.6)}for(let k=0;k<4;k++){const s=-1+k*.58,z=s+.26;q4(g(s,1,.03),g(z,1,.03),g(z,0,.03),g(s,0,.03),[0,0,1]);q4(g(z,1,.03),g(z,1,0),g(z,0,0),g(z,0,.03),[1,0,0],.5);q4(g(s,1,.03),g(s,1,0),g(s,0,0),g(s,0,.03),[-1,0,0],.5)}}
    corbel(c,w*.8,[[0,Y(.14)],[.13,Y(.14)],[.2,Y(.18)],[.19,Y(.24)],[.12,Y(.27)],[0,Y(.28)]]);bud(c,Y(.07),w*.24,h*.07,.13,.0,6);leaf(c,Y(.14),-PI/2,h*.15,w*.5,.09,.05)};
  // a cloth hung in folds between two rosettes
  const cloth=(a,z,y,dr,d)=>{const N=10,Z5=[0,.05,.035,.075,.05,.085,.02],K=[0,.16,.3,.46,.62,.84,1],V=(i,j)=>{const t=i/N,u=4*t*(1-t);return[mix(a,z,t),y-dr*.42*u-K[j]*(.09+dr*.58*u),d+Z5[j]*(.5+.5*u)]};for(let i=0;i<N;i++)for(let j=0;j<6;j++)q4(V(i,j),V(i+1,j),V(i+1,j+1),V(i,j+1),[0,(Z5[j+1]>Z5[j]?1:-1)*.8,1],j%2?[1,1,.6,.6]:[.6,.6,1,1]);
    for(const[s,e]of[[a,-1],[z,1]]){bud(s,y-.03,.085,.085,.1,d,6);for(const[u,v,w,o]of[[.0,.1,.05,.03],[.055,.2,.045,.05],[.02,.3,.05,.03]])q4([s+e*(u-w),y-v+.1,d+o],[s+e*(u+w),y-v+.1,d+o*.6],[s+e*(u+w+.02),y-v-.03,d+o*.6],[s+e*(u-w+.02),y-v-.03,d+o],[e*.3,0,1],.85)}};
  const wreath=(s,h,r,k,d=0,n=9)=>{const P=[];for(let i=0;i<=n;i++){const a=PI/2+i*2*PI/n;P.push([s+cos(a)*r,h+sin(a)*r])}chain(P,k,d)};
  const sag=(a,z,y0,y1,drop,n)=>[...Array(n+1).keys()].map(i=>{const t=i/n;return[mix(a,z,t),mix(y0,y1,t)-drop*4*t*(1-t)]});
  const corbel=(c,w,pr)=>B.mould(F,c-w/2,c+w/2,pr,{m0:0,m1:0});
  // a scrolled bracket: back at d, out to x at the top, the long tail drawn in below
  const scroll=(c,w,y0,y1,x,d=0)=>{const h=y1-y0;if(low&&w<.43&&x<.4){B.box(F,c-w/2,c+w/2,y0+h*.2,y1,d,d+x*.8,'fb');return}const P=low?[[0,y0],[.35,y0+h*.3],[1,y0+h*.75],[1,y1],[0,y1]]:w<.43?[[0,y0],[.3,y0+h*.04],[.24,y0+h*.18],[.42,y0+h*.56],[1,y0+h*.76],[1,y0+h*.9],[.88,y1],[0,y1]]:[[0,y0-.02],[.24,y0],[.34,y0+h*.06],[.3,y0+h*.13],[.22,y0+h*.16],[.24,y0+h*.4],[.42,y0+h*.58],[.78,y0+h*.68],[1,y0+h*.78],[1.02,y0+h*.88],[.9,y0+h*.96],[.9,y1],[0,y1]];corbel(c,w,P.map(([a,y])=>[d+a*x,y]));if(low||w<.43)return;if(w>.43)for(let k=-1;k<=1;k++){const q=c+k*w*.3,g=w*.1,U=[[.24,.16],[.24,.4],[.42,.58],[.78,.68],[1,.78]];for(let i=0;i<4;i++){const[a,m]=U[i],[b,v]=U[i+1],D0=d+a*x,D1=d+b*x;q4([q-g,y0+h*m,D0+.035],[q+g,y0+h*m,D0+.035],[q+g,y0+h*v,D1+.035],[q-g,y0+h*v,D1+.035],[0,-.3,1]);for(const e of[-1,1])q4([q+e*g,y0+h*m,D0],[q+e*g,y0+h*m,D0+.035],[q+e*g,y0+h*v,D1+.035],[q+e*g,y0+h*v,D1],[e,0,0],.55)}}for(const e of[-1,1]){const y=y0+h*.82,q=c+e*(w/2+.006),N=8,X=(i,r)=>[q,y+sin(i*2*PI/N)*r,d+.72*x+cos(i*2*PI/N)*r];for(let i=0;i<N;i++)t3([q+e*.02,y,d+.72*x],X(i,.24*x),X(i+1,.24*x),[e,0,0],[1,.6,.6])}};
  const surround=(a,z,y0,y1,pr)=>{for(let j=0;j<pr.length-1;j++){const[x0,d0]=pr[j],[x1,d1]=pr[j+1],l=hyp(x1-x0,d1-d0),nd=(x1-x0)/l,nx=-(d1-d0)/l,ao=nx<-.5?.7:1;
      B.q(F,[a-x0,y0,d0],[a-x1,y0,d1],[a-x1,y1+x1,d1],[a-x0,y1+x0,d0],[-nx,0,nd],'f',[ao,ao,ao,ao]);B.q(F,[z+x0,y0,d0],[z+x1,y0,d1],[z+x1,y1+x1,d1],[z+x0,y1+x0,d0],[nx,0,nd],'f',[ao,ao,ao,ao]);
      const br=F.breaks(a,z),n=br.length-1;for(let i=0;i<n;i++){const u=br[i],v=br[i+1],L=i?0:1,E=i<n-1?0:1;B.q(F,[u-x0*L,y1+x0,d0],[v+x0*E,y1+x0,d0],[v+x1*E,y1+x1,d1],[u-x1*L,y1+x1,d1],[0,nx,nd],'f',[ao,ao,ao,ao])}}};
  // stone balusters between a base and a rail
  const balus=(a,z,y0,y1,d0,d1,o={})=>{const br=.09;B.box(F,a,z,y0,y0+br,d0,d1,'ft');B.box(F,a,z,y1-.13,y1,d0-.03,d1+.03,low?'ft':'ftb');const n=Math.max(2,Math.round((z-a)/(o.st||.25))),m=(d0+d1)/2,r=.052,A=y0+br,T=y1-.13,M=mix(A,T,.36);if(lite){LOOK.deep();B.panel(F,a,z,A,T,m-.03);LOOK.trim();for(let i=0;i<n;i+=low?4:2)B.panel(F,a+(i+.3)*(z-a)/n,a+(i+(low?2:1))*(z-a)/n,A,T,m);return}for(let i=0;i<n;i++){const c=a+(i+.5)*(z-a)/n;for(const[p,q,u,v]of o.fine?[[A,mix(A,T,.14),r*.75,r*.9],[mix(A,T,.14),M,r*.9,r*1.3],[M,mix(A,T,.62),r*1.3,r*.68],[mix(A,T,.62),T,r*.68,r*.72]]:[[A,M,r*.6,r*1.35],[M,T,r*1.35,r*.55]]){q4([c-u,p,m+u],[c+u,p,m+u],[c+v,q,m+v],[c-v,q,m+v],[0,0,1],[.7,.7,1,1]);for(const e of[-1,1])q4([c+e*u,p,m-u],[c+e*u,p,m+u],[c+e*v,q,m+v],[c+e*v,q,m-v],[e,0,0],.75)}}};
  // wrought iron: rails, uprights and rings
  const iron=(a,z,y,h,d,o={})=>{if(low&&h<.5)return;LOOK.iron();B.box(F,a,z,y+h-.04,y+h,d-.02,d+.03,'ft');B.box(F,a,z,y,y+.03,d-.01,d+.02,'f');const w=z-a,n=o.n||Math.max(3,Math.round(w/(h*.72)));if(low){if(h<.5)return;for(let i=1;i<n;i++)B.panel(F,a+w*i/n-.015,a+w*i/n+.015,y,y+h,d);return}if(lite||h<.5){const N=Math.round(n*1.5);for(let i=1;i<N;i++)B.panel(F,a+w*i/N-.014,a+w*i/N+.014,y,y+h,d);return}const r=Math.min(w/n/2,(h-.07)/2),my=y+h/2-.005;for(let i=0;i<n;i++){const c=a+(i+.5)*w/n,N=h<.7?6:8,P=(k,q)=>[c+cos((k+.5)*2*PI/N)*q,my+sin((k+.5)*2*PI/N)*q,d];for(let k=0;k<N;k++)q4(P(k,r),P(k+1,r),P(k+1,r-.026),P(k,r-.026),[0,0,1]);B.panel(F,c-.04,c+.04,my-.04,my+.04,d+.01);if(h>.5)B.panel(F,c-.011,c+.011,y,my-r,d);if(i)B.panel(F,a+i*w/n-.011,a+i*w/n+.011,y,y+h,d)}};
  // spiked railing on the sill or the ground
  const spikes=(a,z,y,h,d)=>{LOOK.iron();const n=Math.round((z-a)/(low?.45:.24));for(let i=0;i<=n;i++){const s=a+(z-a)*i/n;B.panel(F,s-.011,s+.011,y,y+h,d);if(!low&&!(i%2))t3([s-.03,y+h,d],[s+.03,y+h,d],[s,y+h+.13,d])}B.box(F,a,z,y+h-.08,y+h-.05,d-.01,d+.015,'f');B.box(F,a,z,y+.1,y+.13,d-.01,d+.015,'f');if(!low)B.box(F,a,z,y+.26,y+.29,d-.01,d+.015,'f')};  const words=(t,f,s,h,H,d,c,max=9)=>{const q=ctx.txt(t,f);if(!q)return;const w=Math.min(max,q.w/64*H),k=w/(q.w/64*H);B.emis=.45;const br=F.breaks(s-w/2,s+w/2);for(let i=0;i<br.length-1;i++){const a=(br[i]-s+w/2)/w,b=(br[i+1]-s+w/2)/w,I=q.w-3;sign(B,F,br[i],br[i+1],h-H*k/2,h+H*k/2,d,{x:q.x+a*I,w:(b-a)*I+3,y:q.y},c)}B.emis=0};
  const mk=globalThis.OA_MK||(()=>{});mk(B,'start');
  // ================================================================ street level
  const CO=.47,snap=y=>Z.st-Math.round((Z.st-y)/CO)*CO;
  const run=(f)=>{let s=0;for(const b of BAYS.filter(b=>b.k==='q')){f(s,b.c-2.1,0);f(b.c-2.1,b.c+2.1,.1);s=b.c+2.1}f(s,F.L,0)};
  const FL={'shut':1,'win':1,'tall':1,'big':1};
  BAYS.forEach((b,i)=>{near(b.c);const{c,s0,s1,g,a}=b,q=b.k==='q',o=q?.1:0,gr=G(c),pt=snap(gr+.72),lo=Math.min(G(s0),G(s1),gr)-.35,round_=!q,ar={c,r:a,sp:Z.cr-a},A=q?.68:a,sill=FL[g]?pt:g==='oc'||g==='ocx'?(b.c>S.p1&&g==='oc'?pt:gr+.04):gr+.04,top=q?(g==='ocx'?20.72:18.5):Z.cr,sunk=-.04+o;
    const oc=q&&g==='oc'?{y:20.3,r:.5}:null;b.gr=gr;
    sel(c);LOOK.band();B.bake=true;
    const ops=[{a:c-A,z:c+A,list:[[sill,top,round_?ar:null]]}];wall(s0,s1,Math.min(pt,lo+.3),Z.st,low?o:sunk,ops);
    if(q)for(const[s,e]of[[s0,-1],[s1,1]])B.q(F,[s,lo,-.06],[s,lo,o],[s,Z.st,o],[s,Z.st,-.06],[e,0,0],'s');
    jamb(c-A,c+A,sill,top,o,-.62,round_?ar:null);B.bake=false;
    // plinth
    LOOK.trim();B.c=GRAN;{const P=(u,v)=>{if(v-u<.05)return;B.box(F,u,v,lo,pt,o-.04,o+.09,low?'ft':'flrt')};if(sill>gr+.3)P(s0,s1);else{P(s0,c-A);P(c+A,s1)}}
    if(!low){LOOK.band();const j=.022,n=Math.round((Z.st-pt)/CO);
      for(let k=0;k<n;k++){const y0=pt+k*CO+j,y1=pt+(k+1)*CO-j;
        if(q){if(y0<top&&(y1<top-.05)){bar(s0,c-A,y0,y1,sunk,o);bar(c+A,s1,y0,y1,sunk,o)}
          else if(oc){const r=.8,f=y=>Math.sqrt(Math.max(0,r*r-(y-oc.y)**2));for(const e of[-1,1]){const P=[[e<0?s0:s1,y0]],N=5;const ys=[...Array(N+1).keys()].map(i=>mix(y0,y1,i/N));for(const y of ys)P.push([c+e*Math.max(.001,f(y)*OV),y,1]);P.push([e<0?s0:s1,y1]);P[0][2]=0;P[P.length-2][2]=0;if(f(y0)>.01||f(y1)>.01)blk(P,sunk,o);else if(e<0)bar(s0,s1,y0,y1,sunk,o)}}
          else bar(s0,s1,y0,y1,sunk,o);continue}
        if(y1<ar.sp){bar(s0,c-a,y0,y1,sunk,o);bar(c+a,s1,y0,y1,sunk,o);continue}
        const DY=Z.st-ar.sp,th=y=>82*RAD*Math.pow(Math.max(0,(y-ar.sp))/DY,.8),u0=y0-j,u1=y1+j,t0=th(u0),t1=th(u1);
        for(const e of[-1,1]){const E=e<0?s0:s1,P=[],X=(t,r)=>[c+e*cos(t)*r,ar.sp+sin(t)*r];P.push([E,y0]);
          if(u0<=ar.sp){P.push([c+e*a,y0,1]);P.push([c+e*a,ar.sp,1])}else{const k=(u0-ar.sp)/Math.tan(t0);if(k>a*cos(t0)+.02)P.push([c+e*k,y0]);P.push([...X(t0+j/a,a),1])}
          for(let m=1;m<3;m++)P.push([...X(mix(t0,t1,m/3),a),1]);P.push(X(t1-j/a,a));const k=(u1-ar.sp)/Math.tan(t1);if(k>a*cos(t1)+.02)P.push([c+e*k,y1]);P.push([E,y1,1]);blk(P,sunk,o)}}
      }
    // keystone
    if(!q&&g!=='gate'&&b.k!=='c'){LOOK.trim();scroll(c,.42,20.62,Z.st,.34)}
    if(q){sel(c);LOOK.trim();
      if(oc){const N=low?10:18,ring=(r0,d0,r1,d1)=>{for(let i=0;i<N;i++){const t=i*2*PI/N,u=(i+1)*2*PI/N,P=(t,r,d)=>[c+cos(t)*r*OV,oc.y+sin(t)*r,d+o];q4(P(t,r0,d0),P(u,r0,d0),P(u,r1,d1),P(t,r1,d1),[(r1>r0?1:-1)*cos(t)*(d0-d1),(r1>r0?1:-1)*sin(t)*(d0-d1),Math.abs(r1-r0)+.001],r1<r0?[1,1,.5,.5]:1)}};ring(.8,-.04,.77,.1);ring(.77,.1,.6,.12);ring(.6,.12,.53,.05);{for(let i=0;i<N;i++){const t=i*2*PI/N,u=(i+1)*2*PI/N,P=(t,r,d)=>[c+cos(t)*r*OV,oc.y+sin(t)*r,d+o];q4(P(t,.53,.05),P(u,.53,.05),P(u,.53,-.0),P(t,.53,0),[-cos(t),-sin(t),0],[.8,.8,.4,.4])}}
          LOOK.frame();{const P=[...Array(N).keys()].map(i=>[c+cos(i*2*PI/N)*.55*OV,oc.y+sin(i*2*PI/N)*.55]);B.c=[30,34,36];sheet(P,o+.004)}if(!low){LOOK.iron();for(const r of[.47,.24])for(let i=0;i<12;i++){const P=(k,q)=>[c+cos(k*PI/6)*q*OV,oc.y+sin(k*PI/6)*q,o+.02];q4(P(i,r),P(i+1,r),P(i+1,r-.02),P(i,r-.02),[0,0,1])}for(let i=0;i<8;i++){const t=i*PI/4,P=(r,w)=>[c+(cos(t)*r-sin(t)*w)*OV,oc.y+sin(t)*r+cos(t)*w,o+.02];q4(P(.24,-.01),P(.24,.01),P(.5,.01),P(.5,-.01),[0,0,1])}}
          if(!low){LOOK.trim();for(const e of[-1,1]){const P=[];for(let i=0;i<=9;i++){const t=(86-i*12.5)*RAD;P.push([c+e*cos(t)*.95*1.2,oc.y+sin(t)*.95])}P.push([c+e*1.16,19.9],[c+e*1.15,19.7],[c+e*1.13,19.5]);chain(P,.1,o);leaf(c,21.28,PI/2+e*.9,.42,.15,o,.09);leaf(c,21.22,PI/2+e*1.5,.5,.14,o,.08)}leaf(c,21.24,PI/2,.34,.16,o,.1)}
      }
      // the square opening under it: a lintel with three stones
      if(g==='ocx'){scroll(c,.42,20.7,Z.st,.34,.1)}else{const L=.4;B.box(F,c-.95,c+.95,18.5,18.5+L,o-.02,o+.07,'flrtb');B.box(F,c-.17,c+.17,18.5,18.5+L+.32,o,o+.16,'flrtb');for(const e of[-1,1])B.box(F,c+e*.78-.1,c+e*.78+.1,sill,18.5,o-.02,o+.05,'flr')}
    }
    // what fills the opening
    const sd=i*29+11,D=-.5;sel(c);
    const V3=[1/3,2/3],LV=(...y)=>y;
    if(q){const gl=g==='oc'&&c<S.p0;if(gl){set(MAT.PLAIN,[122,158,152]);B.panel(F,c-A,c+A,sill,top,D);LOOK.frame();B.box(F,c-A,c-A+.06,sill,top,D,D+.06,'fr');B.box(F,c+A-.06,c+A,sill,top,D,D+.06,'fl');B.box(F,c-A,c+A,top-.07,top,D,D+.06,'fb');if(!low){set(MAT.PLAIN,[232,238,236]);B.panel(F,c-.24,c+.16,gr+1.5,gr+1.62,D+.01);set(MAT.PLAIN,[44,112,92]);B.panel(F,c-.22,c+.14,gr+1.57,gr+1.61,D+.015)}}else{light(c-A,c+A,sill,top,D,sd,[.5],[mix(sill,top,g==='ocx'?.68:.6)]);if(g==='oc'){sel(c,'hi');iron(c-A,c+A,sill,.75,-.1,{n:2})}}}
    else if(g==='win'||g==='tall'||g==='big'){const y=[mix(sill,ar.sp,g==='win'?.45:.52),ar.sp-.03];light(c-a,c+a,sill,top,D,sd,g==='win'?[.33,.67]:[.25,.5,.75],y,{ar});if(!low){LOOK.frame();B.box(F,c-.03,c+.03,ar.sp,Z.cr-.04,D,D+.07,'f')}sel(c,low?'hero':'hi');spikes(c-a+.03,c+a-.03,sill,g==='win'?.55:.95,-.12)}
    else if(g==='shop'||g==='doors'||g==='shut'||g==='name'){if(g==='name')words('ONE ALDWYCH HOTEL','deco',c,ar.sp-.48,.3,D+.128,GILT,a*1.8);const fs=ar.sp-.95;light(c-a,c+a,ar.sp-.05,top,D,sd,V3,[],{ar});set(MAT.PLAIN,[26,27,29]);B.box(F,c-a,c+a,fs,ar.sp-.02,D,D+.12,'ftb');
      if(g==='shop'||g==='name'){light(c-a,c+a,sill,fs,D,sd+3,[.26,.74],[sill+.35]);if(!low){sel(c,'hi');spikes(c-a+.05,c+a-.05,gr+.05,.8,-.08)}}
      else if(g==='doors'){set(MAT.PLAIN,BLACK);B.panel(F,c-a,c+a,sill,fs,D);if(!low)for(const e of[-1,1]){set(MAT.PLAIN,[32,33,35]);B.box(F,c+e*a*.5-a*.44,c+e*a*.5+a*.44,sill+.1,fs-.1,D,D+.05,'flrt');set(MAT.PLAIN,[222,224,222]);B.panel(F,c+e*.28-.11,c+e*.28+.11,gr+1.45,gr+1.7,D+.06)}}
      else{set(MAT.PLAIN,[34,35,37]);const n=low?1:12;for(let k=0;k<n;k++)B.box(F,c-a,c+a,mix(sill,fs,k/n),mix(sill,fs,(k+.86)/n),D,D+.05,low?'f':'ft');if(!low){sel(c,'hi');spikes(c-a+.03,c+a-.03,sill,.95,-.06)}}}
    else{ // the three great doorways: iron gates, a lunette with a gilded festoon, the name on the bar between
      const ent=g==='ent',w=a,fs=ar.sp-.5;const arw={c,r:w,sp:ar.sp};pane(c-w,c+w,fs,top,D-.05,sd,arw);set(MAT.PLAIN,BLACK);B.box(F,c-w,c+w,fs,ar.sp+.02,D-.05,D+.1,'ftb');if(g!=='gates')words(ent?'ONE ALDWYCH':'ONE ALDWYCH HOTEL','deco',c,ar.sp-.24,.26,D+.108,GILT,w*1.72);
      light(c-w,c+w,sill,fs,D-.05,sd+5,g==='gate'?[.25,.5,.75]:[.25,.5,.75],[sill+.35],{t:.04});
      LOOK.iron();const I=(r,a0,a1,n,t=.022)=>{for(let i=0;i<n;i++){const P=(k,q)=>[c+cos(mix(a0,a1,k/n))*q,ar.sp+sin(mix(a0,a1,k/n))*q,D+.05];q4(P(i,r+t),P(i+1,r+t),P(i+1,r-t),P(i,r-t),[0,0,1])}};I(w-.05,0,PI,ARC,.05);if(!low){I(w*.62,0,PI,10);for(let i=1;i<8;i++){const t=PI*i/8,P=(r,k)=>[c+cos(t)*r-sin(t)*k,ar.sp+sin(t)*r+cos(t)*k,D+.05];q4(P(w*.2,-.014),P(w*.2,.014),P(w-.05,.014),P(w-.05,-.014),[0,0,1])}
        // festoon: a bow at the crown, two strings of husks falling to the ends of the bar
        g==='gates'?set(MAT.STUCCO,[196,198,190]):set(MAT.PLAIN,[212,172,92]);for(const e of[-1,1]){const P=[];for(let i=0;i<=11;i++){const t=i/11;P.push([c+e*mix(.06,w*.66,Math.pow(t,.62)),ar.sp+mix(w*.84,.1,Math.pow(t,1.25))])}chain(P,.062,D+.06);leaf(c,ar.sp+w*.84,PI/2+e*1.1,.3,.12,D+.06,.05);leaf(c,ar.sp+w*.84,-PI/2+e*.5,.24,.08,D+.06,.05);}
        if(ent)for(const e of[-1,1]){const y=sill+1.5,x=c+e*.28,p=.15;t3([x-p*.7,y,D+.05],[x,y+p,D+.05],[x,y,D+.08],[-1,1,1]);t3([x+p*.7,y,D+.05],[x,y+p,D+.05],[x,y,D+.08],[1,1,1]);t3([x-p*.7,y,D+.05],[x,y-p,D+.05],[x,y,D+.08],[-1,-1,1]);t3([x+p*.7,y,D+.05],[x,y-p,D+.05],[x,y,D+.08],[1,-1,1])}
        else if(g==='gates'){sel(c,'hi');LOOK.iron();for(const e of[-1,1]){for(let k=0;k<=5;k++){const s=c+e*(.12+k*w*.17);B.box(F,s-.013,s+.013,sill,fs,D+.03,D+.06,'flr')}for(const y of[sill+.12,sill+1.05,fs-.12])B.box(F,c+Math.min(e*.1,e*w),c+Math.max(e*.1,e*w),y,y+.035,D+.03,D+.07,'ft');g==='gates'?set(MAT.STUCCO,[196,198,190]):set(MAT.PLAIN,[206,170,96]);if(g==='gates'){const x=c+e*w*.5;for(const q of[-.17,.17])for(const y of[.28,-.28])t3([x+q,sill+2,D+.07],[x,sill+2+y,D+.07],[x,sill+2,D+.11],[q,y,1]);leaf(x,sill+.5,PI/2,.34,.2,D+.07,.04)}for(const k of[.28,.72]){const x=c+e*w*k;chain(sag(x-w*.17,x+w*.17,fs-.32,fs-.32,.2,5),.035,D+.07)}LOOK.iron()}}}
      // lamps held out beside the door
      if(g==='gate'||ent){LOOK.trim()}
    }
    // moulded edge round the great arches of the centre bays
    if(g==='gate'||g==='gates'||b.k==='c'){sel(c);LOOK.trim();const P=(t,r,d)=>[c+cos(t)*r,ar.sp+sin(t)*r,d],pr=[[a,0],[a+.02,.06],[a+.16,.07],[a+.2,0]];for(let j=0;j<3;j++)for(let i=0;i<ARC;i++){const t=PI*i/ARC,u=PI*(i+1)/ARC;q4(P(t,...pr[j]),P(u,...pr[j]),P(u,...pr[j+1]),P(t,...pr[j+1]),[cos(t)*(j-1),sin(t)*(j-1),.5])}}
  });
  mk(B,'ground');
  // ================================================================ the string course and the three balconies
  const ST=[[-.07,Z.st-.01],[.06,Z.st+.02],[.08,Z.st+.09],[.2,Z.st+.17],[.22,Z.st+.28],[.12,Z.s1],[-.05,Z.s1+.02]],lowP=p=>low?p.filter((_,i)=>i===0||i===p.length-1||i%2):p;
  const bal0=pro(-51.6),bal1=pro(51.6);
  const seg=(a,z,f)=>{const n=Math.max(1,Math.ceil((z-a)/40));for(let i=0;i<n;i++){const u=mix(a,z,i/n),v=mix(a,z,(i+1)/n);sel((u+v)/2);f(u,v)}};
  LOOK.trim();run((a,z,o)=>{const P=lowP(ST).map(([d,h])=>[d+o,h]);B.bake=true;if(a<bal0&&z>bal1){seg(a,bal0,(u,v)=>B.mould(F,u,v,P));seg(bal1,z,(u,v)=>B.mould(F,u,v,P))}else seg(a,z,(u,v)=>B.mould(F,u,v,P));B.bake=false});
  // the slab under a balcony: [half width, projection]
  const slab=(c,w,x,y0,y1)=>{B.bake=true;B.mould(F,c-w,c+w,lowP([[0,y0-.06],[x*.5,y0-.04],[x*.62,y0+.03],[x*.86,y0+.08],[x*.9,y0+(y1-y0)*.45],[x,y0+(y1-y0)*.62],[x,y1-.04],[x-.05,y1],[0,y1]]),{m0:0,m1:0});B.bake=false};
  // the head of a woman over the door, diademed, her hair drawn back and a pleated collar under her chin: one surface, worked from the shape of a face
  const mask=(c,y,d)=>{LOOK.trim();const g=(x,m,s)=>Math.exp(-(((x-m)/s)**2)),XS=[0,.018,.04,.07,.105,.145,.18,.205],X=[...XS.slice(1).map(v=>-v).reverse(),...XS],Y=[-.28,-.25,-.215,-.18,-.155,-.14,-.12,-.095,-.07,-.03,.01,.045,.075,.11,.16,.21,.25],jaw=v=>v<-.03?1-.6*((-.03-v)/.25)**1.6:v>.1?1-.35*((v-.1)/.15)**2:1;
    const H=(x,v)=>{const a=Math.abs(x),q=a/(.21*jaw(v)),e=Math.max(0,1-q*q*.96)**.5*Math.max(.05,1-((v+.01)/.31)**2)**.35;let z=.06+.2*e;const n=v<.05&&v>-.085?(.05-v)/.135:0;z+=(n>0?.016+.05*n:.016*g(v,.05,.04))*g(x,0,.017+.016*n);z-=.034*g(a,.074,.036)*g(v,.045,.024);z+=.02*g(a,.074,.022)*g(v,.043,.013);z+=.014*g(a,.07,.05)*g(v,.09,.018);z+=.016*g(a,.1,.045)*g(v,-.05,.05);z+=.02*g(x,0,.05)*(g(v,-.137,.012)+g(v,-.162,.013));z-=.018*g(x,0,.055)*g(v,-.149,.006);z+=.022*g(x,0,.05)*g(v,-.225,.03);return z};
    const N=X.length,I=Y.map(v=>X.map(x=>{const k=jaw(v),e=.006,u=x*k,hx=(H(u+e,v)-H(u-e,v))/2/e,hy=(H(u,v+e)-H(u,v-e))/2/e,l=hyp(hx,hy,1);return B.fv(F,c+u,y+v,d+H(u,v),-hx/l,-hy/l,1/l,u,v,Math.max(.45,1-Math.max(0,-.2+hyp(hx,hy)*.25)))}));for(let j=0;j<Y.length-1;j++)for(let i=0;i<N-1;i++){B.tri(I[j][i],I[j][i+1],I[j+1][i+1]);B.tri(I[j][i],I[j+1][i+1],I[j+1][i])}
    for(const e of[-1,1]){for(let k=0;k<6;k++){const a=(78-k*26)*RAD;bud(c+e*cos(a)*.235,y+.02+sin(a)*.265,.07,.075,.17,d+.02,6)}for(let k=0;k<3;k++)leaf(c+e*(.05+k*.085),y-.25+.03*k,-PI/2+e*(.15+k*.42),.19,.11,d+.03,.1);leaf(c+e*.1,y+.27,PI/2-e*.55,.2,.16,d+.05,.09)}leaf(c,y+.27,PI/2,.22,.17,d+.1,.1)};
  lite=low;
  // --- the prow: slab on two pairs of brackets
  {const c=S.ax,X=.55,y=Z.s1;sel(c);LOOK.trim();slab(c,bal1-c,X,Z.st-.06,y);
    for(const e of[-1,1])for(const a of[34.2,47.7]){bracket(c+e*a*DEG,.54,19.78,Z.st-.14,.52)}
    if(!low){for(const e of[-1,1]){bay(sag(c+e*.3,c+e*28.5*DEG,21.35,21.66,.5,8),.2,.02);for(const q of[12,22])B.box(F,c+e*q*DEG-.14,c+e*q*DEG+.14,Z.st-.22,Z.st-.06,0,.34,'flrb');{const q=c+e*41*DEG;bud(q,21.35,.15,.19,.15,.0,8);for(const g of[-1,1])leaf(q+g*.06,21.5,PI/2-g*.9,.2,.12,.03,.06);chain([[q,21.18],[q,21.02],[q,20.88]],.07,.01)}}mask(c,21.3,.08)}else{chain(sag(pro(-27),c,21.6,21.5,.4,3),.15,.03);chain(sag(c,pro(27),21.5,21.6,.4,3),.15,.03)}
    // balustrade between blocks carved with a cloth hung from two knobs
    LOOK.trim();const d0=X-.34,d1=X-.1,b=33.5*DEG,t=Z.s1+.66,tb=Z.s1+.88;const m=11.5*DEG;const fo={fine:1,st:.22};balus(c-b,c-m-.12,y,t,d0,d1,fo);balus(c-m+.12,c+m-.12,y,t,d0,d1,fo);balus(c+m+.12,c+b,y,t,d0,d1,fo);for(const e of[-1,1]){B.box(F,c+e*m-.13,c+e*m+.13,y,t+.02,d0-.03,d1+.05,'flrt');const u=c+e*33.5*DEG,v=c+e*50.5*DEG,A=Math.min(u,v),E=Math.max(u,v);B.box(F,A,E,y,y+.2,0,d1+.08,'flrt');B.box(F,A+.03,E-.03,y+.2,tb,0,d1+.03,'flrt');B.box(F,(A+E)/2-.09,(A+E)/2+.09,y+.03,tb+.03,0,d1+.05,'flrt');
      if(!low){const k=d1+.045,M=(A+E)/2,w=(E-A)/2-.17;cloth(M-w,M+w,tb-.1,.3,k)}}}
  // --- over the middle of Wellington Street, and over the hotel's door in Aldwych
  for(const b of BAYS.filter(b=>b.k==='c')){const c=b.c,X=.85,y=Z.s1,w=2.55;sel(c);LOOK.trim();slab(c,w,X,Z.st-.1,y);for(const e of[-1,1]){bracket(c+e*2.02,.54,19.9,Z.st-.16,.74);if(!low){bay(sag(c+e*.35,c+e*1.72,21.3,21.6,.38,7),.18,.02);chain([0,1,2,3].map(k=>[c+e*2.42,21.5-k*.17]),.1,.02)}}
    if(!low){{bud(c,21.28,.3,.38,.2,0,10);bud(c,21.28,.2,.27,.1,.17,10);for(const e of[-1,1]){leaf(c+e*.1,21.62,PI/2-e*.9,.34,.2,.1,.09);leaf(c+e*.24,21.2,-PI/2+e*.9,.34,.18,.05,.08);leaf(c+e*.24,21.4,PI/2-e*1.5,.3,.18,.05,.08)}bud(c,21.68,.11,.1,.16,.1)}}else B.box(F,c-.3,c+.3,20.95,21.7,0,.2,'flrb');
    const d0=X-.36,d1=X-.1,t=y+.72;for(const e of[-1,1]){B.box(F,c+e*(w-.38)-.3,c+e*(w-.38)+.3,y,t+.1,0,d1+.04,'flrt')}B.box(F,c-.16,c+.16,y,t+.02,d0-.03,d1+.03,'flrt');balus(c-w+.7,c-.16,y,t,d0,d1);balus(c+.16,c+w-.7,y,t,d0,d1)}
  mk(B,'balconies');
  // ================================================================ the upper storeys
  const top=Z.en;
  BAYS.forEach((b,i)=>{near(b.c);const{c,s0,s1,u,k,plain,oval}=b,q=k==='q',o=q?.1:0,sd=i*37+5,W=[Z.w1,Z.w2,Z.w3],D=-.5,a=c-u,z=c+u;sel(c);B.bake=true;
    const u3=q?u:Math.min(u,k==='p'?.92:u-.06),L=q?[{a,z,list:[[Z.s1,Z.w1[1]],[Z.w2[0],Z.w2[1]],...(oval?[]:[W[2]])]}]:[{a,z,list:[[Z.s1,Z.w2[1]]]}];
    LOOK.wall();if(q&&!low){LOOK.band();B.c=STONE}else if(q)set(MAT.RUSTIC,STONE);
    if(q)wall(s0,s1,Z.s1-.02,top,low?o:o-.04,L);else{wall(s0,s1,Z.s1-.02,29.4,0,L);wall(s0,s1,29.4,top,0,[{a:c-u3,z:c+u3,list:[W[2]]}])}
    if(q)for(const e of[[s0,-1],[s1,1]])B.q(F,[e[0],Z.s1,-.02],[e[0],Z.s1,o],[e[0],top,o],[e[0],top,-.02],[e[1],0,0],'s');
    LOOK.trim();if(q)for(const[y0,y1]of[[Z.s1,Z.w1[1]],Z.w2,...(oval?[]:[Z.w3])])jamb(a,z,y0,y1,o,D,null);else{jamb(a,z,Z.s1,Z.w2[1],0,D,null);jamb(c-u3,c+u3,...W[2],0,D,null)}B.bake=false;
    // banded stone
    if(q&&!low){LOOK.band();B.c=STONE;const st=.372,n=Math.floor((top-Z.s1)/st),j=.02;for(let m=0;m<n;m++){const y0=Z.s1+.05+m*st+j,y1=Z.s1+.05+(m+1)*st-j,cut=[[Z.s1,Z.w1[1]],Z.w2,...(oval?[]:[Z.w3])].some(([p,r])=>y1>p+.02&&y0<r-.02);if(cut){bar(s0,a,y0,y1,o-.04,o);bar(z,s1,y0,y1,o-.04,o)}else bar(s0,s1,y0,y1,o-.04,o)}
      LOOK.trim();for(const[,y]of[Z.w1,Z.w2]){for(let m=-2;m<=2;m++){const w=(u+.12)/5,x=m*2*w,f=.1*m,h=.58;q4([c+x-w+.012,y,o+.03],[c+x+w-.012,y,o+.03],[c+x+w-.012+f,y+h,o+.03],[c+x-w+.012+f,y+h,o+.03],[0,0,1]);q4([c+x-w+.012,y,o+.03],[c+x+w-.012,y,o+.03],[c+x+w-.012,y,o],[c+x-w+.012,y,o],[0,-1,0],.5);for(const e of[-1,1])q4([c+x+e*(w-.012),y,o+.03],[c+x+e*(w-.012)+f,y+h,o+.03],[c+x+e*(w-.012)+f,y+h,o],[c+x+e*(w-.012),y,o],[e,0,0],.7)}}}
    // first floor window behind its little balustrade, second floor window behind iron
    LOOK.trim();if(k==='n'||q)balus(a+.01,z-.01,Z.s1+.02,Z.s1+.86,-.22+o,-.02+o,{st:.29});
    const wide=u>1;light(a,z,Z.s1+.02,Z.w1[1],D,sd,wide?[.28,.72]:[.5],[mix(...Z.w1,.62)]);light(a,z,...Z.w2,D,sd+1,wide?[.28,.72]:[.5],[mix(...Z.w2,.44),mix(...Z.w2,.72)]);if(!oval)light(c-u3,c+u3,...Z.w3,D,sd+2,wide?[.02,.28,.72,.98]:[.03,.5,.97],[Z.w3[0]+.05,mix(...Z.w3,.5)],{});
    if(!q){LOOK.trim();B.box(F,a,z,Z.w1[1],Z.w2[0]-.14,D,-.1,'fb');B.mould(F,a,z,low?[[-.1,Z.w2[0]-.16],[-.02,Z.w2[0]-.04],[-.3,Z.w2[0]]]:[[-.1,Z.w2[0]-.2],[-.04,Z.w2[0]-.14],[-.02,Z.w2[0]-.02],[-.3,Z.w2[0]]]);if(!low){sel(c,'hi');LOOK.deep();const n=Math.round(u*2/.19);for(let m=0;m<n;m++){const s=a+(m+.5)*(z-a)/n;B.panel(F,s-.03,s+.03,Z.w1[1]+.16,Z.w2[0]-.28,-.096)}}}
    sel(c,low?'hero':'hi');iron(a,z,Z.w2[0],.62,o-.07,{n:wide?4:3});if(k!=='p'&&k!=='c'&&!oval)iron(c-u3,c+u3,Z.w3[0],.34,o-.07,{n:4});
    sel(c);LOOK.trim();
    if(oval){const P=[];for(let i=0;i<=14;i++){const a=i*2*PI/14;P.push([c+cos(a)*.5,31.05+sin(a)*.8])}chain(P,.13,o)}if(q){return}
    // third floor: a plain sunk margin
    if(!lite)surround(c-u3,c+u3,Z.w3[0]-.02,Z.w3[1],[[0,.015],[.09,.02],[.1,.045],[.17,.045],[.18,0]]);
    if(k==='n'){ // one tall stepped frame round both windows, a wreath on its head and strings of bay leaves over its shoulders
      const pr=low?[[.02,.02],[.34,.09]]:[[0,.02],[.1,.02],[.105,.05],[.2,.05],[.205,.085],[.29,.085],[.31,.12],[.36,.12],[.37,0]];surround(a,z,Z.s1+.02,Z.w2[1],pr);if(!low){B.box(F,a-.4,a-.02,Z.s1,Z.s1+.3,0,.13,'flrt');B.box(F,z+.02,z+.4,Z.s1,Z.s1+.3,0,.13,'flrt')}
      const X=u+.44,y=Z.w2[1]+.42;if(plain){B.mould(F,a-.42,z+.42,[[0,y-.1],[.12,y-.06],[.2,y+.06],[.2,y+.12],[0,y+.16]],{m0:0,m1:0});return}if(low){chain([[c,y+.1],[c-X,y],[c-X,Z.w2[1]-1.1]],.12,.03);chain([[c,y+.1],[c+X,y],[c+X,Z.w2[1]-1.1]],.12,.03)}
      else{sel(c,'hi');LOOK.trim();wreath(c,y+.1,.16,.095,.1,6);for(const e of[-1,1]){chain([...sag(c+e*.2,c+e*(X-.1),y+.22,y+.12,.09,4)],.11,.1);leaf(c+e*.1,y+.3,PI/2+e*-.2+(e>0?-.9:.9),.34,.13,.1,.08);B.box(F,c+e*X-.13,c+e*X+.13,y-.02,y+.16,0,.17,'flrtb');chain([...Array(6).keys()].map(m=>[c+e*X,y-.04-m*.29]),.122,.03)}}}
    else if(k==='c'||k==='p'){ // the middle bays: strips of coin carving, brackets and a balcony with an iron rail
      const px=k==='p'?20.7*DEG:1.34,wd=.15,bw=k==='p'?1.98:1.75,X=k==='p'?.72:.78,ys=29.72;surround(a,z,Z.s1+.02,Z.w2[1],low?[[0,.02],[.18,.05],[.18,0]]:[[0,.02],[.08,.02],[.085,.05],[.17,.05],[.18,0]]);
      for(const e of[-1,1]){const s=c+e*px;B.box(F,s-wd,s+wd,Z.s1,28.25,0,.1,'flr');if(!low){sel(c,'hi');LOOK.trim();for(const g of[-1,1])B.box(F,s+g*wd*.86-.02,s+g*wd*.86+.02,Z.s1+.7,28.1,.1,.125,'flr');for(let m=0;m<(28.05-23.1)/.28;m++){const y=23.1+m*.28,N=6,P=(i,r)=>[s+cos(i*2*PI/N)*r,y+sin(i*2*PI/N)*r,.125-(r<.08?.02:0)];for(let i=0;i<N;i++)q4(P(i,.118),P(i+1,.118),P(i+1,.068),P(i,.068),[cos((i+.5)*2*PI/N)*-.3,sin((i+.5)*2*PI/N)*-.3,1],[1,1,.55,.55])}sel(c);LOOK.trim()}scroll(s,.34,28.2,29.38,.52,.04);if(!low){chain([0,1,2,3,4].map(m=>[s+e*.27,29.2-m*.17]),.09,.02)}}
      if(!low){for(const e of[-1,1])chain(sag(c+e*.16,c+e*(px-.2),29.2,29.28,.14,6),.08,.03)}B.box(F,c-.14,c+.14,Z.w2[1]+.02,29.36,0,.22,'flrb');
      slab(c,bw,X,29.38,ys);const R0=X-.1;sel(c,low?'hero':'hi');iron(c-bw+.1,c+bw-.1,ys,.78,R0,{n:k==='p'?7:7});LOOK.iron();for(const e of[-1,1]){const s=c+e*(bw-.1);B.q(F,[s,ys+.74,0],[s,ys+.74,R0],[s,ys+.78,R0],[s,ys+.78,0],[e,0,0],'s');for(let m=0;m<(low?2:6);m++){const d=m*R0/6;B.q(F,[s,ys,d],[s,ys,d+.03],[s,ys+.76,d+.03],[s,ys+.76,d],[e,0,0],'s')}}}
  });
  // the brackets of the frieze, one on each side of every window, with a festoon between each pair
  lite=low;{const P=[];for(const b of BAYS){const x=b.k==='q'?0:b.k==='p'?24.5*DEG:b.k==='c'?1.5:b.u+.42;if(x)P.push([b.c-x,0,b.plain],[b.c+x,1,b.plain])}P.push([pro(-56.2),0],[pro(-30.8),2],[pro(30.8),2],[pro(56.2),1]);P.sort((a,b)=>a[0]-b[0]);
    for(const[s]of P){near(s);sel(s);LOOK.trim();if(lite){B.box(F,s-.15,s+.15,31.75,32.3,0,.34,low?'fb':'flrb');B.panel(F,s-.13,s+.13,30.75,31.75,.1);continue}corbel(s,.26,[[0,30.98],[.07,31],[.09,31.3],[.2,31.62],[.27,31.86],[.27,31.95]]);B.box(F,s-.17,s+.17,31.95,32.3,0,.36,'flrb');{const d=.36,y=32.13,r=.11;for(const[a,b]of[[0,1],[1,2],[2,3],[3,0]]){const Q=k=>[s+[-r,r,r,-r][k],y+[-r,-r,r,r][k],d];t3(Q(a),Q(b),[s,y,d+.07],[[0,-1,1],[1,0,1],[0,1,1],[-1,0,1]][a])}}B.box(F,s-.14,s+.14,30.72,30.98,0,.12,'flrb')}
    for(let i=0;i<P.length-1;i++){const a=P[i][0],z=P[i+1][0],m=(a+z)/2,w=z-a;near(m);if(w>2.5||w<.5||BAYS.some(b=>Math.abs(b.c-m)<.5)||inQ(m))continue;sel(m,low?'hero':'hi');LOOK.trim();const n=low?2:Math.max(6,Math.round(w/.24));if((w>.7||!low)&&!(P[i][2]&&P[i+1][2]))chain(sag(a+.14,z-.14,32.02,32.02,Math.min(.55,w*.36),n),low?.15:.13,.02);B.box(F,a,z,30.96,31.02,0,.035,low?'f':'ftb');if(!low){for(let k=0;k<5;k++)B.box(F,m-w*.28+k*w*.14-.05,m-w*.28+k*w*.14+.05,32.08,32.16,0,.03,'f')}}}
  mk(B,'upper');
  // ================================================================ trophies of the arts on the two blank panels of the prow
  lite=low;for(const e of[-1,1]){const c=pro(e*42),y=28.1;sel(c);LOOK.trim();if(low){const P=[...Array(10).keys()].map(i=>[c+cos(i*PI/5)*.5,y+.85+sin(i*PI/5)*1.3]);sheet(P,.08);for(let i=0;i<10;i++){const a=P[i],b=P[(i+1)%10];q4([...a,.08],[...b,.08],[b[0]*1.0,b[1],0],[a[0],a[1],0],[cos(i*PI/5),sin(i*PI/5),.3],.85)}continue}
    sel(c,'hi');const L=(x,h,a,l,w=.15,d=.02,up=.07)=>leaf(c+x,h,a,l,w,d,up),O=(x,h,r,w,d,n=8)=>{const P=(i,q,z)=>[c+x+cos(i*2*PI/n)*q,h+sin(i*2*PI/n)*q,z];for(let i=0;i<n;i++){q4(P(i,r,d),P(i+1,r,d),P(i+1,r-w,d),P(i,r-w,d),[0,0,1]);q4(P(i,r,d),P(i+1,r,d),P(i+1,r,0),P(i,r,0),[cos((i+.5)*2*PI/n),sin((i+.5)*2*PI/n),0],[.8,.8,.4,.4])}};
    const slab2=(x,h,w,t,a,d0,d1)=>{const r=(u,v)=>[c+x+u*cos(a)-v*sin(a),h+u*sin(a)+v*cos(a)],K=[r(-w,-t),r(w,-t),r(w,t),r(-w,t)];q4(...K.map(p=>[...p,d1]),[0,0,1]);for(let i=0;i<4;i++){const p=K[i],q=K[(i+1)%4],m=(i*PI/2-PI/2)+a;q4([...p,d0],[...q,d0],[...q,d1],[...p,d1],[cos(m),sin(m),0],.62)}};
    // the ring and bow it hangs by, the ribbon falling behind
    O(0,30.45,.085,.04,.07);for(const g of[-1,1]){L(.02*g,30.28,g>0?.25:PI-.25,.22,.16,.05,.09);L(.02*g,30.26,-PI/2+g*.85,.24,.1,.03,.06)}bud(c,30.27,.06,.055,.13,.02);chain([[c,30.2],[c-.05,30.02],[c+.02,29.86],[c-.03,29.7]],.1,.02);
    // bay and roses on the left, a plume and a torch on the right
    for(let k=0;k<11;k++){const a=PI*.5+.12+k*.23;L(-.16-.02*k,29.5-.045*k,a,.34-.02*Math.abs(k-4),.13,.02+.025*(k%3),.07)}for(const[x,h,q]of[[-.2,29.4,.095],[-.33,29.27,.09],[-.12,29.27,.085],[-.42,29.12,.075]])bud(c+x,h,q,q,.13,.01,6);
    for(const[x,h,a,l,w]of[[.18,29.6,1.5,.34,.15],[.24,29.62,1.05,.34,.16],[.3,29.55,.55,.36,.17],[.34,29.47,.1,.3,.14],[.42,29.2,.75,.26,.13],[.45,29.14,.2,.28,.13],[.44,29.08,-.35,.24,.12]])L(x,h,a,l,w,.03,.09);for(let k=0;k<3;k++){const x=.1+k*.07,s=.1+k*.05;q4([c+x,29.15,.08],[c+x+.05,29.15,.08],[c+x+s+.06,29.62,.1],[c+x+s,29.62,.1],[0,0,1]);q4([c+x+.05,29.15,.08],[c+x+.05,29.15,0],[c+x+s+.06,29.62,0],[c+x+s+.06,29.62,.1],[1,-.3,0],.45)}
    // the palette, tilted, with a small head upon it; a lyre behind, a flask beside
    O(.44,28.98,.16,.05,.1);{const N=16,cx=c+.02,cy=28.82,E=(i,q,d)=>{const t=i*2*PI/N,x=cos(t)*.35*q,h=sin(t)*.47*q;return[cx+x+h*-.12,cy+h,d+.1+x*-.12]},R2=[[1,-.1],[1,.04],[.9,.05],[.84,.025],[0,.06]];for(let j=0;j<4;j++)for(let i=0;i<N;i++)q4(E(i,...R2[j]),E(i+1,...R2[j]),E(i+1,...R2[j+1]),E(i,...R2[j+1]),[cos(i*2*PI/N)*(j===2?-1:1),sin(i*2*PI/N)*(j===2?-1:1),j?1.4:.05],j?1:.55);bud(c+.02,28.86,.085,.11,.09,.14,6);}
    bud(c-.33,28.5,.15,.13,.17,0,7);O(-.43,28.72,.1,.04,.09,7);
    // a festoon under it, tassels, an overturned capital and two books
    bay(sag(c-.3,c+.44,28.34,28.56,.14,6),.085,.06);for(const[x,h]of[[.5,28.52],[-.44,28.26]]){bud(c+x,h,.055,.055,.08,.01);chain([0,1,2,3].map(k=>[c+x,h-.05-k*.11]),.075,.01)}
    slab2(-.0,28.02,.3,.07,-.72,0,.2);slab2(-.07,27.95,.24,.045,-.72,0,.16);slab2(-.16,27.84,.18,.12,-.72,0,.14);slab2(-.2,27.79,.2,.03,-.72,0,.17);slab2(.36,27.98,.15,.13,-.22,0,.1);slab2(.34,27.93,.16,.13,-.22,0,.06);slab2(.34,27.86,.17,.02,-.22,0,.14);
    // leaves and a knotted ribbon at the foot
    for(let k=0;k<8;k++){const q=(k-3.5)/3.5;L(q*.3,27.66-.07*(k%2)+.05*Math.abs(q),-PI/2+q*1.15,.26,.14,.01+.02*(k%2),.07)}bud(c,27.56,.08,.07,.12,.02);chain([[c,27.5],[c-.03,27.36],[c+.01,27.24]],.08,.02);for(const g of[-1,1]){L(0,27.22,-PI/2+g*1.25,.18,.11,.03,.07);L(0,27.2,-PI/2+g*.45,.22,.09,.02,.05)}}
  // ================================================================ the great cornice
  LOOK.trim();const lp=lowP;run((a,z,o)=>seg(a,z,(u,v)=>{const O=p=>p.map(([d,h])=>[d+o,h]);if(low){B.bake=true;B.mould(F,u,v,O([[0,32.25],[.15,32.72],[.6,32.76],[.7,33.02],[-.1-o,33.1]]));B.bake=false}
    else{B.bake=true;B.mould(F,u,v,O([[0,32.28],[.05,32.3],[.07,32.36],[.07,32.5],[.13,32.54],[.16,32.6],[.16,32.77]]));B.mould(F,u,v,O([[.16,32.77],[.6,32.77],[.6,32.89],[.65,32.93],[.7,33.02],[-.1-o,33.1]]));B.bake=false;const n=Math.round((v-u)/.62);for(let i=0;i<n;i++){const s=u+(i+.5)*(v-u)/n;B.box(F,s-.085,s+.085,32.61,32.77,o+.16,o+.53,'flrb',.9)}}}));
  if(!low)run((a,z,o)=>{LOOK.trim();seg(a,z,(u,v)=>{const br=F.breaks(u,v);for(let i=0;i<br.length-1;i++){const p=br[i],q=br[i+1];B.q(F,[p,32.37,o+.14],[q,32.37,o+.14],[q,32.5,o+.14],[p,32.5,o+.14],[0,0,1]);B.q(F,[p,32.37,o+.05],[q,32.37,o+.05],[q,32.37,o+.14],[p,32.37,o+.14],[0,-1,0],'t',[.4,.4,.6,.6])}});set(MAT.STUCCO,[72,67,60]);const n=Math.round((z-a)/.235);for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;if(!(i%12))sel(s,'hi');B.panel(F,s-.04,s+.04,32.37,32.5,o+.143)}});
  mk(B,'cornice');
  // ================================================================ attic, parapet, mansard
  const dr0=pro(-97),dr1=pro(97),inD=s=>s>dr0&&s<dr1,AT=-.08;
  const cells=[];BAYS.forEach((b,i)=>{if(b.k==='p')return;let{s0,s1}=b;if(b.c<S.ax&&s1>dr0)s1=dr0;if(b.c>S.ax&&s0<dr1)s0=dr1;if(Math.abs(b.c-pro(-78.3))<.1||Math.abs(b.c-pro(78.3))<.1)return;cells.push({b,i,s0,s1,hi:!!b.oval||b.k==='q'&&Math.abs(b.c-S.ax)<12})});
  for(const{b,i,s0,s1,hi}of cells){near(b.c);const pa=hi?37.65:Z.pa,gap=hi?0:.42;const c=b.c,u=b.u-.02,a=c-u,z=c+u,mid=b.k==='c';sel(c);set(MAT.STUCCO,PALE);B.bake=true;wall(s0,s1,33,pa,AT,[{a,z,list:hi?[Z.at]:[Z.at,[pa-gap,pa]]}]);jamb(a,z,...Z.at,AT,-.5,null);
    // thickness of the parapet
    for(const[u0,u1,h]of[[s0,a,pa],[a,z,pa-gap],[z,s1,pa]]){const br=F.breaks(u0,u1);for(let m=0;m<br.length-1;m++){B.q(F,[br[m],h,AT],[br[m+1],h,AT],[br[m+1],h,AT-.34],[br[m],h,AT-.34],[0,1,0],'t');B.q(F,[br[m],Z.eave-.5,AT-.34],[br[m+1],Z.eave-.5,AT-.34],[br[m+1],h,AT-.34],[br[m],h,AT-.34],[0,0,-1])}}if(gap)for(const[s,e]of[[a,1],[z,-1]])B.q(F,[s,pa-gap,AT],[s,pa-gap,AT-.34],[s,pa,AT-.34],[s,pa,AT],[e,0,0],'s');B.bake=false;
    B.mould(F,s0,s1,low?[[AT,36.05],[AT+.14,36.22],[AT,36.3]]:([[AT,36.03],[AT+.08,36.14],[AT+.14,36.2],[AT+.14,36.27],[AT,36.3]]),{m0:0,m1:0});light(a,z,...Z.at,-.4,i*41+9,[.03,.5,.97],[mix(...Z.at,.62)],{});LOOK.trim();if(!lite)surround(a,z,Z.at[0]-.1,Z.at[1],[[0,AT+.01],[.15,AT+.03],[.16,AT]]);
    sel(c,low?'hero':'hi');if(!hi)iron(a,z,Z.pa-.42,.42,AT-.1,{n:4});else for(const[s,e]of[[s0,-1],[s1,1]])B.q(F,[s,36.4,AT],[s,36.4,AT-.34],[s,pa,AT-.34],[s,pa,AT],[e,0,0],'s');
    if(!lite){LOOK.deep();for(const[p,r]of[[s0+.02,a-.34],[z+.34,s1-.02]])if(r-p>.6)for(const[q,w,h0,h1]of[[p+.1,r-.1,35.6,35.63],[p+.1,r-.1,33.7,33.73],[p+.1,p+.13,33.7,35.63],[r-.13,r-.1,33.7,35.63]])B.panel(F,q,w,h0,h1,AT+.004)}
    if(mid){sel(c);LOOK.trim();B.bake=true;B.box(F,c-1.35,c+1.35,36.3,37.5,AT-.3,AT+.12,'flrtk');B.q(F,[c-1.35,36.3,AT-.3],[c+1.35,36.3,AT-.3],[c+1.35,37.5,AT-.3],[c-1.35,37.5,AT-.3],[0,0,-1]);B.bake=false;B.mould(F,c-1.25,c+1.25,lp([[AT+.1,36.1],[AT+.2,36.16],[AT+.42,36.26],[AT+.46,36.4],[AT+.1,36.46]]),{m0:0,m1:0});for(const e of[-1,1])scroll(c+e*1.08,.2,35.2,36.12,.3,AT)}}
  for(const e of[-1,1]){const q=cells.find(k=>k.hi&&(k.b.c-S.ax)*e>0&&Math.abs(k.b.c-S.ax)<12),a=e<0?q.s1:dr1-.02,z=e<0?dr0+.02:q.s0;if(z-a<.05)continue;sel((a+z)/2);set(MAT.STUCCO,PALE);B.bake=true;B.panel(F,a,z,33,Z.pa,AT);B.q(F,[a,Z.pa,AT],[z,Z.pa,AT],[z,Z.pa,AT-.34],[a,Z.pa,AT-.34],[0,1,0],'t');B.q(F,[a,36,AT-.34],[z,36,AT-.34],[z,Z.pa,AT-.34],[a,Z.pa,AT-.34],[0,0,-1]);B.bake=false}
  // roof rings, taken from the wall's path moved in; the two round corners are cut across
  const ringAt=d=>{const q=[],ok=s=>{const p=F.at(s,d);q.push([p[0],p[1]])},k=Math.max(.3,-d-1.6);ok(.01);ok(S.nw0-k);ok(S.w0+k);ok(mix(S.w0,S.p0,.5));ok(S.p0);for(let i=1;i<=7;i++)ok(mix(S.p0,S.p1,i/8));ok(S.p1);for(let i=1;i<=6;i++)ok(mix(S.p1,S.a1-k,i/6.001));ok(S.a1-.001+Math.min(0,1.2-k));for(const t of[.35,.65]){const D=Math.max(-RNE+.3,d),p=F.at(mix(S.a1,S.x0,t),D);if(d>-2.5)q.push([p[0],p[1]])}ok(S.x0+k);return q};
  const g3=(a,b,c,ref,ao=1)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...n);if(l<1e-7)return;n=n.map(q=>q/l);if(n[0]*ref[0]+n[1]*ref[1]+n[2]*ref[2]<0)n=n.map(q=>-q);const t=hyp(n[0],n[1])||1,tx=-n[1]/t,ty=n[0]/t,I=[a,b,c].map(p=>B.v(p[0],p[1],p[2],...n,t<.2?p[0]:p[0]*tx+p[1]*ty,t<.2?p[1]:p[2],LU,LU,ao));B.tri(...I)};
  const skirt=(P,Q,h0,h1)=>{const n=P.length;for(let i=0;i<n;i++){const j=(i+1)%n,a=[...P[i],h0],b=[...P[j],h0],c=[...Q[j],h1],d=[...Q[i],h1],r=[P[j][1]-P[i][1],P[i][0]-P[j][0],.6];B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');g3(a,b,c,r);g3(a,c,d,r)}};
  {const r0=F,A=ringAt(-.42),E=ringAt(-1.1),M=ringAt(-2.2);void r0;if(E.length!==M.length){/* same count by construction save the corner */const d=E.length-M.length;if(d>0){const k=E.length-3;E.splice(k,d);A.splice(k,d)}}
    B.bake=true;set(MAT.LEAD,[120,124,122]);skirt(A,E,Z.eave-.45,Z.eave-.4);set(MAT.SLATE,SLATE);{const k=.92,N=E.map((p,i)=>[mix(p[0],M[i][0],k),mix(p[1],M[i][1],k)]),h=mix(Z.eave-.4,Z.brk,k);skirt(E,N,Z.eave-.4,h);set(MAT.LEAD,COPD);skirt(N,M,h,Z.brk)}const M2=ringAt(-2.2);skirt(M,M2.length===M.length?M:M,Z.brk,Z.brk+.34);
    set(MAT.LEAD,[132,140,136]);B.sel(222,216,'hero');const T=triF(M,[]);for(const t of T)g3([...M[t[0]],Z.brk+.34],[...M[t[1]],Z.brk+.34],[...M[t[2]],Z.brk+.34],[0,0,1]);B.bake=false;
    // the plant rooms behind, by the heights of the survey from the air
    const HS=(p,h0,h1,c)=>{set(MAT.METAL,c);B.bake=true;const n=p.length;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],r=[b[1]-a[1],a[0]-b[0],0];B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');g3([...a,h0],[...b,h0],[...b,h1],r);g3([...a,h0],[...b,h1],[...a,h1],r)}set(MAT.LEAD,[150,152,150]);for(const t of triF(p,[]))g3([...p[t[0]],h1],[...p[t[1]],h1],[...p[t[2]],h1],[0,0,1]);B.bake=false};
    const W=(s,d)=>F.at(s,d).slice(0,2),n=S.w0+6.2,m=S.p0-15.5,zA=W(n,-5.6),zB=W(m,-5.6);HS([zA,zB,[229,213.2],[229.3,229.2],[225.6,232.6],[219,230.4]],Z.brk,46.5,[146,150,150]);HS([[227.6,202.6],[231.2,201.4],[231,212],[227.4,212.6]],Z.brk,44.7,[150,154,152])}
  // dormers
  const mans=y=>mix(-1.1,-2.2,(y-(Z.eave-.4))/(Z.brk-Z.eave+.4));
  for(const{b,i,hi}of cells){if(hi)continue;near(b.c);const c=b.c,u=b.k==='c'?.95:.8,y0=40.0,y1=42.05,d=-1.5;if(c>S.a1-1.5&&c<S.x0+1.5||Math.abs(c-S.w0)<1.2||Math.abs(c-S.nw0)<1.2)continue;sel(c);B.bake=true;set(MAT.LEAD,COPPER);for(const e of[-1,1])for(const[yy,y2]of[[y0-.5,y1]]){const s=c+e*(u+.13);B.q(F,[s,yy,d],[s,yy,mans(yy)-.1],[s,y2,mans(y2)-.1],[s,y2,d],[e,0,0],'s')}B.q(F,[c-u-.13,y1,d],[c+u+.13,y1,d],[c+u+.13,y1+.1,mans(y1)-.2],[c-u-.13,y1+.1,mans(y1)-.2],[0,1,0],'t');B.bake=false;
    set(MAT.PLAIN,[58,56,52]);for(const e of[-1,1])B.box(F,Math.min(c+e*u,c+e*(u+.13)),Math.max(c+e*u,c+e*(u+.13)),y0-.5,y1-.16,d-.1,d+.03,low?'f':'flr');B.box(F,c-u-.2,c+u+.2,y1-.16,y1+.02,d-.3,d+.14,low?'ft':'flrtb');B.box(F,c-u,c+u,y0-.5,y0,d-.1,d+.02,'ft');light(c-u,c+u,y0,y1-.16,d-.06,i*53+3,[.5],[mix(y0,y1,.62)])}
  mk(B,'attic');
  lite=low;
  // ================================================================ the drum and dome over the prow
  {const[x,y]=C;B.sel(x,y,'hero');const rd=R-.3;set(MAT.STUCCO,PALE);B.bake=true;const A0=(90-(161+112))*RAD,A1=(90-(161-112))*RAD;
    void A0;void A1;void rd;for(const[u,v]of[[-112,-96],[-61,-17.5],[17.5,61],[96,112]]){const a=pro(u),z=pro(v),D=-.3;set(MAT.STUCCO,PALE);B.panel(F,a,z,33,36.9,D);B.mould(F,a,z,[[D,36.86],[D+.1,36.92],[D+.14,37.14],[D+.05,37.3],[D-.1,37.32]]);set(MAT.LEAD,COPPER);B.mould(F,a,z,lowP([[D+.05,37.3],[D+.11,37.4],[D+.09,37.6],[D-.1,37.72],[D-.06,37.85],[D-.05,38.1],[D-.2,38.3],[D-.17,38.45],[D-.19,38.72],[D-.36,38.95]]));if(!low&&v-u>20){LOOK.deep();B.bake=false;for(const[p,q,h0,h1]of[[a+.25,z-.25,36.4,36.44],[a+.25,z-.25,33.6,33.64],[a+.25,a+.29,33.6,36.44],[z-.29,z-.25,33.6,36.44]])B.panel(F,p,q,h0,h1,D+.006);B.bake=true}}
    set(MAT.LEAD,COPPER);B.lathe(x,y,[[3.4,38.9],[3.34,39.8],[3.2,40.7],[2.94,41.7],[2.5,42.8],[1.95,43.65],[1.45,44.25],[1.18,44.55]],low?16:30);set(MAT.LEAD,COPPER);B.lathe(x,y,[[1.18,44.5],[1.28,44.55],[1.28,44.7],[1.0,44.85],[.86,45.5],[.78,45.9],[.86,45.94],[.84,46.02],[0,46.12]],low?12:16);B.bake=false;set(MAT.PLAIN,[206,206,200]);B.lathe(x,y,[[.06,46.05],[.045,46.5],[.02,46.9],[0,47]],5);
    // standing ribs of the copper
    if(!low){B.sel(x,y,'hi');set(MAT.LEAD,COPPER);const pr=[[3.4,38.9],[3.34,39.8],[3.2,40.7],[2.94,41.7],[2.5,42.8],[1.95,43.65],[1.45,44.25],[1.18,44.55]];for(let i=0;i<18;i++){const a=(i+.5)*PI/9,c=cos(a),s=sin(a),t=[-s,c];for(let j=0;j<pr.length-1;j++){const[p,h]=pr[j],[q,g]=pr[j+1],w=.045,X=(r,z,k,u)=>[x+c*(r+u)+t[0]*k,y+s*(r+u)+t[1]*k,z+u*.3];for(const e of[-1,1]){const n=[c+t[0]*e*.8,s+t[1]*e*.8,.4];g3(X(p,h,0,.07),X(p,h,e*w,0),X(q,g,e*w,0),n);g3(X(p,h,0,.07),X(q,g,e*w,0),X(q,g,0,.07),n)}}}}
    // sunk panels of the drum
    const P2=S.ax;void P2;
    // three stone dormers: two windows one over the other between piers, a curved pediment on top
    for(const e of[-78.3,0,78.3]){const c=pro(e),u=.75,w=1.33,yT=38.75,D=-.55,d=e?-.1:-.06;B.sel(...F.at(c,0).slice(0,2),'hero');LOOK.trim();B.bake=true;
      wall(c-w,c+w,33,yT,d,[{a:c-u,z:c+u,list:[[33.45,35.65],[36.15,38.4]]}]);for(const[a,b]of[[33.45,35.65],[36.15,38.4]])jamb(c-u,c+u,a,b,d,D,null);for(const g of[-1,1]){const s=c+g*w;B.q(F,[s,33,d],[s,33,-1.3],[s,yT+.3,-1.3],[s,yT+.3,d],[g,0,0],'s')}B.bake=false;
      for(const g of[-1,1]){B.box(F,c+g*(w-.24)-.2,c+g*(w-.24)+.2,33,38.1,d,d+.07,'flr');scroll(c+g*(w-.24),.3,37.6,38.72,.26,d+.05)}
      light(c-u,c+u,33.45,35.65,D,77+e,[.5],[34.9]);light(c-u,c+u,36.15,38.4,D,99+e,[.5],[37.6]);LOOK.trim();
      // pediment: a flat arc with its moulding, standing forward, and a lead back running into the dome
      const N=low?6:12,H=w+.34,rise=1.02,f=t=>yT+rise*(1-Math.pow(Math.abs(t),2.2))*1,xs=[...Array(N+1).keys()].map(i=>-1+2*i/N);B.bake=true;for(let i=0;i<N;i++){const p=xs[i],q=xs[i+1],s=c+p*H,z=c+q*H,a=f(p),b=f(q),n=[a-b,z-s],l=hyp(...n),m=[n[0]/l,n[1]/l];
        q4([s,yT-.02,d+.03],[z,yT-.02,d+.03],[z,b,d+.03],[s,a,d+.03],[0,0,1],[.8,.8,.6,.6]);q4([s,a,d+.03],[z,b,d+.03],[z,b+.06,d+.24],[s,a+.06,d+.24],[-m[0],-m[1],.3],.55);q4([s,a+.06,d+.24],[z,b+.06,d+.24],[z,b+.17,d+.3],[s,a+.17,d+.3],[0,0,1]);q4([s,a+.17,d+.3],[z,b+.17,d+.3],[z,b+.2,d],[s,a+.2,d],[m[0],m[1],0]);B.m=MAT.LEAD;B.c=COPPER;q4([s,a+.2,d],[z,b+.2,d],[z,b+.16,-1.9],[s,a+.16,-1.9],[m[0],m[1],0]);LOOK.trim()}
      for(const g of[-1,1])q4([c+g*H,yT-.02,d+.03],[c+g*H,yT+.2,d+.3],[c+g*H,yT+.2,-1.5],[c+g*H,yT-.02,-1.5],[g,0,0]);q4([c-H,yT-.02,d+.03],[c+H,yT-.02,d+.03],[c+H,yT-.02,-1],[c-H,yT-.02,-1],[0,-1,0],.5);B.bake=false}
    // the low round window in the copper over the middle dormer
    {const c=pro(0);B.sel(...F.at(c,0).slice(0,2),'hero');set(MAT.LEAD,COPPER);const N=low?6:10,f=t=>.62*Math.sqrt(1-t*t)+40.75,H=.85;for(let i=0;i<N;i++){const p=-1+2*i/N,q=p+2/N,s=c+p*H,z=c+q*H,a=f(p),b=f(q);q4([s,a+.1,-.75],[z,b+.1,-.75],[z,b+.1,-2.4],[s,a+.1,-2.4],[p+q,1,0]);q4([s,a,-.75],[z,b,-.75],[z,b+.1,-.72],[s,a+.1,-.72],[0,0,1]);B.c=[36,44,44];q4([s,40.3,-.8],[z,40.3,-.8],[z,b,-.8],[s,a,-.8],[0,0,1]);B.c=COPPER}}}
  mk(B,'dome');
  B.emis=0;B.p2=0;if(ctx.nameplate)for(const[s,y,d,nm]of[[pro(-44),19.32,.03,'Wellington Street'],[S.p0-37.02,20.95,.03,'Wellington Street'],[pro(78.3)+1.62,19.5,.03,'Aldwych'],[S.x0+2.2,20.45,.03,'Exeter Street']]){if(s>F.L)continue;sel(s,'hi');const q=F.at(s,0),f=new Frame([[q[0]-q[2]*1.6,q[1]-q[3]*1.6],[q[0]+q[2]*1.6,q[1]+q[3]*1.6]]);const fv0=B.fv,K=.66;B.fv=(g,u,h,...r)=>fv0.call(B,g,1.6+(u-1.6)*K,y+(h-y)*K,...r);ctx.nameplate(f,1.6,y,d+.06,nm,'WC2');delete B.fv}B.flag=0;B.ao=1;
  for(const s of[pro(-31),pro(31)]){sel(s,'hi');set(MAT.PLAIN,BLACK);const g=G(s);B.box(F,s-.3,s+.3,g+1.3,g+1.75,0,.06,'flrtb');set(MAT.PLAIN,[228,224,214]);for(const e of[-1,1])B.panel(F,s+e*.14-.11,s+e*.14+.11,g+1.36,g+1.69,.064)}
  // ================================================================ paving where the map's old outline leaves a gap, walls for walkers
  {B.bake=false;const R0=B.R;B.flag=1;let s=0;while(s<F.L-.01){const e=Math.min(F.L,s+2.5,...F.S.filter(v=>v>s+.01)),H=[s,e].map(v=>[F.at(v,-.1),F.at(v,1.05)]);const a=H[0][0],q=Math.floor(a[0]/160)*160+80,r=Math.floor(a[1]/160)*160+80;B.sel(q,r,'marks');B.m=MAT.YORK;B.c=[143,136,126];B.emis=0;const id=[H[0][0],H[1][0],H[1][1],H[0][1]].map(p=>B.v(p[0],p[1],raw(p[0],p[1])-.008,0,0,1,p[0],p[1],0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3]);s=e}B.flag=0;B.R=R0}
  for(let i=0;i<RING.length;i++){const a=RING[i],b=RING[(i+1)%RING.length];ctx.colliders.push(['w',a[0],a[1],b[0],b[1]])}
}
