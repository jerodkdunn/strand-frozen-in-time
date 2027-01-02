// Clears the ground the South Bank theatres stand on: map trees, edge walls, steps and furniture that the modelled terraces, decks and undercroft replace.
// Site plans are given in each building's own axes: origin, bearing of its front, outline.
const SITE=[
  [361.84,-435.47,55.5,[[-34,-24],[64,-24],[66,-37],[77,-37],[93,-31],[124,-26],[128,-14],[152,20],[112,140],[72,112],[84,62],[78,32],[63,40],[49,82],[-18,82],[-36,-5]]],
  [429.98,-388.54,26,[[-30,-50],[11,-65.5],[22,-65],[62,-50],[70,-44],[78,10],[84,76],[30,70],[18,40],[24,12],[0,1],[-12,-10]]],
  [495.22,-286.71,-60.9,[[-12,-9],[125,-9],[125,34.5],[-12,34.5]]]];
const T=SITE.map(([ox,oy,g,L])=>{const t=g*Math.PI/180;return[ox,oy,Math.cos(t),Math.sin(t),L]});
export const onSite=(x,y)=>T.some(([ox,oy,c,s,L])=>{const a=(x-ox)*c+(y-oy)*s,b=(x-ox)*s-(y-oy)*c;let k=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const[p,q]=L[i],[u,v]=L[j];if((q>b)!==(v>b)&&a<(u-p)*(b-q)/(v-q)+p)k=!k}return k});
// the granite arcs of Theatre Square, which are modelled
const arcs=(x,y)=>{const t=29.2*Math.PI/180,c=Math.cos(t),s=Math.sin(t),a=(x-519.2)*c+(y+295.8)*s,b=(x-519.2)*s-(y+295.8)*c;return Math.hypot(a-19.6,b+34.9)<10.5};
// the map runs railings along both edges of the bridge and on over the ground beneath its end: stop them at the river wall
const cut=(f,pts)=>{const p=pts(f[1]);if(p.length!==2)return f;const t=-60.9*Math.PI/180,c=Math.cos(t),s=Math.sin(t),A=([x,y])=>(x-495.22)*c+(y+286.71)*s,B=([x,y])=>(x-495.22)*s-(y+286.71)*c,a=p.map(A),b=B(p[0]);if(b<-2||b>27||Math.max(...a)<-34||Math.min(...a)>-60)return f;
  const k=a[0]>a[1]?0:1,u=(-35-a[1-k])/(a[k]-a[1-k]),q=p.map(v=>[...v]);q[k]=[0,1].map(i=>p[1-k][i]+(p[k][i]-p[1-k][i])*u);const g=[...f];g[1]=Array.isArray(f[1][0])?q:q.flat().map(v=>Math.round(v*100));return g};
export function clearSite(ctx){const D=ctx.D,P=D.pt||{};
  if(P.tree){const k=P.tree.map(p=>!onSite(p[0],p[1]));if(Array.isArray(D.th)&&D.th.length===P.tree.length)D.th=D.th.filter((_,i)=>k[i]);P.tree=P.tree.filter((_,i)=>k[i])}
  for(const k in P)if(k!=='tree'&&Array.isArray(P[k])&&Array.isArray(P[k][0]))P[k]=P[k].filter(p=>!onSite(p[0],p[1]));
  for(const k in ctx.inst||{})if(Array.isArray(ctx.inst[k]))ctx.inst[k]=ctx.inst[k].filter(p=>!Array.isArray(p)||!onSite(p[0],p[1]));
  const pts=f=>Array.isArray(f[0])?f:f.reduce((o,v,i)=>(i%2?o[o.length-1].push(v/100):o.push([v/100]),o),[]);
  if(D.fence)D.fence=D.fence.filter(f=>{const p=pts(f[1]);return!(p.filter(q=>onSite(...q)).length>=Math.min(2,p.length)||p.every(q=>arcs(...q)))}).map(f=>cut(f,pts));
  if(D.stairs)D.stairs=D.stairs.filter(([a])=>!onSite((a[0]+a[2])/200,(a[1]+a[3])/200));
  if(D.walk)D.walk=D.walk.filter(f=>{const p=pts(f);return!(p.length<14&&p.every(q=>onSite(...q)||arcs(...q)))})}
