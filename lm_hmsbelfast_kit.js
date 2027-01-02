// HMS Belfast: the ship's own kit. Frame: x to the bow (west), y to port (south, the Queen's Walk side), h as surveyed afloat (waterline 3.2).
import{MAT}from'./builder.js?v=9e65f2b7';import{Ship,curve,tab,mix}from'./lm_ships_kit.js?v=9e65f2b7';
export{curve,tab,mix};
export const un=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// Admiralty disruptive paint, as it weathers today
export const D=[62,74,92],L=[149,155,161],A=[150,171,173],G=[152,171,167],W=[172,184,190],M=[114,116,124],BOOT=[36,38,42],BLK=[34,36,40],MAST=[168,174,182],FB=[52,80,100],FD=[46,64,84],FP=[162,164,166],DECK=[120,126,126],WOOD=[134,122,106],RED=[178,48,44],CANV=[198,196,188],RAIL=[150,158,168];
// an open run of points made smooth (Catmull-Rom), n steps a span
export const sm=(P,n=4)=>{const R=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,q=t*t,r=q*t;R.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*q+(3*b[j]-a[j]-3*c[j]+d[j])*r)))}}R.push(P[P.length-1]);return R};
// a paint area: side 1 port, -1 starboard, 0 both; outline in (x,h); colour
export const area=(s,P,c)=>{const X=P.map(p=>p[0]),H=P.map(p=>p[1]);return{s,P,c,x0:Math.min(...X),x1:Math.max(...X),h0:Math.min(...H),h1:Math.max(...H)}};
const inside=(P,x,h)=>{let f=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>h)!==(b[1]>h)&&x<(b[0]-a[0])*(h-a[1])/(b[1]-a[1])+a[0])f=!f}return f};
const lerpV=(a,b,t)=>({p:a.p.map((v,i)=>v+(b.p[i]-v)*t),n:a.n.map((v,i)=>v+(b.n[i]-v)*t),a:a.a+(b.a-a.a)*t});
export class Bel extends Ship{
  constructor(ctx,o,X,z){super(ctx,o,X,z);this.reg=null;this.tone=1}
  // her weathered paint stands darker than the swatches read from grey-day photographs
  v(...a){const B=this.B,c=B.c,t=this.tone;if(t===1)return super.v(...a);B.c=[c[0]*t*.965,c[1]*t,c[2]*t*1.06];const r=super.v(...a);B.c=c;return r}
  paint(r,f){const q=this.reg;this.reg=r;f();this.reg=q;return this}
  // convex piece with its own normals, cut along the edges of the paint areas
  piece(V){const B=this.B;if(!this.reg)return this.emit(V);let y=0,x0=1e9,x1=-1e9,h0=1e9,h1=-1e9;for(const v of V){y+=v.p[1];x0=Math.min(x0,v.p[0]);x1=Math.max(x1,v.p[0]);h0=Math.min(h0,v.p[2]);h1=Math.max(h1,v.p[2])}
    const s=y>=0?1:-1,R=this.reg.filter(r=>(!r.s||r.s===s)&&r.x0<x1&&r.x1>x0&&r.h0<h1&&r.h1>h0);if(!R.length)return this.emit(V);let Q=[V];
    for(const r of R)for(let i=0;i<r.P.length;i++){const a=r.P[i],b=r.P[(i+1)%r.P.length],dx=b[0]-a[0],dh=b[1]-a[1],l=Math.hypot(dx,dh);if(l<1e-4)continue;const N=[];
      for(const q of Q){const d=q.map(v=>((v.p[0]-a[0])*dh-(v.p[2]-a[1])*dx)/l);if(Math.max(...d)<.004||Math.min(...d)>-.004){N.push(q);continue}
        const P0=[],P1=[],T=[];for(let k=0;k<q.length;k++){const m=(k+1)%q.length,v=q[k],w=q[m];if(d[k]>=0)P0.push(v);if(d[k]<=0)P1.push(v);if(d[k]*d[m]<0){const c=lerpV(v,w,d[k]/(d[k]-d[m]));P0.push(c);P1.push(c);T.push(c)}else if(d[k]===0)T.push(v)}
        const t=T.map(v=>((v.p[0]-a[0])*dx+(v.p[2]-a[1])*dh)/l/l);if(Math.max(...t)<.001||Math.min(...t)>.999){N.push(q);continue}
        if(P0.length>2)N.push(P0);if(P1.length>2)N.push(P1)}
      Q=N}
    const C=B.c;for(const q of Q){let x=0,h=0;for(const v of q){x+=v.p[0];h+=v.p[2]}x/=q.length;h/=q.length;B.c=C;for(const r of R)if(inside(r.P,x,h))B.c=r.c;this.emit(q)}B.c=C}
  emit(V){const I=V.map(v=>this.v(v.p,un(v.n),v.p[0],v.p[2],v.a));for(let i=1;i<I.length-1;i++)this.B.tri(I[0],I[i],I[i+1])}
  face(P,ao=1,n=null){if(!this.reg)return super.face(P,ao,n);n=n||un(cr(sub(P[1],P[0]),sub(P[2],P[0])));if(Math.abs(n[2])>.93)return super.face(P,ao,n);this.piece(P.map((p,i)=>({p,n,a:ao[i]??ao})))}
  // smooth wall on an outline: normals blended where the turn is gentle
  wallr(A,h0,C,h1,o={}){const n=A.length,sh=o.sharp??.8,E=A.map((p,i)=>{const q=A[(i+1)%n];return un([q[1]-p[1],p[0]-q[0],0])});for(let i=o.open?0:0;i<n-(o.open?1:0);i++){const j=(i+1)%n;if(o.skip?.includes(i)||Math.hypot(A[j][0]-A[i][0],A[j][1]-A[i][1])<1e-4)continue;const e=E[i],p=E[(i+n-1)%n],q=E[j],na=(!o.open||i)&&dot(e,p)>sh?un([e[0]+p[0],e[1]+p[1],0]):e,nb=(!o.open||j<n-1)&&dot(e,q)>sh?un([e[0]+q[0],e[1]+q[1],0]):e,a=o.ao??.8,s=o.in?-1:1,V=[{p:[...A[i],h0],n:na,a},{p:[...A[j],h0],n:nb,a},{p:[...C[j],h1],n:nb,a:1},{p:[...C[i],h1],n:na,a:1}];if(o.in)for(const v of V)v.n=v.n.map(k=>-k);this.piece(V)}}
  // deckhouse with painted walls, a thin coaming and a deck on top
  hs(A,h0,h1,c,roof=DECK,o={}){this.col(c);this.wallr(A,h0,o.top||A,h1,o);if(roof){this.col(roof);this.flat(o.top||A,h1,1)}}
  // a low parapet or bulwark of sheet: both faces and a rim
  bul(A,h0,h1,c,o={}){const t=o.t||.06,n=A.length,I=A.map((p,i)=>{const a=A[o.open?Math.max(0,i-1):(i+n-1)%n],b=A[o.open?Math.min(n-1,i+1):(i+1)%n],d=un([b[1]-a[1],a[0]-b[0],0]);return[p[0]-d[0]*t,p[1]-d[1]*t]});this.col(c);this.wallr(A,h0,A,h1,{...o,ao:.9});if(!this.low||o.keep)this.wallr(I,h0,I,h1,{...o,in:1,ao:.6});for(let i=0;i<n-(o.open?1:0);i++){if(o.skip?.includes(i))continue;const j=(i+1)%n;super.face([[...A[i],h1],[...A[j],h1],[...I[j],h1],[...I[i],h1]],1,[0,0,1])}}
  // platform plate with an edge
  plate(A,h,t=.12,c=L,top=DECK){this.col(c);this.wallr(A,h-t,A,h,{ao:1});this.flat(A,h-t,-1,.45);this.col(top);this.flat(A,h,1)}
  rails(P,h,o={}){const Q=P.map(p=>[p[0],p[1],p[2]??h]);this.rail(Q,{h:[1,.68,.36],r:.014,gap:1.6,...o})}
  // pipe or spar of any radius with few sides
  pipe(p,q,r,n=6,r1=r){this.rod(p,q,r,this.low?4:n,r1)}
  // turned with a frame: local sub kit keeps the paint off
  at(x,y,a,h){const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180),X=this.X,k=new Bel(this.ctx,this.map(x,y),[X[0]*c-X[1]*s,X[1]*c+X[0]*s],this.z+h);k.low=this.low;k.tone=this.tone;k.reg=this.reg&&this.reg.map(r=>r);return k}
}
export const ell=(x,y,a,b,n,t0=0,t1=360)=>Array.from({length:n+(t1-t0<360?1:0)},(_,i)=>{const t=(t0+(t1-t0)*i/n)*Math.PI/180;return[x+a*Math.cos(t),y+b*Math.sin(t)]});
