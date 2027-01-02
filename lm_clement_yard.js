// The island round St Clement Danes: Hamo Thornycroft's memorial to Gladstone (1905), Faith Winter's two air marshals (1988, 1992), Percy Fitzgerald's Dr Johnson (1910), and the posts and chains.
// Places and levels are measured from photographs matched against the church. Each monument has its own axes: u to the right as you face its front, v out of the front.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
import{sign}from'./facade.js?v=8b7ed1b1';
import{lump}from'./orders.js?v=8b7ed1b1';
const R=Math.PI/180,K8=Math.tan(Math.PI/8);
const STONE=[204,199,186],GREY=[176,172,162],PORTL=[208,203,190],BRZ=Object.assign([38,42,42],{mt:.8}),BRL=[30,33,33];
export const YARD={glad:[562.09,353.98,244.5],dow:[576.2,351.1,243],har:[568.66,365.9,244],john:[631.8,380.5,66]};
const GR={glad:14.33,dow:14.02,har:14.1};
const LOOK=[[.022,.024,.024,.36],[.044,.050,.047,.46],0,170];
let ctx,B,low;
const mt=(m,c)=>{B.m=m;B.c=c;B.flag=0},bake=f=>{const o=B.bake;B.bake=true;f();B.bake=o};
const axes=([x,y,h])=>{const a=h*R,f=[Math.sin(a),Math.cos(a)],r=[-f[1],f[0]];return(u,v)=>[x+r[0]*u+f[0]*v,y+r[1]*u+f[1]*v]};
// a closed ring of moulding round any plan (points in order, front face first going right), each side its own flat face with mitred ends
function ring(W,V,pr,hb,ht,res=.45){const n=V.length,ang=i=>{const a=V[(i+n-1)%n],b=V[i],c=V[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],u=c[0]-b[0],v=c[1]-b[1];return Math.tan(Math.atan2(-(x*v-y*u),x*u+y*v)/2)};
  for(let i=0;i<n;i++){const F=new Frame([W(...V[i]),W(...V[(i+1)%n])],0,0);if(ht>hb){const q=B.rect(F.L,ht-hb,res);q.y0=hb;q.pts=F.p;F.R=q}else F.R=null;B.mould(F,0,F.L,pr,{m0:ang(i),m1:ang((i+1)%n)})}}
const oct=(a,k,b=a)=>[[-k,a],[k,a],[b,a-(b-k)],[b,-(a-(b-k))],[k,-a],[-k,-a],[-b,-(a-(b-k))],[-b,a-(b-k)]];
const top=(W,V,h,up=1)=>B.poly(V.map(p=>W(...p)),[],h,up,ctx.triF);
const turn=Q=>{const o=[];for(let i=0;i<4;i++)for(const[x,z]of Q){let a=x,b=z;for(let k=0;k<i;k++)[a,b]=[b,-a];o.push([a,b])}return o};
const face=(W,w,v)=>{const F=new Frame([W(-w,v),W(w,v)]);F.R=null;return F};
function text(F,t,c,h0,h1,d,w,col=[120,116,106]){const q=ctx.txt?.(t,'serif');if(q)sign(B,F,c-w/2,c+w/2,h0,h1,d,q,col)}
// a flat shape pushed out to depth, its outline given anticlockwise
function slabQ(F,Q,d0,d1){const c=Q.reduce((a,p)=>[a[0]+p[0]/Q.length,a[1]+p[1]/Q.length],[0,0]),z=B.fv(F,c[0],c[1],d1+.015,0,0,1,0,0,1),I=Q.map(p=>B.fv(F,p[0],p[1],d1,0,0,1,p[0],p[1],.9));for(let i=0;i<Q.length;i++){const j=(i+1)%Q.length,l=Math.hypot(Q[j][0]-Q[i][0],Q[j][1]-Q[i][1])||1,n=[(Q[j][1]-Q[i][1])/l,-(Q[j][0]-Q[i][0])/l,0];B.tri(z,I[i],I[j]);B.q(F,[Q[i][0],Q[i][1],d0],[Q[j][0],Q[j][1],d0],[Q[j][0],Q[j][1],d1],[Q[i][0],Q[i][1],d1],n,'s',[.5,.5,.9,.9])}}
const oval=(c,h,a,b,n=16)=>Array.from({length:n},(_,i)=>{const t=i*2*Math.PI/n;return[c+Math.cos(t)*a,h+Math.sin(t)*b]});
function steps(x,y,S){mt(MAT.ASHLAR,STONE);const n=low?28:64;for(const[r,h0,h1]of S){const P=Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return[x+Math.sin(a)*r,y+Math.cos(a)*r]});bake(()=>{for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],F=new Frame([b,a]);F.R=null;const ta=i*2*Math.PI/n,tb=(i+1)*2*Math.PI/n;const v=(p,h,t,ao)=>B.v(p[0],p[1],h,Math.sin(t),Math.cos(t),0,t*r,h,1/2048,1/2048,ao);const q=[v(a,h0,ta,.7),v(b,h0,tb,.7),v(b,h1,tb,1),v(a,h1,ta,1)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}B.poly(P.slice().reverse(),[],h1,1,ctx.triF)})}}
// ------------------------------------------------------------- Gladstone
function gladstone(){const[x,y]=YARD.glad,W=axes(YARD.glad),g=GR.glad,P0=14.87,PT=16.6,BT=17.41,S2=Math.SQRT1_2;B.sel(x,y,'hero');
  steps(x,y,[[4.05,g-.25,14.53],[3.67,14.5,14.70],[3.3,14.68,P0]]);
  // granite-hard podium with an arm to each corner
  const pod=turn([[.47,1.34],[.64,1.50],[.88,1.70],[1.34,2.08],[2.08,1.34],[1.70,.88],[1.50,.64],[1.34,.47]]);mt(MAT.ASHLAR,STONE);
  bake(()=>{const F=ring(W,pod,low?[[.13,P0-.05],[.13,15.28],[0,15.44],[0,16.36],[.12,16.46],[.12,PT],[-.4,PT+.02]]:[[.13,P0-.05],[.13,15.24],[.15,15.26],[.16,15.32],[.13,15.37],[.07,15.4],[.03,15.44],[0,15.48],[0,15.80],[-.015,15.81],[-.015,15.825],[0,15.835],[0,16.11],[-.015,16.12],[-.015,16.135],[0,16.145],[0,16.36],[.03,16.37],[.03,16.41],[.06,16.45],[.1,16.47],[.13,16.5],[.13,PT-.02],[.1,PT],[-.4,PT+.02]],P0-.05,PT)});
  // the bronze tier: a wall bowed in between the four seats
  mt(MAT.PLAIN,BRZ);const tier=turn([[.56,1.08],[.70,1.20],[.84,1.37],[.95,1.55],[1.55,.95],[1.37,.84],[1.20,.70],[1.08,.56]]);
  bake(()=>{ring(W,tier,low?[[.05,PT],[.05,16.72],[0,16.76],[0,17.36],[.04,BT],[-.5,BT]]:[[.05,PT],[.05,16.71],[.03,16.74],[.01,16.77],[0,17.3],[.015,17.32],[.03,17.36],[.035,BT],[-.5,BT]],PT,BT,.4)});
  for(let i=0;i<4;i++){const a=(45+90*i)*R,c=Math.cos(a),s=Math.sin(a),D=(h,d)=>W(d*s+h*c,d*c-h*s);   // h across the arm (right as seen from outside is -), d outward
    const E=D;
    // pedestal under the feet
    const w=.47,d0=1.62,d1=2.27,V=[[-w,d1],[w,d1],[w,d0],[-w,d0]];mt(MAT.PLAIN,BRZ);bake(()=>ring(E,V,low?[[.06,PT],[.06,16.72],[-.03,16.8],[.06,16.95],[.06,17],[-.3,17.01]]:[[.06,PT],[.06,16.7],[.04,16.72],[.0,16.75],[-.04,16.82],[-.03,16.88],[.02,16.9],[.03,16.93],[.06,16.94],[.07,16.99],[.05,17],[-.3,17.01]],PT,17,.4));
    top(E,[[w-.2,d1-.2],[w-.2,d0+.2],[-w+.2,d0+.2],[-w+.2,d1-.2]].reverse(),17.005);
    // scrolled ends running back from the seat to the shaft
    for(const e of[-1,1]){const X=e*.40,F=new Frame(e>0?[E(X,1.72),E(X,.9)]:[E(X,.9),E(X,1.72)]);F.R=null;const m=q=>e>0?1.72-q:q-.9;
      const pr=[[1.72,BT+.05],[1.5,BT+.055],[1.36,BT+.075],[1.24,BT+.12],[1.15,BT+.19],[1.06,BT+.26],[.99,BT+.28]];
      for(let k=0;k<pr.length-1;k++){const[a0,h0]=pr[k],[a1,h1]=pr[k+1];B.q(F,[m(a0),BT-.01,0],[m(a1),BT-.01,0],[m(a1),h1,0],[m(a0),h0,0],[0,0,1],'f',[.7,.7,1,1]);if(e>0){const l=Math.hypot(a1-a0,h1-h0);B.q(F,[m(a0),h0,0],[m(a1),h1,0],[m(a1),h1,-.8],[m(a0),h0,-.8],[-(h1-h0)/l,Math.abs(a1-a0)/l,0],'t')}}
      const c0=m(.985),hh=BT+.155,rr=.125;slabQ(F,oval(c0,hh,rr,rr,low?8:14),-.01,.015);if(!low){slabQ(F,oval(c0,hh,.085,.085,10),.015,.03);slabQ(F,oval(c0,hh,.04,.04,8),.03,.05)}
      if(e>0){const n=low?6:12;for(let k=0;k<n;k++){const u=-.9+k*4.2/n,v=-.9+(k+1)*4.2/n,x0=Math.cos(u),y0=Math.sin(u),x1=Math.cos(v),y1=Math.sin(v);B.q(F,[c0+x0*rr,hh+y0*rr,0],[c0+x1*rr,hh+y1*rr,0],[c0+x1*rr,hh+y1*rr,-.8],[c0+x0*rr,hh+y0*rr,-.8],[(x0+x1)/2,(y0+y1)/2,0],'t')}}}
    // rosettes on the bowed wall
    if(!low)for(const e of[-1,1])for(const q of[.3,.75])for(const h of[16.9,17.22]){const A=e>0?[.60,1.1]:[1.1,.60],Z=e>0?[.95,1.55]:[1.55,.95],t=(u,v)=>{let p=[u,v];for(let k=0;k<i;k++)p=[p[1],-p[0]];return p};const a0=t(...(e>0?A:Z)),a1=t(...(e>0?Z:A)),F=new Frame([W(...a0),W(...a1)]);F.R=null;lump(B,F,(e>0?q:1-q)*F.L,h,.028,.028,.05,-.03)}
    // the shield of arms in its strapwork on each front
    {let p=[-.5,1.085],q=[.5,1.085];for(let k=0;k<i;k++){p=[p[1],-p[0]];q=[q[1],-q[0]]}const F=new Frame([W(...p),W(...q)]);F.R=null;const h=17.05;mt(MAT.PLAIN,BRL);B.box(F,.27,.73,16.8,17.3,0,.03,'flrtb');for(const[a,b,w,g2]of[[-.23,.20,.20,.05],[-.25,-.03,.17,.05],[-.21,-.24,.18,.05]])for(const e of[-1,1])B.box(F,.5+(e>0?-a-w:a),.5+(e>0?-a:a+w),h+b,h+b+.1,.03,.03+g2,'flrtb');B.box(F,.5-.1,.5+.1,h-.33,h+.34,.03,.07,'flrtb');slabQ(F,oval(.5,h+.02,.155,.215,low?8:18),.05,.1);if(!low)slabQ(F,oval(.5,h+.02,.118,.175,16),.1,.112);
      if(!low){for(const e of[-1,1])for(const[a,b,w]of[[.235,.25,.06],[.255,.02,.055],[.215,-.19,.06],[.1,.335,.05],[.09,-.33,.045]]){const q=oval(.5+e*a,h+b,.032,w,9);slabQ(F,q,.03,.13)}for(let k=0;k<5;k++)B.box(F,.43+.012*(k%2),.57-.012*(k%2),h-.1+k*.055,h-.07+k*.055,.112,.125,'ftb')}}}
  // a pair of wreaths before the shaft
  {const F=face(W,.5,1.0);mt(MAT.PLAIN,BRZ);for(const e of[-1,1]){const n=low?10:26;for(let k=0;k<n;k++){const a=k*2*Math.PI/n;lump(B,F,.5+e*.12+Math.cos(a)*(.15+.022*(k%2)),17.64+Math.sin(a)*(.175+.022*(k%2)),low?.1:.078,low?.05:.044,.1,0,a+(k%2?1.0:2.1)*e)}}for(const[u,h,r]of[[.44,17.86,.06],[.56,17.87,.06],[.5,17.6,.07],[.5,17.72,.05],[.47,17.47,.06],[.54,17.46,.05]])lump(B,F,u,h,r,r*1.1,.12)}
  // shaft: an eight-sided pedestal, tapering a little
  mt(MAT.ASHLAR,STONE);const A=.90,K=.575;
  bake(()=>{ring(W,oct(A,K),low?[[.13,BT-.03],[.13,17.8],[.02,18.08],[0,19.34],[.05,19.38],[.2,19.62],[.2,19.73],[-.1,19.85]]:[[.14,BT-.03],[.14,17.76],[.16,17.78],[.17,17.83],[.14,17.88],[.08,17.93],[.05,17.98],[.045,18.04],[.02,18.06],[.02,18.09],[0,18.3],[-.03,19.26],[-.01,19.28],[0,19.31],[-.02,19.34],[-.03,19.36],[-.02,19.48],[.02,19.52],[.06,19.56],[.16,19.58],[.16,19.64],[.18,19.66],[.2,19.73],[.17,19.75],[-.06,19.84]],BT-.03,19.73)});
  bake(()=>ring(W,oct(.80,.5),low?[[.04,19.82],[-.04,20.1],[.06,20.3],[.06,20.36],[-.3,20.36]]:[[.05,19.80],[.05,19.86],[0,19.9],[-.04,20.0],[-.045,20.1],[-.02,20.2],[.03,20.24],[.03,20.28],[.06,20.3],[.06,20.355],[-.3,20.36]],19.8,20.36));
  mt(MAT.PLAIN,BRZ);bake(()=>ring(W,oct(.74,.46),[[.02,20.36],[.02,20.38],[-.02,20.53],[-.3,20.545]],0,0));top(W,oct(.48,.3).reverse(),20.545);
  // garlands hung from the eight corners
  {const V=oct(.80,.5);for(let i=0;i<8;i++){const a=V[i],b=V[(i+1)%8],F=new Frame([W(...a),W(...b)]),L=F.L;F.R=null;const n=low?7:Math.round(L*26);mt(MAT.PLAIN,BRL);for(let k=0;k<n;k++){const u=(k+.5)/n,d=4*u*(1-u),s=u*L,q=.07+.012*d;lump(B,F,s,20.2-.2*d+[.022,-.016,.004][k%3],q*.75,.036,.1,-.03,(u-.5)*-1.3+(k%3-1)*.8)}for(const[h,r]of[[20.25,.055],[20.14,.045],[20.05,.05],[19.96,.04]])lump(B,F,.02,h,r,r,.1,-.01)}}
  const F=face(W,.5,A-.012);text(F,'GLADSTONE',.5,18.9,19.02,.006,.74);text(F,'1809-1898',.5,18.71,18.8,.007,.42,[150,146,136]);
  if(!low){mt(MAT.PLAIN,[150,146,136]);const Q=oct(A-.014,K);for(const h of[18.42,18.66,18.87])ring(W,Q,[[.003,h],[.003,h+.008]],0,0)}
  // a band of paving parts the setts from the flags round the steps
  {mt(MAT.YORK,[186,178,162]);const t0=YARD.glad[2]*R,A0=1.81,n=low?16:44,pt=(r,a)=>[x+Math.sin(a)*r,y+Math.cos(a)*r],quad=(...q)=>B.poly(q,[],Math.max(...q.map(p=>ctx.GH(...p)))+.012,1,ctx.triF);
    for(let i=0;i<n;i++){const a=t0-A0+2*A0*i/n,b=t0-A0+2*A0*(i+1)/n;quad(pt(4.95,b),pt(5.75,b),pt(5.75,a),pt(4.95,a))}
    for(const e of[-1,1]){const a=t0+e*(A0+.0),m=12;for(let i=0;i<m;i++){const r0=5.7+(FAR[(e+1)/2]-5.7)*i/m,r1=5.7+(FAR[(e+1)/2]-5.7)*(i+1)/m,c=Math.cos(a)*.35,s=-Math.sin(a)*.35,P=(r,k)=>{const p=pt(r,a);return[p[0]+c*k,p[1]+s*k]};quad(P(r0,-1),P(r1,-1),P(r1,1),P(r0,1))}}}
  ctx.statues.push({k:'glad',fig:1,x,y,h:20.54,hd:YARD.glad[2],s:1.77,look:LOOK});
  [['glbro',-1,1],['gledu',1,1],['glcou',1,-1],['glasp',-1,-1]].forEach(([k,e,o])=>{const d=1.95*S2,p=W(e*d,o*d);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h:17.005,hd:(YARD.glad[2]+(o>0?-e*45:-e*135)+360)%360,s:1.15,look:LOOK})});
  for(let i=0;i<pod.length;i++)ctx.colliders.push(['w',...W(...pod[i]),...W(...pod[(i+1)%pod.length])]);
  ctx.colliders.push([x,y,3.0])}
// ------------------------------------------------------------- the two air marshals
function marshal(k,o,lines,skip){const[x,y]=YARD[o],W=axes(YARD[o]),g=GR[o];B.sel(x,y,'hero');steps(x,y,[[1.24,g-.2,g+.16]]);mt(MAT.ASHLAR,PORTL);const V=oct(.50,.42,.53);
  bake(()=>ring(W,V,low?[[.2,g+.14],[.2,g+.44],[.02,g+.62],[-.03,g+1.72],[.13,g+1.88],[.13,g+1.96],[-.2,g+1.97]]:[[.2,g+.14],[.2,g+.46],[.18,g+.48],[.18,g+.5],[.12,g+.53],[.07,g+.57],[.04,g+.6],[.03,g+.64],[.01,g+.66],[-.03,g+1.68],[-.01,g+1.7],[.01,g+1.74],[.05,g+1.8],[.1,g+1.83],[.13,g+1.85],[.14,g+1.94],[.13,g+1.96],[-.2,g+1.97]],g+.14,g+1.97));
  mt(MAT.PLAIN,BRL);const P=oct(.40,.30,.43);bake(()=>ring(W,P,[[0,g+1.96],[-.01,g+2.045],[-.15,g+2.05]],0,0));top(W,oct(.27,.18,.29).reverse(),g+2.05);
  const F=face(W,.5,.495);if(!low){mt(MAT.PLAIN,[26,26,26]);lump(B,F,.5,g+1.5,.02,.032,.02);for(const e of[-1,1]){lump(B,F,.5+e*.05,g+1.505,.05,.016,.012,0,e*.08);lump(B,F,.5+e*.085,g+1.49,.03,.01,.01,0,e*-.5)}}
  for(const[t,h,s,w]of lines)text(F,t,.5,g+h,g+h+s,.006,w,[142,136,124]);
  {const S=new Frame(o==='dow'?[W(.53,.3),W(.53,-.3)]:[W(.53,.3),W(.53,-.3)]);S.R=null;mt(MAT.PLAIN,[34,34,33]);B.box(S,.12,.48,g+.8,g+1.5,-.02,.015,'flrtb')}
  if(!skip)ctx.statues.push({k,fig:1,x,y,h:g+2.05,hd:YARD[o][2],s:o==='dow'?1.33:1.47,look:o==='dow'?[[.046,.051,.051,.44],[.105,.122,.116,.55],0,160]:[[.026,.027,.030,.38],[.058,.062,.066,.46],0,160]});
  const c=.72;[[-c,c],[c,c],[c,-c],[-c,-c]].forEach((p,i,a)=>ctx.colliders.push(['w',...W(...p),...W(...a[(i+1)%4])]))}
// ------------------------------------------------------------- Dr Johnson behind the apse
function johnson(skip){const[x,y]=YARD.john,W=axes(YARD.john),g=ctx.GH(x,y)-.02;B.sel(x,y,'hero');
  mt(MAT.YORK,[168,162,150]);{const n=low?16:36;const P=Array.from({length:n},(_,i)=>{const a=-i*2*Math.PI/n;return[x+Math.sin(a)*1.35,y+Math.cos(a)*1.35]});B.poly(P,[],g+0.033,1,ctx.triF)}
  const q=(a,b=a)=>[[-a,b],[a,b],[a,-b],[-a,-b]];mt(MAT.ASHLAR,[200,200,196]);
  bake(()=>{ring(W,q(.58),low?[[0,g-.1],[0,g+0.33],[-.12,g+0.44]]:[[0,g-.1],[0,g+0.275],[-.02,g+0.297],[-.03,g+0.363],[-.07,g+0.407],[-.12,g+0.429]],g-.1,g+0.44);
    ring(W,q(.36,.35),low?[[.03,g+0.66],[0,g+0.748],[-.01,g+1.782],[.07,g+1.87],[.07,g+1.925],[-.1,g+1.947]]:[[.05,g+0.638],[.05,g+0.682],[.02,g+0.715],[0,g+0.759],[-.01,g+1.76],[.01,g+1.782],[.03,g+1.815],[.07,g+1.848],[.08,g+1.914],[.05,g+1.936],[-.1,g+1.958]],g+0.638,g+1.958);ring(W,q(.31,.30),[[0,g+1.936],[0,g+2.046],[-.2,g+2.052]],0,0)});
  mt(MAT.PLAIN,[44,44,42]);bake(()=>ring(W,q(.47),[[0,g+0.407],[-.02,g+0.462],[-.07,g+0.605],[-.08,g+0.66]],0,0));if(!low)for(let i=0;i<4;i++){const V=q(.455),a=V[i],b=V[(i+1)%4],F=new Frame([W(...b),W(...a)]);const G=new Frame([W(...a),W(...b)]);G.R=null;for(let k=0;k<22;k++)lump(B,G,.05+((k*.377)%1)*.8,g+0.451+((k*.618)%1)*.15,.045,.03,.05,-.04-((k*.618)%1)*.05,k*1.7)}
  mt(MAT.PLAIN,BRL);top(W,q(.2,.2).reverse(),g+2.123);bake(()=>ring(W,q(.27,.27),[[0,g+2.046],[-.01,g+2.118],[-.1,g+2.123]],0,0));
  // the bronze medallion and the lettering
  const F=face(W,.5,.352);mt(MAT.PLAIN,BRL);slabQ(F,oval(.5,g+1.225,.155,.2,low?8:18),0,.02);if(!low){mt(MAT.PLAIN,[74,76,72]);slabQ(F,oval(.49,g+1.232,.07,.09,10),.02,.045);for(const[u,h,a,b]of[[.535,1.17,.05,.07],[.55,1.1,.045,.05],[.44,1.1,.025,.03],[.5,1.2,.06,.035],[.5,1.02,.05,.03]])lump(B,F,u,g+h,a,b,.05)}
  text(F,'SAMUEL JOHNSON',.5,g+1.65,g+1.705,.006,.5);if(!low){text(F,'CRITIC ESSAYIST PHILOLOGIST',.5,g+1.562,g+1.59,.006,.48);text(F,'BIOGRAPHER WIT POET MORALIST',.5,g+1.524,g+1.551,.006,.5);text(F,'PERCY FITZGERALD F.S.A.',.5,g+0.957,g+0.99,.006,.46);text(F,'1910',.5,g+0.814,g+0.847,.006,.08)}
  for(const e of[1,-1]){const S=new Frame(e>0?[W(.352,.3),W(.352,-.3)]:[W(-.352,-.3),W(-.352,.3)]);S.R=null;mt(MAT.PLAIN,BRL);B.box(S,.1,.5,g+1.045,g+1.452,0,.02,'flrtb');if(!low)for(let k=0;k<7;k++)lump(B,S,.15+k*.05,g+1.188+.07*(k%3),.035,.07,.05)}
  if(!skip)ctx.statues.push({k:'johnson',fig:1,x,y,h:g+2.123,hd:YARD.john[2]-16,s:1.15,look:[[.030,.032,.032,.42],[.066,.073,.071,.5],0,165]});
  const c=.58;[[-c,c],[c,c],[c,-c],[-c,-c]].forEach((p,i,a)=>ctx.colliders.push(['w',...W(...p),...W(...a[(i+1)%4])]))}
// ------------------------------------------------------------- posts and chains before the west front; iron posts at the edge of the forecourt
const POSTS=[-11.2,-8.8,-6.4,-4.0,-1.6,1.6,4.0,6.4,8.8,11.2],IRON=[[573.0,368.2],[572.5,364.4],[572.7,360.7],[573.6,357.0],[577.2,346.6]];
function posts(P){const H=(x,y)=>ctx.GH(x,y),pt=POSTS.map(s=>P(s,-3.4)),n=low?6:10;B.sel(...pt[4],'hero');
  for(const[x,y]of pt){const g=H(x,y);mt(MAT.ASHLAR,GREY);B.lathe(x,y,[[.13,g-.05],[.13,g+.05],[.115,g+.08],[.10,g+.7],[.085,g+.78],[.045,g+.84],[0,g+.86]],n);ctx.colliders.push([x,y,.16])}
  mt(MAT.PLAIN,[34,34,35]);for(let i=0;i<pt.length-1;i++){if(i===4)continue;const a=pt[i],b=pt[i+1],F=new Frame([a,b]),m=low?4:9,y0=H(...a)+.68,y1=H(...b)+.68;F.R=null;const Y=u=>y0+(y1-y0)*u-.26*4*u*(1-u);for(let k=0;k<m;k++){const u=k/m,v=(k+1)/m;for(const[z,w]of[[.012,1],[-.012,-1]])B.q(F,[u*F.L,Y(u)-.014,z],[v*F.L,Y(v)-.014,z],[v*F.L,Y(v)+.014,z],[u*F.L,Y(u)+.014,z],[0,0,w]);B.q(F,[u*F.L,Y(u)+.014,.012],[v*F.L,Y(v)+.014,.012],[v*F.L,Y(v)+.014,-.012],[u*F.L,Y(u)+.014,-.012],[0,1,0],'t')}}
  for(const[x,y]of IRON){const g=H(x,y);mt(MAT.PLAIN,[24,24,26]);B.lathe(x,y,[[.11,g-.05],[.11,g+.12],[.08,g+.16],[.07,g+.8],[.095,g+.82],[.095,g+.88],[.06,g+.95],[0,g+1.0]],low?6:10);ctx.colliders.push([x,y,.14])}}
export const yardPlan=(x,y,m)=>{const d=(k,r)=>Math.hypot(x-YARD[k][0],y-YARD[k][1])<r+m;return d('glad',4.6)||d('dow',1.6)||d('har',1.6)||d('john',1.5)};
export function clementYard(c,{scansIn,P}){ctx=c;B=c.B;low=!!B.low;B.R=null;const has=k=>{const[x,y]=YARD[k],m=k==='john'?12:3.5;return!!scansIn?.([x-m,y-m,x+m,y+m])};
  gladstone();
  marshal('dowding','dow',[['AIR CHIEF MARSHAL',1.33,.045,.46],['LORD DOWDING',1.24,.065,.48],['BARON OF BENTLEY PRIORY',1.14,.03,.42],['COMMANDER-IN-CHIEF',1.0,.03,.34],['FIGHTER COMMAND',.94,.03,.3],['ROYAL AIR FORCE',.88,.03,.28],['1936-1940',.81,.03,.17]],has('dow'));
  marshal('harris','har',[['MARSHAL OF',1.35,.045,.24],['THE ROYAL AIR FORCE',1.27,.045,.42],['SIR ARTHUR HARRIS BT',1.17,.06,.58],['COMMANDER-IN-CHIEF',1.0,.03,.34],['BOMBER COMMAND',.94,.03,.32],['ROYAL AIR FORCE',.88,.03,.28],['1942-1945',.81,.03,.17]],has('har'));
  johnson(has('john'));posts(P);
  for(const[s,y,a]of[[1.1,41.05,0],[-4.3,39.7,.62],[6.2,39.0,-.75]]){const c=Math.cos(a),n=Math.sin(a),L=(u,v)=>P(s+u*c+v*n,y-u*n*-1+v*c),[gx,gy]=P(s,y),g=ctx.GH(gx,gy);B.sel(gx,gy,'hero');mt(MAT.ASHLAR,GREY);const bx=(u0,u1,v0,v1,h0,h1,f)=>{const Q=[[u0,v1],[u1,v1],[u1,v0],[u0,v0]];for(let i=0;i<4;i++){const A=L(...Q[i]),Z=L(...Q[(i+1)%4]);let F=new Frame([Z,A]);F.R=null;B.panel(F,0,F.L,h0,h1)}B.poly(Q.map(q=>L(...q)).reverse(),[],h1,1,ctx.triF)};bx(-.75,.75,-.22,.22,g+.38,g+.47);for(const e of[-.5,.5])bx(e-.1,e+.1,-.15,.15,g-.05,g+.38);ctx.colliders.push([...L(-.4,0),.35],[...L(.4,0),.35])}}
// the lane between the forecourt and the church door is laid in setts and carries no lines
const LANE=[[572.3,374.6],[572.1,364],[573.2,356],[576.6,346.6],[584,350],[582.2,357],[581,366],[583,377.5],[574.4,373.5]],LA=(x,y)=>{let k=false;for(let i=0,j=LANE.length-1;i<LANE.length;j=i++){const[a,b]=LANE[i],[c,d]=LANE[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)k=!k}return k},FC=(x,y)=>{const a=x-YARD.glad[0],b=y-YARD.glad[1],r=Math.hypot(a,b),t=YARD.glad[2]*Math.PI/180,f=(a*Math.sin(t)+b*Math.cos(t))/r;return r>5.3&&r<(f>.35?11.5:17)&&f>-.237},FAR=[16.8,15.6];
export function yardGround(D){const near=(x,y,m)=>LANE.some(([a,b])=>Math.hypot(x-a,y-b)<m);
  if(D.mk)D.mk=D.mk.flatMap(([t,c])=>{const o=[];let run=[];for(let i=0;i<c.length;i+=2){const x=c[i]/100,y=c[i+1]/100;if(x>571.5&&x<583&&y>346.8&&y<374){if(run.length>=4)o.push([t,run]);run=[]}else run.push(c[i],c[i+1])}if(run.length>=4)o.push([t,run]);return o});
  const g=D.g;if(!g?.i)return;const nv=[...g.v],o=[],mid=new Map(),M2=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(!mid.has(k)){mid.set(k,nv.length/3);nv.push(Math.round((nv[a*3]+nv[b*3])/2),Math.round((nv[a*3+1]+nv[b*3+1])/2),nv[a*3+2])}return mid.get(k)},dup=new Map(),sett=a=>{if(!dup.has(a)){dup.set(a,nv.length/3);nv.push(nv[a*3],nv[a*3+1],2)}return dup.get(a)};
  const go=(q,n)=>{const p=q.map(a=>[nv[a*3]/100,nv[a*3+1]/100]),X=p.map(v=>v[0]),Y=p.map(v=>v[1]);const C=nv[q[0]*3+2],far=(x0,x1,y0,y1)=>Math.max(...X)<x0||Math.min(...X)>x1||Math.max(...Y)<y0||Math.min(...Y)>y1;if(C!==1&&C!==0||C===1&&far(572,584,346.5,377.6)||C===0&&far(545,580,336,372))return o.push(...q);const inP=C?LA:FC;const d=(i,j)=>Math.hypot(p[i][0]-p[j][0],p[i][1]-p[j][1]),cx=(X[0]+X[1]+X[2])/3,cy=(Y[0]+Y[1]+Y[2])/3;const k=p.filter(v=>inP(...v)).length,M=Math.max(d(0,1),d(1,2),d(2,0));if(!n||M<.35||M<(C?6:1.6)&&k===3||M<1.5&&!k&&!inP(cx,cy))return o.push(...(inP(cx,cy)?q.map(sett):q));const[a,b,c]=q,x=M2(a,b),y=M2(b,c),z=M2(c,a);for(const r of[[a,x,z],[x,b,y],[z,y,c],[x,y,z]])go(r,n-1)};
  for(let i=0;i<g.i.length;i+=3)go([g.i[i],g.i[i+1],g.i[i+2]],9);D.g={...g,v:nv,i:o}}
