// The house south of the Salisbury (survey building 458): plum brick with white painted stone, a canted stone bay on its corner, a tiled mansard with one white dormer,
// and the restaurant in its foot. Seen in the same photographs; the side alley and the back are guessed.
import{MAT}from'./builder.js?v=2b0547ed';
import{sign}from'./facade.js?v=2b0547ed';
import{MARK,WHO}from'./logos.js?v=2b0547ed';
import{putMark}from'./brands.js?v=2b0547ed';
const PL=[120,66,56],WS=[222,218,206],RD=[150,30,38];
export function next(X){const{K,B,ctx,low,E,pl,Z0,win,rod,nub}=X,{set,bake,fr,at,fine,mld,run,wall,jamb,ring,disc,box,poly,balustrade,op}=K;
  const st=(c=WS)=>set(MAT.STUCCO,c),br=()=>set(MAT.BRICK,PL),SE=[-313.9,106.69],SW=[-325.6,106.36],W2=[-326.44,113.93],o=s=>s+6.85,T=36.1;
  const N=fr(E(-6.85),E(-.72),Z0,T),A=fr(SE,E(-6.85),Z0,T),Q=fr(SW,SE,Z0,T),W=fr(W2,SW,Z0,T);
  const lv=[[23.4,25.78,24.86],[26.92,28.86,28.06],[30.1,31.96,31.15],[33.2,34.96,34.3]],P=[[o(-2.84),o(-2.2)],[o(-1.9),o(-1.26)]];
  const w=lv.map(([a,b,t])=>win(N,0,P,a,b,t,{up:2,tc:WS,t:.2,r:.16})),wa=lv.slice(2).map(([a,b,t])=>win(A,0,[[.45,1.5]],a,b,t,{up:2,tc:WS,t:.16}));
  // the stone bay that wraps the corner, two floors high
  const b0=E(-4.95),b1=E(-5.3,.55),b2=E(-6.75,.55),b3=[SE[0]+.62,SE[1]+.55],b4=[SE[0]+.1,SE[1]+.1],BY=[fr(b2,b1,23,30),fr(b3,b2,23,30),fr(b1,b0),fr(b4,b3)],bw=[];
  bake(true,()=>{at(N,3);br();wall(N,0,N.L,23,T,w.map(q=>q.p));at(A,1);wall(A,0,A.L,23,T,wa.map(q=>q.p));set(MAT.BRICK,[140,104,80]);at(Q,5);wall(Q,0,Q.L,Z0,T);at(W,3);wall(W,0,W.L,Z0,T);
    at(N,1);st();for(const F of BY){const m=F.L/2,h=Math.min(.5,F.L*.33),q=F.L>1?lv.slice(0,2).map(([a,b,t])=>win(F,0,[[m-h,m+h]],a,b,t,{up:2,tc:WS,t:.1,r:.14})):[];st();wall(F,0,F.L,23,30,q.map(z=>z.p));bw.push(...q)}
    set(MAT.LEAD,X.LEAD);poly([b0,b1,b2,b3,b4,E(-6.85)].reverse(),29.98);B.c=[150,146,138];poly([b0,b1,b2,b3,b4,E(-6.85)],23.02,-1);st();run([b4,b3,b2,b1,b0],[[0,29.45],[.06,29.5],[.12,29.62],[.2,29.7],[.2,29.82],[0,29.9]],{sel:'hero'});run([b4,b3,b2,b1,b0],[[0,26.1],[.06,26.14],[.14,26.28],[.14,26.36],[0,26.42]],{sel:'hero'});for(const F of BY)if(F.L>1)balustrade(F,0,F.L,29.9,.9,0,.18,[[.1,.1],[F.L-.1,.1]],.2);
    // courses, cornice and gutter
    for(const[y,d]of[[26.3,.12],[29.6,.1],[32.7,.1]]){st();run(y>30?[SE,E(-6.85),E(-.72)]:[b0,E(-.72)],[[0,y],[d*.5,y+.02],[d,y+.14],[d,y+.22],[0,y+.28]],{sel:'hero'})}
    st();run([SE,E(-6.85),E(-.72)],[[0,35.5],[.06,35.53],[.1,35.7],[.26,35.84],[.3,35.9],[.3,36.0],[0,36.04]],{sel:'hero'});pl([30,31,35]);run([SE,E(-6.85),E(-.72)],[[.1,36.0],[.34,36.0],[.38,36.1],[.36,36.22],[.05,36.24]],{sel:'hero'});
    // tiled slope, leads, party stacks
    set(MAT.BRICK,X.TILE);for(const[F,a,z]of[[A,0,A.L],[N,0,N.L]]){at(F,(a+z)/2);B.q(F,[a,36.1,-.02],[z,36.1,-.02],[z,38.7,-.5],[a,38.7,-.5],[0,.18,.98],'f')}set(MAT.LEAD,X.LEAD);at(N,3);poly([SE,E(-6.85,-.45),E(-.72,-.45),W2,SW],38.68);set(MAT.BRICK,[140,104,80]);for(const F of[Q,W])B.panel(F,0,F.L,T,38.7,0);{const S=fr(E(-.72,-.3),E(-.72,-11.6));B.panel(S,0,S.L,T,38.7,0)}
    set(MAT.BRICK,X.CH);at(A,.5);const k=fr([-315.9,107.35],[-313.5,107.45]);for(const[x,y0,y1]of[[0,38.5,43.6],[.08,43.6,43.8],[.14,43.8,44.0],[.05,44.0,44.2]]){B.box(k,-x,k.L+x,y0,y1,-.55-x,.55+x,'flrtb');B.q(k,[-x,y0,-.55-x],[k.L+x,y0,-.55-x],[k.L+x,y1,-.55-x],[-x,y1,-.55-x],[0,0,-1])}pl([196,186,170]);for(let i=0;i<4;i++){const p=k.at(.35+i*.57,0);B.lathe(p[0],p[1],[[.13,44.18],[.12,44.5],[.15,44.55],[.09,44.58]],low?5:7)}});
  for(const q of[...w,...wa,...bw])q.draw();
  // white dormer under a pediment
  {const c=o(-2.05),q=win(N,.0,[[c-.62,c-.05],[c+.05,c+.62]],36.5,38.2,0,{tc:WS,t:.1,r:.12});bake(true,()=>{at(N,c);st();wall(N,c-.92,c+.92,36.1,38.5,[q.p]);for(const g of[-1,1])B.q(N,[c+g*.92,36.1,-.9],[c+g*.92,36.1,0],[c+g*.92,38.5,0],[c+g*.92,38.5,-.9],[g,0,0],'s');mld(N,c-1.02,c+1.02,[[-.9,38.4],[.05,38.42],[.14,38.52],[.14,38.62],[-.9,38.66]]);K.slab(N,[[c-1.05,38.62],[c+1.05,38.62],[c,39.35]],-1.2,.08)});q.draw()}
  pl(X.IR);{const p=N.at(o(-4.72),.1);at(N,2);B.lathe(p[0],p[1],[[.05,23.2],[.05,35.5]],low?4:7)}
  if(!low)for(const g of[0,1])fine(N,1.5,()=>{st();for(const F of BY.slice(0,2))for(const s of[.17,F.L-.17])for(let i=0;i<4;i++)nub(F,s,25.5-.24*i,.08-.01*i,.1,.08,0)});
  // the restaurant: white piers, plate glass, red awning, the round pepper sign
  bake(true,()=>{for(const[F,L]of[[N,[[o(-6.3),o(-3.5)],[o(-3.1),o(-.95)]]],[A,[[.3,A.L-.35]]]]){at(F,F.L/2);st();const q=L.map(([a,z])=>({a,z,y0:18.9,y1:22.25,r:0}));wall(F,0,F.L,Z0,23.05,q);for(const p of q){jamb(F,p,0,-.3)}}st();run([SE,E(-6.85)],[[0,22.8],[.05,22.82],[.05,22.9],[.12,22.95],[.24,23.06],[.3,23.12],[.3,23.2],[0,23.24]],{sel:'hero'})});
  for(const[F,L]of[[N,[[o(-6.3),o(-3.5)],[o(-3.1),o(-.95)]]],[A,[[.3,A.L-.35]]]])for(const[a,z]of L){at(F,(a+z)/2);K.pane(F,op((a+z)/2,z-a,19.3,22.25),-.24,7,[36,34,34]);pl([40,38,38]);box(F,a,z,18.9,19.3,-.3,-.2,'ft');if(!low){for(const s of[a,(a+z)/2,z-.05])box(F,s,s+.05,19.3,22.25,-.26,-.18,'flr');box(F,a,z,21.5,21.56,-.26,-.18,'ftb');st();mld(F,a-.12,z+.12,[[0,22.3],[.06,22.32],[.06,22.4],[0,22.44]])}}
  for(const[a,z]of[[o(-6.3),o(-3.5)],[o(-3.1),o(-.95)]]){at(N,(a+z)/2);pl(RD);for(const g of[1,-1])B.q(N,[a,21.35,1.3],[z,21.35,1.3],[z,22.3,.06],[a,22.3,.06],[0,g*.8,g*.6],'t');B.panel(N,a,z,21.15,21.35,1.3);pl([40,38,38]);if(!low)for(const s of[a+.05,z-.05])rod(X.P3(N,s,-.02,21.2),X.P3(N,s,1.28,21.33),.016,4)}
  {const s=o(-1.55),p=N.at(s,0),i=(WHO.find(q=>q[0].test('Chipotle'))||[])[2];at(N,s);pl(RD);const H=fr(E(-2.2,.62),E(-.9,.62)),c=H.L/2;box(N,s-.03,s+.03,22.4,22.5,0,.56,'flrtb');ring(H,c,22.45,0,.56,-.06,.03,low?10:24);if(i!=null&&i>=0)putMark(B,H,ctx,sign,i,c,22.45,.9,.9,.036,RD,[245,240,232]);else if(!low)ring(H,c,22.45,.36,.42,.03,.04,18)}
}
