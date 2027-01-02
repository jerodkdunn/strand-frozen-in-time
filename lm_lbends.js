// The buildings at the two ends of London Bridge.
// Adelaide House (Burnet, Tait & Lorne, 1925): white stone, a field of plain windows between heavy corner towers, a gallery under a great hollow cornice, attic over it.
// Fishmongers' Hall (Henry Roberts, 1834): Greek temple front of six Ionic columns on a terrace over the wharf. No. 1 London Bridge (John S. Bonnington, 1986): polished brown granite, square windows, a corner cut away to the height of nine floors behind one free-standing leg.
// Rhythms and proportions from the survey photographs taken on and under the bridge; heights from the laser survey. Sides the photographs do not show repeat the ones they do.
import{MAT}from'./builder.js?v=89e9b3a4';import{kit}from'./lm_picc_kit.js?v=89e9b3a4';import{sign as signs}from'./facade.js?v=89e9b3a4';
const A=[[2466,-89.7],[2503.4,-97.9],[2509.9,-69.6],[2505,-68.4],[2504,-72.3],[2490.3,-69.1],[2494.2,-53.2],[2499.8,-54.4],[2504.3,-37],[2478.2,-30.9]];
const FH=[[2401.1,-66.6],[2429.2,-73.4],[2432.4,-60.7],[2433.2,-60.9],[2438.7,-36.3],[2437.8,-36.1],[2440.8,-23.8],[2415.1,-18.1],[2412.8,-27.6],[2416.8,-28.5],[2410.4,-57.2],[2403.5,-57.6]];
const T=[[2452.4,-341.1],[2413,-332.9],[2405,-372],[2423.3,-375.8],[2448.9,-359],[2450.1,-353]],E2=[[2493.9,-356],[2475.1,-347.9],[2457.5,-354.5],[2450.2,-371.8],[2461.5,-376.7],[2490.4,-365.1]];
const OWN=new Set([200438,200453,201158,201147,201150,201146,201155,201161,201154,201153]);
function plan({D}){for(const b of D.b)if(OWN.has(b.i))b.hero='lbends';
  // trees the laser read on the terrace and roofs
  const inA=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c},t=D.pt.tree||[],k=t.map(p=>![A,FH,T,E2].some(q=>inA(q,p[0],p[1])));D.pt.tree=t.filter((_,i)=>k[i]);D.th=D.th.filter((_,i)=>k[i])}
const draw=side=>ctx=>{const{B}=ctx,K=kit(ctx),{low,set,bake,fr,at,fine,wall,jamb,pane,box,op,mld,poly,teeth,balustrade}=K;B.ao=1;B.emis=0;B.flag=0;B.p2=0;B.R=null;
  const G=(p,q)=>Math.min(ctx.raw(...p),ctx.raw(...q))-.6,shade=(c,k)=>c.map(v=>v*k);
  // a stretch of wall with its openings, glass set back in them
  const sheet=(F,a,z,h0,h1,O,m,c,o={})=>{const n=Math.max(1,Math.round((z-a)/24));for(let i=0;i<n;i++){const s=a+(z-a)*i/n,t=a+(z-a)*(i+1)/n;at(F,(s+t)/2);set(m,c);bake(true,()=>wall(F,s,t,h0,h1,O,o.d||0))}
    for(const q of O){at(F,(q.a+q.z)/2);const d=(o.d||0)-(q.dp??o.dp??.35);if(!low||q.z-q.a>1.6){set(m,c);jamb(F,q,d,o.d||0)}pane(F,q,d,q.t??o.t??4,q.fc||o.fc||[62,62,60])}B.flag=0};
  // ---------------------------------------------------------------- Adelaide House
  if(side==='n'){const ST=[214,209,196],GR=[156,150,140],TAN=[176,164,148],Y=k=>15.4+3.6*k,M=MAT.ASHLAR;
    const big=(p,q,o={})=>{const g=G(p,q),F=fr(p,q,g,47,{res:1}),L=F.L,pl=L>30?7.5:4.6,w=L-2*pl,n=Math.round(w/2.25),pw=w/n,O=[],D=[];
      for(let k=0;k<7;k++){for(let i=0;i<n;i++)O.push(op(pl+(i+.5)*pw,1.16,Y(k)-1.1,Y(k)+1.1));for(const s of[pl-1.55,L-pl+1.55])O.push(op(s,.5,Y(k)-1.25,Y(k)+1.25));if(L>30)O.push(op(L-2.9,1.05,Y(k)-1.1,Y(k)+1.1))}
      sheet(F,0,L,14,39,O,M,ST,{fc:[58,62,62]});
      // granite below the level of the bridge
      const lowr=[];for(let h=7.3;h<12.5;h+=3.6)for(let i=0;i<n;i++)lowr.push(op(pl+(i+.5)*pw,1.3,h,h+2.1));sheet(F,0,L,g,12.9,lowr,MAT.GRANITE,GR,{d:.12});at(F,L/2);set(MAT.GRANITE,GR);bake(true,()=>mld(F,0,L,[[.12,12.9],[.2,12.95],[.2,13.9],[.06,14.02],[0,14.05]]));
      // grey-brown band across the towers, slim piers of the field, flowers under each window
      for(const[a,z]of[[0,pl-2],[L-pl+2,L]]){at(F,(a+z)/2);set(M,TAN);B.q(F,[a,35.6,.012],[z,35.6,.012],[z,38.2,.012],[a,38.2,.012],[0,0,1])}
      fine(F,L/2,()=>{for(let k=0;k<6;k++)for(let i=0;i<n;i++){const s=pl+(i+.5)*pw,h=Y(k)+1.8;at(F,s,'hi');set(M,shade(ST,.95));B.box(F,s-.62,s+.62,h-.62,h+.62,-.02,.03,'flrtb');K.disc(F,s,h,.3,.07,8,.8);K.ring(F,s,h,.26,.36,.03,.1,8)}});
      // gallery behind squat piers, under the hollow cornice
      const m=Math.max(3,Math.round(w/4.5)),gw=w/m;at(F,L/2);set(M,ST);bake(true,()=>{B.panel(F,0,pl,39,47);B.panel(F,L-pl,L,39,47);B.panel(F,pl,L-pl,39,39.3)});B.q(F,[pl,39.3,-1.1],[L-pl,39.3,-1.1],[L-pl,39.3,0],[pl,39.3,0],[0,1,0],'t',[.5,.5,.9,.9]);
      for(let i=0;i<m;i++){const c=pl+(i+.5)*gw;at(F,c);pane(F,op(c,gw-.9,39.3,41.3),-1.1,1,[48,50,50]);set(M,ST);for(const e of[-1,1]){const s=c+e*(gw/2-.25);B.box(F,s-.3,s+.3,39.3,41.3,-1.1,.18,'flr')}}B.flag=0;
      for(const[a,z]of[[0.6,pl-.3],[L-pl+.3,L-.6]])fine(F,(a+z)/2,()=>{set(M,shade(ST,.93));teeth(F,a,z,39.5,41.1,0,.16,.8,.55)});
      const n2=Math.max(1,Math.round(w/24));for(let i=0;i<n2;i++){const a=pl-1.4+(w+2.8)*i/n2,z=pl-1.4+(w+2.8)*(i+1)/n2;at(F,(a+z)/2);set(M,ST);bake(true,()=>mld(F,a,z,low?[[-1.1,41.3],[.2,41.3],[.3,42.4],[1.3,43.7],[1.3,44.1],[-.6,44.2]]:[[-1.1,41.3],[.22,41.3],[.22,41.5],[.16,41.6],[.2,42.3],[.34,42.9],[.62,43.35],[1.05,43.62],[1.3,43.7],[1.34,43.8],[1.34,44.1],[-.6,44.22]]))}
      for(const[s,e]of[[pl-1.4,-1],[L-pl+1.4,1]]){at(F,s);B.q(F,[s,41.3,-.1],[s,41.3,.25],[s,44.1,1.3],[s,44.1,-.1],[e,0,0],'s')}
      // attic
      const Q=[];for(let i=0;i<n;i++)Q.push(op(pl+(i+.5)*pw,1.15,44.6,46.2));sheet(F,pl,L-pl,44.1,47,Q,M,shade(ST,.97),{d:-.6,fc:[58,62,62]})};
    big(A[0],A[1]);big(A[1],A[2]);big(A[7],A[8]);big(A[8],A[9]);big(A[9],A[0]);
    for(const i of[2,3,4,5,6]){const g=G(A[i],A[i+1]),F=fr(A[i],A[i+1],g,47,{res:1.4}),O=[];for(let k=-2;k<7;k++)for(let s=1.6;s<F.L-1;s+=2.6)O.push(op(s,1.2,Y(k)-1.1,Y(k)+1.1));sheet(F,0,F.L,g,47,O,M,shade(ST,.92))}
    B.sel(2485,-65,'hero');set(MAT.LEAD,[132,130,124]);bake(true,()=>poly(A,46.3));const bx=(p,h0,h1,c)=>{for(let i=0;i<p.length;i++){const F=fr(p[i],p[(i+1)%p.length]);set(M,c);bake(true,()=>B.panel(F,0,F.L,h0,h1))}set(MAT.LEAD,[132,130,124]);bake(true,()=>poly(p,h1))};bx([[2483.5,-83],[2490.5,-84.6],[2497,-56],[2489.5,-54.4]].map((p,i)=>i>1?p:p),46.3,49.1,shade(ST,.95));
    // west door to the bridge: two storeys of grey stone standing forward
    {const F=fr(A[9],A[0]),c=F.L*.44;at(F,c);set(MAT.GRANITE,GR);const D=op(c,2.6,13.1,17.4);bake(true,()=>{wall(F,c-4.6,c+4.6,12.6,19.6,[D],.7);box(F,c-4.6,c+4.6,19.6,20.1,-.1,.85,'flrtb');B.panel(F,0,0.01,13,13.1)});for(const s of[c-4.6,c+4.6])B.q(F,[s,12.6,0],[s,12.6,.7],[s,19.6,.7],[s,19.6,0],[s<c?-1:1,0,0],'s');jamb(F,D,-.5,.7);pane(F,D,-.5,1,[70,58,40]);B.flag=0;const e=ctx.txt?.('ADELAIDE HOUSE','serif');if(e&&!low){const{w}=e,h=.55,W=w/64*h/2;at(F,c,'hi');signs(B,F,c-W,c+W,18.1,18.1+h,.72,e,[70,62,50])}}}
  // ---------------------------------------------------------------- Fishmongers' Hall
  if(side==='n'){const ST=[200,193,177],M=MAT.ASHLAR,C0=23.3,C1=25,TOP=27.2;
    const two=(F,a,z,n,o={})=>{const p=(z-a)/n,O=[];for(let i=0;i<n;i++){const c=a+(i+.5)*p;O.push(op(c,1.35,14.6,17.5,0,{t:0,fc:[222,216,202]}),op(c,1.35,19.6,22.2,0,{t:0,fc:[222,216,202]}))}const g=o.g??13;sheet(F,a,z,g,C0,O,M,ST,{dp:.22});fine(F,(a+z)/2,()=>{for(const q of O){at(F,(q.a+q.z)/2,'hi');set(M,shade(ST,1.03));for(const[s,t]of[[q.a-.16,q.a],[q.z,q.z+.16]])B.box(F,s,t,q.y0,q.y1+.16,0,.06,'flr');B.box(F,q.a,q.z,q.y1,q.y1+.16,0,.06,'fb');B.box(F,q.a-.25,q.z+.25,q.y0-.16,q.y0,0,.12,'flrtb');if(q.y1<18)B.box(F,q.a-.3,q.z+.3,q.y1+.34,q.y1+.5,0,.24,'flrtb')}})};
    const crown=(F,a,z,top=TOP)=>{at(F,(a+z)/2);set(M,ST);bake(true,()=>{mld(F,a,z,low?[[0,C0],[.1,C0+.9],[.55,C1-.3],[.55,C1],[0,C1+.1]]:[[0,C0],[.08,C0],[.08,C0+.5],[.13,C0+.55],[.1,C0+.6],[.1,C0+1.05],[.22,C0+1.15],[.5,C0+1.25],[.55,C0+1.5],[.62,C1],[0,C1+.1]]);if(top>C1+.3)B.panel(F,a,z,C1,top,-.15)});if(top<TOP+1&&!low){at(F,(a+z)/2);balustrade(F,a+.3,z-.3,TOP,.01,.0,.3,[],.3)}fine(F,(a+z)/2,()=>{set(M,shade(ST,.9));teeth(F,a,z,C0+1.06,C0+1.2,.1,.3,.34)})};
    // the river front
    const F=fr(FH[0],FH[1],5,28,{res:.9}),L=F.L,c=L/2,PW=10.3;two(F,0,c-PW,1);two(F,c+PW,L,1);crown(F,0,c-PW);crown(F,c+PW,L);two(F,c-PW,c+PW,5);
    at(F,c);set(M,ST);for(let i=0;i<6;i++){const s=c-PW+.95+i*(2*PW-1.9)/5,[x,y]=F.at(s,1.15);B.sel(x,y,'hero');B.bake=true;B.lathe(x,y,[[.92,13.9],[.92,14.1],[.82,14.2],[.84,14.32],[.72,14.42],[.7,14.6],[.68,18],[.6,22.3],[.62,22.4],[.56,22.45],[.66,22.62]],low?8:20);B.bake=false;
      B.box(F,s-.98,s+.98,13,13.9,.2,2.15,'flrt');B.box(F,s-.74,s+.74,23.05,23.3,.42,1.9,'flrtb');for(const e of[-1,1])if(!low){K.disc(F,s+e*.68,22.78,.34,1.86,10,.9);K.ring(F,s+e*.68,22.78,.22,.3,1.86,1.92,10);B.box(F,s+e*.68-.2,s+e*.68+.2,22.5,23.06,.5,1.8,'lr')}else B.box(F,s+e*.62-.3,s+e*.62+.3,22.5,23.05,.5,1.84,'flr');B.box(F,s-.55,s+.55,22.62,23.06,.5,1.84,'fb')}
    bake(true,()=>{mld(F,c-PW-.1,c+PW+.1,[[.4,23.3],[1.85,23.3],[1.85,23.8],[1.9,23.85],[1.86,23.9],[1.86,24.35],[2.0,24.45],[2.3,24.55],[2.36,24.85],[2.42,25],[-.1,25.1]]);for(const e of[-1,1]){const s=c+e*(PW+.1);B.q(F,[s,23.3,0],[s,23.3,1.86],[s,25,2],[s,25,0],[e,0,0],'s')}
      // pediment: sunk field, raking cornices, roof running back
      const ap=28.1,hw=PW+.5;K.slab(F,[[c-hw+.9,25.05],[c+hw-.9,25.05],[c,ap-.35]],0,1.55,{edge:false});for(const e of[-1,1]){const l=Math.hypot(hw,ap-25),nx=e*(ap-25)/l,ny=hw/l,U=(t,o,d)=>[c+e*hw*(1-t)-nx*o,25.05+(ap-25.05)*t-ny*o+.25,d];B.q(F,U(0,0,2.42),U(1,0,2.42),U(1,.36,2.42),U(0,.36,2.42),[0,0,1]);B.q(F,U(0,0,2.42),U(1,0,2.42),U(1,0,-9),U(0,0,-9),[nx,ny,0],'t');B.q(F,U(0,.36,2.42),U(1,.36,2.42),U(1,.36,1.5),U(0,.36,1.5),[-nx,-ny,0],'t',[.5,.5,.5,.5])}});
    // the terrace over the wharf: arches below, balustrade above
    {const P=[[2405.2,-67.9],[2403.8,-74.2],[2423.7,-79],[2425.2,-72.4]];for(let i=0;i<3;i++){const H=fr(P[i],P[i+1],3,13,{res:1}),l=H.L,n=i===1?5:1,O=[];for(let k=0;k<n;k++)O.push(op((k+.5)*l/n,i===1?2.5:2.2,4,9.6,i===1?1.25:1.1,{t:1,dp:.9,fc:[60,58,52]}));sheet(H,0,l,3,11.3,O,MAT.ASHLAR,shade(ST,.86));at(H,l/2);set(M,ST);bake(true,()=>mld(H,0,l,[[0,11.3],[.1,11.35],[.42,11.75],[.45,12.05],[0,12.1]]));balustrade(H,0,l,12.1,1.05,.1,.35,[[.3,.3],[l-.3,.3],...(i===1?[1,2,3,4].map(k=>[k*l/5,.35]):[])],.3);ctx.colliders?.push(['w',...P[i],...P[i+1]])}B.sel(2414,-73,'hero');set(MAT.YORK,[168,160,144]);bake(true,()=>poly(P,12.95))}
    {const H=fr(FH[0],FH[1]);at(H,c);set(MAT.ASHLAR,shade(ST,.9));bake(true,()=>B.panel(H,0,L,3,13))}
    // the front to the bridge, and the others
    const S=[[1,3],[3,6],[5,3],[6,6],[9,6]],hi=29.6;for(const[i,n]of S){const H=fr(FH[i],FH[(i+1)%FH.length],5,28,{res:1.2}),t=i===3?31.4:TOP;two(H,0,H.L,n,{g:G(FH[i],FH[(i+1)%FH.length])});crown(H,0,H.L,t);at(H,H.L/2);set(M,ST);if(i===3||i===1)bake(true,()=>{const m=i===3?7:2;for(let k=0;k<m;k++){const s=.55+k*(H.L-1.1)/(m-1);B.box(H,s-.45,s+.45,13.6,C0,0,.26,'flr')}})}
    for(const i of[2,4,7,8,10,11]){const H=fr(FH[i],FH[(i+1)%FH.length]),g=G(FH[i],FH[(i+1)%FH.length]);at(H,H.L/2);set(M,shade(ST,.94));bake(true,()=>B.panel(H,0,H.L,g,TOP));if(H.L>3)crown(H,0,H.L)}
    B.sel(2420,-45,'hero');set(MAT.LEAD,[120,120,116]);bake(true,()=>poly(FH,27));const R=[[2413,-56],[2432,-60],[2437,-37],[2418,-33]];for(let i=0;i<4;i++){const H=fr(R[i],R[(i+1)%4]);set(M,shade(ST,.93));bake(true,()=>B.panel(H,0,H.L,27,31.2))}set(MAT.LEAD,[120,120,116]);bake(true,()=>poly(R,31.2))}
  // ---------------------------------------------------------------- No. 1 London Bridge
  if(side==='s'){const M=MAT.GRANITE,BR=[86,73,65],TOP=54.6,g=3.6,SOF=41.4,FL=3.7,fc=[150,158,162],WIN=(a,z,h0,h1,top,p=3.02)=>{const O=[],n=Math.max(1,Math.round((z-a)/p)),w=(z-a)/n;for(let h=top-3.5;h>h0+.4;h-=FL)if(h+1.75<h1)for(let i=0;i<n;i++)O.push(op(a+(i+.5)*w,1.85,h,h+1.75,0,{dp:.1,t:4,fc}));return O};
    const line=(F,a,z,h0,h1)=>fine(F,(a+z)/2,()=>{set(MAT.PLAIN,[66,52,46]);for(let h=TOP-FL*.5+.35-FL*12;h<h1;h+=FL)if(h>h0)B.q(F,[a,h,.006],[z,h,.006],[z,h+.05,.006],[a,h+.05,.006],[0,0,1])});
    const N=fr(T[0],T[1],g,TOP,{res:1}),W=fr(T[1],T[2],g,TOP,{res:1}),n0=18.2,n1=N.L-5,w0=5,w1=20.4;
    sheet(N,0,n0,g,TOP,WIN(0,n0,15,TOP,TOP),M,BR);sheet(N,n0,N.L,SOF,TOP,WIN(n0,N.L,SOF,TOP,TOP),M,BR);line(N,0,n0,10,TOP);line(N,n0,N.L,SOF,TOP);
    sheet(W,w1,W.L,g,TOP,WIN(w1,W.L,14,TOP,TOP),M,BR);sheet(W,0,w1,SOF,TOP,WIN(0,w1,SOF,TOP,TOP),M,BR);line(W,w1,W.L,10,TOP);
    // the free-standing leg at the corner, the soffit, the glass wall set back behind it
    at(N,N.L-2);set(M,BR);bake(true,()=>{B.panel(N,n1,N.L,g,SOF);B.panel(W,0,w0,g,SOF);const a=N.at(n1,0),b=N.at(n1,-5),c=W.at(w0,0);for(const[p,q]of[[c,b],[b,a]]){const F=fr([p[0],p[1]],[q[0],q[1]]);B.panel(F,0,F.L,g,SOF)}});line(N,n1,N.L,12,SOF);line(W,0,w0,12,SOF);
    const P=[N.at(n0,0),[2432.2,-347.4],[2420.5,-355.4],W.at(w1,0)].map(p=>[p[0],p[1]]),Z=[...P.slice().reverse(),[N.at(N.L,0)[0],N.at(N.L,0)[1]]].reverse();
    for(let i=0;i<3;i++){const F=fr(P[i],P[i+1],g,SOF,{res:1.4}),nx=Math.max(1,Math.round(F.L/(low?6:1.6)));at(F,F.L/2);const st=low?7.4:1.85;for(let h=g+1;h<SOF-.2;h+=st)for(let k=0;k<nx;k++)pane(F,{a:k*F.L/nx,z:(k+1)*F.L/nx,y0:h,y1:Math.min(SOF,h+st),r:0},0,4,[120,132,140]);B.flag=0;set(M,BR);B.panel(F,0,F.L,g,g+1);ctx.colliders?.push(['w',...P[i],...P[i+1]])}
    B.sel(2420,-344,'hero');set(M,shade(BR,.8));bake(true,()=>poly([N.at(N.L,0).slice(0,2),W.at(w1,0).slice(0,2),P[2],P[1],P[0]],SOF,-1));
    for(const[i,n]of[[2],[3],[4],[5]]){const q=T[(i+1)%6],F=fr(T[i],q,g,TOP,{res:1.2});sheet(F,0,F.L,g,TOP,F.L>3?WIN(0,F.L,8,TOP,TOP):[],M,BR);line(F,0,F.L,8,TOP)}
    at(N,20);set(MAT.LEAD,[120,116,112]);bake(true,()=>{poly(T,TOP-.9)});
    const I=[[2447,-344.5],[2417,-338.2],[2411.5,-367],[2423.5,-369.5],[2443.5,-356.5]];for(let i=0;i<5;i++){const F=fr(I[i],I[(i+1)%5]);set(M,shade(BR,.95));bake(true,()=>B.panel(F,0,F.L,TOP-.9,56.1))}set(MAT.LEAD,[126,122,118]);bake(true,()=>poly(I,56.1));
    // the lower block to the east, and the glass roof that leans between the two
    const T2=43.6;for(let i=0;i<6;i++){const q=E2[(i+1)%6],F=fr(E2[i],q,g,T2,{res:1.2}),h0=ctx.raw(...E2[i])-.5;sheet(F,0,F.L,h0,T2,WIN(0,F.L,6.5,T2,T2),M,BR);line(F,0,F.L,8,T2)}B.sel(2472,-362,'hero');set(MAT.LEAD,[124,120,116]);bake(true,()=>poly(E2,T2-.8));const J=[[2487,-357],[2475,-352],[2461.5,-357],[2456,-369.5],[2462,-372],[2485,-362.5]];for(let i=0;i<6;i++){const F=fr(J[i],J[(i+1)%6]);set(M,shade(BR,.95));bake(true,()=>B.panel(F,0,F.L,T2-.8,45.4))}bake(true,()=>poly(J,45.4));
    const a=[2452.6,-340.4],b=[2477.6,-345.2],c=[2457.5,-354.5],d=[2450.1,-353],h=p=>p===a||p===b?6.5:27.2,nr=low?4:12,nc=low?4:12,lerp=(u,v,t)=>u.map((x,i)=>x+(v[i]-x)*t),V3=(u,v)=>lerp(lerp([...b,6.5],[...a,6.5],u),lerp([...c,27.2],[...d,27.2],u),v),n3=[.1,.82,.57];B.sel(2460,-347,'hero');for(let i=0;i<nc;i++)for(let j=0;j<nr;j++){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([x,y])=>V3(x/nc,y/nr)),w=Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),hh=Math.hypot(q[3][0]-q[0][0],q[3][1]-q[0][1],q[3][2]-q[0][2]);B.M=B.mesh('hglass');B.m=Math.min(255,w*12);B.emis=Math.min(255,hh*12);B.p2=(i*17+j*29)&255;B.flag=4;B.c=[150,160,164];const id=q.map((p,k)=>B.v(p[0],p[1],p[2],n3[0],n3[1],n3[2],[0,1,1,0][k],[0,0,1,1][k],1/2048,1/2048,.9));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}B.emis=0;B.p2=0;B.flag=0}
  B.R=null;B.flag=0;B.emis=0};
// one at each end: the two stand in different pieces of the map
export const north={plan,build:draw('n')},south={plan,build:draw('s')};
