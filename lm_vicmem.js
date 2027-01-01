// The Queen Victoria Memorial before Buckingham Palace: Thomas Brock's marble and bronze on Aston Webb's stepped plateau (1901-1924).
// Set out from eight photographs whose cameras were solved together; local axes: u to the right of the Queen's back (south-east), v the way she faces, down the Mall.
import{Frame,MAT}from'./builder.js?v=b37083e9';import{sign}from'./facade.js?v=b37083e9';
const PI=Math.PI,CX=-1247.52,CY=-884.71,TH=33.6*PI/180,CA=Math.cos(TH),SA=Math.sin(TH),HD=90-33.6;
const W=(u,v)=>[CX+u*SA+v*CA,CY-u*CA+v*SA],inv=(x,y)=>{const a=x-CX,b=y-CY;return[a*SA-b*CA,a*CA+b*SA]},D=(a,b)=>[a*SA+b*CA,-a*CA+b*SA];
const S1=1/2048,MARBLE=[201,197,188],WARM=[203,197,184],GREEN=[196,204,192],STEP=[176,164,146],FL=7.62,GR=5.5,LAND=6.05;
const cor=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
// ---- the plateau's walls, one half (u>0) from back to front: main arc, the block that carries the fountain arch, the curl with its bronze panel, the wall down beside the steps
const HALF=[[15.45,4.4],[15.2,5.2],[14.75,6.3],[14.1,7.6],[13.2,9.1],[12.1,10.5],[10.9,11.75],[9.6,12.85],[8.35,13.65],[8.05,13.75],[7.35,14.35],[6.95,15.1],[6.82,15.9],[7.0,16.8]],FLK=[10.2,23.7];
const R=26,RI=25.55,STEPS=[19.3,22.6,10],inside=(u,v)=>Math.hypot(u,v)<31.2;
export function plan(ctx){const{D:M,inst}=ctx;
  for(const b of M.b)if([24743,24735,24736,24741,24742].includes(b.i)||[24743,24735,24742].includes(b.o))b.hero='vicmem';
  const near=(q,r=31.6)=>Math.hypot(...inv(q[0],q[1]))<r;
  for(const k in inst)if(Array.isArray(inst[k])){const r=/bus/.test(k)?75:/cab|car/.test(k)?36:31.9;inst[k]=inst[k].filter(q=>!near(q,k==='person'?26.8:r))}
  const T=M.pt.tree,h=[];M.pt.tree=T.filter((t,i)=>{const n=near(t,32);if(!n)h.push(M.th[i]);return!n});M.th=h;
  M.fence=M.fence.filter(f=>!f[1].every(p=>near(p,32.6)));if(M.gates)M.gates=M.gates.filter(q=>!near(q));
  // the survey's heights swell to half a metre at the foot of the steps (the plateau itself was measured as ground): the island is levelled and runs out to them
  level(M.hc);
  // the paving inside the ring of posts is laid here, with its steps
  const V=M.g.v,I=M.g.i,o=[];for(let i=0;i<I.length;i+=3){let n=0,x=0,y=0;for(let k=0;k<3;k++){const a=V[I[i+k]*3]/100,b=V[I[i+k]*3+1]/100;x+=a/3;y+=b/3;if(inside(...inv(a,b)))n++}if(n<3&&!near([x,y],24))o.push(I[i],I[i+1],I[i+2])}M.g={...M.g,i:o}}
const R1=42,ease=r=>{const t=Math.max(0,Math.min(1,(R1-r)/10));return t*t*(3-2*t)};
function level(g){if(!g||g.vic)return;g.vic=1;if(!Array.isArray(g.v)&&!(g.v instanceof Float32Array))g.v=Float32Array.from(g.v);for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const r=Math.hypot(...inv(g.x0+i*g.d,g.y0+j*g.d));if(r<R1){const o=j*g.nx+i;g.v[o]+=Math.min(0,553-g.v[o])*ease(r)}}}
// the true height of the ground here, for whoever walks on it
export function deck(x,y,raw){const[u,v]=inv(x,y),r=Math.hypot(u,v);const low=()=>{const z=raw(x,y);return z+Math.min(0,5.53-z)*ease(r)};if(r>R1)return null;if(r>26.9)return low();const a=Math.abs(v),wall=7+(a-16.8)*.464;if(a>16&&Math.abs(u)<wall){if(r<STEPS[0])return FL;if(r<STEPS[1])return FL-(FL-LAND)*(Math.floor((r-STEPS[0])/(STEPS[1]-STEPS[0])*STEPS[2])+1)/STEPS[2];if(r<26.1)return LAND;return LAND-(LAND-GR)*Math.ceil((r-26.1)/.4)/3}return r<15.9?FL:low()}
export function build(ctx){const{B,triF}=ctx,low=B.low,set=(m,c,bake)=>{B.m=m;B.c=c;B.bake=!!bake},kind=k=>B.sel(CX,CY,k);
  B.flag=0;B.emis=0;B.ao=1;B.R=null;
  const V=(p,n,a,b,ao=1)=>{const q=W(p[0],p[1]),m=D(n[0],n[1]);return B.v(q[0],q[1],p[2],m[0],m[1],n[2],a,b,S1,S1,ao)};
  // a flat face from three or four corners [u,v,h]; n only says which side is out
  const face=(P,n,ao,uv)=>{let c=cor(sub(P[1],P[0]),sub(P[2],P[0]));const l=Math.hypot(...c)||1;c=c.map(z=>z/l);if(c[0]*n[0]+c[1]*n[1]+c[2]*n[2]<0)c=c.map(z=>-z);const e=Math.hypot(c[0],c[1]),i=P.map((p,k)=>{const a=e>.3?(p[0]*-c[1]+p[1]*c[0])/e:p[0],b=e>.3?p[2]:p[1];return V(p,c,a+40,b,Array.isArray(ao)?ao[k]:ao)});B.tri(i[0],i[1],i[2]);if(P.length>3)B.tri(i[0],i[2],i[3])};
  // a surface with soft shading from a grid of points
  const grid=(G,n0,ao=()=>1)=>{const a=G.length,b=G[0].length,id=G.map((r,i)=>r.map((p,j)=>{const q=cor(sub(G[Math.min(a-1,i+1)][j],G[Math.max(0,i-1)][j]),sub(r[Math.min(b-1,j+1)],r[Math.max(0,j-1)]));let l=Math.hypot(...q)||1;const o=n0(p);if(q[0]*o[0]+q[1]*o[1]+q[2]*o[2]<0)l=-l;return V(p,q.map(z=>z/l),i*.1,p[2],ao(i/(a-1),j/(b-1)))}));for(let i=0;i<a-1;i++)for(let j=0;j<b-1;j++){B.tri(id[i][j],id[i+1][j],id[i+1][j+1]);B.tri(id[i][j],id[i+1][j+1],id[i][j+1])}};
  // rings: loop(d) gives runs of points with outward normals; skin() draws a profile [[d,h],...] round them
  const rect=(a,b)=>d=>{const A=a+d,C=b+d;return[[[A,-C],[A,C],[1,0]],[[A,C],[-A,C],[0,1]],[[-A,C],[-A,-C],[-1,0]],[[-A,-C],[A,-C],[0,-1]]].map(([p,q,n])=>({p:[p,q],n:[n,n]}))};
  const NA=low?8:14,P0=3.2,LOBE=[[2.42,2.55],[1.07,3.29],[1.76,2.72],[1.07,3.29]]; // Mall, north-west, palace, south-east: centre and radius of each bow
  const quatre=d=>{const o=[];for(let k=0;k<4;k++){const[c,r0]=LOBE[k],r=r0+d,p=P0+d,ox=[0,-1,0,1][k],oy=[1,0,-1,0][k],tx=-oy,ty=ox,e=Math.sqrt(Math.max(.01,r*r-(p-c)**2)),a=Math.atan2(e,p-c),at=(s,t)=>[ox*t+tx*s,oy*t+ty*s],f=at(0,1);
      o.push({p:[at(-p,p),at(-e,p)],n:[f,f]});const q=[],n=[];for(let i=0;i<=NA;i++){const b=-a+2*a*i/NA;q.push(at(Math.sin(b)*r,c+Math.cos(b)*r));n.push(at(Math.sin(b),Math.cos(b)))}o.push({p:q,n});o.push({p:[at(e,p),at(p,p)],n:[f,f]})}return o};
  const disc=(cu,cv,r0,a0=0,a1=2*PI,n=NA*2)=>d=>{const p=[],m=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;p.push([cu+Math.cos(a)*(r0+d),cv+Math.sin(a)*(r0+d)]);m.push([Math.cos(a),Math.sin(a)])}return[{p,n:m}]};
  const thin=P=>{if(!low)return P;let l=P[0];return P.filter((q,i)=>i===0||i===P.length-1||Math.hypot(q[0]-l[0],q[1]-l[1])>.085?(l=q,true):false)};
  const skin=(loop,pr,o={})=>{pr=thin(pr);for(let j=0;j<pr.length-1;j++){const[d0,h0]=pr[j],[d1,h1]=pr[j+1];let nd=h1-h0,nh=d0-d1;const l=Math.hypot(nd,nh)||1;nd/=l;nh/=l;if(o.up){}const A=loop(d0),C=loop(d1),a0=nh<-.3?.5:nh>.3?1:.9,a1=nh<-.3?.62:1;let s=0;A.forEach((r,k)=>{const q=C[k],id=[];for(let i=0;i<r.p.length;i++){if(i)s+=Math.hypot(r.p[i][0]-r.p[i-1][0],r.p[i][1]-r.p[i-1][1]);const n=[r.n[i][0]*nd,r.n[i][1]*nd,nh],t=Math.abs(nh)>.8;id.push(V([...r.p[i],h0],n,t?r.p[i][0]:s,t?r.p[i][1]:h0,a0),V([...q.p[i],h1],n,t?q.p[i][0]:s,t?q.p[i][1]:h1,a1))}for(let i=0;i<r.p.length-1;i++){const a=id[i*2],b=id[i*2+2],c=id[i*2+3],e=id[i*2+1];B.tri(a,b,c);B.tri(a,c,e)}})}};
  const lid=(loop,d,h,up=1)=>{const q=[];for(const r of loop(d))for(const p of r.p){const l=q[q.length-1];if(!l||Math.hypot(l[0]-p[0],l[1]-p[1])>1e-3)q.push(p)}if(Math.hypot(q[0][0]-q.at(-1)[0],q[0][1]-q.at(-1)[1])<1e-3)q.pop();B.poly(q.map(p=>W(...p)),[],h,up,triF)};
  // a box between two corners, in local axes
  const box=(u0,u1,v0,v1,h0,h1,f='nsewt',ao=1)=>{const a=[u0,v0],b=[u1,v0],c=[u1,v1],d=[u0,v1],q=(p,r,n,m=ao)=>face([[...p,h0],[...r,h0],[...r,h1],[...p,h1]],n,[m*.9,m*.9,m,m]);if(f.includes('s'))q(a,b,[0,-1,0]);if(f.includes('e'))q(b,c,[1,0,0]);if(f.includes('n'))q(c,d,[0,1,0]);if(f.includes('w'))q(d,a,[-1,0,0]);if(f.includes('t'))face([[...a,h1],[...b,h1],[...c,h1],[...d,h1]],[0,0,1],ao);if(f.includes('b'))face([[...a,h0],[...b,h0],[...c,h0],[...d,h0]],[0,0,-1],ao*.5)};
  const C={B,ctx,V,W,face,grid,rect,quatre,disc,skin,lid,box,set,kind,low};
  if(low)B.mould=(F,a,b,pr,o)=>Object.getPrototypeOf(B).mould.call(B,F,a,b,thin(pr),o);
  pedestal(C);shaft(C);attic(C);plateau(C);bronzes(C);posts(C);if(low)delete B.mould;
  sculpture(C);B.flag=0;B.bake=false}
// ---- the figures: carved in tools/sculpt/vicmem.py, each set where it was measured [name, u, v, h, turn from the Mall, scale]
const GOLD=c=>[[.68,.385,.048,.22],[.54,.30,.038,.35],0,c],CARRARA=c=>[[.655,.625,.56,1],[.74,.715,.655,.5],1,c],BRONZE=[[.032,.029,.025,.36],[.05,.053,.048,.3],0,120];
const SET=[['victory',.05,-.02,25.86,0,2.3,GOLD(60)],['constancy',.95,.2,22.17,90,2.4,GOLD(200)],['courage',-.95,.2,22.17,-90,2.4,GOLD(180)],['queen',0,2.3,12.72,0,3.4,CARRARA(190)],['charity',0,-2,13.75,180,3.3,CARRARA(300)],['truth',3.4,.3,12.7,90,2.4,CARRARA(150)],['justice',-3.4,-.1,12.7,-90,2.4,CARRARA(150)],
 ...[45,135,225,315].map(a=>['prow',0,0,9.33,a,1,CARRARA(80)]),['eagle',0,1.97,21.5,0,1,CARRARA(90)],['eagle',0,-1.97,21.5,180,1,CARRARA(90)],['youth',10.66,24.14,8,25,1,BRONZE],['youth',-10.66,-24.14,8,205,1,BRONZE],['reaper',-10.66,24.14,8,-25,1,BRONZE],['reaper',10.66,-24.14,8,155,1,BRONZE],['rest',17.2,-.12,8.17,90,1,BRONZE],['rest',-17.2,-.12,8.17,-90,1,BRONZE]];
function sculpture({ctx}){for(const[k,u,v,h,a,s,look]of SET){const p=W(u,v);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h,hd:(HD+a+360)%360,s,look})}}
// ---- the great base: battered foot, the drum with its four bows, and the cornice the marble groups stand on
function pedestal(C){const{set,kind,skin,lid,quatre,disc,rect,face,box,B,ctx}=C;kind('hero');set(MAT.ASHLAR,MARBLE,true);
  skin(quatre,[[2.75,FL-.05],[2.75,FL+.2],[2.45,FL+.2],[2.2,7.95],[1.75,8.2],[1.3,8.58],[.93,9.0],[.70,9.24]]);set(MAT.PLAIN,MARBLE,true);
  skin(quatre,[[.70,9.24],[.62,9.26],[.62,9.31],[.67,9.33],[.67,9.40],[.52,9.42],[.44,9.46],[.36,9.49]]);set(MAT.ASHLAR,MARBLE,true);skin(quatre,[[.36,9.49],[.36,9.83]]);set(MAT.PLAIN,MARBLE,true);
  skin(quatre,[[.36,9.83],[.42,9.86],[.45,9.92],[.42,9.98],[.30,10.01],[.27,10.06],[.13,10.09],[.09,10.14],[0,10.16]]);set(MAT.ASHLAR,MARBLE,true);skin(quatre,[[0,10.16],[0,11.62]]);set(MAT.PLAIN,MARBLE,true);
  skin(quatre,[[0,11.62],[.05,11.63],[.07,11.67],[.05,11.71],[.02,11.73],[.05,11.77],[.12,11.80],[.19,11.86],[.21,11.90],[.31,11.905],[.32,11.92],[.32,12.09],[.29,12.11],[.14,12.17],[-.02,12.29],[-.05,12.42],[-.30,12.50],[-.42,12.58],[-.44,12.72]]);lid(quatre,-.44,12.72);
  // the block each prow stands on, set across the corner
  for(const[a,b]of[[1,1],[1,-1],[-1,-1],[-1,1]]){const q=Math.SQRT1_2,P=(s,z,h)=>[(a*z+b*s)*q,(b*z-a*s)*q,h],bk=(w,z0,z1,h0,h1)=>{const f=[a*q,b*q,0],r=[b*q,-a*q,0];face([P(-w,z1,h0),P(w,z1,h0),P(w,z1,h1),P(-w,z1,h1)],f,.95);for(const g of[-1,1])face([P(g*w,z0,h0),P(g*w,z1,h0),P(g*w,z1,h1),P(g*w,z0,h1)],r.map(v=>v*g),.9);face([P(-w,z0,h1),P(w,z0,h1),P(w,z1,h1),P(-w,z1,h1)],[0,0,1],1)};
    set(MAT.ASHLAR,MARBLE,true);bk(.80,3.6,6.05,FL,8.02);bk(.74,3.6,5.98,8.02,8.12);bk(.58,3.6,5.72,8.12,9.22);set(MAT.PLAIN,MARBLE,true);bk(.62,3.6,5.76,9.22,9.34)}
  // corner blocks under the shaft
  skin(rect(2.42,2.42),[[.03,12.70],[.03,12.80],[0,12.83],[0,13.30],[.05,13.33],[.09,13.38],[.09,13.45],[.0,13.49]]);lid(rect(2.42,2.42),0,13.49);
  skin(rect(2.0,2.0),[[.14,13.48],[.14,13.62],[.10,13.70],[.02,13.76],[0,13.80],[-.10,14.2],[-.02,14.50],[.03,14.56],[.05,14.60],[.17,14.63],[.18,14.72],[.0,14.78]]);lid(rect(2.0,2.0),0,14.78);
  // the drums under the Queen and under Charity
  const q=disc(0,2.94,1.70,0,PI);skin(q,[[.12,12.70],[.12,12.84],[.02,12.88],[0,13.36],[.02,13.41],[.07,13.46],[.10,13.49],[.10,13.56],[.0,13.60]]);lid(q,0,13.60);const q2=disc(0,2.9,1.45,0,PI);skin(q2,[[.05,13.59],[.09,13.65],[.05,13.72],[0,13.75],[0,13.84]]);lid(q2,0,13.84);
  const c=disc(0,-1.92,1.86,PI,2*PI);skin(c,[[.42,12.70],[.40,12.84],[.22,12.92],[.20,13.02],[.02,13.06],[0,13.12],[0,13.26],[.03,13.31],[.12,13.35],[.15,13.38],[.15,13.46],[.06,13.50],[.04,13.74],[0,13.78]]);lid(c,0,13.78);
  // lettering cut on the bow toward the Mall
  set(MAT.PLAIN,MARBLE);kind('hi');const cut=(t,h,z,w)=>{const e=ctx.txt?.(t,'serif');if(!e)return;const n=12,U=k=>{const a=(w/2-w*k/n)/2.55;return C.W(Math.sin(a)*2.55,2.42+Math.cos(a)*2.55)};for(let k=0;k<n;k++){const F=new Frame([U(k),U(k+1)]);F.R=null;sign(B,F,0,F.L,h-z/2,h+z/2,.022,{...e,x:e.x+e.w*k/n-(k?1.5:0),w:e.w/n+3},[160,151,134])}};
  cut('VICTORIA',11.20,.30,1.95);cut('REGINA IMPERATRIX',10.78,.27,3.1)}
// ---- the shaft: battered, with paired corner strips, a carved frieze, and an arched shell niche behind each seated figure
const hw=(h,b)=>b+(19.97-h)*.048;
function shaft(C){const{set,kind,skin,face,box,grid,rect,B,low}=C;kind('hero');set(MAT.ASHLAR,MARBLE,true);const A0=1.62,B0=1.55;
  // side k: 0 Mall, 1 palace, 2 south-east, 3 north-west; s along the face, d out from it
  const P=(k,s,h,d)=>{const t=(k<2?hw(h,B0):hw(h,A0))+d;return k===0?[s,t,h]:k===1?[-s,-t,h]:k===2?[t,-s,h]:[-t,s,h]},N=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0]],half=(k,h)=>k<2?hw(h,A0):hw(h,B0);
  const pn=(k,s0,s1,h0,h1,d,ao=1)=>face([P(k,s0,h0,d),P(k,s1,h0,d),P(k,s1,h1,d),P(k,s0,h1,d)],N[k],ao),bar=(k,a,b,h0,h1,d0,d1,f='lrtb')=>{pn(k,a,b,h0,h1,d1);const T=N[k===0?2:k===1?3:k===2?1:0];if(f.includes('l'))face([P(k,a,h0,d0),P(k,a,h0,d1),P(k,a,h1,d1),P(k,a,h1,d0)],T.map(z=>-z),.8);if(f.includes('r'))face([P(k,b,h0,d0),P(k,b,h0,d1),P(k,b,h1,d1),P(k,b,h1,d0)],T,.8);if(f.includes('t'))face([P(k,a,h1,d0),P(k,b,h1,d0),P(k,b,h1,d1),P(k,a,h1,d1)],[0,0,1],1);if(f.includes('b'))face([P(k,a,h0,d0),P(k,b,h0,d0),P(k,b,h0,d1),P(k,a,h0,d1)],[0,0,-1],.5)};
  const H0=15.38,H1=19.97,pw=.50,sp=18.05,Ri=.88,Ro=1.27;
  for(let k=0;k<4;k++){const e0=half(k,H0),e1=half(k,H1);
    for(const g of[-1,1]){const T=N[k<2?2:0].map(z=>z);void T;const a=h=>g*half(k,h),b=h=>g*(half(k,h)-pw);const q=(d)=>[P(k,a(H0),H0,d),P(k,b(H0),H0,d),P(k,b(H1),H1,d),P(k,a(H1),H1,d)];face(q(0),N[k],1);const m=q(-.09),n=q(0);face([m[1],n[1],n[2],m[2]],P(k,-g,0,0).map((z,i)=>i<2?z-P(k,0,0,0)[i]:0),.7)}
    const s0=e0-pw,s1=e1-pw;if(k>1){face([P(k,-s0,H0,-.09),P(k,s0,H0,-.09),P(k,s1,H1,-.09),P(k,-s1,H1,-.09)],N[k],.95);continue}
    // field with the arch cut out of it
    const n=low?10:20,E=h=>half(k,h)-pw;for(const g of[-1,1])face([P(k,g*Ri,H0,-.09),P(k,g*E(H0),H0,-.09),P(k,g*E(H1),H1,-.09),P(k,g*Ri,H1,-.09)],N[k],.95);for(let i=0;i<n;i++){const a=PI*i/n,b=PI*(i+1)/n,x0=Ri*Math.cos(a),x1=Ri*Math.cos(b),y0=sp+Ri*Math.sin(a),y1=sp+Ri*Math.sin(b);face([P(k,x0,y0,-.09),P(k,x1,y1,-.09),P(k,x1,H1,-.09),P(k,x0,H1,-.09)],N[k],.95)}}
  // aedicule: strips, impost, moulded arch; everything stands to a true plane, not the batter
  const X=[1.93,1.93];for(let k=0;k<2;k++){const g=k?-1:1,Q=(s,h,t)=>[g*s,g*t,h],Nn=[0,g,0],T=X[k];
    const qb=(a,b,h0,h1,t0,t1,f='lrtb')=>{face([Q(a,h0,t1),Q(b,h0,t1),Q(b,h1,t1),Q(a,h1,t1)],Nn,1);if(f.includes('l'))face([Q(a,h0,t0),Q(a,h0,t1),Q(a,h1,t1),Q(a,h1,t0)],[-g,0,0],.8);if(f.includes('r'))face([Q(b,h0,t0),Q(b,h0,t1),Q(b,h1,t1),Q(b,h1,t0)],[g,0,0],.8);if(f.includes('t'))face([Q(a,h1,t0),Q(b,h1,t0),Q(b,h1,t1),Q(a,h1,t1)],[0,0,1],1);if(f.includes('b'))face([Q(a,h0,t0),Q(b,h0,t0),Q(b,h0,t1),Q(a,h0,t1)],[0,0,-1],.45)};
    set(MAT.PLAIN,MARBLE,true);for(const e of[-1,1]){const a=e>0?Ri+.03:-1.27,b=e>0?1.27:-Ri-.03;qb(a,b,H0-.1,sp,1.45,T-.04);B.bake=false;const w=.05;qb(a+w,b-w,H0,17.45,T-.04,T-.01,'lrt');for(const[o,h0,h1,t]of[[.02,17.42,17.46,.02],[.045,17.46,17.52,.045],[-.02,17.52,17.72,.0],[.02,17.72,17.76,.03],[.06,17.76,17.84,.06],[.09,17.84,17.90,.09],[.13,17.90,18.05,.14]])qb(a-o,b+o,h0,h1,1.4,T-.04+t);B.bake=true}
    // archivolt: three bands with a fluted hollow between
    const n=low?12:20,bands=[[Ri,T-.10],[Ri+.03,T-.03],[Ri+.07,T-.02],[Ri+.09,T-.07],[Ri+.24,T-.05],[Ri+.26,T],[Ri+.33,T+.02],[Ro+.02,T+.03],[Ro+.02,1.45]];
    const ring=bands.map(([r,t])=>[...Array(n+1)].map((_,i)=>{const a=PI*i/n;return Q(Math.cos(a)*r,sp+Math.sin(a)*r,t)}));for(let j=0;j<ring.length-1;j++)for(let i=0;i<n;i++){const am=PI*(i+.5)/n,[r0,t0]=bands[j],[r1,t1]=bands[j+1],f=Math.abs(t1-t0)<Math.abs(r1-r0)?0:(t1>t0?-1:1);face([ring[j][i],ring[j][i+1],ring[j+1][i+1],ring[j+1][i]],f===0?Nn:[g*Math.cos(am)*f,0,Math.sin(am)*f],j===3&&i%2&&!low?.72:1)}
    // the niche: half drum, a band at the springing, and the shell
    const nb=low?8:16,cv=1.62,arc=(r,h)=>[...Array(nb+1)].map((_,i)=>{const a=PI*i/nb;return Q(Math.cos(a)*r,h,cv-Math.sin(a)*r)}),inn=p=>[-p[0],g*cv-p[1],0];
    const pr=[[.86,H0-.1],[.86,17.42],[.80,17.45],[.80,17.50],[.86,17.53],[.86,17.72],[.82,17.75],[.78,17.84],[.73,17.90],[.72,18.05]];for(let j=0;j<pr.length-1;j++){const a=arc(pr[j][0],pr[j][1]),b=arc(pr[j+1][0],pr[j+1][1]);const dn=pr[j+1][0]<pr[j][0]&&pr[j+1][1]-pr[j][1]<.1;for(let i=0;i<nb;i++)face([a[i],a[i+1],b[i+1],b[i]],dn?[0,0,-1]:inn(a[i]),j===1||j===4?.62:dn?.4:.75)}
    {const a=arc(.93,H0-.1),b=arc(.93,sp+1.0);for(let i=0;i<nb;i++)face([a[i],a[i+1],b[i+1],b[i]],inn(a[i]),.5)}
    face([Q(-Ri,sp,cv),Q(Ri,sp,cv),Q(Ri*.7,sp,cv-.62),Q(-Ri*.7,sp,cv-.62)],[0,0,1],.7);
    const fl=13,na=low?fl*2:fl*6,nd=low?4:9,G=[];for(let i=0;i<=na;i++){const a=PI*i/na,row=[],ph=Math.abs(Math.sin(a*fl/1)),sc=1+.045*ph;for(let j=0;j<=nd;j++){const f=j/nd*PI/2*.97,r=.80*(j?1-(1-ph)*.10*Math.cos(f)*.9:sc),R=r;row.push(Q(Math.cos(a)*R*Math.cos(f),sp+Math.sin(a)*R*Math.cos(f)+.02,cv+.05-Math.sin(f)*R*.98))}G.push(row)}grid(G,p=>[-p[0],g*(cv+.4)-p[1],sp+.1-p[2]],(i,j)=>(.42+.5*Math.abs(Math.sin(i*PI*fl)))*(1-.3*j));
    const lip=[];for(let i=0;i<=n;i++){const a=PI*i/n;lip.push([Q(Math.cos(a)*Ri,sp+Math.sin(a)*Ri,T-.10),Q(Math.cos(a)*Ri,sp+Math.sin(a)*Ri,cv+.06),Q(Math.cos(a)*.79,sp+Math.sin(a)*.79,cv+.05)])}for(let i=0;i<n;i++)for(let j=0;j<2;j++){const a=PI*(i+.5)/n;face([lip[i][j],lip[i+1][j],lip[i+1][j+1],lip[i][j+1]],j?Nn:[-g*Math.cos(a),0,-Math.sin(a)],.7)}}
  // foot of the shaft
  set(MAT.PLAIN,MARBLE,true);const ft=rect(hw(15.2,A0),hw(15.2,B0));skin(ft,[[.16,14.76],[.16,14.92],[.13,14.98],[.05,15.02],[.05,15.08],[.10,15.11],[.10,15.17],[.02,15.24],[-.01,15.40]]);
  // architrave, frieze and cornice
  const tp=rect(A0,B0);skin(tp,[[-.10,19.95],[.0,19.95],[.0,20.05],[.03,20.06],[.03,20.17],[.07,20.21],[.08,20.29],[-.06,20.31],[-.06,20.80],[-.02,20.82],[.05,20.88],[.07,20.91],[.07,21.09],[.17,21.11],[.19,21.13],[.43,21.135],[.44,21.15],[.44,21.27],[.47,21.29],[.50,21.34],[.57,21.40],[.60,21.42],[.60,21.47],[.2,21.53]]);C.lid(tp,.2,21.53);
  B.bake=false;kind('hi');for(let k=0;k<4;k++){const L=(k<2?A0:B0),Y=(k<2?B0:A0),q=(s0,s1,h0,h1,d0,d1,f)=>{const g=[[0,1],[0,-1],[1,0],[-1,0]][k],t=[[1,0],[-1,0],[0,-1],[0,1]][k],p=(s,h,d)=>[g[0]*(Y+d)+t[0]*s,g[1]*(Y+d)+t[1]*s,h],n=[...g,0],m=[...t,0];face([p(s0,h0,d1),p(s1,h0,d1),p(s1,h1,d1),p(s0,h1,d1)],n,1);face([p(s0,h0,d0),p(s0,h0,d1),p(s0,h1,d1),p(s0,h1,d0)],m.map(z=>-z),.8);face([p(s1,h0,d0),p(s1,h0,d1),p(s1,h1,d1),p(s1,h1,d0)],m,.8);if(f?.includes('b'))face([p(s0,h0,d0),p(s1,h0,d0),p(s1,h0,d1),p(s0,h0,d1)],[0,0,-1],.5);if(f?.includes('t'))face([p(s0,h1,d0),p(s1,h1,d0),p(s1,h1,d1),p(s0,h1,d1)],[0,0,1],1)};
    const st=low?.26:.13;for(let s=-L-.05+st/2;s<L+.05;s+=st)q(s-st*.28,s+st*.28,20.94,21.07,.07,.16,'b');
    // corner strips run on through the entablature as little carved capitals
    for(const e of[-1,1]){const a=e>0?L-pw:-L,b=e>0?L:-L+pw;q(a-.0,b+.0,19.93,20.06,-.05,.035,'b');q(a-.0,b+.0,20.06,20.19,-.05,.07,'b');q(a-.03,b+.03,20.19,20.30,-.05,.12,'tb');q(a+.02,b-.02,20.30,20.80,-.08,.0,'');q(a-.03,b+.03,20.80,20.86,-.05,.06,'b');q(a-.06,b+.06,20.86,20.93,-.05,.12,'b');
      if(!low)for(const z of[-1,1]){const m=(a+b)/2+z*(pw/2-.09);leafy(C,(s,h,d)=>{const g=[[0,1],[0,-1],[1,0],[-1,0]][k],t=[[1,0],[-1,0],[0,-1],[0,1]][k];return[g[0]*(Y+d)+t[0]*s,g[1]*(Y+d)+t[1]*s,h]},m,20.33,.13,.42,z)}}
    // rinceau in the frieze: two scrolls with a palmette between
    if(!low){const g=[[0,1],[0,-1],[1,0],[-1,0]][k],t=[[1,0],[-1,0],[0,-1],[0,1]][k],p=(s,h,d)=>[g[0]*(Y-.06+d)+t[0]*s,g[1]*(Y-.06+d)+t[1]*s,h];scrolls(C,p,[...g,0],L-pw-.05,20.55)}}
  kind('hero')}
// a small acanthus leaf on a face
function leafy({face},p,s,h,w,H,z){const K=[[0,.02,.7],[.35,.05,1],[.7,.07,.85],[1,.13,.3]];for(let i=0;i<3;i++){const a=K[i],b=K[i+1];for(const e of[-1,1])face([p(s,h+a[0]*H,a[1]+.03),p(s+e*w*a[2]*.55,h+a[0]*H,a[1]-.02),p(s+e*w*b[2]*.55,h+b[0]*H,b[1]-.02),p(s,h+b[0]*H,b[1]+.03)],[...sub(p(s,h,1),p(s,h,0)).slice(0,2),.1],e*z>0?.75:1)}}
// relief scrollwork: tapering ridges with a triangular section
const fine=(P,k)=>{const o=[],m=P.length-1,q=i=>P[Math.max(0,Math.min(m,i))];for(let i=0;i<m;i++)for(let j=0;j<k;j++){const t=j/k,a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);o.push([0,1].map(x=>.5*(2*b[x]+(c[x]-a[x])*t+(2*a[x]-5*b[x]+4*c[x]-d[x])*t*t+(3*b[x]-a[x]-3*c[x]+d[x])*t*t*t)))}o.push(P[m]);return o};
function ridge({face},p,n,P,w,d,lo=.62){for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],t=i/(P.length-1),r=w*(1-.6*t),r2=w*(1-.6*(i+1)/(P.length-1)),L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/L,y=(b[0]-a[0])/L;for(const e of[-1,1])face([p(a[0],a[1],d),p(a[0]+x*r*e,a[1]+y*r*e,.004),p(b[0]+x*r2*e,b[1]+y*r2*e,.004),p(b[0],b[1],d)],[n[0]+0,n[1],n[2]+y*e*.6],lo+(1-lo)*(y*e>0))}}
function scrolls(C,p,n,L,h){for(const e of[-1,1]){const c=[e*L*.52,h],S=[];for(let i=0;i<=16;i++){const t=i/16,a=PI*(.1+t*2.7),r=.17*(1-t*.82);S.push([c[0]+e*Math.cos(a)*r,c[1]+Math.sin(a)*r])}ridge(C,p,n,S,.032,.05);ridge(C,p,n,[[e*.06,h-.17],[e*L*.18,h-.12],[e*L*.3,h+.05],S[0]],.03,.045);ridge(C,p,n,[S[0],[e*L*.75,h+.12],[e*L*.88,h],[e*L*.97,h-.13]],.03,.045);ridge(C,p,n,[[e*L*.7,h-.05],[e*L*.8,h-.17],[e*L*.95,h-.18]],.028,.04);ridge(C,p,n,[[e*L*.2,h-.1],[e*L*.26,h-.19],[e*L*.4,h-.2]],.025,.04)}for(let i=-2;i<=2;i++)ridge(C,p,n,[[i*.015,h-.16],[i*.05,h-.02],[i*.10,h+.17-Math.abs(i)*.035]],.03,.05)}
// ---- above the cornice: the stepped seat of the gilded figures, a carved lunette to front and back, and the block under the globe
function attic(C){const{set,kind,skin,lid,rect,face,box,disc,B,low}=C;kind('hero');set(MAT.PLAIN,GREEN.map((v,i)=>v*.5+MARBLE[i]*.5),true);
  skin(rect(2.0,1.62),[[0,21.50],[0,21.80],[-.03,21.83],[-.12,21.84]]);skin(rect(1.80,1.42),[[.06,21.84],[.06,21.93],[0,21.98],[0,22.12],[.02,22.15],[-.3,22.17]]);lid(rect(1.80,1.42),-.3,22.17);
  skin(rect(.90,1.05),[[.08,22.16],[.08,22.24],[.0,22.30],[0,23.12],[.02,23.15],[.05,23.2],[.10,23.23],[.11,23.33],[.0,23.38]]);lid(rect(.90,1.05),0,23.38);
  for(const g of[1,-1]){const n=low?10:22,r=1.74,cy=22.45-1.74,a0=Math.asin(1.56/r),v0=1.38,v1=1.98,P=[];for(let i=0;i<=n;i++){const a=-a0+2*a0*i/n;P.push([Math.sin(a)*r,Math.max(21.5,cy+Math.cos(a)*r)])}
    set(MAT.PLAIN,MARBLE,true);for(let i=0;i<n;i++){const[a,b]=[P[i],P[i+1]],m=(a[0]+b[0])/2;face([[a[0],g*v0,a[1]],[b[0],g*v0,b[1]],[b[0],g*v1,b[1]],[a[0],g*v1,a[1]]],[m,0,1],1);face([[a[0],g*v1,21.48],[b[0],g*v1,21.48],[b[0],g*v1,b[1]],[a[0],g*v1,a[1]]],[0,g,0],.95)}
    // cartouche standing on the block
    const s=[];for(let i=0;i<=12;i++){const a=PI*i/12;s.push([Math.cos(a)*.40,23.52+Math.sin(a)*.42])}s.unshift([.62,23.38]);s.push([-.62,23.38]);for(let i=0;i<s.length-1;i++){const a=s[i],b=s[i+1];face([[a[0],g*1.12,a[1]],[b[0],g*1.12,b[1]],[b[0],g*.7,b[1]],[a[0],g*.7,a[1]]],[(a[0]+b[0])/2,0,(a[1]+b[1])/2-23.4],1);face([[a[0],g*1.12,a[1]],[b[0],g*1.12,b[1]],[b[0]*.8,g*1.17,23.38+(b[1]-23.38)*.82],[a[0]*.8,g*1.17,23.38+(a[1]-23.38)*.82]],[0,g,0],1);face([[a[0]*.8,g*1.17,23.38+(a[1]-23.38)*.82],[b[0]*.8,g*1.17,23.38+(b[1]-23.38)*.82],[0,g*1.14,23.38]],[0,g,0],.8)}}}
// ---- the plateau: paving, steps to the Mall and the Palace, the two basins and the walls round them
function plateau(C){const{set,kind,face,B,ctx,low,W:M,V}=C,{triF}=ctx,raw=ctx.raw;kind('hero');
  const sym=[];for(const g of[1,-1]){const h=[...HALF].map(p=>[g*p[0],p[1]]),b=[...HALF].reverse().map(p=>[g*p[0],-p[1]]);sym.push(g>0?[...b,...h]:[...h].reverse().concat([...b].reverse()).map(p=>p))}
  // walls travel so that outward (toward the water) is on the right
  const right=sym[0],left=sym[1],arc=(r,a0,a1,n)=>[...Array(n+1)].map((_,i)=>{const a=a0+(a1-a0)*i/n;return[Math.cos(a)*r,Math.sin(a)*r]});
  const jn=r=>{let lo=16.8,hi=27;for(let i=0;i<30;i++){const v=(lo+hi)/2,u=7+(v-16.8)*.464;Math.hypot(u,v)<r?lo=v:hi=v}return Math.atan2(lo,7+(lo-16.8)*.464)};
  // floor
  set(MAT.YORK,[168,160,146],true);B.flag=1;{const a=jn(STEPS[0]),top=arc(STEPS[0],a,PI-a,14),bot=arc(STEPS[0],PI+a,2*PI-a,14);B.poly([...right,...top,...left,...bot].map(p=>M(...p)),[],FL,1,triF)}
  // flights: r runs outward, h falls
  for(const s of[0,PI]){const fl=(r0,r1,h0,h1,n)=>{for(let i=0;i<n;i++){const ra=r0+(r1-r0)*i/n,rb=r0+(r1-r0)*(i+1)/n,ha=h0+(h1-h0)*i/n,hb=h0+(h1-h0)*(i+1)/n,a=jn(ra),b=jn(rb),m=low?8:14;B.flag=0;set(MAT.GRANITE,STEP,true);for(let k=0;k<m;k++){const t=k/m,q=(k+1)/m,A=s+a+(PI-2*a)*t,A2=s+a+(PI-2*a)*q,E=s+b+(PI-2*b)*t,E2=s+b+(PI-2*b)*q,p=(z,r,h)=>[Math.cos(z)*r,Math.sin(z)*r,h],mid=(A+A2)/2;face([p(A,ra,hb),p(A2,ra,hb),p(A2,ra,ha-.05),p(A,ra,ha-.05)],[Math.cos(mid),Math.sin(mid),0],.72);face([p(A,ra+.02,ha-.05),p(A2,ra+.02,ha-.05),p(A2,ra+.02,ha),p(A,ra+.02,ha)],[Math.cos(mid),Math.sin(mid),0],1);face([p(A,ra,ha-.05),p(A2,ra,ha-.05),p(A2,ra+.02,ha-.05),p(A,ra+.02,ha-.05)],[0,0,-1],.4);if(i)face([p(A,ra-(r1-r0)/n,ha),p(A2,ra-(r1-r0)/n,ha),p(A2,ra+.02,ha),p(A,ra+.02,ha)],[0,0,1],1);if(i===n-1&&hb>GR+.1)void E2}
        }};
    fl(STEPS[0],STEPS[1],FL,LAND,STEPS[2]);set(MAT.YORK,[170,162,148],true);B.flag=1;const a=jn(STEPS[1]-.33),b=jn(26.1),A=arc(STEPS[1]-.33,s+a,s+PI-a,14),Z=arc(26.12,s+b,s+PI-b,14);for(let i=0;i<14;i++)face([[...A[i],LAND],[...A[i+1],LAND],[...Z[i+1],LAND],[...Z[i],LAND]],[0,0,1],1);B.flag=0;
    fl(26.1,27.3,LAND,GR,3)}
  // paving out to the ring of posts
  set(MAT.YORK,[166,158,146],true);B.flag=1;{const n=72,R3=[26.0,27.35,29.4,31.25].map(r=>arc(r,0,2*PI,n)),g=p=>{const q=M(...p);return raw(...q)+.025};for(let k=0;k<3;k++)for(let i=0;i<n;i++){const A=R3[k],Z=R3[k+1];face([A[i],A[i+1],Z[i+1],Z[i]].map((p,j)=>[...p,g(p)]),[0,0,1],1)}}B.flag=0;
  const F=P=>{const f=new Frame(P.map(p=>M(...p)));f.R=null;return f};
  for(const[g,P]of[[1,right],[-1,left]]){const f=F(P),L=f.L,bs=GR+.05,e={m0:1e-9,m1:1e-9};set(MAT.ASHLAR,WARM,true);
    // which stretch is the block that carries the arch: between the two straight ends
    const blk=[HALF.length-1,HALF.length],s0=f.S[blk[0]],s1=f.S[blk[1]];
    for(const[a,b]of[[0,s0],[s1,L]]){B.mould(f,a,b,[[.22,bs-.2],[.22,5.98],[.17,6.03],[.06,6.06],[.03,6.10],[0,6.14]],e);B.mould(f,a,b,[[0,6.14],[0,7.72]],e);set(MAT.PLAIN,WARM,true);B.mould(f,a,b,[[0,7.72],[.03,7.74],[.04,7.80],[.09,7.85],[.13,7.90],[.22,7.92],[.23,7.94],[.23,8.06],[.19,8.10],[.02,8.17],[-.38,8.17],[-.44,8.12],[-.44,8.0],[-.36,7.96],[-.34,FL-.02]],e);set(MAT.ASHLAR,WARM,true)}
    panels(C,f,s0,s1,L);
    // the wall beside the steps, low, running out to the lion's plinth
    for(const z of[1,-1]){const a=[g*7.0,z*16.8],b=[g*FLK[0],z*FLK[1]],run=(g*z>0)?[a,b]:[b,a],q=F(run),back=F([...run].reverse()),h=7.62;const mo=[[.12,GR-.1],[.12,5.98],[.0,6.06],[0,7.28],[.06,7.36],[.10,7.42],[.10,7.54],[.04,7.6],[-.3,h]];set(MAT.ASHLAR,WARM,true);B.mould(q,0,q.L,mo,{m0:1e-9,m1:1e-9});B.mould(back,0,back.L,[[.62,GR-.1],[.62,7.28],[.68,7.36],[.72,7.42],[.72,7.54],[.66,7.6],[.3,h]],{m0:1e-9,m1:1e-9});
      // the swoop from the high wall down to the low one
      const n=low?5:10,sw=(run===undefined?0:0),dir=[(b[0]-a[0]),(b[1]-a[1])],l=Math.hypot(...dir);dir[0]/=l;dir[1]/=l;const nx=[dir[1]*g*z,-dir[0]*g*z],T=[];for(let i=0;i<=n;i++){const t=i/n;T.push([t*1.25-.35,t<.28?8.17:8.17-(8.17-h)*Math.sin((t-.28)/.72*PI/2)])}void sw;
      for(let i=0;i<n;i++){const[s,y]=T[i],[s2,y2]=T[i+1],p=(s,o,h)=>[a[0]+dir[0]*s+nx[0]*o,a[1]+dir[1]*s+nx[1]*o,h],N=[...nx,0],I=[-nx[0],-nx[1],0];face([p(s,0,7.3),p(s2,0,7.3),p(s2,0,y2-.2),p(s,0,y-.2)],N,1);face([p(s,-.62,7.3),p(s2,-.62,7.3),p(s2,-.62,y2-.2),p(s,-.62,y-.2)],I,1);face([p(s,.10,y-.2),p(s2,.10,y2-.2),p(s2,.10,y2-.05),p(s,.10,y-.05)],N,1);face([p(s,-.72,y-.2),p(s2,-.72,y2-.2),p(s2,-.72,y2-.05),p(s,-.72,y-.05)],I,1);face([p(s,.10,y-.05),p(s2,.10,y2-.05),p(s2,-.31,y2),p(s,-.31,y)],[0,0,1],1);face([p(s,-.72,y-.05),p(s2,-.72,y2-.05),p(s2,-.31,y2),p(s,-.31,y)],[0,0,1],1);face([p(s,0,y-.2),p(s2,0,y2-.2),p(s2,.10,y2-.2),p(s,.10,y-.2)],[0,0,-1],.5);face([p(s,-.62,y-.2),p(s2,-.62,y2-.2),p(s2,-.72,y2-.2),p(s,-.72,y-.2)],[0,0,-1],.5)}}
    // outer rim and the water
    const an=Math.atan2(22.6,12.9),n=low?14:36,rim=arc(R,-an,an,n).map(p=>[p[0]*g,p[1]*g]),r=F(rim);set(MAT.ASHLAR,WARM,true);B.mould(r,0,r.L,[[.72,GR-.2],[.72,5.62],[.68,5.66],[.12,5.67],[.10,5.72],[.04,5.76],[.04,5.90],[.08,5.93],[.10,5.98],[.10,6.05],[.05,6.09],[-.30,6.09],[-.36,6.05],[-.36,5.96],[-.30,5.93],[-.30,5.3]],e);
    for(const z of[1,-1]){const a=[g*FLK[0],z*FLK[1]],b=[g*13.1,z*22.45],q=F(g*z>0?[a,b]:[b,a]);set(MAT.ASHLAR,WARM,true);B.mould(q,0,q.L,[[.5,GR-.2],[.5,5.62],[.12,5.67],[.04,5.76],[.04,5.90],[.10,5.98],[.10,6.05],[.05,6.09],[-.34,6.09],[-.34,5.3]],e)}
    const wat=[...(g>0?right:left),[g*FLK[0],g*FLK[1]],...arc(R-.1,an,-an,n).map(p=>[p[0]*g,p[1]*g]),[g*FLK[0],-g*FLK[1]]];B.flag=8;set(MAT.PLAIN,[58,92,92],false);B.poly(wat.map(p=>M(...p)),[],5.88,1,triF);B.flag=0;
    arch(C,g)}
  const col=(P)=>{for(let i=0;i<P.length-1;i++)ctx.colliders.push(['w',...M(...P[i]),...M(...P[i+1])])};
  for(const g of[1,-1]){const P=g>0?right:left;col(P);for(const z of[1,-1])col([[g*7,z*16.8],[g*FLK[0],z*FLK[1]],[g*13.1,z*22.45]]);const an=Math.atan2(22.6,12.9);col(arc(R,-an,an,24).map(p=>[p[0]*g,p[1]*g]))}
  const q=C.quatre(1.6),ring=[];for(const r of q)ring.push(...r.p);ring.push(ring[0]);col(ring.filter((_,i)=>i%4===0).concat([ring[0]]))}
// marble strips and sunk fields along the basin walls, sea creatures in the fields, and the bronze fountain panel at each end
function panels(C,f,s0,s1,L){const{B,set,kind,low}=C;kind('hi');
  for(const[a,b,g]of[[0,s0,1],[s1,L,-1]]){const at=t=>g>0?a+t:b-t,seg=(t0,t1,h0,h1,d,fl='lrtb')=>{const x=at(t0),y=at(t1);B.box(f,Math.min(x,y),Math.max(x,y),h0,h1,0,d,fl)},W0=b-a;
    // t from the end beside the steps: the curl with its bronze panel, pilasters, a long field, pilasters
    set(MAT.PLAIN,[196,190,176]);seg(.15,.42,6.14,7.72,.05);seg(1.95,2.25,6.14,7.72,.05);set(MAT.PLAIN,[36,35,32]);seg(.52,1.86,6.42,7.66,.03);
    set(MAT.PLAIN,[196,190,176]);seg(.44,.52,6.36,7.70,.07);seg(1.86,1.94,6.36,7.70,.07);seg(.44,1.94,6.32,6.42,.08);
    for(const t of[3.05,W0-.95])for(const o of[0,.62])seg(t+o,t+o+.5,6.14,7.72,.05);
    if(!low){const n0=t=>{const q=f.at(at(t),0),r=f.at(at(t),1),a=inv(q[0],q[1]),b=inv(r[0],r[1]);return[b[0]-a[0],b[1]-a[1],0]},P=(t,h,d)=>{const q=f.at(at(t),d);return[...inv(q[0],q[1]),h]};
      // the bronze: a river god's mask, his beard and hair running out in scrolls under a swag
      const c=1.19,y=7.02,N=n0(c),Pb=(t,h,d)=>P(t,h,d+.03);set(MAT.PLAIN,[44,43,39]);const rd=(p,w,d)=>ridge(C,Pb,N,fine(p,p.length>9||C.low?1:2),w,d),sp=(x,z,e,r)=>{const o=[];for(let i=0;i<=14;i++){const a=PI*(1.0-i/14*2.6),q=r*(1-i/14*.8);o.push([x+e*Math.cos(a)*q,z+Math.sin(a)*q])}rd(o,.05,.07)};
      for(const e of[-1,1]){sp(c+e*.36,y+.10,e,.21);sp(c+e*.36,y-.32,e,.17);rd([[c,y+.30],[c+e*.20,y+.44],[c+e*.42,y+.46],[c+e*.60,y+.36]],.05,.07);rd([[c,y+.20],[c+e*.10,y+.18],[c+e*.16,y+.06],[c+e*.12,y-.10]],.035,.08);rd([[c+e*.02,y+.07],[c+e*.07,y+.09],[c+e*.12,y+.05]],.028,.11);rd([[c+e*.01,y-.11],[c+e*.10,y-.13],[c+e*.20,y-.22],[c+e*.26,y-.16]],.035,.10);for(let i=0;i<3;i++)rd([[c+e*(.03+.05*i),y-.17],[c+e*(.05+.07*i),y-.34],[c+e*(.02+.09*i),y-.50]],.028,.08)}rd([[c,y+.12],[c,y-.09]],.05,.14);
      // the marble: people of the sea riding over the waves, their tails coiled behind them
      set(MAT.PLAIN,[197,191,178]);const T0=4.75,T1=W0-1.65,m=Math.max(1,Math.round((T1-T0)/1.75));for(let k=0;k<m;k++){const x=T0+(T1-T0)*(k+.5)/m,e=k%2?1:-1,N=n0(x),R=(p,w,d)=>ridge(C,P,N,fine(p,p.length>9||C.low?1:2).map(q=>[x+e*q[0],q[1]]),w,d*1.15,.90),o=[];for(let i=0;i<=16;i++){const a=PI*(1.5-i/16*2.5),q=.23*(1-i/16*.62);o.push([-.42+Math.cos(a)*q,6.76+Math.sin(a)*q])}
        R([[.10,7.12],[.12,6.92],[.06,6.72],[-.16,6.58],...o],.115,.075);R([[.10,7.06],[.13,7.18],[.12,7.28]],.105,.085);R([[.125,7.29],[.15,7.36],[.13,7.45]],.062,.085);R([[.16,7.20],[.34,7.10],[.50,7.22],[.62,7.40]],.042,.065);R([[.06,7.20],[-.10,7.08],[-.24,7.12],[-.34,7.24]],.040,.055);R([[.10,7.44],[-.04,7.46],[-.16,7.40],[-.26,7.44]],.035,.04);
        for(let i=0;i<4;i++)R([[-.80+.44*i,6.44],[-.66+.44*i,6.50],[-.52+.44*i,6.58],[-.45+.44*i,6.50],[-.50+.44*i,6.45]],.04,.045)}
      set(MAT.PLAIN,[196,190,176])}
    const t0=4.45,t1=W0-1.35;for(const[h0,h1]of[[7.52,7.58],[6.32,6.38]])seg(t0,t1,h0,h1,.06);for(const t of[t0,t1-.06])seg(t,t+.06,6.38,7.52,.06)}
  kind('hero')}
// the segmental arch in the middle of each basin, with a dark panel under it and a small bowl before it; two bronze figures lie on top
function arch(C,g){const{set,B,face,box,low,disc,kind}=C;kind('hero');set(MAT.ASHLAR,WARM,true);const u0=15.2,u1=17.95,X=(a,b)=>g>0?[a,b]:[-b,-a],bx=(a,b,v0,v1,h0,h1,f,ao)=>box(...X(a,b),v0,v1,h0,h1,f,ao),wide=2.05;
  for(const z of[1,-1]){const v=(a,b)=>z>0?[a,b]:[-b,-a];bx(u0,u1,...v(wide,4.42),GR,7.72);set(MAT.PLAIN,WARM,true);bx(u0,u1+.05,...v(wide-.02,4.47),7.72,7.82);bx(u0,u1+.14,...v(wide-.02,4.56),7.82,7.93,'nsewtb');bx(u0,u1+.22,...v(wide-.02,4.64),7.93,8.08,'nsewtb');bx(u0,u1+.12,...v(wide-.02,4.54),8.08,8.17);bx(u0+.2,u1-.05,...v(2.2,2.95),8.17,8.42);set(MAT.ASHLAR,WARM,true)}
  bx(u0,u1-.25,-wide,wide,GR,6.45);set(MAT.PLAIN,[40,40,37]);bx(u0,u1-.5,-1.45,1.45,6.4,7.80);set(MAT.PLAIN,WARM,true);bx(u0,u1,-wide,-1.42,6.4,7.9);bx(u0,u1,1.42,wide,6.4,7.9);
  // the arch: a segment of a ring, stepped in section
  const n=low?10:24,c=5.92,r=3.05,a0=Math.asin(2.2/r),pr=[[r-.42,u1-.02],[r-.40,u1+.10],[r-.30,u1+.12],[r-.27,u1+.18],[r-.16,u1+.20],[r-.10,u1+.28],[r,u1+.28],[r+.03,u1+.2]],P=(a,q,u)=>[g*u,Math.sin(a)*q,Math.max(7.75,c+Math.cos(a)*q)];
  for(let i=0;i<n;i++){const a=-a0+2*a0*i/n,b=-a0+2*a0*(i+1)/n,m=(a+b)/2;for(let j=0;j<pr.length-1;j++){const[q0,x0]=pr[j],[q1,x1]=pr[j+1],out=Math.abs(x1-x0)>Math.abs(q1-q0);face([P(a,q0,x0),P(b,q0,x0),P(b,q1,x1),P(a,q1,x1)],out?[0,-Math.sin(m),-Math.cos(m)]:[g,0,.1],out?.5:1)}
    face([P(a,r+.03,u1+.2),P(b,r+.03,u1+.2),P(b,r+.03,u0),P(a,r+.03,u0)],[0,Math.sin(m),Math.cos(m)],1);face([P(a,r+.03,u0),P(b,r+.03,u0),[g*u0,Math.sin(b)*r,7.6],[g*u0,Math.sin(a)*r,7.6]],[-g,0,0],1);face([P(a,r-.42,u1-.02),P(b,r-.42,u1-.02),P(b,r-.42,u1-.5),P(a,r-.42,u1-.5)],[0,-Math.sin(m),-Math.cos(m)],.45);face([P(a,r-.42,u1-.5),P(b,r-.42,u1-.5),[g*(u1-.5),Math.sin(b)*(r-.4),7.7],[g*(u1-.5),Math.sin(a)*(r-.4),7.7]],[g,0,0],.4)}
  // spill of the panel: a half-round bowl on the water
  set(MAT.PLAIN,WARM,true);const bw=disc(g*17.6,0,2.0,g>0?-PI/2:PI/2,g>0?PI/2:PI*1.5,low?10:20);C.skin(bw,[[-.25,5.5],[-.1,5.9],[.05,6.18],[.1,6.22],[.12,6.32],[.06,6.36],[-.2,6.36],[-.26,6.3],[-.34,6.2]]);B.flag=8;set(MAT.PLAIN,[60,94,92]);C.lid(bw,-.32,6.24);B.flag=0}
// ---- the four plinths of the lions, standing at the ends of the basins and turned with their walls
export const LIONS=[[1,1,'man'],[-1,1,'woman'],[1,-1,'woman'],[-1,-1,'man']],LU=10.5,LV=23.8,LA=25;
function bronzes(C){const{set,kind,B,ctx,W:M,low}=C;kind('hero');for(const[g,z]of LIONS){const a=LA*PI/180,f=[g*Math.sin(a),z*Math.cos(a)],r=[f[1],-f[0]],X=(s,t)=>[g*LU+r[0]*s+f[0]*t,z*LV+r[1]*s+f[1]*t],w=1.32,l=2.03,P=[X(w,-l),X(w,l),X(-w,l),X(-w,-l)];const F=new Frame([...[[0,-l],[w,-l],[w,l],[-w,l],[-w,-l],[0,-l]].map(p=>M(...X(...p)))]);F.R=null;void P;const e={m0:1e-9,m1:1e-9};
    set(MAT.ASHLAR,WARM,true);B.mould(F,0,F.L,[[.22,GR-.2],[.22,5.98],[.14,6.05],[.04,6.10],[0,6.16],[0,7.02]],e);set(MAT.PLAIN,WARM,true);B.mould(F,0,F.L,[[0,7.02],[.03,7.05],[.05,7.12],[.13,7.20],[.24,7.27],[.26,7.30],[.26,7.44],[.21,7.48],[.10,7.50],[.02,7.54]],e);set(MAT.PLAIN,[150,176,160],true);B.mould(F,0,F.L,[[.02,7.54],[0,7.55],[0,7.64],[-.1,7.65]],e);B.poly([[w-.1,-l+.1],[w-.1,l-.1],[-w+.1,l-.1],[-w+.1,-l+.1]].map(p=>M(...X(...p))),[],7.65,1,ctx.triF);
    set(MAT.PLAIN,[40,38,34],true);B.mould(F,0,F.L,[[-.10,7.64],[-.12,7.66],[-.14,7.97],[-.18,8.0]],e);B.poly([[w-.18,-l+.18],[w-.18,l-.18],[-w+.18,l-.18],[-w+.18,-l+.18]].map(p=>M(...X(...p))),[],8.0,1,ctx.triF);
    const q=[X(w,-l),X(w,l),X(-w,l),X(-w,-l),X(w,-l)];for(let i=0;i<4;i++)ctx.colliders.push(['w',...M(...q[i]),...M(...q[i+1])])}}
// ---- cast-iron posts and rails round the island, with the royal cypher too small to draw
function posts(C){const{set,kind,B,W:M,ctx,low}=C,raw=ctx.raw,n=52,r=31.0;kind('hi');set(MAT.PLAIN,[24,25,27]);const P=[];for(let i=0;i<n;i++){const a=(i+.5)*2*PI/n,p=[Math.cos(a)*r,Math.sin(a)*r];P.push(p);const q=M(...p),g=raw(...q);B.lathe(q[0],q[1],low?[[.13,g-.05],[.09,g+.17],[.075,g+.92],[.12,g+1.02],[0,g+1.11]]:[[.13,g-.05],[.13,g+.10],[.085,g+.18],[.075,g+.86],[.095,g+.89],[.07,g+.94],[.12,g+1.02],[.09,g+1.09],[0,g+1.11]],low?4:7);ctx.colliders.push([...q,.16])}
  for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],m=Math.atan2((a[1]+b[1])/2,(a[0]+b[0])/2)*180/PI;if(Math.abs(Math.abs(m)-90)<9)continue;const A=M(...a),Z=M(...b),h=Math.min(raw(...A),raw(...Z));for(const q of[new Frame([A,Z]),new Frame([Z,A])]){q.R=null;for(const y of[.34,.80])B.box(q,.07,q.L-.07,h+y,h+y+.045,-.02,.022,'ftb')}ctx.colliders.push(['w',...A,...Z])}}
