// Royal Artillery Memorial, 1925: Charles Sargeant Jagger, sculptor; Lionel Pearson, architect. Set out from seven photographs solved together.
import{MAT}from'./builder.js?v=a9792950';import{Kit,rect,ngon,add}from'./lm_hydecorner_kit.js?v=a9792950';
export const RA={o:[-2036.9,-801.4],X:[.936,.352],z:15.3};
const PORT=[186,179,163],PALE=[192,186,172],WET=[172,167,154],INK=[136,128,112];
// local axes: x east, y north, h above the terrace
export function artillery(ctx){const{B}=ctx,K=new Kit(ctx,RA.o,RA.X,RA.z),low=B.low;B.sel(...RA.o,'hero');B.bake=true;B.flag=0;B.ao=1;B.emis=0;
  const M=low?MAT.ASHLAR:MAT.STUCCO;K.k=low?.62:1;K.mat(M,PORT);
  // --- a cross-shaped course: core, east-west arm, south arm, north arm; each [x half, y0, y1] at its foot and head
  const cross=(h0,h1,core,ew,s,n)=>{for(const[p,hh,q]of[[core],[ew],[s],[n]].map(([a])=>a?[a,a.h||h1,a.t||a]:[])){if(!p)continue;K.loft(rect(-p[0],p[0],p[1],p[2]),h0,rect(-q[0],q[0],q[1],q[2]),hh,{st:ST})}},ST={};
  const T=(b,t,h)=>{const a=[...b];a.t=t;a.h=h;return a};
  // terrace, with three steps cut into its south edge
  K.mat(M,WET);K.loft([[-4.85,-8.6],[-2.3,-8.6],[-2.3,-7.85],[2.3,-7.85],[2.3,-8.6],[4.85,-8.6],[4.85,8.1],[-4.85,8.1]],-1.3,[[-4.85,-8.6],[-2.3,-8.6],[-2.3,-7.85],[2.3,-7.85],[2.3,-8.6],[4.85,-8.6],[4.85,8.1],[-4.85,8.1]],0,{top:0,st:{rows:2,len:1.5}});
  K.mat(MAT.YORK,[196,190,176]);K.flat([[-4.85,-8.6],[-2.3,-8.6],[-2.3,-7.85],[2.3,-7.85],[2.3,-8.6],[4.85,-8.6],[4.85,8.1],[-4.85,8.1]],0);
  K.mat(MAT.PLAIN,WET);for(const[y,h]of[[-8.22,-.17],[-8.6,-.35]])K.block(-2.3,2.3,y,-7.8,-.6,h);
  // the lower stage of 1949 with the bronze rolls of names, and its own steps
  K.mat(M,WET);const LO=[[-5,-12.8],[-2.25,-12.8],[-2.25,-13.35],[2.25,-13.35],[2.25,-12.8],[5,-12.8],[5,-7.55],[-5,-7.55]],LS=[[-5,-12.8],[-3.5,-12.8],[-3.5,-13.5],[-2.3,-13.5],[-2.3,-12.75],[2.3,-12.75],[2.3,-13.5],[3.5,-13.5],[3.5,-12.8],[5,-12.8],[5,-7.55],[-5,-7.55]];
  K.loft(LS,-1.6,LS,-.52,{st:{rows:3,len:1.6}});K.mat(MAT.PLAIN,WET);K.block(-2.3,2.3,-13.13,-12.7,-1.6,-.68);K.block(-2.3,2.3,-13.5,-12.7,-1.6,-.84);
  for(const[a,z]of[[-1.95,1.95],[-4.35,-2.75],[2.75,4.35]]){K.mat(MAT.PLAIN,PALE);const y0=-12.2,y1=-9.6;K.block(a,z,y0,y1,-.52,-.42,{b:.02});K.mat(MAT.PLAIN,[44,50,47]);K.block(a+.12,z-.12,y0+.12,y1-.12,-.42,-.395,{b:.01});
    if(!low){const n=Math.round((z-a-.4)/.74);for(let c=0;c<n;c++){const w=(z-a-.4)/n,x=a+.2+w*(c+.5);for(let r=0;r<26;r++){const y=y1-.34-r*.082,l=w*(.55+.3*((Math.sin(c*31+r*17+a*9)*43758.5)%1+1)%1*.6);K.mat(MAT.PLAIN,[74,82,76]);K.face([[x-w*.42,y,-.392],[x-w*.42+l,y,-.392],[x-w*.42+l,y+.036,-.392],[x-w*.42,y+.036,-.392]],1,[0,0,1])}}}}
  // plinth and the four blocks the bronzes stand on
  K.mat(M,PORT);cross(0,.75,[2.63,-5.74,6.86],[2.86,-3.71,1],[.96,-6.54,-5],[2.07,6,8.1]);K.block(-3.59,3.59,-2.2,-.49,0,.75,{st:ST});
  cross(.75,1.01,[2.4,-5.25,6.14],[2.66,-3.31,.6],[1.72,-5.76,-5],[1.72,6,7.8]);K.block(-3.38,3.38,-2,-.69,.75,1.09);K.block(-.72,.72,-6.44,-5,.75,1.09);
  // the storey with the carved battles
  cross(1.01,3.11,T([2.4,-5.12,5.97],[2.2,-4.97,5.9]),T([2.59,-3.29,.55],[2.49,-3.2,.46]),T([1.55,-5.57,-4],[1.51,-5.24,-4]),T([1.55,5,6.42],[1.51,5,6.2]));
  // a plain fillet over each carving, and the ledge beneath
  for(const s of[-1,1])for(const[y0,y1]of[[-5.0,-3.18],[.44,5.93]]){const a=s>0?[2.13,2.27]:[-2.27,-2.13];K.block(...a,y0,y1,2.86,3.11);const c=s>0?[2.3,2.47]:[-2.47,-2.3];K.block(...c,y0-.12,y1+.07,1.01,1.09)}
  // the storey with the names of the campaigns
  cross(3.11,3.95,T([2.02,-4.88,5.85],[2,-4.86,5.84]),T([2.37,-3.02,.28],[2.27,-3,.25],4.25),T([1.32,-5.16,-4],[1.29,-5.12,-4],4.25),T([1.32,5,6.12],[1.29,5,6.08],4.25));
  K.block(-1.9,1.9,3.8,5.72,3.9,4.12);cross(3.9,4.8,[1.74,-4.57,3.86]);
  // the two great inscriptions, one solid block; the trail block behind
  K.loft(rect(-2.17,2.17,-2.8,.03),4.25,rect(-2.09,2.09,-2.75,.01),5.59,{st:{rows:2,len:1.2}});
  K.mat(MAT.STUCCO,PORT);K.block(-1.02,1.02,.7,2.43,4.8,5.7,{st:{rows:1,len:1.3}});howitzer(K,low);
  letters(K);B.bake=false;
  K.wall(rect(-3.6,3.6,-2.2,-.5));K.wall([[-2.65,-6.5],[2.65,-6.5],[2.65,8.1],[-2.65,8.1]]);
  for(const[a,b]of[[[4.85,-8.6],[4.85,8.1]],[[4.85,8.1],[-4.85,8.1]],[[-4.85,8.1],[-4.85,-8.6]]])ctx.colliders.push(['w',...K.map(...a),...K.map(...b)]);
  // bronzes and carvings; look: metal, green in the hollows, tone, cavity
  const hd0=69.4,F=(k,x,y,h,a,s=1)=>{const p=K.map(x,y);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h:RA.z+h+.115*s,hd:hd0+a,s,look:BR})};
  F('gunner',2.95,-1.345,1.09,0,1.45);F('driver',-2.93,-1.345,1.09,180,1.45);F('officer',0,-5.98,1.09,90,1.45);F('fallen',0,6.98,1.01,-90,1.45);
  const R=(k,x,y,a)=>{const p=K.map(x,y);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h:RA.z+1.06,hd:hd0+a,s:1,look:[[.62,.56,.45,1],[.66,.60,.49,.6],1,26]})};
  R('ra_se',2.3,-4.11,0);R('ra_ne',2.3,3.19,0);R('ra_nw',-2.3,3.19,180);R('ra_sw',-2.3,-4.11,180)}
const BR=[[.044,.040,.036,.42],[.070,.078,.070,.35],0,120];
function letters(K){const col=INK,L=[['IN PROUD REMEMBRANCE OF THE',5.45,.115,2.32],['FORTY NINE THOUSAND & SEVENTY SIX',5.27,.125,2.5],['OF ALL RANKS OF THE',5.115,.105,1.44],['ROYAL REGIMENT OF ARTILLERY',4.935,.155,2.56],['WHO GAVE THEIR LIVES FOR KING',4.745,.105,2.1],['AND COUNTRY IN THE GREAT WAR',4.62,.105,2.2],['1914–1919',4.47,.13,.8]],xf=h=>2.17-.08*(h-4.25)/1.34;
  const E=(t,y,h,H,x,l,w)=>K.caps(t,[x+.013,y,h],[0,1,0],[-l,0,1],H,col,w),W=(t,y,h,H,x,l,w)=>K.caps(t,[-x-.013,y,h],[0,-1,0],[l,0,1],H,col,w);
  for(const f of[E,W])for(const[t,h,H,w]of L)f(t,-1.38,h,H,xf(h),.06,w);
  E('MESOPOTAMIA',-3.96,3.8,.13,2.003,.02,1.6);E('DARDANELLES·MACEDONIA',-1.38,3.8,.14,2.31,.09,3.05);E('ARABIA·RUSSIA·PALESTINE·CENTRAL ASIA·PERSIA·AFRICA',3.05,3.76,.14,2.003,.02,5.35);
  W('MACEDONIA·DARDANELLES·MESOPOTAMIA·ARABIA·INDIA',3.05,3.76,.14,2.003,.02,5.35);W('RUSSIA·PALESTINE·CENTRAL ASIA',-1.38,3.8,.14,2.31,.09,3.05);W('PERSIA·AFRICA',-3.96,3.8,.13,2.003,.02,1.6);
  const S=(t,x,h,H,y,l,w)=>K.caps(t,[x,y-.013,h],[1,0,0],[0,l,1],H,col,w);S('FRANCE AND FLANDERS',0,3.8,.15,-5.14,.04,2.4);S('EGYPT',-1.68,3.78,.13,-4.865,.02,.58);S('ITALY',1.68,3.78,.13,-4.865,.02,.52);
K.caps('HERE WAS',[1.732,6.85,.87],[0,1,0],[0,0,1],.135,col,1.3);K.caps('A ROYAL FELLOWSHIP',[0,7.812,.87],[-1,0,0],[0,0,1],.135,col,2.9);K.caps('OF DEATH',[-1.732,6.85,.87],[0,-1,0],[0,0,1],.135,col,1.3)}
// the 9.2-inch siege howitzer, about two thirds of life size, pointing south. s runs back along the barrel from the muzzle, y is square to it, x is east
function howitzer(K,low){const C=.8704,S=.4924,G=(s,y,x=0)=>[x,-4.74+C*s+S*y,9.13-S*s+C*y],back=[0,C,-S],P2=(s,y)=>G(s,y).slice(1),n=low?14:30;
  K.mat(MAT.STUCCO,PALE);const tube=(s,y,x,prof,seg,o)=>K.turn(G(s,y,x),back,prof,seg,o);
  // barrel, with its tompion, jacket and breech
  tube(0,0,0,[[0,.03],[.17,.03],[.17,.012],[.225,.012],[.225,0],[.275,0],[.287,.02],[.287,1.45]],n);
  tube(1.43,0,0,[[.29,0],[.44,0],[.47,.03],[.47,.86],[.5,.87],[.5,.93],[.455,.94],[.455,2.2],[.475,2.21],[.475,2.32],[.38,2.33],[.38,2.42],[.34,2.43],[.34,2.62],[.27,2.63],[.27,2.78],[.4,2.79],[.4,2.98],[.2,2.99],[.2,3.14],[.12,3.15],[0,3.15]],n);
  tube(1.43,0,0,[[.44,0],[.53,0],[.57,.03],[.57,.12],[.52,.14],[.52,.62],[.46,.64]],low?6:12,{a0:-2.3,a1:-.84});
  for(const x of[-.12,.12]){tube(2.2,.62,x,[[0,0],[.05,0],[.05,.3],[.085,.31],[.085,.52],[0,.52]],12);}K.bar(G(2.6,.5),G(4.05,.5),.05,.04);
  // the slide: an eight-sided trough round barrel and recuperator, bound with straps
  const oc=(w,t,b)=>[[w,t],[w,-.5],[w*.62,-.86],[w*.5,b],[-w*.5,b],[-w*.62,-.86],[-w,-.5],[-w,t]],trough=(s0,s1,A,o)=>{const m=A.length;for(let i=0;i<m;i++){const a=A[i],b=A[(i+1)%m];K.face([G(s0,a[1],a[0]),G(s0,b[1],b[0]),G(s1,b[1],b[0]),G(s1,a[1],a[0])],1,nrm(a,b))}for(const[s,d]of[[s0,-1],[s1,1]]){K.face(A.map(p=>G(s,p[1],p[0])),1,[0,C*d,-S*d])}};
  function nrm(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=dy/l*-1,ny=dx/l,cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2+.4,s=nx*cx+ny*cy>0?1:-1;return[nx*s,S*ny*s,C*ny*s]}
  trough(1.5,3.3,oc(.445,.06,-.93));trough(1.45,1.56,oc(.5,.1,-1.02));trough(1.72,1.8,oc(.485,.1,-1.0));trough(1.56,1.72,oc(.462,.08,-.96));
  for(const x of[-1,1]){K.bar(G(1.5,.1,x*.47),G(3.1,.1,x*.47),.07,.05);K.bar(G(1.7,-.72,x*.455),G(2.62,-.72,x*.455),.05,.05);K.bar(G(1.72,-.97,x*.36),G(2.5,-.74,x*.45),.04,.05);for(const s of[1.62])K.turn(G(s,-.68,x*.46),[x,0,0],[[0,.06],[.03,.06],[.03,0]],6)}
  // recuperator below, its rod running past the muzzle
  tube(.5,-.55,0,[[0,0],[.13,0],[.13,.05],[.2,.06],[.2,.1],[.182,.11],[.182,2.7],[0,2.7]],low?12:22);tube(-.07,-.53,0,[[0,0],[.058,0],[.066,.02],[.066,.6]],6,{});
  for(const x of[-1,1]){K.bar(G(.42,-.36,x*.15),G(1.02,-.36,x*.15),.1,.14);K.bar(G(.62,-.38,x*.2),G(1.06,-.42,x*.2),.05,.06)}
  tube(2.55,-.6,0,[[.19,0],[.205,.02],[.205,.07],[.19,.09]],low?10:20);
  // side cheeks of the carriage
  const ck=[[-2.05,7.6],[-2.29,7.74],[-2.45,7.68],[-2.6,7.43],[-2.84,6.99],[-3,6.82],[-3.28,6.33],[-3.3,6.16],[-2.96,5.7],[-2.92,4.84],[.18,4.84],[.18,6.05],[-.05,6.19],[-.66,6.64]];
  for(const x of[-1,1]){const a=x*.6,b=x*.82;K.side(ck,Math.min(a,b),Math.max(a,b),.02);
    K.turn([b,-2.36,7.45],[x,0,0],[[.19,-.02],[.19,.05],[.165,.07],[.09,.075],[0,.09]],low?10:20);
    // ribs
    K.bar([b+x*.02,-2.12,7.5],[b+x*.02,-.02,6.23],.05,.05,[x,0,0]);K.bar([b+x*.03,-2.62,7.38],[b+x*.03,-3.26,6.3],.07,.06,[x,0,0]);K.block(Math.min(b,b+x*.05),Math.max(b,b+x*.05),-3.24,-3.04,6.02,6.26)}
  // front transom with its bracing, the earth box slung ahead
  K.side([[-2.6,6.75],[-2.72,6.75],[-3.08,6.25],[-2.96,5.75],[-2.8,5.75],[-2.8,6.4]],-.6,.6);for(const x of[-1,1])K.bar([x*.52,-3.12,6.36],[x*.05,-3.02,5.9],.07,.07,[0,-1,0]);K.turn([0,-2.98,5.86],[0,-1,-.2],[[.12,0],[.12,.13],[.07,.15],[0,.15]],10);
  for(const x of[-1,1]){const a=x*.6,b=x*.86;K.side([[-2.95,5.68],[-3.5,5.6],[-3.58,5.72],[-3.56,6.2],[-3.48,6.27],[-2.95,6.27]],Math.min(a,b),Math.max(a,b),.02);K.block(Math.min(x*.63,x*.83),Math.max(x*.63,x*.83),-3.5,-3.2,5.2,5.62);K.turn([x*.73,-3.35,4.84],[0,0,1],[[.12,0],[.12,.28],[.09,.3],[.09,.38]],10)}
  K.block(-.6,.6,-3.42,-2.9,5.25,5.6);
  for(const[x,r]of[[-.3,.09],[0,.13],[.33,.07]])K.turn([x,-2.95,6.35],[0,-.5,1],[[r,0],[r,.32],[r*.8,.34],[0,.36]],12);
  // turntable ring on which it all swings
  K.turn([0,-2.3,4.8],[0,0,1],[[1.46,0],[1.46,.05],[1.36,.06],[1.36,.36],[1.4,.37],[1.4,.42],[0,.42]],low?20:44);if(!low)for(let i=0;i<9;i++){const t=(200+i*17.5)*Math.PI/180;K.turn([Math.cos(t)*1.36,-2.3+Math.sin(t)*1.36,5.1],[Math.cos(t),Math.sin(t),0],[[.035,0],[.035,.03],[0,.03]],6);K.bar([Math.cos(t+.15)*1.39,-2.3+Math.sin(t+.15)*1.39,4.84],[Math.cos(t+.15)*1.38,-2.3+Math.sin(t+.15)*1.38,5.16],.07,.06,[Math.cos(t+.15),Math.sin(t+.15),0])}
  for(const x of[-1,1])K.block(Math.min(x*.55,x*.95),Math.max(x*.55,x*.95),-3.74,-2.9,4.8,5.1,{b:.02});
  // rear: loading tray, curved plate over the trail, shell bogie
  const arc=[[-.83,6.88],[-.73,6.82],[-.62,6.79],[-.5,6.78],[-.36,6.765],[-.2,6.735],[-.04,6.68],[.08,6.61],[.17,6.53],[.24,6.45]];for(let i=0;i<9;i++){const a=arc[i],b=arc[i+1];K.side([a,b,[b[0]-.02,b[1]-.045],[a[0]-.02,a[1]-.045]],-.5,.5)}
  for(const x of[-1,1])K.side([...arc,[.15,6.46],[.05,6.47],[-.05,6.44],[-.12,6.36],[-.5,6.36],[-.83,6.5]],Math.min(x*.44,x*.5),Math.max(x*.44,x*.5));
  K.side([[-.9,5.4],[-.9,6.07],[.19,6.03],[.24,5.5],[.72,5.44],[.72,4.84],[-.9,4.84]],-1.0,1.0,.02);for(const x of[-1,1]){K.block(Math.min(x,x*1.04),Math.max(x,x*1.04),-.95,.2,5.98,6.06);const b=x*1.0;K.side([[.5,5.86],[.62,5.82],[.8,5.5],[.7,5.42]],Math.min(b,b+x*.08),Math.max(b,b+x*.08))}
  // trail block with its sloping cheeks
  for(const x of[-1,1]){const a=x*.7,b=x*1.02;K.side([[.56,5.84],[.72,5.45],[.76,5.41],[2.45,5.68],[2.45,5.74],[1.02,5.74]],Math.min(a,b+x*.035),Math.max(a,b+x*.035),.012)}
  // a shell with its sling lies along it
  K.turn([-.3,2.3,5.88],[0,-1,0],[[0,0],[.13,0],[.14,.02],[.14,.72],[.125,.9],[.08,1.1],[.02,1.22],[0,1.22]],low?10:20,{smooth:0});K.block(-.47,-.13,1.68,1.9,5.7,6.08,{b:.05});K.rod([-.3,1.79,6.05],[-.3,1.79,6.18],.07,8);
  K.turn([.62,.42,5.97],[0,1,0],[[0,0],[.1,0],[.1,.3],[.07,.32],[.07,1.42],[.12,1.5],[.15,1.6],[.06,1.78],[0,1.78]],low?8:14);
  // east side: sights, sighting drum, elevating wheel on its bracket
  const e=.82;K.rod([e,-2.22,7.3],[1.28,-2.22,7.3],.09,12);K.block(e-.1,1.12,-2.4,-1.95,7.2,7.62,{b:.03});K.block(.86,1.16,-2.3,-2.1,7.5,8.0,{b:.02});K.turn([1.08,-2.22,7.78],[1,0,0],[[.2,0],[.2,.06],[.18,.07],[.18,.26],[.195,.27],[.195,.31],[.15,.315],[.15,.3],[.04,.3],[.04,.33],[0,.33]],low?12:26);
  K.turn([1.05,-2.22,7.34],[1,0,0],[[.11,0],[.11,.18],[.08,.2],[0,.2]],14);K.rod([1.02,-1.88,7.5],[1.02,-1.88,8.02],.035,8);K.block(.94,1.1,-1.97,-1.79,7.72,7.92,{b:.02});K.turn([1.02,-1.88,7.95],[0,0,1],[[.05,0],[.09,.03],[.09,.08],[.04,.12],[0,.13]],12);
  K.turn([e,-1.89,7.2],[1,0,0],[[.2,0],[.24,.1],[.24,.24],[.17,.36],[.15,.42],[.27,.52],[.285,.53],[.285,.58],[.25,.585],[.25,.56],[.03,.56],[.03,.62],[0,.62]],low?12:26);for(const t of[0,1,2]){const a=t*2.094+.5;K.bar([1.39,-1.89,7.2],[1.39,-1.89+.25*Math.cos(a),7.2+.25*Math.sin(a)],.03,.03,[1,0,0])}K.rod([1.4,-1.89,6.98],[1.52,-1.89,6.98],.025,8);
  K.turn([1.02,-1.6,7.05],[0,1,0],[[.32,-.03],[.32,.03],[.28,.035],[.05,.04],[0,.05]],low?12:24);K.rod([1.02,-1.6,6.86],[1.02,-1.38,6.86],.025,8);
  K.turn([.84,-1.72,6.95],[.1,0,-1],[[.2,0],[.17,.12],[.1,.2],[0,.2]],14);K.bar([.93,-1.75,6.9],[.96,-2.12,5.6],.1,.1,[1,0,0]);K.bar([.93,-1.62,6.98],[.96,-.75,6.2],.1,.1,[1,0,0]);K.turn([.82,-1.45,6.42],[1,0,0],[[.1,0],[.1,.03],[.05,.04],[.05,.12],[0,.13]],14);
  // west side: crossed handwheel and the worm quadrant behind it
  const w=-.82;K.turn([w,-2.56,6.47],[-1,0,0],[[.33,0],[.33,.14],[.345,.15],[.345,.2],[.3,.205],[.3,.17],[0,.17]],low?14:32);for(const t of[.25,1.82])for(const s of[-1,1])K.bar([w-.185,-2.56,6.47],[w-.185,-2.56+s*.3*Math.cos(t),6.47+s*.3*Math.sin(t)],.025,.03,[-1,0,0]);
  K.turn([w,-2.56,6.2],[-1,0,0],[[.33,0],[.33,.07],[.27,.08],[0,.08]],low?12:26);K.rod([w-.1,-2.52,6.2],[w-.1,-2.44,5.84],.03,8)}
