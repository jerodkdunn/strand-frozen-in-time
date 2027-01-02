// The Royal Opera Arcade (John Nash and G. S. Repton, 1816-18): a vaulted passage lit from above, bow-fronted shops along its west side, a stone arch at each end.
// Survey outline replaced: 28361. The entrance and the vaults are measured off two photographs; the Pall Mall end repeats the Charles II Street one, and the walls behind the shops are inferred.
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{sign}from'./facade.js?v=2b0547ed';
import{sweep,arc,line,qn}from'./lm_npg_kit.js?v=2b0547ed';
import{scroll}from'./lm_haymarket_orn.js?v=2b0547ed';
import{S,PI,cos,sin,hyp,begin,mt,bake,at,near,win,wall,bare,xy,rod,flat,rim,disc,face}from'./lm_haymarket_kit.js?v=2b0547ed';
const A=[-677.58,-183.82],L=76.76,U=[.49116,-.87107],V=[U[1],-U[0]],P=(t,x)=>[A[0]+U[0]*t+V[0]*x,A[1]+U[1]*t+V[1]*x];
const XC=3.0,HW=2.0,CL=1.7,T0=1.6,N=18,PI2=PI*2,BP=(L-2*T0)/N,IM=3.85,W=10.62;                 // passage centre and half widths from the east side; end blocks, bays, impost
const zf=t=>11.99-1.68*Math.max(-.02,Math.min(1.02,t/L));                                   // the paving falls gently to Pall Mall
const BLUE=[190,203,206],CREAM=[214,211,200],NAVY=[20,23,34],STONE=[186,172,152],GOLD=Object.assign([206,160,62],{mt:.95}),STUC=[226,221,204];
export function deck(x,y){const a=x-A[0],b=y-A[1],t=a*U[0]+b*U[1],d=a*V[0]+b*V[1];return t>-.05&&t<L+.05&&d>.9&&d<5.1?zf(t)+.02:null}
export function plan(c){const D=c.D;D.b=D.b.filter(b=>b.i!==28361&&b.o!==28361);const ins=(x,y)=>{const a=x-A[0],b=y-A[1],t=a*U[0]+b*U[1],d=a*V[0]+b*V[1];return t>-.3&&t<L+.3&&d>-.2&&d<W};if(D.pt?.tree){const k=D.pt.tree.map(t=>!ins(t[0],t[1]));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}for(const k of['person','lamp','bench','car','bin','cab','bike'])if(c.inst?.[k])c.inst[k]=c.inst[k].filter(q=>!ins(q[0],q[1]))}
const K2=.97;
const vz=(a,b,t,x)=>Math.sqrt(Math.max(0,a*a+b*b-t*t-x*x))*K2;
// one vaulted bay from t to t+BP
function bay(i){const B=S.B,low=S.low,t0=T0+i*BP,tm=t0+BP/2,a=BP/2-.2,b=HW,z=zf(tm),R=1.12,c=P(tm,XC);at(c);
  bake(true,()=>{mt(MAT.STUCCO,CREAM);const E=[],m=low?4:8;for(let k=0;k<4;k++)for(let j=0;j<m;j++){const u=-cos(PI*j/m);E.push([[u*a,-b],[a,u*b],[-u*a,b],[-a,-u*b]][k])}const n=E.length,ring=low?2:4,pt=(e,k)=>{const q=Math.atan2(e[1],e[0]),f=k/ring,x=e[0]*f+cos(q)*R*(1-f),y=e[1]*f+sin(q)*R*(1-f);return[x,y,vz(a,b,x,y)]},id=[];
    for(let k=0;k<=ring;k++)id.push(E.map(e=>{const[x,y,h]=pt(e,k),p=P(tm+x,XC+y),l=hyp(x,y,h/.94)||1,nx=-(U[0]*x+V[0]*y)/l,ny=-(U[1]*x+V[1]*y)/l;return B.v(p[0],p[1],zf(tm+x)+IM+h,nx,ny,-h/.94/l,x,y,1/2048,1/2048,k===ring?.72:.95)}));
    for(let k=0;k<ring;k++)for(let j=0;j<n;j++){const q=(j+1)%n;B.tri(id[k][j],id[k][q],id[k+1][q]);B.tri(id[k][j],id[k+1][q],id[k+1][j])}
    // drum of the skylight and the flat roof round it
    const h=vz(a,b,R,0),g=low?10:20,C=(r,y,j)=>{const q=j*PI2/g;return[c[0]+cos(q)*r,c[1]+sin(q)*r,y]};mt(MAT.STUCCO,[232,234,232]);for(let j=0;j<g;j++){const q=(j+.5)*PI2/g,o=[cos(q),sin(q),0];face([C(R,z+IM+h-(low?.22:.1),j),C(R,z+IM+h-(low?.22:.1),j+1),C(R,z+6.95,j+1),C(R,z+6.95,j)],o.map(v=>-v));face([C(R+.16,z+6.3,j),C(R+.16,z+6.3,j+1),C(R+.16,z+7.0,j+1),C(R+.16,z+7.0,j)],o);face([C(R,z+6.98,j),C(R,z+6.98,j+1),C(R+.18,z+6.98,j+1),C(R+.18,z+6.98,j)],[0,0,1])}
    mt(MAT.LEAD,[128,130,128]);for(let j=0;j<n;j++){const e=E[j],f=E[(j+1)%n],s=q=>P(tm+q[0]/a*BP/2,XC+q[1]*1.5+(q[1]<0?-.0:0)),k=q=>{const u=Math.atan2(q[1],q[0]);return P(tm+cos(u)*(R+.15),XC+sin(u)*(R+.15))};{const w=(q,x)=>[...q,zf(tm+x)+6.36],u=v=>cos(Math.atan2(v[1],v[0]))*(R+.15);face([w(k(e),u(e)),w(k(f),u(f)),w(s(f),f[0]/a*BP/2),w(s(e),e[0]/a*BP/2)],[0,0,1])}}});
  bake(false,()=>{mt(MAT.PLAIN,[226,230,230]);if(!low)B.lathe(c[0],c[1],[[R-.0,z+IM+vz(a,b,R,0)-.02],[R-.05,z+IM+vz(a,b,R,0)+.03],[R,z+IM+vz(a,b,R,0)+.09]],20);
    // glass cap, seen from above only, on iron bars
    mt(MAT.PLAIN,[142,158,164]);B.lathe(c[0],c[1],[[R+.1,z+7.0],[.12,z+7.38],[0,z+7.42]],low?8:14);mt(MAT.PLAIN,[90,96,98]);for(let k=0;k<(low?0:6);k++){const q=k*PI/3;rod([c[0]+cos(q)*R,c[1]+sin(q)*R,z+6.99],[...c,z+7.36],.014)}})}
// rib between two bays with its pilasters
function rib(t,end=0){const B=S.B,low=S.low,z=zf(t),n=low?6:16,w=.2,c=P(t,XC);at(c);bake(true,()=>{mt(MAT.STUCCO,BLUE);const X=(a,r,e)=>{const p=P(t+e*w,XC+cos(a)*r);return[...p,z+IM+sin(a)*r]};for(let j=0;j<n;j++){const a=PI*j/n,b=PI*(j+1)/n,m=(a+b)/2,o=[-V[0]*cos(m),-V[1]*cos(m),-sin(m)];face([X(a,CL,-1),X(b,CL,-1),X(b,CL,1),X(a,CL,1)],o);for(const e of[-1,1]){if(end===-e)continue;face([X(a,CL,e),X(b,CL,e),X(b,HW+.02,e),X(a,HW+.02,e)],[U[0]*e,U[1]*e,0])}}
    for(const g of[-1,1]){const x=XC+g*HW,F=bare(g<0?[P(t-w-.1,x),P(t+w+.1,x)]:[P(t+w+.1,x),P(t-w-.1,x)]);mt(MAT.STUCCO,BLUE);B.box(F,.1,.5,z,z+3.56,-.02,.3,'flr');B.box(F,.04,.56,z-.05,z+.92,-.02,.36,'flr');B.mould(F,.04,.56,[[.36,z+.92],[.3,z+1.0]]);B.mould(F,.1,.5,low?[[.3,z+3.5],[.42,z+3.8],[.42,z+IM],[0,z+IM]]:[[.3,z+3.42],[.33,z+3.44],[.33,z+3.5],[.3,z+3.52],[.3,z+3.62],[.34,z+3.68],[.41,z+3.74],[.42,z+3.8],[.42,z+IM],[0,z+IM]],{m0:1,m1:1});
      S.ctx.colliders.push(['w',...xy(F,.0,.36),...xy(F,.6,.36)])}});
  bake(false,()=>{mt(MAT.PLAIN,NAVY);rod([...P(t,XC-CL+.05),z+4.3],[...P(t,XC+CL-.05),z+4.3],low?.025:.02)})}
function lantern(t,z=zf(t)){const B=S.B,low=S.low,c=P(t,XC);at(c);bake(false,()=>{mt(MAT.PLAIN,NAVY);for(const g of[-1,1]){const q=(x,h)=>[...P(t,XC+g*x),z+h],C=low?[[1.62,4.0],[.85,3.55],[.2,3.15]]:[[1.62,4.0],[1.35,3.98],[1.05,3.84],[.8,3.6],[.55,3.34],[.35,3.2],[.2,3.15]];for(let i=0;i<C.length-1;i++)rod(q(...C[i]),q(...C[i+1]),.024);if(!low){mt(MAT.PLAIN,GOLD);for(let i=0;i<7;i++){const f=k=>{const a=-PI/2+k*.8,r=.085*(1-k*.09);return q(.72+cos(a)*r,3.66+sin(a)*r)};rod(f(i),f(i+1),.01)}mt(MAT.PLAIN,NAVY)}}
    const a0=Math.atan2(U[1],U[0])+PI/4,o={a0,a1:a0+PI2};B.lathe(c[0],c[1],[[.11,z+2.62],[.13,z+2.64],[.13,z+2.68]],4,o);B.lathe(c[0],c[1],[[.27,z+3.1],[.28,z+3.15],[.2,z+3.24],[.11,z+3.3],[.12,z+3.36],[.07,z+3.42]],low?4:10);mt(MAT.PLAIN,GOLD);B.lathe(c[0],c[1],[[.11,z+3.4],[.1,z+3.46],[.04,z+3.5],[.05,z+3.55],[.02,z+3.62],[0,z+3.68]],low?4:8);mt(MAT.PLAIN,[255,238,200]);B.emis=110;B.lathe(c[0],c[1],[[.12,z+2.68],[.25,z+3.1]],4,o);B.emis=0;mt(MAT.PLAIN,NAVY);if(!low)for(let k=0;k<4;k++){const q=a0+k*PI/2;rod([c[0]+cos(q)*.125,c[1]+sin(q)*.125,z+2.67],[c[0]+cos(q)*.26,c[1]+sin(q)*.26,z+3.11],.013)}S.ctx.glow.push([...c,z+2.9,.9])})}
// bow-fronted shop in bay i
function shop(i){const B=S.B,low=S.low,t1=T0+(i+1)*BP-.3,t0=T0+i*BP+.3,w=t1-t0,z=zf((t0+t1)/2),x=XC+HW,Q=(s,d)=>P(t1-s,x-d),F=bare([P(t1,x),P(t0,x)]),m=w/2,j=.34;at(Q(m,0));
  const pts=[[0,0],[.34,j],[m-.46,j],[m-.46,.0]],G=[[[0,0],[.34,j],1],[[.34,j],[m-.46,j],0]];
  bake(false,()=>{mt(MAT.PLAIN,NAVY);B.panel(F,0,w,z-.05,z+3.5,-.02);
    const seg=(a,b,k)=>{const E=bare([Q(...a),Q(...b)]),l=E.L;mt(MAT.PLAIN,NAVY);B.box(E,0,l,z-.05,z+.62,-.1,.03,'f');B.box(E,0,l,z+.6,z+.72,-.1,.09,'ftb');win(E,.02,l-.02,z+.72,z+2.72,-.03,4,i*17+k*5+3,NAVY,0);mt(MAT.PLAIN,NAVY);for(const s of k||low?[0,l]:[0,l/2,l])B.box(E,Math.max(0,s-.03),Math.min(l,s+.03),z+.72,z+2.75,-.03,.04,low?'f':'flr');B.box(E,0,l,z+2.2,z+2.25,-.03,.03,'ftb');S.ctx.colliders.push(['w',...Q(...a),...Q(...b)])};
    seg([0,0],[.34,j],1);seg([.34,j],[m-.5,j],0);seg([m+.5,j],[w-.34,j],0);seg([w-.34,j],[w,0],1);
    // the door, set back in the middle
    for(const e of[-1,1]){const E=bare(e<0?[Q(m-.5,j),Q(m-.5,0)]:[Q(m+.5,0),Q(m+.5,j)]);win(E,0,j,z+.72,z+2.72,0,4,i*7+e+9,NAVY,0);mt(MAT.PLAIN,NAVY);B.panel(E,0,j,z-.05,z+.72,0)}win(F,m-.45,m+.45,z,z+2.5,.0,6,i*13+1,NAVY,0);S.ctx.colliders.push(['w',...Q(m-.5,.02),...Q(m+.5,.02)]);
    // fascia and cornice following the bow
    const K=new Frame([Q(0,0),Q(.34,j),Q(w-.34,j),Q(w,0)],0,0);K.R=null;mt(MAT.PLAIN,NAVY,1.15);B.mould(K,0,K.L,low?[[.03,z+2.72],[.08,z+3.2],[.22,z+3.38],[0,z+3.5]]:[[.0,z+2.7],[.07,z+2.73],[.05,z+2.8],[.06,z+3.12],[.1,z+3.16],[.1,z+3.22],[.17,z+3.28],[.24,z+3.34],[.24,z+3.41],[.0,z+3.5]]);mt(MAT.PLAIN,NAVY);B.q(F,[0,z+2.72,0],[w,z+2.72,0],[w-.34,z+2.72,j],[.34,z+2.72,j],[0,-1,0],'t');
    if(!low){mt(MAT.PLAIN,GOLD,.8);const q=[['MAPS & PRINTS'],['BOOKS'],['GALLERY'],['HATTER'],['TEA & COFFEE'],['TAILOR']][i%6][0],E=bare([Q(.34,j),Q(w-.34,j)]),l=q.length*.1;sign(B,E,E.L/2-l,E.L/2+l,z+2.84,z+3.1,.075,S.ctx.txt?.(q,'serif'),[206,172,98])}});
  // little arched casement over the shop
  const r=.55;bake(true,()=>{mt(MAT.STUCCO,CREAM);B.panel(F,-.1,w+.1,z+3.4,z+5.65,-.04)});bake(false,()=>{win(F,m-r,m+r,z+3.75,z+4.78,-.0,4,i*11+2,[52,42,30],.3,{arch:.22});mt(MAT.PLAIN,[52,42,30]);if(!low)for(const s of[m-r,m,m+r])B.box(F,s-.022,s+.022,z+3.75,s===m?z+4.78:z+4.58,-.01,.03,low?'f':'flr');for(const y of low?[]:[3.77,4.28])B.box(F,m-r,m+r,z+y-.02,z+y+.02,-.01,.03,'f')})}
// stone entrance; c = centre of the arch along the frame, e = +1 when the blank side lies toward s=0
function gate(F,c,z,e){const B=S.B,low=S.low,a=c-2.1,b=c+2.1,r=1.08,sp=z+3.97,d=.3,n=low?8:16,o=F.L;at(xy(F,c));const ar=arc(c,sp,r,n);
  bake(true,()=>{mt(MAT.ASHLAR,STONE);flat(F,[[a,z-.3],[a,z+6.3],[b,z+6.3],[b,z-.3],[c+r,z-.3],...ar.slice().reverse(),[c-r,z-.3]],[],d);for(const[s,g]of[[a,-1],[b,1]])B.q(F,[s,z-.3,-.1],[s,z-.3,d],[s,z+6.3,d],[s,z+6.3,-.1],[g,0,0],'s');
    // the way through: sides and barrel
    for(const g of[-1,1])B.q(F,[c+g*r,z-.3,d],[c+g*r,z-.3,-T0],[c+g*r,sp,-T0],[c+g*r,sp,d],[-g,0,0],'s',[1,.7,.7,1]);for(let i=0;i<n;i++){const p=ar[i],q=ar[i+1],m=PI-PI*(i+.5)/n;B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],q[1],-T0],[p[0],p[1],-T0],[-cos(m),-sin(m),0],'t',[1,1,.7,.7])}
    const K=bare([xy(F,o,-T0),xy(F,0,-T0)]),k=o-c,ak=arc(k,sp,r,n);mt(MAT.STUCCO,CREAM);flat(K,[[k-HW,z-.2],[k-HW,z+5.9],[k+HW,z+5.9],[k+HW,z-.2],[k+r,z-.2],...ak.slice().reverse(),[k-r,z-.2]],[],0);
    mt(MAT.ASHLAR,STONE,1.04);sweep(B,F,[[c-r,sp-.14],...ar,[c+r,sp-.14]],low?[[.4,d],[.38,d+.08],[0,d+.05],[0,d]]:[[.4,d],[.39,d+.13],[.34,d+.14],[.31,d+.09],[.3,d+.06],[.2,d+.06],[.19,d+.03],[.04,d+.03],[.03,d+.06],[0,d+.06],[0,d]],{smooth:1});
    // imposts run back through the arch
    for(const g of[-1,1]){const s0=g<0?a:c+r,s1=g<0?c-r:b,G=new Frame(g<0?[xy(F,a,-.1),xy(F,a,d),xy(F,c-r,d),xy(F,c-r,-T0)]:[xy(F,c+r,-T0),xy(F,c+r,d),xy(F,b,d),xy(F,b,-.1)],0,0);G.R=null;const q=(pr)=>B.mould(G,0,G.L,pr);q(low?[[0,z+3.5],[.16,z+3.7],[.17,z+3.83],[0,z+3.88]]:[[0,z+3.33],[.03,z+3.35],[.03,z+3.4],[0,z+3.42],[0,z+3.56],[.05,z+3.6],[.13,z+3.67],[.14,z+3.72],[.17,z+3.74],[.17,z+3.83],[0,z+3.88]]);q([[.07,z-.3],[.07,z+.6],[.03,z+.68],[0,z+.7]]);
      const m=(s0+s1)/2;mt(MAT.ASHLAR,STONE,1.1);B.box(F,m-.42,m+.42,z+2.22,z+2.92,d,d+.012,'f');mt(MAT.ASHLAR,STONE,1.04)}
    B.box(F,c-.1,c+.1,z+5.0,z+5.52,d,d+.27,'flrb');B.box(F,c-.13,c+.13,z+5.5,z+5.66,d,d+.33,'flrtb');
    for(const g of[-1,1]){const x=c+g*1.52;sweep(B,F,arc(x,z+5.27,.26,low?8:20,PI,-PI),low?[[0,d],[-.04,d+.06],[-.12,d]]:[[0,d],[-.01,d+.1],[-.06,d+.11],[-.08,d+.04],[-.11,d+.06],[-.14,d+.01],[-.15,d+.005]],{smooth:1})}
    const H=new Frame([xy(F,a,-.6),xy(F,a,d),xy(F,b,d),xy(F,b,-.6)],0,0);H.R=null;B.mould(H,0,H.L,[[0,z+5.84],[.05,z+5.87],[.05,z+5.93],[0,z+5.96]]);B.mould(H,0,H.L,[[0,z+6.2],[.05,z+6.22],[.08,z+6.3],[.14,z+6.34],[.36,z+6.37],[.36,z+6.48],[.44,z+6.58],[.44,z+6.64],[0,z+6.7]]);mt(MAT.LEAD,[120,118,112]);B.q(F,[a,z+6.7,d],[b,z+6.7,d],[b,z+6.7,-T0],[a,z+6.7,-T0],[0,1,0],'t');
    // lower stone strip on the blank side, white stucco front to the other
    const lo=e>0?[0,a]:[b,o],hi=e>0?[b,o]:[0,a];mt(MAT.ASHLAR,STONE,.96);B.box(F,lo[0],lo[1],z-.3,z+5.4,-.2,.05,'ft');B.mould(F,lo[0],lo[1],[[.05,z+5.0],[.1,z+5.04],[.12,z+5.1],[.2,z+5.24],[.2,z+5.34],[.05,z+5.42]]);
    const u=hi[0],v=hi[1],w=v-u,O=[];for(let i=0;i<2;i++){const m=u+w*(i+.5)/2;O.push([[m-.9,z+.7],[m-.9,z+2.9],[m+.9,z+2.9],[m+.9,z+.7]])}mt(MAT.STUCCO,STUC);flat(F,[[u,z-.5],[u,z+5.1],[v,z+5.1],[v,z-.5]],O,0);for(const h of O)rim(F,h,0,-.2);B.mould(F,u,v,[[0,z+4.3],[.05,z+4.33],[.05,z+4.4],[0,z+4.43]]);B.mould(F,u,v,[[0,z+4.98],[.06,z+5.0],[.1,z+5.1],[.22,z+5.16],[.24,z+5.34],[0,z+5.42]]);F.O=O;
    mt(MAT.STUCCO,STUC,.9);const J=bare([xy(F,v,-.3),xy(F,u,-.3)]);B.panel(J,0,J.L,z+5.2,z+5.4,0);B.q(F,[u,z+5.41,0],[v,z+5.41,0],[v,z+5.41,-.3],[u,z+5.41,-.3],[0,1,0],'t')});
  bake(false,()=>{for(const h of F.O){win(F,h[0][0],h[2][0],h[0][1],h[1][1],-.18,3,Math.round(h[0][0]*7)+5,[40,42,50],.1)}
    const t=S.ctx.txt;for(const g of[-1,1]){const m=c+g*(r+2.1)/2;for(const[i,q]of['ROYAL','OPERA','ARCADE'].entries()){const w=[.3,.3,.37][i];sign(B,F,m-w,m+w,z+2.68-i*.19,z+2.87-i*.19,d+.02,t?.(q,'serif'),[84,68,52])}
      mt(MAT.PLAIN,[32,32,34]);B.box(F,m-.07,m+.07,z+3.0,z+3.34,d,d+.05,'flrtb');const p=xy(F,m,d+.1);B.lathe(p[0],p[1],[[.04,z+3.08],[.045,z+3.3]],6)}
    // glazed roundel with the name, hung in the arch
    mt(MAT.PLAIN,NAVY);sweep(B,F,arc(c,z+3.96,.94,low?12:28,PI,-PI),[[0,d-.5],[0,d-.46],[-.03,d-.46],[-.03,d-.5]],{smooth:1});for(const g of[-1,1])rod([...xy(F,c+g*.5,d-.48),z+4.75],[...xy(F,c+g*.58,d-.48),z+4.87],.02);if(!low)for(let k=-4;k<=4;k++){const x=k*.2,h=Math.sqrt(.88-x*x);B.box(F,c+x-.006,c+x+.006,z+3.96-h,z+3.96+h,d-.5,d-.49,'flr')}sign(B,F,c-.74,c+.74,z+4.14,z+4.4,d-.45,t?.('ROYAL OPERA','serif'),[226,190,84]);sign(B,F,c-.5,c+.5,z+3.8,z+4.06,d-.45,t?.('ARCADE','serif'),[226,190,84]);
    // iron gates folded back against the sides
    for(const g of[-1,1]){const x=c+g*(r-.07),K=bare(g<0?[xy(F,x,-.25),xy(F,x,-1.3)]:[xy(F,x,-1.3),xy(F,x,-.25)]);mt(MAT.PLAIN,NAVY);for(const y of[.1,1.2,2.2,2.9])B.box(K,0,1.05,z+y,z+y+.05,-.02,.02,'ftb');for(let s=0;s<=1.051;s+=low?.35:.105)B.box(K,s-.01,s+.01,z+.1,z+3.05+(s>.5?1:1)*.25*Math.abs(s-.52),-.01,.01,low?'f':'flr');if(!low)near(()=>{mt(MAT.PLAIN,GOLD,.9);for(const y of[1.3,2.3])for(let s=.16;s<1;s+=.21)line(B,K,scroll(s,z+y+.2,.085,2.6,-.6,1,.45,4),.012,.02,.02)})}});
  for(const g of[-1,1]){const p=xy(F,c+g*r,d+.1),q=xy(F,c+g*r,-T0),k=xy(F,g<0?a:b,d+.1);S.ctx.colliders.push(['w',...p,...q],['w',...p,...k])}S.ctx.colliders.push(['w',...xy(F,0,.05),...xy(F,a,.05)],['w',...xy(F,b,.05),...xy(F,o,.05)])}
export function build(c){begin(c);const B=c.B,low=S.low;const t0=globalThis.PROF&&[...B.chunks.values()].reduce((a,q)=>a+q.tris,0);
  const FN=wall([P(0,0),P(0,W)],11.5,18.9,.45),FS=wall([P(L,W),P(L,0)],9.8,17.2,.45);gate(FN,XC,zf(0),1);gate(FS,FS.L-XC,zf(L),-1);
  for(let i=0;i<N;i++){bay(i);shop(i)}for(let i=0;i<=N;i++)rib(T0+i*BP,i===0?1:i===N?-1:0);lantern(.55,zf(0)+.1);lantern(L-.55,zf(L)+.1);for(let i=1;i<N;i+=2)lantern(T0+i*BP);
  for(let i=0;i<N;i++){const a=T0+i*BP,b=a+BP,z=zf((a+b)/2);at(P(a+BP/2,XC));bake(true,()=>{
      mt(MAT.YORK,[132,124,112]);const q=(t,x)=>[...P(t,x),zf(t)+.02];face([q(a,.95),q(b,.95),q(b,XC+HW+.05),q(a,XC+HW+.05)],[0,0,1],.85);
      const E=bare([P(a,XC-HW),P(b,XC-HW)]);mt(MAT.STUCCO,CREAM);B.panel(E,0,E.L,z-.1,z+5.7,0);
      // outer walls and the roof over the shops
      const Ww=bare([P(b,W),P(a,W)]);mt(MAT.BRICK,[168,150,124]);B.panel(Ww,0,Ww.L,z-1.6,z+5.2,0);mt(MAT.LEAD,[124,126,124]);const R0=i?a:.25,R1=i<N-1?b:L-.25,h=(t,y)=>zf(t)+y;face([[...P(R0,XC+HW),h(R0,5.3)],[...P(R1,XC+HW),h(R1,5.3)],[...P(R1,W+1.1),h(R1,5.02)],[...P(R0,W+1.1),h(R0,5.02)]],[0,0,1]);const Wi=bare([P(a,XC+3.0),P(b,XC+3.0)]);mt(MAT.STUCCO,CREAM,.85);B.panel(Wi,0,Wi.L,z+5.0,z+6.37,0)})}
  // paving of the two thresholds
  bake(true,()=>{mt(MAT.YORK,[132,124,112]);const q=(t,x)=>[...P(t,x),zf(t)+.02];for(const[a,b]of[[-.35,T0],[L-T0,L+.35]]){at(P(a,XC));face([q(a,XC-1.1),q(b,XC-1.1),q(b,XC+1.1),q(a,XC+1.1)],[0,0,1],.9)}});
  S.ctx.colliders.push(['w',...P(T0,XC-HW+.02),...P(L-T0,XC-HW+.02)],['w',...P(0,0),...P(L,0)],['w',...P(0,W),...P(L,W)]);B.bake=false;B.R=null;if(globalThis.PROF)console.log('Arcade',[...B.chunks.values()].reduce((a,q)=>a+q.tris,0)-t0)}
