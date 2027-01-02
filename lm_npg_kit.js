// Mason's tools shared by the National Portrait Gallery and South Africa House: channelled stone, swept mouldings, colonnettes, brackets, railings.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{lump,corinthian,corPilaster}from'./orders.js?v=9e65f2b7';
export const PORT=[212,205,190],SHADE=[196,188,170],LEAD=[158,162,164],IRON=[24,27,36],SOOT=[150,144,130],GREY=[150,150,146],GOLD=Object.assign([214,168,72],{mt:.95}),WOOD=[58,40,28],BRONZE=Object.assign([30,26,22],{mt:.8}),BLACK=[22,22,24];
export const set=(B,m,c,f=0)=>{B.m=m;B.c=c;B.flag=f};
export const stone=(B,c=PORT)=>set(B,MAT.ASHLAR,c),plain=(B,c)=>set(B,MAT.PLAIN,c);
export const lit=(B,F,h0,H,res=.6)=>{F.R=B.rect(F.L,H,res);F.R.y0=h0;F.R.pts=F.p;return F};
export const wall=(pts,k0=1,k1=1)=>{const F=new Frame(pts,k0,k1);F.R=null;return F};
// a frame d metres in front of (or behind) F between s0 and s1, sharing its light
export const off=(F,s0,s1,d,k0=0,k1=0)=>{const a=F.at(s0,d),b=F.at(s1,d),G=new Frame([[a[0],a[1]],[b[0],b[1]]],k0,k1),R=F.R;G.R=R?{...R,x:R.x+s0/F.L*(R.w-1),w:1+(R.w-1)*(G.L/F.L),L:G.L,pts:G.p}:null;return G};
// quad with its own normal at each corner
export function qn(B,F,P,N,ao=[1,1,1,1]){const id=P.map((p,i)=>{const n=N[i];return B.fv(F,p[0],p[1],p[2],n[0],n[1],n[2],p[0],p[1],ao[i])});B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}
// small carving, drawn only when near
export const fine=(B,f)=>{const k=B.kind,M=B.M,b=B.bake;B.kind='hi';B.M=B.mesh('hi');B.bake=false;f();B.kind=k;B.M=M;B.bake=b};
const unit=(a,b,c)=>{const l=Math.hypot(a,b,c)||1;return[a/l,b/l,c/l]};
// one dressed stone: a flat face with a splayed margin running back to the joint. P = four corners [s,h], anticlockwise from bottom left
export function blk(B,F,P,g=.032,dep=.06,d=0){const c=[0,1].map(i=>P.reduce((a,p)=>a+p[i],0)/P.length),n=P.length,I=P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],e=[p[0]-a[0],p[1]-a[1]],f=[b[0]-p[0],b[1]-p[1]],le=Math.hypot(...e),lf=Math.hypot(...f),n1=[-e[1]/le,e[0]/le],n2=[-f[1]/lf,f[0]/lf],k=g/Math.max(.35,1+n1[0]*n2[0]+n1[1]*n2[1]);return[p[0]+(n1[0]+n2[0])*k,p[1]+(n1[1]+n2[1])*k]});
  const C=B.c,q=i=>[I[i][0],I[i][1],d];for(let i=1;i<n-1;i+=2)B.q(F,q(0),q(i),q(i+1),q(Math.min(i+2,n-1)),[0,0,1]);
  B.c=C.map(v=>v*.5);for(let i=0;i<n;i++){const j=(i+1)%n,a=P[i],b=P[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.02)continue;const nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l,N=unit(nx*dep,ny*dep,g);B.q(F,[a[0],a[1],d-dep],[b[0],b[1],d-dep],q(j),q(i),N,'f',[.5,.5,.9,.9])}B.c=C}
// n channelled courses between s=a and s=z
export function courses(B,F,a,z,h0,ch,n,d=0,o={}){const dep=o.dep??.05,g=o.g??.034;if(z-a<.02)return;const C=B.c;B.c=C.map(v=>v*.5);B.panel(F,a,z,h0,h0+n*ch,d-dep,[.5,.5,.5,.5]);B.c=C;
  for(let i=0;i<n;i++){const y0=h0+i*ch+g,y1=h0+(i+1)*ch-g;B.panel(F,a,z,y0,y1,d);B.q(F,[a,y1,d],[z,y1,d],[z,y1+g*.8,d-dep],[a,y1+g*.8,d-dep],[0,.9,.44],'t',[1,1,.6,.6]);if(!B.low)B.q(F,[a,y0-g*.8,d-dep],[z,y0-g*.8,d-dep],[z,y0,d],[a,y0,d],[0,-.9,.44],'t',[.45,.45,.7,.7]);
    for(const[s,e]of[[a,-1],[z,1]])if(!(o.open?.includes(e<0?'l':'r')))B.q(F,[s,y0,d-dep],[s,y0,d],[s,y1,d],[s,y1,d-dep],[e,0,0],'s',[.5,.9,.9,.5])}}
// moulding swept along a path in the wall plane. path [[s,h]..] runs clockwise round the opening; prof [[t,d]..] from the outer edge inward, t away from the opening, d outward
export function sweep(B,F,path,prof,o={}){path=path.filter((q,i)=>!i||Math.hypot(q[0]-path[i-1][0],q[1]-path[i-1][1])>1e-4);const n=path.length,T=[];for(let i=0;i<n-1;i++){const a=path[i],b=path[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;T.push([-(b[1]-a[1])/l,(b[0]-a[0])/l])}
  const M=path.map((p,i)=>{const a=T[Math.max(0,i-1)],b=T[Math.min(n-2,i)],x=a[0]+b[0],y=a[1]+b[1],k=2/(x*x+y*y);return[x*k,y*k]}),base=o.ao??1;
  for(let j=0;j<prof.length-1;j++){const[t0,d0]=prof[j],[t1,d1]=prof[j+1];const dt=t1-t0,dd=d1-d0,l=Math.hypot(dt,dd)||1,nt=dd/l,nd=-dt/l,q=(prof[j][2]??1)*base,r=(prof[j+1][2]??1)*base;
    for(let i=0;i<n-1;i++){const P=(k,t,d)=>[path[k][0]+M[k][0]*t,path[k][1]+M[k][1]*t,d],nn=k=>{const m=o.smooth?M[k]:T[i],ml=Math.hypot(m[0],m[1]);return[m[0]/ml*nt,m[1]/ml*nt,nd]};qn(B,F,[P(i,t0,d0),P(i+1,t0,d0),P(i+1,t1,d1),P(i,t1,d1)],[nn(i),nn(i+1),nn(i+1),nn(i)],[q,q,r,r])}}}
export const arc=(c,h,r,n,t0=Math.PI,t1=0)=>{const P=[];for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;P.push([c+Math.cos(t)*r,h+Math.sin(t)*r])}return P};
export const legs=(c,w,y0,sp,n)=>[[c-w,y0],...arc(c,sp,w,n),[c+w,y0]];
export const door=(a,z,y0,y1)=>[[a,y0],[a,y1],[z,y1],[z,y0]];
// wall between a and z, r0 and r1, with a round-headed hole (centre c, half width w, foot y0, springing sp)
export function archWall(B,F,a,z,r0,r1,c,w,y0,sp,n=12,d=0){const p=(s0,s1,h0,h1)=>B.panel(F,s0,s1,h0,h1,d);p(a,c-w,r0,r1);p(c+w,z,r0,r1);p(c-w,c+w,r0,y0);const A=arc(c,sp,w,n);for(let i=0;i<n;i++){const u=A[i],v=A[i+1];B.q(F,[u[0],u[1],d],[v[0],v[1],d],[v[0],r1,d],[u[0],r1,d],[0,0,1])}}
export function hole(B,F,a,z,r0,r1,x0,x1,y0,y1,d=0){B.panel(F,a,x0,r0,r1,d);B.panel(F,x1,z,r0,r1,d);B.panel(F,x0,x1,r0,y0,d);B.panel(F,x0,x1,y1,r1,d)}
// filled half disc (tympanum) at depth d
export function fan(B,F,c,h,r,n,d,ao=.8){const A=arc(c,h,r,n),m=B.fv(F,c,h,d,0,0,1,c,h,ao);let p=null;for(const q of A){const v=B.fv(F,q[0],q[1],d,0,0,1,q[0],q[1],ao*.8);if(p!==null)B.tri(m,p,v);p=v}}
// round shaft with a moulded base and a leafy bell, for clustered colonnettes
export function shaft(B,F,s,d,r,h0,h1,o={}){const q=F.at(s,d),cap=o.cap??r*3.4,C=B.c,y=h1-cap,seg=B.low?5:o.seg||8,a=Math.atan2(F.ny,F.nx),G={F,s,ur:r,a0:a-Math.PI*.62,a1:a+Math.PI*.62};
  if(B.low){B.lathe(q[0],q[1],[[r*1.5,h0],[r,h0+r*1.9],[r,y],[r*1.75,h1-cap*.16]],3,G);B.box(F,s-r*1.85,s+r*1.85,h1-cap*.16,h1,d,d+r*1.85,'fb');return}
  B.lathe(q[0],q[1],[[r*1.65,h0],[r*1.65,h0+r*.9],[r*1.5,h0+r*.95],[r*1.55,h0+r*1.3],[r*1.15,h0+r*1.5],[r*1.25,h0+r*1.85],[r,h0+r*2.1],[r*.94,y-r*.2],[r*1.2,y-r*.15],[r*1.2,y+r*.1],[r*1.0,y+r*.15],[r*1.1,y+cap*.5],[r*1.7,h1-cap*.16]],seg,G);
  B.c=C.map(v=>v*.86);fine(B,()=>{for(const[e,k,z]of[[-.75,.35,.62],[.75,.35,.62],[0,.35,.98],[-.5,.66,.95],[.5,.66,.95]])lump(B,F,s+e*r*1.15,y+cap*k,r*.55,cap*.26,r*.75,d+r*z*.72)});B.c=C;
  B.box(F,s-r*1.85,s+r*1.85,h1-cap*.16,h1,d-r*1.2,d+r*1.85,'flrtb')}
// a run of small blocks under a cornice
export function dentils(B,F,s0,s1,h0,h1,d0,d1,step,k=.55){if(B.low)return;fine(B,()=>{const n=Math.max(1,Math.round((s1-s0)/step)),w=(s1-s0)/n;for(let i=0;i<n;i++){const c=s0+(i+.5)*w;B.box(F,c-w*k/2,c+w*k/2,h0,h1,d0,d1,'flrb',.95)}})}
// egg and dart: an egg in its cup, a dart between
export const eggs=(B,...a)=>B.low||fine(B,()=>eggs_(B,...a));
function eggs_(B,F,s0,s1,h0,h1,d0,d1,step){const n=Math.round((s1-s0)/step),w=(s1-s0)/n,m=(h0+h1)/2;for(let i=0;i<n;i++){const c=s0+(i+.5)*w,r=w*.30,E=[c,m-.01,d1];const R=[[c-r,h1-.01],[c-r*.9,m-.02],[c,h0],[c+r*.9,m-.02],[c+r,h1-.01]];for(let j=0;j<4;j++){const a=R[j],b=R[j+1],x=(a[0]+b[0])/2-c,y=(a[1]+b[1])/2-m;B.q(F,[a[0],a[1],d0],[b[0],b[1],d0],E,E,unit(x,y,r*.9),'f',[.5,.5,1,1])}
    const t=c+w/2;B.q(F,[t-.02,h1,d0+.01],[t+.02,h1,d0+.01],[t+.008,h0+.01,d0+.02],[t-.008,h0+.01,d0+.02],[0,0,1])}}
// scrolled bracket: S-shaped side profile, three ribs on the face
export function console(B,F,c,w,h0,h1,d0,d1){const H=h1-h0,D=d1-d0,P=[[d0,h0],[d0+D*.18,h0+H*.02],[d0+D*.34,h0+H*.14],[d0+D*.32,h0+H*.34],[d0+D*.5,h0+H*.5],[d0+D*.86,h0+H*.58],[d1,h0+H*.72],[d1,h0+H*.9],[d1-D*.05,h1]];
  const rib=(a,b,x)=>{for(let i=0;i<P.length-1;i++){const[p,h]=P[i],[q,g]=P[i+1],l=Math.hypot(q-p,g-h)||1;B.q(F,[a,h,p+x],[b,h,p+x],[b,g,q+x],[a,g,q+x],[0,-(q-p)/l,(g-h)/l],'f',[.8,.8,1,1])}};rib(c-w/2,c+w/2,0);if(!B.low)for(const e of[-.36,0,.36])rib(c+e*w-w*.10,c+e*w+w*.10,.025);
  for(const e of[-1,1]){const m=B.fv(F,c+e*w/2,h1,d0,e,0,0,0,0,.5);let p=null;for(const[q,h]of P){const v=B.fv(F,c+e*w/2,h,q,e,0,0,q,h,.85);if(p!==null)B.tri(m,p,v);p=v}}}
// flat ring (roundel frame, wreath core): profile swept round a full circle
export const ringPath=(c,h,r,n)=>arc(c,h,r,n,Math.PI,-Math.PI);
export function disc(B,F,c,h,r,n,d,ao=.8){const m=B.fv(F,c,h,d,0,0,1,c,h,ao);let p=null;for(const q of ringPath(c,h,r,n)){const v=B.fv(F,q[0],q[1],d,0,0,1,q[0],q[1],ao*.85);if(p!==null)B.tri(m,p,v);p=v}}
// a raised line through points in the wall plane: the drawing of a relief
export function line(B,F,P,w,d,x){const n=P.length,T=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]});for(let i=0;i<n-1;i++){const a=P[i],b=P[i+1],u=T[i],v=T[i+1];for(const e of[-1,1])qn(B,F,[[a[0]+u[0]*w*e,a[1]+u[1]*w*e,d],[b[0]+v[0]*w*e,b[1]+v[1]*w*e,d],[b[0],b[1],d+x],[a[0],a[1],d+x]],[u,v,v,u].map((m,k)=>unit(m[0]*e*(k<2?1.4:.35),m[1]*e*(k<2?1.4:.35),1)),[.7,.7,1,1])}}
// roof sheet through map points
export function slope(B,P,c=LEAD,m=MAT.LEAD){set(B,m,c);const[a,b,d]=P;let nx=(b[1]-a[1])*(d[2]-a[2])-(b[2]-a[2])*(d[1]-a[1]),ny=(b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2]),nz=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);if(nz<0){nx=-nx;ny=-ny;nz=-nz}const l=Math.hypot(nx,ny,nz),k=Math.hypot(nx,ny)||1,tx=-ny/k,ty=nx/k,id=P.map(p=>B.v(p[0],p[1],p[2],nx/l,ny/l,nz/l,p[0]*tx+p[1]*ty,(p[0]*nx+p[1]*ny)/k+p[2],1/2048,1/2048,1));for(let i=1;i<P.length-1;i++)B.tri(id[0],id[i],id[i+1])}
// iron railing along map points; h(x,y) gives its foot. kind 0 = plain spears, 1 = the gallery's florid pattern
export function rail(B,ctx,P,h,ht=1.55,o={}){set(B,MAT.PLAIN,o.c||IRON);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],F=new Frame([a,b],0,0),L=F.L;F.R=null;const A=h(...a),Z=h(...b),y=s=>A+(Z-A)*s/L,bar=(y0,t)=>{for(const[n,x]of[[[0,0,1],.018],[[0,0,-1],-.018]])B.q(F,[0,A+y0,x],[L,Z+y0,x],[L,Z+y0+t,x],[0,A+y0+t,x],n);B.q(F,[0,A+y0+t,-.018],[L,Z+y0+t,-.018],[L,Z+y0+t,.018],[0,A+y0+t,.018],[0,1,0],'t')};
    const top=ht-.2;bar(.12,.035);bar(top,.04);if(o.florid)bar(top-.26,.03);const st=B.low?.5:o.step||.125,n=Math.max(1,Math.round(L/st)),r=B.low?.016:.010;for(let k=1;k<n;k++){const s=L*k/n,g=y(s),e=ht+(k%2?0:.0);B.q(F,[s-r,g,0],[s+r,g,0],[s+r,g+e-.06,0],[s-r,g+e-.06,0],[0,0,1]);B.q(F,[s-r,g,0],[s+r,g,0],[s+r,g+e-.06,0],[s-r,g+e-.06,0],[0,0,-1]);if(!B.low){B.q(F,[s,g,-r],[s,g,r],[s,g+e-.1,r],[s,g+e-.1,-r],[1,0,0],'s');B.q(F,[s,g,-r],[s,g,r],[s,g+e-.1,r],[s,g+e-.1,-r],[-1,0,0],'s');
        for(const z of[1,-1])B.q(F,[s-.006,g+top+.05,0],[s,g+top+.02,0],[s+.028,g+e-.07,0],[s,g+e+.02,0],[0,0,z]),B.q(F,[s+.006,g+top+.05,0],[s,g+top+.02,0],[s-.028,g+e-.07,0],[s,g+e+.02,0],[0,0,z]);
        if(o.florid){const q=g+top-.11,R=.052;for(const z of[1,-1])for(let j=0;j<5;j++){const t=j*1.1,u=(j+1)*1.1,c=(a,r)=>[s+L/n/2+Math.cos(a)*r,q+Math.sin(a)*r,0];B.q(F,c(t,R),c(u,R),c(u,R-.016),c(t,R-.016),[0,0,z])}}}}
    const m=Math.max(1,Math.round(L/(o.post||2.4)));for(let k=i?1:0;k<=m;k++){const p=F.at(L*k/m,0),g=y(L*k/m);if(B.low)B.lathe(p[0],p[1],[[.055,g],[.055,g+ht],[.07,g+ht+.15],[0,g+ht+.3]],4,{ur:.05});else B.lathe(p[0],p[1],[[.05,g],[.05,g+ht-.02],[.075,g+ht],[.075,g+ht+.05],[.03,g+ht+.09],[.07,g+ht+.17],[.05,g+ht+.24],[0,g+ht+.34]],6,{ur:.05})}
    if(!o.ghost)ctx.colliders.push(['w',...a,...b])}}

// giant order: full leaves for the screen, a plain flared bell for the headset
export function giant(B,F,s,d,r,h0,h1,o={}){if(!B.low)return corinthian(B,F,s,d,r,h0,h1,{plain:1,pl:.5,...o});const q=F.at(s,d),c=r*2.3,y=h1-c;B.box(F,s-r*1.36,s+r*1.36,h0,h0+r*.5,d-r*1.36,d+r*1.36,'flrt');B.lathe(q[0],q[1],[[r*1.3,h0+r*.5],[r*1.25,h0+r*.8],[r,h0+r],[r*.99,h0+(y-h0)*.4],[r*.85,y],[r*.95,y+c*.3],[r*1.02,y+c*.55],[r*1.3,h1-c*.12]],9,{F,s,ur:r});B.box(F,s-r*1.35,s+r*1.35,h1-c*.12,h1,d-r*1.35,d+r*1.35,'flrb')}
export function pila(B,F,c,w,h0,h1,x){if(!B.low)return corPilaster(B,F,c,w,h0,h1,x);const k=w*1.12,y=h1-k;B.box(F,c-w*.6,c+w*.6,h0,h0+w*.5,0,x+.1,'flrt');B.box(F,c-w/2,c+w/2,h0+w*.5,y,0,x,'flr');const b=(e,f)=>[[c-e,y,f],[c+e,y,f]];B.q(F,[c-w*.5,y,x],[c+w*.5,y,x],[c+w*.66,h1-k*.12,x+w*.2],[c-w*.66,h1-k*.12,x+w*.2],[0,-.3,.95],'f',[.7,.7,1,1]);for(const e of[-1,1])B.q(F,[c+e*w*.5,y,0],[c+e*w*.5,y,x],[c+e*w*.66,h1-k*.12,x+w*.2],[c+e*w*.66,h1-k*.12,0],[e,-.2,0],'s');B.box(F,c-w*.68,c+w*.68,h1-k*.12,h1,0,x+w*.22,'flrb')}
