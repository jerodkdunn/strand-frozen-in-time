// Bomber Command Memorial, Green Park, 2012: Liam O'Connor, architect; Philip Jackson, sculptor of the crew. Set out from eight photographs solved together.
import{MAT}from'./builder.js?v=bfe8897f';import{Kit,rect,inset,add}from'./lm_hydecorner_kit.js?v=bfe8897f';
// local axes: x along the front (right as seen from the park), y toward Piccadilly, h above the paving
export const BC={o:[-1830.9,-723.25],X:[.8065,.591],z:16.41};
const S=[214,207,190],SI=[212,203,183],SD=[196,189,171],SHADE=[150,143,128],IRON=[26,29,28],LEADC=[112,116,120],AL=[132,125,112],BRZ=Object.assign([62,54,45],{mt:.8}),GR=[86,54,54],GRP=[98,63,62];
const W=11.17,D=4.78,XI=6.9,YI=4.3,CY=4.88,HC=6.11,HK=7.54,HB=8.6,CX=[1.39,4.18,6.97];
const run=(K,P,pr,ao=1)=>{for(let i=0;i<pr.length-1;i++){const[a,h]=pr[i],[b,g]=pr[i+1];K.loft(inset(P,-a),h,inset(P,-b),g,{top:0,ao})}};
// Greek Doric: twenty hollow flutes meeting in sharp arrises, a swelling shaft, rings, cushion and slab
export function doric(K,x,y,r,h0,h1,o={}){const B=K.B,low=B.low,N=20,m=low?1:o.far?2:4,H=h1-h0,ab=r*.30,ec=r*.42,hs=h1-ab-ec,L=low||o.far?[0,.5,1]:[0,.3,.6,.85,1],R=t=>r*(1-.2*t-.035*t*t+.03*Math.sin(Math.PI*t)),J=[];
  for(const t of L){const q=R(t),row=[];for(let i=0;i<N;i++)for(let j=0;j<=m;j++){const f=j/m,a=(i+f)*2*Math.PI/N,d=low?0:Math.sin(Math.PI*f)*.05,k=low?0:Math.cos(Math.PI*f)*.85,n=low?a:a+Math.atan(k)*.8,rr=q*(1-d);row.push(K.v([x+Math.cos(a)*rr,y+Math.sin(a)*rr,h0+(hs-h0)*t],[Math.cos(n),Math.sin(n),0],a*r,h0+(hs-h0)*t,(1-d*5)*(.72+.28*Math.min(1,t*5))))}J.push(row)}
  const w=N*(m+1);for(let k=0;k<L.length-1;k++)for(let i=0;i<N;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j;B.tri(J[k][a],J[k][a+1],J[k+1][a+1]);B.tri(J[k][a],J[k+1][a+1],J[k+1][a])}
  const q=R(1),e=r*1.18,g=low?12:o.far?16:32;K.turn([x,y,hs],[0,0,1],low?[[q,0],[e,ec*.8],[e*.97,ec]]:[[q,-.09],[q*1.02,-.085],[q*1.02,-.06],[q,-.055],[q*1.03,-.045],[q*1.03,-.012],[q*1.05,0],[q*1.05+(e-q)*.38,ec*.28],[q*1.05+(e-q)*.72,ec*.56],[e,ec*.84],[e*.985,ec]],g,{smooth:!low});K.block(x-r*1.25,x+r*1.25,y-r*1.25,y+r*1.25,h1-ab,h1,{bot:1,b:low?0:.008})}
// turned stone balusters between square piers along a line; n = balusters in each bay
function rails(K,x0,y0,x1,y1,h,ht,piers,n){const L=Math.hypot(x1-x0,y1-y0),u=[(x1-x0)/L,(y1-y0)/L],k=K.sub(x0,y0,Math.atan2(u[1],u[0])*180/Math.PI),low=K.B.low,t=.17;k.block(0,L,-t,t,h,h+.17);k.block(-.0,L,-t-.02,t+.02,h+ht-.13,h+ht,{b:.012,bot:1});
  for(const[a,b]of piers){k.block(a,b,-t-.04,t+.04,h,h+ht+.03,{b:.01});}
  for(let i=0;i<piers.length-1;i++){const a=piers[i][1],b=piers[i+1][0];for(let j=0;j<=n;j++){const s=a+(b-a)*j/n,half=j===0||j===n;if(half&&low)continue;const H=ht-.30,z=h+.17,pr=low?[[.045,0],[.095,.28*H],[.05,.55*H],[.08,.75*H],[.05,H]]:[[.075,0],[.075,.05*H],[.05,.08*H],[.085,.17*H],[.098,.27*H],[.085,.37*H],[.05,.46*H],[.062,.49*H],[.062,.53*H],[.05,.56*H],[.088,.66*H],[.08,.76*H],[.045,.88*H],[.07,.92*H],[.07,H]];k.turn([s,0,z],[0,0,1],pr,low?5:10,{smooth:true})}}}
const stroke=(K,P,y,s,w,d)=>{for(let i=0;i<P.length-1;i++)K.bar([P[i][0],y+s*d/2,P[i][1]],[P[i+1][0],y+s*d/2,P[i+1][1]],w,d,[0,s,0])};
// carved badge: s = side it looks to (-1 the park, 1 the road)
function badge(K,x,y,s,kind){const low=K.B.low,R=.74,h=3.67,c=[x,y,h],n=[0,s,0],seg=low?20:44,r=[-s*-1,0,0],P=(u,v,d=0)=>[x-s*u,y+s*d,h+v];K.mat(MAT.STUCCO,S);
  K.turn(c,n,[[R,0],[R,.05],[R-.035,.05],[R-.05,.028],[R-.185,.028],[R-.2,.05],[R-.235,.05],[R-.235,.01],[0,.012]],seg);
  if(!low){const t=kind?'BOMBER COMMAND · ROYAL AIR FORCE ·':'PER ARDUA AD ASTRA ·  ·';[...t].forEach((q,i)=>{if(q===' ')return;const a=Math.PI*(1.28-1.72*i/(t.length-1)),X=-s;K.text(q,P(Math.cos(a)*(R-.118),Math.sin(a)*(R-.118),.031),[X*Math.sin(a),0,-Math.cos(a)],[X*Math.cos(a),0,Math.sin(a)],.17,SHADE)})}
  // the crown over it
  const cw=.31,cy=R+.03;K.mat(MAT.STUCCO,S);K.block(x-cw,x+cw,s<0?y-.07:y,s<0?y:y+.07,h+cy,h+cy+.11,{b:.012});const arc=(a,b,t,k=8)=>Array.from({length:k+1},(_,i)=>{const f=i/k,g=Math.PI/2*f;return[a*Math.cos(g)*(1+.30*Math.sin(2*g)),cy+.11+.36*Math.sin(g)-b*Math.sin(g)**6]});
  for(const e of[-1,-.45,.45,1]){const A=arc(cw*e,.06,0,low?4:8).map(([u,v])=>[x-s*u,h+v]);stroke(K,A,y,s,.05,.065)}K.turn(P(0,cy+.52,.03),[0,0,1],[[0,-.045],[.045,-.02],[.045,.02],[0,.045]],8,{smooth:true});K.block(x-.018,x+.018,Math.min(y,y+s*.05),Math.max(y,y+s*.05),h+cy+.55,h+cy+.68);K.block(x-.05,x+.05,Math.min(y,y+s*.05),Math.max(y,y+s*.05),h+cy+.6,h+cy+.63);
  for(const u of[-.24,-.12,0,.12,.24])K.turn(P(u,cy+.15,.045),n,[[.045,0],[.045,.02],[.02,.04],[0,.045]],low?5:9);
  const plate=(Q,d0,d1)=>{const A=Q.map(([u,v])=>P(u,v,d1)),Z=Q.map(([u,v])=>P(u,v,d0));for(const[a,b,k]of K.ctx.triF(Q,[])){const I=[a,b,k].map(i=>K.v(A[i],n,A[i][0],A[i][2]));K.B.tri(...I)}for(let i=0;i<Q.length;i++){const j=(i+1)%Q.length,e=[Q[j][1]-Q[i][1],-(Q[j][0]-Q[i][0])],l=Math.hypot(...e)||1;let ar=0;Q.forEach((p,t)=>{const q=Q[(t+1)%Q.length];ar+=p[0]*q[1]-q[0]*p[1]});const g=ar>0?1:-1;K.face([Z[i],Z[j],A[j],A[i]],.75,[-s*e[0]/l*g,0,e[1]/l*g])}};
  if(!kind){ // the eagle, wings spread beyond the ring
    for(const e of[-1,1]){const F=[[.06,.10],[.3,.17],[.62,.22],[1.02,.27],[.98,.19],[.86,.16],[.88,.10],[.72,.08],[.73,.02],[.56,.0],[.55,-.06],[.36,-.07],[.3,-.12],[.08,-.10]].map(([u,v])=>[u*e,v]);plate(F,.0,.085);if(!low)for(let i=0;i<5;i++){const a=.2+i*.15;stroke(K,[[x-s*e*a,h+.13+i*.012],[x-s*e*(a+.10),h-.07+i*.035]],y+s*.085,s,.022,.018)}}
    K.turn(P(0,-.17,.05),[0,0,1],[[0,-.1],[.07,-.04],[.095,.08],[.08,.22],[.05,.3],[0,.34]],low?6:12,{smooth:true});K.turn(P(-.045,.2,.09),[s*1,0,-.12],[[.055,0],[.04,.05],[.012,.12],[0,.13]],8,{smooth:true});plate([[-.08,-.2],[.08,-.2],[.17,-.42],[0,-.46],[-.17,-.42]],0,.06)}
  else{plate([[-.2,-.36],[.2,-.36],[.24,.1],[.14,.36],[-.14,.36],[-.24,.1]],0,.03);K.turn(P(0,-.02,.03),n,[[.17,0],[.15,.03],[0,.05]],14);for(const e of[-1,1])for(let i=0;i<4;i++)stroke(K,[[x-s*e*.05,h-.18+i*.12],[x-s*e*.21,h-.12+i*.12]],y+s*.03,s,.03,.025);
    plate([[-.72,-.72],[-.5,-.84],[0,-.9],[.5,-.84],[.72,-.72],[.78,-.86],[.52,-1.0],[0,-1.06],[-.52,-1.0],[-.78,-.86]],0,.06);if(!low)K.text('STRIKE HARD STRIKE SURE',P(0,-.965,.063),[-s,0,0],[0,0,1],.12,SHADE,.95)}}
function lampPost(K,x,y,h0,low){const k=K.sub(x,y);K.mat(MAT.PLAIN,IRON);const o=[0,0,h0],n=low?8:16;k.turn(o,[0,0,1],[[.25,0],[.25,.38],[.225,.41],[.225,.46],[.20,.50],[.18,.95],[.215,1.0],[.215,1.05],[.165,1.1],[.115,1.22],[.095,1.3]],8,{t:Math.PI/8});
  k.turn(o,[0,0,1],[[.12,1.28],[.15,1.33],[.15,1.4],[.09,1.45],[.085,1.85],[.12,1.9],[.12,1.97],[.075,2.02],[.06,2.65],[.1,2.7],[.1,2.76],[.055,2.8],[.05,3.02],[.09,3.06],[.04,3.12]],n,{smooth:false});k.bar([-.3,0,h0+2.86],[.3,0,h0+2.86],.03,.03);
  k.rod([0,0,h0+3.1],[0,0,h0+3.62],.045,8);k.turn([0,0,h0+3.62],[0,0,1],[[.045,-.02],[.09,0],[.09,.04],[.05,.07]],10);lantern(k,h0+3.72,.13,.27,.52,4,low);K.ctx.glow?.push([...K.map(x,y),K.z+h0+4.0,.45])}
// a glazed lantern: base radius, eaves radius, height, sides
function lantern(k,h,a,b,H,n,low,gilt){const B=k.B,t=Math.PI/n,A=(r,z)=>Array.from({length:n},(_,i)=>[Math.cos(t+i*2*Math.PI/n)*r,Math.sin(t+i*2*Math.PI/n)*r,z]);k.mat(MAT.PLAIN,IRON);k.turn([0,0,h],[0,0,1],[[a*.5,-.03],[a*1.15,0],[a*1.15,.03]],n,{t});const P=A(a,h+.03),Q=A(b,h+H);
  k.mat(MAT.PLAIN,[232,206,150]);const p=A(a*.93,h+.03),q=A(b*.93,h+H);const e=B.emis;B.emis=.35;for(let i=0;i<n;i++)k.face([p[i],p[(i+1)%n],q[(i+1)%n],q[i]]);B.emis=e;k.mat(MAT.PLAIN,IRON);
  for(let i=0;i<n;i++){k.rod(P[i],Q[i],b*.055,low?4:6);k.rod(Q[i],Q[(i+1)%n],b*.06,low?4:6)}k.turn([0,0,h+H],[0,0,1],[[b*1.12,-.015],[b*1.12,.03],[b*.75,b*.42],[b*.4,b*.62],[b*.36,b*.8],[b*.44,b*.84],[b*.18,b*1.02],[0,b*1.15]],n>6?n:4,{t});
  if(gilt){k.mat(MAT.PLAIN,[168,124,46]);const z=h+H+b*1.02,r=b*.3;k.turn([0,0,z],[0,0,1],[[r,0],[r,r*.35],[r*.9,r*.35]],10);for(let i=0;i<4;i++){const g=i*Math.PI/4+.2,c=Math.cos(g),s=Math.sin(g);for(const e of[-1,1]){let l=null;for(let j=0;j<=4;j++){const u=j/4*Math.PI/2,w=[c*e*r*(Math.cos(u)+.35*Math.sin(2*u)),s*e*r*(Math.cos(u)+.35*Math.sin(2*u)),z+r*.35+r*1.05*Math.sin(u)];if(l)k.rod(l,w,.018,5);l=w}}}k.turn([0,0,z+r*1.5],[0,0,1],[[0,-.05],[.05,0],[0,.05]],6);k.block(-.012,.012,-.035,.035,z+r*1.5,z+r*1.5+.14)}}
const LAY=[];
export function bomber(ctx){const{B}=ctx,K=new Kit(ctx,BC.o,BC.X,BC.z),low=B.low,SM=MAT.STUCCO,ST={rows:3,len:1.7,g:.007,dp:.005};B.sel(...BC.o,'hero');B.bake=true;B.flag=0;B.ao=1;B.emis=0;K.k=low?.6:1;
  // paving: the room, both porches, a strip of flags to the road, a rounded gravel court toward the park
  const R=10.6,CC=-2.5,arc=(r,a0,a1,n)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[Math.sin(a)*r,CC-Math.cos(a)*r]}),am=.74;
  K.mat(MAT.YORK,[186,180,166]);K.flat(rect(-W-.4,W+.4,-5.9,6.4),.0);const PV=rect(-W-.4,W+.4,-5.9,6.4);K.loft(PV,-1.2,PV,0,{top:0});K.mat(MAT.ASPHALT,[150,136,118]);const CT=[...arc(R,-am,am,low?10:22),[7.2,-5.9],[-7.2,-5.9]];K.flat(CT,-.015);
  // low curved seat with its end blocks, and the table that carries the wreath
  K.mat(SM,S);{const A=arc(R+.02,-am,am,low?10:26),Z=arc(R-.5,-am,am,low?10:26),n=A.length;for(let i=0;i<n-1;i++){const j=i+1;K.face([[...A[i],-1.1],[...A[j],-1.1],[...A[j],.46],[...A[i],.46]],[.7,.7,1,1]);K.face([[...Z[j],-.05],[...Z[i],-.05],[...Z[i],.46],[...Z[j],.46]],[.7,.7,1,1]);K.face([[...A[i],.46],[...A[j],.46],[...Z[j],.46],[...Z[i],.46]],1,[0,0,1])}
    for(const s of[-1,1]){const x=s*7.35,y=-9.12;K.block(s*7.15-1.1,s*7.15+1.1,-10.62,-8.45,-1.1,.48,{b:.015,st:ST});lampPost(K,x,y,.48,low);K.mat(SM,S)}
    K.block(-.72,.72,-14.35,-12.9,-1.1,.55,{b:.02});K.block(-.86,.86,-14.5,-12.7,-1.2,-.12,{b:.02});K.mat(MAT.PLAIN,SD);K.block(-.45,.45,-13.98,-13.22,.55,.575,{b:.008});
    // laurel wreath in bronze, leaf over leaf
    const wx=0,wy=-13.6,wr=.355,n1=low?26:46;K.mat(MAT.PLAIN,[66,72,68]);for(let i=0;i<n1;i++){const a=(i/n1)*2*Math.PI,b=a+2*Math.PI/n1,P=t=>[wx+Math.cos(t)*wr,wy+Math.sin(t)*wr];K.rod([...P(a),.622],[...P(b),.622],.046,low?5:8);for(const f of low?[0]:[-1.1,-.35,.4,1.15]){const g=a+f*.05,d=Math.sin(a)>-.98?(Math.cos(a)>0?1:-1):1,c=[Math.cos(g),Math.sin(g)],o=[c[0]*Math.sin(f),c[1]*Math.sin(f),Math.cos(f)],p=[wx+c[0]*wr+o[0]*.05,wy+c[1]*wr+o[1]*.05,.622+o[2]*.05],T=[-c[1]*d,c[0]*d,0],q=[T[1]*o[2]-T[2]*o[1],T[2]*o[0]-T[0]*o[2],T[0]*o[1]-T[1]*o[0]],m=add(add(p,T,.115),o,.022),l=add(add(p,T,.045),q,.034),r=add(add(p,T,.045),q,-.034),u=add(add(p,T,.045),o,.016);
      const f3=(a,b,c)=>K.face([a,b,c],1,o);f3(p,r,u);f3(r,m,u);f3(m,l,u);f3(l,p,u)}}}
  // ---- the two solid ends
  for(const s of[-1,1]){const x0=s>0?XI:-W,x1=s>0?W:-XI,P=rect(x0,x1,-D,D),out=(a)=>s>0?rect(x0,x1+a,-D-a,D+a):rect(x0-a,x1,-D-a,D+a),in_=s>0?3:1;const sk={skip:[in_]};
    K.mat(SM,S);K.loft(out(.17),-1.2,out(.17),.26,{...sk,st:ST});K.loft(out(.17),.26,out(.1),.30,{...sk,top:0});K.loft(out(.1),.30,out(.1),.80,{...sk,top:0,st:{rows:1,len:1.5}});K.loft(out(.1),.80,out(.045),.86,{...sk,top:0});K.loft(out(.045),.86,out(.02),5.96,{...sk,top:0,st:{rows:6,len:1.9,dp:.004,g:.005}});K.loft(out(.02),5.96,out(-.02),5.99,{...sk,top:0});K.loft(out(-.02),5.99,out(-.02),7.1,{...sk,top:0,st:{rows:2,len:1.9,dp:.004,g:.005}});
    for(const[a,h,b,g]of[[-.02,7.1,.04,7.12],[.04,7.12,.04,7.17],[.04,7.17,.11,7.21],[.11,7.21,.11,7.42],[.11,7.42,.04,7.46],[.04,7.46,.04,7.68]])K.loft(out(a),h,out(b),g,{...sk,top:0});
    K.mat(MAT.LEAD,LEADC);K.flat(rect(x0,x1,-D,D),7.62,1);K.mat(SM,S);
    const yy=D-.14,xo=s*(W-.14),H=HB-7.68,bx=s*7.5;for(const e of[-1,1]){const a=Math.min(xo,bx),b=Math.max(xo,bx),L=b-a;rails(K,a,e*yy,b,e*yy,7.68,H,s>0?[[0,.32],[L-.72,L+.17]]:[[-.17,.72],[L-.32,L]],7)}
    rails(K,xo,-yy,xo,yy,7.68,H,[[.18,.7],[yy-2.1,yy-1.55],[yy+1.55,yy+2.1],[2*yy-.7,2*yy-.18]],8);
    for(const e of[-1,1])badge(K,s*9.3,e*(D+.03),e,s*e>0?0:1);
    // inner wall with its deep recess, dado bench, inscription
    const X=s*XI,f=(y0,y1,h0,h1,x=X,ao=.85,st)=>{const Q=s>0?[[x,y1,h0],[x,y0,h0],[x,y0,h1],[x,y1,h1]]:[[x,y0,h0],[x,y1,h0],[x,y1,h1],[x,y0,h1]];K[st&&!low?'stones':'face'](Q,ao,st&&!low?st:[-s,0,0])},n0=1.0,h0=.86,h1=3.65,dp=.62,st={rows:4,len:1.7,dp:.003,g:.004};K.mat(SM,SI);
    f(-D,-n0,0,6.5,X,[.7,.7,.9,.9],{...st,rows:8});f(n0,D,0,6.5,X,[.7,.7,.9,.9],{...st,rows:8});f(-n0,n0,h1,6.5,X,[.85,.85,.9,.9],{...st,rows:3});f(-n0,n0,h0,h1,X+s*dp,.55);f(-n0,n0,0,h0);const x2=X+s*dp;
    K.face([[X,-n0,h0],[x2,-n0,h0],[x2,-n0,h1],[X,-n0,h1]],.62,[0,1,0]);K.face([[X,n0,h0],[x2,n0,h0],[x2,n0,h1],[X,n0,h1]],.62,[0,-1,0]);K.face([[X,-n0,h0],[X,n0,h0],[x2,n0,h0],[x2,-n0,h0]],.7,[0,0,1]);K.face([[X,-n0,h1],[X,n0,h1],[x2,n0,h1],[x2,-n0,h1]],.45,[0,0,-1]);
    const by=[[-4.2,-n0+.0],[n0,4.2],[-n0,n0]];for(const[a,b]of[[-4.2,4.2]]){K.block(...(s>0?[X-.16,X]:[X,X+.16]),a,b,0,.28,{b:.012,st:{rows:1,len:1.4}});K.block(...(s>0?[X-.10,X]:[X,X+.10]),a,b,.28,.84,{b:.012,st:{rows:1,len:1.4}})}
    // bronze torchere: fluted stem and wide bowl
    {const tx=X+s*.3;K.mat(MAT.PLAIN,BRZ);K.turn([tx,0,h0],[0,0,1],[[.3,0],[.3,.08],[.24,.12],[.21,.16]],low?8:20);const N=low?8:16;for(let i=0;i<N;i++){const a=i*2*Math.PI/N,b=a+2*Math.PI/N,m=(a+b)/2,q=(t,r,h)=>[tx+Math.cos(t)*r,Math.sin(t)*r,h0+h];if(low){K.face([q(a,.2,.16),q(b,.2,.16),q(b,.145,1.62),q(a,.145,1.62)]);continue}K.face([q(a,.2,.16),q(m,.182,.16),q(m,.132,1.62),q(a,.145,1.62)],.8);K.face([q(m,.182,.16),q(b,.2,.16),q(b,.145,1.62),q(m,.132,1.62)],.8)}K.turn([tx,0,h0],[0,0,1],[[.15,1.6],[.19,1.66],[.19,1.7],[.13,1.74],[.2,1.8],[.42,1.93],[.46,2.0],[.46,2.03],[.42,2.03],[.3,1.95],[0,1.92]],low?10:28)}
    const col=[128,118,98],RD=[0,-s,0],T=(t,h,w)=>K.caps(t,[X-s*.006,0,h],RD,[0,0,1],.235,col,w);
    if(s<0){T('THE FIGHTERS ARE OUR SALVATION BUT THE',5.55,6.6);T('BOMBERS ALONE PROVIDE THE MEANS OF VICTORY',5.13,7.3);T('WINSTON CHURCHILL · SEPTEMBER 1940',4.71,5.9)}
    else{T('THIS MEMORIAL IS DEDICATED TO THE 55,573 AIRMEN',5.85,7.6);T('FROM THE UNITED KINGDOM BRITISH COMMONWEALTH',5.45,7.6);T('& ALLIED NATIONS WHO SERVED IN',5.05,5.0);T('RAF BOMBER COMMAND & LOST THEIR LIVES OVER',4.65,7.1);T('THE COURSE OF THE SECOND WORLD WAR',4.25,5.8)}
    K.wall(s>0?[[XI,-D],[W,-D],[W,D],[XI,D]]:[[-W,-D],[-XI,-D],[-XI,D],[-W,D]],7)}
  // ---- the two porches: six columns under a heavy beam
  for(const e of[-1,1]){K.mat(SM,S);for(const c of CX)for(const s of[-1,1]){doric(K,s*c,e*CY,.52,0,HC);ctx.colliders.push([...K.map(s*c,e*CY),.62])}
    const y0=YI,y1=5.3,Lx=7.4,P=e>0?rect(-Lx,Lx,y0,y1):rect(-Lx,Lx,-y1,-y0),back=e>0?0:2,O=a=>{const q=y1+a,x=Lx+a;return e>0?rect(-x,x,y0,q):rect(-x,x,-q,-y0)},sk={skip:[back],top:0},go=(a,h,b,g,st)=>K.loft(O(a),h,O(b),g,{...sk,st});
    K.flat(P,HC,-1,.62);go(0,HC,0,6.56,{rows:1,len:2.79});go(0,6.56,.05,6.57);go(.05,6.57,.05,6.63);go(.05,6.63,0,6.64);go(0,6.64,0,7.12);
    // frieze: broad flat tablets, alternately set forward
    if(!low){for(let i=0;i<16;i++){const x=-6.97+i*13.94/15,w=i%2?.0:.36;if(w)K.block(x-w,x+w,e>0?y1:-y1-.03,e>0?y1+.03:-y1,6.66,7.1,{b:.004})}for(const s of[-1,1])K.block(s>0?Lx:-Lx-.03,s>0?Lx+.03:-Lx,e>0?4.86:-5.2,e>0?5.2:-4.86,6.66,7.1)}
    go(0,7.12,.06,7.14);go(.06,7.14,.06,7.19);go(.06,7.19,.12,7.24);go(.12,7.24,.3,7.25);go(.3,7.25,.3,7.38);go(.3,7.38,.33,7.40);go(.33,7.40,.36,7.47);go(.36,7.47,.36,7.49);K.mat(MAT.LEAD,LEADC);go(.37,7.49,.37,7.505);go(.37,7.505,.0,7.62);K.mat(SM,S);
    const ry=e*(y1-.17),PB=[];for(let i=0;i<=5;i++){const c=.24+i*(2*Lx-.48)/5;PB.push([c-.27,c+.27])}K.block(-Lx,Lx,e>0?y0:-y1,e>0?y1:-y0,7.5,7.68);rails(K,-Lx,ry,Lx,ry,7.68,HB-7.68,PB,5);for(const s of[-1,1])K.block(s*Lx-.21,s*Lx+.21,Math.min(e*(D-.1),e*y1),Math.max(e*(D-.1),e*y1),7.68,HB+.03,{b:.01});
    // inner face of the beam, with the dedication
    const yi=e*YI;K.mat(SM,SI);const Q=e>0?[[-XI,yi,HC],[XI,yi,HC],[XI,yi,6.5],[-XI,yi,6.5]]:[[XI,yi,HC],[-XI,yi,HC],[-XI,yi,6.5],[XI,yi,6.5]];K.face(Q,.8,[0,-e,0]);K.caps(e>0?'THIS MEMORIAL COMMEMORATES THOSE OF ALL NATIONS WHO LOST THEIR LIVES IN THE BOMBING OF 1939–1945':'THIS MEMORIAL WAS BUILT BY PUBLIC SUBSCRIPTION',[0,yi-e*.006,6.31],[e,0,0],[0,0,1],.17,[160,151,131],e>0?12.9:8);
    // ceiling of the porch between the beam and the room is the beam's own soffit
  }
  // ---- small cornice and bronze ring at the head of the room
  {K.mat(SM,SI);const I=(a)=>rect(-XI+a,XI-a,-YI+a,YI-a),inn=(a,h,b,g,ao=.8)=>{const A=I(a),C=I(b);for(let i=0;i<4;i++){const j=(i+1)%4;K.face([[...A[j],h],[...A[i],h],[...C[i],g],[...C[j],g]],ao)}};inn(0,6.44,.05,6.46,.6);inn(.05,6.46,.05,6.5);inn(.05,6.5,.1,6.55);inn(.1,6.55,.1,6.58);K.mat(MAT.PLAIN,BRZ);inn(.1,6.58,.16,6.581,.5);inn(.16,6.58,.16,6.76,.75);inn(.16,6.76,0,6.761,.9);
    // the coved ceiling: aluminium panels under a lattice of crossing strips, stiffened by bowed ribs
    const X0=XI-.02,Y0=YI-.02,X1=2.88,Y1=1.92,Z0=6.7,Z1=8.15,cv=t=>{const g=t*1.35;return[.35*t+.65*(1-Math.cos(g))/(1-Math.cos(1.35)),.35*t+.65*Math.sin(g)/Math.sin(1.35)]},NT=low?5:10;
    // side: 0 road, 1 east, 2 park, 3 west. u = metres along it, t = 0 foot .. 1 opening, d = distance below the panels
    const side=(k)=>{const long=k%2===0,A0=long?X0:Y0,A1=long?X1:Y1,B0=long?Y0:X0,B1=long?Y1:X1,pt=(u,t,d=0)=>{const[a,b]=cv(t),[a2,b2]=cv(Math.min(1,t+.02)),[a3,b3]=cv(Math.max(0,t-.02)),dx=(a2-a3)*(B0-B1),dz=(b2-b3)*(Z1-Z0),l=Math.hypot(dx,dz),out=B0+(B1-B0)*a-d*dz/l,z=Z0+(Z1-Z0)*b-d*dx/l;return k===0?[u,out,z]:k===2?[-u,-out,z]:k===1?[out,-u,z]:[-out,u,z]},half=t=>A0+(A1-A0)*cv(t)[0];return{pt,half,A0}};
    for(let k=0;k<4;k++){const{pt,half,A0}=side(k),C=[0,0,7],face=(P,ao,d)=>{const c=P[0],n=[0,0,0];const u=[P[1][0]-c[0],P[1][1]-c[1],P[1][2]-c[2]],v=[P[2][0]-c[0],P[2][1]-c[1],P[2][2]-c[2]];n[0]=u[1]*v[2]-u[2]*v[1];n[1]=u[2]*v[0]-u[0]*v[2];n[2]=u[0]*v[1]-u[1]*v[0];const l=Math.hypot(...n)||1,g=n[2]>0?-1:1;K.face(P,ao,n.map(q=>q/l*g))};
      K.mat(MAT.PLAIN,AL);for(let i=0;i<NT;i++){const a=i/NT,b=(i+1)/NT,p=half(a),q=half(b);face([pt(-p,a),pt(p,a),pt(q,b),pt(-q,b)],[.62+.3*a,.62+.3*a,.62+.3*b,.62+.3*b])}
      // lattice
      const ln=2.9,sp=low?1.9:.95,strip=(f,t0,t1,w,d,col,m=8)=>{K.mat(MAT.PLAIN,col);for(let i=0;i<m;i++){const a=t0+(t1-t0)*i/m,b=t0+(t1-t0)*(i+1)/m,p=f(a),q=f(b),A=pt(p-w,a,d),B_=pt(p+w,a,d),C_=pt(q+w,b,d),D_=pt(q-w,b,d);face([A,B_,C_,D_],.95);if(!low){K.face([pt(p-w,a),A,D_,pt(q-w,b)],.6);K.face([B_,pt(p+w,a),pt(q+w,b),C_],.6);K.face([pt(q-w,b),D_,A,pt(p-w,a)],.6);K.face([pt(p+w,a),B_,C_,pt(q+w,b)],.6)}}};
      for(const g of[-1,1])for(let c=-Math.ceil((A0+3)/sp)*sp;c<=A0+3;c+=sp){const f=t=>c+g*t*ln;let t0=null,t1=null;for(let i=0;i<=40;i++){const t=i/40;if(Math.abs(f(t))<=half(t)-.02){if(t0===null)t0=t;t1=t}}if(t0===null||t1-t0<.05)continue;strip(f,t0,t1,.03,g>0?.045:.055,[158,148,130],low?2:Math.max(2,Math.round((t1-t0)*7)))}
      // bowed ribs
      for(const u of k%2===0?[-4.1,-1.45,1.45,4.1]:[-2.0,0,2.0]){let T1=1;while(Math.abs(u)>half(T1)&&T1>0)T1-=.02;strip(()=>u,0,T1,.045,.17,[86,76,62],low?4:10)}
      // hips
      strip(t=>half(t)-.05,0,1,.05,.2,[92,82,68],low?4:10)}
    // frieze round the opening
    K.mat(MAT.PLAIN,[176,174,168]);const O=rect(-X1,X1,-Y1,Y1);for(let i=0;i<4;i++){const j=(i+1)%4;K.face([[...O[j],Z1-.06],[...O[i],Z1-.06],[...O[i],8.8],[...O[j],8.8]],1)}K.mat(MAT.PLAIN,[120,112,98]);run(K,inset(O,.05),[[0,Z1-.09],[0,Z1-.03]]);for(let i=0;i<4;i++){const j=(i+1)%4,q=inset(O,.05);K.face([[...q[j],Z1-.09],[...q[i],Z1-.09],[...q[i],Z1-.03],[...q[j],Z1-.03]],.9);K.face([[...O[i],Z1-.09],[...O[j],Z1-.09],[...q[j],Z1-.09],[...q[i],Z1-.09]],.7,[0,0,-1]);K.face([[...O[i],Z1-.03],[...O[j],Z1-.03],[...q[j],Z1-.03],[...q[i],Z1-.03]],.9,[0,0,1])}
    for(const e of[-1,1]){K.caps('PER ARDVA AD ASTRA',[0,e*(Y1-.008),8.45],[e,0,0],[0,0,1],.27,[78,74,68],5.0);for(let i=0;i<5;i++){const y=(i-2)*.72,x=e*(X1-.012);K.mat(MAT.PLAIN,[96,90,80]);const p=(a,r)=>[x,y+Math.sin(a)*r,8.45+Math.cos(a)*r];for(let q=0;q<5;q++){const a=q*2*Math.PI/5,b=2*Math.PI/10;K.face([p(a,.15),p(a+b,.06),[x-e*.03,y,8.45],p(a-b,.06)],1,[-e,0,0])}}}
    // roof seen from above: lead slopes to an upstand
    K.mat(MAT.LEAD,LEADC);const RO=rect(-XI-.3,XI+.3,-YI-.5,YI+.5),UP=inset(O,-.22);K.loft(RO,7.62,UP,8.62,{top:0});K.mat(MAT.PLAIN,[150,148,140]);K.loft(UP,8.55,UP,8.86,{top:0});for(let i=0;i<4;i++){const j=(i+1)%4;K.face([[...UP[i],8.86],[...UP[j],8.86],[...O[j],8.8],[...O[i],8.8]],1,[0,0,1])}}
  // ---- red granite block and bronze slab
  {const oc=(a,b,c,d)=>[[-a,-b],[a,-b],[c,-d],[c,d],[a,b],[-a,b],[-c,d],[-c,-d]],Q=oc(1.31,1.1,1.98,.38),q=a=>inset(Q,a);K.mat(MAT.PLAIN,GRP);K.loft(Q,0,Q,.27,{top:0,ao:.7});run(K,Q,[[0,.27],[-.03,.31],[-.05,.33],[-.09,.35],[-.1,.38]]);K.mat(MAT.PLAIN,GR);run(K,Q,[[-.1,.38],[-.1,.94]]);K.mat(MAT.PLAIN,GRP);run(K,Q,[[-.1,.94],[-.085,.95],[-.085,.985],[-.13,1.0],[-.13,1.2]]);K.mat(MAT.PLAIN,[62,74,68]);const Z=oc(1.24,.94,1.85,.28);K.loft(Z,1.2,Z,1.3,{top:0});K.loft(Z,1.3,inset(Z,.015),1.315,{ao:1});
    const G=[190,150,84],y=-1.0-.004;const t=(s,h,z,w)=>K.caps(s,[.12,y,h],[1,0,0],[0,0,1],z,G,w);t('HM QUEEN ELIZABETH II',.86,.075,1.5);t('UNVEILED THIS MEMORIAL',.76,.048,1.02);t('28 JUNE',.68,.048,.32);t('IN THE YEAR OF HER DIAMOND JUBILEE',.60,.048,1.5);t('2012',.52,.048,.18);K.wall(Q,3)}
  // ---- the long screens either side
  for(const s of[-1,1]){const xe=s*34,xw=s*W,ya=.92,yb=3.38,yc=2.72;K.mat(SM,S);const A=Math.min(xw,xe),Z=Math.max(xw,xe),DW=(y0,y1)=>rect(A,Z,y0,y1),y2=2.1,f=DW(y2,yb);
    K.loft(inset(f,-.06),-1.6,inset(f,-.06),.12,{top:0,st:{rows:2,len:1.9}});run(K,f,[[.06,.12],[.03,.16]]);K.loft(inset(f,-.03),.16,inset(f,-.03),.82,{top:0,st:{rows:2,len:.98,g:.02,dp:.018}});run(K,f,[[.03,.82],[.06,.84],[.06,.92],[.03,.95]]);K.flat(inset(f,-.03),.95);
    // columns and beam
    const n=7,xp=s*31.55;for(let i=1;i<=n;i++){const x=xw+(xp-s*.85-xw)*i/(n+1);doric(K,x,yc,.31,.95,4.3,{far:1})}
    const E=rect(Math.min(xw,xp),Math.max(xw,xp),yc-.27,yc+.27),en=P=>{K.flat(P,4.3,-1,.62);K.loft(P,4.3,P,4.64,{top:0});run(K,P,[[0,4.64],[.035,4.65],[.035,4.69],[0,4.7],[0,4.94],[.05,4.98],[.05,5.0],[.2,5.02],[.2,5.12],[.25,5.2],[.25,5.23]]);K.flat(inset(P,-.25),5.23)};en(E);
    // pier of four columns with block and great lantern
    const pier=(x)=>{K.mat(SM,S);const y=yc-.62,h=.95;K.block(x-1.3,x+1.3,y-1.3,yb+.02,-1.6,h,{st:{rows:3,len:1.1},b:.02});for(const a of[-1,1])for(const b of[-1,1])doric(K,x+a*.62,y+b*.62,.31,h,4.3,{far:1});const P=rect(x-.9,x+.9,y-.9,y+.9);en(P);K.block(x-.78,x+.78,y-.78,y+.78,5.23,5.62,{b:.02});K.loft(rect(x-.62,x+.62,y-.62,y+.62),5.62,rect(x-.2,x+.2,y-.2,y+.2),5.74);const k=K.sub(x,y);k.mat(MAT.PLAIN,IRON);k.turn([0,0,5.7],[0,0,1],[[.2,0],[.2,.05],[.1,.1],[.08,.3]],10);for(let i=0;i<8;i++){const g=i*Math.PI/4,c=Math.cos(g),q=Math.sin(g);if(!low||i%2)k.rod([c*.12,q*.12,5.82],[c*.36,q*.36,5.98],.018,5)}lantern(k,6.0,.3,.52,.95,8,low,true);ctx.glow?.push([...K.map(x,y),K.z+6.5,.6]);K.wall(rect(x-1.3,x+1.3,y-1.3,yb),5)};pier(s*32.7);if(s>0)pier(40.6);
    K.wall(rect(A,Z,y2,yb),4)}
  // the road side: two more lamp standards at the kerb
  for(const s of[-1,1])lampPost(K,s*6.6,9.4,-.05,low);
  // ---- the crew
  const AIR=[.031,.037,.033,.37],LK=[AIR,[.070,.092,.078,.45],0,120],hd0=Math.atan2(BC.X[0],BC.X[1])*180/Math.PI;
  for(const[k,x,y,a,b]of[['air_shade',-.82,-.68,-.25,-.92],['air_mask',.47,-.46,-.45,-1],['air_fur',1.3,-.12,-.62,-1],['air_folded',-1.32,.12,-.3,-1],['air_cap',.36,.5,-.06,-1],['air_bag',-.42,.52,.12,-1],['air_back',1.08,.52,-.55,-.85]]){const g=Math.atan2(b,a)*180/Math.PI;ctx.statues.push({k,fig:1,x:K.map(x,y)[0],y:K.map(x,y)[1],h:K.z+1.315,hd:hd0-g,s:1.5,look:LK})}
}
