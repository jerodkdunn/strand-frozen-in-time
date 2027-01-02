// The Strand Underpass: a narrow ramp between retaining walls in the middle of Lancaster Place, falling to a portal under the Strand.
// Its walls follow the mapped ones; s and d are the bridge's own axes (see bridge.js), h comes from the survey.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{bridgePt}from'./bridge.js?v=87c20b03';
const S0=-34,S1=-94.6,TOP=14.5,LOW=9.95,w=s=>2.1+(s+29.5)*(2.7/65.4),e=s=>-2.6+(s+29.2)*(3.1/65.1),T0=.32;
const A=bridgePt(0,0),P1=bridgePt(1,0),N1=bridgePt(0,1),TX=P1[0]-A[0],TY=P1[1]-A[1],NX=N1[0]-A[0],NY=N1[1]-A[1];
const lev=s=>s>-36?TOP:LOW+(TOP-LOW)*Math.max(0,(s-S1)/(-36-S1));
const sd=(x,y)=>{const u=x-A[0],v=y-A[1];return[u*TX+v*TY,u*NX+v*NY]};
export const rampAt=(x,y)=>{if(x<220||x>305||y<50||y>130)return null;const[s,d]=sd(x,y);return s<S0&&s>S1-.9&&d<w(s)&&d>e(s)?lev(s):null};
const Q=[[S0,w(S0)],[S1,w(S1)],[S1,e(S1)],[S0,e(S0)]].map(q=>bridgePt(...q)); // the opening
// the bridge's own roadway starts here, so the map's ground stops
const R=[[S0+.3,12.2],[S0+.3,-12.2],[3,-12.2],[3,12.2]].map(q=>bridgePt(...q)),ccw=Q=>Q.reduce((a,p,i)=>{const q=Q[(i+1)%4];return a+p[0]*q[1]-q[0]*p[1]},0)>0?Q:[...Q].reverse(),HOLES=[ccw(Q),ccw(R)];
export const rampHole=(x,y)=>{if(x<220||x>325||y<15||y>130)return false;const[s,d]=sd(x,y);return s<S0?s>S1&&d<w(s)+.05&&d>e(s)-.05:s<3&&Math.abs(d)<12.2};
export const rampNear=q=>{const X=q.map(p=>p[0]),Y=q.map(p=>p[1]);return Math.max(...X)>225&&Math.min(...X)<322&&Math.max(...Y)>15&&Math.min(...Y)<120};
// what is left of a triangle once the opening is taken out of it: convex pieces
export function rampCut(q){let L=[q];for(const C of HOLES)L=L.flatMap(p=>cut(p,C));return L}
function cut(q,C){if([0,1].some(k=>Math.max(...q.map(p=>p[k]))<Math.min(...C.map(p=>p[k]))||Math.min(...q.map(p=>p[k]))>Math.max(...C.map(p=>p[k]))))return[q];let P=q;const out=[];for(let i=0;i<4&&P.length>2;i++){const a=C[i],b=C[(i+1)%4],f=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),I=[],O=[];
    for(let j=0;j<P.length;j++){const p=P[j],r=P[(j+1)%P.length],u=f(p),v=f(r);(u>=0?I:O).push(p);if(u>=0!==v>=0){const t=u/(u-v),m=[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t];I.push(m);O.push(m)}}
    if(O.length>2)out.push(O);P=I}return out}
export function rampPlan(D,inst){const hit=(x,y,m=.3)=>{const[s,d]=sd(x,y);return s<S0+1&&s>S1-1&&d<w(s)+m&&d>e(s)-m};
  D.mk=D.mk.filter(([,c])=>{for(let i=0;i<c.length;i+=2){if(hit(c[i]/100,c[i+1]/100))return false;const[s,d]=sd(c[i]/100,c[i+1]/100);if(s>-16&&s<60&&Math.abs(d)<12.2)return false}return true});
  if(D.bike)D.bike=D.bike.filter(q=>{const[s,d]=sd(q[0],q[1]);return!(s>S1&&s<60&&Math.abs(d)<12.2&&(s>S0-2||d<w(s)+.6&&d>e(s)-.6))});
  for(const k in inst||{})if(Array.isArray(inst[k]))inst[k]=inst[k].filter(q=>typeof q[0]!=='number'||!hit(q[0],q[1],1.3))}
export function underpass(ctx){
  const{B}=ctx,set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f;B.emis=0};B.ao=1;B.sel(...bridgePt(-64,0),'hero');B.bake=false;
  const at=(s,d)=>bridgePt(s,d),quad=(P,n,ao)=>{const id=P.map((p,i)=>B.v(p[0],p[1],p[2],...n,n[2]>.5?p[0]:p[0]*TX+p[1]*TY,n[2]>.5?p[1]:p[2],0,0,ao?ao[i]:1)),a=P[0],b=P[1],c=P[2],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],k=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];for(let i=2;i<id.length;i++)k>0?B.tri(id[0],id[i-1],id[i]):B.tri(id[0],id[i],id[i-1])};
  const STEP=6,p3=(s,d,h)=>{const q=at(s,d);return[q[0],q[1],h]},sh=s=>1-.5*Math.min(1,(TOP-lev(s))/4.5),END=S1-26,lv=s=>s<S1?LOW+(s-S1)*.045:lev(s),ww=s=>w(Math.max(s,S1)),ee=s=>e(Math.max(s,S1));
  quad([p3(END,e(S1),LOW-1.3),p3(END,w(S1),LOW-1.3),p3(END,w(S1),13.72),p3(END,e(S1),13.72)],[TX,TY,0],[.05,.05,.05,.05]);
  for(let s=S0;s>END+.1;s-=STEP){const t=Math.max(s-STEP,s>S1?S1:END),In=s<=S1+.01,a=In?.13:sh(s),b=In?.08:sh(t),c=(ww(s)+ee(s))/2,c2=(ww(t)+ee(t))/2;
    set(MAT.ASPHALT,[74,75,78]);{const s9=s===S0?S0+.35:s;quad([p3(s9,ee(s),lv(s)),p3(s9,ww(s),lv(s)),p3(t,ww(t),lv(t)),p3(t,ee(t),lv(t))],[0,0,1],[a,a,b,b])}
    for(const k of[-1,1]){const f=k>0?ww:ee,n=[-k*NX,-k*NY,0];
      set(MAT.PLAIN,[196,194,186]);const top=In?13.72:TOP+1.02;quad([p3(s,f(s),lv(s)),p3(t,f(t),lv(t)),p3(t,f(t),In?top:Math.min(top,TOP)),p3(s,f(s),In?top:Math.min(top,TOP))],n,[a*.8,b*.8,In?b:1,In?a:1]);
      // a kerb strip against the wall
      set(MAT.GRANITE,[150,148,144]);quad([p3(s,f(s)-k*.34,lv(s)+.13),p3(s,f(s),lv(s)+.13),p3(t,f(t),lv(t)+.13),p3(t,f(t)-k*.34,lv(t)+.13)],[0,0,1],[a,a,b,b]);quad([p3(s,f(s)-k*.34,lv(s)),p3(t,f(t)-k*.34,lv(t)),p3(t,f(t)-k*.34,lv(t)+.13),p3(s,f(s)-k*.34,lv(s)+.13)],n,[a,b,b,a])}
    if(In){set(MAT.PLAIN,[150,150,146]);quad([p3(s,ee(s),13.72),p3(s,ww(s),13.72),p3(t,ww(t),13.72),p3(t,ee(t),13.72)],[0,0,-1],[.12,.12,.07,.07]);B.emis=150;B.m=MAT.PLAIN;B.c=[255,214,150];quad([p3(s-2,c-.12,13.68),p3(s-2,c+.12,13.68),p3(s-3.4,c2+.12,13.68),p3(s-3.4,c2-.12,13.68)],[0,0,-1]);B.emis=0}
    }
  // parapets of Portland stone with a coping, along both sides and across the portal
  const wall=(a,b)=>{const F=new Frame([a,b]);F.R=null;const n=Math.max(1,Math.round(F.L/7));for(let i=0;i<n;i++){const u=F.L*i/n,v=F.L*(i+1)/n;set(MAT.ASHLAR,[200,196,186]);B.box(F,u,v,TOP-.3,TOP+.92,0,T0,'f');set(MAT.PLAIN,[212,208,198]);B.box(F,u-.02,v+.02,TOP+.92,TOP+1.04,-.06,T0+.06,'ftblr')}
    ctx.colliders.push(['w',...a,...b])};
  // outward faces look at the road, so each wall is drawn from both sides
  for(const[a,b]of[[at(S0,w(S0)),at(S1,w(S1))],[at(S1,e(S1)),at(S0,e(S0))],[at(S1,w(S1)),at(S1,e(S1))]]){const F=new Frame([a,b]),m=F.at(F.L/2,1),[s,d]=sd(...m);const out=!(s<S0&&s>S1&&d<w(s)&&d>e(s));wall(...(out?[a,b]:[b,a]))}
  {const F=new Frame([at(S1,w(S1)),at(S1,e(S1))]);const q=F.at(F.L/2,1),inn=sd(...q)[0]>S1,G=inn?F:new Frame([at(S1,e(S1)),at(S1,w(S1))]);G.R=null;
    set(MAT.ASHLAR,[200,196,186]);B.box(G,0,G.L,13.72,TOP+.92,-.3,0,'fb');set(MAT.PLAIN,[190,186,176]);B.box(G,0,G.L,13.72,13.9,0,.08,'fbt');
    // the low-headroom board: yellow and black
    for(let i=0;i<10;i++){set(MAT.PLAIN,i%2?[24,24,24]:[232,190,40]);B.box(G,G.L*i/10,G.L*(i+1)/10,13.9,14.12,0,.05,'ftb')}}
  // inner faces of the parapets
  for(const k of[-1,1]){const f=k>0?w:e,n=[-k*NX,-k*NY,0];for(let s=S0;s>S1+.1;s-=STEP){const t=Math.max(s-STEP,S1);set(MAT.ASHLAR,[200,196,186]);quad([p3(s,f(s),TOP),p3(t,f(t),TOP),p3(t,f(t),TOP+.95),p3(s,f(s),TOP+.95)],n)}}
  {const a=at(S1-.8,w(S1)),b=at(S1-.8,e(S1));ctx.colliders.push(['w',...a,...b])}
}
