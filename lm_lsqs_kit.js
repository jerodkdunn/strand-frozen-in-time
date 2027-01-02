// Shared tools of the Leicester Square pieces: axes, sloped sweeps along a line, leaves, small street things, signs.
import{MAT,Frame}from'./builder.js?v=bfe8897f';import{kit,inside}from'./lm_marylebone_kit.js?v=bfe8897f';import{sign}from'./facade.js?v=bfe8897f';
export{MAT,Frame,inside,sign};
export const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
export const local=(ctx,O=[0,0],deg=0,kind='hero')=>{const K=kit(ctx,O,deg,kind),B=K.B,low=K.low;
  // a cross-section [[d,h],...] (d to the right of travel, h above the ground line) swept along points that may climb; lit from the ground map
  K.sweep2=(pts,pr,g,o={})=>{const n=pts.length,N=[],S=[0];for(let i=0;i<n-1;i++)S.push(S[i]+hyp(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]));
    const D=pts.slice(1).map((b,i)=>{const a=pts[i],l=S[i+1]-S[i]||1;return[(b[1]-a[1])/l,(a[0]-b[0])/l]});for(let i=0;i<n;i++){const a=D[Math.max(0,i-1)],b=D[Math.min(n-2,i)],k=1/Math.max(.4,(1+a[0]*b[0]+a[1]*b[1])/2);N.push([(a[0]+b[0])/2*k,(a[1]+b[1])/2*k])}
    const fl=B.flag;B.flag=o.flag??1;for(let i=0;i<n-1;i++){const m=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];B.sel(m[0],m[1],o.kind||'hi');let v=0;for(let j=0;j<pr.length-1;j++){const[d0,h0]=pr[j],[d1,h1]=pr[j+1],e=hyp(d1-d0,h1-h0);if(e<1e-4)continue;const u=(h1-h0)/e,w=(d0-d1)/e,q=[];
        for(const k of[i,i+1])for(const[d,h,y]of[[d0,h0,v],[d1,h1,v+e]]){const a=o.smooth?N[k]:D[i];q.push(B.v(pts[k][0]+N[k][0]*d,pts[k][1]+N[k][1]*d,g[k]+h,a[0]*u,a[1]*u,w,S[k],y,0,0,o.ao?.[j]??1))}B.tri(q[0],q[2],q[3]);B.tri(q[0],q[3],q[1]);v+=e}}
    if(o.caps)for(const[k,e]of[[0,-1],[n-1,1]]){const a=D[Math.min(k,n-2)],q=pr.map(([d,h])=>B.v(pts[k][0]+N[k][0]*d,pts[k][1]+N[k][1]*d,g[k]+h,-a[1]*e,a[0]*e,0,d,h,0,0,1));for(let j=1;j<q.length-1;j++)B.tri(q[0],q[j],q[j+1])}B.flag=fl};
  // a rough ball of leaves
  K.bush=(x,y,h,r,t,c=[54,78,34],ry=1)=>{const n=low?5:7,m=low?2:4,V=[];B.sel(x,y,'hi');B.flag=21;B.m=MAT.GRASS;B.c=c;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i*2*PI/n+t,v=-PI/2+PI*j/m,k=i%n,q=r*(1+.2*sin(k*2.3+j*1.9+t*5)),N=[cos(u)*cos(v),sin(u)*cos(v),sin(v)];V.push(B.v(x+N[0]*q,y+N[1]*q,h+N[2]*q*ry,...N,u*r+t,.3+v*r*.5+r,0,0,1))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;if(j)B.tri(V[a],V[a+1],V[a+n+2]);if(j<m-1)B.tri(V[a],V[a+n+2],V[a+n+1])}B.flag=0};
  // a box standing free, axes turned by rot: half sizes a,b
  K.cube=(x,y,a,b,h0,h1,rot=0,f='frklt')=>{const c=cos(rot),s=sin(rot),q=(u,v)=>[x+u*c-v*s,y+u*s+v*c],C=[q(-a,-b),q(a,-b),q(a,b),q(-a,b)],N='frkl';for(let i=0;i<4;i++)if(f.includes(N[i]))B.panel(new Frame([C[i],C[(i+1)%4]]),0,hyp(C[i][0]-C[(i+1)%4][0],C[i][1]-C[(i+1)%4][1]),h0,h1,0);if(f.includes('t'))B.poly(C,[],h1,1,ctx.triF)};
  // a thin bar between two points in space
  K.bar=(a,b,r,n=3)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...d)||1,t=d.map(v=>v/l),u=Math.abs(t[2])>.9?[1,0,0]:[-t[1]/hyp(t[0],t[1]),t[0]/hyp(t[0],t[1]),0],w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],A=[];for(let i=0;i<=n;i++){const q=i*2*PI/n,N=[0,1,2].map(k=>u[k]*cos(q)+w[k]*sin(q));A.push([a,b].map((p,k)=>B.v(p[0]+N[0]*r,p[1]+N[1]*r,p[2]+N[2]*r,...N,i*r,k*l,0,0,1)))}for(let i=0;i<n;i++){B.tri(A[i][0],A[i+1][0],A[i+1][1]);B.tri(A[i][0],A[i+1][1],A[i][1])}};
  K.bin=(x,y,rot)=>{const g=ctx.raw(x,y);B.sel(x,y,'hi');K.mt(MAT.PLAIN,[24,25,27]);K.cube(x,y,.42,.27,g,g+.95,rot,'frkl');const c=cos(rot),s=sin(rot),P=(u,v,h)=>[x+u*c-v*s,y+u*s+v*c,g+h];K.mt(MAT.PLAIN,[158,156,150]);
    const q=(a,b,c2,d)=>{const V=[a,b,c2,d],e=[0,1,2].map(k=>V[1][k]-V[0][k]),f=[0,1,2].map(k=>V[2][k]-V[0][k]);let N=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=hyp(...N)||1;N=N.map(v=>v/l*(N[2]<0?-1:1));const id=V.map(p=>B.v(p[0],p[1],p[2],...N,p[0],p[1],0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};
    q(P(-.3,-.08,1.18),P(.3,-.08,1.18),P(.3,.08,1.18),P(-.3,.08,1.18));K.mt(MAT.PLAIN,[30,31,33]);q(P(-.42,-.27,.95),P(.42,-.27,.95),P(.3,-.08,1.18),P(-.3,-.08,1.18));q(P(-.42,.27,.95),P(.42,.27,.95),P(.3,.08,1.18),P(-.3,.08,1.18));q(P(.42,-.27,.95),P(.42,.27,.95),P(.3,.08,1.18),P(.3,-.08,1.18));q(P(-.42,-.27,.95),P(-.42,.27,.95),P(-.3,.08,1.18),P(-.3,-.08,1.18));
    if(!low){K.mt(MAT.PLAIN,[182,150,78]);for(const h of[.84,.9])K.cube(x,y,.425,.275,g+h,g+h+.02,rot,'frkl');K.mt(MAT.PLAIN,[92,170,52]);q(P(-.36,-.235,1.0),P(-.1,-.235,1.0),P(-.1,-.12,1.14),P(-.28,-.12,1.14))}ctx.colliders.push([x,y,.42])};
  K.planter=(x,y,rot,w=.5,h=.75,t=1)=>{const g=ctx.raw(x,y);B.sel(x,y,'hi');K.mt(MAT.PLAIN,[30,31,33]);K.cube(x,y,w,w,g,g+h,rot);for(let i=0;i<(low?1:4);i++)K.bush(x+(low?0:(i%2-.5)*w*.9),y+(low?0:((i>>1)-.5)*w*.9),g+h+.22,w*(low?.95:.62),i+t,[[62,92,34],[74,104,40]][i%2],1.05);ctx.colliders.push([x,y,w])};
  // a flat frame w long, touching a curved wall at s
  K.tan=(F,s,w,d=0)=>{const a=F.at(s,d),f=F.at(s+.05,d),b=F.at(s-.05,d),l=hyp(f[0]-b[0],f[1]-b[1])||1,x=(f[0]-b[0])/l*w/2,y=(f[1]-b[1])/l*w/2,G=new Frame([[a[0]-x,a[1]-y],[a[0]+x,a[1]+y]]);G.R=null;return G};
  return K};
// walls shared by the four big buildings: openings in one storey of wall, stone-mullioned lights, plain backs
export const walls=(K)=>{const{B,low}=K,X={};
  // a stone window of n lights with an optional transom (share of the height); dressing proud by o.x
  X.mull=(F,p,n,o={})=>{const D=o.D??.24,mw=o.mw??.11,st=o.st,w=p.z-p.a,tr=o.tr,arch=p.y1>p.sp+.01;st();if(!low)K.rev(F,p,o.d||0,D);
    K.gl(F,p,low?(o.d||0)-.05:(o.d||0)-D,low&&n>1?1:o.ty??(o.fr?3:4),o.fr||[232,232,226]);if(low&&!o.keep)return;st();
    for(let i=1;i<n;i++){const s=p.a+w*i/n;B.box(F,s-mw/2,s+mw/2,p.y0,arch?p.y1-.05:p.y1,(o.d||0)-D,(o.d||0)-.06,'flr')}if(tr)B.box(F,p.a,p.z,p.y0+(p.y1-p.y0)*tr-mw/2,p.y0+(p.y1-p.y0)*tr+mw/2,(o.d||0)-D,(o.d||0)-.07,'ftb')};
  // surround: jambs, head and sill laid on the wall
  X.sur=(F,p,w,x,o={})=>{const d=o.d||0;if(low&&!o.keep){B.box(F,p.a-w,p.z+w,p.y1,p.y1+w*(o.hd??1),d,d+x,'fb');B.box(F,p.a-w,p.z+w,p.y0-(o.sill??w),p.y0,d,d+x,'ft');return}B.box(F,p.a-w,p.a,p.y0,p.y1,d,d+x,'flr');B.box(F,p.z,p.z+w,p.y0,p.y1,d,d+x,'flr');B.box(F,p.a-w,p.z+w,p.y1,p.y1+w*(o.hd??1),d,d+x,'flrtb');B.box(F,p.a-w-.05,p.z+w+.05,p.y0-(o.sill??w),p.y0,d,d+x+.06,'flrtb')};
  // plain wall with a grid of sash windows: fl=[[y0,y1],...]
  X.back=(F,h0,h1,fl,o={})=>{const L=F.L,n=Math.max(0,Math.floor((L-1)/(o.pitch||3.4))),W=o.w||1.2,ops=[];for(const[a,b]of fl)for(let i=0;i<n;i++)ops.push(K.op((i+.5)*L/n,W,a,b));K.on(F);o.wm();K.bake(true,()=>K.wall(F,0,L,h0,h1,0,low?[]:ops));if(n)for(const p of ops){if(!low){o.wm();K.rev(F,p,0,.14)}K.gl(F,p,low?.02:-.13,o.ty??0,o.fr||[226,226,220])}};
  return X};
