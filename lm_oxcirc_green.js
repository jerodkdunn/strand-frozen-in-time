// The ox-blood station at the corner of Argyll Street: glazed blocks, two half-round windows to each street, the name of the line's station cut in the band below
// them; and the five storeys of Portland stone offices that were set on top, with their swagged panels, two cornices and slate roof.
import{MAT}from'./builder.js?v=aeb3b9e0';
import{ug,claim,OXD,IVORY}from'./lm_ug_kit.js?v=aeb3b9e0';
import{inset,openRing}from'./lm_picc_kit.js?v=aeb3b9e0';
import{rod}from'./lm_oxcirc.js?v=aeb3b9e0';
const W1=[-1312.56,604.48],W2=[-1310.04,595.10],M1=[-1304.86,596.49],S1=[-1302.48,587.61],S0=[-1293.78,589.93],C=[-1299.75,607.92],OUT=[W1,W2,M1,S1,S0,C],NUM=25704;
const OX=[49,18,16],OXL=[60,23,20];
const G=26.95,ST=[186,180,168],STL=[200,194,182],WHT=[226,224,214],hyp=Math.hypot;
// the public hall behind the right-hand arch, in the front's own measure: along, and back from the face
const fx=(()=>{const l=hyp(W1[0]-C[0],W1[1]-C[1]),t=[(W1[0]-C[0])/l,(W1[1]-C[1])/l];return(s,d)=>[C[0]+t[0]*s+t[1]*d,C[1]+t[1]*s-t[0]*d]})(),H0=8.25,H1=12.75;
export function plan(ctx){const{D}=ctx;if(!D.b.some(b=>b.i===NUM))return;claim(ctx,[NUM],'oxcircgreen',[OUT]);openRing(D,[fx(H0+.1,.3),fx(H0+.1,-2.4),fx(H1-.1,-2.4),fx(H1-.1,.3)])}
export function build(ctx){if(!ctx.D.b.some(b=>b.i===NUM))return;const K=ug(ctx),{B,low,set,bake,fr,at,fine,mld,run,op,wall,jamb,back,pane,arc,disc,box,teeth,poly,slope,pl,blocks,archivolt,keystone,lunette,cut,say,roundel,iron,lump,slab}=K,top=48.6;
  const FO=fr(C,W1,G-.4,top),FA=fr(S0,C,G-.4,top),P=[S0,C,W1],L=FO.L,LA=FA.L,K0=B.bake;
  // ---- the glazed storey ------------------------------------------------------------------------------------------------------------
  const course=(pr,o={})=>run(P,pr,{m0:1e-9,m1:1e-9,...o});
  const front=(F,len,lun,ocu,ops)=>{const A=lun.map(([c,r])=>op(c,2*r,31.68,31.68+r,r)),all=[...ops,...A];at(F,len/2);bake(true,()=>{pl(OX);wall(F,0,len,G-.4,34.9,all)});
    // the blocks stop at the mouldings round the arches
    const clear=[...ops.map(o=>({...o,a:o.a-.03,z:o.z+.03})),...lun.map(([c,r])=>op(c,2*(r+.48),31.6,31.68+r+.48,r+.48)),...ocu.map(([c,h,r])=>op(c,2*r+.5,h-r-.25,h+r+.25,0))];
    blocks(F,0,len,G-.3,30.88,clear,OX,{bw:.46,bh:.23});blocks(F,0,len,31.72,34.5,clear,OX,{bw:.46,bh:.23,seed:31});
    for(const o of ops){at(F,(o.a+o.z)/2);pl(OXD);jamb(F,o,0,o.back??-.3,{sill:0})}
    for(const[c,r,n,th]of lun){at(F,c);archivolt(F,c,31.68,r,.46,OX,30,{bead:0});lunette(F,c,31.68,r,{n:n||9,thick:th||[3,6],trans:r*.58,d:-.26,t:.05});keystone(F,c,31.68+r-.04,34.56,.3,.42,.2)}
    for(const[c,h,r,q]of ocu){at(F,c);pl(OX);arc(F,c,h,[[r,-.05],[r,.06],[r+.06,.12],[r+.12,.06],[r+.16,.06],[r+.22,.14],[r+.28,0]],low?12:24,0,2*Math.PI);pl([18,20,24]);disc(F,c,h,r+.01,.02,20);if(!low){pl(OXL);for(const k of[-1,1]){for(let i=0;i<5;i++)lump(F,c+k*(r+.3+.09*i),h+.24-.13*i+(i>2?.05*(i-2)*3:0),.1,.09,.08,.05,i*7+3);lump(F,c+k*(r+.72),h-.2,.12,.12,.09,.05,9)}lump(F,c,h+r+.24,.2,.13,.11,.06,5);lump(F,c,h-r-.24,.16,.11,.09,.05,8)}}};
  const sh=(a,z,y)=>({...op((a+z)/2,z-a,G-.3,y),back:-.35});
  const oO=[sh(.95,4.85,29.386),sh(5.85,7.55,30.586),{...op((H0+H1)/2,H1-H0,G-.3,30.714),back:-.6}],oA=[sh(.6,9.5,29.771),sh(10.0,12.6,29.771),sh(13.15,15.2,29.429),sh(15.9,17.75,29.429)];
  front(FO,L,[[3.0,2.12,9],[10.35,2.2,9]],[[6.7,33.22,.36]],oO);front(FA,LA,[[7.0,2.25,10,[3,7]],[12.95,2.25,10,[3,7]]],[[2.5,33.05,.38],[16.95,33.0,.38]],oA);
  bake(true,()=>{pl(OX);course([[0,30.86],[.1,30.9],[.1,30.98],[.05,31.02],[.05,31.54],[.13,31.58],[.16,31.66],[.05,31.7],[0,31.72]]);course([[0,34.52],[.05,34.54],[.07,34.62],[.03,34.66],[0,34.68]]);course([[0,34.8],[.08,34.84],[.08,35.02],[.3,35.04],[.42,35.1],[.44,35.2],[.5,35.26],[.5,35.34],[-.1,35.46]])});
  for(const[F,l]of[[FO,L],[FA,LA]])for(let s=0;s<l;s+=6){const z=Math.min(l,s+6);at(F,s+3,'hi');pl(OXL);teeth(F,s,z,34.9,35.02,.08,.2,.2,.5)}
  at(FO,3);cut(FO,'OXFORD',1.15,4.85,31.07,31.5,.05,OXL,{t:.17,th:.03});cut(FO,'CIRCUS',8.55,12.15,31.07,31.5,.05,OXL,{t:.17,th:.03});
  // the doorway between: pilasters, a half-round hood, the roundel in the light over the door
  {const F=FO,c=6.7;at(F,c);pl(OX);for(const[a,z]of[[5.42,5.8],[7.6,7.98]]){box(F,a,z,G-.3,31.0,0,.14,'flr');box(F,a-.04,z+.04,G-.3,G+.5,0,.18,'flrt');box(F,a-.05,z+.05,30.98,31.22,0,.22,'flrtb');if(!low){pl(OXL);box(F,a+.06,z-.06,29.943,30.9,.14,.2,'flrtb');lump(F,(a+z)/2,30.671,.13,.16,.1,.2,4);pl(OX)}}
    const r=1.06;pl(OX);box(F,c-r-.25,c+r+.25,31.02,31.2,.0,.2,'flrtb');arc(F,c,31.2,low?[[r,0],[r,.2],[r+.26,.22],[r+.26,0]]:[[r,-.02],[r,.16],[r+.07,.2],[r+.1,.12],[r+.16,.12],[r+.2,.22],[r+.27,.22],[r+.27,0]],24);pl(OXD);slab(F,Array.from({length:15},(_,i)=>[c+Math.cos(Math.PI*i/14)*r,31.22+Math.sin(Math.PI*i/14)*r]),-.05,.03);if(!low){pl(OXL);lump(F,c,31.7,.34,.3,.1,.02,6);lump(F,c-.55,31.45,.26,.16,.08,.02,7);lump(F,c+.55,31.45,.26,.16,.08,.02,8)}
    const o=oO[1];pl([24,16,18]);pane(F,{...o,y0:G,y1:29.171},-.3,4,[34,24,24]);pl([26,20,20]);box(F,o.a,o.z,29.171,29.274,-.35,-.2,'fb');pane(F,{...o,y0:29.274},-.3,4,[34,24,24]);pl([30,22,22]);for(const s of[o.a,6.66,o.z-.08])box(F,s,s+.08,G-.2,29.171,-.34,-.24,'flr');const[x,y]=F.at(c,-.2);roundel(x,y,29.943,Math.atan2(F.nx,F.ny)*180/Math.PI,.36,{t:.03})}
  // left bay: tiled panel with the board of the day, hoarded window under it
  {const F=FO,o=oO[0];at(F,3);pl([232,74,34]);box(F,1.3,4.55,29.754,30.406,0,.07,'flrtb');say(F,'OXFORD STREET.',2.93,30.217,.33,.08,[24,20,20],'serif',1.0);say(F,'BUT BETTER',2.93,29.943,.33,.08,[24,20,20],'serif',1.0);pl([212,52,30]);back(F,o,-.3,.9);B.emis=10;say(F,'OXFORD',2.9,28.786,1.0,-.28,[40,16,16],'serif',1.0);say(F,'STREET',2.9,27.95,1.0,-.28,[40,16,16],'serif',1.0);B.emis=0;pl([30,22,22]);box(F,o.a,o.a+.08,G-.2,o.y1,-.3,-.05,'flr');box(F,o.z-.08,o.z,G-.2,o.y1,-.3,-.05,'flr');box(F,o.a,o.z,o.y1-.1,o.y1,-.3,-.05,'fb')}
  // notices on the piers either side of the way in
  for(const s of[8.0,13.0]){at(FO,s);pl([30,34,60]);box(FO,s-.24,s+.24,28.2,29.214,.0,.17,'flrtb');pl([236,238,238]);B.emis=14;box(FO,s-.21,s+.21,28.23,29.189,.17,.178,'f');B.emis=0;if(!low){pl([200,40,40]);K.ring(FO,s,28.614,.09,.12,.178,.184,12);say(FO,'Exit only',s,29.069,.1,.182,[40,44,90],'hum')}}
  hall(ctx,K,FO);
  // ---- Argyll Street: the steak house with its red neon and awning, the money changers, the cash machine at the corner
  {const F=FA;for(const[i,o]of oA.entries()){at(F,(o.a+o.z)/2);if(i<2){pane(F,{...o,y0:27.5},-.32,4,[40,22,22],{fw:1.2});pl([38,16,16]);box(F,o.a,o.z,G-.3,27.5,-.34,-.24,'ft');for(let s=o.a;s<o.z-.2;s+=(o.z-o.a)/(i?2:6))box(F,s,s+.09,G-.2,o.y1,-.33,-.2,'flr')}else{pane(F,{...o,y0:27.9},-.32,4,[200,204,206]);pl([36,40,60]);box(F,o.a,o.z,G-.3,27.9,-.34,-.1,'ft')}}
    at(F,6);pl([20,12,12]);box(F,.5,9.6,29.814,30.714,0,.1,'flrtb');box(F,9.95,12.65,29.814,30.714,0,.1,'flrtb');pl([255,60,44]);B.emis=170;say(F,'ANGUS STEAK HOUSES',6.9,30.269,.5,.13,[255,70,54],'hum',.95);at(F,11.3);B.emis=170;say(F,'ANGUS',11.3,30.474,.36,.13,[255,70,54],'hum');say(F,'STEAK HOUSES',11.3,30.166,.3,.13,[255,70,54],'hum');B.emis=130;pl([255,50,40]);box(F,10.2,12.4,29.943,29.977,.1,.14,'f');box(F,4.6,9.3,29.943,29.977,.1,.14,'f');B.emis=0;
    // striped awning
    at(F,4.4);const n=low?9:27,a0=.6,a1=9.3;for(let i=0;i<n;i++){const s=a0+(a1-a0)*i/n,z=a0+(a1-a0)*(i+1)/n;pl(i%2?[150,34,34]:[222,214,198]);B.q(F,[s,29.729,1.5],[z,29.729,1.5],[z,30.2,.12],[s,30.2,.12],[0,.93,.37],'t');B.q(F,[s,29.729,1.5],[z,29.729,1.5],[z,30.2,.12],[s,30.2,.12],[0,-.93,-.37],'t',[.5,.5,.4,.4]);B.q(F,[s,29.531,1.5],[z,29.531,1.5],[z,29.729,1.5],[s,29.729,1.5],[0,0,1])}
    for(const[a,z]of[[13.1,15.25],[15.85,17.6]]){at(F,(a+z)/2);pl([238,240,240]);B.emis=18;box(F,a,z,29.531,30.389,0,.1,'flrtb');B.emis=0;say(F,'CURRENCY',(a+z)/2+.3,30.174,.27,.115,[34,60,120],'hum');say(F,'EXCHANGE',(a+z)/2+.3,29.943,.27,.115,[34,60,120],'hum');pl([40,110,190]);box(F,a+.16,a+.52,29.814,30.2,.1,.112,'f')}
    at(F,15.5);pl([200,200,194]);box(F,14.95,15.75,30.5,30.8,.05,.42,'flrtb');
    at(F,18.35);pl([26,86,170]);B.emis=26;box(F,17.95,18.8,G-.1,29.3,0,.1,'flrt');B.emis=0;pl([150,160,170]);box(F,18.1,18.65,28.0,28.829,.1,.13,'flrtb');say(F,'CASH',18.38,29.086,.26,.11,[240,244,250],'hum');
    pl([240,240,236]);at(F,17.9);box(F,17.3,18.5,31.8,32.22,0,.05,'flrtb');say(F,'ARGYLL STREET W1',17.9,32.02,.17,.06,[24,24,24],'sans',.9);
    // the blue ATM front on the other side of the corner
    at(FO,.35);pl([26,86,170]);B.emis=26;box(FO,.12,.85,G-.1,29.171,0,.08,'flrt');B.emis=0;say(FO,'CASH',.48,28.957,.2,.09,[240,244,250],'hum')}
  // ---- Portland stone over it ----------------------------------------------------------------------------------------------------------
  const Y=[[35.6,37.3],[37.9,40.15],[40.7,42.85]],Z=[[44.58,45.5],[45.95,47.75]];
  const stone=(F,len,cs,w)=>{const O=[],rw=w+.34;for(const c of cs){O.push(op(c,rw,35.55,43.02));for(const[a,b]of Z)O.push(op(c,w,a,b))}at(F,len/2);bake(true,()=>{set(MAT.ASHLAR,ST);wall(F,0,len,35.1,top-.2,O);
      // the recess of each bay, its three windows one over the other
      for(const c of cs){at(F,c);wall(F,c-rw/2,c+rw/2,35.55,43.02,Y.map(([a,b])=>op(c,w,a,b)),-.3)}});
    for(const c of cs){at(F,c);set(MAT.ASHLAR,STL);const o=op(c,rw,35.55,43.02);jamb(F,o,0,-.3);
      const win=(y0,y1,d)=>{const p=op(c,w,y0,y1);set(MAT.ASHLAR,STL);jamb(F,p,d,d-.14);if(low){pane(F,p,d-.1,0,WHT);return}pane(F,p,d-.13,4,WHT);pl(WHT);const t=y0+(y1-y0)*(y1-y0<1.2?.99:.64);box(F,c-.055,c+.055,y0,y1,d-.13,d-.03,'flr');if(t<y1-.1)box(F,p.a,p.z,t-.045,t+.045,d-.13,d-.035,'ftb');for(const[a,b]of[[p.a,c-.055],[c+.055,p.z]]){box(F,a,a+.055,y0,y1,d-.13,d-.07,'fr');box(F,b-.055,b,y0,y1,d-.13,d-.07,'fl');box(F,a,b,y0,y0+.06,d-.13,d-.06,'ft');box(F,a,b,y1-.055,y1,d-.13,d-.07,'fb')}};
      for(const[a,b]of Y)win(a,b,-.3);for(const[a,b]of Z)win(a,b,0);
      set(MAT.ASHLAR,STL);// sills, the swagged panel over the lowest window, the plain one above
      for(const[a]of Y)box(F,c-w/2-.08,c+w/2+.08,a-.1,a,-.3,-.16,'flrtb');for(const[a]of Z)box(F,c-w/2-.1,c+w/2+.1,a-.11,a,0,.1,'flrtb');
      if(!low){B.sel(...F.at(c,0).slice(0,2),'hi');box(F,c-w/2,c+w/2,37.38,37.74,-.3,-.25,'flrtb');for(let i=0;i<7;i++){const t=(i-3)/3;lump(F,c+t*w*.36,37.5+.14*t*t,.1,.055,.05,-.23,i*5)}lump(F,c,37.58,.12,.1,.07,-.22,3);box(F,c-w/2,c+w/2,40.26,40.56,-.3,-.26,'flrtb');
        // architrave round the bay
        for(const s of[-1,1])box(F,c+s*(rw/2+.05)-.06,c+s*(rw/2+.05)+.06,35.55,43.1,0,.05,'flr');box(F,c-rw/2-.11,c+rw/2+.11,43.02,43.13,0,.06,'ftb')}}
    // banded piers between the bays, a carved console on the head of each
    const E=[];let x=0;for(const c of[...cs,len+9]){const z=Math.min(len,c-rw/2-.13);if(z>x+.2)E.push([x,z]);x=c+rw/2+.13}
    for(const[a,z]of E){const m=(a+z)/2,wd=z-a>1.6;if(!low){at(F,m);set(MAT.ASHLAR,ST);for(let i=0;i<24;i++){const h=35.6+i*.305;if(h>42.7)break;box(F,a,z,h+.03,h+.29,0,.055,'flrtb')}for(let i=0;i<11;i++){const h=44.6+i*.3;box(F,a,z,h+.03,h+.285,0,.045,'flrtb')}box(F,a-.02,z+.02,35.2,35.58,0,.1,'flrt')}
      set(MAT.ASHLAR,STL);const q=Math.min(.24,(z-a)/2);box(F,m-q,m+q,42.6,43.1,.03,.2,'flrb');if(!low){B.sel(...F.at(m,0).slice(0,2),'hi');const k=wd?1.5:1;lump(F,m,42.35,.2*k,.36*k,.16,.12,3);lump(F,m,42.7,.17*k,.17*k,.17,.18,5);lump(F,m-.16*k,42.15,.09*k,.26*k,.1,.1,7);lump(F,m+.16*k,42.15,.09*k,.26*k,.1,.1,8);lump(F,m,41.8,.1*k,.24*k,.1,.1,9);if(wd){lump(F,m-.42,42.65,.2,.26,.13,.1,4);lump(F,m+.42,42.65,.2,.26,.13,.1,6)}lump(F,m,47.55,.14,.2,.12,.06,2);lump(F,m,47.25,.08,.14,.09,.05,6)}}};
  stone(FO,L,[1.85,4.27,6.69,9.11,11.53],1.58);stone(FA,LA,[2.6,5.55,8.5,11.4,14.3,17.0],1.78);
  bake(true,()=>{set(MAT.ASHLAR,STL);course([[0,35.4],[.1,35.44],[.1,35.5],[.04,35.56]]);course([[.0,43.12],[.08,43.16],[.08,43.28],[.14,43.32],[.14,43.5],[.55,43.54],[.6,43.62],[.72,43.68],[.78,43.78],[.78,43.84],[-.05,44.02]]);course([[0,44.02],[.06,44.04],[.06,44.4],[0,44.44]]);course([[0,47.8],[.06,47.84],[.08,47.96],[.34,48.02],[.36,48.12],[.46,48.22],[.46,48.3],[-.4,48.42]])});
  for(const[F,l]of[[FO,L],[FA,LA]])for(let s=0;s<l;s+=6){at(F,s+3,'hi');set(MAT.ASHLAR,STL);teeth(F,s,Math.min(l,s+6),43.32,43.52,.14,.5,.34,.5)}
  // ---- the sides away from the street, the roof ----------------------------------------------------------------------------------------------
  const Q=inset(OUT,[1e-3,1e-3,1e-3,1e-3,1.5,1.5]),RT=52.2;
  for(const[p,q]of[[W1,W2],[W2,M1],[M1,S1],[S1,S0]]){const F=fr(p,q,G,top);at(F,F.L/2);bake(true,()=>{set(MAT.BRICK,[176,166,142]);B.panel(F,0,F.L,G-.3,48.4)});K.post(p,q)}
  B.sel(-1302,600,'hero');B.bake=true;set(MAT.BRICK,[176,166,142]);slope(OUT,Q,48.4,RT,{skip:[4,5]});set(MAT.SLATE,[74,80,92]);slope(OUT,Q,48.4,RT,{skip:[0,1,2,3]});set(MAT.LEAD,[120,124,128]);poly(Q,RT);B.bake=false;
  for(const[F,l,cs]of[[FO,L,[1.85,4.27,6.69,9.11,11.53]],[FA,LA,[2.6,5.55,8.5,11.4,14.3,17.0]]]){for(const c of cs){at(F,c);set(MAT.LEAD,[92,98,108]);box(F,c-.82,c+.82,48.5,50.85,-1.7,-.42,'flr');box(F,c-.95,c+.95,50.8,50.96,-1.8,-.28,'flrtb');const p=op(c,1.3,49.05,50.65);pane(F,p,-.41,low?0:4,WHT);if(!low){pl(WHT);box(F,c-.05,c+.05,49.05,50.65,-.42,-.35,'flr');box(F,c-.72,c+.72,50.0,50.08,-.42,-.35,'ftb');for(const s of[-.72,.65])box(F,c+s,c+s+.07,49.0,50.7,-.42,-.34,'flr');box(F,c-.72,c+.72,50.65,50.72,-.42,-.34,'fb');box(F,c-.76,c+.76,48.96,49.05,-.42,-.3,'ftb')}}
    for(let s=.5;s<l-.6;s+=6){at(F,s+2);iron(F,s,Math.min(l-.5,s+6),48.4,.62,-.12)}}
  // plant behind, chimney over the party wall
  {const F=fr([-1305,598.5],[-1301.2,599.5]);at(F,1);pl([104,98,90]);box(F,0,F.L,RT,RT+1.9,-2.6,0,'flrt');const g=fr([F.at(F.L,-2.6)[0],F.at(F.L,-2.6)[1]],[F.at(0,-2.6)[0],F.at(0,-2.6)[1]]);B.panel(g,0,g.L,RT,RT+1.9)}
  // solid walls for those walking by; the hall stands open
  K.post(S0,C);K.post(fx(0,0),fx(H0,0));K.post(fx(H1,0),fx(L,0));K.post(fx(H0,0),fx(H0,-2.6));K.post(fx(H1,0),fx(H1,-2.6));K.post(fx(H0,-2.45),fx(H1,-2.45));B.bake=K0}
// the hall: cream tiles, the stair going down along the back wall to the left with its sloping ceiling and strips of light
function hall(ctx,K,F){const{B,low,at,pl,box,set,bake,say}=K,a=H0,z=H1,D=-5.2,y1=30.029,g=ctx.GH(...fx((a+z)/2,0)),CR=[204,186,142],d0=-2.5,d1=-4.7,n=12,tr=.285,ri=.17,top=12.45,bot=g-n*ri,foot=top-n*tr;
  at(F,10.5);const lit=(f)=>{B.emis=10;f();B.emis=0};
  lit(()=>{pl(CR);B.q(F,[a,bot,D],[z,bot,D],[z,y1,D],[a,y1,D],[0,0,1],'f',[.5,.5,.8,.8]);B.q(F,[a,g-.2,0],[a,g-.2,D],[a,y1+.8,D],[a,y1+.8,0],[1,0,0],'s',[.8,.6,.6,.8]);B.q(F,[z,bot,0],[z,bot,D],[z,y1+.8,D],[z,y1+.8,0],[-1,0,0],'s',[.8,.5,.6,.8]);pl([150,144,132]);B.q(F,[a,g+.01,.05],[z,g+.01,.05],[z,g+.01,d0],[a,g+.01,d0],[0,1,0],'t',[1,1,.7,.7]);B.q(F,[top,g+.01,d0],[z,g+.01,d0],[z,g+.01,D],[top,g+.01,D],[0,1,0],'t',[.7,.7,.6,.6]);B.q(F,[a,g+.01,d1],[top,g+.01,d1],[top,g+.01,D],[a,g+.01,D],[0,1,0],'t',[.6,.6,.5,.5]);pl([196,190,172]);B.q(F,[a,y1,-.6],[z,y1,-.6],[z,y1,D],[a,y1,D],[0,-1,0],'t',[.6,.6,.5,.5]);
    // the well's near side, below the floor
    pl([204,200,186]);B.q(F,[foot-1,bot,d1],[top,bot,d1],[top,g,d1],[foot-1,g,d1],[0,0,1],'f',[.4,.4,.7,.7])});
  for(let i=0;i<n;i++){B.ao=Math.max(.35,1-i*.05);set(MAT.YORK,[140,136,128]);const s=top-i*tr,h=g-(i+1)*ri;B.q(F,[s-tr,h,d0],[s,h,d0],[s,h,d1],[s-tr,h,d1],[0,1,0],'t');B.q(F,[s-.001,h,d0],[s-.001,h,d1],[s-.001,h+ri,d1],[s-.001,h+ri,d0],[-1,0,0],'s');if(!low){pl([196,168,70]);B.q(F,[s-.05,h+ri+.003,d0],[s,h+ri+.003,d0],[s,h+ri+.003,d1],[s-.05,h+ri+.003,d1],[0,1,0],'t')}}B.ao=1;
  pl([90,88,84]);B.q(F,[a,bot,d0],[foot,bot,d0],[foot,bot,d1],[a,bot,d1],[0,1,0],'t',[.4,.4,.4,.4]);
  // railing at the edge of the well
  pl([30,32,36]);const Q=(s,h,d)=>{const p=F.at(s,d);return[p[0],p[1],h]};if(!low){for(const h of[.55,1.05])rod(B,Q(a+.1,g+h,d0),Q(top,g+h,d0),.025,5);for(let s=a+.1;s<top+.1;s+=.58)rod(B,Q(Math.min(top,s),g,d0),Q(Math.min(top,s),g+1.05,d0),.02,5);pl([178,150,84]);rod(B,Q(top,g+.95,d1+.1),Q(foot,bot+.95,d1+.1),.025,5)}else K.iron(F,a,top,g,1.05,d0);
  // the slope over the stair, dark under, with two strips of light
  pl([58,50,42]);const y=s=>y1-.15+(s-top)*ri/tr;B.q(F,[foot,y(foot),d0+.1],[top+.2,y(top+.2),d0+.1],[top+.2,y(top+.2)+.3,d0+.1],[foot,y(foot)+.3,d0+.1],[0,0,1]);B.q(F,[foot,y(foot),d0+.1],[top+.2,y(top+.2),d0+.1],[top+.2,y(top+.2),D],[foot,y(foot),D],[.5,-.86,0],'t',[.5,.5,.4,.4]);pl([255,250,232]);B.emis=190;for(const s of[10.1,11.5])B.q(F,[s,y(s)-.02+.06,d0+.12],[s+.75,y(s+.75)+.04,d0+.12],[s+.75,y(s+.75)+.17,d0+.12],[s,y(s)+.17,d0+.12],[0,0,1]);for(const s of[9.2,10.8]){box(F,s,s+1.1,y1-.05,y1-.001,-1.6,-1.48,'fb')}B.emis=0;ctx.glow.push([...F.at(10.5,-1.5).slice(0,2),y1-.3,.7]);
  // dark header over the opening with the lit name, a white door to the left
  pl([26,24,24]);box(F,a,z,29.9,30.714,-.6,-.3,'fb');pl([22,30,112]);B.emis=40;box(F,9.35,11.65,30.157,30.457,-.3,-.24,'flrtb');B.emis=70;say(F,'OXFORD CIRCUS STATION',10.5,30.303,.2,-.23,[246,247,250],'hum',.95);B.emis=0;pl([232,232,226]);box(F,a+.06,a+.72,g,29.086,-1.0,-.9,'flrt');pl([206,190,110]);B.emis=20;box(F,9.5,11.0,g+1.55,g+1.85,D,D+.03,'f');B.emis=0}
