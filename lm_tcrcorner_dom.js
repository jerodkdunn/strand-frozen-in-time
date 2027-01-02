// The Dominion Theatre of 1929 at the corner of Tottenham Court Road and New Oxford Street: the bowed front between its pylons, the canopy, the tall block with its bank below, and the stair to the subway before it.
// The theatre keeps its name; the show on its boards is made up. Measured from street photographs (see CREDITS.txt).
import{MAT}from'./builder.js?v=aeb3b9e0';
import{kit2,PI,cos,sin,hyp,mix,sh,lerp,unit,bare}from'./lm_tcrcorner_kit.js?v=aeb3b9e0';
import{ionic,ionPilaster}from'./orders.js?v=aeb3b9e0';
import{cutOut,mend,well,round}from'./lm_cx_kit.js?v=aeb3b9e0';
const ST=[170,155,129],STD=[146,132,108],STL=[186,171,145],WH=[232,230,222],HB=[14,74,178],NIGHT=[24,26,58],GOLD=Object.assign([214,172,84],{mt:.95}),PANE=[34,36,38];
export const W0=[-534.5,771.52],CL=[-518.5,749.95],CR=[-513.5,748.1],EE=[-489,753.85];
const wu=unit(W0,CL),wn=[wu[1],-wu[0]],Wp=(s,d=0)=>[W0[0]+wu[0]*s+wn[0]*d,W0[1]+wu[1]*s+wn[1]*d];
const BLOCK=[Wp(14.1),CL,CR,EE,[-483.75,758.75],[-487,769.5],[-495.5,765.5],[-497,769.25],[-510,765.5],[-510.75,768],[-509,769],[-511.5,772.25],Wp(14.1,-9.5)];
const HOUSE=[Wp(.8),Wp(14.1),Wp(14.1,-9.5),[-511.5,772.25],[-509.5,769.75],[-503.25,773.25],[-501.25,768],[-497,769.25],[-495.5,765.5],[-454.25,786.75],[-458.25,794.5],[-453.5,797],[-468,824.75],[-473,822.25],[-474.5,824.5],[-495.75,817],[-496.25,818.25],[-504,814],[-521.5,807.75],[-508.5,790.5]];
export const DOM=[BLOCK,HOUSE];
// ---- the stair: u across, v the way down (south)
const SH=176*PI/180,SU=[sin(SH),cos(SH)],SR=[SU[1],-SU[0]],SO=[-527.1,752.25],SP=(u,v)=>[SO[0]+SR[0]*u+SU[0]*v,SO[1]+SR[1]*u+SU[1]*v],SW=2.6,SL=6.35,SG=25.66,DROP=3.1;
export const WELL=well([[SP(-SW/2,0),SP(SW/2,0)],[SP(-SW/2,SL),SP(SW/2,SL)]],[[0,SG],[SL,SG-DROP]]);
export const stairBox=[SP(-SW/2,0),SP(SW/2,0),SP(SW/2,SL),SP(-SW/2,SL)];
const ccw=p=>{let A=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];A+=a[0]*b[1]-b[0]*a[1]});return A<0?[...p].reverse():p};
export function stairPlan(ctx){const{D}=ctx,n0=D.g.v.length/3;cutOut(D,ccw(stairBox));mend(D,n0,[-53300,74200,-52100,75700]);if(D.holes)D.holes=D.holes.filter(h=>hyp(h[0]+527,h[1]-752)>6)}
export const stairDeck=(x,y)=>{if(x<-530||x>-524||y<745||y>753)return null;const s=WELL.hit(x,y);return s==null?null:Math.max(SG-DROP,WELL.level(s))};
export function dominion(ctx){
  const T=kit2(ctx),{B,low,set,pl,fr,at,sel,face,hi,clear,win,office,logo,lit,shape,line,words,ring,wallOff,glow,tube,wall,jamb,op,run,mld,teeth,lump}=T,GR=25.45;let sd=21;const seed=()=>sd=(sd*37+59)&255;
  const wf=(a,b,y0,y1,res=1)=>fr(a,b,y0,y1,{res}),stone=(c=ST)=>set(MAT.ASHLAR,c),plain=(c=ST)=>pl(c);
  const bake=f=>{B.bake=true;f();B.bake=false};
  const W=wf(W0,CL,25,50.5),K=wf(CL,CR,25,48.5),E=wf(CR,EE,25,50.5);
  // a wall with square openings, their sides, and white windows of n lights with a bar across
  const ops=(F,a,z,h0,h1,L,d=0,dep=.38,o={})=>{at(F,(a+z)/2);stone(o.c||ST);const O=L.map(q=>op((q[0]+q[1])/2,q[1]-q[0],q[2],q[3]));bake(()=>wall(F,a,z,h0,h1,O,d));L.forEach((q,i)=>{const p=O[i],n=q[4]||1;stone(STD);jamb(F,p,d-dep,d);const w=p.z-p.a;office(F,p.a+.02,p.z-.02,p.y0+.02,p.y1-.02,d-dep+.02,q[5]||WH,seed(),.9);at(F,(p.a+p.z)/2);
      if(!low){plain(q[5]||WH);const y=p.y0+(p.y1-p.y0)*.64,f=d-dep+.03;for(let k=1;k<n;k++){const s=mix(p.a,p.z,n===3?[.27,.73][k-1]:k/n);B.box(F,s-.09,s+.09,p.y0,p.y1,f,f+.1,'flr')}B.box(F,p.a,p.z,y-.045,y+.045,f,f+.07,'ftb')}})};
  const ROW=[[34.3,36.85],[37.5,40],[41.15,43.25]];
  // three storeys of windows between uprights, with a cream panel and its small carving between each pair
  const tall=(F,a,z,h0,h1,L)=>{at(F,(a+z)/2);stone();const O=L.map(q=>op((q[0]+q[1])/2,q[1]-q[0],34.3,43.3));bake(()=>wall(F,a,z,h0,h1,O,0));L.forEach((q,i)=>{const p=O[i],n=q[2];stone(STD);jamb(F,p,-.34,0);for(const[y,t]of ROW){office(F,p.a+.02,p.z-.02,y,t+.04,-.32,WH,seed(),.9);at(F,(p.a+p.z)/2);plain(WH);if(!low){const v=y+(t-y)*.64;for(let k=1;k<n;k++){const s=mix(p.a,p.z,n===3?[.27,.73][k-1]:k/n);B.box(F,s-.09,s+.09,y,t,-.32,-.2,'flr')}B.box(F,p.a,p.z,v-.045,v+.045,-.32,-.25,'ftb');B.box(F,p.a,p.z,y-.06,y+.03,-.32,-.18,'ftb')}}stack(F,q[0],q[1],n,0)})};
  const stack=(F,a,z,n,d)=>{for(const[k,h]of[[0,36.85],[1,40]]){const t=k?41.15:37.5;at(F,(a+z)/2);plain(STL);B.panel(F,a+.01,z-.01,h+.02,t-.02,d-.2);if(!low&&z-a>1.2)hi(()=>{plain(WH);B.box(F,a+.1,z-.1,t-.16,t-.04,d-.2,d-.08,'ft');lump(F,(a+z)/2,(h+t)/2-.03,.2,.17,.1,d-.2);for(const e of[-1,1]){lump(F,(a+z)/2+e*.36,(h+t)/2-.05,.14,.09,.07,d-.2);if(k)lump(F,(a+z)/2+e*(z-a)*.42,t+.06,.13,.17,.1,d-.1)}})}};
  // the crowning band: frieze, dentils, cornice and a row of palmettes
  const crown=(F,a,z,o={})=>{at(F,(a+z)/2);stone();bake(()=>mld(F,a,z,[[0,43.7],[.06,43.7],[.06,44.15],[.12,44.18],[.12,44.55],[.2,44.62],[.2,44.78],[.24,44.8],[.24,45.12],[.36,45.2],[.66,45.3],[.72,45.34],[.72,45.62],[.84,45.9],[.84,46.02],[.1,46.1]],{m0:0,m1:0}));plain(STL);teeth(F,a+.1,z-.1,44.82,45.08,.24,.36,.24,.55);
    hi(()=>{plain(STL);const n=Math.round((z-a)/.62);for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;shape(F,[[s-.2,46.08],[s+.2,46.08],[s+.23,46.36],[s+.1,46.62],[s,46.74],[s-.1,46.62],[s-.23,46.36]],.52);lump(F,s+.31,46.16,.1,.1,.06,.5)}const m=Math.round((z-a)/3.6);for(let i=0;i<=m;i++)lump(F,mix(a+.3,z-.3,i/m),45.5,.3,.2,.16,.7)});if(low){plain(STL);B.panel(F,a,z,46.08,46.5,.5)}};
  // ---------------------------------------------------------------- the tall block
  const A0=14.1,LE=W.L;
  // over the shops: a row of small windows between two ledges, turning both corners
  ops(W,A0,LE,31,34.1,[[15.2,16,31.6,33],[17.1,17.9,31.6,33],[19.6,21.5,31.6,33,3],[23.1,23.85,31.6,33],[25,25.8,31.6,33]],0,.45);
  ops(K,0,K.L,31,34.1,[[1.75,3.75,31.6,33,3]],0,.45);ops(E,0,E.L,31,34.1,[[.9,2,31.7,33],[4.1,5.9,31.7,33,3],[7.7,9.5,31.7,33,3],[11.3,13.1,31.7,33,3],[14.7,16.5,31.7,33,3],[18.3,20.1,31.7,33,3],[22.6,23.8,31.7,33]],0,.45);
  const path=[W.at(A0,0),CL,CR,EE].map(p=>p.slice(0,2));stone();bake(()=>{run(path,[[0,30.95],[.2,31],[.26,31.12],[.26,31.26],[.05,31.34]],{sel:'hero'});run(path,[[0,33.25],[.12,33.3],[.2,33.42],[.12,33.5],[.12,33.95],[.22,34.02],[.22,34.12],[0,34.16]],{sel:'hero'})});
  // the two street fronts of it: plain piers at the ends, set-back bays between pilasters
  const WB=wf(W.at(15.9,-.42).slice(0,2),W.at(25.5,-.42).slice(0,2),34,46),wb=s=>s-15.9;
  const q3=(a,z,n)=>ROW.map(([h,t])=>[a,z,h,t,n]);
  tall(WB,0,WB.L,34.1,43.72,[[wb(16.95),wb(17.78),1],[wb(19.26),wb(21.34),3],[wb(22.85),wb(23.7),1]]);
  const pier=(F,a,z,h0,h1,d0,d1)=>{at(F,(a+z)/2);stone();bake(()=>B.box(F,a,z,h0,h1,d0,d1,'flrt'))};
  pier(W,A0,15.9,34.1,48.1,-.9,0);pier(W,25.5,LE,34.1,48.1,-.9,0);at(WB,4);stone();for(const[c,w]of[[16.42,.9],[18.78,.9],[22.2,.95],[24.75,1.0]])ionPilaster(B,WB,wb(c),w,34.15,43.72,.44);
  const soff=(F,a,z)=>{at(F,(a+z)/2);stone(STD);B.q(F,[a,43.72,-.43],[z,43.72,-.43],[z,43.72,.02],[a,43.72,.02],[0,-1,0],'t',[.35,.35,.6,.6]);B.q(F,[a,34.12,-.43],[z,34.12,-.43],[z,34.12,.02],[a,34.12,.02],[0,1,0],'t',[.7,.7,1,1])};soff(W,15.9,25.5);soff(E,2.25,22.4);
  crown(W,15.72,25.68);
  const EB=wf(E.at(2.25,-.42).slice(0,2),E.at(22.4,-.42).slice(0,2),34,46),eb=s=>s-2.25,EW=[[4.55,6.3],[8.15,9.9],[11.7,13.35],[15.1,16.8],[18.5,20.2]];
  tall(EB,0,EB.L,34.1,43.72,EW.map(([a,z])=>[eb(a),eb(z),3]));at(EB,10);stone();for(const c of[3.3,7.15,10.75,14.2,17.65,21.35])ionPilaster(B,EB,eb(c),.98,34.15,43.72,.44);crown(E,2.1,22.6);
  ops(E,0,2.25,34.1,48.1,[[.95,1.45,35.3,37],[.95,1.45,38.8,40.6],[.95,1.45,42,43.8]],0,.3);ops(E,22.4,E.L,34.1,48.1,[[23.4,23.95,35.3,37],[23.4,23.95,38.8,40.6],[23.4,23.95,42,43.8]],0,.3);for(const[F,s,n]of[[E,2.25,1],[E,22.4,-1]]){at(F,s);stone();B.q(F,[s,34.1,-.42],[s,34.1,0],[s,43.7,0],[s,43.7,-.42],[n,0,0],'s');B.q(F,[s,46,-.9],[s,46,0],[s,48.1,0],[s,48.1,-.9],[n,0,0],'s')}
  // the cut corner: two fluted columns in a deep recess, a window between them
  {const KB=wf(K.at(.95,-1.05).slice(0,2),K.at(4.55,-1.05).slice(0,2),34,46),k=s=>s-.95;tall(KB,0,KB.L,34.1,43.72,[[k(1.0),k(1.3),1],[k(2.05),k(3.5),2],[k(4.18),k(4.5),1]]);pier(K,0,.95,34.1,48.1,-1.4,0);pier(K,4.55,K.L,34.1,48.1,-1.4,0);
    at(K,2.6);stone();B.q(K,[.95,43.72,-1.05],[4.55,43.72,-1.05],[4.55,43.72,0],[.95,43.72,0],[0,-1,0],'t',[.35,.35,.6,.6]);B.q(K,[.95,34.14,-1.05],[4.55,34.14,-1.05],[4.55,34.14,0],[.95,34.14,0],[0,1,0],'t',[.6,.6,1,1]);
    for(const s of[1.52,4.0]){stone();ionic(B,K,s,-.42,.42,34.2,43.7);if(!low)hi(()=>{plain(sh(STD,.72));for(let i=0;i<16;i++){const t=i*2*PI/16,a=t+.09,r=.41,P=(t,h,k)=>{const q=K.at(s+cos(t)*r*k,-.42+sin(t)*r*k);return[q[0],q[1],h]},o=K.at(s,-.42),m=P(t+.045,0,1);face([P(t,34.9,1.015),P(a,34.9,1.015),P(a,42.5,.875),P(t,42.5,.875)],[m[0]-o[0],m[1]-o[1]])}})}
    at(K,2.6);stone();bake(()=>mld(K,.95,4.55,[[-.1,43.7],[.02,43.7],[.02,44.6],[.1,44.66],[.1,44.85],[.26,44.9],[.26,45.1],[.46,45.3],[.5,45.6],[.56,45.9],[-.3,46]],{m0:0,m1:0}));plain(STL);teeth(K,1,4.5,44.88,45.08,.1,.22,.22,.55);stone();bake(()=>B.box(K,.95,4.55,46,47.1,-.6,-.2,'ft'));if(!low)hi(()=>{plain([150,92,80]);for(const s of[1.6,3.9])B.box(K,s-.05,s+.05,47,48.6,-.5,-.4,'flrt');B.box(K,.9,4.6,48.1,48.2,-.5,-.42,'ftb')})}
  // attic over the cornice, and a second one set back, with a small loggia and the winged star
  const attic=(F,a,z,c,flat)=>{const q=F.at(a,-.4).slice(0,2),r=F.at(z,-.4).slice(0,2),G=wf(q,r,45.5,50.4),L=G.L,m=c-a;at(G,L/2);stone();const O=[op(m,3.5,47.5,48.75)];bake(()=>wall(G,0,L,46,50.2,O,0));stone(STD);jamb(G,O[0],-.9,0);plain([92,84,72]);B.panel(G,m-1.75,m+1.75,47.5,48.75,-.9);stone();const p=G.at(m,-.35);B.lathe(p[0],p[1],[[.26,47.5],[.22,47.65],[.2,48.6],[.28,48.75]],low?6:12);
    bake(()=>{B.box(G,0,L,49.95,50.25,-.3,.12,'ftblr');B.box(G,m-2.1,m-1.75,46,48.9,-.1,.16,'flrt');B.box(G,m+1.75,m+2.1,46,48.9,-.1,.16,'flrt');B.box(G,m-2.2,m+2.2,48.75,49,-.1,.2,'flrtb')});if(!low)hi(()=>{plain(sh(ST,.86));for(const[u,v]of[[.5,m-2.7],[m+2.7,L-.5]])if(v-u>.6){B.panel(G,u,v,48.15,48.2,.01);B.panel(G,u,v,48.72,48.77,.01)}});
    // winged star
    plain(STL);for(const e of[-1,1]){const P=[[m,50.2],[m+e*1.25,50.2],[m+e*1.3,50.62],[m+e*1.0,50.5],[m+e*.85,50.78],[m+e*.6,50.55],[m+e*.4,50.9],[m,50.6]];shape(G,P,.1);shape(G,P.map(p=>[p[0],p[1]]),-.12);}{const P=[];for(let i=0;i<10;i++){const t=PI/2+i*PI/5,r=i%2?.26:.58;P.push([m+cos(t)*r,50.95+sin(t)*r])}shape(G,P,.2);const g=fr(G.at(L,-.12).slice(0,2),G.at(0,-.12).slice(0,2));at(g,L-m);plain(STL);shape(g,P.map(p=>[2*(L-m)-(p[0]-m)-(L-m),p[1]]),0);B.box(G,m-.5,m+.5,49.9,50.35,-.2,.2,'flrt')}
    return[q,r]};
  const uw=attic(W,15.6,25.2,20.4),ue=attic(E,2.3,22.4,12.3);
  const poly=(p,h,c,m=MAT.LEAD)=>{const q=p.reduce((a,v)=>[a[0]+v[0]/p.length,a[1]+v[1]/p.length],[0,0]);sel(...q);set(m,c);bake(()=>B.poly(ccw(p),[],h,1,ctx.triF))};
  poly(BLOCK,47.9,[140,138,130]);
  // the set-back storey, closed round and roofed
  {const I=[uw[0],uw[1],ue[0],ue[1],[-492.5,760.5],[-510.5,757.5],[-519.5,766.8]];for(const i of[1,3,4,5,6]){const a=I[i],b=I[(i+1)%7],F=wf(a,b,45.5,50.4,1.4);at(F,F.L/2);stone(i===1?ST:STD);bake(()=>B.panel(F,0,F.L,47.8,i===1?48.9:50.2,0))}poly(I,49.95,[132,130,124])}
  // back and side of the block: pale brick, a few plain windows
  const brick=(P,h1,skip,c,rows,o={})=>{const n=P.length;for(let i=0;i<n;i++){if(skip.includes(i))continue;const a=P[i],b=P[(i+1)%n],F=wf(a,b,25,h1,1.9),L=F.L;at(F,L/2);set(MAT.BRICK,c);const k=Math.floor((L-1.5)/3.4),O=[];if(rows)for(let j=0;j<k;j++)for(const y of rows)O.push(op(L/2+(j-(k-1)/2)*3.4,1.15,y,y+1.7));bake(()=>wall(F,0,L,GR,h1,low?[]:O,0));for(const p of O){if(low)win(F,p.a,p.z,p.y0,p.y1,.02,0,WH,seed());else{jamb(F,p,-.2,0);win(F,p.a,p.z,p.y0,p.y1,-.18,0,WH,seed())}at(F,L/2);set(MAT.BRICK,c)}set(MAT.STUCCO,STD);B.box(F,0,L,h1-.3,h1,-.25,.08,'ftb')}};
  brick(BLOCK,48.1,[0,1,2,11,12],[176,164,142],[27.5,31.5,35.3,38.8,42.2]);
  // ---------------------------------------------------------------- the theatre's own front: a hollow curve between two pylons
  const a0=2.55,a1=12.3,SAG=.95,n=low?6:12,pts=[...Array(n+1).keys()].map(i=>{const t=i/n;return Wp(mix(a0,a1,t),-4*SAG*t*(1-t))}),C=fr(pts[0],pts[1]);const Cv=new(C.constructor)(pts);{const R=B.rect(9.98,20,1);R.y0=25;R.pts=pts;Cv.R=R}
  const cs=s=>(s-a0)*Cv.L/(a1-a0);at(Cv,5);stone();{const O=[[4.65,6],[6.6,7.95],[8.6,9.95]].map(([u,v])=>op(cs((u+v)/2),v-u,40.4,42.3));bake(()=>{wall(Cv,0,Cv.L,25,43.5,O,0);B.box(Cv,0,Cv.L,43.2,43.5,-.3,.1,'ftb');B.box(Cv,cs(5.9),cs(9),43.5,44.05,-.35,.06,'flrt')});
    O.forEach((p,i)=>{stone(STD);jamb(Cv,p,-.3,0);win(Cv,p.a,p.z,p.y0,p.y1,-.28,10,[60,64,84],seed());at(Cv,5);if(!low){plain(STD);if(i===1){hi(()=>{plain(STL);B.panel(Cv,p.a+.1,p.z-.1,40.4,41.75,-.12);lump(Cv,cs(7.27),41.15,.34,.42,.18,-.12);lump(Cv,cs(7.27),41.72,.2,.16,.14,-.1);for(const e of[-1,1]){lump(Cv,cs(7.27)+e*.46,41.05,.2,.5,.16,-.12,-e*.25);lump(Cv,cs(7.27)+e*.42,41.6,.14,.14,.14,-.1)}})}else for(let k=1;k<4;k++)B.box(Cv,mix(p.a,p.z,k/4)-.02,mix(p.a,p.z,k/4)+.02,p.y0,p.y1,-.27,-.23,'f')}})}
  // the ledge that arches over the billboard
  stone();{const q=(a,b,r0,r1)=>{const m=low?4:10;for(let i=0;i<m;i++){const s=mix(a,b,i/m),t=mix(a,b,(i+1)/m),u=(s-a)/(b-a),v=(t-a)/(b-a),y=x=>38.05+.55*Math.sin(PI*x);B.q(Cv,[s,y(u),.34],[t,y(v),.34],[t,y(v)+.24,.34],[s,y(u)+.24,.34],[0,0,1]);B.q(Cv,[s,y(u)+.24,0],[t,y(v)+.24,0],[t,y(v)+.24,.34],[s,y(u)+.24,.34],[0,1,0],'t');B.q(Cv,[s,y(u),0],[t,y(v),0],[t,y(v),.34],[s,y(u),.34],[0,-1,0],'t',[.4,.4,.6,.6])}};at(Cv,5);bake(()=>q(.3,Cv.L-.3))}
  for(const[d,c]of[[.1,sh(STD,.7)],[.17,sh(STD,.8)],[.24,[238,232,214]]]){at(Cv,5);words(Cv,'DOMINION',cs(7.4),39.68,1.75,d,c,'times',6.9)}
  const pyl=(a,b,t)=>{at(W,(a+b)/2);stone();bake(()=>{B.box(W,a,b,25,t-.35,-1.2,.3,'flr');B.box(W,a-.06,b+.06,t-.35,t,-1.2,.38,'flrtb')});if(!low)hi(()=>{const m=(a+b)/2;plain(sh(STD,.8));B.panel(W,m-.5,m+.5,41.3,43,.305);stone();B.panel(W,m-.42,m+.42,41.38,42.92,.31);plain(STL);lump(W,m,41.5,.34,.16,.08,.31);/* mask and drapery low on the pylon */B.box(W,m-.5,m+.5,30.95,31.12,.3,.46,'ftlr');lump(W,m,32.35,.26,.34,.24,.3);lump(W,m,31.85,.42,.3,.16,.3);for(const e of[-1,1]){lump(W,m+e*.4,31.55,.16,.5,.14,.3,-e*.3);lump(W,m+e*.22,32.62,.14,.14,.12,.3)}plain(sh(STD,.55));for(const e of[-1,1])lump(W,m+e*.1,32.42,.05,.045,.03,.5)})};
  pyl(.8,2.55,43.95);pyl(12.3,14.1,44);
  // the boards: an invented piece, The Night Tram
  {const a=3.75,b=11.1,h0=30.5,h1=38.05,d=.3,X=(u,v)=>[mix(a,b,u),mix(h0,h1,v)];at(W,7.4);plain([46,44,42]);bake(()=>B.box(W,a-.1,b+.1,h0-.1,h1+.1,-.35,d-.02,'flrtb'));lit(GOLD,60,()=>{for(const[u,v,y,z]of[[a-.1,b+.1,h1,h1+.1],[a-.1,b+.1,h0-.1,h0],[a-.1,a,h0,h1],[b,b+.1,h0,h1]])B.panel(W,u,v,y,z,d)});
    // dusk in bands, hills of roofs, the moon
    [[22,24,62],[36,34,86],[62,48,112],[110,66,122],[168,92,112]].forEach((c,i,q)=>lit(c,62,()=>B.panel(W,a,b,mix(h1,h0,(i+1)/q.length),mix(h1,h0,i/q.length),d)));
    const dsc=(u,v,r,c,z,e=70)=>lit(c,e,()=>T.disc(W,mix(a,b,u),mix(h0,h1,v),r,d+.006*z,low?10:24));dsc(.77,.8,.86,[96,80,136],1);dsc(.77,.8,.66,[250,236,196],2,90);dsc(.83,.83,.56,[96,80,136],3);
    for(const[u,v]of[[.1,.93],[.24,.86],[.4,.95],[.55,.9],[.93,.94],[.63,.97],[.06,.78]])dsc(u,v,.035,[250,244,220],2);
    const roofs=(c,z,y,P)=>lit(c,50,()=>shape(W,[[0,0],[1,0],...P.map(([u,v])=>[1-u,v*y])].map(p=>X(...p)),d+.006*z));roofs([58,40,92],4,1,[[0,.3],[.05,.3],[.05,.36],[.08,.36],[.08,.3],[.16,.3],[.21,.38],[.26,.3],[.34,.3],[.34,.34],[.37,.34],[.37,.27],[.5,.27],[.56,.35],[.62,.27],[.74,.27],[.74,.4],[.755,.46],[.77,.4],[.77,.3],[.9,.3],[.94,.35],[1,.35]]);
    roofs([30,24,58],5,1,[[0,.2],[.1,.2],[.14,.26],[.18,.2],[.3,.2],[.3,.24],[.33,.24],[.33,.17],[.46,.17],[.46,.22],[.6,.22],[.66,.28],[.72,.22],[.86,.22],[.86,.26],[.9,.26],[.9,.19],[1,.19]]);
    // the tram, its windows lit, on a wire
    lit([20,18,34],46,()=>{B.panel(W,a,b,h0,mix(h0,h1,.085),d+.04)});lit([196,48,44],70,()=>shape(W,[[.14,.1],[.62,.1],[.645,.14],[.645,.3],[.62,.345],[.14,.345],[.115,.3],[.115,.14]].map(p=>X(...p)),d+.046));lit([240,226,196],70,()=>B.panel(W,mix(a,b,.115),mix(a,b,.645),mix(h0,h1,.195),mix(h0,h1,.208),d+.052));lit([62,26,40],50,()=>B.panel(W,mix(a,b,.15),mix(a,b,.61),mix(h0,h1,.335),mix(h0,h1,.36),d+.052));
    lit([255,214,120],110,()=>{for(let i=0;i<6;i++)B.panel(W,mix(a,b,.14+i*.083),mix(a,b,.2+i*.083),mix(h0,h1,.222),mix(h0,h1,.312),d+.053)});for(const u of[.22,.27,.49,.54])dsc(u,.1,.17,[16,16,26],10,20);dsc(.655,.16,.12,[255,240,190],10,140);lit([255,222,140],46,()=>shape(W,[[.655,.172],[.655,.148],[.97,.085],[.97,.1]].map(p=>X(...p)),d+.05));lit([230,220,220],46,()=>{shape(W,[[.37,.36],[.377,.36],[.43,.43],[.424,.434]].map(p=>X(...p)),d+.05);B.panel(W,a,b,mix(h0,h1,.431),mix(h0,h1,.434),d+.05)});
    B.emis=110;words(W,'THE',mix(a,b,.31),mix(h0,h1,.83),.8,d+.06,[250,236,196],'times');words(W,'NIGHT',mix(a,b,.31),mix(h0,h1,.705),1.65,d+.06,[255,248,226],'times',3.7);words(W,'TRAM',mix(a,b,.31),mix(h0,h1,.53),1.65,d+.06,[255,248,226],'times',3.7);words(W,'A NEW MUSICAL',mix(a,b,.79),mix(h0,h1,.6),.46,d+.06,[250,216,140],'times',2.6);words(W,'LAST STOP, MORNING',mix(a,b,.79),mix(h0,h1,.545),.34,d+.06,[236,220,232],'times',2.6);B.emis=0}
  // canopy: a deep lit tray with the title round its edge
  {const a=-.2,b=15.4,y0=29.25,y1=30.0,D=2.9,p=[W.at(a,0),W.at(a,D),W.at(b,D),W.at(b,0)].map(v=>v.slice(0,2)),FS=[[p[0],p[1]],[p[1],p[2]],[p[2],p[3]]].map(([u,v])=>wf(u,v,28,31,.9));at(W,7.5);plain([40,38,44]);bake(()=>{B.q(W,[a,y1,0],[b,y1,0],[b,y1,D],[a,y1,D],[0,1,0],'t')});
    FS.forEach((F,i)=>{at(F,F.L/2);plain(NIGHT);B.emis=26;bake(()=>B.panel(F,0,F.L,y0,y1,0));B.emis=0;plain(GOLD);if(!low)for(const h of[y0,y1-.07])B.box(F,0,F.L,h,h+.07,0,.05,'ftb');const tx=(t,s,H,c,m)=>{B.emis=110;words(F,t,s,(y0+y1)/2,H,.012,c,'times',m);B.emis=0};if(i===1){tx('BOOK NOW',2.1,.5,[236,222,190]);tx('THE NIGHT TRAM',F.L*.5,.68,[255,236,180]);tx('A NEW MUSICAL',F.L-2.5,.5,[236,222,190])}else tx('THE NIGHT TRAM',F.L/2,.62,[255,236,180],3)});
    at(W,7.5);lit([255,186,92],58,()=>B.q(W,[a+.05,y0,.02],[b-.05,y0,.02],[b-.05,y0,D-.02],[a+.05,y0,D-.02],[0,-1,0],'t',[.5,.5,.8,.8]));if(!low)hi(()=>lit([255,236,190],200,()=>{for(let i=0;i<46;i++)for(let j=0;j<9;j++){const s=a+.25+i*.333,u=.25+j*.31;B.q(W,[s-.05,y0-.012,u-.05],[s+.05,y0-.012,u-.05],[s+.05,y0-.012,u+.05],[s-.05,y0-.012,u+.05],[0,-1,0],'t')}}));
    for(const s of[2,6,10,14]){const q=W.at(s,2.2);glow(q[0],q[1],y0-.3,1.1)}
    // theatre's name on a black band in front of the doors, doors and their frames
    at(W,7.5);plain([18,18,20]);bake(()=>B.box(W,.9,14,28.55,29.15,0,1.1,'ftb'));B.emis=120;words(W,'DOMINION THEATRE',7.4,28.86,.56,1.112,[244,240,226],'sans',6);B.emis=0;plain([60,50,44]);B.panel(W,2.55,12.3,25.3,28.6,.06);win(W,2.7,12.15,25.7,28.5,.1,3,[28,26,26],bare(7));at(W,7.5);plain([150,112,54]);for(let i=0;i<=8;i++){const s=2.7+i*9.45/8;B.box(W,s-.05,s+.05,25.6,28.55,.1,.17,'flr')}B.box(W,2.7,12.15,27.75,27.83,.1,.16,'ftb');
    lit([206,58,52],60,()=>B.panel(W,12.75,13.7,26.1,28.4,.32));B.emis=90;words(W,'THE NIGHT TRAM',13.22,27.9,.3,.33,[255,240,210],'times',.85);B.emis=0;lit([255,214,120],90,()=>{for(let i=0;i<3;i++)B.panel(W,12.85+i*.27,13.05+i*.27,26.6,26.95,.33)});
    // a small tram of sheet metal stands on the canopy where such shows put up a prop
    {const s0=11.2,F=W,y=y1+.35,z0=1.3,z1=2.6;at(F,12.6);plain([30,28,32]);B.box(F,s0-.2,s0+3.4,y1,y1+.12,z0-.2,z1+.2,'flrt');plain([196,48,44]);bake(()=>B.box(F,s0,s0+3.2,y,y+.75,z0,z1,'flrt'));plain([238,226,198]);B.box(F,s0,s0+3.2,y+.75,y+1.5,z0+.04,z1-.04,'flrk');plain([92,34,44]);B.box(F,s0-.08,s0+3.28,y+1.5,y+1.66,z0-.05,z1+.05,'flrtb');lit([255,214,120],110,()=>{for(let i=0;i<5;i++)B.panel(F,s0+.15+i*.61,s0+.6+i*.61,y+.85,y+1.4,z1-.03)});lit([255,244,206],150,()=>{const q=fr(F.at(s0,z0).slice(0,2),F.at(s0,z1).slice(0,2));B.panel(q,.25,q.L-.25,y+.85,y+1.4,-.03+.05)});plain([24,24,26]);for(const s of[s0+.6,s0+1.1,s0+2.2,s0+2.7])T.disc(F,s,y+.02,.2,z1+.02,10)}}
  // stone over the gate, the gate, the plain pier
  at(W,16.5);stone(STL);bake(()=>{B.panel(W,A0,19.4,28.9,31,.02);B.panel(W,A0,14.7,25,28.9,.02);B.panel(W,17.5,19.4,25,28.9,.02)});plain([44,42,42]);B.panel(W,14.7,17.5,25,28.9,-.35);if(!low)hi(()=>{plain([26,26,28]);for(let i=0;i<22;i++)B.box(W,14.75+i*.126,14.78+i*.126,25.5,28.8,-.1,-.06,'flr');for(const h of[26.3,27.4,28.5])B.box(W,14.7,17.5,h,h+.06,-.1,-.05,'ft')});
  // ---------------------------------------------------------------- the bank
  const fp=round([W.at(19.4,0),CL,CR,EE].map(p=>p.slice(0,2)),1.7,low?3:6);plain(HB);B.emis=14;bake(()=>run(fp,[[.05,29.62],[.48,29.66],[.48,30.8],[.05,30.9]],{sel:'hero'}));B.emis=0;plain([236,238,240]);run(fp,[[.48,29.6],[.53,29.6],[.53,29.7],[.48,29.7]],{sel:'hero'});run(fp,[[.48,30.76],[.53,30.76],[.53,30.84],[.48,30.84]],{sel:'hero'});
  const hx=(F,s,y,big)=>{B.emis=60;if(big){plain([240,242,246]);for(const e of[-1,1])shape(F,[[s-e*1.0-.26,29.68],[s-e*1.0+.26,29.68],[s+e*1.0+.26,30.84],[s+e*1.0-.26,30.84]],.56)}for(const[u,v,d]of(big?[[-.05,-.05,.562],[.05,-.05,.565],[-.05,.05,.568],[.05,.05,.571]]:[[.03,-.03,.565]]))words(F,'HALIFAX',s+u,y+v,big?.78:.72,d,[12,60,170],'heavy');words(F,'HALIFAX',s,y,big?.78:.72,.58,[248,248,250],'heavy');B.emis=0};
  at(W,22);hx(W,21.9,30.24);{const q=K.at(0,0),r=K.at(K.L,0);at(K,2.6);hx(K,K.L/2,30.24,1)}at(E,6);hx(E,5.9,30.24);hx(E,16.7,30.24,1);
  // shop floor: F, from, to, what: g glass, b blue, w pale pier, s shutter
  const shopf=(F,L)=>{for(const[a,b,k,sn]of L){at(F,(a+b)/2);if(k==='g'){win(F,a,b,25.75,29.55,-.3,2,[206,214,214],sn??7);at(F,a);plain([196,204,204]);B.box(F,a,b,25.2,25.78,-.4,-.22,'ft')}else if(k==='d'){win(F,a,b,25.55,28.4,-.9,5,[70,74,80],7);at(F,a);plain([70,78,92]);B.panel(F,a,b,28.4,29.6,-.3);B.q(F,[a,28.4,-.9],[b,28.4,-.9],[b,28.4,-.3],[a,28.4,-.3],[0,-1,0],'t',.5)}else if(k==='s'){set(MAT.PLAIN,[126,128,130]);bake(()=>B.panel(F,a,b,25.2,29.6,-.25));if(!low)hi(()=>{plain([92,94,97]);for(let h=25.5;h<29.5;h+=.17)B.panel(F,a,b,h,h+.045,-.24)})}else{plain(k==='b'?[18,78,186]:[222,228,226]);bake(()=>B.box(F,a,b,25.2,29.62,-.35,k==='b'?.16:.06,'flr'))}}};
  shopf(W,[[19.4,21,'g',9],[21,21.9,'b'],[21.9,24.9,'d'],[24.9,25.9,'b'],[25.9,LE,'s']]);shopf(K,[[0,.35,'s'],[.35,4.7,'s'],[4.7,K.L,'b']]);shopf(E,[[0,.3,'b'],[.3,3.4,'g',bare(7)],[3.4,4.2,'w'],[4.2,7,'g',bare(7)],[7,7.7,'w'],[7.7,10.7,'g',bare(9)],[10.7,11.4,'w'],[11.4,14,'g',bare(23)],[14,14.7,'w'],[14.7,17.4,'g',bare(7)],[17.4,18.1,'w'],[18.1,21.2,'d'],[21.2,E.L,'b']]);
  {at(E,24);plain([214,220,226]);B.box(E,23.2,24,26.6,27.9,.16,.26,'flrt');lit([70,150,230],60,()=>B.panel(E,23.3,23.9,27.3,27.75,.265));lit([190,120,230],50,()=>B.panel(E,1.9,2.9,26.3,28.4,-.26));B.emis=70;words(E,'GIVING YOU EXTRA',12.7,26.4,.5,-.27,[248,250,252],'heavy',2.3);B.emis=0;at(E,16);logo(E,'Halifax',16,27.6,1.3,.9,-.27,[20,90,190],[240,240,244],0,0)}
  // street names
  for(const[F,s,t,c]of[[W,25.4,'TOTTENHAM CT. RD','W1'],[E,1.5,'NEW OXFORD STREET','WC1']]){at(F,s);plain([240,240,236]);B.box(F,s-.75,s+.75,31.42,31.72,0,.05,'flrtb');words(F,t,s,31.57,.3,.056,[20,20,20],'sans',1.36)}
  // floodlights along the plinth ledge
  if(!low)hi(()=>{plain([30,30,32]);for(const s of[16.4,18.8,22.2,24.8])B.box(W,s-.14,s+.14,34.14,34.42,.1,.3,'flrt');for(const s of[3.3,7.1,10.7,14.2,17.6,21.3])B.box(E,s-.14,s+.14,34.14,34.42,.1,.3,'flrt')});
  // ---- the auditorium behind: plain brick
  brick(HOUSE,41.2,[0,1,2,3,4,5,6],[158,128,104],null);poly(HOUSE,41,[128,126,120]);
  {const p=[Wp(.8,-.3),Wp(14.1,-.3),Wp(14.1,-7),Wp(.8,-7)];poly(p,43.3,[134,130,122]);for(const i of[1,2,3]){const F=wf(p[i],p[(i+1)%4],25,44,1.9);at(F,F.L/2);set(MAT.BRICK,[170,156,134]);bake(()=>B.panel(F,0,F.L,i===3?25.3:40.8,43.6,0))}}
  {const F=wf(Wp(14.1,-9.5),Wp(14.1,0),25,48.5,1.9);at(F,5);set(MAT.BRICK,[184,170,146]);bake(()=>B.panel(F,0,F.L,42,48.1,0));const G=wf([-511.5,772.25],Wp(14.1,-9.5),25,48.5,1.9);at(G,2);set(MAT.BRICK,[176,164,142]);bake(()=>B.panel(G,0,G.L,40.8,48.1,0))}
  // the tower over the stage
  {const p=[[-494,777],[-469,789],[-479,812],[-503,801]];for(let i=0;i<4;i++){const F=wf(p[i],p[(i+1)%4],40,50,1.9);at(F,F.L/2);set(MAT.BRICK,[150,120,98]);bake(()=>B.panel(F,0,F.L,41,48.4,0))}poly(p,48.4,[126,124,120])}
  wallOff([Wp(.8),W.at(2.55,0).slice(0,2),CL,CR,EE,[-483.75,758.75]]);
  stairway();kiosk();
  // ---------------------------------------------------------------- the stair before the theatre: cast iron, green below, gilt rings above, the black board over its head
  function stairway(){const g0=SG,GRN=[22,84,60],GRD=[14,50,38],BK=[24,26,26],GL=[186,142,76];T.stairs(WELL,{step:[112,110,106]});
    // lining of the well
    for(const[a,b]of[[SP(SW/2,0),SP(SW/2,SL)],[SP(SW/2,SL),SP(-SW/2,SL)],[SP(-SW/2,SL),SP(-SW/2,0)]]){const F=fr(a,b);at(F,F.L/2);pl([206,208,200]);B.panel(F,0,F.L,g0-DROP-.3,g0+.05,0,[.25,.25,.85,.85])}
    {const F=fr(SP(SW/2,SL),SP(-SW/2,SL));at(F,SW/2);lit([150,138,112],26,()=>B.panel(F,.2,SW-.2,g0-DROP-.1,g0-DROP+2.1,.01));pl([40,42,44]);B.box(F,.1,SW-.1,g0-DROP+2.1,g0-DROP+2.2,0,.05,'ftb')}
    const e=.16,C=[SP(-SW/2-e,-.1),SP(-SW/2-e,SL+e),SP(SW/2+e,SL+e),SP(SW/2+e,-.1)],h0=g0+.3,hp=h0+.5,hm=hp+.17,ht=hp+.72;
    for(let i=0;i<3;i++)for(const sd of[1,-1]){const a=sd>0?C[i]:C[i+1],b=sd>0?C[i+1]:C[i],F=fr(a,b,25,28,{res:.8}),L=F.L;at(F,L/2);set(MAT.GRANITE,[52,54,58]);bake(()=>B.box(F,-.14,L+.14,g0-.35,h0,-.02,.14,'flrt'));
      pl(sh(GRN,.92));bake(()=>B.panel(F,0,L,h0,hp,.03));pl(GRN);if(!low)for(let s=.06;s<L;s+=.145)B.box(F,s,s+.07,h0+.05,hp-.04,.03,.055,'flr');pl(GRD);for(const h of[h0,hp-.03,hm,ht-.17,ht])B.box(F,0,L,h,h+.045,0,.05,low?'f':'ftb');
      if(low){if(sd>0){T.sheet([a,b],0,hp,ht,BK)}continue}
      hi(()=>{pl(BK);const n=Math.round(L/.145);for(let k=0;k<=n;k++)B.box(F,k*L/n-.011,k*L/n+.011,hp,ht,0,.022,'flr');const m=Math.max(1,Math.round(L/.66));pl(GL);for(let k=0;k<m;k++)for(const q of[-.1,.1]){const s=(k+.5)*L/m+q;for(const h of[hp+.088,ht-.085]){T.arc(F,s,h,[[.046,.03],[.05,.05],[.076,.05],[.08,.03]],12,0,2*PI)}B.box(F,s-.014,s+.014,hp+.17,ht-.165,.02,.05,'flr')}})}
    // posts with their little caps, and the board over the entrance
    for(const p of C){sel(...p);pl(GRN);B.lathe(p[0],p[1],[[.1,g0-.2],[.1,h0+.05],[.07,h0+.12],[.06,ht+.1],[.09,ht+.14],[.05,ht+.2],[.0,ht+.26]],low?5:10)}
    const a=SP(-SW/2-e,-.1),b=SP(SW/2+e,-.1),yb=g0+2.45;for(const p of[a,b]){pl(GRN);B.lathe(p[0],p[1],[[.05,ht],[.045,yb+.5],[0,yb+.52]],low?4:8)}
    for(const[p,q]of[[b,a],[a,b]]){const F=fr(p,q),c=F.L/2;at(F,c);pl(BK);B.box(F,-.08,F.L+.08,yb,yb+.42,0,.05,'flrtb');B.emis=60;for(const s of[c-.95,c+.95])words(F,'PUBLIC SUBWAY',s,yb+.21,.3,.056,[240,240,238],'sans',.92);B.emis=0}
    {const m=lerp(a,b,.5);ring(m[0],m[1],yb+.21,176,.36,{solid:1})}
    wallOff(C.map(p=>p));for(const v of[1.5,4]){const p=SP(0,v);glow(p[0],p[1],g0-1+.2*v,.4)}
    // handrails
    if(!low)hi(()=>{pl([120,122,124]);for(const u of[-1,1]){const x=u*(SW/2-.1);tube([...SP(x,.1),g0+.88],[...SP(x,SL-.2),g0+.9-DROP*(SL-.3)/SL],.024,5)}})}
  // the phone stall on the pavement by the corner
  function kiosk(){const a=[-519.7,745.5],u=unit(CR,EE),P=(s,d)=>[a[0]+u[0]*s+u[1]*d,a[1]+u[1]*s-u[0]*d],G=25.5,c=[P(0,2.1),P(4,2.1),P(4,0),P(0,0)];
    for(let i=0;i<4;i++){const F=wf(c[i],c[(i+1)%4],25,29,1);at(F,F.L/2);pl([70,74,80]);bake(()=>B.panel(F,0,F.L,G-.2,27.75,0));pl([28,52,120]);B.emis=30;B.box(F,-.05,F.L+.05,27.7,28.25,-.1,.08,'flrtb');B.emis=90;words(F,i%2?'PHONE REPAIR':'CENTRE POINT PHONE REPAIR',F.L/2,27.97,.4,.09,[246,246,250],'sans',F.L-.3);B.emis=0;
      const K=[[206,212,216],[70,90,130],[190,200,206],[170,90,96],[120,160,170],[226,214,180]];if(i===0||i===3){lit([236,240,242],40,()=>B.panel(F,.15,F.L-.15,G+.2,27.6,.02));if(!low)hi(()=>{for(let k=0;k<Math.floor((F.L-.3)/.34);k++)for(let j=0;j<4;j++){pl(K[(k*5+j*7+i)%6]);B.panel(F,.22+k*.34,.48+k*.34,G+.3+j*.46,G+.68+j*.46,.03)}})}else{pl([20,22,26]);B.panel(F,.15,F.L-.15,G+.9,27.6,.02);pl([150,154,158]);B.box(F,.1,F.L-.1,G+.84,G+.92,0,.3,'ftb')}}
    sel(...a);pl([60,62,66]);B.poly(ccw(c),[],28.24,1,ctx.triF);wallOff([...c,c[0]])}
}
