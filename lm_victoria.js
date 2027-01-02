// Victoria Station: the Brighton side of 1908 with its clock and iron porte-cochere, the South Eastern and Chatham front of 1909 with the four mermaids,
// the two Chatham train sheds, the Brighton concourse, platforms and tracks.
// Plan (s,v): s runs east along the two fronts from the porte-cochere's corner, v runs south into the station. Set out from four matched photographs, the map and the laser survey.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{glass,sign,column}from'./facade.js?v=87c20b03';
import{corinthian,ionic}from'./orders.js?v=87c20b03';
import{chatham}from'./lm_victoria_chatham.js?v=87c20b03';
import{station,floorAt,openGround}from'./lm_victoria_sheds.js?v=87c20b03';
import*as K from'./lm_vickit.js?v=87c20b03';
const{PI,cos,sin,mt,tone,bake,fr,op,wall,chan,extr,arc,sweep,key,corn,strg,surr,gab,seg,slope,stack,leaves,coil,clock,rail,blk,rake,P,at,F2,poly,rod,truss,solid,NAVY,lump}=K;
export const SV=K.SV;
const ST=[172,169,162],STP=[162,156,146],RB=[116,80,69],SLT=[64,68,64],COP=[92,138,116],WH=[228,226,218],CRM=[226,223,213],RED=[196,44,40],LEADC=[118,122,124];
let ctx,B,low;
const st=(k=1)=>mt(MAT.ASHLAR,tone(ST,k)),br=(k=1)=>mt(MAT.BRICK,tone(RB,k));
const G=4.0;
// ================================================================ the Brighton front
const V0=16.94,SE=64.2,SW=-3.0,X=s=>SE-s,SC=31.1;
const BE=[53.47,50.39,47.31,44.23,41.15],BW=[21.32,18.24,15.16,12.08,9.0];
// a red-brick bay from the first floor above the porch roof to the cornice
function brickBays(F,a,z,xs){const hw=.63,ops=[];for(const x of xs)for(const[y0,y1]of[[15.99,18.0],[19.56,21.42],[22.99,24.77],[26.11,27.86]])ops.push(op(x,hw,y0,y1,{D:.2,rc:ST}));
  br();wall(F,a,z,15.7,28.3,0,ops);st();
  B.box(F,a,z,21.75,23.0,0,.05,'ftb');for(const x of xs){br();}st();
  strg(F,a,z,25.72,.5,.1);strg(F,a,z,22.85,.16,.1);
  for(const p of ops)surr(F,p,0,.24,.09,{s:p.y0<20?.2:.14});
  st(.86);for(const x of xs){ // storey by storey: a gabled hood, a scrolled shell, a keystone under a flat hood
    key(F,x,18.0,18.95,.16,.26,0,.2);gab(F,x,1.16,18.62,.62,.34,0,{in:.5,t:.13});for(const e of[-1,1])B.box(F,x+e*.92-.09,x+e*.92+.09,18.25,18.62,0,.18,low?'f':'flrb');
    seg(F,x,1.02,22.08,.72,.3,.05,.16,8);if(!low){for(const e of[-1,1]){coil(F,x+e*.3,22.86,.17,.1,.34,-e,PI/2);B.box(F,x+e*1.02-.2,x+e*1.02+.2,21.98,22.12,0,.3,'flrtb')}for(const[u,h,r]of[[0,22.5,.2],[-.3,22.3,.17],[.3,22.3,.17],[-.56,22.18,.13],[.56,22.18,.13],[0,22.12,.15],[0,21.8,.13]])lump(B,F,x+u,h,r,r*.9,.18,.06,u*2)}else lump(B,F,x,22.4,.5,.3,.2,.06);
    key(F,x,24.77,25.5,.14,.23,0,.17);B.box(F,x-.98,x+.98,25.42,25.58,0,.26,low?'ft':'flrtb')}
  bake(()=>corn(F,a,z,28.1,1.08,.78,0,{p:.76,two:0,w:.24}));st(.9);B.box(F,a,z,29.24,29.4,-.5,.5,'ft');
  // slate slope with two rows of dormers
  mt(MAT.SLATE,SLT);bake(()=>{slope(F,a,z,29.35,-.3,35.95,-2.35);slope(F,a,z,35.95,-2.35,36.35,-4.2)});mt(MAT.LEAD,LEADC);B.box(F,a,z,35.86,36.02,-2.6,-2.2,'ftb');
  xs.forEach((x,i)=>{st(1.06);const t=i%2,w=.62;bake(()=>blk(F,x-1,x+1,29.3,32.35,-1.9,-.42,'lrt'));
    wall(F,x-1,x+1,29.3,32.5,-.42,[op(x,w,29.85,31.98,{D:.16,f:WH})]);surr(F,op(x,w,29.85,31.98),-.42,.16,.06);B.box(F,x-.86,x+.86,29.55,29.72,-.42,-.18,low?'ft':'flrtb');
    if(t){gab(F,x,1.16,32.35,.7,.3,-.42,{in:.3,t:.12});}else{seg(F,x,.94,32.42,.66,.28,-.42,.15,8);extr(F,[[x-.9,32.4],[x+.9,32.4],[x+.75,32.75],[x,33],[x-.75,32.75]],-.42,-.36,{side:0,ao:.85});B.box(F,x-1.1,x+1.1,32.3,32.44,-.42,-.14,low?'ft':'flrtb');for(const e of[-1,1]){if(low)B.box(F,x+e*1.1-.14,x+e*1.1+.14,29.4,30.6,-.5,-.36,'f');else{coil(F,x+e*1.14,29.75,.26,-.5,-.34,e,PI/2,1.3);extr(F,[[x+e*1,29.6],[x+e*1.3,29.7],[x+e*1.12,30.3],[x+e*1,31]],-.5,-.36)}}}
    mt(MAT.SLATE,tone(SLT,.8));for(const e of[-1,1])slope(F,...(e<0?[x-1.05,x]:[x,x+1.05]),e<0?32.45:33.05,-.45,e<0?32.45:33.05,-2.1); // little roof
    // the flat-topped upper row
    const u=.72;mt(MAT.LEAD,[150,146,140]);blk(F,x-u-.14,x+u+.14,33.1,35.16,-2.6,-1.32,'lrt');mt(MAT.STUCCO,i%3===1?WH:[176,160,148]);wall(F,x-u-.14,x+u+.14,33.1,35.1,-1.32,[op(x,u-.04,33.3,34.95,{D:.1,f:WH})]);B.box(F,x-u-.26,x+u+.26,35.06,35.2,-2.4,-1.2,'flrtb')});
}
// an end pavilion: channelled piers, a giant order through two storeys, and the great round gable
function pavilion(F,a,z,c){const d=.35,w=.62,W=[-2.22,0,2.22],q0=c-3.55,q1=c+3.55,f=mm=>mm.map(x=>c+x);
  mt(MAT.ASHLAR,STP);bake(()=>B.box(F,a,z,15.7,29.4,-.05,d,'lr'));
  for(const[p,q]of[[a,q0],[q1,z]])chan(F,p,q,15.75,25.95,d);
  // blocked windows of the lowest storey
  const o0=f(W).map(x=>op(x,w+.06,16.0,18.15,{D:.32}));chan(F,q0,q1,15.75,18.4,d-.1,o0,{c:.38});for(const p of o0)key(F,(p.a+p.z)/2,18.1,18.5,.2,.3,d-.1,d+.04);strg(F,q0,q1,18.35,.3,.1,d-.1);
  bake(()=>corn(F,q0-.1,q1+.1,18.72,.6,.55,d-.1));st(.96);B.box(F,q0,q1,19.3,19.5,-.1,d+.32,'ft');
  // giant order
  const ops=[];for(const x of f(W)){ops.push(op(x,w,19.72,21.6,{D:.22}),op(x,w,23.08,24.95,{D:.22}))}mt(MAT.ASHLAR,STP);wall(F,q0,q1,19.3,26,d-.45,ops);for(const p of ops){surr(F,p,d-.45,.16,.06,{s:.1});if(p.y0<20)for(const[u,t]of[[0,.72],[-.24,.5],[.24,.5]])key(F,(p.a+p.z)/2+u,21.62,21.62+t,.1,.13,d-.45,d-.3+(u?0:.06))}
  for(const u of[-3.28,-1.1,1.1,3.28]){st(1.02);if(low)column(B,F,c+u,d-.1,.3,19.55,25.95,{seg:6,cap:.9});else corinthian(B,F,c+u,d-.1,.3,19.62,25.95,{plain:1,cap:.92})}
  st(.9);for(const x of f(W))leaves(F,x-.72,x+.72,25.42,.13,d-.45);
  bake(()=>corn(F,a,z,25.9,.52,.34,d));
  // plain storey over it
  const o2=f(W).map(x=>op(x,w,26.62,28.35,{D:.2}));mt(MAT.ASHLAR,STP);wall(F,a,z,26.4,28.75,d,o2);if(!low)for(const u of[-1.1,1.1])B.box(F,c+u-.2,c+u+.2,26.5,28.7,d,d+.1,'flr');for(const[p,q]of[[a,q0],[q1,z]]){B.box(F,p+.22,q-.22,26.75,28.4,d,d+.06,low?'f':'flrtb')}
  bake(()=>corn(F,a,z,28.62,.82,.72,d,{p:.62,w:.18}));st();
  // round gable: a lead vault runs back from it into the slate tower
  const y=29.42,R=4.72,ry=.855,tw=op(c,1.82,29.85,31.75,{r:.62});bake(()=>{sweep(F,c,y,[[R-.62,d-.05],[R-.62,d+.22],[R-.42,d+.28],[R-.36,d+.5],[R-.1,d+.6],[R,d+.72],[R+.02,d+.5]],0,PI,18,ry);
    const n=low?8:16;for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,r=R-.6,p=[c-cos(t)*r,y+sin(t)*r*ry],q=[c-cos(u)*r,y+sin(u)*r*ry];const s0=p[0],s1=q[0];mt(MAT.ASHLAR,STP);if(s1<tw.a||s0>tw.z)B.q(F,[s0,y,d],[s1,y,d],[...q,d],[...p,d],[0,0,1]);else{const L=Math.max(s0,tw.a),E=Math.min(s1,tw.z),hh=x=>{const k=(x-c)/r;return y+r*ry*Math.sqrt(Math.max(0,1-k*k))};if(s0<L)B.q(F,[s0,y,d],[L,y,d],[L,hh(L),d],[...p,d],[0,0,1]);if(s1>E)B.q(F,[E,y,d],[s1,y,d],[...q,d],[E,hh(E),d],[0,0,1]);B.q(F,[L,31.6,d],[E,31.6,d],[E,hh(E),d],[L,hh(L),d],[0,0,1]);B.panel(F,L,E,y,29.85,d)}
      mt(MAT.LEAD,[112,110,104]);const o=(t,k)=>[c-cos(t)*(R+.02)*1,y+sin(t)*(R+.02)*ry,k];B.q(F,o(t,d+.5),o(u,d+.5),o(u,-2.6),o(t,-2.6),[-cos((t+u)/2),sin((t+u)/2),0],'s')}});
  st();if(!low)for(let i=1;i<20;i++){const t=PI*i/20,r=R-.5;B.box(F,c+cos(t)*r-.1,c+cos(t)*r+.1,y+sin(t)*r*ry-.1,y+sin(t)*r*ry+.1,d+.2,d+.44,'flrb')}
  mt(MAT.ASHLAR,STP);wall(F,c-1.82,c+1.82,29.85,31.6,d-.28,[-1.16,0,1.16].map(u=>op(c+u,.53,29.9,u?31.22:31.55,{r:.1,D:.14})));arc(F,c,29.0,2.62,2.95,d-.28,d+.16,PI*.265,PI*.735,10);key(F,c,31.4,33.0,.24,.42,d,d+.3);B.box(F,c-2.1,c+2.1,29.5,29.84,d,d+.2,'flrtb');for(const u of[-.6,.6])B.box(F,c+u-.08,c+u+.08,29.85,31.5,d-.28,d-.1,'flr');
  for(const e of[-1,1]){arc(F,c+e*2.75,30.65,.38,.6,d,d+.18,0,2*PI,low?6:14);lump(B,F,c+e*2.75,30.65,.26,.26,.16,d);coil(F,c+e*3.3,29.95,.36,d,d+.2,e,PI/2,1.4);if(!low)for(const[u,h]of[[2.2,31.35],[2.5,31.35],[2.0,30.0],[3.3,30.5]])lump(B,F,c+e*u,h,.16,.2,.13,d,u)}
  // the slate tower
  const Lv=[[4.3,29.5,-.55],[3.5,32.4,-.85],[2.85,34.6,-1.05],[2.25,36.4,-1.2],[2.05,37.25,-1.22]],bk=-7.4;mt(MAT.SLATE,SLT);bake(()=>{for(let i=0;i<Lv.length-1;i++){const[r0,h0,d0]=Lv[i],[r1,h1,d1]=Lv[i+1],b0=bk+(d0+1.2)*-1,b1=bk;const q=(p,n)=>B.q(F,...p,n,'s');slope(F,c-r0,c+r0,h0,d0,h1,d1,c-r1,c+r1);q([[c-r0,h0,d0],[c-r1,h1,d1],[c-r1,h1,b1],[c-r0,h0,b0]],[-.97,.2,0]);q([[c+r0,h0,d0],[c+r1,h1,d1],[c+r1,h1,b1],[c+r0,h0,b0]],[.97,.2,0]);q([[c-r0,h0,b0],[c+r0,h0,b0],[c+r1,h1,b1],[c-r1,h1,b1]],[0,.2,-.97])}});
  crest(F,c,2.05,37.2,38.35,-1.22,bk);
  mt(MAT.STUCCO,WH);const wd=op(c,.55,33.85,35.0,{D:.08});blk(F,c-.78,c+.78,33.7,35.15,-1.6,-.62,'lrt');wall(F,c-.78,c+.78,33.7,35.15,-.62,[wd]);B.box(F,c-.95,c+.95,35.12,35.28,-1.5,-.5,'flrtb')}
// green copper cresting: a coved lip round the top of a slate tower
function crest(F,c,r,h0,h1,d0,d1){const pr=[[0,h0],[.1,h0+.1],[.1,h0+.26],[.04,h0+.34],[.1,h0+.55],[.28,h0+.85],[.5,h1-.1],[.5,h1]];const G=new Frame([F.at(c-r,d0),F.at(c+r,d0),F.at(c+r,d1),F.at(c-r,d1),F.at(c-r,d0)].map(p=>[p[0],p[1]]).reverse().map(p=>p));void G;
  for(const[i,[p,q]]of[[c-r,d0,c+r,d0],[c+r,d0,c+r,d1],[c+r,d1,c-r,d1],[c-r,d1,c-r,d0]].map(a=>[F.at(a[0],a[1]),F.at(a[2],a[3])]).entries()){const H=new Frame([[p[0],p[1]],[q[0],q[1]]],1,1);H.R=null;for(let j=0;j<pr.length-1;j++){mt(MAT.LEAD,j===1||j===2?COP:[66,76,70]);B.mould(H,0,H.L,[pr[j],pr[j+1]],{m0:1,m1:1})}void i}
  mt(MAT.LEAD,[98,106,100]);B.poly([[c-r-.5,d0+.5],[c+r+.5,d0+.5],[c+r+.5,d1-.5],[c-r-.5,d1-.5]].map(p=>F.at(...p).slice(0,2)),[],h1,1,ctx.triF)}
// the stone centre with the clock
function centre(F,a,z,c){const d=1.0,w=.62,SD=[c-5.5,c+5.5],L4=[[16.05,17.9],[19.6,21.45],[23.1,25.0],[26.45,28.2]];st();bake(()=>B.box(F,a,z,15.7,29.3,-.05,d,'lr'));
  for(const e of[-1,1]){const o=c+e*5.5,p0=e<0?a:c+2.75,p1=e<0?c-2.75:z,ops=L4.slice(0,3).map(([y0,y1])=>op(o,w,y0,y1,{D:.3}));
    chan(F,p0,o-1.0,15.75,25.55,d,[]);chan(F,o+1.0,p1,15.75,25.55,d,[]);st();wall(F,o-1,o+1,15.75,25.55,d-.1,ops);for(const p of ops)surr(F,p,d-.1,.2,.07,{s:.14});
    gab(F,o,.98,18.5,.5,.28,d-.1,{in:.4,t:.12});key(F,o,17.95,18.9,.14,.2,d-.1,d+.08);seg(F,o,.95,21.95,.62,.28,d-.1,.14,8);if(!low)for(const[u,h,r]of[[0,22.3,.2],[-.3,22.12,.16],[.3,22.12,.16],[-.55,22,.12],[.55,22,.12],[0,21.8,.13]])lump(B,F,o+u,h,r,r,.18,d-.1,u*2);key(F,o,25.02,25.5,.13,.19,d-.1,d+.06);
    strg(F,p0,p1,25.5,.42,.16,d);const q=op(o,w,...L4[3],{D:.3});wall(F,p0,p1,25.9,28.7,d,[q]);surr(F,q,d,.18,.07);if(!low)for(const u of[-1.62,1.62]){const s=o+u;B.box(F,s-.48,s+.48,26.3,28.3,d,d+.05,'flrtb');B.box(F,s-.36,s+.36,26.42,28.18,d+.05,d+.07,'flrtb')}
    bake(()=>corn(F,p0-(e<0?.0:.15),p1+(e<0?.15:0),28.55,.82,.62,d,{p:.5,w:.16}));
    // half of the broken round pediment: curved back, coil, leaves, and behind it the attic wall
    st();const cx=c+e*3.85,y=29.4,R=3.72;const A0=e<0?PI:0,A1=e<0?PI*.47:PI*.53;bake(()=>{sweep(F,cx,y,[[R-.55,d],[R-.55,d+.25],[R-.38,d+.3],[R-.3,d+.52],[R-.05,d+.62],[R,d+.8],[R,d-.3]],Math.min(A0,A1),Math.max(A0,A1),12);const pts=[[cx,y]];for(let i=0;i<=8;i++){const t=A0+(A1-A0)*i/8;pts.push([cx+cos(t)*(R-.5),y+sin(t)*(R-.5)])}extr(F,pts,-.2,d+.05,{side:0});
      const p2=[[cx,y]];for(let i=0;i<=8;i++){const t=A0+(A1-A0)*i/8;p2.push([cx+cos(t)*R,y+sin(t)*R])}for(let i=1;i<p2.length-1;i++){const[p,q]=[p2[i],p2[i+1]],l=Math.hypot(q[0]-p[0],q[1]-p[1]);B.q(F,[...p,-1.4],[...q,-1.4],[...q,d+.3],[...p,d+.3],[Math.abs(q[1]-p[1])/l*(e<0?-1:1),Math.abs(q[0]-p[0])/l,0],'s')}});
    coil(F,c+e*4.35,30.85,.95,d+.05,d+.42,e,e<0?PI*.5:PI*.5,2);if(!low)for(const[u,h,r]of[[5.4,30.1,.26],[5.9,29.85,.24],[6.4,29.75,.2],[5.7,30.6,.24],[6.1,30.3,.2],[5.3,31.3,.22],[3.4,29.95,.24],[4.3,29.75,.2],[4.9,29.75,.22],[3.3,30.5,.18],[6.75,29.7,.15]])lump(B,F,c+e*u,h,r,r*.85,.22,d+.05,u*3);
    st();bake(()=>blk(F,e<0?c-5.4:c+2.9,e<0?c-2.9:c+5.4,29.4,34.45,-.7,.35,'flrt'));corn(F,e<0?c-5.6:c+2.9,e<0?c-2.9:c+5.6,34.3,.72,.45,.35);B.box(F,e<0?c-5.5:c+2.9,e<0?c-2.9:c+5.5,34.95,35.4,-.7,.4,'flrt');
    ctx.statues.push({k:e<0?'vic_time_l':'vic_time_r',fig:1,...(()=>{const q=F.at(c+e*4.75,d+.2);return{x:q[0],y:q[1]}})(),h:32.95,hd:Math.atan2(F.nx,F.ny)*180/PI,s:1.62,look:SOOT})}
  // canted bow in the middle, from the corbel up
  st();const bd=1.15,BF=[[-1.25,d],[-.72,d+bd],[.72,d+bd],[1.25,d]];
  const mid=[[16.05,18.3],[19.45,22.35],[23.0,24.95]];wall(F,c-2.75,c+2.75,15.75,25.9,d,[...[-1.98,1.98].flatMap(u=>[[16.05,18.3],[19.9,22.35],[23,24.95]].map(([y0,y1])=>op(c+u,.56,y0,y1,{D:.28})))]);for(const u of[-1.98,1.98])for(const[y0,y1]of[[16.05,18.3],[19.9,22.35],[23,24.95]])surr(F,op(c+u,.56,y0,y1),d,.15,.06,{s:.1});
  {const p=op(c,.85,16.05,18.0);mt(MAT.PLAIN,DK);back2(F,p,d+.02);st();surr(F,p,d,.15,.08)}
  const face=(i,f)=>{const p=F.at(c+BF[i][0],BF[i][1]),q=F.at(c+BF[i+1][0],BF[i+1][1]),H=new Frame([[p[0],p[1]],[q[0],q[1]]]);H.R=null;f(H,H.L)};
  for(let i=0;i<3;i++)face(i,(H,l)=>{st();bake(()=>wall(H,0,l,19.3,25.4,0,[op(l/2,i===1?.55:.38,19.45,22.35,{D:.16}),op(l/2,i===1?.55:.38,23,24.95,{D:.16})]));strg(H,0,l,22.45,.2,.1,0,{m0:.4,m1:.4});corn(H,0,l,25.2,.5,.34,0,{m0:.4,m1:.4});if(!low)for(const s of[.06,l-.06])for(const[y0,y1]of[[19.4,22.4],[22.95,25.1]])B.box(H,s-.07,s+.07,y0,y1,0,.1,'flr');
    B.mould(H,0,l,[[-.9,17.95],[-.5,18.2],[-.1,18.75],[.12,18.95],[.12,19.3],[0,19.32]],{m0:.4,m1:.4});rail(H,-.04,l+.04,19.35,.95,.1)});
  st();B.poly(BF.map(p=>F.at(c+p[0],p[1]).slice(0,2)),[],25.75,1,ctx.triF);gab(F,c,1.3,25.72,.72,.3,d+bd-.05,{in:.35,t:.14});slope(F,c-1.25,c,25.85,d+bd,25.85,d);if(!low){for(const[u,h,r]of[[0,26.05,.22],[-.35,25.95,.16],[.35,25.95,.16]])lump(B,F,c+u,h,r,r,.18,d+bd);leaves(F,c-.8,c+.8,18.6,.16,d+bd-.35);for(const e of[-1,1])lump(B,F,c+e*.75,18.45,.2,.42,.4,d+.5)}
  strg(F,c-2.75,c-1.25,25.5,.45,.22,d);strg(F,c+1.25,c+2.75,25.5,.45,.22,d);
  // lunette under the clock
  st();const lu=op(c,1.62,26.2,28.55,{r:1.62,D:.3});wall(F,c-2.75,c+2.75,25.9,29.6,d+.02,[{...lu,k:'open'}]);{const p={...lu,a:c-1.62,z:c+1.62};mt(MAT.PLAIN,DK);K.back(F,p,d-.3,.6);for(const[u,hw,t]of[[-1.08,.36,27.6],[0,.5,28.4],[1.08,.36,27.6]])glass(B,F,c+u-hw,c+u+hw,26.25,t,d-.24,4,(u*7+40)|0,WH,{});st();for(const u of[-.6,.6])B.box(F,c+u-.11,c+u+.11,26.2,28.3,d-.3,d-.08,'flr')}
  sweep(F,c,26.93,[[1.62,d],[1.66,d+.14],[1.95,d+.2],[2.0,d+.34],[2.36,d+.42],[2.42,d+.1]],0,PI,14);for(const e of[-1,1]){B.box(F,c+e*2.02-.4,c+e*2.02+.4,26.1,26.93,d,d+.3,'flrtb');B.box(F,c+e*2.02-.5,c+e*2.02+.5,25.9,26.15,d,d+.42,'flrtb')}
  key(F,c,28.5,29.9,.26,.5,d+.1,d+.6);if(!low)for(const[u,h,r]of[[0,29.3,.34],[-.4,29.15,.24],[.4,29.15,.24],[-.72,28.9,.2],[.72,28.9,.2],[0,28.75,.24]])lump(B,F,c+u,h,r,r,.3,d+.35,u*2);
  // the clock's own house
  const cd=d+.35,cw=2.85;st(1.03);bake(()=>{B.box(F,c-cw,c+cw,29.4,34.1,-.9,cd,'lr');extr(F,[[c-cw,29.4],[c+cw,29.4],[c+cw,34.1],[c,36.3],[c-cw,34.1]],-.9,cd,{side:0})});
  for(const e of[-1,1]){rake(F,c+e*(cw+.5),33.95,c,36.35,.16,cd,cd+.35);rake(F,c+e*(cw+.55),34.1,c,36.5,.2,-.9,cd+.55);B.box(F,e<0?c-cw-.55:c+cw-.55,e<0?c-cw+.55:c+cw+.55,33.8,34.12,0,cd+.4,'flrtb');if(!low){for(let i=0;i<9;i++)lump(B,F,c+e*(2.3+.05*(i%2)),33.25-i*.36,i%3?.24:.3,i%3?.2:.25,.26,cd,i*1.3);for(const[u,h]of[[2.1,33.55],[1.8,33.6],[1.5,33.75],[1.22,34.0],[.98,34.3],[.8,34.6]])lump(B,F,c+e*u,h,.25,.2,.26,cd,e*u*3)}}
  key(F,c,34.0,35.5,.3,.55,cd,cd+.4);if(!low)for(const[u,h,r]of[[0,34.7,.36],[-.35,35,.2],[.35,35,.2],[0,35.25,.22]])lump(B,F,c+u,h,r,r,.3,cd+.3);
  sweep(F,c,31.85,[[1.4,cd+.02],[1.44,cd+.16],[1.56,cd+.2],[1.62,cd+.3],[1.78,cd+.26],[1.84,cd]],0,2*PI,low?20:30);clock(F,c,31.85,1.4,cd+.06,{t:[1,51]});
  // slate tower behind it
  const Lv=[[6.5,29.4,-1.0],[5.4,33,-1.35],[4.65,36,-1.6],[4.2,38.0,-1.7]],bk=-8.6;mt(MAT.SLATE,SLT);bake(()=>{for(let i=0;i<Lv.length-1;i++){const[r0,h0,d0]=Lv[i],[r1,h1,d1]=Lv[i+1],q=(p,n)=>B.q(F,...p,n,'s');slope(F,c-r0,c+r0,h0,d0,h1,d1,c-r1,c+r1);q([[c-r0,h0,d0],[c-r1,h1,d1],[c-r1,h1,bk],[c-r0,h0,bk-.6]],[-.97,.2,0]);q([[c+r0,h0,d0],[c+r1,h1,d1],[c+r1,h1,bk],[c+r0,h0,bk-.6]],[.97,.2,0]);q([[c-r0,h0,bk-.6],[c+r0,h0,bk-.6],[c+r1,h1,bk],[c-r1,h1,bk]],[0,.2,-.97])}});crest(F,c,4.1,37.95,39.3,-1.65,bk)}
const DK=[40,40,42],back2=(F,p,d)=>K.back(F,p,d,.8);
const SOOT=[[.56,.53,.47,1],[.66,.63,.56,.7],1,130];
const VB=31.4;
function brighton(){const F=F2(SE,V0,SW,V0,G,30,.6);at(SC,V0);
  // ground storey under the glass: channelled stone, doors and wide shop windows
  const ops=[],dr=(s,w,y1,o)=>ops.push(op(X(s),w,G-.2,y1,{D:.4,...o}));
  dr(59.7,2.5,7.9,{g:5,f:[60,62,66]});dr(52.2,2.6,7.9,{g:5,f:[60,62,66]});dr(44.6,2.6,7.9,{k:'open',D:.7});dr(37.1,.85,7.6,{r:.5,k:'dark'});dr(SC,2.3,8.3,{r:1.2,k:'open',D:.7});dr(25.1,1.6,7.9,{r:.6,k:'open',D:.7});dr(10.8,2.4,7.9,{g:5,f:[60,62,66]});dr(1.9,2.6,8.1,{r:.9,g:5,f:[60,62,66]});
  const mz=[];for(const s of[...BE,...BW,36.6,25.6,33,29.2])mz.push(op(X(s),.74,9.35,11.6,{D:.3,f:WH,g:1,r:.3}));for(const c of[59.7,1.9])for(const u of[-2.3,0,2.3])mz.push(op(X(c+u),.85,9.3,11.7,{D:.3,r:0,g:1,f:WH}));
  mt(MAT.ASHLAR,tone(STP,.96));chan(F,0,F.L,G-.3,8.6,0,ops);strg(F,0,F.L,8.55,.35,.18);chan(F,0,F.L,8.95,12.2,0,mz);mt(MAT.ASHLAR,tone(STP,.9));B.panel(F,0,F.L,12.2,15.7,0);
  solid(F,0,F.L,ops.filter(p=>p.k==='open'));
  for(const p of ops)if(p.k==='open')passage(64.2-(p.a+p.z)/2,(p.z-p.a)/2,p.y1,p.sp);
  st();bake(()=>corn(F,0,F.L,15.3,.5,.4,0));
  K.NET.on=1;brickBays(F,X(55.2),X(38.96),BE.map(X));brickBays(F,X(23.14),X(7.0),BW.map(X));pavilion(F,X(64.2),X(55.2),X(59.7));pavilion(F,X(7.0),X(-3.0),X(1.9));centre(F,X(38.96),X(23.14),X(SC));K.NET.on=0;
  // ten tall stacks
  st(1.02);for(const[s,n]of[[63.5,5],[55.3,6],[51.6,5],[42.9,5],[38.9,6],[23.5,6],[19.9,5],[11.2,5],[7.3,6],[-2.2,5]])stack(F,X(s),.95,-2.9,-.75,31.2,38.25,n);
  // the rest of the block: flanks and back
  const fl=(s0,v0,s1,v1,cols)=>{const H=F2(s0,v0,s1,v1,G,36,.7);at(s0,(v0+v1)/2);const o=[];for(const c of cols)for(const[y0,y1]of[[19.6,21.4],[23,24.8],[26.2,28],[30.1,31.9]])o.push(op(c,.6,y0,y1,{D:.2,rc:ST}));bake(()=>{br(1.08);wall(H,0,H.L,G-.3,35.2,0,o)});st();for(const[y,h]of[[15.3,.5],[18.3,.35],[21.9,1],[25.5,.5],[28.6,.5],[32.2,.5]])B.box(H,0,H.L,y,y+h,0,.06,'ftb');for(const p of o)surr(H,p,0,.24,.08,{s:.14});for(const s of[0,H.L-1])B.box(H,s,s+1,15.5,35.2,0,.1,'flr');corn(H,0,H.L,35,.7,.4,0);return H};
  fl(SE,VB,SE,V0,[7.2]);fl(SW,V0,SW,VB,[7.2]);
  const H=F2(SW,VB,SE,VB,G,30);at(SC,VB);const o=[];for(let i=0;i<20;i++)for(const[y0,y1]of[[19.6,21.3],[23,24.7],[26.2,27.9]])o.push(op(2+i*3.33,.6,y0,y1,{D:.18,f:WH}));bake(()=>{mt(MAT.BRICK,[132,104,84]);wall(H,0,H.L,13,29,0,o);mt(MAT.SLATE,SLT);slope(H,0,H.L,29,0,36.2,-3);mt(MAT.LEAD,LEADC);const C=[[SW,V0+4],[SE,V0+4],[SE,VB-3],[SW,VB-3]];poly(C,36.36)});st();corn(H,0,H.L,28.7,.5,.35);
  // the brick link to the hotel, standing back
  {const H=F2(SW,21.5,-7.6,21.5,G,33);at(-5,21);const o=[];for(const[y0,y1]of[[16.2,17.9],[19.7,21.4],[23,24.7],[26.2,27.9]])o.push(op(H.L/2,.6,y0,y1,{D:.2}));mt(MAT.BRICK,tone(RB,.72));bake(()=>wall(H,0,H.L,G-.3,30.5,0,o));st(.9);for(const p of o)B.box(H,p.a-.15,p.z+.15,p.y0-.15,p.y0,0,.1,'flrtb');B.box(H,0,H.L,30.5,30.8,-.3,.15,'ftb');mt(MAT.LEAD,LEADC);bake(()=>poly([[-7.6,21.5],[SW,21.5],[SW,VB],[-7.6,VB]],30.6))}
}
// a way through the front to the concourse
function passage(s,w,y1,sp){const a=V0+.4,b=VB;at(s,24);const t=Math.max(7.6,sp??y1);for(const e of[-1,1]){const H=e<0?F2(s-w,b,s-w,a,G,t):F2(s+w,a,s+w,b,G,t);mt(MAT.STUCCO,[150,144,132]);B.panel(H,0,H.L,G-.2,t,0,[.45,.45,.35,.35]);ctx.colliders.push(['w',...P(s+e*w,a),...P(s+e*w,b)])}mt(MAT.PLAIN,[120,118,112]);poly([[s-w,a],[s+w,a],[s+w,b],[s-w,b]],t,-1);mt(MAT.YORK,[190,182,166],1);poly([[s-w,V0-.1],[s+w,V0-.1],[s+w,b+.1],[s-w,b+.1]],G+.06);B.flag=0;mt(MAT.PLAIN,[250,244,226]);for(let v=a+2;v<b;v+=3.4){B.emis=110;poly([[s-.9,v],[s+.9,v],[s+.9,v+.25],[s-.9,v+.25]],t-.02,-1);B.emis=0;ctx.glow.push([...P(s,v),t-.3,.5])}}
// ================================================================ the glass and iron porch
const CV=s=>-1.98+.02*(s-20),PC=[-1.82,19.77,41.89,64.6],CT=12.85;
function porch(){
  // one span of the fascia: W wall frame, from column to column
  // mi: 1 where the span turns the outer corner at its near (a) or far (z) end
  const span=(F,s0,s1,txt,mi=[0,0])=>{const a=s0,z=s1,m=(a+z)/2,y=CT;void y;for(const sg of[1,-1]){ // both sides
      const f=(d)=>sg>0?d:-.34-d;const bx=(p,q,h0,h1,d,c)=>{mt(MAT.PLAIN,c);B.q(F,[p,h0,f(d)],[q,h0,f(d)],[q,h1,f(d)],[p,h1,f(d)],[0,0,sg])},lip=(h0,h1,d0,d1,c)=>{mt(MAT.PLAIN,c);const l=Math.hypot(h1-h0,d1-d0),A=d=>mi[0]?-d:a-.3,Z=d=>mi[1]?F.L+d:z+.3;B.q(F,[A(d0),h0,f(d0)],[Z(d0),h0,f(d0)],[Z(d1),h1,f(d1)],[A(d1),h1,f(d1)],[0,-(d1-d0)/l,sg*(h1-h0)/l])};
      if(sg>0){lip(12.3,12.36,.03,.1,NAVY);lip(12.36,12.56,.1,.26,NAVY);lip(12.56,12.62,.26,.3,NAVY);lip(12.62,12.66,.3,.34,CRM);lip(12.66,12.69,.34,.34,LEADC);lip(12.69,12.73,.34,.38,CRM);lip(12.73,12.77,.38,.46,NAVY);lip(12.77,CT,.46,.5,NAVY);lip(CT,CT+.02,.5,-.1,NAVY);
        lip(11.55,11.59,.03,.11,NAVY);lip(11.59,11.68,.11,.13,NAVY);lip(11.68,11.73,.13,.03,NAVY);lip(11.4,11.5,.02,.07,CRM);lip(11.5,11.55,.07,.03,CRM);lip(11.34,11.4,.03,.03,NAVY)}
      const W0=mi[0]?0:a-.3,W1=mi[1]?F.L:z+.3;bx(W0,W1,11.37,sg>0?12.31:12.7,.02,sg>0?CRM:tone(CRM,.8));
      // valance over a flattened arch
      const n=low?6:22,Y=s=>{const k=Math.min(s-a,z-s),t=Math.min(1,Math.max(0,k-.35)/4.2);return 9.35+1.0*Math.sqrt(1-(1-t)**2.4)};mt(MAT.PLAIN,sg>0?CRM:tone(CRM,.8));const S=[];for(let i=0;i<=n;i++){const t=i/n;S.push(t<.5?a+(z-a)*.5*Math.pow(t*2,1.6):z-(z-a)*.5*Math.pow((1-t)*2,1.6))}
      for(let i=0;i<n;i++){const p=S[i],q=S[i+1];mt(MAT.PLAIN,sg>0?CRM:tone(CRM,.8));B.q(F,[p,Y(p),f(0)],[q,Y(q),f(0)],[q,11.36,f(0)],[p,11.36,f(0)],[0,0,sg]);mt(MAT.PLAIN,NAVY);B.q(F,[p,Y(p)-.1,f(.07)],[q,Y(q)-.1,f(.07)],[q,Y(q)+.1,f(.07)],[p,Y(p)+.1,f(.07)],[0,0,sg]);if(sg>0){const l=Math.hypot(q-p,Y(q)-Y(p)),nn=[(Y(q)-Y(p))/l,-(q-p)/l,0];B.q(F,[p,Y(p)-.1,-.41],[q,Y(q)-.1,-.41],[q,Y(q)-.1,.07],[p,Y(p)-.1,.07],nn,'t',[.6,.6,.7,.7])}}
      // pierced lilies
      if(!low||sg>0){mt(MAT.PLAIN,sg>0?[24,24,26]:[150,160,172]);const st=.37,N=Math.floor((z-a-1)/st);for(let i=0;i<=N;i++){const s=m+(i-N/2)*st,d=f(.008),dd=(p)=>B.q(F,...p.map(q=>[s+q[0],q[1],d]),[0,0,sg]);const lo=Y(s)+.3;if(low){dd([[-.045,lo],[.045,lo],[.045,11.26],[-.045,11.26]]);continue}dd([[0,11.08],[.05,11.17],[0,11.29],[-.05,11.17]]);dd([[0,11.02],[.125,10.96],[.1,11.06],[0,11.08]]);dd([[0,11.02],[-.125,10.96],[-.1,11.06],[0,11.08]]);if(lo<10.95){dd([[-.011,lo],[.011,lo],[.011,11.04],[-.011,11.04]]);dd([[0,lo-.05],[.035,lo],[0,lo+.05],[-.035,lo]])}}}}
    if(txt){const q=ctx.txt('London Victoria Station','hum');if(q){const h=.74,w=7.4;for(const[x,d]of[[-.016,.03],[.016,.04]])sign(B,F,m-w/2+x,m+w/2+x,11.63,11.63+h,d,q,[30,36,62])}}
    };
  const col=(s,v)=>{const p=P(s,v);at(s,v);const o=(pr,c,n=low?5:8,r0=PI/8)=>{mt(MAT.PLAIN,c);B.lathe(p[0],p[1],pr,n,{a0:r0+Math.atan2(-.4117,.91132),a1:r0+Math.atan2(-.4117,.91132)+2*PI})};
    bake(()=>o([[0.430,G-.1],[0.430,G+.12],[0.378,G+.2],[0.378,G+.95],[0.430,G+1.05],[0.430,G+1.15],[0.327,G+1.25]],NAVY));o([[0.310,G+1.2],[0.310,G+2.4]],NAVY);o([[0.378,G+2.4],[0.396,G+2.5],[0.378,G+2.62],[0.284,G+2.7]],NAVY);o([[0.284,G+2.7],[0.284,G+2.76]],WH);o([[0.267,G+2.76],[0.249,G+4.3]],NAVY);o([[0.284,G+4.3],[0.284,G+4.36]],WH);o([[0.344,G+4.36],[0.361,G+4.48],[0.292,G+4.6]],NAVY);o([[0.284,G+4.6],[0.284,G+4.95]],RED);o([[0.310,G+4.95],[0.430,G+5.12],[0.482,G+5.2],[0.482,G+5.3],[0.258,G+5.34]],NAVY);
    if(!low)for(let i=0;i<8;i++){const a=i*PI/4+Math.atan2(-.4117,.91132),n=[cos(a),sin(a)],t=[-n[1],n[0]],H=(r,w)=>{const c=[p[0]+n[0]*r,p[1]+n[1]*r],F=new Frame([[c[0]-t[0]*w,c[1]-t[1]*w],[c[0]+t[0]*w,c[1]+t[1]*w]]);F.R=null;return F};const ol=(F,y0,y1,c,k=.028)=>{mt(MAT.PLAIN,c);const l=F.L;B.panel(F,0,k,y0,y1,.006);B.panel(F,l-k,l,y0,y1,.006);B.panel(F,0,l,y0,y0+k,.006);B.panel(F,0,l,y1-k,y1,.006)};ol(H(.316,.075),G+1.35,G+2.28,[206,180,60]);ol(H(.272,.078),G+2.85,G+4.24,WH)}
    ctx.colliders.push([p[0],p[1],.5])};
  // the square pier over a column, chequered red and white between navy bands
  const pier=(F,s)=>{const w=.33,d=.05;mt(MAT.PLAIN,NAVY);B.box(F,s-w,s+w,9.3,11.4,-.39,d,'flrb');if(low){mt(MAT.PLAIN,RED);B.panel(F,s-w*.75,s+w*.75,9.5,11.25,d+.01);return}for(let k=0;k<5;k++)for(const e of[-1,1])for(const[q,o,c]of[[.13,.008,WH],[.09,.014,RED]]){const y=9.45+k*.39;mt(MAT.PLAIN,c);B.panel(F,s+e*.155-q,s+e*.155+q,y+(.13-q)*.4,y+.27-(.13-q)*.4,d+o)}};
  // front
  const E=s=>[s,CV(s)];for(let i=0;i<3;i++){const[a,b]=[PC[i],PC[i+1]],F=fr(P(...E(b)),P(...E(a)),0,0);at((a+b)/2,CV((a+b)/2));span(F,i===2?.2:.36,F.L-.36,1,[0,i===0?1:0]);pier(F,F.L);if(i===0){}}
  for(let i=0;i<3;i++)col(PC[i],CV(PC[i])+.1);
  {const a=CV(PC[0]),F=fr(P(PC[0],a),P(PC[0],V0),0,0);at(PC[0],8);span(F,.36,F.L-.2,1,[1,0]);
    pier(F,0)}
  // three hipped roofs of glass
  const ye=12.62,yr=15.32,vr=7.9,vb=V0,ve=s=>CV(s)-.05;const RG=[[PC[0],PC[1],9.0,10.8],[PC[1],PC[2],20.9+6.5,20.9+13.5],[PC[2],PC[3],45.5,57.6]];RG[0]=[PC[0],PC[1],5.0,10.8];RG[1]=[PC[1],PC[2],26.5,34.4];
  for(const[a,b,r0,r1]of RG){const c=[[a,ve(a)],[b,ve(b)],[b,vb],[a,vb]];const pl=(Pt,n)=>{at((a+b)/2,7);for(const k of[1,-1]){mt(MAT.PLAIN,k>0?[178,174,148]:[206,208,202]);B.emis=k>0?0:70;const I=Pt.map(p=>{const q=P(p[0],p[1]);return B.v(q[0],q[1],p[2]-(k<0?.05:0),(n[0]*.91132-n[1]*.4117)*k,(-n[0]*.4117-n[1]*.91132)*k,n[2]*k,p[0],p[1],1/2048,1/2048,1)});for(let i=1;i<Pt.length-1;i++)B.tri(I[0],I[i],I[i+1])}B.emis=0};
    pl([[a,c[0][1],ye],[b,c[1][1],ye],[r1,vr,yr],[r0,vr,yr]],[0,-.27,.96]);pl([[b,vb,ye+.5],[a,vb,ye+.5],[r0,vr,yr],[r1,vr,yr]],[0,.27,.96]);pl([[a,vb,ye+.5],[a,c[0][1],ye],[r0,vr,yr]],[-.35,0,.93]);pl([[b,c[1][1],ye],[b,vb,ye+.5],[r1,vr,yr]],[.35,0,.93]);
    // glazing bars, ridge and hips
    at((a+b)/2,7);const bar3=(p,q,w,t,c)=>{mt(MAT.PLAIN,c);rod(p,q,w,t)};const n=low?0:Math.round((b-a)/1.55);for(let i=1;i<n;i++){const s=a+(b-a)*i/n;for(const e of[0,1]){const y0=e?ye+.5:ye,v0=e?vb:ve(s);let k=1;if(s<r0)k=(s-a)/(r0-a);else if(s>r1)k=(b-s)/(b-r1);bar3([s,v0,y0+.03],[s,v0+(vr-v0)*k,y0+(yr-y0)*k+.03],.05,.09,[206,204,194])}}
    for(const[p,q]of[[[r0,vr,yr+.05],[r1,vr,yr+.05]],[[a,c[0][1],ye],[r0,vr,yr]],[[a,vb,ye+.5],[r0,vr,yr]],[[b,c[1][1],ye],[r1,vr,yr]],[[b,vb,ye+.5],[r1,vr,yr]]])bar3(p,q,.2,.12,[128,136,142]);
    // lattice girders below, and lamps
    const TR=low?3:5;for(let i=0;i<=TR;i++){const s=a+.3+(b-a-.6)*i/TR;truss([s,ve(s)+.3,10.9],[s,vb,10.9],1.35,low?4:9)}for(const v of low?[7.9]:[3.2,7.9,12.6])truss([a+.3,v,11.0],[b-.3,v,11.0],1.3,low?5:12);
    for(let i=0;i<4;i++)for(const v of[2.6,10.4]){const s=a+(b-a)*(i+.5)/4,p=P(s,v);mt(MAT.PLAIN,[196,200,204]);B.lathe(p[0],p[1],low?[[.06,10.5],[.3,9.97]]:[[.04,11],[.04,10.35],[.2,10.25],[.3,10.0],[.3,9.95]],low?4:8);B.emis=150;mt(MAT.PLAIN,[255,246,226]);B.lathe(p[0],p[1],low?[[.29,9.96],[0,9.82]]:[[.29,9.96],[.2,9.84],[0,9.8]],low?4:8);B.emis=0;ctx.glow.push([p[0],p[1],9.7,.8])}}
  // gutters in the valleys and a low rail along the eaves
  for(const s of[PC[1],PC[2]]){mt(MAT.LEAD,LEADC);at(s,8);const H=fr(P(s,vb),P(s,CV(s)),0,0);B.box(H,0,H.L,ye-.15,ye+.02,-.3,.3,'flrtb');truss([s,vb,10.95],[s,CV(s)+.3,10.95],1.5,low?5:11)}
  for(let i=0;i<3;i++){const F=fr(P(...E(PC[i+1])),P(...E(PC[i])),0,0);at((PC[i]+PC[i+1])/2,0,'hi');mt(MAT.PLAIN,[62,66,74],0);B.box(F,0,F.L,CT+.38,CT+.42,-.5,-.46,'fbt');const n=Math.round(F.L/1.5);for(let j=0;j<=n;j++)B.box(F,F.L*j/n-.02,F.L*j/n+.02,CT,CT+.42,-.5,-.46,'flr')}
  // the red-framed digital clock that hangs under the girders
  {at(24,4);const F=fr(P(26,4.2),P(22.8,4.2),0,0);mt(MAT.PLAIN,[150,38,34]);blk(F,0,3.2,9.6,10.5,-.3,.0,'flrtb');mt(MAT.PLAIN,[20,22,20]);B.panel(F,.12,3.08,9.72,10.38,.01);const q=ctx.txt('13:51','sans');if(q){B.emis=120;sign(B,F,.55,2.65,9.72,10.38,.03,q,[160,230,90]);B.emis=0}mt(MAT.PLAIN,NAVY);for(const s of[.5,2.7])B.box(F,s-.03,s+.03,10.5,11.2,-.18,-.12,'flr')}
  // the glass shop front built out over the pavement
  {const a=8.8,b=20.6,v=13.9,y=8.6,Cn=[[b,v],[a,v],[a,V0]],Dn=[[b,V0],[b,v]];at(15,15);for(const[p,q]of[[Cn[0],Cn[1]],[Cn[1],Cn[2]],[Dn[0],Dn[1]]]){const F=F2(...p,...q,0,0),n=Math.max(1,Math.round(F.L/2.4)),w=F.L/n;mt(MAT.PLAIN,[40,42,46]);B.box(F,0,F.L,G-.1,G+.25,-.2,.04,'ft');B.box(F,-.05,F.L+.05,y-.35,y,-.2,.06,'flrtb');for(let i=0;i<=n;i++)B.box(F,i*w-.06,i*w+.06,G,y,-.1,.06,'flr');for(let i=0;i<n;i++)glass(B,F,i*w+.06,(i+1)*w-.06,G+.25,y-.35,0,5,40+i*7,[40,42,46]);ctx.colliders.push(['w',...P(...p),...P(...q)]);if(F.L>6){for(const[t,x,w]of[['M&S FOOD',2.6,2.6],['COFFEE',9,2]]){const z=ctx.txt(t,'sans');if(z){B.emis=70;sign(B,F,x-w/2,x+w/2,7.3,7.75,.08,z,[240,240,232]);B.emis=0}}}}mt(MAT.PLAIN,[62,64,68]);poly([[a,v],[b,v],[b,V0],[a,V0]],y)}
  // bollards along the kerb
  mt(MAT.PLAIN,[30,31,34]);for(let s=1.5;s<62;s+=2.1){const p=P(s,8.6);at(s,8.6,'hi');B.lathe(p[0],p[1],low?[[.11,G-.1],[.11,G+1],[0,G+1.06]]:[[.11,G-.1],[.1,G+.9],[.12,G+.93],[.12,G+1],[.07,G+1.05],[0,G+1.06]],low?5:7);ctx.colliders.push([p[0],p[1],.14])}
}
// ================================================================
// pavement under the porch and in front of the doors, where the map has the station's footprint
function pavement(){const S=[-7.5,-2,...Array.from({length:17},(_,i)=>2+i*4),65.7],W=[-2.4,1.5,5.5,9.5,13.3,17];const h=(s,v)=>ctx.raw(...P(s,v))+.03,N=[0,0,1];for(let i=0;i<S.length-1;i++)for(let j=0;j<W.length-1;j++){const a=S[i],b=S[i+1],p=W[j],q=W[j+1];if(p<9&&b<=-2)continue;at((a+b)/2,(p+q)/2);mt(MAT.YORK,[176,170,158],1);bake(()=>K.Q3([[a,p,h(a,p)],[b,p,h(b,p)],[b,q,h(b,q)],[a,q,h(a,q)]],N))}B.flag=0}
const GONE=new Set([24560,24558,24559,24608]);
export const deck=(x,y)=>{const[s,v]=SV(x,y);return floorAt(s,v)};
export function plan(c){const D=c.D;for(const b of D.b)if(GONE.has(b.i)||GONE.has(b.o))b.hero='victoria';
  const inside=(x,y)=>{const[s,v]=SV(x,y);return s>-3.5&&s<116&&v>-7.5&&v<31||s>-7&&s<160&&v>=31&&v<152},court=(x,y)=>{const[s,v]=SV(x,y);return s>-16&&s<116&&v>-24&&v<17};
  const keep=D.pt.tree.map(t=>!inside(t[0],t[1])&&!court(t[0],t[1]));D.pt.tree=D.pt.tree.filter((_,i)=>keep[i]);if(D.th)D.th=D.th.filter((_,i)=>keep[i]);
  for(const k in c.inst)if(Array.isArray(c.inst[k]))c.inst[k]=c.inst[k].filter(q=>{if(typeof q[0]!=='number')return true;const[s,v]=SV(q[0],q[1]);if(k==='person'||k==='pigeon')return!(s>-3.5&&s<116&&v>15.5&&v<32)&&!(s>64&&s<116&&v>-6&&v<15);if(k==='planter')return!court(q[0],q[1]);return!inside(q[0],q[1])||k==='lamp'&&v<-7});
  if(D.fence)D.fence=D.fence.filter(f=>!f[1].some(p=>inside(p[0],p[1])));if(D.gates)D.gates=D.gates.filter(g=>!inside(g[0],g[1]));openGround(D)}
export function build(c){ctx=c;B=c.B;low=B.low;K.init(c);K.SOOT.k=.66;brighton();pavement();porch();K.SOOT.k=.42;chatham();K.SOOT.k=1;station()}
