// Holy Trinity, Prince Consort Road: G. F. Bodley, 1901-06. A wide front of cream stone between terraces: nave with a great window of six lights under a
// bellcote, a broad aisle to the east, a narrow one and a chapel to the west, three doors below; four traceried windows along the yard.
// Measured off a street photograph solved against the survey's street line: s metres eastward from the west corner, d metres out towards the road.
import{MAT}from'./builder.js?v=87c20b03';
import{sign}from'./facade.js?v=87c20b03';
import{GK}from'./lm_gore_kit.js?v=87c20b03';
import{claim}from'./lm_picc_kit.js?v=87c20b03';
import{arc}from'./gothic.js?v=87c20b03';
import{lump}from'./orders.js?v=87c20b03';
const LOOK={stone:[MAT.ASHLAR,[200,176,132]],st:[MAT.PLAIN,[202,180,138]],weather:[MAT.PLAIN,[150,134,100]],carve:[MAT.PLAIN,[178,156,114]],deep:[MAT.PLAIN,[120,108,84]],slate:[MAT.SLATE,[86,86,88]],lead:[MAT.LEAD,[140,143,142]],oak:[MAT.PLAIN,[58,42,32]],iron:[MAT.PLAIN,[34,34,36]],board:[MAT.PLAIN,[40,36,34]],bframe:[MAT.PLAIN,[74,58,42]],red:[MAT.PLAIN,[92,26,30]],paper:[MAT.PLAIN,[222,224,218]],render:[MAT.STUCCO,[204,200,190]],brick:[MAT.BRICK,[148,84,62]],bell:[MAT.PLAIN,[62,58,46]],white:[MAT.PLAIN,[226,224,216]]};
const O=[-3911.83,-1107],L=24.542,T=[.99338,.1149],N=[.1149,-.99338];
export const P=(s,d=0)=>[O[0]+T[0]*s+N[0]*d,O[1]+T[1]*s+N[1]*d];
const{max,min,sin,cos,abs,PI,hypot,sqrt,round,floor}=Math;
const C=13.25,WL=-.18,WU=-.3,GL=-.74;    // nave centre line; lower wall, upper wall, glass
let B,K,ctx,low,F;
const u=(n,k)=>K.u(n,k);
// a face in wall coordinates [s,h,d] that finds its own normal, turned towards the hint; hint 0 keeps the winding of a sweep
function q4(G,a,b,c,d,hint,ao=1){const U=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],V=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]],l=hypot(...n);if(l<1e-7){const Z=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];n=[V[1]*Z[2]-V[2]*Z[1],V[2]*Z[0]-V[0]*Z[2],V[0]*Z[1]-V[1]*Z[0]];l=hypot(...n)||1}const k=(hint===0||n[0]*hint[0]+n[1]*hint[1]+n[2]*hint[2]<0?-1:1)/l;n=n.map(v=>v*k);const f=abs(n[2])>.7?'f':abs(n[1])>.7?'t':'s';B.q(G,a,b,c,d,n,f,ao===1?null:[ao,ao,ao,ao])}
// outline of a pointed opening, counter-clockwise from the left foot
const hole=(c,w,y0,sp,r,n=low?6:10)=>[[c-w,y0],[c+w,y0],...arc(w,r,n).reverse().map(p=>[c+p[0],sp+p[1]])];
const up=(c,w,y0,sp,r,n=low?6:10)=>[[c-w,y0],...arc(w,r,n).map(p=>[c+p[0],sp+p[1]]),[c+w,y0]];
// mouldings swept round a pointed opening; prof = [[inset, depth, shade]…], outermost first
function jamb(G,c,w,y0,sp,r,prof,o={}){const R=prof.map(([i,d])=>up(c,w-i,o.sill?y0+(o.sill(d)||0):y0,sp,r-i*(o.k??1.15)).map(p=>[...p,d]));for(let j=0;j<R.length-1;j++)for(let i=0;i<R[j].length-1;i++){const a=R[j][i],b=R[j][i+1];q4(G,a,b,R[j+1][i+1],R[j+1][i],0,prof[j][2]??1)}}
// a stone rib of chamfered section along points [s,h]
function rib(G,A,w,d0,d1){const n=A.length,S=A.map((p,i)=>{const a=A[max(0,i-1)],b=A[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]}),at=(i,k,d)=>[A[i][0]+S[i][0]*w*k,A[i][1]+S[i][1]*w*k,d];
  for(let i=0;i<n-1;i++){if(low){q4(G,at(i,-.5,d1),at(i+1,-.5,d1),at(i+1,.5,d1),at(i,.5,d1),[0,0,1]);continue}q4(G,at(i,-.16,d1),at(i+1,-.16,d1),at(i+1,.16,d1),at(i,.16,d1),[0,0,1]);for(const e of[-1,1])q4(G,at(i,e*.16,d1),at(i+1,e*.16,d1),at(i+1,e*.5,d0),at(i,e*.5,d0),[S[i][0]*e,S[i][1]*e,.6],.52)}}
// net tracery: every mullion forks at the springing and the forks cross from side to side up into the head
function tracery(G,c,w,y0,sp,r,n,d,o={}){const A=arc(w,r,24),half=y=>{const h=y-sp;if(h<=0)return w;if(h>=r)return 0;for(let i=0;i<12;i++){const a=A[i],b=A[i+1];if(a[1]<=h&&b[1]>=h)return-(a[0]+(b[0]-a[0])*(h-a[1])/(b[1]-a[1]||1))}return 0},lw=2*w/n,mw=o.mw??.11,h=lw*(o.h??1.15),d0=d+.02,d1=d+.2,foot=sp-(o.drop??.25),clip=(Q,e=0)=>{let run=[];const out=[];for(const p of Q){if(abs(p[0]-c)<=half(p[1])+e)run.push(p);else{if(run.length>1)out.push(run);run=[]}}if(run.length>1)out.push(run);return out};
  for(let i=1;i<n;i++){const x=c-w+i*lw,main=o.main&&i===n/2;rib(G,[[x,y0],[x,main?foot+.15:foot]],main?mw*1.7:mw,d0,d1+(main?.07:0))}
  if(o.transom)B.box(G,c-w,c+w,o.transom-.07,o.transom+.07,d0,d1+.04,low?'f':'ftb');
  const m=low?3:5,wave=(x,e,main)=>{const Q=[[x,foot]];let s=e,X=x,y=foot;for(let k=0;k<9&&y<sp+r;k++){for(let i=1;i<=m;i++){const t=i/m;Q.push([X+s*lw/2*(1-cos(PI*t))/2,y+h*t])}X+=s*lw/2;y+=h;s=-s}return Q};
  if(!(low&&o.cheap))for(let i=0;i<=n;i++)for(const e of[-1,1]){if((i===0&&e<0)||(i===n&&e>0))continue;for(const Q of clip(wave(c-w+i*lw,e)))rib(G,Q,mw*.8,d0,d1-.03)}
  if(o.main){const W=w/2,rr=(r)*.80;for(const e of[-1,1])rib(G,arc(W,rr,low?6:12).map(p=>[c+e*W+p[0],foot+.15+p[1]]).filter(p=>abs(p[0]-c)<=half(p[1])+.05),mw*1.5,d0,d1+.07)}
  // cusps: a pair of little points in each light's head and each mesh
  if(!low){const z=d1-.05;for(let i=0;i<n;i++){const x=c-w+(i+.5)*lw;for(const g of[-1,1])cusp(G,[x+g*(lw/2-mw*.35),foot+h*.05],[x+g*lw*.2,foot+h*.42],[x+g*lw*.3,foot+h*.62],z)}
    for(let k=1;k<8;k++)for(let i=0;i<=n;i++){const x=c-w+(i+(k%2?0:.5))*lw,y=foot+(k+1)*h;if(k%2===0&&i===n)continue;for(const g of[-1,1])for(const v of[-1,1]){const at=t=>[x+g*lw/2*(1-cos(PI*t))/2,y+v*(h-h*t)],A=at(.34),B_=at(.64),M=[x+g*lw*.13,y+v*h*.27];if(abs(A[0]-c)>half(A[1])||abs(B_[0]-c)>half(B_[1]))continue;cusp(G,A,M,B_,z)}}}}
function cusp(G,a,b,c,d){const V=p=>B.fv(G,p[0],p[1],d,0,0,1,p[0],p[1],.9),i=[a,b,c].map(V),t=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);t>0?B.tri(i[0],i[1],i[2]):B.tri(i[0],i[2],i[1])}
function pane(G,c,w,y0,sp,r,d){const k=K.seed=(K.seed*5+37)&255,S=[B.M,B.m,B.c,B.emis,B.p2,B.flag],A=hole(c,w,y0,sp,r),x0=c-w,y1=sp+r,W=2*w,H=y1-y0;B.M=B.mesh('hglass');B.m=min(255,round(W*12));B.emis=min(255,round(H*12));B.p2=k;B.flag=10;B.c=[70,70,66];const V=p=>B.fv(G,p[0],p[1],d,0,0,1,(p[0]-x0)/W,(p[1]-y0)/H,.8),z=V([c,(y0+sp)/2]),I=A.map(V);for(let i=0;i<I.length;i++)B.tri(z,I[i],I[(i+1)%I.length]);[B.M,B.m,B.c,B.emis,B.p2,B.flag]=S}
// drip moulding over a pointed head, ending in stops
function drip(G,c,w,sp,r,d,t=.13,x=.13){const n=low?6:12,a=arc(w+.04,r+.04,n),b=arc(w+t+.04,r+t*1.25+.04,n);for(let i=0;i<n;i++){const p=[c+a[i][0],sp+a[i][1]],q=[c+a[i+1][0],sp+a[i+1][1]],e=[c+b[i+1][0],sp+b[i+1][1]],f=[c+b[i][0],sp+b[i][1]],m=[(p[0]+q[0])/2-c,1];q4(G,[...p,d+x],[...q,d+x],[...e,d+x*.55],[...f,d+x*.55],[0,.3,1]);if(!low)q4(G,[...p,d],[...q,d],[...q,d+x],[...p,d+x],[-m[0],-1,0],.5);q4(G,[...f,d+x*.55],[...e,d+x*.55],[...e,d],[...f,d],[m[0],1,0])}
  if(!low)for(const e of[-1,1])B.box(G,c+e*(w+.11)-.1,c+e*(w+.11)+.1,sp-.16,sp+.02,d,d+x+.03,'flrtb')}
// a whole window: glass, tracery, moulded jambs, hood. The wall leaves the hole open.
function light(G,c,w,y0,sp,r,n,o={}){const d=o.d??WU,g=o.g??GL,i=o.in??.24,w1=w-i,r1=r-i*1.15;u('st');jamb(G,c,w,y0,sp,r,low?[[0,d,.9],[i,g,.6]]:[[0,d,1],[.07,d-.02,.35],[.08,d-.13,1],[i*.6,d-.17,.35],[i*.64,d-.29,.9],[i,g,.5]],{sill:0});
  q4(G,[c-w,y0,d],[c+w,y0,d],[c+w1,y0+.3,g],[c-w1,y0+.3,g],[0,1,.5]);pane(G,c,w1,y0+.28,sp,r1,g);u('st');tracery(G,c,w1,y0+.12,sp,r1,n,g,o);if(o.hood!==0)drip(G,c,w,sp,r,d);return hole(c,w,y0,sp,r)}
// string course along a broken line, seen from the front
function course(G,Q,d,t=.2,x=.16){for(let i=0;i<Q.length-1;i++){const[a,b]=[Q[i],Q[i+1]];if(abs(b[0]-a[0])<.02){const e=b[1]<a[1]?1:-1;B.box(G,a[0]-.1,a[0]+.1,min(a[1],b[1]),max(a[1],b[1]),d,d+x*.8,'flr');continue}
    const V=(p,h,z)=>[p[0],p[1]+h,d+z];q4(G,V(a,-t,0),V(b,-t,0),V(b,-t*.45,x),V(a,-t*.45,x),[0,-1,.4],.5);q4(G,V(a,-t*.45,x),V(b,-t*.45,x),V(b,-t*.2,x),V(a,-t*.2,x),[0,0,1]);q4(G,V(a,-t*.2,x),V(b,-t*.2,x),V(b,.12,0),V(a,.12,0),[0,1,.4])}}
// coping on a wall top given as a broken line from west to east; back = thickness
function cope(G,Q,d,th=.5,t=.2,x=.1){u('weather');for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1];if(abs(b[0]-a[0])<.02){continue}const V=(p,h,z)=>[p[0],p[1]+h,d+z];q4(G,V(a,-t,0),V(b,-t,0),V(b,-t*.7,x),V(a,-t*.7,x),[0,-1,0],.5);q4(G,V(a,-t*.7,x),V(b,-t*.7,x),V(b,-.03,x),V(a,-.03,x),[0,0,1]);q4(G,V(a,-.03,x),V(b,-.03,x),V(b,.06,-th/2),V(a,.06,-th/2),[0,1,.1]);q4(G,V(a,.06,-th/2),V(b,.06,-th/2),V(b,-.06,-th-.05),V(a,-.06,-th-.05),[0,1,-.1]);if(!low)q4(G,V(a,-.06,-th-.05),V(b,-.06,-th-.05),V(b,-t,-th-.05),V(a,-t,-th-.05),[0,0,-1])}}
// pier with a gabled offset near its head: runs to y1, the gablet from yb to yt
function pier(G,a,z,y0,yb,yt,d0,d1){const c=(a+z)/2;u('stone');B.box(G,a,z,y0,yb,d0,d1,'flr');
  // gablet: two little slopes and a pointed face
  const e=.09,A=[a-e,yb-.05],Z=[z+e,yb-.05],M=[c,yt];B.tri(...[[a,yb],[z,yb],[c,yt-.2]].map(p=>B.fv(G,p[0],p[1],d1,0,0,1,p[0],p[1],1)));u('st');for(const[p,s]of[[A,-1],[Z,1]]){q4(G,[...p,d1+.06],[...M,d1+.06],[...M,d0],[...p,d0],[s,.6,0]);if(!low){const i=[p[0]-s*.13,p[1]],m=[c,yt-.26];q4(G,[...p,d1+.06],[...M,d1+.06],[...m,d1+.06],[...i,d1+.06],[0,0,1]);q4(G,[...i,d1+.06],[...m,d1+.06],[...m,d1],[...i,d1],[-s,-.6,0],.5)}}if(!low){u('carve');lump(B,G,c,yt+.05,.13,.16,.16,d1-.04)}}
// weathered plinth
const plinth=(G,a,z,y0,y1,d,x=.12)=>{u('stone');B.box(G,a,z,y0,y1-.28,d,d+x,'flr');u('weather');B.mould(G,a,z,[[d+x,y1-.28],[d+x+.05,y1-.25],[d+x+.05,y1-.19],[d,y1]],{m0:0,m1:0});for(const[s,n]of[[a,-1],[z,1]])q4(G,[s,y1-.28,d],[s,y1-.25,d+x+.05],[s,y1-.19,d+x+.05],[s,y1,d],[n,0,0])};
const nh=(c,w,y0,y1)=>hole(c,w,y0,y1-w*2.6,w*1.1,low?4:6);
// canopied niche, empty as they stand today: back, side shafts, bracket, crocketed canopy
function niche(G,c,w,y0,y1,d,o={}){const D=.34,sp=y1-w*2.6;u('deep');if(!o.flat){const H=nh(c,w,y0,y1);K.sheet(G,H,d-D,[],1,.5);u('st');jamb(G,c,w,y0,sp,w*1.1,[[0,d,.9],[.02,d-D,.5]]);q4(G,[c-w,y0,d],[c+w,y0,d],[c+w,y0,d-D],[c-w,y0,d-D],[0,1,0],.7)}
  u('carve');B.mould(G,c-w-.08,c+w+.08,low?[[d,y0-.3],[d+.22,y0-.06],[d+.22,y0]]:[[d,y0-.34],[d+.05,y0-.32],[d+.07,y0-.24],[d+.18,y0-.12],[d+.18,y0-.08],[d+.24,y0-.05],[d+.24,y0],[d,y0+.01]],{m0:1,m1:1});if(!o.noped&&!low)B.box(G,c-.13,c+.13,y0,y0+.3,d-D,d-.02,'flrt');
  if(o.plain)return;
  for(const e of[-1,1]){const x=c+e*(w+.07);rib(G,[[x,y0-.02],[x,y1-.25]],.1,d,d+.1);if(!low){B.q(G,[x-.05,y1-.25,d+.07],[x+.05,y1-.25,d+.07],[x,y1+.05,d+.03],[x,y1+.05,d+.03],[0,.2,1]);lump(B,G,x,y1+.06,.05,.07,.06,d)}}
  // ogee head with leaves climbing it
  const og=[[w,sp],[w*.96,sp+w*.55],[w*.62,sp+w*1.15],[w*.26,sp+w*1.65],[.05,y1-.1],[0,y1+.12]];for(const e of[-1,1]){rib(G,og.map(p=>[c+e*p[0],p[1]]),.1,d,d+.2);if(!low)for(let i=1;i<5;i++){const p=og[i],t=e*.05+p[0]*e;crocket(G,c+t,p[1]+.05,.12,e,d+.1)}}if(!low){crocket(G,c-.02,y1+.14,.14,-1,d+.1);crocket(G,c+.02,y1+.14,.14,1,d+.1);for(const e of[-1,1])cusp(G,[c+e*w*.95,sp-.02],[c+e*w*.35,sp+w*.2],[c+e*w*.8,sp+w*.65],d+.05)}
  else B.box(G,c-.12,c+.12,y1-.3,y1+.1,d,d+.14,'flrt')}
// a curled leaf on a slope
function crocket(G,x,y,r,e,d){const a=[x,y-r*.45,d],b=[x,y+r*.4,d],m=[x+e*r*.6,y+r*.02,d+r*.7],t=[x+e*r*1.35,y+r*.85,d+r*.45];q4(G,a,m,t,t,[e,-1,1],.8);q4(G,b,m,t,t,[-e*.2,1,1]);q4(G,a,m,b,b,[0,0,1],.9)}
// a door: deep mouldings in orders, a pair of oak leaves with long hinges
function door(c,w,wo,y0,sp,r,ro,ds){const i=w-wo,k=(r-ro)/i,g=WL-.95;u('st');jamb(F,c,w,y0,sp,r,low?[[0,WL,.95],[i*.5,WL-.4,.8],[i,g+.15,.55]]:[[0,WL,1],[i*.09,WL-.02,.35],[i*.1,WL-.15,1],[i*.24,WL-.13,.75],[i*.3,WL-.2,.3],[i*.33,WL-.36,.95],[i*.47,WL-.33,.7],[i*.53,WL-.41,.27],[i*.56,WL-.56,.85],[i*.7,WL-.53,.6],[i*.77,WL-.62,.24],[i*.8,WL-.76,.7],[i,g+.12,.4]],{k});
  drip(F,c,w,sp,r,WL,.14,.13);u('oak');const H=hole(c,wo+.02,y0,sp,ro+.02);K.sheet(F,H,g+.12,[],1,.62);const top=x=>{const A=arc(wo,ro,16);for(let j=0;j<16;j++)if(A[j][0]<=x&&A[j+1][0]>=x)return sp+A[j][1]+(A[j+1][1]-A[j][1])*(x-A[j][0])/(A[j+1][0]-A[j][0]||1);return sp};if(!low){for(let x=-wo+.16;x<wo;x+=.16)B.box(F,c+x-.012,c+x+.012,y0,top(x),g+.12,g+.145,'flr',.5);B.box(F,c-.05,c+.05,y0,top(0),g+.12,g+.19,'flr',.7);u('iron');for(const h of[y0+.45,sp-.15])for(const e of[-1,1])B.box(F,c+e*wo*.52-wo*.4,c+e*wo*.52+wo*.4,h-.035,h+.035,g+.14,g+.17,'ft')}
  u('weather');const s=[P(c-w-.05,WL+.14),P(c+w+.05,WL+.14),P(c+w+.05,g),P(c-w-.05,g)];K.flat(s,y0+.005,1);B.box(F,c-w-.05,c+w+.05,11.9,y0,WL-.2,WL+.14,'f');
  // shafts either side, from the string to the ground, with caps half way
  for(const e of[-1,1]){const x=c+e*(w+.16);u('st');rib(F,[[x,16.1],[x,ds]],.17,WL,WL+.16);rib(F,[[x,12.6],[x,15.95]],.11,WL,WL+.11);u('carve');B.mould(F,x-.1,x+.1,low?[[WL,15.9],[WL+.2,16.05],[WL+.2,16.12]]:[[WL,15.86],[WL+.12,15.9],[WL+.12,15.95],[WL+.22,16.04],[WL+.22,16.1],[WL+.1,16.16]],{m0:1,m1:1});u('st');B.mould(F,x-.1,x+.1,[[WL+.24,12.15],[WL+.24,12.45],[WL+.17,12.55],[WL+.19,12.62],[WL+.08,12.74]],{m0:1,m1:1})}return hole(c,w,y0,sp,r)}
function front(){F=K.fr([P(0),P(L)],12,41,.8);const y0=12,D1=12.34;
  // lower wall with its three doors
  const dr=[door(C,1.35,.8,D1,14.7,1.0,.6,17.75),door(20.87,1.32,.88,D1,14.35,1.1,.72,18.05),door(6.1,1.02,.64,D1,14.45,1.0,.66,18.05)];
  const win=[light(F,C,2.06,18.35,26.86,3.72,6,{main:1,transom:22.5,mw:.12,in:.22}),light(F,20.87,1.44,18.5,22.75,2.12,3,{h:.95}),light(F,6.15,1.1,18.5,22.75,2.05,3,{h:1.1,mw:.09}),light(F,2.62,.77,14.8,18.2,1.55,2,{d:WL,h:1.0,mw:.09})];
  u('stone');K.sheet(F,[[9,y0],[17.55,y0],[17.55,17.95],[9,17.95]],WL,[dr[0]]);K.sheet(F,[[18.65,y0],[22.97,y0],[22.97,18.25],[18.65,18.25]],WL,[dr[1],nh(20.87,.2,15.9,17.6)]);K.sheet(F,[[4.62,y0],[7.95,y0],[7.95,18.25],[4.62,18.25]],WL,[dr[2],nh(6.1,.2,15.9,17.6)]);
  K.sheet(F,[[1.15,y0],[3.7,y0],[3.7,23.4],[1.15,23.4]],WL,[win[3]]);
  // nave wall: one plane from the string to the bellcote, with a raking string across it
  const bw=1.6,bl=C-bw,br=C+bw,g0=8.65,g1=2*C-g0,gA=[C,33.35],gL=[8.95,26.87],gR=[2*C-8.95,26.87],op=[[C-.68,.39],[C+.68,.39]],bh=op.map(([c,w])=>hole(c,w,34.6,35.85,.68));
  u('stone');K.sheet(F,[[9,17.95],[17.55,17.95],[17.55,24.8],[18.85,24.8],[18.85,27.65],[g1,27.5],[br,31.95],[br,36.2],[C,39.43],[bl,36.2],[bl,31.95],[g0,27.4],[7.75,27.3],[7.75,24.8],[9,24.8]],WU,[win[0],[[C-.49,31.12],[C+.49,31.12],[C+.49,32.05],[C-.49,32.05]],...bh,...[-1,1].flatMap(e=>[nh(C+e*2.84,.23,23.15,25.95),nh(C+e*2.84,.23,18.5,21.5)])]);
  // the aisles' walls and their parapets, which stand a little forward
  const pR=[[18.85,26.6],[19.3,26.5],[22.05,25.2],[24,25.27]],sR=[[18.65,25.9],[20.9,24.8],[22.4,24.27],[24,24.27]],pL=[[0,24.05],[2.1,24.05],[2.1,23.5],[3.1,23.5],[3.1,24.12],[3.95,24.12],[3.95,24.5],[5.15,24.5],[7.85,26.3]],sL=[[0,23.2],[4.62,23.2],[4.62,23.75],[6.35,24.45],[7.85,25.2]],dp=-.1;
  K.sheet(F,[[18.65,18.25],[22.97,18.25],[22.97,24.5],[20.9,25],[18.65,26]],WU,[win[1]]);K.sheet(F,[[4.62,18.25],[7.95,18.25],[7.95,25.4],[6.35,24.6],[4.62,24]],WU,[win[2]]);
  K.sheet(F,[...sR,...pR.slice().reverse()],dp);K.sheet(F,[...sL,...pL.slice().reverse()],dp);q4(F,[18.85,24.8,WU],[18.85,26.6,WU],[18.85,26.6,dp],[18.85,24.8,dp],[-1,0,0]);q4(F,[7.85,24.8,WU],[7.85,26.3,WU],[7.85,26.3,dp],[7.85,24.8,dp],[1,0,0]);
  // strings and the soffits over them
  u('st');course(F,sL.slice(0,2),dp,.22,.14);course(F,sL.slice(2),dp,.22,.14);course(F,[gL,gA],WU,.24,.17);course(F,[gA,gR],WU,.24,.17);course(F,sR,dp,.22,.14);
  for(const Q of[sR,sL])for(let i=0;i<Q.length-1;i++)q4(F,[...Q[i],dp],[...Q[i+1],dp],[...Q[i+1],WU],[...Q[i],WU],Q[i][0]===Q[i+1][0]?[1,0,0]:[0,-1,0],.5);
  // copings
  for(const Q of[[pL[0],pL[1]],[pL[2],pL[3]],[pL[4],pL[5]],pL.slice(6),pR.map((p,i)=>i===3?[24.05,p[1]]:p)])cope(F,Q,dp,.45,.22,.1);for(const Q of[[[7.7,27.3],[g0,27.4],[bl,31.95]],[[br,31.95],[g1,27.5],[18.95,27.65]]])cope(F,Q,WU,.5,.22,.1);cope(F,[[bl-.12,36.1],[C,39.45]],WU,1.15,.24,.1);cope(F,[[C,39.45],[br+.12,36.1]],WU,1.15,.24,.1);
  u('stone');for(const[x,a,b,n,d]of[[2.1,23.5,24.05,1,dp],[3.1,23.5,24.12,-1,dp],[3.95,24.12,24.5,-1,dp],[7.75,26,27.3,-1,WU],[18.85,26.4,27.65,1,WU]])q4(F,[x,a,d],[x,b,d],[x,b,d-.5],[x,a,d-.5],[n,0,0]);
  // backs of the parapets and of the gable
  const G=K.bare([P(L,-.6),P(0,-.6)]);K.sheet(G,[[24,23.4],[24,25.27],[22.05,25.2],[19.3,26.5],[18.85,26.6],[18.85,27.65],[g1,27.5],[br,31.95],[bl,31.95],[g0,27.4],[7.75,27.3],[7.75,26.3],[5.15,24.5],[3.95,24.5],[3.95,24.12],[3.1,24.12],[3.1,23.5],[2.1,23.5],[2.1,24.05],[0,24.05],[0,23.4]].map(([s,h])=>[L-s,h]),0);
  // strings at the foot of the windows, with long weathered sills
  for(const[a,z,y]of[[9,17.55,17.95],[18.65,22.97,18.25],[4.62,7.95,18.25]]){u('weather');B.mould(F,a,z,[[WL,y-.28],[WL+.05,y-.24],[WL+.2,y-.12],[WL+.2,y-.05],[WU,y+.36]],{m0:0,m1:0})}
  // piers between the bays
  const pr=[[0,1.15,21.7,22.98],[3.7,4.62,21.7,23.05],[7.95,9,24.92,26.75],[17.55,18.65,24.92,26.75],[22.97,24,22.62,24.2]];for(const[a,z,b,t]of pr){pier(F,a,z,y0,b,t,-.3,.04);if(t<26){u('stone');B.panel(F,a,z,b-.1,t+.1,dp-.005);for(const[x,n]of[[a,-1],[z,1]])q4(F,[x,b-.1,dp],[x,t+.1,dp],[x,t+.1,WU],[x,b-.1,WU],[n,0,0])}}
  // low buttress on the east corner
  u('stone');B.box(F,24,L,y0,19.75,-1.1,0,'fr');u('weather');q4(F,[24,20.25,.03],[L+.06,19.75,.03],[L+.06,19.75,-1.1],[24,20.25,-1.1],[.5,1,0]);u('stone');q4(F,[24,19.75,0],[L,19.75,0],[24,20.23,0],[24,20.23,0],[0,0,1]);
  // plinths
  for(const[a,z]of[[0,1.15],[1.15,3.7],[3.7,4.62],[7.95,9],[17.55,18.65],[22.97,L]])plinth(F,a,z,y0,a===1.15?13.4:13.2,a===1.15?WL:.02,.1);for(const[a,z]of[[9,11.5],[15,17.55],[18.65,19.25],[22.5,22.97],[7.42,7.95],[4.62,4.78]])plinth(F,a,z,y0,13.2,WL,.24);
  // the nave's four tall niches with their frames
  for(const e of[-1,1]){const c=C+e*2.84;u('st');for(const g of[-1,1]){const x=c+g*.44;rib(F,[[x,18.15],[x,26.35]],.1,WU,WU+.12)}niche(F,c,.23,23.15,25.95,WU,{});niche(F,c,.23,18.5,21.5,WU,{});u('carve');shield(F,c,22.4,.17,.24,WU);B.mould(F,c-.62,c+.62,[[WU,26.3],[WU+.17,26.38],[WU+.17,26.46],[WU,26.58]],{m0:1,m1:1})}
  niche(F,20.87,.2,15.9,17.6,WL,{noped:1});niche(F,6.1,.2,15.9,17.6,WL,{noped:1});
  {const c=C;u('st');for(const e of[-1,1])B.box(F,c+e*.33-.05,c+e*.33+.05,16.25,17.67,WL,WL+.06,'flr');u('deep');B.panel(F,c-.28,c+.28,16.25,17.67,WL+.012,[.6,.6,.5,.5]);niche(F,c,.28,16.25,17.8,WL,{flat:1,plain:1,noped:1})}
  // pierced panel in the gable
  {const y=31.585,w=.49,d=WU-.28;u('deep',.7);B.panel(F,C-w,C+w,y-w,y+w,d);u('st');K.reveal(F,{a:C-w,z:C+w,y0:y-w+.025,y1:y+w-.025},WU,.28,'lrtb');if(!low)for(let i=0;i<4;i++){const a=PI/4+i*PI/2,Q=Array.from({length:9},(_,j)=>{const t=j/8*2*PI;return[C+cos(a)*.21+cos(t)*.19,y+sin(a)*.21+sin(t)*.19]});rib(F,Q,.07,d,d+.14)}else for(const e of[-1,1])K.bar(F,[C-w,y-e*w],[C+w,y+e*w],.09,d+.1,0);u('carve');B.box(F,C-w-.06,C+w+.06,y+w-.02,y+w+.08,WU,WU+.08,'ftb')}
  // notices
  const bd=(a,z,y,h,c,lamp)=>{u(c);B.box(F,a,z,y,y+h,WL,WL+(lamp?.08:.14),'flrtb');if(lamp){u('iron');B.box(F,a+.1,z-.1,y+h+.1,y+h+.16,WL,WL+.3,'flrtb')}};bd(9.6,11,13.95,1.05,'board',1);bd(15.5,16.9,13.8,1.05,'board',1);bd(18.72,19.3,13.6,1.2,'red');bd(22.2,23.0,13.45,1.35,'red');for(const[a,y,t]of[[9.6,13.95,['HOLY TRINITY','PRINCE CONSORT ROAD']],[15.5,13.8,['CHURCH OF ENGLAND','HOLY TRINITY']]]){u('bframe');if(!low)for(const q of[[a,a+1.4,y,y+.05],[a,a+1.4,y+1,y+1.05],[a,a+.05,y,y+1.05],[a+1.35,a+1.4,y,y+1.05]])B.box(F,...q,WL+.08,WL+.11,'flrtb');t.forEach((w,i)=>sign(B,F,a+.15+i*.05,a+1.25-i*.05,y+.66-i*.26,y+.84-i*.24,WL+.1,ctx.txt(w,'serif'),[196,172,112]))}
  if(!low){u('paper');for(const[a,y,w,h]of[[18.9,14.15,.26,.36],[22.34,13.55,.25,.42],[22.64,13.55,.25,.4]])B.panel(F,a,a+w,y,y+h,WL+.145)}
  bell(bl,br,op)}
function shield(G,c,y,w,h,d){const A=[[-1,1],[1,1],[1,-.1],[.6,-.65],[0,-1],[-.6,-.65],[-1,-.1]].map(([a,b])=>[c+a*w,y+b*h]);for(let i=0;i<7;i++){const a=A[i],b=A[(i+1)%7],m=[(a[0]+b[0])/2-c,(a[1]+b[1])/2-y];q4(G,[...a,d+.07],[...b,d+.07],[c,y,d+.13],[c,y,d+.13],[0,0,1]);q4(G,[...a,d],[...b,d],[...b,d+.07],[...a,d+.07],[...m,0],.6)}}
// bellcote: a slab a little over a metre thick rising off the gable, two openings with bells, three shafts on corbels
function bell(bl,br,op){const D=1.45,y0=31,S=36.2;u('stone');for(const[x,n]of[[bl,-1],[br,1]]){const G=n>0?K.bare([P(x,WU),P(x,-D)]):K.bare([P(x,-D),P(x,WU)]);B.panel(G,0,G.L,y0,34.1);u('weather');B.mould(G,0,G.L,[[0,34.02],[.1,34.08],[.1,34.14],[0,34.36]]);u('stone');B.panel(G,0,G.L,34.2,S)}
  const G=K.bare([P(L,-D),P(0,-D)]),m=s=>L-s;K.sheet(G,[[m(br),y0],[m(bl),y0],[m(bl),S],[m(C),39.43],[m(br),S]],0,op.map(([c,w])=>hole(m(c),w,34.6,35.85,.68)));
  for(const[c,w]of op){u('st');jamb(F,c,w,34.6,35.85,.68,[[0,WU,.9],[.05,WU-.12,.6],[.05,-D,.6]]);q4(F,[c-w,34.6,WU],[c+w,34.6,WU],[c+w,34.6,-D],[c-w,34.6,-D],[0,1,0],.7);const q=P(c,-D*.5);u('bell');B.lathe(q[0],q[1],[[.31,34.95],[.28,35.05],[.19,35.3],[.16,35.5],[.06,35.6],[0,35.62]],low?6:10);u('iron');B.box(F,c-w,c+w,35.62,35.74,-D*.5-.07,-D*.5+.07,'flrtb')}
  for(const[x,y,t]of[[C-1.36,33.1,36.1],[C,33.55,36.75],[C+1.36,33.1,36.1]]){u('st');rib(F,[[x,y],[x,t]],.17,WU,WU+.15);if(!low){q4(F,[x-.085,t,WU+.1],[x+.085,t,WU+.1],[x+.03,t+.35,WU],[x-.03,t+.35,WU],[0,.3,1]);u('carve');lump(B,F,x,y-.1,.15,.2,.2,WU);lump(B,F,x-.07,y-.02,.07,.09,.24,WU);lump(B,F,x+.07,y-.02,.07,.09,.24,WU)}}
  u('carve');if(!low){shield(F,C,37.55,.34,.44,WU);for(let i=-2;i<=2;i++)B.box(F,C+i*.12-.04,C+i*.12+.04,38.12,38.26+(i%2?0:.07),WU,WU+.1,'flrt');B.box(F,C-.31,C+.31,38.04,38.14,WU,WU+.12,'flrtb')}}
// battlements along a wall, from a to z
function battle(G,a,z,y,d=0){const n=max(1,round((z-a)/2.3)),w=(z-a)/n;u('stone');B.panel(G,a,z,y-.5,y,d);for(let i=0;i<n;i++){const p=a+i*w,q=p+w*.58;u('stone');B.panel(G,p,q,y,y+.5,d);for(const[x,s]of[[p,-1],[q,1]])q4(G,[x,y,d],[x,y+.5,d],[x,y+.5,d-.4],[x,y,d-.4],[s,0,0]);B.q(G,[p,y,d-.4],[q,y,d-.4],[q,y+.5,d-.4],[p,y+.5,d-.4],[0,0,-1]);cope(G,[[p-.03,y+.5],[q+.03,y+.5]],d,.4,.14,.07);cope(G,[[q,y],[p+w,y]],d,.4,.14,.07)}}
function sides(){const A=[-3914.29,-1081.8],W=[...P(0)],E0=P(24,-.02),E1=[-3888.23+.5,-1095.56];
  // the yard side: four bays of five-light windows, buttresses with gabled heads, battlements
  const G=K.fr([A,W],12,25.2,1),n=4,bw=G.L/n,Hs=[];for(let i=0;i<n;i++){Hs.push(light(G,(i+.5)*bw+.42,1.95,16.95,20.25,2.1,4,{d:0,g:-.5,h:.95,mw:.11,main:1,cheap:1,in:.2}))}u('stone');K.sheet(G,[[0,12],[G.L,12],[G.L,23.2],[0,23.2]],0,Hs);u('st');course(G,[[0,23.2],[G.L,23.2]],0,.22,.14);battle(G,0,G.L,23.55);for(let i=0;i<=n;i++){const c=min(G.L-.4,max(.4,i*bw+.42));pier(G,c-.4,c+.4,12,i===n?21.6:22,23.1,0,i===n?.35:.55)}plinth(G,0,G.L,12,14,0,.12);u('weather');B.mould(G,0,G.L,[[0,16.5],[.12,16.61],[.12,16.68],[0,16.95]],{m0:0,m1:0});
  // low buttress at the street corner, where the yard wall meets the church
  {const H=K.bare([P(-.85,0),P(0,0)]),I=K.bare([P(-.85,-.8),P(-.85,0)]);u('stone');B.panel(H,0,H.L,12,15.6);B.panel(I,0,I.L,12,15.6);q4(H,[0,15.6,0],[.85,15.6,0],[.85,16.5,0],[.85,16.5,0],[0,0,1]);const J=K.bare([P(0,-.8),P(-.85,-.8)]);B.panel(J,0,J.L,12,15.6);q4(J,[0,15.6,0],[.85,15.6,0],[0,16.5,0],[0,16.5,0],[0,0,1]);u('weather');q4(H,[-.06,15.58,.05],[.85,16.53,.05],[.85,16.53,-.85],[-.06,15.58,-.85],[-1,1,0]);q4(H,[-.06,15.58,.05],[.85,16.53,.05],[.85,16.38,.05],[-.06,15.43,.05],[0,0,1])}
  // end of the aisle, the chancel's flank, and the taller block at the back
  const R=[[-3909.69,-1081.39],A];{const H=K.bare(R);u('stone');B.panel(H,0,H.L,12,23.55);battle(H,0,H.L,23.55)}
  const back=[[-3887.45-.05,-1104.18],[-3888.23,-1095.56],[-3891.23,-1055.24],[-3897.89,-1055.71],[-3897.58,-1059.98],[-3906.53,-1070.68],[-3906.09,-1075.55],[-3910.18,-1075.92],[-3909.69,-1081.39]];
  {const H=K.fr(back.slice(1,7),12,22.6,1.4),S=H.S,o=[];for(const[i,c,w]of[[2,.5,.9],[3,.3,1],[3,.7,1],[1,.5,.8]]){const p=S[i]+(S[i+1]-S[i])*c;o.push([p,w])}const hs=o.map(([p,w])=>light(H,p,w,16.4,18.9,1.1,3,{d:0,g:-.45,h:.9,mw:.09,cheap:1,in:.16}));
    u('stone');for(let i=0;i<S.length-1;i++){const e=i===0?24.1:21.6;const q=hs.filter((_,j)=>o[j][0]>S[i]&&o[j][0]<S[i+1]);K.sheet(H,[[S[i],12],[S[i+1],12],[S[i+1],e],[S[i],e]],0,q)}plinth(H,S[1],S[S.length-1],12,13.6,0,.1);u('st');course(H,[[S[1],15.9],[S[S.length-1],15.9]],0,.2,.12);for(const[a,b]of[[S[1],S[5]]]){u('weather');B.mould(H,a,b,[[0,21.45],[.12,21.55],[.12,21.75],[-.35,21.85],[-.35,21.3]],{m0:0,m1:0})}}
  // east wall: plain stone above the passage
  {const H=K.fr([P(24),back[1]],12,26,1.2);u('stone');B.panel(H,0,H.L,12,25.27);u('st');course(H,[[0,24.27],[H.L,24.27]],0,.22,.14);cope(H,[[0,25.27],[H.L,25.27]],0,.45,.2,.1)}
  {const H=K.bare([back[1],[-3890.05,-1071.1]]);u('stone');B.panel(H,0,H.L,21,25.27);u('st');course(H,[[0,24.27],[H.L,24.27]],0,.22,.14);cope(H,[[0,25.27],[H.L,25.27]],0,.45,.2,.1)}
  // roofs: nave between its gables, leads over the aisles and the back
  const D=-31.2,rg=34.3,ev=27.1,hw=4.85,e=[P(C-hw,-.5),P(C-hw,D),P(C+hw,D),P(C+hw,-.5)],r=[P(C,-.5),P(C,D)];u('slate');K.face([[...e[0],ev],[...r[0],rg],[...r[1],rg],[...e[1],ev]],[-1,0,1]);K.face([[...e[3],ev],[...r[0],rg],[...r[1],rg],[...e[2],ev]],[1,0,1]);u('lead');for(const k of[-1,1]){const a=P(C+k*.17,-.5),b=P(C+k*.17,D);K.face([[...a,rg-.12],[...b,rg-.12],[...r[1],rg+.07],[...r[0],rg+.07]],[k,0,2])}
  for(const k of[-1,1]){const x=C+k*hw,a=P(x+k*.35,-.5),b=P(x+k*.35,D),c=P(x-k*.25,-.5),q=P(x-k*.25,D);u('lead');K.face([[...a,ev-.25],[...b,ev-.25],[...q,ev+.35],[...c,ev+.35]],[k,0,1]);const H=k>0?K.bare([c,q]):K.bare([q,c]);u('stone',.8);B.panel(H,0,H.L,23,ev,.0);u('oak');B.box(H,0,H.L,ev-.42,ev-.22,0,.55,'fb');if(!low)for(let i=0;i<26;i++)B.box(H,(i+.5)*H.L/26-.06,(i+.5)*H.L/26+.06,ev-.55,ev-.3,0,.45,'flrb')}
  {const H=K.fr([P(C+5.1,D),P(C-5.1,D)],20,35.4,1.4),m=H.L/2,w=light(H,m,1.9,23.2,26.5,2.9,5,{d:0,g:-.4,h:1,mw:.11,cheap:1});u('stone');K.sheet(H,[[0,20],[H.L,20],[H.L,27.6],[m,34.65],[0,27.6]],0,[w]);cope(H,[[0,27.65],[m,34.7]],0,.5,.22,.1);cope(H,[[m,34.7],[H.L,27.65]],0,.5,.22,.1);const J=K.bare([P(C-5.1,D+.5),P(C+5.1,D+.5)]);u('stone');K.sheet(J,[[0,24],[H.L,24],[H.L,27.6],[m,34.65],[0,27.6]],0)}
  u('lead');const e5=[-3890.05,-1071.1];K.flat([P(C+hw-.3,-.5),P(C+hw-.3,D),e5,back[1],P(24,-.5)].reverse(),24.4,1);K.flat([P(0,-.3),P(C-hw+.3,-.3),P(C-hw+.3,D),[-3910.18,-1075.92],[-3909.69,-1081.39],A],23.3,1);K.flat(back.slice(1,9),21.45,1)}
// walls of the yard: rendered along the street, red brick with a stone coping along the mews, gate piers with gabled caps
function yard(){const g=(p)=>ctx.raw(p[0],p[1]),wall=(a,b,h,t,mat,seg=5)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(l/seg)),k=[(b[0]-a[0])/l,(b[1]-a[1])/l],q=[k[1],-k[0]];for(let i=0;i<n;i++){const A=[a[0]+k[0]*l*i/n,a[1]+k[1]*l*i/n],Z=[a[0]+k[0]*l*(i+1)/n,a[1]+k[1]*l*(i+1)/n],y=max(g(A),g(Z))+h,y0=min(g(A),g(Z))-.3;for(const s of[1,-1]){const H=s>0?K.bare([A,Z].map(p=>[p[0]+q[0]*t/2,p[1]+q[1]*t/2])):K.bare([Z,A].map(p=>[p[0]-q[0]*t/2,p[1]-q[1]*t/2]));u(mat);B.panel(H,0,H.L,y0,y);u('weather');B.mould(H,0,H.L,low?[[0,y-.08],[.08,y],[.08,y+.1],[-t/2,y+.26]]:[[0,y-.1],[.03,y-.08],[.09,y-.02],[.09,y+.08],[-t/2,y+.28]],{m0:0,m1:0});u(mat);for(const[x,m]of[[0,-1],[H.L,1]])q4(H,[x,y0,0],[x,y+.1,0],[x,y+.1,-t/2],[x,y0,-t/2],[m,0,0])}}ctx.colliders.push(['w',...a,...b])};
  const post=(p,h,w=.62)=>{const y=g(p),k=[.55,.835],H=K.bare([[p[0]-k[0]*w/2-k[1]*w/2,p[1]-k[1]*w/2+k[0]*w/2],[p[0]-k[0]*w/2+k[1]*w/2,p[1]-k[1]*w/2-k[0]*w/2],[p[0]+k[0]*w/2+k[1]*w/2,p[1]+k[1]*w/2-k[0]*w/2],[p[0]+k[0]*w/2-k[1]*w/2,p[1]+k[1]*w/2+k[0]*w/2],[p[0]-k[0]*w/2-k[1]*w/2,p[1]-k[1]*w/2+k[0]*w/2]]);u('stone');B.panel(H,0,H.L,y-.3,y+h);u('weather');B.mould(H,0,H.L,[[0,y+h-.1],[.09,y+h],[.09,y+h+.1],[-w/2+.06,y+h+.5]])};
  wall([-3921,-1108.1],[-3912.65,-1107.1],3.5,.35,'render');wall([-3917.7,-1078.6],[-3911.35,-1069.15],1.75,.4,'brick');wall([-3910.45,-1067.85],[-3895.3,-1045.7],1.75,.4,'brick');wall([-3895.3,-1045.7],[-3889.8,-1041],1.75,.4,'brick');
  post([-3911.3,-1069.05],2.25);post([-3910.5,-1067.9],2.25);const H=K.bare([[-3911.1,-1068.8],[-3910.7,-1068.15]]),y=g([-3910.9,-1068.5]);u('oak');for(const s of[H,K.bare([[-3910.7,-1068.15],[-3911.1,-1068.8]])])B.panel(s,0,s.L,y-.1,y+1.95)}
export function plan(c){const ring=[[-3921.6,-1108.5],P(0,.5),P(L,.5),[-3886.9,-1095.5],[-3890.6,-1054.4],[-3889,-1040.5],[-3895.6,-1045],[-3911.6,-1068.3],[-3918.3,-1078.2],[-3914.5,-1082]];claim(c,[5170],'holytrinity',[ring],{keep:['bus','cab']})}
export function build(c){ctx=c;B=c.B;low=!!B.low;K=new GK(c,LOOK);K.seed=29;B.sel(...P(C,1),'hero');B.flag=0;B.p2=0;front();sides();yard();
  const w=[[-3914.29,-1081.8],P(0,.12),P(L,.12),[-3888.23,-1095.56],[-3891.23,-1055.24],[-3897.89,-1055.71],[-3897.58,-1059.98],[-3906.53,-1070.68],[-3906.09,-1075.55],[-3910.18,-1075.92],[-3909.69,-1081.39],[-3914.29,-1081.8]];for(let i=0;i<w.length-1;i++)c.colliders.push(['w',...w[i],...w[i+1]])}
