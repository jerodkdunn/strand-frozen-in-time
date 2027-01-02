// The Dorchester, Park Lane (Owen Williams's concrete frame dressed by W. Curtis Green, 1930-1): a concave front of polished cast stone looking down a
// planted forecourt, five sweeping balconies with iron lozenge rails, striped awnings, a bowed entrance block carrying the name, and a long side to the park.
// The front is set out on an arc found by solving three photographs together with the survey. u runs east along the front from its west corner, v into the building.
import{MAT,Frame}from'./builder.js?v=bfe8897f';
import{sign,glass}from'./facade.js?v=bfe8897f';
import{lump}from'./orders.js?v=bfe8897f';
import{flag}from'./palace.js?v=bfe8897f';
import{bx,set,lit,bare,flat,clear,inPoly,front,open,ring}from'./lm_parklane_kit.js?v=bfe8897f';
const A=74.8*Math.PI/180,SU=Math.sin(A),CU=Math.cos(A),L=(u,v)=>[-2071.94+SU*u-CU*v,-312.22+CU*u+SU*v],D2=Math.PI/180;
const RW=48.76,V0=2.63,P=(r,t)=>L(17+r*Math.sin(t*D2),V0-RW+r*Math.cos(t*D2));
const STN=[210,200,179],STL=[197,188,168],STD=[182,173,153],BRZ=Object.assign([44,34,31],{mt:.8}),IRN=[30,28,28],WHT=[238,236,228],YEL=[232,188,62],BRK=[98,68,60],HED=[60,70,36];
const FP=3.647,B0=34.81,COR=52.9,TOP=60.9,PAR=32.42,TE=20.4,TT=16.45,TA=10.6;
const ROWS=[[32.33,34.28],...[0,1,2,3,4].map(i=>[36.27+i*FP,37.9+i*FP])],UP=[[53.55,55.35],[57.2,58.65]];
const arc=(r,a,b,n)=>Array.from({length:n+1},(_,i)=>P(r,a+(b-a)*i/n));
// curved wall with its own light; s() turns an angle into a distance along it
function aw(B,r,a,b,h0,h1,n,res=.9){const F=lit(B,arc(r,a,b,n),h0,h1,res);F.s=t=>(t-a)/(b-a)*F.L;return F}
function ab(r,a,b,n){const F=bare(arc(r,a,b,n));F.s=t=>(t-a)/(b-a)*F.L;return F}
const here=(B,F,s,k='hero')=>{const q=F.at(s,0);B.sel(q[0],q[1],k)};
const pane=(B,F,t=4)=>(a,z,y0,y1,d,j,i)=>{glass(B,F,a,z,y0,y1,d,t,(j*37+i*59+Math.round(F.ax*3))&255,BRZ);set(B,MAT.PLAIN,BRZ);const x=d+.025,q=(s0,s1,h0,h1)=>B.q(F,[s0,h0,x],[s1,h0,x],[s1,h1,x],[s0,h1,x],[0,0,1]);q(a,a+.06,y0,y1);q(z-.06,z,y0,y1);q(a,z,y0,y0+.06);q(a,z,y1-.06,y1);if(!B.low){const w=(z-a)*.2;q(a+w-.012,a+w+.012,y0,y1);q(z-w-.012,z-w+.012,y0,y1);q(a,z,y1-w*1.3-.012,y1-w*1.3+.012);q(a,z,y0+w*1.3-.012,y0+w*1.3+.012)}};
// flat bar between two points of a wall, seen from both sides
function bar(B,F,s0,h0,s1,h1,w,d){const l=Math.hypot(s1-s0,h1-h0),x=-(h1-h0)/l*w/2,y=(s1-s0)/l*w/2,q=[[s0+x,h0+y,d],[s0-x,h0-y,d],[s1-x,h1-y,d],[s1+x,h1+y,d]];B.q(F,q[1],q[2],q[3],q[0],[0,0,1]);B.q(F,q[0],q[3],q[2],q[1],[0,0,-1])}
// iron balcony front: framed panels with lozenge in lozenge between crossing bars
function rail(B,F,s0,s1,h,H=1.05,d=-.05,big){const low=B.low,n=Math.max(1,Math.round((s1-s0)/1.35)),w=(s1-s0)/n;set(B,MAT.PLAIN,IRN);const f=low?'ft':'ftk';bx(B,F,s0,s1,h+H-.05,h+H,d-.06,d,'ftkb');B.box(F,s0,s1,h+.06,h+.1,d-.05,d,f);if(!low)bx(B,F,s0,s1,h+H-.2,h+H-.17,d-.04,d,'fk');
  for(let i=0;i<=n;i++){const s=s0+i*w;bx(B,F,Math.max(s0,s-.028),Math.min(s1,s+.028),h,h+H,d-.05,d,low?'f':'flrk')}
  for(let i=0;i<n;i++){const c=s0+(i+.5)*w,m=h+(H-.1)/2+.03,k=H*.36,q=w*.3;
    if(low){bar(B,F,c-q,m,c,m+k,.035,d-.02);bar(B,F,c,m+k,c+q,m,.035,d-.02);bar(B,F,c+q,m,c,m-k,.035,d-.02);bar(B,F,c,m-k,c-q,m,.035,d-.02);continue}
    for(const g of[1,.5]){const a=q*g,b=k*g,t=.036;bar(B,F,c-a,m,c,m+b,t,d-.02);bar(B,F,c,m+b,c+a,m,t,d-.02);bar(B,F,c+a,m,c,m-b,t,d-.02);bar(B,F,c,m-b,c-a,m,t,d-.02)}
    for(const e of[-1,1]){bar(B,F,c+e*w*.46,h+.1,c+e*w*.46,h+H-.18,.03,d-.02);bar(B,F,c+e*q,m,c+e*w*.46,m,.032,d-.02);bar(B,F,c+e*q*.5,m+k*.5,c+e*w*.46,m+k*.86,.03,d-.02);bar(B,F,c+e*q*.5,m-k*.5,c+e*w*.46,m-k*.86,.03,d-.02)}}
  // the crest in the middle of the run
  if(big&&!low){const c=(s0+s1)/2;for(const e of[-1,1]){bar(B,F,c+e*.3,h+.1,c+e*.3,h+H+.1,.025,d+.01);bar(B,F,c+e*.3,h+H+.1,c,h+H+.36,.03,d+.01);bar(B,F,c,h+.12,c+e*.28,h+H*.5,.022,d+.01);bar(B,F,c+e*.28,h+H*.5,c,h+H*.95,.022,d+.01);bar(B,F,c,h+H*.28,c+e*.15,h+H*.52,.022,d+.01);bar(B,F,c+e*.15,h+H*.52,c,h+H*.76,.022,d+.01)}}}
// striped awning on iron arms: h is where it leaves the wall
function awning(B,F,a,z,h,out=1.05,drop=.86,v=.26){const low=B.low,n=Math.max(4,Math.round((z-a)/(low?.5:.19)))|1,w=(z-a)/n,nx=Math.hypot(out,drop);
  for(let i=0;i<n;i++){const s0=a+i*w,s1=s0+w,c=i%2?WHT:YEL,y=h-drop;set(B,MAT.PLAIN,c);B.q(F,[s0,y,out],[s1,y,out],[s1,h,.03],[s0,h,.03],[0,out/nx,drop/nx],'t');B.q(F,[s0,y-v*(low?1:.85),out],[s1,y-v*(low?1:.85),out],[s1,y,out],[s0,y,out],[0,0,1]);
    if(!low){const m=(s0+s1)/2,A=B.fv(F,s0,y-v*.85,out,0,0,1,0,0,1),E=B.fv(F,s1,y-v*.85,out,0,0,1,0,0,1),C=B.fv(F,m,y-v*1.15,out,0,0,1,0,0,1);B.tri(A,C,E)}}
  // shaded underside and cheeks, box at the top
  set(B,MAT.PLAIN,[150,132,92]);B.q(F,[a,h-.04,.02],[z,h-.04,.02],[z,h-drop-.03,out-.02],[a,h-drop-.03,out-.02],[0,-.7,-.7],'t',[.45,.45,.8,.8]);B.q(F,[z,h-drop-v,out-.02],[a,h-drop-v,out-.02],[a,h-drop,out-.02],[z,h-drop,out-.02],[0,0,-1]);
  set(B,MAT.PLAIN,BRZ);B.box(F,a-.08,z+.08,h,h+.13,0,.14,'flrtb');for(const[s,e]of[[a-.04,-1],[z+.04,1]])for(const g of[1,-1]){const q=[[s,h-drop-.2,.03],[s,h-drop-.02,out],[s,h-.0,.03]].map(p=>B.fv(F,...p,g*e,0,0,0,0,.8));g>0===e>0?B.tri(q[0],q[1],q[2]):B.tri(q[0],q[2],q[1])}}
// incised running wave between two fillets
function wave(B,F,s0,s1,h){const low=B.low;set(B,MAT.ASHLAR,STL);B.box(F,s0,s1,h+.17,h+.24,0,.07,low?'ft':'ftb');B.box(F,s0,s1,h-.24,h-.18,0,.05,low?'ft':'ftb');if(low)return;const p=.56,n=Math.round((s1-s0)/p),w=(s1-s0)/n,k=6;set(B,MAT.PLAIN,STD.map(v=>v*.62));let a=null;for(let i=0;i<=n*k;i++){const s=s0+i*w/k,b=[s,h+Math.sin(i/k*6.28319)*.085];if(a)B.q(F,[a[0],a[1]-.018,.012],[b[0],b[1]-.018,.012],[b[0],b[1]+.018,.012],[a[0],a[1]+.018,.012],[0,0,1]);a=b}}
const cornice=(B,F,s0,s1,y,o,k=1)=>{set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(F,s0,s1,[[0,y-.75*k],[.05,y-.72*k],[.05,y-.5*k],[.13,y-.46*k],[.13,y-.34*k],[.24,y-.3*k],[.24,y-.12*k],[.34,y-.08*k],[.34,y]],o);set(B,MAT.ASHLAR,STD);B.mould(F,s0,s1,[[.34,y],[-.3,y+.06]],o);B.bake=false};
// zigzag cut in a strip or along a frieze
function zig(B,F,s0,s1,h0,h1,up,d=.03){if(B.low)return;set(B,MAT.PLAIN,STD.map(v=>v*.74));const t=.022;if(up){const n=Math.round((h1-h0)/.3),w=(h1-h0)/n,m=(s0+s1)/2;for(let i=0;i<n;i++){const y=h0+i*w;for(const e of[-1,1]){const a=[m,y+.03],b=[m+e*(s1-s0)/2*.86,y+w*.72];const q=e>0?[a,b]:[b,a];B.q(F,[q[0][0],q[0][1]-t,d],[q[1][0],q[1][1]-t,d],[q[1][0],q[1][1]+t,d],[q[0][0],q[0][1]+t,d],[0,0,1])}}}
  else{const n=Math.round((s1-s0)/.5),w=(s1-s0)/n/2;for(let i=0;i<n*2;i++){const a=i%2?h1:h0,b=i%2?h0:h1,s=s0+i*w;B.q(F,[s,a-t,d],[s+w,b-t,d],[s+w,b+t,d],[s,a+t,d],[0,0,1])}}}
// a cut lozenge on the plain wall
function loz(B,F,s,h,r=.22){if(B.low)return;set(B,MAT.ASHLAR,STL);const a=[[r*.8,0],[0,r],[-r*.8,0],[0,-r]],C=B.fv(F,s,h,.07,0,0,1,0,0,1);for(let i=0;i<4;i++){const p=a[i],q=a[(i+1)%4],n=[p[0]+q[0],p[1]+q[1]],l=Math.hypot(...n)*1.3,V=p=>B.fv(F,s+p[0],h+p[1],0,n[0]/l,n[1]/l,.6,0,0,.8);B.tri(V(p),V(q),C)}}
// clipped hedge, its top and front broken into soft trailing lumps, with flowers along the crest
function hedge(B,F,s0,s1,h,H,d0,d1,fl=[238,196,48],fs=1){const low=B.low,n=Math.max(1,Math.round((s1-s0)/(low?1.1:.34))),rnd=(i,k)=>Math.abs(Math.sin(i*12.9898+k*78.233+F.ax)*43758.5)%1,w=(s1-s0)/n,R=low?4:6,rows=[];
  // a lumpy tube of section R points swept along the wall
  const sec=i=>{const g=rnd(i,1),k=rnd(i,2),t=rnd(i,3),y1=h+H*(.8+.24*k),f=d1-.16*g;return low?[[d0,h-.05],[d0,y1-.1],[f,y1],[f,h-.1]]:[[d0,h-.05],[d0,y1-.12],[d0+(d1-d0)*.35,y1],[f-.14,y1-.05*t],[f,y1-.28],[f-.03+.08*t,h-.1-.22*t]]};
  for(let i=0;i<=n;i++)rows.push(sec(i));for(let i=0;i<n;i++){const a=s0+i*w,z=a+w,p=rows[i],q=rows[i+1],c=rnd(i,4);set(B,MAT.GRASS,[HED[0]+c*26,HED[1]+c*26,HED[2]+c*12]);for(let j=0;j<R-1;j++){const u=p[j+1][0]-p[j][0],v=p[j+1][1]-p[j][1],l=Math.hypot(u,v)||1,k=(rnd(i,j+6)-.5)*.7,kk=1/Math.hypot(k,1),nn=[k*kk,u/l*kk,-v/l*kk],ao=j>R-3?[.95,.95,.5,.5]:[.8,.8,1,1];B.q(F,[a,p[j][1],p[j][0]],[z,q[j][1],q[j][0]],[z,q[j+1][1],q[j+1][0]],[a,p[j+1][1],p[j+1][0]],nn,'t',j>R-3?[1,1,.5,.5]:ao)}
    if(i===0||i===n-1){const e=i?1:-1,s=i?z:a,r=i?q:p;for(let j=1;j<R-1;j++){const V=k=>B.fv(F,s,r[k][1],r[k][0],e,0,0,0,0,.8),o=[V(0),V(j),V(j+1)];e>0?B.tri(o[0],o[1],o[2]):B.tri(o[0],o[2],o[1])}}
    if(!low||i%2)for(let j=0;j<(low?1:fs<1?9:6);j++){const x=a+rnd(i,j+20)*w,d=d1-.1-rnd(i,j+30)*(d1-d0)*.6,y=h+H*(.84+.18*rnd(i,j+40)),r=(low?.055:.03+.025*rnd(i,j+50))*fs;set(B,MAT.PLAIN,fl.map(v=>v*(.82+.18*rnd(i,j+60))));bx(B,F,x-r,x+r,y-r,y+r*.9,d-r,d+r,low?'ftk':'flrtk')}}}
// a stack of canted bronze bays with brick between the floors
function bay(ctx,F,c,w,h0,h1,rows,out=1.05,ct=.8){const{B}=ctx,low=B.low;here(B,F,c);const a=F.at(c-w/2,0),b=F.at(c+w/2,0),p=F.at(c-w/2+out*ct,out),q=F.at(c+w/2-out*ct,out);for(const[x,y,k]of[[a,p,0],[p,q,1],[q,b,2]]){const G=bare([[x[0],x[1]],[y[0],y[1]]]),W=G.L;B.bake=true;let h=h0;for(const[y0,y1]of rows){set(B,MAT.BRICK,BRK);B.panel(G,0,W,h,y0);h=y1}B.panel(G,0,W,h,h1);B.bake=false;rows.forEach(([y0,y1],i)=>{glass(B,G,.03,W-.03,y0,y1,-.03,k===1?0:3,(c*7+i*31+k*11)&255,BRZ);set(B,MAT.PLAIN,BRZ);B.box(G,0,W,y0-.12,y0,-.05,.05,low?'ft':'ftb');B.box(G,0,W,y1,y1+.1,-.05,.05,low?'f':'ftb');if(!low){B.box(G,0,.06,y0,y1,-.03,.04,'flr');B.box(G,W-.06,W,y0,y1,-.03,.04,'flr')}})}
  set(B,MAT.LEAD,[96,98,96]);B.bake=true;const T=[a,p,q,b].map(v=>[v[0],v[1]]);flat(ctx,T,h1,1);flat(ctx,T,h0,-1);B.bake=false}
// -------------------------------------------------------------------- the concave front
function concave(ctx,g){const{B}=ctx,low=B.low,nb=i=>low?Math.ceil(i/2):i;
  // plain ends and lower storeys; the windowed towers stand a hand's breadth forward of them
  for(const e of[-1,1]){const a=e<0?-TE:TT,b=e<0?-TT:TE,F=aw(B,RW+.28,a,b,g,COR,2),W=F.L;here(B,F,W/2);B.bake=true;set(B,MAT.ASHLAR,STN);B.panel(F,0,W,g,COR);B.bake=false;cornice(B,F,0,W,COR,{m0:e<0?1:0,m1:e<0?0:1});wave(B,F,0,W,31);for(const[t,h]of[[18.2,48.3],[18.9,40],[17.7,35.4],[18.6,33]])loz(B,F,F.s(e*t),h,.26);
    const Ta=e<0?-TT:TA,Tb=e<0?-TA:TT,T=aw(B,RW,Ta,Tb,g,COR+.02,2,.7),w=T.L,cs=(e<0?[-14.87,-12.33]:[12.33,14.87]).map(T.s);here(B,T,w/2);
    set(B,MAT.ASHLAR,STN);front(B,T,0,w,31.9,COR,cs,ROWS,{w:.76,dp:.16,keep:true,pane:pane(B,T)});set(B,MAT.ASHLAR,STN);
    const fw=[T.s(e*13.6)-.85,T.s(e*13.6)+.85];open(B,T,0,w,g,31.9,[[fw[0],fw[1],[[g+1.4,27,0,2,BRZ],[28.0,30.45,0,3,BRZ]],.3]]);wave(B,T,0,w,31);
    // returns of the tower: to the plain end on one side, into the balconied recess on the other
    const pr=(r0,r1,t,h0,h1)=>{const p=P(r0,t),q=P(r1,t),G=bare(e*Math.sign(t-e*13)>0?[p,q].reverse():[p,q]);return G};
    {const p=P(RW,e*TT),q=P(RW+.28,e*TT),G=bare(e<0?[q,p]:[p,q]);B.bake=true;set(B,MAT.ASHLAR,STL);B.panel(G,0,G.L,g,COR);B.bake=false}
    {const p=P(RW,e*TA),q=P(RW+1.3,e*TA),G=bare(e<0?[p,q]:[q,p]);B.bake=true;set(B,MAT.ASHLAR,STL);B.panel(G,0,G.L,31.2,COR);B.bake=false}
    // small cornice, strips and stepped cresting with its shell
    set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(T,0,w,[[0,49.16],[.04,49.18],[.04,49.3],[.12,49.38],[.12,49.48],[0,49.54]],{m0:1,m1:1});B.bake=false;if(!low)for(const s of[.18,w-.18,(cs[0]+cs[1])/2-.14,(cs[0]+cs[1])/2+.14])B.box(T,s-.05,s+.05,49.55,COR-.15,0,.05,'flrt');
    B.box(T,0,w,COR-.15,COR,0,.1,'flrtb');B.bake=true;const m=w/2;for(const[k,y0,y1,d]of[[w/2,COR,COR+.16,.06],[w*.36,COR+.16,COR+.36,.04],[w*.2,COR+.36,COR+.56,.02]])B.box(T,m-k,m+k,y0,y1,-.28,d,'flrt');B.bake=false;disc(B,T,m,COR+.66,.42,.1)}
  // recess with its five balconies
  const R=aw(B,RW+1.215,-TA-.05,TA+.05,31.2,COR,low?5:10,.6),W=R.L,wins=[[-6.935,1.175],[0,1.58],[6.935,1.175]];here(B,R,W/2);set(B,MAT.ASHLAR,STN);
  const rows=Array.from({length:6},(_,i)=>i?[B0+.22+(i-1)*FP,37.85+(i-1)*FP]:[31.95,34.2]);open(B,R,0,W,31.2,COR-.3,wins.map(([t,hw],j)=>[R.s(t)-hw,R.s(t)+hw,rows.map(([a,b],i)=>[a,b,0,i+j*7,BRZ]),.2]));
  for(const[t,hw]of wins)rows.forEach(([a,b],i)=>{const c=R.s(t),mu=hw>1.3?[-.55,.55]:[-.38,.38];if(!low){set(B,MAT.PLAIN,BRZ);for(const q of[-hw,...mu.map(k=>k*hw*1.05),hw])B.box(R,c+q-.045,c+q+.045,a,b,-.2,-.1,'flr')}awning(B,R,c-hw-.14,c+hw+.14,b+.47)});
  const E=ab(RW-.02,-TA,TA,low?5:10);for(let i=0;i<5;i++){const y=B0+i*FP,o=arc(RW-.02,-TA,TA,low?5:10),q=arc(RW+1.215,-TA,TA,low?5:10);B.bake=true;set(B,MAT.ASHLAR,STL);flat(ctx,[...o,...[...q].reverse()],y+.22,1);flat(ctx,[...o,...[...q].reverse()],y,-1);B.bake=false;here(B,E,E.L/2);set(B,MAT.ASHLAR,STN);if(low)B.box(E,0,E.L,y,y+.22,-.1,0,'f');else B.mould(E,0,E.L,[[-.06,y],[0,y+.02],[0,y+.12],[.05,y+.15],[.05,y+.22],[-.1,y+.225]],{m0:0,m1:0});rail(B,E,.03,E.L-.03,y+.22,1.03,-.06,true)}
  {const C=aw(B,RW+.02,-TA,TA,COR-.9,COR+.1,low?5:10,.6);here(B,C,C.L/2);B.bake=true;set(B,MAT.ASHLAR,STL);flat(ctx,[...arc(RW+.02,-TA,TA,8),...arc(RW+1.3,-TA,TA,8).reverse()],COR-.72,-1);set(B,MAT.ASHLAR,STN);B.panel(C,0,C.L,COR-.72,COR);B.bake=false;cornice(B,C,0,C.L,COR,{m0:0,m1:0},.8)}
  // two storeys above the cornice
  const U=aw(B,RW+.3,-TE,TE,COR-.05,TOP,low?8:14,.7),w=U.L;here(B,U,w/2);const uw=[[-6.85,1.1],[0,1.38],[6.85,1.1]],pairs=[-13.35,13.35],O=[];for(const t of pairs)for(const k of[-.43,.43])O.push([U.s(t)+k-.37,U.s(t)+k+.37,UP.map(([a,b],i)=>[a,b,0,i,BRZ]),.14]);for(const[t,hw]of uw)O.push([U.s(t)-hw,U.s(t)+hw,[[53.5,55.6,0,1,BRZ],[56.5,58.6,0,2,BRZ]],.16]);O.sort((a,b)=>a[0]-b[0]);set(B,MAT.ASHLAR,STN);open(B,U,0,w,COR-.05,TOP-.15,O);
  for(const[t,hw]of uw){const c=U.s(t);set(B,MAT.BRICK,BRK);B.panel(U,c-hw,c+hw,55.62,56.48,.015);set(B,MAT.PLAIN,BRZ);if(!low)for(const q of[-hw,-hw*.5,hw*.5,hw])B.box(U,c+q-.04,c+q+.04,53.5,58.6,-.14,.03,'flr');awning(B,U,c-hw-.1,c+hw+.1,58.92,.85,.62,.22);awning(B,U,c-hw-.1,c+hw+.1,55.98,.85,.62,.22);set(B,MAT.ASHLAR,STN);B.box(U,c-hw-.15,c+hw+.15,53.25,53.42,0,.3,'flrtb');rail(B,U,c-hw-.1,c+hw+.1,53.42,.55,.28)}
  for(const t of[2.45,4.95,8.75])for(const e of[-1,1]){const c=U.s(e*t);set(B,MAT.ASHLAR,STN);B.bake=true;B.box(U,c-.36,c+.36,COR+.05,59.05,0,.09,'flrt');B.bake=false;B.box(U,c-.4,c+.4,58.8,59.08,0,.15,'flrtb');zig(B,U,c-.28,c+.28,COR+.3,58.7,1,.1)}
  set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(U,0,w,[[0,59.1],[.07,59.14],[.07,59.3],[0,59.34]],{m0:1,m1:1});B.mould(U,0,w,[[0,60.0],[.08,60.05],[.12,60.2],[.26,60.3],[.26,60.42],[.04,60.5],[.04,TOP],[-.35,TOP]],{m0:1,m1:1});B.bake=false;zig(B,U,.1,w-.1,59.45,59.92,0,.012);if(!low)for(let i=1;i<24;i++){const c=w*i/24;if(Math.abs(c-w/2)>1)B.box(U,c-.35,c+.35,TOP,TOP+.08,-.3,.05,'flrt')}
  disc(B,U,w/2,TOP+.32,.72,.16);set(B,MAT.ASHLAR,STN);B.box(U,w/2-1,w/2+1,TOP,TOP+.2,-.3,.06,'flrt');
  const f=U.at(w/2,-.8);set(B,MAT.PLAIN,WHT);B.lathe(f[0],f[1],[[.07,TOP-.6],[.05,TOP+5.2],[.09,TOP+5.25],[.09,TOP+5.35],[0,TOP+5.42]],6);flag(ctx,f[0],f[1],TOP+3.3,1.7,3.2,{az:.2});return U}
// carved roundel
function disc(B,F,c,h,r,d){const n=B.low?8:16;set(B,MAT.ASHLAR,STL);const o=B.fv(F,c,h,d+.03,0,0,1,0,0,1);for(let i=0;i<n;i++){const a=i*6.28319/n,b=(i+1)*6.28319/n,p=(t,k,x)=>[c+Math.cos(t)*r*k,h+Math.sin(t)*r*k,x],nn=[Math.cos((a+b)/2),Math.sin((a+b)/2),0];B.q(F,p(a,1,-.1),p(b,1,-.1),p(b,1,d),p(a,1,d),nn,'s');B.q(F,p(a,.72,d),p(a,1,d),p(b,1,d),p(b,.72,d),[0,0,1]);const V=q=>B.fv(F,...q,nn[0]*.3,nn[1]*.3,.9,0,0,.75);B.tri(V(p(a,.72,d-.02)),V(p(b,.72,d-.02)),o);B.q(F,p(b,1,-.1),p(a,1,-.1),p(a,1,d),p(b,1,d),nn.map(v=>-v),'s')}
  // back, so that it reads from the roof
  const k=B.fv(F,c,h,-.1,0,0,-1,0,0,.8);for(let i=0;i<n;i++){const a=i*6.28319/n,b=(i+1)*6.28319/n,V=t=>B.fv(F,c+Math.cos(t)*r,h+Math.sin(t)*r,-.1,0,0,-1,0,0,.8);B.tri(V(b),V(a),k)}}
// -------------------------------------------------------------------- the bowed entrance block, canopy and doors
const bow=t=>1.43-.5*(1-t*t);
function entrance(ctx,g){const{B}=ctx,low=B.low,n=low?6:12,z0=g+.5,pts=Array.from({length:n+1},(_,i)=>{const t=-1+2*i/n;return L(17+10.1*t,bow(t))});
  const back=t=>V0-RW+(RW+1.25)*Math.cos(Math.asin(10.1*t/(RW+1.25))),F=lit(B,[L(6.9,back(-1)),...pts,L(27.1,back(1))],g,PAR,.5),e0=F.L-(F.L),q0=Math.hypot(back(-1)-bow(-1)),W=F.L,m=W/2;here(B,F,m);
  // openings: s measured from the middle. Revolving doors, screens either side, and the long first-floor windows above the canopy
  const S=(a,b,R,d)=>[m+a,m+b,R,d],dw=[z0,27.3],fi=[28.0,30.42];set(B,MAT.ASHLAR,STN);
  B.bake=true;set(B,MAT.ASHLAR,STN);B.bake=false;open(B,F,0,W,g,27.35,[S(-7.9,-4.5,[[z0+.5,27.1,0,1,BRZ]],.3),S(-3.0,3.0,[[z0,27.25,3,2,BRZ]],1.1),S(4.5,7.9,[[z0+.5,27.1,0,3,BRZ]],.3)]);
  set(B,MAT.ASHLAR,STN);open(B,F,0,W,27.35,30.75,[S(-8.3,-5.5,[[...fi,0,4,BRZ]],.3),S(-1.85,1.85,[[...fi,0,5,BRZ]],.3),S(5.5,8.3,[[...fi,0,6,BRZ]],.3)]);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,0,W,30.75,PAR);B.bake=false;
  wave(B,F,0,W,31.2);B.box(F,0,W,PAR-.07,PAR+.03,-.3,.06,'ftb');B.bake=true;bx(B,F,0,W,31.2,PAR-.07,-.3,-.28,'k');B.bake=false;if(!low){set(B,MAT.PLAIN,STD.map(v=>v*.7));for(let i=1;i<14;i++){const c=W*i/14;B.box(F,c-.012,c+.012,31.48,PAR-.08,0,.006,'f')}}
  for(const c of[-7.1,-3.6,3.6,7.1])loz(B,F,m+c,30.66,.2);
  flat(ctx,[...pts,L(27.1,back(1)),...arc(RW+1.3,11.6,-11.6,8),L(6.9,back(-1))],31.25,1);
  const t=ctx.txt?.('The Dorchester','serif');if(t)sign(B,F,m-3.25,m+4.1,31.2,32.5,.09,t,[34,34,36]);
  // doors: bronze leaves and two revolving drums in a dark, gilt-lined recess
  set(B,MAT.PLAIN,[24,22,22]);for(const c of[-1.45,1.45]){const q=F.at(m+c,-.75);B.lathe(q[0],q[1],[[1.1,z0],[1.1,z0+.08],[1.08,z0+.1]],low?8:14);for(let i=0;i<(low?6:12);i++){const a=i*6.28319/(low?6:12),x=q[0]+Math.cos(a)*1.06,y=q[1]+Math.sin(a)*1.06;set(B,MAT.PLAIN,i%3?[40,34,30]:[170,140,80]);B.lathe(x,y,[[.03,z0],[.03,26.6]],4)}set(B,MAT.PLAIN,[30,26,24]);B.lathe(q[0],q[1],[[1.14,26.5],[1.14,27.2]],low?8:14)}
  set(B,MAT.PLAIN,[186,150,84]);for(const c of[-2.85,2.85])B.box(F,m+c-.05,m+c+.05,z0,27.2,-.3,-.05,'flr');B.box(F,m-2.9,m+2.9,27.1,27.2,-.3,-.05,'fb');
  // steps the width of the doors
  for(let i=0;i<3;i++){const d=1.5-.38*i;set(B,MAT.YORK,[150,148,142]);B.box(F,m-4.2,m+4.2,g-.2,z0-.5+.5*(i+1)/3,-.2,d,'flrt')}
  // canopy
  const a0=4.1,a1=29,nc=low?6:14,cv=x=>-2.45-.25*Math.cos((x-16.5)/12.5*1.57),C=Array.from({length:nc+1},(_,i)=>{const x=a0+(a1-a0)*i/nc;return L(x,cv(x))}),y0=27.2,y1=27.74;
  const bk=x=>{const q=(x-17)/(RW+.1);return V0-RW+(RW+.1)*Math.cos(Math.asin(q))},X=lit(B,[L(a0,bk(a0)),...C,L(a1,bk(a1))],y0,y1,.5),XW=X.L;here(B,X,XW/2);const ring2=[...C,...Array.from({length:nc+1},(_,i)=>{const x=a1-(a1-a0)*i/nc;return L(x,bk(x))})];
  B.bake=true;set(B,MAT.PLAIN,WHT);B.panel(X,0,XW,y0,y1);set(B,MAT.LEAD,[104,104,100]);flat(ctx,ring2,y1,1);set(B,MAT.PLAIN,[232,230,222]);flat(ctx,ring2,y0,-1);B.bake=false;
  set(B,MAT.PLAIN,BRZ);B.box(X,0,XW,y1-.1,y1+.03,0,.07,'ftb');{const p=.46,k=Math.round(XW/p),w=XW/k;for(let i=0;i<k;i++){const s=i*w;if(low){B.panel(X,s+w*.12,s+w*.88,y0+.14,y0+.25,.012);continue}
      // fretwork: a dark scallop, a drop beneath it and a row of teeth above
      const M=4;for(let j=0;j<M;j++){const u=j/M*Math.PI,v=(j+1)/M*Math.PI,x=t=>s+w*t/Math.PI,y=t=>y0+.17+.13*Math.sin(t);B.q(X,[x(u),y(u)-.075,.012],[x(v),y(v)-.075,.012],[x(v),y(v)+.02,.012],[x(u),y(u)+.02,.012],[0,0,1])}
      B.q(X,[s+w*.5-.03,y0+.12,.012],[s+w*.5,y0+.06,.012],[s+w*.5+.03,y0+.12,.012],[s+w*.5,y0+.19,.012],[0,0,1]);for(let j=0;j<3;j++){const c=s+w*(j+.5)/3,A=B.fv(X,c-.055,y1-.1,.012,0,0,1,0,0,1),E=B.fv(X,c+.055,y1-.1,.012,0,0,1,0,0,1),G=B.fv(X,c,y1-.19,.012,0,0,1,0,0,1);B.tri(A,G,E)}}B.box(X,0,XW,y0,y0+.035,0,.03,low?'f':'ftb')}
  // lit coffers under it
  for(let i=0;i<(low?6:13);i++)for(let j=0;j<2;j++){const x=a0+1+(a1-a0-2)*(i+.5)/(low?6:13),v0=cv(x)+.35+j*1.75,q=[L(x-.65,v0),L(x+.65,v0),L(x+.65,v0+1.3),L(x-.65,v0+1.3)];if(v0+1.3>bk(x)-.3)continue;set(B,MAT.PLAIN,[255,246,222]);B.emis=ctx.opt?.bake?0:70;flat(ctx,q,y0-.012,-1);B.emis=0}
  for(let i=0;i<5;i++){const q=L(6.5+i*5.2,-.5);ctx.glow.push([q[0],q[1],26.6,.9])}
  const H=bare(C);here(B,H,H.L/2);hedge(B,H,.25,H.L-.25,28.0,1.05,-.95,-.12);rail(B,H,.1,H.L-.1,y1,1.0,-1.02);
  for(let i=0;i<pts.length-1;i++)ctx.colliders.push(['w',...pts[i],...pts[i+1]])}
// -------------------------------------------------------------------- the long sides
// bays of bronze windows alternate with pairs of casements; above the cornice two more storeys
function side(ctx,a,b,g,o){const{B}=ctx,low=B.low,F=lit(B,[a,b],g,TOP,.9),W=F.L,n=o.n,w=W/n,bays=[],cols=[];for(let i=0;i<n;i++){const c=(i+.5)*w;(o.bay(i)?bays:cols).push(o.bay(i)&&i===0?Math.min(c,2.05):o.bay(i)&&i===n-1?Math.max(c,W-2.05):c)}
  const pr=cols.flatMap(c=>[c-.5,c+.5]),lo=[ROWS[0].map((v,i)=>v-(i?0:.1)),...ROWS.slice(1)],cut=[0];while(W-cut.at(-1)>55)cut.push(cut.at(-1)+Math.round(36/w)*w);cut.push(W);
  for(let k=0;k<cut.length-1;k++){here(B,F,(cut[k]+cut[k+1])/2);set(B,MAT.ASHLAR,STN);front(B,F,cut[k],cut[k+1],31.9,COR,pr,lo,{w:.76,dp:.16,pane:pane(B,F)});set(B,MAT.ASHLAR,STN);front(B,F,cut[k],cut[k+1],COR,TOP-.15,[...pr,...bays.flatMap(c=>[c-.9,c,c+.9])].sort((p,q)=>p-q),UP,{w:.76,dp:.14,pane:pane(B,F)});
    set(B,MAT.ASHLAR,STN);const O=[];for(const c of[...cols,...bays].sort((p,q)=>p-q))if(c>cut[k]&&c<cut[k+1])O.push([c-1.15-cut[k]*0,c+1.15,[[g+1.1,g+4.0,0,c|0,BRZ],[28.0,30.4,0,c*3|0,BRZ]],.3]);open(B,F,cut[k],cut[k+1],g,31.9,O)}
  here(B,F,W/2);wave(B,F,0,W,31);cornice(B,F,0,W,COR,{m0:1,m1:o.m1??1});set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(F,0,W,[[0,60.0],[.08,60.05],[.12,60.2],[.26,60.3],[.26,60.42],[.04,60.5],[.04,TOP],[-.35,TOP]],{m0:1,m1:o.m1??1});B.bake=false;zig(B,F,.1,W-.1,59.45,59.92,0,.012);
  set(B,MAT.GRANITE,[92,88,84]);B.box(F,0,W,g,g+.7,0,.06,'ft');
  const six=Array.from({length:6},(_,i)=>[32.1+i*FP,34.3+i*FP]);
  // the stack at the corner of the front stands further out and runs on past the cornice
  for(const c of bays){const k=o.end==='b'?c>W-2.5:c<2.5;k?bay(ctx,F,o.end==='b'?W-1.8:1.8,3.4,31.55,COR-.5,six,1.6,.36):bay(ctx,F,c,3.1,31.55,COR-.6,six)}
  for(const c of o.balc?cols:[])for(let i=1;i<6;i+=1){const y=B0+(i-1)*FP+.2;if(i>4)continue;set(B,MAT.ASHLAR,STL);here(B,F,c);B.box(F,c-1.35,c+1.35,y-.18,y,0,.75,'flrtb');rail(B,F,c-1.3,c+1.3,y,1.0,.72);if(o.awn)awning(B,F,c-1.05,c+1.05,y+3.05,.7,.5,.22)}
  ctx.colliders.push(['w',...F.p[0],...F.p[1]]);return F}
// -------------------------------------------------------------------- forecourt
function globe(ctx,x,y){const{B,GH}=ctx,low=B.low,g=GH(x,y),r=2.1,cz=g+2.75;B.sel(x,y,'hi');set(B,MAT.GRANITE,[60,58,56]);B.lathe(x,y,[[1.5,g-.1],[1.5,g+.3],[1.3,g+.34],[.7,g+.5],[.6,g+.8]],low?10:20);
  // the seas are polished dark bronze; the continents stand proud of them as a rough crust with torn edges
  const no=(a,b)=>Math.sin(a*3.1+b*1.7)*Math.cos(b*2.9-a*.9),f=(x,y,z)=>no(x*1.1+.4,y*1.3+z)+.55*no(y*2.3-z*1.6,z*2.1+x)+.3*no(x*4.7+z*3,y*5.1-x*2),k01=v=>v<0?0:v>1?1:v*v*(3-2*v),lnd=n=>k01((f(...n)+.09*Math.sin(n[0]*31+n[2]*13)*Math.cos(n[1]*27-n[2]*19)-.13)/.07),bmp=n=>Math.sin(n[0]*23+n[2]*17)*Math.cos(n[1]*29+n[2]*11)+.6*Math.sin(n[1]*47-n[2]*41+n[0]*13);
  const N=low?24:112,M=low?13:54,G=[];for(let j=0;j<=M;j++){const r=[];for(let i=0;i<=N;i++){const a=(i%N)/N*6.28319,b=-1.5708+j/M*3.14159,c=Math.cos(b),n=[c*Math.cos(a),c*Math.sin(a),Math.sin(b)],l=lnd(n);r.push([n,l,1+l*(.04+.012*bmp(n))])}G.push(r)}
  // normals from the crusted skin itself
  const at3=(i,j)=>{const[n,,k]=G[Math.max(0,Math.min(M,j))][(i+N)%N];return n.map(v=>v*k)},V=(i,j)=>{const[n,l,k]=G[j][i],a=at3(i+1,j),b=at3(i-1,j),c=at3(i,j+1),d=at3(i,j-1),u=a.map((v,q)=>v-b[q]),w=c.map((v,q)=>v-d[q]);let m=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],q=Math.hypot(...m);m=q<1e-6||low?n:m.map(v=>v/q);const t=bmp(n)*9;B.c=[24+(30+t)*l,27+(25+t)*l,21+(29+t)*l];return B.v(x+n[0]*r*k,y+n[1]*r*k,cz+n[2]*r*k,...m,n[0],n[2],1/2048,1/2048,1-.45*Math.sin(l*3.1416))};
  B.m=MAT.PLAIN;const I=G.map((q,j)=>q.map((_,i)=>V(i,j)));for(let j=0;j<M;j++)for(let i=0;i<N;i++){B.tri(I[j][i],I[j][i+1],I[j+1][i+1]);B.tri(I[j][i],I[j+1][i+1],I[j+1][i])}ctx.colliders.push([x,y,2.3])}
function fountain(ctx,x,y,g){const{B}=ctx,low=B.low,n=low?14:32;B.sel(x,y,'hi');set(B,MAT.GRANITE,[96,92,86]);B.lathe(x,y,[[2.9,g-.2],[2.9,g+.42],[2.55,g+.42],[2.55,g+.2]],n);set(B,MAT.PLAIN,[26,34,36]);B.lathe(x,y,[[2.56,g+.22],[0,g+.22]],n);
  set(B,MAT.ASHLAR,[168,158,140]);B.lathe(x,y,[[.95,g+.2],[.95,g+.48],[1.02,g+.52],[1.02,g+.6],[.9,g+.66],[1.1,g+.86],[1.45,g+1.06],[1.72,g+1.16],[1.8,g+1.2],[1.8,g+1.27],[1.72,g+1.3],[1.64,g+1.27]],n);set(B,MAT.PLAIN,[60,74,74]);B.lathe(x,y,[[1.65,g+1.26],[0,g+1.265]],n);set(B,MAT.PLAIN,[120,96,70]);B.lathe(x,y,[[.3,g+1.2],[.26,g+1.38],[.12,g+1.46],[.05,g+1.5]],low?6:10);
  set(B,MAT.PLAIN,[216,228,232]);B.lathe(x,y,[[.035,g+1.46],[.06,g+1.8],[.02,g+2.1]],5);if(!low)for(let i=0;i<8;i++){const a=i*.7854,q=[x+Math.cos(a)*1.79,y+Math.sin(a)*1.79];B.lathe(q[0],q[1],[[.01,g+1.2],[.018,g+.25]],4)}ctx.colliders.push([x,y,3])}
// the drive under the canopy: granite setts laid on the map's ground
function drive(ctx){const{B,GH}=ctx,st=ctx.B.low?4:2;for(let u=2;u<34;u+=st)for(let v=-12;v<1.2;v+=st){const q=[[u,v],[u+st,v],[u+st,v+st],[u,v+st]].map(p=>L(...p));B.sel(...q[0],'base');set(B,MAT.SETT,[150,150,148]);const a=q.map(p=>B.v(p[0],p[1],GH(...p)+.035,0,0,1,p[0],p[1],1/2048,1/2048,1));B.tri(a[0],a[1],a[2]);B.tri(a[0],a[2],a[3])}}
const ISL=[[6.5,-9.6],[10.5,-12.3],[15,-12.9],[20.5,-12.7],[25,-10.8],[28.6,-12.6],[28.4,-17],[26.8,-23],[24,-28.5],[19.5,-29.5],[15,-29.3],[11.4,-25.5],[8.2,-18.5],[6,-12.6]];
function garden(ctx){const{B,GH}=ctx,low=B.low,p=ISL.map(q=>L(...q)).reverse();const ccw=ring(p).reduce((s,[a,b])=>s+a[0]*b[1]-b[0]*a[1],0)>0?p:[...p].reverse();B.sel(...L(17,-22),'hi');
  // kerb of stone, hedge inside it, lawn in the middle following the ground
  ring(ccw).forEach(([a,b],i)=>{const F=bare([a,b]),g=Math.min(GH(...a),GH(...b)),hi=Math.max(GH(...a),GH(...b));set(B,MAT.ASHLAR,[196,188,170]);bx(B,F,0,F.L,g-.3,hi+.34,-.38,0,'ftk');const q=F.at(F.L/2,0),d=[(q[0]-L(17,-22)[0]),(q[1]-L(17,-22)[1])];hedge(B,F,.35,F.L-.35,hi+.3,.5,-1.25,-.42,i%3===0?[240,238,232]:i%3===1?[206,92,124]:[238,196,48],.5);ctx.colliders.push(['w',...a,...b])});
  const c=L(17,-22),top=Math.max(...ccw.map(q=>GH(...q)))+.3;set(B,MAT.GRASS,[86,116,56]);const C=(q)=>B.v(q[0],q[1],Math.max(GH(...q)+.2,top-.15),0,0,1,q[0]*.5,q[1]*.5,1/2048,1/2048,1),inn=ccw.map(q=>{const k=1.05/Math.hypot(c[0]-q[0],c[1]-q[1]);return[q[0]+(c[0]-q[0])*k,q[1]+(c[1]-q[1])*k]});B.sel(...c,'hi');const m=C(c);for(let i=0;i<inn.length;i++)B.tri(C(inn[i]),C(inn[(i+1)%inn.length]),m)}
// -------------------------------------------------------------------- whole
const WEST=[-2120.14,-245.7],SW=P(RW+.28,-TE),SE=P(RW+.28,TE),DN=[[-2024.92,-253.08],[-2022.64,-243.52],[-2033.58,-242.25],[-2036.2,-233.64],[-2039.8,-222.93],[-2058.36,-228.22],[-2099.43,-237.76],[-2105.57,-239.24],[-2107.31,-236.71],[-2118.03,-244.22]];
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(b.i===11467||b.o===11467)b.hero='dorchester';const OUT=[L(3,-3.4),L(31,-3.4),SE,...DN,WEST,SW],isl=ISL.map(q=>L(...q)),gl=L(9.4,-9.2),I=ctx.inst,keep=D.pt?.tree;
  clear(ctx,(x,y)=>inPoly(OUT,x,y)||Math.hypot(x-gl[0],y-gl[1])<3);for(const n in I)if(Array.isArray(I[n])&&n!=='tree')I[n]=I[n].filter(q=>!Array.isArray(q)||!inPoly(isl,q[0],q[1]))}
export function build(ctx){const{B,GH}=ctx;ctx.glow||=[];B.flag=0;B.emis=0;B.ao=1;B.p2=0;const low=B.low,gf=Math.min(GH(...L(6,1)),GH(...L(17,0)),GH(...L(28,1)));
  concave(ctx,22.2);entrance(ctx,gf);
  side(ctx,WEST,SW,22.1,{n:13,bay:i=>i%3===0,balc:true,awn:true,end:'b'});side(ctx,SE,DN[0],22.4,{n:9,bay:i=>i%3===0,balc:false});
  // the back: plain walls, windows only where no neighbour stands against them
  const bk=[DN[0],...DN.slice(1),WEST];for(let i=0;i<bk.length-1;i++){const F=lit(B,[bk[i],bk[i+1]],22.3,TOP,1),W=F.L;here(B,F,W/2);const blank=i===5||i>6,cols=blank?[]:Array.from({length:Math.max(0,Math.floor((W-1.2)/2.7))},(_,k,n=Math.floor((W-1.2)/2.7))=>W*(k+.5)/n);set(B,MAT.ASHLAR,STL);B.bake=true;B.panel(F,0,W,22.3,31.9);B.bake=false;front(B,F,0,W,31.9,TOP,cols,[...ROWS,...UP],{w:.9,dp:.14,pane:pane(B,F)});set(B,MAT.ASHLAR,STD);B.box(F,0,W,TOP-.15,TOP+.02,-.35,.06,'ftb');ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
  // roof, with the service storey set well back
  const roof=[...arc(RW+.3,-TE,TE,8),...DN,WEST];B.sel(-2066,-264,'hero');B.bake=true;set(B,MAT.ASPHALT,[134,130,122]);flat(ctx,roof,TOP-.5,1);set(B,MAT.ASHLAR,STD);for(const[a,b]of ring(roof)){const I=bare([b,a]);B.panel(I,0,I.L,TOP-.5,TOP+.01,.34)}set(B,MAT.ASPHALT,[134,130,122]);const X=(u,v)=>L(u,v);
  const box=(p,h0,h1,c=STL)=>{set(B,MAT.ASHLAR,c);for(const[a,b]of ring(p)){const F=bare([a,b]);B.panel(F,0,F.L,h0,h1)}set(B,MAT.ASPHALT,[126,122,116]);flat(ctx,p,h1,1)};
  const c=[-2066,-264],sh=(q,k)=>[c[0]+(q[0]-c[0])*k,c[1]+(q[1]-c[1])*k];box([sh(SW,.72),sh(SE,.72),sh(DN[0],.7),sh(DN[4],.66),sh(DN[5],.6),sh(WEST,.72)],TOP-.5,TOP+2.9);box([sh(SW,.3),sh(SE,.3),sh(DN[4],.34),sh(WEST,.38)],TOP+2.9,TOP+5,STD);B.bake=false;
  const gl=L(9.4,-9.2),fo=L(20.5,-22.5);drive(ctx);garden(ctx);globe(ctx,...gl);fountain(ctx,...fo,Math.max(GH(...fo)+.2,Math.max(...ISL.map(q=>GH(...L(...q))))+.15)-.06);
  // clipped bays in tubs by the steps
  for(const u of[11.5,22.5])for(const v of[-.6]){const q=L(u,v),h=GH(...q);B.sel(...q,'hi');set(B,MAT.PLAIN,[46,44,44]);B.lathe(q[0],q[1],[[.34,h],[.4,h+.55],[.34,h+.55]],low?6:10);set(B,MAT.GRASS,[56,80,42]);B.lathe(q[0],q[1],[[.38,h+.5],[.42,h+.8],[.25,h+1.7],[.06,h+2.3],[0,h+2.35]],low?6:10);ctx.colliders.push([q[0],q[1],.45])}
  B.bake=false;B.flag=0;B.emis=0}
