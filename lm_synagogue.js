// West London Synagogue (Davis & Emanuel, 1870): the stone gatehouse front on Upper Berkeley Street with its great coffered arch, two
// towers, open gallery and iron gates; the sanctuary under its pyramid roof on the back land; and the brick community building of 33 Seymour Place.
// Front path F runs west to east, s along it, d out into the street, heights above sea level. All sizes read off two matched photographs.
import{MAT,Frame}from'./builder.js?v=bfe8897f';
import{glass}from'./facade.js?v=bfe8897f';
import{kit,level}from'./lm_clubs_kit.js?v=bfe8897f';
import{claim}from'./lm_picc_kit.js?v=bfe8897f';
const PI=Math.PI,A=[-2744.64,601.46],Z=[-2734.58,604.12],C=[-2702.73,630.24],E=[-2710.41,659.74],OUT=[[-2702.73,630.24],[-2710.41,659.74],[-2720.55,657.17],[-2754.05,648.17],[-2751.73,639.61],[-2752.77,639.33],[-2749.08,625.68],[-2750.78,625.22],[-2749.61,620.89],[-2744.64,601.46],[-2734.58,604.12],[-2737.94,617.41],[-2739.24,622.13],[-2728.53,624.81],[-2727.7,621.57],[-2722.82,622.8],[-2723.68,626.19],[-2715.74,628.19],[-2715.31,626.91],[-2708.86,628.54]];
const G=26.8,G2=26.83,CX=5.205,XI=1.655,STONE=[188,181,165],WARM=[188,160,128],DK=[130,121,104],WET=[92,88,79],STOCK=[146,124,94],RED=[98,65,55],DRESS=[212,203,186],IRON=[27,31,38],SL=[96,101,110];
const pave=level([[C,E,-.5,30.9,-6,6.6,()=>G2],[C,E,-7,-.4,1.3,6.6,()=>G2],[C,E,30.8,35.5,2.2,6.6,()=>G2]]);
export const deck=pave.deck;
export function plan(ctx){claim(ctx,[8996],'synagogue',[OUT]);pave.plan(ctx.D)}
export function build(ctx){
  const B=ctx.B,low=B.low,K=kit(ctx,{seed:11}),{mt,big}=K,bake0=B.bake,F0=new Frame([A,Z]),L=F0.L,M=low?1:0;B.bake=false;B.flag=0;
  const P=(s,d)=>{const q=F0.at(s,d);return[q[0],q[1]]},sh=(c,k)=>c.map(v=>Math.min(255,v*k)),st=(c=STONE,m=MAT.ASHLAR)=>mt(m,c);
  const sel=(s,d,k)=>{const p=P(s,d);B.sel(p[0],p[1],k)};sel(CX,0,'hero');
  // light: the front plane, the plane half way into the portal (columns, vault), its back wall and the gallery each have their own
  const rect=(F,h0,h1,res)=>{F.R=B.rect(F.L,h1-h0,res);F.R.y0=h0;F.R.pts=F.p;return F},path=(p,h0,h1,res=.6)=>rect(new Frame(p.map(q=>P(...q))),h0,h1,res),bare=p=>new Frame(p.map(q=>P(...q)));
  const F=rect(new Frame([A,Z]),G,42.2,.5),V=rect(new Frame([P(0,-2),P(L,-2)]),G,36.6,.5),W=rect(new Frame([P(0,-3.75),P(L,-3.75)]),G,36.6,.5),N=rect(new Frame([P(0,-1.16),P(L,-1.16)]),36.5,42,.5);
  const TL=path([[0,-1.5],[0,.4],[XI,.4],[XI,-1.3]],G,42.2),TR=path([[L-XI,-1.3],[L-XI,.4],[L,.4],[L,-1.5]],G,42.2);
  // four-cornered face with its own normal, turned towards the hint; points are [s,h,d] in F with d shifted by X.o
  const q4=(X,a,b,c,d,hint,pl='f',ao)=>{const o=X.o||0;[a,b,c,d]=[a,b,c,d].map(p=>[p[0],p[1],p[2]-o]);const u=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],v=[d[0]-b[0],d[1]-b[1],d[2]-b[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;if(n[0]*hint[0]+n[1]*hint[1]+n[2]*hint[2]<0)n=n.map(x=>-x);B.q(X,a,b,c,d,n.map(x=>x/l),pl,ao)};
  V.o=-2;W.o=-3.75;N.o=-1.16;
  // a profile [[r,d],...] carried round an arch of centre c,z ; st drops straight legs below the springing
  const round=(X,c,z,pr,n,o={})=>{const t0=o.t0||0,t1=o.t1??PI,T=[];if(o.st)T.push([0,-o.st,0]);for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;T.push([t,0,t])}if(o.st)T.push([PI,-o.st,PI]);
    for(let i=0;i<T.length-1;i++){const[a,y]=T[i],[b,w]=T[i+1],ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),m=(a+b)/2;for(let j=0;j<pr.length-1;j++){const[r,d]=pr[j],[R,D]=pr[j+1],in_=D>d||o.in?-1:1,flat=Math.abs(D-d)<.3*Math.abs(R-r),deep=Math.abs(R-r)<.3*Math.abs(D-d);
      q4(X,[c+ca*r,z+y+sa*r,d],[c+cb*r,z+w+sb*r,d],[c+cb*R,z+w+sb*R,D],[c+ca*R,z+y+sa*R,D],[Math.cos(m)*in_*(flat?.1:1),Math.sin(m)*in_*(flat?.1:1),deep?.01:.8],deep?'s':'f',in_<0&&!flat?[.7,.7,.9,.9]:null)}}};
  // flat polygon with holes standing at depth d, points [s,h]
  const sheet=(X,p,holes,d,ao=1)=>{const all=p.concat(...holes),T=ctx.triF(p,holes),id=all.map(q=>B.fv(X,q[0],q[1],d-(X.o||0),0,0,1,q[0],q[1],ao));for(const t of T)B.tri(id[t[0]],id[t[1]],id[t[2]])};
  const arc=(c,z,r,t0,t1,n)=>Array.from({length:n+1},(_,i)=>{const t=t0+(t1-t0)*i/n;return[c+Math.cos(t)*r,z+Math.sin(t)*r]});
  const box=(X,a,b,y0,y1,d0,d1,f='flrb',ao)=>B.box(X,a,b,y0,y1,d0-(X.o||0),d1-(X.o||0),f,ao),mould=(X,a,b,pr,o={m0:0,m1:0})=>B.mould(X,a,b,pr.map(p=>[p[0]-(X.o||0),p[1]]),o);
  const limb=(X,p,q,a,b,x,t)=>K.limb(X,p,q,a,b,x-(X.o||0),t);
  // ---- carving: a pointed leaf with side lobes, and a vine whose stem winds round each leaf. m maps (along, across) to [s,h]
  const leaf=(X,c,a,r,d,t,lobes=5)=>{if(low){const u=Math.cos(a),v=Math.sin(a);limb(X,[c[0]-u*r*.8,c[1]-v*r*.8],[c[0]+u*r*.8,c[1]+v*r*.8],r*.5,r*.3,d,t);return}for(let i=0;i<lobes;i++){const k=(i-(lobes-1)/2)/((lobes-1)/2||1),b=a+k*2.2,l=r*(1.02-.3*Math.abs(k));const e=[c[0]+Math.cos(b)*l*.55,c[1]+Math.sin(b)*l*.55];limb(X,c,e,r*.1,r*.27,d,t);limb(X,e,[c[0]+Math.cos(b)*l,c[1]+Math.sin(b)*l],r*.27,r*.02,d,t*.8)}};
  const vine=(X,m,len,h,d,t,p=h*1.02)=>{const n=Math.max(2,Math.round(len/p)),w=len/n;for(let i=0;i<n;i++){const e=i&1?1:-1,u=(i+.5)*w,c=m(u,h*.5-e*h*.04);if(low){if(i%2===0)leaf(X,c,i,h*.5,d,t);continue}const Q=[];for(let k=0;k<=6;k++){const a=-PI*.95+k/6*PI*1.45,r=1-.1*k/6;Q.push(m(u+Math.cos(a)*w*.52*r,h*.5+e*Math.sin(a)*h*.44*r))}for(let k=0;k<6;k++)limb(X,Q[k],Q[k+1],h*.055,h*.05,d,t);const g=m(u+.01,h*.5),q=m(u,h*.5+.01);leaf(X,c,Math.atan2(q[1]-g[1],q[0]-g[0])+e*.7,h*.43,d,t)}};
  // upright acanthus leaf between brackets or in the sunk squares
  const acan=(X,s,y,w,h,d,t)=>{if(low){limb(X,[s,y],[s,y+h*.95],w*.4,w*.3,d,t);return}limb(X,[s,y],[s,y+h*.95],w*.09,w*.12,d,t*1.3);for(const e of[-1,1])for(let i=0;i<3;i++){const z=y+h*(.05+.27*i);limb(X,[s+e*w*.05,z],[s+e*w*(.45-.03*i),z+h*.3],w*.1,w*.07,d,t)}};
  // foliage band of a capital, standing on d and leaning outward
  const caps=(X,a,b,y0,y1,d,x)=>{mould(X,a,b,[[d,y0-.03],[d+.025,y0-.02],[d+.025,y0],[d+.01,y0+.01],[d+x*.45,(y0+y1)/2],[d+x,y1]]);if(low)return;const n=Math.max(1,Math.round((b-a)/.12));for(let i=0;i<n;i++)acan(X,a+(i+.5)*(b-a)/n,y0,(b-a)/n,y1-y0,d+x*.45,.035)};
  // round column with a leafy capital: two rings of eight broad leaves curling out under a square slab
  const column=(X,s,d,r,h0,h1,cap)=>{if(low){K.corin(X,s,d-X.o,r,h0,h1,{cap});return}const q=F0.at(s,d),x=q[0],y=q[1],C0=B.c,y0=h1-cap,rt=r*.9,ph=Math.atan2(F0.ny,F0.nx),sx=(a,b)=>s+(a-x)*F0.tx+(b-y)*F0.ty,L=(p,n=24)=>B.lathe(x,y,p,n,{F:X,s,ur:r}),bk=B.bake;B.bake=true;
    box(X,s-r*1.3,s+r*1.3,h0,h0+.05,d-r*1.3,d+r*1.3,'flrt');L([[r*1.28,h0+.05],[r*1.33,h0+.08],[r*1.28,h0+.12],[r*1.14,h0+.13],[r*1.1,h0+.17],[r*1.17,h0+.19],[r*1.15,h0+.23],[r*1.03,h0+.25],[r,h0+.29]]);L([0,.35,.7,1].map(t=>[r-(r-rt)*t**1.5,h0+.29+(y0-h0-.29)*t]));B.bake=false;
    L([[rt,y0-.05],[rt*1.1,y0-.035],[rt*1.12,y0-.015],[rt*1.02,y0]],20);for(let i=0;i<24;i++){const a=i*PI/12,p=[x+Math.cos(a)*rt*1.1,y+Math.sin(a)*rt*1.1];B.lathe(...p,[[0,y0+.01],[rt*.1,y0+.03],[0,y0+.055]],4)}
    B.c=sh(C0,.55);L([[rt*.96,y0],[rt*1.02,y0+cap*.5],[rt*1.3,y0+cap*.86]],16);B.c=sh(C0,.88);
    const V=(p,n,ao)=>{const l=B.lmuv(X.R,sx(p[0],p[1]),p[2]);return B.v(p[0],p[1],p[2],...n,p[0]*3,p[2]*3,l[0],l[1],ao)},pt=(a,R,h,u)=>[x+Math.cos(a)*R-Math.sin(a)*u,y+Math.sin(a)*R+Math.cos(a)*u,h];
    for(const[o,H,w,f]of[[.5,.9,.44,.62],[0,.58,.44,.42]])for(let i=0;i<8;i++){const a=ph+(i+o)*PI/4,ca=Math.cos(a),sa=Math.sin(a),S=[[0,.02,1],[.2,.04,.9],[.3,.05,1.06],[.47,.09,.9],[.57,.14,1.04],[.72,.27,.84],[.84,.43,.92],[1,.72,.62],[.93,.86,.2]];for(const g of[-1,1])for(let j=0;j<8;j++){const[t,k,v]=S[j],[u,m,z]=S[j+1],A=rt*(1.03+k*f*1.5),Z=rt*(1.03+m*f*1.5),h=y0+t*H*cap,e=y0+u*H*cap,n=[ca*.72-sa*g*.6,sa*.72+ca*g*.6,j>5?-.35:.15],id=[V(pt(a,A+.1*rt,h,0),n,1),V(pt(a,A-.02*rt,h,g*w*v*rt),n,.42+.2*t),V(pt(a,Z-.02*rt,e,g*w*z*rt),n,.42+.2*u),V(pt(a,Z+.1*rt,e,0),n,1)];B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}}
    for(let i=0;i<4;i++){const a=ph+PI/4+i*PI/2,q=[x+Math.cos(a)*rt*1.72,y+Math.sin(a)*rt*1.72],e=ph+i*PI/2,z=y0+cap*.8;B.lathe(...q,[[0,z-.03],[.035,z-.02],[.045,z+.02],[.03,z+.05],[0,z+.06]],7);B.lathe(x+Math.cos(e)*rt*1.42,y+Math.sin(e)*rt*1.42,[[0,z],[.035,z+.015],[.035,z+.045],[0,z+.07]],6)}
    B.c=C0;const b=r*1.5;box(X,s-b*.9,s+b*.9,h1-cap*.14,h1-cap*.07,d-b*.9,d+b*.9,'flrb');box(X,s-b,s+b,h1-cap*.07,h1,d-b,d+b,'flrb');B.bake=bk};
  const NA=low?16:36,STR=[[0,40.06],[.035,40.08],[.05,40.15],[.075,40.19],[.075,40.23],[0,40.24]];
  // ================= the two towers
  for(const[T,sd]of[[TL,-1],[TR,1]]){
    const s0=T.S[1],s1=T.S[2],c=(s0+s1)/2,LN=T.L,all=(pr,wet)=>{if(!wet)return B.mould(T,0,LN,pr);B.mould(T,0,LN,pr.slice(0,-2));mt(MAT.ASHLAR,WET);B.mould(T,0,LN,pr.slice(-3));st()};sel(sd<0?.8:L-.8,0,'hero');
    st();big(()=>{B.panel(T,0,LN,G-.5,28.55,.05);all([[.05,28.55],[.1,28.57],[.11,28.62],[.1,28.67],[.045,28.7],[.06,28.75],[.05,28.79],[0,28.83]]);B.panel(T,0,LN,28.83,36.02);
      B.panel(T,0,s0,36.02,38.36,0);B.panel(T,s1,LN,36.02,38.36,0);B.panel(T,s0,s1,36.72,38.36,0)});
    all([[0,32.58],[.02,32.6],[.03,32.66],[.07,32.74],[.075,32.79],[0,32.82]],1);
    if(!low)for(let i=0;i<Math.round(LN/.085);i++){const u=(i+.5)*LN/Math.round(LN/.085);B.box(T,u-.024,u+.024,32.67,32.73,.03,.056,'f')}
    all([[0,35.98],[.03,36],[.035,36.05],[.02,36.06]]);
    // frieze with four sunk squares
    const H=[-.57,-.19,.19,.57].map(x=>[c+x-.093,c+x+.093,36.07,36.33]);K.face(T,s0,s1,36.05,36.5,H,.02);for(const h of H){K.line(T,...h,.02,.1);mt(MAT.ASHLAR,DK);B.panel(T,h[0],h[1],h[2],h[3],-.08);st();acan(T,(h[0]+h[1])/2,h[2],.17,.25,-.08,.06)}
    B.panel(T,0,s0,36.05,36.5,.02);B.panel(T,s1,LN,36.05,36.5,.02);
    all([[.02,36.47],[.035,36.5],[.035,36.55],[.06,36.57],[.095,36.66],[.095,36.69],[0,36.74]],1);
    // carved panel in its moulded frame
    const y0=36.98,y1=38.13,x0=c-.565,x1=c+.565,fr=(k,w,d0,d1)=>{B.box(T,x0+k,x1-k,y0+k,y0+k+w,d0,d1,'ft');B.box(T,x0+k,x1-k,y1-k-w,y1-k,d0,d1,'fb');B.box(T,x0+k,x0+k+w,y0+k+w,y1-k-w,d0,d1,'fr');B.box(T,x1-k-w,x1-k,y0+k+w,y1-k-w,d0,d1,'fl')};
    B.box(T,x0,x1,y0,y1,0,.055,'lrtb');fr(0,.045,0,.055);fr(.045,.035,0,.03);if(!low)fr(.08,.03,0,.05);mt(MAT.ASHLAR,sh(DK,.5));B.panel(T,x0+.1,x1-.1,y0+.1,y1-.1,.02);st();
    // a tree: one stem, four rings of branch, each round a leaf (west tower) or a fruit in its leaves (east), leaves in every gap
    {const yc=(y0+y1)/2,D0=.02,D1=.075;limb(T,[c,y0+.1],[c,y1-.16],.04,.024,D0,D1);for(const u of[-1,1])for(const v of[-1,1]){const p=[c+u*.25,yc+v*.215],n=low?5:12,R=.185,Q=i=>{const t=-PI*.62+i/n*PI*1.92,r=R-.03*(i/n)**2;return[p[0]-u*Math.cos(t)*r,p[1]+Math.sin(t)*r]};limb(T,[c,p[1]-.25],Q(0),.026,.024,D0,D1);for(let i=0;i<n;i++)limb(T,Q(i),Q(i+1),.024,.022,D0,D1);
      if(low){leaf(T,p,v*.8,.13,D0,.07);continue}if(sd<0)leaf(T,p,PI/2-u*.5,.15,D0,.06,7);else{B.lathe(...T.at(p[0],.04),[[0,p[1]-.08],[.055,p[1]-.055],[.072,p[1]],[.05,p[1]+.05],[0,p[1]+.085]],8);for(let k=0;k<8;k++){const t=k*PI/4+.3;limb(T,[p[0]+Math.cos(t)*.05,p[1]+Math.sin(t)*.05],[p[0]+Math.cos(t)*.145,p[1]+Math.sin(t)*.145],.04,.006,D0,.05)}}
      leaf(T,[c+u*.39,yc+v*.385],Math.atan2(v,u),.1,D0,.065);leaf(T,[c+u*.1,yc+v*.37],PI/2*v+u*v*-.5,.11,D0,.06,5);leaf(T,[c+u*.4,yc+v*.05],(u>0?0:PI)+u*v*.5,.1,D0,.06,3);leaf(T,[c+u*.07,yc+v*.06],Math.atan2(v*.3,u),.13,D0,.065,5)}leaf(T,[c,y1-.2],PI/2,.11,D0,.075)}
    all([[0,38.33],[.02,38.35],[.03,38.4],[.07,38.47],[.075,38.47],[.078,38.51],[0,38.57]],1);
    // gallery stage: one deep round-headed niche with a smaller light in it
    const r=.385,zs=40.24,n0=c-r,n1=c+r;big(()=>K.face(T,0,LN,38.55,41.02,[[n0,n1,39.07,zs+r,r]]));K.line(T,n0,n1,39.07,zs+r,0,.3,r);
    K.face(T,n0,n1,39.07,zs+r,[[c-.25,c+.25,39.07,40.43,.25]],-.3);K.line(T,c-.25,c+.25,39.07,40.43,-.3,.1,.25,0);glass(B,T,c-.25,c+.25,39.07,40.43,-.4,3,sd+40,[150,140,122],{arch:.25});
    for(const e of[-1,1])box(T,e<0?s0:n1,e<0?n0:s1,39.07,39.2,0,.03,'flrt');
    round(T,c,zs,[[r,.0],[r+.02,.05],[r+.06,.07],[r+.1,.05],[r+.12,0]],low?8:16);
    for(const[u,v]of[[s0-.33,n0],[n1,s1+.33]])caps(T,u,v,39.78,40.02,0,.05);B.box(T,n0-.001,n0+.05,39.76,40.24,-.25,.07,'rb');B.box(T,n1-.05,n1+.001,39.76,40.24,-.25,.07,'lb');
    B.mould(T,0,n0+.05,STR,{m0:0,m1:0});B.mould(T,n1-.05,LN,STR,{m0:0,m1:0});
    top(T,0,LN,0,[[0,s0],[s0,s1],[s1,LN]],true);
    for(const[u,w]of[[s0,1],[s1,1],[c,0]])acro(T,u,0,w);
  }
  // bracket course, slab, parapet: shared by towers and gallery
  function top(X,a,b,d,runs,tower){const bl=.19;st();big(()=>B.panel(X,a,b,41,41.31,d));for(const[u,v]of runs){const n=Math.max(1,Math.round((v-u)/.4));for(let i=0;i<n+(tower?0:0);i++){const s=u+(i+.5)*(v-u)/n;mt(MAT.ASHLAR,DK);if(!low)B.panel(X,s-.1,s+.1,41.02,41.3,d+.004);st(sh(STONE,.92));acan(X,s,41.03,.19,.25,d+(X.o||0),.05);st()}
      for(let i=tower?(u>a?0:1):0;i<=n-(tower&&v>=b-.01?1:0);i++){const s=u+i*(v-u)/n,k=tower&&(i===0&&u>a||i===n&&v<b-.01);if(k&&i===n)continue;if(k)continue;B.mould(X,Math.max(a,s-bl/2),Math.min(b,s+bl/2),low?[[d,41],[d+.13,41.28]]:[[d,41],[d+.045,41.05],[d+.1,41.17],[d+.13,41.28]],{m0:0,m1:0})}}
    if(tower)for(const u of[runs[1][0],runs[1][1]])B.mould(X,u-bl/2,u+bl/2,[[d,41],[d+.045,41.05],[d+.1,41.17],[d+.13,41.28]],{m0:0,m1:0});
    big(()=>B.mould(X,a,b,[[d,41.3],[d+.11,41.3],[d+.115,41.27],[d+.145,41.27],[d+.145,41.41],[d+.16,41.42],[d+.2,41.49],[d+.2,41.52],[d+.12,41.54],[d+.12,41.63],[d-.12,41.64],[d-.12,41.3]],{m0:0,m1:0}));if(!low){mt(MAT.ASHLAR,WET);B.mould(X,a,b,[[d+.202,41.475],[d+.204,41.523],[d+.123,41.545],[d+.123,41.575]],{m0:0,m1:0});st()}}
  // gabled block on the parapet; w=1 turns the corner and rises higher
  function acro(X,u,d,w){const r=w?.19:.125,h=w?.27:.22,y=41.52,o=d+.135,i=d-.13;st(sh(STONE,.9));if(w){const c=u,t=41.95;for(const e of[-1,1]){B.q(X,[c,y,o],[c+e*r*1.6,y,o],[c+e*r*1.6,y+.13,o],[c,t,o],[0,0,1]);B.q(X,[c,t,o],[c+e*r*1.6,y+.13,o],[c+e*r*1.6,y+.13,i],[c,t-.16,i],[e*.5,.8,0],'t')}return}
    for(const[z,n]of[[o,1],[i,-1]]){B.q(X,[u-r,y,z],[u+r,y,z],[u+r,y+h*.6,z],[u-r,y+h*.6,z],[0,0,n]);B.q(X,[u-r,y+h*.6,z],[u+r,y+h*.6,z],[u+.006,y+h+.1,z],[u-.006,y+h+.1,z],[0,0,n])}for(const e of[-1,1]){B.q(X,[u+e*r,y,o],[u+e*r,y,i],[u+e*r,y+h*.6,i],[u+e*r,y+h*.6,o],[e,0,0],'s');B.q(X,[u+e*r,y+h*.6,o],[u+e*r,y+h*.6,i],[u,y+h+.1,i],[u,y+h+.1,o],[e*.7,.7,0],'t')}}
  // ================= gallery wall between the towers: eight round-headed lights
  sel(CX,-1,'hero');st();{const r=.25,zs=40.2,ax=Array.from({length:8},(_,i)=>CX+(i-3.5)*.812),H=ax.map(c=>[c-r,c+r,39.02,zs+r,r]),a=XI,b=L-XI;big(()=>K.face(N,a,b,36.6,41.02,H));
    mould(N,a,b,[[-1.16,38.28],[-1.14,38.3],[-1.13,38.35],[-1.085,38.42],[-1.085,38.45],[-1.16,38.5]]);
    for(const c of ax){K.line(N,c-r,c+r,39.02,zs+r,0,.24,r);glass(B,N,c-r,c+r,39.02,zs+r,-.24,3,(c*9)|0,[150,140,122],{arch:r});round(N,c,zs,[[r,-1.16],[r+.015,-1.115],[r+.05,-1.095],[r+.085,-1.115],[r+.1,-1.16]],low?6:14)}
    const E2=[a,...ax.flatMap(c=>[c-r,c+r]),b];for(let i=0;i<E2.length;i+=2){const u=E2[i],v=E2[i+1];caps(N,u,v,39.76,40,-1.16,.05);mould(N,u-(i?.03:0),v+(i<16?.03:0),STR.map(p=>[p[0]-1.16,p[1]-.02]));box(N,u,v,39.02,39.15,-1.16,-1.13,'flrt')}
    top(N,a,b,0,[[CX-.406*8.5,CX+.406*8.5]]);for(const c of ax)acro(N,c,0,0)}
  // ================= the arch and its gable
  const AZ=32.94,AR=2.99,SLO=.455,TOPZ=38.3,ln=(s,dz)=>TOPZ+dz-SLO*Math.abs(s-CX),bands=[[XI,CX],[CX,L-XI]];
  const rake=(pr,X=F)=>{for(const[a,b]of bands){const e=b>CX+.1?1:-1;for(let j=0;j<pr.length-1;j++){const[z,d]=pr[j],[y,D]=pr[j+1],up=y>=z;const f=Math.abs(D-d)>Math.abs(y-z);q4(X,[a,ln(a,z),d],[b,ln(b,z),d],[b,ln(b,y),D],[a,ln(a,y),D],f?[0,D>d?-1:1,.1]:[0,D>d?-.3:.3,1],f?'t':'f',D>d+.04?[.5,.5,.6,.6]:null)}}};
  sel(CX,.2,'hero');st();
  big(()=>{round(F,CX,AZ,[[AR,-.05],[AR,0],[3.0,.055],[3.04,.09],[3.09,.1],[3.14,.08],[3.17,.045],[3.5,.045],[3.53,.07],[3.56,.05],[3.58,.0],[3.64,-.025],[3.67,-.025]],NA,{st:.16});
    // spandrels up to the foliage that follows the gable
    const lo=-.8,t=a=>CX+Math.cos(a)*3.94;for(const e of[-1,1]){const x0=CX+e*(CX-1.9),th=Math.acos(Math.min(1,Math.abs(x0-CX)/3.94)),Q=arc(CX,AZ,3.94,th,PI/2,low?8:16).map(p=>[CX+e*(p[0]-CX),p[1]]);sheet(F,[...Q,[CX,ln(CX,lo)],[x0,ln(x0,lo)]],[],.03)}});
  mt(MAT.ASHLAR,sh(DK,.8));round(F,CX,AZ,[[3.67,-.025],[3.9,-.02]],NA);rake([[-.81,.0],[-.55,0]]);for(const e of[-1,1]){const a=CX+e*(CX-XI),b=CX+e*(CX-1.9);B.panel(F,Math.min(a,b),Math.max(a,b),33.6,ln(b,-.8)+.1,.0)}
  st();round(F,CX,AZ,[[3.89,-.02],[3.9,.035],[3.925,.05],[3.95,.03]],NA);rake([[-.83,.03],[-.815,.05],[-.795,.04],[-.79,0]]);for(const e of[-1,1]){const b=CX+e*(CX-1.9);B.box(F,b-.02,b+.02,34.9,ln(b,-.8),0,.05,'flr')}
    {const th=Math.acos((CX-XI-.03)/3.78),rr=3.675;vine(F,(u,v)=>{const t=PI-th-u/3.78;return[CX+Math.cos(t)*(rr+v),AZ+Math.sin(t)*(rr+v)]},(PI-2*th)*3.78,.215,-.02,.065);
    const c=Math.hypot(1,SLO);for(const e of[-1,1]){vine(F,(u,v)=>{const s=CX-e*(u/c+.02);return[s,ln(s,-.785+v*c)]},(CX-XI-.05)*c,.205,0,.07);const x=CX-e*(CX-1.775);vine(F,(u,v)=>[x+e*(v-.1),35.97-u],1.95,.2,0,.065)}}
  sel(CX,.2,'hero');rake([[-.555,0],[-.55,.07],[-.52,.1],[-.47,.11],[-.44,.09],[-.43,.05],[-.43,.04],[-.19,.04]]);
  // block brackets hanging under the slab, leaves between them, the slab and its gutter mould
  for(const e of[-1,1])for(let i=0;i<10;i++){const s=CX+e*i*.357,w=.1;if(i===0&&e>0)continue;const T=(x,dz)=>[x,ln(x,dz)],cr=low?[[-.43,.04],[-.5,.3],[-.19,.33]]:[[-.43,.04],[-.47,.1],[-.5,.2],[-.56,.28],[-.58,.33],[-.19,.335]];for(let j=0;j<cr.length-1;j++){const[z,d]=cr[j],[y,D]=cr[j+1];for(const[a,b]of i?[[s-w,s+w]]:[[s-w,s],[s,s+w]])q4(F,[...T(a,z),d],[...T(b,z),d],[...T(b,y),D],[...T(a,y),D],j>=cr.length-2?[0,0,1]:[0,-1,.3],'f',j>=cr.length-2?null:[.5,.5,.7,.7])}
    for(const g of[-1,1]){const x=s+g*w;for(let j=0;j<cr.length-1;j++)q4(F,[...T(x,cr[j][0]),cr[j][1]],[...T(x,cr[j+1][0]),cr[j+1][1]],[...T(x,-.19),cr[j+1][1]],[...T(x,-.19),cr[j][1]],[g,0,0],'s',[.7,.8,.7,.55])}
    const x=s+e*.178;if(!low&&i<10&&Math.abs(x-CX)<CX-XI){mt(MAT.ASHLAR,DK);acan(F,x,ln(x,-.42),.16,.2,.04,.05);st()}}
  {const x=CX+.178;if(!low)acan(F,x,ln(x,-.42),.16,.2,.04,.05)}
  big(()=>rake([[-.19,.04],[-.19,.35],[-.36,.35],[-.36,.4],[-.17,.4],[-.15,.415],[-.05,.437],[0,.437]]));mt(MAT.ASHLAR,[150,142,126]);if(!low){mt(MAT.ASHLAR,WET);rake([[-.045,.44],[0,.442],[.02,.4]]);mt(MAT.ASHLAR,[132,125,111])}rake([[0,.437],[.07,.3],[.1,-.2],[.12,-1.16]]);st();
  // ---- inside the arch: coffered ring, then the plain brick vault
  {const n=low?26:39,dA=-.05,dB=-1.38,da=.0705,pt=(t,d,r=AR)=>[CX+Math.cos(t)*r,AZ+Math.sin(t)*r,d],h=t=>[-Math.cos(t),-Math.sin(t),0],cf=Array.from({length:13},(_,i)=>PI/2+(i-6)*.2415);const X=V;st(sh(WARM,1.03));
    const cell=(a,b,d0,d1,r=AR,ao)=>q4(X,pt(a,d0,r),pt(b,d0,r),pt(b,d1,r),pt(a,d1,r),h((a+b)/2),'s',ao);
    big(()=>{const br=[0,...cf.flatMap(c=>[c-da,c+da]),PI];for(let i=0;i<br.length-1;i++){const a=br[i],b=br[i+1],co=i&1;if(co){cell(a,b,dA,-.42);cell(a,b,-.84,dB);if(low)cell(a,b,-.42,-.84,AR+.05,[.6,.6,.6,.6])}else{const m=Math.max(1,Math.round((b-a)/.1));for(let k=0;k<m;k++)cell(a+(b-a)*k/m,a+(b-a)*(k+1)/m,dA,dB)}}
      for(const t of[0,PI]){const s=CX+Math.cos(t)*AR;B.q(X,[s,32.78,dA+2],[s,AZ,dA+2],[s,AZ,dB+2],[s,32.78,dB+2],[t?1:-1,0,0],'s')}});
    if(!low)for(const c of cf){const a=c-da,b=c+da,R=AR+.085;for(const[u,w]of[[a,1],[b,-1]])q4(X,pt(u,-.42),pt(u,-.84),pt(u,-.84,R),pt(u,-.42,R),[-Math.sin(c)*w,Math.cos(c)*w,0],'s',[.9,.9,.5,.5]);for(const[d,w]of[[-.42,-1],[-.84,1]])q4(X,pt(a,d),pt(b,d),pt(b,d,R),pt(a,d,R),[0,0,w],'f',[.9,.9,.5,.5]);cell(a,b,-.42,-.84,R,[.5,.5,.5,.5]);
      // rosette: eight petals round a boss
      const rs=(x,y,z)=>pt(c+x/AR,-.63+y,R-z);for(let k=0;k<8;k++){const t=k*PI/4+.2,g=.36,p=[rs(0,0,.06),rs(Math.cos(t-g)*.14,Math.sin(t-g)*.14,.025),rs(Math.cos(t)*.2,Math.sin(t)*.2,.085),rs(Math.cos(t+g)*.14,Math.sin(t+g)*.14,.025)];q4(X,p[0],p[1],p[2],p[3],h(c),'s',[1,.62,1,.62])}for(let k=0;k<5;k++){const t=k*1.257,g=.63;q4(X,rs(0,0,.13),rs(Math.cos(t-g)*.065,Math.sin(t-g)*.065,.06),rs(Math.cos(t+g)*.065,Math.sin(t+g)*.065,.06),rs(0,0,.13),h(c),'s')}}
    // bead on the back edge, step up to the vault
    st(WARM);round(X,CX,AZ,[[AR,-1.3],[AR-.035,-1.33],[AR-.035,-1.37],[AR,-1.4]],NA,{in:1});
    const cyl=(a,b,r,z,d0,d1)=>{const id=[[a,d0],[b,d0],[b,d1],[a,d1]].map(([t,d])=>{const s=CX+Math.cos(t)*r,h=z+Math.sin(t)*r,p=F0.at(s,d),l=B.lmuv(X.R,s,h),c=-Math.cos(t);return B.v(p[0],p[1],h,F0.tx*c,F0.ty*c,-Math.sin(t),d,t*r,l[0],l[1],d<-3?.7:.9)});B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};
    mt(MAT.BRICK,[190,170,140]);big(()=>{const m=low?16:30;for(let i=0;i<m;i++){const a=PI*i/m,b=PI*(i+1)/m;cyl(a,b,3.5,32.82,-1.38,-3.75);
        q4(X,pt(a,-1.38),pt(b,-1.38),[CX+Math.cos(b)*3.5,32.82+Math.sin(b)*3.5,-1.38],[CX+Math.cos(a)*3.5,32.82+Math.sin(a)*3.5,-1.38],[0,0,-1])}
      for(const e of[-1,1]){const s=CX+e*3.5;B.q(X,[s,G,2-1.38],[s,G,-1.75],[s,32.84,-1.75],[s,32.84,2-1.38],[-e,0,0],'s',[.6,.55,.7,.8])}})}
  // ---- jambs: plinth, two columns under the arch, a slim one in the angle, two more against the side wall
  for(const e of[-1,1]){const x=a=>CX+e*a,bx=(X,a,b,...r)=>box(X,Math.min(x(a),x(b)),Math.max(x(a),x(b)),...r);st();
    big(()=>{bx(V,3.0,3.6,G-.3,28.5,-1.4,.03,'flrt');bx(V,2.99,3.6,32.5,32.64,-1.4,.06,'flrb');bx(V,3.5,3.56,28.5,32.5,-1.42,.0,'flr')});
    const u=Math.min(x(3.0),x(3.6)),v=Math.max(x(3.0),x(3.6));
    // base mouldings and the carved string over the capitals, turning into the arch
    for(const[q,y,pr]of[[2.98,28.5,[[0,0],[.05,.02],[.06,.07],[.03,.12],[0,.14]]],[2.97,32.62,[[0,0],[.03,.02],[.05,.08],[.085,.13],[.085,.17],[0,.19]]]]){const J=bare(e<0?[[x(3.56),.03],[x(q),.03],[x(q),-1.42],[x(3.5),-1.42]]:[[x(3.5),-1.42],[x(q),-1.42],[x(q),.03],[x(3.56),.03]]);J.R=null;B.mould(J,0,J.L,pr.map(p=>[p[0],y+p[1]]),{m0:0,m1:0});if(!low&&y>30){const n=Math.round(J.L/.085);for(let i=0;i<n;i++)B.box(J,(i+.5)*J.L/n-.024,(i+.5)*J.L/n+.024,y+.05,y+.11,.04,.07,'f')}}
    const ax=x(3.355);st(sh(STONE,1));column(V,ax,-.31,.28,28.55,32.5,.56);st(sh(WARM,1.04));column(V,ax,-1.07,.28,28.55,32.5,.56);st(WARM);column(V,x(3.44),-1.64,.2,28.55,32.38,.5);for(const d of[-2.21,-2.97])column(V,ax,d,.28,28.55,32.38,.54);
    st(WARM);bx(V,3.02,3.5,G-.3,28.55,-3.75,-1.42,'flrt');bx(V,3.02,3.5,32.36,32.42,-3.75,-1.44,'flrb');
    {const J=bare(e<0?[[x(3.02),-1.44],[x(3.02),-3.75]]:[[x(3.02),-3.75],[x(3.02),-1.44]]);J.R=null;B.mould(J,0,J.L,[[0,32.4],[.03,32.42],[.05,32.48],[.07,32.52],[.07,32.55],[-.5,32.56]],{m0:0,m1:0})}}
  // ================= back wall: three doorways, fish-scale frieze, and the lunette of five lights
  const Y=-3.75,w0=CX-3.5,w1=CX+3.5,zs=29.89,D3=[[2.73,.95,1.27],[CX,1.14,1.59],[L-2.73,.95,1.27]],px=[3.873,L-3.873];sel(CX,-4,'hero');st(WARM);
  {const n=low?8:18,bot=[[w0,29.58]];for(const[c,r]of D3)bot.push([c-r,29.58],...arc(c,zs,r,PI,0,n),[c+r,29.58]);bot.push([w1,29.58]);
    big(()=>{sheet(W,[...bot,[w1,32.42],[w0,32.42]],[],Y);for(const[a,b]of[[w0,D3[0][0]-.95],[D3[2][0]+.95,w1]])B.panel(W,a,b,G-.2,29.58,0)});
    // raised stone ring of the three arches as one piece, meeting in points over the columns
    const cut=(R,x)=>Math.acos(Math.max(-1,Math.min(1,x/R))),vx=3.79,a0=PI-cut(1.27,2.73-w0),a1=cut(1.27,vx-2.73),b0=PI-cut(1.59,CX-vx),O=[...arc(2.73,zs,1.27,a0,a1,n),...arc(CX,zs,1.59,b0,PI-b0,n+4),...arc(L-2.73,zs,1.27,PI-a1,PI-a0,n)];
    st(sh(WARM,1.05));sheet(W,[...bot.slice(0,-1),[w1,29.58],...O.slice().reverse()],[],Y+.045);for(let i=0;i<O.length-1;i++){const[p,q]=[O[i],O[i+1]];B.q(W,[...p,.045],[...q,.045],[...q,0],[...p,0],[-(q[1]-p[1]),q[0]-p[0],0].map(t=>t/Math.hypot(q[0]-p[0],q[1]-p[1])),'t')}
    if(!low){const E3=[[2.73,1.255,a0,a1],[CX,1.575,b0,PI-b0],[L-2.73,1.255,PI-a1,PI-a0]];for(const[c,R,p,q]of E3)round(W,c,zs,[[R-.05,Y+.045],[R-.03,Y+.065],[R,Y+.065],[R+.01,Y+.045]],n,{t0:q,t1:p});for(const[c,r]of D3)round(W,c,zs,[[r,Y+.045],[r+.01,Y+.065],[r+.05,Y+.065],[r+.06,Y+.045]],n)}
    // fish scales
    if(!low){const pw=.1062,ph=.0985,rows=12,inn=(s,z)=>{for(const[c,,R]of D3)if(z<zs+.3||Math.hypot(s-c,z-zs)<R+.03)return false;return s>w0+.07&&s<w1-.07&&z<31.74};st(sh(WARM,1.04));const X=W;for(let j=0;j<rows;j++){const z=31.77-j*ph;for(let i=0;i<68;i++){const s=w0+(i+(j&1?.5:0))*pw;if(!inn(s,z-.06))continue;let p=null;const c=B.fv(X,s,z-ph*.95,.006,0,-.3,1,s,z,.6);for(let k=0;k<=5;k++){const t=PI*k/5,q=[s+Math.cos(t)*pw*.47,z-ph*.72+Math.sin(t)*ph*.7],i2=B.fv(X,q[0],q[1],.034,Math.cos(t)*.4,Math.sin(t)*.4,.85,q[0],q[1],1),i3=B.fv(X,q[0]+Math.cos(t)*.006,q[1]+Math.sin(t)*.006,0,Math.cos(t),Math.sin(t),.1,q[0],q[1],.45);if(p){B.tri(c,p[0],i2);B.tri(p[0],p[1],i3);B.tri(p[0],i3,i2)}p=[i2,i3]}}}}
    st(WARM);mould(W,w0,w1,[[Y,31.76],[Y+.04,31.78],[Y+.05,31.81],[Y+.02,31.84],[Y+.02,32.1]]);mould(W,w0,w1,[[Y+.02,32.1],[Y+.035,32.11],[Y+.035,32.2],[Y+.05,32.21],[Y+.05,32.3],[Y+.07,32.33],[Y+.08,32.4],[Y+.12,32.5],[Y+.12,32.54],[Y,32.56]]);
    if(!low)for(let i=0;i<82;i++){const s=w0+.04+i*.0845;box(W,s,s+.05,32.4,32.47,Y+.08,Y+.115,'fb')}
    // lunette
    const Wn=[[CX-2.425,.24,.13,33.6],[CX-1.315,.36,.14,34.82],[CX,.49,.15,35.05],[CX+1.315,.36,.14,34.82],[CX+2.425,.24,.13,33.6]],S0=32.62,hole=([c,r,,z],k)=>[[c-r,S0],[c+r,S0],...arc(c,z,r,0,PI,k)],m=low?6:12;st(WARM);
    big(()=>sheet(W,[[w0+.01,32.54],[w1-.01,32.54],...arc(CX,32.82,3.52,0,PI,low?14:28)],Wn.map(w=>hole(w,m)),Y));
    Wn.forEach(([c,r,t,z],i)=>{st(WARM);K.line(W,c-r,c+r,S0,z+r,0,.14,r);round(W,c,z,low?[[r+t-.05,Y],[r+t,Y+.05],[r+t+.03,Y]]:[[r+.03,Y],[r+.045,Y+.02],[r+t-.04,Y+.02],[r+t-.03,Y+.05],[r+t,Y+.055],[r+t+.03,Y]],m,{st:z-32.8});const fr=[158,134,100];glass(B,W,c-r,c+r,S0,z+r,-.14,4,i*31+7,fr,{arch:r});st(fr,MAT.PLAIN);const y=i===2?34.05:33.98,bar=(a,b,p,q)=>box(W,a,b,p,q,Y-.14,Y-.09,'flrtb');
      for(const g of[-1,1])bar(g<0?c-r:c+r-.045,g<0?c-r+.045:c+r,S0,z);bar(c-r,c+r,S0,S0+.06);if(i%4){bar(c-r,c+r,y,y+.085);bar(c-.035,c+.035,S0,y);bar(c-r,c+r,33.35,33.375)}else bar(c-r,c+r,33.35,33.39)});
    // little carved triangles and the boss over them
    for(const e of[-1,1])for(const[p,lf]of[[[[2.52,34.24],[2.045,34.92],[2.045,34.12]],.14],[[[1.05,35.54],[.6,35.69],[.78,35.4]],.08]]){const Q=p.map(a=>[CX+e*a[0],a[1]]),c=[(Q[0][0]+Q[1][0]+Q[2][0])/3,(Q[0][1]+Q[1][1]+Q[2][1])/3];mt(MAT.ASHLAR,sh(WARM,.55));sheet(W,Q,[],Y+.006);st(WARM);for(let i=0;i<3;i++)limb(W,Q[i],Q[(i+1)%3],.02,.02,Y,.035);if(!low)for(let i=0;i<3;i++){const t=Math.atan2(Q[i][1]-c[1],Q[i][0]-c[0]);leaf(W,[c[0]+Math.cos(t)*lf*.5,c[1]+Math.sin(t)*lf*.5],t,lf*.75,Y+.006,.03,3)}}
    // pairs of columns between the doors, panelled reveals, the doors themselves
    for(const s of px){st(sh(WARM,1.12));column(W,s,-3.95,.155,26.84,29.56,.5);box(W,s-.24,s+.24,29.56,29.6,Y-.46,Y+.08,'flrb');box(W,s-.2,s+.2,29.6,29.8,Y-.44,Y+.05,'flr');mould(W,s-.26,s+.26,[[Y+.05,29.78],[Y+.1,29.82],[Y+.1,29.88],[Y+.04,29.9]]);if(!low)for(let i=0;i<9;i++)box(W,s-.25+i*.058,s-.215+i*.058,29.79,29.83,Y+.08,Y+.1,'f')}
    const DD=-4.55;for(const[c,r]of D3){mt(MAT.BRICK,[178,160,130]);B.bake=true;K.line(W,c-r,c+r,G,zs+r,0,Y-DD,r,0);B.bake=false;mt(MAT.PLAIN,[22,24,28]);B.panel(W,c-r-.3,c+r+.3,26.8,29.9,DD-Y);glass(B,W,c-r,c+r,29.9,zs+r,DD-Y,3,(c*7)|0,[22,24,28],{arch:r});
      mt(MAT.PLAIN,[22,24,28]);round(W,c,zs,[[r-.09,DD],[r-.09,DD+.06],[r,DD+.06]],low?8:16);box(W,c-r,c+r,29.84,29.92,DD,DD+.1,'fbt');box(W,c-r,c+r,29.46,29.52,DD,DD+.1,'fbt');
      if(!low){mt(MAT.PLAIN,[112,98,74]);const p=.21,nn=Math.round(2*r/p);for(let i=0;i<nn;i++){const a=c-r+.02+i*(2*r-.04)/nn,b=(u,v,y0,y1)=>box(W,a+u*p,a+v*p,29.55+y0*.26,29.55+y1*.26,DD,DD+.02,'f');b(0,.16,0,1);b(.16,.84,.84,1);b(.7,.86,.3,.84);b(.36,.7,.3,.46);b(.16,1,0,.14)}
        mt(MAT.PLAIN,[30,32,37]);const k=c===CX?4:3,wd=2*r/k;for(let i=0;i<k;i++)for(const[y0,y1]of[[28.6,29.35],[27.5,28.4],[26.95,27.35]]){const a=c-r+i*wd+.1,b=a+wd-.2;box(W,a,b,y0,y0+.03,DD,DD+.03,'ft');box(W,a,b,y1-.03,y1,DD,DD+.03,'fb');box(W,a,a+.03,y0,y1,DD,DD+.03,'fr');box(W,b-.03,b,y0,y1,DD,DD+.03,'fl')}}}
    mt(MAT.YORK,[158,148,130]);big(()=>B.poly([P(XI,.42),P(L-XI,.42),P(L-XI,-1.4),P(w1+.05,-1.4),P(w1+.05,-4.6),P(w0-.05,-4.6),P(w0-.05,-1.4),P(XI,-1.4)],[],G+.03,1,ctx.triF,{F:V}))}
  // ================= gates, posts and tubs
  sel(CX,.5,'hi');gates();
  function gates(){const a=CX-3.0,b=CX+3.0,d=-.5,y=G+.07,T=28.81;mt(MAT.PLAIN,IRON);if(low){B.flag=10;for(const[z,n]of[[d,1],[d-.01,-1]])B.q(F,[a,y,z],[b,y,z],[b,T-.28,z],[a,T-.28,z],[0,0,n]);B.flag=0}
    for(const[u,v,w]of[[T-.05,T,.035],[T-.31,T-.28,.02],[T-.35,T-.33,.015],[y+.03,y+.06,.02],[y+.33,y+.36,.02]])box(F,a,b,u,v,d-w,d+w,low?'ft':'ftb');if(!low){const H=[...[T-.05,T-.31].map(h=>h)];for(const h of H)B.panel(new Frame([P(b,d-.03),P(a,d-.03)]),0,b-a,h,h+.05)}
    const pan=6,w=(b-a)/pan;for(let i=0;i<=pan;i++)box(F,a+i*w-.03,a+i*w+.03,G,T+.01,d-.035,d+.035,'flr');if(low)return;
    const bar=(s,y0,y1,r=.011)=>{B.q(F,[s-r,y0,d+r],[s+r,y0,d+r],[s+r,y1,d+r],[s-r,y1,d+r],[0,0,1]);B.q(F,[s-r,y0,d-r],[s-r,y0,d+r],[s-r,y1,d+r],[s-r,y1,d-r],[-1,0,0],'s');B.q(F,[s+r,y0,d+r],[s+r,y0,d-r],[s+r,y1,d-r],[s+r,y1,d+r],[1,0,0],'s')};
    const ring=(s,z,r,n=12)=>{for(let k=0;k<n;k++){const t=k/n*2*PI,u=(k+1)/n*2*PI,R=r-.022,p=(a,q)=>[s+Math.cos(a)*q,z+Math.sin(a)*q,d+.012];B.q(F,p(t,R),p(t,r),p(u,r),p(u,R),[0,0,1]);B.q(F,p(t,R),p(u,R),[...p(u,R).slice(0,2),d-.012],[...p(t,R).slice(0,2),d-.012],[-Math.cos(t),-Math.sin(t),0],'s')}};
    for(let i=0;i<pan;i++){const s0=a+i*w+.03,m=w-.06;for(let k=0;k<4;k++){ring(s0+(k+.5)*m/4,T-.165,.113);ring(s0+(k+.5)*m/4,y+.195,.12)}for(let k=1;k<8;k++)bar(s0+k*m/8,y+.35,T-.33);for(let k=1;k<4;k++)bar(s0+k*m/4,T-.28,T-.05,.008)}
    for(const e of[-1,1]){const s=e<0?a:b;ring(s-e*-.05+e*.07,T-.12,.06,8);box(F,s-(e<0?.16:0),s+(e>0?.16:0),T-.05,T,d-.03,d+.03,'flrtb')}}
  for(let i=0;i<5;i++){const p=P(2.465+i*1.3715,.884);mt(MAT.PLAIN,[30,33,38]);B.lathe(p[0],p[1],[[.118,G-.1],[.118,27.68],[.125,27.69],[.125,27.72],[.1,27.76],[0,27.775]],low?8:16);ctx.colliders.push([p[0],p[1],.14])}
  // street name plate by the gate
  mt(MAT.PLAIN,[214,218,224]);B.box(TR,TR.S[1]+.32,TR.S[1]+.66,28.16,28.42,.05,.065,'flrt');
  for(const[s,d,sd]of[[.6,1.09,3],[9.74,1.1,8]]){mt(MAT.PLAIN,[33,38,45]);const R=(h,y)=>[P(s-h,d+h*.86),P(s+h,d+h*.86),P(s+h,d-h*.86),P(s-h,d-h*.86)].map(p=>[...p,y]),a=R(.6,G-.03),b=R(.61,27.78);for(let i=0;i<4;i++){const j=(i+1)%4,u=b[i],v=b[j],l=Math.hypot(v[0]-u[0],v[1]-u[1]),n=[(v[1]-u[1])/l,-(v[0]-u[0])/l,-.05],id=[a[i],a[j],v,u].map((p,k)=>B.v(p[0],p[1],p[2],...n,k&1,p[2],1/2048,1/2048,k<2?.7:1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}
    mt(MAT.PLAIN,[52,42,32]);B.poly(b.map(p=>[p[0],p[1]]),[],27.72,1,ctx.triF);const c=P(s,d);mt(MAT.BARK,[92,76,58]);B.lathe(c[0],c[1],[[.045,27.7],[.035,28.2],[.05,28.6]],6);bush(c[0],c[1],29.03,.98,.7,low?130:1500,sd,[62,84,46]);for(const e of[-.3,.3]){const q=P(s+e,d);bush(q[0],q[1],27.86,.4,.18,low?24:150,sd+e*20,[92,112,58])}
    const q=[[-.62,-.53],[.62,-.53],[.62,.53],[-.62,.53]].map(t=>P(s+t[0],d+t[1]));q.forEach((p,i)=>ctx.colliders.push(['w',...p,...q[(i+1)%4]]))}
  // clipped bush: a dark core and a shell of small leaves, placed by the golden angle
  function bush(x,y,z,r,rz,n,sd,c){mt(MAT.PLAIN,sh(c,.42));B.lathe(x,y,[[0,z-rz*.84],[r*.6,z-rz*.66],[r*.88,z-rz*.1],[r*.8,z+rz*.42],[r*.42,z+rz*.78],[0,z+rz*.87]],low?7:10);const h=i=>{const v=Math.sin(i*127.1+sd*311.7)*43758.5453;return v-Math.floor(v)};for(let i=0;i<n;i++){const t=i*2.399963,v0=1-2*(i+.5)/n,v=v0<0?v0*.8:v0,w=Math.sqrt(1-v*v*(v<0?.55:1)),k=.84+.19*h(i),nx=Math.cos(t)*w,ny=Math.sin(t)*w,p=[x+nx*r*k,y+ny*r*k,z+v*rz*k],a=h(i+.3)*6.28,l=(low?2.1:1)*(.07+.04*h(i+.6)),u=[-Math.sin(t)*Math.cos(a)-nx*v*Math.sin(a),Math.cos(t)*Math.cos(a)-ny*v*Math.sin(a),Math.sin(a)*w+.25],q=[u[1]*v-u[2]*ny,u[2]*nx-u[0]*v,u[0]*ny-u[1]*nx],g=.72+.5*h(i+.9);B.c=sh(c,g);const nn=[nx+u[0]*.3,ny+u[1]*.3,v+.25],L2=Math.hypot(...nn)||1,V4=[[-1,0],[0,-.42],[1,0],[0,.42]].map(([e,f])=>B.v(p[0]+u[0]*l*e+q[0]*l*f,p[1]+u[1]*l*e+q[1]*l*f,p[2]+u[2]*l*e+q[2]*l*f,nn[0]/L2,nn[1]/L2,nn[2]/L2,0,0,1/2048,1/2048,.5+.5*(v*.5+.5)));B.tri(V4[0],V4[1],V4[2]);B.tri(V4[0],V4[2],V4[3])}}
  // ================= body of the gatehouse behind the front, and the back land
  body();seymour();
  B.bake=bake0;B.flag=0;
  function body(){const wall=(p,q,h0,h1,c=STOCK,m=MAT.BRICK,k0=0,k1=0)=>{const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;B.sel(mx,my,'hero');const X=K.lit(p,q,h0,h1,k0,k1,1.2);mt(m,c);big(()=>B.panel(X,0,X.L,h0,h1));return X};
    const coping=(X,h)=>{mt(MAT.STUCCO,[186,178,160]);B.mould(X,0,X.L,[[0,h-.02],[.06,h],[.06,h+.1],[-.3,h+.13]])};
    // outline walls: gatehouse high, back land low
    const n=OUT.length,HT=i=>i===8?37.6:i===10?37.6:i===9||i===0||i===19?null:33.9;
    OUT.forEach((p,i)=>{const q=OUT[(i+1)%n],h=HT(i);ctx.colliders.push(['w',...p,...q]);if(h==null||i===1)return;let a=p,b=q;if(i===8)b=P(0,-1.3);if(i===10)a=P(L,-1.3);const X=wall(a,b,24.3,h);coping(X,h);if(i===2&&!low)0});
    // roof of the gatehouse: ridge parallel to the street behind the parapet
    const e0=P(0,-1.5),e1=P(L,-1.5),r0=P(0,-6.2),r1=P(L,-6.2),b0=P(0,-13.4),b1=P(L,-13.4),x0=P(-.0,-19);mt(MAT.SLATE,SL);B.sel(...P(CX,-6),'hero');big(()=>{K.slope([[...e0,38.3],[...e1,38.3],[...r1,40.9],[...r0,40.9]]);K.slope([[...r0,40.9],[...r1,40.9],[...b1,37.1],[...b0,37.1]])});
    for(const[a,b,c]of[[e0,r0,b0],[e1,r1,b1]]){mt(MAT.BRICK,STOCK);const s=a===e0?-1:1,t=F0.tx,u=F0.ty,id=[[...a,37.4],[...c,37],[...c,37.1],[...b,40.95],[...a,38.35]].map(p=>B.v(p[0],p[1],p[2],t*s,u*s,0,Math.hypot(p[0]-a[0],p[1]-a[1]),p[2],1/2048,1/2048));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3]);B.tri(id[0],id[3],id[4])}
    const gw=wall(b1,b0,33,37.1);mt(MAT.LEAD,[120,124,130]);big(()=>{B.panel(new Frame([P(L,-1.55),P(0,-1.55)]),0,L,38.2,41.3,0);B.poly([P(0,.3),P(XI,.3),P(XI,-1.3),P(L-XI,-1.3),P(L-XI,.3),P(L,.3),P(L,-1.55),P(0,-1.55)],[],41.45,1,ctx.triF)});
    // low roofs over the back land
    B.sel(-2735,636,'hero');mt(MAT.ASPHALT,[118,118,116]);big(()=>B.poly([[-2712.9,627.4],[-2720.55,657.17],...OUT.slice(3,9),P(0,-13.4),P(L,-13.4),...OUT.slice(11,19)],[],33.6,1,ctx.triF));
    // sanctuary: a square of 21 m with brick walls, round-headed clerestory lights, a slate pyramid and its glazed lantern
    const c=[-2737.1,641.2],t=[F0.tx,F0.ty],m=[-F0.ty,F0.tx],U=(a,b)=>[c[0]+t[0]*a+m[0]*b,c[1]+t[1]*a+m[1]*b],hs=9.7,Q=[U(-hs,-hs),U(hs,-hs),U(hs,hs),U(-hs,hs)],ev=36.7,ap=45.4;
    for(let i=0;i<4;i++){const X=K.lit(Q[i],Q[(i+1)%4],33.5,ev,1,1,1.2),mid=X.at(X.L/2,0);B.sel(mid[0],mid[1],'hero');const H=[-4.2,-1.4,1.4,4.2].map(x=>[X.L/2+x-.55,X.L/2+x+.55,34.1,35.95,.55]);mt(MAT.BRICK,STOCK);big(()=>K.face(X,0,X.L,33.5,ev,H));H.forEach((h,k)=>{mt(MAT.STUCCO,[186,172,146]);if(!low)round(X,(h[0]+h[1])/2,35.4,[[.55,0],[.56,.05],[.72,.05],[.73,0]],8);K.win(X,...h.slice(0,4),{r:.55,D:.25,t:3,c:STOCK,m:MAT.BRICK,f:[120,116,108]})});mt(MAT.STUCCO,[186,172,146]);B.mould(X,0,X.L,[[0,ev-.35],[.06,ev-.32],[.1,ev-.15],[.28,ev-.05],[.28,ev+.06],[-.2,ev+.1]])}
    const q=1.5,T=U(-q,-q),R=[U(-q,-q),U(q,-q),U(q,q),U(-q,q)],e=[U(-hs-.15,-hs-.15),U(hs+.15,-hs-.15),U(hs+.15,hs+.15),U(-hs-.15,hs+.15)],ht=ap-(ap-ev)*q/hs;mt(MAT.SLATE,SL);big(()=>{for(let i=0;i<4;i++){const j=(i+1)%4;K.slope([[...e[i],ev+.05],[...e[j],ev+.05],[...R[j],ht],[...R[i],ht]])}});
    mt(MAT.LEAD,[134,138,144]);for(let i=0;i<4;i++){const a=e[i],b=R[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l*.13,ny=dx/l*.13;for(const g of[-1,1])K.slope([[a[0],a[1],ev+.14],[b[0],b[1],ht+.1],[b[0]+nx*g,b[1]+ny*g,ht+.02],[a[0]+nx*g,a[1]+ny*g,ev+.05]])}
    for(let i=0;i<4;i++){const X=new Frame([R[i],R[(i+1)%4]],1,1);mt(MAT.LEAD,[134,138,144]);B.mould(X,0,X.L,[[.1,ht-.05],[.12,ht+.12],[0,ht+.14]]);B.panel(X,0,X.L,ht+.1,ht+.3);glass(B,X,.06,X.L-.06,ht+.3,ht+.95,0,1,i+3,[140,142,144]);B.mould(X,0,X.L,[[0,ht+.95],[.1,ht+.97],[.14,ht+1.07],[0,ht+1.1]])}
    mt(MAT.LEAD,[134,138,144]);for(let i=0;i<4;i++)K.slope([[...R[i],ht+1.08],[...R[(i+1)%4],ht+1.08],[...c,ht+1.9]]);B.lathe(c[0],c[1],[[.12,ht+1.8],[.06,ht+2],[.14,ht+2.12],[0,ht+2.3]],8)}
  // ================= 33 Seymour Place: brown-red brick of the 1930s, stone dressings, white sashes
  function seymour(){const X=K.lit(C,E,24.5,44.4,0,0,.7),LL=X.L,J=6.85,x=.15;B.sel(-2706,645,'hero');const WH=[226,226,220],ax=Array.from({length:6},(_,i)=>9.0+3.75*i),MM=(a,b,pr,d=0)=>B.mould(X,a,b,pr.map(p=>[p[0]+d,p[1]]),{m0:0,m1:0});
    const gf=ax.map(c=>[c-1.1,c+1.1,29.1,33.06,1.1]),ff=ax.map(c=>[c-.87,c+.87,34.67,37.62]),tf=ax.flatMap(c=>[[c-1.3,c-.14,39.26,41.6],[c+.14,c+1.3,39.26,41.6]]),svc=[[ax[4]-.95,ax[4]+.95,G2,28.8]];
    const g2=[[1.9,3.72,G2,30.62],[.02,.6,28.28,29.9],[4.98,5.68,28.28,29.9]],f2=[[1.7,3.83,34.75,37.72]],t2=[[1.0,1.95,39.32,41.66],[2.17,3.45,39.32,41.66],[3.67,4.63,39.32,41.66]];
    mt(MAT.BRICK,RED);big(()=>{K.face(X,J,LL,24.5,34.2,[...gf,...svc.map(h=>[...h])].filter(h=>h[4]),0);K.face(X,J,LL,34.2,38.9,ff,0);K.face(X,J,LL,38.9,42.2,tf,0);B.panel(X,J,LL,42.2,42.95,0);K.face(X,0,J,24.5,34.2,g2,x);K.face(X,0,J,34.2,38.9,f2,x);K.face(X,0,J,38.9,42.2,t2,x);B.panel(X,0,J,42.2,44.05,x);B.panel(X,1,4.62,44.05,44.35,x);B.box(X,J-.01,J,24.5,44.05,0,x,'r');B.box(X,-.01,0,24.5,44.05,-.6,x,'l');B.box(X,1,4.62,44.05,44.35,-.3,x,'lrt')});
    // arched windows: two rings of brick stepping back to the sash
    for(const c of ax){mt(MAT.BRICK,sh(RED,.93));K.line(X,c-1.1,c+1.1,29.1,33.06,0,.12,1.1,0);K.face(X,c-1.1,c+1.1,29.1,33.06,[[c-.875,c+.875,29.1,32.835,.875]],-.12);K.line(X,c-.875,c+.875,29.1,32.835,-.12,.13,.875);
      if(!low){mt(MAT.BRICK,sh(RED,1.08));for(const[r,w]of[[1.1,.24]])for(let i=0;i<33;i++){const a=PI*i/33+.012,b=PI*(i+1)/33-.012;B.q(X,[c+Math.cos(a)*r,31.96+Math.sin(a)*r,.008],[c+Math.cos(a)*(r+w),31.96+Math.sin(a)*(r+w),.008],[c+Math.cos(b)*(r+w),31.96+Math.sin(b)*(r+w),.008],[c+Math.cos(b)*r,31.96+Math.sin(b)*r,.008],[0,0,1])}}
      glass(B,X,c-.875,c+.875,29.1,32.835,-.25,4,(c*5)|0,WH,{arch:.875});mt(MAT.PLAIN,WH);const bar=(a,b,y0,y1,p=.02)=>B.box(X,a,b,y0,y1,-.25,-.25+p,low?'f':'flrtb');round(X,c,31.96,[[.79,-.25],[.79,-.2],[.875,-.2]],low?8:16);for(const e of[-1,1])bar(c+(e<0?-.875:.79),c+(e<0?-.79:.875),29.1,31.96,.05);bar(c-.875,c+.875,29.1,29.2,.05);bar(c-.8,c+.8,31.9,31.96,.04);
      for(const k of[-.55,-.18,.18,.55])bar(c+k-.014,c+k+.014,29.2,31.9);for(let i=1;i<5;i++)bar(c-.8,c+.8,29.2+i*.54-.014,29.2+i*.54+.014);if(!low){for(const t of[PI/3,PI*2/3,PI/2])K.limb(X,[c+Math.cos(t)*.38,31.96+Math.sin(t)*.38],[c+Math.cos(t)*.8,31.96+Math.sin(t)*.8],.014,.014,-.27,.03);round(X,c,31.96,[[.36,-.24],[.36,-.225],[.39,-.225],[.39,-.24]],10)}
      st(DRESS,MAT.STUCCO);MM(c-1.25,c+1.25,[[0,28.93],[.1,28.95],[.1,29.07],[-.1,29.11]])}
    const sash=(h,d,ty=0)=>{K.win(X,h[0],h[1],h[2],h[3],{d,D:.12,c:sh(RED,.9),m:MAT.BRICK,f:WH,t:1});if(low)return;mt(MAT.PLAIN,WH);const e=d-.12,ym=h[2]+(h[3]-h[2])*.48;B.box(X,h[0],h[0]+.085,h[2],h[3],e,e+.05,'fr');B.box(X,h[1]-.085,h[1],h[2],h[3],e,e+.05,'fl');B.box(X,h[0],h[1],h[3]-.09,h[3],e,e+.05,'fb');B.box(X,h[0],h[1],h[2],h[2]+.11,e,e+.05,'ft');B.box(X,h[0],h[1],ym-.03,ym+.03,e,e+.035,'ftb')};
    ff.forEach(h=>{sash(h,0);st(DRESS,MAT.STUCCO);MM(h[0]-.07,h[1]+.07,[[0,34.53],[.06,34.55],[.06,34.64],[-.05,34.67]])});tf.forEach(h=>sash(h,0));f2.forEach(h=>{sash(h,x);st(DRESS,MAT.STUCCO);MM(h[0]-.07,h[1]+.07,[[0,34.6],[.06,34.62],[.06,34.71],[-.05,34.75]],x)});t2.forEach(h=>sash(h,x));
    // string, cornice, skirting
    st(DRESS,MAT.STUCCO);const str=[[0,39.0],[.08,39.02],[.08,39.2],[0,39.26]],cor=[[0,42.12],[.05,42.15],[.07,42.27],[.2,42.34],[.2,42.5],[.28,42.56],[.34,42.68],[.34,42.72],[-.1,42.82]];for(const[a,b,d,k]of[[0,J,x,.1],[J,LL,0,0]]){MM(a,b,str.map(p=>[p[0],p[1]+k*.6]),d);big(()=>MM(a,b,cor.map(p=>[p[0],p[1]+k]),d));MM(a,b,[[.04,24.6],[.04,27.0],[0,27.03]],d)}
    // parapet with pierced brick lattice over each bay
    const pan=ax.map(c=>[c-1.35,c+1.35]),y0=43.0,y1=43.82;mt(MAT.BRICK,RED);big(()=>{let s=J;for(const[a,b]of[...pan,[LL,LL]]){B.box(X,s,a,42.95,43.95,-.3,0,'flrt');s=b}B.panel(X,J,LL,y1,43.95,0);B.box(X,J,LL,42.8,y0,-.3,0,'ft');const Y2=new Frame([E,C]);B.panel(Y2,0,LL-J,42.9,y0,.3);B.panel(Y2,0,LL-J,y1,43.95,.3);B.poly([X.at(J,0),X.at(LL,0),X.at(LL,-.3),X.at(J,-.3)].map(p=>[p[0],p[1]]),[],43.95,1,ctx.triF)});
    for(const[a,b]of pan){mt(MAT.PLAIN,[44,33,31]);B.panel(X,a,b,y0,y1,-.2);mt(MAT.BRICK,sh(RED,1.05));const H=y1-y0,nx=low?5:11,w=(b-a)/nx,t=low?.07:.045;for(let i=-Math.ceil(H/w);i<nx+1;i++)for(const e of[1,-1]){let p=[a+i*w,y0],q=[a+i*w+H,y1];if(p[0]<a){p=[a,y0+a-p[0]]}if(q[0]>b){q=[b,y1-(q[0]-b)]}if(q[0]-p[0]<.03)continue;if(e<0){p[0]=a+b-p[0];q[0]=a+b-q[0]}const n=[t*.7071*e,-t*.7071*-1],d=e>0?-.06:-.1;for(const[z,s]of[[d,1],[d-.1,-1]])B.q(X,[p[0]-t*.7,p[1],z],[p[0]+t*.7,p[1],z],[q[0]+t*.7,q[1],z],[q[0]-t*.7,q[1],z],[0,0,s])}}
    // entrance: stone pilasters and entablature, black doors, two small latticed lights over stone aprons
    st(DRESS);const dd=x;for(const e of[0,1]){const a=e?3.74:.98,b=e?4.56:1.86;big(()=>B.box(X,a,b,G2,30.75,dd,dd+.16,'flrt'));MM(a-.04,b+.04,[[.16,G2],[.22,G2],[.22,27.1],[.16,27.16]],dd);MM(a-.03,b+.03,[[.16,30.5],[.2,30.55],[.22,30.68],[.22,30.75],[.1,30.76]],dd);if(!low)for(let i=0;i<5;i++){const u=a+.1+i*(b-a-.2)/5;mt(MAT.ASHLAR,sh(DRESS,.72));B.panel(X,u+.03,u+.1,27.3,30.4,dd+.163);st(DRESS)}}
    big(()=>MM(.9,4.64,[[.1,30.62],[.16,30.75],[.16,31.15],[.2,31.2],[.2,31.5],[.26,31.56],[.42,31.66],[.42,31.8],[.5,31.92],[0,31.98]],dd));K.line(X,...g2[0],dd,.5);mt(MAT.PLAIN,[32,28,26]);B.panel(X,1.9,3.72,G2,30.62,dd-.5);B.box(X,1.9,3.72,29.35,29.45,dd-.5,dd-.42,'fb');glass(B,X,1.98,3.64,29.47,30.54,dd-.46,1,31,[40,36,32]);if(!low){mt(MAT.PLAIN,[58,42,32]);for(let i=0;i<2;i++)for(const[u,v]of[[27.0,27.9],[28.05,29.25]])B.box(X,1.98+i*.84,2.76+i*.84,u,v,dd-.5,dd-.46,'flrtb')}
    for(const h of g2.slice(1)){K.line(X,...h,dd,.15);glass(B,X,...h,dd-.15,3,9,WH);st(DRESS,MAT.STUCCO);MM(Math.max(0,h[0]-.06),h[1]+.06,[[0,28.16],[.07,28.18],[.07,28.28],[0,28.29]],dd);B.box(X,h[0]+.02,h[1]-.02,27.15,28.1,dd,dd+.03,'flrt');if(!low){mt(MAT.PLAIN,WH);const c=(h[0]+h[1])/2,r=(h[1]-h[0])/2-.02;for(let k=0;k<3;k++)round(X,c,h[2]+.27+k*.54,[[r-.035,dd-.12],[r-.03,dd-.1],[r,dd-.1]],14,{t1:2*PI})}}
    // service doors in the fifth bay, rainwater pipe
    mt(MAT.PLAIN,[38,36,36]);B.box(X,...svc[0].slice(0,2),G2,28.75,-.0,.012,'f');if(!low)for(const u of[-.9,.03])B.box(X,ax[4]+u,ax[4]+u+.87,G2+.08,28.68,.012,.03,'flrt');mt(MAT.PLAIN,[44,38,36]);for(const s of[J+.1,LL-.12])B.box(X,s-.05,s+.05,G2,42.1,.02,.12,'flr');
    // roof, back and ends
    const n=[X.nx,X.ny],b0=[C[0]-n[0]*11.6,C[1]-n[1]*11.6],b1=[E[0]-n[0]*10.5,E[1]-n[1]*10.5],ends=[[b0,C],[E,b1],[b1,b0]];for(const[p,q]of ends){const Y=K.lit(p,q,26,43.95,0,0,1.2);mt(MAT.BRICK,p===b1?STOCK:RED);const H=p===b1?[34.7,39.3].flatMap(h=>Array.from({length:7},(_,i)=>[1.65+i*4.1,3.15+i*4.1,h,h+2.2])):[];big(()=>{K.face(Y,0,Y.L,24.5,43.95,H);B.box(Y,0,Y.L,43.0,43.95,-.3,0,'t');B.panel(new Frame([q,p]),0,Y.L,43,43.95,.3)});for(const h of H)K.win(Y,...h,{t:1,D:.1,c:STOCK,m:MAT.BRICK,f:WH,deep:1})}
    mt(MAT.LEAD,[142,142,138]);big(()=>B.poly([C,E,b1,b0],[],43.0,1,ctx.triF));
    // plant room over the stair
    const s0=3.2,s1=8.8,d0=-4,d1=-9.5,R=[[s0,d0],[s0,d1],[s1,d1],[s1,d0]].map(p=>{const q=X.at(...p);return[q[0],q[1]]});for(let i=0;i<4;i++){const Y=K.lit(R[3-i],R[(6-i)%4],43,45.5,0,0,1.5);mt(MAT.BRICK,sh(STOCK,.95));big(()=>B.panel(Y,0,Y.L,43,45.5));mt(MAT.STUCCO,DRESS);B.mould(Y,0,Y.L,[[0,45.4],[.08,45.42],[.08,45.52],[-.2,45.55]])}mt(MAT.LEAD,[142,142,138]);big(()=>B.poly(R,[],45.5,1,ctx.triF))}
}
