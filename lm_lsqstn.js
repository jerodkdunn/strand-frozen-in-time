// Leicester Square station. Leslie Green's ox-blood corner block of 1906 between Charing Cross Road and Cranbourn Street: eight half-round windows, white glazed
// bands, and the brick and Portland stone offices set on top of it. Two of the ways down are doorways in it. The way in of 1935 over the road, and the one under
// the Hippodrome's canopy, are in lm_lsqstn_cx.js. Set out from eleven street photographs whose cameras were solved together with the survey outline.
import{MAT}from'./builder.js?v=4d62eca2';
import{claim,OXD,OXL}from'./lm_ug_kit.js?v=4d62eca2';
import{inset,openRing}from'./lm_picc_kit.js?v=4d62eca2';
import{tools}from'./lm_cx_kit.js?v=4d62eca2';
import{ionPilaster}from'./orders.js?v=4d62eca2';
import*as PUB from'./lm_lsqstn_pub.js?v=4d62eca2';
import*as CX from'./lm_lsqstn_cx.js?v=4d62eca2';
const N0=[-392.28,213.87],CW=[-392.58,188.42],CE=[-390.79,187.80],E0=[-362.09,206.22],KEY='lsqstn',NUM=45;
const OUT=[N0,CW,CE,E0,[-362.97,207.88],[-362.96,213.22],[-370.01,213.2],[-372.92,212.34],[-375.55,205.82],[-375.64,202.56],[-376.73,201.55],[-382.13,201.5],[-381.98,214.09]];
const OX=[51,23,24],OXH=[61,28,28],WT=[228,225,214],ST=[204,199,187],STL=[214,210,198],BR=[104,60,47],BLK=[20,20,22],SASH=[232,230,222],NEON=[255,46,34],SP=25.04,R=2.06,G=19.2,hyp=Math.hypot;
const line=(a,b)=>{const l=hyp(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l];return(s,d=0)=>[a[0]+t[0]*s+t[1]*d,a[1]+t[1]*s-t[0]*d]},pW=line(N0,CW),pE=line(CE,E0);
export function plan(ctx){const{D}=ctx;if(!D.b.some(b=>b.i===NUM))return;claim(ctx,[44,NUM],KEY,[OUT,PUB.RING]);
  openRing(D,[pW(.5,.4),pW(5,.4),pW(5,-3.5),pW(.5,-3.5)].reverse());openRing(D,[pE(19,.4),pE(19,-3.6),pE(23.4,-3.6),pE(23.4,.4)].reverse());CX.plan(ctx)}
export function build(ctx){if(!ctx.D.b.some(b=>b.i===NUM))return;const T=tools(ctx),{B,low,set,bake,fr,at,fine,mld,run,op,wall,jamb,back,pane,arc,disc,box,teeth,poly,slope,pl,blocks,archivolt,keystone,lunette,say,ring,lump,slab,room,post}=T,K0=B.bake,GH=ctx.GH;
  const FW=fr(N0,CW,G,39),FC=fr(CW,CE,G,39),FE=fr(CE,E0,G,39),P=[N0,CW,CE,E0],LW=FW.L,LC=FC.L,LE=FE.L;
  const course=(pr,o={})=>run(P,pr,{m0:1e-9,m1:1e-9,...o}),long=(F,a,z,f)=>{for(let s=a;s<z-.01;s+=6)f(s,Math.min(z,s+6))};
  // ================================================================ the glazed storey: what stands where along each street
  const W={F:FW,L:LW,arch:[8.07,12.94,17.8],trip:[3.25,22.69],fz:[5.35,20.41],pier:[[0,.46],[4.98,5.66]],
    open:[[.46,4.98,22.62,-.5]],shop:[[5.66,10.3,'ANGUS'],[10.3,15.2,'STEAK HOUSES'],[15.2,20.1,'ANGUS'],[20.1,LW,'STEAK HOUSES']]};
  const E={F:FE,L:LE,arch:[6.6,11.45,16.3,21.15,26.0],trip:[2.36,31.2],fz:[4.2,28.5],pier:[[18.42,18.95],[23.42,23.98],[28.04,28.5]],
    open:[[18.95,23.42,23.98,-.5],[23.98,28.04,23.98,-.4],[30.95,32.95,22.95,-.35]],shop:[[0,4.15,'ANGUS'],[4.15,9.0,'STEAK HOUSES'],[9.0,13.85,'ANGUS'],[13.85,18.42,'STEAK HOUSES']]};
  const lights=c=>[op(c-1.37,.5,25.06,27.02),op(c,1.2,25.06,27.02),op(c+1.37,.5,25.06,27.02)];
  for(const{F,L,arch,trip,fz,pier,open,shop}of[W,E]){
    const A=arch.map(c=>op(c,2*R,SP,SP+R,R)),T3=trip.flatMap(lights),O=open.map(([a,z,y])=>op((a+z)/2,z-a,G,y)),S=shop.map(([a,z])=>op((a+z)/2,z-a-.5,G+.9,22.14));
    at(F,L/2);bake(true,()=>{pl(OX);wall(F,0,L,G,29.28,[...A,...T3,...O,...S])});
    blocks(F,0,L,25.06,27.84,[...arch.map(c=>op(c,2*(R+.4),25,SP+R+.4,R+.4)),...trip.map(c=>op(c,3.5,25,27.75))],OX,{bw:.56,bh:.31,v:.8});
    for(const[a,z]of[[0,fz[0]],[fz[1],L]])blocks(F,a,z,28.0,28.47,[],OX,{bw:.56,bh:.235,v:.8,seed:21});
    // white glazed bands: one over the arches, one between the two mouldings below them
    const white=(a,z,h0,h1,p,d)=>{at(F,(a+z)/2);pl(WT);box(F,a,z,h0,h1,0,d,'flrtb');if(low)return;fine(F,(a+z)/2,()=>{pl([170,166,156]);for(let s=a+p;s<z-.1;s+=p)box(F,s-.006,s+.006,h0,h1,d,d+.002,'f')})};
    long(F,fz[0],fz[1],(a,z)=>white(a,z,28.02,28.46,.5,.03));
    const cs=[...arch.map(c=>[c-2.05,c+2.05]),...trip.map(c=>[Math.max(.12,c-1.95),Math.min(L-.12,c+2.15)])].sort((p,q)=>p[0]-q[0]);for(const[a,z]of cs){if(F===FE&&a>28){white(a,30.72,24.33,24.74,.52,.035);continue}white(a,z,24.33,24.74,.52,.035)}
    // small sunk blocks between the white panels, over every pier
    let x=0;for(const[a,z]of[...cs,[L,L]]){if(a-x>.12){at(F,(a+x)/2);pl(OX);box(F,x+.02,a-.02,24.3,24.78,0,.09,'flr');if(!low&&a-x>.3)fine(F,x,()=>{pl(OXH);box(F,x+.1,a-.1,24.4,24.68,.09,.11,'flrtb')})}x=z}
    for(const[i,c]of arch.entries()){at(F,c);archivolt(F,c,SP,R,.36,OX,30);lunette(F,c,SP,R,{n:10,thick:[2,5,8],trans:R*.6,d:-.24,t:.05,frame:SASH,seed:i*31+7});keystone(F,c,SP+R-.05,27.82,.26,.4,.22,OX);
      // drop of carving where two arches meet
      if(!low&&arch[i+1])fine(F,c+2.43,()=>{const m=(c+arch[i+1])/2;pl(OXH);box(F,m-.13,m+.13,SP+.02,SP+.1,0,.14,'flrtb');for(const[y,w,h]of[[.62,.15,.2],[.38,.17,.2],[.2,.12,.14]])lump(F,m,SP+y,w,h,.13,.08,y*9);lump(F,m,SP+.86,.09,.14,.1,.07,2)})}
    for(const[i,c]of trip.entries()){at(F,c);for(const[j,o]of lights(c).entries()){pl(OXD);jamb(F,o,0,-.2);pane(F,o,-.19,low?0:4,SASH,{seed:i*40+j*13});if(!low){pl(SASH);B.bake=false;const t=26.22,w=o.z-o.a;for(const[a,z]of[[o.a,o.a+.085],[o.z-.085,o.z],...(w>1?[[c-.045,c+.045]]:[])])box(F,a,z,o.y0,o.y1,-.19,-.12,'flr');for(const y of[o.y0,t,o.y1-.08])box(F,o.a,o.z,y,y+.08,-.19,-.11,'ftb')}}
      // pilasters between the lights, entablature and pediment
      pl(OX);for(const s of[-1.72,-.86,.86,1.72])box(F,c+s-.1,c+s+.1,25.06,26.9,0,Math.abs(s)>1?.05:.1,'flr');if(!low)fine(F,c,()=>{pl(OXH);for(const s of[-.86,.86]){box(F,c+s-.13,c+s+.13,25.06,25.2,0,.14,'flrt');for(const e of[-.08,.08])lump(F,c+s+e,26.86,.075,.08,.07,.1,3);box(F,c+s-.14,c+s+.14,26.92,27.0,0,.16,'flrtb')}});
      pl(OX);B.bake=true;mld(F,c-1.84,c+1.84,[[0,27.02],[.08,27.03],[.08,27.16],[.11,27.18],[.11,27.3],[.06,27.32],[.06,27.44],[.14,27.48],[.22,27.54],[.22,27.6],[0,27.63]]);
      slab(F,[[c-1.0,27.6],[c+1.0,27.6],[c,28.06]],0,.07,{edge:false});for(const e of[-1,1]){const q=[[c+e*1.16,27.6],[c+e*1.0,27.6],[c,28.06],[c,28.2]];slab(F,e>0?q.reverse():q,0,.2)}B.bake=K0}
    for(const[a,z,y,d]of open){at(F,(a+z)/2);pl(OXD);jamb(F,op((a+z)/2,z-a,G,y),0,d,{sill:0})}
    // round-fronted piers on tall feet
    for(const[a,z]of pier){const c=(a+z)/2,w=(z-a)/2,g=GH(...F.at(c,.5))-.1;at(F,c);pl(OX);B.bake=true;box(F,a,z,g,g+.72,0,.2,'flrt');box(F,a-.03,z+.03,g,g+.3,0,.24,'flrt');const[x,y]=F.at(c,.02);B.lathe(x,y,low?[[w*.8,g+.7],[w*.8,23.5],[w,23.56],[w,23.98]]:[[w*.98,g+.72],[w*.98,g+.8],[w*.84,g+.86],[w*.8,g+.92],[w*.8,23.36],[w*.9,23.4],[w*.82,23.46],[w*.84,23.6],[w*.98,23.66],[w*.98,23.72]],low?8:14);box(F,a-.06,z+.06,23.72,23.98,0,.3,'flrtb');B.bake=K0}
    for(const[a,z,t]of shop)angus(F,a,z,t)}
  // the mouldings that bind both fronts and the cut corner
  bake(true,()=>{pl(OX);course([[0,23.98],[.13,24.0],[.17,24.06],[.17,24.12],[.06,24.16],[.06,24.25],[.02,24.28],[0,24.3]]);course([[0,24.76],[.05,24.79],[.06,24.85],[.17,24.9],[.21,24.96],[.21,25.0],[0,25.05]]);course([[0,27.84],[.05,27.87],[.1,27.93],[.1,27.97],[0,28.0]]);course([[0,28.47],[.07,28.5],[.1,28.56],[.1,28.74],[.48,28.76],[.53,28.84],[.6,28.88],[.68,28.98],[.7,29.1],[-.05,29.27]])});
  for(const[F,l]of[[FW,LW],[FE,LE],[FC,LC]])long(F,0,l,(a,z)=>{at(F,(a+z)/2,'hi');pl(OX);teeth(F,a,z,28.58,28.76,.1,.44,.43,.42)});
  // ================================================================ the cut corner: a round light with its ring and drop
  {const F=FC,c=LC/2;at(F,c);bake(true,()=>{pl(OX);wall(F,0,LC,23.9,29.28);pl(BLK);B.panel(F,0,LC,22.1,23.98);pl([64,64,66]);B.panel(F,0,LC,G,22.1)});blocks(F,0,LC,25.06,27.84,[op(c,1.3,25.65,26.95)],OX,{bw:.48,bh:.31,v:.8});pl(WT);box(F,.1,LC-.1,24.33,24.74,0,.035,'flrtb');
    pl(OX);arc(F,c,26.3,low?[[.42,-.02],[.42,.1],[.62,.1],[.62,0]]:[[.42,-.1],[.42,.06],[.47,.11],[.51,.05],[.56,.05],[.6,.13],[.66,.1],[.68,0]],28,0,2*Math.PI);pl([26,30,36]);disc(F,c,26.3,.43,.012,20);
    fine(F,c,()=>{pl(SASH);for(const e of[-.14,.14]){box(F,c+e-.018,c+e+.018,25.92,26.68,.012,.03,'f');box(F,c-.38,c+.38,26.3+e-.018,26.3+e+.018,.012,.03,'f')}pl(OXH);for(const[y,w,h]of[[27.1,.13,.16],[27.36,.09,.16],[25.5,.13,.16],[25.28,.08,.12]])lump(F,c,y,w,h,.12,.05,y);box(F,c-.11,c+.11,27.48,27.56,0,.14,'flrtb');for(const e of[-1,1])lump(F,c+e*.66,26.3,.08,.12,.1,.08,4);pl([224,220,208]);slab(F,[[c-.13,25.06],[c,24.96],[c+.13,25.06],[c,25.19]].map(([s,y])=>[s,y+.05]),.0,.05)});
    // black sign, menu case under it
    at(F,c);pl(BLK);box(F,-.02,LC+.02,22.12,23.96,0,.1,'flrtb');B.emis=90;say(F,'ANGUS',c,23.28,.62,.11,[246,246,246],'hum',.92);say(F,'STEAKHOUSE',c,22.84,.33,.11,[246,246,246],'hum',.88);B.emis=60;pl([190,30,34]);box(F,c-.78,c+.78,23.0,23.025,.1,.108,'f');B.emis=0;const g=GH(...F.at(c,.5));pl([26,26,28]);box(F,.28,LC-.28,g+.25,22.0,0,.12,'flrtb');pl([88,30,26]);B.emis=26;box(F,.38,LC-.38,g+.35,21.9,.12,.126,'f');pl([150,70,40]);box(F,.5,LC-.5,g+.5,g+1.05,.126,.13,'f');pl([196,150,96]);if(!low)for(const[s,y]of[[.66,.62],[1.05,.72],[1.3,.6]])disc(F,s,g+y+.12,.12,.134,9);B.emis=40;say(F,'ANGUS',c,21.5,.3,.132,[240,236,226],'hum',.9);say(F,'Winter Specialities',c,g+1.3,.18,.132,[240,232,214],'serif',.9);B.emis=0}
  for(const[F,s]of[[FE,.35],[FW,LW-.32]]){// projecting square signs
    at(F,s);pl(BLK);box(F,s-.05,s+.05,22.86,23.84,.24,1.16,'flrtb');box(F,s-.02,s+.02,23.5,23.6,0,.26,'flrtb');for(const e of[1,-1]){const a=F.at(s+e*.055,e<0?.24:1.16),b=F.at(s+e*.055,e<0?1.16:.24),H=fr(a,b);at(H,.4);pl([236,236,234]);B.emis=50;arc(H,.46,23.42,[[.2,0],[.2,.006],[.25,.006],[.25,0]],18,0,2*Math.PI);disc(H,.46,23.38,.1,.006,10);say(H,'ANGUS',.46,23.0,.22,.006,[240,240,240],'hum',.95);B.emis=0}}
  // the steak house: black tiles, red neon, dark glass under it
  function angus(F,a,z,t){const c=(a+z)/2,g=GH(...F.at(c,.6)),w=z-a,o=op(c,w-.5,G+.9,22.14);at(F,c);pl(BLK);bake(true,()=>{box(F,a,z,23.16,23.98,0,.045,'f');for(const[p,q]of[[a,a+.25],[z-.25,z]])B.panel(F,p,q,g-.2,22.2,.045);B.panel(F,a+.2,z-.2,g-.2,g+.42,.04)});blocks(F,a,z,23.18,23.96,[],[34,34,37],{bw:.16,bh:.156,v:1.6,d:.045,g:.004});
    pl([14,14,15]);B.bake=true;box(F,a+.06,z-.06,22.14,23.16,0,.16,'flrtb');B.bake=K0;const H=.66,k=t.length<7?1:.86;pl(NEON);B.emis=150;say(F,t,c,22.8,H,.175,[255,64,48],'heavy',k);B.emis=170;for(const y of[22.24,22.34,22.44])box(F,a+.1,z-.1,y,y+.035,.16,.185,'f');B.emis=0;
    pl([30,30,32]);jamb(F,o,.04,-.28);const sh=F===FW&&t==='STEAK HOUSES'&&a>18||F===FE&&a<1;room(F,o.a,o.z,g+.02,22.14,-.3,-3.6,{wall:[60,40,32],tables:sh?0:1});B.bake=false;const n=Math.max(2,Math.round((w-.5)/1.15));pl([24,24,26]);for(let i=0;i<=n;i++){const s=o.a+(o.z-o.a)*i/n;box(F,s-.035,s+.035,g,22.14,-.3,-.2,'flr')}box(F,o.a,o.z,21.5,21.58,-.3,-.2,'ftb');box(F,o.a,o.z,g+.42,g+.52,-.3,-.18,'ftb');
    if(sh){for(const e of[-.02,.96]){at(F,c);pl([38,38,40]);box(F,c+e-.06,c+e+.03,g,21.5,-.28,-.16,'flr');pl([150,150,150]);box(F,c+e+.1,c+e+.13,g+.8,g+1.5,-.2,-.14,'flrtb')}}
    else if(!low)fine(F,c,()=>{pl([222,232,224]);B.emis=20;T.disc(F,o.a+.62,g+1.55,.38,-.28,18);B.emis=0;say(F,'ANGUS',o.a+.62,g+1.68,.13,-.27,[40,60,54],'hum',.9);say(F,'STEAKHOUSE',o.a+.62,g+1.5,.08,-.27,[40,60,54],'hum',.9)});
    post(F.at(a,-.05).slice(0,2),F.at(z,-.05).slice(0,2))}
  ways(ctx,T,FW,FE,{OX,OXH,WT});
  // ================================================================ the offices over it
  const Y=[[29.27,31.0],[32.25,33.95],[35.6,37.2]],st=()=>set(MAT.ASHLAR,ST),sl=()=>set(MAT.ASHLAR,STL);
  const UP=[[FW,LW,[[0,6.25,1,[2.47,4.2]],[6.25,10.2,0,[7.25,9.08]],[10.2,11.2,2],[11.2,15.1,0,[12.35,14.2]],[15.1,20.85,1,[17.05,18.6]],[20.85,24.3,0,[21.6,23.35]],[24.3,LW,3]],[1.0,5.78,15.62,20.3]],
    [FE,LE,[[0,.85,3],[.85,4.05,0,[1.58,3.2]],[4.05,9.25,1,[5.95,7.55]],[9.25,13.35,0,[10.35,12.05]],[13.35,14.35,2],[14.35,18.2,0,[15.42,17.12]],[18.2,19.2,2],[19.2,23.05,0,[20.27,21.97]],[23.05,24.05,2],[24.05,27.8,0,[24.98,26.82]],[27.8,LE,1,[29.95,31.72]]],[4.55,8.75,28.3,33.05]]];
  const w=.74;
  for(const[F,L,bays,pil]of UP){for(const[a,z,k,cs]of bays){const O=(cs||[]).flatMap(c=>Y.map(([p,q])=>op(c,w,p,q)));at(F,(a+z)/2);bake(true,()=>{k?st():set(MAT.BRICK,BR);wall(F,a,z,29.25,37.68,O)});
      for(const c of cs||[])for(const[i,[p,q]]of Y.entries()){const o=op(c,w,p,q);at(F,c);k?sl():set(MAT.BRICK,BR);if(!k&&!i)sl();jamb(F,o,0,-.2);pane(F,o,-.19,1,SASH,{seed:Math.round(c*17+i*41)&255});
        B.bake=true;sl();
        if(i)box(F,c-w/2-.13,c+w/2+.13,p-.13,p,0,.12,'flrtb');
        if(!i){const e=k?.16:.22;if(!low||!k)for(const s of[-1,1])box(F,c+s*(w/2+e/2)-e/2,c+s*(w/2+e/2)+e/2,29.25,q+.16,0,.06,'flrt');box(F,c-w/2,c+w/2,q,q+.16,0,.06,'fb');if(!k){box(F,c-w/2-.34,c+w/2+.34,q-.1,q+.18,0,.055,'flrtb');box(F,c-.3,c+.3,q+.16,32.12,0,.06,'flr')}else if(!low){box(F,c-.1,c+.1,q+.02,q+.4,0,.14,'flrtb');box(F,c-.3,c+.3,q+.5,32.12,0,.05,'flrtb')}}
        else if(i===1){if(!low){slab(F,[[c-.1,q-.02],[c+.1,q-.02],[c+.15,q+.44],[c-.15,q+.44]],0,.12);box(F,c-.17,c+.17,q+.42,q+.5,0,.16,'flrtb')}if(k)for(const s of[-1,1])box(F,c+s*(w/2+.07)-.07,c+s*(w/2+.07)+.07,p,q+.12,0,.045,'flr')}
        else{if(!low)for(const s of[-.36,.36])box(F,c+s-.07,c+s+.07,p-.32,p-.13,0,.09,'flrb');if(!low&&!k)box(F,c-.28,c+.28,p-.34,p-.13,0,.05,'flrb')}B.bake=K0}
      if(k===2||k===3)continue}
    // giant pilasters
    const P2=[...pil.map(c=>[c,.86]),...bays.filter(b=>b[2]===2).map(b=>[(b[0]+b[1])/2,.86])];for(const[c,q]of P2){at(F,c);sl();if(low){B.bake=true;box(F,c-q/2-.08,c+q/2+.08,29.25,29.75,0,.26,'flrt');box(F,c-q/2,c+q/2,29.75,37.2,0,.18,'flr');box(F,c-q*.62,c+q*.62,37.2,37.65,0,.28,'flrtb');B.bake=K0}else{ionPilaster(B,F,c,q,29.42,37.66,.18);sl();B.bake=true;box(F,c-q/2-.14,c+q/2+.14,29.25,29.42,0,.3,'flrt');B.bake=K0;fine(F,c,()=>{set(MAT.ASHLAR,ST.map(v=>v*.93));for(const s of[-1,1])box(F,c+s*q*.33-.03,c+s*q*.33+.03,30.2,36.8,.18,.205,'flr')})}}}
  // one window a storey in the cut corner, rusticated blocks round it
  {const F=FC,c=LC/2,O=Y.map(([p,q])=>op(c,.95,p,q));at(F,c);bake(true,()=>{st();wall(F,0,LC,29.25,37.68,O)});for(const[i,o]of O.entries()){sl();jamb(F,o,0,-.2);pane(F,o,-.19,1,SASH,{seed:i*50+9});B.bake=true;sl();if(i)box(F,o.a-.14,o.z+.14,o.y0-.14,o.y0,0,.12,'flrtb');for(const s of[o.a-.1,o.z+.1])box(F,s-.1,s+.1,o.y0,o.y1+.14,0,.05,'flr');box(F,o.a-.2,o.z+.2,o.y1,o.y1+.2,0,.06,'flrtb');if(!low)box(F,c-.11,c+.11,o.y1,o.y1+.42,0,.14,'flrtb');B.bake=K0}
    if(!low)for(const[G2,a,z]of[[FC,.02,LC-.02],[FW,24.36,LW],[FE,0,.8]])fine(G2,(a+z)/2,()=>{set(MAT.ASHLAR,ST.map(v=>v*.72));for(let y=29.7;y<37.5;y+=.42)for(const[p,q]of G2===FC?[[a,c-.72],[c+.72,z]]:[[a,z]])box(G2,p,q,y,y+.022,0,.003,'f')})}
  // entablature, and a curved pediment over each stone bay
  bake(true,()=>{sl();course([[0,37.66],[.07,37.68],[.07,37.8],[.11,37.82],[.11,37.96],[.17,37.99],[.17,38.06],[.08,38.08],[.08,38.14],[.2,38.17],[.2,38.3],[.62,38.34],[.66,38.44],[.74,38.5],[.84,38.62],[.86,38.74],[.86,38.8],[-.2,38.95]])});
  for(const[F,l]of[[FW,LW],[FE,LE],[FC,LC]])long(F,0,l,(a,z)=>{at(F,(a+z)/2,'hi');sl();teeth(F,a,z,38.16,38.36,.2,.56,.48,.45)});
  for(const[F,a,z]of[[FW,.3,6.5],[FW,14.95,20.95],[FE,3.95,9.35],[FE,27.7,LE-.1]]){const c=(a+z)/2,h=(z-a)/2,ri=1.75,Rr=(h*h+ri*ri)/2/ri,n=low?6:12,yc=38.9+ri-Rr,t0=Math.asin(h/Rr),Q=(r,i)=>{const t=-t0+2*t0*i/n;return[c+Math.sin(t)*r,yc+Math.cos(t)*r]};at(F,c);B.bake=true;st();const inn=Array.from({length:n+1},(_,i)=>Q(Rr-.5,n-i)).filter(p=>p[1]>38.92);slab(F,[[a+.3,38.9],[z-.3,38.9],...inn],-.3,.1,{edge:false});
    for(const[r0,r1,d]of[[Rr-.56,Rr-.3,.3],[Rr-.3,Rr-.14,.66],[Rr-.14,Rr+.06,.84]]){for(let i=0;i<n;i++){const p=Q(r0,i),q=Q(r0,i+1),u=Q(r1,i+1),v=Q(r1,i),m=-t0+2*t0*(i+.5)/n,N=[Math.sin(m),Math.cos(m),0];sl();B.q(F,[...p,d],[...q,d],[...u,d],[...v,d],[0,0,1]);B.q(F,[...p,-.3],[...q,-.3],[...q,d],[...p,d],[-N[0],-N[1],0],'s',[.5,.5,.6,.6]);if(r1>Rr){set(MAT.LEAD,[130,134,138]);B.q(F,[...v,d],[...u,d],[...u,-1.2],[...v,-1.2],N,'t')}}}
    B.bake=K0;// the window in it, in a carved frame
    const o=op(c,1.0,38.98,39.9);sl();pl([34,38,44]);box(F,o.a,o.z,o.y0,o.y1,.1,.104,'f');sl();for(const s of[o.a-.1,o.z+.1])box(F,s-.1,s+.1,38.95,39.95,.1,.22,'flr');box(F,o.a-.24,o.z+.24,39.9,40.04,.1,.28,'flrtb');if(!low)fine(F,c,()=>{pl(SASH);box(F,c-.03,c+.03,o.y0,o.y1,.1,.12,'f');box(F,o.a,o.z,39.42,39.47,.1,.12,'f');sl();for(const e of[-1,1]){lump(F,c+e*.86,39.5,.22,.3,.2,.1,3);lump(F,c+e*1.16,39.22,.26,.2,.18,.1,5);lump(F,c+e*1.55,39.1,.24,.14,.14,.1,6)}lump(F,c,40.16,.24,.2,.2,.14,7)})}
  // ================================================================ slate roof with its dormers, and the sides away from the street
  const RT=42.3,e=1e-3,Q=inset(OUT,[2.3,1.4,2.3,e,e,e,e,e,e,e,e,e,e]);B.sel(-386,200,'hero');B.bake=true;set(MAT.SLATE,[78,84,94]);slope(OUT,Q,38.9,RT,{skip:[3,4,5,6,7,8,9,10,11,12]});set(MAT.LEAD,[126,130,134]);poly(Q,RT);B.bake=K0;
  for(let i=3;i<OUT.length;i++){const p=OUT[i],q=OUT[(i+1)%OUT.length],a=Q[i],b=Q[(i+1)%OUT.length],F=fr(p,q,G,39);at(F,F.L/2);const wn=[];if(F.L>4.5)for(let s=1.6;s<F.L-1;s+=2.7)for(const y of[24.6,27.8,31,34.3])if(!(i===12&&y<33)&&!(i===3))wn.push(op(s,1,y,y+1.6));bake(true,()=>{set(MAT.BRICK,i===12?[132,86,62]:[150,128,102]);wall(F,0,F.L,G,38.9,wn)});for(const o of wn){set(MAT.BRICK,[120,100,80]);jamb(F,o,0,-.14);pane(F,o,-.13,0,[214,212,204])}
    // gable of wall closing the roof at either end
    const l=v=>(v[0]-p[0])*F.tx+(v[1]-p[1])*F.ty;set(MAT.BRICK,i===12?[132,86,62]:[150,128,102]);B.q(F,[0,38.9,0],[F.L,38.9,0],[l(b),RT,0],[l(a),RT,0],[0,0,1]);post(p,q)}
  for(const[F,cs]of[[FW,[8.17,13.28,22.5]],[FE,[2.4,11.2,16.27,21.12,25.9]]])for(const c of cs){at(F,c);set(MAT.LEAD,[104,110,118]);B.bake=true;box(F,c-.95,c+.95,39.0,41.0,-2.0,-.55,'flr');box(F,c-1.08,c+1.08,40.96,41.14,-2.2,-.38,'flrtb');B.bake=K0;const o=op(c,1.5,39.3,40.85);pane(F,o,-.54,low?0:1,SASH,{seed:c*9&255});if(!low)fine(F,c,()=>{pl(SASH);for(const s of[-.75,-.02,.7])box(F,c+s,c+s+.06,39.25,40.9,-.55,-.47,'flr');box(F,c-.8,c+.8,39.2,39.3,-.55,-.42,'ftb');box(F,c-.8,c+.8,40.85,40.92,-.55,-.45,'fb')})}
  // stacks over the party walls, plant behind the corner
  for(const[a,b,d,h]of[[[-388.9,212.6],[-388.9,209.6],1.1,44.2],[[-366.6,207.2],[-365.2,208.1],1,44.0],[[-384.5,207],[-384.5,200],4,43.9]]){const F=fr(a,b);at(F,F.L/2);d<2?set(MAT.BRICK,[142,90,64]):pl([122,126,130]);B.bake=true;box(F,0,F.L,RT-.05,h,-d,0,'flrt');const H=fr(F.at(F.L,-d).slice(0,2),F.at(0,-d).slice(0,2));B.panel(H,0,H.L,RT-.05,h);B.bake=K0;if(d<2){sl();box(F,-.06,F.L+.06,h-.2,h,-d-.06,.06,'flrtb');if(!low)for(let s=.35;s<F.L;s+=.55){const[x,y]=F.at(s,-d/2);pl([176,98,66]);B.lathe(x,y,[[.13,h],[.11,h+.5],[.14,h+.52],[.1,h+.54]],7)}}}
  post(CW,CE);B.bake=K0;PUB.build(ctx,T);CX.build(ctx,T)}
// the two ways down in the old building, the office door and the noodle bar at the end
function ways(ctx,T,FW,FE,C){const{B,low,at,fine,pl,box,op,jamb,pane,say,bake,blocks,ring,disc,lump,slab,arc,set,post,tube,fr,roundel}=T,{OX,OXH}=C,TAN=[196,172,128],GH=ctx.GH,K0=B.bake;
  const{hall,board,rail,lit}=CX.parts(ctx,T);
  // ---- Charing Cross Road, next to the Porcupine
  {const F=FW,a=.46,z=4.98,g=GH(...F.at(2.7,.4));hall(F,a,z,-3.9,22.66,g);at(F,2.7);pl([168,158,134]);B.bake=true;box(F,a,z,23.3,23.98,-.5,-.02,'f');B.bake=K0;board(F,.3,5.02,22.76,23.46,-.3,.2);
    pl([20,26,62]);box(F,a,a+.5,g-.1,22.64,-.5,-.06,'flr');box(F,z-.24,z,g-.1,22.64,-.5,-.06,'flr');lit(20,()=>{pl([226,178,40]);box(F,a+.5,a+.57,g,22.62,-.62,-.1,'flr');box(F,z-.31,z-.24,g,22.62,-.62,-.1,'flr')});pl([30,40,110]);box(F,a+.57,z-.31,22.4,22.64,-.62,-.3,'fb');
    // the big map, the old roundel, a passage going on to the right
    at(F,2.5);lit(40,()=>{pl([236,238,240]);box(F,1.25,2.5,g+.75,g+2.0,-3.88,-3.84,'flrtb');for(const[x,y,w,c]of[[1.4,1.5,1,[206,40,40]],[1.4,1.25,.9,[30,60,150]],[1.5,1.0,.8,[40,140,80]]]){pl(c);box(F,x,x+w,g+y,g+y+.03,-3.84,-3.835,'f')}});pl([30,30,34]);box(F,3.2,4.66,g,22.1,-3.89,-3.86,'f');lit(70,()=>{pl([250,236,190]);box(F,3.3,4.56,21.9,21.98,-3.86,-3.84,'f')});
    // notices on the pier, the gas and RVP plates
    at(F,5.3);lit(24,()=>{pl([222,206,70]);box(F,5.12,5.52,22.0,22.17,.27,.3,'flrtb');say(F,'RVP',5.32,22.085,.15,.305,[20,20,20],'hum',.9);pl([232,226,190]);box(F,5.1,5.54,21.2,21.78,.27,.3,'flrtb')});pl([214,214,210]);box(F,-.02,.36,22.1,22.34,.22,.25,'flrtb');
    const p=F.at(.3,.72);roundel(p[0],p[1],24.9,0,.5);at(F,.3);pl([60,62,66]);box(F,.22,.38,24.82,24.98,0,.3,'flrtb');
    // rails at the kerb
    rail(F.at(.6,4.3).slice(0,2),F.at(5.9,4.3).slice(0,2))}
  // ---- Cranbourn Street: the blue canopy
  {const F=FE,a=18.95,z=23.42,g=GH(...F.at(21,.4));hall(F,a,z,-4.1,22.9,g,{e:10});at(F,21);
    // glass over the canopy, in upright bars
    const o=op((a+z)/2,z-a,23.0,23.98);pane(F,o,-.16,4,[70,70,70]);pl([60,64,66]);box(F,a,z,22.96,23.04,-.3,-.05,'ftb');if(!low)for(let s=a+.37;s<z-.1;s+=.373)box(F,s-.018,s+.018,23.0,23.98,-.16,-.1,'flr');
    // wall with the old roundel facing the street
    lit(8,()=>{pl(TAN);box(F,21.5,z,g-.1,22.9,-1.5,-1.3,'flr');if(!low)fine(F,22.4,()=>{pl(TAN.map(v=>v*.7));for(let y=g+.3;y<22.6;y+=.3)box(F,21.5,z,y,y+.012,-1.3,-1.296,'f');for(let s=21.8;s<z;s+=.45)box(F,s,s+.01,g,22.6,-1.3,-1.296,'f')});pl([152,44,40]);arc(F,22.35,21.62,[[.36,-1.3],[.36,-1.24],[.52,-1.24],[.52,-1.3]],26,0,2*Math.PI);pl([44,52,84]);box(F,21.72,22.98,21.52,21.72,-1.3,-1.21,'flrtb');say(F,'UNDERGROUND',22.35,21.62,.2,-1.2,[226,214,186],'hum',.72)});post(F.at(21.5,-1.4).slice(0,2),F.at(z,-1.4).slice(0,2));
    // the canopy itself: a deep box, blue on its three sides, cream lid and edge
    const c0=18.55,c1=23.82,d=1.42,h0=22.3,h1=22.98;at(F,21);B.bake=true;pl([214,212,202]);box(F,c0-.03,c1+.03,h1,h1+.05,0,d+.05,'flrt');pl([206,204,194]);B.q(F,[c0,h0,0],[c1,h0,0],[c1,h0,d],[c0,h0,d],[0,-1,0],'t',[.45,.45,.75,.75]);pl([46,52,140]);for(const[s,n]of[[c0,-1],[c1,1]])lit(20,()=>B.q(F,[s,h0,0],[s,h0,d],[s,h1,d],[s,h1,0],[n,0,0],'s'));B.bake=K0;board(F,c0,c1,h0,h1,d-.06,d);lit(150,()=>{pl([255,246,220]);for(const s of[19.6,21.2,22.8]){box(F,s-.1,s+.1,h0-.02,h0-.002,.6,.8,'fb')}});ctx.glow.push([...F.at(21,.8).slice(0,2),h0-.15,.8]);
    const p=F.at(18.7,.86);ring(p[0],p[1],24.66,Math.atan2(F.tx,F.ty)*180/Math.PI,.5,{solid:1});at(F,18.7);pl([70,72,76]);box(F,18.62,18.78,24.6,24.72,0,.36,'flrtb')}
  // ---- No. 20: the office door, glass to the left, a dark hall to the right
  {const F=FE,a=23.98,z=28.04,g=GH(...F.at(26,.4));at(F,26);hall(F,a,z,-3.4,23.9,g+.16,{wall:[120,122,104],e:5});pl([44,44,46]);B.bake=true;box(F,a,z,g-.2,g+.17,-.5,-.02,'ft');B.bake=K0;const o=op(25.1,2.24,g+.17,23.9);set(MAT.PLAIN,[120,140,140],13);const M=B.M;B.M=B.mesh('clear');B.panel(F,o.a,o.z,o.y0,o.y1,-.5);B.M=M;B.flag=0;at(F,26);pl([150,154,156]);for(const s of[a,25.1,26.2])box(F,s,s+.05,g+.17,23.9,-.54,-.46,'flr');box(F,a,26.2,22.0,22.06,-.54,-.46,'ftb');pl([22,20,20]);box(F,26.25,z,g+.17,23.9,-1.3,-1.25,'f');pl([34,30,30]);box(F,26.5,27.5,g+.17,22.3,-1.25,-1.22,'flrt');
    lit(30,()=>say(F,'20',24.55,g+1.5,.5,-.44,[220,240,228],'hum',1));
    pl([178,182,184]);for(const[s0,s1]of[[24.1,25.3],[26.7,27.95]]){at(F,s0);for(const s of[s0,s1])tube([...F.at(s,-.1).slice(0,2),g+.1],[...F.at(s,-.1).slice(0,2),g+1.25],.025,6);tube([...F.at(s0,-.1).slice(0,2),g+1.25],[...F.at(s1,-.1).slice(0,2),g+1.25],.025,6);box(F,s0+.04,s1-.04,g+.3,g+1.1,-.11,-.09,'f');const H=fr(F.at(s1,-.1).slice(0,2),F.at(s0,-.1).slice(0,2));box(H,.04,H.L-.04,g+.3,g+1.1,-.0,.01,'f')}
    at(F,26);pl([70,68,64]);say(F,'20',26.0,24.54,.5,.062,[58,54,50],'serif',.95);say(F,'20',26.03,24.52,.5,.052,[150,146,136],'serif',.95)}
  // ---- blank red wall, then the doorway of the noodle bar under its carved panel
  {const F=FE,g=GH(...F.at(31,.4));at(F,30);blocks(F,28.5,30.62,g+.5,23.96,[],OX,{bw:.5,bh:.27,v:.8,seed:61});pl(OX);B.bake=true;box(F,28.5,30.62,g-.2,g+.5,0,.08,'flrt');for(const[a,z]of[[30.62,30.97],[32.93,33.28]]){at(F,a);pl(OX);box(F,a,z,g-.2,24.75,0,.17,'flr');box(F,a-.05,z+.05,g-.2,g+.5,0,.24,'flrt');box(F,a-.05,z+.05,23.5,23.66,0,.24,'flrtb');box(F,a-.06,z+.06,24.58,24.76,0,.26,'flrtb');arc(F,(a+z)/2,24.76,[[.02,.1],[.02,.24],[.2,.26],[.24,.22],[.24,0]],12)}B.bake=K0;
    blocks(F,33.28,FE.L-.02,g+.3,24.3,[],OX,{bw:.5,bh:.27,v:.8,seed:71});
    at(F,32);pl(OX);box(F,30.97,32.93,23.34,24.76,0,.07,'flrtb');if(!low)fine(F,32,()=>{pl(OXH);for(const[x0,x1,y0,y1]of[[31.05,32.85,23.4,23.47],[31.05,32.85,24.6,24.67],[31.05,31.12,23.4,24.67],[32.78,32.85,23.4,24.67]])box(F,x0,x1,y0,y1,.07,.13,'flrtb');const M=31.95;arc(F,M,23.62,[[.62,.07],[.62,.12],[.68,.13],[.74,.12],[.74,.07]],16,.1,Math.PI-.1);for(let i=0;i<9;i++){const t=Math.PI*(.12+.76*i/8);lump(F,M+Math.cos(t)*.9*.86,23.62+Math.sin(t)*.88,.07,.09,.06,.07,t*9)}for(const[x,y,w,h]of[[0,24.0,.07,.34],[-.2,23.95,.06,.3],[.2,23.95,.06,.3],[-.36,23.85,.07,.2],[.36,23.85,.07,.2],[-.1,23.7,.16,.06],[.14,24.12,.14,.05]])lump(F,M+x,y,w,h,.07,.07,0);for(const e of[-1,1]){lump(F,M+e*.66,23.62,.12,.1,.08,.07,3);lump(F,M+e*.76,24.5,.07,.07,.06,.07,3)}});
    pl([14,14,15]);box(F,30.97,32.93,22.95,23.34,0,.2,'flrtb');lit(150,()=>say(F,'WOK TO WALK',31.95,23.15,.34,.21,[255,112,30],'heavy',.8));
    // shutter half way up, black awning
    const o=op(31.95,1.96,g,22.95);pl([30,28,30]);box(F,o.a,o.z,g-.1,22.95,-.35,-.33,'f');if(!low)fine(F,32,()=>{pl([62,62,64]);for(let y=g+.05;y<22.1;y+=.1)box(F,31.1,32.3,y,y+.07,-.33,-.3,'fb')});pl([150,30,32]);box(F,30.72,31.0,22.0,22.34,.2,.23,'flrtb');post(F.at(28.5,-.05).slice(0,2),F.at(FE.L,-.05).slice(0,2));
    at(F,32);pl([30,30,31]);for(const n of[1,-1])B.q(F,[30.9,22.35,1.5],[FE.L-.05,22.35,1.5],[FE.L-.05,22.95,.18],[30.9,22.95,.18],[0,.9*n,.43*n],'t');B.q(F,[30.9,22.16,1.5],[FE.L-.05,22.16,1.5],[FE.L-.05,22.35,1.5],[30.9,22.35,1.5],[0,0,1]);for(const[s,n]of[[30.9,-1],[FE.L-.05,1]])B.q(F,[s,22.16,.05],[s,22.16,1.5],[s,22.35,1.5],[s,22.95,.18],[n,0,0],'s');lit(60,()=>say(F,'WOK TO WALK',33,22.255,.15,1.51,[240,120,60],'hum',.9))}
  B.bake=K0}
