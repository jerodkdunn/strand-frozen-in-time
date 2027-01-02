// The Royal Institution, 21 Albemarle Street: Lewis Vulliamy's screen of fourteen giant Corinthian columns (1838) drawn across a row of older houses.
// Survey building 25350. Bays, storeys and the order were read off seven street photographs whose cameras stand square to the front.
import{MAT,Frame}from'./builder.js?v=aeb3b9e0';
import{kit,claim,E}from'./lm_picc_kit.js?v=aeb3b9e0';
import{sign}from'./facade.js?v=aeb3b9e0';
const A=[-1391.63,14.34],Z=[-1367.39,-23.28],L=Math.hypot(Z[0]-A[0],Z[1]-A[1]),T=[(Z[0]-A[0])/L,(Z[1]-A[1])/L],P=(s,d)=>[A[0]+T[0]*s+T[1]*d,A[1]+T[1]*s-T[0]*d];
const RING=[[-1391.63,14.34],[-1367.39,-23.28],[-1352.67,-13.84],[-1363.38,2.77],[-1362.14,3.57],[-1369.15,14.46],[-1375.67,24.56]];
export const NUM=[25350];
const STUC=[205,187,148],IRON=[24,26,28],GOLD=Object.assign([204,160,62],{mt:.95}),SLATE=[92,96,102],BRK=[150,128,98],WHITE=[222,216,200];
const W=-.3,N=13,E0=.95,BP=(L-2*E0)/N,AX=W+.6,R=.52;                       // wall plane, bays, first column from the end, column axis and radius
const G=21.3,PL=22.66,CB=31.3,CT=33.02;                                    // pavement, top of the pedestals, capital
export function plan(ctx){claim(ctx,NUM,'royalinst',[[P(-.2,1.25),P(L+.2,1.25),...RING.slice(2),P(-.2,0)]])}
export function build(ctx){
  const K=kit(ctx),{B,low,set,bake,fr,at,fine,mld,run,slab,op,wall,jamb,pane,box,teeth,balusters,poly,slope,post}=K;
  const st=(k=1)=>set(MAT.STUCCO,STUC.map(v=>v*k)),X=i=>E0+i*BP,M=i=>E0+(i+.5)*BP;
  const F=fr(A,Z,20.8,36.2);
  // ---- the wall behind the columns, three windows high
  for(let i=-1;i<=N;i++){const a=i<0?0:X(i),z=i===N?L:X(i+1),c=(a+z)/2;at(F,c);if(i<0||i===N){bake(true,()=>{st();wall(F,a,z,20.8,33.1,[],W)});continue}
    const door=i===1||i>3&&i<9,o=[op(c,1.2,door?21.5:22.5,25.0),op(c,1.2,26.35,29.5),op(c,1.18,31.0,32.98)];
    bake(true,()=>{st();wall(F,a,z,20.8,33.1,o,W)});
    o.forEach((q,k)=>{st();jamb(F,q,W,W-.24,{sill:k?1:0});pane(F,q,W-.2,k||!door?0:4,k||!door?WHITE:IRON,{seed:(i*37+k*91)&255});
      if(!k&&door){set(MAT.PLAIN,IRON);box(F,q.a,q.z,24.18,24.3,W-.2,W-.1,'ftb')}});
    // eared frames to the two lower storeys
    st(1.02);for(const[q,y0]of[[o[0],22.66],[o[1],26.3]]){const e=.2;for(const[s0,s1]of[[q.a-e,q.a],[q.z,q.z+e]])box(F,s0,s1,y0,q.y1+.02,W,W+.05,'flr');if(!low)for(const[s0,s1]of[[q.a-e-.07,q.a-e],[q.z+e,q.z+e+.07]])box(F,s0,s1,q.y1-.06,q.y1+.19,W,W+.05,'flrb');
      mld(F,q.a-e-.07,q.z+e+.07,[[W,q.y1],[W+.05,q.y1],[W+.05,q.y1+.16],[W+.09,q.y1+.19],[W+.12,q.y1+.25],[W,q.y1+.27]])}
    // sill band of the first floor and the moulded string under the second
    const s0=a+.3,s1=z-.3;bake(true,()=>{box(F,s0,s1,25.86,26.3,W,W+.09,'ftb');mld(F,s0,s1,[[W,30.4],[W+.04,30.42],[W+.04,30.56],[W+.07,30.58],[W+.07,30.68],[W+.13,30.74],[W+.17,30.8],[W,30.84]])});
    fine(F,c,()=>{st(.9);for(const e of[-1,1])for(const[u,v,w]of[[.02,.05,.07],[.13,.06,.05],[.07,.17,.06]])K.lump(F,c+e*(BP/2-.62-u),30.84+v,w,.07,.07,W+.05)});
    // iron hoods over the doors, the blue awning over the public entrance
    if(i>4&&i<9){const y=25.42;set(MAT.PLAIN,[30,34,46]);B.q(F,[c-1.05,y+.16,W],[c+1.05,y+.16,W],[c+1.05,y,W+.72],[c-1.05,y,W+.72],[0,.97,.22],'t');B.q(F,[c-1.05,y+.12,W],[c+1.05,y+.12,W],[c+1.05,y-.04,W+.72],[c-1.05,y-.04,W+.72],[0,-1,0],'t');box(F,c-1.05,c+1.05,y-.1,y+.01,W+.7,W+.74,'flrb');
      if(!low)for(const e of[-1,1]){const s=c+e*.98;B.q(F,[s,24.55,W+.02],[s,24.63,W+.02],[s,y,W+.66],[s,y-.08,W+.66],[e,0,0],'s');B.q(F,[s,24.55,W+.02],[s,24.63,W+.02],[s,y,W+.66],[s,y-.08,W+.66],[-e,0,0],'s')}}
    if(i===4){set(MAT.PLAIN,[44,54,92]);const y=25.4;for(const g of[1,-1])B.q(F,[c-1.15,y,W],[c+1.15,y,W],[c+1.15,y-.95,W+1.95],[c-1.15,y-.95,W+1.95],[0,.9*g,.43*g],'t');box(F,c-1.15,c+1.15,y-1.2,y-.95,W+1.93,W+1.96,'flr');for(const e of[-1,1])for(const g of[-1,1]){const s=c+e*1.15,V=(h,d)=>B.fv(F,s,h,d,g,0,0,d,h,1),q=[V(y,W),V(y-.95,W),V(y-.95,W+1.95)];B.tri(q[0],q[1],q[2])}sign(B,F,c-.95,c+.95,y-1.16,y-1.0,W+1.97,ctx.txt('WELCOME TO THE RI','sans'),[226,226,222])}
    // what stands between the pedestals: a low balustrade, or black planters beside the doors
    const p0=X(i)+.74,p1=X(i+1)-.74;
    if(door&&i!==1){set(MAT.YORK,[150,142,126]);box(F,p0,p1,21.1,21.47,W,W+1.05,'ft')}
    else if(i<2){set(MAT.PLAIN,[20,21,23]);box(F,p0,p1,21.1,22.25,AX+.2,AX+.28,'ftb');for(const u of low?[]:[...Array(24).keys()]){B.c=[200,200,190];box(F,p0+.1+(u%8)*.21,p0+.14+(u%8)*.21,21.4+(u>>3)*.25,21.44+(u>>3)*.25,AX+.28,AX+.285,'f')}post(P(p0,AX+.25),P(p1,AX+.25))}
    else{st();bake(true,()=>{box(F,p0,p1,20.9,21.72,AX-.1,AX+.55,'ft');box(F,p0,p1,22.42,22.62,AX-.06,AX+.55,'ftb')});for(const[u,v]of[[p0,p0+.14],[p1-.14,p1]])box(F,u,v,21.72,22.42,AX+.02,AX+.46,'flr');balusters(F,p0+.14,p1-.14,21.72,22.42,AX+.24,.3,.14);set(MAT.PLAIN,[58,54,48]);B.q(F,[p0,21.6,AX-.08],[p1,21.6,AX-.08],[p1,22.44,AX-.08],[p0,22.44,AX-.08],[0,0,1]);post(P(p0,AX+.5),P(p1,AX+.5))}
  }
  // ---- the capital: two rings of eight acanthus leaves round a bell, a scroll at each corner under a hollow-sided abacus. Leaves turned to the wall are left out
  function capital(s,r,h0,h1){const H=h1-h0,o=F.at(s,AX),nx=F.nx,ny=F.ny,vt=(a,out,t,h,N,ao)=>{const c=Math.cos(a),q=Math.sin(a),x=nx*c+F.tx*q,y=ny*c+F.ty*q,u=-nx*q+F.tx*c,v=-ny*q+F.ty*c;return B.v(o[0]+x*out+u*t,o[1]+y*out+v*t,h,x*N[0]+u*N[1],y*N[0]+v*N[1],N[2],out,h,1/2048,1/2048,ao)},PI=Math.PI;
    st(.94);const bell=[[.99,-.05],[1.13,-.035],[1.15,0],[1.1,.03],[.96,.045],[.95,.5],[1.02,.72],[1.2,.87]];for(let j=0;j<bell.length-1;j++){const[a0,y0]=bell[j],[a1,y1]=bell[j+1],l=Math.hypot(y1-y0,(a1-a0)*.3)||1,N=[(y1-y0)/l,0,-(a1-a0)*.3/l],n=10,ao=j<4?.95:.5;let p=null;for(let i=0;i<=n;i++){const a=-PI*.72+PI*1.44*i/n,q=[vt(a,a0*r,0,h0+y0*H,N,ao),vt(a,a1*r,0,h0+y1*H,N,ao)];if(p){B.tri(p[0],q[0],q[1]);B.tri(p[0],q[1],p[1])}p=q}}
    const PR=[[0,0],[.03,.2],[.05,.42],[.1,.64],[.21,.84],[.36,.96],[.47,.95],[.5,.84]],WD=[.78,1.05,.72,1.1,.74,1.0,.6,.2],U=[-1,-.5,0,.5,1],DP=[.0,-.045,.06,-.045,.0],leaf=(a,y0,Hl,w,pr,r0)=>{const pt=(i,j)=>{const t=U[j]*WD[i]*w,out=r0+PR[i][0]*pr+DP[j]*r*(i>5?.4:1)-t*t/(2.1*r)-(Math.abs(U[j])===1&&i>3?.05*r*(i-3):0);return[out,t,y0+PR[i][1]*Hl-(Math.abs(U[j])===1?.03*Hl*(i>2?i-2:0):0)]},G=PR.map((_,i)=>U.map((_,j)=>pt(i,j))),V=G.map((R,i)=>R.map((p,j)=>{const a_=G[Math.min(i+1,7)][j],b_=G[Math.max(i-1,0)][j],c_=G[i][Math.min(j+1,4)],d_=G[i][Math.max(j-1,0)],e=[a_[0]-b_[0],a_[1]-b_[1],a_[2]-b_[2]],f=[c_[0]-d_[0],c_[1]-d_[1],c_[2]-d_[2]],n=[f[1]*e[2]-f[2]*e[1],f[2]*e[0]-f[0]*e[2],f[0]*e[1]-f[1]*e[0]],l=Math.hypot(...n)||1;return vt(a,...p,n.map(v=>v/l),(j===2?1.05:j===1||j===3?.42:.84)*(.72+.28*Math.min(1,i/3)))}));for(let i=0;i<7;i++)for(let j=0;j<4;j++){B.tri(V[i][j],V[i][j+1],V[i+1][j+1]);B.tri(V[i][j],V[i+1][j+1],V[i+1][j])}};
    for(let i=-2;i<=2;i++)leaf((i+.5)*PI/4-PI/4*(0)+0,h0+.045*H,H*.66,r*.40,r*.78,r*.97);for(let i=-3;i<=3;i++)leaf(i*PI/4,h0+.045*H,H*.40,r*.42,r*.72,r*1.03);leaf(0,h0+.55*H,H*.31,r*.2,r*.4,r*1.02);
    // corner scrolls
    for(const g of[-1,1]){const a=g*PI/4,w=r*.13,C=[1.62*r,h0+.735*H],pa=[[1.0*r,h0+.48*H],[1.1*r,h0+.66*H],[1.28*r,h0+.8*H]],n=16;for(let i=0;i<=n;i++){const t=PI*.72-i/n*PI*2.7,R=r*.27*(1-.72*i/n);pa.push([C[0]+Math.cos(t)*R,C[1]+Math.sin(t)*R*1.02])}let p=null;const c0=[-1,1].map(k=>vt(a,C[0],k*w,C[1],[0,k,0],.55));for(let i=0;i<pa.length;i++){const e=pa[Math.min(i+1,pa.length-1)],b=pa[Math.max(i-1,0)],l=Math.hypot(e[0]-b[0],e[1]-b[1]),N=[-(e[1]-b[1])/l,0,(e[0]-b[0])/l],m=i<3?-1:1,q=[vt(a,pa[i][0],-w,pa[i][1],N.map(v=>v*m),.95),vt(a,pa[i][0],w,pa[i][1],N.map(v=>v*m),.95),vt(a,pa[i][0],-w,pa[i][1],[0,-1,0],1),vt(a,pa[i][0],w,pa[i][1],[0,1,0],1)];if(p){B.tri(p[0],q[0],q[1]);B.tri(p[0],q[1],p[1]);if(i<3){}else if(i<11)for(const k of[0,1])B.tri(p[2+k],q[2+k],c0[k])}p=q}
      for(const k of[-1,1])leaf(a+k*.24,h0+.5*H,H*.26,r*.11,r*.5,r*1.0)}
    // abacus
    const R=r*1.98,sd=(k,i,x)=>{const a=k*PI/2,t=-.62+1.24*i/6,d=.72-.135*Math.cos(t/.62*PI/2);return[(d*R+x)*Math.cos(a)-t*R*Math.sin(a),(d*R+x)*Math.sin(a)+t*R*Math.cos(a)]},W2=(p,h,n,ao)=>B.v(o[0]+nx*p[0]+F.tx*p[1],o[1]+ny*p[0]+F.ty*p[1],h,nx*n[0]+F.tx*n[1],ny*n[0]+F.ty*n[1],n[2],p[0],h,1/2048,1/2048,ao),pf=[[-.05*r,.865],[-.03*r,.9],[-.03*r,.93],[.03*r,.945],[.03*r,1]];st();for(const k of[-1,0,1]){const a=k*PI/2,nn=[Math.cos(a),Math.sin(a)];for(let j=0;j<pf.length-1;j++)for(let i=0;i<6;i++){const q=(i_,m)=>{const t=(i_-3)/3*.32;return W2(sd(k,i_,pf[m][0]),h0+pf[m][1]*H,[nn[0]-nn[1]*-t*.6,nn[1]+nn[0]*-t*.6,pf[j+1][0]-pf[j][0]>.01?-.6:.05],.95)},A_=q(i,j),B_=q(i+1,j),C_=q(i+1,j+1),D_=q(i,j+1);B.tri(A_,B_,C_);B.tri(A_,C_,D_)}
      for(let i=0;i<6;i++){const q=i_=>W2(sd(k,i_,-.05*r),h0+.865*H,[0,0,-1],.6),z=W2([0,0],h0+.865*H,[0,0,-1],.4);B.tri(z,q(i),q(i+1))}
      if(k<1){const b=(k+1)*PI/2;const e=[Math.cos(a+PI/4),Math.sin(a+PI/4)];for(let j=0;j<pf.length-1;j++){const q=[W2(sd(k,6,pf[j][0]),h0+pf[j][1]*H,[...e,0],1),W2(sd(k+1,0,pf[j][0]),h0+pf[j][1]*H,[...e,0],1),W2(sd(k+1,0,pf[j+1][0]),h0+pf[j+1][1]*H,[...e,0],1),W2(sd(k,6,pf[j+1][0]),h0+pf[j+1][1]*H,[...e,0],1)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}}
    for(let i=0;i<5;i++){const a=i*PI*.4;K.lump(F,s+Math.sin(a)*r*.1,h0+.93*H+Math.cos(a)*r*.1,r*.085,r*.085,.05,AX+R*.6)}}
  // ---- fourteen columns on their pedestals
  for(let i=0;i<=N;i++){const s=X(i);at(F,s);st();bake(true,()=>{const Q=[P(s-.76,W),P(s-.76,AX+.72),P(s+.76,AX+.72),P(s+.76,W)];run(Q,[[.06,20.9],[.06,21.5],[0,21.55],[0,PL-.18],[.05,PL-.16],[.05,PL-.02],[0,PL]],{sel:'hero',tol:.03});B.q(F,[s-.76,PL,W],[s+.76,PL,W],[s+.76,PL,AX+.72],[s-.76,PL,AX+.72],[0,1,0],'t')});
    if(low){const q=P(s,AX),c=CB;bake(true,()=>{B.lathe(q[0],q[1],[[R*1.36,PL],[R*1.36,PL+.16],[R*1.14,PL+.2],[R*1.2,PL+.3],[R,PL+.42],[R*.99,PL+3],[R*.86,c]],14,{F,s,ur:R});st(.84);B.lathe(q[0],q[1],[[R*.84,c],[R*.96,c+.1],[R*1.06,c+.5],[R*1.04,c+.56],[R*1.22,c+.95],[R*1.2,c+1.0],[R*1.5,CT-.16]],14,{F,s,ur:R})});st(.9);box(F,s-R*1.34,s+R*1.34,CT-.17,CT,AX-R,AX+R*1.34,'flrb')}
    else{const q0=P(s,AX),x=q0[0],y=q0[1],rt=R*.84,y0=PL+R*.8,y1=CB;bake(true,()=>{B.lathe(x,y,[[R*1.34,PL],[R*1.38,PL+R*.14],[R*1.34,PL+R*.28],[R*1.14,PL+R*.34],[R*1.1,PL+R*.44],[R*1.2,PL+R*.52],[R*1.18,PL+R*.62],[R*1.03,PL+R*.68],[R,PL+R*.8]],20,{F,s,ur:R});
        const Mb=B.bakeTris;for(let i=0;i<8;i++){const a=i*Math.PI/4,b=(i+1)*Math.PI/4,p=(t,r,h)=>[x+Math.cos(t)*r,h,-(y+Math.sin(t)*r)];Mb.push(...p(a,R,y0),...p(b,R,y0),...p(b,rt,y1),...p(a,R,y0),...p(b,rt,y1),...p(a,rt,y1));if(B.bakeCol)for(let k=0;k<2;k++)B.bakeCol.push(...B.c)}});
      // shaft: 24 flutes, slightly swelling; the part behind the wall is left out
      const rows=[0,.36,.7,1].map(t=>{const r=R-(R-rt)*t**1.7,h=y0+(y1-y0)*t,row=[];for(let i=-26;i<=26;i++){const k=((i%3)+3)%3,a=(i+(k===1?.22:k===2?-.22:0))*Math.PI*2/72,g=k?r*.925:r,tl=k===1?.62:k===2?-.62:0,l=1/Math.hypot(1,tl),c=Math.cos(a),n=Math.sin(a),e=(c-n*tl)*l,f=(n+c*tl)*l;row.push(B.v(x+(F.nx*c+F.tx*n)*g,y+(F.ny*c+F.ty*n)*g,h,F.nx*e+F.tx*f,F.ny*e+F.ty*f,0,a*r,h,1/2048,1/2048,(k?.66:1)*(.62+.38*Math.max(-.6,c))))}return row});for(let j=0;j<3;j++)for(let i=0;i<52;i++){B.tri(rows[j][i],rows[j][i+1],rows[j+1][i+1]);B.tri(rows[j][i],rows[j+1][i+1],rows[j+1][i])}
      capital(s,rt,CB,CT);
      set(MAT.PLAIN,GOLD);const q=P(s,AX);B.lathe(q[0],q[1],[[R*1.19,PL+.25],[R*1.215,PL+.285],[R*1.19,PL+.32]],24)}
    post(P(s-.76,AX+.72),P(s+.76,AX+.72));post(P(s-.76,W),P(s-.76,AX+.72));post(P(s+.76,W),P(s+.76,AX+.72))}
  // ---- entablature
  const a0=AX+R*.84,ENT=[[W,CT],[a0,CT],[a0,CT+.16],[a0+.03,CT+.17],[a0+.03,CT+.36],[a0+.07,CT+.38],[a0+.1,CT+.45],[a0,CT+.47],[a0,CT+1.06],[a0+.05,CT+1.08],[a0+.09,CT+1.16],[a0+.09,CT+1.3],[a0+.17,CT+1.33],[a0+.2,CT+1.38],[a0+.2,CT+1.56],[a0+.72,CT+1.58],[a0+.72,CT+1.76],[a0+.76,CT+1.78],[a0+.82,CT+1.9],[a0+.92,CT+2.0],[a0+.94,CT+2.06],[a0+.2,CT+2.12]];
  for(let i=0;i<4;i++){const u=L*i/4,v=L*(i+1)/4;at(F,(u+v)/2);st();bake(true,()=>mld(F,u,v,ENT,{m0:E,m1:E}))}
  for(let i=0;i<N;i++)fine(F,M(i),()=>{st(.97);teeth(F,X(i),X(i+1),CT+1.17,CT+1.29,a0+.06,a0+.17,.175,.58)});
  {const n=Math.round(L/.82),q=L/n;for(let i=0;i<n;i++){const s=(i+.5)*q;at(F,s);st(.94);box(F,s-.11,s+.11,CT+1.39,CT+1.57,a0+.18,a0+.64,'flrb');if(!low)box(F,s-.11,s+.11,CT+1.34,CT+1.4,a0+.18,a0+.34,'flrb')}}
  at(F,L/2);sign(B,F,L/2-11.1,L/2+11.1,CT+.53,CT+.99,a0+.012,ctx.txt('THE ROYAL INSTITVTION OF GREAT BRITAIN','serif'),[78,64,42]);
  // ---- the houses behind: brick flanks and back, slate roofs behind the cornice
  const C=RING,top=35.6;bake(true,()=>{for(let i=1;i<C.length;i++){const q=C[(i+1)%C.length],H=fr(C[i],q,20.8,36,{res:1.5});at(H,H.L/2);set(MAT.BRICK,BRK);const n=Math.round(H.L/3.3),o=[];if(H.L>9)for(let k=0;k<n;k++)for(const y of[22.6,26.4,30.2])o.push(op((k+.5)*H.L/n,1.15,y,y+2));wall(H,0,H.L,20.6,top,o);bake(false,()=>{for(const g of o){jamb(H,g,-.18,0);pane(H,g,-.16,0,WHITE)}});
      set(MAT.ASHLAR,[190,182,164]);box(H,0,H.L,top,top+.12,-.3,.05,'ftb')}});
  {const q=[P(.2,-.7),P(L-.2,-.7),C[2],C[3],C[4],C[5],C[6]],c=[P(6,-8),P(L-6,-8)];B.sel(...P(L/2,-6),'hero');set(MAT.LEAD,[120,124,126]);bake(true,()=>poly(q,top,1));
    set(MAT.SLATE,SLATE);bake(true,()=>{const r=[P(1,-1.6),P(L-1,-1.6),P(L-1,-14.5),P(1,-14.5)],u=[P(7,-8),P(L-7,-8)],y=top+.05,t=40.2,tri=(a,b,c,n)=>{const v=p=>B.v(p[0],p[1],p[2],n[0],n[1],n[2],p[0],p[2],1/2048,1/2048,1);B.tri(v(a),v(b),v(c))},h=(p,z)=>[...p,z],nx=T[1],ny=-T[0],k=.58,l=.81;
      const V=(p,z,n)=>B.v(p[0],p[1],z,n[0],n[1],n[2],(p[0]*T[0]+p[1]*T[1]),z*1.5,1/2048,1/2048,1);
      for(const[a,b,c2,d,n]of[[r[0],r[1],u[1],u[0],[nx*k,ny*k,l]],[r[2],r[3],u[0],u[1],[-nx*k,-ny*k,l]]]){const i=[V(a,y,n),V(b,y,n),V(c2,t,n),V(d,t,n)];B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])}
      for(const[a,b,c2,g]of[[r[3],r[0],u[0],-1],[r[1],r[2],u[1],1]])tri(h(a,y),h(b,y),h(c2,t),[T[0]*g*.6,T[1]*g*.6,.8])});
    for(const[s,d]of[[3,-12],[14,-13],[25,-12],[36,-13],[22,-3.5]]){const H=fr(P(s-1,d+.5),P(s+1,d+.5));at(H,1);set(MAT.BRICK,BRK);for(const g of[0,1]){const I=g?fr(P(s+1,d-.5),P(s-1,d-.5)):H;box(I,0,2,top,41.3,-.5,0,'flr')}poly([P(s-1,d+.5),P(s+1,d+.5),P(s+1,d-.5),P(s-1,d-.5)].reverse(),41.3,1);if(!low)for(const e of[-.5,0,.5]){const q=P(s+e,d);set(MAT.PLAIN,[176,110,78]);B.lathe(q[0],q[1],[[.14,41.3],[.11,42],[0,42]],6)}}}
  // flagstaffs over the entrance and the door in the middle
  if(!low)for(const i of[4,7]){const c=M(i),a=F.at(c,W+.1),b=F.at(c,W+2.9);at(F,c,'hi');set(MAT.PLAIN,[40,40,42]);const V=(p,h,t)=>B.v(p[0]+T[0]*Math.cos(t)*.04,p[1]+T[1]*Math.cos(t)*.04,h+Math.sin(t)*.04,T[0]*Math.cos(t),T[1]*Math.cos(t),Math.sin(t),0,0,1/2048,1/2048,1);for(let k=0;k<4;k++){const t=k*Math.PI/2,u=t+Math.PI/2,q=[V(a,25.7,t),V(a,25.7,u),V(b,30,u),V(b,30,t)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}
    set(MAT.PLAIN,[214,182,40]);const q0=F.at(c,W+2.8),q1=F.at(c,W+1.6),D=[[q0,29.85],[q1,28.0],[q1,26.6],[q0,27.3]];for(const g of[1,-1]){const I=D.map(([p,h])=>B.v(p[0],p[1],h,T[0]*g,T[1]*g,0,0,0,1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}
  post(A,Z);B.bake=false;B.R=null
}
