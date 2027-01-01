// Placement only (pure data) so the offline light baker and the browser agree on where everything stands.
import{courtSink,courtOpen}from'./somerset.js?v=b3bce71c';
import{marketOpen,marketPt}from'./market.js?v=b3bce71c';
import{archLampAt}from'./arch.js?v=b3bce71c';
import{quayTree}from'./embank.js?v=b3bce71c';
import{ORNATE}from'./lamps.js?v=b3bce71c';
import{rng}from'./builder.js?v=b3bce71c';
import{inPoly}from'./core.js?v=b3bce71c';
// The guided tour: x, y, eye height. Lives here so traffic and crowds can keep clear of it.
export const PATH=[[476,296,1.7],[446,281,1.7],[424,262,1.7],[398,249,1.7],[366,241,1.8],[330,229,1.8],[296,214,1.8],[268,196,1.8],[253,184.5,1.8],[246,175,1.8],[245.5,163,1.8],[251,149,1.8],[261.6,125.2,1.8],[276.4,96.1,1.8],[291.6,64.5,16.3,1],[303.4,40.3,16.5,1],[315.9,19.8,16.6,1],[330.9,5.2,18.1,1],[355.6,-6.2,19.9,1],[376.8,-19.6,21,1],[385.5,-35.3,22,1],[383.9,-59.1,24,1],[368.5,-76.8,25.5,1],[346.3,-80,26,1],[327.7,-65.2,25.5,1],[319.9,-30.6,24,1],[312.9,6.7,22,1],[298,39.6,20.5,1],[284.3,66.3,19.6,1],[268,113,17.2,1],[256,137,2],[248,152,1.8],[242,163,1.8],[230,163,1.8],[190,140,1.8],[158,121,1.8],[150,116.25,1.8],[126,102,1.8],[110,92.4,1.8],[96,84,1.8],[78,77,1.8],[69,92,1.8],[50,114,1.8],[31,142,1.8],[13,170,1.8],[4,180,1.8],[-3,189,1.8],[-2,199,1.8],[8,207,1.8],[26,219,1.8],[44,232,1.8],[51,245,1.8],[45,256.5,1.8],[36.5,256.2,1.8],[30.75,254.55,1.8],[27,253.6,1.8],[23.2,252.75,1.8],[19.5,250.4,1.8],[10,243.6,1.8],[2,238,1.8],[-8,230.9,1.8],[-24,219.6,1.8],[-31.3,215.5,1.8],[-38,213,1.8],[-41,203,4],[-30,186,18],[-4,166,38],[24,146,46],[14,132.5,37],[-8,118,18],[-28,105.6,4.5],[-41,97.2,1.8],[-45.6,93.2,1.8],[-45.9,89.6,1.8],[-40.95,82.8,1.8],[-31,70.4,1.8],[-19.3,58,1.8],[-11.3,49.1,1.8],[-7.1,43.9,1.8],[.35,34.2,1.8],[3,29.8,1.8],[1.5,24.3,1.8],[-8,18.3,1.8],[-40,-2.5,1.8],[-94,-41,1.8],[-126,-61,1.8],[-156,-88,1.8],[-174,-120,1.8],[-186,-127.5,1.8],[-202,-131,1.8],[-236,-131,1.8],[-286,-131,1.8],[-326,-139,1.8],[-352,-139,1.8],[-380,-146,1.8],[-387,-158,1.8],[-383,-174,1.8],[-379,-192,1.8],[-381,-210,1.8],[-393,-221,1.8],[-396,-238,1.8],[-383,-252,2.5],[-363,-262,2.3],[-352,-262,10],[-336,-267,34],[-344,-272,58]]; // a fourth value marks a height above the datum, for the bridge
const pathD=(x,y)=>{let d=1e9;for(let i=0;i<PATH.length-1;i++){const a=PATH[i],b=PATH[i+1];if(!a[3]&&a[2]>6&&b[2]>6)continue;const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));d=Math.min(d,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t))}return d};
const TREE=12; // height of the tree model at scale 1; heights come from the roof survey
export function props(ctx){
  const{B,D,GH,raw,un}=ctx,r=rng(77),roads=D.road.map(p=>p.map(q=>{const u=un(q);u.pop();let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const v of u){a=Math.min(a,v[0]);b=Math.min(b,v[1]);c=Math.max(c,v[0]);d=Math.max(d,v[1])}u.bb=[a,b,c,d];return u}));
  const inR=(x,y)=>{for(const p of roads){const b=p[0].bb;if(x<b[0]||x>b[2]||y<b[1]||y>b[3])continue;if(inPoly(p[0],x,y)){let h=false;for(let i=1;i<p.length;i++)if(inPoly(p[i],x,y)){h=true;break}if(!h)return true}}return false};
  const walk=D.walk.map(q=>un(q)),inW=(x,y)=>inPoly(walk[0],x,y)&&!walk.slice(1).some(h=>inPoly(h,x,y));
  const kerb=(x,y,R=9)=>{let best=null,bd=R;for(const p of roads)for(const q of p)for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy;if(l2<1e-4)continue;const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l2)),px=a[0]+dx*t,py=a[1]+dy*t,d=Math.hypot(x-px,y-py);if(d<bd){const l=Math.sqrt(l2);let nx=dy/l,ny=-dx/l;if(inR(px+nx*.3,py+ny*.3)){nx=-nx;ny=-ny}bd=d;best=[px,py,nx,ny]}}return best};
  const hd=(nx,ny)=>Math.atan2(nx,ny)*180/Math.PI,nearC=(x,y,k=0)=>ctx.colliders.some(c=>c[0]!=='w'&&Math.hypot(c[0]-x,c[1]-y)<c[2]+k);
  const O={lamp:[],tree:[],bollard:[],bench:[],signal:[],post:[],bin:[],phone:[],shelter:[],bus:[],cab:[],car:[],person:[],pigeon:[],planter:[]};
  const cor=(x,y)=>Math.min(...[[395,256],[300,215],[230,165],[110,92],[0,24],[-115,-50],[-190,-112],[-262,-172],[-318,-226],[-380,-200],[-320,-60],[0,220],[45,130],[-350,-280]].map(c=>Math.hypot(c[0]-x,c[1]-y)));
  // lamps: surveyed ones, then fill the main roads at the usual spacing
  for(const[x,y]of D.pt.street_lamp)if(![...ORNATE,...archLampAt()].some(q=>Math.hypot(q[0]-x,q[1]-y)<5))O.lamp.push([x,y,0,1]);
  for(const[t,c]of D.mk){if(t!==0)continue;const p=un(c);let acc=9;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);acc+=L;if(acc<13||L<.5)continue;const nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L,m=[(a[0]+b[0])/2,(a[1]+b[1])/2];for(let s=0;s<L;s+=13){const q=[a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L];for(const e of[1,-1]){const x=q[0]+nx*e*1.15,y=q[1]+ny*e*1.15;if(inR(x,y)||cor(x,y)>150)continue;if(O.lamp.some(o=>Math.hypot(o[0]-x,o[1]-y)<25))continue;O.lamp.push([x,y,hd(-nx*e,-ny*e),0])}}acc=0}}
  D.pt.tree.forEach(([x,y],i)=>{if(nearC(x,y))return;const h=GH(x,y),big=y<-120?1.15:y>170?.62:.85;const a=r()*360,s=big*(.85+r()*.35),H=(D.th?.[i]||0)/10;O.tree.push([x,y,a,H?Math.max(.5,Math.min(1.55,H/TREE)):s,Math.floor(r()*3)])});
  // Victoria Embankment Gardens and Whitehall: fill where the survey is sparse
  for(let i=0;i<170;i++){const t=r(),x=20+t*235+(r()-.5)*56,y=-245+t*215+(r()-.5)*40;if(inR(x,y)||O.tree.some(o=>Math.hypot(o[0]-x,o[1]-y)<8)||D.b.some(b=>Math.hypot(b.p[0]/100-x,b.p[1]/100-y)<14))continue;O.tree.push([x,y,r()*360,.9+r()*.4,Math.floor(r()*3)])}
  O.tree=O.tree.filter(quayTree);
  for(const[x,y]of D.pt.bollard)if(cor(x,y)<140)O.bollard.push([x,y,0,1]);
  for(const[x,y]of ctx.bol||[])if(!nearC(x,y,.1)&&!O.bollard.some(o=>Math.hypot(o[0]-x,o[1]-y)<1))O.bollard.push([x,y,0,1]);
  for(const[x,y]of D.pt.traffic_signals){const k=kerb(x,y,11);if(!k)continue;for(const s of[1]){O.signal.push([k[0]+k[2]*.55,k[1]+k[3]*.55,hd(-k[3],k[2]),1])}}
  for(const[x,y]of D.pt.bench){const k=kerb(x,y,30);O.bench.push([x,y,k?hd(-k[2],-k[3]):r()*360,1])}
  for(const[x,y]of D.pt.post_box)O.post.push([x,y,0,1]);for(const[x,y]of D.pt.waste_basket)O.bin.push([x,y,0,1]);
  for(const[x,y]of D.pt.bus_stop){if(cor(x,y)>140)continue;const k=kerb(x,y,8);if(k)O.shelter.push([k[0]+k[2]*1.5,k[1]+k[3]*1.5,hd(-k[2],-k[3]),1])}
  for(const[x,y]of[[-150,-124],[-147.5,-122.4],[-298,-36.8],[-295.6,-36.7],[128,113],[-45,-3],[12,208]]){const k=kerb(x,y,12);O.phone.push(k?[k[0]+k[2]*1.3,k[1]+k[3]*1.3,hd(k[2],k[3]),1]:[x,y,125,1])}
  // Strand-Aldwych planters under the new trees
  for(const t of O.tree)if(t[0]>262&&t[1]>195&&t[1]<300)O.planter.push([t[0],t[1],57,1]);
  // traffic, frozen: [t along the Strand centreline, side]
  const SL=[[232,163],[108,88],[-4,22],[-112,-53],[-200,-122],[-262,-172],[-306,-212]],at=(d,side)=>{let s=d;for(let i=0;i<SL.length-1;i++){const a=SL[i],b=SL[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(s<=L){const ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;return[a[0]+ux*s+uy*side,a[1]+uy*s-ux*side,hd(side<0?ux:-ux,side<0?uy:-uy)]}s-=L}};
  // left-hand traffic: heading west you are on the south side
  const put=(k,d,s)=>{let best=null;for(const o of[0,.6,-.6,1.2,-1.2]){const q=at(d,s+o*Math.sign(s));if(!q)return;let ok=0;const a=q[2]*Math.PI/180,l=k==='bus'?5.4:2.3;for(const e of[-1,1])for(const w of[-1.35,1.35])if(inR(q[0]+Math.sin(a)*l*e+Math.cos(a)*w,q[1]+Math.cos(a)*l*e-Math.sin(a)*w))ok++;if(!best||ok>best[0])best=[ok,q]}if(best[0]>=4)O[k].push([...best[1],1])};
  [[60,-6],[74,-6.2],[196,6.2],[268,-6],[330,6.3],[345,6.2],[430,-6.1],[470,6]].forEach(([d,s])=>put('bus',d,s));
  [[96,-3.2],[104,-6.2],[150,6],[158,3.1],[212,3],[232,-6],[300,-3.2],[312,-6.3],[376,3.2],[392,6.2],[410,-3.4],[500,3.4],[510,6],[525,-5]].forEach(([d,s])=>put('cab',d,s));
  [[120,3.2],[172,-6],[250,6],[286,3.1],[360,-6],[446,-3.2],[540,4]].forEach(([d,s])=>put('car',d,s));
  for(const[k,x,y,h]of[['bus',-327.5,-176,-14],['bus',-321,-88,172],['cab',-318.5,-150,166],['cab',-328,-206,-13],['bus',-392,-252.5,-94],['cab',-362,-250,-75],['cab',-437,-205,195],['car',-433,-222,195],['bus',246,205,10],['cab',240,184,188],['cab',-250,-133,268],['car',-268,-133.5,268],['cab',-338,-20,-40],['cab',-312,-262,150],['bus',-300,-34.5,85]])if(inR(x,y))O[k].push([x,y,h,1]);
  for(const[k,r]of[['bus',4.4],['cab',2.7],['car',2.7]])O[k]=O[k].filter(v=>{const a=v[2]*Math.PI/180,l=k==='bus'?4:1.5;return[-1,0,1].every(e=>pathD(v[0]+Math.sin(a)*l*e,v[1]+Math.cos(a)*l*e)>(k==='bus'?2.6:2.1))});O.tree=O.tree.filter(v=>pathD(v[0],v[1])>2.4);O.bollard=O.bollard.filter(v=>pathD(v[0],v[1])>1.5);O.lamp=O.lamp.filter(v=>pathD(v[0],v[1])>1.9);for(const k in O)if(Array.isArray(O[k]))O[k]=O[k].filter(v=>!courtSink(v[0],v[1]));O.lamp.push(...(ctx.somLamps||[]).map(p=>[p[0],p[1],0,1]));if(ctx.archLamps)O.lamp=[...O.lamp.filter(v=>Math.hypot(v[0]+419,v[1]+338)>30),...ctx.archLamps.map(p=>[p[0],p[1],0,1])];O.planter=O.planter.filter(v=>pathD(v[0],v[1])>2);
  // people
  const veh=[...O.bus.map(v=>[...v,6.2]),...O.cab.map(v=>[...v,2.9]),...O.car.map(v=>[...v,2.8])];
  const VIEW=[[-38,213,-60,208],[-172,-122,-181,-158],[-393,-221,-370,-227]],clearV=(x,y)=>!VIEW.some(([a,b,c,d])=>{const u=x-a,v=y-b,l=Math.hypot(u,v),m=Math.hypot(c-a,d-b);return l<16&&(u*(c-a)+v*(d-b))/l/m>.86}),ok=(x,y)=>clearV(x,y)&&pathD(x,y)>1.7&&inW(x,y)&&!nearC(x,y,.7)&&!veh.some(v=>Math.hypot(v[0]-x,v[1]-y)<v[4])&&!O.tree.some(t=>Math.hypot(t[0]-x,t[1]-y)<.8)&&!O.lamp.some(t=>Math.hypot(t[0]-x,t[1]-y)<.6);
  const P=(x,y,h,v,s=1)=>{if(ok(x,y)&&!O.person.some(o=>Math.hypot(o[0]-x,o[1]-y)<.62)){O.person.push([x,y,h,s*(.93+r()*.12),v]);return 1}return 0};
  let n=0;for(let i=0;i<9000&&n<250;i++){const k=r();let x,y,h;if(k<.62){const q=at(-40+r()*620<0?r()*60:r()*560,(r()<.5?1:-1)*(8.6+r()*5.2));if(!q)continue;[x,y]=q;h=q[2]+(r()<.5?0:180)+(r()-.5)*24}
    else if(k<.8){x=-435+r()*118;y=-245+r()*120;h=r()*360}else if(k<.9){x=-60+r()*100;y=180+r()*120;h=r()*360}else{x=270+r()*160;y=200+r()*90;h=(r()<.5?57:237)+(r()-.5)*50}
    if(inR(x,y))continue;const walk=k<.62||r()<.5,v=walk?Math.floor(r()*5):5+Math.floor(r()*3);if(P(x,y,h,v)){n++;if(r()<.4){const a=h*Math.PI/180;if(P(x+Math.cos(a)*.72,y-Math.sin(a)*.72,h+(walk?(r()-.5)*8:150+r()*60),walk?Math.floor(r()*5):5+Math.floor(r()*3)))n++}}}
  {const R=rng(91);let c=0;for(let i=0;i<900&&c<54;i++){const s=(R()-.5)*(i%3?62:80),t=i%3===0?-19.4+R()*7.4:i%3===1?8.6+R()*14:(R()-.5)*64,[x,y]=marketPt(s,t);if(!marketOpen(x,y)||pathD(x,y)<1.05||nearC(x,y,.6)||O.person.some(o=>Math.hypot(o[0]-x,o[1]-y)<1.1))continue;const w=R()<.45;O.person.push([x,y,R()*360,.93+R()*.12,w?Math.floor(R()*5):5+Math.floor(R()*3)]);c++}}
  {const R=rng(77);let c=0;for(let i=0;i<400&&c<22;i++){const u=(R()-.5)*44,v=-98+R()*84,x=352.04+.9104*u-.4137*v,y=198.56+.4137*u+.9104*v;if(!courtOpen(x,y)||nearC(x,y,.7)||O.person.some(o=>Math.hypot(o[0]-x,o[1]-y)<2))continue;const w=R()<.6;O.person.push([x,y,R()*360,.93+R()*.12,w?Math.floor(R()*5):5+Math.floor(R()*3)]);c++}}
  for(let i=0;i<90;i++){const g=r()<.7,x=(g?-385:-300)+(r()-.5)*(g?46:20),y=(g?-184:-60)+(r()-.5)*(g?24:40);if(nearC(x,y,.2)||!inW(x,y)||inR(x,y))continue;const f=i%6===0;O.pigeon.push([x,y,r()*360,1,f?1:0,f?1.2+r()*4:0])}
  for(const c of['bus','cab','car'])for(const v of O[c])ctx.colliders.push([v[0],v[1],c==='bus'?2.2:1.5]);for(const t of O.tree)ctx.colliders.push([t[0],t[1],.55]);
  // ---- occluders for the light bake
  const T=B.bakeTris,C=B.bakeCol,tri=(a,b,c,k)=>{for(const p of[a,b,c])T.push(p[0],p[2],-p[1]);C.push(...k)},qd=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
  const bx=(x,y,h0,w,l,H,hh,k)=>{const a=hh*Math.PI/180,c=Math.cos(a),s=Math.sin(a),q=(u,v,z)=>[x+u*c+v*s,y-u*s+v*c,z],g=[[-1,-1],[1,-1],[1,1],[-1,1]].map(p=>[p[0]*w/2,p[1]*l/2]);for(let i=0;i<4;i++){const p=g[i],e=g[(i+1)%4];qd(q(...p,h0),q(...e,h0),q(...e,h0+H),q(...p,h0+H),k)}qd(...g.map(p=>q(...p,h0+H)),k)};
  if(ctx.opt.bake){for(const v of O.bus)bx(v[0],v[1],GH(v[0],v[1])+.3,2.5,11,4.1,v[2],[170,30,26]);for(const c of['cab','car'])for(const v of O[c])bx(v[0],v[1],GH(v[0],v[1])+.22,1.8,4.6,1.35,v[2],[40,40,42]);for(const p of O.person)bx(p[0],p[1],GH(p[0],p[1])+.05,.42,.3,1.6,p[2],[70,66,64]);
    const q=rng(5);for(const t of O.tree){const g=GH(t[0],t[1]),s=t[3];for(let i=0;i<64;i++){const a=q()*6.283,z=q()*2-1,R=Math.cbrt(q()),w=Math.sqrt(1-z*z),x=t[0]+Math.cos(a)*w*R*4.6*s,y=t[1]+Math.sin(a)*w*R*4.6*s,h=g+(8.4+z*R*4.4)*s,e=.95*s,u=[q()-.5,q()-.5,q()-.5],v=[q()-.5,q()-.5,q()-.5],nu=Math.hypot(...u),nv=Math.hypot(...v);const c=(i,j)=>[0,1,2].map(k=>[x,y,h][k]+u[k]/nu*e*i+v[k]/nv*e*j);qd(c(-1,-1),c(1,-1),c(1,1),c(-1,1),[70,96,40])}bx(t[0],t[1],g,.45*s,.45*s,5*s,0,[90,84,70])}}
  return O
}
