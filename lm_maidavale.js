// Maida Vale Station, Bakerloo line (Stanley A. Heaps, 1915), survey building 17469, with its lower wing along Randolph Avenue (17473, now a restaurant).
// Plan from the survey; openings, arches, letters and heights measured on photographs with solved cameras. Metres above sea level.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
import{ug,claim,OX,OXD,OXL,FAI,NAVY,BLUE,IVORY,BLACK,IRON,E}from'./lm_ug_kit.js?v=8b7ed1b1';
export const NUM=[17469,17473];
const E0=[-4371.18,2242.34],E1=[-4381.56,2234.87],W0=[-4382.57,2230.92],W1=[-4376.44,2222.35],R1=[-4371.81,2216.05],R2=[-4364.14,2221.56],R3=[-4366.55,2224.68],R4=[-4363.36,2227.26],IN=[-4365.78,2230.22],E9=[-4363.51,2231.9];
const OUT=[E0,E1,W0,W1,R1,R2,R3,R4,IN,E9];
export function plan(ctx){claim(ctx,NUM,'maidavale',[OUT,[[-4379.5,2237.3],[-4384.4,2236.6],[-4385,2230],[-4381.2,2228]]])}
export function build(ctx){
  const K=ug(ctx),{B,low,set,bake,fr,at,fine,mld,run,op,wall,jamb,back,pane,arc,ring,disc,box,slab,poly,pl,blocks,cut,caps,say,roundel,lantern,iron,crv,room}=K;
  B.R=null;B.ao=1;B.flag=0;B.emis=0;
  const G=31.3,SILL=34.47,CR=35.35,TOP=37.1,FR=[120,122,122],SHF=[52,60,66],PW=.38;
  const sayW=(F,t,c,y,H,d,col,w,f='hum')=>{const q=ctx.txt(t,f);if(q)say(F,t,c,y,H,d,col,f,w/(q.w/64*H))};
  // ---- one bay: c its middle, a..z between its piers, hw half the width of the arched light
  const arch=b=>({...op(b.c,2*b.hw,SILL,CR,CR-SILL,{seg:1,n:low?6:14})});
  function bayUp(F,b){const{c,a,z,hw}=b,H=CR-SILL,R=(hw*hw+H*H)/2/H,yc=CR-R,rx=Math.min(hw,(Math.min(c-a,z-c)+.04)*R/(R+PW)),t=Math.acos(rx/R);at(F,c);
    pl(OX);bake(true,()=>arc(F,c,yc,low?[[R,-.02],[R+.02,.05],[R+PW*.5,.13],[R+PW-.03,.11],[R+PW,0]]:[[R,-.06],[R,.03],[R+.05,.07],[R+.09,.03],[R+.15,.03],[R+.19,.09],[R+.25,.12],[R+.3,.1],[R+.32,.07],[R+.36,.07],[R+PW,0]],low?12:22,t,Math.PI-t));
    // long wedge stones over the arch, drawn by their joints
    fine(F,c,()=>{pl(OXD);for(let i=1;i<10;i++){const u=Math.PI/2+(i-5)*.155,q=(r,w)=>[c+Math.cos(u)*r+Math.sin(u)*w,yc+Math.sin(u)*r-Math.cos(u)*w],r1=Math.min((35.88-yc)/Math.sin(u),R+1.1),r0=R+PW;if(r1<r0+.05)continue;const p=[q(r0,-.006),q(r0,.006),q(r1,.006),q(r1,-.006)];if(p.some(v=>v[0]<a||v[0]>z))continue;B.q(F,...[p[1],p[0],p[3],p[2]].map(v=>[...v,.016]),[0,0,1])}});
    // three lights with lozenge bars, parted by two stout mullions
    const p=arch(b),d=-.26,m=hw*.27,w=hw*.17,L=[[p.a,c-m-w],[c-m,c+m],[c+m+w,p.z]];pl(OX);jamb(F,p,0,d);for(const[x0,x1]of[[c-m-w,c-m],[c+m,c+m+w]])box(F,x0,x1,SILL,crv(p,c+m)+.02,d,-.07,'flr');
    for(const[x0,x1]of L){const q={a:x0,z:x1,y0:SILL,y1:CR,r:.001},y=x=>Math.min(crv(p,Math.max(p.a+.001,Math.min(p.z-.001,x))),CR);at(F,c);const M0=B.M;
      pl([26,28,32]);const n=low?3:6;for(let i=0;i<n;i++){const u=x0+(x1-x0)*i/n,v=x0+(x1-x0)*(i+1)/n;B.q(F,[u,SILL,d],[v,SILL,d],[v,y(v),d],[u,y(u),d],[0,0,1],'f',[.8,.8,.6,.6])}
      pl(IVORY);const e=.035,f=d+.05;box(F,x0,x0+e,SILL,y(x0+e),d,f,'flr');box(F,x1-e,x1,SILL,y(x1-e),d,f,'flr');box(F,x0,x1,SILL,SILL+e,d,f,'ft');if(!low)box(F,x0,x1,SILL+.07,SILL+.07+e*.7,d,f,'ft');
      for(let i=0;i<n;i++){const u=x0+(x1-x0)*i/n,v=x0+(x1-x0)*(i+1)/n;for(const o of low?[0]:[0,.09]){if(y(u)-o<SILL+.06&&y(v)-o<SILL+.06)continue;B.q(F,[u,y(u)-o-e,f],[v,y(v)-o-e,f],[v,y(v)-o,f],[u,y(u)-o,f],[0,0,1])}}
      // lozenges, clipped to the light
      const g=(x1-x0)/2,cx=(x0+x1)/2,th=low?.022:.016;for(const k of[1,-1])for(let j=-3;j<=3;j++){let s0=null,s1=null;const h=s=>SILL+.1+(CR-SILL-.1)/2+k*(s-cx)*1.05+j*g*1.05;for(let i=0;i<=24;i++){const s=x0+.02+(x1-x0-.04)*i/24,ok=h(s)>SILL+.08&&h(s)<y(s)-.1;if(ok){if(s0===null)s0=s;s1=s}}if(s0===null||s1-s0<.06)continue;B.q(F,[s0,h(s0)-th*1.3,f-.01],[s1,h(s1)-th*1.3,f-.01],[s1,h(s1)+th*1.3,f-.01],[s0,h(s0)+th*1.3,f-.01],[0,0,1])}}
    // the beam under the arch with its row of small blocks
    at(F,c);pl(OX);bake(true,()=>mld(F,a,z,[[-.2,34.22],[-.02,34.22],[.01,34.26],[.03,34.34],[.07,34.37],[.07,34.44],[-.26,34.48]]));if(!low){at(F,c,'hi');const n=Math.round((z-a)/.085);for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;B.box(F,s-.024,s+.024,34.28,34.34,.0,.05,'flrb',.9)}}
    // faience panel, its mouldings below
    at(F,c);pl(OX);bake(true,()=>mld(F,a,z,[[0,35.9],[.03,35.91],[.03,35.97],[.05,35.98],[.05,36.03],[.09,36.05],[.09,36.1],[.02,36.12]]))}
  const panel=(F,a,z,t,o={})=>{at(F,(a+z)/2);set(MAT.PLAIN,FAI);box(F,a,z,36.12,36.58,0,.03,'flrt');fine(F,(a+z)/2,()=>{pl([168,164,150]);const n=Math.round((z-a)/.38);for(let i=1;i<n;i++){const s=a+(z-a)*i/n;B.panel(F,s-.004,s+.004,36.12,36.58,.036)}});if(t){const w=(z-a)*(o.w||.7),c=(a+z)/2;caps(F,t,c-w/2,c+w/2,36.18,36.53,.03,[26,26,28],{t:o.t||.23,th:.024,serif:1,k:.84})}};
  // UNDERGROUND on dark tiles, the first and last letters tall, white bars over and under the rest
  const under=(F,a,z)=>{const c=(a+z)/2,w=z-a,u=w*.135;at(F,c);pl(IVORY);box(F,a,z,36.13,36.58,0,.03,'flrt');pl([24,26,40]);B.panel(F,a+.025,z-.025,36.155,36.555,.046);pl(IVORY);for(const[y0,y1]of[[36.16,36.205],[36.5,36.545]])B.panel(F,a+u+.03,z-u-.03,y0,y1,.066);cut(F,'U',a+.06,a+u-.02,36.19,36.53,.046,IVORY,{t:.2,th:.026,sx:1.1*w/3.6});cut(F,'D',z-u+.03,z-.06,36.19,36.53,.046,IVORY,{t:.2,th:.026,sx:1.1*w/3.6});cut(F,'NDERGROUN',a+u+.07,z-u-.07,36.235,36.475,.046,IVORY,{t:.18,th:.026,sx:Math.min(1,w/3.3)})};
  // pier with a little arched head under a stepped block
  const pier=(F,a,z,o={})=>{const c=(a+z)/2,w=(z-a)/2;at(F,c);pl(OX);const D=.12;bake(true,()=>{box(F,a,z,G-.3,35.16,0,D,'flr');box(F,a+.05,z-.05,35.84,36.62,0,.1,'flrb');box(F,a+w*.35,z-w*.35,35.7,35.84,0,.1,'flrb')});
    if(!low){const P=F.at(a,D).slice(0,2),Q=F.at(z,D).slice(0,2);blocks(fr(P,Q),0,z-a,32.16,35.14,[],OX,{bw:.44,bh:.25,seed:11+(a*13|0)});const P2=F.at(a+.05,.1).slice(0,2),Q2=F.at(z-.05,.1).slice(0,2);blocks(fr(P2,Q2),0,z-a-.1,35.86,36.6,[],OX,{bw:.44,bh:.245,seed:5+(a*7|0)})}at(F,c);
    bake(true,()=>{pl(OX);mld(F,a,z,[[D,G-.3],[.19,G-.3],[.19,31.98],[.2,32.02],[.16,32.07],[.17,32.11],[D,32.16]]);for(const[x,y]of[[a,a+w*.34],[z-w*.34,z]])mld(F,x,y,[[D,35.06],[.15,35.1],[.2,35.14],[.2,35.2],[.14,35.24],[0,35.3]]);const r=w*.68;pl(OXD);B.panel(F,c-r,c+r,35.1,35.2,.03);disc(F,c,35.2,r,.03,16);pl(OX);arc(F,c,35.2,[[r,.03],[r,D],[r+.05,.18],[r+.12,.2],[r+.18,.14],[r+.2,0]],14,0,Math.PI,.92)});
    if(o.lamp!==0)lantern(F,c+(o.lamp||0),34.72,.95)};
  const window3=(F,b)=>{const{c,hw}=b,m=hw*.27,w=hw*.17;return[[c-hw,c-m-w],[c-m,c+m],[c+m+w,c+hw]].map(([x,y])=>op((x+y)/2,y-x,32.35,34.2))};
  const glaze3=(F,b,W)=>{for(const p of W){at(F,b.c);pl(OX);jamb(F,p,0,-.26);pane(F,p,-.24,4,IVORY,{fw:1,seed:p.a*30|0});pl(IVORY);const e=.032,d=-.24,f=-.19,w=p.z-p.a;box(F,p.a,p.a+e,p.y0,p.y1,d,f,'flr');box(F,p.z-e,p.z,p.y0,p.y1,d,f,'flr');box(F,p.a,p.z,p.y0,p.y0+e*1.4,d,f,'ft');box(F,p.a,p.z,p.y1-e,p.y1,d,f,'fb');box(F,p.a,p.z,33.5,33.5+e*1.6,d,f,low?'f':'ftb');
      const n=low?2:4;for(let i=1;i<n;i++)box(F,p.a+w*i/n-.009,p.a+w*i/n+.009,p.y0,p.y1,d,f-.015,low?'f':'flr');for(let y=p.y0+.235;y<p.y1-.1;y+=low?.58:.235)box(F,p.a,p.z,y-.009,y+.009,d,f-.015,low?'f':'ftb')}
    at(F,b.c);pl(OX);bake(true,()=>mld(F,b.a,b.z,[[0,32.14],[.05,32.17],[.07,32.24],[.12,32.28],[.12,32.33],[-.24,32.36]]))};
  // dark painted shop front between piers: glass, a middle post, top lights, panelled stall
  const shop=(F,a,z,y1,o={})=>{const c=(a+z)/2,d=-.22,p=op(c,z-a,G-.3,y1);at(F,c);pl(OX);jamb(F,p,0,d,{sill:0});pl(SHF);box(F,a,z,G-.3,31.9,d-.1,d+.08,'ft');const g=op(c,z-a-.1,31.9,y1);room(F,g.a,g.z,31.9,y1,d,-1.9,o);const X=o.posts||[a+.06,c,z-.06];for(const s of X)box(F,s-.045,s+.045,31.9,y1,d,d+.09,low?'f':'flr');box(F,a,z,33.83,33.91,d,d+.09,low?'f':'ftb');box(F,a,z,y1-.09,y1,d,d+.09,'fb');
    fine(F,c,()=>{pl([66,75,82]);for(let i=0;i<X.length-1;i++){const q=X[i]+.13,r=X[i+1]-.13,T=.025;for(const[u,v,y,w]of[[q,r,31.78,31.78+T],[q,r,31.5,31.5+T],[q,q+T,31.5,31.8],[r-T,r,31.5,31.8]])box(F,u,v,y,w,d+.08,d+.1,'flrtb')}pl([176,168,150]);box(F,a,z,G-.3,31.42,d,d+.1,'ft')})};
  // ---- the two street fronts and the cut-off corner between them
  const y0=31.2,FE=fr(E0,E1,y0,37.1),FS=fr(E1,W0,y0,37.1),FW=fr(W0,W1,y0,37.1),LE=FE.L,LS=FS.L,LW=FW.L;
  const wB=[{a:1.12,z:4.88,c:3.0,hw:1.74},{a:6.05,z:9.43,c:7.74,hw:1.67}],eB=[{a:2.25,z:4.72,c:3.48,hw:1.18},{a:5.48,z:8.15,c:6.81,hw:1.28},{a:9.02,z:11.84,c:10.43,hw:1.38}],sB={a:.27,z:LS-.27,c:LS/2,hw:1.52};
  const wWin=window3(FW,wB[0]),uWin=window3(FE,eB[2]),exW=op(7.55,.66,32.35,34.2),slot=op(1.18,.66,32.3,35.3);
  const OP=new Map([[FW,[...wB.map(arch),...wWin,op(7.74,3.38,G-.3,34.22)]],[FE,[...eB.map(arch),...uWin,exW,op(3.485,2.47,G-.3,34.22),op(6.24,1.52,G-.3,34.22),slot]],[FS,[arch(sB),op(sB.c,3.3,G-.3,34.22)]]]);
  for(const[F,O]of OP){at(F,F.L/2);bake(true,()=>{pl(OX);wall(F,0,F.L,G-.3,36.66,O)});if(!low){blocks(F,0,F.L,35.3,35.88,O.map(o=>o.r>.1?{...o,a:o.a-.25,z:o.z+.25,y1:o.y1+PW,y0:34,r:.01}:o),OX,{bw:.5,bh:.29,seed:21});blocks(F,0,F.L,G-.1,32.12,O,OX,{bw:.52,bh:.24,seed:9})}}
  for(const b of wB)bayUp(FW,b);for(const b of eB)bayUp(FE,b);bayUp(FS,sB);
  under(FW,1.2,4.8);panel(FW,6.1,9.4,'STATION');panel(FE,.84,1.53,'');panel(FE,2.34,4.64,'MAIDA VALE',{w:.9,t:.16});panel(FE,5.55,8.1,'EXIT',{w:.42});under(FE,9.1,11.76);panel(FS,.27,LS-.27,'ENTRANCE',{w:.8});
  pier(FW,0,1.1,{lamp:0});pier(FW,4.9,6.03,{lamp:.02});pier(FW,9.45,LW,{lamp:.1});pier(FE,0,.72,{lamp:0});pier(FE,1.66,2.23,{lamp:0});pier(FE,4.74,5.46,{});pier(FE,8.17,9.0,{});pier(FE,11.86,LE,{lamp:0});
  // rope mouldings on the two corners
  for(const[F,s]of[[FS,0],[FS,LS]]){at(F,s);const p=F.at(s,-.02);pl(OXL);B.lathe(p[0],p[1],low?[[.07,34.9],[.07,36.6]]:Array.from({length:30},(_,i)=>[.065+.014*(i%2),34.85+i*.06]),low?5:8)}
  // cornice: egg and dart, blocks, overhanging top; carried round the end of the parapet
  {const t=[(W1[0]-W0[0])/LW,(W1[1]-W0[1])/LW],n=[t[1],-t[0]],back1=[W1[0]-n[0]*.36,W1[1]-n[1]*.36];
    bake(true,()=>{pl(OX);run([E0,E1,W0,W1,back1],[[.02,36.58],[.05,36.6],[.06,36.63],[.13,36.7],[.15,36.72],[.15,36.86],[.36,36.87],[.38,36.93],[.42,36.96],[.43,37.06],[.05,37.1],[-.34,37.1]],{sel:'hero'});const g=fr(W1,back1);at(g,.1);B.panel(g,0,g.L,34.9,36.6);});
    pl([128,128,124]);run([E0,E1,W0,W1,back1],[[.43,37.06],[.45,37.06],[.45,37.1],[.3,37.12],[-.34,37.12]],{sel:'hero'});
    if(!low)for(const F of[FE,FS,FW]){const N=Math.round(F.L/.4),q=F.L/N;for(let i=0;i<N;i++){const s=(i+.5)*q;at(F,s,'hi');pl(OX);B.box(F,s-.1,s+.1,36.74,36.87,.14,.33,'flrb',.9);B.box(F,s-.11,s+.11,36.83,36.87,.14,.35,'flrb',.9)}const M=Math.round(F.L/.155),r=F.L/M;for(let i=0;i<M;i++){const s=(i+.5)*r;at(F,s,'hi');pl(OXL);B.q(F,[s-.045,36.69,.13],[s,36.61,.1],[s+.045,36.69,.13],[s,36.715,.165],[0,-.4,.9]);pl(OXD);B.q(F,[s+r/2-.012,36.61,.075],[s+r/2+.012,36.61,.075],[s+r/2+.02,36.71,.155],[s+r/2-.02,36.71,.155],[0,-.4,.9])}}}
  // ---- Randolph Avenue openings
  glaze3(FW,wB[0],wWin);shop(FW,6.05,9.43,34.22,{seed:17});
  {at(FW,9.99,'hi');pl([40,42,44]);box(FW,9.8,10.2,32.55,33.1,.12,.17,'flrtb');pl([226,224,214]);B.panel(FW,9.84,10.16,32.59,33.06,.172);fine(FW,10,()=>{pl([120,118,112]);for(let y=32.66;y<33;y+=.06)B.panel(FW,9.89,10.1,y,y+.018,.174)})}
  fine(FW,7.7,()=>say(FW,'BANANA TREE',7.2,32.2,.2,-.2,[232,232,226],'sans',.7));
  // ---- Elgin Avenue openings: estate agent's shop, the way out, the booking-hall window
  glaze3(FE,eB[2],uWin);{const p=exW;at(FE,7.55);glaze3(FE,{a:7.02,z:8.13,c:7.57},[p])}
  {const b=eB[0];shop(FE,2.25,4.72,34.22,{tables:0,posts:[2.31,3.06,3.75,4.66]});at(FE,b.c);pl([222,222,216]);box(FE,2.25,4.72,33.84,34.24,-.2,.1,'flrtb');fine(FE,b.c,()=>{pl([40,42,46]);B.panel(FE,3.26,3.7,33.9,34.18,.104);pl([232,234,232]);for(let i=0;i<2;i++)for(let j=0;j<4;j++)B.panel(FE,2.44+i*.7,2.96+i*.7,32.16+j*.38,32.43+j*.38,-.19)})}
  {const p=slot;at(FE,1.1);pl(OX);jamb(FE,p,0,-.14);pane(FE,p,-.14,0,IVORY,{seed:3,fw:.66});pl([206,206,200]);box(FE,.83,1.49,33.85,34.45,-.14,.02,'flrtb');fine(FE,1.1,()=>{pl([60,62,64]);disc(FE,1.3,34.22,.16,.025,12)});pl(OX);box(FE,.76,1.56,32.2,32.3,0,.08,'flrtb')}
  const hall=(F,a,z,D,o={})=>{const y1=34.22,fl=G+.05,p=op((a+z)/2,z-a,G-.3,y1);at(F,p.a);pl(OX);jamb(F,p,0,-.5,{sill:0});bake(true,()=>{set(MAT.YORK,[132,128,120]);B.q(F,[a,fl,0],[z,fl,0],[z,fl,D],[a,fl,D],[0,1,0],'t',[.9,.9,.5,.5]);for(const[s,g]of[[a,1],[z,-1]]){pl([30,62,48]);B.q(F,[s,fl,-.5],[s,fl,D],[s,32.7,D],[s,32.7,-.5],[g,0,0],'s',[.7,.45,.45,.7]);pl([140,134,114]);B.q(F,[s,32.7,-.5],[s,32.7,D],[s,y1,D],[s,y1,-.5],[g,0,0],'s',[.7,.45,.35,.55])}pl([120,116,104]);B.q(F,[a,y1,-.5],[z,y1,-.5],[z,y1,D],[a,y1,D],[0,-1,0],'t',[.5,.5,.3,.3]);pl([30,62,48]);B.panel(F,a,z,fl,32.7,D,[.45,.45,.5,.5]);pl([140,134,114]);B.panel(F,a,z,32.7,y1,D,[.5,.5,.4,.4])});
    pl([14,14,16]);const m=(a+z)/2,w=Math.min(.95,(z-a)*.3);box(F,m-w,m+w,fl,33.6,D,D+.05,'f');pl([238,232,212]);B.emis=140;B.flag=6;B.q(F,[a+.3,y1-.02,D*.5],[z-.3,y1-.02,D*.5],[z-.3,y1-.02,D*.5-.14],[a+.3,y1-.02,D*.5-.14],[0,-1,0],'t');B.emis=0;B.flag=0};
  hall(FE,5.48,7.0,-2.6);{at(FE,6.2);pl([44,46,48]);for(const s of[5.52,6.68])for(let i=0;i<5;i++)box(FE,s+i*.06,s+i*.06+.016,G,34.1,-.5,-.46,low?'f':'flr')}
  hall(FS,sB.c-1.65,sB.c+1.65,-3.4);
  {const F=FS,c=sB.c,a=c-1.65,z=c+1.65;at(F,c);pl(IRON);fine(F,c,()=>{box(F,a,z,33.66,33.71,-.2,-.15,'ftb');for(let i=0;i<5;i++){const x0=a+(z-a)*i/5,x1=a+(z-a)*(i+1)/5;box(F,x0-.01,x0+.02,33.7,34.2,-.19,-.16,'flr');for(const[u,v]of[[33.72,34.18],[34.18,33.72]])B.q(F,[x0,u-.012,-.17],[x1,v-.012,-.17],[x1,v+.012,-.17],[x0,u+.012,-.17],[0,0,1])}for(const s0 of[a+.03,z-.3])for(let i=0;i<5;i++)box(F,s0+i*.055,s0+i*.055+.014,G,33.66,-.2,-.17,'flr')})
    for(const s of[.21,LS-.21]){at(F,s,'hi')}}
  // station boards beside the way in
  for(const[F,s]of[[FW,.56],[FE,LE-.56]]){at(F,s,'hi');pl([20,26,46]);box(F,s-.42,s+.42,31.8,33.95,.12,.2,'flrtb');pl([190,214,208]);B.panel(F,s-.34,s+.34,32.35,33.38,.204);pl(IVORY);if(!low){ring(F,s,33.66,.11,.15,.2,.206,16);box(F,s-.22,s+.22,33.63,33.69,.2,.208,'f')}say(F,'MAIDA VALE',s,32.14,.16,.206,[236,236,236],'hum',.62);say(F,'STATION',s,31.96,.16,.206,[236,236,236],'hum',.62)}
  // ---- canopy over the corner: blue steel with navy boards on three sides, ribbed glass between its beams
  {const F=FS,n=[F.nx,F.ny],SL=-.9,SR=LS+.85,D=2.05,y0=33.76,y1=34.62,P=(s,d)=>F.at(0,0).slice(0,2).map((v,i)=>v+[F.tx,F.ty][i]*s+n[i]*d),hit=(s,Fw)=>{const o=P(s,0),q=Fw.at(0,0),e=(q[0]-o[0])*Fw.nx+(q[1]-o[1])*Fw.ny,g=n[0]*Fw.nx+n[1]*Fw.ny;return e/g},dl=hit(SL,FE),dr=hit(SR,FW),A=P(SL,dl),Bq=P(SL,D),C=P(SR,D),H=P(SR,dr),STEEL=[22,50,90],lf=fr(A,Bq),ft=fr(Bq,C),rt=fr(C,H);
    for(const g of[lf,ft,rt]){at(g,g.L/2);bake(true,()=>{pl(STEEL);B.panel(g,0,g.L,y0,y1)});const e0=g===lf?E:1,e1=g===rt?E:1;pl(STEEL);mld(g,0,g.L,[[0,34.34],[.03,34.35],[.03,34.44],[.06,34.48],[.1,34.56],[.1,34.62],[0,34.64]],{m0:e0,m1:e1});mld(g,0,g.L,[[0,33.76],[.04,33.76],[.04,33.86],[0,33.88]],{m0:e0,m1:e1});pl([17,20,78]);B.panel(g,.08,g.L-.08,33.89,34.34,.012);const b=fr([g.at(g.L,-.05)[0],g.at(g.L,-.05)[1]],[g.at(0,-.05)[0],g.at(0,-.05)[1]]);pl([30,60,90]);B.panel(b,0,b.L,y0,34.4,0,[.6,.6,.5,.5])}
    at(F,F.L/2);pl([110,120,120]);poly([A,Bq,C,H],34.58);pl([168,172,156]);poly([A,Bq,C,H],34.28,-1);
    pl([30,60,86]);for(let i=0;i<=8;i++){const s=SL+.08+(SR-SL-.16)*i/8,d0=s<0?dl*s/SL:s>LS?dr*(s-LS)/.85:0,a=P(s+.03,d0),z=P(s+.03,D-.05),g=fr(a,z);at(g,g.L/2);B.panel(g,0,g.L,34.1,34.3);B.panel(fr(P(s-.03,D-.05),P(s-.03,d0)),0,g.L,34.1,34.3);B.q(F,[s-.03,34.1,d0],[s+.03,34.1,d0],[s+.03,34.1,D-.05],[s-.03,34.1,D-.05],[0,-1,0],'t')}
    at(F,F.L/2);pl([30,60,90]);box(F,SL+.1,SR-.1,33.9,34.14,1.0,1.12,'fb');const q=fr(P(SR-.1,1),P(SL+.1,1));B.panel(q,0,q.L,33.9,34.14);for(const s of[.24,LS-.24]){box(F,s-.06,s+.06,33.88,34.2,0,D-.1,'lrb');fine(F,s,()=>slab(F,[[s-.05,33.3],[s+.05,33.3],[s+.05,34],[s-.05,34]],0,.12))}
    {const c=ft.L/2;sayW(ft,'MAIDA VALE',c-.806,34.115,.42,.024,[214,214,220],2.14,'sans');sayW(ft,'STATION',c+1.187,34.115,.42,.024,[214,214,220],1.376,'sans');fine(ft,c,()=>{pl([22,24,34]);for(const d of[-1.95,.36,1.97])B.panel(ft,c+d-.012,c+d+.012,33.89,34.34,.024);for(const y of[33.89,34.325])B.panel(ft,.08,ft.L-.08,y,y+.014,.022)})}for(const g of[lf,rt])sayW(g,'MAIDA VALE',g.L/2,34.115,.4,.02,[240,240,244],Math.min(1.75,g.L*.72),'sans');
    fine(F,F.L/2,()=>{pl([46,46,44]);box(F,F.L/2-.72,F.L/2+.72,33.72,34.05,1.14,1.26,'flrtb');pl([24,26,26]);B.panel(F,F.L/2-.66,F.L/2+.66,33.77,34.0,1.262);pl([60,108,160]);for(const s of[F.L/2-.07,F.L/2+.07])box(ft,ft.L/2+(s-F.L/2)-.06,ft.L/2+(s-F.L/2)+.06,34.3,34.68,.1,.13,'flrt')});
    at(F,F.L/2);pl([244,206,150]);B.emis=120;const g=P(F.L/2+.7,.5);B.lathe(g[0],g[1],[[.01,33.9],[.1,33.96],[.13,34.06],[.08,34.16],[.02,34.2]],low?6:10);B.emis=0;ctx.glow.push([g[0],g[1],34.05,.6])}
  // ---- the two roundels hung out on white poles, square to their fronts
  for(const[F,s]of[[FW,.8],[FE,LE-.78]]){const p=F.at(s,1.1);at(F,s);pl(IVORY);B.lathe(p[0],p[1],[[.036,34.98],[.04,38.3],[.06,38.32],[.05,38.42],[0,38.5]],low?4:8);roundel(p[0],p[1],36.0,Math.atan2(F.tx,F.ty)*180/Math.PI,.68,{t:.14,old:1});pl([60,62,64]);box(F,s-.03,s+.03,35.42,35.5,0,1.1,'flrtb')}
  // ---- the lower wing: three piers, two shop fronts
  {const F=fr(W1,R1,31,35.3),L=F.L,GW=31.1,b=[[.04,3.04],[4.16,6.93]];at(F,L/2);const O=b.map(([a,z])=>op((a+z)/2,z-a,GW-.3,34.3));bake(true,()=>{pl(OX);wall(F,0,L,GW-.3,35.17,O)});blocks(F,0,3.04,34.56,35.15,[],OX,{bw:.46,bh:.2,seed:33});blocks(F,4.16,6.93,34.56,35.15,[],OX,{bw:.46,bh:.2,seed:35});
    for(const[a,z]of b){at(F,(a+z)/2);pl(OX);bake(true,()=>mld(F,a,z,[[-.2,34.3],[0,34.3],[.02,34.38],[.05,34.42],[.05,34.5],[.1,34.53],[.1,34.58],[0,34.6]]));if(!low){at(F,(a+z)/2,'hi');const n=Math.round((z-a)/.1);for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;B.box(F,s-.028,s+.028,34.36,34.43,.0,.07,'flrb',.9)}}}
    shop(F,.04,3.04,34.3,{seed:44,posts:[.1,1.0,3.0]});{at(F,.55);pl(SHF);const p=op(.55,.8,GW,33.3);pane(F,p,-.16,5,SHF,{seed:2});box(F,.15,.95,33.3,33.42,-.22,-.1,'flrtb');box(F,.15,.95,GW,31.75,-.22,-.13,'f');pl([150,140,120]);box(F,-.1,1.0,GW-.1,31.34,-.2,.32,'flrt')}
    shop(F,4.16,6.93,34.3,{seed:51});fine(F,5.5,()=>say(F,'BANANA TREE',6.3,32.35,.22,-.18,[236,236,230],'sans',.7));pl([186,182,170]);at(F,5.5);box(F,4.16,6.93,GW-.3,31.55,-.2,.0,'ft');box(F,1.0,3.04,GW-.3,31.42,-.2,0,'ft');
    for(const[a,z]of[[3.04,4.16],[6.93,L]]){const c=(a+z)/2;at(F,c);pl(OX);bake(true,()=>box(F,a,z,GW-.3,35.2,-.3,.12,'flr'));if(!low)blocks(fr(F.at(a,.12).slice(0,2),F.at(z,.12).slice(0,2)),0,z-a,32.12,35.1,[],OX,{bw:.44,bh:.235,seed:40+(a|0)});bake(true,()=>{pl(OX);mld(F,a,z,[[.12,GW-.3],[.19,GW-.3],[.19,31.98],[.16,32.05],[.12,32.12]]);const w=(z-a)/2,r=w*.72;for(const[x,y]of[[a-.06,c-r],[c+r,z+.06]])box(F,x,y,35.14,35.24,-.3,.2,'flrtb');slab(F,Array.from({length:13},(_,i)=>[c+Math.cos(Math.PI*i/12)*r,35.14+Math.sin(Math.PI*i/12)*r*1.1]),-.3,.1);arc(F,c,35.14,[[r-.04,.1],[r,.17],[r+.08,.2],[r+.1,.1],[r+.1,-.3]],12,0,Math.PI,1.1)})}
    fine(F,3.6,()=>{for(const s of[3.35]){pl([196,206,204]);const p=F.at(s,.36);B.lathe(p[0],p[1],[[.14,33.98],[.15,34],[.04,34.1],[.03,34.18]],10);pl(IRON);box(F,s-.012,s+.012,34.16,34.19,.1,.36,'flrtb')}});
    {const g=fr(R1,F.at(L,-.3).slice(0,2));at(g,.1);pl([196,178,136]);B.panel(g,0,g.L,30.8,35.2)}
    at(F,L/2);iron(F,.2,L-.1,35.0,.62,-.75)}
  // small shop lamps on the brick piers of the tall front
  fine(FW,10,()=>{for(const s of[5.15,9.72]){const p=FW.at(s,.4);pl([204,212,210]);at(FW,s,'hi');B.lathe(p[0],p[1],[[.14,33.86],[.15,33.88],[.04,33.97],[.03,34.05]],10);pl(IRON);box(FW,s-.012,s+.012,34.03,34.06,.1,.4,'flrtb')}});
  // ---- roofs, backs, the rendered shaft behind the wing
  const RF=35.5,RB=34.85;B.sel(-4373,2232,'hero');bake(true,()=>{set(MAT.PLAIN,[120,118,112],3);B.p2=30;poly([E0,E1,W0,W1,IN,E9],RF);B.p2=12;poly([W1,R1,R2,R3,R4,IN],RB);B.p2=0;B.flag=0});
  for(const[p,q]of[[E0,E1],[E1,W0],[W0,W1]]){const g=fr(q,p);at(g,g.L/2);bake(true,()=>{set(MAT.BRICK,[126,104,82]);B.panel(g,-.15,g.L+.15,RF,37.12,-.34*-1)})}
  {const g=fr(R1,W1);at(g,g.L/2);pl([126,110,92]);B.panel(g,0,g.L,RB,35.17,.3);box(g,0,g.L,35.1,35.18,0,.3,'t')}
  for(const[p,q,h]of[[R1,R2,RB+.25],[R2,R3,RB+.25],[R3,R4,RB+.25],[R4,IN,RB+.25],[IN,E9,RF+.2],[E9,E0,RF+.2]]){const F=fr(p,q,31,h);at(F,F.L/2);bake(true,()=>{set(MAT.BRICK,[132,112,84]);B.panel(F,0,F.L,30.2,h);pl([150,146,138]);box(F,0,F.L,h-.06,h+.02,-.24,.04,'ftb')});const g=fr(q,p);B.panel(g,0,g.L,RB,h,.24)}
  {const F=fr(IN,W1);at(F,F.L/2);set(MAT.BRICK,[132,112,84]);B.panel(F,0,F.L,RB,RF+.02,-.0);const g=fr(W1,IN);B.panel(g,0,g.L,RB,RF+.02);at(g,g.L/2);iron(g,.4,g.L-.2,RF,1.05,-.3)}
  {const F=FW,Q=(s,d)=>F.at(0,0).slice(0,2).map((v,i)=>v+[F.tx,F.ty][i]*s+[F.nx,F.ny][i]*d),q=[Q(12.75,-7.4),Q(14.55,-7.4),Q(14.55,-9.6),Q(12.75,-9.6)];for(let i=0;i<4;i++){const g=fr(q[i],q[(i+1)%4],RB,41.4);at(g,g.L/2);bake(true,()=>{set(MAT.PLAIN,[176,158,122]);B.panel(g,0,g.L,RB,41.4);pl([188,180,160]);box(g,-.03,g.L+.03,41.3,41.42,0,.05,'flrtb')})}B.sel(...q[0],'hero');pl([150,144,130]);poly(q,41.42)}
  for(const[x,y,w,h]of[[-4371.5,2235.2,1.1,36.6],[-4375.4,2231.2,.8,36.4],[-4368.2,2229.3,.6,36.3]]){B.sel(x,y,'hero');const q=[[x-w,y-w*.7],[x+w,y-w*.7],[x+w,y+w*.7],[x-w,y+w*.7]];pl([150,152,150]);for(let i=0;i<4;i++){const g=fr(q[i],q[(i+1)%4]);B.panel(g,0,g.L,RF,h)}poly(q,h)}
}
