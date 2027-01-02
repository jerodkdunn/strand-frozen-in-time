// Gothic work: pointed windows with stone bars, panelled walls, buttresses, pinnacles, open turrets. Everything is sized against its bay.
import{MAT,Frame}from'./builder.js?v=aeb3b9e0';
import{FX}from'./facade.js?v=aeb3b9e0';
import{lump}from'./orders.js?v=aeb3b9e0';
import{ring}from'./stmartin.js?v=aeb3b9e0';
export const HONEY=[186,164,122],HONEYD=[160,136,94],IRON=[92,95,102],GOLD=Object.assign([226,172,64],{mt:.95});
export const set=(B,m,c)=>{B.m=m;B.c=c};
export const pan=(B,w,h)=>{B.flag=14;B.p2=Math.max(0,Math.min(15,Math.round((w-.24)/.06)))|Math.max(0,Math.min(15,Math.round((h-.7)/.35)))<<4},plain=B=>{B.flag=0;B.p2=0};
// pointed arch from (-w,0) over (0,r) to (w,0)
export function arc(w,r,n=8){const P=[];for(let i=0;i<=n;i++){const u=i/n*2-1,x=u*w;let y;if(r>=w){const c=(w*w-r*r)/(2*w),R=w-c,t=Math.atan2(r,-c),a=t*(1-Math.abs(u));P.push([Math.sign(u)*(c+Math.cos(a)*R),Math.sin(a)*R]);continue}
    const a=(1-Math.abs(u))*Math.PI/2,X=Math.cos(a)*w;y=r*(.72*Math.sin(a)+.28*(1-X/w));P.push([Math.sign(u)*X,y])}P[n>>1][0]=0;return P}
// wall from a to z and r0 to r1 with a pointed hole in it
export function ghole(B,F,a,z,c,w,y0,sp,rise,r0,r1,d=0){const A=arc(w,rise,B.low?4:8);B.panel(F,a,c-w,r0,r1,d);B.panel(F,c+w,z,r0,r1,d);B.panel(F,c-w,c+w,r0,y0,d);for(let i=0;i<A.length-1;i++){const p=A[i],q=A[i+1];B.q(F,[c+p[0],sp+p[1],d],[c+q[0],sp+q[1],d],[c+q[0],r1,d],[c+p[0],r1,d],[0,0,1])}}
function gglass(B,F,P,d,seed,frame,type=10){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),S=[B.M,B.m,B.c,B.emis,B.p2,B.flag];B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.min(255,Math.round((x1-x0)*12));B.emis=Math.min(255,Math.round((y1-y0)*12));B.p2=seed&255;B.flag=type;B.c=frame;
  const V=(x,y)=>B.fv(F,x,y,d,0,0,1,(x-x0)/(x1-x0),(y-y0)/(y1-y0),.8),z=V((x0+x1)/2,(y0+y1)/2),I=P.map(p=>V(...p));for(let i=0;i<I.length;i++)B.tri(z,I[i],I[(i+1)%I.length]);[B.M,B.m,B.c,B.emis,B.p2,B.flag]=S}
// the window itself: splayed jambs, glass, mullions, transoms, small heads, and tracery in the arch
export function gwin(B,F,c,w,y0,sp,rise,o={}){const dp=o.dp??.34,g=o.gl??dp,n=o.n||1,A=arc(w,rise,B.low?4:8),k=o.sill??.0,sd=o.seed||0,d=o.d||0;
  B.q(F,[c-w,y0,d],[c-w,y0,d-dp],[c-w,sp,d-dp],[c-w,sp,d],[1,0,0],'s',[.8,.5,.5,.8]);B.q(F,[c+w,y0,d],[c+w,y0,d-dp],[c+w,sp,d-dp],[c+w,sp,d],[-1,0,0],'s',[.8,.5,.5,.8]);B.q(F,[c-w,y0,d],[c+w,y0,d],[c+w,y0+k,d-dp],[c-w,y0+k,d-dp],[0,1,0],'t',[1,1,.7,.7]);
  for(let i=0;i<A.length-1;i++){const p=A[i],q=A[i+1],nx=-(p[0]+q[0])/2,ny=-(p[1]+q[1])/2-.01,l=Math.hypot(nx,ny);B.q(F,[c+p[0],sp+p[1],d],[c+q[0],sp+q[1],d],[c+q[0],sp+q[1],d-dp],[c+p[0],sp+p[1],d-dp],[nx/l,ny/l,0],'s',[.7,.7,.4,.4])}
  if(o.blind){B.panel(F,c-w,c+w,y0,sp,d-dp,[.7,.7,.6,.6]);const z=B.fv(F,c,sp,d-dp,0,0,1,c,sp,.6),I=A.map(p=>B.fv(F,c+p[0],sp+p[1],d-dp,0,0,1,c+p[0],sp+p[1],.55));for(let i=0;i<I.length-1;i++)B.tri(z,I[i],I[i+1])}
  else if(o.louvre){const C=B.c,M=B.m;set(B,MAT.PLAIN,[26,26,28]);B.panel(F,c-w,c+w,y0,sp+rise*.6,d-dp-.02);set(B,MAT.PLAIN,[116,112,104]);const m=Math.round((sp+rise*.55-y0)/(B.low?.8:.42));for(let i=0;i<m;i++){const y=y0+.12+i*(sp+rise*.55-y0)/m;B.q(F,[c-w,y,d-.1],[c+w,y,d-.1],[c+w,y+.2,d-dp],[c-w,y+.2,d-dp],[0,.7,.7],'f')}B.m=M;B.c=C}
  else if(!o.open)gglass(B,F,[[c-w,y0+k],[c+w,y0+k],...A.slice().reverse().map(p=>[c+p[0],sp+p[1]])],d-g+.02,sd,o.frame||[58,60,62],o.type);
  if(o.lod)return;const C=B.c;if(o.bar)B.c=o.bar;const mw=o.mw??Math.min(.13,w*.09),dm=d-g+.03,dz=d-g+.03+(o.mp??.13),topAt=x=>{const t=Math.abs(x);for(let i=0;i<A.length-1;i++)if(A[i][0]<=-t&&A[i+1][0]>=-t){const f=(-t-A[i][0])/(A[i+1][0]-A[i][0]||1);return A[i][1]+(A[i+1][1]-A[i][1])*f}return 0};
  const lw=2*w/n;for(let i=1;i<n;i++){const x=-w+i*lw;B.box(F,c+x-mw/2,c+x+mw/2,y0+k*.8,o.tr?sp+Math.min(topAt(x),rise*.12):sp+topAt(x),dm,dz,'flr')}
  const rows=[...(o.t||[]).map(t=>y0+(sp-y0)*t)];for(const y of rows)B.box(F,c-w,c+w,y-mw*.6,y+mw*.6,dm,dz+.02,'ftb');
  if(!B.low||o.heads){const hd=(y1,x0)=>{const r=Math.min(.34,lw*.42);for(const e of[-1,1]){const x=x0+e*(lw/2-mw/2);B.tri(...[[x,y1-r],[x,y1],[x-e*(lw/2-mw/2),y1]].map(p=>B.fv(F,p[0],p[1],dz-.02,0,0,1,p[0],p[1],.9)))}};
    for(let i=0;i<n;i++){const x=c-w+(i+.5)*lw;for(const y of rows)hd(y-mw*.6,x);if(o.flat)hd(sp+Math.min(topAt(-w+(i+.02)*lw),topAt(-w+(i+.98)*lw))*.9+.02,x)}}
  // tracery: circles held in the head
  if(o.tr&&!B.low||o.tr===3)for(const[x,y,r,cu]of o.tr===1?[[0,rise*.42,w*.36,5]]:o.tr===2?[[0,rise*.56,w*.3,5],[-w*.42,rise*.1,w*.3,4],[w*.42,rise*.1,w*.3,4]]:o.tr===3?[[0,rise*.52,w*.34,6]]:[]){ring(B,F,c+x,sp+y,r*.8,r,dm,dz,14);for(let i=0;i<cu;i++){const a=i/cu*6.283+1.57;ring(B,F,c+x+Math.cos(a)*r*.48,sp+y+Math.sin(a)*r*.48,r*.27,r*.36,dm,dz-.03,7)}}
  if(o.tr&&n>1){const m=n===2?2:n>>1||1,r=w*2/m/2;for(let j=0;j<m;j++){const x=-w+(j+.5)*2*r,Q=arc(r-mw*.3,Math.min(rise*.62,r*1.25),6);for(let i=0;i<6;i++){const p=Q[i],q=Q[i+1],l=Math.hypot(...p)||1,s=1-mw/l,t=1-mw/(Math.hypot(...q)||1);const y=sp-(m===n?0:0);B.q(F,[c+x+p[0]*s,y+p[1]*s,dz],[c+x+q[0]*t,y+q[1]*t,dz],[c+x+q[0],y+q[1],dz],[c+x+p[0],y+p[1],dz],[0,0,1])}}}
  B.c=C}
// raised moulding over an arch, with a point and stops
export function hood(B,F,c,w,sp,rise,t=.14,x=.12,o={}){const n=B.low?6:10,A=arc(w+t*.3,rise+t*.3,n),Z=arc(w+t*1.3,rise+t*1.5,n),d=o.d||0;for(let i=0;i<n;i++){const a=A[i],b=A[i+1],p=Z[i],q=Z[i+1],nx=(p[0]+q[0])/2,ny=(p[1]+q[1])/2+.01,l=Math.hypot(nx,ny);B.q(F,[c+a[0],sp+a[1],d+x],[c+b[0],sp+b[1],d+x],[c+q[0],sp+q[1],d+x*.7],[c+p[0],sp+p[1],d+x*.7],[0,.3,.95]);B.q(F,[c+p[0],sp+p[1],d],[c+q[0],sp+q[1],d],[c+q[0],sp+q[1],d+x*.7],[c+p[0],sp+p[1],d+x*.7],[nx/l,ny/l,0],'t');B.q(F,[c+a[0],sp+a[1],d],[c+b[0],sp+b[1],d],[c+b[0],sp+b[1],d+x],[c+a[0],sp+a[1],d+x],[-nx/l,-ny/l,0],'t',[.5,.5,.7,.7])}
  if(o.ogee){const h=sp+rise+t*1.2;for(const e of[-1,1])B.q(F,[c,h-.1,d+x],[c+e*w*.34,h-rise*.16,d+x],[c+e*.07,h+o.ogee*.8,d+x],[c,h+o.ogee*.8,d+x],[0,0,1]);B.box(F,c-.09,c+.09,h+o.ogee*.55,h+o.ogee,d,d+x+.05,'flrt');lump(B,F,c,h+o.ogee,.2,.24,.2,d)}}
// a prism of n flat sides: rings [r,h] with r the half-width across flats; 'a' turns it
export function prism(B,x,y,n,a,prof,o={}){const k=1/Math.cos(Math.PI/n);for(let i=0;i<n;i++){if(o.skip?.(i))continue;const m=a+i/n*6.283185,t0=m-Math.PI/n,t1=m+Math.PI/n,cx=Math.cos(m),cy=Math.sin(m);for(let j=0;j<prof.length-1;j++){const[r0,h0]=prof[j],[r1,h1]=prof[j+1],nr=h1-h0,nh=r0-r1,l=Math.hypot(nr,nh)||1,w0=r0*Math.tan(Math.PI/n),w1=r1*Math.tan(Math.PI/n);const V=(t,r,h,u)=>B.v(x+Math.cos(t)*r*k,y+Math.sin(t)*r*k,h,cx*nr/l,cy*nr/l,nh/l,u,h,1/2048,1/2048,(o.ao??1)*(nh/l<-.3?.6:1));
      const p=V(t0,r0,h0,-w0),q=V(t1,r0,h0,w0),s=V(t1,r1,h1,w1),u=V(t0,r1,h1,-w1);if(r0>1e-3)B.tri(p,q,s);if(r1>1e-3)B.tri(p,s,u)}}}
// slender pinnacle with crockets and a gilt vane
export function pinnacle(B,x,y,h,r,H,o={}){const n=B.low?4:8,a=o.a||0,P=[[r,h],[r,h+H*.42],[r*1.28,h+H*.44],[r*1.28,h+H*.47],[r*1.02,h+H*.5]];if(o.square||B.low)P.push([0,h+H]);else for(let i=0;i<5;i++){const t=i/5,y=h+H*(.52+.42*t),q=r*(1-t)*(1-.25*Math.sin(t*3.14));P.push([q*.72,y],[q*1.0+.05,y+H*.02],[q*.66,y+H*.045])}if(!(o.square||B.low))P.push([.05,h+H*.97],[r*.32,h+H*.985],[0,h+H]);
  prism(B,x,y,o.square?4:n,a,P);if(o.vane&&!B.low){const f=B.flag,c=B.c,m=B.m;B.flag=12;B.m=MAT.PLAIN;B.c=GOLD;B.lathe(x,y,[[.028,h+H-.1],[.028,h+H+1.1],[.09,h+H+1.16],[0,h+H+1.26]],5);B.flag=f;B.c=c;B.m=m}}
// half-octagon buttress strip standing on a wall
export function butt(B,F,s,w,d,y0,y1,cap){const k=w*.29;B.q(F,[s-k,y0,d],[s+k,y0,d],[s+k,y1,d],[s-k,y1,d],[0,0,1]);for(const e of[-1,1])B.q(F,[s+e*k,y0,d],[s+e*w/2,y0,0],[s+e*w/2,y1,0],[s+e*k,y1,d],[e*.8,0,.6],'f');if(cap)B.poly3?.();if(cap)B.q(F,[s-k,y1,d],[s+k,y1,d],[s+w/2,y1,0],[s-w/2,y1,0],[0,1,0],'t')}
export const strg=(B,F,a,z,y,t=.2,x=.16,d=0)=>B.mould(F,a,z,[[d,y],[d+x*.8,y+t*.3],[d+x,y+t*.5],[d+x,y+t*.62],[d,y+t]]);
// open octagonal turret: panelled shaft, strings, open lantern stages, crocketed ogee cap, crown
export function turret(B,x,y,r,a,o){const{y0,y1,st=[],cap,col=HONEY,seg=8}=o,n=B.low?6:8;set(B,MAT.ASHLAR,col);pan(B,o.pw||.6,o.ph||3.2);prism(B,x,y,n,a,[[r,y0],[r,y1]]);plain(B);for(const h of o.str||[])prism(B,x,y,n,a,[[r,h],[r+.16,h+.08],[r+.16,h+.24],[r,h+.42]]);
  let h=y1;for(const[H,k]of st){const R=r*k;prism(B,x,y,n,a,[[r*1.1,h-.3],[r*1.16,h],[R*1.12,h+.3],[R,h+.32],[R,h+.7]]);B.c=[70,60,44];prism(B,x,y,n,a,[[R*.42,h],[R*.42,h+H]]);B.c=col;const K=1/Math.cos(Math.PI/n);for(let i=0;i<n;i++){const t=a+(i+.5)/n*6.2832,X=x+Math.cos(t)*R*K*.9,Y=y+Math.sin(t)*R*K*.9;prism(B,X,Y,4,t,[[R*.15,h+.6],[R*.15,h+H]]);if(!B.low&&o.pins!==0)pinnacle(B,x+Math.cos(t)*R*K*1.12,y+Math.sin(t)*R*K*1.12,h+H*.6,R*.09,H*.75,{a:t,square:1})}
    // small pointed heads between the posts
    for(let i=0;i<n;i++){const t=a+i/n*6.2832,w=R*Math.tan(Math.PI/n),c=Math.cos(t),s=Math.sin(t),P=(u,v,o=0)=>[x+c*(R*.97+o)-s*u,y+s*(R*.97+o)+c*u,v],V=q=>B.v(q[0],q[1],q[2],c,s,0,0,q[2],1/2048,1/2048,.9);const e=h+H;for(const g of[-1,1]){const A=V(P(g*w,e-w*1.5)),D=V(P(g*w,e)),C=V(P(0,e)),E=V(P(g*w*.45,e-w*.62));B.tri(A,E,D);B.tri(E,C,D)}}
    h+=H;prism(B,x,y,n,a,[[R*.95,h],[R*1.16,h+.1],[R*1.16,h+.3],[R,h+.42]]);r=R}
  const H=cap,P=[[r*1.05,h],[r*1.0,h+H*.1]];const m=B.low?3:7;for(let i=1;i<=m;i++){const t=i/m,q=r*(Math.pow(1-t,1.55)*.92+.05);P.push([q,h+H*(.1+.8*t)]);if(!B.low&&i<m)P.push([q+r*.09,h+H*(.1+.8*t)+.08],[q*.96,h+H*(.1+.8*t)+.2])}prism(B,x,y,n,a,P);
  if(o.crown){B.flag=12;B.m=MAT.PLAIN;B.c=GOLD;const g=h+H*.9,k=o.crown;B.lathe(x,y,[[.12,g-.2],[k*.8,g+.2],[k,g+.5],[k*.9,g+.6],[k*1.02,g+.95],[k*.5,g+1.25],[.08,g+1.4],[.1,g+1.55],[0,g+1.7]],B.low?6:10);B.flag=0}
  else if(o.vane){B.flag=12;B.m=MAT.PLAIN;B.c=GOLD;B.lathe(x,y,[[.04,h+H*.88],[.035,h+H+1],[.12,h+H+1.1],[0,h+H+1.25]],5);B.flag=0}}
// ---------------------------------------------------------------- the Palace's walls, bay by bay
FX.palace=(B,F,b,st,o)=>{const L=F.L,h0=o.h0,H=o.H,top=h0+H,lod=B.low,C=st.col;let sd=o.seed;set(B,MAT.ASHLAR,C);
  if(L<1.1){pan(B,.6,2.4);B.panel(F,0,L,o.hb,top);plain(B);return}
  const Y=f=>h0+H*f,tower=H>26.5,low=H<12.5;
  // tiers as fractions of the front: window bands and the carved strip between them, read off the river front
  const clip=o.clip||0,inn=!!o.inner;let T=low?[[.2,.82]]:tower?[[.13,.31],[.41,.61],[.68,.83]]:[[.185,.425],[.585,.895]],bnd=low?[]:tower?[[.33,.395],[.63,.665]]:[[.45,.56]],pt=tower?.9:low?.88:.915;
  if(inn){ // walls to the inner courts: the same bays, plainly cut
    const nb=Math.max(1,Math.round((L-.4)/4.1)),w=L/nb,ww=Math.min(1,w*.3),y00=Math.max(o.hb,clip),lv=[...T.map(t=>[Y(t[0]),Y(t[1])])].filter(t=>t[0]>y00-.2);let y=y00;pan(B,.6,2.8);for(const[a,z]of lv){B.panel(F,0,L,y,a);for(let j=0;j<nb;j++){const c=(j+.5)*w;B.panel(F,j*w,c-ww,a,z);B.panel(F,c+ww,(j+1)*w,a,z);plain(B);const S=[B.M,B.m,B.c,B.p2,B.emis];gwin(B,F,c,ww,a,z-.02,.02,{lod:1,dp:.25,seed:(sd+=31)&255});if(!lod)for(const e of[-.33,.33])B.box(F,c+e*ww-.06,c+e*ww+.06,a,z,-.22,-.08,'flr');pan(B,.6,2.8)}y=z}B.panel(F,0,L,y,top);plain(B);strg(B,F,0,L,Y(pt)-.18,.4,.25);if(!lod)for(let j=0;j<=nb;j++)butt(B,F,Math.max(.35,Math.min(L-.35,j*w)),.6,.3,y00,top+.5,1);const nm=Math.round(L/1.6);if(!lod)for(let i=0;i<nm;i++){const q=(i+.5)*L/nm;B.box(F,q-.4,q+.4,top,top+.55,-.24,.06,'flrt')}return}
  const nb=Math.max(1,Math.round((L-.6)/(tower?4.6:4.1))),w=(L-.6)/nb,ww=Math.min(tower?1.25:1.02,w*.32);
  B.panel(F,0,L,o.hb,Y(T[0][0])-.5);B.bake=true;strg(B,F,0,L,h0+.9,.35,.2);B.bake=false;
  const cuts=[Y(T[0][0])-.5,...T.slice(1).map((t,i)=>(Y(T[i][1])+Y(t[0]))/2),Y(pt)];
  for(let j=0;j<nb;j++){const c=.3+(j+.5)*w,a=j?c-w/2:0,z=j<nb-1?c+w/2:L;T.forEach((t,i)=>{const y0=Y(t[0]),y1=Y(t[1]),r=ww*.42,sp=y1-r;set(B,MAT.ASHLAR,C);pan(B,Math.max(.42,(w/2-ww-.45)/2),Math.min(5.5,(y1-y0)*.52));ghole(B,F,a,z,c,ww,y0,sp,r,cuts[i],cuts[i+1]);plain(B);
        gwin(B,F,c,ww,y0,sp,r,{n:lod?3:ww>1.1?4:3,t:y1-y0>3?[.46]:[],seed:(sd+=37)&255,flat:1,dp:.36,sill:.12,mw:.12,bar:C.map(v=>v*1.03)});if(!lod){B.box(F,c-ww-.2,c+ww+.2,y1+.1,y1+.24,0,.14,'flrtb');for(const e of[-1,1])B.box(F,c+e*(ww+.14)-.06,c+e*(ww+.14)+.06,y0,y1+.12,0,.09,'flr')}});
      if(!lod)for(const[p,q]of bnd){const y0=Y(p),y1=Y(q),m=(y0+y1)/2,k=Math.min(.42,(y1-y0)*.3);for(const e of[-1,0,1]){const s=c+e*ww*.72;B.box(F,s-.34,s+.34,y0+.12,y1-.12,0,.06,'flrt',.9);lump(B,F,s,m,.24,k,.15,.05);if(!e)lump(B,F,s,m+k*.95,.15,.12,.14,.05)}}}
  B.bake=true;for(const[p,q]of bnd){strg(B,F,0,L,Y(p)-.24);strg(B,F,0,L,Y(q)-.02)}strg(B,F,0,L,Y(T[0][0])-.62,.34,.24);strg(B,F,0,L,Y(pt)-.18,.42,.3);B.bake=false;
  // parapet: pierced panels and little battlements
  pan(B,.6,Math.max(.9,(top-Y(pt))*.8));B.panel(F,0,L,Y(pt),top-.2,.06);plain(B);B.box(F,0,L,top-.2,top,-.3,.12,'ftb');B.q(F,[0,Y(pt),-.3],[L,Y(pt),-.3],[L,top,-.3],[0,top,-.3],[0,0,-1]);const nm=Math.round(L/1.35);if(!lod)for(let i=0;i<nm;i++){const s=(i+.5)*L/nm;B.box(F,s-.33,s+.33,top,top+.62,-.24,.06,'flrt')}
  // buttresses with their pinnacles
  for(let j=0;j<=nb;j++){const s=Math.max(.42,Math.min(L-.42,.3+j*w)),d=tower?.3:.46;B.bake=true;pan(B,.42,3);butt(B,F,s,.95,d,o.hb,top+.4);plain(B);B.bake=false;for(const y of[Y(T[0][0])-.62,...bnd.flatMap(q=>[Y(q[0])-.24,Y(q[1])-.02]),Y(pt)-.1])butt(B,F,s,1.2,d+.13,y,y+.26,1);if(b.nopin)continue;const q=F.at(s,.12);const K=B.kind;B.sel(q[0],q[1],'base');set(B,MAT.ASHLAR,C);pinnacle(B,q[0],q[1],top+.3,.36,low?2.6:tower?4.2:6.1,{a:Math.atan2(F.ny,F.nx),vane:!low&&!lod});B.sel(q[0],q[1],K)}
};
