// Navigation: guided tour, walking with collision, free flight, WebXR. Plus the interface around them.
import{inPoly}from'./core.js?v=2b0547ed';
import{archOpen}from'./arch.js?v=2b0547ed';
import{marketOpen,marketIn}from'./market.js?v=2b0547ed';
import{savoyOpen}from'./savoy.js?v=2b0547ed';
import{courtOpen}from'./somerset.js?v=2b0547ed';
import{PATH as PATH1}from'./props.js?v=2b0547ed';
import{borough}from'./borough.js?v=2b0547ed';
import{PATH2,STOPS2,NAMES2,areaNav}from'./westminster.js?v=2b0547ed';
const PATH=[...PATH1,...PATH2];
import{handsUI}from'./hands.js?v=2b0547ed';
const DEG=Math.PI/180,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),un=(a,k=100)=>{const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i]/k,a[i+1]/k]);return r};
import{deck}from'./bridge.js?v=2b0547ed';
import{embankOpen}from'./embank.js?v=2b0547ed';
import{pane}from'./window.js?v=2b0547ed';
import{embstnOpen}from'./lm_embstn.js?v=2b0547ed';
const st={h:20};
const BOX=[-615,-1400,500,336],EYE=1.68;
// ---- the tour. node: x, y, eye height above ground, [stop index]
export const STOPS=[
  {n:'St Mary le Strand',at:[446,281],look:[401,266,27],t:'James Gibbs’s first church, finished in 1717. Traffic ran either side of it until this end of the Strand became a square for people on foot.'},
  {n:'Waterloo Bridge',at:[376.8, -19.6],look:[402.2,-149.7,8],r:46,t:'Five shallow spans of concrete faced in Portland stone, opened during the Second World War, with many women among its builders. The Eye and Westminster are upriver.'},
  {n:'Cellar Door',at:[241.6,164.4],look:[230.6,187.2,17],r:13,t:'A bar in what used to be a public lavatory under the pavement. The green glass shelter is only the top of the stairs.'},
  {n:'Strand Palace',at:[150,116.25],look:[131,118,20.5],r:9,t:'Open since 1909. The glittering Art Deco entrance it was given around 1930 is now in the collection of the V&A.'},
  {n:'The Strand',at:[126,102],look:[20,36,19],r:8,t:'The name is an old word for shore. Before the Embankment was built, the Thames came up much closer to this street.'},
  {n:'Savoy Court',at:[110,92.4],look:[125.5,60,20.3],r:8,t:'The Savoy keeps to the end of its own short street, where cars drive on the right. Count Peter of Savoy stands over the canopy in gilt.'},
  {n:'Market hall',at:[2,238],look:[-40,206,22],t:'Charles Fowler’s market opened in 1830. The iron and glass roofs over the two halls were added later in the century.'},
  {n:'St Paul’s, Covent Garden',at:[-38,213],look:[-60,208,20],t:'Inigo Jones’s barn-like church, known as the actors’ church. This grand portico is a false front. You go in from the other side.'},
  {n:'Over the rooftops',at:[24,146],look:[-130,-420,-10],t:'The river, the Eye and Westminster. The city runs on for about four kilometres, each building on its mapped footprint. Only small ones far off are left out.'},
  {n:'Nell Gwynne',at:[-27.2,66.2],look:[-20.6,55.8,20.2],r:10,t:'A small pub down Bull Inn Court, an alley you could easily walk past. It is named after the Drury Lane orange seller who became an actress and Charles II’s mistress.'},
  {n:'The Adelphi',at:[-6,19.6],look:[-27,17,21],r:9,t:'A theatre has stood here since 1806. Its star William Terriss was murdered at the stage door behind it in 1897, and his ghost is said to haunt the place.'},
  {n:'Charing Cross',at:[-186,-127.5],look:[-181,-158,23],r:13,t:'The cross in the forecourt is Victorian, a stand-in for the medieval one put up for Queen Eleanor.'},
  {n:'St Martin-in-the-Fields',at:[-326,-139],look:[-300,-106,40],t:'James Gibbs again, a few years on. The steeple rising straight out of the roof was copied all over America.'},
  {n:'National Gallery',at:[-379,-192],look:[-400,-118,19],t:'William Wilkins’s long, low front opened in 1838, and looks down over the square from its terrace.'},
  {n:'Nelson’s Column',at:[-393,-221],look:[-370,-227,30],t:'About fifty-two metres to the top of his hat, with Landseer’s four bronze lions at the foot.'},
  {n:'Whitehall',at:[-352,-262],look:[-262,-700,36],r:12,t:'Charles I on his horse, in the middle of the roundabout. Distances to London are measured from here. Big Ben is at the far end of the road.'},
  {n:'Above the square',at:[-344,-272],look:[-376,-160,12],t:'The whole of it from the air. The road ahead runs down Whitehall to Parliament.'},
  ...STOPS2];
const NAMES=[['STRAND','WC2',[[470,285],[232,163],[-4,22],[-200,-122],[-306,-212]]],['SOUTHAMPTON STREET','WC2',[[60,102],[22,160]]],['COVENT GARDEN','WC2',[[-45,205],[-60,235],[-10,290],[45,265],[25,205],[-5,190]]],['COVENT GARDEN MARKET','WC2',[[-28,212],[25,248]]],['ALDWYCH','WC2',[[251,205],[258,275]]],['LANCASTER PLACE','WC2',[[254,172],[244,140]]],['DUNCANNON STREET','WC2',[[-225,-131],[-305,-131]]],['ADELAIDE STREET','WC2',[[-230,-50],[-228,-118]]],['WILLIAM IV STREET','WC2',[[-135,-35],[-285,-37]]],['ST MARTIN’S PLACE','WC2',[[-335,-28],[-322,-112]]],['TRAFALGAR SQUARE','WC2',[[-440,-155],[-345,-140],[-352,-190],[-400,-205],[-372,-240]]],['CHARING CROSS','SW1',[[-350,-268]]],['NORTHUMBERLAND AVENUE','WC2',[[-305,-278]]],['COCKSPUR STREET','SW1',[[-440,-250]]],['CRAVEN STREET','WC2',[[-230,-225]]],...NAMES2];
const segD=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)};
export function ui(app){
  const{D,G,cam,rig,THREE,R}=app,raw=G.raw,onDeck=(x,y)=>deck(x,y,raw),GH=(x,y,h=st.h)=>onDeck(x,y)&&h<7?raw(x,y):app.GH(x,y,h),$=id=>document.getElementById(id),V3=THREE.Vector3;
  // ================= where you can stand
  const walk=D.walk.map(q=>un(q)),solid=D.hp.mk.map(q=>({q,p:un(q.p)})).filter(o=>!o.q.m&&ar(o.p)>14).map(o=>o.p),hall=walk.slice(1).find(h=>inPoly(h,-5,231));
  function ar(p){let A=0;p.forEach((a,i)=>{const n=p[(i+1)%p.length];A+=a[0]*n[1]-n[0]*a[1]});return Math.abs(A/2)}
  const circ=G.colliders.filter(c=>c[0]!=='w'),segs=G.colliders.filter(c=>c[0]==='w').map(c=>[[c[1],c[2]],[c[3],c[4]]]);
  // on the deck you stay between the parapets, as far as the South Bank; below it the Embankment is its own street
  const bridgeSide=(x,y)=>{const u=x-306.7,v=y-26.1,s=u*.4862-v*.8739,d=Math.abs(-u*.8739-v*.4862);if(st.h<7||s<-26||s>395||d>60)return undefined;return s>372?false:d<11.9?true:s>-20&&d<40?false:undefined};
  const an=(x,y)=>{const a=app.areaAt?.(x,y);return a?a.nav??=areaNav(a):null};
  // the district's other streets: every ring's edges in rows of 4 m, so a point is tested against the few that cross its row
  const W2=new Map();for(const w of D.walk2||[]){const p=un(w);p.forEach((a,i)=>{const b=p[(i+1)%p.length];if(a[1]!==b[1])for(let j=Math.floor(Math.min(a[1],b[1])/4);j<=Math.floor(Math.max(a[1],b[1])/4);j++)(W2.get(j)||W2.set(j,[]).get(j)).push(a[0],a[1],b[0],b[1])})}
  // this district's houses that reach over its edge: the pieces next door do not know of them
  const over=D.b.map(b=>{const p=un(b.p),X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return{p,a:Math.min(...X),b:Math.min(...Y),c:Math.max(...X),d:Math.max(...Y)}}).filter(o=>o.a<-560||o.b<-400||o.c>500||o.d>340);
  const beyond=(x,y)=>{x=clamp(x,-559.8,499.8);y=clamp(y,-399.8,339.8);let c=false;const r=W2.get(Math.floor(y/4));if(r)for(let i=0;i<r.length;i+=4)if(r[i+1]>y!==r[i+3]>y&&x<(r[i+2]-r[i])*(y-r[i+1])/(r[i+3]-r[i+1])+r[i])c=!c;return c};
  const open=(x,y)=>{const A=an(x,y);if(A)return A.open(x,y,st.h)&&!(x>-680&&x<620&&y>-520&&y<460&&over.some(o=>x>o.a&&x<o.c&&y>o.b&&y<o.d&&inPoly(o.p,x,y)));if(y<-400)return false;const q=bridgeSide(x,y);if(q!==undefined)return q;if(archOpen(x,y))return true;if(embstnOpen(x,y))return true;const eb=embankOpen(x,y);if(eb!==undefined)return eb;const c=courtOpen(x,y);if(c!==undefined)return c;const v=savoyOpen(x,y);if(v!==undefined)return v;const k=marketOpen(x,y);if(k!==undefined)return k;if(!inPoly(walk[0],x,y))return beyond(x,y);for(const h of walk.slice(1))if(inPoly(h,x,y)){if(h!==hall)return false;return!solid.some(s=>inPoly(s,x,y))}return true};
  const free=(x,y)=>{for(const[a,b]of[[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3]])if(!open(x+a,y+b))return false;const A=an(x,y);for(const c of A?A.circ(x,y):circ)if(Math.hypot(x-c[0],y-c[1])<c[2]+.25)return false;for(const s of A?A.segs(x,y,st.h):segs)if(segD(x,y,...s)<.32)return false;return true};
  // a piece of the city that is still on its way: hold the spot, and settle once it has come
  const wait=(x,y)=>app.areas?.find(a=>a.state>=0&&a.state<3&&x>a.box[0]&&x<a.box[2]&&y>a.box[1]&&y<a.box[3]);
  const near=(x,y,R=420)=>{if(wait(x,y))return[x,y];if(free(x,y))return[x,y];for(let r=.5;r<R;r=r*1.06+.4)for(let i=0;i<28;i++){const a=i*Math.PI/14+r,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r;if(free(X,Y))return[X,Y]}return R<420?null:[300,214]};
  // buildings as height blocks for free flight
  const cell=new Map(),CS=40;for(const b of D.b){const p=un(b.p);let a=1e9,c=1e9,d=-1e9,e=-1e9,X=0,Y=0;for(const q of p){a=Math.min(a,q[0]);c=Math.min(c,q[1]);d=Math.max(d,q[0]);e=Math.max(e,q[1]);X+=q[0]/p.length;Y+=q[1]/p.length}const o={p,top:GH(X,Y)+(b.h||14)+(b.hero||b.rf?1.2:3.4),mk:b.hero==='market'||b.hero==='nelson'};for(let i=Math.floor(a/CS);i<=Math.floor(d/CS);i++)for(let j=Math.floor(c/CS);j<=Math.floor(e/CS);j++){const k=i+','+j;(cell.get(k)||cell.set(k,[]).get(k)).push(o,...(b.up||[]).map(([h,q])=>({p:un(q),top:GH(X,Y)+h+1.2})))}}
  const roofAt=(x,y)=>{const A=an(x,y);if(A)return A.roofAt(x,y);let h=-1;for(const o of cell.get(Math.floor(x/CS)+','+Math.floor(y/CS))||[])if(!o.mk&&o.top>h&&inPoly(o.p,x,y))h=o.top;return h};
  // ================= tour spline, resampled every metre with a speed profile
  const PG=PATH.map(p=>{const g=p[3]?0:GH(p[0],p[1]);return[p[0],p[1],p[3]?0:p[2],g+p[2],p[3]||0]});
  const P=[],hs=[],AB=[];for(let i=0;i<PG.length-1;i++){const a=PG[Math.max(0,i-1)],b=PG[i],c=PG[i+1],d=PG[Math.min(PG.length-1,i+2)],K4=[0,1,2,3],L=Math.hypot(c[0]-b[0],c[1]-b[1],c[3]-b[3]),n=Math.max(2,Math.round(L)),fl=b[4]||c[4];const tn=(p,q,r)=>{const u=Math.hypot(q[0]-p[0],q[1]-p[1])||1e-3,v=Math.hypot(r[0]-q[0],r[1]-q[1])||1e-3;return K4.map(k=>((q[k]-p[k])/u*v+(r[k]-q[k])/v*u)/(u+v)*L)},m0=i?tn(a,b,c):K4.map(k=>c[k]-b[k]),m1=i<PG.length-2?tn(b,c,d):K4.map(k=>c[k]-b[k]);
    for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t,q=K4.map(k=>(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m0[k]+(-2*t3+3*t2)*c[k]+(t3-t2)*m1[k]);for(const k of[2,3])q[k]=clamp(q[k],Math.min(b[k],c[k]),Math.max(b[k],c[k]));P.push([q[0],q[1],q[2],q[3]]);hs.push(fl?q[3]:GH(q[0],q[1])+q[2]);AB.push(fl)}}{const e=PG[PG.length-1];P.push([e[0],e[1],e[2]]);hs.push(e[3]);AB.push(0)}
  const n=P.length;for(let k=0;k<3;k++){const c=hs.slice();for(let i=1;i<n-1;i++)hs[i]=(c[i-1]+c[i]*2+c[i+1])/4}
  const S=[0];for(let i=1;i<n;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],hs[i]-hs[i-1]));
  for(const s of STOPS){let b=0,bd=1e9;P.forEach((p,i)=>{const d=Math.hypot(p[0]-s.at[0],p[1]-s.at[1]);if(d<bd-.01){bd=d;b=i}});s.i=b;s.s=S[b]}STOPS[STOPS.length-1].i=n-1;STOPS[STOPS.length-1].s=S[n-1];
  const T=[0];for(let i=1;i<n;i++){let v=AB[i]===2?P[i][3]>30?11:5.5:AB[i]?8.5:P[i][2]>8?7.5:P[i][0]>247&&P[i][1]<160?7.5:5;for(const s of STOPS){const d=Math.abs(S[i]-s.s);v=Math.min(v,.45+d*.45)}T.push(T[i-1]+(S[i]-S[i-1])/v)}const TT=T[n-1];STOPS.forEach(s=>s.t0=T[s.i]);
  const ease=x=>x*x*(3-2*x);
  function pose0(t){let a=0,b=n-1;t=clamp(t,0,TT);while(b-a>1){const m=(a+b)>>1;T[m]<=t?a=m:b=m}const f=(t-T[a])/(T[b]-T[a]||1),mix=(u,v)=>u+(v-u)*f,x=mix(P[a][0],P[b][0]),y=mix(P[a][1],P[b][1]),h=mix(hs[a],hs[b]),s=mix(S[a],S[b]);
    // look ahead, easing onto each stop's subject and off again
    let k=a;while(k<n-1&&S[k]<s+11)k++;const kf=k===n-1?1:clamp((s+11-S[k-1])/(S[k]-S[k-1]||1),0,1),q=k===n-1?[P[k][0]+(P[k][0]-P[k-8][0]),P[k][1]+(P[k][1]-P[k-8][1])]:[mix2(P[k-1][0],P[k][0],kf),mix2(P[k-1][1],P[k][1],kf)];let dx=q[0]-x,dy=q[1]-y,dh=(k===n-1?h:mix2(hs[k-1],hs[k],kf))-h;let l=Math.hypot(dx,dy,dh)||1;dx/=l;dy/=l;dh=dh/l*.5+.045;
    for(const o of STOPS){const w=ease(clamp(1-Math.abs(s-o.s)/(o.r||17),0,1));if(w<=0)continue;let ux=o.look[0]-x,uy=o.look[1]-y,uh=o.look[2]-h;const m=Math.hypot(ux,uy,uh);const back=dx*ux+dy*uy<-.6*m;dx=dx*(1-w)+ux/m*w+(back?-uy/m*w*(1-w):0);dy=dy*(1-w)+uy/m*w+(back?ux/m*w*(1-w):0);dh=dh*(1-w)+uh/m*w}
    return{x,y,h,yaw:Math.atan2(dx,dy),pitch:Math.atan2(dh,Math.hypot(dx,dy)),s,i:a}}
  const mix2=(u,v,f)=>u+(v-u)*f;
  // The ride is sampled ten times a second and low-passed, then read back through a cubic, so the camera has no corners in position or heading.
  const CD=.1,CN=Math.ceil(TT/CD)+1,CV=[0,1,2,3,4,5].map(()=>new Float64Array(CN));{let y0=0;for(let i=0;i<CN;i++){const p=pose0(i*CD);y0=i?y0+Math.atan2(Math.sin(p.yaw-y0),Math.cos(p.yaw-y0)):p.yaw;[p.x,p.y,p.h,y0,p.pitch,p.s].forEach((v,k)=>CV[k][i]=v)}
    const box=(A,r)=>{const o=new Float64Array(CN);let s=0;const g=i=>A[clamp(i,0,CN-1)];for(let i=-r;i<=r;i++)s+=g(i);for(let i=0;i<CN;i++){o[i]=s/(2*r+1);s+=g(i+r+1)-g(i-r)}return o};
    for(const[k,r]of[[0,3],[1,3],[2,5],[3,11],[4,11]])for(let j=0;j<3;j++)CV[k]=box(CV[k],r)}
  function pose(t){const f=clamp(t/CD,0,CN-1.0001),i=f|0,u=f-i,c=k=>{const A=CV[k],a=A[Math.max(0,i-1)],b=A[i],d=A[i+1],e=A[Math.min(CN-1,i+2)];return b+.5*u*(d-a+u*(2*a-5*b+4*d-e+u*(3*(b-d)+e-a)))};const s=CV[5][i]+(CV[5][i+1]-CV[5][i])*u;let a=0,b=n-1;while(b-a>1){const m=(a+b)>>1;S[m]<=s?a=m:b=m}return{x:c(0),y:c(1),h:c(2),yaw:c(3),pitch:c(4),s,i:a}}
  // ================= state
  Object.assign(st,{mode:'tour',play:false,t:0,x:0,y:0,h:0,yaw:0,pitch:0,vx:0,vy:0,vh:0,ox:0,op:0,rate:1,vrYaw:0,idle:0,rx:0,ry:0,auto:false});app.nav=st;
  const keys=new Set(),stick={x:0,y:0,on:false};let vr=false,pg=false,drag=null,lift=0;const pad={x:0,y:0,t:0,u:0,p:0,q:0};
  // vr: standing in it. pg: the page itself in stereo, where everything but the drawing runs as it does on a desktop
  function put(){if(pg){win.look(st.x,st.h,-st.y,clamp(st.pitch+st.op,-1.45,1.45),st.yaw+st.ox);return}if(vr){st.fl=st.h+lift;rig.position.set(st.x,st.fl,-st.y);rig.rotation.y=-st.vrYaw;return}cam.position.set(st.x,st.h,-st.y);cam.rotation.order='YXZ';cam.rotation.set(clamp(st.pitch+st.op,-1.45,1.45),-(st.yaw+st.ox),0)}
  const curStop=()=>{let b=0,bd=1e9;STOPS.forEach((s,i)=>{const d=st.mode==='tour'?Math.abs(st.t-s.t0)*2.5:Math.hypot(st.x-s.at[0],st.y-s.at[1]);if(d<bd){bd=d;b=i}});return[b,bd]};
  function setMode(m){if(m===st.mode)return;if(st.mode==='tour'){st.yaw+=st.ox;st.pitch+=st.op;st.ox=st.op=0;st.play=false}st.mode=m;st.vx=st.vy=st.vh=0;
    if(m==='walk'){[st.x,st.y]=near(st.x,st.y)}if(m==='fly'){const r=roofAt(st.x,st.y);st.h=Math.max(st.h,GH(st.x,st.y)+2,r+1)}if(m==='tour'){let b=0,bd=1e9;P.forEach((p,i)=>{const d=Math.hypot(p[0]-st.x,p[1]-st.y);if(d<bd){bd=d;b=i}});st.t=T[b]>=TT-1?0:T[b];st.play=true}sync()}
  function go(i){const s=STOPS[i];if(wait(...s.at))note('Building this part of the city. One moment.');if(st.mode==='tour'){st.t=s.t0;st.play=true;if(vr)st.vrYaw+=wrap(pose(st.t).yaw-headYaw())}else{const p=pose(s.t0);st.x=p.x;st.y=p.y;st.h=p.h;st.yaw=p.yaw;st.pitch=p.pitch;if(vr){st.vrYaw+=wrap(p.yaw-headYaw());st.h-=EYE}if(st.mode==='walk')[st.x,st.y]=near(st.x,st.y);st.vx=st.vy=0}sync()}
  function jump(x,y){if(wait(x,y))note('Building this part of the city. One moment.');if(st.mode==='tour')setMode('walk');st.x=clamp(x,BOX[0],BOX[2]);st.y=clamp(y,BOX[1],BOX[3]);if(st.mode==='walk')[st.x,st.y]=near(st.x,st.y);else st.h=Math.max(st.h,GH(st.x,st.y)+2,roofAt(st.x,st.y)+1)}
  const expo=()=>{const v=app.vis(st.x+Math.sin(st.yaw)*7,st.y+Math.cos(st.yaw)*7),up=clamp((st.h-GH(st.x,st.y)-6)/16,0,1),g=(1-up)*(1-ease(clamp((v-.10)/.42,0,1))),L=app.LOOK[app.look],hall=(1-up)*(marketIn(st.x,st.y,8)?1.4:1),dim=(1-up)*ease(clamp((13-segD(st.x,st.y,[-24,63],[-5,41.5]))/11,0,1)),t=L.exp*Math.max(1,hall)*(1+g*(L.night===1?.15:.85))*(1+dim*(L.night===1?.35:1.15));return t};
  app.view=(x,y,e,yaw,pitch,fov=66)=>{st.mode='fly';st.x=x;st.y=y;st.h=GH(x,y)+e;st.yaw=yaw*DEG;st.pitch=pitch*DEG;st.ox=st.op=0;cam.fov=fov;put();cam.updateProjectionMatrix();cam.updateMatrixWorld(true);if(app.vis)app.U.uExp.value=expo()};
  app.tourAt=t=>{st.mode='tour';st.t=t*TT;st.play=false;tour(0);put();cam.updateMatrixWorld(true);sync()};app.TT=TT;app.free=free;app.roofAt=roofAt;app.move=move;app.pose=pose;app.near=near;app.setMode=setMode;app.go=go;app.jump=jump;
  // ================= motion
  function tour(dt){if(st.play&&!drag){st.t+=dt*st.rate*(vr?.7:1);if(st.t>=TT){st.t=TT;st.play=false;sync()}}const p=pose(st.t);st.x=p.x+(vr?st.rx:0);st.y=p.y+(vr?st.ry:0);st.h=vr?p.h-EYE:p.h;if(!vr){st.yaw=p.yaw;st.pitch=p.pitch;if(!drag&&st.play){st.idle+=dt;if(st.idle>1.6){const k=Math.exp(-dt*1.3);st.ox*=k;st.op*=k}}}}
  // the lowest a flyer can be over a spot
  const low=(x,y,h)=>onDeck(x,y)?h>7.4?15.2:raw(x,y)+.6:GH(x,y)+.6;
  function move(dt,f,s,u,run,yaw,pitch,top=0){const walk=st.mode==='walk',v=top||(walk?(run?7.5:2.7):(run?46:13));let fx=Math.sin(yaw),fy=Math.cos(yaw),fh=0;if(!walk){fh=Math.sin(pitch);fx*=Math.cos(pitch);fy*=Math.cos(pitch)}
    const l=Math.max(1,Math.hypot(f,s)),tx=(fx*f+Math.cos(yaw)*s)/l*v,ty=(fy*f-Math.sin(yaw)*s)/l*v,th=walk?0:(fh*f/l+u)*v,k=1-Math.exp(-dt*(walk?11:top?8:5));st.vx+=(tx-st.vx)*k;st.vy+=(ty-st.vy)*k;st.vh+=(th-st.vh)*k;
    if(walk){const L=Math.hypot(st.vx,st.vy)*dt,m=Math.max(1,Math.ceil(L/.15));for(let i=0;i<m;i++){const dx=st.vx*dt/m,dy=st.vy*dt/m;if(free(st.x+dx,st.y+dy)){st.x+=dx;st.y+=dy;continue}
        // slide: try headings either side of the blocked one
        let ok=false;for(const a of[.35,-.35,.7,-.7,1.05,-1.05,1.35,-1.35]){const c=Math.cos(a),q=Math.sin(a),X=dx*c-dy*q,Y=dx*q+dy*c;if(free(st.x+X*c,st.y+Y*c)){st.x+=X*c;st.y+=Y*c;ok=true;break}}if(!ok){st.vx=st.vy=0;break}}
      const g=GH(st.x,st.y)+(vr?0:EYE);st.h+=(g-st.h)*(1-Math.exp(-dt*12))}
    else for(let n=clamp(Math.ceil(Math.hypot(st.vx,st.vy,st.vh)*dt/.6),1,14),i=0,d=dt/n;i<n;i++){const x=clamp(st.x+st.vx*d,BOX[0],BOX[2]),y=clamp(st.y+st.vy*d,BOX[1],BOX[3]);let h=clamp(st.h+st.vh*d,0,170);const core=(X,Y,H)=>onDeck(X,Y)?H<raw(X,Y)+.6||H>7.4&&H<15.2:H<Math.max(GH(X,Y)+.6,roofAt(X,Y)),edge=(X,Y,H)=>[[.9,0],[-.9,0],[0,.9],[0,-.9]].some(([a,b])=>H<roofAt(X+a,Y+b)),tight=edge(st.x,st.y,st.h);
      // ground that is only a little higher than you lifts you over it, so you can start from the street and skim along it
      {const g=low(x,y,h);if(h<g&&g-st.h<.75){h=g+.005;if(st.vh<0)st.vh=0}}
      // keep an arm's length off the walls, unless already closer than that
      const hit=(X,Y,H)=>core(X,Y,H)||!tight&&edge(X,Y,H);
      if(!hit(x,y,h)){st.x=x;st.y=y;st.h=h}else if(!hit(x,y,st.h)){st.x=x;st.y=y;st.vh=0}else if(!hit(x,st.y,h)){st.x=x;st.h=h}else if(!hit(st.x,y,h)){st.y=y;st.h=h}else if(!hit(st.x,st.y,h))st.h=h;else st.vx=st.vy=st.vh=0}}
  const K=(...a)=>a.some(k=>keys.has(k))?1:0;let mapT=0,slow=0,warm=0;
  app.step=(dt,fr)=>{let grounded=null;
    if(vr){grounded=settle(dt);xr(dt)}else{if(pg)paged(dt);const f=K('KeyW','ArrowUp')-K('KeyS','ArrowDown')-stick.y-pad.y+wheel(),s=K('KeyD')-K('KeyA')+stick.x+pad.x,u=K('KeyE','Space')-K('KeyQ','KeyC')+pad.u,t=K('ArrowRight')-K('ArrowLeft')+pad.t;if(t){if(st.mode==='tour'){st.ox+=t*dt*1.5;st.idle=0}else st.yaw+=t*dt*1.5}if(pad.p){if(st.mode==='tour'){st.op=clamp(st.op+pad.p*dt,-1.2,1.2);st.idle=0}else st.pitch=clamp(st.pitch+pad.p*dt*1.1,-1.45,1.45)}
      if(st.mode==='tour'){if(Math.abs(f)>.05||Math.abs(s)>.05||pad.q>.2)setMode(pad.q||st.h-GH(st.x,st.y)>4?'fly':'walk');else tour(dt)}if(st.mode!=='tour')move(dt,f,s,st.mode==='fly'?u:0,K('ShiftLeft','ShiftRight'),st.yaw,st.pitch,pad.q?(st.mode==='walk'?11:80):0)}
    put();grounded?.();mapT-=dt;if(mapT<0){mapT=vr?.5:pg?.2:.08;if(!vr||hz.busy())hud();if(pg&&win.on)win.draw()}if(pg&&win.on)win.nubs();
    // eyes adapt: open up in shaded streets
    if(app.vis){const t=expo();const jd=app.ax===undefined?99:Math.hypot(st.x-app.ax,st.y-app.ay);app.ax=st.x;app.ay=st.y;app.ad=app.ad&&app.al===app.look&&jd<12?app.ad+(t-app.ad)*(1-Math.exp(-dt*1.4)):t;app.al=app.look;app.U.uExp.value=app.ad*(blink?.015+.985*Math.max(1-ease(clamp(blink/.18,0,1)),ease(clamp((blink-.24)/.28,0,1))):1)}
    // hold a smooth frame rate by trading internal resolution
    if(!app.LOW&&!vr&&!pg&&document.visibilityState==='visible'){warm+=dt;if(warm>4){if(app.fps<42)slow+=dt;else slow=Math.max(0,slow-dt*.5);if(slow>2.5&&(app.scale||1.5)>.7){app.scale=(app.scale||Math.min(1.5,devicePixelRatio||1))*.8;slow=0;warm=2;app.post()}}}};
  let wv=0;function wheel(){wv*=.88;return Math.abs(wv)<.02?0:wv}
  // ================= pointer: drag grabs the world
  const cv=$('c');const sens=()=>pg?win.rad():cam.fov*DEG/innerHeight*1.15;
  const look=(dx,dy)=>{const k=sens();if(st.mode==='tour'){st.ox-=dx*k;st.op=clamp(st.op+dy*k,-1.2,1.2);st.idle=0}else{st.yaw-=dx*k;st.pitch=clamp(st.pitch+dy*k,-1.45,1.45)}};
  const hold=(el,e)=>{if(e.isTrusted)el.setPointerCapture(e.pointerId)};
  const jz=$('joy'),jn=$('nub');let jid=null,jo=null,pts=new Map(),pd=0;
  cv.addEventListener('pointerdown',e=>{hold(cv,e);$('hint').classList.add('off');pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}drag=true;document.body.classList.add('drag')});
  cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(pts.size===1)look(dx,dy);else if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);wv=clamp(wv+(d-pd)*.03,-2,2);pd=d;look(dx/2,dy/2)}});
  const up=e=>{pts.delete(e.pointerId);if(!pts.size){drag=null;document.body.classList.remove('drag')}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();if(st.mode==='tour'){st.t=clamp(st.t+e.deltaY*.02,0,TT)}else wv=clamp(wv-e.deltaY*.004,-2.2,2.2)},{passive:false});
  const js=e=>{const r=44,dx=e.clientX-jo[0],dy=e.clientY-jo[1],l=Math.max(1,Math.hypot(dx,dy)/r);stick.x=dx/l/r;stick.y=dy/l/r;jn.style.transform=`translate(${dx/l}px,${dy/l}px)`};
  jz.addEventListener('pointerdown',e=>{e.preventDefault();hold(jz,e);jid=e.pointerId;const b=jz.getBoundingClientRect();jo=[b.left+b.width/2,b.top+b.height/2];js(e)});jz.addEventListener('pointermove',e=>{if(e.pointerId===jid)js(e)});const ju=()=>{jid=null;stick.x=stick.y=0;jn.style.transform=''};jz.addEventListener('pointerup',ju);jz.addEventListener('pointercancel',ju);
  const coarse=matchMedia('(pointer:coarse)').matches;if(coarse)document.body.classList.add('touch');
  addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const c=e.code;if(/^(Arrow|Space)/.test(c)&&e.target.tagName!=='BUTTON'||c==='Space'&&e.target.tagName==='BUTTON'&&st.mode!=='tour'){e.preventDefault()}if(e.target.tagName==='INPUT'&&/^Arrow/.test(c))return;if(!e.repeat){if(c==='Space'&&st.mode==='tour'&&e.target.tagName!=='BUTTON')toggle();if(c==='KeyH')document.body.classList.toggle('bare');if(c==='Digit1')setMode('tour');if(c==='Digit2')setMode('walk');if(c==='Digit3')setMode('fly');if(c==='KeyL')nextLook();if(c==='Slash'||c==='Escape')$('help').hidden=c==='Escape'||!$('help').hidden}keys.add(c)});
  addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
  const toggle=()=>{if(st.t>=TT-.05)st.t=0;st.play=!st.play;sync()};
  // ================= interface
  const chips=$('chips');STOPS.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.n;b.onclick=()=>go(i);chips.append(b);s.el=b;const t=document.createElement('i');t.style.left=s.t0/TT*100+'%';$('ticks').append(t)});
  const ms=[...document.querySelectorAll('#modes button')],ls=[...document.querySelectorAll('#looks button')];ms.forEach(b=>b.onclick=()=>setMode(b.dataset.m));ls.forEach(b=>b.onclick=()=>app.setLook(b.dataset.l));
  const nextLook=()=>{const k=Object.keys(app.LOOK);app.setLook(k[(k.indexOf(app.look)+1)%k.length])};app.onLook=k=>{ls.forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===k));if(vr)wrist()};app.onLook(app.look);
  const sc=$('scrub');sc.addEventListener('input',()=>{if(st.mode!=='tour')setMode('tour');st.play=false;st.t=sc.value/1000*TT;st.ox=st.op=0;sync()});$('play').onclick=()=>st.mode==='tour'?toggle():setMode('tour');$('rate').onclick=()=>{st.rate=st.rate===1?2:st.rate===2?.5:1;$('rate').textContent=(st.rate===.5?'½':st.rate)+'×'};
  $('hb').onclick=()=>$('help').hidden=!$('help').hidden;$('hc').onclick=()=>$('help').hidden=true;$('fs').onclick=()=>{const d=document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen?.().catch(()=>note('Full screen isn’t allowed in this window.'))};
  let nt;function note(t){const e=$('note');e.textContent=t;e.classList.add('on');clearTimeout(nt);nt=setTimeout(()=>e.classList.remove('on'),5200)}app.note=note;
  function sync(){ms.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===st.mode));document.body.dataset.mode=st.mode;const p=$('play');p.setAttribute('aria-label',st.play?'Pause tour':'Play tour');p.classList.toggle('pause',st.play)}
  // ---- map
  const mc=$('map'),MW=248,MH=168,dpr=Math.min(2,devicePixelRatio||1),B0=[-486,-336,506,336],B=[...B0];mc.width=MW*dpr;mc.height=MH*dpr;const mx=x=>(x-B[0])/(B[2]-B[0])*MW,my=y=>(B[3]-y)/(B[3]-B[1])*MH,base=document.createElement('canvas');base.width=mc.width;base.height=mc.height;
  {const c=base.getContext('2d');c.scale(dpr,dpr);c.fillStyle='#23262b';c.fillRect(0,0,MW,MH);const poly=p=>{p.forEach((q,i)=>i?c.lineTo(mx(q[0]),my(q[1])):c.moveTo(mx(q[0]),my(q[1])));c.closePath()};c.fillStyle='#3b3f45';for(const p of D.road){c.beginPath();for(const q of p)poly(un(q));c.fill('evenodd')}
    c.fillStyle='rgba(243,238,222,.30)';c.beginPath();walk.forEach(poly);c.fill('evenodd');for(const b of D.b){c.fillStyle=b.hero?'#e9dfc4':'#6a6d70';c.beginPath();poly(un(b.p));c.fill()}c.strokeStyle='#e2262d';c.lineWidth=1.3;c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(mx(p[0]),my(p[1])):c.moveTo(mx(p[0]),my(p[1])));c.stroke()}
  // south of the square the map follows you, over a plan drawn when that piece arrives
  const MS=.62,plan=a=>{const D=a.D,[x0,y0,x1,y1]=a.box,k=MS*dpr,cv=document.createElement('canvas');cv.width=Math.ceil((x1-x0)*k);cv.height=Math.ceil((y1-y0)*k);const c=cv.getContext('2d'),X=v=>(v-x0)*k,Y=v=>(y1-v)*k,ring=p=>{p.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.closePath()};c.fillStyle='#3b3f45';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='rgba(243,238,222,.30)';c.beginPath();for(const w of D.walk)ring(un(w));c.fill('evenodd');c.fillStyle='#2b2f35';for(const r of D.road)for(const q of(Array.isArray(r[0])?[r]:[[r]])){c.beginPath();for(const z of q)ring(un(z));c.fill('evenodd')}for(const b of D.b){c.fillStyle='#a19c8e';c.beginPath();ring(un(b.p));c.fill()}a.plan=cv};
  app.onArea=a=>{plan(a);const inA=st.x>a.box[0]&&st.x<a.box[2]&&st.y>a.box[1]&&st.y<a.box[3];if(!inA||st.mode==='tour')return;if(st.mode==='walk'){[st.x,st.y]=near(st.x,st.y);st.h=GH(st.x,st.y)+(vr?0:EYE);if(st.face){st.yaw=Math.atan2(st.face[0]-st.x,st.face[1]-st.y);st.face=null}}else st.h=Math.max(st.h,GH(st.x,st.y)+2,roofAt(st.x,st.y)+1)};
  function back(){const far=st.y<-318||st.x<-560||st.y>345||st.x>520;if(!far){B.splice(0,4,...B0);c2.drawImage(base,0,0);return}const w=MW/MS,h=MH/MS,cx=st.x,cy=st.y;B.splice(0,4,cx-w/2,cy-h/2,cx+w/2,cy+h/2);c2.fillStyle='#23262b';c2.fillRect(0,0,mc.width,mc.height);const s0=MW*dpr/w;BO?.under(c2,B,s0);for(const a of app.areas||[])if(a.plan)c2.drawImage(a.plan,(a.box[0]-B[0])*s0,(B[3]-a.box[3])*s0);const sx=(B0[2]-B0[0])/base.width;c2.drawImage(base,(B0[0]-B[0])*s0,(B[3]-B0[3])*s0,base.width*sx*s0,base.height*(B0[3]-B0[1])/base.height*s0);
    c2.save();c2.scale(dpr,dpr);c2.strokeStyle='#e2262d';c2.lineWidth=1.3;c2.lineJoin='round';c2.beginPath();let on=0;for(let i=0;i<P.length;i+=4){const p=P[i];if(p[1]>-260){on=0;continue}on++?c2.lineTo(mx(p[0]),my(p[1])):c2.moveTo(mx(p[0]),my(p[1]))}c2.stroke();c2.restore()}
  mc.addEventListener('click',e=>{const r=mc.getBoundingClientRect(),x=B[0]+(e.clientX-r.left)/r.width*(B[2]-B[0]),y=B[3]-(e.clientY-r.top)/r.height*(B[3]-B[1]);jump(x,y)});
  const c2=mc.getContext('2d');let lastN='',lastS=-2;
  function hud(){c2.setTransform(1,0,0,1,0,0);back();c2.scale(dpr,dpr);STOPS.forEach((s,i)=>{c2.fillStyle=i===lastS?'#fff':'#e2262d';c2.beginPath();c2.arc(mx(s.at[0]),my(s.at[1]),i===lastS?3:2,0,7);c2.fill()});
    const yaw=vr?headYaw():st.yaw+st.ox;c2.save();c2.translate(mx(st.x),my(st.y));c2.rotate(yaw);c2.fillStyle='rgba(255,255,255,.26)';c2.beginPath();c2.moveTo(0,0);c2.arc(0,0,26,-Math.PI/2-.55,-Math.PI/2+.55);c2.fill();c2.fillStyle='#fff';c2.strokeStyle='#14161a';c2.lineWidth=1.4;c2.beginPath();c2.moveTo(0,-7);c2.lineTo(5,5.5);c2.lineTo(0,2.6);c2.lineTo(-5,5.5);c2.closePath();c2.stroke();c2.fill();c2.restore();
    let bn=NAMES[0],bd=1e9;const wide=BO&&!(st.x>-560&&st.x<500&&st.y>-400&&st.y<345||st.x>-620&&st.x<130&&st.y>-1310&&st.y<-390);if(wide)bn=BO.nameAt(st.x,st.y)||['WESTMINSTER',''];else for(const m of NAMES){const l=m[2];for(let i=0;i<Math.max(1,l.length-1);i++){const d=segD(st.x,st.y,l[i],l[Math.min(i+1,l.length-1)]);if(d<bd){bd=d;bn=m}}}const N=bn[0]+'|'+bn[1];if(N!==lastN){lastN=N;$('nm').textContent=bn[0];$('pc').textContent=bn[1];wrist()}
    BO?.draw();const alt=Math.max(0,st.h-GH(st.x,st.y));$('alt').textContent=alt>4?Math.round(alt)+' m up':'';
    const[i,d]=curStop(),k=d<(st.mode==='tour'?22:26)?i:-1;if(k!==lastS){lastS=k;STOPS.forEach((s,j)=>s.el.setAttribute('aria-current',j===k));const c=$('cap');if(k>=0){$('ct').textContent=STOPS[k].n;$('cp').textContent=STOPS[k].t;const e=STOPS[k].el;chips.scrollTo({left:e.offsetLeft-chips.clientWidth/2+e.clientWidth/2,behavior:pg?'instant':'smooth'})}c.classList.toggle('on',k>=0);wrist()}
    if(document.activeElement!==sc||st.play)sc.value=st.t/TT*1000;sc.style.setProperty('--p',st.t/TT*100+'%');const f=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');$('tm').textContent=f(st.t)+' / '+f(TT)}
  // the rest of the borough, once the first piece is up
  let BO=null;const built=(x,y)=>x>-560&&x<500&&y>-400&&y<345||app.areas?.some(a=>a.state>=0&&x>=a.box[0]&&x<a.box[2]&&y>=a.box[1]&&y<a.box[3]);const wide=()=>borough({app,st,$,fetchText:app.text,go:p=>{const[n,x,y,lx,ly,lh]=p;if(!built(x,y)){setMode('fly');jump(x,y);st.h=Math.max(st.h,GH(x,y)+60);st.pitch=-.25;return}if(st.mode==='tour'||n&&st.mode==='fly')setMode('walk');jump(x,y);if(lx!==undefined){const a=()=>{st.yaw=Math.atan2(lx-st.x,ly-st.y);const d=Math.hypot(lx-st.x,ly-st.y);st.pitch=clamp(Math.atan2(lh-EYE,d)*.6,-.2,.5);st.ox=st.op=0};a();st.face=[lx,ly,lh]}}}).then(b=>{if(!b)return;BO=app.borough=b;const r=b.ring;BOX[0]=Math.min(BOX[0],r[0]);BOX[1]=Math.min(BOX[1],r[1]);BOX[2]=Math.max(BOX[2],r[2]);BOX[3]=Math.max(BOX[3],r[3])});setTimeout(wide,400);
  // ================= WebXR
  const head=new V3(),hq=new THREE.Quaternion();
  const win=pane({THREE,rig,cam,R});app.win=win;
  const headYaw=()=>{cam.getWorldQuaternion(hq);head.set(0,0,-1).applyQuaternion(hq);return Math.atan2(head.x,-head.z)};
  const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));let cool=0,snap=0,blink=0,hz=null;const was={};
  // where the head stands relative to the play space, on the map. People walk about their rooms, so collisions and arrivals go by the head
  const hoff=()=>{const k=Math.cos(st.vrYaw),s=Math.sin(st.vrYaw),p=cam.position,x=p.x,z=p.z;return[x*k-z*s,-(x*s+z*k)]};
  const asHead=f=>{if(!vr)return f();let a=hoff();st.x+=a[0];st.y+=a[1];f();a=hoff();st.x-=a[0];st.y-=a[1];st.rx=-a[0];st.ry=-a[1]};
  const vMode=m=>{level(true);if(m===st.mode)return;st.auto=false;asHead(()=>setMode(m));if(m==='tour'){st.play=true;st.vrYaw+=wrap(pose(st.t).yaw-headYaw());asHead(()=>{})}if(m==='walk')st.h=GH(st.x,st.y);wrist()};
  const wrist=()=>hz?.draw();
  // The headset's floor can't be trusted: it shifts when someone recentres, sits down or hands it to a child. Whoever wears it, keep their
  // eyes at standing height. Small differences stay as they are; a big one is corrected under a blink once it has lasted, or when a mode is chosen
  let off=0,floorT=0,lh=null,rs=null,moved=false,hang=0;
  // ---- the page in stereo
  function paged(dt){watch();if(hang>0&&--hang===0||win.on&&moved){moved=false;win.place();win.show(true)}pad.x=pad.y=pad.t=pad.u=pad.p=pad.q=0;const z=v=>Math.abs(v)<.18?0:v;for(const i of R.xr.getSession()?.inputSources??[]){const g=i.gamepad;if(!g||i.hand)continue;const X=z(g.axes[2]??0),Y=z(g.axes[3]??0);if(i.handedness==='left'){pad.x=X;pad.y=Y}else{pad.t=X;pad.u=-Y}}if(win.on){hz.page(dt);const m=hz.sticks.get(0),l=hz.sticks.get(1);if(m[2]){pad.x=m[0];pad.y=m[1];pad.q=m[2]}if(l[2]){pad.t=l[0]*1.2;pad.p=l[1]*1.2}}}
  const buttons=()=>{document.body.classList.toggle('touch',pg||coarse);wb.textContent=pg?'Leave 3D':'View in 3D';vb.textContent=pg?'Step inside':ok?'Enter VR':'VR';$('fs').hidden=pg};
  // from the page to standing in it, and back, at the same spot and facing the same way
  function goIn(){/* always arrive hovering and still, whatever was running on the page */if(st.mode!=='fly')setMode('fly');st.play=st.auto=false;st.vx=st.vy=st.vh=0;const y=st.yaw+st.ox;pg=false;win.show(false);vr=true;st.ox=st.op=0;st.rx=st.ry=0;lift=off=floorT=0;lh=null;moved=false;st.h-=EYE;
    st.vrYaw=y;rig.rotation.set(0,-y,0);rig.updateMatrixWorld(true);st.vrYaw+=wrap(y-headYaw());const a=hoff();st.x-=a[0];st.y-=a[1];level(true);R.xr.setFoveation(1);hz.recentre();buttons();wrist()}
  function goOut(){st.yaw=headYaw();st.pitch=st.ox=st.op=0;const a=hoff();if(st.mode!=='tour'){st.x+=a[0];st.y+=a[1];if(st.mode==='walk'){[st.x,st.y]=near(st.x,st.y);st.h=GH(st.x,st.y)+EYE}else st.h+=EYE}st.vx=st.vy=st.vh=0;st.auto=false;lift=0;vr=false}
  function toPage(){goOut();pg=true;moved=false;win.place();win.show(true);R.xr.setFoveation(.2);buttons()}
  function level(now){const d=cam.position.y+lift-EYE;if(!vr||Math.abs(d)<(now?.27:.42))return;lift=EYE-cam.position.y;if(Math.abs(lift)<.12)lift=0;floorT=0}
  const watch=()=>{const r=R.xr.getReferenceSpace();if(r&&r!==rs){rs=r;r.addEventListener?.('reset',()=>{moved=true})}};
  function settle(dt){const p=cam.position;watch();
    // the play space jumped (recentred, or worn by someone else): stay where you were and look the same way
    const hw=()=>{const a=hoff();return[st.x+a[0],st.y+a[1],headYaw()]};if(lh&&(moved||Math.hypot(p.x-lh[3],p.z-lh[4])>.4)){moved=false;rig.rotation.y=-st.vrYaw;cam.updateMatrixWorld(true);st.vrYaw+=wrap(lh[2]-headYaw());rig.rotation.y=-st.vrYaw;rig.updateMatrixWorld(true);const a=hoff();if(st.mode==='tour'){st.rx=-a[0];st.ry=-a[1]}else{st.x=lh[0]-a[0];st.y=lh[1]-a[1]}hz.recentre();level(true)}
    const d=Math.abs(p.y+lift-EYE);floorT=d>.42?floorT+dt:0;if(floorT>1.4&&!off){off=1;hz.blink(()=>{level();off=0})}
    // on the tour you may lean and step about, but the route carries you with it
    if(st.mode==='tour'){const a=hoff(),x=a[0]+st.rx,y=a[1]+st.ry,l=Math.hypot(x,y),m=.55;if(l>m){st.rx-=x*(1-m/l);st.ry-=y*(1-m/l)}}
    lh=null;return()=>{const q=hw(),g=GH(q[0],q[1],st.h+EYE)+.5-(st.h+lift+p.y);if(g>0)rig.position.y=st.fl=st.fl+g;lh=[...q,p.x,p.z]}}
  function xr(dt){const s=R.xr.getSession();if(!s)return;let mx_=0,my_=0,tx=0,ty=0,run=false;
    // controllers still work if someone picks them up; a hand's pinch also reports as a gamepad, so skip those
    for(const i of s.inputSources){const g=i.gamepad;if(!g||i.hand)continue;const h=i.handedness,a=g.axes,X=a[2]??a[0]??0,Y=a[3]??a[1]??0,b=k=>!!g.buttons[k]?.pressed,ed=(k,f)=>{const q=h+k,p=b(k);if(p&&!was[q])f();was[q]=p};if(h==='left'){mx_=X;my_=Y}else{tx=X;ty=Y}if(b(1))run=true;
      ed(4,()=>{st.mode==='tour'?toggle():vMode('tour');wrist()});ed(5,()=>{asHead(()=>go((Math.max(0,curStop()[0])+1)%STOPS.length));wrist()})}
    const dz=v=>Math.abs(v)<.18?0:v,q=hz.frame(dt);mx_=dz(mx_);my_=dz(my_);ty=dz(ty);
    if(Math.abs(tx)>.65){if(!snap){snap=1;turn(Math.sign(tx)*30*DEG)}}else if(Math.abs(tx)<.4)snap=0;
    if(mx_||my_||ty)st.auto=false;if(st.mode==='tour'&&(mx_||my_||ty))vMode(ty?'fly':'walk');if(st.mode==='walk'&&ty<-.5)vMode('fly');
    // on the tour, snap round to follow the route; smooth turning is what makes people queasy. A soft blink covers each step so it never jolts
    if(st.mode==='tour'){tour(dt);cool-=dt;const d=wrap(pose(st.t).yaw-st.vrYaw);if(st.play&&cool<0&&!blink&&Math.abs(d)>42*DEG){blink=1e-3;cool=1.6}if(blink){const b0=blink;blink+=dt;if(b0<.2&&blink>=.2){const e=wrap(pose(st.t+.6).yaw-st.vrYaw);turn(clamp(Math.round(e/(30*DEG)),-3,3)*30*DEG)}if(blink>.52)blink=0}}
    else blink=0;if(st.mode!=='tour'){const fly=st.mode==='fly',pad_=mx_||my_||ty;if(fly&&pad_){const c=v=>v?hz.curve(clamp((v-.12)/.86,0,1))/v:0,k=c(Math.hypot(mx_,my_));mx_*=k;my_*=k;ty*=c(Math.abs(ty))}const f=q.f-my_,sd=q.s+mx_,a=hoff();st.x+=a[0];st.y+=a[1];if(st.mode==='walk'&&(f||sd)&&!free(st.x,st.y))[st.x,st.y]=near(st.x,st.y);move(dt,f,sd,q.u-ty,run,headYaw(),q.pitch,pad_?(fly?Math.min(110,hz.topFly()*(run?1.7:1)):0):q.top);st.x-=a[0];st.y-=a[1];if(st.mode==='fly'&&st.h-GH(st.x,st.y)<.75&&ty>.5)vMode('walk')}}
  // turn about the head, not the play-space origin
  function turn(a){const b=hoff();st.vrYaw+=a;const e=hoff();st.x+=b[0]-e[0];st.y+=b[1]-e[1];st.rx+=b[0]-e[0];st.ry+=b[1]-e[1]}
  let ok=null,okw=false;const vb=$('vr'),wb=$('win');navigator.xr?.isSessionSupported('immersive-ar').then(v=>{okw=v;wb.hidden=!v}).catch(()=>{});if(navigator.xr)navigator.xr.isSessionSupported('immersive-vr').then(v=>{ok=v;vb.classList.toggle('no',!v);vb.classList.toggle('yes',v);if(v)vb.textContent='Enter VR'}).catch(()=>{ok=false;vb.classList.add('no')});else{ok=false;vb.classList.add('no')}
  wb.onclick=()=>pg?R.xr.getSession()?.end():enter(true);vb.onclick=()=>pg?goIn():enter(false);
  async function enter(ar){if(!(ar?okw:ok)){note(isSecureContext&&navigator.xr?'No headset found here. Open this page directly in the Quest browser, not inside another site.':'VR needs a headset browser and an https:// address. Open this page directly in the Quest browser.');return}
    try{hz??=handsUI({app,THREE,R,rig,cam,scene:app.scene,st,GH,free,near,roofAt,STOPS,curStop,headYaw,turn,toggle:()=>{level(true);toggle()},nextLook,map:mc,go:i=>asHead(()=>go(i)),place:p=>{level(true);st.auto=false;asHead(()=>app.borough.go(p));if(st.mode==='walk')st.h=GH(st.x,st.y);if(p[3]!==undefined)st.vrYaw+=wrap(Math.atan2(p[3]-st.x,p[4]-st.y)-headYaw());asHead(()=>{});sync();wrist()},setMode:vMode,jump:(x,y)=>{asHead(()=>jump(x,y));if(st.mode==='walk')st.h=GH(st.x,st.y)},toPage,win,stand:(x,y)=>{asHead(()=>{st.x=x;st.y=y;st.vx=st.vy=0});st.h=GH(st.x,st.y)},
      mapXY:(u,v)=>[B[0]+u*(B[2]-B[0]),B[3]-v*(B[3]-B[1])],lookName:()=>({sun:'sun',grey:'overcast',dusk:'dusk'})[app.look],label:()=>({name:$('nm').textContent,pc:$('pc').textContent,cap:lastS>=0?STOPS[lastS].t:''})});
      const s=await navigator.xr.requestSession(ar?'immersive-ar':'immersive-vr',{requiredFeatures:['local-floor'],optionalFeatures:['hand-tracking','bounded-floor','layers']});await R.xr.setSession(s);win.ar=ar;cam.position.set(0,EYE,0);cam.rotation.set(0,0,0);cam.updateMatrixWorld(true);hz.enter();app.hz=hz;if(ar){pg=true;hang=4;moved=false;R.xr.setFoveation(.2);win.blank();buttons()}else goIn();
      s.addEventListener('end',()=>{if(vr)goOut();pg=vr=false;pad.x=pad.y=pad.t=pad.u=pad.p=pad.q=0;stick.x=stick.y=0;hang=0;win.show(false);win.ar=false;hz.leave();drag=null;pts.clear();rig.position.set(0,0,0);rig.rotation.set(0,0,0);buttons();app.post();cam.aspect=innerWidth/innerHeight;cam.fov=66;cam.updateProjectionMatrix()})}catch(e){note('The headset didn’t start: '+e.message)}}
  // ================= begin on the tour, holding on the first view until told to go
  st.t=0;st.play=!new URLSearchParams(location.search).has('still')&&!matchMedia('(prefers-reduced-motion:reduce)').matches;tour(0);put();sync();hud();
}
