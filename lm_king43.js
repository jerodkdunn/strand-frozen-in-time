// 43 King Street, Covent Garden (Thomas Archer for the Earl of Orford, 1716-17): seven bays of painted brick between four giant Composite pilasters.
// s runs along the front from its west end, d outward from the face of the rusticated end piers, heights above sea level.
// Levels, bays and setbacks come from five street photographs solved together with the map outline; the roof from the laser survey.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
import{glass,sign}from'./facade.js?v=8b7ed1b1';
import{kit}from'./lm_mch_kit.js?v=8b7ed1b1';
import{lump}from'./orders.js?v=8b7ed1b1';
const PI=Math.PI,NUM=176,A=[-93.01,241.87],C=[-77.35,252.67],OUT=[[-77.35,252.67],[-92.82,273.74],[-107.84,263.53],[-99.75,252.38],[-93.01,241.87]];
const TL=Math.hypot(C[0]-A[0],C[1]-A[1]),T=[(C[0]-A[0])/TL,(C[1]-A[1])/TL],N=[T[1],-T[0]],OF=.21; // the end piers stand this far in front of the map line
const P=(s,d)=>[A[0]+T[0]*s+N[0]*(d+OF),A[1]+T[1]*s+N[1]*(d+OF)];
// the front is symmetrical about X0
const X0=9.645,BD=-.235,DI=.18,DB=-2.1,PI_=3.68,PO=8.67,PH=.535;
const OFF=[-7.28,-5.03,-2.22,0,2.22,5.07,7.33];
const FL=22.95,STN=[226,218,200],WHT=[244,243,238],BRK=[184,116,92],LEA=[112,120,128],SLT=[74,68,68],IRN=[17,17,18],YEL=[112,94,70],SOOT=[72,64,55],POT=[120,78,58],GLA=[150,178,184],DRK=[22,22,23];
const PIL=[[X0-PO,0,-.1],[X0-PI_,DI,.03],[X0+PI_,DI,.03],[X0+PO,0,-.1]]; // centre, pier face, shaft face
const frame=()=>new Frame([P(0,0),P(TL,0)]);
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const sdOf=(x,y)=>[(x-A[0])*T[0]+(y-A[1])*T[1],(x-A[0])*N[0]+(y-A[1])*N[1]-OF];
export function plan(ctx){const{D}=ctx,K=kit(ctx,A,0);for(const b of D.b)if(b.i===NUM||b.o===NUM)b.hero='king43';
  K.sweep(D,(x,y)=>{if(inP(OUT,x,y))return true;const[s,d]=sdOf(x,y);return s>.2&&s<18.7&&d>-.6&&d<1.95})}
// plan of the plot behind the front: left and right party walls
const SL=d=>d>-12.48?.42*(-d/12.48):.42+(.09-.42)*((-d-12.48)/13.77),SR=d=>19.02-.77*(-d/26.13);
export function build(ctx){
  const{B,GH}=ctx,low=!!B.low,K=kit(ctx,A,0),F=frame();
  const back=new Frame([P(X0+3.3,DB),P(X0-3.3,DB)].reverse()),pl=new Frame([P(X0-3.13,DI),P(X0-3.13,DB)]),pr=new Frame([P(X0+3.13,DB),P(X0+3.13,DI)]);
  const gl=new Frame([P(SL(-26.4),-26.4),P(SL(-12.5),-12.5),P(0,-.4)]),gr=new Frame([P(TL,-.4),P(SR(-26.3),-26.3)]);
  const k1=new Frame([P(13,-17),P(SL(-17),-17)]),k2=new Frame([P(SR(-21),-21),P(13,-21)]),k3=new Frame([P(13,-21),P(13,-17)]),k4=new Frame([P(SR(-26.3),-26.3),P(SL(-26.4),-26.4)]);
  K.rect(F,20.9,41.2,.4);K.rect(back,20.9,28,.4);K.rect(pl,20.9,28,.4);K.rect(pr,20.9,28,.4);for(const f of[gl,gr,k1,k2,k3,k4])K.rect(f,20.9,43.2,1);
  const mt=(m,c,k=1)=>K.mt(m,c,k),hs=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)};
  const at=(s,d=0,f=F,k='hero')=>{const p=f.at(s,d);B.sel(p[0],p[1],k)},hi=(s,d=0)=>at(s,d,F,'hi'),bk=fn=>K.bake(true,fn);
  const st=(k=1,c=STN)=>mt(MAT.STUCCO,c,k),wh=(k=1)=>mt(MAT.PLAIN,WHT,k),ir=()=>mt(MAT.PLAIN,IRN);
  const no=(f,fn)=>{const r=f.R;f.R=null;fn();f.R=r};
  // a moulding that breaks forward round a pier: front and mitred returns. pr: [projection beyond the face, height]; df face, db where the returns die into the wall
  const brk=(f,a,z,pr,df,db,o={})=>{for(let j=0;j<pr.length-1;j++){const[x0,h0]=pr[j],[x1,h1]=pr[j+1];let nd=h1-h0,nh=x0-x1;const l=Math.hypot(nd,nh);if(l<.002)continue;nd/=l;nh/=l;const u=nh<-.3?.72:nh>.3?1:.9,v=nh<-.3?.8:1,e0=o.l===0?0:1,e1=o.r===0?0:1;
      B.q(f,[a-x0*e0,h0,df+x0],[z+x0*e1,h0,df+x0],[z+x1*e1,h1,df+x1],[a-x1*e0,h1,df+x1],[0,nh,nd],Math.abs(nh)>.8?'t':'f',[u,u,v,v]);
      if(e0)B.q(f,[a-x0,h0,db],[a-x0,h0,df+x0],[a-x1,h1,df+x1],[a-x1,h1,db],[-nd,nh,0],Math.abs(nh)>.8?'t':'s',[u*.7,u,v,v*.7]);
      if(e1)B.q(f,[z+x0,h0,db],[z+x0,h0,df+x0],[z+x1,h1,df+x1],[z+x1,h1,db],[nd,nh,0],Math.abs(nh)>.8?'t':'s',[u*.7,u,v,v*.7])}};
  // dressed block: margins sunk to the joint. pl 'f' on the front, 's' on a return facing g
  const blk=(f,a,z,y0,y1,d,o={})=>{const b=.02,t=.03,g=o.g,c=o.c||[0,0],p=c[0]?0:b,q=c[1]?0:b,pt=(u,y,x)=>g?[d+g*x,y,u]:[u,y,d+x],n=g?[g,0,0]:[0,0,1],pl=g?'s':'f',ao=o.ao||[1,1,1,1];st(1-.05+.1*hs(Math.round(a*20+(g||0)),Math.round(y0*20)));
    B.q(f,pt(a+p,y0+b,0),pt(z-q,y0+b,0),pt(z-q,y1-b,0),pt(a+p,y1-b,0),n,pl,ao);if(low)return;
    const e=(P,Q,R,S,x,y)=>B.q(f,P,Q,R,S,g?[g*.6,y*.8,x*.8]:[x*.8,y*.8,.6],pl,[.5,.5,.85,.85].map((v,i)=>v*ao[i])),a1=c[0]?a+t:a,z1=c[1]?z-t:z;
    e(pt(a1,y0,-t),pt(z1,y0,-t),pt(z-q,y0+b,0),pt(a+p,y0+b,0),0,-1);e(pt(a1,y1,-t),pt(z1,y1,-t),pt(z-q,y1-b,0),pt(a+p,y1-b,0),0,1);if(p)e(pt(a,y0,-t),pt(a,y1,-t),pt(a+b,y1-b,0),pt(a+b,y0+b,0),-1,0);if(q)e(pt(z,y0,-t),pt(z,y1,-t),pt(z-b,y1-b,0),pt(z-b,y0+b,0),1,0)};
  // parts that stand before or behind the plane the baked light is measured on take the light of one free point of the front instead: low in the middle bays, or up on the attic
  const lit=h=>{const R=F.R,q=Math.round((h-R.y0)/R.H*(R.h-1)),x=Math.round(10.75/R.L*(R.w-1));return{...R,x:R.x+x,y:R.y+q,w:1,h:1}},LO=lit(30.2),HI=lit(38.3);
  const sky=(f,fn,k=.9,R=LO)=>{const r=f.R,c=B.c,a=B.ao;f.R=R;B.ao=a*(k+.1);B.c=[c[0]*1.16,c[1]*1.14,c[2]*1.09].map(x=>Math.min(255,x));fn();f.R=r;B.c=c;B.ao=a},run=(f,a,z,pr)=>sky(f,()=>brk(f,a,z,pr,0,0,{l:0,r:0}),.9,pr[0][1]>36?HI:LO),on=(R,fn)=>{const r=F.R;F.R=R;fn();F.R=r};
  const H={run,sky,on,LO,HI,B,ctx,low,K,F,GH,mt,hs,at,hi,bk,st,wh,ir,no,brk,blk,back,pl,pr,gl,gr,k1,k2,k3,k4};
  for(const g of[walls,piers,porch,steps,area,strings,order,cornices,attic,roof,rear])g(H);
  // the walls a walker meets
  const w=(s0,d0,s1,d1)=>ctx.colliders.push(['w',...P(s0,d0),...P(s1,d1)]);w(.5,1.65,X0-1.3,1.65);w(X0+1.3,1.65,18.5,1.65);w(.5,0,.5,1.65);w(18.5,0,18.5,1.65);w(X0-1.35,1.72,X0+1.35,1.72)}
// ------------------------------------------------------------ windows
// height of a segmental or nearly round head above x from its centre
const head=(hw,ys,yc)=>{const r=yc-ys,R=(hw*hw+r*r)/(2*r);return x=>yc-R+Math.sqrt(Math.max(0,R*R-x*x))};
// o: y0 sill, ys springing, yc crown, rows of glazing bars (o.m = the meeting rail), dp depth of the reveal
function windowAt(H,c,o){const{B,low,F,K,mt,wh,st,at,hi,bk,brk}=H,hw=o.hw??.57,fw=.065,dp=o.dp??.24,G=BD-dp,n=o.ys<o.yc-.01?(low?4:o.yc-o.ys>.3?10:7):1,cy=n>1?head(hw,o.ys,o.yc):()=>o.yc,xs=[...Array(n+1)].map((_,i)=>-hw+2*hw*i/n);
  at(c);bk(()=>{mt(MAT.STUCCO,BRK);if(n>1)for(let i=0;i<n;i++){const a=xs[i],b=xs[i+1];if(o.yc-Math.min(cy(a),cy(b))<.003)continue;B.q(F,[c+a,cy(a),BD],[c+b,cy(b),BD],[c+b,o.yc+.002,BD],[c+a,o.yc+.002,BD],[0,0,1])}
    for(const g of[-1,1])B.q(F,[c+g*hw,o.y0,BD],[c+g*hw,o.y0,G],[c+g*hw,o.ys,G],[c+g*hw,o.ys,BD],[-g,0,0],'s',[.85,.55,.5,.8]);
    for(let i=0;i<n;i++){const a=xs[i],b=xs[i+1],y=cy(a),z=cy(b),l=Math.hypot(b-a,z-y);B.q(F,[c+a,y,BD],[c+b,z,BD],[c+b,z,G],[c+a,y,G],[(z-y)/l,-(b-a)/l,0],'t',[.6,.6,.35,.35])}
    B.q(F,[c-hw,o.y0,BD],[c+hw,o.y0,BD],[c+hw,o.y0,G],[c-hw,o.y0,G],[0,1,0],'t',[1,1,.6,.6])});
  // stone sill
  if(o.sill){st(1.03);const a=c-hw-o.sill[1],z=c+hw+o.sill[1],y=o.y0-o.sill[0];B.box(F,a,z,y,o.y0-.01,BD,BD+.1,'flrb');B.q(F,[a,o.y0-.01,BD+.1],[z,o.y0-.01,BD+.1],[z,o.y0+.015,BD-.02],[a,o.y0+.015,BD-.02],[0,1,0],'t')}
  // glass, then the white box frame, sashes and bars
  const g0=G+.03,f0=o.f0??o.y0+.05,R0=F.R;F.R=o.y0>37?H.HI:H.LO;glass(B,F,c-hw+.02,c+hw-.02,f0,o.yc-.02,g0,4,((c*37+o.y0*11)|0)&255,WHT);wh();
  const fx=g0+.085,IW=hw-fw;for(const g of[-1,1]){const a=Math.min(c+g*hw,c+g*IW),z=Math.max(c+g*hw,c+g*IW);B.box(F,a,z,o.y0,o.ys,g0,fx,g<0?'fr':'fl')}
  B.box(F,c-IW,c+IW,o.y0,f0+.05,g0,fx,'ft');for(let i=0;i<n;i++){const a=xs[i],b=xs[i+1],y=cy(a),z=cy(b),k=IW/hw;B.q(F,[c+a,y,fx],[c+b,z,fx],[c+b*k,z-fw,fx],[c+a*k,y-fw,fx],[0,0,1]);if(!low)B.q(F,[c+a*k,y-fw,fx],[c+b*k,z-fw,fx],[c+b*k,z-fw,g0],[c+a*k,y-fw,g0],[0,-1,0],'t',[.6,.6,.4,.4])}
  const S=f0+.05;for(const e of[-1,1]){const x=c+e*IW/3,t=cy(IW/3)-fw+.01;if(low)B.panel(F,x-.016,x+.016,S,t,g0+.02);else{B.box(F,x-.0125,x+.0125,S,o.m,g0,g0+.025,'flr');B.box(F,x-.0125,x+.0125,o.m,t,g0,g0+.055,'flr')}}
  for(const y of o.rows){const m=y===o.m,h=m?.026:.0125;if(low)B.panel(F,c-IW,c+IW,y-h,y+h,g0+.022);else B.box(F,c-IW,c+IW,y-h,y+h,g0,g0+(m?.07:y<o.m?.025:.055),m?'ftb':'ft')}
  if(!low){B.box(F,c-IW,c-IW+.03,S,o.m,g0,g0+.03,'fr');B.box(F,c+IW-.03,c+IW,S,o.m,g0,g0+.03,'fl');B.box(F,c-IW,c-IW+.03,o.m,o.ys-.04,g0,g0+.06,'fr');B.box(F,c+IW-.03,c+IW,o.m,o.ys-.04,g0,g0+.06,'fl')}
  F.R=R0;if(o.key){const[w0,w1,y1]=o.key,y0=o.yc-.03,d=BD+.06;H.sky(F,()=>{st(1.04);B.q(F,[c-w0,y0,d],[c+w0,y0,d],[c+w1,y1,d],[c-w1,y1,d],[0,0,1]);for(const g of[-1,1])B.q(F,[c+g*w0,y0,BD-.03],[c+g*w0,y0,d],[c+g*w1,y1,d],[c+g*w1,y1,BD-.03],[g,-.15,0],'s',[.6,.9,.9,.6]);B.q(F,[c-w0,y0,d],[c+w0,y0,d],[c+w0,y0,BD-.1],[c-w0,y0,BD-.1],[0,-1,0],'t',[.6,.6,.4,.4]);B.q(F,[c-w1,y1,d],[c+w1,y1,d],[c+w1,y1,BD],[c-w1,y1,BD],[0,1,0],'t')},.78)}}
const GW={y0:23.99,ys:26.82,yc:26.95,m:25.42,rows:[24.47,24.95,25.42,25.9,26.37],sill:[.13,.1],key:[.13,.19,27.5]};
const W1={y0:28.79,ys:31.93,yc:32.06,m:30.41,rows:[29.42,29.9,30.41,30.9,31.4],sill:[.13,.1],key:[.13,.2,32.64]};
const W2={y0:33.62,ys:35.69,yc:35.81,m:34.66,rows:[34.2,34.66,35.12],sill:[.12,.1],key:[.13,.2,36.4]};
const W3={hw:.53,y0:37.43,f0:37.52,ys:38.72,yc:38.72,m:38.15,rows:[37.84,38.15,38.45],dp:.1};
const mid=i=>i>1&&i<5;
function walls(H){const{B,F,K,mt,bk,at,st,wh,low}=H,ops=[];
  OFF.forEach((o,i)=>{const c=X0+o,a=c-.57,z=c+.57;if(!mid(i)){ops.push({a,z,y0:GW.y0,y1:GW.yc});ops.push({a:c-.55,z:c+.55,y0:20.9,y1:22.5})}ops.push({a,z,y0:W1.y0,y1:W1.yc},{a,z,y0:W2.y0,y1:W2.yc},{a:c-.53,z:c+.53,y0:W3.y0,y1:W3.yc})});
  const X=[0,X0-3.3,X0+3.3,TL];for(let k=0;k<3;k++){const a=X[k],z=X[k+1],q=ops.filter(p=>p.a>a&&p.z<z);at((a+z)/2);bk(()=>{mt(MAT.STUCCO,BRK);if(k===1)K.wall(F,a,z,28.2,38.95,BD,q);else{K.wall(F,a,z,23,38.95,BD,q);wh(.97);K.wall(F,a,z,20.9,22.97,BD+.05,q);B.q(F,[a,22.97,BD+.05],[z,22.97,BD+.05],[z,23.01,BD],[a,23.01,BD],[0,.9,.4],'t')}})}
  OFF.forEach((o,i)=>{const c=X0+o,rd=mid(i);if(!rd){windowAt(H,c,GW);cellar(H,c)}windowAt(H,c,rd?{...W1,ys:31.55,yc:32.08}:W1);windowAt(H,c,rd?{...W2,ys:35.36,yc:35.83}:W2);windowAt(H,c,W3)});
  // painted strips between the three middle windows, and the thin line of stone at the springing
  for(const e of[-1.13,1.13]){at(X0+e);wh();bk(()=>H.on(H.LO,()=>{B.box(F,X0+e-.205,X0+e+.205,28.3,32.72,BD,BD+.05,'flr');B.box(F,X0+e-.205,X0+e+.205,33.05,36.42,BD,BD+.05,'flr')}))}
  for(const y of[31.53,35.36]){const q=[-PI_+.41,-2.79,-1.65,-1.335];for(const g of[-1,1])for(const[a,z]of[[q[0],q[1]],[q[2],q[3]],[-.925,-.57]]){at(X0);st(.95);const s0=X0+(g<0?a:-z),s1=X0+(g<0?z:-a);B.box(F,s0,s1,y-.03,y+.03,BD,BD+.035,'ftb')}}}
// heads of the cellar windows, seen down in the area
function cellar(H,c){const{B,F,at,wh,bk,mt,low,ir}=H,d=BD+.05,hw=.55,ys=22.36,yc=22.5,cy=head(hw,ys,yc),n=low?3:6,G=d-.3;at(c);bk(()=>{wh(.95);for(let i=0;i<n;i++){const a=-hw+2*hw*i/n,b=-hw+2*hw*(i+1)/n;B.q(F,[c+a,cy(a),d],[c+b,cy(b),d],[c+b,yc+.002,d],[c+a,yc+.002,d],[0,0,1]);B.q(F,[c+a,cy(a),d],[c+b,cy(b),d],[c+b,cy(b),G],[c+a,cy(a),G],[0,-1,0],'t',[.6,.6,.35,.35])}
    for(const g of[-1,1])B.q(F,[c+g*hw,20.9,d],[c+g*hw,20.9,G],[c+g*hw,ys,G],[c+g*hw,ys,d],[-g,0,0],'s',[.7,.4,.4,.7])});
  glass(B,F,c-hw,c+hw,21.4,yc,G+.02,4,(c*13|0)&255,DRK);wh(.9);for(const x of[-.18,.18])B.box(F,c+x-.014,c+x+.014,21.4,yc-.02,G+.02,G+.05,'f');B.box(F,c-hw,c+hw,21.97,22.02,G+.02,G+.06,'ft');for(const g of[-1,1])B.box(F,c+g*(hw-.03)-.03,c+g*(hw-.03)+.03,21.4,ys,G+.02,G+.07,'flr')}
// ------------------------------------------------------------ rusticated piers of the ground floor
const NC=14,RH=(27.35-FL)/NC;
function piers(H){const{B,F,at,bk,st,wh,blk,brk,hs,low}=H;
  PIL.forEach(([c,df],k)=>{const a=c-PH,z=c+PH,inn=k===1?1:k===2?-1:0;at(c);bk(()=>{
    st(.5);B.panel(F,a+.03,z-.03,FL,27.35,df-.031);for(const g of[-1,1])B.q(F,[g<0?a+.031:z-.031,FL,g===inn?-.84:BD],[g<0?a+.031:z-.031,FL,df-.031],[g<0?a+.031:z-.031,27.35,df-.031],[g<0?a+.031:z-.031,27.35,g===inn?-.84:BD],[g,0,0],'s');
    for(let i=0;i<NC;i++){const y=FL+i*RH,Y=y+RH,x=i%2?[a,c-PH*.42,c+PH*.42,z]:[a,c,z];for(let j=0;j<x.length-1;j++)blk(F,x[j],x[j+1],y,Y,df,{c:[j===0,j===x.length-2]});
      // returns: short beside the brick, deep inside the porch
      for(const g of[-1,1]){const deep=g===inn?-.82:BD;blk(F,deep,df,y,Y,g<0?a:z,{g,ao:[.65,1,1,.65],c:[0,1]})}}
    // foot: a stone ledge on a painted plinth
    wh(.96);B.box(F,a-.06,z+.06,20.9,22.72,inn?-.9:BD,df+.04,'flr');st(1.02);brk(F,a,z,[[.05,22.7],[.14,22.74],[.15,22.84],[.1,22.9],[0,FL+.01]],df,inn?-.9:BD)})});
  plates(H)}
// the cap of the piers, which is also the architrave over the porch
const CAP=[[0,27.35],[.03,27.36],[.03,27.42],[.06,27.44],[.06,27.5],[.08,27.52],[.14,27.58],[.15,27.62],[.03,27.63],[.03,27.86]],BED=[[.03,27.86],[.07,27.87],[.07,27.93],[.14,27.97],[.17,28.02],[.17,28.06],[.3,28.08],[.3,28.15],[.37,28.24],[.39,28.28],[.39,28.33]],LID=[[.39,28.33],[.33,28.37],[-.35,28.44]];
function strings(H){const{B,F,at,bk,st,mt,brk,low}=H,lo=p=>low?p.filter((q,i)=>i%2===0||i===p.length-1):p;
  PIL.forEach(([c,df],k)=>{at(c);bk(()=>{st(1);H.sky(F,()=>brk(F,c-PH,c+PH,lo([...CAP,...BED.slice(1)]),df,k===0||k===3?BD:-.2));mt(MAT.LEAD,LEA,1.1);brk(F,c-PH,c+PH,LID,df,BD)})});
  // over the porch
  const a=X0-PI_+PH-.05,z=X0+PI_-PH+.05,d=PO_;at(X0);bk(()=>{st(1);H.run(F,a,z,lo([...CAP,...BED.slice(1)]).map(([x,h])=>[d+x,h]));H.sky(F,()=>{B.q(F,[a,27.35,d],[z,27.35,d],[z,27.35,d-.42],[a,27.35,d-.42],[0,-1,0],'t',[.8,.8,.7,.7]);B.q(F,[a,27.2,d-.42],[z,27.2,d-.42],[z,27.7,d-.42],[a,27.7,d-.42],[0,0,-1],'f',[.8,.8,.7,.7])});mt(MAT.LEAD,LEA,1.1);B.mould(F,a,z,LID.map(([x,h])=>[x<0?BD:d+x,h]),{m0:0,m1:0})});
  // side bays: a flat stone course under the first floor; all across, the course under the second
  for(const[a,z]of[[PIL[0][0]+PH,PIL[1][0]-PH],[PIL[2][0]+PH,PIL[3][0]-PH]]){at((a+z)/2);bk(()=>{st(1.03);B.mould(F,a,z,[[BD,27.53],[BD+.05,27.54],[BD+.05,27.84],[BD+.03,27.87],[BD,27.9]],{m0:0,m1:0})})}
  for(let k=0;k<3;k++){const a=PIL[k][0]+.41,z=PIL[k+1][0]-.41;at((a+z)/2);bk(()=>{st(1.02);B.mould(F,a,z,[[BD,32.66],[BD+.06,32.68],[BD+.06,32.8],[BD+.11,32.84],[BD+.13,32.95],[BD+.15,32.97]],{m0:0,m1:0});mt(MAT.LEAD,LEA,1.15);B.mould(F,a,z,[[BD+.15,32.97],[BD+.14,33],[BD,33.11]],{m0:0,m1:0})})}}
const PO_=-.14; // face of the architrave over the porch
function plates(H){const{B,ctx,F,hi,mt,low,wh}=H;
  // street name, west pier
  {const a=.56,z=1.4,y0=26.86,y1=27.31,d=.035,c=PIL[0][0];hi(c);mt(MAT.PLAIN,[232,238,238]);B.box(F,a,z,y0,y1,0,d,'flrtb');const t=(w,x0,h0,h,col)=>{const q=ctx.plate(w);if(q)sign(B,F,x0,x0+(q.w-3)/61*h,h0,h0+h,d+.004,q,col)};t('KING',a+.05,y1-.155,.14,[24,24,26]);t('STREET',a+.05,y1-.3,.14,[24,24,26]);t('WC2',a+.52,y1-.3,.14,[196,30,40]);t('CITY OF WESTMINSTER',a+.05,y0+.035,.062,[196,30,40])}
  // the round green plaque
  {const c=X0-PI_,h=25.68,d=DI,r=.225,n=low?12:28,Q=(t,k,x)=>[c+Math.cos(t)*r*k,h+Math.sin(t)*r*k,d+x];hi(c);for(const[k0,k1,x0,x1,col]of[[1,1,0,.03,[150,166,156]],[1,.9,.03,.034,[196,206,198]],[.9,0,.03,.03,[28,86,66]]]){mt(MAT.PLAIN,col);for(let i=0;i<n;i++){const t=2*PI*i/n,u=2*PI*(i+1)/n,m=(t+u)/2;B.q(F,Q(t,k0,x0),Q(u,k0,x0),Q(u,k1,x1),Q(t,k1,x1),x1>x0+.01?[Math.cos(m),Math.sin(m),0]:[0,0,1])}}
    if(!low){mt(MAT.PLAIN,[206,214,206]);for(let i=0;i<9;i++){const y=h+.135-i*.034,w=Math.sqrt(Math.max(0,.17*.17-(y-h)**2))*(i%2?.9:1);B.panel(F,c-w,c+w,y-.006,y+.006,d+.032)}}}
  // the memorial tablet to Admiral Russell
  {const c=X0+PI_+.055,d=DI,M=[62,64,68];hi(c);mt(MAT.PLAIN,M);B.box(F,c-.29,c+.29,25.17,25.88,d,d+.05,'flrb');B.mould(F,c-.3,c+.3,[[d,25.86],[d+.07,25.88],[d+.07,25.9],[d+.1,25.95],[d+.15,26],[d+.155,26.05],[d,26.06]],{m0:0,m1:0});B.mould(F,c-.35,c+.35,[[d,25.08],[d+.06,25.1],[d+.1,25.15],[d+.1,25.17],[d,25.18]],{m0:0,m1:0});
    mt(MAT.PLAIN,M,1.12);B.box(F,c-.21,c+.21,25.23,25.6,d+.05,d+.065,'flrtb');B.box(F,c-.07,c+.07,25.6,25.69,d+.05,d+.065,'flrt');
    if(!low){for(const[t,y,w,h]of[['HERE',25.62,.055,.035],['LIVED AND DIED',25.55,.15,.04],['ADMIRAL',25.485,.09,.045],['EDWARD RUSSELL',25.405,.18,.055],['EARL OF ORFORD',25.325,.18,.055],['BORN 1653 DIED 1727',25.255,.18,.042]]){const q=ctx.txt(t,'serif');if(q)sign(B,F,c-w,c+w,y,y+h,d+.068,q,[112,112,112])}
      mt(MAT.PLAIN,M,1.1);for(let i=0;i<9;i++){const t=2*PI*i/9;lump(B,F,c+.07*Math.cos(t),25.765+.06*Math.sin(t),.028,.022,.03,d+.05,t)}for(const g of[-1,1]){for(const[x,y,a,b,t]of[[.14,25.8,.06,.02,.5],[.2,25.76,.035,.05,0],[.17,25.68,.03,.05,.4],[.23,25.83,.05,.02,-.4],[.25,25.7,.02,.06,.1]])lump(B,F,c+g*x,y,a,b,.035,d+.05,g*t);lump(B,F,c+g*.31,25.25,.035,.05,.05,d);lump(B,F,c+g*.3,25.35,.02,.03,.04,d);lump(B,F,c+g*.14,25.055,.13,.03,.05,d,g*.25)}}}}
// ------------------------------------------------------------ porch
function porch(H){const{B,ctx,low,F,K,mt,at,hi,bk,st,wh,ir,brk,back,pl,pr}=H,W=3.13,CT=27.28,L=6.6,dr=.77,dt=26.65,cx=3.35;
  const PW=[232,219,196],pw=(k=1)=>mt(MAT.STUCCO,PW,k);
  at(X0,DB);const RR=[F,back,pl,pr].map(f=>f.R);for(const f of[F,back,pl,pr])f.R=null;B.ao=.62;bk(()=>{pw();const o=[{a:cx-dr,z:cx+dr,y0:20.9,y1:dt},...[-2.2,2.24].map(x=>({a:cx+x-.53,z:cx+x+.53,y0:24.03,y1:26.8}))];K.wall(back,0,L,FL-.05,CT+.1,0,o);for(const q of o.slice(1))K.rev(back,q,0,.14);K.rev(back,o[0],.05,.35,0);
    B.panel(pl,.9,pl.L,FL,CT+.05,0);B.panel(pr,0,pr.L-.9,FL,CT+.05,0);
    mt(MAT.STUCCO,PW,.97);const q=(y,n,k)=>B.q(F,[X0-W-.05,y,DB],[X0+W+.05,y,DB],[X0+W+.05,y,DI-.25],[X0-W-.05,y,DI-.25],[0,n,0],'t',k);q(CT,-1,[.5,.5,.8,.8]);mt(MAT.YORK,[196,190,178]);B.flag=1;q(FL,1,[.6,.6,1,1]);B.flag=0;
    // under the floor either side of the steps
    for(const g of[-1,1]){const a=g<0?X0-W-.1:X0+STP(7)-.02,z=g<0?X0-STP(7)+.02:X0+W+.1;mt(MAT.STUCCO,[238,232,220]);B.panel(F,a,z,20.9,22.74,-.12);st(1.02);B.mould(F,a,z,[[-.12,22.72],[.0,22.74],[.03,22.84],[0,22.92],[-.1,FL+.005]],{m0:0,m1:0})}});
  // cove, skirting, door case
  at(X0,DB);pw(1.02);const cv=low?[[0,27.02],[.16,CT]]:[[0,26.98],[.03,27],[.03,27.04],[.06,27.1],[.13,27.18],[.16,27.2],[.16,CT]];B.mould(back,0,L,cv,{m0:0,m1:0});B.mould(pl,.9,pl.L,cv,{m0:0,m1:0});B.mould(pr,0,pr.L-.9,cv,{m0:0,m1:0});
  if(!low)for(const[f,a,z]of[[back,0,cx-dr-.3],[back,cx+dr+.3,L],[pl,.9,pl.L],[pr,0,pr.L-.9]])B.box(f,a,z,FL,FL+.16,0,.02,'ft');
  st(1.04);for(const[a,z,y0,y1]of[[-dr-.28,-dr,FL,dt+.28],[dr,dr+.28,FL,dt+.28],[-dr,dr,dt,dt+.28]])B.box(back,cx+a,cx+z,y0,y1,0,.05,'flrtb');for(const[a,z,y0,y1]of[[-dr-.28,-dr-.2,FL,dt+.28],[dr+.2,dr+.28,FL,dt+.28],[-dr-.2,dr+.2,dt+.2,dt+.28]])B.box(back,cx+a,cx+z,y0,y1,.05,.085,'flrtb');
  mt(MAT.PLAIN,DRK);B.panel(back,cx-dr,cx+dr,FL-.05,dt,-.34);glass(B,back,cx-dr+.06,cx+dr-.06,FL+.08,dt-.06,-.32,5,91,DRK);mt(MAT.PLAIN,DRK);B.box(back,cx-dr,cx-dr+.07,FL,dt,-.33,-.25,'fr');B.box(back,cx+dr-.07,cx+dr,FL,dt,-.33,-.25,'fl');B.box(back,cx-.035,cx+.035,FL,dt,-.33,-.27,'flr');B.box(back,cx-dr,cx+dr,dt-.08,dt,-.33,-.25,'fb');B.box(back,cx-dr,cx+dr,FL,FL+.12,-.33,-.25,'ft');
  for(const x of[-2.2,2.24]){const c=cx+x,hw=.53,y0=24.03,y1=26.8,g=-.13,IW=hw-.07;glass(B,back,c-hw,c+hw,y0,y1,g,4,(x*50+130)|0,WHT);wh();for(const e of[-1,1])B.box(back,c+e*(hw-.035)-.035,c+e*(hw-.035)+.035,y0,y1,g,g+.07,'flr');B.box(back,c-hw,c+hw,y1-.07,y1,g,g+.07,'fb');B.box(back,c-hw,c+hw,y0,y0+.08,g,g+.07,'ft');for(const e of[-1,1])B.box(back,c+e*IW/3-.0125,c+e*IW/3+.0125,y0+.08,y1-.07,g,g+.035,low?'f':'flr');for(let i=1;i<6;i++){const y=y0+.06+i*.45;B.box(back,c-IW,c+IW,y-(i===3?.025:.0125),y+(i===3?.025:.0125),g,g+(i===3?.05:.035),'ft')}
    pw(1.02);for(const[a,z,u,v]of[[-hw-.09,-hw,y0,y1+.09],[hw,hw+.09,y0,y1+.09],[-hw,hw,y1,y1+.09]])B.box(back,c+a,c+z,u,v,0,.03,'flrtb');st(1.03);B.box(back,c-hw-.12,c+hw+.12,y0-.1,y0,0,.09,'flrtb')}
  [F,back,pl,pr].forEach((f,i)=>f.R=RR[i]);B.ao=1;
  // the two columns on their pedestals
  for(const g of[-1,1]){const c=X0+.085+g*1.15,d=-.25,r=.168,w=.255;at(c);bk(()=>{st(1.02);brk(F,c-w,c+w,low?[[.05,FL],[.05,23.15],[0,23.2],[0,23.84],[.07,23.93],[.07,24]]:[[.06,FL],[.06,23.12],[.03,23.15],[.01,23.2],[0,23.22],[0,23.8],[.02,23.82],[.05,23.88],[.07,23.9],[.07,23.98],[.05,24]],d+w,d-w-.05);B.q(F,[c-w-.06,24,d-w-.06],[c+w+.06,24,d-w-.06],[c+w+.06,24,d+w+.06],[c-w-.06,24,d+w+.06],[0,1,0],'t')});
    const q=F.at(c,d);if(low){B.lathe(q[0],q[1],[[.24,24],[.24,24.08],[.18,24.14],[.17,24.2],[.172,25],[.145,26.88],[.17,26.92],[.15,26.96],[.2,27.15],[.26,27.25]],12,{F,s:c,ur:r});B.box(F,c-.24,c+.24,27.24,27.36,d-.24,d+.24,'flrb')}else column(H,c,d,r)}
  // iron panels between pedestal and pier
  for(const g of[-1,1]){hi(X0+g*2.3);ir();const a=g<0?X0-3.06:X0+1.6,z=g<0?X0-1.43:X0+3.06,y0=FL+.08,y1=23.96,d=-.02,t=.028,bar=(p,q,w=.02)=>rod(H,p,q,w);bar([a,y0,d],[a,y1,d],t);bar([z,y0,d],[z,y1,d],t);bar([a,y0,d],[z,y0,d],t);bar([a,y1,d],[z,y1,d],t);const m=(a+z)/2,h=(y0+y1)/2;bar([a,y1-.1,d],[z,y1-.1,d],.014);
    const n=3,w=(z-a)/n;for(let i=0;i<n;i++){const x=a+i*w;if(i)bar([x,y0,d],[x,y1,d],.018);bar([x,y0,d],[x+w/2,y1-.1,d]);bar([x+w/2,y1-.1,d],[x+w,y0,d]);if(!low){bar([x,y1-.1,d],[x+w/2,y0,d],.016);bar([x+w/2,y0,d],[x+w,y1-.1,d],.016)}}}
  // the shop's name hung between the columns
  {hi(X0);const q=ctx.txt('Glossier.','serif'),h=.42,w=h*(q?q.w/62:3.4)/2,y=26.62,d=-.2;if(q)sign(B,F,X0-w,X0+w,y,y+h,d,q,[246,232,230]);ir();B.box(F,X0-.98,X0+.98,27.16,27.19,d-.02,d+.01,'fb');for(const x of[-.5,.5])B.box(F,X0+x-.004,X0+x+.004,y+h*.7,27.17,d-.015,d-.007,'flr')}
  if(ctx.glow){const p=P(X0,-1.2);ctx.glow.push([p[0],p[1],26.9,.7])}}
// plain shaft on an Attic base; capital of two tiers of leaves, four angle volutes and a hollowed abacus
function column(H,c,d,r){const{B,F,st,sky,bk}=H,q=F.at(c,d),Y=26.9,T=27.35,rt=r*.82,D=Math.SQRT1_2,lt=p=>B.lathe(q[0],q[1],p,24,{s:c,ur:r});
  sky(F,()=>{bk(()=>{st(1.02);B.box(F,c-.245,c+.245,23.99,24.05,d-.245,d+.245,'flrt');lt([[.235,24.05],[.245,24.08],[.235,24.11],[.2,24.12],[.19,24.14],[.205,24.155],[.205,24.175],[.18,24.19],[r,24.22],[r,25],[r*.96,25.9],[rt,26.84],[rt*1.18,26.86],[rt*1.22,26.885],[rt*1.18,26.91],[rt,26.92]]);st(.55);lt([[rt*.98,26.9],[rt*.98,27.1],[rt*1.25,27.24]]);st(.9);lt([[rt*1.25,27.2],[rt*1.42,27.23],[rt*1.4,27.26],[rt*1.1,27.28]])});
    st(.9,[222,214,196]);for(let k=0;k<8;k++){const t=k*PI/4,u=t+PI/8;leaf(H,c+Math.sin(t)*rt*.98,26.91,d+Math.cos(t)*rt*.98,Math.sin(t),Math.cos(t),.118,.19,.085);leaf(H,c+Math.sin(u)*rt*.98,26.93,d+Math.cos(u)*rt*.98,Math.sin(u),Math.cos(u),.125,.3,.115)}
    for(const e of[-1,1])for(const g of[-1,1])volute(H,c+e*.155,27.235,d+g*.155,e*D,g*D,.072,.05);
    st(.98);const R=.285,f=.055;for(let k=0;k<4;k++){const C=[1,0,-1,0][k],S=[0,1,0,-1][k],Q=(u,h,x)=>{const o=R+x-f*(1-u*u),v=u*(R+x);return[c+C*v+S*o,h,d-S*v+C*o]};for(let i=0;i<4;i++){const u=-1+i/2,v=u+.5;for(const[x,h0,y,h1]of[[-.015,27.28,0,27.31],[0,27.31,0,T+.005]])B.q(F,Q(u,h0,x),Q(v,h0,x),Q(v,h1,y),Q(u,h1,y),[S,0,C]);const a=[Q(u,27.28,-.015),Q(v,27.28,-.015),[c,27.28,d]].map(p=>B.fv(F,p[0],p[1],p[2],0,-1,0,p[0],p[2],.6));B.tri(...a)}}},.97)}
// square iron rod between two points of the front's frame, showing four faces
function rod(H,p,q,w=.02,n4=true){const{B,F,low}=H,u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...u)||1,k=u.map(v=>v/l),a=Math.abs(k[2])>.9?[1,0,0]:[0,0,1],c=[k[1]*a[2]-k[2]*a[1],k[2]*a[0]-k[0]*a[2],k[0]*a[1]-k[1]*a[0]],m=Math.hypot(...c),e=c.map(v=>v/m),f=[k[1]*e[2]-k[2]*e[1],k[2]*e[0]-k[0]*e[2],k[0]*e[1]-k[1]*e[0]],h=w/2,pt=(o,x,y)=>[0,1,2].map(i=>o[i]+e[i]*x+f[i]*y);
  for(const[x0,y0,x1,y1,nn]of[[-h,h,h,h,f],[-h,-h,h,-h,f.map(v=>-v)],[h,-h,h,h,e],[-h,-h,-h,h,e.map(v=>-v)]]){if(low&&(nn===e||nn[0]===-e[0]&&nn!==f&&x0===x1))continue;B.q(F,pt(p,x0,y0),pt(p,x1,y1),pt(q,x1,y1),pt(q,x0,y0),nn,'f')}}
// ------------------------------------------------------------ steps, area wall and railings
const NS=8,SD=k=>1.66-.3*k,STP=k=>k<=0?1.36:k===1?1.14:k===2?1.02:.92; // front and half width of each step
function steps(H){const{B,F,at,bk,st,mt,GH,low}=H,p=P(X0,1.7),g=GH(p[0],p[1]),r=(FL-g)/NS;H.g0=g;H.rise=r;at(X0,1);bk(()=>{for(let k=0;k<NS;k++){const w=STP(k),y=g+k*r,d=SD(k),e=k===NS-1?-.5:SD(k+1)-.04;st(1.0);B.box(F,X0-w,X0+w,k?y:20.9,y+r-.045,-.75,d-.025,'flr');st(1.05);B.box(F,X0-w,X0+w,y+r-.045,y+r,e,d,'ftb');for(const s of[-1,1])B.q(F,[X0+s*w,y+r-.045,-.75],[X0+s*w,y+r-.045,d],[X0+s*w,y+r,d],[X0+s*w,y+r,-.75],[s,0,0],'s')}mt(MAT.STUCCO,[238,232,220]);for(const s of[-1,1])B.q(F,[X0+s*.9,20.9,-.75],[X0+s*.9,20.9,-.02],[X0+s*.9,FL,-.02],[X0+s*.9,FL,-.75],[-s,0,0],'s',[.6,.8,.8,.6])})}
function area(H){const{B,ctx,F,at,hi,bk,st,wh,mt,ir,GH,low}=H,CT=22.05,d0=1.33,d1=1.6,sa=.5,sz=18.5,gp=X0-1.38,gq=X0+1.38;
  // floor of the area: dark flags, kept at pavement level
  for(const[a,z]of[[sa,gp],[gq,sz]]){at((a+z)/2);bk(()=>{const g=Math.max(...[[a,.2],[z,.2],[a,1.3],[z,1.3]].map(q=>{const p=P(...q);return GH(p[0],p[1])}))+.03;mt(MAT.YORK,[92,88,82]);B.q(F,[a,g,BD],[z,g,BD],[z,g,d0],[a,g,d0],[0,1,0],'t',[.45,.45,.6,.6]);
    mt(MAT.STUCCO,[232,227,214]);const b=.012;B.box(F,a,z,20.9,CT,d0,d1,'flr');B.q(F,[a,CT,d0],[z,CT,d0],[z,CT,d1],[a,CT,d1],[0,1,0],'t');B.q(F,[a,21.3,d0],[z,21.3,d0],[z,CT,d0],[a,CT,d0],[0,0,-1],'f',[.5,.5,.9,.9]);
    const e=a===sa?[a,a+.24]:[z-.24,z];B.box(F,e[0],e[1],20.9,CT,BD,d0,'lrt')});if(!low){hi((a+z)/2);mt(MAT.PLAIN,[120,114,104]);const n=Math.round((z-a)/1.3);for(let i=1;i<n;i++)B.panel(F,a+(z-a)*i/n-.005,a+(z-a)*i/n+.005,21.3,CT,d1+.002)}}
  // spear-headed bars
  const R0=23.5,TP=23.77,d=1.47,pts=[];const bar=(s,dd,y,tall)=>{hi(s,dd);ir();const t=tall?TP+.17:TP,w=tall?.034:.021,h=t-.2;rod(H,[s,y,dd],[s,h,dd],w);
      const dia=(y0,y1,y2,r)=>{for(let i=0;i<4;i++){const u=[[1,0],[0,1],[-1,0],[0,-1]][i],v=[[0,1],[-1,0],[0,-1],[1,0]][i];if(low&&i>1&&0)continue;const n=[(u[0]+v[0])*.6,.3,(u[1]+v[1])*.6],a=[s+u[0]*r,y1,dd+u[1]*r],b=[s+v[0]*r,y1,dd+v[1]*r];const q=(h0,nn)=>{const i3=[a,b,[s,h0,dd]].map(p=>B.fv(F,p[0],p[1],p[2],nn[0],nn[1],nn[2],p[0],p[1],1));B.tri(i3[0],i3[1],i3[2])};q(y2,n);if(!low)q(y0,[n[0],-.5,n[2]])}};
      dia(h-.02,h+.045,t,tall?.045:.034);if(!low)dia(h-.06,h-.04,h-.01,.026)};
  const run=(a,b,y)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/(low?.33:.165)));hi((a[0]+b[0])/2,(a[1]+b[1])/2);ir();rod(H,[a[0],R0,a[1]],[b[0],R0,b[1]],.03);for(let i=0;i<n;i++){const t=(i+.5)/n;bar(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,typeof y==='function'?y(a[1]+(b[1]-a[1])*t):y)}};
  const ga=gp-.06,gb=gq+.06;const cut=(a,z)=>{const n=Math.round((z-a)/2.4);for(let i=0;i<n;i++)run([a+(z-a)*i/n,d],[a+(z-a)*(i+1)/n,d],CT)};cut(sa+.12,ga);cut(gb,sz-.12);run([sa+.12,d],[sa+.12,BD+.05],CT);run([sz-.12,BD+.05],[sz-.12,d],CT);
  for(const s of[sa+.12,sz-.12,X0-PI_-.02,X0+PI_+.02])bar(s,d,CT,1);
  // beside the steps the railing sweeps in to the pedestals, its bars standing on the treads
  const ty=y=>{let k=0;while(k<NS-1&&y<SD(k+1)-.02)k++;return y>SD(0)-.02?H.g0:H.g0+H.rise*(k+1)};
  for(const g of[-1,1]){const Q=[[1.44,1.47],[1.31,1.36],[1.12,1.12],[1.0,.8],[.95,.45],[.93,.02]].map(q=>[X0+g*q[0],q[1]]);for(let i=0;i<Q.length-1;i++)run(Q[i],Q[i+1],y=>ty(y)-.01);
    // and a lower handrail, ending in a scroll
    hi(X0+g,1);ir();const h=[[.86,.0,23.72],[.88,.35,23.6],[.92,.8,23.28],[1.0,1.15,23],[1.1,1.38,22.86],[1.1,1.46,22.78],[1.08,1.42,22.72]];for(let i=0;i<h.length-1;i++){const a=h[i],b=h[i+1];rod(H,[X0+g*a[0],a[2],a[1]],[X0+g*b[0],b[2],b[1]],.035)}rod(H,[X0+g*1.02,ty(1.2),1.2],[X0+g*1.02,22.98,1.2],.022)}}
// ------------------------------------------------------------ the giant order
// an acanthus leaf at (s,h) on the face d, leaning out along (ns,nd) and curling over
function leaf(H,s,h,d,ns,nd,w,Ht,out){const{B,F}=H,R=[[0,0,.74],[.03,.2,1],[.07,.38,.82],[.14,.58,1.06],[.29,.77,.84],[.54,.93,.92],[.84,1,.68],[1.04,.9,.54],[1.02,.77,.26]],V=[-1,-.5,0,.5,1],X=[.08,-.15,.15,-.15,.08];
  const P=R.map(([o,t,k],i)=>{const a=R[Math.max(0,i-1)],b=R[Math.min(8,i+1)];let u=(b[1]-a[1])*Ht,v=(b[0]-a[0])*out;const l=Math.hypot(u,v)||1;u/=l;v/=l;return V.map((e,j)=>{const x=e*.5*w*k,m=Math.max(0,1-i/6)*X[j]*w,q=o*out+m*u,y=t*Ht-m*v-e*e*(.02+.09*t*t)*Ht;return[s+ns*q+nd*x,h+y,d+nd*q-ns*x]})});
  const ids=P.map((row,i)=>row.map((p,j)=>{const a=P[Math.max(0,i-1)][j],b=P[Math.min(8,i+1)][j],c=row[Math.max(0,j-1)],e=row[Math.min(4,j+1)],u=b.map((v,k)=>v-a[k]),v=e.map((q,k)=>q-c[k]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1,g=i<6&&n[0]*ns+n[2]*nd<0?-1:i<6?1:0;n=n.map(q=>q/l*(g||1));return[p,n]}));
  // past the curl the face looks down and outwards
  for(let i=6;i<9;i++)for(let j=0;j<5;j++){const a=ids[5][j][1],n=ids[i][j][1];if(n[0]*a[0]+n[1]*a[1]+n[2]*a[2]<0&&i===6)ids[i][j][1]=n.map(v=>-v);else if(i>6){const m=ids[i-1][j][1];if(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<-.2)ids[i][j][1]=n.map(v=>-v)}}
  const T=ids.map((row,i)=>row.map(([p,n],j)=>B.fv(F,p[0],p[1],p[2],n[0],n[1],n[2],p[0],p[1],(j===1||j===3?.45:1)*(i<2?.4+.25*i:i>6?.7:1))));
  for(let i=0;i<8;i++)for(let j=0;j<4;j++){B.tri(T[i][j],T[i][j+1],T[i+1][j+1]);B.tri(T[i][j],T[i+1][j+1],T[i+1][j])}}
// a volute standing on the diagonal: a spiral disc with a raised ribbon, both cheeks and the rim
function volute(H,s,h,d,us,ud,r,w){const{B,F,low}=H,n=low?8:18,ns=-ud,nd=us,pt=(t,k,x)=>[s+us*Math.cos(t)*r*k+ns*x,h+Math.sin(t)*r*k,d+ud*Math.cos(t)*r*k+nd*x];
  for(const e of[-1,1]){const x=e*w/2,N=[ns*e,0,nd*e],ring=(k0,x0,k1,x1,nn)=>{for(let i=0;i<n;i++){const t=2*PI*i/n,u=2*PI*(i+1)/n,sl=1-.05*i/n;B.q(F,pt(t,k0*sl,x0),pt(u,k0*sl,x0),pt(u,k1*sl,x1),pt(t,k1*sl,x1),nn,'f')}};if(low){ring(1,x,0,x,N);continue}ring(1,x,.72,x,N);ring(.72,x*.45,.42,x*.45,N);ring(.72,x,.72,x*.45,[N[0]*.5,-.4,N[2]*.5]);ring(.42,x*.45,.42,x,N);ring(.42,x,0,x*1.15,N)}
  for(let i=0;i<n;i++){const t=2*PI*i/n,u=2*PI*(i+1)/n,m=(t+u)/2;B.q(F,pt(t,1,-w/2),pt(u,1,-w/2),pt(u,1,w/2),pt(t,1,w/2),[us*Math.cos(m),Math.sin(m),ud*Math.cos(m)],'f')}}
function order(H){for(const[c,,df]of PIL)giant(H,c,df)}
function giant(H,c,df){const{B,F,low,at,hi,bk,st,mt,brk}=H,w=.41,a=c-w,z=c+w,h0=28.42,Y0=28.95,Y1=30.72,Y2=34.17;at(c);
  bk(()=>{st(1.03);brk(F,a,z,low?[[.11,h0],[.11,h0+.16],[.02,h0+.3]]:[[.11,h0],[.11,h0+.12],[.12,h0+.14],[.13,h0+.18],[.11,h0+.21],[.04,h0+.22],[.03,h0+.25],[.07,h0+.27],[.07,h0+.31],[.02,h0+.33],[0,h0+.36]],df,BD);
    st(1);for(const g of[-1,1])B.q(F,[c+g*w,h0+.3,BD],[c+g*w,h0+.3,df],[c+g*w,35.4,df],[c+g*w,35.4,BD],[g,0,0],'s',[.6,.95,.95,.6]);B.panel(F,a,z,h0+.3,Y0,df);B.panel(F,a,z,Y2,34.3,df);if(low)B.panel(F,a,z,Y0,Y2,df)});
  const n=7,f=.036,g=(2*w-(n+1)*f)/n;if(low){st(.66);for(let i=0;i<n;i++)B.panel(F,a+f+i*(f+g)+.012,a+(i+1)*(f+g)-.012,Y0+.02,Y2-.02,df+.006)}
  else{st(1);for(let i=0;i<=n;i++)B.panel(F,a+i*(f+g),a+i*(f+g)+f,Y0,Y2,df);
    for(let i=0;i<n;i++){const x=a+f+i*(f+g),cab=[[0,0],[.1,-.022],[.35,-.006],[.65,-.006],[.9,-.022],[1,0]],fl=[[0,0],[.2,-.032],[.8,-.032],[1,0]],sec=(p,y0,y1)=>{for(let j=0;j<p.length-1;j++){const[u,d0]=p[j],[v,d1]=p[j+1],l=Math.hypot((v-u)*g,d1-d0),k=Math.min(d0,d1)<-.03||j===Math.floor(p.length/2)-.5?.75:.8;B.q(F,[x+u*g,y0,df+d0],[x+v*g,y0,df+d1],[x+v*g,y1,df+d1],[x+u*g,y1,df+d0],[-(d1-d0)/l,0,(v-u)*g/l],'f',[k,k,k,k])}};
      sec(cab,Y0,Y1);sec(fl,Y1,Y2-.05);B.panel(F,x,x+g,Y1-.002,Y1+.004,df-.005);B.q(F,[x,Y2,df],[x+g,Y2,df],[x+g*.8,Y2-.05,df-.032],[x+g*.2,Y2-.05,df-.032],[0,-.6,.8],'f',[.9,.9,.6,.6]);for(const[p,q]of[[0,.2],[1,.8]])B.tri(...[[x+p*g,Y2,df],[x+p*g,Y2-.05,df],[x+q*g,Y2-.05,df-.032]].map(v=>B.fv(F,v[0],v[1],v[2],0,-.3,.9,v[0],v[1],.7)))}}
  // capital: necking, two tiers of leaves, an egg band, angle volutes and a hollowed abacus
  const y=34.24,T=35.36;bk(()=>{st(.98);brk(F,a,z,low?[[.03,34.16],[.03,34.24],[.02,34.26],[.05,34.7],[.1,35.02]]:[[0,34.15],[.03,34.17],[.035,34.2],[.03,34.24],[0,34.25]],df,BD);if(!low)H.sky(F,()=>{st(.5);brk(F,a,z,[[0,34.25],[.0,34.6],[.03,34.9]],df,BD);st(.86);brk(F,a,z,[[.05,34.9],[.1,34.95],[.12,35.02],[.1,35.07],[.04,35.09],[.04,35.24]],df,BD)})});
  const X=df-BD,R0=F.R;F.R=H.LO;st(.82,[222,212,190]);if(low){for(const e of[-.27,0,.27])B.box(F,c+e-.1,c+e+.1,y+.02,y+.4,df,df+.12,'flrtb');for(const e of[-.15,.15])B.box(F,c+e-.09,c+e+.09,y+.4,y+.66,df,df+.16,'flrtb')}
  else{const L=(...q)=>leaf(H,...q);for(const e of[-.29,0,.29])L(c+e,y+.02,df+.015,0,1,.28,.4,.2);for(const e of[-.147,.147])L(c+e,y+.05,df+.005,0,1,.29,.7,.26);for(const e of[-1,1]){L(c+e*w,y+.02,df-X*.5,e,0,Math.min(.27,X*1.1),.4,.17);const k=Math.SQRT1_2;L(c+e*(w-.02),y+.05,df-.02,e*k,k,.25,.7,.26)}
    for(let i=0;i<7;i++)lump(B,F,c-.3+i*.1,35.0,.045,.06,.055,df+.09)}
  st(.9,[222,212,190]);for(const e of[-1,1]){const k=Math.SQRT1_2;volute(H,c+e*(w+.05),35.07,df+.07,e*k,k,.165,.11)}
  st(.94,[222,212,190]);bk(()=>{const R=.645,hd=.235,f0=35.2,f1=T,m=low?2:6,hol=u=>-.1*(1-u*u),V=(u,x,y)=>[c+u*(R+x),y,df+hd+x+hol(u)];for(let i=0;i<m;i++){const u=-1+2*i/m,v=-1+2*(i+1)/m,s=(u+v)/2;for(const[x0,y0,x1,y1]of[[-.03,f0,-.02,f0+.07],[-.02,f0+.07,.015,f0+.1],[.015,f0+.1,.015,f1]])B.q(F,V(u,x0,y0),V(v,x0,y0),V(v,x1,y1),V(u,x1,y1),[-s*.25,x1>x0+.01?-.6:0,1]);B.q(F,V(u,-.03,f0),V(v,-.03,f0),[c+v*R,f0,BD],[c+u*R,f0,BD],[0,-1,0],'t',[.6,.6,.4,.4]);B.q(F,V(u,.015,f1),V(v,.015,f1),[c+v*R,f1,BD],[c+u*R,f1,BD],[0,1,0],'t')}for(const e of[-1,1])B.q(F,[c+e*R,f0,BD],[c+e*R,f0,df+hd],[c+e*R,f1,df+hd],[c+e*R,f1,BD],[e,0,0],'s',[.6,.9,.9,.6])});
  if(!low){st(.9);lump(B,F,c,35.3,.075,.085,.07,df+.14)}F.R=R0}
// ------------------------------------------------------------ the great cornice: a full entablature breaks forward over each pilaster; between them only the cornice runs
const COR=[[0,36.5],[.05,36.52],[.06,36.58],[.13,36.68],[.2,36.78],[.22,36.84],[.24,36.86],[.64,36.89],[.64,37.0],[.67,37.02],[.74,37.12],[.77,37.2],[.77,37.24]],COL=[[0,36.5],[.22,36.84],[.64,36.89],[.64,37.02],[.77,37.24]];
function cornices(H){const{B,F,low,at,bk,st,mt,brk}=H,cor=low?COL:COR,lid=[[.77,37.24],[.72,37.28]];
  for(const[c,,df]of PIL){at(c);bk(()=>{st(1);H.sky(F,()=>brk(F,c-.41,c+.41,[...(low?[[0,35.34],[0,35.6],[.04,35.62],[.04,35.84],[.13,35.97],[0,36.02]]:[[0,35.34],[0,35.58],[.04,35.59],[.04,35.83],[.06,35.84],[.08,35.88],[.13,35.94],[.14,36],[.02,36.02],[0,36.03]]),...cor],df,BD),.9,H.HI);mt(MAT.LEAD,LEA,1.05);brk(F,c-.41,c+.41,lid,df,BD);B.q(F,[c-1.13,37.28,df+.72],[c+1.13,37.28,df+.72],[c+1.13,37.43,BD-.1],[c-1.13,37.43,BD-.1],[0,1,.1],'t')})}
  const S=[0,...PIL.slice(1,-1).map(p=>p[0]),TL],e=BD+.03;for(let k=0;k<3;k++){const a=S[k],z=S[k+1];at((a+z)/2);bk(()=>{st(1);H.run(F,a,z,[[BD,36.38],[e,36.39],...cor].map(([x,h],i)=>[i<2?x:e+x,h]));mt(MAT.LEAD,LEA,1.05);B.mould(F,a,z,[[e+.77,37.24],[e+.72,37.28],[BD-.1,37.42]],{m0:0,m1:0})})}}
// ------------------------------------------------------------ attic, parapets and the two urns
const AP=[X0-PO+.03,X0-PI_-.03,X0+PI_+.0,X0+PO-.03],AX=.1;
function attic(H){const{B,F,low,at,bk,st,wh,mt,brk}=H,d=BD,AE=[[.02,38.87],[.02,39.17],[.06,39.19],[.1,39.25],[.21,39.28],[.22,39.38],[.28,39.46],[.29,39.52]],ae=low?[[.02,38.87],[.02,39.18],[.22,39.28],[.29,39.52]]:AE;
  for(const c of AP){at(c);bk(()=>{wh(1);H.on(H.HI,()=>brk(F,c-.375,c+.375,[[.07,37.32],[.07,37.62],[.04,37.66],[0,37.72],[0,38.87]],d+AX,d));H.sky(F,()=>brk(F,c-.375,c+.375,[...ae,[-.1,39.56]],d+AX,d-.1),.9,H.HI)})}
  const S=[0,X0,TL];for(let k=0;k<2;k++){at((S[k]+S[k+1])/2);bk(()=>{wh(.97);H.run(F,S[k],S[k+1],[[d,38.86],...ae.map(([x,h])=>[d+x,h]),[d-.45,39.56]])})}
  // side parapets with their end blocks
  const box=(a,z,h0,h1,x0,x1,w='flrt')=>{H.on(H.HI,()=>B.box(F,a,z,h0,h1,x0,x1,w));H.no(F,()=>B.q(F,[a,h0,x0],[z,h0,x0],[z,h1,x0],[a,h1,x0],[0,0,-1],'f'))};
  const pa=AP[1]-.37,pz=AP[2]+.37;for(const[a,z]of[[.05,pa],[pz,TL-.05]]){at((a+z)/2);bk(()=>{wh(1.02);box(a,z,39.5,39.86,d-.32,d+.06)})}for(const c of[AP[0],AP[3]]){at(c);bk(()=>{wh(1.02);box(c-.42,c+.42,39.5,40.02,d-.36,d+.1)})}
  // the raised middle
  at(X0);bk(()=>{wh(.93);box(pa+.1,pz-.1,39.5,40.3,d-.5,d+.02,'f');for(const c of[AP[1],AP[2]]){wh(1.03);box(c-.37,c+.37,39.5,40.3,d-.5,d+.09)}wh(.97);const q=low?[[0,40.2],[.18,40.34],[.2,40.48]]:[[0,40.2],[.03,40.22],[.05,40.28],[.13,40.3],[.13,40.38],[.18,40.43],[.19,40.48]];H.sky(F,()=>brk(F,pa+.02,pz-.02,q,d+.04,d-.55),.9,H.HI);
    mt(MAT.STUCCO,[138,130,118]);H.no(F,()=>B.q(F,[pa-.15,40.48,d+.22],[pz+.15,40.48,d+.22],[pz,40.76,d-.5],[pa,40.76,d-.5],[0,.95,.3],'t'));H.no(F,()=>B.q(F,[pa,39.6,d-.5],[pz,39.6,d-.5],[pz,40.76,d-.5],[pa,40.76,d-.5],[0,0,-1]));for(const[x,g]of[[pa,-1],[pz,1]]){const v=[[x,40.45,d+.2],[x,40.45,d-.5],[x,40.76,d-.5]].map(p=>B.fv(F,p[0],p[1],p[2],g,0,0,p[2],p[1],.9));B.tri(...v)}});
  for(const c of[AP[1],AP[2]])urn(H,c,d-.14)}
function urn(H,c,d){const{B,F,low,at,wh,mt,bk}=H,q=F.at(c,d);at(c);bk(()=>H.no(F,()=>{mt(MAT.LEAD,LEA,.95);B.box(F,c-.36,c+.36,40.48,40.68,d-.36,d+.36,'flrt');B.q(F,[c-.36,40.48,d-.36],[c+.36,40.48,d-.36],[c+.36,40.68,d-.36],[c-.36,40.68,d-.36],[0,0,-1]);
    wh(1.04);const pr=low?[[.38,40.68],[.24,40.95],[.37,41.28],[.37,41.64],[.11,42.06],[.18,42.16],[.18,42.3],[.18,42.44],[0,42.8]]:[[.39,40.68],[.39,40.76],[.33,40.83],[.25,40.93],[.24,40.99],[.3,41.1],[.37,41.26],[.37,41.3],[.35,41.32],[.35,41.6],[.38,41.62],[.38,41.67],[.3,41.72],[.2,41.85],[.13,42.02],[.12,42.08],[.17,42.11],[.19,42.16],[.17,42.2],[.19,42.26],[.17,42.31],[.14,42.33],[.185,42.42],[.185,42.48],[.13,42.64],[.05,42.76],[0,42.8]],b=Math.atan2(F.ny,F.nx)+PI/8;
    for(let i=0;i<8;i++){const t=b+i*PI/4,u=t+PI/4,m=(t+u)/2,X=[Math.cos(t),Math.sin(t)],Y=[Math.cos(u),Math.sin(u)],M=[Math.cos(m),Math.sin(m)];for(let j=0;j<pr.length-1;j++){const[r0,h0]=pr[j],[r1,h1]=pr[j+1],l=Math.hypot(h1-h0,r1-r0),a=(h1-h0)/l,z=(r0-r1)/l,V=(D,r,h)=>B.v(q[0]+D[0]*r,q[1]+D[1]*r,h,M[0]*a,M[1]*a,z,r,h,1/2048,1/2048,z<-.3?.6:1),p=[V(X,r0,h0),V(Y,r0,h0),V(Y,r1,h1),V(X,r1,h1)];B.tri(p[0],p[1],p[2]);if(r1>.001)B.tri(p[0],p[2],p[3])}}}))}
// ------------------------------------------------------------ roof
const RP=[[-.55,39.62],[-1.0,39.7],[-1.05,39.95],[-2.05,40.86],[-2.15,40.98],[-4.15,41.62],[-4.2,41.72],[-5.2,42.3],[-6.9,42.72],[-10,42.72],[-12,41.35],[-15,40.5],[-17,40.4]];
function strip(H,s0,s1,i,m,c,k=1){const{B,F,mt}=H,[d0,h0]=RP[i],[d1,h1]=RP[i+1],l=Math.hypot(d1-d0,h1-h0);mt(m,c,k);B.q(F,[s0?s0(d0):SL(d0),h0,d0],[s1?s1(d0):SR(d0),h0,d0],[s1?s1(d1):SR(d1),h1,d1],[s0?s0(d1):SL(d1),h1,d1],[0,(d0-d1)/l,(h1-h0)/l],'t')}
function roof(H){const{B,F,low,at,bk,mt,gl,gr,brk}=H;const M=[[MAT.LEAD,LEA,.9],[MAT.LEAD,LEA,.9],[MAT.SLATE,SLT],[MAT.LEAD,LEA,1.15],[MAT.LEAD,[104,106,106],.85],[MAT.LEAD,LEA,.75],[MAT.LEAD,LEA,1],[MAT.LEAD,LEA,1],[MAT.LEAD,LEA,1.05],[MAT.SLATE,SLT],[MAT.SLATE,SLT],[MAT.LEAD,LEA,1]];
  at(X0,-7);bk(()=>H.no(F,()=>{M.forEach((m,i)=>strip(H,null,null,i,...m))}));
  // rooflights along the front slope, a raised run of them east of the middle
  H.no(F,()=>{const[d0,h0]=RP[6],[d1,h1]=RP[7],l=Math.hypot(d0-d1,h1-h0),n=[0,(d0-d1)/l,(h1-h0)/l],pt=(s,t,o)=>[s,h0+(h1-h0)*t+n[1]*o,d0+(d1-d0)*t+n[2]*o],pane=(a,z,o)=>{mt(MAT.PLAIN,GLA,.92+.16*H.hs(a,z));B.q(F,pt(a,.12,o),pt(z,.12,o),pt(z,.9,o),pt(a,.9,o),n,'t')};
    const ps=x=>15.79+(10+(x-900)/115-15.79)*1.06;at(X0,-5,F,'hi');for(const[a,z]of[[215,262],[264,300],[303,355],[475,525],[531,589],[593,650],[655,707],[711,770],[835,888],[891,942],[1318,1360],[1365,1418]])pane(ps(a),ps(z),.03);
    at(11.5,-5);const a=ps(943),z=ps(1244),o=.24;bk(()=>{mt(MAT.LEAD,[84,102,110]);B.q(F,pt(a,0,-.1),pt(z,0,-.1),pt(z,0,o),pt(a,0,o),[0,.3,.95],'f');B.q(F,pt(a,0,o),pt(z,0,o),pt(z,1,o),pt(a,1,o),n,'t');for(const[s,g]of[[a,-1],[z,1]])B.q(F,pt(s,0,-.1),pt(s,0,o),pt(s,1,o),pt(s,1,-.1),[g,0,0],'s')});at(11.5,-5,F,'hi');for(const[a,z]of[[955,1009],[1013,1065],[1069,1121],[1134,1185],[1189,1239]])pane(ps(a),ps(z),.27)});
  // party walls up to the roof, with a low coping
  for(const[f,sd]of[[gl,SL],[gr,SR]]){at(f===gl?1:18,-8);bk(()=>{const S=d=>f===gl?gl.L-Math.hypot(sd(d)-sd(-.4),d+.4):Math.hypot(sd(d)-sd(-.4),d+.4);const R=[[-.4,39.6],...RP.slice(1)];for(let i=0;i<R.length-1;i++){const[d0,h0]=R[i],[d1,h1]=R[i+1],a=S(d0),z=S(d1);mt(MAT.BRICK,YEL,.95);const e=[[a,20.9,0],[z,20.9,0],[z,h1+.16,0],[a,h0+.16,0]];B.q(f,...e,[0,0,1]);B.q(f,[a,h0-.1,-.22],[z,h1-.1,-.22],[z,h1+.16,-.22],[a,h0+.16,-.22],[0,0,-1]);mt(MAT.LEAD,LEA);B.q(f,[a,h0+.16,0],[z,h1+.16,0],[z,h1+.16,-.22],[a,h0+.16,-.22],[0,1,0],'t')}})}
  // chimneys
  const stack=(a,z,d0,d1,h0,h1,y,pots,str)=>{const s=(a+z)/2,D=(d0+d1)/2;at(s,D);bk(()=>H.no(F,()=>{const face=(h0,h1,x,c,k)=>{mt(MAT.BRICK,c,k);B.box(F,a-x,z+x,h0,h1,d1-x,d0+x,'flrt');B.q(F,[a-x,h0,d1-x],[z+x,h0,d1-x],[z+x,h1,d1-x],[a-x,h1,d1-x],[0,0,-1]);B.q(F,[a-x,h0,d1-x],[z+x,h0,d1-x],[z+x,h0,d0+x],[a-x,h0,d0+x],[0,-1,0],'t',[.5,.5,.5,.5])};face(h0,h1-.4,0,y,1);if(str)face(str,str+.1,.05,SOOT,.9);face(h1-.42,h1-.22,.05,SOOT,1);face(h1-.22,h1,.09,SOOT,.85);
      const n=pots.length;pots.forEach(([x,ph],i)=>{const q=F.at(a+(z-a)*x,D);mt(MAT.PLAIN,POT,.8+.3*(i%3)/2);B.lathe(q[0],q[1],[[.15,h1-.02],[.13,h1+ph-.12],[.16,h1+ph-.1],[.16,h1+ph],[.1,h1+ph],[.09,h1+ph-.2],[0,h1+ph-.2]],8)})}))};
  stack(15.16,18.38,-6.1,-7.7,41.5,44.78,[98,82,62],[...Array(8)].map((_,i)=>[.28+i*.095,.16]),42.62);
  stack(2.95,4.37,-2.3,-3.2,40.5,41.92,[104,88,68],[[.14,.5],[.48,.22],[.76,.2]],0)}
// ------------------------------------------------------------ behind: plain stock-brick walls, a low range filling the yard (arranged by the laser survey, windows guessed)
function rear(H){const{B,F,K,low,mt,at,bk,k1,k2,k3,k4,wh,st}=H,LR=33.6,DB_=-26.35;
  const sash=(f,s,y0,y1,hw=.5)=>{const g=-.14;glass(B,f,s-hw,s+hw,y0,y1,g,4,((s*31+y0*7)|0)&255,WHT);wh(.95);for(const e of[-1,1])B.box(f,s+e*(hw-.035)-.035,s+e*(hw-.035)+.035,y0,y1,g,g+.05,'flr');for(const y of[y0+.04,(y0+y1)/2,y1-.04])B.box(f,s-hw,s+hw,y-.03,y+.03,g,g+.05,'ftb');if(!low)B.box(f,s-.012,s+.012,y0,y1,g,g+.03,'f');st(.95);B.box(f,s-hw-.08,s+hw+.08,y0-.1,y0,g,.05,'flrtb')};
  const wall=(f,d,s,h0,h1,ops)=>{at(s,d);bk(()=>{mt(MAT.BRICK,YEL);K.wall(f,0,f.L,h0,h1,0,ops);for(const o of ops)K.rev(f,o,0,.16);mt(MAT.LEAD,LEA);B.box(f,0,f.L,h1-.01,h1+.06,-.3,.05,'ftb');mt(MAT.BRICK,YEL);B.q(f,[0,h1-.4,-.3],[f.L,h1-.4,-.3],[f.L,h1+.06,-.3],[0,h1+.06,-.3],[0,0,-1])});for(const o of ops)sash(f,(o.a+o.z)/2,o.y0,o.y1)};
  const ops=(L,n,rows)=>[...Array(n)].flatMap((_,i)=>rows.map(([a,b])=>({a:L*(i+.5)/n-.5,z:L*(i+.5)/n+.5,y0:a,y1:b})));
  wall(k1,-17,6,LR-.3,40.55,ops(k1.L,4,[[34.4,36.2],[37.5,39.2]]));wall(k2,-21,16,LR-.3,40.4,ops(k2.L,2,[[34.4,36.2],[37.5,39.2]]));wall(k3,-19,13,LR-.3,40.4,[]);wall(k4,-26,9,20.9,LR+.5,ops(k4.L,6,[[23,25],[26.6,28.6],[30,31.9]]));
  at(16,-19);bk(()=>H.no(F,()=>{mt(MAT.LEAD,LEA,.95);B.q(F,[13,40.2,-16.9],[SR(-17),40.2,-16.9],[SR(-21),40.2,-21],[13,40.2,-21],[0,1,0],'t');B.q(F,[13,40.1,-16.99],[SR(-17),40.1,-16.99],[SR(-17),40.42,-16.99],[13,40.42,-16.99],[0,0,-1]);mt(MAT.ASPHALT,[96,96,98]);B.q(F,[SL(-17),LR,-17],[13,LR,-17],[13,LR,DB_],[SL(DB_),LR,DB_],[0,1,0],'t');B.q(F,[13,LR,-21],[SR(-21),LR,-21],[SR(DB_),LR,DB_],[13,LR,DB_],[0,1,0],'t')}));
  // the party walls carried back: high beside the wing, low round the yard
  for(const[f,sd,a,z,h]of[[H.gr,SR,-17,-21,40.4],[H.gr,SR,-21,DB_,LR+.5],[H.gl,SL,-17,DB_,LR+.5]]){at(f===H.gr?18:1,(a+z)/2);bk(()=>{const S=d=>f===H.gl?H.gl.L-Math.hypot(sd(d)-sd(-.4),d+.4):Math.hypot(sd(d)-sd(-.4),d+.4),p=Math.min(S(a),S(z)),q=Math.min(f.L,Math.max(S(a),S(z)));mt(MAT.BRICK,YEL,.95);B.panel(f,p,q,20.9,h,0);B.q(f,[p,h-.9,-.25],[q,h-.9,-.25],[q,h,-.25],[p,h,-.25],[0,0,-1]);mt(MAT.LEAD,LEA);B.q(f,[p,h,0],[q,h,0],[q,h,-.25],[p,h,-.25],[0,1,0],'t')})}
  // a few plain rooflights on the low range
  H.no(F,()=>{for(const[s,d]of[[4,-21],[8,-21]]){at(s,d);bk(()=>{mt(MAT.LEAD,LEA,1.1);B.box(F,s-.9,s+.9,LR,LR+.35,d-.7,d+.7,'flr');B.q(F,[s-.9,LR,d-.7],[s+.9,LR,d-.7],[s+.9,LR+.35,d-.7],[s-.9,LR+.35,d-.7],[0,0,-1])});mt(MAT.PLAIN,GLA);B.q(F,[s-.9,LR+.35,d-.7],[s+.9,LR+.35,d-.7],[s+.9,LR+.35,d+.7],[s-.9,LR+.35,d+.7],[0,1,0],'t')}});
  // rain pipes at the ends of the front
  for(const s of[.33,18.96]){at(s,0,F,'hi');mt(MAT.PLAIN,[30,28,28]);const q=F.at(s,BD+.08);B.lathe(q[0],q[1],[[.055,21.6],[.055,36.5]],8,{F,s});for(const y of[24.4,27.2,30.2,33])B.box(F,s-.08,s+.08,y,y+.1,BD,BD+.15,'flrtb');B.box(F,s-.13,s+.13,36.1,36.5,BD,BD+.24,'flrb')}}
