// HMS Belfast: triple 6-inch turrets, twin 4-inch, twin Bofors, directors. Each is drawn in its own frame, x ahead.
import{MAT}from'./builder.js?v=89e9b3a4';import{un,sub,cr,D,L,A,G,W,M,BLK,MAST,DECK,CANV,RAIL,ell}from'./lm_hmsbelfast_kit.js?v=89e9b3a4';
const T=Math.PI/180,mir=P=>[...P,...P.filter(p=>p[1]>1e-6).map(p=>[p[0],-p[1]]).reverse()];
// convex sheet given by its corners, painted to one side or the other
const sheet=(k,P,out,c)=>{k.B.c=c;let n=un(cr(sub(P[1],P[0]),sub(P[2],P[0])));if(n[0]*out[0]+n[1]*out[1]+n[2]*out[2]<0)n=n.map(v=>-v);k.face(P,1,n)};
// triple 6-inch Mark XXIII: roof 2.35 m above its foot. el = elevations port, middle, starboard; c = {p port, s starboard, f face, r roof, b:[barrel colours]}
export function turret(K,x,y,h,hd,el,c){const k=K.at(x,y,hd,h),low=K.low;k.reg=c.reg||null;k.col(c.p);const H=2.4,
    F=[[4.7,2.8],[4.3,3.3],[1.2,3.56],[-2.7,3.46],[-3.5,2.6],[-3.7,0]],R=[[3.35,2.7],[3.05,3.1],[1.0,3.36],[-2.5,3.28],[-3.15,2.45],[-3.35,0]],e=.3;
  for(const s of[1,-1]){const q=(P,i,z)=>[P[i][0],P[i][1]*s,z],w=s>0?c.p:c.s;for(let i=0;i<5;i++){const d=[F[i][1]-F[i+1][1],0];const u=sub(q(F,i+1,0),q(F,i,0)),n=un([-u[1]*-s*-1,0,0]);sheet(k,[q(F,i,e),q(F,i+1,e),q(R,i+1,H),q(R,i,H)],un([(F[i][0]+F[i+1][0])/2*.3,(F[i][1]+F[i+1][1])/2*s,.2]),w);sheet(k,[[F[i][0]*.95,F[i][1]*.95*s,0],[F[i+1][0]*.95,F[i+1][1]*.95*s,0],q(F,i+1,e),q(F,i,e)],un([(F[i][0]+F[i+1][0])*.15,(F[i][1]+F[i+1][1])/2*s,-.3]),w.map(v=>v*.72))}}
  // face: four cheeks between three open gun ports
  const Y=[2.02,0,-2.02],gw=.43,fx=z=>4.7-(z-e)/(H-e)*1.35,zc=H-.05,set=[0,-.75,0];
  const edges=[2.8,Y[0]+gw,Y[0]-gw,Y[1]+gw,Y[1]-gw,Y[2]+gw,Y[2]-gw,-2.8],hw=z=>1-(z-e)/(H-e)*.06;
  for(let i=0;i<8;i+=2)sheet(k,[[fx(e),edges[i]*(i?1:hw(e)),e],[fx(e),edges[i+1]*(i<6?1:hw(e)),e],[fx(H),edges[i+1]*(i<6?1:hw(H)),H],[fx(H),edges[i]*(i?1:hw(H)),H]],[1,0,.6],c.f);
  sheet(k,[[4.47,2.66,0],[4.47,-2.66,0],[4.7,-2.8,e],[4.7,2.8,e]],[1,0,-.5],[44,48,56]);
  // roof with the gun slots cut back into it
  k.col(c.r);const rb=1.55;const RP=mir(R).filter(p=>p[0]<3.2);k.flat([[rb,3.33],...R.slice(3).map(p=>p),...R.slice(3,5).map(p=>[p[0],-p[1]]).reverse(),[rb,-3.33]],H,1);
  k.face([[rb,3.33,H],[rb,Y[0]+gw,H],[3.35,Y[0]+gw,H],[3.35,2.7,H],[3.05,3.1,H]],1,[0,0,1]);k.face([[rb,-3.33,H],[rb,Y[2]-gw,H],[3.35,Y[2]-gw,H],[3.35,-2.7,H],[3.05,-3.1,H]],1,[0,0,1]);for(const i of[2,4])k.face([[rb,edges[i],H],[rb,edges[i+1],H],[3.35,edges[i+1],H],[3.35,edges[i],H]],1,[0,0,1]);
  for(let g=0;g<3;g++){const y0=Y[g],a=el[g]*T,ca=Math.cos(a),sa=Math.sin(a),tx=1.75+set[g],tz=1.25;k.col(c.f);
    // well behind each gun: cheeks and a back plate
    for(const s of[1,-1]){k.face([[rb,y0+s*gw,e],[fx(e),y0+s*gw,e],[fx(H),y0+s*gw,H],[rb,y0+s*gw,H]],[.5,.75,.95,.8],[0,-s,0])}
    k.face([[rb,y0-gw,e],[rb,y0+gw,e],[rb,y0+gw,H],[rb,y0-gw,H]],.45,[1,0,0]);k.face([[rb,y0-gw,e],[rb,y0+gw,e],[4.7,y0+gw,e],[4.7,y0-gw,e]],.35,[0,0,1]);
    k.col(c.b[g]);const P=(d)=>[tx+ca*d,y0,tz+sa*d],seg=low?7:14;k.turn(P(.4),[ca,0,sa],[[.4,0],[.42,.5],[.4,1.1],[.3,1.3],[.27,2.3],[.2,2.42],[.18,3.5],[.145,4.9],[.16,4.98],[.16,5.12],[.09,5.14]],seg);k.col([24,26,30]);k.turn(P(.4),[ca,0,sa],[[.09,5.145],[0,5.145]],low?5:10)}
  if(!low){k.col(c.r.map(v=>v*.9));for(const[u,v]of[[-.6,2.4],[-.6,-2.4],[-2.6,1.6],[-2.6,-1.6],[.6,1.1],[.6,-1.1]])k.turn([u,v,H],[0,0,1],[[.13,0],[.13,.12],[.05,.2],[0,.2]],8);k.block(-2.2,-1.1,-.6,.6,H,H+.14);k.block(-2.05,-1.25,-.45,.45,H+.14,H+.18);k.block(-.3,.1,-1.9,-1.2,H,H+.1);k.block(-.3,.1,1.2,1.9,H,H+.1);
    for(const s of[1,-1]){k.col((s>0?c.p:c.s).map(v=>v*.93));k.wire([[.8,3.56*s,.95],[-2.6,3.46*s,.95]],.025);k.wire([[.6,3.52*s,1.45],[-2.5,3.44*s,1.45]],.02);k.block(-3.3,-2.5,s>0?3.2:-3.52,s>0?3.52:-3.2,.95,1.5,{b:.04})}}
  return k}
// barbette drum
export const drum=(K,x,y,h0,h1,r,c)=>{K.col(c);K.wallr(ell(x,y,r,r,K.low?16:32),h0,ell(x,y,r,r,K.low?16:32),h1,{ao:.7});K.flat(ell(x,y,r,r,K.low?16:32),h1,1)};
// twin 4-inch Mark XIX in its rounded shield
export function four(K,x,y,h,hd,el,c,bc=[56,62,74]){const k=K.at(x,y,hd,h),low=K.low;k.reg=null;k.col([60,66,78]);k.turn([0,0,0],[0,0,1],[[1.25,0],[1.25,.25],[.9,.4],[.8,.7]],16);
  const top=(t)=>[1.15*Math.cos(t)-.35,.55+1.35*Math.sin(t)];const n=low?4:8,S=[];for(let i=0;i<=n;i++){const t=i/n*Math.PI*.5;S.push(t)}
  // shield section across: low skirt, rounded shoulder, flat crown; carried back from the slotted face
  const sec=(x,w,hh)=>[[x,w,.25],[x,w,.9*hh],[x,w*.92,1.35*hh],[x,w*.7,1.72*hh],[x,w*.36,1.9*hh],[x,.24,1.94*hh]],X=[sec(1.25,1.35,.96),sec(.3,1.42,1.03),sec(-.8,1.36,1.0),sec(-1.7,1.05,.86),sec(-2.15,.72,.62)];
  k.col(c);for(const s of[1,-1]){for(let j=0;j<X.length-1;j++)for(let i=0;i<5;i++){const P=[X[j][i],X[j+1][i],X[j+1][i+1],X[j][i+1]].map(p=>[p[0],p[1]*s,p[2]]),m=[P[0][0]*.05-(j>1?.35:0),(P[0][1]+P[2][1])/2,(P[0][2]+P[2][2])/2-.75];sheet(k,P,un(m),c)}
    const E=X[4].map(p=>[p[0],p[1]*s,p[2]]);k.face([...E,[E[5][0],0,E[5][2]],[E[0][0],0,.25]],.8,[-1,0,0]);
    // face cheeks each side of the guns
    k.face([[1.25,1.35*s,.25],[1.25,.62*s,.25],[1.25,.62*s,1.78],[1.25,.9*s,1.6],[1.25,1.24*s,1.3],[1.25,1.35*s,.86]],1,[1,0,0]);for(let j=0;j<2;j++)k.face([[X[j][5][0],.24*s,X[j][5][2]],[X[j+1][5][0],.24*s,X[j+1][5][2]],[X[j+1][5][0],0,X[j+1][5][2]],[X[j][5][0],0,X[j][5][2]]],1,[0,0,1])}
  k.face([[1.25,.2,.25],[1.25,-.2,.25],[1.25,-.2,1.84],[1.25,.2,1.84]],1,[1,0,0]);k.col([46,50,58]);k.face([[.9,.64,.25],[.9,-.64,.25],[.9,-.64,1.8],[.9,.64,1.8]],.4,[1,0,0]);
  const a=el*T;for(const s of[.41,-.41]){k.col(bc);k.turn([.5,s,1.15],[Math.cos(a),0,Math.sin(a)],[[.2,0],[.2,1],[.14,1.1],[.13,2],[.085,2.2],[.07,4.3],[.08,4.35],[.08,4.5],[.03,4.5]],low?6:10)}
  return k}
// twin 40 mm Bofors Mark V in a splinter shield
export function bofors(K,x,y,h,hd,el,c,bc=[40,42,48]){const k=K.at(x,y,hd,h),low=K.low;k.reg=null;k.col([92,98,108]);k.turn([0,0,0],[0,0,1],[[1.35,0],[1.35,.18],[.9,.3],[.75,.55]],14);k.col(c);
  k.loft([[1.25,-1.15],[1.25,1.15],[.7,1.42],[-1.1,1.42],[-1.5,1.1],[-1.5,-1.1],[-1.1,-1.42],[.7,-1.42]],.42,[[1.38,-1.25],[1.35,1.2],[.75,1.5],[-1.1,1.5],[-1.55,1.15],[-1.55,-1.15],[-1.1,-1.5],[.75,-1.5]],1.75,{bot:1,top:0});k.col([66,72,82]);k.flat([[1.3,-1.15],[1.3,1.15],[-1.5,1.1],[-1.5,-1.1]],1.35,1,.5);
  // curved fins that carry the loading gear
  const arc=[];for(let i=0;i<=(low?4:7);i++){const t=(200-i/(low?4:7)*175)*T;arc.push([-.35+.95*Math.cos(t),1.6+.95*Math.sin(t)])}
  for(const s of[1.25,.62,-.62,-1.25]){k.col(c);for(const e of[.04,-.04]){const V=[[-1.25,s+e,1.35],[.6,s+e,1.35],...[...arc].reverse().map(p=>[p[0],s+e,p[1]])];k.face(V,1,[0,Math.sign(e),0])}for(let i=0;i<arc.length-1;i++)k.face([[arc[i][0],s-.04,arc[i][1]],[arc[i][0],s+.04,arc[i][1]],[arc[i+1][0],s+.04,arc[i+1][1]],[arc[i+1][0],s-.04,arc[i+1][1]]],1,un([arc[i][0]+.35,0,arc[i][1]-1.55]))}
  const a=el*T;for(const s of[.3,-.3]){k.col(bc);k.turn([-.5,s,1.85],[Math.cos(a),0,Math.sin(a)],[[.16,0],[.16,1],[.1,1.1],[.075,1.3],[.055,2.45],[.1,2.65],[.1,2.75]],low?5:8)}
  if(!low){k.col([30,34,40]);for(const s of[1,-1])for(const u of[-.7,.2])k.port([u,1.47*s,.85],[0,s,0],.15,null)}return k}
// high-angle director: drum on a pillar; cover = its tarpaulin colour or null
export function hacs(K,x,y,h0,h1,r,c,cover,ring=[150,160,172]){const low=K.low,n=low?12:22;K.col(c);K.turn([x,y,h0],[0,0,1],[[r*.58,0],[r*.58,h1-h0-.5]],n);K.col(c.map(v=>v*.62));K.turn([x,y,h1-.5],[0,0,1],[[r*.58,0],[r*1.02,.35],[r*1.06,.5]],n);K.col(c);K.turn([x,y,h1],[0,0,1],[[r*1.06,0],[r,.05],[r,1.15]],n);K.col(ring);K.turn([x,y,h1+.5],[0,0,1],[[r,0],[r+.05,.03],[r+.05,.1],[r,.13]],n);
  if(cover){K.col(cover);K.turn([x,y,h1+1.1],[0,0,1],[[r*1.07,-.15],[r*1.09,.1],[r*1.02,.5],[r*.84,.95],[r*.5,1.28],[r*.2,1.38],[0,1.4]],n,{smooth:1});K.turn([x,y,h1+2.4],[0,0,1],[[.2,0],[.34,.25],[.3,.6],[0,.75]],low?6:10)}
  else{K.col([78,84,92]);K.flat(ell(x,y,r,r,n),h1+1.05,1,.6);K.col(c);if(!low){for(let i=0;i<4;i++){const P=[];for(let j=0;j<=8;j++){const t=j/8*Math.PI;P.push([x+Math.cos(t)*r*.95,y-.45+i*.3,h1+1.15+Math.sin(t)*.85])}K.wire(P,.025)}}K.block(x-.5,x+.5,y-.5,y+.5,h1+1.05,h1+1.5)}}
