// The Palace of Westminster: clock tower, Victoria Tower, central lantern, river pavilions, Westminster Hall. Levels scaled from the river photographs against the known 96.3, 98.5 and 91.4 m.
import{MAT,Frame}from'./builder.js?v=e64df3ad';
import{lump}from'./orders.js?v=e64df3ad';
import{ring,disc}from'./stmartin.js?v=e64df3ad';
import{HONEY,HONEYD,IRON,GOLD,set,pan,plain,ghole,gwin,hood,prism,pinnacle,butt,strg,turret,arc}from'./gothic.js?v=e64df3ad';
const A0=-.1124,T=[Math.cos(A0),Math.sin(A0)],N=[-T[1],T[0]]; // the building's own axes: along the short side, and up its length
const at=(O,u,v)=>[O[0]+T[0]*u+N[0]*v,O[1]+T[1]*u+N[1]*v];
// four faces of a square tower, each as a wall frame with s measured from its centre line
const faces=(O,r)=>[0,1,2,3].map(i=>{const k=[[-1,-1],[1,-1],[1,1],[-1,1]],a=k[i],b=k[(i+1)%4],F=new Frame([at(O,a[0]*r,a[1]*r),at(O,b[0]*r,b[1]*r)]);F.R=null;return F});
export const BEN=[-136.5,-1011.3],VIC=[-191,-1275.4],MID=[-147.4,-1157.2];
export const LANT=[[29516,2.3,50,1],[30137,2.5,52.5,1],[30166,2.7,47],[29481,2.0,38.6],[29566,2.0,42],[30337,2.2,43],[29531,1.6,30.5],[29535,1.9,32.5],[30160,0,0]].filter(l=>l[1]);
const OWN=new Set([23347,23341,23345,23346,23343]);
export function palacePlan(ctx){const{D}=ctx,drop=new Set([29366,29354,29329,29397,29360,29349,29670,30158,23350,30279,30347,30344,30289,29665,30283,29494,29504,...LANT.map(l=>l[0])]);
  const gone=D.b.filter(b=>drop.has(b.i)).map(b=>ctx.un(b.p));
  for(const b of D.b){if(!OWN.has(b.o)&&!OWN.has(b.i)&&!drop.has(b.i))continue;if(drop.has(b.i)){b.hero='pal';continue}b.s='C';b.fx='palace';b.q=null;b.sg=null;b.sty={col:HONEY,mat:MAT.ASHLAR,noShop:1,inner:1,dorm:false,chapel:0,frame:[60,60,62]};if(b.rf!=='flat')b.rf='mansard';if(b.h<4.5){b.nopin=1;b.rf='flat'}
    // walls that leaned on the towers now stand on their own
    const p=ctx.un(b.p);for(let i=0;i<p.length;i++){if(b.e[i]||b.nh[i]>=99)continue;const q=p[(i+1)%p.length],l=Math.hypot(q[0]-p[i][0],q[1]-p[i][1])||1,x=(p[i][0]+q[0])/2+(q[1]-p[i][1])/l*.6,y=(p[i][1]+q[1])/2-(q[0]-p[i][0])/l*.6;if(gone.some(g=>inside(g,x,y)))b.nh[i]=2;if(b.h-b.nh[i]>2.4)b.e[i]=1}}}
const inside=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export function palace(ctx){const{B,raw,colliders}=ctx;ben(ctx);victoria(ctx);middle(ctx);hall(ctx);pavilions(ctx);const w=(O,r)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(k=>at(O,k[0]*r,k[1]*r));for(let i=0;i<4;i++)colliders.push(['w',...q[i],...q[(i+1)%4]])};w(BEN,6.8)}
const NUM=[3,1,2,3,3,2,3,4,4,3,2,3];
function dial(ctx,F,h){const{B}=ctx,low=B.low,c=F.L/2,R=3.45,d=.1,lit=ctx.opt.bake?0:46;set(B,MAT.PLAIN,[238,236,224]);B.emis=lit;disc(B,F,c,h,R,d,low?20:40);B.emis=0;set(B,MAT.PLAIN,[22,32,58]);const D=d+.03;
  for(const[a,b]of[[3.38,3.5],[2.86,2.93],[2.02,2.1],[1.0,1.05]])ring(B,F,c,h,a,b,d,D,low?20:40);
  for(let i=0;i<12;i++){const a=i/12*6.2832,sx=Math.sin(a),cy=Math.cos(a),n=NUM[i],bar=(u,r0,r1,w)=>B.q(F,...[[u-w,r0],[u+w,r0],[u+w,r1],[u-w,r1]].map(p=>[c+p[0]*cy+p[1]*sx,h-p[0]*sx+p[1]*cy,D]),[0,0,1]);for(let k=0;k<n;k++)bar((k-(n-1)/2)*.17,2.14,2.82,.045);bar(0,1.05,2.02,.03);if(!low)for(let m=0;m<5;m++){const e=(i*5+m)/60*6.2832,X=Math.sin(e),Y=Math.cos(e);B.q(F,...[[-.03,2.93],[.03,2.93],[.03,3.38],[-.03,3.38]].map(p=>[c+p[0]*Y+p[1]*X,h-p[0]*X+p[1]*Y,D]),[0,0,1])}}
  // five past three
  set(B,MAT.PLAIN,[14,20,40]);for(const[a,l,w]of[[(3+5/60)/12*6.2832,2.05,.17],[5/60*6.2832,3.25,.12]]){const X=Math.sin(a),Y=Math.cos(a);B.q(F,...[[-w,-.7],[w,-.7],[w*.45,l],[-w*.45,l]].map(p=>[c+p[0]*Y+p[1]*X,h-p[0]*X+p[1]*Y,D+.06]),[0,0,1])}disc(B,F,c,h,.26,D+.1,10)}
function ben(ctx){const{B,raw}=ctx,O=BEN,g=raw(...O)-.4,Z=h=>g+h,low=B.low;B.sel(...O,'hero');B.bake=true;const r=6.1;
  set(B,MAT.ASHLAR,HONEY);const tiers=[0,4.6,12.0,18.6,25.6,31.2,37.0,45.0];
  for(const F of faces(O,r)){B.sel(...O,'hero');const c=F.L/2;
    tiers.forEach((h,i)=>{if(i===7)return;const y0=Z(h),y1=Z(tiers[i+1]);set(B,MAT.ASHLAR,HONEY);if(!i){B.panel(F,0,F.L,y0-1,y1);return}
      // three bays between the corner piers, each a pair of tall slits set in panelling
      for(let k=-1;k<2;k++){const m=c+k*2.75;pan(B,.46,Math.min(5.9,(y1-y0)*.5));B.panel(F,m-1.375,m-.62,y0,y1);B.panel(F,m+.62,m+1.375,y0,y1);B.panel(F,m-.12,m+.12,y0,y1);plain(B);for(const e of[-1,1]){const x=m+e*.37,a=Math.min(m+e*.12,m+e*.62),z=Math.max(m+e*.12,m+e*.62);ghole(B,F,a,z,x,.17,y0+.9,y1-1.1,.3,y0,y1);if(low){set(B,MAT.PLAIN,[34,33,34]);B.panel(F,x-.17,x+.17,y0+.9,y1-.8,-.05);set(B,MAT.ASHLAR,HONEY)}else gwin(B,F,x,.17,y0+.9,y1-1.1,.3,{dp:.3,lod:1,seed:i*7+k})}}
      for(const x of[0,F.L-1.975]){pan(B,.48,3);B.panel(F,x,x+1.975,y0,y1);plain(B)}});
    B.bake=true;for(let k=-1.5;k<2;k++)butt(B,F,c+k*2.75,.36,.24,Z(4.6),Z(45));for(const h of tiers.slice(1,7))strg(B,F,0,F.L,Z(h)-.2,.46,.3)
    // moulded base courses
    ;B.mould(F,0,F.L,[[.9,Z(-1)],[.9,Z(1.1)],[.62,Z(1.5)],[.62,Z(3.8)],[.2,Z(4.5)],[0,Z(4.6)]],{m0:1,m1:1})}
  // corner piers, stepped octagons
  for(const u of[-1,1])for(const v of[-1,1]){const p=at(O,u*(r-.55),v*(r-.55));set(B,MAT.ASHLAR,HONEY);pan(B,.5,3.6);prism(B,...p,8,A0,[[1.2,Z(-1)],[1.2,Z(5)],[1.02,Z(5.6)],[1.02,Z(45.5)]]);plain(B);for(const h of tiers.slice(1,7))prism(B,...p,8,A0,[[1.02,Z(h)-.2],[1.26,Z(h)],[1.26,Z(h)+.14],[1.02,Z(h)+.34]])}
  // the clock stage steps out on a row of little arches
  const R=7.0;for(const F of faces(O,R)){const c=F.L/2,L=F.L,W=4.5;set(B,MAT.ASHLAR,HONEY);B.bake=true;B.mould(F,0,L,[[-.95,Z(45)],[-.6,Z(45.9)],[-.15,Z(46.6)],[.18,Z(46.8)],[.18,Z(47.1)],[0,Z(47.3)]],{m0:1,m1:1});
    const n=low?7:13;for(let i=0;i<n;i++){const s=(i+.5)*L/n;B.box(F,s-.1,s+.1,Z(45.1),Z(46.7),-.9,-.05,'flrb')}
    // arcade below the dial
    B.panel(F,0,L,Z(47.3),Z(47.6));for(let i=0;i<9;i++){const w=2*W/9,s=c-W+(i+.5)*w;ghole(B,F,s-w/2,s+w/2,s,w*.32,Z(47.75),Z(48.9),.36,Z(47.6),Z(49.7));gwin(B,F,s,w*.32,Z(47.75),Z(48.9),.36,{blind:1,dp:.4,lod:1})}
    pan(B,.5,3);for(const[a,z]of[[0,c-W],[c+W,L]]){B.panel(F,a,z,Z(47.6),Z(59.6))}plain(B);B.panel(F,c-W,c+W,Z(49.7),Z(59.6),-.05);
    strg(B,F,0,L,Z(49.45),.35,.26);
    // the gilded square and the dial
    const D=54.55;set(B,MAT.PLAIN,[52,44,26]);B.panel(F,c-4.1,c+4.1,Z(D-4.1),Z(D+4.1),.02);B.flag=12;B.c=GOLD;for(const[k,t,x]of[[4.35,.28,.26],[3.98,.12,.14]]){B.box(F,c-k,c+k,Z(D+k-t),Z(D+k),0,x,'flrtb');B.box(F,c-k,c+k,Z(D-k),Z(D-k+t),0,x,'flrtb');B.box(F,c-k,c-k+t,Z(D-k),Z(D+k),0,x,'flr');B.box(F,c+k-t,c+k,Z(D-k),Z(D+k),0,x,'flr')}ring(B,F,c,Z(D),3.5,3.78,0,.16,low?20:40);for(const e of[-1,1])for(const f of[-1,1]){ring(B,F,c+e*3.12,Z(D)+f*3.12,.3,.46,0,.12,8);lump(B,F,c+e*3.12,Z(D)+f*3.12,.24,.24,.14)}B.flag=0;dial(ctx,F,Z(D));B.bake=true;
    // cresting over the dial, belfry arcade
    set(B,MAT.ASHLAR,HONEY);B.mould(F,0,L,[[0,Z(59.3)],[.2,Z(59.5)],[.5,Z(59.75)],[.5,Z(60)],[.1,Z(60.2)],[-.25,Z(60.3)]],{m0:1,m1:1});B.flag=12;B.c=GOLD;if(!low)for(let i=0;i<22;i++){const s=c-4.2+(i+.5)*8.4/22;B.box(F,s-.07,s+.07,Z(59.05),Z(59.45),0,.24,'flrb')}B.flag=0;set(B,MAT.ASHLAR,HONEY)}
  const R2=6.55;for(const F of faces(O,R2)){const L=F.L,n=7,w=(L-3)/n;set(B,MAT.ASHLAR,HONEY);pan(B,.5,3);B.panel(F,0,1.5,Z(60.2),Z(64.6));B.panel(F,L-1.5,L,Z(60.2),Z(64.6));plain(B);for(let i=0;i<n;i++){const s=1.5+(i+.5)*w;ghole(B,F,s-w/2,s+w/2,s,w*.36,Z(60.9),Z(63),.62,Z(60.2),Z(64.6));gwin(B,F,s,w*.36,Z(60.9),Z(63),.62,{open:1,dp:.6,lod:1});butt(B,F,s-w/2,.22,.18,Z(60.4),Z(64.3))}
    set(B,MAT.PLAIN,[40,38,36]);B.panel(F,1.4,L-1.4,Z(60.6),Z(64.3),-.85);set(B,MAT.ASHLAR,HONEY);B.mould(F,0,L,[[0,Z(64.2)],[.18,Z(64.4)],[.3,Z(64.7)],[.62,Z(65.05)],[.62,Z(65.3)],[.3,Z(65.5)]],{m0:1,m1:1});if(!low){B.flag=12;B.c=GOLD;for(let i=0;i<30;i++){const s=(i+.5)*(L+1)/30-.5;B.box(F,s-.05,s+.05,Z(65.3),Z(65.85),.38,.5,'flrt')}B.flag=0}}
  for(const u of[-1,1])for(const v of[-1,1]){set(B,MAT.ASHLAR,HONEY);const p=at(O,u*7.05,v*7.05);prism(B,...p,8,A0,[[.05,Z(46)],[.62,Z(47.4)],[.62,Z(59.8)]]);pinnacle(B,...p,Z(59.8),.4,4.4,{a:A0,vane:1});const q=at(O,u*6.7,v*6.7);B.flag=12;B.m=MAT.PLAIN;B.c=GOLD;B.lathe(...q,[[.06,Z(65.3)],[.05,Z(69.2)],[.16,Z(69.3)],[0,Z(69.6)]],5);B.flag=0}
  // lower roof: concave, iron, with two rows of lucarnes
  const roof=P=>{set(B,MAT.LEAD,IRON);prism(B,...O,4,A0,P)};roof([[7.0,Z(65.4)],[6.35,Z(66.0)],[5.75,Z(67.2)],[5.2,Z(68.5)],[4.7,Z(69.9)],[4.25,Z(71.3)],[4.1,Z(71.9)]]);
  const luc=(R,h,n,w,sl)=>{for(const F of faces(O,R)){for(let i=0;i<n;i++){const s=F.L/2+(i-(n-1)/2)*w;set(B,MAT.LEAD,IRON);B.box(F,s-.24,s+.24,h,h+.75,-sl,.12,'flr');set(B,MAT.PLAIN,[20,20,22]);B.panel(F,s-.14,s+.14,h+.06,h+.7,.14);B.flag=12;B.c=GOLD;for(const e of[-1,1])B.q(F,[s+e*.34,h+.68,.2],[s,h+1.25,.2],[s,h+1.25,-sl-.3],[s+e*.34,h+.68,-sl-.3],[e*.75,.62,0],'t');B.flag=0;set(B,MAT.LEAD,IRON);B.tri(...[[s-.3,h+.7],[s+.3,h+.7],[s,h+1.2]].map(p=>B.fv(F,p[0],p[1],.16,0,0,1,p[0],p[1],.9)))}}};
  luc(6.0,Z(66.6),low?3:5,1.75,.9);luc(5.05,Z(68.9),low?2:4,1.7,.8);
  // gilded lantern
  for(const F of faces(O,3.95)){const L=F.L;B.flag=12;set(B,MAT.PLAIN,GOLD);B.mould(F,0,L,[[.05,Z(71.6)],[.55,Z(71.9)],[.55,Z(72.15)],[.1,Z(72.3)]],{m0:1,m1:1});if(!low)for(let i=0;i<18;i++){const s=(i+.5)*(L+.8)/18-.4;B.box(F,s-.05,s+.05,Z(72.15),Z(72.9),.38,.48,'flrt')}}
  for(const F of faces(O,3.45)){const L=F.L,n=6,w=L/n;B.flag=12;set(B,MAT.PLAIN,[206,160,66]);for(let i=0;i<=n;i++)B.box(F,i*w-.15,i*w+.15,Z(72.3),Z(77),-.3,i%6?.1:.2,'flr');for(let i=0;i<n;i++){const s=(i+.5)*w;ghole(B,F,s-w/2+.1,s+w/2-.1,s,w*.33,Z(73.4),Z(75.7),.6,Z(72.3),Z(77.3),-.08)}B.flag=0;set(B,MAT.PLAIN,[36,32,24]);B.panel(F,.2,L-.2,Z(73),Z(76.6),-.6);B.flag=12;B.c=GOLD;B.mould(F,0,L,[[0,Z(76.9)],[.2,Z(77.2)],[.62,Z(77.6)],[.66,Z(78)],[.4,Z(78.15)]],{m0:1,m1:1});if(!low)for(let i=0;i<20;i++){const s=(i+.5)*(L+1)/20-.5;B.box(F,s-.04,s+.04,Z(77.9),Z(78.5),.46,.55,'flrt')}B.flag=0}
  roof([[3.95,Z(78)],[3.3,Z(78.9)],[2.75,Z(80.3)],[2.15,Z(82.2)],[1.6,Z(84.4)],[1.1,Z(86.9)],[.66,Z(89.6)],[.4,Z(91.4)]]);if(!low){luc(3.05,Z(79.5),3,1.3,.5);luc(2.2,Z(82),2,1.2,.4);luc(1.5,Z(84.8),1,1,.3)}
  for(const u of[-1,1])for(const v of[-1,1]){const q=at(O,u*4.1,v*4.1);B.flag=12;B.m=MAT.PLAIN;B.c=GOLD;B.lathe(...q,[[.05,Z(72)],[.04,Z(82)],[.12,Z(82.1)],[0,Z(82.3)]],5);B.flag=0}
  B.flag=12;B.m=MAT.PLAIN;B.c=GOLD;B.lathe(...O,[[.42,Z(91.2)],[.6,Z(91.6)],[.3,Z(91.9)],[.16,Z(92.4)],[.14,Z(93)],[.42,Z(93.4)],[.42,Z(93.7)],[.12,Z(94.1)],[.09,Z(95.2)],[.2,Z(95.4)],[.05,Z(95.7)],[0,Z(96.3)]],8);for(const F of[new Frame([at(O,-1,0),at(O,1,0)]),new Frame([at(O,0,-1),at(O,0,1)])]){F.R=null;B.box(F,.35,1.65,Z(94.5),Z(94.62),-.05,.05,'flrtb')}B.flag=0;B.bake=false}
function victoria(ctx){const{B,raw,triF}=ctx,O=VIC,g=raw(-191,-1290)-.3,Z=h=>g+h,low=B.low;B.sel(...O,'hero');B.bake=true;const R=9.3,tr=2.75;let sd=3;
  faces(O,R).forEach((F,fi)=>{B.sel(...O,'hero');const c=F.L/2,L=F.L,W=6.1,bw=4.05;set(B,MAT.ASHLAR,HONEY);
    // great arch at the foot, open to the south and west
    const aw=4.6;pan(B,.6,3.4);ghole(B,F,0,L,c,aw,Z(-1),Z(9.2),7,Z(-1),Z(18));plain(B);for(let k=0;k<3;k++){hood(B,F,c,aw-k*.45,Z(9.2),7-k*.5,.3,.12,{d:-k*.5});}gwin(B,F,c,aw,Z(-1),Z(9.2),7,{dp:1.9,gl:1.9,n:5,t:[.5,.99],flat:1,tr:2,mw:.24,mp:.3,seed:9});set(B,MAT.ASHLAR,HONEY);for(const e of[-1,1]){ring(B,F,c+e*4.6,Z(15.3),.75,1,0,.16,12);lump(B,F,c+e*4.6,Z(15.3),.5,.5,.25)}
    strg(B,F,0,L,Z(17.6),.5,.35);
    // statues in their niches, the monarch at the middle
    pan(B,.9,2.6);B.panel(F,0,L,Z(18),Z(25.6));plain(B);for(let i=-4;i<5;i++){const s=c+i*1.32,h=i?19.4:19.2,k=i?1:1.35;B.box(F,s-.42*k,s+.42*k,Z(h-.7),Z(h),0,.42,'flrtb');B.box(F,s-.4*k,s+.4*k,Z(h+2.6*k),Z(h+3.1*k),0,.44,'flrb');if(!low){B.c=[196,176,136];const q=F.at(s,.24);B.lathe(q[0],q[1],[[.3*k,Z(h)],[.26*k,Z(h)+.9*k],[.29*k,Z(h)+1.45*k],[.2*k,Z(h)+1.72*k],[.09*k,Z(h)+1.8*k],[.15*k,Z(h)+1.95*k],[.13*k,Z(h)+2.15*k],[0,Z(h)+2.25*k]],7);B.c=HONEY}pinnacle(B,...F.at(s,.2).slice(0,2),Z(h+3.1*k),.24*k,1.7*k,{a:A0,square:1})}
    strg(B,F,0,L,Z(25.3),.45,.3);
    const tall=(y0,sp,r,y1,og)=>{for(let k=-1;k<2;k++){const m=c+k*bw,ww=1.42;set(B,MAT.ASHLAR,HONEY);pan(B,.45,4);ghole(B,F,k<0?0:m-bw/2,k>0?L:m+bw/2,m,ww,Z(y0),Z(sp),r,Z(y0-(og?1.6:.4)),Z(y1));plain(B);gwin(B,F,m,ww,Z(y0),Z(sp),r,{dp:1.15,gl:1.1,n:3,t:[.36],heads:0,flat:0,tr:1,mw:.2,seed:sd++});set(B,MAT.ASHLAR,HONEY);hood(B,F,m,ww,Z(sp),r,.26,.26,{ogee:og?3.2:0});hood(B,F,m,ww-.24,Z(sp),r-.2,.2,.05,{d:-.35})}for(const k of[-1.5,-.5,.5,1.5])butt(B,F,c+k*bw,.42,.3,Z(y0-.4),Z(y1))};
    tall(26.4,36.6,1.7,39.2,0);
    const arcade=(y0,y1)=>{for(let i=0;i<12;i++){const w=bw*3/12,s=c-bw*1.5+(i+.5)*w;ghole(B,F,s-w/2,s+w/2,s,w*.32,Z(y0+.5),Z(y1-.95),.4,Z(y0),Z(y1));gwin(B,F,s,w*.32,Z(y0+.5),Z(y1-.95),.4,{open:1,dp:.6,lod:1});set(B,MAT.PLAIN,[38,33,27]);B.panel(F,s-w/2,s+w/2,Z(y0+.4),Z(y1-.4),-.6);set(B,MAT.ASHLAR,HONEY)}pan(B,.45,2);B.panel(F,0,c-bw*1.5,Z(y0),Z(y1));B.panel(F,c+bw*1.5,L,Z(y0),Z(y1));plain(B)};
    // shields, arcade, panels
    pan(B,.96,1.75);B.panel(F,0,L,Z(39.2),Z(42.8));plain(B);if(!low)for(let i=-1;i<2;i++)for(const e of[-1,0,1]){const s=c+i*bw+e*1.2;B.box(F,s-.42,s+.42,Z(39.7),Z(41.3),0,.16,'flrt');lump(B,F,s,Z(40.6),.34,.55,.22,.1)}strg(B,F,0,L,Z(41.9),.4);
    arcade(42.8,46);strg(B,F,0,L,Z(46),.4,.3);pan(B,.6,1.4);B.panel(F,0,L,Z(46.3),Z(48.1));plain(B);tall(49.7,60.2,2.2,65.8,1);strg(B,F,0,L,Z(65.8),.4,.3);arcade(66.1,69.4);strg(B,F,0,L,Z(69.4),.4,.3);pan(B,.72,1.4);B.panel(F,0,L,Z(69.7),Z(74));plain(B);strg(B,F,0,L,Z(71.7),.3,.2);strg(B,F,0,L,Z(73.8),.45,.4);
    // pierced parapet rising in three steps
    for(let k=-1;k<2;k++){const m=c+k*bw;for(let i=0;i<4;i++){const w=bw/4,s=m-bw/2+(i+.5)*w,hh=(i===1||i===2)?78:76.8;for(const G of[0,1]){ghole(B,F,s-w/2,s+w/2,s,w*.33,Z(74.7),Z(hh-1.6),.42,Z(74.2),Z(hh),-.0-G*.4)}B.box(F,s-w/2,s+w/2,Z(hh),Z(hh)+.18,-.45,.08,'flrtb')}hood(B,F,m,1.0,Z(77.8),1,.16,.1,{ogee:1.6});pinnacle(B,...F.at(m-bw/2,.1).slice(0,2),Z(74.2),.26,7,{a:A0})}
    if(!low)pinnacle(B,...F.at(c+bw*1.5,.1).slice(0,2),Z(74.2),.26,7,{a:A0})});
  // roof with its gilt cresting and the iron crown under the flagstaff
  set(B,MAT.LEAD,[62,64,70]);prism(B,...O,4,A0,[[8.7,Z(74.2)],[8.5,Z(76)],[6.3,Z(81.5)],[0.01,Z(81.7)]]);for(const F of faces(O,6.3)){B.flag=12;set(B,MAT.PLAIN,GOLD);const L=F.L,n=low?12:26;B.box(F,0,L,Z(81.4),Z(81.65),-.05,.12,'flrtb');for(let i=0;i<n;i++){const s=(i+.5)*L/n;B.box(F,s-.07,s+.07,Z(81.6),Z(82.9),0,.08,'flrt')}B.box(F,0,L,Z(82.3),Z(82.45),-.02,.1,'ftb');B.flag=0}
  for(const i of[0,1,2,3]){const a=[[-1,-1],[1,-1],[1,1],[-1,1]][i],p=at(O,a[0]*3.4,a[1]*3.4);set(B,MAT.LEAD,[40,42,46]);pinnacle(B,...p,Z(81.6),.32,8,{a:A0,vane:1});B.flag=12;set(B,MAT.PLAIN,GOLD);const F=new Frame([at(O,0,0),p]);F.R=null;for(const d of[-.12,.12])B.q(F,[.3,Z(92.6),d],[.3,Z(91.7),d],[F.L,Z(82.6),d],[F.L,Z(83.8),d],[0,0,Math.sign(d)]);B.flag=0}
  set(B,MAT.PLAIN,[44,46,50]);B.lathe(...O,[[.55,Z(81.6)],[.5,Z(93)],[.24,Z(94)],[.17,Z(117.5)]],low?6:10);B.flag=12;B.c=GOLD;B.lathe(...O,[[.6,Z(92.4)],[.75,Z(93)],[.75,Z(93.8)],[.3,Z(94.6)]],8);B.lathe(...O,[[.17,Z(117.4)],[.5,Z(118)],[.6,Z(118.6)],[.2,Z(119.3)],[0,Z(119.8)]],8);B.flag=0;
  flag(ctx,O[0],O[1],Z(110.5),5.4,3.0);
  const str=[17.6,25.3,41.9,46,48.2,65.8,69.4,73.8].map(Z);for(const u of[-1,1])for(const v of[-1,1])turret(B,...at(O,u*R,v*R),tr,A0,{y0:Z(-1),y1:Z(80),str,st:[[5.2,.98],[5.4,.8]],cap:7.6,crown:.72,pw:.55,ph:4.2});B.bake=false}
// Union Flag, drawn in cloth: three folds, stripes laid over the blue
export function flag(ctx,x,y,h,w,hh,o={}){const{B}=ctx,b=B.bake;B.bake=false;const n=B.low?6:12,az=o.az??-.5,cx=Math.cos(az),cy=Math.sin(az);B.flag=0;const P=(u,v,s)=>{const f=u*w,z=Math.sin(u*7+v*1.2)*.22*Math.sqrt(u)*w/5;return[x+cx*f-cy*(z+s),y+cy*f+cx*(z+s),h-u*u*hh*.35+v*hh]};
  const band=(a,b,c,d,col,s)=>{set(B,MAT.PLAIN,col);for(let i=0;i<n;i++)for(const e of[-1,1]){const t=i/n,q=(i+1)/n,g=(k,y0,y1)=>{const U=a+(c-a)*k;return[P(U,y0+0,e*s),P(U,y1,e*s)]};const[p0,p1]=g(t,b[0]+(d[0]-b[0])*t,b[1]+(d[1]-b[1])*t),[q0,q1]=g(q,b[0]+(d[0]-b[0])*q,b[1]+(d[1]-b[1])*q),V=p=>B.v(p[0],p[1],p[2],-cy*e,cx*e,.1,p[0],p[2],1/2048,1/2048,1),A=[p0,q0,q1,p1].map(V);B.tri(A[0],A[1],A[2]);B.tri(A[0],A[2],A[3])}};
  if(o.col){band(0,[0,1],1,[0,1],o.col,.004)}else{const W=[232,230,224],R=[186,24,38];band(0,[0,1],1,[0,1],[28,42,104],.004);band(0,[-.02,.16],1,[.84,1.02],W,.008);band(0,[.84,1.02],1,[-.02,.16],W,.008);band(0,[.0,.07],1,[.93,1.0],R,.011);band(0,[.93,1.0],1,[.0,.07],R,.011);band(0,[.33,.67],1,[.33,.67],W,.014);band(.415,[0,1],.585,[0,1],W,.014);band(0,[.4,.6],1,[.4,.6],R,.018);band(.45,[0,1],.55,[0,1],R,.018)}B.bake=b}
// Levels and widths read from a river panorama (Diliff, 2007) through a camera solved on the clock tower; heights are metres above sea level.
function middle(ctx){const{B}=ctx,O=MID,low=B.low;B.sel(...O,'hero');B.bake=true;set(B,MAT.ASHLAR,HONEY);const oct=(r,f)=>{for(let i=0;i<8;i++){const m=A0+i*Math.PI/4,k=r/Math.cos(Math.PI/8),P=t=>[O[0]+Math.cos(t)*k,O[1]+Math.sin(t)*k],F=new Frame([P(m-Math.PI/8),P(m+Math.PI/8)]);F.R=null;f(F,i,P(m+Math.PI/8))}};
  const out=(p,k)=>[O[0]+(p[0]-O[0])*k,O[1]+(p[1]-O[1])*k];
  // the octagonal hall, its roof rising to the lantern
  oct(9.4,F=>{pan(B,.6,3);B.panel(F,0,F.L,7.6,30);plain(B);strg(B,F,0,F.L,29.4,.5,.35)});set(B,MAT.LEAD,IRON);prism(B,...O,8,A0,[[9.2,29.8],[6.4,34]]);
  // great lantern: two tall lights in each of eight faces
  oct(5.6,(F,i,p)=>{const L=F.L,c=L/2;set(B,MAT.ASHLAR,HONEY);B.panel(F,0,L,31,36.6);for(let k=0;k<2;k++){const s=c+(k-.5)*1.62;ghole(B,F,k?c:0,k?L:c,s,.5,37.6,49.2,.9,36.6,51);gwin(B,F,s,.5,37.6,49.2,.9,{n:2,t:[.36,.7],dp:.5,seed:i*3+k,mw:.12,flat:1,tr:low?0:1})}strg(B,F,0,L,36.9,.42,.3);strg(B,F,0,L,50.2,.42,.35);pan(B,.5,1.2);B.panel(F,0,L,51,52,.1);plain(B);B.box(F,0,L,51.9,52.1,-.35,.16,'ftb');
    // clasping buttress at each angle, and a pinnacle standing free of it on a flying strut
    prism(B,...p,8,A0,[[.95,30],[.95,37],[.72,39],[.72,45.4],[.5,46.6],[.5,51.6]]);pinnacle(B,...p,51.4,.42,4.6,{a:A0,vane:1});
    const q=out(p,1.11);prism(B,...q,8,A0,[[.62,31],[.62,38.6],[.36,40],[.36,46.4]]);pinnacle(B,...q,46.2,.3,4.8,{a:A0});
    for(const z of[41.5,46])beam(B,p,q,z,.2)});
  // steep gabled slope up to the small lantern
  set(B,MAT.ASHLAR,HONEY);prism(B,...O,8,A0,[[5.1,51.6],[4.3,52.6],[2.95,55.4]]);
  oct(4.0,(F,i,p)=>{pinnacle(B,...out(p,.97),52,.26,5,{a:A0})});
  oct(2.55,(F,i,p)=>{const L=F.L,c=L/2;set(B,MAT.ASHLAR,HONEY);for(let k=0;k<2;k++){const s=c+(k-.5)*.84;for(const d of[0,-.4])ghole(B,F,k?c:0,k?L:c,s,.29,55.9,60.1,.55,54.8,62.2,d);gwin(B,F,s,.29,55.9,60.1,.55,{open:1,dp:.4,n:1,t:[.5],gl:.35,tr:0})}strg(B,F,0,L,61.6,.34,.25);prism(B,...p,6,0,[[.3,54.6],[.26,62.4]]);pinnacle(B,...p,62.2,.24,3.8,{a:A0});
    const q=out(p,1.24);prism(B,...q,6,0,[[.17,54],[.13,60]]);pinnacle(B,...q,59.9,.15,2.9,{a:A0});beam(B,p,q,58.4,.13)});
  // crown stage, then the crocketed spire
  set(B,MAT.ASHLAR,HONEY);prism(B,...O,8,A0,[[2.55,62.2],[2.25,62.7],[1.85,65.9],[2.05,66.1],[2.05,66.4],[1.5,66.6]]);
  const P=[[1.5,66.5]],m=low?4:11;for(let i=0;i<=m;i++){const t=i/m,r=1.5*(1-t)+.11;P.push([r,66.8+t*10.6]);if(!low&&i<m)P.push([r+.09,66.95+t*10.6],[r*.97,67.15+t*10.6])}prism(B,...O,8,A0,P);B.flag=12;B.m=MAT.PLAIN;B.c=GOLD;B.lathe(...O,[[.1,77.2],[.26,77.6],[.07,78],[.05,79.4],[0,80]],6);B.flag=0;B.bake=false}
function beam(B,p,q,z,t){const F=new Frame([p,q]);F.R=null;B.box(F,0,F.L,z-t,z+t,-t*.6,t*.6,'fbtd')}
// The ventilation lanterns: square stages stepping in under a leaded spirelet, each to its own silhouette in the same panorama.
// st: [foot, head, half-side, kind] from the bottom up; kind w = lights, o = open, s = plain panelled.
const VENTS={
  30137:{st:[[20,38.8,2.6,'w',35.6],[39.8,43.5,1.6,'s'],[45,47.4,.98,'o']],tip:52.2,c:0},
  30166:{st:[[20,43.9,3.25,'o',39.2],[46.2,50.4,1.1,'s']],tip:53.2,c:1},
  29516:{st:[[20,37,1.85,'w',31.4],[37.3,43.2,1.3,'s'],[43.5,46.2,.78,'s'],[46.3,48.4,.38,'o']],tip:50.4,c:0},
  30337:{st:[[20,30.5,2.15,'s'],[32.2,36.6,1.7,'s'],[37.2,39.3,.98,'s'],[39.4,41.8,.46,'o']],tip:44.6,c:1},
  29566:{st:[[18,38.2,2.3,'w',33]],tip:0,c:0}};
function vent(ctx,q,V){const{B}=ctx,low=B.low,col=V.c?[74,80,88]:[206,198,178],mt=V.c?MAT.LEAD:MAT.ASHLAR;B.sel(...q,'hero');const bk=B.bake;B.bake=false;const n=V.st.length;
  V.st.forEach(([a,b,r,k,lo],j)=>{for(const F of faces(q,r)){const L=F.L,c=L/2;F.R=null;set(B,mt,col);if(k==='s'){pan(B,.3,1.4);B.panel(F,0,L,a,b);plain(B)}else{const z0=lo??a+.3,z1=b-.9,m=r>1.2?(r>2.9?4:3):1,w=L/m;B.panel(F,0,L,a,z0-.3);for(let i=0;i<m;i++){const s=(i+.5)*w;for(const d of k==='o'?[0,-.25]:[0])ghole(B,F,i*w,(i+1)*w,s,w*.27,z0,z1-w*.3,w*.4,z0-.3,b,d);gwin(B,F,s,w*.27,z0,z1-w*.3,w*.4,k==='o'?{open:1,dp:.25,n:1,tr:0}:{n:2,dp:.3,seed:i,tr:0,t:[.5]})}}B.box(F,0,L,b-.3,b,-.2,.14,'ftb')}
    for(const u of[-1,1])for(const v of[-1,1]){const p=at(q,u*r,v*r),t=Math.max(.1,r*.09);set(B,mt,col);prism(B,...p,low?4:8,A0,[[t*1.5,a],[t*1.5,b-.2],[t,b+.1]]);pinnacle(B,...p,b,t,Math.max(.7,r*.75),{a:A0})}
    const nx=V.st[j+1];set(B,MAT.LEAD,V.c?[62,68,76]:IRON);if(nx)skirt(B,q,r*.96,b-.1,nx[2],nx[0]+.3);else if(V.tip){skirt(B,q,r*1.04,b-.1,.12,b+(V.tip-b)*.62,r>.9?.34:.5);B.lathe(...q,[[.07,b+(V.tip-b)*.55],[.05,V.tip-.3],[.12,V.tip-.2],[0,V.tip]],5)}else skirt(B,q,r*.96,b-.5,r*.3,b-.2)});B.bake=bk}
// a square roof with swept sides from one half-side to another
function skirt(B,q,r0,z0,r1,z1,k=.38){const P=[];for(const[t,e]of[[0,0],[.45,0],[1,0]]){const r=r0+(r1-r0)*(t===.45?.45+k*.5:t);P.push([r,z0+(z1-z0)*t])}prism(B,...q,4,A0,P)}
// ---------------------------------------------------------------- Westminster Hall: the old stone barn under its great slate roof
function hall(ctx){const{B,raw}=ctx,Q=[[-174.93,-1070.39],[-197.32,-1066.44],[-210.39,-1139.56],[-188.02,-1143.45]],g=4.4,low=B.low,HW=ctx.hallWest,E=HW?17.05:g+15.2,RG=HW?27:g+28.0,OLD=[186,172,140];B.bake=true;
  const wall=(a,b)=>{const F=new Frame([a,b],0,0);F.hb=2;F.R=B.rect(F.L,E+1.6-F.hb,1.2);F.R.y0=F.hb;F.R.pts=[a,b];return F},mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];let sd=5;
  // slopes (ridge runs north to south)
  const N0=mid(Q[0],Q[1]),S0=mid(Q[2],Q[3]);B.sel(...mid(N0,S0),'base');
  for(const[a,b]of HW?[[Q[3],Q[0]]]:[[Q[1],Q[2]],[Q[3],Q[0]]]){const F=wall(a,b);set(B,MAT.SLATE,[98,96,88]);const W=11.4,l=Math.hypot(W,RG-E);const m=HW?0:8;for(let i=0;i<m;i++){const s=F.L*i/m,z=F.L*(i+1)/m;B.R=null;const R=F.R;F.R=null;B.q(F,[s,E-.3,.1],[z,E-.3,.1],[z,RG,-W],[s,RG,-W],[0,W/l,(RG-E)/l],'f');F.R=R}
    set(B,MAT.ASHLAR,OLD);B.panel(F,0,F.L,F.hb,E+.9);B.q(F,[0,E-.6,-.5],[F.L,E-.6,-.5],[F.L,E+.9,-.5],[0,E+.9,-.5],[0,0,-1]);B.box(F,0,F.L,E+.85,E+.95,-.55,.1,'ftb');strg(B,F,0,F.L,E-.5,.5,.3);const nm=Math.round(F.L/3.2);for(let i=0;i<nm;i++){const s=(i+.5)*F.L/nm;B.box(F,s-.95,s+.95,E+.9,E+1.75,-.55,.1,'flrtb')}
    if(a===Q[1])for(let i=0;i<12;i++){const s=(i+.5)*F.L/12;B.sel(...F.at(s,0).slice(0,2),'hi');hood(B,F,s,1.35,E-3.6,1.4,.2,.18);set(B,MAT.ASHLAR,OLD);B.bake=false;gwinIn(B,F,s,1.35,E-5.4,E-3.6,1.4,sd++,OLD);B.bake=true;B.sel(...mid(N0,S0),'base');
      // stone flyers coming down over the lean-to
      if(i<11){const t=(i+1)*F.L/12;const bb=(s0,s1,y,d0,y1,d1,th)=>{B.q(F,[s0,y,d0],[s1,y,d0],[s1,y1,d1],[s0,y1,d1],[0,.75,.65],'t');for(const[x,n]of[[s0,-1],[s1,1]])B.q(F,[x,y-th,d0],[x,y,d0],[x,y1,d1],[x,y1-th,d1],[n,0,0],'s')};set(B,MAT.ASHLAR,[150,142,122]);bb(t-.45,t+.45,E-1.4,0,E-5.8,6.4,1.1);set(B,MAT.ASHLAR,OLD);B.box(F,t-.75,t+.75,2,E-5.4,5.6,7.6,'flrt');B.box(F,t-.85,t+.85,2,8,5.6,8.5,'flrt');pinnacle(B,...F.at(t,6.6).slice(0,2),E-5.4,.62,5.4,{square:1,a:Math.atan2(F.ny,F.nx)})}}}
  // north gable between its two towers, with the great window over the door
  {const F=wall(Q[0],Q[1]),L=F.L,c=L/2;B.sel(...N0,'hero');set(B,MAT.ASHLAR,OLD);const V=(s,h)=>B.fv(F,s,h,0,0,0,1,s,h,1);const w=3.6,y0=E-3.8,sp=E+2.2,r=4.6;ghole(B,F,0,L,c,w,y0,sp,r,E-6,sp+r+.4);gwin(B,F,c,w,y0,sp,r,{n:9,t:[.45],dp:.9,gl:.8,tr:2,mw:.2,flat:1,seed:3});B.tri(V(0,sp+r+.4),V(L,sp+r+.4),V(c,RG+4.2));hood(B,F,c,w,sp,r,.3,.3);
    // porch arch and a row of niches
    ghole(B,F,0,L,c,2.7,2,g+3.4,2.6,2,E-6);gwin(B,F,c,2.7,2,g+3.4,2.6,{dp:2.6,gl:2.6,n:3,t:[.7],seed:8,mw:.2,flat:1});hood(B,F,c,2.7,g+3.4,2.6,.4,.3);strg(B,F,0,L,E-6.2,.5,.35);if(!low)for(let i=0;i<9;i++){const s=c-6.4+i*1.6;if(Math.abs(s-c)<3.3)continue;gwin(B,F,s,.45,g+2.4,g+5,.8,{blind:1,dp:.02,lod:1});B.box(F,s-.55,s+.55,g+5.7,g+6.1,0,.3,'flrb')}
    set(B,MAT.ASHLAR,OLD);for(const e of[-1,1]){B.q(F,[c+e*L/2,E+4.6,.1],[c,RG+4.4,.1],[c,RG+4.4,-1],[c+e*L/2,E+4.6,-1],[e*.68,.72,0],'t')}pinnacle(B,...F.at(c,-.4).slice(0,2),RG+3.8,.5,5,{square:1});
    // back of the gable
    B.tri(...[[0,E],[L,E],[c,RG+4.2]].map(p=>B.fv(F,p[0],p[1],-1,0,0,-1,p[0],p[1],1)));
    for(const s of HW?[-2.4]:[-2.4,L+2.4]){const q=F.at(s,-1.2),a=Math.atan2(F.ny,F.nx);prism(B,q[0],q[1],4,a,[[3.4,2],[3.4,g+6],[3.2,g+6.4],[3.2,E+4.4],[3.5,E+4.7],[3.5,E+5.9],[3.1,E+5.9],[3.1,E+5.0],[0,E+5.1]]);const G=new Frame([F.at(s-3.2,2.02).slice(0,2),F.at(s+3.2,2.02).slice(0,2)]);G.R=null;for(const y of[g+8.5,E+.6]){gwinIn(B,G,3.2,.7,y,y+1.9,.8,sd++,OLD);hood(B,G,3.2,.7,y+1.9,.8,.18,.14)}for(let i=0;i<4;i++)B.box(G,.3+i*1.65,1.15+i*1.65,E+5.9,E+6.7,-.4,.3,'flrt')}}
  // south gable over St Stephen's
  if(!HW){const F=wall(Q[2],Q[3]),L=F.L,c=L/2;F.R=null;B.sel(...S0,'base');set(B,MAT.ASHLAR,OLD);B.panel(F,0,L,3,E+.9);B.tri(...[[0,E+.9],[L,E+.9],[c,RG+1.4]].map(p=>B.fv(F,p[0],p[1],0,0,0,1,p[0],p[1],1)))}
  B.bake=false}
const gwinIn=(B,F,c,w,y0,sp,r,seed,col)=>{set(B,MAT.ASHLAR,col.map(v=>v*.9));const A=arc(w,r,B.low?4:8);set(B,MAT.PLAIN,[30,30,33]);const z=B.fv(F,c,sp,.03,0,0,1,0,0,.8),I=[[-w,y0-sp],[w,y0-sp],...A.slice().reverse()].map(p=>B.fv(F,c+p[0],sp+p[1],.03,0,0,1,0,0,.8));for(let i=0;i<I.length;i++)B.tri(z,I[i],I[(i+1)%I.length]);set(B,MAT.ASHLAR,col);B.box(F,c-.07,c+.07,y0,sp+r*.8,.03,.15,'flr');for(const e of[-1,1])B.box(F,c+e*w-.09,c+e*w+.09,y0,sp,0,.16,'flr');B.box(F,c-w-.15,c+w+.15,y0-.2,y0,0,.22,'flrt')};
// the higher blocks carry open turrets at their corners
function pavilions(ctx){const{B,D,un,raw}=ctx,S=new Map(D.b.map(b=>[b.i,b]));B.bake=true;
  const q4=b=>{const p=un(b.p),k=p.map(v=>[(v[0]*T[0]+v[1]*T[1]),(v[0]*N[0]+v[1]*N[1])]),a=[Math.min(...k.map(v=>v[0])),Math.max(...k.map(v=>v[0]))],c=[Math.min(...k.map(v=>v[1])),Math.max(...k.map(v=>v[1]))];return[[0,0],[1,0],[1,1],[0,1]].map(e=>{const u=a[e[0]],v=c[e[1]];return[u*T[0]+v*N[0],u*T[1]+v*N[1]]})};
  for(const[i,r]of[[29431,1.05],[29476,1.05],[29582,1.05],[30191,1.05],[30332,1.05],[30312,1.05],[30221,1.1]]){const b=S.get(i);if(!b)continue;const g=raw(...un(b.p)[0]),t=g+b.h;for(const p of q4(b)){B.sel(...p,'hero');turret(B,...p,r,A0,{y0:g-1,y1:t+1.2,str:[g+b.h*.13,g+b.h*.33,g+b.h*.63,t-1],st:[[2.6,.96]],cap:5.6,vane:1,pins:0,pw:.42,ph:3})}
    // steep roof with cresting inside the turrets
    const c=q4(b).reduce((a,p)=>[a[0]+p[0]/4,a[1]+p[1]/4],[0,0]);b.rf=b.rf}
  // the lesser spires along the skyline: ventilating shafts and stair turrets
  for(const[i,r,zt,c]of LANT){const b=S.get(i);if(!b)continue;const p=un(b.p),q=[p.reduce((a,v)=>a+v[0],0)/p.length,p.reduce((a,v)=>a+v[1],0)/p.length],H=zt-28;if(VENTS[i]){vent(ctx,q,VENTS[i]);continue}B.sel(...q,'hero');turret(B,...q,r,A0,{y0:18,y1:28+H*.3,str:[28+H*.05],st:[[H*.24,.9]],cap:H*.42,vane:1,pw:.5,ph:3,col:c?[214,206,186]:HONEY})}
  for(const[p,r,h]of[[[-153,-1070.8],1.7,28],...(ctx.hallWest?[[[-154.3,-1275.6],1.8,28]]:[[[-185.6,-1157.4],1.9,33],[[-215.2,-1138.6],1.9,31],[[-217.4,-1152],1.9,31],[[-154.3,-1275.6],1.8,28]])]){B.sel(...p,'hero');turret(B,...p,r,A0,{y0:3,y1:4.6+h-3,str:[9,15,21,4.6+h-4],st:[[3.2,.96]],cap:6,vane:1,pw:.5,ph:3})}
  B.bake=false}
// the same towers in their plainest form for the view from elsewhere, over a simple block for the ranges
export function palaceFar(ctx){const{B}=ctx,low=B.low;B.low=true;ben(ctx);victoria(ctx);middle(ctx);B.low=low;B.bake=false;B.R=null;const C=HONEY.map(v=>v*.92),bl=(u,v,w,l,h)=>{const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(k=>at([u,v],k[0]*w/2,k[1]*l/2)),F=new Frame([...p,p[0]]);F.R=null;set(B,MAT.ASHLAR,C);pan(B,1.14,5.9);B.panel(F,0,F.L,2,h);plain(B);set(B,MAT.LEAD,IRON);B.poly(p,[],h,1,ctx.triF);set(B,MAT.ASHLAR,C);for(let s=0;s<F.L;s+=4.3)B.box(F,s,s+.7,2,h+3.5,0,.5,'flrt')};
  bl(-96,-1150,24,268,25);bl(-150,-1200,60,130,20);bl(-150,-1070,40,100,17);for(const v of[-1032,-1072,-1126,-1174,-1232,-1272])bl(-93-(v+1150)*0,v,17,17,37);bl(-193,-1105,24,76,20);set(B,MAT.SLATE,[98,96,88]);prism(B,-193,-1105,4,A0,[[12,20],[.5,32]])}
