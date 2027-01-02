// Tools shared by the buildings of Langham Place: walls with rows of openings, sloping roofs, mouldings that follow a plan.
import{MAT,Frame}from'./builder.js?v=3c857997';
import{glass}from'./facade.js?v=3c857997';
export const LM0=1/2048;
export class Kit{
  constructor(ctx){this.ctx=ctx;this.B=ctx.B;this.low=!!ctx.B.low;this.seed=7}
  m(m,c,k=1){const B=this.B;B.m=m;B.c=k===1?c:c.map(v=>Math.min(255,v*k));B.flag=0}
  sel(p,k='hero'){this.B.sel(p[0],p[1],k)}
  bake(b,f){const o=this.B.bake;this.B.bake=b;f();this.B.bake=o}
  // a wall path with room for its baked light; always called alike in both versions
  fr(pts,hb,ht,res=.8,k0=0,k1=0){const B=this.B,F=new Frame(pts,k0,k1);F.R=null;if(hb!=null&&F.L>.9&&ht>hb){const R=B.rect(F.L,ht-hb,res);R.y0=hb;R.pts=pts;F.R=R}return F}
  bare(pts,k0=0,k1=0){const F=new Frame(pts,k0,k1);F.R=null;return F}
  // wall from s=a to z, h0 to h1, cut by openings {a,z,y0,y1}; joined up into as few panels as will do
  wall(F,a,z,h0,h1,ops=[],d=0){const B=this.B,E=1e-3,Y=[h0,h1];ops=ops.filter(o=>o.z>a+E&&o.a<z-E&&o.y1>h0+E&&o.y0<h1-E);for(const o of ops)for(const y of[o.y0,o.y1])if(y>h0+E&&y<h1-E)Y.push(y);Y.sort((p,q)=>p-q);let run=null;
    const put=(r)=>{for(const[s,t]of r.I)B.panel(F,s,t,r.y0,r.y1,d)};
    for(let i=0;i<Y.length-1;i++){const y0=Y[i],y1=Y[i+1];if(y1-y0<E)continue;const m=(y0+y1)/2,C=ops.filter(o=>o.y0<m&&o.y1>m).sort((p,q)=>p.a-q.a),I=[];let s=a;for(const o of C){if(o.a>s+E)I.push([s,o.a]);s=Math.max(s,o.z)}if(z>s+E)I.push([s,z]);const k=JSON.stringify(I.map(q=>q.map(v=>v.toFixed(3))));if(run&&run.k===k)run.y1=y1;else{if(run)put(run);run={k,I,y0,y1}}}if(run)put(run)}
  reveal(F,o,d,D,f='lrbt'){const B=this.B,{a,z,y0,y1}=o,w=[.85,.5,.5,.9];if(f.includes('l'))B.q(F,[a,y0,d],[a,y0,d-D],[a,y1,d-D],[a,y1,d],[1,0,0],'s',w);if(f.includes('r'))B.q(F,[z,y0,d],[z,y0,d-D],[z,y1,d-D],[z,y1,d],[-1,0,0],'s',w);if(f.includes('b'))B.q(F,[a,y0,d],[z,y0,d],[z,y0,d-D],[a,y0,d-D],[0,1,0],'t',[1,1,.6,.6]);if(f.includes('t'))B.q(F,[a,y1,d],[z,y1,d],[z,y1,d-D],[a,y1,d-D],[0,-1,0],'t',[.6,.6,.35,.35])}
  // the window itself: jambs, glass
  win(F,o,d=0,D=.3,t=1,col=[60,62,60]){this.reveal(F,o,d,D);glass(this.B,F,o.a,o.z,o.y0,o.y1,d-D,o.t??t,(this.seed+=37)&255,o.c??col)}
  // flat or sloping face through 3-D points [x,y,h]; n = rough direction it should look
  face(P,n,o={}){const B=this.B,V=(a,b)=>a.map((v,i)=>b[i]-v),X=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];let N=[0,0,0];for(let i=1;i<P.length-1;i++){const c=X(V(P[0],P[i]),V(P[0],P[i+1]));N=N.map((v,k)=>v+c[k])}let l=Math.hypot(...N)||1;N=N.map(v=>v/l);if(N[0]*n[0]+N[1]*n[1]+N[2]*n[2]<0)N=N.map(v=>-v);
    const h=Math.hypot(N[0],N[1]),t=h>.02?[-N[1]/h,N[0]/h]:[1,0],I=P.map(p=>B.v(p[0],p[1],p[2],...N,p[0]*t[0]+p[1]*t[1],h>.02&&N[2]<.98?p[2]/Math.max(.3,h):-p[0]*t[1]+p[1]*t[0],LM0,LM0,o.ao??1));for(let i=1;i<P.length-1;i++)B.tri(I[0],I[i],I[i+1])}
  flat(pts,h,up=1,holes=[],o){this.B.poly(pts,holes,h,up,this.ctx.triF,o)}
  // upright block on a closed plan (counter-clockwise), with a lid
  block(pts,h0,h1,o={}){const n=pts.length;for(let i=0;i<n;i++){const F=this.bare([pts[i],pts[(i+1)%n]]);this.B.panel(F,0,F.L,h0,h1)}if(o.top!==0)this.flat(pts,h1)}
  bar(F,a,b,w,d,x=.06){const B=this.B,[s0,h0]=a,[s1,h1]=b,l=Math.hypot(s1-s0,h1-h0)||1,u=-(h1-h0)/l*w/2,v=(s1-s0)/l*w/2;B.q(F,[s0-u,h0-v,d],[s1-u,h1-v,d],[s1+u,h1+v,d],[s0+u,h0+v,d],[0,0,1]);if(x)for(const k of[1,-1])B.q(F,[s0+u*k,h0+v*k,d-x],[s1+u*k,h1+v*k,d-x],[s1+u*k,h1+v*k,d],[s0+u*k,h0+v*k,d],[u*k*2/w,v*k*2/w,0],'s',[.55,.55,.85,.85])}
  // a square rod between two points in space
  rod(a,b,w,o={}){const d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d)||1,t=d.map(v=>v/l),up=Math.abs(t[2])>.9?[1,0,0]:[0,0,1],X=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];let s=X(t,up);const q=Math.hypot(...s);s=s.map(v=>v/q*w/2);const r=X(t,s);const C=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>s.map((v,k)=>v*i+r[k]*j)),n=o.tri||this.low?3:4;for(let i=0;i<n;i++){const c=C[i],e=C[(i+1)%n],P=[a.map((v,k)=>v+c[k]),a.map((v,k)=>v+e[k]),b.map((v,k)=>v+e[k]),b.map((v,k)=>v+c[k])];this.face(P,c.map((v,k)=>v+e[k]))}}
}
// a path moved sideways by d (to the right of travel for +), corners mitred; closed rings too
export function shift(P,d,closed=false){const n=P.length,o=[],nr=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/l,-(b[0]-a[0])/l]};for(let i=0;i<n;i++){const a=i?nr(P[i-1],P[i]):closed?nr(P[n-1],P[0]):null,b=i<n-1?nr(P[i],P[i+1]):closed?nr(P[n-1],P[0]):null,u=a||b,v=b||a,k=Math.max(.35,1+u[0]*v[0]+u[1]*v[1]),q=Array.isArray(d)?d[i]:d;o.push([P[i][0]+(u[0]+v[0])/k*q,P[i][1]+(u[1]+v[1])/k*q])}return o}
export const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// the same path cut so that every piece is no longer than m, or evened into n equal pieces
export function even(P,n){const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+dist(P[i-1],P[i]));const L=S[S.length-1],o=[];for(let k=0;k<=n;k++){const s=L*k/n;let i=1;while(i<P.length-1&&S[i]<s)i++;o.push(lerp(P[i-1],P[i],(s-S[i-1])/(S[i]-S[i-1]||1)))}return o}
// rounded path through points (Catmull-Rom), k pieces to a span
export function curve(P,k=4){const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<k;j++){const t=j/k;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t)))}}o.push(P[P.length-1]);return o}
