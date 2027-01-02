// The Wolseley, 160 Piccadilly (William Curtis Green, 1921-22, built as a motor showroom), survey building 25226.
// Set out from six street photographs whose cameras were solved together with the surveyed corners (tools/measure/solve_wolseley.py).
// FP is the Piccadilly front: s runs from the Ritz side (0) to the Arlington Street corner (24.15). FA is the Arlington Street front, from the corner (0) to 23.46.
// Heights are metres above the sea. d is measured out from the surveyed wall line.
import{MAT}from'./builder.js?v=9e65f2b7';
import{claim,inset}from'./lm_picc_kit.js?v=9e65f2b7';
import{ug}from'./lm_ug_kit.js?v=9e65f2b7';
import{corinthian}from'./orders.js?v=9e65f2b7';
import{sign}from'./facade.js?v=9e65f2b7';
export const NUM=[25226];
const PB=[-1265.23,-251.05],PA=[-1285.69,-263.89],PD=[-1272.87,-283.54],P1=[-1256.69,-273.16],P2=[-1253.83,-271.15],P3=[-1260.25,-260.82];
const STONE=[201,195,183],STONED=[172,165,150],BRONZE=Object.assign([30,31,32],{mt:.8}),SPAN=[58,61,64],IRON=[24,26,27],GOLD=Object.assign([150,122,66],{mt:.95}),LEAD=[112,115,118],SLATE=[104,98,94];
// levels
const SP=23.55,IB=23.28,BM=26.72,LG=28.03,AR=39.6,CT=41.95,AT=44.85,MT=48.87;
// plan: wall plane above the ledge, arches, columns, windows
const U=-.12,GE=-.5,E0=.6,AP=[6.31,12.5,18.66],AA=[4.97,11.07,17.25],RP=2.24,RA=2.2,CO=12.47,COL=[-8.72,-3.99,-2.22,2.22,3.99,8.72].map(v=>CO+v),WP=[6.11,12.42,18.77],HW=1.49;
const PIL=[[0,2.36],[7.1,8.75],[13.35,14.95],[19.5,21.05],[22.2,23.46]],NAR=[[2.36,3.24],[6.22,7.1],[8.75,9.54],[12.5,13.35],[14.95,15.82],[18.76,19.5]],WA=[4.73,11.02,17.29],HA=1.47;
const ROWS=[[28.05,31.8],[33.15,35.72],[37.12,39.56]];
export function plan(ctx){claim(ctx,NUM,'wolseley',[[PB,PA,PD,P1,P2,P3]])}
export function build(ctx){
  const K=ug(ctx),{B,low,set,bake,fr,at,fine,mld,run,slab,op,wall,jamb,back,pane,arc,ring,disc,box,teeth,iron,poly,slope,post}=K,PI=Math.PI,cos=Math.cos,sin=Math.sin,q=(...a)=>B.q(...a);
  B.R=null;B.ao=1;B.flag=0;B.emis=0;B.sel(...PA,'hero');
  const st=(k=1)=>set(MAT.ASHLAR,STONE.map(v=>v*k)),ru=(k=1)=>set(low?MAT.RUSTIC:MAT.ASHLAR,STONE.map(v=>Math.min(255,v*k*1.02))),me=c=>set(MAT.PLAIN,c);
  const FP=fr(PB,PA,18,48,{res:.7}),FA=fr(PA,PD,18,48,{res:.7}),LP=FP.L,LA=FA.L,xy=(F,s,d)=>F.at(s,d).slice(0,2);
  const say=(F,t,c,y,H,d,col,f='hum')=>{const e=ctx.txt(t,f);if(!e)return;const w=e.w/64*H;sign(B,F,c-w/2,c+w/2,y-H/2,y+H/2,d,e,col);B.flag=0};
  const lf=(F,s,h,rs,rh,d,x=0)=>{const A=B.fv(F,s,h,x+d,0,0,1,0,0,1),V=[];for(let i=0;i<6;i++){const a=i*PI/3,u=cos(a),v=sin(a);V.push(B.fv(F,s+u*rs,h+v*rh,x,u*.8,v*.8,.55,u,v,.6))}for(let i=0;i<6;i++)B.tri(A,V[i],V[(i+1)%6])};
  // a flat iron strip from one point of the wall plane to another
  const strip=(F,a,b,t,d)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/l*t/2,y=(b[0]-a[0])/l*t/2;q(F,[a[0]-x,a[1]-y,d],[b[0]-x,b[1]-y,d],[b[0]+x,b[1]+y,d],[a[0]+x,a[1]+y,d],[0,0,1])};
  // a pointed leaf, and a five-petalled flower, both beaten from sheet iron
  const leaf=(F,s,h,l,w,a,d)=>{const c=cos(a),n=sin(a),P=(u,v,x)=>[s+u*c-v*n,h+u*n+v*c,d+x],V=(p,x,y)=>B.fv(F,...p,x*c-y*n,x*n+y*c,.7,0,0,.85),A=V(P(-l,0,0),0,0),T=V(P(l,0,0),0,0),M=V(P(0,0,.03),0,0);for(const e of[1,-1]){const S=V(P(-l*.15,e*w,0),0,e*.7);if(e>0){B.tri(A,M,S);B.tri(M,T,S)}else{B.tri(A,S,M);B.tri(M,S,T)}}};
  const flower=(F,s,h,r,d)=>{const O=B.fv(F,s,h,d,0,0,1,0,0,.6),V=[];for(let i=0;i<=10;i++){const a=i*PI/5,k=i%2?r*.5:r;V.push(B.fv(F,s+cos(a)*k,h+sin(a)*k,d+.03,cos(a)*.5,sin(a)*.5,.7,0,0,1))}for(let i=0;i<10;i++)B.tri(O,V[i],V[i+1])};
  const curl=(F,c,h,r,a0,a1,d,t=.022,n=7)=>arc(F,c,h,[[r-t,d],[r,d+.02],[r+t,d]],n,a0,a1);
  // a scrolled bracket: outline [d,h] carried across the width, narrowing downwards
  function bracket(F,c,w1,w0,pr){const y0=Math.min(...pr.map(p=>p[1])),y1=Math.max(...pr.map(p=>p[1])),w=h=>(w0+(w1-w0)*(h-y0)/(y1-y0))/2,n=pr.length;at(F,c);
    for(let i=0;i<n-1;i++){const[a,b]=[pr[i],pr[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,N=[0,(a[0]-b[0])/l,(b[1]-a[1])/l];q(F,[c-w(a[1]),a[1],a[0]],[c+w(a[1]),a[1],a[0]],[c+w(b[1]),b[1],b[0]],[c-w(b[1]),b[1],b[0]],N,Math.abs(N[1])>.7?'t':'f')}
    const T=ctx.triF(pr,[]);for(const e of[-1,1]){const V=pr.map(p=>B.fv(F,c+e*w(p[1]),p[1],p[0],e,0,0,p[0],p[1],.7));for(const[i,j,k]of T)B.tri(V[i],V[j],V[k])}}
  // ------------------------------------------------------------------------------------------------ ground storey
  // joints of the channelled stone: free lists the clear runs of the wall at a height
  function joints(F,a,z,y0,y1,free){if(low)return;const H=.47,N=Math.round((y1-y0)/H),h=(y1-y0)/N,t=.014;for(let i=0;i<N;i++){const y=y0+i*h;for(const[u,v]of free(y))if(i&&v-u>.05)for(let m=Math.ceil((v-u)/5),k=0;k<m;k++){const p=u+(v-u)*k/m,w=u+(v-u)*(k+1)/m;at(F,(p+w)/2);st(.5);q(F,[p,y-t,.004],[w,y-t,.004],[w,y+t*.2,.004],[p,y+t*.2,.004],[0,0,1]);st(1.1);q(F,[p,y-t*1.9,.004],[w,y-t*1.9,.004],[w,y-t,.004],[p,y-t,.004],[0,0,1])}
      for(const[u,v]of free(y+h*.5)){if(v-u<.7)continue;const bl=1.06,o=(i%2)*bl/2,k0=Math.ceil((u+.22-o)/bl);for(let k=k0;k*bl+o<v-.22;k++){const x=k*bl+o;at(F,x);st(.58);q(F,[x-.007,y,.004],[x+.007,y,.004],[x+.007,y+h-t,.004],[x-.007,y+h-t,.004],[0,0,1])}}}at(F,(a+z)/2)}
  const KEY=[[0,25.92],[.12,25.92],[.2,25.94],[.26,26],[.275,26.07],[.25,26.14],[.19,26.18],[.175,26.26],[.19,26.36],[.24,26.46],[.32,26.53],[.41,26.58],[.47,26.66],[.475,26.74],[.44,26.8],[.5,26.81],[.5,26.88],[0,26.9]];
  function arch(F,c,r,D){at(F,c);st(1.02);const p=op(c,2*r,18,SP+r,r,{n:low?10:22});bake(true,()=>{st(.97);jamb(F,p,D-.06,0,{sill:0})});
    st(1.03);const A=[[r,-.03],[r,.03],[r+.19,.035],[r+.2,.075],[r+.38,.08],[r+.39,.12],[r+.5,.125],[r+.53,.16],[r+.59,.19],[r+.71,.19],[r+.74,0]];bake(true,()=>arc(F,c,SP,low?[A[0],A[1],A[4],[r+.71,.17],A[10]]:A,26));
    bracket(F,c,1.06,.78,low?[KEY[0],[.26,26],[.18,26.26],[.47,26.66],[.5,26.88],KEY[17]]:KEY);
    if(low)return;
    st(.62);for(const[R,d]of[[r+.195,.04],[r+.385,.085],[r+.515,.13]])arc(F,c,SP,[[R-.022,d],[R,d+.002]],26);
    // beads round the edge of the arch
    st(.72);const N=Math.round(PI*(r+.65)/.1);for(let i=0;i<N;i++){const t=PI*(i+.5)/N;if(Math.abs(t-PI/2)<.17)continue;const e=.026/(r+.66),R0=r+.605,R1=r+.7,Q=(v,R,d)=>[c+cos(v)*R,SP+sin(v)*R,d];q(F,Q(t+e,R0,.194),Q(t-e,R0,.194),Q(t-e,R1,.194),Q(t+e,R1,.194),[0,0,1])}
    // ribs of the keystone
    st(.7);for(const k of[-.3,-.15,0,.15,.3])for(let i=6;i<12;i++){const[a,b]=[KEY[i],KEY[i+1]],f=.95+.05*(i-6)/6;q(F,[c+k*f-.022,a[1],a[0]+.004],[c+k*f+.022,a[1],a[0]+.004],[c+k*f+.022,b[1],b[0]+.004],[c+k*f-.022,b[1],b[0]+.004],[0,-.4,.9])}
    // scrolls on its cheeks
    for(const e of[-1,1]){const V=(v,R,y,d)=>[c+e*(.535-.14*(26.9-y-sin(v)*R)),y+sin(v)*R,d+cos(v)*R];st(.66);for(const[y,d,R]of[[26.68,.33,.11],[26.05,.17,.07]])for(let i=0;i<9;i++){const a=i*.65,b=a+.65,k=1-i*.07,m=1-(i+1)*.07;q(F,V(a,R*k,y,d),V(b,R*m,y,d),V(b,R*m-.03,y,d),V(a,R*k-.03,y,d),[e,0,0],'s')}}
    // sunk panels and roses under the arch
    const M=9,w=D+.16,z=-.12,S=(t,R,d)=>[c+cos(t)*R,SP+sin(t)*R,d];for(let i=0;i<M;i++){if(i===4)continue;const t=PI*(i+.5)/M,h=PI/M*.4,N=[-cos(t),-sin(t),0],R=r-.012;
      st(.66);q(F,S(t-h,R,w),S(t+h,R,w),S(t+h,R,z),S(t-h,R,z),N,'s',[.8,.8,.8,.8]);st(.92);const a=h*.8,w1=w+.07,z1=z-.07;q(F,S(t-a,R-.006,w1),S(t+a,R-.006,w1),S(t+a,R-.006,z1),S(t-a,R-.006,z1),N,'s',[.7,.7,.7,.7]);
      st(1.02);const m=(w+z)/2,V=[],O=B.fv(F,...S(t,R-.09,m),...N,0,0,1);for(let j=0;j<=18;j++){const g=j*PI/9,k=.125+.065*Math.abs(cos(g*3));V.push(B.fv(F,...S(t+cos(g)*k/r,R-.02,m+sin(g)*k),N[0]+(-sin(t))*cos(g)*.5,N[1]+cos(t)*cos(g)*.5,sin(g)*.5,0,0,.7))}for(let j=0;j<18;j++)B.tri(O,V[j],V[j+1])}
    at(F,c)}
  const impost=(F,a,z,D,ret)=>{const pr=[[0,IB],[.03,IB+.02],[.03,IB+.07],[.06,IB+.09],[.09,IB+.17],[.13,IB+.19],[.13,IB+.26],[0,IB+.28]],L=[];if(ret&1)L.push(xy(F,a,D));L.push(xy(F,a,0),xy(F,z,0));if(ret&2)L.push(xy(F,z,D));at(F,(a+z)/2);st(1.03);run(L,pr,{})};
  function ground(F,L,CS,r,D,ops,a0){const O=[...CS.map(c=>op(c,2*r,17,SP+r,r,{n:low?10:22})),...ops],X=[a0,...CS.flatMap(c=>[c-r,c+r]),L];
    bake(true,()=>{at(F,L/2);for(let i=0;i<CS.length-1;i++){const a=CS[i]+r,z=CS[i+1]-r;at(F,(a+z)/2);st(.99);B.panel(F,a,z,17.5,IB,0);ru();wall(F,a,z,IB,BM,O,0)}
      for(const[a,z]of[[a0,X[1]],[X[6],L]]){at(F,(a+z)/2);ru();wall(F,a,z,17.5,BM,O,0)}for(const c of CS){at(F,c);ru();wall(F,c-r,c+r,SP,BM,O,0)}});
    {const sq=(y,o)=>y>o.y0-.03&&y<o.y1+.03,cut=(L,u,v)=>L.flatMap(([a,z])=>v<=a||u>=z?[[a,z]]:[[a,Math.max(a,u)],[Math.min(z,v),z]].filter(p=>p[1]-p[0]>.05)),free=y=>{let L0=[[a0,L]];for(const c of CS){const R=r+.74,w=y>SP?Math.sqrt(Math.max(0,R*R-(y-SP)**2)):r;if(w>0)L0=cut(L0,c-w,c+w)}for(const o of ops)if(sq(y,o))L0=cut(L0,o.a-(o.y0<18?.36:0),o.z+(o.y0<18?.36:0));if(y<SP+.02)for(let i=0;i<2;i++)L0=cut(L0,CS[i]+r,CS[i+1]-r);if(y<SP+.03&&y>IB-.03){L0=cut(L0,CS[0]-r-.9,CS[0]-r);L0=cut(L0,CS[2]+r,CS[2]+r+.9)}return L0};joints(F,a0,L,18.26,BM,free)}
    for(const c of CS)arch(F,c,r,D);
    for(let i=0;i<2;i++)impost(F,CS[i]+r,CS[i+1]-r,D,3);impost(F,CS[0]-r-.9,CS[0]-r,D,2);impost(F,CS[2]+r,CS[2]+r+.9,D,1);
    st(.97);for(const[a,z]of[[CS[0]+r,CS[1]-r],[CS[1]+r,CS[2]-r]]){at(F,(a+z)/2);run([xy(F,a,D),xy(F,a,0),xy(F,z,0),xy(F,z,D)],[[.04,17.8],[.04,18.95+(F===FA?-.1:.25)],[0,19+(F===FA?-.1:.25)]])}}
  // dark glazing of a showroom arch with its side lights, mullions and transom
  function show(F,c,r,D,y0,o={}){at(F,c);const p=op(c,2*r,y0,SP+r,r,{n:low?10:22}),f=(a,z,y,t,x=.07)=>box(F,a,z,y,t,D,D+x,'flrtb');pane(F,p,D,4,BRONZE,{seed:o.seed});me(BRONZE);B.bake=false;arc(F,c,SP,[[r-.13,D],[r-.13,D+.08],[r,D+.08]],20);f(c-r,c+r,23.16,23.34,.12);
    f(c-r,c-r+.13,y0,SP);f(c+r-.13,c+r,y0,SP);if(o.door)return;f(c-1.37,c-1.27,y0,23.2);f(c+1.27,c+1.37,y0,23.2);f(c-.03,c+.03,23.3,SP+r-.08,.05);f(c-r,c+r,y0,y0+.12,.1);f(c-1.3,c+1.3,22.9,23.18,.06);
    for(const e of[-.9,.9]){const g=F.at(c+e,D+.25);ctx.glow.push([g[0],g[1],22.1,.3])}}
  // the wrought iron that hangs across the heads of the Piccadilly arches: scrolls and gilt flowers
  function garland(F,c,r,d,sd){if(low){iron(F,c-r+.05,c+r-.05,22.95,1.35,d,IRON);return}let n=sd;const rn=()=>(n=(n*16807)%2147483647)/2147483647;const top=u=>25.0-1.15*Math.pow(Math.abs(u),1.5),bot=u=>23.25-.55*Math.pow(Math.abs(u),2.5);
    at(F,c);me(IRON);for(let i=0;i<10;i++){const u=-1+i*.2,v=u+.2;for(const k of[.12,.5,.88])strip(F,[c+u*(r-.03),bot(u)+(top(u)-bot(u))*k],[c+v*(r-.03),bot(v)+(top(v)-bot(v))*k],k===.5?.06:.04,d)}
    for(let i=0;i<12;i++){const u=-.94+i*.171,x=c+u*(r-.05),t=top(u),b=bot(u),m=(t+b)/2,g=u<0?-1:1;for(const[y,e]of[[m+.3,1],[m-.3,-1]]){const R=.19+.07*rn(),a=rn()*6.28;me(IRON);curl(F,x,y,R,a,a+5,d+.03*rn(),.021,11);curl(F,x+.03*g,y,R*.5,a+1,a+5.4,d+.03,.018,8)}
      me(i%2?[70,64,46]:[38,40,38]);curl(F,x+.09,t-.06,.14,0,5,d+.04,.018,10);curl(F,x-.08,b+.06,.14,1,6,d+.02,.018,10);for(let j=0;j<12;j++){const X=x+(rn()-.5)*.44,Y=b-.02+(t-b+.06)*rn();me(j%3?[40,41,37]:IRON);leaf(F,X,Y,.1+.07*rn(),.035+.02*rn(),rn()*6.28,d+.03+.03*rn())}for(let j=0;j<2;j++){const X=x+(rn()-.5)*.2,Y=m+(rn()-.5)*.9;me([104,86,48]);flower(F,X,Y,.085,d+.08);me(GOLD);lf(F,X,Y,.028,.028,.03,d+.095)}}
    at(F,c)}
  // ---- Piccadilly
  const DP=-.86,DA=-.68,dr=op(1.68,1.43,17,22.53),sw=op(1.85,1.03,24,25.3),lv=op(21.77,1.2,23.58,25.42),sd=op(21.72,1.3,17,21.1);
  ground(FP,LP,AP,RP,DP,[dr,sw],GE);ground(FA,LA,AA,RA,DA,[lv,sd],0);
  for(const i of[0,2]){const c=AP[i];show(FP,c,RP,DP,19.38,{seed:40+i});me([150,128,84]);box(FP,c-RP,c+RP,18.3,19.36,DP-.1,-.38,'ft');st(.9);box(FP,c-RP,c+RP,18.2,19.02,-.4,-.12,'ft');garland(FP,c,RP,-.5,31+i*7)}
  {const c=AP[1];show(FP,c,RP,DP,18.2,{door:1,seed:44});garland(FP,c,RP,-.5,97);me(BRONZE);at(FP,c);for(const e of[-1,1]){box(FP,c+e*1.72-.5,c+e*1.72+.5,18.2,23.2,DP,DP+.12,'flr');box(FP,c+e*1.1-.14,c+e*1.1+.14,18.2,22.5,DP,DP+.3,'flr')}box(FP,c-1.24,c+1.24,22.4,22.75,DP,DP+.34,'flrtb');box(FP,c-1,c+1,21.15,21.3,DP,DP+.1,'ftb');for(const e of[-.97,0,.97])box(FP,c+e-.05,c+e+.05,18.2,22.4,DP,DP+.08,'flr');me(GOLD);for(const e of[-.12,.12])box(FP,c+e-.015,c+e+.015,19.6,20.6,DP+.08,DP+.13,'flr');me([58,58,58]);box(FP,c-RP,c+RP,18,19.0,DP-.1,-.4,'t')}
  at(FP,1.7);st();jamb(FP,dr,-.55,0,{sill:0});me([34,33,32]);back(FP,op(1.68,1.43,17,22.53),-.53,.7);at(FP,1.7);
  // moulded stone frame and cornice of a side door
  const porch=(F,p,t,top,flat)=>{const y=p.y1;st(1.03);for(const e of[-1,1]){const x=e<0?p.a:p.z,a=e<0?x-t:x,z=e<0?x:x+t;box(F,a,z,17.5,y+t,0,.06,'flr');if(!low)box(F,e<0?a:z-.09,e<0?a+.09:z,17.5,y+t,.06,.1,'flr')}box(F,p.a,p.z,y,y+t,0,.06,'fb');if(flat){if(!low){box(F,p.a-t,p.z+t,y+t-.09,y+t,.06,.1,'ftb');st(.62);for(const e of[-1,1]){const x=e<0?p.a-t:p.z+t;box(F,x-.012,x+.012,17.5,y+t,.06,.075,'f');strip(F,[x-e*.1,17.5],[x-e*.1,y+t-.1],.016,.062)}box(F,p.a-t,p.z+t,y+t,y+t+.02,0,.12,'ftb');for(let i=0;i<46;i++){const h=18.2+i*.074;for(const e of[p.a-t+.012,p.z+t-.082])strip(F,[e,h],[e+.07,h+.055],.022,.103)}for(let i=0;i<26;i++){const u=p.a-t+.05+i*(p.z-p.a+2*t-.1)/26;strip(F,[u,y+t-.085],[u+.055,y+t-.01],.022,.103)}}return}mld(F,p.a-t-.02,p.z+t+.02,[[.06,y+t-.1],[.1,y+t-.06],[.1,y+t],[.18,top-.03],[.18,top],[0,top+.02]],{m0:1,m1:1})};
  porch(FP,dr,.3,22.98);st();jamb(FP,sw,-.36,0);pane(FP,sw,-.33,0,BRONZE,{});me(BRONZE);box(FP,sw.a,sw.z,24.6,24.66,-.33,-.28,'ftb');
  const plaque=(F,c,y,w,h,col=[46,42,38])=>{fine(F,c,()=>{me(col);box(F,c-w/2,c+w/2,y-h/2,y+h/2,0,.035,'flrtb')})};
  for(const y of[20.8,20.3]){plaque(FP,.25,y,.4,.34);plaque(FP,3.45,y,.62,.34)}plaque(FP,.05,19.8,.72,.48);
  for(const c of[9.4,15.57]){plaque(FP,c,20.38,1.02,.42,[38,38,37]);fine(FP,c,()=>{me([38,38,37]);slab(FP,[...Array(7).keys()].map(i=>[c+cos(i*PI/6)*.17,20.59+sin(i*PI/6)*.17]),0,.035)})}
  // the carved number
  fine(FP,22.9,()=>{const c=22.9,y=24.66;st(.99);box(FP,c-.58,c+.58,y-.68,y+.68,0,.02,'f');st(.7);for(const e of[-1,1]){strip(FP,[c+e*.55,y-.45],[c+e*.55,y+.45],.03,.025);strip(FP,[c-.36,y+e*.65],[c+.36,y+e*.65],.03,.025);for(const g of[-1,1]){strip(FP,[c+e*.38,y+g*.45],[c+e*.56,y+g*.45],.03,.025);strip(FP,[c+e*.37,y+g*.45],[c+e*.37,y+g*.65],.03,.025);st(.82);lf(FP,c+e*.47,y+g*.56,.06,.06,.012,.02);st(.7)}}
    arc(FP,c,y,[[.45,.025],[.47,.04],[.49,.025]],28,0,2*PI);arc(FP,c,y,[[.32,.025],[.335,.04],[.35,.025]],24,0,2*PI);for(let i=0;i<40;i++){const t=i*PI/20;strip(FP,[c+cos(t)*.37,y+sin(t)*.37],[c+cos(t)*.44,y+sin(t)*.44],.03,.026)}say(FP,'160',c,y,.34,.03,[96,90,80],'serif')});
  // ---- Arlington Street: glazing over iron stall boards with a gilt cresting
  AA.forEach((c,i)=>{show(FA,c,RA,DA,20.1,{seed:60+i});at(FA,c);me([22,24,24]);box(FA,c-RA,c+RA,17.6,20.2,DA-.06,DA+.3,'ft');box(FA,c-RA,c+RA,20.06,20.24,DA,DA+.4,'ftb');box(FA,c-RA,c+RA,17.6,18.75,DA,DA+.36,'ft');if(low)return;at(FA,c,'hi');me([13,14,14]);for(let k=0;k<30;k++){const s=c-RA+.08+k*(2*RA-.16)/29;box(FA,s-.022,s+.022,18.8,20.06,DA+.3,DA+.335,'flr')}
    me(IRON);strip(FA,[c-RA,20.32],[c+RA,20.32],.04,DA+.2);for(let k=-4;k<5;k++){if(!k)continue;const s=c+k*.44,g=k<0?-1:1;me([52,48,36]);curl(FA,s,20.48,.13,g>0?.4:PI-.4,g>0?5.6:PI-5.6,DA+.2,.02,8);curl(FA,s+.2*g,20.42,.075,0,5.2,DA+.2,.018,6);me(GOLD);lf(FA,s,20.48,.05,.05,.04,DA+.22)}me(GOLD);lf(FA,c,20.55,.09,.16,.07,DA+.2);at(FA,c)});
  st();jamb(FA,lv,-.25,0);me([40,38,38]);back(FA,lv,-.24,.6);me([92,86,84]);if(!low)for(let i=0;i<17;i++){const y=lv.y0+.05+i*.107;q(FA,[lv.a,y,-.08],[lv.z,y,-.08],[lv.z,y+.07,-.2],[lv.a,y+.07,-.2],[0,.55,.83],'f',[.9,.9,.6,.6]),box(FA,lv.a,lv.z,y-.022,y,-.1,-.08,'f')}
  bake(true,()=>{at(FA,LA);set(MAT.BRICK,[138,112,92]);B.panel(FA,LA-.02,LA+1,LG,37,-.3)});
  st();jamb(FA,sd,-.3,0,{sill:0});me([22,22,23]);back(FA,sd,-.28,.8);porch(FA,sd,.36,21.58,1);fine(FA,21.72,()=>{for(const e of[-.32,.32])for(const[y,h]of[[18.95,.35],[19.6,.5],[20.35,.5]]){me([70,58,38]);box(FA,21.72+e-.19,21.72+e+.19,y-h/2,y+h/2,-.28,-.25,'f')}me([24,24,25]);box(FA,21.72-.025,21.72+.025,18.2,21,-.28,-.23,'flr');box(FA,sd.a-.1,sd.z+.1,21.1,21.24,0,.3,'flrtb');plaque(FA,20.05,20.3,.7,.3,[70,48,34])});
  for(const s of[20.5,23.05]){const p=FA.at(s,.42),g=ctx.GH(p[0],p[1]);B.sel(p[0],p[1],'hero');me([20,21,22]);B.lathe(p[0],p[1],[[.24,g],[.3,g+.5],[.3,g+.55],[.2,g+.52]],low?5:10);me([26,33,22]);const T=[[.1,g+.5],[.31,g+.72],[.33,g+1],[.23,g+1.5],[.02,g+1.93]];B.lathe(p[0],p[1],T,low?5:8);if(!low){let n=s*977|0;const rn=()=>(n=(n*16807)%2147483647)/2147483647;B.sel(p[0],p[1],'hi');for(let i=0;i<150;i++){const a=rn()*6.283,t=rn(),h=g+.6+t*1.3,R=(t<.3?.24+.3*t:.34*(1-(t-.3)/.72))+.03,c=cos(a),d=sin(a),w=.05+.03*rn(),k=.8+.7*rn();me([34*k,45*k,27*k]);const x=p[0]+c*R,y=p[1]+d*R,V=[[x-d*w,y+c*w,h],[x+c*.05,y+d*.05,h-.04],[x+d*w,y-c*w,h+.02],[x+c*.04,y+d*.04,h+.09]].map(v=>B.v?0:v);const G=fr([x+d*w,y-c*w],[x-d*w,y+c*w]);q(G,[0,h,0],[w,h-.05,.05],[2*w,h+.01,0],[w,h+.09,.03],[0,.45,.9])}}}
  fine(FA,.8,()=>{me([226,228,226]);box(FA,.34,1.28,25.28,25.8,0,.03,'flrtb');say(FA,'ARLINGTON',.8,25.66,.15,.034,[40,44,48],'sans');say(FA,'STREET SW1',.8,25.48,.15,.034,[40,44,48],'sans')});
  // ------------------------------------------------------------------------------------------------ key band and ledge
  const Cg=[xy(FP,GE,-1.2),xy(FP,GE,0),PA,PD,xy(FA,LA,-1.2)];
  const fret=(F,a,z)=>fine(F,(a+z)/2,()=>{const y0=26.97,h=.42,n=Math.round((z-a)/.5),w=(z-a)/n;for(let i=0;i<n;i++){const x=a+i*w;at(F,x,'hi');st(.66);const R=(p,r,u,v)=>q(F,[x+p*w,y0+u*h,.066],[x+r*w,y0+u*h,.066],[x+r*w,y0+v*h,.066],[x+p*w,y0+v*h,.066],[0,0,1]);R(0,.1,.08,.92);R(.1,.86,.8,.92);R(.76,.86,.3,.8);R(.3,.76,.3,.42);R(.3,.4,.42,.62);R(.1,1,.08,.2)}});
  bake(true,()=>{at(FP,LP/2);st(1.01);run(Cg,[[0,BM],[.05,BM+.02],[.07,BM+.1],[.1,BM+.14],[.1,BM+.18],[.06,BM+.2],[.06,27.44],[.1,27.48],[.13,27.56],[.13,27.6],[.02,27.63],[.02,27.9],[.06,27.93],[.08,LG],[U-.05,LG+.03]])});fret(FP,GE+.05,LP-.03);fret(FA,.03,LA-.03);
  bake(true,()=>{st(.95);at(FP,CO);q(FP,[E0,LG+.02,-1.9],[LP,LG+.02,-1.9],[LP,LG+.02,0],[E0,LG+.02,0],[0,1,0],'t',[.5,.5,1,1]);at(FA,LA/2);q(FA,[0,LG+.022,-.9],[LA,LG+.022,-.9],[LA,LG+.022,0],[0,LG+.022,0],[0,1,0],'t',[.5,.5,1,1])});
  // ------------------------------------------------------------------------------------------------ the giant order
  const RB=-1.58,GL=-1.72,[p0,p1]=[2.7,22.2],BASE=[[.16,LG],[.16,LG+.16],[.13,LG+.19],[.11,LG+.24],[.05,LG+.3],[.03,LG+.34],[.03,LG+.38],[0,LG+.42]],CAP=[[0,38.86],[.03,38.9],[.03,38.96],[0,38.99],[0,39.18],[.05,39.24],[.05,39.3],[.1,39.42],[.12,39.46],[.12,39.58],[0,AR]];
  const wrap=(L)=>{st(1.03);run(L,low?[[.14,LG],[.14,LG+.22],[0,LG+.4]]:BASE);run(L,low?[[0,39.2],[.12,39.45],[.12,39.6]]:CAP)};
  // narrow stair windows beside the Ritz-side pier
  {const sx=[[28.15,29.3],[31.53,33.04],[35.3,36.75],[39.5,40.83],[43.36,44.23]].map(([a,b])=>op(.24,.5,a,b));bake(true,()=>{at(FP,0);st(.98);wall(FP,GE,E0,LG,AT+.1,sx,-.2);q(FP,[GE,AT+.1,-1],[E0,AT+.1,-1],[E0,AT+.1,-.2],[GE,AT+.1,-.2],[0,1,0],'t')});for(const p of sx){jamb(FP,p,-.5,-.2);pane(FP,p,-.47,0,BRONZE,{})}
    st();B.panel(fr(xy(FP,GE,-1),xy(FP,GE,-.2)),0,.8,LG,AT+.1,0)}
  bake(true,()=>{st();at(FP,1.6);B.panel(FP,E0,p0,LG,AR,U);at(FP,23.2);B.panel(FP,p1,LP+U,LG,AR,U);
    // sides of the two piers, back wall with its three tall openings, and the ceiling of the recess
    for(const[a,b]of[[xy(FP,p0,U),xy(FP,p0,RB)],[xy(FP,p1,RB),xy(FP,p1,U)],[xy(FP,E0,-.21),xy(FP,E0,U)]])B.panel(fr(a,b),0,Math.hypot(b[0]-a[0],b[1]-a[1]),LG,AR,0);
    const O=WP.map(c=>op(c,2*HW,LG-.1,AR+.1));for(let i=0;i<4;i++){const a=i?WP[i-1]:p0,z=i<3?WP[i]:p1;at(FP,(a+z)/2);st(.94);wall(FP,a,z,LG,AR,O,RB)}at(FP,CO);st(.86);q(FP,[p0,AR,RB-.2],[p1,AR,RB-.2],[p1,AR,U],[p0,AR,U],[0,-1,0],'t',[.45,.45,.75,.75])});
  for(const c of WP)for(const e of[-1,1]){const a=c+e*(HW+.27);at(FP,a);st(.97);bake(true,()=>box(FP,a-.25,a+.25,LG,AR,RB,RB+.24,'flr'));if(!low)wrap([xy(FP,a-.25,RB),xy(FP,a-.25,RB+.24),xy(FP,a+.25,RB+.24),xy(FP,a+.25,RB)])}
  for(const s of COL){at(FP,s);st(1.02);corinthian(B,FP,s,-.77,.62,LG+.16,AR,{cap:1.55,pl:.16,plain:low})}
  // windows: three lights wide, a bronze transom, dark panels at the floors
  function strips(F,c,hw,d,rows,seed,n=3){at(F,c);const e=d+.07;rows.forEach(([a,b],i)=>{const p=op(c,2*hw,a,b);pane(F,p,d,4,BRONZE,{seed:seed+i});me(BRONZE);const ys=i===0?[a+.06,a+1.25,a+2.45,b-.05]:[a+.05,(a+b)/2,b-.05];for(const y of ys)box(F,c-hw,c+hw,y-.045,y+.045,d,e,low?'f':'ftb');for(let k=0;k<=n;k++){const s=c-hw+.05+k*(2*hw-.1)/n;box(F,s-.05,s+.05,a,b,d,e,low?'f':'flr')}
      if(!low)for(let k=0;k<n;k++){const s=c-hw+.05+(k+.16)*(2*hw-.1)/n;box(F,s-.016,s+.016,a,b,d,d+.04,'f')}
      if(rows[i+1]){const y=rows[i+1][0];me(SPAN);B.panel(F,c-hw,c+hw,b,y,d+.03);if(!low)for(let k=0;k<n;k++){const w=(2*hw-.1)/n,s=c-hw+.05+k*w;me(SPAN.map(v=>v*.8));for(const[u,v,g,h]of[[s+.1,s+w-.1,b+.14,b+.17],[s+.1,s+w-.1,y-.17,y-.14]])box(F,u,v,g,h,d+.03,d+.045,'f')}}})}
  WP.forEach((c,i)=>{const o=op(c,2*HW,LG,AR);at(FP,c);st(.9);jamb(FP,o,GL,RB);strips(FP,c,HW,GL,ROWS,90+i*5)});
  // ---- Arlington Street: flat pilasters, a step back, and the same windows
  bake(true,()=>{PIL.forEach(([a,z],i)=>{at(FA,(a+z)/2);st();B.panel(FA,i?a:-U,i<4?z:LA,LG,AR,U)});
    for(const[a,z]of NAR){at(FA,(a+z)/2);st(.98);B.panel(FA,a,z,LG,AR,-.36)}
    for(const[s,g,d]of[[2.36,1,-.36],[7.1,-1,-.36],[8.75,1,-.36],[13.35,-1,-.36],[14.95,1,-.36],[19.5,-1,-.36],[21.05,1,-.72],[22.2,-1,-.72]]){at(FA,s);st(.96);const a=xy(FA,s,U),b=xy(FA,s,d);B.panel(g>0?fr(a,b):fr(b,a),0,Math.abs(U-d),LG,AR,0)}
    st(.84);at(FA,LA/2);for(const[a,z]of[[2.36,7.1],[8.75,13.35],[14.95,19.5],[21.05,22.2]])q(FA,[a,AR,-.72],[z,AR,-.72],[z,AR,U],[a,AR,U],[0,-1,0],'t',[.5,.5,.8,.8])});
  wrap([xy(FP,E0,-.21),xy(FP,E0,U),xy(FP,p0,U),xy(FP,p0,-1)]);wrap([xy(FP,p1,-1),xy(FP,p1,U),xy(FP,LP+U,U),xy(FA,2.36,U),xy(FA,2.36,-.36)]);for(const i of[1,2,3,4])wrap([xy(FA,PIL[i][0],i===4?-.7:-.36),xy(FA,PIL[i][0],U),xy(FA,i<4?PIL[i][1]:LA,U),xy(FA,i<4?PIL[i][1]:LA,i===3?-.7:-.36)]);
  if(!low)for(const[a,z]of NAR){at(FA,a);wrap([xy(FA,a,-.36),xy(FA,z,-.36)])}
  WA.forEach((c,i)=>{const o=op(c,2*HA+.06,LG,AR);at(FA,c);st(.92);jamb(FA,o,-.69,-.36);strips(FA,c,HA+.03,-.67,ROWS,120+i*5)});strips(FA,21.63,.575,-.7,ROWS,140,1);
  // ---- balconies
  WP.forEach(c=>{const a=c-1.72,z=c+1.72,d=.24,y=LG+.05,t=29.17;if(low){iron(FP,a,z,y,t-y,d,IRON);return}at(FP,c);me(IRON);box(FP,a,z,t-.04,t,d-.05,d,'flrtb');box(FP,a,z,y+.04,y+.08,d-.03,d,'flrtb');for(const e of[a,z])box(FP,e-.02,e+.02,t-.04,t,-.7,d,'lrtb');
    for(let i=0;i<=8;i++){const s=a+i*(z-a)/8;box(FP,s-.016,s+.016,y,t,d-.03,d,'flr')}for(let i=0;i<8;i++){const s=a+(i+.5)*(z-a)/8,g=i<4?1:-1;me(i%3?IRON:[48,48,44]);curl(FP,s,t-.3,.17,g>0?-1:-2.2,g>0?4:3.4,d-.01,.02,8);curl(FP,s,y+.33,.15,1,6,d-.01,.02,8);curl(FP,s+.05*g,t-.3,.075,0,5,d-.01,.018,5);lf(FP,s,(y+t)/2,.06,.1,.03,d-.01);strip(FP,[s-.15,y+.55],[s+.15,y+.7],.025,d-.01)}
    for(const e of[a,z]){const G=fr(xy(FP,e,-.6),xy(FP,e,d));for(const k of[0,1]){curl(G,.22+k*.36,t-.3,.16,0,5,0,.02,7);curl(G,.22+k*.36,y+.3,.15,1,6,0,.02,7)}}at(FP,c)});
  [4.84,11.07,17.34].forEach(c=>{const a=c-2.13,z=c+2.13,d=.03,y=LG+.06,t=29.12;if(low){iron(FA,a,z,y,t-y,d,IRON);return}at(FA,c);me([46,49,51]);box(FA,a,z,t-.05,t,d-.06,d,'flrtb');box(FA,a,z,y,y+.05,d-.04,d,'flrtb');const X=[a,a+.3,a+1.13,a+1.42,a+2.84,a+3.13,a+3.96,z];for(const s of[...X,a+2.13])box(FA,s-.018,s+.018,y,t,d-.04,d,'flr');
    for(const[u,v]of[[X[1],X[2]],[X[3]+.25,X[4]-.25],[X[5],X[6]]]){strip(FA,[u,y+.03],[v,t-.03],.03,d-.01);strip(FA,[u,t-.03],[v,y+.03],.03,d-.01);for(const e of[-.07,.07]){strip(FA,[(u+v)/2+e*2,y+.15],[(u+v)/2+e*2,t-.15],.018,d-.015)}lf(FA,(u+v)/2,(y+t)/2,.07,.07,.03,d)}for(const[u,v]of[[X[0],X[1]],[X[2],X[3]],[X[4],X[5]],[X[6],X[7]]])for(const k of[.33,.66])strip(FA,[u+(v-u)*k,y],[u+(v-u)*k,t],.02,d-.015);for(const e of[a,z])box(FA,e-.02,e+.02,t-.05,t,-.5,d,'lrtb');at(FA,c)});
  // ------------------------------------------------------------------------------------------------ entablature and attic
  const Cu=[xy(FP,E0,-1),xy(FP,E0,U),xy(FP,LP+U,U),xy(FA,LA,U),xy(FA,LA,-3)];
  bake(true,()=>{at(FP,CO);st(1.02);run(Cu,[[.02,AR],[.02,39.86],[.05,39.88],[.05,40.1],[.09,40.13],[.13,40.26],[.15,40.28],[.15,40.34],[.02,40.37],[0,40.4],[0,40.84],[.05,40.87],[.09,40.96],[.1,41.02],[.14,41.04],[.14,41.3],[.2,41.33],[.55,41.35],[.57,41.33],[.57,41.55],[.61,41.57],[.64,41.64],[.72,41.74],[.78,41.86],[.8,41.88],[.8,CT-.02],[0,CT+.08]],{tol:.05})});
  st(.97);for(const[F,a,z]of[[FP,E0-.1,LP],[FA,0,LA]]){const n=6;for(let i=0;i<n;i++){const u=a+(z-a)*i/n,v=a+(z-a)*(i+1)/n;at(F,(u+v)/2,'hi');teeth(F,u,v,41.07,41.28,U+.14,U+.21,.165,.56)}at(F,LA/2)}
  const AW=c=>op(c,2.88,42.4,43.78),OP=WP.map(AW),OA=[...WA.map(AW),op(21.6,1.1,42.4,43.78)];
  bake(true,()=>{at(FP,CO);st(.99);wall(FP,E0,LP+U,CT,AT-.3,OP,U);at(FA,LA/2);wall(FA,-U,LA,CT,AT-.3,OA,U);{const a=xy(FA,LA,U),b=xy(FA,LA,-3);B.panel(fr(a,b),0,2.88,AR,AT,0);const c=xy(FP,E0,-1),d=xy(FP,E0,U);B.panel(fr(c,d),0,.88,AR,AT,0)}
    st(1.02);run(Cu,[[0,AT-.32],[.04,AT-.3],[.05,AT-.22],[.1,AT-.14],[.14,AT-.12],[.14,AT],[-.32,AT+.02],[-.32,AT-.6]])});
  for(const[F,O]of[[FP,OP],[FA,OA]])for(const p of O){at(F,(p.a+p.z)/2);st(.95);jamb(F,p,U-.28,U);strips(F,(p.a+p.z)/2,(p.z-p.a)/2,U-.27,[[42.4,43.78]],150,p.z-p.a>2?3:1)}
  const BR=[[0,AT-.78],[.03,AT-.78],[.06,AT-.7],[.05,AT-.58],[.11,AT-.42],[.12,AT-.3],[0,AT-.3]].map(([d,h])=>[d+U,h]);st(1.02);for(const s of COL)bracket(FP,s,.56,.44,BR);for(const s of[2.05,7.4,8.45,13.65,14.65,19.8,23])bracket(FA,s,.56,.44,BR);
  // ------------------------------------------------------------------------------------------------ roof
  const R0=[xy(FP,.3,0),PA,PD,P2],G0=inset(R0,[.35,.35,.1,.1]),S0=inset(R0,[.9,1.5,.3,.3]),S1=inset(R0,[1.72,2.2,.5,.5]),T1=inset(R0,[6,6,5,5]);
  bake(true,()=>{B.sel(...PA,'hero');set(MAT.LEAD,LEAD);poly(G0,AT-.55,1);set(MAT.SLATE,SLATE);slope(S0,S1,AT-.56,MT);set(MAT.LEAD,LEAD);slope(S1,T1,MT,49.9);poly(T1,49.9,1);run([...S1],[[.02,MT-.14],[.08,MT-.1],[.08,MT+.02],[-.1,MT+.06]],{closed:1});
    set(MAT.BRICK,[138,112,92]);const W=[PD,P1,P2,P3,PB,xy(FP,.3,0)];for(let i=0;i<4;i++){const F=fr(W[i],W[i+1]);at(F,F.L/2);B.panel(F,0,F.L,17.5,AT+.05,0)}
    // lift house and stacks, to the survey's top height
    const C=[(R0[0][0]+R0[2][0])/2,(R0[0][1]+R0[2][1])/2],blk=(s,d,w,l,h0,h1,c)=>{const p=[[s-w,d+l],[s+w,d+l],[s+w,d-l],[s-w,d-l]].map(v=>xy(FP,v[0],v[1]));B.sel(...C,'hero');set(MAT.PLAIN,c);for(let i=0;i<4;i++){const F=fr(p[i],p[(i+1)%4]);B.panel(F,0,F.L,h0,h1,0)}poly(p,h1,1)};blk(13,-12,2.6,2,49.5,51.6,[150,146,138]);blk(4.4,-13,.5,1.2,49,52,[150,128,108])});
  // small frames set on the slope
  const DT=[104,107,110];
  function dormer(F,c,sb,f=-.43){const w=.86,y=AT-.1,t=46.86,b=sb;at(F,c);me(DT);const p=op(c,1.5,y,46.68);bake(true,()=>wall(F,c-w,c+w,y,t,[p],f));jamb(F,p,f-.12,f);pane(F,p,f-.1,4,[206,206,200],{seed:160+Math.round(c)});for(const[e,N]of[[-1,-1],[1,1]])q(F,[c+e*w,y,b],[c+e*w,y,f],[c+e*w,t,f],[c+e*w,t,b-.3],[N,0,0],'s');
    me([196,196,190]);box(F,c-.04,c+.04,y,46.68,f-.1,f-.05,'flr');if(!low)for(const s of[c-.72,c+.72])box(F,s-.035,s+.035,y,46.68,f-.1,f-.05,'f');
    // leaded hood with a low gable
    me([126,129,131]);const g=f+.16,H=1.03,u=t,v=46.99,k=47.28;slab(F,[[c-H,u],[c+H,u],[c+H,v],[c,k],[c-H,v]],b-.5,g);if(!low){me([150,152,152]);strip(F,[c-H,v-.02],[c,k-.03],.05,g+.01);strip(F,[c,k-.03],[c+H,v-.02],.05,g+.01);strip(F,[c-H,u+.03],[c+H,u+.03],.05,g+.01)}}
  function eye(F,c,b,f=-1.35){const r=.84,y=48.3,s=49.76,n=low?8:14;at(F,c);me(DT);const p=op(c,2*r,y,s+r,r,{n}),i=op(c,1.16,y+.35,s+.56,.56,{n:low?6:12});bake(true,()=>{wall(F,c-r,c+r,y,s,[i],f);arc(F,c,s,[[.56,f],[r,f]],n)});jamb(F,i,f-.2,f);pane(F,i,f-.18,4,DT,{seed:170});for(const e of[-1,1])q(F,[c+e*r,y,b],[c+e*r,y,f],[c+e*r,s,f],[c+e*r,s,b],[e,0,0],'s');arc(F,c,s,[[r,f],[r,b]],n);
    me([134,137,139]);arc(F,c,s,[[r-.17,f],[r-.17,f+.05],[r-.05,f+.07],[r+.06,f+.07],[r+.06,f-.16]],n);if(!low)for(const e of[-1,1])box(F,c+e*(r-.05)-.06,c+e*(r-.05)+.06,y,s,f,f+.05,'flr')}
  const dP=[6.14,10.3,14.46,18.62],dA=[4.67,8.81,12.95,17.09,21.23];for(const c of dP)dormer(FP,c,-1.45);for(const c of dA)dormer(FA,c,-2.0,-.58);for(let i=0;i<3;i++)eye(FP,(dP[i]+dP[i+1])/2,-3.4);for(let i=0;i<4;i++)eye(FA,(dA[i]+dA[i+1])/2,-4.1,-1.78);
  // ------------------------------------------------------------------------------------------------ what one bumps into
  for(const[a,b]of[[xy(FP,GE,0),PA],[PA,PD],[PD,P1],[P1,P2],[P2,P3],[P3,PB]])post(a,b);
}
