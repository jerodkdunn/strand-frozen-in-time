// The enamelled street wall and tower of the substation on Chapel Street, in the spirit of Jacqueline Poncelet's "Wrapper" (2012): survey buildings 20515 and 20517.
// The order of the stripes and every figure in them are this model's own; the proportions, the kinds of pattern and the colours follow the real wall.
// Every figure is a small flat shape of its own, so the pattern stays sharp close by; the headset gets fewer and larger ones.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
import{claim}from'./lm_ug_kit.js?v=8b7ed1b1';
export const NUM=[20515,20517];
const W0=[-3087.9,1111.9],T=[.94302,.33272],N=[.33272,-.94302],LEN=52,at=(s,d=0)=>[W0[0]+T[0]*s+N[0]*d,W0[1]+T[1]*s+N[1]*d];
// the tower's west face stands 1.6 m further in than the survey draws it: four photographs agree
const A=[-3052.6,1128.42],BB=[-3032.19,1138.28],C=[-3036.87,1148.44],D0=[-3057.28,1138.58];
const P1=[-3089.77,1116.87],P1b=[-3092.25,1123.33],P2=[-3078.26,1120.42],P3=[-3069.94,1124.63],P4=[-3069.2,1123.21],P5=[-3054.69,1129.02],Q0=[-3076.79,1129.88],Q1=[-3076.45,1129.12],Q2=[-3082.77,1126.18];
const CREAM=[206,198,164],LAV=[170,176,190],MUS=[176,140,36],RED=[142,40,28],BRN=[86,48,30],GRN=[12,66,48],NAV=[14,18,32],OLV=[26,42,24],PINK=[214,186,178],PEA=[214,170,140],PALE=[200,206,218],SPK=[204,198,176],INK=[52,46,42],MIST=[204,208,196],GREY=[150,146,142];
// name: ground colour, then columns of figures [kind, colour, from, to across the stripe, pitch in metres]; they repeat up the wall
const PAT={c:[CREAM],l:[LAV],n:[BRN,['sprig',[108,64,42],.06,.5,.2],['sprig',[66,36,24],.5,.94,.2]],g:[GRN],
  s:[SPK,['grain',INK,0,1,1.5]],k:[GREY,['grain',[72,68,66],0,1,1.1],['grain',[206,200,186],0,1,1.1]],
  m:[MUS,['bead',INK,.05,.33,.15],['bead',INK,.36,.64,.15],['bead',INK,.67,.95,.15]],M:[MUS,['grain',[92,64,24],0,1,1.4]],
  r:[RED,['leaf',[104,26,22],.02,.36,.16],['leaf',[84,40,24],.34,.66,.13],['leaf',[104,26,22],.64,.98,.16]],
  v:[MIST,['bar',[14,110,70],0,.05],['saw',[20,104,70],.05,.2,.15],['zig',[112,112,98],.26,.5,.15],['saw',[20,104,70],.55,.68,.15],['zig',[186,88,66],.74,.96,.15]],
  p:[PINK,['saw',[190,40,42],.05,.24,.15],['zig',[140,118,92],.3,.52,.15],['saw',[190,40,42],.57,.72,.15],['saw',[190,40,42],.94,.8,.15],['bar',[190,32,38],.94,1]],
  y:[CREAM,['bar',[206,164,22],0,.06],['saw',[196,154,26],.06,.2,.15],['zig',[92,112,84],.28,.48,.15],['saw',[196,154,26],.56,.7,.15],['dot',[92,112,84],.78,.9,.15]],
  d:[PALE,['dash',[38,54,106],.04,.31,.12],['dash2',[52,58,84],.36,.64,.12],['dash',[38,54,106],.69,.96,.12]],
  a:[PEA,['brick',[120,38,28],.05,.25,.17],['brick',[120,38,28],.29,.49,.17],['brick',[120,38,28],.53,.73,.17],['brick',[120,38,28],.77,.97,.17]],
  A:[[204,194,166],['brick',[116,66,44],.05,.27,.17],['brick',[116,66,44],.39,.61,.17],['brick',[116,66,44],.73,.95,.17]],
  b:[NAV,['dash',[28,42,74],.04,.24,.17],['dash2',[24,36,62],.28,.48,.17],['dash',[28,42,74],.52,.72,.17],['dash2',[24,36,62],.76,.96,.17]],
  o:[OLV,['sprig',[44,66,34],.02,.3,.16],['dot',[92,38,32],.36,.46,.2],['sprig',[44,66,34],.48,.74,.16],['dot',[92,38,32],.82,.92,.2]],
  t:[[196,194,158],['leaf',[104,118,82],.02,.28,.15],['leaf',[120,128,92],.26,.52,.15],['leaf',[104,118,82],.5,.76,.15],['leaf',[120,128,92],.74,1,.15]]};
// the street wall from west to east: pattern and width in metres; blue doors stand at 6.1 and 37.8
const ROW='s.5 k.45 d.5 l1.1 v.85 c.55 r1.25 p.9 @l1 c1.3 y.9 c1.15 g.35 s.4 l1.2 m.95 p.9 k.75 t1.9 n.85 m.85 v.9 c1.35 M1 l1.35 s.35 g.42 s.35 c1.5 d.75 l1.1 s.4 M.5 s.4 c1.55 b1.15 l1.5 A1.15 n.85 @c1 l1.15 s.45 k.55 s.45 c1.05 s.4 g.5 s.35 a1.25 d.95 s.45 m.5 s.4 o1.25 d.95 s.45 k.7 s.6 k.5 v.75 s.35 g.5 s.3'.split(' ').map(q=>{const m=q.match(/(@?)([a-zA-Z])([\d.]+)/);return[m[2],+m[3],!!m[1]]});
const near=(x,y,s0,s1,w)=>{const s=(x-W0[0])*T[0]+(y-W0[1])*T[1],d=(x-W0[0])*N[0]+(y-W0[1])*N[1];return s>s0&&s<s1&&Math.abs(d)<w};
// the pavement in front of the wall is three and a half metres wide; the survey's kerb ran a metre from the wall at its west end
const KO=[[-.95,-.1],[-.2,.8],[.6,1.04],[2.2,1.09],[5.4,1.29],[7,1.43],[21.3,3.12]],KN=[[-.95,-.1],[-.6,1.5],[.3,2.7],[2.2,3.3],[7,3.5],[14,3.35],[21.3,3.12]];
const lin=(K,s)=>{for(let i=1;i<K.length;i++)if(s<=K[i][0])return K[i-1][1]+(K[i][1]-K[i-1][1])*(s-K[i-1][0])/(K[i][0]-K[i-1][0]);return K.at(-1)[1]};
const sd=([x,y])=>[(x-W0[0])*T[0]+(y-W0[1])*T[1],(x-W0[0])*N[0]+(y-W0[1])*N[1]];
export function plan(ctx){const{D}=ctx;
  for(const R of D.road)for(let k=0;k<R.length;k++){const P=[];for(let i=0;i<R[k].length;i+=2)P.push([R[k][i]/100,R[k][i+1]/100]);const on=p=>{const[s,d]=sd(p);return s>-.95&&s<8&&d>-.3&&d<1.7},i0=P.findIndex(on);if(i0<0)continue;let i1=i0;while(i1+1<P.length&&on(P[i1+1]))i1++;const Q=KN.slice(0,-1).map(q=>at(...q));if(sd(P[i0])[0]>sd(P[i1])[0])Q.reverse();P.splice(i0,i1-i0+1,...Q);R[k]=P.flatMap(p=>[Math.round(p[0]*100),Math.round(p[1]*100)])}
  for(const m of D.mk){const c=m[1];if(!Array.isArray(c))continue;for(let i=0;i<c.length;i+=2){const[s,d]=sd([c[i]/100,c[i+1]/100]);if(s<-.9||s>21.2)continue;const o=lin(KO,s);if(d<o-.2||d>o+1.2)continue;const q=at(s,d+lin(KN,s)-o);c[i]=Math.round(q[0]*100);c[i+1]=Math.round(q[1]*100)}}
  claim(ctx,NUM,'edgeware',[[at(0,.2),at(52,.2),at(61,.2),at(70,.2),BB,C,Q0,P1b]]);
  D.fence=(D.fence||[]).filter(f=>!((f[0]===1||f[0]===3)&&f[1].every(q=>near(...q,-1,90,3.4)||Math.hypot(q[0]+3092.3,q[1]-1123.3)<1)));for(const k of['person','bin','box'])if(ctx.inst[k])ctx.inst[k]=ctx.inst[k].filter(q=>!near(q[0],q[1],-1,90,.6))}
export function build(ctx,K){const{B,low,GH,set,pl,fr,at:AT,bake,poly,box,face,bx}=K;const bot=s=>30.84-.0085*s,top=s=>34.98+.0275*s;
  // grains: small three-cornered flakes strewn by a fixed rule (the lettering sheet's speckle would shine at night); sc their size, den how many to the square metre
  const grain=(F,a,z,y0,y1,d,col,sc,seed,den=170)=>{const A=(z-a)*(y1-y0),n=Math.round(A*(low?den*.26:den)),q=.026*sc*(low?1.75:1),nx=Math.max(1,Math.round(Math.sqrt(n*(z-a)/(y1-y0)))),ny=Math.ceil(n/nx),w=(z-a)/nx,h=(y1-y0)/ny,H=(i,k)=>{const t=Math.sin(i*12.9898+k*78.233+seed*37.719)*43758.5453;return t-Math.floor(t)};pl(col);
    for(let i=0;i<nx*ny;i++){const x=a+(i%nx+.1+.8*H(i,1))*w,y=y0+(Math.floor(i/nx)+.1+.8*H(i,2))*h,r=H(i,3)*6.283,e=q*(.6+.9*H(i,4)),P=[0,2.3,4.1].map((t,k)=>[Math.min(z-.004,Math.max(a+.004,x+Math.cos(r+t)*e*(k?1:1.5))),Math.min(y1-.01,Math.max(y0+.01,y+Math.sin(r+t)*e*(k?1:1.5)))]);B.tri(...P.map(v=>B.fv(F,v[0],v[1],d,0,0,1,0,0,1)))}};
  const rep=low?2:1,Z=[0,0,1];
  const figs=(F,k,p,q,y0,y1,t,d)=>{const n=Math.max(1,Math.round((y1-y0)/(t*rep))),h=(y1-y0)/n,w=q-p,V=(s,y)=>[s,y,d],T3=(a,b,c)=>B.tri(...[a,b,c].map(v=>B.fv(F,v[0],v[1],d,0,0,1,0,0,1)));
    for(let i=0;i<n;i++){const y=y0+i*h,o=i%2;
      if(k==='saw'){w>0?T3([p,y],[q,y+h*.5],[p,y+h]):T3([p,y],[p,y+h],[q,y+h*.5])}
      else if(k==='zig'){const e=h*.42;B.q(F,V(p,y),V(q,y+h*.5),V(q,y+h*.5+e),V(p,y+e),Z,'f');B.q(F,V(p,y+h-e*.0),V(q,y+h*.5),V(q,y+h*.5+e),V(p,y+h+(i<n-1?e:0)),Z,'f')}
      else if(k==='dash')B.q(F,V(p,y+h*.3),V(q,y+h*.3),V(q,y+h*.7),V(p,y+h*.7),Z,'f');
      else if(k==='dash2'){const m=p+w*(o?.3:0);B.q(F,V(m,y+h*.3),V(m+w*.7,y+h*.3),V(m+w*.7,y+h*.68),V(m,y+h*.68),Z,'f')}
      else if(k==='brick'){const c=p+w*(o?.62:.38);B.q(F,V(c-w*.3,y+h*.1),V(c+w*.3,y+h*.1),V(c+w*.3,y+h*.8),V(c-w*.3,y+h*.8),Z,'f');if(!low)B.q(F,V(c-w*.08,y+h*.8),V(c+w*.08,y+h*.8),V(c+w*.08,y+h*1.1),V(c-w*.08,y+h*1.1),Z,'f')}
      else if(k==='dot'){const c=p+w/2,e=Math.min(w,h)*.5;B.q(F,V(c,y+h*.5-e),V(c+e,y+h*.5),V(c,y+h*.5+e),V(c-e,y+h*.5),Z,'f')}
      else if(k==='bead'){const c=p+w/2,e=w*.34;B.q(F,V(c,y+h*.06),V(c+e,y+h*.4),V(c,y+h*.74),V(c-e,y+h*.4),Z,'f');if(!low)B.q(F,V(c-e*.9,y+h*.82),V(c+e*.9,y+h*.82),V(c+e*.9,y+h*.96),V(c-e*.9,y+h*.96),Z,'f')}
      else if(k==='sprig'){const c=p+w/2;T3([c,y+h*.05],[q,y+h*.5],[c,y+h*.6]);T3([c,y+h*.35],[c,y+h*.95],[p,y+h*.8])}
      else if(k==='leaf'){const c=p+w*(o?.66:.34),e=w*.3;B.q(F,V(c-e,y),V(c+e*.3,y+h*.25),V(c+e,y+h),V(c-e*.3,y+h*.72),Z,'f')}}};
  const stripe=(F,a,z,y0,y1,k,seed=0)=>{const[c,...R]=PAT[k];R.forEach(([t,col,u,v,sc],j)=>{const p=a+(z-a)*u,q=a+(z-a)*v;pl(col);if(t==='bar')B.panel(F,p,q,y0,y1,.02);else if(t==='grain'){if(low&&j)return;grain(F,a,z,y0,y1,(.018+j*.006),col,sc,seed+j)}else figs(F,t,p,q,y0,y1,sc,.02)})};
  // the paving between wall and kerb, laid over the survey's road where the kerb has moved
  {const lay=(s0,s1,f0,f1,n)=>{for(let i=0;i<n;i++)for(let j=0;j<(low?1:3);j++){const J=low?1:3,S=t=>s0+(s1-s0)*t/n,P=(t,u)=>{const s=S(t),a=f0(s),q=at(s,a+(f1(s)-a)*u/J);return[...q,ctx.raw(...q)+.014]},Q=[P(i,j+1),P(i+1,j+1),P(i+1,j),P(i,j)];B.sel(Q[0][0],Q[0][1],'base');set(MAT.YORK,[128,124,116]);B.bake=true;face(Q,[0,0,1],.95);B.bake=false}};
    lay(-.9,2.2,()=>-.1,s=>lin(KN,s)-.28,low?4:8);lay(2.2,21.3,()=>-.1,s=>lin(KN,s)-.28,low?4:10);lay(21.3,52,()=>-.1,()=>.7,low?4:12)}
  // tarmac runs up to the gates
  {const f=(s,d,h)=>{const q=at(s,d);return[...q,ctx.raw(...q)+h]},n=low?2:5;for(let i=0;i<n;i++){const a=53.2+7.3*i/n,b=53.2+7.3*(i+1)/n,k=s=>1.45+.06*(s-53);for(const[d0,d1,h0,h1]of[[()=>-1.15,s=>k(s)-.5,.02,.024],[s=>k(s)-.5,s=>k(s)+.25,.024,-.09]]){B.sel(...at(a,1),'base');set(MAT.TARMAC,[92,92,94]);B.bake=true;face([f(a,d1(a),h1),f(b,d1(b),h1),f(b,d0(b),h0),f(a,d0(a),h0)],[0,0,1],.95);B.bake=false}}}
  // ---- the street wall, in four lengths
  const n=4,SEG=[0,13,26,39,52],FS=SEG.slice(1).map((z,i)=>fr(at(SEG[i]),at(z),29.9,36.7,{res:.9}));let s=0;const sum=ROW.reduce((t,q)=>t+q[1],0),DO=[];
  ROW.forEach(([k,w0,door],i)=>{const w=w0*LEN/sum,a=s,z=s+w;s=z;const g=Math.min(3,((a+z)/2/13)|0),F=FS[g],o=SEG[g],c=PAT[k][0],ya=top(a),yz=top(z),b=bot(a),db=door?32.54-.004*a:b;AT(F,(a+z)/2-o);if(door)DO.push([F,a-o,z-o,a]);
    bake(true,()=>{pl(c);const q=(y0,y1,y2)=>B.q(F,[a-o,y0,0],[z-o,y0,0],[z-o,y2,0],[a-o,y1,0],[0,0,1],'f');q(db,ya,yz)});const jt=(b+ya)/2;stripe(F,a-o,z-o,db+.01,Math.min(ya,yz)-.01,k,i);
    if(!low){pl([70,70,72]);B.panel(F,a-o,a-o+.008,db,Math.min(ya,yz),.03)}});
  FS.forEach((F,g)=>{const a=SEG[g],L=F.L,q=(y0,y1,d,dd,nn,f)=>B.q(F,[0,y0(a),d],[L,y0(a+13),d],[L,y1(a+13),dd],[0,y1(a),dd],nn,f);AT(F,L/2);const gr=s=>Math.min(GH(...at(s,.4)),30.6)-.3;
    bake(true,()=>{pl([72,74,74]);q(gr,bot,-.05,-.05,[0,0,1],'f')});pl([60,62,64]);const jt=s=>(bot(s)+top(s))/2;q(s=>jt(s)-.008,s=>jt(s)+.008,.032,.032,[0,0,1],'f');q(bot,s=>bot(s)+.03,.034,.034,[0,0,1],'f');q(s=>top(s)-.03,s=>top(s)+.02,.036,.036,[0,0,1],'f');q(s=>top(s)+.02,s=>top(s)+.02,.036,-.34,[0,1,0],'t');
    const R=fr(at(a+13,-.34),at(a,-.34));AT(R,L/2);pl([150,152,152]);B.q(R,[0,28.5,0],[L,28.5,0],[L,top(a)+.02,0],[0,top(a+13)+.02,0],[0,0,1],'f')});
  for(const[F,a,z,s]of DO){const g=GH(...at(s+.5,.4)),y=32.53-.004*s;AT(F,(a+z)/2);pl([10,26,70]);box(F,a,a+.05,g-.1,y,-.08,.01,'flr');box(F,z-.05,z,g-.1,y,-.08,.01,'flr');box(F,a,z,y-.05,y,-.08,.01,'fb');pl([22,62,136]);B.panel(F,a+.05,z-.05,g-.1,y-.05,-.05);if(!low){AT(F,(a+z)/2,'hi');const c=(a+z)/2;pl([226,186,30]);box(F,c-.1,c+.1,y-.62,y-.4,-.05,-.04,'f');pl([226,228,226]);box(F,c-.16,c+.16,y-.8,y-.68,-.05,-.04,'f');box(F,c-.1,c+.1,y-.34,y-.24,-.05,-.04,'f');pl([150,154,158]);box(F,z-.2,z-.13,g+.85,g+1.15,-.05,-.0,'flrtb');pl([60,62,64]);box(F,z+.18,z+.26,g+1.25,g+1.5,.012,.05,'flrtb')}}
  {const e=at(52),f=at(51.7,-1.2),F=fr(e,f);AT(F,.5);bake(true,()=>{pl(SPK);B.panel(F,0,F.L,bot(52),top(52),0);pl([72,74,74]);B.panel(F,0,F.L,29.7,bot(52),-.03)});stripe(F,0,.5,bot(52),top(52),'s');stripe(F,.9,F.L,bot(52),top(52),'s');pl(GRN);B.panel(F,.5,.9,bot(52),top(52),.004);
    const w=fr([-3090.1,1117.7],W0);AT(w,1);pl(LAV);bake(true,()=>B.panel(w,0,w.L,30,35,0));const w2=fr([W0[0]+.3,W0[1]+.12],[-3089.8,1117.82]);AT(w2,1);pl([150,152,154]);bake(true,()=>B.panel(w2,0,w2.L,29.5,35,0))}
  // ---- galvanised gates, set back
  {const F=fr(at(51.7,-1.15),at(60.9,-1.15),29.9,36,{res:1}),L=F.L,g=30.2;AT(F,L/2);pl([112,120,126]);bake(true,()=>{B.panel(F,0,L,g+.1,35.7,0)});set(MAT.METAL,[128,136,142]);const m=low?0:8;for(let i=0;i<m;i++)for(const[y0,y1]of[[g+.16,33.2],[33.26,35.66]])B.panel(F,i*L/8+.012,(i+1)*L/8-.012,y0,y1,.012+.003*(i%2));pl([66,70,74]);box(F,0,L,35.7,35.82,-.15,.05,'ftb');B.panel(F,0,L,33.21,33.25,.018);pl([40,42,44]);B.panel(F,0,L,g-.2,g+.1,.01);if(!low){AT(F,L/2,'hi');pl([232,232,228]);box(F,4.05,4.7,31.9,32.08,.018,.03,'f');pl([196,36,34]);box(F,4.08,4.24,31.92,32.06,.03,.034,'f');pl([232,190,34]);box(F,4.28,4.48,31.6,31.86,.018,.03,'f');pl([232,232,214]);box(F,7.6,8.2,31.6,31.94,.018,.03,'f')}
    ctx.colliders.push(['w',...at(0),...at(52)],['w',...at(52),...at(51.7,-1.15)],['w',...at(51.7,-1.15),...at(61,-1.15)],['w',...at(61,-1.15),...at(61,.05)],['w',...at(61,.05),...at(87)])}
  // ---- the pale clad block beside the gates and the plain wall beyond it
  {const Z=[at(60.8,.05),at(69.9,.05),at(69.9,-4.1),at(60.8,-4.1)],F=fr(Z[0],Z[1],29.8,37.2,{res:1}),c=[184,182,182];const quad=(G,c)=>{AT(G,G.L/2);bake(true,()=>{set(MAT.PLAIN,c);B.panel(G,0,G.L,29.7,37,0)})};quad(F,c);quad(fr(Z[3],Z[0]),c);quad(fr(Z[1],Z[2]),c);quad(fr(Z[2],Z[3]),c);poly(Z,37,1);AT(F,4.5);stripeS(F);pl([120,120,120]);if(!low){for(let i=1;i<7;i++)B.panel(F,i*F.L/6.5-.006,i*F.L/6.5+.006,30.3,37,.01);for(const y of[31.9,33.4,34.9,36.4])B.panel(F,0,F.L,y-.006,y+.006,.01)}pl([72,74,74]);B.panel(F,0,F.L,29.7,30.35,.02);pl([150,152,152]);box(F,-.03,F.L+.03,36.97,37.05,-.2,.04,'flrt');
    const G=fr(at(69.9),at(86.8),29.6,36.4,{res:1.1}),R=fr(at(86.8,-.3),at(69.9,-.3));pl([178,182,188]);AT(G,8);bake(true,()=>{B.panel(G,0,G.L,29.5,36.2,0);B.panel(R,0,R.L,28,36.2,0)});box(G,0,G.L,36.2,36.27,-.33,.03,'flrt');if(!low){pl([120,122,126]);for(const y of[31.9,33.4,34.9])B.panel(G,0,G.L,y-.006,y+.006,.006)}
    function stripeS(F){if(!low)grain(F,0,F.L,30.35,36.97,.006,[160,158,160],1.2,3,24)}}
  // ---- roofs low behind the wall, and the two middle volumes with their narrow stripes
  {const wall=(a,b,h0,h1,c)=>{const F=fr(a,b,h0,h1,{res:1.3});AT(F,F.L/2);pl(c);bake(true,()=>{for(let i=0,m=Math.ceil(F.L/10);i<m;i++){AT(F,(i+.5)*F.L/m);B.panel(F,i*F.L/m,(i+1)*F.L/m,h0,h1,0)}});AT(F,F.L/2);return F};const P=[150,152,154];
    wall(P2,P1,30,34,P);wall(P1,P1b,30,34,P);/* the survey's ring runs the other way round */
    const out=(a,b,h0,h1,c)=>wall(a,b,h0,h1,c);out(P1,P2,28,34,P);out(P1b,P1,28,34,P);out(Q2,P1b,24.4,34,P);B.sel(-3085,1121,'hero');pl([120,122,122]);poly([P1,P2,Q2,P1b],34,1);
    const w1=out(P2,P3,30,38.7,CREAM),w2=out(Q2,P2,30,38.7,LAV);out(Q1,Q2,24.4,38.7,P);B.sel(-3077,1125,'hero');pl([128,130,130]);poly([P2,P3,Q1,Q2],38.7,1);
    const v=out(P4,P5,30,39.3,CREAM),u=out(Q0,P4,30,39.3,LAV);out(D0,Q0,24.4,39.3,P);out(P5,D0,39.2,39.3,P);B.sel(-3063,1130,'hero');pl([128,130,130]);poly([P4,P5,D0,Q0],39.3,1);
    const band=(F,y0,y1,L)=>{let s=.1,i=0;while(s<F.L-.2){const k=L[i%L.length],w=Math.min({c:1.3,l:1.2,g:.5,m:.6,s:.45}[k[0]],F.L-.05-s);AT(F,s);pl(PAT[k][0]);B.panel(F,s,s+w,y0,y1,.015);stripe2(F,s,s+w,y0,y1,k,i);s+=w;i++}pl([90,92,94]);box(F,-.02,F.L+.02,y1-.03,y1+.05,-.2,.03,'flrt')};
    const stripe2=(F,a,z,y0,y1,k,i)=>{if(k==='s'||k==='m')grain(F,a,z,y0,y1,.034,k==='s'?INK:[96,70,22],1.9,i,90)};
    band(w1,34.3,38.7,['s','m','s','c','g','s','c']);band(w2,34.3,38.7,['m','s','l','g']);band(v,34.6,39.3,['l','s','m','s','c','l','s','g','s','c']);band(u,34.6,39.3,['l','s','m','s'])}
  // ---- the tower: cream tiles with blue-grey rosettes above, blue waves in the middle, green dashes below
  {const FA=[[A,BB,1],[BB,C,0],[C,D0,0],[D0,A,2]];FA.forEach(([p,q,m])=>{const y0=m===0?24.3:31,F=fr(p,q,y0,45.2,{res:1.3}),L=F.L;for(let i=0,c=Math.ceil(L/12);i<c;i++){AT(F,(i+.5)*L/c);pl(m===2?[184,186,178]:[192,186,156]);bake(true,()=>B.panel(F,i*L/c,(i+1)*L/c,y0,45.2,0))}AT(F,L/2);pl([110,112,112]);box(F,-.02,L+.02,45.14,45.24,-.2,.03,'flrt');
      if(low&&!m)return;const nx=Math.round(L/1.35),w=L/nx,R=[44.6,43.8,43,42.2,41.55,40.9,40.25,39.5,38.7,37.9,37.1],BL=[62,98,156],GB=[104,112,132],GR=[52,120,72];
      if(!low){pl([150,146,128]);AT(F,L/2);for(let i=1;i<nx;i++)B.panel(F,i*w-.007,i*w+.007,35,45.14,.02);for(const y of[44.2,43.4,42.6,41.9,41.25,40.6,39.9,39.1,38.3,37.5,36.7])B.panel(F,0,L,y-.007,y+.007,.02)}
      const sq=(x,y,e,d=.034)=>B.panel(F,x-e,x+e,y-e,y+e,d);
      R.forEach((y,j)=>{for(let i=0;i<nx;i++){const c=(i+.5)*w,o=(i*7+j*3)%5;AT(F,c);
        if(j<4&&!(j===3&&o<2)){if((i+j)%2&&j>0)continue;const b=m===2?[70,104,160]:GB,e=.35;pl(b.map(v=>v+34));sq(c,y,e,.022);if(low){pl(b);sq(c,y,.16);continue}
          // a rosette: a square of nine, its corners cut by pale crosses
          pl(b);for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){sq(c+u*.25,y+v*.25,.085);sq(c+u*.085,y+v*.085,.05)}pl([196,192,172]);for(const[u,v]of[[0,-1],[1,0],[0,1],[-1,0]])sq(c+u*.25,y+v*.25,.06);pl(GB);sq(c,y,.03,.045)}
        else if(j<7||(j===7&&o>2)){if(low){pl(BL.map(v=>v+40));B.panel(F,c-w*.46,c+w*.46,y-.2,y+.1,.034);continue}
          for(const s of[-1,1]){const k=6,r=w*.245,x=c+s*r;pl((i+j)%2?BL:[84,120,176]);for(let t=0;t<k;t++){const a=Math.PI*t/k,b=Math.PI*(t+1)/k,f=q=>.05+.14*Math.sin(q),g=(q,e)=>[x-Math.cos(q)*r,y-.16+Math.sin(q)*.26*(o%2?1:-.6)+(o%2?0:.2)+e,.034];B.q(F,g(a,0),g(b,0),g(b,f(b)),g(a,f(a)),[0,0,1],'f')}}
          pl([104,134,186]);for(let t=0;t<3;t++)B.panel(F,c-w*.47+t*w*.32,c-w*.47+t*w*.32+w*.25,y-.36,y-.27,.034);B.panel(F,c-w*.47,c+w*.47,y+.33,y+.38,.034)}
        else if(o!==1){pl(GR);const a=c-w*.45,z=c+w*(o%2?.15:.45);B.panel(F,a,z,y-.07,y+.01,.034);if(!low){pl([100,152,104]);B.panel(F,a+.05,z-.05,y+.05,y+.1,.034);pl([130,112,154]);if(o===0)B.panel(F,c+w*.3,c+w*.34,y-.45,y+.4,.034)}}}})});
    B.sel(-3045,1138,'hero');pl([136,138,138]);poly([A,BB,C,D0],45.2,1)}
}
