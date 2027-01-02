// 115 New Cavendish Street, the Cavendish campus of the University of Westminster (Lyons Israel Ellis, about 1970): board-marked concrete towers with hooded
// vents standing among long glass walls that step back floor by floor, a lecture theatre hanging over the entrance steps, and the Tower Tavern on its north corner.
// Measured from street photographs solved together with the surveyed outline.
// Plan: u runs east along New Cavendish Street from the south-west corner, n runs north; h is metres above sea level.
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{sign}from'./facade.js?v=2b0547ed';
import{kit,claim,openRing}from'./lm_picc_kit.js?v=2b0547ed';
const KEY='unireg',ID=26013,PUB=26014;
const P=(u,n)=>[-1247.9+.9635*u-.2677*n,1197.8+.2677*u+.9635*n],loc=(x,y)=>{const a=x+1247.9,b=y-1197.8;return[a*.9635+b*.2677,-.2677*a+.9635*b]};
const PW=.05,WE=1.6,FL=28.78,G0=26.95,T1=[37.9,42.45],ME=58.75,EU=70.54,ST=3.46;       // west end, forecourt, street, stair tower, end of the long wing, east block, its storey
const SR=10,ST0=44.9,ST1=58.3,TR=.36;                                            // entrance steps: risers, left and right ends, tread
const rampN=[.25,1.35],rampH=u=>u<61?FL:Math.max(27.15,FL-(u-61)*.054);
export function deck(x,y){const[u,n]=loc(x,y);if(u<PW||u>93||n<-.05||n>24)return null;
  if(u>ST0&&u<ST1&&n<SR*TR)return Math.min(FL,G0+.17+(FL-G0)/SR*Math.floor(Math.max(0,n)/TR));
  if(u>=ST1&&n>rampN[0]&&n<rampN[1])return rampH(u);
  if(u>T1[1]&&u<EU&&n>=1.3)return FL;if(u>ST1&&u<EU+18&&n>=rampN[1]&&n<1.9)return FL;return null}
export function plan(ctx){
  const g=ctx.D.hc;if(g)for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const[u,n]=loc(g.x0+i*g.d,g.y0+j*g.d);if(u>-3&&u<92&&n>-2&&n<68){const o=j*g.nx+i;g.v[o]=Math.max(g.v[o],2685)}if(u>6&&u<78&&n>-11&&n<4){const o=j*g.nx+i;g.v[o]=Math.min(g.v[o],2694)}}
  claim(ctx,[ID,PUB],KEY,[[P(PW-.4,-.3),P(93,-.3),P(93,1.5),P(89.2,1.5),P(90,31),P(78,56),P(72.3,70.4),P(60,66.5),P(58,66.3),P(44,64.6),P(36,64.3),P(-1.6,63.2)]]);
  openRing(ctx.D,[P(ST0,-.2),P(ST1,-.2),P(93,-.2),P(93,1.35),P(EU,1.35),P(EU,16.3),P(ME+.3,16.3),P(ME+.3,15),P(T1[1]+.1,15),P(T1[1]+.1,1.4),P(ST0,1.4)])}
export function build(ctx){
  const K=kit(ctx),{B,low,set,bake,fr,at,box,poly,wall,jamb,back,op}=K;B.ao=1;
  const CC=[205,194,175],CN=[178,166,152],BR=[63,50,45],BD=[46,40,38],NC=[104,96,93],FRM=[66,53,46],RL=[64,55,50],DK=[34,31,30],DARKG=[44,47,50];
  let sd=11;const rnd=()=>(sd=(sd*73+41)%251)/251;
  const F0=(u0,n0,u1,n1,a,b,res)=>fr(P(u0,n0),P(u1,n1),a,b,res?{res}:{});
  // ---- a concrete tower or block: walls with baked light, level joints, roof and parapet rail. sides: s e n w, each [from,to] in height or nothing
  const tower=(u0,u1,n0,n1,z0,z1,o={})=>{const q={s:[u0,n0,u1,n0],e:[u1,n0,u1,n1],n:[u1,n1,u0,n1],w:[u0,n1,u0,n0]},c=o.c||CC,mt=o.m??MAT.CONCRETE,G={};
    for(const k of'senw'){const lo=o[k]===undefined?z0:o[k];if(lo===null)continue;const F=F0(...q[k],lo,z1,1.5);G[k]=F;at(F,F.L/2);bake(true,()=>{set(mt,c);B.panel(F,0,F.L,lo,z1)});
      if(!low){set(MAT.PLAIN,c.map(v=>v*.42));for(let y=(o.j||30.5);y<z1-.6;y+=1.8)if(y>lo+.3)B.panel(F,0,F.L,y-.022,y+.022,.012)}}
    B.sel(...P((u0+u1)/2,(n0+n1)/2),'hero');bake(true,()=>{set(MAT.CONCRETE,c.map(v=>v*.8));poly([P(u0,n0),P(u1,n0),P(u1,n1),P(u0,n1)],z1-.02)});
    if(!low&&o.rail!==0)for(const k of'senw'){const F=F0(...q[k]);rails(F,.15,F.L-.15,z1,.9,-.15,2)}return G};
  // ---- a run of tubular rail
  const rails=(F,a,z,y,h,d,n=3,c=RL,pit=1.9)=>{if(z-a<.2)return;const k=B.kind;at(F,(a+z)/2,'hi');set(MAT.PLAIN,c);const w=.022;
    for(let i=0;i<n;i++){const t=y+h-i*h/n;B.box(F,a,z,t-w,t+w,d-w,d+w,low?'f':'ftb')}
    const m=Math.max(1,Math.round((z-a)/(low?pit*2:pit)));for(let i=0;i<=m;i++){const s=a+(z-a)*i/m;B.box(F,s-.025,s+.025,y-.05,y+h,d-.025,d+.025,low?'f':'flr')}at(F,(a+z)/2,k)};
  // ---- hooded vent: a wedge of concrete thrown out from a wall, open below
  const hood=(F,a,z,b,o={})=>{const d=o.d||1.55,t=.13,hi=b+(o.h||2.1),m=b+.62,lo=b+.28;at(F,(a+z)/2);const c=o.c||CC;set(MAT.CONCRETE,c);
    const sl=Math.hypot(hi-m,d);B.q(F,[a,m,d],[z,m,d],[z,hi,0],[a,hi,0],[0,d/sl,(hi-m)/sl],'f',[1,1,.9,.9]);B.q(F,[a,lo,d],[z,lo,d],[z,m,d],[a,m,d],[0,0,1],'f');
    for(const[s,e]of[[a,-1],[z,1]]){B.q(F,[s,b,0],[s,lo,d],[s,m,d],[s,hi,0],[e,0,0],'s',[.8,.9,1,.9]);if(!low)B.q(F,[s-e*t,b+.1,0],[s-e*t,lo+.02,d],[s-e*t,m,d],[s-e*t,hi,0],[-e,0,0],'s',[.25,.5,.3,.15])}
    set(MAT.PLAIN,[40,35,31]);B.q(F,[a+t,b+.34,0],[z-t,b+.34,0],[z-t,lo+.3,d-.1],[a+t,lo+.3,d-.1],[0,-1,0],'t',[.4,.4,.9,.9]);set(MAT.CONCRETE,c.map(v=>v*.8));B.q(F,[a,lo,d-.13],[z,lo,d-.13],[z,lo,d],[a,lo,d],[0,-1,0],'t');B.q(F,[a,b,0],[z,b,0],[z,b+.34,.02],[a,b+.34,.02],[0,0,1],'f',[.5,.5,.3,.3])};
  // ---- a strip of tall panes between bronze bars
  const lights=(F,a,z,y0,y1,d,pit,c=FRM,fin=.06,t=4)=>{const n=Math.max(1,Math.round((z-a)/(low?Math.max(pit*2,1.15):pit))),w=(z-a)/n;at(F,(a+z)/2);
    for(let i=0;i<n;i++){at(F,a+(i+.5)*w);K.pane(F,{a:a+i*w,z:a+(i+1)*w,y0,y1,r:0},d,t,c,{fw:w*(low?1.3:2),fh:(y1-y0)*(low?1.3:1.8),seed:(rnd()*255)|0})}
    if(low&&fin){set(MAT.PLAIN,c);for(let i=0;i<=n;i++)B.q(F,[a+i*w-.035,y0,d+.03],[a+i*w+.035,y0,d+.03],[a+i*w+.035,y1,d+.03],[a+i*w-.035,y1,d+.03],[0,0,1])}
    if(!low&&fin){set(MAT.PLAIN,c);for(let i=0;i<=n;i++){const s=a+i*w;if(i%6===0)at(F,s,'hi');B.q(F,[s-.022,y0,d+fin],[s+.022,y0,d+fin],[s+.022,y1,d+fin],[s-.022,y1,d+fin],[0,0,1]);for(const e of[-1,1])B.q(F,[s+e*.022,y0,d],[s+e*.022,y0,d+fin],[s+e*.022,y1,d+fin],[s+e*.022,y1,d],[e,0,0],'s')}at(F,(a+z)/2)}};
  // ---- storeys: bronze bands between strips of glass. rows = [[sill,head],...] from the bottom up
  const storeys=(F,a,z,d,zb,zt,rows,o={})=>{const c=o.c||BR;let y=zb;at(F,(a+z)/2);bake(true,()=>{for(const[p,q]of[...rows,[zt,zt]]){if(p>y+.01){set(MAT.PLAIN,c);B.panel(F,a,z,y,p,d)}y=q}});
    for(const[p,q]of rows)lights(F,a,z,p-.02,Math.min(q+.16,zt),d-.06,o.pit||.52,o.f||FRM,o.fin??.1);
    if(!low){y=zb;const pp=o.pan||1.04;for(const[p,q]of[...rows,[zt,zt]]){if(p>y+.2){const n=Math.max(1,Math.round((z-a)/pp)),w=(z-a)/n;for(let i=0;i<n;i++){const k=.95+.1*rnd();at(F,a+(i+.5)*w,'hi');set(MAT.PLAIN,[c[0]*k*(1+.05*rnd()),c[1]*k,c[2]*k]);B.panel(F,a+i*w+.012,a+(i+1)*w-.012,y+.05,p-.05,d+.015);if(o.jt){set(MAT.PLAIN,[50,44,42]);B.panel(F,a+i*w-.012,a+i*w+.012,y>zb+.1?y+.9:y+.05,p-.05,d+.02)}}at(F,(a+z)/2);set(MAT.PLAIN,c.map(v=>v*.72));for(const e of[y,p-.06])B.box(F,a,z,e,e+.06,d,d+.07,'ftb')}y=q}}};
  const flat=(R,h,c=[150,146,138],m=MAT.ASPHALT)=>{B.sel(...P(...R[0]),'hero');bake(true,()=>{set(m,c);poly(R.map(p=>P(...p)),h)})};
  const wallR=(F,y0,y1,c=CC,d=0,m=MAT.CONCRETE)=>{at(F,F.L/2);bake(true,()=>{set(m,c);B.panel(F,0,F.L,y0,y1,d)})};
  // ================================================================ the long wing: five storeys of glass, each set back from the one below
  {const F=F0(WE,1.8,ME,1.8,FL,49.9,1.3),S=u=>u-WE,rowsW=[[0,28.95,32.03,32.35],[1.3,32.35,35.43,35.75],[2.5,35.75,38.83,39.15]];
    const beam=(a,z,d,y0,y1)=>{at(F,(a+z)/2);bake(true,()=>{set(MAT.PLAIN,BR);B.panel(F,a,z,y0,y1,-d+.05)});set(MAT.PLAIN,BR.map(v=>v*.8));B.q(F,[a,y0,-d+.05],[z,y0,-d+.05],[z,y0,-d-.1],[a,y0,-d-.1],[0,-1,0],'t')};
    for(const[i,[d,y0,y1,t]]of rowsW.entries()){const a=S(WE),z=S(T1[0]);lights(F,a,z,y0,y1,-d,.52,FRM,.07);beam(a,z,d,y1,t);if(i===0){set(MAT.PLAIN,DK);at(F,10);B.panel(F,a,z,FL-.05,y0,-d)}
      const nx=[1.3,2.5,3.8][i];at(F,(a+z)/2);bake(true,()=>{set(MAT.YORK,[120,112,104]);B.q(F,[a,t,-d+.05],[z,t,-d+.05],[z,t,-nx],[a,t,-nx],[0,1,0],'t')});rails(F,a+.05,z-.05,t,1.0,-d-.04);
      if(!low&&i){set(MAT.PLAIN,FRM);for(let s=a+2;s<z-1;s+=2.72){at(F,s,'hi');const w=.52,h=1.15;for(const[p,q,u,v]of[[s,s+.05,y0,y0+h],[s+w-.05,s+w,y0,y0+h],[s,s+w,y0+h-.05,y0+h]])B.box(F,p,q,u,v,-d,-d+.1,'flrt')}}}
    for(const[a,z]of[[S(WE),S(T1[0])],[S(T1[1]),S(ME)]]){const mid=a>1;
      if(mid){lights(F,a,z,39.75,42.35,-3.8,.52,FRM,.08);beam(a,z,3.8,42.35,42.65);lights(F,a,z,42.65,46.2,-3.8,.52,FRM,.08);set(MAT.PLAIN,BR);B.box(F,a,z,44.4,44.46,-3.8,-3.7,'f')}
      else storeys(F,a,z,-3.8,39.15,46.2,[[39.3,42.5],[44.05,46.2]],{fin:.08});
      beam(a,z,3.8,46.2,46.6);rails(F,a+.1,z-.1,46.6,.95,-3.85,3);at(F,(a+z)/2);bake(true,()=>{set(MAT.ASPHALT,[110,106,100]);B.q(F,[a,46.58,-3.75],[z,46.58,-3.75],[z,46.58,-4.8],[a,46.58,-4.8],[0,1,0],'t')});
      // top floor: dark glass behind posts, under a louvred eaves of five bars
      lights(F,a,z,46.6,48.2,-4.7,1.04,BD,.1);at(F,(a+z)/2);bake(true,()=>{set(MAT.PLAIN,BD);B.panel(F,a,z,48.2,49.3,-4.7)});
      set(MAT.PLAIN,BD);for(let i=0;i<5;i++){const t=i/4,y=48.15+1.45*t,d=-3.55-.95*t*t;B.box(F,a,z,y,y+.09,d-.2,d,low?'f':'ftb')}
      if(!low){const n=Math.round((z-a)/2.08);for(let i=0;i<=n;i++){const s=a+(z-a)*i/n;at(F,s,'hi');set(MAT.PLAIN,BD);B.box(F,s-.05,s+.05,46.6,48.2,-3.9,-3.78,'flr');B.q(F,[s-.03,48.1,-3.6],[s+.03,48.1,-3.6],[s+.03,49.6,-4.5],[s-.03,49.6,-4.5],[0,.5,.85]);B.q(F,[s+.03,48.0,-3.6],[s+.03,48.0,-4.7],[s+.03,49.6,-4.7],[s+.03,49.6,-4.5],[1,0,0],'s')}}}
    flat([[WE,6.5],[ME,6.5],[ME,15],[WE,15]],49.3)
    // west end: the same storeys seen from the side
    const W=F0(WE,15,WE,1.8,FL,49.3,1.3),s=n=>15-n;storeys(W,0,s(1.8),0,FL,32.35,[[29.1,31.0]],{fin:.08});storeys(W,0,s(3.1),0,32.35,35.75,[[33.6,35.2]],{fin:.08});storeys(W,0,s(4.3),0,35.75,39.15,[[36.9,38.7]],{fin:.08});storeys(W,0,s(5.6),0,39.15,46.6,[[40.1,42.3],[43.9,46.2]],{fin:.08});
    lights(W,0,s(6.5),46.6,48.2,-.5,1.04,BD,.1);at(W,5);bake(true,()=>{set(MAT.PLAIN,BD);B.panel(W,0,s(6.5),48.2,49.3,-.5)});set(MAT.PLAIN,BD);at(W,5);for(let i=0;i<5;i++){const t=i/4,y=48.15+1.45*t;B.box(W,0,s(5.4)-.9*t*t,y,y+.09,.3-.7*t*t-.2,.3-.7*t*t,low?'f':'ftb')}rails(W,0,s(5.7),46.6,.95,-.05);
    for(const[d,t]of[[1.8,32.35],[3.1,35.75],[4.3,39.15]])rails(W,s(d+1.25),s(d)-.05,t,1.0,-.05);
    // east end of the upper storeys, and the back
    const E=F0(ME,5.6,ME,15,39.7,49.3,1.4);storeys(E,0,E.L,0,39.7,46.6,[[39.9,42.3],[42.7,46.2]],{fin:.08});lights(E,.9,E.L,46.6,48.2,-.5,1.04,BD,.1);wallR(E,48.2,49.3,BD,-.5,MAT.PLAIN);
    const N=F0(ME,15,WE,15,32,49.3,1.6);storeys(N,0,N.L,0,32,49.3,[[33.3,35.3],[36.8,38.8],[40.3,42.3],[43.8,46],[47,48.4]],{fin:0,pit:1.04})}
  // ================================================================ plinth to New Cavendish Street: yellow tile with long low windows, a deck and its rail
  {const F=F0(PW,0,ST0,0,G0-.4,FL,1.2),S=u=>u-PW,W=[[1.75,3.75],[4.85,7.5],[9.1,15.1],[16.4,22.6],[23.9,30.1],[31.3,37.1]].map(([a,z])=>({a:S(a),z:S(z),y0:27.35,y1:28.12,r:0})),v=op(S(42.9),.55,27.55,28.1),TL=[214,190,138];at(F,20);
    bake(true,()=>{set(MAT.STUCCO,TL);wall(F,0,F.L,G0-.5,FL-.14,[...W,v]);for(const w of W)jamb(F,w,0,-.22);jamb(F,v,0,-.3);back(F,v,-.3,.3)});for(const w of W)lights(F,w.a,w.z,w.y0,w.y1,-.2,.62,BD,.05);
    set(MAT.PLAIN,[72,70,66]);B.box(F,0,F.L,FL-.14,FL,-.3,.05,'ftb');if(!low){const M=(a,z,y0,y1)=>{set(MAT.PLAIN,[168,142,96]);for(let y=y0;y<y1;y+=.31)B.panel(F,a,z,y,y+.014,.006);for(let x=a;x<z;x+=.145){at(F,x,'hi');B.panel(F,x,x+.012,y0,y1,.006)}};M(S(37.3),S(42.85),G0,FL-.14);M(S(43.5),S(ST0),G0,FL-.14);set(MAT.PLAIN,[120,122,120]);for(const u of[37.95,42.55]){at(F,S(u),'hi');B.box(F,S(u)-.04,S(u)+.04,G0,FL+.05,0,.09,'flr')}set(MAT.PLAIN,[236,236,232]);B.box(F,S(43.9),S(44.5),28.05,28.5,0,.03,'flrt');at(F,35);set(MAT.PLAIN,[196,40,34]);B.box(F,S(39.2),S(39.9),27.05,27.77,0,.05,'flrt')}
    const w=F0(PW,3.9,PW,0);wallR(w,G0-.5,FL,TL,0,MAT.STUCCO);flat([[PW,0],[ST0,0],[ST0,1.9],[WE,1.9],[WE,3.9],[PW,3.9]],FL,[168,160,146],MAT.YORK);rails(F,.1,F.L-.05,FL,1.1,-.12,3,[74,70,66],1.95);rails(w,0,3.8,FL,1.1,-.12,3,[74,70,66])
    const r=F0(ST0,0,ST0,1.6);rails(r,.1,1.55,FL,1.1,-.05,3,[74,70,66]);wallR(r,G0,FL,TL,0,MAT.STUCCO)}
  // ================================================================ the stair tower with the street number
  {const G=tower(T1[0],T1[1],1.78,11,FL-.1,58.6,{j:30.5});const F=G.s;hood(F,1.5,4.45,48.5);hood(G.e,.5,3.7,52.3,{d:1.6});
    const t=(s,c,w,y)=>{const q=ctx.txt(s,'sans');if(!q)return;const h=w*70/q.w;for(const o of[0,.014])sign(B,F,c-w/2+o,c+w/2+o,y-h/2,y+h/2,.03+o*.2,q,[52,48,46])};at(F,2,'hi');t('115',2.34,1.12,33.44);t('New Cavendish Street',2.34,3.5,32.98);const E=G.e;at(E,2,'hi');set(MAT.PLAIN,[238,238,234]);B.box(E,.45,3.45,32.45,33.6,0,.06,'flrtb');sign(B,E,.7,2.9,33.02,33.5,.07,ctx.txt('UNIVERSITY OF','sans'),[40,40,42]);sign(B,E,.7,3.1,32.52,33.0,.07,ctx.txt('WESTMINSTER','sans'),[40,40,42]);
    if(!low){set(MAT.PLAIN,[120,44,34]);for(const s of[3.7,4.05]){const[x,y]=F.at(s,.22);B.lathe(x,y,[[0,29.68],[.13,29.72],[.13,29.9],[0,29.94]],8)}set(MAT.PLAIN,[90,84,78]);at(F,.7,'hi');B.box(F,.68,.72,FL,58,.02,.06,'flr')}}
  // ================================================================ lecture theatre over the entrance: a tray of concrete with a raking underside, on two raking legs
  {const a=T1[1],m=50.1,z=59.05,nf=4.57,F=F0(a,nf,z,nf,31,39.7,.9),S=u=>u-a;at(F,8);
    bake(true,()=>{set(MAT.CONCRETE,CC);B.panel(F,S(m),F.L,35.3,39.7);B.panel(F,0,S(m),35.3,36.0);B.panel(F,0,S(m),39.0,39.7)});
    const E=F0(z,nf,z,16.5,31,39.7,1.1);at(E,4);const nb=11.5-nf,Lz=16.5-nf;bake(true,()=>{set(MAT.CONCRETE,CC);B.q(E,[0,35.3,0],[nb,32.0,0],[nb,39.7,0],[0,39.7,0],[0,0,1]);B.panel(E,nb,Lz,32,39.7)});
    // the raking underside, its west flank, and the balcony cut into the front
    at(F,8);bake(true,()=>{set(MAT.CONCRETE,CC.map(v=>v*.92));const L=Math.hypot(3.3,nb);B.q(F,[S(m),35.3,0],[F.L,35.3,0],[F.L,32,-nb],[S(m),32,-nb],[0,-nb/L,-3.3/L],'t');B.q(F,[S(m),35.3,0],[S(m),32,-nb],[S(m),35.35,-nb],[S(m),35.35,0],[-1,0,0],'s');
      B.q(F,[0,35.3,0],[S(m),35.3,0],[S(m),35.3,-5.8],[0,35.3,-5.8],[0,-1,0],'t');B.q(F,[S(m),35.3,-nb],[F.L,35.3,-nb],[F.L,32,-nb],[S(m),32,-nb],[0,0,-1]);
      set(MAT.CONCRETE,CC);B.q(F,[0,36,0],[S(m),36,0],[S(m),36,-3.6],[0,36,-3.6],[0,1,0],'t');B.q(F,[0,39,0],[S(m),39,0],[S(m),39,-3.6],[0,39,-3.6],[0,-1,0],'t');B.q(F,[S(m),36,0],[S(m),36,-3.6],[S(m),39,-3.6],[S(m),39,0],[-1,0,0],'s');B.panel(F,0,S(m),36,39,-3.6);
      B.q(F,[0,39.7,0],[F.L,39.7,0],[F.L,39.7,-1.1],[0,39.7,-1.1],[0,1,0],'t')});
    set(MAT.PLAIN,[92,48,38]);{const D=F0(m,nf+3.4,m,nf+.6);at(D,1,'hi');B.box(D,.9,1.9,36.02,38.2,0,.05,'flrt')}
    rails(F,.1,S(m)-.1,36,1.0,-.15);rails(F,.1,F.L-.1,39.7,1.0,-.2);rails(E,.1,1.1,39.7,1.0,-.2);
    if(!low){set(MAT.PLAIN,CC.map(v=>v*.45));at(F,8);B.panel(F,S(m),F.L,37.85,37.89,.012);B.panel(E,0,Lz,37.85,37.89,.012);B.panel(F,S(m)-.01,S(m)+.02,35.3,36,.012);
      const L=Math.hypot(3.3,nb);for(let i=1;i<7;i++){const s=S(m)+i*(z-m)/7;B.q(F,[s-.018,35.28,-.02],[s+.018,35.28,-.02],[s+.018,31.98,-nb],[s-.018,31.98,-nb],[0,-nb/L,-3.3/L],'t')}
      set(MAT.PLAIN,[50,50,52]);for(const s of[1.7,3.1,4.4]){at(F,s,'hi');B.box(F,s-.2,s+.2,34.75,34.98,-.5,-.15,'flrtb')}B.box(F,.5,5.2,35.05,35.09,-.35,-.31,'fb')}
    // legs: upright in front, raking back to meet the tray
    for(const u of[50.3,58.1]){const G=F0(u,7.2,u+.5,7.2);at(G,.3);bake(true,()=>{set(MAT.CONCRETE,CC);const top=35.3-3.3*(7.2-nf)/nb,tb=35.3-3.3*(7.75-nf)/nb,bt=.7;B.panel(G,0,.5,FL,top);for(const[s,e]of[[0,-1],[.5,1]])B.q(G,[s,FL,0],[s,FL,-bt],[s,tb,-.55],[s,top,0],[e,0,0],'s',[.7,.7,1,1]);B.q(G,[0,FL,-bt],[.5,FL,-bt],[.5,tb,-.55],[0,tb,-.55],[0,.3,-.95])});ctx.colliders.push(['w',...P(u,7.2),...P(u+.5,7.2)],['w',...P(u+.5,7.2),...P(u+.5,7.9)],['w',...P(u,7.2),...P(u,7.9)])}
    // glazed hall under it: dark glass with bronze bars, revolving door, the wall beside the tower
    const H=F0(a,10.2,m,10.2,FL,35.3,1);lights(H,2.4,H.L,FL+.05,32.0,0,1.3,BD,.08,2);lights(H,2.4,H.L,32.2,35.2,0,1.3,BD,.08);at(H,4);set(MAT.PLAIN,BD);B.panel(H,2.4,H.L,32,32.2);bake(true,()=>{set(MAT.CONCRETE,CC);B.panel(H,0,2.4,FL,35.3)});
    {const Z=F0(m,10.2,m,11.9);lights(Z,0,Z.L,FL+.05,32.2,0,.85,BD,.05,2);at(Z,1);set(MAT.PLAIN,BD);B.panel(Z,0,Z.L,32.2,35.3)}const I=F0(m,11.9,ME+.3,11.9,FL,32.1,1);lights(I,0,I.L,FL+.05,31.3,0,1.25,[150,158,156],.04,2);at(I,4);set(MAT.PLAIN,BD);B.panel(I,0,I.L,31.3,32.2);{const[x,y]=I.at(5.2,.9),M=B.M;if(!low){set(MAT.PLAIN,[120,160,156],13);B.M=B.mesh('clear');B.lathe(x,y,[[1.25,FL+.05],[1.25,31.05]],14);B.M=M;set(MAT.PLAIN,[140,146,144]);B.lathe(x,y,[[1.3,31.0],[1.3,31.2],[0,31.2]],14);for(const e of[0,1,2,3]){const t=e*Math.PI/2+.4;B.lathe(x+Math.cos(t)*1.25,y+Math.sin(t)*1.25,[[.035,FL],[.035,31.1]],4)}}ctx.colliders.push([x,y,1.3])}
    const J=F0(z,11.5,z,16.5,FL,32,1.2);wallR(J,FL,32);set(MAT.PLAIN,[44,40,38]);at(J,1,'hi');B.box(J,.5,1.6,FL,31,0,.03,'flrt');
    ctx.glow.push([...P(47,8),33.8,1],[...P(54.5,10),31.4,1])}
  // ================================================================ entrance steps, forecourt, ramp with its glass balustrade
  {const F=F0(ST0,0,ST1,0),n=SR,r=(FL-G0)/n,SC=[200,190,172];at(F,6);set(MAT.YORK,SC);for(let i=0;i<n;i++){const y=G0+r*(i+1),d=-i*TR;B.q(F,[0,y-r-(i?0:.3),d],[F.L,y-r-(i?0:.3),d],[F.L,y,d],[0,y,d],[0,0,1],'f',[.7,.7,1,1]);B.q(F,[0,y,d],[F.L,y,d],[F.L,y,i===n-1?d-.1:d-TR],[0,y,i===n-1?d-.1:d-TR],[0,1,0],'t')}
    flat([[ST0,1.9],[T1[1],1.9],[T1[1],12],[EU,24],[EU,1.5]].map((p,i)=>i===0?[ST0,1.9]:p).slice(1).concat([[ST1,1.5],[ST1,(n-1)*TR],[ST0,(n-1)*TR],[ST0,1.9]]),FL,[186,178,164],MAT.YORK);
    flat([[EU,1.5],[EU,1.46],[88.5,1.46],[88.5,1.5]].map(p=>p),FL-.01,[186,178,164],MAT.YORK);
    const stairRail=(u)=>{const R=F0(u,0,u,4.2);at(R,2,'hi');set(MAT.PLAIN,[150,150,146]);const y=s=>Math.min(FL,G0+.18+s/TR*r);for(const h of[.95,.55])for(const[p,q]of[[.15,3.5],[3.5,4.1]])for(const e of[1,-1])B.q(R,[p,y(p)+h-.025,e*.02],[q,y(q)+h-.025,e*.02],[q,y(q)+h+.025,e*.02],[p,y(p)+h+.025,e*.02],[0,0,e]);for(const s of[.15,1.8,3.5,4.1])B.box(R,s-.025,s+.025,y(s)-.1,y(s)+.95,-.02,.02,'flrtb')};
    stairRail(51.3);stairRail(ST0+.15);stairRail(ST1-.1);ctx.colliders.push(['w',...P(51.3,.1),...P(51.3,4.2)]);
    // the white wall falling with the street, glass on top
    const G=F0(ST1,rampN[0]-.05,92.6,rampN[0]-.05),top=u=>rampH(u)+.12,S=u=>u-ST1,WH=[222,219,210],m=low?6:14;at(G,10);set(MAT.STUCCO,WH);const clear=(f)=>{const M=B.M,k=B.kind;set(MAT.PLAIN,[96,150,140],13);B.M=B.mesh('clear');f();B.M=M};
    for(let i=0;i<m;i++){const s=i/m*G.L,t=(i+1)/m*G.L,a=top(ST1+s),b=top(ST1+t),gh=s<(low?4:3.6)?1.75:1.05;at(G,(s+t)/2);set(MAT.STUCCO,WH);for(const[d,e]of[[0,1],[-.2,-1]])B.q(G,[s,G0-.3,d],[t,G0-.3,d],[t,b,d],[s,a,d],[0,0,e]);B.q(G,[s,a,0],[t,b,0],[t,b,-.2],[s,a,-.2],[0,1,0],'t');
      B.q(G,[s,rampH(ST1+s),-.2],[t,rampH(ST1+t),-.2],[t,rampH(ST1+t),-1.15],[s,rampH(ST1+s),-1.15],[0,1,0],'t');clear(()=>{for(const e of[1,-1])B.q(G,[s+.03,a-.32,.03+e*.006],[t-.03,b-.32,.03+e*.006],[t-.03,b+gh,.03+e*.006],[s+.03,a+gh,.03+e*.006],[0,0,e])});
      at(G,(s+t)/2,'hi');set(MAT.PLAIN,[104,150,134]);B.q(G,[s+.03,a-.34,.02],[t-.03,b-.34,.02],[t-.03,b+.02,.02],[s+.03,a+.02,.02],[0,0,1]);
      if(!low){set(MAT.PLAIN,[92,148,130]);B.q(G,[s+.03,a+gh,.045],[t-.03,b+gh,.045],[t-.03,b+gh+.025,.045],[s+.03,a+gh+.025,.045],[0,0,1]);B.q(G,[t-.05,b,.045],[t-.03,b,.045],[t-.03,b+gh,.045],[t-.05,b+gh,.045],[0,0,1]);set(MAT.PLAIN,[168,170,168]);for(const e of[1,-1])B.q(G,[s,a+.78,-.22+e*.02],[t,b+.78,-.22+e*.02],[t,b+.83,-.22+e*.02],[s,a+.83,-.22+e*.02],[0,0,e])}}
    {const e=F0(ST1,1.4,ST1,rampN[0]-.05);set(MAT.STUCCO,WH);at(e,.5);B.panel(e,0,e.L,G0,FL+.12)}
    // the inner wall beside the ramp, with its round lamps
    const I=F0(62,rampN[1],92.6,rampN[1]);set(MAT.STUCCO,WH);for(let i=0;i<m;i++){const s=i/m*I.L,t=(i+1)/m*I.L;at(I,(s+t)/2);B.q(I,[s,rampH(62+s)-.1,0],[t,rampH(62+t)-.1,0],[t,FL+.16,0],[s,FL+.16,0],[0,0,1]);B.q(I,[s,FL+.16,0],[t,FL+.16,0],[t,FL+.16,-.16],[s,FL+.16,-.16],[0,1,0],'t')}
    for(let s=9;s<29;s+=3.1){at(I,s,'hi');if(!low){set(MAT.PLAIN,[150,156,160]);const q=rampH(62+s);K.disc(I,s,Math.min(FL-.12,q+.5),.15,.02,10)}}
    clear(()=>{for(const e of[1,-1])B.q(I,[.1,FL+.1,-.08+e*.006],[I.L-4.5,FL+.1,-.08+e*.006],[I.L-4.5,FL+1.1,-.08+e*.006],[.1,FL+1.1,-.08+e*.006],[0,0,e])});
    ctx.colliders.push(['w',...P(ST1,.2),...P(92.6,.2)],['w',...P(62,1.35),...P(92.6,1.35)])}
  // ================================================================ the east block: eight storeys of bronze bands
  const rowsE=k=>[...Array(k).keys()].map(i=>{const b=29.5+ST*i;return[b,b+1.98]});
  {const top=56.3,R=rowsE(8).map((r,i)=>i===7?[r[0],55.8]:r),run=(u0,n0,u1,n1,o={})=>{const F=F0(u0,n0,u1,n1,FL-.1,top,1.4);storeys(F,0,F.L,0,o.b??FL-.1,top,R,{fin:.09,...o});if(!low){at(F,F.L/2);set(MAT.PLAIN,BD);B.box(F,0,F.L,top-.22,top+.06,0,.08,'ft')}return F};
    const S=run(EU,1.45,78.9,1.45);run(78.9,1.45,78.9,3.6);run(78.9,3.6,80.7,3.6);run(86.4,6.6,88.45,6.6);run(88.45,6.6,89.7,29.9);run(EU,24,EU,1.45);run(89.7,29.9,EU+3,29.9,{pit:1.04,fin:0});
    flat([[EU,1.45],[78.9,1.45],[78.9,3.6],[80.7,3.6],[80.7,6.6],[88.45,6.6],[89.7,29.9],[EU,29.9]],top);rails(S,.2,S.L-.2,top,.8,-.3,2);
    {const F=F0(88.45,6.6,89.7,29.9);rails(F,.2,F.L-.2,top,.8,-.3,2)}
    // low concrete base to the east, with its strip of basement windows
    {const F=F0(88.6,2,89.95,30.2,G0-.3,FL,1.2);wallR(F,G0-.4,FL-.1,CC);set(MAT.PLAIN,[170,172,170]);if(!low)for(let s=5.5;s<26;s+=3.4)B.panel(F,s,s+2.6,27.5,28.1,.02);set(MAT.CONCRETE,CC);at(F,14);B.q(F,[0,FL-.1,0],[F.L,FL-.1,0],[F.L,FL-.1,-1.6],[0,FL-.1,-1.6],[0,1,0],'t');const s=F0(78.9,1.95,88.6,1.95);wallR(s,G0,FL-.05,CC)}
    // south-east tower, its head jutting west over the glass
    const G=tower(80.7,86.4,1.95,6.6,G0,65.3,{j:30.2,w:57.3});for(let i=0;i<3;i++)hood(G.s,3.2,5.6,55.2+2*i,{h:1.95,d:1.35});hood(G.e,.3,2.9,53.4,{d:1.2});
    const H={s:F0(78.05,1.95,80.7,1.95,52.4,65.3,1.5),w:F0(78.05,6.6,78.05,1.95,57.3,65.3,1.5),n:F0(80.7,6.6,78.05,6.6,52.4,65.3,1.5)},q=2.65;
    for(const k of'swn'){const F=H[k];at(F,F.L/2);bake(true,()=>{set(MAT.CONCRETE,CC);B.panel(F,0,F.L,57.3,65.3);if(k==='s')B.q(F,[q,52.4,0],[q,57.3,0],[0,57.3,0],[0,57.3,0],[0,0,1]);if(k==='n')B.q(F,[0,52.4,0],[q,57.3,0],[q,57.3,0],[0,57.3,0],[0,0,1])});if(!low){set(MAT.PLAIN,CC.map(v=>v*.42));for(let y=57.2;y<65;y+=1.8)B.panel(F,0,F.L,y-.022,y+.022,.012)}}
    at(H.s,1);const sl=Math.hypot(4.9,q);bake(true,()=>{set(MAT.CONCRETE,CC.map(v=>v*.9));B.q(H.s,[0,57.3,0],[q,52.4,0],[q,52.4,-4.65],[0,57.3,-4.65],[-4.9/sl,-q/sl,0],'s');poly([P(78.05,1.95),P(80.7,1.95),P(80.7,6.6),P(78.05,6.6)],65.28)});
    wallR(F0(80.7,6.6,80.7,1.95),G0,52.4);
    // north-east tower and the boxes and flues on the roof
    const T=tower(80.5,87.6,28.4,33.6,G0,65.8,{j:30.2,s:56});hood(T.n,.6,5.2,56.4,{h:2,d:1.4});hood(T.n,.6,5.2,53.4,{h:1.9,d:1.9});
    tower(80,84.5,17.8,24,56.3,62.6,{c:CC,s:56.3,rail:1});{const G=[56.3,62.2];const c=[46,46,48];for(const q of[[83,13.6,85.6,13.6],[85.6,13.6,85.6,17.4],[85.6,17.4,83,17.4],[83,17.4,83,13.6]]){const F=F0(...q,...G,1.6);wallR(F,...G,c,0,MAT.PLAIN);if(!low){set(MAT.PLAIN,[66,66,68]);for(let y=57;y<62;y+=.5)B.box(F,.1,F.L-.1,y,y+.08,0,.06,'ftb')}}flat([[83,13.6],[85.6,13.6],[85.6,17.4],[83,17.4]],62.2,c,MAT.PLAIN)}
    set(MAT.PLAIN,[168,166,160]);for(let i=0;i<5;i++){const[x,y]=P(84.75,18.2+i*.42);B.sel(x,y,'hi');B.lathe(x,y,[[.14,56.3],[.14,63.6],[0,63.7]],low?4:8)}for(const n of[21.4,22.6]){const[x,y]=P(82.5,n);B.sel(x,y,'hi');B.lathe(x,y,[[.3,62.6],[.3,64.1],[.2,64.4],[0,64.4]],low?5:10)}}
  // ================================================================ the block behind it, and the glass link across the court
  {const top=56.3,R=rowsE(8).map((r,i)=>i===7?[r[0],55.8]:r),run=(u0,n0,u1,n1,o={})=>{const F=F0(u0,n0,u1,n1,o.b??G0,top,1.7);storeys(F,0,F.L,0,o.b??G0,top,R.filter(r=>r[0]>(o.b??G0)),{fin:.07,pit:.6,...o});return F};
    run(81,33.6,81,52.3);run(81,52.3,66,52.3);run(66,52.3,66,29.9,{pit:1.04,fin:0});flat([[66,29.9],[81,29.9],[81,52.3],[66,52.3]],top);
    const G=tower(73.5,80.4,47,52.35,56.3,65.6,{j:57.2}),N=F0(80.4,52.35,77,52.35,G0,56.3,1.6);wallR(N,G0,56.3);hood(G.n,.6,3.2,58.3,{h:1.9});hood(G.n,.6,3.2,56.4,{h:1.9});hood(G.e,.8,3.6,52.6,{d:1.3});
    // three storeys of curtain wall, an open terrace on a round pier, then three storeys slung over it
    {const L=F0(ME+.3,16.5,EU,16.5,FL,41.7,1.2),V=F0(ME+.3,21,EU,21,41.7,top,1.6),q=[60.4,68.6],X=F0(q[0],17.2,q[1],17.2,45.4,top,1.3),XE=F0(q[1],17.2,q[1],21,45.4,top,1.5),XW=F0(q[0],21,q[0],17.2,45.4,top,1.5),r3=[[46.9,48.85],[50.35,52.3],[53.8,55.75]];
      storeys(L,0,L.L,0,FL,41.7,[[FL+.1,31.2],[31.45,34.95],[35.3,38.15],[38.5,41.4]],{c:BD,f:BD,pit:1.05,fin:.08,pan:5});storeys(V,0,V.L,0,41.7,top,[[41.9,45.2],...rowsE(8).slice(5,8).map((r,i)=>i===2?[r[0],55.8]:r)],{c:BD,fin:0,pit:1.04});
      for(const F of[X,XE,XW])storeys(F,0,F.L,0,45.4,top,r3,{fin:.08});rails(L,.1,L.L-.1,41.7,1,-.15);at(X,4);set(MAT.STUCCO,[150,138,118]);B.q(X,[0,45.4,0],[X.L,45.4,0],[X.L,45.4,-3.8],[0,45.4,-3.8],[0,-1,0],'t');set(MAT.YORK,[120,112,104]);B.q(L,[0,41.7,0],[L.L,41.7,0],[L.L,41.7,-4.5],[0,41.7,-4.5],[0,1,0],'t');
      for(const u of[61.2,67.9]){const[x,y]=P(u,17.9);B.sel(x,y,'hi');set(MAT.STUCCO,[214,208,194]);B.lathe(x,y,[[.22,41.7],[.22,45.4]],low?6:12)}
      flat([[q[0],17.2],[q[1],17.2],[q[1],21],[q[0],21]],top);flat([[ME+.3,21],[EU,21],[EU,29.9],[66,29.9],[66,33],[ME+.3,33]],top)}
    run(66,33,ME+.3,33,{b:32,pit:1.04,fin:0});const W=F0(ME+.3,33,ME+.3,21,32,top,1.7),W2=F0(ME+.3,21,ME+.3,16.5,32,41.7,1.7);storeys(W,0,W.L,0,32,top,rowsE(8).slice(1,8).map((r,i)=>i===6?[r[0],55.8]:r),{fin:0,pit:1.04});storeys(W2,0,W2.L,0,32,41.7,[[35.3,38.15],[38.5,41.4]],{c:BD,fin:0,pit:1.04});
    flat([[ME,12],[66.5,12],[66.5,15],[ME,15]].map(p=>[ME-.01,p[1]]).slice(0,0).concat([[WE,15],[ME+.3,15],[ME+.3,33],[66,33],[66,52],[WE,52]]),32,[112,110,106])}
  // ================================================================ Clipstone Street: smooth metal and glass, in front of a taller range with sun louvres at its west end
  const rowsN=k=>[...Array(k).keys()].map(i=>{const b=33.5+3.6*i;return[b,b+1.45]});
  const skin=(F,a,z,zb,zt,k,o={})=>{const R=rowsN(k);storeys(F,a,z,0,zb,zt,R,{c:NC,f:[64,56,52],pit:1.5,fin:0,pan:.52,jt:1,...o});
    if(!low){at(F,(a+z)/2);const ln=[74,64,60];set(MAT.PLAIN,ln);const n=Math.round((z-a)/1.5),w=(z-a)/n;for(let i=0;i<=n;i++){if((i*7+3)%5>1)continue;at(F,a+i*w,'hi');set(MAT.PLAIN,ln);B.box(F,a+i*w-.025,a+i*w+.025,zb,zt,0,.06,'flr')}at(F,(a+z)/2);set(MAT.PLAIN,ln);for(const[p,q]of R)if(q+.95<zt)B.panel(F,a,z,q+.86,q+.9,.03)}
    for(const[s,j]of o.slots||[]){at(F,s,'hi');const[p,q]=R[j];K.pane(F,{a:s-.33,z:s+.33,y0:p-1.3,y1:q,r:0},.05,4,[64,56,52],{fw:1.1,fh:5})}};
  {const F=F0(33,62.56,-1.08,62.56,31.6,49.7,1.4),S=u=>33-u;skin(F,0,F.L,31.6,49.7,5,{slots:[[S(28.9),4],[S(28.9),3],[S(28.9),2],[S(20),4],[S(20),3],[S(11.6),4],[S(11.6),3],[S(11.6),2],[S(11.6),1],[S(3.2),4],[S(3.2),3]]});
    flat([[33,62.56],[-1.08,62.56],[-1.08,59.8],[33,59.8]],49.7);rails(F,8,20,49.7,.8,-.3,2);
    const W=F0(-1.08,62.56,-1.08,59.8,31.6,49.7,1.4);skin(W,0,W.L,31.6,49.7,5,{pit:.92});
    // the tall range behind: top two storeys over the roof, dark louvres one above another on the west
    const N=F0(33,59.8,-1.08,59.8,49.7,56.5,1.5);skin(N,0,N.L,49.7,56.5,7,{}) // only the upper rows fall above the roof
    const L=F0(-1.08,59.8,-1.08,50.5,31.6,56.5,1.4),R=[...Array(7).keys()].map(i=>[33.2+3.6*i,34.5+3.6*i]);storeys(L,0,L.L,0,31.6,56.5,R,{c:BD,f:BD,pit:1.15,fin:.05});
    set(MAT.PLAIN,[44,40,39]);for(let i=0;i<7;i++)for(let j=0;j<(low?2:4);j++){const y=34.75+3.6*i+j*(low?.8:.42);at(L,4);B.box(L,0,L.L,y,y+.1,.05,.75,'ftblr')}if(!low)for(let i=0;i<7;i++)for(const s of[.05,3.1,6.2,9.25]){at(L,s,'hi');set(MAT.PLAIN,[44,40,39]);B.box(L,s-.04,s+.04,34.6+3.6*i,36.15+3.6*i,0,.7,'flr')}
    flat([[-1.08,50.5],[33,50.5],[33,59.8],[-1.08,59.8]],56.5);const Bk=F0(-1.08,50.5,36.7,50.5,32,56.5,1.7);storeys(Bk,0,Bk.L,0,32,56.5,R.slice(0,7),{pit:1.04,fin:0});
    // shaded undercroft on round piers, railings round the sunk yard
    set(MAT.PLAIN,NC.map(v=>v*.36));at(F,14);B.q(F,[0,31.6,0],[F.L,31.6,0],[F.L,31.6,-5.2],[0,31.6,-5.2],[0,-1,0],'t');const U=F0(36.7,57.4,-1.08,57.4,24.3,31.6,1.4);wallR(U,24.3,31.6,[30,23,22],0,MAT.PLAIN);at(U,28);set(MAT.PLAIN,[50,20,18]);B.panel(U,21.5,U.L-2,27.2,28.5,.03);const UW=F0(-1.08,57.4,-1.08,50.5,G0,31.6,1.4);wallR(UW,G0-.3,31.6,CC);lights(U,20.7,U.L-2,28.6,31.0,.03,1.3,BD,.05);
    {const V=F0(33,62.2,17,62.2,24.3,31.6,1.4);storeys(V,0,V.L,0,27.6,31.6,[[28.9,30.6]],{c:[74,58,50],pit:1.5,fin:0})}
    for(const u of[15.6,7.2,-.3]){const[x,y]=P(u,62);B.sel(x,y,'hero');set(MAT.CONCRETE,[176,170,160]);B.lathe(x,y,[[.42,26],[.42,31.6]],low?6:14);ctx.colliders.push([x,y,.45])}
    set(MAT.PLAIN,[40,38,38]);{const V=F0(33,62.2,17,62.2);B.panel(V,0,V.L,24.3,27.6)}for(const q of[[-1.25,64.12,36.7,64.12],[-1.25,57.4,-1.25,64.12]].map((q,i)=>i?[...q]:q)){const F=F0(...q);at(F,F.L/2);set(MAT.CONCRETE,CN.map(v=>v*.7));B.panel(F,0,F.L,24.3,27.12)}flat([[-1.25,57.4],[36.7,57.4],[36.7,64.12],[-1.25,64.12]],24.3,[46,44,42],MAT.CONCRETE);
    const Y=F0(36.5,64.2,-1.3,64.2);rails(Y,0,Y.L,27.05,1.05,0,2,[112,116,114],low?.5:.16);wallR(Y,26.2,27.1,CN);ctx.colliders.push(['w',...P(36.5,64.2),...P(-1.3,64.2)],['w',...P(-1.3,64.2),...P(-1.3,50)]);const Z=F0(-1.3,64.2,-1.3,57.5);rails(Z,0,Z.L,27.05,1.05,0,2,[112,116,114],low?.5:.16)
    // stair strip beside the tower
    const Q=F0(36.7,62.7,33,62.7,27,57.3,1.4);at(Q,1);bake(true,()=>{set(MAT.PLAIN,[84,70,63]);B.panel(Q,0,1.9,24.3,57.3);B.panel(Q,1.9,Q.L,24.3,29);B.panel(Q,1.9,Q.L,57,57.3)});for(let i=0;i<8;i++){const y=29+3.5*i;lights(Q,1.9,Q.L,y,y+3.38,-.05,1.8,[64,56,52],0);set(MAT.PLAIN,BD);B.panel(Q,1.9,Q.L,y+3.38,y+3.5);if(!low)for(let k=0;k<2;k++)B.panel(Q,0,1.9,y+k*1.75,y+k*1.75+.04,.02)}const Qw=F0(33,62.7,33,59.8,49.7,57.3,1.5);wallR(Qw,49.7,57.3,[84,70,63],0,MAT.PLAIN);flat([[33,62.7],[33,59.8],[36.7,59.8],[36.7,62.7]],57.3)}
  // north tower, and the block with the loading bay under it
  {const G=tower(36.7,42.4,48,63.26,G0-.2,67.8,{c:CN,m:MAT.STUCCO,j:29.7,s:32,w:50});hood(G.e,12.3,15.0,61.4,{c:CN,h:3.1,d:1.6});
    const F=F0(58.26,64.19,42.4,64.19,31.9,57.3,1.3);skin(F,0,F.L,31.9,57.3,7,{});at(F,8);set(MAT.PLAIN,[92,80,74]);B.box(F,-.05,F.L,31.6,31.9,-.3,.06,'ftb');set(MAT.PLAIN,[66,60,55]);B.q(F,[0,31.6,0],[F.L,31.6,0],[F.L,31.6,-7],[0,31.6,-7],[0,-1,0],'t');
    if(!low)for(const[s,i]of[[1.2,6],[3.9,6],[4.5,6],[8.2,6],[10.9,6],[13.4,6],[3.4,4]]){at(F,s,'hi');const[p,q]=rowsN(7)[i];K.pane(F,{a:s,z:s+.7,y0:p+.1,y1:q-.1,r:0},.22,4,[60,54,50],{fw:1.2,fh:2.4});set(MAT.PLAIN,[60,54,50]);B.box(F,s,s+.7,p+.1,q-.1,0,.21,'lrt')}
    {const r=F0(42.4,64.19,42.4,63.26);at(r,.4);set(MAT.PLAIN,NC);B.panel(r,0,r.L,31.6,57.3)}const E=F0(58.26,50,58.26,64.19,31.6,57.3,1.4);skin(E,0,E.L,31.6,57.3,7,{});const Bk=F0(42.4,50,58.26,50,32,57.3,1.7);storeys(Bk,0,Bk.L,0,32,57.3,rowsN(7),{c:NC,pit:1.5,fin:0});flat([[42.4,50],[58.26,50],[58.26,64.19],[42.4,64.19]],57.3);
    // round piers, timber gates, plain grey wall, red door, glazed corner
    for(const u of[57.3,51.6]){const[x,y]=P(u,63.3);B.sel(x,y,'hero');set(MAT.CONCRETE,[196,188,176]);B.lathe(x,y,[[.36,26.9],[.36,31.6]],low?7:16);ctx.colliders.push([x,y,.4])}
    const g=27.0,Y=F0(60.2,58.4,51,58.4,g,31.6,1);wallR(Y,g-.2,31.6,[132,80,44],0,MAT.PLAIN);if(!low){set(MAT.PLAIN,[96,56,30]);for(let s=.2;s<Y.L;s+=.24){at(Y,s,'hi');B.panel(Y,s,s+.02,g+.1,31.3,.012)}at(Y,4);set(MAT.PLAIN,[96,98,94]);for(const s of[0,2.9,6.1,9.1])B.box(Y,s,s+.1,g,31.4,0,.09,'flr')}
    set(MAT.PLAIN,[40,42,40]);at(Y,4,'hi');B.box(Y,3.6,5.3,28.5,29.9,0,.05,'flrt');for(const[t,y,w,h]of[['UNIVERSITY OF WESTMINSTER',29.6,1.3,.14],['Deliveries &',29.2,1.1,.26],['Loading Bay',28.85,1.1,.26]])sign(B,Y,4.45-w/2,4.45+w/2,y,y+h,.06,ctx.txt(t,'sans'),[226,222,210]);
    const V=F0(51,58.4,51,61),X=F0(51,61,42.4,61,g,31.6,1);wallR(X,g-.2,31.6,[104,104,104],0,MAT.PLAIN);wallR(V,g-.2,31.6,[104,104,104],0,MAT.PLAIN);at(X,4,'hi');set(MAT.PLAIN,[132,30,28]);B.box(X,3.9,4.9,g,29.5,0,.05,'flrt');lights(X,5.1,X.L,g+.1,31.3,.06,1.2,[52,46,42],.06,2);
    ctx.colliders.push(['w',...P(60,58.4),...P(51,58.4)],['w',...P(51,58.4),...P(51,61)],['w',...P(51,61),...P(42.4,61)],['w',...P(42.4,63.3),...P(36.7,63.3)]);ctx.glow.push([...P(48,62),31.2,.8])}
  // ================================================================ Great Titchfield end: two concrete stair towers with the older brick works between them
  {const T=tower(-1.1,8.5,15.8,21.9,G0-.2,58.4,{j:30.4});hood(T.s,2.2,5.4,49.7,{h:1.7,d:1.3});hood(T.s,2.2,5.4,51.7,{h:1.7,d:1.3});
    const S=tower(-1.1,4.5,41.2,50.5,G0-.2,62.5,{j:30.4});hood(S.s,.2,4.8,54.2,{h:1.9,d:1.3});
    const W=F0(-1,41.2,-1,21.9,G0,40.9,1.2),BK=[146,110,88],H=[28.6,31.6,35.1,38.6],O=[];for(const[i,y]of H.entries())for(const n of[2.3,5.3,8.2,10.6,13.1,15.4,17.6])O.push(op(n,i===0?1.3:n===8.2||n===13.1?1.9:1.35,y-(i?0:.7),y+1.9));at(W,11);
    bake(true,()=>{set(MAT.BRICK,BK);wall(W,0,W.L,G0-.3,40.9,O)});for(const o of O){at(W,o.a);set(MAT.BRICK,BK);jamb(W,o,0,-.16);K.pane(W,o,-.16,1,[196,190,176],{});if(!low){set(MAT.STUCCO,[196,184,160]);B.box(W,o.a-.12,o.z+.12,o.y1,o.y1+.2,0,.04,'fltrb');B.box(W,o.a-.06,o.z+.06,o.y0-.12,o.y0,0,.07,'fltrb')}}
    set(MAT.STUCCO,[190,178,154]);at(W,11);B.box(W,0,W.L,40.75,41.0,-.3,.12,'ftb');flat([[-1,21.9],[12,21.9],[12,41.2],[-1,41.2]],40.7);const E=F0(12,21.9,12,41.2,32,40.9,1.6);wallR(E,32,40.9,BK,0,MAT.BRICK);
    // clad stair head above the brick roof
    const C=F0(4.5,41.2,4.5,30,40.7,52.6,1.6);wallR(C,40.7,52.6,[196,142,98],0,MAT.PLAIN);if(!low){set(MAT.PLAIN,[110,74,50]);at(C,4);for(let y=41.9;y<52;y+=1.25)B.panel(C,0,C.L,y,y+.03,.015);lights(C,4.2,7.2,42,51.8,.02,1,[120,92,70],.05)}const D=F0(4.5,30,12,30,40.7,52.6,1.6);wallR(D,40.7,52.6,[196,142,98],0,MAT.PLAIN);wallR(F0(12,30,12,41.2),40.7,52.6,[196,142,98],0,MAT.PLAIN);wallR(F0(12,41.2,4.5,41.2),40.7,52.6,[196,142,98],0,MAT.PLAIN);flat([[4.5,30],[12,30],[12,41.2],[4.5,41.2]],52.6)}
  // ================================================================ the Tower Tavern: two storeys of square cream tile
  {const q=[[61.05,56.3],[77.2,56.4],[72.2,70.25],[60,66.3]],top=33.7,g=27.1,TC=[206,188,158],GR=[26,92,62],Fs=q.map((p,i)=>F0(...p,...q[(i+1)%4],g,top,1)),N=Fs[2],L=N.L;
    for(const[i,F]of Fs.entries()){const O=i===2?[op(3.2,.9,31.5,32.6),op(6.9,1.6,31.5,32.6),op(9.1,1.5,31.5,32.5),op(11.6,1.3,31.5,32.5)]:i===1?[op(3,1.6,31.5,32.6),op(7,1.6,31.5,32.6),op(11,1.6,31.5,32.6)]:i===3?[op(6,1.7,31.2,32.6)]:[];at(F,F.L/2);bake(true,()=>{set(MAT.STUCCO,TC);wall(F,0,F.L,g-.4,top,O)});for(const o of O){set(MAT.PLAIN,[60,56,52]);jamb(F,o,0,-.12);K.pane(F,o,-.12,3,[54,50,48],{})}
      if(!low&&i!==0){for(let y=g+.1;y<top-.1;y+=.32)for(const[a,z]of O.filter(o=>o.y0<y&&o.y1>y).reduce((A,o)=>{const k=A.pop();return[...A,[k[0],o.a],[o.z,k[1]]]},[[0,F.L]])){set(MAT.PLAIN,[150,134,108]);B.panel(F,a,z,y,y+.014,.006)}for(let s=.16;s<F.L;s+=.32){at(F,s,'hi');set(MAT.PLAIN,[150,134,108]);B.panel(F,s,s+.012,g,31.4,.006);B.panel(F,s,s+.012,32.65,top,.006)}}
      at(F,F.L/2);set(MAT.STUCCO,[214,206,190]);B.box(F,0,F.L,top,top+.14,-.35,.05,'ftb')}
    at(N,6);set(MAT.PLAIN,GR);B.box(N,1,12,30.35,30.5,0,.5,'flrtb');B.box(N,5.6,8.9,30.62,31.22,0,.08,'flrtb');for(const[a,z]of[[1.2,2.2],[3.4,5.2],[6.5,9.0]])B.box(N,a,z,27.5,30.1,0,.04,'flrt');set(MAT.PLAIN,[60,60,64]);B.box(N,5.35,6.3,28.6,29.9,0,.06,'flrt');sign(B,N,5.8,8.7,30.7,31.16,.09,ctx.txt('TOWER TAVERN','sans'),[228,224,200]);
    flat(q,top,[120,116,110]);for(const[i,p]of q.entries())ctx.colliders.push(['w',...P(...p),...P(...q[(i+1)%4])]);ctx.glow.push([...P(66,69),30.2,.8])}
  // ---- paving inside the plot at street level, leaving the sunk yard open; iron gate beside the plinth; plant on the roofs
  {const ring=[[0,-.1],[89.4,-.1],[90.4,26.3],[77.2,56.4],[72.2,70.3],[60,66.5],[58.7,66.6],[53.1,66.4],[36.7,65.85],[3,64.9],[-1.3,64.3]],o=[];for(const[i,p]of ring.entries()){const q=ring[(i+1)%ring.length],n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/6));for(let k=0;k<n;k++)o.push(P(p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n))}
    B.sel(...P(40,60),'hero');set(MAT.YORK,[158,150,140]);B.poly(o,[[P(-1.2,57.5),P(36.6,57.5),P(36.6,64.1),P(-1.2,64.1)]],(x,y)=>ctx.GH(x,y)+.012,1,ctx.triF);
    const g=F0(PW+.1,15.8,PW+.1,3.9);rails(g,0,g.L,27.0,2.1,0,2,[34,34,36],low?.6:.15);
    const box1=(u0,n0,u1,n1,h0,h1,c)=>{const F=F0(u0,n0,u1,n0),G=F0(u1,n0,u1,n1),H=F0(u1,n1,u0,n1),I=F0(u0,n1,u0,n0);for(const f of[F,G,H,I]){at(f,f.L/2);set(MAT.PLAIN,c);B.panel(f,0,f.L,h0,h1)}set(MAT.PLAIN,c.map(v=>v*.9));poly([P(u0,n0),P(u1,n0),P(u1,n1),P(u0,n1)],h1)};
    for(const q of[[8,8.5,16,12.5,49.3,51.2],[22,9,25,12.5,49.3,50.9],[47,8.5,53,13,49.3,51.5],[6,52.5,18,57,56.5,58.7],[23,53,27,56.5,56.5,58.2],[46,53,54,60,57.3,59.6],[61.5,25.5,65,31.5,56.3,58.3],[16,20,30,29,32,34.2],[36,26,52,40,32,36.5]])box1(...q,[142,142,138])}
  // ---- walls that stop a walker
  const c=(...p)=>{for(let i=0;i<p.length-1;i++)ctx.colliders.push(['w',...P(...p[i]),...P(...p[i+1])])};
  c([PW,0],[ST0,0],[ST0,1.75],[T1[1],1.75],[T1[1],10.2],[50.1,10.2],[50.1,11.9],[ME+.3,11.9],[ME+.3,16.5],[EU,16.5],[EU,1.45],[78.9,1.45],[80.7,1.95],[86.4,1.95],[88.6,1.95],[90,31],[81,34],[81,52.3],[66,52.3]);c([PW,0],[PW,15.8],[-1.1,15.8],[-1.3,50.5],[-1.1,57.4]);c([-1.1,57.4],[17,57.4],[17,62.3],[36.7,62.7])}
