// The Central London Railway's station at Oxford Circus (1900): a long low arch to Oxford Street and a taller one to Argyll Street, stairs going down inside both,
// all in buff terracotta; over it the brick floors with their canted bays, the round turret on the corner, the shaped gable and the slate roofs.
import{MAT}from'./builder.js?v=bfe8897f';
import{ug,claim,IVORY}from'./lm_ug_kit.js?v=bfe8897f';
import{inset,openRing}from'./lm_picc_kit.js?v=bfe8897f';
import{rod,pier,shutOld,NAMES}from'./lm_oxcirc.js?v=bfe8897f';
const NUM=25701,G=26.95,PI=Math.PI,hyp=Math.hypot,TC=[150,118,88],TCL=[162,130,98],TCD=[124,96,70],BR=[112,66,51],IR=[30,30,32],WH=[230,228,218];
const E0=[-1273.99,611.57],O1=[-1283.79,609.18],A0=[-1285.06,606.81],A1=[-1274.90,582.14],CC=[-1283.37,607.45],RC=1.78;
const OUT=[[-1273.27,600.38],[-1271.69,600.72],E0,O1,[-1284.91,608.01],A0,A1,[-1272.93,579.41],[-1263.38,584.08],[-1268.32,594.37],[-1270.49,593.33]];
const STALL=[-1285.5,600.5];
const along=(p,q)=>{const l=hyp(q[0]-p[0],q[1]-p[1]),t=[(q[0]-p[0])/l,(q[1]-p[1])/l];return(s,d)=>[p[0]+t[0]*s+t[1]*d,p[1]+t[1]*s-t[0]*d]},fo=along(E0,O1),fa=along(A0,A1);
// points round the corner from one front to the other, at a distance e outside the wall
const a0=Math.atan2(O1[1]-CC[1],O1[0]-CC[0]),a1=Math.atan2(A0[1]-CC[1],A0[0]-CC[0])+2*PI,corner=(n,e=0)=>Array.from({length:n+1},(_,i)=>{const t=a0+((a1-a0+4*PI)%(2*PI))*i/n;return!e&&!i?O1:!e&&i===n?A0:[CC[0]+Math.cos(t)*(RC+e),CC[1]+Math.sin(t)*(RC+e)]});
const ccwc=(c,r)=>Array.from({length:20},(_,i)=>[c[0]+Math.cos(i*PI/10)*r,c[1]+Math.sin(i*PI/10)*r]);
export function plan(ctx){const{D}=ctx;shutOld(D,NAMES);const I=ctx.inst;for(const k in I)if(Array.isArray(I[k]))I[k]=I[k].filter(q=>hyp(q[0]-STALL[0],q[1]-STALL[1])>2.2);
  if(!D.b.some(b=>b.i===NUM))return;claim(ctx,[NUM],'argyllstn',[OUT]);openRing(D,[fo(.7,.3),fo(.7,-1.5),fo(3.9,-1.5),fo(3.9,.3)]);openRing(D,[fa(.6,.3),fa(.6,-1.5),fa(3.5,-1.5),fa(3.5,.3)])}
export function build(ctx){if(!ctx.D.b.some(b=>b.i===NUM))return;const K=ug(ctx),{B,low,set,bake,fr,at,mld,run,op,wall,jamb,pane,arc,disc,box,teeth,poly,slope,pl,say,iron,lump,slab,post}=K,top=42.9,K0=B.bake,N=low?4:8;
  const T=(c=TC)=>set(MAT.ASHLAR,c),hi=(F,s)=>at(F,s,'hi');
  const FO=fr(E0,O1,G-.4,top),FA=fr(A0,A1,G-.4,top),LO=FO.L,LA=FA.L,arcP=corner(N),P=[E0,...arcP,A1];
  const course=(pr,c=TCL)=>{at(FO,8);bake(true,()=>{T(c);run(P,pr,{m0:1e-9,m1:1e-9})})};
  // ---- street level: one skin of terracotta blocks, its two arches and the shops ------------------------------------------------------------
  const ao={...op(4.5,7.9,G-.3,31.4,.95,{n:low?8:18}),seg:1},aa={...op(2.05,3.1,G-.3,31.35,.8,{n:low?6:12}),seg:1},s1=op(7.75,5.1,G-.3,31.243),s2=op(14.4,6.2,G-.3,31.029),s3=op(22.0,7.2,G-.3,31.029);
  at(FO,5);bake(true,()=>{T();wall(FO,0,LO,G-.4,31.769,[ao]);at(FA,LA/2);wall(FA,0,LA,G-.4,31.769,[aa,s1,s2,s3]);for(let i=0;i<N;i++){const F=fr(arcP[i],arcP[i+1]);at(F,0);B.panel(F,0,F.L,G-.4,31.769)}
    set(MAT.BRICK,BR);at(FO,5);B.panel(FO,0,LO,33.15,top);at(FA,LA/2);wall(FA,0,LA,33.15,top,[])});
  // arches: a moulded edge
  for(const[F,o]of[[FO,ao],[FA,aa]]){at(F,(o.a+o.z)/2);T(TCL);jamb(F,o,0,-.55,{sill:0});if(!low){const c=(o.a+o.z)/2,w=(o.z-o.a)/2,R=(w*w+o.r*o.r)/2/o.r,t=Math.asin(w/R);arc(F,c,o.y1-R,[[R,-.02],[R,.05],[R+.1,.09],[R+.2,.05],[R+.34,.05],[R+.36,0]],24,PI/2-t,PI/2+t);for(const s of[o.a,o.z]){const k=s===o.a?-1:1;box(F,Math.min(s,s+k*.34),Math.max(s,s+k*.34),G-.3,o.y1-o.r,0,.05,'flr')}}}
  // piers with their consoles under the entablature
  const con=(F,s,w=.42)=>{at(F,s);T();box(F,s-w,s+w,G-.3,31.567,0,.14,'flr');box(F,s-w-.05,s+w+.05,G-.3,G+.55,0,.2,'flrt');if(!low){T(TCL);box(F,s-w-.06,s+w+.06,29.565,29.736,0,.2,'flrtb');hi(F,s);for(let i=0;i<4;i++)box(F,s-.2,s+.2,30.921+.26*i,31.1+.26*i,.14,.2+.07*i,'flrb');lump(F,s,30.886,.17,.2,.14,.14,3);for(const k of[-.12,0,.12])box(F,s+k-.03,s+k+.03,30.993,31.467,.2,.42,'flr')}};
  con(FO,.28,.24);con(FO,9.1);con(FA,4.25,.5);con(FA,10.85,.38);con(FA,17.85,.35);con(FA,26.1,.4);
  course([[0,31.5],[.05,31.527],[.08,31.594],[.05,31.621],[.05,31.837],[.16,31.877],[.16,31.931],[.34,31.985],[.44,32.052],[.46,32.133],[.2,32.2]]);
  course([[.2,32.2],[.14,32.249],[.14,32.97],[.24,33.019],[.26,33.101],[.2,33.15],[-.02,33.19]],TC);
  // the panelled band over it: dies, swags, and the cartouche under its little gable
  {const F=FO;T(TCL);for(const s of[.3,2.55,6.25,9.1]){at(F,s);box(F,s-.17,s+.17,32.216,33.134,.14,.24,'flr');if(s<1||s>9){slab(F,[[s-.26,33.15],[s+.26,33.15],[s,33.543]],-.1,.26)}}
    if(!low)for(const[a,z]of[[.5,2.35],[6.45,8.9]]){hi(F,(a+z)/2);box(F,a,z,32.347,32.388,.14,.18,'ftb');box(F,a,z,32.822,32.863,.14,.18,'ftb');for(let i=0;i<9;i++){const t=(i-4)/4;lump(F,(a+z)/2+t*(z-a)*.3,32.577+.2*t*t,.11,.075,.08,.14,i*5)}for(const s of[a+.14,z-.14])lump(F,s,32.577,.07,.22,.07,.14,2)}
    const c=4.4;at(F,c);T();slab(F,[[c-1.35,33.068],[c+1.35,33.068],[c+.13,34.858],[c-.13,34.858]],-.05,.34);T(TCL);for(const k of[-1,1]){const d=[c+k*1.45,33.052],e=[c+k*.1,35.052];slab(F,k<0?[d,[d[0]+.18,d[1]],[e[0]+.12,e[1]-.1],e]:[[d[0]-.18,d[1]],d,e,[e[0]-.12,e[1]-.1]],.3,.46)}box(F,c-.16,c+.16,34.897,35.361,.05,.45,'flrtb');slab(F,[[c-.2,35.361],[c+.2,35.361],[c,36.004]],.05,.45);
    disc(F,c,32.921,.62,.44,26);arc(F,c,32.921,[[.5,.44],[.52,.5],[.6,.52],[.68,.46],[.72,.2]],low?12:26,0,2*PI);T([58,44,32]);disc(F,c,32.921,.085,.45,10);if(!low){T(TCL);hi(F,c);for(const k of[-1,1]){for(let i=0;i<5;i++)lump(F,c+k*(.78-.02*i),32.945-.17*i,.12-.012*i,.12,.12,.2,i*3);for(let i=0;i<3;i++)lump(F,c+k*(.2+.2*i),33.443-.09*i,.13,.11,.14,.36,i)}lump(F,c,33.505,.16,.17,.16,.38,4);lump(F,c,32.315,.34,.13,.12,.2,6)}}
  {const F=FA;T(TCL);for(const s of[.35,4.25,8.9,10.85,17.85,26.3]){at(F,s);box(F,s-.17,s+.17,32.216,33.134,.14,.24,'flr')}at(F,10.85);slab(F,[[10.55,33.15],[11.15,33.15],[10.85,33.505]],-.1,.26)}
  // ---- what stands in the arches ---------------------------------------------------------------------------------------------------------------
  flight(ctx,K,FO,.62,4.0,.9,1,29.6,[150,145,130],9);flight(ctx,K,FA,.52,3.58,3.35,-1,31.314,[222,222,214],14);
  {const F=FO;at(F,4.5);pl([12,12,13]);K.back(F,{...ao,y0:29.529},-.57,.6);pl(IR);box(F,.55,8.45,29.473,29.745,-.5,-.2,'ftb');if(!low){pl([128,125,114]);box(F,4.0,8.35,29.782,31.279,-.62,-.5,'f');pl(IR);const g=(a,b,c,d)=>rod(B,[...F.at(a,-.42).slice(0,2),b],[...F.at(c,-.42).slice(0,2),d],.022,4);for(const h of[30.1,30.636,30.993])g(4.0,h,8.35,h);for(let i=0;i<7;i++){const s=4.0+i*.62;g(s,30.1,s+.62,30.636);g(s,30.636,s+.62,30.1);g(s,30.636,s+.62,30.993);g(s,30.993,s+.62,30.636)}for(const s of[4.0,5.2,5.45,8.35])box(F,s-.05,s+.05,29.745,31.35,-.46,-.36,'flr');g(.7,30.1,4,30.1);for(let s=.8;s<4;s+=.32)g(s,29.745,s,30.1);pl([70,72,74]);box(F,1.6,2.9,29.873,30.191,-.6,-.45,'flrtb')}
    // the sweet shop in the same arch
    at(F,6.2);pl([200,198,190]);box(F,4.1,4.28,G-.2,29.473,-.45,-.15,'flr');box(F,8.2,8.4,G-.2,29.473,-.45,-.15,'flr');box(F,4.1,8.4,29.353,29.473,-.45,-.12,'ftb');pl([206,208,208]);B.emis=34;box(F,4.4,8.1,28.965,29.332,-.4,-.2,'ftb');B.emis=0;say(F,'Sweet Touch',6.25,29.148,.52,-.19,[26,28,34],'sans');
    pl([70,62,54]);B.emis=40;B.panel(F,4.28,8.2,G-.2,28.965,-1.5);B.emis=0;pl([120,116,108]);B.q(F,[4.28,28.965,-.3],[8.2,28.965,-.3],[8.2,28.965,-1.5],[4.28,28.965,-1.5],[0,-1,0],'t');for(const[s,k]of[[4.28,1],[8.2,-1]])B.q(F,[s,G-.2,-.3],[s,G-.2,-1.5],[s,28.965,-1.5],[s,28.965,-.3],[k,0,0],'s');pl([130,126,118]);B.q(F,[4.28,G+.01,0],[8.2,G+.01,0],[8.2,G+.01,-1.5],[4.28,G+.01,-1.5],[0,1,0],'t');
    hi(F,6);const W=[[214,60,60],[240,190,50],[60,120,190],[236,232,224],[90,160,80],[190,80,150]];let q=7;B.emis=34;for(let r=0;r<(low?2:5);r++){const h=27.5+r*(low?.8:.33);for(let s=4.4,i=0;s<8.05;s+=low?.8:.27,i++){q=(q*37+59)&255;pl(W[q%6]);box(F,s,s+(low?.7:.22),h,h+(low?.5:.2)*(.7+.3*q/255),-1.45,-1.3,'f')}}B.emis=0;
    at(F,7);pl([226,226,222]);box(F,5.7,8.0,G-.1,27.85,-.5,-.05,'flrt');pl([60,140,200]);B.emis=20;box(F,5.9,7.3,27.1,27.5,-.05,-.02,'f');B.emis=0;say(F,'DRINKS',6.6,27.35,.34,-.01,[245,246,250],'hum');pl([206,48,40]);box(F,3.72,4.06,28.824,29.353,-.12,-.06,'flrtb');
    // notice by the stair, the rainwater pipe
    at(F,.28);pl([30,34,60]);box(F,.05,.53,28.0,29.106,.14,.22,'flrtb');pl([236,238,238]);B.emis=14;box(F,.09,.49,28.05,29.071,.22,.235,'f');B.emis=0;pl([34,34,36]);const p=F.at(9.78,.14);B.lathe(p[0],p[1],[[.07,G],[.07,31.314],[.16,31.383],[.18,31.483],[0,31.5]],low?5:8);const p2=F.at(8.75,.1);B.lathe(p2[0],p2[1],[[.05,33.15],[.05,42.6]],low?4:6)}
  // the corner: cash machines behind a blue fascia, brass capped pilasters either side
  {const C=corner(low?4:6,.12);for(let i=0;i<C.length-1;i++){const F=fr(C[i],C[i+1]),m=C.length-1;at(F,0);pl(i===0||i===m-1?[120,40,36]:[26,66,136]);B.emis=24;B.panel(F,0,F.L,G-.1,29.353,0);B.emis=0;pl([20,34,84]);box(F,0,F.L,29.353,29.6,0,.05,'fb');T([168,132,60]);box(F,0,F.L,29.6,29.745,0,.08,'ftb')}
    const a=C[low?1:2],b=C[low?3:4],F=fr(a,b);at(F,F.L/2);B.emis=40;say(F,'CASH MACHINE',F.L/2,29.473,.22,.14,[240,244,250],'hum',Math.min(1,F.L/2.1));B.emis=0;pl([168,176,182]);box(F,F.L/2-.38,F.L/2+.38,27.85,28.718,0,.2,'flrtb');pl([30,60,90]);B.emis=60;box(F,F.L/2-.2,F.L/2+.1,28.4,28.612,.2,.21,'f');B.emis=0;
    pl([238,238,234]);const H=fr(...corner(8,.17).slice(1,3));const X=corner(6,.17),h=fr(X[0],X[2]);at(h,.4);box(h,.1,1.05,32.413,32.839,-.06,.06,'flrtb');say(h,'OXFORD',.57,32.716,.17,.07,[30,30,30],'sans',.9);say(h,'STREET W1',.57,32.544,.17,.07,[30,30,30],'sans',.85)}
  // the shops in Argyll Street
  {const F=FA,sh=(o,c)=>{at(F,(o.a+o.z)/2);T(TCD);jamb(F,o,0,-.4,{sill:0});pl(c);box(F,o.a,o.z,G-.3,G+.4,-.45,-.3,'ft')};
    sh(s1,[40,40,44]);pl([24,24,26]);box(F,s1.a,s1.z,29.691,31.243,-.5,-.35,'f');pl(IR);if(!low)for(let i=0;i<9;i++){const s=s1.a+.2+i*.53;for(const k of[0,1])rod(B,[...F.at(s,-.3).slice(0,2),30.1+k*.9],[...F.at(s+.53,-.3).slice(0,2),30.85-k*.9],.02,4)}box(F,s1.a,s1.z,29.565,29.827,-.4,-.15,'ftb');hi(F,7.7);let q=11;for(let i=0;i<(low?4:10);i++){const w=(s1.z-s1.a)/(low?4:10),s=s1.a+i*w;q=(q*37+59)&255;pl([40+q*.2,42+q*.22,46+q*.2]);box(F,s,s+w-.03,G-.2,29.565,-.4,-.3+.02*(i&1),'f')}
    if(!low)for(let i=0;i<26;i++){q=(q*37+59)&255;const s=s1.a+.4+(s1.z-s1.a-.8)*((q*7&255)/255),h=27.4+2.2*((q*13&255)/255);pl([[222,222,216],[190,196,206],[150,60,110],[90,150,160]][q&3]);slab(F,[[s-.3,h-.1],[s+.2,h-.24],[s+.34,h+.12],[s-.1,h+.26]],-.28,-.262,{edge:false})}
    sh(s2,[30,26,26]);at(F,14.4);pl([26,18,18]);box(F,s2.a,s2.z,29.782,31.029,-.4,.05,'flrtb');pl([255,62,44]);B.emis=170;say(F,'PIZZA',15.2,30.464,.72,.08,[255,74,52],'hum');B.emis=120;pl([250,206,70]);box(F,12.3,13.3,30.055,30.814,.05,.1,'flrtb');B.emis=0;pane(F,{...s2,y0:G+.4,y1:29.782},-.4,4,[40,30,28],{fw:1.2});
    sh(s3,[46,40,36]);at(F,22);pl([44,30,26]);box(F,s3.a,s3.z,29.873,31.029,-.4,.06,'flrtb');say(F,'RESTAURANT',22,30.509,.6,.08,[232,206,150],'serif');pane(F,{...s3,y0:G+.4,y1:29.873},-.4,4,[40,30,28],{fw:1.2});
    for(const[o,c]of[[s2,[120,28,30]],[s3,[60,24,26]]]){at(F,(o.a+o.z)/2);pl(c);for(const g of[1,-1])B.q(F,[o.a+.1,29.388,1.5],[o.z-.1,29.388,1.5],[o.z-.1,29.964,.1],[o.a+.1,29.964,.1],[0,.9*g,.43*g],'t');B.q(F,[o.a+.1,29.233,1.5],[o.z-.1,29.233,1.5],[o.z-.1,29.388,1.5],[o.a+.1,29.388,1.5],[0,0,1])}}
  // ---- the floors above ------------------------------------------------------------------------------------------------------------------------
  const Y=[[33.35,34.82,34.99,35.4],[36.75,38.22,38.413,38.85],[40.1,41.449,41.635,42.1]],MX=[250,246,236];
  // one window: a tall light, a small barred one over the transom
  const win=(F,c,w,y,d=0)=>{const p=op(c,w,y[0],y[1]),q=op(c,w,y[2],y[3]);for(const o of[p,q]){T(TCD);jamb(F,o,d,d-.16);pane(F,o,d-.13,low?0:4,WH)}if(!low){hi(F,c);pl(WH);for(const s of[c-w/2,c+w/2-.045]){box(F,s,s+.045,y[0],y[1],d-.13,d-.08,'flr')}for(const[a,b]of[[y[0],y[0]+.06],[y[1]-.05,y[1]],[y[2],y[2]+.03],[y[3]-.03,y[3]]])box(F,c-w/2,c+w/2,a,b,d-.13,d-.085,'ftb');if(w>.6)box(F,c-.03,c+.03,y[0],y[1],d-.13,d-.08,'flr');for(let i=1;i<(w>.6?4:2);i++)box(F,c-w/2+w*i/(w>.6?4:2)-.012,c-w/2+w*i/(w>.6?4:2)+.012,y[2],y[3],d-.13,d-.1,'f');at(F,c)}};
  const two=(c,w,y)=>[op(c,w,y[0],y[1]),op(c,w,y[2],y[3])];
  const SILL=h=>[[0,h-.14],[.05,h-.11],[.1,h-.04],[.1,h],[.0,h+.03]],HEAD=h=>[[0,h],[.06,h+.03],[.12,h+.1],[.12,h+.16],[0,h+.2]],TRAN=h=>[[0,h-.03],[.09,h],[.09,h+.1],[0,h+.13]];
  // a band of walling (terracotta) along a path of points, with a window in each side named in ws
  const shaft=(pts,ws,rows,y0,y1,key)=>{const n=pts.length-1,fs=Array.from({length:n},(_,i)=>fr(pts[i],pts[i+1]));bake(true,()=>fs.forEach((F,i)=>{at(F,F.L/2);T();wall(F,0,F.L,y0,y1,ws[i]?rows.flatMap(y=>two(F.L/2,ws[i],y)):[])}));
    fs.forEach((F,i)=>{if(ws[i])for(const y of rows){at(F,F.L/2);win(F,F.L/2,ws[i],y)}});
    bake(true,()=>{T(TCL);at(fs[0],0);for(const y of rows){run(pts,SILL(y[0]),{m0:1e-9,m1:1e-9});run(pts,HEAD(y[3]),{m0:1e-9,m1:1e-9});if(!low)run(pts,TRAN(y[1]+.06),{m0:1e-9,m1:1e-9})}});return fs};
  const canted=(F,c,w,cw,pr,rows,y0,y1,wf,wc)=>{const q=[[c-w/2,0],[c-w/2+cw,pr],[c+w/2-cw,pr],[c+w/2,0]].map(([s,d])=>F.at(s,d).slice(0,2));shaft(q,[wc,wf,wc],rows,y0,y1);at(F,c);T(TCL);poly([...q].reverse(),y1,1)};
  canted(FO,2.0,3.05,.72,.62,Y,33.15,42.45,.95,.46);canted(FO,7.05,3.05,.72,.62,Y,33.15,42.45,.95,.46);
  canted(FA,14.0,3.5,.85,.62,Y,33.15,42.45,1.1,.5);canted(FA,23.4,3.9,.9,.62,Y,33.15,42.45,1.3,.5);
  // flat terracotta strips with paired lights, and the plain column of windows in the brick next the turret
  {const F=FA,strip=(a,z,cs,w)=>{at(F,(a+z)/2);bake(true,()=>{T();wall(F,a,z,33.15,top,cs.flatMap(c=>Y.flatMap(y=>two(c,w,y))),.12);box(F,a,a+.001,33.15,top,0,.12,'l');box(F,z-.001,z,33.15,top,0,.12,'r')});for(const c of cs)for(const y of Y){at(F,c);win(F,c,w,y,.12)}T(TCL);bake(true,()=>{for(const y of Y){mld(F,a,z,SILL(y[0]).map(([d,h])=>[d+.12,h]));mld(F,a,z,HEAD(y[3]).map(([d,h])=>[d+.12,h]))}})};
    strip(5.05,7.85,[5.95,6.95],.68);strip(17.2,20.3,[18.15,19.35],.8);strip(2.15,3.55,[2.85],.8)}
  // string courses of terracotta running across the brick
  bake(true,()=>{for(const h of[35.904,39.428]){T();at(FO,5);for(const[a,z]of[[.1,.5],[3.5,5.55],[8.55,LO]])mld(FO,a,z,[[0,h],[.06,h+.03],[.06,h+.2],[0,h+.24]]);at(FA,10);for(const[a,z]of[[0,2.15],[3.55,5.05],[7.85,12.25],[15.75,17.2],[20.3,21.45],[25.35,LA]])mld(FA,a,z,[[0,h],[.06,h+.03],[.06,h+.2],[0,h+.24]])}
    T(TCL);at(FO,5);mld(FO,0,LO,[[0,42.45],[.08,42.5],[.1,42.65],[.26,42.72],[.3,42.84],[-.1,42.9]]);at(FA,12);mld(FA,0,LA,[[0,42.45],[.08,42.5],[.1,42.65],[.34,42.72],[.38,42.84],[-.3,42.9]])});
  for(const s of[10.4,16.5]){at(FA,s);pl([34,34,36]);const p=FA.at(s,.1);B.lathe(p[0],p[1],[[.05,33.15],[.05,42.423]],low?4:6)}
  // the iron bracket that carries a figure over the Argyll Street arch
  if(!low){const F=FA;hi(F,1.1);pl([46,48,50]);const Q=(s,h,d)=>[...F.at(s,d).slice(0,2),h];rod(B,Q(1.1,34.046,0),Q(1.1,34.278,.9),.03,5);rod(B,Q(1.1,33.582,0),Q(1.1,34.201,.7),.025,5);const[x,y]=F.at(1.1,.85);B.lathe(x,y,[[.02,34.201],[.15,34.278],[.17,34.433],[.1,34.549],[.14,34.665],[.11,34.82],[.05,34.897],[.08,34.99],[0,35.067]],7)}
  // ---- the turret --------------------------------------------------------------------------------------------------------------------------------
  {const TX=[-1283.7,607.8],RT=1.75,n=low?8:12,t0=a0-.25,t1=a1+.25,span=(t1-t0+4*PI)%(2*PI),pt=(r,m=n,t00=t0,sp=span)=>Array.from({length:m+1},(_,i)=>{const t=t00+sp*i/m;return[TX[0]+Math.cos(t)*r,TX[1]+Math.sin(t)*r]});
    const Yt=[...Y,[43.6,44.718,44.893,45.35]],rows=Yt.slice(0,3),W=Array.from({length:low?4:4},()=>.74),p4=pt(RT,low?4:12),ws=low?[.8,.8,.8,.8]:Array.from({length:12},(_,i)=>i%3===1?.8:0);
    // drum: glazed every third facet on the near model, every facet on the light one
    shaft(p4,ws,rows,33.05,42.817);const full=Array.from({length:low?8:17},(_,i)=>TX.map((v,k)=>v+(k?Math.sin:Math.cos)(t0+2*PI*i/(low?8:17))*RT)),ring=[...full,full[0]];
    shaft(ring,ring.slice(1).map((_,i)=>low?(i<5?.8:0):(i%3===1&&i<13?.66:0)),[Yt[3]],42.817,45.861);
    at(FO,LO);T(TCL);bake(true,()=>{run(full,[[0,42.4],[.06,42.452],[.1,42.608],[.22,42.692],[.24,42.817],[.05,42.9]],{closed:true});run(full,[[0,45.35],[.07,45.435],[.1,45.605],[.26,45.741],[.34,45.946],[.34,46.15],[.1,46.184]],{closed:true})});
    T(TCD);poly(ccwc(TX,RT+.03),33.17);poly(ccwc(TX,RT+.03),33.055,-1);set(MAT.SLATE,[70,76,90]);B.lathe(TX[0],TX[1],[[RT+.3,46.15],[RT*.86,46.894],[RT*.5,48.247],[.09,49.6]],low?10:20);set(MAT.LEAD,[110,116,118]);B.lathe(TX[0],TX[1],[[.12,49.473],[.17,49.6],[.06,49.72],[.13,49.9],[.03,50.05],[.02,50.7],[0,50.75]],8)}
  // ---- gables and roofs --------------------------------------------------------------------------------------------------------------------------
  const gable=(F,c,w,y,H,d,win2)=>{const S=[[-1,0],[1,0],[1,.1],[.88,.16],[.8,.3],[.66,.4],[.5,.44],[.4,.56],[.3,.74],[.16,.86],[0,1],[-.16,.86],[-.3,.74],[-.4,.56],[-.5,.44],[-.66,.4],[-.8,.3],[-.88,.16],[-1,.1]].map(([s,h])=>[c+s*w/2,y+h*H]);at(F,c);
      const r=win2?1.42:.5,hw=win2?r:.55,ho=[];if(win2)for(let i=0;i<=(low?8:16);i++){const t=PI*i/(low?8:16);ho.push([c+Math.cos(t)*r,y+.35+Math.sin(t)*r])}
      T(TCL);slab(F,S.map(([s,h],i)=>[s+(s-c)/w*.34,i<2?h:h+.13]),d-.36,d+.06,{holes:win2?[ho]:[]});set(MAT.BRICK,BR);slab(F,S.map(([s,h],i)=>[c+(s-c)*.94,i<2?h+.02:h-.1]),d+.06,d+.075,{holes:win2?[ho]:[],edge:false});
      if(win2){K.lunette(F,c,y+.35,r,{d:d-.16,n:6,trans:r*.5,jamb:TCL,t:.06});T(TCL);arc(F,c,y+.35,[[r,d],[r,d+.12],[r+.2,d+.14],[r+.22,d+.07]],low?10:20);box(F,c-r-.25,c+r+.25,y+.2,y+.36,d,d+.2,'flrtb')}
      else{const o=op(c,1.1,y+.45,y+1.5);pane(F,o,d+.08,0,WH);T(TCL);box(F,c-.7,c+.7,y+1.5,y+1.66,d,d+.16,'flrtb');box(F,c-.7,c+.7,y+.33,y+.45,d,d+.16,'flrtb')}
      const g=fr(F.at(c+w/2,d-.36).slice(0,2),F.at(c-w/2,d-.36).slice(0,2));T(TC);at(g,w/2);slab(g,S.map(([s,h])=>[w/2-(s-c),h]),-.01,0,{edge:false});
      for(const[s,h,k]of[[c-w/2+.12,y+.13*H,.8],[c+w/2-.12,y+.13*H,.8],[c,y+H+.1,1]]){const p=F.at(s,d-.15);T(TCL);pier(B,p[0],p[1],Math.atan2(F.nx,F.ny)*180/PI,[[.17*k,h-.2],[.17*k,h+.2],[.24*k,h+.24],[.24*k,h+.3],[.05,h+.75*k]]);B.lathe(p[0],p[1],[[.05,h+.7*k],[.12*k,h+.85*k],[.04,h+1.0*k],[0,h+1.15*k]],6)}};
  gable(FO,4.75,8.3,42.85,4.3,-.05,true);gable(FA,6.45,3.3,42.85,2.9,.05,false);
  const IN=inset(OUT,[1e-3,1e-3,1.7,1.5,1.3,1.5,1e-3,1e-3,1e-3,1e-3,1e-3]),RT=46.2,sk=[1,2,3,4,5];
  B.sel(-1278,595,'hero');B.bake=true;set(MAT.BRICK,[120,70,54]);slope(OUT,IN,42.85,RT,{skip:[2,3,4,5]});set(MAT.SLATE,[76,82,94]);slope(OUT,IN,42.85,RT,{skip:[0,1,6,7,8,9,10]});set(MAT.LEAD,[122,126,130]);poly(IN,RT);
  // the roof of the gable, running back from Oxford Street
  {const a=fo(1.9,-.3),b=fo(7.6,-.3),c=fo(4.75,-.3),a2=fo(1.9,-5),b2=fo(7.6,-5),c2=fo(4.75,-5);set(MAT.SLATE,[76,82,94]);const sl=(p,q,r,s)=>{const F=fr(p,q);B.q(F,[0,42.9,0],[F.L,42.9,0],[F.L,46.6,-2.85],[0,46.6,-2.85],[0,.61,.79],'f')};sl(a2,a);sl(b,b2)}
  OUT.forEach((p,i)=>{const q=OUT[(i+1)%11];if(i>=2&&i<=5)return;const F=fr(p,q,G,top);at(F,F.L/2);set(MAT.BRICK,[126,92,76]);B.panel(F,0,F.L,G-.3,42.85);post(p,q)});B.bake=false;
  // rooflights in the slate along Argyll Street, chimneys
  {const F=FA;for(const s of[10.5,13.2,15.9,18.6,21.3]){at(F,s);set(MAT.LEAD,[84,90,98]);box(F,s-.95,s+.95,43.7,45.4,-1.6,-.42,'flrt');pane(F,op(s,1.7,43.85,45.25),-.4,4,[70,74,80])}
    const ch=(F,s,d,w,t,h0,h1)=>{const p=F.at(s,d);B.sel(p[0],p[1],'hero');const a=Math.atan2(F.nx,F.ny)*180/PI;const g=fr(F.at(s-w,d+t).slice(0,2),F.at(s+w,d+t).slice(0,2)),k=fr(F.at(s+w,d-t).slice(0,2),F.at(s-w,d-t).slice(0,2));set(MAT.BRICK,BR);for(const f of[g,k])box(f,0,2*w,h0,h1,-2*t,0,'flr');T(TCL);for(const f of[g,k]){box(f,-.06,2*w+.06,h1-.5,h1-.38,-t,.06,'flrtb');box(f,-.1,2*w+.1,h1-.16,h1,-t,.1,'flrtb')}if(!low)for(let i=0;i<4;i++){const q=F.at(s-w+.25+i*(2*w-.5)/3,d);set(MAT.PLAIN,[168,104,70]);B.lathe(q[0],q[1],[[.13,h1],[.1,h1+.5],[.13,h1+.55],[.07,h1+.6]],6)}};
    ch(FA,3.0,-.75,1.15,.42,42.8,47.9);ch(FA,25.6,-1.2,.9,.4,42.8,47.7)}
  // walls for those walking by
  const P2=corner(4);for(let i=0;i<4;i++)post(P2[i],P2[i+1]);post(fo(0,0),fo(.6,0));post(fo(4,0),O1);post(A0,fa(.55,0));post(fa(3.55,0),A1);post(fo(.6,0),fo(.6,-1.6));post(fo(4,0),fo(4,-1.6));post(fo(.6,-1.55),fo(4,-1.55));post(fa(.55,0),fa(.55,-1.6));post(fa(3.55,0),fa(3.55,-1.6));post(fa(.55,-1.55),fa(3.55,-1.55));
  stall(ctx,K);B.bake=K0}
// a stair going down along the back of an arch. a..z the width of the hall, tp where the top step is, dir which way it goes down (+1 to the right)
function flight(ctx,K,F,a,z,tp,dir,y1,C,em){const{B,low,at,pl,box,say}=K,g=ctx.GH(...F.at((a+z)/2,0).slice(0,2)),d0=-1.6,d1=-3.5,n=9,tr=.29,ri=.17,bot=g-n*ri-1.2,S=i=>tp+dir*i*tr,far=dir>0?z:a;at(F,(a+z)/2);B.ao=1;
  const Q=(p,N,k,w)=>B.q(F,...p,N,k,w);B.emis=em;pl(C);Q([[a,bot,d1],[z,bot,d1],[z,y1,d1],[a,y1,d1]],[0,0,1],'f',[.45,.45,.85,.85]);Q([[a,bot,-.3],[a,bot,d1],[a,y1,d1],[a,y1,-.3]],[1,0,0],'s',[.5,.4,.7,.8]);Q([[z,bot,-.3],[z,bot,d1],[z,y1,d1],[z,y1,-.3]],[-1,0,0],'s',[.5,.4,.7,.8]);pl([120,118,112]);Q([[a,y1,0],[z,y1,0],[z,y1,d1],[a,y1,d1]],[0,-1,0],'t',[.5,.5,.4,.4]);B.emis=6;
  pl([128,125,120]);Q([[a,g+.01,.05],[z,g+.01,.05],[z,g+.01,d0],[a,g+.01,d0]],[0,1,0],'t',[1,1,.7,.7]);{const l=dir>0?[a,tp]:[tp,z];if(l[1]-l[0]>.02)Q([[l[0],g+.01,d0],[l[1],g+.01,d0],[l[1],g+.01,d1],[l[0],g+.01,d1]],[0,1,0],'t',[.7,.7,.6,.6])}
  for(let i=0;i<n;i++){const u=Math.min(S(i),S(i+1)),v=Math.max(S(i),S(i+1));if(v>z+.05||u<a-.05)break;B.ao=Math.max(.4,1-i*.07);K.set(MAT.YORK,[138,134,126]);const h=g-(i+1)*ri;Q([[u,h,d0],[v,h,d0],[v,h,d1],[u,h,d1]],[0,1,0],'t');Q([[S(i),h,d0],[S(i),h,d1],[S(i),h+ri,d1],[S(i),h+ri,d0]],[dir,0,0],'s');if(!low){pl([196,168,70]);const e=S(i)-dir*.05;Q([[Math.min(e,S(i)),h+ri+.003,d0],[Math.max(e,S(i)),h+ri+.003,d0],[Math.max(e,S(i)),h+ri+.003,d1],[Math.min(e,S(i)),h+ri+.003,d1]],[0,1,0],'t')}}B.ao=1;B.emis=0;
  const P=(s,h,d)=>[...F.at(s,d).slice(0,2),h],lim=dir>0?Math.min(z,S(n)):Math.max(a,S(n));pl([36,38,42]);if(!low){for(const h of[.6,1.05])rod(B,P(S(.2),g+h,d0),P(far,g+h,d0),.024,5);for(let i=0;i<5;i++){const s=S(.2)+(far-S(.2))*i/4;rod(B,P(s,g,d0),P(s,g+1.05,d0),.02,5)}for(const e of[.95,.68])rod(B,P(S(0),g+e,d1+.09),P(lim,g+e-Math.abs(lim-tp)*ri/tr,d1+.09),.028,5)}else K.iron(F,Math.min(S(.2),far),Math.max(S(.2),far),g,1.05,d0);
  // strips of light down the sloping ceiling
  pl([255,250,234]);B.emis=190;for(const i of[1.2,5]){const s=S(i),t=S(i+2.6),y=i=>Math.min(y1-.2,g+3.1)-i*ri;const L=s<t?[s,t,y(i),y(i+2.6)]:[t,s,y(i+2.6),y(i)];if(L[1]>z||L[0]<a)continue;Q([[L[0],L[2],d1+.3],[L[1],L[3],d1+.3],[L[1],L[3]+.13,d1+.3],[L[0],L[2]+.13,d1+.3]],[0,0,1],'f')}box(F,(a+z)/2-.55,(a+z)/2+.55,Math.min(y1,30.3)-.1,Math.min(y1,30.3)-.02,-1.2,-1.08,'fb');
  pl([22,30,112]);B.emis=40;const c=(a+z)/2,h=Math.min(y1-.5,30.75);if(y1>31){box(F,c-.85,c+.85,h-.2,h+.2,-.5,-.44,'flrtb');B.emis=70;say(F,'UNDERGROUND',c,h,.24,-.43,[246,247,250],'hum');pl([30,30,32]);B.emis=0;for(const s of[c-.7,c+.7])box(F,s-.015,s+.015,h+.2,y1-.2,-.48,-.46,'flr')}B.emis=0;ctx.glow.push([...F.at(c,-1.2).slice(0,2),g+3,.6])}
// the crêpe stall that trades in the mouth of Argyll Street
function stall(ctx,K){const{B,low,pl,box,say,at,fr}=K,g=ctx.GH(...STALL),t=[.3808,-.9246],n=[-.9246,-.3808],P=(u,v)=>[STALL[0]+t[0]*u+n[0]*v,STALL[1]+t[1]*u+n[1]*v],c=[[-1.6,-.9],[1.6,-.9],[1.6,.9],[-1.6,.9]];B.bake=false;
  const sides=[[P(-1.6,.9),P(1.6,.9)],[P(1.6,.9),P(1.6,-.9)],[P(1.6,-.9),P(-1.6,-.9)],[P(-1.6,-.9),P(-1.6,.9)]].map(([a,b])=>{let F=fr(a,b);const m=[(a[0]+b[0])/2-STALL[0],(a[1]+b[1])/2-STALL[1]];if(F.nx*m[0]+F.ny*m[1]<0)F=fr(b,a);return F});
  sides.forEach((F,i)=>{at(F,F.L/2);pl([236,234,228]);box(F,0,F.L,g-.05,g+1.08,-.05,0,'ft');pl([214,206,190]);box(F,-.05,F.L+.05,g+1.05,g+1.12,-.35,.06,'flrtb');if(!low){let q=i*31+9;for(let s=.2;s<F.L-.5;s+=.55){q=(q*37+59)&255;pl([[204,150,80],[176,60,50],[226,186,120],[120,70,40]][q&3]);box(F,s,s+.46,g+.45,g+.92,0,.015,'f')}}say(F,i%2?'CRÊPES':'CRÊPES · WAFFLES',F.L/2,g+.22,.26,.02,[150,40,60],'hum',i%2?.8:.95);
    // scalloped edge of the awning
    pl([226,220,204]);box(F,-.5,F.L+.5,g+2.45,g+2.75,.45,.5,'flrb');const L=F.L;B.q(F,[-.5,g+2.75,.5],[L+.5,g+2.75,.5],[L/2+.3*(i%2?0:1)*2,g+3.2,-(i%2?1.6:.9)+.0],[L/2-.3*(i%2?0:1)*2,g+3.2,-(i%2?1.6:.9)],[0,.9,.4],'t')});
  pl([70,70,74]);for(const[u,v]of c){const p=P(u,v);B.lathe(p[0],p[1],[[.03,g+1.05],[.03,g+2.7]],5)}
  pl([40,40,42]);const a=P(.5,.1);B.lathe(a[0],a[1],[[.24,g+1.12],[.24,g+1.24],[0,g+1.24]],low?8:14);const b=P(-.4,.1);B.lathe(b[0],b[1],[[.24,g+1.12],[.24,g+1.24],[0,g+1.24]],low?8:14);if(!low){pl([232,70,140]);for(const u of[-1.45,1.45])for(let k=0;k<4;k++){const p=P(u,.75);B.lathe(p[0],p[1],[[.0,g+1.25+k*.27],[.15,g+1.32+k*.27],[.15,g+1.42+k*.27],[0,g+1.5+k*.27]],6)}}
  ctx.colliders.push([...P(-.8,0),1.1],[...P(.8,0),1.1]);ctx.glow.push([...STALL,g+2.3,.5])}
