// The Cumberland, F. J. Wills for J. Lyons & Co., 1933: Portland stone to Oxford Street with three giant orders, each holding an oriel; red brick between stone ends round the corner.
// s is measured along each side from the corner on the left as you face it, as it was read off the photographs; heights are metres above sea level.
import{MAT}from'./builder.js?v=2b0547ed';
import{corinthian}from'./orders.js?v=2b0547ed';
import{column,sign}from'./facade.js?v=2b0547ed';
import{claim,inset}from'./lm_picc_kit.js?v=2b0547ed';
const A=MAT.ASHLAR,ST=[204,194,174],STD=[190,180,160],BR=[90,57,49],BRD=[80,51,44],BLK=[24,24,26],WH=[240,240,236],DK=[44,46,50],LT=[226,226,220];
const SW=[-2511.12,412.13],SE=[-2447.35,424.88],ES=[-2446.06,426.62],EN=[-2465.03,493.74],NE=[-2467.6,495.78],NW=[-2532.12,483.89],WN=[-2534.41,480.9],WS=[-2513.35,413.53];
const OUT=[SW,SE,ES,EN,NE,NW,WN,WS];
export function hotelPlan(ctx){claim(ctx,[9421],'marblest',[OUT],{keep:['bus','car','cab']});ctx.D.tube=(ctx.D.tube||[]).filter(t=>Math.hypot(t[0]+2485.3,t[1]-411.6)>6)}
// storeys: middle of each row of windows
const R1=35.25,ROW=[38.3,41.3,44.3,47.3],R6=50.17,H=.82;
const COR1=[[0,33.28],[.1,33.33],[.14,33.48],[.3,33.56],[.36,33.7],[.36,33.94],[.2,34.04],[0,34.1]],STR=[[0,36.52],[.1,36.56],[.12,36.74],[.24,36.84],[.24,37.0],[0,37.08]],ARC=[[0,48.68],[.07,48.7],[.07,48.94],[.18,49.04],[.18,49.2],[0,49.28]],
  MAIN=[[0,51.1],[.12,51.15],[.16,51.42],[.34,51.5],[.36,51.86],[.92,51.94],[.95,52.26],[1.1,52.5],[1.12,52.66],[.62,52.8],[.3,52.8],[.3,53.3],[-1.45,53.34]];
const PW=[63.2,65.5,67.8],NWG=[4.2,7.15,10.1,13,15.9,18.8,21.75,24.65],MID=[29.1,32,34.95,37.85],MI2=[49.4,52.25,55.1,58];
const EBR=Array.from({length:19},(_,i)=>12.7+i*2.93),NBR=Array.from({length:20},(_,i)=>4.6+i*2.95);
const all=(C,rows,w=1.3)=>C.flatMap(c=>rows.map(r=>[c,w,r-H,r+H]));
export function hotel(ctx,K){
  const{B,low,set,bake,at,fr,round,course,some,ops,sash,rust,teeth,flag,wall,jamb,box,fine,pl,canted,shop,iron,sub,words,poly,op,mld}=K,GH=ctx.GH;
  const stone=(k=1)=>set(A,ST.map(v=>v*k)),brick=(k=1)=>set(MAT.BRICK,BR.map(v=>v*k));
  const S={k:'S',a:SW,b:SE,r:3.2,cn:9,cor:{k:'se'},segs:[{k:'main',s0:0,s1:44.9,d:.0,bays:[8,28.2]},{k:'pav',s0:44.9,s1:61.45,d:.32,bays:[53.2]},{k:'sx',s0:61.45,s1:65,d:0}]},
    E={k:'E',a:ES,b:EN,r:2.6,segs:[{k:'est',s0:0,s1:9.6,d:0},{k:'ebr',s0:9.6,s1:69.7,d:-.2,br:1}]},
    N={k:'N',a:NE,b:NW,r:3,cor:{k:'nw',br:1},segs:[{k:'nbr',s0:0,s1:65.6,d:-.2,br:1}]},
    W={k:'W',a:WN,b:WS,r:2.1,segs:[{k:'wn',s0:0,s1:26.8,d:-.2,br:1},{k:'wm',s0:26.8,s1:39.2,d:0,br:1},{k:'wb',s0:39.2,s1:48.2,d:.55,br:1},{k:'ws',s0:48.2,s1:60.4,d:0,br:1},{k:'wst',s0:60.4,s1:70.6,d:.18}]};
  E.cor={k:'ne',br:1};
  const R=round([S,E,N,W],26,53.3);
  // ------------------------------------------------------------ shops and ways in at the foot of each wall: [from, to, top, kind]
  const SH={main:[[1.5,5.2,32.15,'pret'],[6.9,10.7,32.15,'pret2'],[11.9,14.3,32.15,'itsud'],[16,20.9,32.15,'itsu'],[23.3,26.5,32.45,'mil'],[27,31.4,32.45,'tube'],[31.9,35.1,32.45,'money'],[37,44.75,32.35,'fl']],pav:[[47.1,60.2,32.35,'fl2']],
    est:[[3.4,9.3,32.35,'fl2b']],se:[[.25,4.9,32.35,'fl3']],wst:[[62.3,63.9,32.1,'dark'],[65,68.4,32.1,'pret3']],wn:NWG.map(c=>[c-.72,c+.72,31.7,'rw']),wm:[[30.7,31.6,30.7,'sd'],[34.8,38.9,31.2,'lob']],wb:[[40,47.4,31.2,'lob']],ws:[[49.2,52.2,31.2,'rev'],[54.1,55.7,30.9,'door']],ebr:EBR.map((c,i)=>[c-.75,c+.75,31.5,i%6===4?'sd':'rw']),nbr:NBR.map((c,i)=>[c-.75,c+.75,31.5,i%7===5?'sd':'rw']),nw:[],ne:[]};
  const gy=(e,s)=>{const p=e.F.at(Math.max(0,Math.min(e.L,s-e.s0)),.3);return GH(p[0],p[1])};
  const COL={main:[2.5,13,16.3,19.6,22.85,33.6,36.9,40.2,43.45],pav:[47.7,58.75],sx:[],est:[4.7,7.4],se:[1.15,3.85],wst:PW,wn:NWG,wm:MID,wb:[],ws:MI2,ebr:EBR,nbr:NBR,nw:[null],ne:[null]};
  for(const e of R){const F=e.F,L=e.L,cols=(COL[e.k]||[]).map(c=>c===null?L/2:c),br=e.br,bays=e.bays||[],o=[];e.cols=cols;
    const shops=(SH[e.k]||[]).map(([a,z,t,k])=>({a:a-e.s0,z:z-e.s0,y1:t,y0:k==='rw'?gy(e,(a+z)/2)+1.0:/^fl/.test(k)?gy(e,(a+z)/2)-.05:/pret|itsu|dark|sd/.test(k)&&!/itsud/.test(k)?gy(e,(a+z)/2)+(k==='sd'?0:.45):26.5,r:0,k}));
    if(!e.ret)o.push(...ops(e,all(cols,[R1,...ROW])),...ops(e,cols.map(c=>[c,1.3,R6-.68,R6+.68])));
    for(const c of bays){o.push({...op(c-e.s0,6.6,37.08,48.68),bay:c},...ops(e,[[c,1.35,R1-H,R1+H],[c-1.72,.52,R1-H,R1+H],[c+1.72,.52,R1-H,R1+H],[c,1.35,R6-.68,R6+.68],[c-1.72,.52,R6-.68,R6+.68],[c+1.72,.52,R6-.68,R6+.68]]))}
    // the entrance bay in the west front: three lights between brick piers
    if(e.k==='wb')for(const r of[R1,...ROW])o.push(...ops(e,[[43.7,1.35,r-H,r+H],[41.95,.5,r-H,r+H],[45.45,.5,r-H,r+H]]));if(e.k==='wb')o.push(...ops(e,[[43.7,1.35,R6-.68,R6+.68],[41.95,.5,R6-.68,R6+.68],[45.45,.5,R6-.68,R6+.68]]));
    const w=o.filter(p=>!p.bay),flat=low&&/^[en]br/.test(e.k),O=flat?[]:o; // the two back streets: windows lie on the wall in the light version
    at(F,L/2);bake(true,()=>{if(br){stone();wall(F,0,L,26,37.08,[...O,...shops]);brick();wall(F,0,L,37.08,48.68,O);brick();wall(F,0,L,49.28,51.15,O);stone();wall(F,0,L,48.68,49.28,[])}else{stone();wall(F,0,L,26,51.15,[...o,...shops])}
      stone();course(e,COR1);course(e,STR);course(e,ARC);course(e,MAIN)});
    stone(.96);teeth(e,51.54,51.84,.34,.66,.5);
    // windows
    w.forEach((p,i)=>{at(F,p.a);if(flat){K.pane(F,p,.015,0,LT,{seed:(i*37)&255});return}const b=br&&p.y0>37.1;b?brick(.92):stone();sash(F,p,{frame:br?LT:DK,dep:b?.16:.24,seed:(i*37+e.L*11)&255})});
    // sunk panels between the windows of the first floor, aprons of brick on the sides
    if(!low&&!e.ret&&!e.arc){const Q=cols.map(c=>c-e.s0);for(let i=0;i<Q.length-1;i++){if(Q[i+1]-Q[i]>4)continue;const a=Q[i]+.85,z=Q[i+1]-.85;fine(F,(a+z)/2,()=>{stone(.95);for(const[u,v,y,t]of[[a,z,34.42,34.48],[a,z,36.02,36.08]])B.box(F,u,v,y,t,0,.035,'ftb');for(const x of[a,z-.06])B.box(F,x,x+.06,34.48,36.02,0,.035,'flr')})}
      for(const c of Q)fine(F,c,()=>{if(br){brick(.86);for(const r of[39.8]){B.box(F,c-.62,c+.62,r-.55,r+.5,0,.03,'flrtb');for(let j=0;j<5;j++)B.box(F,c-.55+j*.24,c-.43+j*.24,r-.5,r+.45,.03,.06,'flrtb')}}else{stone(.97);for(const r of[39.8,42.8,45.8])B.box(F,c-.85,c+.85,r+.52,r+.58,0,.03,'ftb')}})}
    for(const c of bays)bay(e,c-e.s0);
    // rusticated edges of the stone ends
    stone();if(e.k==='pav'){rust(F,.02,1.3,37.15,48.6,.72);rust(F,15.0,L-.02,37.15,48.6,.72);rust(F,15.2,L-.02,34.2,36.45,.72);rust(F,15.2,L-.02,49.35,51.1,.72);{pl([236,236,230]);const q=15.9;at(F,q);box(F,q-.42,q+.42,35.05,35.4,.06,.1,'flrtb');words(F,'OXFORD STREET W1',q,35.24,.16,.103,[24,24,26],'sans',.76)}}if(e.arc&&!br&&e.k!=='se')rust(F,0,L,37.15,48.6,.72,{kind:'hero'});
    // piers of the ground floor
    if(!e.ret){const C=[...shops].sort((p,q)=>p.a-q.a);let x=0;const P=[];for(const p of C){P.push([x,p.a]);x=p.z}P.push([x,L]);stone(.99);for(const[a,z]of P){if(z-a<.95||/^w[mb]$|ws/.test(e.k))continue;rust(F,a+.04,z-.04,gy(e,a+e.s0)+.5,33.2,.62,{kind:e.arc||e.k==='main'||e.k==='pav'?'hero':'hi'})}
      pl(BLK);for(const[a,z]of P)if(z-a>.3){const y=gy(e,(a+z)/2+e.s0);B.box(F,a,z,y-.4,y+.48,0,.09,'flrt')}}
    shops.forEach(p=>foot(e,p));
    for(let i=0;i<F.p.length-1;i++)ctx.colliders.push(['w',...F.p[i],...F.p[i+1]])}
  // ------------------------------------------------------------ a giant order with its oriel
  function bay(e,c){const F=e.F,P=op(c,6.6,37.08,48.68),D=-1.35;at(F,c);bake(true,()=>{stone(.97);jamb(F,P,0,D);B.panel(F,P.a,P.z,P.y0,P.y1,D,[.7,.7,.6,.6])});
    for(const g of[-1,1]){const s=c+g*2.66;stone();if(low)column(B,F,s,-.5,.55,37.4,48.66,{order:'cor',seg:8});else corinthian(B,F,s,-.5,.56,37.38,48.66,{plain:1,cap:1.35,pl:.3});B.bake=false;B.flag=0}
    const W=[[ROW[0]-H,ROW[0]+H],[ROW[1]-H,ROW[1]+H],[ROW[2]-.1,ROW[2]+.95],[ROW[3]-H,ROW[3]+H]];at(F,c);
    canted(F,[[c-1.95,D],[c-1.06,-.12],[c+1.06,-.12],[c+1.95,D]],37.08,48.68,W,{e:.4,m:A,c:ST,frame:DK,dep:.14});
    stone();B.bake=true;some(F,c-1.06,c+1.06,[[-.12,48.3],[-.04,48.35],[.02,48.55],[.02,48.68]]);B.bake=false;
    // frame of the second window and the carved shield over it
    const f=-.12;stone(1.01);for(const g of[-1,1])box(F,c+g*.83-.11,c+g*.83+.11,40.3,42.5,f,f+.09,'flrt');box(F,c-.94,c+.94,42.3,42.52,f,f+.12,'flrtb');stone(.97);
    if(low){B.box(F,c-.5,c+.5,42.55,43.95,f,f+.16,'flrt')}else fine(F,c,()=>{const l=(s,h,a,b,d,t=0)=>K.lump(F,c+s,h,a,b,d,f,t);l(0,43.25,.34,.48,.22);l(0,43.28,.2,.3,.3);l(0,43.86,.3,.14,.24);l(0,44.08,.12,.14,.2);for(const g of[-1,1]){l(g*.42,43.5,.13,.34,.17,g*.35);l(g*.62,43.72,.26,.1,.15,g*.5);l(g*.84,43.5,.1,.16,.12);l(g*.46,42.9,.14,.2,.15,-g*.5);l(g*.3,42.66,.24,.09,.14,g*.2);l(g*.52,46.0,.1,.3,.1);l(g*.52,45.5,.07,.2,.08)}});
    // balcony
    stone();B.bake=true;const q=.72;K.slab;for(const[a,z,y0,y1,d]of[[c-1.95,c+1.95,37.3,37.56,q],[c-1.85,c+1.85,37.14,37.3,q-.12]])box(F,a,z,y0,y1,-1.3,d,'flrtb');for(const g of[-1,1]){box(F,c+g*.98-.3,c+g*.98+.3,36.58,37.16,0,.62,'flrb');box(F,c+g*.98-.24,c+g*.98+.24,36.2,36.6,0,.3,'flrb')}B.bake=false;
    const Y=37.56,T=[24,26,28];iron(F,c-1.85,c+1.85,Y,.98,q-.07,T);for(const g of[-1,1]){const a=F.at(c+g*1.85,-.3),b=F.at(c+g*1.85,q-.07),G=g>0?fr(a.slice(0,2),b.slice(0,2)):fr(b.slice(0,2),a.slice(0,2));iron(G,0,G.L,Y,.98,0,T)}
    pl(T);box(F,c-1.88,c+1.88,Y+.96,Y+1.02,q-.11,q-.03,'flrtb');if(!low)fine(F,c,()=>{K.ring(F,c,Y+.48,.2,.26,q-.06,q-.02,12);box(F,c-1.85,c+1.85,Y+.1,Y+.14,q-.09,q-.05,'ftb')});at(F,c)}
  // ------------------------------------------------------------ what fills an opening at street level
  function foot(e,p){const F=e.F,c=(p.a+p.z)/2,w=p.z-p.a,y=gy(e,c+e.s0),k=p.k,d=-.3,DKW=[30,30,32];at(F,c);stone(.95);jamb(F,{...p,y0:Math.max(p.y0,y-.3)},0,d);
    const S=(o={})=>shop(F,p.a,p.z,p.y0,o.top||p.y1,{d,dep:o.dep||1.7,back:o.back,floor:o.floor,ceil:o.ceil,e:o.e??30,n:o.n||Math.max(1,Math.round(w/2.2)),frame:DKW,tr:o.tr,spots:o.spots,fill:o.fill});
    const shelves=(D,col,n0=5)=>{if(low)return;at(F,c);for(let i=0;i<n0;i++){const h=p.y0+.75+i*.42;pl([70,64,58]);box(F,p.a+.2,p.z-.2,h,h+.03,D+.02,D+.34,'ftb');let x=p.a+.3,j=i*3;while(x<p.z-.45){pl(col[j++%col.length]);B.emis=26;box(F,x,x+.3,h+.03,h+.17,D+.06,D+.3,'ft');x+=.55}}B.emis=0;at(F,c)};
    const shoes=[[226,224,220],[60,62,68],[190,60,54],[206,204,198],[90,110,140],[232,232,230]];
    if(/^fl/.test(k)){const top=p.y1-.95;pl([30,30,32]);at(F,c);B.panel(F,p.a,p.z,top,p.y1,-.16);box(F,p.a,p.z,top-.05,top+.03,-.3,-.1,'fb');S({top,back:[74,66,60],ceil:[54,50,48],floor:[120,112,104],e:26,n:k==='fl'?5:k==='fl2'?8:4,fill:D=>shelves(D,shoes)});
      pl([28,26,26]);box(F,p.a,p.z,y-.3,y+.5,d-.05,-.1,'ft');const r=[232,24,32],sc=k==='fl'?c+.4:k==='fl2'?c-.4:c;B.emis=150;if(ctx.logo&&k!=='fl2b')footlocker(F,sc,k==='fl3'?2.6:3.7,r);B.emis=0;
      if(k==='fl2'){pl([30,60,190]);B.emis=130;B.panel(F,p.a+3.6,p.a+7.4,31.05,31.35,-.24);B.emis=0}return}
    if(/^pret/.test(k)){S({back:[150,120,88],e:30,n:2,tr:[31.2],fill:D=>{pl([70,40,34]);box(F,p.a+.1,p.z-.1,p.y0,p.y0+1.05,D+.1,D+.7,'ft');if(!low)for(let x=p.a+.4;x<p.z-.3;x+=.7){pl([206,160,96]);B.emis=40;box(F,x,x+.4,p.y0+1.05,p.y0+1.3,D+.2,D+.6,'flrt')}B.emis=0}});pl([60,26,30]);box(F,p.a,p.z,y-.2,p.y0,d,-.12,'ft');return}
    if(/^itsu/.test(k)){S({back:[196,128,70],e:44,n:k==='itsud'?2:3,fill:D=>{if(!low)for(let x=p.a+.3;x<p.z-.3;x+=.5)for(let h=0;h<3;h++){pl([[196,120,84],[206,180,110],[120,140,92],[214,208,196]][(h*2+Math.round(x*2))%4]);B.emis=22;box(F,x,x+.34,29.1+h*.5,29.36+h*.5,D+.05,D+.35,'ft')}B.emis=0}});pl([214,40,66]);box(F,p.a-.02,p.z+.02,p.y1-.32,p.y1-.04,d,.06,'flrtb');if(k==='itsu'){pl(BLK);box(F,p.a,p.z,y-.2,p.y0,d,-.12,'ft')}
      const t=words(F,'itsu',c+(k==='itsu'?.2:0),32.82,k==='itsu'?1.0:.8,.03,[40,40,42],'round');return}
    if(k==='mil'||k==='tube'||k==='money'){ // iron louvres in the head of each opening
      const q=31.72;pl([20,20,22]);B.panel(F,p.a,p.z,q,p.y1,-.2);if(!low)fine(F,c,()=>{pl([52,52,54]);for(let h=q+.08;h<p.y1-.05;h+=.11)box(F,p.a,p.z,h,h+.05,-.2,-.13,'ftb')});at(F,c);const y0=y-.02;
      if(k==='mil'){shop(F,p.a,p.z,y0,30.9,{d,dep:1.4,back:[176,140,90],e:40,n:1,glass:0,frame:DKW});pl([70,48,38]);box(F,p.a,p.z,30.85,q,d,-.08,'fb');const t=words(F,'Millie’s Cookies',c,31.28,.72,-.06,WH,'script',w*.86);pl([206,32,46]);const x=p.a-.55;at(F,x);K.disc(F,x,31.2,.46,.14,18);K.arc(F,x,31.2,[[.46,.14],[.46,0]],18,0,2*Math.PI);words(F,'M',x,31.2,.62,.16,WH,'script');pl([40,36,34]);B.q(F,[p.a,30.85,0],[p.z,30.85,0],[p.z,30.55,1.3],[p.a,30.55,1.3],[0,.97,.22],'t');B.q(F,[p.a,30.84,0],[p.z,30.84,0],[p.z,30.54,1.3],[p.a,30.54,1.3],[0,-.97,-.22],'t');box(F,p.a,p.z,30.3,30.56,1.28,1.3,'f');pl([120,86,58]);box(F,p.a+.1,p.z-.1,y,y+1.05,-.6,-.1,'ft');return}
      if(k==='money'){shop(F,p.a,p.z,y0,30.55,{d,dep:1.5,back:[120,130,150],e:40,n:2,frame:DKW});pl([10,72,176]);B.emis=90;box(F,p.a+.02,p.z-.02,30.55,q-.02,d,.1,'flrtb');B.emis=0;words(F,'CHANGE',c-.25,31.38,.62,.12,WH,'heavy');words(F,'MONEY',c-.25,30.93,.62,.12,WH,'heavy');if(!low)for(let i=0;i<4;i++){pl([[30,110,210],[220,226,236]][i%2]);B.panel(F,p.z-.62,p.z-.1,31.5-i*.24-.18,31.5-i*.24,.12)}return}
      station(e,p,y0,q);return}
    if(k==='rw'){stone(.93);sash(F,p,{frame:LT,dep:.3,t:1,sill:1});if(!low)fine(F,c,()=>{pl([40,42,46]);B.panel(F,p.a,p.z,32.02,32.62,.012);stone(.9);box(F,p.a-.08,p.z+.08,31.94,32.02,0,.06,'ftb');box(F,p.a-.08,p.z+.08,32.62,32.7,0,.06,'ftb')});return}
    if(k==='sd'||k==='door'){pl([46,44,44]);B.panel(F,p.a,p.z,y-.1,p.y1,d);if(k==='door'){pl([220,180,110]);B.emis=70;B.panel(F,p.a+.1,p.z-.1,y,p.y1-.1,d+.01);B.emis=0;pl(BLK);box(F,c-.04,c+.04,y,p.y1,d,d+.06,'flr')}return}
    if(k==='dark'){pl([34,32,34]);B.panel(F,p.a,p.z,p.y0-.5,p.y1,d);return}
    // under the canopy: glass doors of the hotel in warm stone
    shop(F,p.a,p.z,y-.02,p.y1,{d,dep:2.4,back:[120,96,70],e:36,n:k==='rev'?2:3,frame:[34,30,28],tr:[y+2.3],floor:[150,138,120]})}
  function footlocker(F,c,W,r){const e=ctx.logo(70,0),f=ctx.logo(70,1);words(F,'Foot Locker',c,32.84,W>3?.95:.62,.06,r,'heavy',W)}
  // ------------------------------------------------------------ Marble Arch station: open hall, blue box sign on a canopy, the roundel on its white mast
  function station(e,p,y0,q){const F=e.F,c=(p.a+p.z)/2,w=p.z-p.a;
    K.hall(F,p.a,p.z,31.0,6.5,{d:-.3,wall:[186,164,112],floor:[120,118,114],ceil:[150,148,140],e:34});at(F,c);pl([24,26,30]);B.panel(F,p.a,p.z,31.0,q,-.28);
    // at the back: ticket gates and the head of the stairs, lit
    at(F,c,low?'hero':'hi');pl([60,62,66]);for(let i=0;i<5;i++){const s=p.a+.35+i*(w-.7)/4;box(F,s-.12,s+.12,y0,y0+1.02,-5.2,-3.9,'flrt')}pl([24,34,120]);B.emis=60;box(F,p.a+.4,p.z-.4,30.1,30.42,-5.3,-5.2,'f');B.emis=0;words(F,'Central line',c,30.26,.26,-5.18,WH,'hum');if(!low){pl([190,192,194]);for(const s of[p.a+.06,p.z-.14])box(F,s,s+.08,y0,31,-.34,-.24,'flr')}
    at(F,c);const D=1.75,a=p.a-.05,z=p.z+.05,N=[18,22,62];B.bake=true;pl(N);box(F,a,z,30.98,31.5,-.3,D,'flrt');pl([168,170,172]);B.q(F,[a,30.98,-.3],[z,30.98,-.3],[z,30.98,D],[a,30.98,D],[0,-1,0],'t',[.7,.7,.85,.85]);B.bake=false;B.emis=120;pl([255,250,236]);for(const s of[c-1.3,c,c+1.3])B.q(F,[s-.1,30.97,.5],[s+.1,30.97,.5],[s+.1,30.97,1.3],[s-.1,30.97,1.3],[0,-1,0],'t');B.emis=0;
    pl([150,154,160]);box(F,a-.02,z+.02,31.47,31.53,-.3,D+.02,'flrtb');box(F,a-.02,z+.02,30.95,31.0,D-.05,D+.02,'flrtb');
    const sgn=(G,c,W)=>{at(G,c);B.emis=110;words(G,'MARBLE ARCH STATION',c,31.235,.46,.012,WH,'hum',W);B.emis=0},o=F.at(a,D),x=F.at(z,D),G=fr([o[0],o[1]],[x[0],x[1]]);sgn(G,G.L/2,G.L*.9);
    if(!low)for(const g of[1,-1]){const u=F.at(g>0?z:a,g>0?D:.05),v=F.at(g>0?z:a,g>0?.05:D),J=fr([u[0],u[1]],[v[0],v[1]]);at(J,.5);B.emis=110;words(J,'STATION',J.L/2,31.235,.4,.012,WH,'hum',J.L*.86);B.emis=0}
    const s=p.z-1.1,m=F.at(s,D-.12);B.sel(m[0],m[1],'hero');pl([232,232,232]);B.lathe(m[0],m[1],[[.075,31.5],[.075,33.2],[.03,33.25],[.03,34.9],[0,34.95]],8);const hd=Math.atan2(F.tx,F.ty)*180/Math.PI;K.roundel(m[0],m[1],32.55,hd,.56,{t:.07});B.flag=0;ctx.glow.push([m[0],m[1],32.5,.35])}
  // ------------------------------------------------------------ Oxford Street and the west stone end: bands of lettering
  const eS=R.find(e=>e.k==='main'),eW=R.find(e=>e.k==='wst'),PR=[112,26,40];
  for(const[e,a,z,cs]of[[eS,1.0,11.1,[3.35,8.8]],[eW,61.5,69.2,[66.7]]]){const F=e.F,u=a-e.s0,v=Math.min(z-e.s0,e.L);at(F,(u+v)/2);pl(PR);B.box(F,u,v,32.3,33.16,0,.1,'flrtb');for(const c of cs)K.brandMark(F,0,c-e.s0,32.73,3.4,.4,.112,PR,WH)}
  {const F=eS.F,c=22.3-eS.s0;at(F,c);pl([226,214,40]);box(F,c-.34,c+.34,32.6,33.05,.1,.16,'flrtb')}
  // ------------------------------------------------------------ west front: canopy, screen wall, balcony with the arms, flags and names
  {const e=R.find(q=>q.k==='ws'),L0=K.line(WN,WS),P=(s,d)=>L0.P(s,d),F=fr(P(0,0),P(L0.L,0));const a=32.4,z=53.8,X=1.75;at(F,41);
    B.bake=true;stone(.93);box(F,37.4,54.3,32.2,35.1,-.3,.38,'flrt');box(F,33.9,37.4,32.2,34.3,-.3,.3,'flrt');some(F,37.4,54.3,[[.38,34.9],[.46,34.94],[.46,35.08],[.3,35.12]]);
    pl([146,134,114]);box(F,a,z,31.5,32.1,0,X,'flr');set(MAT.LEAD,[120,118,112]);B.q(F,[a,32.1,0],[z,32.1,0],[z,32.1,X],[a,32.1,X],[0,1,0],'t');pl([214,160,84]);B.emis=70;B.q(F,[a,31.5,0],[z,31.5,0],[z,31.5,X],[a,31.5,X],[0,-1,0],'t',[.8,.8,1,1]);B.emis=0;B.bake=false;
    const GD=[126,112,90];pl(GD);box(F,a-.03,z+.03,31.44,31.56,X-.06,X+.03,'flrtb');box(F,a-.03,z+.03,32.02,32.14,X-.06,X+.03,'flrtb');
    if(!low){at(F,40,'hi');pl([120,88,46]);for(let s=a+.9;s<z;s+=1.9)box(F,s-.02,s+.02,31.47,31.5,.1,X-.1,'flrb')}at(F,38);words(F,'THE CUMBERLAND',41,32.5,.62,X-.1,[150,110,48],'serif',4.3);
    pl([34,34,36]);for(const c of[39.4,41.45,43.5,45.55])B.panel(F,c-.88,c+.88,32.85,33.4,.385);
    // balcony
    stone();B.bake=true;const c=43.9,q=1.3;box(F,c-3.1,c+3.1,36.4,37.65,.5,q,'flrtb');some(F,c-3.1,c+3.1,[[q,36.4],[q+.1,36.5],[q+.1,36.66],[q,36.72]]);box(F,c-2.7,c+2.7,36.1,36.4,.5,q-.25,'flrb');box(F,c-2.3,c+2.3,35.75,36.1,.5,q-.45,'flrb');B.bake=false;if(!low)fine(F,c,()=>{stone(.97);K.lump(F,c,37.25,.34,.42,.14,q);for(const g of[-1,1]){K.lump(F,c+g*.5,37.3,.24,.32,.12,q,g*.4);K.lump(F,c+g*.85,37.15,.2,.16,.1,q)}});
    for(const s of[36.3,50.4]){at(F,s);stone(.86);box(F,s-.55,s+.55,34.05,35.0,.3,.75,'flrtb');pl([30,30,34]);B.panel(F,s-.4,s+.4,34.2,34.85,.76);const A0=F.at(s,.75),A1=F.at(s+.15,3.0);pl([214,206,186]);B.sel(A0[0],A0[1],'hero');K.tube([A0[0],A0[1],34.5],[A1[0],A1[1],37.0],.045,5);const J=fr([A0[0],A0[1]],[A1[0],A1[1]]),I=fr([A1[0],A1[1]],[A0[0],A0[1]]),l=J.L,N=[36,44,92];for(const[G,g]of[[J,1],[I,-1]]){at(G,l/2);pl(N);const q=(t,v)=>[g>0?t*l:(1-t)*l,v,.01],n=[0,0,1];B.q(G,q(.28,34.95-1.9),q(.98,36.9-2.4),q(.98,36.9),q(.28,34.95),n);if(!low)words(G,'C',(g>0?.62:.38)*l,34.75,.62,.02,WH,'serif')}}
    // name on the stone beyond the canopy
    {pl([40,40,42]);for(let i=0;i<4;i++)box(F,29.5,31,33.0+i*.19,33.1+i*.19,0,.03,'ftb');const s=57.9;at(F,s);pl([26,26,28]);const e2=R.find(q=>q.k==='ws'),J=e2.F,x=s-e2.s0;K.disc(J,x,30.6,.5,.03,18);words(J,'C',x,30.58,.72,.04,WH,'serif');words(J,'THE',x-.3,29.9,.2,.02,[30,30,30],'serif');words(J,'CUMBERLAND',x,29.64,.34,.02,[30,30,30],'serif');pl([40,40,42]);for(let i=0;i<4;i++)box(J,x-1.8,x+.4,32.65+i*.2,32.75+i*.2,0,.03,'ftb')}}
  // rounded corner to Bryanston Street: a door under a gilt hood
  for(const k of['nw']){const e=R.find(q=>q.k===k),F=e.F,c=e.L/2,y=gy({...e,s0:0},c);at(F,c);pl([60,44,32]);B.panel(F,c-.95,c+.95,y-.1,30.4,.08);pl([240,196,120]);B.emis=80;B.panel(F,c-.8,c-.06,y+.1,30.2,.09);B.panel(F,c+.06,c+.8,y+.1,30.2,.09);B.emis=0;pl(Object.assign([190,150,82],{mt:.8}));box(F,c-1.2,c+1.2,30.5,30.85,0,1.0,'flrtb');pl([48,46,46]);box(F,c-.9,c+.9,31.7,32.4,0,.12,'flrtb')}
  // ------------------------------------------------------------ above the cornice: a storey set back, parapet and rail; the raised end at Edgware Road's side; the block over the middle
  const I=inset(OUT,1.55),top=57.35,side=(a,b,o)=>{const F=fr(a,b,52.8,top,{});o(F);return F},AC={0:['S',[17.4,20.7,23.9,33.6,36.9,40.2,43.45,47.7,58.75],[28.2,53.2]],2:['E',[4.7,7.4,...EBR],[]],4:['N',NBR,[]],6:['W',[...NWG,...MID,...MI2,...PW],[43.7]]};
  const LS={S:K.line(SW,SE),E:K.line(ES,EN),N:K.line(NE,NW),W:K.line(WN,WS)};
  OUT.forEach((_,i)=>{const a=I[i],b=I[(i+1)%8],F=fr(a,b,52.8,top),q=AC[i],o=[];if(q){const l=LS[q[0]],loc=s=>{const p=l.P(s);return(p[0]-a[0])*F.tx+(p[1]-a[1])*F.ty},add=(s,w)=>{const c=loc(s);if(c>.9&&c<F.L-.9)o.push(op(c,w,53.9,55.45))};q[1].forEach(s=>add(s,1.3));q[2].forEach(s=>{add(s,1.35);add(s-1.72,.52);add(s+1.72,.52)})}
    at(F,F.L/2);bake(true,()=>{stone();wall(F,0,F.L,52.8,top,o);B.mould(F,0,F.L,[[0,56.85],[.12,56.92],[.12,57.1],[0,57.18]],{m0:.3,m1:.3});B.mould(F,0,F.L,[[0,56.1],[.05,56.12],[.05,56.24],[0,56.26]],{m0:.3,m1:.3})});o.forEach((p,j)=>{at(F,p.a);stone();sash(F,p,{frame:DK,dep:.2,seed:j*31+i*7})});
    if(!low||i===0||i===6){at(F,F.L/2);iron(F,0,F.L,top,.75,-.25,[150,152,154])}});
  const court=inset(OUT,17);B.sel(-2490,450,'hero');set(MAT.LEAD,[132,130,126]);poly(I,top-.02,1,[[...court].reverse()]);set(MAT.BRICK,[176,164,142]);bake(true,()=>court.forEach((p,i)=>{const q=court[(i+1)%8],F=fr(q,p);if(F.L<.3)return;at(F,F.L/2);const o=[];if(F.L>6)for(let s=2;s<F.L-1.2;s+=3.1)for(const r of[...ROW,50.2,54.6])o.push(op(s,1.2,r-.75,r+.75));if(low)wall(F,0,F.L,35.6,top,[]);else{wall(F,0,F.L,35.6,top,o)}if(!low)for(const g of o)K.pane(F,g,-.02,0,LT)}));set(MAT.LEAD,[120,120,118]);B.sel(-2490,450,'hero');poly(court,35.6);
  // raised end
  const T=LS.S,block=(s0,s1,d0,d1,y0,y1,o={})=>{const Q=[T.P(s0,d1),T.P(s1,d1),T.P(s1,d0),T.P(s0,d0)];bake(true,()=>Q.forEach((p,i)=>{const F=fr(p,Q[(i+1)%4]);at(F,F.L/2);o.c?set(A,o.c):stone();wall(F,0,F.L,y0,y1,o.ops?.[i]||[]);if(o.co)B.mould(F,0,F.L,[[0,y1-.5],[.12,y1-.44],[.12,y1-.26],[0,y1-.2]],{m0:1,m1:1});(o.ops?.[i]||[]).forEach((w,j)=>{stone();sash(F,w,{frame:DK,dep:.18,seed:j*41})})}));if(o.top!==0){set(MAT.LEAD,[138,136,130]);at(fr(Q[0],Q[1]),1);poly(Q,y1)}};
  {const o=[];for(const y of[53.75,55.95])for(const[c,w]of[[2.4,1.3],[8,1.35],[6.3,.52],[9.7,.52],[12.9,1.3]])o.push(op(c-.9,w,y,y+1.3));const v=[];for(const y of[53.75,55.95])for(const c of[2.5,5.8,9])v.push(op(c,1.25,y,y+1.3));
    block(.9,15.3,-13,-.75,52.8,58.0,{ops:{0:o,3:v},co:1});
    // the low gable over its middle
    const a=3.9,z=12.2,m=8.05,F=fr(T.P(a,-.55),T.P(z,-.55)),G=fr(T.P(z,-9),T.P(a,-9)),w=z-a;bake(true,()=>{stone();for(const H of[F,G]){at(H,w/2);K.slab(H,[[0,57.9],[w,57.9],[w,59.0],[w*.62,59.7],[w*.38,59.7],[0,59.0]],-.3,.02)}for(const[u,v]of[[a,0],[z,1]]){const H=v?fr(T.P(z,-.55),T.P(z,-9)):fr(T.P(a,-9),T.P(a,-.55));at(H,1);B.panel(H,0,H.L,57.9,59)}});
    set(MAT.LEAD,[138,136,130]);const p=(s,d,h)=>[...T.P(s,d),h];B.sel(...T.P(8,-4),'hero');for(const[u,v,h0,h1]of[[a,a+w*.38,59,59.7],[a+w*.38,a+w*.62,59.7,59.7],[a+w*.62,z,59.7,59]])K.face([p(u,-.55,h0),p(v,-.55,h1),p(v,-9,h1),p(u,-9,h0)],[0,0,1]);
    if(!low){const H=fr(T.P(.9,-.75),T.P(15.3,-.75));fine(H,7,()=>{stone(.97);B.box(H,5,9.3,55.5,55.62,0,.06,'ftb');for(let i=0;i<9;i++)B.box(H,5.1+i*.48,5.36+i*.48,57.62,57.8,0,.08,'flrtb')})}}
  block(21.5,36.5,-15.2,-10.5,57.3,63.0,{co:1,c:[206,196,176]});block(40,57,-15.5,-9,57.3,60.2,{c:[176,172,164]});
  // flags along the parapet
  for(const s of[18.4,27,35.6,44.1,52.4]){const p=T.P(s,-1.9);flag(p[0],p[1],57.3,4.4,58)}
}
