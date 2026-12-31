// A piece of the city beyond the first: one data file in, geometry and light-map layout out. Runs in a worker, on the page, or in the baker.
import{PATH2}from'./westminster.js?v=e4b4dfd6';
import{MAT,Builder,Frame,rng}from'./builder.js?v=e4b4dfd6';
import{building,ground,inPoly}from'./core.js?v=e4b4dfd6';
import{lettering}from'./brands.js?v=e4b4dfd6';
import{LANDMARKS}from'./landmarks.js?v=e4b4dfd6';
const un=(a,k=100)=>{const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i]/k,a[i+1]/k]);return r};
const area=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return s/2};
export function areaHeights(D){
  const g=D.hc,raw=(x,y)=>{const u=Math.max(0,Math.min(g.nx-1.001,(x-g.x0)/g.d)),v=Math.max(0,Math.min(g.ny-1.001,(y-g.y0)/g.d)),i=u|0,j=v|0,a=u-i,b=v-j,o=j*g.nx+i;return((g.v[o]*(1-a)+g.v[o+1]*a)*(1-b)+(g.v[o+g.nx]*(1-a)+g.v[o+g.nx+1]*a)*b)/100};
  const L=LANDMARKS[D.name]||{},GH=(x,y)=>L.deck?.(x,y,raw)??raw(x,y);return{GH,raw}
}
export function generateArea(D,triF,opt={}){
  const B=new Builder(),{GH,raw}=areaHeights(D),T0=Date.now(),L=LANDMARKS[D.name]||{},LT=lettering();B.bakeCol=[];B.low=!!opt.low;
  const O=structuredClone(D.inst);D.mk=D.mk.filter(m=>m[0]<4||m[0]<7);
  const ctx={B,D,GH,raw,raw0:raw,floor:raw,triF,signs:LT.list,colliders:[],shopEm:[],un,area,opt,txt:LT.txt,fit:LT.fit,plate:LT.plate,glyph:LT.glyph,fr:[],front:[],statues:[],glow:[],inst:O};
  // the tour's line stays clear of people and traffic wherever it runs low
  {const N=PATH2.map(q=>[q[0],q[1],q[2]-raw(q[0],q[1])]),near=(x,y)=>{let d=99;for(let i=1;i<N.length;i++){const a=N[i-1],b=N[i];if(Math.min(a[2],b[2])>7)continue;const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(y-a[1])*v)/(u*u+v*v)));d=Math.min(d,Math.hypot(x-a[0]-u*t,y-a[1]-v*t))}return d};
    for(const k in O)if(Array.isArray(O[k])&&k!=='tree'){const v=k==='bus'||k==='cab'||k==='car';O[k]=O[k].filter(q=>{if(!v)return near(q[0],q[1])>(k==='lamp'?1.4:1.1);const a=q[2]*Math.PI/180,l=k==='bus'?4:1.6;return[-1,0,1].every(e=>near(q[0]+Math.sin(a)*l*e,q[1]+Math.cos(a)*l*e)>(k==='bus'?2.7:2.2))})}}
  L.plan?.(ctx);
  for(const b of D.b){if(b.hero)continue;building(ctx,b)}
  const hedge=D.fence.filter(f=>f[0]===2);ctx.D={...D,fence:D.fence.filter(f=>f[0]!==2)};ground(ctx);ctx.D=D;
  bikes(ctx);quay(ctx);for(const[,l]of hedge)hedges(ctx,l);boats(ctx);
  L.build?.(ctx);
  // beside a wall the survey reads the wall's height, not the tree's
  const TB=D.b.map(b=>{const p=un(b.p),X=p.map(q=>q[0]),Y=p.map(q=>q[1]);return{p,h:b.h,x0:Math.min(...X)-5,x1:Math.max(...X)+5,y0:Math.min(...Y)-5,y1:Math.max(...Y)+5}}),wall=(x,y,H)=>TB.some(b=>b.h>H*.8&&x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1&&b.p.some((a,i)=>{const c=b.p[(i+1)%b.p.length],u=c[0]-a[0],v=c[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(y-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-u*t,y-a[1]-v*t)<5}));
  O.tree=D.pt.tree.map(([x,y],i)=>{const r=rng(i+11),H0=(D.th[i]||0)/10||9+r()*5,H=H0>11&&wall(x,y,H0)?9+r()*2:H0;return[x,y,r()*360,Math.max(.4,Math.min(1.9,H/12)),Math.floor(r()*3)]}).filter(t=>!ctx.colliders.some(c=>c[0]!=='w'&&Math.hypot(c[0]-t[0],c[1]-t[1])<c[2]+.4));
  for(const c of['bus','cab','car'])for(const v of O[c])ctx.colliders.push([v[0],v[1],c==='bus'?2.2:1.5]);for(const t of O.tree)ctx.colliders.push([t[0],t[1],.55]);
  if(opt.bake)occlude(ctx,O);
  return{B,signs:ctx.signs,colliders:ctx.colliders,shopEm:ctx.shopEm,GH,raw,statues:ctx.statues,glow:ctx.glow,inst:O,lake:D.lake,ms:Date.now()-T0}
}
// the painted bicycle that marks a cycle track: two wheels, frame, bars and saddle, about 1.7 m long, read by someone riding toward it
const BK=(()=>{const L=(a,b)=>['l',...a,...b],w0=[-.42,-.52],w1=[.42,-.52],r=.27;return[['o',...w0,r],['o',...w1,r],L(w0,[-.16,-.02]),L([-.16,-.02],[.26,-.02]),L([.26,-.02],[-.02,-.5]),L([-.02,-.5],[-.16,-.02]),L([-.02,-.5],w0),L(w1,[.24,.16]),L([.24,.16],[.36,.2]),L([-.16,-.02],[-.2,.12]),L([-.3,.12],[-.1,.12])]})();
function bikes(ctx){const{B,D,raw}=ctx;B.flag=1;B.ao=1;B.m=MAT.PLAIN;B.c=[216,216,208];const Z=.052;
  for(const[x,y,hd]of D.bike){const a=hd*Math.PI/180,f=[Math.sin(a),Math.cos(a)],r=[Math.cos(a),-Math.sin(a)];B.sel(Math.floor(x/160)*160+80,Math.floor(y/160)*160+80,'marks');
    const P=(u,v)=>{const X=x+r[0]*u*.95+f[0]*v*1.9,Y=y+r[1]*u*.95+f[1]*v*1.9;return B.v(X,Y,raw(X,Y)-.093,0,0,1,X,Y,0,0,1)};
    const ln=(a,b,c,d)=>{const l=Math.hypot(c-a,d-b)||1,nx=-(d-b)/l*Z/2,ny=(c-a)/l*Z/2,q=[P(a+nx,b+ny),P(c+nx,d+ny),P(c-nx,d-ny),P(a-nx,b-ny)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])};
    for(const s of BK)if(s[0]==='l')ln(s[1],s[2],s[3],s[4]);else for(let i=0,n=B.low?8:14;i<n;i++){const t=i/n*6.2832,u=(i+1)/n*6.2832;ln(s[1]+Math.cos(t)*s[3],s[2]+Math.sin(t)*s[3],s[1]+Math.cos(u)*s[3],s[2]+Math.sin(u)*s[3])}}
  B.flag=0}
// the embankment wall: granite from the water to a roll-topped parapet
function quay(ctx){const{B,D,raw,colliders}=ctx;B.flag=0;for(const c of D.quay){let p=un(c);if(p.length<2)continue;
    // keep the river on the outward side of the frame
    const m=p.length>>1,a=p[m-1],b=p[m],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(ctx.D.river?.(a,b))p.reverse();
    for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.3)continue;const n=Math.max(1,Math.round(l/24));for(let k=0;k<n;k++){const u=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],w=[a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n];
        const F=new Frame([u,w]);F.R=null;const h=Math.max(raw(...u),raw(...w));B.sel(u[0],u[1],'base');B.m=MAT.GRANITE;B.c=[172,168,158];B.bake=true;
        for(const s of[1,-1]){const G=s>0?F:new Frame([w,u]);G.R=null;B.mould(G,0,G.L,[[s>0?.55:.1,s>0?-2:h-.3],[s>0?.22:.1,h-.1],[.24,h+.05],[.14,h+.12],[.14,h+.86],[.28,h+.92],[.3,h+1.06],[.2,h+1.18],[-.1,h+1.22]],{m0:1e-9,m1:1e-9})}
        B.bake=false;colliders.push(['w',...u,...w])}}}}
function hedges(ctx,l){const{B,raw}=ctx;B.flag=0;for(let i=0;i<l.length-1;i++){const a=l[i],b=l[i+1];if(Math.hypot(b[0]-a[0],b[1]-a[1])<.3)continue;B.sel(a[0],a[1],'base');B.m=MAT.GRASS;B.c=[52,68,34];const h=Math.min(raw(...a),raw(...b));for(const q of[[a,b],[b,a]]){const F=new Frame(q);F.R=null;B.mould(F,0,F.L,[[.42,h-.1],[.48,h+.5],[.42,h+.95],[.25,h+1.08],[0,h+1.1]],{})}}}
function boats(ctx){const{B,D}=ctx;for(const[n,q]of D.boats){const e=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),long=e(q[0],q[1])>e(q[1],q[2]),A=long?q:[q[1],q[2],q[3],q[0]],mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],s=mid(A[0],A[3]),t=mid(A[1],A[2]),L=e(s,t),W=e(A[1],A[2])/2,ux=(t[0]-s[0])/L,uy=(t[1]-s[1])/L,P=[];
    const k=16,pt=(i,sd)=>{const f=i/k,w=W*Math.min(1,Math.pow(Math.sin(Math.PI*Math.min(.5,f*.5+.0+Math.min(.5,(1-f)*1.6)*.0+.0))||0,1))*0+W*Math.pow(1-Math.pow(Math.abs(f*2-1),2.6),.6);return[s[0]+ux*L*f-uy*w*sd,s[1]+uy*L*f+ux*w*sd]};
    for(let i=1;i<k;i++)P.push(pt(i,-1));P.push(t);for(let i=k-1;i>0;i--)P.push(pt(i,1));P.push(s);B.sel(s[0],s[1],'base');B.flag=0;B.m=MAT.PLAIN;const F=new Frame([...P,P[0]]);F.R=null;B.c=[28,30,34];B.panel(F,0,F.L,.6,3.4);B.c=[230,228,220];B.panel(F,0,F.L,3.4,3.9);B.c=[150,120,86];B.poly(P,[],3.5,1,ctx.triF);
    const box=(a,b,w,h0,h1,c)=>{const g=new Frame([[s[0]+ux*L*a+uy*w,s[1]+uy*L*a-ux*w],[s[0]+ux*L*b+uy*w,s[1]+uy*L*b-ux*w]]),r=new Frame([[s[0]+ux*L*b-uy*w,s[1]+uy*L*b+ux*w],[s[0]+ux*L*a-uy*w,s[1]+uy*L*a+ux*w]]);g.R=r.R=null;B.c=c;B.box(g,0,g.L,h0,h1,-w,0,'flrt');B.box(r,0,r.L,h0,h1,-w,0,'flrt')};
    box(.2,.8,W*.62,3.5,6,[238,236,228]);box(.32,.66,W*.5,6,8.2,[232,230,222]);const f=.48;B.c=[196,58,40];B.lathe(s[0]+ux*L*f,s[1]+uy*L*f,[[1.3,8.2],[1.25,13],[1.35,13.1],[1.35,14.4],[0,14.4]],14);B.c=[210,200,170];for(const f of[.16,.84])B.lathe(s[0]+ux*L*f,s[1]+uy*L*f,[[.16,3.5],[.1,17],[0,17]],6)}}
// what throws shade without being in the drawn geometry's bake list
function occlude(ctx,O){const{B,GH}=ctx,T=B.bakeTris,C=B.bakeCol,tri=(a,b,c,k)=>{for(const p of[a,b,c])T.push(p[0],p[2],-p[1]);C.push(...k)},qd=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
  const bx=(x,y,h0,w,l,H,hh,k)=>{const a=hh*Math.PI/180,c=Math.cos(a),s=Math.sin(a),q=(u,v,z)=>[x+u*c+v*s,y-u*s+v*c,z],g=[[-1,-1],[1,-1],[1,1],[-1,1]].map(p=>[p[0]*w/2,p[1]*l/2]);for(let i=0;i<4;i++){const p=g[i],e=g[(i+1)%4];qd(q(...p,h0),q(...e,h0),q(...e,h0+H),q(...p,h0+H),k)}qd(...g.map(p=>q(...p,h0+H)),k)};
  for(const v of O.bus)bx(v[0],v[1],GH(v[0],v[1])+.3,2.5,11,4.1,v[2],[170,30,26]);for(const c of['cab','car'])for(const v of O[c])bx(v[0],v[1],GH(v[0],v[1])+.22,1.8,4.6,1.35,v[2],[40,40,42]);for(const p of O.person)bx(p[0],p[1],GH(p[0],p[1])+.05,.42,.3,1.6,p[2],[70,66,64]);
  const q=rng(5);for(const t of O.tree){const g=GH(t[0],t[1]),s=t[3];for(let i=0;i<48;i++){const a=q()*6.283,z=q()*2-1,R=Math.cbrt(q()),w=Math.sqrt(1-z*z),x=t[0]+Math.cos(a)*w*R*4.6*s,y=t[1]+Math.sin(a)*w*R*4.6*s,h=g+(8.4+z*R*4.4)*s,e=1.05*s,u=[q()-.5,q()-.5,q()-.5],v=[q()-.5,q()-.5,q()-.5],nu=Math.hypot(...u),nv=Math.hypot(...v);const c=(i,j)=>[0,1,2].map(k=>[x,y,h][k]+u[k]/nu*e*i+v[k]/nv*e*j);qd(c(-1,-1),c(1,-1),c(1,1),c(-1,1),[70,96,40])}bx(t[0],t[1],g,.45*s,.45*s,5*s,0,[90,84,70])}}
