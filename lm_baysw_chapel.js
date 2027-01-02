// The stone church on the east side of Queensway (Our Lady, Queen of Heaven): two plain bays with pointed lights, and between them a gabled porch of four pointed arches on white columns, reached by steps along the pavement.
import{MAT}from'./builder.js?v=4d62eca2';
const ST=[156,146,122],DK=[62,54,44],GL=[44,48,54];
export function chapel(ctx,K){const{B,low,set,bake,fr,at,fine,box,pl,mld,iron}=K,g=ctx.GH,PI=Math.PI;B.R=null;B.ao=1;B.flag=0;B.emis=0;
  const N=fr([-4488.5,230.05],[-4488.31,225.55]),C=fr([-4487.55,225.55],[-4486.9,219.14]),S=fr([-4487.53,219.06],[-4487.02,214.26]),st=(k=1)=>set(MAT.ASHLAR,ST.map(v=>v*k));
  // a pointed opening: dark field and a moulded stone edge; w wide, y0 sill, ys where the curve starts
  const row=(w,ys,n,o=0)=>[...Array(n+1)].map((_,i)=>{const a=i/n*PI/3,R=w+o;return[Math.max(0,R*Math.cos(a)-w/2),ys+R*Math.sin(a)]});
  const gothic=(F,c,w,y0,ys,o={})=>{const n=low?3:7,I=row(w,ys,n),O=row(w,ys,n,o.b??.16),d=o.d??.02,e=o.e??.11;at(F,c,o.k||'hi');pl(o.c||GL);B.panel(F,c-w/2,c+w/2,y0,ys,d);for(let i=0;i<n;i++)B.q(F,[c-I[i][0],I[i][1],d],[c+I[i][0],I[i][1],d],[c+I[i+1][0],I[i+1][1],d],[c-I[i+1][0],I[i+1][1],d],[0,0,1]);
    st(1.1);const u=w/2+(o.b??.16);box(F,c-u,c-w/2,y0,ys,0,e,'flr');box(F,c+w/2,c+u,y0,ys,0,e,'flr');if(!o.door)box(F,c-u-.05,c+u+.05,y0-.12,y0,0,e+.06,'flrtb');for(const k of[-1,1])for(let i=0;i<n;i++){const p=[c+k*I[i][0],I[i][1],e],q=[c+k*O[i][0],O[i][1],e],r=[c+k*O[i+1][0],O[i+1][1],e],s=[c+k*I[i+1][0],I[i+1][1],e];B.q(F,...(k>0?[p,q,r,s]:[q,p,s,r]),[0,0,1]);const z=v=>[v[0],v[1],0];B.q(F,...(k>0?[q,z(q),z(r),r]:[z(q),q,r,z(r)]),[k*.7,.7,0])}
    if(o.bar&&!low){for(let i=1;i<o.bar;i++){const x=c-w/2+w*i/o.bar;box(F,x-.05,x+.05,y0,ys+w*.5,d,d+.07,'flr')}}};
  // north bay and south bay
  gothic(N,2.2,1.15,24.3,26.6,{door:1,c:DK,k:'hero'});gothic(N,2.2,.7,29.0,29.9);gothic(N,2.2,.8,31.3,33);
  gothic(S,2.1,1.3,24.5,26.7,{door:1,c:DK,k:'hero'});gothic(S,2.1,.75,28.7,29.5);gothic(S,2.1,.85,31.2,32.8);
  for(const F of[N,S]){at(F,F.L/2);st(1.05);mld(F,0,F.L,[[0,28.05],[.12,28.1],[.12,28.25],[0,28.35]]);mld(F,0,F.L,[[0,30.5],[.1,30.55],[.1,30.68],[0,30.75]]);mld(F,0,F.L,[[0,34.0],[.25,34.2],[.25,34.45],[0,34.5]])}
  // the porch: white columns, four arches, shadow behind
  const X=[.98,2.47,3.96,5.45],w=1.16,y0=26.4,ys=28.15;X.forEach(c=>gothic(C,c,w,y0,ys,{door:1,c:[46,36,30],b:.17,e:.26,k:'hero'}));
  at(C,3.2);for(const s of[.22,1.72,3.21,4.7,6.19]){const p=C.at(s,.16);pl([222,220,210]);B.lathe(p[0],p[1],[[.2,y0],[.2,y0+.12],[.13,y0+.2],[.13,ys-.28],[.2,ys-.1],[.22,ys]],low?6:10)}
  st(1.05);mld(C,0,C.L,[[0,29.45],[.28,29.5],[.28,29.65],[0,29.8]]);for(let i=0;i<6;i++)gothic(C,1.45+i*.71,.44,30.1,30.9,{b:.08,e:.07});
  gothic(C,3.2,2.3,31.7,33.2,{bar:4,b:.2,k:'hero'});
  // gable
  {at(C,3.2);bake(true,()=>{st();B.panel(C,0,C.L,33.9,34.6,.02)});st();const a=34.5,t=37.6;B.q(C,[0,a,.02],[C.L,a,.02],[C.L/2+.05,t,.02],[C.L/2-.05,t,.02],[0,0,1]);st(1.12);for(const k of[0,1]){const P=[[0,a],[C.L/2,t]],h=.28;for(let m=0;m<1;m++){const A=k?[C.L,a]:[0,a],Z=[C.L/2,t],V=[[A[0],A[1],.14],[Z[0],Z[1],.14],[Z[0],Z[1]+h,.14],[A[0],A[1]+h,.14]];B.q(C,...(k?[V[1],V[0],V[3],V[2]]:V),[0,0,1]);const u=k?.7:-.7,T=[[A[0],A[1]+h,.14],[Z[0],Z[1]+h,.14],[Z[0],Z[1]+h,-.4],[A[0],A[1]+h,-.4]];B.q(C,...(k?[T[1],T[0],T[3],T[2]]:T),[u,.7,0])}}}
  // landing at the north end of the porch, a flight down each way along the pavement, brick side wall and rails
  const G=g(...C.at(-1,1.4).slice(0,2)),n=12,rise=(y0-G)/n,tr=.3,a0=-.4,a1=1.7,d0=.02,d1=1.9,sl=[[a0,-1],[a1,1]];at(C,1.5,'base');set(MAT.STUCCO,[138,134,126]);box(C,0,a1,G-.3,y0,d0,d1,'flrt');box(C,a0,0,G-.3,y0,.8,d1,'flt');
  for(const[e,k]of sl)for(let i=1;i<n;i++){const u=e+k*(i-1)*tr,v=e+k*i*tr;box(C,Math.min(u,v),Math.max(u,v),G-.3,y0-i*rise,k<0?.8:d0,d1,'flrt')}
  box(C,a1,C.L,G-.3,y0,d0,.34,'frt');at(C,3);set(MAT.BRICK,[88,72,60]);B.panel(C,a0,a1,G-.3,y0-.1,d1+.02);for(const[e,k]of sl)for(let i=1;i<n;i++){const u=e+k*(i-1)*tr,v=e+k*i*tr;B.panel(C,Math.min(u,v),Math.max(u,v),G-.3,y0-i*rise,d1+.02)}
  pl([22,22,24]);at(C,3);iron(C,a0,a1,y0,1,d1-.05);iron(C,a1,C.L-.05,y0,1,.36);fine(C,1,()=>{for(const[e,k]of sl){for(let i=0;i<n;i++)for(const q of[0,.15]){const s=e+k*(i*tr+q),y=y0-i*rise-rise*q/tr;box(C,s-.012,s+.012,y,y+.95,d1-.07,d1-.045,'flr')}const A=[e,y0+.95],Z=[e+k*n*tr,y0-n*rise+.95],V=[[A[0],A[1]],[Z[0],Z[1]],[Z[0],Z[1]+.045],[A[0],A[1]+.045]].map(v=>[v[0],v[1],d1-.03]);B.q(C,...(k>0?V:[V[1],V[0],V[3],V[2]]),[0,0,1])}});
  {const a=C.at(a0-n*tr,d1).slice(0,2),b=C.at(a1+n*tr,d1).slice(0,2);ctx.colliders.push(['w',...a,...b])}
}
