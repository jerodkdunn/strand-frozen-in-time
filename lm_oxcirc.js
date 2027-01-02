// Oxford Circus station at street level, the circus itself: four flights of steps down from the corners, each between stone pedestals with iron lamps, a railed
// well lined in white tile, the lit name over the top step; the blue posts with their roundels; and the pavements as they were widened about them.
// The ox-blood building at the Argyll Street corner stands in lm_oxcirc_green.js, the terracotta one across the way in lm_argyll.js.
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{ug}from'./lm_ug_kit.js?v=2b0547ed';
import*as green from'./lm_oxcirc_green.js?v=2b0547ed';
const R=Math.PI/180,hyp=Math.hypot,NAME=/^Oxford Circus/;
// middle of the top step, the way one walks down, width between the lamps, length from lamps to end posts
export const WELLS=[['SE',-1327.9,599.66,218.9,2.8,5.55],['NE',-1336.64,628.17,120.3,2.8,5.5],['SW',-1357.48,593.92,117.8,2.86,5.7],['NW',-1359.74,624.33,211.4,2.8,5.58]].map(([k,x,y,hd,w,l])=>{const ux=Math.sin(hd*R),uy=Math.cos(hd*R),P=(u,v)=>[x+uy*u+ux*v,y-ux*u+uy*v];return{k,x,y,hd,w,l,ux,uy,P,uv:(X,Y)=>[(X-x)*uy-(Y-y)*ux,(X-x)*ux+(Y-y)*uy],i:w/2-.2}});
const SIGNS=[[-1330.85,593.57,4.25,270],[-1359.0,616.2,3.6,98],[-1351.84,590.65,3.95,24]];// x, y, middle above the ground, the way it looks
const ISLES=[[-1356.9,607.8,281],[-1346.3,619.6,347],[-1334.9,612.3,82],[-1342.4,598.6,167]];// noses of the traffic islands: middle of the rounded end, the way the island runs from there
// the kerbs where they stand now: each run starts and ends on a corner of the surveyed kerb
const KERBS=[
  [[-1377.23,595.69],[-1372.6,599.0],[-1366,600.3],[-1360,601.2],[-1356,601.2],[-1354.2,600.7],[-1350.7,598.5],[-1348.6,596.2],[-1347.1,593.2],[-1346.9,589],[-1346.16,573.75]],
  [[-1333.35,582.33],[-1335.7,590.5],[-1336.15,594],[-1336.1,597.2],[-1335.4,600.4],[-1334.4,603],[-1332.9,605.4],[-1331.2,607.1],[-1328.6,608],[-1324,607.5],[-1317.72,608.13]],
  [[-1371.35,609.82],[-1366,610.3],[-1361,611.2],[-1358,612.2],[-1356,613.3],[-1353.1,616],[-1352,617.9],[-1351.5,620.7],[-1352,623.6],[-1354,628.6],[-1358.77,636.16]]];
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const ccw=p=>{let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]});return s>0?p:[...p].reverse()};
// a triangle cut by a convex outline: [the part inside, the parts outside]
const halves=(q,a,b)=>{const f=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),I=[],O=[];for(let i=0;i<q.length;i++){const p=q[i],r=q[(i+1)%q.length],u=f(p),v=f(r);if(u>=-1e-7)I.push(p);if(u<=1e-7)O.push(p);if(u>1e-7&&v<-1e-7||u<-1e-7&&v>1e-7){const t=u/(u-v),m=p.map((c,k)=>c+(r[k]-c)*t);I.push(m);O.push(m)}}return[I,O]};
const size=q=>{let s=0;for(let i=1;i<q.length-1;i++)s+=(q[i][0]-q[0][0])*(q[i+1][1]-q[0][1])-(q[i+1][0]-q[0][0])*(q[i][1]-q[0][1]);return Math.abs(s)/2};
const clip=(q,C)=>{const out=[];let I=q;for(let i=0;i<C.length&&I.length>2;i++){const[a,b]=halves(I,C[i],C[(i+1)%C.length]);if(b.length>2&&size(b)>1e-5)out.push(b);I=a}return[I.length>2&&size(I)>1e-5?I:null,out]};
const box2=p=>[Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))],hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
// the ground cut anew: fn(type) says what becomes of it inside the convex outline C (null: taken away, a number: laid as that type, undefined: left)
export function recut(D,C,fn){const g=D.g;if(!g?.i)return;C=ccw(C);const V=[...g.v],I=[],bb=box2(C),add=(q,m)=>{const k=V.length/3;for(const p of q)V.push(Math.round(p[0]*1000)/10,Math.round(p[1]*1000)/10,m);for(let j=2;j<q.length;j++)I.push(k,k+j-1,k+j)};
  for(let i=0;i<g.i.length;i+=3){const id=[g.i[i],g.i[i+1],g.i[i+2]],t=id.map(a=>[V[a*3]/100,V[a*3+1]/100]),m=V[id[0]*3+2],to=fn(m);if(to===undefined||to===m||!hit(box2(t),bb)){I.push(...id);continue}const[a,b]=clip(t,C);if(!a){I.push(...id);continue}for(const q of b)add(q,m);if(to!==null)add(a,to)}
  D.g={...g,v:V,i:I}}
// ground laid where there was none
export const lay=(D,p,m=0)=>{const g=D.g;if(!g?.i)return;const V=[...g.v],I=[...g.i],k=V.length/3;for(const q of ccw(p))V.push(Math.round(q[0]*100),Math.round(q[1]*100),m);for(let j=2;j<p.length;j++)I.push(k,k+j-1,k+j);D.g={...g,v:V,i:I}};
const shut=(D,re)=>{D.holes=(D.holes||[]).filter(([x,y,hd,w,l,n])=>{if(!re.test(n||''))return true;const ux=Math.sin(hd*R),uy=Math.cos(hd*R),P=(u,v)=>[x+uy*u+ux*v,y-ux*u+uy*v],e=.012;lay(D,[P(-w/2-e,-e),P(w/2+e,-e),P(w/2+e,l+e),P(-w/2-e,l+e)]);return false});if(D.tube)D.tube=D.tube.filter(q=>!re.test(q[3]||''))};
export const shutOld=shut,NAMES=NAME;
function newKerb(D,K,triF){const S=p=>p.map(v=>Math.round(v*100)),near=(l,p)=>{let m=1.6,k=-1;for(let i=0;i<l.length-2;i+=2){const d=hyp(l[i]/100-p[0],l[i+1]/100-p[1]);if(d<m){m=d;k=i/2}}return k};
  for(const poly of D.road)for(let r=0;r<poly.length;r++){const l=poly[r],n=l.length/2-1,a=near(l,K[0]),b=near(l,K[K.length-1]);if(a<0||b<0||a===b)continue;const P=Array.from({length:n},(_,i)=>[l[i*2]/100,l[i*2+1]/100]),walk=(i,j)=>{const o=[P[i]];while(i!==j){i=(i+1)%n;o.push(P[i])}return o},len=q=>q.slice(1).reduce((s,p,i)=>s+hyp(p[0]-q[i][0],p[1]-q[i][1]),0);
      const f=walk(a,b),g=walk(b,a),fw=len(f)<len(g),old=fw?f:[...g].reverse(),rest=fw?g:f,mid=K.slice(1,-1),line=fw?mid:[...mid].reverse();const ring=[...rest,...line];ring.push(ring[0]);poly[r]=ring.flatMap(S);
      const area=[...old,...[...mid].reverse()];return{area,tri:triF(ccw(area),[]).map(t=>t.map(i=>ccw(area)[i]))}}
  return null}
// long marks are left out where the new pavement lies over them
function unmark(D,A){D.mk=(D.mk||[]).flatMap(([t,c,...z])=>{if(t>25)return[[t,c]];const bb=[1e9,1e9,-1e9,-1e9];for(let i=0;i<c.length;i+=2){bb[0]=Math.min(bb[0],c[i]/100);bb[2]=Math.max(bb[2],c[i]/100);bb[1]=Math.min(bb[1],c[i+1]/100);bb[3]=Math.max(bb[3],c[i+1]/100)}if(!hit(bb,[A[0][0],A[0][1],A[1][0],A[1][1]]))return[[t,c,...z]];
    const out=[];let run=[],any=false;const put=p=>run.push(Math.round(p[0]*100),Math.round(p[1]*100));for(let i=0;i<c.length-2;i+=2){const a=[c[i]/100,c[i+1]/100],b=[c[i+2]/100,c[i+3]/100],n=Math.max(1,Math.ceil(hyp(b[0]-a[0],b[1]-a[1])/.25));let was=run.length>0;for(let k=0;k<=n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],o=A[2](...p);if(o){any=true;if(run.length>=4)out.push([t,run,...z]);run=[]}else if(!run.length||k===n)put(p);else if(A[2](a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n))put(p)}}
    if(run.length>=4)out.push([t,run,...z]);return any?out:[[t,c,...z]]})}
export function plan(ctx){const{D}=ctx;shut(D,NAME);
  const N=[];for(const K of KERBS){const q=newKerb(D,K,ctx.triF);if(q){N.push(q.area);for(const t of q.tri)recut(D,t,m=>m?0:undefined)}}
  const over=(x,y)=>N.some(a=>inP(a,x,y)),well=(x,y,e=0)=>WELLS.some(w=>{const[u,v]=w.uv(x,y);return Math.abs(u)<w.w/2+.45+e&&v>-.6-e&&v<w.l+.5+e});
  for(const w of WELLS){const i=w.i;recut(D,[w.P(-i,.02),w.P(i,.02),w.P(i,w.l-.12),w.P(-i,w.l-.12)],()=>null)}
  if(N.length){const b=box2(N.flat());unmark(D,[[b[0],b[1]],[b[2],b[3]],over])}
  // lane dashes never ran on through the crossing; rows of studs mark its edges
  D.mk=(D.mk||[]).filter(([t,c])=>!((t===1||t===8||t===9)&&(()=>{let n=0;for(let i=0;i<c.length;i+=2)if(hyp(c[i]/100+1345.5,c[i+1]/100-608.3)<12.5)n++;return n>c.length/8})())&&!(t===3&&hyp((c[0]+c[c.length-2])/200+1345.5,(c[1]+c[c.length-1])/200-608.3)<12.5));
  if(N.length)for(const l of[[[-1355.6,613.3],[-1349.1,609],[-1354,601]],[[-1352.9,615.9],[-1346.3,612.2],[-1339.9,619.5]],[[-1336.9,618.1],[-1341.2,612.8],[-1332.8,606]],[[-1350.5,598.6],[-1345.5,606.3],[-1335.8,600.7]]])D.mk.push([2,l.flatMap(p=>p.map(v=>Math.round(v*100)))]);
  const O=ctx.inst;for(const k in O)if(Array.isArray(O[k])){const car=k==='bus'||k==='cab'||k==='car';O[k]=O[k].filter(q=>{if(car){const a=q[2]*R,l=k==='bus'?5:2.1;return![-1,0,1].some(e=>over(q[0]+Math.sin(a)*l*e,q[1]+Math.cos(a)*l*e)||well(q[0]+Math.sin(a)*l*e,q[1]+Math.cos(a)*l*e,.5))}return!well(q[0],q[1],k==='person'?.15:.35)&&!SIGNS.some(s=>hyp(s[0]-q[0],s[1]-q[1])<.6)})}
  for(const k in D.pt||{})if(Array.isArray(D.pt[k])&&k!=='tree')D.pt[k]=D.pt[k].filter(q=>!Array.isArray(q)||!well(q[0],q[1],.3));
  for(const k of['bollard'])if(O[k])O[k]=O[k].filter(q=>!(q[0]<-1338&&q[0]>-1354&&q[1]>604&&q[1]<616));if(D.pt?.bollard)D.pt.bollard=D.pt.bollard.filter(q=>!(q[0]<-1338&&q[0]>-1354&&q[1]>604&&q[1]<616));for(const[x,y]of ISLES)for(const k in O)if(Array.isArray(O[k]))O[k]=O[k].filter(q=>hyp(q[0]-x,q[1]-y)>(/bus|cab|car/.test(k)?2.6:1));
  // covers and painted arrows do not ride up on the new pavement
  if(D.pp)D.pp=D.pp.filter(([,z,c])=>{const x=c[0]/100,y=c[1]/100;return!well(x,y,.2)&&(z||!over(x,y))});
  green.plan?.(ctx)}
export function build(ctx){const K=ug(ctx),o=ctx.D.road?.length;
  if(o)paving(ctx,K);for(const w of WELLS)well(ctx,K,w);
  for(const[x,y,h,hd]of SIGNS)signpost(ctx,K,x,y,h,hd);furniture(ctx,K);green.build?.(ctx)}
// ---- shared shapes ----------------------------------------------------------------------------------------------------------------
// a square pier: rings [half width, height] from the foot up, turned to look along hd
export function pier(B,x,y,hd,pr){const a=hd*R,t=[Math.cos(a),-Math.sin(a)],n=[Math.sin(a),Math.cos(a)];for(let k=0;k<4;k++){const c=[1,0,-1,0][k],s=[0,1,0,-1][k],T=[t[0]*c+n[0]*s,t[1]*c+n[1]*s],M=[-T[1],T[0]];// T along the face, M out of it
    for(let i=0;i<pr.length-1;i++){const[r0,h0]=pr[i],[r1,h1]=pr[i+1],l=hyp(h1-h0,r0-r1);if(l<1e-4)continue;const nz=(r0-r1)/l,nn=(h1-h0)/l,q=[[-r0,h0,r0],[r0,h0,r0],[r1,h1,r1],[-r1,h1,r1]].map(([s,h,d])=>B.v(x+T[0]*s+M[0]*d,y+T[1]*s+M[1]*d,h,M[0]*nn,M[1]*nn,nz,s,h+d*.3,0,0,nz<-.5?.55:.95));
      // kept facing outwards whichever way round the four corners fall
      B.tri(q[1],q[0],q[3]);B.tri(q[1],q[3],q[2])}}}
// a round bar from a to b
export function rod(B,a,b,r,n=5){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...d)||1,w=d.map(v=>v/l),p=Math.abs(w[2])>.9?[1,0,0]:[0,0,1],u=[w[1]*p[2]-w[2]*p[1],w[2]*p[0]-w[0]*p[2],w[0]*p[1]-w[1]*p[0]],m=hyp(...u),U=u.map(v=>v/m),Q=[w[1]*U[2]-w[2]*U[1],w[2]*U[0]-w[0]*U[2],w[0]*U[1]-w[1]*U[0]],I=[];
  for(let i=0;i<=n;i++){const t=i*2*Math.PI/n,c=Math.cos(t),s=Math.sin(t),N=[0,1,2].map(k=>U[k]*c+Q[k]*s);I.push([a,b].map((e,j)=>B.v(e[0]+N[0]*r,e[1]+N[1]*r,e[2]+N[2]*r,N[0],N[1],N[2],i*.1,j*l,0,0,.95)))}
  for(let i=0;i<n;i++){B.tri(I[i][0],I[i+1][0],I[i+1][1]);B.tri(I[i][0],I[i+1][1],I[i][1])}}
// ---- paving -----------------------------------------------------------------------------------------------------------------------
function paving(ctx,K){const{B,D}=ctx,g=D.g,V=g.v;
  const sheet=(C,types,up,m,c)=>{C=ccw(C);const bb=box2(C);B.m=m;B.c=c;B.flag=1;B.emis=0;B.ao=1;for(let i=0;i<g.i.length;i+=3){const id=[g.i[i],g.i[i+1],g.i[i+2]];if(!types.includes(V[id[0]*3+2]))continue;const t=id.map(a=>{const x=V[a*3]/100,y=V[a*3+1]/100;return[x,y,ctx.raw(x,y)+up]});if(!hit(box2(t),bb))continue;const[a]=clip(t,C);if(!a)continue;B.sel(Math.floor(a[0][0]/160)*160+80,Math.floor(a[0][1]/160)*160+80,'marks');const q=a.map(p=>B.v(p[0],p[1],p[2],0,0,1,p[0],p[1],0,0,1));for(let j=2;j<q.length;j++)B.tri(q[0],q[j-1],q[j])}B.flag=0};
  B.bake=false;
  // a bed under the cut edges, so that no light comes up through a joint
  {B.m=MAT.PLAIN;B.c=[96,90,84];B.flag=1;B.ao=1;const S=4;for(let x=-1381;x<-1315;x+=S)for(let y=582;y<638;y+=S){let q=[[[x,y],[x+S,y],[x+S,y+S],[x,y+S]]];for(const w of WELLS){const i=w.i,W=ccw([w.P(-i,0),w.P(i,0),w.P(i,w.l-.1),w.P(-i,w.l-.1)]);if(hit(box2(W),[x,y,x+S,y+S]))q=q.flatMap(p=>clip(p,W)[1])}
    B.sel(Math.floor(x/160)*160+80,Math.floor(y/160)*160+80,'ground');for(const p of q){const v=p.map(a=>B.v(a[0],a[1],ctx.raw(a[0],a[1])-.17,0,0,1,a[0],a[1],0,0,1));for(let j=2;j<v.length;j++)B.tri(v[0],v[j-1],v[j])}}B.flag=0}
  // the crossing of 2009: buff for those on foot, corner to corner as well as straight over
  const BUFF=[120,104,90],X=[[[-1355.7,613.3],[-1353,615.9],[-1346.3,612.2],[-1349,609]],[[-1346.3,612.2],[-1339.8,619.7],[-1336.9,618.2],[-1341.2,612.8]],[[-1349,609],[-1354.1,600.9],[-1350.6,598.5],[-1345.5,606.3]],[[-1345.5,606.3],[-1341.2,612.8],[-1332.6,605.9],[-1335.6,600.6]],
    [[-1361.1,611.2],[-1357.6,612.5],[-1356.5,601.2],[-1361,601]],[[-1334.7,617.4],[-1333,605.4],[-1329.5,607.9],[-1330.5,617.2]],[[-1352,618.0],[-1340.3,620.7],[-1341.6,624.3],[-1351.7,622.3]],[[-1348.7,596.3],[-1336,598.7],[-1336.2,594.2],[-1347,592.4]]];
  for(const q of X)sheet(q,[1],-.1045,MAT.ASPHALT,BUFF);sheet(Array.from({length:20},(_,i)=>[-1345.8+7.6*Math.cos(i*Math.PI/10),608.7+7.5*Math.sin(i*Math.PI/10)]),[1],-.1045,MAT.ASPHALT,BUFF);
  // small warm pavers over the corners
  const PV=[[[-1379,589],[-1362,583],[-1346,583],[-1346,596],[-1352,602],[-1379,602]],[[-1338,583],[-1324,583],[-1316,594],[-1316,609],[-1332,609],[-1338,600]],[[-1343,637],[-1343,622],[-1336,616.5],[-1318,616.5],[-1318,637]],[[-1374,609],[-1357,611],[-1351,616],[-1351,637],[-1374,637]]];
  PV.forEach(q=>sheet(q,[0],.004,MAT.BLOCK,[138,124,112]));
}
// ---- a flight of steps down ----------------------------------------------------------------------------------------------------------
const STONE=[186,178,164],GRAN=[168,162,152],IRN=[22,23,26],TILE=[226,228,222],NVY=[18,24,58];
function well(ctx,K,w){const{B,GH,colliders}=ctx,{low,pl,set,box,say,fine}=K,{P,l,i,hd}=w,H=w.w/2,g=Math.min(GH(...P(-H,0)),GH(...P(H,0)),GH(...P(-H,l)),GH(...P(H,l))),z=Math.max(GH(...P(-H,0)),GH(...P(H,0)),GH(...P(-H,l)),GH(...P(H,l))),[mx,my]=P(0,l/2);
  B.bake=false;B.ao=1;B.emis=0;B.p2=0;B.flag=0;B.R=null;B.sel(mx,my,'hero');
  const S=new Frame([P(-i,0),P(i,0)]),rise=.166,tr=.292,n=18,top=g+.0,dep=n*rise;S.R=null;
  // the landing edge that closes the ground to the first step, then the steps, each with its bright nosing
  set(MAT.GRANITE,GRAN);B.box(S,0,2*i,top-.2,z+.004,-.03,.16,'ft');
  set(MAT.PLAIN,[120,116,108],0);B.q(S,[2*i,top-rise,-.031],[0,top-rise,-.031],[0,z+.004,-.031],[2*i,z+.004,-.031],[0,0,-1],'f');
  for(let k=0;k<n;k++){B.ao=Math.max(.3,1-k*.042);const y=top-(k+1)*rise;set(MAT.YORK,[146,141,133],0);const e=-(k+1)*tr-.02;B.box(S,0,2*i,y-rise,y,e,-k*tr-.02,'t');set(MAT.PLAIN,[120,116,108],0);B.q(S,[2*i,y-rise,e],[0,y-rise,e],[0,y,e],[2*i,y,e],[0,0,-1],'f');if(!low){pl([188,160,72]);B.q(S,[.03,y+.006,e+.055],[2*i-.03,y+.006,e+.055],[2*i-.03,y+.006,e-.004],[.03,y+.006,e-.004],[0,1,0],'t');B.q(S,[2*i-.03,y-.035,e-.005],[.03,y-.035,e-.005],[.03,y+.006,e-.005],[2*i-.03,y+.006,e-.005],[0,0,-1],'f')}}
  const end=n*tr+.02,bot=top-dep;
  // below: the floor goes on under the pavement, lit
  B.ao=.5;pl([120,118,112],0);B.q(S,[0,bot,-end],[2*i,bot,-end],[2*i,bot,-end-3.2],[0,bot,-end-3.2],[0,1,0],'t',[.55,.55,.6,.6]);
  // white tiled sides; courses and joints, a dark band at the handrail
  const wall=(a,b,y1,o)=>{const F=new Frame([a,b]);F.R=null;const N=low?3:6;for(let k=0;k<N;k++){const h1=y1-(y1-bot)*k/N,h0=y1-(y1-bot)*(k+1)/N,A=Math.max(.42,.96-.62*k/N),Z=Math.max(.42,.96-.62*(k+1)/N);set(MAT.PLAIN,TILE,0);B.emis=k*(low?3:1.5);B.q(F,[0,h0,0],[F.L,h0,0],[F.L,h1,0],[0,h1,0],[0,0,1],'f',[Z,Z,A,A])}B.emis=0;
    if(!low){B.ao=.6;B.sel(mx,my,'hi');pl([168,172,168]);for(let h=y1-.2;h>bot;h-=.2)B.q(F,[0,h-.004,.003],[F.L,h-.004,.003],[F.L,h+.004,.003],[0,h+.004,.003],[0,0,1]);for(let s=.4;s<F.L;s+=.4)B.q(F,[s-.004,bot,.003],[s+.004,bot,.003],[s+.004,y1,.003],[s-.004,y1,.003],[0,0,1]);B.ao=1;B.sel(mx,my,'hero')}
    return F};
  const far=end+3.2,lip=.5;wall(P(-i,0),P(-i,l-.12),z+.02);wall(P(i,l-.12),P(i,0),z+.02);wall(P(-i,l-.12),P(-i,far),z-lip);wall(P(i,far),P(i,l-.12),z-lip);wall(P(-i,far),P(i,far),z-lip);
  // the edge of the pavement over the passage, and its ceiling with a strip of light
  {const F=new Frame([P(-i,l-.12),P(i,l-.12)]);F.R=null;set(MAT.PLAIN,[206,208,202]);B.q(F,[0,z-lip,0],[F.L,z-lip,0],[F.L,z+.3,0],[0,z+.3,0],[0,0,1],'f',[.6,.6,.95,.95]);B.q(F,[0,z-lip,0],[F.L,z-lip,0],[F.L,z-lip,-(far-l+.12)],[0,z-lip,-(far-l+.12)],[0,-1,0],'t',[.5,.5,.5,.5]);pl([255,250,236]);B.emis=150;B.box(F,i-.6,i+.6,z-lip-.06,z-lip-.001,-.9,-.75,'fb');B.q(F,[i-.6,z-lip-.06,-.75],[i+.6,z-lip-.06,-.75],[i+.6,z-lip-.06,-.9],[i-.6,z-lip-.06,-.9],[0,-1,0],'t');B.emis=0}
  // brass handrails down both sides and the dark one between
  if(!low){pl([178,150,84]);for(const u of[-i+.07,i-.07]){const A=[...P(u,.1),top+.95],Z=[...P(u,end),bot+.95];rod(B,A,Z,.024,6);rod(B,[...P(u,end),bot+.95],[...P(u,end+.8),bot+.95],.024,6);for(let k=0;k<4;k++){const v=.5+k*1.5,h=top+.95-(v-.1)*rise/tr;rod(B,[...P(u,v),h],[...P(u>0?i:-i,v),h-.05],.012,4)}}}
  // the granite kerb round three sides, its top weathered outwards and inwards
  const run=[[P(-H,.27),P(-H,l+.0)],[P(-H,l),P(H,l)],[P(H,l+.0),P(H,.27)]];B.sel(mx,my,'hero');
  run.forEach(([a,b],k)=>{const e=k===1?.2:0;for(const[p,q]of[[a,b],[b,a]]){const F=new Frame([p,q]);F.R=null;set(MAT.GRANITE,GRAN);const L=F.L,J=(s0,s1,h0,h1,d0,d1,N,ao)=>B.q(F,[s0,h0,d0],[s1,h0,d0],[s1,h1,d1],[s0,h1,d1],N,'f',ao);J(-e,L+e,g-.15,z+.26,.2,.2,[0,0,1],[.7,.7,1,1]);J(-e,L+e,z+.26,z+.38,.2,.1,[0,.64,.77]);J(-e,L+e,z+.38,z+.38,.1,0,[0,1,0]);if(k===1)for(const[s,c]of[[-e,-1],[L+e,1]])B.q(F,[s,g-.15,0],[s,g-.15,.2],[s,z+.26,.2],[s,z+.38,0],[c,0,0],'s')}});
  // railings: turned posts, two rails with rings between, plain bars, the lowest rail just clear of the kerb
  const rail=(a,b,bays)=>{const L=hyp(b[0]-a[0],b[1]-a[1]),at=(s,h)=>[a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L,h],b0=z+.46,t1=z+1.3,t0=z+1.16;
    if(low){const F=new Frame([a,b]);F.R=null;K.iron(F,0,L,z+.38,.95,0);for(let k=0;k<=bays;k++){const p=at(L*k/bays,0);pl(IRN);B.lathe(p[0],p[1],[[.045,z+.36],[.03,z+.5],[.03,z+1.3],[.05,z+1.42],[0,z+1.48]],5)}return}
    pl(IRN);for(const h of[b0,t0,t1])rod(B,at(0,h),at(L,h),h===t1?.022:.014,h===t1?6:4);
    for(let k=0;k<=bays;k++){const p=at(L*k/bays,0);B.lathe(p[0],p[1],[[.075,z+.36],[.075,z+.42],[.05,z+.46],[.034,z+.56],[.034,z+.74],[.052,z+.77],[.052,z+.8],[.034,z+.83],[.034,z+1.1],[.056,z+1.14],[.056,z+1.34],[.03,z+1.38],[.03,z+1.4],[.058,z+1.45],[.03,z+1.52],[0,z+1.53]],8)}
    for(let k=0;k<bays;k++){const s0=L*k/bays+.06,s1=L*(k+1)/bays-.06,m=Math.round((s1-s0)/.115);for(let j=0;j<=m;j++){const s=s0+(s1-s0)*j/m;rod(B,at(s,b0),at(s,t0),.0085,4)}B.sel(mx,my,'hi');for(let j=0;j<m;j+=2){const s=s0+(s1-s0)*(j+.5)/m,c=at(s,(t0+t1)/2),T=[(b[0]-a[0])/L,(b[1]-a[1])/L],Q=t=>[c[0]+T[0]*Math.cos(t)*.05,c[1]+T[1]*Math.cos(t)*.05,c[2]+Math.sin(t)*.05];for(let q=0;q<7;q++)rod(B,Q(q*Math.PI/3.5),Q((q+1)*Math.PI/3.5),.007,3)}B.sel(mx,my,'hero')}};
  rail(P(-H,.27),P(-H,l),3);rail(P(-H,l),P(H,l),2);rail(P(H,l),P(H,.27),3);
  // pedestals and lamps
  for(const s of[-1,1]){const[x,y]=P(s*H,0),b=GH(x,y);set(MAT.ASHLAR,STONE);pier(B,x,y,hd,low?[[.3,b-.1],[.3,b+.2],[.25,b+.25],[.25,b+.98],[.32,b+1.06],[.32,b+1.14],[0,b+1.2]]:[[.31,b-.1],[.31,b+.19],[.285,b+.215],[.25,b+.25],[.25,b+.92],[.27,b+.935],[.27,b+.965],[.3,b+1.01],[.325,b+1.03],[.325,b+1.1],[.3,b+1.13],[.12,b+1.18],[0,b+1.18]]);
    if(!low)for(let q=0;q<4;q++){const a=(hd+90*q)*R,N=[Math.sin(a),Math.cos(a)],T=[N[1],-N[0]],c=[x+N[0]*.25,y+N[1]*.25],F=new Frame([[c[0]-T[0]*.19,c[1]-T[1]*.19],[c[0]+T[0]*.19,c[1]+T[1]*.19]]);if(F.nx*N[0]+F.ny*N[1]<0)continue;F.R=null;for(const[p,r,h0,h1]of[[0,F.L,b+.3,b+.335],[0,F.L,b+.85,b+.885],[0,.035,b+.335,b+.85],[F.L-.035,F.L,b+.335,b+.85]])B.box(F,p,r,h0,h1,0,.014,'flrtb')}
    lamp(ctx,K,x,y,b+1.17,hd);colliders.push([x,y,.42])}
  // the name between the lamps: white letters on dark blue to the street, the state of the lines shown on the back
  {const a=P(-H,0),b=P(H,0),F=new Frame([a,b]),G=new Frame([b,a]),L=F.L,h0=z+2.62,h1=z+2.96;F.R=G.R=null;B.sel(mx,my,'hero');for(const f of[F,G]){pl(NVY);B.box(f,.06,L-.06,h0,h1,0,.075,'ftb');pl(IRN);B.box(f,.06,L-.06,h0-.02,h0+.012,0,.085,'ftb');B.box(f,.06,L-.06,h1-.012,h1+.02,0,.085,'ftb')}B.emis=70;say(F,'OXFORD CIRCUS STATION',L/2,(h0+h1)/2,.24,.082,[246,247,250],'hum',.98*Math.min(1,(L-.35)/(K.low?2.5:2.5)));B.emis=0;
    pl([14,40,120]);B.emis=90;B.box(G,L*.42,L-.2,h0+.045,h1-.045,.075,.083,'f');B.emis=60;if(!low)for(let r=0;r<3;r++)say(G,['Good service on all','other lines at this','time'][r],L*.68,h1-.085-r*.075,.075,.09,[170,210,255],'sans');B.emis=0;if(!low)say(G,'UNDERGROUND',L*.22,(h0+h1)/2,.13,.082,[236,238,246],'hum')}
  const wl=(p,q)=>colliders.push(['w',...p,...q]);wl(P(-H,0),P(-H,l));wl(P(-H,l),P(H,l));wl(P(H,l),P(H,0));wl(P(-H,.2),P(H,.2))
}
// an iron lamp: fluted foot, slim shaft with a collar, a square lantern widening upwards under a hipped cap
function lamp(ctx,K,x,y,h,hd){const{B}=ctx,{low,pl}=K;B.sel(x,y,'hero');pl(IRN);
  B.lathe(x,y,low?[[.11,h-.02],[.05,h+.2],[.045,h+1.55],[.07,h+1.9],[.03,h+1.95]]:[[.13,h-.03],[.13,h+.03],[.095,h+.05],[.11,h+.1],[.075,h+.18],[.055,h+.24],[.075,h+.27],[.075,h+.3],[.048,h+.33],[.042,h+1.4],[.065,h+1.42],[.065,h+1.47],[.045,h+1.5],[.045,h+1.74],[.08,h+1.79],[.045,h+1.85],[.035,h+1.97]],low?6:10);
  const g=h+2.0;pier(B,x,y,hd,[[.05,g-.06],[.105,g],[.105,g+.025]]);pl([246,242,226]);B.emis=46;pier(B,x,y,hd,[[.095,g+.02],[.15,g+.43]]);B.emis=0;pl(IRN);
  if(!low)for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const t=hd*R,Q=(r,z)=>[x+Math.cos(t)*a*r+Math.sin(t)*b*r,y-Math.sin(t)*a*r+Math.cos(t)*b*r,z];rod(B,Q(.1,g),Q(.155,g+.44),.011,4)}
  pier(B,x,y,hd,low?[[.18,g+.42],[.18,g+.46],[.05,g+.62],[0,g+.8]]:[[.15,g+.42],[.185,g+.43],[.185,g+.46],[.16,g+.475],[.075,g+.58],[.085,g+.6],[.06,g+.66],[.02,g+.69]]);if(!low)B.lathe(x,y,[[.02,g+.68],[.036,g+.72],[.012,g+.76],[.005,g+.84],[0,g+.85]],6);ctx.glow.push([x,y,g+.22,.5])}
// ---- the roundel on its blue post ------------------------------------------------------------------------------------------------------
function signpost(ctx,K,x,y,h,hd){const{B,GH}=ctx,{low,pl}=K,g=GH(x,y),c=g+h,BL=[20,32,92];B.bake=false;B.ao=1;B.emis=0;B.sel(x,y,'hero');pl(BL);B.lathe(x,y,[[.13,g-.05],[.13,g+.03],[.07,g+.06],[.07,g+.9],[.055,g+.94],[.055,c-.4]],low?6:12);
  const a=hd*R,T=[-Math.cos(a),Math.sin(a)];
  // the white case the ring stands on, a shallow drum
  for(const s of[0,180]){const e=(hd+s)*R,t=[-Math.cos(e),Math.sin(e)],F=new Frame([[x-t[0]*.6,y-t[1]*.6],[x+t[0]*.6,y+t[1]*.6]]);F.R=null;pl([236,236,232]);K.disc(F,.6,c,.46,.085,low?12:28);if(!s){const n=low?12:28;for(let i=0;i<n;i++){const A=i*2*Math.PI/n,Z=(i+1)*2*Math.PI/n,m=(A+Z)/2,q=(v,d)=>[.6+Math.cos(v)*.46,c+Math.sin(v)*.46,d];pl([44,48,70]);B.q(F,q(A,.085),q(Z,.085),q(Z,-.085),q(A,-.085),[Math.cos(m),Math.sin(m),0],'s')}}}
  K.roundel(x,y,c,hd,.41,{t:.105,text:' '});
  {const w=.5,bh=.084;B.sel(x,y,'hero');for(const s of[0,180]){const e=(hd+s)*R,t=[-Math.cos(e),Math.sin(e)],F=new Frame([[x-t[0]*w,y-t[1]*w],[x+t[0]*w,y+t[1]*w]]);F.R=null;K.say(F,'UNDERGROUND',w,c,bh*2.7,.165,[240,240,240],'hum',Math.min(1,w*1.9/(339/64*bh*2.7)))}}
  // plates lower down the post, pointing the way
  B.sel(x,y,'hero');for(const s of[0,180]){const e=(hd+s)*R,t=[-Math.cos(e),Math.sin(e)],F=new Frame([[x-t[0]*.18,y-t[1]*.18],[x+t[0]*.18,y+t[1]*.18]]);F.R=null;pl([26,40,110]);B.box(F,0,F.L,c-1.3,c-.95,.0,.075,'flrtb');K.say(F,'Station',F.L/2,c-1.05,.1,.08,[244,244,246],'hum');K.say(F,'entrance',F.L/2,c-1.18,.1,.08,[244,244,246],'hum')}
  ctx.colliders.push([x,y,.16])}
// a street cabinet by the steps to the south-west and the map boards to the north-west
function furniture(ctx,K){const{B,GH}=ctx,{low,pl,box}=K,put=(x,y,hd,w,d,h,c)=>{const g=GH(x,y);B.sel(x,y,'hero');pl(c);const a=hd*R,N=[Math.sin(a),Math.cos(a)],T=[-N[1],N[0]],F=new Frame([[x-T[0]*w/2,y-T[1]*w/2],[x+T[0]*w/2,y+T[1]*w/2]]),G=new Frame([[x+T[0]*w/2,y+T[1]*w/2],[x-T[0]*w/2,y-T[1]*w/2]]);F.R=G.R=null;for(const f of[F,G])B.box(f,0,w,g-.05,g+h,0,d/2,'flrt');ctx.colliders.push([x,y,Math.max(w,d)/2]);return[F,G,g]};
  {const[F,G,g]=put(-1354.6,599.3,8,1.5,.5,1.25,[34,58,40]);if(!low)for(const f of[F,G]){pl([26,46,32]);B.box(f,-.02,1.52,g+1.22,g+1.27,0,.28,'flrtb');for(const s of[.02,.52,1.02])B.box(f,s,s+.46,g+.1,g+1.17,.25,.262,'flrtb')}}
  for(const[x,y]of[[-1356.9,618.9],[-1356.3,619.7]]){const[F,G,g]=put(x,y,122,.62,.14,1.3,[34,38,46]);for(const f of[F,G]){pl([212,222,214]);B.emis=20;B.box(f,.05,.57,g+.2,g+1.05,.07,.095,'f');B.emis=0;pl([240,206,60]);B.box(f,.05,.57,g+1.12,g+1.21,.07,.097,'f')}}
  // rounded island noses in granite, each with its keep-left bollard and a signal post
  for(const[x,y,hd]of ISLES){const a=hd*R,u=[Math.sin(a),Math.cos(a)],r=[u[1],-u[0]],Q=(p,q)=>[x+r[0]*p+u[0]*q,y+r[1]*p+u[1]*q],W=.78,n=low?6:12,S=[];for(let i=0;i<=n;i++){const t=Math.PI+Math.PI*i/n;S.push(Q(Math.cos(t)*W,Math.sin(t)*W))}S.push(Q(W,1.5),Q(-W,1.5));const g=GH(x,y);B.sel(x,y,'hero');B.m=MAT.GRANITE;B.c=[166,160,150];B.flag=0;const C=ccw(S);B.poly(C,[],g+.015,1,ctx.triF);C.forEach((p,i)=>{const F=new Frame([p,C[(i+1)%C.length]]);F.R=null;B.q(F,[0,g-.2,0],[F.L,g-.2,0],[F.L,g+.015,0],[0,g+.015,0],[0,0,1])});
    const[bx,by]=Q(0,-.18);pl([26,27,29]);pier(B,bx,by,hd,[[.2,g],[.2,g+.9],[.16,g+1.02],[0,g+1.02]].map(q=>q));const F=new Frame([[bx-r[0]*.17-u[0]*.2,by-r[1]*.17-u[1]*.2],[bx+r[0]*.17-u[0]*.2,by+r[1]*.17-u[1]*.2]]);F.R=null;const fc=F.nx*u[0]+F.ny*u[1]<0?F:null;
    if(fc){pl([244,190,30]);B.emis=30;box(fc,0,fc.L,g+.3,g+.98,0,.025,'flrtb');pl([24,90,180]);K.disc(fc,fc.L/2,g+.7,.13,.03,16);pl([240,242,246]);B.q(fc,[.1,g+.63,.034],[.14,g+.59,.034],[.26,g+.75,.034],[.22,g+.79,.034],[0,0,1]);B.emis=0}
    ctx.colliders.push([bx,by,.35]);
    const[sx,sy]=Q(0,.75);pl([24,25,27]);B.lathe(sx,sy,[[.1,g],[.1,g+.9],[.057,g+.95],[.057,g+3.5],[0,g+3.52]],low?6:10);ctx.colliders.push([sx,sy,.15]);
    for(const s of[-1,1]){const c=[sx+r[0]*.24*s,sy+r[1]*.24*s];pl([22,23,25]);pier(B,c[0],c[1],hd,[[0,g+2.35],[.14,g+2.35],[.14,g+3.35],[0,g+3.35]]);const H=new Frame(s>0?[[c[0]-r[0]*.14-u[0]*.145,c[1]-r[1]*.14-u[1]*.145],[c[0]+r[0]*.14-u[0]*.145,c[1]+r[1]*.14-u[1]*.145]]:[[c[0]+r[0]*.14+u[0]*.145,c[1]+r[1]*.14+u[1]*.145],[c[0]-r[0]*.14+u[0]*.145,c[1]-r[1]*.14+u[1]*.145]]);H.R=null;[[3.17,s>0?[255,70,50]:[60,18,16]],[2.85,[64,50,16]],[2.53,s>0?[14,50,34]:[60,255,170]]].forEach(([h,c],k)=>{pl(c);B.emis=(s>0?k===0:k===2)?160:0;K.disc(H,.14,g+h,.1,.005,low?8:14);B.emis=0;if(!low){pl([20,21,23]);K.arc(H,.14,g+h,[[.105,0],[.105,.16],[.115,.16],[.115,0]],10,0,Math.PI)}})}}}
