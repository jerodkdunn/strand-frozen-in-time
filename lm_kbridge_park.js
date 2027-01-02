// Park Mansions (1897-1902), the block between Brompton Road and Knightsbridge: red brick and buff terracotta above, on the new pale stone storeys of its restoration,
// with the round open corner. Bays, levels and depths measured on photographs of 2022, 2024 and April 2026 laid square on the surveyed outline.
import{MAT}from'./builder.js?v=2b0547ed';
import{SLATE,SASH,BLK,GREY,WHITE}from'./lm_kbridge_kit.js?v=2b0547ed';
import{inset}from'./lm_picc_kit.js?v=2b0547ed';
import{corinthian}from'./orders.js?v=2b0547ed';
const TC=[182,152,112],TCD=[162,133,96],BR=[160,74,48],ST=[212,203,182],MO=[176,173,165],PIPE=[136,62,48],STEEL=[70,74,79],PAINT=[214,212,204],RUST=[150,58,44];
export const OUT=[[-2684.92,-909.44],[-2746.3,-912.07],[-2746.05,-930.31],[-2750.87,-930.51],[-2749.87,-938.44],[-2746.74,-938.72],[-2746.86,-950.61],[-2739.68,-964.11],[-2718.86,-956.45],[-2712.8,-952.85],[-2680.86,-919.28],[-2678.87,-915.73],[-2679.39,-912.34],[-2680.27,-910.75],[-2682.52,-909.71]];
const TOP=18.62,COR=19.3,W=[[20.25,22.1],[23.4,25.25],[26.9,28.75]],CORN=32.1,Z0=3.2; // Z0: where the measured front begins on this wall
const LED=[15.13,15.36];
export function park(ctx,K){const{B,low,set,bake,at,fr,wall,win,op,box,fine,pl,slab,sub,long,jamb,pane,canted,shop,text,words,round3,lid,slopes,ped,scroll,stack,vase,post,gnd,poly,mld,rod,iron,balusters,dummy}=K;
  const tc=(k=1)=>set(MAT.STUCCO,TC.map(v=>v*k)),brick=()=>set(MAT.BRICK,BR),stone=(k=1)=>set(MAT.ASHLAR,ST.map(v=>v*k)),mo=()=>set(MAT.STUCCO,MO);
    const sash=(F,c,w,y0,y1,d=.04,dep=.17)=>win(F,op(c,w,y0,y1),{d,dep,t:0,frame:SASH,fr:0});
  // ---------------------------------------------------------------- bays of the upper storeys
  // a canted bay: a..z on the wall, front with n lights, three storeys, its corbel, aprons, hoods and the balcony on its head
  function oriel(F,a,z,n=2,o={}){const P=.78,cs=.72,S=[[a,0],[a+cs,P],[z-cs,P],[z,0]],m=(a+z)/2;at(F,m);tc();
    canted(F,S,19.9,29.25,W,{m:MAT.STUCCO,c:TC,e:.13,split:[1,n,1],dep:.13,frame:SASH});
    // corbel under the bay
    mo();round3(F,S.map(([s,d],i)=>[s+(i<2?.28:-.28)*(i%3?0:1),d*.62]),[[0,COR-.25],[.1,COR-.1],[.12,COR+.05],[.3,COR+.2],[.34,COR+.42],[.27,COR+.6],[.3,COR+.66]],{tol:.1});lid(F,S,19.92,-1);
    tc();for(const[y0,y1]of W){round3(F,S,[[0,y0-.3],[.1,y0-.14],[.1,y0-.03],[.02,y0]]);round3(F,S,[[0,y1+.1],[.2,y1+.3],[.2,y1+.38],[0,y1+.5]])}
    if(!low)fine(F,m,()=>{for(const y of[22.95,26.35]){set(MAT.STUCCO,TCD);for(let i=0;i<n;i++){const w=(z-a-2*cs)/n,c=a+cs+(i+.5)*w;for(const g of[-1,1])box(F,c+g*w*.2-.13,c+g*w*.2+.13,y-.1,y+.16,P,P+.07,'flr')}}
      // shafts on the angles
      tc(1.04);for(const s of[a+cs,z-cs]){const p=F.at(s,P-.02);for(const[y0,y1]of W)B.lathe(p[0],p[1],[[.085,y0-.02],[.085,y1+.06]],5)}});
    lid(F,S,29.25,1);balc(F,S,29.25)}
  // stone parapet of turned balusters along the head of a bay
  function balc(F,S,y){tc();round3(F,S,[[0,y-.12],[.14,y+.02],[.14,y+.14],[.02,y+.16]]);round3(F,S,[[-.12,y+.9],[.1,y+.9],[.1,y+1.04],[-.12,y+1.06]]);for(let i=0;i<S.length-1;i++){const[a,b]=[S[i],S[i+1]],G=sub(F,a[0],a[1],b[0],b[1]);if(G.L<.2)continue;at(G,G.L/2);box(G,-.07,.1,y+.12,y+1.1,-.14,.05,low?'f':'flr');box(G,G.L-.1,G.L+.07,y+.12,y+1.1,-.14,.05,low?'f':'flr');if(low)B.panel(G,.1,G.L-.1,y+.16,y+.9,-.06);else balusters(G,.14,G.L-.14,y+.16,y+.9,-.05,.36,.1)}}
  // a flat bay: pairs of sashes between pilasters, bands between the storeys, the great bracketed balcony
  function flat(F,a,z,n=2,o={}){const P=.2,m=(a+z)/2,w=(z-a)/n;at(F,m);tc();const O=[];for(const[y0,y1]of W)for(let i=0;i<n;i++)O.push(op(a+(i+.5)*w,w*.62,y0,y1));
    bake(true,()=>wall(F,a,z,19.9,29.1,O,P));B.q(F,[a,19.9,0],[a,19.9,P],[a,29.1,P],[a,29.1,0],[-1,0,0],'s');B.q(F,[z,19.9,0],[z,19.9,P],[z,29.1,P],[z,29.1,0],[1,0,0],'s');
    for(const p of O){tc();win(F,p,{d:P,dep:.14,t:0,frame:SASH,fr:0})}
    tc(1.03);for(const[y0,y1]of W){mld(F,a-.05,z+.05,[[P,y0-.28],[P+.06,y0-.25],[P+.12,y0-.1],[P+.12,y0-.02],[P,y0]],{tol:.1});if(y1<28)mld(F,a-.08,z+.08,[[P,y1+.14],[P+.08,y1+.18],[P+.2,y1+.34],[P+.2,y1+.42],[P,y1+.56]],{tol:.1});
      if(!low)for(let i=0;i<=n;i++){const c=Math.min(z-.13,Math.max(a+.13,a+i*w));box(F,c-.12,c+.12,y0,y1+.14,P,P+.1,'flr');fine(F,c,()=>{box(F,c-.15,c+.15,y1-.12,y1+.02,P,P+.15,'flr')})}}
    if(!o.nb){const S=[[a-.15,0],[a-.15,1.12],[z+.15,1.12],[z+.15,0]];lid(F,S,29.24,-1);lid(F,S,29.3,1);tc();for(let i=0;i<=n;i++)scroll(F,a+.16+(z-a-.32)*i/n,27.9,29.24,P,1.05,.3);balc(F,S,29.3)}}
  // one sash in the brick with its moulded frame
  function single(F,c,w=1,o={}){at(F,c);for(const[y0,y1]of W){const p=op(c,w,y0,y1);tc();win(F,p,{d:0,dep:.18,t:0,frame:SASH,fr:0});for(const[a,z]of[[c-w/2-.24,c-w/2],[c+w/2,c+w/2+.24]])box(F,a,z,y0-.05,y1+.1,0,.09,'flr');mld(F,c-w/2-.32,c+w/2+.32,[[0,y0-.25],[.1,y0-.2],[.14,y0-.05],[0,y0]],{tol:.1});mld(F,c-w/2-.32,c+w/2+.32,[[0,y1+.1],[.08,y1+.12],[.2,y1+.3],[.2,y1+.38],[0,y1+.46]],{tol:.1});if(!low)box(F,c-.5,c+.5,y1+.5,y1+.95,0,.05,'flrt')}}
  // the stretch of wall behind the bays, loggia and cornice. L = bays [[kind,a,z,n]...]
  function upper(F,a,z,L,o={}){const O=[],LG=[];for(const[k,p,q]of L){if(k==='s')for(const[y0,y1]of W)O.push(op((p+q)/2,1,y0,y1));if(k!=='b'){const n=k==='s'?1:Math.max(2,Math.round((q-p)/1.9)),w=(q-p)/n;for(let i=0;i<n;i++)LG.push(op(p+(i+.5)*w,Math.min(1.25,w*.64),k==='s'?29.9:29.35,31.35,Math.min(.62,w*.32)))}}
    at(F,(a+z)/2);brick();bake(true,()=>wall(F,a,z,COR,CORN+.2,[...O,...LG]));
    for(const p of LG){tc();win(F,p,{d:0,dep:.32,t:0,frame:SASH,fr:0});if(!low)fine(F,(p.a+p.z)/2,()=>{tc(1.03);K.arc(F,(p.a+p.z)/2,p.y1-p.r,[[p.r,.1],[p.r+.2,.12],[p.r+.22,0]],6,0,Math.PI,p.r/((p.z-p.a)/2)||1)})}
    for(const[k,p,q,n]of L){if(k==='o')oriel(F,p,q,n);else if(k==='f')flat(F,p,q,n);else if(k==='s')single(F,(p+q)/2);else if(k==='b'){brick();const e=.34;bake(true,()=>box(F,p,q,COR,CORN,0,e,'flr'));tc();for(const y of[22.8,26.2,29.5])mld(F,p-.02,q+.02,[[e,y-.1],[e+.09,y-.02],[e+.09,y+.16],[e,y+.3]],{tol:.05})}
      if(k!=='b'){tc();at(F,p);if(!low)for(const s of[p-.22,q+.02]){for(let i=0;i<8;i++){const y=19.95+i*1.16;box(F,s-.07,s+.27,y,y+.5,0,.035,'f')}}
        // terracotta of the loggia storey
        tc();const e=.05;for(const s of[p,q])box(F,s-.17,s+.17,29.4,31.5,0,.16,low?'f':'flr')}}
    // stone bands across the brick
    tc();if(!low)for(const y of[22.6,26.1])for(let i=0;i<L.length-1;i++){const u=L[i][2],v=L[i+1][1];if(v-u>.3&&L[i][0]!=='b'&&L[i+1][0]!=='b')box(F,u,v,y,y+.28,0,.03,'f')}
    // main cornice on its brackets
    at(F,(a+z)/2);tc(.96);const C=[[0,31.5],[.07,31.55],[.1,31.72],[.18,31.8],[.24,32.2],[.66,32.3],[.72,32.45],[.84,32.52],[.84,32.66],[0,32.8]];B.mould(F,a,z,low?K.thin(C,.09):C,o.cm||{});
    if(!low){at(F,(a+z)/2,'hi');for(let s=a+.3;s<z-.2;s+=.9)box(F,s-.12,s+.11,31.84,32.28,.2,.6,'flr')}}
  // ---- attic storey: dormers with round pediments over the bays, red iron between them, slate behind
  function attic(F,L,y=32.8,o={}){for(const[k,a,z]of L){if(k==='b'||k==='s')continue;const c=(a+z)/2,w=Math.min(3.5,z-a),p=c-w/2,q=c+w/2,d=-.35;at(F,c);tc();const O=[op(c-w*.22,w*.27,y+.3,y+1.75),op(c+w*.22,w*.27,y+.3,y+1.75)];bake(true,()=>wall(F,p,q,y-.1,y+2.1,O,d));for(const[x,g]of[[p,-1],[q,1]])B.q(F,[x,y-.1,d-2.2],[x,y-.1,d],[x,y+2.1,d],[x,y+2.1,d-2.2],[g,0,0],'s');for(const e of O){tc();win(F,e,{d,dep:.16,t:0,frame:SASH,fr:0})}
      tc(1.03);if(!low)for(const s of[p+.14,c,q-.14])box(F,s-.13,s+.13,y+.1,y+1.9,d,d+.1,'flr');ped(F,c,w+.3,y+2.05,.95,d-2.2,d+.05);if(!low)fine(F,c,()=>{tc(1.05);for(const[x,r]of[[0,.3],[-.6,.2],[.6,.2]])K.lump(F,c+x,y+2.42-(Math.abs(x)*.12),r,r*.8,.14,d+.05)})}}
  // ================================================================ Brompton Road
  const run=long([OUT[9],OUT[10]],9.6,33,1),M=(s)=>s+Z0;
  const west=long([OUT[7],OUT[8]],9.6,33,1),link=long([OUT[8],OUT[9]],9.6,33,1),corner=long([OUT[10],OUT[11],OUT[12],OUT[13],OUT[14],OUT[0]],9.6,33,1),north=long([OUT[0],OUT[1]],9.6,33,1);
  const BL=[['f',-2.9,2.5,2],['o',2.9,7.9,2],['f',8.2,11.7,2],['o',12.2,16.4,2],['s',17.3,19.1],['o',19.7,23.9,2],['f',25.2,29.1,2],['o',29.7,34.2,3],['f',35.5,39.2,2],['b',39.7,41.7],['s',42,43.4]].map(([k,a,z,n])=>[k,Math.max(.1,a-.35+.35),z,n]);
  upper(run,0,run.L,BL);attic(run,BL.filter(b=>b[1]<11||b[1]>24));
  {// the tall gabled attic in the middle, with its pipes
    const a=12,z=23.9,F=run,d=-.3,y=32.7,c=17.3;at(F,c);const O=[];for(const[s,w]of[[13.6,.95],[15.4,.95],[17.5,1.05],[20.2,1.05],[22.4,.95]]){O.push(op(s,w,33.1,34.4));O.push(op(s,w,35.35,37.1))}
    set(MAT.BRICK,BR);bake(true,()=>{wall(F,a,z,y,34.85,O,d)});tc(1.06);bake(true,()=>wall(F,a,z,34.85,37.75,O,d));for(const p of O){tc();win(F,p,{d,dep:.16,t:0,frame:SASH,fr:0})}tc();mld(F,a,z,[[d,34.7],[d+.1,34.75],[d+.28,34.95],[d+.28,35.05],[d,35.12]],{tol:.08});mld(F,a,z,[[d,37.6],[d+.1,37.66],[d+.24,37.84],[d+.24,37.94],[d-.2,38]],{tol:.08});
    set(MAT.BRICK,BR);slab(F,[[c+2.3,37.9],[c,40.1],[c-2.3,37.9]],d-3.2,d);tc();ped(F,c,4.5,37.95,2.1,d-3.2,d+.04,{pt:1});for(const[x,g]of[[a,-1],[z,1]]){set(MAT.STUCCO,TC);B.q(F,[x,y,d-4],[x,y,d],[x,37.9,d],[x,37.9,d-4],[g,0,0],'s')}set(MAT.LEAD,[120,122,122]);B.q(F,[a,37.95,d],[z,37.95,d],[z,38.4,d-4],[a,38.4,d-4],[0,1,0],'t');
    if(!low)for(const s of[16.1,16.5]){pl(PIPE);rod(F,[s,19.4,.16],[s,38.4,.16],.07,5);for(let h=21;h<38;h+=2.6)box(F,s-.11,s+.11,h,h+.16,.06,.25,'flrt')}}
  for(const s of[11.95,24.5,34.9]){pl(PIPE);if(!low){rod(run,[s,19.4,.13],[s,32,.13],.07,5);at(run,s,'hi');for(let h=21;h<32;h+=2.6)box(run,s-.1,s+.1,h,h+.16,.04,.22,'flrt')}}
  // ---- the two new storeys in stone, measured from the west end of the restored front
  const BIG=[[2.6,7],[8,12.5],[17,21.5],[22.3,26.7],[27.5,31.8],[33,37.5]].map(q=>q.map(M)),NAR=[[13.7,15.6],[39.5,41.6]].map(q=>q.map(M)),X0=M(2.1),HEAD=17.9,g0=10.25;
  {const F=run,O=[...BIG,...NAR].map(([a,z])=>({a,z,y0:9.6,y1:HEAD,r:0}));at(F,F.L/2);stone();bake(true,()=>wall(F,X0,F.L,9.6,TOP,O));
    const RE=.52;for(const[i,[a,z]]of[...BIG,...NAR].entries()){const big=i<6,cafe=i<2,p={a,z,y0:9.6,y1:HEAD,r:0};at(F,(a+z)/2);
      // splayed stone frame, one step and a hollow
      stone(1.03);const st=(u,v,d0,d1)=>{B.q(F,[a+u,9.6,d0],[a+v,9.6,d1],[a+v,HEAD-v,d1],[a+u,HEAD-u,d0],[.6,0,.8],'f',[.8,.7,.7,.9]);B.q(F,[z-u,9.6,d0],[z-v,9.6,d1],[z-v,HEAD-v,d1],[z-u,HEAD-u,d0],[-.6,0,.8],'f',[.8,.7,.7,.9]);B.q(F,[a+u,HEAD-u,d0],[z-u,HEAD-u,d0],[z-v,HEAD-v,d1],[a+v,HEAD-v,d1],[0,-.6,.8],'f',[.6,.6,.45,.45])};
      st(0,.06,0,-.1);st(.06,.16,-.1,-.1);st(.16,.28,-.1,-.3);st(.28,.3,-.3,-RE);
      const A=a+.3,Z=z-.3,Y=HEAD-.3,g=Math.max(gnd(F,(a+z)/2),10)+.02;
      if(big){shop(F,A,Z,g+.55,LED[0]-.02,{d:-RE,dep:cafe?2.6:1.1,n:3,back:cafe?[150,112,82]:[44,46,50],e:cafe?40:10,floor:cafe?[120,84,58]:[50,50,52],ceil:cafe?[176,150,120]:[60,60,62],frame:[38,40,43],w:.07,spots:cafe?1:0,fill:cafe?D=>{pl([92,58,40]);box(F,A+.5,Z-.9,g+.55,g+1.55,D+.8,D+1.3,'flrt');if(!low){pl([196,40,40]);box(F,A+.3,Z-.4,g+2.6,g+3.3,D+.02,D+.1,'flrtb');for(let s=A+.7;s<Z-1;s+=.42){pl([206,170,110]);B.emis=30;box(F,s,s+.3,g+1.55,g+1.68,D+.85,D+1.2,'flrt');B.emis=0}}}:null});
        // stall board and the upper lights behind their dark grid
        set(MAT.PLAIN,[30,31,34]);box(F,A,Z,g-.3,g+.55,-RE-.05,-RE+.06,'ft');
        if(cafe){const n=low?2:4,w=(Z-A)/n;for(let k=0;k<n;k++){pl(k%2?[150,26,34]:[132,20,30]);B.emis=14;B.panel(F,A+k*w+.03,A+(k+1)*w-.03,LED[1],Y,-RE);B.emis=0;if(!low&&k===0){const c=A+(k+1)*w;text(F,'CAFE',c,Y-.55,.5,-RE+.012,[244,226,190],'heavy',1.5,30);['CHOCOLATE','DELIGHT','BAKLAVA','PASTRY'].forEach((t,j)=>text(F,t,c,Y-.98-j*.24,.19,-RE+.012,[244,226,190],'heavy',1.5,30))}if(!low){at(F,A+k*w,'hi');for(let r=0;r<5;r++)for(let q=0;q<3;q++){if(q!==0===(k%2===0)&&r>0)continue;pl([222,140,112]);const x=A+(k+.2+q*.3)*w,y=LED[1]+.2+r*.42;B.q(F,[x-.07,y,-RE+.006],[x,y-.1,-RE+.006],[x+.07,y,-RE+.006],[x,y+.1,-RE+.006],[0,0,1])}at(F,A)}}}
        else{set(MAT.PLAIN,BLK);pane(F,{a:A,z:Z,y0:LED[1],y1:Y,r:0},-RE,4,[38,40,43])}
        set(MAT.PLAIN,[38,40,43]);for(let k=0;k<=4;k++){const s=A+(Z-A)*k/4;box(F,s-.035,s+.035,LED[1],Y,-RE-.02,-RE+.07,low?'f':'flr')}box(F,A,Z,Y-.09,Y,-RE,-RE+.08,'fb')}
      else{// narrow openings: louvred shutter below, dark panel above
        set(MAT.PLAIN,[32,33,36]);B.panel(F,A-.02,Z+.02,9.9,Y,-.34);if(!low){at(F,A,'hi');for(let h=g+.1;h<LED[0]-.1;h+=.16)B.q(F,[A,h,-.3],[Z,h,-.3],[Z,h+.13,-.34],[A,h+.13,-.34],[0,.3,.95],'f',[.55,.55,1,1]);at(F,A)}}}
    // dark steel shelf right along the front, carried round the corner
    // pairs of slender steel posts from plinth to cornice, and the fine double joints
    if(!low)fine(F,M(20),()=>{for(const s of[3.2,8.4,17.9,23,28.2,33.5]){set(MAT.PLAIN,STEEL);for(const e of[0,.34])box(F,M(s+e)-.03,M(s+e)+.03,10.2,TOP,-.02,.07,'flr')}pl([168,160,142]);for(const e of[38.45,38.75])box(F,M(e)-.008,M(e)+.008,10.9,TOP,0,.004,'f');for(const h of[12.3,14.1,16.6])for(const[a,z]of[[7.05,7.95],[12.55,13.65],[15.65,16.95],[21.55,22.25],[26.75,27.45],[31.85,32.95],[37.55,39.45]])box(F,M(a),M(z),h-.007,h+.007,0,.003,'f')});
    // black plinth
    let u=X0;set(MAT.GRANITE,[40,41,44]);for(const[a,z]of[...BIG,...NAR].sort((p,q)=>p[0]-q[0])){box(F,u,a,9.6,g0+.62,0,.05,'ftlr');u=z}box(F,u,F.L,9.6,g0+.62,0,.05,'ftl');
    at(F,M(40.5));pl([242,242,240]);box(F,M(40.5)-.75,M(40.5)+.75,18.02,18.42,0,.03,'flrtb');words(F,'BROMPTON ROAD',M(40.5)-.12,18.24,.19,.034,[24,26,30],'sans',1.05);words(F,'SW1',M(40.5)+.57,18.24,.19,.034,[190,30,36],'sans',.28)}
  {// the painted block between the doorway and the cafe: two sashes over a closed black shutter
    const F=run,g=10.3,w=[op(1.35,.95,16.25,17.95),op(3.35,.95,16.25,17.95)],D={a:1.5,z:4.3,y0:9.6,y1:14.2,r:0},G=[172,173,172];at(F,2.5);set(MAT.STUCCO,G);bake(true,()=>wall(F,0,X0,9.6,TOP,[...w,D]));for(const p of w){set(MAT.STUCCO,G);win(F,p,{d:0,dep:.22,t:0,frame:SASH,fr:0});for(const s of[p.a-.1,p.z+.1])box(F,s-.08,s+.08,p.y0-.1,p.y1+.15,0,.06,'flr');mld(F,p.a-.25,p.z+.25,[[0,p.y1+.1],[.08,p.y1+.14],[.14,p.y1+.26],[0,p.y1+.34]])}jamb(F,D,0,-.4,{sill:0});set(MAT.PLAIN,[22,23,25]);B.panel(F,D.a,D.z,g+.3,D.y1,-.35);if(!low){at(F,2,'hi');for(let h=g+.4;h<D.y1-.1;h+=.2)box(F,D.a,D.z,h,h+.02,-.35,-.33,'ft');at(F,2)}set(MAT.STUCCO,G);box(F,D.a,D.z,9.6,g+.3,-.4,-.05,'ft');mld(F,0,X0,[[0,15.5],[.1,15.56],[.16,15.72],[.3,15.82],[.3,15.94],[0,16.04]],{tol:.05});mld(F,D.a-.3,D.z+.3,[[0,14.3],[.1,14.34],[.14,14.5],[0,14.56]])}
  const shelf=(F,a,z,o)=>{set(MAT.PLAIN,STEEL);at(F,(a+z)/2);B.mould(F,a,z,[[.0,LED[0]],[.16,LED[0]],[.18,LED[0]+.03],[.18,LED[1]-.02],[.16,LED[1]],[0,LED[1]]],o)};shelf(run,X0,run.L);
  const cornA=[[0,TOP],[.07,TOP+.04],[.1,TOP+.16],[.22,TOP+.26],[.34,TOP+.5],[.36,TOP+.62],[.02,TOP+.72]];
  const string=(F,a,z)=>{mo();at(F,(a+z)/2);B.mould(F,a,z,low?K.thin(cornA,.08):cornA)};string(run,0,run.L);
  // ---- hotel and cafe names
  {const F=run;at(F,M(5));for(const[u,v]of BIG.slice(0,2)){text(F,'MAZLUM',(u+v)/2,13.85,.55,-.47,[244,244,240],'heavy',2.2,70);if(!low)text(F,'LONDON',(u+v)/2+.5,13.35,.2,-.47,[244,244,240],'sans',1.2,60)}
    for(const[a,z]of BIG.slice(2)){text(F,'zedwell',(a+z)/2,13.2,.42,-.47,[226,226,224],'sans',1.9,50);if(!low)text(F,'KNIGHTSBRIDGE',(a+z)/2,12.85,.12,-.47,[200,200,198],'sans',1.3,40)}
    // grey parasols over the cafe tables
    for(const s of[3.6,6.4,10.2]){const p=F.at(M(s),1.75),g=ctx.GH(p[0],p[1]);B.sel(p[0],p[1],'hero');pl([60,62,65]);B.lathe(p[0],p[1],[[.03,g],[.03,g+2.5]],5);B.lathe(p[0],p[1],[[.22,g],[.22,g+.06],[.04,g+.08]],8);set(MAT.PLAIN,[120,122,124]);B.lathe(p[0],p[1],[[1.18,g+2.2],[1.2,g+2.32],[.04,g+2.78],[0,g+2.8]],8);ctx.colliders.push([p[0],p[1],.3]);if(low)continue;B.sel(p[0],p[1],'hi');set(MAT.PLAIN,[52,44,38]);B.lathe(p[0]+.75,p[1]-.45,[[.3,g+.72],[.3,g+.75],[.04,g+.75]],10);B.lathe(p[0]+.75,p[1]-.45,[[.2,g],[.03,g+.05],[.03,g+.72]],6)}}
  post(run);
  // ================================================================ the open corner: a dark round pier in a deep porch, the steel ring at the height of the shelf
  {const F=corner,L=F.L,c=L*.44,R=1.9,g=Math.max(10.2,gnd(F,L/2));at(F,L/2);stone();const a=.25,z=L-.25,O=[{a,z,y0:9.6,y1:17.5,r:0}];bake(true,()=>wall(F,0,L,9.6,TOP,O));mo();
    const q=(s,d)=>{const p=F.at(s,d);return[p[0],p[1]]};
    // porch: back wall, soffit
    const A=q(a,0),Zp=q(z,0),mid=[(A[0]+Zp[0])/2,(A[1]+Zp[1])/2],t=[(Zp[0]-A[0]),(Zp[1]-A[1])],l=Math.hypot(...t),n=[t[1]/l,-t[0]/l],dd=1.7,A1=[A[0]-n[0]*dd,A[1]-n[1]*dd],Z1=[Zp[0]-n[0]*dd,Zp[1]-n[1]*dd];
    bake(true,()=>{stone(.9);const G=fr(A1,Z1);at(G,G.L/2);B.panel(G,0,G.L,9.6,17.5);for(const[p,r]of[[A1,A],[Z1,Zp]]){const H=p===A1?fr(A,A1):fr(Z1,Zp);B.panel(H,0,H.L,9.6,17.5)}});
    const G=fr(A1,Z1);set(MAT.PLAIN,BLK);at(G,G.L/2);for(const s of[G.L*.28,G.L*.72])shop(G,s-1.05,s+1.05,g+.3,14.9,{d:.06,dep:.02,bake:0,n:2,back:[40,42,46],e:6,spots:0,frame:[38,40,43]});
    const inner=F.p.map((p,i)=>p);stone(.8);poly([...inner.slice(),Z1,A1],17.5);{const P=[...inner,Z1,A1];B.poly(P,[],17.5,-1,ctx.triF)}
    const cx=mid[0]+n[0]*.75,cy=mid[1]+n[1]*.75;B.sel(cx,cy,'hero');set(MAT.GRANITE,[46,47,50]);bake(true,()=>B.lathe(cx,cy,[[.62,9.6],[.62,g+.12],[.52,g+.16],[.52,17.5]],low?10:20));set(MAT.PLAIN,STEEL);B.lathe(cx,cy,[[.52,LED[0]],[.72,LED[0]],[.74,LED[0]+.03],[.74,LED[1]],[.52,LED[1]]],low?10:20);ctx.colliders.push([cx,cy,.6]);
    shelf(F,0,L);string(F,0,L);stone(1.03);B.mould(F,a,z,[[0,17.5],[.06,17.46],[.08,17.34],[0,17.3]].reverse());ctx.glow.push([cx+n[0]*.9,cy+n[1]*.9,16.8,.6]);ctx.colliders.push(['w',...A1,...Z1]);
    // upper storeys: three canted bays between brick buttresses with stone offsets
    brick();bake(true,()=>wall(F,0,L,COR,34.2,[]));tc();for(const[y,h]of[[22.75,.22],[25.75,.75],[29.7,.3]])B.mould(F,0,L,[[0,y-h/2],[.06,y-h/2],[.06,y+h/2],[0,y+h/2+.04]]);B.mould(F,0,L,[[0,33.7],[.12,33.8],[.34,34.05],[.34,34.22],[0,34.3]])}
  // corner bays stand on their own short walls so that each keeps its straight front
  const CB=[[run,run.L-.1-4.35,run.L-.1],[null],[north,.35,4.7]];
  {const o=low?0:1;oriel(run,run.L-3.3,run.L+.4,1);oriel(north,-.15,3.55,1);const a=corner.at(.9,0),b=corner.at(corner.L-.9,0),G=fr([a[0],a[1]],[b[0],b[1]]);
    const H=sub(G,2.75,3.1,7.75,3.1);at(H,H.L/2);brick();bake(true,()=>{B.panel(H,0,H.L,COR,34.2);for(const s of[0,H.L])B.q(H,[s,COR,-1.6],[s,COR,0],[s,34.2,0],[s,34.2,-1.6],[s?1:-1,0,0],'s')});lid(H,[[0,0],[H.L,0],[H.L,-1.6],[0,-1.6]],COR,-1);
    oriel(H,H.L/2-2,H.L/2+2,1);
    const butt=(F,s,e=.5)=>{at(F,s);brick();bake(true,()=>box(F,s-.42,s+.42,COR,33.4,0,e,'flrb'));tc();for(const y of[20.1,23,26.4,29.6,32.4])mld(F,s-.46,s+.46,[[e,y-.14],[e+.1,y-.04],[e+.1,y+.14],[e,y+.34]],{tol:.05});slab(F,[[s+.45,33.4],[s,34.5],[s-.45,33.4]],0,e+.05);vase(F,s,34.3,e*.5,.8)};
    butt(run,run.L-4.1);butt(H,.35);butt(H,H.L-.35);butt(north,4.35);
    // parapet with its little gables and pierced roundels
    for(const[F,a,z]of[[run,run.L-3.6,run.L+.2],[H,.4,H.L-.4],[north,0,3.9]]){const c=(a+z)/2;at(F,c);tc(.98);mld(F,a,z,[[0,30.9],[.1,31],[.3,31.3],[.3,31.45],[.05,31.6]],{tol:.07});bake(true,()=>box(F,a,z,31.5,33.7,-.3,.06,'flrt'));tc();ped(F,c,2.1,33.7,1.25,-.3,.08,{pt:1});if(!low)fine(F,c,()=>{set(MAT.STUCCO,TCD);for(const s of[-1,0,1]){const x=c+s*(z-a)*.3;K.ring(F,x,32.7,.26,.4,.06,.14,12);K.disc(F,x,32.7,.12,.12,8)}})}}
  // ================================================================ Knightsbridge front
  const NL=[['f',5.3,8.6,2],['o',9.4,13.9,3],['f',15,18.4,2],['o',18.9,23.2,2],['s',23.8,25.4],['f',26.2,29.6,2],['o',30.2,34.5,2],['f',35.6,39,2],['o',39.6,43.9,3],['s',44.6,46.2],['o',47,51.3,2],['f',52,55.5,2],['o',56.1,60.4,2]];
  upper(north,0,north.L,NL);attic(north,NL.filter(b=>b[1]<14||b[1]>34));
  {const F=north,a=16,z=33,d=-.3,c=24.5;at(F,c);const O=[];for(const s of[17.6,20.4,24.5,28.6,31.4]){O.push(op(s,1,33.1,34.4));O.push(op(s,1,35.3,37))}brick();bake(true,()=>wall(F,a,z,32.7,34.85,O,d));tc(1.06);bake(true,()=>wall(F,a,z,34.85,37.75,O,d));for(const p of O){tc();win(F,p,{d,dep:.16,t:0,frame:SASH,fr:0})}tc();mld(F,a,z,[[d,34.7],[d+.1,34.75],[d+.28,34.95],[d+.28,35.05],[d,35.12]],{tol:.08});mld(F,a,z,[[d,37.6],[d+.1,37.66],[d+.24,37.84],[d+.24,37.94],[d-.2,38]],{tol:.08});ped(F,c,4.5,37.95,2.1,d-3.2,d+.04,{pt:1});for(const[x,g]of[[a,-1],[z,1]])B.q(F,[x,32.7,d-4],[x,32.7,d],[x,37.9,d],[x,37.9,d-4],[g,0,0],'s');set(MAT.LEAD,[120,122,122]);B.q(F,[a,37.95,d],[z,37.95,d],[z,38.4,d-4],[a,38.4,d-4],[0,1,0],'t');
    if(!low)for(const s of[14.5,23.5,35.1,46.6]){pl(PIPE);rod(F,[s,19.4,.13],[s,32,.13],.07,5)}}
  {// the foot of it: stone with tall dark openings, an old white porch, then the slate-grey frame of the western shops
    const F=north,g=Math.max(10.2,gnd(F,20)),XA=17.2,XB=21.4;at(F,F.L/2);const O=[[1.3,3.1],[4.6,9],[10.2,14.6],[15.2,16.8]].map(([a,z])=>({a,z,y0:9.6,y1:HEAD,r:0})),DO=[[22.6,26.6],[28,33],[34.4,39.4],[40.8,45.8],[47.2,52.2],[53.6,58.6]].map(([a,z])=>({a,z,y0:9.6,y1:16.9,r:0})),P=op(19.3,1.5,9.6,13.1);
    stone();bake(true,()=>wall(F,0,XA,9.6,TOP,O));set(MAT.STUCCO,PAINT);const PW=op(19.3,1.15,16,18.1);bake(true,()=>wall(F,XA,XB,9.6,TOP,[P,PW]));win(F,PW,{d:0,dep:.2,t:0,frame:SASH,fr:0});set(MAT.PLAIN,[70,74,82]);bake(true,()=>{wall(F,XB,F.L,9.6,17.6,DO,.14);});set(MAT.STUCCO,PAINT);bake(true,()=>B.panel(F,XB,F.L,17.6,TOP));set(MAT.PLAIN,[70,74,82]);B.q(F,[XB,17.6,0],[F.L,17.6,0],[F.L,17.6,.14],[XB,17.6,.14],[0,1,0],'t');
    for(const p of O){stone(1.03);jamb(F,p,0,-.5,{sill:0});set(MAT.PLAIN,[36,38,42]);at(F,p.a);B.panel(F,p.a,p.z,9.9,g+.5,-.5);shop(F,p.a,p.z,g+.5,LED[0],{d:-.5,dep:1.1,n:p.z-p.a>3?3:1,back:[44,46,50],e:8,spots:0,frame:[38,40,43]});set(MAT.PLAIN,BLK);pane(F,{...p,y0:LED[1]},-.5,4,[38,40,43])}
    for(const p of DO){set(MAT.PLAIN,[62,66,74]);jamb(F,p,.14,-.6,{sill:0});shop(F,p.a,p.z,g+.35,16.9,{d:-.6,dep:1.8,n:3,tr:[14.6],back:[96,92,86],e:22,frame:[40,42,47],spots:0});set(MAT.PLAIN,[50,53,60]);box(F,p.a,p.z,9.7,g+.35,-.65,-.5,'ft')}
    // porch
    set(MAT.STUCCO,PAINT);jamb(F,P,0,-.5,{sill:0});set(MAT.PLAIN,[62,36,26]);B.panel(F,P.a,P.z,g,13.1,-.5);set(MAT.STUCCO,PAINT);for(const s of[-1.15,1.15]){box(F,19.3+s-.24,19.3+s+.24,9.7,13.3,0,.42,'flr');if(!low)scroll(F,19.3+s,13.3,14.1,.1,.62,.34)}mld(F,17.7,20.9,[[0,13.9],[.55,14.05],[.62,14.2],[.74,14.3],[.74,14.46],[0,14.6]],{tol:.05});slab(F,[[20.3,14.6],[19.3,15.4],[18.3,14.6]],0,.3);
    for(const s of[-.85,.85])box(F,19.3+s-.12,19.3+s+.12,15.8,18.3,0,.12,'flr');mld(F,18.2,20.4,[[0,18.1],[.14,18.2],[.26,18.35],[0,18.5]]);
    shelf(F,0,XA);string(F,0,F.L);post(F)}
  // ================================================================ west front towards Hans Crescent: painted shops under the old storeys
  {const F=west,L=F.L,WL=[['f',1.6,5.9,2],['o',6.7,10.8,2],['s',11.5,13.3],['f',14.5,17.9,2],['o',18.3,21.9,2]];upper(F,0,L,WL);attic(F,WL);const g=Math.max(10.2,gnd(F,8)),SH=[[2,4.35],[4.75,7.45],[7.95,10.8]],MW=[2.5,3.6,5.3,6.6,8.5,9.9,12.5,15,16.4,20.3].map(c=>op(c,c===12.5?.9:.85,15.95,17.9)),DR={a:12,z:13.3,y0:9.6,y1:14.3,r:.65},LX=[[15,18.9]];
    at(F,8);set(MAT.STUCCO,PAINT);const SO=[...SH,...LX].map(([a,z])=>({a,z,y0:9.6,y1:14.6,r:0}));const LX2={a:19.9,z:21.9,y0:9.6,y1:14.6,r:0};bake(true,()=>wall(F,0,L,9.6,TOP,[...MW,...SO,DR,LX2]));for(const p of MW){set(MAT.STUCCO,PAINT);win(F,p,{d:0,dep:.18,t:0,frame:SASH,fr:0})}
    const N=[['LONDON SOUVENIRS','LUGGAGES','PHONE ACCESSORIES'],['BRITISH RELICS'],['MONEY EXCHANGE','SOFT DRINKS','TOBACCO & VAPE']];
    SH.forEach(([a,z],i)=>{set(MAT.PLAIN,[22,70,48]);at(F,(a+z)/2);box(F,a,z,13.35,14.62,-.1,.12,'flrtb');N[i].forEach((t,k)=>text(F,t,(a+z)/2,14.62-.66+(N[i].length-1)*.2-k*.4,N[i].length>1?.3:.42,.125,[240,206,120],'serif',(z-a)*.9,40));shop(F,a,z,g+.25,13.35,{d:-.25,dep:1.6,n:2,back:[176,140,110],e:44,frame:[26,60,44],fill:D=>{if(low)return;const C=[[196,40,40],[36,60,140],[230,200,90],[220,220,220],[60,120,80]];for(let r=0;r<4;r++)for(let s=a+.15;s<z-.3;s+=.34){pl(C[(Math.round(s*7)+r*3)%5]);B.emis=20;box(F,s,s+.26,g+.5+r*.52,g+.86+r*.52,D+.1,D+.35,'flrt')}B.emis=0}});set(MAT.PLAIN,[30,64,48]);box(F,a,z,9.7,g+.25,-.3,-.18,'ft')});
    for(const[a,z]of[...LX,[19.9,21.9]]){const c=(a+z)/2;pl(BLK);at(F,c);box(F,a,z,13.9,14.6,-.05,.1,'flrtb');text(F,'LIVE & EXCLUSIVE',c,14.26,.34,.105,[240,240,238],'serif',(z-a)*.88,50);set(MAT.STUCCO,PAINT);shop(F,a,z,g+.3,13.9,{d:-.2,dep:1.2,n:2,back:[60,60,62],e:16,spots:0,frame:BLK});pl(BLK);box(F,a,z,9.7,g+.3,-.24,-.12,'ft')}
    set(MAT.GRANITE,[84,58,46]);bake(true,()=>{wall(F,11.2,14.4,9.7,15.1,[DR],.06)});jamb(F,DR,.06,-.4,{sill:0});set(MAT.PLAIN,[34,30,28]);K.back(F,DR,-.4);set(MAT.STUCCO,PAINT);for(const[a,z]of[[0,L]]){mld(F,a,z,[[0,14.75],[.1,14.8],[.18,14.98],[.3,15.06],[.3,15.16],[0,15.26]],{tol:.05})}string(F,0,L);post(F)}
  {// the old grey block with the great round doorway, between the two fronts
    const g=Math.max(10.2,gnd(link,3)),F=link,L=F.L;upper(F,0,L,[['o',1.2,5.6,2]]);at(F,L/2);const D={a:L/2-.95,z:L/2+.95,y0:9.6,y1:14.5,r:.95},w=[op(1.3,.8,16.3,17.95),op(L-1.3,.8,16.3,17.95)];set(MAT.STUCCO,PAINT);bake(true,()=>wall(F,0,L,9.6,TOP,[D,...w]));for(const p of w){set(MAT.STUCCO,PAINT);win(F,p,{d:0,dep:.18,t:0,frame:SASH,fr:0})}jamb(F,D,0,-.6,{sill:0});set(MAT.PLAIN,[64,67,72]);K.back(F,D,-.6);
    if(!low)fine(F,L/2,()=>{set(MAT.PLAIN,[78,81,86]);for(const[a,z]of[[-.82,-.06],[.06,.82]])for(const[y0,y1]of[[g+.2,g+1.3],[g+1.45,g+3]])box(F,L/2+a,L/2+z,y0,y1,-.6,-.56,'flrtb')});
    set(MAT.STUCCO,[222,220,212]);K.arc(F,L/2,D.y1-.95,[[.95,0],[.97,.12],[1.14,.16],[1.2,.08],[1.3,0]],low?8:18,0,Math.PI);
    for(const s of[-1.7,1.7]){const gr=[44,45,48];set(MAT.STUCCO,PAINT);box(F,L/2+s-.36,L/2+s+.36,9.7,g+.9,0,.62,'flrt');set(MAT.GRANITE,gr);if(low){const p=F.at(L/2+s,.34);B.lathe(p[0],p[1],[[.24,g+.9],[.2,14.3]],6)}else{set(MAT.STUCCO,PAINT);B.c=[206,204,196];corinthian(B,F,L/2+s,.34,.22,g+.9,15,{});set(MAT.GRANITE,gr);const p=F.at(L/2+s,.34);B.lathe(p[0],p[1],[[.235,g+1.25],[.205,14.35]],14)}}
    set(MAT.STUCCO,[222,220,212]);mld(F,L/2-2.2,L/2+2.2,[[0,15],[.58,15.02],[.62,15.3],[.78,15.42],[.78,15.56],[0,15.64]],{tol:.05});ped(F,L/2,4.2,15.7,.72,0,.5);if(!low)fine(F,L/2,()=>{for(const[x,r]of[[0,.24],[-.5,.16],[.5,.16],[-.9,.11],[.9,.11]])K.lump(F,L/2+x,16-Math.abs(x)*.06,r,r*.75,.14,.5)});string(F,0,L);post(F)}
  // ================================================================ the other sides, plain brick, and the roof
  const rest=[[1,2],[2,3],[3,4],[4,5],[5,6]];for(const[i,j]of rest){const F=long([OUT[i],OUT[j]],9.6,33,1.4);at(F,F.L/2);set(MAT.BRICK,[168,150,126]);const O=[];if(F.L>6)for(let s=2;s<F.L-1;s+=3)for(const[y0,y1]of[[13,15],[16.5,18.3],...W,[30,31.6]])O.push(op(s,1,y0,y1));bake(true,()=>wall(F,0,F.L,9.6,33,O));for(const p of O)win(F,p,{d:0,dep:.14,t:0,frame:SASH,fr:0});post(F)}
  {const F=long([OUT[6],OUT[7]],9.6,33,1),L=F.L,V=[['f',1.2,4.6,2],['o',5.4,9.6,2],['f',10.6,14,2]];upper(F,0,L,V);attic(F,V);const O=[];for(const c of[2,4,6.5,8.5,11.5,13.5])O.push(op(c,.9,16,17.9));const S=[[1.2,4.8],[5.6,9.4],[10.2,14]].map(([a,z])=>({a,z,y0:9.6,y1:14.5,r:0}));at(F,L/2);set(MAT.STUCCO,PAINT);bake(true,()=>wall(F,0,L,9.6,TOP,[...O,...S]));for(const p of O){set(MAT.STUCCO,PAINT);win(F,p,{d:0,dep:.18,t:0,frame:SASH,fr:0})}const g=Math.max(10.2,gnd(F,7));for(const p of S){pl([60,58,54]);box(F,p.a,p.z,9.7,g+.3,-.3,-.16,'ft');shop(F,p.a,p.z,g+.3,14.5,{d:-.22,dep:1.3,n:3,tr:[13.5],back:[130,120,104],e:26,spots:0,frame:BLK})}string(F,0,L);post(F)}
  {const P=OUT,I=inset(P,.35),J=inset(P,3.4),n=P.length;set(MAT.LEAD,[120,122,122]);B.sel(-2712,-932,'hero');for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],e=I[(i+1)%n],f=I[i];K.face([[...a,32.8],[...b,32.8],[...e,32.8],[...f,32.8]],[0,0,1])}
    bake(true,()=>{slopes(I,J,32.8,38.2);set(MAT.LEAD,[118,120,120]);B.sel(-2712,-932,'hero');B.poly(J,[],38.2,1,ctx.triF)});
    // red iron rail on the cornice
    for(const[F,L]of[[run,BL],[north,NL]]){at(F,F.L/2);let u=.2;const seg=[...L.filter(b=>b[0]==='o'||b[0]==='f').filter(b=>F===run?(b[1]<11||b[1]>24):(b[1]<14||b[1]>34)).map(b=>{const c=(b[1]+b[2])/2,w=Math.min(3.5,b[2]-b[1]);return[c-w/2,c+w/2]}),F===run?[12,23.9]:[16,33]].sort((p,q)=>p[0]-q[0]);for(const[a,z]of[...seg,[F.L-4.8,F.L]]){if(a-u>.5){iron(F,u,a,32.85,.95,-.05,RUST);pl(RUST);box(F,u,a,33.76,33.82,-.08,-.02,low?'f':'ftb')}u=z}}
    const hd=Math.atan2(run.nx,run.ny)*180/Math.PI,hn=Math.atan2(north.nx,north.ny)*180/Math.PI;for(const s of[1.2,7.9,11.4,25,35,38.9]){const p=run.at(s,-4.2);stack(p[0],p[1],hd,1.15,3.6,33.5,40.2)}for(const s of[8.9,15,35,44.2,52])if(!low||s<40){const p=north.at(s,-4.2);stack(p[0],p[1],hn,1.15,3.4,33.5,40.2)}for(const s of[6.3,14]){const p=west.at(s,-4);stack(p[0],p[1],Math.atan2(west.nx,west.ny)*180/Math.PI,1.1,3.2,33.5,39.8)}}
}
