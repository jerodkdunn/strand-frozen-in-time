// London Bridge (1967-72; Lord Holford, Mott Hay & Anderson): three shallow spans of post-tensioned concrete boxes on two granite-faced piers. Granite panels and a polished steel rail for parapets, steel guards along the kerbs, tall twin-armed lamps down the middle.
// Line, levels and the curve of the underside are measured (survey/landmark_scans, london_bridge); the north side span is the south one mirrored, as built.
import{MAT,Frame,rng}from'./builder.js?v=89e9b3a4';import{sign}from'./facade.js?v=89e9b3a4';import{BR,kit,level,clearBridge,fenceWalk,mix,clamp}from'./lm_bridge_kit.js?v=89e9b3a4';
const b=BR['London Bridge'],W=b.W,OUT=16.05,FAC=15.1,AB=132.6,PIER=[-51.8,51.8],PT=1.25;
// underside, metres above the sea, against distance from mid river
const MAIN=[[0,12.55],[5,12.6],[10,12.52],[15,12.33],[20,12.02],[25,11.61],[30,11.08],[35,10.45],[40,9.72],[45,8.95],[50.4,8.62]],SIDE=[[53.2,8.62],[57,8.86],[62,9.23],[67,9.55],[72,9.85],[77,10.11],[82,10.33],[87,10.52],[92,10.67],[97,10.79],[102,10.87],[107,10.92],[112,10.93],[117,10.91],[122,10.85],[127,10.75],[132.6,10.62]];
const tab=(T,v)=>{for(let i=1;i<T.length;i++)if(v<=T[i][0]){const a=T[i-1],c=T[i];return mix(a[1],c[1],clamp((v-a[0])/(c[0]-a[0])))}return T[T.length-1][1]},soffit=s=>{const v=Math.abs(s);return v<51.8?tab(MAIN,v):tab(SIDE,v)};
const CONC=[150,147,140],DK=[104,101,95],GRAN=[146,145,142],BLK=[40,42,44],STEEL=Object.assign([188,192,196],{mt:.7}),STONE=[158,153,143],WEED=[62,66,46];
// where the land carries the road: vaults between the abutment and Tooley Street in the south, and between the riverside path and Lower Thames Street in the north
const LAND=[[-182.5,-AB],[131,166]];
export function plan(ctx){const{D}=ctx;clearBridge(ctx,b,{river:(x,y)=>{const[s,d]=b.sd(x,y);return s>-129&&s<96&&Math.abs(d)<30}});
  // vaults under the roadway that the map draws as houses
  D.b=D.b.filter(r=>{const p=r.p,n=p.length;let x=0,y=0;for(let i=0;i<n;i+=2){x+=p[i]/50/n;y+=p[i+1]/50/n}const[s,d]=b.sd(x,y);return!(s>-200&&s<198&&Math.abs(d)<W-1)});
  const L=ctx.inst,on=p=>{const[s,d]=b.sd(p[0],p[1]);return s>-200&&s<198&&Math.abs(d)<OUT};
  // people going over in both directions: the busiest footway in the City, most of them on the east side
  const r=rng(1973),box=ctx.D.box;L.person=L.person.filter(p=>!on(p));for(let i=0;i<150;i++){const g=r()<.58?1:-1,s=(r()*2-1)*190,d=g*(10.1+r()*4.6),p=b.pt(s,d),hd=12.9+(r()<.5?0:180)+(r()-.5)*16,q=[+p[0].toFixed(2),+p[1].toFixed(2),+hd.toFixed(1),+(.93+r()*.12).toFixed(3),Math.floor(r()*5)];if(box&&(p[0]<box[0]||p[0]>=box[2]||p[1]<box[1]||p[1]>=box[3]))continue;L.person.push(q);D.lift?.(q[0],q[1]);(L.lift||=[]).push(q[0]+','+q[1])}}
export function build(ctx){const{B}=ctx,K=kit(ctx,b),{F,low,at,set,H,face,sweep,strut,rail,post}=K;B.ao=1;B.emis=0;B.flag=0;B.p2=0;B.R=null;
  const steps=(a,c,l)=>{const n=Math.max(1,Math.round((c-a)/l));return Array.from({length:n+1},(_,i)=>mix(a,c,i/n))};
  // ---- three spans
  for(const[a,c]of[[-AB,-53],[-50.6,50.6],[53,AB-1.6]]){const X=steps(a,c,low?8:4),m=(a+c)/2;at(m);B.bake=true;
    for(const g of[1,-1]){const d=g*FAC;
      // outer web, tinted board by board, and the lip it hangs from
      for(let i=0;i<X.length-1;i++){const s=[X[i],X[i+1]],k=1+((i*7919)%13-6)*.006;set(MAT.CONCRETE,CONC.map(v=>v*k));face(s.map(q=>[q,soffit(q)]),s.map(q=>[q,H(q)-.55]),d,g,[.82,.82,1,1])}
      set(MAT.CONCRETE,DK);sweep(X.map(s=>[s,H(s)-.5]),Math.min(d,g*OUT),Math.max(d,g*OUT),-1,[.6,.6,.6,.6]);
      B.bake=false;if(!low){set(MAT.PLAIN,[112,109,103]);for(let s=a+2.9;s<c-.5;s+=2.9)B.q(F,[s-.02,soffit(s)+.02,g*(FAC+.008)],[s+.02,soffit(s)+.02,g*(FAC+.008)],[s+.02,H(s)-.55,g*(FAC+.008)],[s-.02,H(s)-.55,g*(FAC+.008)],[0,0,g])}B.bake=true}
    // four boxes side by side, with the dark slots between them and the joints across
    const bw=(2*FAC-3*1.5)/4;for(let k=0;k<4;k++){const d0=-FAC+k*(bw+1.5),d1=d0+bw;set(MAT.CONCRETE,DK);sweep(X.map(s=>[s,soffit(s)]),d0,d1,-1,[.62,.62,.62,.62]);if(k<3){set(MAT.CONCRETE,[66,64,60]);const up=s=>soffit(s)+Math.min(1.1,(H(s)-1-soffit(s))*.6);sweep(X.map(s=>[s,up(s)]),d1,d1+1.5,-1,[.35,.35,.35,.35]);if(!low)for(const[e,n]of[[d1,1],[d1+1.5,-1]])face(X.map(s=>[s,soffit(s)]),X.map(s=>[s,up(s)]),e,n,[.5,.5,.3,.3])}}
    B.bake=false;if(!low){for(let s=Math.ceil(a/9.1)*9.1;s<c-1;s+=9.1)for(let k=0;k<3;k++){const d=-FAC+bw+k*(bw+1.5);set(MAT.CONCRETE,DK);B.box(F,s-.35,s+.35,soffit(s)+.03,soffit(s)+.5,d,d+1.5,'lrb')}
      set(MAT.PLAIN,[70,68,63]);for(const s of[-16.6,16.6])if(s>a&&s<c){sweep([[s-.06,soffit(s-.06)-.006],[s+.06,soffit(s+.06)-.006]],-FAC,FAC,-1,[.5,.5,.5,.5]);for(const g of[1,-1])B.q(F,[s-.06,soffit(s),g*(FAC+.012)],[s+.06,soffit(s),g*(FAC+.012)],[s+.06,H(s)-.5,g*(FAC+.012)],[s-.06,H(s)-.5,g*(FAC+.012)],[0,0,g])}}}
  // ---- piers: pale granite courses, green below the tide, the bridge's name cut near the top
  for(const p of PIER){at(p);B.bake=true;const t=1.25,e=16.5;set(MAT.ASHLAR,WEED);post(p-t-.35,p+t+.35,-4,.9,-e-.35,e+.35,'flrtk');post(p-t,p+t,.9,4.5,-e,e,'flrk');set(MAT.ASHLAR,STONE);post(p-t,p+t,4.5,8.45,-e,e,'flrtk');
    set(MAT.CONCRETE,CONC);post(p-1.2,p+1.2,8.45,H(p)-.5,-FAC-.05,FAC+.05,'flrk');
    B.bake=false;if(!low){set(MAT.PLAIN,[24,24,24]);for(let k=0;k<8;k++){const d=-14+k*4;for(const g of[1,-1])B.q(F,[p+g*(t+.01),7.75,d-.3*g*-1],[p+g*(t+.01),7.75,d+.3*g*-1],[p+g*(t+.01),8.0,d+.3*g*-1],[p+g*(t+.01),8.0,d-.3*g*-1],[g,0,0],'s')}}
    const tx=ctx.txt&&!low?ctx.txt('LONDON BRIDGE','serif'):null;if(tx)for(const g of[1,-1]){const f=new Frame(g>0?[b.pt(p+t,14.6),b.pt(p+t,9.4)]:[b.pt(p-t,-14.6),b.pt(p-t,-9.4)]);f.R=null;sign(B,f,.1,5.1,6.55,7.25,.012,tx,[96,92,84])}}
  // ---- abutments and the land arches' walls
  for(const[a,c]of LAND){const S=steps(a,c,9);for(let i=0;i<S.length-1;i++){at((S[i]+S[i+1])/2);B.bake=true;set(MAT.ASHLAR,STONE);for(const g of[1,-1])face([[S[i],-2],[S[i+1],-2]],[[S[i],H(S[i])-.5],[S[i+1],H(S[i+1])-.5]],g*FAC,g,[.7,.7,1,1])}
    for(const[s,n]of[[a,-1],[c,1]]){at(s);set(MAT.ASHLAR,STONE);B.q(F,[s,-2,-FAC],[s,-2,FAC],[s,H(s)-.5,FAC],[s,H(s)-.5,-FAC],[n,0,0],'s',[.7,.7,.9,.9])}B.bake=false}
  // over the two streets: a plain slab on beams
  for(const[a,c]of[[-197,-182.5],[166,196]]){const X=steps(a,c,7);at((a+c)/2);B.bake=true;set(MAT.CONCRETE,DK);sweep(X.map(s=>[s,H(s)-1.5]),-FAC,FAC,-1,[.5,.5,.5,.5]);set(MAT.CONCRETE,CONC);for(const g of[1,-1])face(X.map(s=>[s,H(s)-1.5]),X.map(s=>[s,H(s)-.5]),g*FAC,g);B.bake=false;if(!low){set(MAT.CONCRETE,[92,89,84]);for(let d=-FAC+1;d<FAC;d+=2.4)for(let i=0;i<X.length-1;i++)B.box(F,X[i],X[i+1],Math.min(H(X[i]),H(X[i+1]))-1.9,H(X[i])-1.45,d-.25,d+.25,'fb')}
    for(const s of[a,c]){const n=s===a?1:-1;if(s===-182.5||s===166)continue;set(MAT.ASHLAR,STONE);B.q(F,[s,2,-FAC],[s,2,FAC],[s,H(s)-.5,FAC],[s,H(s)-.5,-FAC],[n,0,0],'s',[.6,.6,.8,.8])}}
  // ---- parapets: granite panels between black posts, a broad polished steel rail over them
  const P0=-197,P1=196,N=Math.round((P1-P0)/2.3),pw=(P1-P0)/N,bl=low?8:4;
  for(const g of[1,-1]){const f=(x,y)=>[g*x,y];for(let i=0;i<N;i+=bl){const a=P0+i*pw,c=P0+Math.min(N,i+bl)*pw,S=steps(a,c,low?20:4.7);at((a+c)/2);B.bake=true;set(MAT.GRANITE,GRAN);
      rail([f(FAC,-.5),f(OUT,-.5),f(OUT,-.32)],S);rail([f(OUT-.06,-.32),f(OUT-.06,1.0),f(W,1.0),f(W,0)],S);B.bake=false;
      set(MAT.PLAIN,STEEL);rail(low?[f(OUT,1.12),f(OUT,PT),f(W-.12,PT),f(W-.12,1.12)]:[f(W-.08,1.1),f(OUT-.02,1.1),f(OUT+.04,1.14),f(OUT+.02,1.22),f(OUT-.1,PT+.02),f(W+.05,PT+.02),f(W-.1,PT-.04),f(W-.12,1.15),f(W-.08,1.1)],S);
      set(MAT.PLAIN,BLK);for(let j=i;j<Math.min(N,i+bl);j++){const s=P0+j*pw,y=H(s);if(low&&j%2)continue;const lo=Math.min(g*(OUT-.05),g*(W-.03)),hi=Math.max(g*(OUT-.05),g*(W-.03));post(s-.05,s+.05,y-.3,y+1.12,lo,hi,'flrk')}}
    // the arms of the City and of Southwark stand over each pier; drawn as the bronze shield alone
    if(!low)for(const p of PIER){at(p);set(MAT.PLAIN,[74,76,70]);const y=H(p);B.box(F,p-.42,p+.42,y+.05,y+.95,Math.min(g*OUT,g*(OUT+.09)),Math.max(g*OUT,g*(OUT+.09)),g>0?'flrtb':'lrtb');if(g<0)B.q(F,[p-.42,y+.05,-OUT-.09],[p+.42,y+.05,-OUT-.09],[p+.42,y+.95,-OUT-.09],[p-.42,y+.95,-OUT-.09],[0,0,-1])}
    // red lifebelts in their housings on the footway side
    if(!low)for(const s of[-96,-30,38,104]){at(s);const y=H(s);set(MAT.PLAIN,[176,34,30]);const d=g*(W-.1);B.box(F,s-.38,s+.38,y+.35,y+1.02,Math.min(d,g*W),Math.max(d,g*W),'flrtb');B.q(F,[s-.38,y+.35,Math.min(d,g*W)],[s+.38,y+.35,Math.min(d,g*W)],[s+.38,y+1.02,Math.min(d,g*W)],[s-.38,y+1.02,Math.min(d,g*W)],[0,0,-1])}}
  // ---- guards along the kerbs and the reserve down the middle
  const G0=-176,G1=150;for(const g of[1,-1])for(let a=G0;a<G1;a+=18){const c=Math.min(G1,a+18),S=steps(a,c,low?18:4.5),f=(x,y)=>[g*x,y];at((a+c)/2);set(MAT.CONCRETE,[142,139,131]);rail([f(9.28,0),f(9.28,.16),f(8.82,.16),f(8.72,-.11)].reverse(),S);
      set(MAT.PLAIN,[150,154,156]);rail(low?[f(8.94,.66),f(8.94,.88),f(9.1,.88),f(9.1,.66)]:[f(8.96,.62),f(8.92,.66),f(8.92,.86),f(8.96,.9),f(9.1,.9),f(9.1,.62),f(8.96,.62)],S);set(MAT.PLAIN,[66,70,72]);for(let s=a+(low?1.8:.9);s<c;s+=low?3.6:1.8){const y=H(s);post(s-.06,s+.06,y+.14,y+.64,Math.min(g*8.98,g*9.12),Math.max(g*8.98,g*9.12),'flrk')}}
  for(let a=-186;a<178;a+=14){const c=Math.min(178,a+14),S=steps(a,c,low?14:4.7);at((a+c)/2);B.bake=true;set(MAT.GRANITE,[150,140,120]);rail([[.68,-.11],[.66,.05],[.42,.06]],S);rail([[-.68,-.11],[-.66,.05],[-.42,.06]],S);set(MAT.CONCRETE,[138,138,134]);rail([[.42,.06],[-.42,.06]],S);B.bake=false}
  // ---- tall lamps with two arms, one post every 36 metres down the middle
  for(let s=-162;s<175;s+=36){const[x,z]=b.pt(s,0),y=H(s),n=low?5:8;at(s);set(MAT.PLAIN,[38,42,44]);B.lathe(x,z,[[.2,y],[.2,y+.06],[.13,y+.1],[.13,y+1.5],[.095,y+1.56],[.07,y+9.3],[0,y+9.3]],n);
    for(const g of[1,-1]){const q=[[0,8.9],[.35,9.35],[1.0,9.62],[2.1,9.85]];for(let i=0;i<3;i++)strut([s,y+q[i][1],g*q[i][0]],[s,y+q[i+1][1],g*q[i+1][0]],.075,1);const d=g*2.5,hd=(w,h0,h1)=>post(s-w*.45,s+w*.45,y+h0,y+h1,d-w,d+w,'flrtbk');hd(.46,9.78,9.92);if(!low)hd(.36,9.92,10);ctx.glow?.push([...b.pt(s,d),y+9.76,1])}
    ctx.colliders?.push([x,z,.25])}
  const C=ctx.colliders;if(C)for(const[s,d]of[[-AB,1],[131,-1],[-182.5,-1],[166,1]])C.push(['w',...b.pt(s,-FAC),...b.pt(s,FAC),-1e9,H(s)-1.5]);
  fenceWalk(ctx,b,W-.15)}
