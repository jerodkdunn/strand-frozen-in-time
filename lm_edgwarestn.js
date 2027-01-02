// Edgware Road Station, Bakerloo line (Leslie W. Green, 1907), survey building 20373, with The Green Man next door (15398), which shares its walls and hides its flank.
// Plan from the survey; every height and opening measured by crossing sight lines from street photographs with solved cameras. Metres above sea level.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{ug,claim,OX,OXD,OXL,FAI,IVORY,BLACK,E}from'./lm_ug_kit.js?v=9e65f2b7';
import{urn}from'./facade.js?v=9e65f2b7';
const NAVY=[9,12,32],BLUE=[17,21,76];
export const NUM=[20373,20374,15398,32278,32279];
const A=[-3310.87,1166.59],BB=[-3302.93,1156.98],S1=[-3299.65,1159.06],S2=[-3297.33,1156.17],S3=[-3286.08,1165.5],S4=[-3279.59,1171.41],E1=[-3282.84,1176.04],E2=[-3287.62,1182.85],E3=[-3291.35,1188.38],IN=[-3304.05,1180.0],PE=[-3305.65,1181.96],P2=[-3315.39,1174.3],P1=[-3315.7,1172.42],PK=[-3304.69,1172.36];
const QB=[-3293.77,1186.78];
const OUT=[A,BB,S1,S2,S3,S4,E1,E2,E3,IN,PE,P2,P1];
export function plan(ctx){claim(ctx,NUM,'stationsw',[OUT,[[-3309,1160.6],[-3303.4,1157.4],[-3305,1155],[-3311,1159]],[[-3307.5,1181.2],[-3303.5,1181.2],[-3303.5,1185.5],[-3307.5,1185.5]]])}
export function build(ctx){
  const K=ug(ctx),{B,low,set,bake,fr,at,fine,mld,run,op,wall,jamb,back,pane,arc,ring,disc,box,slab,poly,slope,pl,blocks,archivolt,keystone,lunette,cut,say,roundel,balusters,iron,lump}=K;
  B.R=null;B.ao=1;B.flag=0;B.emis=0;const G=31.7;
  // ---- the front to Edgware Road ---------------------------------------------------------------------------------------------
  const F=fr(A,BB,31.6,40.05),L=F.L,SP=36.42,R=2,C1=2.78,C2=9.68;at(F,L/2);
  const o1=op(C1,4,SP,SP+R,R,{n:low?10:24}),o2=op(C2,4,SP,SP+R,R,{n:low?10:24}),sw=op(6.12,.66,36.94,38.17),shop=op(C1,4,G-.3,35.42),door=op(6.13,1.4,G-.3,35.34,.12,{seg:1,n:6}),ent=op(C2-.03,4.1,G-.3,35.42);
  const big=[o1,o2].map(o=>({...o,a:o.a-.3,z:o.z+.3,y1:o.y1+.3,r:R+.3}));
  bake(true,()=>{pl(OX);wall(F,0,L,G-.3,39.6,[o1,o2,sw,shop,door,ent]);});
  blocks(F,0,L,SP+.02,38.86,[...big,{a:5.6,z:6.64,y0:36.8,y1:38.55,r:0}],OX,{bw:.52,bh:.27});
  // plain faience sunk panels between the piers, and the piers themselves
  const PIER=[[0,.76],[4.78,5.43],[6.83,7.58],[11.72,L]];
  for(const[a,z]of PIER){at(F,(a+z)/2);pl(OX);bake(true,()=>{box(F,a,z,32.34,35.34,0,.09,'flr');box(F,a,z,35.66,36.1,0,.11,'flr')});if(!low)blocks(fr(F.at(a,.09).slice(0,2),F.at(z,.09).slice(0,2)),0,z-a,32.55,35.3,[],OX,{bw:.4,bh:.25,seed:3+(a*7|0)});
    bake(true,()=>{pl(OX);mld(F,a-.02,z+.02,[[.09,G-.3],[.19,G-.3],[.19,32.2],[.15,32.26],[.17,32.34],[.12,32.4],[.14,32.48],[.09,32.55]],{});mld(F,a-.02,z+.02,[[.09,35.26],[.13,35.28],[.13,35.36],[.17,35.4],[.17,35.48],[.24,35.56],[.25,35.64],[.12,35.66]])});
    fine(F,(a+z)/2,()=>{pl(OXL);const b=a+.1,e=z-.1,T=.035;box(F,b,e,36.02,36.02+T,.11,.14,'fb');box(F,b,e,35.74-T,35.74,.11,.14,'ft');box(F,b-T,b,35.74-T,36.02+T,.11,.14,'flr');box(F,e,e+T,35.74-T,36.02+T,.11,.14,'flr')})}
  // white frieze panels and the mouldings above and below them
  for(const[a,z]of[[.76,4.78],[5.43,6.83],[7.58,11.72]]){at(F,(a+z)/2);set(MAT.PLAIN,FAI);B.panel(F,a,z,35.66,36.06,.03);fine(F,(a+z)/2,()=>{pl([128,122,110]);for(let s=a+.47;s<z-.2;s+=.47)B.panel(F,s-.004,s+.004,35.66,36.06,.032)});pl(OX);bake(true,()=>mld(F,a,z,[[0,35.38],[.05,35.4],[.05,35.5],[.1,35.55],[.1,35.63],[.03,35.67]]))}
  at(F,L/2);pl(OX);bake(true,()=>mld(F,0,L,[[.11,36.05],[.14,36.08],[.14,36.16],[.2,36.22],[.24,36.3],[.24,36.36],[.12,36.4],[0,36.43]]));
  // arches with their flanking blocks
  for(const c of[C1,C2]){at(F,c);archivolt(F,c,SP,R,.4);keystone(F,c,SP+R-.14,38.98,.24,.36,.2);at(F,c);lunette(F,c,SP,R,{trans:1.09,n:8,thick:[2,6],film:[176,188,182]});
    for(const g of[-1,1]){const s=c+g*2.55,w=.13;if(s-w<0||s+w>L)continue;pl(OX);box(F,s-w,s+w,SP,36.98,0,.1,'flrt');if(!low){pl(OXL);box(F,s-w-.02,s+w+.02,36.98,37.06,0,.13,'flrtb');pl(OXD);B.panel(F,s-w+.05,s+w-.05,SP+.1,36.9,.103)}}}
  // little sash between the arches
  {const a=sw.a,z=sw.z;at(F,6.1);pl(OX);jamb(F,sw,0,-.16);pane(F,sw,-.13,0,IVORY,{fw:.66});for(const[x0,x1]of[[a-.2,a],[z,z+.2]])box(F,x0,x1,36.94,38.36,0,.08,'flr');box(F,a-.26,z+.26,38.17,38.4,0,.09,'flrtb');box(F,a-.3,z+.3,38.4,38.47,0,.14,'flrtb');keystone(F,6.12,38.15,38.6,.18,.28,.17);at(F,6.1);pl(OX);mld(F,a-.28,z+.28,[[0,36.8],[.08,36.82],[.14,36.88],[.14,36.94],[0,36.95]])}
  // string under the frieze, the white frieze with its black letters, cornice on blocks
  bake(true,()=>{pl(OX);mld(F,0,L,[[0,38.84],[.03,38.86],[.03,38.94],[.07,38.98],[.07,39.03],[.11,39.09],[.11,39.13],[.02,39.15]]);set(MAT.PLAIN,FAI);B.panel(F,.1,L-.12,39.14,39.57,.02);pl(OX);B.panel(F,0,.1,39.14,39.57,.06);B.panel(F,L-.12,L,39.14,39.57,.06);
    mld(F,0,L,[[.02,39.55],[.07,39.58],[.07,39.64],[.12,39.68],[.12,39.8],[.3,39.82],[.32,39.9],[.37,39.96],[.38,40.03],[.1,40.08],[-.3,40.08]],{m0:E,m1:E})});
  fine(F,L/2,()=>{pl([150,145,132]);for(let s=.72;s<L-.3;s+=.62)B.panel(F,s-.004,s+.004,39.14,39.57,.022)});
  {const D=[24,24,26];for(const[t,a,z]of[['EDGWARE',.7,4.5],['ROAD',5.4,7.42],['STATION',8.38,11.78]]){at(F,(a+z)/2);cut(F,t,a,z,39.19,39.53,.02,D,{t:.16,th:.02})}}
  at(F,L/2,'hi');pl(OX);if(!low){const n=39,q=L/n;for(let i=0;i<n;i++){const s=(i+.5)*q;B.box(F,s-.07,s+.07,39.66,39.81,.1,.28,'flrb',.9)}}
  at(F,L/2);pl([120,122,122]);box(F,-.02,L+.02,40.03,40.1,-.35,.4,'ftlr');
  // ---- shop
  const sash=(F,a,z,y0,y1,d,c,t=.05)=>{pl(c);box(F,a,a+t,y0,y1,d-.06,d,'flr');box(F,z-t,z,y0,y1,d-.06,d,'flr');box(F,a+t,z-t,y1-t,y1,d-.06,d,'fb');box(F,a+t,z-t,y0,y0+t,d-.06,d,'ft')};
  {const a=.78,z=4.76;at(F,C1);pl([40,36,34]);jamb(F,shop,0,-.3);pl([214,214,208]);box(F,a,z,34.86,35.4,-.1,.1,'flrtb');pl([24,80,170]);B.panel(F,2.82,z-.03,34.89,35.37,.104);pl([232,234,232]);B.panel(F,a+.03,2.82,34.89,35.37,.104);
    say(F,'LYCA',1.5,35.16,.5,.126,[28,34,64],'hum',.8);say(F,'TRISHNA NEWS',3.78,35.22,.36,.126,[240,240,240],'sans',.78);fine(F,C1,()=>{say(F,'MOBILE',1.72,34.98,.18,.126,[28,34,64],'hum',.9);say(F,'OFF LICENCE · CONFECTIONERY · DRINKS',3.78,35.03,.15,.126,[240,240,240],'hum',.72);set(MAT.PLAIN,[30,170,130]);disc(F,2.24,35.16,.1,.126,14)});
    // blind box and shutter
    pl([206,204,196]);box(F,.5,4.9,34.56,34.72,0,.42,'flrtb');pl([150,152,152]);B.panel(F,a,z,34.3,34.56,-.02);fine(F,C1,()=>{pl([96,98,98]);for(let y=34.33;y<34.55;y+=.045)B.panel(F,a,z,y,y+.01,-.016)});
    const W=[226,228,226];pl(W);box(F,a,a+.08,G,34.3,-.12,.02,'flr');box(F,z-.08,z,G,34.3,-.12,.02,'flr');for(const[p,q,y0]of[[.86,2.22,32.62],[3.12,4.68,32.05]]){const g=op((p+q)/2,q-p,y0,34.3);pane(F,g,-.06,2,W,{seed:p*40|0});sash(F,p,q,y0,34.3,-.01,W);pl(p<1?[238,178,36]:W);box(F,p,q,G-.1,y0,-.1,-.01,'f')}box(F,1.5,1.56,32.62,34.3,-.06,-.02,'flr');box(F,.86,2.22,33.9,33.95,-.06,-.02,'f');
    {const g=op(2.67,.9,G+.05,34.3);pane(F,g,-.24,5,W,{seed:31});sash(F,2.22,3.12,G,34.3,-.02,W);pl(W);box(F,2.24,3.1,33.85,33.91,-.08,-.03,'fb')}say(F,'switch',1.45,32.22,.5,.014,[20,20,20],'sans',.8);
    fine(F,C1,()=>{pl([30,84,170]);const P=F.at(5.02,.12),Q=F.at(5.02,.75);const g=fr([Q[0],Q[1]],[P[0],P[1]]);box(g,0,g.L,34.1,34.62,-.06,.06,'flrtb');say(g,'OFF LICENCE',g.L/2,34.25,.2,.066,[240,240,240],'hum',.5)})}
  // ---- door to the flats
  {at(F,6.1);const W=[206,202,190];pl(W);jamb(F,door,.02,-.26);box(F,door.a,door.a+.1,G,35.3,-.2,.02,'flr');box(F,door.z-.1,door.z,G,35.3,-.2,.02,'flr');pane(F,op(6.13,1.2,34.76,35.3,.1,{seg:1,n:6}),-.14,10,W,{seed:9});box(F,5.5,6.76,34.66,34.76,-.2,.0,'ftb');
    pl([196,192,180]);B.panel(F,5.5,6.76,34.12,34.66,-.1);slab(F,[[5.54,34.44],[6.72,34.44],[6.13,34.64]],-.1,-.02);box(F,5.54,6.72,34.38,34.44,-.1,.0,'ftb');box(F,5.56,6.7,34.16,34.34,-.1,-.05,'fb');
    pl([58,38,30]);box(F,5.53,6.73,G,34.12,-.3,-.16,'f');fine(F,6.1,()=>{pl([44,28,22]);B.panel(F,6.12,6.14,G+.2,34.1,-.155);pl([72,48,38]);for(const[a,z]of[[5.62,6.06],[6.2,6.64]])for(const[h0,h1]of[[32.1,32.7],[32.85,33.3],[33.45,33.95]])box(F,a,z,h0,h1,-.16,-.135,'flrtb');pl([196,170,90]);disc(F,6.06,32.78,.03,-.12,8)});pl([130,124,114]);box(F,5.45,6.8,G-.1,G+.18,-.3,.2,'ft')}
  // ---- station entrance: an open lobby, two steps up, with the folding gates drawn back
  {const a=ent.a,z=ent.z,D=-4.6,fl=32.02;at(F,C2);pl([70,24,20]);jamb(F,ent,0,-.5,{sill:0});bake(true,()=>{set(MAT.YORK,[150,146,138]);box(F,a,z,G-.1,31.86,-.8,-.05,'ft');box(F,a,z,31.86,fl,-1.1,-.42,'ft');B.c=[96,92,86];B.q(F,[a,fl,-.9],[z,fl,-.9],[z,fl,D],[a,fl,D],[0,1,0],'t',[.8,.8,.5,.5]);
      for(const[s,g]of[[a,1],[z,-1]]){pl([32,54,44]);B.q(F,[s,fl,-.5],[s,fl,D],[s,33.5,D],[s,33.5,-.5],[g,0,0],'s',[.7,.5,.5,.7]);pl([120,114,98]);B.q(F,[s,33.5,-.5],[s,33.5,D],[s,35.4,D],[s,35.4,-.5],[g,0,0],'s',[.7,.5,.4,.6])}
      pl([104,100,90]);B.q(F,[a,35.4,-.5],[z,35.4,-.5],[z,35.4,D],[a,35.4,D],[0,-1,0],'t',[.55,.55,.35,.35]);pl([32,54,44]);B.panel(F,a,z,fl,33.5,D,[.5,.5,.6,.6]);pl([120,114,98]);B.panel(F,a,z,33.5,35.4,D,[.6,.6,.5,.5])});
    pl([236,232,214]);B.emis=150;B.flag=6;for(const d of[-1.6,-3.2])B.q(F,[a+.5,35.37,d],[z-.5,35.37,d],[z-.5,35.37,d-.16],[a+.5,35.37,d-.16],[0,-1,0],'t');B.emis=0;B.flag=0;
    pl([20,18,18]);box(F,a+.9,a+2.3,fl,34.3,D,D+.05,'f');for(const s of[2.8,3.4])box(F,a+s-.24,a+s+.24,32.6,33.9,D,D+.06,'flrt');pl([236,236,230]);B.panel(F,a+.5,z-.6,34.06,34.2,-.9);B.panel(F,a+2.6,a+3.0,32.7,33.8,D+.065);say(F,'EDGWARE ROAD',C2,34.13,.13,-.894,[20,20,24],'hum',1);
    fine(F,C2,()=>{pl([174,140,64]);for(const s of[a+.22,z-.22,a+1.62]){box(F,s-.025,s+.025,fl,34.5,-.62,-.57,'flr')}for(const s0 of[a+.04,z-.2])for(let i=0;i<4;i++){pl([64,60,54]);box(F,s0+i*.05,s0+i*.05+.012,fl,34.2,-.6,-.57,'flr')}pl([64,60,54]);box(F,a,z,34.5,34.56,-.64,-.54,'fb')});
    // boards on the piers and globe lamps
    for(const[s,c]of[[7.2,[226,226,220]],[12.08,[30,62,110]]]){at(F,s,'hi');pl([30,34,60]);box(F,s-.28,s+.28,32.72,33.62,.09,.15,'flrtb');pl(c);B.panel(F,s-.25,s+.25,32.75,33.59,.152)}
    for(const s of[7.09,11.88]){at(F,s);const p=F.at(s,.3);pl(BLACK);box(F,s-.02,s+.02,33.86,33.9,0,.3,'ftb');pl([240,214,176]);B.emis=120;B.lathe(p[0],p[1],[[.01,33.5],[.1,33.54],[.16,33.67],[.1,33.8],[.04,33.84],[.01,33.85]],low?6:12);B.emis=0;ctx.glow.push([p[0],p[1],33.67,.5])}}
  // ---- canopy: 4 m wide, 2.2 m out, blue boards on three sides, glass between ribs
  {const a=7.5,z=11.52,D=2.2,y0=35.26,y1=35.9;at(F,C2);bake(true,()=>{pl(NAVY);for(const[q]of[[0]])B.q(F,[a,y1,0],[z,y1,0],[z,y1,D],[a,y1,D],[0,1,0],'t');box(F,a,z,y0,y1,D-.1,D,'fbt');box(F,a,a+.1,y0,y1,.1,D-.1,'lrb');box(F,z-.1,z,y0,y1,.1,D-.1,'lrb')});
    pl(BLUE);const P=(s,d)=>F.at(s,d).slice(0,2),lf=fr(P(a,.1),P(a,D)),rt=fr(P(z,D),P(z,.1)),ft=fr(P(a,D),P(z,D));for(const g of[lf,ft,rt]){at(g,g.L/2);pl(BLUE);B.panel(g,.05,g.L-.05,y0+.09,y1-.07,.012);pl([10,14,40]);box(g,0,g.L,y1-.05,y1+.02,0,.05,'flrtb');box(g,0,g.L,y0-.02,y0+.05,0,.03,'flrtb')}
    say(ft,'EDGWARE ROAD STATION',ft.L/2,35.6,.36,.03,[240,240,240],'sans',.66);for(const s of[.42,ft.L-.42]){say(ft,'Bakerloo',s,35.65,.15,.03,[225,225,235],'hum',.74);say(ft,'line',s,35.55,.15,.03,[225,225,235],'hum',.74)}for(const g of[lf,rt])say(g,'EDGWARE ROAD STATION',g.L/2,35.64,.26,.03,[240,240,240],'hum',.66);
    at(F,C2);pl([176,180,172]);B.q(F,[a+.1,y0+.3,.1],[z-.1,y0+.3,.1],[z-.1,y0+.3,D-.1],[a+.1,y0+.3,D-.1],[0,-1,0],'t',[.5,.5,.8,.8]);pl([22,26,44]);for(let i=0;i<=6;i++){const s=a+.14+(z-a-.28)*i/6;box(F,s-.04,s+.04,y0+.02,y0+.3,.1,D-.1,'lrb')}box(F,a+.1,z-.1,y0+.02,y0+.3,1.1,1.18,'fb');fine(F,C2,()=>{pl([22,26,44]);for(const s of[a+.3,z-.3])box(F,s-.05,s+.05,35.0,y0+.1,0,.9,'flrb')})}
  // ---- the projecting roundel on its white pole
  {const p=F.at(6.13,.72);at(F,6.13);pl(IVORY);B.lathe(p[0],p[1],[[.035,34.88],[.035,38.1],[0,38.12]],low?4:8);const hd=Math.atan2(F.tx,F.ty)*180/Math.PI;roundel(p[0],p[1],35.89,hd,.43,{t:.09});pl([196,198,196]);box(F,6.07,6.19,35.7,36.06,0,.5,'flrtb')}
  // ---- right-hand return, and the planted wall on the side towards the flyover ------------------------------------------------
  const leaf=(p,q,h0,h1,top,o={})=>{const F=fr(p,q,h0,h1);at(F,F.L/2);bake(true,()=>{set(MAT.BRICK,[128,104,86]);B.panel(F,0,F.L,G-.2,39.95)});
    // a quilt of clumps: a bumpy sheet, darker in the hollows
    const nx=Math.max(3,Math.round(F.L/(low?.9:.24))),ny=Math.max(3,Math.round((h1-h0)/(low?1:.25))),f=(i,j)=>{const t=Math.sin(i*12.9898+j*78.233+(o.k||0))*43758.5453;return t-Math.floor(t)},S=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;return(f(i,j)*(1-u)+f(i+1,j)*u)*(1-v)+(f(i,j+1)*(1-u)+f(i+1,j+1)*u)*v};
    const tone=[[52,72,28],[66,84,34],[40,60,26],[84,92,42],[62,70,36],[48,70,38]],P=[];for(let j=0;j<=ny;j++){const r=[];for(let i=0;i<=nx;i++){const ed=(i===0||i===nx||j===0),s=F.L*i/nx,big=S(s*.7+3,j/ny*(h1-h0)*.7),d=ed?.02:.12+.38*big+.16*f(i+40,j+9),t=top(s/F.L)+.35*(S(s*1.7,77)-.5);r.push([s,h0+(Math.min(h1,t)-h0)*j/ny,d,big])}P.push(r)}
    set(MAT.GRASS,tone[0]);const id=(i,j,l)=>{const a=P[j][Math.max(0,i-1)],b=P[j][Math.min(nx,i+1)],c=P[Math.max(0,j-1)][i],e=P[Math.min(ny,j+1)][i],p=P[j][i];const X=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],Y=[e[0]-c[0],e[1]-c[1],e[2]-c[2]],n=[X[1]*Y[2]-X[2]*Y[1],X[2]*Y[0]-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]],m=Math.hypot(...n)||1,g=n[2]<0?-1:1;return B.fv(F,p[0],p[1],p[2],n[0]/m*g,n[1]/m*g,n[2]/m*g,p[0],p[1],.5+.5*Math.min(1,p[3]*1.3))};
    const V=P.map((r,j)=>r.map((p,i)=>{const u=S(p[0]*.55+20,(p[1]-h0)*.55+5)*5.99,k=Math.floor(u),t=tone[Math.min(5,k)],q=(.62+.5*f(i,j))*(.55+.6*p[3]);B.c=t.map(v=>v*q);return id(i,j)}));for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){B.tri(V[j][i],V[j][i+1],V[j+1][i+1]);B.tri(V[j][i],V[j+1][i+1],V[j+1][i])}
    if(!low){at(F,F.L/2,'hi');for(let i=0;i<F.L*(h1-h0)*11;i++){const s=F.L*f(i,3),h=h0+.3+(Math.min(h1,top(s/F.L))-h0-.1)*f(i,7),x=.25+.35*S(s*.7+3,(h-h0)*.7),a=f(i,11)*6.28,w=.06+.1*f(i,13);B.c=tone[i%6].map(v=>v*(.9+.5*f(i,5)));const ca=Math.cos(a)*w,sa=Math.sin(a)*w;B.q(F,[s-ca,h-sa,x],[s+sa*.6,h-ca*.6,x+.09],[s+ca,h+sa,x+.05],[s-sa*.6,h+ca*.6,x+.12],[.2,.35,.9],'f',[.6,1,.8,1])}}
  };
  {const g=fr(BB,S1,31.6,40.1);at(g,g.L/2);bake(true,()=>{pl(OX);B.panel(g,0,.35,G-.2,40.05)});pl([200,198,190]);box(g,.02,.14,G,39.6,0,.16,'flrt')}
  leaf(BB,S1,32,42,t=>41.7-.3*t,{k:1});leaf(S1,S2,32,41.6,t=>41.3,{k:2});
  const M1=[-3292.17,1160.45],M2=[-3290.78,1161.6];leaf(S2,M1,32,42.4,t=>41.2+1.1*Math.exp(-((t-.1)**2)*60)-.35*t,{k:3});
  {const F=fr(M1,M2,31.6,40);at(F,F.L/2);bake(true,()=>{set(MAT.BRICK,[122,86,70]);B.panel(F,0,F.L,G-.2,39.9)});leaf(M1,M2,32,36.6,t=>36.2,{k:4})}
  leaf(M2,S3,32,40.4,t=>39.5+.3*Math.sin(t*9),{k:5});
  {const F=fr(S3,S4,31.4,38.4);at(F,F.L/2);bake(true,()=>{set(MAT.BRICK,[130,104,84]);B.panel(F,0,F.L,31,36.4);pl([216,212,202]);B.panel(F,0,F.L,31,34.6,.03);box(F,0,F.L,36.3,36.42,-.3,.06,'ft')})}
  // ---- back to the car park: white paint below, stock brick above
  for(const[p,q]of[[S4,E1],[E1,E2],[E2,E3],[E2,QB]]){const F=fr(p,q,31.4,39.9);at(F,F.L/2);const top=p===S4?36.4:q===E3?36.6:39.9,W=[];if(p!==S4&&q!==E3)for(let s=1.1;s<F.L-.7;s+=1.9)W.push(op(s,.95,36.3,37.9,.12,{seg:1,n:5}));bake(true,()=>{set(MAT.BRICK,[134,92,70]);wall(F,0,F.L,35.1,top,W)});pl([222,218,208]);bake(true,()=>{B.panel(F,0,F.L,31,35.1);box(F,0,F.L,35.05,35.15,0,.05,'ftb');pl([150,146,138]);box(F,-.05,F.L+.05,top-.1,top+.05,-.3,.07,'ftb')});set(MAT.BRICK,[120,80,60]);for(const w of W){jamb(F,w,0,-.14);pane(F,w,-.14,0,[70,66,60])}}
  // ---- Bell Street: brown glazed brick, a white glazed band, red brick above ----------------------------------------------------
  {const F=fr(E3,IN,31.7,40.3),L=F.L,g0=31.85,BRW=[72,40,34],S0=2.9,o=[op(4.65,1.5,g0-.3,34.9,.75,{k:0}),op(7.8,3.0,g0-.3,35.0,.9,{k:1,seg:1}),op(11.1,1.0,33.35,34.95,.5,{k:2})],wn=[];at(F,L/2);for(const c of[4.0,5.0,7.3,8.3,10.9,11.9,13.9])wn.push(op(c,.72,37.12,38.95));
    bake(true,()=>{set(MAT.BRICK,BRW);wall(F,S0,L,g0-.3,35.62,o);set(MAT.BRICK,[216,212,200]);B.panel(F,S0,L,35.62,36.66,0);set(MAT.BRICK,[126,86,66]);wall(F,S0,L,36.66,39.7,wn);pl([108,48,40]);pl([224,220,210]);B.panel(F,0,S0,g0-.3,36.6,-.05);pl([150,146,138]);box(F,0,S0,36.5,36.66,-.35,.02,'ftb');pl([108,48,40]);mld(F,S0,L,[[0,35.5],[.06,35.54],[.06,35.64],[0,35.68]]);mld(F,S0,L,[[0,36.62],[.08,36.66],[.12,36.76],[.12,36.84],[0,36.9]]);mld(F,S0,L,[[0,39.6],[.08,39.64],[.1,39.76],[.26,39.84],[.28,39.96],[-.3,40.0]])});
    for(const p of o){at(F,(p.a+p.z)/2);set(MAT.BRICK,BRW);jamb(F,p,0,-.3);const W=[214,210,198];if(p.k===2)pane(F,p,-.2,0,W,{seed:4});else if(p.k===1){pl([52,31,27]);box(F,p.a,p.z,g0-.1,34.1,-.3,-.2,'f');pl([222,220,212]);back(F,{...p,y0:34.1},-.2,1);fine(F,6,()=>{pl([52,28,24]);box(F,7.79,7.81,g0,34.05,-.2,-.19,'f');for(const s of[6.42,7.12,7.9,8.6])box(F,s,s+.58,32.2,33.8,-.2,-.18,'flrtb')})}else{pl([92,40,36]);back(F,{...p,y0:34.1},-.2,1);pl([150,150,142]);box(F,p.a+.25,p.z-.25,g0,34.1,-.3,-.22,'f');pl([92,40,36]);box(F,p.a,p.a+.25,g0,34.1,-.3,-.2,'f');box(F,p.z-.25,p.z,g0,34.1,-.3,-.2,'f')}
      if(p.k!==1||!low){set(MAT.BRICK,BRW);const c=(p.a+p.z)/2,w=(p.z-p.a)/2;if(p.k!==1)arc(F,c,p.y1-p.r,[[w,0],[w,.05],[w+.14,.05],[w+.14,0]],12);keystone(F,c,p.y1-.06,35.58,.16,.24,.14,[190,182,168])}}
    for(const p of wn){at(F,(p.a+p.z)/2);pl([150,58,44]);jamb(F,p,0,-.12);pane(F,p,-.1,0,IVORY);for(const[a,z]of[[p.a-.14,p.a],[p.z,p.z+.14]])box(F,a,z,37.0,39.2,0,.03,'flr');box(F,p.a-.14,p.z+.14,38.95,39.2,0,.035,'fb');pl([206,200,186]);box(F,p.a-.16,p.z+.16,37.02,37.12,0,.08,'flrtb')}
    at(F,L/2);iron(F,S0+.1,L-.1,40.0,.75,-.1)}
  // ---- roofs
  at(F,L/2);B.sel(-3296,1168,'hero');bake(true,()=>{set(MAT.PLAIN,[118,116,110],3);B.p2=40;poly([A,BB,S1,S2,S3,S4,E1,E2,QB,IN,PK],39.5);poly([E2,E3,QB],36.3);B.p2=0;B.flag=0});
  for(const[p,q,h]of[[BB,S1,40],[S1,S2,40],[S2,S3,39.9],[E2,QB,39.9],[E1,E2,39.9]]){const g=fr(q,p);pl([140,128,112]);B.sel(...p,'hero');box(g,0,g.L,39.4,h,.24,.25,'f')}
  // plant on the roof with its guard rail
  for(const[x,y,w,l,h]of[[-3294,1175.3,1.4,1.4,40.05],[-3295.7,1178.2,1.4,1.4,40.05],[-3291.2,1166.5,2.2,2.6,40.9]]){const a=-.866,c=.5,Q=(u,v)=>[x+u*.766-v*.643,y+u*.643+v*.766],q=[Q(-w,-l),Q(w,-l),Q(w,l),Q(-w,l)];B.sel(x,y,'hero');pl([168,166,156]);for(let i=0;i<4;i++){const g=fr(q[i],q[(i+1)%4]);B.panel(g,0,g.L,39.5,h)}poly(q,h);if(h>40.5)for(let i=0;i<4;i++){const g=fr(q[i],q[(i+1)%4]);iron(g,.05,g.L-.05,h,.9,-.08,[150,152,150])}}
  pub(K)
}
// ---- The Green Man: three storeys of cream stucco over a black pub front, cut off at the corner ---------------------------------------
function pub(K){
  const{B,low,bake,fr,at,fine,mld,op,wall,jamb,pane,box,slab,poly,pl,say,disc,arc,lump}=K,ST=[226,220,206],SH=[17,21,20],SHL=[26,32,30],G=31.7;
  const W=[[P1,A,0],[PE,P2,1],[P2,P1,2]],FR=W.map(([p,q])=>fr(p,q,31.6,42.55)),TN=(F,G2)=>{const a=Math.atan2(F.tx*G2.ty-F.ty*G2.tx,F.tx*G2.tx+F.ty*G2.ty);return Math.tan(a/2)},j12=TN(FR[1],FR[2]),j20=TN(FR[2],FR[0]);
  const ends=[{m0:j20,m1:E},{m0:E,m1:j12},{m0:j12,m1:j20}];
  FR.forEach((F,k)=>{const L=F.L,c=k===0?[1.25,3.35,5.45]:k===2?[L/2]:[1.66,3.57,5.95,8.5],O=[],U=[];for(const[i,s]of c.entries()){if(!(k===1&&i===3&&0))O.push(op(s,k===2?.9:.72,38.87,40.33));if(k!==1||i!==2)U.push(op(k===1&&i===3?7.15:s,k===2?.9:.8,35.95,37.62))}
    at(F,L/2);bake(true,()=>{pl(ST);wall(F,0,L,35,41.4,[...O,...U]);mld(F,0,L,[[0,41.2],[.06,41.24],[.1,41.34],[.28,41.42],[.32,41.54],[.06,41.6],[.06,42.38],[.1,42.42],[.1,42.52],[-.35,42.54]],ends[k])});
    for(const p of[...O,...U]){at(F,(p.a+p.z)/2);pl(ST);jamb(F,p,0,-.14);pane(F,p,-.12,0,IVORY);const t=.13;for(const[a,z]of[[p.a-t,p.a],[p.z,p.z+t]])box(F,a,z,p.y0,p.y1+t,0,.045,'flr');box(F,p.a,p.z,p.y1,p.y1+t,0,.045,'fb');box(F,p.a-t-.04,p.z+t+.04,p.y0-.1,p.y0,0,.1,'flrtb');if(p.y0<37)mld(F,p.a-.26,p.z+.26,[[0,37.78],[.05,37.8],[.1,37.9],[.2,37.94],[.22,38.02],[0,38.06]])}
    // pub front: pilasters, fascia, cornice, dark glass
    const n=k===0?3:k===1?5:1,q=(L-.3)/n,P=[];for(let i=0;i<n;i++)P.push(op(.15+q*(i+.5),q-.5,k===2?G-.2:32.65,34.85));at(F,L/2);bake(true,()=>{pl(SH);wall(F,0,L,G-.3,35.05,P,.12);box(F,0,.12,G-.3,35,0,.12,k?'':'l');mld(F,0,L,[[.12,35.0],[.17,35.03],[.17,35.6],[.24,35.66],[.3,35.78],[.42,35.84],[.44,35.95],[0,36.0]],ends[k])});
    for(const p of P){pl(SH);jamb(F,p,.12,-.05);if(k===2){pl([14,18,18]);box(F,p.a,p.z,G-.1,34.85,-.4,-.1,'f')}else{pane(F,p,-.03,4,SH,{fw:1});fine(F,(p.a+p.z)/2,()=>{pl(SHL);box(F,(p.a+p.z)/2-.03,(p.a+p.z)/2+.03,32.65,34.85,-.03,.04,'flr');box(F,p.a,p.z,34.25,34.31,-.03,.04,'ftb')})}}
    if(!low)for(let i=0;i<=n;i++){const s=Math.max(.16,Math.min(L-.16,.15+q*i));at(F,s,'hi');pl(SHL);box(F,s-.15,s+.15,G-.2,34.95,.12,.2,'flrt');box(F,s-.19,s+.19,34.7,34.98,.12,.26,'flrtb');box(F,s-.19,s+.19,G-.2,32.05,.12,.25,'flrt')}
    if(k===1)say(F,'THE GREEN MAN',7.6,35.32,.42,.18,[206,166,80],'pub',1.05);if(k===0)say(F,'THE GREEN MAN',L/2,35.32,.42,.18,[206,166,80],'pub',1);
    if(k!==2&&!low){let t=3;for(let s=.5;s<L-.6;s+=.095){if(k===1&&(s<6))continue;t=(t*37+59)&255;at(F,s,'hi');B.m=MAT.PLAIN;B.c=[[176,34,40],[150,24,46],[70,92,40],[196,60,70]][t&3];lump(F,s,36.03+.2*((t*7&255)/255),.08,.075,.08,.13+.16*((t*13&255)/255),t)}}
  });
  // curved head over the corner door, the painted sign, end wall and roof
  {const F=FR[2];at(F,F.L/2);pl(SH);arc(F,F.L/2,35.95,[[.0,.42],[.78,.42],[.84,.5],[.9,.5],[.9,.1]],14,0,Math.PI,.62)}
  {const F=FR[1];at(F,10.4,'hi');pl([196,160,70]);arc(F,10.45,38.1,[[.46,.0],[.46,.02],[.58,.02],[.58,0]],28,0,2*Math.PI);pl([22,26,24]);disc(F,10.45,38.14,.34,.02,24);say(F,'THE GREEN MAN',10.45,37.35,.26,.01,[40,44,40],'hum',.7)}
  const ret=(p,q,h0,c)=>{const F=fr(p,q,31.6,42.55);at(F,F.L/2);bake(true,()=>{pl(c);B.panel(F,0,F.L,h0,42.54)})};ret(IN,PE,G-.3,[206,202,192]);ret(PK,IN,39.4,[168,140,116]);ret(A,PK,39.4,[206,200,186]);
  const top=[P1,A,PK,IN,PE,P2];B.sel(-3309,1174,'hero');bake(true,()=>{B.m=MAT.PLAIN;B.c=[120,118,114];B.flag=3;B.p2=9;poly(top,41.95);B.p2=0;B.flag=0});top.forEach((p,i)=>{const g=fr(top[(i+1)%6],p);pl([196,190,178]);B.sel(...p,'hero');box(g,0,g.L,41.9,42.54,.3,.31,'f');box(g,0,g.L,42.5,42.54,0,.31,'t')});
  // chimney stacks with their pots
  for(const s of[7.4,10.8]){const F=FR[1];at(F,s);pl([214,208,196]);box(F,s-.7,s+.7,41.9,s>9?44.1:43.5,-1.0,-.12,'flrtk'.replace('k',''));const h=s>9?44.1:43.5;box(F,s-.8,s+.8,h-.18,h,-1.1,-.04,'flrtb');const g=fr(F.at(s+.7,-1).slice(0,2),F.at(s-.7,-1).slice(0,2));pl([214,208,196]);B.panel(g,0,g.L,41.9,h);if(!low)for(let i=0;i<4;i++){const p=F.at(s-.48+i*.32,-.56);pl([170,150,126]);B.lathe(p[0],p[1],[[.12,h],[.1,h+.5],[.13,h+.54],[.13,h+.6],[.06,h+.6]],8)}}
}
