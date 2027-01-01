// Piccadilly Circus: the Shaftesbury Memorial, the lit screen, and the fronts round about, with Regent Street's Quadrant.
import{MAT,Frame}from'./builder.js?v=ae43ef97';
import{glass,sign,column}from'./facade.js?v=ae43ef97';
import{ionic,ionPilaster,lump,swag}from'./orders.js?v=ae43ef97';
import{gablet}from'./gallery.js?v=ae43ef97';
const set=(B,m,c,f=0)=>{B.m=m;B.c=c;B.flag=f};
const TN=Math.tan(Math.PI/8),RAD=Math.PI/180;
// ---- the memorial. Its axis, and the compass bearing of one face of the octagon.
const AX=[-824.3,10.7],HD0=199,STEP=[121,116,108];
export const LAND=21.24,TOP=21.10; // foot of the bronze; top of the nine steps
// the steps, lowest first: [circumradius, height of the tread]. Five wide ones to a landing, four to the basin; on the uphill side the lowest run out into the paving.
const STEPS=[[9.42,20.04],[8.97,20.17],[8.51,20.30],[8.06,20.43],[7.61,20.56],[5.91,20.695],[5.54,20.83],[5.17,20.965],[4.80,21.10]],TURN=-2;
// the walking height of the steps, for the map's deck(): x, y, and the plain ground there
export function deck(x,y,raw){const dx=x-AX[0],dy=y-AX[1];if(dx*dx+dy*dy>90)return null;let a=0;for(let k=0;k<8;k++){const t=(HD0+TURN+45*k)*RAD;a=Math.max(a,dx*Math.sin(t)+dy*Math.cos(t))}const R=a/Math.cos(Math.PI/8);let h=null;for(const[r,z]of STEPS)if(R<r)h=z;return h===null?null:Math.max(raw(x,y),h)}
const LOOK_B=[[.027,.025,.021,.36],[.038,.039,.035,.25],0,220],LOOK_A=[[.060,.064,.067,.42],[.105,.112,.115,.40],0,200];
function oct(R,off=0){return Array.from({length:8},(_,k)=>{const t=(HD0+22.5-45*k+off)*RAD;return[AX[0]+Math.sin(t)*R,AX[1]+Math.cos(t)*R]})}
// mouldings round the octagon: profile of [circumradius, height] from below upwards
function ring(B,R,pr,o={}){const P=oct(R,o.off||0),c=Math.cos(Math.PI/8);for(let k=0;k<8;k++){const F=new Frame([P[k],P[(k+1)%8]],TN,TN);F.R=null;B.mould(F,0,F.L,pr.map(([r,h])=>[(r-R)*c,h]),{m0:TN,m1:TN});o.each?.(F,k)}}
function memorial(ctx){const{B,GH,statues:S,colliders:C}=ctx,low=B.low;B.sel(...AX,'hero');B.ao=1;B.R=null;B.emis=0;
  B.bake=true;set(B,MAT.GRANITE,STEP);
  const nose=(r,h,n)=>low?[[r,h],[n,h]]:[[r,h-.018],[r-.018,h],[n,h]],pr=[[STEPS[0][0],19.5]];STEPS.forEach(([r,h],i)=>pr.push(...nose(r,h,STEPS[i+1]?.[0]??2.5)));ring(B,4,pr,{off:TURN});
  // the black plinth under the basin
  set(B,MAT.PLAIN,[44,42,38]);ring(B,3.1,[[2.88,21.05],[2.88,21.27],[2.88-.5,21.29]]);
  // the flat top of the bowl, hidden but for a bird's eye view
  set(B,MAT.PLAIN,[40,38,34]);ring(B,1.5,[[1.64,24.985],[1.55,24.93],[.6,24.90]]);B.bake=false;
  const put=(k,h,hd,s=1,look=LOOK_B,x=AX[0],y=AX[1])=>S.push({k,fig:1,x,y,h,hd,s,look});
  for(let k=0;k<4;k++)put('erosshoal',22.35,HD0+90*k);
  for(let k=0;k<8;k++)put('erosbowl',23.50,HD0+22.5+45*k);
  for(let k=0;k<8;k++)put('erostrough',LAND,HD0+22.5+45*k);
  put('erosped',24.88,HD0);put('erosvase',26.10,HD0);
  for(const k of['eros','eroshead','eroswl','eroswr'])put(k,28.376,252.186,1.221,LOOK_A,-824.22,10.57);
  C.push([...AX,3.05])}
// ================================================================ the stone fronts
// Heights are metres above the sea, read from rectified photographs: the string over the shops, the top of the great cornice, the attic.
const HS=29.1,HC=41.5,HA=46.85,EP=1e-9;
const PORT=[193,188,176],DARKS=[38,36,34],FRM=[226,224,214],LEADC=[118,124,128],SLAT=[88,92,96],IRON=[26,27,29],COPPER=[138,172,120],BRONZE=[62,54,42];
const LOOK_S=[[.50,.47,.40,1],[.60,.56,.48,.7],1,110];
let B,ctx,low,stone=PORT;
const st=(k=1)=>set(B,MAT.ASHLAR,k===1?stone:stone.map((v,i)=>v*k*[1,.985,.955][i])),sm=(k=1)=>{st(k);B.m=MAT.STUCCO};
const sel=(F,k='hero',s=F.L/2)=>{const q=F.at(s,0);B.sel(q[0],q[1],k)};
const fine=(F,f)=>{if(low)return;sel(F,'hi');f();sel(F)};
const bake=f=>{const b=B.bake;B.bake=true;f();B.bake=b};
const LP=(...a)=>lump(B,...a);
function wall(a,b,g,top,k0=EP,k1=EP){const F=new Frame([a,b],k0||EP,k1||EP);F.g=g;F.R=null;if(F.L>1.5){F.R=B.rect(F.L,top-g+1.5,.75);F.R.y0=g-.8;F.R.pts=F.p}return F}
// a flat shape standing off the wall: polygon in (s,h), face at d1, edges back to d0
// a turned shape with sharp arrises
const lathe=(x,y,P,n)=>{for(let i=0;i<P.length-1;i++)B.lathe(x,y,[P[i],P[i+1]],n)};
// paving laid where a building of the map has been moved or opened
function pave(P,dh=.02){set(B,MAT.YORK,[172,164,150]);B.sel(P[0][0],P[0][1],'hero');bake(()=>B.poly(P,[],(x,y)=>ctx.GH(x,y)+dh,1,ctx.triF))}
function slab(F,pts,d0,d1){const T=ctx.triF(pts,[]),id=pts.map(p=>B.fv(F,p[0],p[1],d1,0,0,1,p[0],p[1],1));for(const[a,b,c]of T)B.tri(id[a],id[b],id[c]);let ar=0;const n=pts.length;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];ar+=a[0]*b[1]-b[0]*a[1]}const g=ar>0?1:-1;
  for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);if(l<.004)continue;const m=[y/l*g,-x/l*g,0];B.q(F,[a[0],a[1],d0],[b[0],b[1],d0],[b[0],b[1],d1],[a[0],a[1],d1],m,Math.abs(m[1])>.7?'t':'s',m[1]<-.5?[.35,.35,.6,.6]:[.6,.6,.95,.95])}}
// wall with upright rows of openings: cols [[centre, half width, [[y0,y1]..]]..]
function holed(F,a,z,y0,y1,cols,d=0){let s=a;for(const[c,w,H]of cols){B.panel(F,s,c-w,y0,y1,d);let y=y0;for(const[u,v]of H){B.panel(F,c-w,c+w,y,u,d);y=v}B.panel(F,c-w,c+w,y,y1,d);s=c+w}B.panel(F,s,z,y0,y1,d)}
function cheeks(F,a,z,y0,y1,d0,d1,top=1){const w=[.5,.85,.85,.45];B.q(F,[a,y0,d0],[a,y0,d1],[a,y1,d1],[a,y1,d0],[1,0,0],'s',w);B.q(F,[z,y0,d1],[z,y0,d0],[z,y1,d0],[z,y1,d1],[-1,0,0],'s',[.85,.5,.45,.85]);B.q(F,[a,y0,d1],[z,y0,d1],[z,y0,d0],[a,y0,d0],[0,1,0],'t',[1,1,.6,.6]);if(top)B.q(F,[a,y1,d1],[z,y1,d1],[z,y1,d0],[a,y1,d0],[0,-1,0],'t',[.6,.6,.35,.35])}
let SD=7;const seed=()=>SD=(SD*29+41)&255;
function pane(F,a,z,y0,y1,d,t=1,c=FRM,arch){glass(B,F,a,z,y0,y1,d,t,seed(),c,arch?{arch}:{})}
// an arched opening in the wall between r0 and r1; rise = height of the curve, dep = depth of the reveal
function arched(F,c,w,y0,y1,rise,dep,r0,r1,d=0){const sp=y1-rise,n=low?8:14,P=i=>{const t=Math.PI*(n-i)/n;return[c+Math.cos(t)*w,sp+Math.sin(t)*rise]};B.panel(F,c-w,c+w,r0,y0,d);
  for(let i=0;i<n;i++){const p=P(i),q=P(i+1),m=Math.PI*(n-i-.5)/n;B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],r1,d],[p[0],r1,d],[0,0,1]);B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],q[1],d-dep],[p[0],p[1],d-dep],[-Math.cos(m),-Math.sin(m),0],'s',[.75,.75,.4,.4])}
  cheeks(F,c-w,c+w,y0,sp,d-dep,d,0)}
// banded stone: courses standing forward of sunk channels
function bands(F,a,z,y0,y1,o={}){const{p=.56,x=.075,g=.05,d=0,m0=EP,m1=EP}=o;if(z-a<.05)return;if(low)return;const n=Math.max(1,Math.round((y1-y0)/p)),q=(y1-y0)/n;for(let i=0;i<n;i++){const y=y0+i*q;B.mould(F,a,z,[[d,y+g*.2],[d+x,y+g],[d+x,y+q]],{m0,m1})}}
// a channelled arch: each wedge bends out at its top into the level course beside it, as on all Blomfield's ground storeys
function wedges(F,c,r,sp,top,a,z,K,o={}){if(low)return;const{x=.09,g=.022,key=1}=o,h=(top-sp)/K,A=80*RAD/K,n=[0,0,1];
  for(const e of[-1,1]){const ed=e<0?c-a:z-c;for(let j=0;j<K;j++){const t0=j*A+g/r,t1=(j+1)*A-g/r,y0=sp+j*h+g,y1=sp+(j+1)*h-g,R0=Math.min(j?(y0-sp)/Math.sin(t0):h/A,ed/Math.cos(t0)),R1=Math.min((y1-sp)/Math.sin(t1),ed/Math.cos(t1)),V=(u,v,d=x)=>[c+e*u,v,d],
      p0=[Math.cos(t0)*r,sp+Math.sin(t0)*r],p1=[Math.cos(t1)*r,sp+Math.sin(t1)*r],E0=[Math.cos(t0)*R0,Math.min(y0,sp+Math.sin(t0)*R0)],E1=[Math.cos(t1)*R1,Math.min(y1,sp+Math.sin(t1)*R1)];
      B.q(F,V(...p0),V(...E0),V(...E1),V(...p1),n);const m=(t0+t1)/2,f=(a,b,nn,ao)=>B.q(F,V(...a,0),V(...b,0),V(...b),V(...a),nn,'s',ao);f(p0,p1,[-e*Math.cos(m),-Math.sin(m),0],[.5,.5,.8,.8]);f(p0,E0,[e*Math.sin(t0),-Math.cos(t0),0],[.35,.35,.6,.6]);f(p1,E1,[-e*Math.sin(t1),Math.cos(t1),0],[.6,.6,.95,.95]);
      if(ed-E0[0]>.04){B.q(F,V(...E0),V(ed,y0),V(ed,y1),V(...E1),n);f(E0,[ed,y0],[0,-1,0],[.35,.35,.6,.6]);f(E1,[ed,y1],[0,1,0],[.6,.6,.95,.95])}}}
  if(key){const k=.5*(r*Math.cos(80*RAD)*2),u=k*1.55;slab(F,[[c-k,sp+r*.97],[c+k,sp+r*.97],[c+u,top],[c-u,top]],0,x+.16)}}
// the great cornice with its architrave; modillions beneath it
const CORN=[[0,39.62],[.06,39.66],[.06,39.86],[.10,39.9],[.10,39.98],[.02,40.0],[.02,40.52],[.14,40.58],[.18,40.72],[.30,40.76],[.30,41.0],[.98,41.02],[.98,41.2],[1.06,41.24],[1.14,41.42],[1.14,41.5],[-.6,41.58]],CORL=[[0,39.7],[.08,40.0],[.02,40.5],[.3,40.8],[1.0,41.02],[1.14,41.5],[-.6,41.58]];
function cornice(F,a,z,o={}){const{x=0,dent=0,m0=F.k0,m1=F.k1,dy=0}=o;bake(()=>{const C=(low?CORL:CORN).map(([d,h])=>[d+(h>41.55?0:x),h+dy]),i=C.findIndex(q=>q[1]>41.0+dy);st();B.mould(F,a,z,C.slice(0,i+1),{m0,m1});st(.80);B.mould(F,a,z,C.slice(i),{m0,m1})});
  fine(F,()=>{st(.96);const n=Math.max(1,Math.round((z-a)/1.08)),w=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*w;B.box(F,c-.15,c+.15,40.8+dy,41.0+dy,.3+x,.9+x,'flrb',.85)}if(dent){const k=Math.round((z-a)/.3);for(let i=0;i<k;i++){const c=a+(i+.5)*(z-a)/k;B.box(F,c-.085,c+.085,40.6+dy,40.74+dy,.14+x,.3+x,'flb',.8)}}})}
const string=(F,a=0,z=F.L,o={})=>{st();bake(()=>B.mould(F,a,z,[[0,28.86],[.10,28.9],[.10,29.02],[.24,29.08],[.28,29.2],[.28,29.28],[0,29.36]],{m0:F.k0,m1:F.k1,...o}))};
// ironwork of a balcony: cut-out railing with posts and little finials
function bars(F,a,z,y,d,h){set(B,MAT.PLAIN,IRON,10);for(const e of[1,-1]){const V=[[a,0],[z,0],[z,h],[a,h]].map(([s,t])=>B.fv(F,s,y+t,d,0,0,e,s,t,1));if(e>0){B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3])}else{B.tri(V[0],V[2],V[1]);B.tri(V[0],V[3],V[2])}}B.flag=0}
function railing(F,a,z,y,d,h=1.05,posts=1,plain=0){if(low){bars(F,a,z,y,d,h);set(B,MAT.PLAIN,IRON);B.box(F,a,z,y+h-.05,y+h,d-.03,d+.03,'fb');return}
  set(B,MAT.PLAIN,IRON);B.box(F,a,z,y+h-.05,y+h,d-.03,d+.03,'ftb');B.box(F,a,z,y+.10,y+.14,d-.02,d+.02,'ftb');const n=Math.max(2,Math.round((z-a)/(plain?.60:.46))),w=(z-a)/n;
  for(let i=0;i<n;i++){const c=a+(i+.5)*w,r=w*.42,m=5;B.box(F,a+i*w-.014,a+i*w+.014,y+.1,y+h,d,d+.014,'f');B.box(F,c-.01,c+.01,y+.1,y+h,d-.01,d,'f');for(const[yy,k]of plain?[[y+h*.60,1]]:[[y+h*.66,1],[y+h*.34,-1]])for(let j=0;j<m;j++){const t=j/m*5.2*k+(k>0?0:3.1),u=(j+1)/m*5.2*k+(k>0?0:3.1),q=r*(1-.5*j/m),v=r*(1-.5*(j+1)/m),P=(t,q)=>[c+Math.cos(t)*q,yy+Math.sin(t)*q];const[p0,p1]=[P(t,q),P(u,v)],[s0,s1]=[P(t,q-.042),P(u,v-.042)];B.q(F,[...p0,d+.01],[...p1,d+.01],[...s1,d+.01],[...s0,d+.01],[0,0,1])}}
  if(posts)for(const s of[a,z]){B.box(F,s-.07,s+.07,y-.05,y+h+.06,d-.07,d+.07,'flrt');const q=F.at(s,d);B.lathe(q[0],q[1],[[.05,y+h+.05],[.11,y+h+.17],[.05,y+h+.28],[.02,y+h+.42],[0,y+h+.43]],6)}}
// sash window in a plain wall: the opening, a flat architrave, a sill on two blocks
function sash(F,c,w,y0,y1,blocks=1){if(low){pane(F,c-w,c+w,y0,y1,.02);return}cheeks(F,c-w,c+w,y0,y1,-.24,0);pane(F,c-w,c+w,y0,y1,-.24);fine(F,()=>{sm();const t=.2;B.box(F,c-w-t,c-w,y0,y1+t,0,.05,'fl');B.box(F,c+w,c+w+t,y0,y1+t,0,.05,'fr');B.box(F,c-w,c+w,y1,y1+t,0,.05,'fb');B.box(F,c-w-t-.07,c+w+t+.07,y0-.15,y0,0,.19,'flrtb');if(blocks)for(const e of[-1,1]){const q=c+e*(w+t-.1);B.box(F,q-.11,q+.11,y0-.34,y0-.15,0,.13,q<c?'fr':'fl')}});st()}
// steep slate roof behind the cornice, its flat, and the slope behind
function roofs(F,o={}){const{y=41.56,rise=4.7,run=2.7,dep=9,x=0}=o,m={m0:o.m0??F.k0,m1:o.m1??F.k1};bake(()=>{set(B,MAT.SLATE,SLAT);B.mould(F,0,F.L,[[-.85+x,y],[-.85-run+x,y+rise]],m);set(B,MAT.LEAD,LEADC);B.mould(F,0,F.L,[[-.85-run+x,y+rise],[-.9-run+x,y+rise+.14],[-dep+1.6,y+rise+.3]],m);set(B,MAT.SLATE,SLAT);B.mould(F,0,F.L,[[-dep+1.6,y+rise+.3],[-dep,y-.3]].map(([d,h])=>[d,h]),m)})
  fine(F,()=>{set(B,MAT.PLAIN,[206,204,196]);const n=Math.max(1,Math.round(F.L/1.8));for(let i=0;i<n;i++){const s=F.L*i/n;B.box(F,s-.02,s+.02,41.5,42.45,.42,.46,'flr')}for(const h of[41.95,42.42])B.box(F,0,F.L,h,h+.035,.42,.46,'ftb')})}
function dormer(F,c,o={}){const{w=.62,y0=42.05,y1=43.85,d=-.75,ped=0,back=-3.2}=o;if(low){sm();B.box(F,c-w-.25,c+w+.25,y0-.3,y1+.35,back,d,'flrt');pane(F,c-w,c+w,y0+.1,y1,d+.02);return}
  sel(F,'hi');sm();B.box(F,c-w-.26,c-w,y0-.4,y1,back,d,'flr');B.box(F,c+w,c+w+.26,y0-.4,y1,back,d,'flr');B.box(F,c-w,c+w,y0-.4,y0+.08,d-.2,d,'ft');B.box(F,c-w,c+w,y1,y1+.14,d-.2,d,'fb');pane(F,c-w,c+w,y0+.08,y1,d-.14);
  const W=w+.42,y=y1+.14;B.mould(F,c-W,c+W,[[d,y-.05],[d+.2,y+.02],[d+.24,y+.12],[d-.3,y+.14]],{m0:EP,m1:EP});
  if(ped){const T=[[c-W,y+.1],[c+W,y+.1],[c,y+.68]];slab(F,T,d-.3,d+.08);set(B,MAT.LEAD,LEADC);for(const e of[-1,1])B.q(F,[c+e*(W+.06),y+.1,d+.28],[c,y+.76,d+.28],[c,y+.76,back],[c+e*(W+.06),y+.1,back],[e*.5,.86,0],'t');sm();for(const e of[-1,1])B.q(F,[c+e*(W+.06),y+.06,d+.28],[c,y+.72,d+.28],[c,y+.58,d+.28],[c+e*(W-.2),y+.06,d+.28],[0,0,1])}
  else{const n=6,P=(i,k)=>{const t=Math.PI*(.5+(.5-i/n)*.82),a=Math.sin(Math.PI*.41);return[c+Math.cos(t)*W/a*k,y+.1+(Math.sin(t)-Math.cos(Math.PI*.41))*.84*k]};slab(F,[...Array(n+1)].map((_,i)=>P(n-i,1)).reverse(),d-.3,d+.08);for(let i=0;i<n;i++){const a=P(i,1.06),b=P(i+1,1.06),a1=P(i,.88),b1=P(i+1,.88),m=[a[1]-b[1],b[0]-a[0]],l=Math.hypot(...m);sm();B.q(F,[...a,d+.26],[...b,d+.26],[...b1,d+.26],[...a1,d+.26],[0,0,1]);B.q(F,[...a1,d+.26],[...b1,d+.26],[...b1,d+.06],[...a1,d+.06],[-m[0]/l,-m[1]/l,0],'t',[.6,.6,.4,.4]);set(B,MAT.LEAD,LEADC);B.q(F,[...a,d+.26],[...b,d+.26],[...b,back],[...a,back],[m[0]/l,m[1]/l,0],'t')}}
  st();sel(F)}
// tall banded chimney stack
function stack(x,y,tx,ty,w,dp,h0,h1,F0){const nx=ty,ny=-tx,P=(a,b)=>[x+tx*a+nx*b,y+ty*a+ny*b],C=[P(-w/2,dp/2),P(w/2,dp/2),P(w/2,-dp/2),P(-w/2,-dp/2)].reverse();let ar=0;for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4];ar+=a[0]*b[1]-b[0]*a[1]}if(ar<0)C.reverse();B.sel(x,y,'hero');
  for(let i=0;i<4;i++){const F=new Frame([C[i],C[(i+1)%4]],1,1);F.R=null;st(.97);if(low)B.m=MAT.RUSTIC;bake(()=>{B.panel(F,0,F.L,h0,h1-1.5)});st(.97);B.mould(F,0,F.L,low?[[.0,h1-1.9],[.3,h1-1.5],[0,h1-1.2],[0,h1]]:[[.04,h1-2.0],[.10,h1-1.95],[.10,h1-1.8],[.32,h1-1.62],[.34,h1-1.46],[.02,h1-1.38],[.02,h1-.16],[.10,h1-.1],[.10,h1],[-.2,h1+.01]],{m0:1,m1:1});if(!low){B.sel(x,y,'hi');const e=Math.min(.55,F.L*.3);for(const[a,z,m]of[[0,e,[1,EP]],[F.L-e,F.L,[EP,1]]])bands(F,a,z,h0,h1-2.1,{p:.62,x:.06,m0:m[0],m1:m[1]});B.sel(x,y,'hero')}}
  st(.8);B.poly(C,[],h1,1,ctx.triF)}
// what stands behind a shop window or an arch: a dressed display with its door and name board
function shopWindow(F,a,z,y0,y1,d,o={}){const c=o.c||DARKS,f=o.fas??.62;set(B,MAT.PLAIN,c);B.box(F,a,z,y0-.5,y0+.35,d-.2,d+.06,'ft');if(f)B.box(F,a,z,y1-f,y1,d-.1,d+.12,'ftb');const n=Math.max(1,Math.round((z-a)/2.3)),w=(z-a)/n,k=o.door??(SD%n);
  for(let i=0;i<n;i++){const u=a+i*w,v=u+w;glass(B,F,u,v,y0+.35,y1-f,d,i===k&&n>1?5:2,seed(),c);if(!low)B.box(F,u-.04,u+.04,y0+.3,y1-f,d-.05,d+.08,'flr')}}
// ---- one shop bay of the plain ranges: shop, three-light window with its balcony, three storeys of two sashes
function shopBay(F,i){const L=F.L,g=F.g,p=.84,c=[L*.26,L*.74],w=Math.min(.78,L*.108),H=[[29.95,32.75],[34.1,36.3],[37.45,39.05]];sel(F);
  bake(()=>{st();if(low)B.m=MAT.RUSTIC;B.panel(F,0,p,g-.5,28.9);B.panel(F,L-p,L,g-.5,28.9);st();B.panel(F,p,L-p,28.45,28.9);if(low)B.panel(F,0,L,29.3,39.7);else holed(F,0,L,29.3,39.7,c.map(s=>[s,w,H]));
    st();cheeks(F,p,L-p,g,28.45,-.5,0)});
  for(const s of c)H.forEach(([a,b],k)=>sash(F,s,w,a,b,k));
  shopWindow(F,p,L-p,g,26.0,-.42,{c:[DARKS,[44,40,36],[28,34,32],[52,44,34],[34,30,40]][(i*7)%5]});
  // three lights over the shop, and the balcony before them
  const a=p,z=L-p,q=(z-a-.7)/3;set(B,MAT.PLAIN,IRON);B.box(F,a,z,26.0,26.14,-.45,.22,'ftb');sm();for(let k=0;k<2;k++)B.box(F,a+q+(q+.35)*k,a+q+.35+(q+.35)*k,26.14,28.45,-.45,-.22,'flr');for(let k=0;k<3;k++)pane(F,a+(q+.35)*k,a+(q+.35)*k+q,26.14,28.45,-.40);
  if(low)railing(F,a,z,26.14,.16);else fine(F,()=>{railing(F,a,z,26.14,.16,1.05,1,1);st();for(const[u,v]of[[0,p],[L-p,L]])bands(F,u,v,g-.1,28.3,{p:.64});for(const[u,v,m0,m1]of[[0,p,EP,1],[L-p,L,1,EP]])B.mould(F,u,v,[[.03,28.3],[.10,28.34],[.10,28.5],[.2,28.6],[.24,28.78],[0,28.84]],{m0,m1})});
  string(F);cornice(F,0,L);roofs(F);c.forEach((s,k)=>dormer(F,s,{ped:(i*2+k)%2}));if(!low&&i%2)dormer(F,L/2,{w:.55,y0:44.5,y1:45.5,d:-2.2,ped:1,back:-4})}
// the Piccadilly front of the corner block, read off square-on photographs: one giant round-headed window to a bay, three small lights over it, a low attic storey and crowded dormers
function archBay(F,i){const L=F.L,g=F.g,c=L/2,p=.62,w=1.36,y0=29.5,y1=35.5,T=[36.55,38.1],q=.6,X=[-1.68,0,1.68].map(v=>c+v);sel(F);
  bake(()=>{st();if(low)B.m=MAT.RUSTIC;B.panel(F,0,p,g-.5,28.9);B.panel(F,L-p,L,g-.5,28.9);st();B.panel(F,p,L-p,28.15,28.9);B.panel(F,0,c-w,29.3,T[0]);B.panel(F,c+w,L,29.3,T[0]);arched(F,c,w,y0,y1,w,.5,29.3,T[0]);holed(F,0,L,T[0],39.7,X.map(s=>[s,q,[T]]));cheeks(F,p,L-p,g,28.15,-.5,0);
    holed(F,0,L,41.5,43.25,[-1.5,0,1.5].map(v=>[c+v,.55,[[41.8,42.85]]]),-.45);B.mould(F,0,L,[[-.45,43.1],[-.2,43.16],[-.12,43.34],[-.5,43.4],[-1.3,43.4]],{m0:F.k0,m1:F.k1})});
  for(const s of[c-1.5,c,c+1.5])pane(F,s-.55,s+.55,41.8,42.85,-.6);
  for(const s of X){if(!low)cheeks(F,s-q,s+q,...T,-.24,0);pane(F,s-q,s+q,...T,low?.02:-.24)}
  pane(F,c-w,c+w,y0,y1,-.48,2,[226,226,220],w);set(B,MAT.PLAIN,[226,226,220]);for(const y of[31.2,33.0])B.box(F,c-w,c+w,y,y+.16,-.47,-.36,'ftb');if(!low){for(let k=1;k<6;k++){const s=c-w+k*w/3,h=y1-w+Math.sqrt(Math.max(0,w*w-(s-c)**2))-.03;B.box(F,s-.022,s+.022,y0,h,-.47,-.43,'flr')}for(let y=y0+.42;y<y1-w+.9;y+=.44)B.box(F,c-w+.02,c+w-.02,y-.02,y+.02,-.47,-.44,'ftb')}
  shopWindow(F,p,L-p,g,25.35,-.42,{c:[22,38,34]});const a=p,z=L-p,u=(z-a-.9)/3;set(B,MAT.PLAIN,IRON);B.box(F,a,z,25.35,25.6,-.45,.3,'ftb');sm();for(let k=0;k<2;k++)B.box(F,a+u+(u+.45)*k,a+u+.45+(u+.45)*k,25.6,28.15,-.45,-.2,'flr');for(let k=0;k<3;k++)pane(F,a+(u+.45)*k,a+(u+.45)*k+u,25.6,28.15,-.40,2);
  if(low)railing(F,a,z,25.6,.25);else fine(F,()=>{railing(F,a,z,25.6,.25,1.05,1,1);st();for(const[x,y]of[[0,p],[L-p,L]]){bands(F,x,y,g-.1,28.3,{p:.5,m0:1,m1:1});bands(F,x,y,29.4,39.4,{p:.5,x:.1,m0:1,m1:1})}
    for(let k=0;k<12;k++){const t=k/12*Math.PI,v=(k+1)/12*Math.PI,V=(t,r,d)=>[c+Math.cos(t)*r,y1-w+Math.sin(t)*r,d];B.q(F,V(t,w,.07),V(v,w,.07),V(v,w+.34,.07),V(t,w+.34,.07),[0,0,1]);B.q(F,V(t,w+.34,.07),V(v,w+.34,.07),V(v,w+.34,0),V(t,w+.34,0),[Math.cos(t),Math.sin(t),0])}
    slab(F,[[c-.17,y1-.05],[c+.17,y1-.05],[c+.27,y1+.75],[c-.27,y1+.75]],0,.2);for(const e of[-1,1])B.box(F,c+e*(w+.45)-.45,c+e*(w+.45)+.45,y1-w-.22,y1-w,0,.1,'flrtb');B.box(F,p,L-p,36.2,36.36,0,.1,'ftb');
    for(const s of X){sm();B.box(F,s-q-.13,s-q,T[0],T[1]+.13,0,.05,'fl');B.box(F,s+q,s+q+.13,T[0],T[1]+.13,0,.05,'fr');B.box(F,s-q,s+q,T[1],T[1]+.13,0,.05,'fb');B.box(F,s-q-.18,s+q+.18,T[0]-.12,T[0],0,.14,'flrtb')}
    // carved supporters before the attic, over every pier
    st(.9);for(const s of[0,L]){const e=s?-1:1;for(let k=0;k<7;k++)LP(F,s+e*(.16+.1*(k%2)),41.75+k*.24,.26-.02*k,.2,.28,-.3,k+i)}});
  string(F);cornice(F,0,L);roofs(F,{y:43.4,rise:3.1,run:2.6,x:-.45});for(const s of[L*.25,L*.75])dormer(F,s,{w:.6,y0:43.75,y1:45.0,d:-1.2,ped:1,back:-3.6})}
// the arched ground storey shared by the grander bays
function arcade(F,c,r,sp,K,o={}){const L=F.L,g=F.g,a=o.a??0,z=o.z??L,dep=o.dep??.9;bake(()=>{st();if(low)B.m=MAT.RUSTIC;B.panel(F,a,c-r,g-.5,29);B.panel(F,c+r,z,g-.5,29);const gg=g-.2;arched(F,c,r,gg,sp+r,r,dep,gg,29)});
  fine(F,()=>{st();bands(F,a,c-r,g-.1,sp,{m0:o.m0,m1:1});bands(F,c+r,z,g-.1,sp,{m0:1,m1:o.m1});wedges(F,c,r,sp,28.95,a,z,K)});
  if(o.fill!==0){const d=-dep;set(B,MAT.PLAIN,DARKS);B.box(F,c-r,c+r,sp-.28,sp+.02,d,d+.14,'ftb');pane(F,c-r,c+r,sp+.02,sp+r,d+.02,o.gl??3,DARKS,r);shopWindow(F,c-r,c+r,g,sp-.28,d+.04,{fas:.55,c:o.col})}}
function column1(F,s,d,r,y0,y1,plain){st();if(low){column(B,F,s,d,r,y0,y1,{seg:8});return}sel(F,'hi');if(plain)column(B,F,s,d,r,y0,y1,{seg:18});else {B.low=true;ionic(B,F,s,d,r,y0,y1,{cap:r*1.05,half:1});B.low=false};sel(F)}
// ---- the great gateway bay: wide arch, and above it two columns before a recess
function gateBay(F,o={}){const L=F.L,g=F.g,c=L/2,r=Math.min(3.15,L*.315),sp=24.5,b=r+.1,top=39.65,y0=31.2,dep=o.open||6.5,bk=-2.3;sel(F);
  arcade(F,c,r,sp,9,{dep,fill:0});
  bake(()=>{st();B.panel(F,c-b,c+b,29.3,y0,.0);if(low)B.m=MAT.RUSTIC;B.panel(F,0,c-b,29.3,top);B.panel(F,c+b,L,29.3,top);st(.97);cheeks(F,c-b,c+b,y0,top,bk,0);
    if(o.win){const w=1.05;B.panel(F,c-b,c-w,y0,top,bk);B.panel(F,c+w,c+b,y0,top,bk);arched(F,c,w,31.6,36.1,.6,.3,y0,37.55,bk);B.panel(F,c-w,c+w,39.0,top,bk);cheeks(F,c-w,c+w,37.55,39.0,bk-.25,bk)}else B.panel(F,c-b,c+b,y0,top,bk)});
  if(o.win){pane(F,c-1.05,c+1.05,31.6,36.1,bk-.28,1,FRM,.6);pane(F,c-.6,c+.6,37.55,39.0,bk-.2);for(const e of[-1,1])pane(F,c+e*.95-.15,c+e*.95+.15,37.55,39.0,bk-.02);fine(F,()=>hoodWin(F,c,1.05,31.6,36.1,bk))}
  for(const e of[-1,1]){st();B.box(F,c+e*(b-1.0)-.72,c+e*(b-1.0)+.72,y0,y0+.35,-1.3,.06,'flrt');column1(F,c+e*(b-1.0),-.55,.5,y0+.5,top,1)}
  // rusticated piers, the plain plinth with its wreath
  fine(F,()=>{st();bands(F,0,c-b,29.4,top,{m1:1});bands(F,c+b,L,29.4,top,{m0:1});B.mould(F,c-b,c+b,[[0,y0-.3],[.12,y0-.24],[.12,y0-.02],[0,y0]],{m0:EP,m1:EP});st(.92);const n=16;for(let i=0;i<n;i++){const t=i/n*6.283;LP(F,c+Math.cos(t)*.5,30.15+Math.sin(t)*.62,.15,.10,.12,0,t+1.3)}});
  // the passage under it
  bake(()=>{sm(.9);const d=-dep;B.q(F,[c-r,sp+r-.02,0],[c+r,sp+r-.02,0],[c+r,sp+r-.02,d],[c-r,sp+r-.02,d],[0,-1,0],'t',[.4,.4,.25,.25]);if(!o.open){st(.8);B.panel(F,c-r,c+r,sp,sp+r,d)}});
  if(!o.open){set(B,MAT.PLAIN,DARKS);B.box(F,c-r,c+r,sp-.3,sp,-dep,-dep+.2,'ftb');pane(F,c-r,c+r,sp,sp+r,-dep+.06,3,DARKS,r);for(let i=0;i<3;i++)glass(B,F,c-r+i*r*2/3,c-r+(i+1)*r*2/3,g+.05,sp-.3,-dep+.05,5,seed(),DARKS);ctx.glow.push([...F.at(c,-3).slice(0,2),26,.8])}
  string(F,0,L);cornice(F,0,L);if(!o.attic){roofs(F);dormer(F,c-1.9,{});dormer(F,c+1.9,{ped:1})}}
// segmental hood on consoles round one of the tall round-headed windows
function hoodWin(F,c,w,y0,y1,d=0){sm();const t=.26,u=w+t,n=low?6:10,R=w+.86,yc=y1+.08,rise=.98,P=(i,k=1,o=0)=>{const a=Math.PI*(1-i/n);const x=Math.cos(a),s=Math.sin(a);return[c+x*R*k,yc+Math.max(0,s)**.85*rise+o]};
  for(const e of[-1,1]){B.box(F,c+e*(w+t/2)-t/2,c+e*(w+t/2)+t/2,y0,y1-.55,d,d+.10,'flr');B.box(F,c+e*(u+.17)-.17,c+e*(u+.17)+.17,y0,y1+.1,d,d+.05,'flr')}
  const arc=(x0,y00,x1,y10,d1)=>{for(let i=0;i<n;i++){const a=Math.PI*(1-i/n),b=Math.PI*(1-(i+1)/n),sp=y1-.6,V=(t,x,y)=>[c+Math.cos(t)*x,sp+Math.sin(t)*y,d1];B.q(F,V(a,x0,y00),V(b,x0,y00),V(b,x1,y10),V(a,x1,y10),[0,0,1])}};arc(w,.6,u,.86,d+.10);
  // the hood itself: three steps of moulding following the curve, with its soffit
  for(let i=0;i<n;i++){const a=P(i),b=P(i+1),m=[a[1]-b[1],b[0]-a[0]],l=Math.hypot(...m),N=[m[0]/l,m[1]/l,0];for(const[h0,d0,h1,d1]of[[-.16,.05,.0,.12],[.0,.12,.12,.16],[.12,.16,.16,.66],[.16,.66,.40,.76]])B.q(F,[a[0],a[1]+h0,d+d0],[b[0],b[1]+h0,d+d0],[b[0],b[1]+h1,d+d1],[a[0],a[1]+h1,d+d1],h1-h0<.05?[-N[0],-N[1],0]:[0,0,1],'f',h1-h0<.05?[.5,.5,.4,.4]:undefined);B.q(F,[a[0],a[1]+.40,d+.76],[b[0],b[1]+.40,d+.76],[b[0],b[1]+.46,d],[a[0],a[1]+.46,d],N,'t')}
  slab(F,[[c-.15,y1-.1],[c+.15,y1-.1],[c+.24,y1+.92],[c-.24,y1+.92]],d,d+.42);for(const e of[-1,1])slab(F,[[c+e*.52-.12,y1-.08],[c+e*.52+.12,y1-.08],[c+e*.66+.14,y1+.62],[c+e*.66-.14,y1+.62]],d,d+.2);
  for(const e of[-1,1]){const q=c+e*(R-.2);for(const[h0,h1,x0,x1]of[[y1-1.35,y1-1.15,.06,.16],[y1-1.15,y1-.5,.16,.24],[y1-.5,y1+.1,.24,.48]])B.q(F,[q-.14,h0,d+x0],[q+.14,h0,d+x0],[q+.14,h1,d+x1],[q-.14,h1,d+x1],[0,-.3,.95]);for(const f of[-1,1])B.q(F,[q+f*.14,y1-1.35,d],[q+f*.14,y1-.5,d+.24],[q+f*.14,y1+.1,d+.48],[q+f*.14,y1+.1,d],[f,0,0],'s');LP(F,q,y1-1.45,.1,.16,.1,d)}}
// ---- the tall bay of the corner blocks: round-headed window under a hood, balcony, three little lights above
function tallBay(F,c,o={}){const w=1.1,y0=29.55,y1=36.1,T=[37.72,39.38];st();bake(()=>{B.panel(F,c-2,c-w,29.3,39.7);B.panel(F,c+w,c+2,29.3,39.7);arched(F,c,w,y0,y1,.6,.4,29.3,T[0]);B.panel(F,c-w,c+w,T[1],39.7);cheeks(F,c-w,c+w,...T,-.3,0)});
  pane(F,c-w,c+w,y0,y1,-.38,1,FRM,.6);pane(F,c-.6,c+.6,...T,-.25);sm();for(const e of[-1,1]){B.box(F,c+e*.7-.1,c+e*.7+.1,...T,-.3,.05,'flr');pane(F,c+e*.95-.15,c+e*.95+.15,...T,-.2)}
  if(low)railing(F,c-1.8,c+1.8,29.4,.62);else fine(F,()=>{hoodWin(F,c,w,y0,y1);sm();B.box(F,c-1.42,c+1.42,T[1],T[1]+.18,0,.06,'flrb');for(const e of[-1,1])B.box(F,c+e*1.27-.15,c+e*1.27+.15,T[0],T[1],0,.06,'flr');B.box(F,c-1.5,c+1.5,T[0]-.2,T[0],0,.2,'flrtb');for(const e of[-1,1])B.box(F,c+e*1.15-.12,c+e*1.15+.12,T[0]-.4,T[0]-.2,0,.14,'flrb');
    st();B.box(F,c-1.95,c+1.95,29.1,29.28,0,.78,'flrtb');for(const e of[-1.5,-.5,.5,1.5])B.box(F,c+e-.13,c+e+.13,28.72,29.1,0,.6,'flrb');railing(F,c-1.85,c+1.85,29.28,.70);const r=F.at;set(B,MAT.PLAIN,IRON);for(const e of[-1,1])B.box(F,c+e*1.85-.02,c+e*1.85+.02,29.4,30.3,0,.68,'flrt')})}
// ---- attic over a corner block: windows between hanging swags, a parapet
function attic(F,W,o={}){const L=F.L,d=-.32,y0=41.55,w=.72;bake(()=>{st();const cols=W.filter(s=>s!==o.clock).map(s=>[s,w,[[42.45,44.45]]]);holed(F,0,L,y0,45.9,cols,d);const a=.32*(F.k0>.01?F.k0:0),b=.32*(F.k1>.01?F.k1:0);B.mould(F,a,L-b,[[d,45.8],[d+.1,45.86],[d+.14,46.0],[d+.42,46.06]],{m0:F.k0,m1:F.k1});st(.74);B.mould(F,a,L-b,[[d+.42,46.06],[d+.5,46.24],[d+.5,46.3],[d+.05,46.36],[d+.05,46.8],[d+.12,46.84],[d-.6,46.9],[d-.6,46.4]],{m0:F.k0,m1:F.k1})});
  for(const s of W)if(s!==o.clock){cheeks(F,s-w,s+w,42.45,44.45,d-.25,d);pane(F,s-w,s+w,42.45,44.45,d-.24,1)}
  fine(F,()=>{for(const s of W){if(s!==o.clock){sm();for(const e of[-1,1])B.box(F,s+e*(w+.1)-.1,s+e*(w+.1)+.1,42.45,44.6,d,d+.06,'flr');B.box(F,s-w,s+w,44.45,44.6,d,d+.06,'fb');B.box(F,s-.16,s+.16,44.4,45.78,d,d+.16,'flrb');B.box(F,s-w-.3,s+w+.3,42.27,42.45,d,d+.2,'flrtb')}}
    st(.90);for(let i=0;i<=W.length;i++){const a=i?W[i-1]+.95:.9,b=i<W.length?W[i]-.95:L-.9,m=(a+b)/2;if(b-a<1)continue;swag(B,F,m-(b-a)*.24,45.5,(b-a)*.22,.50,.19,6);swag(B,F,m+(b-a)*.24,45.5,(b-a)*.22,.50,.19,6);for(let k=0;k<6;k++)LP(F,m,45.25-k*.36,.24-.02*k,.24,.26,d,k)}
    st();for(const[a,z]of[[0,.85],[L-.85,L]])bands(F,a,z,41.7,45.7,{d,x:.06})});
  if(o.clock){const s=o.clock,y=43.95;sel(F);const n=low?12:28,disc=(r,dd,c,nn)=>{set(B,MAT.PLAIN,c);const z=B.fv(F,s,y,dd,0,0,1,0,0,1),I=[];for(let i=0;i<=n;i++){const t=i/n*6.283;I.push(B.fv(F,s+Math.cos(t)*r,y+Math.sin(t)*r,dd,0,0,1,0,0,1))}for(let i=0;i<n;i++)B.tri(z,I[i],I[i+1])};
    sm();for(let i=0;i<n;i++){const t=i/n*6.283,u=(i+1)/n*6.283,V=(t,r,dd)=>[s+Math.cos(t)*r,y+Math.sin(t)*r,dd],m=(t+u)/2;for(const[r0,d0,r1,d1,k]of[[1.18,d,1.16,d+.2,1],[1.16,d+.2,.98,d+.24,0],[.98,d+.24,.86,d+.08,-.5]])B.q(F,V(t,r0,d0),V(u,r0,d0),V(u,r1,d1),V(t,r1,d1),[Math.cos(m)*k,Math.sin(m)*k,1-Math.abs(k)*.9])}
    B.emis=40;disc(.88,d+.09,[232,228,214]);B.emis=0;set(B,MAT.PLAIN,[22,22,24]);for(let i=0;i<12;i++){const t=i*.5236,c=Math.cos(t),q=Math.sin(t);B.q(F,...[[.62,-.03],[.82,-.03],[.82,.03],[.62,.03]].map(([r,k])=>[s+c*r-q*k,y+q*r+c*k,d+.1]),[0,0,1])}for(const[t,r]of[[2.3,.5],[.9,.72]]){const c=Math.cos(t),q=Math.sin(t);B.q(F,...[[-.12,-.03],[r,-.018],[r,.018],[-.12,.03]].map(([r,k])=>[s+c*r-q*k,y+q*r+c*k,d+.115]),[0,0,1])}}}
// flaming urn on a pedestal
function urn(x,y,h,k=1){B.sel(x,y,'hero');k*=1.18;st(.72);B.lathe(x,y,[[.42,0],[.42,.3],[.26,.4],[.18,.55],[.22,.66],[.44,.95],[.52,1.35],[.44,1.5],[.56,1.62],[.56,1.72],[.26,1.9],[.18,2.05],[.26,2.3],[.24,2.6],[.10,2.95],[0,3.05]].map(([r,z])=>[r*k,h+z*k]),low?6:12);if(!low){B.sel(x,y,'hi');for(let i=0;i<8;i++){const t=i*.785,F=new Frame([[x+Math.cos(t)*.45*k-Math.sin(t)*-.1,y+Math.sin(t)*.45*k+Math.cos(t)*-.1],[x+Math.cos(t)*.45*k-Math.sin(t)*.1,y+Math.sin(t)*.45*k+Math.cos(t)*.1]]);F.R=null;lump(B,F,.1,h+1.2*k,.13*k,.3*k,.12*k)}B.sel(x,y,'hero')}}
function pole(x,y,h0,h1,r=.09){B.sel(x,y,'hero');set(B,MAT.PLAIN,[228,226,218]);B.lathe(x,y,[[r,h0],[r*.9,h0+(h1-h0)*.5],[r*.5,h1],[0,h1+.02]],6);set(B,MAT.PLAIN,[206,160,64],12);B.lathe(x,y,[[0,h1],[.13,h1+.12],[0,h1+.26]],6);B.flag=0}
const insets=(F,s,d)=>F.at(s,d).slice(0,2);
// ---- bays of the Quadrant's centre: pairs of giant Ionic columns on banded blocks, trophies carved on the wall behind
function colonnadeBay(F,i,ends=''){const L=F.L,g=F.g,c=L/2,bk=-1.55,y0=32.75,top=39.62,o=.60,r=.47;sel(F);arcade(F,c,Math.min(2.05,L*.3),25.1,7,{dep:.9,col:[[40,38,36],[30,36,32],[46,40,34]][i%3]});
  bake(()=>{st(.98);B.panel(F,0,L,29.3,top,bk);B.q(F,[0,top,bk],[L,top,bk],[L,top,0],[0,top,0],[0,-1,0],'t',[.3,.3,.6,.6]);B.q(F,[0,29.34,0],[L,29.34,0],[L,29.34,bk],[0,29.34,bk],[0,1,0],'t',[1,1,.6,.6]);
    for(const[s,e]of[[0,1],[L,-1]])if(ends.includes(e>0?'a':'z'))B.q(F,[s,29.3,bk],[s,29.3,0],[s,top,0],[s,top,bk],[e,0,0],'s',[.5,.9,.9,.5]);
    for(const[a,z]of[[0,1.2],[L-1.2,L]]){st();if(low)B.m=MAT.RUSTIC;B.box(F,a,z,29.3,y0-.25,bk,-.02,a?'flt':'frt')}});
  const q=1.05,a=c-q*1.5-.2;for(let k=0;k<3;k++)pane(F,a+k*(q+.2),a+k*(q+.2)+q,29.75,32.0,bk+.05);for(const s of[1.55,L-1.55])pane(F,s-.28,s+.28,34.1,35.6,bk+.04);
  for(const s of[o,L-o])column1(F,s,-.58,r,y0,top);
  fine(F,()=>{st();for(const s of[o,L-o])for(let k=0;k<4;k++){const y=29.42+k*.78;B.box(F,s-.64,s+.64,y,y+.44,-1.3,.10,'flrtb')}sm();B.box(F,a-.2,a+3*q+.6,32.0,32.3,bk,bk+.2,'flrtb');for(let k=0;k<4;k++)B.box(F,a-.2+k*(q+.2),a+k*(q+.2),29.6,32.0,bk,bk+.16,'flr');
    B.mould(F,0,L,[[bk,32.6],[bk+.14,32.66],[bk+.14,32.82],[bk,32.86]],{m0:EP,m1:EP});
    // a trophy: shield, helm, crossed standards and a fall of leaves
    st(.93);LP(F,c,36.1,.62,.80,.28,bk);LP(F,c,36.1,.36,.5,.14,bk+.26);LP(F,c,37.35,.34,.36,.34,bk);LP(F,c,37.75,.14,.30,.2,bk+.1);for(const e of[-1,1]){LP(F,c+e*.78,36.9,.14,1.05,.16,bk,-e*.75);LP(F,c+e*.95,35.6,.16,.9,.16,bk,e*.55);LP(F,c+e*.62,37.5,.30,.16,.22,bk,e*.5);for(let k=0;k<4;k++)LP(F,c+e*(.5-.09*k),34.95-k*.32,.18,.17,.20,bk,e*.5)}for(let k=0;k<5;k++)LP(F,c,35.0-k*.36,.17,.22,.24,bk,k);
    set(B,MAT.PLAIN,[200,196,184]);for(const y of[29.85,30.3])B.box(F,0,L,y,y+.04,.02,.06,'ftb')});
  string(F);cornice(F,0,L);roofs(F);for(const k of[0,1])dormer(F,L*(.27+.46*k),{ped:(i*2+k)%2});if(!low)dormer(F,c,{w:.7,y0:44.4,y1:45.5,d:-2.1,ped:1,back:-4})}
// ---- the rusticated pavilion at each end of the colonnade, with its niche window under a ring of wedges
function pavilionBay(F){const L=F.L,c=L/2,w=.78;sel(F);arcade(F,c,1.8,25.1,7,{dep:.9});bake(()=>{st();if(low)B.m=MAT.RUSTIC;B.panel(F,0,c-2.05,29.3,39.7);B.panel(F,c+2.05,L,29.3,39.7);B.panel(F,c-2.05,c+2.05,32.25,33.0);B.panel(F,c-2.05,c-w,33,35.6);B.panel(F,c+w,c+2.05,33,35.6);B.panel(F,c-2.05,c-w,35.6,39.7);B.panel(F,c+w,c+2.05,35.6,39.7);st();arched(F,c,w,35.9,38.3,w,.5,35.6,39.7);cheeks(F,c-w,c+w,33.0,35.6,-.5,0);B.box(F,c-2.05,c+2.05,29.3,29.7,-.3,0,'ft')});
  pane(F,c-w,c+w,33.0,35.6,-.48);pane(F,c-w,c+w,35.9,38.3,-.48,10,[60,60,62],w);for(let k=0;k<3;k++)pane(F,c-1.8+k*1.25,c-1.8+k*1.25+1.1,29.7,32.25,-.28);
  if(low)railing(F,c-1.9,c+1.9,29.5,.6);else fine(F,()=>{st();bands(F,0,c-2.05,29.4,39.6,{m1:1});bands(F,c+2.05,L,29.4,39.6,{m0:1});bands(F,c-2.05,c-w-.1,33.1,37.4,{m1:1});bands(F,c+w+.1,c+2.05,33.1,37.4,{m0:1});wedges(F,c,w,37.52,39.5,c-2.05,c+2.05,3,{x:.14});sm();for(const s of[-1.92,-.625,.625,1.92])B.box(F,c+s-.13,c+s+.13,29.7,32.25,-.28,.02,'flr');B.mould(F,c-2.1,c+2.1,[[0,32.2],[.12,32.28],[.3,32.4],[.32,32.5],[0,32.56]],{m0:EP,m1:EP});
    st();B.box(F,c-1.95,c+1.95,29.0,29.22,0,.85,'flrtb');for(const e of[-1.4,-.5,.5,1.4]){B.box(F,c+e-.15,c+e+.15,28.3,29.0,0,.42,'flrb');B.box(F,c+e-.15,c+e+.15,28.65,29.0,.42,.72,'flrb')}railing(F,c-1.88,c+1.88,29.22,.78);B.box(F,c-1.4,c+1.4,32.7,32.9,0,.6,'flrtb');railing(F,c-1.35,c+1.35,32.9,.54,.95)});
  string(F);cornice(F,0,L,{x:.08});roofs(F);dormer(F,c-1.5,{});dormer(F,c+1.5,{ped:1})}
// ---- one tall bay between channelled piers: the returns of the corner blocks
function cornerBay(F,o={}){const L=F.L,c=L/2,r=Math.min(2.3,L*.25);sel(F);arcade(F,c,r,25.2,8,{dep:.8,m0:F.k0>.3?F.k0:EP,m1:F.k1>.3?F.k1:EP});bake(()=>{st();B.panel(F,0,c-2,29.3,39.7);B.panel(F,c+2,L,29.3,39.7)});tallBay(F,c);
  fine(F,()=>{st();const p=Math.max(.6,c-2.35-.5);bands(F,0,p,29.4,39.6,{x:.06,m0:F.k0>.3?F.k0:EP});bands(F,L-p,L,29.4,39.6,{x:.06,m1:F.k1>.3?F.k1:EP})});
  string(F);cornice(F,0,L,{dent:1});if(o.attic)attic(F,[c]);else{roofs(F);dormer(F,c,{w:.8})}}
// ---- a front of three tall bays to the Circus. open: the arches give on to a covered walk
function tripleFront(F,o={}){const L=F.L,k=L/22,X=[4.7,10.95,17.2].map(v=>v*k),e=[0,7.82*k,14.08*k,L],g=F.g;sel(F);
  X.forEach((c,i)=>arcade(F,c,2.33*k,25.25,8,{a:e[i],z:e[i+1],dep:o.open?1.1:.55,fill:o.open?0:1,m0:i?EP:F.k0,m1:i<2?EP:F.k1}));
  bake(()=>{st();let s=0;for(const c of X){B.panel(F,s,c-2,29.3,39.7);s=c+2}B.panel(F,s,L,29.3,39.7)});X.forEach(c=>tallBay(F,c));
  if(o.open){const d=-4.9;bake(()=>{sm(.92);B.q(F,[.8,28.3,-1.1],[L-.8,28.3,-1.1],[L-.8,28.3,d],[.8,28.3,d],[0,-1,0],'t',[.5,.5,.35,.35]);B.panel(F,.8,L-.8,25.9,28.4,d);for(const s of[.8,L-.8]){const e=s<2?1:-1;B.q(F,[s,g-.3,-1.1],[s,g-.3,d],[s,28.4,d],[s,28.4,-1.1],[e,0,0],'s',[.7,.5,.4,.5])}st(.9);let s=.8;for(const c of[...X,L-.8+2.33*k]){const z=Math.min(L-.8,c-2.33*k);B.q(F,[s,g-.3,-1.1],[z,g-.3,-1.1],[z,28.4,-1.1],[s,28.4,-1.1],[0,0,-1]);s=c+2.33*k}for(const c of X)B.q(F,[c-2.33*k,27.6,-1.1],[c+2.33*k,27.6,-1.1],[c+2.33*k,28.4,-1.1],[c-2.33*k,28.4,-1.1],[0,0,-1]);set(B,MAT.YORK,[170,162,148]);B.q(F,[.8,g+.03,0],[L-.8,g+.03,0],[L-.8,g+.03,d],[.8,g+.03,d],[0,1,0],'t',[.9,.9,.5,.5])});
    st();for(let i=0;i<=3;i++){const s=i<3?X[i]-2.9*k:L-1.4;B.box(F,s-.45,s+.45,g,25.9,d,d+.2,'flr')}X.forEach(c=>shopWindow(F,c-2.3*k,c+2.3*k,g,25.9,d+.05,{c:[44,40,34]}));ctx.glow.push([...insets(F,L/2,-2.5),25.5,1])}
  fine(F,()=>{st();for(const[a,z,m0,m1]of[[1.35*k,2.3*k],[7.05*k,8.55*k],[13.3*k,14.85*k],[19.6*k,20.6*k]])bands(F,a,z,29.4,39.6,{x:.05,m0:1,m1:1});for(const[a,m]of[[0,0],[L-.42,1]])bands(F,a,a+.42,29.4,39.6,{x:.05,m0:m?1:F.k0,m1:m?F.k1:1});
    // round-ended sunk panel in each corner pier, drawn by its raised edge
    for(const c of[.88*k,L-.88*k]){st(.9);for(const q of[-1,1])B.box(F,c+q*.38-.03,c+q*.38+.03,30.6,38.4,0,.05,'flr');for(const[y,q]of[[38.4,1],[30.6,-1]])for(let i=0;i<6;i++){const t=i/6*3.1416,u=(i+1)/6*3.1416,V=(t,r)=>[c+Math.cos(t)*r,y+q*Math.sin(t)*r,.05];B.q(F,V(t,.35),V(u,.35),V(u,.41),V(t,.41),[0,0,1])}}});
  string(F);cornice(F,0,L,{dent:1});
  if(o.text){const t=ctx.txt(o.text,'serif');if(t){const h=.62,w=Math.min(L*.5,t.w/64*h);sign(B,F,L/2-w/2,L/2+w/2,39.98,39.98+h,.075,t,[40,37,33])}}
  const W=[3.0,6.95,10.95,14.95,18.9].map(v=>v*k);attic(F,W,{clock:o.clock?W[2]:0})}
// the hipped roof of a corner block, its bell domes and round dormers
function bell(x,y,h,k=1){B.sel(x,y,'hero');set(B,MAT.LEAD,[138,142,144]);const pr=[[2.35,-3.4],[2.35,0],[2.28,.5],[2.05,1.5],[1.78,2.6],[1.72,3.1],[1.98,3.16],[1.98,3.34],[1.74,3.42],[1.72,3.9],[1.58,4.6],[1.22,5.3],[.7,5.75],[.3,5.95]].map(([r,z])=>[r*k,h+z*k]);B.lathe(x,y,pr,low?8:16);set(B,MAT.PLAIN,[92,84,66]);B.lathe(x,y,[[.34,5.9],[.34,6.3],[.5,6.4],[.5,6.55],[.2,6.65],[.18,6.9],[.38,7.2],[.40,7.6],[.28,8.1],[0,8.4]].map(([r,z])=>[r*k,h+z*k]),8)}
function oeil(F,c,y){sel(F);const d=-2.2,n=low?8:16;set(B,MAT.LEAD,[112,114,112]);B.box(F,c-1,c+1,46.9,y-.35,-4.4,d,'flr');const E=(t,r)=>[c+Math.cos(t)*r*.86,y+Math.sin(t)*r,d+.1];for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,m=(a+b)/2,N=[Math.cos(m),Math.sin(m),0];B.q(F,E(a,.66),E(b,.66),E(b,1.02),E(a,1.02),[0,0,1]);const P=(t,r,dd)=>[c+Math.cos(t)*r*.86,y+Math.sin(t)*r,dd];B.q(F,P(a,1.02,d+.1),P(b,1.02,d+.1),P(b,1.02,-4.4),P(a,1.02,-4.4),N,'t')}B.M0=0;glass(B,F,c-.57,c+.57,y-.66,y+.66,d+.02,10,seed(),FRM,{arch:.66});
  for(const e of[-1,1])slab(F,[[c+e*.85,46.95],[c+e*1.7,46.95],[c+e*1.05,y-.1]],-2.8,d+.06)}
// ================================================================ setting out
const len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),turnK=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]];return Math.tan(Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1])/2)||EP};
// a smooth line through the surveyed corners, so that each bay stands on its own facet of the curve
function smooth(P){const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],l=len(b,c),ta=i?l/(len(a,b)+l):1,tb=i<P.length-2?l/(len(c,d)+l):1,m0=i?[0,1].map(k=>(c[k]-a[k])*ta):[c[0]-b[0],c[1]-b[1]],m1=i<P.length-2?[0,1].map(k=>(d[k]-b[k])*tb):[c[0]-b[0],c[1]-b[1]];for(let j=0;j<24;j++){const t=j/24,t2=t*t,t3=t2*t;o.push([0,1].map(k=>(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m0[k]+(-2*t3+3*t2)*c[k]+(t3-t2)*m1[k]))}}o.push(P[P.length-1]);return o}
function setOut(P,legs){const Q=smooth(P),S=[0];for(let i=1;i<Q.length;i++)S.push(S[i-1]+len(Q[i-1],Q[i]));const at=s=>{let i=1;while(i<Q.length-1&&S[i]<s)i++;const t=(s-S[i-1])/(S[i]-S[i-1]||1);return[0,1].map(k=>Q[i-1][k]+(Q[i][k]-Q[i-1][k])*t)},near=p=>{let b=0,d=1e9;Q.forEach((q,i)=>{const e=len(q,p);if(e<d){d=e;b=i}});return S[b]};
  const T=[];let s=0;for(const[to,bays]of legs){const e=to?near(to):S[S.length-1];let W=bays;if(bays==='shops'){const n=Math.max(1,Math.round((e-s)/7.3));W=Array.from({length:n},()=>['shop',1])}const sum=W.reduce((a,w)=>a+w[1],0),u=(e-s)/sum;for(const w of W){const z=s+w[1]*u;T.push([w[0],at(s),at(z)]);s=z}s=e}return T}
function run(T,o={}){const{GH}=ctx;T.forEach(([t,a,b],i)=>{const k0=i?turnK(T[i-1][1],a,b):o.k0||EP,k1=i<T.length-1?turnK(a,b,T[i+1][2]):o.k1||EP,F=wall(a,b,0,47,k0,k1),q=F.at(F.L/2,1);F.g=GH(q[0],q[1]);if(F.R)F.R.y0=F.g-.8;{const e=[F.at(0,-1.2),F.at(0,.5),F.at(F.L,.5),F.at(F.L,-1.2)];if(t!=='air')pave(e.map(v=>v.slice(0,2)))}SD=i*37+(o.sd||5)&255;
  ({shop:()=>shopBay(F,i),arch:()=>archBay(F,i),gate:()=>gateBay(F,{win:1}),air:()=>gateBay(F,{open:8.6}),col:()=>colonnadeBay(F,i,(T[i-1]?.[0]==='col'?'':'a')+(T[i+1]?.[0]==='col'?'':'z')),pav:()=>pavilionBay(F),tall:()=>cornerBay(F),tallA:()=>cornerBay(F,{attic:1})})[t]()})}
const Q1=[-859.5,-4.1],Q2=[-870.05,15.2],F5=[-879.2,38.9],F6=[-877.6,36.3],F7=[-859.35,45.87],F8=[-863.9,55.0];
const SOUTH=[Q2,[-888.9,7.9],[-905.3,2.0],[-913.7,-.3],[-931.3,-3.2],[-938.5,-3.9],[-953.8,-5.1],[-967.1,-4.8],[-984.2,-2.9],[-999.5,.7],[-1015.6,5.0],[-1031.1,10.8],[-1046.1,17.6],[-1053.4,21.6],[-1066.3,29.8],[-1078.3,39.5],[-1093.8,56.6]],
  NORTH=[[-1061.6,57.7],[-1048.0,48.3],[-1023.5,33.9],[-1010.6,28.9],[-994.6,24.3],[-982.6,21.4],[-966.5,20.3],[-952,19.8],[-928.3,23.3],[-911,26.9],[-897,31.8],F5];
// the block behind a corner front, above the cornice: returns, back and roof
function crown(P,o={}){ // P: four corners, the front being P0-P1, outward to the right of travel
  const k=i=>turnK(P[(i+3)%4],P[i],P[(i+1)%4]);for(let i=0;i<4;i++){const F=wall(P[i],P[(i+1)%4],41.3,50,k(i),k((i+1)%4));sel(F);if(o.plain.includes(i))bake(()=>{st(.97);B.panel(F,0,F.L,41.3,46.4,-.32);B.mould(F,0,F.L,[[-.32,46.3],[.12,46.36],[-.2,46.44],[-.2,46.84],[-.9,46.9]],{m0:F.k0,m1:F.k1})});
    roofs(F,{y:46.85,rise:o.rise??3.4,run:3.2,dep:4.9,x:-.2,...{}})}}
function quadrant(){
  // south side, from the Circus westward
  run(setOut(SOUTH,[[[-879.0,11.75],[['tallA',9.6]]],[[-929.7,-3.0],'shops'],[[-939.9,-4.1],[['air',10.2]]],[[-1000.3,.9],[['pav',6.4],...Array.from({length:6},()=>['col',7]),['pav',6.4],['col',6.6]]],[[-1054.7,22.5],'shops'],[[-1064.9,28.9],[['gate',10.2]]],[[-1086.9,48.9],'shops'],[null,[['gate',10.2]]]]),{k0:turnK(Q1,Q2,SOUTH[1]),k1:turnK(SOUTH[15],SOUTH[16],[-1099,58.9])});
  run([['tall',[-1093.8,56.6],[-1099,58.9]],['tall',[-1099,58.9],[-1109.4,55.5]]],{k0:turnK(SOUTH[15],SOUTH[16],[-1099,58.9]),sd:77});
  // north side, from the upper end back to the County Fire Office
  run([['tall',[-1060.7,65.7],NORTH[0]]],{k1:turnK([-1060.7,65.7],NORTH[0],NORTH[1]),sd:60});
  run(setOut(NORTH,[[[-1053.2,52.1],[['gate',10.2]]],[[-1034.2,40.0],'shops'],[[-1025.0,34.7],[['gate',10]]],[[-957.1,19.9],'shops'],[[-946.9,20.3],[['air',10.2]]],[null,'shops']]),{k0:turnK([-1060.7,65.7],NORTH[0],NORTH[1]),sd:31});
  // banded stacks along both ridges
  for(const[x,y,a]of[[-941.5,-11,.05],[-962,-11.3,0],[-983,-9.5,-.1],[-1003,-5.5,-.25],[-1030,3.6,-.4],[-1064,22,-.6],[-1083,36,-.8],[-900,-3.5,.33],[-1037,49,-.5],[-1012,36,-.33],[-985,28.5,-.12],[-960,27,0]])stack(x,y,Math.cos(a),Math.sin(a),2.7,1.5,45.3,57.3,0)}
function corners(){const{GH,statues:S,D}=ctx;
  for(const i of[24930,24951,24944,24934]){const b=D.b.find(b=>b.i===i),P=[];for(let k=0;k<b.p.length;k+=2)P.push([b.p[k]/100,b.p[k+1]/100]);pave(P,.012)}
  pave([[-859.3,-4.6],[-858.9,-3.9],[-870.9,17.2],[-872.5,15.5]]);pave([[-880,38.5],[-877.6,35.7],[-858.7,45.4],[-863.2,55.6],[-866,54]]);pave([[-952.5,19.5],[-947,19.6],[-946.6,31],[-952.8,30.5]]);pave([[-804.9,48.3],[-805.5,45.1],[-804.3,43.5],[-803,43.1],[-764,41.6],[-764.3,43.6],[-795,44.5],[-798.1,48],[-781.5,87.4],[-787.8,87.5]],.016);
  // the south corner block: front to the Circus and its return to Piccadilly
  const W0=[-918.9,-34.4],u=[(W0[0]-Q1[0])/len(W0,Q1),(W0[1]-Q1[1])/len(W0,Q1)],P1=[Q1[0]+u[0]*9.6,Q1[1]+u[1]*9.6],F=wall(Q1,Q2,GH(-863,7),47,turnK(W0,Q1,Q2),turnK(Q1,Q2,SOUTH[1]));SD=9;tripleFront(F);
  run([...Array.from({length:9},(_,i)=>{const a=9.6+(8-i)*(len(W0,Q1)-9.6)/9,z=a+(len(W0,Q1)-9.6)/9;return['arch',[Q1[0]+u[0]*z,Q1[1]+u[1]*z],[Q1[0]+u[0]*a,Q1[1]+u[1]*a]]}),['tallA',P1,Q1]],{k1:turnK(W0,Q1,Q2),sd:91});
  const sd=SOUTH[1],v=[(sd[0]-Q2[0])/len(sd,Q2),(sd[1]-Q2[1])/len(sd,Q2)],P2=[Q2[0]+v[0]*9.6,Q2[1]+v[1]*9.6];crown([Q1,Q2,P2,P1],{plain:[2],rise:2.3});
  for(const s of[3.7,17.3])bell(...insets(F,s,-7.1),49.6,.94);for(const s of[6.95,11.05,15.2])oeil(F,s,48.75);for(const s of[.75,F.L-.75])urn(...insets(F,s,-.75),46.9);pole(...insets(F,10.95,-2.2),47,57.5);
  // the County Fire Office: covered walk below, clock and Britannia above, green dome behind
  const G=wall(F6,F7,GH(-870,37.5),47,1,turnK(F6,F7,F8));SD=33;tripleFront(G,{open:1,clock:1,text:'COUNTY FIRE OFFICE'});
  const t=[(F7[0]-F6[0])/G.L,(F7[1]-F6[1])/G.L],n=[t[1],-t[0]],inn=(p,d)=>[p[0]-n[0]*d,p[1]-n[1]*d],R1=inn(F7,10.2),R0=inn(F6,10.2);
  const E=wall(F7,R1,GH(-858,51),47,1,1);SD=51;cornerBay(E,{attic:1});bake(()=>{const W=wall(inn(F6,3.1),F6,G.g,47,EP,1);sel(W);st();if(low)B.m=MAT.RUSTIC;B.panel(W,0,W.L,G.g-.5,39.7);fine(W,()=>{st();bands(W,0,W.L,G.g,28.8,{m1:1});bands(W,0,W.L,29.4,39.6,{m1:1})});string(W);cornice(W,0,W.L);const X=wall(R1,F8,G.g,42);sel(X);st();B.panel(X,0,X.L,G.g-.5,41.5)});
  crown([F6,F7,R1,R0],{plain:[2,3],rise:1.2});const DK=1.065,back=(q,k)=>[-815.6+(q[0]+815.6)*k,31.2+(q[1]-31.2)*k],U=P=>P.map(([r,h])=>[r*DK,22.05+(h-22.05)*DK]),a=back(insets(G,10.6,-10),DK);bake(()=>{B.sel(...a,'hero');st();B.lathe(...a,U([[5.3,40],[5.3,51.4],[5.5,51.5],[5.55,51.8],[5.2,51.95],[5.15,52.9],[5.45,53.05],[5.5,53.3]]),low?16:36);set(B,MAT.PLAIN,COPPER);B.lathe(...a,U([[5.45,53.3],[5.25,53.55],[5.0,54.4],[4.4,55.6],[3.5,56.6],[2.35,57.35],[1.1,57.75],[1.0,57.8]]),low?16:36)});
  if(!low){B.sel(...a,'hi');set(B,MAT.PLAIN,COPPER.map(v=>v*.86));for(let i=0;i<24;i++){const t=i*Math.PI/12,c=Math.cos(t),s=Math.sin(t),P=U([[5.25,53.55],[5.0,54.4],[4.4,55.6],[3.5,56.6],[2.35,57.35]]);for(let k=0;k<4;k++){const[r0,h0]=P[k],[r1,h1]=P[k+1],V=(r,h,w)=>B.v(a[0]+c*(r+.06)-s*w,a[1]+s*(r+.06)+c*w,h+.05,c*.7,s*.7,.7,0,0,1/2048,1/2048,1),q=[V(r0,h0,-.06),V(r0,h0,.06),V(r1,h1,.05),V(r1,h1,-.05)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}B.sel(...a,'hero')}
  set(B,MAT.PLAIN,COPPER);B.lathe(...a,U([[1.05,57.7],[.7,58.0],[.5,58.4],[.8,58.5],[.8,58.7],[.3,58.8]]),10);set(B,MAT.PLAIN,[176,132,66],12);B.lathe(...a,U([[.25,58.7],[.5,59.1],[.55,59.5],[.36,60.0],[0,60.5]]),10);B.flag=0;
  for(const s of[.75,G.L-.75])urn(...insets(G,s,-.75),46.9);urn(...insets(E,E.L-.8,-.75),46.9);for(const s of[6.9,14.4])pole(...insets(G,s,-1.0),47,53.6,.07);{const q=back(insets(E,8.7,-1.5),1.09);stack(...q,E.tx,E.ty,2.9,2.0,41.5,61.3,0)}
  // Britannia's pedestal, swept up at the sides
  sel(G);bake(()=>{const c=G.L/2,V=[[c-3.2,46.85],[c+3.2,46.85],[c+2.75,47.6],[c+2.5,48.7],[c-2.5,48.7],[c-2.75,47.6]];st();slab(G,V,-1.6,-.25);B.box(G,c-2.62,c+2.62,48.55,48.75,-1.7,-.1,'flrtb')});
  {const q=insets(G,G.L/2,-.95);S.push({k:'circbrit',fig:1,x:q[0],y:q[1],h:48.74,hd:Math.atan2(G.nx,G.ny)*180/Math.PI,s:1.6,look:LOOK_S})}}
// ================================================================ the great curved screen
// one slow picture on it, made here: evening over hills and water. u along, v up, both 0..1
function picture(u,v){const mix=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*Math.max(0,Math.min(1,t))),ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},w=(f,p)=>Math.sin(u*f+p);
  const hz=.36,sky=y=>y<.16?mix([255,196,132],[246,150,120],y/.16):y<.38?mix([246,150,120],[150,116,166],(y-.16)/.22):mix([150,116,166],[34,58,120],(y-.38)/.45);
  const sx=.66,sun=(y,k)=>{const dx=(u-sx)*2.35,d=Math.hypot(dx,(y-.135)*k);return[ss(.10,.06,d),Math.exp(-d*d*22)]};
  if(v>=hz){const y=v-hz;let c=sky(y+.02*w(7,1));const[a,b]=sun(y,1);c=mix(c,[255,214,150],b*.75);c=mix(c,[255,244,214],a);const cl=ss(.2,.95,.5+.5*Math.sin(u*6+y*22+1.1*w(3,2)))*ss(.16,.28,y)*ss(.52,.36,y);c=mix(c,[244,150,140],cl*.55);
    const h=[[.215+.085*w(7,.4)+.03*w(13,2),[112,92,148]],[.125+.065*w(5.3,2.6)+.022*w(11,.7),[70,66,124]],[.05+.06*w(4.4,4.2)+.014*w(12,3),[30,42,88]]];for(const[t,k]of h)c=mix(c,mix(k,[214,140,128],.28*Math.exp(-9*(u-sx)*(u-sx))),ss(t+.014,t-.014,y));return c}
  const y=(hz-v)*.95,r=1+.5*y;let c=mix(sky(y*.8),[22,40,86],.28+y*.9);c=mix(c,[44,54,100],ss(.055+.03*w(5,4.2),.02,y)*.8);const rip=.5+.5*Math.sin(v*62+1.4*w(7,0));c=mix(c,[255,206,140],Math.exp(-(((u-sx)*2.35/(.05+.35*y))**2))*(.35+.55*rip)*r*.8);c=mix(c,[16,30,70],.18*rip);
  const bank=ss(.10+.05*w(3.1,1.2)+.008*w(11,0),.05+.05*w(3.1,1.2)+.008*w(11,0),v);return mix(c,[12,22,44],bank)}
function screen(){const{GH}=ctx,P=[[-856.5,59.1],[-834.6,50.15],[-832.0,49.25],[-828.9,48.8],[-825.9,49.2],[-823.2,50.5],[-820.9,52.3],[-818.9,54.7],[-817.3,57.6]],flatEnd=len(P[0],P[1]),y0=26.15,y1=44.75,cut=[P[0],P[1]];
  const F=new Frame([P[0],...smooth(P.slice(1)).filter((_,i)=>i%(low?24:12)===0)],1,EP);F.R=null;const L=F.L,D=.75,g=GH(-838,47.5);sel(F,'hero',L*.6);
  // the lit face: its colours are carried by a fine net of points
  const nu=low?56:84,nv=low?22:34,I=[];B.flag=6;B.emis=72;B.m=MAT.PLAIN;B.ao=1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const s=.3+(L-.6)*i/nu,h=y0+.3+(y1-y0-.6)*j/nv;B.c=picture(i/nu,j/nv);I.push(B.fv(F,s,h,D,0,0,1,s,h,1))}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;B.tri(I[a],I[a+1],I[a+nu+2]);B.tri(I[a],I[a+nu+2],I[a+nu+1])}B.flag=0;B.emis=0;
  set(B,MAT.PLAIN,[20,20,22]);bake(()=>{B.box(F,0,L,y0,y0+.32,0,D+.12,'flrtb');B.box(F,0,L,y1-.32,y1,-.6,D+.12,'flrtb');for(const s of[0,L-.3])B.box(F,s,s+.3,y0,y1,0,D+.12,'flr')});
  for(const t of[.1,.3,.5,.7,.9]){const q=F.at(L*t,D+3);ctx.glow.push([q[0],q[1],31,1.6],[q[0],q[1],24,1.1])}
  // below it: plate-glass shops along the straight, painted arches round the curve
  const S=new Frame([P[0],P[1]],1,EP);S.R=null;S.g=g;st();bake(()=>{B.panel(S,0,S.L,25.5,y0+.1)});const n=3,w=(S.L-.5)/n;for(let i=0;i<n;i++){const a=.4+i*w,z=a+w-.5;st();B.box(S,a-.4,a,g-.5,25.5,-.6,0,'flr');shopWindow(S,a,z,g,25.5,-.3,{c:[[30,42,58],[34,36,40],[40,34,34]][i],fas:.95})}st();B.box(S,S.L-.5,S.L,g-.5,25.5,-.6,0,'flr');
  const C=smooth(P.slice(1)),T=[0];for(let i=1;i<C.length;i++)T.push(T[i-1]+len(C[i-1],C[i]));const m=6,pt=s=>{let i=1;while(i<C.length-1&&T[i]<s)i++;const t=(s-T[i-1])/(T[i]-T[i-1]);return[0,1].map(k=>C[i-1][k]+(C[i][k]-C[i-1][k])*t)},Q=Array.from({length:m+1},(_,i)=>pt(T[T.length-1]*i/m));
  const was=stone;stone=[226,222,210];for(let i=0;i<m;i++){const A=wall(Q[i],Q[i+1],g,27,i?turnK(Q[i-1],Q[i],Q[i+1]):EP,i<m-1?turnK(Q[i],Q[i+1],Q[i+2]):EP),c=A.L/2,r=Math.min(1.35,A.L*.34);sel(A);bake(()=>{sm();B.panel(A,0,c-r,g-.5,25.7);B.panel(A,c+r,A.L,g-.5,25.7);arched(A,c,r,g-.3,g+3.1+r,r,.4,g-.3,25.7)});sm();B.mould(A,0,A.L,[[0,25.55],[.1,25.6],[.14,25.75],[.42,25.84],[.46,26.05],[0,26.1]],{m0:A.k0,m1:A.k1});
    pane(A,c-r,c+r,g+3.1,g+3.1+r,-.38,3,DARKS,r);shopWindow(A,c-r,c+r,g,g+3.1,-.36,{fas:.5});fine(A,()=>{sm();B.box(A,c-.16,c+.16,g+3.0+r,g+3.55+r,0,.16,'flrb');for(const e of[-1,1])B.box(A,c+e*(r+.14)-.14,c+e*(r+.14)+.14,g,g+3.1,0,.07,'flr');for(const s of[.16,A.L-.16])B.box(A,s-.16,s+.16,g,25.5,0,.12,'flr')})}
  stone=was;
  // the building's back and top behind the screen
  st(.9);bake(()=>{const q=F.at(L,0),e=[-813.4,70];for(const[u,v]of[[[q[0],q[1]],e],[[-854.31,73.36],P[0]]]){const X=wall(u,v,g,45);sel(X);const c=[2,5.2,8.4,11.6].filter(v=>v<X.L-1.2).map(v=>[v,.75,[[27.2,30.2],[31.6,34.4],[35.8,38.4],[39.8,42]]]);if(low)B.panel(X,0,X.L,g-.5,44.5);else holed(X,0,X.L,g-.5,44.5,c);for(const[s,w,H]of c)for(const[a,b]of H){if(!low)cheeks(X,s-w,s+w,a,b,-.25,0);pane(X,s-w,s+w,a,b,low?.02:-.24)}st();B.mould(X,0,X.L,[[0,25.55],[.14,25.7],[.3,25.85],[.3,26.05],[0,26.1]],{m0:EP,m1:EP});B.mould(X,0,X.L,[[0,43.2],[.1,43.4],[.5,43.6],[.55,43.9],[0,44]],{m0:EP,m1:EP});}set(B,MAT.LEAD,LEADC);B.poly([...C,e,[-821.4,73.4],[-854.3,73.4],P[0]],[],44.3,1,ctx.triF)})}
// ================================================================ the London Pavilion
function pavilionFront(){const{GH,statues:S}=ctx,was=stone;stone=[216,201,176];const g=GH(-784,39.5),y0=25.9;
  const WN=[-782.0,86.9],C1=[-798.95,47.9],CC=[-800.7,43.8],C2=[-795.9,43.45],A=C2,Z=[-764.2,42.1],arcOf=(a,c,b)=>Array.from({length:low?4:9},(_,i,n=low?3:8)=>{const u=i/n;return[0,1].map(k=>(1-u)*(1-u)*a[k]+2*u*(1-u)*c[k]+u*u*b[k])});
  const ent=(G,x=0,dn=1)=>{sm();bake(()=>{B.mould(G,0,G.L,[[x,34.95],[x+.06,35.0],[x+.06,35.3],[x+.1,35.34],[x,35.4],[x,35.85],[x+.14,35.95],[x+.16,36.1],[x+.7,36.16]],{m0:G.k0,m1:G.k1});st(.84);B.mould(G,0,G.L,[[x+.7,36.16],[x+.74,36.4],[x+.84,36.6],[x+.84,36.68],[x-.2,36.74]],{m0:G.k0,m1:G.k1})});if(dn)fine(G,()=>{sm();const n=Math.round(G.L/.5);for(let i=0;i<n;i++){const c=(i+.5)*G.L/n;B.box(G,c-.11,c+.11,35.95,36.16,x+.14,x+.6,'flrb',.85)}})},
  lowr=G=>{sm();bake(()=>B.mould(G,0,G.L,[[0,24.35],[.1,24.4],[.12,24.55],[.4,24.62],[.46,24.85],[-.1,24.9]],{m0:G.k0,m1:G.k1}))},
  // attic, green slate roof with a lead roll, and the iron cresting
  par=(G,x=0)=>{sm();const m={m0:G.k0,m1:G.k1};bake(()=>{B.panel(G,0,G.L,36.7,39.2,x-.05);B.mould(G,0,G.L,[[x-.05,39.1],[x+.12,39.2],[x+.2,39.45]],m);st(.8);B.mould(G,0,G.L,[[x+.2,39.45],[x+.2,39.6],[x-.6,39.65]],m);set(B,MAT.SLATE,[96,104,92]);B.mould(G,0,G.L,[[x-.5,39.6],[x-.95,41.3],[x-1.75,43.0]],m);set(B,MAT.LEAD,[150,158,160]);B.mould(G,0,G.L,[[x-1.7,42.95],[x-1.55,43.1],[x-1.6,43.4],[x-1.9,43.5],[x-7.5,43.9]],m)});
    if(low)return;fine(G,()=>{set(B,MAT.PLAIN,IRON);const n=Math.max(1,Math.round(G.L/1.5));for(let i=0;i<n;i++){const c=(i+.5)*G.L/n;B.box(G,c-.03,c+.03,43.4,44.75,x-1.75,x-1.7,'flr')}for(const h of[43.55,44.35])B.box(G,0,G.L,h,h+.05,x-1.75,x-1.7,'ftb');bars(G,0,G.L,43.5,x-1.72,.9)})};
  const pedestal=(F,s,k)=>{sm();B.box(F,s-.62,s+.62,24.9,25.9,0,.98,'flrt');if(k){if(!low)sel(F,'hi',s);column(B,F,s,.48,.43,26.0,35.0,{order:'cor',seg:low?7:12})}else B.box(F,s-.45,s+.45,25.9,35,0,.2,'flr');sel(F)};
  const face=(A,Z,nb,p0,p1,st0)=>{const F=wall(A,Z,g,41,.05,.05),L=F.L,w=(L-3.2)/nb,X=Array.from({length:nb},(_,i)=>1.6+w*(i+.5));sel(F);
  bake(()=>{st();if(low)B.m=MAT.RUSTIC;B.panel(F,0,L,24.1,24.4);let s=0;for(const c of X){B.panel(F,s,c-1.35,g-.5,24.1);s=c+1.35}B.panel(F,s,L,g-.5,24.1);for(const c of X)arched(F,c,1.35,g-.2,24.0,1.35,.6,g-.2,24.1);
    sm();s=0;for(const c of X){B.panel(F,s,c-1.0,24.9,35);s=c+1.0;arched(F,c,1.0,y0,30.3,1.0,.3,24.9,32.5);B.panel(F,c-1,c+1,34.2,35);cheeks(F,c-1,c+1,32.5,34.2,-.25,0)}B.panel(F,s,L,24.9,35)});
  X.forEach((c,i)=>{shopWindow(F,c-1.35,c+1.35,g,22.65,-.5,{fas:.5,c:[[50,26,30],[30,30,34],[36,44,40]][i%3]});pane(F,c-1.35,c+1.35,22.65,24.0,-.52,3,DARKS,1.35);pane(F,c-1,c+1,y0,30.3,-.28,1,FRM,1);pane(F,c-1,c+1,32.5,34.2,-.23,0);
    fine(F,()=>{sm();for(const e of[-1,1]){B.box(F,c+e*1.14-.14,c+e*1.14+.14,25.9,29.3,0,.1,'flr');B.box(F,c+e*1.14-.18,c+e*1.14+.18,29.3,29.5,0,.16,'flrtb')}for(let k=0;k<8;k++){const t=Math.PI*k/8,u=Math.PI*(k+1)/8,V=(t,r,d=.1)=>[c+Math.cos(t)*r,29.3+Math.sin(t)*r,d];B.q(F,V(t,1),V(u,1),V(u,1.28),V(t,1.28),[0,0,1]);B.q(F,V(t,1.28,0),V(u,1.28,0),V(u,1.28),V(t,1.28),[Math.cos((t+u)/2),Math.sin((t+u)/2),0],'s')}slab(F,[[c-.14,30.2],[c+.14,30.2],[c+.22,30.95],[c-.22,30.95]],0,.26);st(.9);for(const e of[-1,1])for(let k=0;k<3;k++)LP(F,c+e*(.48+.32*k),31.4-k*.13,.24,.18,.2,0,-e*.5);LP(F,c,31.55,.28,.32,.28);sm();B.box(F,c-1.2,c+1.2,32.3,32.5,0,.2,'flrtb');
      bands(F,c-w/2+.02,c-1.4,g,22.6,{p:.5});bands(F,c+1.4,c+w/2-.02,g,22.6,{p:.5});wedges(F,c,1.35,22.65,24.3,c-w/2+.02,c+w/2-.02,4)});
    sm();B.box(F,c-1.55,c+1.55,24.9,25.05,.1,.42,'flrt');B.box(F,c-1.55,c+1.55,25.6,25.8,.08,.44,'flrtb');if(low)B.panel(F,c-1.5,c+1.5,25.05,25.6,.24);else fine(F,()=>{for(let k=0;k<8;k++){const s=c-1.28+k*.365;B.mould(F,s-.08,s+.08,[[.2,25.05],[.36,25.22],[.26,25.45],[.34,25.6]],{m0:1,m1:1})}})});
  for(let i=0;i<=nb;i++)pedestal(F,1.6+w*i,1);for(const s of[.6,L-.6])pedestal(F,s,0);
  lowr(F);const a=1.6+w*p0,z=1.6+w*p1,E=F.sub(0,L);E.R=null;E.k0=E.k1=EP;E.k0=E.k1=0;ent(E,.62);B.q(E,[0,35,0],[L,35,0],[L,35,.62],[0,35,.62],[0,-1,0],'t',[.4,.4,.7,.7]);par(E,.55);for(const[s,e]of[[0,-1],[L,1]]){st(.95);B.q(E,[s,34.95,-.6],[s,34.95,.5],[s,39.6,.5],[s,39.6,-.6],[e,0,0],'s')}{const T=ctx.txt('LONDON PAVILION','serif');if(T&&A===C2){const h=.95,w=Math.min(L*.5,T.w/64*h);sign(B,E,1.5,1.5+w*.8,37.5,37.5+h*.8,.56,T,[96,78,44])}}
  sm();gablet(B,E,{a:a-.5,z:z+.5,y:36.72,rise:2.6,dF:.62,x:.55,T:.36,D:3,dent:0});fine(E,()=>{st(.9);const c=(a+z)/2;LP(E,c,37.8,.6,.8,.3,.64);for(const e of[-1,1]){LP(E,c+e*1.2,37.55,.7,.35,.28,.64,e*.25);LP(E,c+e*2.3,37.3,.7,.24,.24,.64,e*.15);LP(E,c+e*3.3,37.15,.6,.15,.2,.64)}});
  const H=Math.atan2(E.nx,E.ny)/RAD;for(let i=0;i<=nb;i++){const mid=i>p0&&i<p1;if(mid||i!==p0&&i!==p1&&(st0||i%nb))continue;const q=insets(E,1.6+w*i,.2);S.push({k:'circmaid',fig:1,x:q[0],y:q[1],h:39.62,hd:H+[12,-20,25,8,-14,22,-8][i%7],s:1.15,look:LOOK_S})}
  const q=insets(E,(a+z)/2,.5);S.push({k:'circmaid',fig:1,x:q[0],y:q[1],h:39.35,hd:H-4,s:1.25,look:LOOK_S})};
  face(WN,C1,9,3,6,1);face(C2,Z,7,2,5,0);
  // the rounded corners keep the same storeys: a tall light, an eye in a wreath under an arch, a square light
  for(const[Q,win]of[[arcOf(C1,CC,C2),[[.5,1]]],[[[-764.2,42.15],[-763.1,42.9],[-762.75,44.2],[-762.9,45.1]],[[.5,1]]]]){const G=new Frame(Q,.05,.05);G.R=null;G.g=g;sel(G);
    bake(()=>{st();if(low)B.m=MAT.RUSTIC;B.panel(G,0,G.L,g-.5,24.4);sm();B.panel(G,0,G.L,24.8,35)});ent(G,.1,1);lowr(G);par(G,0);if(!low)fine(G,()=>{st();bands(G,0,G.L,g,23.9,{p:.55})});
    sm();B.mould(G,0,G.L,[[0,33.2],[.12,33.28],[.22,33.42],[.24,33.55],[0,33.62]],{m0:EP,m1:EP});B.mould(G,0,G.L,[[.08,25.6],[.44,25.62],[.44,25.8],[.08,25.84]],{m0:EP,m1:EP});B.mould(G,0,G.L,[[0,24.9],[.42,24.92],[.42,25.05],[.1,25.1]],{m0:EP,m1:EP});if(!low)fine(G,()=>{sm();for(let s=.25;s<G.L-.1;s+=.37)B.mould(G,s-.08,s+.08,[[.2,25.05],[.36,25.22],[.26,25.45],[.34,25.6]],{m0:1,m1:1})});
    for(const c of G.L>4?[G.L*.5]:[G.L/2]){const e=Math.min(1,G.L*.3),a=G.at(c-e,0),b=G.at(c+e,0),f=new Frame([a.slice(0,2),b.slice(0,2)]);f.R=null;const o=Math.hypot(G.at(c,0)[0]-(a[0]+b[0])/2,G.at(c,0)[1]-(a[1]+b[1])/2)+.04,w=.62,k=f.L/2,D=o+.03;pane(f,k-w,k+w,26.2,29.6,D,0);pane(f,k-.42,k+.42,31.0,31.84,D+.02,10,FRM,.42);pane(f,k-w,k+w,33.95,35.0-.15,D,0);if(!low)fine(f,()=>{sm();for(const s of[-1,1])B.box(f,k+s*(w+.11)-.11,k+s*(w+.11)+.11,26.1,29.7,0,D+.09,'flr');B.box(f,k-w-.3,k+w+.3,29.7,29.95,0,D+.3,'flrtb');for(let i=0;i<12;i++){const t=i*.5236;LP(f,k+Math.cos(t)*.58,31.42+Math.sin(t)*.58,.19,.13,.16,D,t+1.57)}for(let i=0;i<10;i++){const t=Math.PI*i/10,u=Math.PI*(i+1)/10,V=(t,r,d)=>[k+Math.cos(t)*r,31.45+Math.sin(t)*r*1.15,d];B.q(f,V(t,1.05,D+.1),V(u,1.05,D+.1),V(u,1.3,D+.16),V(t,1.3,D+.16),[0,0,1]);B.q(f,V(t,1.3,0),V(u,1.3,0),V(u,1.3,D+.16),V(t,1.3,D+.16),[Math.cos((t+u)/2),Math.sin((t+u)/2),0],'s')}})}}
  pole(-794,49,43.5,52,.07);{const q=[-792.3,66];pole(...q,39.6,47,.05)}
  // the flat behind the roofs
  set(B,MAT.LEAD,LEADC);bake(()=>{B.sel(-783,55,'hero');B.poly([[-790,50.5],[-772,49.7],[-784.5,80]],[],43.85,1,ctx.triF)});
  stone=was}
// ================================================================ the Criterion
function criterion(){const{GH,statues:S}=ctx,A=[-790.7,4.6],Z=[-809.1,-4.4],g=GH(-800,2.5),F=wall(A,Z,g,42,1,1),L=F.L,c=L/2,was=stone;stone=[206,199,183];sel(F);
  const e=5.0,mid=[e,L-e],cols=[[e/2,1.15],[c-3.3,1.35],[c,1.35],[c+3.3,1.35],[L-e/2,1.15]],X=cols.map(q=>q[0]),y=[24.9,31.4,36.9];
  bake(()=>{st();let s=0;for(const[q,w]of cols){B.panel(F,s,q-w,g-.5,24.7);s=q+w;arched(F,q,w,g-.2,23.9,w,.7,g-.2,24.7)}B.panel(F,s,L,g-.5,24.7);
    s=0;for(const[q,w]of cols){B.panel(F,s,q-w,24.7,40);s=q+w;arched(F,q,w,25.9,30.3,w,.35,24.7,32.0);arched(F,q,w*.8,32.0,35.6,.5,.3,32,36.9);for(const e of[-1,1])B.panel(F,q+e*w*.9-w*.1,q+e*w*.9+w*.1,32,40);B.panel(F,q-w*.8,q+w*.8,36.9,37.5);cheeks(F,q-w*.8,q+w*.8,37.5,39.2,-.25,0);B.panel(F,q-w*.8,q+w*.8,39.2,40)}B.panel(F,s,L,24.7,40)});
  cols.forEach(([q,w],i)=>{if(i===2)shopWindow(F,q-w,q+w,g,23.9-w,-.65,{fas:.3,door:0,c:[58,46,32]});else shopWindow(F,q-w,q+w,g,23.9-w,-.65,{fas:.3,c:[58,46,32]});pane(F,q-w,q+w,23.9-w,23.9,-.66,3,BRONZE,w);pane(F,q-w,q+w,25.9,30.3,-.33,3,BRONZE,w);pane(F,q-w*.8,q+w*.8,32,35.6,-.28,0,FRM,.5);pane(F,q-w*.8,q+w*.8,37.5,39.2,-.24,0);
    fine(F,()=>{sm();for(const[y0,sp,r]of[[g+.6,23.9-w,w],[25.9,30.3-w,w]]){for(const e of[-1,1]){B.box(F,q+e*(r+.15)-.15,q+e*(r+.15)+.15,y0,sp,0,.12,'flr');B.box(F,q+e*(r+.15)-.2,q+e*(r+.15)+.2,sp-.05,sp+.15,0,.2,'flrtb')}for(let k=0;k<12;k++){const t=Math.PI*k/12,u=Math.PI*(k+1)/12,V=(t,r,d=.12)=>[q+Math.cos(t)*r,sp+Math.sin(t)*r,d];B.q(F,V(t,r),V(u,r),V(u,r+.3),V(t,r+.3),[0,0,1]);B.q(F,V(t,r+.3,0),V(u,r+.3,0),V(u,r+.3),V(t,r+.3),[Math.cos((t+u)/2),Math.sin((t+u)/2),0],'s')}slab(F,[[q-.15,sp+r-.1],[q+.15,sp+r-.1],[q+.24,sp+r+.6],[q-.24,sp+r+.6]],0,.3)}
      B.box(F,q-w*.8-.2,q-w*.8,32,35.7,0,.09,'flr');B.box(F,q+w*.8,q+w*.8+.2,32,35.7,0,.09,'flr');B.mould(F,q-w-.1,q+w+.1,[[0,36.0],[.1,36.05],[.3,36.2],[.34,36.35],[0,36.4]],{m0:EP,m1:EP});st(.95);swag(B,F,q,36.9,w*.8,.3,.12,7);sm();B.box(F,q-w*.8-.15,q+w*.8+.15,37.3,37.5,0,.14,'flrtb')})});
  // pilasters on every pier, two storeys of them, and the main cornices
  for(const s of[.5,e-.45,c-1.65,c+1.65,L-e+.45,L-.5]){sm();B.box(F,s-.34,s+.34,g-.3,24.2,0,.16,'flr');if(low){B.box(F,s-.32,s+.32,25.4,31.2,0,.16,'flr');B.box(F,s-.3,s+.3,32.3,39.8,0,.14,'flr')}else fine(F,()=>{ionPilaster(B,F,s,.62,25.5,31.2,.16);ionPilaster(B,F,s,.58,32.4,39.8,.14)})}
  for(const[y0,x]of[[24.2,.3],[31.15,.28]]){sm();bake(()=>B.mould(F,0,L,[[.16,y0],[.2,y0+.1],[.2,y0+.3],[x+.2,y0+.42],[x+.26,y0+.62],[x+.26,y0+.7],[0,y0+.76]],{m0:1,m1:1}))}
  sm();bake(()=>B.mould(F,0,L,[[.14,39.75],[.2,39.85],[.2,40.15],[.3,40.25],[.34,40.4],[.95,40.48],[1.0,40.75],[1.1,40.95],[1.1,41.05],[-.4,41.1]],{m0:1,m1:1}));fine(F,()=>{const n=Math.round(L/.55);for(let i=0;i<n;i++){const s=(i+.5)*L/n;B.box(F,s-.11,s+.11,40.25,40.48,.3,.88,'flrb',.85)}});
  // French roofs: a tall one over each end, a lower one between with its dormers
  const ps=[[0,e],[L-e,L]];roofs(F,{y:41.06,rise:4.2,run:2.0,dep:8,m0:EP,m1:EP});for(const q of X.slice(1,4))dormer(F,q,{w:.7,y0:41.6,y1:43.5,d:-.6});
  for(const[a,z]of ps){const q=[F.at(a,-.5),F.at(z,-.5),F.at(z,-.5-(z-a)),F.at(a,-.5-(z-a))].map(v=>v.slice(0,2)),k=[0,1,2,3].map(i=>{const f=new Frame([q[i],q[(i+1)%4]],1,1);f.R=null;return f});bake(()=>k.forEach(f=>{sel(f);set(B,MAT.SLATE,SLAT);B.mould(f,0,f.L,[[0,41.05],[-.35,42.6],[-.85,44.6],[-1.45,46.2]],{m0:1,m1:1});set(B,MAT.LEAD,LEADC);B.mould(f,0,f.L,[[-1.45,46.1],[-1.3,46.25],[-1.35,46.5],[-2.5,46.75]],{m0:1,m1:1})}));dormer(F,(a+z)/2,{w:.75,y0:41.7,y1:43.9,d:-.3,back:-2});if(!low)for(const f of k){set(B,MAT.PLAIN,IRON);for(let i=0;i<6;i++){const s=1.5+(f.L-3)*i/5;B.box(f,s-.025,s+.025,46.45,47.3,-1.5,-1.45,'flrt')}B.box(f,1.45,f.L-1.45,46.95,47.0,-1.5,-1.45,'ft')}}
  // the small drum beside it, at the corner
  const d=[-793.6,4.3];B.sel(...d,'hero');sm();bake(()=>lathe(...d,[[2.5,g-.5],[2.5,24.2],[2.8,24.5],[2.8,24.8],[2.45,24.95],[2.45,31.1],[2.75,31.4],[2.75,31.7],[2.4,31.85],[2.4,40.2],[3.1,40.7],[3.15,41.0],[2.2,41.1]],low?10:20));set(B,MAT.LEAD,LEADC);B.lathe(...d,[[2.3,41.05],[2.2,42.4],[1.7,43.9],[.9,44.9],[.25,45.3],[.12,46.6],[0,46.7]],low?10:20);
  for(let i=0;i<5;i++){const t=(20+i*36)*RAD,p=[d[0]+Math.sin(t)*2.52,d[1]+Math.cos(t)*2.52],f=new Frame([[p[0]-Math.cos(t)*.6,p[1]+Math.sin(t)*.6],[p[0]+Math.cos(t)*.6,p[1]-Math.sin(t)*.6]].reverse());f.R=null;for(const[a,b]of[[g+.9,23.4],[26,29.8],[32.6,35.6],[37.3,39.2]])pane(f,.1,1.1,a,b,.02,0)}
  for(const s of[c-1.65,c+1.65]){const q=insets(F,s,.55);S.push({k:'circmaid',fig:1,x:q[0],y:q[1],h:31.92,hd:Math.atan2(F.nx,F.ny)*180/Math.PI,s:.86,look:LOOK_S})}
  stone=was}
// ---------------------------------------------------------------- put together
const GONE=new Set([24948,24934,24930,24951,24944]),EDGE={24931:[0,1,2,3,4,5],24992:[15,16,17,18,19],25006:[9,10,11,12],25032:[0],25031:[1,2,3,4],24991:[6,7,8,9,10,11,12,13],24968:[1,2,3,4,5,6,7],24949:[7,8,9,10,11,12,13],24952:[7,8,9,10,0,1],24946:[3]},TOPS={24949:44.5,24952:39.6,24946:41.1};
export function plan(ctx){const{D,inst:O}=ctx;for(const b of D.b){const i=b.i;if(GONE.has(i)||GONE.has(b.o)){b.hero='circus';continue}const e=EDGE[i];if(!e)continue;if(i===24952&&!b.moved){b.moved=1;for(let k=4;k<11;k++)b.p[2*k]+=550}for(const k of e){b.e[k]=0;b.nh[k]=99}b.top=TOPS[i]??HC;b.rf='flat';b.up=null;b.sg=null;b.sty={...b.sty,noShop:1,noPlant:1}}
  O.tree=O.tree?.filter(q=>![[-904.86,5.66],[-914.92,2.92],[-918.95,2.02],[-800.97,3.01]].some(t=>Math.hypot(q[0]-t[0],q[1]-t[1])<2.5));
  for(const k in O)if(Array.isArray(O[k])&&k!=='tree')O[k]=O[k].filter(q=>Math.hypot(q[0]-AX[0],q[1]-AX[1])>(k==='person'?9.7:10))}
export function build(c){ctx=c;B=c.B;low=B.low;stone=PORT;memorial(c);quadrant();corners();screen();pavilionFront();criterion();B.ao=1}
