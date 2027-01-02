// In front of the gallery: the paved forecourt of 2023 with its curved steps, granite bench and name block, the railed areas, and Henry Irving's plinth.
import{MAT,Frame}from'./builder.js?v=2d380640';
import{sign}from'./facade.js?v=2d380640';
import{IRON,GOLD,BLACK,set,stone,plain,wall,sweep,rail,door,ringPath}from'./lm_npg_kit.js?v=2d380640';
const Z=17,E0=[-367.69,-20.27],TW=[-.9733,-.2294],NW=[-.2294,.9733],GR=[138,142,146],KERB=[204,192,168];
export const at=(s,d)=>[E0[0]+TW[0]*s+NW[0]*d,E0[1]+TW[1]*s+NW[1]*d],inv=(x,y)=>{const a=x-E0[0],b=y-E0[1];return[a*TW[0]+b*TW[1],a*NW[0]+b*NW[1]]};
const lerp=(a,b,t)=>a+(b-a)*t,mix=(p,q,t)=>p.map((v,i)=>lerp(v,q[i],t)),ease=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const inP=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
// wall-frame plans, read from four photographs of June 2023: [along the front from its east corner, out from it]
const TOP=[[4.6,5.2],[5.9,6.3],[7.6,7.3],[9.8,7.9],[12.5,8.4],[15.2,8.7]],FOOT=[[3.2,6.3],[4.5,9.8],[7.0,12.5],[10.2,13.8],[14.6,14.2],[20.6,14.4]],N=5;
const BENCH=[[15.2,8.7],[16.6,9.3],[18.4,11.1],[20,13.2],[21.5,15.6]],LOWB=[[21.5,15.6],[22.5,18.2],[23.1,20.8]],KE=[[7.0,-.1],[6.9,1.6],[6.2,3.1],[5.1,4.4],[3.6,5.1],[1.4,5.2],[-1.2,4.9]],KW=[[19.35,-.1],[19.5,2.2],[20.2,3.9],[22.9,6.0],[26.5,7.2],[30,8],[31.7,8.1],[32.4,7.2],[32.6,-.1]];
const APRON=[...KE.slice(0,4),...TOP,...BENCH.slice(1),[24,19],[33.5,12],...[...KW].reverse().slice(1)];
const lift=(s,d)=>(1-ease(17.5,31.5,s))*(1-ease(13,19,d));
const step=k=>TOP.map((p,i)=>mix(p,FOOT[i],k/N));
// walking height over the steps and the apron; null elsewhere
export function deck(x,y,raw){const[s,d]=inv(x,y);if(s<3||s>34||d<-.6||d>20)return null;if(inP(s,d,APRON)||d<.4&&s>7&&s<19.3){const g=raw(x,y);return g+Math.max(0,Z-g)*(d<2?1-ease(17.5,31.5,s):lift(s,d))}for(let k=1;k<=N;k++)if(inP(s,d,[...step(k-1),...step(k).reverse()]))return lerp(Z,raw(x,y),k/N);return null}
export function inSite(x,y,m=.3){const[s,d]=inv(x,y);return inP(s,d,APRON)||inP(s,d,[...TOP,...FOOT.slice().reverse()])||[...BENCH,...LOWB].some(p=>Math.hypot(p[0]-s,p[1]-d)<1.3)||s>-1&&s<33&&d<5&&d>-1}
export function forecourt(B,ctx){const{raw,triF}=ctx,low=B.low,P=q=>at(...q),GH=(s,d)=>raw(...at(s,d));B.sel(-385,-12,'hero');
  // apron: level at the doors, falling away to the pavement in the west
  set(B,MAT.YORK,[184,180,170],1);B.bake=true;const H=(s,d)=>{const g=GH(s,d);return Math.max(g+.02,g+(Z-g)*(d<2?1-ease(17.5,31.5,s):lift(s,d)))},K=low?1.6:.8,V=new Map(),vt=(i,j)=>{const k=i+','+j;if(!V.has(k)){const s=3+i*K,d=-.5+j*K,p=at(s,d);V.set(k,B.v(p[0],p[1],H(s,d),0,0,1,p[0],p[1],1/2048,1/2048,1))}return V.get(k)};
  const poly=APRON.map(P),hf=(x,y)=>{const[s,d]=inv(x,y);return H(s,d)};
  // cut the plan into strips so that it can fall smoothly
  const clip=(Q,a,sg)=>{const o=[];for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length],u=(p[0]-a)*sg,v=(q[0]-a)*sg;if(u>=0)o.push(p);if(u*v<0)o.push(mix(p,q,u/(u-v)))}return o};
  {const A=[...KE.slice(0,4),...TOP,...BENCH.slice(1),[24,19.5]],st=low?3:1.5;for(let a=5;a<34;a+=st){let Q=clip(clip(APRON,a,1),a+st,-1);if(Q.length<3)continue;B.poly(Q.map(P),[],hf,1,triF)}}
  // dished thresholds
  // steps: grey granite with a dark inlaid nosing
  for(let k=1;k<=N;k++){const T0=step(k-1),T1=step(k),h1=k<N?0:null;const hs=j=>p=>lerp(Z,GH(...p),j/N);set(B,MAT.GRANITE,GR);for(let i=0;i<T0.length-1;i++){const a=T0[i],b=T0[i+1],F=wall([P(a),P(b)],0,0),L=F.L,t=hs(k-1),u=hs(k);B.c=GR.map(v=>v*.62);B.q(F,[0,u(a),0],[L,u(b),0],[L,t(b),0],[0,t(a),0],[0,0,1],'f',[.75,.75,1,1]);B.c=GR;if(!low){plain(B,[196,176,120]);B.q(F,[0,t(a)+.004,-.07],[L,t(b)+.004,-.07],[L,t(b)+.004,-.045],[0,t(a)+.004,-.045],[0,1,0],'t');set(B,MAT.GRANITE,GR)}}
    if(k<N)for(let i=0;i<T0.length-1;i++){const q=[T0[i],T0[i+1],T1[i+1],T1[i]].map(p=>[...P(p),lerp(Z,GH(...p),k/N)]),id=q.map(p=>B.v(p[0],p[1],p[2],0,0,1,p[0],p[1],1/2048,1/2048,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}}
  // a wall with two faces and a top, foot on the ground, top at h(p)
  const block=(L,w,h,c,m,o={})=>{set(B,m,c);for(let i=0;i<L.length-1;i++){const a=P(L[i]),b=P(L[i+1]),l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(const[e,A,Bb,pa,pb]of[[1,a,b,L[i],L[i+1]],[-1,b,a,L[i+1],L[i]]]){const F=wall([A,Bb],0,0);B.q(F,[0,GH(...pa)-.35,w/2],[l,GH(...pb)-.35,w/2],[l,h(pb)-(o.ch||0),w/2],[0,h(pa)-(o.ch||0),w/2],[0,0,1],'f',[.75,.75,1,1]);if(o.ch)B.q(F,[0,h(pa)-o.ch,w/2],[l,h(pb)-o.ch,w/2],[l,h(pb),w/2-o.ch],[0,h(pa),w/2-o.ch],[0,.7,.7]);if(e>0){const q=w/2-(o.ch||0);B.q(F,[0,h(pa),-q],[l,h(pb),-q],[l,h(pb),q],[0,h(pa),q],[0,1,0],'t')}}if(!o.ghost)ctx.colliders.push(['w',...a,...b])}
    for(const[p,q]of[[L[0],L[1]],[L.at(-1),L.at(-2)]]){const a=P(p),b=P(q),l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l*w/2,ny=-(b[0]-a[0])/l*w/2,F=wall([[a[0]-nx,a[1]-ny],[a[0]+nx,a[1]+ny]],0,0);B.panel(F,0,w,GH(...p)-.35,h(p))}};
  block(BENCH,.42,p=>17.62,GR,MAT.GRANITE);block(LOWB,.62,p=>17.1,GR,MAT.GRANITE);block(BENCH.slice(2).map(([s,d])=>[s-.62,d+.42]),.75,p=>17.02,GR,MAT.GRANITE,{ghost:1});
  // the name block
  {const a=[14.7,7.7],b=[17.2,8.5],L=[a,b];block(L,1.0,p=>18.08,[168,170,170],MAT.GRANITE);plain(B,BLACK);const m=mix(a,b,.5),u=[(b[0]-a[0])/2.625,(b[1]-a[1])/2.625],w=1.3;for(const[A,Bb]of[[a,b],[b,a]]){const F=wall([P(A),P(Bb)],0,0);B.box(F,-.02,F.L+.02,18.1,18.72,0,.45,'flrtb');B.box(F,.08,F.L-.08,18.02,18.12,0,.38,'flr');sign(B,F,F.L*.13,F.L*.87,18.32,18.51,.456,ctx.txt('NATIONAL PORTRAIT GALLERY','sans'),[226,226,222])}}
  // handrails
  plain(B,BLACK);const tube=(Q,r=.022)=>{for(let i=0;i<Q.length-1;i++){const[a,b]=[Q[i],Q[i+1]],d=b.map((v,k)=>v-a[k]),l=Math.hypot(...d);d.forEach((v,k)=>d[k]=v/l);const u=Math.abs(d[2])>.9?[1,0,0]:[-d[1],d[0],0],ul=Math.hypot(...u);u.forEach((v,k)=>u[k]=v/ul);const v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],n=low?3:6,I=[];for(let j=0;j<n;j++){const t=j*2*Math.PI/n,c=Math.cos(t),z=Math.sin(t),q=[0,1,2].map(k=>u[k]*c+v[k]*z);I.push([a,b].map(p=>B.v(p[0]+q[0]*r,p[1]+q[1]*r,p[2]+q[2]*r,...q,0,0,1/2048,1/2048,1)))}for(let j=0;j<n;j++){const k=(j+1)%n;B.tri(I[j][0],I[k][0],I[k][1]);B.tri(I[j][0],I[k][1],I[j][1])}}};
  for(const e of[.35,1.75]){const a=mix(mix(TOP[0],TOP[1],e*.5),FOOT[0],0),b=mix(FOOT[0],FOOT[1],e*.28),p=P(a),q=P(b),h0=Z,h1=GH(...b);tube([[...p,h0],[...p,h0+.95],[...q,h1+.95],[...q,h1+.5],[...P(mix(b,a,-.12)),h1+.45],[...P(mix(b,a,-.12)),h1]]);const m=mix(a,b,.5);tube([[...P(m),lerp(h0,h1,.5)-.05],[...P(m),lerp(h0,h1,.5)+.95]])}
  tube([...BENCH.map(p=>[...P(p),18.05])]);for(const p of BENCH)tube([[...P(p),17.6],[...P(p),18.05]],.018);
  // railed areas: a rounded stone kerb carries the florid iron
  const kh=p=>{const[s]=p;return s<10?17.17:Math.max(17.17-.0*(s-19),GH(...p)+.2)};for(const L of[KE,KW])block(L,.5,kh,KERB,MAT.ASHLAR,{ch:.12});
  const R=L=>rail(B,ctx,L.map(P),(x,y)=>kh(inv(x,y))-.02,1.62,{florid:!low,post:2.6,ghost:1});R(KE.slice(1));R(KW.slice(1,8));
  // the area behind the railings: a sunk light court, its floor dark
  set(B,MAT.YORK,[120,118,112],0);for(const L of[[...KE,[-1.2,-.2]],[...KW]]){B.poly(L.map(P),[],(x,y)=>raw(x,y)+.04,1,triF)}
  // east side, along the low wing and the porch: plain spears on a low granite kerb
  const EK=[[-360.35,-22.6],[-355.2,-24.3],[-353.6,-29.5],[-351.9,-34.1],[-347.6,-33.2],[-346.2,-34.4],[-346.05,-37.6]],EK2=[[-343.65,-44.2],[-341.2,-43.5],[-339.9,-44.6],[-336.3,-58.6],[-337.1,-61.2]];
  for(const L of[[P(KE.at(-1)),...EK],EK2])for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],g=(x,y)=>raw(x,y);const q=[inv(...a),inv(...b)];block(q,.32,p=>GH(...p)+.28,[178,172,158],MAT.ASHLAR,{ch:.04});rail(B,ctx,[a,b],(x,y)=>raw(x,y)+.26,1.5,{ghost:1,post:2.6})}
  // the old entrance's gates, each leaf with a crowned gilt monogram
  {const a=EK.at(-1),b=EK2[0],g=(x,y)=>raw(x,y)+.03,F=wall([a,b],0,0),y=g(...F.at(F.L/2,0));rail(B,ctx,[a,b],g,1.78,{florid:!low,post:2.3});for(const k of[.36,.64]){const s=F.L*k;plain(B,GOLD);B.sel(-345,-41,'hi');for(const d of[.03,-.03]){sweep(B,F,ringPath(s,y+1.05,.15,low?8:16),[[.03,d],[0,d+.012],[-.03,d]]);sweep(B,F,[[s-.07,y+.96],[s-.07,y+1.14],[s+.07,y+.96],[s+.07,y+1.14]],[[.014,d],[0,d+.01],[-.014,d]])}B.box(F,s-.1,s+.1,y+1.62,y+1.68,-.04,.04,'flrtb');for(const e of[-.08,-.04,0,.04,.08])B.box(F,s+e-.014,s+e+.014,y+1.68,y+1.84-Math.abs(e),-.02,.02,'flrt');B.sel(-385,-12,'hero')}}
  B.bake=false;B.flag=0}
// ---- Henry Irving: where he has stood since 2023, facing east of north-east
export const IRV={x:-388.05,y:-7.2,hd:70};
export function irving(B,ctx){const{raw,triF}=ctx,{x,y,hd}=IRV,g=raw(x,y),a0=(90-hd)*Math.PI/180;B.sel(x,y,'hero');const T=[222,216,202];B.flag=0;
  const ring=(hw0,h0,hw1,h1,o={})=>{for(let i=0;i<4;i++){const a=a0+i*Math.PI/2,c=Math.cos(a),n=Math.sin(a),p=(w,t,h)=>[x+c*w-n*t,y+n*w+c*t,h],q=[p(hw0,-hw0,h0),p(hw0,hw0,h0),p(hw1,hw1,h1),p(hw1,-hw1,h1)],dh=h1-h0,dw=hw1-hw0,l=Math.hypot(dh,dw)||1,id=q.map((v,k)=>B.v(v[0],v[1],v[2],c*dh/l,n*dh/l,-dw/l,(k===1||k===2?1:-1)*(k<2?hw0:hw1),v[2],1/2048,1/2048,-dw/l<-.3?.55:1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}};
  stone(B,T);B.bake=true;const P=[[1.43,g-.3],[1.43,g+.1],[1.14,g+.11],[1.14,g+.235],[.875,g+.24],[.87,17.30],[.84,17.33],[.76,17.42],[.70,17.54],[.685,17.6],[.69,17.62],[.69,17.67],[.665,17.69],[.645,18.93],[.67,18.95],[.67,18.99],[.69,19.02],[.76,19.07],[.83,19.14],[.85,19.15],[.85,19.24],[.83,19.25],[.62,19.27],[.62,19.34],[0,19.34]];for(let i=0;i<P.length-1;i++)ring(...P[i],...P[i+1]);B.bake=false;
  const c=Math.cos(a0),n=Math.sin(a0),w=.66,F=wall([[x+c*w+n*w,y+n*w-c*w],[x+c*w-n*w,y+n*w+c*w]],0,0),m=F.L/2;if(!B.low){sweep(B,F,[...door(m-.44,m+.44,18.60,18.90),[m-.44,18.60]],[[.012,-.01],[.006,.022],[0,.022]]);B.panel(F,m-.44,m+.44,18.60,18.90,.022)}
  sign(B,F,m-.38,m+.38,18.745,18.865,.03,ctx.txt('HENRY\u00b7IRVING','serif'),[190,140,58]);sign(B,F,m-.12,m+.12,18.64,18.705,.03,ctx.txt('ACTOR','serif'),[190,140,58]);
  ['BORN\u00b71838\u00b7DIED\u00b71905\u00b7\u00b7KNIGHT\u00b7\u00b7LITT\u00b7D\u00b7DUBLIN\u00b7\u00b7D\u00b7LITT\u00b7','CAMBRIDGE\u00b7\u00b7LL\u00b7D\u00b7GLASGOW\u00b7\u00b7ERECTED\u00b7BY\u00b7ENGLISH\u00b7','ACTORS\u00b7AND\u00b7ACTRESSES\u00b7AND\u00b7BY\u00b7OTHERS\u00b7','CONNECTED\u00b7WITH\u00b7THE\u00b7THEATRE\u00b7IN\u00b7THIS\u00b7COUNTRY\u00b7\u00b7'].forEach((t,i)=>sign(B,F,m-.56,m+.56,18.525-i*.066,18.57-i*.066,.012+.0*i,ctx.txt(t,'serif'),[38,36,34]));
  ctx.colliders.push([x,y,1.25]);(ctx.statues??=[]).push({k:'irving',fig:1,x,y,h:19.34,hd,s:1.63,look:[[.028,.026,.023,.26],[.030,.032,.029,.12],0,190]})}
