// The Pall Mall clubs: the Athenaeum (Decimus Burton, 1830), the Travellers (Charles Barry, 1832) and the Reform (Barry, 1841), side by side
// between Waterloo Place and Carlton Gardens. Street fronts and the Waterloo Place side are measured from matched photographs; the garden
// fronts of the Travellers and the Reform are set out from the survey and from what can be seen of them over the trees.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{glass,sign}from'./facade.js?v=4d62eca2';
import{kit,carve,sh,FIG,HORSE,union,level}from'./lm_clubs_kit.js?v=4d62eca2';
const NUM=[28366,28365,24896];
const CR=[222,208,180],CR2=[205,189,156],PS=[186,178,160],BLUE=[40,70,98],IRON=[24,26,27],WHITE=[236,233,224],LEAD=[118,122,124],STN=[160,152,136],TILE=[138,112,90],SL=[92,98,106];
const inP=(p,[x,y])=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const SITE=[[-681.2,-343.4],[-699.6,-310.3],[-778.9,-353.6],[-779.6,-357.2],[-762,-387.6],[-727.5,-368.9]];
const LV=level([[[-703.7,-314.87],[-777.57,-356.39],-7,94,-3,9,s=>s<40?9.65-.0078*s:9.34],[[-687.32,-343.56],[-703.7,-314.87],-5,40,-2,10,s=>9.97-.0075*s],[[-728.15,-367.57],[-708.1,-356.08],-3,38,-2,6,s=>10.45-.0175*s],[[-777.57,-356.39],[-760.86,-385.96],-2,35,-2,3,s=>9.4+.033*s]]);
export const deck=LV.deck;
export function plan(ctx){const{D,inst}=ctx;LV.plan(D);for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='clubs';
  const P=D.pt;if(P?.tree){const k=P.tree.map(t=>!inP(SITE,t)),f=(a,i)=>k[i];if(D.th)D.th=D.th.filter(f);P.tree=P.tree.filter(f)}
  for(const n of['person','lamp','bench','car','bin','bike'])if(Array.isArray(inst?.[n]))inst[n]=inst[n].filter(o=>{const x=o.x??o[0],y=o.y??o[1];return x==null||!inP(SITE,[x,y])})}
export function build(ctx){const K=kit(ctx,{seed:7}),{B,low,mt,lit,bare}=K,V=carve(K),GH=ctx.GH;B.ao=1;B.sel(-735,-345,'hero');
  athenaeum(ctx,K,V);travellers(ctx,K,V);reform(ctx,K,V)}
const wallFrame=(K,p,q,h0,h1,k0=1,k1=1)=>K.lit(p,q,h0,h1,k0,k1);
// ------------------------------------------------------------------ Athenaeum
function athenaeum(ctx,K,V){const{B,low,mt,lit,bare,big}=K,c=(k=1)=>mt(MAT.STUCCO,sh(CR,k));
  const SE=[-687.32,-343.56],NE=[-703.70,-314.87],NW=[-724.23,-326.53],SW=[-708.59,-355.71],BL=8.2;
  const Fw=lit(SE,NE,BL,28,1,1),Fp=lit(NE,NW,BL,28,1,0),Fk=lit(NW,SW,BL,28,0,0),Fs=lit(SW,SE,BL,28,0,1);
  const WB=[0,1,2,3,4,5,6].map(k=>3.45+4.45*k),PB=[0,1,2,3,4].map(k=>2.8+4.49*k),SB=[0,1,2,3,4].map(k=>3.06+4.5*k);
  const sides=[[Fw,WB,1],[Fp,PB,0],[Fs,SB,0]],P0=9.3,P1=24.1;
  for(const[F,bs,wp]of sides){const L=F.L,H=[],U=[];bs.forEach((s,k)=>{if(wp&&k===3)H.push([s-.85,s+.85,10.6,15.6,0,1]);else H.push([s-.68,s+.68,11.4,14.8]);U.push([s-.62,s+.62,18.2,22.35,0])});
    mt(MAT.RUSTIC,CR);K.face(F,0,L,10.6,16.85,K.holes(H));c();B.panel(F,0,L,BL,10.6,.12);B.q(F,[0,10.6,.12],[L,10.6,.12],[L,10.66,0],[0,10.66,0],[0,1,.3],'t');
    K.face(F,0,L,16.85,24.95,K.holes(U));
    mt(MAT.STUCCO,BLUE);B.panel(F,0,L,24.95,25.95,.02);
    // ground floor windows: architrave, sill, splayed stones
    bs.forEach((s,k)=>{if(wp&&k===3)return;c(.97);K.win(F,s-.68,s+.68,11.4,14.8,{t:'sash',f:WHITE,W:2.2,H:2,D:.26});c(1.03);K.arch(F,s-.68,s+.68,11.1,14.8,.2,.07);B.box(F,s-1,s+1,11.1,11.4,0,.14,'flrt');c();V.fan(F,s-.95,s+.95,15.05,16.75,.85,6,.012)});
    // taenia, short triglyphs and the balcony on its great brackets
    c(1.02);B.mould(F,0,L,[[0,16.8],[.1,16.84],[.1,16.98],[0,17]]);
    const E=wp?[[-1.5,P0],[P1,L+1.5]]:F===Fp?[[-1.5,L]]:[[0,L+1.5]];
    for(const[a,z]of E){const n=Math.max(1,Math.round((Math.min(z,L)-Math.max(a,0))/2.22)),p=(Math.min(z,L)-Math.max(a,0))/n,s0=Math.max(a,0);
      for(let i=0;i<=n;i++){const s=s0+i*p,q=Math.min(L-.3,Math.max(.3,s));if(wp&&((i===n&&a<0)||(i===0&&a>0)))continue;c(.99);V.brack(F,q,.62,17,17.86,.12,1.36);if(i<n&&!low)for(const e of[.5])V.trig(F,[s+p*e],.5,17.16,17.84,0,.05)}
      c(1.02);const A=a<0?-1.5:a,Z=z>L?L+1.5:z;B.box(F,A,Z,17.86,17.98,0,1.42,'flrb',.8);B.box(F,A,Z,17.98,18.16,0,1.5,'flrtb');
      const pa=a<0,pz=z>L;V.iron(F,pa?-.95:a,pz?L+.95:z,18.16,19.15,1.38)}
    // first floor: French windows, eared architrave, hood on carved consoles
    for(const s of bs){c();K.win(F,s-.62,s+.62,18.2,22.35,{t:3,f:WHITE,D:.24});if(!low){mt(MAT.PLAIN,WHITE);B.box(F,s-.055,s+.055,18.2,22.35,-.24,-.16,'flr');for(const y of[19,19.95,20.6,21.75])B.box(F,s-.6,s+.6,y-.02,y+.02,-.24,-.2,'ftb')}c(1.03);K.arch(F,s-.62,s+.62,18.16,22.35,.26,.09);if(!low){B.box(F,s-.62,s+.62,22.63,22.95,0,.04,'f');B.box(F,s-1.24,s-.9,18.16,22.95,0,.04,'fl');B.box(F,s+.9,s+1.24,18.16,22.95,0,.04,'fr')}for(const e of[-1,1]){K.scroll(F,s+e*1.07,.26,21.9,22.95,.16,.36)}c(1.04);K.hood(F,s-1.5,s+1.5,22.93,.46,.52)}
    c(1.03);B.mould(F,0,L,[[0,24.72],[.07,24.76],[.07,24.9],[.02,24.94]]);
    frieze(K,F,L,25.0,wp?0:F===Fp?1:2);
    // main cornice, dentils, flat soffit; balustraded parapet
    c(1.03);B.mould(F,0,L,low?[[.02,25.93],[.3,26.3],[.98,26.33],[.98,26.54],[1.12,26.64],[1.1,26.74],[0,27]]:[[.02,25.93],[.09,25.95],[.09,26.03],[.16,26.05],[.16,26.27],[.3,26.3],[.34,26.38],[.93,26.39],[.93,26.35],[.98,26.35],[.98,26.54],[1.01,26.56],[1.13,26.68],[1.13,26.73],[0,27]]);
    if(!low)K.blocks(F,0,L,.27,.15,26.06,26.24,.16,.3,'fb',.9);else K.blocks(F,0,L,.8,.42,26.0,26.24,.12,.3,'fb',.8);
    const d=.1,T=28.05,m=bs.length;c(.98);B.mould(F,0,L,[[d,27],[d+.04,27],[d+.04,27.2],[d,27.24]]);c();
    let s0=-.1;const bays=bs.map(s=>[s-1.25,s+1.25]);for(const[a,z]of bays){B.panel(F,s0,a,27.2,27.84,d);B.panel(F,a,z,27.2,27.3,d);K.bals(F,a,z,27.3,27.84,d-.16,.1,.3);s0=z;B.q(F,[a,27.3,d],[a,27.3,d-.3],[a,27.84,d-.3],[a,27.84,d],[1,0,0],'s');B.q(F,[z,27.3,d],[z,27.3,d-.3],[z,27.84,d-.3],[z,27.84,d],[-1,0,0],'s')}B.panel(F,s0,L+.1,27.2,27.84,d);
    mt(MAT.STUCCO,STN);B.mould(F,0,L,[[d-.36,27.84],[d+.07,27.84],[d+.09,27.98],[d-.1,28.04],[d-.38,28.02]])}
  c(.93);B.panel(Fk,0,Fk.L,BL,27.9);
  // corner pedestals of the balcony with braziers
  for(const[F,s]of[[Fw,-1.14],[Fw,Fw.L+1.14],[Fp,Fp.L-.35]]){c();B.box(F,s-.36,s+.36,18.16,19.12,.78,1.5,'flrb');B.box(F,s-.42,s+.42,19.12,19.26,.72,1.56);V.tripod(F,s,1.14,19.26,1.15)}
  for(const[F,s]of[[Fs,.3]]){c();B.box(F,s-.3,s+.3,18.16,19.26,.78,1.5)}
  // roof behind the parapet, set-back attic
  const R=[SE,NE,NW,SW],RA=K.inset(R,[3.1,3.1,1.3,3.1]);mt(MAT.LEAD,LEAD);big(()=>K.slab(R,27.15));
  const AF=[[0,WB],[1,PB],[2,null],[3,SB]];for(const[i,bs]of AF){const a=RA[i],z=RA[(i+1)%4],F=lit(a,z,27.1,32.7),G=sides[i===3?2:i]?.[0];c(1);const X=bs?bs.map(s=>{const q=G.at(s,0);return(q[0]-a[0])*F.tx+(q[1]-a[1])*F.ty}).map((s,k)=>Math.min(F.L-1.1,Math.max(1.1,s))):[];B.k=1;
    K.face(F,0,F.L,27.1,32.3,K.holes(X.map(s=>[s-.5,s+.5,29.6,30.95])));for(const s of X){K.win(F,s-.5,s+.5,29.6,30.95,{t:'sash',f:WHITE,W:1.3,D:.2});c(1.03);K.arch(F,s-.5,s+.5,29.45,30.95,.22,.06)}
    c(1.03);B.mould(F,0,F.L,low?[[0,31.95],[.5,32.3],[.55,32.6],[0,32.7]]:[[0,31.95],[.06,31.98],[.06,32.12],[.14,32.14],[.14,32.26],[.46,32.3],[.46,32.5],[.56,32.62],[.56,32.68],[0,32.78]],{});if(!low)K.blocks(F,0,F.L,.3,.16,32.14,32.27,.14,.24,'fb')}
  mt(MAT.LEAD,LEAD);big(()=>K.slab(RA,32.76));
  const t=[(NW[0]-NE[0])/Fp.L,(NW[1]-NE[1])/Fp.L],u=[-Fw.tx,-Fw.ty],at=(s,d)=>[NE[0]+t[0]*s+u[0]*d,NE[1]+t[1]*s+u[1]*d];
  for(const[s,d,L]of[[22.3,6.4,4.6],[22.3,17,4.6],[22.4,27.5,3.2]]){const q=at(s,d);K.stack(...q,Fw.tx,Fw.ty,L,1.5,27,35.2,sh(CR,.95),5)}
  // flagpole
  {const q=Fw.at(16.8,-4.4);mt(MAT.PLAIN,[226,226,222]);B.bake=false;B.lathe(q[0],q[1],[[.11,32.7],[.07,40.6],[.13,40.7],[0,40.9]],low?5:8);union(K,q[0],q[1],38.3,3.1,1.7,[.5,-.86],.9)}
  // ---- porch
  const pc=16.77,D=3.39,a=P0-.14,z=pc*2-a,f=D+.47;c();
  // floor, steps and plinths
  mt(MAT.ASHLAR,STN);B.box(Fw,a,z,BL,10.55,0,D-.62,'flrt');const ST=[[-6.05-1.6,-5.5],[-2.75,-1.6],[1.6,2.75],[5.5,7.65]];for(const[l,r]of ST)B.box(Fw,pc+l,pc+r,BL,10.6,D-.7,D+.62,'flrt');
  for(const[l,r]of[[-5.5,-2.75],[-1.6,1.6],[2.75,5.5]])for(let i=0;i<5;i++)B.box(Fw,pc+l,pc+r,BL,10.55-.19*i-.02,D-.7,D-.35+i*.24,'ft');
  // side walls with their window openings
  for(const s of[a,z]){const g=s===a?1:-1,A=Fw.at(s,g>0?0:f-.02),Z=Fw.at(s,g>0?f-.02:0);const G=g>0?bare(Fw.at(s,0),Fw.at(s,f-.02)):bare(Fw.at(s,f-.02),Fw.at(s,0)),l=G.L,o=[.95,1.95];G.R=null;const W=g>0?o:[l-o[1],l-o[0]];
    c();K.face(G,0,l,10.6,16.27,[[W[0],W[1],11.5,14.7,0,1]]);B.box(G,0,l,BL,10.6,0,.1,'flrt');const I=g>0?bare(Fw.at(s+.5,f-.5),Fw.at(s+.5,0)):bare(Fw.at(s-.5,0),Fw.at(s-.5,f-.5)),li=I.L,w2=g>0?[li-o[1],li-o[0]]:[o[0],o[1]];K.face(I,0,li,10.6,16.27,[[w2[0],w2[1],11.5,14.7,0,1]]);K.line(G,W[0],W[1],11.5,14.7,0,.5);c(1.03);K.arch(G,W[0],W[1],11.3,14.7,.16,.06)}
  c(1.02);for(const e of[-1,1]){const s=pc+e*7.13;B.box(Fw,s-.42,s+.42,10.6,16.27,D-.45,D+.42,'flrb');B.mould(Fw,s-.44,s+.44,[[D+.42,15.5],[D+.46,15.52],[D+.46,15.6],[D+.42,15.62],[D+.42,15.95],[D+.52,16.05],[D+.56,16.27]],{m0:1,m1:1})}
  for(const e of[-6.05,-2.7,-1.65,1.65,2.7,6.05]){const s=pc+e;K.shaft(Fw,s,D,.46,.37,10.6,15.72,18);K.lathe(Fw,s,D,low?[[.38,15.7],[.55,16.02],[.55,16.06]]:[[.37,15.72],[.4,15.74],[.37,15.77],[.37,15.84],[.4,15.86],[.4,15.9],[.5,16.0],[.55,16.07]],low?10:18);B.box(Fw,s-.56,s+.56,16.06,16.27,D-.56,D+.56,'flrb')}
  // entablature on three sides, ceiling, deck, parapet
  big(()=>{const PF=[bare(Fw.at(a,0),Fw.at(a,f),0,1),bare(Fw.at(a,f),Fw.at(z,f),1,1),bare(Fw.at(z,f),Fw.at(z,0),1,0)];PF.forEach((G,i)=>{const L=G.L;c(1);B.panel(G,0,L,16.27,17.45,0);c(1.02);B.mould(G,0,L,[[0,16.72],[.07,16.74],[.07,16.84],[0,16.86]]);V.trig(G,i===1?Array.from({length:11},(_,k)=>L/2+(k-5)*(L-.6)/10):[.9,1.95,3.0].map(v=>i?v:L-v),.44,16.92,17.44,0,.06);
      B.mould(G,0,L,low?[[0,17.44],[.34,17.56],[.44,17.9],[0,17.98]]:[[0,17.44],[.06,17.46],[.06,17.54],[.34,17.58],[.34,17.76],[.38,17.78],[.46,17.9],[.46,17.94],[0,17.99]]);if(!low)K.blocks(G,0,L,.52,.36,17.52,17.58,.06,.32,'fb');
      const X=i===1?[[1.55,4.55],[L/2+1.55+1.2,L-1.55]]:[i?[.6,L-.9]:[.9,L-.6]],d=-.12;if(i===1)X[0]=[1.55,L/2-2.75];let s0=0;c();for(const[p,q]of X){B.box(G,s0,p,17.98,18.86,d-.3,d,'fb');B.box(G,p,q,17.98,18.1,d-.3,d,'fbt');K.bals(G,p,q,18.1,18.86,d-.15,.1,.3);s0=q}B.box(G,s0,L,17.98,18.86,d-.3,d,'fb');
      mt(MAT.STUCCO,STN);B.mould(G,0,L,[[d-.38,18.86],[d+.06,18.86],[d+.08,18.97],[d-.38,19.03]]);B.mould(G,0,L,[[d+.06,18.86],[d-.38,18.86]]);
      if(i===1){mt(MAT.PLAIN,[120,96,44]);for(const s of[.9,L/2-2.1,L/2+2.1,L-.9])V.wreath(G,s,18.42,.24,d)}})});
  c(.9);big(()=>{const C=[Fw.at(a,0),Fw.at(z,0),Fw.at(z,f),Fw.at(a,f)].map(q=>[q[0],q[1]]).reverse();B.poly(C,[],16.27,-1,ctx.triF,{ao:.6});mt(MAT.STUCCO,STN);B.poly(C,[],18,1,ctx.triF)});
  for(const s of[a+.75,z-.75])V.tripod(Fw,s,f-.42,19.05,1.1);
  // the door, its side windows and lanterns, deep in the porch
  {const s=WB[3];c();K.line(Fw,s-.85,s+.85,10.6,15.6,0,.35);mt(MAT.PLAIN,[98,58,30]);B.box(Fw,s-.85,s+.85,10.6,15.6,-.4,-.35,'f',.8);if(!low)for(const e of[-1,1]){B.box(Fw,s+e*.43-.34,s+e*.43+.34,10.75,11.9,-.35,-.31,'flrt');glass(B,Fw,s+e*.43-.3,s+e*.43+.3,12.1,15.3,-.33,1,3,[98,58,30]);B.box(Fw,s+e*.05-.03,s+e*.05+.03,10.6,15.6,-.35,-.29,'flr')}c(1.03);K.arch(Fw,s-.85,s+.85,10.6,15.6,.3,.1);ctx.glow?.push([...Fw.at(s,1.6).slice(0,2),14.6,1]);
    for(const e of[-1.75,1.75]){mt(MAT.PLAIN,IRON);B.box(Fw,s+e-.03,s+e+.03,13.9,14.0,0,.4);mt(MAT.PLAIN,[226,214,180]);B.emis=60;B.box(Fw,s+e-.13,s+e+.13,13.3,13.8,.25,.5);B.emis=0;mt(MAT.PLAIN,IRON);const q=Fw.at(s+e,.375);B.lathe(q[0],q[1],[[.2,13.8],[.05,14.05],[0,14.2]],4)}}
  // the goddess stands on a plinth over the middle of the porch
  {mt(MAT.STUCCO,CR);B.bake=true;B.box(Fw,pc-1.1,pc+1.1,18.9,19.45,f-1.5,f-.1,'flrt');B.box(Fw,pc-.62,pc+.55,19.45,20,f-1.35,f-.25,'flrt');B.bake=false;const q=Fw.at(pc,f-.8);ctx.statues.push({k:'pallas',fig:1,x:q[0],y:q[1],h:19.98,hd:Math.atan2(Fw.nx,Fw.ny)*180/Math.PI,s:1.55,look:[[.66,.42,.085,.34],[.20,.105,.015,.45],0,170]})}
  // area walls: dwarf stone with round-headed posts
  const dw=(p,q,n)=>{const F=bare(p,q),g=(LV.deck(...p,()=>0)||9.8)*.5+(LV.deck(...q,()=>0)||9.8)*.5;mt(MAT.ASHLAR,STN);B.box(F,0,F.L,g-1,g+.86,-.3,0,'flrt');B.box(F,0,F.L,g+.86,g+.99,-.35,.05);const m=Math.max(1,Math.round(F.L/n));for(let i=0;i<=m;i++){const s=i/m*F.L;mt(MAT.ASHLAR,sh(STN,1.06));B.box(F,s-.2,s+.2,g-1,g+1.02,-.37,.08,'flr');const k=low?3:7,r=.2;for(let j=0;j<k;j++){const t0=Math.PI*j/k,t1=Math.PI*(j+1)/k,A=[s-Math.cos(t0)*r,g+1.02+Math.sin(t0)*r],Z=[s-Math.cos(t1)*r,g+1.02+Math.sin(t1)*r];B.q(F,[...A,.08],[...Z,.08],[...Z,-.37],[...A,-.37],[-Math.cos((t0+t1)/2),Math.sin((t0+t1)/2),0],'t');B.q(F,[s,g+1.02,.08],[s,g+1.02,.08],[...Z,.08],[...A,.08],[0,0,1]);B.q(F,[s,g+1.02,-.37],[s,g+1.02,-.37],[...Z,-.37],[...A,-.37],[0,0,-1])}}ctx.colliders.push(['w',...p,...q])};
  const A=(s,d)=>Fw.at(s,d).slice(0,2);dw(A(-.3,4.5),A(P0-.3,4.5),3.3);dw(A(P1+.35,4.5),A(Fw.L+2.6,4.5),3.3);{const a0=A(Fw.L+2.6,4.5),b=Fp.at(22.6,2.55).slice(0,2);dw(Fp.at(-4.3,2.55).slice(0,2),b,2.5)}
  for(const[p,q]of[[SW,SE],[SE,Fw.at(a,0)],[Fw.at(a,0),Fw.at(a,f)],[Fw.at(z,0),Fw.at(z,f)],[Fw.at(z,0),NE],[NE,NW]])ctx.colliders.push(['w',p[0],p[1],q[0],q[1]]);
  for(const e of[-7.1,-6.05,-2.7,-1.65,1.65,2.7,6.05,7.1]){const q=Fw.at(pc+e,D);ctx.colliders.push([q[0],q[1],.5])}
  // recessed strip towards the Travellers
  {const F=bare(Fp.at(Fp.L,-.95),Fp.at(Fp.L+1.2,-.95));c(.97);B.panel(F,0,F.L,BL,25.2);B.mould(F,0,F.L,[[0,24.9],[.2,25],[.2,25.2],[0,25.3]]);mt(MAT.LEAD,LEAD);K.slab([Fp.at(Fp.L,-.95),Fp.at(Fp.L,-12),Fp.at(Fp.L+1.2,-12),Fp.at(Fp.L+1.2,-.95)].map(q=>[q[0],q[1]]),25.25)}}
// procession after the Parthenon: horsemen to the street, walkers and seated gods to the square
function frieze(K,F,L,y,kind){const{B,low,mt}=K,C=[250,244,230],H=.95;let s=.3,i=0;const r=j=>((j*7919+kind*131+j*j*17)%97)/97;B.bake=false;while(s<L-.25){const t=r(i),k=H*(.94+.06*r(i+50));mt(MAT.STUCCO,sh(C,.96+.05*r(i+9)));
    const mid=kind===0&&Math.abs(s-L/2)<5.2,ride=kind===1||(kind===2&&s<L*.72),m=kind===1?-1:kind===2?1:s<L/2?1:-1;if(ride){K.carved(F,s+.32,y,H*1.0,HORSE[i%2],.02,m,1.15);if(i%4===3){K.carved(F,s+.62,y,k,FIG[1],.03,m,1.3);s+=.3}s+=low?.72:.62}else if(mid&&t>.35){K.carved(F,s,y,k,FIG[4],.02,-m,1.3);s+=.46}else{K.carved(F,s,y,k,FIG[t<.28?0:t<.55?1:t<.78?2:3],.02,t>.9?-m:m,1.38);s+=low?.38:.3+.07*t}i++}}
// ------------------------------------------------------------------ Travellers
function travellers(ctx,K,V){const{B,low,mt,lit,bare,big}=K,c=(k=1)=>mt(MAT.STUCCO,sh(CR2,k)),BL=8.2;
  const o=(p,q,a,z,d)=>{const F=new Frame([p,q]),x=F.at(a,d),y=F.at(z,d);return[[x[0],x[1]],[y[0],y[1]]]};
  const[NE,NW]=o([-724.85,-326.88],[-744.85,-338.01],.45,22.6,.3),[SW,SE]=o([-728.15,-367.57],[-708.1,-356.08],.35,22.75,.1);
  const Fn=lit(NE,NW,BL,26,1,1),Fg=lit(SW,SE,BL,26,1,1),Fe=lit(SE,NE,BL,26,1,1),Fw=lit(NW,SW,BL,26,1,1),L=Fn.L;
  const X=[3.05,6.95,10.85,14.75,18.75],GX=X.slice(0,4),S1=17.35,DX=18.85;
  // street front
  {const F=Fn,H=[],U=[];for(const s of GX)H.push([s-.65,s+.65,12.5,15]);H.push([DX-.68,DX+.68,10.6,15,0,1]);for(const s of X)U.push([s-.625,s+.625,19.3,22]);c();K.face(F,0,L,BL,S1,K.holes(H));K.face(F,0,L,S1,24.3,K.holes(U));
    mt(MAT.STUCCO,sh(CR2,.97));B.box(F,0,L,BL,11.05,0,.1,'flrt');
    GX.forEach((s,i)=>{c();K.win(F,s-.65,s+.65,12.5,15,{t:'sash',f:WHITE,W:2.2,H:2,D:.26});c(1.03);K.arch(F,s-.65,s+.65,12.5,15,.24,.1);B.box(F,s-.92,s+.92,15.28,15.84,0,.05,'flr');K.hood(F,s-1.42,s+1.42,15.84,.42,.52);mt(MAT.LEAD,[64,66,66]);B.box(F,s-1.44,s+1.44,16.27,16.33,0,.55,'flrt');
      // sill on scrolls, window boxes in flower
      c(1.02);B.box(F,s-1.25,s+1.25,12.22,12.42,0,.42,'flrtb');for(const e of[-.98,.98])K.scroll(F,s+e,.24,11.6,12.22,.14,.34);B.box(F,s-.7,s+.7,11.35,12.05,0,.05,'flrt');mt(MAT.PLAIN,[44,46,44]);B.bake=false;B.box(F,s-1.1,s+1.1,12.42,12.62,.05,.42,'flrt');for(let k=0;k<(low?6:26);k++){const u=(k*37%100)/100,v=(k*61%100)/100;mt(MAT.PLAIN,k%2?[58,78,42]:k%4?[150,44,50]:[186,92,104]);const w=low?.5:.2;V.boss(F,s-1.1+u*2.2,12.5+v*.3,w,w*.9,.16,.34-v*.1)}});
    // door with its bracketed hood
    c();K.line(F,DX-.68,DX+.68,10.6,15,0,.4);mt(MAT.PLAIN,[40,34,30]);B.box(F,DX-.68,DX+.68,10.6,14,-.45,-.4,'f',.8);glass(B,F,DX-.66,DX+.66,14.05,14.95,-.4,0,3,[60,52,44]);if(!low)for(const e of[-.33,.33])for(const[p,q]of[[10.75,11.6],[11.75,12.9],[13.05,13.9]])B.box(F,DX+e-.25,DX+e+.25,p,q,-.4,-.36,'flrtb');c(1.03);K.arch(F,DX-.68,DX+.68,10.6,15,.3,.1);B.box(F,DX-.98,DX+.98,15.3,15.9,0,.06,'flr');for(const e of[-1.13,1.13])K.scroll(F,DX+e,.28,14.9,15.95,.24,.5);K.hood(F,DX-1.5,DX+1.5,15.95,.5,.72);
    // steps and globe lanterns
    mt(MAT.ASHLAR,STN);for(let i=0;i<6;i++)B.box(F,DX-.9,DX+.9,BL,10.55-.18*i,0,.5+.29*i,'flrt');
    X.forEach(s=>aed(F,s));cart(F)}
  function aed(F,s){c();K.win(F,s-.625,s+.625,19.3,22,{t:'sash',f:WHITE,W:2.2,H:2,D:.26});c(1.03);B.box(F,s-1.12,s-.74,18.28,19.18,0,.16,'flr');B.box(F,s+.74,s+1.12,18.28,19.18,0,.16,'flr');B.box(F,s-1.14,s+1.14,19.16,19.3,0,.2,'flrtb');c(.72);B.box(F,s-.74,s+.74,18.28,19.16,0,.015,'f');c(1.03);K.balf(F,s-.74,s+.74,18.34,19.14,.03,.085,.25);
    for(const e of[-.92,.92]){B.box(F,s+e-.15,s+e+.15,19.3,22.45,0,.11,'flr');if(!low){for(const u of[-.08,0,.08]){const k=B.c;c(.74);B.q(F,[s+e+u-.017,19.55,.113],[s+e+u+.017,19.55,.113],[s+e+u+.017,22,.113],[s+e+u-.017,22,.113],[0,0,1]);B.c=k}B.box(F,s+e-.19,s+e+.19,19.3,19.45,0,.15,'flrt');for(const[u,y,w]of[[-.1,22.12,.13],[.1,22.12,.13],[0,22.14,.13],[-.13,22.32,.15],[.13,22.32,.15]])V.boss(F,s+e+u,y,w,.2,.1,.1)}B.box(F,s+e-.22,s+e+.22,22.42,22.5,0,.2,'flrb')}
    if(!low){B.box(F,s-.77,s-.625,19.3,22.15,0,.05,'flr');B.box(F,s+.625,s+.77,19.3,22.15,0,.05,'flr');B.box(F,s-.77,s+.77,22,22.15,0,.05,'fb')}B.box(F,s-1.12,s+1.12,22.5,22.78,0,.13,'flrb');K.ped(F,s-1.48,s+1.48,22.78,.42,.72,.5,{dent:.13})}
  function cart(F){const l=F.L;c(1.02);B.mould(F,0,l,low?[[0,17.3],[.14,17.5],[.3,18.1],[.3,18.26],[0,18.3]]:[[0,17.3],[.08,17.32],[.08,17.42],[.05,17.44],[.05,17.86],[.1,17.88],[.1,17.96],[.26,18.0],[.26,18.14],[.32,18.24],[.32,18.28],[0,18.32]]);if(!low){const n=Math.round(l/.3);for(let i=0;i<n;i++)V.boss(F,(i+.5)*l/n,17.65,.2,.24,.05,.05)}
    c(1.02);K.quoin(F,0,-1,11.05,17.3,17,.62,.95,.08);K.quoin(F,l,1,11.05,17.3,17,.62,.95,.08);K.quoin(F,0,-1,18.3,24.3,16,.62,.95,.08);K.quoin(F,l,1,18.3,24.3,16,.62,.95,.08);main(F)}
  function main(F){const l=F.L;c(1.02);B.mould(F,0,l,low?[[0,24.25],[.06,24.3],[.06,24.78],[.3,25.05],[.95,25.3],[1,25.6],[1.1,25.78],[0,25.9]]:[[0,24.25],[.08,24.28],[.08,24.36],[.04,24.38],[.04,24.76],[.12,24.8],[.12,24.86],[.2,24.88],[.2,25.06],[.3,25.1],[.34,25.18],[.34,25.38],[.98,25.4],[.98,25.58],[1.02,25.6],[1.14,25.74],[1.14,25.8],[0,25.92]]);if(!low){K.blocks(F,0,l,.24,.13,24.88,25.05,.2,.29,'fb');const n=Math.round(l/.34);for(let i=0;i<n;i++)V.boss(F,(i+.5)*l/n,24.57,.22,.26,.05,.04)}K.blocks(F,0,l,low?1.1:.55,low?.42:.22,25.16,25.38,.34,.9,low?'fb':'flrb')}
  // garden front: five round-headed windows, the middle three together, over a rusticated ground floor
  {const F=Fg,l=F.L,m=l/2,G=[m-7.75,m-2.6,m,m+2.6,m+7.75],H=[],U=[];for(const s of G){H.push([s-.6,s+.6,11.6,15.2]);U.push([s-.68,s+.68,19.2,22.9,.68])}mt(MAT.RUSTIC,CR2);K.face(F,0,l,BL,17.3,K.holes(H));c();K.face(F,0,l,17.3,24.3,K.holes(U));
    for(const s of G){c();K.win(F,s-.6,s+.6,11.6,15.2,{t:'sash',f:WHITE,W:2.2,H:2,D:.3});c(1.02);K.arch(F,s-.6,s+.6,11.4,15.2,.2,.08);K.win(F,s-.68,s+.68,19.2,22.9,{t:1,f:WHITE,D:.32,r:.68});c(1.03);for(const e of[-.84,.84]){B.box(F,s+e-.15,s+e+.15,19,22.1,0,.1,'flr');B.box(F,s+e-.2,s+e+.2,22.05,22.26,0,.18)}const n=low?5:10;for(let i=0;i<n;i++){const a=Math.PI*(1-i/n),b=Math.PI*(1-(i+1)/n),p=(t,r)=>[s+Math.cos(t)*r,22.24+Math.sin(t)*r];B.q(F,[...p(a,.68),.1],[...p(b,.68),.1],[...p(b,.95),.13],[...p(a,.95),.13],[0,0,1]);B.q(F,[...p(a,.95),.13],[...p(b,.95),.13],[...p(b,.95),0],[...p(a,.95),0],[Math.cos((a+b)/2),Math.sin((a+b)/2),0],'t')}}
    for(const s of G){V.fan(F,s-.62,s+.62,15.5,17.1,.6,4,.012);if(!low){c(.98);for(let k=0;k<7;k++){const a=Math.PI*(k+.5)/7;K.limb(F,[s,22.3],[s+Math.cos(a)*.58,22.3+Math.sin(a)*.58],.03,.1,-.2,.08)}}c(.98);B.box(F,s-.68,s+.68,22.16,22.3,-.3,-.12,'fb')}
    c(1.02);B.mould(F,0,l,[[0,17.3],[.14,17.4],[.14,17.56],[0,17.6]]);B.mould(F,0,l,[[0,18.1],[.16,18.2],[.16,18.32],[0,18.36]]);
    for(const[a,z]of[[G[0]-1.2,G[0]+1.2],[G[1]-1.25,G[3]+1.25],[G[4]-1.2,G[4]+1.2]]){c(1.02);B.box(F,a,z,18.14,18.4,0,1,'flrtb');const n=Math.round((z-a)/.6);for(let i=0;i<=n;i++)K.scroll(F,a+.13+i*(z-a-.26)/n,.2,17.5,18.14,.3,.9);const k=Math.round((z-a)/2.45);for(let i=0;i<=k;i++)B.box(F,i?i===k?z-.24:a+i*(z-a)/k-.12:a,i?i===k?z:a+i*(z-a)/k+.12:.24+a,18.4,19.1,.7,.98,'flrb');for(let i=0;i<k;i++)K.bals(F,a+.24+i*(z-a)/k,a-.1+(i+1)*(z-a)/k,18.46,19.1,.84,.07,.22);B.box(F,a-.04,z+.04,19.1,19.24,.64,1.04)}
    mt(MAT.ASHLAR,STN);B.box(F,0,l,8,10.1,1.9,2.3,'flrt');for(let i=0;i<8;i++){const a=i*l/8;B.box(F,a,a+.5,10.1,10.9,1.9,2.3,'flr');K.bals(F,a+.5,a+l/8,10.1,10.9,2.1,.1,.3)}B.box(F,0,l,10.9,11.06,1.85,2.38);
    K.quoin(F,0,-1,18.3,24.3,16,.62,.95,.08);K.quoin(F,l,1,18.3,24.3,16,.62,.95,.08);main(F)}
  c(.95);B.panel(Fe,0,Fe.L,BL,25.9);B.panel(Fw,0,Fw.L,BL,25.9);for(const F of[Fe,Fw]){c(1);B.mould(F,0,F.L,[[0,24.8],[.9,25.4],[1.14,25.74],[0,25.92]])}
  // pantiled roof round the court, the later storey within, stacks and the smoking-room tower on the garden side
  const R=[SW,SE,NE,NW],E=K.inset(R,-1.05);const J=K.hip(E,25.82,28.1,5.2,MAT.SLATE,TILE,MAT.LEAD,LEAD);if(!low)for(let i=0;i<4;i++){const F=bare(E[i],E[(i+1)%4]),n=Math.round(F.L/.5);mt(MAT.STUCCO,sh(CR2,.85));for(let k=0;k<n;k++)B.box(F,(k+.3)*F.L/n,(k+.7)*F.L/n,25.84,26.06,-.12,0,'flrtb')}
  const I=K.inset(J,.6);for(let i=0;i<4;i++){const F=lit(I[i],I[(i+1)%4],28,29.7,1,1);c(.95);B.panel(F,0,F.L,28,29.5);B.mould(F,0,F.L,[[0,29.3],[.14,29.36],[.14,29.54],[0,29.6]]);const n=Math.floor(F.L/2.6);for(let k=0;k<n;k++){const s=(k+.5)*F.L/n;K.win(F,s-.5,s+.5,28.4,29.2,{t:'sash',f:WHITE,W:1.2,D:low?0:.0})}}mt(MAT.LEAD,LEAD);big(()=>K.slab(I,29.55));
  {const q=Fg.at(L*.5,-7.2),T=[[-2.1,-2],[2.1,-2],[2.1,2],[-2.1,2]].map(([u,v])=>[q[0]+Fg.tx*u-Fg.nx*v,q[1]+Fg.ty*u-Fg.ny*v]);for(let i=0;i<4;i++){const F=lit(T[i],T[(i+1)%4],27.5,33.4,1,1),l=F.L;c(.98);K.face(F,0,l,27.5,32.9,K.holes([-1.1,0,1.1].map(e=>[l/2+e-.34,l/2+e+.34,30.5,32.1,.34])));for(const e of[-1.1,0,1.1]){K.win(F,l/2+e-.34,l/2+e+.34,30.5,32.1,{t:1,f:WHITE,D:.2,r:.34});c(.98)}B.mould(F,0,l,[[0,32.55],[.1,32.6],[.45,32.8],[.5,33],[0,33.1]]);B.box(F,0,l,30.2,30.36,0,.1,'flrt')}K.hip(K.inset(T,-.45),33,33.9,1.9,MAT.SLATE,TILE)}
  for(const[F,s]of[[Fe,6],[Fe,19],[Fw,8],[Fw,20]]){const q=F.at(s,-1.6);K.stack(q[0],q[1],F.tx,F.ty,3.2,1.1,26,31.8,sh(CR2,.95),4)}
  // street wall with balusters and lamp standards
  streetWall(ctx,K,Fn,-.4,L+.3,2.05,{g:9.2,y0:10.0,y1:10.86,top:11.02,gap:[DX-.95,DX+.95],lamps:[-.1,1.1,4.9,8.9,12.8,16.8],globes:[DX-1.35,DX+1.35],c:STN,LH:2.6});
  {const q=Fn.at(10.85,.3),B0=K.B;mt(MAT.PLAIN,[222,220,214]);B.bake=false;const r=Fn.at(10.85,2.6);pole(K,[q[0],q[1],18.5],[r[0],r[1],22.6])}
  for(const[p,q]of[[NE,NW],[SW,SE]])ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])}
function pole(K,a,b){const{B,low}=K,d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d),h=Math.hypot(d[0],d[1])||1,u=[-d[1]/h,d[0]/h,0],w=[u[1]*d[2]/l,-u[0]*d[2]/l,(u[0]*d[1]-u[1]*d[0])/l],n=low?3:6;for(let i=0;i<n;i++){const P=[];for(const[t,r,j]of[[a,.06,i],[a,.06,i+1],[b,.035,i+1],[b,.035,i]]){const g=j/n*Math.PI*2,c=Math.cos(g),s=Math.sin(g),m=[u[0]*c+w[0]*s,u[1]*c+w[1]*s,w[2]*s];P.push(B.v(t[0]+m[0]*r,t[1]+m[1]*r,t[2]+m[2]*r,...m,0,0,1/2048,1/2048,1))}B.tri(P[0],P[1],P[2]);B.tri(P[0],P[2],P[3])}}
// stone wall on the pavement line with balustrade panels, iron lamps on the piers, steps through it at o.gap
function streetWall(ctx,K,F,a,z,d,o){const{B,low,mt}=K,S=(k=1)=>mt(MAT.ASHLAR,sh(o.c,k)),R=o.gap?[[a,o.gap[0]],[o.gap[1],z]]:[[a,z]],W=.42;
  for(const[p,q]of R){const P=[p+.3,...o.lamps.filter(s=>s>p+.9&&s<q-.9),q-.3],g=o.g-1;B.bake=true;S(.97);B.box(F,p,q,g,o.y0-.16,d-W,d,'flr');S(1.02);B.box(F,p,q,o.y0-.16,o.y0,d-W-.05,d+.06);B.box(F,p,q,o.y1,o.top,d-W-.06,d+.08);B.bake=false;for(const s of P){S();B.box(F,s-.34,s+.34,g,o.y1,d-W-.03,d+.07,'flrb')}for(let i=0;i<P.length-1;i++){S(1.03);K.bals(F,P[i]+.34,P[i+1]-.34,o.y0,o.y1,d-W/2,.12,.4)}const u=F.at(p,d),v=F.at(q,d);ctx.colliders.push(['w',u[0],u[1],v[0],v[1]])}
  for(const s of o.lamps){const q=F.at(s,d-W/2);K.lamp(q[0],q[1],o.top,o.LH,{b:o.LB??.92})}for(const s of o.globes||[]){const q=F.at(s,d-W/2);K.lamp(q[0],q[1],o.top,o.LH*.98,{lantern:1,b:.8})}}
// ------------------------------------------------------------------ Reform
function reform(ctx,K,V){const{B,low,mt,lit,bare,big}=K,c=(k=1)=>mt(MAT.ASHLAR,sh(PS,k)),BL=8.2;
  const FR=new Frame([[-744.85,-338.01],[-777.57,-356.39]]),p=(F,s,d=0)=>F.at(s,d).slice(0,2),NE=p(FR,3.34),NW=[-777.57,-356.39],SW=[-760.86,-385.96],FS=new Frame([SW,[-728.15,-367.57]]),SE=p(FS,34.16);
  const Fn=lit(NE,NW,BL,28.4,1,1),Fw=lit(NW,SW,BL,28.4,1,1),Fg=lit(SW,SE,BL,28.4,1,1),Fe=lit(SE,NE,BL,28.4,1,1);
  const N=[0,1,2,3,4,5,6,7,8].map(k=>17.16+(k-4)*3.62),W=[3,6.4,10.7,13.95,17,20.05,23.3,27.6,31],C=28.15;
  const side=(F,X,o={})=>{const L=F.L,H=[],U=[],A=[];X.forEach((s,i)=>{if(i===o.door)H.push([s-.95,s+.95,11.1,15.8,0,1]);else H.push([s-.625,s+.625,12.85,15.4]);U.push([s-.6,s+.6,19.4,22]);A.push([s-.6,s+.6,25.68,27.2])});
    c();K.face(F,0,L,BL,18,K.holes(H));K.face(F,0,L,18,C,K.holes([...U,...A]));
    // dado under the ground-floor windows, sill course
    c(.98);if(o.door==null)B.box(F,0,L,BL,11.5,0,.16,'flrt');else for(const[a,z]of[[0,X[o.door]-1.55],[X[o.door]+1.55,L]])B.box(F,a,z,BL,11.5,0,.16,'flrt');c(1.02);const seg=o.door==null?[[0,L,{m0:1,m1:1}]]:[[0,X[o.door]-1.5,{m0:1,m1:0}],[X[o.door]+1.5,L,{m0:0,m1:1}]];for(const[a,z,m]of seg)B.mould(F,a,z,low?[[0,12.5],[.2,12.62],[.26,12.82],[0,12.86]]:[[0,12.5],[.06,12.53],[.08,12.6],[.2,12.63],[.2,12.74],[.25,12.8],[.25,12.83],[0,12.87]],m);
    X.forEach((s,i)=>{if(i!==o.door){K.win(F,s-.625,s+.625,12.87,15.4,{t:'sash',f:[38,46,40],W:1,H:1.5,D:.3});c(1.03);K.arch(F,s-.625,s+.625,12.87,15.4,.22,.09);for(const e of[-.98,.98]){K.scroll(F,s+e,.2,15.05,15.78,.1,.3);K.scroll(F,s+e*1.0,.26,11.62,12.5,.12,.2)}if(!low){B.box(F,s-.66,s+.66,11.72,12.4,0,.04,'flrtb');const g=s+1.81;if(g<L-1)B.box(F,g-.55,g+.55,11.72,12.4,0,.04,'flrtb')}K.hood(F,s-1.28,s+1.28,15.78,.42,.5);if(!low)K.blocks(F,s-1.15,s+1.15,.17,.1,15.86,15.95,.2,.32,'fb')}
      else door(F,s);
      // first floor: balconette, half columns, pediment
      const top=!!o.seg?.includes(i);K.win(F,s-.6,s+.6,19.4,22,{t:'sash',f:[38,46,40],W:1,H:1.5,D:.3});c(1.03);K.arch(F,s-.6,s+.6,19.4,22,.13,.05);B.box(F,s-1.28,s+1.28,18.17,18.45,0,.62,'flrtb');for(const e of[-.95,.95])K.scroll(F,s+e,.26,17.52,18.17,.28,.5);for(const e of[-.98,.98])B.box(F,s+e-.24,s+e+.24,18.45,19.24,.06,.46,'flr');B.box(F,s-1.26,s+1.26,19.22,19.4,0,.52,'flrtb');K.bals(F,s-.72,s+.72,18.45,19.22,.34,.075,.22);
      for(const e of[-.9,.9]){if(low)B.box(F,s+e-.13,s+e+.13,19.4,22.3,0,.2,'flr');else{K.lathe(F,s+e,.1,[[.19,19.4],[.19,19.5],[.15,19.57],[.13,19.67],[.11,21.95],[.13,21.98],[.11,22.02]],6,{a0:Math.atan2(F.ny,F.nx)-1.7,a1:Math.atan2(F.ny,F.nx)+1.7});B.box(F,s+e-.15,s+e+.15,22.02,22.2,0,.26,'flrb');for(const g of[-1,1])V.boss(F,s+e+g*.13,22.1,.15,.17,.07,.24)}B.box(F,s+e-.19,s+e+.19,22.2,22.28,0,.3,'flrb')}
      B.box(F,s-1.1,s+1.1,22.28,22.5,0,.2,'flrb');K.ped(F,s-1.4,s+1.4,22.5,.4,top?.55:.62,.52,{dent:.13,seg:top});
      // attic
      K.win(F,s-.6,s+.6,25.68,27.2,{t:'sash',f:[38,46,40],W:1,H:1.5,D:.26});c(1.03);K.arch(F,s-.6,s+.6,25.68,27.2,.26,.07)});
    // bands
    c(1.01);V.key(F,0,L,17.89,18.11,.02);B.mould(F,0,L,[[0,17.78],[.06,17.8],[.06,17.86],[0,17.88]]);B.mould(F,0,L,low?[[0,18.11],[.2,18.22],[.26,18.4],[0,18.46]]:[[0,18.11],[.06,18.13],[.1,18.19],[.2,18.21],[.2,18.31],[.27,18.38],[.27,18.42],[0,18.46]]);B.mould(F,0,L,[[0,19.19],[.12,19.22],[.12,19.34],[0,19.38]]);
    B.mould(F,0,L,low?[[0,25.05],[.14,25.2],[.14,25.34],[0,25.4]]:[[0,24.98],[.07,25],[.07,25.1],[.16,25.16],[.16,25.28],[0,25.32]]);B.mould(F,0,L,[[0,25.5],[.1,25.54],[.1,25.64],[0,25.68]]);
    K.quoin(F,0,-1,11.5,17.78,15,.68,1.02,.07);K.quoin(F,L,1,11.5,17.78,15,.68,1.02,.07);K.quoin(F,0,-1,19.56,24.98,13,.68,1.02,.07);K.quoin(F,L,1,19.56,24.98,13,.68,1.02,.07);K.quoin(F,0,-1,25.7,27.45,4,.68,1.02,.07);K.quoin(F,L,1,25.7,27.45,4,.68,1.02,.07);
    // carved frieze and great cornice
    c(1.02);B.mould(F,0,L,[[0,27.44],[.07,27.48],[.07,27.56],[.02,27.58]]);c(.98);V.scrolls(F,.1,L-.1,27.6,28.12,.08);c(1.02);
    B.mould(F,0,L,low?[[.03,28.1],[.27,28.4],[.88,28.66],[.92,28.92],[1.05,29.1],[0,29.25]]:[[.02,28.1],[.1,28.13],[.1,28.2],[.18,28.22],[.18,28.4],[.26,28.43],[.31,28.48],[.31,28.68],[.89,28.7],[.89,28.89],[.93,28.91],[1.06,29.06],[1.06,29.13],[0,29.28]]);if(!low)K.blocks(F,0,L,.25,.14,28.22,28.39,.18,.28,'fb');K.blocks(F,0,L,low?1.25:.62,low?.5:.26,28.49,28.68,.31,.82,low?'fb':'flrb')};
  function door(F,s){K.line(F,s-.95,s+.95,11.1,15.8,0,.7);mt(MAT.PLAIN,[32,38,34]);B.box(F,s-.95,s+.95,11.1,15.8,-.75,-.7,'f',.55);if(!low)for(const e of[-.47,.47])for(const[a,z]of[[11.3,12.4],[12.55,14.2],[14.35,15.6]])B.box(F,s+e-.36,s+e+.36,a,z,-.7,-.66,'flrtb',.7);c(1.04);B.box(F,s-1.42,s-.95,11.1,16.1,0,.16,'flr');B.box(F,s+.95,s+1.42,11.1,16.1,0,.16,'flr');B.box(F,s-.95,s+.95,15.8,16.1,0,.16,'fb');if(!low){B.box(F,s-1.1,s-.95,11.1,15.95,.16,.2,'flr');B.box(F,s+.95,s+1.1,11.1,15.95,.16,.2,'flr');for(let i=0;i<15;i++)for(const e of[-1.26,1.26])V.boss(F,s+e,11.4+i*.31,.2,.2,.04,.16)}B.box(F,s-1.42,s+1.42,16.1,16.5,0,.1,'flr');for(const e of[-1.62,1.62])K.scroll(F,s+e,.32,15.3,16.5,.3,.62);K.hood(F,s-1.98,s+1.98,16.5,.56,.9);if(!low)K.blocks(F,s-1.8,s+1.8,.2,.12,16.58,16.7,.36,.56,'fb');
    mt(MAT.ASHLAR,sh(PS,.92));for(let i=0;i<9;i++)B.box(F,s-1.35,s+1.35,BL,11.05-.185*i,0,.55+.245*i,'flrt')}
  side(Fn,N,{door:4});side(Fw,W,{seg:[2,6]});side(Fg,N,{door:4});c(.94);B.panel(Fe,0,Fe.L,BL,29.3);B.mould(Fe,0,Fe.L,[[0,28.1],[.31,28.48],[.89,28.7],[1.06,29.1],[0,29.28]]);K.quoin(Fe,Fe.L,1,19.56,24.98,13,.68,1.02,.07);K.quoin(Fe,0,-1,19.56,24.98,13,.68,1.02,.07);
  // tiled roof round the saloon and its glazed lantern
  const R=[SW,SE,NE,NW],E=K.inset(R,-.98);const J=K.hip(E,29.2,32.4,6.46,MAT.SLATE,sh(TILE,.9),MAT.LEAD,LEAD);if(!low)for(let i=0;i<4;i++){const F=bare(E[i],E[(i+1)%4]),n=Math.round(F.L/.44);mt(MAT.SLATE,sh(TILE,.8));for(let k=0;k<n;k++)B.box(F,(k+.22)*F.L/n,(k+.78)*F.L/n,29.22,29.48,-.1,.03,'flrt')}
  {const G=K.inset(J,4.4),T=K.inset(G,3);for(let i=0;i<4;i++){const F=bare(G[i],G[(i+1)%4]);mt(MAT.STUCCO,[176,174,166]);B.panel(F,0,F.L,32.4,33.2);}mt(MAT.PLAIN,[120,140,150]);for(let i=0;i<4;i++){const j=(i+1)%4;K.slope([[...G[i],33.2],[...G[j],33.2],[...T[j],34.5],[...T[i],34.5]])}K.slab(T,34.5)}
  for(const[F,s,d]of[[Fw,8.1,-3],[Fw,25.5,-3],[Fe,8,-3],[Fe,26,-3],[Fn,5.4,-5],[Fn,29,-5]]){const q=F.at(s,d);K.stack(q[0],q[1],F.tx,F.ty,2.7,1.2,29.5,34.4,sh(PS,.97),4)}
  // street wall, its lamps and steps
  const gp=[17.16-1.75,17.16+1.75];streetWall(ctx,K,Fn,-3,Fn.L+1.6,2.35,{g:9.2,y0:10.52,y1:11.26,top:11.42,gap:gp,lamps:[-12.9,-9.9,-6.05,6.05,10.1,14.2].map(e=>17.16+e+(e<-12?1:0)),globes:[17.16-2.1,17.16+2.1],c:sh(PS,.93),LH:2.2,LB:1.1});
  streetWall(ctx,K,Fw,-1.9,Fw.L,1.6,{g:9.2,y0:10.52,y1:11.26,top:11.42,lamps:[],c:sh(PS,.93),LH:2.2,LB:1.1});
  // flag over the door
  {const q=Fn.at(17.16,.5),r=Fn.at(17.16,3.6);mt(MAT.PLAIN,[222,220,214]);B.bake=false;pole(K,[q[0],q[1],18.9],[r[0],r[1],24]);const F=bare([r[0],r[1]],[q[0],q[1]]);mt(MAT.PLAIN,[28,40,92]);for(const e of[-1,1])B.q(F,[.15,23.6,e*.01],[1.15,22,e*.05],[1.0,19.9,e*.02],[.25,20.7,e*.03],[0,0,e])}
  // low link to the Travellers: rusticated arch with a green door
  {const F=lit(p(FR,0,-.7),p(FR,3.34,-.7),BL,18);const l=F.L,s=l/2;mt(MAT.RUSTIC,PS);K.face(F,0,l,BL,16.6,[[s-.8,s+.8,10.3,14.6,.8,1]]);c();K.line(F,s-.8,s+.8,10.3,14.6,0,.4,.8);mt(MAT.PLAIN,[34,66,48]);B.box(F,s-.8,s+.8,10.3,14.6,-.45,-.4,'f',.8);c(1.03);B.mould(F,0,l,[[0,16.5],[.1,16.55],[.3,16.75],[.3,16.9],[0,17]],{m0:0,m1:0});K.bals(F,.4,l-.4,17,17.6,-.1,.1,.3);B.box(F,0,.4,17,17.6,-.3,.05,'flr');B.box(F,l-.4,l,17,17.6,-.3,.05,'flr');B.box(F,0,l,17.6,17.76,-.34,.1);c(.95);const G=bare(p(FR,0,-3.5),p(FR,3.34,-3.5));B.panel(G,0,l,16.9,20.6);const S=[p(FR,0,-.7),p(FR,3.34,-.7),p(FS,34.16,-2),p(FS,37.5,-2)];mt(MAT.LEAD,LEAD);big(()=>{K.slab(S,16.95);const r=[p(FR,0,-3.3),p(FR,3.34,-3.3),p(FS,34.16,-3),p(FS,37.5,-3)];mt(MAT.SLATE,TILE);K.slab(r,20.7)});const Q=bare(p(FS,34.16,-2),p(FS,37.5,-2));c(.95);B.panel(Q,0,Q.L,BL,20.7)}
  for(const[a,z]of[[NE,NW],[NW,SW],[SW,SE],[SE,[-728.15,-367.57]],[[-744.85,-338.01],NE]])ctx.colliders.push(['w',...a,...z])}
