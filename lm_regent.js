// The Quadrant of Regent Street: Blomfield's two curved Portland fronts, the Hotel Cafe Royal among them, with the arches over Air Street and Swallow Street.
// One function per kind of bay; both sides of the street are laid out from a list of bays along the surveyed curve.
// Heights are metres above sea level. Within a bay, d=0 is the face of the wall; the great cornice stands about a metre forward of it.
import{MAT,Frame}from'./builder.js?v=aeb3b9e0';
import{ionic,lump}from'./orders.js?v=aeb3b9e0';
import{column,sign}from'./facade.js?v=aeb3b9e0';
import{kit,claim,openRing}from'./lm_picc_kit.js?v=aeb3b9e0';
const E=1e-9,PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot;
const PORT=[193,188,176],FRM=[226,224,214],DARK=[38,36,34],IRON=[26,27,29],SLAT=[88,92,96],LEADC=[118,124,128],GILT=Object.assign([206,160,64],{mt:.95}),RAIL=[196,194,186],BRONZE=Object.assign([58,46,36],{mt:.8});
const SB=28.72,ST=29.16,BAND=39.15,TOP=41; // string course, head of the wall, top of the cornice
// ---------------------------------------------------------------- the curve
// outlines as surveyed: they follow the edge of the cornice
const SOUTH=[[-870.05,15.2],[-888.9,7.9],[-905.3,2.0],[-913.7,-.3],[-931.3,-3.2],[-938.5,-3.9],[-953.8,-5.1],[-967.1,-4.8],[-984.2,-2.9],[-999.5,.7],[-1015.6,5.0],[-1031.1,10.8],[-1046.1,17.6],[-1053.4,21.6],[-1066.3,29.8],[-1078.3,39.5],[-1093.8,56.6]],
  NORTH=[[-1061.6,57.7],[-1048.0,48.3],[-1023.5,33.9],[-1010.6,28.9],[-994.6,24.3],[-982.6,21.4],[-966.5,20.3],[-952,19.8],[-928.3,23.3],[-911,26.9],[-897,31.8],[-879.2,38.9]];
const len=(a,b)=>hyp(b[0]-a[0],b[1]-a[1]);
// a smooth line through the surveyed corners; s is measured along the survey's own straight legs
function curve(P){const n=P.length,S=[0];for(let i=1;i<n;i++)S.push(S[i-1]+len(P[i-1],P[i]));
  const ev=s=>{let i=0;while(i<n-2&&S[i+1]<s)i++;const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n-1,i+2)],l=len(b,c),t=(s-S[i])/l,ta=i?l/(len(a,b)+l):1,tb=i<n-2?l/(len(c,d)+l):1,t2=t*t,t3=t2*t;if(t<0||t>1)return[0,1].map(k=>b[k]+(c[k]-b[k])*t);
    return[0,1].map(k=>(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*(i?(c[k]-a[k])*ta:c[k]-b[k])+(-2*t3+3*t2)*c[k]+(t3-t2)*(i<n-2?(d[k]-b[k])*tb:c[k]-b[k]))};
  return{L:S[n-1],at(s,d=0){const p=ev(s);if(!d)return p;const a=ev(Math.max(0,s-.6)),b=ev(Math.min(S[n-1],s+.6)),l=len(a,b);return[p[0]+(b[1]-a[1])/l*d,p[1]-(b[0]-a[0])/l*d]}}}
// Regent Street climbs towards its upper end and the storeys climb with it: how much higher everything above the shop windows stands there
const LIFT=x=>.7*Math.max(0,Math.min(1,(-1012-x)/50));
const ramp=(s,a,b,u,v)=>s<=a?u:s>=b?v:u+(v-u)*(s-a)/(b-a);
// how far the wall stands behind the surveyed line: none where it meets the fronts of Piccadilly Circus
const CS=curve(SOUTH),CN=curve(NORTH),OS=s=>-ramp(s,2,24,.35,1),ON=s=>-ramp(s,182,194,1,.1);
const rep=(n,t,w,o)=>Array.from({length:n},(_,i)=>[t,w,o?.[i]||{}]);
// bays from the Circus westward (south side) and from the upper end eastward (north side): [kind, width, particulars]
const LS=[['hood',4.6,{low:1}],['order',10.4,{n:'',ped:1}],...rep(6,'shop',7.9083,[,,,,{n:'HOLLISTER'}]),['air',11.5],['pav',6.25,{n:'WHITTARD'}],...rep(6,'col',6.42,[,,{n:"KIEHL'S"},{n:'BARBOUR'},{n:'BARBOUR'},{n:'BARBOUR'}]),['pav',6.25,{n:'CAFFÈ CONCERTO'}],['col',6.35],['pier',1.58],
  ...rep(6,'shop',7.808,[{n:'FABLETICS'},{n:'FABLETICS',door:1}]),['gate',11.5,{thru:1}],...rep(6,'shop',7.33,[,,,{n:''},{n:'UNIQLO',ban:1},{n:'UNIQLO',ban:1}]),['order',9.7,{n:'THEORY',ped:2}]],
  LN=[['order',8.2,{n:'MULBERRY',ped:2,bd:-5.3}],...rep(5,'shop',7.38,[{n:'MULBERRY'},,{n:'66°NORTH'},{n:'PINKO'},{n:'CHARLES TYRWHITT'}]),['gate',12.3],...rep(3,'shop',7.39),['arcade',14.78],...rep(3,'shop',7.39,[,,{n:"L'OCCITANE"}]),['air',11.8],
  ['shop',7.5,{awn:1}],['shop',7.5,{awn:1}],['shop',7.5,{cafe:1}],['shop',7.5,{n:'WOLFORD',lan:1}],['shop',7.5,{n:'NESPRESSO'}],['shop',7.5,{n:'NESPRESSO'}],['order',10.1,{n:'NESPRESSO',num:1}],['plain',10.7]];
// the far faces of the two arches over Air Street: line of the wall, centre, radius and springing of its arch, depth at which the vault reaches it, sides and depth of the loggia
const FARS={a:[-935.25,-12.5],b:[-927.95,-11.94],c:3.29,r:2.75,sp:22.35,d:-.9,s0:.65,s1:6.67,lg:-3.2},FARN={a:[-947.3,31.69],b:[-955.8,30.58],c:4.285,r:3.8,sp:23.8,d:-.5,s0:.435,s1:8.135,lg:-.5};
const PROJ={order:.24,gate:.24,air:.24,pav:.2};
function lay(C,L,off){const W=L.reduce((a,b)=>a+b[1],0),k=C.L/W,T=[];let s=0;for(const[t,w,o={}]of L){const z=s+w*k,p=PROJ[t]||0;T.push({t,o,s0:s,s1:z,p,a:C.at(s,off(s)+p),b:C.at(z,off(z)+p)});s=z}return T}
// ---------------------------------------------------------------- which ordinary buildings give way
const OWN=[24968,24991,24930],FRONTS=[24931,24992,25006,25032,25031,24934];
const near=(p,P)=>{let m=1e9;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=len(a,b),t=Math.max(0,Math.min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/l/l));m=Math.min(m,hyp(p[0]-a[0]-(b[0]-a[0])*t,p[1]-a[1]-(b[1]-a[1])*t))}return m};
const UP=[[-1093.8,56.6],[-1099,58.9],[-1109.4,55.5]];
export function plan(ctx){const{D}=ctx,S=new Set(OWN);
  for(const b of D.b){if(S.has(b.i)||S.has(b.o)){b.hero='regent';continue}if(b.hero||!FRONTS.includes(b.i)&&!FRONTS.includes(b.o))continue;
    const n=b.p.length/2;for(let k=0;k<n;k++){const j=(k+1)%n,a=[b.p[2*k]/100,b.p[2*k+1]/100],z=[b.p[2*j]/100,b.p[2*j+1]/100],m=[(a[0]+z[0])/2,(a[1]+z[1])/2];if(Math.min(near(m,SOUTH),near(m,UP))<1.4&&Math.max(Math.min(near(a,SOUTH),near(a,UP)),Math.min(near(z,SOUTH),near(z,UP)))<1.4){b.e[k]=0;b.nh[k]=99}}
    b.top=TOP-.95;b.rf='flat';b.up=null;b.sg=null;b.sty={...b.sty,noShop:1,noPlant:1}}
  // the pavement runs to the foot of the wall, a metre inside the surveyed line, and through the three arches
  for(const[C,off]of[[CS,OS],[CN,ON]]){const o=[],q=[];for(let s=0;s<=C.L+.01;s+=C.L/48){o.push(C.at(s,.3));q.push(C.at(s,off(s)+.3))}openRing(D,[...o,...q.reverse()])}
  for(const[C,T,d]of[[CS,lay(CS,LS,OS),9.4],[CN,lay(CN,LN,ON),11.4]])for(const b of T)if(b.t==='air'||b.o.thru){const F=new Frame([b.a,b.b]),c=F.L/2;if(b.t==='air'){const A=C===CS?FARS:FARN,X=new Frame([A.a,A.b]);openRing(D,[F.at(c-3.5,1),F.at(c-3.5,-.6),X.at(A.c+A.r-.3,A.d),X.at(A.c+A.r-.3,1),X.at(A.c-A.r+.3,1),X.at(A.c-A.r+.3,A.d),F.at(c+3.5,-.6),F.at(c+3.5,1)])}else openRing(D,[F.at(c-3.5,1),F.at(c-3.5,-d),F.at(c+3.5,-d),F.at(c+3.5,1)])}}
// ================================================================
export function build(ctx){
  const B=ctx.B,K=kit(ctx),{low,bake,fr,at,fine,mld,slab,op,wall,jamb,back,pane,arc,disc,box,teeth,seed}=K,GH=ctx.GH,tri=ctx.triF;
  const was=B.ao;B.ao=1;B.R=null;B.emis=0;
  B.v=function(x,y,h,...r){return Object.getPrototypeOf(this).v.call(this,x,y,h+LIFT(x)*Math.max(0,Math.min(1,(h-22.5)/1.9)),...r)};
  const col=(c,k)=>c.map((v,i)=>v*k*(k<1?[1,.985,.955][i]:1));
  const st=(k=1)=>K.set(MAT.ASHLAR,col(PORT,k)),sm=(k=1)=>K.set(MAT.STUCCO,col(PORT,k)),pl=(c,f=0)=>K.set(MAT.PLAIN,c,f),ru=()=>K.set(low?MAT.RUSTIC:MAT.ASHLAR,PORT);
  const lp=(F,...a)=>lump(B,F,...a);
  const nul=(a,b)=>{const F=new Frame([a,b]);F.R=null;return F};
  // a lit wall
  const face=(a,b,g,k0=E,k1=E,top=47.4)=>{const F=new Frame([a,b],k0||E,k1||E);F.R=B.rect(F.L,top-20.6,.75);F.R.y0=20.6;F.R.pts=F.p;F.g=g??GH(...F.at(F.L/2,1).slice(0,2));return F};
  const turn=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]];return Math.tan(Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1])/2)||E};
  // the side of a pier at s, running from depth d1 back to d0 and facing e (+1 right, -1 left); it borrows the light of the wall it belongs to
  const side=(F,s,d0,d1,e)=>{const p=F.at(s,d0).slice(0,2),q=F.at(s,d1).slice(0,2),G=new Frame(e>0?[q,p]:[p,q]),R=F.R;G.R=R&&{...R,x:R.x+Math.max(0,Math.min(1,s/R.L))*(R.w-1),w:1,L:1};return G};
  const sgn=(F,s,y,h,d,t,f,c,mx=99)=>{const q=ctx.txt?.(t,f);if(!q)return;const w=Math.min(mx,q.w/64*h);h=w/(q.w/64);sign(B,F,s-w/2,s+w/2,y-h/2,y+h/2,d,q,c)};
  // ---- cushioned courses, one profile for the whole height; they turn the corner into an opening where l or r gives a depth
  const COUR=(y0,y1,o)=>{const{q=.74,x=.13,b=.16,d=0}=o,n=Math.max(1,Math.round((y1-y0)/q)),h=(y1-y0)/n,P=[];for(let i=0;i<n;i++){const y=y0+i*h;if(b<.09)P.push([d,y],[d,y+.03],[d+x,y+.03+b],[d+x,y+h-b*.5]);else P.push([d,y],[d+x*.72,y+b*.3],[d+x,y+b],[d+x,y+h-b],[d+x*.72,y+h-b*.3])}P.push([d,y1]);return P};
  function courses(F,a,z,y0,y1,o={}){if(z-a<.04)return;if(low){const d=(o.d||0)+(o.x??.13)*.8;K.set(MAT.RUSTIC,PORT);B.panel(F,a,z,y0,y1,d);for(const[s,e,dp]of[[a,-1,o.l],[z,1,o.r]])if(dp){const G=side(F,s+e*d,-dp,d,e);B.panel(G,0,G.L,y0,y1)}st();return}
    const P=COUR(y0,y1,o);B.mould(F,a,z,P,{m0:o.l?1:o.m0??E,m1:o.r?1:o.m1??E});for(const[s,e,dp]of[[a,-1,o.l],[z,1,o.r]])if(dp){const G=side(F,s,-dp,0,e);B.mould(G,0,G.L,P,{m0:e>0?1:E,m1:e>0?E:1})}}
  const flat={q:.47,x:.05,b:.03}; // the finer, flat channelled courses of the upper storeys
  // one cut stone: a flat shape with splayed edges
  function stone(F,P,d0,d1,b){const n=P.length;let A=0;for(let i=0;i<n;i++){const a=P[i],c=P[(i+1)%n];A+=a[0]*c[1]-c[0]*a[1]}const g=A>0?1:-1,N=P.map((a,i)=>{const c=P[(i+1)%n],l=hyp(c[0]-a[0],c[1]-a[1])||1;return[(c[1]-a[1])/l*g,-(c[0]-a[0])/l*g]});
    const Q=P.map((p,i)=>{const u=N[(i+n-1)%n],v=N[i],k=1+u[0]*v[0]+u[1]*v[1],m=b/Math.max(.45,k);return[p[0]-(u[0]+v[0])*m,p[1]-(u[1]+v[1])*m]}),id=Q.map(p=>B.fv(F,p[0],p[1],d1,0,0,1,p[0],p[1],1));
    for(const[a,c,e]of tri(Q,[]))B.tri(id[a],id[c],id[e]);const t=hyp(d1-d0,b);for(let i=0;i<n;i++){const j=(i+1)%n,m=N[i];B.q(F,[...P[i],d0],[...P[j],d0],[...Q[j],d1],[...Q[i],d1],[m[0]*(d1-d0)/t,m[1]*(d1-d0)/t,b/t],Math.abs(m[1])>.7?'t':'s',m[1]<-.4?[.4,.4,.7,.7]:[.65,.65,1,1])}}
  // ---- the arch: stones whose joints run out along the radius and then bend into the level courses of the piers
  // J courses bend, W more wedges stand each side of the keystone; alt pushes every other stone forward
  function voussoirs(F,c,r,sp,top,a,z,o={}){if(low)return;const{J=5,W=2,x=.13,b=.07,k=.13,alt=0,d=0,rough=0}=o,N=J+W,A=PI/2-k,q=(top-sp)/J,ri=r-.05;
    for(const e of[-1,1]){const ed=e<0?c-a:z-c,ray=(t,y)=>{const R=Math.min((y-sp)/sin(t),ed/cos(t));return[cos(t)*R,sp+sin(t)*R]};
      for(let j=0;j<N;j++){const t0=j*A/N,t1=(j+1)*A/N,tm=(t0+t1)/2,y0=sp+Math.min(J,j)*q,y1=sp+Math.min(J,j+1)*q,P=[t0,tm,t1].map(t=>[cos(t)*ri,sp+sin(t)*ri]);
        const B1=ray(t1,y1),B0=j?ray(t0,y0):[ed,sp];P.push(B1);if(j<J){if(B1[0]<ed-.03)P.push([ed,y1]);if(j&&B0[0]<ed-.03)P.push([ed,y0]);}P.push(B0);
        const M=P.filter((p,i)=>len(p,P[(i+1)%P.length])>.02).map(([u,v])=>[c+e*u,v]);if(rough)st(j%2?1.02:.93);stone(F,M,d,d+x+(j%2?alt:0),b)}}}
  // a bowed balcony: serpentine slab on a moulded edge, iron railing following it
  function bow(F,c,w,y,d0,d1,o={}){const n=low?4:10,h=o.h??.85,t=o.t??.24,U=i=>-1+2*i/n,D=u=>d0+(d1-d0)*(o.round?Math.sqrt(Math.max(0,1-u*u*.8)):.5*(1+cos(PI*u))),p=(i,k=0)=>[c+U(i)*w,0,D(U(i))+k];
    for(let i=0;i<n;i++){const a=p(i),b=p(i+1),ds=b[0]-a[0],dd=b[2]-a[2],l=hyp(ds,dd),N=[-dd/l,0,ds/l],V=(q,y,k)=>[q[0],y,q[2]+k];sm();
      if(low){B.q(F,V(a,y-t,0),V(b,y-t,0),V(b,y,0),V(a,y,0),N)}else for(const[y0,k0,y1,k1,m]of[[y-t,-.14,y-t*.55,-.10,0],[y-t*.55,-.10,y-t*.4,0,-.6],[y-t*.4,0,y,.0,0]])B.q(F,V(a,y0,k0),V(b,y0,k0),V(b,y1,k1),V(a,y1,k1),[N[0],m,N[2]],'f',m?[.5,.5,.6,.6]:null);
      B.q(F,V(a,y,0),V(b,y,0),[b[0],y,0],[a[0],y,0],[0,1,0],'t');B.q(F,V(a,y-t,-.14),V(b,y-t,-.14),[b[0],y-t,0],[a[0],y-t,0],[0,-1,0],'t',[.5,.5,.35,.35]);
      const ic=o.iron||IRON;pl(ic,10);for(const g of[1,-1]){const I=[[a,0],[b,0],[b,1],[a,1]].map(([q,v],j)=>B.fv(F,q[0],y+v*h,q[2]-.07,N[0]*g,0,N[2]*g,(i+(j===1||j===2))*w*2/n,v*1.14,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}
      if(!low){pl(ic);B.q(F,V(a,y+h,-.10),V(b,y+h,-.10),V(b,y+h,-.03),V(a,y+h,-.03),[0,1,0],'t');B.q(F,V(a,y+h-.05,-.03),V(b,y+h-.05,-.03),V(b,y+h,-.03),V(a,y+h,-.03),N)}}
    for(const e of[-1,1]){const s=c+e*w,d=D(1);sm();B.q(F,[s,y-t,0],[s,y-t,d-.1],[s,y,d],[s,y,0],[e,0,0],'s');const ic=o.iron||IRON;pl(ic,10);if(d>.2){const G=side(F,s,0,d-.07,e);G.R=null;K.iron(G,0,G.L,y,h,0,ic)}
      if(!low){pl(ic);post(F,s,d-.07,y,h)}}}
  // scrolled iron standard with its pineapple
  const post=(F,s,d,y,h)=>{const q=F.at(s,d);B.lathe(q[0],q[1],[[.055,y],[.05,y+h],[.09,y+h+.05],[.045,y+h+.1],[.10,y+h+.2],[.085,y+h+.32],[0,y+h+.42]],4)};
  const scrolls=(F,s,d,y,h)=>{pl(IRON);for(const e of[-1,1])for(const[yy,r,k]of[[y+h*.3,.13,1],[y+h*.72,.10,-1]])for(let j=0;j<6;j++){const t=j*.9*k,u=(j+1)*.9*k,q=r*(1-.1*j),v=r*(1-.1*(j+1)),P=(t,q)=>[s+e*(.02+r)+cos(t)*q*e,yy+sin(t)*q,d];B.q(F,P(t,q),P(u,v),P(u,v-.035),P(t,q-.035),[0,0,1])}};
  // straight balcony railing
  function railing(F,a,z,y,d,h,o={}){const c=o.c||IRON;K.iron(F,a,z,y,h,d,c);pl(c);B.box(F,a,z,y+h-.04,y+h,d-.03,d+.03,low?'f':'ftb');if(!low)B.box(F,a,z,y+.08,y+.11,d-.02,d+.02,'ft');st()}
  // ---- windows
  const light=(F,p,d0,d1,t=1,c=FRM,o={})=>{if(!low||o.keep)jamb(F,p,d1,d0,o);pane(F,p,low&&!o.keep?d0+.015:d1,t,c,o)};
  // ---- the great cornice; x carries it forward, dent gives it the carved band of the columned parts
  const CORN=[[0,39.13],[.05,39.17],[.05,39.29],[.12,39.35],[.12,39.42],[.02,39.46],[.02,39.96],[.14,40.05],[.16,40.14],[.24,40.18],[.24,40.4],[.94,40.42],[.94,40.68],[.98,40.72],[1.0,40.77],[1.09,40.93],[1.09,TOP],[-.6,41.1]],CLOW=[[0,39.15],[.1,39.3],[.1,39.98],[.24,40.2],[.94,40.38],[.94,40.68],[1.09,40.93],[1.09,TOP],[-.6,41.1]];
  function cornice(F,a,z,o={}){const{x=0,dent=0,dy=0}=o,C=(low?CLOW:CORN).map(([d,h])=>[d,h+dy]);st();bake(true,()=>B.mould(F,a,z,C,{m0:o.m0??F.k0,m1:o.m1??F.k1}));const L=z-a;if(low&&L>2){const n=Math.round(L/.72),q=L/n;sm(.96);for(let i=0;i<n;i++)B.box(F,a+(i+.5)*q-.14,a+(i+.5)*q+.14,40.12+dy,40.36+dy,.24,.9,'fb')}
    fine(F,L/2,()=>{sm();const n=Math.max(1,Math.round(L/.68)),q=L/n,w=.12;for(let i=0;i<n;i++){const s=a+(i+.5)*q,P=[[.22,40.12],[.56,40.13],[.88,40.2],[.88,40.41]];for(let j=0;j<3;j++){const[d0,h0]=P[j],[d1,h1]=P[j+1],l=hyp(d1-d0,h1-h0);B.q(F,[s-w,h0+dy,d0],[s+w,h0+dy,d0],[s+w,h1+dy,d1],[s-w,h1+dy,d1],[0,-(d1-d0)/l,(h1-h0)/l],j<2?'t':'f',j<2?[.5,.5,.75,.75]:null)}
        for(const e of[-1,1])B.q(F,[s+e*w,40.12+dy,.22],[s+e*w,40.2+dy,.88],[s+e*w,40.41+dy,.88],[s+e*w,40.41+dy,.22],[e,0,0],'s',[.5,.9,.8,.45])}
      if(dent)teeth(F,a+.05,z-.05,39.8+dy,39.96+dy,.02,.13,.2,.55)})}
  const string=(F,a,z,o={})=>{st();bake(true,()=>B.mould(F,a,z,low?[[0,SB],[.18,SB+.16],[.18,ST-.04],[0,ST]]:[[0,SB],[.07,SB+.03],[.07,SB+.13],[.17,SB+.2],[.21,SB+.3],[.21,ST-.07],[0,ST]],{m0:o.m0??F.k0,m1:o.m1??F.k1}))};
  // ---- roof: slates rising from behind the cornice, a lead flat, and the drop behind it
  function mansard(F,o={}){const{d=-.1,run=2.75,rise=5.9,dep=8,end=0}=o,y=TOP,m={m0:F.k0,m1:F.k1};at(F,F.L/2);bake(true,()=>{K.set(MAT.SLATE,SLAT);B.mould(F,0,F.L,[[d,y],[d-run,y+rise]],m);K.set(MAT.LEAD,LEADC);B.mould(F,0,F.L,[[d-run,y+rise-.02],[d-run+.08,y+rise+.1],[d-run-.1,y+rise+.18],[-dep,y+rise+.3]],m);K.set(MAT.SLATE,SLAT);B.mould(F,0,F.L,[[-dep,y+rise+.3],[-dep,y-.6]],m)});
    for(const[s,e]of[[0,-1],[F.L,1]])if(end&(e<0?1:2)){K.set(MAT.SLATE,SLAT);B.q(F,[s,y,d],[s,y+rise,d-run],[s,y+rise+.3,-dep],[s,y,-dep],[e,0,0],'s')}
    fine(F,F.L/2,()=>{pl([150,150,146]);const n=Math.max(1,Math.round(F.L/2.1));for(let i=0;i<n;i++){const s=F.L*(i+.5)/n;B.box(F,s-.018,s+.018,TOP,TOP+.92,.80,.836,'flr')}for(const h of[.46,.9])B.box(F,0,F.L,TOP+h,TOP+h+.03,.80,.83,'ftb');st()})}
  // the stone dormers, set right behind the cornice, pointed and round in turn
  function dormer(F,c,ped){const w=.53,W=.79,f=.25,y0=41.3,y1=42.78,bk=-1.75,y=43.1,R=1.03;at(F,c);sm();
    if(low){B.box(F,c-W,c+W,TOP,y+.03,bk,f,'flr');pane(F,op(c,2*w,y0,y1),f+.015,1,FRM);const T=ped?[[c-R,y],[c+R,y],[c,y+.84]]:[[c-R,y],[c+R,y],[c+R*.72,y+.56],[c,y+.84],[c-R*.72,y+.56]];slab(F,T,f,f+.5,{edge:false});B.q(F,[c-R,y,bk],[c+R,y,bk],[c+R,y,f+.5],[c-R,y,f+.5],[0,-1,0],'t',[.5,.5,.7,.7]);K.set(MAT.LEAD,LEADC);const n=T.length;for(let i=1;i<n;i++){const a=T[i],b=T[(i+1)%n];B.q(F,[...a,f+.5],[...b,f+.5],[...b,bk-.9],[...a,bk-.9],[(a[1]-b[1])*(a[0]>b[0]?-1:1),Math.abs(a[0]-b[0]),0],'t')}st();return}
    wall(F,c-W,c+W,TOP,y1+.2,[op(c,2*w,y0,y1)],f);for(const e of[-1,1])B.q(F,[c+e*W,TOP,bk],[c+e*W,TOP,f],[c+e*W,y1+.2,f],[c+e*W,y1+.2,bk],[e,0,0],'s',[.6,.9,.95,.65]);light(F,op(c,2*w,y0,y1),f,f-.2);
    fine(F,c,()=>{B.mould(F,c-W,c+W,[[f,y1],[f+.06,y1+.05],[f+.06,y1+.14],[f+.3,y1+.2],[f+.34,y1+.27],[f,y1+.28]],{m0:1,m1:1});for(const e of[-1,1]){const G=side(F,c+e*W,bk+.6,f,e);B.mould(G,0,G.L,[[0,y1],[.06,y1+.05],[.06,y1+.14],[.3,y1+.2],[.34,y1+.27],[0,y1+.28]],{m0:e>0?1:E,m1:e>0?E:1})}});
    // the pediment: sunk face, raking moulding, lead back into the slope
    const n=ped?2:8,Q=(i,k,dy=0)=>{if(ped)return[[c-R*k,y+dy],[c,y+.1+.76*k+dy],[c+R*k,y+dy]][i];const t=PI*(.88-.76*i/n),a=cos(PI*.12),b0=sin(PI*.12);return[c+cos(t)*R*k/a,y+dy+(sin(t)-b0)*.95*k+.02]};
    sm();slab(F,[...Array(n+1)].map((_,i)=>Q(i,.9)),f,f+.3,{edge:false});
    for(let i=0;i<n;i++){const a=Q(i,1.06),b=Q(i+1,1.06),a1=Q(i,.84),b1=Q(i+1,.84),m=[a[1]-b[1],b[0]-a[0]],l=hyp(...m),N=[m[0]/l,m[1]/l];sm();B.q(F,[...a,f+.56],[...b,f+.56],[...b1,f+.48],[...a1,f+.48],[0,-.2,.98]);B.q(F,[...a1,f+.48],[...b1,f+.48],[...b1,f+.3],[...a1,f+.3],[-N[0],-N[1],0],'t',[.6,.6,.45,.45]);
      K.set(MAT.LEAD,LEADC);B.q(F,[...a,f+.58],[...b,f+.58],[...b,bk-.9],[...a,bk-.9],[N[0],N[1],0],'t')}
    sm();B.box(F,c-R*1.04,c+R*1.04,y-.04,y+.1,f,f+.56,'flrb');st()}
  // flat-topped white lights higher up the slates
  function loft(F,c){at(F,c);const y0=43.75,y1=44.95,f=-1.15,w=1.05;K.set(MAT.STUCCO,[222,220,212]);B.box(F,c-w-.1,c+w+.1,y0-.5,y0,-2.6,f,'flr');B.box(F,c-w-.2,c+w+.2,y1,y1+.16,-3,f+.12,'flrtb');for(const e of[-1,1])B.box(F,c+e*(w+.05)-.05,c+e*(w+.05)+.05,y0,y1,-2.9,f,'flr');for(let k=0;k<3;k++)pane(F,op(c+(k-1)*w*.68,w*.62,y0,y1),f-.03,1,FRM);st()}
  const roofs=(F,o={})=>{mansard(F,o);(o.at||[.25,.75]).forEach((k,i)=>dormer(F,F.L*k,(i+(o.alt||0))%2));if(o.loft)loft(F,F.L*.5)};
  // ---- shop glass: stall riser, panes between dark bars, a door
  function shopfront(F,a,z,y0,y1,d,o={}){const c=o.c||DARK,g=y0,n=Math.max(1,Math.round((z-a)/(o.w||2.1))),w=(z-a)/n,k=o.door===undefined?n>>1:o.door;pl(c);at(F,(a+z)/2);if(o.ris!==0)B.box(F,a,z,g-.4,g+.38,d-.15,d+.05,'ft');
    for(let i=0;i<n;i++){const u=a+i*w,v=u+w,dr=i===k&&n>1;if(dr&&!low){const e=d-.9,G=op((u+v)/2,w-.1,g,y1-.55);pane(F,G,e,5,c,{seed:seed()});pane(F,op((u+v)/2,w-.1,y1-.55,y1),d,2,c);pl(c);B.box(F,u,v,y1-.62,y1-.5,e,d+.05,'fb');for(const[s,f]of[[u+.05,1],[v-.05,-1]])B.q(F,[s,g,d],[s,g,e],[s,y1-.55,e],[s,y1-.55,d],[f,0,0],'s',[.7,.4,.4,.7]);K.set(MAT.YORK,[130,124,114]);B.q(F,[u,g+.03,d+.05],[v,g+.03,d+.05],[v,g+.03,e],[u,g+.03,e],[0,1,0],'t',[.9,.9,.5,.5]);pl(c)}else pane(F,op((u+v)/2,w,g+(dr?.05:.38),y1),d,dr?5:2,c,{seed:seed()});
      if(!low&&i)B.box(F,u-.045,u+.045,g,y1,d-.05,d+.08,'flr')}
    if(!low){B.box(F,a,a+.1,g,y1,d-.05,d+.1,'fr');B.box(F,z-.1,z,g,y1,d-.05,d+.1,'fl');B.box(F,a,z,y1-.1,y1+.02,d-.05,d+.1,'fb')}st()}
  // ---------------------------------------------------------------- the plain bay of the ranges
  const ROWS=[[29.55,32.32,0],[33.92,36.12,1],[37.58,39.16,1]];
  function shop(F,o,i,nb){const L=F.L,g=F.g,pa=nb[0]?.62:.1,pz=nb[1]?.62:.1,a=pa,z=L-pz,C=[L*.25,L*.75],W=1.37,y0=24.42,y1=25.28,m0=25.62,m1=27.96,dp=-.34;at(F,L/2);
    // upper wall with three storeys of two windows, each tier in its own shallow strip
    const X=C.flatMap(c=>ROWS.map(r=>op(c,W,r[0],r[1])));
    bake(true,()=>{st();if(low)wall(F,0,L,m1,BAND+.02,[],0);else{let s=0;for(const c of C){B.panel(F,s,c-.97,m1,BAND);wall(F,c-.97,c+.97,ST-.02,BAND+.05,X.filter(p=>Math.abs((p.a+p.z)/2-c)<.1),.055);B.panel(F,c-.97,c+.97,m1,ST);s=c+.97}B.panel(F,s,L,m1,BAND);}
      for(const[s,e]of[[a,1],[z,-1]])B.q(F,[s,g-.4,0],[s,g-.4,dp],[s,m1,dp],[s,m1,0],[e,0,0],'s',[.85,.5,.5,.85]);B.q(F,[a,m1,0],[z,m1,0],[z,m1,dp],[a,m1,dp],[0,-1,0],'t',[.6,.6,.35,.35]);
      B.panel(F,a,z,y0,m0,.0);B.q(F,[a,m0,0],[z,m0,0],[z,m0,dp],[a,m0,dp],[0,1,0],'t',[1,1,.6,.6]);B.q(F,[a,y0,0],[z,y0,0],[z,y0,-.5],[a,y0,-.5],[0,-1,0],'t',[.5,.5,.3,.3]);
      for(const[s,t]of[[0,pa],[L-pz,L]])B.panel(F,s,t,g-.5,m1)});
    X.forEach((p,k)=>{light(F,p,.055,-.2)});
    fine(F,L/2,()=>{st();for(const c of C){for(const e of[-1,1])B.q(F,[c+e*.97,ST-.02,0],[c+e*.97,ST-.02,.055],[c+e*.97,BAND,.055],[c+e*.97,BAND,0],[e,0,0],'s',[.6,.9,.9,.6]);sm();ROWS.forEach(([y,,b])=>{B.box(F,c-1,c+1,y-.13,y,0,b?.24:.17,'flrtb');if(b)for(const e of[-1,1])B.box(F,c+e*.84-.13,c+e*.84+.13,y-.34,y-.13,.05,.19,'flrb')});st()}});
    // mezzanine: three lights between stone mullions, balcony before them
    const mw=.32,n=3,lw=(z-a-mw*(n-1))/n;for(let k=0;k<n;k++)pane(F,op(a+lw/2+k*(lw+mw),lw,m0,m1),dp+.06,1,FRM);
    sm();for(let k=1;k<n;k++){const s=a+k*(lw+mw)-mw/2;B.box(F,s-mw/2,s+mw/2,m0,m1,dp,-.06,'flr')}
    B.box(F,a,z,y1-.02,y1+.13,0,.34,'flrtb');railing(F,a+.03,z-.03,y1+.13,.29,.84);
    fine(F,L/2,()=>{for(let k=1;k<n;k++){const s=a+k*(lw+mw)-mw/2;pl(IRON);post(F,s,.29,y1+.13,1.0);scrolls(F,s,.30,y1+.15,.9)}});
    // piers
    for(const[s,t,m,q]of[[0,pa,F.k0,1],[L-pz,L,F.k1,-1]])if(t-s>.3){st();const M=q>0?{m0:m,r:.3}:{m1:m,l:.3};bake(true,()=>courses(F,s,t,g+.55,28.06,M));const pr=[[0,g-.5],[.17,g-.5],[.17,g+.42],[.1,g+.55],[0,g+.55]],cp=[[0,28.06],[.07,28.1],[.07,28.2],[.18,28.3],[.2,28.42],[0,28.46]];
      if(low)B.box(F,s,t,g-.5,g+.5,0,.15,q>0?'ftr':'ftl');else for(const P of[pr,cp]){B.mould(F,s,t,P,q>0?{m0:m,m1:1}:{m0:1,m1:m});const G=side(F,q>0?t:s,-.3,0,q);B.mould(G,0,G.L,P,{m0:q>0?1:E,m1:q>0?E:1})}}
    if(o.cafe)cafe(F,a,z,g,y0);else shopfront(F,a+.02,z-.02,g,y0,-.42,{door:o.door??[1,0,2,1,0][i%5],c:[[40,38,36],[62,54,42],[46,40,36],[30,31,33]][i%4]});
    if(o.n)sgn(F,L/2,24.86,.42,.02,o.n,o.n==='NESPRESSO'||o.n==='CHARLES TYRWHITT'||o.n==="L'OCCITANE"?'serif':'sans',[74,70,64],3.2);
    if(o.awn)awning(F,a,z,y0+.1);if(o.lan||o.cafe){lantern(F,o.cafe?L:L,1);if(o.cafe)lantern(F,0,1)}
    if(o.ban&&!low){const p=F.at(L/2,1.15);banner(F,L*.5,25.4,[196,36,44])}
    string(F,0,L);cornice(F,0,L)}
  // the blinds of the two restaurant bays
  function awning(F,a,z,y){K.set(MAT.STUCCO,[206,200,186]);const d=1.55,h=.95;at(F,(a+z)/2);for(const g of[1,-1])B.q(F,[a,y,.05],[z,y,.05],[z,y-h,d],[a,y-h,d],[0,.82*g,.57*g],'t');for(const g of[1,-1])B.q(F,[a,y-h-.22,d+.002*g],[z,y-h-.22,d+.002*g],[z,y-h,d+.002*g],[a,y-h,d+.002*g],[0,0,g]);st()}
  function banner(F,s,y,c){at(F,s);pl([60,58,56]);const q=.05;B.q(F,[s-.02,y,.1],[s+.02,y,.1],[s+.02,y+1.5,1.15],[s-.02,y+1.5,1.15],[0,-.6,.8]);pl(c);for(const e of[-1,1])B.q(F,[s,y-.15,.38],[s,y+.55,1.02],[s,y+1.45,1.1],[s,y+.45,.42],[e,0,0],'s')}
  function lantern(F,s){if(low)return;at(F,s,'hi');const q=F.at(s,.52),y=24.6;pl([150,118,52],12);B.box(F,s-.03,s+.03,y-.3,y+.1,0,.5,'flrb');B.lathe(q[0],q[1],[[.05,y-.55],[.12,y-.4],[.16,y-.1],[.2,y+.02]],6);B.flag=0;B.emis=120;pl([255,214,140]);B.emis=120;B.lathe(q[0],q[1],[[.16,y+.02],[.24,y+.62]],6);B.emis=0;pl([150,118,52],12);B.lathe(q[0],q[1],[[.27,y+.62],[.2,y+.74],[.08,y+.92],[.05,y+1.02],[.07,y+1.1],[0,y+1.16]],6);B.flag=0;ctx.glow.push([q[0],q[1],y+.35,.5]);at(F,s);
    // the hotel's flag above it
    pl([70,60,56]);B.q(F,[s-.025,25.5,.1],[s+.025,25.5,.1],[s+.025,28.4,.95],[s-.025,28.4,.95],[0,-.3,.95]);pl([104,28,44]);for(const e of[-1,1])B.q(F,[s,25.6,.3],[s,25.3,.75],[s,27.7,.95],[s,28.2,.9],[e,0,0],'s');st()}
  // the hotel door: dark marble case with three leaves, gilt letters over
  function cafe(F,a,z,g,y){const d=-.42;pl([44,52,54]);B.box(F,a,z,y-.55,y,d,-.02,'fb');const X=[a+.28,a+(z-a)*.36,a+(z-a)*.64,z-.28];for(const s of X)B.box(F,s-.26,s+.26,g,y-.55,d,-.04,'flr');for(let k=0;k<3;k++){const u=X[k]+.26,v=X[k+1]-.26;if(low){pane(F,op((u+v)/2,v-u,g,y-.55),d,5,[52,34,24]);continue}for(const e of[0,1]){const w=(v-u)/2;pane(F,op(u+w*(e+.5),w,g+.05,y-1.1),d-.5,6,[74,44,28])}pane(F,op((u+v)/2,v-u,y-1.1,y-.55),d-.5,3,[52,34,24]);pl([30,24,20]);for(const[s,f]of[[u,1],[v,-1]])B.q(F,[s,g,d],[s,g,d-.5],[s,y-.55,d-.5],[s,y-.55,d],[f,0,0],'s');B.q(F,[u,y-.55,d],[v,y-.55,d],[v,y-.55,d-.5],[u,y-.55,d-.5],[0,-1,0],'t');pl([44,52,54])}
    sgn(F,(a+z)/2,24.88,.42,.02,'CAFÉ ROYAL','deco',GILT,4);ctx.glow.push([...F.at((a+z)/2,.8).slice(0,2),24.2,.8]);st()}
  // ---------------------------------------------------------------- arch below the string course, shared by the grander bays
  // everything under the string: piers, arch, its stones; the opening runs back dep
  function archBase(F,c,r,sp,o={}){const L=F.L,g=F.g,{dep=.6,J=5,W=2,x=.15,alt=0,k=.13,a=0,z=L,band=0,rough=0}=o,p=op(c,2*r,g-.3,sp+r,r);at(F,c);
    bake(true,()=>{ru();wall(F,a,z,g-.5,SB+.02,[p]);sm(.97);jamb(F,p,-dep,0,{sill:0})});
    st();const cu={x,l:0,r:0},y=band?sp-.42:sp;for(const[s,t,M]of[[a,c-r,{m0:a>0?E:F.k0,r:Math.min(dep,.55)}],[c+r,z,{m1:z<L?E:F.k1,l:Math.min(dep,.55)}]]){if(t-s<.05)continue;bake(true,()=>courses(F,s,t,g+.55,y,{x,...M}));const P=[[0,g-.5],[x+.05,g-.5],[x+.05,g+.42],[x-.02,g+.55],[0,g+.55]],Q=[[0,y],[x*.6,y+.04],[x*.6,y+.14],[x+.06,y+.24],[x+.08,y+.36],[0,y+.42]],m={m0:M.r?M.m0:1,m1:M.r?1:M.m1},e=M.r?1:-1;
      if(!low)for(const V of band?[P,Q]:[P]){B.mould(F,s,t,V,m);const G=side(F,e>0?t:s,-Math.min(dep,.55),0,e);B.mould(G,0,G.L,V,{m0:e>0?1:E,m1:e>0?E:1})}}
    fine(F,c,()=>{st();voussoirs(F,c,r,sp,SB,a,z,{J,W,x,alt,k,rough})});return p}
  // the console that serves as keystone
  function keyst(F,c,y0,y1,w,d0,d1){sm();if(low){B.box(F,c-w/2,c+w/2,y0,y1,0,d1*.7,'flrb');return}const P=[[d0,y0],[d0+.1,y0-.06],[d0+.16,y0+.1],[d0+.1,y0+.3],[d0+.14,y0+(y1-y0)*.55],[d1,y1-.28],[d1+.05,y1-.1],[d1,y1]];B.mould(F,c-w/2,c+w/2,P,{m0:0,m1:0});for(const e of[-1,1])B.box(F,c+e*w*.36-w*.08,c+e*w*.36+w*.08,y0+.1,y1,d0,d1*.55+.12,'flr')}
  // ---- the tall window under its hood, with three small lights over; d is the wall it stands in
  function tall(F,c,d,o={}){const w=1,y0=o.y0??29.7,y1=35.9,r=.5,p=op(c,2*w,y0,y1,r,{seg:1}),T=[op(c,1.04,37.42,38.9),op(c-.9,.36,37.42,38.9),op(c+.9,.36,37.42,38.9)];light(F,p,d,d-.3,1,FRM,{keep:1});T.forEach(q=>light(F,q,d,d-.2));
    const R=(w*w+r*r)/2/r,hc=y1-R,n=low?5:10,A=Math.asin((w+.02)/R),H=(t,k)=>[c+sin(t)*(R+k),hc+cos(t)*(R+k)];sm();
    if(!low)fine(F,c,()=>{// architrave round the light, pilaster strips outside it
      for(const e of[-1,1]){B.box(F,c+e*(w+.13)-.13,c+e*(w+.13)+.13,y0,hc+cos(A)*R,d,d+.1,'flr');B.box(F,c+e*(w+.45)-.15,c+e*(w+.45)+.15,y0,35.05,d,d+.06,'flr');B.box(F,c+e*(w+.45)-.17,c+e*(w+.45)+.17,34.2,34.35,d,d+.1,'flrtb')}
      for(let i=0;i<n;i++){const t=-A*1.1+2.2*A*i/n,u=-A*1.1+2.2*A*(i+1)/n;B.q(F,[...H(t,0),d+.1],[...H(u,0),d+.1],[...H(u,.26),d+.1],[...H(t,.26),d+.1],[0,0,1]);B.q(F,[...H(t,.26),d+.1],[...H(u,.26),d+.1],[...H(u,.26),d],[...H(t,.26),d],[0,1,0],'t')}
      // three stones over the head
      for(const[t,a,b,x]of[[0,.16,.2,.34],[-.5,.13,.17,.2],[.5,.13,.17,.2]]){const v=[sin(t),cos(t)],q=(k,m)=>[c+v[0]*(R+k)*1+v[1]*m,hc+v[1]*(R+k)-v[0]*m];slab(F,[q(-.02,-a),q(-.02,a),q(t?.62:.92,b),q(t?.62:.92,-b)],d,d+x)}
      // scrolled brackets
      for(const e of[-1,1]){const s=c+e*(w+.45);for(const[h0,h1,x0,x1]of[[34.35,34.52,.1,.2],[34.52,35.1,.2,.24],[35.1,35.55,.24,.5]])B.q(F,[s-.13,h0,d+x0],[s+.13,h0,d+x0],[s+.13,h1,d+x1],[s-.13,h1,d+x1],[0,-.3,.95]);for(const f of[-1,1]){B.q(F,[s+f*.13,34.35,d],[s+f*.13,34.52,d+.2],[s+f*.13,35.1,d+.24],[s+f*.13,35.1,d],[f,0,0],'s');B.q(F,[s+f*.13,35.1,d],[s+f*.13,35.1,d+.24],[s+f*.13,35.55,d+.5],[s+f*.13,35.55,d],[f,0,0],'s')}lp(F,s,34.2,.1,.2,.14,d+.04)}});
    // the hood: a flat piece over each bracket and a segment between
    const hw=1.95,hx=.8,hr=.76,hR=(hw*hw+hr*hr)/2/hr,hy=35.56+hr-hR,hA=Math.asin(hw/hR),Z=(t,k)=>[c+sin(t)*(hR+k),hy+cos(t)*(hR+k)],pr=low?[[0,0],[hx,.05],[hx+.06,.32],[0,.36]]:[[0,-.02],[.12,0],[.16,.1],[hx-.08,.12],[hx-.08,.22],[hx+.06,.34],[hx+.06,.39],[0,.44]];
    for(let j=0;j<pr.length-1;j++){const[d0,k0]=pr[j],[d1,k1]=pr[j+1],l=hyp(d1-d0,k1-k0);for(let i=0;i<n;i++){const t=-hA+2*hA*i/n,u=-hA+2*hA*(i+1)/n,m=(t+u)/2,nr=-(d1-d0)/l,nd=(k1-k0)/l;B.q(F,[...Z(t,k0),d+d0],[...Z(u,k0),d+d0],[...Z(u,k1),d+d1],[...Z(t,k1),d+d1],[sin(m)*nr,cos(m)*nr,nd],nd>.6?'f':'t',nr<-.5?[.4,.4,.55,.55]:null)}}
    for(const e of[-1,1]){const v=pr.map(([x,k])=>[...Z(e*hA,k),d+x]),id=v.map(q=>B.fv(F,...q,e,0,0,q[2],q[1],.8));for(const[a,b,q]of tri(pr,[]))B.tri(id[a],id[b],id[q])}
    if(!low)fine(F,c,()=>{sm();B.box(F,c-1.4,c+1.4,38.9,39.02,d,d+.07,'flrtb');B.box(F,c-1.54,c+1.54,37.22,37.42,d,d+.18,'flrtb');for(const e of[-1,1]){B.box(F,c+e*1.22-.14,c+e*1.22+.14,37.42,38.9,d,d+.06,'flr');B.box(F,c+e*1.22-.14,c+e*1.22+.14,37.02,37.22,d,d+.13,'flrb')}});
    return[p,...T]}
  // carved pieces
  const wreath=(F,c,h,r,d,n=14,k=1)=>{if(low){arc(F,c,h,[[r*.8,d],[r,d+.12],[r*1.2,d]],12,0,2*PI);return}for(let i=0;i<n;i++){const t=i/n*2*PI;lp(F,c+cos(t)*r,h+sin(t)*r,.17*k,.12*k,.14*k,d,t+PI/2+.3)}};
  const swg=(F,c,h,w,drop,d,r=.1,n=7)=>{if(low)return;for(let i=0;i<n;i++){const u=i/(n-1)*2-1,y=h-drop*(1-u*u),k=1.15-.4*Math.abs(u);lp(F,c+u*w,y,r*1.2*k,r*k,r*1.25,d,u*1.2)}};
  const husk=(F,c,h,l,d,r=.11,n=5)=>{if(low)return;for(let i=0;i<n;i++)lp(F,c,h-l*i/(n-1),r*(1.25-.1*i),r*1.25,r*1.2,d,i)};
  // ---- attic over a grand bay: channelled ends, an oval light in a wreath between swags, a heavy coping and the lead pedestal
  function attic(F,c,w,o={}){const d=o.d??-.05,y0=TOP-.1,y1=44.65,a=c-w,z=c+w,k0=o.k0??E,k1=o.k1??E,hy=42.68,rx=.78,ry=.9,X=[[0,y1-.12],[.1,y1],[.13,y1+.12],[.4,y1+.18],[.42,y1+.38],[.02,y1+.44]],Y=[[.0,y1+.4],[.0,46.02],[.1,46.1],[.13,46.3],[-.5,46.4]];at(F,c);
    const ov=(t,k=1)=>[c+cos(t)*rx*k,hy+sin(t)*ry*k],n=low?8:16,rim=[...Array(n)].map((_,i)=>ov(i/n*2*PI)).reverse();
    bake(true,()=>{st();const P=[[a,y0],[z,y0],[z,y1],[a,y1]],T=tri(P,[rim]),al=[...P,...rim],id=al.map(p=>B.fv(F,...p,d,0,0,1,...p,1));for(const q of T)B.tri(...q.map(v=>id[v]));B.mould(F,a,z,[...X,...Y].map(([x,h])=>[x+d,h]),{m0:o.k0??1,m1:o.k1??1});
      // returns and the flat top
      const bk=o.bk??-4.2;for(const[s,e,m]of[[a,-1,o.k0],[z,1,o.k1]])if(m===undefined){const G=side(F,s,bk,d,e);B.panel(G,0,G.L,y0,y1);B.mould(G,0,G.L,[...X,...Y],{m0:e>0?1:E,m1:e>0?E:1})}
      if(!o.open){B.q(F,[a,y0,bk],[z,y0,bk],[z,46.4,bk],[a,46.4,bk],[0,0,-1]);K.set(MAT.LEAD,LEADC);B.q(F,[a+.3,46.38,d-.3],[z-.3,46.38,d-.3],[z-.3,46.38,bk],[a+.3,46.38,bk],[0,1,0],'t')}});
    sm();for(let i=0;i<n;i++){const t=i/n*2*PI,u=(i+1)/n*2*PI,m=(t+u)/2;B.q(F,[...ov(t),d],[...ov(u),d],[...ov(u),d-.35],[...ov(t),d-.35],[-cos(m),-sin(m),0],'s',[.8,.8,.5,.5]);if(!low)B.q(F,[...ov(t),d+.05],[...ov(u),d+.05],[...ov(u,1.18),d+.05],[...ov(t,1.18),d+.05],[0,0,1])}
    {const M0=B.M,f=B.flag;const M=B.mesh(B.kind==='hero'?'hglass':'glass');B.M=M;B.m=Math.round(rx*24);B.emis=Math.round(ry*24);B.p2=seed();B.flag=1;B.c=FRM;const V=(p)=>B.fv(F,...p,d-.33,0,0,1,(p[0]-c+rx)/2/rx,(p[1]-hy+ry)/2/ry,.75),q=V([c,hy]),I=[...Array(n)].map((_,i)=>V(ov(i/n*2*PI)));for(let i=0;i<n;i++)B.tri(q,I[i],I[(i+1)%n]);B.M=M0;B.emis=0;B.flag=f}
    fine(F,c,()=>{st();const e=Math.min(.95,w*.25);for(const[s,t,m]of[[a,a+e,o.k0===undefined?1:k0],[z-e,z,o.k1===undefined?1:k1]])courses(F,s,t,y0+.15,y1-.2,{...flat,d,m0:s===a?m:1,m1:s===a?1:m});sm(.97);for(let i=0;i<9;i++){const t=PI*(-.08+1.16*i/8);lp(F,c+cos(t)*1.08,hy+sin(t)*1.18,.22,.16,.2,d,t+PI/2)}
      if(w>3)for(const s of[-1,1]){swg(F,c+s*2.05,44.05,.75,.62,d,.14,7);husk(F,c+s*2.95,44.25,1.3,d,.14,5);lp(F,c+s*1.3,44.1,.2,.2,.22,d)}});
    if(o.ped===2)bell(F,c,o.bd);else if(o.ped){B.sel(...F.at(c,-2.2).slice(0,2),'hero');const tier=(w,d0,d1,h0,h1,f=0)=>{const P=[[c-w,d0],[c+w,d0],[c+w,d1],[c-w,d1]],U=w-f,Q=[[c-U,d0+f],[c+U,d0+f],[c+U,d1-f],[c-U,d1-f]];skin(F,P,Q,h0,h1)};K.set(MAT.LEAD,LEADC);tier(1.95,-3.9,-.85,46.2,46.75,.1);tier(1.45,-3.5,-1.2,46.7,47.9,.12);tier(1.5,-3.55,-1.15,47.9,48.1);tier(1.42,-3.5,-1.2,48.1,48.75,.75);B.sel(...F.at(c,-2.2).slice(0,2),'hero');urn(...F.at(c,-2.35).slice(0,2),48.6,.72)}}
  // four sloping sides between two rectangles given as [s,d], and the top
  function skin(F,P,Q,h0,h1,top=1){const cs=P.reduce((a,p)=>a+p[0]/4,0),cd=P.reduce((a,p)=>a+p[1]/4,0);for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],c=Q[(i+1)%4],e=Q[i],l=len(a,b);let n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];if(n[0]*((a[0]+b[0])/2-cs)+n[1]*((a[1]+b[1])/2-cd)<0)n=n.map(v=>-v);const g=(a[0]-e[0])*n[0]+(a[1]-e[1])*n[1],q=hyp(h1-h0,g);B.q(F,[a[0],h0,a[1]],[b[0],h0,b[1]],[c[0],h1,c[1]],[e[0],h1,e[1]],[n[0]*(h1-h0)/q,g/q,n[1]*(h1-h0)/q],'s')}
    if(top)B.q(F,[Q[0][0],h1,Q[0][1]],[Q[1][0],h1,Q[1][1]],[Q[2][0],h1,Q[2][1]],[Q[3][0],h1,Q[3][1]],[0,1,0],'t');
    if(top>1)B.q(F,[P[0][0],h0,P[0][1]],[P[1][0],h0,P[1][1]],[P[2][0],h0,P[2][1]],[P[3][0],h0,P[3][1]],[0,-1,0],'t')}
  // the square lead bell: flared skirt of slates, moulded neck, swelling cap, pedestal and gilt ball
  function bell(F,c,d=-3.9){const R=(w,f=1)=>[[c-w,d-w*f],[c+w,d-w*f],[c+w,d+w*f],[c-w,d+w*f]],q=F.at(c,d).slice(0,2),W=low?[[3.2,46.3],[2.45,48.3],[2.0,51.5]]:[[3.3,46.3],[2.92,47.0],[2.62,47.8],[2.38,48.8],[2.2,49.9],[2.06,51.5]];bake(true,()=>{for(let i=0;i<W.length-1;i++){B.sel(...q,'hero');K.set(MAT.SLATE,[104,106,104]);skin(F,R(W[i][0]),R(W[i+1][0]),W[i][1],W[i+1][1],0)}
      K.set(MAT.LEAD,LEADC);skin(F,R(2.24),R(2.3),51.45,51.8,2);skin(F,R(2.3),R(1.95),51.8,51.95)});
    const C=low?[[1.95,51.95],[1.7,53.1],[.5,54.1]]:[[1.95,51.95],[1.93,52.4],[1.78,52.95],[1.5,53.45],[1.1,53.85],[.5,54.15]];for(let i=0;i<C.length-1;i++)skin(F,R(C[i][0]),R(C[i+1][0]),C[i][1],C[i+1][1],0);skin(F,R(.5),R(.4),54.1,54.9);skin(F,R(.55),R(.5),54.9,55.05,2);B.lathe(...q,[[.45,55.05],[.2,55.3],[.16,55.6],[.3,55.7]],low?5:8);K.set(MAT.PLAIN,GILT,12);B.lathe(...q,[[.16,55.65],[.4,55.95],[.42,56.3],[.26,56.65],[.1,56.9],[0,57.1]],low?6:10);B.flag=0;st()}
  function urn(x,y,h,k=1){B.sel(x,y,'hero');K.set(MAT.PLAIN,[150,140,112]);B.lathe(x,y,[[.42,0],[.42,.3],[.26,.4],[.18,.55],[.44,.95],[.54,1.4],[.44,1.55],[.56,1.7],[.3,1.9],[.18,2.1],[.3,2.4],[.18,2.75],[0,3.05]].map(([r,z])=>[r*k,h+z*k]),low?6:10);st()}
  const colm=(F,s,d,r,y0,y1,plain)=>{st();at(F,s);if(low){column(B,F,s,d,r,y0+r*.3,y1,{seg:7});return}const h=B.kind;if(plain)bake(true,()=>column(B,F,s,d,r,y0+r*.3,y1,{seg:16,cap:r*1.1}));else{B.low=true;ionic(B,F,s,d,r,y0+r*.3,y1,{cap:r*1.05,half:1});B.low=false}};
  const ends=(F,p,y0=20.5,y1=TOP)=>{st();for(const[s,e]of[[0,-1],[F.L,1]])B.q(F,[s,y0,-p-.35],[s,y0,0],[s,y1,0],[s,y1,-p-.35],[e,0,0],'s',[.6,.9,.9,.6])};
  // recess between channelled piers: sides, floor, ceiling and the back wall
  function recess(F,c,w,y0,y1,d,ops){bake(true,()=>{st();const p=op(c,2*w,y0,y1);wall(F,0,F.L,SB,BAND+.05,[p]);jamb(F,p,d,0);if(ops)wall(F,c-w,c+w,y0,y1,ops,d)})}
  function upPiers(F,c,w,y0,y1,d){st();for(const[s,t,e]of[[0,c-w,1],[c+w,F.L,-1]])courses(F,s,t,y0,y1,{...flat,...(e>0?{r:-d,m0:1}:{l:-d,m1:1})});fine(F,c,()=>{for(const[s,t,e]of[[0,c-w,1],[c+w,F.L,-1]]){const P=[[0,38.6],[.07,38.66],[.07,38.82],[.16,38.93],[.18,39.05],[0,39.1]];B.mould(F,s,t,P,{m0:1,m1:1});const G=side(F,e>0?t:s,d,0,e);B.mould(G,0,G.L,P,{m0:e>0?1:E,m1:e>0?E:1})}})}
  // ---------------------------------------------------------------- the bay with two Ionic columns and the great window, closing each range
  function order(F,o,i){const L=F.L,c=L/2,g=F.g,r=Math.min(2.5,L*.28),w=Math.min(3.5,L/2-1.45),sp=25.35,dp=-1.5;
    archBase(F,c,r,sp,{dep:.5,J:5,W:2,band:1});ends(F,F.p0);
    // three lights in the head of the arch, stone fascia, shop below
    const m=.4,lw=(2*r-2*m)*.32,d=-.45;sm();back(F,op(c,2*r-.02,sp-.02,sp+r-.02,r-.02),d-.02);for(const[q,u]of[[c,lw*1.05],[c-lw-m+.1,lw*.95],[c+lw+m-.1,lw*.95]]){const v=Math.abs(q-c)+u/2-.12,h=q===c?r-.2:Math.sqrt(Math.max(.2,(r-.15)**2-v*v));if(q===c)pane(F,op(q,u,sp+.12,sp+h,.18,{seg:1}),d+.01,1,FRM);else{const e=q<c?-1:1,x0=Math.abs(q-c)-u/2,x1=Math.min(r-.2,x0+u*1.15),n=low?3:6,M0=B.M;B.M=B.mesh('hglass');B.sel;B.m=Math.round((x1-x0)*12);B.emis=Math.round((r-.3)*12);B.p2=seed();B.flag=1;B.c=FRM;const V=(x,y)=>B.fv(F,c+e*x,y,d+.01,0,0,1,e>0?(x-x0)/(x1-x0):1-(x-x0)/(x1-x0),(y-sp-.12)/(r-.3),.75);for(let k=0;k<n;k++){const a=x0+(x1-x0)*k/n,b=x0+(x1-x0)*(k+1)/n,f=x=>sp+Math.max(.13,Math.sqrt(Math.max(0,(r-.15)**2-x*x)));const I=[V(a,sp+.12),V(b,sp+.12),V(b,f(b)),V(a,f(a))];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}B.M=M0;B.emis=0;B.flag=0}}
    st();B.box(F,c-r,c+r,24.3,sp+.1,d-.1,-.12,'ftb');shopfront(F,c-r,c+r,g,24.3,-.5,{door:9,w:2.5});if(o.n)sgn(F,c,24.84,.42,-.1,o.n,'sans',[74,70,64],3);
    // upper part
    const W=tall(F,c,dp);recess(F,c,w,ST+.14,BAND-.1,dp,W);upPiers(F,c,w,ST+.05,38.6,dp);for(const e of[-1,1])colm(F,c+e*Math.min(2.5,w-1),-.52,.54,ST+.2,BAND-.1);
    if(!low)fine(F,c,()=>{sm();B.box(F,c-w,c+w,BAND-.3,BAND+.05,-1,.02,'fb')});
    bow(F,c,1.95,ST+.2,.25,1.15);keyst(F,c,27.55,ST-.05,.62,.12,.75);string(F,0,c-1.2,{m0:1,m1:E});string(F,c+1.2,L,{m0:E,m1:1});
    cornice(F,0,L,{dent:1,m0:1,m1:1});for(const[s,e]of[[0,-1],[L,1]]){const G=side(F,s,-F.p0-.35,0,e);cornice(G,0,G.L,{m0:e>0?1:E,m1:e>0?E:1})}
    if(o.num&&!low)for(const e of[-1,1]){const s=c+e*(r+L/2)/2-e*.02;pl([66,48,40]);B.box(F,s-.46,s+.46,22.9,24.45,.1,.2,'flrtb');for(const[t,y,h]of[['54-62',24.1,.42],['REGENT',23.62,.2],['STREET',23.36,.2]])sgn(F,s,y,h,.21,t,'serif',[226,214,190],.8)}
    mansard(F,{dep:8});attic(F,c,L/2-.35,{ped:o.ped,bk:o.ped===2?(o.bd||-3.9)-3.5:-4.2,bd:o.bd})}
  // ---------------------------------------------------------------- the gateways. face: one side of it; the recess above is open right through over Air Street
  function gateFace(F,o,dep){const L=F.L,c=L/2,r=3.8,sp=23.8,w=Math.min(3.85,L/2-.05),y0=31.05,lo=SB,dR=o.open?dep:1.35;
    archBase(F,c,r,sp,{dep,J:7,W:1,alt:.12,x:.17,k:.16});keyBig(F,c,r,sp);
    bake(true,()=>{st();const p=op(c,2*w,y0,BAND-.1);wall(F,0,L,lo,BAND+.05,[p]);if(!o.rear)jamb(F,p,-dR,0);if(!o.open){const W=tall(F,c,-dR,{y0:y0+.1});const S=[-1,1].flatMap(e=>[[y0,32.4],[34.0,36.05],[37.35,38.8]].map(([a,b])=>op(c+e*2.95,.72,a+.02,b)));S.forEach(q=>light(F,q,-dR,-dR-.2));bake(true,()=>{st();wall(F,c-w,c+w,y0,BAND-.1,[...W,...S],-dR)})}});
    upPiers(F,c,w,ST+.05,38.6,-Math.min(dR,1.6));
    for(const e of[-1,1]){st();B.box(F,c+e*2.28-.78,c+e*2.28+.78,ST,y0+.22,-1.3,.05,'flrt');colm(F,c+e*2.28,-.62,.55,y0+.22,BAND-.1,1)}
    fine(F,c,()=>{st();B.box(F,c-w,c+w,BAND-.35,BAND+.05,-1.15,.02,'fb');B.mould(F,c-1.5,c+1.5,[[0,y0-.12],[.06,y0-.08],[.06,y0],[0,y0+.02]],{m0:E,m1:E});sm(.98);wreath(F,c,30.12,.55,.0,14,1)});if(low)wreath(F,c,30.12,.55,0);
    cornice(F,0,L,{dent:1,m0:1,m1:1});for(const[s,e]of[[0,-1],[L,1]]){const G=side(F,s,-.6,0,e);cornice(G,0,G.L,{m0:e>0?1:E,m1:e>0?E:1})}string(F,0,c-1.05,{m0:1,m1:E});string(F,c+1.05,L,{m0:E,m1:1})}
  const keyBig=(F,c,r,sp)=>{sm();if(low)return;const k=.16;stone(F,[[c-sin(k)*r+.02,sp+cos(k)*r-.12],[c+sin(k)*r-.02,sp+cos(k)*r-.12],[c+.98,ST+.3],[c-.98,ST+.3]],0,.3,.06)};
  function gate(F,o,i){const L=F.L,c=L/2,g=F.g,r=3.8,sp=23.8,dep=o.dep||.6;gateFace(F,o,dep);ends(F,F.p0);
    if(o.pass){// walls of the passage below the springing, glass shops in its flanks, lamps
      const e=-dep;at(F,c);if(!o.open&&o.pass!==2){}ctx.glow.push([...F.at(c,-dep/2).slice(0,2),27,.7]);
      if(o.pass===2&&!low){const G=side(F,c-3.72,-8.2,-1.2,1);G.R=null;pl([46,42,38]);at(F,c);for(let k=0;k<3;k++)pane(G,op(1.25+k*2.25,2,g+.35,24.9),.06,2,[46,42,38]);B.box(G,.2,6.8,24.9,25.1,0,.12,'ftb')}
      for(const s of[-1,1])K.post(F.at(c+s*3.7,.2).slice(0,2),F.at(c+s*3.7,-dep).slice(0,2))}
    else{// glazed arch over a shop
      const d=-.5;sm();back(F,op(c,2*r-.02,sp-.02,sp+r-.02,r-.02),d-.02);st();B.box(F,c-r,c+r,24.9,25.55,d-.1,-.1,'ftb');const h=Math.sqrt(r*r-1.9*1.9);for(let k=-1;k<=1;k++){const u=k?1.5:1.95,q=c+k*2.05;pane(F,op(q,u,25.7,k?sp+Math.sqrt(r*r-2.85*2.85)+.25:sp+r-.25,k?.35:.2,{seg:1}),d+.02,1,FRM)}shopfront(F,c-r+.05,c+r-.05,g,24.9,-.5,{door:1})}
    roofs(F,{at:[.33,.67],alt:i,dep:o.rdep||8,end:0})}
  // the archway over Air Street. Both passages run askew, because Air Street does not meet the curve square on:
  // the vault and the open loggia above it are drawn between the near face and the far one
  // (the south arch meets the Piccadilly block's own face over Air Street, which is drawn with that block; here only the storeys rising behind it)
  function archway(F,o,i){const L=F.L,c=L/2,A=o.far,X=nul(A.a,A.b),loc=(s,h,d)=>{const q=X.at(s,d),x=q[0]-F.p[0][0],y=q[1]-F.p[0][1];return[x*F.tx+y*F.ty,h,x*F.nx+y*F.ny]};gate(F,{open:1,pass:1,dep:.6,rdep:o.att?8.6:5.3},i);at(F,c);
    const sheet=(P,Q,n,w)=>{const a=P[1].map((v,k)=>v-P[0][k]),b=Q[0].map((v,k)=>v-P[0][k]);let m=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const l=hyp(...m)||1;if(m[0]*n[0]+m[1]*n[1]+m[2]*n[2]<0)m=m.map(v=>-v);B.q(F,P[0],P[1],Q[1],Q[0],m.map(v=>v/l),Math.abs(n[1])>.7?'t':'s',w)};
    // seen from the far face the near side is its left
    bake(true,()=>{sm(.95);const n=low?8:16,pt=(k,e)=>{if(k===0||k===n+2){const s=k?1:-1;return e?loc(A.c-s*A.r,F.g-.4,A.d):[c+s*3.8,F.g-.4,-.6]}const t=PI-PI*(k-1)/n;return e?loc(A.c-cos(t)*A.r,A.sp+sin(t)*A.r,A.d):[c+cos(t)*3.8,23.8+sin(t)*3.8,-.6]};
      for(let k=0;k<n+2;k++){const P=[pt(k,0),pt(k+1,0)],Q=[pt(k,1),pt(k+1,1)],m=(P[0][0]+P[1][0])/2-c;sheet(P,Q,[-m/3.8,k&&k<=n?-Math.sqrt(Math.max(.02,1-m*m/14.5)):0,0],[.8,.8,.5,.5])}
      // loggia: floor, ceiling and sides
      st(.97);const w=Math.min(3.85,L/2-.05),y0=31.05,y1=BAND-.1,d=-1.35,f=[c-w,c+w],g=[A.s1,A.s0];for(const[k,e]of[[0,1],[1,-1]])sheet([[f[k],y0,d],[f[k],y1,d]],[loc(g[k],y0,A.lg),loc(g[k],y1,A.lg)],[e,0,0],[.7,.6,.45,.5]);
      sheet([[f[0],y0,d],[f[1],y0,d]],[loc(g[0],y0,A.lg),loc(g[1],y0,A.lg)],[0,1,0],[.9,.9,.6,.6]);sheet([[f[0],y1,d],[f[1],y1,d]],[loc(g[0],y1,A.lg),loc(g[1],y1,A.lg)],[0,-1,0],[.5,.5,.4,.4])});
    for(const e of[-1,1]){const q=loc(A.c-e*A.r,0,A.d);K.post(F.at(c+e*3.75,.2).slice(0,2),F.at(q[0],q[2]).slice(0,2))}
    K.set(MAT.YORK,[138,133,125]);K.poly([[c-3.9,1.35],[c-3.9,-.5],...[[1,A.d],[1,.6],[-1,.6],[-1,A.d]].map(([e,d])=>{const q=loc(A.c+e*(A.r+.1),0,d);return[q[0],q[2]]}),[c+3.9,-.5],[c+3.9,1.35]].map(([s,d])=>F.at(s,d).slice(0,2)),(x,y)=>GH(x,y)+.02);
    if(!o.att){at(X,X.L/2);bake(true,()=>{st(.95);B.panel(X,A.s0,A.s1,28.1,31.1,A.lg);B.panel(X,A.s0,A.s1,37.2,BAND,A.lg);const Y=nul(A.b,A.a),l=Y.L,f=-3.4;st(.93);B.panel(Y,0,l,TOP,49.3,f);for(const[s,e]of[[0,-1],[l,1]])B.q(Y,[s,TOP,0],[s,TOP,f],[s,49.3,f],[s,49.3,0],[e,0,0],'s');B.mould(Y,0,l,[[f,48.7],[f+.14,48.85],[f+.14,49.0],[f+.3,49.1],[f+.3,49.3],[f-.5,49.36]],{m0:E,m1:E});K.set(MAT.LEAD,LEADC);B.q(Y,[0,49.34,0],[l,49.34,0],[l,49.34,f],[0,49.34,f],[0,1,0],'t')});st();return}
    const G=face(A.a,A.b,F.g);G.p0=0;gateFace(G,{open:1,rear:1},.5);at(G,G.L/2);attic2(G)}
  // the attic on the far side of the north arch: a segment-headed screen with an oculus in a wreath over three little lights
  function attic2(G){const L=G.L,c=L/2,d=-.5,y=TOP-.05,n=low?6:12,w=L/2-.5,T=[...Array(n+1)].map((_,i)=>{const u=1-2*i/n;return[c+u*w,44.6+1.7*Math.sqrt(Math.max(0,1-u*u*.9))-.5]});bake(true,()=>{st();slab(G,[[c-w,y],[c+w,y],...T],d-.6,d)});K.set(MAT.LEAD,LEADC);B.box(G,0,L,y,43.1,-7,d-.6,'ft');sm();for(let i=0;i<3;i++)pane(G,op(c+(i-1)*.85,.6,41.4,42.4),d+.02,1,FRM);disc(G,c,43.7,.5,d+.02);wreath(G,c,43.7,.7,d,14,1);pane(G,op(c,.7,43.35,44.05,.35),d+.04,1,FRM);if(!low)fine(G,c,()=>{sm();B.box(G,c-1.5,c+1.5,41.22,41.4,d,d+.16,'flrtb');swg(G,c-1.25,44,.5,.4,d,.1);swg(G,c+1.25,44,.5,.4,d,.1);husk(G,c-1.85,44,.8,d);husk(G,c+1.85,44,.8,d)})}
  // ---------------------------------------------------------------- the colonnade
  function colon(F,o,i,nb){const L=F.L,c=L/2,g=F.g,r=2.2,sp=25.2,bk=-1.35,y0=ST+.1,o1=.72,RH=34.4;
    archBase(F,c,r,sp,{dep:.75,J:5,W:2,x:.16,alt:.05,rough:1,band:0});arcShop(F,c,r,sp,g,o.n,i);
    bake(true,()=>{st(.99);const X=[op(c,1.3,29.4,31.95,.14,{seg:1}),op(c-1.42,.66,29.4,31.85,.05,{seg:1}),op(c+1.42,.66,29.4,31.85,.05,{seg:1}),op(c,1.68,RH-.84,RH+.84,.84),op(c-1.92,.56,33.6,35.2),op(c+1.92,.56,33.6,35.2),...[-1,0,1].map(k=>op(c+k*1.43,.86,36.5,38.15,.2,{seg:1}))];
      const low2=X.map(p=>p);if(low)B.panel(F,0,L,y0,BAND,bk);else{const C=low2.filter((_,k)=>k!==3);wallO(F,0,L,y0,BAND,C,bk,c,RH,.84)}
      X.forEach((p,k)=>{if(k===3)return;light(F,p,bk,bk-.2)});
      B.q(F,[0,BAND,bk],[L,BAND,bk],[L,BAND,.0],[0,BAND,.0],[0,-1,0],'t',[.35,.35,.6,.6]);st();B.q(F,[0,y0,0],[L,y0,0],[L,y0,bk],[0,y0,bk],[0,1,0],'t',[1,1,.6,.6]);B.panel(F,0,L,ST-.06,y0,0);
      B.panel(F,0,L,38.4,BAND+.02,.02);B.q(F,[0,38.4,.02],[L,38.4,.02],[L,38.4,-1.0],[0,38.4,-1.0],[0,-1,0],'t',[.7,.7,.4,.4]);B.q(F,[0,38.4,-1],[L,38.4,-1],[L,BAND,-1],[0,BAND,-1],[0,0,-1])
      for(const[s,e,q]of[[0,1,nb[0]],[L,-1,nb[1]]])if(!q)B.q(F,[s,ST,bk],[s,ST,0],[s,BAND,0],[s,BAND,bk],[e,0,0],'s',[.5,.9,.9,.5])});
    roundel(F,c,RH,.84,bk);
    for(const s of[o1,L-o1]){colm(F,s,-.55,.5,ST+.24,38.4);st();for(let k=0;k<4;k++){const y=29.74+k*.78;B.box(F,s-.625,s+.625,y,y+.42,-1.17,.075,low?'flr':'flrtb')}B.box(F,s-.68,s+.68,ST,ST+.28,-1.25,.12,'flrt')}
    fine(F,c,()=>{sm();// mouldings and carving of the wall behind
      B.mould(F,1.35,L-1.35,[[bk,32.5],[bk+.1,32.57],[bk+.24,32.7],[bk+.24,32.8],[bk,32.88]],{m0:E,m1:E});for(const[q,w]of[[-1.42,.33],[0,.65],[1.42,.33]])for(const e of[-1,1])B.box(F,c+q+e*(w+.09)-.09,c+q+e*(w+.09)+.09,29.3,32.05,bk,bk+.08,'flr');for(const q of[-1.42,0,1.42])slab(F,[[c+q-.1,31.85],[c+q+.1,31.85],[c+q+.15,32.5],[c+q-.15,32.5]],bk,bk+.16);
      sm(.96);wreath(F,c,RH,1.06,bk,18,1);swg(F,c-.72,35.98,.66,.4,bk,.12,6);swg(F,c+.72,35.98,.66,.4,bk,.12,6);for(const e of[-1,1]){husk(F,c+e*1.42,35.8,2.1,bk,.13,6);lp(F,c+e*1.42,36.02,.2,.13,.2,bk)}lp(F,c,36.02,.24,.13,.22,bk);
      sm();for(const k of[-1,0,1]){B.box(F,c+k*1.43-.56,c+k*1.43+.56,36.3,36.48,bk,bk+.3,'flrtb');for(const e of[-1,1])B.box(F,c+k*1.43+e*.42-.07,c+k*1.43+e*.42+.07,36.14,36.3,bk,bk+.2,'flrb');K.iron(F,c+k*1.43-.48,c+k*1.43+.48,36.48,.75,bk+.27,[206,202,192])}
      for(const e of[-.5,.5])B.box(F,c+e*1.43-.1,c+e*1.43+.1,36.48,38.25,bk,bk+.06,'flr');B.box(F,c-2.1,c+2.1,38.25,38.4,bk,bk+.1,'flrtb')});
    pl(RAIL);railing(F,1.35,L-1.35,y0,.06,1.02,{c:RAIL});
    keyst(F,c,27.3,ST-.02,.5,.14,.62);string(F,0,L,{m0:nb[0]?F.k0:E,m1:nb[1]?F.k1:E});cornice(F,0,L,{dent:1});roofs(F,{loft:i%2,alt:i})}
  // wall with rectangular openings and one round one
  function wallO(F,a,z,y0,y1,O,d,c,h,r){const w=r+.02;wall(F,a,z,y0,y1,[...O,op(c,2*w,h-w,h+w)],d);const n=12;for(let q=0;q<4;q++){const P=[[c+(q%3?-1:1)*w,h+(q<2?1:-1)*w]];for(let i=0;i<=3;i++){const t=q*PI/2+i*PI/6;P.push([c+cos(t)*r,h+sin(t)*r])}const id=P.map(p=>B.fv(F,...p,d,0,0,1,...p,1));for(let i=1;i<4;i++)B.tri(id[0],id[i],id[i+1])}}
  function roundel(F,c,h,r,d){const n=low?8:12;if(!low)arc(F,c,h,[[r,d],[r,d-.2]].reverse(),n,0,2*PI);const M0=B.M,f=B.flag,dd=low?d+.03:d-.18;B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.round(r*24);B.emis=Math.round(r*24);B.p2=seed();B.flag=1;B.c=FRM;const V=p=>B.fv(F,...p,dd,0,0,1,(p[0]-c+r)/2/r,(p[1]-h+r)/2/r,.72),q=V([c,h]),I=[...Array(n)].map((_,i)=>V([c+cos(i/n*2*PI)*r,h+sin(i/n*2*PI)*r]));for(let i=0;i<n;i++)B.tri(q,I[i],I[(i+1)%n]);B.M=M0;B.emis=0;B.flag=f;if(low){sm();wreath(F,c,h,1.06,d)}}
  // bronze shop front filling an arch: glazed head, name board, glass and door
  function arcShop(F,c,r,sp,g,n,i){const d=-.72,C=[[66,50,38],[44,46,40],[50,34,32],[52,44,36]][(i||0)%4];pl(C);if(!low)arc(F,c,sp,[[r-.16,d+.02],[r-.16,d+.12],[r+.01,d+.12]],12);pane(F,op(c,2*r-.1,sp+.02,sp+r-.06,r-.06),d,3,C);pl(C);B.box(F,c-r,c+r,24.55,sp+.06,d-.1,d+.16,'ftb');if(!low)for(const e of[-1,1])B.box(F,c+e*1.5-.6,c+e*1.5+.6,24.68,25.08,d+.16,d+.19,'flrtb');if(n)sgn(F,c,24.88,.36,d+.17,n,n.startsWith('CAFF')?'script':'serif',[214,176,90],1.9);shopfront(F,c-r,c+r,g,24.55,d,{c:C,w:1.5,door:(i||0)%3})}
  // ---------------------------------------------------------------- the pavilions that stop the colonnade
  function pav(F,o,i){const L=F.L,c=L/2,g=F.g,r=2.25,sp=25.2,w=1.75;archBase(F,c,r,sp,{dep:.75,J:5,W:2,x:.16,alt:.05,rough:1});arcShop(F,c,r,sp,g,o.n,2);ends(F,F.p0+1.3);
    const A=op(c,2.0,33.0,35.35,.3,{seg:1}),H=op(c,2.3,36.6,37.85,1.1),T=[op(c,1.15,ST+.1,31.9),op(c-1.1,.5,ST+.1,31.9),op(c+1.1,.5,ST+.1,31.9)];
    bake(true,()=>{st();wall(F,0,L,SB,BAND+.05,low?[H]:[A,H,...T])});[A,...T].forEach(p=>light(F,p,0,-.3));jamb(F,H,-.5,0);pl([40,40,42]);back(F,H,-.5);K.iron(F,c-1.1,c+1.1,36.6,1.05,-.2);
    st();for(const[s,t,M]of[[0,c-1.55,{m0:1,m1:1}],[c+1.55,L,{m0:1,m1:1}]]){courses(F,s,t,ST+.05,32.3,{...flat,q:.78,x:.07,...M});courses(F,s,t,32.7,36.33,{...flat,...M});courses(F,s,t,36.6,38.7,{...flat,...M})}
    fine(F,c,()=>{st();courses(F,c-1.55,c-1.02,33.0,35.2,{...flat,m0:1,m1:1});courses(F,c+1.02,c+1.55,33.0,35.2,{...flat,m0:1,m1:1});
      for(const[t,k]of[[0,1.5],[.62,1.05],[-.62,1.05],[1.16,.8],[-1.16,.8]]){const v=[sin(t),cos(t)],q=(R,m)=>[c+v[0]*R+v[1]*m,36.75+v[1]*R-v[0]*m];stone(F,[q(1.13,-.15),q(1.13,.15),q(1.13+k*.72,.22),q(1.13+k*.72,-.22)],0,.17,.03)}
      for(const t of[-.34,-.12,.12,.34]){const q=(R,m)=>[c+sin(t)*R+m,33.0-.2+R*cos(t)-.9];stone(F,[[c+t*2.4-.13,35.33-Math.abs(t)*.35],[c+t*2.4+.13,35.33-Math.abs(t)*.35],[c+t*2.9+.17,36.2],[c+t*2.9-.17,36.2]],0,.1,.02)}
      B.mould(F,0,c-1.2,[[0,36.3],[.1,36.34],[.12,36.54],[0,36.6]],{m0:1,m1:1});B.mould(F,c+1.2,L,[[0,36.3],[.1,36.34],[.12,36.54],[0,36.6]],{m0:1,m1:1});for(const P of[[[0,32.3],[.1,32.36],[.14,32.56],[.2,32.66],[0,32.75]],[[0,38.7],[.08,38.76],[.08,38.92],[.14,39.02],[0,39.1]]])B.mould(F,0,L,P,{m0:1,m1:1});
      sm();for(const s of[-1.42,-.72,.72,1.42]){B.box(F,c+s-.12,c+s+.12,ST+.1,31.75,0,.12,'flr');B.box(F,c+s-.16,c+s+.16,31.7,31.88,0,.17,'flrtb')}B.box(F,c-1.62,c+1.62,31.9,32.3,0,.12,'flrb');
      B.box(F,c-1.9,c+1.9,32.5,32.72,0,.62,'flrtb');for(const e of[-1.5,1.5])B.box(F,c+e-.14,c+e+.14,32.1,32.5,0,.42,'flrb');
      st();for(const e of[-1.55,-.8,.8,1.55])B.box(F,c+e-.16,c+e+.16,28.55,ST-.02,.1,.66,'flrb');
      // carved cartouche and the scrolls at the corners of the frieze
      sm(.96);lp(F,c,39.7,.42,.26,.3,.02);for(const e of[-1,1]){lp(F,c+e*.5,39.7,.22,.28,.24,.02,e*.4);lp(F,c+e*(L/2-.3),39.7,.2,.24,.2,.02)}});
    railing(F,c-1.85,c+1.85,32.72,.57,.92,{c:[120,118,112]});bow(F,c,1.9,ST+.12,.5,1.05,{h:1,iron:[150,146,136]});keyst(F,c,27.35,ST-.1,.56,.14,.66);string(F,0,c-1.9,{m0:1,m1:E});string(F,c+1.9,L,{m0:E,m1:1});
    cornice(F,0,L,{dent:1,m0:1,m1:1});for(const[s,e]of[[0,-1],[L,1]]){const G=side(F,s,-.6,0,e);cornice(G,0,G.L,{m0:e>0?1:E,m1:e>0?E:1})}roofs(F,{loft:0,alt:i})}
  // the channelled pier that ends the colonnade
  function pierB(F){const L=F.L,g=F.g;at(F,L/2);bake(true,()=>{ru();B.panel(F,0,L,g-.5,BAND+.05)});st();courses(F,0,L,g+.1,SB,{m0:F.k0,m1:F.k1});courses(F,0,L,ST+.05,38.7,{...flat,m0:F.k0,m1:F.k1});string(F,0,L);cornice(F,0,L);mansard(F)}
  // ---------------------------------------------------------------- the narrow channelled bay with the hooded window, turning the corners
  function hood(F,o,i){const L=F.L,c=L/2,g=F.g,w=1.05,D=op(c,2*w,g-.3,24.35),M=op(c,2.1,25.6,27.7),W=tall(F,c,0);at(F,c);
    bake(true,()=>{ru();wall(F,0,L,g-.5,SB+.02,[D,M]);st();wall(F,0,L,SB,BAND+.05,W);sm(.9);jamb(F,D,-.8,0,{sill:0})});light(F,M,0,-.3,1,FRM,{keep:1});shopfront(F,c-w,c+w,g,24.3,-.75,{w:3,door:9});
    st();for(const[s,t,M]of[[0,c-w-.02,{m0:F.k0,r:.35}],[c+w+.02,L,{m1:F.k1,l:.35}]]){courses(F,s,t,g+.55,24.3,M);courses(F,s,t,25.28,SB-.02,M)}
    for(const[s,t,m0,m1]of[[0,Math.max(.4,c-1.9),F.k0,E],[Math.min(L-.4,c+1.9),L,E,F.k1]])courses(F,s,t,ST+.05,38.7,{...flat,m0,m1});
    if(!low)fine(F,c,()=>{st();B.mould(F,0,L,[[0,24.35],[.06,24.4],[.06,24.98],[.2,25.1],[.24,25.22],[0,25.28]],{m0:F.k0,m1:F.k1});B.mould(F,0,L,[[0,g-.5],[.2,g-.5],[.2,g+.42],[.12,g+.55],[0,g+.55]],{m0:F.k0,m1:F.k1});for(const[t,x]of[[0,.34],[-.5,.2],[.5,.2]])stone(F,[[c+t-.17,27.68],[c+t+.17,27.68],[c+t*1.25+.24,SB],[c+t*1.25-.24,SB]],0,x,.03)});if(low)B.box(F,0,L,24.35,25.2,0,.14,'ft');
    if(o.n)sgn(F,c,24.7,.34,.07,o.n,'sans',[74,70,64],2);railing(F,c-1,c+1,25.6,.16,.8);string(F,0,L);bow(F,c,1.75,ST+.14,.3,1.05);keyst(F,c,27.9,ST,.56,.1,.7);
    cornice(F,0,L,{dent:1});mansard(F);if(o.low){attic(F,c,L/2,{k0:F.k0,k1:E,bk:-5})}else attic(F,c,L/2,{k0:F.k0,k1:F.k1,bk:-4.2,open:0})}
  // the return above Glasshouse Street: a shop bay of two window tiers under the attic
  function ret(F,o,i){shop(F,o,1,[1,1]);mansard(F);attic(F,F.L/2,F.L/2,{k0:F.k0,k1:undefined,bk:-4.2})}
  // ---------------------------------------------------------------- the plain length beside the County Fire Office
  function plain(F){const L=F.L,g=F.g,C=[2.9,L-3.1],X=C.flatMap(c=>ROWS.map(r=>op(c,1.25,r[0],r[1]))),D=C.map(c=>op(c,1.1,g+.55,27.1)),A=C.map(c=>op(c,1.1,41.7,42.6,.3,{seg:1}));at(F,L/2);
    bake(true,()=>{ru();wall(F,0,L,g-.5,SB+.02,low?[]:D);st();wall(F,0,L,SB,BAND+.05,low?[]:X)});[...X,...D].forEach(p=>light(F,p,0,-.22,p.y1<28?3:1,p.y1<28?[52,46,40]:FRM));
    st();let s=0;for(const c of[...C,99]){const z=Math.min(L,c-.85);courses(F,s,z,g+.5,SB,{...flat,q:.56,x:.06,m0:s?E:F.k0,m1:z===L?F.k1:E});s=c+.85}
    fine(F,L/2,()=>{for(const c of C){sm();ROWS.forEach(([y,,b])=>{B.box(F,c-.95,c+.95,y-.13,y,0,b?.24:.17,'flrtb');if(b)for(const e of[-1,1])B.box(F,c+e*.8-.12,c+e*.8+.12,y-.33,y-.13,0,.17,'flrb')});for(const e of[-1,1])B.box(F,c+e*.7-.14,c+e*.7+.14,g+.5,27.25,0,.07,'flr');B.box(F,c-.84,c+.84,27.1,27.4,0,.09,'flrtb')}});
    string(F,0,L);cornice(F,0,L);bake(true,()=>{st();wall(F,0,L,TOP,44.2,low?[]:A,-.15);B.mould(F,0,L,[[-.15,43.6],[.05,43.7],[.08,43.9],[-.15,43.96],[-.15,44.4],[-.05,44.44],[-.05,44.6],[-.8,44.66]],{m0:F.k0,m1:F.k1});K.set(MAT.LEAD,LEADC);B.mould(F,0,L,[[-.75,44.6],[-6,44.7],[-6,TOP-.5]],{m0:F.k0,m1:F.k1})});A.forEach(p=>light(F,p,-.15,-.4));if(!low)fine(F,L/2,()=>{sm();for(const c of C)slab(F,[[c-.16,42.55],[c+.16,42.55],[c+.24,43.4],[c-.24,43.4]],-.15,.1)})}
  // ---------------------------------------------------------------- the mouth of the Quadrant Arcade, two bays wide under one black beam
  function arcade(F,o,i){const L=F.L,g=F.g,a=.62,z=L-.62,y1=27.95,c=L/2,C=[1,3,5,7].map(k=>L*k/8),X=C.flatMap(c=>ROWS.map(r=>op(c,1.37,r[0],r[1])));at(F,c);
    bake(true,()=>{st();if(low)wall(F,0,L,y1,BAND+.02);else{let s=0;for(const c of C){B.panel(F,s,c-.97,y1,BAND);wall(F,c-.97,c+.97,ST-.02,BAND+.05,X.filter(p=>Math.abs((p.a+p.z)/2-c)<.1),.055);B.panel(F,c-.97,c+.97,y1,ST);s=c+.97}B.panel(F,s,L,y1,BAND)}B.panel(F,0,a,g-.5,y1);B.panel(F,z,L,g-.5,y1)});X.forEach(p=>light(F,p,.055,-.2));
    fine(F,c,()=>{for(const c of C){st();for(const e of[-1,1])B.q(F,[c+e*.97,ST-.02,0],[c+e*.97,ST-.02,.055],[c+e*.97,BAND,.055],[c+e*.97,BAND,0],[e,0,0],'s',[.6,.9,.9,.6]);sm();ROWS.forEach(([y,,b])=>{B.box(F,c-1,c+1,y-.13,y,0,b?.24:.17,'flrtb');if(b)for(const e of[-1,1])B.box(F,c+e*.84-.13,c+e*.84+.13,y-.34,y-.13,.05,.19,'flrb')})}});
    for(const[s,t,M]of[[0,a,{m0:F.k0,r:.3}],[z,L,{m1:F.k1,l:.3}]]){st();courses(F,s,t,g+.1,28.3,M)}
    const dk=[34,34,36],D=-9;pl(dk);B.box(F,a,z,27.3,y1+.05,-.3,.12,'ftb');for(const[s,e]of[[a,1],[z,-1]])B.box(F,e>0?s:s-.2,e>0?s+.2:s,g,27.3,-.35,.05,'flr');
    // two drums of curved glass, a white band round their heads
    for(const e of[-1,1]){const cx=e<0?a+.2+1.2:z-.2-1.2,R=2.3,q0=F.at(cx,-.25-R),A0=Math.atan2(F.ny,F.nx),n=low?4:7,t0=A0+e*-.42*0,ang=k=>A0+(e<0?1:-1)*(PI*.5*k/n);const pt=k=>{const t=ang(k);return[q0[0]+cos(t)*R,q0[1]+sin(t)*R]};
      const seq=[...Array(n+1)].map((_,k)=>pt(k)),flatE=F.at(e<0?a+.2:z-.2,-.25).slice(0,2),inn=[seq[n][0]-F.nx*6.4,seq[n][1]-F.ny*6.4];let Q=[flatE,...seq,inn];if(e>0)Q.reverse();
      for(let k=0;k<Q.length-1;k++){const G=nul(Q[k],Q[k+1]);if(G.L<.05)continue;at(G,G.L/2);pl([40,38,36]);B.panel(G,0,G.L,g-.3,g+.45);pane(G,op(G.L/2,G.L,g+.45,24.5),0,2,[74,66,54],{seed:k+e*9&255});K.set(MAT.STUCCO,[222,216,202]);B.mould(G,0,G.L,low?[[.1,24.5],[.1,27.3]]:[[.02,24.5],[.1,24.56],[.1,25.2],[.05,25.24],[.05,26.9],[.14,27.0],[.14,27.3]],{m0:E,m1:E});if(!low){pl([120,110,80]);B.box(G,0,G.L,25.24,25.3,.05,.12,'ft')}}
      const G=e<0?nul(seq[0],seq[n]):nul(seq[n],seq[0]),t=e<0?'MALIN+GOETZ':'CREED';{const m=nul(...(e<0?[pt(1),pt(4*n/7)]:[pt(4*n/7),pt(1)]));sgn(m,m.L/2,26.3,.42,.42,t,e<0?'sans':'serif',[62,58,50],m.L*.9)}}
    // the walk between them
    const w0=a+.2+1.2+2.3,w1=z-.2-1.2-2.3;pl([26,24,22]);B.q(F,[a,27.35,0],[z,27.35,0],[z,27.35,D],[a,27.35,D],[0,-1,0],'t',[.6,.6,.3,.3]);K.set(MAT.STUCCO,[196,188,170]);B.panel(F,w0,w1,25.2,27.35,D);pane(F,op((w0+w1)/2,w1-w0,g,25.2),D,2,[60,44,30]);K.set(MAT.YORK,[176,172,162]);B.q(F,[a,g+.04,.1],[z,g+.04,.1],[z,g+.04,D],[a,g+.04,D],[0,1,0],'t',[1,1,.5,.5]);
    if(!low){pl([40,38,36]);for(let u=0;u<8;u++)for(let v=u%2;v<12;v+=2)B.q(F,[w0+(w1-w0)*u/8,g+.05,-v*.7],[w0+(w1-w0)*(u+1)/8,g+.05,-v*.7],[w0+(w1-w0)*(u+1)/8,g+.05,-v*.7-.7],[w0+(w1-w0)*u/8,g+.05,-v*.7-.7],[0,1,0],'t',[1,1,1,1].map(k=>k*(1-v*.05)))}
    ctx.glow.push([...F.at(c,-2).slice(0,2),26.2,1]);string(F,0,L);cornice(F,0,L);roofs(F,{at:[.125,.375,.625,.875],alt:i})}
  // the strip of wall at a corner, under the same attic as the bay beside it
  function edge(F){const L=F.L,g=F.g;at(F,L/2);bake(true,()=>{ru();B.panel(F,0,L,g-.5,BAND+.05)});st();courses(F,0,L,g+.55,SB,{m0:F.k0,m1:E});courses(F,0,L,ST+.05,38.7,{...flat,m0:F.k0,m1:E});string(F,0,L);cornice(F,0,L,{dent:1});
    bake(true,()=>{st();B.mould(F,0,L,[[-.05,TOP-.1],[-.05,44.53],[.05,44.65],[.08,44.77],[.35,44.83],[.37,45.03],[-.03,45.09],[-.05,46.02],[.05,46.1],[.08,46.3],[-.55,46.4],[-4.2,46.42]],{m0:F.k0,m1:E})})}
  // ---------------------------------------------------------------- chimney stack: coursed shaft on a spreading foot, heavy cap, crown with stepped corners
  function stack(C,off,s){const d=off(s)-5,a=C.at(s-1.25,d),b=C.at(s+1.25,d),F=nul(a,b),R=(w,e)=>[[1.25-w,-e],[1.25+w,-e],[1.25+w,e],[1.25-w,e]];at(F,1.25);const c=col(PORT,.94);K.set(low?MAT.RUSTIC:MAT.ASHLAR,c);
    bake(true,()=>{skin(F,R(1.75,1.15),R(1.75,1.15),44,46.6,0);skin(F,R(1.75,1.15),R(1.45,.85),46.6,47.1,0);skin(F,R(1.45,.85),R(1.45,.85),47.1,48.1,0);skin(F,R(1.45,.85),R(1.25,.65),48.1,48.5,0);const n=low?1:9,q=3.95/n;for(let i=0;i<n;i++){const y=48.5+i*q,k=i%2?.05:0;if(low)skin(F,R(1.27,.67),R(1.27,.67),y,y+q,0);else{skin(F,R(1.22,.62),R(1.22,.62),y,y+.07,0);skin(F,R(1.25+k,.65+k),R(1.25+k,.65+k),y+.07,y+q,2)}}
      K.set(MAT.STUCCO,c);for(const[w,y0,w1,y1]of[[.05,52.45,.3,52.65],[.34,52.65,.36,52.9],[.36,52.9,.02,53.12],[-.04,53.12,-.04,54.1]])skin(F,R(1.25+w,.65+w),R(1.25+w1,.65+w1),y0,y1,2);
      for(const x of[-1,1])for(const e of[-1,1]){const P=[[1.25+x*1.24,e*.64],[1.25+x*.62,e*.64],[1.25+x*.62,e*.1],[1.25+x*1.24,e*.1]];skin(F,P,P,53.15,54.3)}});
    if(!low){const q=C.at(s,d);pl([150,86,58]);for(const k of[-.75,-.25,.25,.75]){const p=F.at(1.25+k,0);B.sel(...q,'hi');B.lathe(p[0],p[1],[[.15,54.1],[.13,54.5],[.16,54.55],[.1,54.57]],6)}}st()}
  // ---------------------------------------------------------------- the backs: plain stone, windows from a list [centre, width, foot, head, kind]
  // kinds: 0 sash, 1 with a sill on brackets, 2 in a raised frame under a shelf, 3 tall black steel glazing, 4 dark door, 5 blind
  function rear(a,b,W,o={}){const F=face(a,b,o.g,o.k0||E,o.k1||E,45.2),L=F.L,g=F.g;F.p0=0;at(F,L/2);const X=W.map(([c,w,y0,y1,k=0,r=0])=>({...op(c,w,y0===0?g-.3:y0,y1,r),k}));
    // long walls are drawn in lengths, so that only what is near is drawn in full
    const n=Math.max(1,Math.round(L/16)),cut=[0];for(let i=1;i<n;i++){let s=L*i/n;for(let j=0;j<12&&X.some(p=>p.a<s+.15&&p.z>s-.15);j++)s+=(j%2?-1:1)*.35*(j+1);cut.push(s)}cut.push(L);
    for(let i=0;i<n;i++){const s=cut[i],z=cut[i+1],c=(s+z)/2,Y=X.filter(p=>p.a>=s-.01&&p.z<=z+.01);at(F,c);bake(true,()=>{st(o.k??.97);wall(F,s,z,g-.5,39.6,Y,0)});
      for(const p of Y){const t=p.k;if(t===4){jamb(F,p,-.5,0,{sill:0});pane(F,p,low?.012:-.5,5,DARK);continue}if(t===3){jamb(F,p,-.35,0);pane(F,p,low?.012:-.35,2,[28,29,31]);if(!low){pl([28,29,31]);for(const h of[.36,.68])B.box(F,p.a,p.z,p.y0+(p.y1-p.y0)*h-.08,p.y0+(p.y1-p.y0)*h+.08,-.35,-.22,'ftb')}continue}if(!low)st(.97);light(F,p,0,-.24,o.pt??(t===5?3:1),o.fr||FRM)}
      fine(F,c,()=>{sm(.97);for(const p of Y){const t=p.k;if(t===3||t===4)continue;const a=p.a-.14,z=p.z+.14,y=p.y0;B.box(F,a,z,y-.13,y,0,.14,'flrtb');if(t===1)for(const e of[a+.05,z-.25])B.box(F,e,e+.2,y-.3,y-.13,0,.11,'flrb');if(t===2){const h=p.y1;for(const e of[p.a-.28,p.z+.06])B.box(F,e,e+.22,y-.2,h+.5,0,.09,'flr');B.mould(F,p.a-.5,p.z+.5,[[0,h+.5],[.1,h+.54],[.16,h+.66],[.5,h+.72],[.52,h+.9],[0,h+.95]],{m0:1,m1:1})}}})}
    const m={m0:F.k0,m1:F.k1};at(F,L/2);st(.97);bake(true,()=>{if(o.str!==0)B.mould(F,0,L,low?[[0,28.3],[.14,28.5],[0,28.9]]:[[0,28.3],[.08,28.36],[.08,28.5],[.2,28.6],[.22,28.84],[0,28.9]],m);
      const P=o.cor===1?[[0,39.5],[.1,39.6],[.14,39.9],[.14,40.0],[.55,40.1],[.55,40.4],[.68,40.66],[.68,40.76],[-.5,40.86]]:[[0,39.3],[.12,39.4],[.12,39.7],[.3,39.95],[.3,40.2],[1.0,40.34],[1.0,40.64],[1.14,40.9],[1.14,41],[-.5,41.1]];mld(F,0,L,P,{...m,tol:.05});
      if(o.att!==0){const h=o.att||44.3;K.set(MAT.STUCCO,col(PORT,.95));mld(F,0,L,[[-.35,40.8],[-.35,h-.5],[-.2,h-.42],[-.12,h-.2],[-.12,h],[-.9,h+.05]],{...m,tol:.05});K.set(MAT.SLATE,SLAT);B.mould(F,0,L,[[-.9,h],[-.9,40.9]],m)}else{K.set(MAT.LEAD,LEADC);B.mould(F,0,L,[[-.5,40.8],[-1.6,43.6],[-1.7,43.7],[-5,43.9],[-5,40.9]],m)}});
    K.set(MAT.YORK,[142,137,129]);K.poly([F.at(0,-.4),F.at(0,.9),F.at(L,.9),F.at(L,-.4)].map(v=>v.slice(0,2)),(x,y)=>GH(x,y)+.015);K.post(F.at(0,.1).slice(0,2),F.at(L,.1).slice(0,2));st();return F}
  function behind(){const A=[-863.87,55.03],Bq=[-892.19,61.57],C=[-960.65,67.13],D=[-962.16,62.66],M=[-947.65,31.64],R3=[[29,31.4],[33,35.1],[36.1,38.3]];
    // behind the County Fire Office: nine windows a floor, three arches
    {const L=len(A,Bq),c=L/2,W=[];for(let i=0;i<9;i++)for(const[a,b]of R3)W.push([L*(i+.5)/9,1.35,a,b,a>30?1:0]);for(const k of[-1,0,1])W.push([c+k*5.1,3.7,0,26.8,5,1.85]);for(const e of[-1,1])W.push([c+e*(L/2-1.9),1.1,0,24.6,4],[c+e*(L/2-1.9),1.1,25.6,27.2],[c+e*8.7,1.1,25.2,27.2],[c+e*8.7,1.1,22.6,24.5]);
     const F=rear(A,Bq,W,{k1:turn(A,Bq,C),k0:E});sgn(F,c,39.02,.5,.02,'COUNTY FIRE OFFICE','serif',[70,64,56],11);fine(F,c,()=>{st();for(const k of[-1,0,1])voussoirs(F,c+k*5.1,1.85,24.95,28.25,c+k*5.1-2.5,c+k*5.1+2.5,{J:4,W:1,x:.08,b:.04});for(const k of[-1,0,1]){const q=c+k*5.1;pl(DARK);B.box(F,q-1.85,q+1.85,24.45,24.95,-.3,-.06,'ftb')}});sgn(F,c,24.7,.34,-.05,'THE GRAND','serif',GILT,2.6);for(const k of[-1,1])sgn(F,c+k*5.1,24.7,.26,-.05,k<0?'CAFÉ':'RESTAURANT','serif',GILT,2.6)}
    // the hotel's own back
    {const W=[],f=(c,w,k0=0)=>R3.forEach(([a,b],i)=>W.push([c,w,a,b,i?1:k0]));for(const[c,w]of[[2.25,1.6],[5.05,1.6],[7.55,1],[10,1.55],[12.7,1.55],[15,1],[17.4,1.55],[20.25,1.55]])f(c,w);
     for(const c of[3.1,6.1,9.1,16.2,19.2])W.push([c-.4+(c>12?-.3:.2),2.2,25.5,27.4,0],[c-.4+(c>12?-.3:.2),2.3,22.3,24.5,5]);W.push([12.3,2.2,0,24.6,4],[12.3,2.2,25.4,27.2,0,1.0]);
     const T=[[29.2,31.1],[32.7,34.6],[36.5,38.1]],g=(c,w,k)=>{W.push([c,w,...T[0]],[c,w,...T[1],k?2:0],[c,w,...T[2]])};for(const c of[24,26.25,28.5,39.1,41.8,44.4,47,49.8,52.5])g(c,1.25,[26.25,41.8,49.8].includes(c));for(const c of[32.6,34.7,57.4,59.3,65.6])g(c,1.15,c>65);
     for(const c of[26.25,28.5,39.1,41.8,44.4,47,49.8,52.5])W.push([c,1.15,25.4,27.1,0,c>38?.3:0],[c,1.25,22.7,24.2]);for(const c of[32.6,57.4,59.3,65.6])W.push([c,1.2,25.4,27.1],[c,1.2,22.6,24.2]);W.push([34.7,1.2,25.4,27.1],[34.7,1.4,0,24.2,4],[24,1.5,0,24.3,4]);
     const F=rear(Bq,C,W,{k0:turn(A,Bq,C),k1:turn(Bq,C,D)}),pil=(s)=>{st(.97);B.box(F,s-.5,s+.5,28.9,39.4,0,.16,low?'f':'flr')};at(F,33);for(const s of[30.4,36.4])pil(s);at(F,58);for(const s of[54.4,62.4])pil(s);
     for(const c of[33.65,58.35]){at(F,c);sm(.97);B.box(F,c-2.3,c+2.3,28.55,28.8,0,1.2,'flrtb');B.box(F,c-2.3,c+2.3,28.8,29.5,1.0,1.2,low?'f':'flrt');if(!low)for(const e of[-1,1]){B.box(F,c+e*2.2-.1,c+e*2.2+.1,28.8,29.5,0,1.0,'lrt');for(const k of[.5,1.7])B.box(F,c+e*k-.18,c+e*k+.18,27.9,28.55,0,.8,'flrb')}B.mould(F,c-2.2,c+2.2,[[0,35.1],[.14,35.2],[.18,35.4],[.55,35.5],[.58,35.75],[0,35.8]],{m0:1,m1:1});
      // shield and bird on the parapet
      B.box(F,c-2.4,c-1.1,44.2,44.75,-.9,-.08,'flrt');B.box(F,c+1.1,c+2.4,44.2,44.75,-.9,-.08,'flrt');if(!low)fine(F,c,()=>{sm(.9);lp(F,c,43.4,.55,.7,.35,-.35);lp(F,c-.75,43.1,.4,.5,.3,-.35,.5);lp(F,c+.75,43.1,.4,.5,.3,-.35,-.5);lp(F,c,44.3,.34,.5,.3,-.3);lp(F,c,45.0,.2,.5,.24,-.25);lp(F,c-.5,44.5,.5,.22,.2,-.3,.9);lp(F,c+.5,44.5,.5,.22,.2,-.3,-.9)})}
     fine(F,12,()=>{st();for(const s of[.9,10.9,13.7,21.6])courses(F,s-.35,s+.35,F.g+.3,28.2,{...flat,q:.55,m0:1,m1:1})});sgn(F,5.5,24.9,.3,.03,'FANATICS COLLECTIBLES','sans',[60,58,54],4.5)}
    // the corner of Air Street with the staff bar, and the side to the arch
    {const F=rear(C,D,[[2.3,1.4,29.2,31.1],[2.3,1.4,32.7,34.6,2],[2.3,1.4,36.5,38.1],[2.35,1.6,0,24.2,4]],{k0:turn(Bq,C,D),k1:turn(C,D,M)});sgn(F,2.35,24.5,.34,.03,'GREEN BAR','serif',GILT,2);st();B.box(F,1.1,3.6,25.6,27.4,0,.1,'flrtb');fine(F,2.3,()=>{sm(.96);for(const e of[-1,1]){swg(F,2.35+e*.75,27.3,.45,.3,.1,.09,5);husk(F,2.35+e*1.3,27.2,1.1,.1,.09,4)}});sgn(F,2.35,26.35,.32,.11,'CAFE ROYAL','serif',[92,84,72],2);
     disc(F,2.35,43,.55,-.33);wreath(F,2.35,43,.72,-.35,12,.9)}
    {const W=[],L=len(D,M);for(let i=0;i<10;i++){const c=2+i*(L-4)/9;W.push([c,1.3,29.2,31.1],[c,1.3,32.7,34.6,i%3===1?2:1],[c,1.3,36.5,38.1]);if(i%3!==1)W.push([c,1.3,25.3,27.2]);W.push(i%4===2?[c,1.5,0,24.2,4]:[c,1.4,22.9,24.5])}rear(D,M,W,{k0:turn(C,D,M)})}
    // the other side of Air Street, and its back
    const P=[[-956.02,30.56],[-973.57,67.83],[-1005.32,72.69],[-1017.19,73.37],[-1034.77,71.41],[-1060.55,65.4]],tk=i=>turn(P[i-1],P[i],P[i+1]),side3=(L,n,m,k)=>{const W=[];for(let i=0;i<n;i++){const c=m+i*(L-2*m)/(n-1);W.push([c,1.2,29.3,31.7,0],[c,1.2,33.3,35.3,k&&i%3===1?2:1],[c,1.15,37.1,38.5,1]);}return W};
    {const L=len(P[0],P[1]),W=side3(L,15,2,1),n=7;for(let i=0;i<n;i++)W.push([L*(i+.5)/n,L/n-1.3,i===4?0:g2(P[0],P[1])+.55,27.7,3]);const F=rear(P[0],P[1],W,{k1:tk(1),cor:1,att:0});fine(F,L/2,()=>{for(let i=0;i<15;i++){const c=2+i*(L-4)/14;K.iron(F,c-.75,c+.75,29.3,.8,.3);sm(.97);B.box(F,c-.8,c+.8,29.16,29.3,0,.34,'flrtb')}})}
    {const L=len(P[1],P[2]),W=side3(L,12,1.9,1),n=6;for(let i=0;i<n;i++)W.push([L*(i+.5)/n,L/n-1.3,g2(P[1],P[2])+.5,27.7,3]);rear(P[1],P[2],W,{k0:tk(1),k1:tk(2),cor:1,att:0})}
    for(const i of[2,3,4]){const L=len(P[i],P[i+1]),n=Math.round(L/2.35),W=side3(L,n,1.6,1),b=Math.max(1,Math.round(L/7));for(let k=0;k<b;k++){const c=L*(k+.5)/b,w=L/b-1.5;W.push([c,w,0,24.3,5]);for(const e of[-1,0,1])W.push([c+e*w/3,w/3-.25,25.6,27.9])}const F=rear(P[i],P[i+1],W,{k0:tk(i),k1:i<4?tk(i+1):E,att:0});for(let k=0;k<b;k++){const c=L*(k+.5)/b,w=L/b-1.5;railing(F,c-w/2,c+w/2,25.42,.3,.84);if(!low){sm();B.box(F,c-w/2,c+w/2,25.28,25.42,0,.34,'flrtb')}}if(i===4)sgn(F,L-3,24.9,.34,.03,'GLASSHOUSE STREET','serif',[60,58,54],2.6)}
    // flat roofs over the two blocks and the storeys set back on them
    const fr1=[],fr2=[];for(let s=129;s<=182;s+=5.3)fr1.push(CN.at(s,-1.4));for(let s=1;s<=111;s+=10)fr2.push(CN.at(s,-1.4));K.set(MAT.LEAD,[150,152,150]);
    B.sel(-915,45,'hero');K.poly([...fr1,[-877.8,39.3],[-864.5,54.5],Bq,C,D,M],40.95);B.sel(-1000,50,'hero');K.poly([...fr2,...P.slice(0)],40.95);
    for(const[Q,h]of[[[[-944,37],[-905,44.5],[-893.5,50],[-898,54.5],[-951,59],[-955,56.5]],50.6],[[[-1040,60],[-1028,51],[-1000,40.5],[-966,37],[-975,58],[-1012,62.5]],47.6]])Q.forEach((a,i)=>{const b=Q[(i+1)%Q.length],F=fr(a,b,40.9,h);at(F,F.L/2);K.set(MAT.LEAD,[128,132,134]);B.panel(F,0,F.L,40.9,h);const n=Math.max(1,Math.round(F.L/5));if(F.L>8)for(const y of[44.2,47.4])if(y+2<h)for(let k=0;k<n;k++)pane(F,op(F.L*(k+.5)/n,F.L/n-.8,y,y+1.9),.02,3,[70,72,74]);if(!i){K.set(MAT.LEAD,[150,152,150]);K.poly(Q,h)}})}
  const g2=(a,b)=>GH((a[0]+b[0])/2,(a[1]+b[1])/2);
  // ================================================================ the two sides of the street
  const KIND={shop,order,pav,col:colon,pier:pierB,hood,ret,plain,arcade,gate,air:0};
  function street(T,k0,k1,dep,att){const same=(a,b)=>a&&b&&!a.p&&!b.p;T.forEach((b,i)=>{const p=T[i-1],n=T[i+1],F=face(b.a,b.b,undefined,same(p,b)?turn(p.a,b.a,b.b):i?E:k0,same(b,n)?turn(b.a,b.b,n.b):n?E:k1);F.p0=b.p;
      const nb=b.t==='col'?[p?.t==='col',n?.t==='col']:[p?.t==='shop'||p?.t==='arcade',n?.t==='shop'||n?.t==='arcade'],o=b.o;
      // paving from the survey's edge to the foot of the wall
      if(b.t!=='air'&&!o.thru){K.set(MAT.YORK,[142,137,129]);at(F,F.L/2);const q=[F.at(0,-.95),F.at(0,1.35),F.at(F.L,1.35),F.at(F.L,-.95)].map(v=>v.slice(0,2));K.poly(q,(x,y)=>GH(x,y)+.02);K.post(F.at(0,.1).slice(0,2),F.at(F.L,.1).slice(0,2))}
      else if(o.thru||b.t==='air')for(const e of[0,1])K.post(F.at(e?F.L/2+3.7:0,.1).slice(0,2),F.at(e?F.L:F.L/2-3.7,.1).slice(0,2));
      if(o.thru){K.set(MAT.YORK,[138,133,125]);at(F,F.L/2);const c=F.L/2,D=9;K.poly([F.at(c-3.75,1.35),F.at(c-3.75,-D-.5),F.at(c+3.75,-D-.5),F.at(c+3.75,1.35)].map(v=>v.slice(0,2)),(x,y)=>GH(x,y)+.02)}
      if(b.t==='air'){archway(F,{far:dep,att},i)}else if(o.thru){gate(F,{pass:2,dep:9},i)}else if(b.t==='shop'){shop(F,o,i,nb);roofs(F,{alt:0,loft:b.loft})}else KIND[b.t](F,o,i,nb)})}
  const TS=lay(CS,LS,OS),TN=lay(CN,LN,ON),shut=(a,b,y1)=>{const F=nul(a,b);at(F,F.L/2);bake(true,()=>{ru();B.panel(F,0,F.L,20,y1)})};
  {const b=TN[TN.length-1],l=len(b.a,b.b),u=[(b.b[0]-b.a[0])/l,(b.b[1]-b.a[1])/l];shut([b.b[0]-u[0]*.06,b.b[1]-u[1]*.06],[b.b[0]+u[0]*1.2,b.b[1]+u[1]*1.2],TOP+.45)}
TS.forEach((b,i)=>b.loft=i>18&&i<32);
  street(TS,turn([-859.5,-4.1],[-870.05,15.2],SOUTH[1]),0,FARS,0);
  street(TN,0,E,FARN,1);
  // the corners at the upper end
  {const e=TS[TS.length-1].b,a=CS.at(CS.L,-.75),b=[-1098.75,58.05],c=[-1109.1,54.6],F=face(a,b,undefined,E,turn(a,b,c)),G=face(b,c,undefined,turn(a,b,c),E);F.p0=G.p0=0;hood(F,{n:'THEORY'},3);ret(G,{n:'THEORY'},4);
   const n0=CN.at(0,-1),n1=CN.at(.5,-1),u=len(n0,n1),n=[n0[0]-(n1[0]-n0[0])/u*1.3,n0[1]-(n1[1]-n0[1])/u*1.3],m=[-1060.55,65.4],H=face(m,n,undefined,E,turn(m,n,n0)),J=face(n,n0,undefined,turn(m,n,n0),E);J.p0=0;hood(H,{n:'MULBERRY'},5);edge(J);for(const q of[F,G,H,J]){K.set(MAT.YORK,[142,137,129]);at(q,q.L/2);K.poly([q.at(0,-.9),q.at(0,1.3),q.at(q.L,1.3),q.at(q.L,-.9)].map(v=>v.slice(0,2)),(x,y)=>GH(x,y)+.018);K.post(q.at(0,.1).slice(0,2),q.at(q.L,.1).slice(0,2))}}
  for(const s of[72.6,91.8,111,131])stack(CS,OS,s);
  behind();
  delete B.v;B.ao=was;
}
