// Methodist Central Hall, Westminster (Lanchester & Rickards, 1905-12), set out from matched photographs and the laser survey.
// Local axes: u runs east towards the entrance on Storey's Gate, v runs north; the origin is the centre of the dome. Heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{sign,glass,column}from'./facade.js?v=4d62eca2';
import{corinthian,ionic,ionPilaster,corPilaster,lump}from'./orders.js?v=4d62eca2';
const O=[-518.65,-1088.15],PI=Math.PI,cos=Math.cos,sin=Math.sin,T2=2*PI/180,U=[cos(T2),-sin(T2)],V=[sin(T2),cos(T2)];
const P=(u,v)=>[O[0]+U[0]*u+V[0]*v,O[1]+U[1]*u+V[1]*v],loc=(x,y)=>[(x-O[0])*U[0]+(y-O[1])*U[1],(x-O[0])*V[0]+(y-O[1])*V[1]];
const STONE=[224,214,193],LEADC=[146,154,162],SOOT=[64,63,60],IRON=[27,28,29],BRONZE=Object.assign([46,40,34],{mt:.8}),GOLD=Object.assign([180,166,136],{mt:.95});
const NUM=[23372,29680,23374];
let ctx,B,low,seed=1;
// the levels
const Z={g:2.5,gc:6.28,gt:6.62,s0:8.12,s1:8.55,b:8.8,ar:15.9,fr:16.32,co:17.42,ct:18.22,bt:18.72,at:23.05,u0:22.75,us:23.75,uc:29.0,uo:30.45,ut:31.15,oc:35.35,ot:36.0};
const mt=(m,c,k=1)=>{B.m=m;B.c=k===1?c:c.map(v=>v*k);B.flag=0},st=(k=1)=>mt(MAT.ASHLAR,STONE,k),pl=(k=1)=>mt(MAT.PLAIN,STONE,k*.9),ld=(k=1)=>mt(MAT.LEAD,LEADC,k),ir=()=>mt(MAT.PLAIN,IRON);
const bake=(b,f)=>{const o=B.bake;B.bake=b;f();B.bake=o},at=(u,v,k='hero')=>B.sel(...P(u,v),k);
const at2=f=>{const p=f.at(f.L/2,0);B.sel(p[0],p[1],'hero')};
// a face standing out from its frame has to run on to meet its neighbour round the corner
const e0=(F,a,d)=>a<=.001?-(F.k0||0)*d:a,e1=(F,z,d)=>z>=F.L-.001?F.L+(F.k1||0)*d:z;
const fine=f=>{if(low)return;const k=B.kind;f()};
// walls of a closed outline walked anticlockwise: every frame gets its own light map and the mitres of its two corners
const rectFor=(F,hb,ht)=>{F.R=null;if(F.L>1.1){const R=B.rect(F.L,ht-hb,F.L>14?.8:.6);R.y0=hb;R.pts=F.p;F.R=R}return F};
const turn=(a,b,c)=>{const x0=b[0]-a[0],y0=b[1]-a[1],x1=c[0]-b[0],y1=c[1]-b[1];return Math.tan(Math.atan2(x0*y1-y0*x1,x0*x1+y0*y1)/2)};
function outline(W,hb,ht){const n=W.length,o={};W.forEach((w,i)=>{const p=W[(i+n-1)%n].p,q=W[(i+1)%n].p,a=w.p,L=a.length,F=new Frame(a.map(c=>P(...c)),turn(p[p.length-2],a[0],a[1]),turn(a[L-2],a[L-1],q[1]));o[w.k]=rectFor(F,hb,ht);F.key=w.k});return o}
const ways=(pts,keys)=>pts.map((p,i)=>({k:keys[i]??'w'+i,p:Array.isArray(p[0])?[...p,Array.isArray(pts[(i+1)%pts.length][0])?pts[(i+1)%pts.length][0]:pts[(i+1)%pts.length]]:[p,Array.isArray(pts[(i+1)%pts.length][0])?pts[(i+1)%pts.length][0]:pts[(i+1)%pts.length]]}));
// ------------------------------------------------------------- openings
const op=(c,hw,y0,y1,o={})=>({a:c-hw,z:c+hw,y0,y1,sp:o.arch?y1-(o.rise??hw):y1,...o}),nseg=r=>low?(r>1.2?7:5):r>1.4?16:10;
const crv=(p,x)=>{const c=(p.a+p.z)/2,r=(p.z-p.a)/2,q=(x-c)/r;return p.sp+(p.y1-p.sp)*Math.sqrt(Math.max(0,1-q*q))};
function wall(F,a,z,h0,h1,d=0,ops=[]){const X=[a,z];for(const p of ops)for(const x of[p.a,p.z])if(x>a+.01&&x<z-.01)X.push(x);X.sort((p,q)=>p-q);
  X[0]=e0(F,a,d);X[X.length-1]=e1(F,z,d);
  for(let i=0;i<X.length-1;i++){const x0=X[i],x1=X[i+1];if(x1-x0<.004)continue;let y=h0;for(const p of ops.filter(p=>p.a<x0+.005&&p.z>x1-.005).sort((p,q)=>p.y0-q.y0)){if(p.y0>y+.005)B.panel(F,x0,x1,y,p.y0,d);
      if(p.y1>p.sp+.01){const c=(p.a+p.z)/2,r=(p.z-p.a)/2,n=nseg(r),S=k=>c-r*cos(PI*k/n);for(let k=0;k<n;k++){const s=S(k),t=S(k+1);B.q(F,[s,crv(p,s),d],[t,crv(p,t),d],[t,p.y1,d],[s,p.y1,d],[0,0,1])}}y=p.y1}if(h1>y+.005)B.panel(F,x0,x1,y,h1,d)}}
function reveal(F,p,d,D){const w=[.85,.55,.55,.9];B.q(F,[p.a,p.y0,d],[p.a,p.y0,d-D],[p.a,p.sp,d-D],[p.a,p.sp,d],[1,0,0],'s',w);B.q(F,[p.z,p.y0,d],[p.z,p.y0,d-D],[p.z,p.sp,d-D],[p.z,p.sp,d],[-1,0,0],'s',w);B.q(F,[p.a,p.y0,d],[p.z,p.y0,d],[p.z,p.y0,d-D],[p.a,p.y0,d-D],[0,1,0],'t',[1,1,.6,.6]);
  if(p.y1<=p.sp+.01)B.q(F,[p.a,p.y1,d],[p.z,p.y1,d],[p.z,p.y1,d-D],[p.a,p.y1,d-D],[0,-1,0],'t',[.6,.6,.35,.35]);else{const c=(p.a+p.z)/2,r=(p.z-p.a)/2,R=p.y1-p.sp,n=nseg(r);for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,m=(t+u)/2,a=[c+cos(t)*r,p.sp+sin(t)*R],b=[c+cos(u)*r,p.sp+sin(u)*R];B.q(F,[...a,d],[...b,d],[...b,d-D],[...a,d-D],[-cos(m),-sin(m),0],'s',[.75,.75,.4,.4])}}}
function back(F,p,d,ao=.8){if(p.sp>p.y0)B.panel(F,p.a,p.z,p.y0,p.sp,d,[ao,ao,ao*.8,ao*.8]);if(p.y1>p.sp+.01){const c=(p.a+p.z)/2,r=(p.z-p.a)/2,n=nseg(r);for(let k=0;k<n;k++){const s=c-r*cos(PI*k/n),t=c-r*cos(PI*(k+1)/n);B.q(F,[s,p.sp,d],[t,p.sp,d],[t,crv(p,t),d],[s,crv(p,s),d],[0,0,1],'f',[ao*.8,ao*.8,ao*.6,ao*.6])}}}
// swept ring or arc round a centre: profile [[radius,d],...]
function sweep(F,c,h,pr,a0,a1,n,e=1){for(let j=0;j<pr.length-1;j++){const[r0,d0]=pr[j],[r1,d1]=pr[j+1],l=Math.hypot(r1-r0,d1-d0)||1,nr=-(d1-d0)/l,nd=(r1-r0)/l;for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,m=(t+u)/2,Q=(v,r,d)=>[c+cos(v)*r,h+sin(v)*r*e,d];B.q(F,Q(t,r0,d0),Q(u,r0,d0),Q(u,r1,d1),Q(t,r1,d1),[cos(m)*nr,sin(m)*nr,nd],Math.abs(nr)>.7?'s':'f',nr<-.5?[.5,.5,.6,.6]:null)}}}
const bar=(F,a,z,h0,h1,d,x=.04)=>B.box(F,a,z,h0,h1,d-x,d,'flrb');
const strip=(F,s0,h0,s1,h1,w,d)=>{const l=Math.hypot(s1-s0,h1-h0)||1,a=-(h1-h0)/l*w/2,b=(s1-s0)/l*w/2;B.q(F,[s0-a,h0-b,d],[s1-a,h1-b,d],[s1+a,h1+b,d],[s0+a,h0+b,d],[0,0,1])};
// channelled masonry: a back wall with a course block standing out in front of it, open joints between
function rust(F,a,z,h0,h1,pitch,d,o={}){const g=.075,ops=o.ops||[],n=Math.max(1,Math.round((h1-h0)/pitch)),p=(h1-h0)/n,x=.07,el=o.l?'l':'',er=o.r?'r':'';
  if(low){st();wall(F,a,z,h0,h1,d,ops);if(d>.1)for(const[s,e]of[[a,-1],[z,1]])if(s>.05&&s<F.L-.05||o.cap)B.q(F,[s,h0,-.05],[s,h0,d],[s,h1,d],[s,h1,-.05],[e,0,0],'s',[.6,.9,.9,.6]);st(.5);for(let i=1;i<n;i+=1){if(n>16&&i%2)continue;const h=h0+i*p;for(const[s,t]of cut(a,z,h,ops))B.panel(F,e0(F,s,d),e1(F,t,d),h-.05,h+.05,d+.012)}return st()}
  st(.62);wall(F,a,z,h0,h1,d-x,ops);st();if(o.cap)for(const[s,e]of[[a,-1],[z,1]])B.q(F,[s,h0,-.05],[s,h0,d-x],[s,h1,d-x],[s,h1,-.05],[e,0,0],'s',[.6,.9,.9,.6]);for(let i=0;i<n;i++){const y0=h0+i*p+(i?g/2:0),y1=h0+(i+1)*p-(i<n-1?g/2:0);for(const[s,t]of cut(a,z,(y0+y1)/2,ops,p*.45))B.box(F,e0(F,s,d),e1(F,t,d),y0,y1,d-x,d,'ftb'+(s<a+.01?el:'l')+(t>z-.01?er:'r'))}}
function cut(a,z,h,ops,e=0){let I=[[a,z]];for(const p of ops){const m=p.m||0;if(h+e<p.y0-(p.ms??m)||h-e>p.y1+m)continue;let hw=(p.z-p.a)/2+m;const c=(p.a+p.z)/2;if(h>p.sp&&p.y1>p.sp+.01){const q=(h-p.sp)/(p.y1-p.sp+m);hw*=Math.sqrt(Math.max(0,1-q*q))}I=I.flatMap(([s,t])=>[[s,Math.min(t,c-hw)],[Math.max(s,c+hw),t]].filter(([s,t])=>t-s>.04))}return I}
const mould=(F,pr,a=0,z=F.L,o)=>B.mould(F,a,z,pr,o);
// ------------------------------------------------------------- carving
const lp=(F,s,h,rs,rh,d,x,t=0)=>lump(B,F,s,h,rs,rh,d,x,t);
// pieces carved in tools/sculpt/mch.py, hung on a wall: foot at height h, back against depth d
const PORTL=[[.62,.54,.42,1],[.68,.61,.49,.6],1,45],DARKM=[[.05,.048,.044,.55],[.085,.085,.078,.5],0,160],WEATH=[[.26,.255,.235,1],[.40,.40,.37,.6],1,60];
const fig=(k,F,s,d,h,look=PORTL,z=1)=>{const q=F.at(s,d);ctx.statues?.push({k,fig:1,x:q[0],y:q[1],h,hd:Math.atan2(q[4],q[5])*180/PI,s:z,look})};
// lion mask or satyr head on a scrolled bracket, one over every column
function bracket(F,s,d,i=0){st(.97);if(low)B.box(F,s-.3,s+.3,Z.fr+.02,Z.co+.1,d-.05,d+.2,'flr'),B.box(F,s-.36,s+.36,Z.co-.06,Z.co+.1,d-.05,d+.3,'flrb');if(!low)fig('mchlion',F,s,d-.02,Z.fr-.02)}
// the cloth panel hung between two capitals: stepped foot, a swag above and a spray of oak below
// plain stone tablet hung between the capitals: stepped foot, raised border, boss and scrolls over, moulded bracket under
function cloth(F,s,y1=15.72,w=.62,H=1.55,d=0){const t=y1+.12,x=.17;bake(true,()=>{st(1.0);for(const[k,a,b]of[[1,-1.2,0],[.8,-1.38,-1.2],[.56,-1.56,-1.38]]){B.box(F,s-.68*k,s+.68*k,t+a,t+b,d,d+x,'flrtb');if(low)continue;st(1.07);B.panel(F,s-.68*k+.09,s+.68*k-.09,t+a+(k>.6?0:.09),t+b-(k===1?.09:0),d+x+.004);st(1.0)}st(.92);B.box(F,s-.3,s+.3,t-1.72,t-1.56,d,d+.24,'flrb');B.box(F,s-.2,s+.2,t-1.9,t-1.72,d,d+.15,'flrb')});
  if(low)return;st(.97);const c=F.at(s,d+.12);B.lathe(c[0],c[1],[[0,t-.02],[.13,t+.02],[.16,t+.1],[.1,t+.2],[0,t+.22]],8,{F,s});for(const e of[-1,1]){const q=F.at(s+e*.72,d+.1);B.lathe(q[0],q[1],[[.05,t-1.15],[.09,t-1.05],[.06,t-.9],[.06,t-.35],[.13,t-.2],[.13,t-.02],[0,t+.02]],6,{F,s:s+e*.72});B.box(F,s+e*.38-.2,s+e*.38+.2,t,t+.09,d,d+.2,'flrt')}}
// oval shield with helmet, ribbons and a spray, hung on the channelled corner piers
// the shield's carved foot lies 1.28 below its middle, and the trophy over it is part of the same piece
function shield(F,s,y,d){if(!low){fig('mchshield',F,s,d,y-1.28,PORTL,1);const n=16,R=[[0,.60],[.38,.56],[.62,.42],[.74,.2]];st(1.03);for(let i=0;i<n;i++)for(let k=0;k<3;k++){const P=[[i,k],[i+1,k],[i+1,k+1],[i,k+1]].map(([j,m])=>{const t=j/n*2*PI,r=R[m][0];return[s+Math.cos(t)*r*.98,y+.02+Math.sin(t)*r*1.12,d+R[m][1]]}),t=(i+.5)/n*2*PI,z=[.25,.55,.85][k];if(k)B.q(F,...P,[Math.cos(t)*z,Math.sin(t)*z,1-z*.5]);else B.q(F,P[0],P[0],P[2],P[3],[Math.cos(t)*z,Math.sin(t)*z,1-z*.5])}return}const n=10,rx=.74,ry=.92;st(1.02);for(let i=0;i<n;i++){const t=i/n*2*PI,u=(i+1)/n*2*PI,a=[s+cos(t)*rx,y+sin(t)*ry],b=[s+cos(u)*rx,y+sin(u)*ry];B.q(F,[s,y,d+.1],[...a,d+.1],[...b,d+.1],[...b,d+.1],[0,0,1]);B.q(F,[...a,d],[...b,d],[...b,d+.1],[...a,d+.1],[cos(t),sin(t),0],'s')}st(.86);B.box(F,s-.8,s+.8,y+1.9,y+2.5,d,d+.16,'flrtb');B.box(F,s-.25,s+.25,y+.9,y+1.35,d,d+.26,'flrt')}
// lion console with its tablet, at the corners of the low attics
function console(F,s,d){if(!low)return fig('mchconsole',F,s,d,19.5,PORTL,1);st();B.box(F,s-.42,s+.42,19.45,19.85,d,d+.34,'flrt');B.box(F,s-.34,s+.34,19.85,20.75,d,d+.42,'flrt');B.box(F,s-.36,s+.36,20.75,22.3,d,d+.22,'flrt')}
// ------------------------------------------------------------- the great window of the order storey
const GL=[126,134,122];
function bigWindow(F,s,d=0,o={}){const hw=.78,y0=Z.b+.05,y1=12.93,D=.42;const p=op(s,hw,y0,y1,{arch:1});st(.95);reveal(F,p,d,D);const gd=d-D+.02;glass(B,F,p.a,p.z,y0,y1,gd,o.gt??1,(seed+=37)&255,GL,{arch:hw});
  if(!low){mt(MAT.PLAIN,[112,118,108]);sweep(F,s,p.sp+.1,[[.5,gd+.05],[.55,gd+.05]],0,2*PI,16);bar(F,s-.54,s-.49,y0,p.sp,gd+.05,.03);bar(F,s+.49,s+.54,y0,p.sp,gd+.05,.03)}
  // imposts and the moulded arch
  st();const n=low?8:14,ri=hw,pr=low?[[ri,d+.02],[ri,d+.14],[ri+.3,d+.17],[ri+.3,d]]:[[ri,d],[ri,d+.07],[ri+.11,d+.07],[ri+.11,d+.1],[ri+.22,d+.1],[ri+.25,d+.17],[ri+.33,d+.17],[ri+.33,d]];sweep(F,s,p.sp,pr,0,PI,n);
  for(const e of[-1,1]){const a=e<0?p.a-.34:p.z,z=e<0?p.a:p.z+.34;B.box(F,a,z,y0-.02,p.sp-.3,d,d+.08,'flr');mould(F,[[d+.06,p.sp-.34],[d+.14,p.sp-.3],[d+.12,p.sp-.2],[d+.2,p.sp-.08],[d+.2,p.sp],[d,p.sp+.02]],a-.02,z+.02,{m0:0,m1:0})}}
// light version of the order's Corinthian column: two rows of curled leaves, four scrolls, hollowed abacus
function order(F,s,d,r,h0,h1,cap){const q=F.at(s,d),x=q[0],y=q[1],fx=q[4],fy=q[5],rt=r*.79,y1=h1-cap,LF={F,s,ur:r};
  B.lathe(x,y,[[r*1.34,h0],[r*1.36,h0+r*.26],[r*1.12,h0+r*.34],[r*1.2,h0+r*.54],[r*1.02,h0+r*.66],[r,h0+r*.8]],16,LF);B.box(F,s-r*1.42,s+r*1.42,h0-.14,h0,d-r*1.42,d+r*1.42,'flrt');B.lathe(x,y,[0,.4,.72,1].map(t=>[r-(r-rt)*t**1.7,h0+r*.8+(y1-h0-r*.8)*t]),18,LF);
  const C=B.c,bk=B.bake;B.c=C.map((v,i)=>v*[.84,.82,.78][i]);B.lathe(x,y,[[rt,y1-.05],[rt*1.13,y1-.02],[rt*1.13,y1+.03],[rt*.97,y1+.05],[rt*.98,y1+cap*.5],[rt*1.2,y1+cap*.86]],12,LF);B.bake=false;
  const V=(X,Y,h,nx,ny,nh,ao)=>{const l=F.R?B.lmuv(F.R,(X-F.ax)*F.tx+(Y-F.ay)*F.ty,h):[1/2048,1/2048];return B.v(X,Y,h,nx,ny,nh,X,h,l[0],l[1],ao)};
  const leaf=(a,h,W,H,out)=>{const c=Math.cos(a),n=Math.sin(a),nx=fx*c-fy*n,ny=fx*n+fy*c;if(nx*fx+ny*fy<-.5)return;const R=[[0,0,.8,.6],[.16,.62,1,.9],[.66,1,.72,1],[1,.84,.25,.9]].map(([o,t,k,ao],i)=>[-1,0,1].map(j=>{const w=j*W*.5*k,g=rt*.97+o*out-(j?.10*W:0),z=i<2?0:i<3?.7:-.3;return V(x+nx*g-ny*w,y+ny*g+nx*w,h+t*H,nx*.8-ny*j*.5,ny*.8+nx*j*.5,z,ao*(j?.72:1))}));for(let i=0;i<3;i++)for(let j=0;j<2;j++){B.tri(R[i][j],R[i][j+1],R[i+1][j+1]);B.tri(R[i][j],R[i+1][j+1],R[i+1][j])}};
  for(let i=0;i<8;i++){leaf(i*PI/4,y1+.04,rt*.8,cap*.4,rt*.44);leaf((i+.5)*PI/4,y1+.05,rt*.74,cap*.66,rt*.54)}for(let i=0;i<4;i++){leaf((i+.5)*PI/2,y1+cap*.5,rt*.42,cap*.38,rt*1.02);leaf(i*PI/2,y1+cap*.62,rt*.34,cap*.3,rt*.4)}
  B.bake=bk;const e=rt*1.5;B.box(F,s-e,s+e,y1+cap*.87,y1+cap*.93,d-e,d+e,'flrb');B.box(F,s-e*1.06,s+e*1.06,y1+cap*.93,h1,d-e*1.06,d+e*1.06,'flrb');B.c=C}
// one column of the order, with the ressaut and bracket over it
function col(F,s,i,d=.16){st();const k=low?.42:.43;if(low)column(B,F,s,d,k,Z.b+.12,Z.ar,{order:'cor',seg:8,cap:.95});else order(F,s,d,k,Z.b+.12,Z.ar,.98);st();res(F,s,.5);bracket(F,s,.46,i)}
function res(F,s,w){st();B.box(F,s-w,s+w,Z.ar,Z.fr-.1,.2,.58,'flrb');mould(F,[[.58,Z.fr-.12],[.66,Z.fr-.06],[.66,Z.fr],[.2,Z.fr+.02]],s-w,s+w,{m0:1,m1:1});B.box(F,s-w,s+w,Z.fr,Z.co+.02,.2,.46,'flr')}
function pil(F,s,w=.78,i=0){st();if(low)B.box(F,s-w/2,s+w/2,Z.b,Z.ar,0,.3,'flr'),B.box(F,s-w/2-.1,s+w/2+.1,Z.ar-.8,Z.ar,0,.42,'flrb');else corPilaster(B,F,s,w,Z.b+.12,Z.ar,.3);st();res(F,s,w/2+.02);bracket(F,s,.46,i)}
// the order storey over its basement: o.c columns, o.w windows, o.p pilasters, o.r channelled piers [a,z], o.g openings of the basement
function storey(F,o={}){const L=F.L,c=o.c||[],w=o.w||[],x=o.x??[0,L];
  bake(true,()=>{ // basement, pedestal course, main wall
    const g=(o.g||[]).map(q=>op(q[0],q[1],q[2],q[3],q[4]||{}));st();wall(F,0,L,Z.g,Z.gc,.34,g);for(const p of g){st(.9);reveal(F,p,.34,.3);p.fill?p.fill(p):(ir(),back(F,p,.04,.5))}
    st();mould(F,[[.34,Z.g+1.35],[.44,Z.g+1.3],[.5,Z.g+1.2],[.5,Z.g]].reverse());mould(F,low?[[.34,Z.gc-.04],[.72,Z.gc+.1],[.72,Z.gc+.2],[.3,Z.gt]]:[[.34,Z.gc-.16],[.42,Z.gc-.1],[.42,Z.gc],[.6,Z.gc+.08],[.72,Z.gc+.12],[.72,Z.gc+.24],[.3,Z.gt]]);
    wall(F,0,L,Z.gt-.04,Z.s0+.02,.26);mould(F,low?[[.26,Z.s0-.06],[.56,Z.s0+.14],[.56,Z.s0+.26],[.2,Z.s1]]:[[.26,Z.s0-.14],[.34,Z.s0-.08],[.34,Z.s0],[.5,Z.s0+.1],[.56,Z.s0+.14],[.56,Z.s0+.27],[.3,Z.s1]]);B.box(F,e0(F,0,.3),e1(F,L,.3),Z.s1-.02,Z.b+.02,-.2,.3,'ft');
    const ow=w.map(s=>op(s,.78,Z.b+.05,12.93,{arch:1})),xo=o.ops||[];st();
    if(o.rw)rust(F,x[0],x[1],Z.b,Z.ar+.02,.44,0,{ops:[...ow.map(p=>({...p,m:.34,ms:0})),...xo]});else wall(F,x[0],x[1],Z.b,Z.ar+.02,0,[...ow,...xo]);
    // frieze with its little mezzanine windows
    const fw=(o.f||w).map(s=>op(s,o.fh??.66,16.5,17.3));wall(F,0,L,Z.ar,Z.co+.06,.2,fw);B.box(F,e0(F,0,.2),e1(F,L,.2),Z.ar,Z.ar+.05,-.05,.2,'b');for(const p of fw){st(.9);reveal(F,p,.2,.42);glass(B,F,p.a,p.z,p.y0,p.y1,-.2,1,(seed+=37)&255,[60,58,52])}
    st();mould(F,[[.2,Z.fr-.12],[.3,Z.fr-.05],[.3,Z.fr],[.2,Z.fr+.02]]);
    mould(F,low?[[.2,Z.co-.05],[.55,Z.co+.2],[1.08,Z.co+.3],[1.14,Z.co+.62],[1.16,Z.ct],[.1,Z.ct+.06]]:[[.2,Z.co-.05],[.3,Z.co],[.3,Z.co+.06],[.5,Z.co+.08],[.5,Z.co+.24],[.62,Z.co+.3],[.98,Z.co+.34],[.98,Z.co+.5],[1.06,Z.co+.54],[1.16,Z.co+.7],[1.16,Z.ct],[.1,Z.ct+.06]]);
    B.panel(F,e0(F,0,.26),e1(F,L,.26),Z.ct,Z.bt,.26);mould(F,[[.26,Z.bt-.1],[.32,Z.bt-.08],[.32,Z.bt],[-.3,Z.bt+.02]])});
  // dentils
  fine(()=>{st(.92);const n=Math.max(1,Math.floor(L/.26));for(let i=0;i<n;i++){const s=(i+.5)*L/n;B.box(F,s-.075,s+.075,Z.co+.08,Z.co+.24,.5,.6,'flrb')}});
  fine(()=>{st();for(const p of(o.f||w)){const q=op(p,o.fh??.66,16.5,17.3);for(const[a,z,y0,y1]of[[q.a-.12,q.a,q.y0-.1,q.y1+.08],[q.z,q.z+.12,q.y0-.1,q.y1+.08],[q.a,q.z,q.y1,q.y1+.08],[q.a,q.z,q.y0-.1,q.y0]])bar(F,a,z,y0,y1,.26,.06);mt(MAT.PLAIN,[74,72,64]);for(let i=1;i<4;i++)bar(F,q.a+i*(q.z-q.a)/4-.02,q.a+i*(q.z-q.a)/4+.02,q.y0,q.y1,-.14,.03);st()}
    // pedestals breaking forward under the columns
    for(const s of[...c,...(o.p||[])])B.box(F,s-.58,s+.58,Z.gt,Z.s0-.12,.26,.36,'flrt')});
  for(const s of w)bake(true,()=>bigWindow(F,s,0,o));for(const s of o.cl??w)cloth(F,s);c.forEach((s,i)=>col(F,s,i));(o.p||[]).forEach((s,i)=>pil(F,s,.78,i));
  for(const q of o.r||[]){const[a,z,fl]=q;bake(true,()=>rust(F,a,z,Z.b,Z.co+.02,.47,.4,{l:1,r:1,cap:1,ops:q[3]||[]}));B.box(F,e0(F,a,.46),e1(F,z,.46),Z.b-.02,Z.b+.03,.2,.46,'ft');const m=(a+z)/2;if(fl?.includes('s'))shield(F,m,14.35,.4)}
}
// a slot of dark window in channelled stone
const slot=(s,y0,y1,w=.16)=>op(s,w,y0,y1,{ms:.0,slot:1});
const slots=(F,L,d)=>{for(const p of L){st(.7);reveal(F,p,d,.34);ir();back(F,p,d-.3,.5)}};
const pipe=(F,s,h0,h1,d)=>{ir();B.box(F,s-.075,s+.075,h0,h1-.3,d,d+.15,'flr');B.box(F,s-.2,s+.2,h1-.34,h1+.1,d,d+.34,'flrtb');fine(()=>{for(let h=h0+1.5;h<h1-1;h+=1.9)B.box(F,s-.13,s+.13,h-.08,h+.08,d,d+.19,'flrtb')});st()};
const grille=F=>p=>{mt(MAT.PLAIN,[40,42,42]);back(F,p,.06,.5);if(low)return;ir();const n=Math.round((p.z-p.a)/.14);for(let i=1;i<n;i++){const s=p.a+(p.z-p.a)*i/n;bar(F,s-.018,s+.018,p.y0,p.y1,.3,.03)}bar(F,p.a,p.z,p.y1-.2,p.y1-.16,.31,.03);bar(F,p.a,p.z,p.y0+.1,p.y0+.14,.31,.03)};
const notice=F=>p=>{mt(MAT.PLAIN,[30,34,34]);back(F,p,.1,.9);if(low)return;const C=[[190,60,50],[70,120,150],[216,206,180],[60,90,70]];for(let i=0;i<3;i++){mt(MAT.PLAIN,C[(i+(seed++))%4]);const w=(p.z-p.a)/3;B.panel(F,p.a+i*w+.07,p.a+(i+1)*w-.07,p.y0+.12,p.y1-.12-.12*(i%2),.115)}};
const door=(F,c=[70,40,28])=>p=>{mt(MAT.PLAIN,c);back(F,p,.08,.75);if(low)return;mt(MAT.PLAIN,c,.7);const m=(p.a+p.z)/2;bar(F,m-.02,m+.02,p.y0,p.y1,.1,.02);for(const e of[-1,1])for(let i=0;i<3;i++){const a=m+(e<0?-(p.z-p.a)/2+.1:.1),h=p.y0+.2+i*(p.y1-p.y0-.2)/3;B.box(F,a,a+(p.z-p.a)/2-.2,h,h+(p.y1-p.y0-.2)/3-.14,.08,.11,'flrtb')}};
// ------------------------------------------------------------- the ring: outline of the order storey, anticlockwise from the south-west corner
const S0=-26.3,E0=25.35,E1=27.4,JS=14.45,BW=8.35,BP=29.05;
const BOW=(()=>{const q=BP-E1,R=(BW*BW+q*q)/(2*q),a=Math.asin(BW/R),n=12,o=[];for(let i=0;i<=n;i++){const t=-a+2*a*i/n;o.push([BP-R+R*cos(t),R*sin(t)])}return o})();
const RING=[['SWs',[-25.2,S0]],['SWe',[-6.5,S0]],['lk',[-6.5,-20.9]],['SEw',[8,-20.9]],['SEs',[8,S0]],['SEe',[E0,S0]],['j1',[E0,-JS]],['sh1',[E1,-JS]],['bow',BOW.slice(0,-1)],['sh2',[E1,BW]],['j2',[E1,JS]],['NEe',[E0,JS]],['NEn',[E0,26.9]],['NEw',[8.6,26.9]],['ln',[8.6,20.9]],['NWe',[-5.6,20.9]],['NWn',[-5.6,26.9]],['NWw',[-23.6,26.9]],['jn',[-23.6,18.4]],['W',[-26,18.4]],['js',[-26,-15]],['SWw',[-25.2,-15]]];
function ring(){const keys=RING.map(r=>r[0]),W=ways(RING.map(r=>r[1]),keys),F=outline(W,3,18.8),G=(x,o)=>({y:x,...o});
  const sel=f=>{const p=f.at(f.L/2,0);B.sel(p[0],p[1],'hero')};
  for(const k of keys)sel(F[k]);
  // pavilion fronts: three bays between two channelled piers
  const pav=(f,o={})=>{const L=f.L,m=o.m??L/2,q=3.07,c=[-1.5,-.5,.5,1.5].map(i=>m+i*q),w=[-1,0,1].map(i=>m+i*q),e=5.5;sel(f);storey(f,{c,w,p:[m-1.5*q-.92,m+1.5*q+.92],r:[[0,m-e-.02,'s'],[m+e+.02,L,'s']],g:w.map(s=>[s,.95,3.95,5.3,{fill:grille(f)}]),x:[m-e-.1,m+e+.1]})};
  pav(F.SWs,{m:F.SWs.L/2});pav(F.SEs,{m:8.85});pav(F.NEn);pav(F.NWn);
  // east faces of the two front pavilions: three bays hard up to the step
  for(const[k,r]of[['SEe',0],['NEe',1]]){const f=F[k],L=f.L,X=s=>r?L-s:s,c=[1.75,4.82,7.89,10.96].map(X),w=[3.28,6.35,9.42].map(X);sel(f);storey(f,{c,w,p:[X(.83)],r:[r?[L-.38,L]:[0,.38]],x:[0,L],g:w.map((s,i)=>[s,i===1?.5:.85,i===1?4.1:4.3,i===1?6:5.6,{fill:i===1?door(f):notice(f)}])});pipe(f,X(-.0)+(r?-.12:.12),3,16.6,.46)}
  // the narrow channelled bays either side of the bow
  for(const[k,r]of[['sh1',0],['sh2',1]]){const f=F[k],L=f.L,X=s=>r?L-s:s,sl=[slot(X(3.05),11.1,13.2)];sel(f);storey(f,{x:[1,L-1],r:[[0,L,'']].map(q=>[q[0],q[1],'',sl]),f:[X(3.05)],fh:.5,g:[[X(1.95),.95,4.0,6.0,{fill:door(f,[60,34,24])}]]});slots(f,sl,.4);
    st();for(const s of[1.25,4.85]){B.box(f,X(s)-.36,X(s)+.36,Z.b,Z.ar,.3,.56,'flr');fine(()=>{pl(.84);for(let i=-1;i<=1;i++)lp(f,X(s)+i*.24,Z.ar-.35,.15,.3,.2,.54)});st();B.box(f,X(s)-.46,X(s)+.46,Z.ar-.12,Z.ar,.3,.68,'flrb')}shield(f,X(3.05),14.45,.4);pipe(f,X(.08),3,15.6,.42);pipe(f,X(L-.12),3,16.6,.42)}
  for(const k of['j1','j2']){const f=F[k];sel(f);const sl=[slot(f.L/2,12.6,14.5,.14)];storey(f,{r:[[0,f.L,'',sl]],f:[]});slots(f,sl,.4)}
  // return walls
  for(const[k,m]of[['SWe',0],['SEw',1],['NEw',0],['NWe',1]]){const f=F[k],L=f.L,sl=[];for(const s of[1.15,L-1.25])for(const[a,b]of[[10.3,11.4],[12.7,13.8],[14.9,15.9]])sl.push(slot(m?L-s:s,a,b,.19));sel(f);storey(f,{r:[[0,L,'',sl]],f:[]});slots(f,sl,.4);pipe(f,m?L-.5:.5,7,17.2,.42)}
  // the recessed links
  {const f=F.lk;sel(f);storey(f,{c:[1.5,4.7,7.9,11.1],w:[3.1,6.3,9.5,12.7]})}{const f=F.ln,m=f.L/2;sel(f);storey(f,{c:[-1.5,-.5,.5,1.5].map(i=>m+i*3.1),w:[-1,0,1].map(i=>m+i*3.1)})}
  // west side, on the lane: the same levels in plain channelled stone
  for(const k of['NWw','W','SWw','jn','js']){const f=F[k],L=f.L;sel(f);if(L<3){storey(f,{r:[[0,L,'']],f:[]});continue}const n=Math.round(L/3.9),w=Array.from({length:n},(_,i)=>(i+.5)*L/n);storey(f,{w,cl:[],rw:1,g:w.map(s=>[s,.8,3.7,5.3,{fill:grille(f)}])})}
  bow(F.bow);return F}
// ------------------------------------------------------------- the entrance bow on Storey's Gate
function bow(F){const L=F.L,m=L/2,sel=()=>B.sel(...P(28,0),'hero');sel();const hw=1.5,y0=10.62,y1=14.95,win=op(m,hw,y0,y1,{arch:1}),nb=[m-5.55,m+5.55],ni=nb.map(s=>op(s,.66,9.15,12.75,{arch:1}));
  const dr=[[m,1.75,3.4,6.05,{fill:p=>{mt(MAT.PLAIN,[22,18,16]);back(F,p,-.2,.6)}}],[m-3.6,.62,3.5,5.9,{fill:door(F)}],[m+3.6,.62,3.5,5.9,{fill:door(F)}],[m-5.9,.7,4.3,5.6,{fill:notice(F)}],[m+5.9,.7,4.3,5.6,{fill:notice(F)}]];
  storey(F,{c:[-7.35,-3.7,-2.6,2.6,3.7,7.35].map(s=>m+s),f:nb,fh:.55,ops:[win,...ni],g:dr});
  bake(true,()=>{st(.95);reveal(F,win,0,.75);glass(B,F,win.a,win.z,y0,y1,-.72,2,11,[40,34,30],{arch:hw});for(const p of ni){st(.9);reveal(F,p,0,.5);back(F,p,-.5,.85)}});
  // glazing: uprights, rails and the circle in the head
  mt(MAT.PLAIN,BRONZE);const gd=-.64;for(const x of low?[-.95,-.3,.3,.95]:[-1.2,-.95,-.32,.32,.95,1.2])bar(F,m+x-.035,m+x+.035,y0,win.sp+Math.sqrt(hw*hw-x*x)*(Math.abs(x)>.9?.95:.3),gd,.06);for(let h=y0+.62;h<win.sp+.3;h+=.66)bar(F,m-hw,m+hw,h-.025,h+.025,gd-.01,.05);
  sweep(F,m,win.sp+.52,[[.86,gd+.02],[.95,gd+.02]],0,2*PI,low?10:24);if(!low){for(const x of[-.3,.3])bar(F,m+x-.02,m+x+.02,win.sp-.3,win.sp+1.3,gd,.04);bar(F,m-.86,m+.86,win.sp+.5,win.sp+.54,gd,.04)}
  // arch moulding, louvred strips beside it and the dark rail across its foot
  st();sweep(F,m,win.sp,low?[[hw,0],[hw,.18],[hw+.3,.2],[hw+.3,0]]:[[hw,0],[hw,.1],[hw+.12,.1],[hw+.14,.16],[hw+.3,.2],[hw+.34,0]],0,PI,low?8:20);for(const e of[-1,1]){const a=e<0?m-hw-.34:m+hw+.02,z=a+.32;st(.94);B.box(F,a-.05,z+.05,y0,win.sp,0,.1,'flrt');st(.5);if(!low)for(let h=y0+.15;h<win.sp-.1;h+=.14)B.box(F,a+.02,z-.02,h,h+.05,.1,.115,'f');else B.panel(F,a+.04,z-.04,y0+.1,win.sp-.1,.11)}
  mt(MAT.PLAIN,BRONZE);for(const h of[y0+.08,y0+.82])B.box(F,m-hw-.05,m+hw+.05,h,h+.09,-.1,.12,'ftb');for(const x of[-1.1,1.1]){B.box(F,m+x-.17,m+x+.17,y0,y0+1,-.1,.16,'flrt')}if(!low){for(let i=0;i<11;i++){const t=PI*i/10;strip(F,m+cos(t)*.1,y0+.18+sin(t)*.08,m+cos(t)*.55,y0+.18+sin(t)*.42,.05,.06)}for(const e of[-1,1]){strip(F,m+e*.55,y0+.3,m+e*.95,y0+.74,.05,.05);for(const x of[1.02,1.18,1.36,1.46])bar(F,m+e*x-.025,m+e*x+.025,y0+.1,y0+.84,.06,.05)}}
  // sill, draped cloth and laurel wreath beneath
  st();mould(F,[[0,y0-.45],[.34,y0-.42],[.42,y0-.3],[.55,y0-.24],[.55,y0-.08],[.1,y0]],m-1.95,m+1.95,{m0:1,m1:1});B.box(F,m-1.75,m+1.75,Z.b,y0-.4,0,.36,'flr');B.box(F,m-2.1,m+2.1,Z.b,Z.b+.2,.1,.62,'flrt');
  if(low){st(.95);B.box(F,m-1.9,m+1.9,Z.b+.05,Z.b+1.35,.34,.8,'flrt')}else fig('mchsill',F,m,.34,Z.b+.02);
  // the two flying figures over the arch, with the garland they hold
  fig('mchbow',F,m,.1,win.sp-.02);
  // blind shell-headed niches with their cloths
  for(const[i,s]of nb.entries()){const p=ni[i];st();sweep(F,s,p.sp,[[.66,0],[.66,.1],[.86,.14],[.86,0]],0,PI,low?8:12);for(const e of[-1,1]){const a=s+e*.76;B.box(F,a-.1,a+.1,9.1,p.sp-.1,0,.1,'flr');B.box(F,a-.16,a+.16,p.sp-.14,p.sp,0,.18,'flrtb')}if(!low){pl(.85);for(let k=-3;k<=3;k++){const t=k*.4;lp(F,s+sin(t)*.3,p.sp+.06+cos(t)*.3,.09,.34,.12,-.48,-t)}lp(F,s,p.sp+.02,.14,.12,.14,-.46);B.box(F,s-.64,s+.64,p.sp-.16,p.sp-.04,-.5,-.38,'fb')}cloth(F,s,15.7,.62,1.5)}
  // fascia, letters, ribbon scrolls; lanterns on brackets beside the doors
  st();B.box(F,m-2.2,m+2.2,6.72,Z.s0-.14,.26,.42,'flrt');const q=ctx.txt?.('METHODIST CENTRAL HALL','serif');if(q){const a=F.at(m-2,0),b=F.at(m+2,0),c=F.at(m,0),G=new Frame([[a[0]+c[0]-(a[0]+b[0])/2,a[1]+c[1]-(a[1]+b[1])/2],[b[0]+c[0]-(a[0]+b[0])/2,b[1]+c[1]-(a[1]+b[1])/2]]);G.R=null;sign(B,G,.25,3.75,7.2,7.55,.44,q,[24,26,32])}st();mould(F,[[.34,Z.s0-.14],[.5,Z.s0-.06],[.66,Z.s0+.12],[.72,Z.s0+.16],[.72,Z.s0+.3],[.3,Z.s1]],m-2.25,m+2.25,{m0:1,m1:1});
  if(!low){pl(.88);for(const e of[-1,1])for(let i=0;i<5;i++)lp(F,m+e*(1.98-.05*(i%2)),6.85+i*.24,.15,.13,.14,.4,(i%2?1:-1)*.6)}
  for(const e of[-1,1]){const s=m+e*2.35,c=F.at(s,.95);mt(MAT.PLAIN,[30,31,30]);B.box(F,s-.05,s+.05,5.5,5.62,.34,1,'flrtb');B.lathe(c[0],c[1],[[.05,5.55],[.12,5.62],[.2,5.75],[.17,5.8]],6);mt(MAT.PLAIN,[226,214,176]);B.lathe(c[0],c[1],[[.16,5.8],[.27,6.35]],6);mt(MAT.PLAIN,[30,31,30]);B.lathe(c[0],c[1],[[.3,6.35],[.3,6.4],[.16,6.62],[.05,6.68],[.05,6.8],[0,6.86]],6);ctx.glow?.push([c[0],c[1],6.1,.8])}
  // flagstaff leaning out from the rail, and its banner
  {const a=F.at(m+.2,.1),b=F.at(m+.2,3.6);mt(MAT.PLAIN,[226,226,222]);rod([a[0],a[1],11.3],[b[0],b[1],13.3],.045);const G=new Frame([[F.at(m+.2,1.9)[0],F.at(m+.2,1.9)[1]],[b[0],b[1]]]);G.R=null;const C=[138,24,62];for(const s of[1,-1]){mt(MAT.PLAIN,C);const n=low?2:6,w=G.L,X=i=>i/n*w,y=i=>12.32+.96*i/n,z=i=>sin(i*1.5)*.09;for(let i=0;i<n;i++)B.q(G,[X(i),y(i)-3.1,z(i)],[X(i+1),y(i+1)-3.3,z(i+1)],[X(i+1),y(i+1),z(i+1)],[X(i),y(i),z(i)],[0,0,s])}}}
function rod(a,b,r){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d),n=d.map(v=>v/l),p=Math.abs(n[2])<.9?[n[1],-n[0],0]:[1,0,0],pl=Math.hypot(...p),e=p.map(v=>v/pl),f=[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],N=5,R=[a,b].map(q=>Array.from({length:N},(_,i)=>{const t=i/N*2*PI,v=[0,1,2].map(k=>e[k]*cos(t)+f[k]*sin(t));return B.v(q[0]+v[0]*r,q[1]+v[1]*r,q[2]+v[2]*r,v[0],v[1],v[2],0,0,1/2048,1/2048,1)}));for(let i=0;i<N;i++){const j=(i+1)%N;B.tri(R[0][i],R[0][j],R[1][j]);B.tri(R[0][i],R[1][j],R[1][i])}}
// ------------------------------------------------------------- the basement across the south recess, with its doorway
function recessFront(){const F=rectFor(new Frame([P(-6.5,S0),P(8,S0)],0,0),3,8);B.sel(...P(1,S0),'hero');bake(true,()=>{const d=op(6.65,1.0,3.2,7.0,{arch:1}),g=[2.2,4.3,9.6,11.6].map(s=>op(s,.62,3.9,5.5));st();wall(F,0,F.L,Z.g,Z.gc,.34,[op(6.65,1.0,3.2,Z.gc),...g]);for(const p of g){st(.9);reveal(F,p,.34,.3);grille(F)(p)}
    st();for(const[a,z]of[[0,5.4],[7.9,F.L]]){mould(F,[[.34,Z.gc-.16],[.42,Z.gc],[.72,Z.gc+.12],[.72,Z.gc+.24],[.3,Z.gt]],a,z,{m0:0,m1:0});B.box(F,a,z,Z.gt-.02,7.25,-.3,.24,'flrt')}mt(MAT.YORK,[150,146,138]);poly([[-6.5,S0],[8,S0],[8,-20.9],[-6.5,-20.9]],6.7);
    mt(MAT.ASHLAR,STONE,.62);wall(F,5.2,8.1,Z.g,7.9,.5,[d]);for(const s of[5.2,8.1])B.q(F,[s,Z.g,-.4],[s,Z.g,.5],[s,7.9,.5],[s,7.9,-.4],[s<6?-1:1,0,0],'s');reveal(F,d,.5,.7);mt(MAT.PLAIN,[20,20,20]);back(F,d,-.18,.5);mt(MAT.ASHLAR,STONE,.55);for(const e of[-1,1]){B.box(F,6.65+e*1.3-.17,6.65+e*1.3+.17,3.2,7.5,.5,.72,'flrt')}mould(F,[[.5,7.45],[.66,7.5],[.66,7.7],[.9,7.84],[.9,7.96],[.2,8.02]],5.1,8.2,{m0:1,m1:1});
    const n=low?6:12;for(let i=0;i<n;i++){const f=x=>8+.85*(1-((x-6.65)/1.55)**2),a=5.1+3.1*i/n,b=5.1+3.1*(i+1)/n;B.q(F,[a,7.98,.55],[b,7.98,.55],[b,f(b),.55],[a,f(a),.55],[0,0,1]);B.q(F,[a,f(a),.9],[b,f(b),.9],[b,f(b)+.12,.9],[a,f(a)+.12,.9],[0,0,1]);B.q(F,[a,f(a)+.12,.9],[b,f(b)+.12,.9],[b,f(b)+.12,-.3],[a,f(a)+.12,-.3],[0,1,0],'t');B.q(F,[a,f(a),.9],[b,f(b),.9],[b,f(b),.5],[a,f(a),.5],[0,-1,0],'t',[.5,.5,.4,.4])}})}
const poly=(pts,h,up=1)=>B.poly(pts.map(p=>P(...p)),[],h,up,ctx.triF);
// ------------------------------------------------------------- the low attics, set back over the pavilions
function attic(u0,v0,u1,v1,o={}){const pts=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],F=outline(ways(pts,['s','e','n','w']),18.2,23.4),top=o.t??Z.at;B.sel(...P((u0+u1)/2,(v0+v1)/2),'hero');
  for(const k in F){const f=F[k],L=f.L;if(o.skip?.includes(k))continue;bake(true,()=>{const sq=o.win?.[k]||[],ops=sq.map(q=>op(q[0],q[1],q[2],q[3]));st();if(o.rus)rust(f,0,L,18.7,top-.4,.47,0,{ops});else wall(f,0,L,18.7,top-.4,0,ops);for(const p of ops){st(.85);reveal(f,p,0,.35);glass(B,f,p.a,p.z,p.y0,p.y1,-.3,1,(seed+=37)&255,[70,68,62])}
      st();mould(f,[[.3,18.7],[.3,19.25],[.2,19.35],[.08,19.5],[0,19.55]]);mould(f,low?[[0,top-.5],[.4,top-.2],[.4,top],[-.2,top+.06]]:[[0,top-.52],[.07,top-.46],[.07,top-.38],[.28,top-.28],[.36,top-.24],[.36,top-.08],[.42,top],[-.2,top+.06]])});
    // sunk panel with a raised border
    if(!o.rus&&!sunk(f,o.win?.[k]))st();
    const C=o.con?.[k];if(C)for(const s of C)console(f,s<0?L+s:s,0)}
  ld(.9);bake(true,()=>poly(pts,top+.04));rail(pts.map(([a,b])=>[a+(a===u0?.5:-.5),b+(b===v0?.5:-.5)]),top+.04,o.rail)}
function sunk(f,w){if(low||w)return;const a=.95,z=f.L-.95,y0=19.9,y1=22.15;if(z-a<1)return;st(.9);for(const[s,t,p,q]of[[a,z,y0,y0+.1],[a,z,y1-.1,y1],[a,a+.1,y0,y1],[z-.1,z,y0,y1]])bar(f,s,t,p,q,.05,.05)}
function rail(pts,h,on){if(low||!on)return;mt(MAT.PLAIN,[150,150,146]);const n=pts.length;for(let i=0;i<n-(on===2?1:0);i++){const a=P(...pts[i]),b=P(...pts[(i+1)%n]),l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.round(l/2));for(const y of[.5,1])rod([...a,h+y],[...b,h+y],.018);for(let j=0;j<k;j++){const t=j/k,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;rod([x,z,h],[x,z,h+1],.02)}}}
function attics(){const oct=s=>[[s,.55,20.6,21.7]];
  attic(10,-25.6,21.6,-10.9,{con:{s:[.55,-.5],e:[.5]},rail:1,skip:['n']});attic(-23.3,-25.6,-11.6,-10.9,{con:{s:[.5,-.5],e:[.5]},win:{e:oct(4.6)},rail:1,skip:['n']});
  attic(10,10.9,21.6,26.1,{con:{n:[.5,-.5],e:[-.5]},rail:1,skip:['s']});attic(-21.9,10.9,-10.3,26.1,{con:{n:[.5,-.5]},rail:1,skip:['s']});
  // the shoulders beside the bow, channelled, with a window in the return and a slot in the front
  attic(21.6,-13.5,26.7,-8.55,{rus:1,t:23.2,skip:['w'],win:{s:[[2.1,.72,20.1,22.1]],e:[[2.5,.42,20.0,22.2]]}});attic(21.6,8.55,26.7,13.5,{rus:1,t:23.2,skip:['w'],win:{n:[[3,.72,20.1,22.1]],e:[[2.5,.42,20.0,22.2]]}});
  // chimney with its pots on the south-west attic
  {const c=[-15.2,-13.2];at(...c);bake(true,()=>{const q=[[c[0]-1.1,c[1]-.7],[c[0]+1.1,c[1]-.7],[c[0]+1.1,c[1]+.7],[c[0]-1.1,c[1]+.7]],W=ways(q,[0,1,2,3]);W.forEach((w,i)=>{const F=new Frame(w.p.map(p=>P(...p)),1,1);F.R=null;st(.95);B.panel(F,0,F.L,23,25.2,0);mould(F,[[0,25.0],[.16,25.1],[.16,25.4],[.3,25.5],[.3,25.75],[-.1,25.8]])});st(.8);poly(q,25.78);});mt(MAT.PLAIN,[170,140,104]);for(const x of[-.7,-.23,.24,.7])B.lathe(...P(c[0]+x,c[1]),[[.17,25.7],[.15,26.3],[.19,26.34],[.17,26.45],[.12,26.4]],7)}
  // roofs of the ring
  ld(.82);at(0,0);bake(true,()=>{const r=RING.flatMap(q=>Array.isArray(q[1][0])?q[1]:[q[1]]);poly(r,Z.bt-.02)})}
// ------------------------------------------------------------- the cross: four arms with open colonnades, shoulders with lunettes, and the cut corners between
const AR=10.7,AS=20.2,AE=25.35,AN=8.6;
const CROSS=[['S',[-AR,-AS]],['Se',[AR,-AS]],['c1',[11.2,-14.75]],['s1',[14.9,-10.95]],['t1',[21.5,-10.95]],['a1',[21.5,-AN]],['E',[AE,-AN]],['a2',[AE,AN]],['t2',[21.5,AN]],['s2',[21.5,10.95]],['c2',[14.9,10.95]],['Ne',[11.2,14.75]],['N',[AR,AS]],['Nw',[-AR,AS]],['c3',[-11.2,14.75]],['s3',[-14.9,10.95]],['t3',[-19.5,10.95]],['a3',[-19.5,AN]],['W',[-22.6,AN]],['a4',[-22.6,-AN]],['t4',[-19.5,-AN]],['s4',[-19.5,-10.95]],['c4',[-14.9,-10.95]],['Sw',[-11.2,-14.75]]];
function cross(){const F=outline(ways(CROSS.map(c=>c[1]),CROSS.map(c=>c[0])),18.4,31.4);
  for(const[k]of CROSS){const f=F[k],L=f.L,m=L/2;const p=f.at(m,0);B.sel(p[0],p[1],'hero');const front='SENW'.includes(k)&&k.length===1;
    bake(true,()=>{let ops=[],ex=null;
      if(k[0]==='c'){const o=op(m,1.55,22.9,26.0,{arch:1,rise:1.55,m:.0});o.round=1;ops=[]}
      if(k[0]==='s')ops=[op(m-(k==='s1'||k==='s3'?.3:-.3),1.3,26.3,27.6,{arch:1,m:.95,ms:.12})];
      if(k==='E')ops=[op(m,2.1,18.72,20.9,{arch:1,m:.7,ms:0})];
      if(k==='a1'||k==='a2')ops=[slot(m,27,28.1,.28)];
      // lower channelled wall to the string, then the wall above
      const lo=ops.filter(p=>p.y0<22.7),hi=ops.filter(p=>p.y0>=22.7),pt=.42;
      rust(f,0,L,Z.bt-.1,Z.u0,pt,0,{ops:lo});st();mould(f,low?[[0,Z.u0-.12],[.26,Z.u0+.1],[.26,Z.u0+.2],[0,Z.u0+.3]]:[[0,Z.u0-.14],[.08,Z.u0-.08],[.08,Z.u0],[.22,Z.u0+.08],[.28,Z.u0+.12],[.28,Z.u0+.22],[0,Z.u0+.32]]);
      if(front)colonnade(f,m,k);else rust(f,0,L,Z.u0+.2,Z.uc+.9,pt,0,{ops:hi});
      for(const p of ops){st(.85);if(p.slot){slots(f,[p],0);continue}reveal(f,p,0,.5);glass(B,f,p.a,p.z,p.y0,p.y1,-.46,1,(seed+=37)&255,[60,62,60],{arch:p.y1-p.sp});const c=(p.a+p.z)/2,r=(p.z-p.a)/2,n=low?9:17;
        // long voussoirs, each with its open joint
        for(let i=0;i<n;i++){const t=PI*(i+.04)/n,u=PI*(i+.96)/n,g=(i%2?.78:.95)*(p.m/.95)+r,Q=(v,q,e)=>[c+cos(v)*q,p.sp+sin(v)*(q-r+p.y1-p.sp),e];st();B.q(f,Q(t,r,0),Q(u,r,0),Q(u,g,0),Q(t,g,0),[0,0,1]);B.q(f,Q(t,g,-.07),Q(u,g,-.07),Q(u,g,0),Q(t,g,0),[cos((t+u)/2),sin((t+u)/2),0],'s')}
        st();B.box(f,p.a-.35,p.z+.35,p.y0-.14,p.y0,-.2,.14,'flrtb')}
      if(k[0]==='c')oculus(f,m,27.7);
      st();if(!front){const a=e0(f,0,.22),z=e1(f,L,.22);B.box(f,a,z,Z.uc+.5,Z.uc+.9,-.05,.22,'fb')}wall(f,0,L,Z.uc+.86,Z.uo+.02,.22);if(front)B.q(f,[0,Z.uc+.87,-.1],[L,Z.uc+.87,-.1],[L,Z.uc+.87,.22],[0,Z.uc+.87,.22],[0,-1,0],'t');mould(f,low?[[.22,Z.uo-.12],[.75,Z.uo+.25],[.8,Z.ut],[-.2,Z.ut+.06]]:[[.22,Z.uo-.16],[.27,Z.uo-.08],[.27,Z.uo+.06],[.32,Z.uo+.16],[.64,Z.uo+.22],[.64,Z.uo+.4],[.72,Z.uo+.46],[.82,Z.uo+.6],[.82,Z.ut],[-.2,Z.ut+.06]])});
    }
  // black pipes in the arms
  for(const k of['S','E','N','W']){const f=F[k];at2(f);for(const s of[f.L/2-Math.min(8.75,f.L/2-.5),f.L/2+Math.min(8.75,f.L/2-.5)])pipe(f,s,18.8,30.2,.2)}
  // roofs and the curved attics
  ld(.84);at(0,0);bake(true,()=>poly(CROSS.map(c=>c[1]),Z.ut+.02));armAttic(F.S,AS-14.3);armAttic(F.N,AS-14.3);armAttic(F.E,AE-14.3,1);armAttic(F.W,22.6-14.3)}
// front of an arm: six columns, the middle pairs either side of an arched window in a niche
function colonnade(f,m,k){const E=Math.min(1,(m-.3)/8.3),X=[1.25,2.42,4.2].map(x=>x*E),D=.55,y0=Z.us,y1=Z.uc,in0=m-5.35*E,in1=m+5.35*E,w=op(m,.62,24.9,27.9,{arch:1});
  for(const[a,z]of[[0,in0],[in1,f.L]])rust(f,a,z,Z.u0+.2,Z.uc+.1,.42,0,{});st();B.box(f,in0,in1,Z.u0+.2,y0,-D,.12,'ft');for(const s of[in0,in1])B.q(f,[s,y0,-D],[s,y0,0],[s,Z.uc+.9,0],[s,Z.uc+.9,-D],[s<m?1:-1,0,0],'s',[.6,.9,.9,.6]);
  const ops=[w,op(m-3.3*E,.34,26.2,27.6),op(m+3.3*E,.34,26.2,27.6)];for(const o of ops)o.m=.05;{const G={at:(s,d)=>f.at(s,d-D),breaks:f.breaks.bind(f),R:f.R,L:f.L,nx:f.nx,ny:f.ny,tx:f.tx,ty:f.ty};rust(G,in0,in1,y0,Z.uc+.9,.42,0,{ops});for(const o of ops){st(.85);reveal(G,o,0,.35);glass(B,G,o.a,o.z,o.y0,o.y1,-.3,1,(seed+=37)&255,[60,62,60],o.arch?{arch:.62}:{})}st();sweep(G,m,w.sp,[[.62,0],[.62,.08],[.82,.12],[.82,0]],0,PI,low?6:10);B.box(G,m-.95,m+.95,24.55,24.88,0,.3,'flrtb');for(const e of[-1,1])B.box(G,m+e*.72-.1,m+e*.72+.1,24.88,w.sp,0,.1,'flr')}
  B.q(f,[in0,Z.uc+.0,.3],[in1,Z.uc+.0,.3],[in1,Z.uc+.0,-D],[in0,Z.uc+.0,-D],[0,-1,0],'t',[.5,.5,.3,.3]);st();B.box(f,e0(f,0,.22),e1(f,f.L,.22),Z.uc,Z.uc+.92,-.1,.22,'fb');mould(f,[[.22,Z.uc+.5],[.3,Z.uc+.56],[.3,Z.uc+.64],[.22,Z.uc+.66]]);
  for(const e of[-1,1])for(const x of X){const s=m+e*x;if(low)column(B,f,s,-.12,.36,y0+.1,y1,{order:'ion',seg:8,cap:.5});else ionic(B,f,s,-.12,.36,y0+.1,y1,{cap:.5,pl:.1,half:1})}
  for(const e of[-1,1])for(const x of[5.72,7.35]){const s=m+e*x*E;if(low){st();B.box(f,s-.36,s+.36,y0,y1,0,.14,'flr');B.box(f,s-.45,s+.45,y1-.4,y1,0,.22,'flrb')}else ionPilaster(B,f,s,.7,y0+.05,y1,.14)}st()}
// the great round window in a cut corner
function oculus(f,c,h){const n=low?14:28;ld(.5);st();sweep(f,c,h,low?[[1.38,-.3],[1.38,.12],[1.8,.16],[1.8,0]]:[[1.38,-.3],[1.38,.1],[1.5,.1],[1.53,.04],[1.66,.08],[1.72,.18],[1.84,.18],[1.84,0]],0,2*PI,n);mt(MAT.PLAIN,[36,40,42]);const z=[];for(let i=0;i<n;i++){const t=i/n*2*PI,u=(i+1)/n*2*PI;B.q(f,[c,h,.02],[c+cos(t)*1.4,h+sin(t)*1.4,.02],[c+cos(u)*1.4,h+sin(u)*1.4,.02],[c+cos(u)*1.4,h+sin(u)*1.4,.02],[0,0,1],'f',[.8,.6,.6,.6])}mt(MAT.PLAIN,[92,96,92]);for(let i=-2;i<=2;i++){const x=i*.46,y=Math.sqrt(1.9-x*x);bar(f,c+x-.03,c+x+.03,h-y,h+y,.06,.03);bar(f,c-y,c+y,h+x-.03,h+x+.03,.055,.03)}st()}
// curved attic over an arm, running back to the drum as a barrel roof
function armAttic(f,dep,name){const m=f.L/2,E=Math.min(1,(m-.3)/8.3),w=5.3*E,bw=8.1*E,b0=Z.ut+.02,b1=32.55,y0=33.0,ye=34.05,yc=35.25,n=low?8:18,Y=x=>ye+(yc-ye)*(1-(x/w)**2)*(1+.0),B0=-.15;
  bake(true,()=>{st();B.box(f,m-bw,m+bw,b0,b1,-dep,B0,'flr');mould(f,low?[[B0,b1-.1],[B0+.34,b1+.2],[B0+.34,b1+.36],[B0-.2,b1+.42]]:[[B0,b1-.12],[B0+.1,b1-.06],[B0+.1,b1+.06],[B0+.3,b1+.18],[B0+.38,b1+.22],[B0+.38,b1+.36],[B0-.2,b1+.42]],m-bw,m+bw,{m0:1,m1:1});for(const e of[-1,1])B.box(f,e<0?m-bw-.35:m+bw-.1,e<0?m-bw+.1:m+bw+.35,b1+.05,b1+.4,-dep,B0,'flrtb');
    ld(.84);B.q(f,[m-bw,b1+.4,B0],[m+bw,b1+.4,B0],[m+bw,b1+.4,-dep],[m-bw,b1+.4,-dep],[0,1,0],'t');
    for(let i=0;i<n;i++){const a=-w+2*w*i/n,b=-w+2*w*(i+1)/n,d=B0-.25;st();B.q(f,[m+a,b1+.3,d],[m+b,b1+.3,d],[m+b,Y(b),d],[m+a,Y(a),d],[0,0,1]);const sl=(Y(b)-Y(a))/(b-a),l=Math.hypot(1,sl),N=[-sl/l,1/l,0];for(const[q0,d0,q1,d1,nn]of[[0,d,.1,d+.16,-1],[.1,d+.16,.14,d+.3,-.6],[.14,d+.3,.34,d+.3,0]])B.q(f,[m+a,Y(a)+q0-.1,d0],[m+b,Y(b)+q0-.1,d0],[m+b,Y(b)+q1-.1,d1],[m+a,Y(a)+q1-.1,d1],nn?[0,-.6,.8]:[0,0,1],'f',nn?[.55,.55,.7,.7]:null);ld(.84);B.q(f,[m+a,Y(a)+.24,d+.3],[m+b,Y(b)+.24,d+.3],[m+b,Y(b)+.24,-dep],[m+a,Y(a)+.24,-dep],N,'t')}
    st();for(const e of[-1,1]){const s=m+e*w;B.q(f,[s,b1+.3,B0-.25],[s,b1+.3,-dep],[s,ye+.24,-dep],[s,ye+.24,B0-.25],[e,0,0],'s');const a=m+e*(w+.62);B.box(f,a-.62,a+.62,b1+.4,y0+.95,B0-1.3,B0-.1,'flrt');B.box(f,a-.68,a+.68,y0+.8,y0+1,B0-1.35,B0-.02,'flrtb')}});
  if(!low){pl(.86);for(const e of[-1,1]){const a=m+e*(w+.45);for(let i=0;i<5;i++)lp(f,a+e*.12*(i%3),y0+.05+i*.2,.2,.13,.16,B0-.1,(i%2?1:-1)*e*.5);lp(f,a-e*.5,y0+.75,.22,.22,.16,B0-.2)}st(.92);sweep(f,m,Y(0)-.42-24,[[24,B0-.2],[24.07,B0-.2]],PI/2-w*.9/24,PI/2+w*.9/24,14)}
  if(name){const q=ctx.txt?.('METHODIST CENTRAL HALL','serif');if(q)sign(B,f,m-4.55,m+4.55,33.25,33.95,B0-.2,q,[22,24,28])}}
// ------------------------------------------------------------- eight-sided work over the crossing: four long sides, four cut corners of width c
const octo=(r,c)=>[[-(r-c),-r],[r-c,-r],[r,-(r-c)],[r,r-c],[r-c,r],[-(r-c),r],[-r,r-c],[-r,-(r-c)]];
// profile [[r,c,h],...]; smooth: normals run on along the profile
function shell(pr,o={}){const R=pr.map(([r,c,h])=>octo(r,c).map(p=>[...P(...p),h]));for(let i=0;i<8;i++){if(o.only&&!o.only(i))continue;const j=(i+1)%8,N=[];for(let k=0;k<pr.length-1;k++){const a=R[k][i],b=R[k][j],c=R[k+1][j],x=b[0]-a[0],y=b[1]-a[1],X=(R[k+1][i][0]+c[0]-a[0]-b[0])/2,Y=(R[k+1][i][1]+c[1]-a[1]-b[1])/2,H=c[2]-b[2];let n=[y*H,-x*H,x*Y-y*X];const l=Math.hypot(...n)||1;N.push(n.map(v=>v/l))}
    for(let k=0;k<pr.length-1;k++){const n0=o.smooth&&k?avg(N[k-1],N[k]):N[k],n1=o.smooth&&k<N.length-1?avg(N[k],N[k+1]):N[k],q=[R[k][i],R[k][j],R[k+1][j],R[k+1][i]],L=Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),ao=N[k][2]<-.5?.55:1,id=q.map((p,t)=>{const n=t<2?n0:n1;return B.v(p[0],p[1],p[2],n[0],n[1],n[2],t===0||t===3?-L/2:L/2,p[2],1/2048,1/2048,ao)});B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}}}
const avg=(a,b)=>{const n=[a[0]+b[0],a[1]+b[1],a[2]+b[2]],l=Math.hypot(...n)||1;return n.map(v=>v/l)};
// where the foot of each carved shell rests on the dome: distance from the axis, height
const SH=[15.287,42.514];
// outline of the dome: a flat arc from the lead base to the platform
const DB=[13.55,3.05,39.55],DT=[5.3,1.75,50.3],DBULGE=1.0;
const dome=t=>{const r=DB[0]+(DT[0]-DB[0])*t,h=DB[2]+(DT[2]-DB[2])*t,dx=DT[0]-DB[0],dh=DT[2]-DB[2],l=Math.hypot(dx,dh),b=DBULGE*4*t*(1-t);return[r+dh/l*b,DB[1]+(DT[1]-DB[1])*t,h-dx/l*b]};
function drum(){at(0,0);const W=octo(14.5,3.35),F=outline(ways(W,[0,1,2,3,4,5,6,7]),31,36.2);for(let i=0;i<8;i++){const f=F[i],L=f.L,m=L/2;at2(f);bake(true,()=>{if(i%2){rust(f,0,L,Z.ut,Z.oc-.1,.34,0)}else{st();wall(f,0,L,Z.ut,Z.oc,-.06);for(const[a,z]of[[0,1.7],[L-1.7,L]])rust(f,a,z,Z.ut,Z.oc-.1,.34,0,{l:a>0,r:a<=0})}
      st();mould(f,low?[[0,Z.oc-.15],[.5,Z.oc+.2],[.56,Z.ot-.06],[-.3,Z.ot]]:[[0,Z.oc-.18],[.1,Z.oc-.1],[.1,Z.oc],[.26,Z.oc+.1],[.48,Z.oc+.18],[.48,Z.oc+.34],[.58,Z.oc+.48],[.58,Z.ot-.06],[-.3,Z.ot]])});
    if(i%2){ // tablet with looped cloth
      st();B.box(f,m-1.3,m+1.3,32.75,34.75,-.1,.14,'flrtb');B.box(f,m-.75,m+.75,32.35,32.75,-.1,.14,'flrb');B.box(f,m-1.55,m+1.55,34.75,35.05,-.1,.26,'flrtb');if(!low){st(.9);for(const e of[-1,1]){bar(f,e<0?m-1.3:m+1.2,e<0?m-1.2:m+1.3,32.75,34.75,.2,.06);bar(f,e<0?m-1.3:m+.75,e<0?m-.75:m+1.3,32.75,32.85,.2,.06)}bar(f,m-.75,m+.75,32.35,32.45,.2,.06);fig('mchtable',f,m,.1,32.3)}}
    else for(const s of[2.35,L-2.35])pipe(f,s,31.3,34.7,-.06)}
  // moulded lead base
  at(0,0);bake(true,()=>{mt(MAT.LEAD,LEADC,.62);shell([[14.3,3.3,36],[14.3,3.3,36.35],[14.15,3.25,36.45],[14.05,3.2,37.75]]);ld(.84);shell([[14.05,3.2,37.75],[14.2,3.25,37.85],[14.42,3.3,38.15],[14.46,3.3,38.4],[14.3,3.27,38.5],[13.95,3.16,38.72],[13.95,3.16,38.95],[13.85,3.13,39.2],[13.72,3.1,39.3],[13.72,3.1,39.5],DB])});
  // the lead dome
  bake(true,()=>{ld(1.06);const n=low?8:16;shell(Array.from({length:n+1},(_,i)=>dome(i/n)),{smooth:1})});
  const side=(i,t,x,k=0)=>{const[r,c,h]=dome(t),[r1,c1,h1]=dome(Math.min(1,t+.02)),q=octo(r,c),a=q[i],b=q[(i+1)%8],q1=octo(r1,c1),a1=q1[i],b1=q1[(i+1)%8],e=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...e),n=[e[1]/l,-e[0]/l],dr=((a1[0]+b1[0])/2-(a[0]+b[0])/2)*n[0]+((a1[1]+b1[1])/2-(a[1]+b[1])/2)*n[1],dh=h1-h,g=Math.hypot(dr,dh)||1,N=[n[0]*dh/g,n[1]*dh/g,-dr/g];return{p:[a[0]+e[0]*x+N[0]*k,a[1]+e[1]*x+N[1]*k,h+N[2]*k],n:N,e:[e[0]/l,e[1]/l],l}};
  // standing seams, closing together as they climb
  if(!low)for(let i=0;i<8;i++){const K=i%2?[.28,.72]:Array.from({length:17},(_,k)=>(k+1)/18),n=10;for(const x of K){const row=[];for(let j=0;j<=n;j++){const s=side(i,j/n,x),w=.035,v=(e,k)=>{const q=P(s.p[0]+s.e[0]*e+s.n[0]*k,s.p[1]+s.e[1]*e+s.n[1]*k),N=[U[0]*(s.e[0]*e*20+s.n[0]*.6)+V[0]*(s.e[1]*e*20+s.n[1]*.6),U[1]*(s.e[0]*e*20+s.n[0]*.6)+V[1]*(s.e[1]*e*20+s.n[1]*.6),s.n[2]*.6],l=Math.hypot(...N);return B.v(q[0],q[1],s.p[2]+s.n[2]*k,N[0]/l,N[1]/l,N[2]/l,0,0,1/2048,1/2048,1)};row.push([v(-w,-.02),v(-w*.6,.06),v(w*.6,.06),v(w,-.02)])}B.c=LEADC.map(v=>v*.92);for(let j=0;j<n;j++)for(let k=0;k<3;k++){const a=row[j][k],b=row[j][k+1],c=row[j+1][k+1],d=row[j+1][k];B.tri(a,b,c);B.tri(a,c,d)}}}
  // the four round lights
  for(let i=0;i<8;i+=2){const s=side(i,.5,.5),n=[U[0]*[0,1,0,-1][i/2]+V[0]*[-1,0,1,0][i/2],U[1]*[0,1,0,-1][i/2]+V[1]*[-1,0,1,0][i/2]],c=P(0,0),t=[-n[1],n[0]],r=11.15,F=new Frame([[c[0]+n[0]*r-t[0]*2,c[1]+n[1]*r-t[1]*2],[c[0]+n[0]*r+t[0]*2,c[1]+n[1]*r+t[1]*2]]),h=45.75,N=low?12:26;F.R=null;ld(1);bake(true,()=>sweep(F,2,h,[[1.12,-.1],[1.12,.06],[1.3,.06],[1.33,.0],[1.42,.02],[1.5,-.1],[1.5,-4]],0,2*PI,N));mt(MAT.PLAIN,[74,86,80]);for(let k=0;k<N;k++){const a=k/N*2*PI,b=(k+1)/N*2*PI;B.q(F,[2,h,-.05],[2+cos(a)*1.14,h+sin(a)*1.14,-.05],[2+cos(b)*1.14,h+sin(b)*1.14,-.05],[2+cos(b)*1.14,h+sin(b)*1.14,-.05],[0,0,1],'f',[1,.7,.7,.7])}if(!low){mt(MAT.PLAIN,[120,126,118]);for(let k=-2;k<=2;k++){const x=k*.38,y=Math.sqrt(1.25-x*x);bar(F,2+x-.025,2+x+.025,h-y,h+y,-.01,.03);bar(F,2-y,2+y,h+x-.025,h+x+.025,-.015,.03)}}}
  // shells and garlands near the crown of each cut corner, and the dark urn with its reclining ornaments below
  for(let i=1;i<8;i+=2){const s=side(i,.5,.5),a=side(i,.5,0).p,b=side(i,.5,1).p,f0=(t,w=3)=>{const q=side(i,t,.5),c=q.p,A=P(c[0]-q.e[0]*w,c[1]-q.e[1]*w),C=P(c[0]+q.e[0]*w,c[1]+q.e[1]*w),F=new Frame([A,C]);F.R=null;return{F,h:c[2]}};
    const n=octo(14.3,3.3),c=[(n[i][0]+n[(i+1)%8][0])/2,(n[i][1]+n[(i+1)%8][1])/2],l=Math.hypot(...c),o=[c[0]/l,c[1]/l],q=P(c[0]+o[0]*.1,c[1]+o[1]*.1),sg=low?8:14;{const A=[-o[1],o[0]];if(!low){const a=P(o[0]*SH[0]-A[0],o[1]*SH[0]-A[1]),b=P(o[0]*SH[0]+A[0],o[1]*SH[0]+A[1]),F=new Frame([a,b]);F.R=null;fig('mchshell',F,1,-.02,SH[1],WEATH,1)}const a=P(c[0]-A[0],c[1]-A[1]),b=P(c[0]+A[0],c[1]+A[1]),F=new Frame([a,b]);F.R=null;fig('mchurn',F,1,-.15,Z.ot-.02,DARKM,1)}}
}
// ------------------------------------------------------------- platform, urns, lantern and the gilt star
function crown(){at(0,0);const sk=(r,c,m)=>{};bake(true,()=>{ld(.98);shell([[5.3,1.75,50.15],[5.42,1.78,50.3],[5.42,1.78,50.45],[5.2,1.72,50.6],[5.3,1.75,50.85],[5.3,1.75,51],[4.95,1.65,51.1]]);mt(MAT.LEAD,LEADC,.9);B.poly(octo(5,1.65).map(p=>P(...p)),[],51.08,1,ctx.triF)});
  const o=octo(4.85,1.6);for(let i=0;i<8;i++){const F=new Frame([P(...o[i]),P(...o[(i+1)%8])],Math.tan(PI/8),Math.tan(PI/8));F.R=null;const L=F.L;ld(i%2?.86:.8);if(i%2)B.box(F,0,L,51.05,52.45,-.3,0,'flrt'),B.box(F,.35,L-.35,51.3,52.2,0,.07,'flrtb');else{B.box(F,0,L,51.05,51.35,-.3,0,'ft');B.box(F,0,L,52.15,52.45,-.3,0,'fb');for(const[a,z]of[[0,1],[L-1,L]])B.box(F,a,z,51.3,52.2,-.3,0,'flr');const n=low?7:13;for(let k=0;k<n;k++){const s=1+(L-2)*(k+.5)/n;B.box(F,s-.09,s+.09,51.35,52.15,-.2,-.04,'flr')}mt(MAT.PLAIN,[40,42,44]);B.panel(F,1,L-1,51.35,52.15,-.28)}ld(.86);mould(F,[[0,52.4],[.12,52.46],[.12,52.58],[-.35,52.62]]);B.q(F,[0,51,-.32],[L,51,-.32],[L,52.6,-.32],[0,52.6,-.32],[0,0,-1])}
  for(let i=1;i<8;i+=2){const a=octo(4.7,1.55),c=P((a[i][0]+a[(i+1)%8][0])/2,(a[i][1]+a[(i+1)%8][1])/2);mt(MAT.PLAIN,SOOT,.84);B.lathe(...c,[[.34,52.5],[.4,52.7],[.26,52.85],[.34,53.0],[.52,53.45],[.64,53.75],[.64,53.88],[.44,53.95],[.5,54.15],[.36,54.35],[.3,54.6],[.17,54.75],[.12,54.98],[0,55.2]],low?6:12)}
  // lantern
  const sq=(r,h0,h1,k=1)=>{const q=[[-r,-r],[r,-r],[r,r],[-r,r]];return ways(q,[0,1,2,3]).map(w=>{const F=new Frame(w.p.map(p=>P(...p)),1,1);F.R=null;return F})},D=(k=1)=>mt(MAT.PLAIN,SOOT,k),M=(r,pr)=>{for(const F of sq(r))mould(F,pr)};
  bake(true,()=>{D(.9);M(2.55,[[.35,51.08],[.35,51.9],[.2,52.0],[.2,52.5],[.05,52.62],[.05,52.9],[-.1,53]]);for(const F of sq(2.3)){const m=F.L/2,w=op(m,.72,53.35,56.1);D();wall(F,0,F.L,52.9,57.4,0,[w]);reveal(F,w,0,.4);mt(MAT.PLAIN,[18,18,19]);back(F,w,-.38,.6);D(.92);for(const[a,z]of[[-.12,.62],[F.L-.62,F.L+.12]]){B.box(F,a,z,52.9,57.3,-.1,.14,'flr');B.box(F,a-.04,z+.04,56.95,57.3,-.1,.22,'flrb')}if(!low){for(const[a,z]of[[m-1.0,m-.86],[m+.86,m+1.0]])B.box(F,a,z,53.1,56.3,0,.07,'flr');B.box(F,m-.95,m+.95,56.1,56.28,0,.1,'flrb');B.box(F,m-.85,m+.85,53.9,54.0,-.1,.08,'ftb');for(let i=0;i<5;i++)B.box(F,m-.64+i*.32-.03,m-.64+i*.32+.03,53.35,53.9,-.06,0,'f')}
      D(.95);mould(F,low?[[0,57.2],[.7,57.75],[.78,58.15],[-.6,58.3]]:[[0,57.15],[.12,57.22],[.12,57.42],[.3,57.52],[.3,57.64],[.62,57.72],[.62,57.9],[.76,58.05],[.8,58.18],[-.6,58.3]])}
    M(1.95,[[.2,58.25],[.2,58.75],[.05,58.9],[.05,59.35],[.25,59.5],[.25,59.65],[-.2,59.75]]);M(1.5,[[.2,59.7],[.2,60.05],[0,60.2],[0,60.35],[.16,60.45],[.16,60.55],[-.3,60.65]]);M(1.05,[[.08,60.6],[0,60.75],[0,61.5],[.1,61.58],[.28,61.72],[.28,61.86],[-.3,61.95]]);poly([[-2.4,-2.4],[2.4,-2.4],[2.4,2.4],[-2.4,2.4]],58.28);poly([[-1,-1],[1,-1],[1,1],[-1,1]],61.94)});
  D(.9);B.lathe(...P(0,0),[[.95,61.9],[.98,62.05],[.9,62.2],[.84,62.55],[.6,62.95],[.3,63.15],[.3,63.3],[.18,63.4],[.14,63.75]],low?8:16);if(!low)for(let i=0;i<4;i++){const a=i*PI/2+PI/4,c=P(cos(a)*2.95,sin(a)*2.95);B.lathe(...c,[[.16,58.25],[.2,58.45],[.13,58.55],[.26,58.85],[.2,59.0],[.06,59.25],[0,59.5]],7)}
  // gilt ball and star
  const c=P(0,0);mt(MAT.PLAIN,GOLD);B.flag=12;B.lathe(...c,[[.14,63.75],[.2,63.9],[.3,64.15],[.46,64.5],[.5,64.7],[.5,64.78],[.4,64.98],[.24,65.12],[.14,65.25],[.1,65.55]],low?8:16);const h=66.25;for(const a0 of low?[PI/4]:[PI/4,-PI/4]){const d=[cos(a0),sin(a0)],F=new Frame([P(-d[0]*2,-d[1]*2),P(d[0]*2,d[1]*2)]);F.R=null;const n=low?8:14;for(let i=0;i<n;i++){const t=i/n*2*PI+PI/2,r=i%2?.56:.68,w=.09;for(const s of[1,-1])B.q(F,[2+cos(t+PI/2)*.05,h+sin(t+PI/2)*.05,0],[2+cos(t)*r+cos(t+PI/2)*w,h+sin(t)*r+sin(t+PI/2)*w,0],[2+cos(t)*r-cos(t+PI/2)*w,h+sin(t)*r-sin(t+PI/2)*w,0],[2-cos(t+PI/2)*.05,h-sin(t+PI/2)*.05,0],[0,0,s])}}B.lathe(...c,[[0,h-.2],[.18,h-.1],[.2,h],[.18,h+.1],[0,h+.2]],low?6:10);B.flag=0}
// ------------------------------------------------------------- plan
const inside=(x,y,e=0)=>{const[u,v]=loc(x,y);return u>-26.6-e&&u<29.3+e&&v>-27.1-e&&v<27.6+e};
export function plan(c){const D=c.D;for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='mch';
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],.8));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const k in c.inst||{})if(Array.isArray(c.inst[k]))c.inst[k]=c.inst[k].filter(q=>typeof q?.[0]!=='number'||!inside(q[0],q[1],.4));
  if(D.fence)D.fence=D.fence.filter(f=>!f[1]?.some?.(p=>inside(p[0],p[1],-.6)));if(D.gates)D.gates=D.gates.filter(g=>!inside(g[0],g[1],.3))}
function colliders(){const r=RING.flatMap(q=>Array.isArray(q[1][0])?q[1]:[q[1]]).filter(p=>!(p[1]===-20.9&&Math.abs(p[0])<9));for(let i=0;i<r.length;i++)ctx.colliders.push(['w',...P(...r[i]),...P(...r[(i+1)%r.length])])}
export function build(c){ctx=c;B=c.B;low=!!B.low;B.R=null;B.flag=0;B.ao=1;B.emis=0;seed=1;
  ring();recessFront();attics();cross();drum();crown();colliders();B.bake=false;B.flag=0}
