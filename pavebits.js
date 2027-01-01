// the small change of a London pavement: dimpled slabs behind the kerb at crossings, glass cellar lights and strips of setts along the shopfronts,
// mended squares, and the round iron coal plates in front of the old terraces. All laid a centimetre proud of the paving, none of it baked.
import{MAT,rng}from'./builder.js?v=dd270d3e';
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export function paveBits(ctx){
  const{B,D,un,area}=ctx,raw=(x,y)=>ctx.raw(x,y),cm=r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push([r[i]/100,r[i+1]/100]);return o};
  // the roads, in squares of 40 m for quick asking
  const G=new Map(),key=(x,y)=>Math.floor(x/40)+','+Math.floor(y/40),RD=D.road.map(p=>p.map(w=>un(w)));
  const E=[];for(const P of RD)for(const r of P)for(let i=0;i<r.length-1;i++){const a=r[i],b=r[i+1];E.push([a,b]);const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/20));const S=new Set();for(let k=0;k<=n;k++)for(const u of[-4,4])for(const v of[-4,4])S.add(key(a[0]+(b[0]-a[0])*k/n+u,a[1]+(b[1]-a[1])*k/n+v));for(const k of S)(G.get(k)||G.set(k,[]).get(k)).push(E.length-1)}
  const bbs=RD.map(P=>{const X=P[0].map(p=>p[0]),Y=P[0].map(p=>p[1]);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]});
  const onRoad=(x,y)=>RD.some((P,i)=>{const b=bbs[i];return x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]&&inP(P[0],x,y)&&!P.slice(1).some(h=>inP(h,x,y))});
  const kerb=(x,y)=>{let d=9,q=null;for(const i of G.get(key(x,y))||[]){const[a,b]=E[i],u=b[0]-a[0],v=b[1]-a[1],l=u*u+v*v||1e-9,t=Math.max(0,Math.min(1,((x-a[0])*u+(y-a[1])*v)/l)),e=Math.hypot(a[0]+u*t-x,a[1]+v*t-y);if(e<d){d=e;q=[a[0]+u*t,a[1]+v*t,u/Math.sqrt(l),v/Math.sqrt(l)]}}return q&&[d,...q]};
  const hole=(x,y)=>(D.holes||[]).some(h=>Math.hypot(h[0]-x,h[1]-y)<Math.max(h[3],h[4])*.6+.4);
  // a flat piece: o corner, along (ux,uy) for l, out (nx,ny) for w
  const flat=(o,ux,uy,nx,ny,l,w,up,u0=0,v0=0)=>{B.sel(Math.floor(o[0]/160)*160+80,Math.floor(o[1]/160)*160+80,'marks');const V=[[0,0],[l,0],[l,w],[0,w]].map(([s,t])=>{const x=o[0]+ux*s+nx*t,y=o[1]+uy*s+ny*t;return B.v(x,y,raw(x,y)+up,0,0,1,u0+s,v0+t,0,0,1)});B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3])};
  const f0=B.flag,b0=B.bake,r=rng(D.b.length*7+11);B.flag=22;B.bake=false;B.ao=1;B.emis=0;
  // crossings: where two rows of studs meet a kerb side by side
  {const L=D.mk.filter(m=>m[0]===2).map(m=>cm(m[1])),N=[];L.forEach((p,k)=>{for(const[a,b]of[[p[0],p[p.length-1]],[p[p.length-1],p[0]]]){const l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(l>2.5)N.push([a,[(a[0]-b[0])/l,(a[1]-b[1])/l],k])}});const used=new Set();
    for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const[a,d,k]=N[i],[b,e,m]=N[j];if(k===m||used.has(i)||used.has(j))continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1.7||l>5.5||d[0]*e[0]+d[1]*e[1]<.95||Math.abs((b[0]-a[0])*d[0]+(b[1]-a[1])*d[1])>1.6)continue;
      const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,K=kerb(mx,my);if(!K||K[0]>1.6)continue;used.add(i);used.add(j);let nx=K[4],ny=-K[3];if(nx*d[0]+ny*d[1]<0){nx=-nx;ny=-ny}const W=Math.round(Math.min(l+.2,3.2)/.4)*.4;if(nx*d[0]+ny*d[1]<.75)continue;
      const tx=-ny,ty=nx,o=[K[1]-tx*W/2+nx*.31,K[2]-ty*W/2+ny*.31];let deep=.8;const ok=q=>[0,.5,1].every(t=>{const x=o[0]+tx*W*t+nx*q,y=o[1]+ty*W*t+ny*q;return!onRoad(x,y)});if(!ok(.5))continue;if(ok(1.3))deep=1.2;
      B.m=MAT.DIMPLE;B.c=[132,129,124];flat(o,tx,ty,nx,ny,W,deep,.011)}}
  // along the shopfronts and the terraces
  for(const b of D.b){const e=b.e;if(!e||b.hero&&!b.rs)continue;const p=un(b.p);const A=area(p);const n=p.length-(p.length>1&&p[0][0]===p[p.length-1][0]&&p[0][1]===p[p.length-1][1]?1:0);
    for(let i=0;i<n;i++){if(e[i]!==2)continue;const a=p[i],c=p[(i+1)%n],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<3.5)continue;const ux=(c[0]-a[0])/L,uy=(c[1]-a[1])/L,s=A>0?1:-1,nx=uy*s,ny=-ux*s,mid=[a[0]+ux*L/2+nx*.7,a[1]+uy*L/2+ny*.7];const shop=b.rs&&b.rs.includes(i),old=b.fm===2||b.fm===1;if(!shop&&!old)continue;if(onRoad(...mid))continue;
      const free=(t,w,q)=>{for(const[u,v]of[[t,.1],[t+w,.1],[t,q+.3],[t+w,q+.3],[t+w/2,q/2]]){const x=a[0]+ux*u+nx*v,y=a[1]+uy*u+ny*v;if(onRoad(x,y)||hole(x,y))return false}return true},put=(t,w,d,q,mat,col,up)=>{if(t<.2||t+w>L-.2||!free(t,w,d+q))return;B.m=mat;B.c=col;const f=A>0?1:-1;flat([a[0]+ux*t+nx*d,a[1]+uy*t+ny*d],ux,uy,nx,ny,w,q,up,r()*3|0,0)};
      if(shop)for(let t=.3+r()*3;t<L-1.5;){const k=r(),w=Math.round((1.2+r()*2.2)/.12)*.12;
        if(k<.30){put(t-.05,w+.1,.01,.70,MAT.PLAIN,[58,56,54],.0085);put(t,w,.06,.60,MAT.LIGHTS,[190,190,190],.0115);t+=w}
        else if(k<.5){put(t,w*.7,0,.2+.1*(r()*3|0),MAT.BLOCK,[112,110,106],.0095);t+=w*.7}
        else if(k<.62){const q=.45+r()*.5;put(t,.6+r()*.6,.3+r()*.8,q,r()<.5?MAT.TARMAC:MAT.STUCCO,r()<.5?[88,87,86]:[140,137,131],.0095);t+=1.2}
        t+=.6+r()*4.5}
      else if(b.fm===2&&L>4.5&&(b.f||3)>2)for(let t=1.2+r()*1.5;t<L-1;t+=5.2+r()*1.6)if(r()<.62){const d=1.25+r()*.5,x=a[0]+ux*t+nx*d,y=a[1]+uy*t+ny*d;if(onRoad(x,y)||hole(x,y)||onRoad(x+nx*.4,y+ny*.4))continue;coal(x,y)}
    }}
  function coal(x,y){B.sel(Math.floor(x/160)*160+80,Math.floor(y/160)*160+80,'marks');const n=B.low?8:14,z=(R,up,c,m)=>{B.m=m;B.c=c;const h=raw(x,y)+up,o=B.v(x,y,h,0,0,1,x,y,0,0,1),V=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2;V.push(B.v(x+Math.cos(t)*R,y+Math.sin(t)*R,h,0,0,1,x+Math.cos(t)*R,y+Math.sin(t)*R,0,0,1))}for(let i=0;i<n;i++)B.tri(o,V[i],V[(i+1)%n])};
    if(!B.low)z(.235,.008,[104,101,97],MAT.STUCCO);z(.17,.0115,[62,60,57],MAT.METAL);if(!B.low)z(.045,.0135,[92,88,82],MAT.PLAIN)}
  B.flag=f0;B.bake=b0}
