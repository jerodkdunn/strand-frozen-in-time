// The trees of the borough, each grown to the form of its kind and then set to its own height and spread.
// 0-2 London plane, 3 broad dome (oak, chestnut, maple), 4 tall oval (lime, ash, beech), 5 upright (pear, ginkgo, hornbeam), 6 small and spreading (cherry, apple, thorn), 7 birch, 8 willow, 9 conifer, 10 purple-leaved
import{Builder,MAT as K,rng}from'./builder.js?v=3c857997';
export const MODELS=11;
// each model's own height, crown radius, underside and top of the crown, in metres at scale 1
export const DIM=[[12,5.4,4.6],[12,5.4,4.6],[12,5.4,4.6],[12,5.7,3],[12,3.8,2.4],[12,3,2.4],[6,3,1.9],[12,3.2,2.3],[12,5,.6],[12,3.2,.8],[6,2.7,1.9]];
// what the survey packs beside each tree: height in decimetres + 1000 x kind + 100000 x spread in decimetres
export function placeTree(x,y,th,r,H0){const h=th%1000/10||H0||9+r()*5,w=Math.floor(th/100000)/10;let k=Math.floor(th/1000)%100;const v=k?k:Math.floor(r()*3),[mh,mr]=DIM[v],s=Math.max(.16,h/mh);return[x,y,r()*360,s,v,0,w?Math.max(s*.35,Math.min(s*2.2,w/2/mr)):s]}
// the crown as a round body: radius across, half height, height of its middle
export function crown(t){const[H,R,l0]=DIM[t[4]]||DIM[0],s=t[3],w=t[6]||s,lo=t[4]===8||t[4]===9?l0:Math.max(l0,Math.min(2.5,H*s*.4)/s),v=(H-lo)/2*s,c=(H+lo)/2*s;return{r:R*.84*w,v:v/.95,z:c-1.25*v/.95,c,hv:v}}
// London plane: a trunk with a root flare, recursive limbs, and sprigs of leaves whose normals follow the clump and the crown they belong to
function plane(seed,LOW){
  const r=rng(seed*31+5),B=new Builder(),L=new Builder();B.sel(0,0,'p');L.sel(0,0,'p');B.m=K.BARK;B.c=[122,114,96];const tips=[];
  const limb=(p,d,l,ra,dep)=>{const n=dep===0?(LOW?5:9):dep===1?(LOW?3:5):3,sg=dep===0?(LOW?8:12):dep===1?(LOW?5:8):4;let q=[...p],rows=[],D=[...d];const ts=dep===0&&!LOW?[0,.03,.08,.16,.28,.43,.58,.73,.87,1]:dep===0?[0,.05,.16,.42,.72,1]:Array.from({length:n+1},(_,i)=>i/n);
    for(let i=0;i<=n;i++){const t=ts[i],rr=ra*(1-.42*t)*(dep===0?1+.75*Math.exp(-t*l/.28):1);const N=Math.abs(D[2])>.9?[1,0,0]:[0,0,1];let u=[D[1]*N[2]-D[2]*N[1],D[2]*N[0]-D[0]*N[2],D[0]*N[1]-D[1]*N[0]];const ul=Math.hypot(...u);u=u.map(v=>v/ul);const v=[D[1]*u[2]-D[2]*u[1],D[2]*u[0]-D[0]*u[2],D[0]*u[1]-D[1]*u[0]];const row=[];
      for(let k=0;k<=sg;k++){const a=k*2*Math.PI/sg,c=Math.cos(a),s=Math.sin(a),nn=[0,1,2].map(j=>u[j]*c+v[j]*s),f=dep===0?rr*(1+(.16*Math.exp(-t*l/.45)+.05)*Math.sin(a*(3+seed%2)+seed*2+t*1.5)):rr;row.push(B.v(q[0]+nn[0]*f,q[1]+nn[1]*f,q[2]+nn[2]*f,nn[0],nn[1],nn[2],k/sg,q[2],0,0,dep===0?.85:.7-dep*.06))}rows.push(row);
      if(i<n){if(dep>=1&&i>0)tips.push([...q,dep]);const dt=ts[i+1]-t;q=q.map((x,j)=>x+D[j]*l*dt);const wb=dep===0?.14:.3;D=D.map((x,j)=>x+(r()-.5)*wb+(j===2?(dep===0?.02:.07):0));const m=Math.hypot(...D);D=D.map(x=>x/m)}}
    for(let j=0;j<n;j++)for(let k=0;k<sg;k++){B.tri(rows[j][k],rows[j][k+1],rows[j+1][k+1]);B.tri(rows[j][k],rows[j+1][k+1],rows[j+1][k])}
    if(dep<(LOW?2:3)){const c=dep===0?5:3;for(let i=0;i<c;i++){const a=i*2*Math.PI/c+r()*1.2,sp=dep===0?.75:.7,nd=[D[0]*.7+Math.cos(a)*sp,D[1]*.7+Math.sin(a)*sp,D[2]*.75+.12+r()*.2],m=Math.hypot(...nd);limb(q,nd.map(x=>x/m),l*(dep===0?.62:.68)*(.8+r()*.4),ra*(dep===0?.44:.5),dep+1)}}else tips.push([...q,dep]);if(dep>=1)tips.push([...q,dep])};
  limb([0,0,-.15],[0,0,1],4.7,.27,0);
  let cx=0,cy=0,cz=0;for(const t of tips){cx+=t[0]/tips.length;cy+=t[1]/tips.length;cz+=t[2]/tips.length}
  const g3=()=>(r()+r()+r()-1.5)*.9,want=LOW?340:1050;
  for(let i=0;i<want;i++){const t=tips[Math.floor(r()*tips.length)],s=(LOW?.72:.5)*(.75+r()*.55),off=(v=>{const m=Math.hypot(...v),k=m>1.25?1.25/m:1;return v.map(x=>x*k)})([g3()*1.15,g3()*1.15,g3()*.9+.1]),c=[t[0]+off[0],t[1]+off[1],t[2]+off[2]];const o=[c[0]-cx,c[1]-cy,(c[2]-cz)*1.1],ol=Math.hypot(...o)||1,fl=Math.hypot(...off)||1;
    // the clump's own roundness first, the crown's second
    const n0=[0,1,2].map(j=>o[j]/ol*.75+off[j]/fl*.55);
    // sprigs hang outwards and a little down
    let u=[o[0]/ol+(r()-.5)*1.3,o[1]/ol+(r()-.5)*1.3,(r()-.62)*1.1],w=[r()-.5,r()-.5,(r()-.5)*.6];const un=Math.hypot(...u);u=u.map(v=>v/un);const dt=u[0]*w[0]+u[1]*w[1]+u[2]*w[2];w=w.map((v,j)=>v-u[j]*dt);const wn=Math.hypot(...w);w=w.map(v=>v/wn);
    L.m=K.LEAF;const g=.82+r()*.32,y=r(),dep=Math.min(1,ol/4.4),inn=Math.min(1,fl/1.1),hi=Math.max(0,Math.min(1,.5+off[2]*.45));L.c=[(LOW?112:106)*g*(1+y*.16),(LOW?152:146)*g,70*g*(1-y*.15)];const A=.3+.7*dep*(.5+.28*inn+.22*hi),q4=Math.floor(r()*4),U0=(q4&1)*.5,V0=(q4>>1)*.5,fx=r()<.5;
    const id=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const P=[0,1,2].map(j=>c[j]+(w[j]*a+u[j]*b)*s-(j===2&&b>0?s*.18:0));const n=[0,1,2].map(j=>n0[j]+(P[j]-c[j])*.45+(j===2?.22:0)),nl=Math.hypot(...n);return L.v(...P,n[0]/nl,n[1]/nl,n[2]/nl,U0+.5*(.01+.98*((fx?-a:a)+1)/2),V0+.5*(.01+.98*(b+1)/2),0,0,A)});L.tri(id[0],id[1],id[2]);L.tri(id[0],id[2],id[3])}
  return[B.M,L.M]
}

// a trunk that runs up through the crown with branches off it all the way: lime, pear, birch, conifer, willow
const SP={4:{r:.2,n:20,lo:2.1,el:.95,len:t=>3.5*Math.pow(Math.sin(Math.PI*(.16+.8*t)),.7),lf:1100,s:.47,c:[98,140,62],b:[112,104,90],dr:.02},
  5:{r:.17,n:18,lo:2,el:1.25,len:t=>3.0*Math.pow(Math.sin(Math.PI*(.2+.76*t)),.75),lf:720,s:.42,c:[104,146,64],b:[104,96,84],dr:0},
  7:{r:.13,n:20,lo:2.2,el:.8,len:t=>3.0*Math.pow(Math.sin(Math.PI*(.24+.72*t)),.8),lf:620,s:.34,c:[122,158,80],b:[222,218,206],dr:-.34,thin:1},
  8:{r:.34,n:13,lo:2.4,el:1.0,len:t=>4.6*Math.pow(Math.sin(Math.PI*(.3+.62*t)),.6),lf:950,s:.46,c:[128,156,82],b:[104,96,80],dr:-.2,weep:1},
  9:{r:.2,n:30,lo:.9,el:.08,len:t=>3.1*(1-t)*.96+.18,lf:950,s:.42,c:[64,98,60],b:[80,56,42],dr:-.06}};
// short trunk and a wide head of limbs: oak, chestnut, maple; and the small cherries and thorns at half the size
const DO={3:{h:2.5,r:.3,n:6,sp:1.0,l:3.1,lf:1450,s:.5,c:[90,128,56],b:[104,94,80],k:1},6:{h:1.55,r:.11,n:5,sp:1.05,l:1.6,lf:560,s:.3,c:[110,146,70],b:[110,86,74],k:.52},10:{h:1.5,r:.1,n:5,sp:.9,l:1.55,lf:520,s:.29,c:[112,58,66],b:[88,70,66],k:.5}};
function grown(v,LOW){
  const r=rng(v*37+11),B=new Builder(),L=new Builder();B.sel(0,0,'p');L.sel(0,0,'p');B.m=K.BARK;const P=SP[v]||DO[v],tips=[];B.c=P.b;
  const nrm=a=>{const m=Math.hypot(...a)||1;return a.map(x=>x/m)},tube=(Q,sg,ao,flare)=>{const rows=Q.map(([x,y,z,rr],i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],D=nrm([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),N=Math.abs(D[2])>.9?[1,0,0]:[0,0,1],u=nrm([D[1]*N[2]-D[2]*N[1],D[2]*N[0]-D[0]*N[2],D[0]*N[1]-D[1]*N[0]]),w=[D[1]*u[2]-D[2]*u[1],D[2]*u[0]-D[0]*u[2],D[0]*u[1]-D[1]*u[0]],row=[];for(let k=0;k<=sg;k++){const t=k*2*Math.PI/sg,c=Math.cos(t),s=Math.sin(t),n=[0,1,2].map(j=>u[j]*c+w[j]*s),f=flare?rr*(1+(.16*Math.exp(-Math.max(0,z)/.35)+.04)*Math.sin(t*3+1)):rr;row.push(B.v(x+n[0]*f,y+n[1]*f,z+n[2]*f,...n,k/sg,z,0,0,ao))}return row});for(let j=0;j<rows.length-1;j++)for(let k=0;k<sg;k++){B.tri(rows[j][k],rows[j][k+1],rows[j+1][k+1]);B.tri(rows[j][k],rows[j+1][k+1],rows[j+1][k])}};
  const branch=(p,d,l,ra,el,dr,kids)=>{let q=[...p],D=[...d];const n=LOW?3:5,Q=[[...q,ra]];for(let i=1;i<=n;i++){q=q.map((x,j)=>x+D[j]*l/n);Q.push([...q,ra*(1-.8*i/n)]);D=nrm(D.map((x,j)=>x+(r()-.5)*.22+(j===2?dr/n*4:0)));if(i>1||l<1.2)tips.push([...q,i/n]);if(kids&&i>1&&i<n+1){const a=Math.atan2(D[1],D[0])+(i%2?1:-1)*(.55+r()*.5),e=D[2]*.7;branch(q,nrm([Math.cos(a),Math.sin(a),e]),l*(.5-.06*i)*(.8+r()*.4),ra*(1-.75*i/n)*.6,el,dr,0)}}if(ra>(LOW?.035:.022))tube(Q,LOW||ra<.04?3:4,.6)};
  let H=12;const Kk=P.k||1;
  if(SP[v]){const T=[],lean=[(r()-.5)*.3,(r()-.5)*.3],top=v===9?11.9:v===8?8.6:10.6;for(const t of LOW?[-.02,.03,.12,.35,.65,1]:[-.02,.01,.03,.07,.14,.26,.42,.6,.8,1]){const z=t*top,s=Math.sin(z*.5)*.09;T.push([lean[0]*t+s,lean[1]*t-s*.7,z,Math.max(.012,P.r*Math.pow(1-t*.96,.8)*(1+.7*Math.exp(-Math.max(0,z)/.3)))])}tube(T,LOW?7:10,.85,1);
    const N=LOW?Math.round(P.n*.65):P.n;for(let i=0;i<N;i++){const t=(i+.4)/N,z=P.lo+(top-P.lo)*t,a=i*2.4+r()*.6,l=P.len(t)*(.85+r()*.3),e=P.el*(v===9?1:.55+.75*t)+(r()-.5)*.25,c=Math.cos(e),f=z/top;branch([lean[0]*f,lean[1]*f,z],[Math.cos(a)*c,Math.sin(a)*c,Math.sin(e)],l,P.r*(.34-.2*t),P.el,P.dr,l>1)}
    tips.push([lean[0],lean[1],top,1]);if(v!==9)tips.push([lean[0],lean[1],top-.5,1],[lean[0]*.9,lean[1]*.9,top-1.1,1])}
  else{const q0=[0,0,P.h],S=[[0,0,-.12,P.r*1.7],[0,0,.05,P.r*1.45],[.01,0,.3,P.r*1.12],[.03,.02,P.h*.55,P.r],[0,0,P.h,P.r*.94]];tube(S,LOW?7:11,.85,1);
    const fork=(p,d,l,ra,dep)=>{let q=[...p],D=[...d];const n=LOW?3:4,Q=[[...q,ra]];for(let i=1;i<=n;i++){q=q.map((x,j)=>x+D[j]*l/n);Q.push([...q,ra*(1-.4*i/n)]);D=nrm(D.map((x,j)=>x+(r()-.5)*.26+(j===2?.03:0)));if(dep>0)tips.push([...q,1])}tube(Q,dep?LOW?3:4:LOW?5:7,.7-dep*.06);if(dep<(LOW?1:2)){const c=3;for(let i=0;i<c;i++){const a=i*2.09+r()*1.4;fork(q,nrm([D[0]*.9+Math.cos(a)*.75,D[1]*.9+Math.sin(a)*.75,D[2]*.8+.1]),l*(.7+r()*.2),ra*.52,dep+1)}}else tips.push([...q,1])};
    for(let i=0;i<P.n;i++){const a=i*2*Math.PI/P.n+r()*.5,sp=P.sp*(i%2?1:.62);fork(q0,nrm([Math.cos(a)*sp,Math.sin(a)*sp,.62+.35*(i%2?0:1)]),P.l*(.85+r()*.3),P.r*.5,0)}fork(q0,nrm([.1,-.08,1]),P.l*1.05,P.r*.55,0)}
  let z0=1e9,z1=-1e9;for(const t of tips){z0=Math.min(z0,t[2]);z1=Math.max(z1,t[2])}const cz=(z0+z1)/2,hz=(z1-z0)/2+.6,want=Math.round(P.lf*(LOW?.34:1)),g3=()=>(r()+r()+r()-1.5)*.9;let rm=0;for(const t of tips)rm=Math.max(rm,Math.hypot(t[0],t[1]));rm+=.5*Kk;
  for(let i=0;i<want;i++){const t=tips[Math.floor(r()*tips.length)],s=P.s*(LOW?1.5:1)*(.75+r()*.55),R=(P.thin?.6:P.weep?.55:v===9?.42:1.05)*Kk,off=[g3()*R,g3()*R,g3()*R*(v===9?.5:.8)];let c=[t[0]+off[0],t[1]+off[1],t[2]+off[2]];
    if(P.weep){const rr=Math.hypot(c[0],c[1]);c[2]-=Math.pow(r(),.8)*Math.max(0,c[2]-.7)*Math.min(1,rr/2.6)}
    const e=Math.min(1.15,Math.hypot(c[0]/rm,c[1]/rm,(c[2]-cz)/hz)),o=nrm([c[0]/rm,c[1]/rm,(c[2]-cz)/hz*.9+.05]),fo=nrm(off),n0=[0,1,2].map(j=>o[j]*.8+fo[j]*.45);
    let u=P.weep||P.thin?[o[0]*.25+(r()-.5)*.4,o[1]*.25+(r()-.5)*.4,-1]:v===9?[o[0]+(r()-.5)*.7,o[1]+(r()-.5)*.7,-.18]:[o[0]+(r()-.5)*1.3,o[1]+(r()-.5)*1.3,(r()-.6)*1.1];u=nrm(u);let w=[r()-.5,r()-.5,(r()-.5)*(v===9?.15:.6)];const d=u[0]*w[0]+u[1]*w[1]+u[2]*w[2];w=nrm(w.map((x,j)=>x-u[j]*d));
    L.m=K.LEAF;const g=.82+r()*.32,y=r(),hi=Math.max(0,Math.min(1,.5+off[2]/R*.4)),A=.3+.7*Math.min(1,e)*(.62+.38*hi),su=P.weep?s*1.7:P.thin?s*1.35:s,sw=P.weep?s*.6:s;L.c=[P.c[0]*g*(1+y*.14),P.c[1]*g,P.c[2]*g*(1-y*.15)];
    const q4=Math.floor(r()*4),U0=(q4&1)*.5,V0=(q4>>1)*.5,fx=r()<.5,id=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const Q=[0,1,2].map(j=>c[j]+w[j]*a*sw+u[j]*b*su),n=nrm([0,1,2].map(j=>n0[j]+(Q[j]-c[j])*.45+(j===2?.22:0)));return L.v(...Q,...n,U0+.5*(.01+.98*((fx?-a:a)+1)/2),V0+.5*(.01+.98*(b+1)/2),0,0,A)});L.tri(id[0],id[1],id[2]);L.tri(id[0],id[2],id[3])}
  return[B.M,L.M]}
// both levels of detail are brought to the same height and spread, so a tree keeps its size as you come near
export function tree(v,LOW){const M=v<3?plane(v+1,LOW):grown(v,LOW),[H,R,lo]=DIM[v],p=M[1].pos.a.subarray(0,M[1].pos.n),q=M[0].pos.a.subarray(0,M[0].pos.n),A=[],Z=[];for(let i=0;i<p.length;i+=3){A.push(Math.hypot(p[i],p[i+2]));Z.push(p[i+1])}A.sort((a,b)=>a-b);Z.sort((a,b)=>a-b);const f=(a,t)=>a[Math.floor(a.length*t)],kx=R/f(A,.97),z0=f(Z,.03),z1=f(Z,.995),kz=(H-lo)/(z1-z0);
  for(const a of[p,q])for(let i=0;i<a.length;i+=3){a[i]*=kx;a[i+2]*=kx;const z=a[i+1];a[i+1]=z>z0?lo+(z-z0)*kz:z>0?z*lo/z0:z}
  // a street tree is pruned to walk under, however young: the mark LIFT reads to raise the foot of a small tree's crown
  if(v!==8&&v!==9)for(const{mat}of M)for(let i=0;i<mat.n;i+=4){mat.a[i+2]=Math.round(lo*10);mat.a[i+3]=H>6?77:78}return M}
export const LIFT=`vec3 lift(vec3 p,mat4 m,vec4 a){float f=a.w*255.;if(abs(f-77.5)>.75)return p;float H=f<77.5?12.:6.,lo=a.z*25.5,s=length(m[1].xyz),q=max(lo,min(2.5,H*s*.4)/s);return vec3(p.x,p.y<lo?p.y*q/lo:q+(p.y-lo)*(H-q)/(H-lo),p.z);}\n`;

// what a tree shades when the light is worked out: a cloud of leaf cards filling its crown, and its trunk
export function shade(T,GH,qd,bx){const q=rng(5);for(const t of T){const g=GH(t[0],t[1]),c=crown(t),s=t[3],w=t[6]||s,R=c.r,n=Math.round(Math.max(10,Math.min(64,R*R*1.9))),e=Math.max(.3,Math.sqrt(R*(R+c.hv)/n)*.95),k=t[4]===10?[84,44,46]:[70,96,40];
  for(let i=0;i<n;i++){const a=q()*6.283,z=q()*2-1,r=Math.cbrt(q()),m=Math.sqrt(1-z*z),x=t[0]+Math.cos(a)*m*r*R,y=t[1]+Math.sin(a)*m*r*R,h=g+c.c+z*r*c.hv,u=[q()-.5,q()-.5,q()-.5],v=[q()-.5,q()-.5,q()-.5],nu=Math.hypot(...u),nv=Math.hypot(...v),p=(i,j)=>[0,1,2].map(k=>[x,y,h][k]+u[k]/nu*e*i+v[k]/nv*e*j);qd(p(-1,-1),p(1,-1),p(1,1),p(-1,1),k)}
  bx(t[0],t[1],g,.45*w,.45*w,c.c-c.hv*.6,0,[90,84,70])}}
