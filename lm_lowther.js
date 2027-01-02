// Lowther Lodge, now the Royal Geographical Society: Norman Shaw's red house of 1873-75 round its forecourt on Kensington Gore, and the lecture
// hall of 1930 on the corner of Exhibition Road with Shackleton and Livingstone in their niches.
// Measured off pairs of street panoramas: u metres westward from the foot of the east wing, v metres out (north) from the back of the forecourt.
import{MAT}from'./builder.js?v=1696f85c';
import{sign,glass}from'./facade.js?v=1696f85c';
import{GK}from'./lm_gore_kit.js?v=1696f85c';
import{claim,inset}from'./lm_picc_kit.js?v=1696f85c';
const LOOK={brick:[MAT.BRICK,[166,92,64]],red:[MAT.PLAIN,[170,92,62]],dark:[MAT.BRICK,[104,68,56]],drk:[MAT.PLAIN,[94,60,50]],pier:[MAT.BRICK,[126,84,66]],stack:[MAT.BRICK,[120,82,62]],rib:[MAT.PLAIN,[122,80,58]],cap:[MAT.PLAIN,[150,144,130]],stone:[MAT.ASHLAR,[206,198,180]],st:[MAT.PLAIN,[206,198,180]],white:[MAT.PLAIN,[234,230,220]],cream:[MAT.PLAIN,[224,206,160]],tile:[MAT.SLATE,[112,88,66]],slate:[MAT.SLATE,[66,66,70]],lead:[MAT.LEAD,[128,132,122]],soot:[MAT.PLAIN,[96,92,84]],iron:[MAT.PLAIN,[30,30,33]],blue:[MAT.PLAIN,[34,58,78]],black:[MAT.PLAIN,[38,40,42]],tar:[MAT.ASPHALT,[104,102,100]],grav:[MAT.CONCRETE,[196,178,146]],york:[MAT.YORK,[176,170,158]],glas:[MAT.PLAIN,[150,178,168]]};
const O=[-3661.41,-931.79],E=[-.98838,-.15198],N=[-.15198,.98838];
export const P=(u,v)=>[O[0]+E[0]*u+N[0]*v,O[1]+E[1]*u+N[1]*v],UV=(x,y)=>{const a=x-O[0],b=y-O[1];return[a*E[0]+b*E[1],a*N[0]+b*N[1]]};
const{max,min,round,sin,cos,abs,PI,hypot}=Math;
// the forecourt climbs from the gate to the door
const FL=[[0,20.86],[6,20.5],[12,20.1],[18.4,19.72]],floor=v=>{for(let i=1;i<FL.length;i++)if(v<=FL[i][0]){const[a,b]=FL[i-1],[c,d]=FL[i];return b+(d-b)*max(0,v-a)/(c-a)}return 19.68};
export function deck(x,y,raw){const[u,v]=UV(x,y);if(u<-.8||u>24.2||v<-1.2||v>18.4)return null;if(u<.2&&v>6.8)return null;return max(raw(x,y),floor(v))}
// the lecture hall is a long octagon: the survey's corners trued against the corner photograph and the forecourt panoramas
const A0=[-3622.6,-933.5],A1=[-3619.35,-928.5],C0=[-3620.54,-913.73],C1=[-3625.38,-909.41],C4=[-3640.17,-911.9],C5=[-3643.33,-917.57],W1=[-3642.2,-931.5],W2=[-3639,-935.6],C6=[-3654.28,-917.48],C50=[-3618.75,-935.3],C49=[-3618.32,-940.4];
let B,K,ctx,low;
const u=(n,k)=>K.u(n,k),Z=(a,b,h)=>[...P(a,b),h];
// walls that face north, south, west or east: from a to b along the wall's own axis, standing at depth d; F.c turns a court coordinate into a place along the wall
function wallN(a,b,v,h0,h1,r=.9){const Q=[P(a,v),P(b,v)],F=h1?K.fr(Q,h0,h1,r):K.bare(Q);F.c=x=>x-a;return F}
function wallS(a,b,v,h0,h1,r=.9){const Q=[P(b,v),P(a,v)],F=h1?K.fr(Q,h0,h1,r):K.bare(Q);F.c=x=>b-x;return F}
function wallW(u0,a,b,h0,h1,r=.9){const Q=[P(u0,b),P(u0,a)],F=h1?K.fr(Q,h0,h1,r):K.bare(Q);F.c=x=>b-x;return F}
function wallE(u0,a,b,h0,h1,r=.9){const Q=[P(u0,a),P(u0,b)],F=h1?K.fr(Q,h0,h1,r):K.bare(Q);F.c=x=>x-a;return F}
const op=(F,c,w,y0,y1,r=0,x={})=>({a:F.c(c)-w/2,z:F.c(c)+w/2,y0,y1,r,...x});
// white timber window: mullions, a transom, leaded or barred lights; rubbed brick label with a key over it, moulded sill under it
function win(F,o,x={}){const d=x.d||0,n=x.n??2,t=x.t??.64;u(x.wall||'brick');K.sash(F,{...o,cheap:0},d,.17,x.g??1);if(!low||x.big){u('white');const W=o.z-o.a,H=o.y1-o.y0,f=low?'f':'flr';for(let i=1;i<n;i++)B.box(F,o.a+W*i/n-.05,o.a+W*i/n+.05,o.y0,o.y1-(o.r&&abs(i/n-.5)>.2?o.r*.6:0),d-.16,d-.06,f);for(const q of Array.isArray(t)?t:[t])if(q)B.box(F,o.a,o.z,o.y0+H*q-.045,o.y0+H*q+.045,d-.16,d-.055,low?'f':'ftb')}
  if(x.hood){u('red');K.hood(F,o,x.hood,.06,low?0:x.key??.3,d);if(!low)B.mould(F,o.a-.1,o.z+.1,[[d,o.y1+x.hood],[d+.1,o.y1+x.hood+.03],[d+.13,o.y1+x.hood+.1],[d,o.y1+x.hood+.14]].map(([p,q])=>[p,q-(o.r?.02:0)]))}
  if(x.sill){u('red');if(low)B.box(F,o.a-.1,o.z+.1,o.y0-.14,o.y0,d,d+.14,'fb');else{B.mould(F,o.a-.16,o.z+.16,[[d,o.y0-.3],[d+.05,o.y0-.28],[d+.06,o.y0-.2],[d+.12,o.y0-.15],[d+.17,o.y0-.05],[d+.17,o.y0],[d-.1,o.y0+.01]])}}}
const STR=(y,t=.2,x=.08,d=0)=>low?[[d,y-t],[d+x,y-t*.4],[d+x,y-.02],[d,y+.02]]:[[d,y-t],[d+x*.55,y-t*.95],[d+x*.55,y-t*.6],[d+x,y-t*.4],[d+x,y-.03],[d,y+.02]];
// cream cove under projecting brick-and-tile eaves; y = top of the eaves, x = throw
const COVE=(F,a,z,y,x,m0=0,m1=0)=>{u('cream');const c=[[0,y-1.08],[.04,y-.92],[x*.25,y-.74],[x*.55,y-.6],[x*.78,y-.53]];B.mould(F,a,z,low?[c[0],c[2],c[4]]:c,{m0,m1});u('red');B.mould(F,a,z,low?[[x*.78,y-.53],[x,y-.3],[x+.06,y],[-.1,y+.05]]:[[x*.78,y-.53],[x*.86,y-.52],[x*.86,y-.4],[x*.95,y-.36],[x*.95,y-.22],[x+.06,y-.16],[x+.06,y-.02],[x-.1,y+.03],[-.1,y+.05]],{m0,m1})};
// stepped brick corbelling under a tiled weathering; top y
const CORB=(F,a,z,y,m0=0,m1=0,n=7)=>{y-=.1;u('red');const p=[[0,y-.9]],k=low?2:n;for(let i=0;i<k;i++){const d=.26*(i+1)/k,h=y-.9+.72*(i+.35)/k;p.push([d,h],[d,h+.72/k*.7])}p.push([.31,y-.12],[.34,y-.02],[.34,y]);B.mould(F,a,z,p,{m0,m1});u('tile');B.mould(F,a,z,[[.34,y],[.0,y+.26]],{m0,m1})};
const box=(a,b,c,d,h0,h1,f={})=>{const q=[P(a,d),P(b,d),P(b,c),P(a,c)];for(let i=0;i<4;i++){if(f.skip?.includes(i))continue;const G=K.bare([q[i],q[(i+1)%4]]);B.panel(G,0,G.L,h0,h1)}if(f.top!==0)K.flat(q,h1);if(f.bot)K.flat(q,h0,-1)};
// chimney of clustered shafts: ribs on every face, corbelled neck and cap. [u0,u1]x[v0,v1]
function chimney(a,b,c,d,h0,h1,nu=3,nv=2,o={}){u(o.m||'brick');B.bake=true;box(a,b,c,d,h0,h1-.35);B.bake=false;const q=[P(a,d),P(b,d),P(b,c),P(a,c)];u(o.m==='stack'?'rib':o.m==='dark'?'drk':'red');for(let i=0;i<4;i++){const G=K.bare([q[i],q[(i+1)%4]]),L=G.L,n=i%2?nv:nu,w=L/n;
    if(!low)for(let k=0;k<=n;k++)B.box(G,max(-.0,k*w-.11),min(L,k*w+.11),h0,h1-1.55,0,.1,'flr');
    if(!low&&n>1)for(let k=0;k<n;k++){const s=(k+.5)*w;B.box(G,s-.055,s+.055,h0+.4,h1-1.75,0,.06,'flr')}
    const H=h1,ring=low?[[.0,H-1.6],[.1,H-1.5],[.1,H-1.35],[.12,H-.5],[.24,H-.3],[.24,H]]:[[0,H-1.62],[.1,H-1.58],[.14,H-1.5],[.14,H-1.38],[.06,H-1.34],[.06,H-.86],[.12,H-.82],[.12,H-.68],[.19,H-.64],[.19,H-.5],[.26,H-.46],[.26,H-.16],[.2,H-.12],[.2,H]];B.mould(G,0,L,ring,{m0:1,m1:1})}
  const t=.2;K.flat([P(a-t,d+t),P(b+t,d+t),P(b+t,c-t),P(a-t,c-t)],h1);if(!low){u('red',.8);const m=max(2,round((b-a)/.6));for(let i=0;i<m;i++){const p=P(a+(b-a)*(i+.5)/m,(c+d)/2);B.lathe(p[0],p[1],[[.13,h1],[.11,h1+.32],[.14,h1+.36],[.14,h1+.42]],6)}}}
// gable end: coping boards over a brick field. F face at d; half width w, foot level y, apex level t
function gable(F,c,w,y,t,d,o={}){u(o.m||'brick');B.bake=true;K.sheet(F,[[c-w,y],[c+w,y],[c,t]],d);B.bake=false;u('red');for(const e of[-1,1]){const A=[c+e*(w+.3),y-.14],Q=[c,t+.24],l=hypot(Q[0]-A[0],Q[1]-A[1]),nx=e*(Q[1]-A[1])/l,ny=(w+.3)/l,T=.3,ov=o.ov??.34,I=[A[0]-nx*T,A[1]-ny*T+.1],J=[c,t-.1];
    B.q(F,[...I,d+ov*.55],[...J,d+ov*.55],[c,t+.08,d+ov*.55],[A[0]-nx*T*.5,A[1]-ny*T*.5,d+ov*.55],[0,0,1]);B.q(F,[A[0]-nx*T*.5,A[1]-ny*T*.5,d+ov],[c,t+.08,d+ov],[...Q,d+ov],[...A,d+ov],[0,0,1]);if(!low){B.q(F,[...I,d],[...J,d],[...J,d+ov*.55],[...I,d+ov*.55],[-nx,-ny,0],'t',[.4,.4,.6,.6]);B.q(F,[A[0]-nx*T*.5,A[1]-ny*T*.5,d+ov*.55],[c,t+.08,d+ov*.55],[c,t+.08,d+ov],[A[0]-nx*T*.5,A[1]-ny*T*.5,d+ov],[-nx,-ny,0],'t',[.5,.5,.7,.7])}}
  B.mould(F,c-w-.05,c+w+.05,low?[[d,y-.3],[d+ov2(o),y-.06],[d,y+.06]]:[[d,y-.42],[d+.06,y-.4],[d+.06,y-.3],[d+.14,y-.26],[d+.14,y-.16],[d+ov2(o),y-.1],[d+ov2(o),y],[d,y+.06]]);
  if(o.orn&&!low){const q=(r0,r1,h,e,n=10)=>{for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI;B.q(F,[c+cos(a)*r1,h+sin(a)*r1,d+e],[c+cos(b)*r1,h+sin(b)*r1,d+e],[c+cos(b)*r0,h+sin(b)*r0,d+e],[c+cos(a)*r0,h+sin(a)*r0,d+e],[0,0,1]);B.q(F,[c+cos(a)*r1,h+sin(a)*r1,d],[c+cos(b)*r1,h+sin(b)*r1,d],[c+cos(b)*r1,h+sin(b)*r1,d+e],[c+cos(a)*r1,h+sin(a)*r1,d+e],[cos((a+b)/2),sin((a+b)/2),0],'t')}};u('red',.9);const h=y+(t-y)*.42;q(.18,.3,h,.09);q(0,.1,h,.07);for(const e of[-1,1])for(let k=0;k<4;k++){const x0=.36+k*.26,y0=h-.1-k*.1;K.bar(F,[c+e*x0,y0],[c+e*(x0+.26),y0-.2+(k%2)*.16],.09,d+.07,.07);K.bar(F,[c+e*(x0+.08),y0-.26],[c+e*(x0+.22),y0-.06],.06,d+.06,.06)}}}
const ov2=o=>(o.ov??.34)*.6;
// pitched roof over a gable: ridge from R0 to R1 (map u,v,h), eaves feet
const tri3=(a,b,c,n)=>K.face([Z(...a),Z(...b),Z(...c)],n),quad3=(a,b,c,d,n)=>K.face([Z(...a),Z(...b),Z(...c),Z(...d)],n);
const up=(du,dv,s=1.2)=>[E[0]*du+N[0]*dv,E[1]*du+N[1]*dv,s];
// small open arcade of brick standing on the weathering: arches between piers, tiled coping
function loggia(F,a,z,y0,y1,n){const w=(z-a)/n,d=-.06;B.bake=false;u('brick');const ops=[];for(let i=0;i<n;i++){const k=Math.min(.19,w*.17),h=w/2-k;ops.push({a:a+i*w+k,z:a+(i+1)*w-k,y0:y0+.16,y1:y1-.17,r:min(h,.42)})};for(const o of ops)K.head(F,o,d,.3);K.wall(F,a,z,y0,y1,ops,d);for(const o of ops){K.reveal(F,{...o,y1:o.y1-o.r},d,.3,'lrb');if(!low){u('red');K.hood(F,o,.12,.05,0,d)}u('brick')}
  if(!low){u('red');for(let i=0;i<=n;i++)B.box(F,max(a,a+i*w-.13),min(z,a+i*w+.13),y0,y1,d,d+.08,'flr')}u('red');B.box(F,a-.02,z+.02,y1,y1+.1,d-.34,d+.12,'flrtb');u('brick',.8);const Q=K.bare([F.at(z,d-.3).slice(0,2),F.at(a,d-.3).slice(0,2)]);K.wall(Q,0,Q.L,y0-.3,y1,ops.map(o=>({a:z-o.z,z:z-o.a,y0:o.y0,y1:o.y1-.14})),0)}
// low tiled hood for a small roof between walls
function court(){
  // ---------- back of the forecourt
  const e=30.7,F=wallN(-.72,11.6,0,20.6,e),g=[op(F,.3,.85,21.86,25.66,.12),op(F,2.68,1.5,21.86,25.72,.2),op(F,5.66,1.55,21.86,25.72,.2),op(F,8.6,1.5,21.86,25.72,.2),op(F,10.85,.85,21.86,25.66,.12)],f=[op(F,.08,.72,27.35,29.2)];
  B.bake=true;u('brick');K.wall(F,0,F.L,20.6,e,[...g,...f]);B.bake=false;for(const o of g)win(F,o,{n:o.z-o.a>1?2:1,t:[.33,.66],g:1,hood:.2,key:.34,sill:1,big:1});win(F,f[0],{n:1,hood:.16,sill:1});
  u('red');B.mould(F,0,F.L,STR(26.28,.26,.08));B.mould(F,0,F.L,STR(21.5,.14,.05));
  u('stone',.92);B.box(F,0,F.L,20.6,20.98,0,.07,'ft');
  COVE(F,0,F.c(.78),e,.9);COVE(F,F.c(4.42),F.c(6.38),e,.9);COVE(F,F.c(10.22),F.L,e,.9);
  // two oriels that climb from corbels to their own gables
  for(const[c,w]of[[2.58,1.75],[8.3,1.8]]){const D=.48,G=wallN(c-w,c+w,D,27.05,34.3),s1=G.c(c)-.68,ops=[];for(const k of[-.79,.79])ops.push({a:w+k-.64,z:w+k+.64,y0:27.45,y1:29.98,r:.22,row:1},{a:w+k-.62,z:w+k+.62,y0:31.7,y1:33.62,r:0,row:2});
    B.bake=true;u('brick');K.wall(G,0,G.L,27.05,34.3,ops);for(const k of[-1,1]){const S=k<0?wallE(c-w,0,D):wallW(c+w,0,D);B.panel(S,0,S.L,27.05,34.3)}B.bake=false;
    for(const o of ops)win(G,o,o.row===1?{n:2,t:.62,g:10,hood:.16,key:.36,sill:1}:{n:2,t:0,g:1,sill:1});
    u('red');const pr=low?[[-D,26.1],[0,27.1]]:[[-D,26.06],[-.42,26.08],[-.42,26.24],[-.3,26.34],[-.3,26.5],[-.17,26.6],[-.17,26.76],[-.05,26.86],[-.05,26.98],[.04,27.02],[.04,27.12],[0,27.14]];B.mould(G,0,G.L,pr,{m0:1,m1:1});
    if(!low)for(const x of[.08,w,2*w-.08]){B.box(G,x-.1,x+.1,27.14,34,0,.08,'flr');B.box(G,x-.14,x+.14,33.75,34,0,.13,'flrb');B.box(G,x-.13,x+.13,30.6,30.8,0,.12,'flrtb')}
    B.mould(G,0,G.L,STR(31.32,.16,.07),{m0:1,m1:1});B.mould(G,0,G.L,STR(30.56,.12,.05),{m0:1,m1:1});
    gable(G,w,w+.05,34.62,36.72,0,{orn:1,ov:.4});u('tile',.75);quad3([c-w-.35,D+.3,34.5],[c,D+.3,36.95],[c,-3.4,36.95],[c-w-.35,-1.6,34.5],up(-1,0));quad3([c+w+.35,D+.3,34.5],[c,D+.3,36.95],[c,-3.4,36.95],[c+w+.35,-1.6,34.5],up(1,0));u('red');for(const k of[-1,1]){const S=k<0?wallE(c-w,-1.6,D):wallW(c+w,-1.6,D);B.panel(S,0,S.L,30.5,34.6)}}
  // the wide window between them, under a lead gutter
  {const G=wallN(4.33,6.5,.02),o={a:.06,z:G.L-.06,y0:31.8,y1:33.72,r:0};u('brick');K.wall(G,0,G.L,30.7,34.5,[o]);win(G,o,{n:3,t:.5,g:1});u('red');B.mould(G,0,G.L,STR(31.78,.2,.1));u('iron');B.box(G,0,G.L,34.5,34.66,-.1,.12,'ftb');u('slate');quad3([4.33,-.1,34.6],[6.5,-.1,34.6],[6.5,-4.4,35.1],[4.33,-4.4,35.1],[0,0,1])}
  // low white dormers in the corners
  for(const[a,z]of[[-.6,.8],[10.2,11.5]]){const G=wallN(a,z,-.9),o={a:.08,z:G.L-.08,y0:32.35,y1:33.55};u('white');K.wall(G,0,G.L,31.2,33.75,[o]);K.sash(G,{...o,cheap:1},0,.08,1);u('lead');B.box(G,-.1,G.L+.1,33.75,33.87,-2.4,.16,'flrtb');for(const k of[0,1]){const S=k?wallW(z,-3,-.9):wallE(a,-3,-.9);u('white');B.panel(S,0,S.L,31.2,33.75)}}
}
function eastwing(){
  const b0=19.6,w=26.15,V0=16.9,V1=17.22,U0=.05,U1=.3;
  // ---------- north front: two low blocks and a gabled bay between them
  const f=(a,b)=>{const F=wallN(a,b,V0,b0,w);B.bake=true;u('brick');const dr=b<-5?[op(F,-7.75,.9,19.8,22.1),op(F,-6.65,.9,19.8,22.1)]:[];K.wall(F,0,F.L,b0,25.25,dr);B.bake=false;for(const o of dr){K.reveal(F,o,0,.16);u(b<-5?'black':'blue');B.panel(F,o.a,o.z,o.y0,o.y1,-.16);u('white');B.box(F,o.a-.1,o.a,o.y0,o.y1,0,.05,'flr');B.box(F,o.z,o.z+.1,o.y0,o.y1,0,.05,'flr');B.box(F,o.a-.1,o.z+.1,o.y1,o.y1+.12,0,.06,'flrtb');if(!low){u(b<-5?'black':'blue',.75);const m=(o.a+o.z)/2;B.box(F,m-.012,m+.012,o.y0,o.y1,-.16,-.145,'f')}u('brick')}return F};
  {const F=f(-8.55,-5.92);CORB(F,0,F.L,w,1,0);const G=wallN(-8.6,-5.92,V0-.12);loggia(G,0,G.L,w+.1,27.34,2)}
  {const F=f(-1.72,U0);CORB(F,0,F.L,w,0,1);const G=wallN(-1.72,U0,V0-.12);loggia(G,0,G.L,w+.1,27.34,2);const H=wallW(U0-.12,14.75,V0-.1);loggia(H,0,H.L,w+.1,27.34,2)}
  {const S=wallE(-8.55,13.1,V0,b0,w);B.bake=true;u('brick');B.panel(S,0,S.L,b0,25.25);B.bake=false;CORB(S,0,S.L,w,0,1);const H=wallE(-8.43,13.2,V0-.1);loggia(H,0,H.L,w+.1,27.34,2)}
  {const F=wallN(-5.92,-1.72,V1,b0,27.9);bay(F,[-4.77,-3.0],1.18,[22.85,24.68],[26.28,27.42],27.9,29.85,null,op(F,-3.55,1,19.75,21.9))}
  for(const[S,k]of[[wallE(-5.92,V0-3,V1),0],[wallW(-1.72,V0-3,V1),1]]){B.bake=true;u('brick');B.panel(S,0,S.L,b0,27.9);B.bake=false}
  // ---------- west flank along the forecourt
  {const F=wallW(U0,14.78,V0,b0,w);B.bake=true;u('brick');B.panel(F,0,F.L,b0,25.25);B.bake=false;CORB(F,0,F.L,w,1,0);u('iron');if(!low){const q=P(U0+.1,14.95);B.lathe(q[0],q[1],[[.06,b0],[.06,25.1]],5)}}
  bay(wallW(U1,10.98,14.78,b0,27.9),[13.72,12.1],1.18,[22.95,24.75],[26.35,27.45],27.9,29.9,[13.72,12.1]);
  for(const S of[wallN(U0-3,U1,14.78),wallS(U0-3,U1,10.98)]){B.bake=true;u('brick');B.panel(S,0,S.L,b0,27.9);B.bake=false}
  {const F=wallW(U0,6.9,10.98,b0,w),o=[op(F,10.1,.62,23.05,24.95,.1),op(F,8.55,.62,23.05,24.95,.1)],q=[op(F,10.1,1,20.35,21.9,.2),op(F,8.55,1,20.35,21.9,.2)];B.bake=true;u('brick');K.wall(F,0,F.L,b0,25.25,[...o,...q]);B.bake=false;for(const a of o)win(F,a,{n:1,t:.6,hood:.16,key:.3,sill:1});for(const a of q)win(F,a,{n:2,t:0,hood:.14,key:0});CORB(F,0,F.L,w,0,0);const H=wallW(U0-.12,6.9,10.98);loggia(H,0,H.L,w+.1,27.34,4)}
  {const F=wallE(-8.62,9.9,14.1,24,27.9),o=[op(F,11.1,1.15,26.1,27.45),op(F,12.9,1.15,26.1,27.45)];B.bake=true;u('brick');K.wall(F,0,F.L,24,27.9,o);B.bake=false;for(const q of o)win(F,q,{n:2,t:0,g:10,sill:1});gable(F,F.L/2,F.L/2+.02,27.96,29.9,0,{ov:.45});for(const S of[wallN(-8.62,-6,14.1),wallS(-8.62,-6,9.9)]){u('brick');B.panel(S,0,S.L,26,27.9)}}
  // ---------- the house itself stands up behind the south block
  {const F=wallN(-9.2,-.72,6.9,26,30.7),o=[op(F,-2.0,.95,27.72,28.67,.475)];B.bake=true;u('brick');K.wall(F,0,F.L,26,30.7,o);B.bake=false;u('brick');K.head(F,o[0],0,.17);glass(B,F,o[0].a,o[0].z,27.72,28.67,-.15,1,91,LOOK.white[1],{arch:.47});u('white');K.hood(F,{...o[0]},.09,.05,0);COVE(F,0,F.L,30.7,.9,0,1)}
  {const F=wallW(-.72,0,6.9,b0,30.7),o=[op(F,3.6,.62,21.5,25.5,.12),op(F,.9,.62,21.9,25.6,.12),op(F,3.2,.62,27.4,29.3),op(F,.8,.62,27.4,29.3)];B.bake=true;u('brick');K.wall(F,0,F.L,b0,30.7,o);B.bake=false;for(const a of o)win(F,a,{n:1,t:.66,hood:.14,key:.2,sill:1});u('red');B.mould(F,0,F.L,STR(26.28,.26,.08));COVE(F,0,F.L,30.7,.9,1,-1)}
  // east side, seen over the lecture hall
  {const F=wallE(-9.2,-14.1,6.9,26,30.7);B.bake=true;u('brick');B.panel(F,0,F.L,26,30.7);B.bake=false;COVE(F,0,F.L,30.7,.6,1,1)}
  {const F=wallE(-9.0,6.9,13.1,24,27.4);u('brick');B.panel(F,0,F.L,24,27.4);K.flat([P(-9,6.9),P(-8.4,6.9),P(-8.4,13.1),P(-9,13.1)],27.4)}
  // roofs: two ridges crossing
  B.bake=true;u('tile');const ea=27.85,rN=30.05,rW=30.05,cN=-3.82,cW=12.88,hw=2.5,hv=2.3;
  quad3([cN-hw,V1+.35,ea],[cN,V1+.35,rN],[cN,12,rN],[cN-hw,14.3,ea],up(-1,0));quad3([cN-hw,9.7,ea],[cN,12,rN],[cN,6.9,rN],[cN-hw,6.9,ea],up(-1,0));quad3([-9,14.35,ea],[-9,12,rN],[cN,12,rN],[cN-hw,14.35,ea],up(0,1));quad3([-9,9.65,ea],[-9,12,rN],[cN,12,rN],[cN-hw,9.65,ea],up(0,-1));
  quad3([cN+hw,V1+.35,ea],[cN,V1+.35,rN],[cN,cW,rN],[cN+hw,cW+hv,ea],up(1,0));quad3([cN+hw,cW-hv,ea],[cN,cW,rN],[cN,6.9,rN],[cN+hw,6.9,ea],up(1,0));
  quad3([U1+.35,cW+hv,ea],[U1+.35,cW,rW],[cN,cW,rN],[cN+hw,cW+hv,ea],up(0,1));quad3([U1+.35,cW-hv,ea],[U1+.35,cW,rW],[cN,cW,rN],[cN+hw,cW-hv,ea],up(0,-1));
  // behind the arcades
  const fl=w+.12;K.flat([P(-8.4,V0),P(-5.9,V0),P(-5.9,6.9),P(-8.4,6.9)],fl);K.flat([P(-1.75,V0),P(U0,V0),P(U0,6.9),P(-1.75,6.9)],fl);B.bake=false;
  for(const[S]of[[wallE(-5.9,6.9,V0)],[wallW(-1.74,6.9,V0)]]){u('brick');B.panel(S,0,S.L,fl,ea)}
  // dwarf wall and chain before the basement
  {const S=wallW(1.35,7.2,14.6);u('soot');B.box(S,0,S.L,19.7,20.55,-.28,0,'ftlr');ctx.colliders.push(['w',...P(1.3,7.2),...P(1.3,14.6)]);u('iron');if(!low)for(let i=0;i<5;i++){const q=P(1.2,7.5+i*1.7);B.lathe(q[0],q[1],[[.03,20.5],[.03,21.2],[.06,21.25],[0,21.35]],5);if(i<4)for(let j=0;j<4;j++){const y=t=>21.1-.9*(t-t*t),z=t=>7.5+(i+t)*1.7;K.rod(Z(1.2,z(j/4),y(j/4)),Z(1.2,z((j+1)/4),y((j+1)/4)),.03,{tri:1})}}}
}
// a two-window bay under a gable: F is the lit front; cs window centres in court coordinates
function bay(F,cs,ww,lo,hi,e,t,bas,dr){const L=F.L,ops=[],ba=(bas||[]).map(c=>op(F,c,1.18,20.4,21.95,.24));for(const c of cs){ops.push(op(F,c,ww,lo[0],lo[1],.16,{row:1}),op(F,c,ww*.95,hi[0],hi[1],0,{row:2}))}
  B.bake=true;u('brick');K.wall(F,0,L,F.R?.y0??19.6,e,dr?[...ops,...ba,dr]:[...ops,...ba]);B.bake=false;if(dr){K.reveal(F,dr,0,.16);u('blue');B.panel(F,dr.a,dr.z,dr.y0,dr.y1,-.16);u('white');for(const[x,z]of[[dr.a-.1,dr.a],[dr.z,dr.z+.1]])B.box(F,x,z,dr.y0,dr.y1+.1,0,.05,'flr');B.box(F,dr.a,dr.z,dr.y1,dr.y1+.1,0,.05,'fb')}
  for(const o of ops)win(F,o,o.row===1?{n:2,t:.58,g:10,hood:.16,key:.36,sill:1}:{n:2,t:0,g:10,sill:1});for(const o of ba){win(F,o,{n:2,t:.6,g:1,hood:.16,key:0});if(!low){u('red');B.mould(F,o.a-.2,o.z+.2,[[0,o.y1+.18],[.1,o.y1+.2],[.12,o.y1+.28],[0,o.y1+.32]])}}
  u('red');if(!low)for(const x of[.14,L/2,L-.14]){B.box(F,x-.14,x+.14,x===L/2?22.5:22.3,e-.42,0,.09,'flrb');B.box(F,x-.19,x+.19,e-.66,e-.42,0,.16,'flrtb');B.box(F,x-.17,x+.17,25.35,25.5,0,.13,'flrtb');B.box(F,x-.2,x+.2,22.1,22.4,0,.14,'flrtb')}
  B.mould(F,0,L,STR(25.86,.14,.05),{m0:1,m1:1});gable(F,L/2,L/2+.02,e+.06,t,0,{ov:.5})}
function porch(){ // the entrance wing on the west
  const e=30.7,b0=20.2,V=6.3,a=11.58,b=20.0,F=wallN(a,b,V,b0,e),dr=op(F,13.93,1.5,20.5,24.1,.75),up_=[op(F,14.27,.66,26.6,29.8),op(F,15.66,1.3,26.6,29.98,.2),op(F,17.03,.66,26.6,29.8)],nic=op(F,17.35,.74,21.9,23.55,.37);
  B.bake=true;u('brick');K.wall(F,0,F.L,b0,e,[dr,nic,...up_]);B.bake=false;
  // round-headed door in white stone
  u('white');K.head(F,dr,0,.3);K.reveal(F,{...dr,y1:dr.y1-.75},0,.3,'lr');K.hood(F,dr,.2,.1,low?0:.3);for(const[x,z]of[[dr.a-.2,dr.a],[dr.z,dr.z+.2]])B.box(F,x,z,20.5,dr.y1-.73,0,.1,'flr');u('blue');{const q=[[dr.a,20.5],[dr.z,20.5],...K.arc(dr,8).reverse()];K.sheet(F,q,-.3)}if(!low){const m=(dr.a+dr.z)/2;u('blue',1.25);for(const s of[-1,1])for(const[y0,y1]of[[20.7,21.5],[21.65,22.6],[22.75,23.3]])B.box(F,m+s*.36-.26,m+s*.36+.26,y0,y1,-.3,-.26,'flrtb');u('black');B.box(F,m-.01,m+.01,20.5,24,-.3,-.27,'f')}
  u('york');B.box(F,dr.a-.4,dr.z+.4,20.2,20.52,0,.9,'flrt');
  // bust in a white niche, notice boards
  u('white');K.head(F,nic,0,.4);K.reveal(F,{...nic,y1:nic.y1-.37},0,.4,'lrb');B.panel(F,nic.a,nic.z,nic.y0,nic.y1,-.4);B.box(F,nic.a-.16,nic.a,20.9,23.6,0,.09,'flr');B.box(F,nic.z,nic.z+.16,20.9,23.6,0,.09,'flr');B.box(F,nic.a-.02,nic.z+.02,20.9,21.9,0,.07,'f');B.mould(F,nic.a-.2,nic.z+.2,[[0,23.55],[.12,23.6],[.18,23.74],[.18,23.8],[0,23.86]]);B.box(F,nic.a-.22,nic.z+.22,20.5,20.92,0,.2,'flrt');
  {const q=F.at((nic.a+nic.z)/2,-.16);u('black',1.5);const y=21.9;B.lathe(q[0],q[1],[[.12,y],[.1,y+.12],[.06,y+.16],[.1,y+.22],[.27,y+.42],[.25,y+.58],[.1,y+.68],[.085,y+.76],[.14,y+.86],[.155,y+1],[.13,y+1.12],[.05,y+1.2],[0,y+1.21]],low?6:12,{ey:.9})}
  u('black');for(const c of[12.55,15.6])B.box(F,F.c(c)-.28,F.c(c)+.28,21.6,22.5,0,.05,'flrtb');
  // balcony on a great cream cove
  {const q=[P(a-.25,4.5),P(a-.25,8.15),P(b+.55,8.15),P(b+.55,V-.1)],G=K.bare(q),fl=26.56;u('cream');B.mould(G,0,G.L,low?[[-1.75,25.55],[-.4,26.1]]:[[-1.8,25.5],[-1.55,25.52],[-1.2,25.66],[-.8,25.86],[-.45,26.08],[-.3,26.2]],{});u('white');B.mould(G,0,G.L,low?[[-.4,26.1],[0,26.3],[0,26.56]]:[[-.3,26.2],[-.3,26.24],[-.08,26.28],[-.08,26.42],[.04,26.46],[.04,26.56]],{});u('lead');K.flat([P(a-.28,V-.1),P(a-.28,8.18),P(b+.58,8.18),P(b+.58,V-.1)].reverse(),fl);K.flat([P(a-.28,4.5),P(a-.28,V),P(a+.02,V),P(a+.02,4.5)].reverse(),fl);u('cream',.7);K.flat([P(a-.2,V),P(a-.2,7),P(b+.5,7),P(b+.5,V)],25.6,-1);
    u('white');const D=-.12;B.box(G,.05,G.L,fl+.95,fl+1.03,D-.05,D+.05,'flrtb');B.box(G,.05,G.L,fl+.1,fl+.16,D-.04,D+.04,'ftb');const S=G.S;for(let i=0;i<S.length-1;i++){const s0=S[i]+(i?.12:.05),s1=S[i+1]-.12,n=max(1,round((s1-s0)/1.55));for(let k=0;k<=n;k++){const c=s0+(s1-s0)*k/n,p=G.at(c,D);if(!low)B.lathe(p[0],p[1],[[.07,fl],[.07,fl+.3],[.045,fl+.34],[.065,fl+.6],[.045,fl+.86],[.07,fl+.9],[.07,fl+1.08],[.05,fl+1.14],[0,fl+1.18]],6);else B.box(G,c-.05,c+.05,fl,fl+1.1,D-.05,D+.05,'flr');if(k===n)continue;const m=low?5:11,w=(s1-s0)/n;for(let j=1;j<=m;j++){const x=c+w*j/(m+1);B.box(G,x-.025,x+.025,fl+.14,fl+.97,D-.025,D+.025,low?'f':'flr')}}}}
  for(const o of up_)win(F,o,{n:o.z-o.a>1?2:1,t:.72,g:10,hood:.16,key:.34});
  COVE(F,0,F.c(13.6),e,.9,1,0);COVE(F,F.c(17.72),F.L,e,.9,0,1);
  // the Flemish gable over the balcony
  {const c=15.66,w=2.06,D=.1,G=wallN(c-w,c+w,V+D,29,33.95),o=[{a:w-1.72,z:w-1.06,y0:31.65,y1:33.5},{a:w-.63,z:w+.63,y0:31.65,y1:33.5},{a:w+1.06,z:w+1.72,y0:31.65,y1:33.5}];B.bake=true;u('brick');K.wall(G,0,G.L,30,33.95,o);B.bake=false;for(const q of o)win(G,q,{n:q.z-q.a>1?2:1,t:.56,g:1,sill:1});
    for(const[S]of[[wallE(c-w,V-4,V+D)],[wallW(c+w,V-4,V+D)]]){u('brick');B.panel(S,0,S.L,30,33.95)}
    u('red');if(!low)for(const x of[.1,w-.86,w+.86,2*w-.1]){B.box(G,x-.1,x+.1,26.6,33.9,0,.09,'flr');B.box(G,x-.15,x+.15,31.05,31.25,0,.14,'flrtb')}
    B.mould(G,0,G.L,[[0,33.9],[.06,33.92],[.06,34.06],[.14,34.14],[.2,34.3],[.2,34.4],[0,34.46]],{m0:1,m1:1});
    const H=[[1.98,34.42],[1.98,34.86],[1.72,34.95],[1.5,35.08],[1.3,35.34],[1.18,35.7],[1.16,36.0]],O2=[...H.map(([x,y])=>[w-x,y]),[w,37.3],...H.map(([x,y])=>[w+x,y]).reverse()];B.bake=true;u('brick');K.sheet(G,O2,.02);u('brick',.85);K.sheet(G,O2,-.34,[],-1,.9);B.bake=false;u('red');K.coping(G,H.map(([x,y])=>[w-x,y]),-.38,.16,.13);K.coping(G,H.map(([x,y])=>[w+x,y]).reverse(),-.38,.16,.13);
    for(const k of[-1,1])if(!low){for(let i=0;i<8;i++){const t=i/8*2*PI,s=(i+1)/8*2*PI,x=w+k*1.84;B.q(G,[x,34.72,.2],[x+cos(t)*.2,34.72+sin(t)*.2,.2],[x+cos(s)*.2,34.72+sin(s)*.2,.2],[x,34.72,.2],[0,0,1]);B.q(G,[x+cos(t)*.2,34.72+sin(t)*.2,0],[x+cos(s)*.2,34.72+sin(s)*.2,0],[x+cos(s)*.2,34.72+sin(s)*.2,.2],[x+cos(t)*.2,34.72+sin(t)*.2,.2],[cos(t),sin(t),0],'t')}B.box(G,w+k*.86-.13,w+k*.86+.13,34.46,35.9,.02,.14,'flrt')}
    B.mould(G,w-1.2,w+1.2,[[.02,35.86],[.12,35.9],[.22,36.04],[.22,36.12],[.02,36.16]]);for(const k of[-1,1]){B.q(G,[w+k*1.36,36.08,.24],[w,37.26,.24],[w,37.5,.24],[w+k*1.52,36.18,.24],[0,0,1]);B.q(G,[w+k*1.52,36.18,-.4],[w,37.5,-.4],[w,37.5,.24],[w+k*1.52,36.18,.24],[k*.65,.76,0],'t')}
    if(!low){u('red',.9);B.box(G,w-.52,w+.52,34.66,35.62,.02,.1,'flrtb');u('brick',.9);B.box(G,w-.42,w+.42,34.76,35.52,.1,.12,'f');u('red',.95);for(let i=0;i<10;i++){const t=i/10*2*PI,s=(i+1)/10*2*PI;B.q(G,[w+cos(t)*.34,36.0-.1+sin(t)*.34+.02,.24],[w+cos(s)*.34,35.9+sin(s)*.34+.02,.24],[w+cos(s)*.2,35.9+sin(s)*.2+.02,.24],[w+cos(t)*.2,35.9+sin(t)*.2+.02,.24],[0,0,1]);B.q(G,[w+cos(t)*.34,35.92+sin(t)*.34,.02],[w+cos(s)*.34,35.92+sin(s)*.34,.02],[w+cos(s)*.34,35.92+sin(s)*.34,.24],[w+cos(t)*.34,35.92+sin(t)*.34,.24],[cos(t),sin(t),0],'t')}for(const k of[-1,1]){K.bar(G,[w+k*.1,34.9],[w+k*.34,35.3],.09,.18,.06);K.bar(G,[w+k*.34,35.3],[w+k*.1,35.44],.08,.18,.06)}}
    u('tile',.72);quad3([c-w-.1,V+.1,34.3],[c,V-.3,36.9],[c,-2,36.9],[c-w-.1,-2,34.3],up(-1,0));quad3([c+w+.1,V+.1,34.3],[c,V-.3,36.9],[c,-2,36.9],[c+w+.1,-2,34.3],up(1,0))}
  // flank to the forecourt
  {const S=wallE(a,0,V,b0,e),o=[op(S,4.4,.8,21.9,25.6,.12),op(S,1.7,.8,21.9,25.6,.12),op(S,4.6,.9,27.4,29.35),op(S,1.8,.9,27.4,29.35)];B.bake=true;u('brick');K.wall(S,0,S.L,b0,e,o);B.bake=false;for(const q of o)win(S,q,{n:1,t:.66,hood:.14,key:.2,sill:1});u('red');B.mould(S,0,S.L,STR(26.28,.26,.08));COVE(S,0,S.L,e,.9,-1,1)}
  // west end and the lower piece set back beside it
  {const S=wallW(b,-1.05,V,b0,e);B.bake=true;u('brick');B.panel(S,0,S.L,b0,e);B.bake=false;COVE(S,0,S.L,e,.8,1,0);const G=wallN(b,22.8,2.2,b0,29.4);B.bake=true;u('brick');B.panel(G,0,G.L,b0,29.4);B.bake=false;COVE(G,0,G.L,29.4,.7,0,1)}
}
// the body of the house: outer walls to west and garden, and all the roofs
function house(){const e=30.7,b0=18.2;
  {const S=wallW(22.84,-18.9,2.2,b0,29.4),o=[];for(const c of[-15.5,-11.2,-6.8,-2.6])for(const[y0,y1]of[[20.8,23.4],[25,27.4]])o.push(op(S,c,1.2,y0,y1,.16));B.bake=true;u('brick');K.wall(S,0,S.L,b0,29.4,o);B.bake=false;for(const q of o)win(S,q,{n:2,t:.6,sill:1});COVE(S,0,S.c(.9),29.4,.7,1,0);const U=wallW(22.84,-18.9,.9);B.bake=true;u('brick');B.panel(U,0,U.L,29.3,e);B.bake=false;COVE(U,0,U.L,e,.7,1,1)}
  // garden front: two canted bays between flat stretches, as the survey draws them
  const Q=[[23.1,-18.9],[20.33,-18.9],[18.43,-20.6],[15.68,-20.6],[13.5,-18.9],[8.3,-18.9],[6.48,-20.3],[3.72,-20.3],[1.7,-18.9],[-3.1,-18.9]],F=K.fr(Q.map(q=>P(...q)),b0,e,.9),S=F.S,o=[];
  for(let i=0;i<S.length-1;i++){const l=S[i+1]-S[i],m=(S[i]+S[i+1])/2,c=l>4?[m-1.2,m+1.2]:[m],w=l>2.2&&l<4?1.75:1.2;for(const x of c)for(const[y0,y1,r]of[[19.5,22.9,.2],[24.2,26.6,.16],[27.5,29.4,0]])o.push({a:x-w/2,z:x+w/2,y0,y1,r,w})}
  B.bake=true;u('brick');K.wall(F,0,F.L,b0,e,o);B.bake=false;for(const q of o)win(F,q,{n:q.w>1.5?3:2,t:.62,sill:1,hood:q.r&&.15});u('red');for(const y of[23.7,27.1])B.mould(F,0,F.L,STR(y,.26,.09));COVE(F,0,F.L,e,.6,1,1);
  {const L=wallE(-3.1,-18.9,-14.2,b0,e);B.bake=true;u('brick');B.panel(L,0,L.L,b0,e);B.bake=false;COVE(L,0,L.L,e,.6,1,0);const M=wallS(-9.2,-3.1,-14.2,b0,e);B.bake=true;u('brick');B.panel(M,0,M.L,b0,e);B.bake=false;COVE(M,0,M.L,e,.6,0,1)}
  // gables over the bays to the garden
  B.bake=true;u('slate');const ev=.8,R=38.7,W=[-9.9,23.6],r1=-5.2,r2=-13.2,y=e-.02;
  // north range: ridge west-east at v=-5.2; south range at v=-13.2, hips at the ends
  quad3([W[0],.9,y],[W[1],.9,y],[W[1]-6,r1,R],[W[0]+6,r1,R],up(0,1));quad3([W[0]+6,r1,R],[W[1]-6,r1,R],[W[1]-6,-9.2,35.4],[W[0]+6,-9.2,35.4],up(0,-1));
  quad3([W[0]+6,-9.2,35.4],[W[1]-6,-9.2,35.4],[W[1]-6,r2,R-.6],[W[0]+9,r2,R-.6],up(0,1));quad3([W[0]+6.1,-19.6,y],[W[1],-19.6,y],[W[1]-6,r2,R-.6],[W[0]+9,r2,R-.6],up(0,-1));
  K.face([Z(W[1],.9,y),Z(W[1],-19.6,y),Z(W[1]-6,r2,R-.6),Z(W[1]-6,-9.2,35.4),Z(W[1]-6,r1,R)],up(1,0));tri3([W[1],-19.6,y],[W[1],.9,y],[W[1]-6,-9.2,35.4],up(1,0));
  quad3([W[0],.9,y],[W[0]+6,r1,R],[W[0]+6,-9.2,35.4],[W[0],-14.9,y],up(-1,0));tri3([W[0],-14.9,y],[-3.8,-14.9,y],[W[0]+6,-9.2,35.4],up(0,-1));tri3([-3.8,-14.9,y],[-3.8,-19.6,y],[W[0]+9,r2,R-.6],up(-1,0));tri3([-3.8,-14.9,y],[W[0]+9,r2,R-.6],[W[0]+6,-9.2,35.4],up(-1,0));
  // over the porch wing and the north-east shoulder
  quad3([10.7,7.2,y],[20.9,7.2,y],[17.6,1.5,35.2],[14,1.5,35.2],up(0,1));quad3([10.7,7.2,y],[14,1.5,35.2],[14,-4,38],[10.7,-4,y],up(-1,0));quad3([20.9,7.2,y],[17.6,1.5,35.2],[17.6,-4,38],[20.9,-4,y],up(1,0));quad3([14,1.5,35.2],[17.6,1.5,35.2],[17.6,-4,38],[14,-4,38],up(0,1));
  quad3([20,2.9,29.4],[23.5,2.9,29.4],[23.5,-3,33],[20,-3,33],up(0,1));
  quad3([-9.9,7.7,y],[.18,7.7,y],[-3.4,1.5,35.6],[-6.4,1.5,35.6],up(0,1));quad3([.18,7.7,y],[-3.4,1.5,35.6],[-3.4,-4,37.5],[.18,-4,y],up(1,0));quad3([-9.9,7.7,y],[-6.4,1.5,35.6],[-6.4,-4,37.5],[-9.9,-4,y],up(-1,0));quad3([-6.4,1.5,35.6],[-3.4,1.5,35.6],[-3.4,-4,37.5],[-6.4,-4,37.5],up(0,1));B.bake=false;
  for(const c of[17.05,5.1]){const G=wallS(c-2.2,c+2.2,-19.3,e,33.6),o=[-.95,.95].map(k=>({a:2.2+k-.6,z:2.2+k+.6,y0:31.4,y1:33}));B.bake=true;u('brick');K.wall(G,0,G.L,e,33.6,o);B.bake=false;for(const q of o)win(G,q,{n:2,t:0,sill:1});gable(G,2.2,2.25,33.7,36.2,0,{orn:1,ov:.35});u('tile',.75);for(const k of[-1,1])quad3([c+k*2.6,-19.6,33.5],[c,-19.6,36.4],[c,-13.5,36.4],[c+k*2.6,-13.5,33.5],up(k,0));for(const[S2]of[[wallE(c-2.2,-19.3,-14.5)],[wallW(c+2.2,-19.3,-14.5)]]){u('brick');B.panel(S2,0,S2.L,e,33.6)}}
  // chimneys
  chimney(-6.35,-5.15,5.1,6.6,26.2,42.15,2,3);chimney(-4.9,-3.65,5.1,6.6,26.2,42.15,2,3);u('brick',.85);box(-5.16,-4.89,5.3,6.35,29,41.7);{const G=wallN(-6.2,-3.8,6.62);u('red');K.sheet(G,[[.2,29.6],[2.2,29.6],[1.2,31.6]],.14)}
  chimney(-5.95,-4.75,-3.9,-2.7,33,41.4,2,2,{m:'stack'});chimney(4,6.2,-5.4,-3.9,34.6,43.9,4,2,{m:'stack'});chimney(15.5,16.5,-5,-3.8,34,42,2,2,{m:'stack'});chimney(17.6,19.8,-10.2,-8.8,33,42,4,2);chimney(.5,2.7,-14,-12.6,34,42,4,2);
  {const q=P(16,-4.4);u('iron');B.lathe(q[0],q[1],[[.2,41.8],[.05,42],[.05,42.8],[.28,43],[.1,43.2],[0,43.3]],5)}
}
// front line: brick piers with stone caps and balls, railings on a dwarf wall, the gate, and the garden wall further east
function fence(){const v=18.7,g=19.64,pier=(a,w,top=22.72,o={})=>{const q=[P(a,v+w/2),P(a+w,v+w/2),P(a+w,v-w/2),P(a,v-w/2)],F=K.bare([...q,q[0]]);B.bake=true;u('pier');B.panel(F,0,F.L,g-.2,top);B.bake=false;u('cap',.9);const c=low?[[0,top-.75],[.07,top-.66],[.07,top-.55]]:[[0,top-.84],[.06,top-.8],[.06,top-.7],[.1,top-.66],[.1,top-.58],[0,top-.56]];B.mould(F,0,F.L,c,{m0:1,m1:1});
    B.mould(F,0,F.L,low?[[0,top-.3],[.24,top-.05],[.24,top+.04]]:[[0,top-.36],[.08,top-.32],[.08,top-.22],[.17,top-.16],[.17,top-.08],[.27,top-.02],[.27,top+.06]],{m0:1,m1:1});const r=(x)=>[P(a-x,v+w/2+x),P(a+w+x,v+w/2+x),P(a+w+x,v-w/2-x),P(a-x,v-w/2-x)];K.flat(r(.27),top+.06);if(o.ball!==0){u('cap');const b=r(-.02),t=r(-.2);for(let i=0;i<4;i++){const j=(i+1)%4;K.face([[...b[i],top+.06],[...b[j],top+.06],[...t[j],top+.34],[...t[i],top+.34]],[b[i][0]+b[j][0]-t[i][0]-t[j][0],b[i][1]+b[j][1]-t[i][1]-t[j][1],1])}K.flat(t,top+.34);const p=P(a+w/2,v),R=.22,c0=top+.34+.06+R;B.lathe(p[0],p[1],[[.1,top+.34],[.1,top+.4],...[-.8,-.45,0,.45,.8].map(s=>[R*sqrt1(s),c0+R*s]),[0,c0+R]],low?8:14)}
    ctx.colliders.push([...P(a+w/2,v),w/2+.1])};
  const run=(a,b)=>{const F=wallN(a,b,v+.2);B.bake=true;u('pier');B.box(F,0,F.L,g-.2,20.1,-.4,0,'f');u('pier',.9);const S=wallS(a,b,v-.2);B.panel(S,0,S.L,g-.2,20.1);B.bake=false;u('stone',.9);B.box(F,0,F.L,20.1,20.26,-.46,.06,'flrtb');rail(a,b);ctx.colliders.push(['w',...P(a,v),...P(b,v)])};
  const rail=(a,b)=>{const F=wallN(a,b,v),L=F.L;if(low){K.grille(F,0,L,20.3,22,0);return}u('iron');B.box(F,0,L,20.36,20.41,-.02,.02,'ftb');B.box(F,0,L,21.84,21.89,-.02,.02,'ftb');const n=round(L/.155);for(let i=0;i<n;i++){const s=(i+.5)*L/n;B.box(F,s-.012,s+.012,20.3,22.02,-.012,.012,'fl');B.q(F,[s-.03,22.02,0],[s+.03,22.02,0],[s,22.16,0],[s,22.16,0],[0,0,1])}
    const m=max(1,round(L/3.4));for(let i=1;i<m;i++)scroll(F,i*L/m)};
  const arc=(F,x,y,r0,r1,t0,t1,w,n=7)=>{for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,b=t0+(t1-t0)*(i+1)/n,p=r0+(r1-r0)*i/n,q=r0+(r1-r0)*(i+1)/n;K.bar(F,[x+cos(a)*p,y+sin(a)*p],[x+cos(b)*q,y+sin(b)*q],w,.014,0)}};
  // standards of wrought scrollwork that break the line of the railings
  const scroll=(F,s)=>{for(const x of[-.21,.21])B.box(F,s+x-.016,s+x+.016,20.26,22.3,-.018,.018,'flr');for(const y of[20.3,20.98,21.64,22.28])B.box(F,s-.21,s+.21,y,y+.03,-.018,.018,'ftb');for(const y of[20.66,21.32,21.97])for(const e of[-1,1]){arc(F,s+e*.095,y+.15,.095,.03,e>0?-PI/2:-PI/2,e>0?PI*1.1:-PI*2.1,.022);arc(F,s+e*.095,y-.15,.095,.03,PI/2,e>0?-PI*1.1:PI*2.1,.022)}
    for(const e of[-1,1]){arc(F,s+e*.13,22.44,.12,.04,e>0?-PI*.5:-PI*.5,e>0?PI:-PI*2,.022);K.bar(F,[s+e*.2,22.4],[s+e*.03,22.84],.024,.014,0)}B.box(F,s-.016,s+.016,22.3,23.05,-.016,.016,'flr');arc(F,s,22.9,.09,.09,0,2*PI,.018,8);B.q(F,[s-.045,23.05,0],[s+.045,23.05,0],[s,23.25,0],[s,23.25,0],[0,0,1])};
  pier(1.36,.86);pier(5.1,.86);pier(-9.1,.86);run(-8.24,1.36);run(5.96,24.4);
  // gate leaves standing open inwards
  for(const[x,e]of[[2.3,1],[5.0,-1]]){const F=e>0?wallE(x,15.9,v-.3):wallW(x,15.9,v-.3),L=F.L;if(low){K.grille(F,0,L,19.8,21.7,0);continue}u('iron');const top=t=>21.45+.55*(e>0?t:1-t)**2;for(let i=0;i<=16;i++){const t=i/16;B.box(F,t*L-.013,t*L+.013,19.85,top(t),-.013,.013,'flr')}for(const y of[19.95,20.7])B.box(F,0,L,y,y+.05,-.02,.02,'ftb');for(let i=0;i<8;i++)K.bar(F,[i/8*L,top(i/8)-.16],[(i+1)/8*L,top((i+1)/8)-.16],.045,.02,.04)}
  // high garden wall between the wing and the lecture hall, with its door
  {const a=-23.9,b=-9.1,F=wallN(a,b,16.9,19.6,23.9),o=op(F,-13.2,1.1,19.9,22.2);B.bake=true;u('pier');K.wall(F,0,F.L,19.6,23.9,[o]);B.bake=false;K.reveal(F,o,0,.2);u('blue',.8);B.panel(F,o.a,o.z,o.y0,o.y1,-.2);u('stone',.85);B.box(F,0,F.L,23.9,24.05,-.42,.07,'flrtb');const S=wallS(a,b,16.55);u('dark');B.panel(S,0,S.L,19.6,23.9);ctx.colliders.push(['w',...P(a,16.5),...P(b,16.5)])}
}
const sqrt1=s=>Math.sqrt(1-s*s);
// the forecourt: tarmac drive round an oval of gravel, York stone by the wing
function ground(){B.bake=false;const at=(a,b,m,k,lift)=>{u(m,k);const n=8;const V=(x,v)=>Z(x,v,floor(v)+lift);for(let i=0;i<n;i++){const v0=b[0]+(b[1]-b[0])*i/n,v1=b[0]+(b[1]-b[0])*(i+1)/n;K.face([V(a[0],v0),V(a[1],v0),V(a[1],v1),V(a[0],v1)],[0,0,1])}};
  at([-.7,1.1],[0,6.9],'tar',1,.03);at([1.1,24.2],[-.1,18.4],'tar',1,.03);at([.1,1.1],[6.9,18.4],'tar',.95,.03);at([1.4,3.2],[14.9,18.3],'york',1,.045);
  u('grav');const c=[12.5,12],R=[7.5,3.9],m=low?10:22;for(let i=0;i<m;i++){const v=k=>c[1]-R[1]*cos(k/m*PI),x=k=>R[0]*sin(k/m*PI),z=k=>floor(v(k))+.075;K.face([Z(c[0]-x(i),v(i),z(i)),Z(c[0]+x(i),v(i),z(i)),Z(c[0]+x(i+1),v(i+1),z(i+1)),Z(c[0]-x(i+1),v(i+1),z(i+1))],[0,0,1])}}
// ---------------------------------------------------------------- the additions of 1930 and 2004
function hall(){const T=28,G=28.5,b0=17.6,RT=30.6;
  const Q=[A0,A1,C0,C1,C4,C5],F=K.fr(Q,b0,T,.9),S=F.S,sW=S[2],ops=[[1.53,2.23],[2.69,3.78],[4.27,4.96]].map(([a,z])=>({a:sW+a,z:sW+z,y0:23.15,y1:25.95,r:0})),sh=S[2]-6.45,li=S[3]+8.2,NI=[sh,li].map(c=>({a:c-.72,z:c+.72,y0:23.72,y1:26.75,c}));
  // the same three windows, blind, on the cant towards the house
  const bl=[[1.5,2.3],[2.7,3.8],[4.2,5]].map(([a,z])=>({a:S[4]+a,z:S[4]+z,y0:24.2,y1:25.95,r:0}));
  B.bake=true;u('dark');K.wall(F,0,F.L,b0,T,[...ops,...NI,...bl]);B.bake=false;u('dark');for(const o of bl){K.reveal(F,o,0,.1);B.panel(F,o.a,o.z,o.y0,o.y1,-.1)}
  // brick courses: plinth rolls and the corbelled head, white gutter band
  u('drk');B.mould(F,0,F.L,low?[[.1,b0],[.1,20.05],[0,20.25]]:[[.1,b0],[.1,20.05],[.05,20.11],[.07,20.17],[.05,20.23],[.07,20.29],[0,20.38]]);for(const y of low?[27.6]:[27.1,27.6])B.mould(F,0,F.L,low?STR(27.75,.6,.12):[[0,y-.12],[.05,y-.1],[.07,y-.02],[.05,y+.06],[.09,y+.1],[.11,y+.18],[.09,y+.24],[0,y+.28]]);
  u('st');B.mould(F,0,F.L,[[.02,T-.02],[.06,T],[.1,G-.12]]);u('soot');B.mould(F,0,F.L,[[.1,G-.12],[.24,G-.1],[.24,G],[-.5,G+.02]]);
  // three windows of the cant
  ops.forEach((o,i)=>{u('dark');K.reveal(F,o,0,.34);glass(B,F,o.a,o.z,o.y0,o.y1,-.34,3,(i*40+9)&255,[40,42,44]);if(!low){u('red',.72);B.q(F,[o.a-.12,o.y1,.012],[o.z+.12,o.y1,.012],[o.z+.24,o.y1+.36,.012],[o.a-.24,o.y1+.36,.012],[0,0,1]);const d=i===1?.12:-.06;K.grille(F,o.a,o.z,o.y0,o.y0+.78,d,[34,36,38]);u('black');B.box(F,o.a,o.z,o.y0+.74,o.y0+.8,d-.02,d+.02,'ftb')}});
  for(const[s0,y]of[[sW,22.98],[S[4],0]]){const m=s0+3.25;u('st');if(y){B.box(F,m-1.83,m+1.83,23.0,23.15,-.3,.1,'flrtb');B.box(F,m-.93,m+.93,22.9,23.15,0,.26,'flrtb');if(!low)for(const x of[-.66,.66])B.box(F,m+x-.16,m+x+.16,22.74,22.9,0,.2,'flrb')}B.mould(F,m-1.05,m+1.05,low?[[0,26.46],[.24,26.68],[0,26.74]]:[[0,26.43],[.05,26.45],[.07,26.53],[.16,26.57],[.16,26.63],[.24,26.69],[.24,26.76],[0,26.8]])}
  // stone frames of the two explorers
  for(const n of NI){const c=n.c,x=.14;u('stone');K.reveal(F,n,x,1.0);B.panel(F,n.a,n.z,n.y0,n.y1,-.86,[.8,.8,.55,.55]);const w=1.42,lo=22.62;B.bake=true;B.box(F,c-w,n.a,lo,28.15,0,x,'flr');B.box(F,n.z,c+w,lo,28.15,0,x,'flr');B.box(F,n.a,n.z,n.y1,28.15,0,x,'f');B.box(F,n.a,n.z,lo,n.y0,0,x,'f');B.bake=false;
    u('st');if(!low){B.box(F,c-w-.16,c-w,lo,28.0,0,.07,'fl');B.box(F,c+w,c+w+.16,lo,28.0,0,.07,'fr');B.box(F,c-.3,c+.3,27.42,27.5,x,x+.07,'flrtb')}
    B.mould(F,c-w-.1,c+w+.1,low?[[x,28.05],[.5,28.3],[.5,28.45],[0,28.5]]:[[x,27.95],[x+.05,27.99],[x+.05,28.09],[x+.16,28.15],[x+.2,28.25],[x+.36,28.29],[x+.36,28.43],[x+.4,28.47],[0,28.55]]);
    {const H=[[c-w,28.53],[c+w,28.53],[c+.75,28.76],[c+.6,28.98],[c-.6,28.98],[c-.75,28.76]];K.sheet(F,H,.34);for(let i=0;i<6;i++){const a=H[i],b=H[(i+1)%6],l=hypot(b[0]-a[0],b[1]-a[1]);if(i)B.q(F,[...a,.34],[...b,.34],[...b,-.3],[...a,-.3],[(b[1]-a[1])/l,-(b[0]-a[0])/l,0],'t')}}
    B.box(F,c-1,c+1,23.25,n.y0,-.3,.42,'flrtb');B.mould(F,c-1,c+1,[[x,22.86],[.2,22.88],[.3,23.03],[.42,23.2],[.46,23.25]]);B.mould(F,c-w-.1,c+w+.1,[[0,22.42],[x+.02,22.46],[x+.1,22.58],[x+.1,22.68],[x,22.74]]);
    const q=ctx.txt(c===sh?'SHACKLETON':'LIVINGSTONE','serif');sign(B,F,c-.74,c+.74,23.34,23.62,.43,q,[112,106,94]);
    const p=F.at(c,-.28),hd=(Math.atan2(p[4],p[5])*180/PI+360)%360;ctx.statues.push({k:c===sh?'rgsshackleton':'rgslivingstone',fig:1,x:p[0],y:p[1],h:n.y0+.12,hd,s:1.33,look:[[.055,.062,.05,.42],[.16,.27,.21,.45],.5,.9]})}
  // stone street names, and the milestone
  for(const[c,t,t2]of[[S[2]-.74,'EXHIBITION','ROAD SW7'],[S[3]+.8,'KENSINGTON','GORE SW7']]){u('st');B.box(F,c-.56,c+.56,22.35,22.98,0,.05,'flrtb');for(const[i,s]of[[0,t],[1,t2]])sign(B,F,c-.5,c+.5,22.68-i*.27,22.92-i*.27,.056,ctx.txt(s,'serif'),[80,76,68])}
  {const c=S[3]+12.3,y=19.7;u('white');B.box(F,c-.27,c+.27,y,y+1.25,.05,.22,'flr');const o={a:c-.27,z:c+.27,y1:y+1.52,r:.27};K.sheet(F,[[o.a,y+1.25],[o.z,y+1.25],...K.arc(o,6).reverse()],.22);ctx.colliders.push([...F.at(c,.15).slice(0,2),.35])}
  // octagonal lead roof with standing seams
  const R0=[...Q,W1,W2],ro=inset(R0,.15),inn=inset(R0,3.6),W=K.fr([C5,W1,W2,A0],b0,T,.9);B.bake=true;u('dark');B.panel(W,0,W.L,b0,T+.3);u('lead');ro.forEach((a,i)=>{const j=(i+1)%8,b=ro[j],c=inn[j],d=inn[i];K.face([[...a,G],[...b,G],[...c,RT],[...d,RT]],[a[0]+b[0]-c[0]-d[0],a[1]+b[1]-c[1]-d[1],6])});u('lead',.95);K.flat(inn,RT);B.bake=false;
  if(!low)for(let i=0;i<8;i++){const a=ro[i],b=ro[(i+1)%8],c=inn[(i+1)%8],d=inn[i],n=max(2,round(hypot(b[0]-a[0],b[1]-a[1])/.95));for(let k=0;k<n;k++){const t=k/n,m=(p,q)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];K.rod([...m(a,b),G+.02],[...m(d,c),RT+.02],k?.06:.1,{tri:1})}}
  {const p=inn[3].map((x,i)=>(x+inn[2][i])/2+(i?-.3:-.2));u('iron');B.lathe(p[0],p[1],[[.1,RT],[.06,RT+.5],[.05,RT+6.5],[0,RT+6.6]],6)}
  // link block behind the garden wall: cove, tiled slope
  {const a=P(-22.3,14.2),W=K.fr([a,C6],b0,26.4,.9),o=[{a:W.L-5.5,z:W.L-3.5,y0:24.1,y1:25.2,r:0}];B.bake=true;u('brick');K.wall(W,0,W.L,b0,26.4,o);B.bake=false;win(W,o[0],{n:3,t:0});COVE(W,0,W.L,26.4,.7,0,0);B.bake=true;u('tile');K.face([[...W.at(0,.6).slice(0,2),26.38],[...W.at(W.L,.6).slice(0,2),26.38],[...P(-9.2,10.4),28.4],[...P(-20,10.4),28.4]],[N[0],N[1],2]);tri3([-22.5,14.5,26.38],[-20,10.4,28.4],[-20,14.5,26.38],up(-.5,1));u('lead',.9);K.flat([P(-20.5,10.4),P(-9.2,10.4),P(-9.2,-14.2),P(-20.5,-14.2)].reverse(),28.4);B.bake=false;u('brick');const X=wallE(-20.45,-14.2,14,b0,28.4,1.2);B.bake=true;B.panel(X,0,X.L,b0,28.4);B.bake=false}
}
// stair and library ranges down Exhibition Road, and the glass pavilion in front of the garden
function ranges(){const T=28.85,b0=17.4,A=K.fr([P(-40.6,-15),C49,C50,A0],b0,T,.9),S=A.S,s0=S[1]+2.55,o=[{a:s0-.56,z:s0+.56,y0:23.0,y1:25.9,r:0},{a:s0-.42,z:s0+.42,y0:27.0,y1:27.85,r:0}],gr={a:s0-.45,z:s0+.45,y0:19.25,y1:20.25,r:0};
  B.bake=true;u('dark');K.wall(A,0,A.L,b0,T,[...o,gr]);B.bake=false;
  // brick oriel panel round the tall window
  B.bake=true;u('dark',.96);{const a=s0-1.35,z=s0+1.35,D=.3;K.wall(A,a,z,22.3,26.55,[o[0]],D);for(const[x,k]of[[a,-1],[z,1]])B.q(A,[x,22.3,0],[x,22.3,D],[x,26.55,D],[x,26.55,0],[k,0,0],'s');B.bake=false;u('dark');K.reveal(A,o[0],D,.4);glass(B,A,o[0].a,o[0].z,o[0].y0,o[0].y1,-.1,1,23,LOOK.white[1]);u('st',.8);B.mould(A,a-.05,z+.05,[[D,26.5],[D+.08,26.56],[D+.2,26.7],[D+.2,26.78],[0,26.84]]);B.mould(A,a-.05,z+.05,[[0,22.02],[.1,22.04],[D,22.2],[D+.12,22.26],[D+.12,22.4],[D,22.44]]);if(!low)for(const x of[a+.3,z-.3])B.box(A,x-.16,x+.16,21.75,22.08,0,.3,'flrb')}
  u('dark');K.reveal(A,o[1],0,.16);glass(B,A,o[1].a,o[1].z,o[1].y0,o[1].y1,-.16,1,55,LOOK.white[1]);K.reveal(A,gr,0,.2);u('black',.6);B.panel(A,gr.a,gr.z,gr.y0,gr.y1,-.2);K.grille(A,gr.a,gr.z,gr.y0,gr.y1,-.05);
  const par=(F)=>{u('soot');B.mould(F,0,F.L,[[0,T-.5],[.06,T-.48],[.06,T-.4],[0,T-.36]]);B.box(F,0,F.L,T,T+.1,-.4,.1,'ftb')};par(A);
  // entrance screen south of the stair, with its swan-necked pediment
  {const V=K.fr([P(-40.6,-20.3),P(-40.6,-15.2)],b0,22.1,.9),dr={a:1.9,z:3.5,y0:18.8,y1:21.3,r:0};B.bake=true;u('dark');K.wall(V,0,V.L,b0,21.9,[dr]);B.bake=false;K.reveal(V,dr,0,.4);u('black',.7);B.panel(V,dr.a,dr.z,dr.y0,dr.y1,-.4);u('drk',1.1);B.box(V,dr.a-.5,dr.a-.08,18,21.5,0,.18,'flr');B.box(V,dr.z+.08,dr.z+.5,18,21.5,0,.18,'flr');B.mould(V,dr.a-.6,dr.z+.6,[[0,21.45],[.2,21.5],[.34,21.68],[.34,21.78],[0,21.84]]);if(!low){const c=(dr.a+dr.z)/2;for(const k of[-1,1])for(let i=0;i<5;i++){const x=t=>c+k*(1.3-t*1.02),y=t=>21.9+.75*t*t*(3-2*t);K.bar(V,[x(i/5),y(i/5)],[x((i+1)/5),y((i+1)/5)],.14,.26,.26)}B.box(V,c-.22,c+.22,21.9,22.5,0,.2,'flrt')}u('soot');B.box(V,0,V.L,21.9,22.05,-.45,.06,'flrtb')}
  // garden side of the range
  const Q=[P(-8.9,-17.45),P(-26.7,-17.6),P(-30.45,-19.72),P(-37.06,-20.06),P(-37.27,-14.91),P(-40.6,-15)],G=K.fr(Q,b0,T,.9),GS=G.S,w=[];for(const[a,n,x,y0,y1]of[[GS[0]+1,7,1.25,19.2,21.1],[GS[0]+1,7,1.25,22.6,26.8],[GS[2]+.6,2,1.7,19.2,21.1],[GS[2]+.6,2,1.7,22.6,27.2]]){const L=a<5?GS[1]-GS[0]-2:GS[3]-GS[2]-1.2;for(let i=0;i<n;i++){const c=a+(i+.5)*L/n;w.push({a:c-x/2,z:c+x/2,y0,y1,r:0})}}
  B.bake=true;u('brick',.9);K.wall(G,0,G.L,b0,T,w);B.bake=false;for(const o of w)win(G,o,{n:2,t:o.y1-o.y0>3?[.33,.66]:.5,sill:1,wall:'brick'});par(G);u('red');B.mould(G,0,G.L,STR(21.9,.3,.1));
  {const H=wallW(-8.9,-17.45,-14.2,b0,T);B.bake=true;u('brick',.9);B.panel(H,0,H.L,b0,T);B.bake=false}
  // flat leads behind the parapets, and the brick gable that closes the hall to the south
  B.bake=true;u('lead',.85);K.flat([...Q,C49,C50,A0,W2,W1,P(-20.4,-3),P(-20.4,-14.2),P(-8.9,-14.2)].reverse(),T-.35);B.bake=false;chimney(-31.5,-29.9,-18.4,-17.1,T-.4,32.4,2,2,{m:'dark'});
  // the pavilion: glass walls on a brick plinth under a thin deep-edged roof
  const g=[[-3618.81,-950.82],[-3618.49,-972.92],[-3629.25,-973.14],[-3629.61,-960.73],[-3631.78,-960.75],[-3631.57,-958.06],[-3635.41,-958.09],[-3635.74,-955.67],[-3635.5,-952.21],[-3632.3,-952.28]],R0=22.75,R1=23.2,ring=[...g].reverse(),W=K.fr([...ring,ring[0]],17.2,R0,.9),n=W.S.length;
  B.bake=true;u('dark',1.25);B.panel(W,0,W.L,17.2,18.45);B.bake=false;u('white');B.box(W,0,W.L,18.45,18.6,-.25,.05,'ftb');for(let i=0;i<n-1;i++){const a=W.S[i],L=W.S[i+1]-a,m=max(1,round(L/2.3));for(let k=0;k<m;k++)glass(B,W,a+L*k/m+.04,a+L*(k+1)/m-.04,18.6,R0,-.12,3,(i*31+k*17)&255,[44,58,56]);if(!low){u('black');for(let k=0;k<=m;k++)B.box(W,a+L*k/m-.035,a+L*k/m+.035,18.6,R0,-.14,-.04,'flr')}}
  const ro=inset(ring,-.55);B.bake=true;u('stone',.9);const RF=K.bare([...ro,ro[0]]);B.panel(RF,0,RF.L,R0,R1);K.flat(ro,R0,-1);u('lead');K.flat(ro,R1,1);B.bake=false}
export function plan(c){const ring=[P(-44.5,12),P(-40,18),P(-20,18),P(-9.5,17.6),P(-7.5,19.3),P(24.6,19.3),P(24.6,-21),P(-3.5,-21),P(-26,-18),P(-25,-46.5),P(-36.8,-48),P(-40.4,-24.5),P(-42.3,-15)];claim(c,[5144],'lowther',[ring],{keep:['bus','cab']})}
export function build(c){ctx=c;B=c.B;low=!!B.low;K=new GK(c,LOOK);K.seed=61;B.sel(...P(-5,5),'hero');B.flag=0;B.p2=0;ground();court();eastwing();porch();house();fence();hall();ranges();
  const wl=(a)=>{for(let i=0;i<a.length-1;i++)c.colliders.push(['w',...a[i],...a[i+1]])};wl([P(-.7,0),P(11.5,0)]);wl([P(-.7,0),P(-.7,6.9),P(.2,6.9),P(.2,17.1),P(-8.6,17.1)]);wl([P(11.5,0),P(11.5,6.4),P(20.1,6.4),P(20.1,2.2)]);c.glow.push([...P(13.93,7.2),24.9,.5])}
