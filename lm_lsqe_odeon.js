// Odeon, Leicester Square (Weedon and Mather, 1937; rebuilt inside and at street level 2018), measured from matched street photographs.
// s runs south along the front from the corner with the purple house, d comes out into the square, h is metres above sea level.
import{MAT}from'./builder.js?v=9e65f2b7';
import{sign}from'./facade.js?v=9e65f2b7';
import{putMark}from'./brands.js?v=9e65f2b7';
const BLK=[86,90,97],BLK2=[66,69,76],JET=[34,36,40],GOLD=Object.assign([206,182,118],{mt:.95}),GOLD2=[176,152,92],LILAC=[206,158,226],BLUE=[58,54,232],ALU=[226,228,232],PI=Math.PI;
const mix=(a,b,t)=>{t=Math.max(0,Math.min(1,t));return a.map((q,i)=>q+(b[i]-q)*t)};
// dusk over a bay, for a film that does not exist
function coast(u,v){const hz=.33,x=(u-.70)*2.4;if(v>hz){const y=(v-hz)/(1-hz);let c=y<.3?mix([255,188,112],[226,108,98],y/.3):y<.62?mix([226,108,98],[98,58,118],(y-.3)/.32):mix([98,58,118],[20,26,66],(y-.62)/.38);const r=Math.hypot(x,(v-hz-.05)*1.0);c=mix(c,[255,232,170],Math.exp(-r*r*26)*.9);const w=Math.sin(u*9+y*16+Math.sin(u*23)*.7);return mix(c,[255,170,140],Math.max(0,w-.35)*.5*Math.exp(-((y-.42)**2)*22))}
  const y=(hz-v)/hz;let c=mix([178,92,92],[14,34,62],Math.min(1,y*1.5+.12));const g=Math.exp(-((x/(.05+.5*y))**2)),q=.5+.5*Math.sin(v*190+Math.sin(u*31)*1.7);return mix(c,[255,206,140],g*(.25+.65*q))}
function orbit(u,v){return mix([10,14,38],[46,26,76],Math.max(0,Math.min(1,v*.8+.2*Math.sin(u*5))))}
export function odeon(ctx,H){
  const{B,low,set,bake,fr,at,fine,op,pane,box,slab,T,lit,odeon:name,screen,shape,clear,back,leaves,poly,disc,mould,post,PL}=H,{GH}=ctx;
  const O=[-477.31,92.86],Z=[-472.26,56.49],F=fr(O,Z,17.5,57,{res:.9}),L=F.L,X=(s,d)=>F.at(s,d).slice(0,2),N0=-.35,TS=7.27,TD=-4.85,BS=30.6,AD=-6,SG=21.25;
  const stone=(c=BLK)=>set(c===BLK2?PL:MAT.GRANITE,c),jet=()=>set(PL,JET),gold=(k=1)=>set(PL,GOLD.map(v=>v*k)),lead=()=>set(MAT.LEAD,[128,132,136]),g=s=>GH(...X(s,1.2));
  const quad=(a,b,c,d,n,pl='t',ao)=>B.q(F,a,b,c,d,n,pl,ao),flat=(s0,s1,d0,d1,h,up=1,ao)=>quad([s0,h,d0],[s1,h,d0],[s1,h,d1],[s0,h,d1],[0,up,0],'t',ao);
  // rows of big plates, each one leaning out over the next below: a shadow under every joint
  const plates=(a,z,y0,y1,step=2.33,x=.07,G=F,base=0)=>{at(G,(a+z)/2);stone();for(let y=y0;y<y1-.05;y+=step){const t=Math.min(y1,y+step);bake(true,()=>B.mould(G,a,z,[[base,y],[base+x,y+.03],[base,t]],{m0:1e-9,m1:1e-9}))}};
  const grid=(G,a,z,y0,y1,p,d)=>{if(low)return;const n=Math.round((z-a)/p),m=Math.round((y1-y0)/p);for(let b=0;b<y1-y0;b+=8)fine(G,(a+z)/2,()=>{set(PL,[84,88,95]);const h0=y0+b,h1=Math.min(y1,h0+8);for(let i=1;i<n;i++){const s=a+(z-a)*i/n;B.panel(G,s-.007,s+.007,h0,h1,d)}});fine(G,(a+z)/2,()=>{set(PL,[84,88,95]);for(let j=1;j<m;j++){const h=y0+(y1-y0)*j/m;B.panel(G,a,z,h-.007,h+.007,d)}})};
  // ------------------------------------------------ tower
  const TN=fr(X(N0,TD),X(N0,0),25,57),TSf=fr(X(TS,0),X(TS,TD),38,57),TE=fr(X(TS,TD),X(N0,TD),32,57);
  at(F,2);stone();bake(true,()=>{B.panel(F,N0,1.05,26.2,54.7);B.panel(F,2.15,TS,51.5,54.7);B.panel(F,1.05,2.15,52.45,54.7)});
  grid(F,N0,1.05,26.2,52.3,.28,.006);plates(2.15,TS,26.2,28.3,2.2,.06);plates(2.15,TS,28.3,51.5);
  {stone(JET);const r=(s,n)=>B.q(F,[s,26.2,-.8],[s,26.2,0],[s,52.45,0],[s,52.45,-.8],[n,0,0],'s',[.5,.8,.8,.5]);bake(true,()=>{r(1.05,1);r(2.15,-1);B.panel(F,1.05,2.15,26.2,52.45,-.8);flat(1.05,2.15,-.8,0,52.45,-1)});lit(BLUE,120,()=>{B.box(F,1.56,1.66,26.9,52.2,-.8,-.66,'flr')});if(!low){stone();B.box(F,1.05,2.15,26.2,26.9,-.8,-.02,'ft')}}
  for(const G of[TN,TSf,TE]){at(G,G.L/2);stone(BLK2);bake(true,()=>B.panel(G,0,G.L,G===TN?26:G===TSf?38.6:33,54.7))}
  grid(TN,0,TN.L,26.2,54.6,.3,.006);plates(0,TSf.L,40.0,51.5,2.33,.06,TSf);
  // the crown: an oversailing slab over the letters, and a second one below it on the south side only
  const crown=(s0,s1,d0,d1,y0,y1)=>{at(F,(s0+s1)/2);stone([96,100,106]);bake(true,()=>{B.box(F,s0,s1,y0,y1,d0,d1,'flr');flat(s0,s1,d0,d1,y0,-1,[.5,.5,.7,.7])});lead();flat(s0,s1,d0,d1,y1,1);
    B.q(F,[s1,y0,d0],[s0,y0,d0],[s0,y1,d0],[s1,y1,d0],[0,0,-1],'f');lit(BLUE,90,()=>{B.box(F,s0+.06,s1-.06,y0-.09,y0-.002,d1-.16,d1-.06,'flrb')})};
  crown(-1.35,7.85,TD-.5,1.1,54.7,55.12);crown(2.15,7.95,TD,.66,51.5,51.95);
  name(F,i=>[-.32+1.56*i,52.42],1.34,1.98,.34,0,.42,[ALU,[58,62,70],[196,199,204]]);name(F,i=>i?[-.32,52.42-2.37*i]:null,1.34,1.98,.34,0,.42,[ALU,[58,62,70],[196,199,204]]);
  // ------------------------------------------------ the wall of the auditorium, its great screen
  at(F,18);stone();bake(true,()=>{B.panel(F,TS,BS,37.62,39.35);B.panel(F,TS,BS,26,28.3);B.panel(F,8.0,25.75,28.3,37.62,-.02)});plates(25.75,BS,28.3,37.62);plates(TS,8.05,28.3,37.62,2.33,.07);
  if(!low)fine(F,16,()=>{set(PL,[48,51,56]);for(let i=1;i<12;i++){const s=8.3+1.46*i;B.panel(F,s-.012,s+.012,28.34,30.28,.0)}for(const y of[28.3,30.3])B.panel(F,8.05,25.75,y-.02,y+.02,.0);for(let y=30.6;y<37.5;y+=2.33){stone();B.box(F,8.2,8.62,y,y+1.9,0,.12,'flrtb')}stone();B.q(F,[5.2,26.95,.075],[6.05,26.95,.075],[6.05,28.15,.075],[5.2,28.15,.075],[0,0,1]);jet();B.box(F,5.24,6.0,26.98,28.1,.07,.09,'f')});
  const cop=(G,a,z,o)=>{at(G,(a+z)/2);set(PL,[150,153,158]);bake(true,()=>H.mld(G,a,z,[[.1,39.72],[.34,39.74],[.36,39.8],[.36,40.12],[.3,40.16],[-.35,40.16],[-.35,38.9]],o));lit(BLUE,110,()=>B.box(G,a,z,39.38,39.7,0,.13,'flrb'))};
  const SS=fr(X(BS,0),X(BS,AD),26,41),SE=fr(X(BS,AD),X(0,AD),33,41);cop(F,TS,BS,{m1:1});cop(SS,0,SS.L,{m0:1,m1:1});cop(SE,0,SE.L,{m0:1});
  for(const[G,y]of[[SS,26.4],[SE,33]]){at(G,G.L/2);stone(BLK2);bake(true,()=>B.panel(G,0,G.L,y,39.4))}plates(0,SS.L,28.3,37.62,2.33,.06,SS);
  {const G=fr(X(0,AD),X(0,TD),33,41);at(G,0);stone(BLK2);B.panel(G,0,G.L,33,40.16)}
  set(MAT.ASPHALT,[120,120,118]);at(F,18);bake(true,()=>{flat(TS,BS,AD,0,38.9);flat(0,TS,AD,TD,38.9)});
  const SA=9.0,SB=25.6,sa=9.24,sb=25.36,y0=30.58,y1=37.3,sd=.3;at(F,17);jet();bake(true,()=>B.box(F,SA,SB,30.36,37.52,-.02,.27,'flrtb'));if(!low)fine(F,17,()=>{jet();for(const[a,z,b,t]of[[SA,SB,30.36,y0],[SA,SB,y1,37.52],[SA,sa,y0,y1],[sb,SB,y0,y1]])B.box(F,a,z,b,t,.27,.36,'flrtb')});
  screen(F,sa,sb,y0,y1,sd,coast,96,40,64);
  {const W=sb-sa,V=y1-y0,p=(u,v)=>[sa+W*u,y0+V*v],e=.008,sh=(a,k,c,em=64)=>shape(F,a.map(q=>p(...q)),sd+e*k,c,em);
    sh([[.262,.735],[.262,.765],[1,.99],[1,.80]],1,[255,214,150],40);sh([[.238,.735],[.238,.765],[0,.93],[0,.80]],1,[250,196,150],34);
    sh([[0,0],[.52,0],[.45,.05],[.40,.13],[.35,.17],[.32,.27],[.27,.31],[.21,.32],[.15,.29],[.10,.34],[.05,.33],[0,.38]],2,[20,22,44]);sh([[0,0],[.30,0],[.24,.10],[.17,.15],[.10,.16],[0,.24]],3,[9,11,26]);
    sh([[.228,.30],[.272,.30],[.263,.70],[.237,.70]],3,[246,232,214]);for(const[a,b]of[[.38,.46],[.54,.62]]){const w=v=>.022-.009*(v-.3)/.4;sh([[.25-w(a),a],[.25+w(a),a],[.25+w(b),b],[.25-w(b),b]],4,[190,44,48])}sh([[.232,.70],[.268,.70],[.268,.72],[.232,.72]],4,[24,22,40]);sh([[.240,.72],[.260,.72],[.260,.78],[.240,.78]],3,[255,244,196],120);sh([[.236,.78],[.264,.78],[.25,.835]],4,[150,30,38]);
    sh([[.60,.285],[.685,.285],[.668,.255],[.615,.255]],3,[16,18,36]);sh([[.642,.295],[.642,.46],[.612,.30]],3,[248,226,200]);sh([[.647,.295],[.647,.44],[.676,.30]],3,[226,190,170]);
    const c=.70*W+sa;T(F,'THE','times',c,y0+V*.86,.3,sd+.05,[255,244,226],{em:160,k:1.2});T(F,'LANTERN COAST','times',c,y0+V*.72,.86,sd+.05,[255,248,236],{em:160,w:8.4});T(F,'IN CINEMAS THIS WINTER','sans',c,y0+V*.13,.27,sd+.05,[255,240,220],{em:150})}
  // ------------------------------------------------ black tiled wall below the tower with its small screen, and the same again at the south end
  const low1=(a,z,y0,y1,d,sc,pic)=>{at(F,(a+z)/2);stone(BLK2);bake(true,()=>{B.box(F,a,z,y0,y1,-.1,d,'flr');lead();flat(a,z,-.1,d,y1)});grid(F,a,sc[0]-.15,y0,y1,.3,d+.006);if(z-sc[1]>.5)grid(F,sc[1]+.15,z,y0,y1,.45,d+.006);set(PL,BLK);if(!low)B.box(F,a,z,y1,y1+.09,d-.35,d+.04,'flrt');jet();B.box(F,sc[0]-.12,sc[1]+.12,sc[2]-.12,sc[3]+.12,d,d+.2,'flrtb');screen(F,sc[0],sc[1],sc[2],sc[3],d+.21,pic,30,16,60)};
  low1(N0,7.95,21.9,26.2,.5,[1.2,7.2,22.32,25.36],(u,v)=>mix([16,66,96],[30,104,136],v*.6+.4*Math.exp(-(((u-.3)*3)**2))));
  {const a=1.2,y=22.32,d=.72,st=(s,y0,y1,w0,w1,n)=>{for(let i=0;i<n;i++){const f=t=>-1+2*t/n;shape(F,[[s+w0*f(i),y0],[s+w0*f(i+1),y0],[s+w1*f(i+1),y1],[s+w1*f(i),y1]],d,i%2?[244,240,230]:[46,150,190],60)}};
    st(a+1.05,y+.55,y+2.1,.42,.62,low?4:8);for(const[x,h,r]of[[.55,2.2,.2],[.85,2.34,.24],[1.2,2.3,.25],[1.5,2.2,.2],[1.02,2.58,.2],[1.3,2.52,.17],[1.9,.5,.16],[2.15,.42,.14],[1.7,.38,.13]])lit([255,216,120],60,()=>disc(F,a+x,y+h,r,d+.008,10));
    T(F,'BEST SEATS','sans',a+4.15,y+2.15,.3,d+.01,[255,240,214],{em:150});T(F,'IN THE HOUSE','sans',a+4.15,y+1.62,.3,d+.01,[255,240,214],{em:150});T(F,'popcorn and drinks inside','round',a+4.15,y+1.05,.15,d+.01,[255,214,130],{em:150})}
  const SD=1.15;low1(26.2,37.42,21.9,26.72,SD,[28.0,34.0,22.36,25.32],orbit);lit(BLUE,110,()=>B.box(F,26.2,37.46,26.8,26.87,SD+.04,SD+.08,'ftb'));
  at(F,32);stone(BLK2);bake(true,()=>{B.q(F,[37.42,21.9,-.1],[37.42,21.9,SD],[37.42,26.72,SD],[37.42,26.72,-.1],[1,0,0],'s');lead();flat(26.2,37.42,-3,.1,26.72)});
  lit([250,206,156],62,()=>{const px=32.15,py=23.66,pr=1.0,d=SD+.215;disc(F,px,py,pr+.05,d,low?14:32);});lit([222,146,92],62,()=>disc(F,32.15,23.66,1.0,SD+.218,low?14:32));
  if(!low)fine(F,32,()=>{const px=32.15,py=23.66,d=SD+.221,bd=(y0,y1,col)=>lit(col,62,()=>{const p=[],q=[];for(let i=0;i<=6;i++){const y=y0+(y1-y0)*i/6,x=Math.sqrt(Math.max(0,1-y*y));p.push([px+x,py+y]);q.unshift([px-x,py+y])}H.shape?slab(F,[...p,...q],d-.001,d,{edge:false}):0});bd(-.62,-.44,[250,214,150]);bd(-.16,.1,[250,214,150]);bd(.34,.46,[176,96,76]);bd(.66,.78,[250,214,150]);
    lit([236,240,255],66,()=>{for(const[s,y,r]of[[28.4,23.9,.03],[28.9,24.25,.02],[29.3,23.5,.035],[29.9,24.1,.022],[30.4,23.3,.028],[28.7,23.1,.022],[30.7,24.3,.03],[33.5,24.9,.03],[33.7,22.8,.024],[31,22.7,.022],[29.9,23.0,.02],[33.4,24.2,.02],[32.3,25.1,.026],[28.3,24.9,.02]])disc(F,s,y,r,d,6)})});
  T(F,'A QUIET ORBIT','sans',29.75,24.75,.34,SD+.23,[244,240,255],{em:150});T(F,'COMING SOON','sans',29.4,22.75,.16,SD+.23,[255,214,160],{em:150});
  // ------------------------------------------------ glass lounge over the door
  const a=8.95,z=26.15,f0=22.66,f1=27.0,D=3.6,n=14,w=(z-a)/n,GT=[120,160,156];
  const GL=fr(X(a,-.02),X(a,D)),GR=fr(X(z,D),X(z,-.02));
  if(low){at(F,17);for(let i=0;i<7;i++)pane(F,op(a+(i+.5)*(z-a)/7,(z-a)/7,f0,f1),D,2,[60,66,66]);for(const G of[GL,GR]){at(G,1);pane(G,op(G.L/2,G.L,f0,f1),0,2,[60,66,66])}lead();flat(a,z,0,D,f1)}
  else{
    // the room behind: dark wall, timber slats, a line of light, teal chairs
    at(F,17);set(PL,[38,40,42]);flat(a,z,0,D-.05,f0+.03);B.panel(F,a,z,f0,26.35,.015);set(PL,[58,44,32]);B.panel(F,a+.9,z-.3,23.2,25.5,.03);fine(F,17,()=>{set(PL,[176,128,70]);for(let i=0;i<7;i++)B.box(F,13.4,20.4,25.66+.0,25.72,.35+i*.42,.5+i*.42,'flrb');
      set(PL,[52,166,186]);for(const[s,d]of[[10.9,2.5],[11.8,2.7],[13.2,1.9],[14.5,2.7],[16.1,2.6],[17.0,2.2],[18.4,2.7],[19.6,2.2],[21.1,2.7],[22.3,2.3],[23.6,2.7],[24.7,2.2]]){B.box(F,s-.36,s+.36,f0+.15,f0+.45,d-.36,d+.36,'flrtb');B.box(F,s-.36,s+.36,f0+.45,f0+.9,d-.36,d-.22,'flrt')}
      for(const[s,d]of[[12.5,2.2],[15.3,2.3],[20.4,2.3],[23,1.7]]){const q=F.at(s,d);set(PL,[70,58,44]);B.lathe(q[0],q[1],[[.25,f0+.04],[.04,f0+.08],[.04,f0+.68],[.34,f0+.7],[.34,f0+.74],[0,f0+.74]],8)}
      for(const[s,d,h]of[[11.2,2,.9],[12.1,2.3,.6],[14,2,.8],[15.4,2.4,.5],[17.3,1.8,.9],[19,2.3,.6],[21.3,2,.8],[22.9,2.4,.55]]){const q=F.at(s,d);lit([255,206,130],140,()=>B.lathe(q[0],q[1],[[0,f1-h-.35],[.11,f1-h-.25],[.11,f1-h-.13],[0,f1-h]],6))}});
    lit([255,214,120],170,()=>{const d=D-.75;B.box(F,10.5,25.4,25.72,25.79,d,d+.05,'fb');B.box(F,10.5,10.57,23.0,25.72,d,d+.05,'flr');B.box(F,25.33,25.4,23.0,25.72,d,d+.05,'flr')});
    set(PL,[20,22,24]);B.panel(F,20.4,25.2,24.55,25.4,D-.9);T(F,'DOLBY CINEMA','sans',23.1,24.98,.28,D-.86,[244,246,246],{em:150});set(PL,[240,242,242]);for(const e of[-1,1])B.panel(F,20.93+e*.17-.13,20.93+e*.17+.13,24.84,25.14,D-.86);set(PL,[20,22,24]);for(const e of[-1,1])disc(F,20.93+e*.04,24.99,.1,D-.85,10);
    clear(F,GT,()=>{B.panel(F,a,z,f0,f1,D);for(const G of[GL,GR])B.panel(G,0,G.L,f0,f1,0);flat(a,z,0,D,f1)});
    fine(F,17,()=>{set(PL,[44,50,50]);for(let i=0;i<=n;i++){const s=a+i*w;B.box(F,s-.022,s+.022,f0,f1+.02,D-.04,D+.07,'flr');B.box(F,s-.03,s+.03,f1-.14,f1+.02,0,D,'flrb')}B.box(F,a,z,f1-.02,f1+.05,D-.08,D+.05,'ftb');B.box(F,a,z,f0-.02,f0+.1,D-.06,D+.05,'ftb');for(let i=1;i<8;i++)B.box(F,a,z,f1-.02,f1+.03,D*i/8-.02,D*i/8+.02,'tb')});
    for(const G of[GL,GR])fine(G,2,()=>{set(PL,[44,50,50]);for(const s of[0,1.25,2.45,G.L-.05])B.box(G,s,s+.06,f0,f1,-.03,.04,'flr');B.box(G,0,G.L,f1-.03,f1+.05,-.05,.04,'ftb');B.box(G,0,G.L,f0,f0+.1,-.05,.04,'ftb')})}
  name(F,i=>[14.15+.93*i,25.42],.8,1.34,.2,D+.14,D+.32,[[238,240,242],[70,76,78],[238,240,242]]);if(!low)fine(F,16,()=>{set(PL,[52,56,58]);for(const y of[25.32,26.84])B.box(F,13.0,20.3,y,y+.07,D+.12,D+.2,'ftb');for(const s of[13.1,16.4,20.2])B.box(F,s-.03,s+.03,25.32,26.9,D,D+.13,'lrtb')});
  // ------------------------------------------------ the gold canopy, in three lengths, and its bulbs
  const cap=(s0,s1,d1,yb,ym,yt,strip,txt)=>{at(F,(s0+s1)/2);gold();const split=ym<yt-.3;bake(true,()=>{B.box(F,s0,s1,split?ym:yb,yt,0,d1,'flr');if(split)B.box(F,s0,s1,yb,ym,0,d1-.06,'flr');lead();flat(s0,s1,0,d1,yt);set(PL,[30,29,28]);flat(s0,s1,-2.4,d1-.06,yb,-1,[.5,.5,.7,.7])});
      if(split&&!low){gold(.6);B.q(F,[s0,ym,d1-.06],[s1,ym,d1-.06],[s1,ym,d1],[s0,ym,d1],[0,-1,0],'t')}
      if(!low)fine(F,(s0+s1)/2,()=>{gold(1.06);B.box(F,s0-.04,s1+.04,yt-.07,yt+.03,d1-.1,d1+.05,'flrtb');B.box(F,s0-.03,s1+.03,yb-.03,yb+.07,d1-.16,d1+.0,'flrtb');gold(.8);for(let s=s0+3.1;s<s1-1;s+=3.1)B.panel(F,s-.006,s+.006,split?ym:yb,yt-.07,d1+.002)});
      if(strip){const[p,q,l,h,c,e]=strip,k=d1-(split?.055:0);lit(c,e,()=>B.panel(F,p,q,l,h,k+.008));if(!low)fine(F,(p+q)/2,()=>{gold(.7);for(const y of[l-.05,h])B.box(F,p-.05,q+.05,y,y+.05,k,k+.05,'ftb')});for(const[t,c,h]of txt||[])T(F,t,'sans',c,(l+strip[3])/2,h,k+.014,[40,24,48],{k:h>.3?1.08:.9})}};
  cap(-.56,8.72,1.86,SG,SG,22.02,[1.25,7.95,21.42,21.86,LILAC,62],[['BOOK NOW',4.6,.2]]);
  cap(8.72,26.5,3.92,SG,21.95,22.66,[9.5,26.1,21.32,21.9,LILAC,62],[['ODEON LUXE LEICESTER SQUARE HOME OF PREMIERES',17.8,.34]]);
  cap(26.5,37.4,3.15,SG,SG,22.06,[26.75,37.0,21.36,21.86,[112,110,104],0]);
  {let k=0;const h=i=>{const q=Math.sin(i*127.1+11.7)*43758.5453;return q-Math.floor(q)},amber=[255,178,88];
    for(const[s0,s1,d1,rows]of[[-.3,8.6,1.6,7],[8.9,26.3,3.65,13],[26.7,37.2,2.9,10]])for(let c=s0;c<s1;c+=6)for(let pass=0;pass<1;pass++){const e=Math.min(s1,c+6),f=()=>lit(amber,255,()=>{for(let r=0;r<rows;r++)for(let s=c;s<e;s+=r<3?.26:.5){k++;const d=d1-r*.3-.12*h(k),p=s+.24*h(k+.5);if(low&&k%7)continue;const y=SG-.1-.62*h(k+.25),R=low?.07:.036,q=low?[[0,1,0],[1,0,0],[0,-1,0],[-1,0,0]]:null;
        if(low)B.q(F,[p,y-R,d],[p+R,y,d],[p,y+R,d],[p-R,y,d],[0,0,1]);else{const v=[[1,0],[0,1],[-1,0],[0,-1]],t=B.fv(F,p,y+.09,d,0,1,0,0,0,1),b=B.fv(F,p,y-.07,d,0,-1,0,0,0,1),m=v.map(([x,w])=>B.fv(F,p+x*R,y,d+w*R,x,0,w,0,0,1));for(let i=0;i<4;i++){B.tri(t,m[i],m[(i+1)%4]);B.tri(b,m[(i+1)%4],m[i])}}}});
      if(low){at(F,c+3);f()}else fine(F,c+3,f)}
    for(let s=1.5;s<37;s+=4)ctx.glow.push([...X(s,s<8?1:2.4),20.5,1.0])}
  // ------------------------------------------------ street level: dark doors behind black piers, ticket wall, coffee shop
  const DB=-2.35,gA=g(0),gZ=g(36);at(F,10);set(MAT.GRANITE,[108,108,106]);B.q(F,[N0,gA+.03,DB],[L,gZ+.03,DB],[L,gZ+.03,.15],[N0,gA+.03,.15],[0,1,0],'t',[.6,.6,1,1]);
  jet();bake(true,()=>{at(F,2);B.panel(F,N0,4.25,17.4,SG,0);B.q(F,[4.25,17.4,DB],[4.25,17.4,0],[4.25,SG,0],[4.25,SG,DB],[1,0,0],'s');at(F,18);B.panel(F,4.25,L,17.4,SG,DB-.25);B.q(F,[L-.02,17.4,DB-.2],[L-.02,17.4,0],[L-.02,SG,0],[L-.02,SG,DB-.2],[-1,0,0],'s')});
  const PR=[8.7,13.9,19.2,24.5,30.5];for(const s of PR){at(F,s);set(MAT.GRANITE,[44,44,46]);box(F,s-.42,s+.42,17.4,SG,-.95,-.1,'flr')}
  [4.25,...PR,L-.1].forEach((s,i,Q)=>{if(i===Q.length-1)return;const a=s+.1,b=Q[i+1]-.1,m=low?2:4,y=Math.min(g(a),g(b))-.05;leaves(F,a,b,y,SG-.45,DB,m,[40,39,37],{h:y+2.35,t:4});at(F,(a+b)/2);set(PL,[22,22,24]);box(F,a-.1,b+.1,SG-.5,SG,DB-.05,DB+.12,'fb')});
  {const y=g(2);at(F,2);gold(1);box(F,.55,4.05,y+.75,y+2.72,0,.1,'flrtb');jet();for(const[p,q]of[[.68,2.22],[2.38,3.92]])B.panel(F,p,q,y+1.86,y+2.62,.11);lit([60,96,190],70,()=>{B.panel(F,2.5,3.8,y+1.94,y+2.54,.118)});lit([46,40,58],60,()=>B.panel(F,.8,2.1,y+1.94,y+2.54,.118));T(F,'TICKETS','sans',3.15,y+2.24,.17,.126,[250,240,210],{em:150});T(F,'NOW SHOWING','sans',1.45,y+2.24,.13,.126,[240,210,140],{em:150});
    for(let i=0;i<4;i++){const s=.98+.86*i;set(PL,[40,40,42]);box(F,s-.27,s+.27,y+.86,y+1.72,.1,.24,'flrtb');lit([120,150,190],60,()=>B.panel(F,s-.18,s+.18,y+1.22,y+1.62,.245))}}
  {const s=33.5,y=g(s);at(F,s);set(PL,[84,16,34]);box(F,s-1.5,s+1.5,y+2.5,y+3.15,DB+.1,DB+.3,'flrtb');putMark(B,F,ctx,sign,3,s,y+2.84,2.4,.44,DB+.31,[84,16,34],[250,248,244],0);const q=fr(X(30.95,-.15),X(30.95,.75));at(q,.4)}
  // ------------------------------------------------ black sign on the flank of the house next door: the name again, read downwards
  const Q0=36.42,Q1=37.3,QN=fr(X(Q0,-3.3),X(Q0,.36));at(F,Q0);set(PL,[42,45,56]);bake(true,()=>B.panel(QN,0,QN.L,26.7,34.85,0));set(PL,[148,154,164]);bake(true,()=>{B.panel(F,Q0,Q1,26.7,34.85,.36);B.q(F,[Q1,26.7,0],[Q1,26.7,.36],[Q1,34.85,.36],[Q1,34.85,0],[1,0,0],'s');flat(Q0,Q1,-.4,.36,34.85)});if(!low)fine(F,Q0,()=>{set(PL,[92,97,106]);for(const y of[28.3,30.4,32.5])B.panel(F,Q0,Q1,y-.012,y+.012,.366)});
  name(QN,i=>[1.3,33.1-1.52*i],1.05,1.36,.24,0,.16,[[214,217,222],[38,42,56],[60,65,84]]);
  // ------------------------------------------------ everything behind: side walls, the hall's long roof, the stage end
  const C1=[-432.43,62.07],C2=[-433.05,68.21],C3=[-424.31,69.45],C4=[-427.91,99.36],br=(k=1)=>()=>set(MAT.BRICK,[146*k,124*k,104*k]),EV=33.1;
  back(C4,O,17.3,EV,br(.9));back(Z,C1,17.3,EV,br(.9));back(C1,C2,17.3,EV,br());back(C2,C3,17.3,38.4,br());back(C3,C4,17.3,38.4,br(),{rows:[[19.5,21.2],[23.2,24.9]],p:4.2,f:[70,72,74]});
  const WG=fr(X(BS,-3),X(Q0,-3),26,34);at(WG,2);stone(BLK2);bake(true,()=>B.panel(WG,0,WG.L,26.4,33.2));at(F,18);
  {const R=15.1,rf=39.2,rb=36.3,dr=-41.2,b2=-49.5;at(F,R);set(MAT.LEAD,[132,138,142]);const sl=(s,g)=>{const dh=rf-EV,ws=Math.abs(R-s),l=Math.hypot(dh,ws);quad([s,EV,AD],[R,rf,AD],[R,rb,dr],[s,EV,dr],[g*dh/l,ws/l,0],'t')};bake(true,()=>{sl(-.05,-1);sl(BS,1)});
    set(MAT.BRICK,[132,112,96]);const t=(y,d,n)=>{const i=[[-.05,EV],[BS,EV],[R,y]].map(p=>B.fv(F,p[0],p[1],d,0,0,n,p[0],p[1],1));B.tri(...i)};
    at(F,R,'hero');bake(true,()=>{B.panel(F,-.05,BS,EV-.1,38.4,dr);B.q(F,[-.05,EV-.1,dr],[-.05,EV-.1,b2],[-.05,38.4,b2],[-.05,38.4,dr],[-1,0,0],'s');B.q(F,[BS,EV-.1,dr],[BS,EV-.1,b2],[BS,38.4,b2],[BS,38.4,dr],[1,0,0],'s')});
    set(MAT.ASPHALT,[122,121,118]);bake(true,()=>{poly([X(-.05,dr),C4,C3,X(BS,dr)].map(p=>p),38.4,1);poly([X(BS,-3),C1,C2,X(BS,-41.3)],33.1,1);poly([X(BS,-3),Z,C1],33.1,1)});
    // plant on the roofs
    if(!low)for(const[s,d,w,e,h,y]of[[33.4,-12,3.4,5,1.7,33.1],[33.6,-24,3,7,2.1,33.1],[7,-45,5,4,1.8,38.4],[20,-45.5,7,3.6,1.5,38.4],[12,-3,3,2.4,1.1,38.9]]){at(F,s);set(PL,[158,160,160]);B.box(F,s-w/2,s+w/2,y,y+h,d-e/2,d+e/2,'flrt');B.q(F,[s-w/2,y,d-e/2],[s+w/2,y,d-e/2],[s+w/2,y+h,d-e/2],[s-w/2,y+h,d-e/2],[0,0,-1])}}
  // a caped figure keeps watch on the parapet by the tower
  {const q=F.at(8.05,-.05),x=q[0],y=q[1],b=40.16;at(F,8);set(PL,[170,170,166]);B.box(F,7.65,8.45,b,b+.25,-.45,.35,'flrt');set(MAT.LEAD,[70,66,60]);B.lathe(x,y,[[.2,b+.25],[.17,b+1.0],[.24,b+1.5],[.3,b+1.85],[.12,b+2.02],[.13,b+2.12],[.14,b+2.25],[.06,b+2.38],[0,b+2.4]],low?6:9);for(const e of[-1,1]){slab(F,[[8.05+e*.16,b+.3],[8.05+e*.62,b+.45],[8.05+e*.5,b+1.3],[8.05+e*.24,b+1.95]].map(p=>p),-.3,-.16);B.q(F,[8.05+e*.62,b+.45,-.3],[8.05+e*.16,b+.3,-.3],[8.05+e*.24,b+1.95,-.3],[8.05+e*.5,b+1.3,-.3],[0,0,-1]);if(!low)slab(F,[[8.05+e*.05,b+2.33],[8.05+e*.13,b+2.3],[8.05+e*.11,b+2.58]],-.1,0)}}
  post(X(N0,.1),X(4.3,.1));post(X(4.3,.1),X(4.3,DB));post(X(4.3,DB),X(L,DB));post(X(L,DB),X(L,.2));post(C4,O);post(C3,C4);post(C2,C3);post(C1,C2);post(Z,C1);for(const s of PR){post(X(s-.42,-.1),X(s+.42,-.1))}}
