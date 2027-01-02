// Victory House (Leicester Square and Leicester Place): terracotta front in a free French Renaissance manner, turrets with square copper domes, bowed stone balcony.
// Frames: S = square front, s runs west to east; W = Leicester Place front, s runs north to south. Both lie in the plane of the main wall.
import{console as bracket}from'./lm_npg_kit.js?v=8b7ed1b1';
import{ionic}from'./orders.js?v=8b7ed1b1';
import*as K from'./lm_lsqn_kit.js?v=8b7ed1b1';
const{MAT,S,PI,cos,sin,mt,bake,at,near,win,wall,bare,poly,xy,rod,walls,flat,rim,disc,face,sheet,sweep,arc,line,frond,boss,badge,strap,scroll,bx,mo,rect,oc,oval,ring,P3,text,casement,balus,wreath,ovalGlass,carve,spandrel,rings,inset,plain}=K;
const TC=[208,150,110],TL=[216,162,124],PN=[192,160,134],PINK=[150,116,104],GREY=[58,62,64],LEAD=[120,126,124],SLATE=[74,78,84],COP=[124,124,112],W=[238,238,234],RED=[196,28,40];
const Cn=[-504.91,134.09],T=[.857,.516],N=[.516,-.857],at2=(s,d)=>[Cn[0]+T[0]*s+N[0]*d,Cn[1]+T[1]*s+N[1]*d];
const O=-.35,DW=-.45,LS=19.47,C=9.73,ST=(s,d=0)=>at2(s+O,d+DW);          // square front in its own numbers
const Wa=[-516.96,154.36],Wc=(()=>{const p=[-504.55,133.56],q=ST(0);return p})();
// levels
const MZ=24.2,BL=26.05,S1=27.0,SP=28.3,A1=29.68,CO1=30.95,S2=31.25,F2=33.5,S3=34.6,E3=36.6,S4=38.0,CO=40.75,CT=41.1,PT=41.72;
let FS,FW,LW;
const line2=(a,b,c,d)=>{const k=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]),t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/k;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};
// string courses and cornices that run round everything
const P1=[[0,CO1-.15],[.05,CO1-.13],[.05,CO1],[.1,CO1+.05],[.2,CO1+.1],[.24,CO1+.18],[.24,CO1+.27],[0,CO1+.3]],PF0=[[0,F2-.05],[.06,F2-.02],[.08,F2+.05],[0,F2+.08]],PF1=[[0,34.36],[.05,34.38],[.12,34.46],[.12,34.55],[0,34.6]],P3c=[[0,E3],[.05,E3+.03],[.05,E3+.18],[.02,E3+.2],[.02,37.02],[.07,37.06],[.17,37.12],[.24,37.2],[.24,37.3],[0,37.36]],PS4=[[0,37.85],[.06,37.87],[.08,37.97],[0,38.0]],PX=[[0,39.98],[.05,40.0],[.07,40.08],[0,40.12]],PC=[[0,40.55],[.05,40.57],[.05,40.66],[.16,40.72],[.36,40.78],[.4,40.86],[.4,40.97],[.48,41.02],[.5,41.1],[-.35,41.12]],PSP=[[0,SP-.06],[.05,SP-.04],[.07,SP+.03],[0,SP+.07]],PB=[[0,BL],[.06,BL+.02],[.16,BL+.1],[.18,BL+.2],[.14,BL+.26],[.06,BL+.3],[.06,26.78],[.1,26.84],[.1,26.94],[0,26.98]];
const strings=(f,a,b,d,o)=>{mt(MAT.ASHLAR,TL);for(const p of[P1,PF0,PF1,P3c,PS4,PX])mo(f,a,b,d,p,o)};
// one tier of windows in a moulded surround
const surround=(f,a,b,y0,y1,d,t=.2)=>sweep(S.B,f,[[a,y0],[a,y1],[b,y1],[b,y0]],S.low?[[t,d],[t,d+.07],[0,d+.03]]:[[t,d],[t,d+.05],[t*.72,d+.09],[t*.5,d+.06],[.03,d+.05],[0,d]],{});
const ped=(f,c,w,seg,y,d)=>{const B=S.B;mt(MAT.ASHLAR,TL);const h=seg?.5:.58,x=.3;const Q=seg?arc(c,y-(w*w-h*h)/(2*h),(w*w+h*h)/(2*h),S.low?6:12,PI-Math.atan2((w*w-h*h)/(2*h),w),Math.atan2((w*w-h*h)/(2*h),w)):[[c-w,y],[c,y+h],[c+w,y]];
  flat(f,[[c-w,y-.01],...Q.slice(seg?1:1,-1),[c+w,y-.01]],[],d+.06);sweep(B,f,Q,S.low?[[.12,d-.02],[.1,d+x],[-.03,d+x*.66],[-.03,d+.06]]:[[.12,d-.02],[.12,d+x],[.07,d+x],[.02,d+x*.72],[-.03,d+x*.66],[-.03,d+.06]],{smooth:seg?1:0})};
const miniCol=(f,s,y0,y1,d,r=.075)=>{const q=xy(f,s,d+r*.9);if(S.low){bx(f,s-r,s+r,y0,y1,d,d+r*1.8,'flr');return}S.B.lathe(q[0],q[1],[[r*1.5,y0],[r*1.5,y0+.06],[r*1.1,y0+.1],[r,y0+.16],[r*.86,y1-.2],[r*1.15,y1-.18],[r,y1-.14],[r*1.7,y1-.05],[r*1.7,y1]],7,{F:f,s,ur:r})};
const pil=(f,c,w,y0,y1,d,x,cap)=>{mt(MAT.ASHLAR,TL);bx(f,c-w/2,c+w/2,y0,y1,d,d+x,'flr');if(cap){bx(f,c-w/2-.04,c+w/2+.04,y1-.5,y1-.44,d,d+x+.05,'flrtb');if(!S.low)near(()=>{mt(MAT.ASHLAR,TC,.92);for(const e of[-1,0,1])frond(f,c+e*w*.3,y1-.42,PI/2-e*.25,.36,.13,d+x,.11,2);});bx(f,c-w/2-.07,c+w/2+.07,y1-.06,y1+.02,d,d+x+.1,'flrb')}};
// holes of one front, collected bay by bay
function front(f,bays,d,a,b,o){const B=S.B,low=S.low,H=[];
  for(const q of bays){const c=q.c;if(q.k==='a'){H.push(oc(c,27.2,SP,1.38,14));for(const[y0,y1]of[[S2+.05,33.2],[S3,36.4],[38.05,39.7]])H.push(rect(c-.725,c+.725,y0,y1))}
    if(q.k==='m'){H.push(rect(c-.7,c+.7,27.15,28.05),rect(c-1.42,c-1.08,27.15,28.05),rect(c+1.08,c+1.42,27.15,28.05),oval(c,29.4,.36,.38));for(const[y0,y1]of[[S2+.05,33.2],[S3,36.4],[38.05,39.7]])H.push(rect(c-.725,c+.725,y0,y1),rect(c-1.43,c-1.08,y0,y1),rect(c+1.08,c+1.43,y0,y1))}
    if(q.k==='s')H.push(rect(c-.4,c+.4,27.1,28.05),oval(c,29.45,.34,.38),rect(c-.38,c+.38,38.05,39.25))}
  const RV=-.24;
  bake(true,()=>{mt(MAT.ASHLAR,PN);flat(f,[[a,BL],[b,BL],[b,CO],[a,CO]],H,d);mt(MAT.ASHLAR,TC);for(const h of H)rim(f,h,d,d+RV,.72);
    // the warmer terracotta of the dressings over the greyer field
    mo(f,a,b,d,PB,o);mo(f,a,b,d,PSP,o);strings(f,a,b,d,o);mt(MAT.ASHLAR,TL);mo(f,a,b,d,PC,o);mt(MAT.ASHLAR,TC);
    // bands of plain terracotta: below the first cornice and below the main one
    for(const q of bays){const c=q.c,w=.725;if(q.k!=='s'){for(const[y0,y1]of[[S2+.05,33.2],[S3,36.4],[38.05,39.7]]){const L=q.k==='m'?[[c-1.43,c-1.08],[c-w,c+w],[c+1.08,c+1.43]]:[[c-w,c+w]];for(const[u,v]of L)surround(f,u,v,y0-.1,y1,d,q.k==='m'?.15:.22);mt(MAT.ASHLAR,TL);if(y1!==36.4){const e=q.k==='m'?1.62:1.05;mo(f,c-e,c+e,d,[[0,y1+.18],[.06,y1+.2],[.1,y1+.27],[.1,y1+.32],[0,y1+.35]])}}
        for(const e of[-1,1]){miniCol(f,c+e*(w+.13),S3-.05,E3-.02,d+.04);if(q.k==='m')miniCol(f,c+e*(1.43+.1),S3-.05,E3-.02,d+.04)}
        bx(f,c-w-.3,c+w+.3,E3-.03,37.05,d,d+.13,'flrb');mo(f,c-w-.34,c+w+.34,d+.1,[[0,37.05],[.1,37.1],[.18,37.2],[.18,37.36],[-.1,37.38]]);ped(f,c,w+.42,q.p,37.38,d)}
      if(q.k==='a'){mt(MAT.ASHLAR,TL);sweep(B,f,[[c-1.38,27.1],[c-1.38,SP],...arc(c,SP,1.38,low?6:14).slice(1,-1),[c+1.38,SP],[c+1.38,27.1]],low?[[.24,d],[.24,d+.09],[0,d+.03]]:[[.25,d],[.25,d+.08],[.19,d+.1],[.17,d+.05],[.06,d+.04],[.04,d+.07],[0,d+.05],[0,d]],{smooth:0})}
      if(q.k==='m'){mt(MAT.ASHLAR,TL);for(const[u,v]of[[c-.7,c+.7],[c-1.42,c-1.08],[c+1.08,c+1.42]])surround(f,u,v,27.1,28.05,d,.13)}
      if(q.k==='s'){surround(f,c-.4,c+.4,27.1,28.05,d,.13);surround(f,c-.38,c+.38,38.0,39.25,d,.15);mt(MAT.ASHLAR,TL);mo(f,c-.6,c+.6,d,[[0,39.42],[.08,39.45],[.16,39.52],[.16,39.58],[0,39.64]])}}});
  for(const q of bays){const c=q.c;if(q.k!=='a')wreath(f,c,q.k==='m'?29.4:29.45,q.k==='m'?.36:.34,.38,d,TC);
    if(q.k==='a')for(const e of[-1,1])spandrel(f,c,SP,1.42,1.7,A1+.35,e,d,TC);
    if(q.k!=='s'){carve(f,c-.8,c+.8,33.62,34.32,d+.02,TC);for(const e of[-1,1])carve(f,c+e*1.22-.24,c+e*1.22+.24,33.62,34.32,d+.02,TC)}else carve(f,c-.95,c+.95,33.62,34.32,d+.02,TC);
    if(q.k==='m'){near(()=>{if(low)return;mt(MAT.ASHLAR,TC,.93);for(const e of[-1,1]){line(B,f,scroll(c+e*.62,30.45,.24,-1.2,2.8,e,.5,5),.045,d,.12);line(B,f,scroll(c+e*1.18,30.38,.18,1.2,-2.6,e,.5,5),.04,d,.1);frond(f,c+e*.2,30.35,PI/2-e*.9,.5,.15,d,.13,3,-e*.5);frond(f,c+e*1.25,29.1,PI/2,.55,.13,d,.12,3);frond(f,c+e*1.25,29.75,-PI/2,.5,.12,d,.12,3);boss(f,c+e*1.25,29.42,.09,.12,d,.13,7)}boss(f,c,30.5,.16,.2,d+.03,.16,9)})}
    if(q.k==='s'&&!low)near(()=>{mt(MAT.ASHLAR,TC,.93);for(const e of[-1,1])line(B,f,scroll(c+e*.26,39.76,.15,-1.4,2.6,e,.5,4),.035,d,.1);frond(f,c,39.64,PI/2,.3,.14,d+.04,.12,2)})}
  // glass
  bake(false,()=>{const D=d+RV;for(const q of bays){const c=q.c;if(q.k!=='s')for(const[y0,y1,t]of[[S2+.05,33.2,32.65],[S3,36.4,35.8],[38.05,39.7,39.15]]){casement(f,c-.725,c+.725,y0,y1,D,{tr:t,mu:[0],k:.1});if(q.k==='m')for(const e of[-1,1])casement(f,c+e*1.255-.175,c+e*1.255+.175,y0,y1,D,{tr:t,mu:[],up:0,k:.06})}
      if(q.k==='a'){casement(f,c-1.38,c+1.38,27.2,A1,D,{arch:1.38,tr:28.22,mu:[-.5,.5],k:.12});mt(MAT.PLAIN,W);sweep(B,f,arc(c,28.28,.5,low?5:9),[[.05,D],[.05,D+.07],[-.05,D+.07],[-.05,D]],{});for(const t of[.75,PI/2,PI-.75]){const u=[c+cos(t)*.5,28.28+sin(t)*.5],v=[c+cos(t)*1.34,28.28+sin(t)*1.34],n=[-sin(t)*.045,cos(t)*.045];B.q(f,[u[0]-n[0],u[1]-n[1],D+.05],[u[0]+n[0],u[1]+n[1],D+.05],[v[0]+n[0],v[1]+n[1],D+.05],[v[0]-n[0],v[1]-n[1],D+.05],[0,0,1])}sweep(B,f,arc(c,SP,1.38,low?6:12),[[0,D],[0,D+.07],[-.09,D+.07],[-.09,D]],{})}
      if(q.k==='m'){casement(f,c-.7,c+.7,27.15,28.05,D,{mu:[-.0],k:.1});for(const e of[-1,1])casement(f,c+e*1.25-.17,c+e*1.25+.17,27.15,28.05,D,{mu:[],k:.05});ovalGlass(f,c,29.4,.36,.38,D)}
      if(q.k==='s'){casement(f,c-.4,c+.4,27.1,28.05,D,{mu:[],k:.09});ovalGlass(f,c,29.45,.34,.38,D);casement(f,c-.38,c+.38,38.05,39.25,D,{tr:38.65,mu:[],up:0,k:.08})}}})}
// pilasters with pedestal blocks breaking every course
const pilasters=(f,X,d,w=.72)=>bake(true,()=>{for(const c of X){const o={m0:1,m1:1},a=c-w/2,b=c+w/2;pil(f,c,w,BL+.3,CO1-.15,d,.13,1);pil(f,c,w,S2,40.6,d,.11);mt(MAT.ASHLAR,TL);for(const p of[P1,PF0,PF1,P3c,PS4,PX,PC,PB])mo(f,a,b,d+.12,p.map(q=>[Math.max(-.12,q[0]),q[1]]),o)}});
const pilCarve=(f,X,d)=>{for(const c of X)carve(f,c-.32,c+.32,33.64,34.3,d+.13,TC)};
// canted corner bay. P = its plan from left to right
function cornerBay(P,wn,bk){const B=S.B,low=S.low,f=wall(P,BL-.9,37.6,1),s=f.S,o={m0:0,m1:0},H=[],c=i=>(s[i]+s[i+1])/2;at(P[2]);
  const WD=wn.map(([i,w])=>({i,c:c(i),w}));for(const q of WD){H.push([q,[rect(q.c-q.w/2,q.c+q.w/2,27.1,28.05),oval(q.c,29.45,Math.min(.32,q.w*.48),.37),rect(q.c-q.w/2,q.c+q.w/2,S2+.05,33.2),rect(q.c-q.w/2,q.c+q.w/2,S3,36.4)]])}
  bake(true,()=>{for(let i=0;i<P.length-1;i++){const h=H.find(x=>x[0].i===i);mt(MAT.ASHLAR,TC);flat(f,[[s[i]+2e-5,BL],[s[i+1]-2e-5,BL],[s[i+1]-2e-5,37.3],[s[i]+2e-5,37.3]],h?h[1]:[],0);if(h){for(const g of h[1])rim(f,g,0,-.2,.72);const q=h[0];for(const[y0,y1]of[[27.1,28.05],[S2+.05,33.2],[S3,36.4]])surround(f,q.c-q.w/2,q.c+q.w/2,y0,y1,0,Math.min(.14,(s[i+1]-s[i]-q.w)/2-.02))}}
    mt(MAT.ASHLAR,TL);for(const p of[PB,PSP,P1,PF0,PF1])B.mould(f,0,f.L,K.slim(p),o);B.mould(f,0,f.L,[[0,36.75],[.05,36.78],[.05,36.95],[.14,37.02],[.3,37.1],[.34,37.2],[.34,37.34],[.3,37.42]],o);
    // pendant corbel: the bay's plan drawn in to a small boss on the wall below
    const M=[0,1].map(k=>P.length>5?(P[2][k]+P[3][k])/2:(P[2][k]+P[3][k])/2),I=[(P[0][0]+P[P.length-1][0])/2,(P[0][1]+P[P.length-1][1])/2],O2=[M[0]*.45+I[0]*.55,M[1]*.45+I[1]*.55],RG=[[1.03,BL+.02],[1.03,BL-.12],[.95,BL-.18],[.95,BL-.3],[.86,BL-.42],[.82,BL-.5],[.8,BL-.6],[.7,BL-.78],[.52,BL-.94],[.36,BL-1.02],[.33,BL-1.12],[.16,BL-1.24],[.02,BL-1.27]],q=(p,k)=>[O2[0]+(p[0]-O2[0])*k,O2[1]+(p[1]-O2[1])*k];
    mt(MAT.ASHLAR,PINK);for(let i=0;i<P.length-1;i++)for(let j=0;j<RG.length-1;j++){const[a,y]=RG[j],[b,z]=RG[j+1],n=K.outN(P[i],P[i+1]),dy=y-z,dr=(a-b)*.9,l=Math.hypot(dy,dr)||1;K.lsheet([[...q(P[i],a),y],[...q(P[i+1],a),y],[...q(P[i+1],b),z],[...q(P[i],b),z]],[n[0]*dy/l,n[1]*dy/l,-dr/l],f,c(i),.6+.4*b)}});
  bake(false,()=>{for(const q of WD){const D=-.2;casement(f,q.c-q.w/2,q.c+q.w/2,27.1,28.05,D,{mu:[],k:.08});ovalGlass(f,q.c,29.45,Math.min(.32,q.w*.48),.37,D);casement(f,q.c-q.w/2,q.c+q.w/2,S2+.05,33.2,D,{tr:32.65,mu:[],up:0,k:.08});casement(f,q.c-q.w/2,q.c+q.w/2,S3,36.4,D,{tr:35.8,mu:[],up:0,k:.08})}});
  for(const q of WD){wreath(f,q.c,29.45,Math.min(.32,q.w*.48),.37,0,TC,{k:.82,n:8});const i=q.i;carve(f,s[i]+.06,s[i+1]-.06,33.62,34.32,.02,TC)}
  return f}
// weathered top of the bay: sloping block, chamfered wall above it with an oval light and a small pediment
function bayHead(P,Q,mid){const B=S.B,low=S.low,n=P.length,lf=wall(mid,37.4,38.7,1);bake(true,()=>{const fP=bare(P),R=(e)=>P.map((p,i)=>{const q=fP.at(fP.S[i],i===0||i===n-1?0:e);return[q[0],q[1]]}),L=[[R(.3),37.42],[R(-.1),37.5],[R(-.1),38.0],[R(-.02),38.06],[R(-.02),38.14],[R(-.16),38.2],[Q,38.62]];
    for(let j=0;j<L.length-1;j++)for(let i=0;i<n-1;i++){const o=K.outN(P[i],P[i+1]),[a,y]=L[j],[b,z]=L[j+1],fl=Math.abs(z-y)<.11?(j===2?-.4:.95):(j===5?.5:0);mt(MAT.ASHLAR,j===1?TC:TL);K.lsheet([[...a[i],y],[...a[i+1],y],[...b[i+1],z],[...b[i],z]],[...o,fl],lf,lf.L/2)}});
  const f=wall(mid,37.5,42.5,1),c=f.L/2,H=oval(c,39.3,.42,.3);bake(true,()=>{mt(MAT.ASHLAR,TC);flat(f,rect(0,f.L,37.5,CO),[H],0);rim(f,H,0,-.18,.7);mt(MAT.ASHLAR,TL);S.B.mould(f,0,f.L,PC,{m0:.414,m1:.414});S.B.mould(f,0,f.L,PX,{m0:.414,m1:.414});ped(f,c,f.L/2+.2,0,CT+.02,-.05)});wreath(f,c,39.3,.42,.3,0,TC,{k:.8,n:8});bake(false,()=>ovalGlass(f,c,39.3,.42,.3,-.18));return f}
// bowed balcony of the square front
function balcony(){const B=S.B,low=S.low,f=FS,y=26.05,b0=C-5.95,b1=C+5.95,pr=[C-5.6,C-1.88,C+1.88,C+5.6],P=[ST(b0),ST(b0,1.3)],pd=[];const nA=low?4:8;
  pr.forEach((p,i)=>{if(i)P.push(ST(p-.28,1.3));const s0=P.length-1;if(i<3){P.push(ST(p+.28,1.3));for(let k=1;k<nA;k++){const t=k/nA,u=p+.28+(pr[i+1]-p-.56)*t;P.push(ST(u,1.3+.62*sin(PI*t)))}}});P.push(ST(b1,1.3),ST(b1));
  const g=wall(P,y-.3,28,1),sAt=[];{let i=1;for(let k=0;k<4;k++){if(k===0){sAt.push([g.S[1],g.S[2]]);i=2+nA-1}else if(k<3){sAt.push([g.S[i+0],g.S[i+1]]);i+=nA+0}else sAt.push([g.S[i],g.S[i+1]])}}
  at(xy(f,C,1));bake(true,()=>{mt(MAT.ASHLAR,TC);B.mould(g,0,g.L,[[-.28,y-.16],[-.2,y-.1],[-.12,y],[.02,y+.05],[.06,y+.14],[.06,y+.24],[0,y+.3],[-.3,y+.3]],{m0:0,m1:0});mt(MAT.ASHLAR,[98,68,56]);poly(P.slice().reverse(),y-.1,-1);mt(MAT.YORK,[150,140,126]);poly(P.slice(),y+.29,1)});
  balus(g,0,g.L,y+.3,27.22,-.14,[[.02,g.S[1]-.02],...sAt.map(([u,v])=>[u+.02,v-.02]),[g.S[g.S.length-2]+.02,g.L-.02]],TL,{step:.24,w:.24});
  // urns on the piers
  for(const p of pr){const q=xy(f,p,1.16);mt(MAT.ASHLAR,TC,.85);B.lathe(q[0],q[1],[[.17,27.24],[.17,27.32],[.08,27.36],[.1,27.42],[.26,27.58],[.29,27.68],[.26,27.72],[.1,27.7]],low?6:10)}
  // brackets in the pinkish stone of the mezzanine
  bake(true,()=>{for(const p of pr){mt(MAT.ASHLAR,PINK);bracket(B,f,p,.62,24.75,y-.1,.05,1.2)}});
}
// ground storey: dark timber shop fronts between fluted pilasters, and the mezzanine lights above them
function foot(f,a,b,X,bays,o){const B=S.B,low=S.low,d=.1,g=19.2;
  bake(true,()=>{mt(MAT.PLAIN,GREY);const H=bays.map(q=>rect(q.a,q.b,q.door?20.05:q.sill||21.15,q.top||23.5));flat(f,[[a,g],[b,g],[b,24.0],[a,24.0]],H,d);for(const h of H)rim(f,h,d,d-.25,.6);mo(f,a,b,d,[[0,23.94],[.1,23.97],[.16,24.05],[.16,24.14],[0,24.2]],o);
    const M=bays.flatMap(q=>q.mz||[]),R=(o.rw||[]).map(c=>oval(c,25.1,.42,.42));mt(MAT.ASHLAR,PINK);flat(f,[[a,24.15],[b,24.15],[b,BL+.02],[a,BL+.02]],[...M.map(m=>rect(m[0],m[1],24.72,25.72)),...R],.02);for(const m of M)rim(f,rect(m[0],m[1],24.72,25.72),.02,-.22,.6);for(const h of R)rim(f,h,.02,-.2,.6);mo(f,a,b,.02,[[0,24.42],[.08,24.44],[.1,24.54],[0,24.6]],o);mo(f,a,b,.02,[[0,25.84],[.05,25.86],[.1,25.96],[.14,BL+.02]],o)});
  bake(false,()=>{for(const q of bays){const A=q.a,Z=q.b,c=(A+Z)/2,y0=q.door?20.05:q.sill||21.15,y1=q.top||23.5,D=d-.22;
      if(q.blank){mt(MAT.PLAIN,[22,22,24]);B.panel(f,A,Z,y0,y1,D)}else{win(f,A,Z,y0,y1,D,q.door?6:2,K.seed(),[44,46,48],0);B.emis=18;mt(MAT.PLAIN,[255,206,140]);if(!low)for(const e of[-.3,.3])B.panel(f,c+(Z-A)*e-.1,c+(Z-A)*e+.1,y1-.5,y1-.38,D+.02);B.emis=0;mt(MAT.PLAIN,GREY,.9);const n=Math.max(1,Math.round((Z-A)/1.1));for(let i=1;i<n;i++)bx(f,A+(Z-A)*i/n-.04,A+(Z-A)*i/n+.04,y0,y1,D,D+.1,'flr');if(!q.door)bx(f,A,Z,y1-.62,y1-.54,D,D+.1,'ftb');else{mt(MAT.YORK,[170,164,152]);for(const k of[0,1])bx(f,A-.1,Z+.1,19.2,20.05-k*.17,d,d+.3+k*.32,'flrt')}S.ctx.glow.push([...xy(f,c,.8),22.4,.35])}
      if(!q.door){mt(MAT.PLAIN,GREY,1.12);sweep(B,f,ring2(A+.06,Z-.06,y0-.95,y0-.22),[[0,d],[-.04,d+.04],[-.09,d]],{})}
      for(const m of q.mz||[]){win(f,m[0],m[1],24.72,25.72,-.2,4,K.seed(),[70,64,60],.1);mt(MAT.PLAIN,[70,64,60]);if(m[1]-m[0]>.9)bx(f,(m[0]+m[1])/2-.04,(m[0]+m[1])/2+.04,24.72,25.72,-.2,-.14,'flr')}}
    for(const c of o.rw||[]){mt(MAT.PLAIN,[52,62,62]);disc(f,c,25.1,.42,-.18,low?8:16);mt(MAT.ASHLAR,PINK,.9);sweep(B,f,ring(c,25.1,.42,.42),[[.13,.02],[.11,.1],[.02,.1],[0,.02]],{smooth:1})}
    // pilasters with reeding
    for(const c of X){mt(MAT.PLAIN,GREY,1.05);bx(f,c-.34,c+.34,g,20.75,d,d+.16,'flrt');bx(f,c-.29,c+.29,20.75,23.94,d,d+.11,'flr');bx(f,c-.34,c+.34,23.6,23.72,d,d+.16,'flrtb');if(!low)near(()=>{for(let k=-2;k<=2;k++)bx(f,c+k*.105-.028,c+k*.105+.028,21.0,23.4,d+.11,d+.15,'flrtb')})}});
  walls([xy(f,a,.3),xy(f,b,.3)])}
const ring2=(a,b,y0,y1)=>[[a,y0],[a,y1],[b,y1],[b,y0],[a,y0]];
// fascia board with lettering
const fascia=(f,a,b,y0,y1,d,c,t,font,ink,H)=>{mt(MAT.PLAIN,c);bx(f,a,b,y0,y1,d,d+.14,'flrtb');if(t)text(f,(a+b)/2,(y0+y1)/2-H/2,H,d+.155,t,font,ink)};
const awning=(f,a,b,y,d,x,drop,c)=>{const B=S.B;mt(MAT.PLAIN,c);B.q(f,[a,y-drop,d+x],[b,y-drop,d+x],[b,y,d],[a,y,d],[0,x,drop].map((v,i)=>i?v/Math.hypot(x,drop):0));B.q(f,[a,y-drop,d+x],[b,y-drop,d+x],[b,y,d],[a,y,d],[0,-x/2,-drop/2],'f',[.5,.5,.5,.5]);B.q(f,[a,y-drop-.16,d+x],[b,y-drop-.16,d+x],[b,y-drop,d+x],[a,y-drop,d+x],[0,0,1]);for(const s of[a,b])B.q(f,[s,y-drop,d+x],[s,y-drop,d+x],[s,y,d],[s,y-drop,d],[s===a?-1:1,0,0],'s')};
// square tower over each end of the square front. f = frame of a face, u0,u1 = its edges there
function turret(sg){const B=S.B,low=S.low,M=s=>sg>0?s:LS-s;   // mirrored for the east end
  const cor=(s,d)=>{const p=ST(M(s),d);return p},Lo=[[0,-4.4],[0,0],[4.53,0],[4.53,-4.4]].map(q=>cor(...q)),Hi=[[.35,-3.9],[.35,-.06],[4.0,-.06],[4.0,-3.9]].map(q=>cor(...q));if(sg<0){Lo.reverse();Hi.reverse()}
  const stage=(R,y0,y1,pr,win1)=>{for(let i=0;i<4;i++){const f=wall([R[i],R[(i+1)%4]],y0,y1,1);at(R[i]);bake(true,()=>{win1(f,i);mt(MAT.ASHLAR,TL);S.B.mould(f,0,f.L,pr,{m0:1,m1:1})})}};
  const show=i=>sg>0?i<2:i>0&&i<3;                            // faces that carry windows
  stage(Lo,CT-.1,43.85,[[0,43.4],[.05,43.43],[.05,43.52],[.14,43.6],[.28,43.68],[.3,43.78],[.3,43.86],[-.4,43.92]],(f,i)=>{const c=f.L/2+(show(i)?(i===1&&sg>0||i===2&&sg<0?(sg>0?-.34:.34):.35*(sg>0?1:-1)):0),h=rect(c-.48,c+.48,CT+.05,42.7),R=[[0,CT-.1],[f.L,CT-.1],[f.L,43.45],[0,43.45]];mt(MAT.ASHLAR,PN);flat(f,R,show(i)?[h]:[],0);if(show(i)){mt(MAT.ASHLAR,TC);rim(f,h,0,-.2,.7);surround(f,c-.48,c+.48,CT+.05,42.7,0,.14);for(const e of[-1,1])bx(f,c+e*.9-.16,c+e*.9+.16,CT,43.4,0,.1,'flr');bx(f,0,f.L,CT,CT+.2,0,.08,'ft');bake(false,()=>casement(f,c-.48,c+.48,CT+.1,42.7,-.2,{tr:42.2,mu:[0],k:.08}))}});
  stage(Hi,43.85,46.0,[[0,45.5],[.05,45.53],[.05,45.6],[.16,45.7],[.26,45.76],[.28,45.9],[.28,45.98],[-.3,46.02]],(f,i)=>{const c=f.L/2,h=oval(c,44.62,.36,.36),s=show(i);mt(MAT.ASHLAR,TC);flat(f,[[0,43.8],[f.L,43.8],[f.L,45.55],[0,45.55]],[],0);if(!s)return;
    // little temple front round the oval light
    mt(MAT.ASHLAR,TL);flat(f,rect(c-.95,c+.95,43.85,45.95),[h],.22);rim(f,h,.22,.02,.7);for(const[e,x]of[[-1,c-.95],[1,c+.95]])B.q(f,[x,43.85,0],[x,43.85,.22],[x,45.95,.22],[x,45.95,0],[e,0,0],'s');for(const e of[-1,1]){bx(f,c+e*.8-.14,c+e*.8+.14,43.88,45.7,.22,.33,'flr');bx(f,c+e*.8-.18,c+e*.8+.18,45.55,45.72,.22,.4,'flrtb')}mo(f,c-.98,c+.98,.22,[[0,45.72],[.12,45.76],[.22,45.84],[.24,45.95],[-.2,45.98]],{m0:1,m1:1});ped(f,c,1.16,0,45.97,.16);B.q(f,[c-1.1,45.97,.2],[c+1.1,45.97,.2],[c,46.55,-.9],[c,46.55,-.9],[0,1,0],'t');
    for(const e of[-1,1]){const Q=[[c+e*.96,43.9],[c+e*1.82,43.9],[c+e*1.8,44.1],[c+e*1.5,44.22],[c+e*1.28,44.5],[c+e*1.16,44.9],[c+e*1.08,45.2],[c+e*.96,45.25]];flat(f,e>0?Q:Q.slice().reverse(),[],.16);for(let k=1;k<7;k++){const a=Q[k],b=Q[k+1],nx=(b[1]-a[1])*e,ny=-(b[0]-a[0])*e,l=Math.hypot(nx,ny)||1;B.q(f,[a[0],a[1],0],[b[0],b[1],0],[b[0],b[1],.16],[a[0],a[1],.16],[nx/l,ny/l,0],'t')}}
    bake(false,()=>{ovalGlass(f,c,44.62,.36,.36,.02);wreath(f,c,44.62,.36,.36,.22,TC,{k:.85,n:8})})});
  // bulbous square dome in green copper with a flat lead cap
  const cx=Hi.reduce((a,p)=>a+p[0]/4,0),cy=Hi.reduce((a,p)=>a+p[1]/4,0),rg=(k)=>Hi.map(p=>[cx+(p[0]-cx)*k,cy+(p[1]-cy)*k]),DM=low?[[1.02,46.0],[1.05,46.5],[.93,47.2],[.55,47.9],[.3,48.12]]:[[1.02,46.0],[1.05,46.3],[1.05,46.6],[.99,47.0],[.88,47.38],[.71,47.72],[.5,47.96],[.3,48.12]];
  bake(true,()=>{mt(MAT.LEAD,COP);for(let j=0;j<DM.length-1;j++){const A=rg(DM[j][0]),Z=rg(DM[j+1][0]);for(let i=0;i<4;i++){const k=(i+1)%4;sheet([[...A[i],DM[j][1]],[...A[k],DM[j][1]],[...Z[k],DM[j+1][1]],[...Z[i],DM[j+1][1]]],1,[...K.outN(A[i],A[k]),.6])}}const A=rg(.3),Z=rg(.33);mt(MAT.LEAD,COP,.7);for(let i=0;i<4;i++){const k=(i+1)%4;sheet([[...Z[i],48.05],[...Z[k],48.05],[...Z[k],48.42],[...Z[i],48.42]],1,[...K.outN(Z[i],Z[k]),0])}poly(Z,48.42,1)});
  if(!low)bake(false,()=>{mt(MAT.LEAD,COP,.85);for(let i=0;i<4;i++)for(let j=0;j<DM.length-1;j++)rod([...rg(DM[j][0])[i],DM[j][1]],[...rg(DM[j+1][0])[i],DM[j+1][1]],.06)})}
// centre gable of the square front
function gable(){const B=S.B,low=S.low,f=FS,c=C,a=c-2.28,b=c+2.28,H=[rect(c-.5,c+.5,CT+.05,42.75),rect(c-1.65,c-1.18,41.85,42.75),rect(c+1.18,c+1.65,41.85,42.75)];at(xy(f,c));
  bake(true,()=>{mt(MAT.ASHLAR,PN);flat(f,rect(a,b,CT,43.5),H,0);mt(MAT.ASHLAR,TC);for(const h of H)rim(f,h,0,-.2,.7);for(const[s,e]of[[a,-1],[b,1]])B.q(f,[s,CT,0],[s,CT,-2.6],[s,43.5,-2.6],[s,43.5,0],[e,0,0],'s');surround(f,c-.5,c+.5,CT+.1,42.75,0,.16);for(const e of[-1,1]){surround(f,c+e*1.415-.235,c+e*1.415+.235,41.8,42.75,0,.13);bx(f,c+e*.9-.14,c+e*.9+.14,CT,43.4,0,.1,'flr');bx(f,c+e*2.08-.2,c+e*2.08+.2,CT,43.4,0,.1,'flr');ped(f,c+e*1.415,.4,1,42.92,-.04)}mt(MAT.ASHLAR,TL);B.mould(f,a,b,[[0,43.4],[.06,43.43],[.06,43.52],[.16,43.6],[.28,43.68],[.3,43.78],[.3,43.86],[-.5,43.92]],{m0:1,m1:1});
    // upper stage with hollow shoulders under a round hood
    const Q=[[c-2.2,43.88],[c-2.1,44.15],[c-1.75,44.25],[c-1.45,44.45],[c-1.25,44.7],[c-1.18,45.0]],Z=Q.map(p=>[2*c-p[0],p[1]]).reverse();mt(MAT.ASHLAR,TC);flat(f,[[c+2.2,43.88],[c-2.2,43.88],...Q.slice(1),...Z.slice(0,-1)].reverse(),[],-.02);for(const L of[Q,Z])for(let i=0;i<L.length-1;i++){const p=L[i],q=L[i+1],nx=-(q[1]-p[1]),ny=q[0]-p[0],l=Math.hypot(nx,ny);B.q(f,[p[0],p[1],-.02],[q[0],q[1],-.02],[q[0],q[1],-.7],[p[0],p[1],-.7],[nx/l,ny/l,0],'t')}
    mt(MAT.ASHLAR,TL);bx(f,c-1.2,c+1.2,44.3,45.0,-.6,.08,'flr');mo(f,c-1.2,c+1.2,.08,[[0,44.86],[.12,44.92],[.24,45.0],[.26,45.1],[-.2,45.12]],{m0:1,m1:1});ped(f,c,1.32,1,45.12,0);const A=arc(c,45.12-(1.32*1.32-.25)/1,(1.32*1.32+.25)/1,8,PI-Math.atan2(1.49,1.32),Math.atan2(1.49,1.32)).filter(p=>p[1]>45.1);for(let i=0;i<A.length-1;i++)B.q(f,[A[i][0],A[i][1]+.1,.1],[A[i+1][0],A[i+1][1]+.1,.1],[A[i+1][0],A[i+1][1]+.1,-1.6],[A[i][0],A[i][1]+.1,-1.6],[0,1,0],'t');
    // lead saddle back to the roof
    mt(MAT.LEAD,LEAD);const P=(s,d,h)=>P3(f,s,d,h);for(const e of[-1,1])sheet([P(c+e*2.3,-.4,43.88),P(c,-.4,45.0),P(c,-3.2,45.0),P(c+e*2.3,-3.2,43.88)]);face([P(c-1.3,-.7,43.9),P(c+1.3,-.7,43.9),P(c+1.2,-.7,45.2),P(c-1.2,-.7,45.2)],[-f.nx,-f.ny,0])});
  bake(false,()=>{casement(f,c-.5,c+.5,CT+.1,42.75,-.2,{tr:42.25,mu:[0],k:.09});for(const e of[-1,1])casement(f,c+e*1.415-.235,c+e*1.415+.235,41.85,42.75,-.2,{tr:42.4,mu:[],up:0,k:.07})});
  if(!low)near(()=>{mt(MAT.ASHLAR,TC,.92);badge(f,c,44.55,.55,.1)})}
// white timber dormers. kind: 's' round hood, 't' pediment with a cross, 'f' flat top
function dormer(f,c,y0,d,k,w=.62,h=1.35,dep=2){const B=S.B,low=S.low,a=c-w,b=c+w,y=y0+h,WH=[222,224,222],P=(s,q,z)=>P3(f,s,q,z);bake(true,()=>{mt(MAT.PLAIN,WH);const H=rect(a+.14,b-.14,y0+.14,y-.1);flat(f,[[a,y0],[b,y0],[b,y],[a,y]],[H],d);rim(f,H,d,d-.1,.7);for(const[s,e]of[[a,-1],[b,1]])B.q(f,[s,y0,d],[s,y0,d-dep],[s,y,d-dep],[s,y,d],[e,0,0],'s');mo(f,a-.02,b+.02,d,[[0,y-.05],[.1,y],[.18,y+.06],[.18,y+.13],[-dep,y+.15]],{m0:1,m1:1});
    if(k==='f'){mt(MAT.LEAD,LEAD,1.25);B.q(f,[a-.2,y+.15,d+.18],[b+.2,y+.15,d+.18],[b+.2,y+.2,d-dep],[a-.2,y+.2,d-dep],[0,1,0],'t')}
    if(k==='t'){const t=y+.15,q=w+.16,r=.46;face([P(c-q,d+.06,t),P(c+q,d+.06,t),P(c,d+.06,t+r)],[f.nx,f.ny,0]);mt(MAT.LEAD,LEAD,1.3);for(const e of[-1,1]){sheet([P(c+e*(q+.06),d+.22,t),P(c,d+.22,t+r+.06),P(c,d-dep,t+r+.06),P(c+e*(q+.06),d-dep,t)]);mt(MAT.PLAIN,WH);sheet([P(c+e*(q+.06),d+.22,t-.09),P(c,d+.22,t+r-.05),P(c,d+.22,t+r+.07),P(c+e*(q+.06),d+.22,t+.01)],1,[f.nx,f.ny,0]);mt(MAT.LEAD,LEAD,1.3)}if(!low){mt(MAT.PLAIN,WH);rod(P(c,d+.1,t+r),P(c,d+.1,t+r+.6),.022);rod(P(c-.13,d+.1,t+r+.42),P(c+.13,d+.1,t+r+.42),.022)}}
    if(k==='s'){const t=y+.13,q=w+.16,A=arc(c,t,q,low?5:9).map(p=>[p[0],t+(p[1]-t)*.72]);flat(f,A.slice().reverse(),[],d+.05);mt(MAT.PLAIN,WH);sweep(B,f,A,[[.1,d-.05],[.1,d+.24],[.02,d+.24],[-.03,d+.14],[-.03,d+.05]],{smooth:1});mt(MAT.LEAD,LEAD,1.3);for(let i=0;i<A.length-1;i++){const p=A[i],g=A[i+1],nx=-(g[1]-p[1]),ny=g[0]-p[0],l=Math.hypot(nx,ny);B.q(f,[p[0],p[1]+.09,d+.2],[g[0],g[1]+.09,d+.2],[g[0],g[1]+.09,d-dep],[p[0],p[1]+.09,d-dep],[nx/l,ny/l,0],'t')}}});
  bake(false,()=>{casement(f,a+.14,b-.14,y0+.14,y-.1,d-.1,{tr:y0+h*.62,mu:[0],k:.05,col:WH});})}
export function vh(){const B=S.B,low=S.low;K.reseed();
  // plan
  const wDir=[.4982,-.8671],wA=Wa,wB=[Wa[0]+wDir[0]*30,Wa[1]+wDir[1]*30],cor=line2(wA,wB,ST(-5),ST(25));
  FW=wall([wA,cor],19.2,41.9,.7,0,1);LW=FW.L;const o0=(()=>{const q=[cor[0]-ST(0)[0],cor[1]-ST(0)[1]];return q[0]*T[0]+q[1]*T[1]})();
  FS=wall([ST(0),ST(LS)],19.2,41.9,.7,0,0);const f=FS,w=FW,sc=o0;      // sc = where the two planes meet, in s of the square front
  const wp=(s,d)=>xy(w,s,d),L=LW;
  // ---- corner bays
  const PA=[wp(L-1.42,0),wp(L-1.42,.33),wp(L-.3,.33),ST(.4,.6),ST(1.67,.6),ST(1.67,0)],mir=p=>ST(LS-p[0],p[1]),
    PB2=[mir([1.67,0]),mir([1.67,.6]),mir([.4,.6]),mir([-.25,-.25]),mir([-.25,-.9])];
  cornerBay(PA,[[1,.5],[2,.72],[3,.64]]);cornerBay(PB2,[[1,.64],[2,.62]]);
  // ---- walls
  at(xy(f,C));const bS=[{c:C-7.08+.0,k:'s'},{c:C-3.72,k:'a',p:1},{c:C,k:'m',p:0},{c:C+3.72,k:'a',p:1},{c:C+6.66,k:'s'}];bS[0].c=C-6.66;front(f,bS,0,1.6,LS-1.6,{m0:0,m1:0});const XS=[C-5.57,C-1.86,C+1.86,C+5.57];pilasters(f,XS,0);pilCarve(f,XS,0);
  at(xy(w,10));const XW=[1.35,5.27,9.2,13.12,17.05],bW=[...XW.map((c,i)=>({c,k:'a',p:i%2?0:1})),{c:L-2.95,k:'s'}];front(w,bW,0,0,L-1.35,{m0:0,m1:0});const PW=[3.31,7.235,11.16,15.085,19.0];pilasters(w,PW,0);pilCarve(w,PW,0);
  // upper corner: fourth storey behind the bays
  const qa=[wp(L-1.42,0),wp(L-1.36,.0),wp(L-.8,0),ST(.8,0),ST(1.6,0),ST(1.67,0)];bayHead(PA,qa,[wp(L-.8,0),ST(.8,0)]);const qb=[mir([1.67,0]),mir([1.6,0]),mir([.8,0]),mir([0,-.8]),mir([0,-.9])];bayHead(PB2,qb,[mir([.8,0]),mir([0,-.8])]);
  bake(true,()=>{mt(MAT.ASHLAR,PN);for(const[g,a,b]of[[w,L-1.37,L-.8],[f,.8,1.62],[f,LS-1.62,LS-.8]]){B.panel(g,a,b,37.3,CO,0);mt(MAT.ASHLAR,TL);mo(g,a,b,0,PC);mo(g,a,b,0,PX);mt(MAT.ASHLAR,PN)}});
  // ---- balcony, parapets
  balcony();const par=(g,a,b,X)=>balus(g,a,b,CT,PT,-.12,X,TL,{w:.24,step:.24});
  par(f,4.5,C-2.28,[]);par(f,C+2.28,LS-4.5,[]);par(w,0,L-4.4,[[.02,.3],...PW.slice(0,4).map(c=>[c-.36,c+.36])]);
  bake(true,()=>{mt(MAT.LEAD,LEAD);for(const[g,a,b]of[[f,0,LS],[w,0,L]])B.q(g,[a,CT+.01,-.2],[b,CT+.01,-.2],[b,CT+.03,-2.2],[a,CT+.03,-2.2],[0,1,0],'t')});
  gable();turret(1);turret(-1);
  // ---- shops of the foot
  const M=(c,w2=1.3,g=.0)=>[[c-1.28,c-.06],[c+.06,c+1.28]];
  at(xy(f,C));foot(f,1.0,LS,[1.34,C-5.57,C-1.86,C+1.86,C+5.2],[{a:1.75,b:C-5.57-.5,mz:[]},{a:C-5.0,b:C-2.3,door:1,top:23.35,mz:M(C-3.72)},{a:C-1.35,b:C+1.35,mz:[]},{a:C+2.3,b:C+4.75,mz:M(C+3.72)},{a:C+5.6,b:LS-.6,blank:1,sill:20.1,top:23.9,mz:[]}],{m0:.5,m1:0,rw:[3.0,C]});
  at(xy(w,10));foot(w,0,L-1.25,[...PW,L-1.6],[...XW.map((c,i)=>({a:c-(i?1.5:1.1),b:c+1.5,door:i===1||i===3,top:23.45,mz:i?M(c):[[.15,1.2],[1.35,2.5]]})),{a:19.5,b:L-1.9,mz:[]}],{m0:0,m1:.5,rw:[L-2.95]});
  {const g=wall([wp(L-1.25,.1),ST(1.0,.1)],19.2,26,1);bake(true,()=>{mt(MAT.PLAIN,GREY);const h=rect(.28,g.L-.28,21.15,23.4);flat(g,rect(0,g.L,19.2,24),[h],0);rim(g,h,0,-.2,.6);mo(g,0,g.L,0,[[0,23.94],[.1,23.97],[.16,24.05],[.16,24.14],[0,24.2]],{m0:.5,m1:.5});mt(MAT.ASHLAR,PINK);B.panel(g,0,g.L,24.15,BL,-.06)});bake(false,()=>{win(g,.28,g.L-.28,21.15,23.4,-.2,2,5,[44,46,48],0);mt(MAT.PLAIN,GREY,.9);bx(g,.28,g.L-.28,22.85,22.95,-.2,-.08,'ftb');sweep(B,g,ring2(.3,g.L-.3,20.2,20.95),[[0,0],[-.04,.05],[-.09,0]],{});fascia(g,.1,g.L-.1,23.5,24.05,.02,RED,'SLIM CHICKENS','round',[246,244,238],.42)});walls([xy(g,0,.1),xy(g,g.L,.1)])}
  bake(false,()=>{// signs
    at(xy(f,C));const d=.24;fascia(f,C-5.1,C-2.2,23.5,24.05,d,RED,'SLIM CHICKENS','round',[246,244,238],.46);fascia(f,C-1.5,C+1.5,23.5,24.05,d,RED,0);mt(MAT.PLAIN,[244,240,232]);bx(f,C-1.25,C+1.25,23.66,23.9,d+.14,d+.17,'flrtb');text(f,C,23.68,.2,d+.18,'Tenders · Wings · Sandwiches · House Sauces · Shakes','sans',[60,20,22],2.3);fascia(f,C+2.2,C+4.8,23.5,24.05,d,RED,0);mt(MAT.PLAIN,[244,240,232]);bx(f,C+2.4,C+4.6,23.66,23.9,d+.14,d+.17,'flrtb');fascia(f,1.7,C-6.0,23.5,24.05,d,RED,'SLIM','round',[246,244,238],.46);
    for(const c of[C-.65,C+.65,C+2.9,C+4.1]){mt(MAT.PLAIN,[240,238,232]);B.panel(f,c-.42,c+.42,22.75,23.35,-.1);B.emis=40;text(f,c,22.82,.46,-.09,'Slim','script',[236,40,44]);B.emis=0}
    at(xy(w,18));fascia(w,11.5,14.75,23.5,24.05,d,RED,'SLIM CHICKENS','round',[246,244,238],.46);fascia(w,15.4,L-1.35,23.5,24.05,d,RED,'OPEN UNTIL LATE','heavy',[246,222,222],.5);awning(w,15.5,L-1.5,23.48,.2,.7,.25,[178,24,34]);fascia(w,.2,11.0,23.5,24.05,d,[30,30,32],0);awning(w,.4,11.0,23.48,.2,1.1,.4,[28,28,30]);
    // street plates
    mt(MAT.PLAIN,[240,240,236]);bx(f,2.55,3.45,26.3,26.72,.07,.1,'flrtb');text(f,3.0,26.48,.2,.105,'LEICESTER SQUARE WC2','sans',[20,20,20],.84);mt(MAT.PLAIN,[240,240,236]);bx(w,L-3.4,L-2.55,26.3,26.72,.07,.1,'flrtb');text(w,L-2.975,26.48,.2,.105,'LEICESTER PLACE WC2','sans',[20,20,20],.8);
    // club entrance at the east end: black canopy with gilt letters
    at(xy(f,17));const a=C+5.55,b=LS+.1;mt(MAT.PLAIN,[20,20,22]);bx(f,a,b,23.15,25.05,.1,.5,'flrtb');mt(MAT.PLAIN,[190,150,70]);sweep(B,f,ring2(a+.06,b-.06,23.3,24.95),[[0,.5],[-.02,.53],[-.05,.5]],{});mt(MAT.PLAIN,[26,26,28]);bx(f,a-.1,b+.4,22.55,23.12,.1,1.9,'flrtb');B.q(f,[a,25.05,.5],[b,25.05,.5],[b,25.4,.1],[a,25.4,.1],[0,.7,.7]);const G=[214,176,92];text(f,(a+b)/2+.15,22.6,.44,1.915,'PLATINUM    LACE','serif',G);text(f,(a+b)/2,23.36,.3,.515,'PLATINUM LACE','serif',G);
      if(!low){mt(MAT.PLAIN,G);for(const e of[-1,1]){const q=(a+b)/2;line(B,f,[[q+e*.62,23.85],[q+e*.66,24.15],[q+e*.58,24.4],[q+e*.52,24.6]],.09,.5,.05);line(B,f,[[q+e*.52,24.5],[q+e*.44,24.7],[q+e*.34,24.66]],.07,.5,.05);line(B,f,[[q+e*.6,24.35],[q+e*.36,24.3],[q+e*.24,24.42]],.04,.5,.05);line(B,f,[[q+e*.62,24.05],[q+e*.4,23.95],[q+e*.36,23.82]],.045,.5,.05);line(B,f,[[q+e*.68,24.1],[q+e*.86,24.2],[q+e*.82,24.5]],.025,.5,.04);frond(f,q+e*.56,24.72,e>0?-.3:PI+.3,.2,.09,.52,.06,2)}line(B,f,[[(a+b)/2-.06,23.85],[(a+b)/2-.06,24.45]],.035,.5,.05)}
      mt(MAT.PLAIN,[30,26,24]);win(f,a+.35,a+1.5,19.9,22.4,-.05,6,9,[40,36,34],0);S.ctx.glow.push([...xy(f,(a+b)/2,1.2),22.3,.6]);
    // bowl floodlights on the strings
    if(!low)near(()=>{mt(MAT.PLAIN,[46,48,52]);for(const[g,X]of[[f,XS],[w,PW]])for(const c of X)for(const y of[27.0,31.25]){const q=xy(g,c+.5,.42);B.lathe(q[0],q[1],[[0,y+.12],[.1,y+.16],[.13,y+.28],[.12,y+.42],[0,y+.44]],6);bx(g,c+.48,c+.52,y+.05,y+.12,0,.42,'flrtb')}})});
  // ---- the rest of the outline: flanks, backs, roofs
  const ne=mir([-.02,-1.0]),e530=[-488.37,144.75],X=[-493.6,153.75],n1=[-500.05,164.79],n2=[-506.47,161.41],q1=[-499.90,150.03],BR=[176,150,116],R4=[[22,24],[25.4,27.3],[28.9,30.8],[32.4,34.3],[35.9,37.8]];
  plain([ne,X],19.2,CT,BR,{rows:[[36.6,38.4]],n:3});plain([X,q1],39.6,CT,BR);plain([q1,n2],19.2,CT,BR,{rows:R4,n:3});plain([n2,Wa],19.2,CT,BR,{});
  plain([X,n1],19.2,40.0,BR,{rows:R4.slice(0),n:3});plain([n1,n2],19.2,40.0,BR,{rows:R4,n:2});
  at(X);bake(true,()=>{mt(MAT.LEAD,LEAD);poly([X,n1,n2,q1],39.9,1)});
  const OL=[Wa,cor,ST(LS),ne,X,q1,n2],A=inset(OL,[1.55,1.55,.35,.35,.3,.3,.35]),Z=inset(OL,[3.3,3.3,2.0,2.0,2.0,2.0,.7]);
  at(ST(C,-5));bake(true,()=>{rings(A,Z,CT+.02,46.2,MAT.SLATE,SLATE);mt(MAT.LEAD,LEAD,.85);poly(Z,46.2,1);poly(OL,CT,1)});
  if(!low)bake(false,()=>{mt(MAT.PLAIN,[70,72,74]);for(let i=0;i<2;i++){const a=[...Z[i],47.05],b=[...Z[i+1],47.05];rod(a,b,.02);for(let k=0;k<=8;k++){const p=[0,1].map(j=>Z[i][j]+(Z[i+1][j]-Z[i][j])*k/8);rod([...p,46.2],[...p,47.05],.02)}}});
  at(xy(f,C));for(const e of[-1,1]){dormer(f,C+e*4.1,CT+.85,-1.75,'s',.8,1.3);dormer(f,C+e*4.45,43.95,-2.2,'t',.68,1.55)}
  at(xy(w,8));for(const[c,k]of[[1.22,'t'],[4.6,'t'],[8.3,'t'],[10.95,'t'],[13.0,'t'],[15.9,'s']])dormer(w,c,CT+.45,-1.7,k,.78,1.1);for(const c of[1.7,5.4,9.1,12.9])dormer(w,c,43.75,-2.45,'f',.72,2.0);
  // chimney stacks at the back of the slopes
  bake(true,()=>{mt(MAT.BRICK,[150,112,84]);for(const[s,d]of[[6.2,-9.2],[13.6,-9.2]]){const g=bare([ST(s-.9,d),ST(s+.9,d)]);bx(g,0,1.8,41,48.2,-.9,0,'flrt');bx(g,0,1.8,41,48.2,-.9,-.9,'f');S.B.q(g,[0,41,-.9],[1.8,41,-.9],[1.8,48.2,-.9],[0,48.2,-.9],[0,0,-1]);bx(g,-.08,1.88,47.7,47.95,-.98,.08,'flrtb')}});
  walls([wp(0,0),wp(L-1.25,.3),ST(1.0,.4),ST(LS,.4),ne,e530,X,n1,n2,Wa])}
