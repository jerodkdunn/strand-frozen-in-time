// The London Eye (Marks Barfield, 2000) with its pier, the Queen's Walk beside it and Jubilee Gardens behind.
import{rng}from'./builder.js?v=9e65f2b7';
import{Tool,inv,W,hyp}from'./lm_londoneye_kit.js?v=9e65f2b7';
import{wheel,farWheel}from'./lm_londoneye_wheel.js?v=9e65f2b7';
import{base}from'./lm_londoneye_base.js?v=9e65f2b7';
import{pier}from'./lm_londoneye_pier.js?v=9e65f2b7';
import{walk,LAMPS}from'./lm_londoneye_walk.js?v=9e65f2b7';
import{stalls}from'./lm_londoneye_stalls.js?v=9e65f2b7';
import{garden}from'./lm_londoneye_garden.js?v=9e65f2b7';
import{SIMIT,FAST,SHOP,PARK}from'./lm_londoneye_data.js?v=9e65f2b7';
const OURS=new Set([400019,400020,400021,400022,400024,400025,400026]);
const YN=-560.5,YS=-919.5;
const inP=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
// the river line as it was surveyed, to tell wall pieces that follow it
const RV=[[249.3,YN],[238.9,-594.4],[230.2,-630.3],[223.4,-666.8],[203.3,-822.2],[198,-823.4],[188.4,-894.6],[193.1,-898.4],[190.47,YS]];
const dRiver=(x,y)=>{let d=1e9;for(let i=1;i<RV.length;i++){const a=RV[i-1],b=RV[i],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(y-a[1])*v)/(u*u+v*v)));d=Math.min(d,hyp(x-a[0]-u*t,y-a[1]-v*t))}return d};
// cut a line at our two ends and keep what lies beyond them
function outside(L,test){const R=[];let r=[];for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],n=Math.max(1,Math.ceil(hyp(b[0]-a[0],b[1]-a[1])/1.5));for(let j=0;j<n;j++){const p=k=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],u=p(j),v=p(j+1),m=p(j+.5);if(!test(...m)){if(!r.length)r=[u];r.push(v)}else if(r.length){R.push(r);r=[]}}}if(r.length)R.push(r);
  return R.map(l=>l.filter((p,i)=>{if(!i||i===l.length-1)return true;const a=l[i-1],b=l[i+1];return Math.abs((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))>1e-4})).filter(l=>hyp(l[0][0]-l[l.length-1][0],l[0][1]-l[l.length-1][1])>.3||l.length>3)}
let SEATS=[];
// Paving: inside the gardens small grey setts between the lawns (the survey mesh has lawn nearly everywhere), slabs on the walk.
// Edges that meet an outline are halved till short, the same way on both sides, and corners close to it are moved onto it.
function repave(g,seats){const{v:V,i:I}=g,eq=(a,b)=>hyp(a[0]-b[0],a[1]-b[1])<.1,LAWN=[];
  // lawns are what the seat walls enclose: join open walls end to end, then close them
  let open=seats.filter(l=>l.some(p=>inP(PARK,p[0]+(308-p[0])*.02,p[1]+(-647-p[1])*.02))&&l[0][1]>-730).map(l=>l.slice()).filter(l=>{if(eq(l[0],l[l.length-1])){LAWN.push(l.slice(0,-1));return false}return true});
  const G=[299.71,-677.98],H=[297.71,-681.06],a=open.findIndex(l=>eq(l[0],G)&&eq(l[l.length-1],H));if(a>=0)open.splice(a,1);const p=open.find(l=>eq(l[l.length-1],G)),q=open.find(l=>eq(l[0],H));if(p&&q){LAWN.push([...p,...q]);open=open.filter(l=>l!==p&&l!==q)}LAWN.push(...open);
  const X=[...LAWN,PARK],segs=[];for(const P of X)for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];if(hyp(b[0]-a[0],b[1]-a[1])>.01)segs.push([a[0],a[1],b[0],b[1]])}
  const near=(x,y)=>{let d=1e9,q=null;for(const[a,b,c,e]of segs){const u=c-a,v=e-b,t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v))),px=a+u*t,py=b+v*t,h=hyp(x-px,y-py);if(h<d){d=h;q=[px,py]}}return[d,q]};
  let T=[],keep=[];for(let i=0;i<I.length;i+=3){const t=[I[i],I[i+1],I[i+2]].map(j=>[V[j*3]/100,V[j*3+1]/100]),k=V[I[i]*3+2],x=t.map(p=>p[0]),y=t.map(p=>p[1]);if([0,1,4,9].includes(k)&&Math.max(...x)>185&&Math.min(...x)<386&&Math.max(...y)>-905&&Math.min(...y)<-560)T.push([...t,k]);else keep.push(I[i],I[i+1],I[i+2])}
  const memo=new Map(),split=(a,b)=>{const l=hyp(a[0]-b[0],a[1]-b[1]);if(l<2.4)return false;const q=a[0]<b[0]||a[0]===b[0]&&a[1]<b[1]?[a,b]:[b,a],k=q[0].join()+'|'+q[1].join();let r=memo.get(k);if(r==null){const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;r=x>230&&x<390&&y>-734&&y<-565&&near(x,y)[0]<l*.4;memo.set(k,r)}return r},mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const done=[];while(T.length){const[a,b,c,k]=T.pop(),s=[split(a,b),split(b,c),split(c,a)],n=s[0]+s[1]+s[2];if(!n){done.push([a,b,c,k]);continue}const ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);
    if(n===3)T.push([a,ab,ca,k],[ab,b,bc,k],[ca,bc,c,k],[ab,bc,ca,k]);else{const r=s[0]&&!s[2]&&n===2?[b,c,a,1]:s[1]&&s[2]?[c,a,b,1]:s[0]&&s[2]?[a,b,c,1]:s[0]?[c,a,b,0]:s[1]?[a,b,c,0]:[b,c,a,0],[p,q,w,two]=r;
      if(two){const e=mid(p,q),f=mid(w,p);T.push([p,e,f,k],[e,q,w,k],[e,w,f,k])}else{const m=mid(q,w);T.push([p,q,m,k],[p,m,w,k])}}}
  const M=new Map(),put=(p,k)=>{let q=p;if(p[0]>230&&p[0]<390&&p[1]>-734&&p[1]<-565){const[d,e]=near(...p);if(d<.75)q=e}const X=Math.round(q[0]*100),Y=Math.round(q[1]*100),h=X+','+Y+','+k;let n=M.get(h);if(n==null){n=V.length/3;V.push(X,Y,k);M.set(h,n)}return n};
  for(const[a,b,c,k]of done){const x=(a[0]+b[0]+c[0])/3,y=(a[1]+b[1]+c[1])/3;let t=k;if(inP(PARK,x,y))t=LAWN.some(P=>inP(P,x,y))?4:13;else if((k===0||k===9)&&y<-560)t=14;const j=[put(a,t),put(b,t),put(c,t)];if(j[0]!==j[1]&&j[1]!==j[2]&&j[2]!==j[0])keep.push(...j)}
  g.i=keep}
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(OURS.has(b.i)||OURS.has(b.o))b.hero='londoneye';
  D.boats=D.boats.filter(b=>{const p=b[1].flat(),x=(p[0]+p[4])/2,y=(p[1]+p[5])/2;return!(x>140&&x<230&&y>-800&&y<-640)&&b[0]!=='London Eye'});
  // the river wall is built here: take our stretch out of the ordinary one
  const ours=(x,y)=>y<YN+.3&&y>YS-.3&&x>180&&x<252&&dRiver(x,y)<2.6;
  D.quay=D.quay.flatMap(c=>{const p=ctx.un(c);if(!p.some(q=>ours(...q)))return[c];return outside(p,ours).map(l=>l.flatMap(q=>[Math.round(q[0]*100),Math.round(q[1]*100)]))});
  // fences: pieces along the river go; the curved walls of the gardens become low seats
  const gardens=(x,y)=>x>226&&x<384&&y>-762&&y<-571,seat=[];
  D.fence=D.fence.flatMap(f=>{const[t,L,...z]=f;if(t===1&&L.every(p=>gardens(...p))){if(L.length>3||L.length===3)seat.push(L.map(p=>p.slice(0,2)));return[]}if(t<2&&L.some(p=>ours(...p)))return outside(L,ours).map(l=>[t,l,...z]);return[f]});if(seat.length)SEATS=seat;
  if(SEATS.length)repave(D.g,SEATS);
  // trees in the way
  {const s=D.pt.tree.length&&Math.abs(D.pt.tree[0][0])>2000?.01:1,bad=([x,y])=>{x*=s;y*=s;const[a,t]=inv(x,y);return t>-40&&t<15.5&&a>-46&&a<33||[SIMIT,FAST,SHOP].some(P=>inP(P,x,y))||hyp(x-272,y+570.6)<1.8||hyp(x-272,y+547)<6.8||Math.abs(a-32)<4&&Math.abs(t-31)<2||x>280&&x<293&&y>-566&&y<-545},k=D.pt.tree.map(q=>!bad(q));D.pt.tree=D.pt.tree.filter((_,i)=>k[i]);D.th=D.th.filter((_,i)=>k[i])}
  // furniture we draw ourselves or that would stand inside our work
  const O=ctx.inst,inW=(x,y)=>{const[a,t]=inv(x,y);return t<15.5&&t>-90&&a>-60&&a<60||[SIMIT,FAST,SHOP].some(P=>inP(P,x,y))||hyp(x-272,y+547)<7||dRiver(x,y)<1&&y<YN&&y>YS};
  if(O){for(const k in O)if(Array.isArray(O[k])&&k!=='tree')O[k]=O[k].filter(q=>!(inW(q[0],q[1])||k==='lamp'&&LAMPS.some(l=>hyp(l[0]-q[0],l[1]-q[1])<3)));
    // two slatted benches look over the river north of the wheel
    (O.bench??=[]).push([232.9,-650.6,281,1],[232.5,-655.4,281,1]);
    const r=rng(5151),P=O.person??=[],spot=(x,y)=>!inW(x,y)&&!D.pt.tree.some(t=>hyp(t[0]-x,t[1]-y)<1)&&!LAMPS.some(l=>hyp(l[0]-x,l[1]-y)<1.2);
    // strollers on the walk, people waiting for the Eye
    for(let i=0;i<46;i++){const a=-150+r()*300,t=a>-60&&a<36?24+r()*9:15.5+r()*9,p=W(a,t,0);if(a>40){const u=(p[1]+560)/-128;p[0]=249-u*26+3+r()*8}if(spot(p[0],p[1])&&p[1]<-562)P.push([p[0],p[1],r()<.5?8+r()*14:188+r()*14,.93+r()*.12,Math.floor(r()*5)])}
    for(let i=0;i<22;i++){const p=W(-12+r()*23,[20.3,21.7,23.1][i%3]+(r()-.5)*.3,0);P.push([p[0],p[1],i%3===1?188:8,.93+r()*.12,5+Math.floor(r()*4)])}}}
export function build(ctx){const K=new Tool(ctx),B=ctx.B;B.ao=1;B.flag=0;B.emis=0;B.bake=false;wheel(K);base(K);pier(K);walk(K);garden(K,SEATS);stalls(K)}
// a light version for the other bank
export function far(ctx){farWheel(new Tool(ctx))}
