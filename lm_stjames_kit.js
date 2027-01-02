// Shared parts for St James's Palace and its neighbours: walls with real openings, sash and mullioned windows, battlements, stacks, roofs.
// Every opening is cut through the wall and lined; levels are metres above sea level.
import{MAT,Frame}from'./builder.js?v=89e9b3a4';
import{glass}from'./facade.js?v=89e9b3a4';
import{arc}from'./gothic.js?v=89e9b3a4';
const PI=Math.PI;
export const WHITE=[238,237,230],IRON=[24,25,27],STONE=[160,145,116],PALE=[146,127,97],GAUGE=[100,58,46],SILL=[190,184,168],LEADC=[104,110,118],GOLD=Object.assign([222,176,70],{mt:.95}),POT=[98,58,47];
export function kit(ctx){
  const B=ctx.B,low=B.low;let seed=11;
  const mt=(m,c)=>{B.m=m;B.c=c;B.flag=0;B.emis=0;B.p2=0},sh=(c,k)=>c.map(v=>Math.min(255,v*k));
  const sel=(p,k='hero')=>B.sel(p[0],p[1],k);
  // a wall run; its face is on the right-hand side of travel. Long runs carry a light map.
  const fr=(a,b,hb=7,ht=18,k0=0,k1=0,lm=1)=>{const F=new Frame([a,b],k0,k1);F.R=null;if(lm&&F.L>1.2&&ht>hb){const R=B.rect(F.L,ht-hb,F.L>20?.9:.6);R.y0=hb;R.pts=F.p;F.R=R}return F};
  const op=(c,w,y0,y1,o={})=>({a:c-w,z:c+w,y0,y1,sp:y1-(o.r||0),...o});
  const curve=(p,n=low?4:p.z-p.a>2?12:6)=>{const c=(p.a+p.z)/2,w=(p.z-p.a)/2,R=p.y1-p.sp;if(p.g)return arc(w,R,n).map(q=>[c+q[0],p.sp+q[1]]);const A=[];for(let i=0;i<=n;i++){const t=PI*(1-i/n);A.push([c+Math.cos(t)*w,p.sp+Math.sin(t)*R])}return A};
  // wall with openings cut out of it; m = material call for the face
  function wall(F,a,z,h0,h1,ops,m,o={}){const d=o.d||0,X=[a,z];for(const p of ops)for(const x of[p.a,p.z])if(x>a+.01&&x<z-.01)X.push(x);X.sort((p,q)=>p-q);m();
    for(let i=0;i<X.length-1;i++){const x0=X[i],x1=X[i+1];if(x1-x0<.004)continue;let y=h0;for(const p of ops.filter(p=>p.a<x0+.005&&p.z>x1-.005).sort((p,q)=>p.y0-q.y0)){if(p.y0>y+.005)B.panel(F,x0,x1,y,p.y0,d);y=Math.max(y,p.y1)}if(h1>y+.005)B.panel(F,x0,x1,y,h1,d)}
    for(const p of ops)if(p.y1>p.sp+.01){const A=curve(p);for(let i=0;i<A.length-1;i++){const s=A[i],t=A[i+1];if(p.y1-Math.min(s[1],t[1])>.002)B.q(F,[s[0],s[1],d],[t[0],t[1],d],[t[0],p.y1,d],[s[0],p.y1,d],[0,0,1])}}
    for(const p of ops)fill(F,p,d)}
  function lining(F,p,d,D,sp=0){const w=[.8,.5,.5,.85],a=p.a,z=p.z,A=a+sp,Z=z-sp;B.q(F,[a,p.y0,d],[A,p.y0,d-D],[A,p.sp,d-D],[a,p.sp,d],[1,0,0],'s',w);B.q(F,[z,p.y0,d],[Z,p.y0,d-D],[Z,p.sp,d-D],[z,p.sp,d],[-1,0,0],'s',w);B.q(F,[a,p.y0,d],[z,p.y0,d],[Z,p.y0,d-D],[A,p.y0,d-D],[0,1,0],'t',[1,1,.6,.6]);
    const C=p.y1<=p.sp+.01?[[a,p.y1],[z,p.y1]]:curve(p),c=(a+z)/2,k=1-sp/((z-a)/2);for(let i=0;i<C.length-1;i++){const s=C[i],t=C[i+1],nx=-(t[1]-s[1]),ny=t[0]-s[0],l=Math.hypot(nx,ny)||1,S=[c+(s[0]-c)*k,s[1]-sp*(C.length>2?(s[1]-p.sp)/(p.y1-p.sp):0),d-D],T=[c+(t[0]-c)*k,t[1]-sp*(C.length>2?(t[1]-p.sp)/(p.y1-p.sp):0),d-D];B.q(F,[...s,d],[...t,d],T,S,[-nx/l,-ny/l,0],'t',[.72,.72,.4,.4])}}
  function back(F,p,d,ao=.75){if(p.sp>p.y0)B.panel(F,p.a,p.z,p.y0,p.sp,d,[ao,ao,ao*.8,ao*.8]);if(p.y1>p.sp+.01){const A=curve(p);for(let i=0;i<A.length-1;i++){const s=A[i],t=A[i+1];B.q(F,[s[0],p.sp,d],[t[0],p.sp,d],[...t,d],[...s,d],[0,0,1],'f',[ao*.8,ao*.8,ao*.6,ao*.6])}}}
  // pointed glass follows the curve of its opening
  function pane(F,p,d,type,frame){seed=(seed*7+31)&255;if(!p.g||p.y1<=p.sp+.01){glass(B,F,p.a,p.z,p.y0,p.y1,d,type,seed,frame,p.y1>p.sp+.01?{arch:p.y1-p.sp}:{});return}
    const S=[B.M,B.m,B.c,B.emis,B.p2,B.flag],w=p.z-p.a,h=p.y1-p.y0;B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.min(255,Math.round(w*12));B.emis=Math.min(255,Math.round(h*12));B.p2=seed;B.flag=type;B.c=frame;const V=(x,y)=>B.fv(F,x,y,d,0,0,1,(x-p.a)/w,(y-p.y0)/h,.78),z=V((p.a+p.z)/2,(p.y0+p.sp)/2),I=[[p.a,p.y0],[p.z,p.y0],...curve(p).reverse()].map(q=>V(...q));for(let i=0;i<I.length;i++)B.tri(z,I[i],I[(i+1)%I.length]);[B.M,B.m,B.c,B.emis,B.p2,B.flag]=S}
  function fill(F,p,d){const c=(p.a+p.z)/2,w=(p.z-p.a)/2,m=B.m,c0=B.c,k=p.k||'sash',D=p.D??(k==='sash'?.1:k==='blind'?.14:.3);
    if(p.lin){const q=low?1:Math.max(5,Math.round(w*2/.17)|1),H=p.lh??.36,u=p.lu??.2;for(let i=0;i<q;i++){const f=i/q*2-1,g=(i+1)/q*2-1;mt(MAT.PLAIN,sh(p.lin,i===q>>1&&!low?1.04:i&1?.92:1));B.q(F,[c+f*w,p.y1-.005,d+.012],[c+g*w,p.y1-.005,d+.012],[c+g*(w+u),p.y1+H,d+.012],[c+f*(w+u),p.y1+H,d+.012],[0,0,1])}}
    if(p.lc){mt(...p.lc)}else{B.m=m;B.c=c0}
    if(k==='none')return;if(D>0)lining(F,p,d,D,p.spl||0);
    if(k==='sash'){pane(F,p,d-D,p.t??0,p.f||WHITE);if(!low&&p.box!==0){mt(MAT.PLAIN,p.f||WHITE);const e=p.bw??.085,x=d-D+.05,y=p.y1;if(p.y1<=p.sp+.01){B.box(F,p.a,p.a+e,p.y0,y,d-D,x,'fr');B.box(F,p.z-e,p.z,p.y0,y,d-D,x,'fl');B.box(F,p.a+e,p.z-e,y-e,y,d-D,x,'fb');B.box(F,p.a+e,p.z-e,p.y0,p.y0+e*1.1,d-D,x,'ft')}else for(const s of[p.a,p.z-e])B.box(F,s,s+e,p.y0,p.sp,d-D,x,'flr')}}
    else if(k==='blind'){if(p.bc)mt(...p.bc);else B.c=sh(c0,.95);back(F,p,d-D)}
    else if(k==='dark'){mt(MAT.PLAIN,[20,20,22]);back(F,p,d-D,.5)}
    else if(k==='door'){mt(MAT.PLAIN,p.dc||[22,23,25]);back(F,p,d-D,.8);if(!low){const n=p.leaf||1,W=w*2/n;for(let j=0;j<n;j++)for(const[y0,y1]of p.pan||[[.08,.38],[.42,.62],[.66,.94]])for(const e of[0,1]){const a=p.a+j*W+W*(.1+.44*e);B.box(F,a,a+W*.36,p.y0+(p.y1-p.y0)*y0,p.y0+(p.y1-p.y0)*y1,d-D,d-D+.025,'flrtb')}}}
    else if(k==='open'){}
    if(p.sill!==0){mt(MAT.STUCCO,p.sc||SILL);const q=p.so??.09;B.box(F,p.a-q,p.z+q,p.y0-.13,p.y0,Math.max(-.1,-D)+d,d+.08,low?'ft':'flrtb')}
    if(p.bars){mt(MAT.PLAIN,IRON);const n=Math.round(w*2/.14),x=d+.02;for(let i=0;i<=n;i++){const s=p.a+.02+(w*2-.04)*i/n;B.box(F,s-.012,s+.012,p.y0,p.y1,x-.02,x,low?'f':'flr')}for(const y of[p.y0+.25,p.y1-.25])B.box(F,p.a,p.z,y-.015,y+.015,x-.02,x+.005,'ft')}
    if(p.red)flowers(F,p.a,p.z,p.y0,d);
    B.m=m;B.c=c0}
  function flowers(F,a,z,y,d){mt(MAT.PLAIN,[40,38,34]);B.box(F,a-.05,z+.05,y-.02,y+.14,d,d+.24,'flrtb');if(low)return;let k=seed;for(let s=a;s<z;s+=.16){k=(k*29+17)%97;mt(MAT.GRASS,k%3?[52,82,40]:[168,44,76]);B.box(F,s-.04,s+.13,y+.1,y+.26+(k%5)*.025,d+.02,d+.3-(k%4)*.03,'flrt')}}
  // stone frame round a window, its edge toothed into the brick; label = raised moulding over the top
  function frame(F,p,l,r,b,t,o={}){const d=o.d||0,x=o.x??.03,c=o.c||STONE;mt(MAT.ASHLAR,c);B.box(F,p.a-l,p.z+r,p.y1,p.y1+t,d-.02,d+x,'flrtb');B.box(F,p.a-l,p.z+r,p.y0-b,p.y0,d-.02,d+x+(o.sx??.05),'flrtb');
    const n=Math.max(2,Math.round((p.y1-p.y0)/.34)),h=(p.y1-p.y0)/n;for(const e of[-1,1]){const w=e<0?l:r,s=e<0?p.a:p.z;if(w<.01)continue;if(low||o.plain){B.box(F,e<0?s-w:s,e<0?s:s+w,p.y0,p.y1,d-.02,d+x,'flr');continue}for(let i=0;i<n;i++){const k=(i&1?o.tooth??.16:0)+w;mt(MAT.ASHLAR,sh(c,1-.05*((i*7+n)%3)));B.box(F,e<0?s-k:s,e<0?s:s+k,p.y0+i*h,p.y0+(i+1)*h-.01,d-.02,d+x,'flrtb')}}
    mt(MAT.ASHLAR,c);if(o.label){const y=p.y1+t,q=o.label;B.mould(F,p.a-l-.06,p.z+r+.06,[[d+x,y-.02],[d+x+.05,y],[d+x+.13,y+.07],[d+x+.13,y+.11],[d,y+.2]]);if(q>.05)for(const s of[p.a-l-.06,p.z+r-.06])B.box(F,s,s+.12,y-q,y+.02,d,d+x+.09,'flrb')}}
  // a stone screen of lights filling an opening: xs = [[a,z]..] lights, ys = [[y0,y1]..] tiers
  function lights(F,p,xs,ys,o={}){const d=(o.d||0)-(o.D??.16),c=o.c||STONE,G=o.G??.1,ops=[];for(const[y0,y1]of ys)for(const[a,z]of xs)ops.push({a,z,y0,y1,sp:y1-(o.r??Math.min(.24,(z-a)*.55)),g:o.g?1:0,k:'sash',t:o.t??1,f:o.f||WHITE,D:G,sill:0,box:0,bw:.04});
    wall(F,p.a,p.z,p.y0,p.y1,ops,()=>mt(o.m??MAT.ASHLAR,c),{d})}
  const split=(a,z,n,m=.09,e=0)=>{const w=(z-a-2*e-(n-1)*m)/n;return[...Array(n)].map((_,i)=>[a+e+i*(w+m),a+e+i*(w+m)+w])};
  // ---------------------------------------------------------------- tops of walls
  const string=(F,a,z,y,x=.14,h=.24,d=0,o={})=>B.mould(F,a,z,low?[[d,y],[d+x,y+h*.5],[d,y+h]]:[[d,y],[d+x*.45,y+h*.1],[d+x,y+h*.45],[d+x,y+h*.62],[d+x*.3,y+h*.95],[d,y+h]],o);
  // battlements: y string, yc floor of the gaps, yt top of the merlons; gaps = list of [a,z] or a pitch
  function battle(F,y,yc,yt,br,o={}){const d=o.d||0,T=o.T??.42,a=o.a??0,z=o.z??F.L,x=o.ov??.07,cp=o.cp||[190,186,174];let G=o.gaps;if(!G){const n=Math.max(1,Math.round((z-a)/(o.p??1.83))),p=(z-a)/n,g=o.g??.4;G=[];for(let i=0;i<n;i++)G.push([a+(i+.5)*p-g/2,a+(i+.5)*p+g/2])}
    br();B.panel(F,a,z,y,yc,d);if(!low||o.inner)B.q(F,[a,o.yi??yc-.9,d-T],[z,o.yi??yc-.9,d-T],[z,yc,d-T],[a,yc,d-T],[0,0,-1]);
    const E=[a,...G.flat(),z];for(let i=0;i<E.length;i+=2){const s=E[i],t=E[i+1];if(t-s<.02)continue;br();if(low){B.panel(F,s,t,yc,yt-.07,d);B.q(F,[s,yc,d-T],[t,yc,d-T],[t,yt-.07,d-T],[s,yt-.07,d-T],[0,0,-1]);mt(MAT.ASHLAR,cp);B.q(F,[s,yt-.07,d+x],[t,yt-.07,d+x],[t,yt-.02,d-T],[s,yt-.02,d-T],[0,1,.1],'t');continue}B.box(F,s,t,yc,yt-.13,d-T,d,(i?'l':'')+(i<E.length-2?'r':'')+'f');B.q(F,[s,yc,d-T],[t,yc,d-T],[t,yt-.13,d-T],[s,yt-.13,d-T],[0,0,-1]);mt(MAT.ASHLAR,cp);const e0=i?x*.8:0,e1=i<E.length-2?x*.8:0;
      B.q(F,[s-e0,yt-.13,d+x],[t+e1,yt-.13,d+x],[t+e1,yt-.07,d+x],[s-e0,yt-.07,d+x],[0,0,1]);B.q(F,[s-e0,yt-.07,d+x],[t+e1,yt-.07,d+x],[t+e1,yt,d-T*.5],[s-e0,yt,d-T*.5],[0,.96,.28],'t');B.q(F,[s-e0,yt-.07,d-T-x],[t+e1,yt-.07,d-T-x],[t+e1,yt,d-T*.5],[s-e0,yt,d-T*.5],[0,.96,-.28],'t');if(!low){if(i)B.q(F,[s-e0,yt-.13,d-T],[s-e0,yt-.13,d+x],[s-e0,yt,d+x],[s-e0,yt,d-T],[-1,0,0],'s');if(i<E.length-2)B.q(F,[t+e1,yt-.13,d-T],[t+e1,yt-.13,d+x],[t+e1,yt,d+x],[t+e1,yt,d-T],[1,0,0],'s')}}
    mt(MAT.ASHLAR,cp);for(const[s,t]of G){B.q(F,[s,yc+.02,d+x],[t,yc+.02,d+x],[t,yc+.07,d-T],[s,yc+.07,d-T],[0,1,.1],'t');if(!low)B.q(F,[s,yc-.06,d+x],[t,yc-.06,d+x],[t,yc+.02,d+x],[s,yc+.02,d+x],[0,0,1])}}
  // closed four-sided box in plan: p centre, a angle of its long side, L x W
  const box4=(p,a,L,W,hb,ht,fn,k=0)=>{const c=Math.cos(a),s=Math.sin(a),Q=[[L/2,-W/2],[L/2,W/2],[-L/2,W/2],[-L/2,-W/2]].map(([u,v])=>[p[0]+u*c-v*s,p[1]+u*s+v*c]);const P=Q;for(let i=0;i<4;i++)fn(fr(P[i],P[(i+1)%4],hb,ht,k,k,0),i);return Q};
  const cap=(Q,h,c,m=MAT.PLAIN)=>{mt(m,c);B.poly(Q,[],h,1,ctx.triF)};
  const grow=(Q,e)=>{const c=[(Q[0][0]+Q[2][0])/2,(Q[0][1]+Q[2][1])/2];const u=[Q[0][0]-Q[3][0],Q[0][1]-Q[3][1]],v=[Q[1][0]-Q[0][0],Q[1][1]-Q[0][1]],U=Math.hypot(...u),V=Math.hypot(...v);return[[1,-1],[1,1],[-1,1],[-1,-1]].map(([a,b])=>[c[0]+u[0]/U*a*(U/2+e)+v[0]/V*b*(V/2+e),c[1]+u[1]/U*a*(U/2+e)+v[1]/V*b*(V/2+e)])};
  function pot(x,y,h,H,a){mt(MAT.PLAIN,POT);const n=low?4:8;B.lathe(x,y,low?[[.14,h],[.11,h+H]]:[[.16,h],[.17,h+.08],[.145,h+.14],[.13,h+H-.1],[.15,h+H-.08],[.14,h+H],[.05,h+H+.01]],n);if(low)return;mt(MAT.PLAIN,[26,20,18]);const c=Math.cos(a),s=Math.sin(a);for(const e of[-1,1]){const F=new Frame([[x+c*.055*e-s*-.138*e,y+s*.055*e+c*-.138*e],[x-c*.055*e-s*-.138*e,y-s*.055*e+c*-.138*e]],0,0);F.R=null;B.panel(F,0,F.L,h+H*.35,h+H*.85,.004)}}
  // chimney stack with oversailing courses and a row of pots
  function stack(p,a,L,W,h0,h1,n,c,o={}){sel(p);const bk=B.bake;B.bake=true;const Q=box4(p,a,L,W,h0,h1,F=>{mt(MAT.BRICK,c);B.panel(F,0,F.L,h0,h1-.02);if(o.ribs&&F.L>1.4&&!low){const m=Math.round(F.L/.62);for(let i=0;i<m;i++){const s=(i+.5)*F.L/m;B.box(F,s-.17,s+.17,h0,h1-.5,0,.07,'flrt')}}});B.bake=bk;
    for(const[e,y,t,q]of low?[[.08,h1-.34,.34,1]]:[[.045,h1-.52,.1,1],[.06,h1-.3,.09,.9],[.11,h1-.21,.21,1]]){const G=grow(Q,e),P=G;for(let i=0;i<4;i++){const F=fr(P[i],P[(i+1)%4],0,0,0,0,0);mt(MAT.BRICK,sh(c,q*.94));B.panel(F,0,F.L,y,y+t);B.q(F,[0,y,0],[F.L,y,0],[F.L,y,-e],[0,y,-e],[0,-1,0],'t',[.5,.5,.4,.4]);B.q(F,[0,y+t,0],[F.L,y+t,0],[F.L,y+t,-e],[0,y+t,-e],[0,1,0],'t')}}
    cap(grow(Q,low?.08:.11),h1,[128,118,104],MAT.STUCCO);const co=Math.cos(a),s=Math.sin(a),st=n>1?Math.min(.52,(L-.42)/(n-1)):0;for(let i=0;i<n;i++){const t=(i-(n-1)/2)*st;pot(p[0]+co*t,p[1]+s*t,h1,o.ph??.82,a)}}
  // pitched roof over a rectangle given by its four corners in order; hip = inset of the ridge ends
  function roof(Q,h0,h1,c,o={}){const m=o.m??MAT.SLATE,l=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);if(l(Q[0],Q[1])<l(Q[1],Q[2]))Q=[Q[1],Q[2],Q[3],Q[0]];const[a,b,c1,d]=Q,L=l(a,b),W=l(b,c1),hp=Math.min(o.hip??W/2,L/2-.01),md=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],mid0=md(a,d),mid1=md(b,c1),e=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],r0=e(mid0,mid1,hp/L),r1=e(mid0,mid1,1-hp/L);mt(m,c);
    const face=pts=>{const A=pts[0],E=pts[1],C=pts[2],u=[E[0]-A[0],E[1]-A[1],E[2]-A[2]],v=[C[0]-A[0],C[1]-A[1],C[2]-A[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],k=Math.hypot(...n)||1;if(n[2]<0)k=-k;n=n.map(q=>q/k);const U=Math.hypot(u[0],u[1])||1,X=[u[0]/U,u[1]/U];const I=pts.map(p=>{const s=(p[0]-A[0])*X[0]+(p[1]-A[1])*X[1],w=Math.abs(-(p[0]-A[0])*X[1]+(p[1]-A[1])*X[0]);return B.v(p[0],p[1],p[2],n[0],n[1],n[2],s,Math.hypot(w,p[2]-A[2]),1/2048,1/2048,1)});const tr=(i,j,k)=>{B.tri(I[i],I[j],I[k])};tr(0,1,2);if(pts.length>3)tr(0,2,3)};
    const P=(p,h)=>[p[0],p[1],h];face([P(a,h0),P(b,h0),P(r1,h1),P(r0,h1)]);face([P(c1,h0),P(d,h0),P(r0,h1),P(r1,h1)]);face([P(b,h0),P(c1,h0),P(r1,h1)]);face([P(d,h0),P(a,h0),P(r0,h1)]);return[r0,r1]}
  // iron railing between two points, spear tops
  function rail(a,b,h0,H,o={}){sel(a);const F=fr(a,b,0,0,0,0,0),p=low?.3:o.p??.15,n=Math.max(2,Math.round(F.L/p));mt(MAT.PLAIN,IRON);for(const y of[h0+.12,h0+H-.16])B.box(F,0,F.L,y,y+.045,-.02,.02,'ftb'+(low?'':''));B.q(F,[0,h0+H-.16,-.02],[F.L,h0+H-.16,-.02],[F.L,h0+H-.115,-.02],[0,h0+H-.115,-.02],[0,0,-1]);for(let i=0;i<=n;i++){const s=F.L*i/n,w=low?.02:.012,big=!low&&o.std&&i%o.std===0?.028:w;if(low){B.q(F,[s-w,h0,0],[s+w,h0,0],[s+w,h0+H,0],[s-w,h0+H,0],[0,0,1]);B.q(F,[s-w,h0,0],[s+w,h0,0],[s+w,h0+H,0],[s-w,h0+H,0],[0,0,-1])}else{for(const[x0,x1,nn]of[[-big,0,[-.7,0,.7]],[0,big,[.7,0,.7]]])B.q(F,[s+x0,h0,x0<0?0:big],[s+x1,h0,x0<0?big:0],[s+x1,h0+H-.06,x0<0?big:0],[s+x0,h0+H-.06,x0<0?0:big],nn);B.q(F,[s-big,h0,-.001],[s+big,h0,-.001],[s+big,h0+H-.06,-.001],[s-big,h0+H-.06,-.001],[0,0,-1]);for(const nz of[1,-1]){const V=(x,y)=>B.fv(F,s+x,y,nz*.004,0,0,nz,x,y,1);const A=V(-big*1.9,h0+H-.06),C=V(big*1.9,h0+H-.06),T=V(0,h0+H+.09),Q=V(0,h0+H-.12);B.tri(A,C,T);B.tri(A,Q,C)}}}
    if(o.col!==0)ctx.colliders.push(['w',a[0],a[1],b[0],b[1]])}
  const pipe=(F,s,y0,y1,d=0,c=IRON)=>{mt(MAT.PLAIN,c);B.box(F,s-.055,s+.055,y0,y1,d,d+.12,'flr');if(!low){B.box(F,s-.16,s+.16,y1-.02,y1+.24,d,d+.24,'flrtb');for(let y=y0+1.6;y<y1-1;y+=1.85)B.box(F,s-.1,s+.1,y,y+.1,d,d+.135,'flrtb')}};
  // light versions of the Corinthian order for the headset
  const colLow=(F,s,d,r,h0,h1,pl=r*.3)=>{const q=F.at(s,d),c=r*2.35,t=r*.78;B.lathe(q[0],q[1],[[r*1.34,h0],[r*1.34,h0+r*.3],[r*1.02,h0+r*.7],[r*.95,h0+(h1-h0)*.5],[t,h1-c]],10,{F,s,ur:r});B.box(F,s-r*1.42,s+r*1.42,h0-pl,h0,d-r*1.42,d+r*1.42,'flrt');const C=B.c;B.c=sh(C,.72);B.lathe(q[0],q[1],[[t*1.12,h1-c],[t*1.5,h1-c*.62],[t*1.15,h1-c*.58],[t*1.62,h1-c*.3],[t*1.25,h1-c*.26],[t*1.95,h1-c*.13]],8,{F,s,ur:r});B.c=C;B.box(F,s-t*1.75,s+t*1.75,h1-c*.13,h1,d-t*1.75,d+t*1.75,'flrb')};
  const pilLow=(F,c,w,h0,h1,x)=>{const k=w*1.12,y=h1-k;B.box(F,c-w/2-.08,c+w/2+.08,h0,h0+w*.4,0,x+.08,'flrt');B.box(F,c-w/2,c+w/2,h0+w*.4,y,0,x,'flr');const C=B.c;B.c=sh(C,.78);B.mould(F,c-w/2,c+w/2,[[x,y],[x+w*.2,y+k*.36],[x+.03,y+k*.42],[x+w*.24,y+k*.7],[x+.05,y+k*.75],[x+w*.2,y+k*.87]],{m0:.6,m1:.6});B.c=C;B.box(F,c-w*.66,c+w*.66,y+k*.87,h1,0,x+w*.13,'flrb')};
  return{colLow,pilLow,B,low,mt,sh,sel,fr,op,curve,wall,lining,back,pane,fill,frame,lights,split,string,battle,box4,cap,grow,pot,stack,roof,rail,pipe,flowers}}
