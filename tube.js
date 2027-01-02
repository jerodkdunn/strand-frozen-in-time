// The Underground where it meets the street: steps down from the pavement, the gates and roundels over them, names over station doors.
// What stands where comes from tube_sites.js (street photographs); entrances not gone through yet are drawn from TfL's own list in a general form.
// A stair whose opening exists in the ground (D.holes) is a real flight; without one the gate, rails and a dark well a hand's breadth deep stand in until the ground is opened.
import{MAT,Frame}from'./builder.js?v=aeb3b9e0';
import{sign}from'./facade.js?v=aeb3b9e0';
import{ug}from'./lm_ug_kit.js?v=aeb3b9e0';
import{SITES,DONE}from'./tube_sites.js?v=aeb3b9e0';
const W=[244,243,238],NAVY=[17,24,78],BLUE=[24,44,132],PURP=[74,58,132],BLACK=[20,21,23],IRON=[27,29,31],GREEN=[28,74,58],STEEL=[150,152,152],BRASS=Object.assign([176,138,66],{mt:.95}),COL={navy:NAVY,blue:BLUE,purple:PURP,black:BLACK};
const at=(G,u,v)=>[G[0]+Math.cos(G[2])*u+Math.sin(G[2])*v,G[1]-Math.sin(G[2])*u+Math.cos(G[2])*v];
const rad=a=>a*Math.PI/180,hyp=Math.hypot,LU=1/2048;
// rails round a stair. kerb: height, half thickness, material, colour; h top rail; gap and r of the bars; fin spear height; mid a second rail; panel solid sheet [from,to]
const RAIL={
  picc:{kerb:[.14,.1,MAT.GRANITE,[150,147,142]],h:1.08,c:IRON,gap:.125,r:.011,mid:.84,ring:1,hand:BRASS,wall:[196,186,164]},
  west:{kerb:[.2,.13,MAT.GRANITE,[168,164,156]],h:1.02,c:IRON,gap:.125,r:.012,fin:.17,mid:.9,hand:BRASS,wall:[222,222,212]},
  bars:{kerb:[.12,.11,MAT.GRANITE,[120,118,114]],h:1.2,c:BLACK,gap:.15,r:.019,panel:[.94,1.14],hand:STEEL,wall:[204,204,198]},
  plain:{kerb:[.34,.13,MAT.GRANITE,[158,155,149]],h:1.14,c:IRON,gap:.125,r:.011,hand:STEEL,wall:[220,221,214]},
  green:{kerb:[.24,.14,MAT.GRANITE,[140,138,134]],h:1.5,c:GREEN,gap:.125,r:.013,panel:[.3,.92],mid:1.3,hand:BRASS,wall:[214,214,200]},
  gilt:{kerb:[.2,.14,MAT.GRANITE,[140,138,134]],h:1.5,c:GREEN,gap:.14,r:.015,mid:1.24,ring:1,gilt:1,hand:BRASS,wall:[206,204,188]},
  brick:{kerb:[1.02,.14,MAT.BRICK,[124,98,84]],cope:1,hand:STEEL,wall:[150,118,98]}};
// which opening in the ground belongs to a stair: near the same middle, along the same line
const match=(H,s,used)=>{const mid=q=>at([q[0],q[1],rad(q[2])],0,q[4]/2),m=mid([...s.at,s.hd,s.w,s.l]);return H.findIndex((h,i)=>{if(used?.has(i))return false;const c=mid(h);return hyp(c[0]-m[0],c[1]-m[1])<2.6&&Math.abs(Math.sin(rad(h[2]-s.hd)))<.45})};
// Before the ground is laid: open it over the stairs the survey has no hole for, and clear the railings, trees and posts that stand where ours go.
export function tubePlan(ctx){const{D,triF}=ctx,X=D.box;if(!X||!D.g)return;const H=D.holes??=[],cut=[],sites=SITES.filter(s=>s.k==='stair'&&s.at[0]>=X[0]&&s.at[0]<X[2]&&s.at[1]>=X[1]&&s.at[1]<X[3]);
  for(const s of sites){const i=match(H,s),e=[...s.at,s.hd,s.w,s.l,s.n];if(i<0)H.push(e);else if(s.fit)H[i]=e;cut.push(i<0||s.fit?e:H[i]);
    const g=i<0||s.fit?e:H[i],[x,y,hd,w,l]=g,G=[x,y,rad(hd)],c=Math.cos(G[2]),n=Math.sin(G[2]),over=(px,py,m,f=1)=>{const a=px-x,b=py-y,u=Math.abs(a*c-b*n),v=a*n+b*c;return u<w/2+m&&v>-f-m&&v<l+m};
    if(D.fence)D.fence=D.fence.flatMap(f=>{const L=f[1];if(f[0]===3&&L.some((p,i)=>over(...p,.9)||i&&over((p[0]+L[i-1][0])/2,(p[1]+L[i-1][1])/2,.9)))return[];if(f[0]>1||L.length<2||!L.some((p,i)=>i&&over((p[0]+L[i-1][0])/2,(p[1]+L[i-1][1])/2,.9)||over(...p,.9)))return[f];const o=[];let r=[L[0]];for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],k=Math.max(1,Math.ceil(hyp(b[0]-a[0],b[1]-a[1])/.8));let bad=false;for(let j=0;j<=k;j++)bad||=over(a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k,.7);if(bad){if(r.length>1)o.push(r);r=[b]}else r.push(b)}if(r.length>1)o.push(r);return o.map(l=>[f[0],l,...f.slice(2)])});
    if(D.stairs)D.stairs=D.stairs.filter(([a])=>!over((a[0]+a[2])/200,(a[1]+a[3])/200,1.2));
    if(D.pt?.tree){const k=D.pt.tree.map(t=>!over(t[0],t[1],.5));if(D.th)D.th=D.th.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}}
  // nothing fenced off straight in front of a station's doors
  if(D.fence)for(const s of SITES){if(s.k!=='front'||!s.door||s.at[0]<X[0]||s.at[0]>=X[2]||s.at[1]<X[1]||s.at[1]>=X[3])continue;const a=rad(s.hd),n=[Math.sin(a),Math.cos(a)],o=((s.dx??.5)-.5)*s.w,bad=p=>{const u=p[0]-s.at[0],v=p[1]-s.at[1],d=u*n[0]+v*n[1];return d>-.6&&d<3.2&&Math.abs(-u*n[1]+v*n[0]-o)<s.door/2+.4};
    D.fence=D.fence.flatMap(f=>{const L=f[1];if(f[0]===2||L.length<2)return[f];const P=[];for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],k=Math.max(1,Math.ceil(hyp(b[0]-a[0],b[1]-a[1])/.5));for(let j=0;j<k;j++)P.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k,j===0])}P.push([...L.at(-1),true]);if(!P.some(bad))return[f];if(f[0]===3)return[];const o=[];let r=[];P.forEach((p,i)=>{if(bad(p)){if(r.length>1)o.push(r);r=[];return}const edge=i&&bad(P[i-1])||i<P.length-1&&bad(P[i+1]);if(p[2]||edge)r.push([p[0],p[1]])});if(r.length>1)o.push(r);return o.map(l=>[f[0],l,...f.slice(2)])})}
  const V=D.g.v;for(const[x,y,hd,w,l]of cut){const G=[x,y,rad(hd)],Q=[[-w/2,-.01],[w/2,-.01],[w/2,l],[-w/2,l]].map(q=>at(G,...q)),x0=Math.min(...Q.map(q=>q[0])),x1=Math.max(...Q.map(q=>q[0])),y0=Math.min(...Q.map(q=>q[1])),y1=Math.max(...Q.map(q=>q[1])),I=D.g.i,N=[];
    for(let t=0;t<I.length;t+=3){const a=[0,1,2].map(k=>[V[I[t+k]*3]/100,V[I[t+k]*3+1]/100]);if(Math.max(a[0][0],a[1][0],a[2][0])<x0||Math.min(a[0][0],a[1][0],a[2][0])>x1||Math.max(a[0][1],a[1][1],a[2][1])<y0||Math.min(a[0][1],a[1][1],a[2][1])>y1){N.push(I[t],I[t+1],I[t+2]);continue}
      const P=minus(a,Q,triF);if(!P){N.push(I[t],I[t+1],I[t+2]);continue}const m=V[I[t]*3+2];for(const p of P)for(const[u,v]of p){N.push(V.length/3);V.push(u*100,v*100,m)}}D.g.i=N}}
// a triangle less a convex four-sided opening, as triangles; null if they do not meet
function minus(T,Q,triF){const area=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0);if(area(T)<0)T=[T[0],T[2],T[1]];if(area(Q)<0)Q=[...Q].reverse();
  const inn=(P,[x,y])=>P.every((a,i)=>{const b=P[(i+1)%P.length];return(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0])>-1e-7}),key=p=>Math.round(p[0]*500)+','+Math.round(p[1]*500),S=[];
  const split=(P,R,keep,rev)=>P.forEach((a,i)=>{const b=P[(i+1)%P.length],c=[0,1];R.forEach((p,j)=>{const q=R[(j+1)%R.length],d=(b[0]-a[0])*(q[1]-p[1])-(b[1]-a[1])*(q[0]-p[0]);if(Math.abs(d)<1e-9)return;const t=((p[0]-a[0])*(q[1]-p[1])-(p[1]-a[1])*(q[0]-p[0]))/d,u=((p[0]-a[0])*(b[1]-a[1])-(p[1]-a[1])*(b[0]-a[0]))/d;if(t>1e-6&&t<1-1e-6&&u>-1e-6&&u<1+1e-6)c.push(t)});c.sort((x,y)=>x-y);for(let k=0;k<c.length-1;k++){const A=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];if(c[k+1]-c[k]<1e-6||inn(R,A((c[k]+c[k+1])/2))!==keep)continue;const s=[A(c[k]),A(c[k+1])];if(key(s[0])!==key(s[1]))S.push(rev?[s[1],s[0]]:s)}});
  split(T,Q,false,false);const n=S.length;split(Q,T,true,true);if(!n)return[];if(S.length===n&&!Q.some(q=>inn(T,q)))return null;
  const L=[];while(S.length){const r=[S.pop()];for(;;){const k=key(r.at(-1)[1]),i=S.findIndex(s=>key(s[0])===k);if(i<0||k===key(r[0][0]))break;r.push(S.splice(i,1)[0])}if(r.length>2)L.push(r.map(s=>s[0]))}
  const out=L.filter(l=>area(l)>1e-5),hol=L.filter(l=>area(l)<-1e-5),R=[];for(const o of out){const h=hol.filter(h=>inn(T,h[0])&&out.length===1),all=o.concat(...h);for(const t of triF(o,h))R.push(t.map(i=>all[i]))}return R}
export function tube(ctx,O){
  const{B,D,GH,colliders}=ctx,box=D.box,low=!!B.low,inn=([x,y])=>!box||x>=box[0]&&x<box[2]&&y>=box[1]&&y<box[3];
  const here=box?SITES.filter(s=>inn(s.at||s.path[0])):[];if(!D.holes?.length&&!D.tube?.length&&!here.length)return;
  B.bake=false;B.ao=1;B.p2=0;B.flag=0;B.emis=0;B.R=null;
  const K=ug(ctx),glow=(x,y,h,k)=>ctx.glow?.push([x,y,h,k]),set=(m,c,f=0,e=0)=>{B.m=m;B.c=c;B.flag=f;B.emis=e},pl=(c,f=0,e=0)=>set(MAT.PLAIN,c,f,e),done=()=>{B.flag=0;B.emis=0;B.ao=1};
  const fr=(a,b)=>{const F=new Frame([a,b]);F.R=null;return F},both=(a,b,f)=>{f(fr(a,b));f(fr(b,a))};
  // a face from four map points; a rod between two
  const face=(p,n,ao)=>{const i=p.map((q,k)=>B.v(q[0],q[1],q[2],n[0],n[1],n[2],hyp(q[0]-p[0][0],q[1]-p[0][1]),q[2],LU,LU,ao?ao[k]:1));B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])};
  const rod=(a,b,r,n=5)=>{let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const l=hyp(...d);if(l<.01)return;d=d.map(v=>v/l);const s=Math.abs(d[2])>.9?[1,0,0]:[0,0,1],p=[d[1]*s[2]-d[2]*s[1],d[2]*s[0]-d[0]*s[2],d[0]*s[1]-d[1]*s[0]],m=hyp(...p),e=p.map(v=>v/m),f=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]],I=[];
    for(let k=0;k<=n;k++){const t=k/n*2*Math.PI,c=Math.cos(t),q=Math.sin(t),N=[0,1,2].map(i=>e[i]*c+f[i]*q);for(const o of[a,b])I.push(B.v(o[0]+N[0]*r,o[1]+N[1]*r,o[2]+N[2]*r,...N,0,0,LU,LU,.95))}for(let k=0;k<n;k++){B.tri(I[2*k],I[2*k+1],I[2*k+3]);B.tri(I[2*k],I[2*k+3],I[2*k+2])}};
  const words=(F,t,s,h,H,d,max,col=W,font='hum',e=90)=>{const q=ctx.txt(t,font);if(!q)return 0;const k=Math.min(1,max/(q.w/64*H));pl(col,0,e);const w=K.say(F,t,s,h,H*k,d,col,font);done();return w||0};
  const roundel=(x,y,h,hd,R,o={})=>{B.emis=38;B.ao=1;if(!low){K.roundel(x,y,h,hd,R,o);done();return}
    // headset: the ring and disc as cut-out pictures, which keeps them round for a few triangles
    const t=o.t||.08,w=R*1.22,y0=R*.205;B.sel(x,y,'hero');for(const g of[0,180]){const H=rad(hd+g),T=[-Math.cos(H),Math.sin(H)],F=fr([x-T[0]*w,y-T[1]*w],[x+T[0]*w,y+T[1]*w]);B.emis=38;sign(B,F,w-R*.97,w+R*.97,h-R*.97,h+R*.97,t*.8,ctx.glyph('disc',64),[232,230,220]);sign(B,F,w-R,w+R,h-R,h+R,t,ctx.glyph('ring',64),[206,32,36]);pl([22,30,112],0,38);B.box(F,0,2*w,h-y0,h+y0,0,t+.02,'flrtb');B.emis=60;if(o.text!=='')K.say(F,'UNDERGROUND',w,h,y0*2.7,t+.03,W,'hum',Math.min(1,w*1.9/(5.3*y0*2.7)))}done()};
  const post=(x,y,h,r,c,g)=>{pl(c);B.lathe(x,y,[[r*2.1,g-.08],[r*2.1,g+.1],[r*1.3,g+.16],[r,g+.3],[r*.9,g+h-.1],[r*1.5,g+h-.08],[r*1.5,g+h-.04],[r*.5,g+h],[r*1.2,g+h+.06],[r*.8,g+h+.12],[0,g+h+.14]].filter((_,i)=>!low||i!==2&&i!==5&&i!==8),low?5:8)};
  const pole=(x,y,h,hd,R,g=GH(x,y))=>{B.sel(x,y,'hero');pl([26,30,54]);B.lathe(x,y,[[.13,g-.05],[.13,g+.05],[.06,g+.09],[.055,g+h-R-.12],[.075,g+h-R-.1],[.075,g+h-R+.02],[0,g+h-R+.04]],low?6:10);roundel(x,y,g+h,hd,R,{t:.1});glow(x,y,g+h-.1,.3);colliders.push([x,y,.16])};
  // the paving's own shade, for the places where the survey opened the ground and there is no stair
  const tone=(x,y)=>{const C=[145,137,126],T=D.tn;if(!T)return C;const[x0,y0,S,nx,ny,t]=T,u=Math.max(0,Math.min(nx-1.001,(x-x0)/S)),v=Math.max(0,Math.min(ny-1.001,(y-y0)/S)),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,g=o=>{const f=(p,q)=>t.charCodeAt((q*nx+p)*2+o)-65;return((f(i,j)*(1-a)+f(i+1,j)*a)*(1-b)+(f(i,j+1)*(1-a)+f(i+1,j+1)*a)*b)/30-1},l=Math.exp(g(0)*.125),w=Math.exp(g(1)*.02);return[C[0]*l*w,C[1]*l,C[2]*l/w]};
  const geom=(x,y,hd,w,l)=>{const a=rad(hd),U=[Math.sin(a),Math.cos(a)],R=[U[1],-U[0]];return{x,y,hd,w,l,U,R,P:(u,v)=>[x+R[0]*u+U[0]*v,y+R[1]*u+U[1]*v]}};
  const lid=([x,y,hd,w,l])=>{const{P}=geom(x,y,hd,w,l),H=ctx.raw0||GH;B.sel(Math.floor(x/160)*160+80,Math.floor(y/160)*160+80,'ground');B.m=MAT.YORK;B.flag=1;B.ao=1;B.c=tone(x,y);const i=[[-w/2-.06,-.06],[w/2+.06,-.06],[w/2+.06,l+.06],[-w/2-.06,l+.06]].map(q=>{const p=P(...q);return B.v(p[0],p[1],H(...p)+.006,0,0,1,p[0],p[1],0,0,1)});B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3]);B.flag=0};
  const gone=[],holes=[...(D.holes||[])],used=new Set();
  // ------------------------------------------------ rails on three sides
  function rails(G,S,f){const{w,l,P}=G,[kh,kt,km,kc]=S.kerb,e=kt+.03,C=[[-w/2-e,-.02],[-w/2-e,l+e],[w/2+e,l+e],[w/2+e,-.02]].map(q=>P(...q));
    const Z=C.map(p=>GH(...p));
    for(let i=0;i<3;i++){const p=C[i],q=C[i+1],z0=Z[i],z1=Z[i+1],z=Math.max(z0,z1),F=fr(p,q),L=F.L;B.sel((p[0]+q[0])/2,(p[1]+q[1])/2,'hero');
      both(p,q,F=>{set(km,kc);B.box(F,-kt,F.L+kt,Math.min(z0,z1)-.2,z+kh,-kt,kt,'flrt');if(S.cope){set(MAT.GRANITE,[176,172,164]);B.box(F,-kt-.03,F.L+kt+.03,z+kh,z+kh+.09,-kt-.03,kt+.03,'flrtb')}});
      if(!S.h)continue;const T=z+S.h,y0=z+kh+.06;pl(S.c);
      if(low){const k=B.kind;B.sel(p[0],p[1],'marks');pl(S.c,10);for(const g of[1,-1]){const n=(S.h-kh)/1.14,id=[[p,0,0],[q,0,L],[q,1.14,L],[p,1.14,0]].map(([o,h,u])=>B.v(o[0],o[1],z+kh+h*n,F.nx*g,F.ny*g,0,u,h,LU,LU,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}B.sel(p[0],p[1],k);pl(S.c)}
      both(p,q,F=>{if(S.panel){const m=S.panel;B.panel(F,0,F.L,z+m[0],z+m[1],.016)}B.box(F,0,F.L,T-.045,T,-.03,.03,low?'ft':'ftb')});
      if(low){for(const o of i<2?[p,q]:[q]){B.lathe(o[0],o[1],[[.035,z+kh],[.035,T+.03],[.05,T+.07],[0,T+.13]],4)}continue}
      B.sel((p[0]+q[0])/2,(p[1]+q[1])/2,'hi');both(p,q,F=>{B.box(F,0,F.L,y0-.02,y0+.02,-.018,.018,'ftb');if(S.mid)B.box(F,0,F.L,z+S.mid-.014,z+S.mid+.014,-.016,.016,'ftb')});
      const n=Math.round(L/S.gap),pn=Math.max(1,Math.round(L/1.7));
      for(let k=1;k<n;k++){const o=F.at(k*L/n,0);B.lathe(o[0],o[1],[[S.r,y0],[S.r,T-.04]],3);if(S.fin){const e=S.r*2.1,c=[o[4],o[5]];for(const g of[1,-1]){const v=[[-e,.03],[0,.005],[e,.03],[0,S.fin]].map(([u,h])=>B.v(o[0]+F.n[0][0]*u,o[1]+F.n[0][1]*u,T+h,c[0]*g,c[1]*g,.2,0,0,LU,LU,1));B.tri(v[0],v[1],v[3]);B.tri(v[1],v[2],v[3])}}}
      if(S.ring&&S.mid){const R=(S.h-.05-S.mid)/2-.012,m=Math.round(L/.25),hc=z+(S.h-.045+S.mid)/2,E=fr(q,p),rg=ctx.glyph('ring',64);for(let k=0;k<m;k++){const s=(k+.5)*L/m;for(const g of[1,-1])sign(B,g>0?F:E,(g>0?s:L-s)-R,(g>0?s:L-s)+R,hc-R,hc+R,.004,rg,S.gilt?[170,112,62]:S.c)}pl(S.c)}
      for(let k=i?1:0;k<=pn;k++){const o=F.at(k*L/pn,0);B.lathe(o[0],o[1],[[.045,z+kh],[.045,z+kh+.1],[.03,z+kh+.14],[.03,T],[.055,T+.05],[.055,T+.09],[.02,T+.15],[0,T+(S.fin?.26:.17)]],6)}}
    for(let i=0;i<3;i++)colliders.push(['w',...C[i],...C[i+1]]);done()}
  // ------------------------------------------------ the steps themselves
  function flight(G,S){const{w,l,P}=G,g=Math.min(...[[-w/2,0],[w/2,0],[w/2,l],[-w/2,l]].map(q=>GH(...P(...q)))),n=Math.floor(l/.3),dp=n*.168,F=fr(P(-w/2,0),P(w/2,0));B.sel(...P(0,l/2),'hi');
    for(let i=0;i<n;i++){B.ao=Math.max(.2,1-i*.055);set(MAT.GRANITE,[118,115,110]);B.box(F,0,w,g-(i+2)*.168,g-(i+1)*.168,-(i+1)*.3,-i*.3,'ft');if(!low){pl([206,196,150]);B.box(F,.02,w-.02,g-(i+1)*.168,g-(i+1)*.168+.01,-i*.3-.055,-i*.3-.005,'t')}}
    // the top edge: a pale strip and a row of studs in the paving
    B.ao=1;{const a=P(-w/2,0),b=P(w/2,0),c=P(-w/2,-.3),d=P(w/2,-.3),z0=Math.max(GH(...a),GH(...c))+.02,z1=Math.max(GH(...b),GH(...d))+.02,n=[-G.U[0],-G.U[1],0];set(MAT.GRANITE,[150,147,140]);face([[...a,z0],[...b,z1],[...b,g-.168],[...a,g-.168]],n.map(v=>-v),[.9,.9,.7,.7]);face([[...c,z0-.005],[...d,z1-.005],[...b,z1],[...a,z0]],[0,0,1]);face([[...c,z0-.005],[...d,z1-.005],[...d,z1-.1],[...c,z0-.1]],n);pl([206,196,150]);face([[...P(-w/2+.02,-.055),z0+.01],[...P(w/2-.02,-.055),z1+.01],[...P(w/2-.02,-.01),z1+.01],[...P(-w/2+.02,-.01),z0+.01]],[0,0,1])}
    for(const[p,q]of[[P(w/2,0),P(w/2,l)],[P(-w/2,l),P(-w/2,0)],[P(w/2,l),P(-w/2,l)]]){const E=p[0]===P(w/2,l)[0]&&q[0]===P(-w/2,l)[0],top=.02+Math.max(GH(...p),GH(...q))-g,H=dp+.4+top,m=low?3:5;
      for(const f of[fr(q,p),fr(p,q)])for(let k=0;k<m;k++){const h1=g+top-k*H/m,h0=g+top-(k+1)*H/m,A=Math.max(.2,.95-k/m*.85),z=Math.max(.16,.95-(k+1)/m*.85),c=S.wall;pl(k===1&&!low?c.map(v=>v*.42):c,0,8+k*4);B.q(f,[0,h0,0],[f.L,h0,0],[f.L,h1,0],[0,h1,0],[0,0,1],'f',[z,z,A,A])}
      if(E)for(const f of[fr(q,p),fr(p,q)]){const a=w*.08,y=g-dp;pl([92,84,68],6,10);B.panel(f,a,w-a,y,y+1.9,.02,[.35,.35,.8,.8]);pl([232,222,194],6,46);B.panel(f,a+.1,w-a-.1,y+1.78,y+1.88,.03)}}
    // handrails down both sides, with their turned-up ends
    B.sel(...P(0,l/2),'hi');for(const e of[-1,1]){pl(S.hand,12);const u=e*(w/2-.08),h=.9,a=P(u,-.32),b=P(u,0),c=P(u,l-.05),gz=Math.max(GH(...a),g);if(!low)rod([...a,gz+h-.32],[...a,gz+h],.022);rod([...a,gz+h],[...b,gz+h],.022,low?3:5);rod([...b,gz+h],[...c,g-dp*(l-.05)/l+h-.1],.022,low?3:5);if(!low)for(let v=.9;v<l;v+=1.35){const p=P(u,v),q=P(e*w/2,v),z=g-dp*v/l+h-.05*v/l-.05;rod([...p,z+.03],[...q,z-.05],.01,3)}}
    done()}
  // the same without an opening in the ground: a dark well just above the paving, its first steps showing
  function well(G,S){const{w,l,P}=G,h=(u,v)=>GH(...P(u,v))+.1;B.sel(...P(0,l/2),'hi');const n=low?8:Math.round(l/.3);pl([150,146,138]);face([[-w/2,-.12],[w/2,-.12],[w/2,.03],[-w/2,.03]].map(q=>[...P(...q),h(...q)]),[0,0,1]);{const F=fr(P(-w/2,-.12),P(w/2,-.12)),z=Math.min(h(-w/2,-.12),h(w/2,-.12));B.box(F,0,w,z-.16,z,-.01,0,'f')}
    for(let i=0;i<n;i++){const v0=i*l/n+.03*(i===0),v1=(i+1)*l/n,k=Math.max(.045,Math.exp(-i*l/n/.55)),q=[[-w/2,v0],[w/2,v0],[w/2,v1],[-w/2,v1]].map(q=>[...P(...q),h(...q)]),c=[104,101,96].map(v=>v*k+5);pl(c);face(q,[0,0,1],[1,1,.55,.55]);if(!low&&i&&i<7){pl([206,196,150].map(v=>v*k*.9+6));face([[-w/2+.03,v0],[w/2-.03,v0],[w/2-.03,v0+.04],[-w/2+.03,v0+.04]].map(q=>[...P(...q),h(...q)+.01]),[0,0,1])}}
    // the wall tiles just below the rail, falling into shadow
    for(const[p,q,v]of[[[w/2,l],[w/2,0],0],[[-w/2,0],[-w/2,l],1],[[w/2,l],[-w/2,l],2]]){const a=P(...p),b=P(...q);both(a,b,F=>{pl(S.wall.map(c=>c*.5));B.panel(F,0,F.L,Math.min(h(...p),h(...q))-.03,Math.max(h(...p),h(...q))+.1,.012,[.1,.1,.5,.5])})}
    pl(S.hand,12);for(const e of[-1,1]){const u=e*(w/2-.08),a=P(u,-.32),b=P(u,.1),c=P(u,1.75),z=GH(...a);if(!low)rod([...a,z+.58],[...a,z+.9],.022);rod([...a,z+.9],[...b,z+.9],.022,low?3:5);rod([...b,z+.9],[...c,z+.06],.022,low?3:5)}done()}
  // ------------------------------------------------ gates over the top step
  function lampPost(x,y,g,hp,c=IRON){B.sel(x,y,'hero');pl(c);B.lathe(x,y,(low?[[.1,-.05],[.1,.34],[.055,.44],[.045,hp-.16],[.08,hp-.06],[.1,hp]]:[[.12,-.05],[.12,.3],[.09,.36],[.1,.42],[.06,.5],[.05,1.12],[.075,1.16],[.075,1.2],[.05,1.26],[.042,hp-.3],[.07,hp-.26],[.045,hp-.2],[.05,hp-.1],[.1,hp-.03],[.1,hp]]).map(p=>[p[0],p[1]+g]),low?5:8);
      pl([255,246,222],6,120);B.lathe(x,y,[[.085,g+hp],[.155,g+hp+.32]],6);done();pl(c);B.lathe(x,y,(low?[[.185,hp+.32],[.17,hp+.37],[.04,hp+.5],[0,hp+.64]]:[[.19,hp+.31],[.19,hp+.35],[.13,hp+.4],[.1,hp+.45],[.035,hp+.5],[.05,hp+.56],[.02,hp+.6],[0,hp+.68]]).map(p=>[p[0],p[1]+g]),6);
      if(!low){B.sel(x,y,'hi');for(let k=0;k<6;k++){const a=k*Math.PI/3,C=Math.cos(a),s=Math.sin(a);rod([x+C*.088,y+s*.088,g+hp],[x+C*.16,y+s*.16,g+hp+.32],.008,3);B.lathe(x+C*.17,y+s*.17,[[.016,g+hp+.34],[0,g+hp+.42]],3)}}glow(x,y,g+hp+.12,.55)}
  const GATE={
    picc(G,s){const{w,P,hd}=G,e=.17,a=P(-w/2-e,-.1),b=P(w/2+e,-.1),g=Math.max(GH(...a),GH(...b)),hb=2.34,L=w+2*e,c=s.s==='gilt'?GREEN:IRON;for(const p of[a,b]){lampPost(p[0],p[1],g,2.66,c);colliders.push([p[0],p[1],.14])}
      B.sel(...P(0,0),'hero');both(a,b,F=>{pl([19,22,38],0,10);B.box(F,0,L,g+hb-.11,g+hb+.11,-.045,.045,'ftb');pl(c);B.box(F,0,L,g+hb+.11,g+hb+.14,-.06,.06,'ftb');B.box(F,0,L,g+hb-.14,g+hb-.11,-.06,.06,'ftb');const m=L/2-.47;for(const k of[-1,1])words(F,s.t,L/2+k*(.43+m/2-.02),g+hb,.17,.058,m*.94)});
      if(!low){B.sel(...a,'hi');for(const[p,k]of[[a,1],[b,-1]])for(let i=0;i<4;i++){const q=i/4*Math.PI/2,r=(i+1)/4*Math.PI/2,A=.34,X=t=>{const o=[p[0]+G.R[0]*k*(.04+A*(1-Math.cos(t))),p[1]+G.R[1]*k*(.04+A*(1-Math.cos(t)))];return[...o,g+hb-.14-A*(1-Math.sin(t))]};rod(X(q),X(r),.012,4)}}
      roundel(...P(0,-.1),g+hb,hd+180,.32,{t:.13});
      done()},
    west(G,s){const{w,P,hd}=G,e=.16,a=P(-w/2-e,-.06),b=P(w/2+e,-.06),g=Math.max(GH(...a),GH(...b)),L=w+2*e,mid=P(0,-.06),At=(u,h)=>[a[0]+(b[0]-a[0])*u/L,a[1]+(b[1]-a[1])*u/L,g+h];B.sel(...mid,'hero');pl(IRON);for(const p of[a,b]){B.lathe(p[0],p[1],(low?[[.07,-.05],[.07,1.2],[.035,1.3],[.03,3.7]]:[[.09,-.05],[.09,.25],[.065,.3],[.065,1.05],[.09,1.1],[.09,1.18],[.05,1.3],[.032,1.5],[.03,2.5],[.05,2.53],[.03,2.58],[.028,3.7]]).map(q=>[q[0],q[1]+g]),low?5:8);colliders.push([p[0],p[1],.12])}
      // shoulders sweeping up to the mast, the roundel hung in the hoop
      const N=low?4:9,cv=k=>{const t=k/N*Math.PI/2;return[.44*(1-Math.cos(t)),3.7+.5*Math.sin(t)]};for(const m of[0,1])for(let k=0;k<N;k++){const p=cv(k),q=cv(k+1);rod(At(m?L-p[0]:p[0],p[1]),At(m?L-q[0]:q[0],q[1]),.024,low?3:5)}
      rod(At(.44,4.2),At(L-.44,4.2),.024,low?3:5);B.lathe(mid[0],mid[1],(low?[[.03,4.15],[.022,4.9],[0,5.25]]:[[.03,4.02],[.03,4.3],[.06,4.34],[.06,4.38],[.022,4.44],[.02,4.78],[.045,4.84],[.014,4.9],[.011,5.3],[0,5.7]]).map(q=>[q[0],q[1]+g]),low?4:7);if(!low){B.sel(...mid,'hi');for(const k of[-1,1]){rod(At(L/2,4.86),At(L/2+k*.13,4.98),.01,3);rod(At(L/2+k*.13,4.98),At(L/2+k*.08,5.08),.009,3)}}
      B.sel(...mid,'hero');both(a,b,F=>{pl(BLACK,0,6);B.box(F,.03,L-.03,g+2.5,g+3.08,-.035,.035,'flrtb');pl([214,212,202],0,30);for(const y of[2.525,3.045])B.panel(F,.08,L-.08,g+y,g+y+.012,.046);words(F,s.t,L/2,g+2.87,.36,.05,L*.86,W,'serif');if(s.t2)words(F,s.t2,L/2,g+2.63,.18,.05,L*.8,W,'serif')});
      pl(IRON);rod([...mid,g+3.06],[...mid,g+3.24],.02,4);rod([...mid,g+3.96],[...mid,g+4.2],.02,4);roundel(...mid,g+3.6,hd+180,.4,{t:.09});glow(mid[0],mid[1],g+3.5,.3);
      if(!low){pl(IRON);for(const k of[-1,1]){const t=P(k*(w/2+e),-.06),q=P(k*(w/2+e),Math.min(3.4,G.l));rod([...t,g+2.95],[...q,GH(...q)+1.05],.011,3)}}done()},
    portal(G,s){const{w,P,hd}=G,e=.42,a=P(-w/2-e,-.1),b=P(w/2+e,-.1),g=Math.max(GH(...a),GH(...b)),L=w+2*e;B.sel(...a,'hero');both(a,b,F=>{pl(BLACK);for(const u of[0,L])B.box(F,u-.09,u+.09,g-.1,g+2.62,-.1,.1,'flr');B.box(F,-.09,L+.09,g+2.24,g+2.62,-.1,.1,'ftb');if(!low){pl([44,46,50]);B.panel(F,-.02,L+.02,g+2.3,g+2.56,.112)}});for(const p of[a,b])colliders.push([p[0],p[1],.16]);
      // wing rails from the gateway back to the well
      for(const k of[-1,1])both(P(k*(w/2+e),-.1),P(k*(w/2+.16),0),F=>{pl(BLACK);B.box(F,0,F.L,g,g+1.18,-.03,.03,'ft')});
      roundel(...P(0,-.1),g+2.42,hd+180,.6,{t:.16});glow(...P(0,-.25),g+2.2,.45);done()},
    plate(G,s){const{w,P,hd}=G,e=.16,a=P(-w/2-e,-.06),b=P(w/2+e,-.06),g=Math.max(GH(...a),GH(...b)),L=w+2*e,c=s.s==='green'?GREEN:s.s==='west'?IRON:[24,28,52];B.sel(...a,'hero');for(const p of[a,b]){post(p[0],p[1],2.78,.05,c,g);colliders.push([p[0],p[1],.12])}
      both(a,b,F=>{pl(c);B.box(F,0,L,g+2.28,g+2.7,-.05,.05,'ftb');pl(s.s==='green'||s.s==='west'?BLACK:NAVY,0,24);B.panel(F,.05,L-.05,g+2.32,g+2.66,.062);words(F,s.t,L/2,g+2.49,.27,.074,L*.9)});if(/STATION/.test(s.t)&&!s.pole){const m=P(0,-.06);pl(c);rod([...m,g+2.7],[...m,g+2.92],.03,5);roundel(...m,g+3.24,hd+180,.36,{t:.09});glow(...m,g+3.15,.25)}done()},
    none(){}};
  // Warwick Avenue: a lean-to of wired glass over the side rails
  const glazed=(G,S)=>{const{w,l,P}=G,y=S.h;for(const k of[-1,1]){const p=P(k*(w/2+.17),.6),q=P(k*(w/2+.17),l),z=Math.max(GH(...p),GH(...q)),I=v=>P(k*(w/2-.35),v);B.sel(p[0],p[1],'clear');pl([170,190,182],13);const n=[G.R[0]*k*.5,G.R[1]*k*.5,.86];face([[...p,z+y],[...q,z+y],[...I(l),z+y+.34],[...I(.6),z+y+.34]],n);B.sel(p[0],p[1],'hi');pl(S.c);for(let i=0;i<=(low?1:4);i++){const v=.6+(l-.6)*i/(low?1:4);rod([...P(k*(w/2+.17),v),z+y],[...I(v),z+y+.34],.018,low?3:4)}rod([...I(.6),z+y+.34],[...I(l),z+y+.34],.02,low?3:4)}done()};
  function stair(s,G,hole){const S=RAIL[s.s]||RAIL.plain;hole?flight(G,S):well(G,S);rails(G,S,s);GATE[s.g||'plate'](G,s);if(s.glazed)glazed(G,S);if(s.pole){const[u,v,h,R]=s.pole,p=G.P(u,v);pole(p[0],p[1],h,G.hd+180,R)}
    for(let k=.8;k<G.l;k+=1.1)colliders.push([...G.P(0,k),G.w/2+.2]);gone.push([...G.P(0,G.l/2),G.l/2+.5]);gone.push([...G.P(0,-.8),.9])}
  // ------------------------------------------------ fronts: a name over the doors, a roundel standing out
  // the nearest house wall facing the way asked, so that a front sits on it and not inside it
  const snap=(at,hd,b)=>{const n=[Math.sin(rad(hd)),Math.cos(rad(hd))];let best=null,bd=4;for(const f of ctx.fr||[]){const F=f.F;if(F.curved&&!F.S)continue;for(let i=0;i<F.p.length-1;i++){const a=F.p[i],c=F.p[i+1],l=hyp(c[0]-a[0],c[1]-a[1]);if(l<1)continue;const t=[(c[0]-a[0])/l,(c[1]-a[1])/l],m=[t[1],-t[0]];if(m[0]*n[0]+m[1]*n[1]<.9)continue;const u=(at[0]-a[0])*t[0]+(at[1]-a[1])*t[1],d=(at[0]-a[0])*m[0]+(at[1]-a[1])*m[1];if(u<-.5||u>l+.5)continue;const k=Math.abs(d)-(f.b===b?2:0);if(Math.abs(d)<4&&k<bd){bd=k;best={at:[at[0]-m[0]*d,at[1]-m[1]*d],hd:Math.atan2(m[0],m[1])*180/Math.PI,l,f}}}}if(best)best.y=best.f.h0+(best.f.gf||99);return best};
  const flagAt=(F,s,h,R,white)=>{const c=F.at(s,.16+R*1.22),hd=Math.atan2(F.p[1][0]-F.p[0][0],F.p[1][1]-F.p[0][1])*180/Math.PI;B.sel(c[0],c[1],'hero');pl(white?W:IRON);const q=F.at(s,.1);B.lathe(q[0],q[1],[[.03,h-R*1.35],[.03,h+R*1.35],[0,h+R*1.35+.05]],low?4:6);for(const y of[-.9,.9]){const a=F.at(s,0),b=F.at(s,.13);rod([a[0],a[1],h+y*R],[b[0],b[1],h+y*R],.025,4)}{const a=F.at(s,.1),b=F.at(s,.16+R*1.3);rod([a[0],a[1],h+R*1.05],[b[0],b[1],h+R*1.05],.018,4)}roundel(c[0],c[1],h,hd,R,{t:.09});glow(c[0],c[1],h,.3)};
  // the lit way in: a dark frame, the hall behind falling back in steps of light, folding gates drawn aside
  const doors=(F,c,w,g,h,d,open)=>{const a=c-w/2,z=c+w/2,D0=d+.02;pl([30,32,36]);B.box(F,a-.14,z+.14,g-.2,h,0,D0,'flr');pl([92,82,64],0,12);B.q(F,[a,g-.1,D0+.01],[z,g-.1,D0+.01],[z,g+.9,D0+.01],[a,g+.9,D0+.01],[0,0,1],'f',[.5,.5,.2,.2]);pl([122,108,84],0,24);B.q(F,[a,g+.9,D0+.01],[z,g+.9,D0+.01],[z,h-.35,D0+.01],[a,h-.35,D0+.01],[0,0,1],'f',[.2,.2,.62,.62]);pl([255,247,226],6,30);for(let i=0,n=Math.max(2,Math.round(w/1.2));i<n;i++){const s=a+(i+.5)*w/n;B.panel(F,s-.3,s+.3,h-.34,h-.27,D0+.022)}if(open)return;
    pl([44,46,50]);const n=Math.max(2,Math.round(w/1.15));for(let i=0;i<=n;i++){const u=a+(w-.06)*i/n;B.box(F,u,u+.06,g-.2,h-.02,D0,D0+.07,'flr')}B.box(F,a,z,g+2.2,g+2.28,D0,D0+.07,'ftb');if(!low){pl([96,98,102]);for(const e of[a+.08,z-.46])for(let i=0;i<5;i++)B.box(F,e+i*.085,e+i*.085+.02,g,g+2.18,D0+.01,D0+.05,'flr');for(let i=0,m=Math.floor((w-1.3)/.72);i<=m;i++){const u=c+(i-m/2)*.72;pl([104,108,112],0,26);B.panel(F,u-.13,u+.13,g+.02,g+1.02,D0+.022,[.4,.4,.8,.8]);pl([176,46,40],6,30);B.panel(F,u-.05,u+.05,g+.86,g+.94,D0+.034)}}};
  function front(s,q){const S=q||s,n=[Math.sin(rad(S.hd)),Math.cos(rad(S.hd))],t=[-n[1],n[0]],[x,y]=S.at,w=Math.min(s.w,q?.l?q.l-.1:99),F=fr([x-t[0]*w/2,y-t[1]*w/2],[x+t[0]*w/2,y+t[1]*w/2]),L=F.L,o=F.at(L/2,1),g=GH(o[0],o[1]),h=g+s.h,H=s.H,cy=q?.y??-99,d=s.d&&cy>h-H/2-.4&&cy<h+H/2+.4?Math.max(s.d,.44):s.d,c=COL[s.c]||NAVY;B.sel(x+n[0]*.1,y+n[1]*.1,'hero');
    if(s.door)doors(F,Math.min(L-s.door/2-.2,Math.max(s.door/2+.2,(s.dx??.5)*L)),Math.min(s.door,L-.4),g,h-H/2-.02,Math.min(d,.12),s.open);
    if(!d);else{pl(c,0,26);if(s.edge){const P=[[0,h-H/2],[L,h-H/2],[L+H*.42,h],[L,h+H/2],[0,h+H/2],[-H*.42,h]];K.slab(F,P,0,d);pl(W,0,60);for(let i=0;i<6;i++){const k=p=>[L/2+(p[0]-L/2)*(1-.14/L*1.6),h+(p[1]-h)*.84],a=k(P[i]),b=k(P[(i+1)%6]),l=hyp(b[0]-a[0],b[1]-a[1]),m=[-(b[1]-a[1])/l*.018,(b[0]-a[0])/l*.018];B.q(F,[a[0]-m[0],a[1]-m[1],d+.011],[b[0]-m[0],b[1]-m[1],d+.011],[b[0]+m[0],b[1]+m[1],d+.011],[a[0]+m[0],a[1]+m[1],d+.011],[0,0,1])}}
    else{B.box(F,0,L,h-H/2,h+H/2,0,d,d>1&&!s.roof?'flrt':'flrtb');if(H>.4){pl(W,0,50);B.box(F,0,L,h-H/2-.03,h-H/2,0,d+.01,'flr')}}}
    // a deep canopy: a pale soffit with lamps let into it, its weight on the wall
    if(d>1){const P=u=>F.at(0,u).slice(0,2),Q=u=>F.at(L,u).slice(0,2),t=s.t.replace(/ STATION$/,'');for(const E of[fr(P(0),P(d)),fr(Q(d),Q(0))])words(E,t,d/2,h,H*.72,.014,d*.88);B.sel(x,y,'hero');pl([206,206,200],0,46);B.q(F,[0,h-H/2+.01,0],[L,h-H/2+.01,0],[L,h-H/2+.01,d-.06],[0,h-H/2+.01,d-.06],[0,-1,0],'t',[.45,.45,.75,.75]);pl([255,246,224],6,60);for(let i=0,m=Math.round(L/1.5);i<m;i++){const u=(i+.5)*L/m;B.q(F,[u-.12,h-H/2,d*.5-.12],[u+.12,h-H/2,d*.5-.12],[u+.12,h-H/2,d*.5+.12],[u-.12,h-H/2,d*.5+.12],[0,-1,0],'t')}{const p=F.at(L/2,d*.6);glow(p[0],p[1],h-H/2-.1,.6)}
      if(s.roof){pl(W);for(let i=0;i<4;i++){const p=F.at(.15+(L-.3)*i/3,d-.12),z=GH(p[0],p[1]);B.lathe(p[0],p[1],[[.09,z-.05],[.09,z+.06],[.055,z+.1],[.05,h-H/2]],low?5:8);colliders.push([p[0],p[1],.14])}pl(W);for(let i=0;i<=(low?3:9);i++){const u=L*i/(low?3:9),a=F.at(u,d),b=F.at(u,0);rod([a[0],a[1],h+H/2],[b[0],b[1],h+H/2+.95],.025,low?3:4)}B.sel(x,y,'clear');pl([186,204,206],13);B.q(F,[0,h+H/2,d],[L,h+H/2,d],[L,h+H/2+.95,0],[0,h+H/2+.95,0],[0,.9,.4]);B.sel(x,y,'hero')}}
    const tx=(s.tx??.5)*L,tw=words(F,s.t,tx,h,H*(H>.6?.78:.86),d+.016,Math.min(L*.92,2*Math.min(tx,L-tx)*.96),W,'hum');if(s.pip)for(const k of[-1,1]){const p=F.at(tx+k*(tw/2+.24),d+.02);roundel(p[0],p[1],h,S.hd,.15,{t:.04,text:''})}
    if(s.disc){const p=F.at(s.disc[0],s.disc[3]??.03);roundel(p[0],p[1],g+s.disc[1],S.hd,s.disc[2],{t:.14})}
    if(s.flag)flagAt(F,Math.min(L-.2,s.flag[0]),g+s.flag[1],s.flag[2],s.edge);
    if(s.box){const[u,y,R,sub]=s.box,c=F.at(Math.min(L-.2,u),.12+R),a=F.at(Math.min(L-.2,u),.12),b=F.at(Math.min(L-.2,u),.12+2*R);both([a[0],a[1]],[b[0],b[1]],E=>{pl(W,0,70);B.box(E,0,E.L,g+y-R,g+y+R,-.08,.08,'flrtb');if(sub){pl(BLACK,0,10);B.box(E,.02,E.L-.02,g+y-R*3.1,g+y-R-.05,-.07,.07,'flrtb');words(E,sub,E.L/2,g+y-R*1.9,.19,.085,E.L*.86)}});roundel(c[0],c[1],g+y,S.hd+90,R*.76,{t:.1})}done()}
  // a band carried round a corner on a canopy
  function fascia(s){const p=s.path,n=p.length,dr=[];for(let i=0;i<n-1;i++){const l=hyp(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]);dr.push([(p[i+1][0]-p[i][0])/l,(p[i+1][1]-p[i][1])/l])}
    const q=p.map((v,i)=>{const a=dr[Math.max(0,i-1)],b=dr[Math.min(n-2,i)],m=[a[1]+b[1],-a[0]-b[0]],k=s.out*2/(m[0]*m[0]+m[1]*m[1]);return[v[0]+m[0]*k,v[1]+m[1]*k]}),g=Math.max(...q.map(v=>GH(...v))),h=g+s.h,H=s.H,c=COL[s.c];
    for(let i=0;i<n-1;i++){const F=fr(q[i],q[i+1]),L=F.L;B.sel((q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2,'hero');pl(c,0,26);B.panel(F,0,L,h-H/2,h+H/2,0);if(s.white){pl([240,242,240],0,70);B.panel(F,.04,L-.04,h-H/2-.16,h-H/2,-.03)}else{pl(W,0,50);B.panel(F,0,L,h-H/2-.03,h-H/2,.01)}
      pl([56,58,62]);face([[...q[i],h+H/2],[...q[i+1],h+H/2],[...p[i+1],h+H/2],[...p[i],h+H/2]],[0,0,1]);pl([214,214,206],0,50);face([[...q[i],h-H/2-(s.white?.14:0)],[...q[i+1],h-H/2-(s.white?.14:0)],[...p[i+1],h-H/2-(s.white?.14:0)],[...p[i],h-H/2-(s.white?.14:0)]],[0,0,-1],[.8,.8,.5,.5]);
      if(s.t[i])words(F,s.t[i],L/2,h,H*.78,.016,L*.9)}
    if(s.gate){const[i,u,w,y]=s.gate,F=fr(p[i],p[i+1]),z=GH(...F.at(F.L/2,.8));B.sel(p[i][0],p[i][1],'hero');doors(F,F.L*u,w,z,z+y,.06)}
    for(const[i,e]of[[0,0],[n-1,1]])both(p[i],q[i],F=>{pl(c,0,26);B.panel(F,0,F.L,h-H/2,h+H/2,.004)});
    {const a=q[Math.floor(n/2)];glow(a[0],a[1],h-H/2-.15,.5)}
    if(s.flag)flagAt(fr(q[n-2],q[n-1]),.9,g+s.h+1.25,.5);if(s.pole)pole(s.pole[0],s.pole[1],s.pole[2],180,s.pole[3]);done()}
  // ------------------------------------------------ put them out
  for(const s of here){
    if(s.k==='front'){const q=snap(s.at,s.hd,s.b);front(s,q&&{at:q.at,hd:q.hd,y:q.y,l:q.l>=s.w?q.l:Math.max(q.l,Math.min(s.w,q.l+1))})}
    else if(s.k==='fascia')fascia(s);else if(s.k==='pole')pole(s.at[0],s.at[1],s.h,s.hd,s.R);
    else{const A=geom(...s.at,s.hd,s.w,s.l),i=match(holes,s,used);
      if(i<0){stair(s,A,0);continue}used.add(i);const h=holes[i],f=Math.cos(rad(h[2]-s.hd))<0,H=geom(...h);stair(s,f?geom(...H.P(0,h[4]),h[2]+180,h[3],h[4]):H,1)}}
  const board=n=>{const t=n.replace(/\s*[/(].*$/,'').replace(/’|'/g,'’').toUpperCase();return/STATION$/.test(t)?t:t+' STATION'};
  holes.forEach((h,i)=>{if(used.has(i))return;if(box&&DONE.test(h[5]||'')){lid(h);return}stair({n:h[5]||'',s:'plain',g:h[5]?'plate':'none',t:board(h[5]||'')},geom(...h),1)});
  for(const[x,y,b,n]of D.tube||[]){if(DONE.test(n))continue;let R=null,bd=13;for(const f of ctx.fr){const F=f.F;if(F.curved&&!F.S)continue;for(let i=0;i<F.p.length-1;i++){const a=F.p[i],l=F.S[i+1]-F.S[i],q=F.n[i],t=Math.max(0,Math.min(l,(x-a[0])*q[0]+(y-a[1])*q[1])),d=hyp(a[0]+q[0]*t-x,a[1]+q[1]*t-y)+(f.b===b?-4:0);if(d<bd){bd=d;R={f,s:F.S[i]+t}}}}
    if(!R){pole(x,y,3.3,0,.45);continue}const{f}=R,w=Math.min(6.4,f.F.L-.3);if(w<1.6)continue;const s=Math.max(w/2+.15,Math.min(f.F.L-w/2-.15,R.s)),p=f.F.at(s-w/2,0),q=f.F.at(s+w/2,0),m=f.F.at(s,0),hb=Math.min(f.gf-.5,4.1);
    front({w,h:hb,H:.56,c:'navy',t:board(n),d:.3,door:Math.min(3.6,w*.6),flag:[w-.5,hb+1.1,.46]},{at:[(p[0]+q[0])/2,(p[1]+q[1])/2],hd:Math.atan2(q[1]-p[1],-(q[0]-p[0]))*180/Math.PI,l:w+.1})}
  done();B.p2=0;if(gone.length)for(const k in O)if(Array.isArray(O[k]))O[k]=O[k].filter(q=>!gone.some(c=>hyp(q[0]-c[0],q[1]-c[1])<c[2]+.4))
}
