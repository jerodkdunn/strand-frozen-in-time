// West One: the pale concrete block of 1980s canted bays over the station, its two white steel prows, and the black sports shop on the corner of Davies Street.
// Set out from the street photographs: the survey draws the Oxford Street front a metre and a half too far north.
import{MAT}from'./builder.js?v=4d62eca2';
import{hyp,PL,BLK,WH,NAVY}from'./lm_bondst_kit.js?v=4d62eca2';
export const CB=[-1850.3,494.6],W=[-1873.72,490.91],CA=[-1847.5,492.9],D0=[-1838.3,462.4];
export const RING=[D0,[-1837.7,464.4],[-1846.6,494],[-1850.2,495.9],W,[-1872.64,484.43],[-1871.24,478.58],[-1870.9,474.94],[-1874.47,473.76],[-1883.4,471.63],[-1884.22,475.06],[-1891.54,473.32],[-1890.7,470.57],[-1893.36,469.84],[-1885.73,444.37],[-1880.47,426.8],[-1869.13,430.18],[-1871.15,436.28],[-1847.11,443.75],[-1851.99,461.34]];
const CON=[204,194,170],CON2=[186,176,154],ROOF=[142,138,128],DARK=[46,48,54],STL=[196,198,200],WHT=[232,232,230];
const strip=(a,b,s0,s1,d0,d1)=>{const l=hyp(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],q=(s,d)=>[a[0]+t[0]*s+t[1]*d,a[1]+t[1]*s-t[0]*d];return[q(s0,d0),q(s0,d1),q(s1,d1),q(s1,d0)]};
export const HALLS=[strip(CB,W,9.95,17.75,2,-4.3),strip(CB,W,2.8,7,2,-3.5),strip(D0,CA,.7,9.5,1,-4.3)];
// rects first, so that the order never changes
export function frames(K){const{fr}=K;return{FO:fr(CB,W,21.5,46),FC:fr(CA,CB,21.5,46),FD:fr(D0,CA,21,46)}}
export function west(K,{FO,FC,FD}){const{B,low,set,bake,at,fine,op,wall,box,pl,panel,fr,sub,win,canted,block,shop,dummy,hall,JD,signBox,stop,text,rod,tri3,poly,slab,mld,disc,ctx}=K,C=MAT.STUCCO,LO=FO.L,LD=FD.L;
  const beam=(F,a,z,o={})=>{at(F,(a+z)/2);set(C,CON);bake(true,()=>K.mld(F,a,z,[[-.1,29.7],[.42,29.7],[.42,31.08],[.36,31.15],[0,32.1]],{m0:o.m0,m1:o.m1,tol:.01}));fine(F,a,()=>{set(C,CON2);for(let s=a+1.77;s<z-.3;s+=1.77)box(F,s-.012,s+.012,29.72,31.06,.41,.424,'f');box(F,a,z,29.55,29.72,-.08,.34,'fb')})};
  // one bay with its window bands; w = half width, its roof: 0 flat behind the mansard, or the height of a faceted cap
  const WO=[[32.15,34],[35.65,37.4],[39.1,40.9]],WD=[[32.45,34.3],[35.8,37.6],[39.3,41.1]];
  const bay=(F,c,top,bands,cap)=>{const S=[[c-1.43,0],[c-.62,.4],[c+.62,.4],[c+1.43,0]];at(F,c);canted(F,S,32.05,top,bands,{c:CON,e:.045});
    // sloping foot of the bay and its head
    set(C,CON2);K.slab(F,[[0,0],[0,.01],[.01,0]],0,0,{edge:false});tri3(F,[[c-1.43,32.05,0],[c-.62,32.05,.4],[c+.62,32.05,.4],[c+1.43,32.05,0]],[0,0,-1],.5);
    if(cap){const y=top,b=-2.2,P=[[c-1.43,0],[c-.62,.4],[c+.62,.4],[c+1.43,0],[c+1.43,b],[c-1.43,b]],o=[c,-.95,y+cap];set(C,CON);for(let i=0;i<6;i++){const p=P[i],q=P[(i+1)%6],r=F.at((p[0]+q[0])/2,(p[1]+q[1])/2),m=F.at(o[0],o[1]);tri3(F,[[p[0],y,p[1]],[q[0],y,q[1]],[o[0]+(q[0]-o[0])*.45,y+cap*.86,o[1]+(q[1]-o[1])*.45],[o[0]+(p[0]-o[0])*.45,y+cap*.86,o[1]+(p[1]-o[1])*.45]],[r[0]-m[0],r[1]-m[1],2])}tri3(F,P.map(p=>[o[0]+(p[0]-o[0])*.45,y+cap*.86,o[1]+(p[1]-o[1])*.45]),[0,0,1]);
      const Y0=41.3;bake(true,()=>{set(C,CON);for(const[s,g]of[[c-1.43,-1],[c+1.43,1]])B.q(F,[s,Y0,0],[s,Y0,b],[s,y,b],[s,y,0],[g,0,0],'s')});tri3(F,[[c-1.43,Y0,b],[c+1.43,Y0,b],[c+1.43,y,b],[c-1.43,y,b]],[F.nx?-F.nx:0,F.ny?-F.ny:-1])}
    else{set(C,CON);tri3(F,[[c-1.43,top,0],[c-.62,top,.4],[c+.62,top,.4],[c+1.43,top,0]],[0,0,1])}};
  const OB=[[3.26,41.55,0],[6.85,44.55,.6],[10.4,44.35,.6],[13.88,41.5,0],[17.7,41.55,0],[21,45.3,.6]],DB=[3.75,7.3,10.85,14.4,17.95,21.5,25.05,28.6].map((c,i)=>[c,i<5?45.05:42.05,i<5?.75:0]);
  // flat walls between the bays
  at(FO,LO/2);set(C,CON);const holes=(L,F,a,z,y0,y1)=>{let x=a;for(const[c]of L){if(c-1.43>x+.01)B.panel(F,x,c-1.43,y0,y1);x=c+1.43}if(z>x)B.panel(F,x,z,y0,y1)};
  bake(true,()=>{set(C,CON);B.panel(FO,1.3,1.83,32.05,41.5);B.panel(FO,4.69,5.42,32.05,41.5);B.panel(FO,8.28,8.97,32.05,41.5);B.panel(FO,11.83,12.45,32.05,41.5);set(C,[96,88,80]);B.panel(FO,15.31,16.27,32.05,41.5,-.5,[.4,.4,.4,.4]);set(C,CON);for(const[s,g]of[[15.31,1],[16.27,-1]])B.q(FO,[s,32.05,0],[s,32.05,-.5],[s,41.5,-.5],[s,41.5,0],[g,0,0],'s',[.7,.4,.4,.7]);B.panel(FO,19.13,19.57,32.05,41.5);
    for(const[y0,y1]of[[32.05,38.5]])wall(FO,22.43,LO,y0,y1,[op(22.95,.9,32.3,33.9),op(22.95,.9,35.5,37.2)]);
    let x=0;for(const[c]of DB){B.panel(FD,x,c-1.43,32.05,42.05);x=c+1.43}B.panel(FD,x,30.5,32.05,42.05)});
  for(const y of[32.3,35.5])win(FO,op(22.95,.9,y,y+1.65),{dep:.1,frame:[70,74,80],fr:0});at(FO,15.8);pl([90,84,78]);{const p=FO.at(15.9,-.38);B.lathe(p[0],p[1],[[.07,32.1],[.07,41.4]],6)}
  OB.forEach(([c,t,k])=>bay(FO,c,t,WO,k));DB.forEach(([c,t,k],i)=>bay(FD,c,t,i<5?[...WD,[42.9,44.6]]:WD,k));
  set(C,CON);bake(true,()=>{let x=0;for(const[c]of DB.slice(0,5)){B.panel(FD,x,c-1.43,42.05,44.7,-.05);x=c+1.43}B.panel(FD,x,19.6,42.05,44.7,-.05)});
  // roofs: ribbed metal slopes, and the decks behind
  const q=(F,s,d)=>{const p=F.at(s,d);return[p[0],p[1]]};
  const slopeR=(F,a,z,h0,h1,d,skip=[])=>{let x=a;for(const[u,v]of[...skip,[z,z]]){if(u>x+.05){at(F,(x+u)/2);set(MAT.LEAD,ROOF);bake(true,()=>B.q(F,[x,h0,-.1],[u,h0,-.1],[u,h1,-d],[x,h1,-d],[0,d/hyp(d,h1-h0),(h1-h0)/hyp(d,h1-h0)],'f'));fine(F,x,()=>{pl([158,154,144]);for(let s=x+.25;s<u;s+=.5)B.q(F,[s-.03,h0,-.05],[s+.03,h0,-.05],[s+.03,h1+.02,-d+.05],[s-.03,h1+.02,-d+.05],[0,.5,.86],'f')})}x=Math.max(x,v)}};
  slopeR(FO,1.2,LO,41.5,42.9,1.2,[[5.42,8.28],[8.97,11.83],[19.57,22.43]]);slopeR(FD,19.4,30.6,42.05,44.65,1.3);
  set(MAT.LEAD,[120,118,112]);B.sel(-1862,486,'hero');const OW=q(FO,LO,-14),DS=[-1852.3,458.2];
  bake(true,()=>{poly([q(FO,3,-1.2),q(FO,LO-.02,-1.2),OW,q(FO,8,-14)],42.9);poly([q(FD,0,-.05),q(FD,19.5,-.05),q(FD,19.5,-1.3),q(FD,30.6,-1.3),q(FO,3,-1),q(FO,9,-14),DS],44.65)});
  bake(true,()=>{for(const[a,b,y0,y1,c]of[[q(FO,3,-1),q(FO,9,-14),42.9,44.65,CON2],[q(FO,9,-14),DS,34,44.65,CON2],[DS,D0,21,44.65,CON2],[OW,q(FO,8,-14),34,42.9,CON2],[q(FO,LO-.02,-.1),OW,37,42.9,CON2]]){const F=fr(b,a);set(C,c);at(F,F.L/2);for(const G of[F,fr(a,b)])B.panel(G,0,G.L,y0,y1)}});
  // the lower blocks to the south, seen only from the side streets and above
  block(RING.slice(8).concat([D0,q(FD,10,-9),[-1872.6,484]]),21,34.5,{m:C,c:CON2,skip:[13,14,15]});
  // louvred dormer over the first bay, three dark ones over Davies Street
  const dorm=(F,c,y0,y1,w,d0,d1,col)=>{at(F,c);set(C,CON);box(F,c-w,c+w,y0,y1,d1,d0,'lrt');set(C,CON);box(F,c-w,c-w+.12,y0,y1,d0,d0+.06,'flrt');box(F,c+w-.12,c+w,y0,y1,d0,d0+.06,'flrt');box(F,c-w,c+w,y1-.12,y1,d0,d0+.08,'ftb');pl(col);B.panel(F,c-w+.1,c+w-.1,y0,y1-.1,d0);fine(F,c,()=>{pl([96,92,86]);for(let y=y0+.1;y<y1-.15;y+=.16)box(F,c-w+.12,c+w-.12,y,y+.05,d0,d0+.05,'fb')})};
  dorm(FO,3.15,41.5,44.1,.55,-.1,-2.6,[44,40,38]);for(const c of[21.5,25.05,28.6])dorm(FD,c,42.5,44.95,.52,-.12,-1.6,[20,21,24]);
  // the corner turret: five sides, window bands, a tall faceted cap
  {const P=[q(FD,30.5,0),q(FD,31.15,.42),q(FC,.35,.42),q(FC,1.64,.42),q(FC,2.93,.42),q(FO,.55,.42),q(FO,1.3,0)],W5=[[32.3,34.15],[35.7,37.5],[39.2,41]],top=47,ap=[-1849.9,492.1],cap=48.8;
    for(let i=0;i<P.length-1;i++){const G=fr(P[i],P[i+1]);G.R={...FC.R,L:G.L,w:2};at(G,G.L/2);const ops=W5.map(([a,b])=>op(G.L/2,G.L-.12,a,b));set(C,CON);bake(true,()=>wall(G,0,G.L,32.05,top,ops));for(const p of ops){set(C,CON);win(G,p,{dep:.1,frame:[70,74,80],fr:0})}
      const I=p=>[ap[0]+(p[0]-ap[0])*.42,ap[1]+(p[1]-ap[1])*.42,cap];set(C,CON);K.face([[...P[i],top],[...P[i+1],top],I(P[i+1]),I(P[i])],[G.nx,G.ny,.6]);K.face([[...P[i],32.05],[...P[i+1],32.05],[ap[0],ap[1],32.05]],[0,0,-1],.5)}
    const E=[P[6],q(FO,1.9,-2.6),q(FD,29.6,-2.6),P[0]],I=p=>[ap[0]+(p[0]-ap[0])*.42,ap[1]+(p[1]-ap[1])*.42,cap];for(let i=0;i<3;i++){const G=fr(E[i],E[i+1]);at(G,G.L/2);set(C,CON);bake(true,()=>B.panel(G,0,G.L,42,top));K.face([[...E[i],top],[...E[i+1],top],I(E[i+1]),I(E[i])],[G.nx,G.ny,.6])}K.face([...P,...E.slice(1,3)].map(I),[0,0,1])}
  const m1=Math.tan(Math.atan2(FC.tx*FO.ty-FC.ty*FO.tx,FC.tx*FO.tx+FC.ty*FO.ty)/2),m0=Math.tan(Math.atan2(FD.tx*FC.ty-FD.ty*FC.tx,FD.tx*FC.tx+FD.ty*FC.ty)/2);
  beam(FD,0,LD,{m1:m0});beam(FC,0,FC.L,{m0,m1});beam(FO,0,LO,{m0:m1});
  // ---------------- the sports shop: black front, tall upper windows, white marks
  const JDW=[[1.25,7.55],[7.55,9.15]],blackw=(F,a,z,y0,y1,ops)=>{at(F,(a+z)/2);pl(BLK);bake(true,()=>wall(F,a,z,y0,y1,ops,-.05))};
  const RED=[204,28,40],shirts=[RED,[30,60,150],[236,236,232],RED];
  const sale=(F,s,y,d,r=.42)=>{at(F,s);pl(RED);B.emis=40;disc(F,s,y,r,d,18);B.emis=0;text(F,'SALE',s,y,r*.62,d+.01,WH,'heavy',r*1.5)};
  const up=(F,a,z,o={})=>shop(F,a,z,27,29.6,{dep:1.7,back:[112,110,96],e:22,n:o.n||4,w:.05,d:-.1,ceil:[150,148,140],sp:1.1,fill:(D,d)=>{for(let i=0;i<(o.men??3);i++)dummy(F,a+(z-a)*(i+.5)/(o.men??3)+.25,27.05,d-.45,shirts[i%4],{k:.96})}});
  {const g=21.55;blackw(FO,0,9.45,g,29.72,[op(4.95,7.9,27,29.6),op(1.55,1.1,g,25.7),op(4.9,4.3,g,25.75),op(8.15,1.3,g,25.7)]);up(FO,1,8.9,{n:6,men:5});at(FO,4.6);JD(FO,4.45,28.3,1.62,-.02);
    pl([232,232,228]);B.emis=70;const c0=2.55;slab(FO,[[c0-.3,26.2],[c0+.3,26.2],[c0+.34,26.62],[c0+.17,26.42],[c0,26.68],[c0-.17,26.42],[c0-.34,26.62]],-.05,-.02,{edge:false});B.emis=0;text(FO,'KING OF TRAINERS',4.9,26.42,.62,-.02,WH,'heavy',3.9);
    shop(FO,1,2.1,g+.25,25.7,{back:[120,96,70],e:30,dep:1,d:-.12,fill:(D,d)=>dummy(FO,1.5,g+.3,d-.4,[236,236,232])});shop(FO,7.5,8.8,g+.25,25.7,{back:[170,150,30],e:26,dep:1,d:-.12,fill:(D,d)=>dummy(FO,8.3,g+.3,d-.4,RED)});
    hall(FO,2.75,7.05,25.75,4.2,{d:-.05,wall:[46,46,48],floor:[120,118,114],ceil:[40,40,42],e:10});stop(FO,2.75,7.05,-3.6);sale(FO,1.55,24.2,-.04);sale(FO,8.05,24.2,-.04);
    at(FO,5);pl(BLK);box(FO,3.3,6.6,23.9,25.72,-1.5,-1.4,'fb');text(FO,'FOOTWEAR',5.5,25.4,.42,-1.38,WH,'heavy',1.9);text(FO,'& CLOTHING',5.5,24.98,.42,-1.38,WH,'heavy',1.9);text(FO,'UPSTAIRS',5.5,24.56,.42,-1.38,WH,'heavy',1.9);pl(WH);B.emis=70;for(const x of[3.55,3.95])slab(FO,[[x,25],[x+.35,25.45],[x+.55,25.45],[x+.2,25],[x+.55,24.55],[x+.35,24.55]],-1.4,-1.38,{edge:false});B.emis=0;
    pl([40,170,232]);B.emis=120;box(FO,5.2,5.95,22.9,24.1,-1.15,-1.08,'flrtb');B.emis=0;stop(FO,0,2.75);stop(FO,7.05,9.5)}
  at(FO,.2);set(C,CON2);bake(true,()=>box(FO,-.02,.36,26.15,29.72,-.05,.13,'flrb'));pl(BLK);box(FO,-.04,.38,25.6,26.15,-.05,.2,'flrtb');JD(FO,.17,25.88,.17,.21);
  // the two blue screens on the cut corner
  {blackw(FC,0,FC.L,21.5,29.72,[]);at(FC,1.6);for(const[y0,y1,t,u]of[[27.25,29.35,'JD STATUS','Join today'],[22.55,25.2,'JD CASH','Spend in store']]){pl([20,20,22]);box(FC,.5,2.8,y0-.08,y1+.08,-.05,.1,'flrtb');pl([36,172,236]);B.emis=130;B.panel(FC,.56,2.74,y0,y1,.105);B.emis=0;const y=y0+(y1-y0)*.52;text(FC,t,1.65,y,.42,.115,WH,'heavy',1.75,120);text(FC,u,1.65,y-.42,.24,.115,WH,'sans',1.2,120);JD(FC,1.65,y+.5,.36,.115)}
    JD(FC,1.65,26.3,.6,-.03);pl([60,60,64]);fine(FC,1.6,()=>{for(const s of[.5,1.25,2,2.75]){rod(FC,[s,29.9,.4],[s,30.1,1],.025);box(FC,s-.16,s+.16,30,30.2,.95,1.15,'flrtb')}rod(FC,[.3,30.1,1],[2.95,30.1,1],.03)});stop(FC,0,FC.L)}
  {const A=12.2,z=LD,g=21.2,Q=[[20.6,24.1],[24.9,30.5]];blackw(FD,A,z,20.8,29.72,[op(14.1,3.3,27,29.3),op(18.2,3.5,27,29.3),op(22.35,3.5,27,29.3),op(27.7,5.6,27,29.3),op(14.1,3.3,g+.3,25.9),op(18.2,3.5,g+.3,25.9),op(22.35,3.5,g+.3,25.9),op(27.7,5.6,g+.3,25.9)]);
    for(const[a,b,n,men]of[[12.45,15.75,2,2],[16.45,19.95,2,2],[20.6,24.1,1,0],[24.9,30.5,3,2]]){at(FD,(a+b)/2);shop(FD,a,b,27,29.3,{dep:1.5,d:-.1,back:a>20&&a<21?[96,100,70]:[116,112,98],e:22,n,fill:(D,d)=>{for(let i=0;i<men;i++)dummy(FD,a+.9+i*1.7,27.05,d-.4,shirts[(i+1)%4],{k:.96})}});shop(FD,a,b,g+.3,25.9,{dep:1.9,d:-.1,back:[104,96,86],e:26,n:n+1,fill:(D,d)=>{for(let i=0;i<2;i++)dummy(FD,a+1+i*1.5,g+.35,d-.55,shirts[(i+2)%4])}});
      fine(FD,a,()=>{pl([206,214,206]);B.emis=30;for(const[u,v]of[[a+.05,a+.55],[b-.55,b-.05]])for(let y=g+.5;y<25.6;y+=.34)B.q(FD,[u,y,-.05],[u+.16,y,-.05],[v,y+.42,-.05],[v-.16,y+.42,-.05],[0,0,1]);B.emis=0})}
    JD(FD,22.75,28.15,1.65,-.02);text(FD,'JDSPORTS.COM',27.4,26.45,.6,-.03,WH,'heavy',3.5);text(FD,'KING OF TRAINERS',15.6,26.45,.56,-.03,WH,'heavy',3.6);sale(FD,18,28.3,-.03);sale(FD,22.1,24.1,-.03);sale(FD,27.2,24.1,-.03);
    at(FD,31);set(C,CON2);bake(true,()=>box(FD,30.85,31.45,21,29.72,-.1,.12,'flr'));stop(FD,A,LD)}
  // ---------------- the two ways into the station, each under a white steel prow
  const way=(F,c,hw,zb,o)=>{const a=c-hw,z=c+hw,zt=zb+4.95;at(F,c);// stainless sheets over the doors
    pl([150,152,152]);bake(true,()=>{B.panel(F,a-.35,z+.35,zb+.3,29.72,-.02)});pl([20,20,22]);B.panel(F,a-.1,a+.75,zb+.3,29.72,.02);fine(F,c,()=>{pl([112,114,116]);for(let s=a+1.3;s<z;s+=1.3)box(F,s-.01,s+.01,zb+.3,29.7,-.02,-.008,'f');box(F,a,z,zb+2.5,zb+2.52,-.02,-.008,'f')});
    hall(F,a+.25,z-.25,zb-.3,5,{d:-.05,wall:[96,84,70],floor:[104,98,90],ceil:[44,44,46],e:9});o.in?.(F,a+.25,z-.25);
    for(const s of[a,z]){at(F,s);pl([20,20,22]);bake(true,()=>box(F,s-.25,s+.25,21,zb+.3,-.05,.12,'flr'));box(F,s-.13,s+.13,zb+.3,zt-.25,.06,.3,'flrt')}
    // navy strip with the name
    pl(NAVY);box(F,a+.25,z-.25,zb-.3,zb+.25,-.05,.16,'ftb');text(F,'BOND STREET STATION',c-.1,zb-.02,.44,.17,WH,'hum',hw*1.15,90);signBox(F,a+.05,zb+.1);signBox(F,z-.05,zb+.1);
    if(o.poster){const[u,v,y0,y1]=o.poster;pl(WHT);box(F,u-.14,v+.14,y0-.14,y1+.14,0,.14,'flrtb');pl([30,27,26]);B.panel(F,u,v,y0,y1,.15);at(F,c);text(F,'WEST ONE',(u+v)/2,(y0+y1)/2+.35,.62,.17,[226,178,70],'deco',(v-u)*.86);fine(F,c,()=>{pl([202,160,72]);for(const[x,y,r]of[[u+.7,y1-.7,.42],[v-.6,y1-.95,.5],[v-.75,y0+.75,.46],[u+.8,y0+.7,.3]])for(let i=0;i<6;i++){const t=i*Math.PI/3+.5,e=(i+1)*Math.PI/3+.5;K.slab(F,[[x+Math.cos(t)*r,y+Math.sin(t)*r],[x+Math.cos(e)*r,y+Math.sin(e)*r],[x+Math.cos(e)*(r-.035),y+Math.sin(e)*(r-.035)],[x+Math.cos(t)*(r-.035),y+Math.sin(t)*(r-.035)]],.16,.162,{edge:false})}})}
    // the prow: a folded soffit with small lamps, and a lattice truss standing straight out from the wall
    const L=[a+.35,zb+.38,.75],R=[z-.35,zb+.38,.75],A=[c-.4,zb+1.45,.72],V=[c+.1,zb+.05,1.1],T1=[c-.42,zb+4,3.9],V1=[c+.14,zb+.6,3.83];at(F,c);
    const two=(p,col)=>{pl(col);tri3(F,p,[F.nx,F.ny,-.4],.8);tri3(F,p,[-F.nx,-F.ny,.4],1)};bake(true,()=>{two([L,V,A],[126,128,130]);two([R,V,A],[126,128,130]);const w=[c-.4,zb+1.45,0];two([L,A,w,[L[0],L[1],0]],[150,152,152]);two([R,A,w,[R[0],R[1],0]],[150,152,152])});
    if(!low){at(F,c,'hi');pl([255,250,236]);B.emis=200;for(const Q of[L,R])for(const[u,v]of[[.25,.3],[.5,.28],[.72,.3],[.4,.55],[.62,.5]]){const p=[0,1,2].map(i=>{const e=V[i]+(Q[i]-V[i])*u;return e+(A[i]+(Q[i]-A[i])*u-e)*v});box(F,p[0]-.05,p[0]+.05,p[1]-.07,p[1]-.01,p[2],p[2]+.07,'flrb')}B.emis=0}
    at(F,c);pl([200,201,202]);const bar=(p,q,r)=>rod(F,p,q,r,4);bar(L,A,.085);bar(R,A,.085);bar(L,V,.07);bar(R,V,.07);bar(A,T1,.24);bar([A[0]+.16,A[1]-.12,A[2]],[T1[0]+.16,T1[1]-.12,T1[2]],.2);bar(V,V1,.2);{const e=(p,x,h)=>[p[0]+x,p[1]+h,p[2]],q=[e(A,.2,.12),e(T1,.2,.12),e(T1,.34,-.46),e(A,.34,-.46)];bake(true,()=>{for(const g of[1,-1])tri3(F,[q[0],q[1],q[2]],[F.tx*g,F.ty*g,0]);for(const g of[1,-1])tri3(F,[q[0],q[2],q[3]],[F.tx*g,F.ty*g,0])})}bar(T1,V1,.07);bar([c-.3,zb+4.6,.1],T1,.06);
    const N=low?3:6;for(let i=0;i<N;i++){const t=i/N,u=(i+.5)/N,m=(p,q,t)=>p.map((v,k)=>v+(q[k]-v)*t);bar(m(V,V1,t),m(A,T1,u),.035);bar(m(A,T1,u),m(V,V1,(i+1)/N),.035)}
    for(const s of[a+.1,z-.1]){bar([s,zt,.25],T1,.035);bar([s,zt-.3,.25],[c-.4,zb+1.5,.7],.03);bar([s,zt,.25],V1,.022);bar([s,zt-.1,.12],[s,zb+.5,.35],.05)}bar([a,zt-.05,.3],[z,zt-.05,.3],.05);bar([a,zt-.3,.2],[c,zb+1.6,.3],.03);bar([z,zt-.3,.2],[c,zb+1.6,.3],.03);ctx.glow.push([...F.at(c,1.4).slice(0,2),zb+.2,.8])};
  way(FO,13.85,4.2,25.05,{poster:[12.1,14.75,26.85,29.65],in:(F,a,z)=>{stop(F,a,z,-4.4);// shops and the way down inside
      at(F,(a+z)/2);pl([92,62,38]);box(F,a+.1,a+2.3,21.8,23,-4.9,-3.6,'flrt');pl([40,34,30]);box(F,a+.1,a+2.3,23.9,24.6,-4.9,-4,'flrb');text(F,'COFFEE',a+1.2,24.25,.4,-3.98,[240,214,150],'deco',1.8);pl(NAVY);box(F,z-4.6,z-.3,23.9,24.5,-5,-4.7,'fb');text(F,'Underground',z-2.4,24.2,.44,-4.68,WH,'hum',3);pl([30,30,34]);B.panel(F,z-4.5,z-.4,21.8,23.9,-4.98);
      if(!low){at(F,(a+z)/2,'hi');for(let s=a+.5;s<a+2.4;s+=.6){const p=F.at(s,-3.9);pl([240,190,110]);B.emis=150;B.lathe(p[0],p[1],[[.02,24.1],[.11,24],[.02,23.9]],7);B.emis=0}pl([150,152,154]);for(let s=z-4.3;s<z-.5;s+=.72)box(F,s-.1,s+.1,21.75,22.75,-4.7,-3.9,'flrt')}}});
  way(FD,5.1,4.7,25.7,{poster:[6.1,8.6,27.1,29.6],in:(F,a,z)=>{stop(F,a,z,-4.4);at(F,(a+z)/2);pl([40,42,46]);B.panel(F,a+.4,z-.4,21.2,24.4,-4.95);pl(NAVY);box(F,a+.5,z-.5,24.3,24.9,-5,-4.8,'fb');text(F,'Underground',(a+z)/2,24.6,.44,-4.78,WH,'hum',3);if(!low){at(F,(a+z)/2,'hi');pl([150,152,154]);for(let s=a+1;s<z-.8;s+=.72)box(F,s-.1,s+.1,21,22,-4.6,-3.8,'flrt')}}});
  // what stands between the station and the sports shop in Davies Street
  blackw(FD,10.1,12.2,20.8,29.72,[]);{const F=FD;text(F,'WEST ONE',11.1,26.4,.5,-.03,WH,'deco',1.6)}
  // the shop west of the station: brown board, grey folded panels and slanting glass above
  {const a=18.35,z=LO,g=21.35;at(FO,(a+z)/2);pl([126,128,130]);bake(true,()=>wall(FO,a,z,g,29.72,[op((a+z)/2-.1,4.5,g,24.72),op(19.3,1.25,27.1,29.4),op(20.85,1.1,27.1,29.5),op(22.3,1.3,27.3,29.55)],-.02));
    shop(FO,a+.3,z-.55,g+.1,24.72,{dep:2.6,back:[150,112,74],e:34,n:3,d:-.14,fill:(D,d)=>{pl([92,62,40]);box(FO,a+.6,z-1.6,g+.1,g+1.1,D+.3,D+.9,'flrt');pl([220,90,50]);B.emis=80;box(FO,a+.9,z-1.4,23.9,24.3,D+.02,D+.08,'f');B.emis=0}});
    for(const[c,w,y0,y1]of[[19.3,1.25,27.1,29.4],[20.85,1.1,27.1,29.5],[22.3,1.3,27.3,29.55]]){pl([40,42,46]);shop(FO,c-w/2,c+w/2,y0,y1,{dep:.8,back:[52,54,56],e:10,d:-.1,spots:0,frame:[150,152,152]})}
    at(FO,20.5);pl([204,214,50]);B.emis=60;for(const x of[18.95,19.3])slab(FO,[[x+.3,28.75],[x+.42,28.75],[x+.14,28.4],[x+.42,28.05],[x+.3,28.05],[x,28.4]],-.06,-.05,{edge:false});B.emis=0;JD(FO,22.3,28.7,.6,-.04);pl([206,210,212]);K.ring(FO,20.85,28.75,.26,.32,-.06,-.04,14);for(let i=0;i<3;i++)B.q(FO,[20.45,27.9-i*.17,-.05],[21.2,28-i*.17,-.05],[21.2,28.06-i*.17,-.05],[20.45,27.96-i*.17,-.05],[0,0,1]);
    pl([100,102,104]);for(const[x,y]of[[19.3,26.9],[22.1,26.9]])slab(FO,[[x-.6,y],[x+.6,y],[x,y-.95]],-.02,-.005,{edge:false});
    pl([170,126,70]);B.bake=true;box(FO,a-.1,z-.05,24.72,25.72,-.02,.3,'flrtb');B.bake=false;text(FO,'mud & Co',20.5,25.2,.95,.31,[44,26,18],'heavy',3);pl(BLK);box(FO,a-.1,z-.05,24.66,24.74,.0,.32,'fb');stop(FO,a,z);
    at(FO,z-.3);set(C,CON2);bake(true,()=>box(FO,z-.5,z,g-.2,29.72,-.1,.1,'flr'))}
}
