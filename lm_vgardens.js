// The statues of Whitehall Gardens and the lawn east of the Ministry of Defence: General Gordon, Lord Portal, the Iraq and Afghanistan Memorial, Sir Bartle Frere, and the true stonework under the Chindits' chinthe, Lord Trenchard and the Fleet Air Arm.
// Places and sizes were solved together with the cameras of fifteen street photographs. In each local frame x runs north, -y looks at the river, h is up from the ground beside the stone.
// Nothing here carries baked light: every piece is drawn with B.bake off.
import{MAT}from'./builder.js?v=1696f85c';import{Kit,rect,inset,ngon,add}from'./lm_hydecorner_kit.js?v=1696f85c';import{Face}from'./lm_korea_relief.js?v=1696f85c';
const D2=Math.PI/180,P=MAT.PLAIN,frame=(x,y,t,z,r)=>({x,y,t,z,r});
export const AT={gordon:frame(-83.71,-586.80,9.61,4.70,2.5),portal:frame(-77.76,-622.09,11.14,4.81,3.5),fleet:frame(-93.9,-635.05,9.3,4.80,1.1),trenchard:frame(-92.30,-699.89,11.45,4.68,3.1),gulf:frame(-113.42,-707.06,9.0,4.62,2.4),chindit:frame(-96.44,-722.07,9.19,4.73,3.2),frere:frame(-53.90,-455.74,8.0,5.53,2.9)};
const BRZ=[[.046,.048,.042,.40],[.085,.105,.090,.45],0,170],DARK=[[.034,.035,.036,.40],[.060,.068,.066,.4],0,190],BROWN=[[.060,.042,.028,.38],[.085,.066,.046,.4],0,210];
const hash=x=>{const f=Math.sin(x*12.9898)*43758.5453;return f-Math.floor(f)},un=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
// the paved court Gordon stands in: from the road to the cross path, between two kerbs
const COURT=[[-85.8,-573.2],[-78.0,-575.2],[-81.75,-599.0],[-89.6,-598.2]];
const inside=(x,y,Q,e=0)=>{let s=-1e9;for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);s=Math.max(s,((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/l)}return s<e};
const site=(x,y,e=0)=>Object.values(AT).some(o=>Math.hypot(x-o.x,y-o.y)<o.r+e)||inside(x,y,COURT,e-.3);
export function plan(ctx){const{D}=ctx,I=ctx.inst||{};
  if(D?.pt?.tree){const k=D.pt.tree.map(t=>!site(t[0],t[1],.5));D.th=D.th?.length===k.length?D.th.filter((_,i)=>k[i]):D.th;D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  const clear=p=>!Object.values(AT).some(o=>Math.hypot(p[0]-o.x,p[1]-o.y)<o.r+.2);
  for(const q of['person','lamp','bench','bin','bollard','pigeon'])if(Array.isArray(I[q]))I[q]=I[q].filter(clear);for(const q of['bench','lamp'])if(D?.pt?.[q])D.pt[q]=D.pt[q].filter(clear)}
const start=(ctx,o,m,c)=>{const B=ctx.B,K=new Kit(ctx,[o.x,o.y],[Math.sin(o.t*D2),Math.cos(o.t*D2)],o.z);B.sel(o.x,o.y,'hero');B.bake=false;B.flag=0;B.ao=1;B.emis=0;K.mat(m,c);return K};
const put=(ctx,o,k,h,s,look,x=0,y=0,turn=0)=>{const c=Math.cos(o.t*D2),n=Math.sin(o.t*D2);ctx.statues.push({k,fig:1,x:o.x+n*x-c*y,y:o.y+c*x+n*y,h:o.z+h,hd:90+o.t+turn,s,look})};
const rise=(K,O,o={})=>{for(let i=0;i<O.length-1;i++)K.loft(O[i][0],O[i][1],O[i+1][0],O[i+1][1],{top:0,ao:O[i][2]??.9,...o})};
// four faces of a square stone: -y river, x north, y west, -x south; k picks the side
const SIDE=[[[1,0,0],[0,-1]],[[0,1,0],[1,0]],[[-1,0,0],[0,1]],[[0,-1,0],[-1,0]]];
const side=(K,k,d,h,up=[0,0,1])=>new Face(K,[SIDE[k][1][0]*d,SIDE[k][1][1]*d,h],SIDE[k][0],up);
// ---------------------------------------------------------------- General Gordon
// a square plan whose faces swell between plain corners, each arc cut from n chords
const bow=(w,b,n,c=.64)=>{const Q=[];for(let k=0;k<4;k++){const[R,N]=SIDE[k],p=(u,d)=>Q.push([R[0]*u+N[0]*(w+d),R[1]*u+N[1]*(w+d)]);p(-w,0);for(let i=0;i<=n;i++){const t=i/n*2-1;p(t*c*w,b*(1-t*t))}}return Q};
// the same plan drawn up a profile [half width, height, swell, shade]: smooth round each swelling face, crisp at every moulding
const sweep=(K,L,n,c=.64)=>{let l0=0;const B=K.B;for(let i=0;i<L.length-1;i++){const[w0,z0,b0,a0=.9]=L[i],[w1,z1,b1]=L[i+1],l1=l0+Math.hypot(z1-z0,w1-w0);for(let k=0;k<4;k++){const[R,N]=SIDE[k],arc=[];for(let j=0;j<=n;j++)arc.push((j/n*2-1)*c);
  for(const[T,g]of[[[-1,-c],0],[arc,1],[[c,1],0]]){const row=T.map(t=>{const e=g?1-(t/c)**2:0,sl=g?-2*(b0+b1)/2*(t/c)/(c*(w0+w1)/2):0,h=un([N[0]-R[0]*sl,N[1]-R[1]*sl]),dd=w1+b1*e-w0-b0*e,dz=z1-z0,nn=un([h[0]*dz,h[1]*dz,-dd]),p=(w,b,z)=>[R[0]*t*w+N[0]*(w+b*e),R[1]*t*w+N[1]*(w+b*e),z];return[K.v(p(w0,b0,z0),nn,t*.6+k*1.7,l0,a0),K.v(p(w1,b1,z1),nn,t*.6+k*1.7,l1,1)]});for(let j=0;j<row.length-1;j++){B.tri(row[j][0],row[j+1][0],row[j+1][1]);B.tri(row[j][0],row[j+1][1],row[j][1])}}}l0=l1}};
function gordon(ctx){const{B}=ctx,low=B.low,o=AT.gordon,K=start(ctx,o,MAT.GRANITE,[196,190,180]),n=low?4:12,GR=[196,190,180];
  // the platform: a rim of long blocks round an inner slab
  const d=1.71,b=.312;K.mat(MAT.GRANITE,[178,172,160]);K.loft(rect(-d,d,-d,d),-.35,rect(-d,d,-d,d),b-.012,{top:0,ao:.72});K.loft(rect(-d,d,-d,d),b-.012,rect(-d+.012,d-.012,-d+.012,d-.012),b,{top:0});
  {const q=d-.012,i=1.28;for(const s of[[-q,q,-q,-i],[-q,q,i,q],[-q,-i,-i,i],[i,q,-i,i]])K.flat(rect(...s),b);K.mat(MAT.GRANITE,[160,155,145]);K.flat(rect(-i,i,-i,i),b-.004);K.mat(MAT.GRANITE,GR);K.flat(rect(-i+.014,i-.014,-i+.014,i-.014),b,1,.97);
    for(let k=0;k<4;k++){const F=side(K,k,d,0);for(const x of[-.98,.02,1.02])F.joint([x,.0],[x,b-.01],.016,[92,88,80]);const T=new Face(K,[SIDE[k][1][0]*1.49,SIDE[k][1][1]*1.49,b],SIDE[k][0],[-SIDE[k][1][0],-SIDE[k][1][1],0]);for(const x of[-.80,.30,1.15])T.joint([x,-.20],[x+.02,.20],.010,[120,115,105])}}
  K.mat(MAT.GRANITE,GR);
  const L=[[.808,b,.06],[.812,.655,.06],[.800,.668,.06],[.785,.690,.06],[.778,.707,.06],[.795,.715,.06],[.802,.735,.06],[.790,.762,.06],[.745,.820,.06],[.690,.868,.05],[.655,.898,.05],[.650,.910,.05],[.664,.922,.05],[.660,.945,.05],[.632,.958,.05],[.628,.990,.04],[.596,1.022,.03],[.570,1.040,.02]];
  sweep(K,L.map(([w,z,e],i)=>[w,z,e,i?.92:.7]),n);
  // the die, with a panel sunk in each face
  const z0=1.040,z1=2.395,w0=.566,w1=.560,pw=.418,p0=1.056,p1=2.372,W=z=>w0+(w1-w0)*(z-z0)/(z1-z0);
  for(let k=0;k<4;k++){const[R,N]=SIDE[k],q=(u,z,e=0)=>[R[0]*u+N[0]*(W(z)-e),R[1]*u+N[1]*(W(z)-e),z],f=(a,ao=1,nn)=>K.face(a,ao,nn),nn=[N[0],N[1],0],dp=k%2?.13:.022;
    f([q(-W(z0),z0),q(-pw,z0),q(-pw,z1),q(-W(z1),z1)],[.85,.85,1,1],nn);f([q(pw,z0),q(W(z0),z0),q(W(z1),z1),q(pw,z1)],[.85,.85,1,1],nn);f([q(-pw,z0),q(pw,z0),q(pw,p0),q(-pw,p0)],.85,nn);f([q(-pw,p1),q(pw,p1),q(pw,z1),q(-pw,z1)],1,nn);
    f([q(-pw,p0),q(-pw,p0,dp),q(-pw,p1,dp),q(-pw,p1)],.6,R);f([q(pw,p0,dp),q(pw,p0),q(pw,p1),q(pw,p1,dp)],.6,R.map(v=>-v));f([q(pw,p1,dp),q(pw,p1),q(-pw,p1),q(-pw,p1,dp)],.5,[0,0,-1]);f([q(-pw,p0,dp),q(-pw,p0),q(pw,p0),q(pw,p0,dp)],.8,[0,0,1]);
    if(k%2){K.mat(P,[24,24,24]);f([q(-pw,p0,dp),q(pw,p0,dp),q(pw,p1,dp),q(-pw,p1,dp)],.8,nn);K.mat(MAT.GRANITE,GR)}else{f([q(-pw,p0,dp),q(pw,p0,dp),q(pw,p1,dp),q(-pw,p1,dp)],.92,nn);
      if(!k){const F=side(K,k,W(1.7)-dp,0);[['CHARLES·G·GORDON',2.16,.062,.70],['MAJOR·GENERAL',2.00,.050,.52],['ROYAL·ENGINEERS',1.87,.050,.58],['KILLED',1.68,.050,.22],['AT·KHARTOUM',1.55,.050,.46],['XXVI·JANUARY',1.42,.050,.48],['MDCCCLXXXV',1.29,.050,.44]].forEach(([t,v,c,w])=>F.cut(t,0,v,c,w,'serif',[104,100,92],[214,209,198]))}}}
  // necking, lettered frieze, and the cavetto that swings out under the corona
  const C=[[.560,2.395,.02],[.592,2.400,.05],[.596,2.418,.05],[.580,2.440,.05],[.577,2.445,.05],[.577,2.592,.05],[.594,2.600,.05],[.600,2.618,.06]],V=[[.600,2.618,.06],[.632,2.668,.07],[.690,2.722,.08],[.752,2.772,.09],[.800,2.815,.10]],T=[[.800,2.815,.10],[.822,2.822,.10],[.826,2.842,.10],[.808,2.850,.10],[.812,2.876,.10],[.848,2.884,.10],[.858,2.930,.10],[.852,2.942,.10],[.690,2.972,.09],[.655,2.985,.07],[.645,3.050,.06]];
  for(const Q of[C,V,T])sweep(K,Q.map(([w,z,e])=>[w,z,e,.88]),n);K.mat(MAT.GRANITE,GR);K.flat(bow(.645,.06,n),3.050);
  for(const k of[1,3]){const F=side(K,k,.577+.052,2.515);F.cut(k===1?'CHARITY·JUSTICE':'FORTITVDE·FAITH',0,0,.088,.84,'serif',[138,130,116],[206,199,186])}
  if(!low)for(let k=0;k<4;k++)vines(K,k,V,k===3?['QUINSAN','SOOCHOW']:null);
  // corner blocks, and the round drum of the cap stepping up to the bronze
  for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const s=.49,a=.16/2;K.loft(rect(x*s-a,x*s+a,y*s-a,y*s+a),3.05,rect(x*s-a+.008,x*s+a-.008,y*s-a+.008,y*s+a-.008),3.145,{ao:.8})}
  const G=[172,160,138];K.mat(MAT.GRANITE,G);const H=(w,b=.09)=>bow(w,b,n,.72);sweep(K,[[.470,3.05],[.470,3.225],[.500,3.238],[.505,3.262],[.478,3.276],[.474,3.330],[.486,3.342],[.508,3.372],[.512,3.395],[.540,3.402],[.540,3.455]].map(([w,z],i)=>[w,z,.09,i?.85:.6]),n,.72);K.flat(H(.540),3.455);
  K.mat(P,[40,41,38]);sweep(K,[[.520,3.450],[.520,3.548],[.530,3.556],[.530,3.572],[.518,3.580],[.505,3.592],[.400,3.660],[.280,3.692]].map(([w,z])=>[w,z,.075]),n,.72);K.flat(H(.280,.075),3.692);
  side(K,3,.445+.072,3.632,[.84,0,.545]).text('HAMO THORNYCROFT SC',-.02,0,.040,[74,74,68],.54,'serif',.004);
  put(ctx,o,'vg_gordon',3.700,1.72,DARK,0,.14);for(let k=0;k<4;k++)put(ctx,o,'vg_swag',3.05,1,DARK,0,0,-90*k);
  put(ctx,o,'vg_faith',p0,1,BRZ,-(W(1.7)-.125),0,90);put(ctx,o,'vg_justice',p0,1,DARK,W(1.7)-.125,0,-90);
  K.wall(rect(-d,d,-d,d),b+.5);court(ctx)}
// running scrolls of acanthus carved on the hollow of the cornice: v goes up the curve, u along the swelling face
function vines(K,k,V,words){const[R,N]=SIDE[k],S=(u,v,e)=>{const t=Math.max(0,Math.min(.9999,v))*(V.length-1),i=Math.floor(t),f=t-i,m=j=>V[i][j]*(1-f)+V[i+1][j]*f,w=m(0),c=.64*w,x=u*w,b=Math.abs(x)<c?m(2)*(1-(x/c)**2):0,a=V[i+1][1]-V[i][1],g=V[i+1][0]-V[i][0],l=Math.hypot(a,g);return[R[0]*x+N[0]*(w+b+e*a/l),R[1]*x+N[1]*(w+b+e*a/l),m(1)-e*g/l]};
  const B=K.B,c=B.c,ridge=(Q,w,h)=>{const n=Q.length,A=Q.map((p,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(n-1,i+1)],x=(b[0]-a[0])*.7,y=(b[1]-a[1])*.27,l=Math.hypot(x,y)||1,t=i/(n-1),q=w*(1-.55*t),nx=-y/l*q/.7,ny=x/l*q/.27;return[S(p[0]+nx,p[1]+ny,.001),S(p[0],p[1],h),S(p[0]-nx,p[1]-ny,.001)]});for(let i=0;i<n-1;i++){const a=A[i],b=A[i+1];K.face([a[1],b[1],b[0],a[0]],[1,1,.55,.55]);K.face([a[2],b[2],b[1],a[1]],[.55,.55,1,1])}};
  // two ribbons among the leaves with the names of Gordon's Chinese campaign, read in the photograph of the south face
  if(words)words.forEach((w,i)=>{const X=i?.165:-.165,at=t=>[X+(t-.5)*.31,.50+(t-.5)*.84-.05*Math.sin(t*6.283)],q=(t,e,h)=>{const[a,b]=at(t),[x,y]=at(t+.01),dx=(x-a)*.7,dy=(y-b)*.27,l=Math.hypot(dx,dy);return S(a-dy/l*e/.7,b+dx/l*e/.27,h)},m=8;
    for(let j=0;j<m;j++){const a=j/m,b=(j+1)/m;K.face([q(a,-.036,.012),q(b,-.036,.012),q(b,.036,.012),q(a,.036,.012)]);for(const g of[-1,1]){const A=q(a,.036*g,.012),C=q(b,.036*g,.012),D=q(b,.040*g,0),E=q(a,.040*g,0);K.face(g>0?[A,C,D,E]:[E,D,C,A],[1,1,.6,.6])}}
    [...w].forEach((c,j)=>{const t=.10+.80*(j+.5)/w.length,p=q(t,0,.0145),a=q(t-.03,0,.0145),b=q(t+.03,0,.0145),u=q(t,.03,.0145);K.text(c,p,un(b.map((v,i)=>v-a[i])),un(u.map((v,i)=>v-p[i])),.066,[120,110,92])})});
  for(let j=-2;j<=2;j++){if(words&&!j)continue;const s=j%2?1:-1,cx=j*.345,cy=.5+.04*s,g=j<0?-1:1,Q=[];for(let i=0;i<=13;i++){const t=i/13,r=.36*(1-.80*t),a=(2.55-t*8.2)*s;Q.push([cx+g*Math.cos(a)*r*.44,cy+Math.sin(a)*r*1.12])}ridge(Q,.016,.016);
    for(const[a,r,l]of[[.6,.30,.30],[2.0,.26,.26],[3.7,.30,.28],[5.0,.26,.24]]){const e=[];for(let i=0;i<=3;i++){const t=i/3,q=a*s+t*.9;e.push([cx+g*Math.cos(q)*(r+l*t*.55)*.44,cy+Math.sin(q)*(r+l*t*.35)*1.12])}ridge(e.map(([x,y])=>[x,Math.max(.03,Math.min(.97,y))]),.020,.013)}}
  for(const j of words?[-1.5,1.5]:[-1.5,-.5,.5,1.5]){const s=Math.round(j+.5)%2?1:-1;ridge([0,1,2,3,4].map(i=>[j*.345+(i/4-.5)*.34*(j<0?-1:1),.5+s*(.40-.80*i/4)]),.014,.014)}B.c=c}
// York paving laid over the turf, course by course across the court, with granite kerbs along both sides
function court(ctx){const{B}=ctx,low=B.low,[A,E,F,W]=COURT,m=low?10:26,n=low?4:9,at=(s,t)=>{const a=[A[0]+(W[0]-A[0])*t,A[1]+(W[1]-A[1])*t],b=[E[0]+(F[0]-E[0])*t,E[1]+(F[1]-E[1])*t];return[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s]},Z=p=>ctx.GH(p[0],p[1]);B.sel(-83.7,-586,'hi');B.bake=false;B.flag=0;B.m=MAT.YORK;B.c=[186,164,134];
  const v=(s,t,e)=>{const p=at(s,t);return B.v(p[0],p[1],Z(p)+e,0,0,1,p[0],p[1],1/2048,1/2048,1)},G=[];
  for(let j=0;j<=m;j++){G.push([]);for(let i=0;i<=n;i++)G[j].push(v(i/n,j/m,.03))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=G[j][i],b=G[j][i+1],c=G[j+1][i+1],d=G[j+1][i];B.tri(a,d,c);B.tri(a,c,b)}
  B.m=MAT.GRANITE;B.c=[170,166,158];const K=new Kit(ctx,[0,0],[1,0],0),q=low?4:10;for(const s of[0,1])for(let j=0;j<q;j++){const a=at(s,(j+.0015)/q),b=at(s,(j+.9985)/q),z0=Z(a),z1=Z(b),d=un([b[0]-a[0],b[1]-a[1]]),N=[-d[1],d[0]],h=s?.10:.14,w=.10,c=(p,z,e,t)=>[p[0]+N[0]*e,p[1]+N[1]*e,z+t];for(const e of[-1,1]){const S=[c(a,z0,w*e,-.1),c(b,z1,w*e,-.1),c(b,z1,w*e,h),c(a,z0,w*e,h)];K.face(e<0?S:S.reverse(),e<0?[.7,.7,1,1]:[1,1,.7,.7],[N[0]*e,N[1]*e,0])}K.face([c(a,z0,-w,h),c(b,z1,-w,h),c(b,z1,w,h),c(a,z0,w,h)],1,[0,0,1]);if(j===0||j===q-1){const p=j?b:a,z=j?z1:z0;K.face([c(p,z,-w,-.1),c(p,z,w,-.1),c(p,z,w,h),c(p,z,-w,h)],.9,j?[d[0],d[1],0]:[-d[0],-d[1],0])}}}
// ---------------------------------------------------------------- Lord Portal
function portal(ctx){const{B}=ctx,low=B.low,o=AT.portal,K=start(ctx,o,P,[132,129,119]),S=(x0,x1,y0,y1,h0,h1)=>{const b=.012,A=rect(x0,x1,y0,y1);K.loft(A,h0,A,h1-b,{top:0,ao:.72});K.loft(A,h1-b,inset(A,b),h1)};
  S(-2.52,2.52,-2.75,1.90,-.35,.050);K.mat(P,[124,122,112]);S(-1.44,1.40,-1.95,1.80,.0,.205);
  for(let i=-2;i<3;i++){const F=side(K,1,1.40,0);F.joint([i*.78+.05,.055],[i*.78+.05,.195],.012,[96,96,90])}
  const T=new Face(K,[0,-.07,.205],[1,0,0],[0,1,0]);if(!low)for(const[a,b]of[[[-1.4,-.95],[1.36,-.95]],[[-.35,-1.84],[-.35,-.95]],[[.62,-1.84],[.62,-.95]],[[.85,.86],[.85,1.82]]])T.joint(a,b,.010,[112,112,106]);
  // the block: river, north and south faces rubbed smooth, the back left as it came from the quarry. Outline from the river's north corner round by north
  const GN=[98,105,94],out=(f,z)=>[[-.80-f*.4,-.82-f],[.80+f,-.82-f],[.80+f,.60],[.34,.90+f*.6],[-.36,.94+f*.5],[-.80-f*.4,.62]];K.mat(P,GN);
  const Lv=[[.070,.20],[.055,.30],[.025,.40],[.004,.455],[0,.463],[0,1.49]];
  for(let i=0;i<Lv.length-1;i++){const A=out(Lv[i][0]),C=out(Lv[i+1][0]);K.loft(A,Lv[i][1],C,Lv[i+1][1],{top:0,ao:i?.95:.7,skip:[2,3,4]})}
  // the rough back: a broken skin of facets between the smooth faces
  {const Q=out(0),F=[Q[2],Q[3],Q[4],Q[5]],nu=low?6:16,nv=low?5:12,len=[0];for(let i=1;i<4;i++)len.push(len[i-1]+Math.hypot(F[i][0]-F[i-1][0],F[i][1]-F[i-1][1]));const at=(i,j)=>{const t=i/nu*len[3];let k=0;while(k<2&&t>len[k+1])k++;const f=(t-len[k])/(len[k+1]-len[k]),z=.20+j/nv*1.29,fl=Math.max(0,1-(z-.2)/.26)*.06,p=[F[k][0]*(1-f)+F[k+1][0]*f,F[k][1]*(1-f)+F[k+1][1]*f],e=i&&i<nu?.055*(hash(i*5.3+j*17.1)-.25)+fl:0,l=Math.hypot(...p);return[p[0]*(1+e/l),p[1]*(1+e/l),z+(j&&j<nv&&i&&i<nu?.03*(hash(i*9.1+j*3.7)-.5):0)]};
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1),s=.90+.16*hash(i*3.1+j*7.7);B.c=GN.map(v=>v*s);if(hash(i+j*2.3)>.5){K.face([a,b,c]);K.face([a,c,d])}else{K.face([a,b,d]);K.face([b,c,d])}}B.c=GN}
  K.mat(P,[46,45,41]);{const A=inset(out(0),.035);K.flat(out(0),1.49);K.loft(A,1.49,inset(A,-.006),1.50,{top:0});K.loft(inset(A,-.006),1.50,A,1.655,{top:0});K.loft(A,1.655,inset(A,.018),1.668)}
  put(ctx,o,'vg_portal',1.655,1.575,DARK,0,.07);K.wall(rect(-1.44,1.40,-1.95,1.80),1.7);
  // the ground lights set in the step
  K.mat(P,[40,40,40]);for(const y of[-1.45,1.3])K.turn([1.05,y,.203],[0,0,1],[[.10,0],[.10,.006],[0,.008]],low?8:14)}
// ---------------------------------------------------------------- the Fleet Air Arm's column and prow
function fleet(ctx){const{B}=ctx,low=B.low,o=AT.fleet,K=start(ctx,o,P,[200,195,182]),n=low?16:36;
  K.turn([0,0,-.3],[0,0,1],[[.555,0],[.548,.5],[.532,4.02],[.520,4.032]],n,{smooth:0});K.flat(ngon(0,0,.520,n),3.732);K.mat(P,[44,45,44]);K.block(-.335,.335,-.335,.335,3.732,4.06,{b:.010});
  // the prow: one low wedge of the same stone rising from the grass towards the river
  K.mat(P,[176,171,158]);{const w=.52,A=[[-.50,-.05],[-3.12,-.05],[-2.60,.80]];for(const s of[-1,1]){const q=A.map(([y,z],i)=>[s*(i===0?.10:i===1?w:w*.55),y,z]);K.face(s>0?q:[q[0],q[2],q[1]],[.8,.8,1])}
    K.face([[-.055*5.2,-2.60,.80],[.055*5.2,-2.60,.80],[.10,-.50,-.05],[-.10,-.50,-.05]].map(p=>p),1,un([0,.375,.927]));K.face([[-w,-3.12,-.05],[w,-3.12,-.05],[w*.55,-2.60,.80],[-w*.55,-2.60,.80]],[.75,.75,1,1])}
  put(ctx,o,'korea_daedalus',4.055,1.15,BRZ);ctx.colliders.push([o.x,o.y,.6]);K.wall([[-.5,-3.1],[.5,-3.1],[.12,-.5],[-.12,-.5]],.8)}
// ---------------------------------------------------------------- Lord Trenchard
function trenchard(ctx){const{B}=ctx,low=B.low,o=AT.trenchard,ST=[172,165,149],K=start(ctx,o,P,ST),h=.335,x0=-1.86,x1=1.86,yE=-2.59,yW=1.66,g=rect;
  // the platform, two steps let into its river side
  const a=-1.52,b=1.00,y1=-1.92,y2=-2.28;K.mat(P,[142,137,125]);const O=[[x0,yE],[a,yE],[a,y1],[b,y1],[b,yE],[x1,yE],[x1,yW],[x0,yW]];K.loft(O,-.35,O,h,{ao:.74});
  K.face([[a,y2,.115],[b,y2,.115],[b,y2,.225],[a,y2,.225]],[.7,.7,1,1]);K.face([[a,y2,.225],[b,y2,.225],[b,y1,.225],[a,y1,.225]],[1,1,.7,.7]);K.face([[a,yE,-.2],[b,yE,-.2],[b,yE,.115],[a,yE,.115]],[.7,.7,1,1]);K.face([[a,yE,.115],[b,yE,.115],[b,y2,.115],[a,y2,.115]],[1,1,.75,.75]);
  for(const x of[-1.05,-.2,.66,1.3])side(K,2,yW,0).joint([x,0],[x,h-.01],.012,[110,105,94]);const N=side(K,1,x1,0);for(const x of[-1.55,-.85,.0,.85])N.joint([x,0],[x,h-.01],.014,[104,99,88]);
  {const T=new Face(K,[0,0,h],[1,0,0],[0,1,0]);if(!low)for(const[p,q]of[[[-1.85,-1.05],[1.85,-1.05]],[[-1.85,1.05],[1.85,1.05]],[[-.9,-1.9],[-.9,-1.05]],[[.1,-1.9],[.1,-1.05]],[[1.1,-2.5],[1.1,1.05]],[[-1.1,-1.05],[-1.1,1.05]],[[.2,1.05],[.2,1.65]]])T.joint(p,q,.009,[132,127,115])}
  K.mat(P,ST);const R=(n,e)=>rect(-n,n,-e,e),Q=[[.545,.625,h],[.545,.625,.750],[.536,.616,.760]];rise(K,Q.map(([n,e,z],i)=>[R(n,e),z,i?1:.72]));K.flat(R(.536,.616),.760);
  rise(K,[[.455,.560,.760],[.460,.565,.785],[.440,.545,.815],[.405,.510,.850],[.392,.498,.880],[.400,.506,.892],[.398,.503,.912],[.350,.462,.950],[.338,.450,.975],[.313,.430,2.060],[.326,.443,2.072],[.328,.446,2.096],[.316,.433,2.108],[.320,.438,2.160],[.352,.470,2.205],[.380,.496,2.235],[.385,.500,2.290],[.376,.492,2.303]].map(([n,e,z])=>[R(n,e),z,.92]));K.flat(R(.376,.492),2.303);
  K.mat(P,[38,39,40]);K.block(-.375,.375,-.490,.490,2.303,2.440,{b:.012});
  side(K,0,.442,1.62).cut('TRENCHARD',0,0,.072,.58,'serif',[120,113,98],[222,216,202]);
  put(ctx,o,'korea_trenchard',2.428,1.34,DARK);K.wall(O,1)}
// ---------------------------------------------------------------- the Chindits
function chindit(ctx){const{B}=ctx,low=B.low,o=AT.chindit,K=start(ctx,o,P,[152,146,133]),PK=[142,112,98],ST=[188,180,162];
  K.loft(rect(-3.0,3.0,-3.0,3.0),-.3,rect(-3.0,3.0,-3.0,3.0),.028,{ao:.8});{const T=new Face(K,[0,0,.028],[1,0,0],[0,1,0]);if(!low)for(const t of[-2.55,2.55])for(let i=-2;i<3;i++){T.joint([i*1.1,t-.42],[i*1.1,t+.42],.010,[128,123,113]);T.joint([t-.42,i*1.1],[t+.42,i*1.1],.010,[128,123,113])}}
  K.mat(MAT.GRANITE,PK);for(const[w,a,b]of[[2.09,.0,.118],[1.65,.118,.258],[1.22,.258,.400]]){const A=rect(-w,w,-w,w);K.loft(A,a,A,b-.022,{top:0,ao:.72});K.loft(inset(A,-.012),b-.022,inset(A,-.012),b,{ao:.9});}
  for(let k=0;k<4;k++)for(const[w,a,b,n]of[[2.09,.02,.10,4],[1.65,.13,.236,3],[1.22,.27,.38,2]])if(!low)for(let i=1;i<n;i++)side(K,k,w,0).joint([(i/n*2-1)*w,a],[(i/n*2-1)*w,b],.010,[92,72,64]);
  K.mat(MAT.GRANITE,[122,96,84]);const A=rect(-.515,.515,-.515,.515);K.loft(A,.40,A,.552,{top:0,ao:.7});
  // the pier, drawn in all the way up, a slot cut round it near the head and the badge laid across the slot
  K.mat(P,ST);const z0=.552,zt=3.676,W=z=>.579+(.437-.579)*(z-z0)/(zt-z0),q=z=>rect(-W(z),W(z),-W(z),W(z)),s0=2.800,s1=2.885;K.flat(q(z0),z0,-1,.5);K.loft(q(z0),z0,q(s0),s0,{ao:.88});const I=rect(-.405,.405,-.405,.405);K.mat(P,ST.map(v=>v*.62));K.loft(I,s0,I,s1,{top:0,ao:.7});K.mat(P,ST);K.flat(q(s1),s1,-1,.55);
  K.loft(q(s1),s1,q(zt-.03),zt-.03,{top:0,ao:.95});K.loft(q(zt-.03),zt-.03,inset(q(zt),.022),zt);
  const tl=(.579-.437)/(zt-z0),F=new Face(K,[0,-W(0),0],[1,0,0],[0,tl,1]),N=new Face(K,[W(0),0,0],[0,1,0],[-tl,0,1]),S=new Face(K,[-W(0),0,0],[0,-1,0],[tl,0,1]);
  if(!low)for(const Q of[F,N,S])for(const z of[1.35,2.10])Q.joint([-W(z)+.01,z],[W(z)-.01,z],.006,[186,179,162]);
  {const n=low?20:36,c=[0,-W(2.84)-.002,2.84],d=un([0,-1,tl]);K.mat(P,ST);K.turn(c,d,[[.285,-.05],[.285,.026],[.262,.030]],n);K.mat(P,[38,62,112]);K.turn(c,d,[[.262,.030],[.255,.024],[0,.024]],n);const G=new Face(K,add(c,d,.0245),[1,0,0],[0,tl,1]);K.mat(P,[150,160,176]);   // its little chinthe, as far as the photographs show it
    G.raise([[-.10,-.10],[-.02,-.10],[-.03,-.02],[.04,-.02],[.03,-.10],[.11,-.10],[.12,.00],[.09,.06],[.00,.07],[-.02,.16],[-.08,.17],[-.12,.11],[-.09,.04]],.012,.008);G.raise([[-.16,-.155],[.16,-.155],[.15,-.120],[-.15,-.120]],.008,.006)}
  put(ctx,o,'korea_chinthe',zt-.006,1.09,DARK);K.wall(rect(-2.09,2.09,-2.09,2.09),1)}
// ---------------------------------------------------------------- Iraq and Afghanistan: two stones, one medallion
function gulf(ctx){const{B}=ctx,low=B.low,o=AT.gulf,ST=[209,202,186],K=start(ctx,o,P,ST),T=.42,R0=1.13,R1=.945,zc=1.745,dp=.17,G=.215;
  K.mat(P,[186,170,140]);K.loft(rect(-3.1,5.1,-1.75,2.8),-.3,rect(-3.1,5.1,-1.75,2.8),.150,{ao:.85});K.mat(P,[120,122,122]);K.loft(rect(-2.75,2.75,-1.30,1.30),.14,rect(-2.75,2.75,-1.30,1.30),.160,{ao:.9});
  K.mat(P,ST);
  // outlines read off the photograph: outer edge from the foot up to the peak (distance from the middle, height)
  const LE=[[1.86,0],[1.885,.50],[1.90,1.0],[1.905,1.52],[1.88,2.05],[1.80,2.65],[1.72,3.15],[1.60,3.70],[1.47,4.15],[1.24,4.60],[1.00,4.94],[.62,5.28],[.215,5.55]],RE=[[1.81,0],[1.82,.50],[1.815,1.0],[1.79,1.62],[1.72,2.25],[1.62,2.88],[1.46,3.55],[1.235,4.27],[1.05,4.72],[.83,5.17],[.56,5.44],[.215,5.565]];
  for(const[s,E]of[[-1,LE],[1,RE]]){const J=[];E.forEach((p,i)=>{J.push([p[0],p[1]+.0]);if(i<E.length-1&&!low)for(let k=1;k<4;k++){const q=E[i+1],t=k/4,e=.030*(hash(i*7.1+k*3.3+s)-.5);J.push([p[0]+(q[0]-p[0])*t+e,p[1]+(q[1]-p[1])*t+e*.6])}});
    // one face: outer edge, peak, down the gap to the ring, round the ring, and down the gap to the foot
    const na=low?12:22,ring=r=>{const a=Math.acos(G/r),Q=[];for(let i=0;i<=na;i++){const t=a-(2*a)*i/na;Q.push([r*Math.cos(t),zc+r*Math.sin(t)])}return Q};   // from the top of the gap round by the outside to its foot
    const A=ring(R0),C=ring(R1),PO=[...J,...A,[G,0]],X=p=>s*p[0];
    for(const f of[-1,1]){const y=f*T,V=PO.map(p=>K.v([X(p),y,p[1]],[0,f,0],X(p),p[1],p[1]<.3?.82:1));for(const[a,b,c]of ctx.triF(PO,[]))s*f<0?B.tri(V[a],V[b],V[c]):B.tri(V[a],V[c],V[b]);
      // the dished ring falls back to the bronze
      for(let i=0;i<na;i++){const q=[[X(A[i]),y,A[i][1]],[X(A[i+1]),y,A[i+1][1]],[X(C[i+1]),y-f*dp,C[i+1][1]],[X(C[i]),y-f*dp,C[i][1]]];K.face(s*f<0?q.reverse():q,s*f<0?[.72,.72,1,1]:[1,1,.72,.72])}}
    // the sawn inner sides of the gap, and the bed that carries the bronze
    const gap=(z0,z1,b0,b1)=>{const q=[[X([G]),-b0,z0],[X([G]),b0,z0],[X([G]),b1,z1],[X([G]),-b1,z1]];K.face(s>0?q.slice().reverse():q,[.75,.75,.9,.9])};const tA=A[0][1],tC=C[0][1],uA=A[na][1],uC=C[na][1],b=T-dp;gap(0,uA,T,T);gap(uA,uC,T,b);gap(tC,tA,b,T);gap(tA,E[E.length-1][1],T,T);
    for(let i=0;i<na;i++){const q=[[X(C[i]),-b,C[i][1]],[X(C[i+1]),-b,C[i+1][1]],[X(C[i+1]),b,C[i+1][1]],[X(C[i]),b,C[i][1]]];K.face(s>0?q.reverse():q,.6)}
    // the outer edge, left rough from the quarry
    const m=low?2:5,pt=(i,j)=>{const p=J[i],t=j/m*2-1,e=(j===0||j===m?0:.075*(hash(i*3.7+j*11.3+s*5)-.15)),a=J[Math.max(0,i-1)],c=J[Math.min(J.length-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,n=[(c[1]-a[1])/l,-(c[0]-a[0])/l];return[s*(p[0]+n[0]*e),t*T,Math.max(0,p[1]+n[1]*e)]};
    for(let i=0;i<J.length-1;i++)for(let j=0;j<m;j++){const a=pt(i,j),b=pt(i,j+1),c=pt(i+1,j+1),d=pt(i+1,j),k=.90+.14*hash(i*1.7+j*9.1);B.c=ST.map(v=>v*k);const q=(hash(i*2.9+j)>.5?[[a,b,c],[a,c,d]]:[[a,b,d],[b,c,d]]);for(const t of q)K.face(s>0?t:t.slice().reverse())}B.c=ST;
    if(!low)for(const f of[-1,1]){const F=new Face(K,[0,f*T,0],[-f,0,0],[0,0,1]),w=(z)=>{let i=0;while(i<E.length-2&&E[i+1][1]<z)i++;const t=(z-E[i][1])/(E[i+1][1]-E[i][1]);return E[i][0]+(E[i+1][0]-E[i][0])*t};for(const z of[1.18,2.36,3.46,4.52]){const i=Math.abs(z-zc)<R0?Math.sqrt(R0*R0-(z-zc)**2):G;const g=-f*s;F.joint([g*(Math.max(G,i)+.02),z],[g*(w(z)-.04),z],.006,[186,179,163])}}}
  for(const f of[-1,1]){const F=new Face(K,[0,f*T,0],[-f,0,0],[0,0,1]);F.cut('IRAQ',-.88,3.13,.185,.64,'serif',[146,138,121],[212,205,190]);F.cut('AFGHANISTAN',1.10,.285,.185,1.30,'serif',[146,138,121],[212,205,190])}
  K.mat(P,[38,30,24]);K.turn([0,-.10,zc],[0,1,0],[[R1-.012,0],[R1-.012,.20]],low?20:44);put(ctx,o,'vg_medal',zc,1,BROWN,0,-.10);put(ctx,o,'vg_medal',zc,1,BROWN,0,.10,180);
  K.wall([[-1.9,-T],[1.85,-T],[1.85,T],[-1.9,T]],4)}
// ---------------------------------------------------------------- Sir Bartle Frere
function frere(ctx){const{B}=ctx,low=B.low,o=AT.frere,GR=[164,162,158],K=start(ctx,o,MAT.GRANITE,GR),sq=w=>rect(-w,w,-w,w),st=(n,e,z0,z1)=>{const A=rect(-n,n,-e,e),b=.012;K.loft(A,z0,A,z1-b,{top:0,ao:.74});K.loft(A,z1-b,inset(A,b),z1)};
  st(2.62,2.62,-.35,.148);st(1.98,1.98,.148,.405);
  rise(K,[[1.16,.405],[1.17,.52],[1.14,.545],[1.10,.56],[1.085,.60],[1.03,.66],[.985,.72],[.975,.76],[.99,.775],[.985,.80],[.955,.815],[.95,.90],[.945,1.455],[.93,1.475],[.90,1.60],[.865,1.625],[.855,1.72],[.875,1.735],[.875,1.765],[.845,1.79],[.80,1.86],[.745,1.90],[.735,1.96],[.70,1.985],[.672,2.03],[.655,2.10],[.645,3.50],[.662,3.515],[.664,3.545],[.648,3.56],[.648,3.80],[.668,3.815],[.672,3.85],[.70,3.875],[.765,3.935],[.80,3.955],[.80,4.03],[.818,4.05],[.818,4.10],[.77,4.125],[.765,4.20]].map(([w,z],i)=>[sq(w),z,i?.9:.7]));K.flat(sq(.765),4.20);
  // swags of bronze round the frieze
  K.mat(P,[52,56,50]);for(let k=0;k<4;k++){const F=side(K,k,.648,3.72);{const n=low?8:18,Q=[];for(let i=0;i<=n;i++){const t=i/n*2-1,r=.050-.024*Math.abs(t),z=-.055+.085*t*t;Q.push([F.at(t*.51,z+r,.002),F.at(t*.51,z+r*.3,r*(low||i%2?.9:1.25)),F.at(t*.51,z-r*.5,r*(low||i%2?.8:1.1)),F.at(t*.51,z-r,.002)])}for(let i=0;i<n;i++)for(let j=0;j<3;j++)K.face([Q[i][j+1],Q[i+1][j+1],Q[i+1][j],Q[i][j]],j===1?1:.8)}for(const x of[-.53,.53])F.raise(ngon(x,.035,.048,low?5:8),.034,.014)}
  put(ctx,o,'vg_frere',4.20+.075*1.97,1.97,DARK);put(ctx,o,'vg_arms',2.86,1.3,DARK,.650,0,-90);
  side(K,0,.650,2.9).cut('FRERE',0,0,.12,.72,'serif',[96,94,90],[206,203,196]);K.wall(rect(-1.98,1.98,-1.98,1.98),1.2)}
export function build(ctx){const{B}=ctx,b=B.bake;gordon(ctx);portal(ctx);fleet(ctx);trenchard(ctx);chindit(ctx);gulf(ctx);frere(ctx);B.bake=b;B.flag=0;B.R=null;B.sel(AT.gordon.x,AT.gordon.y,'base')}
