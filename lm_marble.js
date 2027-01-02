// Marble Arch (John Nash, 1827, moved here in 1851) and, at Brook Gate, David Backhouse's Animals in War memorial (2004).
// The arch: every level and width was solved together from five photographs (north, south and the narrow east end) and pinned to the survey;
// heights are metres above the paving, x runs east along the arch and n north from its middle.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{sign}from'./facade.js?v=9e65f2b7';
import{corinthian,lump}from'./orders.js?v=9e65f2b7';
import{ring,disc}from'./stmartin.js?v=9e65f2b7';
const D2=Math.PI/180,set=(B,m,c)=>{B.m=m;B.c=c},add=(p,g)=>p.map(q=>[q[0],q[1]+g]);
const MB=[222,221,219],MD=[206,204,200],IRON=[22,23,25],GLOW=[150,150,140];
export const AT=[-2517.86,376.48],A0=11.65*D2,EX=[Math.cos(A0),Math.sin(A0)],NX=[-Math.sin(A0),Math.cos(A0)],W2=(x,n)=>[AT[0]+EX[0]*x+NX[0]*n,AT[1]+EX[1]*x+NX[1]*n];
const XE=8.63,WN=3.04,X1=3.24,X2=7.75,AX=4.06,RC=.37,RB=.32,PD=.53,MH=2.355,MS=6.25,SH=1.35,SX=5.48,SS=3.89,ARC=9.68,STR=5.87;
// white Carrara marble: pale, with soot in the hollows
export const LOOK=[[.88,.85,.81,1],[.92,.89,.84,.6],1,80];
const LK=[[.86,.83,.79,1],[.92,.89,.84,.6],1,170]; // the carvings: soot has settled deeper here
const HD=Math.atan2(NX[0],NX[1])/D2; // compass heading of north side
export function plan(ctx){const{D}=ctx;for(const b of D.b)if((b.i===9422||b.o===9422)){b.hero='marble'; // the survey leaves the ground open under the arch: carry the forecourt's stone through
    const g=D.g,P=b.p,n0=g.v.length/3,pts=[];for(let i=0;i<P.length;i+=2){g.v.push(P[i],P[i+1],0);pts.push([P[i]/100,P[i+1]/100])}for(const t of ctx.triF(pts,[]))g.i.push(...(Array.isArray(t)?t:[t]).map(k=>n0+k))}
  const near=(x,y,r)=>Math.hypot(x-AT[0],y-AT[1])<r;for(const k of['person','bench','signal','bin','lamp'])if(ctx.inst[k])ctx.inst[k]=ctx.inst[k].filter(q=>!near(q[0],q[1],k==='person'?9:7));
  D.gates=(D.gates||[]).filter(g=>!near(g[0],g[1],12));
  // no tree stands so close that its crown hangs over the attic
  {const k=D.pt.tree.map(t=>!near(t[0],t[1],18));D.pt.tree=D.pt.tree.filter((_,i)=>k[i]);D.th=D.th.filter((_,i)=>k[i])}}
export function build(ctx){arch(ctx)}
// the two stand in different pieces of the city
export const warAnimals={plan:ctx=>animalsPlan(ctx),build:ctx=>animals(ctx)};
// a closed walk round the building, corners turned with true mitres; f(F,len,m0,m1,i) draws one straight run
function walk(P,f){const n=P.length,Q=P.map(p=>W2(...p)),t=i=>{const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n];return Math.sign((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))};for(let i=0;i<n;i++){const F=new Frame([Q[i],Q[(i+1)%n]]);F.R=null;f(F,F.L,t(i),t((i+1)%n),i)}}
// outline of a storey: the block with a projection of half width h standing out to f in front of each column
const plate=(xe,wn,h,f)=>{const o=[[-xe,-wn]];for(const x of[-X2,-X1,X1,X2])o.push([x-h,-wn],[x-h,-f],[x+h,-f],[x+h,-wn]);o.push([xe,-wn],[xe,wn]);for(const x of[X2,X1,-X1,-X2])o.push([x+h,wn],[x+h,f],[x-h,f],[x-h,wn]);o.push([-xe,wn]);return o};
const band=(B,P,prof)=>walk(P,(F,L,a,b)=>B.mould(F,0,L,prof,{m0:a,m1:b}));
// half-round opening between two heights of wall
function round(B,F,c,w,sp,r1,n,crown=0){for(let i=0;i<n;i++){const t=Math.PI*(1-i/n),u=Math.PI*(1-(i+1)/n),p=[c+Math.cos(t)*w,sp+Math.sin(t)*w],q=[c+Math.cos(u)*w,sp+Math.sin(u)*w];B.q(F,[p[0],p[1],0],[q[0],q[1],0],[q[0],r1,0],[p[0],r1,0],[0,0,1])}}
// a moulding bent round an arch: profile of [radius beyond the opening, projection]
function archivolt(B,F,c,w,sp,prof,n){for(let i=0;i<n;i++){const t=Math.PI*(1-i/n),u=Math.PI*(1-(i+1)/n),m=(t+u)/2;for(let j=0;j<prof.length-1;j++){const[r0,d0]=prof[j],[r1,d1]=prof[j+1],l=Math.hypot(r1-r0,d1-d0)||1,nr=-(d1-d0)/l,nd=(r1-r0)/l,P=(v,r,d)=>[c+Math.cos(v)*(w+r),sp+Math.sin(v)*(w+r),d];B.q(F,P(t,r0,d0),P(u,r0,d0),P(u,r1,d1),P(t,r1,d1),[Math.cos(m)*nr,Math.sin(m)*nr,nd],nd>.7?'f':'s',nd>.7?null:nr<0?[.8,.8,.8,.8]:[.75,.75,.75,.75])}}}
// flutes on a flat face
function flutes(B,F,a,z,h0,h1,d,n){const q=(z-a)/n,e=q*.17;for(let i=0;i<n;i++){const x=a+i*q,g=q*.30,k=.45;B.q(F,[x,h0,d],[x+e,h0,d],[x+e,h1,d],[x,h1,d],[0,0,1]);B.q(F,[x+q-e,h0,d],[x+q,h0,d],[x+q,h1,d],[x+q-e,h1,d],[0,0,1]);const c=x+q/2,w=q*.14;
    B.q(F,[x+e,h0,d],[c-w,h0,d-g],[c-w,h1,d-g],[x+e,h1,d],[.72,0,.69],'f',[.9,.6,.6,.9]);B.q(F,[c-w,h0,d-g],[c+w,h0,d-g],[c+w,h1,d-g],[c-w,h1,d-g],[0,0,1],'f',[.6,.6,.6,.6]);B.q(F,[c+w,h0,d-g],[x+q-e,h0,d],[x+q-e,h1,d],[c+w,h1,d-g],[-.72,0,.69],'f',[.6,.9,.9,.6])}}
function shaft(B,x,y,r0,r1,y0,y1,rot){const N=24,low=B.low,K=low?3:5,hs=low?[0,.4,1]:[0,.3,.55,.8,1],rows=[],off=[-.36,-.24,0,.24,.36],dp=[1,.94,.905,.94,1],tl=[.0,.75,0,-.75,0];
  if(low){B.lathe(x,y,hs.map(t=>[r0-(r0-r1)*t**1.7,y0+(y1-y0)*t]),18,{ur:r0});return}
  for(const t of hs){const R=r0-(r0-r1)*Math.pow(t,1.8),h=y0+(y1-y0)*t,row=[];for(let i=0;i<=N*K;i++){const k=i%K,f=Math.floor(i/K),a=rot+(f+off[k])*Math.PI*2/N,c=Math.cos(a),s=Math.sin(a),g=R*dp[k],l=1/Math.hypot(1,tl[k]);row.push(B.v(x+c*g,y+s*g,h,(c+s*tl[k])*l,(s-c*tl[k])*l,0,a*R,h,1/2048,1/2048,[1,.72,.55,.72,1][k]))}rows.push(row)}
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<N*K;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],e=rows[j+1][i];B.tri(a,b,c);B.tri(a,c,e)}}
const BASE=(r,h)=>[[r*1.36,h],[r*1.40,h+.05],[r*1.38,h+.10],[r*1.33,h+.13],[r*1.27,h+.135],[r*1.15,h+.17],[r*1.13,h+.21],[r*1.19,h+.225],[r*1.25,h+.24],[r*1.26,h+.275],[r*1.21,h+.30],[r*1.10,h+.31],[r*1.08,h+.335],[r*1.0,h+.37]];
function arch(ctx){const{B,triF}=ctx,G=ctx.GH(...AT)-.02,low=B.low,g=h=>G+h,S=(p)=>add(p,G);B.flag=0;B.emis=0;B.R=null;B.ao=1;B.sel(...AT,'hero');B.bake=true;set(B,MAT.ASHLAR,MB);
  const face=n=>{const a=W2(-XE*n,-WN*n),b=W2(XE*n,-WN*n),F=new Frame([a,b]);F.R=null;return F}; // n=1 south, -1 north; s=XE+u, u to the viewer's right
  const SF=face(1),NF=face(-1),N1=low?16:36,N2=low?12:24,flat=(P,h,up)=>B.poly(P.map(p=>W2(...p)),[],g(h),up,triF);
  for(const F of[SF,NF]){const s=u=>XE+u;
    // piers and spandrels
    for(const[a,b]of[[-XE,-SX-SH],[-SX+SH,-MH],[MH,SX-SH],[SX+SH,XE]])B.panel(F,s(a),s(b),g(-.5),g(a===-XE||b===XE?SS:SS));
    B.panel(F,s(-SX+SH),s(-MH),g(SS),g(MS));B.panel(F,s(MH),s(SX-SH),g(SS),g(MS));B.panel(F,s(-SX+SH),s(-MH),g(MS),g(ARC));B.panel(F,s(MH),s(SX-SH),g(MS),g(ARC));round(B,F,s(0),MH,g(MS),g(ARC),N1);
    for(const e of[-1,1]){const c=s(e*SX);round(B,F,c,SH,g(SS),g(STR),N2);B.panel(F,e<0?s(-XE):c+SH,e<0?c-SH:s(XE),g(SS),g(ARC));
      // the framed picture above: three steps back into the wall
      const R=[[1.293,6.70,9.24,.04],[1.03,6.94,9.0,.21],[.86,7.17,8.79,.36]];B.panel(F,c-SH,c+SH,g(STR),g(6.70));B.panel(F,c-SH,c+SH,g(9.24),g(ARC));B.panel(F,c-SH,c-1.293,g(6.70),g(9.24));B.panel(F,c+1.293,c+SH,g(6.70),g(9.24));let d=0;
      R.forEach(([w,y0,y1,q],i)=>{const a=c-w,z=c+w,Y0=g(y0),Y1=g(y1);B.q(F,[a,Y0,-d],[a,Y0,-q],[a,Y1,-q],[a,Y1,-d],[1,0,0],'s',[.8,.6,.6,.8]);B.q(F,[z,Y0,-d],[z,Y0,-q],[z,Y1,-q],[z,Y1,-d],[-1,0,0],'s',[.8,.6,.6,.8]);B.q(F,[a,Y0,-d],[z,Y0,-d],[z,Y0,-q],[a,Y0,-q],[0,1,0],'t',[1,1,.7,.7]);B.q(F,[a,Y1,-d],[z,Y1,-d],[z,Y1,-q],[a,Y1,-q],[0,-1,0],'t',[.6,.6,.4,.4]);d=q;
        const n=R[i+1];if(n){B.panel(F,a,c-n[0],Y0,Y1,-q);B.panel(F,c+n[0],z,Y0,Y1,-q);B.panel(F,c-n[0],c+n[0],Y0,g(n[1]),-q);B.panel(F,c-n[0],c+n[0],g(n[2]),Y1,-q)}else B.panel(F,a,z,Y0,Y1,-q,[.8,.8,.7,.7])})}}
  // the two narrow ends
  for(const e of[1,-1]){const F=new Frame([W2(e*XE,-e*WN),W2(e*XE,e*WN)]);F.R=null;B.panel(F,0,F.L,g(-.5),g(ARC))}
  // vaults, right through
  for(const[c,w,sp,n]of[[0,MH,MS,N1],[-SX,SH,SS,N2],[SX,SH,SS,N2]]){const A=new Frame([W2(c-w,WN),W2(c-w,-WN)]),Z=new Frame([W2(c+w,-WN),W2(c+w,WN)]);const L=2*WN;
    // walls: these face each other across the passage
    for(const F of[A,Z]){F.R=null;const inn=new Frame([F.p[1],F.p[0]]);inn.R=null;B.q(F,[0,g(-.5),0],[L,g(-.5),0],[L,g(sp),0],[0,g(sp),0],[0,0,-1],'f',[.78,.78,.72,.72]);F.in=inn}
    const T=new Frame([W2(c,-WN),W2(c,WN)]);T.R=null;const K=low?1:4;for(let i=0;i<n;i++){const t=Math.PI*i/n,u=Math.PI*(i+1)/n,m=(t+u)/2,P=(v,s)=>[s,g(sp)+Math.sin(v)*w,Math.cos(v)*w];for(let k=0;k<K;k++){const a=L*k/K,b=L*(k+1)/K,ao=q=>.62+.3*Math.abs(q/WN-1)**2;B.q(T,P(t,a),P(t,b),P(u,b),P(u,a),[0,-Math.sin(m),-Math.cos(m)],'s',[ao(a),ao(b),ao(b),ao(a)])}}}
  for(const[c,w,sp,r]of[[0,MH,MS,.26],[-SX,SH,SS,.16],[SX,SH,SS,.16]]){const F=new Frame([W2(c,-WN),W2(c,WN)]);F.R=null;B.q(F,[0,g(sp+w-.055),-r],[2*WN,g(sp+w-.055),-r],[2*WN,g(sp+w-.055),r],[0,g(sp+w-.055),r],[0,-1,0],'t',[.8,.8,.8,.8]);for(const e of[-1,1])B.q(F,[0,g(sp+w-.055),e*r],[2*WN,g(sp+w-.055),e*r],[2*WN,g(sp+w),e*r],[0,g(sp+w),e*r],[0,0,e],'f',[.7,.7,.6,.6])}
  // entablature: three fasciae, frieze and the bracketed cornice, breaking forward over every column
  const EN=plate(XE,WN,RB,AX+RB);B.bake=true;
  band(B,EN,S([[0,9.68],[0,9.83],[.018,9.835],[.018,9.985],[.036,9.99],[.036,10.10],[.05,10.115],[.09,10.165],[.12,10.18],[.12,10.225],[.02,10.24],[0,10.245],[0,10.72],[.03,10.73],[.06,10.77],[.09,10.785],[.09,10.94],[.285,10.945],[.285,11.025],[.30,11.03],[.315,11.06],[.35,11.095],[.36,11.10],[.36,11.135],[-.04,11.16]]));
  for(const x of[-X2,-X1,X1,X2])for(const e of[-1,1]){const q=[[x-RB,e*WN],[x+RB,e*WN],[x+RB,e*(AX+RB)],[x-RB,e*(AX+RB)]];flat(q,9.68,-1)}
  // attic with its piers
  const AH=.28,AF=3.66,AT2=plate(XE-.07,WN-.07,AH,AF);
  band(B,AT2,S([[.035,11.12],[.035,11.69],[0,11.71],[0,12.43],[.02,12.44],[.03,12.50],[.055,12.53],[.06,12.565],[.075,12.57],[.125,12.63],[.125,12.71],[.14,12.72],[.14,12.77],[-.035,12.80],[-.035,13.09]]));
  B.c=MD;flat(plate(XE-.105,WN-.105,AH-.035,AF-.035),13.09,1);
  set(B,MAT.PLAIN,[128,66,50]);for(const n of[-.05,.62]){const p=W2(XE-1.1,n);B.lathe(p[0],p[1],S([[.13,13.05],[.13,13.3],[.2,13.32],[.23,13.36],[.21,13.46],[.12,13.54],[0,13.57]]),low?8:14)}set(B,MAT.ASHLAR,MB);
  // pedestals
  const PE=plate(XE,WN,PD,AX+PD);
  const foot=[[.13,-.5],[.13,.41],[.10,.425],[.045,.47],[.03,.495],[.03,.515],[0,.53]],cap=[[0,2.0],[.02,2.01],[.03,2.035],[.075,2.075],[.09,2.10],[.13,2.105],[.13,2.20],[.15,2.215],[.15,2.245],[-.3,2.26]];
  const NP=PE.length;walk(PE,(F,L,a,b,i)=>{const p=PE[i],q=PE[(i+1)%NP],wall=Math.abs(p[1])===WN&&p[1]===q[1],end=wall&&Math.abs((p[0]+q[0])/2)>X2;if(!wall||end)B.panel(F,0,L,g(-.5),g(2.02));
    if(!wall){B.mould(F,0,L,S(foot),{m0:a,m1:b});B.mould(F,0,L,S(cap),{m0:a,m1:b})}else if(end){B.mould(F,0,L,S(foot),{m0:a,m1:b});B.mould(F,0,L,S(cap),{m0:a,m1:b})}else{ // the foot runs on to each opening and turns into it
      const cuts=Math.abs((p[0]+q[0])/2)<1?[[0,L/2-MH,a,1],[L/2+MH,L,1,b]]:(()=>{const c=Math.hypot(p[0]-Math.sign(p[0])*SX,0);return[[0,c-SH,a,1],[c+SH,L,1,b]]})();for(const[u,v,m,n]of cuts)B.mould(F,u,v,S(foot),{m0:m,m1:n})}});
  for(const x of[-X2,-X1,X1,X2])for(const e of[-1,1])flat([[x-PD,e*WN],[x+PD,e*WN],[x+PD,e*(AX+PD)],[x-PD,e*(AX+PD)]],2.25,1);
  // inside the passages: the foot and the impost run right through
  for(const[c,w]of[[0,MH],[-SX,SH],[SX,SH]])for(const e of[-1,1]){const F=e>0?new Frame([W2(c+w,WN),W2(c+w,-WN)]):new Frame([W2(c-w,-WN),W2(c-w,WN)]);F.R=null;const big=w===MH,t=big?6.35:3.90;B.mould(F,0,F.L,S(foot),{m0:1,m1:1});B.mould(F,0,F.L,S(imp(t,big?.52:.40)),{m0:1,m1:1})}
  for(const F of[SF,NF]){const s=u=>XE+u;for(const e of[-1,1]){const X=(a,b)=>e<0?[s(-b),s(-a)]:[s(a),s(b)],m=o=>({m0:o?1:0,m1:o?0:1});
      {const[a,b]=X(MH,X1-RB);B.mould(F,a,b,S(imp(6.35,.52)),e<0?{m0:0,m1:1}:{m0:1,m1:0})}{const[a,b]=X(X1+RB,SX-SH);B.mould(F,a,b,S(imp(3.9,.4)),e<0?{m0:1,m1:0}:{m0:0,m1:1})}{const[a,b]=X(SX+SH,X2-RB);B.mould(F,a,b,S(imp(3.9,.4)),e<0?{m0:0,m1:1}:{m0:1,m1:0})}
      // string course under the pictures
      {const[a,b]=X(X1+RB,X2-RB);B.mould(F,a,b,S([[0,5.86],[.025,5.87],[.025,5.975],[.045,5.98],[.045,6.07],[.06,6.08],[.075,6.11],[.075,6.135],[.11,6.15],[.13,6.18],[.13,6.235],[.15,6.245],[.15,6.28],[0,6.31]]),{m0:0,m1:0})}
      archivolt(B,F,s(e*SX),SH,g(SS),[[0,0],[0,.03],[.13,.03],[.135,.045],[.25,.045],[.262,.06],[.29,.08],[.33,.085],[.355,.075],[.36,0]],N2)}
    archivolt(B,F,s(0),MH,g(MS),[[0,0],[0,.035],[.15,.035],[.155,.055],[.29,.055],[.30,.07],[.335,.095],[.38,.10],[.405,.09],[.41,0]],N1);
    for(const e of[-1,1])for(const[x,w]of[[X1,RB],[X2,RB]]){const c=s(e*x),d=.27; // fluted pilasters behind the columns
      B.box(F,c-w-.09,c+w+.09,g(2.25),g(2.39),0,d+.09,'flrt');B.mould(F,c-w,c+w,S([[d+.09,2.39],[d+.10,2.44],[d+.085,2.51],[d+.04,2.53],[d+.03,2.585],[d+.055,2.61],[d+.06,2.66],[d+.03,2.68],[d,2.75]]),{m0:1,m1:1});for(const k of[-1,1]){const p=F.at(c+k*w,0),q=F.at(c+k*w,d),E=k<0?new Frame([p.slice(0,2),q.slice(0,2)]):new Frame([q.slice(0,2),p.slice(0,2)]);E.R=null;B.mould(E,0,d,S([[.09,2.39],[.10,2.44],[.085,2.51],[.04,2.53],[.03,2.585],[.055,2.61],[.06,2.66],[.03,2.68],[0,2.75]]),k<0?{m0:0,m1:1}:{m0:1,m1:0});if(low)B.panel(E,0,d,g(2.74),g(8.72));else flutes(B,E,.01,d-.01,g(2.74),g(8.66),0,3)}
      if(low)B.panel(F,c-w,c+w,g(2.74),g(8.72),d);else flutes(B,F,c-w+.01,c+w-.01,g(2.74),g(8.66),d,7);B.box(F,c-w*.93,c+w*.93,g(8.64),g(9.68),0,d-.04,'flr')}}
  // columns
  for(const x of[-X2,-X1,X1,X2])for(const e of[-1,1]){const p=W2(x,e*AX),F=new Frame([W2(x-e*-1,e*AX),W2(x+e*-1,e*AX)]);F.R=null;const c=1;B.box(F,c-RC*1.40,c+RC*1.40,g(2.25),g(2.39),-RC*1.40,RC*1.40,'flrt');B.q(F,[c-RC*1.4,g(2.25),-RC*1.4],[c+RC*1.4,g(2.25),-RC*1.4],[c+RC*1.4,g(2.39),-RC*1.4],[c-RC*1.4,g(2.39),-RC*1.4],[0,0,-1]);B.lathe(p[0],p[1],S(BASE(RC,2.39)),low?14:28,{ur:RC});
    B.bake=false;const M=B.bakeTris;for(let i=0;i<8;i++){const a=i*Math.PI/4,b=(i+1)*Math.PI/4,P=(t,R,h)=>[p[0]+Math.cos(t)*R,g(h),-(p[1]+Math.sin(t)*R)];M.push(...P(a,RC,2.7),...P(b,RC,2.7),...P(b,RB,9.6),...P(a,RC,2.7),...P(b,RB,9.6),...P(a,RB,9.6));if(B.bakeCol)for(let k=0;k<2;k++)B.bakeCol.push(...B.c)}
    shaft(B,p[0],p[1],RC,RB,g(2.76),g(8.66),A0+Math.PI/2);B.bake=true;ctx.colliders.push([p[0],p[1],.72])}
  B.bake=false;
  // brackets under the cornice
  B.sel(...AT,'hi');if(!low)walk(EN,(F,L,a,b,i)=>{const p=EN[i],q=EN[(i+1)%EN.length],n=Math.max(1,Math.round((L+(a>0?.09:-.29)+(b>0?.09:-.29))/.395)),u=a>0?-.09:.29,v=L+(b>0?.09:-.29);if(v-u<.1)return;const st=(v-u)/n;for(let k=0;k<n+(L>6?1:0)*0;k++){const c=u+(k+.5)*st;B.box(F,c-.062,c+.062,g(10.835),g(10.94),.09,.265,'flrb',.85);B.box(F,c-.062,c+.062,g(10.80),g(10.835),.09,.19,'flrb',.7)}});
  sculpture(ctx,G,SF,NF,g,S);gates(ctx,G,g,S);
  for(const[a,z]of[[-XE,-SX-SH],[-SX+SH,-MH],[MH,SX-SH],[SX+SH,XE]]){for(const n of[-1,1])ctx.colliders.push(['w',...W2(a,n*WN),...W2(z,n*WN)]);for(const x of[a,z])ctx.colliders.push(['w',...W2(x,-WN),...W2(x,WN)])}
}
const imp=(t,h)=>[[0,t-h],[.02,t-h+.02],[.02,t-h*.72],[.035,t-h*.70],[.035,t-h*.42],[.05,t-h*.40],[.085,t-h*.24],[.10,t-h*.22],[.10,t-h*.08],[.12,t-h*.06],[.12,t],[0,t+.02]];
function sculpture(ctx,G,SF,NF,g,S){const{B}=ctx,low=B.low;
  // consoles stand on blocks in front of the attic piers
  B.sel(...AT,'hero');B.bake=true;set(B,MAT.ASHLAR,MB);for(const x of[-X2,-X1,X1,X2])for(const e of[-1,1]){const a=W2(x+e*.29,e*3.6),b=W2(x-e*.29,e*3.6),F=new Frame(e>0?[a,b]:[a,b]);F.R=null;const L=F.L;B.box(F,0,L,g(11.12),g(11.60),0,.78,'flr');B.mould(F,0,L,S([[.78,11.59],[.795,11.60],[.795,11.655],[.6,11.66]]),{m0:0,m1:0});B.box(F,0,L,g(11.6),g(11.66),0,.79,'lrt')}B.bake=false;
  const put=(k,x,n,h,hd,look=LOOK,sc=1)=>{const p=W2(x,n);(ctx.statues??=[]).push({k:'marble_'+k,fig:1,x:p[0],y:p[1],h:g(h),hd:HD+hd,s:sc,look})};
  for(const e of[-1,1]){const hd=e>0?0:180;for(const x of[-X2,-X1,X1,X2]){put('cap',x,e*AX,8.70,hd);put('pcap',x,e*WN,8.70,hd);put('console',x,e*3.655,11.65,hd)}
    // the carved pictures, the Victories in the angles of the arches and the heads on the keystones
    put(e>0?'nl':'sl',e*SX,e*(WN-.36),7.17,hd);put(e>0?'nr':'sr',-e*SX,e*(WN-.36),7.17,hd);put(e>0?'vicn':'vics',0,e*WN,8.6,hd,LK);put(e>0?'lion':'god',0,e*(WN+.03),8.6,hd,LK,.93);for(const x of[-SX,SX]){put(e>0?'vicns':'vicss',x,e*WN,5.24,hd,LK,.64);put(e>0?'helm':'god',x,e*(WN+.02),5.24,hd,LK,.58)}
    // laurel wreaths round the three air holes high on each end
    for(const n of[-1.76,0,1.76]){if(!low)put('wreath',e*XE,n,9.12,e*90);const a=W2(e*XE,e*(n-1)),b=W2(e*XE,e*(n+1)),F=new Frame(e>0?[W2(XE,n-1),W2(XE,n+1)]:[W2(-XE,n+1),W2(-XE,n-1)]);F.R=null;B.sel(...AT,'hi');set(B,MAT.PLAIN,[42,42,44]);disc(B,F,1,g(9.12),.355,.012,low?10:20,1);set(B,MAT.ASHLAR,MB);if(low){B.c=[176,173,168];ring(B,F,1,g(9.12),.35,.49,0,.07,12);B.c=MB}}}
}
// ironwork drawn from both sides
function two(F,fn){fn(F,s=>s,1);const R=new Frame([F.p[1],F.p[0]]);R.R=null;fn(R,s=>F.L-s,-1)}
const bar=(B,F,a,b,h0,h1,t,e='flrtb')=>two(F,(S,m)=>{const p=m(a),q=m(b);B.box(S,Math.min(p,q),Math.max(p,q),h0,h1,0,t,S===F?e:'f')});
const shape=(B,F,P,t,triF)=>two(F,(S,m,k)=>{const Q=P.map(p=>[m(p[0]),p[1]]),id=Q.map(p=>B.fv(S,p[0],p[1],t,0,0,1,p[0],p[1],1)),T=triF(P,[]).flat();for(let i=0;i<T.length;i+=3)k*ar(P)>0?B.tri(id[T[i]],id[T[i+1]],id[T[i+2]]):B.tri(id[T[i]],id[T[i+2]],id[T[i+1]])});
const ar=P=>{let a=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length];a+=p[0]*q[1]-p[1]*q[0]});return a};
const LION=[[-.40,-.17],[-.30,-.17],[-.27,-.02],[-.10,-.04],[.08,-.06],[.10,-.17],[.20,-.17],[.18,-.03],[.24,-.02],[.27,-.17],[.36,-.17],[.32,0],[.33,.06],[.42,.07],[.42,.14],[.34,.17],[.30,.23],[.20,.25],[.12,.21],[.06,.14],[-.10,.13],[-.26,.14],[-.34,.10],[-.42,.16],[-.44,.24],[-.38,.27],[-.40,.30],[-.48,.26],[-.47,.14],[-.38,.05],[-.37,-.05]];
const RIDER=[[-.36,-.24],[-.26,-.24],[-.22,-.08],[-.02,-.10],[.10,-.06],[.22,-.18],[.30,-.14],[.22,.02],[.20,.10],[.32,.14],[.34,.20],[.22,.24],[.12,.18],[.08,.30],[.20,.38],[.17,.41],[.04,.34],[.03,.42],[-.05,.42],[-.06,.33],[-.12,.26],[-.12,.12],[-.28,.10],[-.38,.16],[-.44,.08],[-.38,.06],[-.32,.02]];
function lantern(ctx,x,n,top,R,k){const{B}=ctx,low=B.low,p=W2(x,n),q=low?8:12,H=(a)=>a.map(v=>[v[0]*k,top-v[1]*k]).reverse();set(B,MAT.PLAIN,[70,26,24]);
  B.lathe(p[0],p[1],H([[0,-.02],[.05,.0],[.03,.03],[.10,.05],[.105,.11],[.07,.145],[.115,.18],[.13,.22],[.07,.24],[.09,.29],[.06,.30]]),q);set(B,MAT.PLAIN,IRON);
  B.lathe(p[0],p[1],H([[R,.52],[R*1.04,.56],[R*.98,.62],[R*.80,.65]]),q);B.lathe(p[0],p[1],H([[.10,1.16],[.11,1.19],[.05,1.25],[.02,1.28],[0,1.30]]),q);
  set(B,MAT.PLAIN,GLOW);B.flag=6;B.emis=60;B.lathe(p[0],p[1],H([[.06,.30],[R*.55,.34],[R*.85,.43],[R*.96,.52]]),q);B.lathe(p[0],p[1],H([[R*.80,.64],[.10,1.17]]),q);B.flag=0;B.emis=0;set(B,MAT.PLAIN,IRON);
  if(!low)for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,c=Math.cos(a),s=Math.sin(a),Q=[[.10,1.17],[R*.80,.64],[R*.97,.54],[R*.86,.43],[R*.56,.335],[.06,.30]];for(let j=0;j<5;j++){if(j===1)continue;const V=(r,h,d)=>B.v(p[0]+(c*(r+.006)-s*d)*k,p[1]+(s*(r+.006)+c*d)*k,top-h*k,c,s,0,0,0,1/2048,1/2048,1),v=[V(...Q[j],-.007),V(...Q[j],.007),V(...Q[j+1],.007),V(...Q[j+1],-.007)];B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}}
  ctx.glow?.push([p[0],p[1],top-.9*k,.8])}
// a strip of paired scrolls between two rails: flat rings, for the iron is thinner here than a hand
function hoop(B,F,c,h,r0,r1,d,n){const V=[];for(let i=0;i<=n;i++){const a=i*Math.PI*2/n,x=Math.cos(a),y=Math.sin(a);V.push([r0,r1].map(r=>B.fv(F,c+x*r,h+y*r,d,0,0,1,x*r,y*r,1)))}for(let i=0;i<n;i++){const[a,b]=V[i],[e,f]=V[i+1];B.tri(a,b,f);B.tri(a,f,e)}}
function scrolls(B,F,a,b,h0,h1,t,up=false){const w=up?h1-h0:b-a,h=up?b-a:h1-h0,n=Math.max(1,Math.round(w/h)),st=w/n,k=B.low?6:10;for(let i=0;i<n;i++){const u=(i+.5)*st;two(F,(S,m)=>up?hoop(B,S,m((a+b)/2),h0+u,h*.27,h*.45,t,k):hoop(B,S,m(a+u),(h0+h1)/2,h*.27,h*.46,t,k));
    // a bud in every ring, and leaves filling the corners between one ring and the next
    const X=(v,w)=>up?[(a+b)/2+w,h0+v]:[a+v,(h0+h1)/2+w],kite=(v,w,p,q)=>two(F,(S,m)=>{const V=[[v-p,w],[v,w-q],[v+p,w],[v,w+q]].map(c=>{const z=X(...c);return B.fv(S,m(z[0]),z[1],t,0,0,1,z[0],z[1],1)});B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3])});
    if(!B.low)kite(u,0,h*.15,h*.15);if(i<n-1)for(const e of[-1,1])kite(u+st/2,e*h*.37,st*.30,h*.17)}}
function gates(ctx,G,g,S){const{B,triF}=ctx,low=B.low;B.bake=false;B.sel(...AT,'hi');set(B,MAT.PLAIN,IRON);
  // the great leaves stand folded back against the passage walls
  for(const e of[-1,1]){const x=e*2.12,F=new Frame([W2(x,.35),W2(x,2.80)]);F.R=null;const L=F.L;
    for(const[a,b]of[[0,.07],[.40,.46],[L-.46,L-.40],[L-.07,L]])bar(B,F,a,b,g(.14),g(5.86),.035,low?'f':'flr');for(const[a,b]of[[.14,.20],[.47,.53],[1.95,2.0],[2.27,2.32],[3.70,3.75],[3.98,4.03],[5.50,5.55],[5.80,5.86]])bar(B,F,0,L,g(a),g(b),.04,low?'f':'ftb');
    if(!low)for(const[a,b]of[[.07,.40],[L-.40,L-.07]])scrolls(B,F,a,b,g(.53),g(5.5),.02,true);for(const[a,b]of[[.20,.47],[2.0,2.27],[3.75,3.98],[5.55,5.80]])scrolls(B,F,.07,L-.07,g(a),g(b),.02);
    [1.24,3.01,4.77].forEach((h,i)=>{const c=L/2;two(F,(S,m)=>{ring(B,S,m(c),g(h),.49,.545,0,.035,low?14:28);if(!low)ring(B,S,m(c),g(h),.70,.735,0,.025,28)});const n=low?0:20;for(let k=0;k<n;k++){const a=k*Math.PI*2/n,b=.135,P=(r,t)=>[c+Math.cos(a+t)*r,g(h)+Math.sin(a+t)*r];shape(B,F,[P(.54,-b),P(.54,b),P(.70,0)],.012,triF)}
      if(!low)for(const u of[-1,1])for(const v of[-1,1]){const P=(x,y)=>[c+u*x,g(h)+v*y];two(F,(S,m)=>hoop(B,S,m(c+u*.64),g(h)+v*.60,.05,.11,.02,10));shape(B,F,[P(.42,.74),P(.56,.70),P(.50,.60)],.02,triF);shape(B,F,[P(.74,.46),P(.76,.56),P(.60,.50)],.02,triF);shape(B,F,[P(.74,.24),P(.76,.42),P(.67,.38)],.02,triF);shape(B,F,[P(.22,.74),P(.40,.76),P(.36,.67)],.02,triF)}
      const f=e*(1);if(i===1){for(const u of[-1,1])two(F,(S,m)=>{ring(B,S,m(c+u*.15),g(h)+.12,.10,.15,0,.02,14);ring(B,S,m(c+u*.13),g(h)-.17,.09,.14,0,.02,14);ring(B,S,m(c+u*.32),g(h),.05,.09,0,.02,10)})}else{const Q=i?LION:RIDER;shape(B,F,Q.map(p=>[c+p[0]*f*1.02,g(h)+(p[1]-(i?.02:.08))*1.25]),.02,triF);if(i)bar(B,F,c-.44,c+.44,g(h)-.27,g(h)-.235,.02,'ftb')}})
    ctx.colliders.push(['w',...W2(x,.35),...W2(x,2.8)]);
    // the lantern bracket on the wall
    const K=new Frame([W2(e*2.36,0),W2(e*1.36,0)]);K.R=null;const P=[[0,4.45],[.06,4.75],[.16,4.72],[.13,4.86],[.22,5.12],[.42,5.36],[.62,5.44],[.78,5.62],[.98,5.66],[.98,5.80],[0,5.86]].map(p=>[p[0],g(p[1])]);shape(B,K,P,.03,triF);bar(B,K,0,.98,g(5.80),g(5.87),.05,'fltb');two(K,(S,m)=>{ring(B,S,m(.92),g(5.8),.30,.33,-.02,.02,low?10:16,-Math.PI*.9,0)});
    lantern(ctx,e*1.45,0,g(6.6),.29,1.16)}
  // the overthrow
  {const F=new Frame([W2(-MH,2.36),W2(MH,2.36)]);F.R=null;const L=F.L;for(const[a,b]of[[5.84,5.90],[6.20,6.26]])bar(B,F,0,L,g(a),g(b),.05,'ftb');for(let i=0;i<=8;i++)bar(B,F,i*L/8-(i?.02:0),i*L/8+(i<8?.02:0),g(5.9),g(6.2),.02,'f');scrolls(B,F,.03,L-.03,g(5.90),g(6.20),.02);if(!low)scrolls(B,F,.03,L-.03,g(5.96),g(6.12),.026);
    for(const e of[-1,1])shape(B,F,[[0,5.86],[0,5.30],[.10,5.36],[.10,5.6],[.32,5.86]].map(p=>[e<0?p[0]:L-p[0],g(p[1])]),.03,triF)}
  // railings in the side arches, and the lamp hung from each vault
  for(const e of[-1,1]){const F=new Frame([W2(e*SX-SH,2.74),W2(e*SX+SH,2.74)]);F.R=null;const L=F.L,A=.12,Z=L-.12,M=L/2,pt=s=>{const p=F.at(s,0);return[p[0],p[1]]};
    for(const s of[A,M,Z]){const p=pt(s);bar(B,F,s-.035,s+.035,g(-.02),g(2.98),.035,'flr');B.lathe(...p,S([[.05,2.96],[.09,2.98],[.09,3.02],[.085,3.06],[.035,3.20],[.03,3.26],[.07,3.28],[.07,3.31],[.03,3.33],[.045,3.38],[.035,3.44],[0,3.52]]),low?5:8)}
    for(const[a,b]of[[.10,.14],[.33,.37],[.86,.90],[2.64,2.68],[2.88,2.92]])bar(B,F,a===.86?A:0+A,Z,g(a),g(b),.018,'ftb');scrolls(B,F,A,M,g(2.68),g(2.88),.01);scrolls(B,F,M,Z,g(2.68),g(2.88),.01);if(!low){scrolls(B,F,A,M,g(.14),g(.33),.01);scrolls(B,F,M,Z,g(.14),g(.33),.01)}
    for(const[a,z]of[[A,M],[M,Z]])for(let i=1;i<6;i++){const s=a+(z-a)*i/6,p=pt(s);if(low)bar(B,F,s-.014,s+.014,g(.08),g(3.44),.014,'f');else{B.lathe(...p,S([[.015,.08],[.015,2.98]]),5);B.lathe(...p,S([[.015,2.96],[.028,2.98],[.02,3.02],[.036,3.08],[.034,3.14],[0,3.46]]),4)}}
    for(const s of[0,L-.1])bar(B,F,s,s+.1,g(2.3),g(2.36),.03,'ftb');ctx.colliders.push(['w',...W2(e*SX-SH,2.74),...W2(e*SX+SH,2.74)]);
    const p=W2(e*SX,.0);B.lathe(...p,S([[.02,4.5],[.022,5.14],[.09,5.17],[.09,5.215]]),low?5:8);lantern(ctx,e*SX,0,g(4.52),.245,1)}
}

// Animals in War, Brook Gate (David Backhouse, 2004). Six photographs were solved together with one another and with the map: the long wall is an arc of
// 9.47 m radius, both walls lean a little inward, and their backs slope. Local axes: x to the right along the monument, y away from Park Lane, z above datum.
const{animals,animalsPlan}=(()=>{
const R=Math.PI/180,TA=25.3*R,TC=Math.cos(TA),TS=Math.sin(TA),DZ=28.86;
const T2=(x,y)=>[-2415.38+x*TC-y*TS,134.24+x*TS+y*TC],L2=(X,Y)=>{const a=X+2415.38,b=Y-134.24;return[a*TC+b*TS,-a*TS+b*TC]};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),tab=(X,Y,x)=>{if(x<=X[0])return Y[0];for(let i=1;i<X.length;i++)if(x<=X[i])return lerp(Y[i-1],Y[i],(x-X[i-1])/(X[i]-X[i-1]));return Y.at(-1)},ss=t=>{t=cl(t);return t*t*(3-2*t)};
// ---- the two wall faces: u along, z up
const THA=[-68.3*R,16.3*R,-63.3*R,21.4*R],CX=-2.67,CY=-.26;
function left(u,z){const th=THA[0]+(THA[1]-THA[0])*u+(THA[2]-THA[0])*(z+1.06)/1.73*(1-u)**3+(THA[3]-THA[1])*(z+1.06)/3.68*cl(u)**3,e=cl((-46*R-th)/(22*R)),r=9.47-.36*e*e-(.123+.108*cl(th,-1.1,.4))*(z+1.06)*cl((th+1.1)/.4);return[CX+r*Math.sin(th),CY+r*Math.cos(th),Math.sin(th),Math.cos(th)]}
function right(u,z){const n=[.756,.654],a=2.05*u*(1-u),k0=(z+1.04)/3.59*(1-u)**2,k1=(z+1.24)/1.84*u*u,l=-.14*u*(1-u)*(z+1.06),g=.30*(1-2*u);return[1.11+4.45*u+n[0]*(a+l)+.19*k0-.51*k1,8.36-5.14*u+n[1]*(a+l)-.57*k0+.44*k1,...(d=>[d[0]/Math.hypot(...d),d[1]/Math.hypot(...d)])([n[0]-g*.654,n[1]+g*.756])]}
const WL={f:left,L:14,top:u=>tab([0,1.1,3,5,7,8.5,10,12,14],[.77,.97,1.44,1.86,2.19,2.37,2.49,2.58,2.62],u*14),t1:u=>lerp(.95,1.72,ss((u-.68)/.32))},WR={f:right,L:6.95,top:u=>tab([0,2,4,6,6.95],[2.54,2.02,1.46,.93,.61],u*6.95),t1:u=>lerp(1.72,1.3,u)};
// a point on the back of a wall: vertical thickness grows downward
const back=(W,u,z)=>{const p=W.f(u,z),t=lerp(W.f===left?lerp(.48,.66,ss(u/.35)):.66,W.t1(u),cl((W.top(u)-z)/(W.top(u)+1.3)));return[p[0]+p[2]*t,p[1]+p[3]*t,p[2],p[3]]};
// ---- the steps: noses of the three treads
const N3=[[-10.72,4.86],[-9.55,4.95],[-9.2,5.75],[-8.35,6.75],[-7.2,7.55],[-6.1,8.05],[-4.4,8.5],[-2.5,8.5],[-.8,7.98],[.55,7.42],[1.45,6.86],[2.4,6.2],[3.1,5.52],[3.75,4.75],[4.25,3.85],[4.57,2.98],[5.62,3.26]];
const N2=[[-10.98,3.95],[-9.05,3.62],[-8.75,4.35],[-7.8,5.12],[-6.45,6.0],[-4.85,6.8],[-3.2,7.12],[-1.7,7.14],[-.4,6.98],[.5,6.68],[1.4,6.2],[2.15,5.55],[2.7,4.85],[2.86,4.15]];
const N1=[[-11.2,3.1],[-9.05,2.63],[-8.6,3.2],[-7.85,3.72],[-6.8,4.45],[-5.6,5.15],[-4.2,5.68],[-2.8,5.93],[-1.35,5.82],[-.1,5.42],[.75,4.92],[1.12,4.55]];
const Z3=-1.06,Z2=-1.27,Z1=-1.48,PV=-1.71;
function curve(P,n=4,k0=1){const o=P.slice(0,k0);for(let i=k0;i<P.length-1;i++){const a=P[Math.max(k0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<n;j++){const t=j/n,q=t*t,w=q*t;o.push([0,1].map(e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*q+(3*b[e]-a[e]-3*c[e]+d[e])*w)))}}o.push(P.at(-1));return o}
function animalsPlan(ctx){const{D,inst}=ctx,T=D.pt.tree,near=(q,x,y,r)=>{const p=L2(q[0],q[1]);return Math.hypot(p[0]-x,p[1]-y)<r},site=q=>near(q,-2.7,3,12.2)||near(q,2,14,4.5);
  const keep=T.map(t=>!near(t,-2.7,3,9.5)&&!near(t,2,14,3));D.pt.tree=T.filter((_,i)=>keep[i]);D.th=D.th.filter((_,i)=>keep[i]);for(const k of['person','bench','signal','bin','lamp','cab','car','bus'])if(inst[k])inst[k]=inst[k].filter(q=>!site(q));
  D.fence=D.fence.map(([t,l,...z])=>{const o=[];let c=[];for(const p of l){if(site(p)||near(p,-16,3,7)||near(p,9,2,5)){if(c.length>1)o.push([t,c,...z]);c=[]}else c.push(p)}if(c.length>1)o.push([t,c,...z]);return o}).flat();D.gates=(D.gates||[]).filter(g=>!site(g));
  // the ground opens for the monument's own paving and bank
  const g=D.g,V=g.v,I=[],RG=region(-.3).map(p=>T2(...p));const add=(p,c)=>{V.push(Math.round(p[0]*100),Math.round(p[1]*100),c);return V.length/3-1};
  for(let i=0;i<g.i.length;i+=3){const id=[g.i[i],g.i[i+1],g.i[i+2]];let P=id.map(k=>[V[k*3]/100,V[k*3+1]/100]);const c=V[id[0]*3+2],m=[(P[0][0]+P[1][0]+P[2][0])/3+2418,(P[0][1]+P[1][1]+P[2][1])/3-137];if(Math.hypot(...m)>32){I.push(...id);continue}
    const cls=id.map(k=>V[k*3+2]),K=cls.every(k=>k===c)?c:cls.sort((a,b)=>a-b)[1],out=[];
    for(let e=0;e<RG.length&&P.length>2;e++){const a=RG[e],b=RG[(e+1)%RG.length],s=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),cut=f=>{const o=[];P.forEach((p,k)=>{const q=P[(k+1)%P.length],u=s(p)*f,v=s(q)*f;if(u>=0)o.push(p);if(u*v<0){const t=u/(u-v);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return o};const O=cut(-1);if(O.length>2)out.push(O);P=cut(1)}
    if(P.length<3){I.push(...id);continue}
    for(const O of out){const n=O.map(p=>add(p,K));for(let k=1;k<n.length-1;k++)I.push(n[0],n[k],n[k+1])}}
  g.i=I}
// convex patch of ground that belongs to the monument, counter-clockwise
function region(d){const o=[[-14.6,.92-d],[7.6,-1.9-d]].map(p=>[p[0],p[1]]);for(let a=4;a<=172;a+=12)o.push([-2.7+(12.55+d)*Math.cos(a*R),.4+(12.55+d)*Math.sin(a*R)]);const q=[];o.forEach((p,i)=>{q.push(p)});return hull(q)}
function hull(P){P=[...P].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const x=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=Q=>{const r=[];for(const p of Q){while(r.length>1&&x(r.at(-2),r.at(-1),p)<=0)r.pop();r.push(p)}r.pop();return r};return[...h(P),...h([...P].reverse())]}
function animals(ctx){const{B,GH,low}={...ctx,low:ctx.B.low},V=B.ao;const C0=T2(-2.7,5);B.sel(C0[0],C0[1],'hero');B.flag=0;B.R=null;const LU=1/2048;
  const raw=(x,y)=>GH(...T2(x,y))-DZ,vx=(x,y,z,n,u,w,ao=1)=>{const p=T2(x,y);return B.v(p[0],p[1],z+DZ,n[0]*TC-n[1]*TS,n[0]*TS+n[1]*TC,n[2],u,w,LU,LU,ao)};
  // a sheet of points; its normal is measured, and turned toward 'to'
  const sheet=(P,to,uv,ao)=>{const n=P.length,m=P[0].length,id=P.map((r,i)=>r.map((p,j)=>{const a=P[Math.min(n-1,i+1)][j],b=P[Math.max(0,i-1)][j],c=r[Math.min(m-1,j+1)],d=r[Math.max(0,j-1)],u=[0,1,2].map(k=>a[k]-b[k]),v=[0,1,2].map(k=>c[k]-d[k]);let q=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...q)||1;const t=typeof to==='function'?to(i,j):to;if(q[0]*t[0]+q[1]*t[1]+q[2]*t[2]<0)l=-l;q=q.map(k=>k/l);const w=uv?uv(i,j,p):[p[0],p[1]];return vx(...p,q,w[0],w[1],ao?ao(i,j):1)}));for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++){B.tri(id[i][j],id[i+1][j],id[i+1][j+1]);B.tri(id[i][j],id[i+1][j+1],id[i][j+1])}};
  const strip=(A,Bq,to,uv)=>{for(let i=0;i<A.length-1;i++)sheet([[A[i],Bq[i]],[A[i+1],Bq[i+1]]],to(i),uv&&((a,b,p)=>uv(i+a,b,p)))};
  B.bake=true;
  // ---- paving of small setts, dished toward the drain
  const cap=x=>tab([-1.2,1.15,2.9,5],[PV+.01,-1.50,-1.33,-1.29],x),pz=(x,y)=>Math.min(raw(x,y)+.02,lerp(9,cap(x),ss((y+1.5)/2.5)<.01?0:1)),fr=x=>-.43-.127*(x+4);
  const IN=[[-19.3,1.55],[-17.2,2.2],[-15.6,2.7],[-14.6,3.0],[-13.4,3.1],[-12.3,3.25],[-11.6,3.4],[-10.2,4.6],[-9,5.6],[-7.6,6.6],[-5.6,7.5],[-3,7.9],[-1,7.6],[1,6.7],[2.4,5.8],[3.6,4.7],[4.6,3.7],[5.6,3.25],[6.1,2.75],[7,1.95],[7.6,1.6]],EX=IN.map(p=>[p[0],fr(p[0])]);
  B.m=MAT.SETT;B.c=[128,119,108];B.flag=1;{const P=IN.map((p,i)=>Array.from({length:low?6:10},(_,j,n=low?5:9)=>{const x=lerp(EX[i][0],p[0],j/n),y=lerp(EX[i][1],p[1],j/n);return[x,y,pz(x,y)]}));sheet(P,[0,0,1],(i,j,p)=>[p[0]*1.5,p[1]*1.5])}
  // granite kerb between setts and pavement
  B.m=MAT.GRANITE;B.c=[176,172,164];{const n=low?8:16,P=[...Array(n+1)].map((_,i)=>{const x=lerp(-19.3,7.6,i/n);return[[x,fr(x)-.16],[x,fr(x)+.14]].map(p=>[...p,Math.max(pz(...p),raw(...p))+.045])});sheet(P,[0,0,1])}
  // planted bank behind the walls and past their ends
  const lift=(x,y)=>{const d=Math.hypot(x-2.9,y-15.2)/6.4,t=cl((y-9)/6),e=x-lerp(.55,2.9,t);return Math.max(.45*ss((1-d)/.62),.40*ss((y-8.6)/.9)*ss((17-y)/3)*Math.exp(-e*e/1.1))},bz=(x,y)=>raw(x,y)+.03+lift(x,y);
  B.m=MAT.GRASS;B.c=[78,92,45];{const m=low?3:5,OUT=a=>[-2.7+12.75*Math.cos(a),.4+12.75*Math.sin(a)];
    const run=(W,u0,u1,a0,a1,n)=>{const P=[];for(let i=0;i<=n;i++){const t=i/n,p=back(W,lerp(u0,u1,t),-1.0),q=OUT(lerp(a0,a1,t));P.push(Array.from({length:m+1},(_,j)=>{const x=lerp(p[0]-p[2]*.3,q[0],j/m),y=lerp(p[1]-p[3]*.3,q[1],j/m);return[x,y,bz(x,y)]}))}sheet(P,[0,0,1])};
    {const c=B.c;B.c=[88,76,58];run(WL,0,.4,166*R,127*R,low?6:9);B.c=c;run(WL,.4,1,127*R,70*R,low?7:13)}run(WR,0,1,58*R,13*R,low?7:12);
    {const a=back(WL,1,-1),b=back(WR,0,-1),P=[];for(let i=0;i<=4;i++){const t=i/4,p=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)],q=OUT(lerp(70,58,t)*R);P.push(Array.from({length:m+1},(_,j)=>{const x=lerp(p[0],q[0],j/m),y=lerp(p[1],q[1],j/m);return[x,y,bz(x,y)]}))}sheet(P,[0,0,1])}
    // to left and right of the ends, down to the paving: bare earth
    B.c=[88,76,58];for(const[A,Z]of[[[[-14.75,2.95],[-13.4,3.05],[-12.2,3.2]],[OUT(171*R),OUT(168.5*R),OUT(166*R)]],[[[7.5,-1.95],[7.5,-.2],[7.5,1.62],[7,1.9],[5.9,2.8],back(WR,.97,-1.2).slice(0,2)],[[8.1,-1.95],[9.1,-.2],OUT(5*R),OUT(9*R),OUT(11*R),OUT(13.5*R)]]]){const P=A.map((p,i)=>Array.from({length:4},(_,j)=>{const x=lerp(p[0],Z[i][0],j/3),y=lerp(p[1],Z[i][1],j/3);return[x,y,bz(x,y)]}));sheet(P,[0,0,1])}
    // a bed just under the turf, so that no seam in the cut ground shows the sky
    B.c=[78,92,45];{const N=low?10:16,P=[];for(let i=0;i<=N;i++){const x=-18+30*i/N;P.push(Array.from({length:9},(_,j)=>{const y=lerp(fr(x)+.7,x<-14?12:21,j/8);return[x,y,behind([x,y])||x<-11.5||x>7?raw(x,y)-.17:-2.2]}))}sheet(P,[0,0,1])}
    // the mown top where the horse stands
    B.c=[78,94,46];const n=low?16:30,k=low?5:9,P=[];for(let i=0;i<=n;i++){const a=i/n*6.2832;P.push(Array.from({length:k+1},(_,j)=>{const r=7.6*j/k,x=2.6+r*Math.cos(a),y=14.6+r*Math.sin(a);return[x,y,raw(x,y)+lift(x,y)+(j===k?-.05:.035)]}))}
    for(let i=0;i<n;i++)for(let j=0;j<k;j++){const q=[P[i][j],P[i][j+1],P[i+1][j+1],P[i+1][j]];const c=q.reduce((s,p)=>[s[0]+p[0]/4,s[1]+p[1]/4],[0,0]);if(q.some(p=>!behind(p)))continue;sheet([[q[0],q[3]],[q[1],q[2]]],[0,0,1])}}
  B.flag=0;
  // ---- steps of Portland stone
  B.m=MAT.ASHLAR;const ST=[168,162,149],RI=[116,110,100];
  for(const[N,z,zb]of[[N3,Z3,Z2],[N2,Z2,Z1],[N1,Z1,PV-.02]]){const P=curve(N,low?2:4,1),q=N===N3?P.length-1:P.length;
    // riser with a small nosing, then the tread back to the wall
    const A=P.map(p=>[p[0],p[1],z]),K=P.map(p=>[p[0],p[1],Math.min(z-.01,zb-.25)]);const nrm=i=>{const a=P[i],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/l,-(b[0]-a[0])/l,0]};let s=0;const S=P.map((p,i)=>i?s+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]):0);
    B.c=RI;for(let i=0;i<P.length-1;i++){const n=nrm(i),g=[[A[i],K[i]],[A[i+1],K[i+1]]];const v=g.flat().map((p,k)=>vx(p[0],p[1],p[2],n,S[i+(k>>1)],p[2],k&1?.75:1));B.tri(v[0],v[1],v[3]);B.tri(v[0],v[3],v[2])}
    B.c=ST;const w=N===N3?null:N===N2?N3:N2,In=P.map((p,i)=>{let u=S[i]/s;const t=w?curve(w,low?2:4,1):null;if(!t){const a=cl(i/(P.length-1));return a<.62?left(cl(a/.62*.985+.0),Z3).slice(0,2):right(cl((a-.62)/.38),Z3).slice(0,2)}const k=Math.min(t.length-1,Math.round(u*(t.length-1)*(N===N2?.86:.93)));return[t[k][0],t[k][1]+.04]});
    // extend under the riser above
    sheet(P.map((p,i)=>[[p[0],p[1],z],[lerp(p[0],In[i][0],.5),lerp(p[1],In[i][1],.5),z],[In[i][0]+(In[i][0]-p[0])*.03,In[i][1]+(In[i][1]-p[1])*.12,z]]),[0,0,1],(i,j)=>[S[i],j*.4])}
  // ---- walls: ends, tops and sloping backs (the faces are carved separately)
  const STONE=[208,204,192],zb=(W,u)=>{const p=back(W,u,-1);return Math.min(-1.0,raw(p[0],p[1])-.25)};
  for(const W of[WL,WR]){const n=low?14:28,U=[...Array(n+1)].map((_,i)=>i/n),k=low?4:6;B.m=MAT.ASHLAR;B.c=STONE;
    const cen=W===WL?[CX,CY]:[-3,1];
    sheet(U.map(u=>{const z=W.top(u),a=W.f(u,z),b=back(W,u,z);return[[a[0]-a[2]*.0,a[1]-a[3]*.0,z],[b[0],b[1],z]]}),[0,0,1],(i,j)=>[U[i]*W.L,j*.6]);
    sheet(U.map(u=>[...Array(k+1)].map((_,j)=>{const z=lerp(W.top(u),zb(W,u),j/k),b=back(W,u,z),q=.10;return[b[0]-b[2]*q,b[1]-b[3]*q,z]})),(i,j)=>{const b=back(W,U[i],0);return[b[2],b[3],.3]},(i,j,p)=>[U[i]*W.L*1.1,p[2]]);
    for(const u of[0,1]){const P=[...Array(5)].map((_,j)=>{const z=lerp(W.top(u),u===(W===WL?1:0)?-1.08:-1.75,j/4),a=W.f(u,z),b=back(W,u,z);return[0,.5,1].map(t=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),z])});const q=W.f(cl(u,.02,.98),0),r=W.f(u,0),d=W.f(.5,0);sheet(P,[r[0]-W.f(u?.9:.1,0)[0],r[1]-W.f(u?.9:.1,0)[1],0],(i,j,p)=>[j*.7,p[2]])}
    // stone kerb along the foot of the back
    B.c=[178,170,152];sheet(U.map(u=>{const z=bz(...back(W,u,-1))+.10,b=back(W,u,z);return[[b[0]-b[2]*.05,b[1]-b[3]*.05,z],[b[0]+b[2]*.28,b[1]+b[3]*.28,z],[b[0]+b[2]*.30,b[1]+b[3]*.30,z-.6]]}),(i,j)=>{const b=back(W,U[i],0);return j<2?[b[2]*.3,b[3]*.3,1]:[b[2],b[3],.3]});
    B.m=MAT.ASHLAR;B.c=STONE}
  // steps up through the gap to the lawn
  {const a0=left(1,-1),b0=right(0,-1),a1=back(WL,1,-1),b1=back(WR,0,-1);const n=5,top=-.17,h=(top-Z3)/n;for(let i=0;i<n;i++){const t0=.10+i*.17,t1=.10+(i+1)*.17+(i===n-1?.35:.0),z=Z3+h*(i+1),P=t=>[[lerp(a0[0],a1[0],t)-.25,lerp(a0[1],a1[1],t)+.12,z],[lerp(b0[0],b1[0],t)+.25,lerp(b0[1],b1[1],t)-.12,z]],p=P(t0),q=P(t1);B.c=ST;sheet([p,q],[0,0,1],(i,j)=>[j*1.4,i*.4]);B.c=RI;sheet([p,p.map(k=>[k[0],k[1],z-h])],[-.6,-.8,0],(i,j,p)=>[j*1.4,p[2]])}}
  B.bake=false;
  // ---- things on the ground
  const disc=(x,y,z,r,c,n=low?10:18,m=MAT.PLAIN)=>{B.m=m;B.c=c;const p=T2(x,y);B.lathe(p[0],p[1],[[r,z+DZ-.02],[r,z+DZ],[0,z+DZ]],n)};
  for(const[x,y]of[[-3.46,1.95],[-3.58,4.06],[-1.78,3.14],[-.21,5.05],[-1.87,6.05]]){const z=pz(x,y)+.012,s=.23,a=.35;B.m=MAT.PLAIN;B.c=[206,202,192];const q=[[-s,-s],[s,-s],[s,s],[-s,s]].map(p=>[x+p[0]*Math.cos(a)-p[1]*Math.sin(a),y+p[0]*Math.sin(a)+p[1]*Math.cos(a),z]);sheet([[q[0],q[1]],[q[3],q[2]]],[0,0,1]);disc(x,y,z+.006,.165,[120,128,132]);const p=T2(x,y);ctx.glow.push([p[0],p[1],z+DZ+.05,.35])}
  disc(-2.95,.34,pz(-2.95,.34)+.012,.46,[92,86,78]);for(const u of[.12,.22,.32,.42,.52,.62,.72,.82,.92]){const p=left(u,Z3);disc(p[0]-p[2]*.34,p[1]-p[3]*.34,Z3+.006,.12,[74,74,72],low?8:14)}for(const u of[.12,.36,.6,.84]){const p=right(u,Z3);disc(p[0]-p[2]*.34,p[1]-p[3]*.34,Z3+.006,.12,[74,74,72],low?8:14)}
  // poppy wreaths left on the steps
  for(const[x,y,z,r,b]of[[-7.3,7.0,Z3,.26],[-5.1,8.72,Z3,.24],[-4.7,8.76,Z3,.24],[-3.0,8.75,Z3,.25],[-1.2,8.5,Z3,.27],[-3.6,7.35,Z2,.25],[-.5,7.35,Z2,.28,1],[1.7,7.25,Z3,.25],[2.9,6.3,Z3,.26],[4.3,4.75,Z3,.25],[1.9,6.05,Z2,.26],[-6.4,6.4,Z2,.24]]){const p=T2(x,y),h=z+DZ;B.m=MAT.PLAIN;B.c=b?[88,66,128]:[172,20,30];B.lathe(p[0],p[1],[[r,h+.005],[r+.01,h+.035],[r-.05,h+.07],[r-.11,h+.055],[r-.14,h+.004]],low?8:16);if(!low){B.c=[24,20,22];for(let i=0;i<11;i++){const a=i*.571,q=T2(x+Math.cos(a)*(r-.065),y+Math.sin(a)*(r-.065));B.lathe(q[0],q[1],[[.018,h+.055],[.016,h+.078],[0,h+.08]],5)}}}
  // black rails that hold back the bank at either end
  for(const Q of[[[-12.35,3.42],[-13.2,3.18],[-14.6,3.05],[-16.79,2.91],[-18.4,2.2],[-19.48,1.42]],[[8.65,-2.15],[8.2,-1.45],[7.75,-.7],[7.38,.4],[7.15,1.6],[7.1,3.2],[7.4,4.6]]]){const P=curve(Q,low?2:4,0);B.m=MAT.PLAIN;B.c=[26,27,29];const h=.86;for(let i=0;i<P.length-1;i++){const a=T2(...P[i]),b=T2(...P[i+1]),za=raw(...P[i])+DZ+h,zc=raw(...P[i+1])+DZ+h;const F=new Frame([a,b]);F.R=null;for(const[n,q]of[[[0,0,1],[[0,za-.03,.04],[F.L,zc-.03,.04],[F.L,zc+.03,.04],[0,za+.03,.04]]],[[0,0,-1],[[0,za-.03,-.04],[F.L,zc-.03,-.04],[F.L,zc+.03,-.04],[0,za+.03,-.04]]],[[0,1,0],[[0,za+.03,-.04],[F.L,zc+.03,-.04],[F.L,zc+.03,.04],[0,za+.03,.04]]],[[0,-1,0],[[0,za-.03,-.04],[F.L,zc-.03,-.04],[F.L,zc-.03,.04],[0,za-.03,.04]]]])B.q(F,...q,n);ctx.colliders.push(['w',...a,...b])}
    for(let i=0;i<P.length;i+=low?3:5){const p=T2(...P[i]),z=raw(...P[i])+DZ,F=new Frame([[p[0]-.03,p[1]],[p[0]+.03,p[1]]]);F.R=null;B.box(F,0,.06,z-.1,z+h,-.03,.03,'flr');B.q(F,[0,z-.1,-.03],[.06,z-.1,-.03],[.06,z+h,-.03],[0,z+h,-.03],[0,0,-1])}}
  // ---- walls to walk into, and the carved work
  for(const W of[WL,WR]){const n=10;for(let i=0;i<n;i++){const a=W.f(i/n,-1),b=W.f((i+1)/n,-1),c=back(W,i/n,-1),d=back(W,(i+1)/n,-1);ctx.colliders.push(['w',...T2(a[0],a[1]),...T2(b[0],b[1])],['w',...T2(c[0],c[1]),...T2(d[0],d[1])])}}
  const LK=[[.74,.715,.65,1],[.82,.80,.735,.6],1,55],PO=[[.026,.021,.014,.33],[.034,.031,.026,.85],0,150],BR=[[.013,.013,.014,.38],[.026,.027,.028,.85],0,130],put=(k,x,y,z,hd,look,s=1)=>{const p=T2(x,y);ctx.statues.push({k:'animals_'+k,fig:1,x:p[0],y:p[1],h:z+DZ,hd:hd-25.3,s,look})};
  put('w0',-10.4644,5.1185,-1.06,124.608,LK);put('w1',-8.1242,7.4816,-1.06,144.834,LK);put('w2',-5.0086,8.9167,-1.06,165.703,LK);put('w3',-1.5112,9.1388,-1.06,-172.971,LK);const LR=[LK[0],LK[1],1,95];put('r0',2.528,7.2116,-1.06,-130.885,LR);put('r1',4.5443,4.8664,-1.06,-130.885,LR);
  const LB=[LK[0],LK[1],1,170];put('b0',-2.4726,10.1135,-1.06,-6.682,LB);put('b2',-9.3891,7.4787,-1.06,-40.32,LB);put('b1',4.4768,6.873,-1.06,53.165,LB);
  // beyond the gap the charger and the dog, both half as large again as life
  const gz=(x,y)=>raw(x,y)+lift(x,y)+.02;put('horse',3.62,15.54,gz(3.5,15.3)-.02,23.7,PO,1.326);put('dog',1.75,14.95,gz(1.75,14.95),4,BR,.9);
  // the two mules, on the ground line of their hooves
  const on=(P0,h,c,a,b)=>{const d=[Math.sin(h*R),Math.cos(h*R)];return[P0[0]+d[0]*a+d[1]*(c+b),P0[1]+d[1]*a-d[0]*(c+b)]};
  put('mule1',...on([-2.86,3.08],25.5,.02,0,0),PV+.005,25.5,BR);put('mule2',...on([-.76,5.6],35,-.14,0,0),PV+.005,35,BR);
  put('wheel',...on([-.76,5.6],35,-.14,.25,.335),PV+1.525,35+180,BR);put('wheel',...on([-.76,5.6],35,-.14,.25,-.335),PV+1.525,35,BR);
}
const behind=p=>{const d=Math.hypot(p[0]-CX,p[1]-CY),a=Math.atan2(p[0]-CX,p[1]-CY)/R;if(a<22)return d>10.75||p[1]<-5;const u=(p[0]-1.11)*.654-(p[1]-8.36)*.756,v=(p[0]-1.11)*.756+(p[1]-8.36)*.654;return v>1.9||u>8.2};
return{animals,animalsPlan}})();
