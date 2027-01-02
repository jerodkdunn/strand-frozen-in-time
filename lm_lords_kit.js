// Small drawing kit for Lord's: everything in the ground's own axes. u runs from the Pavilion to the Nursery End along the wicket, v to its left (north-west), h above sea level.
import{MAT,Frame}from'./builder.js?v=1696f85c';
export const O=[-3482,2181],U=[.8015,.598],V=[-.598,.8015];
export const P=(u,v)=>[O[0]+U[0]*u+V[0]*v,O[1]+U[1]*u+V[1]*v],UV=(x,y)=>[(x-O[0])*U[0]+(y-O[1])*U[1],(x-O[0])*V[0]+(y-O[1])*V[1]];
export const hyp=Math.hypot,lerp=(a,b,t)=>a+(b-a)*t,cl=(a,b,x)=>Math.max(a,Math.min(b,x));
export const K={B:null,low:false,ctx:null};
// material: index, colour, and the spare flag (12 polished metal, 5 lit like open ground, 10 railings)
export const mt=(m,c,f=0,e=0)=>{const B=K.B;B.m=m;B.c=c;B.flag=f;B.emis=e;B.p2=0};
export const sel=(u,v,k='hero')=>K.B.sel(...P(u,v),k);
export const baked=(f,on=true)=>{const B=K.B,o=B.bake;B.bake=on;f();B.bake=o};
// a flat face through 3 or 4 (or more, convex) points [u,v,h]; hint = a direction [u,v,h] on its outer side
export function face(pts,hint,ao=1,uv){const B=K.B,n=pts.length,N=[0,0,0];for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];N[0]+=(a[1]-b[1])*(a[2]+b[2]);N[1]+=(a[2]-b[2])*(a[0]+b[0]);N[2]+=(a[0]-b[0])*(a[1]+b[1])}
  let l=hyp(...N)||1;if(hint&&N[0]*hint[0]+N[1]*hint[1]+N[2]*hint[2]<0)l=-l;const nu=N[0]/l,nv=N[1]/l,nh=N[2]/l,nx=nu*U[0]+nv*V[0],ny=nu*U[1]+nv*V[1],hl=hyp(nu,nv)||1,A=Array.isArray(ao);
  const id=pts.map((p,i)=>{const[x,y]=P(p[0],p[1]),t=uv?uv[i]:Math.abs(nh)>.75?[x,y]:[(-p[0]*nv+p[1]*nu)/hl,p[2]];return B.v(x,y,p[2],nx,ny,nh,t[0],t[1],1/2048,1/2048,A?ao[i]:ao)});
  for(let i=1;i<n-1;i++)B.tri(id[0],id[i],id[i+1])}
// both sides of a thin sheet
export const sheet=(pts,hint,ao=1,ao2=.6)=>{face(pts,hint,ao);face(pts,hint.map(v=>-v),ao2)};
// a bent patch: rows of points with smooth normals. skip ao or give a function(i,j)
export function patch(rows,hint,ao=1,two=0){const B=K.B,R=rows.length,C=rows[0].length,nr=(i,j)=>{const a=rows[Math.max(0,i-1)][j],b=rows[Math.min(R-1,i+1)][j],c=rows[i][Math.max(0,j-1)],d=rows[i][Math.min(C-1,j+1)],p=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];const n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l=hyp(...n)||1,h=typeof hint==='function'?hint(rows[i][j]):hint,s=n[0]*h[0]+n[1]*h[1]+n[2]*h[2]<0?-l:l;return n.map(v=>v/s)};
  for(const sg of two?[1,-1]:[1]){const id=rows.map((r,i)=>r.map((p,j)=>{const n=nr(i,j).map(v=>v*sg),[x,y]=P(p[0],p[1]);return B.v(x,y,p[2],n[0]*U[0]+n[1]*V[0],n[0]*U[1]+n[1]*V[1],n[2],x,Math.abs(n[2])>.75?y:p[2],1/2048,1/2048,(typeof ao==='function'?ao(i,j):ao)*(sg<0?.62:1))}));
    for(let i=0;i<R-1;i++)for(let j=0;j<C-1;j++){const a=id[i][j],b=id[i][j+1],c=id[i+1][j+1],d=id[i+1][j];B.tri(a,b,c);B.tri(a,c,d)}}}
// box square to the ground's axes; faces: n(-u) s(+u) w(-v) e(+v) t b
export function box(u0,u1,v0,v1,h0,h1,f='nswet',ao=1){const a=ao*.85;
  if(f.includes('n'))face([[u0,v0,h0],[u0,v1,h0],[u0,v1,h1],[u0,v0,h1]],[-1,0,0],[a,a,ao,ao]);if(f.includes('s'))face([[u1,v0,h0],[u1,v1,h0],[u1,v1,h1],[u1,v0,h1]],[1,0,0],[a,a,ao,ao]);
  if(f.includes('w'))face([[u0,v0,h0],[u1,v0,h0],[u1,v0,h1],[u0,v0,h1]],[0,-1,0],[a,a,ao,ao]);if(f.includes('e'))face([[u0,v1,h0],[u1,v1,h0],[u1,v1,h1],[u0,v1,h1]],[0,1,0],[a,a,ao,ao]);
  if(f.includes('t'))face([[u0,v0,h1],[u1,v0,h1],[u1,v1,h1],[u0,v1,h1]],[0,0,1],ao);if(f.includes('b'))face([[u0,v0,h0],[u1,v0,h0],[u1,v1,h0],[u0,v1,h0]],[0,0,-1],ao*.5)}
// round bar between two points, n sides, radius r0 to r1
export function bar(a,b,r0,r1=r0,n=6,caps=0){const B=K.B;let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const l=hyp(...d);if(l<1e-3)return;d=d.map(v=>v/l);let x=Math.abs(d[2])>.9?[1,0,0]:[-d[1],d[0],0];{const k=x[0]*d[0]+x[1]*d[1]+x[2]*d[2];x=x.map((v,i)=>v-k*d[i]);const q=hyp(...x);x=x.map(v=>v/q)}const y=[d[1]*x[2]-d[2]*x[1],d[2]*x[0]-d[0]*x[2],d[0]*x[1]-d[1]*x[0]];
  const ring=(p,r)=>Array.from({length:n+1},(_,i)=>{const t=i/n*2*Math.PI,c=Math.cos(t),s=Math.sin(t),m=[0,1,2].map(k=>x[k]*c+y[k]*s),[X,Y]=P(p[0]+m[0]*r,p[1]+m[1]*r);return B.v(X,Y,p[2]+m[2]*r,m[0]*U[0]+m[1]*V[0],m[0]*U[1]+m[1]*V[1],m[2],t*r,p===a?0:l,1/2048,1/2048,m[2]<-.5?.7:1)});
  const A=ring(a,r0),Z=ring(b,r1);for(let i=0;i<n;i++){B.tri(A[i],A[i+1],Z[i+1]);B.tri(A[i],Z[i+1],Z[i])}
  if(caps)for(const[p,r,s]of[[a,r0,-1],[b,r1,1]])face(Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI;return[0,1,2].map(k=>p[k]+(x[k]*Math.cos(t)+y[k]*Math.sin(t))*r)}),d.map(v=>v*s),.9)}
export const lathe=(u,v,pr,n=12,o)=>K.B.lathe(...P(u,v),pr,n,o);
// flat or sloping polygon with any outline: h a number or function(u,v)
export function poly(pts,h,up=1,ao=1,holes=[]){const fn=typeof h==='function'?(x,y)=>h(...UV(x,y)):h;K.B.poly(pts.map(p=>P(...p)),holes.map(q=>q.map(p=>P(...p))),fn,up,K.ctx.triF,{ao})}
// ---- a line of seating: front edge points run round the field; d is measured back from it, away from the field
export class Line{constructor(p,step=9){const q=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=hyp(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/step));for(let k=1;k<=n;k++)q.push([lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)])}this.p=q;const N=q.length,nn=[];
    let c=0;for(let i=0;i<N-1;i++){const a=q[i],b=q[i+1],l=hyp(b[0]-a[0],b[1]-a[1]);let n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];c+=n[0]*a[0]+n[1]*a[1];nn.push(n)}if(c<0)for(const n of nn){n[0]*=-1;n[1]*=-1}this.nn=nn; // outward = away from the middle of the field
    this.m=q.map((_,i)=>{const a=nn[Math.max(0,i-1)],b=nn[Math.min(N-2,i)],x=a[0]+b[0],y=a[1]+b[1],k=2/(x*x+y*y);return[x*k,y*k]});this.S=[0];for(let i=1;i<N;i++)this.S.push(this.S[i-1]+hyp(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));this.n=N-1;this.L=this.S[N-1]}
  at(i,d){const p=this.p[i],m=this.m[i];return[p[0]+m[0]*d,p[1]+m[1]*d]}
  // point a fraction t along segment i
  on(i,t,d){const a=this.at(i,d),b=this.at(i+1,d);return[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]}
  // a point s metres along, d back
  pt(s,d){let i=0;while(i<this.n-1&&s>this.S[i+1])i++;return this.on(i,cl(0,1,(s-this.S[i])/(this.S[i+1]-this.S[i])),d)}
  dir(s){let i=0;while(i<this.n-1&&s>this.S[i+1])i++;return this.nn[i]}
  // a section [[d,h]...] drawn along the line; side +1: up when d grows
  prof(pts,side=1,ao=1,o={}){for(let k=0;k<pts.length-1;k++){const a=pts[k],b=pts[k+1],l=hyp(b[0]-a[0],b[1]-a[1])||1,x=Array.isArray(ao)?[ao[k],ao[k+1]]:ao;this.strip(a[0],a[1],b[0],b[1],[-side*(b[1]-a[1])/l,side*(b[0]-a[0])/l],x,o)}}
  // the cut end of a section: convex pieces [[d,h]...] at the first (0) or last (1) point
  end(e,pieces,ao=.9){const i=e?this.n:0,a=this.at(e?this.n-1:1,0),b=this.at(i,0),t=[b[0]-a[0],b[1]-a[1],0];for(const q of pieces)face(q.map(([d,h])=>[...this.at(i,d),h]),t,ao)}
  // sheets between (d0,h0) and (d1,h1) along the whole line (or segments i0..i1), pulled in e0/e1 metres at the two ends of every segment
  strip(d0,h0,d1,h1,hint,ao=1,o={}){const a=o.i0||0,z=o.i1??this.n,g=o.gap||0;for(let i=a;i<z;i++){const n=this.nn[i],l=this.S[i+1]-this.S[i],t=g/l;if(t>.45)continue;if(o.sel)sel(...this.on(i,.5,d0),o.sel);const q=[[...this.on(i,t,d0),h0],[...this.on(i,1-t,d0),h0],[...this.on(i,1-t,d1),h1],[...this.on(i,t,d1),h1]],hn=[n[0]*hint[0],n[1]*hint[0],hint[1]];o.q?o.q(q,hn,i):face(q,hn,Array.isArray(ao)?[ao[0],ao[0],ao[1],ao[1]]:ao)}}
}
// rows of tip-up seats on concrete steps. d0,h0 = front of the first step; the gaps between seats are dark bars drawn over a plain strip
const SEATU=.25;
export function tier(L,o){const{d0,h0,n,tr=.8,ri=.4,seat=[226,226,222],con=[176,172,162],ao=1,gap=.55}=o,low=K.low,F=-1;
  for(let k=0;k<n;k++){const r=typeof ri==='function'?ri(k):ri,d=d0+k*tr,h=(o.hs||=[h0])[k]??h0;o.hs[k+1]=h+r;const a=typeof ao==='function'?ao(k/n):ao,dz=d+tr;
    if(low){if(k%2)continue;const w=k+1<n?2:1,h2=h+r*(w-1);mt(MAT.PLAIN,con);L.strip(d,h,d+tr*(w-.45),h,[0,1],a*.75,{sel:'hero'});mt(MAT.PLAIN,seat);L.strip(d+tr*(w-.45),h,d+tr*(w-.3),h2+.84,[F,.3],[a*.8,a],{});mt(MAT.PLAIN,con);L.strip(d+tr*(w-.3),h2+.84,d+tr*w,h2+r,[1,.5],a*.6,{});continue}
    mt(MAT.CONCRETE,con);L.strip(d,h,dz,h,[0,1],[a,a*.6],{sel:'hero'});if(k<n-1)L.strip(dz,h,dz,h+r,[F,0],a*.8,{});
    const s=o.seatAt?.(k)||seat;mt(MAT.PLAIN,s);L.strip(d+tr*.52,h+.16,d+tr*.66,h+.84,[F,.2],[a*.7,a],{gap});L.strip(d+tr*.66,h+.84,d+tr*.66,h+.3,[1,0],[a*.8,a*.5],{gap});
    // the gaps
    mt(MAT.PLAIN,con.map(v=>v*.62),10);L.strip(d+tr*.52-.012,h+.18,d+tr*.66-.012,h+.845,[F,.2],a,{gap,sel:'hi',q:(q,hn)=>{const w=hyp(q[1][0]-q[0][0],q[1][1]-q[0][1])*SEATU;face(q,hn,a,[[-w/2,.3],[w/2,.3],[w/2,1],[-w/2,1]])}})}
  return o.hs[n-1]}

// glass in any plane: q = lower left, lower right, upper right, upper left
export function pane(q,hint,type=4,seed=7,frame=[62,66,70]){const B=K.B,M0=B.M,S=[B.m,B.c,B.emis,B.p2,B.flag],[a,b,c,d]=q,x=[0,1,2].map(i=>b[i]-a[i]),y=[0,1,2].map(i=>d[i]-a[i]);let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=hyp(...n)||1,s=n[0]*hint[0]+n[1]*hint[1]+n[2]*hint[2]<0?-l:l;n=n.map(v=>v/s);B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.min(255,Math.round(hyp(...x)*12));B.emis=Math.min(255,Math.round(hyp(...y)*12));B.p2=seed&255;B.flag=type;B.c=frame;
  const id=q.map((p,i)=>B.v(...P(p[0],p[1]),p[2],n[0]*U[0]+n[1]*V[0],n[0]*U[1]+n[1]*V[1],n[2],i===1||i===2?1:0,i>1?1:0,1/2048,1/2048,i>1?.7:.85));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3]);B.M=M0;[B.m,B.c,B.emis,B.p2,B.flag]=S}
