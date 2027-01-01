// Roads that dip between retaining walls into a tunnel mouth. D.ramp: [{L:[[x,y]..],R:[[x,y]..],h:[level at each pair],tun:length of tunnel to show}], the mouth at the last pair.
// Everything returned here answers for one piece of the city: what the ground must leave open, how high the ramp is, and the ramp itself.
import{MAT,Frame}from'./builder.js?v=0de7d4dc';
const mix=(a,b,t)=>a+(b-a)*t,side=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
export function ramps(D,raw){
  const Q=[],RS=(D.ramp||[]).map(r=>{const S=[];r.L.forEach((l,i)=>{const k=r.R[i];S.push({l,r:k,flat:r.h[i]==null,h:r.h[i]??raw((l[0]+k[0])/2,(l[1]+k[1])/2)-.11})});for(let i=0;i<S.length-1;i++){const a=S[i],b=S[i+1];let q=[a.l,b.l,b.r,a.r],A=0;q.forEach((p,j)=>{const n=q[(j+1)%4];A+=p[0]*n[1]-n[0]*p[1]});Q.push({q:A>0?q:[...q].reverse(),a,b})}return{S,tun:r.tun||20}});
  if(!RS.length)return null;
  const X=Q.flatMap(z=>z.q.map(p=>p[0])),Y=Q.flatMap(z=>z.q.map(p=>p[1])),bx=[Math.min(...X)-3,Math.min(...Y)-3,Math.max(...X)+3,Math.max(...Y)+3],out=(x,y)=>x<bx[0]||x>bx[2]||y<bx[1]||y>bx[3];
  const inq=(z,x,y,m)=>z.q.every((p,i)=>{const n=z.q[(i+1)%4];return side(p,n,[x,y])>-m*Math.hypot(n[0]-p[0],n[1]-p[1])}),find=(x,y,m=0)=>out(x,y)?null:Q.find(z=>inq(z,x,y,m));
  const at=(x,y)=>{const z=find(x,y);if(!z)return null;const a=[(z.a.l[0]+z.a.r[0])/2,(z.a.l[1]+z.a.r[1])/2],b=[(z.b.l[0]+z.b.r[0])/2,(z.b.l[1]+z.b.r[1])/2],l=(b[0]-a[0])**2+(b[1]-a[1])**2;return mix(z.a.h,z.b.h,Math.max(0,Math.min(1,((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/l)))};
  const near=q=>{const a=q.map(p=>p[0]),b=q.map(p=>p[1]);return Math.max(...a)>bx[0]&&Math.min(...a)<bx[2]&&Math.max(...b)>bx[1]&&Math.min(...b)<bx[3]};
  // a triangle less the openings: convex pieces
  const cut1=(q,C)=>{for(const k of[0,1]){const a=q.map(p=>p[k]),b=C.map(p=>p[k]);if(Math.max(...a)<=Math.min(...b)||Math.min(...a)>=Math.max(...b))return[q]}let P=q;const o=[];for(let i=0;i<4&&P.length>2;i++){const a=C[i],b=C[(i+1)%4],I=[],O=[];for(let j=0;j<P.length;j++){const p=P[j],r=P[(j+1)%P.length],u=side(a,b,p),v=side(a,b,r);(u>=0?I:O).push(p);if(u>=0!==v>=0){const t=u/(u-v),m=[mix(p[0],r[0],t),mix(p[1],r[1],t)];I.push(m);O.push(m)}}if(O.length>2)o.push(O);P=I}return P.length<3&&o.length>1&&!o.some(p=>p.some(m=>!q.includes(m)))?[q]:o};
  return{at,near,hole:(x,y)=>!!find(x,y,.06),cut:q=>{let L=[q];for(const z of Q)L=L.flatMap(p=>cut1(p,z.q));return L},
    plan(D,inst){if(D.pt?.tree){const k=D.pt.tree.map(t=>!find(t[0],t[1],2));D.pt={...D.pt,tree:D.pt.tree.filter((t,i)=>k[i])};if(D.th)D.th=D.th.filter((t,i)=>k[i])}D.mk=(D.mk||[]).filter(([,c])=>{for(let i=0;i<c.length;i+=2)if(find(c[i]/100,c[i+1]/100,.3))return false;return true});if(D.bike)D.bike=D.bike.filter(q=>!find(q[0],q[1],.6));
      if(D.fence)D.fence=D.fence.filter(f=>!f[1].every?.(p=>Array.isArray(p)&&find(p[0],p[1],1.2)));for(const k in inst||{})if(Array.isArray(inst[k]))inst[k]=inst[k].filter(q=>typeof q[0]!=='number'||!find(q[0],q[1],1.2))},
    build(ctx){const b=D.box;for(const r of RS){const e=r.S[r.S.length-1].l;if(!b||e[0]>=b[0]&&e[0]<b[2]&&e[1]>=b[1]&&e[1]<b[3])one(ctx,r)}}}
}
function one(ctx,{S,tun}){
  const{B,raw}=ctx,set=(m,c)=>{B.m=m;B.c=c;B.flag=0;B.emis=0},E=S[S.length-1],P=S[S.length-2],cen=s=>[(s.l[0]+s.r[0])/2,(s.l[1]+s.r[1])/2],c0=cen(P),c1=cen(E),L=Math.hypot(c1[0]-c0[0],c1[1]-c0[1]),T=[(c1[0]-c0[0])/L,(c1[1]-c0[1])/L];B.ao=1;B.bake=false;
  const st=[];for(let i=0;i<S.length-1;i++){const a=S[i],b=S[i+1],n=Math.max(1,Math.round(Math.hypot(b.l[0]-a.l[0],b.l[1]-a.l[1])/8));for(let k=0;k<n;k++)st.push({l:[mix(a.l[0],b.l[0],k/n),mix(a.l[1],b.l[1],k/n)],r:[mix(a.r[0],b.r[0],k/n),mix(a.r[1],b.r[1],k/n)],h:mix(a.h,b.h,k/n),flat:a.flat&&b.flat})}st.push({...E});
  const g=p=>raw(p[0],p[1]);for(const s of st){s.tl=Math.max(g(s.l),s.h);s.tr=Math.max(g(s.r),s.h)}
  const quad=(p,n,ao)=>{const id=p.map((q,i)=>B.v(q[0],q[1],q[2],...n,n[2]>.5?q[0]:q[0]*T[0]+q[1]*T[1],Math.abs(n[2])>.5?q[1]:q[2],0,0,ao?ao[i]:1)),[a,b,c]=p,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],k=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];for(let i=2;i<id.length;i++)k>0?B.tri(id[0],id[i-1],id[i]):B.tri(id[0],id[i],id[i-1])},p3=(p,h)=>[p[0],p[1],h];
  const face=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let n=[(b[1]-a[1])/l,-(b[0]-a[0])/l,0];return n},off=(p,n,d)=>[p[0]+n[0]*d,p[1]+n[1]*d];
  const run=(a,b,In,ao)=>{const ca=cen(a),sh=In?ao:[1-.4*Math.min(1,Math.max(0,a.tl-a.h)/5),1-.4*Math.min(1,Math.max(0,b.tl-b.h)/5)],wide=Math.hypot(a.l[0]-a.r[0],a.l[1]-a.r[1])>10;B.sel(ca[0],ca[1],'hero');
    set(MAT.ASPHALT,[74,75,78]);quad([p3(a.l,a.h),p3(a.r,a.h),p3(b.r,b.h),p3(b.l,b.h)],[0,0,1],[sh[0],sh[0],sh[1],sh[1]]);
    if(a.flat)return;
    for(const k of['l','r']){const q=a[k],w=b[k],t=k==='l'?'tl':'tr';let n=face(q,w);const m=cen(a);if((m[0]-q[0])*n[0]+(m[1]-q[1])*n[1]<0)n=[-n[0],-n[1],0];
      set(MAT.PLAIN,In?[170,170,162]:[176,172,162]);quad([p3(q,a.h),p3(w,b.h),p3(w,In?b.c:b[t]),p3(q,In?a.c:a[t])],n,[sh[0]*.8,sh[1]*.8,In?sh[1]:1,In?sh[0]:1]);
      set(MAT.GRANITE,[150,148,144]);const q2=off(q,n,.45),w2=off(w,n,.45);quad([p3(q2,a.h+.13),p3(q,a.h+.13),p3(w,b.h+.13),p3(w2,b.h+.13)],[0,0,1],[sh[0],sh[0],sh[1],sh[1]]);quad([p3(q2,a.h),p3(w2,b.h),p3(w2,b.h+.13),p3(q2,a.h+.13)],n,[sh[0],sh[1],sh[1],sh[0]]);
      if(!In){ // the parapet: both faces and a coping, standing outside the opening
        const o=[-n[0],-n[1],0],q3=off(q,o,.3),w3=off(w,o,.3),H=.95;set(MAT.ASHLAR,[196,192,182]);quad([p3(q,a[t]),p3(w,b[t]),p3(w,b[t]+H),p3(q,a[t]+H)],n);quad([p3(q3,a[t]-.3),p3(w3,b[t]-.3),p3(w3,b[t]+H),p3(q3,a[t]+H)],o);set(MAT.PLAIN,[208,204,194]);const c=[off(q,n,.05),off(w,n,.05),off(w3,o,.05),off(q3,o,.05)];quad([p3(c[0],a[t]+H+.1),p3(c[1],b[t]+H+.1),p3(c[2],b[t]+H+.1),p3(c[3],a[t]+H+.1)],[0,0,1]);quad([p3(c[0],a[t]+H),p3(c[1],b[t]+H),p3(c[1],b[t]+H+.1),p3(c[0],a[t]+H+.1)],n);quad([p3(c[3],a[t]+H),p3(c[2],b[t]+H),p3(c[2],b[t]+H+.1),p3(c[3],a[t]+H+.1)],o);ctx.colliders.push(['w',...q,...w])}}
    if(wide){const d=face(a.l,b.l),ma=cen(a),mb=cen(b);set(MAT.PLAIN,[188,186,178]);for(const k of[1,-1]){const n=[d[0]*k,d[1]*k,0];quad([p3(off(ma,n,.28),a.h),p3(off(mb,n,.28),b.h),p3(off(mb,n,.12),b.h+.85),p3(off(ma,n,.12),a.h+.85)],n,[sh[0],sh[1],sh[1],sh[0]]);}quad([p3(off(ma,d,.12),a.h+.85),p3(off(mb,d,.12),b.h+.85),p3(off(mb,d,-.12),b.h+.85),p3(off(ma,d,-.12),a.h+.85)],[0,0,1],[sh[0],sh[1],sh[1],sh[0]]);
      B.sel(ca[0],ca[1],'marks');set(MAT.PLAIN,[214,214,206]);for(const k of['l','r']){const x=[(ma[0]+a[k][0])/2,(ma[1]+a[k][1])/2],y=[(mb[0]+b[k][0])/2,(mb[1]+b[k][1])/2],z=t=>[mix(x[0],y[0],t),mix(x[1],y[1],t)],h=t=>mix(a.h,b.h,t)+.015;quad([p3(off(z(.2),d,.06),h(.2)),p3(off(z(.55),d,.06),h(.55)),p3(off(z(.55),d,-.06),h(.55)),p3(off(z(.2),d,-.06),h(.2))],[0,0,1],[sh[0],sh[1],sh[1],sh[0]])}B.sel(ca[0],ca[1],'hero')}
    if(In){set(MAT.PLAIN,[140,140,136]);quad([p3(a.l,a.c),p3(a.r,a.c),p3(b.r,b.c),p3(b.l,b.c)],[0,0,-1],[ao[0],ao[0],ao[1],ao[1]]);B.emis=150;B.c=[255,220,160];for(const f of[.3,.7]){const m=(s,t)=>[mix(s.l[0],s.r[0],t),mix(s.l[1],s.r[1],t)];quad([p3(m(a,f-.02),a.c-.04),p3(m(a,f+.02),a.c-.04),p3(mixp(m(a,f+.02),m(b,f+.02),.3),a.c-.04),p3(mixp(m(a,f-.02),m(b,f-.02),.3),a.c-.04)],[0,0,-1])}B.emis=0}};
  const mixp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  for(let i=0;i<st.length-1;i++)run(st[i],st[i+1],0);
  // the mouth: a beam with its coping, then a length of tunnel that falls dark
  const e=st[st.length-1],C=Math.min(e.h+5.1,Math.min(e.tl,e.tr)-.35),top=Math.max(e.tl,e.tr)+.95,n=[-T[0],-T[1],0],slope=(E.h-P.h)/L*.4;
  set(MAT.ASHLAR,[196,192,182]);quad([p3(e.l,C),p3(e.r,C),p3(e.r,top),p3(e.l,top)],n);const o=s=>off(s,[T[0],T[1]],.35);quad([p3(o(e.l),Math.min(e.tl,e.tr)-.3),p3(o(e.r),Math.min(e.tl,e.tr)-.3),p3(o(e.r),top),p3(o(e.l),top)],[T[0],T[1],0]);set(MAT.PLAIN,[208,204,194]);quad([p3(off(e.l,T,-.06),top+.1),p3(off(e.r,T,-.06),top+.1),p3(off(o(e.r),T,.06),top+.1),p3(off(o(e.l),T,.06),top+.1)],[0,0,1]);quad([p3(off(e.l,T,-.06),top),p3(off(e.r,T,-.06),top),p3(off(e.r,T,-.06),top+.1),p3(off(e.l,T,-.06),top+.1)],n);
  ctx.colliders.push(['w',...e.l,...e.r],['w',...o(e.l),...o(e.r)]);
  const k=Math.round(tun/8);let a={...e,c:C};for(let i=1;i<=k;i++){const t=tun*i/k,b={l:off(e.l,T,t),r:off(e.r,T,t),h:e.h+slope*t,c:C+slope*t,tl:0,tr:0},s=i=>.34*Math.pow(.72,i);run(a,b,1,[s(i-1),s(i)]);a=b}
  set(MAT.PLAIN,[20,20,20]);quad([p3(a.l,a.h),p3(a.r,a.h),p3(a.r,a.c),p3(a.l,a.c)],n,[.05,.05,.05,.05])
}
