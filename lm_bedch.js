// Bedford Chambers (Henry Clutton for the ninth Duke of Bedford, 1877-79), the arcaded block on the north side of the Covent Garden piazza.
// s runs along the piazza front from its west end and up James Street from the corner, d outward from the face of the stone piers, heights above sea level.
// Bay width, levels and setbacks come from six photographs solved together with the map outline and the laser survey.
import{MAT,Frame}from'./builder.js?v=3c857997';
import{glass,sign}from'./facade.js?v=3c857997';
import{kit}from'./lm_mch_kit.js?v=3c857997';
const PI=Math.PI,NUM=175,W=[-77.35,252.67],E=[-47.13,274.22],N=[-58.38,290.83];
const BACK=[[-68.56,283.55],[-65.93,279.44],[-68.53,277.9],[-67.49,276.39],[-77.62,269.02],[-86.05,264.53]];
// bays
const P=4.484,C0=2.268,CK=[...Array(8)].map((_,i)=>C0+P*i),R=1.576,PW=.51,DP=.72,DI=6.2;
// levels: plinth, impost, arch centre, top of arches, string, first brick, cornice, attic, eaves, ridge
const HP=21.85,I0=25.315,I1=25.593,HC=25.69,A1=28.03,H1=28.63,HB=28.97,CP=35.8,M0=36.15,AT=37.05,A2=39.3,EV=40.45,DA=-.2,DB=-.094;
const STN=[228,218,200],STW=[206,196,176],BRK=[166,104,82],GRN=[150,146,140],LEA=[104,110,116],SLT=[66,61,60],IRN=[17,17,18],WHT=[244,243,236],PLA=[234,226,208],POT=[138,122,104],DRK=[34,33,33];
const ANG=[82.7,72.6,60.5,48,35.5,22.2,9.5].map(a=>a*PI/180),CRS=[26.07,26.49,26.87,27.27,27.66,A1],VX=[2.242,1.95,1.72,1.43,1.17];
const poly=()=>[W,E,N,...BACK];
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const F1=()=>new Frame([W,E]),F2=()=>new Frame([E,N]);
// the block is pulled back to the shop wall so that the covered walk stays open
export function plan(ctx){const{D}=ctx,K=kit(ctx,W,0),f=F1(),g=F2(),p=poly();for(const b of D.b)if(b.i===NUM||b.o===NUM){b.hero='bedch';
    const wl=Math.hypot(BACK[5][0]-W[0],BACK[5][1]-W[1]),k=(DI+.3)/wl,a=[W[0]+(BACK[5][0]-W[0])*k,W[1]+(BACK[5][1]-W[1])*k],e=g.at(DI+.02,0);
    for(let i=0;i<b.p.length;i+=2){const x=b.p[i]/100,y=b.p[i+1]/100;for(const[o,q]of[[W,a],[E,e]])if(Math.hypot(x-o[0],y-o[1])<.4){b.p[i]=Math.round(q[0]*100);b.p[i+1]=Math.round(q[1]*100)}}}
  // the ground you can stand on takes in the covered walk, from its blind west end round to the James Street arch
  {const w=D.walk?.[0],q=[];if(w){for(let i=0;i<w.length;i+=2)q.push([w[i]/100,w[i+1]/100]);const on=([x,y])=>{const t=(h)=>[(x-h.ax)*h.tx+(y-h.ay)*h.ty,(x-h.ax)*h.nx+(y-h.ay)*h.ny],[s,d]=t(f),[u,e]=t(g);return s>.7&&s<f.L+.6&&d>-.3&&d<.8||u>-.6&&u<4.7&&e>-.3&&e<.8},k=q.map(on),i=k.indexOf(true),j=k.lastIndexOf(true);
    if(i>0&&k.slice(i,j+1).every(v=>v)){const pt=(h,s,d)=>h.at(s,d).slice(0,2);q.splice(i,j-i+1,pt(f,.66,.35),pt(f,.66,-DI+.35),pt(g,DI-.35,-1.1),pt(g,4.6,-.8),pt(g,4.6,.35));D.walk[0]=q.flatMap(v=>v.map(c=>Math.round(c*100)))}}}
  K.sweep(D,(x,y)=>inP(p,x,y)||[f,g].some(q=>{const u=(x-q.ax)*q.tx+(y-q.ay)*q.ty,d=(x-q.ax)*q.nx+(y-q.ay)*q.ny;return u>-.3&&u<q.L+.5&&d>-7&&d<.55}))}
export function build(ctx){
  const{B,GH}=ctx,low=!!B.low,K=kit(ctx,W,0),F=F1(),J=F2(),L=F.L,LJ=J.L;
  const turn=Math.tan(Math.atan2(F.tx*J.ty-F.ty*J.tx,F.tx*J.tx+F.ty*J.ty)/2);F.k1=J.k0=turn;
  const ix=F.at(0,-DI),iy=F.at(L-DP,-DI),I=new Frame([ix.slice(0,2),iy.slice(0,2)]),rear=[N,...BACK,W],Z=rear.slice(1).map((b,i)=>new Frame([rear[i],b]));
  K.rect(F,20.9,41,.4);K.rect(J,20.9,41,.4);K.rect(I,20.9,28.2,.5);for(const z of Z)K.rect(z,20.9,41,1);
  const mt=(m,c,k=1)=>K.mt(m,c,k),hs=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)},tint=(a,b,w=.1)=>1-w/2+w*hs(Math.round(a*20)/20,Math.round(b*20)/20);
  const at=(f,s,d=0)=>{const p=f.at(s,d);B.sel(p[0],p[1],'hero')},bk=(b,fn)=>K.bake(b,fn),no=(f,fn)=>{const r=f.R;f.R=null;fn();f.R=r};
  const gh=(f,s,d=.3)=>{const p=f.at(s,d);return GH(p[0],p[1])};
  // ------------------------------------------------------------ one dressed stone with its edges sunk to the joint
  const inset=(q,b)=>{const n=q.length,c=[0,0];let A=0;q.forEach((p,i)=>{const r=q[(i+1)%n];A+=p[0]*r[1]-r[0]*p[1]});const g=A>0?1:-1;return q.map((p,i)=>{const a=q[(i+n-1)%n],r=q[(i+1)%n],l1=Math.hypot(p[0]-a[0],p[1]-a[1])||1,l2=Math.hypot(r[0]-p[0],r[1]-p[1])||1,n1=[-(p[1]-a[1])/l1*g,(p[0]-a[0])/l1*g],n2=[-(r[1]-p[1])/l2*g,(r[0]-p[0])/l2*g],k=b/Math.max(.35,1+n1[0]*n2[0]+n1[1]*n2[1]);return[p[0]+(n1[0]+n2[0])*k,p[1]+(n1[1]+n2[1])*k]})};
  // m(a,b,o) puts a point of the stone's own plane, lifted by o, into the frame; n is the normal there; e(x,y) turns an edge direction into the frame
  const dress=(f,q,m,n,e,ao=1,b=.022,t=.034,pl='f')=>{const V=(p,o,nn,a)=>{const v=m(p[0],p[1],o);return B.fv(f,v[0],v[1],v[2],nn[0],nn[1],nn[2],pl==='s'?v[2]:v[0],pl==='t'?v[2]:v[1],a)},r=inset(q,b),k=q.length;
    const face=(u,o,c)=>{const i=u.map((p,j)=>V(p,o,n,Array.isArray(ao)?ao[j]*c:ao*c));for(let j=1;j<k-1;j++)B.tri(i[0],i[j],i[j+1])};
    if(low){const c=B.c;B.c=c.map(v=>v*.62);face(q,-.012,1);B.c=c;face(r,0,1);return}
    face(r,0,1);for(let j=0;j<k;j++){const p=q[j],s=q[(j+1)%k],x=s[0]-p[0],y=s[1]-p[1],l=Math.hypot(x,y);if(l<.01)continue;const c=[(r[j][0]+r[(j+1)%k][0]-p[0]-s[0])/2,(r[j][1]+r[(j+1)%k][1]-p[1]-s[1])/2],h=Math.hypot(...c)||1,d=e(-c[0]/h,-c[1]/h),nn=[0,1,2].map(i=>n[i]*.6+d[i]*.8),w=Array.isArray(ao)?(ao[j]+ao[(j+1)%k])/2:ao,i=[V(p,-t,nn,.5*w),V(s,-t,nn,.5*w),V(r[(j+1)%k],0,nn,.9*w),V(r[j],0,nn,.9*w)];B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])}};
  const stone=(f,q,d=0,ao=1,c=STN)=>{mt(MAT.STUCCO,c,tint(q[0][0],q[0][1]));dress(f,q,(a,b,o)=>[a,b,d+o],[0,0,1],(x,y)=>[x,y,0],ao)};
  const sq=(a,z,y0,y1)=>[[a,y0],[z,y0],[z,y1],[a,y1]];
  const jamb=(f,s,g,y0,y1,d0,d1,ao=[.5,.95,.95,.5])=>{mt(MAT.STUCCO,STN,tint(s+g,y0));dress(f,[[d1,y0],[d0,y0],[d0,y1],[d1,y1]],(a,b,o)=>[s+g*o,b,a],[g,0,0],(x,y)=>[0,y,x],ao,.022,.034,'s')};
  const st=(k=1,c=STN)=>mt(MAT.STUCCO,c,k),pl=(k=1,c=STN)=>mt(MAT.PLAIN,c,k),bx=(f,a,z,y0,y1,d0,d1,w='flrt',ao=1)=>K.bx(f,a,z,y0,y1,d0,d1,w,ao);
  const courses=(f,a,z,y0,y1,n,o={})=>{const h=(y1-y0)/n,d=o.d||0;for(let i=0;i<n;i++){const y=y0+i*h,X=[a];if(o.cut)for(const x of o.cut(i))if(x>a+.12&&x<z-.12)X.push(x);X.push(z);for(let j=0;j<X.length-1;j++)stone(f,sq(X[j],X[j+1],y,y+h),d)}};
  // ------------------------------------------------------------ a stone arch with its voussoirs, the walling either side out to a and z, and its soffit
  const ringP=(c,t)=>[c+Math.cos(t)*R,HC+Math.sin(t)*R];
  const archway=(f,c,a,z,o={})=>{const dp=o.dp||DP;at(f,c);
    for(const g of[1,-1]){const X=x=>c+g*x,lim=g>0?z-c:c-a,cl=x=>Math.min(x,lim),T=[...ANG,-.0616],pt=t=>{const q=ringP(0,t);return[X(q[0]),q[1]]};
      const ext=[[.3,A1],[.733,A1],[1.17,27.66],[1.43,27.27],[1.72,26.87],[1.95,26.49],[2.242,26.07]];
      for(let i=0;i<7;i++){const t0=T[i],t1=T[i+1],e0=ext[i],e1=i<6?ext[i+1]:[2.242,I1],q=[pt(t0)];q.push([X(cl(e0[0])),e0[1]]);if(i===1)q.push([X(1.17),A1]);else if(i>1&&i<6)q.push([X(cl(e1[0])),e0[1]]);if(i<6)q.push([X(cl(e1[0])),e1[1]]);else q.push([X(cl(2.242)),I1],[X(R),I1]);if(i<6)q.push(pt(t1));if(!low){const m=pt((t0+t1)/2);q.push(m)}if(g<0)q.reverse();bk(true,()=>stone(f,q.filter((p,j)=>{const r=q[(j+1)%q.length];return Math.hypot(p[0]-r[0],p[1]-r[1])>.012})))}
      // soffit, one stone deep
      for(let i=0;i<7;i++){const t0=T[i],t1=i<6?T[i+1]:-.0616,m=(t0+t1)/2;for(const[u,v]of low?[[t0,t1]]:[[t0,m],[m,t1]]){const w=(u+v)/2,p=pt(u),q=pt(v),l=Math.hypot(p[0]-q[0],p[1]-q[1]),n=[-g*Math.cos(w),-Math.sin(w),0],e=.014/l,y=low?0:1;mt(MAT.STUCCO,STN,tint(t0+c,g));const A=u===t0?e:0,Zz=v===t1?e:0,I2=(k,d,o)=>[p[0]+(q[0]-p[0])*k+n[0]*o,p[1]+(q[1]-p[1])*k+n[1]*o,d];
          bk(true,()=>B.q(f,I2(A,-.03,0),I2(1-Zz,-.03,0),I2(1-Zz,-dp,0),I2(A,-dp,0),n,'t',[.85,.85,.45,.45]));if(y){mt(MAT.PLAIN,STN,.45);if(A)B.q(f,I2(0,-.03,-.02),I2(A,-.03,0),I2(A,-dp,0),I2(0,-dp,-.02),n,'t',[.6,.6,.3,.3]);if(Zz)B.q(f,I2(1-Zz,-.03,0),I2(1,-.03,-.02),I2(1,-dp,-.02),I2(1-Zz,-dp,0),n,'t',[.6,.6,.3,.3])}}}}
    if(!low){st(.5);for(let i=0;i<28;i++){const u=PI*i/28,v=PI*(i+1)/28,e=(t,k)=>[c+Math.cos(t)*(R+k),HC+Math.sin(t)*(R+k),-dp-.004];B.q(f,e(u,-.012),e(v,-.012),e(v,.1),e(u,.1),[0,0,-1])}for(let i=0;i<14;i++){const u=PI*i/14,v=PI*(i+1)/14,k=1.09,p=ringP(c,u),q=ringP(c,v),e=t=>[c+Math.cos(t)*R*k,HC+Math.sin(t)*R*k];B.q(f,[...p,-.037],[...q,-.037],[...e(v),-.037],[...e(u),-.037],[0,0,1])}}
    // keystone
    {const a0=ANG[0],p=ringP(0,a0),d=.1;st(tint(c,1));const q=[[c-p[0],p[1]-.03],[c+p[0],p[1]-.03],[c+.3,A1+.12],[c-.3,A1+.12]];B.q(f,...q.map(v=>[...v,d]),[0,0,1]);B.q(f,[q[0][0],q[0][1],-dp],[q[0][0],q[0][1],d],[q[1][0],q[1][1],d],[q[1][0],q[1][1],-dp],[0,-1,0],'t',[.5,.8,.8,.5]);for(const[u,v,g]of[[q[0],q[3],-1],[q[1],q[2],1]]){B.q(f,[...u,-.05],[...u,d],[...v,d],[...v,-.05],[g,0,0],'s',[.6,.9,.9,.6]);B.q(f,[...u,-dp],[...u,-.05],[u[0],u[1]+.1,-.05],[u[0],u[1]+.1,-dp],[g,0,0],'s',[.4,.6,.6,.4])}}};
  // walling over and between two arches, from the crown of one pier's stones up to the string
  const spandrel=(f,a,z,l,r)=>{for(let i=1;i<5;i++){const y0=CRS[i],y1=CRS[i+1],x0=l?a+VX[i]-2.242:a,x1=r?z-(VX[i]-2.242):z;const w=x1-x0;if(w<.05)continue;const n=Math.max(1,Math.round(w/.85));for(let j=0;j<n;j++){const sh=(i%2?.0:0);stone(f,sq(x0+w*j/n+sh,x0+w*(j+1)/n+sh,y0,y1))}}};
  const plinth=(f,a,z,o={})=>{mt(MAT.GRANITE,GRN);const y=Math.min(gh(f,a),gh(f,z))-.25,d=.06;bx(f,a-(o.l??.05),z+(o.r??.05),y,HP-.04,-(o.b??DP),d,'flr');B.mould(f,a-(o.l??.05),z+(o.r??.05),[[d,HP-.04],[0,HP]],{m0:0,m1:f===F&&z>L-.01?turn:0})};
  const impost=(f,a,z,o={})=>{st(1.02);const l=o.l??.06,r=o.r??.06;bx(f,a-l,z+r,I0,I1,-(o.b??DP),.07,'flrtb')};
  const pier=(f,a,z,o={})=>{at(f,(a+z)/2);bk(true,()=>{plinth(f,a,z,o);courses(f,a,z,HP,I0,9,{cut:i=>i%2?[(a+z)/2]:[]});if(o.jl!==0)for(let i=0;i<9;i++)jamb(f,a,-1,HP+i*(I0-HP)/9,HP+(i+1)*(I0-HP)/9,-DP,-.034);if(o.jr!==0)for(let i=0;i<9;i++)jamb(f,z,1,HP+i*(I0-HP)/9,HP+(i+1)*(I0-HP)/9,-DP,-.034);impost(f,a,z,o);if(!low){st(.45);bx(f,a+.037,z-.037,HP-.1,I0+.06,-DP+.01,-.037,'flr')}
      st(.95);if(o.bk!==0)B.q(f,[a,20.9,-DP],[z,20.9,-DP],[z,I1+.2,-DP],[a,I1+.2,-DP],[0,0,-1],'f',[1,1,1,1])});
    if(o.col!==0){const p=[f.at(a,.06),f.at(z,.06),f.at(z,-DP),f.at(a,-DP)];p.forEach((v,i)=>{const w=p[(i+1)%4];ctx.colliders.push(['w',v[0],v[1],w[0],w[1]])})}};
  const H={B,ctx,low,K,F,J,I,L,LJ,Z,mt,at,bk,no,gh,stone,sq,jamb,st,pl,bx,courses,archway,spandrel,pier,plinth,impost,tint,dress,hs};
  for(const g of[ground,walk,upper,james,attic,roof,rearWalls])g(H)}
function ground(H){const{F,L,at,bk,stone,sq,st,pier,archway,spandrel,B,jamb}=H;
  const e=CK.map(c=>[c-R,c+R]);pier(F,0,e[0][0],{l:0,jl:0});for(let k=0;k<7;k++)pier(F,e[k][1],e[k+1][0]);pier(F,e[7][1],L-CE,{r:0,jr:0,bk:0,col:0});corner(H,F,L-CE,L,1);
  CK.forEach((c,k)=>archway(F,c,k?c-P/2:0,k<7?c+P/2:c+P/2));
  for(let k=0;k<7;k++){at(F,CK[k]+P/2);spandrel(F,CK[k]+P/2,CK[k]+P/2,1,1)}
  spandrelEnd(H,F,0,CK[0],-1);spandrelEnd(H,F,L-CE,CK[7],1)}
const CE=.67,CJ=.554,CD=-.1; // the corner itself is a strip set back behind the piers either side
function corner(H,f,a,z,g){const{B,bk,stone,sq,st,mt,bx}=H,k=-CD,e=g>0?[a,z-k]:[a+k,z],ys=[...Array(10)].map((_,i)=>HP+i*(I0-HP)/9).concat([I1,...CRS]);H.at(f,(a+z)/2);bk(true,()=>{for(let i=0;i<ys.length-1;i++){if(i===9){st(1.02);B.box(f,...e,I0,I1,CD-.1,CD+.07,'ftb');continue}stone(f,sq(e[0],e[1],ys[i],ys[i+1]),CD)}mt(MAT.GRANITE,GRN);bx(f,g>0?a:a+k-.06,g>0?z-k+.06:z,20.7,HP-.02,CD-.1,CD+.06,'ft');st(.9);const s=g>0?a:z;B.q(f,[s,20.9,CD],[s,20.9,.0],[s,A1,.0],[s,A1,CD],[g,0,0],'s',[.5,.8,.8,.5])})}
// the plain courses between an end arch and the end of the wall
function spandrelEnd(H,f,x,c,g,top=6){const V=[2.242,2.242,1.95,1.72,1.43,1.17],y=[I1,...CRS];H.at(f,x);for(let i=0;i<top;i++){const a=c+g*V[i],w=(x-a)*g;if(w<.05)continue;const n=Math.max(1,Math.round(w/.95));for(let j=0;j<n;j++){const p=a+g*w*j/n,q=a+g*w*(j+1)/n;H.bk(true,()=>H.stone(f,H.sq(Math.min(p,q),Math.max(p,q),y[i],y[i+1])))}}}
// ------------------------------------------------------------ the covered walk: vaults, shop wall, paving
function walk(H){const{B,ctx,low,F,J,I,L,mt,at,bk,st,pl,bx,gh,K,no}=H,CR=27.86,SP=I1+.02,LI=I.L,y0=20.9;
  const mid=-(DP+DI)/2,hw=(DI-DP)/2,rise=CR-SP,n=low?4:8;
  // vault height at a point of a bay: whichever barrel is lower there... the groins fall where the two meet
  const bar=(x,w)=>SP+rise*Math.sqrt(Math.max(0,1-(x/w)**2));
  for(let k=0;k<8;k++){const c=CK[k],a=k?c-P/2:.3,z=k<7?c+P/2:L-DP;at(F,c);
    // four webs; each is a strip of its own barrel cut back along the groins
    bk(true,()=>{mt(MAT.STUCCO,PLA);const webs=[[0,1],[0,-1],[1,1],[1,-1]];for(const[ax,g]of webs)for(let i=0;i<n;i++){const u0=-1+2*i/n,u1=-1+2*(i+1)/n,hx=(z-a)/2,cx=(a+z)/2;
        const Q=(u,v)=>{const h=SP+rise*Math.sqrt(Math.max(0,1-u*u));return ax?[cx+g*v*hx,h,mid+u*hw]:[cx+u*hx,h,mid+g*v*hw]},m=(u0+u1)/2,nh=-Math.sqrt(1-m*m),sd=-m*.9,nn=ax?[0,nh,sd]:[sd,nh,0];
        const A=Q(u0,1),Bq=Q(u1,1),Cc=Q(u1,Math.abs(u1)),D=Q(u0,Math.abs(u0)),W=p=>B.fv(I,p[0],p[1],p[2]+DI,nn[0],nn[1],nn[2],ax?p[2]:p[0],ax?p[0]:p[2],1-.25*(p[1]-SP)/rise),v=[A,Bq,Cc,D].map(W);B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}
      // lunettes over the front arches, seen from inside
      const m=low?6:12;st(.92);for(let i=0;i<m;i++){const t=PI*(m-i)/m,u=PI*(m-i-1)/m,pt=w=>[c+Math.cos(w)*R,HC+Math.sin(w)*R],p=pt(t),q=pt(u);B.q(F,[...p,-DP],[...q,-DP],[q[0],CR+.1,-DP],[p[0],CR+.1,-DP],[0,0,-1],'f',[1,1,.8,.8])}
      B.q(F,[a,I1,-DP],[c-R,I1,-DP],[c-R,CR+.1,-DP],[a,CR+.1,-DP],[0,0,-1],'f',[1,1,.8,.8]);B.q(F,[c+R,I1,-DP],[z,I1,-DP],[z,CR+.1,-DP],[c+R,CR+.1,-DP],[0,0,-1],'f',[1,1,.8,.8]);
      // paving
      B.flag=1;mt(MAT.YORK,[188,182,170]);B.flag=1;const nd=3;for(let i=0;i<2;i++)for(let j=0;j<nd;j++){const s0=(k?a:0)+((k<7?z:L+.0)-(k?a:0))*i/2,s1=(k?a:0)+((k<7?z:L+.0)-(k?a:0))*(i+1)/2,V=(s,t)=>{const d=.1-(DI+.5)*t/nd,p=F.at(s,d),h=GH(ctx,p);return B.v(p[0],p[1],h+.025,0,0,1,p[0],p[1],0,0,1)},v=[V(s0,j),V(s1,j),V(s1,j+1),V(s0,j+1)];B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}B.flag=0});
    // shop wall: the same arch again, plastered, with a moulded edge, and the shopfront behind it
    const w=1.6,sp=HC-.02,m=low?8:16;at(F,c);bk(true,()=>{mt(MAT.STUCCO,PLA);for(const[p,q]of[[a-(k?0:.3),c-w],[c+w,z]]){B.panel(I,p,q,y0,CR+.1)}for(let i=0;i<m;i++){const t=PI*(m-i)/m,u=PI*(m-i-1)/m,pt=(v,r=w)=>[c+Math.cos(v)*r,sp+Math.sin(v)*r],p=pt(t),q=pt(u),v=(t+u)/2;B.q(I,[...p,0],[...q,0],[q[0],CR+.1,0],[p[0],CR+.1,0],[0,0,1]);B.q(I,[...p,0],[...q,0],[...q,-.45],[...p,-.45],[-Math.cos(v),-Math.sin(v),0],'t',[.7,.7,.4,.4]);
        if(!low){const r=w+.2,P2=pt(t,r),Q2=pt(u,r);B.q(I,[...p,.05],[...q,.05],[...Q2,.05],[...P2,.05],[0,0,1]);B.q(I,[...P2,0],[...Q2,0],[...Q2,.05],[...P2,.05],[Math.cos(v),Math.sin(v),0],'t',[.7,.7,1,1]);B.q(I,[...p,0],[...q,0],[...q,.05],[...p,.05],[-Math.cos(v),-Math.sin(v),0],'t')}}
      B.q(I,[c-w,y0,0],[c-w,y0,-.45],[c-w,sp,-.45],[c-w,sp,0],[1,0,0],'s',[.8,.5,.5,.8]);B.q(I,[c+w,y0,0],[c+w,y0,-.45],[c+w,sp,-.45],[c+w,sp,0],[-1,0,0],'s',[.8,.5,.5,.8])});
    mt(MAT.STUCCO,PLA);const g0=GH(ctx,F.at(c,-DI));for(const[p,q]of[[k?a:.0,c-w],[c+w,z]]){bx(I,p,q+(q<c?.05:0),I0+.05,I1,-.45,.09,'flrtb');bx(I,p,q,y0,g0+.42,-.45,.05,'flrt')}
    shop(H,k,c,w,sp,g0)}
  // the walk ends against the house next door with a blind arch; its other end is open to James Street
  const G=new Frame([F.at(.3,-DP).slice(0,2),F.at(.3,-DI).slice(0,2)]),g2=new Frame([G.p[1],G.p[0]]);at(F,1);for(const q of[g2,G]){const nx=q.nx*F.tx+q.ny*F.ty;if(nx<0)continue;q.R=null;bk(true,()=>{mt(MAT.STUCCO,PLA);B.panel(q,0,q.L,y0,CR+.2,0,[.6,.6,.5,.5])});bx(q,.1,q.L-.1,I0+.05,I1,0,.09,'fbt',.6)}
  const q=[F.at(.3,0),F.at(.3,-DI-.2)];ctx.colliders.push(['w',q[0][0],q[0][1],q[1][0],q[1][1]]);
  // inside of the James Street wall over the arch there
  {const c=3.353,m=low?6:12;at(J,c);bk(true,()=>{st(.92);B.q(J,[DP,I1,-DP],[c-R,I1,-DP],[c-R,CR+.1,-DP],[DP,CR+.1,-DP],[0,0,-1],'f',[.5,.5,.4,.4]);B.q(J,[c+R,y0,-DP],[DI+.1,y0,-DP],[DI+.1,CR+.1,-DP],[c+R,CR+.1,-DP],[0,0,-1],'f',[.5,.5,.4,.4]);for(let i=0;i<m;i++){const t=PI*(m-i)/m,u=PI*(m-i-1)/m,pt=w=>[c+Math.cos(w)*R,HC+Math.sin(w)*R],p=pt(t),q=pt(u);B.q(J,[...p,-DP],[...q,-DP],[q[0],CR+.1,-DP],[p[0],CR+.1,-DP],[0,0,-1],'f',[1,1,.8,.8])}})}
  CK.forEach(c=>lamp(H,F,c,-DP,-.68));lamp(H,J,3.353,0,.65)}
const GH=(ctx,p)=>ctx.GH(p[0],p[1]);
const NAMES=['TOM FORD BEAUTY','THE ORDINARY','VYTA'];
function shop(H,k,c,w,sp,g){const{B,ctx,low,I,mt,bx}=H,d=-.42,tr=24.62,apple=k>2,col=apple?[46,47,48]:[[30,30,32],[226,224,218],[46,62,52]][k];
  mt(MAT.PLAIN,[20,20,20]);B.panel(I,c-w-.1,c+w+.1,20.9,sp+w+.1,d-.09);B.q(I,[c-w,g-.2,-.45],[c+w,g-.2,-.45],[c+w,g+.05,-.3],[c-w,g+.05,-.3],[0,.7,.7]);glass(B,I,c-w,c+w,tr+.1,sp+w,d-.02,4,(k*37+9)&255,col,{arch:w});const X=apple?[-w,-.72,.72,w]:[-w,-.6,.6,w];
  for(let i=0;i<3;i++)glass(B,I,c+X[i]+.03,c+X[i+1]-.03,g+(i===1?.05:apple?.12:.5),tr-.02,d-.02,i===1?5:2,(k*53+i*29)&255,col);
  mt(MAT.PLAIN,col);if(!apple)for(const i of[0,2])bx(I,c+X[i],c+X[i+1],g,g+.5,d-.05,d+.05,'ft');bx(I,c-w,c+w,tr-.06,tr+(apple?.1:.42),d-.05,d+.07,'ftb');for(const x of X)bx(I,c+x-.04,c+x+.04,g,tr,d-.03,d+.06,'flr');if(!low&&apple)for(const x of[-.72,.72])bx(I,c+x-.03,c+x+.03,tr,sp+Math.sqrt(w*w-x*x),d-.03,d+.05,'flr');
  if(!apple)sign(B,I,c-.95,c+.95,tr+.06,tr+.36,d+.085,ctx.txt(NAMES[k],'serif'),k===1?[30,30,32]:[236,230,214]);
  else if(k===3||k===5)appleMark(H,I,c,25.55,.27,d+.03,[236,238,240]);
  const q=I.at(c,-.9);if(ctx.glow)ctx.glow.push([q[0],q[1],g+3,.5])}
// the apple: two lobes, a bite out of the right side and the leaf
function appleMark(H,f,c,h,r,d,col){const{B,mt}=H;mt(MAT.PLAIN,col);B.emis=90;const n=H.low?12:26,p=[];for(let i=0;i<n;i++){const t=2*PI*i/n,x=Math.cos(t),y=Math.sin(t);let R0=r*(1-.13*Math.exp(-((t-PI/2)**2)/.05)-.07*Math.exp(-((t-3*PI/2)**2)/.04));R0*=1+.05*Math.abs(Math.cos(t))*(y>0?1:-.4);let X=x*R0*.95,Y=y*R0;const bx=.9*r+.13*r,by=.14*r,D=Math.hypot(X-bx,Y-by);if(D<.42*r){X=bx-Math.sqrt(Math.max(0,(.42*r)**2-(Y-by)**2))}p.push([c+X,h+Y])}
  const z=B.fv(f,c-.1*r,h,d,0,0,1,0,0,1),v=p.map(q=>B.fv(f,q[0],q[1],d,0,0,1,0,0,1));v.forEach((a,i)=>B.tri(z,a,v[(i+1)%n]));const l=[[.02,1.02],[.3,1.12],[.36,1.46],[.08,1.34]].map(q=>B.fv(f,c+q[0]*r,h+q[1]*r,d,0,0,1,0,0,1));B.tri(l[0],l[1],l[2]);B.tri(l[0],l[2],l[3]);B.emis=0}
// a pair of iron girders of dwindling rings, one from each jamb at the impost, meeting at a lantern on the centre line: inside the walk on the piazza side (x<0), out over the pavement in James Street
function lamp(H,f,c,d0,x){const{B,ctx,low,mt,at}=H,y=25.58,ends=[[c-R+.03,d0],[c+R-.03,d0]],p=f.at(c,d0+x),Q=(x<0?H.I:f).R,LR={...Q,x:Q.x+Math.round(Math.max(0,Math.min(1,(x<0?c:c)/Q.L))*(Q.w-1)),w:1};at(f,c);{const r0=f.R;f.R=LR;
    for(const[s,d]of ends){const q=f.at(s,d),g=new Frame([q.slice(0,2),p.slice(0,2)]),l=g.L-.17,_=(g.R=LR),top=u=>y-.1*(u/l)**2,bot=u=>y-.33+.15*(u/l)**.8;mt(MAT.PLAIN,IRN);const n=low?2:5,rail=(h,t)=>{for(let i=0;i<n;i++){const a=l*i/n,b=l*(i+1)/n;for(const e of[1,-1])B.q(g,[a,h(a),.018*e],[b,h(b),.018*e],[b,h(b)+t,.018*e],[a,h(a)+t,.018*e],[0,0,e]);B.q(g,[a,h(a),-.018],[b,h(b),-.018],[b,h(b),.018],[a,h(a),.018],[0,-1,0],'t');if(!low)B.q(g,[a,h(a)+t,-.018],[b,h(b)+t,-.018],[b,h(b)+t,.018],[a,h(a)+t,.018],[0,1,0],'t')}};
      rail(top,.03);rail(bot,.03);B.box(g,0,.05,y-.36,y+.03,-.02,.02,'flr');B.q(g,[0,y-.36,-.02],[.05,y-.36,-.02],[.05,y+.03,-.02],[0,y+.03,-.02],[0,0,-1]);let u=.06;for(let i=0;i<(low?5:12);i++){const r=(top(u+.08)-bot(u+.08)-.03)/2;if(u+2*r>l)break;const X=u+r,o=(top(X)+bot(X)+.03)/2,m=low?6:12,pt=(w,q,e)=>[X+Math.cos(w)*q,o+Math.sin(w)*q,e];for(let j=0;j<m;j++){const t=2*PI*j/m,v=2*PI*(j+1)/m;for(const e of[.014,-.014])B.q(g,pt(t,r,e),pt(v,r,e),pt(v,r*.76,e),pt(t,r*.76,e),[0,0,Math.sign(e)])}u+=2*r+.008}
      // straps across the jamb that hold it
      for(const h of[y-.02,y-.34])B.box(f,Math.min(s,s+(s<c?-.05:.05)),Math.max(s,s+(s<c?-.05:.05)),h,h+.035,Math.min(d0,d0-Math.sign(x)*.3),Math.max(d0,d0-Math.sign(x)*.3),'flrtb')}
    B.lathe(p[0],p[1],[[0,y+.52],[.03,y+.49],[.025,y+.44],[.06,y+.41],[.15,y+.39],[.155,y+.3],[.125,y+.28],[.125,y+.05],[.15,y+.03],[.19,y-.06],[.24,y-.08],[.245,y-.11],[.16,y-.14]],low?8:16,{F:f});B.lathe(p[0],p[1],[[.03,y-.47],[.035,y-.5],[0,y-.53]],6,{F:f});
    mt(MAT.PLAIN,[150,136,108]);B.flag=6;B.emis=40;B.lathe(p[0],p[1],[[.17,y-.14],[.185,y-.24],[.165,y-.34],[.11,y-.43],[0,y-.48]],low?8:14,{F:f});B.flag=0;B.emis=0;if(ctx.glow)ctx.glow.push([p[0],p[1],y-.3,1]);f.R=r0}}
// ------------------------------------------------------------ brick storeys
// white sashes set deep in a stone architrave; t = height of the transom, m = meeting rail
function sash(H,f,c,w,y0,y1,d,o={}){const{B,low,mt,pl}=H,sd=((c*37+y0*11)|0)&255,fw=.055;
  if(low){glass(B,f,c-w,c+w,y0,y1,d,4,sd,WHT);mt(MAT.PLAIN,WHT);const q=(a,z,u,v)=>B.panel(f,a,z,u,v,d+.03);for(const h of[o.t,o.m])if(h)q(c-w,c+w,h-.045,h+.045);q(c-.03,c+.03,y0,y1);q(c-w,c-w+.07,y0,y1);q(c+w-.07,c+w,y0,y1);return}
  glass(B,f,c-w,c+w,y0,y1,d,4,sd,WHT);mt(MAT.PLAIN,WHT);const b=(a,z,u,v,x,e='flrtb')=>B.box(f,a,z,u,v,d,d+x,e);b(c-w,c-w+.12,y0,y1,.1,'fr');b(c+w-.12,c+w,y0,y1,.1,'fl');b(c-w,c+w,y1-.12,y1,.1,'fb');b(c-w,c+w,y0,y0+.13,.1,'ft');for(const h of[o.t,o.m])if(h)b(c-w+.05,c+w-.05,h-.045,h+.045,h===o.t?.11:.07,'ftb');b(c-.036,c+.036,y0+.05,y1-.05,.05,'flr')}
function win(H,f,c,wo,wi,y0,y1,top,o={}){const{B,low,st,bx,mt,K}=H,d=o.d??-.03,dp=o.dp??.46,pb=o.db??DB; // wo, wi: outer and inner half width of the architrave, top: its top
  const p={a:c-wi,z:c+wi,y0,y1};st(1.02);K.rev(f,p,d,dp);
  if(low){B.box(f,c-wo,c-wi,y0,top,pb,d,'fl');B.box(f,c+wi,c+wo,y0,top,pb,d,'fr');B.box(f,c-wi,c+wi,y1,top,pb,d,'f');B.box(f,c-wo,c+wo,top-.01,top,pb,d,'t')}
  else{const a=wo-wi,r=[[0,0],[.14*a,.03],[.5*a,.03],[.58*a,.055],[.9*a,.055],[a,0]]; // moulded ring: flat, step, outer fillet
    for(let i=0;i<r.length-1;i++){const[u,x0]=r[i],[v,x1]=r[i+1],n=Math.hypot(v-u,x1-x0),nd=(v-u)/n,ns=-(x1-x0)/n;if(n<.001)continue;for(const g of[-1,1]){const A=[c+g*(wi+u),y0,d+x0],Bq=[c+g*(wi+u),y1+u,d+x0],C=[c+g*(wi+v),y1+v,d+x1],D=[c+g*(wi+v),y0,d+x1];B.q(f,A,Bq,C,D,[g*ns,0,nd])}B.q(f,[c-wi-u,y1+u,d+x0],[c+wi+u,y1+u,d+x0],[c+wi+v,y1+v,d+x1],[c-wi-v,y1+v,d+x1],[0,ns,nd])}
    for(const g of[-1,1])B.q(f,[c+g*wo,y0,pb-.01],[c+g*wo,y0,d],[c+g*wo,top,d],[c+g*wo,top,pb-.01],[g,0,0],'s',[.7,.9,.9,.7]);B.q(f,[c-wo,top,pb-.01],[c+wo,top,pb-.01],[c+wo,top,d],[c-wo,top,d],[0,1,0],'t')}
  if(o.sill!==0){H.pl(1.02);const s0=o.sb??y0-.18;B.mould(f,c-wo-.06,c+wo+.06,[[pb,s0],[d+.06,s0+.03],[d+.1,y0-.06],[d+.1,y0-.02],[d-.02,y0+.01]],{m0:0,m1:0})}
  sash(H,f,c,wi,y0,y1,d-dp+.02,o)}
function pilaster(H,f,a,z,o={}){const{B,st,bx,bk,stone,sq}=H,n=18,h=(CP-HB)/n;bk(true,()=>{for(let i=0;i<n;i++)stone(f,sq(a,z,HB+i*h,HB+(i+1)*h),o.d||0);st(.9);const d=o.d||0;for(const[s,g]of[[a,-1],[z,1]])if(!(f===H.F&&s>H.L-.01||s<.01))B.q(f,[s,HB,DB-.01],[s,HB,d-.03],[s,CP,d-.03],[s,CP,DB-.01],[g,0,0],'s',[.6,.85,.85,.6]);
    st(1.02);const l=a<.01?0:.05;bx(f,a-l,z+.05,CP,CP+.27,DB,d+.06,'flrb');B.mould(f,a-l,z+.05,[[d+.06,CP+.27],[d+.1,CP+.3],[d+.1,M0]],{m0:0,m1:0});bx(f,a-l,z+.05,H1,HB-.05,DB,d+.07,'flr');B.mould(f,a-l,z+.05,[[d+.07,HB-.05],[d,HB]],{m0:0,m1:0})})}
function storey(H,f,bays,pil,a,z,o={}){const{B,K,mt,st,bk,at,low}=H;
  const ops=bays.flatMap(b=>[{a:b.c-b.w1+.03,z:b.c+b.w1-.03,y0:b.y0??HB,y1:32.21},{a:b.c-b.w2+.03,z:b.c+b.w2-.03,y0:33.46,y1:35.85}]);
  bk(true,()=>{const X=[a,...pil.map(p=>(p[0]+p[1])/2).filter(x=>x>a+1&&x<z-1),z];for(let i=0;i<X.length-1;i++){at(f,(X[i]+X[i+1])/2);mt(MAT.BRICK,BRK);K.wall(f,X[i],X[i+1],HB-.02,M0+.2,DB,ops.filter(p=>p.a>X[i]&&p.z<X[i+1]));st(1);if(!o.nobase)B.panel(f,X[i],X[i+1]+(X[i+1]>f.L-.01?0:0),H1-.1,HB,-.03);B.q(f,[X[i],HB,DB],[X[i+1],HB,DB],[X[i+1],HB,-.03],[X[i],HB,-.03],[0,1,0],'t')}});
  for(const b of bays){at(f,b.c);win(H,f,b.c,b.w1,b.w1-.26,b.y0??28.99,31.98,32.246,{t:31.1,m:29.95,sill:b.sill,sb:28.81});win(H,f,b.c,b.w2,b.w2-.25,33.47,35.63,35.883,{m:34.58,sb:33.281})}
  for(const[p,q]of pil){at(f,(p+q)/2);pilaster(H,f,p,q)}}
function strings(H,f,a,z,o={}){const{B,low,st,bk,at}=H;const X=[];const n=Math.max(1,Math.round((z-a)/9));for(let i=0;i<n;i++)X.push([a+(z-a)*i/n,a+(z-a)*(i+1)/n]);
  for(const[p,q]of X){at(f,(p+q)/2);if(o.str!==0)bk(true,()=>{H.pl(1.0);B.mould(f,p,q,low?[[-.14,A1-.005],[.0,A1],[.3,28.34],[.33,28.47],[-.03,H1]]:[[-.14,A1-.005],[.02,A1],[.05,A1+.03],[.07,28.11],[.12,28.16],[.22,28.22],[.27,28.33],[.33,28.34],[.33,28.45],[.3,28.475],[-.03,H1]])});}}
const COR=.78; // reach of the main cornice
function cornices(H,f,a,z){const{B,low,st,pl,bk,at,bx}=H,n=Math.max(1,Math.round((z-a)/9));
  for(let i=0;i<n;i++){const p=a+(z-a)*i/n,q=a+(z-a)*(i+1)/n;at(f,(p+q)/2);bk(true,()=>{pl(1.0);B.mould(f,p,q,low?[[DB,M0],[.1,36.34],[COR-.06,36.36],[COR,36.66],[DA,AT]]:[[DB,M0],[-.02,M0+.02],[.0,M0+.1],[.07,M0+.16],[.09,36.36],[COR-.06,36.37],[COR-.06,36.5],[COR-.02,36.53],[COR,36.6],[COR,36.66],[DA,AT]])})
    at(f,(p+q)/2);bk(true,()=>{pl(.97);B.mould(f,p,q,low?[[DA,A2],[DA+.04,39.78],[.18,39.98],[.3,40.3],[.06,40.5],[-.1,40.5]]:[[DA,A2],[DA+.05,A2+.03],[DA+.05,39.4],[DA+.02,39.43],[DA+.02,39.74],[DA+.08,39.8],[DA+.08,39.95],[.2,39.97],[.2,40.07],[.25,40.1],[.29,40.2],[.29,40.24]]);if(!low){H.mt(MAT.LEAD,LEA);B.mould(f,p,q,[[.29,40.24],[.24,40.29],[.1,40.33],[.08,40.5],[-.1,40.5]])}})}
  if(low)return;const sp=P/6,m=Math.round((z-a)/sp);for(let i=0;i<m;i++){const s=a+(i+.5)*(z-a)/m;at(f,s);pl(.96);B.box(f,s-.17,s+.17,36.27,36.37,.05,COR-.1,'flrb');B.box(f,s-.06,s+.06,36.22,36.28,COR-.26,COR-.16,'flrb')}
  const k=Math.round((z-a)/.21);for(let i=0;i<k;i++){const s=a+(i+.5)*(z-a)/k;if(i%8===0)at(f,s);pl(.97);B.box(f,s-.06,s+.06,39.81,39.94,DA+.07,DA+.19,'flrb')}}
function upper(H){const{F,L}=H,pil=[[0,C0-P/2+PW],...CK.map(c=>[c+P/2-PW,c+P/2+PW])];strings(H,F,0,L);storey(H,F,CK.map(c=>({c,w1:1.008,w2:.922})),pil,0,L);cornices(H,F,0,L)}
// ------------------------------------------------------------ attic storey
function attic(H){for(const[f,cs]of[[H.F,CK],[H.J,[3.353,7.738,10.733,13.728,17.973]]])atticFront(H,f,cs)}
function atticFront(H,f,cs){const{B,K,low,mt,st,stone,sq,bk,at,bx}=H,d=DA,L=f.L,w=.855,wi=.62,e=1.27,y0=37.42,y1=39.05,S=37.3;
  const X=[0,...cs.slice(1).map((c,i)=>(c+cs[i])/2),L];cs.forEach((c,i)=>{const a=X[i],z=X[i+1],o=Math.min(e,c-a,z-c);at(f,c);bk(true,()=>{st(1.02);K.wall(f,a,z,AT-.05,A2+.02,d-.03,[{a:c-w+.02,z:c+w-.02,y0:S,y1:39.25}])});
    st(1.03);bx(f,a,z,AT-.02,S,d-.03,d+.03,'ft');
    bk(true,()=>{win(H,f,c,w,wi,y0,y1,39.285,{d:d+.02,db:d-.05,dp:.4,m:38.2,sb:S})});
    for(const[p,q]of[[c-o,c-w],[c+w,c+o]])if(q-p>.1)for(let j=0;j<5;j++)stone(f,sq(p,q,S+j*.4,S+(j+1)*.4),d);
    // brick panels in a stone margin
    for(const[p,q]of[[a,c-o],[c+o,z]]){const ce=.3,l=p===a&&i?p:p+(p===a&&f===H.J?ce:.1),r=q===z&&i<cs.length-1?q:q-(q===z&&f===H.F?ce:.1);if(r-l<.2)continue;mt(MAT.BRICK,BRK);B.panel(f,l,r,S+.08,A2-.1,d-.005)}})}
// ------------------------------------------------------------ James Street
function james(H){const{B,ctx,low,J,LJ,K,at,bk,st,pl,bx,mt,stone,sq,courses,pier,archway,impost,plinth,jamb}=H,cA=3.353,cC=17.973,cm=[7.738,10.733,13.728];
  // ground storey
  corner(H,J,0,CJ,-1);pier(J,CJ,cA-R,{l:0,jl:0,bk:0,b:DP});pier(J,cA+R,6,{r:0,jr:0,bk:0});pier(J,15.05,cC-R,{l:0,jl:0,bk:0});pier(J,cC+R,LJ,{r:0,jr:0,bk:0,col:0});
  archway(J,cA,cA-2.242,cA+2.242);archway(J,cC,cC-2.242,LJ);
  spandrelEnd(H,J,CJ,cA,-1);spandrelEnd(H,J,6,cA,1);spandrelEnd(H,J,15.05,cC,-1);
  {const V=[2.242,2.242,1.95,1.72,1.43,1.17],y=[I1,...CRS];for(let i=0;i<6;i++){const a=cC+V[i];if(LJ-a>.05)bk(true,()=>stone(J,sq(a,LJ,y[i],y[i+1])))}}
  // the middle: three doors with consoled hoods, three small windows over them
  const a=6,z=15.05,hw=.56,d0=24.75,w0=26.12,w1=27.68,gs=.44,hc=(I0-HP)/9;bk(true,()=>{for(const[p,q]of[[a,cm[0]-hw],[cm[0]+hw,cm[1]-hw],[cm[1]+hw,cm[2]-hw],[cm[2]+hw,z]])plinth(J,p,q,{l:0,r:0,b:.35});
    st(.75);K.wall(J,a,z,20.9,A1,-.04,cm.flatMap(c=>[{a:c-hw,z:c+hw,y0:20.9,y1:d0+.1},{a:c-hw,z:c+hw,y0:w0-.02,y1:w1+.02}]));const ys=[...Array(10)].map((_,i)=>HP+i*hc).concat([I1,...CRS]);for(let i=0;i<ys.length-1;i++){const y=ys[i],h=ys[i+1];if(h-y<.02)continue;const up=y>w0-.3,xs=[a];for(const c of cm){const b=up?hw+.2:hw+(i%2?gs:.26);xs.push(c-b,c+b)}xs.push(z);for(let k=0;k<xs.length;k+=2){const p=xs[k],q=xs[k+1];if(i===9){stone(J,sq(p,q,y,h));continue}const n=q-p>1.15?2:1,sh=(i%2?.12:-.12)*(q-p)*(n>1);for(let j=0;j<n;j++)stone(J,sq(j?(p+q)/2+sh:p,j<n-1?(p+q)/2+sh:q,y,h))}}
    for(const c of cm){at(J,c);// Gibbs blocks
      for(let i=0;i<8;i++){const b=i%2?gs:.26,y=HP+i*hc,y2=Math.min(HP+(i+1)*hc,d0+.16);if(y2-y<.05)continue;for(const g of[-1,1])stone(J,sq(Math.min(c+g*hw,c+g*(hw+b)),Math.max(c+g*hw,c+g*(hw+b)),y,y2),i%2?.06:.02)}
      st(1);B.panel(J,c-hw-.45,c+hw+.45,d0+.1,w0-.1,.0);K.rev(J,{a:c-hw,z:c+hw,y0:gh0(H,J,c),y1:d0},.02,.4,0);
      // small window above
      B.panel(J,c-hw-.21,c+hw+.21,w1,A1,0);B.panel(J,c-hw-.21,c-hw,w0-.12,w1,0);B.panel(J,c+hw,c+hw+.21,w0-.12,w1,0);K.rev(J,{a:c-hw,z:c+hw,y0:w0,y1:w1},0,.32)}});
  for(const c of cm){at(J,c);const g=gh0(H,J,c);st(1.03);stone(J,[[c-.14,d0-.02],[c+.14,d0-.02],[c+.2,d0+.52],[c-.2,d0+.52]],.14);for(const q of[-1,1])stone(J,q>0?[[c+.16,d0],[c+hw+.05,d0],[c+hw+.1,d0+.5],[c+.22,d0+.5]]:[[c-hw-.05,d0],[c-.16,d0],[c-.22,d0+.5],[c-hw-.1,d0+.5]],.05);
    st(1.03);bk(true,()=>B.mould(J,c-hw-.42,c+hw+.42,[[.0,d0+.52],[.08,d0+.55],[.12,d0+.66],[.36,d0+.7],[.38,d0+.82],[.42,d0+.88],[0,d0+.98]],{m0:0,m1:0}));
    for(const q of[-1,1])bracket(H,J,c+q*(hw+.24),.2,d0-.02,d0+.68,0,.3);
    mt(MAT.PLAIN,[20,20,20]);B.panel(J,c-hw-.05,c+hw+.05,20.9,d0+.05,-.39);bx(J,c-hw,c+hw,20.9,g+.06,-.4,-.3,'ft');glass(B,J,c-hw,c+hw,g+2.55,d0,-.36,4,(c*31|0)&255,DRK);glass(B,J,c-hw,c+hw,g+.05,g+2.5,-.36,5,(c*17|0)&255,DRK);mt(MAT.PLAIN,DRK);bx(J,c-hw,c+hw,g+2.45,g+2.58,-.38,-.28,'ftb');
    st(1.03);for(const[p,q,u,v]of[[c-hw-.17,c-hw,w0,w1+.17],[c+hw,c+hw+.17,w0,w1+.17],[c-hw,c+hw,w1,w1+.17]])bx(J,p,q,u,v,0,.05,'flrtb');bk(true,()=>{B.mould(J,c-hw-.27,c+hw+.27,[[.0,w1+.17],[.07,w1+.2],[.2,w1+.25],[.22,w1+.32],[0,w1+.36]],{m0:0,m1:0});B.mould(J,c-hw-.25,c+hw+.25,[[0,w0-.16],[.1,w0-.13],[.12,w0-.03],[0,w0]],{m0:0,m1:0})});sash(H,J,c,hw,w0,w1,-.3,{m:26.9})}
  {const c=7.738,q=ctx.txt('connie and vi','serif');sign(B,J,c-.5,c+.5,24.45,24.68,-.33,q,[236,230,214])}
  // the other arch: a window of iron over its shopfront
  {const c=cC,sp=HC,g=gh0(H,J,c);at(J,c);bk(true,()=>{mt(MAT.PLAIN,[70,66,60]);B.panel(J,c-R,c+R,g-.2,g+.1,-DP+.05)});mt(MAT.PLAIN,[20,20,20]);B.panel(J,c-R-.1,c+R+.1,20.9,sp+R+.1,-DP-.05);glass(B,J,c-R,c+R,I1,sp+R,-DP+.02,4,77,DRK,{arch:R});for(const[p,q,t]of[[-R,-.55,2],[-.55,.55,5],[.55,R,2]])glass(B,J,c+p+.03,c+q-.03,g+(t===5?.05:.45),I0,-DP+.02,t,(90+p*20)|0,DRK);mt(MAT.PLAIN,DRK);bx(J,c-R,c+R,I0-.02,I1+.04,-DP,-DP+.16,'ftb');for(const x of[-R+.03,-.55,.55,R-.03])bx(J,c+x-.05,c+x+.05,g,I0,-DP,-DP+.1,'flr');for(const s of[-1,1])bx(J,c+s*(R+.55)/2-(R-.55)/2,c+s*(R+.55)/2+(R-.55)/2,g,g+.45,-DP,-DP+.06,'ft');
    H.no(J,()=>{mt(MAT.PLAIN,IRN);const n=low?7:13,o=I1+.05,d=-DP+.12;for(let i=1;i<n;i++){const t=PI*i/n,b=(r,w)=>[c+Math.cos(t)*r-Math.sin(t)*w,o+Math.sin(t)*r+Math.cos(t)*w,d];B.q(J,b(.42,-.018),b(R,-.018),b(R,.018),b(.42,.018),[0,0,1])}for(const r of low?[.42]:[.42,.98])for(let i=0;i<12;i++){const t=PI*i/12,u=PI*(i+1)/12,b=(v,q)=>[c+Math.cos(v)*q,o+Math.sin(v)*q,d+.01];B.q(J,b(t,r-.03),b(u,r-.03),b(u,r+.03),b(t,r+.03),[0,0,1])}});const v=[J.at(c-R,-.5),J.at(c+R,-.5)];ctx.colliders.push(['w',v[0][0],v[0][1],v[1][0],v[1][1]])}
  // storeys above
  const pil=[[.554,1.57],[4.983,6],[15.05,16.05],[19.06,LJ]],ba=[[cA,1.008,.922],...cm.map(c=>[c,.935,.912]),[cC,1.008,.922]].map(([c,w1,w2],i)=>({c,w1,w2,sill:i>0&&i<4?0:1}));
  strings(H,J,0,6.1);strings(H,J,15.0,LJ);storey(H,J,ba,pil,0,LJ);cornices(H,J,0,LJ);
  balcony(H,J,6.1,15.0);
  // signs
  {at(J,7.3);H.no(J,()=>{const s=5.62;mt(MAT.PLAIN,IRN);B.box(J,s-.05,s+.05,24.98,25.25,0,.02,'flrtb');for(const q of[.35,.85])B.box(J,s-.006,s+.006,24.95,25.1,q,q+.012,'flr');B.box(J,s-.02,s+.02,25.1,25.15,0,1.05,'flrtb');const p=J.at(s-.05,.25),q=J.at(s-.05,.95),f=new Frame([q.slice(0,2),p.slice(0,2)]),o=f.nx*J.tx+f.ny*J.ty>0?f:new Frame([p.slice(0,2),q.slice(0,2)]);const p2=J.at(s+.05,.25),q2=J.at(s+.05,.95),g=[new Frame([p2.slice(0,2),q2.slice(0,2)]),new Frame([q.slice(0,2),p.slice(0,2)])];for(const h of g){mt(MAT.PLAIN,[14,14,15]);B.box(h,0,.7,24.24,24.95,-.1,0,'ftb');for(const e of[0])B.box(h,0,.7,24.24,24.95,-.1,0,'lr');appleMark(H,h,.35,24.57,.19,.012,[240,241,242])}})}
  const pla=(f,s0,s1,h0,h1,T,top)=>{at(f,(s0+s1)/2);pl(1,[238,238,232]);bx(f,s0,s1,h0,h1,0,.03,'flrtb');if(top){mt(MAT.PLAIN,[28,34,66]);B.panel(f,s0+.01,s1-.01,h0+(h1-h0)*.83,h1-.01,.032)}for(const[t,u,v,c,x,z]of T)sign(B,f,s0+x,s1-z,h0+(h1-h0)*u,h0+(h1-h0)*v,.036,ctx.txt(t,'heavy'),c)};
  const BL=[30,30,32],RE=[176,36,44];pla(J,.98,1.68,25.78,26.36,[['JAMES',.66,.96,BL,.08,.3],['STREET',.32,.62,BL,.08,.24],['WC2',.32,.62,RE,.5,.05],['CITY OF WESTMINSTER',.07,.2,RE,.09,.09]]);
  pla(H.F,H.L-1.5,H.L-.78,29.2,29.9,[['THEATRELAND',.84,.97,[240,240,236],.1,.12],['COVENT',.52,.8,BL,.06,.24],['GARDEN',.22,.5,BL,.06,.24],['WC2',.22,.5,RE,.5,.05],['CITY OF WESTMINSTER',.05,.15,RE,.09,.15]],1);
  // rain pipes: the corner's thin one, and the black stack at the west end
  {mt(MAT.PLAIN,IRN);const p=J.at(.52,-.03);at(J,.5);B.lathe(p[0],p[1],[[.02,21.1],[.02,I0-.02]],6);const q=H.F.at(.06,.09);at(H.F,0);B.lathe(q[0],q[1],[[.065,21.5],[.065,A1]],8);const w=H.F.at(.06,.02);B.lathe(w[0],w[1],[[.065,HB],[.065,M0]],8);if(!low)for(let h=22.6;h<36;h+=1.8)if(h<A1-.2||h>HB)B.lathe(q[0],q[1],[[.065,h],[.085,h],[.085,h+.08],[.065,h+.08]],8)}}
const gh0=(H,f,s)=>{const p=f.at(s,.1);return H.ctx.GH(p[0],p[1])};
function bracket(H,f,c,w,y0,y1,d,x){const{B,low}=H,h=y1-y0,p=(low?[[0,0],[.4,.25],[1,.85],[1,1]]:[[0,0],[.2,.02],[.34,.12],[.36,.24],[.28,.36],[.36,.5],[.66,.62],[.92,.74],[1,.86],[1,1]]).map(q=>[d+q[0]*x,y0+q[1]*h]);B.mould(f,c-w/2,c+w/2,p,{m0:0,m1:0})}
function balcony(H,f,a,z){const{B,low,st,pl,bx,bk,at}=H,x=.92,y=28.95,rt=29.92;at(f,(a+z)/2);bk(true,()=>{pl(1);for(const[p,q]of[[a,(a+z)/2],[(a+z)/2,z]])B.mould(f,p,q,[[-.14,A1-.005],[.02,A1],[.1,A1+.05],[.16,28.2],[x-.16,28.5],[x-.06,28.55],[x-.04,28.68],[x,28.72],[x,y-.03],[x-.03,y],[0,y]],{m0:0,m1:0})});
  for(const c of[6.42,9.235,12.23,14.72]){st(1.03);bk(true,()=>B.mould(f,c-.21,c+.21,(low?[[0,27.5],[.2,27.62],[.24,27.85],[.74,28.0],[.8,28.46]]:[[0,27.5],[.09,27.48],[.17,27.55],[.18,27.66],[.13,27.76],[.2,27.84],[.38,27.88],[.56,27.88],[.68,27.84],[.78,27.9],[.82,28.0],[.82,28.16],[.78,28.24],[.84,28.3],[.84,28.47]]),{m0:0,m1:0}));}
  // balustrade in three lengths between pedestals
  const d1=x-.08,d0=d1-.24,ped=[a+.24,9.235,12.23,z-.24],m=(d0+d1)/2;st(1.02);bk(true,()=>{bx(f,a+.02,z-.02,y,y+.16,d0-.02,d1+.02,'flrt');B.q(f,[a,y,d0-.02],[z,y,d0-.02],[z,y+.16,d0-.02],[a,y+.16,d0-.02],[0,0,-1]);bx(f,a+.02,z-.02,rt-.16,rt,d0-.04,d1+.04,'flrtb');B.q(f,[a,rt-.16,d0-.04],[z,rt-.16,d0-.04],[z,rt,d0-.04],[a,rt,d0-.04],[0,0,-1]);for(const c of ped){bx(f,c-.22,c+.22,y,rt+.05,d0-.05,d1+.05,'flrt');B.q(f,[c-.22,y,d0-.05],[c+.22,y,d0-.05],[c+.22,rt+.05,d0-.05],[c-.22,rt+.05,d0-.05],[0,0,-1])}
    for(const[s,g]of[[a+.02,1],[z-.02,-1]]){bx(f,Math.min(s,s+g*.24),Math.max(s,s+g*.24),y,y+.16,0,d0,'lrt');bx(f,Math.min(s,s+g*.24),Math.max(s,s+g*.24),rt-.16,rt,0,d0,'lrtb')}});
  const bl=(s,d)=>{const p=f.at(s,d);B.lathe(p[0],p[1],low?[[.08,y+.16],[.1,y+.35],[.05,rt-.16]]:[[.085,y+.16],[.085,y+.2],[.05,y+.23],[.09,y+.33],[.095,y+.4],[.055,y+.56],[.045,rt-.24],[.08,rt-.2],[.08,rt-.16]],low?6:8,{F:f,s})};st(1);
  for(let i=0;i<3;i++){const p=ped[i]+.22,q=ped[i+1]-.22,n=low?5:Math.round((q-p)/.25);for(let k=0;k<n;k++)bl(p+(k+.5)*(q-p)/n,m)}for(const s of[a+.14,z-.14])for(const d of low?[.35]:[.14,.38,.6])bl(s,d)}
// ------------------------------------------------------------ roof
const ED=-1,EH=40.66,RH=44.25,RD=6.05,RJ=7.18,BE=-11.1,BJ=-12.3,GF=(RH-EH)/(RD+ED),GJ=(RH-EH)/(RJ+ED);
function roof(H){const{B,ctx,low,F,J,L,LJ,mt,st,pl,bk,at,bx,no}=H,lp=(s,d)=>F.at(s,d).slice(0,2),jp=(s,d)=>J.at(s,d).slice(0,2);
  const V=(p,h,n,u,v,ao=1)=>B.v(p[0],p[1],h,n[0],n[1],n[2],u,v,1/2048,1/2048,ao),face=(Q,n,uv)=>{const i=Q.map((q,k)=>V(q[0],q[1],n,uv[k][0],uv[k][1]));B.tri(i[0],i[1],i[2]);if(i[3]!=null)B.tri(i[0],i[2],i[3])};
  const nrm=(f,run)=>{const r=RH-EH,l=Math.hypot(run,r);return[f.nx*r/l,f.ny*r/l,Math.abs(run)/l]},bn=(f,run)=>{const n=nrm(f,run);return[-n[0],-n[1],n[2]]};
  const cut=(s,d)=>{const a=F.at(s,d),x=(a[0]-E[0])*J.tx+(a[1]-E[1])*J.ty,y=(a[0]-E[0])*J.nx+(a[1]-E[1])*J.ny;return[x,y]};
  const X=lp(L-RJ,-RD),C=lp(L+ED,ED),Y=lp(L+BJ,BE),l=Math.hypot(RD+ED,RH-EH),lj=Math.hypot(RJ+ED,RH-EH);at(F,L/2,-4);
  bk(true,()=>{mt(MAT.SLATE,SLT);const Lr=L-RJ;face([[lp(0,ED),EH],[C,EH],[X,RH],[lp(0,-RD),RH]],nrm(F,RD+ED),[[0,0],[L+ED,0],[Lr,l],[0,l]]);face([[C,EH],[jp(LJ,ED),EH],[jp(LJ,-RJ),RH],[X,RH]],nrm(J,RJ+ED),[[1,0],[LJ,0],[LJ,lj],[RD,lj]]);
    face([[lp(0,BE),EH],[Y,EH],[X,RH],[lp(0,-RD),RH]],bn(F,RD+BE),[[0,0],[L+BJ,0],[Lr,l],[0,l]]);face([[Y,EH],[jp(LJ,BJ),EH],[jp(LJ,-RJ),RH],[X,RH]],bn(J,RJ+BJ),[[-BE,0],[LJ,0],[LJ,lj],[RD,lj]]);
    mt(MAT.LEAD,LEA);for(const[f,a,z]of[[F,0,L+ED],[J,-ED,LJ]])no(f,()=>B.panel(f,a,z,EH-.2,EH+.01,ED));B.poly([lp(0,.05),lp(L-.0,.05),jp(LJ,-.0),...BACK],[],EH-.16,1,ctx.triF);
    mt(MAT.BRICK,BRK,.9);face([[lp(0,ED),EH-.3],[lp(0,-RD),RH+.14],[lp(0,BE),EH-.3]],[-F.tx,-F.ty,0],[[0,EH],[RD,RH],[2*RD,EH]]);face([[jp(LJ,ED),EH-.3],[jp(LJ,-RJ),RH+.14],[jp(LJ,BJ),EH-.3]],[J.tx,J.ty,0],[[0,EH],[RD,RH],[2*RD,EH]])});
  // lead rolls on ridges and hip
  const roll=(a,ha,b,hb,w=.13)=>{const f=new Frame([a,b]),q=f.L;mt(MAT.LEAD,LEA,1.08);B.q(f,[0,ha-.06,w],[q,hb-.06,w],[q,hb+.09,0],[0,ha+.09,0],[0,.6,.8],'t');B.q(f,[0,ha-.06,-w],[q,hb-.06,-w],[q,hb+.09,0],[0,ha+.09,0],[0,.6,-.8],'t')};
  roll(lp(0,-RD),RH,X,RH);roll(X,RH,jp(LJ,-RJ),RH);roll(C,EH,X,RH);mt(MAT.LEAD,LEA);B.lathe(X[0],X[1],[[.15,RH],[.17,RH+.12],[.09,RH+.2],[.06,RH+.5],[.15,RH+.58],[.13,RH+.68],[0,RH+.74]],low?6:10);
  CK.forEach((c,k)=>dormer(H,c));
  // chimneys: stone-quoined ends, brick long sides, heavy caps and a row of squat pots
  const stack=(f,g,s,d0,d1,w,top,n,o={})=>{at(f,s,-2);H.no(f,()=>{const y0=o.y0??EH+(-d0+ED)*g-.5,box4=(a,z,u,v,p,q,t)=>{B.box(f,a,z,u,v,q,p,t);const G=new Frame([f.at(z,q).slice(0,2),f.at(a,q).slice(0,2)]);B.panel(G,0,z-a,u,v,0)},yb=(o.y0??EH+(-d0+ED)*g-.5)+.92;
      bk(true,()=>{mt(MAT.BRICK,BRK,.95);box4(s-w,s+w,y0,top-.55,d0,d1,'flr')});st(1);for(const[p,q]of[[d0+.015,d0-.22],[d1+.22,d1-.015]]){st(.5);box4(s-w-.015,s+w+.015,yb,top-.6,p,q,'flr')}st(.84);for(const[p,q]of[[d0+.07,d0-.36],[d1+.36,d1-.07]])box4(s-w-.07,s+w+.07,y0,yb,p,q,'flrt');
      if(!low){const m=Math.max(1,Math.round((top-.6-yb)/.37)),h=(top-.6-yb)/m;for(let i=0;i<m;i++){const y=yb+i*h,t=i%2?.34:.24;for(const[p,q]of[[d0+.03,d0-t],[d1+t,d1-.03]]){st(.84*H.tint(s+i,y));box4(s-w-.03,s+w+.03,y+.014,y+h-.014,p,q,'flr')}}}else for(const[p,q]of[[d0+.03,d0-.3],[d1+.3,d1-.03]])box4(s-w-.03,s+w+.03,yb,top-.6,p,q,'flr');
      bk(true,()=>{for(const[u,v,x,k]of[[top-.62,top-.5,.1,.84],[top-.5,top-.2,.02,.84],[top-.2,top-.1,.1,.66],[top-.1,top,.17,.38]]){st(k);box4(s-w-x,s+w+x,u,v,d0+x,d1-x,'flrtb')}});
      mt(MAT.STUCCO,POT);const r=o.r||.25;for(let i=0;i<n;i++){const p=f.at(s,d0-.3+(d1-d0+.6)*(n>1?i/(n-1):.5)),h=o.pot||.56;B.lathe(p[0],p[1],low?[[r,top],[r*.75,top+h*.7],[0,top+h]]:[[r,top],[r*1.02,top+.06],[r*.9,top+h*.45],[r*.72,top+h*.78],[r*.4,top+h*.96],[0,top+h]],low?6:10)}})};
  for(const k of[0,2,4,6])stack(F,GF,CK[k]+P/2,-2.6,-4.7,.37,44.88,3);stack(F,GF,-.25,-2.6,-4.7,.37,45.6,3);
  for(const k of[0,2,4])stack(F,GF,CK[k]+P/2-.9,-8,-10.1,.33,44.25,2,{y0:41.5,r:.18});
  stack(J,GJ,7.0,-2.6,-4.8,.42,45.0,4,{pot:.55,r:.19});stack(J,GJ,14.4,-2.6,-4.8,.42,45.0,4,{pot:.5,r:.17})}
// oval window in a scrolled stone frame under a lead hood
function dormer(H,c){const{B,low,F,mt,st,bk,at}=H,g=GF,d=-1.2,y=41.78,rx=.47,ry=.68,n=low?8:20,hy=41.95,hr=.8,yb=40.95;at(F,c,-1);H.no(F,()=>{
    const inn=t=>[c+Math.cos(t)*rx,y+Math.sin(t)*ry],out=t=>{const x=Math.cos(t),z=Math.sin(t);if(z>=.05){const b=(y-hy)*z,q=-b+Math.sqrt(b*b-(y-hy)**2+(hr-.1)**2);return[c+x*q,y+z*q]}const w=.74+.14*Math.min(1,-z*1.6),r=Math.min(w/Math.max(1e-3,Math.abs(x)),(y-yb)/Math.max(1e-3,-z));return[c+x*r,y+z*r]};
    const T=[...Array(n+1)].map((_,i)=>2*PI*i/n);bk(true,()=>{for(let i=0;i<n;i++){const a=T[i],b=T[i+1],p=inn(a),q=inn(b),P2=out(a),Q=out(b),m=(a+b)/2;st(.88);B.q(F,[...p,d],[...q,d],[...Q,d],[...P2,d],[0,0,1]);st(.9);B.q(F,[...p,d+.05],[...q,d+.05],[...q,d-.16],[...p,d-.16],[-Math.cos(m),-Math.sin(m),0],'t',[.9,.9,.5,.5]);
        if(!low){const k=1.24,R1=t=>[c+Math.cos(t)*rx*k,y+Math.sin(t)*ry*k],u=R1(a),v=R1(b);st(1.05);B.q(F,[...p,d+.05],[...q,d+.05],[...v,d+.06],[...u,d+.06],[0,0,1]);B.q(F,[...u,d],[...v,d],[...v,d+.06],[...u,d+.06],[Math.cos(m),Math.sin(m),0],'t')}}
      // cheeks and hood
      mt(MAT.LEAD,LEA,1.1);const dz=h=>-(h-EH)/g+ED;for(const s of[-1,1])B.q(F,[c+s*.74,yb,d],[c+s*.74,hy,d],[c+s*.74,hy,dz(hy)-.1],[c+s*.74,yb,dz(yb)-.1],[s,0,0],'s');const m=low?5:10;for(let i=0;i<m;i++){const a=PI*i/m,b=PI*(i+1)/m,w=(a+b)/2,pt=(t,r)=>[c+Math.cos(t)*r,hy+Math.sin(t)*r],p=pt(a,hr),q=pt(b,hr),u=pt(a,hr-.13),v=pt(b,hr-.13);B.q(F,[...p,d+.16],[...q,d+.16],[...q,dz(q[1])-.1],[...p,dz(p[1])-.1],[Math.cos(w),Math.sin(w),0],'t');B.q(F,[...u,d+.16],[...v,d+.16],[...q,d+.16],[...p,d+.16],[0,0,1]);B.q(F,[...u,d-.01],[...v,d-.01],[...v,d+.16],[...u,d+.16],[-Math.cos(w),-Math.sin(w),0],'t',[.4,.4,.7,.7])}
      st(1);for(const s of[-1,1]){const p=F.at(c+s*.83,d+.05);}B.box(F,c-.92,c+.92,40.48,yb-.1,d-.2,d+.26,'flrt');B.panel(F,c-.74,c+.74,yb-.02,y-ry,d-.004);B.box(F,c-.96,c+.96,yb-.1,yb,d-.05,d+.13,'flrtb');for(const s of[-1,1])B.box(F,c+s*.84-.1,c+s*.84+.1,hy-.12,hy+.06,d-.1,d+.16,'flrtb')});
    if(!low)for(const s of[-1,1]){st(1.02);const q=[];for(let i=0;i<=8;i++){const t=i/8;q.push([c+s*(.74+.2*(1-t)**2*(1+.0)),yb+t*.95])}for(let i=0;i<8;i++){B.q(F,[c+s*.7,q[i][1],d+.03],[...q[i],d+.03],[...q[i+1],d+.03],[c+s*.7,q[i+1][1],d+.03],[0,0,1]);B.q(F,[...q[i],d-.1],[...q[i],d+.03],[...q[i+1],d+.03],[...q[i+1],d-.1],[s*.9,.3,0],'s')}}
    glass(B,F,c-rx,c+rx,y-ry,y+ry,d-.15,4,(c*41|0)&255,WHT);mt(MAT.PLAIN,WHT);B.box(F,c-.03,c+.03,y-ry,y+ry,d-.15,d-.1,'flr');B.box(F,c-rx,c+rx,y-.03,y+.03,d-.15,d-.1,'ftb')})}
// ------------------------------------------------------------ the backs: plain stock brick
function rearWalls(H){const{B,low,Z,mt,bk,at,st,bx}=H;for(const z of Z){at(z,z.L/2);bk(true,()=>{mt(MAT.BRICK,[128,98,74]);B.panel(z,0,z.L,20.9,EV+.35);B.q(z,[0,EV-.1,-.3],[z.L,EV-.1,-.3],[z.L,EV+.35,-.3],[0,EV+.35,-.3],[0,0,-1]);st(.95);bx(z,0,z.L,EV+.35,EV+.45,-.34,.05,'ftb')});
    if(z===Z[Z.length-1]||z.L<3)continue;const n=Math.floor(z.L/2.6);for(const h of[29.4,33,37.2])for(let i=0;i<n;i++){const c=(i+.5)*z.L/n;glass(B,z,c-.5,c+.5,h,h+1.8,.012,3,(i*37+h*5|0)&255,WHT);st(.95);bx(z,c-.6,c+.6,h-.12,h,0,.08,'ftb')}}}
