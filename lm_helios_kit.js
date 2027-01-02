// Helios kit: the wall, moulding and window helpers shared by the corner building and the buildings facing it.
import{MAT,Frame}from'./builder.js?v=89e9b3a4';
import{glass,sign}from'./facade.js?v=89e9b3a4';
export const EP=1e-9,PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,abs=Math.abs,max=Math.max,min=Math.min,RAD=PI/180,ROSE=[213,199,189],IRON=[26,27,29],WHITE=[236,234,226],LEADC=[84,94,90],SLAT=[92,98,97],BRZ=[48,38,34],GILT=[222,176,84],BLACK=[24,25,26];
export let B,ctx,low,col=ROSE,mat=MAT.ASHLAR;
export const init=c=>{ctx=c;B=c.B;low=B.low;B.ao=1;B.R=null;B.emis=0;B.flag=0;SD=5},stone=(c,m)=>{col=c;mat=m};
export const set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f},st=(k=1)=>set(mat,k===1?col:col.map((v,i)=>v*k*[1,.985,.955][i])),sm=(k=1)=>{st(k);B.m=MAT.STUCCO};
export const at=(F,k='hero',s=F.L/2)=>{const q=F.at(s,0);B.sel(q[0],q[1],k)};
export const bake=f=>{const b=B.bake;B.bake=true;f();B.bake=b},fine=(F,f)=>{if(low)return;at(F,'hi');f();at(F)};
let SD=5;export const seed=()=>SD=(SD*29+41)&255;
export const turn=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]];return Math.tan(Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1])/2)||EP};
// one lit wall: the same call in the full and the headset version
export function wall(a,b,top,k0=EP,k1=EP){const F=new Frame([a,b],k0||EP,k1||EP),g=[0,.5,1].reduce((m,t)=>{const q=F.at(F.L*t,.6);return min(m,ctx.GH(q[0],q[1]))},99);F.g=g;F.R=B.rect(F.L,top-g+1.5,.75);F.R.y0=g-.8;F.R.pts=F.p;return F}
export const plain=(a,b)=>{const F=new Frame([a,b]);F.R=null;return F};
// polygon in (s,h), face at d1, edges back to d0
export function slab(F,P,d0,d1,edge=1){const T=ctx.triF(P,[]),id=P.map(p=>B.fv(F,p[0],p[1],d1,0,0,1,p[0],p[1],1));for(const[a,b,c]of T)B.tri(id[a],id[b],id[c]);if(!edge)return;let ar=0;const n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];ar+=a[0]*b[1]-b[0]*a[1]}const g=ar>0?1:-1;
  for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],l=hyp(x,y);if(l<.004)continue;const m=[y/l*g,-x/l*g,0];B.q(F,[a[0],a[1],d0],[b[0],b[1],d0],[b[0],b[1],d1],[a[0],a[1],d1],m,abs(m[1])>.7?'t':'s',m[1]<-.5?[.35,.35,.6,.6]:[.6,.6,.95,.95])}}
export const disc=(F,c,y,r,d,n=16,ry=r)=>slab(F,Array.from({length:n},(_,i)=>[c+cos(i*2*PI/n)*r,y+sin(i*2*PI/n)*ry]),d,d,0);
// a flat band bent round an arc, standing from d0 to d1
export function arc(F,c,y,r0,r1,d0,d1,n,a0=0,a1=PI,o={}){const k=o.k||1;for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,m=(t+u)/2,P=(v,r,d)=>[c+cos(v)*r,y+sin(v)*r*k,d];B.q(F,P(t,r0,d1),P(u,r0,d1),P(u,r1,d1),P(t,r1,d1),[0,0,1]);B.q(F,P(t,r1,d0),P(u,r1,d0),P(u,r1,d1),P(t,r1,d1),[cos(m),sin(m),0],'s');if(!o.out)B.q(F,P(t,r0,d0),P(u,r0,d0),P(u,r0,d1),P(t,r0,d1),[-cos(m),-sin(m),0],'s',[.5,.5,.8,.8])}}
export function holed(F,a,z,y0,y1,cols,d=0){let s=a;for(const[c,w,H]of cols){B.panel(F,s,c-w,y0,y1,d);let y=y0;for(const[u,v]of H){B.panel(F,c-w,c+w,y,u,d);y=v}B.panel(F,c-w,c+w,y,y1,d);s=c+w}B.panel(F,s,z,y0,y1,d)}
export function cheeks(F,a,z,y0,y1,d0,d1,top=1){const w=[.5,.85,.85,.45];B.q(F,[a,y0,d0],[a,y0,d1],[a,y1,d1],[a,y1,d0],[1,0,0],'s',w);B.q(F,[z,y0,d1],[z,y0,d0],[z,y1,d0],[z,y1,d1],[-1,0,0],'s',[.85,.5,.45,.85]);B.q(F,[a,y0,d1],[z,y0,d1],[z,y0,d0],[a,y0,d0],[0,1,0],'t',[1,1,.6,.6]);if(top)B.q(F,[a,y1,d1],[z,y1,d1],[z,y1,d0],[a,y1,d0],[0,-1,0],'t',[.6,.6,.35,.35])}
export const pane=(F,a,z,y0,y1,d,t=1,c=WHITE,arch)=>glass(B,F,a,z,y0,y1,d,t,seed(),c,arch?{arch}:{});
// a window already left open in the wall: its reveals and its glass
export const win=(F,a,z,y0,y1,dep=.25,t=1,c=WHITE,d=0)=>{st(.92);cheeks(F,a,z,y0,y1,d-dep,d);if(t!==1||low||z-a<.8){pane(F,a,z,y0,y1,d-dep,t,c);return}const m=(a+z)/2,h=(y0+y1)/2;for(const[p,q]of[[a,m],[m,z]])for(const[u,v]of[[y0,h],[h,y1]])pane(F,p,q,u,v,d-dep,t,c)};
export function arched(F,c,w,y0,y1,rise,dep,r0,r1,d=0){const sp=y1-rise,n=low?8:14,P=i=>{const t=PI*(n-i)/n;return[c+cos(t)*w,sp+sin(t)*rise]};B.panel(F,c-w,c+w,r0,y0,d);
  for(let i=0;i<n;i++){const p=P(i),q=P(i+1),m=PI*(n-i-.5)/n;B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],r1,d],[p[0],r1,d],[0,0,1]);B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],q[1],d-dep],[p[0],p[1],d-dep],[-cos(m),-sin(m),0],'s',[.75,.75,.4,.4])}cheeks(F,c-w,c+w,y0,sp,d-dep,d,0)}
// channelled stone: courses standing forward of sunk joints. fat: the swelling rock-faced courses of Lillywhites' piers
export function bands(F,a,z,y0,y1,o={}){const{p=.5,x=.07,g=.045,d=0,m0=EP,m1=EP,fat=0}=o;if(z-a<.05)return;const n=max(1,Math.round((y1-y0)/p)),q=(y1-y0)/n;if(low&&!fat)return;
  for(let i=0;i<n;i++){const y=y0+i*q;B.mould(F,a,z,fat?(low?[[d,y+.02],[d+x,y+.1],[d+x,y+q-.1],[d,y+q-.01]]:[[d,y+.015],[d+x*.78,y+.045],[d+x,y+.13],[d+x,y+q-.13],[d+x*.78,y+q-.045],[d,y+q-.01]]):[[d,y+g*.2],[d+x,y+g],[d+x,y+q]],{m0,m1})}}
// a channelled arch: each wedge bends out at its top into the level course beside it
export function wedges(F,c,r,sp,top,a,z,N,o={}){if(low)return;const{x=.09,g=.022}=o,h=(top-sp)/N,S=80*RAD/N,n=[0,0,1];
  for(const e of[-1,1]){const ed=e<0?c-a:z-c;for(let j=0;j<N;j++){const t0=j*S+g/r,t1=(j+1)*S-g/r,y0=sp+j*h+g,y1=sp+(j+1)*h-g,R0=min(j?(y0-sp)/sin(t0):h/S,ed/cos(t0)),R1=min((y1-sp)/sin(t1),ed/cos(t1)),V=(u,v,d=x)=>[c+e*u,v,d],p0=[cos(t0)*r,sp+sin(t0)*r],p1=[cos(t1)*r,sp+sin(t1)*r],E0=[cos(t0)*R0,min(y0,sp+sin(t0)*R0)],E1=[cos(t1)*R1,min(y1,sp+sin(t1)*R1)];
      B.q(F,V(...p0),V(...E0),V(...E1),V(...p1),n);const m=(t0+t1)/2,f=(a,b,nn,ao)=>B.q(F,V(...a,0),V(...b,0),V(...b),V(...a),nn,'s',ao);f(p0,p1,[-e*cos(m),-sin(m),0],[.5,.5,.8,.8]);f(p0,E0,[e*sin(t0),-cos(t0),0],[.35,.35,.6,.6]);f(p1,E1,[-e*sin(t1),cos(t1),0],[.6,.6,.95,.95]);if(ed-E0[0]>.04){B.q(F,V(...E0),V(ed,y0),V(ed,y1),V(...E1),n);f(E0,[ed,y0],[0,-1,0],[.35,.35,.6,.6]);f(E1,[ed,y1],[0,1,0],[.6,.6,.95,.95])}}}}
// cornice: P from below upwards, blocks under the corona
export function cornice(F,a,z,P,o={}){const{m0=F.k0,m1=F.k1,b}=o;bake(()=>{sm(.97);B.mould(F,a,z,P,{m0,m1})});if(b)fine(F,()=>{sm(.94);const n=max(1,Math.round((z-a)/b.p)),w=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*w;B.box(F,c-b.w/2,c+b.w/2,b.y0,b.y1,b.d0,b.d1,'flrb',.85)}if(b.dent){const k=Math.round((z-a)/b.dent[0]);for(let i=0;i<k;i++){const c=a+(i+.5)*(z-a)/k;B.box(F,c-b.dent[0]*.28,c+b.dent[0]*.28,b.dent[1],b.dent[2],b.dent[3],b.dent[4],'fb',.85)}}})}
// ironwork: a cut-out pattern on both faces, rails and end posts
export function rail(F,a,z,y,d,h,posts=1){set(MAT.PLAIN,IRON,10);for(const e of[1,-1]){const V=[[a,0],[z,0],[z,h],[a,h]].map(([s,t])=>B.fv(F,s,y+t,d,0,0,e,s,t,1));if(e>0){B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3])}else{B.tri(V[0],V[2],V[1]);B.tri(V[0],V[3],V[2])}}
  set(MAT.PLAIN,IRON);B.box(F,a,z,y+h-.05,y+h,d-.03,d+.03,'ftb');if(low)return;B.box(F,a,z,y+.05,y+.09,d-.02,d+.02,'ft');const n=max(1,Math.round((z-a)/.42)),w=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*w,r=w*.36;for(const[yy,k]of[[.66,1],[.33,-1]])for(let j=0;j<4;j++){const P=(j,o)=>{const t=j/4*4.6*k+(k>0?0:3.1),q=r*(1-.14*j)-o;return[c+cos(t)*q,y+h*yy+sin(t)*q,d+.03]};B.q(F,P(j,0),P(j+1,0),P(j+1,.035),P(j,.035),[0,0,1])}}
  if(posts)for(const s of[a,z]){B.box(F,s-.035,s+.035,y-.05,y+h+.05,d-.035,d+.035,'flrt');const q=F.at(s,d);B.lathe(q[0],q[1],[[.04,y+h+.04],[.1,y+h+.14],[.04,y+h+.24],[0,y+h+.4]],5)}}
// a wall path of several points (curved fronts, rings); lit: gives it light of its own
export function path(P,top,g,lit=1){const F=new Frame(P,EP,EP);F.g=g;if(lit){F.R=B.rect(F.L,top-g+1.5,.75);F.R.y0=g-.8;F.R.pts=P}else F.R=null;return F}
// points of a circle from angle a to b (degrees clockwise from north), the outside on the right of travel
export const ringPts=(c,r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*RAD;return[c[0]+sin(t)*r,c[1]+cos(t)*r]});
// railing of linked iron rings between two rails
export function rings(F,a,z,y,h,d=0){set(MAT.PLAIN,IRON);const r=h*.5-.05,n=max(1,Math.round((z-a)/(r*2.02))),w=(z-a)/n,k=low?6:10;for(let i=0;i<n;i++){const c=a+(i+.5)*w,m=y+h/2;for(let j=0;j<k;j++){const t=2*PI*j/k,u=2*PI*(j+1)/k,P=(v,q)=>[c+cos(v)*q*w*.5/r*.98,m+sin(v)*q,d];for(const e of low?[1]:[1,-1])B.q(F,P(t,r-.055),P(u,r-.055),P(u,r+.005),P(t,r+.005),[0,0,e])}}
  B.box(F,a,z,y+h-.05,y+h+.01,d-.035,d+.035,'ftb');B.box(F,a,z,y,y+.05,d-.03,d+.03,'ft')}
export{MAT,Frame,glass,sign};
export function frame(F,a,z,y0,y1,t=.07,x=.05,d=0){B.box(F,a,a+t,y0,y1,d,d+x,'flr');B.box(F,z-t,z,y0,y1,d,d+x,'flr');B.box(F,a+t,z-t,y0,y0+t,d,d+x,'ft');B.box(F,a+t,z-t,y1-t,y1,d,d+x,'fb')}
