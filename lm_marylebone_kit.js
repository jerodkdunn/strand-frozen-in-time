// Small kit shared by the Marylebone landmarks: local axes, storeys of walls with openings, surrounds, canted bays, shaped gables, mansards, chimneys.
// Local axes: u runs along the main front, v runs back from it; walls are walked anticlockwise so that they face outwards.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{glass}from'./facade.js?v=4d62eca2';
const PI=Math.PI,cos=Math.cos,sin=Math.sin;
export function kit(c,O,deg,kind='hero'){
  const B=c.B,low=!!B.low,t=deg*PI/180,U=[cos(t),sin(t)],V=[-sin(t),cos(t)],K={B,low,ctx:c,U,V,deg,seed:1};
  K.P=(u,v)=>[O[0]+U[0]*u+V[0]*v,O[1]+U[1]*u+V[1]*v];
  K.loc=(x,y)=>[(x-O[0])*U[0]+(y-O[1])*U[1],(x-O[0])*V[0]+(y-O[1])*V[1]];
  K.hd=(du,dv)=>Math.atan2(U[0]*du+V[0]*dv,U[1]*du+V[1]*dv)*180/PI;
  K.mt=(m,col,k=1)=>{B.m=m;B.c=k===1?col:col.map(v=>Math.min(255,v*k));B.flag=0;B.p2=0};
  K.at=(u,v,k=kind)=>B.sel(...K.P(u,v),k);
  K.on=(F,k=kind)=>{const p=F.at(F.L/2,0);B.sel(p[0],p[1],k)};
  K.bake=(b,f)=>{const o=B.bake;B.bake=b;f();B.bake=o};
  const turn=(a,b,q)=>{const x0=b[0]-a[0],y0=b[1]-a[1],x1=q[0]-b[0],y1=q[1]-b[1];return Math.tan(Math.atan2(x0*y1-y0*x1,x0*x1+y0*y1)/2)};
  // light map for a wall: always the same calls, whatever the version
  K.lit=(F,hb,ht,res=.9)=>{F.R=null;if(hb!=null&&F.L>1.1){const R=B.rect(F.L,ht-hb,res);R.y0=hb;R.pts=F.p;F.R=R}return F};
  K.path=(pts,hb,ht,res,closed=0)=>{const n=pts.length,o=[];for(let i=0;i<(closed?n:n-1);i++){const a=pts[i],b=pts[(i+1)%n],p=closed||i?pts[(i+n-1)%n]:null,q=closed||i<n-2?pts[(i+2)%n]:null;o.push(K.lit(new Frame([K.P(a[0],a[1]),K.P(b[0],b[1])],p?turn(p,a,b):0,q?turn(a,b,q):0),hb,ht,res))}return o};
  // the three faces of a canted bay standing on wall F: half width a at the wall, b at the front, d out
  K.cant=(F,s,a,b,d,hb,ht,res)=>{const q=(x,y)=>F.at(x,y).slice(0,2),P=[q(s-a-1,0),q(s-a,0),q(s-b,d),q(s+b,d),q(s+a,0),q(s+a+1,0)];return[1,2,3].map(i=>K.lit(new Frame([P[i],P[i+1]],turn(P[i-1],P[i],P[i+1]),turn(P[i],P[i+1],P[i+2])),hb,ht,res))};
  K.sub=(F,s0,d0,s1,d1)=>{const a=F.at(s0,d0),b=F.at(s1,d1),G=new Frame([[a[0],a[1]],[b[0],b[1]]]);G.R=null;return G};
  K.ring=(pts,hb,ht,res)=>K.path(pts,hb,ht,res,1);
  K.line=(a,b,hb,ht,res)=>K.lit(new Frame([K.P(...a),K.P(...b)]),hb,ht,res);
  K.poly=(pts,h,up=1)=>B.poly(pts.map(p=>K.P(p[0],p[1])),[],h,up,c.triF);
  K.flat=(pts,h,up=1)=>B.poly(pts,[],h,up,c.triF);
  const e0=(F,a,d)=>a<=.001?-(F.k0||0)*d:a,e1=(F,z,d)=>z>=F.L-.001?F.L+(F.k1||0)*d:z;K.e0=e0;K.e1=e1;
  K.bx=(F,a,z,h0,h1,d0,d1,f='flrt',ao=1)=>B.box(F,e0(F,a,d1),e1(F,z,d1),h0,h1,d0,d1,f,ao);
  K.mould=(F,pr,a=0,z=F.L,o)=>B.mould(F,a,z,pr,o);
  // a moulded course: 'x' out, 'h' high
  K.str=(F,y,h,x,a=0,z=F.L,d=0)=>B.mould(F,a,z,low?[[d,y],[d+x,y+h*.6],[d,y+h]]:[[d,y],[d+x*.42,y+h*.14],[d+x*.42,y+h*.36],[d+x,y+h*.6],[d+x,y+h*.86],[d,y+h*1.03]]);
  // upright block in local axes: centre, half sizes
  K.blk=(u,v,a,b,h0,h1,f='flrkt',rot=0)=>{const co=cos(rot),si=sin(rot),q=(x,y)=>K.P(u+x*co-y*si,v+x*si+y*co),C=[q(-a,-b),q(a,-b),q(a,b),q(-a,b)],N='frkl';for(let i=0;i<4;i++)if(f.includes(N[i])){const F=new Frame([C[i],C[(i+1)%4]]);B.panel(F,0,F.L,h0,h1,0)}if(f.includes('t'))K.flat(C,h1,1);if(f.includes('b'))K.flat(C,h0,-1)};
  // ring of four mouldings round a block
  K.cap=(u,v,a,b,pr)=>{for(const F of K.ring([[u-a,v-b],[u+a,v-b],[u+a,v+b],[u-a,v+b]]))B.mould(F,0,F.L,pr)};
  // free quad and sloping surface in local axes (p=[u,v,h])
  K.quad=(a,b,d,e,pl='f',ao=1)=>{const x=[a,b,d,e].map(p=>{const q=K.P(p[0],p[1]);return[q[0],q[1],p[2]]}),s=(i,j)=>[0,1,2].map(k=>x[j][k]-x[i][k]),m=s(0,1),w=s(0,x[3][0]===x[0][0]&&x[3][1]===x[0][1]&&x[3][2]===x[0][2]?2:3),n=[m[1]*w[2]-m[2]*w[1],m[2]*w[0]-m[0]*w[2],m[0]*w[1]-m[1]*w[0]],l=Math.hypot(...n)||1,L=Math.hypot(m[0],m[1])||1,N=n.map(k=>k/l),id=x.map(p=>{const d0=[p[0]-x[0][0],p[1]-x[0][1]],U_=(d0[0]*m[0]+d0[1]*m[1])/L,cr=(d0[1]*m[0]-d0[0]*m[1])/L;return B.v(p[0],p[1],p[2],N[0],N[1],N[2],U_,pl==='t'?cr:Math.hypot(p[2]-x[0][2],pl==='s'?0:cr),1/2048,1/2048,ao)});B.tri(id[0],id[1],id[2]);if(x[3].some((z,i)=>Math.abs(z-x[2][i])>1e-6))B.tri(id[0],id[2],id[3])};
  // slopes between two rings of corners (same count)
  K.slope=(p0,h0,p1,h1,skip=()=>0)=>p0.forEach((a,i)=>{if(skip(i))return;const n=p0.length,b=p0[(i+1)%n],e=p1[(i+1)%n],d=p1[i],h=(q,z)=>[q[0],q[1],q[2]??z];K.quad(h(a,h0),h(b,h0),h(e,h1),h(d,h1))});
  K.inset=(pts,d)=>{const D=Array.isArray(d)?d:pts.map(()=>d),n=pts.length,L=pts.map((a,i)=>{const b=pts[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/l,y=(b[1]-a[1])/l;return[a[0]-y*D[i],a[1]+x*D[i],x,y]});return L.map((b,i)=>{const a=L[(i+n-1)%n],k=a[2]*b[3]-a[3]*b[2];if(Math.abs(k)<.02)return[b[0],b[1]];const s=((b[0]-a[0])*b[3]-(b[1]-a[1])*b[2])/k;return[a[0]+a[2]*s,a[1]+a[3]*s]})};
  // ---- openings
  K.op=(s,w,y0,y1,o={})=>({a:s-w/2,z:s+w/2,y0,y1,sp:o.arch?y1-(o.rise??w/2):y1,...o});
  const nseg=r=>low?(r>1.2?6:4):r>1.2?14:8,crv=(p,x)=>{const s=(p.a+p.z)/2,r=(p.z-p.a)/2,q=(x-s)/r;return p.sp+(p.y1-p.sp)*Math.sqrt(Math.max(0,1-q*q))};
  K.wall=(F,a,z,h0,h1,d=0,ops=[])=>{const X=[a,z];for(const p of ops)for(const x of[p.a,p.z])if(x>a+.01&&x<z-.01)X.push(x);X.sort((p,q)=>p-q);X[0]=e0(F,a,d);X[X.length-1]=e1(F,z,d);
    for(let i=0;i<X.length-1;i++){const x0=X[i],x1=X[i+1];if(x1-x0<.004)continue;let y=h0;for(const p of ops.filter(p=>p.a<x0+.005&&p.z>x1-.005).sort((p,q)=>p.y0-q.y0)){if(p.y0>y+.005)B.panel(F,x0,x1,y,Math.min(h1,p.y0),d);
      if(p.y1>p.sp+.01){const s=(p.a+p.z)/2,r=(p.z-p.a)/2,n=nseg(r),S=k=>s-r*cos(PI*k/n);for(let k=0;k<n;k++){const a=S(k),b=S(k+1);B.q(F,[a,crv(p,a),d],[b,crv(p,b),d],[b,p.y1,d],[a,p.y1,d],[0,0,1])}}y=Math.max(y,p.y1)}if(h1>y+.005)B.panel(F,x0,x1,y,h1,d)}};
  K.rev=(F,p,d,D,sill=1)=>{const w=[.85,.55,.55,.9];B.q(F,[p.a,p.y0,d],[p.a,p.y0,d-D],[p.a,p.sp,d-D],[p.a,p.sp,d],[1,0,0],'s',w);B.q(F,[p.z,p.y0,d],[p.z,p.y0,d-D],[p.z,p.sp,d-D],[p.z,p.sp,d],[-1,0,0],'s',w);if(sill)B.q(F,[p.a,p.y0,d],[p.z,p.y0,d],[p.z,p.y0,d-D],[p.a,p.y0,d-D],[0,1,0],'t',[1,1,.6,.6]);
    if(p.y1<=p.sp+.01)B.q(F,[p.a,p.y1,d],[p.z,p.y1,d],[p.z,p.y1,d-D],[p.a,p.y1,d-D],[0,-1,0],'t',[.6,.6,.35,.35]);else{const s=(p.a+p.z)/2,r=(p.z-p.a)/2,R=p.y1-p.sp,n=nseg(r);for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,m=(t+u)/2,a=[s+cos(t)*r,p.sp+sin(t)*R],b=[s+cos(u)*r,p.sp+sin(u)*R];B.q(F,[...a,d],[...b,d],[...b,d-D],[...a,d-D],[-cos(m),-sin(m),0],'s',[.75,.75,.4,.4])}}};
  K.gl=(F,p,d,ty=0,col=[238,236,228])=>glass(B,F,p.a,p.z,p.y0,p.y1,d,ty,(K.seed+=37)&255,col,p.y1>p.sp+.01?{arch:p.y1-p.sp}:{});
  // swept ring round a centre on a wall: profile [[radius,d],...], angles from the right, anticlockwise
  K.arc=(F,s,h,pr,a0=0,a1=PI,n=nseg(pr[0][0]),e=1)=>{if(pr[0][0]>pr[pr.length-1][0]+.001)pr=pr.slice().reverse();for(let j=0;j<pr.length-1;j++){const[r0,d0]=pr[j],[r1,d1]=pr[j+1],l=Math.hypot(r1-r0,d1-d0)||1,nr=-(d1-d0)/l,nd=(r1-r0)/l;for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,m=(t+u)/2,Q=(v,r,d)=>[s+cos(v)*r,h+sin(v)*r*e,d];B.q(F,Q(t,r0,d0),Q(u,r0,d0),Q(u,r1,d1),Q(t,r1,d1),[cos(m)*nr,sin(m)*nr,nd],Math.abs(nr)>.7?'s':'f',nr<-.5?[.5,.5,.6,.6]:null)}}};
  // flat plate on a wall from its outline [[s,h],...] (anticlockwise seen from outside): face at d1, edges back to d0
  K.plate=(F,pts,d0,d1,o={})=>{const T=c.triF(pts,o.holes||[]),all=pts.concat(...(o.holes||[])),id=all.map(p=>B.fv(F,p[0],p[1],d1,0,0,1,p[0],p[1],1));for(const q of T)B.tri(id[q[0]],id[q[1]],id[q[2]]);if(o.back){const ib=all.map(p=>B.fv(F,p[0],p[1],d0,0,0,-1,p[0],p[1],.9));for(const q of T)B.tri(ib[q[0]],ib[q[1]],ib[q[2]])}
    if(o.edge!==0)for(let i=0;i<pts.length;i++){if(o.skip?.(i))continue;const a=pts[i],b=pts[(i+1)%pts.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<.01)continue;const n=[dy/l,-dx/l,0];B.q(F,[a[0],a[1],d0],[b[0],b[1],d0],[b[0],b[1],d1],[a[0],a[1],d1],n,Math.abs(n[1])>.6?'t':'s')}};
  // a coping or strip that follows an outline: width w inwards, proud by x
  K.trim=(F,pts,w,d0,d1,closed=0)=>{const n=pts.length;for(let i=0;i<(closed?n:n-1);i++){const a=pts[i],b=pts[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<.01)continue;const nx=-dy/l*w,ny=dx/l*w,p=[a[0]+nx,a[1]+ny],q=[b[0]+nx,b[1]+ny];B.q(F,[...a,d1],[...b,d1],[...q,d1],[...p,d1],[0,0,1]);B.q(F,[...a,d0],[...b,d0],[...b,d1],[...a,d1],[dy/l,-dx/l,0],Math.abs(dx)>Math.abs(dy)?'t':'s');if(!low)B.q(F,[...p,d1-.12],[...q,d1-.12],[...q,d1],[...p,d1],[-dy/l,dx/l,0],'s',[.5,.5,.7,.7])}};
  // balusters: turned in the full version, square in the other
  K.bal=(F,a,z,h,ht,d0,d1,o={})=>{const m=(d0+d1)/2,pw=o.pw??.34,cp=.15,np=Math.max(1,Math.round((z-a)/(o.pier||2.6)));B.box(F,a,z,h,h+.16,d0,d1,'flrt');B.box(F,a,z,h+ht-cp,h+ht,d0-.03,d1+.05,'ftblr');if(o.back){const G=new Frame([F.at(z,d0),F.at(a,d0)].map(p=>[p[0],p[1]]));B.panel(G,0,G.L,h,h+.16,0);B.panel(G,0,G.L,h+ht-cp,h+ht,.03)}
    const P=[];for(let i=0;i<=np;i++){const s=a+(z-a-pw)*i/np;P.push(s);if(!o.nopier||(i&&i<np))B.box(F,s,s+pw,h,h+ht+.02,d0-.02,d1+.03,'flrt')}
    for(let i=0;i<np;i++){const x0=P[i]+pw,x1=P[i+1],n=Math.max(1,Math.floor((x1-x0)/(low?.5:.3)));for(let k=0;k<n;k++){const s=x0+(k+.5)*(x1-x0)/n,r=low?.085:.07,y0=h+.16,y1=h+ht-cp;if(low){B.q(F,[s-r,y0,m],[s+r,y0,m],[s+r,y1,m],[s-r,y1,m],[0,0,1]);continue}const ym=y0+(y1-y0)*.38;for(const[A,Z,ra,rb]of[[y0,ym,r*.7,r*1.3],[ym,y1,r*1.3,r*.55]]){B.q(F,[s-ra,A,m+ra],[s+ra,A,m+ra],[s+rb,Z,m+rb],[s-rb,Z,m+rb],[0,0,1]);B.q(F,[s-ra,A,m-ra],[s-ra,A,m+ra],[s-rb,Z,m+rb],[s-rb,Z,m-rb],[-1,0,0],'s');B.q(F,[s+ra,A,m+ra],[s+ra,A,m-ra],[s+rb,Z,m-rb],[s+rb,Z,m+rb],[1,0,0],'s')}}}};
  // one storey of wall: openings with their glass and dressings. W=[{s,w,y0,y1,arch,k,ty}] ; k names the dressing
  K.storey=(F,a,z,h0,h1,W,o={})=>{const d=o.d||0,ops=W.map(w=>K.op(w.s,w.w,w.y0,w.y1,{arch:w.arch,rise:w.rise}));K.on(F);o.wm?.();const fl=low&&!o.cut;K.bake(o.bake!==false,()=>K.wall(F,a,z,h0,h1,d,fl?ops.filter(p=>p.y1>p.sp+.01):ops));
    W.forEach((w,i)=>{const p=ops[i],D=w.dep??.2;(w.rm||o.tm||o.wm)?.();if(!low)K.rev(F,p,d,D);K.gl(F,p,low?d+(fl&&p.y1<=p.sp+.01?.045:-.06):d-D,w.ty??o.ty??0,w.fr??o.fr);(w.dress||o.dress)?.(F,p,d,w)})};
  // rails, pipes
  K.pipe=(F,s,h0,h1,d=.12,r=.06)=>{K.mt(MAT.PLAIN,[34,30,30]);B.box(F,s-r,s+r,h0,h1,d-r*2,d,'flr')};
  K.rail=(pts,h0,ht,o={})=>{const col=o.col||[26,27,29];for(let i=0;i<pts.length-1;i++){const F=new Frame([K.P(...pts[i]),K.P(...pts[i+1])]),G=new Frame([K.P(...pts[i+1]),K.P(...pts[i])]),p=F.at(F.L/2,0);B.sel(p[0],p[1],'hi');K.mt(MAT.PLAIN,col);const g0=o.gh?o.gh(...pts[i]):h0,g1=o.gh?o.gh(...pts[i+1]):h0,g=Math.min(g0,g1);if(low){B.flag=10;for(const X of[F,G])B.q(X,[0,g,0],[X.L,g,0],[X.L,g+ht,0],[0,g+ht,0],[0,0,1]);B.flag=0;continue}
    for(const y of[.12,ht-.14])B.box(F,0,F.L,g+y,g+y+.04,-.02,.02,'ftb');for(const y of[.12,ht-.14])B.panel(G,0,G.L,g+y,g+y+.04,.02);const n=Math.round(F.L/.13);for(let k=0;k<n;k++){const s=(k+.5)*F.L/n,r=.011,T=g+ht+(k%8?0:.1);B.q(F,[s-r,g,r],[s+r,g,r],[s+r,T,r],[s-r,T,r],[0,0,1]);B.q(F,[s-r,g,-r],[s-r,g,r],[s-r,T,r],[s-r,T,-r],[-1,0,0],'s');B.q(F,[s+r,g,r],[s+r,g,-r],[s+r,T,-r],[s+r,T,r],[1,0,0],'s')}}};
  K.sweep=inside=>{const D=c.D;if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],.5));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}for(const k in c.inst||{})if(Array.isArray(c.inst[k]))c.inst[k]=c.inst[k].filter(q=>typeof q?.[0]!=='number'||!inside(q[0],q[1],.5))};
  K.solid=(pts,skip=()=>0)=>pts.forEach((p,i)=>{if(!skip(i))c.colliders.push(['w',...K.P(p[0],p[1]),...K.P(...pts[(i+1)%pts.length].slice(0,2))])});
  return K;
}
export const inside=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
// take the survey's buildings out so that the landmark can stand in their place
export const claim=(c,nums,name)=>{const S=new Set(nums);for(const b of c.D.b)if(S.has(b.i)||S.has(b.o))b.hero=name};
