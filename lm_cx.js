// The street in front of Charing Cross: the Underground stairs at the Strand and Villiers Street, the forecourt with its piers, globe lamps and railings,
// the sushi bar on the corner with the office tower over it, the cast-iron bollards, and the other stairs down to the same station round Trafalgar Square.
// Measured from street photographs (see CREDITS.txt), the city's laser survey and the map. x east, y north, h metres above sea level.
import{MAT,Frame,rng}from'./builder.js?v=b81dfdda';
import{bollard,castBollard,stoneBollard}from'./lm_bollard.js?v=b81dfdda';
import{cutOut,mend,fillHole,well,inside,off,round,tools,mix,STEEL,INK,STONE,GRAN,WHITE}from'./lm_cx_kit.js?v=b81dfdda';
const PI=Math.PI,hyp=Math.hypot,smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
// ---- the two stairs of Villiers Street: u to the right as you go down, v along the way down
const SF=(o,e)=>{const r=[e[1],-e[0]];return{o,e,r,W:(u,v,h)=>h==null?[o[0]+e[0]*v+r[0]*u,o[1]+e[1]*v+r[1]*u]:[o[0]+e[0]*v+r[0]*u,o[1]+e[1]*v+r[1]*u,h],hd:Math.atan2(e[0],e[1])*180/PI}};
const S1=SF([-156.5,-118.05],[.7314,-.682]),S2=SF([-138.85,-130.93],[-.742,.6704]),UL=-2.33,UR=-.15,VE=-1.1,VB=6.6;
const ramp=(S,pr,z)=>well([[S.W(UL,VE),S.W(UR,VE)],[S.W(UL,z),S.W(UR,z)]],pr);
const W1=ramp(S1,[[0,12.63],[3.9,10.2],[6,10.2],[9.1,8.2],[16.2,8.5]],15.1),W2=ramp(S2,[[0,10.62],[2.3,9.2],[4.7,9.2],[6,8.5],[7.7,8.5]],6.6);
// ---- the older stairs round the square: left and right sides going down, from the map's surveyed railings
const older=[
  {n:'square',L:[[-326.79,-219.47],[-325.77,-218.5],[-325.04,-217.25],[-324.6,-215.97],[-324.16,-214.68]],R:[[-325.58,-220.89],[-324.19,-219.53],[-323.48,-218.38],[-322.95,-216.94],[-322.64,-215.17]],g:9.27,drop:3.0,land:.9,rr:.75,k:.24,beam:.25,board:1},
  {n:'cockspur',L:[[-391.44,-274.78],[-387.86,-275.94],[-385.78,-277.09]],R:[[-391.96,-276.7],[-389.46,-277.51],[-386.65,-278.77]],g:8.05,drop:3.0,land:1.0,rr:.6,k:.3,beam:2.6,board:1},
  {n:'craven',L:[[-211.98,-169.79],[-205.42,-175.32]],R:[[-213.99,-172.01],[-207.59,-177.82]],g:12.27,drop:3.1,land:2.2,rr:.2,k:.25,beam:.2}];
for(const q of older){const S=q.L.map((l,i)=>{const r=q.R[i],d=hyp(r[0]-l[0],r[1]-l[1]),k=.2/d;return[[mix(l[0],r[0],k),mix(l[1],r[1],k)],[mix(r[0],l[0],k),mix(r[1],l[1],k)]]});{const a=S[S.length-2],b=S[S.length-1];for(const j of[0,1]){const l=hyp(b[j][0]-a[j][0],b[j][1]-a[j][1]),k=(l-.2)/l;b[j]=[mix(a[j][0],b[j][0],k),mix(a[j][1],b[j][1],k)]}}
  const L=well(S,[[0,0]]).L;q.W=well(S,[[0,q.g],[L-q.land,q.g-q.drop],[L,q.g-q.drop]])}
// ---- the broad steps up to the forecourt
const f0=[-157.5,-125.57],ft=[-.7912,.6116],fn=[.6116,.7912],FP=(s,d)=>[f0[0]+ft[0]*s+fn[0]*d,f0[1]+ft[1]*s+fn[1]*d],FI=(x,y)=>{const a=x-f0[0],b=y-f0[1];return[a*ft[0]+b*ft[1],a*fn[0]+b*fn[1]]};
const TOP=13.38,RUN=2.14,C1=[FP(-.5,-5),FP(-.5,0),FP(6.35,0),FP(6.35,-5)].reverse(),C2=[FP(-.5,-5),[-160.15,-135.2],[-150.45,-134.75],[-152.25,-130.95],[-155.95,-127.65],FP(-.5,-1.6)];
const ctr=p=>p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]);
const terrace=(d,raw,x,y)=>mix(TOP,raw(x,y),smooth((-d-RUN)/(5-RUN)));
// ---- levels: the survey looked down into the open stairs and up at the trees; these are the pavements between, off the laser survey and the photographs
const LEV={'-110':{'-165':12.88,'-160':12.87,'-155':12.86,'-150':12.8},'-115':{'-170':12.84,'-165':12.82,'-160':12.83,'-155':12.72,'-150':12.35},'-120':{'-170':12.84,'-165':12.82,'-160':12.68,'-155':12.38,'-150':12.0,'-145':11.75},
  '-125':{'-170':12.88,'-165':13.0,'-160':12.6,'-155':12.15,'-150':11.75,'-145':11.45,'-140':11.22,'-135':11,'-130':10.8},'-130':{'-170':13.0,'-165':13.15,'-160':13.36,'-155':11.8,'-150':11.4,'-145':11.12,'-140':10.82,'-135':10.58,'-130':10.35,'-125':10.3},
  '-135':{'-165':13.2,'-160':13.36,'-155':13.38,'-150':11.1,'-145':10.8,'-140':10.5,'-135':10.35,'-130':10.0,'-125':9.9},'-140':{'-165':13.2,'-160':13.35,'-155':13.38,'-150':11.2,'-145':10.6,'-140':10.28,'-135':9.98,'-130':9.72,'-125':9.5},
  '-145':{'-160':13.3,'-145':10.4,'-140':10.1,'-135':9.8,'-130':9.5,'-125':9.35},'-150':{'-140':10.2,'-135':9.7,'-130':9.32,'-125':9.2},'-155':{'-135':10,'-130':9.6,'-125':9.1,'-120':8.95},'-160':{'-130':10.2,'-125':9.7,'-120':9.4}};
const FORE=[[[-190.8,-147],[-200.9,-158.7],[-186,-171],[-160.15,-142],[-160.15,-129.82],[-163.6,-122.4]],[[-160.15,-142],[-152.5,-135.2],[-160.15,-135.2]]];
// bollards: [x,y] on the map
const ROWA=[[-152.34,-110.53],[-153.23,-111.34],[-154.11,-112.16],[-155.05,-112.93],[-155.95,-113.73],[-156.89,-114.52],[-157.76,-115.32],[-158.67,-116.17],[-159.58,-116.91],[-160.48,-117.74],[-161.39,-118.56],[-162.31,-119.36],[-163.22,-120.15]];
const ROWB=[[-156.71,-125.5],[-157.55,-124.9],[-158.49,-124.1],[-159.45,-123.3],[-160.36,-122.6],[-161.32,-121.7]].map(([x,y])=>[x+.12,y+.16]);
const ROWC=Array.from({length:14},(_,i)=>[-157.7-.945*i,-148.05-1.13*i]),ROWD=[[-127.3,-149.3],[-124.6,-149.6],[-124.3,-152]];
const SLIM=[[-156.95,-128.3],[-157.25,-128.67],[-157.55,-129.04],[-169.15,-132.6]];
const near=(a,x,y,r)=>a.some(p=>hyp(p[0]-x,p[1]-y)<r),inBox=(p,a,b,c,d)=>p[0]>a&&p[0]<c&&p[1]>b&&p[1]<d;
// walk down the stairs and over the forecourt
export function deck(x,y,raw){if(x<-119&&x>-216&&y<-105&&y>-180){let s=W1.hit(x,y);if(s!=null)return s<7.65?W1.level(s):null;s=W2.hit(x,y);if(s!=null)return W2.level(s);
    if(inside(C1,x,y)){const[,d]=FI(x,y),g=raw(x,y);return d>-RUN?Math.max(g,mix(TOP,12.3,1+d/RUN)):terrace(d,raw,x,y)}if(inside(C2,x,y))return TOP-.02}
  if(x<-200&&y<-165)for(const q of older){const s=q.W.hit(x,y);if(s!=null)return q.W.level(s)}return null}
export function plan(ctx){const{D,triF}=ctx;if(D.cx)return;D.cx=1;
  const g=D.hc;for(const y in LEV)for(const x in LEV[y])g.v[(+y-g.y0)/g.d*g.nx+(+x-g.x0)/g.d]=Math.round(LEV[y][x]*100);
  // the carriage way into the forecourt runs just east of the double pier, some metres from where the map draws it
  {const mv=(a,k)=>{for(let i=0;i<a.length;i+=k){const q=smooth(1-hyp(a[i]+17750,a[i+1]+13600)/1150);if(q>0){a[i]+=Math.round(270*q);a[i+1]+=Math.round(245*q)}}};D.g={...D.g,v:[...D.g.v]};mv(D.g.v,3);for(const q of D.road)for(const l of q)mv(l,2);for(const q of D.mk)mv(q[1],2);for(const q of D.pp||[])mv(q[2],2)}
  // two stairwells were guessed a few metres from where the real ones are: close them
  for(const k of[2,1]){const h=D.holes?.[k];if(!h)continue;const a=h[2]*PI/180;fillHole(D,h[0]+Math.sin(a)*h[4]/2,h[1]+Math.cos(a)*h[4]/2,h[4]*.75+1,triF)}if(D.holes)D.holes=D.holes.slice(0,1);
  const n0=D.g.v.length/3;const box=S=>[[UL-.1,VE],[UR+.1,VE],[UR+.1,VB+.1],[UL-.1,VB+.1]].map(p=>S.W(...p));
  for(const f of FORE)cutOut(D,f,{0:2,1:12});cutOut(D,C1);cutOut(D,C2);cutOut(D,box(S1));cutOut(D,box(S2));for(const q of older){const S=q.W.S;for(let i=0;i<S.length-1;i++)cutOut(D,[S[i][0],S[i][1],S[i+1][1],S[i+1][0]])}mend(D,n0,[-41500,-30000,-11500,-9500]);
  const bad=p=>inBox(p,-168,-136,-136,-115)||inBox(p,-202,-160,-172,-131)||inBox(p,-216,-180,-203,-161)||inBox(p,-393,-280,-385,-273.5)||inBox(p,-328,-222,-321.5,-213.5)||inBox(p,-235,-148,-223.5,-135.5);
  D.fence=D.fence.filter(f=>!f[1].every(bad)&&!(Math.abs(f[1][0][0]+380.96)<.05&&Math.abs(f[1][0][1]+290.26)<.05));
  const hole=(x,y)=>W1.hit(x,y)!=null||W2.hit(x,y)!=null||inside(C1,x,y)||inside(C2,x,y)||older.some(q=>q.W.hit(x,y)!=null);if(D.pp)D.pp=D.pp.filter(([,,c])=>!hole(c[0]/100,c[1]/100));
  ctx.cxStone=D.pt.bollard.filter(p=>inBox(p,-412,-227,-325,-204)&&!near([[-395.69,-223.1]],...p,.05));ctx.cxCast=D.pt.bollard.filter(p=>inBox(p,-395,-264,-360,-240));
  const gone=new Set([...ctx.cxStone,...ctx.cxCast]);D.pt.bollard=D.pt.bollard.filter(p=>!gone.has(p)&&!inBox(p,-175,-140,-150,-105)&&!near([[-395.69,-223.1]],...p,.05));
  for(const[k,x,y,u,v]of[['tree',-168.02,-123.76,-164.3,-119.25],['post_box',-169.13,-137.35,-167.4,-134.5]])for(const p of D.pt[k]||[])if(hyp(p[0]-x,p[1]-y)<.05){p[0]=u;p[1]=v}
  {const i=D.pt.tree.findIndex(p=>p[0]===-164.3);if(i>=0&&D.th)D.th[i]=11004150}
  for(const b of D.b)if(b.i===412||b.i===413)b.hero='cx'}
export function build(ctx){
  const T=tools(ctx),{B,low,set,pl,fr,at,sel,face,tube,bx,sweep,along,sheet,stairs,topOf,ring,words,post,GH}=T,raw=ctx.raw,R=rng(4711);B.bake=false;B.R=null;B.flag=0;B.emis=0;B.ao=1;
  // ---- things the map put where something else stands
  const I=ctx.inst,clear=(x,y)=>inBox([x,y],-160,-134,-136,-117)||W1.hit(x,y)!=null||W2.hit(x,y)!=null||inside(C1,x,y)||inside(C2,x,y)||older.some(q=>q.W.hit(x,y)!=null||hyp(q.L[1][0]-x,q.L[1][1]-y)<2.5||(q.n==='cockspur'&&hyp(x+389,y+273)<5.5))||hyp(x+229,y+141)<7||hyp(x+164,y+121.6)<1.4;
  for(const k of['phone','bollard','person','bin','bench','planter','shelter','post','signal','pigeon'])if(I?.[k])I[k]=I[k].filter(p=>!clear(p[0],p[1]));
  for(const k of['hoop','bike','hire','signal','signP','signN','signK'])if(I?.[k])I[k]=I[k].filter(p=>!inBox(p,-168.5,-120,-149,-108));
  const glow=(x,y,h,k)=>ctx.glow?.push([x,y,h,k]);
  // leaves: small tilted blades scattered through a rounded heap
  function leaves(x,y,h,rx,ry,rh,n,hd=0,c=[58,86,40]){const a=hd*PI/180,ca=Math.cos(a),sa=Math.sin(a);if(low)n=Math.round(n*.22);{/* the dark heart of the bush, rough and low, mostly hidden by the leaves */const m=low?5:9,Q=[[.72,-.05],[.8,.5],[.45,1.05]].map(([k,z])=>Array.from({length:m},(_,i)=>{const t=i*2*PI/m,f=k*(.72+.4*R()),u=Math.cos(t)*rx*f,v=Math.sin(t)*ry*f;return[x+u*ca+v*sa,y-u*sa+v*ca,h+rh*(z<0?z:z*(.75+.4*R()))]})),top=[x,y,h+rh*1.05];for(let i=0;i<m;i++){const e=(i+1)%m,t=(i+.5)*2*PI/m,N=[Math.cos(t)*ca+Math.sin(t)*sa,-Math.cos(t)*sa+Math.sin(t)*ca,.3];for(let k=0;k<2;k++){const g=.24+.12*R();pl([c[0]*g,c[1]*g,c[2]*g]);face([Q[k][i],Q[k][e],Q[k+1][i]],N,.6);face([Q[k][e],Q[k+1][e],Q[k+1][i]],N,.6)}face([Q[2][i],Q[2][e],top],[0,0,1],.6)}}for(let i=0;i<n;i++){const t=R()*2*PI,z=R()*1.7-.7,q=Math.sqrt(Math.max(.05,1-z*z)),k=.78+.34*R(),u=Math.cos(t)*q*rx*k,v=Math.sin(t)*q*ry*k,p=[x+u*ca+v*sa,y-u*sa+v*ca,h+rh*(.75+z*.75*k)],l=(low?.34:.19)*(.7+R()*.8),b=R()*2*PI,w=[Math.cos(b)*l,Math.sin(b)*l,(R()-.4)*l],o=[-Math.sin(b)*l*.45,Math.cos(b)*l*.45,(R()-.3)*l*.8],s=.6+.55*R();
      pl([c[0]*s,c[1]*s,c[2]*s]);const P=[[p[0]-w[0],p[1]-w[1],p[2]-w[2]],[p[0]+o[0],p[1]+o[1],p[2]+o[2]],[p[0]+w[0],p[1]+w[1],p[2]+w[2]],[p[0]-o[0],p[1]-o[1],p[2]-o[2]]],N=[Math.cos(t)*q,Math.sin(t)*q,z+.5];face(P,N,.6+.4*k)}}
  // ================================================================ the modern stairs: black granite walls, white and orange tiles, steel rails
  const TILE=[176,170,154],ORA=[214,112,30],KA=2.85,KB=3.4;
  function modern(S,W,o){const{W:P}=S,g0=o.g0,lo=g0+.27,hi=o.hi,wt=v=>v<KA?lo:v<KB?mix(lo,hi,(v-KA)/(KB-KA)):hi,V=[-1,KA,KB,6.9],base=o.base;sel(...P(0,0));topOf(g0);
    // a pale slab before the first step
    set(MAT.GRANITE,[188,184,174]);face([P(UL,VE-.35,raw(...P(UL,VE-.35))+.012),P(UR,VE-.35,raw(...P(UR,VE-.35))+.012),P(UR,VE,g0),P(UL,VE,g0)],[0,0,1]);
    stairs(W,{to:o.to,step:[132,130,126],nose:[214,206,178],floor:[120,118,114],e:0,dark:.16});
    for(const[u,w,sg]of[[UL,-2.83,1],[UR,.37,-1]]){const nx=[S.r[0]*sg,S.r[1]*sg];
      for(let i=0;i<3;i++){const a=V[i],b=V[i+1];set(MAT.GRANITE,GRAN);face([P(w,a,Math.min(raw(...P(w,a)),g0)-.3),P(w,b,Math.min(raw(...P(w,b)),g0)-.3),P(w,b,wt(b)),P(w,a,wt(a))],[-nx[0],-nx[1]],[.75,.75,1,1]);face([P(w,a,wt(a)),P(w,b,wt(b)),P(u,b,wt(b)),P(u,a,wt(a))],[0,0,1]);
        const z=Math.min(b,VB);face([P(u,a,wt(a)-.2),P(u,z,wt(z)-.2),P(u,z,wt(z)),P(u,a,wt(a))],nx,.9)}
      set(MAT.GRANITE,GRAN);face([P(w,-1,g0-.3),P(u,-1,g0-.3),P(u,-1,lo),P(w,-1,lo)],[-S.e[0],-S.e[1]]);
      // tiled lining with the stripes that follow the stair down
      const Q=[VE,...W.pr.map(p=>p[0]+VE),KA,KB,VB].filter(v=>v>=VE&&v<=o.end).concat(Array.from({length:low?3:11},(_,i)=>VE+(i+1)*(low?1:.33))).sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>.02);if(Q[Q.length-1]<o.end)Q.push(o.end);const cap=v=>v<=VB+.001?wt(Math.max(-1,v))-.2:o.ceil(v),fl=v=>W.level(v-VE);
      const lit=v=>v>5?o.e*.7:v>2?o.e*.3:0;
      for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1],out=a>=VB-.001,ca=out?o.ceil(a):cap(a),cb=cap(b),k=out?.9:1;B.emis=lit(a);pl(TILE);face([P(u,a,fl(a)-.3),P(u,b,fl(b)-.3),P(u,b,cb),P(u,a,ca)],nx,[.62*k,.62*k,k,k]);pl(ORA);const q=sg*.014;
        for(const[y,t]of[[.62,.15],[1.78,.24]]){const A=Math.min(fl(a)+y,ca-.08-t),Z=Math.min(fl(b)+y,cb-.08-t);if(A<fl(a)+.03||(y>1&&out))continue;face([P(u+q,a,A),P(u+q,b,Z),P(u+q,b,Z+t),P(u+q,a,A+t)],nx)}}
      B.emis=0;
      // tile joints, near only
      if(!low){sel(...P(0,0),'hi');pl([170,164,148]);for(let v=-.9;v<VB;v+=.28){const h1=cap(v)-.02,h0=fl(v)+.02;face([P(u+sg*.006,v,h0),P(u+sg*.006,v+.008,h0),P(u+sg*.006,v+.008,h1),P(u+sg*.006,v,h1)],nx)}sel(...P(0,0))}
      // lamps in their cages on the wall
      for(let v=.4;v<o.end;v+=2.1){const h=Math.min(fl(v)+2.0,cap(Math.min(v,VB))-.5);if(h<fl(v)+1||(low&&v>5))continue;const p=P(u+sg*.06,v);pl([255,214,120]);B.flag=6;B.emis=150;bx(...p,S.hd+90,.17,.1,h-.08,h+.08,'kt');B.flag=0;B.emis=0;if(!low)glow(...p,h,.35)}
      // handrail down the wall and its end
      {const q=u+sg*.09,G=[...W.pr.filter(p=>p[0]+VE<VB).map(p=>[p[0]+VE,p[1]+.95]),[VB,fl(VB)+.95]];pl(STEEL,12);for(let i=0;i<G.length-1;i++)tube(P(q,...G[i]),P(q,...G[i+1]),.024);tube(P(q,G[0][0]-.28,G[0][1]-.0),P(q,...G[0]),.024)}
      // rails on the wall: a level top rail, a second under it, and bars where the wall is low
      {const m=(u+w)/2,t=o.rail,rl=v=>wt(v)+.13,E=6.75;pl(STEEL,12);tube(P(m,-.92,t),P(m,E,t),.027,6);if(!low)tube(P(m,-.92,t-.15),P(m,E,t-.15),.02);tube(P(m,-.92,lo+.1),P(m,KA-.1,lo+.1),.02);tube(P(m,KA-.1,lo+.1),P(m,KB-.12,t-.15),.02);
        tube(P(m,-.92,lo-.02),P(m,-.92,t+.02),.026);for(const v of[.4,1.7,KB+.05,5,E])tube(P(m,v,wt(v)-.02),P(m,v,t),.018);
        if(low){pl(STEEL);B.flag=10;face([P(m,-.92,lo+.1),P(m,KA,lo+.1),P(m,KA,t-.15),P(m,-.92,t-.15)],nx);B.flag=0}else for(let v=-.8;v<KB;v+=.115){const b=v<KA-.1?lo+.1:mix(lo+.1,t-.15,(v-KA+.1)/(KB-KA));if(t-.15-b>.06)tube(P(m,v,b),P(m,v,t-.15),.0075,3)}}
      const a=P((u+w)/2,-1),z=P((u+w)/2,6.9);post(a,z)}
    post(P(-2.6,VB+.1),P(.1,VB+.1));{pl(STEEL,12);const v=6.75;tube(P(-2.58,v,o.rail),P(.11,v,o.rail),.027,6);tube(P(-2.58,v,o.rail-.15),P(.11,v,o.rail-.15),.02)}
    // the head of the passage: granite coping, white tiles with two orange courses, the name band, the lit signs under the lintel
    const F=fr(P(UL,VB),P(UR,VB)),L=F.L,ln=o.lintel;at(F,L/2);set(MAT.GRANITE,GRAN);B.box(F,0,L,hi-.2,hi,-.3,.0,'ft');face([P(UL-.5,6.9,g0-1.5),P(UR+.52,6.9,g0-1.5),P(UR+.52,6.9,hi),P(UL-.5,6.9,hi)],S.e);
    B.emis=12;const H=hi-.2-ln;pl(TILE);B.panel(F,0,L,ln,hi-.2,0);pl(ORA);B.panel(F,0,L,ln+H*.03,ln+H*.15,.004);B.panel(F,0,L,ln+H*.86,ln+H*.97,.004);
    if(!low){at(F,L/2,'hi');B.emis=10;pl([170,164,148]);for(let s=.11;s<L;s+=.11)B.panel(F,s,s+.007,ln,hi-.2,.006);at(F,L/2)}
    B.emis=30;pl([232,230,224]);B.box(F,.06,L-.06,ln+H*.42,ln+H*.68,0,.03,'flrtb');B.emis=0;words(F,'Charing Cross Station',L*.38,ln+H*.55,H*.27,.034,[30,34,60],'sans',L*.62);pl([206,32,36]);T.arc(F,L*.76,ln+H*.55,[[.055,.034],[.08,.034]],low?8:16,0,2*PI);pl([24,34,120]);B.panel(F,L*.76-.1,L*.76+.1,ln+H*.55-.016,ln+H*.55+.016,.037);
    face([P(UL,VB,ln),P(UR,VB,ln),P(UR,VB+.5,ln),P(UL,VB+.5,ln)],[0,0,-1],.6);pl([255,206,40]);B.emis=120;for(const s of[.16,L-.5])B.box(F,s,s+.34,ln-.26,ln-.04,-.1,0,'flrb');B.emis=0;
    // the box of shrubs behind it
    const q=P(-1.23,7.72),gb=Math.min(raw(...P(-2.8,8.5)),raw(...P(.3,8.5)));set(MAT.GRANITE,[34,34,37]);bx(...q,S.hd,3.15,1.6,gb-.3,gb+1.02,'k');pl([46,36,28]);{const c=[[-2.75,6.98],[.3,6.98],[.3,8.46],[-2.75,8.46]].map(p=>P(...p,gb+.94));face(c,[0,0,1])}leaves(...q,gb+.96,1.62,1.0,1.0,low?300:290,S.hd);for(let i=0;i<4;i++)post(P(...[[-2.85,6.9],[.37,6.9],[.37,8.52],[-2.85,8.52]][i]),P(...[[.37,6.9],[.37,8.52],[-2.85,8.52],[-2.85,6.9]][i]));
  }
  modern(S1,W1,{g0:12.63,hi:13.3,rail:13.66,lintel:11.73,to:16.2,end:15.1,e:54,ceil:v=>v<8.5?mix(11.73,10.75,(v-VB)/1.9):10.75});
  modern(S2,W2,{g0:10.62,hi:12.35,rail:12.7,lintel:10.75,to:7.7,end:6.6,e:50,ceil:()=>10.75});
  // the passage that joins the two stairs under the pavement
  {const P=S1.W,C=(v,h)=>[P(UL,v,h),P(UR,v,h)];sel(...P(-1.2,10));pl([150,146,136]);B.emis=20;for(const[a,ha,b,hb]of[[VB+.5,11.73,8.5,10.75],[8.5,10.75,15.1,10.75]]){const[p,q]=C(a,ha),[r,s]=C(b,hb);face([p,q,s,r],[0,0,-1],.7)}B.flag=6;B.emis=190;pl([255,246,220]);for(let v=9.2;v<15;v+=1.8){const a=P(-2.0,v),b=P(-.5,v);tube([...a,10.7],[...b,10.7],.05,4);glow(...P(-1.24,v),10.2,.8)}B.flag=0;B.emis=0}
  // ================================================================ roundels, name plate and lamp post at the head of the stairs
  const mast=(x,y,g,h,hd,o={})=>{sel(x,y);pl([150,152,154],12);B.lathe(x,y,[[.11,g-.05],[.11,g+.03],[.074,g+.05],[.074,h-(o.R||.52)-.02],[.05,h-(o.R||.52)+.05],[0,h-(o.R||.52)+.06]],low?6:10);ring(x,y,h,hd,o.R||.52,o);ctx.colliders.push([x,y,.12]);glow(x,y,h,.3)};
  mast(-157.27,-117.85,12.7,18.02,318);mast(-141.77,-131.47,10.7,16.64,312);
  {const P=S1.W,a=P(.62,.35),b=P(.62,1.45),n=raw(...a);pl(INK);for(const p of[a,b])tube([...p,n-.05],[...p,n+1.02],.03,6);const F=fr(b,a);at(F,.5);for(const f of[F,fr(a,b)]){pl(INK);B.box(f,-.06,f.L+.06,n+.66,n+1.12,0,.02,'flrtb');pl([240,240,236]);B.panel(f,-.03,f.L+.03,n+.69,n+1.09,.024);words(f,'VILLIERS',f.L*.42,n+.99,.15,.027,[28,28,30],'sans',f.L*.7);words(f,'STREET',f.L*.36,n+.82,.15,.027,[28,28,30],'sans',f.L*.5);words(f,'WC2',f.L*.8,n+.82,.15,.027,[196,40,44],'sans',f.L*.3)}
    const c=P(-3.1,.5),m=raw(...c);pl([26,27,29]);bx(...c,S1.hd+90,1.05,.07,m+.12,m+1.3);for(const v of[.1,.9])tube([...P(-3.1,v),m-.05],[...P(-3.1,v),m+.2],.03,4)}
  const lamp=(x,y,g,H)=>{sel(x,y);pl(INK);B.lathe(x,y,[[.13,g-.05],[.13,g+.5],[.11,g+.56],[.085,g+.9],[.06,g+1.0],[.045,H-1.0],[.075,H-.96],[.04,H-.9],[.05,H-.84]],low?5:8);tube([x-.3,y,H-1.15],[x+.3,y,H-1.15],.016,4);pl([226,222,206]);B.emis=40;B.lathe(x,y,[[.1,H-.8],[.19,H-.34]],4);B.emis=0;pl(INK);B.lathe(x,y,[[.1,H-.84],[.12,H-.8]],4);B.lathe(x,y,[[.24,H-.36],[.24,H-.32],[.1,H-.16],[.07,H-.1],[.07,H-.02],[.02,H+.02],[0,H+.14]],low?4:8);ctx.colliders.push([x,y,.15]);glow(x,y,H-.5,.9)};
  lamp(-153.56,-115.99,12.55,18.45);
  // ================================================================ bollards
  for(const[x,y]of ROWA){sel(x,y);bollard(B,x,y,raw(x,y),low,132);ctx.colliders.push([x,y,.2])}for(const[x,y]of ROWB){sel(x,y);bollard(B,x,y,raw(x,y),low,128);ctx.colliders.push([x,y,.2])}
  for(const[x,y]of ROWC){sel(x,y);bollard(B,x,y,GH(x,y),low,140);ctx.colliders.push([x,y,.2])}for(const[x,y]of ROWD){sel(x,y);bollard(B,x,y,GH(x,y),low,140);ctx.colliders.push([x,y,.2])}
  for(const[x,y]of SLIM){const h=GH(x,y);sel(x,y);pl([30,31,33]);B.lathe(x,y,[[.085,h-.05],[.085,h+.03],[.055,h+.05],[.055,h+.7],[.07,h+.71],[.07,h+.77],[.03,h+.8],[0,h+.8]],low?5:8);ctx.colliders.push([x,y,.1])}
  for(const[x,y]of ctx.cxStone||[]){sel(x,y);stoneBollard(B,x,y,GH(x,y),low);ctx.colliders.push([x,y,.28])}for(const[x,y]of ctx.cxCast||[]){sel(x,y);castBollard(B,x,y,GH(x,y),low);ctx.colliders.push([x,y,.18])}
  // ================================================================ the forecourt: steps, terrace edge, piers, lamps, railings
  {sel(...FP(3,-1));const S=[-.45,6.3],N=6,r=(TOP-12.34)/N,t=RUN/(N-1);for(let i=0;i<N;i++){const d=-i*t,h=12.34+(i+1)*r;set(MAT.GRANITE,[158,154,145]);face([[...FP(S[0],d),h-r],[...FP(S[1],d),h-r],[...FP(S[1],d),h],[...FP(S[0],d),h]],fn,[.6,.6,1,1]);if(i<N-1){face([[...FP(S[0],d),h],[...FP(S[1],d),h],[...FP(S[1],d-t),h],[...FP(S[0],d-t),h]],[0,0,1],[1,1,.7,.7]);if(!low){pl([196,192,182]);face([[...FP(S[0],d+.001),h+.002],[...FP(S[1],d+.001),h+.002],[...FP(S[1],d-.05),h+.002],[...FP(S[0],d-.05),h+.002]],[0,0,1])}}}
    face([[...FP(0,.0),12.1],[...FP(0,-RUN),12.1],[...FP(0,-RUN),TOP],[...FP(0,0),12.5]],[-ft[0],-ft[1]]);
    // paving behind the top step
    const SET=[112,106,100],pave=(P,n,m,hf)=>{set(MAT.SETT,SET,1);for(let i=0;i<n;i++)for(let j=0;j<m;j++)face([[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>{const p=P(a/n,b/m);return[...p,hf(p,a/n,b/m)]}),[0,0,1]);B.flag=0};
    pave((a,b)=>FP(mix(-.5,6.35,a),mix(-RUN,-5,b)),5,5,(p,a,b)=>a===0?TOP-.02:terrace(-mix(RUN,5,b),raw,...p));set(MAT.SETT,SET,1);B.poly(C2.slice().reverse().map(p=>p),[],TOP-.02,1,ctx.triF);B.flag=0;
    // the edge over Villiers Street: a stone wall down to the lower pavement
    const E=[[-156.05,-127.6],[-152.25,-130.95],[-150.5,-134.72]];set(MAT.STUCCO,STONE);sweep(E,[[.14,0],[.14,1],[0,1]],(x,y)=>0);for(let i=0;i<2;i++){const a=off(E,.16)[i],b=off(E,.16)[i+1],n=[b[1]-a[1],-(b[0]-a[0])];face([[...a,10.4],[...b,10.4],[...b,TOP+.5],[...a,TOP+.5]],[-n[0],-n[1]],[.6,.6,1,1]);post(E[i],E[i+1])}
    sweep(E,[[.2,-.12],[.2,0],[-.2,0],[-.2,-.5]],()=>TOP+.5)}
  // a square stone pier on a splayed plinth, pedimented on its four sides, with the cast foot, globe and crown of its lamp
  function pier(x,y,z,hd,o={}){const low=B.low||o.far;sel(x,y);const sq=(w,h0,h1,f)=>bx(x,y,hd,w*2,w*2,h0,h1,f);set(MAT.STUCCO,STONE);sq(.5,z-.5,z+.5,'k');
    const C=(w,h)=>{const a=hd*PI/180,c=Math.cos(a),s=Math.sin(a);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+(u*c+v*s)*w,y+(-u*s+v*c)*w,h])},lvl=(L)=>{for(let j=0;j<L.length-1;j++){const A=C(...L[j]),Z=C(...L[j+1]);for(let k=0;k<4;k++){const q=(k+1)%4,m=[(A[k][0]+A[q][0])/2-x,(A[k][1]+A[q][1])/2-y,(L[j][0]-L[j+1][0])*3+(L[j][1]===L[j+1][1]?(L[j][0]>L[j+1][0]?9:-9):0)];face([A[k],A[q],Z[q],Z[k]],m,L[j+1][0]>L[j][0]?.7:1)}}};
    lvl(low?[[.5,z+.5],[.36,z+.84],[.35,z+2.5],[.5,z+2.72],[.52,z+2.76]]:[[.5,z+.5],[.47,z+.58],[.47,z+.68],[.36,z+.86],[.345,z+2.1],[.375,z+2.12],[.375,z+2.17],[.345,z+2.19],[.345,z+2.5],[.43,z+2.64],[.52,z+2.7],[.52,z+2.77]]);
    // low gables to the four sides
    {const t=z+2.77,A=C(.52,t),p=[x,y,t+.3];for(let k=0;k<4;k++){const q=(k+1)%4,m=[(A[k][0]+A[q][0])/2,(A[k][1]+A[q][1])/2,t+.27],n=[m[0]-x,m[1]-y,.3];face([A[k],A[q],m],[n[0],n[1],0]);face([A[k],m,p],[n[0],n[1],1]);face([A[q],m,p],[n[0],n[1],1])}set(MAT.STUCCO,STONE);bx(x,y,hd,.62,.62,t+.05,t+.34,'kt')}
    const b=z+3.1,c=z+(o.up||3.86);pl([24,25,28]);B.lathe(x,y,(low?[[.31,b],[.29,b+.12],[.16,b+.34],[.21,c-.3]]:[[.31,b-.02],[.31,b+.06],[.27,b+.1],[.29,b+.19],[.155,b+.36],[.14,b+.44],[.22,c-.25]]),low?5:8);
    if(!low)for(let i=0;i<4;i++){const a=(hd+45+i*90)*PI/180,u=[Math.sin(a),Math.cos(a)];tube([x+u[0]*.3,y+u[1]*.3,b+.1],[x+u[0]*.2,y+u[1]*.2,b+.34],.045,3)}
    pl([246,246,242]);B.emis=90;const g=.285,n=low?4:6;B.lathe(x,y,Array.from({length:n+1},(_,i)=>{const a=-PI/2+PI*i/n;return[Math.max(0,Math.cos(a)*g),c+Math.sin(a)*g]}),low?6:10);B.emis=0;
    pl([24,25,28]);const k=g+.012,bd=low?2:3;for(let i=0;i<bd*2;i++){const a=i*PI/bd+hd*PI/180,u=[Math.sin(a),Math.cos(a)],w=[-u[1]*.013,u[0]*.013];if(low)break;let p=null;for(let j=0;j<=(low?3:5);j++){const e=-PI/2+.25+(PI-.5)*j/(low?3:5),r=Math.cos(e)*k,h=c+Math.sin(e)*k,q=[x+u[0]*r,y+u[1]*r,h];if(p)face([[p[0]-w[0],p[1]-w[1],p[2]],[p[0]+w[0],p[1]+w[1],p[2]],[q[0]+w[0],q[1]+w[1],q[2]],[q[0]-w[0],q[1]-w[1],q[2]]],[u[0],u[1],Math.sin(e)]);p=q}}
    if(!B.low)B.lathe(x,y,[[k+.004,c-.018],[k+.004,c+.018]],low?6:12);
    // the crown
    B.lathe(x,y,(low?[[.16,c+.2],[.2,c+.42],[0,c+.38]]:[[.17,c+.2],[.19,c+.25],[.16,c+.29],[.2,c+.42],[.12,c+.34],[0,c+.34]]),low?5:8);if(!low)for(let i=0;i<6;i++){const a=i*PI/3;tube([x+Math.cos(a)*.19,y+Math.sin(a)*.19,c+.38],[x+Math.cos(a)*.215,y+Math.sin(a)*.215,c+.49],.018,3)}
    ctx.colliders.push([x,y,.55]);glow(x,y,c,1.5)}
  // the tall iron railing between the piers: gilt spearheads, a band of rings, scrolls at the foot, on a stone kerb
  function iron(a,b,z,o={}){const l=hyp(b[0]-a[0],b[1]-a[1]);if(l<.5)return;const t=[(b[0]-a[0])/l,(b[1]-a[1])/l],F=fr(a,b),low=B.low||o.far,m=(s,h)=>[a[0]+t[0]*s,a[1]+t[1]*s,h],r=o.r??.4;sel(...m(l/2,0).slice(0,2));set(MAT.STUCCO,STONE);const k=o.k??.78;for(const f of[F,fr(b,a)]){B.box(f,r,l-r,z-.5,z+k-.12,0,.16,'ft');B.box(f,r,l-r,z+k-.12,z+k,0,.21,'ftb')}
    const y0=z+k+.06,y1=z+2.3,y2=z+2.52,c=INK;post(a,b);pl(c);for(const[h,w]of[[y0,.022],[y1,.022],[y2,.028]])tube(m(r,h),m(l-r,h),w,4);
    const n=Math.round((l-2*r)/.245),p=(l-2*r)/n;if(low){sheet([m(r,0),m(l-r,0)],0,y0,y2+.1);pl([176,142,70],12);for(let i=0;i<n;i+=B.low?2:1){const s=r+(i+.5)*p;face([m(s-.035,y2+.1),m(s+.035,y2+.1),m(s,y2+.45)],[t[1],-t[0]]);face([m(s-.035,y2+.1),m(s+.035,y2+.1),m(s,y2+.45)],[-t[1],t[0]])}return}
    sel(...m(l/2,0).slice(0,2),'hi');const rg=(s,h,q,w=.014,e=10)=>{for(const f of[1,-1]){const N=[t[1]*f,-t[0]*f];for(let i=0;i<e;i++){const A=i*2*PI/e,Z=(i+1)*2*PI/e,v=(g,u)=>{const q0=m(s+Math.cos(g)*u,h+Math.sin(g)*u);return[q0[0]+N[0]*.012,q0[1]+N[1]*.012,q0[2]]};face([v(A,q-w),v(Z,q-w),v(Z,q+w),v(A,q+w)],N)}}};
    for(let i=0;i<n;i++){const s=r+(i+.5)*p;pl(c);tube(m(s,y0-.05),m(s,y2+.12),.02,3);if(i<n-1)tube(m(s+p/2,y0),m(s+p/2,y1),.011,3);rg(s,(y1+y2)/2,.062,.013,5);rg(s+p/2,y0+.12,.085,.016,6);rg(s+p/2,y0+.33,.06,.014,5);
      const q=m(s,0);pl([188,152,78],12);B.lathe(q[0],q[1],[[.02,y2+.1],[.05,y2+.15],[.026,y2+.22],[0,y2+.47]],4)}}
  const hdOf=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])*180/PI;
  {const A=[-163.09,-121.84],b=[-163.88,-122.52],c=[-165.89,-124.25],q=12.86,h=hdOf(b,c);pier(...A,q,h);pier(...b,q,h);set(MAT.STUCCO,STONE);{const m=[(A[0]+b[0])/2,(A[1]+b[1])/2];bx(...m,h,.5,.7,q-.3,q+.62);bx(...m,h,.3,.5,q+.62,q+2.6)}pier(...c,q,h);iron(b,c,q);
    const twin=(a,b,z)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],h=hdOf(a,b);sel(...m);set(MAT.STUCCO,STONE);bx(...m,h,.5,hyp(a[0]-b[0],a[1]-b[1]),z-.4,z+.6,'kt');bx(...m,h,.34,hyp(a[0]-b[0],a[1]-b[1])-.3,z+.6,z+2.55,'kt')};twin([-156.48,-127.4],[-155.77,-127.95],13.05);twin([-176.04,-133.38],[-176.94,-134.08],12.7);const E1=[-156.48,-127.4],E2=[-155.77,-127.95],E3=[-152.3,-130.9];pier(...E1,13.05,128);pier(...E2,13.05,128);pier(...E3,13.1,128);iron(E2,E3,13.1);iron(E3,[-150.75,-134.3],13.1,{r:.35});
    // west of the carriage way in
    const g1=[-176.04,-133.38],g2=[-176.94,-134.08],g3=[-180.34,-136.77],d=[-.752,-.659],z=12.7,w=[g1,g2,g3];for(let k=1;k<4;k++)w.push([g3[0]+d[0]*4.23*k,g3[1]+d[1]*4.23*k]);const G=w[w.length-1],e=[-.652,-.758];for(let k=1;k<4;k++)w.push([G[0]+e[0]*4.1*k,G[1]+e[1]*4.1*k]);w.push([G[0]+e[0]*13.4,G[1]+e[1]*13.4]);
    w.forEach((p,i)=>{pier(...p,raw(...p)-.06,i<6?hdOf(g3,g1):hdOf(w[8],G),{far:i>5});if(i&&i!==1&&i<9)iron(w[i-1],p,(raw(...p)+raw(...w[i-1]))/2-.06,{far:i>3})})}
  // ---- the black telephone kiosk and the cabinets by the corner pier
  {const x=-163.97,y=-121.62,z=raw(x,y),h=317,a=h*PI/180,n=[Math.sin(a),Math.cos(a)],t=[-n[1],n[0]],P=(u,v)=>[x+t[0]*u+n[0]*v,y+t[1]*u+n[1]*v];sel(x,y);pl([28,29,31]);for(const u of[-.38,.38])bx(...P(u,0),h,.1,.84,z-.1,z+2.15,'k');bx(...P(0,-.36),h,.68,.08,z-.1,z+2.1,'k');bx(...P(0,0),h,.9,.88,z+1.98,z+2.24,'kb');
    B.lathe(x,y,(low?[[.62,z+2.24],[.56,z+2.34],[.3,z+2.46],[0,z+2.5]]:[[.64,z+2.24],[.63,z+2.3],[.55,z+2.38],[.4,z+2.45],[.2,z+2.49],[0,z+2.5]]),low?4:16);pl([150,120,80]);face([P(-.33,-.32),P(.33,-.32),P(.33,.4),P(-.33,.4)].map(p=>[...p,z+.04]),[0,0,1]);
    const F=fr(P(-.45,.44),P(.45,.44));at(F,.4);pl([206,204,196]);B.panel(F,.14,F.L-.14,z+2.05,z+2.17,.006);words(F,'TELEPHONE',F.L/2,z+2.11,.085,.01,[40,40,42],'sans',.56);pl([150,154,158],12);bx(...P(.0,-.26),h,.5,.1,z+.75,z+1.8);pl([214,216,216]);bx(...P(.02,-.18),h,.3,.1,z+1.15,z+1.62);pl([24,24,26]);tube([...P(-.06,-.1),z+1.25],[...P(-.06,-.1),z+1.5],.03,5);ctx.colliders.push([x,y,.5]);
    pl([30,31,33]);for(const[u,v,w,e,g]of[[-163.35,-120.95,.45,.4,1.05],[-164.72,-122.3,.6,.35,.95],[-165.1,-122.75,.5,.35,1.15]])bx(u,v,h,w,e,raw(u,v)-.1,raw(u,v)+g)}
  // ---- clipped trees in black tubs at the hotel door
  for(const[x,y]of[[-156.7,-131.8],[-156.5,-137.4]]){const z=GH(x,y);sel(x,y);pl([26,26,28]);bx(x,y,320,.8,.8,z-.1,z+.85);leaves(x,y,z+.95,.62,.62,.62,low?110:150,0,[70,92,44]);ctx.colliders.push([x,y,.55])}
  // ================================================================ the souvenir stall against the terrace wall
  {const a=[-150.35,-129.75],b=[-154.95,-127.15],F=fr(a,b),L=F.L,P=(s,d)=>F.at(s,d),z=raw(...P(L/2,0)),y0=z-.2;/* s runs up the street */at(F,L/2);pl([52,46,42]);B.box(F,0,L,z+2.5,z+2.62,-1.1,.1,'flrtb');pl([70,60,52]);B.panel(F,.05,L-.05,y0,z+2.5,-1.0);for(const s of[0,L-.06]){B.box(F,s,s+.06,y0,z+2.5,-1.1,0,'flr')}
    const cols=[[206,34,40],[230,120,30],[40,70,160],[30,120,110],[196,40,110]];const fh=[z+2.56,z+2.98];for(let i=0;i<5;i++){pl(cols[i]);B.emis=14;B.box(F,i*L/5,(i+1)*L/5,...fh,-.1,.14,'flrtb')}B.emis=40;words(F,'TICKETS',L*.86,(fh[0]+fh[1])/2,.26,.15,WHITE,'heavy',1.0);words(F,'OFFICIAL LONDON SOUVENIRS',L*.42,(fh[0]+fh[1])/2,.24,.15,WHITE,'heavy',2.9);B.emis=0;
    // shirts, caps, scarves and bags hung in rows
    const N=low?6:20;for(let r=0;r<(low?2:5);r++)for(let i=0;i<N/(r%2?1:1.3);i++){const n=N/(r%2?1:1.3),w=(L-.3)/n,s=.15+i*w,h=z+2.3-r*(low?1.05:.46),H=(low?.9:.4)*(.75+R()*.3),c=[[236,234,228],[30,30,34],[200,36,44],[36,60,140],[232,196,60],[120,124,128],[236,120,150],[60,130,90]][R()*8|0],d=-.55+.13*r+R()*.1;pl(c);B.box(F,s+w*.08,s+w*.92,h-H,h,d-.03,d,'flt');if(!low&&R()<.5){pl([c[0]>150?40:230,c[1]>150?60:226,c[2]>150?140:214]);B.panel(F,s+w*.3,s+w*.7,h-H*.6,h-H*.25,d+.004)}}
    for(const[s,c]of[[L*.3,[40,70,160]],[L*.62,[210,40,44]]]){const p=P(s,-.2).slice(0,2);pl([180,180,180]);tube([...p,z+2.9],[p[0]+.15,p[1]+.1,z+3.75],.012,4);pl(c);const q=[p[0]+.12,p[1]+.08];for(const g of[1,-1])face([[...q,z+3.35],[q[0]+.5,q[1]-.28,z+3.22],[q[0]+.5,q[1]-.28,z+3.58],[q[0]+.05,q[1]+.03,z+3.72]],[.5*g,.86*g])}
    post(a,b);post(b,P(L,-1.1))}
  corner(ctx,T,{leaves});signs();
  // ================================================================ signs under the station canopy: the Underground's and the railway's, in white boxes
  function signs(){for(const[x,y,h,k]of[[-166.9,-151.8,16.15,1],[-163.6,-150.5,16.1,0]]){const s=k?.92:.8,hd=139;sel(x,y);pl([242,242,240]);B.emis=40;bx(x,y,hd,s,k?s:.14,h-s/2+.0,h+s/2,'ktb');B.emis=0;for(const g of k?[0,90,180,270]:[0,180]){const a=(hd+g)*PI/180,n=[Math.sin(a),Math.cos(a)],t=[-n[1],n[0]],e=k?s/2:.07,F=fr([x+n[0]*e-t[0]*s/2,y+n[1]*e-t[1]*s/2],[x+n[0]*e+t[0]*s/2,y+n[1]*e+t[1]*s/2]);at(F,s/2);B.emis=40;
        if(k){pl([206,32,36]);T.arc(F,s/2,h,[[.22,.006],[.31,.006]],low?10:20,0,2*PI);pl([24,34,120]);B.panel(F,s/2-.38,s/2+.38,h-.062,h+.062,.01);words(F,'UNDERGROUND',s/2,h,.085,.014,WHITE,'sans',.7)}else{pl([206,32,36]);for(const j of[-1,1])B.panel(F,.14,s-.14,h+j*.1-.03,h+j*.1+.03,.006);const q=(p)=>T.slab(F,p,0,.007,{edge:false});q([[.3,h-.1],[.38,h-.1],[.56,h+.1],[.48,h+.1]]);q([[.38,h+.1],[.3,h+.1],[.18,h+.22],[.26,h+.22]]);q([[.42,h-.1],[.5,h-.1],[.62,h-.22],[.54,h-.22]])}B.emis=0}}}
  // ================================================================ the older stairs: stone kerb, spiked iron railings, white tiles, and the sign on two posts over the head
  for(const q of older){const{W,L,R:Rr,g,k}=q,Z=L.length-1,path=round([...L,...Rr.slice().reverse()],q.rr,low?2:5),inn=off(path,-.2),H=(x,y)=>raw(x,y);sel(...L[1]||L[0]);topOf(g);stairs(W,{step:[126,124,118],nose:q.n==='craven'?[206,186,110]:[176,172,158],floor:[112,110,106],dark:.22});
    const bot=g-q.drop-.25;
    set(MAT.STUCCO,[138,135,124]);sweep(path,[[.14,-.3],[.14,k-.03],[.11,k],[-.17,k],[-.2,k-.03],[-.2,-.55]],H,{ao:[.7,1,1,1,1,.8]});
    for(let i=0;i<inn.length-1;i++){const a=inn[i],b=inn[i+1],n=[b[1]-a[1],-(b[0]-a[0])],ha=H(...a),hb=H(...b);pl([112,110,102]);face([[...a,ha-.95],[...b,hb-.95],[...b,hb-.5],[...a,ha-.5]],n,.8);pl([196,196,188]);B.emis=12;face([[...a,bot],[...b,bot],[...b,hb-.95],[...a,ha-.95]],n,[.55,.55,.85,.85]);B.emis=0}
    // the way on at the foot: a dark doorway with a light in it
    {const a=W.S[Z][1],b=W.S[Z][0],F=fr(b,a),L2=F.L,w=Math.min(.75,L2/2-.15),m=L2/2,y=g-q.drop;at(F,m);pl([30,29,28]);const f=new Frame([W.S[Z][0],W.S[Z][1]]);f.R=null;const c=ctr([...W.S[Z-1]]),nn=(c[0]-a[0])*f.nx+(c[1]-a[1])*f.ny>0?f:new Frame([W.S[Z][1],W.S[Z][0]]);nn.R=null;B.emis=6;B.panel(nn,m-w,m+w,y,y+2.1,.03);B.emis=0;pl([190,186,172]);B.box(nn,m-w-.08,m-w,y,y+2.18,0,.06,'flr');B.box(nn,m+w,m+w+.08,y,y+2.18,0,.06,'flr');B.box(nn,m-w,m+w,y+2.1,y+2.18,0,.06,'fb');pl([255,232,180]);B.flag=6;B.emis=150;B.box(nn,m-.2,m+.2,y+2.25,y+2.33,0,.1,'flrb');B.flag=0;B.emis=0;glow(...W.S[Z-1][0],y+2,.5)}
    for(const j of[0,1]){pl(STEEL,12);const G=[];for(let i=0;i<=Z*2;i++){const s=W.L*i/(Z*2),p=W.at(s),o=p[1-j],m=p[j],l=hyp(o[0]-m[0],o[1]-m[1]);G.push([m[0]+(o[0]-m[0])*.09/l,m[1]+(o[1]-m[1])*.09/l,W.level(s)+.95])}for(let i=0;i<G.length-1;i++)tube(G[i],G[i+1],.022,4)}
    // railings
    const rp=off(path,-.02),y0=k+.08,y1=k+.98,y2=k+1.12;pl(INK);const bar=(h,w)=>{for(let i=0;i<rp.length-1;i++)tube([...rp[i],H(...rp[i])+h],[...rp[i+1],H(...rp[i+1])+h],w,4)};bar(y0,.022);if(!low)bar(y1,.026);bar(y2,.026);for(const[a,b]of rp.slice(0,-1).map((a,i)=>[a,rp[i+1]]))if(hyp(a[0]-b[0],a[1]-b[1])>.3)post(a,b);
    if(low)sheet(rp,H,y0,y2+.1);else{sel(...L[1],'hi');for(const[x,y,tx,ty]of along(rp,.2)){const h=H(x,y);tube([x,y,h+y0],[x,y,h+y2+.13],.0095,3);if(q.n==='craven')continue;const s=[x+tx*.1,y+ty*.1];for(const f of[1,-1])for(let i=0;i<5;i++){const A=i*2*PI/5,Z2=(i+1)*2*PI/5,v=(A,u)=>[s[0]+tx*Math.cos(A)*u-ty*.01*f,s[1]+ty*Math.cos(A)*u+tx*.01*f,h+(y1+y2)/2+Math.sin(A)*u];face([v(A,.04),v(Z2,.04),v(Z2,.06),v(A,.06)],[-ty*f,tx*f])}}sel(...L[1])}
    pl(INK);for(const[x,y,tx,ty]of along(rp,low?2.8:1.6)){const h=H(x,y);bx(x,y,Math.atan2(tx,ty)*180/PI,.05,.05,h+k-.02,h+y2+.06,'k');B.lathe(x,y,[[.035,h+y2+.04],[.03,h+y2+.1],[0,h+y2+.24]],4)}
    // sign
    {const[p,r]=W.at(q.beam).map((a,i,A)=>{const o=A[1-i],l=hyp(a[0]-o[0],a[1]-o[1]);return[a[0]+(a[0]-o[0])*.17/l,a[1]+(a[1]-o[1])*.17/l]}),M=a=>[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2],m0=M(W.at(q.beam)),u=M(W.at(q.beam+.3)),hp=Math.max(H(...p),H(...r)),hd=Math.atan2(m0[0]-u[0],m0[1]-u[1])*180/PI,w=hyp(p[0]-r[0],p[1]-r[1]);pl(INK);for(const a of[p,r]){const h=H(...a);bx(...a,hd,.115,.115,h+k-.05,hp+2.42,'k');bx(...a,hd,.17,.17,h+k-.05,h+k+.03,'kt');bx(...a,hd,.16,.16,hp+2.36,hp+2.44,'ktb');ctx.colliders.push([...a,.12])}
      const c=[(p[0]+r[0])/2,(p[1]+r[1])/2],y=hp+2.55;bx(...c,hd,w+.34,.15,y-.115,y+.115,'ktb');ring(...c,y,hd,.43,{solid:1,k:.9});for(const g of[0,180]){const a=(hd+g)*PI/180,n=[Math.sin(a),Math.cos(a)],t=[-n[1],n[0]],F=fr([c[0]-t[0]*w/2+n[0]*.076,c[1]-t[1]*w/2+n[1]*.076],[c[0]+t[0]*w/2+n[0]*.076,c[1]+t[1]*w/2+n[1]*.076]);at(F,w/2);B.emis=40;const e=w/2-.52;words(F,'Charing Cross',e/2-.02,y,.1,.004,WHITE,'hum',e*.95);words(F,'PUBLIC SUBWAY',w-e/2+.02,y,.085,.004,WHITE,'hum',e*.95);B.emis=0}glow(...c,y,.4)}
    // notice board on the rail at the closed end
    if(q.board){const a=W.S[Z][0],b=W.S[Z][1],c=[(a[0]+b[0])/2,(a[1]+b[1])/2],m=ctr(W.S[Z-1]),l=hyp(c[0]-m[0],c[1]-m[1]),n=[(c[0]-m[0])/l,(c[1]-m[1])/l],p=[c[0]+n[0]*.3,c[1]+n[1]*.3],h=H(...p);pl([26,26,28]);bx(...p,Math.atan2(...n)*180/PI,1.25,.05,h+k+.16,h+k+.98);pl([150,150,148]);}
}
  // the guard rail along the kerb in front of the Cockspur Street stair
  {const G=[[-380.96,-290.26],[-380.54,-286.72],[-380.87,-283.26],[-382.1,-279.77],[-383.54,-277.09],[-386.04,-274.79],[-388.75,-272.94],[-391,-271.96]];pl(INK);sel(...G[3]);for(let i=0;i<7;i++){const a=G[i],b=G[i+1];for(const h of[.5,1.02])tube([...a,raw(...a)+h],[...b,raw(...b)+h],.025,5);post(a,b)}for(const[x,y]of along(G,1.9))tube([x,y,raw(x,y)-.05],[x,y,raw(x,y)+1.05],.032,6)}
  // ---- the stair at the corner of Duncannon Street stands boarded up: a black hoarding round it, the roundel on its pole in front
  {const P=[[-233.4,-140.5],[-231.6,-142.35],[-229.35,-146.3],[-224.55,-143.75],[-228.1,-138.35],[-230.3,-136.75]];sel(...P[2]);const n=P.length,T0=15.85;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],F=fr(a,b),L=F.L,m=Math.max(1,Math.round(L/1.22));at(F,L/2);for(let j=0;j<m;j++){pl([30+(i+j)%3*3,31+(i+j)%3*3,34+(i+j)%3*3]);B.panel(F,j*L/m+.006,(j+1)*L/m-.006,11.8,T0-.06,0)}pl([16,16,17]);B.panel(F,0,L,11.8,T0-.06,-.01);B.box(F,0,L,T0-.06,T0+.06,-.15,.03,'ftb');post(a,b)}pl([44,44,46]);B.poly(P.slice().reverse(),[],T0,1,ctx.triF);mast(-226.3,-147.05,raw(-226.3,-147.05),16.1,330,{R:.4});
    {const F=fr([-229.35,-146.3],[-224.55,-143.75]),L=F.L,z=raw(...F.at(L/2,.3));at(F,L/2);for(const[a,b]of[[.1,1.7],[3.7,L-.1]])for(const y of[.45,1.55])for(let i=0;i<8;i++){pl(i%2?[206,40,40]:[232,232,228]);B.panel(F,mix(a,b,i/8),mix(a,b,(i+1)/8),z+y,z+y+.07,.012)}pl([27,28,30]);B.box(F,1.05,1.75,z-.1,z+1.25,.1,.5,'flrt');B.box(F,2.0,3.3,z-.1,z+1.1,.15,.6,'flrt')}
    I?.phone?.push([-232.7,-144.4,232,1])}
  B.flag=0;B.emis=0;B.ao=1}
// ================================================================ the corner building: a glass-fronted ground floor under a white fascia, and the office tower standing out over it
function corner(ctx,T){const R=rng(97);const{B,low,set,pl,fr,at,sel,face,tube,bx,words,post,room,pane,op,wall,jamb}=T,raw=ctx.raw,G=[196,188,172];
  const wc=[-151,-110.69],sc=[-152.3,-115.43],ee=[-140.2,-126.1],me=[-137.45,-128.5],y0=16.5,y1=17.65,back=[[-132,-122.9],[-130.8,-113.7],[-137.6,-119.3],[-147.15,-107.25]],POD=[wc,sc,ee,me,...back];
  const F1=fr(wc,sc),F2=fr(sc,ee),F3=fr(ee,me),F4=fr(me,back[0]),F0=fr(back[3],wc),g=s=>raw(...F2.at(s,.3))-.25,GLASSY=[204,216,222];
  // fascia, its glowing underside and the flat roof with a low steel rail
  for(const[F,a,z,m0,m1]of[[F0,0,F0.L,0,1],[F1,0,F1.L,1,1],[F2,0,15.35,1,0]]){at(F,F.L/2);pl(GLASSY);B.emis=0;B.panel(F,a,z,y0,y1,0);B.emis=0;if(!low){at(F,F.L/2,'hi');pl([196,206,210]);for(let s=a+1.55;s<z-.4;s+=1.55)B.panel(F,s-.006,s+.006,y0,y1,.003);at(F,F.L/2)}pl([214,218,218]);B.box(F,a,z,y1,y1+.06,-.3,.03,'ft');B.q(F,[a,y0,-.36],[z,y0,-.36],[z,y0,0],[a,y0,0],[0,-1,0],'t',[.5,.5,.8,.8]);pl([168,168,162]);const e=F===F0?0:.55,t1=F===F2?6:z-e;{const g=e=>[...F.at(e,-.7).slice(0,2),y1+.43];B.box(F,a+e,t1,y1+.38,y1+.46,-.74,-.66,'flrtb');for(let s=a+e;s<t1;s+=1.5)tube([...F.at(s,-.7).slice(0,2),y1],g(s),.02,4)}}
  at(F2,8);set(MAT.LEAD,[120,122,122]);B.poly(POD,[],y1,1,ctx.triF);set(MAT.YORK,[142,137,129],1);{const A=me,b=[-134.65,-131.73],c=[-124.1,-121.7],d=back[0],q=(u,v)=>{const x=mix(mix(A[0],b[0],u),mix(d[0],c[0],u),v),y=mix(mix(A[1],b[1],u),mix(d[1],c[1],u),v);return[x,y,raw(x,y)-.01]};for(let i=0;i<2;i++)for(let j=0;j<3;j++)face([q(i/2,j/3),q((i+1)/2,j/3),q((i+1)/2,(j+1)/3),q(i/2,(j+1)/3)],[0,0,1])}B.flag=0;set(MAT.CONCRETE,[150,144,132]);for(let i=3;i<POD.length-1;i++){const F=fr(POD[i],POD[i+1]);at(F,F.L/2);B.panel(F,0,F.L,9.6,y1)}
  // shop windows: frame depth, the dark word band, a warm room with hanging lamps behind the glass
  const D=-.35,inn=(F,a,z,f,c,d,E,w=[206,150,88])=>{const C=(a+z)/2;at(F,C);B.emis=34;pl(w);B.panel(F,a,z,f,c,E,[.6,.6,1,1]);pl(w.map(v=>v*.8));for(const[s,g]of[[a,1],[z,-1]])B.q(F,[s,f,d],[s,f,E],[s,c,E],[s,c,d],[g,0,0],'s',[.6,.5,.8,.9]);B.emis=20;pl([116,92,66]);B.q(F,[a,c,d],[z,c,d],[z,c,E],[a,c,E],[0,-1,0],'t');B.emis=8;pl([92,66,46]);B.q(F,[a,f,d],[z,f,d],[z,f,E],[a,f,E],[0,1,0],'t',[.8,.8,.5,.5]);
      B.emis=70;pl([255,216,150]);B.panel(F,a+.1,z-.1,mix(f,c,.55),mix(f,c,.57),E+.3);if(low)return;at(F,C,'hi');B.emis=26;pl([110,70,40]);B.box(F,a+.2,z-.2,mix(f,c,.5),mix(f,c,.54),E,E+.32,'ftb');for(let s=a+.15;s<z-.3;s+=.34){const k=R()*4|0;B.emis=30;pl([[236,232,222],[40,44,48],[200,60,110],[226,190,90]][k]);B.box(F,s,s+.24,mix(f,c,.57),mix(f,c,.57)+.15+.12*R(),E+.05,E+.25,'f')}
      pl([30,26,24]);B.emis=4;B.box(F,a+.2,z-.2,f,f+.95,E+.9,E+1.3,'ft');for(let s=a+.5,i=0;s<z-.3;s+=.8,i++){const e=-.9-.8*(i%2),p=F.at(s,e);pl([150,100,58]);B.emis=14;B.box(F,s-.3,s+.3,f+.68,f+.73,e-.3,e+.3,'ftb');pl([44,40,38]);B.emis=0;B.box(F,s-.03,s+.03,f,f+.68,e-.03,e+.03,'flr');pl([40,36,32]);B.box(F,s-.006,s+.006,c-.75,c,e-.006,e+.006,'f');pl([236,170,96]);B.emis=90;B.lathe(p[0],p[1],[[.13,c-1.05],[.045,c-.72]],6);pl([255,240,210]);B.emis=170;for(const g of[-.35,.1])B.box(F,s+g-.05,s+g+.05,c-.02,c-.005,e-.6,e-.5,'b')}B.emis=0;at(F,C)},
    glaze=(F,a,z,f,c,d)=>{at(F,(a+z)/2);set(MAT.PLAIN,[70,84,90],13);B.M=B.mesh('clear');B.panel(F,a,z,f,c,d);B.flag=0;at(F,(a+z)/2)},shop=(F,a,z,sill,o={})=>{const g0=Math.min(raw(...F.at(a,.2)),raw(...F.at(z,.2)))-.2;at(F,(a+z)/2);set(MAT.GRANITE,[58,58,60]);B.box(F,a,z,g0,sill,D-.1,D+.05,'ft');inn(F,a,z,sill,y0-.46,D-.03,D-4.2);glaze(F,a,z,sill,y0-.46,D-.01);pl([30,31,34]);B.panel(F,a,z,y0-.46,y0,D);B.emis=46;for(const[t,c,w]of o.band||[])words(F,t,c,y0-.24,.27,D+.006,[240,240,240],'round',w);B.emis=0;pl([38,40,42]);const n=o.n||3;for(let i=0;i<=n;i++){const s=a+(z-a)*i/n;B.box(F,Math.max(a,s-.03),Math.min(z,s+.03),sill,y0-.46,D-.03,D+.06,'flr')}B.box(F,a,z,sill,sill+.06,D-.03,D+.06,'ft')};
  const pierW=(F,a,z,gb)=>{at(F,(a+z)/2);pl([206,214,218]);B.box(F,a,z,gb,y0,D-.1,-.03,'flr')};
  // the side to the Strand and the side to Villiers Street
  const g1=raw(...F1.at(4.9,.2))-.3;pierW(F1,0,.5,g1+.1);pierW(F1,4.5,F1.L-.02,g1);set(MAT.GRANITE,[58,58,60]);B.box(F1,4.45,F1.L+.02,g1,g1+.62,D-.1,0,'flrt');shop(F1,.5,4.5,13.0,{n:3,band:[['salads · sushi · soups',1.55,2.2],['rice’bowls',3.5,1.1]]});
  {at(F1,2.5);pl([176,134,66]);for(let i=0;i<4;i++){const a=.56+i*.98;B.box(F1,a,a+.05,13.08,14.02,D+.06,D+.13,'flrt');if(low)B.panel(F1,a+.05,a+.95,13.1,14.0,D+.08);else for(let h=13.1;h<13.98;h+=.085)B.box(F1,a+.05,a+.98,h,h+.05,D+.06,D+.1,'ftb')}B.box(F1,.5,4.5,14.02,14.08,D+.05,D+.14,'ftb')}
  const gg=s=>raw(...F2.at(s,.2))-.3;pierW(F2,.02,.5,gg(0));set(MAT.GRANITE,[58,58,60]);B.box(F2,-.02,.55,gg(0),gg(0)+.62,D-.1,0,'flrt');shop(F2,.5,5.45,12.75,{n:3,band:[['asian salads',1.3,1.3],['soups',3,.7],['rice’bowls',4.6,1.1]]});pierW(F2,5.45,5.95,gg(6));shop(F2,5.95,10.2,12.6,{n:3,band:[['gyoza',6.6,.7],['hot noodles',8.05,1.2],['asian salads',9.5,1.2]]});
  at(F2,10.5);set(MAT.CONCRETE,[166,160,148]);B.box(F2,10.2,10.75,gg(10),y0,D-.1,.02,'flr');B.box(F2,10.75,15.35,13.72,13.98,D-.1,.02,'ftb');
  {const a=10.75,z=15.35;inn(F2,a,z,14.9,y0-.46,D-.03,D-3.5,[176,100,52]);glaze(F2,a,z,14.9,y0-.46,D-.01);pl([30,31,34]);B.panel(F2,a,z,y0-.46,y0,D);B.emis=46;words(F2,'sushi · soups',11.6,y0-.24,.25,D+.006,[240,240,240],'round',1.3);words(F2,'rice’bowls',13.05,y0-.24,.25,D+.006,[240,240,240],'round',1.1);words(F2,'gyoza',14.5,y0-.24,.25,D+.006,[240,240,240],'round',.7);B.emis=0;set(MAT.PLAIN,[52,78,88]);B.panel(F2,a,z,13.98,14.9,D+.01);pl([34,38,42]);for(let i=0;i<=3;i++){const s=a+(z-a)*i/3;B.box(F2,Math.max(a,s-.04),Math.min(z,s+.04),13.98,y0-.46,D,D+.08,'flr')}B.box(F2,a,z,14.86,14.94,D,D+.09,'ftb');
    // the lit yellow doors below
    const gd=gg(13);pl([24,25,27]);B.panel(F2,a,11.9,gd,13.72,D-.2);B.emis=70;pl([220,190,70]);B.panel(F2,11.9,z,gd,13.72,D-.5);B.emis=0;pl([150,152,148],12);for(const s of[11.9,12.5,13.25,14,z-.08])B.box(F2,s,s+.07,gd,13.72,D-.5,D-.4,'flr');B.box(F2,11.9,z,13.1,13.18,D-.5,D-.4,'ftb')}
  // names: the dark word and the pink line under it, on both sides; the same in white on the glass with the butterfly
  const logo=(F,c,h,k,d,e)=>{at(F,c);B.emis=e?60:0;words(F,'itsu',c,h,.92*k,d,e?[246,246,244]:[10,20,24],'round');words(F,'eat beautiful',c+.04,h-.46*k,.25*k,d,[200,30,100],'round');B.emis=0};
  logo(F1,2.45,17.14,.92,.05);logo(F2,8.0,17.14,.92,.05);logo(F1,2.75,14.72,.8,D+.1,1);
  {const c=2.12,h=14.95,d=D+.1;at(F1,c);B.emis=40;const wing=(p,q)=>{pl(q);T.slab(F1,p.map(([a,b])=>[c+a*.5,h+b*.5]),d,d+.012,{edge:false})};wing([[0,0],[-.22,.16],[-.42,.44],[-.5,.72],[-.44,.9],[-.3,.94],[-.14,.8],[-.03,.5]],[232,222,104]);wing([[0,0],[-.2,-.13],[-.52,-.15],[-.84,-.04],[-.9,.06],[-.72,.12],[-.34,.14]],[204,206,84]);wing([[.01,.04],[.02,.42],[.14,.66],[.34,.78],[.44,.72],[.34,.46],[.16,.18]],[224,92,146]);B.emis=0}
  // the big pink poster inside the corner window
  at(F2,2.2);pl([206,30,110]);B.emis=30;B.panel(F2,1.9,2.9,13.6,15.1,D+.1);words(F2,'health. wealth.',2.4,14.75,.17,D+.11,WHITE,'round',.85);words(F2,'happiness.',2.4,14.5,.17,D+.11,WHITE,'round',.7);words(F2,'£4.99',2.4,14.05,.36,D+.11,WHITE,'heavy',.8);B.emis=0;
  // the yellow end and the hanging blade, then the burger bar's black front
  at(F2,15.7);pl([240,206,40]);B.emis=20;B.box(F2,15.35,F2.L,y0,y1,-.3,.02,'ft');{const p=F2.at(15.55,.55),F=fr(F2.at(15.55,.12),F2.at(15.55,.9)),f=fr(F2.at(15.55,.9),F2.at(15.55,.12));for(const q of[F,f]){pl([236,196,44]);B.emis=30;B.box(q,0,q.L,15.75,16.45,0,.04,'flrtb');words(q,'itsu',q.L/2,16.13,.34,.045,[40,40,44],'round')}B.emis=0}
  set(MAT.PLAIN,[30,32,33]);B.box(F2,15.35,F2.L,gg(15.5),y0,D-.1,0,'f');at(F3,1.5);for(const F of[F3,F4]){pl([32,38,35]);B.panel(F,0,F.L,10.2,y1+.15,0);pl([24,26,26]);B.box(F,0,F.L,y1+.15,y1+.22,-.3,.03,'ftb')}
  const arch=(F,c,h,H,d)=>{pl([250,190,24]);B.emis=70;const w=H*.27;for(const s of[-1,1])T.slab(F,(()=>{const o=[],i=[],n=low?5:10;for(let k=0;k<=n;k++){const t=k/n*PI,x=Math.cos(t),y=Math.sin(t);o.push([c+s*w*.95+x*w*1.13,h+Math.pow(y,.62)*H]);i.push([c+s*w*.95+x*w*.66,h+Math.pow(y,.62)*H*.9])}return[...o,...i.reverse()]})(),d,d+.03,{edge:false});B.emis=0};
  B.emis=70;words(F3,'McDonald’s',F3.L/2,17.2,.62,.04,[246,246,244],'heavy',3.3);B.emis=0;arch(F3,2.2,14.95,.85,.03);pl([236,238,236]);B.emis=30;T.slab(F3,[[.35,15.35],[.75,15.72],[.75,15.5],[1.3,15.5],[1.3,15.2],[.75,15.2],[.75,14.98]],.0,.02,{edge:false});B.emis=0;pl([120,118,140]);B.panel(F3,.3,F3.L-.2,13.9,14.6,.02);B.emis=120;words(F3,'GO',.9,13.3,.55,.03,[250,120,30],'round',.8);words(F3,'FALAFEL',2.2,13.22,.36,.03,[60,200,90],'round',1.5);B.emis=0;pl([22,24,24]);B.panel(F3,.3,F3.L-.3,raw(...F3.at(1,.2))-.2,12.85,.015);
  {const q=fr(F4.at(.25,.05),F4.at(.25,.8)),f=fr(q.p[1],q.p[0]);for(const e of[q,f]){at(e,.3);pl([30,38,34]);B.box(e,0,e.L,14.9,15.65,0,.05,'flrtb');arch(e,e.L/2,15.0,.52,.055)}}
  {const b=[-133.95,-135.66],c=[-134,-138.6];for(const F of[fr([-127.6,-129.6],b),fr(b,c)]){const L=F.L,m=L>4?L-1.5:L/2;at(F,L/2);pl([176,22,32]);B.emis=14;B.box(F,0,L+.1,13.75,14.5,0,.16,'flrtb');B.emis=80;words(F,'FIVE',m,14.29,.5,.17,WHITE,'heavy',1.15);words(F,'GUYS',m,13.95,.5,.17,WHITE,'heavy',1.15);B.emis=0;pl([26,26,28]);B.panel(F,.05,L-.05,10.0,13.75,.05);if(L>4){B.emis=30;pl([190,170,140]);B.panel(F,1,3.4,11.6,13.2,.07);B.emis=0}}}
  for(const F of[F0,F1,F2,F3,F4])post(F.at(0,-.1),F.at(F.L,-.1));at(F0,2);{const a=.2,z=F0.L-.4;shop(F0,a,z,13.0,{n:3,band:[['asian salads · sushi',2.4,2.6]]})}
  // ---- the tower: pale concrete panels, windows in pairs, standing out over the ground floor on a deep dark soffit
  const TW=[{p:[[-142.6,-123.05],[-137.61,-119.29],[-148.96,-105.51],[-152.91,-108.95],[-151.4,-111.8]],open:[2,3,4],top:37.3,b:20.35},{p:[[-140.2,-121.3],[-137.61,-119.29],[-148.96,-105.51],[-150.9,-107.2]],open:[2,3],top:40.5,b:37.3},{p:[[-142.6,-123.05],[-138.1,-126.9],[-131.2,-120.9],[-137.7,-113.2],[-141,-118]],open:[0,1],top:43.2,b:17.6}];
  for(const t of TW){const n=t.p.length,b0=t.b;for(let i=0;i<n;i++){const a=t.p[i],b=t.p[(i+1)%n],F=fr(a,b),L=F.L,o=t.open.includes(i);at(F,L/2);const con=()=>set(MAT.CONCRETE,G);con();if(!o){B.panel(F,0,L,b0,t.top+.9);continue}
      // recess between the shop roof and the soffit
      const u0=-3;con();if(b0===20.35){B.panel(F,u0,L-u0,y1+1.35,b0,u0,.75);pl([46,50,54]);B.panel(F,u0,L-u0,y1,y1+1.35,u0);if(!low){pl([120,122,120]);for(let s=0;s<L;s+=1.1)B.box(F,s,s+.05,y1,y1+1.35,u0,u0+.05,'flr');B.emis=170;pl([255,236,190]);for(let s=1.5;s<L;s+=3.3)B.box(F,s,s+.5,y1+1.0,y1+1.12,u0,u0+.03,'f');B.emis=0}}con();const fl=Math.floor((t.top-b0-1)/3.25),W=2.2,O=[];if(L>3.5&&b0<30)for(let f=0;f<fl;f++)for(let k=0;k*W+3.6<L;k++)O.push(op(L-3-k*W,1.15,b0+1.35+f*3.25,b0+2.95+f*3.25));const wl=b0===17.6?1:0;if(wl)for(const q of O){q.a+=.1;q.z+=.1}
      if(low)B.panel(F,0,L,b0,t.top+.9);else wall(F,0,L,b0,t.top+.9,O);for(const q of O){if(!low){con();jamb(F,q,-.22,0)}pane(F,q,low?.02:-.2,0,[206,208,206]);}
      if(!low){at(F,L/2,'hi');set(MAT.CONCRETE,G.map(v=>v*.62));for(let f=0;f<=fl;f++)B.panel(F,0,L,b0+.98+f*3.25,b0+1.0+f*3.25,.004);for(let k=0;k*W+2<L;k++)B.panel(F,L-1.9-k*W-.01,L-1.9-k*W+.01,b0,t.top,.004);at(F,L/2)}set(MAT.CONCRETE,G);B.box(F,0,L,t.top+.9,t.top+1.0,-.35,.05,'ftb')}
    sel(...t.p[0],'base');set(MAT.LEAD,[118,118,116]);B.poly(t.p,[],t.top,1,ctx.triF);set(MAT.CONCRETE,[120,114,104]);if(b0===20.35)B.poly(t.p,[],b0,-1,ctx.triF,{ao:.55})}
}
