// HMS Belfast: hull, decks, cable deck, ports, side gear, ensign and jack.
import{MAT}from'./builder.js?v=89e9b3a4';import{un,sub,cr,sm,D,L,A,G,W,M,BOOT,BLK,DECK,WOOD,RED,CANV,RAIL,MAST,mix,ell}from'./lm_hmsbelfast_kit.js?v=89e9b3a4';
import{BD,HK,SHEER,BRK,low as lo,upp,shift,PAINT}from'./lm_hmsbelfast_lines.js?v=89e9b3a4';
export const topAt=(x,s)=>x>BRK[s]?SHEER(x):HK(x);
export const edge=(x,s)=>x>BRK[s]?upp(x,SHEER(x)):Math.max(0,lo(x,HK(x)));
// point on the side and its outward normal
export const side=(x,h,s)=>{const f=h>HK(x)+.001&&x>BRK[s]?upp:lo,e=.2,b=f(x,h),n=un([-(f(x+e,h)-f(x-e,h))/(2*e),1,-(f(x,h+.1)-f(x,h-.1))/.2]);return{p:[shift(x,h),b*s,h],n:[n[0],n[1]*s,n[2]]}};
export function hull(K){const low=K.low,X=low?[-121.6,-121.3,-120,-117,-110,-100,-88,-74,-60,-48,-34,-20,-4,6,18,26,34,42,48,53,57,60,62.9]:[-121.6,-121.5,-121.2,-120.6,-119.5,-117.8,-115.5,-112,-108,-103,-98,-92,-86,-80,-74,-68,-62,-56,-50,-44,-38,-33.9,-31,-26,-20,-14,-8,-3,2,7,12,17,21,25,29,33,37,41,44,47,50,52.5,55,57,58.8,60.3,61.6,62.4,62.9];
  const nrm=(f,x,h,s)=>{if(x>62.89)return[.95,.3*s,0];if(x<-121.59)return[-1,.02*s,0];const e=.12,b=f(x,h);if(b<1e-4)return[x>0?1:-1,0,0];const n=un([-(f(Math.min(62.9,x+e),h)-f(Math.max(-121.6,x-e),h))/(2*e),1,-(f(x,h+.12)-f(x,h-.12))/.24]);return[n[0],n[1]*s,n[2]]};
  const B=K.B;B.m=MAT.PLAIN;B.flag=0;
  for(const s of[1,-1]){const strip=(f,x0,x1,hs,c,reg)=>{const xs=X.filter(x=>x>=x0-.01&&x<=x1+.01);if(xs[0]>x0+.05)xs.unshift(x0);if(xs[xs.length-1]<x1-.05)xs.push(x1);K.paint(reg,()=>{B.c=c;for(let j=0;j<hs.length-1;j++)for(let i=0;i<xs.length-1;i++){const V=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>{const x=xs[a],h=typeof hs[b]==='function'?hs[b](x):hs[b];return{p:[shift(x,h),f(x,h)*s,h],n:nrm(f,x,h-(b===hs.length-1&&j===b-1?.02:0),s),a:h<1?.6:h<4?.8:1}});const W=s>0?V:[...V].reverse();K.piece([W[0],W[1],W[2]]);K.piece([W[0],W[2],W[3]])}})};
    strip(lo,-121.6,62.9,[-.4,3.2,4.35],BOOT,null);const R=PAINT.filter(r=>r.s===s);strip(lo,-121.6,62.9,low?[4.35,6.5,HK]:[4.35,5.4,6.5,x=>mix(6.5,HK(x),.5),HK],L,R);
    // dark lining close behind the plates
    strip((x,h)=>Math.max(0,lo(x,h)-.12),-119.5,62.4,[3.4,6.5,HK],[70,76,86],null);strip((x,h)=>Math.max(0,upp(x,h)-.12),BRK[s],61.6,[HK,x=>SHEER(x)-.06],[70,76,86],null);
    strip(upp,BRK[s],62.9,low?[HK,SHEER]:[HK,x=>mix(HK(x),SHEER(x),.5),SHEER],L,R);
    // the armour shelf where the topsides step in
    B.c=DECK;const xs=[BRK[s],-28,-20,-14,-8,-2,5.9];for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1];K.face([[a,lo(a,HK(a))*s,HK(a)],[b,lo(b,HK(b))*s,HK(b)],[b,upp(b,HK(b))*s,HK(b)],[a,upp(a,HK(a))*s,HK(a)]],.8,[0,0,1])}
    // deck edge bar
    if(!low){B.c=[92,104,122];const e=X.filter(x=>x>BRK[s]&&x<62.6);K.wire([BRK[s],...e].map(x=>[shift(x,SHEER(x)),s*(upp(x,SHEER(x))+.02),SHEER(x)-.05]),.05);K.wire([...X.filter(x=>x<BRK[s]&&x>-121.55),BRK[s]].map(x=>[shift(x,HK(x)),s*(lo(x,HK(x))+.02),HK(x)-.05]),.06)}
    // break of the fo'c'sle
    B.c=s>0?W:L;const b=BRK[s];K.face([[b,0,7.9],[b,upp(b,HK(b))*s,7.9],[b,upp(b,SHEER(b))*s,10.32],[b,0,10.32]],.6,[-1,0,0])}
  // decks
  const dk=(xs,f,hf,s,c,y0=0)=>{B.c=c;for(let i=0;i<xs.length-1;i++){const a=xs[i],b=xs[i+1],P=[[shift(a,hf(a)),y0*s,hf(a)],[shift(b,hf(b)),y0*s,hf(b)],[shift(b,hf(b)),f(b)*s,hf(b)],[shift(a,hf(a)),f(a)*s,hf(a)]];const V=P.map(p=>({p,n:[0,0,1],a:1}));K.emit(V)}};
  for(const s of[1,-1]){const F=[BRK[s],...X.filter(x=>x>BRK[s]+.5)],Q=[...X.filter(x=>x<BRK[s]-.5),BRK[s]];dk(F,x=>upp(x,SHEER(x)),SHEER,s,[138,144,140]);dk(Q.filter(x=>x<=-92),x=>lo(x,HK(x)),HK,s,WOOD);dk(Q.filter(x=>x>=-92),x=>lo(x,HK(x)),HK,s,DECK)}
  // plank lines on the quarterdeck
  if(!low){K.kind('hi',-105,0);B.c=[104,94,82];for(let y=-7;y<=7;y+=.5){let a=-96.5;while(a>-120&&lo(a-.5,7.7)>Math.abs(y)+.3)a-=.5;if(a<-97)K.face([[a,y-.015,HK(-108)+.012],[-96,y-.015,HK(-96)+.012],[-96,y+.015,HK(-96)+.012],[a,y+.015,HK(-108)+.012]],1,[0,0,1])}K.kind('hero',0,0)}}
export function fittings(K){const low=K.low,B=K.B;K.kind('hero',0,0).col(BOOT);
  // side ports
  const row={1:[[9.45,[-5.5,-7.93,-9.15,-17.64,-20.88,-24.48,-28.72,2.1,4.2,6.6,10,12.9,15.4,18,21.1,23,25.4,27.8,29,31.5,33.9,36.1,37.9,39.6,42]],[6.75,[14.2,17.1,19.3,21.2,24,26.9,31.6,33.8,38,43,45.8,-2.3,-3,-7.6,-81,-83.5,-87,-90.4,-92.8,-95,-100.4,-103.5,-114.2,-116,-117.8,-119.6]]],
    '-1':[[9.45,[-24.54,-19.74,-14.93,-14.2,-6.68,-5.49,-1.4,-.1,1,2.8,5.2,7.5,9.9,12.2,14.6,15.9,18.9,20.8,23,25.2,28.5,31.2,33.8,36.5,39.2,41.6]],[6.75,[1.6,2.7,4.9,7.3,11.4,12.6,13.9,19.4,25,-11.8,-12.6,-2.5,-85.2,-80.8,-88.7,-98.5,-105.35,-110.6,-114,-117.45,-119.05,-120.2]]]};
  for(const s of[1,-1])for(const[h,X]of row[s])for(const x of X){if(low&&h<8&&x>-60)continue;const q=side(x,h,s);K.port(q.p.map((v,i)=>v+q.n[i]*.06),q.n,.165,null)}
  B.c=[24,28,34];for(const s of[1]){const q=side(-32.9,9.3,s);K.face([[-33.1,q.p[1]+.02,9.05],[-32.5,q.p[1]+.02,9.05],[-32.5,q.p[1]+.02,9.55],[-33.1,q.p[1]+.02,9.55]],1,[0,1,0])}
  // hawse pipes, cables and bower anchor
  const hw={1:57.3,'-1':57.3};for(const s of[1,-1]){const q=side(57.2,10.65,s),n=q.n,a=un(cr([0,0,1],n)),b=cr(n,a),N=low?8:16,f=(r,e,t)=>[0,1,2].map(i=>q.p[i]+n[i]*e+(a[i]*Math.cos(t)*1.25+b[i]*Math.sin(t))*r);K.col([60,72,94]);for(let i=0;i<N;i++){const t=i/N*6.2832,u=(i+1)/N*6.2832;K.face([f(.62,0,t),f(.62,0,u),f(.5,.18,u),f(.5,.18,t)],1,un([0,1,2].map(j=>n[j]*.5+a[j]*Math.cos(t)+b[j]*Math.sin(t))));K.col([22,24,28]);K.face([f(0,.05,0),f(.5,.18,t),f(.5,.18,u)],.5,n);K.col([60,72,94])}}
  const chain=(P,r)=>{K.col([168,172,176]);let c=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(...sub(b,a)),n=low?Math.max(1,Math.round(l/1.6)):Math.max(1,Math.round(l/.42)),d=un(sub(b,a)),u=un(cr(d,Math.abs(d[2])>.9?[1,0,0]:[0,0,1])),v=cr(d,u);for(let j=0;j<n;j++){const p=[0,1,2].map(k=>mix(a[k],b[k],(j+.5)/n));const w=c++%2?u:v,L2=l/n*.62,e=(x,y)=>[0,1,2].map(k=>p[k]+d[k]*x+w[k]*y);if(low){K.line(e(-L2,0),e(L2,0),r*1.2)}else{const Q=[e(-L2,-r*.6),e(-L2*.55,-r*1.5),e(L2*.55,-r*1.5),e(L2,-r*.6),e(L2,r*.6),e(L2*.55,r*1.5),e(-L2*.55,r*1.5),e(-L2,r*.6)];for(let m=0;m<8;m++)K.line(Q[m],Q[(m+1)%8],r*.5)}}}};
  // two cables leave each bow crossed, and go down to their moorings
  for(const s of[1,-1]){const q=side(57.2,10.65,s).p,u=[q[0]+.3,q[1]+.3*s,q[2]-.2],g=side(60.6,12.2,s).p;const sg=(a,b,sag)=>Array.from({length:7},(_,i)=>{const t=i/6;return[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)-sag*4*t*(1-t)]});chain(sg(u,[63.5,3.6*s,1.2],.2),.14);chain(sg([g[0],g[1]+.12*s,g[2]],[57.5,4.9*s,1.2],.15),.14)}
  // starboard quarter cable
  {const q=side(-113.9,8,-1).p;chain([[q[0],q[1]-.12,q[2]-.1],[-122.6,-7.1,2.6]],.13)}{const q=side(-114,8,1).p;chain([[q[0],q[1]+.12,q[2]-.1],[-114.8,7.6,2.6]],.13);chain([[q[0]-.1,q[1]+.16,q[2]-.1],[-118.2,7.8,2.6]],.13);K.col([40,44,50]);K.turn([q[0],q[1]-.25,q[2]-.12],[0,0,1],[[.75,0],[.8,.06],[.8,.16],[.35,.3],[0,.32]],low?8:14)
    // hoses looped down the side by the brow
    K.col([26,28,30]);for(const[a,b,d]of[[-103.4,-105.8,3.1],[-106,-107.1,1.5],[-108.7,-110.2,3.1]])K.wire(Array.from({length:9},(_,i)=>{const t=i/8,x=mix(a,b,t),h=7.75-d*(1-(2*t-1)**4),p=side(x,h,1);return[p.p[0]+p.n[0]*.14,p.p[1]+p.n[1]*.14,h]}),.065)}
  // name on both quarters
  for(const s of[1,-1]){const q=side(-117.6,7.3,s),d=un([1,(lo(-117,7.3)-lo(-118.2,7.3))/1.2*s,0]),R=s>0?d.map(v=>-v):d;[...'BELFAST'].forEach((c,i)=>{const t=(i-3)*.36,x=-117.6+R[0]*t,p=side(x,7.3,s);K.text(c,[p.p[0]+p.n[0]*.03,p.p[1]+p.n[1]*.03,7.3],R,[0,0,1],.46,[168,40,38],null,'sans')})}
  // boot scraper: rung ladders up the side
  K.kind('hi',45,5).col([50,54,60]);for(const[x,s,a,b]of[[50.5,1,4.4,6.8],[-101.8,1,4.5,6]])for(let h=a;h<b;h+=.3){const p=side(x,h,s).p;K.bar([p[0]-.2,p[1]+.06*s,p[2]],[p[0]+.2,p[1]+.06*s,p[2]],.06,.05)}
  // white pipes run outside the rail on the port side
  K.kind('hero',0,0).col([206,210,214]);const pz=y=>(x,h)=>[x,(x>BRK[1]?upp(x,10):lo(x,HK(x)))+y,h],p=pz(.18);for(const o of low?[0]:[0,.16]){K.wire([...[10.4,4,-2,-8,-14,-20,-27].map(x=>p(x,10.85-o)),p(-27.05,8.35-o),...[-34,-38,-43.6].map(x=>p(x,8.35-o)),p(-44.2,8.1-o),p(-49.5,8.1-o),p(-50.3,8.4-o),...[-56,-62,-70,-78,-86,-94,-100].map(x=>p(x,8.4-o)),p(-103,8.7-o)],.075);}
  if(!low){K.wire([p(10.4,10.85),p(10.5,10.45)],.07);for(const o of[.25,.4,.55])K.wire(sm([[-59.2,10.3],[-59.6,9.2],[-61,8.25],[-63.2,7.95],[-66,8.05],[-71,8.05],[-77,8.05],[-82,8.03],[-84.5,7.75],[-87,8.03],[-93,8.05]],3).map(([x,h])=>p(x-(h>8.1?o*.8:0),h-o)),.045)}
  // fo'c'sle: cable deck, capstans, breakwaters, bollards, vents
  K.kind('hi',45,0);const dh=x=>SHEER(x);for(const s of[1,-1]){chain([[57.5,1.05*s,dh(57)+.1],[52,1.2*s,dh(52)+.1],[46.6,1.25*s,dh(46.6)+.16]],.12);K.col([116,126,140]);K.turn([46,1.25*s,dh(46)],[0,0,1],[[.62,0],[.62,.16],[.42,.28],[.36,.62],[.56,.74],[.56,.84],[.2,.9],[0,.9]],14);K.block(48.6,49.4,1.05*s-.4,1.05*s+.4,dh(49),dh(49)+.45,{b:.05});
    K.col([96,110,134]);for(const x of[38.6,43.4,51.5,27.2])for(const d of[0,.75]){const y=s*(BD(x)-.75);K.turn([x+d,y,dh(x)],[0,0,1],[[.3,0],[.3,.06],[.19,.08],[.18,.5],[.25,.55],[.25,.62],[0,.64]],10)}
    // breakwater
    K.col(s>0?D:L);const P=[[40.8,.2*s,dh(41)],[38.4,4.9*s,dh(38.4)]];for(const e of[0,.06])K.face([[P[0][0]-e,P[0][1],P[0][2]],[P[1][0]-e,P[1][1],P[1][2]],[P[1][0]-e-.25,P[1][1],P[1][2]+.75],[P[0][0]-e-.25,P[0][1],P[0][2]+.95]],1,e?[-.9,0,-.2]:[.9,.3*s,.25])}
  K.col([150,158,168]);K.turn([50.4,0,dh(50)],[0,0,1],[[.5,0],[.5,.12],[.34,.2],[.3,.55],[.48,.66],[.48,.76],[0,.8]],14);for(const[x,y]of[[54,.9],[54,-.9],[43.2,2.4],[43.2,-2.4]])K.turn([x,y,dh(x)],[0,0,1],[[.2,0],[.2,.55],[.42,.62],[.36,.8],[.1,.9],[0,.9]],10);
  // rails right round
  K.kind(low?'hi':'hero',0,0).col(RAIL);for(const s of[1,-1]){const F=[62.2,60,57,53,48,43,38,33,28,24,18,12,6,0,-6,-12,-18,-24,-30].filter(x=>x>BRK[s]+1);K.rails(F.map(x=>[shift(x,SHEER(x)),s*Math.max(.05,upp(x,SHEER(x))-.12),SHEER(x)]));K.rails([-62.5,-68,-74,-80,-86,-92,-97,s>0?-101.5:-96].map(x=>[x,s*(lo(x,HK(x))-.12),HK(x)]));const Q=s>0?[-105.5,-109,-113,-116.5,-119,-120.4,-121.1]:[-99,-103,-108,-113,-116.5,-119,-120.4,-121.1];K.rails([...Q.map(x=>[x,s*Math.max(0,lo(x,HK(x))-.12),HK(x)]),[-121.35,0,HK(-121)]])}
  // staffs, jack and ensign
  K.kind('hero',0,0).col([196,198,200]);K.pipe([62.2,0,12.3],[62.6,0,18.3],.05);K.pipe([62.2,0,14.5],[61,.5,12.2],.03);K.pipe([62.2,0,14.5],[61,-.5,12.2],.03);K.pipe([-121.1,0,8],[-121.9,0,15.75],.06);K.pipe([-121.4,0,10.9],[-119.9,.5,8],.03);K.pipe([-121.4,0,10.9],[-119.9,-.5,8],.03);K.turn([-121.9,0,15.7],[0,0,1],[[.02,0],[.14,.03],[.14,.1],[0,.12]],8);
  flag(K,[62.55,0,16.1],[-1,.28],2.3,1.9,'jack');flag(K,[-121.72,-.02,11.95],[.49,-.87],4.2,3.35,'ens')}
// a hoist blown out along d, drawn in panes so that it hangs in folds
export function flag(K,p,d,w,h,t){const l=Math.hypot(...d),u=[d[0]/l,d[1]/l],n=K.low?10:20,m=K.low?8:16,R=[196,32,44],B=[24,38,96],Wt=[236,236,232];
  const jack=(a,b)=>{const x=a*2-1,y=b*2-1,cx=Math.abs(x),cy=Math.abs(y);if(cy<.2||cx<.1)return R;if(cy<.333||cx<.167)return Wt;const q=Math.abs(cy-cx);return q<.1?R:q<.22?Wt:B},ens=(a,b)=>{if(a<.5&&b>.5)return jack(a*2,b*2-1);return Math.abs(a-.5)<.055||Math.abs(b-.5)<.075?R:Wt};
  const pt=(a,b)=>{const s=Math.sin(a*9+b*1.2)*.17*a*w*.5,r=w*(t==='jack'?.8:.5),g=t==='jack'?-w*.4*a-a*a*h*.15:-w*(.62*a-.04*a*a);return[p[0]+u[0]*a*r-u[1]*s,p[1]+u[1]*a*r+u[0]*s,p[2]+b*h+g]};K.B.m=MAT.PLAIN;
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i/n,b=j/m,e=1/n,f=1/m;K.B.c=(t==='jack'?jack:ens)(a+e/2,b+f/2);const P=[pt(a,b),pt(a+e,b),pt(a+e,b+f),pt(a,b+f)],N=un(cr(sub(P[1],P[0]),sub(P[3],P[0])));K.face(P,1,N);K.face(P.map(q=>[q[0]-N[0]*.01,q[1]-N[1]*.01,q[2]-N[2]*.01]),1,N.map(v=>-v))}}
