// The Charing Cross Hotel (E. M. Barry, 1865), drawn from the photograph in the façade set: buff brick, triple windows stacked in the corner pavilions,
// two paler storeys added on top, the glazed balcony over the door and the footbridge across Villiers Street. Plan and heights from the laser survey.
import{MAT,Frame}from'./builder.js?v=3c857997';
import{glass,FX}from'./facade.js?v=3c857997';
import{lump}from'./orders.js?v=3c857997';
import{hood}from'./gallery.js?v=3c857997';
import{ring,disc}from'./stmartin.js?v=3c857997';
import{row,shelf,dent,quoins,guard}from'./fronts.js?v=3c857997';
const PI=Math.PI,WHITE=[236,235,229],DK=[44,46,48];
const BUFF=[148,129,101],PALE=[186,170,130],STO=[202,188,158],GRN=[34,74,56],ROSE=[150,52,66];
const set=(B,m,c)=>{B.m=m;B.c=c};
// s runs along the Strand front from the Villiers Street corner, d runs back from the pavement
export const cxP=(s,d)=>[-152.9-.657*s+.754*d,-135.6-.754*s-.657*d];
const loc=p=>{const x=p[0]+152.9,y=p[1]+135.6;return[-.657*x-.754*y,.754*x-.657*y]};
const PLAN=[[12.4,8],[58,8],[58,6],[70,6],[70,26.6],[58,26.6],[58,17.8],[18,17.8],[18,61],[0,61],[0,38],[.8,38],[.8,19],[0,19],[0,6],[12.4,6]];
export function charingPlan(b){b.p=PLAN.map(q=>cxP(...q)).flat().map(v=>Math.round(v*100));b.e=[2,2,2,1,1,1,1,1,2,2,2,2,2,2,2,2];b.nh=b.e.map(()=>0);b.s='H';b.f=6;b.fx='charing';b.top=44.4;b.up=null;b.sg=[];b.fm=1;
  b.sty={bal:false,order:false,cor:.2,roof:'none',trim:STO,vert:false,col:BUFF,mat:MAT.BRICK,gmat:MAT.ASHLAR,gf:6}}
export const charingShed=()=>[[18,17.8],[58,17.8],[58,26.6],[70,26.6],[70,69.8],[2,69.8],[2,61],[18,61]].map(q=>cxP(...q));
FX.charing=(B,F,b,st,o)=>{const L=F.L,g=o.h0,sd=o.seed,fine=!o.lod,[sm,dm]=loc(F.at(L/2,0)),front=F.nx*-.754+F.ny*.657>.9,vill=F.nx*.657+F.ny*.754>.9,stone=()=>set(B,MAT.ASHLAR,STO),buff=()=>set(B,MAT.BRICK,BUFF),pale=()=>set(B,MAT.BRICK,PALE);
  const pav=(front&&(sm<12.4||sm>58))||(vill&&(dm<19||dm>38))||sm>69,wing=(front||vill)&&!pav&&L>5,back=!pav&&!wing,top=pav?44.4:41.4;
  // window groups: three lights together in the pavilions, pairs along the wings
  let G=[];if(pav){const n=L>17?2:1;for(let i=0;i<n;i++)G.push({c:(i+.5)*L/n,k:[-1.5,0,1.5]})}else if(L>3){const n=Math.max(1,Math.round(L/3.9));for(let i=0;i<n;i++)G.push({c:(i+.5)*L/n,k:back?[0]:[-.58,.58]})}
  const lights=(y0,y1,w,a,d=.3)=>G.flatMap(q=>q.k.map(k=>({c:q.c+k,w,y0,y1,a,t:0,d,rc:STO,f:WHITE})));
  const w=pav?.52:.42;
  // ground storey in stone
  stone();const lo=!front,arch=G.length?(pav?G.flatMap(q=>L>11&&front?[-4,0,4].map(e=>({c:q.c+e,w:e?1.05:1.5})):[-2.3,2.3].map(e=>({c:q.c+e,w:1.2}))):G.map(q=>({c:q.c,w:back?.7:1.25}))):[];
  if(back){buff();row(B,F,o.hb,19.4,arch.map(q=>({c:q.c,w:.55,y0:15.4,y1:17.6,t:0,d:.2})),sd)}
  else if(lo){row(B,F,o.hb,14.1,arch.map(q=>({c:q.c,w:q.w+.25,y0:g+.35,y1:13.2,t:vill?1:0,d:.5,f:DK})),sd);stone();row(B,F,14.1,19.4,arch.map(q=>({c:q.c,w:q.w*.8,y0:14.9,y1:17.9,a:q.w*.8,t:3,d:.4,f:DK})),sd+9);stone();shelf(B,F,13.85,.3,.32)}
  else row(B,F,o.hb,19.4,arch.map(q=>({c:q.c,w:q.w,y0:g+(front?-.1:.9),y1:front?17.3:16.6,a:q.w,t:front&&(q.w>1.4||!pav)?5:3,d:.7,f:DK})),sd);
  if(!back&&fine){stone();// deep joints between the arches, stopping at each one
    const y0=lo?14.35:g+.5;for(let y=y0;y<18.5;y+=.52){let s=0;for(const q of arch){const e=q.w*(lo?.8:1),spr=(lo?17.9:front?17.3:16.6)-e,h=y+.23<spr?e:y<spr+e?Math.sqrt(Math.max(0,e*e-(y+.1-spr)**2)):0;const h2=h?h+.3:-1;if(h2<0)continue;if(q.c-h2-s>.15)B.box(F,s,q.c-h2,y,y+.44,0,.09,'flrtb');s=q.c+h2}if(L-s>.15)B.box(F,s,L,y,y+.44,0,.09,'flrtb')}
    for(const q of arch){const e=q.w*(lo?.8:1),y=(lo?17.9:front?17.3:16.6)-e;ring(B,F,q.c,y,e,e+.3,0,.13,16,0,PI);B.box(F,q.c-.14,q.c+.14,y+e-.04,y+e+.44,0,.24,'flrtb')}}
  stone();shelf(B,F,18.75,back?.2:.5,.55);if(!back)B.panel(F,0,L,19.4,19.9,.06);
  // main storeys in buff brick
  buff();const con=front&&sm<12.4;row(B,F,19.4,25.4,lights(20.5,24.0,w,pav?0:w),sd+20);buff();row(B,F,25.4,30.3,lights(26.9,29.5,w,0),sd+40);buff();row(B,F,30.3,34.1,lights(31.2,33.2,w,pav?0:w),sd+60);
  pale();row(B,F,34.1,38.8,lights(35.9,37.9,w*.95,0,.18),sd+80);pale();row(B,F,38.8,top,lights(pav?39.7:39.3,pav?41.7:40.7,w*.9,0,.18),sd+100);
  // courses: the white moulded band, the great bracketed cornice, the lesser ones above
  stone();shelf(B,F,25.3,.3,.36);shelf(B,F,30.1,.34,.42);shelf(B,F,33.95,back?.3:.95,.85);if(!back)dent(B,F,0,L,33.62,.68,.62,.38,.4);shelf(B,F,38.65,.34,.36);shelf(B,F,top-(pav?1.5:.5),.42,.42);
  B.q(F,[0,40.6,-.4],[L,40.6,-.4],[L,top,-.4],[0,top,-.4],[0,0,-1]);B.box(F,0,L,top-.14,top,-.45,.1,'ftb');
  if(back||!fine)return;
  for(const q of G){const R=pav?2.02:1.0,mid=pav?[-.75,.75]:[0],out=[-R-.17,R+.17];
    for(const[y0,y1,i]of[[20.5,24,0],[26.9,29.5,1],[31.2,33.2,2]]){if(con&&!i)continue;stone();
      // columns between the lights, piers outside, a common sill and a hood
      const T=y1-(pav?0:i===1?0:w);for(const e of mid){const c=q.c+e,r=pav?.2:.13;B.box(F,c-r,c+r,y0,y0+.22,0,.24,'flrtb');B.box(F,c-r*.68,c+r*.68,y0+.22,T-.24,0,.17,'flr');B.box(F,c-r,c+r,T-.24,T,0,.24,'flrtb')}
      for(const e of out){const c=q.c+e*(pav?1.02:1.06);B.box(F,c-.17,c+.17,y0-.1,y1+.06,0,.15,'flrt');B.box(F,c-.22,c+.22,T-.24,T,0,.22,'flrtb')}
      if(T<y1)for(const k of q.k){ring(B,F,q.c+k,T,w,w+.15,0,.13,10,0,PI)}
      B.box(F,q.c-R-.45,q.c+R+.45,y0-.24,y0,0,.3,'flrtb');for(const e of[-1,1])lump(B,F,q.c+e*(R+.2),y0-.42,.13,.22,.16,.05);
      if(i<2)hood(B,F,q.c-R-.5,q.c+R+.5,y1+.12,.42,false);if(i===0&&!pav)guard(B,F,q.c-R-.2,q.c+R+.2,y0,.8,.34);
      // balustraded sill under the first-floor and second-floor lights
      if(i===1&&pav){for(let k=-6;k<=6;k++)B.box(F,q.c+k*.3-.07,q.c+k*.3+.07,y0-.98,y0-.24,.06,.2,'flr');B.box(F,q.c-R-.4,q.c+R+.4,y0-1.12,y0-.98,0,.3,'flrtb')}
      if(i===2)for(const k of q.k)if(pav)lump(B,F,q.c+k,y1+.24,.26,.13,.1,.03)}
    set(B,MAT.STUCCO,STO);for(const[y0,y1]of[[35.9,37.9],pav?[39.7,41.7]:[39.3,40.7]])for(const k of q.k){const e=w*.95;B.box(F,q.c+k-e-.12,q.c+k+e+.12,y0-.14,y0,0,.12,'flrtb');B.box(F,q.c+k-e-.12,q.c+k+e+.12,y1,y1+.2,0,.07,'flrtb')}
    // small pediment breaking the top parapet
    if(pav){stone();const y=42.95,h=1.0,W=1.7,O=[[-W,y],[W,y],[0,y+h]];B.q(F,[q.c-W,y,.3],[q.c+W,y,.3],[q.c,y+h,.3],[q.c,y+h,.3],[0,0,1]);for(const e of[-1,1]){B.q(F,[q.c+e*W,y,.42],[q.c,y+h,.42],[q.c,y+h+.22,.42],[q.c+e*(W+.3),y,.42],[0,0,1]);B.q(F,[q.c+e*(W+.3),y,.42],[q.c,y+h+.22,.42],[q.c,y+h+.22,0],[q.c+e*(W+.3),y,0],[e*.5,.86,0],'t')}void O}}
  // stone quoins at the pavilion corners, plain strips on the wings
  if(pav){stone();for(const[a,z]of[[19.9,25.2],[25.8,30],[30.6,33.6]]){quoins(B,F,0,a,z,1,.42);quoins(B,F,L,a,z,-1,.42);for(const e of L>17?[L/2]:[])B.box(F,e-.5,e+.5,a,z,0,.1,'flrt')}pale();for(const e of[.45,L-.45])B.box(F,e-.45,e+.45,35.1,42.7,0,.09,'flrtb')}
  else for(let i=0;i<=G.length;i++){buff();const c=Math.max(.35,Math.min(L-.35,i*L/G.length));B.box(F,c-.35,c+.35,19.9,33.6,0,.1,'flr')}};
// everything that stands off the walls
export function charing(ctx){const{B,triF,GH,D}=ctx,b=D.b.find(b=>b.fx==='charing');if(!b)return;const low=B.low,c0=cxP(35,12),P=cxP,lit=(pts,H,y0,res=.7,k0=0,k1=0)=>{const S=new Frame(pts,k0,k1);S.R=B.rect(S.L,H,res);S.R.y0=y0;S.R.pts=S.p;return S},plain=(a,z)=>{const F=new Frame([P(...a),P(...z)]);F.R=null;return F};B.ao=1;B.flag=0;B.emis=0;
  B.sel(...c0,'base');B.bake=true;set(B,MAT.LEAD,[132,134,134]);B.poly(PLAN.map(q=>P(...q)),[],41,1,triF);
  // the pavilions rise a storey above the wings
  const T=[[[12.4,6],[12.4,19],[0,19]],[[70,24],[58,24],[58,6]],[[0,38],[18,38],[18,61],[0,61]]];for(const q of T)for(let i=0;i<q.length-1;i++){const F=lit([P(...q[i]),P(...q[i+1])],4,40.9,1);set(B,MAT.BRICK,PALE);B.panel(F,0,F.L,40.9,44.4);set(B,MAT.ASHLAR,STO);shelf(B,F,42.9,.42,.42);B.box(F,0,F.L,44.26,44.4,-.45,.1,'ftb')}
  set(B,MAT.LEAD,[132,134,134]);for(const[a,z,c,d]of[[0,12.4,6,19],[58,70,6,24],[0,18,38,61]])B.poly([P(a,c),P(z,c),P(z,d),P(a,d)],[],44,1,triF);
  // plant room and chimneys
  const block=(a,z,c,d,h0,h1,m,k)=>{const q=[[a,c],[z,c],[z,d],[a,d]].map(p=>P(...p));for(let i=0;i<4;i++){const F=lit([q[i],q[(i+1)%4]],h1-h0,h0,1.4);set(B,m,k);B.panel(F,0,F.L,h0,h1);set(B,MAT.ASHLAR,STO);B.box(F,0,F.L,h1-.25,h1,-.3,.12,'ftb')}set(B,MAT.LEAD,[128,130,130]);B.poly(q,[],h1-.1,1,triF)};
  block(3.5,9.5,9,15,43.9,46.2,MAT.BRICK,PALE);for(const s of[19,31,43,53])block(s,s+2.2,12.5,13.7,41,43.6,MAT.BRICK,BUFF);for(const d of[26,33])block(8,9.2,d,d+2.4,41,43.6,MAT.BRICK,BUFF);
  // ---- station canopy along the forecourt: cast-iron columns, green and white fascia
  B.sel(...c0,'hero');{const C=[P(12.6,2.4),P(57.8,2.4),P(57.8,8),P(12.6,8)],F=lit([C[0],C[1]],2,15.6,.8),S1=new Frame([C[3],C[0]]),S2=new Frame([C[1],C[2]]);S1.R=S2.R=null;set(B,MAT.LEAD,[120,124,126]);B.poly(C,[],16.75,1,triF);set(B,MAT.PLAIN,[226,226,218]);B.poly(C,[],15.95,-1,triF,{ao:.6});
    for(const f of[F,S1,S2]){set(B,MAT.PLAIN,GRN);B.box(f,0,f.L,16.62,16.85,-.1,.16,'flrtb');B.box(f,0,f.L,15.75,15.92,-.1,.1,'flrtb');set(B,MAT.PLAIN,WHITE);B.panel(f,0,f.L,15.9,16.64,.02);set(B,MAT.PLAIN,GRN);const n=Math.round(f.L/.75);if(!low||f===F)for(let i=0;i<=n;i++){const s=f.L*i/n;B.box(f,s-.04,s+.04,15.92,16.62,0,.07,'flr')}}
    ctx.cxF=F;for(let i=0;i<=6;i++){const s=1+i*7.2,p=F.at(s,-.35),y=GH(p[0],p[1]);set(B,MAT.PLAIN,GRN);B.lathe(p[0],p[1],[[.26,y-.1],[.26,y+.5],[.17,y+.62],[.12,y+.8],[.1,15],[.17,15.1],[.13,15.25],[.24,15.7],[.24,15.8]],low?8:12);ctx.colliders.push([p[0],p[1],.3]);for(const e of[-1,1])ring(B,F,s+e*.62,15.2,.42,.5,-.4,-.3,10,e>0?PI/2:0,e>0?PI:PI/2)}
    set(B,MAT.PLAIN,[255,232,190]);B.flag=6;B.emis=150;for(let i=0;i<12;i++){const s=2+i*3.75,p=F.at(s,-3);B.box(F,s-.3,s+.3,15.86,15.93,-3.2,-2.8,'b');ctx.glow?.push([p[0],p[1],15.2,.5])}B.flag=0;B.emis=0}
  // ---- the glazed balcony over the hotel door
  {const a=.9,z=11.5,d0=3.5,Z=[[plain([a,d0],[z,d0]),4],[plain([a,6],[a,d0]),1],[plain([z,d0],[z,6]),1]];const slab=lit([P(a-.7,6),P(a-.7,d0-.9),P(z+.7,d0-.9),P(z+.7,6)],2,18.2,.6);
    B.bake=true;set(B,MAT.ASHLAR,STO);B.mould(slab,0,slab.L,[[-.6,18.35],[-.5,18.4],[-.12,18.7],[-.08,18.8],[0,18.86],[0,19.3],[-.9,19.3]]);B.poly([P(a-.7,d0-.9),P(z+.7,d0-.9),P(z+.7,6),P(a-.7,6)],[],19.3,1,triF);B.poly([P(a-.1,d0-.3),P(z+.1,d0-.3),P(z+.1,6),P(a-.1,6)],[],18.36,-1,triF,{ao:.5});B.bake=false;
    {const F=plain([0,6],[12.4,6]);for(const s of[1.2,4.1,8.3,11.2]){set(B,MAT.ASHLAR,STO);B.box(F,s-.22,s+.22,17.7,18.4,0,1.9,'flrb');B.box(F,s-.2,s+.2,16.8,17.7,0,.9,'flrb');lump(B,F,s,17.2,.2,.42,.25,.85)}}
    for(const[F,n]of Z){const W=F.L/n;for(let i=0;i<n;i++){const s=i*W,c=s+W/2,r=W/2-.12;glass(B,F,s+.08,s+W-.08,19.9,23.6,-.06,3,i*47+9,[226,228,220]);set(B,MAT.PLAIN,GRN);B.box(F,s-.09,s+.09,19.3,23.75,-.1,.1,'flrtb');B.box(F,s,s+W,19.3,19.95,-.08,.05,'ft');set(B,MAT.PLAIN,WHITE);const y=23.6-r*.62;for(let k=0;k<10;k++){const t=PI*k/10,u=PI*(k+1)/10,p=[c+Math.cos(t)*r,y+Math.sin(t)*r*.6],q=[c+Math.cos(u)*r,y+Math.sin(u)*r*.6];B.q(F,[...p,.03],[...q,.03],[q[0],23.65,.03],[p[0],23.65,.03],[0,0,1])}
        // rose and white panels in the frieze
        const m=Math.round(W/.42);set(B,MAT.PLAIN,WHITE);B.panel(F,s,s+W,23.65,24.65,.02);for(let k=0;k<m;k++){const q=s+(k+.5)*W/m;set(B,MAT.PLAIN,k&1?ROSE:GRN);B.box(F,q-W/m*.36,q+W/m*.36,23.86,24.42,.02,.06,'flrtb')}}
      set(B,MAT.PLAIN,GRN);B.box(F,F.L-.09,F.L+.09,19.3,23.75,-.1,.1,'flrtb');B.box(F,0,F.L,24.6,24.78,-.05,.2,'flrtb');B.box(F,0,F.L,23.6,23.74,-.05,.12,'flrtb')}
    // barrel roof, rounded down to the front, with closed ends
    {const F=Z[0][0],Q=[[.32,24.76],[.3,25.15],[.1,25.6],[-.35,26.0],[-1.0,26.28],[-2.5,26.42]];set(B,MAT.LEAD,[70,54,48]);B.mould(F,-.2,F.L+.2,Q);for(const e of[0,1]){const E=e?Z[2][0]:Z[1][0],s=e?-1:1,x=q=>e?-q[0]:E.L+q[0],O=B.fv(E,x([-2.5,0]),24.76,.2,0,0,1,0,0,.8),I=Q.map(q=>B.fv(E,x(q),q[1],.2,0,0,1,q[0],q[1],.8));for(let i=0;i<I.length-1;i++)B.tri(O,I[i],I[i+1]);void s}}
    // iron railing with roundels on the slab's edge
    for(const F of[plain([a-.55,d0-.75],[z+.55,d0-.75]),plain([a-.55,6],[a-.55,d0-.75]),plain([z+.55,d0-.75],[z+.55,6])]){set(B,MAT.PLAIN,GRN);B.box(F,0,F.L,20.25,20.33,-.04,.04,'flrtb');B.box(F,0,F.L,19.4,19.46,-.03,.03,'flrtb');const n=Math.max(2,Math.round(F.L/(low?1.1:.62)));for(let i=0;i<=n;i++){const s=F.L*i/n;B.box(F,s-.025,s+.025,19.3,20.3,-.025,.025,'flr');if(i<n){set(B,MAT.PLAIN,[214,216,208]);ring(B,F,s+F.L/n/2,19.86,.15,.21,-.015,.015,8);set(B,MAT.PLAIN,GRN)}}}
    // lamps either side of the door
    {const F=plain([0,6],[12.4,6]),g=GH(...P(6.2,5));for(const s of[4.2,8.2]){for(const e of[-.28,.28]){const p=F.at(s+e,.75);set(B,MAT.PLAIN,[26,28,30]);B.box(F,s+e-.03,s+e+.03,g+3.0,g+3.06,0,.75,'flrtb');B.lathe(p[0],p[1],[[.05,g+2.9],[.13,g+3.05],[.15,g+3.1]],8);B.lathe(p[0],p[1],[[.24,g+3.62],[.15,g+3.8],[.06,g+3.86],[0,g+4.0]],8);set(B,MAT.PLAIN,[255,236,196]);B.flag=6;B.emis=170;B.lathe(p[0],p[1],[[.15,g+3.1],[.23,g+3.62]],8);B.flag=0;B.emis=0;ctx.glow?.push([p[0],p[1],g+3.2,.5])}}
      (ctx.mkSigns??=[]).push([slab,slab.L/2,19.08,.34,9,'THE CLERMONT  CHARING CROSS',.02])}
    {const p=P(6.2,8);set(B,MAT.PLAIN,WHITE);B.lathe(p[0],p[1],[[.08,44],[.05,53],[.1,53.1],[0,53.3]],6)}}
  // ---- the footbridge across Villiers Street
  {const s0=-10.3,s1=.9,d0=22,d1=25,y0=14.5,y1=17.9;for(const[F,k]of[[plain([s1,d1],[s0,d1]),0],[plain([s0,d0],[s1,d0]),1]]){const n=8,W=F.L/n;set(B,MAT.PLAIN,GRN);B.box(F,0,F.L,y0-.35,y0+.25,-.2,.14,'ftb');B.box(F,0,F.L,y1-.1,y1+.2,-.2,.16,'ftb');set(B,MAT.PLAIN,[206,214,204]);B.panel(F,0,F.L,y0+.25,y0+1.0,.03);for(let i=0;i<n;i++){const s=i*W,c=s+W/2,r=W/2-.08;glass(B,F,s+.06,s+W-.06,y0+1.0,y1-.2,-.04,3,i*31+k*7,WHITE);set(B,MAT.PLAIN,WHITE);const y=y1-.28-r*.7;for(let j=0;j<8;j++){const t=PI*j/8,u=PI*(j+1)/8,p=[c+Math.cos(t)*r,y+Math.sin(t)*r*.7],q=[c+Math.cos(u)*r,y+Math.sin(u)*r*.7];B.q(F,[...p,.02],[...q,.02],[q[0],y1-.08,.02],[p[0],y1-.08,.02],[0,0,1])}set(B,MAT.PLAIN,GRN);B.box(F,s-.06,s+.06,y0,y1,-.05,.1,'flr');B.box(F,s+.2,s+W-.2,y0+.42,y0+.84,.03,.06,'flrtb')}}
    const q=[P(s0,d0),P(s1,d0),P(s1,d1),P(s0,d1)];set(B,MAT.LEAD,[84,88,92]);const R=(y,a,z)=>[P(s0,a),P(s1,a),P(s1,z),P(s0,z)];void R;const A=[P(s0,d0-.15),P(s1,d0-.15)],M=[P(s0,23.5),P(s1,23.5)],C=[P(s0,d1+.15),P(s1,d1+.15)],V=(p,h,n)=>B.v(p[0],p[1],h,n*.3*.754,-n*.3*.657,.95,p[0],p[1],1/2048,1/2048,1);for(const[a,n]of[[A,-1],[C,1]]){const I=[V(a[0],y1+.18,n),V(a[1],y1+.18,n),V(M[1],y1+.8,n),V(M[0],y1+.8,n)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}set(B,MAT.PLAIN,[60,66,62]);B.poly(q,[],y0-.34,-1,triF,{ao:.5})}
}
