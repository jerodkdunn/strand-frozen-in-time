// PS Tattershall Castle: Humber paddle steamer of 1934, moored off Victoria Embankment as a public house. As she lay in 2025-26: grey hull, navy deckhouses.
import{MAT}from'./builder.js?v=2b0547ed';
import{Ship,tab,curve,mix}from'./lm_ships_kit.js?v=2b0547ed';
const GR=[108,119,129],NAVY=[36,49,92],WH=[212,214,212],RED=[200,58,60],BLK=[34,33,31],GUARD=[66,68,70],DECK=[120,112,100],WEED=[40,37,30],GOLD=Object.assign([196,160,84],{mt:.95}),FRED=[166,52,58],PILE=[50,50,50],CANOPY=[116,178,142],MESH=[78,82,92],RUST=[92,74,62];
const mixc=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t)),xs=(a,b,n)=>[...Array(n+1)].map((_,i)=>mix(a,b,i/n));
export const TA={o:[2.86,-589.92],X:[-.17022,-.98541]};
// heights: promenade deck edge, guard, top of the grey plating
const prom=curve([[-28,3.68],[-20,3.55],[-8,3.55],[2,3.57],[8,3.6],[15,3.64],[25.3,3.96],[28.5,4.16],[31.7,4.64]]),guard=tab([[-32,1.25],[-18,1.2],[2,1.18],[16,1.3],[31.7,1.14]]);
const bd=curve([[-32.3,0],[-32.1,1.3],[-31.6,2.5],[-30.8,3.3],[-29.5,3.8],[-26,4.4],[-22,4.85],[-16,5.05],[0,5.05],[15,5.05],[21,4.6],[25,3.7],[28,2.45],[30,1.25],[31.3,.35],[31.72,.05]]),bw=curve([[-32.3,0],[-30.5,.9],[-28,2.4],[-22,4.1],[-14,4.8],[0,4.9],[14,4.75],[20,3.9],[25,2.7],[29,1.1],[31.72,.04]]);
const stem=()=>31.72,stern=curve([[-1,-25.5],[0,-29],[.6,-30.9],[1.2,-32.3],[2.95,-31.6],[5,-30.6]]);
const hb=(x,h)=>{const a=stern(h),s=-32.3+64.02*Math.max(0,Math.min(1,(x-a)/(31.72-a))),t=Math.max(0,Math.min(1.15,(h+.2)/2.6));return mix(bw(s),bd(s),t)};
export const TA_HULL={x0:stern,x1:stem,b:hb};
// the wider main deck over the paddles, and the guard outside it
const F0=14.6,A0=-16.3,side=tab([[-31,3.1],[-29.5,3.8],[-26,4.4],[-22,4.85],[-18.5,5.08],[A0,5.3],[-12.6,7.95],[-8,8],[6,8],[11,7.95],[12.6,7.7],[13.6,7.1],[14.3,6.2],[F0,5.1]]),gs=tab([[-18.5,5.1],[-17,5.6],[-14.6,7.3],[-12.4,8.45],[-8,8.55],[8,8.55],[11.4,8.45],[13,8],[14.2,7.15],[15.2,6.1],[16.3,5.1]]);
const nrm=(a,b,s,f=side)=>{const m=(f(a)-f(b))/(b-a),l=Math.hypot(m,1);return[m/l,s/l,0]};
const edge=x=>x>F0?hb(x,prom(x)):side(x);
function ship(ctx){const k=new Ship(ctx,TA.o,TA.X),{B,low}=k,cols=n=>xs(0,1,n).map(t=>t-.11*Math.sin(2*Math.PI*t));
  k.kind('hero').col(GR);
  // hull to the guard line, with the red stripe fore and aft
  k.hull(TA_HULL,[-.7,.3,x=>guard(x)-.14],[WEED,mixc(GR,BLK,.45)],cols(low?18:36));
  const fwd={x0:()=>F0,x1:stem,b:hb},aft={x0:stern,x1:()=>A0,b:hb};
  k.hull(fwd,[x=>guard(x)-.15,x=>guard(x)+.02,x=>mix(guard(x),prom(x),.5),prom],[RED,GR,GR],cols(low?10:22));
  // grey plating aft: waist-high by the saloon windows, sweeping up round the stern
  const rail=tab([[-32.4,2.95],[-25.4,2.98],[-24.6,2.6],[-24,2.42],[-8.5,2.27],[-7.8,2.5],[-7.4,2.95],[-7.1,3.5]]);
  k.hull(aft,[x=>guard(x)-.15,x=>guard(x)+.02,x=>mix(guard(x),rail(x),.5),rail],[RED,GR,GR],cols(low?12:26));k.hull({x0:()=>-27.6,x1:()=>A0,b:hb},[rail,prom],[WH],xs(0,1,low?5:10));
  k.H=TA_HULL;
  // raised bulwark round the bows, sweeping down to the deck
  const bt=tab([[28.5,4.14],[28.8,4.25],[29.16,4.54],[29.52,4.92],[29.81,5.2],[30.02,5.28],[31.72,5.4]]);k.hull({x0:()=>28.5,x1:stem,b:hb},[prom,bt],[GR],xs(0,1,low?6:14));for(const s of[1,-1]){const P=xs(28.5,31.6,low?5:10).map(x=>[x,Math.max(.02,hb(x,prom(x))-.07)*s]);k.col(mixc(GR,BLK,.15));for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];k.face([[...a,prom(a[0])],[...b,prom(b[0])],[...b,bt(b[0])],[...a,bt(a[0])]],.8,[0,-s,0]);k.col(GR);const o=p=>[p[0],hb(p[0],bt(p[0]))*s];k.face([[...a,bt(a[0])],[...b,bt(b[0])],[...o(b),bt(b[0])],[...o(a),bt(a[0])]],1,[0,0,1])}}
  // sponson sides
  const X=[F0,14.3,13.6,12.6,11,6,0,-4,-7.1,-7.4,-7.8,-8.5,-10.5,-12.6,A0];
  for(const s of[1,-1]){const wall=(a,b,ha,hb_,ta,tb,o=0,c=GR,ao=1)=>{k.col(c);const A=[a,(side(a)+o)*s],D=[b,(side(b)+o)*s];k.face([[...A,ha],[...D,hb_],[...D,tb],[...A,ta]],ao,nrm(a,b,s))};
    for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1];if(a<=-7.1){wall(a,b,guard(a),guard(b),rail(a),rail(b));wall(a,b,rail(a),rail(b),prom(a),prom(b),-.04,WH)}else wall(a,b,guard(a),guard(b),prom(a),prom(b))}
    // a strake plated over further out
    k.col(GR);const L=[8,4,0,-4,-7.5,-10.3];for(let i=0;i<L.length-1;i++)wall(L[i],L[i+1],guard(L[i]),guard(L[i+1]),2.3,2.28,.14),k.face([[L[i],(side(L[i])+.14)*s,2.3],[L[i+1],(side(L[i+1])+.14)*s,2.28],[L[i+1],side(L[i+1])*s,2.28],[L[i],side(L[i])*s,2.3]],1,[0,0,1]);k.face([[8,(side(8)+.14)*s,1.18],[8,side(8)*s,1.18],[8,side(8)*s,2.3],[8,(side(8)+.14)*s,2.3]],1,[1,0,0]);
    // guard: a heavy timber shelf on brackets
    const G=[16.3,15.2,14.2,13,11.4,8,2,-3,-8,-12.4,-14.6,-17,-18.5];for(let i=0;i<G.length-1;i++){const a=G[i],b=G[i+1],q=(x,h,i_)=>[x,i_?4.3*s:gs(x)*s,h];k.col(GUARD);k.face([q(a,guard(a)+.02),q(b,guard(b)+.02),q(b,guard(b)+.02,1),q(a,guard(a)+.02,1)],1,[0,0,1]);k.face([q(a,guard(a)-.26),q(b,guard(b)-.26),q(b,guard(b)+.02),q(a,guard(a)+.02)],1,nrm(a,b,s,gs));k.B.c=BLK;k.face([q(a,guard(a)-.26),q(b,guard(b)-.26),q(b,guard(b)-.26,1),q(a,guard(a)-.26,1)],.45,[0,0,-1])}
    k.kind('hi',0);for(let x=12;x>-15;x-=low?4.5:1.5){k.col(BLK);k.bar([x,4.7*s,.1],[x-.25,(gs(x)-.15)*s,guard(x)-.26],.12,.12)}k.col([104,82,62]);for(const x of[4.3,-.4,-5.9,-11.1])k.bar([x,(gs(x)+.05)*s,-.1],[x,(gs(x)+.05)*s,1.6],.28,.16,[0,1,0]);k.kind('hero',0)}
  // decks
  const dk=[...xs(-27.6,A0,low?4:8),-14.5,-12.6,...xs(-11,11,low?5:9),12.6,13.6,14.3,F0,...xs(F0+.01,31.6,low?9:18)];k.col(DECK);k.deck(dk,edge,x=>prom(x)-.02,.05,-.02);k.deck(xs(-32,-27.5,low?5:9),x=>hb(x,2.9),()=>2.82,0,-.03);
  k.col(WH);{const w=side(-27.6)-.1;k.face([[-27.6,w,2.82],[-27.6,-w,2.82],[-27.6,-w,3.66],[-27.6,w,3.66]],.85,[-1,0,0]);}
  for(const s of[1,-1]){const P=dk.filter(x=>x<28.5).map(x=>[x,edge(x)*s,prom(x)]);k.col(GUARD);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],o=(p,e,h)=>[p[0],p[1]+e*s,p[2]+h];if(b[0]-a[0]<.05)continue;k.face([o(a,.07,-.1),o(b,.07,-.1),o(b,.07,.03),o(a,.07,.03)],1,nrm(a[0],b[0],s,edge));k.face([o(a,.07,.03),o(b,.07,.03),o(b,-.1,.03),o(a,-.1,.03)],1,[0,0,1])}}
  openings(k);upper(k);bridge(k);after(k);rails(k);life(k);gangways(k);moorings(k);lighter(k)}
function openings(k){const{low}=k;
  const on=(x,h,s)=>x>F0||x<A0?k.on(x,h,s).p:[x,side(x)*s,h];
  const win=(x0,x1,h0,h1,s,o={})=>{if(x0>x1)[x0,x1]=[x1,x0];const a=on(x1,(h0+h1)/2,s),b=on(x0,(h0+h1)/2,s),e=o.e??.03,f=p=>[p[0],p[1]+e*s];s>0?k.win(f(a),f(b),h0,h1,{g:0,d:.02,...o}):k.win(f(b),f(a),h0,h1,{g:0,d:.02,...o})};
  for(const s of[1,-1]){k.kind('hero',10);const gl={f:[70,78,84]};win(22.76,25.31,2.2,3.5,s,{...gl,n:2,t:3});win(18.83,21.57,2.07,3.38,s,{...gl,n:2,t:3});win(14.85,17.74,1.95,3.3,s,{...gl,n:2,t:3});win(9.12,10.2,2.62,3.28,s,gl);win(1.7,2.77,2.58,3.25,s,gl);
    for(const[a,b]of[[-8.49,-7.66],[-9.64,-8.79],[-10.79,-9.94],[-11.9,-11.1],[-13.55,-12.85],[-14.45,-13.75],[-15.3,-14.6],[-16.15,-15.45],[-17.4,-16.6],[-18.45,-17.65],[-19.6,-18.8],[-20.65,-19.85],[-22.2,-21.4],[-23.2,-22.4],[-24.2,-23.4]])win(a,b,2.6,3.25,s,{e:a<A0?.05:0,f:[225,226,224]});
    k.kind('hi',0);for(const x of[12.2,5.35,6.58,.05,-5.15,11.2])k.port([x,(side(x)+.005)*s,2.95],nrm(x-.3,x+.3,s),.2,GR);
    // air conditioners on the guard, bollards, vents
    for(const x of[11.6,10.1]){const y=side(x)+.05;k.col([150,156,160]);k.block(x-.45,x+.45,s>0?y:-y-.42,s>0?y+.42:-y,1.42,2.15);if(!low){k.col([60,64,68]);k.turn([x+.08,(y+.42)*s,1.78],[0,s,0],[[.27,0],[.27,.012],[0,.012]],10)}}
    k.col(BLK);for(const x of[15.4,8.2,-16.2])for(const e of[-.15,.15])k.turn([x+e,(gs(x)-.25)*s,guard(x)],[0,0,1],[[.07,0],[.07,.28],[.1,.3],[.1,.34],[0,.34]],6);
    // her name on the bow
    const q=k.on(27,3.3,s),R=un([-s*q.n[1]*s,q.n[0]*s,0]);k.text('TATTERSHALL CASTLE',q.p.map((v,i)=>v+q.n[i]*.07),s>0?[-q.n[1],q.n[0],0].map((v,i,a)=>v/Math.hypot(a[0],a[1])):[-q.n[1],q.n[0],0].map((v,i,a)=>v/Math.hypot(a[0],a[1])),[0,0,1],.42,[226,228,228],3.9,'sans')}
  // and round the stern, letter by letter
  k.kind('hi',-31);const ring=(t,w,h,sz,rise)=>{const A=[...t],n=A.length;A.forEach((c,i)=>{if(c===' ')return;const y=w*(.5-(i+.5)/n),hh=h+rise*(1-(2*y/w)**2);let lo=-32.4,hi=-28;for(let j=0;j<18;j++){const m=(lo+hi)/2;hb(m,hh)<Math.abs(y)?lo=m:hi=m}const e=.3,f=Y=>{let a=-32.4,b=-28;for(let j=0;j<18;j++){const m=(a+b)/2;hb(m,hh)<Math.abs(Y)?a=m:b=m}return a},dx=(f(y-e)-f(y+e)),R=un([dx,-2*e,0]),U=un([.4,0,1]);k.text(c,[lo-.07,y,hh],R,U,sz,[232,234,232],null,'sans')})};ring('TATTERSHALL CASTLE',4.3,2.15,.5,.25);ring('GRIMSBY',1.9,1.72,.36,.06)}
const un=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
function posts(k,P,h0,h1,w=.09){for(const[x,y]of P)k.bar([x,y,h0],[x,y,h1],w,w,[0,1,0])}
// white frame with its run-out awning: eaves at y0 and y1, ridge between
function awning(k,x0,x1,y0,y1,h0,h1,base){const{low}=k,a=Math.min(x0,x1),b=Math.max(x0,x1),m=(y0+y1)/2;k.col(WH);posts(k,[[a,y0],[b,y0],[a,y1],[b,y1]],base,h0,.14);for(const x of[a,b])k.bar([x,m,base],[x,m,h1],.1,.1,[0,1,0]);
  for(const y of[y0,y1])k.block(a-.15,b+.15,y-.11,y+.11,h0-.06,h0+.16);k.block(a-.15,b+.15,m-.13,m+.13,h1-.05,h1+.12);
  k.col([232,226,212]);for(const[c,ha,e,hc]of[[y0,h0+.12,m,h1+.04],[m,h1+.04,y1,h0+.12]]){const q=[[a,c,ha],[b,c,ha],[b,e,hc],[a,e,hc]];k.face(q,1,[0,0,1]);k.face(q,.6,[0,0,-1])}for(const x of[a,b])k.face([[x,y0,h0+.12],[x,y1,h0+.12],[x,m,h1+.04]],.9,[x===a?-1:1,0,0]),k.face([[x,y0,h0+.12],[x,y1,h0+.12],[x,m,h1+.04]],.6,[x===a?1:-1,0,0]);
  if(!low){k.col(WH);for(let i=0;i<=3;i++){const x=mix(a,b,i/3);k.bar([x,y0,h0+.18],[x,m,h1+.1],.07,.05);k.bar([x,y1,h0+.18],[x,m,h1+.1],.07,.05)}
    // strings of lamps under the eaves
    k.kind('hi',(a+b)/2);k.B.emis=.5;k.B.c=[255,226,170];for(const y of[y0,y1])for(let i=0;i<14;i++){const t=(i+.5)/14,x=mix(a,b,t),h=h0-.16-.14*Math.abs(Math.sin(t*9.42));k.block(x-.03,x+.03,y-.03,y+.03,h-.06,h)}k.B.emis=0}}
function upper(k){const{B,low}=k,d=x=>prom(x)-.02;
  // foredeck: hood over the windlass, mast, bell-mouthed ventilators
  k.kind('hero',24);k.col(WH);{const n=low?5:9,L=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;L.push([26.7-1.35*(1-Math.cos(a)),d(26)+1.35*Math.sin(a)])}for(let i=0;i<n;i++){const a=L[i],b=L[i+1];k.face([[a[0],-.75,a[1]],[a[0],.75,a[1]],[b[0],.75,b[1]],[b[0],-.75,b[1]]],1)}for(const s of[1,-1])k.face([[25.35,.75*s,d(25)],...(s>0?L.slice().reverse():L).map(p=>[p[0],.75*s,p[1]])],1,[0,s,0]);k.face([[25.35,.75,d(25)],[25.35,-.75,d(25)],[25.35,-.75,5.3],[25.35,.75,5.3]],.8,[-1,0,0])}
  k.col([236,236,234]);k.turn([25.45,0,3.95],[-.088,0,1],[[.2,0],[.17,1.2],[.14,8],[.09,13.2],[.05,13.9],[0,13.9]],10,{smooth:1});k.bar([24.95,-.5,9.4],[24.95,.5,9.4],.06,.06);
  const inn=[170,166,158];k.cowl(25,2.2,d(25),.24,1.95,-1,WH,inn);k.cowl(25,-2.2,d(25),.24,1.95,-1,WH,inn);k.cowl(15.2,2.3,d(15),.24,1.95,-1,WH,inn);k.cowl(15.2,-2.3,d(15),.24,1.95,-1,WH,inn);
  k.kind('hi',24);k.col([80,82,86]);for(const s of[1,-1])k.line([24.9,0,11.6],[21,4.5*s,d(21)],.014);k.col(WH);k.rod([31.1,0,4.6],[31.1,0,6.9],.03,5);k.block(31,31.3,-.12,.12,6.4,6.5);
  k.kind('hero',14);awning(k,18.1,10.4,-3.6,3.6,6.5,7,d(14));
  // bar under a flat navy roof, with the old Land Rover on top
  k.kind('hero',5);k.col(NAVY);k.block(1.8,10.2,-4.9,3.8,5.74,5.92,{bot:1});k.col(WH);posts(k,[[10,3.6],[10,-4.6],[6,-4.6],[2.6,3.6]],d(5),5.74,.1);k.col(NAVY);k.block(-.4,5.2,-3,2.6,d(2),5.74);k.win([5.1,2.63],[2.2,2.63],4.35,5.5,{n:3,g:.06,d:.02,f:[60,50,42]});k.win([1.6,2.63],[-.2,2.63],4.35,5.5,{n:2,g:.06,d:.02,f:[60,50,42]});k.col([30,31,36]);k.block(5.2,8.6,-3,-1.2,d(6),4.7);k.col([70,58,48]);k.block(5.15,8.7,-3.05,-1.1,4.7,4.78);k.col([34,35,42]);k.block(5.2,8.4,-4.5,-3.9,d(6),5.6);
  rover(k,6.75,-1.35,5.92)}
// the glazed bridge, right across the ship on legs, its front bowed forward and its windows canted out
function bridge(k){const{B,low}=k,d=x=>prom(x)-.02;k.kind('hero',0);
  const n=5,M=(a,c,e)=>{const P=[];for(let i=-n;i<=n;i++){const t=i/n,q=Math.abs(t);P.push([mix(a[0],c[0],q**1.35),t*c[1]])}return[...P,[e[0],e[1]],[e[0],-e[1]]]},b=M([1.95,0],[.75,6.95],[-1.1,6.95]),t=M([2.85,0],[1.45,7.5],[-1.1,7.5]),f=.5,mid=b.map((p,i)=>[mix(p[0],t[i][0],f),mix(p[1],t[i][1],f)]),h0=5.76,hm=6.86,h1=8.05,N=b.length;
  k.col(NAVY);k.loft(b,h0,mid,hm,{top:0,bot:1});k.col([92,84,74]);k.flat(mid,hm-.9,1,.7);
  const bays=[];for(let i=0;i<N;i++){const j=(i+1)%N,L=Math.hypot(mid[j][0]-mid[i][0],mid[j][1]-mid[i][1]),m=i<2*n?1:i===N-2?9:2;for(let q=0;q<m;q++)bays.push([i,j,q/m,(q+1)/m,i===N-2&&q>2&&q<6])}
  const L=(P,i,j,u)=>[mix(P[i][0],P[j][0],u),mix(P[i][1],P[j][1],u)];
  for(const[i,j,u,v,shut]of bays){const q=[[...L(mid,i,j,u),hm],[...L(mid,i,j,v),hm],[...L(t,i,j,v),h1],[...L(t,i,j,u),h1]];if(shut){k.col(NAVY);k.face(q,1);continue}pane(k,q);k.col(WH);k.bar(q[0],q[3],.1,.1,[0,1,0]);if(!low||u===0)k.bar([...L(b,i,j,u),h0],q[0],.06,.08,[0,1,0])}
  k.col(WH);for(let i=0;i<N;i++){const j=(i+1)%N;k.bar([...mid[i],hm],[...mid[j],hm],.1,.1);k.bar([...b[i],h0],[...b[j],h0],.14,.14);k.bar([...t[i],h1],[...t[j],h1],.1,.1)}
  {const R=t.map(([x,y],i)=>[x+(i>2*n?-.12:.42),y*1.045]);k.col(NAVY);k.loft(R,h1,R,h1+.17,{top:0,bot:1});k.col(mixc(NAVY,[150,170,205],.28));k.flat(R,h1+.17,1);k.col([226,228,226]);if(!low)for(const y of[-5.4,0,5.4])k.block(.3-Math.abs(y)*.12,.9-Math.abs(y)*.12,y-.3,y+.3,h1+.17,h1+.3)}
  // the lobby behind it, by the funnel, and legs to the deck
  k.col(NAVY);k.block(-3.3,-1.1,-1.5,1.5,5.7,7.75);k.block(-3.5,-1,-1.7,1.7,7.75,7.87,{bot:1});k.col(WH);for(const s of[1,-1]){k.bar([.75,6.95*s,h0],[.35,6.75*s,d(0)],.14,.14,[0,1,0]);k.bar([-1.1,6.95*s,h0],[-1.1,6.75*s,d(-1)],.14,.14,[0,1,0]);for(const[x,y]of[[1.5,4.6],[1.75,2.4]])k.bar([x,y*s,h0],[x,y*s,d(1)],.1,.1,[0,1,0])}}
function after(k){const{B,low}=k,d=x=>prom(x)-.02;
  // funnel, raked, red top between white bands
  k.kind('hero',-6);{const X0=-5.45,sl=-.128,H0=5.85,r=1.2,f=(h,e=0)=>[X0+(h-H0)*sl,h,r+e,r+e],T=(a,b,c,e=0)=>{k.col(c);k.tube([f(a,e),f(b,e)],low?16:30)};T(3.5,10.25,NAVY);T(10.25,10.68,WH);T(10.68,11.04,NAVY);T(11.04,11.42,WH);T(11.42,13.72,FRED);T(13.64,13.76,FRED,.04);k.col([40,30,30]);k.flat([...Array(20)].map((_,i)=>{const a=i/20*6.2832;return[f(13.7)[0]+Math.cos(a)*r,Math.sin(a)*r]}),13.7,1,.5);
    k.kind('hi',-6);const q=h=>f(h)[0]+r+.28;k.col(NAVY);if(!low)for(let h=6;h<12;h+=.32)k.line([q(h),-.2,h],[q(h),.2,h],.015);for(const y of[-.2,.2])k.line([q(5.8),y,5.8],[q(12),y,12],.025);k.col(WH);k.line([-5.6,.3,12.4],[-5.75,.3,16.6],.045);k.line([-5.72,-.35,16],[-5.72,.95,16],.03);k.line([-5.7,.3,15.4],[-7.3,.7,13.75],.02);k.line([-5.7,.3,15.4],[-7.3,-.7,13.75],.02);k.col([70,74,90]);if(!low)for(const h of[6.9,7.9,9,12.2,13])k.tube([[f(h)[0],h-.012,r+.012,r+.012],[f(h)[0],h+.012,r+.012,r+.012]],24)}
  // bar behind the bridge with its framed bills, then kitchen and stores under one roof
  k.kind('hero',-5);k.col(NAVY);k.block(-6.7,-1.8,-3.1,2.7,d(-5),5.72);k.kind('hi',-5);for(const[s,y]of[[1,2.7],[-1,3.1]]){for(const x of[-3.1,-4.1,-5.1,-6.1]){k.col(GOLD);k.block(x-.3,x+.3,s>0?y:-y-.04,s>0?y+.04:-y,4.72,5.5);k.col([212,206,190]);k.block(x-.22,x+.22,s>0?y+.02:-y-.055,s>0?y+.055:-y-.02,4.81,5.41)}k.col([52,40,34]);k.block(-6.4,-2.4,s>0?y:-y-.5,s>0?y+.5:-y,4.5,4.58)}
  k.kind('hero',-10);k.col([128,130,126]);k.block(-8.4,-6.7,-2.6,2.2,d(-7),5.7);k.col(NAVY);k.block(-13.4,-8.4,-3.1,2.2,d(-10),5.7);k.col(mixc(NAVY,GUARD,.3));k.block(-13.7,-6.3,-3.5,2.7,5.84,6,{bot:1});k.col([70,110,160]);k.block(-8.6,-7.3,-1.6,-.5,6,6.6);k.col([60,64,84]);k.block(-11.2,-9.2,-3,-1.5,6,6.7);k.col([66,126,184]);k.block(-10.8,-9.9,.4,1.5,6,6.45);k.col([176,182,184]);k.turn([-12.6,-2.2,6],[0,0,1],[[.35,0],[.35,.5],[.5,.55],[.3,.85],[0,.9]],10);
  // the sign shed set along the slant of the deck
  k.kind('hero',-15);{const A=[[-13.75,2.3],[-18.4,2.5],[-18.3,3.75],[-14.3,6.75],[-13.75,6.75]].reverse();k.col(NAVY);k.loft(A,d(-15),A,5.7,{top:0});k.lid(A,5.7,[58,62,74],.14,.12,NAVY);k.kind('hi',-16);for(const s of[1]){const a=[-14.3,6.75],b=[-18.3,3.75],l=Math.hypot(4,3),R=[-4/l,-3/l,0],N=[-3/l,4/l,0],c=(t,h,e)=>[mix(a[0],b[0],t)+N[0]*e,mix(a[1],b[1],t)+N[1]*e,h],Q=(t0,t1,h0,h1,e,c_)=>{k.col(c_);k.face([c(t0,h0,e),c(t1,h0,e),c(t1,h1,e),c(t0,h1,e)],1,N)};Q(.2,.78,4.25,5.55,.05,[44,48,62]);k.text('TATTERSHALL',c(.49,5.3,.08),R,[0,0,1],.42,GOLD,2.4,'serif');k.text('CASTLE',c(.49,4.96,.08),R,[0,0,1],.42,GOLD,1.5,'serif');k.text('PUB ON THE THAMES',c(.49,4.58,.08),R,[0,0,1],.24,[150,138,112],2.1,'sans');Q(.82,.97,3.9,5.55,.04,[196,190,70]);Q(.82,.97,3.9,4.7,.05,[26,26,28])}}
  k.kind('hero',-18);awning(k,-13.9,-24,-3.3,3.3,6.05,6.6,d(-19));k.col([46,58,48]);k.block(-16.4,-15.6,-1.4,1.8,d(-16),5.4);k.col([44,36,32]);k.block(-14.3,-13.9,-3.1,2.2,d(-14),5.9);
  // name along the rail, white dodgers by the steps, board across the stern rail
  k.kind('hero',-3);for(const s of[1,-1]){const y=x=>(side(x)+.02)*s,a=1.9,b=-7.66,h=x=>prom(x)+.06,q=(x,e,z)=>[x,y(x)+e*s,h(x)+z];k.col(NAVY);k.face([q(a,.06,0),q(b,.06,0),q(b,.06,.95),q(a,.06,.95)],1,[0,s,0]);k.face([q(a,0,0),q(b,0,0),q(b,0,.95),q(a,0,.95)],.7,[0,-s,0]);k.face([q(a,0,.95),q(b,0,.95),q(b,.06,.95),q(a,.06,.95)],1,[0,0,1]);
    k.text('PUB ON THE THAMES',[(a+b)/2,y(-3)+.085*s,h(-3)+.47],[-s,0,0],[0,0,1],1,[238,238,238],8.6,'sans');
    if(s>0)for(const[x0,x1]of[[-8.2,-9.6],[-9.63,-11.1],[-11.13,-12.58],[-12.62,-14]]){const p=(x,z,e)=>[x,y(x)+e*s,h(x)+z],N=nrm(x1,x0,s);k.col([228,228,224]);k.face([p(x0,0,.05),p(x1,0,.05),p(x1,1,.05),p(x0,1,.05)],1,N);k.col(NAVY);k.face([p(x0,0,0),p(x1,0,0),p(x1,1,0),p(x0,1,0)],.7,N.map(v=>-v))}}
  k.kind('hi',-28);k.col(NAVY);k.block(-27.75,-27.68,-2.4,2.4,3.75,4.42);k.text('PUB ON THE THAMES',[-27.77,0,4.08],[0,-1,0],[0,0,1],.8,[238,238,238],4.4,'sans');k.col(WH);k.rod([-31.1,0,2.85],[-31.1,0,6.9],.05,6);k.block(-31.18,-31.02,-.5,.5,6.3,6.38);
  k.col([44,46,50]);for(const y of[-2.5,-.6,.6,2.5])k.turn([-30.3,y*.9,2.82],[0,0,1],[[.14,0],[.11,.05],[.11,.4],[.17,.44],[.17,.5],[0,.5]],7);k.col(WH);k.block(-28.3,-27.7,1,2.2,2.82,3.5)}
// a sheet of glass from four corners
function pane(k,q){const B=k.B,m=B.M;B.M=B.mesh('clear');B.m=MAT.PLAIN;B.flag=13;B.c=[120,140,146];k.face(q,1);k.face([q[1],q[0],q[3],q[2]],1);B.M=m;B.flag=0}
// the old Land Rover that stands on the bar roof; x = its nose, y = its starboard side
function rover(k,x,y,h){const{low}=k;k.kind('hi',5);const y0=y,y1=y+1.65,G=[38,74,52],s=(P,c,a=y0,b=y1)=>{k.col(c);for(const[y,n]of[[b,1],[a,-1]])k.face((n>0?P:P.slice().reverse()).map(p=>[x-p[0],y,h+p[1]]),1,[0,n,0]);for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];k.face([[x-p[0],b,h+p[1]],[x-p[0],a,h+p[1]],[x-q[0],a,h+q[1]],[x-q[0],b,h+q[1]]],1)}};
  s([[.05,.38],[3.6,.38],[3.6,1],[.05,1]],G);s([[.05,1],[1.15,1],[1.15,1.14],[.1,1.1]],G,y0+.2,y1-.2);s([[1.2,1],[2.2,1],[2.2,1.76],[1.5,1.76]],[46,58,58],y0+.08,y1-.08);s([[2.15,1],[3.6,1],[3.55,1.9],[2.15,1.9]],[226,224,214]);
  for(const a of[.75,2.85])for(const[y,e]of[[y0-.02,-1],[y1+.02,1]]){k.col([26,26,28]);k.turn([x-a,y-.18*e,h+.36],[0,e,0],[[.36,0],[.36,.18],[0,.18]],low?8:14);k.col(G);k.turn([x-a,y,h+.36],[0,e,0],[[.17,0],[.17,.01],[0,.01]],8)}
  for(const s of[1,-1])k.text('Chase',[x-1.75,(s>0?y1+.01:y0-.01),h+.72],[-s,0,0],[0,0,1],.42,[236,236,230],.8,'script')}
// tables and heaters about the open deck
function life(k){const{low}=k;k.kind('hi',12);for(const[x,ys]of[[23.2,[-1.9,1.9]],[21,[-2.4,0,2.4]],[18.9,[-2.9,0,2.9]],[16.6,[-2.4,0,2.4]],[14,[-2.4,.2,2.4]],[12,[-2.4,.2,2.4]],[9,[5.6]],[6.4,[5.4,-6.4]],[3.6,[5.6]],[-3.4,[5.6]],[-6,[5.6,-5.6]],[-9.8,[4.6]],[-19,[-2,2]],[-21.4,[-2,0,2]],[-25.5,[-2,2]]])for(const y of ys)k.table(x,y,prom(x)-.02,Math.abs(y)>4?90:0);
  for(const[x,y]of[[6.9,6.9],[-1.2,7.2]])for(const s of[1,-1]){const h=prom(x);k.col([206,208,208]);k.turn([x,y*s,h],[0,0,1],[[.26,0],[.2,.75],[.13,.78],[.03,1.95],[.3,2],[.3,2.06],[0,2.14]],4)}}
function rails(k){const{low}=k;k.kind('hi',12);k.col(WH);const R=(L,o={},S=[1,-1])=>{for(const s of S)k.rail(L.map(x=>[x,(edge(x)-.06)*s,prom(x)]),{h:[1,.75,.5,.25],gap:1.35,...o})};
  R([28.9,27,25,23,20.5,17.5,F0+.02]);R([14.3,13.6,12.6,11,7.5]);R([6,2]);R([7.5,6],{},[1]);R([-7.7,-8.2]);R([-8.2,-10.6],{},[-1]);R([-13.2,A0,-19],{},[-1]);R([-14,A0,-19],{},[1]);k.kind('hi',-22);R([-19,-22,-25,-27.6]);k.rail([[-27.6,4.3,3.68],[-27.6,-4.3,3.68]],{h:[1,.75,.5,.25]});for(const s of[1,-1])k.rail([-27.8,-29,-30.2,-31,-31.4].map(x=>[x,(hb(x,2.9)-.12)*s,2.9]),{h:[.95,.63,.32],gap:1.2});k.rail([[-31.4,hb(-31.4,2.9)-.12,2.9],[-31.5,0,2.9],[-31.4,.12-hb(-31.4,2.9),2.9]],{h:[.95,.63,.32]});
  // belts
  k.col([226,92,52]);for(const s of[1,-1])for(const x of[22.8,15])k.turn([x,(edge(x)+.05)*s,prom(x)+.55],[0,s,0],[[.24,-.05],[.38,-.05],[.38,.05],[.24,.05],[.24,-.05]],low?8:12)}
// ---- what holds her to the land. The river wall runs at y about -29.5; its parapet stands 4.8 above the water, the pavement behind 3.6.
const QY=-29.6,PAR=4.95,PAV=3.62;
// a lattice gangway square to the ship, x = its middle, from (y0,h0) to (y1,h1)
function lattice(k,x,w,y0,h0,y1,h1,H,fill){const{low}=k,L=y0-y1,n=Math.round(L/(low?2.8:1.4)),at=(t,s,h)=>[x+s*w/2,mix(y0,y1,t),mix(h0,h1,t)+h];k.col([74,76,80]);k.face([at(0,1,0),at(0,-1,0),at(1,-1,0),at(1,1,0)],1,[0,0,1]);k.face([at(0,1,-.14),at(0,-1,-.14),at(1,-1,-.14),at(1,1,-.14)],.5,[0,0,-1]);
  for(const s of[1,-1]){k.col(fill);const q=[at(0,s*.97,0),at(1,s*.97,0),at(1,s*.97,H*.92),at(0,s*.97,H*.92)];k.face(q,1,[s,0,0]);k.face(q,.8,[-s,0,0]);k.col(WH);k.bar(at(0,s,H),at(1,s,H),.1,.1);k.bar(at(0,s,-.07),at(1,s,-.07),.1,.16);for(let i=0;i<n;i++){const a=i/n,m=(i+.5)/n,b=(i+1)/n;k.bar(at(a,s*1.02,0),at(m,s*1.02,H),.07,.07,[1,0,0]);k.bar(at(m,s*1.02,H),at(b,s*1.02,0),.07,.07,[1,0,0])}for(const t of[0,1])k.bar(at(t,s,0),at(t,s,H),.1,.1,[1,0,0])}}
// steps from the top of the parapet to the pavement
function steps(k,x,w){const n=5;k.col([120,122,122]);for(let i=0;i<n;i++)k.block(x-w/2,x+w/2,QY-1.2-(i+1)*.32,QY-1.2-i*.32,PAV-.05,mix(PAR,PAV,(i+1)/(n+.5)));k.block(x-w/2,x+w/2,QY-1.25,QY-.3,PAV-.05,PAR);k.col([70,74,78]);for(const s of[1,-1])k.rail([[x+s*w/2,QY-.3,PAR],[x+s*w/2,QY-1.2,PAR],[x+s*w/2,QY-2.8,PAV]],{h:[1.05,.55],gap:1});const[a,b]=[k.map(x-w/2,QY-.2),k.map(x+w/2,QY-.2)],[c,d]=[k.map(x-w/2,QY-2.8),k.map(x+w/2,QY-2.8)];k.ctx.colliders.push(['w',...a,...c],['w',...b,...d],['w',...c,...d])}
function gangways(k){const{B,low}=k;
  // forward: the way in, under a green arched canopy
  k.kind('hero',8,-18);const x=8.2,w=2.3,y0=-6.2,h0=3.72,hh=y=>mix(h0,PAR,(y0-y)/(y0-QY));lattice(k,x,w,y0,h0,QY-.3,PAR,1.15,[58,76,62]);
  const n=low?5:8,W=1.75,arc=[...Array(n+1)].map((_,i)=>{const a=Math.PI*(i/n);return[x+W*Math.cos(a),2.15+.62*Math.sin(a),Math.cos(a),Math.sin(a)]}),ys=xs(-5.4,QY-.5,low?6:16);
  for(let j=0;j<ys.length-1;j++)for(let i=0;i<n;i++){const a=arc[i],b=arc[i+1],P=(p,y)=>[p[0],y,hh(y)+p[1]],q=[P(a,ys[j]),P(b,ys[j]),P(b,ys[j+1]),P(a,ys[j+1])],N=un([(a[2]+b[2])/2*.62,0,(a[3]+b[3])/2*1.75+.05]);k.B.m=MAT.PLAIN;k.B.c=j%2?CANOPY:mixc(CANOPY,WH,.06);k.face(q,1,N);k.B.c=[70,120,92];k.face(q,.7,N.map(v=>-v))}
  for(const[y,s]of[[ys[0],1],[ys[ys.length-1],-1]]){k.col([64,158,92]);k.face(arc.map(p=>[p[0],y,hh(y)+p[1]]),1,[0,s,0]);k.face(arc.map(p=>[p[0],y-.02*s,hh(y)+p[1]]),.8,[0,-s,0])}
  k.col([54,104,74]);for(const s of[1,-1])for(let i=0;i<=(low?5:10);i++){const y=mix(y0,QY,i/(low?5:10));k.bar([x+s*w/2,y,hh(y)+1.1],[x+s*1.5,y,hh(y)+2.25],.09,.09,[0,1,0])}
  if(!low){k.kind('hi',8,-18);for(const s of[1,-1])for(let i=0;i<46;i++){const y=mix(y0-.3,QY,(i+.5)/46),r=.1+.07*Math.abs(Math.sin(i*2.4));k.col(i%3?[62,92,50]:[86,116,62]);k.block(x+s*1.2-r,x+s*1.2+r,y-.24,y+.24,hh(y)+1.12,hh(y)+1.24+r,{b:.05})}}
  k.kind('hero',8,-30);steps(k,x,2.3);
  // after: stores gangway with its little crane
  k.kind('hero',-11,-18);lattice(k,-11.6,2.5,-7.3,3.72,QY-.3,PAR,1.3,MESH);k.col([214,164,50]);k.face([[-10.33,-20,5.1],[-10.33,-24.5,5.35],[-10.33,-24.5,5.95],[-10.33,-20,5.7]],1,[-1,0,0]);k.col(WH);for(const s of[1,-1]){k.block(-11.6+s*1.25-.05,-11.6+s*1.25+.05,QY-.6,QY+.5,PAR+.1,PAR+2.2)}steps(k,-11.6,2.5);
  k.kind('hero',-8,-8);k.col(WH);k.bar([-7.9,-7.7,3.5],[-7.9,-7.7,7.9],.24,.24,[0,1,0]);k.bar([-7.9,-7.7,7.7],[-5.4,-7.9,7.5],.2,.26);k.block(-8.2,-7.6,-8,-7.4,7.5,8);k.bar([-7.9,-7.7,6.2],[-6.4,-7.8,7.5],.08,.08);k.turn([-9.9,-7.2,3.5],[0,0,1],[[.2,0],[.2,1.9],[.34,1.95],[.34,2.35],[.2,2.5],[0,2.5]],10);
  // barrels on the bar roof
  k.kind('hi',3,-4);for(const[y,h]of[[-4.3,6.25],[-3.5,6.25],[-3.9,6.85]])for(const q of[0,1]){k.col([86,64,48]);k.turn([2.3+q*1.1,y,h],[1,0,0],[[.24,0],[.33,.25],[.35,.45],[.33,.65],[.24,.9],[0,.9]],9)}}
function moorings(k){const{low}=k;
  // tubular and box piles she rides up and down on
  for(const[x,y,t]of[[17.3,-5.95,7.4],[15.9,-6.1,6.6],[-21.6,-5.75,7.4],[-23,-5.75,6.5]]){k.kind('hero',x,y);k.col(PILE);if(t>7)k.block(x-.2,x+.2,y-.22,y+.22,-3,t);else k.turn([x,y,-3],[0,0,1],[[.36,0],[.36,t+3],[0,t+3]],low?8:14);k.col(GUARD);k.block(x-.5,x+.5,y+.2,y+.95,1.1,1.35)}
  // chains from her quarter to the lighter
  k.kind('hi',-20,-8);k.col(RUST);const ch=(a,b,s,n)=>{let p=a;n=low?n>>2:n;for(let i=1;i<=n;i++){const t=i/n,c=[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)-4*s*t*(1-t)];if(low)k.line(p,c,.05);else k.bar(p,c,i%2?.14:.05,i%2?.05:.14);p=c}};ch([-26,-4.3,1.75],[-5.4,-12.3,1.5],1.35,70);ch([-16.3,-5.5,1.8],[-5.4,-10,1.4],.7,36)}
// the lighter between ship and wall that holds the kegs
function lighter(k){const{low}=k;k.kind('hero',0,-12);const x0=-5.6,x1=5.8,y0=-15,y1=-9.5,A=[[x0+.9,y0+.3],[x1-.9,y0+.3],[x1-.9,y1-.3],[x0+.9,y1-.3]],C=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];k.col([70,76,82]);k.loft(A,-.4,C,.75,{top:0});k.loft(C,.75,C,1.25,{top:0});k.col([92,94,92]);k.flat(C,1.25,1);
  k.col([64,68,72]);k.block(-2.2,.4,-12.8,-11.2,1.25,3.4);k.col([58,98,142]);k.block(-2.3,-1.4,-13.2,-12.8,1.25,3.3);k.col([150,156,160]);k.block(2.4,4.4,-14.2,-12.6,1.25,2.9);
  k.kind('hi',0,-12);k.col([176,180,182]);for(let i=0;i<(low?4:14);i++)k.turn([-3.6+(i%7)*.55,-9.95-.5*Math.floor(i/7),1.25],[0,0,1],[[.2,0],[.2,.58],[.14,.6],[.14,.66],[0,.66]],8);
  k.col([38,38,40]);for(const[x,y]of[[-5,-14.7],[-2.5,-15.2],[1,-15.2],[4,-15.2],[5,-9.3],[-4.9,-13.4]])k.turn([x,y,.9],[0,0,1],[[.12,0],[.3,.15],[.3,2.1],[.12,2.3],[0,2.3]],9);
  k.col([120,124,126]);k.rail([[x0+.1,y1-.1,1.25],[x0+.1,y0+.1,1.25],[x1-.1,y0+.1,1.25],[x1-.1,y1-.1,1.25]],{h:[1,.5],gap:1.8});k.col([226,122,84]);k.turn([x0-.02,-12.7,1.95],[-1,0,0],[[.24,-.05],[.38,-.05],[.38,.05],[.24,.05],[.24,-.05]],low?8:12)}
// the plain hull of the map goes, and the tree the survey saw where her gangway roof is
export function plan(ctx){const D=ctx.D;D.boats=(D.boats||[]).filter(([,q])=>Math.hypot((q[0][0]+q[2][0])/2-3,(q[0][1]+q[2][1])/2+590)>=25);
  const T=D.pt?.tree;if(T){const k=T.map(([x,y])=>!(x>-16&&x<20&&y>-630&&y<-552));if(D.th?.length===T.length)D.th=D.th.filter((_,i)=>k[i]);D.pt.tree=T.filter((_,i)=>k[i])}}
export function build(ctx){ctx.B.bake=false;ship(ctx)}
