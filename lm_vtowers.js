// Two towers of the Victoria Street skyline: Portland House, Bressenden Place (1963), and Westminster City Hall, 64 Victoria Street (1966).
// Plans, storeys and window grids come from street photographs whose cameras were solved together with the surveyed outlines. Heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=aeb3b9e0';
import{glass,sign}from'./facade.js?v=aeb3b9e0';
import{flag}from'./palace.js?v=aeb3b9e0';
const set=(B,m,c,f=0)=>{B.m=m;B.c=c;B.flag=f};
const fr=(B,a,b,res,h0,h1)=>{const F=new Frame([a,b]);if(res){F.R=B.rect(F.L,h1-h0,res);F.R.y0=h0;F.R.pts=F.p}else F.R=null;return F};
const bare=p=>{const F=new Frame(p);F.R=null;return F};
const rnd=(a,b)=>((a*73+b*151+((a*b)%17)*29)%251)/251;
// ---------------------------------------------------------------- Portland House
// one symmetrical plan: t runs south down the long axis, e across it to the west
const AZ=167.62*Math.PI/180,UT=[Math.sin(AZ),Math.cos(AZ)],O=[-1315.1,-1341.8],P=(t,e)=>[O[0]+UT[0]*t+UT[1]*e,O[1]+UT[1]*t-UT[0]*e];
const E0=8.87,EK=12.18,T=[.59,17.99,43.9,61.71],NW=P(T[0],E0),K7=P(T[1],EK),K0=P(T[2],EK),SW=P(T[3],E0),SE=P(T[3],-E0),K3=P(T[2],-EK),K4=P(T[1],-EK),NE=P(T[0],-E0);
const HD=92.36,ST=3.11,OH=1.94,WO=1.59,PT=2.17,NR=25,GB=93.7,GT=95.36,CB=96.2,CT=102.82,BT=15.73,BS=14.34;
const PRE=[214,208,195],PRE2=[190,184,172],SIL=[222,217,206],LOU=[150,149,143],FRM=[52,54,56],RAIL=[206,203,194],DARK=[66,60,62],FIN=[206,201,190],WHT=[226,225,219],STL=[214,213,206],CLAD=[160,152,138],GRN=[54,55,58],RF=[120,119,115];
// bays: starting places of the windows along each face, the blank piers, the slot and the guide rails
const ends=m=>Array.from({length:8},(_,i)=>m+i*PT);
function face(ctx,a,b,wins,o={}){const{B}=ctx,low=B.low,F=fr(B,a,b,.95,BS,CT),L=F.L,id=o.id||0;B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');
  B.bake=true;set(B,MAT.CONCRETE,PRE);let q=0;const bot=BT-.5;
  for(const s of[...wins,L]){B.panel(F,q,s,bot,GB);q=s+WO}
  for(const s of wins){B.panel(F,s,s+WO,HD,GB);for(let r=0;r<NR;r++){const h=HD-ST*r-OH;B.panel(F,s,s+WO,r<NR-1?h-ST+OH:bot,h)}}
  B.bake=false;
  for(let j=0;j<wins.length;j++)for(let r=0;r<NR;r++){const s=wins[j],e=s+WO,h1=HD-ST*r,h0=h1-OH,sd=(id*31+j*17+r*7+j*r)&255,k=rnd(sd+r,j+id);
    if(low){glass(B,F,s,e,h0,h1-.4,-.1,4,sd,FRM);set(B,MAT.PLAIN,LOU);B.panel(F,s,e,h1-.4,h1,-.03);continue}
    const d=-.3;set(B,MAT.PLAIN,PRE2);B.q(F,[s,h0,0],[s,h0,d],[s,h1,d],[s,h1,0],[1,0,0],'s',[.9,.55,.45,.8]);B.q(F,[e,h0,0],[e,h0,d],[e,h1,d],[e,h1,0],[-1,0,0],'s',[.9,.55,.45,.8]);
    B.q(F,[s,h1,0],[e,h1,0],[e,h1,d],[s,h1,d],[0,-1,0],'t',[.6,.6,.3,.3]);
    set(B,MAT.PLAIN,LOU);B.panel(F,s,e,h1-.42,h1-.03,-.2);B.q(F,[s,h1-.42,-.16],[e,h1-.42,-.16],[e,h1-.42,d],[s,h1-.42,d],[0,-1,0],'t',[.5,.5,.3,.3]);
    // a third of the rooms have a blind part of the way down
    const g1=h1-.42,bl=k<.13?h0+.35+k*7:g1;if(bl<g1-.1){set(B,MAT.PLAIN,[176,175,168]);B.panel(F,s,e,bl,g1,d)}glass(B,F,s,e,h0,Math.min(bl,g1),d,4,sd,FRM);
    set(B,MAT.PLAIN,SIL);B.box(F,s-.03,e+.03,h0-.05,h0+.04,d,.06,'ft')}
  // glazed storey under the crown, its white mullions two to a bay; the dark recess; the screen of tapering precast fins
  set(B,MAT.CONCRETE,SIL);B.box(F,0,L,GB-.1,GB+.04,-.25,.07,low?'f':'ftb');const n=Math.round(L/(PT/2)),w=L/n;
  if(low)glass(B,F,0,L,GB,GT,-.06,4,id,STL);else for(let i=0;i<n;i+=2)glass(B,F,i*w,Math.min(L,i*w+2*w),GB,GT,-.2,4,(id+i*13)&255,[92,98,100]);
  set(B,MAT.PLAIN,WHT);if(!low)for(let i=0;i<=n;i++){const x=Math.min(L-.07,Math.max(.07,i*w));B.box(F,x-.07,x+.07,GB,GT,-.2,-.02,'flr')}
  set(B,MAT.PLAIN,STL);B.box(F,0,L,GT-.06,GT+.06,-.7,.02,'ft');
  set(B,MAT.PLAIN,DARK);B.panel(F,.2,L-.2,GT,CT-.25,-.7);
  for(let i=0;i<n;i++){const x=(i+.5)*w,a0=.43,a1=.3,f=.04,k=-.42;set(B,MAT.CONCRETE,FIN);
    if(low){B.panel(F,x-.4,x+.4,CB,CT,0);continue}
    B.q(F,[x-a1,CB,f],[x+a1,CB,f],[x+a1,CT,f],[x-a1,CT,f],[0,0,1]);B.q(F,[x-a0,CB,k],[x-a1,CB,f],[x-a1,CT,f],[x-a0,CT,k],[-.96,0,.28],'s',[.55,.9,.95,.6]);B.q(F,[x+a0,CB,k],[x+a1,CB,f],[x+a1,CT,f],[x+a0,CT,k],[.96,0,.28],'s',[.55,.9,.95,.6]);
    B.q(F,[x-a0,CB,k],[x+a0,CB,k],[x+a1,CB,f],[x-a1,CB,f],[0,-1,0],'t',[.4,.4,.6,.6])}
  set(B,MAT.CONCRETE,FIN);B.q(F,[0,CT,.04],[L,CT,.04],[L,CT,-.75],[0,CT,-.75],[0,1,0],'t');set(B,MAT.PLAIN,DARK);B.q(F,[0,CT-.25,-.1],[L,CT-.25,-.1],[L,CT-.25,-.7],[0,CT-.25,-.7],[0,-1,0],'t');
  // window-cleaning rails on every second pier
  set(B,MAT.PLAIN,RAIL);for(const s of o.rails||[])B.box(F,s-.045,s+.045,BT,CT-.1,0,.14,low?'f':'flr');
  if(o.slot!=null){set(B,MAT.PLAIN,[40,42,44]);B.panel(F,o.slot,o.slot+.46,22.8,GB-.3,.012)}
  if(!low)for(const s of o.joint||[]){set(B,MAT.PLAIN,[150,145,134]);for(let h=BT+1;h<GB-1;h+=ST)B.panel(F,s-.02,s+.02,h,h+2.2,.01)}
  return F}
const mirror=(L,w)=>w.map(s=>L-s-WO).reverse(),rl=w=>[0,2,4,6].map(i=>w[i]+WO+(PT-WO)/2);
function portland(ctx){const{B}=ctx,len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
  const LE=2*E0,LM=T[2]-T[1],L1=len(NW,K7),L3=len(K0,SW),eN=ends((LE-7*PT-WO)/2),w1=ends(.5),w3=ends(.12),mid=[.11,.11+PT,.11+2*PT,10.95,10.95+PT,19.67,19.67+PT,19.67+2*PT],SL=10.95+PT+WO+.12,rm=[.11+WO+.29,.11+PT*2+WO+.29,10.95+WO+.29,19.67+WO+.29];
  face(ctx,NE,NW,eN,{id:1,rails:rl(eN)});face(ctx,NW,K7,w1,{id:2,rails:rl(w1)});face(ctx,K7,K0,mid,{id:3,rails:rm,slot:SL,joint:[7.7,17.1]});face(ctx,K0,SW,w3,{id:4,rails:rl(w3)});
  face(ctx,SW,SE,eN,{id:5,rails:rl(eN)});face(ctx,SE,K3,mirror(L3,w3),{id:6,rails:rl(mirror(L3,w3))});face(ctx,K3,K4,mirror(LM,mid),{id:7,rails:rm.map(s=>LM-s),slot:LM-SL-.46,joint:[LM-7.7,LM-17.1]});face(ctx,K4,NE,mirror(L1,w1),{id:8,rails:rl(mirror(L1,w1))});
  crown(ctx);podium(ctx)}
function crown(ctx){const{B}=ctx,low=B.low,I=k=>[P(T[0]+k,E0-k),P(T[1],EK-k),P(T[2],EK-k),P(T[3]-k,E0-k),P(T[3]-k,-E0+k),P(T[2],-EK+k),P(T[1],-EK+k),P(T[0]+k,-E0+k)];B.sel(...P(30,0),'hero');
  B.bake=true;set(B,MAT.ASPHALT,RF);B.poly(I(.7),[],CB-.2,1,ctx.triF);
  // inner face of the screen
  const q=I(.72).reverse();set(B,MAT.PLAIN,[150,146,138]);for(let i=0;i<8;i++){const F=bare([q[i],q[(i+1)%8]]);B.panel(F,0,F.L,CB-.2,CT)}
  // lift motor room and tanks, lower plant at both ends, a mast
  const box=(t0,t1,e0,e1,h0,h1,c)=>{const p=[P(t0,-e0),P(t0,e1),P(t1,e1),P(t1,-e0)];set(B,MAT.CONCRETE,c);for(let i=0;i<4;i++){const F=bare([p[i],p[(i+1)%4]]);B.panel(F,0,F.L,h0,h1)}set(B,MAT.LEAD,RF);B.poly(p,[],h1,1,ctx.triF)};
  box(23,40,4.6,4.6,CB-.2,105.6,[168,163,152]);box(8,17,4,5,CB-.2,100.4,[150,152,152]);box(45,54,5,4,CB-.2,100.8,[150,152,152]);B.bake=false;
  if(!low)for(const[t,e]of[[10.5,0],[14.5,0],[47.5,0],[51.5,0]]){set(B,MAT.PLAIN,[120,122,122]);B.lathe(...P(t,e),[[1.3,t<20?100.4:100.8],[1.3,101.5],[.2,101.5]],10)}
  set(B,MAT.PLAIN,[190,190,188]);B.lathe(...P(14,3),[[.09,100],[.07,108],[.035,117],[0,117]],5);if(!low)for(const[t,e,h]of[[25,3.8,108],[38,-3.6,107.6],[31,0,109]])B.lathe(...P(t,e),[[.04,105.5],[.025,h],[0,h]],4)}
// the new glass-walled base: a deep white canopy on slender columns, coming to a sharp prow at the north-west
const PROW=[-1339.2,-1348.85],CAN=[PROW,[-1336.4,-1352.2],[-1334.2,-1356.1],[-1332.2,-1360.2],[-1329.8,-1366],[-1327.9,-1372.5],[-1326.2,-1379],[-1325,-1386.5],[-1323.8,-1396],[-1322.2,-1407.6]],S1=[-1309.53,-1408.1],S2=[-1292.5,-1404.7],E3=[-1293.1,-1381.3],E4=[-1298.75,-1357.6],N5=[-1305.9,-1338.94],N6=[-1323.61,-1342.6];
const inset=(p,d)=>{const F=bare(p);return F.S.map(s=>F.at(s,-d).slice(0,2))};
function podium(ctx){const{B}=ctx,low=B.low;B.sel(-1326,-1372,'hero');
  const Nw=[-1323.55,-1347.25],edge=[Nw,...CAN,S1];
  // roof and soffit
  B.bake=true;set(B,MAT.CONCRETE,[196,193,184]);B.poly([Nw,...CAN,S1,S2,E3,E4,N5,N6],[],BT,1,ctx.triF);set(B,MAT.PLAIN,[176,174,168]);B.poly([Nw,...CAN,S1,S2,P(T[3],-E0+.3),P(T[3],E0-1),K0,K7,P(T[0]+4,E0-1)],[],BS,-1,ctx.triF,{ao:.62});
  const W=fr2(B,CAN,.9),Nf=fr(B,Nw,PROW,.9,5,BT+.2),Sf=fr(B,CAN[9],S1,.9,5,BT+.2);for(const F of[Nf,W,Sf]){set(B,MAT.PLAIN,WHT);B.box(F,0,F.L,BS,BT+.12,-.3,0,'f');B.q(F,[0,BT+.12,0],[F.L,BT+.12,0],[F.L,BT+.12,-.3],[0,BT+.12,-.3],[0,1,0],'t')}
  B.bake=false;for(const F of[Nf,W,Sf]){if(F!==W){set(B,MAT.PLAIN,[190,188,180]);B.box(F,0,F.L,BS+.02,BS+.12,0,.03,'f')}else for(let i=0;i<F.S.length-1;i++){set(B,MAT.PLAIN,[190,188,180]);B.panel(F,F.S[i],F.S[i+1],BS+.02,BS+.12,.02)}}
  // columns under the edge, each with an outrigger reaching back to the glass
  const at=[];for(let i=0;i<11;i++)at.push([W,2.5+i*4.69]);for(const s of[3.2,7.9,12.5])at.push([Nf,s]);
  for(const[F,s]of at){const r=F.R;F.R=null;set(B,MAT.PLAIN,STL);B.box(F,s-.17,s+.17,5,BS,-.62,-.28,low?'flr':'flr');if(!low){B.q(F,[s-.17,5,-.62],[s+.17,5,-.62],[s+.17,BS,-.62],[s-.17,BS,-.62],[0,0,-1]);
      for(const e of[-.13,.13])B.q(F,[s+e,BS-.55,-.6],[s+e,BS,-.6],[s+e,BS,-2.4],[s+e,BS-.25,-2.4],[Math.sign(e),0,0],'s');B.q(F,[s-.13,BS-.55,-.6],[s+.13,BS-.55,-.6],[s+.13,BS-.25,-2.4],[s-.13,BS-.25,-2.4],[0,-1,0],'t')}
    const p=F.at(s,-.45);ctx.colliders.push([p[0],p[1],.3]);F.R=r}
  // three broad piers by the south-west entrance
  for(const s of[54.2,57.1,60]){const r=W.R;W.R=null;if(s<W.L){set(B,MAT.CONCRETE,[188,182,168]);B.box(W,s-.5,s+.5,5,BS,-1.5,-.35,'flr');const p=W.at(s,-.9);ctx.colliders.push([p[0],p[1],.65])}W.R=r}
  // glass walls behind the columns
  const gW=inset([Nw,...CAN,S1],1.7),g0=[-1323.2,gW[0][1]-.4],path=[g0,...gW.slice(1,-1),[S1[0],S1[1]+1.2]];
  let acc=0;for(let i=0;i<path.length-1;i++){const F=fr(B,path[i],path[i+1],1,5,BS);ctx.colliders.push(['w',...path[i],...path[i+1]]);wall(B,F,i,low,i===8||i===9)}
  // south and east sides: the same glass between stone piers; north: the old dark granite arches
  const Sg=fr(B,[S1[0],S1[1]+1.2],[S2[0],S2[1]+1.2],1,5,BS),Sb=fr(B,S1,S2,.9,5,BT+.2);wall(B,Sg,20,low);set(B,MAT.PLAIN,WHT);B.panel(Sb,0,Sb.L,BS,BT+.12);set(B,MAT.CONCRETE,[188,182,168]);for(const s of[.6,6,11.4,16.6])B.box(Sb,s-.45,s+.45,5,BS,-1,-.1,'flr');
  [[S2,E3],[E3,E4],[E4,N5]].forEach(([a,b],i)=>{const F=fr(B,a,b,1,5,BT+.2);set(B,MAT.PLAIN,WHT);B.panel(F,0,F.L,BS,BT+.12);wall(B,F,24+i,low,false,-.35);ctx.colliders.push(['w',...a,...b])});ctx.colliders.push(['w',...S1,...S2],['w',...N5,...N6],['w',...N6,...Nw]);
  arches(ctx);for(let s=4;s<54;s+=8){const p=W.at(s,-1);ctx.glow.push([p[0],p[1],13.6,.5])}}
function fr2(B,p,res){const F=new Frame(p);F.R=B.rect(F.L,BT+.2-5,res);F.R.y0=5;F.R.pts=F.p;return F}
function wall(B,F,id,low,doors=false,d=0){const n=Math.max(1,Math.round(F.L/4.69)),W=F.L/n,tr=12.7;for(let i=0;i<n;i++){const a=i*W,b=a+W,p=a+.95;
    set(B,MAT.PLAIN,CLAD);B.box(F,a,p,5,BS,d-.2,d+.06,low?'f':'flr');const k=low?1:3,w=(b-p)/k;for(let j=0;j<k;j++){const s=p+j*w,sd=(id*29+i*11+j*5)&255,dr=doors&&j===1;glass(B,F,s,s+w,dr?7.5:5.15,tr,d,dr?4:7,sd,[46,50,52]);if(!low)glass(B,F,s,s+w,tr,BS,d,4,(sd+91)&255,[46,50,52]);else if(!j)glass(B,F,s,b,tr,BS,d,4,sd+9,[46,50,52]);
      if(dr){set(B,MAT.PLAIN,[44,46,48]);B.box(F,s,s+w,7.4,7.55,d,d+.15,'ftb');glass(B,F,s,s+w/2,5.05,7.4,d-.1,3,sd,[70,72,72]);glass(B,F,s+w/2,s+w,5.05,7.4,d-.1,3,sd+1,[70,72,72])}}
    set(B,MAT.GRANITE,GRN);B.panel(F,p,b,4.9,5.15,d+.02)}}
function arches(ctx){const{B}=ctx,low=B.low,F=fr(B,N5,N6,.9,5,BT+.2),L=F.L;B.sel(-1314,-1341,'hero');B.bake=true;set(B,MAT.GRANITE,GRN);const n=4,W=L/n,w=3.5,sp=12.9,r=.7;
  for(let i=0;i<n;i++){const c=(i+.5)*W,a=c-w/2,b=c+w/2;B.panel(F,i*W,a,5,BT+.1);B.panel(F,b,(i+1)*W,5,BT+.1);const m=low?4:8,y=x=>sp+r*(1-((x-c)/(w/2))**2);for(let j=0;j<m;j++){const u=a+w*j/m,v=a+w*(j+1)/m;B.q(F,[u,y(u),0],[v,y(v),0],[v,BT+.1,0],[u,BT+.1,0],[0,0,1]);B.q(F,[u,y(u),0],[v,y(v),0],[v,y(v),-.6],[u,y(u),-.6],[0,-1,0],'t',[.6,.6,.3,.3])}
    B.q(F,[a,5,0],[a,5,-.6],[a,sp,-.6],[a,sp,0],[1,0,0],'s',[.9,.5,.5,.9]);B.q(F,[b,5,0],[b,5,-.6],[b,sp,-.6],[b,sp,0],[-1,0,0],'s',[.9,.5,.5,.9]);
    glass(B,F,a,b,5.1,9.3,-.6,4,40+i,[70,66,58]);glass(B,F,a,b,9.3,sp+r,-.6,4,50+i,[70,66,58])}
  B.bake=false;const G=fr(B,N6,[-1323.5,-1349.4],.9,5,BT+.2);set(B,MAT.GRANITE,GRN);B.panel(G,0,G.L,5,BT+.1)}
// ---------------------------------------------------------------- Westminster City Hall
const CS=[-1028.21,-1386.1],CE=[-1003.65,-1380.46],CN=[-1016,-1326.75],CW=[-1040.61,-1332.48],QS=[(CE[0]-CS[0])/25.2,(CE[1]-CS[1])/25.2],QN=[(CW[0]-CS[0])/55.04,(CW[1]-CS[1])/55.04],Q=(s,t)=>[CS[0]+QS[0]*s+QN[0]*t,CS[1]+QS[1]*s+QN[1]*t];
const SF=13.73,BN=15.53,H0=19.11,SH=3.276,WH=2.13,PAR=81.27,CONC=[214,209,196],CON2=[200,195,183],SPAN=[146,144,138],CFR=[50,54,52],TAN=[196,178,146];
function side(ctx,a,b,n,pt,id){const{B}=ctx,low=B.low,F=fr(B,a,b,.95,SF-.2,PAR+.2),L=F.L,m=(L-(n-1)*pt-1)/2;B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');
  const X=i=>m+i*pt,d=-.07;B.bake=true;
  // smooth band over the open ground floor; it stops short of the corners, where the corner columns run up
  set(B,MAT.CONCRETE,CONC);B.box(F,.95,L-.95,SF,BN,-.1,.3,'flrtb');B.panel(F,0,.95,SF,BN);B.panel(F,L-.95,L,SF,BN);
  B.panel(F,0,m-.1,BN,PAR);B.panel(F,L-m+.1,L,BN,PAR);B.panel(F,m-.1,L-m+.1,H0+SH*18-SH+5.02,PAR);
  // grey spandrel panels
  set(B,MAT.CONCRETE,SPAN);const rows=[];for(let r=0;r<18;r++)rows.push([H0+SH*r-WH,H0+SH*r]);rows.push([75.82,79.82]);
  for(let i=0;i<n;i++){const s=X(i);let q=BN;for(const[h0,h1]of rows){B.panel(F,s,s+1,q,h0,d);q=h1}}
  // mullions, full height from the band to the parapet
  set(B,MAT.CONCRETE,CONC);for(let i=0;i<=n;i++){const s0=i?X(i-1)+1:m-.1,s1=i<n?X(i):L-m+.1;if(low)B.panel(F,s0,s1,BN,79.9,0);else B.box(F,s0,s1,BN,79.9,d-.1,.05,'flrt')}
  B.bake=false;
  for(let i=0;i<n;i++)rows.forEach(([h0,h1],r)=>{const s=X(i),sd=(id*37+i*13+r*29+i*r)&255,k=rnd(sd+i,r+id*3),top=r===18;
    if(low){glass(B,F,s,s+1,h0,h1,d-.02,4,sd,CFR);return}
    let g=h1;if(k<.36){g=h1-(top?.9:.45)-(k*2.2)*(top?1.6:.9);set(B,MAT.PLAIN,k<.24?[104,164,142]:[176,182,172]);B.panel(F,s+.05,s+.95,g,h1-.05,d-.055)}
    glass(B,F,s,s+1,h0,g,d-.06,4,sd,CFR);set(B,MAT.PLAIN,CFR);B.box(F,s,s+1,h1-.06,h1,d-.12,d+.01,'fb');B.box(F,s,s+1,h0,h0+.05,d-.12,d+.02,'ft');set(B,MAT.PLAIN,[128,125,118]);if(r<18){const y=h1+.55;B.panel(F,s,s+1,y,y+.022,d+.006)}});
  // fluted corner piers, cradle rails at every fourth mullion, the coping rail
  if(!low){for(const[o,g]of[[0,1],[L,-1]])for(let k=0;k<3;k++){const c=o+g*(.16+k*.37);set(B,MAT.CONCRETE,CONC);B.box(F,c-.13,c+.13,BN,PAR,0,.09,'flrt')}
    set(B,MAT.PLAIN,[120,120,116]);for(let i=0;i<=n;i+=4){const c=i?i<n?X(i)-.23:L-m+.28:m-.28;for(const e of[-.07,.07])B.box(F,c+e-.018,c+e+.018,BN+.1,PAR,.07,.13,'flr');B.box(F,c-.14,c+.14,BN+.02,BN+.12,.05,.2,'flrt')}}
  set(B,MAT.PLAIN,[92,94,94]);B.box(F,0,L,PAR,PAR+.1,-.35,.05,'ftb');if(!low){B.box(F,0,L,PAR+.55,PAR+.6,-.25,-.2,'ft');for(let s=.3;s<L;s+=2.9)B.box(F,s-.02,s+.02,PAR,PAR+.55,-.25,-.2,'flr')}
  return F}
function cityhall(ctx){const{B}=ctx,low=B.low;
  side(ctx,CS,CE,16,1.447,1);side(ctx,CE,CN,36,1.46,2);side(ctx,CN,CW,16,1.447,3);side(ctx,CW,CS,36,1.46,4);
  // roof: deck, clad plant storey with sloping walls and chamfered southern corners, aerials, flagstaff
  B.sel(...Q(12.6,27),'hero');B.bake=true;set(B,MAT.ASPHALT,RF);B.poly([Q(.3,.3),Q(24.9,.3),Q(24.9,54.7),Q(.3,54.7)],[],PAR-.3,1,ctx.triF);
  const ring=(k,h)=>[[2+k*.6,1.35+k],[23.2-k*.6,1.35+k],[23.9-k,2.1+k*.6],[23.9-k,53-k],[1.2+k,53-k],[1.2+k,2.15+k*.6]].map(p=>[...Q(...p),h]),r0=ring(0,PAR-.3),r1=ring(.4,86.3);
  for(let i=0;i<6;i++){const a=r0[i],b=r0[(i+1)%6],c=r1[(i+1)%6],e=r1[i],F=bare([a,b]),l=F.L,pr=p=>(p[0]-a[0])*F.tx+(p[1]-a[1])*F.ty,dp=p=>(p[0]-a[0])*F.nx+(p[1]-a[1])*F.ny;set(B,MAT.PLAIN,[158,166,170]);B.q(F,[0,a[2],0],[l,a[2],0],[pr(c),c[2],dp(c)],[pr(e),e[2],dp(e)],[0,.25,.97]);
    if(!low){set(B,MAT.PLAIN,[138,146,150]);const m=Math.round(l/1.5);for(let j=1;j<m;j++){const s=l*j/m,t=pr(e)+(pr(c)-pr(e))*j/m;B.q(F,[s-.03,a[2],.03],[s+.03,a[2],.03],[t+.03,c[2],dp(c)+.03],[t-.03,c[2],dp(c)+.03],[0,.25,.97])}}}
  set(B,MAT.LEAD,[150,156,160]);B.poly(r1.map(p=>p.slice(0,2)),[],86.3,1,ctx.triF);B.bake=false;
  set(B,MAT.PLAIN,[150,152,152]);for(const[s,t,w,l,h]of[[9,14,3,4,87.5],[14,26,4,6,87.8],[9,40,3,3,87.4]]){const p=[Q(s,t),Q(s+w,t),Q(s+w,t+l),Q(s,t+l)];for(let i=0;i<4;i++){const F=bare([p[i],p[(i+1)%4]]);B.panel(F,0,F.L,86.3,h)}B.poly(p,[],h,1,ctx.triF)}
  set(B,MAT.PLAIN,[222,222,218]);const fp=Q(10,.9);B.lathe(...fp,[[.07,PAR-.3],[.05,86],[.03,89.7],[0,89.7]],6);flag(ctx,fp[0],fp[1],88.1,2.4,1.3,{az:.2});set(B,MAT.PLAIN,[190,192,190]);if(!low)for(const[s,t,h]of[[5,6,88.5],[20,8,88],[18,30,90],[6,46,88.6]])B.lathe(...Q(s,t),[[.035,86.2],[.02,h],[0,h]],4);
  undercroft(ctx)}
function undercroft(ctx){const{B}=ctx,low=B.low,g=4.95;B.sel(...Q(12,6),'hero');
  B.bake=true;set(B,MAT.PLAIN,[150,140,124]);B.poly([Q(0,0),Q(25.2,0),Q(25.2,55.04),Q(0,55.04)],[],SF,-1,ctx.triF,{ao:.6});if(!low)for(let t=.6;t<6.2;t+=.5){const F=bare([Q(1.6,t),Q(24,t)]);set(B,MAT.PLAIN,[120,110,96]);B.box(F,0,F.L,SF-.1,SF,-.06,.06,'fb')}
  {const gz=(x,y)=>ctx.GH(x,y)+.03,flr=(a,b,c,d)=>B.poly([Q(a,c),Q(b,c),Q(b,d),Q(a,d)],[],gz,1,ctx.triF);set(B,MAT.YORK,[190,184,172]);for(let i=0;i<5;i++){flr(i*5.04,i*5.04+5.04,-.1,3.2);flr(i*5.04,i*5.04+5.04,3.2,6.7)}for(let i=0;i<8;i++)flr(21.9,25.3,6.7+i*6.1,12.8+i*6.1)}
  // plain concrete columns along the front, and their like down the open east side
  const col=(s0,s1,t0,t1)=>{const p=[Q(s0,t0),Q(s1,t0),Q(s1,t1),Q(s0,t1)];for(let i=0;i<4;i++){const F=fr(B,p[i],p[(i+1)%4],.8,g,SF);set(B,MAT.CONCRETE,CONC);B.panel(F,0,F.L,g+.22,SF);set(B,MAT.GRANITE,[70,70,70]);B.panel(F,0,F.L,g-1.8,g+.22);ctx.colliders.push(['w',...p[i],...p[(i+1)%4]])}};
  col(.35,1.6,.05,1.95);col(7.56,8.76,.05,1.95);col(15.9,17.05,.05,1.95);col(23.5,24.7,.05,1.95);col(23.5,24.9,8.2,9.6);col(23.5,24.9,16.2,17.6);
  B.bake=false;
  // the lobby stands 6.3 m behind the front: a tan fascia, green glass to the ground, revolving doors with the council's 64 above
  const LB=6.3,LT=11.72,a=Q(0,LB),b=Q(22,LB),F=fr(B,a,b,.9,g,SF);set(B,MAT.PLAIN,TAN);B.panel(F,0,F.L,LT,SF-.15);B.q(F,[0,LT,0],[F.L,LT,0],[F.L,LT,-.5],[0,LT,-.5],[0,-1,0],'t');set(B,MAT.PLAIN,[60,54,48]);B.panel(F,0,F.L,SF-.15,SF,-.1);
  const n=14,w=22/n,GF=[46,62,55];for(let i=0;i<n;i++){const s=i*w,sd=60+i*7;if(i===3||i===4){glass(B,F,s,s+w,8,LT,-.35,4,sd,GF);continue}glass(B,F,s,s+w,g+.1,8.05,-.35,7,sd,GF);glass(B,F,s,s+w,8.05,LT,-.35,4,sd+3,GF)}
  const c=F.at(4*w,-.1);for(const k of[-.0]){set(B,MAT.PLAIN,[58,60,60]);B.lathe(c[0],c[1],[[1.45,7.75],[1.45,8.05],[0,8.06]],low?8:20);B.lathe(c[0],c[1],[[1.45,g],[1.45,g+.08]],low?8:20);const m=low?4:8;for(let i=0;i<m;i++){const t=i*Math.PI*2/m,t2=t+Math.PI*2/m,p=[c[0]+Math.cos(t)*1.42,c[1]+Math.sin(t)*1.42],q=[c[0]+Math.cos(t2)*1.42,c[1]+Math.sin(t2)*1.42],R=bare([p,q]);glass(B,R,0,R.L,g+.05,7.75,0,7,i,[96,98,98])}ctx.colliders.push([c[0],c[1],1.5])}
  const wh=[238,240,236],t=ctx.txt('64','serif');if(t)sign(B,F,4.9,7.1,8.9,10.3,-.3,t,wh);set(B,MAT.PLAIN,wh);B.flag=2;for(let i=0;i<5;i++){const y=8.9+i*.3;B.q(F,[3.1,y,-.3],[4.2,y+.12,-.3],[4.2,y+.3,-.3],[3.1,y+.18,-.3],[0,0,1])}B.flag=0;
  set(B,MAT.GRANITE,[70,70,70]);B.panel(F,0,F.L,g-1.8,g+.1,-.33);ctx.colliders.push(['w',...Q(0,LB),...Q(22,LB)]);
  // return of the lobby glass on the west wall, the pale pier with the street's name, then grey cladding with two big pictures of birches
  const W=fr(B,Q(0,55.04),Q(0,LB),.9,g,SF),L=W.L,at=t=>55.04-t;set(B,MAT.CONCRETE,CONC);B.panel(W,at(9.25),L,LT,SF-.15);B.panel(W,at(9.25),at(8),g-1.8,LT);set(B,MAT.PLAIN,[40,38,36]);B.panel(W,0,L,SF-.15,SF,-.15);glass(B,W,at(8),L-.25,g+.1,LT,-.2,7,33,GF);set(B,MAT.PLAIN,CFR);B.box(W,L-.25,L,g,LT,-.3,0,'flr');
  set(B,MAT.PLAIN,[236,236,232]);B.panel(W,at(7.9),at(7.1),12.35,12.75,.03);
  B.bake=true;set(B,MAT.GRANITE,[150,148,144]);B.panel(W,0,at(9.25),g-1.8,SF-.15,-.06);B.panel(W,at(8),L,g-1.8,g+.1,-.18);B.bake=false;
  const mur=[[10.3,14.85],[15.5,20.05]];for(const[t0,t1]of mur){set(B,MAT.PLAIN,[62,62,62]);B.panel(W,at(t1),at(t0),g+.3,12.5,-.03);if(!low)for(let i=0;i<22;i++){const s=at(t1)+.15+(t1-t0-.3)*rnd(i*3+1,Math.round(t0)),q=.04+.09*rnd(i,5),h=rnd(i,9);set(B,MAT.PLAIN,h<.5?[128,128,126]:[96,96,96]);B.q(W,[s-q,g+.35,-.02],[s+q,g+.35,-.02],[s+q*.6+.08*h,12.45,-.02],[s-q*.6+.08*h,12.45,-.02],[0,0,1])}}
  if(!low){set(B,MAT.PLAIN,[118,116,112]);for(const t of[20.9,24.5,28,31.5,35,38.5,42,45.5,49,52.5])B.panel(W,at(t)-.012,at(t)+.012,g,SF-.2,-.05);for(const h of[8.5,11.2])B.panel(W,0,at(20.5),h-.01,h+.01,-.05)}
  ctx.colliders.push(['w',...Q(0,55.04),...Q(0,LB)]);
  // shopfront down the east side and the closed north end
  const E=fr(B,Q(22,LB),Q(22,55.04),.9,g,SF),m=low?8:12,q=E.L/m;set(B,MAT.PLAIN,[72,72,70]);B.panel(E,0,E.L,9.3,SF);for(let i=0;i<m;i++)glass(B,E,i*q,i*q+q,g+.1,9.3,-.05,i%3?2:5,90+i*5,[58,60,60]);
  set(B,MAT.GRANITE,[70,70,70]);B.panel(E,0,E.L,g-1.8,g+.1,-.03);const N=fr(B,Q(22,55.04),Q(0,55.04),.9,g,SF);set(B,MAT.CONCRETE,CON2);B.panel(N,0,N.L,g-1.8,SF);for(const s of[2.5,9,15.5]){if(low)glass(B,N,s,s+4,4.2,9,.03,4,s*9|0,[60,64,66]);else for(let j=0;j<3;j++)glass(B,N,s+j*4/3,s+j*4/3+4/3,4.2,9,.03,4,(s*9+j*5)|0,[60,64,66]);set(B,MAT.CONCRETE,CON2);B.box(N,s-.15,s+4.15,9,9.25,0,.14,'ftb')}ctx.colliders.push(['w',...Q(22,LB),...Q(22,55.04)],['w',...Q(22,55.04),...Q(0,55.04)]);
  // cluster of polished pointed tubes by the west wall
  for(let i=0;i<(low?9:25);i++){const k=low?i*2.8:i,a=k*2.4,r=1.28*Math.sqrt((k+.5)/25),[x,y]=Q(-2.55+Math.cos(a)*r*.75,12.9+Math.sin(a)*r),h=8.3-1.7*r+.25*rnd(i,3);set(B,MAT.PLAIN,[198,202,204]);B.lathe(x,y,[[.1,g-.3],[.1,h-.35],[0,h]],low?4:7)}ctx.colliders.push([...Q(-2.55,12.9),1.35]);
  // flagstaff leaning out from the front band
  {const p=Q(8.6,-.3),d=[-QN[0],-QN[1]],o=[p[0]+d[0]*4.2,p[1]+d[1]*4.2],F2=bare([p,o]);set(B,MAT.PLAIN,[190,190,188]);const y0=13.9,y1=17.6;for(const e of[-.05,.05]){B.q(F2,[0,y0,e],[F2.L,y1,e],[F2.L,y1+.1,e],[0,y0+.1,e],[0,0,Math.sign(e)]);}B.q(F2,[0,y0+.1,-.05],[F2.L,y1+.1,-.05],[F2.L,y1+.1,.05],[0,y0+.1,.05],[-.6,.8,0],'t');B.q(F2,[0,y0,-.05],[F2.L,y1,-.05],[F2.L,y1,.05],[0,y0,.05],[.6,-.8,0],'t');
    flag(ctx,o[0]-d[0]*.3,o[1]-d[1]*.3,15,1.5,2.2,{az:Math.atan2(d[1],d[0])-1.3})}
  for(const s of[4,12,20])ctx.glow.push([...Q(s,3.2),13,.55])}
// ----------------------------------------------------------------
export function plan(ctx){const D=ctx.D,I=ctx.inst,S=new Set([24642,23707]);for(const b of D.b)if(S.has(b.i)||S.has(b.o))b.hero='vtowers';
  const R=[[[-1323.6,-1342.3],PROW,...CAN.slice(1),S1,S2,E3,E4,N5],[Q(-.2,-.2),Q(25.4,-.2),Q(25.4,55.2),Q(-.2,55.2)],[Q(-4.2,11.2),Q(-.2,11.2),Q(-.2,14.6),Q(-4.2,14.6)]];
  const inn=(x,y)=>R.some(R=>{let c=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c});
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inn(t[0],t[1]));D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const n in D.pt||{})if(n!=='tree'&&Array.isArray(D.pt[n]))D.pt[n]=D.pt[n].filter(t=>!inn(t[0],t[1]));
  for(const n in I)if(Array.isArray(I[n]))I[n]=I[n].filter(q=>!Array.isArray(q)||!inn(q[0],q[1]))}
export function build(ctx){const{B}=ctx;B.flag=0;B.emis=0;B.ao=1;B.p2=0;portland(ctx);cityhall(ctx);B.bake=false;B.flag=0;B.emis=0}
