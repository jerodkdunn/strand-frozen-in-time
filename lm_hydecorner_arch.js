// Wellington Arch, Decimus Burton 1828, moved here 1883. Set out in code from measurements of a photogrammetric survey; the bronze quadriga is the survey itself, cleaned.
import{MAT,Frame}from'./builder.js?v=89e9b3a4';import{corinthian,corPilaster,lump}from'./orders.js?v=89e9b3a4';import{Kit,rect,inset,add}from'./lm_hydecorner_kit.js?v=89e9b3a4';
export const WA={o:[-1957.35,-807.25],X:[-.029,-.99958],z:14.32};
const S=[186,179,162],SD=[172,165,149],IRON=[24,28,26],GILT=Object.assign([176,136,58],{mt:.95}),PI=Math.PI;
// local: x toward the south along the long side, y toward the east; the horses face west (y negative)
export function arch(ctx){const{B}=ctx,K=new Kit(ctx,WA.o,WA.X,WA.z),low=B.low,z=WA.z;B.sel(...WA.o,'hero');B.bake=true;B.flag=0;B.ao=1;B.emis=0;K.k=.8;
  const F=(x0,y0,x1,y1)=>{const f=new Frame([K.map(x0,y0),K.map(x1,y1)]);f.R=null;return f},run=(P,pr,st)=>{for(let i=0;i<pr.length-1;i++)K.loft(inset(P,-pr[i][0]),pr[i][1],inset(P,-pr[i+1][0]),pr[i+1][1],{top:0,ao:pr[i+1][0]>pr[i][0]+.02?.62:.88,st})};
  const SM=MAT.STUCCO,AS=MAT.ASHLAR;K.mat(SM,S);
  const W=5.5,X=10.58,PX=7.95,PY=8.75,R=3.0,HC=8.15,N=low?16:32;
  const ENT=[[-PX,-PY],[PX,-PY],[PX,-W],[X+.14,-W],[X+.14,W],[PX,W],[PX,PY],[-PX,PY],[-PX,W],[-X-.14,W],[-X-.14,-W],[-PX,-W]];
  // --- podium: the body's two piers and the four column pedestals in front of them
  const base=[[0,0],[.0,2.08]],bmo=[[.1,2.1],[.1,2.24],[.13,2.28],[.13,2.36],[.07,2.42],[.09,2.5],[.03,2.6],[0,2.64]];
  for(const s of[-1,1]){const P=s>0?[[3.0,-W-.1],[X+.24,-W-.1],[X+.24,W+.1],[3.0,W+.1]]:[[-X-.24,-W-.1],[-3.0,-W-.1],[-3.0,W+.1],[-X-.24,W+.1]];
    K.mat(SM,S);K.loft(P,-.6,P,2.1,{st:{rows:3,len:1.7},top:1});const Q=s>0?rect(3.62,X,-W,W):rect(-X,-3.62,-W,W);run(Q,bmo);
    for(const e of[-1,1]){const a=s*3.45,b=s*8.55,c=e*W,d=e*8.95;K.block(Math.min(a,b),Math.max(a,b),Math.min(c,d),Math.max(c,d),-.6,2.1,{st:{rows:3,len:1.7}});K.block(Math.min(a,b)-.05,Math.max(a,b)+.05,Math.min(c,d+e*.05),Math.max(c,d+e*.05),-.6,.16)}
    // ends: a blind doorway, the window over it, the sill block between
    const f=s>0?F(X+.24,-2,X+.24,2):F(-X-.24,2,-X-.24,-2),g=s>0?F(X,-W,X,W):F(-X,W,-X,-W);K.mat(MAT.PLAIN,[30,36,32]);B.box(f,1.3,2.7,z,z+2.02,0,.05,'flrt');K.mat(SM,SD);B.box(f,1.2,1.3,z,z+2.1,0,.11,'flrt');B.box(f,2.7,2.8,z,z+2.1,0,.11,'flrt');
    K.mat(MAT.PLAIN,[30,36,32]);for(const k of[0,1])for(const q of[.15,.85,1.5])B.box(f,1.38+k*.66,1.96+k*.66,z+q,z+q+.42,.05,.085,'flrtb');
    K.mat(SM,S);B.box(g,W-1.25,W+1.25,z+2.1,z+2.72,0,.3,'flrt');
    // carved scroll
    const y0=9.55,y1=10.6;K.mat(SM,SD);B.box(g,W-2.72,W+2.72,z+y0,z+y1,0,.02,'f');K.mat(SM,S);for(const[a,b,c,d]of[[-2.8,2.8,y0-.07,y0],[-2.8,2.8,y1,y1+.07],[-2.8,-2.72,y0,y1],[2.72,2.8,y0,y1]])B.box(g,W+a,W+b,z+c,z+d,0,.05,'flrtb');
    if(!low)for(const m of[-1,1]){for(let i=0;i<3;i++){const u=m*(.55+i*.82),v=(i%2?-1:1);for(let k=0;k<13;k++){const t=k/12*5.2,r=.36*(1-k/16),q=[W+u+Math.cos(t*v+(m>0?PI:0))*r*m,z+10.07+Math.sin(t*v+(m>0?PI:0))*r];lump(B,g,q[0],q[1],.075,.05,.07,.01,t*v+PI/2)}for(let k=0;k<5;k++){const t=k*1.257+i;lump(B,g,W+u+Math.cos(t)*.07,z+10.07+Math.sin(t)*.07,.06,.035,.07,.02,t)}for(const e of[-1,1])lump(B,g,W+u+m*.41,z+10.07+e*.33,.15,.06,.06,.01,e*.8)}}
    if(!low)for(let k=-2;k<=2;k++)lump(B,g,W+k*.05,z+10.1+.12*(2-Math.abs(k)),.05,.26-.05*Math.abs(k),.09,.01,-k*.35)}
  // --- walls of the body, with the arch through them
  const pil=(f,c,w)=>{corPilaster(B,f,c,w,z+2.2,z+13.27,.1);B.box(f,c-w/2-.09,c+w/2+.09,z+2.1,z+2.12,0,.19,'b');if(low)return;const n=8,p=w/(n-.42),fw=p*.58;for(let i=0;i<n;i++){const s=c-w/2+i*p;B.box(f,s,s+fw,z+2.86,z+11.9,.09,.145,'flrt')}};
  for(const e of[-1,1]){const f=e<0?F(-X,-W,X,-W):F(X,W,-X,W),L=2*X,s0=X-3.62,s1=X+3.62;K.mat(AS,S);
    // the wall between the pilasters, with the tall sunk panel; everything else is plain
    for(const[a,b]of[[0,s0],[s1,L]]){const m=a===0?s0:s1,pc=a===0?X-5.8:X+5.8,p0=pc-.86,p1=pc+.86;B.panel(f,a,p0,z+2.6,z+13.3,0);B.panel(f,p1,b,z+2.6,z+13.3,0);B.panel(f,p0,p1,z+10.42,z+13.3,0);B.panel(f,p0,p1,z+2.6,z+4.0,0);const D=-.09;B.panel(f,p0,p1,z+4,z+10.42,D);B.q(f,[p0,z+4,D],[p0,z+4,0],[p0,z+10.42,0],[p0,z+10.42,D],[1,0,0],'s');B.q(f,[p1,z+4,D],[p1,z+4,0],[p1,z+10.42,0],[p1,z+10.42,D],[-1,0,0],'s');B.q(f,[p0,z+10.42,D],[p1,z+10.42,D],[p1,z+10.42,0],[p0,z+10.42,0],[0,-1,0],'t',[.4,.4,.6,.6]);B.q(f,[p0,z+4,D],[p1,z+4,D],[p1,z+4,0],[p0,z+4,0],[0,1,0],'t');
      K.mat(SM,S);const q=[[p0+.14,p1-.14,3.08,3.62]];for(const[a,b,c,d]of q){for(const[k,l,m,n]of[[a,b,c,c+.05],[a,b,d-.05,d],[a,a+.05,c,d],[b-.05,b,c,d]])B.box(f,k,l,z+m,z+n,0,.03,'flrtb')}B.box(f,p0-.05,p1+.05,z+3.96,z+4.06,-.02,.06,'flrtb');K.mat(AS,S)}
    const A=i=>{const t=PI*i/N;return[X-Math.cos(t)*3.62,z+HC+Math.sin(t)*3.62]};for(let i=0;i<N;i++){const a=A(i),b=A(i+1);B.q(f,[a[0],a[1],0],[b[0],b[1],0],[b[0],z+13.3,0],[a[0],z+13.3,0],[0,0,1])}
    // moulded arch: three fasciae and an outer bead, straight down to the podium
    K.mat(SM,S);const pr=[[3.0,0],[3.0,.02],[3.16,.02],[3.165,.05],[3.32,.05],[3.325,.08],[3.46,.08],[3.48,.13],[3.6,.15],[3.63,.12],[3.63,0]];
    for(let j=0;j<pr.length-1;j++){const[a,da]=pr[j],[b,db]=pr[j+1],l=Math.hypot(b-a,db-da),nr=-(db-da)/l,nd=(b-a)/l,Pt=(i,r,d)=>{const t=PI*i/N;return[X-Math.cos(t)*r,z+HC+Math.sin(t)*r,d]};for(let i=0;i<N;i++){const t=PI*(i+.5)/N,n=[-Math.cos(t)*nr,Math.sin(t)*nr,nd];B.q(f,Pt(i,a,da),Pt(i+1,a,da),Pt(i+1,b,db),Pt(i,b,db),n)}
      for(const g of[-1,1])B.q(f,[X+g*a,z+2.1,da],[X+g*b,z+2.1,db],[X+g*b,z+HC,db],[X+g*a,z+HC,da],[g*nr,0,nd])}
    // necking band and wreaths between the capitals
    K.mat(SM,S);for(const[a,b]of[[0,L]])B.mould(f,a,b,[[0,z+11.86],[.05,z+11.88],[.07,z+11.93],[.05,z+11.98],[0,z+12]],{m0:1e-9,m1:1e-9});
    for(const x of[-5.78,-2.1,0,2.1,5.78])wreath(K,[x,e*(W+.05),12.62],[0,e,0],low);
    for(const x of[-10.1,-7.4,-4.17,4.17,7.4,10.1])pil(f,X+(e<0?x:-x),1.06);
    // the four free columns of each front
    for(const x of[-7.4,-4.17,4.17,7.4])corinthian(B,f,X+(e<0?x:-x),PY-.06-W-.5,.5,z+2.27,z+13.27,{cap:1.26,pl:.17})}
  for(const s of[-1,1]){const f=s>0?F(X,-W,X,W):F(-X,W,-X,-W);K.mat(AS,S);const a=W-.68,b=W+.68,D=-.22;B.panel(f,0,a,z+2.6,z+13.3,0);B.panel(f,b,2*W,z+2.6,z+13.3,0);B.panel(f,a,b,z+5.85,z+13.3,0);K.mat(MAT.PLAIN,[40,44,46]);B.panel(f,a,b,z+2.7,z+5.85,D);K.mat(SM,S);B.box(f,a-.02,a,z+2.7,z+5.85,D,0,'r');B.box(f,b,b+.02,z+2.7,z+5.85,D,0,'l');B.box(f,a,b,z+5.85,z+5.87,D,0,'b');K.mat(MAT.PLAIN,[196,192,180]);for(let i=0;i<=3;i++)B.box(f,a+i*.44,a+i*.44+.04,z+2.72,z+5.85,D,D+.05,'flr');for(let i=0;i<=6;i++)B.box(f,a,b,z+2.72+i*.51,z+2.76+i*.51,D,D+.045,'ftb');K.mat(SM,S);
    for(const[k,l,m,n]of[[a-.16,a,2.7,6.0],[b,b+.16,2.7,6.0],[a-.16,b+.16,5.85,6.02]])B.box(f,k,l,z+m,z+n,0,.05,'flrt');B.mould(f,0,2*W,[[0,z+11.86],[.05,z+11.88],[.07,z+11.93],[.05,z+11.98],[0,z+12]],{m0:1e-9,m1:1e-9});for(const y of[-2.4,.05,2.5])wreath(K,[s*(X+.03),-y,12.62],[s,0,0],low);for(const y of[-4.96,4.96])pil(f,W+(s>0?y:-y),1.06)}
  // --- passage: plain jambs and a coffered vault
  K.mat(AS,S);for(const s of[-1,1])K.face(s>0?[[3,W,2.1],[3,-W,2.1],[3,-W,HC],[3,W,HC]]:[[-3,-W,2.1],[-3,W,2.1],[-3,W,HC],[-3,-W,HC]],[.7,.7,.62,.62],[-s,0,0]);
  K.mat(SM,S);const V=(t,y,r)=>[Math.sin(t)*r,y,HC+Math.cos(t)*r],vq=(t0,t1,y0,y1,r0,r1,n,ao=.62)=>K.face([V(t0,y0,r0),V(t1,y0,r0),V(t1,y1,r1),V(t0,y1,r1)],ao,n),rad=(t)=>[-Math.sin(t),0,-Math.cos(t)];
  for(const e of[-1,1]){const y0=e*3.9,y1=e*W;for(let i=0;i<N;i++){const a=PI*i/N-PI/2,b=PI*(i+1)/N-PI/2;vq(a,b,Math.min(y0,y1),Math.max(y0,y1),R,R,rad((a+b)/2),.66)}}
  // each coffer is set out on its own flat facet, so its steps meet exactly
  const pt=PI/9,py=7.8/7,D0=R*Math.cos(pt/2),HW=R*Math.sin(pt/2);for(let i=0;i<9;i++)for(let j=0;j<7;j++){const tc=-PI/2+(i+.5)*pt,yc=-3.9+(j+.5)*py,c=Math.cos(tc),n=Math.sin(tc),rd=[-n,0,-c],P=(u,y,d)=>[n*d+c*u,yc+y,HC+c*d-n*u],pq=(u0,u1,y0,y1,d,ao)=>K.face([P(u0,y0,d),P(u1,y0,d),P(u1,y1,d),P(u0,y1,d)],ao,rd);let ht=HW,hy=py/2,d=D0;
    for(const s of low?[.36]:[.39,.29,.19]){const T=s*py,Y=s*py;for(const[a,b,g,h]of[[-ht,-T,-hy,hy],[T,ht,-hy,hy],[-T,T,-hy,-Y],[-T,T,Y,hy]])pq(a,b,g,h,d,.64);const q=d+(low?.36:.13);
      for(const g of[-1,1]){K.face([P(g*T,-Y,d),P(g*T,Y,d),P(g*T,Y,q),P(g*T,-Y,q)],[.5,.5,.38,.38],[-g*c,0,g*n]);K.face([P(-T,g*Y,d),P(T,g*Y,d),P(T,g*Y,q),P(-T,g*Y,q)],[.5,.5,.38,.38],[0,-g,0])}ht=T;hy=Y;d=q}
    pq(-ht,ht,-hy,hy,d,.42);if(!low)K.turn(P(0,0,d),rd,[[.17,0],[.15,.04],[.07,.05],[.05,.09],[0,.1]],8,{ao:.6})}
  // the slight step where the round ends meet the facets; and masonry behind it all, so no chink shows the sky and the sun does not leak through
  for(const e of[-1,1])for(let i=0;i<9;i++)for(let k=0;k<4;k++){const t=-PI/2+i*pt,a=V(t,e*3.9,R),b=V(t+pt,e*3.9,R),m=q=>[a[0]+(b[0]-a[0])*q,e*3.9,a[2]+(b[2]-a[2])*q];K.face([V(t+pt*k/4,e*3.9,R+.002),V(t+pt*(k+1)/4,e*3.9,R+.002),m((k+1)/4),m(k/4)],.6,[0,e,0])}
  K.mat(SM,SD);for(let i=0;i<12;i++){const a=PI*i/12-PI/2,b=a+PI/12;vq(a,b,-W+.06,W-.06,3.56,3.56,rad((a+b)/2),.35)}
  for(const s of[-1,1]){const a=s*3.12,b=s*(X-.3);for(const e of[-1,1])K.face([[a,e*(W-.3),1.9],[b,e*(W-.3),1.9],[b,e*(W-.3),13.2],[a,e*(W-.3),13.2]],.35,[0,-e,0]);for(const x of[a,b])K.face([[x,-W+.3,1.9],[x,W-.3,1.9],[x,W-.3,x===a?HC:13.2],[x,-W+.3,x===a?HC:13.2]],.35,[x===a?s:-s,0,0]);
    // back of the front walls again, facing out, for eyes that find a chink from the street
    for(const e of[-1,1])K.face([[s*3.6,e*(W-.12),1.9],[s*(X-.12),e*(W-.12),1.9],[s*(X-.12),e*(W-.12),13.2],[s*3.6,e*(W-.12),13.2]],.5,[0,e,0]);K.face([[s*(X-.24),-W+.12,1.9],[s*(X-.24),W-.12,1.9],[s*(X-.24),W-.12,13.2],[s*(X-.24),-W+.12,13.2]],.5,[s,0,0])}
  // --- entablature: 13.27 to 16.25
  K.flat(ENT,13.27,-1,.6);run(ENT,[[0,13.27],[0,13.62],[.03,13.63],[.03,13.93],[.05,13.94],[.05,13.98],[.1,14.02],[.11,14.09],[0,14.1],[0,14.84],[.05,14.88],[.12,14.97],[.12,15.2],[.2,15.22],[.28,15.33],[.3,15.36],[.3,15.58],[.82,15.6],[.84,15.62],[.84,15.84],[.88,15.86],[.92,15.95],[1.02,16.05],[1.06,16.12],[1.06,16.17],[.0,16.3]]);
  // dentils and modillions follow the plan's breaks
  for(let i=0;i<12;i++){const a=ENT[i],b=ENT[(i+1)%12],L=Math.hypot(b[0]-a[0],b[1]-a[1]),f=F(...a,...b),conv=k=>{const p=ENT[(k+11)%12],q=ENT[k%12],r=ENT[(k+1)%12];return(q[0]-p[0])*(r[1]-q[1])-(q[1]-p[1])*(r[0]-q[0])>0?1:-1},c0=conv(i),c1=conv(i+1);
    if(!low){const u0=-c0*.2,u1=L+c1*.2,n=Math.max(1,Math.round((u1-u0)/.205));for(let k=0;k<n;k++){const s=u0+(k+.5)*(u1-u0)/n;B.box(f,s-.058,s+.058,z+15.0,z+15.19,.11,.21,'flrb',.85)}}
    const u0=-c0*.6,u1=L+c1*.6,n=Math.max(1,Math.round((u1-u0)/.78));for(let k=0;k<n;k++){const s=u0+(k+.5)*(u1-u0)/n;B.box(f,s-.13,s+.13,z+15.4,z+15.59,.29,.74,'flrb',.8);if(!low)B.box(f,s-.13,s+.13,z+15.36,z+15.4,.29,.5,'flrb',.7)}}
  // blocking course and the leads that sweep up to the attic
  K.mat(SM,S);const E2=inset(ENT,.0);K.loft(E2,16.28,E2,17.25,{top:0,st:{rows:1,len:2}});K.mat(MAT.LEAD,[150,150,146]);const AX=7.9,AY=5.5,sw=u=>17.25+.62*u*u;
  const strip=(P,Q)=>{const n=low?3:7;for(let i=0;i<n;i++){const u=i/n,w=(i+1)/n,L=(k)=>P.map((p,j)=>[p[0]+(Q[j][0]-p[0])*k,p[1]+(Q[j][1]-p[1])*k,sw(k)]),a=L(u),b=L(w);for(let j=0;j<P.length-1;j++)K.face([a[j],a[j+1],b[j+1],b[j]],1,up(a[j],a[j+1],b[j]))}},up=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)*(n[2]<0?-1:1)||1;return n.map(q=>q/l)};
  for(const e of[-1,1]){strip([[-PX,e*PY],[PX,e*PY]],[[-AX,e*AY],[AX,e*AY]]);strip([[e*(X+.14),-W],[e*(X+.14),W]],[[e*AX,-AY],[e*AX,AY]])}
  for(const e of[-1,1])for(const s of[-1,1])K.face([[s*PX,e*PY,16.4],[s*PX,e*AY,16.4],[s*PX,e*AY,17.9],[s*PX,e*PY,17.25]],.9,[s,0,0]);
  // --- attic
  K.mat(SM,S);const AT=rect(-AX,AX,-AY,AY);run(AT,[[.12,17.2],[.12,18.32],[.02,18.42],[0,18.42]]);K.loft(AT,18.42,AT,20.3,{top:0,st:{rows:3,len:2}});run(AT,[[0,20.3],[.05,20.34],[.05,20.48],[.1,20.52],[.22,20.6],[.24,20.62],[.24,20.8],[.3,20.86],[.3,20.92],[.02,21],[.02,21.42]]);
  // roof rising in a hollow curve to the bronze's platform
  const n=low?4:9,rf=x=>{const u=Math.max(0,Math.min(1,(AX-Math.abs(x))/(AX-3.95)));return 21.42+.78*Math.pow(u,1.9)};K.mat(MAT.LEAD,[158,158,152]);for(const s of[-1,1])for(let i=0;i<n;i++){const x0=AX-(AX-3.95)*i/n,x1=AX-(AX-3.95)*(i+1)/n,h0=rf(x0),h1=rf(x1),P=[[s*x0,-AY,h0],[s*x0,AY,h0],[s*x1,AY,h1],[s*x1,-AY,h1]];K.face(P,1,up(P[0],P[1],P[3]));for(const e of[-1,1])K.face([[s*x0,e*AY,21.42],[s*x1,e*AY,21.42],[s*x1,e*AY,h1],[s*x0,e*AY,h0]],1,[0,e,0])}
  K.mat(SM,SD);const Q=rect(-3.95,3.95,-5.1,5.1);K.loft(rect(-3.95,3.95,-AY,AY),21.42,rect(-3.95,3.95,-AY,AY),21.6);K.loft(Q,21.6,Q,22.12);K.loft(inset(Q,.12),22.12,inset(Q,.16),22.6);K.mat(MAT.LEAD,[110,116,108]);K.loft(inset(Q,.16),22.6,inset(Q,.9),22.86);
  gates(K,low);B.bake=false;
  for(const s of[-1,1]){const a=s*3,b=s*(X+.24);K.wall(rect(Math.min(a,b),Math.max(a,b),-W-.1,W+.1));for(const e of[-1,1]){const c=s*3.45,d=s*8.55;K.wall(rect(Math.min(c,d),Math.max(c,d),Math.min(e*W,e*8.95),Math.max(e*W,e*8.95)))}}
  const q=K.map(0,0);ctx.statues.push({k:'quadriga',fig:1,x:q[0],y:q[1],h:z+22.8,hd:271.7,s:1,look:[[.044,.041,.036,.52],[.075,.090,.077,.4],0,100]});
  for(const[x,y]of[[-2.8,-6.2],[2.8,-6.2],[-2.8,6.2],[2.8,6.2]])ctx.glow.push([...K.map(x*.9,y*.4),z+7,.5])}
function wreath(K,c,d,low){const n=low?10:18,a=Math.abs(d[0])>.5?[0,1,0]:[1,0,0],b=[0,0,1],r=.40,m=low?4:6;for(let i=0;i<n;i++){const P=k=>{const t=k*2*PI/n,q=.075+.018*Math.cos(k*PI);return[0,1,2,3,4,5].slice(0,m).map(j=>{const u=j/(m-1)*PI,o=r+Math.cos(u)*q,h=Math.sin(u)*q*1.15;return[add(add(add(c,a,Math.cos(t)*o),b,Math.sin(t)*o),d,h),[0,1,2].map(e=>(a[e]*Math.cos(t)+b[e]*Math.sin(t))*Math.cos(u)+d[e]*Math.sin(u))]})},A=P(i),C=P((i+1)%n);for(let j=0;j<m-1;j++){const I=[A[j],A[j+1],C[j+1],C[j]].map(([p,q],k)=>K.v(p,q,p[0]+p[1],p[2],j===0||j===m-2?.8:1));K.B.tri(I[0],I[1],I[2]);K.B.tri(I[0],I[2],I[3])}}}
// the iron gates, folded back against the south and north piers
function gates(K,low){for(const s of[-1,1]){const x=s*2.62,y0=1.2,y1=4.0,top=y=>6.75+1.3*Math.pow(1-Math.abs(y-y1)/(y1-y0),2)*0+1.35*Math.pow((y1-y)/(y1-y0),2)*0+.0;K.mat(MAT.PLAIN,IRON);const rail=(h,w=.09)=>K.block(x-.03,x+.03,y0,y1,h,h+w);
    for(const h of[.12,.3,1.35,1.55,3.55,3.75,5.6,5.8,6.75])rail(h);for(const y of[y0,y1-.1])K.block(x-.05,x+.05,y,y+.1,.05,7.05,{b:.01});
    const n=low?8:16;for(let i=1;i<n;i++){const y=y0+.05+(y1-y0-.1)*i/n;for(const[a,b]of[[1.6,3.56],[3.8,5.62],[5.85,6.76]])if(low)K.block(x-.014,x+.014,y-.014,y+.014,a,b);else K.rod([x,y,a],[x,y,b],.016,6)}
    for(let i=0;i<(low?4:8);i++){const m=low?4:8,y=y0+.1+(y1-y0-.2)*(i+.5)/m,h=7.0+.95*Math.pow((i+.5)/m*(s>0?1:1),2)*0+.35;K.mat(MAT.PLAIN,IRON);K.rod([x,y,6.8],[x,y,h],.018,6);K.mat(MAT.PLAIN,GILT);K.turn([x,y,h],[0,0,1],[[.03,0],[.05,.07],[.02,.2],[0,.28]],6)}
    // lower panels and the great roundels
    K.mat(MAT.PLAIN,IRON);K.block(x-.012,x+.012,y0,y1,.35,1.4);const ym=(y0+y1)/2;for(const e of[-1,1]){for(const d of[-.68,.68])K.turn([x+e*.012,ym+d,.86],[e,0,0],[[.36,0],[.36,.03],[.29,.035],[.29,.01],[.1,.012],[.07,.04],[0,.045]],low?10:20)}
    K.turn([x-.04,ym,3.68],[1,0,0],[[.62,0],[.62,.08],[.5,.08],[.5,0],[.62,0]],low?14:32);K.mat(MAT.PLAIN,GILT);for(const e of[-1,1]){K.turn([x+e*.02,ym,3.68],[e,0,0],[[.42,0],[.40,.02],[.2,.05],[.16,.09],[0,.11]],low?10:20);for(let i=0;i<(low?0:8);i++){const t=i*PI/4;K.turn([x+e*.03,ym+.29*Math.cos(t),3.68+.29*Math.sin(t)],[e,0,0],[[.07,0],[.05,.03],[0,.045]],8)}}
    K.mat(MAT.PLAIN,IRON);K.block(Math.min(x,s*3),Math.max(x,s*3),y1-.06,y1,2.5,2.58);K.block(Math.min(x,s*3),Math.max(x,s*3),y1-.06,y1,6.2,6.28)}
  // kerbs of the carriageway
  K.mat(MAT.GRANITE,[150,146,140]);for(const s of[-1,1])K.block(Math.min(s*2.35,s*3.0),Math.max(s*2.35,s*3.0),-8.95,8.95,-.4,.13,{b:.02})}
