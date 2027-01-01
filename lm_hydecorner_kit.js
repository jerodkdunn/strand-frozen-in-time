// A small mason's kit: solids set out in a local frame (x to the right, y forward, h up), with crisp edges and uv in metres.
import{MAT}from'./builder.js?v=563ccca5';import{SW,SH}from'./brands.js?v=563ccca5';
const D=Math.PI/180,sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
export const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
export class Kit{
  // o = map position of the local origin, X = map direction of local x, z = height of local h 0
  constructor(ctx,o,X,z){this.ctx=ctx;this.B=ctx.B;this.o=o;this.X=X;this.z=z;this.k=1}
  map(x,y){return[this.o[0]+this.X[0]*x-this.X[1]*y,this.o[1]+this.X[1]*x+this.X[0]*y]}
  sub(x,y,a=0,h=0){const c=Math.cos(a*D),s=Math.sin(a*D),X=this.X,k=new Kit(this.ctx,this.map(x,y),[X[0]*c-X[1]*s,X[1]*c+X[0]*s],this.z+h);k.k=this.k;return k}
  mat(m,c){this.B.m=m;this.B.c=c;return this}
  v(p,n,u,w,ao=1){ao*=n[2]<0?1+.42*n[2]:.9+.1*n[2];const X=this.X,q=this.map(p[0],p[1]);return this.B.v(q[0],q[1],this.z+p[2],X[0]*n[0]-X[1]*n[1],X[1]*n[0]+X[0]*n[1],n[2],u*this.k,w*this.k,1/2048,1/2048,ao)}
  uv(p,n){const a=Math.abs(n[2]);if(a>.75)return[p[0],p[1]];const l=Math.hypot(n[0],n[1])||1;return[(-n[1]*p[0]+n[0]*p[1])/l,p[2]]}
  // convex flat face; its corners run anticlockwise seen from outside, or give the normal
  face(P,ao=1,n=null){n=n||un(cr(sub(P[1],P[0]),sub(P[2],P[0])));const I=P.map((p,i)=>this.v(p,n,...this.uv(p,n),ao[i]??ao));for(let i=1;i<I.length-1;i++)this.B.tri(I[0],I[i],I[i+1])}
  // a level sheet of any outline
  flat(P,h,up=1,ao=1,holes=[]){const A=P.concat(...holes),I=A.map(p=>this.v([p[0],p[1],h],[0,0,up],p[0],p[1],ao));for(const[a,b,c]of this.ctx.triF(P,holes))this.B.tri(I[a],I[b],I[c])}
  // a wall face built of real blocks with a small arris round each: corners foot-left, foot-right, head-right, head-left; heights = the courses' joints as fractions
  stones(P,ao=1,o={}){const B=this.B,[a,b,c,d]=P,L=Math.hypot(...sub(b,a)),H=Math.hypot(...sub(d,a)),n=un(cr(sub(b,a),sub(d,a)));if(B.low||L<.12||H<.1)return this.face(P,ao,n);
    const at=(u,v,e=0)=>{const p=add([a[0]*(1-v),a[1]*(1-v),a[2]*(1-v)],d,v),q=add([b[0]*(1-v),b[1]*(1-v),b[2]*(1-v)],c,v);return add([p[0]*(1-u)+q[0]*u,p[1]*(1-u)+q[1]*u,p[2]*(1-u)+q[2]*u],n,e)},R=o.rows||Math.max(1,Math.round(H/(o.ch||.64))),w0=o.len||1.15,g=o.g||.008,dp=o.dp||.007,C=B.c,m=B.m,U=un(sub(b,a)),W=un(sub(d,a));
    const J=C.map(v=>v*.6);
    for(let r=0;r<R;r++){const N=Math.max(1,Math.round(L/w0)),off=r%2&&N>1?.5:0,cut=[0];for(let i=1;i<=N;i++){const x=(i-off)/N;if(x>.001&&x<.999)cut.push(x+(hash(i*7+r*13+L*31)-.5)*.16/N)}cut.push(1);
      for(let i=0;i<cut.length-1;i++){const e0=i?g/2/L:0,e1=i<cut.length-2?g/2/L:0,u0=cut[i]+e0,u1=cut[i+1]-e1,v0=r/R+(r?g/2/H:0),v1=(r+1)/R-(r<R-1?g/2/H:0),bu=.008/L,bv=.008/H,k=.93+.11*hash(i*3.7+r*9.1+L*17+a[2]*5+a[0]*3+a[1]),hu=hash(i*5.1+r*2.3+L)-.5;B.c=[C[0]*k*(1+hu*.03),C[1]*k,C[2]*k*(1-hu*.05)];
        const O=[at(u0,v0,-dp),at(u1,v0,-dp),at(u1,v1,-dp),at(u0,v1,-dp)],I=[at(u0+(i?bu:0),v0+(r?bv:0)),at(u1-(i<cut.length-2?bu:0),v0+(r?bv:0)),at(u1-(i<cut.length-2?bu:0),v1-(r<R-1?bv:0)),at(u0+(i?bu:0),v1-(r<R-1?bv:0))],f=(q)=>ao.length?ao[0]*(1-q)+ao[2]*q:ao;
        B.c0=B.c;B.c=J;if(i<cut.length-2)this.face([O[1],at(u1+g/L,v0,-dp),at(u1+g/L,v1,-dp),O[2]],f(v0),n);if(r<R-1)this.face([O[3],O[2],at(Math.min(1,u1+g/L),v1+g/H,-dp),at(u0,v1+g/H,-dp)],f(v1),n);B.c=B.c0;
        this.face(I,[f(v0),f(v0),f(v1),f(v1)],n);if(r)this.face([O[0],O[1],I[1],I[0]],f(v0)*.8,un(add(n,W,-1)));if(r<R-1)this.face([O[2],O[3],I[3],I[2]],f(v1),un(add(n,W,1)));if(i<cut.length-2)this.face([O[1],O[2],I[2],I[1]],f(v0)*.9,un(add(n,U,1)));if(i)this.face([O[3],O[0],I[0],I[3]],f(v0)*.9,un(add(n,U,-1)))}}
    B.c=C}
  // walls from outline A at h0 to outline C at h1, both anticlockwise, then lids
  loft(A,h0,C,h1,o={}){const n=A.length;for(let i=0;i<n;i++){const j=(i+1)%n;if(o.skip?.includes(i)||Math.hypot(A[j][0]-A[i][0],A[j][1]-A[i][1])<1e-4)continue;this[o.st?'stones':'face']([[...A[i],h0],[...A[j],h0],[...C[j],h1],[...C[i],h1]],[o.ao??.8,o.ao??.8,1,1],o.st||null)}
    if(o.top!==0)this.flat(C,h1,1);if(o.bot)this.flat(A,h0,-1,.5)}
  solid(A,h0,h1,o){this.loft(A,h0,A,h1,o)}
  block(x0,x1,y0,y1,h0,h1,o={}){const b=o.b||0,A=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];if(!b)return this.loft(A,h0,A,h1,o);const C=[[x0+b,y0+b],[x1-b,y0+b],[x1-b,y1-b],[x0+b,y1-b]];this.loft(A,h0,A,h1-b,{...o,top:0});this.loft(A,h1-b,C,h1,{ao:1})}
  // outline in the (y,h) plane carried across x0..x1, with a small arris
  side(P,x0,x1,b=0){let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-p[1]*q[0]}if(a<0)P=[...P].reverse();const n=P.length,I=b?inset(P,b):P,r=[x1,x0].map((x,k)=>{const s=k?-1:1,V=I.map(p=>this.v([x,p[0],p[1]],[s,0,0],p[0]*s,p[1]));for(const[i,j,l]of this.ctx.triF(I,[]))this.B.tri(V[i],V[j],V[l])});
    for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n],e=un([0,q[1]-p[1],-(q[0]-p[0])]);this.face([[x1-b,...p],[x0+b,...p],[x0+b,...q],[x1-b,...q]],1,e);if(b){const p1=I[i],q1=I[(i+1)%n];this.face([[x1,...p1],[x1-b,...p],[x1-b,...q],[x1,...q1]],1,un([1,e[1],e[2]]));this.face([[x0,...p1],[x0+b,...p],[x0+b,...q],[x0,...q1]],1,un([-1,e[1],e[2]]))}}}
  // turned work about any axis: profile [[radius, distance along]...]; hard edges unless smooth
  turn(p,d,prof,seg=20,o={}){d=un(d);if(this.B.low&&seg>7)seg=Math.max(7,Math.round(seg*.55));const a=un(cr(d,Math.abs(d[2])>.9?[1,0,0]:[0,0,1])),b=cr(d,a),a0=o.a0??0,a1=o.a1??Math.PI*2,N=prof.length;
    const nr=j=>{const[r,z]=prof[j],[R,Z]=prof[j+1];let x=Z-z,y=-(R-r);const l=Math.hypot(x,y)||1;return[x/l,y/l]};
    const row=(j,n)=>{const R=[];for(let i=0;i<=seg;i++){const t=a0+(a1-a0)*i/seg+(o.t||0),c=Math.cos(t),s=Math.sin(t),e=[a[0]*c+b[0]*s,a[1]*c+b[1]*s,a[2]*c+b[2]*s],[r,z]=prof[j];R.push(this.v([p[0]+e[0]*r+d[0]*z,p[1]+e[1]*r+d[1]*z,p[2]+e[2]*r+d[2]*z],[e[0]*n[0]+d[0]*n[1],e[1]*n[0]+d[1]*n[1],e[2]*n[0]+d[2]*n[1]],t*Math.max(.05,prof[0][0]||.2),z+r,o.ao??1))}return R};
    for(let j=0;j<N-1;j++){const n=nr(j);let A,C;if(o.smooth){const m=(k,l)=>un([k[0]+l[0],k[1]+l[1],0]);A=row(j,j?m(n,nr(j-1)):n);C=row(j+1,j<N-2?m(n,nr(j+1)):n)}else{A=row(j,n);C=row(j+1,n)}
      for(let i=0;i<seg;i++){if(prof[j][0]>1e-5)this.B.tri(A[i],A[i+1],C[i+1]);if(prof[j+1][0]>1e-5)this.B.tri(A[i],C[i+1],C[i])}}}
  rod(p,q,r,seg=10,r1=r){const d=sub(q,p),l=Math.hypot(...d);this.turn(p,d,[[0,0],[r,0],[r1,l],[0,l]],seg)}
  // squared bar from p to q, w wide and t deep; up gives the depth direction
  bar(p,q,w,t,up=[0,0,1]){const d=un(sub(q,p)),s=un(cr(d,up)),u=cr(s,d),c=(e,i,j)=>add(add(e,s,i*w/2),u,j*t/2),A=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const a=A[i],b=A[(i+1)%4],m=[a[0]+b[0],a[1]+b[1]],n=un(add(add([0,0,0],s,m[0]),u,m[1]));this.face([c(p,...a),c(p,...b),c(q,...b),c(q,...a)],1,n)}this.face(A.map(a=>c(p,...a)),1,[-d[0],-d[1],-d[2]]);this.face(A.map(a=>c(q,...a)),1,d)}
  // lettering on a plane: c centre, R the reading direction, U up the letters; hgt = height of the capitals' box
  text(t,c,R,U,hgt,col,w=null,f='serif'){const e=this.ctx.txt?.(t,f);if(!e)return;const B=this.B,H=hgt/2,W=Math.min(e.w/64*H,w?w/2:1e9),n=un(cr(R,U)),m=B.m,k=B.c,q=[(e.x+1.5)/SW,(e.x+e.w-1.5)/SW,(e.y+62.5)/SH,(e.y+1.5)/SH],K=this.k;this.k=1;B.m=MAT.PLAIN;B.c=col;B.flag=2;const I=[[-1,-1,0,2],[1,-1,1,2],[1,1,1,3],[-1,1,0,3]].map(([x,y,u,v])=>this.v(add(add(c,R,x*W),U,y*H),n,q[u],q[v]));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3]);B.flag=0;B.m=m;B.c=k;this.k=K}
  // spaced roman capitals cut one by one, h = height of a capital, filling width w
  caps(t,c,R,U,h,col,w){const A=[...t],W=A.map(q=>WID[q]??.78),n=A.length,s=W.reduce((a,b)=>a+b,0),k=w?(w/h-s)/(n-1||1):.16;let x=-(s+k*(n-1))*h/2;A.forEach((q,i)=>{if(q!==' ')this.text(q,add(c,R,x+W[i]*h/2),R,U,h*1.5,col);x+=(W[i]+k)*h})}
  wall(P,h){for(let i=0;i<P.length;i++)this.ctx.colliders.push(['w',...this.map(...P[i]),...this.map(...P[(i+1)%P.length])])}
}
// move an anticlockwise outline inwards by b
export function inset(P,b){const n=P.length;return P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],u=[p[0]-a[0],p[1]-a[1]],v=[c[0]-p[0],c[1]-p[1]],lu=Math.hypot(...u)||1,lv=Math.hypot(...v)||1,n1=[-u[1]/lu,u[0]/lu],n2=[-v[1]/lv,v[0]/lv],k=b/Math.max(.3,1+n1[0]*n2[0]+n1[1]*n2[1]);return[p[0]+(n1[0]+n2[0])*k,p[1]+(n1[1]+n2[1])*k]})}
export const rect=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
export const ngon=(x,y,r,n,t=0)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(t+i*Math.PI*2/n),y+r*Math.sin(t+i*Math.PI*2/n)]);
const hash=x=>{const f=Math.sin(x*12.9898)*43758.5453;return f-Math.floor(f)};
const WID={I:.36,J:.5,L:.6,E:.62,F:.58,S:.56,B:.64,P:.6,R:.7,T:.68,C:.76,G:.8,D:.8,O:.86,Q:.86,N:.8,H:.8,U:.78,A:.74,V:.74,M:.94,W:1.04,X:.74,Y:.7,Z:.68,K:.72,' ':.42,'·':.3,'&':.8,'–':.6,'1':.4,'.':.3,',':.3};
