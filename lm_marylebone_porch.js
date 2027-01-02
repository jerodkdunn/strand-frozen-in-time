// The glazed iron porch over Melcombe Place and the covered way to the hotel: lattice girders on fluted columns, arched ribs, patent glazing.
// Set out in the hotel's axes: u along the street, v away from the hotel. The roof's section is from the laser survey, the ironwork from a photograph.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{kit}from'./lm_marylebone_kit.js?v=4d62eca2';
import{HO,HD}from'./lm_marylebone_hotel.js?v=4d62eca2';
const PI=Math.PI,CR=[180,172,150],RD=[92,26,32],DK=[40,42,46],GL=[196,210,212];
export function porch(c){
  const K=kit(c,HO,HD),{B,low}=K,mt=K.mt,cr=(k=1)=>mt(MAT.PLAIN,CR,k),GH=c.GH;
  const A=13.4,Z=39.2,S=91.8,R=97.7,N=103.1,WL=106.2,hS=35.62,hR=38.62,hN=36.2,CU=[14.4,22.5,30.6,38.7],hG=33.8,hC=35.1,N2=106.9;
  // a straight bar from p to q (local), w wide across 'side', t deep
  const bar=(p,q,w,t,fs='ftbk')=>{const a=K.P(p[0],p[1]),b=K.P(q[0],q[1]),L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.02){K.blk(p[0],p[1],w/2,w/2,Math.min(p[2],q[2]),Math.max(p[2],q[2]),'flrk');return}
    const dx=(b[0]-a[0])/L*w/2,dy=(b[1]-a[1])/L*w/2,nx=dy,ny=-dx,T=(x,s,h)=>[x[0]+nx*s,x[1]+ny*s,h],quad=(P,n)=>{const id=P.map((v,i)=>B.v(v[0],v[1],v[2],n[0],n[1],n[2],i===1||i===2?L:0,i>1?t:0,1/2048,1/2048,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])},m=(q[2]-p[2])/Math.hypot(L,q[2]-p[2]),ch=Math.sqrt(1-m*m),ux=dx*2/w,uy=dy*2/w;
    if(fs.includes('f'))quad([T(a,1,p[2]-t),T(b,1,q[2]-t),T(b,1,q[2]),T(a,1,p[2])],[nx*2/w,ny*2/w,0]);if(fs.includes('k'))quad([T(b,-1,q[2]-t),T(a,-1,p[2]-t),T(a,-1,p[2]),T(b,-1,q[2])],[-nx*2/w,-ny*2/w,0]);
    if(fs.includes('t'))quad([T(a,1,p[2]),T(b,1,q[2]),T(b,-1,q[2]),T(a,-1,p[2])],[-ux*m,-uy*m,ch]);if(fs.includes('b'))quad([T(a,-1,p[2]-t),T(b,-1,q[2]-t),T(b,1,q[2]-t),T(a,1,p[2]-t)],[ux*m,uy*m,-ch])};
  const clear=(f)=>{const u=(A+Z)/2;B.sel(...K.P(u,R),'clear');if(low){B.m=MAT.LEAD;B.flag=11;B.c=[214,222,222]}else{B.m=MAT.PLAIN;B.flag=13;B.c=GL}B.p2=0;B.bake=false;f();B.flag=0};
  const col=(u,v,top)=>{const[x,y]=K.P(u,v),g=GH(x,y);B.sel(x,y,'hero');mt(MAT.PLAIN,DK);B.lathe(x,y,low?[[.33,g-.1],[.27,g+.3],[.27,g+1.3]]:[[.34,g-.1],[.34,g+.16],[.28,g+.24],[.25,g+.34],[.25,g+1.02],[.3,g+1.1],[.31,g+1.24],[.24,g+1.3]],low?6:10);mt(MAT.PLAIN,[138,58,54]);B.lathe(x,y,low?[[.25,g+1.3],[.15,g+1.75]]:[[.24,g+1.3],[.26,g+1.38],[.2,g+1.56],[.16,g+1.72],[.18,g+1.78],[.15,g+1.82]],low?6:10);mt(MAT.PLAIN,DK);B.lathe(x,y,[[.152,g+1.8],[.152,g+2.35],[.17,g+2.4],[.15,g+2.44]],low?6:8);cr();B.lathe(x,y,[[.15,g+2.42],[.135,top-.62]],low?6:10);mt(MAT.PLAIN,RD);B.lathe(x,y,[[.15,top-.64],[.18,top-.61],[.15,top-.58]],low?6:8);mt(MAT.PLAIN,DK);B.lathe(x,y,[[.14,top-.58],[.15,top-.4],[.24,top-.2],[.26,top-.12]],low?6:8);
    cr();K.blk(u,v,.27,.27,top-.12,top,'flrkb');if(!low)for(const a of[0,1])for(const b of[-1,1]){const F=K.line(a?[u+b*.24,v-b*.3]:[u-b*.3,v-b*.24],a?[u+b*.24,v+b*.3]:[u+b*.3,v-b*.24]);for(const e of[.06,F.L-.06])K.arc(F,e,top-.2,[[.11,.03],[0,.1]],0,2*PI,6)}
    c.colliders.push(['w',...K.P(u-.2,v),...K.P(u+.2,v)])};
  const i_=t=>.72+.28*Math.cos(4*t);const disc=(F,s,h,r,d)=>{for(const e of[1,-1]){const P=F,n=low?6:8,f=t=>low?1:i_(t);for(let i=0;i<n;i++){const t=i/n*2*PI,w=(i+1)/n*2*PI,o=f(t),q=f(w);B.q(P,[s,h,d*e*1.5],[s+Math.cos(t)*r*o,h+Math.sin(t)*r*o,d*e],[s+Math.cos(w)*r*q,h+Math.sin(w)*r*q,d*e],[s,h,d*e*1.5],[0,0,e])}}};
  // lattice girder with leaf cresting: from a to b at level h (underside), n panels
  const lattice=(a,b,h,ht,n)=>{const F=K.line(a,b),L=F.L,P=s=>[a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L];K.at(...P(L/2));cr();bar([...a,h+.14],[...b,h+.14],.2,.14,'ftbk');bar([...a,h+ht],[...b,h+ht],.22,.12,'ftbk');if(low){for(let i=0;i<n;i++)for(const e of[1,-1])bar([...P(i*L/n),e>0?h+.14:h+ht],[...P((i+1)*L/n),e>0?h+ht:h+.14],.03,.1,'fk')}else for(let i=0;i<n;i++){const s0=i*L/n,s1=(i+1)*L/n;cr();bar([...P(s0+.04),h+.24],[...P(s1-.04),h+ht-.06],.05,.11,'ftbk');bar([...P(s0+.04),h+ht-.06],[...P(s1-.04),h+.24],.03,.11,'ftbk');if(i){const q=P(s0);K.blk(q[0],q[1],.06,.06,h+.1,h+ht,'flrk')}mt(MAT.PLAIN,RD);disc(F,(s0+s1)/2,h+ht/2+.06,.22,.05);
      mt(MAT.PLAIN,DK);const m=Math.round((s1-s0)/.3);for(let k=0;k<m;k++){const x=s0+(k+.5)*(s1-s0)/m,y=h+ht-.12;for(const e of[1,-1])B.q(F,[x-.12,y,.02*e],[x,y-(k%2?.2:.13),.02*e],[x+.12,y,.02*e],[x+.12,y,.02*e],[0,0,e])}}};
  // ---- main roof
  for(const u of CU)for(const v of[S,N]){col(u,v,hC);cr();const e=u===CU[0]||u===CU[3];if(!e)K.blk(u,v,.13,.13,hC,v===S?hS:hN,'flrk')}
  for(let i=0;i<3;i++)for(const v of[S,N])lattice([CU[i],v],[CU[i+1],v],hG,1.35,4);
  cr();K.at((A+Z)/2,S);for(const[v,h]of[[S-.05,hS-.1],[N,hN-.05]]){bar([A,v,h],[Z,v,h],.3,.16);mt(MAT.PLAIN,DK);bar([A,v,h-.16],[Z,v,h-.16],.22,.14);cr();}
  bar([A,R,hR+.12],[Z,R,hR+.12],.3,.34);
  const sl=(v0,h0,v1,h1)=>{clear(()=>K.quad([A,v0,h0],[Z,v0,h0],[Z,v1,h1],[A,v1,h1]));K.at((A+Z)/2,(v0+v1)/2);cr();const n=low?0:Math.round((Z-A)/.66);for(let i=0;i<=n;i++){const u=A+(Z-A)*i/Math.max(1,n);if(low)break;bar([u,v0,h0+.04],[u,v1,h1+.04],.035,.08,'ftbk')}for(const k of[.25,.5,.75])bar([A,v0+(v1-v0)*k,h0+(h1-h0)*k-.01],[Z,v0+(v1-v0)*k,h0+(h1-h0)*k-.01],.12,.14)};
  sl(S,hS,R,hR);{const o=[N,hN,R,hR];sl(...o)}
  // the strip between the valley and the station wall
  clear(()=>K.quad([A,N+.15,hN+.05],[Z,N+.15,hN+.05],[Z,WL,37.5],[A,WL,37.5]));cr();for(let i=0;i<=(low?3:13);i++){const u=A+(Z-A)*i/(low?3:13);bar([u,N+.15,hN+.1],[u,WL,37.55],.06,.12)}bar([A,WL-.08,37.62],[Z,WL-.08,37.62],.16,.3);
  // arched ribs, with a straight hanger between
  const U=[CU[0]-.2,CU[1],CU[2],CU[3]+.2],roof=v=>v<R?hS+(hR-hS)*(v-S)/(R-S):hN+(hR-hN)*(N-v)/(N-R),n=low?6:12,rib=i=>{const t=PI*i/n,x=Math.cos(t),y=Math.sin(t);return[R-(R-S-.2)*x,Math.min(hG+.05+3.75*Math.pow(y,.8),roof(R-(R-S-.2)*x)-.05)]};
  for(const[j,u]of U.entries()){K.at(u,R);cr();for(let i=0;i<n;i++){const a=rib(i),b=rib(i+1);bar([u,a[0],a[1]+.1],[u,b[0],b[1]+.1],.12,.22)}for(const[v0,h0]of[[S,hS],[N,hN]])bar([u,v0,h0-.02],[u,R,hR-.02],.16,.2);if(!low){mt(MAT.PLAIN,RD);const F=K.line([u,S],[u,N]);for(const e of[1.15,2.0,F.L-1.15,F.L-2.0])disc(F,e,(roof(S+e)+Math.min(hG+.05+3.75*Math.pow(Math.sin(Math.acos(1-e/(R-S))),.8),40))/2-.02,.16,.03)}
}
  // the two ends: a wide glazed gable over the road, a small one beside it, and a short return along the stair tower
  const ring=(F,h0,s,r,w=.045)=>{K.arc(F,s,h0,[[r,.025],[r-w,.025]],0,2*PI,low?5:7)},post=(u,v)=>{cr();K.blk(u,v,.23,.23,hC,36.85,'flrk');K.blk(u,v,.3,.3,36.85,36.97,'flrktb');K.blk(u,v,.27,.27,hC,hC+.12,'flrkt');if(!low)for(const[a,b]of[[[u+.3,v],[0,1]],[[u-.3,v],[0,-1]],[[u,v-.3],[1,0]],[[u,v+.3],[-1,0]]]){const F=K.line([a[0]-b[0]*.2,a[1]-b[1]*.2],[a[0]+b[0]*.2,a[1]+b[1]*.2]);mt(MAT.PLAIN,[176,40,44]);B.panel(F,.09,.31,36.4,36.66,-.06);cr();B.box(F,.16,.24,36.48,36.58,-.06,-.02,'flrtb')}};
  const end=(u,a,b,y0,top,sp,cr0,ch,m,o={})=>{const c0=(a+b)/2,hw=(b-a)/2-.2,F=K.line([u,a],[u,b]),G=K.line([u,b],[u,a]),n=low?6:o.n||18,el=x=>sp+(cr0-sp)*Math.sqrt(Math.max(0,1-Math.pow((x-c0)/hw,2))),lo=x=>sp+(ch-sp)*(1-Math.pow((x-c0)/hw,2)),ro=x=>y0+(top-y0)*(1-Math.abs(x-c0)/((b-a)/2));K.at(u,c0);
    const X=Array.from({length:n+1},(_,i)=>c0-hw*Math.cos(PI*i/n));cr();for(let i=0;i<n;i++){bar([u,X[i],el(X[i])+.16],[u,X[i+1],el(X[i+1])+.16],.16,.17);bar([u,X[i],lo(X[i])+.06],[u,X[i+1],lo(X[i+1])+.06],.14,.12)}
    // the bargeboards under a grey capping
    for(const[p,q]of[[[u,a,y0],[u,c0,top]],[[u,b,y0],[u,c0,top]]]){cr();bar(p,q,.2,.42);bar([p[0],p[1],p[2]-.08],[q[0],q[1],q[2]-.08],.28,.1);mt(MAT.LEAD,[112,118,122]);bar([p[0],p[1],p[2]+.1],[q[0],q[1],q[2]+.1],.38,.11)}
    clear(()=>{for(let i=0;i<n;i++)if(el(X[i])-lo(X[i])>.02||el(X[i+1])-lo(X[i+1])>.02)K.quad([u,X[i],lo(X[i])],[u,X[i+1],lo(X[i+1])],[u,X[i+1],el(X[i+1])],[u,X[i],el(X[i])])});K.at(u,c0);cr();for(let k=1;k<m;k++){const x=c0-hw+2*hw*k/m;K.blk(u,x,.03,.03,lo(x),el(x),'flrk')}
    // scrollwork: white under the apex, red in the corners
    if(!low&&o.scroll)for(const H of[F,G]){const L=H.L,t=H===F?1:-1;for(let k=-7;k<=7;k++){const x=c0+k*.36,y1=ro(x)-.44,y=el(x)+.17,h=y1-y;if(h<.12)continue;const rr=Math.min(.17,h/2),N_=Math.max(1,Math.floor(h/(rr*2)));cr();for(let i=0;i<N_;i++)ring(H,y+h*(i+.5)/N_,L/2+t*(x-c0),rr)}}
    if(!low)for(const H of[F,G])for(const e of[-1,1]){const x=c0+e*(hw-.02),L=H.L,t=H===F?1:-1;mt(MAT.PLAIN,[120,34,40]);const q=(dx,z)=>[L/2+t*(x-e*dx-c0),z],W=o.w||1.5,P=[];for(let k=0;k<=6;k++){const d=W*k/6;P.push([q(d,el(x-e*d)+.1),q(d,ro(x-e*d)-.4)])}for(let k=0;k<6;k++)for(const r of[0,1]){if(r!==(t*e>0?1:0))continue;B.q(H,[...P[k][0],.02],[...P[k+1][0],.02],[...P[k+1][1],.02],[...P[k][1],.02],[0,0,1])}for(let k=0;k<6;k++)if(t*e<0)B.q(H,[...P[k+1][0],.02],[...P[k][0],.02],[...P[k][1],.02],[...P[k+1][1],.02],[0,0,1]);cr();for(const[d,r]of[[.28,.2],[.66,.14],[.98,.1]]){const z=(el(x-e*d)+ro(x-e*d))/2-.15;ring(H,z,L/2+t*(x-e*d-c0),r)}}
    // iron finial
    if(!low){cr();const[x,y]=K.P(u,c0);B.lathe(x,y,[[.03,top],[.02,top+1.2],[0,top+1.3]],5);for(const H of[F,G])for(const[s,h,r]of[[-.16,.25,.14],[.16,.25,.14],[-.36,.16,.1],[.36,.16,.1],[-.09,.52,.09],[.09,.52,.09],[0,.78,.07]])ring(H,top+h,H.L/2+s,r,.028)}};
  for(const[u,e]of[[CU[0],-1],[CU[3],1]]){end(u,S,N,36.62,39.0,hC+.05,37.45,35.6,13,{scroll:1,w:1.7});end(u,N,N2,36.62,37.72,hC+.05,36.85,35.35,7,{n:12,w:.7});for(const v of[S,N])post(u,v);col(u,N2,hC);post(u,N2);
    // its roof, running back to the wall
    const q=u-e*2.4,m=(N+N2)/2;clear(()=>{const a=e>0?q:u,b=e>0?u:q;K.quad([a,N,36.3],[b,N,36.3],[b,m,37.5],[a,m,37.5]);K.quad([b,N2,36.3],[a,N2,36.3],[a,m,37.5],[b,m,37.5])});cr();K.at(u,m);bar([u,m,37.6],[q,m,37.6],.12,.16);bar([u,N2,36.4],[q,N2,36.4],.16,.2);if(!low)for(let k=1;k<5;k++){const x=u+(q-u)*k/5;bar([x,N,36.38],[x,m,37.55],.05,.09);bar([x,N2,36.38],[x,m,37.55],.05,.09)}
    // return
    const w=u+e*1.9,v2=N2+.25,mu=(u+w)/2,mv=(N2+v2)/2;K.at(w,v2);cr();for(const[p,q]of[[[u,N2,36.6],[mu,mv,36.95]],[[w,v2,36.6],[mu,mv,36.95]]]){cr();bar(p,q,.16,.3);mt(MAT.LEAD,[112,118,122]);bar([p[0],p[1],p[2]+.09],[q[0],q[1],q[2]+.09],.3,.1)}cr();K.blk(w,v2,.15,.15,34.75,36.75,'flrktb');K.blk(w,v2,.2,.2,36.75,36.86,'flrktb');const k=low?2:6;for(let i=0;i<k;i++){const t=i/k,t1=(i+1)/k,h=t=>35.05+.25*Math.sin(t*PI),P=t=>[u+(w-u)*t,N2+(v2-N2)*t];bar([...P(t),h(t)],[...P(t1),h(t1)],.1,.1)}clear(()=>K.quad([u,N2,35.15],[w,v2,35.15],[w,v2,36.5],[u,N2,36.5]));K.at(w,v2);cr();for(const t of[.28,.5,.72])K.blk(u+(w-u)*t,N2+(v2-N2)*t,.025,.025,35.15,36.6,'flrk')}
  cr();for(let i=0;i<3;i++){const u=(CU[i]+CU[i+1])/2;K.at(u,R);bar([u,S,hS-.05],[u,R,hR-.05],.1,.14);bar([u,N,hN-.05],[u,R,hR-.05],.1,.14);bar([u,S+.01,hG+.1],[u,S,hS],.1,.1)}
  // lanterns hung from the ridge
  for(let i=0;i<3;i++){const u=(CU[i]+CU[i+1])/2,[x,y]=K.P(u,R);B.sel(x,y,'hero');cr();B.lathe(x,y,[[.015,hR],[.015,35.0]],4);const o=[[.03,35.02],[.15,34.9],[.16,34.86]];B.lathe(x,y,o,6);B.lathe(x,y,[[.13,34.33],[.12,34.3],[0,34.29]],6);mt(MAT.PLAIN,[244,236,214]);B.emis=70;B.lathe(x,y,[[.12,34.34],[.15,34.86]],6);B.emis=0;ctxGlow(c,x,y,34.6)}
  // ---- the covered way across to the hotel
  {const a=21.3,z=28,m=(a+z)/2,v0=77.9,v1=S-.25,h=35.75,r=37.0;for(const u of[a+.2,z-.2])for(const v of[79,85.6])col(u,v,hG);for(const u of[a+.2,z-.2])lattice([u,v0],[u,v1],hG,1.0,low?3:6);K.at(m,85);cr();for(const u of[a+.1,z-.1])bar([u,v0,h],[u,v1,h],.26,.3);bar([m,v0,r+.1],[m,v1,r+.1],.2,.26);
    clear(()=>{K.quad([z,v0,h],[z,v1,h],[m,v1,r],[m,v0,r]);K.quad([a,v1,h],[a,v0,h],[m,v0,r],[m,v1,r])});cr();const k=low?3:20;for(let i=0;i<=k;i++){const v=v0+(v1-v0)*i/k,b=i%(low?1:5)===0;for(const u of[a,z])bar([u,v,h+.04],[m,v,r+.04],b?.12:.045,b?.2:.09);if(b)bar([a,v,h-.02],[z,v,h-.02],.1,.12)}}
}
const ctxGlow=(c,x,y,h)=>{(c.glow??=[]).push([x,y,h,1])};
