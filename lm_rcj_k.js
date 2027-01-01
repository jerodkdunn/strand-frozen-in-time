// Street's Gothic for the Royal Courts of Justice: walls with pointed lights, shafts, linked hoods, bartizans, slate roofs. Shared by the lm_rcj*.js files.
// Local axes: u runs east along the Strand front, v runs north into the building. Heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=86049957';
import{glass}from'./facade.js?v=86049957';
import{arc,prism,pan,plain}from'./gothic.js?v=86049957';
import{lump}from'./orders.js?v=86049957';
export const AN=18.1526*Math.PI/180,O=[653.8,424.1],U=[Math.cos(AN),Math.sin(AN)],V=[-U[1],U[0]];
export const P=(u,v)=>[O[0]+U[0]*u+V[0]*v,O[1]+U[1]*u+V[1]*v],loc=(x,y)=>[(x-O[0])*U[0]+(y-O[1])*U[1],(x-O[0])*V[0]+(y-O[1])*V[1]];
export const STONE=[190,182,165],GREY=[158,153,142],RED=[116,72,60],GRAN=[116,78,66],CARV=[150,137,115],SHD=[122,114,100],SLATE=[74,78,88],SLB=[92,89,84],LEADC=[150,154,158],IRON=[30,31,34],DARK=[24,25,28],BAND=[124,112,92];
export const K={B:null,low:false,ctx:null,seed:1};
const PI=Math.PI,cos=Math.cos,sin=Math.sin;
export const mt=(m,c)=>{const B=K.B;B.m=m;B.c=c;B.flag=0;B.p2=0},st=(k=1)=>mt(MAT.ASHLAR,k===1?STONE:STONE.map(v=>v*k)),br=(k=1)=>mt(MAT.BRICK,RED.map(v=>v*k)),gy=(k=1)=>mt(MAT.ASHLAR,GREY.map(v=>v*k)),sl=(c)=>mt(MAT.SLATE,c||SLATE),ir=()=>mt(MAT.PLAIN,IRON),ld=()=>mt(MAT.LEAD,LEADC),wl=F=>F.br?br():st();
export const at=(u,v,k='hero')=>K.B.sel(...P(u,v),k);
export const bake=(b,f)=>{const B=K.B,o=B.bake;B.bake=b;f();B.bake=o};
// wall from a to b, seen from the right of travel
export const fr=(u0,v0,u1,v1,hb,ht,k0=0,k1=0,res)=>{const B=K.B,F=new Frame([P(u0,v0),P(u1,v1)],k0,k1);F.R=null;if(hb!=null&&F.L>1.4){const R=B.rect(F.L,ht-hb,res||(F.L>20?.9:.6));R.y0=hb;R.pts=F.p;F.R=R}F.u0=u0;F.v0=v0;F.hb=hb;F.ht=ht;return F};
// regular polygon: fn(F,i) for every face; r is the half-width across flats; face i looks along angle i*45deg+rot from +u
export const ngon=(u,v,r,n,hb,ht,fn,rot=0)=>{const k=Math.tan(PI/n);for(let i=0;i<n;i++){const a=i*2*PI/n+rot,c=cos(a),s=sin(a),h=r*k;fn(fr(u+c*r+s*h,v+s*r-c*h,u+c*r-s*h,v+s*r+c*h,hb,ht,k,k),i,a)}};
export const pr=(u,v,n,a,prof,o)=>prism(K.B,...P(u,v),n,a+AN,prof,o);
export const lathe=(u,v,p,n=12,o)=>K.B.lathe(...P(u,v),p,n,o);
// flat face through points [u,v,h]; up = which way its normal leans
export function face(pts,up=1,uvd){const B=K.B,Q=pts.map(p=>[...P(p[0],p[1]),p[2]]),a=Q[0];let n=[0,0,0];for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length];n[0]+=(p[1]-q[1])*(p[2]+q[2]);n[1]+=(p[2]-q[2])*(p[0]+q[0]);n[2]+=(p[0]-q[0])*(p[1]+q[1])}let l=Math.hypot(...n)||1;if(n[2]*up<0||(Math.abs(n[2])<1e-6*l&&uvd&&n[0]*uvd[0]+n[1]*uvd[1]<0))l=-l;n=n.map(v=>v/l);
  const g=Math.hypot(n[0],n[1]),t=g>.01?[-n[1]/g,n[0]/g]:[U[0],U[1]],s=g>.01?[-n[0]/g,-n[1]/g]:[V[0],V[1]],id=Q.map(p=>{const dx=p[0]-a[0],dy=p[1]-a[1],w=g>.01&&g<.999?(dx*s[0]+dy*s[1])/Math.max(.05,n[2]):g>=.999?p[2]:dx*s[0]+dy*s[1];return B.v(p[0],p[1],p[2],n[0],n[1],n[2],dx*t[0]+dy*t[1],w,1/2048,1/2048,1)});for(let i=1;i<id.length-1;i++)B.tri(id[0],id[i],id[i+1])}
// pitched roof over a rectangle. dir 'u': ridge runs along u. ends: hip lengths at the two ends (0 = gable)
export function roof(u0,v0,u1,v1,he,hr,dir='u',e0=0,e1=0){const w=dir==='u',L0=w?u0:v0,L1=w?u1:v1,M0=w?v0:u0,M1=w?v1:u1,m=(M0+M1)/2,q=(l,k,h)=>w?[l,k,h]:[k,l,h];sl();
  face([q(L0,M0,he),q(L1,M0,he),q(L1-e1,m,hr),q(L0+e0,m,hr)]);face([q(L0,M1,he),q(L1,M1,he),q(L1-e1,m,hr),q(L0+e0,m,hr)]);if(e0)face([q(L0,M0,he),q(L0,M1,he),q(L0+e0,m,hr)]);if(e1)face([q(L1,M0,he),q(L1,M1,he),q(L1-e1,m,hr)]);
  ld();const r=.13,a=q(L0+e0,m,hr),b=q(L1-e1,m,hr);for(const s of[-1,1]){const o=w?[0,s*.16]:[s*.16,0];face([[a[0],a[1],hr+.1],[b[0],b[1],hr+.1],[b[0]+o[0],b[1]+o[1],hr-.12],[a[0]+o[0],a[1]+o[1],hr-.12]])}}
// ---------------------------------------------------------------- openings
// op: {c,w (half width),y0,sp (springing),r (rise, 0 = square)}
const ns=()=>K.low?3:6;
export function wall(F,a,z,h0,h1,ops=[],d=0){const B=K.B,X=[a,z];for(const p of ops)for(const x of[p.c-p.w,p.c+p.w])if(x>a+.005&&x<z-.005)X.push(x);X.sort((p,q)=>p-q);
  for(let i=0;i<X.length-1;i++){const x0=X[i],x1=X[i+1];if(x1-x0<.004)continue;let y=h0;for(const p of ops.filter(p=>p.c-p.w<x0+.006&&p.c+p.w>x1-.006&&p.y0<h1&&p.sp+p.r>h0).sort((p,q)=>p.y0-q.y0)){if(p.y0>y+.005)B.panel(F,x0,x1,y,p.y0,d);const t=p.sp+p.r;if(p.r>.01){const A=arc(p.w,p.r,p.n||ns());for(let j=0;j<A.length-1;j++){const a=A[j],b=A[j+1],s=Math.max(x0,p.c+a[0]),e=Math.min(x1,p.c+b[0]);if(e-s<1e-3)continue;const f=x=>p.sp+a[1]+(b[1]-a[1])*(x-p.c-a[0])/(b[0]-a[0]);B.q(F,[s,f(s),d],[e,f(e),d],[e,t,d],[s,t,d],[0,0,1])}}y=t}if(h1>y+.005)B.panel(F,x0,x1,y,h1,d)}
  if(ops.length&&ops[0].open!==1){const c=B.c,m=B.m;mt(MAT.PLAIN,DARK);for(const p of ops){const k=p.bk??.37;B.panel(F,Math.max(a,p.c-p.w-k*1.2),Math.min(z,p.c+p.w+k*1.2),p.y0-.2,Math.min(h1,p.sp+p.r+.1+k*1.2),d-k)}B.c=c;B.m=m}}
// swept strip along a pointed arch: profile of [outset from the opening, depth]
export function sweep(F,c,w,sp,r,prf,n=ns(),d=0){const B=K.B;for(let j=0;j<prf.length-1;j++){const[a0,d0]=prf[j],[a1,d1]=prf[j+1],k=r/w,A=arc(w+a0,r+a0*(k>1.2?1.12:1.25),n),Z=arc(w+a1,r+a1*(k>1.2?1.12:1.25),n),l=Math.hypot(a1-a0,d1-d0)||1,nr=-(d1-d0)/l,nd=(a1-a0)/l;for(let i=0;i<n;i++){const p=A[i],q=A[i+1],s=Z[i],t=Z[i+1],mx=p[0]+q[0],my=p[1]+q[1]+.01,m=Math.hypot(mx,my);B.q(F,[c+p[0],sp+p[1],d+d0],[c+q[0],sp+q[1],d+d0],[c+t[0],sp+t[1],d+d1],[c+s[0],sp+s[1],d+d1],[mx/m*nr,my/m*nr,nd],Math.abs(nr)>.7?'s':'f',nr<-.5?[.55,.55,.7,.7]:null)}}}
export function tref(F,c,h,r,d,col){const B=K.B;mt(MAT.PLAIN,col||DARK);for(const[x,y]of[[0,.5],[-.52,-.28],[.52,-.28]]){const z=B.fv(F,c+x*r,h+y*r,d,0,0,1,0,0,.6),I=[];for(let i=0;i<6;i++){const t=i*PI/3+.5;I.push(B.fv(F,c+x*r+cos(t)*r*.55,h+y*r+sin(t)*r*.55,d,0,0,1,0,0,.6))}for(let i=0;i<6;i++)B.tri(z,I[i],I[(i+1)%6])}}
// round shaft with base and capital standing in front of a wall
export function shaft(F,s,d,r,h0,h1,o={}){const B=K.B,q=F.at(s,d),a=Math.atan2(F.ny,F.nx),n=K.low?4:o.n||6,cp=o.cap??Math.min(.34,r*3.2),skip=i=>cos(i/n*2*PI)<-.3,c=B.c,m=B.m;
  const g=(pf)=>prism(B,q[0],q[1],n,a,pf,{skip});if(K.low){if(o.col)mt(MAT.PLAIN,o.col);g([[r*1.1,h0],[r*1.2,h1]]);B.m=m;B.c=c;return}
  st();g([[r*1.75,h0],[r*1.75,h0+r*1.1],[r*1.2,h0+r*1.9]]);if(o.col)mt(MAT.PLAIN,o.col);else{B.m=m;B.c=c}g([[r,h0+r*1.7],[r,h1-cp]]);st();g([[r*1.25,h1-cp],[r*1.05,h1-cp*.8],[r*1.75,h1-cp*.28],[r*1.95,h1-cp*.25],[r*1.95,h1]]);B.m=m;B.c=c}
// one light: splayed jambs, stone head with a trefoil, sash or casement below
export function light(F,p,d=0,o={}){const B=K.B,low=K.low,{c,w,y0,sp,r}=p,D=o.D??.34,wi=w-(o.sp??.035),hd=o.head!==0&&r>.01,sd=(K.seed+=37)&255,S=[B.m,B.c,B.flag,B.p2];if(o.stone!==0)st(.97);
  for(const e of[-1,1])B.q(F,[c+e*w,y0,d],[c+e*wi,y0,d-D],[c+e*wi,sp,d-D],[c+e*w,sp,d],[-e*.95,0,.3],'s',[.85,.55,.55,.85]);B.q(F,[c-w,y0-.1,d+.03],[c+w,y0-.1,d+.03],[c+wi,y0+.1,d-D],[c-wi,y0+.1,d-D],[0,.9,.4],'t',[1,1,.7,.7]);
  const A=r>.01?arc(w,r,ns()):null;if(hd){const e=d-.17;for(let i=0;i<A.length-1;i++){const a=A[i],b=A[i+1],x=-(a[0]+b[0])/2,y=-(a[1]+b[1])/2-.01,l=Math.hypot(x,y);B.q(F,[c+a[0],sp+a[1],d],[c+b[0],sp+b[1],d],[c+b[0],sp+b[1],e],[c+a[0],sp+a[1],e],[x/l,y/l,0],'s',[.7,.7,.45,.45])}
    const z=B.fv(F,c,sp,e,0,0,1,c,sp,.8),I=A.map(a=>B.fv(F,c+a[0],sp+a[1],e,0,0,1,c+a[0],sp+a[1],.62));for(let i=0;i<I.length-1;i++)B.tri(z,I[i],I[i+1]);B.q(F,[c-w,sp,e],[c+w,sp,e],[c+wi,sp,d-D],[c-wi,sp,d-D],[0,-1,0],'t',[.5,.5,.35,.35]);if(!low&&o.tref!==0)tref(F,c,sp+r*.36,w*.62,e+.012,SHD)}
  else if(A){glass(B,F,c-wi,c+wi,y0+.1,sp+r*.98,d-D,o.type??10,sd,o.frame||[40,42,46],{arch:r});for(let i=0;i<A.length-1;i++){const a=A[i],b=A[i+1],x=-(a[0]+b[0])/2,y=-(a[1]+b[1])/2-.01,l=Math.hypot(x,y);B.q(F,[c+a[0],sp+a[1],d],[c+b[0],sp+b[1],d],[c+b[0],sp+b[1],d-D],[c+a[0],sp+a[1],d-D],[x/l,y/l,0],'s',[.7,.7,.45,.45])}}
  else B.q(F,[c-w,sp,d],[c+w,sp,d],[c+w,sp,d-D],[c-w,sp,d-D],[0,-1,0],'t',[.6,.6,.35,.35]);
  if(hd||!A)glass(B,F,c-wi,c+wi,y0+.1,sp,d-D,o.type??3,sd,o.frame||[44,40,36]);
  if(o.tr)for(const y of[].concat(o.tr)){st();B.box(F,c-w,c+w,y-.07,y+.09,d-D,d-.08,low?'f':'ftb')}
  [B.m,B.c,B.flag,B.p2]=S}
// a row of pointed lights with shafts between them and hoods linked over them
export const row=(c,n,sp,w,y0,ys,r)=>Array.from({length:n},(_,i)=>({c:c+(i-(n-1)/2)*sp,w,y0,sp:ys,r}));
export function rowDress(F,ops,d=0,o={}){const B=K.B,low=K.low,n=ops.length,g=n>1?ops[1].c-ops[0].c-2*ops[0].w:.24,p0=ops[0],w=p0.w,sr=Math.min(.085,g*.36);for(const p of ops)light(F,p,d,o);st();if(o.shaft!==0){for(let i=0;i<=n;i++){const s=i<n?ops[i].c-w-g/2:ops[n-1].c+w+g/2;shaft(F,s,d+.02,sr,o.y0??p0.y0-.08,o.cap??p0.sp+.02,{col:o.col});if(!low&&(i===0||i===n))shaft(F,s+(i?1:-1)*sr*2.1,d-.0,sr*.8,o.y0??p0.y0-.08,o.cap??p0.sp+.02)}}
  st(.95);for(const p of ops)sweep(F,p.c,w,p.sp,p.r,low?[[.0,0],[.05,.11],[g/2+.11,.1]]:[[0,0],[.03,.045],[.1,.05],[.12,.0],[.15,.13],[g/2+.08,.15],[g/2+.13,.07],[g/2+.14,0]],low?4:6,d);
  if(o.stop!==0){const a=ops[0].c-w-g/2-.14,z=ops[n-1].c+w+g/2+.14,h=p0.sp;for(const[s,t]of o.imp||[]){mldg(F,s<a?s:z,s<a?a:t,h-.06,.14,.1,d)}}}
// dark carved field between two storeys of lights, over the heads of the lower ones
export function field(F,ops,h1){const B=K.B,w=ops[0].w,g=ops.length>1?(ops[1].c-ops[0].c)/2:w+.12;mt(MAT.ASHLAR,BAND);pan(B,.3,.7);if(K.low)B.panel(F,ops[0].c-g,ops[ops.length-1].c+g,ops[0].sp+ops[0].r,h1,.02);else wall(F,ops[0].c-g,ops[ops.length-1].c+g,ops[0].sp,h1,ops.map(p=>({...p,open:1})),.02);plain(B);st();if(!K.low)for(const p of ops)lump(B,F,p.c,p.sp+p.r+.42,.17,.2,.1,.02)}
export const mldg=(F,a,z,h,t=.2,x=.14,d=0,o)=>{if(z-a>.02)K.B.mould(F,a,z,K.low?[[d,h],[d+x,h+t*.45],[d+x,h+t*.6],[d,h+t]]:[[d,h],[d+x*.45,h+t*.12],[d+x*.5,h+t*.3],[d+x,h+t*.45],[d+x,h+t*.62],[d+x*.3,h+t],[d,h+t]],o)};
// carved string: a hollow with leaf bosses between two fillets
export function leaf(F,a,z,h,t=.28,x=.16,d=0,o){const B=K.B;mt(MAT.ASHLAR,CARV);B.mould(F,a,z,[[d,h],[d+x*.5,h+t*.08],[d+x*.35,h+t*.2],[d+x*.55,h+t*.75],[d+x,h+t*.85],[d+x,h+t*.95],[d,h+t]],o);if(K.low){st();return}const n=Math.round((z-a)/(t*1.3));for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;B.box(F,s-t*.34,s+t*.34,h+t*.26,h+t*.72,d+x*.3,d+x*.86,'flrt',.9)}st()}
// carved square tiles: cusped cells about 0.33 m each way
export function tiles(F,a,z,h0,h1,d){const B=K.B;mt(MAT.ASHLAR,BAND);pan(B,.33,.7);const q=(s,h)=>B.fv(F,s,h,d,0,0,1,s,(h-h0)*.7/((h1-h0)/Math.max(1,Math.round((h1-h0)/.34)))+.001,1),n=Math.max(1,Math.ceil((z-a)/3));for(let i=0;i<n;i++){const s=a+(z-a)*i/n,t=a+(z-a)*(i+1)/n,A=q(s,h0),C=q(t,h0),D=q(t,h1),E=q(s,h1);B.tri(A,C,D);B.tri(A,D,E)}plain(B)}
// diaper band between mouldings, with roundels at the places given
export function diaper(F,a,z,h0,h1,rd=[],d=0,o){const B=K.B;st();mldg(F,a,z,h0-.02,.16,.1,d,o);mldg(F,a,z,h1-.16,.2,.15,d,o);tiles(F,a,z,h0+.1,h1-.1,d+.035);st();for(const s of rd){const c=(h0+h1)/2+.0,r=(h1-h0)*.34;disc(F,s,c,r,r+.1,d+.03,d+.13)}}
export function disc(F,c,h,r,R,d0,d1,n=K.low?8:14){const B=K.B,z=B.fv(F,c,h,d1-.05,0,0,1,0,0,1);const q=(t,r,d,a=1)=>[c+cos(t)*r,h+sin(t)*r,d];for(let i=0;i<n;i++){const t=i*2*PI/n,u=(i+1)*2*PI/n,m=(t+u)/2;const a=B.fv(F,...q(t,r,d1-.05),0,0,1,0,0,1),b=B.fv(F,...q(u,r,d1-.05),0,0,1,0,0,1);B.tri(z,a,b);B.q(F,q(t,r,d1),q(u,r,d1),q(u,R,d1),q(t,R,d1),[0,0,1]);B.q(F,q(t,R,d0),q(u,R,d0),q(u,R,d1),q(t,R,d1),[cos(m),sin(m),0],'s')}}
// pierced rose in a moulded ring
export function rose(F,c,h,R,d=0,lobes=6){const B=K.B,low=K.low,n=low?10:20,q=(t,r,d)=>[c+cos(t)*r,h+sin(t)*r,d];st();for(let i=0;i<n;i++){const t=i*2*PI/n,u=(i+1)*2*PI/n,m=(t+u)/2,N=[cos(m),sin(m)];B.q(F,q(t,R*1.14,d+.1),q(u,R*1.14,d+.1),q(u,R,d+.06),q(t,R,d+.06),[0,0,1]);B.q(F,q(t,R*1.14,d),q(u,R*1.14,d),q(u,R*1.14,d+.1),q(t,R*1.14,d+.1),[N[0],N[1],0],'s');B.q(F,q(t,R,d+.06),q(u,R,d+.06),q(u,R*.9,d-.22),q(t,R*.9,d-.22),[-N[0]*.9,-N[1]*.9,.4],'s',[.8,.8,.5,.5])}
  mt(MAT.PLAIN,DARK);{const z=B.fv(F,c,h,d+.012,0,0,1,0,0,.6),I=[];for(let i=0;i<=n;i++)I.push(B.fv(F,...q(i*2*PI/n,R*.99,d+.012),0,0,1,0,0,.5));for(let i=0;i<n;i++)B.tri(z,I[i],I[i+1])}
  st(.97);const rg=(x,y,r,t,k)=>{for(let i=0;i<k;i++){const a=i*2*PI/k,b=(i+1)*2*PI/k;B.q(F,[x+cos(a)*(r-t),y+sin(a)*(r-t),d+.05],[x+cos(b)*(r-t),y+sin(b)*(r-t),d+.05],[x+cos(b)*r,y+sin(b)*r,d+.05],[x+cos(a)*r,y+sin(a)*r,d+.05],[0,0,1])}};const t=R*.085;rg(c,h,R*.36,t,low?6:10);const rr=R*.64*sin(PI/lobes)*.98;for(let i=0;i<lobes;i++){const a=PI/2+i*2*PI/lobes;rg(c+cos(a)*R*.64,h+sin(a)*R*.64,Math.min(rr,R*.33)+t*.3,t,low?6:9)}}
// pierced quatrefoil in a moulded ring
export function quat(F,c,h,R,d=0,bg=DARK){const B=K.B,n=K.low?8:14,q=(t,r,e)=>[c+cos(t)*r,h+sin(t)*r,e];st();for(let i=0;i<n;i++){const t=i*2*PI/n,u=(i+1)*2*PI/n,m=(t+u)/2;B.q(F,q(t,R*1.3,d),q(u,R*1.3,d),q(u,R*1.22,d+.1),q(t,R*1.22,d+.1),[cos(m)*.7,sin(m)*.7,.7]);B.q(F,q(t,R*1.22,d+.1),q(u,R*1.22,d+.1),q(u,R,d+.015),q(t,R,d+.015),[-cos(m)*.6,-sin(m)*.6,.8],'f',[1,1,.6,.6])}mt(MAT.PLAIN,bg);const Z=B.fv(F,c,h,d+.016,0,0,1,0,0,.7),I=[];for(let i=0;i<16;i++){const t=i*PI/8,r=R*(i%4===0?.92:i%4===2?.5:.78);I.push(B.fv(F,...q(t,r,d+.016),0,0,1,0,0,.7))}for(let i=0;i<16;i++)B.tri(Z,I[i],I[(i+1)%16]);st()}
// stone cross finial
export function finial(u,v,h,H=1,r=.07){st();pr(u,v,4,0,[[r*1.5,h],[r,h+H*.35],[r*1.6,h+H*.4],[r,h+H*.5]]);pr(u,v,4,PI/4,[[r*.9,h+H*.45],[r*3.6,h+H*.62],[r*3.4,h+H*.74],[r*1.1,h+H*.8]]);pr(u,v,4,0,[[r*.8,h+H*.78],[r*1.6,h+H*.9],[0,h+H]])}
export function vane(u,v,h,H=1.6){ir();lathe(u,v,[[.05,h],[.035,h+H*.9],[0,h+H]],4);if(K.low)return;for(const[k,r]of[[.3,.2],[.52,.26],[.7,.17]]){lathe(u,v,[[.04,h+H*k-.06],[r,h+H*k],[.04,h+H*k+.05]],6)}}
// round corner bartizan: shaft from the pavement, corbelled drum, two tiers of fluted niches, stone cone
export function bartizan(u,v,g,o={}){const low=K.low,S=low?8:16,t=o.t??41.2,B=K.B;at(u,v);st();bake(true,()=>{lathe(u,v,[[.56,g],[.56,g+.5],[.44,g+.62],[.44,19.42],[.52,19.5],[.44,19.6],[.44,20.2],[.52,20.3],[.44,20.45],[.44,23.95]],low?6:10);
    lathe(u,v,[[.47,23.9],[.6,24.0],[.5,24.1],[.72,24.75],[.78,24.8],[.78,24.9],[.66,24.95],[.88,25.15],[.8,25.25],[1.08,25.6],[1.0,25.68],[1.24,25.82],[1.24,26.12],[1.08,26.2],[1.08,29.05],[1.2,29.14],[1.2,29.26],[1.06,29.4]],S)});
  st(low?.9:.74);bake(true,()=>lathe(u,v,low?[[1.06,29.4],[1.02,31.9],[1.14,32.1],[1.02,32.4],[1.02,34.5],[1.26,34.9],[1.26,35.05]]:[[.88,29.35],[.88,32.0]],S));if(!low){bake(true,()=>lathe(u,v,[[.9,32.4],[.9,34.6]],S));st();bake(true,()=>{lathe(u,v,[[.88,31.98],[1.14,32.05],[1.14,32.2],[.9,32.42]],S);lathe(u,v,[[.9,34.58],[1.2,34.72],[1.28,34.9],[1.28,35.05]],S)})}gy(1.06);bake(true,()=>lathe(u,v,low?[[1.24,35.05],[.5,38.2],[.1,t-.75]]:[[1.26,35.05],[1.18,35.15],[.88,36.7],[.52,38.4],[.22,39.8],[.1,t-.75]],S));st();
  if(!low){const n=13,B=K.B;for(let i=0;i<n;i++){const a=i*2*PI/n+.12,c=cos(a),s=sin(a);for(const[y0,y1,r]of[[29.4,32.06,1.0],[32.42,34.72,1.02]]){st();pr(u+c*r,v+s*r,4,a,[[.15,y0],[.15,y0+.1],[.1,y0+.28],[.1,y1-.4],[.19,y1]],{skip:i=>i===2})}}
    at(u,v,'hi');st(.93);for(let i=0;i<14;i++){const a=i*2*PI/14;pr(u+cos(a)*1.2,v+sin(a)*1.2,4,a,[[.02,25.84],[.1,25.96],[.02,26.1]])}at(u,v)}
  finial(u,v,t-.85,.95,.075)}
// crocketed gable standing on a wall: coping, field, crockets, finial. c centre, hw half width, h0 foot, h1 apex
export function gab(F,c,hw,h0,h1,d=0,o={}){const B=K.B,t=o.t??.16,x=o.x??.14,D=o.D??.3,L=Math.hypot(hw,h1-h0),nx=(h1-h0)/L,ny=hw/L;if(o.col)mt(MAT.ASHLAR,o.col);else st();if(o.field!==0){const a=B.fv(F,c-hw,h0,d,0,0,1,c-hw,h0,1),b=B.fv(F,c+hw,h0,d,0,0,1,c+hw,h0,1),z=B.fv(F,c,h1,d,0,0,1,c,h1,1);B.tri(a,b,z)}
  for(const e of[-1,1]){const p=[c+e*hw,h0],q=[c,h1],T=t;const i0=[p[0]-e*T*.0,p[1]-T/Math.max(.3,ny)*0],P0=[p[0],p[1]],P1=[q[0],q[1]],Q0=[p[0]-e*T/nx,p[1]],Q1=[q[0],q[1]-T/ny];B.q(F,[...Q0,d+x],[...P0,d+x],[...P1,d+x],[...Q1,d+x],[0,0,1]);B.q(F,[...P0,d-D],[...P0,d+x],[...P1,d+x],[...P1,d-D],[e*nx,ny,0],'t');B.q(F,[...Q0,d],[...Q0,d+x],[...Q1,d+x],[...Q1,d],[-e*nx,-ny,0],'t',[.5,.7,.7,.5]);
    if(o.back)B.q(F,[...P0,d-D],[...P1,d-D],[c,h0,d-D],[c,h0,d-D],[0,0,-1]);
    if(o.cr&&!K.low){const n=o.cr;for(let i=0;i<n;i++){const k=(i+.6)/(n+.2),s=p[0]+(q[0]-p[0])*k,h=p[1]+(q[1]-p[1])*k,z=o.cs??.13;B.q(F,[s-e*z*.5,h+z*.2,d-.02],[s+e*z*1.5,h+z*.5,d-.02],[s+e*z*1.3,h+z*1.6,d+.0],[s-e*z*.6,h+z*1.2,d-.02],[0,.3,.95]);B.q(F,[s-e*z*.5,h+z*.2,d-.06],[s+e*z*1.5,h+z*.5,d-.06],[s+e*z*1.3,h+z*1.6,d-.06],[s-e*z*.6,h+z*1.2,d-.06],[0,0,-1]);B.q(F,[s-e*z*.6,h+z*1.2,d-.1],[s+e*z*1.3,h+z*1.6,d-.1],[s+e*z*1.3,h+z*1.6,d+.04],[s-e*z*.6,h+z*1.2,d+.04],[0,1,0],'t')}}}
  if(o.fin){const q=F.at(c,d-.05),l=loc(q[0],q[1]);finial(l[0],l[1],h1-.1,o.fin,o.fr??.06)}}
// corbel table, cornice and parapet above it
export function corbels(F,a,z,h,o={}){const B=K.B,d=o.d||0;st();if(!K.low){const n=Math.round((z-a)/.52);for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;B.box(F,s-.11,s+.11,h+.26,h+.6,d,d+.17,'flrb');B.box(F,s-.11,s+.11,h+.06,h+.26,d,d+.09,'flrb')}mt(MAT.ASHLAR,CARV);}B.mould(F,a,z,K.low?[[d,h],[d+.24,h+.4],[d+.24,h+.6],[d,h+.62]]:[[d,h+.52],[d+.2,h+.55],[d+.26,h+.62],[d+.26,h+.72],[d+.06,h+.8]],o)}
export function rail(F,a,z,h0,H,d=0,o={}){const B=K.B,low=K.low,sp=low?.45:o.sp||.15;ir();B.c=[34,35,38];const fl=low?'f':'fb';B.box(F,a,z,h0+.08,h0+.13,d-.02,d+.02,'fb');B.box(F,a,z,h0+H-.2,h0+H-.15,d-.02,d+.02,'fb');const n=Math.round((z-a)/sp);for(let i=0;i<=n;i++){const s=a+i*(z-a)/n,t=i%8===0?.03:.011;B.q(F,[s-t,h0,d+.01],[s+t,h0,d+.01],[s+t,h0+H-.1,d+.01],[s-t,h0+H-.1,d+.01],[0,0,1]);B.q(F,[s-t,h0,d-.01],[s+t,h0,d-.01],[s+t,h0+H-.1,d-.01],[s-t,h0+H-.1,d-.01],[0,0,-1]);if(!low)B.fvTip?.();if(!low)for(const e of[1,-1]){const A=B.fv(F,s-.035,h0+H-.1,d+.01*e,0,0,e,0,0,1),C=B.fv(F,s+.035,h0+H-.1,d+.01*e,0,0,e,0,0,1),D=B.fv(F,s,h0+H+.08,d+.01*e,0,0,e,0,0,1);B.tri(A,C,D)}}}
export const downpipe=(F,s,h0,h1,d=.1)=>{const B=K.B;mt(MAT.PLAIN,[62,58,54]);B.box(F,s-.07,s+.07,h0,h1-.6,d-.06,d+.08,'flr');B.box(F,s-.2,s+.2,h1-.62,h1-.1,d-.1,d+.2,'flrtb');if(!K.low)for(let h=h0+1;h<h1-1;h+=1.85)B.box(F,s-.11,s+.11,h,h+.1,d-.06,d+.11,'flrtb')};
export{pan,plain,arc,lump};
