// St Clement Danes, Strand (Christopher Wren, 1680-82; the upper tower and steeple by James Gibbs, 1719; gutted in 1941 and restored for the Royal Air Force, 1958).
// Set out from eight matched photographs, the map's outline and the laser survey. Local axes: s to the south (right, as you face the west door), y in from the west front along the nave. Heights are metres above sea level.
import{MAT,Frame,rng}from'./builder.js?v=aeb3b9e0';
import{glass,sign}from'./facade.js?v=aeb3b9e0';
import{corinthian,lump,swag}from'./orders.js?v=aeb3b9e0';
import{scansIn}from'./scanned.js?v=aeb3b9e0';
import{clementYard,yardPlan,yardGround}from'./lm_clement_yard.js?v=aeb3b9e0';
const O=[587.99,365.73],A=[.98213,.18819],T=[.18819,-.98213];
export const P=(s,y)=>[O[0]+T[0]*s+A[0]*y,O[1]+T[1]*s+A[1]*y],loc=(x,y)=>{const a=x-O[0],b=y-O[1];return[a*T[0]+b*T[1],a*A[0]+b*A[1]]};
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,K8=Math.tan(PI/8);
const PORT=[197,191,177],WARM=[196,186,166],LEAD=[134,142,150],ROOF=[96,98,102],GOLD=Object.assign([226,172,70],{mt:.95}),DK=[20,20,21],IRON=[24,25,27],DOOR=[24,21,20],BLUE=[74,112,128];
// the ladder of levels
const G0=13.3,NS=18.86,NC=24.4,NP=25.5,HK=33.9,HS=36.06,HC=39.92,S1=41.0,C1=45.2,S2=46.35,C2=49.7,S3=51.08,C3=53.95,YT=2.98,W=2.88;
let ctx,B,low,seed=1;
const mt=(m,c)=>{B.m=m;B.c=c;B.flag=0},st=(k=1)=>mt(MAT.ASHLAR,PORT.map(v=>v*k)),wm=(k=1)=>mt(MAT.ASHLAR,WARM.map(v=>v*k));
const soot=(k=.86)=>mt(MAT.ASHLAR,[PORT[0]*k,PORT[1]*k*.99,PORT[2]*k*.98]);
const at=(s,y,k='hero')=>B.sel(...P(s,y),k);
const bake=f=>{const o=B.bake;B.bake=true;f();B.bake=o};
const fr=(a,b,hb,ht,k0=0,k1=0,res=.6)=>{const F=new Frame([P(...a),P(...b)],k0,k1);if(ht>hb){const R=B.rect(F.L,ht-hb,res);R.y0=hb;R.pts=F.p;F.R=R}return F};
const poly=(pts,h,up=1,o)=>B.poly(pts.map(p=>P(...p)),[],h,up,ctx.triF,o);
const lathe=(s,y,pr,n=12,o)=>B.lathe(...P(s,y),pr,n,o);
// ------------------------------------------------------------- walls with openings
// opening: {a,z,y0,sp,y1,seg,D,fill}: y1>sp gives a round head, or a shallow segment with seg
const head=(p,n)=>{const c=(p.a+p.z)/2,r=(p.z-p.a)/2,R=p.y1-p.sp,o=[];if(R<.01)return[[p.a,p.sp],[p.z,p.sp]];
  if(p.seg){const q=(r*r+R*R)/(2*R),t0=Math.asin(r/q),h=p.y1-q;for(let i=0;i<=n;i++){const t=-t0+2*t0*i/n;o.push([c+sin(t)*q,h+cos(t)*q])}}else for(let i=0;i<=n;i++){const t=PI-PI*i/n;o.push([c+cos(t)*r,p.sp+sin(t)*R])}return o};
const nh=p=>{const r=(p.z-p.a)/2;return p.y1-p.sp<.01?1:p.seg?(low?3:6):low?(r<.4?4:6):r<.3?6:r<.6?8:12};
const op=(c,hw,y0,y1,o={})=>({a:c-hw,z:c+hw,y0,y1,sp:y1-(o.r??hw),...o});
function wall(F,a,z,h0,h1,ops=[],d=0,ao=null){const X=[a,z];for(const p of ops)for(const x of[p.a,p.z])if(x>a+.01&&x<z-.01)X.push(x);X.sort((p,q)=>p-q);
  for(let i=0;i<X.length-1;i++){const x0=X[i],x1=X[i+1];if(x1-x0<.004)continue;let y=h0;for(const p of ops.filter(p=>p.a<x0+.005&&p.z>x1-.005).sort((p,q)=>p.y0-q.y0)){if(p.y0>y+.005)B.panel(F,x0,x1,y,p.y0,d,ao);if(p.round){const c=(p.a+p.z)/2,r=(p.z-p.a)/2,h=(p.y0+p.y1)/2,n=low?4:8;for(let k=0;k<n;k++){const t=PI-PI*k/n,u=PI-PI*(k+1)/n,s=c+cos(t)*r,e=c+cos(u)*r;B.q(F,[s,h+sin(t)*r,d],[e,h+sin(u)*r,d],[e,p.y1,d],[s,p.y1,d],[0,0,1],'f',ao);B.q(F,[s,h-sin(t)*r,d],[e,h-sin(u)*r,d],[e,p.y0,d],[s,p.y0,d],[0,0,1],'f',ao)}}
      else if(p.y1>p.sp+.01){const H=head(p,nh(p));for(let k=0;k<H.length-1;k++){const[s,u]=H[k],[e,v]=H[k+1];B.q(F,[s,u,d],[e,v,d],[e,p.y1,d],[s,p.y1,d],[0,0,1],'f',ao)}}y=p.y1}
    if(h1>y+.005)B.panel(F,x0,x1,y,h1,d,ao)}}
function reveal(F,p,d=0,D=p.D??.3){const w=[.8,.5,.5,.85];if(p.round){const c=(p.a+p.z)/2,r=(p.z-p.a)/2,h=(p.y0+p.y1)/2,n=low?8:16;for(let i=0;i<n;i++){const t=i*2*PI/n,u=(i+1)*2*PI/n,m=(t+u)/2;B.q(F,[c+cos(t)*r,h+sin(t)*r,d],[c+cos(u)*r,h+sin(u)*r,d],[c+cos(u)*r,h+sin(u)*r,d-D],[c+cos(t)*r,h+sin(t)*r,d-D],[-cos(m),-sin(m),0],'s',[.75,.75,.45,.45])}return}
  B.q(F,[p.a,p.y0,d],[p.a,p.y0,d-D],[p.a,p.sp,d-D],[p.a,p.sp,d],[1,0,0],'s',w);B.q(F,[p.z,p.y0,d],[p.z,p.y0,d-D],[p.z,p.sp,d-D],[p.z,p.sp,d],[-1,0,0],'s',w);B.q(F,[p.a,p.y0,d],[p.z,p.y0,d],[p.z,p.y0,d-D],[p.a,p.y0,d-D],[0,1,0],'t',[1,1,.6,.6]);
  const H=head(p,nh(p));for(let i=0;i<H.length-1;i++){const[s,u]=H[i],[e,v]=H[i+1],l=hyp(e-s,v-u);B.q(F,[s,u,d],[e,v,d],[e,v,d-D],[s,u,d-D],[(v-u)/l,-(e-s)/l,0],'s',[.7,.7,.4,.4])}}
function pane(F,p,d,ty=10,c=[60,62,62]){glass(B,F,p.a,p.z,p.y0,p.y1,d,ty,(seed+=37)&255,c,p.seg||p.y1-p.sp<.01?{}:{arch:p.y1-p.sp})}
function dark(F,p,d,c=DK){mt(MAT.PLAIN,c);if(p.sp>p.y0)B.panel(F,p.a,p.z,p.y0,p.sp,d,[.7,.7,.5,.5]);const H=head(p,nh(p));if(p.y1>p.sp+.01)for(let k=0;k<H.length-1;k++){const[s,u]=H[k],[e,v]=H[k+1];B.q(F,[s,p.sp-.001,d],[e,p.sp-.001,d],[e,v,d],[s,u,d],[0,0,1],'f',[.5,.5,.4,.4])}}
// a moulding swept along a path in the plane of the wall; the profile is [[outwards from the path, forward],...]
function trim(F,path,pr,cl=0){const n=path.length,N=[];for(let i=0;i<n;i++){const g=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=hyp(dx,dy)||1;return[-dy/l,dx/l]},p=i?g(path[i-1],path[i]):cl?g(path[n-2],path[0]):null,q=i<n-1?g(path[i],path[i+1]):cl?g(path[0],path[1]):null;if(!p||!q){N.push(p||q);continue}const x=p[0]+q[0],y=p[1]+q[1],k=2/Math.max(.35,x*x+y*y);N.push([x*k,y*k])}
  for(let i=0;i<n-1;i++){const dx=path[i+1][0]-path[i][0],dy=path[i+1][1]-path[i][1],l=hyp(dx,dy);if(l<1e-4)continue;const ux=-dy/l,uy=dx/l;for(let j=0;j<pr.length-1;j++){const[o0,d0]=pr[j],[o1,d1]=pr[j+1],m=hyp(o1-o0,d1-d0)||1,nn=-(d1-d0)/m,nd=(o1-o0)/m,Q=(k,o,d)=>[path[k][0]+N[k][0]*o,path[k][1]+N[k][1]*o,d];const k=nn<-.5?.6:nn*uy<-.3?.6:.95;B.q(F,Q(i,o0,d0),Q(i+1,o0,d0),Q(i+1,o1,d1),Q(i,o1,d1),[ux*nn,uy*nn,nd],Math.abs(nd)>.6?'f':'s',[k,k,k,k])}}}
// architrave round an opening: two fasciae and a fillet
const arch=(F,p,t=.27,d=.1,foot=p.y0)=>{const H=head(p,nh(p));trim(F,[[p.a,foot],...H,[p.z,foot]],low?[[0,d*.7],[t,d]]:[[0,0],[0,d*.55],[t*.42,d*.55],[t*.44,d*.75],[t*.78,d*.75],[t*.82,d*1.15],[t,d*1.15],[t,0]])};
const ringM=(F,c,h,r,t,d)=>{const n=low?10:24,Q=[];for(let i=0;i<=n;i++){const a=PI-i*2*PI/n;Q.push([c+cos(a)*r,h+sin(a)*r])}trim(F,Q,low?[[0,d],[t,d]]:[[0,-.02],[0,d*.6],[t*.5,d*.6],[t*.56,d],[t,d],[t,0]],1)};
// keystone: a wedge from y0 to y1
function key(F,c,y0,y1,w0,w1,d){B.q(F,[c-w0,y0,d],[c+w0,y0,d],[c+w1,y1,d],[c-w1,y1,d],[0,0,1]);if(low)return;B.q(F,[c-w0,y0,0],[c-w0,y0,d],[c-w1,y1,d],[c-w1,y1,0],[-1,0,0],'s');B.q(F,[c+w0,y0,0],[c+w0,y0,d],[c+w1,y1,d],[c+w1,y1,0],[1,0,0],'s');B.q(F,[c-w0,y0,0],[c+w0,y0,0],[c+w0,y0,d],[c-w0,y0,d],[0,-1,0],'t',[.5,.5,.5,.5]);B.q(F,[c-w1,y1,d],[c+w1,y1,d],[c+w1,y1,0],[c-w1,y1,0],[0,1,0],'t')}
// cornice profile of height h and reach x standing on y (its foot), d forward
const corn=(d,y,h,x)=>low?[[d,y],[d+x*.4,y+h*.35],[d+x,y+h*.6],[d+x,y+h*.95],[d-.02,y+h]]:[[d,y],[d+x*.12,y+h*.05],[d+x*.16,y+h*.2],[d+x*.36,y+h*.36],[d+x*.4,y+h*.44],[d+x*.8,y+h*.5],[d+x*.8,y+h*.72],[d+x*.86,y+h*.76],[d+x,y+h*.95],[d+x,y+h],[d-.02,y+h+.05]];
// segmental or peaked hood on two scrolled brackets
function hood(F,c,w,y,rise,x,seg,t=.2){const n=seg?(low?5:10):2,Q=[];if(seg)Q.push([c-w,y],[c-w+.3,y]);for(let i=0;i<=n;i++){const u=i/n;Q.push(seg?[c-(w-.3)+2*(w-.3)*u,y+rise*sin(PI*u)**.8]:[c-w+2*w*u,y+rise*(1-Math.abs(2*u-1))])}if(seg)Q.push([c+w-.3,y],[c+w,y]);bake(()=>trim(F,Q,low?[[-.02,0],[0,x],[t,x],[t,0]]:[[-.05,0],[0,x*.45],[.05,x*.5],[.06,x*.9],[t*.7,x*.92],[t,x],[t+.02,0]]));return Q}
function console_(F,s,y0,y1,x,w=.1){if(low)return B.box(F,s-w,s+w,y0,y1,0,x*.7,'flrb');const H=y1-y0,pr=[[.02,y0],[x*.3,y0+H*.04],[x*.42,y0+H*.2],[x*.3,y0+H*.38],[x*.5,y0+H*.55],[x*.85,y0+H*.66],[x*.95,y0+H*.85],[x*.9,y1]];for(let i=0;i<pr.length-1;i++){const[a,b]=pr[i],[c,d]=pr[i+1],l=hyp(c-a,d-b);B.q(F,[s-w,b,a],[s+w,b,a],[s+w,d,c],[s-w,d,c],[0,-(c-a)/l,(d-b)/l],'f',[.8,.8,.95,.95]);for(const e of[-1,1])B.q(F,[s+e*w,b,0],[s+e*w,b,a],[s+e*w,d,c],[s+e*w,d,0],[e,0,0],'s',[.6,.9,.9,.6])}}
const urnA=(s,y,h,k=1)=>{st(.97);lathe(s,y,[[.2,h],[.2,h+.06],[.09,h+.1],[.07,h+.19],[.13,h+.25],[.24,h+.36],[.285,h+.52],[.27,h+.62],[.31,h+.64],[.31,h+.69],[.17,h+.74],[.085,h+.82],[.08,h+.88],[.14,h+.94],[.155,h+1.03],[.085,h+1.2],[0,h+1.34]].filter((_,i)=>!low||i%3===0||i===16).map(p=>[p[0]*k,h+(p[1]-h)*k]),low?6:12)};
const urnB=(s,y,h,k=1)=>{st(.97);lathe(s,y,[[.14,h],[.14,h+.05],[.06,h+.1],[.06,h+.17],[.15,h+.26],[.2,h+.4],[.19,h+.48],[.22,h+.5],[.21,h+.55],[.07,h+.64],[.06,h+.7],[.12,h+.77],[0,h+1.0]].filter((_,i)=>!low||i%3===0||i===12).map(p=>[p[0]*k,h+(p[1]-h)*k]),low?6:10)};
const urnC=(s,y,h,k=1)=>{st(.95);lathe(s,y,[[.09,h],[.06,h+.06],[.08,h+.14],[.21,h+.22],[.25,h+.3],[.24,h+.36],[.15,h+.44],[.08,h+.47],[.07,h+.56],[.09,h+.58],[.05,h+.7],[0,h+.76]].filter((_,i)=>!low||i%3===0||i===11).map(p=>[p[0]*k,h+(p[1]-h)*k]),low?6:10)};
// ------------------------------------------------------------- the body of the church: one outline, from the south-west corner round the apse to the north-west
const BODY={};
function outline(){const Q=[],arcs=[],ang=(c,r,a0,a1,stops)=>{const S=[a0,...stops,a1],o=[];for(let i=0;i<S.length-1;i++){const n=Math.max(1,Math.round(Math.abs(S[i+1]-S[i])*r/.75)),w=stops.length&&i%2===1;for(let k=(i?1:0);k<=(w?1:n);k++)o.push(S[i]+(S[i+1]-S[i])*k/(w?1:n))}return o.map(t=>[c[0]+cos(t)*r,c[1]+sin(t)*r,t])};
  const H=.0174533,w2=(r,m,hw)=>[m-hw/r,m+hw/r];
  Q.push([10.09,6.45]);Q.push([10.33,27.18]);
  const S=ang([1.48,27.19],8.41,4*H,59.6*H,w2(8.41,34*H,1.2));BODY.iS=Q.length;for(const q of S)Q.push(q);
  const Ap=ang([.41,34.57],5.33,10*H,174*H,[...w2(5.33,41*H,.95),...w2(5.33,90*H,2.1),...w2(5.33,139*H,.95)]);BODY.iA=Q.length;for(const q of Ap)Q.push(q);
  const N=ang([-1.04,26.52],9.12,115*H,172*H,w2(9.12,144*H,1.25));BODY.iN=Q.length;for(const q of N)Q.push(q);
  Q.push([-10.71,27.53]);Q.push([-10.47,6.51]);
  const F=new Frame(Q.map(q=>P(q[0],q[1])),1,1),R=B.rect(F.L,13.2,.7);R.y0=G0;R.pts=F.p;F.R=R;
  // round the curves the light turns smoothly
  const at0=F.at.bind(F),ta=Q.map(q=>q[2]??null);F.at=(s,d)=>{const r=at0(s,d);let i=0;while(i<F.S.length-2&&s>F.S[i+1]+1e-6)i++;const a=ta[i],b=ta[i+1];if(a!=null&&b!=null&&Math.abs(b-a)<.9){const t=a+(b-a)*Math.max(0,Math.min(1,(s-F.S[i])/(F.S[i+1]-F.S[i]))),c=cos(t),n=sin(t);r[4]=T[0]*c+A[0]*n;r[5]=T[1]*c+A[1]*n;r[2]=-r[5];r[3]=r[4]}return r};
  BODY.F=F;BODY.Q=Q;const mid=(i0,i1,t)=>{for(let i=i0;i<i1-1;i++){const a=Q[i][2],b=Q[i+1][2];if(a<=t+1e-6&&b>=t-1e-6)return(F.S[i]+F.S[i+1])/2}};
  BODY.cS=mid(BODY.iS,BODY.iA,34*H);BODY.cA=[37.5,90,142.5].map(t=>mid(BODY.iA,BODY.iN,t*H));BODY.cN=mid(BODY.iN,BODY.iN+N.length,144*H);BODY.s0N=F.S[Q.length-2];BODY.LN=F.L}
const BAY=[9.2,12.97,16.77,20.6,24.4],yS=y=>y-6.45,yN=y=>BODY.s0N+(27.53-y);
// upper window: round head, leaded; eared architrave running down to the string course, a sunk panel under the sill
const U=(c,hw=.88)=>op(c,hw,19.75,23.27),Lw=(c,o={})=>({a:c-.87,z:c+.87,y0:16.12,sp:17.76,y1:18.17,seg:1,...o});
function upper(F,p,o={}){st();reveal(F,p);if(o.tym){pane(F,{...p,y1:22.2,sp:22.2},-.3);st(.97);const H=head(p,nh(p));for(let k=0;k<H.length-1;k++){const[s,u]=H[k],[e,v]=H[k+1];B.q(F,[s,22.5,-.14],[e,22.5,-.14],[e,v,-.14],[s,u,-.14],[0,0,1],'f',[.9,.9,.6,.6])}st();B.mould(F,p.a,p.z,[[-.3,22.2],[-.14,22.2],[-.14,22.34],[-.08,22.38],[-.02,22.48],[-.14,22.54]],{m0:0,m1:0});for(const e of[-1,1]){const x=e<0?p.a:p.z-.11;B.box(F,x,x+.11,19.75,22.2,-.3,-.16,'flr')}}else pane(F,p,-.3);st(1.01);arch(F,p,.27,.1,NS+.02);const c=(p.a+p.z)/2,hw=(p.z-p.a)/2;B.box(F,p.a-.02,p.z+.02,p.y0-.12,p.y0,-.05,.06,'ftb');
  if(!low){for(const e of[-1,1]){const x=c+e*(hw+.3),a=Math.min(x,x+e*.09),z=Math.max(x,x+e*.09);B.box(F,a,z,p.sp-.45,p.sp+.02,0,.09,'flrtb')}B.box(F,p.a+.1,p.z-.1,NS+.14,p.y0-.2,0,.03,'flrtb')}
  if(o.key)key(F,c,p.y1+.05,NC-.66,.14,.19,.17);if(o.swag&&!low){st(.9);for(const e of[-1,1]){for(let i=0;i<4;i++)lump(B,F,c+e*(hw+.33),23.55-i*.24,.1-.012*i,.13,.1);}swag(B,F,c,23.72,hw+.3,-.0,.085,5);swag(B,F,c-.48,23.62,.42,.16,.085,5);swag(B,F,c+.48,23.62,.42,.16,.085,5);lump(B,F,c,23.55,.15,.17,.17)}}
function lower(F,p){st();reveal(F,p);pane(F,p,-.3);st(1.01);arch(F,p,.25,.1);B.box(F,p.a-.33,p.z+.33,p.y0-.17,p.y0,-.02,.16,'flrtb');key(F,(p.a+p.z)/2,p.y1+.02,NS-.3,.1,.14,.16)}
function body(){const F=BODY.F,L=F.L;at(0,18);
  const SU=BAY.map(y=>U(yS(y))),NU=BAY.map(y=>U(yN(y))),SL=BAY.slice(1).map(y=>Lw(yS(y))),NL=BAY.slice(1).map(y=>Lw(yN(y)));
  const dS={a:yS(9.2)-.87,z:yS(9.2)+.87,y0:13.75,sp:16.95,y1:16.95},dN=op(yN(9.1),.62,13.75,16.45),cS=[U(BODY.cS),Lw(BODY.cS)],cN=[U(BODY.cN,.9),{a:BODY.cN-.97,z:BODY.cN+.97,y0:13.75,sp:17.55,y1:18.05,seg:1}];
  const aU=[U(BODY.cA[0],.68),op(BODY.cA[1],1.45,19.2,23.3),U(BODY.cA[2],.68)],aL=[Lw(BODY.cA[0],{a:BODY.cA[0]-.66,z:BODY.cA[0]+.66}),Lw(BODY.cA[2],{a:BODY.cA[2]-.66,z:BODY.cA[2]+.66})];
  st();bake(()=>wall(F,0,L,G0,NP,[...SU,...SL,dS,...cS,...aU,...aL,...cN,...NU,...NL,dN]));
  // plinth, string course, cornice and blocking course
  bake(()=>{B.mould(F,0,L,low?[[.1,G0],[.1,14.02],[0,14.1]]:[[.1,G0],[.1,14.0],[.06,14.06],[0,14.1]]);B.mould(F,0,L,low?[[0,NS-.28],[.13,NS-.2],[.13,NS],[0,NS+.03]]:[[0,NS-.34],[.04,NS-.32],[.06,NS-.24],[.15,NS-.19],[.15,NS-.02],[.13,NS],[0,NS+.04]]);soot();for(const[a,z,o]of[[0,aU[1].a-.65,{m1:0}],[aU[1].z+.65,L,{m0:0}]])B.mould(F,a,z,corn(0,NC-.66,.66,.42),o);st();B.mould(F,0,L,[[.05,NC],[.05,NP-.16],[.11,NP-.13],[.11,NP-.02],[.06,NP+.02],[-.35,NP+.02]])});
  B.mould(F,0,L,[[-.35,NP+.02],[-.35,NC]].map(p=>p),{m0:0,m1:0});
  SU.forEach(p=>upper(F,p,{swag:1}));NU.forEach(p=>upper(F,p,{key:1}));upper(F,cS[0],{key:1});upper(F,cN[0],{key:1});upper(F,aU[0],{key:1,tym:1});upper(F,aU[2],{key:1,tym:1});[...SL,...NL,cS[1],...aL].forEach(p=>lower(F,p));
  east(F,aU[1]);
  // piers and pipes where the walls change direction
  st();const pil=(a,z,h0=G0)=>{B.box(F,a,z,h0,NS-.3,0,.1,'flr');B.box(F,a,z,NS+.03,NC-.6,0,.1,'flr')};pil(.0,.62);pil(yS(14.5),yS(15.25));pil(yS(26.5),yS(27.17));pil(yN(27.5),yN(26.83));pil(yN(15.3),yN(14.55));pil(L-.62,L);
  for(const[a,z]of[[0,.9],[yS(26.3),yS(27.18)],[yN(27.53),yN(26.6)],[L-.9,L]]){B.box(F,a,z,NC,NP+.02,0,.16,'flr');B.box(F,a-.04,z+.04,NP+.02,NP+.2,-.45,.22,'flrtb');B.q(F,[a,NC,-.4],[z,NC,-.4],[z,NP+.05,-.4],[a,NP+.05,-.4],[0,0,-1])}
  mt(MAT.PLAIN,IRON);for(const s of[yN(27.9),F.S[BODY.iA]-.25,F.S[BODY.iN]+.25]){B.box(F,s-.065,s+.065,13.5,23.3,.03,.16,'flr');B.box(F,s-.14,s+.14,23.25,23.6,.02,.26,'flrtb');if(!low)for(let h=14.6;h<23;h+=1.8)B.box(F,s-.15,s+.15,h-.06,h+.06,0,.2,'flrtb')}
  // south door, under a flat hood
  st();reveal(F,dS,0,.35);arch(F,dS,.24,.1,13.75);B.box(F,dS.a-.24,dS.z+.24,17.2,17.5,0,.08,'flr');bake(()=>B.mould(F,dS.a-.5,dS.z+.5,corn(0,17.5,.34,.38),{m0:0,m1:0}));mt(MAT.LEAD,LEAD);B.box(F,dS.a-.5,dS.z+.5,17.84,17.89,0,.36,'flrt');leaves(F,dS,-.33,4,1);
  // north door, round-headed under a pediment on brackets
  st();reveal(F,dN,0,.35);arch(F,dN,.2,.09,13.75);leaves(F,dN,-.33,3,0);st();const cn=(dN.a+dN.z)/2;B.box(F,cn-1.02,cn-.86,13.6,16.6,0,.08,'flr');B.box(F,cn+.86,cn+1.02,13.6,16.6,0,.08,'flr');bake(()=>{B.mould(F,cn-1.4,cn+1.4,corn(0,16.78,.24,.36),{m0:0,m1:0});hood(F,cn,1.44,17.02,.62,.38,0,.14)});B.q(F,[cn-1.35,17.0,.05],[cn+1.35,17.0,.05],[cn,17.6,.05],[cn,17.6,.05],[0,0,1],'f',[.7,.7,.5,.5]);for(const e of[-1,1])console_(F,cn+e*1.0,16.2,16.8,.3);
  // the walled-up north-east doorway with its slate tablet
  {const p=cN[1],c=BODY.cN;st();reveal(F,p,0,.3);arch(F,p,.27,.11,13.6);key(F,c,p.y1+.02,NS-.3,.1,.14,.16);pane(F,{a:p.a,z:p.z,y0:16.35,sp:p.y1,y1:p.y1},-.28);st();B.panel(F,p.a,p.z,13.5,16.35,-.26);B.mould(F,p.a,p.z,[[-.26,16.0],[-.08,16.03],[-.06,16.2],[0,16.24],[0,16.34],[-.26,16.37]],{m0:0,m1:0});for(const e of[-1,1]){const q=F.at(c+e*.83,-.13);B.lathe(q[0],q[1],[[.13,13.7],[.13,13.86],[.1,13.92],[.095,15.8],[.13,15.88],[.13,16.0]],low?6:12)}mt(MAT.SLATE,[62,66,70]);B.box(F,c-.64,c+.64,13.8,15.86,-.26,-.2,'flrt');
    if(!low)['ST CLEMENT DANES','BUILT BY THE DANISH COMMUNITY','IN THE NINTH CENTURY AND REBUILT','BY WILLIAM THE CONQUEROR','BUILT AGAIN BY','SIR CHRISTOPHER WREN IN 1681','THE STEEPLE ADDED BY','JAMES GIBBS IN 1719'].forEach((t,i)=>{const q=ctx.txt?.(t,'serif');if(q){const h=i?.075:.11;sign(B,F,c-(i?.5:.52),c+(i?.5:.52),15.5-i*.15,15.5-i*.15+h,-.193,q,[168,168,162])}})}
  scars(F)}
function leaves(F,p,d,n,sq){mt(MAT.PLAIN,DOOR);const c=(p.a+p.z)/2;if(sq)B.panel(F,p.a,p.z,p.y0,p.sp,d,[.8,.8,.55,.55]);else dark(F,p,d,DOOR);if(low)return;const H=(p.sp-p.y0-.2)/n,w=(p.z-p.a)/2;mt(MAT.PLAIN,DOOR.map(v=>v*1.25));for(const e of[-1,1])for(let i=0;i<n;i++)B.box(F,c+e*w*.5-w*.36,c+e*w*.5+w*.36,p.y0+.16+i*H,p.y0+.04+(i+1)*H,d,d+.03,'flrtb');mt(MAT.PLAIN,DK);B.box(F,c-.012,c+.012,p.y0,p.sp,d,d+.035,'f')}
// the middle of the apse: a flat-faced centrepiece with a tall blank panel below and the great window above
function east(F0,p){st();reveal(F0,p,0,.35);pane(F0,p,-.35,10,[84,84,80]);st(1.01);arch(F0,p,.3,.14);const y=39.47,c=3.2,w=2.6,F=fr([.41+c,y],[.41-c,y],G0,NP,0,0);st();
  // tall base: plinth, sunk panel, crowning moulding
  bake(()=>{B.box(F,c-w,c+w,G0,14.5,-.6,.74,'flr');B.mould(F,c-w,c+w,[[.74,14.45],[.74,14.5],[.64,14.58],[.54,14.66],[.5,14.84]],{m0:0,m1:0});for(const[a,z,h0,h1]of[[c-w,c-w+.42,14.7,NS-.34],[c+w-.42,c+w,14.7,NS-.34],[c-w+.42,c+w-.42,NS-.75,NS-.34],[c-w+.42,c+w-.42,14.7,15.1]])B.box(F,a,z,h0,h1,-.6,.5,'flrtb');
    B.mould(F,c-w,c+w,[[.5,NS-.36],[.54,NS-.33],[.57,NS-.25],[.7,NS-.19],[.7,NS-.02],[.6,NS],[-.1,NS+.08]],{m0:0,m1:0});for(const e of[-1,1])B.box(F,e<0?c-w-.18:c+w,e<0?c-w:c+w+.18,NS-.25,NS,-.6,.64,'flrtb')});
  st(.97);B.panel(F,c-w+.42,c+w-.42,15.1,NS-.75,.28);
  // strips beside the window, scrolled brackets on them, and a segmental pediment swept up over the arch
  st();for(const e of[-1,1]){const a=c+e*2.12;B.box(F,a-.32,a+.32,NS+.03,23.74,-.45,.12,'flr');console_(F,a,22.45,23.72,.62,.2);bake(()=>{B.mould(F,a-.34,a+.34,[[.12,23.7],[.5,23.72],[.56,23.8],[.7,23.88],[.72,24.0],[-.1,24.04]],{m0:0,m1:0});for(const k of[-1,1])B.box(F,k<0?a-.4:a+.34,k<0?a-.34:a+.4,23.72,24.0,-.1,.68,'flrtb')})}
  const n=low?8:18,X=2.1,RI=.86,q=(X*X+RI*RI)/(2*RI),t0=Math.asin(X/q),Q=[];for(let i=0;i<=n;i++){const t=-t0+2*t0*i/n;Q.push([c+sin(t)*q,24.02+RI-q+cos(t)*q])}
  bake(()=>{trim(F,Q,low?[[-.42,0],[-.3,.3],[-.2,.66],[0,.72],[.06,0]]:[[-.5,0],[-.46,.12],[-.34,.16],[-.3,.3],[-.22,.32],[-.21,.6],[-.07,.62],[-.05,.68],[0,.74],[.02,.74],[.06,0]]);B.box(F,c-2.5,c+2.5,NP-.13,NP+.03,-.6,.16,'flrtb')});
  if(!low){for(let i=0;i<22;i++){const t=-t0+2*t0*(i+.5)/22;const x=c+sin(t)*q,y=24.02+RI-q+cos(t)*q-.27;B.box(F,x-.05,x+.05,y-.06,y+.07,.1,.52,'flrb',.8)}
    st(.88);for(const e of[-1,1])for(let k=0;k<7;k++){const u=k/6;lump(B,F,c+e*(.34+1.3*u),24.16-.52*u*u-.05*sin(k*2.3),.15-.03*u,.15,.17)}
    for(const e of[-1,1]){swag(B,F,c+e*1.0,24.05,.6,.22,.1,6)}lump(B,F,c,24.02,.17,.22,.3);lump(B,F,c,24.3,.24,.12,.2);st();
    // winged shield on the parapet
    st(.92);lump(B,F,c,NP+.42,.3,.42,.2,.0);for(const e of[-1,1]){lump(B,F,c+e*.36,NP+.5,.16,.3,.12);lump(B,F,c+e*.3,NP+.14,.3,.14,.16)}st()}
  key(F,c,p.y1+.02,23.95,.15,.2,.34)}
// splinter marks of 1941: thick on the north-east curve and the north wall, a few on the apse
function scars(F){const r=rng(1941),N=low?150:620,k0=F.S[BODY.iN],k1=BODY.LN,cN=BODY.cN,OPS=[...BAY.map(y=>yN(y)),cN];let n=0;for(let g=0;g<4000&&n<N;g++){const u=r(),v=r(),q=r(),s=k0+.3+(k1-k0-.5)*Math.pow(u,1.5),up=q<.24;const h=up?NS+.2+v*4.3:14.0+v*(NS-14.5);let d=99;for(const o of OPS)d=Math.min(d,Math.abs(s-o));if(d<1.3)continue;const big=r(),R=(big<.06?.13+r()*.12:big<.3?.06+r()*.05:.022+r()*.03)*(up?.7:1);scar(F,s,h,R,r);n++}}
function scar(F,s,h,R,r){const n=R>.1?9:R>.05?7:5,k=R>.1?2:1,a0=r()*6,g=[],c0=B.c;mt(MAT.ASHLAR,WARM.map(v=>v*.8));const e=.006,ring=(f,z,t,ao)=>{const o=[];for(let i=0;i<n;i++){const a=a0+i*2*PI/n,w=R*f*(.72+.5*((i*7+(a0*10|0))%5)/4),x=cos(a)*w*1.1,y=sin(a)*w;o.push(B.fv(F,s+x,h+y,z,-cos(a)*t,-sin(a)*t,Math.sqrt(1-t*t),s+x,h+y,ao-.25*sin(a)))}return o};const c=B.fv(F,s,h,e+.002,0,-.1,.99,s,h,.5),I=ring(1,e,.62,.72);if(k===2&&!low){const J=ring(.5,e+.001,.3,.55);for(let i=0;i<n;i++){const j=(i+1)%n;B.tri(I[i],I[j],J[j]);B.tri(I[i],J[j],J[i]);B.tri(c,J[i],J[j])}}else for(let i=0;i<n;i++)B.tri(c,I[i],I[(i+1)%n]);B.c=c0}
// nave roof: a plain pitch from west to east, turned down round the east end
function roof(){at(0,18);mt(MAT.SLATE,ROOF);const Q=BODY.Q,R=31.6,e0=[0,6.5],e1=[0,21.5],h0=NP-.35;const q=(a,b,c,d)=>{const V=p=>{const m=P(p[0],p[1]);return[m[0],p[2],-m[1]]},A0=V(a),B0=V(b),C0=V(c),u=[0,1,2].map(i=>B0[i]-A0[i]),v=[0,1,2].map(i=>C0[i]-A0[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...n)*(n[1]<0?-1:1);n=n.map(t=>t/l);const ids=[a,b,c,...(d?[d]:[])].map(p=>{const m=P(p[0],p[1]);return B.v(m[0],m[1],p[2],n[0],-n[2],n[1],p[1],p[2]*1.15+Math.abs(p[0])*.5,1/2048,1/2048)});B.tri(ids[0],ids[1],ids[2]);if(d)B.tri(ids[0],ids[2],ids[3])};
  const I=Q.map(p=>{const dx=p[0],dy=Math.max(0,p[1]-21.5),l=hyp(dx,dy);return[p[0]-dx/l*.3,p[1]-dy/l*.3,h0]});bake(()=>{q(I[0],[10.0,21.5,h0],[0,21.5,R],[0,6.5,R]);q([10.0,21.5,h0],I[1],[0,21.5,R]);for(let i=1;i<I.length-2;i++)q(I[i],I[i+1],[0,21.5,R]);const n=I.length;q(I[n-2],[-10.3,21.5,h0],[0,21.5,R]);q([-10.3,21.5,h0],I[n-1],[0,6.5,R],[0,21.5,R])})}
// west wall of the nave, its sloping shoulders swept up to the tower
function westGable(){at(0,8);for(const e of[-1,1]){const F=e<0?fr([-10.47,6.51],[-2.5,6.5],G0,31.5,1,0):fr([2.5,6.5],[10.09,6.45],G0,31.5,0,1),L=F.L,S=s=>e<0?s+10.47:s-2.5,X=e<0?10.47:10.09;
  const top=[[X,NP+.2],[9.35,NP+.25],[9.1,26.05],[8.7,26.4],[8.2,26.95],[7.7,27.6],[7.3,28.05],[6.9,28.35],[4.5,29.75],[2.5,30.95]],oc={a:S(e*5.5)-.56,z:S(e*5.5)+.56,y0:27.1,y1:28.22,sp:28.22,round:1,D:.25};
  st();bake(()=>{wall(F,0,L,G0,NP,[]);const c=S(e*5.5);for(let i=0;i<top.length-1;i++){const[a,p]=top[i],[b,q]=top[i+1],s0=S(e*a),s1=S(e*b),l=Math.min(s0,s1),r=Math.max(s0,s1),H=s=>p+(q-p)*(s-s0)/(s1-s0);if(l>c+.57||r<c-.57)B.q(F,[l,NP,0],[r,NP,0],[r,H(r),0],[l,H(l),0],[0,0,1]);else{const X=[l,r];for(const x of[c-.56,c+.56])if(x>l&&x<r)X.push(x);X.sort((a,b)=>a-b);for(let j=0;j<X.length-1;j++){const u=X[j],v=X[j+1],m=(u+v)/2;if(Math.abs(m-c)>.56)B.q(F,[u,NP,0],[v,NP,0],[v,H(v),0],[u,H(u),0],[0,0,1]);else{wall(F,u,v,NP,28.22,[oc]);B.q(F,[u,28.22,0],[v,28.22,0],[v,H(v),0],[u,H(u),0],[0,0,1])}}}}});
  reveal(F,oc);pane(F,oc,-.24);st();ringM(F,S(e*5.5),27.66,.56,.18,.1);
  const Q=top.map(([a,h])=>[S(e*a),h]);if(e>0)Q.reverse();bake(()=>trim(F,Q,[[-.05,-.3],[-.05,.0],[0,.1],[.12,.14],[.14,-.34],[-.05,-.35]].slice(1)));
  B.mould(F,0,L,corn(0,NC-.66,.66,.42),{m0:e<0?1:0,m1:e<0?0:1});B.mould(F,e<0?0:L-1.3,e<0?1.3:L,[[0,NS-.34],[.06,NS-.24],[.15,NS-.19],[.15,NS-.02],[0,NS+.04]],{m0:e<0?1:0,m1:e<0?0:1});
  // back of the gable
  const b=fr(e<0?[-2.5,6.85]:[10.09,6.8],e<0?[-10.47,6.85]:[2.5,6.8],0,0);b.R=null;st(.8);for(let i=0;i<top.length-1;i++){const[a,p]=top[i],[c,q]=top[i+1],s=x=>e<0?-2.5-(-x):10.09-x;const s0=e<0?a-2.5:10.09-a,s1=e<0?c-2.5:10.09-c;B.q(b,[s0,NP-.4,0],[s1,NP-.4,0],[s1,q,0],[s0,p,0],[0,0,-1].map(v=>-v))}}}
// ------------------------------------------------------------- the two vestibules with their low lead domes
function vestibule(e){const o=e*9.14,i=e*3.3,y0=1.27,y1=6.5,cx=e>0?6.38:-6.98,VS=19.42,VC=22.62,TP=22.95;at(cx,3);
  const Fw=e>0?fr([i,y0],[o,y0],G0,TP,0,1):fr([o,y0],[i,y0],G0,TP,1,0),Fs=e>0?fr([o,y0],[o,y1],G0,TP,1,0):fr([o,y1],[o,y0],G0,TP,0,1),c=Math.abs(cx-(e>0?i:o));
  const D={a:c-.72,z:c+.72,y0:13.8,sp:16.35,y1:16.78,seg:1,D:.4},oc={a:c-.7,z:c+.7,y0:19.9,y1:21.3,sp:21.3,round:1},cs=e>0?2.62:2.61,os={...oc,a:cs-.7,z:cs+.7},lw={a:cs-.87,z:cs+.87,y0:16.1,sp:17.76,y1:18.17,seg:1};
  for(const[F,ops]of[[Fw,[D,oc]],[Fs,[lw,os]]]){st();bake(()=>{wall(F,0,F.L,G0,TP,ops);B.mould(F,0,F.L,[[.1,G0],[.1,14.0],[0,14.1]]);B.mould(F,0,F.L,low?[[0,VS-.4],[.2,VS-.14],[.2,VS],[0,VS+.04]]:[[0,VS-.46],[.05,VS-.44],[.07,VS-.3],[.16,VS-.22],[.24,VS-.16],[.24,VS-.02],[0,VS+.05]]);B.mould(F,0,F.L,corn(0,VC-.44,.44,.3));B.mould(F,0,F.L,[[.04,VC],[.04,TP-.02],[-.35,TP]])});mt(MAT.LEAD,LEAD);B.mould(F,0,F.L,[[.245,VS-.03],[.245,VS+.03],[0,VS+.08]]);
    const p=ops[ops.length-1],k=(p.a+p.z)/2;st();reveal(F,p);pane(F,p,-.28);st(1.02);ringM(F,k,20.6,.7,.24,.11)}
  lower(Fs,lw);const F=Fw;st();reveal(F,D);arch(F,D,.26,.11,13.8);key(F,c,16.8,17.35,.1,.15,.2);for(const k of[-1,1])console_(F,c+k*.98,16.45,17.2,.34,.12);hood(F,c,1.36,17.2,.34,.42,1,.2);B.q(F,[c-1.1,16.95,.05],[c+1.1,16.95,.05],[c+.7,17.5,.05],[c-.7,17.5,.05],[0,0,1],'f',[.75,.75,.5,.5]);mt(MAT.LEAD,LEAD);B.box(F,c-.24,c+.24,17.72,17.95,0,.4,'flrt');leaves(F,D,-.38,4,0);
  // lead flat and dome
  mt(MAT.LEAD,LEAD.map(v=>v*.9));poly([[i,y0+.3],[o-e*.3,y0+.3],[o-e*.3,y1],[i,y1]],TP-.04);const r=2.42,n=low?10:24,pr=[];for(let k=0;k<=(low?4:7);k++){const t=k/(low?4:7)*PI/2;pr.push([r*cos(t),TP+.12+2.35*sin(t)])}mt(MAT.LEAD,LEAD);bake(()=>lathe(e>0?6.3:-6.5,3.95,[[r+.1,TP-.05],[r+.1,TP+.1],[r,TP+.12],...pr.slice(1)],n));
  mt(MAT.LEAD,LEAD.map(v=>v*.8));lathe(e>0?6.3:-6.5,3.95,[[.3,TP+2.4],[.22,TP+2.5],[.12,TP+2.58],[.1,TP+2.75],[.24,TP+2.92],[.26,TP+3.05],[.1,TP+3.2],[.07,TP+3.4],[.12,TP+3.5],[0,TP+3.85]],low?6:10);
  if(!low){const[px,py]=P(e>0?6.3:-6.5,3.95);for(let k=0;k<20;k++){const a=k*PI/10,c=cos(a),s=sin(a);for(let j=0;j<pr.length-2;j++){const[R,h]=pr[j],[q,g]=pr[j+1],u=.025,V=(R,h,w,z)=>B.v(px+c*(R+z)-s*w,py+s*(R+z)+c*w,h+z*.6,c*.8,s*.8,.5,w,h,1/2048,1/2048,1);const a0=V(R,h,-u,.005),b0=V(R,h,u,.005),c0=V(R,h,0,.05),a1=V(q,g,-u,.005),b1=V(q,g,u,.005),c1=V(q,g,0,.05);B.tri(a0,c0,c1);B.tri(a0,c1,a1);B.tri(c0,b0,b1);B.tri(c0,b1,c1)}}}}
// ------------------------------------------------------------- the tower
// four faces of a square stage of half-width w about the tower's axis: west, south, east, north
const QU=[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]],four=(w,hb,ht,fn,k=1,res=.5)=>QU.forEach((q,i)=>fn(fr([q[0]*w,YT+q[1]*w],[q[2]*w,YT+q[3]*w],hb,ht,k,k,res),i,w));
function tower(){at(0,YT);
  four(W,25,HC,(F,i)=>{const c=W,L=F.L,w2=i===2?{a:c-.6,z:c+.6,y0:30.9,y1:32.1,sp:32.1,round:1}:op(c,.68,29.85,32.6),be=op(c,.66,36.5,38.97,{D:.3}),oc={a:c-.53,z:c+.53,y0:26.02,y1:27.08,sp:27.08,round:1};
    st();bake(()=>{wall(F,0,L,25,HC-.4,i?[w2,be]:[oc,w2,be]);B.mould(F,0,L,[[0,HK-.72],[.06,HK-.7],[.06,HK-.62],[0,HK-.58]]);soot(.72);B.mould(F,0,L,[[0,HK-.34],[.05,HK-.3],[.1,HK-.24],[.28,HK-.2],[.28,HK-.08],[.34,HK],[0,HK+.05]]);st();B.mould(F,0,L,[[0,HC-.72],[.05,HC-.7],[.07,HC-.5],[.1,HC-.46]]);soot(.66);B.mould(F,0,L,[[.1,HC-.46],[.1,HC-.3],[.33,HC-.27],[.33,HC-.1],[.4,HC],[-.3,HC+.06]])});
    if(!low){const n=13;for(let k=0;k<n;k++){const s=-.12+(L+.24)*(k+.5)/n;B.box(F,s-.085,s+.085,HC-.45,HC-.29,.08,.3,'flrb',.85);B.box(F,s-.07,s+.07,HK-.34,HK-.21,.05,.24,'flrb',.85)}}
    // string course, lifted over the clock
    const t=low?8:14,Q=[[-.14,HS-.22],[c-1.06,HS-.22]];for(let k=0;k<=t;k++){const u=-1+2*k/t;Q.push([c+u*.98,HS-.22+.3*Math.sqrt(Math.max(0,1-u*u))*1.0])}Q.push([c+1.06,HS-.22],[L+.14,HS-.22]);soot(.8);trim(F,Q,low?[[0,.0],[.02,.14],[.2,.14],[.22,0]]:[[-.06,0],[-.04,.05],[.02,.1],[.06,.22],[.17,.22],[.2,.17],[.22,0]]);st();B.panel(F,c-1,c+1,HS-.25,HS+.0,.02);
    // clock
    clock(F,c,35.12,.88);
    // belfry light in a banded surround
    st(.5);reveal(F,be);dark(F,be,-.3);if(!low){mt(MAT.PLAIN,[44,42,40]);for(let k=0;k<13;k++){const y=36.6+k*.18,hw=y<be.sp?.66:Math.sqrt(Math.max(0,.66*.66-(y+.05-be.sp)**2));B.q(F,[c-hw,y,-.1],[c+hw,y,-.1],[c+hw,y+.13,-.27],[c-hw,y+.13,-.27],[0,.8,.6],'f',[1,1,.5,.5])}}
    st(1.01);{const n=low?0:7,h=(be.sp-36.5)/n;for(let k=0;k<n;k++)for(const e of[-1,1]){const big=k%2===0,a=c+e*.66,z=c+e*(big?1.04:.94);B.box(F,Math.min(a,z),Math.max(a,z),36.5+k*h+.02,36.5+(k+1)*h-.02,0,big?.12:.06,'flrtb')}
      const m=9;for(let k=0;k<m;k++){const big=k%2===0,a0=PI*k/m+(.02),a1=PI*(k+1)/m-.02,R=big?1.06:.94,d=big?.13:.06,V=(a,r,d)=>[c+cos(a)*r,be.sp+sin(a)*r,d],mm=(a0+a1)/2;if(low&&!big)continue;const h1=k===4?HC-.72-be.sp:0;const o0=h1?[c+.19,HC-.72,d]:V(a0,R,d),o1=h1?[c-.19,HC-.72,d]:V(a1,R,d);B.q(F,V(a0,.66,d),V(a1,.66,d),o1,o0,[0,0,1]);if(low)continue;B.q(F,V(a0,.66,0),V(a0,.66,d),o0,[o0[0],o0[1],0],[sin(a0),-cos(a0),0],'s');B.q(F,V(a1,.66,0),V(a1,.66,d),o1,[o1[0],o1[1],0],[-sin(a1),cos(a1),0],'s');B.q(F,o0,o1,[o1[0],o1[1],0],[o0[0],o0[1],0],[cos(mm),sin(mm),0],'t')}}
    B.box(F,c-1.1,c+1.1,36.3,36.5,0,.12,'flrtb');
    // the older window under the clock: two pointed lights within a round arch
    st();if(w2.round){reveal(F,w2);pane(F,w2,-.28);st();ringM(F,c,31.5,.6,.2,.1)}else twoLight(F,w2,c,1)},1);
  poly([[-W,YT-W],[W,YT-W],[W,YT+W],[-W,YT+W]],HC+.05);
  lowerFront()}
function twoLight(F,p,c,lou){st();reveal(F,p,0,.28);const hw=(p.z-p.a)/2;dark(F,p,-.3);pane(F,{a:p.a,z:p.z,y0:lou?p.sp-.3:p.y0,sp:p.sp,y1:p.y1},-.27,10,[70,84,84]);if(lou&&!low){mt(MAT.PLAIN,[52,54,54]);for(let k=0;k<6;k++){const y=p.y0+.1+k*.27;B.q(F,[p.a,y,-.16],[p.z,y,-.16],[p.z,y+.2,-.27],[p.a,y+.2,-.27],[0,.5,.86],'f',[1,1,.5,.5])}}
  st();B.box(F,c-.06,c+.06,p.y0,p.sp+.1,-.28,-.06,'flr');if(!low)for(const e of[-1,1]){const x=c+e*hw/2,r=hw/2,R=r*1.5;for(const k of[-1,1]){const Q=[];for(let i=0;i<=5;i++){const a=i/5*1.23;Q.push([x+k*(r-R+R*cos(a)),p.sp-.05+R*sin(a)*1.0])}if(k>0)Q.reverse();trim(F,Q,[[-.035,-.1],[.05,-.08],[.05,-.28]])}B.q(F,[c-.1,p.sp+.42,-.2],[c+.1,p.sp+.42,-.2],[c+.22,p.y1-.14,-.2],[c-.22,p.y1-.14,-.2],[0,0,1],'f',[.6,.6,.5,.5])}
  st(1.01);arch(F,p,.2,.09);B.box(F,p.a-.3,p.z+.3,p.y0-.2,p.y0,-.05,.1,'flrtb');const H=head({a:p.a-.22,z:p.z+.22,y0:0,sp:p.sp,y1:p.y1+.22},nh(p));trim(F,[[p.a-.4,p.sp],...H,[p.z+.4,p.sp]],[[0,0],[.02,.15],[.11,.17],[.14,0]])}
function clock(F,c,h,R){mt(MAT.PLAIN,BLUE);const n=low?14:36,disc=(r,d,ao)=>{const z=B.fv(F,c,h,d,0,0,1,0,0,ao),I=[];for(let i=0;i<=n;i++){const t=i*2*PI/n;I.push(B.fv(F,c+cos(t)*r,h+sin(t)*r,d,0,0,1,0,0,ao))}for(let i=0;i<n;i++)B.tri(z,I[i],I[i+1])};disc(R,.14,1);B.c=BLUE.map(v=>v*.78);disc(R*.5,.146,.9);B.c=BLUE.map(v=>v*.7);{const Q=[];for(let i=0;i<=n;i++){const a=PI-i*2*PI/n;Q.push([c+cos(a)*R,h+sin(a)*R])}trim(F,Q,[[0,.14],[.03,.14],[.04,0]],1)}
  mt(MAT.PLAIN,GOLD);if(!low){for(let i=0;i<12;i++){const a=PI/2-i*PI/6,N=[3,1,2,3,3,1,2,3,4,2,1,2][i],C=cos(a),S=sin(a);for(let k=0;k<N;k++){const o=(k-(N-1)/2)*.055,r0=R*.66,r1=R*.9,w=.014,V=(r,t)=>[c+C*r-S*t,h+S*r+C*t,.15];B.q(F,V(r0,o-w),V(r0,o+w),V(r1,o+w),V(r1,o-w),[0,0,1])}}
  for(const e of[-1,1]){st(.98);const x=c+e*(R+.26);console2(F,x,34.25,35.6,e);mt(MAT.PLAIN,GOLD)}}
  for(const[a,l,w]of[[PI/2-.62,.5,.045],[-PI/2+.05,.82,.03]]){const C=cos(a),S=sin(a),V=(r,t)=>[c+C*r-S*t,h+S*r+C*t,.165];B.q(F,V(-.14,-w),V(-.14,w),V(l,w*.3),V(l,-w*.3),[0,0,1])}}
// flat S-scroll laid against the wall
function console2(F,x,y0,y1,e){const Q=[];for(let i=0;i<=12;i++){const u=i/12;Q.push([x+e*(.16*sin(u*PI*1.6)-.05-.14*u),y0+(y1-y0)*u])}for(let i=0;i<12;i++){const[a,b]=Q[i],[c,d]=Q[i+1],w=.16*(1-i/14),v=.16*(1-(i+1)/14);B.q(F,[a-w,b,.09],[a+w,b,.09],[c+v,d,.09],[c-v,d,.09],[0,0,1]);B.q(F,[a-w,b,0],[a-w,b,.09],[c-v,d,.09],[c-v,d,0],[-1,0,0],'s');B.q(F,[a+w,b,0],[a+w,b,.09],[c+v,d,.09],[c+v,d,0],[1,0,0],'s')}}
// the west front below the clock: stepped clasping buttresses, porch door, tall window, round window
function lowerFront(){const y=.1,F=fr([-W,y],[W,y],G0,HK,0,0,.5),c=W;at(0,0);
  const D=op(c,.89,13.8,16.76,{D:.55}),w1=op(c,.75,20.23,23.3),oc={a:c-.53,z:c+.53,y0:26.02,y1:27.08,sp:27.08,round:1};
  st();bake(()=>wall(F,.5,2*W-.5,G0,25,[D,w1]));twoLight(F,w1,c,0);st();reveal(F,oc);pane(F,oc,-.28);st();ringM(F,c,26.55,.53,.2,.1);
  for(const[h,a]of[[22.78,1.1],[25.45,2.1],[29.08,2.1]])for(const e of h<23?[-1,1]:[0]){const s0=e?c+(e<0?-2.1:a):c-2.1,s1=e?c+(e<0?-a:2.1):c+2.1;B.mould(F,s0,s1,[[0,h-.16],[.04,h-.14],[.1,h-.04],[.1,h],[0,h+.05]],{m0:0,m1:0})}
  // buttresses: a front pier on a broader one behind, both stepping in as they rise
  const TI=[[G0,14.2,3.34,2.3,-.5,3.46,-.24],[14.2,18.1,3.24,2.2,-.42,3.42,-.18],[18.1,23.25,2.74,2.0,-.42,3.2,-.14],[23.25,25.68,2.58,2.0,-.3,3.0,-.08],[25.68,29.4,2.5,2.06,-.18,2.9,.02]];
  for(const e of[-1,1])TI.forEach(([h0,h1,o,i,d,o2,d2],k)=>{const bx=(a,z,y0,y1,top)=>{const s0=e>0?a:-z,s1=e>0?z:-a,X=new Frame([P(s0,y0),P(s1,y0)]);if(!X.R){const R=B.rect(X.L,h1-h0,.5);R.y0=h0;R.pts=X.p;X.R=R}B.box(X,0,X.L,h0,h1-.14,-(y1-y0),0,'flr');if(top){const nx=TI[k+1];B.mould(X,0,X.L,low?[[0,h1-.3],[.12,h1-.12],[.12,h1-.04],[-.3,h1+.16]]:[[0,h1-.34],[.03,h1-.32],[.05,h1-.22],[.13,h1-.16],[.13,h1-.05],[.02,h1+.02],[-.3,h1+.16]],{m0:0,m1:0});B.box(X,-.11,X.L+.11,h1-.16,h1-.05,-(y1-y0),.1,'lrt')}else B.q(X,[0,h1-.14,0],[X.L,h1-.14,0],[X.L,h1+.5,-.3],[0,h1+.5,-.3],[0,.5,.8])};
    st();bake(()=>{bx(i,o,d,.3,k<4);if(k<4)bx(o-.05,o2,d2,1.3+(k>1?2:0),1)})});
  // flanks of the tower between the front piers and the nave, above the vestibule roofs
  st();bake(()=>{for(const Q of[[[W,1.2],[W,6.6]],[[-W,6.6],[-W,1.2]]]){const X=fr(Q[0],Q[1],22.4,25.02);wall(X,0,X.L,22.4,25.02)}});
  porch(F,c,D)}
function porch(F,c,D){const x=.42;st();
  reveal(F,D);leaves(F,D,-.5,4,0);st(1.01);{const H=head({...D},nh(D));trim(F,[[D.a,13.8],[D.a,15.84],...H.slice(1,-1),[D.z,15.84],[D.z,13.8]],low?[[0,.1],[.3,.14]]:[[0,0],[0,.1],[.13,.1],[.14,.14],[.26,.14],[.27,.18],[.3,.18],[.3,0]])}for(const e of[-1,1])B.box(F,c+e*1.04-.2,c+e*1.04+.2,15.72,15.9,0,.22,'flrtb');key(F,c,16.72,17.32,.12,.17,.34);
  // pilasters with banded jambs
  for(const e of[-1,1]){const s=c+e*1.64;B.box(F,s-.24,s+.24,13.6,17.05,0,.24,'flr');B.box(F,s-.29,s+.29,13.6,14.0,0,.3,'flrt');B.mould(F,s-.24,s+.24,[[.24,17.02],[.27,17.05],[.24,17.1],[.24,17.2],[.34,17.3],[.34,17.4],[0,17.42]],{m0:0,m1:0});if(!low)for(let k=0;k<9;k++){const y0=13.9+k*.35;for(const q of[-1,1]){const a=s+q*.24,z=s+q*(k%2?.4:.34);B.box(F,Math.min(a,z),Math.max(a,z),y0+.02,y0+.33,0,.15,'flrtb')}}}
  // swelling frieze, cornice
  const a=c-2.02,z=c+2.02;bake(()=>{B.mould(F,a,z,[[.0,17.4],[.3,17.42],[.3,17.5],[.4,17.58],[.43,17.68],[.4,17.78],[.3,17.84],[.34,17.86],[.4,17.94],[.6,17.99],[.62,18.1],[.66,18.16],[0,18.22]],{m0:0,m1:0});B.box(F,c-.42,c+.42,17.36,17.86,.3,.5,'flrtb');
    B.box(F,c-1.9,c+1.9,18.18,18.45,0,.4,'flrt');B.box(F,c-.48,c+.48,18.42,19.66,0,.42,'flrt');B.mould(F,c-.52,c+.52,[[.42,19.6],[.5,19.66],[.5,19.76],[.2,19.84]],{m0:0,m1:0})});
  // scaled half-pediments ending in scrolls
  for(const e of[-1,1]){const n=low?4:8,Q=[];for(let i=0;i<=n;i++){const u=i/n;Q.push([c+e*(.48+1.25*u),18.5+.98*Math.pow(1-u,1.2)])}st(.96);for(let i=0;i<n;i++){const[s0,h0]=Q[i],[s1,h1]=Q[i+1];B.q(F,[s0,18.42,.24],[s1,18.42,.24],[s1,h1,.24],[s0,h0,.24],[0,0,1],'f',[.85,.85,.95,.95])}
    if(!low){st(.84);for(let j=0;j<7;j++)for(let i=0;i<12;i++){const s=.54+(i+(j%2)*.5)*.1,h=18.48+j*.12;const u=(s-.48)/1.25;if(h+.1>18.5+.98*Math.pow(Math.max(0,1-u),1.2))continue;B.q(F,[c+e*(s-.045),h+.1,.245],[c+e*(s+.045),h+.1,.245],[c+e*(s+.03),h,.275],[c+e*(s-.03),h,.275],[0,.25,.95])}}
    st();const R=[...Q];if(e<0)R.reverse();trim(F,R,[[-.03,.24],[0,.34],[.1,.36],[.12,0]]);for(const[s,h,r]of[[c+e*1.78,18.58,.16],[c+e*.56,19.5,.13]]){ringS(F,s,h,r,.3)}}
  urnA(0,-.16,19.8,.98);
  if(!low){const q=ctx.txt?.('FEAR GOD','serif'),r=ctx.txt?.('HONOUR THE KING','serif');st();if(q)sign(B,F,c-.24,c+.24,17.64,17.76,.506,q,[92,86,76]);if(r)sign(B,F,c-.34,c+.34,17.46,17.58,.506,r,[92,86,76])}}
function ringS(F,s,h,r,d){const n=low?6:12,Q=[];for(let i=0;i<=n;i++){const a=PI-i*2*PI/n;Q.push([s+cos(a)*r*.55,h+sin(a)*r*.55])}trim(F,Q,[[-r*.5,d+.05],[0,d+.02],[r*.1,d],[r*.45,d+.04],[r*.5,0]],1)}
// ------------------------------------------------------------- Gibbs's steeple
// eight-sided ring: main faces at half-width a, their half-length k; fn(F,i,main)
function oct(a,k,hb,ht,fn,res=.5){const V=[[-k,-a],[k,-a],[a,-k],[a,k],[k,a],[-k,a],[-a,k],[-a,-k]];for(let i=0;i<8;i++){const p=V[i],q=V[(i+1)%8];fn(fr([p[0],YT+p[1]],[q[0],YT+q[1]],hb,ht,K8,K8,res),i,i%2===0,V)}}
const inner=(a,k,fn)=>{const V=[[-k,-a],[k,-a],[a,-k],[a,k],[k,a],[-k,a],[-a,k],[-a,-k]];for(let i=0;i<8;i++){const p=V[(i+1)%8],q=V[i];fn(new Frame([P(p[0],YT+p[1]),P(q[0],YT+q[1])]),i,i%2===0)}};
const R8=(r,i)=>{const t=-PI/2-PI/8+i*PI/4;return[cos(t)*r,YT+sin(t)*r]};
function stage1(){at(0,YT);const a=2.14,k=1.24,q=.1;
  // blocking course and the corner pedestals with their urns
  oct(2.36,1.46,HC,S1,(F)=>{st();bake(()=>B.mould(F,0,F.L,[[.04,HC],[.04,40.5],[.06,40.55],[.06,40.85],[.12,40.9],[.1,S1-.04],[-.3,S1]]))});
  for(const[e,f]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const w=.36,m=2.16;st();for(const[x0,y0,x1,y1]of QU){const F=fr([e*m+x0*w,YT+f*m+y0*w],[e*m+x1*w,YT+f*m+y1*w],0,0,1,1);F.R=null;B.mould(F,0,F.L,low?[[0,HC],[0,40.85],[.08,40.9],[.08,41.02],[-.38,41.06]]:[[.03,HC],[.03,40.1],[0,40.14],[0,40.84],[.05,40.88],[.09,40.96],[.09,41.04],[-.38,41.08]])}urnA(e*m,YT+f*m,41.06,1.0)}
  const op1=c=>op(c,.5,S1+.15,43.62,{D:.26});
  oct(a,k,S1-.3,C1,(F,i,m)=>{const L=F.L,c=L/2,p=op1(c);st();bake(()=>{wall(F,0,L,S1-.3,44.5,m?[p]:[]);B.mould(F,0,L,low?[[0,44.3],[q,44.32],[q+.04,44.7],[q+.06,44.76],[.38,45.0],[.38,C1],[-1.2,C1+.12]]:[[0,44.3],[q,44.32],[q,44.44],[q+.03,44.46],[q+.03,44.6],[q,44.64],[q,44.84],[q+.06,44.88],[q+.09,44.95],[q+.2,44.98],[q+.2,45.08],[q+.28,C1-.02],[q+.28,C1],[-.9,C1+.12]])});
    st();B.mould(F,0,L,[[.08,S1-.05],[.08,S1+.12],[0,S1+.18]]);
    if(m){st(.5);reveal(F,p);st();if(low)dark(F,p,-.5);arch(F,p,.2,.08,43.14);const K=head(p,nh(p));key(F,c,43.58,44.32,.13,.2,.16);for(const e of[-1,1]){const s0=c+e*.5,s1=c+e*.82;B.box(F,Math.min(s0,s1),Math.max(s0,s1),42.98,43.16,0,.1,'flrtb')}}
    else{B.box(F,.44,L-.44,42.78,42.92,0,.07,'flrtb');B.box(F,.44,L-.44,42.5,42.58,0,.05,'flrtb');if(!low){B.mould(F,.5,L-.5,[[0,43.15],[.03,43.17],[.03,44.1],[0,44.12]],{m0:0,m1:0});st(.9);B.panel(F,.56,L-.56,43.24,44.04,.035);st()}}
    // bent pilasters at the angles, with scrolled caps
    for(const e of[0,1]){const w=m?.4:.38,s0=e?L-w:0,s1=e?L:w,mk=e?{m0:0,m1:K8}:{m0:K8,m1:0};B.mould(F,s0,s1,low?[[q,S1+.1],[q,44.3]]:[[q+.05,S1+.1],[q+.05,S1+.24],[q+.03,S1+.28],[q,S1+.34],[q,44.02],[q+.03,44.05],[q,44.08],[q,44.32]],mk);if(!low)for(const u of[0,1]){if((e&&u)||(!e&&!u)){continue}const s=e?s0+.02:s1-.02;roll(F,s,44.13,.1,q,q+.1)}}});
  // scrolls on the angle itself
  if(!low)for(let i=0;i<8;i++){const V=[[-k,-a],[k,-a],[a,-k],[a,k],[k,a],[-k,a],[-a,k],[-a,-k]][i],l=hyp(...V),n=[V[0]/l,V[1]/l],F=new Frame([P(V[0]-n[1]*-.2*1,YT+V[1]-n[0]*.2),P(V[0]+n[1]*-.2,YT+V[1]+n[0]*.2)]);for(const s of[.1,.3])roll(F,s,44.13,.1,.08,.24)}
  if(!low)inner(a-.5,k-.2,(F,i,m)=>{mt(MAT.ASHLAR,PORT.map(v=>v*.3));const c=F.L/2;wall(F,0,F.L,S1,44.5,m?[op(c,.5,S1+.15,43.62)]:[],0,[.5,.5,.35,.35])});
  st(.7);poly([[-k,-a],[k,-a],[a,-k],[a,k],[k,a],[-k,a],[-a,k],[-a,-k]].map(p=>[p[0],p[1]+YT]),S1+.14);if(!low){st(.4);poly([[-1.6,-1.6],[1.6,-1.6],[1.6,1.6],[-1.6,1.6]].map(p=>[p[0],p[1]+YT]),44.4,-1)}
  for(let i=0;i<8;i++){const s=[[-1,-1],[1,-1]];const V=[[-k,-a],[k,-a],[a,-k],[a,k],[k,a],[-k,a],[-a,k],[-a,-k]][i];urnB(V[0]*1.03,YT+V[1]*1.03,C1+.04,1.02)}}
const roll=(F,s,h,r,d0,d1)=>{const n=8,z=B.fv(F,s,h,d1+.02,0,0,1,s,h,1),I=[],J=[];for(let i=0;i<=n;i++){const t=i*2*PI/n,x=s+cos(t)*r,y=h+sin(t)*r;I.push(B.fv(F,x,y,d1,cos(t)*.5,sin(t)*.5,.7,x,y,.7));J.push([B.fv(F,x,y,d1,cos(t),sin(t),0,x,y,.9),B.fv(F,x,y,d0,cos(t),sin(t),0,x,y,.6)])}for(let i=0;i<n;i++){B.tri(z,I[i],I[i+1]);B.tri(J[i][0],J[i][1],J[i+1][1]);B.tri(J[i][0],J[i+1][1],J[i+1][0])}};
// second stage: eight hollow faces meeting in horns
function hollow(r,sag,i,n,hb,ht,res){const p=R8(r,i),q=R8(r,i+1),m=[(p[0]+q[0])/2,(p[1]+q[1])/2],c=hyp(q[0]-p[0],q[1]-p[1])/2,R=(c*c+sag*sag)/(2*sag),ux=(q[0]-p[0])/2/c,uy=(q[1]-p[1])/2/c,nx=uy,ny=-ux,t0=Math.asin(c/R),Q=[];for(let j=0;j<=n;j++){const t=-t0+2*t0*j/n,a=sin(t)*R,d=(R-sag)-cos(t)*R+ -0;Q.push([m[0]+ux*a+nx*(d+0),m[1]+uy*a+ny*(d+0)])}
  const k=Math.tan(PI/8+t0*(1-1/n)),F=new Frame(Q.map(p=>P(...p)),k,k);if(ht>hb){const T=B.rect(F.L,ht-hb,res);T.y0=hb;T.pts=F.p;F.R=T}return F}
function stage2(){at(0,YT);const r=1.74,sag=.13,n=low?3:7;
  for(let i=0;i<8;i++){const F=hollow(r,sag,i,n,C1,C2,.5),L=F.L,c=L/2,br=F.S;const a=br[low?1:2],z=br[low?2:5],p={a:c-.27,z:c+.27,y0:S2+.15,sp:47.75,y1:48.02,D:.24};
    // jambs run to the nearest break so the opening stays on flat ground
    p.a=Math.max(p.a,a);p.z=Math.min(p.z,z);st();bake(()=>{wall(F,0,L,C1,49.0,[p]);B.mould(F,0,L,[[.07,C1],[.07,S2-.06],[.03,S2],[0,S2+.04]]);B.mould(F,0,L,low?[[0,48.9],[.06,48.92],[.08,49.2],[.14,49.3],[.3,49.5],[.3,C2],[-.7,C2+.1]]:[[0,48.86],[.05,48.88],[.05,48.98],[.07,49.0],[.07,49.12],[.05,49.15],[.05,49.3],[.1,49.34],[.13,49.42],[.24,49.46],[.24,49.56],[.31,C2-.02],[.31,C2],[-.6,C2+.1]])});
    st(.5);reveal(F,p);st();if(low)dark(F,p,-.22);else{const H=head(p,8);trim(F,[[p.a,47.62],...H,[p.z,47.62]],[[0,0],[0,.04],[.12,.06],[.13,0]]);for(const e of[-1,1]){const x=e<0?p.a-.16:p.z;B.box(F,x,x+.16,47.62,47.76,0,.07,'ftb')}}
    for(const e of[0,1]){const w=.3,s0=e?L-w:0,s1=e?L:w,mk=e?{m0:0,m1:F.k1}:{m0:F.k0,m1:0};B.mould(F,s0,s1,low?[[.05,S2],[.05,48.88]]:[[.08,S2],[.08,S2+.12],[.05,S2+.17],[.05,48.45],[.07,48.48],[.05,48.52],[.1,48.84],[.1,48.88]],mk);if(!low){st(.92);for(const u of[.07,.17,.26])for(const h of[48.58,48.72])lump(B,F,e?L-u:u,h,.045,.08,.05,.06);st()}}
    if(!low){st(.9);swag(B,F,c,48.66,.3,.12,.06,5);for(const e of[-1,1])for(let j=0;j<2;j++)lump(B,F,c+e*.33,48.6-j*.12,.055,.08,.06)}
    const q=R8(1.62,i);urnC(q[0],q[1],C2+.06,1.0)}
  if(!low)for(let i=0;i<8;i++){const p=R8(r-.42,i+1),q=R8(r-.42,i),F=new Frame([P(...p),P(...q)]),c=F.L/2;mt(MAT.ASHLAR,PORT.map(v=>v*.3));wall(F,0,F.L,S2,49,[op(c,.27,S2+.15,48.02)],0,[.5,.5,.35,.35])}
  const V=Array.from({length:8},(_,i)=>R8(1.5,i));st(.7);poly(V,S2+.14);if(!low){st(.4);poly(V,48.95,-1)}}
function stage3(){at(0,YT);const a=.86,k=a*K8,ro=1.07;
  const ring=(h,pr)=>oct(1.0,1.0*K8,0,0,F=>{F.R=null;B.mould(F,0,F.L,pr)});
  st();oct(1.0,1.0*K8,C2,C3,(F,i)=>{const L=F.L;st();bake(()=>{B.mould(F,0,L,low?[[.1,C2],[.1,50.6],[.04,50.7],[.1,S3-.1],[-.3,S3]]:[[.14,C2],[.14,50.1],[.06,50.2],[.04,50.8],[.08,50.84],[.14,50.92],[.14,S3-.03],[-.3,S3]]);B.mould(F,0,L,low?[[-.1,53.4],[.07,53.42],[.1,53.65],[.28,53.8],[.28,C3],[-.1,C3+.05]]:[[-.14,53.42],[.05,53.43],[.05,53.5],[.07,53.51],[.07,53.6],[.05,53.62],[.05,53.68],[.1,53.71],[.13,53.77],[.22,53.8],[.22,53.87],[.28,C3-.01],[.28,C3],[-.15,C3+.05]])})});
  oct(a,k,S3-.1,53.5,(F,i)=>{const c=F.L/2,p=op(c,.165,S3+.2,53.2,{D:.22});st();wall(F,0,F.L,S3-.1,53.5,[p]);reveal(F,p);if(low)dark(F,p,-.2)});
  if(!low)inner(a-.22,(a-.22)*K8,(F)=>{const c=F.L/2;mt(MAT.ASHLAR,PORT.map(v=>v*.3));wall(F,0,F.L,S3,53.5,[op(c,.165,S3+.2,53.2)],0,[.5,.5,.35,.35])});
  st(.7);const V=Array.from({length:8},(_,i)=>R8(a+.05,i));poly(V,S3+.02);if(!low){st(.4);poly(V,53.45,-1)}
  for(let i=0;i<8;i++){const[x,y]=R8(1.06,i);st();if(low){lathe(x,y,[[.1,S3],[.1,53.1],[.15,53.43]],5)}else{const l=hyp(x,y-YT),n=[x/l,(y-YT)/l],F=new Frame([P(x+n[1],y-n[0]),P(x-n[1],y+n[0])]);const f=F.nx*(P(n[0],n[1])[0]-P(0,0)[0])+F.ny*(P(n[0],n[1])[1]-P(0,0)[1]);const G=f>0?F:new Frame([F.p[1],F.p[0]]);corinthian(B,G,1,0,.105,S3,53.44,{plain:1,pl:.1,cap:.3})}}
  // cap, lantern, ball and vane
  const o={a0:Math.atan2(A[1],A[0])+PI/8,a1:Math.atan2(A[1],A[0])+PI/8+2*PI,ur:1};st(.9);bake(()=>lathe(0,YT,[[1.06,C3-.02],[1.05,C3+.12],[.98,C3+.42],[.8,C3+.75],[.6,C3+1.0],[.5,C3+1.14],[.5,C3+1.32],[.42,C3+1.38]],low?8:16));st();
  oct(.37,.37*K8,0,0,F=>{F.R=null;st();const c=F.L/2;B.panel(F,0,F.L,55.25,56.2);B.mould(F,0,F.L,[[.05,55.25],[.05,55.36],[0,55.4]]);B.mould(F,0,F.L,[[0,56.12],[.04,56.16],[.1,56.24],[.12,56.3],[.12,56.38],[-.05,56.42]]);if(!low){mt(MAT.ASHLAR,PORT.map(v=>v*.6));const p=op(c,.07,55.5,56.06);dark(F,p,.004,[96,92,84])}});
  st(.8);lathe(0,YT,[[.4,56.38],[.39,56.5],[.33,56.75],[.2,57.0],[.1,57.18],[.07,57.28]],low?8:14);mt(MAT.PLAIN,GOLD);lathe(0,YT,[[.09,57.26],[.06,57.34],[.05,57.52],[.1,57.56]],8);{const r=.25,p=[];for(let i=0;i<=(low?6:10);i++){const t=-PI/2+PI*i/(low?6:10);p.push([Math.max(0,cos(t)*r),57.9+sin(t)*r])}lathe(0,YT,p,low?8:16)}
  lathe(0,YT,[[.045,58.15],[.04,59.5]],low?4:8);const X=new Frame([P(-.7071,YT-.7071),P(.7071,YT+.7071)]);mt(MAT.PLAIN,GOLD);B.box(X,.965,1.035,59.2,59.8,-.035,.035,'flrtb');B.box(X,.78,1.22,59.5,59.58,-.035,.035,'flrtb');B.q(X,[.965,59.2,-.035],[1.035,59.2,-.035],[1.035,59.8,-.035],[.965,59.8,-.035],[0,0,-1]);B.q(X,[.78,59.5,-.035],[1.22,59.5,-.035],[1.22,59.58,-.035],[.78,59.58,-.035],[0,0,-1]);
  // the flag and pointer of the vane, both sides
  for(const k of[-1,1]){const F=k<0?X:new Frame([X.p[1],X.p[0]]),m=v=>k<0?1+v:1-v;const w=(Q)=>{for(let i=0;i<Q.length-1;i++){const[a,l,h]=Q[i],[b,g,j]=Q[i+1];B.q(F,[m(a),l,.01],[m(b),g,.01],[m(b),j,.01],[m(a),h,.01],[0,0,1])}};w([[.04,58.68,59.12],[.35,58.72,59.16],[.7,58.82,59.2],[1.0,58.95,59.3],[1.15,59.15,59.22]]);w([[-.04,58.84,58.92],[-.5,58.84,58.9],[-.52,58.78,58.96],[-.8,58.86,58.88]]);w([[-.14,58.72,59.02],[-.28,58.68,59.06],[-.36,58.84,58.92]])}}
// ------------------------------------------------------------- the black and gold name boards of the Royal Air Force church
function board(F0,c0,y0,d=.1,K=1){const q0=F0.at(c0,.02),F=new Frame([[q0[0]-q0[2],q0[1]-q0[3]],[q0[0]+q0[2],q0[1]+q0[3]]]),c=F.L/2,y=0,fv=B.fv;B.fv=(f,s,h,...r)=>fv.call(B,f,c+(s-c)*K,y0+h*K,...r);mt(MAT.PLAIN,IRON);B.box(F,c-.74,c+.74,y+1.5,y+1.86,0,d,'flrtb');B.box(F,c-.38,c+.38,y+1.86,y+2.16,0,d,'flrtb');B.box(F,c-.15,c+.15,y+.5,y+1.5,0,d,'flrtb');B.box(F,c-.03,c+.03,y-2.5,y+.0,0,.05,'flr');const q=B.c;B.c=[46,112,146];for(const[a,z,h0,h1]of[[c-.7,c+.7,y+1.54,y+1.82],[c-.34,c+.34,y+1.88,y+2.13],[c-.11,c+.11,y+.53,y+1.54]])B.panel(F,a,z,h0,h1,d+.004);
  const G=[206,160,88];for(const[t,a,z,h0,h1]of[['ST CLEMENT',c-.64,c+.64,y+1.58,y+1.78],['R.A.F',c-.24,c+.24,y+1.92,y+2.1]]){const k=ctx.txt?.(t,'serif');if(k)sign(B,F,a,z,h0,h1,d+.01,k,G)}if(!low)[...'DANES'].forEach((t,i)=>{const k=ctx.txt?.(t,'serif');if(k)sign(B,F,c-.07,c+.07,y+1.34-i*.18,y+1.48-i*.18,d+.01,k,G)});
  if(!low){mt(MAT.PLAIN,IRON);for(const e of[-1,1])for(const[x,h,r]of[[.3,1.36,.11],[.52,1.34,.13],[.26,.95,.1],[.25,.62,.13]]){const Q=[];for(let i=0;i<=8;i++){const a=PI-i*2*PI/8;Q.push([c+e*x+cos(a)*r,y+h+sin(a)*r])}trim(F,Q,[[-.012,d-.02],[.012,d-.02],[.012,.02]],1)}
  mt(MAT.PLAIN,[150,112,62]);for(const e of[-1,1])for(const z of[1,-1]){B.q(F,[c,y+2.24,d],[c+e*.36,y+2.3,d-.02],[c+e*.36,y+2.42,d-.02],[c,y+2.4,d],[0,0,z]);B.q(F,[c+e*.36,y+2.3,d-.02],[c+e*.64,y+2.24,d-.04],[c+e*.7,y+2.38,d-.04],[c+e*.36,y+2.42,d-.02],[0,0,z])}lump(B,F,c,y+2.32,.10,.11,.12,d-.02);lump(B,F,c+.03,y+2.41,.045,.05,.08,d+.03);mt(MAT.PLAIN,[190,142,78]);B.box(F,c-.018,c+.018,y+.02,y+.44,d-.01,d+.02,'flr');B.box(F,c-.11,c+.11,y+.3,y+.335,d-.01,d+.02,'ftb');for(const e of[-1,1])B.q(F,[c,y+.0,d+.01],[c+e*.16,y+.08,d+.01],[c+e*.15,y+.14,d+.01],[c,y+.06,d+.01],[0,0,1])}delete B.fv}
function colliders(){const w=(a,b)=>ctx.colliders.push(['w',...P(...a),...P(...b)]),L=[[-3.6,6.5],[-3.6,1.27],[-3.6,-.5],[-2.3,-.6],[-2.0,.05],[2.0,.05],[2.3,-.6],[3.6,-.5],[3.6,1.27],[9.14,1.27],[9.14,6.45]];for(let i=0;i<L.length-1;i++)w(L[i],L[i+1]);w([-9.14,1.27],[-3.6,1.27]);w([-9.14,1.27],[-9.14,6.5]);w([-10.47,6.5],[-9.14,6.5]);w([9.14,6.45],[10.1,6.45]);const Q=BODY.Q;for(let i=0;i<Q.length-1;i++)w([Q[i][0],Q[i][1]],[Q[i+1][0],Q[i+1][1]])}
export const NUM=[28806,32085,32087,28811,28812];
export const inside=(x,y,m=0)=>{const[s,t]=loc(x,y);return t>-.6-m&&t<27.5+m&&Math.abs(s)<(t<1.2-m?3.7:10.8)+m||t>=27.5&&hyp(s-.2,(t-27.5)*.84)<10.5+m};
export function plan(c){const D=c.D;yardGround(D);for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='clement';
  const NT=0,bad=(x,y,m)=>NT||inside(x,y,m)||yardPlan(x,y,m);
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!bad(t[0],t[1],.5));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const k of['person','lamp','bench','car','bin','cab','bike','bollard','bus','shelter','post','signal'])if(Array.isArray(c.inst?.[k]))c.inst[k]=c.inst[k].filter(q=>!bad(q[0],q[1],k==='car'||k==='cab'||k==='bus'?1.2:.4));
  if(D.fence)D.fence=D.fence.filter(f=>!f[1].some(p=>inside(p[0],p[1],.3)));if(D.gates)D.gates=D.gates.filter(g=>!inside(g[0],g[1],.3))}
export function build(c){ctx=c;B=c.B;low=!!B.low;B.R=null;B.flag=0;B.ao=1;seed=1;
  outline();body();roof();westGable();vestibule(1);vestibule(-1);tower();stage1();stage2();stage3();
  at(0,0);{const F=fr([-3.3,-.46],[-2.3,-.46],0,0);F.R=null;board(F,.44,16.0,.1,.61)}{const F=BODY.F,s=BODY.cA[1]+5.33*.58;at(-4,36);board(F,s,15.8,.1,.59)}
  colliders();clementYard(ctx,{scansIn,P});B.bake=false}
