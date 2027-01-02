// Mason's tools shared by the north side of Leicester Square: carved panels, wreathed ovals, balusters, casements, mansards, plain backs.
import{MAT,Frame}from'./builder.js?v=3c857997';
import{sign}from'./facade.js?v=3c857997';
import{sweep,arc,line,qn}from'./lm_npg_kit.js?v=3c857997';
import{frond,band as strap,scroll,boss,badge}from'./lm_haymarket_orn.js?v=3c857997';
import{S,PI,cos,sin,hyp,mt,bake,at,near,win,wall,bare,poly,xy,rod,walls,flat,rim,disc,face,sheet}from'./lm_haymarket_kit.js?v=3c857997';
export{MAT,Frame,sign,sweep,arc,line,qn,frond,strap,scroll,boss,badge,S,PI,cos,sin,hyp,mt,bake,at,near,win,wall,bare,poly,xy,rod,walls,flat,rim,disc,face,sheet};
let sd=11;export const seed=()=>sd+=7;export const reseed=()=>{sd=11};
export const bx=(f,a,b,y0,y1,d0,d1,s='flrtb',ao)=>S.B.box(f,a,b,y0,y1,d0,d1,s,ao);
// for the headset: the same profile with its small steps left out (they are less than t apart)
export const slim=(P,t=.065)=>{if(!S.low||P.length<4)return P;const go=(a,b)=>{let m=0,k=-1;const A=P[a],C=P[b],L=Math.hypot(C[0]-A[0],C[1]-A[1])||1e-6;for(let i=a+1;i<b;i++){const e=Math.abs((P[i][0]-A[0])*(C[1]-A[1])-(P[i][1]-A[1])*(C[0]-A[0]))/L;if(e>m){m=e;k=i}}return m>t?[...go(a,k),...go(k,b).slice(1)]:[A,C]};return go(0,P.length-1)};
export const mo=(f,a,b,d,p,o={m0:0,m1:0})=>S.B.mould(f,a,b,slim(p).map(q=>[q[0]+d,q[1]]),o);
export const rect=(a,b,y0,y1)=>[[a,y0],[a,y1],[b,y1],[b,y0]];
export const oc=(c,y0,sp,r,n=10,k=1)=>[[c-r,y0],[c-r,sp],...arc(c,sp,r,S.low?6:n).slice(1,-1).map(p=>[p[0],sp+(p[1]-sp)*k]),[c+r,sp],[c+r,y0]];
export const oval=(c,y,a,b,n=S.low?10:20)=>Array.from({length:n},(_,i)=>{const t=-2*PI*i/n+PI;return[c+cos(t)*a,y+sin(t)*b]});
export const ring=(c,y,a,b,n)=>{const o=oval(c,y,a,b,n);return[...o,o[0]]};
// point on a wall line, as map coordinates with height
export const P3=(f,s,d,h)=>[...xy(f,s,d),h];
// lettering centred on c, foot y, letter-row height H
export const text=(f,c,y,H,d,t,font,col,W)=>{const q=S.ctx.txt?.(t,font);if(!q)return 0;const w=W||q.w/62*H;sign(S.B,f,c-w/2,c+w/2,y,y+H,d,q,col);return w};
// white casement: outer frame, mullions at the given places (from the centre), transom level
export function casement(f,a,b,y0,y1,d,o={}){const low=S.low,c=(a+b)/2,W=o.col||[238,238,234],k=o.k||.075;win(f,a,b,y0,y1,d,4,seed(),W,o.cur??.9,o.arch?{arch:o.arch}:{});mt(MAT.PLAIN,W);const t=o.tr,sp=o.arch?y1-o.arch:y1,s=low?'f':'flr';
  for(const m of o.mu||[0])bx(f,c+m-k/2,c+m+k/2,y0,(o.up?sp:t??sp),d,d+.055,s);if(t)bx(f,a,b,t-k/2,t+k/2,d,d+.065,low?'f':'ftb');if(o.up!==0&&t&&!o.arch)bx(f,c-k/2,c+k/2,t,y1,d,d+.055,s);
  if(!o.bare){bx(f,a,a+k,y0,sp,d,d+.07,low?'f':'fr');bx(f,b-k,b,y0,sp,d,d+.07,low?'f':'fl');bx(f,a,b,y0,y0+k,d,d+.09,'ft');if(!o.arch)bx(f,a,b,y1-k,y1,d,d+.07,low?'f':'fb')}}
export const baluster=(f,c,y0,y1,d,r=1)=>{const q=xy(f,c,d),h=y1-y0;S.B.lathe(q[0],q[1],[[.06*r,y0],[.06*r,y0+h*.1],[.034*r,y0+h*.16],[.085*r,y0+h*.38],[.05*r,y0+h*.64],[.03*r,y0+h*.78],[.06*r,y1]],S.low?3:5,{F:f.R?f:null,s:c,ur:.06})};
// row of balusters between rail and plinth; gaps = pedestals [from,to]
export function balus(f,a,b,y0,y1,d,ped,col,o={}){const r=.13,t=.14,w=o.w||.26;bake(true,()=>{mt(o.m??MAT.ASHLAR,col);bx(f,a,b,y0,y0+r,d-w/2,d+w/2,'fbt');S.B.mould(f,a,b,[[d-w/2-.03,y1-t],[d+w/2,y1-t],[d+w/2+.05,y1-t*.6],[d+w/2+.05,y1-t*.1],[d+w/2,y1],[d-w/2-.03,y1]],{m0:o.m0||0,m1:o.m1||0});for(const[u,v]of ped){bx(f,u,v,y0,y1,d-w/2-.03,d+w/2+.03,'flrt');bx(f,u-.03,v+.03,y1-t,y1+.02,d-w/2-.06,d+w/2+.08,'flrtb')}});
  const X=[a,...ped.flat(),b],go=()=>{mt(o.m??MAT.ASHLAR,col,.97);for(let i=0;i<X.length;i+=2){const u=X[i],v=X[i+1],n=Math.floor((v-u)/(S.low?.5:o.step||.25));for(let k=0;k<n;k++){const c=u+(v-u)*(k+.5)/n;if(S.low)bx(f,c-.08,c+.08,y0+r,y1-t,d-.05,d+.05,'f');else baluster(f,c,y0+r,y1-t,d,o.r||1)}}};bake(false,()=>S.low?go():near(go))}
// oval window ringed by a carved wreath of leaves and scrolls
export function wreath(f,c,y,a,b,d,col,o={}){const low=S.low,K=o.k||1;bake(true,()=>{mt(MAT.ASHLAR,col);sweep(S.B,f,low?ring(c,y,a,b,9):ring(c,y,a,b),low?[[.17*K,d],[.1*K,d+.12],[0,d+.03],[0,d-.16]]:[[.17*K,d],[.15*K,d+.1],[.07*K,d+.12],[.05*K,d+.05],[0,d+.03],[0,d-.16]],{smooth:1})});
  // ring of curled ribbons round the light, leaves springing between them
  if(low)return;near(()=>{mt(MAT.ASHLAR,col,.95);const m=P=>P.map(p=>[2*c-p[0],p[1]]),L=(P,w,x)=>{line(S.B,f,P,w*K,d,x);line(S.B,f,m(P),w*K,d,x)};for(const g of[-1,1]){L(curl(c+a+.2*K,y+g*(b*.55+.06*K),.17*K,g*2.6,g*-1.9,1.2),.055,.15);L(curl(c+(a*.45+.08*K),y+g*(b+.2*K),.15*K,g*-.4,g*2.9,1.2),.05,.15);for(const e of[-1,1]){frond(f,c+e*(a+.16*K),y+g*.05,e>0?g*.9:PI-g*.9,.34*K,.11*K,d+.02,.13,2,-e*g*.7);frond(f,c+e*(a*.75+.12*K),y+g*(b*.8+.14*K),e>0?g*.7:PI-g*.7,.3*K,.11*K,d+.03,.14,2,e*g*.9)}}boss(f,c,y+b+.2*K,.13*K,.12*K,d+.05,.16,7);frond(f,c,y+b+.26*K,PI/2,.24*K,.13*K,d+.04,.13,2);frond(f,c,y-b-.1*K,-PI/2,.3*K,.14*K,d+.03,.14,2)})}
// spiral: starts at radius r and angle a0, winds by `turn`, tightening
export const curl=(x,y,r,a0,turn,k=1,n=9)=>Array.from({length:n},(_,i)=>{const t=i/(n-1),q=r*(1-.78*t);return[x+cos(a0+turn*k*1.9*t)*q,y+sin(a0+turn*k*1.9*t)*q]});
export function ovalGlass(f,c,y,a,b,d,W=[238,238,234]){win(f,c-a,c+a,y-b,y+b,d,4,seed(),W,.3,{arch:b});mt(MAT.PLAIN,W);const k=.045;bake(false,()=>{for(const m of[-a*.3,a*.3])bx(f,c+m-k/2,c+m+k/2,y-b*.9,y+b*.9,d,d+.04,S.low?'f':'flr');for(const m of[-b*.3,b*.3])bx(f,c-a*.95,c+a*.95,y+m-k/2,y+m+k/2,d,d+.045,S.low?'f':'ftb')})}
// panel of scrolling leaves, mirrored about a boss
export function carve(f,a,b,y0,y1,d,col,o={}){if(S.low)return;near(()=>{const c=(a+b)/2,h=y1-y0,w=(b-a)/2,m=(y0+y1)/2,B=S.B;mt(MAT.ASHLAR,col,.72);B.panel(f,a,b,y0,y1,d+.006);mt(MAT.ASHLAR,col,o.t||1);
  const bud=(x,y,r,z)=>{const R=Array.from({length:6},(_,i)=>[x+cos(i*PI/3)*r,y+sin(i*PI/3)*r]);for(let i=0;i<6;i++){const p=R[i],q=R[(i+1)%6],t=(i+.5)*PI/3;B.q(f,[...p,d],[...q,d],[x,y,d+z],[x,y,d+z],[cos(t)*.75,sin(t)*.75,.65])}};
  if(w<h*.5){for(const g of[-1,1]){for(const e of[-1,1]){line(B,f,curl(c+e*w*.46,m+g*h*.2,w*.42,e>0?PI:0,-e*g*2.3,1,7),h*.05,d,h*.17);frond(f,c,m+g*h*.06,g*PI/2-e*g*.55,h*.44,w*.3,d,h*.14,2,-e*g*.7)}}bud(c,m,h*.14,h*.24);return}
  // a stem runs in waves from the middle outward; each wave holds a spiral ending in a bud, with leaves filling the corners
  const x0=h*.2,n=Math.max(1,Math.round((w-x0)/(h*.78))),q=(w-x0)/n;for(const e of[-1,1]){for(let i=0;i<n;i++){const u=x0+q*i,g=i%2?-1:1,r=Math.min(q*.46,h*.37),x=c+e*(u+q*.5),y=m-g*h*.02,X=(s,t)=>[c+e*(u+q*s),m+g*h*t];
      line(B,f,[X(0,.3),X(.2,.43),X(.5,.45),X(.8,.38),X(1,.02)].slice(0,i<n-1?5:4),h*.045,d,h*.14);line(B,f,curl(x,y,r,e>0?g*2.1:PI-g*2.1,e*g*-2.5,1,10),h*.055,d,h*.19);bud(x,y,r*.34,h*.24);
      const F=(s,t,A,l,z=.15)=>frond(f,...X(s,t),e>0?g*A:PI-g*A,h*l,h*.1,d,h*z,2,-e*g*.8);F(.04,.12,-1.0,.4);F(.3,-.34,-.1,.38);F(.62,-.36,.5,.36);F(.9,.3,.2,.3)}}bud(c,m+h*.08,h*.2,h*.3);frond(f,c,m+h*.15,PI/2,h*.32,h*.14,d+.01,h*.2,2);for(const e of[-1,0,1])frond(f,c+e*h*.04,m-h*.05,-PI/2+e*.6,h*.4,h*.11,d,h*.16,2)})}
// carving that fills the corner between an arch and the square above it. e = side
export function spandrel(f,c,sp,r,x1,top,e,d,col){if(S.low)return;near(()=>{mt(MAT.ASHLAR,col,.93);const w=x1-r;for(const[t,k]of[[.62,.9],[.85,1],[1.06,.9],[1.25,.62]]){const q=r+.2,x=c+e*cos(t)*q,y=sp+sin(t)*q;frond(f,x,y,e>0?t*.55:PI-t*.55,Math.min(.5*k,(r+w-cos(t)*q)*1.0),.15*k,d,.11,2,e*.9)}line(S.B,f,scroll(c+e*(r*.82+.16),top-.24,.17,-1.6,2.4,e,.5,4),.04,d,.1)})}
// pitched-in roof sheets between two rings of the same number of points
export function rings(A,B2,h0,h1,m,c,skip=[]){mt(m,c);for(let i=0;i<A.length;i++){if(skip.includes(i))continue;const j=(i+1)%A.length;sheet([[...A[i],h0],[...A[j],h0],[...B2[j],h1],[...B2[i],h1]],1,[...outN(A[i],A[j]),.5])}}
export const outN=(a,b)=>{const l=hyp(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/l,-(b[0]-a[0])/l]};
// polygon moved inward by a different amount on each edge (outline anticlockwise, outward to the right of travel)
export function inset(P,D){const n=P.length,L=P.map((p,i)=>{const q=P[(i+1)%n],N=outN(p,q),d=D[i];return[p[0]-N[0]*d,p[1]-N[1]*d,(q[0]-p[0]),(q[1]-p[1])]});return P.map((_,i)=>{const a=L[(i+n-1)%n],b=L[i],k=a[2]*b[3]-a[3]*b[2];if(Math.abs(k)<1e-6)return[b[0],b[1]];const t=((b[0]-a[0])*b[3]-(b[1]-a[1])*b[2])/k;return[a[0]+a[2]*t,a[1]+a[3]*t]})}
// plain back or flank wall with rows of sash windows. rows = [[y0,y1]..]
export function plain(p,y0,y1,c,o={}){const f=wall(p,y0,y1,1);at(xy(f,f.L/2));bake(true,()=>{mt(o.m??MAT.BRICK,c);S.B.panel(f,0,f.L,y0,y1,0);if(!o.nocap){mt(MAT.ASHLAR,o.cap||[168,160,146]);bx(f,0,f.L,y1-.16,y1+.02,-.3,.05,'ftbl')}});
  if(o.rows){const n=o.n||Math.max(1,Math.floor(f.L/3.2)),w=o.w||1.05;bake(false,()=>{for(const[a,b]of o.rows)for(let i=0;i<n;i++){const s=f.L*(i+.5)/n;mt(MAT.ASHLAR,o.cap||[190,184,170]);bx(f,s-w/2-.08,s+w/2+.08,a-.12,a,0,.08,'ft');win(f,s-w/2,s+w/2,a,b,.02,0,seed(),o.fr||[226,224,216],.5)}})}return f}
// sheet that takes its light from place s on the lit wall f
export function lsheet(P,out,f,s,ao=1){const B=S.B,a=P[0],b=P[1],c=P[2],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...n)*(n[0]*out[0]+n[1]*out[1]+n[2]*out[2]<0?-1:1)||1;n=n.map(q=>q/l);const k=hyp(n[0],n[1]),t=k>.05?[-n[1]/k,n[0]/k]:[1,0],id=P.map(p=>{const m=f?.R?B.lmuv(f.R,s,p[2]):[1/2048,1/2048];return B.v(p[0],p[1],p[2],...n,p[0]*t[0]+p[1]*t[1],k>.05?p[2]/Math.max(.25,k):p[1],m[0],m[1],ao)});for(let i=1;i<P.length-1;i++)B.tri(id[0],id[i],id[i+1])}
// a plain frame that borrows the light of stretch s0..s1 of the lit wall f
export const share=(g,f,s0,s1)=>{const R=f.R;if(R)g.R={...R,x:R.x+s0/f.L*(R.w-1),w:1+(R.w-1)*((s1-s0)/f.L),L:g.L,pts:g.p};return g};
// walk-blocking line round a shape
export const block=P=>walls(P,1);
