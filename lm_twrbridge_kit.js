// Tower Bridge: its true line, levels and curves, and the shapes every part of it is drawn with.
// s runs north along the bridge from the middle of the river, d is to the right (east, downstream), h is metres above the sea.
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{kit,mix,clamp,ease}from'./lm_bridge_kit.js?v=2b0547ed';
import{gwin,arc}from'./gothic.js?v=2b0547ed';
export{mix,clamp,ease,MAT,Frame};
export const tab=(T,s)=>{if(s<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(s<=T[i][0]){const a=T[i-1],b=T[i],p=T[Math.max(0,i-2)],q=T[Math.min(T.length-1,i+1)],L=b[0]-a[0],u=(s-a[0])/L,m0=(b[1]-p[1])/(b[0]-p[0])*L,m1=(q[1]-a[1])/(q[0]-a[0])*L,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*a[1]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*b[1]+(u3-u2)*m1}return T[T.length-1][1]};
export const lin=(T,s)=>{if(s<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(s<=T[i][0])return mix(T[i-1][1],T[i][1],(s-T[i-1][0])/(T[i][0]-T[i-1][0]));return T[T.length-1][1]};
const A=22.58*Math.PI/180,ux=Math.sin(A),uy=Math.cos(A),OX=3276.6-.5*uy,OY=-474.55+.5*ux;
export const pt=(s,d=0)=>[OX+ux*s+uy*d,OY+uy*s-ux*d],sd=(x,y)=>[(x-OX)*ux+(y-OY)*uy,(x-OX)*uy-(y-OY)*ux];
export const BEAR=22.58;
// laser: the crown of the road, pavements a hand above it
const ROAD=[[-240,8.0],[-200,8.95],[-182,9.52],[-170,9.77],[-150,10.31],[-135,10.74],[-115,11.24],[-100,11.65],[-80,12.18],[-60,12.69],[-50,12.91],[-30,13.16],[-15,13.39],[0,13.6],[15,13.45],[30,13.25],[50,12.97],[70,12.7],[90,12.37],[110,12.03],[130,11.73],[150,11.47],[170,11.16],[180,11],[200,10.6],[220,10.35],[255,10.1]];
export const H=s=>tab(ROAD,s)+.1,KERB=.11;
// where the work of this file meets the streets: y about -690 in the south and -240 in the north
export const END=[-236,250],EASE=[30,32];
const WK=[[-250,-5.3],[-237,-5.3],[-177,-4.8],[-160,-5.2],[-52,-5.2],[-48.5,-4],[-34,-3.95],[-30.5,-3.95],[30.5,-3.95],[34,-3.95],[48.5,-4],[52,-5.2],[160,-5.5],[177,-6.7],[191,-8.9],[198,-10.8],[210,-12.9],[221,-16.4],[227,-18.3],[254,-25.7]];
const EK=[[-250,4.1],[-237,4.1],[-177,4.6],[-160,5.2],[-52,5.2],[-48.5,4],[-34,3.95],[-30.5,3.95],[30.5,3.95],[34,3.95],[48.5,4],[52,5.2],[156,4.9],[177,4.2],[187,2.8],[196,1],[203,-1.6],[216,-4.5],[224,-6.8],[258,-16.2]];
const WE=[[-250,-9.3],[-180,-9.3],[-160,-9.05],[160,-9.05],[176,-9.3],[182,-10],[190,-12],[200,-14.5],[210,-17],[220,-20],[230,-23],[254,-30]];
const EE=[[-250,9.3],[-180,9.3],[-160,9.05],[160,9.05],[168,9.1],[177,7.8],[187,6.4],[196,4.6],[203,2.2],[216,-.8],[224,-3],[258,-12.4]];
export const kerb=(s,g)=>lin(g<0?WK:EK,s),EB=7.75;
export const edge=(s,g)=>Math.abs(s)<30.5?g*EB:lin(g<0?WE:EE,s);
// the piers, from the tower's own middle: the terrace above, and the cutwater below that runs out to meet the stream
export const PC=[-41.1,41.35],HP=13.25; // tower middles; the terrace's level
export const TER=[[0,22.9],[2.5,22.4],[4.5,21.5],[6.3,20.3],[7.9,18.7],[9,17],[9.8,15],[10.3,12.5],[10.5,9],[10.5,0]];
export const NOSE=[[0,28.4],[2.6,27.4],[5,25.9],[7,23.9],[8.6,21.6],[9.7,19.2],[10.2,16.6],[10.5,13.5],[10.6,9],[10.6,0]];
// how far out the terrace reaches across the stream at a metres from the tower's middle
export const reach=(a,T=TER)=>{a=Math.abs(a);if(a>10.5)return 0;for(let i=1;i<T.length;i++)if(a<=T[i][0])return mix(T[i-1][1],T[i][1],(a-T[i-1][0])/(T[i][0]-T[i-1][0]||1));return 9};
const pc=s=>s<0?PC[0]:PC[1],ramp=s=>ease((10.6-Math.abs(s-pc(s)))/4);
// the pavement's level round a tower: the terrace lies flat, the road keeps its slope
export const terrace=(s,d)=>{const e=Math.abs(d);return mix(H(s),HP,Math.max(ease((e-8.2)/2.2),ease((e-5)/3)*ramp(s)))};
const onPier=(s,d)=>{const a=Math.abs(s-pc(s));return a<=10.5&&Math.abs(d)<=reach(a)};
// stairs in the west footway beside each abutment tower, and the flight down to the Engine Rooms: [from, to, near, far, level at from, level at to]
export const WELL=[[-149.2,-143.9,-7.25,-5.75,9.95,7.6],[144.6,151,-7.7,-5.9,11.5,8.0]];
export const FLIGHT=[-164.6,-156,9.7,12.3];
export const level=(s,raw)=>{let h=H(s);for(const k of[0,1]){const g=k?1:-1,o=g*(s-END[k])+EASE[k];if(o>0){const e=ease(o/EASE[k]);h=mix(h,raw(...pt(s,(kerb(s,-1)+kerb(s,1))/2))+.02,e)}}return h};
export const SIDE=[[-223,-205,13]]; // where side streets join at the south end: from, to, how far out the levels die away
export function deck(x,y,raw){const[s,d]=sd(x,y);if(s<END[0]||s>END[1]||d<-34||d>34)return null;
  if(Math.abs(s)>30.4&&Math.abs(s)<52&&onPier(s,d)){return d>kerb(s,-1)&&d<kerb(s,1)?H(s)-KERB:terrace(s,d)}
  for(const[p,q,u,v,h0,h1]of WELL)if(s>p&&s<q&&d>u&&d<v)return mix(h0,h1,(s-p)/(q-p));
  {const[p,q,u,v]=FLIGHT;if(s>p&&s<q&&d>u&&d<v)return mix(raw(x,y),H(q),(s-p)/(q-p))}
  const a=edge(s,-1)-.1,b=edge(s,1)+.1;
  if(d>=a&&d<=b){const z=level(s,raw);return d>kerb(s,-1)&&d<kerb(s,1)?z-KERB:z}
  for(const[p,q,w]of SIDE)if(s>p&&s<q){const o=d<a?a-d:d-b;if(o<w)return mix(level(s,raw)-KERB,raw(x,y),ease(o/w))}
  return null}
// ---- the chains: top line and underside by distance from the middle of the river
export const TOP=[[46,48.2],[48.3,45.6],[49.6,44.4],[52,42.3],[54,40.7],[57.6,37.7],[62,34.35],[66,31.4],[70,28.95],[74,26.75],[78,24.5],[82,22.65],[86,20.85],[90,19.2],[94,17.9],[98,16.8],[102,16.1],[105.3,15.95],[108,16.15],[110,16.5],[114,17.5],[118,18.65],[122,19.95],[126,21.3],[130,22.85],[133.6,24.2]];
export const BOT=[[46,45.6],[48.3,43.3],[50,41.5],[52,39.5],[55,36.6],[60,31.4],[65,27.1],[70,23.9],[75,21.2],[80,18.9],[85,17],[90,15.6],[95,14.85],[100,14.75],[103.6,15.15],[105.3,15.2],[107,15.15],[111,15.05],[116,15.4],[121,16.95],[126,19.1],[130,21.2],[133.6,23.2]];
export const LAND=[[142,25.3],[144,24.2],[146,22.95],[150,20.5],[154,18.1],[158,15.6],[161.3,13.3]];
// the southern pair hangs a little lower than the northern
export const SOUTH=[[46,0],[52,-.3],[60,-.7],[67,-1],[83,-1],[91,-.75],[99,-.7],[105,-.5],[115,-.3],[133,-.35],[140,.1],[143.7,.25],[152,.15],[161,0]];
export const LOW0=105.3,HANG=[56,61.5,67,72.5,78,83.5,89,94.5,100,110.2,115.4,120.6,125.7,131];
export const CH=9.25; // the chains stand this far out, over the parapets
// ---- colours, as painted and as weathered
export const C={GR:[122,115,106],GR2:[114,107,99],GR3:[132,124,114],ST:[176,167,151],ST2:[152,144,130],LB:[52,136,182],LB2:[70,150,192],DB:[38,76,130],DB2:[28,56,104],WH:[214,216,214],WH2:[192,198,200],SL:[92,98,92],LD:[70,74,76],DK:[24,27,30],TK:[150,106,64],RD:[190,38,34],GD:Object.assign([224,168,62],{mt:.9}),IR:[60,58,52]};
// ---- tools
export function tools(ctx){const b={pt,sd,H,t:[ux,uy],r:[uy,-ux]},K=kit(ctx,b),{B,low}=K,N=null;
  const fr=(s0,d0,s1,d1)=>{const f=new Frame([pt(s0,d0),pt(s1,d1)]);f.R=null;return f},frame=P=>{const f=new Frame(P.map(p=>pt(p[0],p[1])));f.R=null;return f};
  // a closed section carried along a curve P [[s,h]..]; section [[n,d]..] with n square to the curve, going round
  const run=(P,sec,F=K.F,d0=0,caps=false)=>{const n=P.length,U=P.map((p,i)=>{const a=P[Math.max(0,i-1)],c=P[Math.min(n-1,i+1)],u=c[0]-a[0],v=c[1]-a[1],l=Math.hypot(u,v)||1;return[-v/l,u/l]}),m=sec.length;let A=0;for(let j=0;j<m;j++){const a=sec[j],c=sec[(j+1)%m];A+=a[0]*c[1]-c[0]*a[1]}const g=A<0?1:-1;
    for(let j=0;j<m;j++){const a=sec[j],c=sec[(j+1)%m],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nn=-(c[1]-a[1])/l*g,nd=(c[0]-a[0])/l*g,t=Math.abs(nn)>.7?'t':'f',k=nn<-.5?[.5,.5,.5,.5]:null;
      for(let i=0;i<n-1;i++){const p=P[i],q=P[i+1],e=U[i],f=U[i+1],x=(e[0]+f[0])/2*nn,y=(e[1]+f[1])/2*nn;B.q(F,[p[0]+e[0]*a[0],p[1]+e[1]*a[0],d0+a[1]],[q[0]+f[0]*a[0],q[1]+f[1]*a[0],d0+a[1]],[q[0]+f[0]*c[0],q[1]+f[1]*c[0],d0+c[1]],[p[0]+e[0]*c[0],p[1]+e[1]*c[0],d0+c[1]],[x,y,nd],t,k)}}
    if(caps)for(const i of[0,n-1]){const e=U[i],p=P[i],x=i?1:-1,V=sec.map(a=>B.fv(F,p[0]+e[0]*a[0],p[1]+e[1]*a[0],d0+a[1],e[1]*x,-e[0]*x,0,a[1],a[0],.9));for(let j=1;j<m-1;j++)B.tri(V[0],V[j],V[j+1])}};
  const rect=(w,d)=>[[-w/2,-d/2],[-w/2,d/2],[w/2,d/2],[w/2,-d/2]];
  // flat strips of a ring, a bar or an arc, lying on a wall at depth d
  const ring=(F,x,y,r0,r1,d,n=10,a0=0,a1=6.2832,g=1)=>{for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,c=Math.cos(t),s=Math.sin(t),e=Math.cos(u),f=Math.sin(u);B.q(F,[x+c*r0,y+s*r0,d],[x+c*r1,y+s*r1,d],[x+e*r1,y+f*r1,d],[x+e*r0,y+f*r0,d],[0,0,g])}};
  const strip=(F,a,c,w,d,g=1)=>{const u=c[0]-a[0],v=c[1]-a[1],l=Math.hypot(u,v)||1,x=-v/l*w/2,y=u/l*w/2;B.q(F,[a[0]-x,a[1]-y,d],[c[0]-x,c[1]-y,d],[c[0]+x,c[1]+y,d],[a[0]+x,a[1]+y,d],[0,0,g])};
  // square bar standing off a wall, four sides
  const rod=(F,a,c,w,d0,d1,ao=1)=>{const u=c[0]-a[0],v=c[1]-a[1],l=Math.hypot(u,v)||1,x=-v/l*w/2,y=u/l*w/2,p=[a[0]-x,a[1]-y],q=[c[0]-x,c[1]-y],r=[c[0]+x,c[1]+y],t=[a[0]+x,a[1]+y],f=[ao,ao,ao,ao],e=[ao*.7,ao*.7,ao*.9,ao*.9];B.q(F,[...p,d1],[...q,d1],[...r,d1],[...t,d1],[0,0,1],'f',f);B.q(F,[...p,d0],[...q,d0],[...r,d0],[...t,d0],[0,0,-1],'f',f);B.q(F,[...t,d0],[...r,d0],[...r,d1],[...t,d1],[x/w*2,y/w*2,0],'t',e);B.q(F,[...p,d0],[...q,d0],[...q,d1],[...p,d1],[-x/w*2,-y/w*2,0],'t',e)};
  const set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f;B.p2=0};
  // wall between a and z, r0 to r1, with openings [middle, half width, sill, springing, rise] side by side in it
  const pierced=(F,a,z,r0,r1,d,hs,n=low?4:8)=>{let x=a;for(const[c,w,y0,sp,ri]of hs){B.panel(F,x,c-w,r0,r1,d);if(y0>r0)B.panel(F,c-w,c+w,r0,y0,d);const A=arc(w,ri,n);for(let i=0;i<n;i++){const p=A[i],q=A[i+1];B.q(F,[c+p[0],sp+p[1],d],[c+q[0],sp+q[1],d],[c+q[0],r1,d],[c+p[0],r1,d],[0,0,1])}x=c+w}B.panel(F,x,z,r0,r1,d)};
  return{...K,ctx,set,fr,frame,run,rect,ring,strip,rod,pierced,win:(F,c,w,y0,sp,ri,o)=>gwin(B,F,c,w,y0,sp,ri,o)}}
// half an arch from -w to w: 'e' an ellipse, 'p' pointed
export function arch(w,r,k='e',n=12){const P=[];for(let i=0;i<=n;i++){const u=i/n*2-1;if(k==='p'&&r>=w){const c=(w*w-r*r)/(2*w),R=w-c,t=Math.atan2(r,-c),a=t*(1-Math.abs(u));P.push([Math.sign(u)*(c+Math.cos(a)*R),Math.sin(a)*R])}else{const a=Math.PI*(1-i/n);P.push([Math.cos(a)*w,Math.sin(a)*r])}}if(k==='p'&&r>=w)P[n>>1][0]=0;return P}
// an arch of several orders: profile [[t,depth]..], t from 0 at the outer line to 1 at the inner; legs run down to y0
export function orders(K,F,c,sp,out,inn,y0,pr,n){const{B}=K,Q=t=>[[mix(-out[0],-inn[0],t),y0-sp],...arch(mix(out[0],inn[0],t),mix(out[1],inn[1],t),'e',n),[mix(out[0],inn[0],t),y0-sp]];
  for(let j=0;j<pr.length-1;j++){const[t0,d0]=pr[j],[t1,d1]=pr[j+1],P=Q(t0),R=Q(t1),w=Math.hypot(out[0]-inn[0],0)*(t1-t0),l=Math.hypot(w,d1-d0)||1,nz=w/l,ni=-(d1-d0)/l;
    for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],e=R[i+1],f=R[i],mx=(a[0]+b[0]+e[0]+f[0])/4,my=Math.max(0,(a[1]+b[1]+e[1]+f[1])/4),m=Math.hypot(mx,i===0||i===P.length-2?0:my)||1,x=-mx/m,y=i===0||i===P.length-2?0:-my/m,o=nz>.5?1:.72;B.q(F,[c+a[0],sp+a[1],d0],[c+b[0],sp+b[1],d0],[c+e[0],sp+e[1],d1],[c+f[0],sp+f[1],d1],[x*ni,y*ni,nz],nz>.5?'f':'s',[o,o,o*.92,o*.92])}}}
