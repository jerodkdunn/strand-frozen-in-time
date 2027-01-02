// The Royal School of Mines, Prince Consort Road: Sir Aston Webb, 1909-13. Two long wings of thirteen bays either side of a centre with giant Ionic
// pilasters and a half-domed entrance niche; the memorial groups to Wernher and Beit by Paul Montford stand before it; eleven bays on Exhibition Road.
// Measured off four photographs solved together: s metres westward from the corner, d metres out from the survey's street line; on the east front k southward.
import{MAT}from'./builder.js?v=aeb3b9e0';
import{sign,glass}from'./facade.js?v=aeb3b9e0';
import{GK}from'./lm_gore_kit.js?v=aeb3b9e0';
import{claim,inset}from'./lm_picc_kit.js?v=aeb3b9e0';
import{lump}from'./orders.js?v=aeb3b9e0';
const LOOK={stone:[MAT.ASHLAR,[193,188,178]],st:[MAT.PLAIN,[197,192,182]],dark:[MAT.PLAIN,[176,169,155]],plinth:[MAT.ASHLAR,[170,165,153]],carve:[MAT.PLAIN,[170,163,149]],inn:[MAT.ASHLAR,[146,141,131]],inst:[MAT.PLAIN,[152,147,137]],moss:[MAT.ASHLAR,[112,110,99]],white:[MAT.PLAIN,[228,226,216]],lead:[MAT.LEAD,[150,154,152]],slate:[MAT.SLATE,[84,86,84]],brick:[MAT.BRICK,[176,160,128]],iron:[MAT.PLAIN,[34,36,38]],york:[MAT.YORK,[170,166,156]],oak:[MAT.PLAIN,[44,48,40]],lamp:[MAT.PLAIN,[232,226,204]]};
const O=[-3612.78,-1100.83],T=[-.99211,-.12542],N=[-.12542,.99211],OS=[.1443,-.98953],OE=[.98953,.1443];
export const P=(s,d)=>[O[0]+T[0]*s+N[0]*d,O[1]+T[1]*s+N[1]*d],Q=(k,d)=>[O[0]+OS[0]*k+OE[0]*d,O[1]+OS[1]*k+OE[1]*d],SD=(x,y)=>{const a=x-O[0],b=y-O[1];return[a*T[0]+b*T[1],a*N[0]+b*N[1]]};
const{max,min,round,floor,ceil,sin,cos,abs,PI,hypot,sqrt}=Math,RAD=PI/180;
const SC=69.84,HC=19.43,WN=-1.45,WE=-.24,CF=.38,CW=.08,NR=3,ND=-.25,DOOR=14.6,TOP=15.3;   // centre line, half the centre's width, wall planes, the niche
// the steps: eight risers from the pavement to the door
const STEP=i=>[2.9-.38*i,DOOR-.155*(8-i)];
export function deck(x,y,raw){const[s,d]=SD(x,y);if(abs(s-SC)>3.15||d>2.95||d<-3.3)return null;if(d<.24)return DOOR;return max(raw(x,y),DOOR-.155*(8-min(8,max(0,(2.9-d)/.38))))}
let B,K,ctx,low;
const u=(n,k)=>K.u(n,k),A4=v=>[v,v,v,v];
// walls facing north or east between two places along them, standing at depth d; F.c turns a place into a distance along the wall
const north=(a,b,d,h0,h1,r=.8)=>{const p=[P(a,d),P(b,d)],F=h1?K.fr(p,h0,h1,r):K.bare(p);F.c=s=>s-a;F.g=1;return F},east=(a,b,d,h0,h1,r=.8)=>{const p=[Q(b,d),Q(a,d)],F=h1?K.fr(p,h0,h1,r):K.bare(p);F.c=k=>b-k;F.g=-1;return F};
const op=(F,c,w,y0,y1,x={})=>({a:F.c(c)-w/2,z:F.c(c)+w/2,y0,y1,r:0,...x});
// banded masonry: real sunk channels in the normal version, the drawn ones in the light version
function courses(F,a,z,h0,h1,p=.335,o={}){if(low){K.m(MAT.ASHLAR,LOOK.stone[1]);B.mould(F,a,z,[[0,h0],[0,h1]],o);const n=round((h1-h0)/p);K.m(MAT.PLAIN,[118,112,100]);return}
  const n=round((h1-h0)/p),t=(h1-h0)/n,S=B.c;for(let i=0;i<n;i++){const y=h0+i*t,y0=y+(i?.024:0),y1=y+t-(i<n-1?.024:0);B.mould(F,a,z,[...(i?[[-.06,y0-.006]]:[]),[0,y0],[0,y1],...(i<n-1?[[-.06,y1+.006]]:[])],o)}
  B.c=S.map(v=>v*.6);for(let i=1;i<n;i++){const y=h0+i*t;B.mould(F,a,z,[[-.06,y-.02],[-.06,y+.02]],o)}B.c=S}
// tall casements: white frame, mullion, transom, a grid of panes
function win(F,o,d,D,t,x={}){K.reveal(F,o,d,D,x.rv??'lrtb');glass(B,F,o.a,o.z,o.y0,o.y1,d-D,1,(K.seed+=37)&255,LOOK.white[1]);const S=[B.m,B.c];u('white');const c=(o.a+o.z)/2,f=low?'f':'flr';if(!(low&&x.cheap)){B.box(F,c-.055,c+.055,o.y0,o.y1,d-D,d-D+.09,f);if(t)B.box(F,o.a,o.z,o.y0+(o.y1-o.y0)*t-.05,o.y0+(o.y1-o.y0)*t+.05,d-D,d-D+.1,low?'f':'ftb')}
  if(!low){for(const[a,b]of[[o.a,o.a+.07],[o.z-.07,o.z]])B.box(F,a,b,o.y0,o.y1,d-D,d-D+.07,a===o.a?'fr':'fl');B.box(F,o.a,o.z,o.y0,o.y0+.09,d-D,d-D+.1,'ft')}[B.m,B.c]=S}
// stepped label over the ground-floor window, with the apron panel above it
function label(F,c,w,y,d){const a=c-w,z=c+w,i=w*.52;u('st');if(low){B.box(F,c-i,c+i,y,y+.14,d,d+.1,'fb');B.box(F,a,c-i,y+.36,y+.5,d,d+.1,'fb');B.box(F,c+i,z,y+.36,y+.5,d,d+.1,'fb');return}
  const pr=h=>[[d,h],[d+.05,h+.02],[d+.07,h+.07],[d+.13,h+.1],[d+.14,h+.15],[d,h+.18]];B.mould(F,c-i,c+i,pr(y),{m0:1,m1:1});B.mould(F,a,c-i+.02,pr(y+.34),{m0:1});B.mould(F,c+i-.02,z,pr(y+.34),{m1:1});for(const e of[-1,1])B.box(F,c+e*i-.05,c+e*i+.05,y+.05,y+.4,d,d+.12,'flr')}
// a window head standing on consoles: kind 0 = swept segment (wings), 1 = open gable (centre); y = foot of the consoles, t = top
function hat(F,c,w,y,t,d,kind){const n=kind?2:low?4:8,h0=y+.62,x=.42,th=.17,r=t-th-h0,f=i=>{const q=i/n*2-1;return kind?r*(1-abs(q)):r*(1-abs(q)**2.3)};u('st');
  for(const e of[-1,1]){const k=c+e*(w-.24);B.box(F,k-.17,k+.17,y+.1,y+.5,d,d+.26,low?'flr':'flrb');if(!low){B.box(F,k-.13,k+.13,y-.12,y+.1,d,d+.16,'flrb');B.box(F,k-.21,k+.21,y+.36,y+.44,d,d+.3,'flrb')}B.box(F,k-.27,k+.27,y+.5,y+.62,d,d+x,'flrtb')}
  u('stone');B.box(F,c-w+.48,c+w-.48,y-.1,y+.5,d,d+.06,low?'f':'flrb');if(!low){u('st');B.box(F,c-.3,c+.3,y+.05,y+.62,d+.06,d+.12,'flrb')}u('st');
  for(let i=0;i<n;i++){const a=c-w-.04+(2*w+.08)*i/n,b=c-w-.04+(2*w+.08)*(i+1)/n,p=h0+f(i),q=h0+f(i+1),l=hypot(b-a,q-p),nx=-(q-p)/l,ny=(b-a)/l;
    B.q(F,[a,p,d+x],[b,q,d+x],[b,q+th*.55,d+x],[a,p+th*.55,d+x],[0,0,1]);B.q(F,[a,p+th*.55,d+x+.06],[b,q+th*.55,d+x+.06],[b,q+th,d+x+.08],[a,p+th,d+x+.08],[0,0,1]);B.q(F,[a,p+th,d+x+.08],[b,q+th,d+x+.08],[b,q+th,d],[a,p+th,d],[nx,ny,0],'t');B.q(F,[a,p,d],[b,q,d],[b,q,d+x],[a,p,d+x],[-nx,-ny,0],'t',[.45,.45,.7,.7]);if(!low)B.q(F,[a,p+th*.55,d+x],[b,q+th*.55,d+x],[b,q+th*.55,d+x+.06],[a,p+th*.55,d+x+.06],[-nx,-ny,0],'t',[.6,.6,.6,.6]);
    if(i>0&&i<n-1||n<5){const H=h0-.1;B.q(F,[a,H,d+.07],[b,H,d+.07],[b,q+.01,d+.07],[a,p+.01,d+.07],[0,0,1],'f',[.8,.8,.6,.6])}}}
// small stone balustrade between two piers
function balus(F,a,z,y0,y1,d,t=.26){u('st');const b=.12,c=.13;B.box(F,a,z,y0,y0+b,d-t,d,'ft');B.box(F,a,z,y1-c,y1,d-t-.03,d+.04,'ftb');if(low){B.box(F,a+.1,z-.1,y0+b,y1-c,d-t*.5,d-t*.5+.01,'f',.55);return}
  const n=max(3,round((z-a)/.3)),m=d-t/2,A=y0+b,C=y1-c,M=A+(C-A)*.42;for(let k=0;k<n;k++){const x=a+(k+.5)*(z-a)/n;for(const[p,q,r,s]of[[A,M,.055,.1],[M,C,.1,.05]]){B.q(F,[x-r,p,m+r],[x+r,p,m+r],[x+s,q,m+s],[x-s,q,m+s],[0,0,1]);B.q(F,[x-r,p,m-r],[x-r,p,m+r],[x-s,q,m+s],[x-s,q,m-s],[-1,0,0],'s');B.q(F,[x+r,p,m+r],[x+r,p,m-r],[x+s,q,m-s],[x+s,q,m+s],[1,0,0],'s')}}}
// entablature along a path: three fasciae, frieze, egg-and-dart, modillions, corona; h = [underside, top of architrave, top of frieze, top], x = throw
function order(pts,h,x,o={}){const[a,b,c,t]=h,F=K.bare(pts),L=F.L,m={m0:o.m0||0,m1:o.m1||0};u('stone');
  B.mould(F,0,L,low?[[0,a],[.05,b-.12],[.13,b-.05],[0,b]]:[[0,a],[.02,a],[.02,a+(b-a)*.34],[.05,a+(b-a)*.36],[.05,a+(b-a)*.7],[.08,a+(b-a)*.72],[.08,b-.14],[.14,b-.06],[.14,b-.01],[0,b]],m);
  if(!o.wall)B.mould(F,0,L,[[0,b],[0,c]],m);u('st');const H=t-c;
  B.mould(F,0,L,low?[[0,c],[.14,c+H*.25],[x*.8,c+H*.52],[x*.84,c+H*.8],[x,t],[-.3,t+.05]]:[[0,c],[.05,c+.01],[.05,c+.04],[.15,c+H*.2],[.15,c+H*.25],[.2,c+H*.27],[.2,c+H*.48],[x*.8,c+H*.5],[x*.8,c+H*.52],[x*.86,c+H*.53],[x*.86,c+H*.76],[x*.9,c+H*.78],[x*.93,c+H*.88],[x,c+H*.95],[x,t],[-.3,t+.05]],m);
  if(low)return;const S=F.S||[0,L];for(let i=0;i<S.length-1;i++){if(S[i+1]-S[i]<1||o.skip?.includes(i))continue;const l=S[i+1]-S[i],n=max(1,round(l/.62)),w=l/n;for(let k=0;k<n;k++){const e=S[i]+(k+.5)*w;B.box(F,e-.11,e+.11,c+H*.3,c+H*.49,.2,x*.76,'flrb',.85)}const g=round(l/.26);u('dark');for(let k=0;k<g;k++){const e=S[i]+(k+.5)*l/g;B.q(F,[e-.05,c+.05,.065],[e+.05,c+.05,.065],[e+.08,c+H*.2,.17],[e-.08,c+H*.2,.17],[0,-.3,1])}u('st')}}
// a run of wing bays: centres cs, from a to b along the front, wall plane dw; W = north or east
function wing(W,cs,a,b,dw,o={}){const F=W(a,b,dw,TOP,25.35),f=op,g=cs.map(c=>f(F,c,1.62,15.79,19.19)),h=cs.map(c=>f(F,c,1.62,20.81,23.76)),L=F.L;
  u('stone');K.wall(F,0,L,TOP,25.35,[...g,...h]);
  cs.forEach((c0,i)=>{const c=F.c(c0),far=!!o.far;u('stone');win(F,g[i],0,.44,.66,{cheap:0});u('stone');win(F,h[i],0,.44,.66,{cheap:0});u('st');
    for(const e of[-1,1]){const k=c+e*.95;B.box(F,k-.14,k+.14,TOP,24.1,0,.07,'flr')}
    B.box(F,c-1.0,c+1.0,20.66,20.81,-.3,.15,low?'ft':'flrtb');label(F,c,1.1,19.55,0);hat(F,c,1.42,23.93,25.36,0,0)});
  u('st');B.mould(F,0,L,low?[[0,25.28],[.14,25.4],[.14,25.5],[-.1,25.52]]:[[0,25.28],[.05,25.3],[.05,25.36],[.14,25.42],[.14,25.5],[-.1,25.52]]);
  // upper storey: windows set back between square piers, a balustrade in front
  const U=W(a,b,dw-1,25.4,28),uo=cs.map(c=>f(U,c,1.62,26,27.8));u('stone');K.wall(U,0,U.L,25.4,28,uo);uo.forEach(q=>win(U,q,0,.14,.5,{rv:'lr',cheap:1}));
  const V=W(a,b,dw,25.4,29.05),e=cs.map(c=>V.c(c)).sort((p,q)=>p-q),pw=.46;K.flat(W===north?[P(a,dw),P(b,dw),P(b,dw-1),P(a,dw-1)]:[Q(a,dw),Q(a,dw-1),Q(b,dw-1),Q(b,dw)],25.5,1);K.flat(W===north?[P(a,dw),P(b,dw),P(b,dw-1),P(a,dw-1)]:[Q(a,dw),Q(a,dw-1),Q(b,dw-1),Q(b,dw)],27.95,-1,[],{ao:.5});
  const cut=[0];for(let i=0;i<e.length-1;i++){const m=(e[i]+e[i+1])/2,w=(e[i+1]-e[i])/2-1.34;cut.push(m-w,m+w)}cut.push(V.L);const first=e[0]-1.34,last=e[e.length-1]+1.34;
  const piers=[[0,first]];for(let i=1;i<cut.length-1;i+=2)piers.push([cut[i],cut[i+1]]);piers.push([last,V.L]);
  u('stone');for(const[p,q]of piers){B.box(V,p,q,25.5,27.95,-1,0,'flr');if(!low){u('st');B.box(V,p-.04,q+.04,26.1,26.26,-.3,.05,'flrtb');B.box(V,p-.03,q+.03,27.78,27.95,-.9,.04,'flrb');u('stone')}}
  for(let i=0;i<e.length;i++)balus(V,piers[i][1],piers[i+1][0],25.5,26.24,-.02);
  // attic with pairs of little windows, then the dormers
  const A=W(a,b,dw-.85,29.85,32.2),ao=cs.flatMap(c=>[-.5,.5].map(k=>({a:A.c(c)+k-.36,z:A.c(c)+k+.36,y0:30.95,y1:31.7})));u('stone');K.wall(A,0,A.L,29.85,32.2,ao);for(const q of ao){K.reveal(A,q,0,.16,low?'':'lrtb');glass(B,A,q.a,q.z,q.y0,q.y1,low?-.02:-.16,0,(K.seed+=37)&255,LOOK.white[1])}
  u('st');B.mould(A,0,A.L,[[0,31.95],[.1,32.02],[.1,32.18],[-.35,32.22]]);
  const D=W(a,b,dw-1.15);for(const c0 of cs)dormer(D,D.c(c0))}
// wide flat-topped dormer, leaded, with a band of casements
function dormer(D,c){const w=1.2,y0=32.55,y1=34.55,bk=-2.6;u('lead');for(const e of[-1,1])B.q(D,[c+e*w,y0,0],[c+e*w,y1,bk],[c+e*w,y1+.16,bk],[c+e*w,y1,0],[e,0,0],'s');B.box(D,c-w-.1,c+w+.1,y1,y1+.17,bk,.14,low?'ft':'flrtb');B.box(D,c-w,c+w,y0-.25,y0+.16,-.4,.04,'ft');u('white');
  if(!low)for(let i=0;i<5;i++){const x=c-w+.06+(2*w-.12)*i/4;B.box(D,x-.06,x+.06,y0+.16,y1,-.14,0,'flr')}glass(B,D,c-w,c+w,y0+.16,y1,-.13,1,(K.seed+=37)&255,LOOK.white[1])}
function corner(pts,h0=TOP,h1=29.05,res=.8){const F=K.fr(pts,h0,h1,res);u('stone');B.mould(F,0,F.L,[[.05,h0],[.05,h0+.3],[0,h0+.34]]);courses(F,0,F.L,h0+.34,28.3);u('stone');B.mould(F,0,F.L,[[0,28.3],[0,h1]]);
  const G=K.fr(pts,11.2,h0+.04,1);u('plinth');B.mould(G,0,G.L,[[.1,11.2],[.1,14.74]]);u('st');B.mould(G,0,G.L,low?[[.1,14.74],[.24,14.9],[.28,15.3],[.04,15.34]]:[[.1,14.74],[.14,14.76],[.14,14.84],[.22,14.9],[.22,15.02],[.3,15.06],[.3,15.3],[.04,15.34]]);return F}
// plinth of a wing behind its little area: cellar windows in pairs, a double ledge
function base(W,cs,a,b,dw){const F=W(a,b,dw+.14,11.2,15.06),o=cs.flatMap(c=>[-.55,.55].map(k=>op(F,c+k,.78,13.95,14.62)));u('plinth');K.wall(F,0,F.L,11.2,15.06,o);for(const q of o){K.reveal(F,q,0,.18,low?'':'lrtb');glass(B,F,q.a,q.z,q.y0,q.y1,low?-.03:-.18,0,(K.seed+=37)&255,LOOK.white[1])}
  u('st');B.mould(F,0,F.L,low?[[0,14.78],[.22,14.9],[.26,15.3],[-.2,15.34]]:[[0,14.74],[.08,14.76],[.08,14.84],[.18,14.9],[.18,15.02],[.27,15.06],[.27,15.3],[-.2,15.34]])}
// low wall to the street; its coping follows the list of heights
function low_(pts,hs,x0=.18,t=.36){const F=K.fr(pts,9.5,15,1);u('plinth');const S=F.S||[0,F.L];for(let i=0;i<S.length-1;i++){const a=S[i],b=S[i+1],p=hs[i],q=hs[i+1];B.q(F,[a,9.5,0],[b,9.5,0],[b,q-.2,0],[a,p-.2,0],[0,0,1]);B.q(F,[a,9.5,-t],[b,9.5,-t],[b,q-.2,-t],[a,p-.2,-t],[0,0,-1]);}
  u('st');for(let i=0;i<S.length-1;i++){const a=S[i],b=S[i+1],p=hs[i],q=hs[i+1];B.q(F,[a,p-.2,.1],[b,q-.2,.1],[b,q-.04,.12],[a,p-.04,.12],[0,0,1]);B.q(F,[a,p-.2,0],[b,q-.2,0],[b,q-.2,.1],[a,p-.2,.1],[0,-1,0],'t',[.5,.5,.6,.6]);B.q(F,[a,p-.04,.12],[b,q-.04,.12],[b,q,-t/2],[a,p,-t/2],[0,1,.1],'t');B.q(F,[a,p,-t/2],[b,q,-t/2],[b,q-.04,-t-.1],[a,p-.04,-t-.1],[0,1,-.1],'t')}return F}
const block=(pts,h0,h1,cop)=>{const n=pts.length,F=K.fr([...pts,pts[0]],h0,h1,1);u('plinth');B.mould(F,0,F.L,[[.08,h0],[.08,14],[0,14.06],[0,h1]]);u('st');if(cop){B.mould(F,0,F.L,[[0,h1-.42],[.1,h1-.36],[.22,h1-.24],[.22,h1-.02],[0,h1]]);K.flat(inset(pts,-.2),h1,1)}else K.flat(pts,h1,1)};
// stone stack with a moulded head
function stack(p,wx,wy,h0,h1){const q=(x,y)=>[p[0]+T[0]*x+N[0]*y,p[1]+T[1]*x+N[1]*y],R=e=>[q(-wx-e,-wy-e),q(-wx-e,wy+e),q(wx+e,wy+e),q(wx+e,-wy-e)].reverse().map((_,i,a)=>a[(i+1)%4]);const r=(e,a,b,l)=>{const c=R(e),s=[[c[0],c[1]],[c[1],c[2]],[c[2],c[3]],[c[3],c[0]]];for(const[i,j]of s){const F=K.bare([i,j]);B.panel(F,0,F.L,a,b)}if(l)K.flat(c,b,1)};u('stone');r(0,h0,h1-.9);u('st');r(.16,h1-.9,h1-.72,1);r(.02,h1-.72,h1-.25);r(.14,h1-.25,h1,1);u('dark');for(const x of[-.5,0,.5]){const c=q(x*wx*1.2,0);B.lathe(c[0],c[1],[[.16,h1],[.13,h1+.45],[.17,h1+.5]],8)}}

const E=[1,2,3,4,5].flatMap(i=>[22.75-3.75-3.37*(i-1),22.75+3.75+3.37*(i-1)]).concat(22.75).sort((a,b)=>a-b),W0=Array.from({length:13},(_,i)=>5.04+3.62*i),W1=W0.map(s=>2*SC-s);
function wings(){
  wing(north,W0,2.57,SC-HC,WN);wing(north,W1,SC+HC,137.11,WN,{far:1});wing(east,E,3.7,41.8,WE);
  base(north,W0,2,SC-HC,WN);base(north,W1,SC+HC,137.7,WN);base(east,E,3.9,41.6,WE);
  // corner piers
  const c0=P(.02,-1.25);
  corner([Q(3.7,WE-.02),Q(3.7,-.04),c0,P(2.57,-1.25),P(2.57,WN-.02)]);corner([Q(44.25,-4),Q(44.25,-.04),Q(41.8,-.04),Q(41.8,WE-.02)]);corner([P(137.11,WN-.02),P(137.11,-1.25),P(139.66,-1.25),P(139.66,-4)]);
  // the same head runs round everything
  const H=[27.95,28.3,29.05,29.85];order([P(SC-HC-1.2,WN),P(2.57,WN)].reverse(),H,1.08);order([P(SC+HC,WN),P(137.11,WN)],H,1.08);order([Q(41.8,WE),Q(3.7,WE)],H,1.08);
  order([Q(3.7,WE-.1),Q(3.7,-.04),c0,P(2.57,-1.25),P(2.57,WN-.1)],[28.3,28.4,29.05,29.85],1.05);order([Q(44.25,-11),Q(44.25,-.04),Q(41.8,-.04),Q(41.8,WE-.1)],[28.3,28.4,29.05,29.85],1.05);order([P(137.11,WN-.1),P(137.11,-1.25),P(139.66,-1.25),P(139.66,-11)],[28.3,28.4,29.05,29.85],1.05);
  // solid blocks over the corner piers, against which the mansard stops
  for(const p of[[Q(4.1,-1),Q(4.1,-.75),[P(.75,-1.95)][0],P(3,-1.95),P(3,-2.4)],[Q(44.1,-4.5),Q(44.1,-.75),Q(41.4,-.75),Q(41.4,-1.1)],[P(136.7,-2.3),P(136.7,-1.95),P(139.5,-1.95),P(139.5,-5)]]){const F=K.fr(p,29.85,34,.9);u('stone');B.mould(F,0,F.L,[[.08,29.85],[.08,30.2],[0,30.26],[0,33.4]]);u('st');B.mould(F,0,F.L,[[0,33.3],[.12,33.42],[.2,33.5],[.2,33.7],[-.3,33.74]])}
  for(const p of[[Q(4.1,-.95),Q(1.9,-.95),P(3,-2.05),P(3,-4.2),Q(4.1,-3.2)],[Q(44,-.9),Q(41.5,-.9),Q(41.5,-4.4),Q(44,-4.4)],[P(136.8,-2.1),P(139.4,-2.1),P(139.4,-5),P(136.8,-5)]]){u('lead');K.flat(p,33.7,1);}
}
function yard(){ // the little areas and the street wall
  low_([P(-.8,.1),P(25,.05),P(SC-HC-1.1,0)],[14.38,14.08,14.0]);low_([P(SC+HC+1.1,0),P(115,0),P(139.7,0)],[13.9,13.7,13.1]);low_([Q(41.6,1.3),Q(22,1.3),Q(3.9,1.3)],[14.2,14.3,14.4]);
  block([Q(3.95,-.05),Q(3.95,1.65),Q(-.2,1.65),Q(-.2,1),Q(1.2,-.05)].map(p=>p),9.5,15.2,1);block([Q(45.5,-.05),Q(45.5,1.65),Q(41.55,1.65),Q(41.55,-.05)],9.5,15.2,1);
  // terrace before the centre, open in the middle for the steps
  for(const e of[-1,1]){const x=(t)=>SC+e*t,p=[P(x(3.05),-.2),P(x(3.05),2.5),P(x(20.5),2.5),P(x(20.5),WN)],q=e>0?p:p.slice().reverse(),F=K.fr(q,9.5,TOP,1);u('plinth');B.mould(F,0,F.L,[[.1,9.5],[.1,13.9],[.06,13.96],[0,14],[0,14.8]]);u('st');B.mould(F,0,F.L,low?[[0,14.72],[.2,14.9],[.24,15.26],[0,TOP]]:[[0,14.7],[.07,14.72],[.07,14.8],[.17,14.88],[.17,14.96],[.26,15],[.26,15.27],[0,TOP]]);u('york');const r=[P(x(3.1),-.2),P(x(3.1),2.55),P(x(20.6),2.55),P(x(20.6),WN)];K.flat(e>0?r.slice().reverse():r,TOP,1)}
  const F=north(SC-3.05,SC+3.05,0);u('york');for(let i=0;i<8;i++){const[d,y]=STEP(i),h=y+.155;B.q(F,[0,y-.02,d],[F.L,y-.02,d],[F.L,h,d],[0,h,d],[0,0,1]);B.q(F,[0,h,d],[F.L,h,d],[F.L,h,d-.38-.01],[0,h,d-.38-.01],[0,1,0],'t')}
  const fl=[];for(let i=0;i<=12;i++){const a=(-90+15*i)*RAD;fl.push(P(SC+NR*sin(a),ND-NR*cos(a)))}fl.push(P(SC+3.05,.25),P(SC-3.05,.25));K.flat(fl,DOOR,1)}
function obelisk(s){const c=P(s,1.35),F=north(s-1,s+1,1.35),y=TOP,sq=(r,a,b,t=0,r2=r)=>{for(let i=0;i<4;i++){const g=(k,R)=>{const z=[[-1,1],[1,1],[1,-1],[-1,-1]][k%4];return[1+z[0]*R,z[1]*R]},p=g(i,r),q=g(i+1,r),P2=g(i,r2),Q2=g(i+1,r2),n=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0]][i];B.q(F,[p[0],a,p[1]],[q[0],a,q[1]],[Q2[0],b,Q2[1]],[P2[0],b,P2[1]],n,i%2?'s':'f')}if(t)K.flat([[-1,-1],[1,-1],[1,1],[-1,1]].map(z=>P(s+z[0]*r2,1.35+z[1]*r2)).reverse(),b,1)};
  u('st');sq(.98,y,y+.3,1);if(low){sq(.86,y+.3,y+.7,1)}else{sq(.94,y+.3,y+.38,0,.97);sq(.97,y+.38,y+.5,0,.9);sq(.9,y+.5,y+.55,1,.82);sq(.74,y+.55,y+.68,0,.74);sq(.8,y+.68,y+.76,1,.8);sq(.72,y+.76,y+.86,1,.62)}sq(.58,y+.8,18.72,0,.36);sq(.36,18.72,19.06,0,0);
  for(const e of[-1,1]){u('iron');const a=[[.5,17.62],[.72,17.5],[.98,17.62],[1.06,17.95],[1.06,18.15]].map(([r,h])=>[...P(s+e*r,1.35),h]);for(let i=0;i<a.length-1;i++)K.rod(a[i],a[i+1],.07,{tri:low?1:0});const q=P(s+e*1.06,1.35);B.lathe(q[0],q[1],[[.05,18.12],[.15,18.2],[.15,18.28]],6);u('lamp');B.lathe(q[0],q[1],[[.14,18.28],[.25,18.95]],6);u('iron');B.lathe(q[0],q[1],[[.29,18.93],[.29,19],[.2,19.16],[.07,19.24],[.1,19.34],[0,19.5]],6);if(!low)for(let i=0;i<6;i++){const t=i*PI/3,h=(r,z)=>[q[0]+cos(t)*r,q[1]+sin(t)*r,z];K.rod(h(.145,18.28),h(.262,18.95),.025,{tri:1})}ctx.glow.push([...q,18.7,.6])}}
// a carved leaf: pointed, with a raised midrib
function leaf(F,s,h,l,w,d,x,t){const c=cos(t),n=sin(t),p=(u,v,z)=>[s+u*c-v*n,h+u*n+v*c,x+z],A=p(-l*.45,0,d*.5),L=p(-l*.05,w,0),R_=p(-l*.05,-w,0),M=p(-l*.05,0,d),T_=p(l*.55,0,d*.25);for(const[a,b,e]of[[A,L,M],[A,M,R_],[M,L,T_],[M,T_,R_]]){const U=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],V=[e[0]-a[0],e[1]-a[1],e[2]-a[2]];let q=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]];const k=(q[2]<0?-1:1)/hypot(...q),v=[a,b,e].map(o=>B.fv(F,...o,q[0]*k,q[1]*k,q[2]*k,o[0],o[1],o===M||o===T_?1:.55));q[2]<0?B.tri(v[0],v[2],v[1]):B.tri(v[0],v[1],v[2])}}
// the giant order's capital: angled volutes cut as a falling spiral, eggs between them, a hollow-sided abacus
function capital(F,c,w,y0,y1,x){const H=y1-y0,r0=H*.37,cy=y0+r0+.02,A=.62,ca=cos(A),sa=sin(A);u('carve');
  B.box(F,c-w/2-.03,c+w/2+.03,y0+.02,y0+.08,0,x+.04,'flrtb');B.mould(F,c-w/2+.02,c+w/2-.02,[[x,y0+.2],[x+.05,y0+.22],[x+.05,y0+.27],[x+.02,y0+.28],[x+.14,y0+.46],[x+.14,y0+.5],[0,y0+.52]]);
  for(let i=0;i<5;i++){const q=c+(i-2)*w*.155;lump(B,F,q,y0+.37,.082,.115,.08,x+.05)}for(let i=0;i<4;i++){const q=c+(i-1.5)*w*.155;B.q(F,[q-.012,y0+.45,x+.13],[q,y0+.29,x+.07],[q+.012,y0+.45,x+.13],[q,y0+.46,x+.15],[0,0,1])}
  for(const e of[-1,1]){const cs=c+e*(w/2+.02),cd=x+.10,p=(r,a,z)=>{const q=r*cos(a);return[cs+e*(q*ca+z*sa),cy+r*sin(a),cd-q*sa+z*ca]},n=[e*sa,0,ca],M=26,tu=2.2,rr=t=>r0*(1-.86*t**.82),T0=PI/2;
    for(let i=0;i<M;i++){const a=i/M,b=(i+1)/M,ta=T0-a*tu*2*PI,tb=T0-b*tu*2*PI,f=t=>{const o=rr(t),q=rr(min(1,t+1/tu)),d=o-q;return t+1/tu>1?[o,o*.55,o*.45,0]:[o,o-d*.34,o-d*.46,q]},A1=f(a),B1=f(b),D=[.05,.05,.0,.0];for(let k=0;k<3;k++)B.q(F,p(A1[k],ta,D[k]),p(B1[k],tb,D[k]),p(B1[k+1],tb,D[k+1]),p(A1[k+1],ta,D[k+1]),k===1?[n[0]-e*cos(ta)*.8,-sin(ta)*.8,n[2]]:n,'f',A4(k===0?1:k===1?.5:.6))}
    for(let i=0;i<14;i++){const a=T0-i*2*PI/14,b=T0-(i+1)*2*PI/14,m=(a+b)/2;B.q(F,p(r0,a,.05),p(r0,b,.05),p(r0*.9,b,-.3),p(r0*.9,a,-.3),[e*cos(m)*ca,sin(m),-cos(m)*sa],'s',A4(.8))}
    for(let j=0;j<6;j++){const a=j*PI/3,b=a+PI/3;B.q(F,p(.05,a,.05),p(.05,b,.05),p(.02,b,.085),p(.02,a,.085),n)}B.q(F,p(.02,0,.085),p(.02,PI/2,.085),p(.02,PI,.085),p(.02,PI*1.5,.085),n)}
  const ab=t=>{const q=t*(w/2+.2);return[c+q,x+.17+.16*t*t]},N_=8;for(let i=0;i<N_;i++){const a=ab(i/N_*2-1),b=ab((i+1)/N_*2-1),g=[[-.06,y1-.17],[0,y1-.13],[.02,y1-.06],[.05,y1-.05],[.05,y1]];for(let k=0;k<4;k++)B.q(F,[a[0],g[k][1],a[1]+g[k][0]],[b[0],g[k][1],b[1]+g[k][0]],[b[0],g[k+1][1],b[1]+g[k+1][0]],[a[0],g[k+1][1],a[1]+g[k+1][0]],[0,k===1||k===3?0:-.5,1]);B.q(F,[a[0],y1-.17,0],[b[0],y1-.17,0],[b[0],y1-.17,b[1]-.06],[a[0],y1-.17,a[1]-.06],[0,-1,0],'t',A4(.45))}
  for(const e of[-1,1]){const a=ab(e);B.q(F,[a[0],y1-.17,0],[a[0],y1-.17,a[1]],[a[0],y1,a[1]+.05],[a[0],y1,0],[e,0,0],'s')}}
function giant(F,c,w,h0,h1,x){B.box(F,c-w/2-.16,c+w/2+.16,h0-.1,h0+.3,0,x+.16,'flrt');B.mould(F,c-w/2,c+w/2,[[x+.12,h0+.3],[x+.15,h0+.35],[x+.15,h0+.42],[x+.12,h0+.46],[x+.05,h0+.5],[x+.05,h0+.55],[x+.09,h0+.6],[x+.09,h0+.65],[x+.03,h0+.7],[x,h0+.78]],{m0:1,m1:1});B.box(F,c-w/2,c+w/2,h0+.7,h1,0,x,'flr');capital(F,c,w,h1-.74,h1,x)}
function wreath(F,s,h,r=.42){u('carve');const n=low?8:16;for(let i=0;i<n;i++){const t=i*2*PI/n;if(low)B.box(F,s+cos(t)*r-.1,s+cos(t)*r+.1,h+sin(t)*r-.1,h+sin(t)*r+.1,0,.1,'f');}if(!low)for(let i=0;i<20;i++){const t=i*2*PI/20;for(const[k,g,q]of[[-.075,.6,.05],[.075,-.6,.05],[0,0,.1]])leaf(F,s+cos(t+abs(k))*(r+k),h+sin(t+abs(k))*(r+k),.24,.06,.07,q,t+PI/2+g)}}
function raised(F,a,z,y0,y1,e){sign(B,F,a,z,y0,y1,.05,e,[108,101,88])}
function centre(){const s0=SC-HC,s1=SC+HC,m=s=>2*SC-s;
  // piers with sunk channels; slit windows in their flanks
  for(const e of[-1,1]){const x=t=>SC+e*t,p=[P(x(HC),WN-.02),P(x(HC),CF),P(x(HC-2.67),CF),P(x(HC-2.67),CW-.02)],q=e<0?p:p.slice().reverse(),F=K.fr(q,TOP,28.5,.8);u('stone');B.mould(F,0,F.L,[[.05,TOP],[.05,15.6],[0,15.64]]);courses(F,0,F.L,15.64,28.4);
    const G=K.bare(e<0?[P(x(HC),WN),P(x(HC),CF)]:[P(x(HC),CF),P(x(HC),WN)]);for(const[y,h]of[[16.3,2],[20.9,2.3],[26.1,1.5]]){u('dark');B.box(G,.72,1.22,y-.1,y+h+.1,0,.02,'flrtb');glass(B,G,.8,1.14,y,y+h,.03,0,(K.seed+=37)&255,LOOK.white[1])}}
  // wall behind the pilasters, both sides of the arch
  const F=north(s0+2.67,s1-2.67,CW,TOP,28.5,.7),cs=[54.29,58.24,62.19],all=[...cs,...cs.map(m)],g=all.map(c=>op(F,c,1.67,15.79,19.19)),h=all.map(c=>op(F,c,1.67,20.81,23.76)),t=all.map(c=>op(F,c,1.67,25.6,28.15)),ar={a:F.c(SC-NR),z:F.c(SC+NR),y0:TOP,y1:24.95+NR,r:NR};
  u('stone');K.wall(F,0,F.L,TOP,28.4,[...g,...h,...t,ar]);K.head(F,ar,0,CW-ND);for(const z of[ar.a,ar.z])B.q(F,[z,DOOR,0],[z,DOOR,ND-CW],[z,24.95,ND-CW],[z,24.95,0],[z===ar.a?1:-1,0,0],'s');
  all.forEach((c0,i)=>{const c=F.c(c0);u('stone');win(F,g[i],0,.44,.66);u('stone');win(F,h[i],0,.44,.66);u('stone');const q=t[i];K.reveal(F,q,0,.6,'lrtb');glass(B,F,q.a,q.z,26,q.y1,-.6,1,(K.seed+=37)&255,LOOK.white[1]);u('white');B.box(F,c-.05,c+.05,26,q.y1,-.6,-.5,low?'f':'flr');B.box(F,q.a,q.z,27.3,27.4,-.6,-.5,'f');balus(F,q.a,q.z,25.6,26.42,0);
    u('st');for(const e of[-1,1]){const k=c+e*.96;B.box(F,k-.12,k+.12,TOP,24.1,0,.06,'flr')}B.box(F,c-1,c+1,20.66,20.81,-.3,.14,low?'ft':'flrtb');B.box(F,c-1.05,c+1.05,25.46,25.6,-.2,.12,low?'ft':'flrtb');label(F,c,1.1,19.55,0);hat(F,c,1.3,23.95,25.52,0,1)});
  // giant pilasters
  const pl=[56.27,60.22,64.15,65.88];for(const c0 of[...pl,...pl.map(m)]){const c=F.c(c0);u('stone');if(low){B.box(F,c-.8,c+.8,TOP,15.95,0,.42,'flrt');B.box(F,c-.67,c+.67,15.95,27.66,0,.3,'flr');u('carve');B.box(F,c-.86,c+.86,27.66,28.25,0,.44,'flrb');B.box(F,c-.9,c+.9,28.25,28.4,0,.5,'flrb')}else giant(F,c,1.35,TOP+.1,28.4,.3)}
  u('stone');K.flat([P(s0+2.6,CF+.02),P(s0+2.6,CW-.02),P(s1-2.6,CW-.02),P(s1-2.6,CF+.02)],28.4,-1,[],{ao:.5});
  // archivolt, keystone, imposts
  {const n=low?10:24,P0=(r,i)=>{const a=PI*(1-i/n);return[F.c(SC)+cos(a)*r,24.95+sin(a)*r]};u('st');for(const[r0,r1,x]of low?[[NR,NR+.34,.1]]:[[NR,NR+.1,.05],[NR+.1,NR+.26,.1],[NR+.26,NR+.36,.17]])for(let i=0;i<n;i++){const a=P0(r0,i),b=P0(r0,i+1),c=P0(r1,i+1),d=P0(r1,i),k=PI*(1-(i+.5)/n);B.q(F,[...a,x],[...b,x],[...c,x],[...d,x],[0,0,1]);B.q(F,[...d,x],[...c,x],[...c,0],[...d,0],[cos(k),sin(k),0],'t');if(!low)B.q(F,[...a,x],[...b,x],[...b,0],[...a,0],[-cos(k),-sin(k),0],'t',[.6,.6,.5,.5])}
    for(const e of[-1,1]){const z=F.c(SC)+e*NR,a=min(z,z+e*.42),b=max(z,z+e*.42);B.mould(F,a,b,[[0,24.5],[.06,24.52],[.06,24.66],[.16,24.78],[.16,24.92],[0,24.97]],{m0:e>0?0:1,m1:e>0?1:0})}
    const c=F.c(SC);B.q(F,[c-.2,27.85,.3],[c+.2,27.85,.3],[c+.3,28.55,.42],[c-.3,28.55,.42],[0,0,1]);for(const e of[-1,1])B.q(F,[c+e*.2,27.85,0],[c+e*.2,27.85,.3],[c+e*.3,28.55,.42],[c+e*.3,28.55,0],[e,0,0],'s');B.q(F,[c-.2,27.85,0],[c+.2,27.85,0],[c+.2,27.85,.3],[c-.2,27.85,.3],[0,-1,0],'t',[.5,.5,.6,.6]);if(!low){u('carve');lump(B,F,c,28.2,.24,.3,.2,.33);for(const e of[-1,1]){lump(B,F,c+e*.3,28.42,.13,.13,.18,.28);lump(B,F,c+e*.2,27.98,.09,.12,.14,.26)}}}
  // head: architrave, frieze with the name, big cornice
  const Z=[P(s0,-9),P(s0,CF),P(s1,CF),P(s1,-9)];{const A=K.fr(Z,28.4,30.72,.9);u('stone');B.mould(A,0,A.L,[[0,29.3],[0,30.72]]);}order(Z,[28.4,29.35,30.72,31.78],1.07,{wall:1});
  const X=north(s0,s1,CF);for(const c of[56.2,60.2])for(const k of[c,m(c)])wreath(X,X.c(k),30);raised(X,X.c(SC)-6.6,X.c(SC)+6.6,29.56,30.5,ctx.txt('· IMPERIAL · COLLEGE · OF · SCIENCE · AND · TECHNOLOGY ·','serif'));
  attic(s0,s1,m)}
function attic(s0,s1,m){const d=-.5,a=s0+.5,b=s1-.5,Z=[P(a,-9),P(a,d),P(b,d),P(b,-9)],F=K.fr(Z,31.78,36.9,.8),S=F.S,c=s=>S[1]+s-a;u('stone');B.mould(F,0,F.L,[[.12,31.78],[.12,32.25],[.04,32.34],[0,32.34],[0,35.1]]);
  u('st');B.mould(F,0,F.L,low?[[0,35.05],[.1,35.2],[.34,35.45],[.34,35.58],[0,35.62]]:[[0,35],[.05,35.03],[.05,35.1],[.12,35.16],[.14,35.26],[.3,35.34],[.3,35.46],[.36,35.56],[.36,35.6],[0,35.62]]);
  // sunk panels: a raised frame round each
  const pan=(x0,x1,y0,y1)=>{const w=.09,x=.05;u('st');for(const q of[[x0,x1,y0,y0+w],[x0,x1,y1-w,y1],[x0,x0+w,y0+w,y1-w],[x1-w,x1,y0+w,y1-w]])B.box(F,...q,0,x,low?'f':'flrtb')};
  for(const[x,y]of[[54.3,57.3],[57.9,60.9],[61.4,64]])for(const[p,q]of[[x,y],[m(y),m(x)]])pan(c(p),c(q),32.7,34.7);
  const lines=['· ROYAL · SCHOOL · OF · MINES ·','DEPARTMENT · OF · GEOLOGY ·','ROYAL · COLLEGE · OF · SCIENCE'];lines.forEach((t,i)=>raised(F,c(SC)-2.55+i*.05,c(SC)+2.55-i*.05,34.08-i*.62,34.7-i*.62,ctx.txt(t,'serif')));
  for(const s of[52.2,65.7,m(65.7),m(52.2)]){u('st');B.box(F,c(s)-1.25,c(s)+1.25,31.9,32.62,0,.62,'flrt');const q=P(s,d+.42);ctx.statues.push({k:'rsmputti',fig:1,x:q[0],y:q[1],h:32.62,hd:HD,s:1,look:STONE})}
  // balustrade between solid lengths
  const gaps=[[54.2,56.9],[57.5,60.2],[60.8,63.7],[67.8,69.6],[70.08,71.9]],all=[...gaps,...gaps.slice(0,3).map(([p,q])=>[m(q),m(p)])].sort((p,q)=>p[0]-q[0]);let e=a+2.9;u('stone');for(const[p,q]of[...all,[b-2.9,0]]){if(p>e+.02)B.box(F,c(e),c(p),35.62,36.36,-.34,0,'flrt');e=q}for(const[p,q]of all)balus(F,c(p),c(q),35.62,36.36,-.04);
  u('stone');for(const x of[a,b-2.9]){const q=[P(x,d+.02),P(x+2.9,d+.02),P(x+2.9,-9),P(x,-9)],G=K.bare([q[3],q[0],q[1],q[2]]);B.mould(G,0,G.L,[[0,35.62],[0,36.5],[.12,36.56],[.12,36.72],[0,36.8]]);K.flat(q.slice().reverse(),36.8,1);const R=K.bare([q[2],q[3]]);B.panel(R,0,R.L,35.62,36.8)}
  u('lead');K.flat([P(a,-9),P(a,d),P(b,d),P(b,-9)].reverse(),35.62,1);const R=K.bare([P(b,-9),P(a,-9)]);u('stone');B.panel(R,0,R.L,32,35.62)}
const HD=352.8,STONE=[[.50,.455,.37,.08],[.15,.14,.115,.5],.5,1];
function niche(){const A=[-90,-83,-61,-47,-25,-11.5,11.5,25,47,61,83,90],pt=(a,r=NR)=>P(SC+r*sin(a*RAD),ND-r*cos(a*RAD)),F=K.fr(A.map(a=>pt(a)),DOOR,25.1,.5),S=F.S,sp=24.95;
  const bay=(i,ops)=>{u('inn');K.wall(F,S[i],S[i+1],DOOR,25.1,ops)},o=(i,y0,y1,e=.06)=>({a:S[i]+e,z:S[i+1]-e,y0,y1});
  for(const i of[0,2,4,6,8,10])bay(i,[]);const door=o(5,DOOR,17.6,.02),fan=o(5,18.5,19.1,.02),mid=[3,5,7].map(i=>o(i,20.6,23.6)),lo=[3,7].map(i=>o(i,15.65,17.3)),bl=[1,9].map(i=>o(i,20.6,23.6));
  bay(5,[door,fan,mid[1]]);bay(3,[mid[0],lo[0]]);bay(7,[mid[2],lo[1]]);bay(1,[bl[0]]);bay(9,[bl[1]]);
  for(const q of mid)win(F,q,0,.2,.66,{rv:'lrtb'});for(const q of lo)win(F,q,0,.2,.6,{rv:'lrtb'});u('inn');K.reveal(F,fan,0,.2,'lrtb');glass(B,F,fan.a,fan.z,fan.y0,fan.y1,-.2,3,11,LOOK.oak[1]);K.reveal(F,door,0,.5,'lrtb');glass(B,F,door.a,door.z,door.y0,door.y1,-.5,6,23,LOOK.oak[1]);
  u('inn');for(const q of bl){K.reveal(F,q,0,.12,'lrtb');B.panel(F,q.a,q.z,q.y0,q.y1,-.12)}
  // upright strips between the bays, ledges, the cornice under the dome
  u('inst');for(const i of[0,2,4,6,8,10])B.box(F,S[i]+.08,S[i+1]-.08,DOOR+.9,24.35,0,.05,'flr');
  const C=S[5],D=S[6];B.mould(F,0,S[5]-.12,[[0,DOOR],[.1,DOOR],[.1,DOOR+.72],[.04,DOOR+.8],[0,DOOR+.84]]);B.mould(F,S[6]+.12,F.L,[[0,DOOR],[.1,DOOR],[.1,DOOR+.72],[.04,DOOR+.8],[0,DOOR+.84]]);for(const y of low?[20.3]:[18.2,20.3])for(const[a,b]of[[0,S[5]-.5],[S[6]+.5,F.L]])B.mould(F,a,b,[[0,y],[.05,y+.02],[.1,y+.1],[.1,y+.16],[0,y+.2]]);
  B.mould(F,0,F.L,low?[[0,24.35],[.26,24.66],[.26,24.78],[0,24.84]]:[[0,24.3],[.05,24.32],[.05,24.42],[.12,24.5],[.14,24.6],[.24,24.66],[.24,24.76],[.28,24.8],[0,24.84]]);
  // door case: jambs, shelf, a round hood with a wreathed shield
  for(const[a,b]of[[C-.3,C+.02],[D-.02,D+.3]])B.box(F,a,b,DOOR,18.05,0,.16,'flr');B.mould(F,C-.45,D+.45,[[.1,17.95],[.16,18],[.16,18.1],[.36,18.18],[.36,18.3],[.1,18.36]],{m0:1,m1:1});B.box(F,C-.42,C-.02,19.15,19.35,0,.34,'flrtb');B.box(F,D+.02,D+.42,19.15,19.35,0,.34,'flrtb');
  {const c=(C+D)/2,w=(D-C)/2+.12,n=low?6:12,y=19.35,q=(r,i)=>{const a=PI*(1-i/n);return[c+cos(a)*w*r,y+sin(a)*.98*r]};for(let i=0;i<n;i++){const a=q(1,i),b=q(1,i+1),e=q(1.17,i+1),f=q(1.17,i),k=PI*(1-(i+.5)/n);B.q(F,[...a,.3],[...b,.3],[...e,.34],[...f,.34],[0,0,1]);B.q(F,[...f,.34],[...e,.34],[...e,0],[...f,0],[cos(k),sin(k),0],'t');B.q(F,[...a,0],[...b,0],[...b,.3],[...a,.3],[-cos(k),-sin(k),0],'t',[.5,.5,.7,.7])}u('carve');if(!low){{const P_=[[-.24,.3],[0,.35],[.24,.3],[.25,0],[.13,-.24],[0,-.34],[-.13,-.24],[-.25,0]];P_.forEach((a,i)=>{const b=P_[(i+1)%8],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];B.q(F,[c+b[0],19.85+b[1],.1],[c+a[0],19.85+a[1],.1],[c,19.85,.12],[c,19.85,.12],[m[0]*.5,m[1]*.5,1]);B.q(F,[c+a[0]*1.2,19.85+a[1]*1.2,0],[c+b[0]*1.2,19.85+b[1]*1.2,0],[c+b[0],19.85+b[1],.1],[c+a[0],19.85+a[1],.1],[m[0]*2,m[1]*2,.4],'f',A4(.6))})}for(let i=0;i<22;i++){const t=i*2*PI/22;for(const[k,g,q]of[[-.06,.6,.03],[.06,-.6,.03],[0,0,.08]])leaf(F,c+cos(t)*(.47+k),19.84+sin(t)*(.46+k),.2,.05,.07,q,t+PI/2+g)}}}
  // lanterns either side and the little plates
  for(const i of[1,9]){const c=(S[i]+S[i+1])/2,w=F.at(c,0),z=F.at(c,.42);u('iron');K.rod([w[0],w[1],16.1],[z[0],z[1],16.5],.07);K.rod([z[0],z[1],16.5],[z[0],z[1],16.75],.06);B.lathe(z[0],z[1],[[.05,16.7],[.14,16.8]],6);u('lamp');B.lathe(z[0],z[1],[[.12,16.8],[.21,17.35]],6);u('iron');B.lathe(z[0],z[1],[[.25,17.34],[.22,17.42],[.06,17.62],[0,17.8]],6);B.box(F,c-.35,c+.35,15.65,15.95,0,.03,'flrtb');ctx.glow.push([z[0],z[1],17.1,.7])}
  dome(pt,sp,A)}
// the half dome, cut by five round-headed windows; ribs and sunk coffers
function dome(pt,sp,A){const R=NR,wa=11.5,wy=25.12,ws=25.88,wr=.76,n=low?4:8,rows=low?5:10,at=(a,y,r)=>{const q=pt(a,r??sqrt(max(0,R*R-(y-sp)**2)));return[q[0],q[1],y]},top=28.0-.06,V=(p,k,ao)=>{const c=P(SC,ND),x=[c[0]-p[0],c[1]-p[1],sp-p[2]],l=hypot(...x)||1;return B.v(p[0],p[1],p[2],x[0]/l,x[1]/l,x[2]/l,k,p[2],LM,LM,ao)};
  const cols=[];for(let w=-2;w<=2;w++){const c=w*36;cols.push([c-wa,25.1,0,-1]);for(let i=0;i<=n;i++){const t=i/n*2-1;cols.push([c+t*wa,ws+wr*sqrt(max(0,1-t*t)),1,i])}cols.push([c+wa,25.1,0,-1]);if(w<2)for(const k of low?[.5]:[.25,.5,.75])cols.push([c+wa+(36-2*wa)*k,25.1,0,-1])}cols.unshift([-90,25.1,0,-1]);cols.push([90,25.1,0,-1]);
  u('inn');const grid=cols.map(([a,y0],j)=>{const e0=Math.asin(min(1,(y0-sp)/R));return Array.from({length:rows+1},(_,i)=>{const s0=max(e0,Math.asin((ws-sp)/R)),e=i?s0+(PI/2-.02-s0)*(i-1)/(rows-1):e0;return V(at(a,sp+R*sin(e),R*cos(e)),a*.05,.52-.22*i/rows)})});
  for(let j=0;j<cols.length-1;j++){const p=cols[j],q=cols[j+1];for(let i=0;i<rows;i++){B.tri(grid[j][i],grid[j+1][i],grid[j+1][i+1]);B.tri(grid[j][i],grid[j+1][i+1],grid[j][i+1])}
    if(p[2]&&q[2]&&q[3]>p[3]){const a=at(p[0],p[1]),b=at(q[0],q[1]),c=at(q[0],q[1],R+.2),d=at(p[0],p[1],R+.2);K.face([a,b,c,d],[0,0,-1],{ao:.5})}
    else for(const[z]of[p,q])if(0)0;
  }
  // upright wall between the windows below the dome's first row, and the jambs
  for(let w=-2;w<=2;w++){const c=w*36;for(const e of[-1,1]){const a=c+e*wa,i=[at(a,wy),at(a,ws),at(a,ws,R+.2),at(a,wy,R+.2)],m=pt(c,1),o=pt(a,R);K.face(i,[m[0]-o[0],m[1]-o[1],0],{ao:.6})}
    const F=K.bare([pt(c-wa,R+.2),pt(c+wa,R+.2)]);glass(B,F,0,F.L,wy,ws+wr,0,1,(K.seed+=37)&255,LOOK.white[1],{arch:wr});u('white');if(!low){B.box(F,F.L/2-.05,F.L/2+.05,wy,ws+wr-.02,0,.07,'flr');B.box(F,0,F.L,ws-.06,ws+.04,0,.08,'ftb')}u('inn');K.face([at(c-wa,wy,R-.01),at(c+wa,wy,R-.01),at(c+wa,wy,R+.2),at(c-wa,wy,R+.2)],[0,0,1]);
    {const q=[at(c-wa,25.08,R),at(c+wa,25.08,R),at(c+wa,wy,R-.01),at(c-wa,wy,R-.01)],g=P(SC,ND);K.face(q,[g[0]-q[0][0],g[1]-q[0][1],0])}
    // the piece of dome beside the springing of each arch is closed by the jamb
    for(const e of[-1,1]){const a=c+e*wa,q=[];}}
  if(low)return;u('inst');const rib=(a,w,e0,e1)=>{const n=8;for(let i=0;i<n;i++){const f=(k,s)=>{const e=(e0+(e1-e0)*k/n)*RAD,W=w/max(.25,cos(e))*.9;return at(a+s*W,sp+(R-.05)*sin(e),(R-.05)*cos(e))},p=[f(i,-1),f(i,1),f(i+1,1),f(i+1,-1)],g=P(SC,ND),v=[g[0]-p[0][0],g[1]-p[0][1],sp-p[0][2]];K.face(p,v,{ao:.8})}};
  for(const a of[-72,-54,-36,-18,0,18,36,54,72])rib(a,1.1,a%36?4:34,86);for(const e of[36,56,74]){const m=24;for(let i=0;i<m;i++){const a=-90+180*i/m,b=-90+180*(i+1)/m,f=(x,k)=>at(x,sp+(R-.04)*sin(k*RAD),(R-.04)*cos(k*RAD)),p=[f(a,e),f(b,e),f(b,e+2),f(a,e+2)],g=P(SC,ND);K.face(p,[g[0]-p[0][0],g[1]-p[0][1],sp-p[0][2]],{ao:.8})}}}
const LM=1/2048;
function memorial(s,name,k){const F=north(s-2,s+2,0),c=2,ring=(w,d0,d1,pr)=>{const G=K.bare([P(s-w,d0),P(s-w,d1),P(s+w,d1),P(s+w,d0)]);B.mould(G,0,G.L,pr)},lid=(w,d0,d1,y)=>K.flat([P(s-w,d0),P(s-w,d1),P(s+w,d1),P(s+w,d0)].reverse(),y,1);const y=TOP,b=CW;
  u('stone');ring(1.42,b,2.38,[[0,y],[0,y+.42],[-.04,y+.46]]);lid(1.42,b,2.38,y+.44);u('st');ring(1.3,b,2.26,low?[[.06,y+.44],[0,y+.8]]:[[.1,y+.44],[.1,y+.54],[.04,y+.62],[.06,y+.7],[0,y+.8]]);u('stone');ring(1.2,b,2.16,[[.08,y+.62],[0,y+.86],[0,17.4]]);lid(1.32,b,2.28,y+.66);
  u('st');ring(1.2,b,2.16,low?[[0,17.3],[.26,17.55],[.26,17.68],[0,17.72]]:[[0,17.28],[.05,17.3],[.05,17.38],[.09,17.42],[.2,17.54],[.28,17.58],[.28,17.66],[.22,17.7],[0,17.72]]);u('moss');ring(1.3,b,2.26,[[0,17.7],[0,17.98],[-.04,18.02]]);lid(1.27,b,2.23,18.02);
  // front panel with carved uprights
  const z=2.16;if(!low){u('dark');for(let i=0;i<5;i++)B.box(F,c-.8,c+.8,15.5+i*.085,15.56+i*.085,2.28,2.40,'fbt');u('st');B.box(F,c-1.12,c+1.12,15.94,16.06,z-.1,2.52,'flrtb');for(const e of[-1,1]){const P_=[[2.5,15.94],[2.56,15.86],[2.54,15.76],[2.46,15.7],[2.44,15.6],[2.5,15.48],[2.6,15.38],[2.58,15.31]];for(let i=0;i<7;i++){const[a,p]=P_[i],[d,q]=P_[i+1];B.q(F,[c+e*.95-.14,p,a],[c+e*.95+.14,p,a],[c+e*.95+.14,q,d],[c+e*.95-.14,q,d],[0,d-a,p-q]);for(const g of[-1,1])B.q(F,[c+e*.95+g*.14,p,z],[c+e*.95+g*.14,p,a],[c+e*.95+g*.14,q,d],[c+e*.95+g*.14,q,z],[g,0,0],'s')}}}u('st');for(const e of[-1,1]){B.box(F,c+e*.9-.17,c+e*.9+.17,16.25,17.22,z,z+.06,'flrtb');if(!low){u('carve');for(let i=0;i<11;i++){const y=16.31+i*.082;for(const k of[-1,1])leaf(F,c+e*.9+k*.06,y+.03,.13,.036,.05,z+.06,-PI/2-k*.75+PI);leaf(F,c+e*.9,y,.12,.034,.06,z+.09,PI/2);if(i%4===1)lump(B,F,c+e*.9,y+.03,.05,.05,.07,z+.07)}u('st')}}for(const q of[[-.64,.64,17.12,17.2],[-.64,.64,16.2,16.28],[-.64,-.56,16.28,17.12],[.56,.64,16.28,17.12]])B.box(F,c+q[0],c+q[1],q[2],q[3],z,z+.05,low?'f':'flrtb');
  // back slab with scrolled shoulders, and the eight-sided pedestal of the bust
  u('stone');B.box(F,c-.8,c+.8,18.02,20.1,b,.62,'flrt');u('st');B.box(F,c-.87,c+.87,20.1,20.36,b,.68,'flrtb');B.box(F,c-.52,c+.52,20.36,21.4,b,.52,'flrt');for(const e of[-1,1]){B.box(F,c+e*.68-.13,c+e*.68+.13,20.36,20.62,b,.6,'flrt');if(!low)B.q(F,[c+e*.78,20.62,.5],[c+e*.52,21.1,.5],[c+e*.52,21.1,b],[c+e*.78,20.62,b],[e*.8,.6,0],'s')}
  const q=P(s,1.0),hd=Math.atan2(N[1],N[0]),oct=(r,a,b2,r2=r)=>{for(let i=0;i<8;i++){const t=j=>hd+(j+.5)*PI/4,p=(j,R,h)=>[q[0]+cos(t(j))*R,q[1]+sin(t(j))*R,h],m=hd+(i+1)*PI/4;K.face([p(i,r,a),p(i+1,r,a),p(i+1,r2,b2),p(i,r2,b2)],[cos(m),sin(m),b2-a<.02?(r2<r?1:-1):0])}};
  u('stone');oct(.62,18.02,20.5);u('st');if(low){oct(.62,20.5,20.7,.78);oct(.78,20.7,20.8);oct(.78,20.8,20.81,.2)}else{oct(.66,20.42,20.48);oct(.62,20.48,20.56,.68);oct(.68,20.56,20.66,.78);oct(.8,20.66,20.76);oct(.8,20.76,20.8,.56)}
  if(!low)sign(B,F,c-.24*name.length/4-.1,c+.24*name.length/4+.1,20.12,20.3,1.0+.62*cos(PI/8)+.012,ctx.txt(name,'serif'),[120,112,96]);
  const g=P(s,1.3);ctx.statues.push({k,fig:1,x:g[0],y:g[1],h:18.02,hd:HD,s:1,look:STONE});ctx.glow}
function roofs(){ // one mansard over the long range and the Exhibition Road range; flat lead on top
  const e=k=>Q(k,-1.15),R=[P(1.25,-2.35),P(139.1,-2.35),P(139.1,-11),P(121.4,-11.4),P(121.4,-15.3),P(66.3,-15.3),P(66.3,-20.5),P(26.3,-20.5),P(26.3,-44.6),e(44.1)],I=inset(R,3.3),y0=32.2,y1=36.9;
  for(let i=0;i<R.length;i++){const j=(i+1)%R.length;u('slate');K.face([[...R[i],y0],[...R[j],y0],[...I[j],y1],[...I[i],y1]],[-(I[i][0]-R[i][0]+I[j][0]-R[j][0]),-(I[i][1]-R[i][1]+I[j][1]-R[j][1]),1])}
  u('lead');K.flat(I,y1,1);const G=K.bare([...I,I[0]]);B.mould(G,0,G.L,[[-.05,y1-.22],[.1,y1-.12],[.1,y1+.03],[-.2,y1+.05]]);
  // plain backs in pale brick
  const S=[[139.66,-4],[139.7,-11],[121.4,-11.5],[121.4,-15.3],[66.3,-15.3],[66.3,-20.5],[26.3,-20.5],[26.3,-44.8]].map(p=>P(...p)).concat([Q(44.3,-1.5)]);for(let i=0;i<S.length-1;i++){const F=K.fr([S[i],S[i+1]],9,32.3,1.4),n=floor((F.L-1)/3.4),o=[];for(let k=0;k<n;k++)for(const[a,b]of[[11.4,13.6],[16,19],[20.8,23.6],[25.6,27.8],[29.6,31.2]]){const c=F.L*(k+.5)/n;o.push({a:c-.75,z:c+.75,y0:a,y1:b})}u('brick');K.wall(F,0,F.L,9,32.3,low?[]:o);for(const q of o){if(!low)K.reveal(F,q,0,.14,'lrtb');glass(B,F,q.a,q.z,q.y0,q.y1,low?.02:-.14,1,(K.seed+=37)&255,LOOK.white[1])}u('st');if(!low)for(const q of o)B.box(F,q.a-.1,q.z+.1,q.y0-.12,q.y0,-.1,.08,'ft');B.mould(F,0,F.L,[[0,31.9],[.15,32],[.15,32.28],[-.3,32.32]])}
  for(const[s,d]of[[17.5,-8.5],[51.5,-7.5],[101.5,-8],[122,-7.8]])stack(P(s,d),1.15,.62,35.5,39.3);stack(P(13,-30),.62,1.15,35.5,39.3)}
export function plan(c){const ring=[P(-3.2,2.9),P(49,2.9),P(49,3.15),P(91,3.15),P(91,1.5),P(140.2,1.5),P(140.2,-10.8),P(121,-11.2),P(121,-15),P(66,-15),P(66,-20.2),P(26,-20.2),P(26,-44.4),Q(45.9,2),Q(0,2)];claim(c,[4985],'rsm',[ring,[P(49.5,2.9),P(49.5,5.2),P(90.5,5.2),P(90.5,2.9)]],{keep:['bus','cab']})}   // no tree stands before the centre in any photograph
export function build(c){ctx=c;B=c.B;low=!!B.low;K=new GK(c,LOOK);K.seed=17;B.sel(...P(SC,2),'hero');B.flag=0;B.p2=0;
  wings();yard();centre();niche();for(const e of[-1,1]){obelisk(SC+e*18.24)}memorial(SC-4.85,'WERNHER','rsmwernher');memorial(SC+4.85,'BEIT','rsmbeit');roofs();
  {const q=P(.02,-1.25);ctx.statues.push({k:'rsmarms',fig:1,x:q[0],y:q[1],h:25.5,hd:37.7,s:1,look:STONE})}
  const wl=a=>{for(let i=0;i<a.length-1;i++)c.colliders.push(['w',...a[i],...a[i+1]])},x=[];for(let i=0;i<=8;i++){const a=(-90+22.5*i)*RAD;x.push(P(SC+NR*sin(a),ND-NR*cos(a)))}
  wl([Q(45.5,-.1),Q(45.5,1.65),Q(-.2,1.65),P(-.8,.1),P(SC-20.5,0),P(SC-20.5,2.5),P(SC-3.05,2.5),...x,P(SC+3.05,2.5),P(SC+20.5,2.5),P(SC+20.5,0),P(139.7,0),P(139.7,-11)])}
