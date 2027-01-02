// London Eye: tools. Everything about the wheel is set out in its own frame: s along the river (north +), t across it (land +, river -), z above sea level.
import{MAT}from'./builder.js?v=89e9b3a4';import{SW,SH}from'./brands.js?v=89e9b3a4';
export const PI=Math.PI,cos=Math.cos,sin=Math.sin,abs=Math.abs,max=Math.max,min=Math.min,hyp=Math.hypot,mix=(a,b,t)=>a+(b-a)*t;
export const BR=7.61*PI/180,HUB=[202.94,-718.0],ZC=73.6,US=[sin(BR),cos(BR)],UT=[cos(BR),-sin(BR)];
export const W=(s,t,z)=>[HUB[0]+US[0]*s+UT[0]*t,HUB[1]+US[1]*s+UT[1]*t,z];
export const wd=(s,t,z)=>[US[0]*s+UT[0]*t,US[1]*s+UT[1]*t,z];
export const inv=(x,y)=>{const a=x-HUB[0],b=y-HUB[1];return[a*US[0]+b*US[1],a*UT[0]+b*UT[1]]};
// a point on the wheel: angle from the south-north line, radius, distance across
export const P=(a,r,t)=>W(r*cos(a),t,ZC+r*sin(a));
export const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const l=hyp(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const LM=1/2048;
export const mt=(c,m)=>{const q=[...c];q.mt=m;return q};
export const WHITE=mt([226,229,233],.12),DARK=mt([44,46,50],.3),STEEL=mt([150,154,158],.75),RED=[206,62,30],GREYW=[204,207,210],PINK=[204,20,100];
export class Tool{
  constructor(ctx){this.ctx=ctx;this.B=ctx.B;this.low=ctx.B.low;this.kd='hero'}
  c(col,m=MAT.PLAIN){const B=this.B;B.m=m;B.c=col;B.flag=0;B.emis=0;B.p2=0;return this}
  glow(col,e){const B=this.B;B.m=MAT.PLAIN;B.c=col;B.flag=6;B.emis=e;return this}
  at(p,kd='hero'){this.kd=kd;this.B.sel(p[0],p[1],kd);return this}
  glass(p,f,col=[150,172,176]){const B=this.B,k=this.kd,c=B.c,m=B.m;this.at(p,'clear');B.m=MAT.PLAIN;B.c=col;B.flag=13;f();B.flag=0;B.c=c;B.m=m;this.at(p,k)}
  v(p,n,ao=1,u=0,w=0){ao*=n[2]<0?1+.38*n[2]:.9+.1*n[2];return this.B.v(p[0],p[1],p[2],n[0],n[1],n[2],u,w,LM,LM,ao)}
  // flat convex face, seen from the side n points to (or the side its corners run anticlockwise from)
  face(Q,n=null,ao=1){n=n||un(cr(sub(Q[1],Q[0]),sub(Q[2],Q[0])));const a=abs(n[2])>.75,l=hyp(n[0],n[1])||1,I=Q.map((p,i)=>this.v(p,n,ao[i]??ao,a?p[0]:(-n[1]*p[0]+n[0]*p[1])/l,a?p[1]:p[2]));for(let i=1;i<I.length-1;i++)this.B.tri(I[0],I[i],I[i+1])}
  both(Q,ao=1){const n=un(cr(sub(Q[1],Q[0]),sub(Q[2],Q[0])));this.face(Q,n,ao);this.face(Q,[-n[0],-n[1],-n[2]],ao)}
  // round bar; r2 = radius at the far end
  tube(p,q,r,n=6,r2=r,cap=0){const d=un(sub(q,p)),a=un(cr(d,abs(d[2])>.9?[1,0,0]:[0,0,1])),b=cr(d,a);if(this.low&&n>4)n=max(4,Math.ceil(n*.6));const R=[[p,r],[q,r2]].map(([c,k])=>{const o=[];for(let i=0;i<=n;i++){const t=i/n*2*PI,e=[0,1,2].map(j=>a[j]*cos(t)+b[j]*sin(t));o.push(this.v(add(c,e,k),e))}return o});
    for(let i=0;i<n;i++){this.B.tri(R[0][i],R[0][i+1],R[1][i+1]);this.B.tri(R[0][i],R[1][i+1],R[1][i])}
    if(cap)for(const[c,k,g]of[[p,r,-1],[q,r2,1]]){if(!(cap&(g<0?1:2)))continue;const m=[d[0]*g,d[1]*g,d[2]*g],o=this.v(c,m),e=[];for(let i=0;i<=n;i++){const t=i/n*2*PI;e.push(this.v([0,1,2].map(j=>c[j]+(a[j]*cos(t)+b[j]*sin(t))*k),m))}for(let i=0;i<n;i++)this.B.tri(o,e[i],e[i+1])}}
  // swept round section along points, radius per point; closed joins the ends
  sweep(L,r,n=6,closed=0){if(this.low&&n>4)n=max(4,Math.ceil(n*.6));const N=L.length,rows=[];let A=null;for(let i=0;i<N;i++){const p=L[closed?(i+N-1)%N:max(0,i-1)],q=L[closed?(i+1)%N:min(N-1,i+1)],d=un(sub(q,p));let a=A?sub(A,[0,1,2].map(j=>d[j]*(A[0]*d[0]+A[1]*d[1]+A[2]*d[2]))):cr(d,abs(d[2])>.9?[1,0,0]:[0,0,1]);a=un(a);if(!closed)A=a;const b=cr(d,a),R=Array.isArray(r)?r[i]:r,o=[];for(let k=0;k<=n;k++){const t=k/n*2*PI,e=[0,1,2].map(j=>a[j]*cos(t)+b[j]*sin(t));o.push(this.v(add(L[i],e,R),e))}rows.push(o)}
    for(let i=0;i<N-(closed?0:1);i++){const a=rows[i],b=rows[(i+1)%N];for(let k=0;k<n;k++){this.B.tri(a[k],a[k+1],b[k+1]);this.B.tri(a[k],b[k+1],b[k])}}}
  // turned about an axis through p along d: profile [[radius, along]...], hard edges
  turn(p,d,pr,n=16,a0=0,a1=2*PI){if(this.low&&n>6)n=max(6,Math.ceil(n*.55));d=un(d);const a=un(cr(d,abs(d[2])>.9?[1,0,0]:[0,0,1])),b=cr(d,a);for(let j=0;j<pr.length-1;j++){const[r,z]=pr[j],[R,Z]=pr[j+1];let x=Z-z,y=r-R;const l=hyp(x,y)||1;x/=l;y/=l;const row=(r,z)=>{const o=[];for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n,e=[0,1,2].map(k=>a[k]*cos(t)+b[k]*sin(t));o.push(this.v([0,1,2].map(k=>p[k]+e[k]*r+d[k]*z),[0,1,2].map(k=>e[k]*x+d[k]*y)))}return o},A=row(r,z),C=row(R,Z);for(let i=0;i<n;i++){if(r>1e-5)this.B.tri(A[i],A[i+1],C[i+1]);if(R>1e-5)this.B.tri(A[i],C[i+1],C[i])}}}
  // squared bar p to q: w across, h along up
  bar(p,q,w,h,up=[0,0,1],ends=1){const d=un(sub(q,p)),s=un(cr(d,up)),u=cr(s,d),c=(e,i,j)=>add(add(e,s,i*w/2),u,j*h/2),A=[[-1,-1],[1,-1],[1,1],[-1,1]],N=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const a=A[i],b=A[(i+1)%4];this.face([c(p,...a),c(p,...b),c(q,...b),c(q,...a)],add([0,0,0],s,N[i][0]).map((v,k)=>v+u[k]*N[i][1]))}if(ends){this.face(A.map(a=>c(p,...a)),d.map(v=>-v));this.face(A.map(a=>c(q,...a)),d)}}
  // block in wheel axes
  box(s0,s1,t0,t1,z0,z1,f='stuvbT'){const q=(a,n)=>this.face(a.map(p=>W(...p)),wd(...n));if(f.includes('T'))q([[s0,t0,z1],[s1,t0,z1],[s1,t1,z1],[s0,t1,z1]],[0,0,1]);if(f.includes('b'))q([[s0,t0,z0],[s1,t0,z0],[s1,t1,z0],[s0,t1,z0]],[0,0,-1]);if(f.includes('s'))q([[s0,t0,z0],[s0,t1,z0],[s0,t1,z1],[s0,t0,z1]],[-1,0,0]);if(f.includes('t'))q([[s1,t0,z0],[s1,t1,z0],[s1,t1,z1],[s1,t0,z1]],[1,0,0]);if(f.includes('u'))q([[s0,t0,z0],[s1,t0,z0],[s1,t0,z1],[s0,t0,z1]],[0,-1,0]);if(f.includes('v'))q([[s0,t1,z0],[s1,t1,z0],[s1,t1,z1],[s0,t1,z1]],[0,1,0])}
  // outline of map points carried from z0 to z1
  prism(A,z0,z1,o={}){const n=A.length;let ar=0;for(let i=0;i<n;i++){const a=A[i],b=A[(i+1)%n];ar+=a[0]*b[1]-b[0]*a[1]}const g=ar>0?1:-1;if(o.side!==0)for(let i=0;i<n;i++){const a=A[i],b=A[(i+1)%n],l=hyp(b[0]-a[0],b[1]-a[1]);if(l<1e-4)continue;this.face([[...a,z0],[...b,z0],[...b,z1],[...a,z1]],[(b[1]-a[1])/l*g,-(b[0]-a[0])/l*g,0],[.8,.8,1,1])}if(o.top!==0)this.flat(A,z1,1);if(o.bot)this.flat(A,z0,-1)}
  flat(A,h,up=1,holes=[],ao=1){const H=typeof h==='function'?h:()=>h,I=A.concat(...holes).map(p=>this.v([p[0],p[1],H(p[0],p[1])],[0,0,up],ao,p[0],p[1]));for(const[a,b,c]of this.ctx.triF(A,holes))this.B.tri(I[a],I[b],I[c])}
  // steel rails: points at deck level, posts every gap, bars at heights
  rail(L,o={}){const hs=o.h||[1.1,.75,.4],r=o.r||.02,gap=(o.gap||1.5)*(this.low?2.5:1),n=this.low?3:o.n||4,H=this.low?[hs[0],hs[hs.length-1]]:hs;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],l=hyp(...sub(b,a));if(l<.04)continue;for(const h of H)this.tube([a[0],a[1],a[2]+h],[b[0],b[1],b[2]+h],h===hs[0]?r*1.35:r,h===hs[0]?n+1:n);const k=max(1,Math.round(l/gap));for(let j=0;j<k+(i===L.length-2?1:0);j++){const c=lerp(a,b,j/k);this.tube(c,[c[0],c[1],c[2]+hs[0]],r*1.25,n)}}}
  // see-through fence of fine upright bars between two heights
  bars(a,b,h0,h1,col=[120,124,128]){const B=this.B,f=B.flag,c=B.c;B.c=col;const l=hyp(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l,0],k=max(1,Math.round(l/(this.low?.62:.13)));for(let i=1;i<k;i++){const p=lerp(a,b,i/k);this.tube([p[0],p[1],p[2]+h0],[p[0],p[1],p[2]+h1],.009,3)}B.c=c;B.flag=f}
  // lettering on a plane: centre, reading direction, up, capital-box height
  text(t,c,R,U,h,col,o={}){const e=this.ctx.txt?.(t,o.f||'sans');if(!e)return;const B=this.B,H=h/2,w=min(e.w/64*H*(o.wide||1),o.w?o.w/2:1e9),n=un(cr(R,U)),m=B.m,k=B.c;B.m=MAT.PLAIN;B.c=col;B.flag=2;const u=[(e.x+1.5)/SW,(e.x+e.w-1.5)/SW,(e.y+62.5)/SH,(e.y+1.5)/SH],f=this.fit,I=[[-1,-1,0,2],[1,-1,1,2],[1,1,1,3],[-1,1,0,3]].map(([x,y,a,b])=>{const p=add(add(c,R,x*w),U,y*H);return this.B.v(p[0],p[1],p[2],n[0],n[1],n[2],u[a],u[b],LM,LM,1)});B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3]);B.flag=0;B.m=m;B.c=k;return w}
  // flat disc or ring facing n
  disc(p,n,r1,k=12,r0=0){n=un(n);if(this.low)k=max(6,k>>1);const a=un(cr(n,abs(n[2])>.9?[1,0,0]:[0,0,1])),b=cr(n,a),q=(r,i)=>[0,1,2].map(j=>p[j]+(a[j]*cos(i/k*2*PI)+b[j]*sin(i/k*2*PI))*r);if(!r0){const o=this.v(p,n),e=[];for(let i=0;i<=k;i++)e.push(this.v(q(r1,i),n));for(let i=0;i<k;i++)this.B.tri(o,e[i],e[i+1])}else for(let i=0;i<k;i++)this.face([q(r0,i),q(r0,i+1),q(r1,i+1),q(r1,i)],n)}
  ball(p,rx,ry,rz,n=8,m=5,X=[1,0,0],Y=[0,1,0]){if(this.low){n=max(5,n>>1);m=max(3,m>>1)}const Z=[0,0,1],rows=[];for(let j=0;j<=m;j++){const f=-PI/2+PI*j/m,o=[];for(let i=0;i<=n;i++){const t=i/n*2*PI,a=cos(f)*cos(t),b=cos(f)*sin(t),c=sin(f);o.push(this.v([0,1,2].map(k=>p[k]+X[k]*a*rx+Y[k]*b*ry+Z[k]*c*rz),un([0,1,2].map(k=>X[k]*a/rx+Y[k]*b/ry+Z[k]*c/rz))))}rows.push(o)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){if(j)this.B.tri(rows[j][i],rows[j][i+1],rows[j+1][i+1]);if(j<m-1)this.B.tri(rows[j][i],rows[j+1][i+1],rows[j+1][i])}}
  // a section carried along map points: prof(i) = [[off, z]...], off to the right of travel; sides shaded smooth along gentle curves
  ribbon(L,prof,o={}){const N=L.length,cl=o.closed,D=[];for(let i=0;i<N;i++){const p=L[cl?(i+N-1)%N:max(0,i-1)],c=L[i],q=L[cl?(i+1)%N:min(N-1,i+1)],a=un([c[0]-p[0],c[1]-p[1],0]),b=un([q[0]-c[0],q[1]-c[1],0]),u=hyp(...a)?a:b,w=hyp(...b)?b:a,m=un([u[0]+w[0],u[1]+w[1],0]),k=1/max(.5,m[0]*w[0]+m[1]*w[1]);D.push({n:[m[1],-m[0]],k,u,w,sm:u[0]*w[0]+u[1]*w[1]>.93})}
    const R=D.map((d,i)=>prof(i).map(([f,z])=>[L[i][0]+d.n[0]*f*d.k,L[i][1]+d.n[1]*f*d.k,z])),P=D.map((_,i)=>prof(i));
    for(let i=0;i<N-(cl?0:1);i++){const j=(i+1)%N,w=D[i].w,g=[w[1],-w[0]],na=D[i].sm?D[i].n:g,nb=D[j].sm?D[j].n:g,l=hyp(L[j][0]-L[i][0],L[j][1]-L[i][1]);if(l<1e-3)continue;if(o.kind)this.at(L[i],o.kind);for(let m=0;m<P[i].length-1;m++){const y=P[i][m][0]-P[i][m+1][0],x=P[i][m+1][1]-P[i][m][1],h=hyp(x,y);if(h<1e-5)continue;const F=(n)=>[n[0]*x/h,n[1]*x/h,y/h],A=F(na),B=F(nb),t=abs(y/h)>.75,uv=p=>t?[p[0],p[1]]:[p[0]*w[0]+p[1]*w[1],p[2]],V=[[R[i][m],A],[R[j][m],B],[R[j][m+1],B],[R[i][m+1],A]].map(([p,n])=>this.v(p,n,o.ao?.[m]??1,...uv(p)));this.B.tri(V[0],V[1],V[2]);this.B.tri(V[0],V[2],V[3])}}
    if(!cl&&o.ends!==0)for(const[i,g]of[[0,-1],[N-1,1]]){const w=D[i].w,Q=R[i];if(Q.length>2)this.face(Q,[w[0]*g,w[1]*g,0])}}
  // block standing on the map: centre, half sizes, turned so that its long side follows unit vector d
  block(c,a,b,z0,z1,d=[1,0],o={}){const e=[d[1],-d[0]],q=(i,j,k=1)=>[c[0]+d[0]*a*i*k+e[0]*b*j*k,c[1]+d[1]*a*i*k+e[1]*b*j*k],A=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>q(i,j));this.prism(A,z0,z1,o);return A}
  wall(a,b){this.ctx.colliders.push(['w',a[0],a[1],b[0],b[1]])}
  walls(L,close=1){for(let i=0;i<L.length-(close?0:1);i++)this.wall(L[i],L[(i+1)%L.length])}
}
