// Shared by the Lyceum Theatre and The Wellington: local axes, arches, sloping cornices, plain boxes, lettering and the boards of an invented play.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{sign}from'./facade.js?v=9e65f2b7';
import{sweep as sweep0,arc,line as line0}from'./lm_npg_kit.js?v=9e65f2b7';
import{S,PI,cos,sin,hyp,mt,near,bare,lit,disc,rod,face}from'./lm_haymarket_kit.js?v=9e65f2b7';
// headset: profiles lose the points that lie within e of the straight line between their neighbours, drawn lines become flat ribbons
const thin=(p,e)=>{if(p.length<3)return p;const a=p[0],b=p.at(-1),x=b[0]-a[0],y=b[1]-a[1],l=hyp(x,y);let m=0,k=0;for(let i=1;i<p.length-1;i++){const q=p[i],d=l<1e-6?hyp(q[0]-a[0],q[1]-a[1]):Math.abs((q[0]-a[0])*y-(q[1]-a[1])*x)/l;if(d>m){m=d;k=i}}return m>e?[...thin(p.slice(0,k+1),e).slice(0,-1),...thin(p.slice(k),e)]:[a,b]};
export const plain=B=>{if(!B.low)return()=>{};const{mould,lathe}=B;B.mould=function(F,a,b,p,o){return mould.call(this,F,a,b,thin(p,.05),o)};B.lathe=function(x,y,p,n,o){const r=Math.max(...p.map(q=>q[0]));return lathe.call(this,x,y,thin(p,r*.16),r<.2?Math.min(n,5):n,o)};return()=>{B.mould=mould;B.lathe=lathe}};
export const sweep=(B,F,path,pr,o)=>sweep0(B,F,path,B.low?thin(pr,.05):pr,o);
export const line=(B,F,P,w,d,x)=>{if(!B.low)return line0(B,F,P,w,d,x);for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],l=hyp(b[0]-a[0],b[1]-a[1])||1,u=-(b[1]-a[1])/l*w,v=(b[0]-a[0])/l*w;B.q(F,[a[0]-u,a[1]-v,d+x],[b[0]-u,b[1]-v,d+x],[b[0]+u,b[1]+v,d+x],[a[0]+u,a[1]+v,d+x],[0,0,1])}};
export const P2=MAT.PLAIN,LU=1/2048;
// axes: origin, direction of travel, outward normal to its right -> map point of (s along, d out)
export const axes=(O,t)=>{const l=hyp(...t),T=[t[0]/l,t[1]/l],N=[T[1],-T[0]],f=(s,d=0)=>[O[0]+T[0]*s+N[0]*d,O[1]+T[1]*s+N[1]*d];f.T=T;f.N=N;f.O=O;f.inv=p=>[(p[0]-O[0])*T[0]+(p[1]-O[1])*T[1],(p[0]-O[0])*N[0]+(p[1]-O[1])*N[1]];return f};
// where the line d=da of one pair of axes crosses the line d=db of another
export const cross=(A,da,C,db)=>{const p=A(0,da),[,k]=C.inv(p),s=(db-k)/(A.T[0]*C.N[0]+A.T[1]*C.N[1]);return A(s,da)};
export const pl=(c,k=1)=>mt(MAT.PLAIN,c,k);
export const oc=(c,sp,r,y,n)=>[[c-r,y],[c-r,sp],...arc(c,sp,r,n).slice(1,-1),[c+r,sp],[c+r,y]];
export const rect=(a,b,y0,y1)=>[[a,y0],[a,y1],[b,y1],[b,y0]];
// text centred on c: height H, never wider than max
export function words(F,t,c,y,H,d,col,f='serif',max,o={}){const q=S.ctx.txt(t,f);if(!q)return 0;let w=q.w/64*H;if(max&&w>max){H*=max/w;w=max}if(o.full){const g=o.full/w;w=o.full;if(!o.keep)H*=g>1.35?1.35:g}const e=S.B.emis;S.B.emis=o.e||0;sign(S.B,F,c-w/2,c+w/2,y-H/2,y+H/2,d,q,col);S.B.flag=0;S.B.emis=e;return w}
// one word from s0 to s1 folded round a bend of the frame at b
export function foldWord(F,t,s0,s1,b,y,H,d,col,f){const q=S.ctx.txt(t,f);if(!q)return;const u=1.5+(q.w-3)*(b-s0)/(s1-s0);sign(S.B,F,s0,b,y-H/2,y+H/2,d,{...q,w:u+1.5},col);sign(S.B,F,b,s1,y-H/2,y+H/2,d,{...q,x:q.x+u-1.5,w:q.w-u+1.5},col);S.B.flag=0}
// letters standing off the wall: a dark edge behind, the face in front
export function letters(F,t,c,y,H,d,col,f,w,back=[38,34,22]){for(const[k,x,q]of S.low?[[0,.05,col.map(v=>v*.66)]]:[[.03,.02,back],[.015,.045,back],[0,.07,col]])words(F,t,c+k,y-k,H,d+x,q,f,null,{full:w,keep:1})}
// a sloping run of mouldings that starts where each of its lines meets the level y0; pr=[[dh,d]..] from the line a-b
export function rakeOn(F,a,b,pr,y0,ao=1){const B=S.B,m=(b[1]-a[1])/(b[0]-a[0]),up=Math.sign(b[0]-a[0]),l=hyp(1,m),X=dh=>dh<0?a[0]-dh/m:a[0],V=(x,dh,d)=>[x,a[1]+(x-a[0])*m+dh,d];
  for(let j=0;j<pr.length-1;j++){const[h0,d0]=pr[j],[h1,d1]=pr[j+1];let nd=h1-h0,nh=-(d1-d0);const q=hyp(nd,nh)||1;nd/=q;nh/=q;const k=nh<-.3?.55:1;B.q(F,V(X(h0),h0,d0),V(b[0],h0,d0),V(b[0],h1,d1),V(X(h1),h1,d1),[-m/l*nh,nh/l,nd],'f',[k*ao,k*ao,ao,ao])}void up}
// a block leaning with a slope m: front, underside, two sides
export function lean(F,c,h,w,t,d0,d1,m){const B=S.B,Q=(s,e,d)=>[s,h+(s-c)*m+e,d],a=c-w/2,b=c+w/2,l=hyp(1,m);B.q(F,Q(a,0,d1),Q(b,0,d1),Q(b,t,d1),Q(a,t,d1),[0,0,1]);B.q(F,Q(a,0,d0),Q(b,0,d0),Q(b,0,d1),Q(a,0,d1),[m/l,-1/l,0],'t',[.5,.5,.7,.7]);B.q(F,Q(a,0,d0),Q(a,0,d1),Q(a,t,d1),Q(a,t,d0),[-1,0,0],'s',[.6,.9,.9,.6]);B.q(F,Q(b,0,d0),Q(b,0,d1),Q(b,t,d1),Q(b,t,d0),[1,0,0],'s',[.6,.9,.9,.6])}
// a band of wall: outline of a run of map points between two heights
export const band=(p,h0,h1,res,f)=>{const F=res?lit(new Frame(p),h0,h1,res):bare(p);f?.(F);return F};
// slats, one sheet on the headset
export const louvre=(F,a,b,y0,y1,d)=>{pl([40,38,36]);S.B.panel(F,a,b,y0,y1,d);if(!S.low)near(()=>{pl([150,142,124]);for(let y=y0+.05;y<y1;y+=.07)S.B.box(F,a,b,y,y+.03,d,d+.03,'fb')})};
// shrubs for a window box: two crossed rows of little leaves
export const h01=(a,b=0)=>{const x=sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
// ================= the play on the boards is invented: The Salt Orchard. A black tree in white blossom before an orange moon, its roots in the sea.
const SEA=[9,58,72],DEEP=[7,34,48],MOON=[250,178,74],CORAL=[226,88,58],INK=[6,16,24],SALT=[252,246,230];
const TREE=[[[.5,.16],[.49,.34],[.52,.48]],[[.5,.36],[.38,.5],[.24,.56]],[[.51,.42],[.64,.55],[.8,.6]],[[.52,.48],[.45,.62],[.36,.74]],[[.52,.48],[.6,.64],[.68,.78]],[[.38,.5],[.34,.6],[.22,.66]],[[.64,.55],[.72,.68],[.84,.72]],[[.45,.62],[.5,.74],[.52,.84]]];
export function play(F,a,b,y0,y1,d,kind,e=0){const B=S.B,w=b-a,h=y1-y0,low=S.low,X=(u,v)=>[a+u*w,y0+v*h],E0=B.emis;B.emis=e;pl(kind==='gold'?MOON:SEA);B.panel(F,a,b,y0,y1,d);
  if(kind==='tree'||kind==='tall'){const k=kind==='tall'?.24:0,H=h*(1-k),Z=(u,v)=>[a+u*w,y0+k*h+v*H],R=Math.min(w*.43,H*.36);pl(MOON);B.emis=e*1.25;disc(F,a+w/2,y0+k*h+H*.6,R,d+.006,low?12:26,1);B.emis=e;
    pl(INK);for(const[i,q]of(low?TREE.slice(0,5):TREE).entries())line(B,F,q.map(p=>Z(...p)),w*[.055,.032,.032,.028,.028,.018,.018,.02][i],d+.01,0);
    for(const s of low?[1]:[-1,0,1])line(B,F,[Z(.5,.2),Z(.5+s*.14,.13),Z(.5+s*.3,.1)],w*.022,d+.01,0);
    pl(SALT);const n=low?9:34;for(let i=0;i<n;i++){const q=TREE[1+i%7],t=.35+.65*h01(i,3),p=q[t<.5?0:1],r=q[t<.5?1:2],g=(t<.5?t:t-.5)*2,[x,y]=Z(p[0]+(r[0]-p[0])*g+(h01(i,5)-.5)*.07,p[1]+(r[1]-p[1])*g+(h01(i,7)-.5)*.06),z=w*(.016+.016*h01(i,9))*(low?1.5:1);B.q(F,[x-z,y,d+.014],[x,y-z,d+.014],[x+z,y,d+.014],[x,y+z,d+.014],[0,0,1])}
    for(const[i,c]of[[0,DEEP],[1,CORAL],[2,DEEP]])if(!low||i<2){pl(c);line(B,F,Array.from({length:low?4:8},(_,j)=>Z(j/(low?3:7),.13-i*.05+(j%2?.018:-.012))),H*.034,d+.016,0)}
    if(k){words(F,'THE SALT',a+w/2,y0+h*.165,h*.085,d+.012,SALT,'deco',w*.84,{e});words(F,'ORCHARD',a+w/2,y0+h*.075,h*.095,d+.012,MOON,'deco',w*.88,{e})}}
  else if(kind==='title'||kind==='gold'){const c=kind==='gold'?INK:SALT,g=kind==='gold'?CORAL:MOON,q=Math.min(h*.2,w*.5);pl(g);disc(F,a+w/2,y0+h*.84,Math.min(w*.17,h*.1),d+.006,low?10:20,1);for(const[t,v,s,z]of[['THE',.68,.5,c],['SALT',.5,1,c],['ORCHARD',.31,1,g]])words(F,t,a+w/2,y0+h*v,q*s,d+.012,z,'deco',w*.86,{e});if(!low){pl(c);B.panel(F,a+w*.2,b-w*.2,y0+h*.2,y0+h*.206,d+.01);words(F,'a new play',a+w/2,y0+h*.14,q*.34,d+.012,c,'script',w*.6,{e})}}
  else{const c=a+w/2;pl(MOON);disc(F,a+h*.85,(y0+y1)/2,h*.34,d+.006,low?10:22,1);disc(F,b-h*.85,(y0+y1)/2,h*.34,d+.006,low?10:22,1);words(F,'THE SALT ORCHARD',c,(y0+y1)/2,h*.56,d+.012,SALT,'deco',w-h*2.8,{e})}
  B.emis=E0}
// a poster case: black frame, name along the top
export function poster(F,a,b,y0,y1,d,kind,e=40){const B=S.B;pl([20,24,22]);B.box(F,a,b,y0,y1,d,d+.1,'flrtb');B.box(F,a-.03,b+.03,y1-.2,y1,d,d+.13,'flrtb');if(!S.low)words(F,'LYCEUM THEATRE',(a+b)/2,y1-.1,.1,d+.136,[206,174,98],'serif',b-a-.12);play(F,a+.07,b-.07,y0+.07,y1-.23,d+.104,kind,e)}
export{S,PI,cos,sin,hyp,mt,near,bare,lit,disc,rod,face,arc,sign,MAT,Frame};
