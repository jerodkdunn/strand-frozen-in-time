// Shared by the three Haymarket buildings: colours, clear glass, walls that carry baked light, and local axes for roofs and tower tops.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{glass}from'./facade.js?v=87c20b03';
export const hyp=Math.hypot,PI=Math.PI,cos=Math.cos,sin=Math.sin;
export const S={};                                        // the running build: S.ctx, S.B, S.low
export const begin=c=>{S.ctx=c;S.B=c.B;S.low=c.B.low?1:0;c.B.R=null;c.B.flag=0;c.B.ao=1;c.B.emis=0};
export const mt=(m,c,k=1)=>{const B=S.B;B.m=m;B.c=k===1?c:c.map(v=>Math.min(255,v*k));B.flag=0};
export const bake=(b,f)=>{const B=S.B,q=B.bake;B.bake=b;f();B.bake=q};
export const at=(p,k='hero')=>S.B.sel(p[0],p[1],k);
export const near=(f)=>{const B=S.B,k=B.kind,M=B.M;B.kind='hi';B.M=B.mesh('hi');const b=B.bake;B.bake=false;f();B.kind=k;B.M=M;B.bake=b};   // fine work drawn only close up
export const h1=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const h11=p=>{p=p*.1031%1;p*=p+33.33;p*=p+p;return p%1},CLR=[],SOME=[];for(let i=0;i<256;i++){const c=h11(i*2.3+5);if(c>.79)CLR.push(i);else if(c<.6)SOME.push(i)}
// glass without curtains (some=0) or with a share of curtains and blinds
export const win=(F,a,b,y0,y1,d,t,n,c,some=.05,o={})=>{const v=h1(n*3.17+a*1.31+y0*.77),l=v<some?SOME:CLR;glass(S.B,F,a,b,y0,y1,d,t,l[Math.floor(h1(n*1.7+b+y1*2.3)*l.length)],c,o)};
export const lit=(F,h0,h1,res=1)=>{const R=S.B.rect(F.L,h1-h0,res);R.y0=h0;R.pts=F.p;F.R=R;return F};
export const wall=(p,h0,h1,res,k0=0,k1=0)=>lit(new Frame(p,k0,k1),h0,h1,res);
export const bare=(p,k0=0,k1=0)=>{const F=new Frame(p,k0,k1);F.R=null;return F};
export const poly=(p,h,up=1,holes=[])=>S.B.poly(p,holes,h,up,S.ctx.triF);
export const xy=(F,s,d=0)=>{const a=F.at(s,d);return[a[0],a[1]]};
// wall with rectangular holes: O = [[s0,s1,h0,h1]..] sorted into columns that do not overlap sideways unless they share the same s0,s1
export function pierced(F,a,z,r0,r1,O,d=0){const B=S.B,C=new Map;for(const o of O){const k=o[0].toFixed(3)+o[1].toFixed(3);(C.get(k)||C.set(k,[]).get(k)).push(o)}const L=[...C.values()].sort((p,q)=>p[0][0]-q[0][0]);let s=a;
  for(const c of L){const[x0,x1]=c[0];B.panel(F,s,x0,r0,r1,d);let y=r0;for(const o of c.sort((p,q)=>p[2]-q[2])){B.panel(F,x0,x1,y,o[2],d);y=o[3]}B.panel(F,x0,x1,y,r1,d);s=x1}B.panel(F,s,z,r0,r1,d)}
// the four (or three) sides of a hole running back into the wall
export function reveal(F,x0,x1,y0,y1,d0,d1,sill=1){const B=S.B;B.q(F,[x0,y0,d0],[x0,y0,d1],[x0,y1,d1],[x0,y1,d0],[1,0,0],'s',[.9,.6,.55,.8]);B.q(F,[x1,y0,d0],[x1,y0,d1],[x1,y1,d1],[x1,y1,d0],[-1,0,0],'s',[.9,.6,.55,.8]);B.q(F,[x0,y1,d0],[x1,y1,d0],[x1,y1,d1],[x0,y1,d1],[0,-1,0],'t',[.6,.6,.4,.4]);if(sill)B.q(F,[x0,y0,d0],[x1,y0,d0],[x1,y0,d1],[x0,y0,d1],[0,1,0],'t',[1,1,.7,.7])}
// flat shape of any points [x,y,h] with its normal turned toward (nx,ny,nh)
export function face(P,n,ao=1){const B=S.B,l=hyp(...n)||1,N=n.map(v=>v/l),k=hyp(N[0],N[1]),t=k>.05?[-N[1]/k,N[0]/k]:[1,0],id=P.map(p=>B.v(p[0],p[1],p[2],N[0],N[1],N[2],p[0]*t[0]+p[1]*t[1],k>.05?p[2]/Math.max(.25,k):p[0]*-t[1]+p[1]*t[0],1/2048,1/2048,ao));for(let i=1;i<P.length-1;i++)B.tri(id[0],id[i],id[i+1])}
// normal of a plane through three points, upward or toward `out`
export function nrm(a,b,c,out=[0,0,1]){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],s=n[0]*out[0]+n[1]*out[1]+n[2]*out[2];return s<0?n.map(x=>-x):n}
export const sheet=(P,ao=1,out)=>face(P,nrm(P[0],P[1],P[2],out),ao);
// square bar between two points
export function rod(a,b,r){const B=S.B,d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...d),t=d.map(v=>v/l),s=Math.abs(t[2])>.9?[1,0,0]:[t[1],-t[0],0],sl=hyp(...s),u=s.map(v=>v/sl),w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],c=[[1,1],[-1,1],[-1,-1],[1,-1]];
  for(let k=0;k<4;k++){const[p,q]=c[k],[e,f]=c[(k+1)%4],n=[0,1,2].map(j=>u[j]*(p+e)/2+w[j]*(q+f)/2),V=(z,p,q)=>B.v(z[0]+(u[0]*p+w[0]*q)*r,z[1]+(u[1]*p+w[1]*q)*r,z[2]+(u[2]*p+w[2]*q)*r,...n,0,0,1/2048,1/2048,1),i=V(a,p,q),j=V(a,e,f),m=V(b,e,f),o=V(b,p,q);B.tri(i,j,m);B.tri(i,m,o)}}
export const walls=(P,closed=0)=>{for(let i=0;i<P.length-1+closed;i++)S.ctx.colliders.push(['w',...P[i],...P[(i+1)%P.length]])};
// a flat sheet in the plane d of frame F with holes of any shape; P and the holes are lists of [s,h]
export function flat(F,P,H,d=0,ao=()=>1,n=1){const B=S.B,T=S.ctx.triF(P,H),A=P.concat(...H),I=A.map(p=>B.fv(F,p[0],p[1],d,0,0,n,p[0],p[1],ao(p[0],p[1])));for(const t of T)B.tri(I[t[0]],I[t[1]],I[t[2]])}
export const round=(c,h,r,n)=>Array.from({length:n},(_,i)=>{const a=-2*PI*i/n;return[c+cos(a)*r,h+sin(a)*r]});
// the inner wall of a hole, from depth d0 to d1
export function rim(F,H,d0,d1,ao=.7){const B=S.B;let A=0;for(let i=0;i<H.length;i++){const a=H[i],b=H[(i+1)%H.length];A+=a[0]*b[1]-b[0]*a[1]}const g=A>0?-1:1;for(let i=0;i<H.length;i++){const a=H[i],b=H[(i+1)%H.length],x=b[0]-a[0],y=b[1]-a[1],l=hyp(x,y);if(l<1e-4)continue;B.q(F,[a[0],a[1],d0],[b[0],b[1],d0],[b[0],b[1],d1],[a[0],a[1],d1],[g*y/l,-g*x/l,0],Math.abs(x)>Math.abs(y)?'t':'s',[ao,ao,ao*.6,ao*.6])}}
// moulding carried up a slope: pr = [[dh,d]..] measured from the line a-b in frame coordinates
export function rake(F,a,b,pr,ao=1){const B=S.B,l=hyp(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,up=ux>0?1:-1;for(let j=0;j<pr.length-1;j++){const[h0,d0]=pr[j],[h1,d1]=pr[j+1];let nd=h1-h0,nh=-(d1-d0);const q=hyp(nd,nh)||1;nd/=q;nh/=q;const k=nh<-.3?.5:1;B.q(F,[a[0],a[1]+h0,d0],[b[0],b[1]+h0,d0],[b[0],b[1]+h1,d1],[a[0],a[1]+h1,d1],[-uy*up*nh,Math.abs(ux)*nh,nd],'f',[k*ao,k*ao,ao,ao])}}
// flat disc fan
export function disc(F,c,h,r,d,n,ao=.8){const B=S.B,m=B.fv(F,c,h,d,0,0,1,c,h,ao);let p=null,f=null;for(const q of round(c,h,r,n)){const v=B.fv(F,q[0],q[1],d,0,0,1,q[0],q[1],ao);if(p!==null)B.tri(m,p,v);else f=v;p=v}B.tri(m,p,f)}
// paving that follows the ground between two distances from a wall line
export function apron(F,a,b,d0,d1,m=MAT.YORK,c=[150,146,136],up=.03){const B=S.B,g=p=>(S.ctx.GH?.(...p)??11.5)+up,n=Math.max(1,Math.ceil((b-a)/4));mt(m,c);const R=Array.from({length:n+1},(_,i)=>{const s=a+(b-a)*i/n;return[d0,d1].map(d=>{const p=xy(F,s,d);return B.v(p[0],p[1],g(p),0,0,1,p[0],p[1],0,0,d===d0?1:.75)})});for(let i=0;i<n;i++){B.tri(R[i][0],R[i+1][0],R[i+1][1]);B.tri(R[i][0],R[i+1][1],R[i][1])}}
