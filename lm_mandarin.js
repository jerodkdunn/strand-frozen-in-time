// Mandarin Oriental Hyde Park, formerly Hyde Park Court (Archer and Green, 1888-92), Knightsbridge.
// Measured from photographs solved together with the surveyed outline.
// s runs along the Knightsbridge front from its middle (east positive), d outward to the street from the survey line, heights above sea level.
import{MAT,Frame}from'./builder.js?v=89e9b3a4';
import{glass,cornice,band,pediment,balustrade,sign}from'./facade.js?v=89e9b3a4';
import{flag}from'./palace.js?v=89e9b3a4';
import{lump,ionic,ionPilaster}from'./orders.js?v=89e9b3a4';
const KEY='mandarin',ID=8236;
export const AT=[-2595,-840];
const O=[-2607.75,-865.6],TL=Math.hypot(.9559,.2936),T=[.9559/TL,.2936/TL],N=[T[1],-T[0]],S0=18.25;
const W=(s,d)=>[O[0]+T[0]*(s+S0)+N[0]*d,O[1]+T[1]*(s+S0)+N[1]*d];
const WD=-1.2,TF=.8,GD=.6;                       // upper wall, front of the turrets, ground storey
const TI=5.7,TA=7.7,TB=10.9,TO=12.9,EX=28.7;     // turret: where it leaves the wall, its front face, where it returns; end of the front
const CL=Math.hypot(2,2),V1=TI+CL,V2=V1+TB-TA,V3=V2+CL,OFF=V3-TO,VE=EX+OFF; // the same along the unrolled wall
const FL=[[21.6,23.6],[25,27],[28.4,30.6],[32.3,34.3],[35.8,37.8],[39.3,41.1]]; // windows of six storeys
const BY=42.3;                                    // the great balcony
const STN=[160,150,133],STD=[146,137,121],BRK=[126,60,41],SLT=[80,84,87],LEA=[104,110,112],FRM=[150,150,130],IRN=[38,44,46],BLK=[26,27,29],COP=[126,178,150],GOLD=Object.assign([184,150,82],{mt:.95}),RED=[120,20,34],SC=[170,162,144];
const set=(B,m,c,f=0)=>{B.m=m;B.c=c;B.flag=f};
const inside=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(b.i===ID||b.o===ID)b.hero=KEY;}
// ------------------------------------------------------------------ small parts
let B,low,ctx;
const st=(k=1)=>set(B,MAT.ASHLAR,STN.map(v=>v*k)),pl=(k=1)=>set(B,MAT.PLAIN,STN.map(v=>v*k)),bk=()=>set(B,MAT.BRICK,BRK),ir=()=>set(B,MAT.PLAIN,IRN);
const baked=f=>{B.bake=true;f();B.bake=false};
const lit=(F,h0,h1,r)=>{F.R=B.rect(F.L,h1-h0,r);F.R.y0=h0;F.R.pts=F.p;return F};
// wall with rectangular holes [s0,s1,h0,h1], left open
function wall(F,a,z,h0,h1,d,holes=[]){const H=holes.filter(q=>q[1]>a&&q[0]<z&&q[3]>h0&&q[2]<h1),X=[...new Set([a,z,...H.flatMap(q=>[Math.max(a,q[0]),Math.min(z,q[1])])])].sort((p,q)=>p-q);let run=null;const key=q=>q.map(v=>v.join()).join(';'),out=(q,x0,x1)=>{let y=h0;for(const[c,e]of q){if(c>y+.01)B.panel(F,x0,x1,y,c,d);y=Math.max(y,e)}if(y<h1-.01)B.panel(F,x0,x1,y,h1,d)};
  for(let i=0;i<X.length-1;i++){if(X[i+1]-X[i]<.005)continue;const m=(X[i]+X[i+1])/2,q=H.filter(r=>r[0]<m&&r[1]>m).map(r=>[Math.max(h0,r[2]),Math.min(h1,r[3])]).sort((p,r)=>p[0]-r[0]);if(run&&key(run.q)===key(q)&&Math.abs(run.z-X[i])<.006)run.z=X[i+1];else{if(run)out(run.q,run.a,run.z);run={q,a:X[i],z:X[i+1]}}}if(run)out(run.q,run.a,run.z)}
// sides, sill and head of an opening
function cheeks(F,a,z,y0,y1,d1,d0){B.q(F,[a,y0,d0],[a,y0,d1],[a,y1,d1],[a,y1,d0],[1,0,0],'s',[.8,.5,.5,.8]);B.q(F,[z,y0,d0],[z,y0,d1],[z,y1,d1],[z,y1,d0],[-1,0,0],'s',[.8,.5,.5,.8]);B.q(F,[a,y0,d0],[z,y0,d0],[z,y0,d1],[a,y0,d1],[0,1,0],'t',[1,1,.6,.6]);B.q(F,[a,y1,d0],[z,y1,d0],[z,y1,d1],[a,y1,d1],[0,-1,0],'t',[.6,.6,.35,.35])}
// one window of the house: two lights and a transom behind a stone opening. The wall round it is drawn by the caller
function win(F,c,w,y0,y1,d,o={}){const k=o.type??3,sd=((c*37+y0*11)|0)&255;if(low){glass(B,F,c-w,c+w,y0,y1,d-.06,k,sd,FRM);return}
  st(.97);cheeks(F,c-w,c+w,y0,y1,d-.3,d);glass(B,F,c-w,c+w,y0,y1,d-.26,0,sd,FRM);if(o.fr!==0){set(B,MAT.PLAIN,FRM);const e=d-.23,t=y0+(y1-y0)*.68,Q=(a,z,u,v)=>B.q(F,[a,u,e],[z,u,e],[z,v,e],[a,v,e],[0,0,1],'f',[.8,.8,.8,.8]);Q(c-.05,c+.05,y0,y1);Q(c-w,c+w,t-.05,t+.05);Q(c-w,c-w+.09,y0,y1);Q(c+w-.09,c+w,y0,y1)}if(o.sill!==0){pl();B.box(F,c-w-.12,c+w+.12,y0-.16,y0,d,d+.12,'flrtb')}}
// wall with a round-headed opening, its reveal dep deep; r0..r1 is the height of the strip it fills
function arch(F,c,w,y0,y1,r0,r1,d,dep,o={}){const n=low?6:12,sp=y1-w;if(r0<y0-.01)B.panel(F,c-w,c+w,r0,y0,d);if(r1>y1+.01)B.panel(F,c-w,c+w,y1,r1,d);
  for(let i=0;i<n;i++){const t=Math.PI*(n-i)/n,u=Math.PI*(n-i-1)/n,p=[c+Math.cos(t)*w,sp+Math.sin(t)*w],q=[c+Math.cos(u)*w,sp+Math.sin(u)*w],m=(t+u)/2;B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],y1,d],[p[0],y1,d],[0,0,1]);B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],q[1],d-dep],[p[0],p[1],d-dep],[-Math.cos(m),-Math.sin(m),0],'s',[.75,.75,.35,.35])}
  const e=[.75,.4,.4,.8];B.q(F,[c-w,y0,d],[c-w,y0,d-dep],[c-w,sp,d-dep],[c-w,sp,d],[1,0,0],'s',e);B.q(F,[c+w,y0,d],[c+w,y0,d-dep],[c+w,sp,d-dep],[c+w,sp,d],[-1,0,0],'s',e);B.q(F,[c-w,y0,d],[c+w,y0,d],[c+w,y0,d-dep],[c-w,y0,d-dep],[0,1,0],'t',[.9,.9,.5,.5]);
  if(!low&&o.ring){const R0=w,R1=w+o.ring,x=o.x??.1;for(let i=0;i<n;i++){const t=Math.PI*i/n,u=Math.PI*(i+1)/n,P=(v,r,q)=>[c+Math.cos(v)*r,sp+Math.sin(v)*r,q],m=(t+u)/2;B.q(F,P(t,R0,d+x),P(u,R0,d+x),P(u,R1,d+x),P(t,R1,d+x),[0,0,1]);B.q(F,P(t,R1,d),P(u,R1,d),P(u,R1,d+x),P(t,R1,d+x),[Math.cos(m),Math.sin(m),0],'s')}if(o.key!==0)B.box(F,c-.16,c+.16,y1-.12,y1+.5,d,d+x+.14,'flrtb')}}
// toothed edge of a stone strip against brick: alternate blocks. e=-1 left, 1 right
function teeth(F,s,e,y0,y1,d,w=.34,h=.46){const n=Math.round((y1-y0)/h),q=(y1-y0)/n;for(let i=0;i<n;i+=2)B.box(F,e<0?s-w:s,e<0?s:s+w,y0+i*q,y0+(i+1)*q,0,d,low?'f':e<0?'fltb':'frtb')}
// stone strip on a brick wall with one column of windows, panels between them
function strip(F,c,hw,w,wins,y0,y1,d,o={}){st();const H=wins.map(q=>[c-w,c+w,q[0],q[1]]);baked(()=>wall(F,c-hw,c+hw,y0,y1,d,H));if(!low)for(const e of[-1,1])B.box(F,e<0?c-hw:c+hw,e<0?c-hw+.001:c+hw+.001,y0,y1,0,d,'lr');
  for(const q of wins)win(F,c,w,q[0],q[1],d);if(o.t!==0){st();if(o.t!==2)teeth(F,c-hw,-1,y0,y1,d);if(o.t!==1)teeth(F,c+hw,1,y0,y1,d)}
  if(!low){pl(.97);for(let i=0;i<wins.length-1;i++){const a=wins[i][1]+.34,b=wins[i+1][0]-.42;if(b-a>.5&&!(o.skip||[]).includes(i))frame(F,c-w+.04,c+w-.04,a,b,d)}for(const q of wins)B.box(F,c-w-.16,c+w+.16,q[1]+.02,q[1]+.2,d,d+.1,'flrtb')}}
// raised frame of a sunk panel
function frame(F,a,z,y0,y1,d,t=.1,x=.06){B.box(F,a,z,y0,y0+t,d,d+x,'ft');B.box(F,a,z,y1-t,y1,d,d+x,'fb');B.box(F,a,a+t,y0+t,y1-t,d,d+x,'fr');B.box(F,z-t,z,y0+t,y1-t,d,d+x,'fl')}
// carved panel
function carve(F,a,z,y0,y1,d,c){if(low)return;frame(F,a,z,y0,y1,d,.07,.06);const n=Math.max(2,Math.round((z-a)/.34)),h=(y1-y0)*.3;for(let i=0;i<n;i++){const s=a+(z-a)*(i+.5)/n;lump(B,F,s,(y0+y1)/2+(i%2?.08:-.08),(z-a)/n*.5,h,.1,d)}}
// string course between two storeys
const strg=(F,a,z,h,o={})=>{pl();baked(()=>B.mould(F,a,z,[[0,h],[.1,h+.04],[.1,h+.3],[.2,h+.36],[.26,h+.5],[.26,h+.58],[0,h+.66]],o))};
// iron balcony railing: bars behind, scrolls in front, rails and standards
function rail(F,a,z,y,d,h,o={}){const bars=()=>{set(B,MAT.PLAIN,IRN,10);const X=F.breaks(a,z);for(let i=0;i<X.length-1;i++)for(const e of[1,-1]){const V=[[X[i],0],[X[i+1],0],[X[i+1],h],[X[i],h]].map(([s,t])=>B.fv(F,s,y+t,d,0,0,e,s,t,1));if(e>0){B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3])}else{B.tri(V[0],V[2],V[1]);B.tri(V[0],V[3],V[2])}}B.flag=0};bars();
  ir();B.box(F,a,z,y+h-.06,y+h,d-.035,d+.035,low?'ft':'ftb');if(low)return;B.box(F,a,z,y+.08,y+.13,d-.02,d+.02,'ft');const n=Math.max(1,Math.round((z-a)/(o.p||.95))),w=(z-a)/n;
  for(let i=0;i<=n;i++){const c=a+i*w;if(i%(o.every||1)===0){B.box(F,c-.03,c+.03,y,y+h+.1,d-.03,d+.03,'flrt');if(o.ball!==0){const q=F.at(c,d);B.lathe(q[0],q[1],[[.02,y+h+.06],[.07,y+h+.15],[.02,y+h+.24],[0,y+h+.34]],4)}}if(i===n)break;const m=c+w/2,r=h*.24;
    for(const k of[1,-1]){const x=m+k*w*.23,yy=y+h*(k>0?.62:.36);for(let j=0;j<6;j++){const t=j/6*5*k,u=(j+1)/6*5*k,A=r*(1-j/9),Z=r*(1-(j+1)/9),P=(t,q)=>[x+Math.cos(t)*q,yy+Math.sin(t)*q,d+.03];B.q(F,P(t,A),P(u,Z),P(u,Z-.05),P(t,A-.05),[0,0,1])}}}}
// scrolled bracket under a balcony
function bracket(F,c,w,y0,y1,d,x){const H=y1-y0,p=[[0,0],[.22,.03],[.34,.2],[.3,.42],[.5,.62],[.85,.74],[1,.9],[1,1],[0,1]].map(q=>[d+q[0]*x,y0+q[1]*H]);B.mould(F,c-w/2,c+w/2,low?[p[0],p[2],p[5],p[7],p[8]]:p,{m0:0,m1:0})}
// stone balcony: slab, brackets, balustrade on three sides
function stoneBal(F,a,z,y,x,d,br){pl();baked(()=>B.mould(F,a,z,[[d,y-.34],[d+x*.8,y-.3],[d+x,y-.16],[d+x,y],[d,y]],{m0:0,m1:0}));for(const c of br)bracket(F,c,.34,y-1.15,y-.32,d,x*.85);
  if(low){B.box(F,a+.05,z-.05,y,y+1.05,d+x-.3,d+x-.08,'flrtk'.replace('k',''));return}
  balustrade(B,F,a+.04,z-.04,y,1.05,d+x-.32,d+x-.06,{pier:(z-a)/2});for(const[u,v]of[[a+.04,a+.26],[z-.26,z-.04]])B.box(F,u,v,y,y+1.05,d,d+x-.3,'lrt')}
// free quadrilateral or triangle: points [x,y,h] anticlockwise from outside
function face(P,bake=true){const a=P[0],b=P[1],c=P[2],u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>c[i]-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;const L=Math.hypot(u[0],u[1])||1,t=[u[0]/L,u[1]/L],k=Math.hypot(n[0],n[1])/l||1,b0=B.bake;B.bake=bake;const I=P.map(p=>B.v(p[0],p[1],p[2],n[0]/l,n[1]/l,n[2]/l,(p[0]-a[0])*t[0]+(p[1]-a[1])*t[1],k>.05?(p[2]-a[2])/k:(p[0]-a[0])*-t[1]+(p[1]-a[1])*t[0],1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);if(I.length>3)B.tri(I[0],I[2],I[3]);B.bake=b0}
// solid between two outlines of (s,d) at two heights, sides only; outlines run anticlockwise on the map
const up=(p,h)=>[...W(p[0],p[1]),h];
function loft(A,h0,Z,h1,skip=[]){const n=A.length;for(let i=0;i<n;i++){if(skip.includes(i))continue;const j=(i+1)%n,tri=Math.hypot(Z[i][0]-Z[j][0],Z[i][1]-Z[j][1])<.01;face(tri?[up(A[i],h0),up(A[j],h0),up(Z[i],h1)]:[up(A[i],h0),up(A[j],h0),up(Z[j],h1),up(Z[i],h1)])}}
const lid=(A,h)=>{const P=A.map(p=>up(p,h));for(let i=1;i<P.length-1;i++)face([P[0],P[i],P[i+1]])};
const box4=(s0,s1,d0,d1)=>[[s0,d1],[s1,d1],[s1,d0],[s0,d0]]; // front edge first
const grow=(A,k)=>{const c=A.reduce((p,q)=>[p[0]+q[0]/A.length,p[1]+q[1]/A.length],[0,0]);return A.map(p=>{const x=p[0]-c[0],y=p[1]-c[1];return[p[0]+Math.sign(x)*(Math.abs(x)>.01?k:0),p[1]+Math.sign(y)*(Math.abs(y)>.01?k:0)]})};
const scale=(A,k,c)=>A.map(p=>[c[0]+(p[0]-c[0])*k,c[1]+(p[1]-c[1])*k]);
// a brick chimney with stone bands and a gabled cap
function stack(s0,s1,d0,d1,y0,y1,cap=1){const A=box4(s0,s1,d0,d1),b=(k,h0,h1)=>{const g=grow(A,k);loft(g,h0,g,h1);lid(g,h1)};bk();loft(A,y0,A,y1);pl();if(!low)b(.07,y1-1.9,y1-1.7);b(.14,y1-.2,y1+.05);if(cap){const g=grow(A,.12),sm=(s0+s1)/2,r=(s1-s0)*.55,h=y1+.05,f=up([sm,g[0][1]],h+r),k=up([sm,g[2][1]],h+r);face([up(g[0],h),up(g[1],h),f]);face([up(g[2],h),up(g[3],h),k]);face([up(g[1],h),up(g[2],h),k,f]);face([up(g[3],h),up(g[0],h),f,k])}else if(!low){set(B,MAT.PLAIN,[176,104,70]);const n=Math.max(2,Math.round((d1-d0)/.55));for(let i=0;i<n;i++){const p=W((s0+s1)/2,d0+(d1-d0)*(i+.5)/n);B.lathe(p[0],p[1],[[.15,y1],[.13,y1+.55],[.17,y1+.6],[.1,y1+.6]],6)}}}
// pedimented stone dormer on a slope, front at d
function dormer(F,c,hw,w,y0,w0,w1,y1,d,back,o={}){st();B.box(F,c-hw,c-w,y0,y1,d-back,d,'fl');B.box(F,c+w,c+hw,y0,y1,d-back,d,'fr');B.panel(F,c-w,c+w,y0,w0,d);B.panel(F,c-w,c+w,w1,y1,d);win(F,c,w,w0,w1,d);pl();if(!low)for(const e of[-1,1])B.box(F,c+e*(w+hw)/2-.14,c+e*(w+hw)/2+.14,y0+.15,y1-.1,d,d+.08,'flr');
  const r=o.rise||hw*.72,x=.18,a=c-hw-.14,z=c+hw+.14;B.mould(F,a,z,[[d,y1-.05],[d+x,y1+.06],[d+x,y1+.2],[d,y1+.22]],{m0:0,m1:0});const h=y1+.2;st(.9);const q0=B.fv(F,a,h,d+.04,0,0,1,a,h,.8),q1=B.fv(F,z,h,d+.04,0,0,1,z,h,.8),q2=B.fv(F,c,h+r,d+.04,0,0,1,c,h+r,.7);B.tri(q0,q1,q2);pl();const l=Math.hypot(hw+.14,r),t=.16;
  for(const e of[-1,1]){const p=e<0?a:z;B.q(F,[p,h,d+x],[c,h+r,d+x],[c,h+r+t,d+x],[p,h+t,d+x],[0,0,1]);B.q(F,[p,h+t,d+x],[c,h+r+t,d+x],[c,h+r+t,d-back],[p,h+t,d-back],[e*r/l,(hw+.14)/l,0],'t');if(!low)B.q(F,[p,h,d+x],[c,h+r,d+x],[c,h+r,d+.04],[p,h,d+.04],[-e*r/l,-(hw+.14)/l,0],'t',[.5,.5,.4,.4])}if(!low)lump(B,F,c,h+r*.38,.3,.16,.1,d+.04)}
const ball=(s,d,h,k=1)=>{const p=W(s,d);B.lathe(p[0],p[1],[[.3*k,h],[.34*k,h+.12*k],[.14*k,h+.3*k],[.12*k,h+.55*k],[.3*k,h+.75*k],[.36*k,h+1.0*k],[.28*k,h+1.35*k],[.06*k,h+1.6*k],[0,h+1.7*k]],low?6:10)};
// ------------------------------------------------------------------ the Knightsbridge front above the ground storey
function front(){
  const P=[[-EX,WD],[-TO,WD],[-TB,TF],[-TA,TF],[-TI,WD],[TI,WD],[TA,TF],[TB,TF],[TO,WD],[EX,WD]].map(p=>W(...p)),F=new Frame(P,1,1),M=F.L/2;lit(F,20,53,.5);
  const X=(e,a,z)=>e>0?[M+a,M+z]:[M-z,M-a],bx=(e,a,z,...r)=>{const q=X(e,a,z);B.box(F,q[0],q[1],...r)},S=(e,v)=>M+e*v,Y0=20.6,Y1=BY;
  const wings=[18.9,15.2].map(v=>v+OFF),tw=25.15+OFF;                // centres of the wing bays and of the end tower's stone centrepiece
  for(const e of[-1,1]){
    // ---- brick, with the stone parts left out
    bk();const a0=V3,tz=2.15;baked(()=>{const H=[[tw-tz,tw+tz,Y0,Y1],...wings.map(c=>[c-1.15,c+1.15,Y0,35.2])],q=H.map(h=>[...X(e,h[0],h[1]),h[2],h[3]]),u=X(e,a0,20.6+OFF),t=X(e,20.6+OFF,VE);wall(F,u[0],u[1],Y0,35.2,0,q);wall(F,t[0],t[1],Y0,Y1,0,q)});
    st();{const s=S(e,20.6+OFF);if(!low)for(const k of[-1,1])teeth(F,s+(k>0?.0:0),k,35.9,Y1,.05,.5,.5);const z=e>0?F.L:0;for(const h of[29.35,36.6,39.95])for(const[p,q]of[[20.6,22.75],[27.05,EX]]){const u=X(e,p+OFF,q+OFF);B.box(F,u[0],u[1],h,h+.24,0,.04,'ftb')}}
    // ---- wing bays: two columns of four windows, then two giant arches with the loggia behind them
    for(const c of wings)strip(F,S(e,c),1.15,.74,FL.slice(0,4),Y0,35.2,.06,{skip:[1]});
    {const[a,z]=X(e,V3,20.6+OFF),hw=1.36,top=41.95,cs=wings.map(c=>S(e,c)).sort((p,q)=>p-q);st();baked(()=>wall(F,a,z,35.8,Y1,0,cs.map(c=>[c-hw,c+hw,35.8,Y1])));
      for(const c of cs){st();arch(F,c,hw,35.8,top,35.8,Y1,0,1.15,{ring:.26});B.ao=.55;st(.95);const H=[[c-.72,c+.72,35.9,37.7],[c-.72,c+.72,39,41]];wall(F,c-hw,c+hw,35.8,top,-1.15,H);for(const h of H)win(F,c,.72,h[2],h[3],-1.15,{sill:0});bk();if(!low)for(const k of[-1,1])B.box(F,c+k*1.05-.2,c+k*1.05+.2,36.4,37.9,-1.15,-1.12,'f');B.ao=1;pl();if(!low){B.box(F,c-hw,c+hw,38.2,38.35,-1.15,-1.0,'ftb');balustrade(B,F,c-hw,c+hw,35.86,.75,-.3,-.06,{pier:9})}else B.box(F,c-hw,c+hw,35.86,36.6,-.3,-.06,'ft')}
      pl();for(const c of[cs[0]-1.75,(cs[0]+cs[1])/2,cs[1]+1.75]){B.box(F,c-.3,c+.3,35.86,36.5,0,.3,'flrt');B.box(F,c-.22,c+.22,36.5,40.1,0,.2,'flr');B.box(F,c-.32,c+.32,40.1,40.5,0,.34,'flrtb')}}
    // ---- tower centrepiece: two columns of windows and a slip of brick between
    {const c=S(e,tw),H=[];for(const k of[-1,1])for(const q of FL)H.push([c+k*1.08-.62,c+k*1.08+.62,q[0],q[1]]);st();baked(()=>wall(F,c-tz,c+tz,Y0,Y1,.08,H));for(const h of H)win(F,(h[0]+h[1])/2,.62,h[2],h[3],.08);st();for(const k of[-1,1])teeth(F,c+k*tz,k,Y0,39.4,.08,.38);bk();for(const q of FL)B.box(F,c-.11,c+.11,q[0]-.1,q[1]-.1,.08,.1,'f');
      if(!low){pl();for(const k of[-1,1])for(const[u,v]of[[24,24.7],[31,31.9],[38.3,38.9]])frame(F,c+k*1.08-.56,c+k*1.08+.56,u,v,.08);
        set(B,MAT.BRICK,[168,70,44]);for(const k of[-1,1])carve(F,c+k*3.05-.62,c+k*3.05+.62,40,41.3,.0)}
      stoneBal(F,c-2.5,c+2.5,35.45,1.15,0,[c-2.1,c,c+2.1]);
      // bowed iron balcony on a carved shell
      const R=1.9,n=low?5:9,y=28.15,p=[];for(let i=0;i<=n;i++){const t=-1+2*i/n,q=F.at(c+t*R,.08+.95*(1-t*t)**.5);p.push([q[0],q[1]])}const G=new Frame(p);G.R=null;const q0=F.at(c,0);pl();B.mould(G,0,G.L,[[-.25,y-.3],[0,y-.16],[.06,y-.04],[.06,y],[-.05,y]],{m0:0,m1:0});
      const Z=(t,k,h)=>{const q=F.at(c+t*R*k,.05+.95*k*Math.max(0,1-t*t)**.5);return[q[0],q[1],h]};for(let i=0;i<n;i++){const t=-1+2*i/n,u=-1+2*(i+1)/n,f=F.at(c,.06);face([[f[0],f[1],y],Z(t,1,y),Z(u,1,y)],false);const L=[[1,y-.24],[.6,y-.62],[.25,y-.85],[0,y-1.05]];for(let j=0;j<3;j++)face([Z(t,L[j+1][0],L[j+1][1]),Z(u,L[j+1][0],L[j+1][1]),Z(u,L[j][0],L[j][1]),Z(t,L[j][0],L[j][1])],false)}rail(G,0,G.L,y,-.05,1.15,{p:.62,every:3})}
    // ---- iron balcony of the wing
    {const[a,z]=X(e,13.2+OFF,20.7+OFF),y=28.15;pl();B.mould(F,a,z,[[0,y-.3],[.9,y-.26],[1.0,y-.12],[1.0,y],[0,y]],{m0:0,m1:0});for(let i=0;i<4;i++)bracket(F,a+.35+(z-a-.7)*i/3,.3,y-1.0,y-.28,0,.85);rail(F,a+.05,z-.05,y,.94,1.1,{every:2});if(!low)for(const[u,f]of[[a+.05,'l'],[z-.05,'r']]){ir();B.box(F,u-.02,u+.02,y+1.04,y+1.1,0,.94,'lrt');for(let k=0;k<5;k++)B.box(F,u-.012,u+.012,y,y+1.08,.1+k*.18,.125+k*.18,'flr')}}
    // ---- turret: three faces, chequered piers, one window in each
    for(const[c,hw,w,f]of[[V1-CL/2,CL/2,.62,0],[(V1+V2)/2,1.6,.74,1],[V2+CL/2,CL/2,.62,2]]){const s=S(e,c),H=FL.map(q=>[s-w,s+w,q[0],q[1]]);st();baked(()=>wall(F,s-hw,s+hw,Y0,Y1,0,H));for(const h of H)win(F,s,w,h[2],h[3],0,{sill:f!==1});
      bk();const p0=hw-.42,n=21,y=i=>Y0+i*(Y1-Y0)/n;for(let i=1;i<n;i+=2)if(Math.abs(y(i)-28.3)>.55&&Math.abs(y(i)-35.6)>.55)for(const k of[-1,1])B.box(F,s+k*p0-.25,s+k*p0+.25,y(i),y(i)+.98,0,.02,'f');
      if(!low){pl(.97);for(const[u,v]of[[24,24.7],[31,31.9],[38.2,38.9]])frame(F,s-w+.02,s+w-.02,u,v,0);for(const[u,v]of[[27.25,27.9],[34.55,35.1]])carve(F,s-w,s+w,u,v,0);for(const q of FL)B.box(F,s-w-.14,s+w+.14,q[1]+.03,q[1]+.19,0,.09,'flrtb')}
      if(f===1)for(const y of[28.15,35.45])stoneBal(F,s-1.45,s+1.45,y,.95,0,[s-1.15,s+1.15])}
    // rain pipes at the foot of the turret
    ir();for(const v of[TI-.02,V3+.3]){const s=S(e,v);B.box(F,s-.07,s+.07,Y0,BY-.3,.02,.17,low?'f':'flr')}
  }
  // ---- the middle: a stone storey, then two tiers of three giant arches
  {const c3=[-3.5,0,3.5],a=M-TI,z=M+TI;st();baked(()=>wall(F,a,z,Y0,28,0,c3.flatMap(c=>FL.slice(0,2).map(q=>[M+c-.74,M+c+.74,q[0],q[1]]))));for(const c of c3)for(const q of FL.slice(0,2))win(F,M+c,.74,q[0],q[1],0);bk();for(const c of c3)for(const k of[-1,1])for(const q of FL.slice(0,2))B.box(F,M+c+k*1.15-.16,M+c+k*1.15+.16,q[0]+.2,q[1]-.3,0,.02,'f');
    if(!low){pl();for(const c of[-5.2,-1.75,1.75,5.2]){B.box(F,M+c-.3,M+c+.3,Y0,27.2,0,.12,'flr');B.box(F,M+c-.38,M+c+.38,27.2,27.7,0,.24,'flrtb')}for(let i=0;i<24;i++)lump(B,F,M-5.3+i*.46,27.95-.1,.2,.12,.1,0)}
    for(const[y0,top,w0,w1]of[[28.7,34.8,FL[2],FL[3]],[35.86,41.95,FL[4],FL[5]]]){const y1=y0<30?35.2:Y1,hw=1.3;st();baked(()=>wall(F,a,z,y0,y1,0,c3.map(c=>[M+c-hw,M+c+hw,y0,y1])));
      for(const c of c3){const s=M+c;st();arch(F,s,hw,y0,top,y0,y1,0,1.15,{ring:.28});B.ao=.55;st(.95);const H=[[s-.7,s+.7,w0[0],w0[1]-.1],[s-.7,s+.7,w1[0]-.2,w1[1]-.1]];wall(F,s-hw,s+hw,y0,top,-1.15,H);for(const h of H)win(F,s,.7,h[2],h[3],-1.15,{sill:0});bk();if(!low)for(const k of[-1,1])B.box(F,s+k*1.0-.17,s+k*1.0+.17,w0[0]+.3,w0[1]-.1,-1.15,-1.12,'f');B.ao=1;pl();if(!low){B.box(F,s-hw,s+hw,w0[1]+.5,w0[1]+.65,-1.15,-1,'ftb');balustrade(B,F,s-hw,s+hw,y0,.75,-.3,-.06,{pier:9})}else B.box(F,s-hw,s+hw,y0,y0+.75,-.3,-.06,'ft')}
      pl();const sp=top-hw;for(const c of[-5.25,-1.75,1.75,5.25]){B.box(F,M+c-.34,M+c+.34,y0,y0+.7,0,.34,'flrt');for(const k of Math.abs(c)>5?[0]:[-.19,.19])B.box(F,M+c+k-.14,M+c+k+.14,y0+.7,sp-.45,0,.2,'flr');B.box(F,M+c-.36,M+c+.36,sp-.45,sp,0,.34,'flrtb');if(!low){lump(B,F,M+c,sp-.7,.26,.2,.2,.1);carve(F,M+c-.3,M+c+.3,sp+.1,y1-.15,0)}}}}
  // ---- strings right round, and the great balcony on its brackets
  strg(F,0,F.L,28.05);strg(F,0,F.L,35.22);
  pl();baked(()=>B.mould(F,0,F.L,[[0,BY-.62],[.16,BY-.55],[.2,BY-.36],[1.15,BY-.3],[1.2,BY-.2],[1.3,BY-.1],[1.3,BY],[0,BY]]));
  const br=[28.35,27.05,24.9,22.75,21.0,17.05,13.5].map(v=>v+OFF).concat([V2+.25,V2-.25,V1+.25,V1-.25,5.25,1.75]);for(const e of[-1,1])for(const v of br)bracket(F,S(e,v),.42,BY-1.9,BY-.36,0,1.0);
  rail(F,-1.15,F.L+1.15,BY,1.18,1.3,{p:1.02});
  return{F,M,S,X}
}
// ------------------------------------------------------------------ above the great balcony
function tops({F,M,S,X}){const yB=BY;
  for(const e of[-1,1]){const s=x=>e*x;
    // ---- end tower: two more storeys, cornice, pavilion roof
    const q=(a,b)=>X(e,a+OFF,b+OFF),tl=20.6,c=S(e,25.15+OFF),top=48.3,[t0,t1]=q(tl,EX),H=[];for(const k of[-1,1])for(const w of[[43,44.75],[46.35,48.15]])H.push([c+k*1.08-.62,c+k*1.08+.62,...w]);
    bk();baked(()=>wall(F,t0,t1,yB,top,0,[[c-2.1,c+2.1,yB,top]]));st();baked(()=>wall(F,c-2.1,c+2.1,yB,top,.1,H));for(const h of H)win(F,(h[0]+h[1])/2,.62,h[2],h[3],.1);
    pl();for(const k of[-2.1,0,2.1]){B.box(F,c+k-.2,c+k+.2,yB,47.9,.1,.28,'flr');B.box(F,c+k-.3,c+k+.3,47.85,48.25,.1,.4,'flrtb');if(!low){lump(B,F,c+k,47.75,.28,.24,.16,.24);bracket(F,c+k,.34,48.25,48.95,.1,.45)}}if(!low)for(const k of[-1,1])carve(F,c+k*1.08-.66,c+k*1.08+.66,45.2,45.85,.1);
    // the tower's other three sides, brick
    const A=box4(e>0?tl:-EX,e>0?EX:-tl,-9,WD),sides=[1,2,3];for(const i of sides){const a=A[i],b=A[(i+1)%4],G=new Frame([W(...a),W(...b)],1,1);G.R=null;bk();const outer=(i===1)===(e>0)&&i!==2;if(outer)continue;const Hh=[];baked(()=>wall(G,0,G.L,i===2?46:44,top,0,Hh));for(const h of Hh){win(G,(h[0]+h[1])/2,.55,h[2],h[3],0)}pl();B.mould(G,0,G.L,CORN(top))}
    pl();{const G=F.at(t0,0),K=new Frame([F.at(t0,0).slice(0,2),F.at(t1,0).slice(0,2)],1,1);K.R=null;baked(()=>B.mould(K,0,K.L,CORN(top)))}
    const g=grow(A,.3),ce=[e*24.7,-5.3],y0=top+1.0,y1=58.6,sq=(k,j=k)=>box4(ce[0]-k,ce[0]+k,ce[1]-j,ce[1]+j);set(B,MAT.SLATE,SLT);loft(g,y0,sq(.95,.9),y1);set(B,MAT.LEAD,LEA);
    if(low)loft(sq(.95,.9),y1,sq(.2),61);else{loft(sq(1.12,1.05),y1,sq(1.05,1),y1+.22);loft(sq(1.05,1),y1+.22,sq(.72),y1+.9);loft(sq(.85),y1+.9,sq(.8),y1+1.1);loft(sq(.8),y1+1.1,sq(.42),y1+1.8);loft(sq(.55),y1+1.8,sq(.5),y1+1.95);loft(sq(.5),y1+1.95,sq(.14),y1+2.7)}
    {const p=W(...ce);B.lathe(p[0],p[1],[[.12,61],[.3,61.3],[.16,61.6],[.34,61.9],[.1,62.2],[.06,62.6],[.03,63.6],[0,63.7]],low?6:9)}
    // stone dormer with scrolls
    dormer(F,c,1.0,.6,y0-.1,y0+.45,y0+2.8,y0+3.35,-.3,4,{rise:1.0});if(!low){pl();for(const k of[-1,1]){const x=c+k*1.62;for(let j=0;j<7;j++){const P=(t,r)=>[x+k*(Math.cos(t)*r),y0+.55+Math.sin(t)*r,-.35],t=-1.2+j*.75,u=t+.75,r=.5*(1-j*.09),v=.5*(1-(j+1)*.09);B.q(F,P(t,r),P(u,v),P(u,v-.16),P(t,r-.16),[0,0,1])}B.q(F,[x-k*.45,y0,-.4],[x+k*.5,y0,-.4],[x+k*.4,y0+.9,-.4],[x-k*.45,y0+1.5,-.4],[0,0,1])}}
    stack(...(e>0?[27.25,28.55]:[-28.55,-27.25]),-6.5,-4.4,48,58.9);stack(...(e>0?[20.3,21.5]:[-21.5,-20.3]),-9.4,-5.6,46,57.6);stack(...(e>0?[13.4,14.6]:[-14.6,-13.4]),-7.2,-4.6,48,56.4);
    // ---- wing: low storey, slate slope, stone dormers and small ones above
    {const[a,z]=X(e,V3-.8,tl+OFF),cs=[18.9,15.2].map(v=>S(e,v+OFF));st(.95);baked(()=>wall(F,a,z,yB,44.7,-.25,cs.map(c=>[c-1.1,c+1.1,yB,44.6])));for(const c of cs)glass(B,F,c-1.1,c+1.1,yB,44.6,-.4,3,7,FRM);pl();baked(()=>B.mould(F,a,z,[[-.25,44.6],[0,44.8],[.12,44.95],[.12,45.1],[-.3,45.15]],{m0:0,m1:0}));
      set(B,MAT.SLATE,SLT);baked(()=>{B.mould(F,a,z,[[-.3,45.15],[-2.3,50.2]],{m0:0,m1:0});set(B,MAT.LEAD,LEA);B.mould(F,a,z,[[-2.3,50.2],[-2.2,50.35],[-2.4,50.45],[-6,50.6]],{m0:0,m1:0})});
      for(const c of cs)dormer(F,c,1.0,.56,45.15,46.0,47.5,48.1,-.4,1.7);
      for(const c of cs){const x=c+e*-1.35;set(B,MAT.LEAD,LEA);B.box(F,x-.62,x+.62,48.0,49.9,-2.8,-1.5,'flr');B.box(F,x-.78,x+.78,49.9,50.05,-2.9,-1.38,'flrtb');glass(B,F,x-.48,x+.48,48.4,49.75,-1.47,0,9,[196,198,190])}
      set(B,MAT.PLAIN,[70,78,84]);const k=e>0?box4(10.5,tl+1.5,-15.5,-6.4):box4(-tl-1.5,-10.5,-15.5,-6.4);baked(()=>loft(k,49,k,55.6));lid(k,55.6)}
    // ---- turret: another storey, corbelled gallery, belfry, slate spire
    {const fs=[[V1-CL/2,CL/2,.62,0],[(V1+V2)/2,1.6,.74,1],[V2+CL/2,CL/2,.62,2]];for(const[v,hw,w,f]of fs){const s=S(e,v),H=[[s-w,s+w,42.9,44.7],[s-w,s+w,46.1,47.95]];st();baked(()=>wall(F,s-hw,s+hw,yB,49,0,H));for(const h of H)win(F,s,w,h[2],h[3],0);bk();for(const y of[43.1,44.9,46.5,47.9])for(const k of[-1,1])B.box(F,s+k*(hw-.42)-.25,s+k*(hw-.42)+.25,y,y+.9,0,.02,'f');if(!low){pl();carve(F,s-w,s+w,45.1,45.75,0)}}
      const ce=[e*9.3,-2.6],oct=r=>{const a=r*.4142;return[[-a,r],[a,r],[r,a],[r,-a],[a,-r],[-a,-r],[-r,-a],[-r,a]].map(p=>[ce[0]+p[0],ce[1]+p[1]])},mk=(r,i)=>{const o=oct(r),G=new Frame([W(...o[i]),W(...o[(i+1)%8])],.4142,.4142);G.R=null;return G},faces=[7,0,1];
      for(let i=0;i<8;i++){const fr=faces.includes(i);if(!fr){const G=mk(3.4,i);bk();baked(()=>B.panel(G,0,G.L,i===2||i===6?44:46,47.7,0))}
        // the gallery on its brackets
        const K=mk(4.3,i);pl();baked(()=>B.mould(K,0,K.L,[[-.9,46.95],[-.75,47.3],[-.55,47.5],[-.1,47.7],[0,47.8],[0,48.2],[-1.6,48.25]]));if(fr||!low)for(const k of[-1.2,1.2])bracket(K,K.L/2+k,.34,46.3,47.6,-.95,.75);
        if(!low&&(fr||i===2||i===6))balustrade(B,K,0,K.L,48.22,1.1,-.34,-.1,{pier:K.L/2});else B.box(K,0,K.L,48.22,49.3,-.32,-.1,'ft');
        // belfry with pairs of arches, brick banded with stone
        const C=mk(3.0,i),m=C.L/2,ho=fr?[[m-.92,m+.92,49.7,51.9]]:[];bk();baked(()=>wall(C,0,C.L,48.2,52.7,0,ho));pl();if(fr||!low)for(const y of[49.55,50.55,51.55])for(const[p,q]of fr?[[0,m-.92],[m+.92,C.L]]:[[0,C.L]])B.box(C,p,q,y,y+.34,0,.03,'ftb');B.box(C,0,C.L,52.0,52.7,0,.05,'fb');
        if(fr){st();for(const k of[-.46,.46]){arch(C,m+k,.38,49.7,51.75,49.7,51.9,.05,.3,{ring:.1,key:0,x:.05});glass(B,C,m+k-.38,m+k+.38,49.7,51.75,-.2,3,11,FRM,{arch:.38})}st();for(const[p,q]of[[m-.92,m-.84],[m-.08,m+.08],[m+.84,m+.92]])B.box(C,p,q,49.7,51.9,0,.05,'flr')}
        pl();baked(()=>B.mould(C,0,C.L,[[.05,52.5],[.1,52.6],[.18,52.75],[.32,52.9],[.34,53.05],[0,53.15]]))}
      set(B,MAT.SLATE,SLT);loft(oct(3.3),53.05,oct(1.12),58.4);set(B,MAT.LEAD,LEA);if(low)loft(oct(1.12),58.4,oct(.15),61);else{loft(oct(1.3),58.4,oct(1.25),58.62);loft(oct(1.25),58.62,oct(.72),59.6);loft(oct(.84),59.6,oct(.8),59.76);loft(oct(.8),59.76,oct(.32),60.7);loft(oct(.32),60.7,oct(.15),61.1)}{const p=W(...ce);B.lathe(p[0],p[1],[[.15,61],[.24,61.15],[.1,61.3],[.12,61.45],[.28,61.62],[.3,61.85],[.18,62.08],[0,62.18]],low?6:10)}}
  }
  // ---- the middle: brick wings, a stone storey with pilasters, balustrade, the gable of 1889, pyramid roof, chimneys, lantern
  {const a=M-TI,z=M+TI,w5=[-3.5,-1.75,0,1.75,3.5],top=47.3;bk();baked(()=>wall(F,a,z,yB,top,0,[[M-4.6,M+4.6,yB,top]]));const H=w5.flatMap(c=>[[M+c-.58,M+c+.58,42.9,44.6],[M+c-.58,M+c+.58,45.6,47.05]]);st();baked(()=>wall(F,M-4.6,M+4.6,yB,top,.1,H));for(const h of H)win(F,(h[0]+h[1])/2,.58,h[2],h[3],.1,{sill:0});
    pl();for(const c of[-4.38,-2.62,-.88,.88,2.62,4.38]){B.box(F,M+c-.19,M+c+.19,45.2,46.85,.1,.28,'flr');B.box(F,M+c-.27,M+c+.27,46.85,47.25,.1,.38,'flrtb');if(!low)lump(B,F,M+c,46.8,.26,.2,.14,.24)}if(!low)for(const c of w5)pediment(B,F,M+c-.7,M+c+.7,44.72,.16,.1,true,.34);
    baked(()=>B.mould(F,a,z,[[0,47.2],[.28,47.28],[.28,47.6],[.4,47.72],[.66,47.9],[.7,48.1],[0,48.15]],{m0:0,m1:0}));if(!low){balustrade(B,F,a+.3,M-3.1,48.12,.8,.1,.36,{pier:9});balustrade(B,F,M+3.1,z-.3,48.12,.8,.1,.36,{pier:9});balustrade(B,F,M-.7,M+.7,48.12,.8,.1,.36,{pier:9})}else B.box(F,a+.3,z-.3,48.12,48.9,.1,.36,'ft');
    // gable
    const d=-.8;st();const sh=54.9,hw=2.95;baked(()=>wall(F,M-hw,M+hw,48,sh,d,[[M-.72,M+.72,50.2,53.6],[M-2.3,M-1.35,49.6,51.7],[M+1.35,M+2.3,49.6,51.7]]));arch(F,M,.72,50.2,53.5,50.2,53.6,d,.3,{ring:.22});glass(B,F,M-.72,M+.72,50.2,53.5,d-.28,1,5,[226,224,214],{arch:.72});for(const k of[-1,1]){const x=M+k*1.825;win(F,x,.475,49.6,51.7,d,{sill:0})}
    {const G=F.rev??=new Frame([F.at(M+hw,d-.8).slice(0,2),F.at(M-hw,d-.8).slice(0,2)]);G.R=null;B.panel(G,0,G.L,48.5,sh,0);B.box(F,M-hw,M+hw,48,sh,d-.8,d,'lrt')}
    pl();for(const k of[-2.65,-1.05,1.05,2.65]){B.box(F,M+k-.2,M+k+.2,49.9,54.2,d,d+.14,'flr');B.box(F,M+k-.28,M+k+.28,54.0,54.4,d,d+.24,'flrtb')}B.mould(F,M-hw,M+hw,[[d,54.4],[d+.3,54.55],[d+.36,54.9],[d,54.95]],{m0:0,m1:0});if(!low)for(const k of[-1,1]){lump(B,F,M+k*1.85,52.9,.34,.5,.2,d);B.box(F,M+k*2.7-.14,M+k*2.7+.14,54.9,55.7,d-.4,d-.1,'flrt')}
    // segmental head with the date
    {const R=2.15,h0=54.9,c0=h0-.9,n=low?6:12,t0=Math.asin(.9/R),P=(t,r,q)=>[M+Math.cos(t)*r,c0+Math.sin(t)*r,q];for(let i=0;i<n;i++){const t=t0+(Math.PI-2*t0)*i/n,u=t0+(Math.PI-2*t0)*(i+1)/n,m=(t+u)/2;st(.96);B.q(F,[P(t,R,0)[0],h0,d],[P(u,R,0)[0],h0,d],P(u,R,d),P(t,R,d),[0,0,1]);pl();B.q(F,P(t,R-.24,d+.22),P(u,R-.24,d+.22),P(u,R,d+.22),P(t,R,d+.22),[0,0,1]);B.q(F,P(t,R,d+.22),P(u,R,d+.22),P(u,R,d-.8),P(t,R,d-.8),[Math.cos(m),Math.sin(m),0],'t');if(!low)B.q(F,P(t,R-.24,d+.22),P(u,R-.24,d+.22),P(u,R-.24,d),P(t,R-.24,d),[-Math.cos(m),-Math.sin(m),0],'t',[.5,.5,.5,.5]);const g=F.at(M,d-.8);B.q(F,[P(t,R,0)[0],h0,d-.8],[P(u,R,0)[0],h0,d-.8],P(u,R,d-.8),P(t,R,d-.8),[0,0,-1])}if(!low)sign(B,F,M-.95,M+.95,55.05,55.75,d+.05,ctx.txt('1889','serif'),[120,112,98])}
    // round-headed stone dormers beside the gable
    for(const k of[-1,1]){const s=M+k*4.05,R=.95;pl();const n=low?5:9;for(let i=0;i<n;i++){const t=Math.PI*i/n,u=Math.PI*(i+1)/n,P=(t,r,q)=>[s+Math.cos(t)*r,49.6+Math.sin(t)*r,q],m=(t+u)/2;B.q(F,P(t,R-.3,-.3),P(u,R-.3,-.3),P(u,R,-.3),P(t,R,-.3),[0,0,1]);B.q(F,P(t,R,-.3),P(u,R,-.3),P(u,R,-2),P(t,R,-2),[Math.cos(m),Math.sin(m),0],'t')}B.box(F,s-R,s+R,48.1,49.6,-2,-.3,'flr');glass(B,F,s-.65,s+.65,49.6,50.25,-.36,0,3,[230,228,220],{arch:.6})}
    const A=box4(-5.9,5.9,-16,-1.7),l=box4(-1.25,1.25,-11.85,-9.35);set(B,MAT.SLATE,SLT);loft(A,48.1,l,65.6);
    for(const k of[-1,1])stack(...(k>0?[5.1,6.6]:[-6.6,-5.1]),-9.4,-7.3,48,62.5,0);
    // lantern: an open timber cage with a pediment on each side under a copper dome
    const y=65.5,q=box4(-1.2,1.2,-11.8,-9.4),TM=[58,60,60];set(B,MAT.PLAIN,TM);const g1=grow(q,.12);loft(g1,y-.6,g1,y+.6);lid(g1,y+.6);for(let i=0;i<4;i++){const G=new Frame([W(...q[i]),W(...q[(i+1)%4])],1,1);G.R=null;const m=G.L/2;set(B,MAT.PLAIN,TM);wall(G,0,G.L,y+.6,y+3.1,0,[[m-.9,m-.1,y+.6,y+2.4],[m+.1,m+.9,y+.6,y+2.4]]);for(const k of[-.5,.5])arch(G,m+k,.4,y+.6,y+2.3,y+.6,y+2.4,0,.22,{ring:0});
      // the same wall seen from inside through the other arches
      const I=new Frame([G.at(G.L-.22,-.22).slice(0,2),G.at(.22,-.22).slice(0,2)]);I.R=null;set(B,MAT.PLAIN,[40,42,42]);wall(I,0,I.L,y+.6,y+3.1,0,[[I.L/2-.9,I.L/2-.1,y+.6,y+2.3],[I.L/2+.1,I.L/2+.9,y+.6,y+2.3]]);set(B,MAT.PLAIN,TM);
      B.mould(G,0,G.L,[[0,y+2.95],[.18,y+3.05],[.26,y+3.25],[0,y+3.3]]);const f=[G.at(-.2,.26),G.at(G.L+.2,.26),G.at(m,.26),G.at(m,-1)].map(p=>p.slice(0,2));face([[...f[0],y+3.25],[...f[1],y+3.25],[...f[2],y+4.05]],false);face([[...f[1],y+3.25],[...f[3],y+4.05],[...f[2],y+4.05]],false);face([[...f[2],y+4.05],[...f[3],y+4.05],[...f[0],y+3.25]],false)}
    {const p=W(0,-10.6);set(B,MAT.PLAIN,[40,42,42]);B.box(new Frame([W(-1.2,-10.6),W(1.2,-10.6)]),0,2.4,y+3.05,y+3.1,-1.2,1.2,'b');set(B,MAT.PLAIN,COP);B.lathe(p[0],p[1],[[1.46,y+3.3],[1.46,y+3.55],[1.3,y+4.3],[1.12,y+5.0],[.8,y+5.6],[.4,y+6.0],[.2,y+6.2],[.16,y+6.45],[.3,y+6.7],[.34,y+7.0],[.38,y+7.3],[.2,y+7.38],[0,y+7.4]],low?8:16)}}
}
// ------------------------------------------------------------------ the two flanks of the front block, as far as the lower building behind
const BD=-17.2; // back of the front block
function flank(e){
  const L=-BD+WD,F=lit(new Frame(e<0?[W(-EX,BD),W(-EX,WD)]:[W(EX,WD),W(EX,BD)],e<0?0:1,e<0?1:0),9.6,50,.8),X=(a,z)=>e>0?[a,z]:[L-z,L-a],S=t=>e>0?t:L-t,top=48.3; // t counts back from the front
  const a=4.7,z=13.4,cs=[6.15,8.95,11.7],w=.66,fl=[...FL,[43,44.75],[46.35,48.0]],H=cs.flatMap(c=>fl.map(q=>[S(c)-w,S(c)+w,q[0],q[1]])),[u,v]=X(a,z);
  bk();baked(()=>wall(F,0,L,9.6,top,0,[[u,v,20.6,top]]));st();baked(()=>wall(F,u,v,20.6,top,.06,H));for(const h of H)win(F,(h[0]+h[1])/2,w,h[2],h[3],.06);st();for(const k of[-1,1])teeth(F,k<0?u:v,k,20.6,BY-2.6,.06);
  if(!low){bk();for(const q of FL)for(const c of[7.55,10.3])B.box(F,S(c)-.14,S(c)+.14,q[0]-.1,q[1]-.1,.06,.08,'f');pl();for(const c of cs)for(const[p,q]of[[24,24.7],[31,31.9],[38.3,38.9]])frame(F,S(c)-.58,S(c)+.58,p,q,.06);for(const c of cs)carve(F,S(c)-.66,S(c)+.66,45.2,45.85,.06)}
  const m=e<0?{m0:0,m1:1}:{m0:1,m1:0};strg(F,0,L,28.05,m);strg(F,0,L,35.22,m);pl();for(const h of[29.35,36.6,39.95,42.1]){const[p,q]=X(0,a);B.box(F,p,q,h,h+.24,0,.04,'ftb');const[p1,q1]=X(z,L);B.box(F,p1,q1,h,h+.24,0,.04,'ftb')}
  for(const t of[4.9,7.5,10.3,13.2]){B.box(F,S(t)-.2,S(t)+.2,yb,47.85,.06,.2,'flr');B.box(F,S(t)-.28,S(t)+.28,47.8,48.25,.06,.32,'flrtb')}
  baked(()=>{const[p,q]=X(0,L-3);B.mould(F,p,q,CORN(top),m)});
  // the great balcony turns the corner and goes on past the windows
  pl();const[g0,g1]=X(-1.3,1.3);B.mould(F,e<0?g0+1.3:0,e<0?L:g1,[[0,BY-.62],[.16,BY-.55],[.2,BY-.36],[1.15,BY-.3],[1.2,BY-.2],[1.3,BY-.1],[1.3,BY],[0,BY]],e<0?{m0:0,m1:1}:{m0:1,m1:0});bracket(F,S(.5),.42,BY-2,BY-.36,0,1.12);rail(F,e<0?L-1.3:-1.18,e<0?L+1.18:1.3,BY,1.18,1.3);
  const[b0,b1]=X(4.2,14.1);pl();B.mould(F,b0,b1,[[0,BY-.5],[.9,BY-.3],[1.0,BY-.12],[1.0,BY],[0,BY]],{m0:0,m1:0});for(const t of[4.6,7.5,10.3,13.7])bracket(F,S(t),.4,BY-2,BY-.36,0,.85);rail(F,b0,b1,BY,.92,1.25);for(const[y,x]of[[35.45,1.1]]){const[c0,c1]=X(4.2,14.1);stoneBal(F,c0,c1,y,x,0,[c0+.4,(c0*2+c1)/3,(c0+2*c1)/3,c1-.4])}
  ir();B.box(F,S(z+2.3)-.07,S(z+2.3)+.07,10,48,.02,.18,low?'f':'flr');
  // slate slope with three dormers, and the second chimney
  const [r0,r1]=X(7.7,L-3),y0=top+1;set(B,MAT.SLATE,SLT);B.mould(F,...X(7.7,L-2.8),[[-.25,y0-.05],[-2.6,54.6]],{m0:0,m1:0});set(B,MAT.LEAD,LEA);B.mould(F,...X(7.7,L-2.8),[[-2.6,54.6],[-2.5,54.8],[-6,55]],{m0:0,m1:0});for(const c of[6.9,9.65,12.1])dormer(F,S(c),.82,.48,y0-.1,y0+.3,y0+2.1,y0+2.55,-.3,2.2,{rise:.8});
  stack(...(e>0?[EX-2.6,EX]:[-EX,-EX+2.6]),BD,BD+3.2,46,59,0);pl();for(const h of[49.0,53.2]){const[p,q]=X(L-3.2,L);B.box(F,p,q,h,h+.5,0,.06,'flrtb')}
  if(e<0)escape(F,S)}
const yb=BY;
// black iron fire escape down the west side
function escape(F,S){set(B,MAT.PLAIN,BLK);const lv=[17.6,21.2,24.7,28.3,31.9,35.5,39.1,42.6,46.1,49.5],P=(a,z)=>[S(z),S(a)];
  for(const t of[4.2,8.4,12.6])B.box(F,S(t)-.07,S(t)+.07,9.6,50.6,1.45,1.59,'flr');
  lv.forEach((y,i)=>{set(B,MAT.PLAIN,BLK);const[a,z]=P(.5,12.8);B.box(F,a,z,y-.12,y,.3,1.6,'flrtb');for(const t of[4.2,8.4,12.6])if(!low)B.q(F,[S(t),y-.15,1.5],[S(t)+.06,y-.15,1.5],[S(t)+.06,y-1.2,.1],[S(t),y-1.2,.1],[0,-.6,.8],'t');
    set(B,MAT.PLAIN,BLK,10);for(const[p,q,d]of[[a,z,1.57]])for(const e of[1,-1]){const V=[[p,y],[q,y],[q,y+1.1],[p,y+1.1]].map(([s,h])=>B.fv(F,s,h,d,0,0,e,s,h-y,1));e>0?(B.tri(V[0],V[1],V[2]),B.tri(V[0],V[2],V[3])):(B.tri(V[0],V[2],V[1]),B.tri(V[0],V[3],V[2]))}set(B,MAT.PLAIN,BLK);B.box(F,a,z,y+1.06,y+1.12,1.54,1.6,'ftb');
    if(i){const y0=lv[i-1],f=i%2,t0=f?2.2:6.6,t1=f?6.6:2.2,n=low?1:12;for(const d of[.6,1.4]){const A=[S(t0),y0],Z=[S(t1),y];B.q(F,[A[0],A[1],d],[Z[0],Z[1],d],[Z[0],Z[1]-.28,d],[A[0],A[1]-.28,d],[0,0,1]);B.q(F,[A[0],A[1],d-.02],[Z[0],Z[1],d-.02],[Z[0],Z[1]-.28,d-.02],[A[0],A[1]-.28,d-.02],[0,0,-1]);B.q(F,[A[0],A[1]+.95,d],[Z[0],Z[1]+.95,d],[Z[0],Z[1]+.89,d],[A[0],A[1]+.89,d],[0,0,1])}for(let k=0;k<n;k++){const u=(k+.5)/n,s=S(t0+(t1-t0)*u),h=y0+(y-y0)*u;B.box(F,s-.13,s+.13,h-.04,h,.6,1.4,'ftb')}}})}
// ------------------------------------------------------------------ the ground storey, the two porches and the forecourt
const G0=10.1;
const leafy=(k=1)=>set(B,MAT.GRASS,[58*k,82*k,40*k]);
// lamp standard of wrought iron on a black pedestal with gilt crests
function lamp(x,y,h,k=1){const p=(r,z)=>B.lathe(x,y,z,r);set(B,MAT.PLAIN,BLK);const Q=(a,y0,y1)=>{const e=[[-a,-a],[a,-a],[a,a],[-a,a]];for(let i=0;i<4;i++){const p=e[i],q=e[(i+1)%4],F=new Frame([[x+p[0]*T[0]-p[1]*T[1],y+p[0]*T[1]+p[1]*T[0]],[x+q[0]*T[0]-q[1]*T[1],y+q[0]*T[1]+q[1]*T[0]]]);F.R=null;B.panel(F,0,a*2,y0,y1,0);if(y1-y0<.3)B.q(F,[0,y1,0],[a*2,y1,0],[a*2,y1,-a*2],[0,y1,-a*2],[0,1,0],'t')
    if(!low&&y1-y0>1){set(B,MAT.PLAIN,GOLD,12);lump(B,F,a,y0+(y1-y0)*.72,.16,.2,.08,0);lump(B,F,a,y0+(y1-y0)*.35,.2,.1,.06,0);set(B,MAT.PLAIN,BLK)}}};
  Q(.5,h,h+.15);Q(.38,h+.15,h+2.0);Q(.5,h+2.0,h+2.18);if(k){p(8,[[.3,h+2.18],[.16,h+2.5],[.07,h+2.7],[.06,h+3.9],[.14,h+4.0],[.05,h+4.1]]);
  // the lantern: an oval cage round a glass
  if(!low)for(let i=0;i<8;i++){const t=i*Math.PI/4,c=Math.cos(t),s=Math.sin(t),n=7;let o=null;for(let j=0;j<=n;j++){const u=j/n*Math.PI,r=.36*Math.sin(u),z=h+4.05+.62*(1-Math.cos(u)),q=[x+c*r,y+s*r,z],w=.018,nx=-s*w,ny=c*w;if(o)for(const e of[1,-1]){const P=[[o[0]-nx*e,o[1]-ny*e,o[2]],[o[0]+nx*e,o[1]+ny*e,o[2]],[q[0]+nx*e,q[1]+ny*e,q[2]],[q[0]-nx*e,q[1]-ny*e,q[2]]];face(P,false)}o=q}}
  B.lathe(x,y,[[.05,h+5.25],[.09,h+5.35],[0,h+5.55]],6);set(B,MAT.PLAIN,[255,222,160],6);B.emis=150;B.lathe(x,y,[[0,h+4.35],[.15,h+4.5],[.2,h+4.8],[.1,h+5.02],[0,h+5.05]],8);B.emis=0;ctx.glow.push([x,y,h+4.7,.8])}}
// Ionic column with its lower third left plain
const COL=[12.3,18.8,.43];
function shaft(F,s,d){pl();ionic(B,F,s,d,COL[2],COL[0],COL[1],{cap:.62});if(!low){st(.8);const q=F.at(s,d);for(let i=0;i<16;i++){const t=(i+.5)*Math.PI/8,c=Math.cos(t),n=Math.sin(t);if(c*q[4]+n*q[5]<-.35)continue;const r0=COL[2]*.975,r1=COL[2]*.86,w=.022,a=[q[0]+c*r0,q[1]+n*r0],b=[q[0]+c*r1,q[1]+n*r1];face([[a[0]+n*w+c*.008,a[1]-c*w+n*.008,14.4],[a[0]-n*w+c*.008,a[1]+c*w+n*.008,14.4],[b[0]-n*w+c*.008,b[1]+c*w+n*.008,18.0],[b[0]+n*w+c*.008,b[1]-c*w+n*.008,18.0]],false)}}}
const ENT=(d,y,t)=>[[d-.02,y],[d+.04,y+.02],[d+.04,y+.28],[d+.1,y+.3],[d+.1,y+.46],[d,y+.5],[d,y+t-.55],[d+.14,y+t-.5],[d+.18,y+t-.32],[d+.5,y+t-.26],[d+.56,y+t-.1],[d+.6,y+t],[d-.6,y+t+.02]];
function ground(){
  const mk=(a,z,d,k0=0,k1=0)=>{const F=new Frame([W(a,d),W(z,d)],k0,k1);return F},F=lit(mk(-EX,22.0,GD),9.6,22.4,.5),u=s=>s+EX,bays=[-24.05,-16.55,-9.05,9.05,16.55],b0=2.72;
  // wall behind, entablature, balustrade
  st();baked(()=>{wall(F,0,F.L,9.6,18.75,-.45,[...bays.map(c=>[u(c-b0),u(c+b0),9.6,18.75]),[u(-6.2),u(6.2),9.6,18.75]]);for(const[a,z,m]of[[-EX,-6.2,{m0:1,m1:0}],[6.2,22,{m0:0,m1:0}]]){B.mould(F,u(a),u(z),ENT(0,18.75,1.6).map(q=>q),m);B.box(F,u(a),u(z),18.7,18.76,-.6,0,'b')}});
  const bal=(a,z)=>{pl();if(low){B.box(F,a,z,20.36,21.75,-.1,.2,'ftk'.replace('k',''));return}const n=Math.max(1,Math.round((z-a)/3.7)),w=(z-a)/n;for(let i=0;i<n;i++){B.box(F,a+i*w,a+i*w+.9,20.36,21.7,-.14,.24,'flrt');balustrade(B,F,a+i*w+.9,a+(i+1)*w,20.36,1.34,-.1,.2,{pier:9})}ir();B.box(F,a,z,22.0,22.05,.02,.07,'ft');for(let s=a+.3;s<z;s+=1.85)B.box(F,s-.02,s+.02,21.7,22.12,.02,.06,'flr')};
  bal(0,u(-6.3));bal(u(6.3),F.L);set(B,MAT.LEAD,[150,148,140]);baked(()=>B.q(F,[0,20.5,0],[F.L,20.5,0],[F.L,20.5,-1.9],[0,20.5,-1.9],[0,1,0],'t'));
  // wide pilasters between the bays
  for(const c of[-27.62,-20.3,-12.8,12.8,20.3]){const w=c<-27?1.95:1.75;st();baked(()=>B.box(F,u(c)-w/2,u(c)+w/2,9.9,18.2,-.45,.0,'flr'));pl();B.box(F,u(c)-w/2-.08,u(c)+w/2+.08,9.9,12.0,0,.1,'flrt');B.box(F,u(c)-w/2-.06,u(c)+w/2+.06,18.15,18.75,-.4,.08,'flrb');if(!low){for(const e of[-1,1])B.lathe(...F.at(u(c)+e*(w/2+.02),.06).slice(0,2),[[.17,18.28],[.17,18.6]],8);lump(B,F,u(c),18.45,w*.36,.1,.1,.08);frame(F,u(c)-w/2+.2,u(c)+w/2-.2,12.4,17.9,0,.06,.03)}}
  // canted bays: dark iron windows between square piers, kitchens' windows below
  for(const c of bays){const P=[[c-b0,-.45],[c-1.72,-.0],[c+1.72,-.0],[c+b0,-.45]].map(p=>W(p[0],p[1]+GD)),K=new Frame(P,0,0),a=K.S[1],z=K.S[2];K.R=null;
    st();baked(()=>wall(K,0,K.L,9.6,18.75,0,[[a+.45,z-.45,15,18.5],[.15,a-.15,15,18.5],[z+.15,K.L-.15,15,18.5],[a+1,z-1,11.0,13.0]]));
    for(const[p,q]of[[a+.45,z-.45],[.15,a-.15],[z+.15,K.L-.15]])glass(B,K,p,q,15,18.5,-.16,3,(c*31+p*17)&255,BLK);glass(B,K,a+1,z-1,11,13,-.16,1,9,[220,218,206]);
    pl();B.mould(K,0,K.L,[[0,14.3],[.12,14.36],[.16,14.6],[.2,14.66],[.2,14.86],[0,14.95]],{m0:0,m1:0});if(!low)B.mould(K,0,K.L,[[0,13.5],[.08,13.55],[.08,13.75],[0,13.8]],{m0:0,m1:0});
    for(const s of[a+.42,z-.42]){B.box(K,s-.32,s+.32,14.95,18.75,0,.14,'flr');B.box(K,s-.37,s+.37,18.45,18.75,0,.2,'flrb')}
    if(!low){st();for(let i=0;i<5;i++)for(const[p,q]of[[a+.02,a+.94],[z-.94,z-.02]])B.box(K,p,q,10.9+i*.5,11.36+i*.5,0,.06,'flrtb')}}
  // ---- the main porch
  {const X=lit(mk(-6.25,6.25,1.55,1,1),9.6,22.6,.5),m=6.25,q=s=>s+m;st();
    // wall behind the columns with the great arch and two narrow doors
    const bd=-1.15,H=[[q(-1.75),q(1.75),9.6,18.3],[q(-3.5-.56),q(-3.5+.56),10.1,16.9],[q(3.5-.56),q(3.5+.56),10.1,16.9]];baked(()=>{wall(X,0,X.L,9.6,18.75,bd,H);B.mould(X,0,X.L,ENT(0,18.75,2.05),{m0:1,m1:1});B.box(X,0,X.L,18.7,18.76,bd,0,'b')});st(.96);arch(X,q(0),1.75,9.6,18.2,9.6,18.3,bd,3.6,{ring:.34});for(const c of[-3.5,3.5]){st();arch(X,q(c),.56,10.1,16.8,10.1,16.9,bd,.3,{ring:.16});glass(B,X,q(c)-.56,q(c)+.56,12.2,16.8,bd-.28,1,21,BLK,{arch:.56});st(.9);B.panel(X,q(c)-.56,q(c)+.56,9.9,12.2,bd-.2);pl();if(!low){const p=X.at(q(c),bd+.02);for(const[r0,r1,d,col]of[[.36,.58,.07,STN],[0,.36,.03,[40,40,42]]]){set(B,MAT.PLAIN,col);const n=14;for(let i=0;i<n;i++){const t=i/n*6.2832,w=(i+1)/n*6.2832,Q=(a,r)=>[q(c)+Math.cos(a)*r,18.0+Math.sin(a)*r*1.0,bd+d];B.q(X,Q(t,r0),Q(t,r1),Q(w,r1),Q(w,r0),[0,0,1])}}}}
    // returns of the porch
    for(const e of[0,1]){const a=e?W(m,1.55):W(-m,-.2),b=e?W(m,-.2):W(-m,1.55),R=new Frame([a,b],e?1:0,e?0:1);R.R=null;st();baked(()=>{B.panel(R,0,R.L,9.6,18.75,-.02)});baked(()=>B.mould(R,0,R.L,ENT(0,18.75,2.05),e?{m0:1,m1:0}:{m0:0,m1:1}));pl();B.box(R,0,R.L,20.8,22.35,-.3,0,'ft')}
    // columns on pedestals
    for(const c of[-5.72,-4.55,-2.4,2.4,4.55,5.72]){st();baked(()=>B.box(X,q(c)-.62,q(c)+.62,9.7,12.14,bd,.02,'flrt'));shaft(X,q(c),-.58);pl();B.box(X,q(c)-.45,q(c)+.45,18.75,19.2,-.1,.02,'flr')}
    if(!low){for(let i=0;i<14;i++){const s=(i+.5)*X.L/14;pl();B.box(X,s-.22,s+.22,20.2,20.5,0,.42,'flrb');B.lathe(...X.at(s,.3).slice(0,2),[[.16,20.1],[.16,20.3]],6);B.box(X,s-.25,s+.25,19.4,20.05,0,.03,'flrtb');lump(B,X,s,19.72,.16,.16,.07,.03)}balustrade(B,X,.3,X.L-.3,20.82,1.5,-.35,-.05,{pier:2.0})}else{pl();B.box(X,0,X.L,20.82,22.32,-.35,-.05,'ft')}
    set(B,MAT.LEAD,[150,148,140]);B.q(X,[0,20.82,-.3],[X.L,20.82,-.3],[X.L,20.82,-2.9],[0,20.82,-2.9],[0,1,0],'t');
    // steps up to the doors; glazed barrel and doors inside
    st(1.05);const n=8,t0=1.1,h=(12.2-G0)/n;baked(()=>{for(let i=0;i<n;i++)B.box(X,q(-1.72),q(1.72),9.6,G0+(i+1)*h,bd-1.2,t0-i*.32,'ft')});B.q(X,[q(-1.75),12.2,bd],[q(1.75),12.2,bd],[q(1.75),12.2,bd-3.6],[q(-1.75),12.2,bd-3.6],[0,1,0],'t');for(const e of[-1,1])B.box(X,q(e*1.95)-.2,q(e*1.95)+.2,9.6,11.2,-.1,1.15,'flrt');
    const bz=bd-3.5;set(B,MAT.PLAIN,[74,44,30]);B.panel(X,q(-1.75),q(1.75),12.2,18.3,bz);set(B,MAT.PLAIN,[74,44,30]);for(let i=0;i<4;i++)glass(B,X,q(-1.4+i*.7)+.05,q(-.7+i*.7)-.05,12.3,14.9,bz+.05,5,40+i,[88,52,34]);glass(B,X,q(-1.4),q(1.4),15.1,17.6,bz+.05,1,44,[150,110,60],{arch:1.4});
    ir();B.box(X,q(-1.75),q(1.75),15.05,15.2,bd-.3,bd+.35,'flrtb');for(let i=0;i<(low?0:11);i++){set(B,MAT.PLAIN,[214,196,160]);const s=q(-1.5+i*.3);B.box(X,s-.09,s+.09,14.8,15.05,bd+.3,bd+.33,'f')}ir();if(!low)for(const r of[1.72,1.3])for(let i=0;i<10;i++){const t=Math.PI*i/10,w=Math.PI*(i+1)/10,Q=(a,k,d)=>[q(0)+Math.cos(a)*k,15.2+Math.sin(a)*k,d];for(const d of[bd-.05,bd-1.2])B.q(X,Q(t,r,d),Q(t,r-.06,d),Q(w,r-.06,d),Q(w,r,d),[0,0,1])}
    set(B,MAT.PLAIN,[255,220,160],6);B.emis=130;for(const d of[bd-1,bd-2.6])B.box(X,q(-.25),q(.25),16.6,16.75,d-.25,d+.25,'flrb');B.emis=0;for(const d of[bd-.6,bd-2.4]){const p=X.at(q(0),d);ctx.glow.push([p[0],p[1],15.5,1.2])}
    // flags
    for(const[c,o]of[[-4.9,{}],[-2.1,{col:[150,40,30]}],[1.9,{col:[196,22,36]}],[4.9,{}]])pole(X,q(c),-.2,21.9,2.6,o,c<0?-.25:.25);
    for(const e of[-1,1]){const p=X.at(q(e*2.4),.62);if(!low){ir();B.box(X,q(e*2.4)-.03,q(e*2.4)+.03,14.2,15.3,-.1,.62,'lr');B.box(X,q(e*2.4)-.5,q(e*2.4)+.5,14.55,14.62,.1,.16,'ftb');cage(p[0],p[1],15.0);basket(p[0],p[1],13.3)}bay(...X.at(q(e*1.35),2.0).slice(0,2),G0)}
    ctx.colliders.push(['w',...W(-6.2,1.55),...W(-1.9,1.55)],['w',...W(1.9,1.55),...W(6.2,1.55)])}
  // ---- the east porch: open below, paired columns, a glazed iron barrel over the way in
  {const a=22.1,z=29.0,X=lit(mk(a,z,1.75,1,1),9.6,22.6,.5),L=X.L,bk0=-5.2;st();baked(()=>{B.mould(X,0,L,ENT(0,18.75,2.05),{m0:1,m1:1})});
    for(const e of[0,1]){const A=e?W(z,1.75):W(a,GD),C=e?W(z,-4):W(a,1.75),R=new Frame([A,C],e?1:0,e?0:1);R.R=null;st();baked(()=>B.mould(R,0,R.L,ENT(0,18.75,2.05),e?{m0:1,m1:0}:{m0:0,m1:1}));pl();B.box(R,0,R.L,20.8,22.35,-.3,0,'flrt');if(e)baked(()=>B.box(R,2.6,R.L,9.6,18.75,-.8,0,'flr'))}
    // the recess behind
    st(.92);const wl=(p,q,h)=>{const R=new Frame([W(...p),W(...q)]);R.R=null;baked(()=>wall(R,0,R.L,9.6,18.75,0,h||[]));return R};const Lw=wl([a+.3,GD],[a+.3,bk0]),Bw=wl([a+.3,bk0],[z-.5,bk0],[[2.1,4.3,9.8,15.6]]),Rw=wl([z-.5,bk0],[z-.5,GD]);arch(Bw,3.2,1.1,9.8,15.4,9.8,15.6,0,.5,{ring:.24});glass(B,Bw,2.1,4.3,9.9,15.4,-.45,5,3,[72,46,34],{arch:1.1});st(.85);B.q(X,[0,18.7,0],[L,18.7,0],[L,18.7,bk0-1.7],[0,18.7,bk0-1.7],[0,-1,0],'t',[.6,.6,.4,.4]);
    glass(B,Rw,1.5,3.1,12.6,16.4,.03,1,5,BLK);set(B,MAT.YORK,[176,168,150]);B.q(X,[0,G0+.02,.4],[L,G0+.02,.4],[L,G0+.02,bk0-1.7],[0,G0+.02,bk0-1.7],[0,1,0],'t');
    for(const[p,q]of[[0,2.15],[L-2.15,L]]){st();baked(()=>B.box(X,p,q,9.6,11.95,-1.5,.1,'flrtb'));B.box(X,p-.05,q+.05,11.95,12.15,-1.55,.15,'flrtb');set(B,MAT.PLAIN,[44,40,38]);B.box(X,p+.2,q-.2,10.9,11.7,.1,.13,'flrtb');if(!low)sign(B,X,p+.45,q-.45,11.02,11.22,.14,ctx.txt('BALLROOM','serif'),[200,180,140]);for(const c of[p+.52,q-.52])shaft(X,c,-.5)}
    for(const c of[.5,L-.5]){st();B.box(X,c-.45,c+.45,9.7,18.75,-2.6,-1.9,'flr')}
    const xs=low?7:14;if(!low){for(let i=0;i<8;i++){const s=(i+.5)*L/8;pl();B.box(X,s-.22,s+.22,20.2,20.5,0,.42,'flrb');B.box(X,s-.25,s+.25,19.4,20.05,0,.03,'flrtb');lump(B,X,s,19.72,.16,.16,.07,.03)}balustrade(B,X,.3,L-.3,20.82,1.5,-.35,-.05,{pier:2.2})}else{pl();B.box(X,0,L,20.82,22.32,-.35,-.05,'ft')}
    set(B,MAT.LEAD,[150,148,140]);B.q(X,[0,20.82,-.3],[L,20.82,-.3],[L,20.82,-4.5],[0,20.82,-4.5],[0,1,0],'t');
    // the barrel: hoops, a glass skin, a beaded gutter
    const m=L/2,r=1.55,y=14.4,d1=2.6,d0=-5.2,nh=low?4:9;ir();for(let i=0;i<=nh;i++){const d=d0+(d1-d0)*i/nh;for(let j=0;j<xs;j++){const t=Math.PI*j/xs,w=Math.PI*(j+1)/xs,Q=(a,k,dd)=>[m+Math.cos(a)*k,y+Math.sin(a)*k*.95,dd],h=(t+w)/2;B.q(X,Q(t,r,d-.04),Q(w,r,d-.04),Q(w,r,d+.04),Q(t,r,d+.04),[Math.cos(h),Math.sin(h),0],'t');if(!low){B.q(X,Q(t,r-.07,d+.04),Q(w,r-.07,d+.04),Q(w,r,d+.04),Q(t,r,d+.04),[0,0,1]);B.q(X,Q(t,r-.07,d-.04),Q(w,r-.07,d-.04),Q(w,r-.07,d+.04),Q(t,r-.07,d+.04),[-Math.cos(h),-Math.sin(h),0],'t')}}}
    for(const e of[-1,1]){B.box(X,m+e*r-.14,m+e*r+.14,y-.2,y,d0,d1+.1,'flrtb');if(!low){set(B,MAT.PLAIN,[206,186,146]);for(let i=0;i<20;i++){const d=d1-.1-i*.3;B.box(X,m+e*(r+.14)-.01,m+e*(r+.14)+.01,y-.34,y-.2,d-.1,d,'lr')}ir()}}B.box(X,m-r,m+r,y-.2,y,d1,d1+.12,'flrtbk'.replace('k',''));if(!low){set(B,MAT.PLAIN,[206,186,146]);for(let i=0;i<11;i++)B.box(X,m-r+.1+i*.3-.05,m-r+.1+i*.3+.1,y-.36,y-.2,d1+.1,d1+.13,'f');ir();for(let i=0;i<7;i++){const t=Math.PI*(i+1)/8;B.q(X,[m+Math.cos(t)*.3-.02,y+Math.sin(t)*.3,d1+.06],[m+Math.cos(t)*.3+.02,y+Math.sin(t)*.3,d1+.06],[m+Math.cos(t)*r*.97+.02,y+Math.sin(t)*r*.92,d1+.06],[m+Math.cos(t)*r*.97-.02,y+Math.sin(t)*r*.92,d1+.06],[0,0,1])}}
    for(const[c,o]of[[1.5,{col:[150,44,32]}],[L-.9,{}]])pole(X,c,-.2,21.9,2.6,o,.25);for(const c of[2.3,L-2.3]){const p=X.at(c,.75);if(!low){ir();B.box(X,c-.03,c+.03,14.1,14.2,.0,.75,'lrtb');cage(p[0],p[1],14.2);basket(p[0],p[1],12.6)}}ctx.glow.push([...W(25.5,-1.5),15.5,1.4],[...W(25.5,1),13,.9]);
    ctx.colliders.push(['w',...W(a,1.8),...W(a+2.15,1.8)],['w',...W(z-2.15,1.8),...W(z,1.8)],['w',...W(a+2.15,1.8),...W(a+2.15,.2)],['w',...W(z-2.15,1.8),...W(z-2.15,.2)])}
  // ---- hedge, kerb, railings and lamps before the basement area
  const fd=2.5,hb=[[-25.1,-22.95],[-21.5,-18.2],[-17.4,-14.75],[-13.1,-6.9],[6.9,13.1],[14.75,21.8]];
  {const K=mk(-EX,22,fd),q=s=>s+EX;K.R=null;pl(1.05);for(const[a,z]of hb){B.box(K,q(a)-.1,q(z)+.1,9.6,10.72,-1.15,.06,'flrt');hedge(K,q(a),q(z),10.72,12.55,-1.05,.0)}
    for(const c of[-22.2,-13.95,13.95]){const p=K.at(q(c),-.4);pl();B.box(K,q(c)-.62,q(c)+.62,9.6,11.15,-.95,.12,'flrt');lamp(p[0],p[1],11.15)}
    const g=(a,z)=>{set(B,MAT.PLAIN,BLK,10);const V=[[a,0],[z,0],[z,1.5],[a,1.5]];for(const e of[1,-1]){const I=V.map(([s,t])=>B.fv(K,q(s),G0+.05+t,-.1,0,0,e,s,t,1));e>0?(B.tri(I[0],I[1],I[2]),B.tri(I[0],I[2],I[3])):(B.tri(I[0],I[2],I[1]),B.tri(I[0],I[3],I[2]))}set(B,MAT.PLAIN,BLK);B.box(K,q(a),q(z),G0+1.45,G0+1.52,-.14,-.06,'ftb')};g(-22.95,-22.8);g(-18.2,-17.4);g(-28.9,-27.9);g(-14.75,-14.5);g(-13.4,-13.1);g(13.1,13.4);g(14.5,14.75);
    // the barrel awning over the steps down to the restaurant
    const c=q(-26.4),r=1.2,y=12.95,n=low?6:10;set(B,MAT.PLAIN,RED);for(let i=0;i<n;i++){const t=Math.PI*i/n,w=Math.PI*(i+1)/n,Q=(a,k,d)=>[c+Math.cos(a)*r*k,y+Math.sin(a)*.85*k,d],h=(t+w)/2;B.q(K,Q(t,1,-1.9),Q(w,1,-1.9),Q(w,1,.3),Q(t,1,.3),[Math.cos(h),Math.sin(h),0],'t');B.q(K,[c,y,.3],[c+.01,y,.3],Q(w,1,.3),Q(t,1,.3),[0,0,1]);B.q(K,Q(t,.97,-1.9),Q(w,.97,-1.9),Q(w,.97,.3),Q(t,.97,.3),[-Math.cos(h),-Math.sin(h),0],'t',[.4,.4,.5,.5])}B.box(K,c-r,c+r,y-.22,y,-1.9,.3,'flr');sign(B,K,c-.55,c+.55,y+.18,y+.5,.32,ctx.txt('Aubrey','serif'),[226,190,120]);set(B,MAT.PLAIN,BLK);for(const e of[-1,1])B.box(K,c+e*(r-.04)-.03,c+e*(r-.04)+.03,G0-.2,y,.18,.24,'flr');
    ctx.colliders.push(['w',...W(-25.3,fd),...W(-6.8,fd)],['w',...W(6.8,fd),...W(22,fd)],['w',...W(-EX,fd),...W(-27.7,fd)])}
}
const pole=(X,s,d,h,L,o,sk)=>{const p=X.at(s,d),n=[p[4],p[5]],t=[p[2],p[3]],e=[p[0]+n[0]*L*.86+t[0]*sk*L,p[1]+n[1]*L*.86+t[1]*sk*L,h+L*.48];set(B,MAT.PLAIN,[226,222,212]);const c=4;for(let i=0;i<c;i++){const a=i*Math.PI/2,b=a+Math.PI/2,r=.035,Q=(k,an)=>[p[0]+(e[0]-p[0])*k+t[0]*Math.cos(an)*r,p[1]+(e[1]-p[1])*k+t[1]*Math.cos(an)*r,h+(e[2]-h)*k+Math.sin(an)*r];face([Q(0,a),Q(1,a),Q(1,b),Q(0,b)],false);face([Q(0,b),Q(1,b),Q(1,a),Q(0,a)],false)}
  // cloth hanging from the pole's outer half
  const m=low?4:9,U=[e[0]-p[0],e[1]-p[1],e[2]-h],fl=[-n[0]*.2+t[0]*.14,-n[1]*.2+t[1]*.14,-2.0],A=.07,pt=(u,v)=>{const z=Math.sin(u*9+v*2.5)*A*(.3+v);return[p[0]+U[0]*(.36+.6*u)+fl[0]*v+t[0]*z*1.4+n[0]*.0,p[1]+U[1]*(.36+.6*u)+fl[1]*v+t[1]*z*1.4,h+U[2]*(.36+.6*u)+fl[2]*v+Math.abs(z)*.2]};
  const sheet=(u0,u1,v0,v1,col,k,sl)=>{set(B,MAT.PLAIN,col);for(let i=0;i<m;i++)for(let j=0;j<2;j++){const f=(a,b)=>{const u=u0+(u1-u0)*a,v=(sl?sl(a,b):v0+(v1-v0)*b);const q=pt(u,v);return[q[0]+t[0]*k,q[1]+t[1]*k,q[2]]},a=i/m,b=(i+1)/m,c=j/2,d=(j+1)/2;const P=[f(a,c),f(b,c),f(b,d),f(a,d)];face(P,false);const g=P.map(r=>[r[0]-2*t[0]*k,r[1]-2*t[1]*k,r[2]]);face([g[3],g[2],g[1],g[0]],false)}};
  if(o.col)sheet(0,1,0,1,o.col,.004);else{const N_=[24,38,100],Wt=[232,230,224],Rd=[186,24,38];sheet(0,1,0,1,N_,.003);const dg=(w,o,q)=>(a,b)=>Math.min(1,Math.max(0,(q?1-a:a)+(b-.5)*w+o));sheet(0,1,0,1,Wt,.007,dg(.24,0,0));sheet(0,1,0,1,Wt,.0075,dg(.24,0,1));sheet(0,1,0,1,Rd,.0095,dg(.08,0,0));sheet(0,1,0,1,Rd,.01,dg(.08,0,1));sheet(0,1,.34,.66,Wt,.013);sheet(.415,.585,0,1,Wt,.0135);sheet(0,1,.41,.59,Rd,.016);sheet(.45,.55,0,1,Rd,.0165)}};
const cage=(x,y,h)=>{ir();for(let i=0;i<6;i++){const t=i*Math.PI/3,c=Math.cos(t),s=Math.sin(t),n=6;let o=null;for(let j=0;j<=n;j++){const u=j/n*Math.PI,r=.32*Math.sin(u),q=[x+c*r,y+s*r,h+.55*(1-Math.cos(u))],w=.016;if(o)for(const e of[1,-1]){const a=-s*w*e,b=c*w*e;face([[o[0]-a,o[1]-b,o[2]],[o[0]+a,o[1]+b,o[2]],[q[0]+a,q[1]+b,q[2]],[q[0]-a,q[1]-b,q[2]]],false)}o=q}}set(B,MAT.PLAIN,[255,222,160],6);B.emis=150;B.lathe(x,y,[[0,h+.25],[.13,h+.4],[.17,h+.65],[0,h+.85]],7);B.emis=0;ctx.glow.push([x,y,h+.6,.5])};
const basket=(x,y,h)=>{leafy(1);B.lathe(x,y,[[0,h-.5],[.25,h-.25],[.42,h+.1],[.3,h+.42],[0,h+.55]],8);set(B,MAT.GRASS,[196,190,170]);B.lathe(x,y,[[.43,h+.12],[.36,h+.34],[.2,h+.5]],8)};
// bay tree in a black tub
const bay=(x,y,g)=>{set(B,MAT.PLAIN,BLK);B.lathe(x,y,[[.3,g],[.36,g+.55],[.3,g+.56],[0,g+.56]],8);set(B,MAT.BARK,[96,80,60]);B.lathe(x,y,[[.04,g+.5],[.035,g+1.15]],5);leafy(1);B.lathe(x,y,[[0,g+1.05],[.3,g+1.15],[.42,g+1.45],[.3,g+1.8],[0,g+1.92]],low?7:10);ctx.colliders.push([x,y,.4])};
// clipped hedge with an uneven leafy face and a row of flowers and spiky plants along its top
function hedge(F,a,z,y0,y1,d0,d1){const n=Math.max(2,Math.round((z-a)/(low?1.4:.45))),m=low?1:4,w=(z-a)/n,j=(i,k)=>low?0:(Math.sin(i*12.9+k*78.2)*43758.5453%1)*.1;for(let i=0;i<n;i++){for(let k=0;k<m;k++){const p=(u,v)=>[a+u*w,y0+(y1-y0)*v/m,d1+(u>0&&u<n?j(u,v):0)];const q=.8+.4*Math.abs(Math.sin(i*7.1+k*3.7+a));set(B,MAT.PLAIN,[40*q,50*q,28*q]);const A=p(i,k),b=p(i+1,k),c=p(i+1,k+1),d=p(i,k+1),x=[b[2]-A[2],d[2]-A[2]];B.q(F,A,b,c,d,[-x[0]/w*.5,.15-x[1],.9],'f',[.7,.7,1,1])}B.q(F,[a+i*w,y1,d1+j(i,m)*(i>0)],[a+(i+1)*w,y1,d1+j(i+1,m)*(i+1<n)],[a+(i+1)*w,y1,d0],[a+i*w,y1,d0],[0,1,0],'t')}B.box(F,a,z,y0,y1,d0,d1,'lr');const G=new Frame([F.at(z,d0).slice(0,2),F.at(a,d0).slice(0,2)]);G.R=null;B.panel(G,0,G.L,y0,y1,0);
  if(low)return;const c0=B.c;for(let i=0;i<n*2;i++){set(B,MAT.GRASS,i%3?[222,218,200]:[74,98,52]);lump(B,F,a+(i+.5)*w/2,y1+.1,.16,.16,.22,d1-.2-.35*(i%2))}for(let s=a+1;s<z-.6;s+=1.75){set(B,MAT.GRASS,[88,50,54]);for(let k=0;k<9;k++){const t=-1.25+k*.31,l=.62,x=Math.sin(t)*l,h=Math.cos(t)*l;for(const e of[1,-1])B.q(F,[s-.03,y1+.05,d1-.5],[s+.03,y1+.05,d1-.5],[s+x+.006,y1+.1+h,d1-.5+(k%3-1)*.2],[s+x-.006,y1+.1+h,d1-.5+(k%3-1)*.2],[0,0,e])}}B.c=c0}
const CORN=h=>[[0,h-.15],[.12,h],[.12,h+.3],[.2,h+.45],[.34,h+.65],[.37,h+.85],[.39,h+.95],[-.4,h+1.05]];
// ------------------------------------------------------------------ the block behind, with its long front to Hyde Park, and the stair turret on the west side.
// The turret, the parapet and the giant arch of the west side are measured from photographs; the park front repeats their manner on the surveyed outline.
function giant(F,c,hw,y0,top,r0,r1,wins,x=.7){st();arch(F,c,hw,y0,top,r0,r1,0,1.2,{ring:.34,x:.12});B.ao=.6;st(.96);const H=wins.flatMap(q=>[[c-x-.5,c-x+.5,...q],[c+x-.5,c+x+.5,...q]]);wall(F,c-hw,c+hw,y0,top,-1.2,H);for(const h of H)win(F,(h[0]+h[1])/2,.5,h[2],h[3],-1.2,{sill:0});bk();for(let i=0;i<wins.length-1;i++)B.box(F,c-hw,c+hw,wins[i][1]+.3,wins[i+1][0]-.3,-1.2,-1.1,low?'f':'ftb');B.ao=1}
function rear(){const A=[32.5,-36.8],Z=[-26.1,-48],LT=Math.hypot(58.6,11.2),u=[-58.6/LT,-11.2/LT],n=[11.2/LT,-58.6/LT],pt=(t,x)=>W(A[0]+u[0]*t+n[0]*x,A[1]+u[1]*t+n[1]*x),M=LT/2,bays=[M-23.8,M-12.2,M+12.2,M+23.8],Y0=20.6,Y1=42.6,PX=1.1,ex=2*(Math.SQRT2-1)*PX,g=9.8;
  const pts=[pt(0,0),...bays.flatMap(c=>[pt(c-2.7,0),pt(c-1.6,PX),pt(c+1.6,PX),pt(c+2.7,0)]),pt(LT,0)],F=lit(new Frame(pts,1,1),g,46,.4),L=F.L,U=t=>t+bays.filter(c=>t>=c+2.69).length*ex,sl=PX*Math.SQRT2;
  const gr=[15.7,19.1],g2=[12.3,14.6];
  for(const c of bays){const a=U(c-2.7),m=a+sl+1.6,z=m+1.6+sl,cs=[[m-1.6-sl/2,.4],[m-.72,.56],[m+.72,.56],[m+1.6+sl/2,.4]],H=[g2,gr,...FL].flatMap(q=>cs.map(([s,w])=>[s-w,s+w,...q]));st();baked(()=>wall(F,a,z,g,Y1,0,H));for(const h of H)win(F,(h[0]+h[1])/2,(h[1]-h[0])/2,h[2],h[3],0);
    if(!low){pl(.97);for(const[p,q]of[[24,24.7],[31,31.9],[38.3,38.9]])for(const k of[-.72,.72])frame(F,m+k-.56,m+k+.56,p,q,0);for(const[p,q]of[[27.3,27.9],[34.6,35.1]])carve(F,m-1.4,m+1.4,p,q,0)}}
  const gaps=[[0,bays[0]-2.7,[1.55]],[bays[0]+2.7,bays[1]-2.7,[M-19.6,M-16.4]],[bays[2]+2.7,bays[3]-2.7,[M+16.4,M+19.6]],[bays[3]+2.7,LT,[LT-1.55]]];
  for(const[a,z,cs]of gaps){const q=cs.map(c=>U(c)),hw=.98,w=.6;bk();baked(()=>wall(F,U(a),U(z-.01)+.01,Y0,Y1,0,q.map(c=>[c-hw,c+hw,Y0,Y1])));for(const c of q)strip(F,c,hw,w,FL,Y0,Y1,.06,{skip:[1,3]});const H=[gr,g2].flatMap(y=>q.map(c=>[c-.7,c+.7,...y]));st(.97);baked(()=>wall(F,U(a),U(z-.01)+.01,g,Y0,0,H));for(const h of H)win(F,(h[0]+h[1])/2,.7,h[2],h[3],0);pl();if(!low)for(const h of[23.9,29.35,31.2,36.6,38.5,39.95])for(const k of[[U(a),q[0]-hw-.34],...q.slice(1).map((c,i)=>[q[i]+hw+.34,c-hw-.34]),[q.at(-1)+hw+.34,U(z-.01)]])if(k[1]-k[0]>.15)B.box(F,k[0],k[1],h,h+.24,0,.04,'ftb')}
  // the middle: three giant arches over a stone first floor and a balcony
  {const a=U(bays[1]+2.7),z=U(bays[2]-2.71)+.01,m=(a+z)/2,cs=[m-6.1,m,m+6.1],hw=2.05;bk();baked(()=>wall(F,a,z,24.5,Y1,0,cs.map(c=>[c-hw,c+hw,24.5,41.2])));for(const c of cs)giant(F,c,hw,24.5,40.9,24.5,41.2,[FL[1],FL[2],FL[3],[35.6,37.2]],.72);
    const H=cs.flatMap(c=>[[c-1.55,c-.25,21.3,23.7],[c+.25,c+1.55,21.3,23.7],[c-1.5,c-.1,...gr],[c+.1,c+1.5,...gr],[c-1.3,c+1.3,g+1.9,14.8]]);st();baked(()=>wall(F,a,z,g,24.5,0,H));for(const h of H)win(F,(h[0]+h[1])/2,(h[1]-h[0])/2,h[2],h[3],0);for(const c of cs)stoneBal(F,c-2.3,c+2.3,24.6,1.0,0,[c-1.9,c-.65,c+.65,c+1.9]);
    pl();for(const s of[a+1.1,(cs[0]+cs[1])/2,(cs[1]+cs[2])/2,z-1.1]){B.box(F,s-.55,s+.55,24.5,25.2,0,.2,'flrt');B.box(F,s-.42,s+.42,25.2,39.6,0,.12,'flr');B.box(F,s-.6,s+.6,39.6,40.1,0,.3,'flrtb')}}
  const m11={m0:1,m1:1},roofline=(Q,o)=>{pl();baked(()=>B.mould(Q,0,Q.L,CORN(Y1-.05),o));if(low)B.box(Q,0,Q.L,43.6,44.7,-.1,.2,'ftk'.slice(0,2));else balustrade(B,Q,.1,Q.L-.1,43.6,1.1,-.1,.2,{pier:3.1})};
  strg(F,0,L,20.15,m11);strg(F,0,L,28.05,m11);strg(F,0,L,35.22,m11);roofline(F,m11);
  // west side
  {const G=lit(new Frame([W(...Z),W(-27.5,BD)],1,0),g,46,.35),c=24.9,hw=1.9,q=[3.2,8,12.8,17.6],o={m0:1,m1:0};bk();baked(()=>wall(G,0,G.L,Y0,Y1,0,[...q.map(s=>[s-.98,s+.98,Y0,Y1]),[c-hw,c+hw,24.5,41.2]]));st(.97);baked(()=>wall(G,0,G.L,g,Y0,0,q.map(s=>[s-.6,s+.6,...gr])));for(const s of q){strip(G,s,.98,.6,FL,Y0,Y1,.06,{skip:[1,3]});win(G,s,.6,...gr,0)}giant(G,c,hw,24.5,40.4,24.5,41.2,[FL[1],FL[2],FL[3],[35.6,37.2]],.68);for(const h of[20.15,28.05,35.22])strg(G,0,G.L,h,o);roofline(G,o)}
  // east side, above the neighbour, and the two short returns to the front block
  {const E=lit(new Frame([W(31.8,BD),W(32.5,-36.8)],1,1),g,46,.35),q=[3,7.6,12.2,16.8];bk();baked(()=>wall(E,0,E.L,g,Y1,0,q.map(s=>[s-.98,s+.98,Y0,Y1])));for(const s of q)strip(E,s,.98,.6,FL,Y0,Y1,.06,{skip:[1,3]});for(const h of[28.05,35.22])strg(E,0,E.L,h,m11);roofline(E,m11);
    const R=new Frame([W(EX,BD),W(31.8,BD)],0,1);R.R=null;bk();wall(R,0,R.L,g,Y1,0,FL.map(y=>[1.05,2.05,...y]));for(const y of FL)win(R,1.55,.5,y[0],y[1],0);roofline(R,{m0:0,m1:1});
    const Q=new Frame([W(EX,BD),W(-EX,BD)]);Q.R=null;bk();baked(()=>B.panel(Q,0,Q.L,42,48.3,0));pl();B.mould(Q,0,Q.L,CORN(48.3),{m0:0,m1:0})}
  // roof: a slate slope with dormers behind the parapet and a lead flat
  {const q=[[31.8,BD],[32.5,-36.8],Z,[-27.5,BD]],c=[3,-29];set(B,MAT.LEAD,LEA);baked(()=>lid([[-27.5,BD],[31.8,BD],[32.5,-36.8],Z].map(p=>p).reverse(),43.5));
    const i=[[30.2,BD],[30.8,-35.4],[-24.6,-46],[-25.8,BD]],t=[[28.2,BD],[28.8,-33.8],[-22.8,-43.7],[-23.8,BD]];set(B,MAT.SLATE,SLT);baked(()=>loft(i,43.5,t,47.4,[3]));set(B,MAT.LEAD,LEA);baked(()=>lid(t,47.4));
    for(const b of bays)dormer(F,U(b-2.7)+sl+1.6,1.1,.7,43.5,44.9,46.9,47.4,-1.4,2.2,{rise:1.0});for(const k of[-6.1,0,6.1])dormer(F,L/2+k,.9,.55,43.5,44.9,46.5,46.95,-1.4,2.2,{rise:.8});
    for(const[s,d]of[[24,-30],[11,-34.5],[-8,-38],[-20,-36]])stack(s-1.5,s+1.5,d-.55,d+.55,47.2,51.6,1)}
  // stair turret: brick shaft, stone corbels, belfry of banded brick with paired arches, lead pyramid and finial
  {const q=box4(-30.1,-27.0,-20.6,-17.25),k2=grow(q,.35);bk();baked(()=>loft(q,g,q,47.1));pl();for(const y of[20.3,28.1,35.3,42.3]){const r=grow(q,.12);loft(r,y,r,y+.45);lid(r,y+.45);lid([...r].reverse(),y)}
    if(!low)for(const i of[0,3]){const S=new Frame([W(...q[i]),W(...q[(i+1)%4])]);S.R=null;for(const y of[24,31.4,38.4]){win(S,S.L/2,.32,y,y+1.9,.02,{sill:0});st();frame(S,S.L/2-.5,S.L/2+.5,y-.2,y+2.1,0,.18,.07)}}
    loft(grow(q,.02),47,k2,48.6);loft(k2,48.6,k2,49.7);const k3=grow(q,.5);loft(k3,49.7,k3,50.1);lid(k3,50.1);lid([...k3].reverse(),49.7);
    for(let i=0;i<4;i++){const S=new Frame([W(...q[i]),W(...q[(i+1)%4])],1,1);S.R=null;const m=S.L/2,w=.52;bk();wall(S,0,S.L,50.1,55,0,[[m-1.2,m+1.2,51,54]]);for(const e of[-.6,.6]){st();arch(S,m+e,w,51,53.7,51,54,.04,.4,{ring:low?0:.12,key:0,x:.05});B.q(S,[m+e-w,51,-.38],[m+e+w,51,-.38],[m+e+w,53.7,-.38],[m+e-w,53.7,-.38],[0,0,1],'f',[.35,.35,.3,.3])}st();for(const[a,z]of[[m-1.2,m-1.12],[m-.08,m+.08],[m+1.12,m+1.2]])B.box(S,a,z,51,54,0,.05,'flr');pl();if(!low)for(const y of[50.6,51.6,52.6,53.6,54.4])for(const[a,z]of[[0,m-1.2],[m+1.2,S.L]])B.box(S,a,z,y,y+.3,0,.03,'ftb');B.mould(S,0,S.L,[[0,54.7],[.12,54.8],[.32,55.1],[.36,55.35],[-.3,55.45]])}
    const e=grow(q,.3),c=[-28.55,-18.92];set(B,MAT.LEAD,LEA);loft(e,55.35,scale(e,.12,c),59.4);loft(scale(e,.16,c),59.4,scale(e,.14,c),59.8);ball(c[0],c[1],59.8,.8);set(B,MAT.PLAIN,IRN);const p=W(...c);B.lathe(p[0],p[1],[[.05,61],[.03,64]],5)}
  for(const[a,z]of[[W(...A),W(...Z)],[W(...Z),W(-27.5,BD)],[W(31.8,BD),W(...A)],[W(-30.1,-20.6),W(-30.1,-17.2)],[W(-30.1,-20.6),W(-27,-20.6)]])ctx.colliders.push(['w',...a,...z])}
export function build(c){ctx=c;B=c.B;low=B.low;B.ao=1;B.emis=0;B.flag=0;B.sel(...AT,'hero');
  const f=front();tops(f);flank(-1);flank(1);rear();ground();
  B.flag=0;B.emis=0;B.bake=false}
