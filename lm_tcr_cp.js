// Round the plaza of Tottenham Court Road station: Centre Point with its hourglass columns, fin screen and glass link, and the gold and black front of the Outernet with its screens.
// Measured from street photographs (see CREDITS.txt). x east, y north, h metres above sea level.
import{MAT,Frame,rng}from'./builder.js?v=2b0547ed';
import{tools,mix}from'./lm_cx_kit.js?v=2b0547ed';
const PI=Math.PI,hyp=Math.hypot,LU=1/2048;
export const CON=[196,188,168],COND=[150,143,128],DARK=[30,31,33],GOLD=Object.assign([150,118,66],{mt:.95}),GOLDD=[98,74,40],BLK=[24,25,27];
// ---- plan of the tower: front of every upright, walked with the tower on the left; m = where the face bends between two uprights. The plan is the same turned half round.
const C0=[-993.44,1418.4],rot=p=>[C0[0]-p[0],C0[1]-p[1]];
const half=(()=>{const N=[{p:[-494.15,728.3],m:[-495.26,729.55]},{p:[-496.31,729.99]},{p:[-498.75,729.99],m:[-500.01,729.64]},{p:[-500.73,728.56],slot:1},{p:[-502.32,727.84],m:[-503.5,729.05]},{p:[-504.91,728.77]},{p:[-506.9,727.32],m:[-507.85,726.65]}];
  const a=[-508.1,725.44],b=rot(N[0].p),l=hyp(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];for(let i=0;i<14;i++){const t=i/14,k=4*1.86*t*(1-t);N.push({p:[mix(a[0],b[0],t)+n[0]*k,mix(a[1],b[1],t)+n[1]*k],w:1})}return N})();
export const NODES=[...half,...half.map(q=>({...q,p:rot(q.p),m:q.m&&rot(q.m),back:1}))];
const TOP=137,S0=37.22,PT=3.02,SILL=32.67;
export function centrePoint(ctx){
  const T=tools(ctx),{B,low,set,pl,fr,at,sel,face,tube,bx,words,post,pane,op}=T,G=25.2,n=NODES.length;let sd=11;
  const A=i=>NODES[(i+n)%n],con=(c=CON)=>set(MAT.CONCRETE,c),unit=(a,b)=>{const l=hyp(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
  const nor=[...Array(n).keys()].map(i=>{const q=A(i).p,p=A(i-1).m||A(i-1).p,r=A(i).m||A(i+1).p,u=unit(p,q),v=unit(q,r),s=unit([0,0],[u[1]+v[1],-u[0]-v[0]]);return s});
  const inn=(i,d)=>{const q=A(i).p,m=nor[(i+n)%n];return[q[0]-m[0]*d,q[1]-m[1]*d]},mid=(i,d)=>{const a=A(i),b=A(i+1),m=a.m||[(a.p[0]+b.p[0])/2,(a.p[1]+b.p[1])/2],s=unit([0,0],[nor[i%n][0]+nor[(i+1)%n][0],nor[i%n][1]+nor[(i+1)%n][1]]);return[m[0]-s[0]*d,m[1]-s[1]*d]};
  const floors=[];for(let k=0;S0+k*PT<TOP-1;k++)floors.push(S0+k*PT);
  const ct=[C0[0]/2,C0[1]/2];
  // uprights: a narrow front and two splayed sides, the whole height
  for(let i=0;i<n;i++){const q=A(i).p,m=nor[i],t=[-m[1],m[0]],P=(u,d,h)=>[q[0]+t[0]*u-m[0]*d,q[1]+t[1]*u-m[1]*d,h];sel(...q);con();B.bake=!low;face([P(-.15,0,SILL),P(.15,0,SILL),P(.15,0,TOP),P(-.15,0,TOP)],m);B.bake=false;
    if(!low||!A(i).back)for(const s of[-1,1]){const N=unit([0,0],[t[0]*s*.62+m[0]*.3,t[1]*s*.62+m[1]*.3]);face([P(s*.15,0,SILL),P(s*.34,.62,SILL),P(s*.34,.62,TOP),P(s*.15,0,TOP)],N,[.72,.55,.55,.72])}}
  // every storey: the band under the windows, shallow V in elevation, its sloping soffit and the sill; then the glass
  const WF=[226,226,220];
  for(let i=0;i<n;i++){const a=A(i),b=A(i+1),hid=a.back&&i<n/2+7,M=mid(i,0),o=unit([0,0],[M[0]-ct[0],M[1]-ct[1]]),m0=nor[i],m1=nor[(i+1)%n],mm=unit([0,0],[m0[0]+m1[0],m0[1]+m1[1]]);
    if(a.slot){const p=inn(i,.55),q=inn(i+1,.55),F=fr(q,p),g=fr(p,q);sel(...p);con(COND);face([[...a.p,SILL],[...p,SILL],[...p,TOP],[...a.p,TOP]],unit(a.p,b.p),.7);face([[...b.p,SILL],[...q,SILL],[...q,TOP],[...b.p,TOP]],unit(b.p,a.p),.7);for(let h=SILL,k=0;h<TOP-1;h+=low?12.08:6.04,k++){const e=Math.min(TOP,h+(low?12.08:6.04));pane(g,op(g.L/2,g.L,h,e),0,1,[70,70,68],{seed:k*7+3})}con();face([[...p,30.65],[...q,30.65],[...q,32.7],[...p,32.7]],nor[i],.8);continue}
    const I0=inn(i,.6),I1=inn(i+1,.6),Mi=mid(i,.6),Mf=mid(i,.1),gl=a.m&&!(low&&a.back)?[[I0,Mi],[Mi,I1]]:[[I0,I1]];
    sel(...M);const two=!low;
    floors.forEach((h,k)=>{const near=k<(low?3:9)&&!(a.back&&i%n>n/2+6),u0=h-.3,u1=h+.34,dv=.2;con(k&1?CON:CON.map(v=>v*.98));
      if(low){if(k%1===0){const f=(p,q)=>face([[...p,u0],[...q,u0],[...q,u1],[...p,u1]],mm);a.m&&(!a.back||k<3)?(f(a.p,Mf),f(Mf,b.p)):f(a.p,b.p)}}
      else{face([[...a.p,u0],[...Mf,u0-dv],[...Mf,u1-dv*.4],[...a.p,u1]],m0);face([[...Mf,u0-dv],[...b.p,u0],[...b.p,u1],[...Mf,u1-dv*.4]],m1);
        if(near||k<16&&!a.back){con(COND);face([[...a.p,u0],[...Mf,u0-dv],[...Mi,u0+.1],[...I0,u0+.18]],[0,0,-1],[.6,.6,.35,.35]);face([[...Mf,u0-dv],[...b.p,u0],[...I1,u0+.18],[...Mi,u0+.1]],[0,0,-1],[.6,.6,.35,.35])}
        if(near){con();face([[...a.p,u1],[...Mf,u1-dv*.4],[...Mi,u1+.02],[...I0,u1+.02]],[0,0,1]);face([[...Mf,u1-dv*.4],[...b.p,u1],[...I1,u1+.02],[...Mi,u1+.02]],[0,0,1])}}});
    if(low){/* one pane over every two storeys' height would show; keep each storey but plain */}
    for(const[p,q]of gl){const F=fr(p,q);at(F,F.L/2);B.bake=!low;pane(F,op(F.L/2,F.L,SILL+.02,S0-.2),0,3,WF,{seed:sd=(sd*37+59)&255});for(let k=0,z=low&&a.back?2:1;k<floors.length;k+=z){const y0=floors[k]+.2,y1=k+z<floors.length?floors[k+z]-.16:TOP-.5;pane(F,op(F.L/2,F.L,y0,y1),0,3,WF,{seed:sd=(sd*37+59)&255})}B.bake=false}
    if(!low&&!a.back){// sash rails close to the eye, and the two rails low down in the tall windows
      for(const[p,q]of gl){const F=fr(p,q);at(F,F.L/2,'hi');pl(WF);const s0=p===I0?.34:.0,s1=q===I1?F.L-.34:F.L;for(const h of[SILL+.35,SILL+.75,SILL+3.1])B.box(F,s0,s1,h-.03,h+.03,0,.06,'ftb');for(const s of a.m?[p===I0?s0+.03:s1-.03]:[s0+.03,(s0+s1)/2,s1-.03])B.box(F,s-.04,s+.04,SILL,S0-.3,0,.07,'flr')}}
    // the deep band over the open ground storey: three courses parted by grooves that run up at the uprights and down between them
    sel(...M);const lay=(t0,t1,b0,b1,d,c)=>{con(c);const P0=inn(i,d),P1=inn(i+1,d),Q=mid(i,d);face([[...P0,b0],[...Q,b1],[...Q,t1],[...P0,t0]],m0);face([[...Q,b1],[...P1,b0],[...P1,t0],[...Q,t1]],m1)};
    if(low)lay(32.72,32.72,30.65,30.65,-.02,CON);else{lay(32.72,32.72,31.92,31.52,-.02,CON);lay(31.94,31.54,31.8,31.4,.08,COND);lay(31.82,31.42,31.34,30.94,-.02,CON);lay(31.36,30.96,31.2,30.8,.08,COND);lay(31.22,30.82,30.65,30.65,.0,CON);
      con();const I=(j,d)=>[...inn(j,d),32.72];face([I(i,-.02),[...mid(i,-.02),32.72],[...mid(i,.6),32.72],I(i,.6)],[0,0,1]);face([[...mid(i,-.02),32.72],I(i+1,-.02),I(i+1,.6),[...mid(i,.6),32.72]],[0,0,1])}}
  // top and underside
  const ring=NODES.flatMap((q,i)=>q.m?[q.p,q.m]:[q.p]);sel(...ct);set(MAT.LEAD,[120,118,112]);B.poly(ring,[],TOP,1,ctx.triF);con(COND);B.poly(ring,[],30.65,-1,ctx.triF,{ao:.55});
  con();ring.forEach((p,i)=>{const q=ring[(i+1)%ring.length],u=unit(p,q);face([[...p,TOP-.75],[...q,TOP-.75],[...q,TOP+.25],[...p,TOP+.25]],[u[1],-u[0]])});
  // ---- hourglass columns: [height, half width, half thickness]
  // each side has its own outline: [height, half thickness, half width north, half width south]
  const FULL=[2.6,1.47,2.35,3.85],EDGE=[2.0,1.47,1.9,2.9],STR=[1.5,1.4,1.42,1.5],HY=[[24.9,.95],[28.7,.62],[29.7,.66],[30.67,.72]],col=(x,y,hd,A,Z)=>{const a=hd*PI/180,N=[Math.sin(a),Math.cos(a)],t=[-N[1],N[0]],P=(u,v,h)=>[x+t[0]*u+N[0]*v,y+t[1]*u+N[1]*v,h];sel(x,y);con();
    for(let i=0;i<3;i++){const[h0,d0]=HY[i],[h1,d1]=HY[i+1],a0=i?1:.8,a1=i>1?.6:1;for(const s of[-1,1]){face([P(-A[i],s*d0,h0),P(Z[i],s*d0,h0),P(Z[i+1],s*d1,h1),P(-A[i+1],s*d1,h1)],[N[0]*s,N[1]*s],[a0,a0,a1,a1]);const q=s<0?A:Z;face([P(s*q[i],-d0,h0),P(s*q[i],d0,h0),P(s*q[i+1],d1,h1),P(s*q[i+1],-d1,h1)],[t[0]*s,t[1]*s],[a0,a0,a1,a1])}}
    post(P(-A[0]*.9,0),P(Z[0]*.9,0))};
  for(const[x,y,hd,A,Z]of[[-508.2,723.5,-80,EDGE,FULL],[-505.1,707.4,-78,FULL,FULL],[-501.15,692.9,-74,FULL,STR]]){col(x,y,hd,A,Z);col(...rot([x,y]),hd+180,A,Z)}
  // ---- what stands back under the tower: dark glass and flecked granite
  const SB=[[-496.97,728.6],[-500.16,727.42],[-502.45,727.07],[-505.63,726.3],[-504.4,720],[-501.9,709],[-498.6,697],[-496.9,691.6]],ALL=[...SB,...SB.map(rot)],GR=[44,43,45];
  ALL.forEach((p,i)=>{const q=ALL[(i+1)%ALL.length],F=fr(p,q,G-.3,30.65,{res:1.2}),L=F.L;if(L<.1)return;at(F,L/2);const g=i===0||i===2||i===8||i===10;B.bake=true;if(g){set(MAT.GRANITE,GR);B.panel(F,0,L,G-.3,30.65,0)}else{set(MAT.GRANITE,GR);B.panel(F,0,L,G-.3,G+.35,0);B.panel(F,0,L,29.3,30.65,0);const m=Math.max(1,Math.round(L/2.6));pl([15,16,18]);B.panel(F,0,L,G+.35,29.3,-.3);B.bake=false;B.M=B.mesh('clear');set(MAT.PLAIN,[130,150,150],13);B.panel(F,0,L,G+.35,29.3,0);B.flag=0;at(F,L/2);pl([48,50,52]);for(let k=0;k<=m;k++){const s=Math.min(L-.03,Math.max(.03,L*k/m));B.box(F,s-.03,s+.03,G+.35,29.3,-.1,.03,'flr')}if(!low)B.box(F,0,L,27.6,27.68,-.1,.03,'ftb')}B.bake=false;post(p,q)});
  // ---- the screen of fins down the plaza side of the first floor
  const V=fr([-511.0,725.48],[-505.55,703.47],30.6,37.3,{res:1.2}),NV=low?17:35,pw=V.L/NV;at(V,V.L/2);con([206,200,184]);
  for(let i=0;i<NV;i++){const c=(i+.5)*pw,hw=pw/2,cu=Math.min(.19,pw*.3);at(V,c);con([206,200,184]);for(const[a,b]of[[30.6,31.3],[36.72,37.3]]){const y=(a+b)/2;if(low)B.panel(V,c-hw,c+hw,a,b,.02);else{const P=[[c-hw,y],[c-hw+cu,a],[c+hw-cu,a],[c+hw,y],[c+hw-cu,b],[c-hw+cu,b]].map(q=>B.fv(V,q[0],q[1],.1,0,0,1,q[0],q[1],1));for(let k=1;k<5;k++)B.tri(P[0],P[k],P[k+1]);const lo=a<31;/* the side of the head that is seen from below or above */B.q(V,[c-hw+cu,a,-.25],[c+hw-cu,a,-.25],[c+hw-cu,a,.1],[c-hw+cu,a,.1],[0,-1,0],'t',[.4,.4,.7,.7]);if(lo)B.q(V,[c-hw+cu,b,-.1],[c+hw-cu,b,-.1],[c+hw-cu,b,.1],[c-hw+cu,b,.1],[0,1,0],'t')}}
    con([186,180,164]);B.box(V,c-hw-.055,c-hw+.055,31.1,36.9,-.38,.04,'flr')}
  con();{const a=V.p[0],b=V.p[1],W=[a,b,inn(7+12,.2),inn(7+8,.2),inn(7+4,.2),inn(7,.2)];B.bake=true;B.poly(W,[],36.95,1,ctx.triF);B.poly(W,[],30.7,-1,ctx.triF,{ao:.55});con(COND);B.poly(W,[],36.6,-1,ctx.triF,{ao:.4});B.poly(W,[],31.1,1,ctx.triF,{ao:.5});B.bake=false;con();
    for(const[p,q]of[[a,inn(7,-.1)],[b,inn(19,-.1)]]){const u=unit(p,q),s=p===a?1:-1,N=[-u[1]*s*(u[0]>0?1:-1),u[0]*s*(u[0]>0?1:-1)];for(const[y0,y1]of[[30.6,31.3],[36.6,37.3]])for(const g of[1,-1])face([[...p,y0],[...q,y0],[...q,y1],[...p,y1]],[N[0]*g,N[1]*g])}}
}
// ---- the glass link over the passage and the low wing it runs into
export function link(ctx){const T=tools(ctx),{B,low,set,pl,fr,at,sel,face,tube,bx,words,post,pane,op}=T,G=25.4;let sd=5;
  const P=[[-483.1,731.05],[-442.25,743.25],[-438.5,726],[-415.5,659.5],[-438.5,668.25],[-455.5,716],[-485.25,708.75]].reverse(),con=()=>set(MAT.CONCRETE,CON);// the wing: N front first by way of its corners
  const W=[[-442.25,743.25],[-483.1,731.05],[-485.25,709.5],[-455.5,716],[-438.5,668.25],[-415.5,659.5],[-438.5,726]];
  W.forEach((p,i)=>{const q=W[(i+1)%W.length],F=fr(p,q,G-.5,41,{res:1.6}),L=F.L;at(F,L/2);B.bake=true;const m=Math.max(1,Math.round(L/(low?5.2:2.6))),w=L/m;pl(DARK);B.panel(F,0,L,G-.5,G+.2,0);B.panel(F,0,L,30.2,31,0);con();B.panel(F,0,L,31,31.7,.0);B.panel(F,0,L,36.1,37,0);B.panel(F,0,L,39.6,41,0);
    for(let k=0;k<m;k++){const c=(k+.5)*w;pane(F,op(c,w,G+.2,30.2),0,4,[36,36,38],{seed:sd=(sd*37+59)&255});pane(F,op(c,w,31.7,36.1),0,3,[226,226,220],{seed:sd=(sd*37+59)&255});pane(F,op(c,w,37,39.6),0,3,[226,226,220],{seed:sd=(sd*37+59)&255})}B.bake=false;if(!low||i<2){con();for(let k=0;k<=m;k++)B.box(F,Math.max(0,k*w-.15),Math.min(L,k*w+.15),31,39.8,0,.28,'flr')}post(p,q);
    if(i===0){pl(BLK);B.box(F,0,L,29.5,31,0,.25,'fltrb');at(F,L-.6);{const V=fr(F.at(L-1.1,.1),F.at(L-.1,.1));words(V,'ARCADE',.5,30.2,.55,.17,[238,236,230],'sans',.95)}words(F,'ARCADE',L-5,30.25,.75,.27,[238,236,230],'sans')}});
  sel(-470,722);set(MAT.LEAD,[116,116,112]);B.bake=true;B.poly(W,[],41,1,ctx.triF);B.bake=false;
  // glass front of the link, both sides, its concrete beam, floor and roof
  const a=[-493.6,731.0],b=[-483.1,733.3],c=[-484.9,714.2],d=[-490.4,714.2];
  for(const[p,q,f]of[[b,a,1],[d,c,0]]){const F=fr(p,q,30.4,37,{res:1}),L=F.L;at(F,L/2);con();B.bake=true;B.box(F,0,L,30.4,31.05,-.4,.08,'flrtb');B.box(F,0,L,36.3,36.98,-.4,.1,'flrtb');B.bake=false;const n=4;for(let k=0;k<n;k++){B.M=B.mesh('clear');pl([150,170,166],13);B.panel(F,L*k/n+.02,L*(k+1)/n-.02,31.05,36.3,0);at(F,L/2)}pl([150,152,150]);for(let k=0;k<=n;k++){const s=Math.min(L-.03,Math.max(.03,L*k/n));B.box(F,s-.02,s+.02,31.05,36.3,-.22,-.02,'flr')}if(!low)for(const h of[32.8,34.55])B.box(F,0,L,h-.012,h+.012,-.02,.0,'f')}
  sel(-488,725);con();B.bake=true;B.poly([a,d,c,b],[],30.42,-1,ctx.triF,{ao:.55});B.poly([a,d,c,b],[],36.9,1,ctx.triF);pl([168,164,154]);B.poly([a,d,c,b],[],31.06,1,ctx.triF,{ao:.6});pl([210,208,200]);B.poly([a,d,c,b],[],36.3,-1,ctx.triF,{ao:.6});B.bake=false;
  con();bx(-484.2,727,10,.7,.7,G-.3,30.42,'ktb');ctx.colliders.push([-484.2,727,.5]);
  {// what is seen through the glass: a dim room with a long counter and lit shelves
    const F=fr([-484,724.5],[-492.3,723.5]),L=F.L;at(F,L/2);pl([46,54,50]);B.panel(F,0,L,31.06,36.3,0);const g=fr([-492.3,723.3],[-484,724.3]);pl([46,54,50]);B.panel(g,0,g.L,31.06,36.3,0);if(!low){at(F,L/2);for(const h of[32.3,32.9,33.5]){pl([150,120,76]);B.emis=34;B.box(F,2,L-2.5,h,h+.05,0,.3,'ftb');B.emis=0}pl([58,50,44]);B.box(F,1.5,L-2,31.06,32.1,1.2,1.8,'flrt');pl([236,220,180]);B.flag=6;B.emis=60;for(let s=1;s<L;s+=1.7)B.box(F,s-.05,s+.05,35.4,35.5,2.4,2.5,'flrb');B.flag=0;B.emis=0}}
  {const R=rng(91),n=low?4:9;for(let i=0;i<n;i++){const t=(i+.3+R()*.4)/n,x=mix(a[0],b[0],t),y=mix(a[1],b[1],t)-.9-R()*.6,r=.28+R()*.5,g=.8+R()*.4,h=36.95+r*.7;sel(x,y);pl([52*g,76*g,38*g]);if(low)B.lathe(x,y,[[0,h-r*.8],[r,h],[0,h+r]],5);else for(let k=0;k<46;k++){const u=R()*2*PI,z=R()*1.7-.7,q=Math.sqrt(Math.max(.05,1-z*z)),p=[x+Math.cos(u)*q*r,y+Math.sin(u)*q*r,h+z*r],l=.13+R()*.13,v=R()*2*PI,s=.6+R()*.6;pl([58*s*g,84*s*g,40*s*g]);face([[p[0]-Math.cos(v)*l,p[1]-Math.sin(v)*l,p[2]-l*.3],[p[0]+Math.cos(v)*l,p[1]+Math.sin(v)*l,p[2]+l*(R()-.2)],[p[0]+(R()-.5)*l,p[1]+(R()-.5)*l,p[2]+l*1.3]],[Math.cos(u)*q,Math.sin(u)*q,z+.3],.6+.4*R())}}}
  // the stair that hangs under it, up from the passage
  {const T0=[-492.2,718.6,G+.05],T1=[-486.1,722.2,30.45],u=[T1[0]-T0[0],T1[1]-T0[1]],l=hyp(...u),e=[u[0]/l,u[1]/l],n=[-e[1],e[0]],w=.9,N=low?1:28;sel(-489,720.4);con();const P=(t,s,d)=>[mix(T0[0],T1[0],t)+n[0]*s,mix(T0[1],T1[1],t)+n[1]*s,mix(T0[2],T1[2],t)+d];for(const s of[-1,1])face([P(0,s*w,-.3),P(1,s*w,-.3),P(1,s*w,.18),P(0,s*w,.18)],[n[0]*s,n[1]*s]);face([P(0,-w,-.3),P(0,w,-.3),P(1,w,-.3),P(1,-w,-.3)],[0,0,-1],.5);
    for(let i=0;i<N;i++){const t=i/N,z=(i+1)/N,h=T0[2]+(T1[2]-T0[2])*z;if(low){face([P(0,-w,.02),P(0,w,.02),P(1,w,.02),P(1,-w,.02)],[0,0,1]);break}const q=(k,s,y)=>{const p=P(k,s,0);p[2]=y;return p};face([q(t,-w,h-.19),q(t,w,h-.19),q(t,w,h),q(t,-w,h)],[-e[0],-e[1]],.8);face([q(t,-w,h),q(t,w,h),q(z,w,h),q(z,-w,h)],[0,0,1],.9)}pl([60,62,64]);for(const s of[-w,w])tube(P(0,s,1),P(1,s,1),.025,5);post(P(0,-w,0),P(1,-w,0));post(P(0,w,0),P(1,w,0));post(P(.0,-w,0),P(.0,w,0))}
}
// ---- Outernet
export function outernet(ctx){const T=tools(ctx),{B,low,set,pl,fr,at,sel,face,tube,bx,words,post,pane,op}=T,G=25.0;let sd=5;
  const NW=[-520.3,661.7],NE=[-497.8,667.7],SW=[-512.8,624.7],gold=(c=GOLD)=>set(MAT.PLAIN,c,12),blk=(c=BLK)=>pl(c);
  // an abstract picture of our own: broad waves of colour folding over each other
  const art=(F,s0,s1,h0,h1,d,k)=>{at(F,(s0+s1)/2);pl([10,11,20],6);B.emis=30;B.panel(F,s0,s1,h0,h1,d);B.emis=78;const nr=low?4:7,nx=low?7:22,PAL=[[250,92,60],[246,176,60],[36,150,170],[60,70,190],[214,60,120],[240,226,200],[30,104,120]];
    const edge=(r,u)=>{const v=r/nr;return Math.max(0,Math.min(1,v+.13*Math.sin(u*4.6+k*1.7+v*3)+.07*Math.sin(u*9.5-v*6+k)))};for(let r=0;r<nr;r++){const c=PAL[(r*3+Math.round(k))%7],e=PAL[(r*3+Math.round(k)+2)%7];let p=null;for(let i=0;i<=nx;i++){const u=i/nx,g=.5+.5*Math.sin(u*5+r*1.9+k),lo=edge(r,u)+.012,hi=edge(r+1,u)-.012,w=Math.max(lo,hi);const V=(v,f)=>{B.c=c.map((q,j)=>mix(q,e[j],g*f)*(.35+.65*f*(.6+.4*g)));return B.fv(F,mix(s0,s1,u),mix(h0,h1,Math.min(1,v)),d+.02,0,0,1,u,v,1)},q=[V(lo,.35),V(w,1)];if(p){B.tri(p[0],q[0],q[1]);B.tri(p[0],q[1],p[1])}p=q}}B.flag=0;B.emis=0};
  // one fold of the louvre stacks: thin upright blades standing out from the wall, leaning a little
  const blades=(F,s0,s1,h0,h1,n,d,lean=0)=>{for(let i=0;i<n;i++){const s=mix(s0,s1,n>1?i/(n-1):.5);at(F,s);gold(GOLDD);const t=.1;B.q(F,[s-t,h0,d*.15],[s+lean-t,h0,d],[s+lean-t,h1,d],[s-t,h1,d*.15],[-1,0,-lean/d],'s',[.5,1,1,.5]);B.q(F,[s+t,h0,d*.15],[s+lean+t,h0,d],[s+lean+t,h1,d],[s+t,h1,d*.15],[1,0,lean/d],'s',[.45,.9,.9,.45]);gold([168,134,78]);B.q(F,[s+lean-t,h0,d],[s+lean+t,h0,d],[s+lean+t,h1,d],[s+lean-t,h1,d],[0,0,1],'f');blk([40,32,20]);B.q(F,[s-t,h0,0],[s+t,h0,0],[s+lean+t,h0,d],[s+lean-t,h0,d],[0,-1,0],'t',.6)}};
  // a front: x = distance from its corner at NW; sg = which way x runs along the frame
  function front(F,X,o){const B2=(a,z,h0,h1,d0,d1,f='flrtb')=>{const p=X(a),q=X(z);B.box(F,Math.min(p,q),Math.max(p,q),h0,h1,d0,d1,f)},Pn=(a,z,h0,h1,d)=>{const p=X(a),q=X(z);B.panel(F,Math.min(p,q),Math.max(p,q),h0,h1,d)};
    const[g0,g1,s0,s1,f0,f1]=o.b;const c=X((g0+g1)/2);at(F,c);
    // black glass at street level under a black fascia
    B.bake=true;blk([18,18,20]);Pn(o.a,o.z,28.55,29.05,-.1);Pn(o.a,o.z,G-.4,G+.15,-.1);pl([12,12,14]);Pn(o.a,o.z,G+.15,28.55,-.5);B.bake=false;B.M=B.mesh('clear');set(MAT.PLAIN,[120,134,140],13);Pn(o.a,o.z,G+.15,28.55,-.1);B.flag=0;at(F,c);B.bake=true;{const m=Math.round((o.z-o.a)/(low?6:2));pl([26,26,28]);for(let k=0;k<=m;k++){const p=mix(o.a+.05,o.z-.05,k/m);B2(p-.03,p+.03,G+.15,28.55,-.3,-.07,'flr')}if(!low){B2(o.a,o.z,27.3,27.36,-.3,-.07,'f');pl([150,70,60]);B.emis=40;B2(o.a+2,o.z-2,27.75,27.79,-.49,-.47,'f');B.emis=0}}
    // gold sill, jambs, lintel
    gold();at(F,c);B2(g0,g1,29.05,30.4,-.1,.12);B2(g0,g1,39.5,40.75,-.1,.12);B2(g0,s0-.0,30.4,39.5,-.5,.0,'f');B2(s1,g1,30.4,39.5,-.5,.0,'f');
    // the deep black box of the screen with slanting gold cheeks
    const D=-1.3;gold();for(const[e,i]of[[s0,s0+.9],[s1,s1-.9]]){const p=X(e),q=X(i);if(Math.abs(e-(s0>s1?s0:s1))<.01||!o.flat)B.q(F,[p,30.4,0],[q,30.4,D],[q,39.5,D],[p,39.5,0],[Math.sign(q-p)*.82,0,.57],'s',[.9,.5,.5,.9])}blk([14,14,16]);{const p=X(s0),q=X(s1);B.q(F,[p,39.5,0],[q,39.5,0],[q,39.5,D],[p,39.5,D],[0,-1,0],'t',.5);gold(GOLDD);B.q(F,[p,30.4,0],[q,30.4,0],[q,30.4,D],[p,30.4,D],[0,1,0],'t',.6)}
    B.bake=false;{const p=X(s0+.9),q=X(s1-.9);art(F,Math.min(p,q),Math.max(p,q),30.4,39.5,D,o.k)}
    if(!low){at(F,c,'hi');gold(GOLDD);for(let x=g0+3;x<g1-1;x+=3.35)B2(x,x+.02,29.1,30.35,.12,.126,'f');at(F,c)}
    for(const[a,z,h0,h1,lean]of o.st){blades(F,X(a),X(z),h0,h1,low?3:5,1.15,lean*(X(1)>X(0)?1:-1));at(F,X((a+z)/2));pl([44,40,28]);Pn(Math.min(a,z)-.25,Math.max(a,z)+.25,h0,h1,.14)}
    // the tall fins above, dark glass behind them
    at(F,c);blk([26,23,19]);B.bake=true;Pn(g0,g1,40.75,47.15,-.15);B.bake=false;const nf=Math.round((g1-g0)/(low?2.4:1.16));for(let k=0;k<=nf;k++){const s=X(mix(g0+.12,g1-.12,k/nf));at(F,s);gold();B.box(F,s-.13,s+.13,40.75,47.15,-.1,o.out??.72,low?'flr':'flrb')}}
  // N front
  const Fn=fr(NE,NW,G-.4,48.65,{res:1.1}),Ln=Fn.L,Fw=fr(NW,SW,G-.4,48.65,{res:1.1}),Lw=Fw.L,xn=x=>Ln-x,xw=x=>x;
  front(Fn,xn,{a:0,z:Ln,b:[1.05,21.9,2.9,19.4],st:[[1.45,3.25,30.5,40.7,-.25],[20.1,21.7,29.3,39.7,.25]],k:1});
  front(Fw,xw,{a:0,z:12.9,b:[1.6,12.5,2.6,9.2],st:[[9.0,11.8,30.4,39.9,.3]],k:2.2,out:.4});front(Fw,xw,{a:13.6,z:26,b:[13.4,25.6,13.7,21.4],st:[[21.4,24.3,30.4,39.9,.3]],out:.4,k:3.7});
  // gold upright to the ground between the bays, corner piers of ribbed black metal, the ribbed top band
  at(Fw,13.1);gold();B.box(Fw,12.5,13.45,G-.3,47.15,-.1,.35,'flr');
  const ribs=(F,a,z,h0,h1)=>{at(F,(a+z)/2);blk([38,41,45]);B.bake=true;B.panel(F,a,z,h0,h1,.1);B.bake=false;if(low)return;const n=Math.round((z-a)/.16);for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;B.box(F,s-.045,s+.045,h0,h1,.1,.2,'flr')}};
  ribs(Fn,Ln-1.05,Ln+.1,29.05,47.15);ribs(Fw,-.1,1.6,29.05,47.15);ribs(Fn,-.1,Ln-21.9,29.05,47.15);ribs(Fw,25.6,26.6,29.05,47.15);
  blk([20,20,22]);B.box(Fn,Ln-1.05,Ln,G-.3,29.05,-.1,.1,'flr');B.box(Fw,0,1.6,G-.3,29.05,-.1,.1,'flr');
  const E1=[-490.0,656.5],S1=[-497,637],band=(F)=>{at(F,F.L/2);blk([34,37,41]);B.bake=true;B.panel(F,0,F.L,47.15,48.65,.1);B.bake=false;B.q(F,[0,48.65,.1],[F.L,48.65,.1],[F.L,48.65,-.3],[0,48.65,-.3],[0,1,0],'t');B.q(F,[0,47.15,.1],[F.L,47.15,.1],[F.L,47.15,-.15],[0,47.15,-.15],[0,-1,0],'t',.5);if(!low)for(let h=47.25;h<48.6;h+=.17)B.box(F,0,F.L,h,h+.07,.1,.17,'ftb')};band(Fn);band(Fw);
  // the rest of the west side, quieter: gold panels with fins above black glass
  {const F=Fw;at(F,32);B.bake=true;gold(GOLD.map(v=>v*.8));B.panel(F,26.6,Lw,29.05,47.15,0);blk([18,18,20]);B.panel(F,26.6,Lw,G-.4,29.05,-.1);B.bake=false;for(let s=27.4;s<Lw-.3;s+=low?3:1.5){at(F,s);gold();B.box(F,s-.1,s+.1,30.4,47.15,0,.45,'flr')}}
  // E and S sides, roof, the glazed storey set back on top
  const bl=[NE,NW,SW,[-497.5,634.5],[-481,645.25],[-488,657.3]];for(const[p,q]of[[bl[2],bl[3]],[bl[3],bl[4]],[bl[4],bl[5]],[bl[5],NE]]){const F=fr(p,q,G-.4,48.65,{res:2.2});at(F,F.L/2);B.bake=true;set(MAT.METAL,[40,43,47]);pl([40,43,47]);B.panel(F,0,F.L,G-.4,48.65,0);B.bake=false;post(p,q)}post(NE,NW);post(NW,SW);
  sel(-505,655);set(MAT.LEAD,[92,92,92]);B.bake=true;B.poly(bl,[],48.5,1,ctx.triF);const pn=[[-498.6,666.3],[-518.3,660.9],[-511.6,628],[-499,637],[-486,647.5],[-490,656.5]];pn.forEach((p,i)=>{const q=pn[(i+1)%pn.length],F=fr(p,q),L=F.L,m=Math.max(1,Math.round(L/(low?6:2.6)));at(F,L/2);for(let k=0;k<m;k++)pane(F,op(L*(k+.5)/m,L/m,48.5,52.5),0,4,[120,126,130],{seed:sd=(sd*37+59)&255});blk([70,74,78]);B.panel(F,0,L,52.5,52.9,0)});set(MAT.LEAD,[100,102,102]);B.poly(pn,[],52.9,1,ctx.triF);B.bake=false;
  // the lower part to the east, beyond the lane, with gold fins in a gold frame
  {const P=[[-475.5,674.25],[-494.1,669.1],[-485.25,656.2],[-478.5,650.5],[-463.25,658.5]];P.forEach((p,i)=>{const q=P[(i+1)%P.length],F=fr(p,q,G-.4,41.3,{res:2}),L=F.L;at(F,L/2);B.bake=true;if(i===0){blk([18,18,20]);B.panel(F,0,L,G-.4,29.2,-.1);gold();B.panel(F,0,L-2.2,29.2,30.2,.1);B.panel(F,0,L-2.2,38.6,39.7,.1);B.panel(F,0,4,30.2,38.6,.1);blk([30,26,20]);B.panel(F,4,L-2.2,30.2,38.6,-.3);blk([38,41,45]);B.panel(F,L-2.2,L,29.2,41.3,.1);B.panel(F,0,L-2.2,39.7,41.3,0);B.bake=false;for(let k=0,m=low?6:12;k<m;k++){const s=mix(4.4,L-2.6,k/(m-1));at(F,s);gold();B.box(F,s-.12,s+.12,30.2,38.6,-.3,.8,'flrb')}}else{pl([44,46,50]);B.panel(F,0,L,G-.4,41.3,0)}B.bake=false;post(p,q)});sel(-480,664);set(MAT.LEAD,[92,92,92]);B.poly(P,[],41.2,1,ctx.triF)}
  // names by the doors
  {const F=Fw,s=8.1;at(F,s);pl([20,20,22]);B.box(F,7.05,9.5,G-.1,28.75,-.3,-.04,'flr');words(F,'OUTERNET',s,27.86,.3,-.03,[206,164,84],'sans');words(F,'LONDON',s,27.62,.11,-.03,[206,164,84],'sans');if(!low){gold([190,150,80]);const p=(x,y,r)=>B.slab?0:B.box(F,s+x-r,s+x+r,28.1+y-r,28.1+y+r,-.04,.06,'flrtb');p(.03,.05,.05);p(-.04,.13,.06);p(.05,.22,.07);p(0,.31,.05);at(F,.4);pl([150,136,104]);for(let i=0;i<5;i++)B.box(F,.45+(i%2)*.1,.72+(i%2)*.08,27.75+i*.14,27.9+i*.14,.1,.22,'flrtb')}}
  for(const[x,y]of[[-512,667],[-504,669],[-522,655],[-519.5,644]])ctx.glow?.push([x,y,34,.9])}
