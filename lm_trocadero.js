// Coventry Street from Piccadilly Circus to Wardour Street, both sides: the London Trocadero block with its Shaftesbury Avenue fronts, the Rialto group, the Prince of Wales Theatre and the blocks facing them.
// Measured from street photographs of 2018 to 2026 whose cameras were solved together with the survey outlines; see CREDITS.txt.
import{MAT,B,init,stone}from'./lm_helios_kit.js?v=4d62eca2';
import{north}from'./lm_trocadero_n.js?v=4d62eca2';
import{avenue}from'./lm_trocadero_sh.js?v=4d62eca2';
import{rupertEast,CW,CE,W1,W2,A,Z}from'./lm_trocadero_r.js?v=4d62eca2';
import{south}from'./lm_trocadero_s.js?v=4d62eca2';
import{theatre}from'./lm_trocadero_pw.js?v=4d62eca2';
// built here; 28273, 24943, 24946 and 24952 belong to the modules next door, the small houses of Haymarket and Oxendon Street keep the fronts measured for them
const MINE=[28271,28272,28278,28279,28291];
const inside=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[d,e]=P[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
export function plan(ctx){const{D,inst:O}=ctx,own=[];for(const b of D.b){if(MINE.includes(b.i)||MINE.includes(b.o)){b.hero='trocadero';own.push(ctx.un(b.p))}
    // the long block behind the Rialto: its southern end is built here, the rest keeps its ordinary shape behind a party wall
    if(b.i===28270){const n=b.p.length/2,P=ctx.un(b.p),north=([x,y])=>(CE[0]-CW[0])*(y-CW[1])-(CE[1]-CW[1])*(x-CW[0])>0,keep=P.map(north),p=[],e=[],nh=[];if(keep.every(Boolean))continue;const k=keep.findIndex((v,i)=>v&&!keep[(i+n-1)%n]);
      for(let j=0;j<n;j++){const i=(k+j)%n;if(!keep[i])break;p.push(b.p[2*i],b.p[2*i+1]);e.push(b.e[i]);nh.push(b.nh[i])}p.push(...CW.map(v=>Math.round(v*100)),...CE.map(v=>Math.round(v*100)));e.push(0,b.e[(k+n-1)%n]);nh.push(99,b.nh[(k+n-1)%n]);b.p=p;b.e=e;b.nh=nh;b.fs=null;b.sg=null;b.bd=null;own.push([CW,W1,W2,A,Z,CE])}}
  const off=q=>!own.some(P=>inside(P,q[0],q[1]))&&Math.hypot(q[0]+662,q[1]-46.4)>2.6;for(const k in O)if(Array.isArray(O[k])&&k!=='tree')O[k]=O[k].filter(off);
  const t=D.pt.tree,i=t.map(off);D.pt.tree=t.filter((_,j)=>i[j]);D.th=D.th.filter((_,j)=>i[j])}
export function build(c){init(c);stone([226,220,204],MAT.ASHLAR);north();avenue();rupertEast();south();theatre();B.ao=1;B.flag=0;B.emis=0;B.R=null}
