// A mason's kit for the Piccadilly buildings: walls with openings, moulded arches, mitred courses, balusters, iron balconies.
// A wall is a Frame: s runs along it to the right as you face it, d comes out towards you, h is metres above sea level.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{lump}from'./orders.js?v=87c20b03';
export const E=1e-9;
export function kit(ctx){
  const B=ctx.B,low=!!B.low,PI=Math.PI,cos=Math.cos,sin=Math.sin;
  const set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f},bake=(v,f)=>{const o=B.bake;B.bake=v;f();B.bake=o};
  let sd=7;const seed=()=>sd=(sd*37+59)&255;
  // wall from p to q (the building on the left of travel); y0..y1 is the height its baked light covers
  const fr=(p,q,y0=0,y1=0,o={})=>{const F=new Frame([p,q],o.k0||0,o.k1||0);F.R=null;if(y1>y0&&F.L>1){const R=B.rect(F.L,y1-y0,o.res||.9);R.y0=y0;R.pts=F.p;F.R=R}return F};
  const at=(F,s,k='hero')=>{const p=F.at(Math.max(0,Math.min(F.L,s)),0);B.sel(p[0],p[1],k)};
  // fine work: near only, and not at all on the headset
  const fine=(F,s,f)=>{if(low)return;const k=B.kind;at(F,s,'hi');f();at(F,s,k)};
  const thin=(p,tol)=>{const go=(a,b)=>{let m=0,j=-1;const[x0,y0]=p[a],[x1,y1]=p[b],l=Math.hypot(x1-x0,y1-y0);for(let i=a+1;i<b;i++){const d=l<1e-6?Math.hypot(p[i][0]-x0,p[i][1]-y0):Math.abs((p[i][0]-x0)*(y1-y0)-(p[i][1]-y0)*(x1-x0))/l;if(d>m){m=d;j=i}}return m>tol?[...go(a,j),...go(j,b).slice(1)]:[p[a],p[b]]};return go(0,p.length-1)};
  const mld=(F,a,z,pr,o={})=>B.mould(F,a,z,low?thin(pr,o.tol??.07):pr,{m0:o.m0??E,m1:o.m1??E});
  // the same moulding along a path of map points, mitred at every turn; the outside is on the right of travel
  function run(pts,pr,o={}){const n=pts.length,cl=o.closed,k=cl?n:n-1,D=[];for(let i=0;i<k;i++){const a=pts[i],b=pts[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);D.push([(b[0]-a[0])/l,(b[1]-a[1])/l])}
    const mit=i=>{const p=D[(i-1+k)%k],q=D[i%k];return Math.tan(Math.atan2(p[0]*q[1]-p[1]*q[0],p[0]*q[0]+p[1]*q[1])/2)||E};
    for(let i=0;i<k;i++){if(o.skip?.includes(i))continue;const F=o.F?.[i]||fr(pts[i],pts[(i+1)%n]);if(o.sel)at(F,F.L/2,o.sel);mld(F,0,F.L,pr,{m0:!cl&&!i?(o.m0??E):mit(i),m1:!cl&&i===k-1?(o.m1??E):mit(i+1),tol:o.tol})}}
  // flat shape in (s,h), face at d1, edges back to d0
  function slab(F,pts,d0,d1,o={}){const T=ctx.triF(pts,o.holes||[]),all=pts.concat(...(o.holes||[])),id=all.map(p=>B.fv(F,p[0],p[1],d1,0,0,1,p[0],p[1],o.ao??1));for(const[a,b,c]of T)B.tri(id[a],id[b],id[c]);if(o.edge===false)return;
    let ar=0;const n=pts.length;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];ar+=a[0]*b[1]-b[0]*a[1]}const g=ar>0?1:-1;
    for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);if(l<.004)continue;const m=[y/l*g,-x/l*g,0];B.q(F,[a[0],a[1],d0],[b[0],b[1],d0],[b[0],b[1],d1],[a[0],a[1],d1],m,Math.abs(m[1])>.7?'t':'s',m[1]<-.5?[.35,.35,.6,.6]:[.6,.6,.95,.95])}}
  // ---- openings {a,z,y0,y1,r}: r is how far the head rises above its springing (half the width makes it round, 0 makes it square)
  const op=(c,w,y0,y1,r=0,o={})=>({a:c-w/2,z:c+w/2,y0,y1,r,...o}),steps=p=>p.r<.01?1:p.n||(low?(p.r>1.2?8:5):p.r>1.2?16:10);
  const crv=(p,x)=>{const c=(p.a+p.z)/2,w=(p.z-p.a)/2,q=(x-c)/w;if(p.seg){const R=(w*w+p.r*p.r)/2/p.r;return p.y1-R+Math.sqrt(Math.max(0,R*R-(x-c)**2))}return p.y1-p.r+p.r*Math.sqrt(Math.max(0,1-q*q))};
  const cut=p=>{const n=steps(p),c=(p.a+p.z)/2,w=(p.z-p.a)/2,X=[];if(n===1)return[p.a,p.z];for(let i=0;i<=n;i++)X.push(p.seg?p.a+2*w*i/n:c-w*cos(PI*i/n));return X};
  function wall(F,a,z,h0,h1,ops=[],d=0){if(z-a<.003||h1-h0<.003)return;const O=ops.filter(p=>p.z>a+.005&&p.a<z-.005&&p.y1>h0+.005&&p.y0<h1-.005),X=[a,z];for(const p of O)for(const x of[p.a,p.z])if(x>a+.005&&x<z-.005)X.push(x);X.sort((p,q)=>p-q);
    for(let i=0;i<X.length-1;i++){const x0=X[i],x1=X[i+1];if(x1-x0<.004)continue;let y=h0;for(const p of O.filter(p=>p.a<x0+.005&&p.z>x1-.005).sort((p,q)=>p.y0-q.y0)){if(p.y0>y+.004)B.panel(F,x0,x1,y,p.y0,d);
        if(p.r>.01){const C=cut(p);for(let k=0;k<C.length-1;k++){const s=Math.max(C[k],x0),t=Math.min(C[k+1],x1);if(t-s<1e-4)continue;B.q(F,[s,Math.min(h1,crv(p,s)),d],[t,Math.min(h1,crv(p,t)),d],[t,Math.min(h1,p.y1),d],[s,Math.min(h1,p.y1),d],[0,0,1])}}y=Math.min(h1,p.y1)}if(h1>y+.004)B.panel(F,x0,x1,y,h1,d)}}
  // jambs, head and sill of an opening from depth d0 back to d1
  function jamb(F,p,d0,d1,o={}){const sp=p.y1-p.r,w=[.85,.5,.5,.85];B.q(F,[p.a,p.y0,d0],[p.a,p.y0,d1],[p.a,sp,d1],[p.a,sp,d0],[1,0,0],'s',w);B.q(F,[p.z,p.y0,d0],[p.z,p.y0,d1],[p.z,sp,d1],[p.z,sp,d0],[-1,0,0],'s',w);if(o.sill!==0)B.q(F,[p.a,p.y0,d0],[p.z,p.y0,d0],[p.z,p.y0,d1],[p.a,p.y0,d1],[0,1,0],'t',[1,1,.6,.6]);
    if(p.r<.01)B.q(F,[p.a,p.y1,d0],[p.z,p.y1,d0],[p.z,p.y1,d1],[p.a,p.y1,d1],[0,-1,0],'t',[.6,.6,.35,.35]);else{const C=cut(p),c=(p.a+p.z)/2;for(let k=0;k<C.length-1;k++){const s=C[k],t=C[k+1],y=crv(p,s),v=crv(p,t),l=Math.hypot(t-s,v-y)||1;B.q(F,[s,y,d0],[t,v,d0],[t,v,d1],[s,y,d1],[(v-y)/l,-(t-s)/l,0],'s',[.75,.75,.4,.4])}}}
  // filled back of an opening
  function back(F,p,d,ao=.8){const C=cut(p);for(let k=0;k<C.length-1;k++){const s=C[k],t=C[k+1];B.q(F,[s,p.y0,d],[t,p.y0,d],[t,p.r>.01?crv(p,t):p.y1,d],[s,p.r>.01?crv(p,s):p.y1,d],[0,0,1],'f',[ao,ao,ao*.85,ao*.85])}}
  // glass filling an opening; t: 0 sash, 1 small panes, 4 plain; fw = width the bars are drawn for
  function pane(F,p,d,t,frame,o={}){const M0=B.M,m=B.m,c=B.c,e=B.emis,p2=B.p2,f=B.flag;B.M=B.mesh(B.kind==='hero'?'hglass':'glass');const w=p.z-p.a,h=p.y1-p.y0;B.m=Math.min(255,Math.round((o.fw||w)*12));B.emis=Math.min(255,Math.round((o.fh||h)*12));B.p2=o.seed??seed();B.flag=t;B.c=frame;
    const V=(s,y,ao)=>B.fv(F,s,y,d,0,0,1,(s-p.a)/w,(y-p.y0)/h,ao);if(p.r<.01){const a=V(p.a,p.y0,.8),b=V(p.z,p.y0,.8),q=V(p.z,p.y1,.62),r=V(p.a,p.y1,.62);B.tri(a,b,q);B.tri(a,q,r)}else{const z=V((p.a+p.z)/2,(p.y0+p.y1-p.r)/2,.8),C=cut(p).reverse(),id=[V(p.a,p.y0,.8),V(p.z,p.y0,.8),...C.map(x=>V(x,crv(p,x),.66))];for(let i=0;i<id.length;i++)B.tri(z,id[i],id[(i+1)%id.length])}
    B.M=M0;B.m=m;B.c=c;B.emis=e;B.p2=p2;B.flag=f}
  // a moulding swept round an arch about (c,sp): profile [[radius,d],...], radii inner to outer; ry/rx squashes it
  function arc(F,c,sp,pr,n=16,a0=0,a1=PI,ky=1){if(low){n=Math.max(4,Math.ceil(n*.5));pr=thin(pr,.05)}for(let j=0;j<pr.length-1;j++){const[r0,d0]=pr[j],[r1,d1]=pr[j+1],l=Math.hypot(r1-r0,d1-d0)||1,nr=-(d1-d0)/l,nd=(r1-r0)/l;if(l<1e-4)continue;for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,m=(t+u)/2,Q=(v,r,d)=>[c+cos(v)*r,sp+sin(v)*r*ky,d];
      B.q(F,Q(t,r0,d0),Q(u,r0,d0),Q(u,r1,d1),Q(t,r1,d1),[cos(m)*nr,sin(m)*nr,nd],Math.abs(nd)>.6?'f':'s',nd<.3?[.7,.7,.7,.7]:null)}}}
  const ring=(F,c,h,r0,r1,d0,d1,n=12)=>arc(F,c,h,[[r0,d0],[r0,d1],[r1,d1],[r1,d0]],n,0,2*PI);
  const disc=(F,c,h,r,d,n=16,ao=1)=>{if(low)n=Math.max(6,n>>1);const z=B.fv(F,c,h,d,0,0,1,c,h,ao),I=[];for(let i=0;i<=n;i++){const t=i*2*PI/n;I.push(B.fv(F,c+cos(t)*r,h+sin(t)*r,d,0,0,1,c+cos(t)*r,h+sin(t)*r,ao))}for(let i=0;i<n;i++)B.tri(z,I[i],I[i+1])};
  const box=(F,s0,s1,h0,h1,d0,d1,f='flrt',ao=1)=>B.box(F,s0,s1,h0,h1,d0,d1,low&&d1-d0<.13?f.replace(/[lrb]/g,''):f,ao);
  const teeth=(F,a,z,h0,h1,d0,d1,p,k=.5)=>{if(low)return;const n=Math.max(1,Math.round((z-a)/p)),q=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*q;B.box(F,c-q*k/2,c+q*k/2,h0,h1,d0,d1,'flrb',.85)}};
  // turned balusters standing between two rails at depth d
  function balusters(F,a,z,h0,h1,d,p=.26,r=.085){const n=Math.max(1,Math.round((z-a)/(low?p*2.4:p))),q=(z-a)/n,H=h1-h0;for(let i=0;i<n;i++){const s=a+(i+.5)*q;if(low){B.q(F,[s-r,h0,d],[s+r,h0,d],[s+r,h1,d],[s-r,h1,d],[0,0,1]);continue}
      const pr=[[r*.62,0],[r*1.05,.3],[r*.5,.74],[r*.72,1]],m=4,P=pr.map(([k,t])=>[...Array(m+1).keys()].map(j=>{const g=j*2*PI/m+.4;return B.fv(F,s+cos(g)*k,h0+t*H,d+sin(g)*k,cos(g),0,sin(g),j*.05,h0+t*H,t<.2?.7:.95)}));for(let k=0;k<3;k++)for(let j=0;j<m;j++){B.tri(P[k][j],P[k][j+1],P[k+1][j+1]);B.tri(P[k][j],P[k+1][j+1],P[k+1][j])}}}
  // stone balustrade: plinth, balusters, rail, and dies given as [centre,half width]
  function balustrade(F,a,z,h,ht,d,t,dies,p){box(F,a,z,h,h+ht*.17,d-t,d,'fltr');box(F,a,z,h+ht*.83,h+ht,d-t-.03,d+.04,'fltrb');let x=a;for(const[c,w]of[...dies,[z+9,9]]){const l=Math.max(a,c-w),r=Math.min(z,c+w);if(l>x+.15)balusters(F,x+.03,l-.03,h+ht*.17,h+ht*.83,d-t/2,p);if(r>l)box(F,l,r,h,h+ht+.03,d-t-.04,d+.05,'flrt');x=Math.max(x,r)}}
  // sheet of wrought iron bars along a wall (both faces), ht tall
  function iron(F,a,z,h,ht,d,c=[24,26,28]){const m=B.m,k=B.c,f=B.flag;set(MAT.PLAIN,c,10);for(const g of[1,-1]){const I=[[a,0],[z,0],[z,1],[a,1]].map(([s,t])=>B.fv(F,s,h+t*ht,d,0,0,g,s*1,t*1.14,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}B.m=m;B.c=k;B.flag=f}
  const poly=(pts,h,up=1,holes=[],o)=>B.poly(pts,holes,h,up,ctx.triF,o);
  // closed or open side-wall sheet between two outlines at two heights (roof slopes)
  function slope(pts,qts,h0,h1,o={}){const n=pts.length,k=o.closed===false?n-1:n;for(let i=0;i<k;i++){if(o.skip?.includes(i))continue;const a=pts[i],b=pts[(i+1)%n],c=qts[(i+1)%n],e=qts[i],F=fr(a,b),H=h1-h0,l=p=>(p[0]-a[0])*F.tx+(p[1]-a[1])*F.ty,g=p=>(p[0]-a[0])*F.nx+(p[1]-a[1])*F.ny,dp=(g(c)+g(e))/2,L=Math.hypot(H,dp);if(o.sel)at(F,F.L/2,o.sel);B.q(F,[0,h0,0],[F.L,h0,0],[l(c),h1,g(c)],[l(e),h1,g(e)],[0,-dp/L,H/L],'f',[.9,.9,1,1])}}
  const post=(p,q)=>ctx.colliders.push(['w',...p,...q]);
  return{B,low,set,bake,fr,at,fine,thin,mld,run,slab,op,wall,jamb,back,pane,arc,ring,disc,box,teeth,balusters,balustrade,iron,poly,slope,post,seed,crv,lump:(F,...a)=>lump(B,F,...a)}}
// move an outline inwards (building on the left of travel, so anticlockwise) by b, or by a list of distances, one a side
export function inset(P,b){const n=P.length,f=i=>Array.isArray(b)?b[i]:b,L=P.map((p,i)=>{const q=P[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),t=[(q[0]-p[0])/l,(q[1]-p[1])/l];return{p:[p[0]-t[1]*f(i),p[1]+t[0]*f(i)],t}});
  return P.map((_,i)=>{const a=L[(i+n-1)%n],b=L[i],d=a.t[0]*b.t[1]-a.t[1]*b.t[0];if(Math.abs(d)<1e-4)return b.p;const u=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/d;return[a.p[0]+a.t[0]*u,a.p[1]+a.t[1]*u]})}
// clear the ground for a landmark: its survey buildings are not drawn, and nothing of the street's furniture stands inside the outline
export function claim(ctx,ids,key,rings,o={}){const{D}=ctx,S=new Set(ids),inn=(x,y)=>rings.some(p=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c});
  for(const b of D.b)if(S.has(b.i)||S.has(b.o))b.hero=key;
  const I=ctx.inst;for(const k in I)if(Array.isArray(I[k])&&!(o.keep||[]).includes(k))I[k]=I[k].filter(q=>!inn(q[0],q[1]));
  if(D.pt?.tree){const keep=D.pt.tree.map(t=>!inn(t[0],t[1]));if(D.th)D.th=D.th.filter((_,i)=>keep[i]);D.pt.tree=D.pt.tree.filter((_,i)=>keep[i])}
  const out=[];for(const[t,l,...z]of D.fence||[]){let c=[];for(const p of l){if(inn(p[0],p[1])){if(c.length>1)out.push([t,c,...z]);c=[]}else c.push(p)}if(c.length>1)out.push([t,c,...z])}D.fence=out;D.gates=(D.gates||[]).filter(g=>!inn(g[0],g[1]))}
// make a strip inside a building walkable: its ring turns "closed" to "open" where the survey says building
export const openRing=(D,ring)=>{D.walk.push(ring.flatMap(p=>[Math.round(p[0]*100),Math.round(p[1]*100)]))};
