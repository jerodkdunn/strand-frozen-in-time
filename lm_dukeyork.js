// The Duke of York Column and Steps (Benjamin Dean Wyatt, 1831-34), King George III in Cockspur Street (Matthew Cotes Wyatt, 1836)
// and the Royal Marines memorial in the Mall (Adrian Jones, 1903). Set out from photographs whose cameras were solved together.
import{Frame,MAT}from'./builder.js?v=3d391b97';import{sign}from'./facade.js?v=3d391b97';
const PI=Math.PI,S1=1/2048,cor=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
// ---- a set-out: local u to the right and v toward whoever looks at the front, h above the base level
function place(cx,cy,hd,G){const a=hd*PI/180,N=[Math.sin(a),Math.cos(a)],T=[-N[1],N[0]];return{cx,cy,hd,G,T,N,W:(u,v)=>[cx+u*T[0]+v*N[0],cy+u*T[1]+v*N[1]],D:(a,b)=>[a*T[0]+b*N[0],a*T[1]+b*N[1]],inv:(x,y)=>{x-=cx;y-=cy;return[x*T[0]+y*T[1],x*N[0]+y*N[1]]}}}
const COL=place(-633.51,-387.91,149.74,11.55),GEO=place(-547.8,-222.3,243,10.75),MAR=place(-478.7,-360.5,150,7.3);
// drawing tools in those axes
function kit(ctx,L){const{B,triF}=ctx,low=B.low,{W,D,G}=L;
  const set=(m,c,bake)=>{B.m=m;B.c=c;B.bake=!!bake},kind=(k,u=0,v=0)=>B.sel(...W(u,v),k);
  const V=(p,n,a,b,ao=1)=>{const q=W(p[0],p[1]),m=D(n[0],n[1]);return B.v(q[0],q[1],p[2]+G,m[0],m[1],n[2],a,b,S1,S1,ao)};
  const face=(P,n,ao,o=[0,0])=>{let c=cor(sub(P[1],P[0]),sub(P[2],P[0]));const l=Math.hypot(...c)||1;c=c.map(z=>z/l);if(c[0]*n[0]+c[1]*n[1]+c[2]*n[2]<0)c=c.map(z=>-z);const e=Math.hypot(c[0],c[1]),i=P.map((p,k)=>V(p,c,(e>.3?(p[0]*-c[1]+p[1]*c[0])/e:p[0])+40+o[0],(e>.3?p[2]:p[1])+o[1],Array.isArray(ao)?ao[k]:ao));B.tri(i[0],i[1],i[2]);if(P.length>3)B.tri(i[0],i[2],i[3])};
  const grid=(g,n0,ao=()=>1)=>{const a=g.length,b=g[0].length,id=g.map((r,i)=>r.map((p,j)=>{const q=cor(sub(g[Math.min(a-1,i+1)][j],g[Math.max(0,i-1)][j]),sub(r[Math.min(b-1,j+1)],r[Math.max(0,j-1)]));let l=Math.hypot(...q)||1;const o=n0(p,i,j);if(q[0]*o[0]+q[1]*o[1]+q[2]*o[2]<0)l=-l;return V(p,q.map(z=>z/l),i*.1,p[2],ao(i/(a-1),j/(b-1)))}));for(let i=0;i<a-1;i++)for(let j=0;j<b-1;j++){B.tri(id[i][j],id[i+1][j],id[i+1][j+1]);B.tri(id[i][j],id[i+1][j+1],id[i][j+1])}};
  const rect=(a,b,cu=0,cv=0)=>d=>{const A=a+d,C=b+d;return[[[A,-C],[A,C],[1,0]],[[A,C],[-A,C],[0,1]],[[-A,C],[-A,-C],[-1,0]],[[-A,-C],[A,-C],[0,-1]]].map(([p,q,n])=>({p:[[p[0]+cu,p[1]+cv],[q[0]+cu,q[1]+cv]],n:[n,n]}))};
  // any convex or concave outline, run anticlockwise in (u,v), pushed out along mitred corners; flat sides
  const poly=P=>d=>{const n=P.length,N=P.map((p,i)=>{const q=P[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]);return[(q[1]-p[1])/l,-(q[0]-p[0])/l]}),M=P.map((p,i)=>{const a=N[(i+n-1)%n],b=N[i],k=1+a[0]*b[0]+a[1]*b[1];return[p[0]+(a[0]+b[0])/k*d,p[1]+(a[1]+b[1])/k*d]});return P.map((p,i)=>({p:[M[i],M[(i+1)%n]],n:[N[i],N[i]]}))};
  const disc=(cu,cv,r0,a0=0,a1=2*PI,n=low?12:28)=>d=>{const p=[],m=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push([cu+Math.cos(a)*(r0+d),cv+Math.sin(a)*(r0+d)]);m.push([Math.cos(a),Math.sin(a)])}return[{p,n:m}]};
  const thin=P=>{if(!low)return P;let l=P[0];return P.filter((q,i)=>i===0||i===P.length-1||Math.hypot(q[0]-l[0],q[1]-l[1])>.085?(l=q,true):false)};
  const skin=(loop,pr)=>{pr=thin(pr);for(let j=0;j<pr.length-1;j++){const[d0,h0]=pr[j],[d1,h1]=pr[j+1];let nd=h1-h0,nh=d0-d1;const l=Math.hypot(nd,nh)||1;nd/=l;nh/=l;const A=loop(d0),C=loop(d1),a0=nh<-.3?.5:nh>.3?1:.9,a1=nh<-.3?.62:1;let s=0;A.forEach((r,k)=>{const q=C[k],id=[];for(let i=0;i<r.p.length;i++){if(i)s+=Math.hypot(r.p[i][0]-r.p[i-1][0],r.p[i][1]-r.p[i-1][1]);const n=[r.n[i][0]*nd,r.n[i][1]*nd,nh],t=Math.abs(nh)>.8;id.push(V([...r.p[i],h0],n,t?r.p[i][0]:s,t?r.p[i][1]:h0,a0),V([...q.p[i],h1],n,t?q.p[i][0]:s,t?q.p[i][1]:h1,a1))}for(let i=0;i<r.p.length-1;i++){const a=id[i*2],b=id[i*2+2],c=id[i*2+3],e=id[i*2+1];B.tri(a,b,c);B.tri(a,c,e)}})}};
  const lid=(loop,d,h,up=1)=>{const q=[];for(const r of loop(d))for(const p of r.p){const l=q[q.length-1];if(!l||Math.hypot(l[0]-p[0],l[1]-p[1])>1e-3)q.push(p)}if(Math.hypot(q[0][0]-q.at(-1)[0],q[0][1]-q.at(-1)[1])<1e-3)q.pop();B.poly(q.map(p=>W(...p)),[],h+G,up,triF)};
  const box=(u0,u1,v0,v1,h0,h1,f='nsewt',ao=1)=>{const a=[u0,v0],b=[u1,v0],c=[u1,v1],d=[u0,v1],q=(p,r,n,m=ao)=>face([[...p,h0],[...r,h0],[...r,h1],[...p,h1]],n,[m*.9,m*.9,m,m]);if(f.includes('s'))q(a,b,[0,-1,0]);if(f.includes('e'))q(b,c,[1,0,0]);if(f.includes('n'))q(c,d,[0,1,0]);if(f.includes('w'))q(d,a,[-1,0,0]);if(f.includes('t'))face([[...a,h1],[...b,h1],[...c,h1],[...d,h1]],[0,0,1],ao);if(f.includes('b'))face([[...a,h0],[...b,h0],[...c,h0],[...d,h0]],[0,0,-1],ao*.5)};
  const lathe=(u,v,pr,n,o)=>{const q=W(u,v);B.lathe(q[0],q[1],pr.map(p=>[p[0],p[1]+G]),n,o)};
  // a round bar along a run of points
  const bar=(P,r,n=6)=>{if(low)n=Math.min(n,4);const R=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];let t=sub(b,a);const l=Math.hypot(...t)||1;t=t.map(z=>z/l);let x=Math.abs(t[2])>.9?[1,0,0]:[0,0,1],y=cor(t,x);const m=Math.hypot(...y);y=y.map(z=>z/m);x=cor(y,t);const k=Array.isArray(r)?r[i]:r;return Array.from({length:n+1},(_,j)=>{const a=j*2*PI/n,c=Math.cos(a),s=Math.sin(a),q=[0,1,2].map(k=>x[k]*c+y[k]*s);return V(p.map((z,e)=>z+q[e]*k),q,j*.1,i*.1)})});for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){B.tri(R[i][j],R[i+1][j],R[i+1][j+1]);B.tri(R[i][j],R[i+1][j+1],R[i][j+1])}};
  // a wall frame between two local points, seen from the side its right hand points to
  const frame=(a,b)=>{const F=new Frame([W(...a),W(...b)]);F.R=null;return F};
  return{B,ctx,L,G,W,low,set,kind,V,face,grid,rect,poly,disc,skin,lid,box,lathe,bar,frame,thin}}
// ---- the steps: three flights of nine between high walls
const ST={w:9.5,v:12.5,t:.36,l:4.5,r:.158,h:-.51,wv:3.5,we:32.5,sv:46,far:31.1,ph:-.35},FOOT=ST.h-27*ST.r,ROOM=17.6;
const fc=v=>FOOT-Math.max(0,Math.min(1,(v-31)/15))*.32;
function stepH(v){if(v<ST.v)return ST.h*Math.max(0,Math.min(1,(v-4)/(ST.v-4)));let h=ST.h,q=ST.v;for(let f=0;f<3;f++){const e=q+8*ST.t;if(v<e)return h-ST.r*(Math.floor((v-q)/ST.t)+1);h-=9*ST.r;if(f<2&&v<e+ST.l)return h;q=e+ST.l}return fc(v)}
function level(u,v){const a=Math.abs(u);if(v<4||v>ST.sv)return null;if(a<ST.w)return stepH(v);if(v<ST.we&&a<ROOM)return .38;if(v>=ST.we-1.1&&a<ST.far)return ST.ph;return null}
export function deck(x,y){const h=level(...COL.inv(x,y));return h===null?null:h+COL.G}
// the survey's ground is opened along straight lines where the steps and terraces go
function cut(M,L,boxes){const V=Array.from(M.g.v),I=M.g.i,o=[];let T=[];for(let i=0;i<I.length;i+=3)T.push([0,1,2].map(k=>{const q=I[i+k];return[...L.inv(V[q*3]/100,V[q*3+1]/100),V[q*3+2],q]}));
  const add=p=>{if(p[3]>=0)return p[3];const q=L.W(p[0],p[1]);V.push(Math.round(q[0]*100),Math.round(q[1]*100),p[2]);return p[3]=V.length/3-1};
  for(const[u0,u1,v0,v1]of boxes){const E=[[-1,0,-u0],[1,0,u1],[0,-1,-v0],[0,1,v1]],N=[];for(const t of T){if(Math.max(...t.map(p=>p[0]))<=u0||Math.min(...t.map(p=>p[0]))>=u1||Math.max(...t.map(p=>p[1]))<=v0||Math.min(...t.map(p=>p[1]))>=v1){N.push(t);continue}
      let P=t;const out=[];for(const[a,b,c]of E){const f=p=>p[0]*a+p[1]*b-c,I_=[],O=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],d=f(p),e=f(q);(d<=0?I_:O).push(p);if((d<0&&e>0)||(d>0&&e<0)){const k=d/(d-e),m=[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,p[2],-1];I_.push(m);O.push(m)}});if(O.length>2)out.push(O);P=I_;if(P.length<3)break}
      if(P.length<3){N.push(t);continue}for(const q of out)for(let i=1;i<q.length-1;i++)N.push([q[0],q[i],q[i+1]])}T=N}
  for(const t of T)o.push(add(t[0]),add(t[1]),add(t[2]));M.g={...M.g,v:V,i:o}}
export function plan(ctx){const{D:M,inst}=ctx,in1=q=>level(...COL.inv(q[0],q[1]))!==null;
  const T=M.pt.tree,h=[],t=[];T.forEach((q,i)=>{const[u,v]=COL.inv(...q);{const[a,b]=GEO.inv(...q);if(Math.hypot(a,b)<2.6||Math.hypot(...MAR.inv(...q))<3)return}if(Math.hypot(u,v)<9||in1(q)&&Math.abs(u)<14.5)return;t.push(q);h.push(Math.hypot(...GEO.inv(...q))<17?M.th[i]+Math.max(0,185-M.th[i]%1000):M.th[i])});
  // the planes that stand on the terraces either side of the steps
  if(!ctx.guest)for(const[u,v,z]of TREES){t.push(COL.W(u,v));h.push(z)}M.pt.tree=t;M.th=h;
  for(const k in inst)if(Array.isArray(inst[k])&&k!=='tree')inst[k]=inst[k].filter(q=>{const g=GEO.inv(q[0],q[1]);if(Math.abs(g[0])<1&&Math.abs(g[1])<2.2||Math.hypot(...MAR.inv(q[0],q[1]))<2.4)return false;const[u,v]=COL.inv(q[0],q[1]);return k==='person'?!(Math.hypot(u,v)<4.4||in1(q)&&(Math.abs(u)>8.9||v>12.3&&v<30.5)):!(k==='bollard'?v>-3&&v<50&&Math.abs(u)<10:in1(q)||Math.hypot(u,v)<4.6)});
  M.fence=M.fence.map(f=>{const l=f[1].map(p=>COL.inv(...p));if(f[0]!==1||!l.some(p=>Math.abs(p[0]+11.1)<1&&Math.abs(p[1]-46.1)<1))return f;const q=COL.W(-ST.far,45.7);return[f[0],[f[1][0],q],...f.slice(2)]});
  cut(M,COL,[[-ROOM,ROOM,4,ST.we],[-ST.far,ST.far,ST.we-1.1,ST.sv]]);
  for(const b of M.b)if(b.i===28412){b.h=18.6;b.f=4;b.rf='flat'}
  const g=M.hc;if(g&&!g.york){g.york=1;const v=Float32Array.from(g.v);for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const[u,w]=COL.inv(g.x0+i*g.d,g.y0+j*g.d),z=w>ST.we-3&&Math.abs(u)>ST.w&&w<ST.sv+1&&Math.abs(u)<ST.far+4?-5.05:level(u,w);if(z!==null)v[j*g.nx+i]=(z+COL.G)*100}g.v=v}}
const TREES=[[-12.0,7.5,190],[-12.8,17,165],[12.4,6.5,175],[12.8,14,165]];
export function build(ctx){const{B}=ctx;B.flag=0;B.emis=0;B.ao=1;B.R=null;const K=kit(ctx,COL);
  pedestal(K);shaft(K);gallery(K);steps(K);walls(K);lanterns(K);B.flag=0;B.bake=false;
  kingsPlinth(kit(ctx,GEO));marinesPlinth(kit(ctx,MAR));B.flag=0;B.bake=false;
  // horse and rider are two castings that stand in one place, as they were carved apart
  const[gx,gy]=GEO.W(-.035,0);for(const k of['george3','george3r'])ctx.statues.push({k,fig:1,x:gx,y:gy,h:GEO.G+2.622,hd:GEO.hd,s:1.15,look:[[.0105,.0108,.0115,.42],[.026,.031,.030,.46],0,120]});
  ctx.statues.push({k:'yorkduke',fig:1,x:COL.cx,y:COL.cy,h:COL.G+37.60,hd:COL.hd,s:2.46,look:[[.038,.053,.046,.50],[.095,.205,.172,.72],0,120]})}
const GREY=[152,146,140],BLUE=[138,136,131],PINK=[166,148,139],IRON=[24,25,27],WALL=[178,171,155],CREAM=[224,208,178];
// ---- pedestal: grey granite, door and tablet toward the Mall
function pedestal(K){const{B,set,kind,skin,lid,rect,box,face,frame,ctx,low}=K,sq=rect(0,0);kind('hero');
  set(MAT.GRANITE,BLUE,true);skin(sq,[[3.04,-.3],[3.04,.3],[2.98,.37],[2.84,.48],[2.84,.56]]);
  const A=[.56,1.48,2.42,3.44],c=i=>GREY.map(z=>z*(1+[.02,-.03,.015][i]));
  for(let i=0;i<3;i++){set(MAT.GRANITE,c(i),true);skin(sq,[[2.82,A[i]],[2.82,A[i+1]-.012],[2.805,A[i+1]-.006],[2.82,A[i+1]]])}
  set(MAT.GRANITE,BLUE,true);skin(sq,[[2.82,3.44],[2.86,3.46],[2.86,3.57],[2.88,3.59],[2.895,3.64],[2.94,3.69],[3.0,3.72],[3.0,3.745],[3.05,3.75],[3.07,3.84],[3.04,3.88],[2.96,3.92],[2.86,3.99],[2.79,4.09],[2.76,4.20],[2.75,4.28],[2.75,4.49]]);lid(sq,2.75,4.49);
  set(MAT.GRANITE,[158,152,143],true);skin(sq,[[2.57,4.49],[2.57,5.30]]);lid(sq,2.57,5.30);B.bake=false;
  // joints
  set(MAT.PLAIN,[104,100,94]);if(!low)for(const[h0,h1,d,U]of[[.57,1.47,2.823,[-1.7,1.5]],[1.49,2.41,2.823,[-.95,1.0,2.1]],[2.43,3.42,2.823,[-1.85,1.15]],[4.30,4.48,2.753,[-1.5,1.4]],[4.5,5.29,2.573,[-1,.8]]])for(const a of U)for(const s of[1,-1]){face([[a-.007,s*d,h0],[a+.007,s*d,h0],[a+.007,s*d,h1],[a-.007,s*d,h1]],[0,s,0],1);face([[s*d,a-.007,h0],[s*d,a+.007,h0],[s*d,a+.007,h1],[s*d,a-.007,h1]],[s,0,0],1)}
  // door
  const F=frame([-3,2.82],[3,2.82]),o=3-.01,G=K.G;const at=z=>z+o;
  set(MAT.GRANITE,[158,153,144]);for(const s of[-1,1]){const a=at(s*.57);B.box(F,a-.11,a+.11,G-.05,G+1.73,0,.07,'flr');B.box(F,at(s*.68)-.03,at(s*.68)+.03,G-.05,G+1.76,0,.1,'flrt')}B.box(F,at(-.46),at(.46),G+1.48,G+1.70,0,.07,'fb');B.box(F,at(-.71),at(.71),G+1.70,G+1.76,0,.1,'flrtb');
  set(MAT.PLAIN,[96,70,40]);B.panel(F,at(-.46),at(.46),G-.1,G+1.48,.012,[.8,.8,.5,.5]);if(!low){set(MAT.PLAIN,[116,86,50]);for(const z of[-.43,-.02,.39])B.box(F,at(z),at(z+.05),G,G+1.46,.01,.035,'flrt');for(const y of[.02,.48,.58,.98,1.08,1.42])B.box(F,at(-.43),at(.44),G+y,G+y+.05,.01,.036,'ftb');set(MAT.PLAIN,[40,34,28]);for(const z of[-.40,-.2,.0,.2,.42])for(const y of[.15,.3,.45,.6,.75,.9,1.05,1.2,1.35])B.box(F,at(z)-.014,at(z)+.014,G+y,G+y+.028,.01,.05,'flrtb')}
  // bronze tablet
  set(MAT.PLAIN,[52,53,54]);B.box(F,at(-.58),at(.58),G+2.29,G+2.93,0,.035,'flrtb');set(MAT.PLAIN,[74,74,74]);B.box(F,at(-.55),at(.55),G+2.32,G+2.90,.03,.04,'f');
  ['FREDERICK DUKE OF YORK','COMMANDER IN CHIEF','OF THE BRITISH ARMY','1763 - 1827'].forEach((t,i)=>{const w=[.98,.74,.8,.46][i],q=ctx.txt(t,'serif');sign(B,F,at(-w/2),at(w/2),G+2.76-i*.13,G+2.86-i*.13,.046,q,[150,146,134])});
  const P=[[-3,-3],[3,-3],[3,3],[-3,3]];P.forEach((p,i)=>ctx.colliders.push(['w',...K.W(...p),...K.W(...P[(i+1)%4])]))}
// ---- shaft of pink Peterhead granite: twenty-four courses, pale joints
function shaft(K){const{B,set,kind,lathe,low,V}=K,n=low?20:36;kind('hero');
  const tor=[];for(let i=0;i<=(low?5:10);i++){const a=-PI/2+PI*i/(low?5:10);tor.push([2.0+.5*Math.cos(a),5.80+.5*Math.sin(a)])}
  set(MAT.GRANITE,[158,147,139],true);lathe(0,0,[[2.0,5.30],...tor.slice(1),[1.93,6.31],[1.93,6.44],[1.88,6.47]],n);
  const H0=6.47,H1=32.22,N=24,r=h=>{const t=(h-6.9)/(H1-6.9);return 1.768-.158*Math.pow(Math.max(0,t),1.25)},z=i=>H0+(H1-H0)*i/N;
  for(let i=0;i<N;i++){const k=1+.018*Math.sin(i*2.4)+.012*Math.sin(i*5.1);set(MAT.GRANITE,[PINK[0]*k,PINK[1]*k*(1+.012*Math.sin(i*3.3)),PINK[2]*k],true);const a=z(i)+.011,b=z(i+1)-.011;if(low){if(i%4)continue;const e=z(i+4);set(MAT.GRANITE,PINK,true);lathe(0,0,i?[[r(a),a],[r(e),e]]:[[1.88,6.47],[1.80,6.62],[r(6.9),6.95],[r(e),e]],n);continue}
    lathe(0,0,i?[[r(a),a],[r(b),b]]:[[1.88,6.47],[1.825,6.55],[1.79,6.68],[1.77,6.9],[r(b),b]],n);B.bake=false;
    if(i<N-1){set(MAT.PLAIN,[190,178,166]);lathe(0,0,[[r(b)+.001,b],[r(b)+.001,z(i+1)+.011]],n)}
    for(let j=0;j<8;j++){const c=(j+(i%2)*.5+.13*Math.sin(i*7+j*3))*PI/4,w=.006,R0=r(a)+.004,R1=r(b)+.004,g=[[c-w,R0,a],[c+w,R0,a],[c+w,R1,b],[c-w,R1,b]].map(([t,R,h])=>V([Math.cos(t)*R,Math.sin(t)*R,h],[Math.cos(t),Math.sin(t),0],0,h));B.tri(g[0],g[1],g[2]);B.tri(g[0],g[2],g[3])}}
  // necking and echinus
  set(MAT.GRANITE,[176,160,148],true);const Q=[];for(let i=0;i<=(low?4:8);i++){const a=-PI/2*.92+PI/2*i/(low?4:8)*1.04;Q.push([1.69+.37*Math.cos(a),32.79+.31*Math.sin(a)])}
  lathe(0,0,[[1.61,32.22],[1.645,32.24],[1.645,32.30],[1.62,32.32],[1.62,32.36],[1.67,32.38],[1.67,32.43],[1.69,32.45]],n);set(MAT.GRANITE,[166,155,143],true);lathe(0,0,[[1.69,32.45],...Q.slice(1),[2.02,32.86]],n)}
// ---- the gallery: dark abacus with its iron railing, the drum and its cap
function gallery(K){const{B,set,kind,lathe,skin,lid,rect,box,low,frame,ctx}=K,n=low?18:32,sq=rect(0,0);kind('hero');
  set(MAT.GRANITE,[52,50,50],true);lid(sq,2.12,32.86,-1);skin(sq,[[2.12,32.86],[2.12,33.38],[2.10,33.43]]);lid(sq,2.10,33.43);
  set(MAT.GRANITE,[166,150,143],true);lathe(0,0,[[1.43,33.43],[1.43,35.60]],n);set(MAT.GRANITE,[104,95,91],true);
  lathe(0,0,[[1.43,35.60],[1.45,35.62],[1.45,35.70],[1.48,35.76],[1.55,35.84],[1.59,35.88],[1.59,36.01],[1.56,36.04],[1.49,36.08]],n);set(MAT.GRANITE,[150,136,131],true);
  lathe(0,0,[[1.45,36.08],[1.41,36.2],[1.385,36.40],[1.36,36.43],[1.14,36.47],[1.11,36.53],[1.10,36.86],[1.095,36.94],[1.06,37.05],[.99,37.14],[.90,37.17],[.72,37.19]],n);set(MAT.PLAIN,[40,48,42],true);lathe(0,0,[[.66,37.15],[.66,37.50],[.62,37.56],[0,37.58]],n);B.bake=false;
  kind('hi');set(MAT.PLAIN,IRON);const r=2.07,h0=33.43,h1=34.68;
  for(const[a,b]of[[[-r,r],[r,r]],[[r,r],[r,-r]],[[r,-r],[-r,-r]],[[-r,-r],[-r,r]]]){const F=frame(a,b),G=K.G;for(const q of[h1-.05,h0+.1])B.box(F,0,F.L,G+q,G+q+.05,-.025,.025,'fbt'),set(MAT.PLAIN,IRON);const X=frame(b,a);for(const q of[h1-.05,h0+.1])B.box(X,0,X.L,G+q,G+q+.05,-.025,.025,'f');
    for(let i=0;i<3;i++){const s=F.L*i/3;B.box(F,s-.025,s+.025,G+h0,G+h1,-.025,.025,'flr');B.box(X,s-.025,s+.025,G+h0,G+h1,-.025,.025,'flr');if(!low){set(MAT.LEAD,[88,87,84]);B.box(F,s-.09,s+.09,G+h0-.06,G+h0+.035,-.1,.075,'flrt');set(MAT.PLAIN,IRON)}
      for(let k=1;k<10;k++){const c=s+F.L/3*k/10;B.q(F,[c-.011,G+h0+.1,0],[c+.011,G+h0+.1,0],[c+.011,G+h1,0],[c-.011,G+h1,0],[0,0,1]);B.q(X,[c-.011,G+h0+.1,0],[c+.011,G+h0+.1,0],[c+.011,G+h1,0],[c-.011,G+h1,0],[0,0,1])}}}}
// ---- the steps and their landings
function steps(K){const{B,set,kind,face,low,V,bar,box}=K,w=ST.w;let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const row=(h1,h0,v,v1,end)=>{kind('base',0,v);const n=low?1:9,X=[-w];for(let i=1;i<n;i++)X.push(-w+2*w*(i+(rn()-.5)*.6)/n);X.push(w);for(let i=0;i<n;i++){const k=.93+rn()*.14,a=X[i],b=X[i+1];set(MAT.GRANITE,[124*k,118*k,108*k],true);face([[a,v,h0],[b,v,h0],[b,v,h1],[a,v,h1]],[0,1,0],[.62,.62,.95,.95],[i*.7,v]);
      const c=.95+rn()*.1;set(end?MAT.YORK:MAT.GRANITE,end?[184,172,150]:[186*c,178*c,163*c],true);face([[a,v,h1],[b,v,h1],[b,v1,h1],[a,v1,h1]],[0,0,1],[1,1,end?.95:.72,end?.95:.72])}};
  let h=ST.h,v=ST.v,pv=null;
  // the top: paved ground that falls to the first step
  kind('base',0,8);set(MAT.YORK,[176,166,150],true);for(const[a,b]of[[4,8.25],[8.25,12.2]])face([[-w,a,stepH(a)],[w,a,stepH(a)],[w,b,stepH(b)],[-w,b,stepH(b)]],[0,0,1],1);
  let back=12.2;for(let f=0;f<3;f++){for(let i=0;i<9;i++){const q=v+i*ST.t;row(h-i*ST.r,h-(i+1)*ST.r,q,back,i===0&&f>0);back=q}h-=9*ST.r;v+=8*ST.t+ST.l}
  // the forecourt
  const v0=v-ST.l;set(MAT.YORK,[190,176,152],true);for(let i=0;i<4;i++){const a=v0+(ST.sv-v0)*i/4,b=v0+(ST.sv-v0)*(i+1)/4;kind('base',0,a);face([[-w,a,fc(a)],[w,a,fc(a)],[w,b,fc(b)],[-w,b,fc(b)]],[0,0,1],[i?1:.8,i?1:.8,1,1])}
  B.bake=false;
  // handrails on the walls, level at the landings
  const e=ST.t*8,l=ST.l,p=[[ST.v-.5,ST.h+.86],[ST.v-.2,ST.h+.86]];let q=ST.v,y=ST.h;for(let f=0;f<3;f++){y-=9*ST.r;p.push([q+e+.1,y+.85]);q+=e+l;if(f<2)p.push([q-.15,y+.85])}p.push([ST.v+3*e+2*l+.75,y+.85]);
  for(const s of[1,-1]){kind('hi',s*w,20);set(MAT.PLAIN,IRON);const u=s*(w-.11);bar(p.map(a=>[u,...a]),.027,6);for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=L<1?1:Math.round(L/1.15);for(let k=0;k<n;k++){const t=(k+.5)/n,V_=a[0]+(b[0]-a[0])*t,H=a[1]+(b[1]-a[1])*t;bar(low?[[u,V_,H],[s*w,V_,H-.12]]:[[u,V_,H-.02],[u,V_,H-.09],[u+s*.03,V_,H-.13],[u+s*.075,V_,H-.14],[s*w,V_,H-.11]],.014,4)}}}
  // the row of bollards at the kerb
  for(let i=0;i<6;i++){const u=-6.55+i*2.66,V_=47.4,g=ctx_h(K,u,V_);kind('hi',u,V_);set(MAT.PLAIN,IRON);K.lathe(u,V_,low?[[.13,g-.1],[.085,g+.14],[.075,g+.84],[.12,g+.92],[0,g+1.02]]:[[.14,g-.1],[.14,g+.09],[.09,g+.14],[.082,g+.3],[.072,g+.80],[.10,g+.83],[.115,g+.87],[.085,g+.90],[.125,g+.95],[.11,g+1.0],[0,g+1.03]],low?5:10);K.ctx.colliders.push([...K.W(u,V_),.16])}}
const ctx_h=(K,u,v)=>K.ctx.raw(...K.W(u,v))-K.G;
// ---- a parapet of stucco: plinth, piers, balusters, coping. s runs along the frame, d=0 is the wall's face
function parapet(K,F,s0,s1,h,ht,piers,o={}){const{B,set,low}=K,G=K.G,T=.34,b=h+G,pl=.09,cp=.13,y0=b+pl,y1=b+ht-cp;
  for(const[g,a,z]of[[F,s0,s1],[o.back,o.back&&o.back.L-s1,o.back&&o.back.L-s0]]){if(!g)continue;const d=g===F?0:-.02;set(MAT.STUCCO,CREAM,true);B.mould(g,a,z,K.thin([[d+.06,b],[d+.06,b+.055],[d+.02,y0]]),{m0:1e-9,m1:1e-9});B.mould(g,a,z,K.thin([[d-.02,y1],[d+.05,y1+.02],[d+.05,y1+.045],[d+.10,y1+.055],[d+.10,y1+.10],[d+.05,y1+cp]]),{m0:1e-9,m1:1e-9})}
  set(MAT.STUCCO,CREAM,true);B.q(F,[s0,y1+cp,.05],[s1,y1+cp,.05],[s1,y1+cp,-T-.05],[s0,y1+cp,-T-.05],[0,1,0],'t');
  const edge=[];let at=s0;for(const[a,z]of piers){B.box(F,a,z,y0,y1,-T,0,'flr');if(o.back){const q=o.back;B.panel(q,q.L-z,q.L-a,y0,y1,-.02)}if(a-at>.25)edge.push([at,a]);at=z}if(s1-at>.25)edge.push([at,s1]);B.bake=false;
  for(const[a,z]of edge){const n=Math.max(1,Math.round((z-a)/(o.step||.2)));B.q(F,[a,y0,.02],[z,y0,.02],[z,y0,-T],[a,y0,-T],[0,1,0],'t',[.9,.9,.7,.7]);
    if(low){for(let i=0;i<n;i+=2){const c=a+(z-a)*(i+.7)/n;B.box(F,c-.05,c+.05,y0,y1,-T/2-.05,-T/2+.05,'fl')}continue}
    const H=y1-y0;for(let i=0;i<n;i++){const q=F.at(a+(z-a)*(i+.5)/n,-T/2),r=Math.min(.075,(z-a)/n*.42);B.lathe(q[0],q[1],[[r*.9,y0],[r*.9,y0+H*.07],[r*.5,y0+H*.12],[r*.98,y0+H*.32],[r*.86,y0+H*.48],[r*.45,y0+H*.72],[r*.7,y0+H*.82],[r*.85,y0+H*.93],[r*.85,y1]],6)}}}
// ---- the retaining walls, the channelled screens in front of the terraces, and the terraces themselves
function walls(K){const{B,set,kind,face,box,low,frame,ctx,W,skin,rect,lid}=K,w=ST.w,a=ST.wv,z=ST.we,P=.40;
  for(const s of[1,-1]){const X=(p,q)=>s>0?frame(p,q):frame(q,p),G=K.G;kind('hero',s*w,18);
    // the wall beside the steps: big blocks up to a level top
    const F=X([s*w,a],[s*w,z]),rng=(p,q)=>s<0?[z-q,z-p]:[p-a,q-a];
    set(MAT.ASHLAR,WALL,true);for(let i=0;i<6;i++){const v0=a+(z-a)*i/6,v1=a+(z-a)*(i+1)/6,hh=v=>Math.min(level(s*(w-.2),Math.max(4.1,v))??0,level(s*(w-.2),Math.max(4.1,v))??0)-.25,r=rng(v0,v1);B.q(F,[r[0],G+hh(s<0?v1:v0),0],[r[1],G+hh(s<0?v0:v1),0],[r[1],G+.28,0],[r[0],G+.28,0],[0,0,1],'f',[.72,.72,1,1])}
    set(MAT.ASHLAR,[150,143,128],true);B.mould(F,0,F.L,K.thin([[0,G+.28],[.05,G+.29],[.05,G+P-.02],[.0,G+P]]),{m0:1e-9,m1:1e-9});
    const bk=s<0?frame([s*(w+.36),a],[s*(w+.36),z]):frame([s*(w+.36),z],[s*(w+.36),a]);
    const pc=[];for(let c=3.79;c<29;c+=3.01)pc.push(rng(Math.max(a,c-.29),c+.29));pc.push(rng(31.2,z));pc.sort((p,q)=>p[0]-q[0]);parapet(K,F,0,F.L,P,.62,pc,{back:bk});
    // the pier that carries the lantern
    kind('hero',s*w,z);const cu=s*(w+.67),cv=z-.62,q=rect(.66,.62,cu,cv);set(MAT.ASHLAR,[120,115,106],true);skin(q,[[-.02,ST.ph-.2],[-.02,-.02],[.02,.0],[.10,.06],[.10,.30],[.05,.38],[0,.42]]);set(MAT.STUCCO,CREAM,true);skin(q,[[.06,.42],[.06,.50],[.02,.54],[.0,.56],[0,.90],[.05,.92],[.05,.95],[.09,.96],[.09,1.02],[.03,1.04]]);lid(q,.03,1.04);
    // terrace beside the wall, with its planting
    kind('base',s*13,18);set(MAT.GRASS,[66,84,42],true);face([[s*(w+.3),a,.38],[s*ROOM,a,.38],[s*ROOM,z-1,.38],[s*(w+.3),z-1,.38]],[0,0,1],.9);set(MAT.ASHLAR,WALL,true);face([[s*w,a,-2.2],[s*ROOM,a,-2.2],[s*ROOM,a,.42],[s*w,a,.42]],[0,-1,0],.9);face([[s*w,z-1.0,ST.ph-.1],[s*ROOM,z-1.0,ST.ph-.1],[s*ROOM,z-1.0,.42],[s*w,z-1.0,.42]],[0,1,0],.95);box(Math.min(s*(w+.3),s*ROOM),Math.max(s*(w+.3),s*ROOM),z-1.3,z-1.0,.38,.5,'nst');
    if(!low){B.bake=false;set(MAT.GRASS,[44,58,30]);for(let i=0;i<7;i++){const V0=a+1+i*3.9;box(Math.min(s*(w+.7),s*(w+1.7)),Math.max(s*(w+.7),s*(w+1.7)),V0,V0+3.5,.3,1.05+.18*Math.sin(i*2.3),'nsewt',.9)}}
    // the screen: from the pier to the Mall, and along it
    const o=ST.ph,y=[FOOT-.75,FOOT+.0,-4.31,-3.84,-3.35,-2.86,-2.37,-1.88,-1.42,-.9,o-.02],E=ST.sv,Y=ST.far;
    const scr=(F,wins,doors)=>{const L=F.L;set(MAT.ASHLAR,[146,139,126],true);B.box(F,0,L,G+y[0]-.3,G+FOOT-.08,-.2,.09,'ft');
      for(let i=1;i<y.length-1;i++){const h0=y[i]+(i>1?.035:-.1),h1=y[i+1]-.035;let at=0;const H=(h0+h1)/2,cuts=[...wins.filter(q=>H>q[2]&&H<q[3]),...doors.filter(q=>H<q[3])].sort((p,q)=>p[0]-q[0]);for(const q of[...cuts,[L,L]]){const k=1+.03*Math.sin(i*3.1+at);set(MAT.ASHLAR,[WALL[0]*k,WALL[1]*k,WALL[2]*k],true);if(q[0]-at>.02){B.mould(F,at,q[0],low?[[0,G+h0],[0,G+h1]]:[[-.05,G+h0-.035],[-.008,G+h0],[0,G+h0+.02],[0,G+h1-.02],[-.008,G+h1],[-.05,G+h1+.035]],{m0:1e-9,m1:1e-9});if(low){set(MAT.PLAIN,[70,66,60],true);B.panel(F,at,q[0],G+h1,G+h1+.07,-.03)}}at=q[1]}}
      B.bake=false;
      for(const[p,q,h0,h1]of wins){set(MAT.ASHLAR,WALL);const r=-.28;B.q(F,[p,G+h0,0],[p,G+h0,r],[p,G+h1,r],[p,G+h1,0],[1,0,0],'s',.7);B.q(F,[q,G+h0,0],[q,G+h0,r],[q,G+h1,r],[q,G+h1,0],[-1,0,0],'s',.7);B.q(F,[p,G+h0,0],[q,G+h0,0],[q,G+h0,r],[p,G+h0,r],[0,1,0],'t',.9);B.q(F,[p,G+h1,0],[q,G+h1,0],[q,G+h1,r],[p,G+h1,r],[0,-1,0],'t',.4);set(MAT.PLAIN,[20,22,25]);B.panel(F,p,q,G+h0,G+h1,r);set(MAT.PLAIN,[190,186,176]);for(const t of[1/3,2/3])B.box(F,p+(q-p)*t-.015,p+(q-p)*t+.015,G+h0,G+h1,r,r+.04,'flr');for(const t of[.25,.5,.75])B.box(F,p,q,G+h0+(h1-h0)*t-.015,G+h0+(h1-h0)*t+.015,r,r+.04,'ftb')}
      for(const[p,q,,h1]of doors){const g=FOOT-.3;set(MAT.ASHLAR,[112,106,96]);for(const[e,f]of[[p,p+.17],[q-.17,q]])B.box(F,e,f,G+g,G+h1,-.3,.05,'flr');B.box(F,p,q,G+h1-.17,G+h1+.0,-.3,.05,'fbtlr');B.box(F,p-.04,q+.04,G+h1,G+h1+.06,-.1,.1,'flrtb');set(MAT.PLAIN,[30,12,11]);B.panel(F,p+.17,q-.17,G+g,G+h1-.17,-.24,[.9,.9,.6,.6]);set(MAT.PLAIN,[38,16,14]);if(!low)for(const e of[0,1])for(const[c,d]of[[.55,1.15],[1.25,1.75]]){const m=(p+q)/2,A=e?m+.05:p+.22,Z=e?q-.22:m-.05;B.box(F,A,Z,G+g+c,G+g+d,-.24,-.215,'flrtb')}}};
    kind('hero',s*w,40);const S=X([s*w,z],[s*w,E]),m=(p,q)=>s<0?[E-q,E-p]:[p-z,q-z];
    scr(S,[[...m(41.9,43.0),-3.84,-2.40],[...m(38.1,39.2),-3.84,-2.40]],[[...m(34.3,36.0),0,-2.66]]);
    const A=s>0?frame([w,E],[Y,E]):frame([-Y,E],[-w,E]),A1=s>0?frame([w,E],[11.9,E]):frame([-11.9,E],[-w,E]);B.sel(...W(s*20,E),'hero');scr(A1,[],[]);front(K,s);
    parapet(K,S,0,S.L,o,.9,[m(z,35.6),m(36.9,37.5),m(40.35,41.0),m(45.1,46)].sort((p,q)=>p[0]-q[0]),{back:s>0?frame([s*(w+.36),E-.3],[s*(w+.36),z]):frame([s*(w+.36),z],[s*(w+.36),E-.3])});
    parapet(K,A,0,A.L,o,.9,[[0,2.4],...[16.5,20.15,23.8,27.45].map(c=>[c-w-.3,c-w+.3]),[A.L-.7,A.L]].map(q=>s>0?q:[A.L-q[1],A.L-q[0]]).sort((p,q)=>p[0]-q[0]));
    // paved terrace behind the screen
    kind('base',s*20,38);set(MAT.YORK,[170,160,142],true);face([[s*w,z-1,o],[s*Y,z-1,o],[s*Y,E-.2,o],[s*w,E-.2,o]],[0,0,1],1);set(MAT.ASHLAR,WALL,true);face([[s*Y,z-1,-5.6],[s*Y,E,-5.6],[s*Y,E,o],[s*Y,z-1,o]],[s,0,0],.9);
    for(const[p,q]of[[[w,4],[w,E]],[[w,E],[Y,E]],[[Y,E],[Y,z-1]],[[w,a],[ROOM,a]]])ctx.colliders.push(['w',...W(s*p[0],p[1]),...W(s*q[0],q[1])])}}
// ---- the front to the Mall: short Greek Doric columns before arched and barred windows
function front(K,s){const{B,set,face,box,low,V,lathe,ctx,W}=K,E=ST.sv,Y=ST.far,d=E-.75,P=[226,214,190],b0=-5.6,b1=-5.22,t=-1.78,X=(a,b)=>[Math.min(s*a,s*b),Math.max(s*a,s*b)],F=(u0,u1,v,h0,h1,ao)=>face([[s*u0,v,h0],[s*u1,v,h0],[s*u1,v,h1],[s*u0,v,h1]],[0,1,0],ao);
  set(MAT.STUCCO,P,true);box(...X(11.9,Y),d,E-.05,b0,b1,'nt');box(...X(11.9,Y),d-.1,E-.02,t,ST.ph,'nb');box(...X(11.9,Y),d,E+.03,ST.ph-.09,ST.ph,'ntb');face([[s*11.9,d,b1],[s*11.9,E,b1],[s*11.9,E,t],[s*11.9,d,t]],[s,0,0],.7);
  const c=k=>12.85+3.65*k;let at=11.9;for(let k=0;k<5;k++){B.bake=true;set(MAT.STUCCO,P,true);const m=c(k)+1.83,a=m-.92,z=m+.92,h0=-4.72,h1=-2.52,n=low?4:8,e=k===4?Y:z;F(at,a,d,b1,t,[.85,.85,.6,.6]);F(a,z,d,b1,h0,.9);at=z;if(k===4)F(z,Y,d,b1,t,[.85,.85,.6,.6]);
      const A=i=>{const q=i/n*2-1;return[m+.92*q,h1+.3*(1-q*q)]};for(let i=0;i<n;i++){const p=A(i),q=A(i+1);face([[s*p[0],d,p[1]],[s*q[0],d,q[1]],[s*q[0],d,t],[s*p[0],d,t]],[0,1,0],[.7,.7,.55,.55]);face([[s*p[0],d,p[1]],[s*q[0],d,q[1]],[s*q[0],d-.25,q[1]],[s*p[0],d-.25,p[1]]],[0,0,-1],.4)}
      B.bake=false;face([[s*a,d,h0],[s*a,d-.25,h0],[s*a,d-.25,h1],[s*a,d,h1]],[s,0,0],.5);face([[s*z,d,h0],[s*z,d-.25,h0],[s*z,d-.25,h1],[s*z,d,h1]],[-s,0,0],.5);set(MAT.PLAIN,[16,18,21]);F(a,z,d-.25,h0,h1+.3,1);box(...X(a-.08,z+.08),d-.05,d+.08,h0-.1,h0,'nsewtb');
      set(MAT.PLAIN,[32,33,35]);if(!low){for(let i=1;i<12;i++){const u=a+(z-a)*i/12,q=(u-m)/.92;box(...X(u-.011,u+.011),d-.13,d-.108,h0,h1+.29*(1-q*q),'new')}for(const y of[-4.3,-3.8,-3.25,-2.62])box(...X(a,z),d-.14,d-.10,y-.015,y+.015,'ntb')}
      // the column: twenty flutes, no base, a broad cushion and slab
      set(MAT.STUCCO,P,true);const u=s*c(k),v=E-.5,N=low?10:40,r0=.50,r1=.395,y0=b1,y1=t-.34,R=[0,.35,.7,1].map(q=>{const r=r0-(r0-r1)*Math.pow(q,1.3),h=y0+(y1-y0)*q;return Array.from({length:N+1},(_,i)=>{const a=i*2*PI/N,g=low?1:i%2?.925:1,C=Math.cos(a),S=Math.sin(a);return V([u+C*r*g,v+S*r*g,h],[C,S,0],i*.1,h,(low||!(i%2)?1:.68)*(S>-.2?1:.6))})});for(let j=0;j<3;j++)for(let i=0;i<N;i++){B.tri(R[j][i],R[j+1][i],R[j+1][i+1]);B.tri(R[j][i],R[j+1][i+1],R[j][i+1])}
      lathe(u,v,[[.40,y1],[.41,y1+.03],[.50,y1+.12],[.54,y1+.17],[.53,y1+.19]],low?10:20);box(u-.56,u+.56,v-.56,v+.5,y1+.19,t,'newb')}}
// ---- the iron lanterns on the piers: a cage of four scrolled leaves round a column, then the lamp
function lanterns(K){const{B,set,kind,lathe,box,bar,low,grid,ctx,W,V}=K;for(const s of[1,-1]){const u=s*(ST.w+.67),v=ST.we-.62,h=1.04,n=low?6:10;kind('hi',u,v);set(MAT.PLAIN,IRON);
    box(u-.3,u+.3,v-.3,v+.3,h,h+.07);lathe(u,v,[[.24,h+.07],[.17,h+.12],[.13,h+.2],[.12,h+.34],[.17,h+.46],[.17,h+.66],[.12,h+.72],[.05,h+.8],[.045,h+1.0],[.075,h+1.03],[.04,h+1.07]],n);
    for(let k=0;k<4;k++){const a=k*PI/2+PI/4,c=Math.cos(a),e=Math.sin(a),p=low?[[.3,.07],[.25,.25],[.37,.55],[.33,.78],[.05,.98]]:[[.42,.06],[.33,.05],[.26,.10],[.24,.2],[.29,.32],[.36,.46],[.39,.58],[.37,.70],[.30,.79],[.2,.85],[.1,.92],[.045,1.0]],wd=[.05,.07,.085,.085,.1,.12,.13,.12,.07,.03,.022,.02],g=p.map(([r,y],i)=>[-1,-.5,0,.5,1].map(t=>{const w=wd[i]*t*(low?1:1+.12*Math.sin(i*2.6)),d=-.25*Math.abs(t)*wd[i];return[u+c*(r+d)-e*w,v+e*(r+d)+c*w,h+y]}));
      grid(g,()=>[c,e,.1]);grid(g.map(r=>r.map(q=>[q[0]-c*.018,q[1]-e*.018,q[2]])),()=>[-c,-e,-.1],()=>.6)}
    lathe(u,v,[[.33,h+.78],[.345,h+.795],[.33,h+.81],[.315,h+.795],[.33,h+.78]],n);
    // lamp: six tapering panes, hood with a finial
    const L0=h+1.10,L1=h+1.53,r0=.155,r1=.255;lathe(u,v,[[.03,L0-.04],[.17,L0-.02],[.17,L0+.01],[.03,L0+.02]],6);for(let i=0;i<6;i++){const a=i*PI/3,c=Math.cos(a),e=Math.sin(a);bar([[u+c*r0,v+e*r0,L0],[u+c*r1,v+e*r1,L1]],.013,4)}
    set(MAT.PLAIN,[255,244,218]);B.flag=6;B.emis=165;lathe(u,v,[[.06,L0+.03],[.125,L0+.06],[.185,L0+.33],[.12,L0+.38],[0,L0+.39]],6);B.flag=0;B.emis=0;
    set(MAT.PLAIN,IRON);lathe(u,v,[[.25,L1-.01],[.30,L1],[.31,L1+.03],[.27,L1+.07],[.25,L1+.075],[.20,L1+.15],[.13,L1+.20],[.12,L1+.235],[.07,L1+.27],[.03,L1+.31],[.045,L1+.34],[.03,L1+.37],[.015,L1+.42],[0,L1+.47]],low?6:12);lathe(u,v,[[.0,L1+.02],[.25,L1-.01]],low?6:12);
    ctx.glow.push([...W(u,v),L0+.2+K.G,1])}}

// ---- George III: a plinth of one long block with half-round ends set a little back, hollow cornice, round-shouldered top
function kingsPlinth(K){const{B,set,kind,skin,lid,low,face,frame,ctx,G}=K,n=low?8:20,S=.055,A=1.31,E=.48,W0=.54;
  const end=(d,s)=>{const p=[],m=[],a=W0-S+d,e=E+d;for(let i=0;i<=n;i++){const t=PI*i/n,x=Math.cos(t),y=Math.sin(t),q=Math.hypot(x/a,y/e);p.push([s*a*x,s*(A+e*y)]);m.push([s*x/a/q,s*y/e/q])}return{p,n:m}};
  const side=(d,s)=>{const b=W0+d,a=A+d*.6;return[{p:[[s*(b-.1),-s*a],[s*b,-s*a]],n:[[0,-s],[0,-s]]},{p:[[s*b,-s*a],[s*b,s*a]],n:[[s,0],[s,0]]},{p:[[s*b,s*a],[s*(b-.1),s*a]],n:[[0,s],[0,s]]}]};
  const loop=d=>[...side(d,1),end(d,1),...side(d,-1),end(d,-1)],out=d=>[end(d,1),end(d,-1)],b0=(d,h)=>{const b=W0+d,a=A+d*.6;face([[-b,-a,h],[b,-a,h],[b,a,h],[-b,a,h]],[0,0,1],1)};
  kind('hero');set(MAT.STUCCO,[158,150,132],true);
  skin(loop,[[.175,-.15],[.175,.13],[.155,.165],[.160,.20],[.150,.265],[.105,.335],[.055,.43],[.032,.50],[.030,.52],[0,.522]]);
  set(MAT.STUCCO,[176,168,150],true);skin(loop,[[0,.522],[0,2.09]]);
  set(MAT.STUCCO,[150,142,122],true);skin(loop,[[0,2.09],[.014,2.094],[.014,2.14],[.022,2.19],[.042,2.24],[.075,2.29],[.112,2.322],[.114,2.362],[.03,2.372]]);
  set(MAT.STUCCO,[148,145,118],true);skin(loop,[[.03,2.372],[.028,2.475],[.012,2.525],[-.02,2.60],[-.07,2.62]]);for(const s of[1,-1])lid(()=>[end(-.07,s)],0,2.62);b0(-.07,2.621);B.bake=false;
  kind('hi');for(const[a,b]of[[[-W0,-A],[-W0,A]],[[W0,A],[W0,-A]]]){const F=frame(a,b),q=ctx.txt('KING GEORGE III','serif');B.ao=.8;sign(B,F,F.L/2-.98,F.L/2+.98,G+1.47,G+1.63,.004,q,[157,150,133]);B.ao=1}
  set(MAT.PLAIN,[92,86,74]);if(!low){const F=frame([-W0-.02,-A],[-W0-.02,A]);B.box(F,.30,.36,G+2.10,G+2.20,-.02,.012,'f')}
  for(const[a,b]of[[[-.6,-1.45],[-.6,1.45]],[[-.6,1.45],[.6,1.45]],[[.6,1.45],[.6,-1.45]],[[.6,-1.45],[-.6,-1.45]]])ctx.colliders.push(['w',...K.W(...a),...K.W(...b)]);for(const v of[-1.35,1.35])ctx.colliders.push([...K.W(0,v),.62])}

// ---- the Royal Marines memorial: two steps, a die with a pier set across each corner, an upper die between scrolled consoles, wide cornice and blocking
function marinesPlinth(K){const{B,set,kind,skin,lid,poly,rect,face,frame,ctx,G,low}=K,au=.77,av=.91,m=.25,k=.245;
  const star=[];for(const[x,y]of[[1,1],[-1,1],[-1,-1],[1,-1]]){const c=[[au,av-k],[au+m,av+m-k],[au+m-k,av+m],[au-k,av]].map(p=>[p[0]*x,p[1]*y]);star.push(...(x*y>0?c:c.reverse()))}
  const oct=(a,b,c)=>poly([[a,-(b-c)],[a,b-c],[a-c,b],[-(a-c),b],[-a,b-c],[-a,-(b-c)],[-(a-c),-b],[a-c,-b]]),S=poly(star),st1=oct(1.82,1.94,1),bl=oct(.62,.77,.21),die=rect(.61,.76),C=[188,178,156],D=[163,156,128];
  kind('hero');set(MAT.STUCCO,[190,183,165],true);skin(st1,[[.01,-.25],[.01,.12],[0,.205],[-.02,.22]]);lid(st1,-.02,.22);skin(S,[[.372,.2],[.37,.345],[.355,.358]]);lid(S,.355,.358);
  set(MAT.STUCCO,C,true);skin(S,[[.138,.35],[.138,.80],[.130,.812],[.085,.818],[.084,.885],[.070,.898],[.047,.925],[.028,.96],[.016,1.005],[.016,1.016],[.027,1.024],[.031,1.042],[.026,1.058],[.012,1.066],[0,1.07]]);
  skin(S,[[0,1.07],[0,1.795]]);set(MAT.STUCCO,D,true);skin(S,[[0,1.795],[.012,1.80],[.014,1.815],[.03,1.83],[.055,1.843],[.071,1.858],[.072,1.874],[.066,1.879],[0,1.89]]);lid(S,0,1.89);
  set(MAT.STUCCO,C,true);skin(die,[[.012,1.885],[.012,1.91],[0,1.915],[0,2.79]]);
  set(MAT.STUCCO,D,true);skin(die,[[0,2.79],[.012,2.795],[.014,2.815],[.03,2.835],[.034,2.85],[.07,2.867],[.12,2.89],[.175,2.925],[.198,2.935],[.21,2.945],[.212,2.962],[.20,2.968],[.03,3.0]]);lid(die,.03,3.0);
  skin(bl,[[.006,2.97],[.004,3.0],[0,3.22],[-.012,3.24]]);lid(bl,-.012,3.24);B.bake=false;
  // bronze: the inscription, its frame; the reliefs, badge, dolphin consoles and the two men are carved apart
  kind('hero');set(MAT.PLAIN,[30,31,31]);K.box(-.45,.45,av-.02,av+.022,1.13,1.73,'nsewtb');set(MAT.PLAIN,[46,47,45]);for(const[x0,x1,h0,h1]of[[-.45,.45,1.13,1.145],[-.45,.45,1.715,1.73],[-.45,-.435,1.145,1.715],[.435,.45,1.145,1.715]])K.box(x0,x1,av+.02,av+.032,h0,h1,'nsewtb');
  const F=frame([-.45,av],[.45,av]);[['ERECTED',.21,.030],['BY THE OFFICERS AND MEN',.56,.027],['OF THE',.14,.024],['ROYAL MARINES',.70,.066],['IN MEMORY OF THEIR',.46,.027],['COMRADES WHO WERE KILLED IN ACTION',.80,.027],['OR DIED OF WOUNDS OR DISEASE IN',.76,.027],['SOUTH AFRICA AND CHINA',.60,.032],['1899 - 1900',.29,.030]].reduce((h,[t,w,c])=>{sign(B,F,F.L/2-w/2,F.L/2+w/2,G+h-c*1.25,G+h,.0235,ctx.txt(t,'serif'),[98,95,84]);return h-c*1.25-.0235},1.692);
  const R=(k,u,v,h,t,look,s=1)=>{const[x,y]=MAR.W(u,v);ctx.statues.push({k,fig:1,x,y,h:G+h,hd:MAR.hd+t,s,look})},br=[[.0105,.0108,.0115,.42],[.026,.032,.031,.5],0,120],st=[[.50,.455,.365,.93],[.24,.225,.16,.97],0,90];
  R('marines1',0,0,3.24,0,br);R('marines2',0,0,3.24,0,br);R('marinesbadge',0,.772,2.395,0,br);R('marinesgun',-au-.02,0,1.13,90,br);R('marinesleg',au+.02,0,1.13,-90,br);
  for(const[x,y,t]of[[1,1,-45],[-1,1,45],[1,-1,-135],[-1,-1,135]])R('marinescon',.61*x,.76*y,2.11,t,st);
  for(const[a,b]of[[[-1.8,-.94],[-1.8,.94]],[[-1.8,.94],[-.8,1.94]],[[-.8,1.94],[.8,1.94]],[[.8,1.94],[1.8,.94]],[[1.8,.94],[1.8,-.94]],[[1.8,-.94],[.8,-1.94]],[[.8,-1.94],[-.8,-1.94]],[[-.8,-1.94],[-1.8,-.94]]])ctx.colliders.push(['w',...K.W(...a),...K.W(...b)])}
