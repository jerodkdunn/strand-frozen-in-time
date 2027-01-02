// Small kit shared by the buildings round Broad Sanctuary: local axes, closed outlines with mitred corners, pierced walls, roofs laid on an outline.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
const PI=Math.PI;
export function kit(c,O,deg,kind='hero'){
  const B=c.B,low=!!B.low,t=deg*PI/180,U=[Math.cos(t),-Math.sin(t)],V=[Math.sin(t),Math.cos(t)];
  const K={B,low,ctx:c,Frame,MAT};
  K.P=(u,v)=>[O[0]+U[0]*u+V[0]*v,O[1]+U[1]*u+V[1]*v];
  K.loc=(x,y)=>[(x-O[0])*U[0]+(y-O[1])*U[1],(x-O[0])*V[0]+(y-O[1])*V[1]];
  K.mt=(m,col,k=1)=>{B.m=m;B.c=k===1?col:col.map(v=>Math.min(255,v*k));B.flag=0;B.p2=0};
  K.at=(u,v)=>B.sel(...K.P(u,v),kind);
  K.at2=f=>{const p=f.at(f.L/2,0);B.sel(p[0],p[1],kind)};
  K.bake=(b,f)=>{const o=B.bake;B.bake=b;f();B.bake=o};
  K.e0=(F,a,d)=>a<=.001?-(F.k0||0)*d:a;K.e1=(F,z,d)=>z>=F.L-.001?F.L+(F.k1||0)*d:z;
  const turn=(a,b,q)=>{const x0=b[0]-a[0],y0=b[1]-a[1],x1=q[0]-b[0],y1=q[1]-b[1];return Math.tan(Math.atan2(x0*y1-y0*x1,x0*x1+y0*y1)/2)};
  K.rect=(F,hb,ht,res=.8)=>{F.R=null;if(F.L>1.1){const R=B.rect(F.L,ht-hb,res);R.y0=hb;R.pts=F.p;F.R=R}return F};
  // pts anticlockwise in local axes -> one frame a side, [name] optional; rects only where hb,ht are given
  K.ring=(pts,hb,ht,res)=>pts.map((a,i)=>{const n=pts.length,p=pts[(i+n-1)%n],b=pts[(i+1)%n],q=pts[(i+2)%n],F=new Frame([K.P(a[0],a[1]),K.P(b[0],b[1])],turn(p,a,b),turn(a,b,q));F.key=a[2];F.i=i;if(hb!=null)K.rect(F,hb,ht,res);return F});
  K.line=(a,b,hb,ht)=>{const F=new Frame([K.P(...a),K.P(...b)]);if(hb!=null)K.rect(F,hb,ht);return F};
  K.inset=(pts,d)=>{const D=Array.isArray(d)?d:pts.map(()=>d),n=pts.length,L=pts.map((a,i)=>{const b=pts[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/l,y=(b[1]-a[1])/l;return[a[0]-y*D[i],a[1]+x*D[i],x,y]});return L.map((b,i)=>{const a=L[(i+n-1)%n],k=a[2]*b[3]-a[3]*b[2];if(Math.abs(k)<.02)return[b[0],b[1]];const s=((b[0]-a[0])*b[3]-(b[1]-a[1])*b[2])/k;return[a[0]+a[2]*s,a[1]+a[3]*s]})};
  K.poly=(pts,h,up=1)=>B.poly(pts.map(p=>K.P(p[0],p[1])),[],h,up,c.triF);
  // sloping quads between two outlines of the same number of corners
  K.slope=(p0,h0,p1,h1,skip=()=>0)=>{p0.forEach((a,i)=>{if(skip(i))return;const n=p0.length,b=p0[(i+1)%n],c1=p1[(i+1)%n],d1=p1[i],A=K.P(a[0],a[1]),Bq=K.P(b[0],b[1]),F=new Frame([A,Bq]);F.R=null;const D=(q,h)=>{const x=K.P(q[0],q[1]),s=(x[0]-A[0])*F.tx+(x[1]-A[1])*F.ty,d=(x[0]-A[0])*F.nx+(x[1]-A[1])*F.ny;return[s,h,d]},c2=D(c1,h1),d2=D(d1,h1),run=-(c2[2]+d2[2])/2,r=h1-h0,l=Math.hypot(run,r)||1;B.q(F,[0,h0,0],[F.L,h0,0],c2,d2,[0,run/l,r/l],run>r?'t':'f')})};
  // openings {a,z,y0,y1}; wall with holes, and reveals
  K.op=(s,hw,y0,y1,o={})=>({a:s-hw,z:s+hw,y0,y1,...o});
  K.wall=(F,a,z,h0,h1,d=0,ops=[],ao)=>{const X=[a,z];for(const p of ops)for(const x of[p.a,p.z])if(x>a+.01&&x<z-.01)X.push(x);X.sort((p,q)=>p-q);X[0]=K.e0(F,a,d);X[X.length-1]=K.e1(F,z,d);for(let i=0;i<X.length-1;i++){const x0=X[i],x1=X[i+1];if(x1-x0<.004)continue;let y=h0;for(const p of ops.filter(p=>p.a<x0+.005&&p.z>x1-.005).sort((p,q)=>p.y0-q.y0)){if(p.y0>y+.005)B.panel(F,x0,x1,y,Math.min(h1,p.y0),d,ao);y=Math.max(y,p.y1)}if(h1>y+.005)B.panel(F,x0,x1,y,h1,d,ao)}};
  K.rev=(F,p,d,D,sill=1)=>{const w=[.85,.55,.55,.9];B.q(F,[p.a,p.y0,d],[p.a,p.y0,d-D],[p.a,p.y1,d-D],[p.a,p.y1,d],[1,0,0],'s',w);B.q(F,[p.z,p.y0,d],[p.z,p.y0,d-D],[p.z,p.y1,d-D],[p.z,p.y1,d],[-1,0,0],'s',w);if(sill)B.q(F,[p.a,p.y0,d],[p.z,p.y0,d],[p.z,p.y0,d-D],[p.a,p.y0,d-D],[0,1,0],'t',[1,1,.6,.6]);B.q(F,[p.a,p.y1,d],[p.z,p.y1,d],[p.z,p.y1,d-D],[p.a,p.y1,d-D],[0,-1,0],'t',[.6,.6,.35,.35])};
  K.bx=(F,a,z,h0,h1,d0,d1,f='flrt',ao=1)=>B.box(F,K.e0(F,a,d1),K.e1(F,z,d1),h0,h1,d0,d1,f,ao);
  K.mould=(F,pr,a=0,z=F.L,o)=>B.mould(F,a,z,pr,o);
  K.free=(u,v,w,d,h0,h1,f='flrt')=>{ // upright block in local axes: centre, width, depth; f may also hold k for the back
    const F=new Frame([K.P(u-w/2,v-d/2),K.P(u+w/2,v-d/2)]);F.R=null;B.box(F,0,w,h0,h1,-d,0,f);if(f.includes('k')){const G=new Frame([K.P(u+w/2,v+d/2),K.P(u-w/2,v+d/2)]);G.R=null;B.panel(G,0,w,h0,h1,0)}return F};
  K.sky=f=>{const r=f.R;f.R=null;return()=>{f.R=r}};
  K.sweep=(D,inside)=>{if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],.8));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}for(const k in c.inst||{})if(Array.isArray(c.inst[k]))c.inst[k]=c.inst[k].filter(q=>typeof q?.[0]!=='number'||!inside(q[0],q[1],.4));if(D.fence)D.fence=D.fence.filter(f=>!f[1]?.some?.(p=>inside(p[0],p[1],-.6)));if(D.gates)D.gates=D.gates.filter(g=>!inside(g[0],g[1],.3))};
  K.walls=(pts,skip=()=>0)=>pts.forEach((p,i)=>{if(!skip(i))c.colliders.push(['w',...K.P(p[0],p[1]),...K.P(...pts[(i+1)%pts.length].slice(0,2))])});
  return K;
}
