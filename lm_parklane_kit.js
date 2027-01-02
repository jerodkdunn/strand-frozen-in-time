// Shared mason's kit for the Park Lane fronts: walls pierced by rows of windows, all built the same cheap way.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';import{glass}from'./facade.js?v=8b7ed1b1';
export const set=(B,m,c)=>{B.m=m;B.c=c};
// wall path with its own patch of baked light
export function lit(B,pts,h0,h1,res=.9,k0=0,k1=0){const F=new Frame(pts,k0,k1);F.R=B.rect(F.L,h1-h0,res);F.R.y0=h0;F.R.pts=F.p;return F}
export function bare(pts,k0=0,k1=0){const F=new Frame(pts,k0,k1);F.R=null;return F}
// a moved copy of a wall path sharing its light
export const at=(F,s,d=0)=>{const q=F.at(s,d);return[q[0],q[1]]};
// one wall: cols = [[centre,width],...]; rows = [[sill,head,k?],...]; openings run from sill to head; o.skip(c,r) leaves one blank
export function pierced(B,F,s0,s1,h0,h1,cols,rows,o={}){const low=B.low,d=o.d||0,dp=o.dp??.3;let s=s0;cols=cols.filter(([c,w])=>c-w/2>s0-.01&&c+w/2<s1+.01);
  const keep=B.bake;B.bake=o.bake??true;
  for(const[c,w]of cols){B.panel(F,s,c-w/2,h0,h1,d);s=c+w/2}B.panel(F,s,s1,h0,h1,d);
  cols.forEach(([c,w],j)=>{let h=h0;const a=c-w/2,z=c+w/2;rows.forEach(([y0,y1],i)=>{if(o.skip?.(j,i))return;B.panel(F,a,z,h,y0,d);h=y1});B.panel(F,a,z,h,h1,d)});B.bake=false;
  const M=B.m,C=B.c;
  cols.forEach(([c,w],j)=>{const a=c-w/2,z=c+w/2;rows.forEach(([y0,y1,ty],i)=>{if(o.skip?.(j,i))return;const g=-dp+d,sd=((o.seed||1)*31+j*17+i*53+i*j*7)&255;
    if(o.rc)set(B,MAT.ASHLAR,o.rc);
    B.q(F,[a,y0,d],[a,y0,g],[a,y1,g],[a,y1,d],[1,0,0],'s',[.8,.5,.5,.85]);B.q(F,[z,y0,d],[z,y0,g],[z,y1,g],[z,y1,d],[-1,0,0],'s',[.8,.5,.5,.85]);
    if(!low)B.q(F,[a,y1,d],[z,y1,d],[z,y1,g],[a,y1,g],[0,-1,0],'t',[.6,.6,.35,.35]);
    B.q(F,[a,y0,d],[z,y0,d],[z,y0,g],[a,y0,g],[0,1,0],'t',[1,1,.6,.6]);set(B,M,C);
    glass(B,F,a,z,y0,y1,g,ty??o.type??1,sd,o.frame||[232,230,222]);
    if(!low&&o.trim)o.trim(a,z,y0,y1,j,i)})});B.bake=keep;set(B,M,C)}
// n equal bays between s0 and s1
export const bays=(s0,s1,n,w)=>Array.from({length:n},(_,i)=>[s0+(s1-s0)*(i+.5)/n,w]);
export const ring=(p)=>p.map((a,i)=>[a,p[(i+1)%p.length]]);
export const flat=(ctx,p,h,up=1,holes=[])=>ctx.B.poly(p,holes,h,up,ctx.triF);
// a closed solid standing on outline p (anticlockwise)
export function solid(ctx,p,h0,h1,o={}){const{B}=ctx;ring(p).forEach(([a,b],i)=>{if(o.skip?.includes(i))return;const F=bare([a,b]);B.panel(F,0,F.L,h0,h1)});if(o.top!==false)flat(ctx,p,h1,1);if(o.bot)flat(ctx,p,h0,-1)}
// profile swept round a closed outline, mitred
export function run(ctx,p,pr,o={}){const{B}=ctx,n=p.length,N=p.map((a,i)=>{const b=p[(i+n-1)%n],c=p[(i+1)%n],u=un([a[0]-b[0],a[1]-b[1]]),v=un([c[0]-a[0],c[1]-a[1]]),n1=[u[1],-u[0]],n2=[v[1],-v[0]],k=1/Math.max(.3,1+n1[0]*n2[0]+n1[1]*n2[1]);return[(n1[0]+n2[0])*k,(n1[1]+n2[1])*k]});const P=(i,d)=>[p[i][0]+N[i][0]*d,p[i][1]+N[i][1]*d];
  for(let i=0;i<n;i++){if(o.skip?.includes(i))continue;const j=(i+1)%n;for(let k=0;k<pr.length-1;k++){const[d0,h0]=pr[k],[d1,h1]=pr[k+1],a=P(i,d0),b=P(j,d0),c=P(j,d1),e=P(i,d1),t=un([p[j][0]-p[i][0],p[j][1]-p[i][1]]);let nd=h1-h0,nh=d0-d1;const l=Math.hypot(nd,nh)||1;nd/=l;nh/=l;const L=Math.hypot(p[j][0]-p[i][0],p[j][1]-p[i][1]),ao=nh<-.3?.5:1,V=(q,h,u,w,s)=>B.v(q[0],q[1],h,t[1]*nd,-t[0]*nd,nh,u,w,1/2048,1/2048,s);
      const fl=Math.abs(nh)>.8,A=[V(a,h0,0,fl?d0:h0,ao),V(b,h0,L,fl?d0:h0,ao),V(c,h1,L,fl?d1:h1,1),V(e,h1,0,fl?d1:h1,1)];B.tri(A[0],A[1],A[2]);B.tri(A[0],A[2],A[3])}}}
export const un=a=>{const l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]};
export const inPoly=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export function clear(ctx,inn){const{D,inst:I}=ctx;if(D.pt?.tree){const k=D.pt.tree.map(t=>!inn(t[0],t[1]));D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const n in I)if(Array.isArray(I[n]))I[n]=I[n].filter(q=>!Array.isArray(q)||!inn(q[0],q[1]))}
export function walls(ctx,p){for(const[a,b]of ring(p))ctx.colliders.push(['w',...a,...b])}
// a sash window, twelve panes: two triangles, the glazing bars drawn by the glass material (told it is a little wider than it is, so that it draws three panes across)
export function sash(B,F,a,z,y0,y1,d,seed,frame=[236,234,226],W=1.45){const S=[B.M,B.m,B.c,B.emis,B.p2,B.flag];B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.round(Math.max(W,z-a)*12);B.emis=Math.min(255,Math.round((y1-y0)*12));B.p2=seed&255;B.flag=1;B.c=frame;
  const V=(s,y,u,v,ao)=>B.fv(F,s,y,d,0,0,1,u,v,ao),p=V(a,y0,0,0,.85),q=V(z,y0,1,0,.85),r=V(z,y1,1,1,.66),t=V(a,y1,0,1,.66);B.tri(p,q,r);B.tri(p,r,t);[B.M,B.m,B.c,B.emis,B.p2,B.flag]=S}
// a wall with its sashes. Near version: real openings; headset version: the sashes lie on a plain wall unless o.keep
export function front(B,F,s0,s1,h0,h1,cols,rows,o={}){const low=B.low&&!o.keep,M=B.m,C=B.c,bk=B.bake;if(s1-s0<.02||h1-h0<.02)return;
  const list=[];cols.forEach((c,j)=>rows.forEach((r,i)=>{if(c-o.w/2>s0&&c+o.w/2<s1&&r[0]>h0-.01&&r[1]<h1+.01&&!o.skip?.(j,i))list.push([c,r,j,i])}));
  const dp=low?-.05:(o.dp??.13);B.bake=true;
  if(low)B.panel(F,s0,s1,h0,h1);else{const use=cols.filter(c=>list.some(l=>l[0]===c));let s=s0;for(const c of use){B.panel(F,s,c-o.w/2,h0,h1);s=c+o.w/2;let h=h0;for(const[,r]of list.filter(l=>l[0]===c)){B.panel(F,c-o.w/2,s,h,r[0]);h=r[1]}B.panel(F,c-o.w/2,s,h,h1)}B.panel(F,s,s1,h0,h1)}
  B.bake=false;
  for(const[c,[y0,y1],j,i]of list){const a=c-o.w/2,z=c+o.w/2;if(!low){const k=o.rev||C;set(B,M,k.map(v=>v*.9));B.q(F,[a,y0,0],[a,y0,-dp],[a,y1,-dp],[a,y1,0],[1,0,0],'s',[.9,.7,.7,.9]);B.q(F,[z,y0,0],[z,y0,-dp],[z,y1,-dp],[z,y1,0],[-1,0,0],'s',[.9,.7,.7,.9]);B.q(F,[a,y1,0],[z,y1,0],[z,y1,-dp],[a,y1,-dp],[0,-1,0],'t',[.7,.7,.5,.5]);if(!o.trim)B.q(F,[a,y0,0],[z,y0,0],[z,y0,-dp],[a,y0,-dp],[0,1,0],'t',[1,1,.7,.7])}
    o.pane?o.pane(a,z,y0,y1,-dp,j,i):sash(B,F,a,z,y0,y1,-dp,(Math.round(F.ax*3)+j*37+i*59+i*j*11)&255,o.frame);if(o.trim)o.trim(a,z,y0,y1,j,i,low)}
  B.bake=bk;set(B,M,C)}
// wall with openings of any size: O=[[a,z,[[y0,y1,type,seed,frame],...],depth,jamb colour],...] in order along the wall, rows from the bottom up
export function open(B,F,s0,s1,h0,h1,O){const M=B.m,C=B.c,bk=B.bake;B.bake=true;let s=s0;for(const[a,z,R]of O){B.panel(F,s,a,h0,h1);let h=h0;for(const[y0,y1]of R){if(y0>h)B.panel(F,a,z,h,y0);h=y1}if(h<h1)B.panel(F,a,z,h,h1);s=z}B.panel(F,s,s1,h0,h1);B.bake=false;
  for(const[a,z,R,d=.4,jc]of O)for(const[y0,y1,t,sd=0,fc=[236,234,226],W]of R){if(jc)set(B,MAT.PLAIN,jc);for(const[q,e]of[[a,1],[z,-1]])B.q(F,[q,y0,0],[q,y0,-d],[q,y1,-d],[q,y1,0],[e,0,0],'s',[.85,.55,.45,.75]);B.q(F,[a,y1,0],[z,y1,0],[z,y1,-d],[a,y1,-d],[0,-1,0],'t',[.55,.55,.35,.35]);if(y0>h0)B.q(F,[a,y0,0],[z,y0,0],[z,y0,-d],[a,y0,-d],[0,1,0],'t',[1,1,.65,.65]);set(B,M,C);
    if(t==='sash')sash(B,F,a,z,y0,y1,-d,(a*17+sd*31)|0,fc,W);else glass(B,F,a,z,y0,y1,-d,t,(a*17+sd*31)&255,fc)}B.bake=bk}
// a box that can also have its back ('k'), which the common one leaves out
export function bx(B,F,s0,s1,h0,h1,d0,d1,f){B.box(F,s0,s1,h0,h1,d0,d1,f);if(f.includes('k')&&s1-s0>.002){const br=F.breaks(s0,s1);for(let i=0;i<br.length-1;i++)B.q(F,[br[i],h0,d0],[br[i+1],h0,d0],[br[i+1],h1,d0],[br[i],h1,d0],[0,0,-1],'f',[.85,.85,.95,.95])}}
