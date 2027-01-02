// Drawing tools shared by the landmarks round Victoria Station: walls with cut openings, channelled masonry, hoods, mouldings, dormers and chimneys.
// Everything is set out on a wall frame: s runs to the right as you face the wall, h is height above sea level, d is out from the wall.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
import{glass}from'./facade.js?v=8b7ed1b1';
import{lump as nut}from'./orders.js?v=8b7ed1b1';
export const PI=Math.PI,cos=Math.cos,sin=Math.sin,DARK=[24,24,26];
// a carved boss: a rosette of curling petals, hollowed between them
export function lump(B,F,s,h,rs,rh,d,x=0,t=0){if(B.low||rs<.12)return nut(B,F,s,h,rs,rh,d,x,t);const pt=4+Math.abs(Math.round(s*13+h*7))%3,N=pt*2,c=Math.cos(t),n=Math.sin(t),R=[];for(let i=0;i<4;i++){const k=[1,.82,.45,0][i],z=[0,.55,1,.72][i]*d+x,row=[];for(let j=0;j<=(k?N:0);j++){const a=(j+i*.35)*2*Math.PI/N,w=k*(j&1?.84:1.07),u=Math.cos(a)*rs*w,v=Math.sin(a)*rh*w,o=i<2?1:i===2?.25:0,l=Math.hypot(o,.25+i*.35);row.push(B.fv(F,s+u*c-v*n,h+u*n+v*c,z-(j&1&&i<3?d*.22:0),(Math.cos(a)*c-Math.sin(a)*n)*o/l,(Math.cos(a)*n+Math.sin(a)*c)*o/l,(.25+i*.35)/l,u,v,(j&1?.55:1)*[.55,.85,1,.6][i]))}R.push(row)}
  for(let i=0;i<2;i++)for(let j=0;j<N;j++){B.tri(R[i][j],R[i][j+1],R[i+1][j+1]);B.tri(R[i][j],R[i+1][j+1],R[i+1][j])}for(let j=0;j<N;j++)B.tri(R[2][j],R[2][j+1],R[3][0])}
export let ctx,B,low;export const SOOT={k:1},NET={on:0};let seed=1;
export function init(c){ctx=c;B=c.B;low=B.low;B.ao=1;B.flag=0;B.emis=0;B.p2=0;B.bake=false;B.R=null;seed=1}
export const mt=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f},tone=(c,k)=>c.map(v=>Math.min(255,v*k));
export const bake=f=>{const o=B.bake;B.bake=true;f();B.bake=o};
// a wall between two map points, its face on the right-hand side of travel; lit from the baked light when it has a height
export const fr=(p,q,hb,ht,res,k0=0,k1=0)=>{const F=new Frame([p,q],k0,k1);F.R=null;if(ht>hb){const R=B.rect(F.L,ht-hb,res||(F.L>20?.7:.5));R.y0=hb;R.pts=F.p;F.R=R}return F};
// a local set of axes: a along, b across
export const axes=(O,U,V)=>({P:(a,b)=>[O[0]+U[0]*a+V[0]*b,O[1]+U[1]*a+V[1]*b],inv:(x,y)=>[(x-O[0])*U[0]+(y-O[1])*U[1],(x-O[0])*V[0]+(y-O[1])*V[1]]});
export const op=(c,w,y0,y1,o={})=>({a:c-w,z:c+w,y0,y1,sp:y1-(o.r||0),...o});
const nseg=r=>low?(r>2?7:4):r<.5?6:r>2.5?18:r>1.2?12:8;
const crv=(p,x)=>{const c=(p.a+p.z)/2,r=(p.z-p.a)/2,q=(x-c)/r;return p.sp+(p.y1-p.sp)*Math.sqrt(Math.max(0,1-q*q))};
// wall with its openings cut out and filled. Opening: op(centre, half width, sill, head, {r: rise of arch, D: depth, g: glass type, f: frame colour, k: fill})
export function wall(F,a,z,h0,h1,d=0,ops=[],o={}){const m=B.m,c=B.c,X=[a,z];for(const p of ops)for(const x of[p.a,p.z])if(x>a+.01&&x<z-.01)X.push(x);X.sort((p,q)=>p-q);
  for(let i=0;i<X.length-1;i++){const x0=X[i],x1=X[i+1];if(x1-x0<.004)continue;let y=h0;
    for(const p of ops.filter(p=>p.a<x0+.005&&p.z>x1-.005).sort((p,q)=>p.y0-q.y0)){if(p.y0>y+.005)B.panel(F,x0,x1,y,Math.min(p.y0,h1),d);
      if(p.y1>p.sp+.01){const c=(p.a+p.z)/2,r=(p.z-p.a)/2,n=nseg(r),K=k=>Math.max(x0,Math.min(x1,c-r*cos(PI*k/n)));for(let k=0;k<n;k++){const s=K(k),t=K(k+1);if(t-s<1e-4)continue;B.q(F,[s,crv(p,s),d],[t,crv(p,t),d],[t,p.y1,d],[s,p.y1,d],[0,0,1])}}y=p.y1}
    if(h1>y+.005)B.panel(F,x0,x1,y,h1,d)}
  if(o.fill!==0)for(const p of ops)fill(F,p,d,m,c);mt(m,c)}
export function reveal(F,p,d,D){const w=[.8,.5,.5,.85];B.q(F,[p.a,p.y0,d],[p.a,p.y0,d-D],[p.a,p.sp,d-D],[p.a,p.sp,d],[1,0,0],'s',w);B.q(F,[p.z,p.y0,d],[p.z,p.y0,d-D],[p.z,p.sp,d-D],[p.z,p.sp,d],[-1,0,0],'s',w);B.q(F,[p.a,p.y0,d],[p.z,p.y0,d],[p.z,p.y0,d-D],[p.a,p.y0,d-D],[0,1,0],'t',[1,1,.6,.6]);
  if(p.y1<=p.sp+.01)B.q(F,[p.a,p.y1,d],[p.z,p.y1,d],[p.z,p.y1,d-D],[p.a,p.y1,d-D],[0,-1,0],'t',[.6,.6,.35,.35]);else{const c=(p.a+p.z)/2,r=(p.z-p.a)/2,R=p.y1-p.sp,n=nseg(r);for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,m=(t+u)/2,a=[c+cos(t)*r,p.sp+sin(t)*R],b=[c+cos(u)*r,p.sp+sin(u)*R];B.q(F,[...a,d],[...b,d],[...b,d-D],[...a,d-D],[-cos(m),-sin(m),0],'s',[.75,.75,.4,.4])}}}
export function back(F,p,d,ao=.8){if(p.sp>p.y0)B.panel(F,p.a,p.z,p.y0,p.sp,d,[ao,ao,ao*.8,ao*.8]);if(p.y1>p.sp+.01){const c=(p.a+p.z)/2,r=(p.z-p.a)/2,n=nseg(r);for(let k=0;k<n;k++){const s=c-r*cos(PI*k/n),t=c-r*cos(PI*(k+1)/n);B.q(F,[s,p.sp,d],[t,p.sp,d],[t,crv(p,t),d],[s,crv(p,s),d],[0,0,1],'f',[ao*.8,ao*.8,ao*.6,ao*.6])}}}
function fill(F,p,d,m,c){const D=p.D??.26;mt(p.rm??m,p.rc||c);reveal(F,p,d,D);if(p.k==='open')return;if(p.k==='dark'){mt(MAT.PLAIN,p.f||DARK);back(F,p,d-D,.6);return}if(p.k==='stone'){mt(m,tone(p.rc||c,.95));back(F,p,d-D,.9);return}
  const f=p.f||[226,224,214],y=p.y1>p.sp+.01;glass(B,F,p.a,p.z,p.y0,p.y1,d-D,p.g??4,(seed=(seed*37+11)&255),f,y?{arch:p.y1-p.sp}:{});
  if(NET.on&&p.g==null&&!y&&seed%8<6){const q=seed%3,w=p.z-p.a,h=p.y1-p.y0,t=[196,202,208];mt(MAT.PLAIN,tone(t,.78+.05*q),12);for(const[a,b,h0]of q===0?[[.07,.47,.05],[.53,.93,.05]]:q===1?[[.07,.93,.52]]:[[.07,.93,.05]])B.panel(F,p.a+w*a,p.a+w*b,p.y0+h*h0,p.y0+h*.94,d-D+.018);B.flag=0}
  if(p.g==null){mt(MAT.PLAIN,f);const k=(p.y0+p.y1)/2;B.box(F,p.a+.03,p.z-.03,k-.03,k+.035,d-D,d-D+.05,low?'f':'ftb')}}
// flat shape standing proud of the wall: points counter-clockwise or not, front and edges
export function extr(F,P,d0,d1,o={}){let A=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]}if(A<0)P=[...P].reverse();const T=ctx.triF(P,[]),e=o.ao??1,I=P.map(p=>B.fv(F,p[0],p[1],d1,0,0,1,p[0],p[1],e));for(const t of T)B.tri(I[t[0]],I[t[1]],I[t[2]]);
  if(o.side===0)return;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<1e-4)continue;const n=[(q[1]-p[1])/l,-(q[0]-p[0])/l,0];B.q(F,[...p,d0],[...q,d0],[...q,d1],[...p,d1],n,Math.abs(n[1])>.7?'t':'s',n[1]<-.5?[.4,.4,.6,.6]:[.6,.6,.95,.95])}}
// an arc of stone: r0..r1, d0..d1
export function arc(F,c,h,r0,r1,d0,d1,a0=0,a1=PI,n=10,ry=1,o={}){if(low)n=Math.max(3,Math.ceil(n*.5));const Q=(v,r,d)=>[c+cos(v)*r,h+sin(v)*r*ry,d];for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,m=(t+u)/2;B.q(F,Q(t,r0,d1),Q(u,r0,d1),Q(u,r1,d1),Q(t,r1,d1),[0,0,1]);if(o.f)continue;B.q(F,Q(t,r1,d0),Q(u,r1,d0),Q(u,r1,d1),Q(t,r1,d1),[cos(m),sin(m),0],'s',sin(m)<-.3?[.4,.4,.6,.6]:null);if(r0>.02&&!low)B.q(F,Q(t,r0,d0),Q(u,r0,d0),Q(u,r0,d1),Q(t,r0,d1),[-cos(m),-sin(m),0],'s',[.5,.5,.8,.8])}
  if(o.ends)for(const[t,e]of[[a0,-1],[a1,1]])B.q(F,Q(t,r0,d0),Q(t,r1,d0),Q(t,r1,d1),Q(t,r0,d1),[-sin(t)*e,cos(t)*e,0],'s',[.6,.6,.9,.9])}
// a moulding swept round an arch: profile [[radius, out],...]
export function sweep(F,c,h,pr,a0=0,a1=PI,n=12,ry=1){if(low)n=Math.max(4,Math.ceil(n*.5));for(let j=0;j<pr.length-1;j++){const[r0,d0]=pr[j],[r1,d1]=pr[j+1],l=Math.hypot(r1-r0,d1-d0)||1,nr=-(d1-d0)/l,nd=(r1-r0)/l;for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,m=(t+u)/2,Q=(v,r,d)=>[c+cos(v)*r,h+sin(v)*r*ry,d];B.q(F,Q(t,r0,d0),Q(u,r0,d0),Q(u,r1,d1),Q(t,r1,d1),[cos(m)*nr,sin(m)*nr,nd],Math.abs(nr)>.7?'s':'f',nr<-.5?[.5,.5,.6,.6]:nr<-.15?[.72,.72,.8,.8]:null)}}}
// a raking or level bar of stone between two points of the wall: th thick (upwards), from d0 out to d1
export const rake=(F,a,ha,b,hb,th,d0,d1)=>extr(F,[[a,ha],[b,hb],[b,hb+th],[a,ha+th]],d0,d1);
export const key=(F,c,y0,y1,w0,w1,d0,d1)=>extr(F,[[c-w0,y0],[c+w0,y0],[c+w1,y1],[c-w1,y1]],d0,d1);
// square-sectioned bands and boxes with a back face too, for what stands free
export const blk=(F,a,z,h0,h1,d0,d1,f='flrt',ao=1)=>{B.box(F,a,z,h0,h1,d0,d1,f,ao);B.q(F,[a,h0,d0],[z,h0,d0],[z,h1,d0],[a,h1,d0],[0,0,-1])};
// cornice: overhang x, height h; brackets under it every p when asked
export function corn(F,a,z,y,h,x,d=0,o={}){const u=o.u??.45,pr=low?[[d,y],[d+x*.3,y+h*.3],[d+x*.9,y+h*.42],[d+x,y+h],[d-.1,y+h*1.06]]:[[d,y],[d+x*.12,y+h*.06],[d+x*.16,y+h*.2],[d+x*.3,y+h*.3],[d+x*.3,y+h*u],[d+x*.84,y+h*(u+.03)],[d+x*.84,y+h*.66],[d+x*.92,y+h*.72],[d+x,y+h*.95],[d+x,y+h],[d-.1,y+h*1.08]];{const n=pr.length,C=B.c,w=o.wx??SOOT.k;B.mould(F,a,z,pr.slice(0,n-1),{m0:o.m0||0,m1:o.m1||0});mt(B.m,tone(C,w));B.mould(F,a,z,pr.slice(n-2),{m0:o.m0||0,m1:o.m1||0});mt(B.m,C)}
  if(o.p&&!low){const n=Math.max(1,Math.round((z-a)/o.p)),w=o.w||.16;for(let i=0;i<n;i++){const c=a+(i+.5)*(z-a)/n;for(const e of o.two?[-.17,.17]:[0])B.box(F,c+e-w/2,c+e+w/2,y+h*.06,y+h*u,d,d+x*.72,'flrb',.85)}}}
// string course
export const strg=(F,a,z,y,h,x,d=0,o)=>B.mould(F,a,z,low?[[d,y],[d+x,y+h*.4],[d+x,y+h],[d,y+h*1.05]]:[[d,y],[d+x*.45,y+h*.12],[d+x*.55,y+h*.4],[d+x,y+h*.55],[d+x,y+h*.9],[d,y+h*1.1]],o||{m0:0,m1:0});
// stone cut into courses with sunk joints; openings are left clear
export function chan(F,a,z,h0,h1,d,ops=[],o={}){const c=o.c||.44,n=Math.max(1,Math.round((h1-h0)/c)),H=(h1-h0)/n,g=.055,C=B.c,M=B.m,J=o.J||.042,cut=(y0,y1)=>{let I=[[a,z]];for(const p of ops){if(y1<p.y0+.01||y0>p.y1-.01)continue;let q=(p.z-p.a)/2;const m=(p.a+p.z)/2;if(y0>p.sp&&p.y1>p.sp+.01)q=q*Math.sqrt(Math.max(0,1-((y0-p.sp)/(p.y1-p.sp))**2));I=I.flatMap(([s,t])=>[[s,Math.min(t,m-q)],[Math.max(s,m+q),t]])}return I.filter(([s,t])=>t-s>.05)};
  if(low){wall(F,a,z,h0,h1,d,ops,o);mt(M,tone(C,o.jt?.45:.62));for(let i=1;i<n;i++){const y=h0+i*H;for(const[s,t]of cut(y-.06,y))B.panel(F,s,t,y-.06,y,d+.02)}mt(M,C);return}
  // blocks, with dark joints only in the gaps between them; behind an arch a plain backing closes the steps
  for(const p of ops){if(p.y1>p.sp+.01){const top=Math.min(h1,h0+Math.ceil((p.y1-h0)/H)*H),bot=Math.max(h0,h0+Math.floor((p.sp-h0)/H)*H),w=.25;mt(M,tone(C,.8));wall(F,Math.max(a,p.a-w),Math.min(z,p.z+w),bot,top,d-g-.004,[{...p,rc:p.rc||C,D:(p.D??.26)-g}],o)}else if(o.fill!==0){mt(M,C);fill(F,p,d,M,C)}}
  for(let i=0;i<n;i++){const y0=h0+i*H+(i||o.g0?J:0),y1=h0+(i+1)*H-(i<n-1||o.g1?J:0);mt(M,C);for(const[s,t]of cut(y0,y1))B.box(F,s,t,y0,y1,d-g,d,'ftblr');if(i<n-1){mt(M,tone(C,o.jt||.5));for(const[s,t]of cut(y1,y1+2*J))B.panel(F,s,t,y1,y1+2*J,d-g)}}mt(M,C)}
// a smooth swelling shield
export function dome(F,c,h,rx,ry,d0,d1,n=14){if(low)n=8;const R=[[1,0],[.82,.55],[.5,.88],[0,1]].map(([k,z])=>{const row=[];for(let j=0;j<=(k?n:0);j++){const a=j*2*PI/n,l=Math.hypot(k,1.05-k);row.push(B.fv(F,c+cos(a)*rx*k,h+sin(a)*ry*k,d0+(d1-d0)*z,cos(a)*k/l,sin(a)*k/l,(1.05-k)/l,c+cos(a)*rx*k,h+sin(a)*ry*k,.7+.3*z))}return row});for(let i=0;i<2;i++)for(let j=0;j<n;j++){B.tri(R[i][j],R[i][j+1],R[i+1][j+1]);B.tri(R[i][j],R[i+1][j+1],R[i+1][j])}for(let j=0;j<n;j++)B.tri(R[2][j],R[2][j+1],R[3][0])}
// architrave round an opening; o.e ears, o.s sill projection
export function surr(F,p,d,t,x,o={}){const f=low?'f':'flr',e=o.e||0;B.box(F,p.a-t,p.a,p.y0,p.sp,d,d+x,f);B.box(F,p.z,p.z+t,p.y0,p.sp,d,d+x,f);if(p.y1<=p.sp+.01)B.box(F,p.a-t-e,p.z+t+e,p.y1,p.y1+t,d,d+x,low?'f':'flrtb');else arc(F,(p.a+p.z)/2,p.sp,(p.z-p.a)/2,(p.z-p.a)/2+t,d,d+x,0,PI,10,(p.y1-p.sp)/((p.z-p.a)/2));
  if(o.s)B.box(F,p.a-t-.06,p.z+t+.06,p.y0-.14,p.y0,d,d+o.s,low?'ft':'flrtb')}
// gabled hood with a broken bed and a keystone dropping through it
export function gab(F,c,w,h,rise,x,d=0,o={}){const t=o.t||.13;if(o.bed!==0)for(const e of[-1,1])B.box(F,e<0?c-w:c+w-o.in,e<0?c-w+o.in:c+w,h,h+t,d,d+x,low?'ft':'flrtb');for(const e of[-1,1])rake(F,c+e*w,h+t*.9,c,h+t*.9+rise,t*1.15,d,d+x);if(!o.open)extr(F,[[c-w*.9,h+t],[c+w*.9,h+t],[c,h+t*.9+rise]],d,d+.04,{side:0,ao:.8})}
// segmental hood
export function seg(F,c,w,h,rise,x,d=0,t=.14,n=8){const R=(w*w+rise*rise)/2/rise,a=Math.asin(w/R),y=h+rise-R;arc(F,c,y,R-t,R,d,d+x,PI/2-a,PI/2+a,n,1,{ends:1})}
// sloping roof plane between two levels of a wall frame
export const slope=(F,a,z,h0,d0,h1,d1,a1=a,z1=z)=>{const l=Math.hypot(h1-h0,d1-d0);B.q(F,[a,h0,d0],[z,h0,d0],[z1,h1,d1],[a1,h1,d1],[0,-(d1-d0)/l,(h1-h0)/l],'f')};
// chimney stack with a moulded cap and a row of pots
export function stack(F,c,w,d0,d1,h0,h1,pots,o={}){const C=B.c,t=low?'flr':'flr';bake(()=>blk(F,c-w/2,c+w/2,h0,h1-.95,d0,d1,t));for(const[x,y0,y1]of low?[[.28,h1-.95,h1-.5],[.02,h1-.5,h1]]:[[.08,h1-1.02,h1-.9],[.16,h1-.9,h1-.78],[.3,h1-.78,h1-.62],[.05,h1-.62,h1-.1],[.12,h1-.1,h1]])blk(F,c-w/2-x,c+w/2+x,y0,y1,d0-x,d1+x,'flrtb');
  if(!pots)return;mt(MAT.PLAIN,o.pc||[104,74,62]);if(low)pots=Math.min(3,pots);for(let i=0;i<pots;i++){const d=d0+(i+.5)*(d1-d0)/pots,q=F.at(c,d);if(low){B.lathe(q[0],q[1],[[.18,h1],[.15,h1+.95],[0,h1+.95]],4);continue}B.lathe(q[0],q[1],[[.17,h1],[.14,h1+.2],[.13,h1+.75],[.17,h1+.8],[.17,h1+.95],[.1,h1+.95]],low?5:7)}mt(MAT.ASHLAR,C)}
// beads of leaf carving along a line
export const leaves=(F,a,z,y,r,d,k=1)=>{if(low)return;const n=Math.max(1,Math.round((z-a)/(r*1.7)));for(let i=0;i<n;i++)lump(B,F,a+(i+.5)*(z-a)/n,y,r*(i%2?.8:1),r*(i%2?1:.75)*k,r*1.1,d,i%2?.5:-.5)};
// volute drawn as a coil of stone
export function coil(F,c,h,r,d0,d1,dir=1,a0=0,turns=1.75){const n=low?6:Math.ceil(turns*12);let p=null;for(let i=0;i<=n;i++){const t=i/n,a=a0+dir*t*turns*2*PI,R=r*(1-.82*t),w=r*.2*(1-.45*t),q=[[c+cos(a)*R,h+sin(a)*R],[c+cos(a)*(R-w),h+sin(a)*(R-w)],[cos(a),sin(a)]];if(p){const m=q[2];B.q(F,[...p[0],d1],[...q[0],d1],[...q[1],d1],[...p[1],d1],[0,0,1]);B.q(F,[...p[0],d0],[...q[0],d0],[...q[0],d1],[...p[0],d1],[m[0],m[1],0],'s',[.5,.5,.9,.9]);if(!low)B.q(F,[...p[1],d0],[...q[1],d0],[...q[1],d1],[...p[1],d1],[-m[0],-m[1],0],'s',[.4,.4,.8,.8])}p=q}lump(B,F,c,h,r*.2,r*.2,d1-d0,d0)}
// a clock face with Roman hours cut as strokes
export function clock(F,c,h,r,d,o={}){mt(MAT.PLAIN,o.face||[226,224,214]);const n=low?16:36,Q=(a,k,z)=>[c+sin(a)*k,h+cos(a)*k,z];{let p=null;const m=B.fv(F,c,h,d,0,0,1,0,0,1);for(let i=0;i<=n;i++){const a=i/n*2*PI,q=Q(a,r,d),v=B.fv(F,q[0],q[1],d,0,0,1,q[0],q[1],1);if(p!==null)B.tri(m,p,v);p=v}}
  mt(MAT.PLAIN,o.ink||[26,28,32]);const st=(a,k0,k1,w,t=0)=>{const A=Q(a,k0,0),E=Q(a,k1,0),x=cos(a),y=-sin(a),dz=d+.012;B.q(F,[A[0]+x*(t-w)*1,A[1]+y*(t-w),dz],[A[0]+x*(t+w),A[1]+y*(t+w),dz],[E[0]+x*(t+w),E[1]+y*(t+w),dz],[E[0]+x*(t-w),E[1]+y*(t-w),dz],[0,0,1])},sl=(a,k0,t0,k1,t1,w)=>{const A=Q(a,k0,0),E=Q(a,k1,0),x=cos(a),y=-sin(a),dz=d+.012;B.q(F,[A[0]+x*(t0-w),A[1]+y*(t0-w),dz],[A[0]+x*(t0+w),A[1]+y*(t0+w),dz],[E[0]+x*(t1+w),E[1]+y*(t1+w),dz],[E[0]+x*(t1-w),E[1]+y*(t1-w),dz],[0,0,1])};
  const N=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'],k0=r*.55,k1=r*.85,W=r*.032*(o.w||1);for(let i=0;i<12;i++){const a=i*PI/6;if(low){st(a,k0,k1,r*.05);continue}const g=[...N[i]],wd={I:.055,V:.12,X:.12},tot=g.reduce((s,q)=>s+wd[q]*r,0);let x=-tot/2;for(const q of g){const w=wd[q]*r,m=x+w/2;if(q==='I')st(a,k0,k1,W*1.3,m);else if(q==='V'){sl(a,k1,m-w*.4,k0,m,W*1.4);sl(a,k1,m+w*.4,k0,m,W*.7)}else{sl(a,k1,m-w*.4,k0,m+w*.4,W*1.4);sl(a,k1,m+w*.4,k0,m-w*.4,W*.7)}x+=w}}
  arc(F,c,h,r*.88,r*.985,d,d+.014,0,2*PI,36,1,{f:1});if(!low){mt(MAT.PLAIN,o.face||[226,224,214]);for(let i=0;i<60;i++){const a=(i+.5)*PI/30,w=r*.034,A=Q(a,r*.9,0),E=Q(a,r*.965,0),x=cos(a)*w,y=-sin(a)*w;B.q(F,[A[0]-x,A[1]-y,d+.022],[A[0]+x,A[1]+y,d+.022],[E[0]+x,E[1]+y,d+.022],[E[0]-x,E[1]-y,d+.022],[0,0,1])}mt(MAT.PLAIN,o.ink||[26,28,32])}arc(F,c,h,r*.5,r*.515,d,d+.014,0,2*PI,20,1,{f:1});
  const[hh,mm]=o.t||[1,51],ha=(hh+mm/60)*PI/6,ma=mm*PI/30;B.q(F,Q(ha-2.6,r*.13,d+.05),Q(ha-.16,r*.34,d+.05),Q(ha,r*.58,d+.05),Q(ha+.16,r*.34,d+.05),[0,0,1]);B.q(F,Q(ma-2.8,r*.18,d+.07),Q(ma-.07,r*.5,d+.07),Q(ma,r*.9,d+.07),Q(ma+.07,r*.5,d+.07),[0,0,1])}
// iron rail: uprights and two bars
export function rail(F,a,z,y,h,d,col=[30,31,34],p=.14){mt(MAT.PLAIN,col);if(low){B.flag=10;B.q(F,[a,y,d],[z,y,d],[z,y+h,d],[a,y+h,d],[0,0,1]);B.flag=0;return}B.box(F,a,z,y+h-.05,y+h,d-.03,d+.03,'flrtb');B.box(F,a,z,y+.08,y+.12,d-.02,d+.02,'ftb');const n=Math.max(2,Math.round((z-a)/p));for(let i=0;i<=n;i++){const s=a+(z-a)*i/n;B.box(F,s-.012,s+.012,y,y+h,d-.012,d+.012,'flr')}}
// ---------------------------------------------------------------- the station's own axes: s east along its fronts, v south into the station
const SA=axes([-1529.35,-1537.77],[.91132,-.41170],[-.41170,-.91132]);export const P=SA.P,SV=SA.inv,NAVY=[38,44,64],ANG=Math.atan2(-.4117,.91132);
export const at=(s,v,k='hero')=>B.sel(...P(s,v),k),F2=(s0,v0,s1,v1,hb,ht,res)=>fr(P(s0,v0),P(s1,v1),hb,ht,res),poly=(pts,h,up=1,o)=>B.poly(pts.map(p=>P(...p)),[],h,up,ctx.triF,o);
// one lit quad between four points (s,v,h), normal in the same axes
export const Q3=(I,n,ao=1,uv)=>{const ids=I.map((p,i)=>{const q=P(p[0],p[1]),N=Array.isArray(n[0])?n[i]:n;return B.v(q[0],q[1],p[2],N[0]*.91132-N[1]*.4117,-N[0]*.4117-N[1]*.91132,N[2],uv?uv[i][0]:Math.abs(N[0])>.7?p[1]:p[0],uv?uv[i][1]:Math.abs(N[2])>.7?p[1]:p[2],1/2048,1/2048,ao)});B.tri(ids[0],ids[1],ids[2]);if(ids.length>3)B.tri(ids[0],ids[2],ids[3])};
// keep walkers out of a wall, but let them through its open doors
export const solid=(F,a,z,ops=[])=>{let s=a;for(const p of[...ops].sort((p,q)=>p.a-q.a)){if(p.a>s)ctx.colliders.push(['w',...F.at(s,0).slice(0,2),...F.at(p.a,0).slice(0,2)]);s=p.z}if(z>s)ctx.colliders.push(['w',...F.at(s,0).slice(0,2),...F.at(z,0).slice(0,2)])};
// bar between two plan points (s,v,h): three faced
export function rod(a,b,w,t){const A=P(a[0],a[1]),C=P(b[0],b[1]),d=[C[0]-A[0],C[1]-A[1],b[2]-a[2]],l=Math.hypot(...d)||1,k=d.map(x=>x/l),S=Math.abs(k[2])>.97?[1,0,0]:(()=>{const m=Math.hypot(k[0],k[1]);return[k[1]/m,-k[0]/m,0]})(),T=[S[1]*k[2]-S[2]*k[1],S[2]*k[0]-S[0]*k[2],S[0]*k[1]-S[1]*k[0]];const c=(p,h,i,j)=>[p[0]+S[0]*w/2*i+T[0]*t/2*j,p[1]+S[1]*w/2*i+T[1]*t/2*j,h+S[2]*w/2*i+T[2]*t/2*j],q=(I,n)=>{const ids=I.map(p=>B.v(p[0],p[1],p[2],n[0],n[1],n[2],p[0]+p[1],p[2],1/2048,1/2048,1));B.tri(ids[0],ids[1],ids[2]);B.tri(ids[0],ids[2],ids[3])},a2=a[2],b2=b[2];
  q([c(A,a2,-1,1),c(A,a2,1,1),c(C,b2,1,1),c(C,b2,-1,1)],T);q([c(A,a2,-1,-1),c(A,a2,1,-1),c(C,b2,1,-1),c(C,b2,-1,-1)],T.map(x=>-x));q([c(A,a2,1,-1),c(A,a2,1,1),c(C,b2,1,1),c(C,b2,1,-1)],S);q([c(A,a2,-1,-1),c(A,a2,-1,1),c(C,b2,-1,1),c(C,b2,-1,-1)],S.map(x=>-x))}
// lattice girder of depth h between two points
export function truss(a,b,h,n,c=NAVY){mt(MAT.PLAIN,c);const at2=(t,y)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t+y];rod(at2(0,0),at2(1,0),.16,.1);rod(at2(0,h),at2(1,h),.16,.1);for(let i=0;i<n;i++){const u=i%2;rod(at2(i/n,u?h:0),at2((i+1)/n,u?0:h),.07,.07)}}
