// Liberty House, 208-222 Regent Street (E. T. and E. S. Hall, 1924-26): set out from three photographs solved together with the surveyed outline.
// Axes: u runs south along the Regent Street front, d stands out towards the street, heights are metres above the pavement G.
// The building is symmetrical about u=UC: pavilions at the ends, hollow corner bays at 45 degrees, and between the pavilions a concave screen of eight Ionic columns above a straight shop front.
import{MAT,Frame}from'./builder.js?v=89e9b3a4';
import{glass,sign}from'./facade.js?v=89e9b3a4';
import{lump}from'./orders.js?v=89e9b3a4';
export const NUM=[25618];
const G=23.6,A=[-1273.18,429.16],U=[.489895,-.871781],D=[-.871781,-.489895],M=(u,d)=>[A[0]+U[0]*u+D[0]*d,A[1]+U[1]*u+D[1]*d];
const UC=26.83,UN=-.79,US=54.45,D0=-.5,PW=9.72,SAG=3.85,HALF=17.45;
const STONE=[200,195,184],DARK=[24,31,30],IRON=[27,28,30],METAL=[58,60,60],LEADC=[120,124,128],BRONZE=Object.assign([20,24,23],{mt:.8});
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,LM=[1/2048,1/2048];
let ctx,B,low,seed=1;
const hash=k=>{const x=sin(k*91.7+4.3)*43758.5453;return x-Math.floor(x)},rn=()=>hash(seed++);
const mt=(m,c)=>{B.m=m;B.c=c;B.flag=0},stone=(k=1)=>mt(MAT.ASHLAR,STONE.map(v=>v*k)),bake=(b,f)=>{const o=B.bake;B.bake=b;f();B.bake=o};
const hi=f=>{if(low)return;const k=B.kind,m=B.M;B.kind='hi';B.M=B.mesh('hi');f();B.kind=k;B.M=m};
const big=f=>{if(!low)f()};
const lit=(F,h0,h1,res)=>{const R=B.rect(F.L,h1-h0,res||(F.L>12?.7:.5));R.y0=G+h0;R.pts=F.p;F.R=R;return F};
// a face: frame + x measured from its outer corner, whichever way the frame runs
const face=(p,q,mir=false,h0=-.3,h1=28,res)=>{const F=lit(new Frame(Array.isArray(p[0])?p:[p,q]),h0,h1,res);return{F,mir,L:F.L,X:x=>mir?F.L-x:x}};
const so=(K,a,z)=>{const p=K.X(a),q=K.X(z);return p<q?[p,q]:[q,p]};
const pn=(K,a,z,h0,h1,d=0,ao=null)=>{const[p,q]=so(K,a,z);B.panel(K.F,p,q,G+h0,G+h1,d,ao)};
const bx=(K,a,z,h0,h1,d0,d1,f='flrtb',ao=1)=>{const[p,q]=so(K,a,z);B.box(K.F,p,q,G+h0,G+h1,d0,d1,f,ao)};
// m: mitres at the near and far end as seen from the outer corner
const mo=(K,a,z,pr,ma=0,mz=0)=>{const[p,q]=so(K,a,z);B.mould(K.F,p,q,pr.map(([d,h])=>[d,G+h]),K.mir?{m0:mz,m1:ma}:{m0:ma,m1:mz})};
const gl=(K,a,z,h0,h1,d,type,col=METAL,o)=>{const[p,q]=so(K,a,z);glass(B,K.F,p,q,G+h0,G+h1,d,type,(seed+=17)&255,col,o)};
const sel=(u,d,k='hero')=>B.sel(...M(u,d),k);
// ashlar wall with rectangular openings [x0,x1,h0,h1,depth]; the reveals are drawn, the filling is left to the caller
function wall(K,a,z,h0,h1,ops=[],d=0){const X=[...new Set([a,z,...ops.flatMap(o=>[o[0],o[1]])])].sort((p,q)=>p-q);
  bake(true,()=>{for(let i=0;i<X.length-1;i++){const p=X[i],q=X[i+1];let y=h0;for(const o of ops.filter(o=>o[0]<p+.004&&o[1]>q-.004).sort((m,n)=>m[2]-n[2])){if(o[2]>y)pn(K,p,q,y,o[2],d);y=o[3]}if(h1>y)pn(K,p,q,y,h1,d)}});
  const F=K.F;for(const[p,q,g,h,dep]of ops){const[s,t]=so(K,p,q),y0=G+g,y1=G+h,e=d-dep;B.q(F,[s,y0,d],[s,y0,e],[s,y1,e],[s,y1,d],[1,0,0],'s',[.8,.5,.5,.8]);B.q(F,[t,y0,d],[t,y0,e],[t,y1,e],[t,y1,d],[-1,0,0],'s',[.8,.5,.5,.8]);B.q(F,[s,y0,d],[t,y0,d],[t,y0,e],[s,y0,e],[0,1,0],'t',[1,1,.6,.6]);B.q(F,[s,y1,d],[t,y1,d],[t,y1,e],[s,y1,e],[0,-1,0],'t',[.6,.6,.35,.35])}}
// metal window in small panes, with the thicker bars modelled for close views
function win(K,a,z,h0,h1,d){gl(K,a,z,h0,h1,d,1);const w=z-a;hi(()=>{mt(MAT.PLAIN,METAL);if(w>.9)for(const t of[.27,.73])bx(K,a+w*t-.025,a+w*t+.025,h0,h1,d,d+.05,'flr');bx(K,a,z,h0+(h1-h0)*.72-.025,h0+(h1-h0)*.72+.025,d,d+.05,'ftb');bx(K,a,a+.05,h0,h1,d,d+.05,'fr');bx(K,z-.05,z,h0,h1,d,d+.05,'fl')})}
const reeds=(K,a,z,h0,h1,d)=>{bake(true,()=>bx(K,a,z,h0,h1,d-.2,d,'flr'));hi(()=>{const n=3,w=(z-a-.12)/n;for(let i=0;i<n;i++)bx(K,a+.06+w*(i+.14),a+.06+w*(i+.86),h0+.12,h1-.1,d,d+.03,'flrt')})};
const vent=(K,a,z,h0,h1,d)=>hi(()=>{mt(MAT.PLAIN,[74,70,64]);const n=Math.round((z-a)/.1),m=3;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const x=a+(z-a)*(i+.5)/n,y=h0+(h1-h0)*(j+.5)/m;pn(K,x-.032,x+.032,y-.032,y+.032,d+.004)}stone()});
// raised ring and disc on a wall
function disc(K,x,h,r,d,pr,n=14){const s=K.X(x),F=K.F,rows=pr.map(([k,e],i)=>{const a=pr[Math.max(0,i-1)],b=pr[Math.min(pr.length-1,i+1)];let nr=b[1]-a[1],nd=-(b[0]-a[0])*r;const l=hyp(nr,nd)||1;nr/=l;nd/=l;const v=[];for(let j=0;j<=n;j++){const t=j*2*PI/n,c=cos(t),q=sin(t);v.push(B.fv(F,s+c*r*k,G+h+q*r*k,d+e,c*-nr*-1,q*-nr*-1,Math.abs(nd),c*r*k,q*r*k,.9))}return v});
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){B.tri(rows[i][j],rows[i][j+1],rows[i+1][j+1]);B.tri(rows[i][j],rows[i+1][j+1],rows[i+1][j])}}
// ------------------------------------------------------------- mouldings shared by every face
const STRING=[[0,8.42],[.10,8.50],[.20,8.57],[.24,8.60],[.24,8.68],[.10,8.78],[.06,8.84],[.06,9.0],[.14,9.03],[.14,9.07],[.02,9.11]];
const CORN=[[0,21.98],[.07,22.03],[.10,22.16],[.20,22.24],[.20,22.30],[.24,22.32],[.24,22.56],[.72,22.60],[.74,22.62],[.74,22.80],[.84,22.86],[.95,23.02],[.95,23.09],[-.1,23.17]];
const ARCH=[[0,20.45],[.05,20.47],[.05,20.62],[.09,20.64],[.09,20.79],[.13,20.83],[.17,20.90],[.17,20.95],[.02,20.99]];
function entab(K,a,z,d,ma,mz,scroll){const S=(pr)=>pr.map(([x,h])=>[x+d,h]);stone();bake(true,()=>{pn(K,a,z,20.4,22.1,d);mo(K,a,z,S(CORN),ma,mz);mo(K,a,z,S(ARCH),ma,mz)});
  const P0=a-ma*(d+.5),P1=z+mz*(d+.5),n=Math.max(1,Math.round((P1-P0)/(scroll?.46:.58))),st=(P1-P0)/n,w=scroll?.11:.15;if(!low||!scroll)for(let i=0;i<n;i++){const x=P0+(i+.5)*st;bx(K,x-w,x+w,22.34,22.57,d+.2,d+.68,low?'fb':'flrb',.85)}
  if(scroll)big(()=>{const m=Math.round((z-a)/.92),p=(z-a)/m;stone(.93);for(let i=0;i<m;i++)rinceau(K,a+p*(i+.5),21.48,p*.5,i%2?1:-1,d)})}
// one turn of the running acanthus scroll in the curved frieze
function rinceau(K,x,h,r,g,d){const F=K.F,s=K.X(x),N=18;let pv=null;for(let i=0;i<=N;i++){const t=i/N,an=(-.5+t*3.1)*PI*g,q=r*(.94-.72*t),w=.055*(1-.45*t),c=cos(an),n=sin(an);const v=[-1,0,1].map(e=>B.fv(F,s+c*(q+e*w),G+h+n*(q+e*w)*.92,d+(e?.005:.075),c*e*.8,n*e*.8,e?.35:1,t,e,e?.5:1));if(pv)for(let k=0;k<2;k++){B.tri(pv[k],pv[k+1],v[k+1]);B.tri(pv[k],v[k+1],v[k])}pv=v}
  for(let j=0;j<5;j++){const an=j*2*PI/5+x;lump(B,F,s+cos(an)*r*.16,G+h+sin(an)*r*.16,r*.13,r*.1,.07,d,an)}for(const[a,b]of[[.72,.8],[2.3,.86],[4.0,.84],[5.3,.86]])lump(B,F,s+cos(a)*r*b,G+h+sin(a)*r*b*.95,r*.24,r*.12,.06,d,a+1.1)}
// ------------------------------------------------------------- pavilions
function rust(K,a,z,d=0){stone(.5);bake(true,()=>bx(K,a,z,-.3,7.5,d-.9,d-.05,'flr'));stone();if(low){bx(K,a,z,-.3,7.5,d-.5,d,'flr');return}bx(K,a-.0,z,-.3,.62,d-.9,d+.06,'flrt');for(let i=0;i<12;i++){const y=.66+i*.57;bx(K,a,z,y,Math.min(7.46,y+.525),d-.9,d,'flrtb')}}
function cap(K,a,z,ma,mz,d=0){stone();bake(true,()=>mo(K,a,z,[[d-.02,7.42],[d+.05,7.46],[d+.05,7.56],[d+.11,7.66],[d+.17,7.76],[d+.17,7.87],[d,7.89]],ma,mz))}
function rail(K,a,z,h,d){big(()=>{mt(MAT.PLAIN,IRON);bx(K,a,z,h+.98,h+1.03,d-.03,d+.03,'ftb');bx(K,a,z,h+.78,h+.8,d-.012,d+.012,'ftb');bx(K,a,z,h+.1,h+.13,d-.02,d+.02,'ftb');const n=Math.round((z-a)/.15);for(let i=0;i<=n;i++){const x=a+(z-a)*i/n;bx(K,x-.009,x+.009,h,h+1,d-.009,d+.009,'flr')}
  for(let i=0;i<n;i+=3){const x=a+(z-a)*(i+1.5)/n,w=(z-a)/n*1.4;for(const g of[1,-1]){const[p,q]=[K.X(x-w*g),K.X(x+w*g)];B.q(K.F,[p,G+h+.14,d+.012],[q,G+h+.76,d+.012],[q,G+h+.79,d+.012],[p,G+h+.17,d+.012],[0,0,1])}}for(const x of[a,z]){bx(K,x-.05,x+.05,h,h+1.2,d-.05,d+.05,'flrt');const q=K.F.at(K.X(x),d);B.lathe(q[0],q[1],[[.03,G+h+1.2],[.08,G+h+1.28],[.05,G+h+1.38],[0,G+h+1.52]],6)}})}
// dark marble shop front under a first-floor window: [a,z] opening, lights = dividing posts
function shop(K,a,z,d,posts,door=null){mt(MAT.GRANITE,DARK);bake(true,()=>{bx(K,a,z,4.12,4.55,d-.3,d+.12,'flrtb');mo(K,a,z,[[d+.12,4.3],[d+.2,4.4],[d+.3,4.5],[d+.3,4.62],[d-.4,4.66]])});bx(K,a,z,-.2,.5,d-.3,d,'ft');
  const P=[a,...posts,z];for(const p of P)bx(K,Math.max(a,p-.2),Math.min(z,p+.2),0,4.12,d-.3,d+.06,'flr');bx(K,a,z,2.95,3.12,d-.3,d+.03,'ftb');
  for(let i=0;i<P.length-1;i++){const p=P[i]+.2,q=P[i+1]-.2;gl(K,p,q,3.12,4.12,d-.16,1,DARK);if(door===i){mt(MAT.GRANITE,DARK);gl(K,p,q,.02,2.95,d-.9,5,DARK)}else gl(K,p,q,.5,2.95,d-.1,2,DARK)}}
function pavilion(K,o){const d=-.06,sl=o.slope||1;
  // shop storey
  rust(K,0,2.55);rust(K,7.05,10.17);stone();bake(true,()=>{pn(K,2.55,7.05,7.35,8.45,-.04);bx(K,2.55,7.05,7.34,7.36,-.8,-.04,'b');pn(K,0,2.55,7.4,8.45);pn(K,7.05,10.17,7.4,8.45)});cap(K,0,2.55,.41,0);cap(K,7.05,10.17,0,0);
  for(const x of[.55,2.0,7.6,9.62])if(!low)disc(K,x,7.18,.15,0,[[1,0],[1,.05],[.72,.06],[.66,.02],[.3,.03],[0,.05]],10);
  stone();bx(K,2.55,2.7,4.6,7.35,-.9,-.3,'fr');bx(K,6.9,7.05,4.6,7.35,-.9,-.3,'fl');win(K,2.7,6.9,4.66,7.35,-.55);shop(K,2.55,7.05,-.32,[]);rail(K,2.62,6.98,4.66,-.12);
  // string, plinth
  stone();bake(true,()=>{mo(K,0,10.17,STRING,.41,o.end?0:0);pn(K,0,PW,9.05,10.07,.02);mo(K,0,PW,[[.02,10.0],[.02,10.07],[d,10.1]],.41,0)});
  // the order: two broad piers with sunk panels and a garland, window group between
  const ops=[[.5,1.6,10.99,18.82,.05],[7.9,9.05,10.99,18.82,.05],[2.15,7.2,10.07,19.95,.17]];stone();wall(K,0,PW,10.05,20.5,ops,d);
  pn(K,.5,1.6,10.99,18.82,d-.05);pn(K,7.9,9.05,10.99,18.82,d-.05);const e=d-.17;
  const C=[3.67,5.07],rows=[[10.07,12.63],[13.87,16.47],[17.92,19.45]],sides=[[2.2,2.68],[6.08,6.62]];
  const g=[];for(const[y0,y1]of rows){g.push([C[0],C[1],y0,y1,.2]);for(const s of sides)g.push([s[0],s[1],y0,y1,.2])}wall(K,2.15,7.2,10.05,20.0,g,e);for(const q of g)win(K,q[0],q[1],q[2],q[3],e-.16);
  stone();for(const[p,q]of[[2.84,3.52],[5.22,5.94]]){reeds(K,p,q,10.07,16.95,e+.08);stone();reeds(K,p,q,17.92,19.5,e+.06)}stone(1.02);reeds(K,6.74,7.2,10.07,19.6,e+.12);
  stone();for(const[h0,h1]of[[12.95,13.5]]){hi(()=>{bx(K,3.8,4.94,h0,h1,e,e+.05,'flrtb')});vent(K,3.95,4.79,h0+.1,h1-.12,e+.05);hi(()=>{for(const s of sides)bx(K,s[0]+.03,s[1]-.03,h0,h1,e,e+.03,'flrtb')})}
  for(const y of[13.72])bake(true,()=>{for(const q of[C,...sides])bx(K,q[0]-.05,q[1]+.05,y,y+.14,e,e+.1,'flrtb')});
  bake(true,()=>mo(K,2.15,6.74,[[e,16.95],[e+.05,16.97],[e+.05,17.1],[e+.13,17.16],[e+.13,17.3],[e+.2,17.36],[e+.28,17.56],[e+.28,17.65],[e+.05,17.7],[e,17.92]]));hi(()=>{for(let i=0;i<34;i++){const x=2.24+i*.133;bx(K,x,x+.07,17.18,17.29,e+.13,e+.19,'flrb')}});
  // capitals: a moulded cap, with a garland slung below it
  for(const[p,q]of[[0,2.15],[7.2,PW]]){stone();bake(true,()=>mo(K,p,q,[[d,19.9],[d+.04,19.95],[d+.04,20.05],[d+.08,20.12],[d+.16,20.34],[d+.16,20.45],[d,20.47]],p?0:.41,0));const m=(p+q)/2,w=(q-p)*.3;big(()=>{stone(.95);for(let i=0;i<9;i++){const t=i/4-1;lump(B,K.F,K.X(m+t*w),G+19.72-.5*(1-t*t),.13,.1*(1.5-Math.abs(t)*.6),.13,d,t*.9)}for(const s of[-1,1])for(let j=0;j<4;j++)lump(B,K.F,K.X(m+s*w*1.12),G+19.62-j*.2,.09-.012*j,.12,.1,d)})}
  entab(K,0,PW,d,.41,o.side?0:1);attic(K,d);if(o.side){stone();bake(true,()=>{bx(K,PW-.5,PW,9.05,23.1,-1.3,d,'r');bx(K,PW-.5,PW-.1,23.1,27.95,-1.3,d-.28,'rt');bx(K,PW-.1,10.2,8.45,26.45,-1.3,-.36,'frt')})}}
// attic block: parapet with a Greek key, stepped up to a low arched centre
function attic(K,d){const e=d-.28,pts=[[.3,27.95],[2.5,27.95],[2.5,28.22],[3.3,28.5],[5.05,28.78],[6.8,28.5],[7.6,28.22],[7.6,27.95],[9.62,27.95]],F=K.F,wi=[3.95,6.05,24.3,26.1];stone();wall(K,.28,PW-.1,23.1,27.3,[[...wi,.3]],e);win(K,...wi,e-.26);
  stone();bake(true,()=>{mo(K,wi[0]-.2,wi[1]+.2,[[e,24.05],[e+.12,24.07],[e+.12,24.23],[e,24.3]]);mo(K,.28,PW-.1,[[e,27.26],[e+.1,27.3],[e+.1,27.36],[e+.03,27.4]],.41,1)});
  hi(()=>{stone(1.03);for(const[a,z,h0,h1]of[[wi[0]-.26,wi[0]-.06,24.3,26.1],[wi[1]+.06,wi[1]+.26,24.3,26.1],[wi[0]-.26,wi[1]+.26,26.14,26.36]])bx(K,a,z,h0,h1,e,e+.06,'flrtb')});
  // parapet faces and top
  for(let i=0;i<pts.length-1;i++){const[p,y0]=pts[i],[q,y1]=pts[i+1];if(q-p<.01){bake(true,()=>{const s=K.X(p),n=(y1>y0?-1:1)*(K.mir?-1:1);B.q(F,[s,G+Math.min(y0,y1),e-.9],[s,G+Math.min(y0,y1),e+.03],[s,G+Math.max(y0,y1),e+.03],[s,G+Math.max(y0,y1),e-.9],[n,0,0],'s')});continue}
    const a=K.X(p),b=K.X(q),x=p>=2.5&&q<=7.6?.07:.03;stone();bake(true,()=>{B.q(F,[a,G+27.38,e+x],[b,G+27.38,e+x],[b,G+y1,e+x],[a,G+y0,e+x],[0,0,1]);const l=hyp(q-p,y1-y0);B.q(F,[a,G+y0,e+x],[b,G+y1,e+x],[b,G+y1,e-.9],[a,G+y0,e-.9],[-(y1-y0)/l*(K.mir?-1:1),(q-p)/l,0],'t');B.q(F,[a,G+27,e-.9],[b,G+27,e-.9],[b,G+y1,e-.9],[a,G+y0,e-.9],[0,0,-1])})}
  // the key pattern
  hi(()=>{stone(.8);for(let i=0;i<20;i++){const x=.5+i*.46;if(x>PW-.6)break;const k=e+(x>2.45&&x<7.55?.07:.03),h=27.52;for(const[a,z,u,v]of[[0,.36,0,.045],[0,.05,0,.3],[0,.36,.27,.315],[.31,.36,.1,.3],[.13,.36,.1,.145],[.13,.18,.1,.2]])bx(K,x+a,x+z,h+u,h+v,k,k+.018,'flrtb')}})}
// ------------------------------------------------------------- hollow corner bay. K runs between the two arrises, L=6.24
const sub=(p,q,f,n)=>{const P=[];for(let i=0;i<=n;i++){const t=i/n,[z,y]=f(t);const L=hyp(q[0]-p[0],q[1]-p[1]),tx=(q[0]-p[0])/L,ty=(q[1]-p[1])/L;P.push([p[0]+tx*z+ty*y,p[1]+ty*z-tx*y])}return P};
function corner(p,q){const L=hyp(q[0]-p[0],q[1]-p[1]),K=face(p,q),c=L/2;
  // ground: return piers, then the bow
  for(const[a,z]of[[0,.8],[L-.8,L]]){rust(K,a,z);cap(K,a,z,a?0:.41,a?.41:0);stone();bake(true,()=>pn(K,a,z,7.4,8.45))}
  const n=low?6:12,bow=x=>1.2*(1-((x-c)/(c-.55))**2),arc=(a,z,o)=>sub(p,q,t=>{const x=a+(z-a)*t;return[x,bow(x)+o]},n),Q=face(arc(.55,L-.55,0),null,false,-.3,10.5,.5),S=Q.F.L,m=S/2;
  stone();bake(true,()=>{pn(Q,0,S,7.5,8.45,-.02);mo(Q,0,S,STRING);mo(K,0,.62,STRING,.41,0);mo(K,L-.62,L,STRING,0,.41)});
  // the three lights above the door, set back behind the bow
  const W=face(sub(p,q,t=>[.8+(L-1.6)*t,-.35],1),null,false,-.3,8),w=W.L,wc=w/2;stone();const li=[[wc-2.05,wc-1.22],[wc-.82,wc+.82],[wc+1.22,wc+2.05]];wall(W,0,w,4.5,7.55,li.map(l=>[...l,4.75,7.5,.25]));for(const l of li)win(W,l[0],l[1],4.75,7.5,-.22);
  stone();bake(true,()=>{const P=arc(.7,L-.7,-.05),R=[[L-.7,-.4],[.7,-.4]].map(([x,y])=>sub(p,q,()=>[x,y],1)[0]),T=P.concat(R);B.poly(T,[],G+7.5,-1,ctx.triF);B.poly(arc(.55,L-.55,.05).concat([[L-.3,-1.7],[.3,-1.7]].map(([x,y])=>sub(p,q,()=>[x,y],1)[0])),[],G+9.1,1,ctx.triF)});
  // portal of dark marble
  mt(MAT.GRANITE,DARK);const V=face(sub(p,q,t=>[.72+(L-1.44)*t,.06],1),null,false,-.3,5),v=V.L,vc=v/2;bake(true,()=>{bx(V,vc-2.36,vc-1.5,0,3.95,-.6,.1,'flr');bx(V,vc+1.5,vc+2.36,0,3.95,-.6,.1,'flr');bx(V,vc-2.4,vc+2.4,3.9,4.3,-.6,.16,'flrb');mo(V,vc-2.4,vc+2.4,[[.16,4.2],[.3,4.32],[.42,4.42],[.42,4.56],[-.3,4.62]])});bx(V,vc-1.5,vc-1.28,0,3.95,-1.2,-.5,'fr');bx(V,vc+1.28,vc+1.5,0,3.95,-1.2,-.5,'fl');mt(MAT.PLAIN,[212,206,192]);bx(V,vc-1.28,vc+1.28,2.95,3.95,-.95,-.9,'fb');gl(V,vc-1.28,vc+1.28,.02,2.95,-1.1,5,DARK);rail(V,vc-2.3,vc+2.3,4.62,.3);
  // balustrade following the bow: two pedestals with obelisks and bronze lamps, half ones against the piers
  stone();const bal=(a,z)=>{bake(true,()=>{bx(Q,a,z,9.1,9.3,-.28,.02,'f');bx(Q,a,z,9.64,9.83,-.3,.06,'ftb')});if(low){bx(Q,a,z,9.3,9.64,-.18,-.1,'f');return}balus(Q,a,z)};const ps=[m-1.1,m+1.1];bal(.3,ps[0]-.42);bal(ps[0]+.42,ps[1]-.42);bal(ps[1]+.42,S-.3);
  for(const x of ps)pedestal(Q,x,.44,true);pedestal(Q,.18,.3,false);pedestal(Q,S-.18,.3,false);
  // hollow wall above: flat middle, quadrant coves to the arrises
  const co=x=>{const t=Math.min(1,Math.max(0,(Math.min(x,L-x)-.38)/1.15));return-.06-1.09*sin(t*PI/2)},ks=[];for(let i=0;i<=(low?4:8);i++)ks.push(.38+1.15*i/(low?4:8));const xs=[...ks,...ks.map(x=>L-x).reverse()],cp=(o)=>{const P=xs.map(x=>sub(p,q,()=>[x,co(x)],1)[0]);return P};const H=face(cp(),null,false,9,24,.5),s=H.F.L,hc=s/2;
  stone();const O=[[hc-.82,hc+.82,10.3,12.5,.3],[hc-.82,hc+.82,13.85,16.45,.3],[hc-2.2,hc-1.25,10.8,16.4,.04],[hc+1.25,hc+2.2,10.8,16.4,.04],[hc-2.2,hc-1.25,17.95,19.7,.04],[hc+1.25,hc+2.2,17.95,19.7,.04]];wall(H,0,s,9.1,20.5,O);for(const o of O.slice(2)){stone();pn(H,o[0],o[1],o[2],o[3],-.04)}win(H,...O[0].slice(0,4),-.26);win(H,...O[1].slice(0,4),-.26);
  stone();bake(true,()=>{for(const g of[1,-1])bx(H,hc+g*1.0-.12,hc+g*1.0+.12,10.1,16.8,0,.09,'flr');bx(H,hc-.9,hc+.9,13.68,13.83,0,.12,'flrtb');bx(H,hc-1.12,hc+1.12,16.62,16.9,0,.12,'flrtb');mo(H,.75,s-.75,[[0,16.95],[.05,17.0],[.05,17.14],[.14,17.2],[.14,17.32],[.22,17.4],[.3,17.58],[.3,17.67],[0,17.74]])});vent(H,hc-.55,hc+.55,13.0,13.4,.0);hi(()=>{stone(.95);const n=Math.round((s-1.6)/.15);for(let i=0;i<n;i++)bx(H,.82+i*.15,.89+i*.15,17.2,17.31,.14,.2,'flrb')});
  // round window in a wreath
  stone(.94);disc(H,hc,18.86,.95,0,[[1,0],[1,.1],[.93,.19],[.78,.19],[.68,.1],[.64,-.02]],low?12:24);big(()=>{for(let i=0;i<22;i++){const a=i*2*PI/22;lump(B,H.F,hc+cos(a)*.82,G+18.86+sin(a)*.82,.14,.09,.1,.15,a+PI/2+.35)}});{const r=.64;gl(H,hc-.645,hc+.645,18.86-.645,18.86+.645,.012,1);mt(MAT.PLAIN,METAL);hi(()=>{for(const t of[-.34,0,.34]){const k=Math.sqrt(r*r-t*t);bx(H,hc+t-.018,hc+t+.018,18.86-k,18.86+k,.03,.06,'flr');bx(H,hc-k,hc+k,18.86+t-.018,18.86+t+.018,.03,.06,'ftb')}})}
  stone();bake(true,()=>{for(const[a,z]of[[0,.4],[L-.4,L]])pn(K,a,z,9.05,20.5,-.06)});for(const[a,z]of[[0,.4],[L-.4,L]])mo(K,a,z,[[-.06,19.9],[-.02,19.95],[-.02,20.05],[.02,20.12],[.1,20.34],[.1,20.45],[-.06,20.47]],a?0:.41,a?.41:0);
  // entablature over the hollow
  const E=face([sub(p,q,()=>[0,-.06],1)[0],...H.F.p,sub(p,q,()=>[L,-.06],1)[0]],null,false,20,24,.5);entab(E,0,E.F.L,0,.41,.41);
  // terrace over it, with its own little balustrade, and the lead floor
  const T=face(sub(p,q,t=>[.9+(L-1.8)*t,-1.0],1),null,false,23,25),tc=T.L/2;stone();bake(true,()=>{for(const g of[1,-1]){const a=tc+g*1.28,z=tc+g*2.3;bx(T,Math.min(a,z),Math.max(a,z),23.1,24.6,-.35,0,'flrt')}bx(T,tc-1.28,tc+1.28,23.1,23.7,-.35,0,'ft');bx(T,tc-1.28,tc+1.28,24.38,24.6,-.35,.03,'ftb')});if(!low)balus(T,tc-1.25,tc+1.25,23.7,24.38,-.17)}
function balus(K,a,z,h0=9.3,h1=9.64,d=-.14){const n=Math.max(2,Math.round((z-a)/.21)),F=K.F,H=h1-h0;big(()=>{stone();for(let i=0;i<n;i++){const q=F.at(K.X(a+(z-a)*(i+.5)/n),d);B.lathe(q[0],q[1],[[.05,G+h0],[.085,G+h0+H*.3],[.04,G+h0+H*.72],[.07,G+h1]],6)}})}
// pedestal, obelisk and the bronze lamp ship moored to it
function pedestal(K,x,w,full){const F=K.F;stone();bake(true,()=>{bx(K,x-w,x+w,9.1,9.9,-.55,.07,'flrt');if(full){bx(K,x-w*.86,x+w*.86,9.9,10.06,-.62,0,'flrt');bx(K,x-w*.72,x+w*.72,10.06,10.24,-.56,-.06,'flrt')}});
  const q=F.at(K.X(x),full?-.31:-.22),ob=(r0,r1,h0,h1,e0=0)=>{const P=(r,h)=>[[-r,-r],[r,-r],[r,r],[-r,r]].map(([s,d])=>[s,h,d]);const a=P(r0,h0),b=P(r1,h1),s=K.X(x),c=full?-.31:-.22;for(let i=0;i<4;i++){const j=(i+1)%4,n=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]][i];B.q(F,[s+a[i][0],G+h0,c+a[i][2]],[s+a[j][0],G+h0,c+a[j][2]],[s+b[j][0],G+h1,c+b[j][2]],[s+b[i][0],G+h1,c+b[i][2]],n,i%2?'s':'f')}};
  const k=full?1:.7,y=full?10.24:9.9;bake(true,()=>{ob(.3*k,.24*k,y,y+.5);ob(.2*k,.11*k,y+.5,y+2.25)});ob(.17*k,.17*k,y+2.25,y+2.33);ob(.13*k,.0,y+2.33,y+2.66);if(low)return;
  big(()=>{mt(MAT.PLAIN,BRONZE);const c=full?-.31:-.22,s=K.X(x),n=full?4:2;B.lathe(q[0],q[1],[[.3*k,G+y+.1],[.34*k,G+y+.16],[.38*k,G+y+.26],[.3*k,G+y+.3],[0,G+y+.3]],8);for(let i=0;i<n;i++){const a=(i+.5)*2*PI/n+(full?0:PI/2),r=.3*k,X=s+cos(a)*r,Y=c+sin(a)*r,z=F.at(X,Y);B.lathe(z[0],z[1],[[.02,G+y+.22],[.11,G+y+.3],[.12,G+y+.42],[.06,G+y+.52],[.09,G+y+.58],[.04,G+y+.7],[0,G+y+.8]],7);lump(B,F,X,G+y+.32,.15,.07,.12,Y-.04,.5*cos(a));lump(B,F,X+.1*cos(a),G+y+.7,.04,.13,.06,Y,-.5*cos(a))}})}
// ------------------------------------------------------------- the concave screen
const arcd=u=>{const R=(HALF*HALF+SAG*SAG)/(2*SAG),x=u-UC;return -1.15-SAG+(R-Math.sqrt(R*R-x*x))};
const arcF=(o,n)=>{const P=[];for(let i=0;i<=n;i++){const u=UC-HALF+2*HALF*i/n,R=(HALF*HALF+SAG*SAG)/(2*SAG),x=u-UC,l=Math.sqrt(R*R-x*x);P.push(M(u-x/R*-0-o*(-x/R)*-1,arcd(u)+o*l/R))}return P};
function ionic(F,s,d,r,h0,h1){const q=F.at(s,d),x=q[0],y=q[1],g=G,bk=B.bake,rt=r*.86,yc=h1-.66;stone();
  B.bake=true;B.box(F,s-r*1.4,s+r*1.4,g+h0-.3,g+h0,d-r*1.4,d+r*1.4,'flrt');B.lathe(x,y,[[r*1.34,g+h0],[r*1.38,g+h0+.07],[r*1.3,g+h0+.15],[r*1.12,g+h0+.2],[r*1.12,g+h0+.26],[r*1.2,g+h0+.33],[r*1.06,g+h0+.4],[r,g+h0+.48]],low?10:18,{F,s,ur:r});
  const y0=h0+.48,N=low?12:60,hs=low?[0,1]:[0,.4,1],rows=[];
  for(const t of hs){const R=r-(r-rt)*Math.pow(t,1.7),h=g+y0+(yc-y0)*t,row=[];for(let i=0;i<=N;i++){const k=low?0:i%3,a=(i+(k===1?.22:k===2?-.22:0))*PI*2/N,c=cos(a),n=sin(a),e=k?R*.92:R,tl=k===1?.62:k===2?-.62:0,l=1/hyp(1,tl),f=.62+.38*Math.max(-.6,c*F.nx+n*F.ny);let lm=LM;if(F.R)lm=B.lmuv(F.R,s+c*F.tx*e+n*F.ty*e,h);row.push(B.v(x+c*e,y+n*e,h,(c-n*tl)*l,(n+c*tl)*l,0,a*r,h,lm[0],lm[1],(k?.64:1)*f))}rows.push(row)}
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<N;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],e=rows[j+1][i];B.tri(a,b,c);B.tri(a,c,e)}
  B.bake=false;ionCap(F,s,d,rt,yc,h1);B.bake=bk}
function ionCap(F,s,d,r,h0,h1){const H=h1-h0,g=G;stone(.97);const q=F.at(s,d);B.lathe(q[0],q[1],[[r*1.02,g+h0-.05],[r*1.1,g+h0],[r*1.02,g+h0+.05],[r*1.0,g+h0+H*.4],[r*1.24,g+h0+H*.62]],low?8:14,{F,s,ur:r});
  const e=r*1.22,vr=r*.78,vy=g+h0+H*.26;B.box(F,s-e-.02,s+e+.02,g+h0+H*.56,g+h1-.1,d-r*1.05,d+r*1.12,'flrb');B.box(F,s-r*1.5,s+r*1.5,g+h1-.1,g+h1,d-r*1.3,d+r*1.3,'flrtb');
  for(const k of[-1,1]){const c=s+k*e,n=low?6:12;let p=null;for(let i=0;i<=n;i++){const a=i*2*PI/n,A0=cos(a),A1=sin(a);const v=[-1,-.25,.25,1].map((t,j)=>B.fv(F,c+A0*vr*(j%3?.72:1),vy+A1*vr*(j%3?.72:1),d+t*r*1.14,A0,A1,0,a,t,j%3?.6:.9));if(p)for(let j=0;j<3;j++){B.tri(p[j],p[j+1],v[j+1]);B.tri(p[j],v[j+1],v[j])}p=v}
    for(const f of[1,-1]){if(f<0&&low)continue;const z=d+f*r*1.14,o=B.fv(F,c,vy,z,0,0,f,0,0,.55);let pv=null;for(let i=0;i<=n;i++){const a=i*2*PI/n,v=B.fv(F,c+cos(a)*vr,vy+sin(a)*vr,z,0,0,f,a,1,.55);if(pv!==null)B.tri(o,pv,v);pv=v}if(low||f<0)continue;
      let w=null;const T=30;for(let i=0;i<=T;i++){const t=i/T,a=PI/2-k*t*2.4*2*PI,R=vr*(.98-.8*t),b=vr*.13*(1-.5*t),v=[-1,1].map(j=>B.fv(F,c+cos(a)*(R+j*b),vy+sin(a)*(R+j*b),z+.045,cos(a)*j*.5,sin(a)*j*.5,.86,t,j,1));if(w){B.tri(w[0],w[1],v[1]);B.tri(w[0],v[1],v[0])}w=v}lump(B,F,c,vy,vr*.2,vr*.2,.08,z)}}
  if(!low)hi(()=>{for(let i=0;i<5;i++)lump(B,F,s+(i-2)*r*.34,g+h0+H*.5,r*.15,r*.15,.06,d+r*1.08)})}
function screen(){const a0=UN+10.17,z0=US-10.17,u0=UC-HALF,u1=UC+HALF,d=D0;
  // straight shop front with two plain columns
  const K=face(M(a0,d),M(z0,d)),L=K.L,P=[0,(20.8-a0),(32.86-a0),L];stone();bake(true,()=>{pn(K,0,L,7.35,8.45,-.04);bx(K,0,L,7.34,7.36,-1.6,-.04,'b');mo(K,0,L,STRING)});
  for(let i=1;i<3;i++){const c=P[i],q=K.F.at(c,-.92),r=.52;stone();bake(true,()=>{B.box(K.F,c-.72,c+.72,G-.2,G+.24,-1.64,-.2,'flrt');B.lathe(q[0],q[1],[[.68,G+.24],[.7,G+.33],[.62,G+.42],[.54,G+.47],[r,G+.55],[r*.98,G+2.5],[r*.86,G+6.75],[.5,G+6.8],[.5,G+6.86],[.46,G+6.9],[.47,G+7.05],[.66,G+7.2]],low?12:26,{F:K.F,s:c,ur:r});B.box(K.F,c-.68,c+.68,G+7.18,G+7.38,-1.6,-.22,'flrb')})}
  for(let i=0;i<3;i++){const p=P[i]+(i?.62:.5),q=P[i+1]-(i<2?.62:.5),m=(p+q)/2,W=1.72,mu=.44,w=-1.28,li=[[p,m-W-mu],[m-W,m+W],[m+W+mu,q]];stone();for(const x of[P[i]+(i?.3:0),P[i+1]-(i<2?.3:0)])bx(K,Math.max(0,x-.5),Math.min(L,x+.5),4.6,7.36,w-.4,w-.06,'f');wall(K,p-.14,q+.14,4.6,7.4,li.map(l=>[...l,4.7,7.34,.24]),w);for(const l of li)win(K,l[0],l[1],4.7,7.34,w-.2);
    stone(1.02);for(const g of[1,-1])bx(K,m+g*(W+mu/2)-.16,m+g*(W+mu/2)+.16,4.7,7.34,w,w+.1,'flr');shop(K,p-.1,q+.1,-.95,[m-1.62,m+1.62],i===1?1:null);rail(K,p,q,4.66,-.72);stone();bx(K,p-.1,q+.1,4.5,4.64,-1.6,-.8,'t')}
  // terrace floor behind the balustrade
  stone(.9);bake(true,()=>B.poly([M(a0-.1,d-.1),M(z0+.1,d-.1),...arcF(-2.2,low?8:18).reverse()],[],G+9.1,1,ctx.triF));
  const pit=3.88,pc=[];for(let i=0;i<8;i++)pc.push(L/2+(i-3.5)*pit);const e=[...pc.flatMap(x=>[x-.5,x+.5])],E=[.28,...e,L-.28];stone();for(let i=0;i<E.length;i+=2){const a=E[i],z=E[i+1];bake(true,()=>{bx(K,a,z,9.1,9.32,-.3,0,'f');bx(K,a,z,9.64,9.83,-.32,.05,'ftb')});for(const g of[1,-1]){const x=g>0?a+.22:z-.22;bx(K,x-.22,x+.22,9.3,9.66,-.28,0,'flr')}if(low)bx(K,a+.44,z-.44,9.3,9.64,-.18,-.12,'f');else balus(K,a+.46,z-.46,9.32,9.64)}for(const x of pc)pedestal(K,x,.5,true);pedestal(K,.1,.34,false);pedestal(K,L-.1,.34,false);
  // the curve: wall behind, columns, entablature, attic with the frieze of figures
  const n=low?9:36,W=face(arcF(-1.2,n),null,false,9,24,.7),S=W.F.L,b=S/9,C=face(arcF(0,n),null,false,9,27,.7),T=C.F.L;stone();const ops=[];for(let i=0;i<9;i++){const c=(i+.5)*b;ops.push([c-.7,c+.7,10.07,12.6,.3],[c-.7,c+.7,13.87,16.47,.3],[c-.52,c+.52,17.92,19.45,.3],[c-1.14,c-.78,17.92,19.45,.3],[c+.78,c+1.14,17.92,19.45,.3])}wall(W,0,S,9.05,20.5,ops);for(const o of ops)win(W,o[0],o[1],o[2],o[3],-.26);
  for(let i=0;i<9;i++){const c=(i+.5)*b;stone();bake(true,()=>{for(const g of[1,-1])bx(W,c+g*.92-.16,c+g*.92+.16,9.3,16.9,0,.1,'flr');mo(W,c-1.3,c+1.3,[[0,16.9],[.1,16.95],[.1,17.1],[.18,17.16],[.18,17.3],[.3,17.5],[.3,17.62],[0,17.7]]);bx(W,c-.78,c+.78,13.7,13.84,0,.13,'flrtb')});hi(()=>{bx(W,c-.6,c+.6,12.92,13.5,0,.05,'flrtb');for(let j=0;j<18;j++)bx(W,c-1.22+j*.14,c-1.15+j*.14,17.18,17.28,.18,.25,'flrb')});vent(W,c-.42,c+.42,13.02,13.38,.05)}
  for(let i=1;i<9;i++)ionic(C.F,i*T/9,-.44,.54,9.75,20.48);for(const s of[.12,T-.12]){stone();bake(true,()=>B.box(C.F,s-.3,s+.3,G+9.1,G+19.9,-1.0,-.1,'flr'));ionCap(C.F,s,-.44,.45,19.86,20.48)}
  entab(C,0,T,0,0,0,true);stone();bake(true,()=>{B.poly([...arcF(.02,n),...arcF(-1.6,n).reverse()],[],G+20.47,-1,ctx.triF)});
  frieze(C,T);
  // returns of the pavilions towards the curve
  for(const g of[-1,1]){const u=UC+g*(UC-UN-PW),a=M(u,D0),z=M(u,arcd(UC+HALF*g)-2.3),R=g<0?face(a,z):face(z,a,true),l=R.L;stone();bake(true,()=>{pn(R,.06,l,9.05,22,0);pn(R,.3,l,23.1,27.95,-.1)});R.F.L;const pr=s=>s.map(([x,h])=>[x,h]);bake(true,()=>{mo(R,.06,1.6,pr(CORN),1,-.9);mo(R,.06,1.2,pr(ARCH),1,-.1)});mo(R,.06,.8,[[0,19.9],[.04,19.95],[.04,20.05],[.08,20.12],[.16,20.34],[.16,20.45],[0,20.47]],1,0);bx(R,.3,l,27.9,27.96,-.9,-.1,'ft')}}
// ------------------------------------------------------------- the frieze: figures in high relief cut from a height field
function frieze(C,T){const F=C.F,e=-.12,h0=23.95,h1=26.4;stone();bake(true,()=>{pn(C,0,T,23.1,26.9,e);mo(C,0,T,[[e,26.46],[e+.1,26.52],[e+.16,26.7],[e+.16,26.86],[e-.5,26.93]]);mo(C,0,T,[[e,23.78],[e+.06,23.8],[e+.06,23.9],[e,23.96]]);const P=B.c;B.q(F,[0,G+23,-1],[.01,G+23,-1],[.01,G+23.1,-1],[0,G+23.1,-1],[0,0,-1]);B.c=P});
  for(let i=0;i<F.p.length-1;i++){const a=F.S[i],b=F.S[i+1];bake(true,()=>B.q(F,[a,G+26.9,-.62],[b,G+26.9,-.62],[b,G+23,-.62],[a,G+23,-.62],[0,0,-1]))}
  // joints of each pose for a figure one unit tall, facing +x: head, shoulders, hips, then knee-foot twice, elbow-hand twice
  const POSE=[[[.06,.92],[.03,.79],[0,.5],[.17,.29],[.15,.02],[-.08,.27],[-.29,.04],[.2,.66],[.38,.76],[-.15,.63],[-.04,.47]],
    [[.02,.91],[.01,.78],[0,.5],[.12,.27],[.1,.02],[-.07,.26],[-.16,.02],[.22,.84],[.13,1.04],[-.2,.83],[-.1,1.03]],
    [[.05,.84],[0,.7],[-.04,.37],[.28,.39],[.27,.02],[.2,.33],[.12,.02],[.16,.54],[.34,.56],[-.17,.54],[.04,.42]],
    [[.14,.79],[.08,.66],[-.04,.35],[.2,.35],[.2,.02],[-.05,.05],[-.32,.05],[.28,.58],[.44,.64],[.22,.48],[.38,.4]],
    [[.4,.72],[.26,.68],[-.06,.52],[.06,.28],[.02,.02],[-.15,.27],[-.24,.02],[.38,.5],[.46,.32],[.3,.47],[.32,.28]],
    [[-.14,.89],[-.1,.76],[.02,.47],[.22,.31],[.33,.03],[-.07,.24],[-.17,.02],[.12,.74],[.36,.72],[.08,.66],[.32,.64]],
    [[.03,.92],[0,.79],[0,.5],[.1,.27],[.14,.02],[-.1,.26],[-.1,.02],[.2,.84],[.42,.98],[-.2,.66],[-.12,.48]],
    [[-.02,.92],[0,.79],[.01,.5],[.07,.26],[.12,.02],[-.06,.26],[-.08,.02],[.19,.65],[.1,.52],[-.2,.64],[-.3,.45]]];
  const seg=[],add=(x0,y0,x1,y1,r0,r1,z,k=1,fo=0)=>seg.push([x0,y0,x1,y1,r0,r1,z,k,fo,Math.min(x0,x1)-Math.max(r0,r1),Math.max(x0,x1)+Math.max(r0,r1)]);
  const man=(x,h,po,m,z,robe,load)=>{const P=POSE[po].map(([a,b])=>[x+a*h*m,b*h]),[hd,sh,hp,k1,f1,k2,f2,e1,h1_,e2,h2]=P,r=h/2;add(...hd,hd[0]+m*.015,hd[1]+.045*r,.125*r,.115*r,z+.14,1.15);add(hd[0]+m*.07*r,hd[1]-.02*r,hd[0]+m*.09*r,hd[1]-.07*r,.06*r,.05*r,z+.15);add(...sh,hd[0],hd[1]-.1*r,.085*r,.07*r,z+.08);
    add(sh[0]-.13*r,sh[1],sh[0]+.13*r,sh[1],.125*r,.125*r,z+.06);add(...sh,hp[0],hp[1]+.06*r,.2*r,.155*r,z+.05);add(hp[0]-.07*r,hp[1],hp[0]+.07*r,hp[1],.15*r,.15*r,z+.05);
    add(hp[0]-m*.05*r,hp[1],...k2,.135*r,.095*r,z);add(...k2,...f2,.09*r,.05*r,z);add(...f2,f2[0]+m*.13*r,f2[1],.05*r,.04*r,z+.02);add(hp[0]+m*.05*r,hp[1],...k1,.14*r,.1*r,z+.1);add(...k1,...f1,.095*r,.055*r,z+.09);add(...f1,f1[0]+m*.14*r,f1[1],.05*r,.04*r,z+.1);
    add(sh[0]-m*.16*r,sh[1],...e2,.082*r,.064*r,z);add(...e2,...h2,.062*r,.045*r,z+.02);add(sh[0]+m*.14*r,sh[1],...e1,.085*r,.066*r,z+.15);add(...e1,...h1_,.064*r,.045*r,z+.18);
    if(robe===1){add(hp[0],hp[1]+.02,(f1[0]+f2[0])/2,.1,.17*r,.3*r,z+.03,.55,1);add(hp[0]-.12*r,hp[1]+.1*r,hp[0]+.14*r,hp[1]+.02*r,.07*r,.07*r,z+.17)}if(robe===2){add(sh[0]-m*.16*r,sh[1]+.02,f2[0]-m*.08,.3,.1*r,.2*r,z-.02,.7,1);add(sh[0]-m*.18*r,sh[1],hp[0]+m*.16*r,hp[1]+.05*r,.055*r,.06*r,z+.2)}
    if(load===1)add((h1_[0]+h2[0])/2-.16*r,h1_[1]+.13*r,(h1_[0]+h2[0])/2+.16*r,h1_[1]+.13*r,.15*r,.15*r,z+.12,1,2);if(load===2){add(h1_[0]-.02,h1_[1]-.5*r,h1_[0]+.02,Math.min(2.36,h1_[1]+.75*r),.028,.026,z+.24)}if(load===3)add(h1_[0]+m*.05,h1_[1]-.06,h1_[0]+m*.06,h1_[1]-.05,.25*r,.25*r,z+.17,.7,3)};
  const beast=(x,m,h,z,kind)=>{const r=h/2;add(x-.36*h,.62*h,x+.3*h,.64*h,.2*h,.19*h,z+.05,1);for(const[a,b]of[[-.42,-.5],[-.32,-.26],[.28,.38],[.38,.3]]){add(x+m*a*h,.5*h,x+m*(a+b)/2*h,.27*h,.09*h,.06*h,z+(a>b?.08:0));add(x+m*(a+b)/2*h,.27*h,x+m*b*h,.03,.055*h,.045*h,z+(a>b?.08:0))}
    if(kind){add(x+m*.3*h,.7*h,x+m*.5*h,.98*h,.13*h,.085*h,z+.1);add(x+m*.5*h,1.0*h,x+m*.68*h,.9*h,.085*h,.055*h,z+.14);add(x+m*.3*h,.86*h,x+m*.46*h,1.08*h,.05*h,.04*h,z+.13,1,1);add(x-m*.52*h,.66*h,x-m*.62*h,.3*h,.05*h,.06*h,z+.03,1,1)}
    else{add(x+m*.42*h,.78*h,x+m*.52*h,.8*h,.17*h,.15*h,z+.12);add(x+m*.64*h,.72*h,x+m*.7*h,.3*h,.07*h,.045*h,z+.14);add(x+m*.7*h,.3*h,x+m*.8*h,.2*h,.045*h,.035*h,z+.14);add(x+m*.34*h,.78*h,x+m*.36*h,.62*h,.15*h,.1*h,z+.2,.4);add(x-.1*h,.86*h,x+.1*h,.86*h,.12*h,.12*h,z+.12,1,2)}};
  {let x=.55,i=0;const mid=T/2,an=[[mid-12.6,1,1.55,0],[mid-6.4,1,1.5,1],[mid+6.9,-1,1.5,1],[mid+12.2,-1,1.5,0]];for(const[u,m,h,k]of an)beast(u,m,h,.0,k);while(x<T-.5){const m=x<mid?1:-1,near=Math.abs(x-mid)<1.0,on=an.some(q=>Math.abs(q[0]-x)<.85),h=1.86+.34*hash(i*3+1),po=Math.floor(hash(i*7+2)*8)%8,mm=hash(i*29)>.84?-m:m,rb=hash(i*5+9);if(!near){
      if(!on||hash(i*41)>.5)man(x,h,po,mm,on?.16:.1+.07*(i%2),rb>.66?1:rb>.36?2:0,po===1?1:po===0||po===6?(hash(i*13)>.5?2:0):po===3||po===2?(hash(i*17)>.45?3:0):0);if(hash(i*23)>.25)man(x+.3,2.1+.16*hash(i*11),[7,1,6,0][i%4],mm,-.03,0,i%4===1?1:0)}x+=on?.62:.5+.3*hash(i*19+4);i++}}
  const H=(px,py)=>{let z=0;for(const g of seg){if(px<g[9]||px>g[10])continue;const dx=g[2]-g[0],dy=g[3]-g[1],L=dx*dx+dy*dy||1e-6,t=Math.max(0,Math.min(1,((px-g[0])*dx+(py-g[1])*dy)/L)),r=g[4]+(g[5]-g[4])*t,ex=px-g[0]-dx*t,ey=py-g[1]-dy*t,q=hyp(ex,ey)/r;if(q>=1)continue;let v=Math.pow(1-q*q,.42)*r*g[7];
      if(g[8]===1){const l=Math.sqrt(L),c=(ex*-dy+ey*dx)/l/r;v-=.055*(1-Math.abs(((c*3.2+t*.8+40)%1)-.5)*2)*Math.min(1,t*3+.3)}else if(g[8]===2)v+=.02*(Math.abs(ex)%.12>.1?-2:1);else if(g[8]===3)v=.05+.04*(q>.78)-.02*(q>.55&&q<.78)+.07*(q<.2);v+=g[6];if(v>z)z=v}return Math.min(z,.6)};
  const st=low?.3:.062,nx=Math.round(T/st),ny=Math.round((h1-h0)/(low?.3:.07));const go=()=>{stone(.97);const C0=B.c,Z=[];for(let i=0;i<=nx;i++){const r=[];for(let j=0;j<=ny;j++)r.push(j===0||i===0||i===nx?0:H(T*i/nx,(h1-h0)*j/ny+.0));Z.push(r)}const dx=T/nx,dy=(h1-h0)/ny,id=[];for(let i=0;i<=nx;i++){const r=[];for(let j=0;j<=ny;j++){const gx=(Z[Math.min(nx,i+1)][j]-Z[Math.max(0,i-1)][j])/(2*dx),gy=(Z[i][Math.min(ny,j+1)]-Z[i][Math.max(0,j-1)])/(2*dy),l=hyp(gx,gy,1);let av=0,c=0;for(let a=-2;a<=2;a+=2)for(let b=-2;b<=2;b+=2){const q=Z[Math.min(nx,Math.max(0,i+a))][Math.min(ny,Math.max(0,j+b))];av+=q;c++}const ao=Math.max(.32,Math.min(1.06,.86+(Z[i][j]-av/c)*3.4));const q=.5+.5*Math.min(1,Z[i][j]/.26);B.c=C0.map(v=>v*q);r.push(B.fv(F,T*i/nx,G+h0+(h1-h0)*j/ny,e+.01+Z[i][j],-gx/l,-gy/l,1/l,T*i/nx,j*dy,ao))}id.push(r)}
    for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const m=Math.max(Z[i][j],Z[i+1][j],Z[i][j+1],Z[i+1][j+1]);B.tri(id[i][j],id[i+1][j],id[i+1][j+1]);B.tri(id[i][j],id[i+1][j+1],id[i][j+1])}};
  go();
  // Britannia standing clear in the middle with her trident, and the three who look over the top
  const fig=(s,h,d,k=1)=>{lump(B,F,s,G+h+.86*k,.13*k,.16*k,.2*k,d-.05);lump(B,F,s,G+h+.97*k,.15*k,.09*k,.16*k,d-.05);lump(B,F,s-.17*k,G+h+.42*k,.16*k,.3*k,.26*k,d-.1,.2);lump(B,F,s+.17*k,G+h+.42*k,.16*k,.3*k,.26*k,d-.1,-.2);lump(B,F,s,G+h+.4*k,.24*k,.36*k,.3*k,d-.1);for(const g of[1,-1])lump(B,F,s+g*.34*k,G+h+.12*k,.24*k,.08*k,.2*k,d+.08,g*-.25)};stone(.9);
  for(const t of[-9.6,-4.3,4.3]){for(const[o,y]of t===-9.6?[[0,0]]:[[0,0],[.62,-.1]])fig(T/2+t+o,26.72+y,e+.06,.85)}
  {const s=T/2,d=e+.34;bake(true,()=>{B.box(F,s-.5,s+.5,G+23.9,G+24.05,e,e+.6,'flrt')});lump(B,F,s,G+25.0,.34,1.0,.5,d-.2);lump(B,F,s-.14,G+24.7,.17,.75,.5,d-.08,.04);lump(B,F,s+.16,G+24.7,.16,.75,.5,d-.08,-.05);lump(B,F,s,G+25.9,.36,.34,.42,d-.14);lump(B,F,s,G+26.5,.16,.2,.28,d-.08);lump(B,F,s,G+26.72,.18,.14,.3,d-.12);lump(B,F,s+.02,G+26.9,.07,.14,.26,d-.14);lump(B,F,s-.42,G+25.9,.3,.11,.24,d-.1,-.5);lump(B,F,s+.4,G+25.6,.12,.36,.24,d-.1,.3);mt(MAT.PLAIN,BRONZE);B.box(F,s-.66,s-.62,G+24.1,G+27.1,d-.02,d+.02,'flr');for(const g of[-.1,0,.1])B.box(F,s-.64+g-.016,s-.64+g+.016,G+27.1,G+27.42,d-.016,d+.016,'flrt');B.box(F,s-.76,s-.52,G+27.08,G+27.13,d-.02,d+.02,'flrt')}}
// ------------------------------------------------------------- plain sides and back, roof
function plain(p,q,x0=0){const K=face(p,q),L=K.L,n=Math.max(1,Math.round((L-x0)/3.9)),b=(L-x0)/n,ops=[];for(let i=0;i<n;i++){const c=x0+(i+.5)*b;for(const[h0,h1]of[[.9,3.5],[5.0,7.2],[10.07,12.4],[13.87,16.2],[17.7,19.5]])ops.push([c-.85,c+.85,h0,h1,.2])}stone(.97);wall(K,x0,L,-.3,22.4,ops);for(const o of ops)win(K,o[0],o[1],o[2],o[3],-.17);stone(.95);if(!low)for(const o of ops)bx(K,(o[0]+o[1])/2-.06,(o[0]+o[1])/2+.06,o[2],o[3],-.2,-.03,'flr');stone();bake(true,()=>{mo(K,x0,L,[[0,22.3],[.1,22.36],[.3,22.6],[.38,22.75],[.38,22.95],[-.35,23.0]]);mo(K,x0,L,[[0,8.5],[.1,8.56],[.1,8.72],[0,8.78]]);pn(K,x0,L,22.95,26.2,-.35);bx(K,x0,L,26.15,26.5,-.7,-.3,'ftb')});
  hi(()=>{mt(MAT.PLAIN,[62,64,62]);for(let i=1;i<n;i+=2){const s=K.X(x0+i*b),z=K.F.at(s,.1);B.lathe(z[0],z[1],[[.06,G],[.06,G+22.2]],6);B.box(K.F,s-.14,s+.14,G+21.7,G+22.1,0,.24,'flrb')}})}
const NE=[-2.58,-18.97],BK=[56.28,-25.16];
export function plan(c){for(const b of c.D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='libertyhouse';const D=c.D;
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],.5));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}for(const k of['person','lamp','bench','car','bin','cab','bike'])if(c.inst?.[k])c.inst[k]=c.inst[k].filter(q=>!inside(q[0],q[1],.5));if(D.fence)D.fence=D.fence.filter(f=>!f[1].some(p=>inside(p[0],p[1],0)))}
const EDGE=()=>[[UN,D0],[US,D0],[US+4.46,D0-4.37],[US+4.62,-7.07-4],[BK[0],BK[1]],[22.24,-20.94],[10.44,-20.33],NE,[-4.9,-16.9],[UN-4.46,D0-4.37]];
const inside=(x,y,m)=>{const u=(x-A[0])*U[0]+(y-A[1])*U[1],d=(x-A[0])*D[0]+(y-A[1])*D[1],E=EDGE();let c=false;for(let i=0,j=E.length-1;i<E.length;j=i++){const a=E[i],b=E[j];if((a[1]>d)!==(b[1]>d)&&u<(b[0]-a[0])*(d-a[1])/(b[1]-a[1])+a[0])c=!c}return c||E.some((a,i)=>{const b=E[(i+1)%E.length],L=(b[0]-a[0])**2+(b[1]-a[1])**2||1,t=Math.max(0,Math.min(1,((u-a[0])*(b[0]-a[0])+(d-a[1])*(b[1]-a[1]))/L));return hyp(u-a[0]-t*(b[0]-a[0]),d-a[1]-t*(b[1]-a[1]))<m})};
export function build(c){ctx=c;B=c.B;low=!!B.low;B.R=null;B.flag=0;B.ao=1;B.emis=0;seed=1;
  const a=M(UN,D0),b=M(US,D0),nw=M(UN-4.46,D0-4.37),se=M(US+4.46,D0-4.37),n1=M(-5.08,-15.04),s1=M(58.9-.0+.4-1.6,-15.04);
  sel(4,0);pavilion(face(a,M(UN+10.17,D0)),{});sel(50,0);pavilion(face(M(US-10.17,D0),b,true),{});
  sel(-4,-8);pavilion(face(n1,nw,true),{side:1});const sd=[BK[0]-58.91,BK[1]+4.87],sl=hyp(...sd),se2=M(58.91+sd[0]/sl*10.17,-4.87+sd[1]/sl*10.17);sel(58,-8);pavilion(face(se,se2),{side:1});
  sel(-3,-2);corner(nw,a);sel(57,-2);corner(b,se);sel(27,-2);screen();
  sel(-3,-18);plain(M(NE[0],NE[1]),n1);sel(57,-20);plain(se2,M(...BK));sel(40,-22);plain(M(...BK),M(22.24,-20.94));sel(8,-20);plain(M(22.24,-20.94),M(10.44,-20.33));plain(M(10.44,-20.33),M(NE[0],NE[1]));
  // roof: lead flats, and the set-back top storey
  sel(27,-12);mt(MAT.LEAD,LEADC);bake(true,()=>{const r=[[UN+.3,-1.6],[UN+9.5,-1.6],...[0,1,2,3,4,5,6,7,8].map(i=>{const u=UC-HALF+2*HALF*i/8;return[u,arcd(u)-.7]}),[US-9.5,-1.6],[US-.3,-1.6],[US-.3,-5.2],[58.2,-5.2],[58.0,-15],[BK[0]-.4,BK[1]+.5],[22.2,-20.5],[10.4,-19.9],[-2.4,-18.5],[-4.4,-15],[-4.5,-5.2],[UN+.3,-5.2]].map(p=>M(...p));B.poly(r,[],G+26.35,1,c.triF)});
  // side walls of the attic blocks where they look at each other over the corners
  stone();for(const[p,q,g]of[[[UN+.3,-.9],[UN+.3,-5.2],1],[[US-.3,-5.2],[US-.3,-.9],1],[[UN+.3,-5.2],[-4.95,-5.2],1],[[58.6,-5.2],[US-.3,-5.2],1]]){const K=face(M(...q),M(...p),false,23,28);stone();wall(K,0,K.L,23.1,27.95,K.L>3?[[K.L*.5-.55,K.L*.5+.55,24.5,25.9,.25]]:[]);if(K.L>3)win(K,K.L*.5-.55,K.L*.5+.55,24.5,25.9,-.2);stone();bake(true,()=>{bx(K,-.3,K.L,27.9,27.96,-.9,0,'t');mo(K,0,K.L,[[0,27.26],[.1,27.3],[.1,27.36],[.03,27.4]])})}
  for(const[p,q]of[[[4,-9],[50,-9]],[[50,-9],[50,-19]],[[50,-19],[4,-17]],[[4,-17],[4,-9]]]){const K=face(M(...p),M(...q),false,26,31),L=K.L,n=Math.max(2,Math.round(L/3.6)),o=[];for(let i=0;i<n;i++)o.push([(i+.5)*L/n-.75,(i+.5)*L/n+.75,28.0,29.9,.15]);stone(.98);wall(K,0,L,26.3,31,o);for(const w of o)win(K,w[0],w[1],w[2],w[3],-.12);stone();bake(true,()=>bx(K,-.1,L+.1,30.85,31.05,-.3,.14,'ftb'))}mt(MAT.LEAD,LEADC);bake(true,()=>B.poly([[4,-9],[50,-9],[50,-19],[4,-17]].map(p=>M(...p)),[],G+31,1,c.triF));
  // flagstaff over the middle of the front
  {const q=M(UC+.6,-7.4);mt(MAT.PLAIN,[226,226,222]);B.lathe(q[0],q[1],[[.11,G+26.3],[.09,G+33],[.05,G+39],[.1,G+39.05],[.1,G+39.2],[0,G+39.3]],8);
    const f=M(UC+.6-3,-7.0),F=new Frame([q,f]),n=low?3:8,wv=(t,e)=>.16*sin(t*6.5)*t+e,st=(a,b,c,dd,col)=>{for(const g of[1,-1]){mt(MAT.PLAIN,col);for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,p=(t,k)=>[a+(b-a)*t,G+k-.28*(a+(b-a)*t)*.5,wv((a+(b-a)*t)/3,dd*g)];B.q(F,p(t,c[0]),p(u,c[0]),p(u,c[1]),p(t,c[1]),[0,0,g])}}},Y=36.9;st(0,3,[Y,Y+1.6],.004,[28,42,100]);st(0,3,[Y+.53,Y+1.07],.008,[232,230,224]);st(1.23,1.77,[Y,Y+1.6],.008,[232,230,224]);st(0,3,[Y+.64,Y+.96],.012,[176,26,40]);st(1.34,1.66,[Y,Y+1.6],.012,[176,26,40])}
  const E=EDGE();for(let i=0;i<E.length;i++)c.colliders.push(['w',...M(...E[i]),...M(...E[(i+1)%E.length])])}
