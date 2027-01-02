// see scanned.js
import{MAT,Frame,rng}from'./builder.js?v=3c857997';
import{sign,glass}from'./facade.js?v=3c857997';
import{lump,corinthian}from'./orders.js?v=3c857997';
const PI=Math.PI,P0=MAT.PLAIN;
// A piece's own axes: u to the viewer's right as they face it, v towards the viewer, h up; hd is the compass heading it faces.
export const site=(ctx,x,y,hd,kind='hi')=>{const B=ctx.B,a=hd*PI/180,f=[Math.sin(a),Math.cos(a)],t=[-f[1],f[0]],P=(u,v)=>[x+u*t[0]+v*f[0],y+u*t[1]+v*f[1]],
  F=(u0,v0,u1,v1,k=0)=>{const q=new Frame([P(u0,v0),P(u1,v1)],k,k);q.R=null;return q},
  set=(m,c,fl=0,e=0)=>{B.m=m;B.c=c;B.flag=fl;B.emis=e},
  // the four sides of a block, front first, then the viewer's right, the back, the left; mouldings run round them mitred
  R=(w,d,u=0,v=0)=>[F(u-w,v+d,u+w,v+d,1),F(u+w,v+d,u+w,v-d,1),F(u+w,v-d,u-w,v-d,1),F(u-w,v-d,u-w,v+d,1)],
  // n equal sides round a point, r to the middle of a side, the first one facing front (k0 turns it, in sides)
  N=(n,r,u=0,v=0,k0=0)=>{const k=Math.tan(PI/n),p=i=>{const b=(i+k0-.5)*2*PI/n;return[u+Math.sin(b)*r/Math.cos(PI/n),v+Math.cos(b)*r/Math.cos(PI/n)]};return[...Array(n)].map((_,i)=>{const a=p(i),b=p(i+1);return F(...a,...b,k)})},
  round=(S,pr)=>{for(const q of S)B.mould(q,0,q.L,pr)},
  top=(S,h,d=0,up=1)=>B.poly(S.map(q=>{const c=q.at(0,d),k=q.k0;return[c[0]-q.tx*k*d,c[1]-q.ty*k*d]}),[],h,up,ctx.triF),
  // a block: sides and top
  block=(w,d,h0,h1,u=0,v=0)=>{const S=R(w,d,u,v);for(const q of S)B.panel(q,0,q.L,h0,h1);top(S,h1)},
  lathe=(u,v,pr,n=16,o)=>B.lathe(...P(u,v),pr,n,o),
  // a level disc: water when wet
  disc=(u,v,r,h,n=24)=>B.poly([...Array(n)].map((_,i)=>P(u+Math.cos(i*2*PI/n)*r,v+Math.sin(i*2*PI/n)*r)),[],h,1,ctx.triF),
  // any sheet given by rows of points [u,v,h]; facing is worked out from the sheet itself, side=-1 turns it over
  sheet=(rows,side=1,ao=1)=>{const n=rows.length,m=rows[0].length,at=(i,j)=>rows[Math.max(0,Math.min(n-1,i))][Math.max(0,Math.min(m-1,j))],id=rows.map((r,i)=>r.map((p,j)=>{const a=at(i,j-1),b=at(i,j+1),c=at(i-1,j),d=at(i+1,j),U=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],V=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];let q=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]];const l=(Math.hypot(...q)||1)*side;q=q.map(k=>k/l);const w=P(p[0],p[1]);return B.v(w[0],w[1],p[2],q[0]*t[0]+q[1]*f[0],q[0]*t[1]+q[1]*f[1],q[2],p[3]??p[0]+p[1],p[4]??p[2],1/2048,1/2048,typeof ao==='function'?ao(p):ao)}));
    for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++){B.tri(id[i][j],id[i][j+1],id[i+1][j+1]);B.tri(id[i][j],id[i+1][j+1],id[i+1][j])}},
  // flat sides following a curved profile [[r,h],...] smoothly (r to the middle of a side)
  drum=(n,pr,k0=0,ao=1,uu=0,vv=0)=>{for(let i=0;i<n;i++){const a=(i+k0)*2*PI/n,k=Math.tan(PI/n),w=(r,e)=>[uu+Math.sin(a)*r+Math.cos(a)*r*k*e,vv+Math.cos(a)*r-Math.sin(a)*r*k*e];sheet(pr.map(([r,h])=>[-1,1].map(e=>[...w(r,e),h,r*k*e,h])),-1,ao)}},
  // a round bar between two points
  rod=(a,b,r=.02,n=6)=>{const d=[0,1,2].map(i=>b[i]-a[i]),l=Math.hypot(...d);for(let i=0;i<3;i++)d[i]/=l;const w=Math.abs(d[2])>.9?[1,0,0]:[0,0,1];let e=[d[1]*w[2]-d[2]*w[1],d[2]*w[0]-d[0]*w[2],d[0]*w[1]-d[1]*w[0]];const m=Math.hypot(...e);e=e.map(k=>k/m);const g=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]],
      id=[a,b].map(p=>[...Array(n+1)].map((_,i)=>{const c=Math.cos(i*2*PI/n),s=Math.sin(i*2*PI/n),q=[0,1,2].map(k=>e[k]*c+g[k]*s),W=P(p[0]+q[0]*r,p[1]+q[1]*r);return B.v(W[0],W[1],p[2]+q[2]*r,q[0]*t[0]+q[1]*f[0],q[0]*t[1]+q[1]*f[1],q[2],i*.05,p[2],1/2048,1/2048)}));for(let i=0;i<n;i++){B.tri(id[0][i],id[0][i+1],id[1][i+1]);B.tri(id[0][i],id[1][i+1],id[1][i])}},
  // a run of walls round any outline (front first, then to the viewer's right): mouldings mitre at every corner, in or out
  ring=L=>{const n=L.length,Q=L.map((p,i)=>F(...p,...L[(i+1)%n]));for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],c=L[(i+2)%n],d=[b[0]-a[0],b[1]-a[1]],e=[c[0]-b[0],c[1]-b[1]],k=Math.tan(-Math.atan2(d[0]*e[1]-d[1]*e[0],d[0]*e[0]+d[1]*e[1])/2);Q[i].k1=k;Q[(i+1)%n].k0=k}return Q},
  // the same quarter repeated round the four sides; and the flat top of such a ring, brought in by d
  four=q=>[0,1,2,3].flatMap(k=>q.map(([a,b])=>{for(let i=0;i<k;i++)[a,b]=[b,-a];return[a,b]})),lid=(S,h,d=0,up=1)=>B.poly(S.map(q=>{const c=q.at(0,d),k=-q.k0;return[c[0]+q.tx*k*d,c[1]+q.ty*k*d]}),[],h,up,ctx.triF),
  wall=(u0,v0,u1,v1)=>ctx.colliders.push(['w',...P(u0,v0),...P(u1,v1)]),fence=(w,d,u=0,v=0)=>{wall(u-w,v-d,u+w,v-d);wall(u+w,v-d,u+w,v+d);wall(u+w,v+d,u-w,v+d);wall(u-w,v+d,u-w,v-d)};
  B.sel(x,y,kind);return{B,P,F,R,N,set,round,top,block,lathe,disc,sheet,drum,rod,wall,fence,ring,four,lid}};
const water=(S,c=[52,66,62])=>S.set(P0,c,8);

// ---- The K2 telephone kiosk (Giles Gilbert Scott, 1924), measured from the two scans: 1.02 m square, 2.72 m to the crown of its dome.
export function k2(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,set,R,round,top}=S,LOW=B.low,RED=[150,13,17],E=ctx.txt('TELEPHONE','serif'),dn=LOW?8:14,dome={n:dn,p:[...Array(dn+1)].map((_,i)=>{const k=i/dn*2-1;return k*.45+.55*Math.sin(k*PI/2)}),e:k=>.35*Math.sqrt(Math.max(0,1-k*k))+.65*(1-k*k)};
  set(P0,[34,32,32]);round(R(.505,.505),[[0,g-.12],[0,g+.055],[-.012,g+.065],[-.03,g+.065]]);
  const A=R(.49,.49);set(P0,RED);
  for(const F of A){const L=F.L,m=L/2,w=.362,d=.268;
    // solid metal behind every joint, so no daylight shows between the castings
    B.panel(F,.07,L-.07,g+1.975,g+2.48,-.056);B.panel(F,.07,L-.07,g,g+.425,-.056);B.panel(F,.07,m-d+.004,g+.42,g+1.98,-.056);B.panel(F,m+d-.004,L-.07,g+.42,g+1.98,-.056);
    // corner piers, their reeded inner edge, then the door set back between them
    for(const s of[0,1]){const a=s?m+w:0,b=s?L:m-w;B.panel(F,a,b,g+.06,g+2.09,0);
      if(!LOW){const q=s?m+w:m-w,k=s?-1:1;for(let i=0;i<3;i++)B.box(F,Math.min(q,q+k*.012)+k*i*.014,Math.max(q,q+k*.012)+k*i*.014,g+.06,g+2.09-i*.014,-.05,-.008-i*.012,'flr')}else B.box(F,s?m+w-.03:m-w,s?m+w:m-w+.03,g+.06,g+2.09,-.05,-.02,'flr')}
    B.box(F,m-w,m+w,g+2.045,g+2.095,-.05,-.004,'fb');
    // door: stiles, rails, sunk panel
    const D=-.045;B.panel(F,m-w,m-d,g+.06,g+2.05,D);B.panel(F,m+d,m+w,g+.06,g+2.05,D);B.panel(F,m-d,m+d,g+.06,g+.42,D);B.panel(F,m-d,m+d,g+1.98,g+2.05,D);
    if(!LOW){for(const[h0,h1,s0,s1]of[[.165,.185,-.26,.26],[.33,.35,-.26,.26]])B.box(F,m+s0,m+s1,g+h0,g+h1,D,D+.012,'flrtb');for(const s of[-.26,.24])B.box(F,m+s,m+s+.02,g+.185,g+.33,D,D+.012,'flr')}
    // eighteen panes: a dark sheet of glass behind cast bars
    const f=B.flag;set(P0,[70,82,84],13);B.panel(F,m-d,m+d,g+.42,g+1.98,D-.03);B.flag=0;set(P0,RED);
    const bar=.0105,bx=LOW?'f':'flrtb';for(let i=0;i<=3;i++){const s=m-d+2*d*i/3;B.box(F,s-(i&&i<3?bar:.012),s+(i&&i<3?bar:.012),g+.42,g+1.98,D-.03,D+(i&&i<3?-.004:.008),bx)}
    for(let i=0;i<=6;i++){const h=g+.42+1.56*i/6;B.box(F,m-d,m+d,h-(i&&i<6?bar:.012),h+(i&&i<6?bar:.012),D-.03,D+(i&&i<6?-.002:.01),bx)}
    if(!LOW&&F===A[0]){B.c=[150,146,132];B.box(F,m+d+.028,m+d+.05,g+1.16,g+1.36,D+.02,D+.04,'flrtb');B.c=RED}
    // the frieze and its opal sign
    const h0=g+2.235,h1=g+2.345;B.panel(F,.02,L-.02,g+2.19,h0,-.02);B.panel(F,.02,L-.02,h1,g+2.375,-.02);B.panel(F,.02,m-.352,h0,h1,-.02);B.panel(F,m+.352,L-.02,h0,h1,-.02);
    B.c=[226,232,226];B.emis=60;B.panel(F,m-.352,m+.352,h0,h1,-.026);B.emis=0;sign(B,F,m-.33,m+.33,h0+.012,h1-.012,-.024,E,[26,28,30]);B.c=RED;if(!LOW){B.box(F,m-.364,m+.364,h0-.012,h0,-.03,-.01,'ftlr');B.box(F,m-.364,m+.364,h1,h1+.012,-.03,-.01,'fblr');for(const q of[m-.364,m+.352])B.box(F,q,q+.012,h0,h1,-.03,-.01,'flr')}
    // a segmental pediment under the dome: its field, raised rim and the crown
    const pr=dome.p,o=i=>L/2+pr[i]*.505,ar=i=>g+2.475+.18*dome.e(pr[i]);
    for(let i=0;i<dome.n;i++){const sa=o(i),sb=o(i+1),ha=ar(i),hb=ar(i+1),c=.014;B.q(F,[Math.max(0,sa),g+2.42,-c],[Math.min(L,sb),g+2.42,-c],[Math.min(L,sb),hb-.02,-c],[Math.max(0,sa),ha-.02,-c],[0,0,1]);
      B.q(F,[sa,ha-.032,.015],[sb,hb-.032,.015],[sb,hb,.015],[sa,ha,.015],[0,0,1]);B.q(F,[sa,ha-.032,-c],[sb,hb-.032,-c],[sb,hb-.032,.015],[sa,ha-.032,.015],[0,-1,0],'t',[.45,.45,.8,.8])}
    if(!LOW){B.c=[204,182,128];const e=-.014,l=(s,h,r,k=r)=>lump(B,F,m+s*1.5,g+h,r*1.45,k*1.15,.012,e);B.box(F,m-.084,m+.084,g+2.462,g+2.478,e,e+.012,'flrtb');for(let i=-2;i<=2;i++)l(i*.025,2.497,.008,i%2?.011:.016);
      for(const k of[-1,1]){l(k*.058,2.508,.009,.016);l(k*.054,2.536,.012,.013);l(k*.036,2.553,.014,.009);l(k*.015,2.547,.012,.009)}l(0,2.532,.006,.016);l(0,2.563,.008);B.box(F,m-.003,m+.003,g+2.57,g+2.592,e,e+.008,'flrt');B.box(F,m-.01,m+.01,g+2.579,g+2.585,e,e+.008,'flrtb');B.c=RED}}
  // horizontal mouldings right round
  round(A,LOW?[[0,g+2.09],[.02,g+2.13],[.02,g+2.19],[-.02,g+2.2]]:[[0,g+2.09],[.005,g+2.095],[.005,g+2.112],[.011,g+2.114],[.011,g+2.13],[.017,g+2.132],[.017,g+2.148],[.024,g+2.15],[.024,g+2.182],[.004,g+2.198],[-.02,g+2.205]]);
  round(A,LOW?[[-.02,g+2.365],[.012,g+2.41],[.012,g+2.44],[-.012,g+2.446]]:[[-.02,g+2.365],[-.012,g+2.366],[-.012,g+2.38],[-.004,g+2.382],[-.004,g+2.396],[.004,g+2.398],[.012,g+2.41],[.012,g+2.438],[-.012,g+2.446]]);
  // the dome: every edge follows its pediment, so it rises between four arches
  const a=.505,q=dome.p,W=[];for(let j=0;j<=dome.n;j++){const r=[];for(let i=0;i<=dome.n;i++)r.push([q[i]*a,-q[j]*a,g+2.475+.18*(1-(1-dome.e(q[i]))*(1-dome.e(q[j])))+.05*(1-q[i]**2)*(1-q[j]**2)]);W.push(r)}S.sheet(W,-1);
  S.fence(.5,.5)}

// ---- The K6 kiosk (1935), measured from the Heddon Street one: three feet square, 2.52 m high, eight rows of wide panes between narrow ones.
export function k6(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,set,R,round}=S,LOW=B.low,RED=[150,13,17],E=ctx.txt('TELEPHONE','times'),n=LOW?8:14,X=[...Array(n+1)].map((_,i)=>{const k=i/n*2-1;return k*.5+.5*Math.sin(k*PI/2)}),arc=k=>1-k*k*.93-.07*k**4,W=.454,hs=2.4,hr=.118;
  const A=R(.457,.457),H=R(.43,.43);set(P0,RED);round(A,[[.012,g-.12],[.012,g+.085],[.004,g+.1],[0,g+.1]]);
  for(const F of A){const L=F.L,m=L/2,w=.37,o=.305,p=.278,D=-.03;
    B.panel(F,.02,.1,g,g+2.16,-.022);B.panel(F,L-.1,L-.02,g,g+2.16,-.022);B.panel(F,.06,L-.06,g,g+.36,-.05);B.panel(F,.06,L-.06,g+2.03,g+2.46,-.055);B.panel(F,.06,m-p+.004,g+.35,g+2.05,-.05);B.panel(F,m+p-.004,L-.06,g+.35,g+2.05,-.05);
    // corner posts with two grooves towards the door, then the door's own frame
    for(const s of[0,1]){const q=(a,b)=>s?[L-b,L-a]:[a,b];for(const[a,b,d]of LOW?[[0,m-w,0]]:[[0,.03,0],[.036,.055,-.004],[.061,m-w,-.008]])B.box(F,...q(a,b),g+.098,g+2.135,-.03,d,'flr');B.panel(F,...q(m-w,m-o),g+.098,g+2.12,D+.01)}
    B.panel(F,m-o,m+o,g+.098,g+.338,D+.01);B.panel(F,m-o,m+o,g+2.066,g+2.12,D+.01);B.box(F,m-w,m+w,g+2.118,g+2.137,-.04,.004,'ftb');
    for(const[a,b,c,d]of[[m-o,m-p,.335,2.068],[m+p,m+o,.335,2.068]])B.box(F,a,b,g+c,g+d,-.05,D+.02,'flr');B.box(F,m-p,m+p,g+.335,g+.36,-.05,D+.02,'ftb');B.box(F,m-p,m+p,g+2.043,g+2.068,-.05,D+.02,'ftb');
    set(P0,[70,82,84],13);B.panel(F,m-p,m+p,g+.35,g+2.05,D-.02);set(P0,RED);const bx=LOW?'f':'flrtb';
    for(const s of[-.2,.2])B.box(F,m+s-.012,m+s+.012,g+.36,g+2.043,D-.02,D+.004,bx);for(let i=1;i<8;i++){const h=g+.36+1.683*i/8;B.box(F,m-p,m+p,h-.0095,h+.0095,D-.02,D+.007,bx)}
    if(!LOW&&F===A[0]){B.c=[150,146,132];B.box(F,m-o-.028,m-o-.012,g+1.14,g+1.27,D,D+.035,'flrtb')}B.c=RED}
  set(P0,RED);round(A,[[-.03,g+2.13],[0,g+2.135],[0,g+2.15],[-.006,g+2.168],[-.02,g+2.19],[-.029,g+2.2]]);
  for(const F of H){const L=F.L,m=L/2,a=.322,h0=g+2.236,h1=g+2.342;B.panel(F,0,m-a,g+2.19,h1+.02);B.panel(F,m+a,L,g+2.19,h1+.02);set(P0,[22,12,12]);B.panel(F,m-a,m+a,g+2.19,g+2.224,-.02);set(P0,RED);B.box(F,m-a,m+a,g+2.221,h0,-.02,-.004,'ftb');B.box(F,m-a,m+a,h1,h1+.02,-.02,0,'fb');
    B.c=[214,222,218];B.emis=60;B.panel(F,m-a,m+a,h0,h1,-.014);B.emis=0;sign(B,F,m-.285,m+.285,h0+.016,h1-.014,-.012,E,[40,24,28]);B.c=RED;
    const s=i=>m+X[i]*W,h=i=>g+hs+hr*arc(X[i]);for(let i=0;i<n;i++){const u=Math.max(0,s(i)),v=Math.min(L,s(i+1));B.q(F,[u,g+2.36,0],[v,g+2.36,0],[v,h(i+1)-.03,0],[u,h(i)-.03,0],[0,0,1]);
      B.q(F,[s(i),h(i)-.036,.024],[s(i+1),h(i+1)-.036,.024],[s(i+1),h(i+1),.024],[s(i),h(i),.024],[0,0,1]);B.q(F,[s(i),h(i)-.036,0],[s(i+1),h(i+1)-.036,0],[s(i+1),h(i+1)-.036,.024],[s(i),h(i)-.036,.024],[0,-1,0],'t',[.5,.5,.8,.8])}
    if(!LOW){B.c=[204,188,138];const e=-.002,l=(s,h,r,k=r)=>lump(B,F,m+s,g+h,r*1.15,k,.012,e);B.box(F,m-.055,m+.055,g+2.366,g+2.386,e,e+.011,'flrtb');for(let i=-2;i<=2;i++)l(i*.024,2.397,.01,i%2?.01:.014);for(const k of[-1,1]){l(k*.055,2.41,.011,.016);l(k*.047,2.432,.012,.012);l(k*.028,2.444,.014,.009)}l(0,2.43,.008,.018);l(0,2.453,.008);B.box(F,m-.0035,m+.0035,g+2.456,g+2.478,e,e+.008,'flrt');B.box(F,m-.01,m+.01,g+2.464,g+2.471,e,e+.008,'flrtb');B.c=RED}}
  const M=W;S.sheet(X.map(b=>X.map(a=>[a*(M),-b*(M),g+hs+hr*(1-(1-arc(a))*(1-arc(b)))+.03*(1-a*a)*(1-b*b)])),-1);
  S.fence(.47,.47)}

// ---- A cabmen's shelter: thirteen of these green timber huts are left in London. Two bays of panelling between every window, a fretted
// frieze, a serving hatch in one end. Measured from the Temple Place scan; hd is the way the door side faces.
export function cabshelter(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,set,F,R,round,sheet,rod}=S,LOW=B.low,GR=[22,60,45],GD=[18,50,38],FR=[33,78,59],GL=[104,88,74],AM=[196,140,52],W=2.8,D=1.12,T=2.62,sd=R(W,D);B.bake=true;
  set(P0,[48,44,45]);round(R(W,D),[[.13,g-.3],[.07,g-.02],[.035,g+.06],[.03,g+.29],[.006,g+.325],[-.04,g+.33]]);
  // one wall: uprights at p, what fills each bay, then the rails across
  const wall=(Q,p,kind,end)=>{const L=Q.L,z=-.055,rail=(h,a=0,b=L,d=0,t=.045,f='ftb')=>B.box(Q,a,b,g+h-t/2,g+h+t/2,z,d,f),up=(s,h0,h1,d=0,t=.055)=>B.box(Q,s-t/2,s+t/2,g+h0,g+h1,z,d,'flr');
    const panes=(a,b,h0,h1,n,m,c,e=14)=>{set(P0,GD);B.panel(Q,a-.06,b+.06,g+h0-.03,g+h1+.04,-.06);set(P0,c,12,e);B.panel(Q,a,b,g+h0,g+h1,-.055);set(P0,FR);for(let i=0;i<=n;i++)B.box(Q,a+(b-a)*i/n-.011,a+(b-a)*i/n+.011,g+h0,g+h1,-.055,-.018,'flr');for(let j=0;j<=m;j++)B.box(Q,a,b,g+h0+(h1-h0)*j/m-.011,g+h0+(h1-h0)*j/m+.011,-.055,-.02,'ftb')};
    for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],k=kind[i],m=(a+b)/2;set(P0,GR);const low=k==='door'?2.2:k==='win'||k==='wend'?1.56:k==='hatch'?1.54:k==='board'&&i===2?1.83:2.2;
      if(k==='door'){B.panel(Q,a,b,g+.3,g+2.22,-.03);if(!LOW){set(P0,[30,74,55]);B.box(Q,a+.03,b-.03,g+.35,g+2.17,-.03,-.018,'flrt');set(P0,[170,160,150]);lump(B,Q,m-.01,g+1.84,.1,.1,.008,-.018);set(P0,[190,160,80],12);for(const h of[.94,1.28,1.69])lump(B,Q,b-.09,g+h,.022,.03,.03,-.018)}}
      else{B.panel(Q,a,b,g+.3,g+low,z)}
      if(k==='pan'||k==='board'&&!i){set(P0,FR);up(m,1.52,2.2,-.008,.05)}
      if(k==='win')panes(a+.05,b-.05,1.575,2.175,3,2,GL);if(k==='wend')panes(a+.05,b-.05,1.575,2.175,3,2,GL);
      if(k==='hatch'){set(P0,[150,84,30],0,70);B.panel(Q,a,b,g+1.5,g+2.22,-.5);set(P0,[92,58,30],0,30);B.q(Q,[a+.03,g+1.54,-.5],[b-.03,g+1.54,-.5],[b-.03,g+1.54,0],[a+.03,g+1.54,0],[0,1,0],'t');B.q(Q,[a+.03,g+1.54,0],[a+.03,g+1.54,-.5],[a+.03,g+2.2,-.5],[a+.03,g+2.2,0],[1,0,0],'s');B.q(Q,[b-.03,g+1.54,-.5],[b-.03,g+1.54,0],[b-.03,g+2.2,0],[b-.03,g+2.2,-.5],[-1,0,0],'s');
        if(!LOW){const r=rng(9),C=[[190,60,40],[220,170,60],[230,220,190],[80,110,60],[200,120,50]];for(let j=0;j<12;j++){set(P0,C[j%5],0,40);const s=a+.08+r()*(b-a-.2),h=j<6?1.54:1.86;B.box(Q,s,s+.07,g+h,g+h+.07+r()*.1,-.48,-.38,'flrt')}set(P0,[92,58,30],0,20);B.box(Q,a+.03,b-.03,g+1.83,g+1.86,-.5,-.36,'ftb')}
        set(P0,[44,104,64]);B.box(Q,a-.02,b+.02,g+1.5,g+1.545,-.1,.13,'flrtb')}
      if(k==='board'&&i===2)panes(a+.05,b-.05,1.84,2.17,3,1,GL);
      // the frieze: fretted boards over the panels, lights over the windows
      if(end){panes(a+.05,b-.05,2.26,2.6,i===1?4:3,1,GL,20)}else if(k==='pan'){set(P0,[14,40,31]);B.panel(Q,a,b,g+2.2,g+T+.05,z);if(!LOW){set(P0,FR);const n=6;for(let r=0;r<2;r++)for(let j=0;j<n;j++){const s=a+.05+(b-a-.1)*(j+.5)/n,h=g+2.325+r*.17,e=.05,c=.075;B.q(Q,[s,h-c,-.03],[s+e,h,-.03],[s,h+c,-.03],[s-e,h,-.03],[0,0,1])}}}else panes(a+.05,b-.05,2.26,2.6,3,1,k==='win'?AM:GL,k==='win'?34:10)}
    set(P0,FR);for(const s of p.slice(1,-1))up(s,.3,T+.04);B.box(Q,-.0,.07,g+.3,g+T+.04,z,.004,'fr');B.box(Q,L-.07,L,g+.3,g+T+.04,z,.004,'fl');
    const cut=kind.indexOf('door'),seg=cut<0?[[0,L]]:[[0,p[cut]],[p[cut+1],L]];rail(2.215);rail(T+.03,0,L,.004,.06);for(const[a,b]of seg){rail(1.53,a,b,-.006);rail(1.235,a,b,-.006);rail(.345,a,b,0,.05)}
    // the rope rail where horses were tied
    set(P0,[88,62,54]);for(const[a,b]of seg)B.box(Q,a-(a?0:.05),b+(b<L?0:.05),g+.89,g+.912,-.01,.055,'flrtb')};
  const ps=[0,.865,1.655,2.455,3.145,3.945,4.735,5.6],pe=[0,.77,1.47,2.24];wall(sd[0],ps,['pan','win','pan','door','pan','win','pan']);wall(sd[2],ps,['pan','win','pan','win','pan','win','pan']);wall(sd[1],pe,['pan','wend','pan'],1);wall(sd[3],pe,['board','hatch','board'],1);
  // the gables: boarded, two studs, and a curved brace under the roof line
  const sl=s=>3.86-.887*s,br=s=>s<1.06?2.66+.72*Math.sqrt(Math.max(0,1-(s/1.06)**2.3)):2.66;for(const Q of[sd[1],sd[3]]){const m=Q.L/2,z=-.04;set(P0,GD);for(const k of[0,1]){const a=k?m:0,b=k?Q.L:m,ha=sl(Math.abs(a-m)),hb=sl(Math.abs(b-m));B.q(Q,[a,g+T,z],[b,g+T,z],[b,g+hb,z],[a,g+ha,z],[0,0,1])}
    set(P0,FR);for(const s of[-.35,.35])B.box(Q,m+s-.027,m+s+.027,g+T+.05,g+3.3,z,-.006,'flr');const n=LOW?6:12,X=[...Array(n+1)].map((_,i)=>-1.11+2.22*i/n);for(let i=0;i<n;i++){const a=X[i],b=X[i+1],A=Math.abs(a),C=Math.abs(b);B.q(Q,[m+a,g+br(A),-.004],[m+b,g+br(C),-.004],[m+b,g+sl(C),-.004],[m+a,g+sl(A),-.004],[0,0,1]);B.q(Q,[m+a,g+br(A),z],[m+b,g+br(C),z],[m+b,g+br(C),-.004],[m+a,g+br(A),-.004],[0,-1,0],'t',.7)}}
  // the roof: slates, boarded soffit, barge boards, red ridge and its horned ends
  const U=3.14,V=1.385,hr=3.93,he=2.655,nr=LOW?1:9;for(const k of[1,-1]){const q=F(-U*k,0,U*k,0,0),P3=(u,v,h)=>[u*k,v*k,h];set(MAT.SLATE,[150,150,144]);
      for(let i=0;i<nr;i++){const a=i/nr,b=(i+1)/nr,va=.02+(V-.02)*a,vb=.02+(V-.02)*b+(LOW?0:.006),ha=hr+(he-hr)*a,hb=hr+(he-hr)*b+(LOW?0:.012);sheet([[P3(-U,va,g+ha),P3(U,va,g+ha)],[P3(-U,vb,g+hb),P3(U,vb,g+hb)]],1);if(!LOW)sheet([[P3(-U,vb,g+hb),P3(U,vb,g+hb)],[P3(-U,vb,g+hb-.016),P3(U,vb,g+hb-.016)]],1)}
      set(P0,[20,40,34]);sheet([[P3(-U,V-.02,g+he-.045),P3(U,V-.02,g+he-.045)],[P3(-U,.0,g+hr-.06),P3(U,.0,g+hr-.06)]],1,.45);set(P0,GD);sheet([[P3(-U,V,g+he+.01),P3(U,V,g+he+.01)],[P3(-U,V-.01,g+he-.07),P3(U,V-.01,g+he-.07)]],1);sheet([[P3(-U,V-.01,g+he-.07),P3(U,V-.01,g+he-.07)],[P3(-U,V-.14,g+he-.07),P3(U,V-.14,g+he-.07)]],1,.6);sheet([[P3(-U,V-.14,g+he-.07),P3(U,V-.14,g+he-.07)],[P3(-U,D-.01,g+he+.05),P3(U,D-.01,g+he+.05)]],1,.5);
      for(const e of[1,-1]){const u=e*U,f=(v,h,o=0)=>[(u+e*o),v*k,g+h],w=e*k;set(P0,GR);sheet([[f(0,hr+.005,.02),f(V+.01,he+.005,.02)],[f(0,hr-.17,.02),f(V-.12,he-.055,.02)]],-w);sheet([[f(0,hr-.17,.02),f(V-.12,he-.055,.02)],[f(0,hr-.17,-.03),f(V-.12,he-.055,-.03)]],-w,.6);sheet([[f(0,hr-.17,-.03),f(V-.12,he-.055,-.03)],[f(0,hr,-.03),f(V,he,-.03)]],-w,.6);B.c=[40,44,46];sheet([[f(0,hr+.02,0),f(V+.02,he+.02,0)],[f(0,hr+.005,.024),f(V+.01,he+.005,.024)]],-w)}
      // ridge tiles
      set(P0,[146,82,66]);if(LOW)sheet([[P3(-U,0,g+hr+.075),P3(U,0,g+hr+.075)],[P3(-U,.15,g+hr-.1),P3(U,.15,g+hr-.1)]],1);else for(let i=0;i<20;i++){const a=-U+2*U*i/20,b=a+2*U/20-.008;sheet([[P3(a,0,g+hr+.08),P3(b,0,g+hr+.08)],[P3(a,.035,g+hr+.055),P3(b,.035,g+hr+.055)],[P3(a,.15,g+hr-.105),P3(b,.15,g+hr-.105)]],1)}}
  if(!LOW)for(const e of[1,-1]){set(P0,[150,88,74]);const q=[[2.9,hr+.07,.02],[2.98,hr+.11,.045],[3.03,hr+.19,.04],[3.05,hr+.26,.028],[3.03,hr+.3,.03],[3.02,hr+.33,.006]];for(let i=0;i<q.length-1;i++)rod([e*q[i][0],0,g+q[i][1]],[e*q[i+1][0],0,g+q[i+1][1]],q[i][2],6);
    // brackets where the eaves run on past the end walls
    for(const k of[1,-1]){set(P0,GR);const c=F(e*W,k*(D-.03)*1,e*(W+.3),k*(D-.03));for(const w of[0,1]){const q=w?F(e*(W+.3),k*(D-.03),e*W,k*(D-.03)):F(e*W,k*(D-.03),e*(W+.3),k*(D-.03)),z=w?[.3,0]:[0,.3];B.q(q,[z[0],g+2.3,.02],[z[1],g+2.58,.02],[z[1],g+2.64,.02],[z[0],g+2.64,.02],[0,0,1])}}}
  // the ventilator astride the ridge: lead skirt, louvred box, ogee lead cap
  set(MAT.LEAD,[176,182,184]);for(const q of R(.31,.3))B.mould(q,0,q.L,[[.2,g+3.38],[.15,g+3.5],[.08,g+3.68],[.03,g+3.82],[0,g+3.9]]);set(P0,GR);const vb=R(.265,.25);round(vb,[[.03,g+3.88],[.06,g+3.91],[.07,g+3.95],[.06,g+3.985],[.02,g+4.0],[0,g+4.03]]);for(const q of vb){const L=q.L;set(P0,[10,34,27]);B.panel(q,0,L,g+4.02,g+4.42,-.03);set(P0,FR);B.box(q,0,.06,g+4.02,g+4.42,-.03,0,'fr');B.box(q,L-.06,L,g+4.02,g+4.42,-.03,0,'fl');for(let i=0;i<(LOW?3:6);i++){const h=g+4.05+i*(LOW?.12:.06);B.q(q,[.06,h,.0],[L-.06,h,.0],[L-.06,h+(LOW?.08:.045),-.028],[.06,h+(LOW?.08:.045),-.028],[0,.5,.86])}}
  set(P0,GR);round(vb,[[0,g+4.38],[.02,g+4.41],[.085,g+4.44],[.095,g+4.47]]);set(MAT.LEAD,[190,194,194]);S.drum(4,(LOW?[[.355,4.465],[.26,4.6],[.2,4.84],[0,4.93]]:[[.36,4.465],[.355,4.49],[.3,4.53],[.265,4.6],[.25,4.68],[.235,4.76],[.2,4.84],[.14,4.89],[.06,4.92],[0,4.935]]).map(([r,h])=>[r,g+h]));
  B.bake=false;
  // blackboards, the step at the door, the two treads to the hatch, the striped corner
  const bd=(q,a,b,h0,h1,seed)=>{set(P0,[30,32,36]);B.box(q,a,b,g+h0,g+h1,0,.035,'flrtb');if(!LOW){const r=rng(seed);set(P0,[176,178,182]);for(let h=h1-.09,i=0;h>h0+.05;h-=.062,i++){const w=(b-a-.1)*(.45+.5*r());for(let s=a+.05;s<a+.05+w;){const l=.03+r()*.07;B.panel(q,s,Math.min(s+l,b-.04),g+h-.009,g+h+.009,.037);s+=l+.018}}}};
  const H=sd[3],E1=sd[1];bd(E1,.17,1.0,1.08,1.74,5);bd(H,.14,.7,1.28,1.9,6);bd(H,1.47,2.04,1.18,1.8,7);bd(H,.97,1.29,.36,1.05,8);for(let i=0;i<(LOW?0:8);i++){if(i===3||i===4)continue;const h=.34+i*.25;B.c=i%2?[196,186,168]:[176,40,36];B.q(H,[0,g+h,.008],[.07,g+h-.03,.008],[.07,g+h+.22,.008],[0,g+h+.25,.008],[0,0,1])}
  if(!LOW){set(P0,[170,172,176]);for(const s of[.5,1.5])lump(B,H,s+.08,g+2.49,.06,.07,.1,0);lump(B,sd[0],3.89,g+1.14,.055,.1,.07,0)}
  set(MAT.YORK,[132,118,108]);S.block(.82,.13,g-.1,g+.1,.16,D+.17);S.block(.2,.58,g-.2,g+.16,-3.03,0);S.block(.2,.58,g-.2,g+.02,-3.43,0);
  S.fence(W+.05,D+.05)}

// ---- The wartime shelter entrance built against the Treasury: painted brick under a concrete slab, and the phone box before it.
export function raid(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,set,F,R,round,top}=S,W=2.4,D=2.15,T=g+1.317,A=F(-W,0,W,0),PB=[184,180,175],L=2*W;
  B.bake=true;set(MAT.STUCCO,PB);B.panel(A,0,L-1.13,g-.1,T);B.panel(A,L-.38,L,g-.1,T);B.panel(A,L-1.13,L-.38,g+1.18,T);B.panel(A,L-1.13,L-.38,g-.1,g-.04);const s=F(W,0,W,-D),l=F(-W,-D,-W,0);B.panel(s,0,D,g-.1,T);B.panel(l,0,D,g-.1,T);
  const sl=[F(-W-.03,.02,W+.06,.02,1),F(W+.06,.02,W+.06,-D,1),F(W+.06,-D,-W-.03,-D,1),F(-W-.03,-D,-W-.03,.02,1)];set(MAT.CONCRETE,[112,112,114]);for(const q of sl)B.panel(q,0,q.L,T,g+1.49);B.c=[124,123,122];round(sl,[[0,g+1.49],[-.02,g+1.513],[-.05,g+1.518]]);top(sl,g+1.518,-.05);top(sl,T,0,-1);B.bake=false;
  // the door, low and deep in its opening, under a plain lintel
  set(MAT.STUCCO,[188,184,180]);B.box(A,L-1.42,L-.3,g+1.183,T,0,.03,'flrb');const a=L-1.13,b=L-.38,d=-.22;set(MAT.STUCCO,PB);B.q(A,[a,g,0],[a,g,d],[a,g+1.18,d],[a,g+1.18,0],[1,0,0],'s',[.8,.5,.5,.8]);B.q(A,[b,g,0],[b,g,d],[b,g+1.18,d],[b,g+1.18,0],[-1,0,0],'s',[.8,.5,.5,.8]);B.q(A,[a,g+1.18,0],[b,g+1.18,0],[b,g+1.18,d],[a,g+1.18,d],[0,-1,0],'t',[.6,.6,.35,.35]);
  set(P0,[84,60,48]);B.panel(A,a,b,g+.03,g+1.18,d);B.c=[70,50,40];for(const[u0,u1,h0,h1]of[[a,a+.06,.03,1.18],[b-.06,b,.03,1.18],[a+.06,b-.06,1.1,1.18],[a+.06,b-.06,.03,.1]])B.box(A,u0,u1,g+h0,g+h1,d,d+.03,'flrtb');B.c=[40,38,38];for(const h of[.27,.86])B.box(A,b-.05,b-.03,g+h,g+h+.12,d+.03,d+.05,'flrtb');set(MAT.CONCRETE,[96,92,88]);B.box(A,a-.04,b+.04,g-.05,g+.03,d,.02,'ft');
  // the brick courses show faintly through the paint
  if(!B.low){B.c=PB.map(c=>c*.86);B.m=P0;for(let i=1;i<18;i++){const h=g+i*.0735;if(h>T-.02)break;const bits=h<g+1.19?[[0,L-1.135],[L-.375,L]]:[[0,L-1.43]];for(const[a,b]of bits)B.panel(A,a,b,h-.004,h+.004,.0015)}}
  S.fence(W,D/2,0,-D/2);k2(ctx,...S.P(-1.29,1.22),hd,g)}

// ---- The Thames tide recorder: an eight-sided copper kiosk on a granite turret at the corner of the landing, its float pipe going down to the river.
export function tide(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,set,N,P,F,round,drum,lathe,rod,sheet}=S,LOW=B.low,GR=[170,167,158],CU=[94,128,118];
  const A=N(8,1.028),K=N(8,.789);B.bake=true;set(MAT.GRANITE,GR);
  const top8=[[0,g+.2],[0,g+.875],[.055,g+.888],[.1,g+.95],[.04,g+1.0],[-.04,g+1.07],[-.028,g+1.1],[.006,g+1.125],[.006,g+1.15],[-.01,g+1.175],[-.064,g+1.2]];
  round(A.slice(4,7),[[.035,g-.3],[.035,g+.17],...top8]);round([A[7],A[0],A[1],A[2],A[3]],LOW?[[-.01,g-7],[-.01,g-.21],[.06,g-.18],[0,g-.1],[.2,g],[.21,g+.07],[0,g+.2],[0,g+.88],[.1,g+.95],[-.04,g+1.07],[0,g+1.15],[-.06,g+1.2]]:[[-.012,g-7],[-.012,g-.215],[.03,g-.205],[.062,g-.18],[.05,g-.145],[0,g-.115],[-.004,g-.085],[.14,g-.045],[.17,g],[.216,g+.045],[.208,g+.072],[.1,g+.122],[.03,g+.17],[.003,g+.2],[0,g+.875],[.055,g+.888],[.1,g+.95],[.04,g+1.0],[-.04,g+1.07],[-.028,g+1.1],[.006,g+1.125],[.006,g+1.15],[-.01,g+1.175],[-.064,g+1.2]]);
  set(P0,CU);round(K,LOW?[[.175,g+1.19],[.112,g+1.24],[.1,g+1.34],[.03,g+1.43],[0,g+1.515],[-.006,g+3.2],[.02,g+3.3],[.045,g+3.4],[.045,g+3.44],[-.028,g+3.47],[-.004,g+3.55],[-.004,g+3.575]]:[[.175,g+1.19],[.175,g+1.2],[.13,g+1.222],[.112,g+1.25],[.103,g+1.335],[.082,g+1.358],[.05,g+1.4],[.03,g+1.43],[.022,g+1.45],[.03,g+1.46],[.03,g+1.475],[.018,g+1.5],[0,g+1.515],[-.006,g+3.2],[.004,g+3.235],[.014,g+3.27],[.016,g+3.345],[.032,g+3.365],[.045,g+3.385],[.045,g+3.44],[.02,g+3.452],[-.028,g+3.465],[-.03,g+3.53],[-.005,g+3.545],[-.005,g+3.575]]);
  // the ogee roof, one sheet to each side, with a standing seam up every arris
  const D=[[.784,3.575],[.735,3.6],[.672,3.65],[.627,3.7],[.591,3.75],[.558,3.8],[.528,3.85],[.501,3.9],[.475,3.95],[.452,4],[.426,4.05],[.398,4.1],[.368,4.15],[.328,4.2],[.281,4.25],[.204,4.3],[.115,4.35],[.07,4.385]].filter((q,i)=>!LOW||i%2===0||i===17).map(([r,h])=>[r,g+h]);B.c=[116,148,136];drum(8,D);B.bake=false;
  if(!LOW){B.c=[88,118,110];for(let i=0;i<8;i++){const a=(i+.5)*PI/4,k=1/Math.cos(PI/8);for(let j=0;j<D.length-1;j++){const q=D[j],w=D[j+1],c=([r,h])=>[Math.sin(a)*r*k,Math.cos(a)*r*k,h];rod(c(q),c(w),.011,4)}}}
  B.c=[70,84,82];lathe(0,0,[[.1,g+4.355],[.068,g+4.39],[.052,g+4.43],[.053,g+4.46],[.068,g+4.475],[.062,g+4.49],[.05,g+4.505],[.066,g+4.53],[.072,g+4.56],[.066,g+4.59],[.045,g+4.615],[0,g+4.638]],10);
  // lapped seams, a little higher at the arrises
  B.c=[80,112,104];for(const q of K)for(const h of[1.735,2.375,3.005]){const L=q.L,y=s=>g+h+.028*Math.abs(s/L*2-1)**1.5;for(let i=0;i<(LOW?0:4);i++){const a=L*i/4,b=L*(i+1)/4;B.q(q,[a,y(a)-.012,.003],[b,y(b)-.012,.003],[b,y(b)+.004,.014],[a,y(a)+.004,.014],[0,-.4,.9]);B.q(q,[a,y(a)+.004,.014],[b,y(b)+.004,.014],[b,y(b)+.012,0],[a,y(a)+.012,0],[0,.9,.4],'t')}}
  // round grille and slit on the quarter to the left of the front, the door on the quarter to the land
  const f=K[7],m=f.L/2,hi=P(0,0);B.sel(...hi,'hi');set(P0,[52,70,68]);{const n=LOW?10:20,o=B.fv(f,m,g+2.02,.006,0,0,1,0,0),I=[];for(let i=0;i<=n;i++){const a=i*2*PI/n;I.push(B.fv(f,m+Math.cos(a)*.235,g+2.02+Math.sin(a)*.235,.006,0,0,1,0,0))}for(let i=0;i<n;i++)B.tri(o,I[i],I[i+1]);
    if(!LOW){B.c=CU;for(let i=0;i<n;i++){const a=i*2*PI/n,b=(i+1)*2*PI/n,q=(r,t,d)=>[m+Math.cos(t)*r,g+2.02+Math.sin(t)*r,d];B.q(f,q(.215,a,.018),q(.215,b,.018),q(.245,b,.018),q(.245,a,.018),[0,0,1]);B.q(f,q(.245,a,0),q(.245,b,0),q(.245,b,.018),q(.245,a,.018),[Math.cos(a),Math.sin(a),0],'s')}
      for(const[a,b]of[[0,0],...[...Array(6)].map((_,i)=>[.095*Math.cos(i*PI/3),.095*Math.sin(i*PI/3)]),...[...Array(12)].map((_,i)=>[.178*Math.cos(i*PI/6+.26),.178*Math.sin(i*PI/6+.26)])])lump(B,f,m+a,g+2.02+b,.034,.034,.02,.006)}}
  B.c=[20,26,26];B.box(f,m-.03,m+.03,g+2.63,g+2.81,0,.008,'flrt');
  const d=K[5];B.c=[60,90,84];B.box(d,m-.24,m+.24,g+1.56,g+3.16,0,.012,'flrt');B.c=[64,92,84];B.box(d,m-.2,m+.2,g+1.6,g+3.12,.012,.022,'flrt');B.c=[24,28,28];B.box(d,m+.13,m+.16,g+2.3,g+2.44,.02,.05,'flrtb');
  // years of travellers' stickers on the three landward sides
  if(!LOW){const r=rng(61),C=[[214,212,204],[190,60,50],[60,90,150],[220,190,70],[40,40,44],[230,228,220],[120,160,190],[200,120,60],[90,130,90]];for(const[k,n]of[[4,84],[5,84],[6,70]]){const q=K[k];for(let i=0;i<n;i++){const w=.035+r()*.07,t=.018+r()*.04,s=.05+r()*(q.L-.1-w),h=g+1.58+r()*1.55,z=(k===5?.024:.005)+i*.00012;B.c=C[Math.floor(r()*C.length)].map(v=>(v*.42+48)*(.7+.4*r()));const a=(r()-.5)*.5,c=Math.cos(a),e=Math.sin(a),p=(u,v)=>[s+w/2+u*c-v*e,h+u*e+v*c,z];B.q(q,p(-w/2,-t),p(w/2,-t),p(w/2,t),p(-w/2,t),[0,0,1])}}}
  // iron access door in the turret, the lifebuoy on the parapet, the handrail over it
  set(P0,[120,116,106]);const e=A[5];B.box(e,e.L/2-.3,e.L/2+.3,g+.16,g+.86,0,.015,'flrt');B.c=[60,48,40];for(const h of[.3,.66])B.box(e,e.L/2-.1,e.L/2+.1,g+h,g+h+.02,.015,.05,'flrtb');
  const ring=(u,v,h,R,r0,n,c)=>{const o=[];for(let i=0;i<=n;i++){const a=i*2*PI/n,row=[];for(let j=0;j<=6;j++){const b=j*PI/3;row.push([u+Math.cos(a)*(R+Math.cos(b)*r0),v+Math.sin(b)*r0,h+Math.sin(a)*(R+Math.cos(b)*r0)])}o.push(row)}B.c=c;sheet(o,1)};
  set(P0,[190,30,28]);const uo=-2.66,ho=g+.6,pan=(R,v,c,n=LOW?10:20)=>{B.c=c;sheet([[...Array(n+1)].map((_,i)=>[uo+Math.cos(i*2*PI/n)*R,v,ho+Math.sin(i*2*PI/n)*R]),[...Array(n+1)].map(()=>[uo,v-.012,ho])],1)};
  ring(uo,-.1,ho,.4,.1,LOW?12:24,[190,26,24]);pan(.38,-.13,[186,26,24]);pan(.29,-.15,[222,220,212]);pan(.13,-.17,[200,30,28]);if(!LOW){B.c=[186,26,24];for(let i=0;i<4;i++){const a=(i+.5)*PI/2,q=r=>[uo+Math.cos(a)*r,-.165,ho+Math.sin(a)*r];rod(q(.12),q(.34),.022,5)}}
  set(P0,[62,62,64]);const z0=.02;for(const h of[1.49,1.85])rod([-.95,z0,g+h],[-5.6,z0,g+h],.027,LOW?4:8);rod([-.88,z0,g+1.3],[-.95,z0,g+1.49],.027,6);rod([-.95,z0,g+1.49],[-.95,z0,g+1.85],.027,6);for(const u of[-1.1,-3.15,-5.2])rod([u,z0,g+1.18],[u,z0,g+1.85],.027,LOW?4:8);
  // the float pipe: a cast hood out of the kiosk's side, then straight down the wall into the water
  set(P0,[46,48,52],12);const H=[[.8,1.3],[.8,1.68],[1.15,1.69],[1.33,1.62],[1.44,1.5],[1.48,1.34]].map(([u,h])=>[u,g+h]),v=.215;sheet(H.slice(1).map(([u,h])=>[[u,v,h],[u,-v,h]]),-1);for(const s of[1,-1]){const o=[1.0,s*v,g+1.34];for(let i=1;i<H.length-1;i++)sheet([[o,o],[[H[i][0],s*v,H[i][1]],[H[i+1][0],s*v,H[i+1][1]]]],s)}sheet([[[.8,v,g+1.34],[1.48,v,g+1.34]],[[.8,-v,g+1.34],[1.48,-v,g+1.34]]],1,.5);B.flag=0;B.c=[54,50,48];lathe(1.24,0,[[.13,g-7],[.13,g+1.36]],LOW?8:12);B.c=[96,62,44];for(const h of[.5,-1.4,-3.2])lathe(1.24,0,[[.15,g+h],[.165,g+h+.01],[.165,g+h+.1],[.15,g+h+.11]],LOW?8:12)}

// ---- The gateway of Tothill Fields Bridewell, 1655: the old stones are the scan (sc_tothill); the rendered piers, tablet and door are built.
export function tothill(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,set,F,round,top}=S,LOW=B.low,ST=[184,179,166],D=-.62,E=[];
  B.bake=true;for(const[a,b]of[[-1.46,-.91],[.89,1.42]]){const w=(b-a)/2,m=(a+b)/2,R=S.R(w,-D/2,m,D/2);set(MAT.STUCCO,ST);for(const q of R)B.panel(q,0,q.L,g-.15,g+3.42);B.c=[186,182,166];round(R,[[.035,g-.15],[.035,g+.235],[.012,g+.262],[0,g+.262]]);set(MAT.CONCRETE,[118,114,106]);round(R,[[0,g+3.42],[.03,g+3.425],[.034,g+3.49],[.02,g+3.508],[-.02,g+3.512]]);top(R,g+3.512,-.02)}
  const A=F(-.91,-.11,.89,-.11),L=A.L,Bk=F(.89,D+.1,-.91,D+.1);set(MAT.STUCCO,ST);B.panel(A,0,.41,g+2.15,g+3.225);B.panel(A,1.41,L,g+2.15,g+3.225);B.panel(A,.41,1.41,g+2.15,g+2.715);B.panel(Bk,0,L,g-.1,g+3.225);
  set(MAT.CONCRETE,[132,128,120]);B.box(A,0,L,g+3.225,g+3.335,D+.2,.03,'flrtb');B.bake=false;
  // door of upright planks under a timber head
  set(P0,[34,28,25]);B.panel(A,.3,1.45,g,g+2.3,-.1);if(!LOW){B.c=[27,22,20];for(const s of[.5,.76,1.01,1.27])B.box(A,s-.012,s+.012,g+.02,g+2.1,-.1,-.085,'flrt');B.box(A,.5,1.27,g+2.08,g+2.1,-.1,-.085,'fltb');B.c=[30,24,20];for(let i=0;i<9;i++)B.box(A,.37+i*.128-.003,.37+i*.128+.003,g,g+2.18,-.1,-.096,'f')}
  set(P0,[74,58,42]);B.box(A,.3,1.45,g+2.19,g+2.3,-.1,.02,'fb');set(MAT.YORK,[120,122,122]);B.box(F(-1.5,.28,1.46,.28),0,2.96,g-.15,g+.012,-.45,0,'flrt');
  // the tablet over the arch and what it says
  set(MAT.ASHLAR,[132,108,86]);const t=[[.41,.455],[1.365,1.41]];B.panel(A,.455,1.365,g+2.76,g+3.18,-.045);for(const[a,b]of t)B.box(A,a,b,g+2.715,g+3.225,-.05,.012,'flrtb');B.box(A,.455,1.365,g+2.715,g+2.76,-.05,.012,'flrtb');B.box(A,.455,1.365,g+3.18,g+3.225,-.05,.012,'flrtb');
  const W=['HERE ARE SEVERAL SORTS OF WORK','FOR THE POOR OF THIS PARISH OF','S MARGARETS WESTMINSTER','As also the County according to','Law and for such as will beg and','live Idle in this City and Liberty','of Westminster Anno 1655'];W.forEach((q,i)=>{const e=ctx.txt(q,'times');if(!e)return;const h=.045,w=Math.min(.86,e.w/64*h);sign(B,A,.91-w/2,.91+w/2,g+3.155-(i+1)*.054,g+3.155-i*.054-.009,-.043,e,[74,56,44])});
  S.wall(-1.46,0,1.42,0);S.wall(-1.46,D,1.42,D)}

// ---- Berkeley Square's nymph (Alexander Munro, 1858): she is the scan (sc_nymph); the red granite block with its lip of a basin and the two arched dog troughs is built.
export function nymph(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,set,F,R,round,top,lathe,disc}=S,LOW=B.low,C=[128,100,90],r=.405;B.bake=true;
  set(MAT.YORK,[142,138,128]);round(R(1.02,1.02),[[0,g-.2],[0,g+.012],[-.012,g+.02]]);top(R(1.02,1.02),g+.02,-.012);
  set(MAT.GRANITE,C);const A=R(r,r);round(A,LOW?[[.043,g],[.043,g+.09],[0,g+.13]]:[[.043,g],[.043,g+.083],[.037,g+.094],[.021,g+.1],[.008,g+.112],[.002,g+.125],[0,g+.13]]);top(R(r-.09,r-.09),g+.13);
  // the middle stage, pierced each side by a low three-centred arch
  for(const[i,q]of A.entries()){const m=q.L/2;if(i===0||i===2){B.panel(q,0,q.L,g+.13,g+.385);continue}
    const n=LOW?8:18,a=.276,X=[...Array(n+1)].map((_,j)=>-Math.cos(j*PI/n)*a),H=s=>g+.13+.125*Math.pow(Math.max(0,1-Math.abs(s/a)**2.6),1/2.2);B.panel(q,0,m-a,g+.13,g+.385);B.panel(q,m+a,q.L,g+.13,g+.385);
    for(let j=0;j<n;j++){const u=X[j],w=X[j+1],hu=H(u),hw=H(w),s=(u+w)/2;B.q(q,[m+u,hu,0],[m+w,hw,0],[m+w,g+.385,0],[m+u,g+.385,0],[0,0,1]);B.q(q,[m+u,hu,-.13],[m+w,hw,-.13],[m+w,hw,0],[m+u,hu,0],[-s/a*.9,-.6,0],'t',[.25,.25,.7,.7])}
    const c=B.c;B.c=[70,54,48];B.panel(q,m-a,m+a,g+.13,g+.26,-.13);B.q(q,[m-a,g+.132,0],[m+a,g+.132,0],[m+a,g+.132,-.13],[m-a,g+.132,-.13],[0,1,0],'t',[.7,.7,.3,.3]);if(!LOW)lump(B,q,m,g+.19,.022,.03,.03,-.13);B.c=c}
  round(A,LOW?[[0,g+.385],[-.037,g+.405],[-.055,g+.43],[-.087,g+.48],[-.087,g+.785],[-.15,g+.808]]:[[0,g+.38],[-.004,g+.386],[-.03,g+.396],[-.037,g+.401],[-.037,g+.414],[-.046,g+.424],[-.053,g+.427],[-.062,g+.436],[-.074,g+.45],[-.083,g+.468],[-.087,g+.485],[-.087,g+.782],[-.092,g+.79],[-.155,g+.808]]);top(R(r-.155,r-.155),g+.808);
  B.bake=false;const v=.318;lathe(0,v,(LOW?[[.04,.455],[.072,.52],[.18,.58],[.212,.645],[.263,.69],[.25,.715],[.14,.712],[.04,.615]]:[[0,.445],[.032,.449],[.05,.466],[.054,.478],[.046,.488],[.058,.494],[.074,.508],[.074,.516],[.066,.522],[.13,.54],[.17,.566],[.198,.6],[.209,.628],[.211,.642],[.216,.654],[.24,.67],[.258,.682],[.265,.694],[.264,.706],[.256,.714],[.15,.714],[.14,.708],[.128,.68],[.1,.645],[.06,.62],[0,.612]]).map(([a,h])=>[a,g+h]),LOW?14:40);
  water(S,[40,48,46]);disc(0,v,.112,g+.648,LOW?12:28);set(P0,[88,74,40],12);lathe(0,v+.045,[[.016,g+.645],[.016,g+.67],[.009,g+.675],[.009,g+.69],[0,g+.692]],8);
  // whose gift it was, round the front; a small bronze plate behind
  const e=ctx.txt('HENRY 3RD MARQUIS OF LANSDOWNE','serif');if(e){const w=Math.min(.74,e.w/64*.04);sign(B,A[0],r-w/2,r+w/2,g+.235,g+.275,.0015,e,[62,44,38])}set(P0,[66,58,44],12);B.box(A[2],r-.128,r+.128,g+.2,g+.33,0,.012,'flrtb');S.fence(.45,.45)}

// ---- The boy of St James's Park (sc_boy), sitting over his jar on an eight-sided granite stem with a shell basin on three faces.
export function boy(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,set,F,R,round,top,sheet,rod,lathe}=S,LOW=B.low,k=Math.tan(PI/8),GR=[118,119,116];
  const oct=(r,a)=>{const p=[[-a,r],[a,r],[r,a],[r,-a],[a,-r],[-a,-r],[-r,-a],[-r,a]];return p.map((q,i)=>F(...q,...p[(i+1)%8],k))},A=oct(.345,.268),pr=LOW?[[.245,-.2],[.245,.245],[.215,.25],[.175,.335],[.137,.34],[.106,.378],[.045,.56],[.015,.8],[0,1.17],[-.002,1.255],[.02,1.29],[0,1.312],[0,1.43],[.055,1.455],[.055,1.485],[.01,1.525]]:
    [[.245,-.2],[.245,.24],[.24,.246],[.215,.248],[.213,.27],[.203,.292],[.185,.31],[.177,.32],[.176,.333],[.14,.337],[.135,.342],[.106,.378],[.075,.44],[.058,.5],[.045,.56],[.027,.683],[.015,.8],[.005,.93],[0,1.17],[-.002,1.257],[.005,1.262],[.018,1.272],[.022,1.288],[.018,1.304],[.005,1.313],[0,1.318],[0,1.425],[.018,1.428],[.03,1.437],[.046,1.447],[.056,1.46],[.058,1.474],[.05,1.492],[.035,1.506],[.022,1.512],[.016,1.522],[.01,1.525]];
  set(MAT.GRANITE,GR);B.bake=true;round(A,pr.map(([d,h])=>[d,g+h]));top(A,g+1.525,.01);B.bake=false;
  const face=h=>{for(let i=1;i<pr.length;i++)if(h<=pr[i][1])return .345+pr[i-1][0]+(pr[i][0]-pr[i-1][0])*(h-pr[i-1][1])/(pr[i][1]-pr[i-1][1]);return .35};
  for(const t of[0,1,-1,2]){const T=(a,b,h)=>t===0?[a,b,g+h]:t===1?[b,-a,g+h]:t===2?[-a,-b,g+h]:[-b,a,g+h];
    // the arch-topped panel each face carries
    const O=[[-.19,t===2?.66:.88],[-.19,1.128],[-.1,1.128]];for(let i=1;i<=6;i++){const c=PI-i*PI/6;O.push([Math.cos(c)*.1,1.128+Math.sin(c)*.068])}O.push([.19,1.128],[.19,t===2?.66:.88]);
    if(t===2){set(P0,[120,124,124]);sheet([O.map(([a,h])=>T(a,face(h)+.006,h)),O.map(([a,h])=>T(a*.9,face(.66)+.008,.665))],1);O.push(O[0])}set(MAT.GRANITE,GR);
    if(!LOW)for(let i=0;i<O.length-1;i++)rod(T(O[i][0],face(O[i][1])+.001,O[i][1]),T(O[i+1][0],face(O[i+1][1])+.001,O[i+1][1]),.0075,5);
    if(t===2){set(P0,[70,66,60]);rod(T(-.15,face(.83)+.02,.83),T(-.15,face(.83)+.02,.88),.018,6);continue}
    set(MAT.GRANITE,[134,133,126]);
    // the ball and its spout
    const q=A[t===0?0:t===1?2:6],m=q.L/2;const ball=[];const nb=LOW?6:12;for(let i=0;i<=nb/2;i++){const e=i*PI/nb*.98;ball.push([...Array(nb+1)].map((_,j)=>{const c=j*2*PI/nb;return T(Math.cos(c)*Math.cos(e)*.073,face(1.11)-.005+Math.sin(e)*.068,1.11+Math.sin(c)*Math.cos(e)*.078)}))}sheet(ball,-1);if(!LOW){set(P0,[96,84,60],12);rod(T(0,face(1.06)+.02,1.055),T(0,face(1.06)+.075,1.035),.011,7);set(MAT.GRANITE,[134,133,126])}
    // the scallop: ribs running from the lip to the neck, its front edge a little lower than its horns
    const n=LOW?10:44,rib=LOW?0:1,ring=(w,d,h,am,lift=0)=>[...Array(n+1)].map((_,i)=>{const c=PI-i*PI/n,z=1+am*rib*(Math.abs(Math.sin(c*5.5+PI/4*0))-.5);return T(Math.cos(c)*w*z,.335+Math.sin(c)*d*z,h+lift*Math.cos(c)**2)});
    sheet([ring(.212,.245,.868,.03,.028),ring(.226,.262,.872,.045,.028),ring(.236,.274,.864,.06,.028),ring(.234,.27,.848,.06,.024),ring(.215,.25,.815,.065,.016),ring(.185,.215,.782,.07,.008),ring(.152,.172,.753,.07),ring(.128,.14,.738,.04)],1);
    sheet([ring(.212,.245,.868,.03,.028),ring(.2,.23,.85,.045,.02),ring(.165,.19,.826,.05,.008),ring(.1,.12,.812,.03),ring(.0,.0,.808,0)],-1,.8);
    sheet([ring(.128,.14,.74,.04),ring(.145,.165,.73,.05),ring(.152,.172,.718,.06),ring(.146,.165,.705,.06),ring(.12,.14,.695,.05),ring(.1,.12,.68,.02),ring(.08,.105,.655,0),ring(.05,.085,.64,0)],1);
    // acanthus under it: a drop in the middle, a leaf curling away each side
    const leaf=(a0,h0,a1,h1,w,up,nn=LOW?3:8)=>{const rows=[];for(let i=0;i<=nn;i++){const e=i/nn,a=a0+(a1-a0)*e+.02*Math.sin(e*PI)*Math.sign(a1-a0||1),h=h0+(h1-h0)*e,ww=w*Math.pow(Math.sin(PI*Math.min(1,.12+e*.88)),.7)*(1+(LOW?0:.14*Math.cos(e*PI*7))),dx=h1-h0,dy=-(a1-a0),l=Math.hypot(dx,dy);rows.push([-1,-.55,-.18,0,.18,.55,1].map((s,j)=>{const aa=a+dx/l*ww*s,hh=h+dy/l*ww*s,z=[.0,.5,.34,.75,.34,.5,0][j]*up*Math.sin(PI*Math.min(1,.2+e*.75));return T(aa,face(hh)+z-.004+(e>.8?(e-.8)*up*2.2:0),hh)}))}sheet(rows,-1)};
    leaf(0,.69,0,.465,.066,.085);for(const s of[-1,1]){leaf(s*.05,.67,s*.165,.47,.045,.05);leaf(s*.07,.685,s*.15,.6,.03,.04)}}
  // setts under it and the dogs' trough behind
  set(MAT.SETT,[120,116,108]);{const Q=R(.95,1.05,0,-.14);round(Q,[[0,g-.2],[0,g+.02]]);top(Q,g+.02)}  set(MAT.GRANITE,[128,124,116]);B.bake=true;const H=R(.34,.13,0,-.74);round(H,[[0,g-.1],[.012,g+.05],[0,g+.118],[-.02,g+.132],[-.045,g+.132],[-.06,g+.1]]);water(S,[56,60,52]);top(H,g+.1,-.055);B.bake=false;S.fence(.58,.58)}

// ---- The granite cattle troughs of the Metropolitan Drinking Fountain & Cattle Trough Association, measured from the scans in Hyde Park (2.8 m, one span) and
// Park Crescent (5 m, two spans): a hollowed monolith on granite blocks, arched up between them. One line places another:
//   trough(ctx,x,y,hd,g,{}) ; o.L length, o.n spans, o.T height of the rim, o.H of the blocks, o.r rounding of its corners in plan, o.c colour, o.water: full,
//   o.fountain: the headstone with its basin at the viewer's left end, o.posts: two bollards on the road side (behind), o.setts: setts under it, o.dog: spans with a
//   dogs' trough on the ground, o.text / o.end: [words,h0,h1,width].. for the long sides / the right end, o.cover: iron hood over the valve (left), o.plate: bronze plate (left end)
export function trough(ctx,x,y,hd,g,o={}){const S=site(ctx,x,y,hd,'base'),{B,P,F,set,R,round,top,sheet,lathe,rod,block}=S,LOW=B.low,L=(o.L||2.78)/2,W=.33,T=o.T||.768,H0=o.H||.33,n=o.n||1,cr=o.r||.022,er=o.r?.03:.014,GR=o.c||[117,119,117],A=LOW?3:7,RUST=[92,66,56],LET=[76,77,74],ou=.47,sp=(2*L-2*ou-(n-1)*.28)/n,bay=Array.from({length:n},(_,i)=>{const a=-L+ou+i*(sp+.28);return[a,a+sp]});B.bake=true;
  if(o.setts){set(MAT.SETT,[112,100,88]);const q=R(L+.42,.85,0,-.12);round(q,[[0,g-.3],[0,g+.012]]);top(q,g+.012)}set(MAT.STUCCO,GR);
  for(let i=0;i<=n;i++){const c=i?i===n?L-.32:bay[i-1][1]+.14:-L+.32;block(i%n?.14:.15,W-.01,g-.25,g+H0+.01,c)}
  for(const i of o.dog||[0]){const[a,b]=bay[i],c=(a+b)/2,w=sp/2,k=o.r?.045:.078,Q=R(w,.3,c),q=R(w-.1,.2,c);round(Q,[[0,g-.2],[0,g+k-.008],[-.008,g+k]]);B.poly(Q.map(f=>f.at(0,0)),[q.map(f=>f.at(0,0))],g+k,1,ctx.triF);const C=[[b-.1,.2],[b-.1,-.2],[a+.1,-.2],[a+.1,.2]];for(let e=0;e<4;e++)sheet([k,k-.046].map(h=>[C[e],C[(e+3)%4]].map(z=>[...z,g+h])),1);set(MAT.PLAIN,[64,54,42]);top(q,g+k-.045);set(MAT.STUCCO,GR)}
  // its outline at any height, rounded corners and all: front left, round by the right end, back and the left end
  const nc=LOW?1:cr>.05?5:1,loop=d=>[[1,1],[1,-1],[-1,-1],[-1,1]].flatMap(([a,b],k)=>Array.from({length:nc+1},(_,i)=>{const t=(k+i/nc)*PI/2;return[a*(L-cr)+(cr-d)*Math.sin(t),b*(W-cr)+(cr-d)*Math.cos(t)]})),rim=(rw,ao)=>sheet(rw.map(([d,h])=>{const q=loop(d);return[...q,q[0]].map(k=>[...k,g+h])}),-1,ao);
  // the long sides, arched up between the blocks and rounded under at the ends
  const E0=Array.from({length:A+1},(_,i)=>{const a=i/A*PI/2;return[-L+cr+.1-Math.cos(a)*.1,H0+.1-Math.sin(a)*.1]}),U=[...E0,...bay.flatMap(([a,b])=>[...Array.from({length:A+1},(_,i)=>{const t=i/A*PI/2;return[a+Math.sin(t)*.02+(1-Math.cos(t))*.09,H0+Math.sin(t)*.095]}),...Array.from({length:A+1},(_,i)=>{const t=(A-i)/A*PI/2;return[b-Math.sin(t)*.02-(1-Math.cos(t))*.09,H0+Math.sin(t)*.095]})]),...E0.map(([a,b])=>[-a,b]).reverse()];
  for(const s of[1,-1]){const f=q=>s>0?q:q.slice().reverse();sheet([f(U).map(([u])=>[u,s*W,g+T-er]),f(U).map(([u,b])=>[u,s*W,g+b])],1);
    for(const[a,b]of bay){sheet([[[a+.11,s*W,g+H0+.095],[b-.11,s*W,g+H0+.095]],[[a+.02,s*.23,g+H0+.008],[b-.02,s*.23,g+H0+.008]]].map(f),1,.6);
      for(const e of[1,-1]){const u=e>0?a:b,q=Array.from({length:A+1},(_,i)=>{const t=i/A*PI/2;return[u+e*(Math.sin(t)*.02+(1-Math.cos(t))*.09),H0+Math.sin(t)*.095]});sheet([q.map(([u,h])=>[u,s*W,g+h]),q.map(()=>[u+e*.02,s*.23,g+H0+.008])],s*e,.6)}}}
  for(const[a,b]of bay)sheet([[[a,.24,g+H0+.008],[b,.24,g+H0+.008]],[[a,-.24,g+H0+.008],[b,-.24,g+H0+.008]]],1,.5);
  // the two ends: straight, then rounded under to the blocks
  {const pr=[[0,T-er],[0,H0+.1],...Array.from({length:A},(_,i)=>{const a=(i+1)/A*PI/2;return[.1-Math.cos(a)*.1,H0+.1-Math.sin(a)*.1]})],half=loop(0).slice(0,2*nc+2);for(const e of[1,-1]){for(const[i,j]of[[0,2],[1,pr.length]])sheet(pr.slice(i,j).map(([d,h])=>half.map(([u,v])=>[e*(u-d),e*v,g+h])),1,j>2?.85:1);sheet([[[e*(L-cr),W,g+H0],[e*(L-.17),W,g+H0]],[[e*(L-cr),-W,g+H0],[e*(L-.17),-W,g+H0]]],e*-1,.5)}}
  rim(LOW?[[0,T-er],[er,T]]:er>.02?[[0,T-.03],[.0023,T-.0185],[.0088,T-.0088],[.0185,T-.0023],[.03,T]]:[[0,T-.014],[.004,T-.004],[.014,T]]);
  const i0=o.fountain?-L+.24:o.cover?-L+.32:-L+.2,i1=o.cover?L-.09:L-.22,wi=.24;B.poly(loop(er).slice().reverse().map(k=>P(...k)),[[[i0,wi],[i1,wi],[i1,-wi],[i0,-wi]].map(k=>P(...k))],g+T,1,ctx.triF);
  // the hollow: steep sides running round into a shallow floor
  const V=LOW?[[.24,0],[.21,.16],[.15,.25],[0,.275]]:[[.24,0],[.236,.01],[.222,.1],[.208,.17],[.19,.22],[.165,.245],[.12,.262],[.06,.272],[0,.275]],VV=[...V.map(([a,d])=>[a,T-d]),...V.slice(0,-1).reverse().map(([a,d])=>[-a,T-d])];
  sheet(VV.map(([v,h])=>[[i0,-v,g+h],[i1,-v,g+h]]),1,p=>.55+.45*Math.max(0,(p[2]-g-T+.278)/.28));for(const[u,s]of[[i0,1],[i1,-1]])sheet([VV.slice(0,V.length).map(([v])=>[u,s*-v,g+T]),VV.slice(0,V.length).map(([v,h])=>[u,s*-v,g+h])],-1,.7),sheet([VV.slice(V.length-1).map(([v])=>[u,s*-v,g+T]),VV.slice(V.length-1).map(([v,h])=>[u,s*-v,g+h])],-1,.7);
  for(let i=1;i<n;i++){const c=bay[i][0]-.14,k=LOW?4:10,dip=v=>T-.004-.118*(1-(v/.24)**2),q=Array.from({length:k+1},(_,j)=>-.24+.48*j/k);sheet([[c-.026,.014],[c-.018,.003],[c,0],[c+.018,.003],[c+.026,.014]].map(([u,d])=>q.map(v=>[u,v,g+dip(v)-d])),-1);for(const e of[1,-1]){const r=q.map(v=>e>0?-v:v);sheet([r.map(v=>[c+e*.026,v,g+dip(v)-.014]),r.map(v=>[c+e*.032,v,g+T-.275])],1,.8)}}
  if(o.water){water(S,[44,54,50]);top(R((i1-i0)/2-.002,.226,(i0+i1)/2,0),g+T-.09)}else{set(P0,[72,56,48]);top(R((i1-i0)/2-.002,.1,(i0+i1)/2,0),g+T-.266)}B.bake=false;
  // ironwork: the plate or grating at the right end, and the hood over the ball valve at the left
  if(o.cover){set(P0,[46,44,44]);const Q=R(.125,.25,-L+.195);round(Q,LOW?[[0,g+T],[-.004,g+T+.04],[-.05,g+T+.068]]:[[.008,g+T],[.008,g+T+.008],[0,g+T+.01],[-.001,g+T+.03],[-.008,g+T+.047],[-.022,g+T+.06],[-.04,g+T+.067],[-.05,g+T+.068]]);top(Q,g+T+.068,-.05);for(let i=0;i<(LOW?1:9);i++)LOW?top(R(.12,.235,L-.21),g+T-.05):block(.008,.236,g+T-.055,g+T-.045,L-.325+i*.029);if(!LOW)for(const e of[-1,1])block(.125,.01,g+T-.06,g+T-.05,L-.21,e*.2)}
  else{set(P0,RUST,12);const Q=R(.075,.245,L-.155);round(Q,[[0,g+T],[0,g+T+.008]]);top(Q,g+T+.008);if(!LOW){rod([L-.17,-.03,g+T+.02],[L-.17,.03,g+T+.02],.012,8);rod([L-.14,0,g+T+.012],[L-.1,0,g+T+.03],.009,6)}}
  const cut=(f,M,t)=>{for(const[w,h0,h1,mw]of t){const e=ctx.txt(w,'sans');if(e)sign(B,f,M-mw/2,M+mw/2,g+h0,g+h1,.005,e,LET)}};
  for(const v of[1,-1])cut(v>0?F(-L,W,L,W):F(L,-W,-L,-W),L,o.text||[['METROPOLITAN DRINKING FOUNTAIN',T-.156,T-.106,1.98],['& CATTLE TROUGH ASSOCIATION',T-.256,T-.206,1.8]]);
  if(o.end){cut(F(L,W,L,-W),W,o.end);if(!LOW){set(P0,[104,92,58],12);rod([L-.01,.01,g+T-.2],[L+.035,.01,g+T-.2],.022,12);rod([L+.03,.01,g+T-.2],[L+.05,.01,g+T-.2],.011,8);rod([L+.035,.01,g+T-.205],[L+.045,.01,g+T-.262],.009,8)}}
  if(o.plate){set(P0,[52,46,42],12);block(.006,.16,g+T-.245,g+T-.055,-L-.005,0);set(P0,[50,50,50]);if(!LOW)rod([-L+.15,.06,g],[-L+.15,.06,g+H0],.016,8)}
  if(o.fountain){set(MAT.STUCCO,GR);B.bake=true;const H=[[.305,T],[.305,.88],[.297,.925],[.277,.965],[.245,.995],[.2,1.02],[.16,1.045],[.132,1.077],[.114,1.115],[.103,1.142],[.09,1.15],[0,1.15]].filter((_,i)=>!LOW||i%2===0||i>=9),th=[[-L+.005,.012],[-L+.017,0],[-L+.228,0],[-L+.24,.012]],off=(i,d)=>{const a=H[Math.max(0,i-1)],b=H[Math.min(H.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[H[i][0]-(b[1]-a[1])/l*d,H[i][1]+(b[0]-a[0])/l*d]};
    for(const s of[1,-1])sheet(H.map((_,i)=>th.map(([u,d])=>{const[v,h]=off(i,d);return[u,s*v,g+h]})).reverse().map(r=>s>0?r:r.slice().reverse()),1);
    for(const[u,d,s]of[[th[0][0],.012,-1],[th[3][0],.012,1]])for(let i=0;i<H.length-1;i++){const a=off(i,d),b=off(i+1,d);sheet([[[u,s*b[0],g+b[1]],[u,-s*b[0],g+b[1]]],[[u,s*a[0],g+a[1]],[u,-s*a[0],g+a[1]]]],1)}
    // its basin, on a bracket; the push tap in a sunk panel; the bronze box behind
    lathe(-L-.005,0,(LOW?[[.11,.66],[.13,.765],[.18,.8],[.172,.85],[.145,.866],[.09,.84],[0,.822]]:[[.125,.764],[.15,.766],[.17,.778],[.181,.8],[.182,.822],[.174,.846],[.16,.861],[.145,.866],[.128,.862],[.105,.848],[.08,.834],[.04,.824],[0,.822]]).map(([r,h])=>[r,g+h]),LOW?14:36);S.drum(8,[[.118,.765],[.118,.728],[.1,.722],[.08,.708],[.062,.685],[.052,.66],[.02,.655],[.001,.655]].reverse().map(([r,h])=>[r,g+h]),.5,1,-L-.005,0);
    B.bake=false;{const f=F(-L+.004,-.3,-L+.004,.3),m=.3,q=[[-.11,.86],[-.11,1],[-.055,1.075],[.055,1.075],[.11,1],[.11,.86]];if(!LOW)for(let i=0;i<5;i++)rod([-L+.0045,q[i][0],g+q[i][1]],[-L+.0045,q[i+1][0],g+q[i+1][1]],.004,4)}
    set(P0,[44,48,46],12);{const n=LOW?8:16,c=(r,d)=>Array.from({length:n+1},(_,i)=>{const a=-i*2*PI/n;return[-L+.005-d,Math.cos(a)*r,g+.965+Math.sin(a)*r]});for(const[a,b]of[[[.001,.016],[.014,.016]],[[.014,.016],[.018,.006]],[[.018,.006],[.036,.006]],[[.036,.006],[.042,0]]])sheet([c(...a),c(...b)],-1)}
    set(P0,[58,48,42],12);const ar=(r,h0,n=LOW?6:12)=>[[-r,h0],...Array.from({length:n+1},(_,i)=>{const a=PI-i*PI/n;return[Math.cos(a)*r,1.0+Math.sin(a)*r]}),[r,h0]],a0=ar(.078,T),u0=-L+.24;sheet([a0.map(([v,h])=>[u0+.052,-v,g+h]),a0.map(([v,h])=>[u0,-v,g+h])],1);for(let i=0;i<a0.length/2-1;i++){const a=a0[i],b=a0[i+1];sheet([[[u0+.052,-b[0]*-1*-1,g+b[1]],[u0+.052,b[0],g+b[1]]],[[u0+.052,-a[0],g+a[1]],[u0+.052,a[0],g+a[1]]]],1)}
    {const Q=R(.085,.235,u0+.1);round(Q,[[0,g+T],[0,g+T+.02],[-.012,g+T+.045],[-.03,g+T+.056],[-.05,g+T+.06]]);top(Q,g+T+.06,-.05)}}
  if(o.posts){set(MAT.STUCCO,GR);B.bake=true;for(const s of[-1,1])lathe(s*(L-.31),-.465,(LOW?[[.128,-.2],[.114,.38],[.085,.47],[0,.52]]:[[.13,-.2],[.126,.05],[.12,.25],[.114,.38],[.107,.43],[.09,.475],[.065,.503],[.035,.516],[0,.52]]).map(([r,h])=>[r,g+h]),LOW?12:24);B.bake=false}
  S.fence(L,W)}

// ---- The Wallace fountain outside Hertford House (Charles Lebourg, 1872): the four women and the scaled dome are the scan (sc_wallace);
// every moulding, the scrolled corners, the sea serpents round their tridents, the plinth and the paving are built to its measure.
export function wallace(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,P,F,set,round,ring,four,lid,sheet,lathe,rod,disc,N}=S,LOW=B.low,IR=LOW?[37,79,80]:[43,90,92],iron=()=>set(P0,IR),h=a=>a.map(([d,k])=>[d,g+k]),s2=Math.SQRT1_2;B.bake=true;
  // the round of paving in the grass
  set(MAT.YORK,[104,110,120]);const q=N(LOW?16:40,1.115);round(q,[[0,g-.15],[0,g+.012]]);lid(q,g+.012);set(P0,[146,142,135]);disc(0,0,.56,g+.016,LOW?14:36);for(let k=0;k<4;k++){const a=PI/4+k*PI/2,c=Math.cos(a),n=Math.sin(a),e=(r,t)=>P(c*r-n*t,n*r+c*t);B.poly([e(.4,-.15),e(1.105,-.15),e(1.105,.15),e(.4,.15)],[],g+.0155,1,ctx.triF)}
  iron();const A=ring(four([[-.11,.315],[.11,.315],[.268,.473],[.473,.268]]));round(A,h([[0,-.1],[0,.205],[-.004,.214],[-.012,.22]]));lid(A,g+.22,-.012);
  const C=ring(four([[-.105,.292],[.105,.292],[.17,.35],[.35,.17]]));round(C,h(LOW?[[0,.22],[0,.3],[-.04,.335],[-.042,.408],[-.06,.418]]:[[0,.22],[0,.294],[-.003,.302],[-.01,.307],[-.024,.312],[-.035,.322],[-.041,.337],[-.042,.345],[-.042,.4],[-.045,.408],[-.052,.411],[-.055,.418]]));lid(C,g+.418,-.055);
  // the shaft: four leaning faces with a raised strip, and a scrolled console on every corner
  for(let k=0;k<4;k++){const r=(a,b)=>{for(let i=0;i<k;i++)[a,b]=[b,-a];return[a,b]},T=(a,b,z)=>[...r(a,b),g+z],fz=z=>.2375-.01*(z-.418)/.612;
    sheet([[T(-.17,fz(1.03),1.03),T(.17,fz(1.03),1.03)],[T(-.17,fz(.418),.418),T(.17,fz(.418),.418)]],1);for(const[a,b,d0,d1]of[[-.076,-.07,0,.01],[-.07,.07,.01,.01],[.07,.076,.01,0]])sheet([[T(a,fz(1.03)+d0,1.03),T(b,fz(1.03)+d1,1.03)],[T(a,fz(.418)+d0,.418),T(b,fz(.418)+d1,.418)]],1,a===-.07?.86:.6);
    for(const e of[-1,1]){const w=[1.03,.418].map(z=>[T(e*.17,fz(z),z),T(e*.17,fz(z)-.07,z)]);sheet(e>0?w:w.map(r=>r.slice().reverse()),1,.8)}
    if(!LOW){ // the trident, with the sea serpent wound round it, head down
      const tube=(pt,d=.62,m=3,nn=5)=>{const C=[];for(let i=0;i<pt.length-1;i++){const a=pt[Math.max(0,i-1)],b=pt[i],c=pt[i+1],e=pt[Math.min(pt.length-1,i+2)];for(let j=0;j<(i===pt.length-2?m+1:m);j++){const t=j/m;C.push([0,1,2].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-e[q])*t*t+(3*b[q]-a[q]-3*c[q]+e[q])*t*t*t)))}}
        sheet(C.map(([x,z,w],i)=>{const a=C[Math.max(0,i-1)],b=C[Math.min(C.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;w=Math.max(w,.0006);return Array.from({length:nn},(_,j)=>{const q=PI*j/(nn-1),e=Math.cos(q)*w;return[...T(x+nx*e,fz(z)+.0085+Math.sin(q)*w*d+.0015,z+nz*e),undefined,undefined,.42+.63*Math.sin(q)]})}),-1,p=>p[5])},
      sm=(a,b)=>{tube(a,b)};
      tube([[0,.885,.0008],[0,.872,.005],[0,.858,.0035],[0,.83,.005],[0,.8,.0042],[0,.7,.0042]],1);for(const e of[-1,1])tube([[e*.033,.884,.0008],[e*.0285,.868,.005],[e*.0255,.858,.0032],[e*.02,.838,.0042],[e*.009,.824,.0055],[0,.817,.005]],1);
      tube([[-.05,.79,.001],[-.036,.787,.006],[-.02,.7875,.0075],[.002,.792,.0088],[.024,.785,.0098],[.039,.768,.0105],[.038,.75,.0108],[.022,.735,.0108],[.002,.722,.0105],[-.01,.714,.009]],.75,3,7);tube([[-.03,.812,.001],[-.03,.8,.0065],[-.018,.789,.005]],.7);tube([[-.05,.768,.001],[-.04,.776,.006],[-.026,.786,.005]],.7);
      tube([[-.012,.752,.008],[-.028,.746,.0105],[-.0355,.731,.0118],[-.028,.713,.013],[-.004,.697,.0142],[.022,.682,.0155],[.041,.664,.0168],[.044,.643,.0185],[.03,.626,.0215],[.012,.61,.026],[.001,.592,.0262],[-.002,.575,.02],[-.002,.561,.0145],[-.002,.551,.009]],.78,4,8);
      for(const e of[-1,1]){tube([[e*.012,.585,.006],[e*.03,.579,.0105],[e*.046,.575,.0095],[e*.06,.566,.0008]],.6);tube([[e*.006,.567,.006],[e*.017,.557,.0062],[e*.025,.547,.0008]],.8);tube([[e*.019-.001,.6,.001],[e*.016-.001,.593,.0052],[e*.014-.001,.586,.001]],3.9)}}
    const D=(t,v,z)=>T((v+t)*s2,(v-t)*s2,z),K=(LOW?[[1.035,.27],[.93,.268],[.75,.276],[.6,.308],[.5,.338],[.455,.341],[.42,.318],[.416,.26]]:[[1.035,.27],[1,.268],[.93,.2675],[.86,.269],[.79,.273],[.73,.28],[.67,.291],[.61,.306],[.56,.322],[.52,.334],[.49,.34],[.465,.342],[.445,.338],[.43,.329],[.42,.316],[.416,.26]]),X=LOW?[[-.052,0],[.052,0]]:[[-.052,-.004],[-.047,0],[-.036,0],[-.033,-.006],[-.008,-.006],[-.0045,.0025],[0,.0045],[.0045,.0025],[.008,-.006],[.033,-.006],[.036,0],[.047,0],[.052,-.004]];
    sheet(K.map(([z,v])=>X.map(([t,d])=>D(t,v+d,z))),1,LOW?1:p=>{const[a,b]=[[p[0],p[1]],[-p[1],p[0]],[-p[0],-p[1]],[p[1],-p[0]]][k],t=Math.abs(a-b)*s2;return t>.007&&t<.034?.68:1});for(const e of[-1,1]){const w=K.map(([z,v])=>e>0?[D(.052,v-.004,z),D(.052,.18,z)]:[D(-.052,.18,z),D(-.052,v-.004,z)]);sheet(w,1)}
    rod(D(-.058,.297,.47),D(.058,.297,.47),.038,LOW?8:18);for(const e of[-1,1]){const n=LOW?8:18,c=(z,o)=>Array.from({length:n+1},(_,i)=>{const a=-e*i*2*PI/n;return D(e*(.058+o),.297+Math.cos(a)*z,.47+Math.sin(a)*z)});sheet([c(.001,.006),c(.012,.005),c(.016,0),c(.038,0)],1)}
    // the shell that heads each console, under a curl
    if(!LOW){const n=28,sh=[0,.35,.7,1].map((e,i)=>Array.from({length:n+1},(_,j)=>{const a=-1.5+3*j/n,rr=e*(.056+.004*Math.abs(Math.cos(a*5.2)));return[...D(Math.sin(a)*rr,.269+.02*Math.sin(Math.PI*Math.min(1,.25+e*.75))+.0035*e*Math.cos(a*10.4),1.012-Math.cos(a)*rr*1.3),undefined,undefined,.5+.3*e+.25*e*Math.cos(a*10.4)]}));sheet(sh,1,p=>p[5]);rod(D(-.03,.285,1.02),D(.03,.285,1.02),.014,10);for(const e of[-1,1])rod(D(e*.026,.29,1.02),D(e*.04,.29,1.02),.019,12);rod(D(0,.27,1.02),D(0,.3,1.014),.012,8)}}
  // neck, frieze with its panels, cornice
  const O=ring(four([[-.143,.268],[.143,.268],[.268,.143]]).filter((_,i)=>i%3!==2)),pan=(R,h0,h1,d,e)=>{for(const f of R){const m=f.L*.31,c=f.L/2;B.box(f,c-m,c+m,g+h0,g+h1,d,d+e)}};
  round(O,h(LOW?[[-.02,1.022],[.006,1.045],[-.002,1.052],[-.002,1.096],[.04,1.13],[.04,1.138],[-.02,1.15]]:[[-.03,1.02],[-.012,1.022],[-.004,1.028],[.004,1.036],[.007,1.043],[.004,1.048],[-.002,1.05],[-.002,1.096],[.003,1.1],[.006,1.106],[.014,1.113],[.024,1.119],[.03,1.126],[.039,1.129],[.041,1.133],[.041,1.1375],[.03,1.142],[-.005,1.148],[-.02,1.15]]));lid(O,g+1.15,-.02);if(!LOW)pan(O,1.054,1.092,-.002,.005);
  // the upper foot: a drum with a ring of leaves, and a flared block under each of the women
  lathe(0,0,(LOW?[[.232,1.15],[.2,1.18],[.176,1.22],[.178,1.245],[.1,1.25]]:[[.234,1.149],[.234,1.162],[.228,1.167],[.21,1.173],[.194,1.184],[.182,1.2],[.176,1.22],[.175,1.236],[.179,1.243],[.177,1.249],[.168,1.252],[.1,1.25],[.05,1.262],[.03,1.285],[0,1.29]]).map(([r,k])=>[r,g+k]),LOW?16:48);
  if(!LOW)for(let k=0;k<4;k++)for(let i=-3;i<=3;i++){const a=PI/4+k*PI/2+i*.145,p=(r,z)=>[Math.cos(a)*r,Math.sin(a)*r,g+z];rod(p(.213,1.173),p(.19,1.19),.0075,6);rod(p(.19,1.19),p(.1775,1.215),.0085,6);rod(p(.1775,1.215),p(.176,1.238),.0095,6)}
  for(const[u,v]of[[0,1],[1,0],[0,-1],[-1,0]]){const w=(a,b)=>S.R(u?b:a,u?a:b,u*.145,v*.145);round(w(.058,.092),h(LOW?[[.016,1.15],[.014,1.168],[-.002,1.215],[.008,1.254],[-.008,1.268]]:[[.016,1.15],[.016,1.163],[.011,1.168],[.004,1.18],[-.001,1.198],[-.003,1.22],[-.003,1.237],[.001,1.241],[.007,1.246],[.0095,1.252],[.007,1.259],[0,1.262],[-.004,1.268],[-.01,1.27]]));const b=S.R(u?.06:.052,u?.052:.06,u*.163,v*.163);round(b,h([[.01,1.27],[0,1.272],[0,1.319],[-.003,1.324]]));lid(b,g+1.324,-.003)}
  // the eight-sided entablature they carry
  const E=ring(four([[-.132,.246],[.132,.246],[.246,.132]]).filter((_,i)=>i%3!==2));lid(E,g+1.915,-.005,-1);round(E,h(LOW?[[-.005,1.915],[.008,1.935],[-.004,1.945],[-.004,1.987],[.044,2.027],[.044,2.036],[-.03,2.055]]:[[-.005,1.915],[.002,1.916],[.008,1.922],[.0095,1.931],[.006,1.939],[-.002,1.943],[-.004,1.947],[-.004,1.985],[.002,1.989],[.008,1.996],[.018,2.001],[.021,2.01],[.033,2.015],[.037,2.022],[.045,2.026],[.046,2.035],[.034,2.04],[.008,2.045],[-.03,2.056]]));lid(E,g+2.055,-.03);
  if(!LOW)for(const f of E)for(const e of[.27,.73]){const c=f.L*e;B.box(f,c-.016,c+.016,g+1.956,g+1.985,-.004,.008);B.box(f,c-.012,c+.012,g+1.949,g+1.957,-.004,.005)}
  // the museum's two small plates
  for(const[u,v,a,w,t,c]of[[0,.325,0,.062,.19,[98,34,40]],[.395,.395,PI/4,.095,.2,[40,38,40]]]){const k=Math.cos(a),n=Math.sin(a),p=(s,d,z)=>[u+k*s+n*d,v-n*s+k*d,g+z];set(P0,c);sheet([[p(-w,.005,t),p(w,.005,t)],[p(-w,.055,.016),p(w,.055,.016)]],1);sheet([[p(-w,-.01,t),p(w,-.01,t)],[p(-w,.005,t),p(w,.005,t)]],1);for(const e of[-1,1])sheet(e>0?[[p(w,.005,t),p(w,-.01,t)],[p(w,.055,.016),p(w,-.01,.016)]]:[[p(-w,-.01,t),p(-w,.005,t)],[p(-w,-.01,.016),p(-w,.055,.016)]],1)}
  B.bake=false;S.fence(.33,.33)}

const WL=[[.027,.12,.125,1],[.08,.25,.245,.55],1,150],WA=[-2093.5,820.5],WH=163;
// ---- The garden wall of St James's Piccadilly with its pair of drinking fountains, built to the scan's measure: brick piers and scooped panels towards the
// garden, old ledger stones and wall monuments set in the back of it, towards the passage.
export function jameswall(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,P,F,set,R,round,top,block,sheet,rod,disc,ring,lid,wall}=S,LOW=B.low,ST=[142,138,127],SD=[96,96,84],BR=[114,74,62],SL=[160,158,150],IR=[40,46,46],stone=(c=ST)=>set(MAT.STUCCO,c),brick=()=>set(MAT.BRICK,BR),h=a=>a.map(([d,k])=>[d,g+k]),W=.19,V=.29,K=-.21,PK=-.31;B.bake=true;
  const PI4=[[-5.46,-4.76],[-2.115,-1.425],[1.495,2.185],[5.13,5.85]],out=ring([...PI4.flatMap(([a,b],i)=>[...(i?[[a,W]]:[]),[a,V],[b,V],...(i<3?[[b,W]]:[])]),...PI4.slice().reverse().flatMap(([a,b],i)=>[...(i?[[b,K]]:[]),[b,PK],[a,PK],...(i<3?[[a,K]]:[])])]);
  brick();round(out.filter((_,i)=>i!==4&&i!==8),h([[.042,-1.3],[.042,.2],[0,.265],[0,2.035]]));for(const i of[4,8]){const q=out[i];B.mould(q,0,q.L,h([[.042,-1.3],[.042,.2],[0,.265],[0,.9]]));B.panel(q,0,.1,g+.9,g+1.6);B.panel(q,q.L-.1,q.L,g+.9,g+1.6);B.panel(q,0,q.L,g+1.6,g+2.035)}stone(SD);round(out,h(LOW?[[0,2.03],[.05,2.035],[.05,2.2],[.02,2.27],[-.06,2.29]]:[[0,2.03],[.05,2.035],[.052,2.05],[.052,2.19],[.047,2.215],[.033,2.243],[.012,2.262],[-.02,2.274],[-.06,2.28]]));lid(out,g+2.28,-.06);
  // the piers towards the garden: a lower stage of brick, a moulded stone base and a moulded cap; the gate pier has them all round
  const base=LOW?[[.05,.5],[.065,.53],[.05,.585],[.02,.635],[0,.68]]:[[.05,.495],[.058,.5],[.064,.515],[.065,.53],[.06,.548],[.048,.553],[.048,.57],[.056,.577],[.057,.592],[.05,.604],[.036,.61],[.026,.622],[.014,.64],[.005,.66],[0,.685]],low=[[.092,-.3],[.092,.215],[.05,.275],[.05,.5]];
  for(const[c,w,d,v]of[[-5.11,.35,.3,-.01],[-1.77,.345,.19,.1],[1.84,.345,.19,.1],[5.49,.36,.19,.1]]){const Q=R(w,d,c,v);brick();round(Q,h(low));stone();round(Q,h(base));if(c<5){const C=R(w+.045,d,c,v+.03+(c<-5?-.03:0));stone(SD);round(C,h(LOW?[[.003,2.04],[.003,2.2],[.035,2.245],[.035,2.285]]:[[.003,2.04],[.003,2.19],[.01,2.195],[.014,2.21],[.026,2.23],[.034,2.245],[.036,2.265],[.03,2.287]]));top(C,g+2.287,.03)}}
  for(const u0 of[-1.77,1.84]){if(!LOW){brick();for(const e of[-1,1])for(const[a,b]of[[.685,.94],[1.72,2.035]])rod([u0+e*.328,V-.012,g+a],[u0+e*.328,V-.012,g+b],.022,8)}
    // the stone niche
    stone();const Z=V+.012,wd=k=>{const p=[[.9,.31],[1.12,.31],[1.13,.3],[1.145,.283],[1.158,.27],[1.172,.262],[1.5,.262],[1.513,.272],[1.525,.286],[1.54,.3],[1.55,.31],[1.697,.31],[1.84,.001]];let i=0;while(i<p.length-2&&k>p[i+1][0])i++;const a=p[i],b=p[i+1];return a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(k-a[0])/(b[0]-a[0])))},ho=k=>k<1.415?.14:k<1.555?Math.sqrt(Math.max(0,.14*.14-(k-1.415)**2)):0,HH=[.9,1.12,...(LOW?[1.17,1.415,1.5,1.54,1.555]:[1.13,1.145,1.158,1.172,1.415,1.45,1.48,1.5,1.513,1.525,1.54,1.55,1.555]),1.697,1.84].reverse();
    sheet(HH.map(k=>[[u0-wd(k),Z,g+k],[u0-ho(k),Z,g+k]]),1);sheet(HH.map(k=>[[u0+ho(k),Z,g+k],[u0+wd(k),Z,g+k]]),1);for(const e of[-1,1]){const q=HH.filter(k=>k<1.7).map(k=>e>0?[[u0+wd(k),Z,g+k],[u0+wd(k),W,g+k]]:[[u0-wd(k),W,g+k],[u0-wd(k),Z,g+k]]);sheet(q,1)}
    const m=LOW?6:14;sheet([1.555,1.55,1.535,1.51,1.475,1.44,1.415,1.2,1,.9].map(k=>Array.from({length:m+1},(_,i)=>{const t=PI-i*PI/m,r=ho(k);return[u0+Math.cos(t)*r,Z-Math.sin(t)*.125*r/.14,g+k]})),1,p=>.5+.5*Math.max(0,(p[1]-Z+.125)/.125));
    // the raking pediment over it, returned at the ends
    const rk=LOW?[[0,0],[.03,.04],[.04,.085],[.1,.1],[.125,.125],[.145,.125],[.15,-.02]]:[[0,0],[.008,.026],[.02,.036],[.034,.038],[.036,.07],[.044,.078],[.072,.082],[.076,.092],[.09,.096],[.105,.106],[.12,.12],[.126,.128],[.145,.128],[.15,.118],[.152,-.02]],cv=rk.map(([k,d])=>{const e=.37+Math.max(0,d),q=s=>[u0+s*e,Z+d,g+1.833+k-e*.46];return[q(-1),[u0,Z+d,g+1.833+k],q(1)]}).reverse();for(const[i,j]of[[0,1],[1,2]])sheet(cv.map(r=>[r[i],r[j]]),1);for(const s of[-1,1])sheet(cv.map(r=>{const a=r[s<0?0:2],b=[a[0],W-.02,a[2]];return s<0?[b,a]:[a,b]}),1);
    sheet([[u0-.37,u0,u0+.37].map(u=>[u,Z,g+1.833-Math.abs(u-u0)*.46]),[u0-.37,u0,u0+.37].map(u=>[u,W-.02,g+1.833-Math.abs(u-u0)*.46])],1,.6);
    // the half-round basin
    const bw=LOW?[[.02,.8],[.2,.85],[.335,.925],[.38,.96],[.34,1.01],[.17,.925],[.02,.912]]:[[.02,.798],[.1,.812],[.17,.834],[.235,.865],[.295,.902],[.33,.926],[.348,.932],[.352,.942],[.368,.948],[.379,.96],[.383,.975],[.38,.991],[.37,1.003],[.352,1.01],[.33,1.01],[.29,.992],[.24,.962],[.2,.938],[.16,.92],[.02,.912]],bn=LOW?12:28;sheet(bw.map(([r,k])=>Array.from({length:bn+1},(_,i)=>{const t=i/bn*PI;return[u0+Math.cos(t)*r,W+Math.sin(t)*r*.955,g+k]})),1,p=>p[2]-g<.94&&p[2]-g>.905&&Math.hypot(p[0]-u0,p[1]-W)<.26?.7:1);
    // a beast's mask for a spout, the drain, the grating in the foot of the pier
    set(P0,[98,90,66],12);B.bake=false;if(!LOW){S.lathe(u0,Z-.085,[[0,g+1.185],[.02,g+1.18],[.033,g+1.16],[.034,g+1.14],[.024,g+1.118],[.014,g+1.1],[0,g+1.098]],12);rod([u0,Z-.085,g+1.14],[u0,Z-.045,g+1.105],.012,8);for(const e of[-1,1])rod([u0+e*.02,Z-.07,g+1.16],[u0+e*.03,Z-.075,g+1.19],.009,6);set(P0,[40,40,38]);disc(u0,V+.06,.03,g+.9135,12)}
    B.bake=true;set(P0,[74,72,70]);const gr=F(u0-.11,V+.0515,u0+.11,V+.0515);B.panel(gr,0,.22,g+.3,g+.498);if(!LOW){set(P0,[92,88,84]);for(let i=0;i<9;i++)B.box(gr,0,.22,g+.306+i*.0215,g+.316+i*.0215,0,.008,'ftb')}}
  // the scooped panels, two of them faced with stone
  for(const[a,b,z]of[[-4.38,-2.47,0],[-1.05,1.13,1],[2.56,4.76,1]]){const n=LOW?3:7,oct=(a,b,l,t,r)=>[[b,t,1,1],[b,l,1,-1],[a,l,-1,-1],[a,t,-1,1]].flatMap(([u,k,eu,ek],q)=>{const A=Array.from({length:n+1},(_,i)=>{const w=i/n*PI/2;return[u-eu*Math.sin(w)*r,k-ek*Math.cos(w)*r]});return q%2?A:A.slice().reverse()}),face=(L,v,nx)=>{const id=L.map(([u,k])=>{const p=P(u,v),q=F(0,0,1,0);return B.v(p[0],p[1],g+k,q.nx,q.ny,0,u,g+k,1/2048,1/2048)});for(const t of ctx.triF(L,[])){const A=L[t[0]],b2=L[t[1]],C=L[t[2]],o=(b2[0]-A[0])*(C[1]-A[1])-(b2[1]-A[1])*(C[0]-A[0]);o>0?B.tri(id[t[0]],id[t[1]],id[t[2]]):B.tri(id[t[0]],id[t[2]],id[t[1]])}};
    brick();const L=oct(a,b,.66,1.69,.18),v=W+.068;face(L,v);for(let i=0;i<L.length;i++){const p=L[i],q=L[(i+1)%L.length];sheet([[[...[p[0],W],g+p[1]],[q[0],W,g+q[1]]],[[p[0],v,g+p[1]],[q[0],v,g+q[1]]]],1)}
    block((b-a)/2-.17,.05,g+1.688,g+1.708,(a+b)/2,W+.04);if(z){stone(SL);const c=oct(a+.155,b-.155,.84,1.6,.14);face(c,v+.004);if(!LOW){stone([118,115,106]);const f=F(a+.42,v+.009,b-.42,v+.009),l=b-a-.84;for(const[q,w,i,j]of[[0,l,1.45,1.458],[0,l,1,1.008],[0,.008,1,1.458],[l-.008,l,1,1.458]])B.panel(f,q,w,g+i,g+j)}}}
  // the back of the wall: ledger stones and monuments from the churchyard
  const T=(a,b,l,t,d=.035,c=SL,worn=0)=>{stone(c);const f=F(-a,K,-b,K),w=b-a;B.box(f,0,w,g+l,g+t,-.03,d,'flrtb');if(worn&&!LOW){const R=rng(a*97|0);stone(c.map(k=>k*.88));for(let k=t-.13;k>l+.3;k-=.052){if(R()<.12)continue;const m=w*(.05+R()*.1);for(let q=m;q<w-m-.05;){const e=Math.min(w-m,q+.04+R()*.13);B.panel(f,q,e,g+k,g+k+.02,d+.003);q=e+.022}}}};for(const q of[[-4.95,-4.2,1.22,1.97,.025],[-4.92,-4.22,.4,1.21,.03],[-3.1,-2.37,1.035,1.94,.03,[146,142,130],1],[-3.17,-2.3,.38,1.03,.05],[-1.33,-.755,.58,1.53,.05],[-.75,-.075,.35,1.72,.06,SL,1],[-.07,.645,.33,1.9,.06,[112,106,93],1],[.655,1.29,.56,1.49,.055,[158,150,131]],[2.1,2.695,.32,1.15,.05],[2.705,3.3,.32,1,.05],[3.31,3.91,.32,1,.05],[3.92,4.52,.32,1,.05],[2.72,2.84,1.15,1.21,.07],[3.43,3.53,1.15,1.21,.07]])T(...q);
  for(const[a,b,l,t,D]of[[-2.0,-1.7,1.02,1.47,.1],[1.58,1.9,.98,1.45,.1]]){set(P0,[44,50,54],12);B.box(F(-a,K-D,-b,K-D),0,b-a,g+l,g+t,-.03,.012,'flrtb')}set(P0,[112,40,44]);B.box(F(-5.09,PK,-5.4,PK),0,.31,g+1.14,g+1.35,-.03,.012,'flrtb');
  {const f=F(4.04,K,3.29,K),pd=(f,c,w,h0,h1,d)=>{for(const[i,j]of[[0,1],[1,2]]){const q=[[c-w,h0],[c,h1],[c+w,h0]];const A=f.at(q[i][0],0),Z2=f.at(q[j][0],0),G=new Frame([A,Z2]);G.R=null;const k=(q[j][1]-q[i][1])/(q[j][0]-q[i][0]);B.q(f,[q[i][0],g+h0-.0,d],[q[j][0],g+h0,d],[q[j][0],g+q[j][1],d],[q[i][0],g+q[i][1],d],[0,0,1],'p');B.q(f,[q[i][0],g+q[i][1],d],[q[j][0],g+q[j][1],d],[q[j][0],g+q[j][1],-.03],[q[i][0],g+q[i][1],-.03],[-k/Math.hypot(1,k),1/Math.hypot(1,k),0],'t')}};
    stone();B.box(f,0,.75,g+1.37,g+1.9,-.03,.05,'flrtb');B.mould(f,-.02,.77,h([[.05,1.84],[.075,1.845],[.08,1.865],[.1,1.875],[.1,1.9],[-.02,1.9]]));pd(f,.375,.395,1.9,2,.07);stone(SL);B.box(f,.07,.68,g+1.42,g+1.83,.05,.062,'flrtb');
    const f2=F(4,K,3.3,K);stone();const tr=[[.11,.59],[.59,.59],[.66,.97],[.04,.97]];B.q(f2,...tr.map(([u,k])=>[u,g+k,.09]),[0,0,1],'p');for(const[i,j]of[[1,2],[3,0]])B.q(f2,[tr[i][0],g+tr[i][1],.09],[tr[i][0],g+tr[i][1],-.03],[tr[j][0],g+tr[j][1],-.03],[tr[j][0],g+tr[j][1],.09],[i<2?1:-1,0,0],'p');B.box(f2,.09,.61,g+.55,g+.6,-.03,.105,'flrtb');B.box(f2,-.02,.72,g+.97,g+1.02,-.03,.12,'flrtb');pd(f2,.35,.3,1.02,1.16,.1);for(const c of[.03,.67])B.box(f2,c-.035,c+.035,g+1.02,g+1.12,-.03,.1,'flrt');
    const f3=F(-3.72,K,-4.53,K);stone();B.box(f3,0,.81,g+1.2,g+1.74,-.03,.055,'flrtb');stone(SL);B.box(f3,.07,.74,g+1.26,g+1.69,.055,.062,'flrtb');stone();const n=LOW?6:14;let pr=null;for(let i=0;i<=n;i++){const t=i/n,q=[.06+.69*t,1.74+.12*Math.sin(PI*t)**.7];if(pr){B.q(f3,[pr[0],g+1.74,.045],[q[0],g+1.74,.045],[q[0],g+q[1],.045],[pr[0],g+pr[1],.045],[0,0,1],'p');const k=(q[1]-pr[1])/(q[0]-pr[0]),l=Math.hypot(1,k);B.q(f3,[pr[0],g+pr[1],.045],[q[0],g+q[1],.045],[q[0],g+q[1],-.03],[pr[0],g+pr[1],-.03],[-k/l,1/l,0],'t')}pr=q}if(!LOW)for(const e of[-1,1])for(const[c,r,k]of[[.16,.035,1.785],[.29,.045,1.79]])for(let i=0;i<9;i++){const a=i*.7,b=a+.7,z=e*c+.405,q=(a,r)=>{const p=f3.at(z+Math.cos(a)*r*e,.05);return[p[0],p[1],g+k+Math.sin(a)*r]},A=q(a,r*(1-i*.09)),C=q(b,r*(1-i*.09-.09)),m=f3.at(0,0),loc=w=>{const dx=w[0]-x,dy=w[1]-y,t=F(0,0,1,0);return[dx*t.tx+dy*t.ty,dx*t.nx+dy*t.ny,w[2]]};rod(loc(A),loc(C),.009,5)}}
  // flagstones along the garden side
  {set(MAT.YORK,[150,146,136]);const r=[1.7,.9,.2].map(v=>Array.from({length:29},(_,i)=>{const u=-5.5+i*.405,q=P(u,v);return[u,v,ctx.GH(...q)+.05,u,v]}));sheet(r,-1);sheet([r[0],r[0].map(([u,v,k])=>[u,v,k-.15])],1)}brick();
  // the low block at the foot of the end pier, with its slate
  brick();block(.36,.1,g-1.3,g+.9,5.46,PK-.09);stone(SD);block(.375,.115,g+.9,g+.95,5.46,PK-.09);set(P0,[50,56,58],12);B.box(F(5.74,PK-.19,5.2,PK-.19),0,.54,g-.07,g+.86,-.02,.012,'flrtb');B.bake=false;
  // the iron gate pier on its stone, and the leaf that hangs from it, standing open
  stone();B.bake=true;block(.27,.2,g-.4,g+.2,-5.84,0);B.bake=false;set(P0,IR);for(const[w,d]of[[.2,.15]]){for(const k of[.24,1.1,1.28,2.2])block(w,d,g+k-.018,g+k+.018,-5.84,0);const n=LOW?3:5;for(let i=0;i<=n;i++)for(const e of[-1,1])rod([-5.84-w+2*w*i/n,e*d,g+.2],[-5.84-w+2*w*i/n,e*d,g+2.2],i%n?.011:.018,LOW?4:6);for(const e of[-1,1])for(const t of LOW?[0]:[-.33,.33])rod([-5.84+e*w,t*d,g+.2],[-5.84+e*w,t*d,g+2.2],.011,6);for(const a of[-1,1])for(const e of[-1,1])S.lathe(-5.84+a*w,e*d,[[.02,g+2.2],[.03,g+2.23],[.012,g+2.26],[.02,g+2.29],[0,g+2.34]],LOW?5:8)}
  {const u=-6.13,v1=1.12;rod([u,0,g+.03],[u,0,g+2.33],.022,LOW?5:8);S.lathe(u,0,[[.022,g+2.3],[.04,g+2.34],[.03,g+2.38],[.045,g+2.43],[0,g+2.5]],LOW?6:10);for(const k of[.24,1.1,1.28,2.1])rod([u,0,g+k],[u,v1,g+k],.016,LOW?4:6);rod([u,v1,g+.06],[u,v1,g+2.15],.018,LOW?4:6);for(let i=1;i<(LOW?5:10);i++){const v=v1*i/(LOW?5:10);rod([u,v,g+.24],[u,v,g+2.24],.0095,LOW?4:5)}for(const k of[1.1,1.28])rod([u,0,g+k],[-6.04,0,g+k],.014,5)}
  wall(-6.04,V,5.85,V);wall(5.85,V,5.85,PK-.19);wall(5.85,PK-.19,-6.04,PK);wall(-6.04,PK,-6.04,V);wall(-6.13,0,-6.13,1.12)}

// Park Crescent's: twice as long, in memory of P.E.
const LONG={L:4.98,n:2,T:.64,H:.25,r:.08,dog:[1],cover:1,plate:1,text:[['METROPOLITAN DRINKING FOUNTAIN & CATTLE TROUGH ASSOCIATION',.487,.573,4.58]],end:[['IN MEMORIAM',.5,.545,.45],['P.  E.',.385,.437,.17]]};

const SO=[694.08,158.15],SH=348.8;
// A rock-faced stone: its face pitched off in broad chips inside straight margins. Corners given as [u,v] along the foot, h0..h1, standing out by d.
const rocky=(S,a,b,h0,h1,d,seed=1,nx=9,ny=5,m=.12)=>{const R=rng(seed*7919),L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-t[1],t[0]],W=[...Array(5)].map((_,i)=>{const w=R()*PI,f=(1.6+i*1.3)/Math.max(.25,h1-h0);return[Math.cos(w)*f*.6,Math.sin(w)*f,R(),1/(1+i*.8)]}),tri=k=>Math.abs((k-Math.floor(k))*2-1),z=(s,h)=>{let k=0,e=0;for(const[x,y,o,w]of W){k+=tri(x*s+y*h+o)*w;e+=w}return .35+.65*k/e};if(S.B.low){nx=Math.ceil(nx/3);ny=Math.ceil(ny/2)}
  S.sheet([...Array(ny+1)].map((_,j)=>{const q=j/ny,h=h0+(h1-h0)*q;return[...Array(nx+1)].map((_,i)=>{const p=i/nx,s=L*p,e=Math.min(1,Math.min(Math.min(s,L-s),Math.min(h-h0,h1-h))/Math.max(.001,m*(h1-h0)));const k=(h1-h0)*.07*(R()-.5)*(i&&i<nx&&j&&j<ny?1:0),w=d*z(s,h)*Math.sqrt(Math.max(0,e));return[a[0]+t[0]*(s+k)+n[0]*w,a[1]+t[1]*(s+k)+n[1]*w,h+k]})}),-1,q=>.72+.28*Math.min(1,((q[0]-a[0])*n[0]+(q[1]-a[1])*n[1])/Math.max(.001,d*.6)))};

// A rough boulder set in a low wall: from a to b along the wall, its middle at v, d deep each way, lo..hi; broad chipped planes, rounded where stones meet.
const boulder=(S,a,b,v,d,lo,hi,seed,col)=>{const R=rng(seed*7919+11),L=S.B.low,nu=L?4:9,nt=L?5:11,W=[...Array(6)].map((_,i)=>{const q=[R()-.5,R()-.5,R()-.5],l=Math.hypot(...q),f=(2.2+i*1.9);return[q[0]/l*f,q[1]/l*f,q[2]/l*f,R(),.05/(1+i*.75)]}),tri=k=>Math.abs((k-Math.floor(k))*2-1)-.5,sg=(k,p)=>Math.sign(k)*Math.abs(k)**p;S.set(MAT.STUCCO,col);
  const Q=[...Array(nt+1)].map((_,j)=>{const t=-.12+j/nt*1.0,A=t*PI;return[...Array(nu+1)].map((_,i)=>{const x=i/nu*2-1,pin=Math.pow(Math.max(0,1-Math.abs(x)**5),.4)*.62+.38,c=sg(Math.cos(A),.55)*d*pin,z=sg(Math.sin(A),.6),h=z>0?lo+(hi-lo)*(.35+.65*z*(.86+.14*pin)):lo+(hi-lo)*.35*(1+z);let k=0;const p=[(a+b)/2+x*(b-a)/2,v+c,h];for(const w of W)k+=tri(p[0]*w[0]+p[1]*w[1]+p[2]*w[2]+w[3])*w[4]*1.5;return[p[0]+x*k*.3,p[1]+sg(Math.cos(A),1)*k*1.3,h+Math.max(0,z)*k]})});
  for(let j=0;j<nt;j++)for(let i=0;i<nu;i++)S.sheet([[Q[j][i],Q[j][i+1]],[Q[j+1][i],Q[j+1][i+1]]],-1,q=>.6+.4*Math.min(1,(q[2]-lo)/(hi-lo)*1.4))};

// ---- Lady Henry Somerset's memorial, Temple Gardens: the girl with the bowl and her rocks are the scan; the paving, the plaque and the bed's low wall are built.
export function somerset(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'base'),{B,P,F,set,sheet,wall}=S,LOW=B.low;B.bake=true;
  const flat=(u0,u1,v0,v1,dh,m,c)=>{set(m,c);const nu=Math.max(1,Math.round((u1-u0)/.7)),nv=Math.max(1,Math.round((v1-v0)/.7));sheet([...Array(nv+1)].map((_,j)=>[...Array(nu+1)].map((_,i)=>{const u=u0+(u1-u0)*i/nu,v=v1+(v0-v1)*j/nv;return[u,v,Math.max(g-.05,ctx.GH(...P(u,v)))+dh,u,v]})),-1)};
  // gravel apron, the dark tile margin in three runs, the flagstones inside it
  flat(-1.5,1.52,-.6,1.75,.025,MAT.PLAIN,[118,106,84]);
  for(const q of[[-.83,-.725,-.42,1.131],[.745,.85,-.42,1.131],[-.725,.745,1.01,1.131]])flat(...q,.042,MAT.PLAIN,[62,62,68]);flat(-.725,.745,.3,1.01,.045,MAT.YORK,[118,118,100]);
  if(!LOW){set(MAT.PLAIN,[44,44,50]);const q=(u,v,w)=>{const a=P(u,v);B.poly([P(u-w,v),P(u,v-w),P(u+w,v),P(u,v+w)],[],ctx.GH(...a)+.046,1,ctx.triF)};for(let i=0;i<13;i++)q(-.66+i*.111,1.07,.022);for(let i=0;i<12;i++)for(const u of[-.778,.798])q(u,-.35+i*.118,.022)}
  // the drain
  {const h=Math.max(...[[-.06,1.04],[.25,1.33],[.25,1.04],[-.06,1.33]].map(q=>ctx.GH(...P(...q))))+.046;set(P0,[20,20,20]);B.panel;B.poly([P(-.064,1.04),P(.252,1.04),P(.252,1.33),P(-.064,1.33)],[],h,1,ctx.triF);set(P0,[72,68,66]);if(!LOW){for(let i=0;i<8;i++){const u=-.064+i*.0425;B.poly([P(u,1.05),P(u+.018,1.05),P(u+.018,1.32),P(u,1.32)],[],h+.006,1,ctx.triF)}for(const v of[1.04,1.31])B.poly([P(-.064,v),P(.252,v),P(.252,v+.02),P(-.064,v+.02)],[],h+.006,1,ctx.triF)}}
  // rain in the rock basin
  water(S,[40,46,42]);B.poly([P(-.17,.55),P(.2,.55),P(.22,.68),P(.14,.79),P(-.08,.79),P(-.18,.7)],[],g+.205,1,ctx.triF);
  // the bronze plaque, leaning back with the rock
  {const A=[-.2,.348],Z=[.202,.334],h0=.971,h1=1.214,lean=-.2,q=F(...A,...Z),T=(a,b,l,t,d)=>{const at=(s,h)=>[A[0]+(Z[0]-A[0])*s,A[1]+(Z[1]-A[1])*s+(h-1.09)*lean+d,g+h];return[[at(a,t),at(b,t)],[at(a,l),at(b,l)]]};set(P0,[56,52,50],12);sheet(T(0,1,h0,h1,.012),1);set(P0,[46,43,42]);const o=T(0,1,h0,h1,.012),i=T(0,1,h0,h1,-.03);sheet([i[0],o[0]],1);sheet([o[1],i[1]],1);sheet([[i[0][0],o[0][0]],[i[1][0],o[1][0]]],1);sheet([[o[0][1],i[0][1]],[o[1][1],i[1][1]]],1);
    if(!LOW)for(const[t,c,h,w]of[['FROM CHILDREN OF THE',1.196,.017,.16],['LOYAL TEMPERANCE LEGION',1.172,.02,.29],['IN MEMORY OF',1.149,.014,.11],['WORK DONE FOR THE TEMPERANCE CAUSE BY',1.126,.018,.37],['LADY HENRY SOMERSET',1.094,.028,.33],['PRESIDENT',1.063,.014,.13],['OF THE NATIONAL BRITISH WOMENS',1.04,.019,.37],['TEMPERANCE ASSOCIATION INCORPORATED',1.016,.018,.37],['I WAS THIRSTY AND YE GAVE ME DRINK',.99,.018,.36]]){const e=ctx.txt(t,'serif');if(!e)continue;const k=(c-1.09)*lean+.0125,f=F(A[0],A[1]+k,Z[0],Z[1]+k);sign(B,f,f.L/2-w/2,f.L/2+w/2,g+c-h/2,g+c+h/2,.005,e,[150,126,92])}}
  // the bed's rough wall carries on either side: boulders bedded against each other, and the earth behind them
  for(const e of[-1,1]){let u=.9,r=3;while(u<3.7){const w=.34+.2*Math.abs(Math.sin(u*9+e)),h=.5-.07*Math.sin(u*5+e*2)-Math.max(0,u-2.6)*.16,a=e>0?u:-u-w;boulder(S,a-.03,a+w+.03,-.62,.19,ctx.GH(...P(a+w/2,-.5))-.12,g+h,r++ +e*20,[122,118,109].map(k=>k+12*Math.sin(u*7)));u+=w}wall(e*.7,-.42,e*3.8,-.42)}
  {set(MAT.PLAIN,[58,48,37]);const n=8,row=(v,f)=>[...Array(n+1)].map((_,i)=>{const u=-3.7+i*7.4/n;return[u,v-.25*Math.sin(i*PI/n),f(u)]});sheet([row(-1.5,u=>ctx.GH(...P(u,-1.7))-.05),row(-1.0,u=>g+.36-Math.max(0,Math.abs(u)-2.4)*.2),row(-.5,u=>g+.4-Math.max(0,Math.abs(u)-2.4)*.2)],1)}
  wall(-.72,-.45,-.72,.45);wall(-.72,.45,.75,.45);wall(.75,.45,.75,-.45);wall(-.42,.95,.42,.95);wall(-.42,.95,-.42,.45);wall(.42,.95,.42,.45)}

// ---- Sir Augustus Harris memorial fountain, Theatre Royal: everything cut with a rule or a mould is built from the scan's measurements; the rock-faced
// granite, the two cherubs, the lion and the bust are the scan itself (see SC).
const HA=[137.395,333.7],HD=210.03;
export function harris(ctx,x,y,hd,g){const S=site(ctx,x,y,hd,'hi'),{B,P,F,set,R,round,top,block,lathe,sheet,rod,disc,ring,lid,wall}=S,LOW=B.low,GR=[136,112,106],GP=[112,98,94],RD=[118,66,55],BZ=[50,54,60],PS=[150,140,134],h=a=>a.map(([d,k])=>[d,g+k]),W=-.13,
  gr=(c=GR)=>set(MAT.STUCCO,c),red=()=>set(MAT.STUCCO,RD),bz=(c=BZ)=>set(P0,c),bands=(L,k)=>{for(let i=0;i<L.length-1;i++)sheet(L.slice(i,i+2),k)};B.bake=true;
  const na=LOW?10:22,bow=(w,d,z)=>{const r=(w*w+d*d)/(2*d),m=Math.asin(w/r);return[...Array(na+1)].map((_,i)=>{const a=-m+2*m*i/na;return[Math.sin(a)*r,z+d-r+Math.cos(a)*r]})},
    foot=ring([...bow(.56,.225,.585).slice(0,-1).map(q=>q),[.56,.585],[1.035,.585],[1.035,W],[-1.035,W],[-1.035,.585]]);
  // granite: plinth, moulding and the sunk joint; then the cores behind the rock faces
  gr(GP);round(foot,h(LOW?[[.065,-.3],[.065,.29],[0,.39],[-.02,.415],[-.02,.44]]:[[.065,-.3],[.065,.29],[.05,.297],[.05,.318],[.036,.322],[.03,.34],[.02,.345],[.018,.365],[0,.385],[-.022,.392],[-.022,.44]]));
  gr();round(foot,h([[-.012,.43],[-.012,.68],[-.03,.69],[-.03,.715]]));
  // basin: rim moulding, level top, the shallow dished bed
  {const rim=ring([...bow(.585,.245,.6).slice(0,-1),[.585,.6],[.585,.3],[-.585,.3],[-.585,.6]]),N=na;gr(GP);for(let i=0;i<N;i++)B.mould(rim[i],0,rim[i].L,h(LOW?[[-.05,.69],[-.035,.72],[0,.76],[0,.79]]:[[-.06,.69],[-.045,.7],[-.042,.718],[-.03,.722],[-.018,.742],[-.004,.752],[0,.758],[0,.782],[-.006,.79]]));
    const o=bow(.58,.24,.6),q=bow(.47,.19,.52),back=.15,low=.765,T=o.map((_,i)=>{const a=o[i],b=q[i];return[[...a,g+.79],[a[0]+(b[0]-a[0])*.92,a[1]+(b[1]-a[1])*.92,g+.792],[...b,g+low],[b[0]*.9,back,g+low]]});sheet(T,1);
    for(const e of[-1,1])sheet([[[e*.58,.6,g+.79],[e*.47,.52,g+low]],[[e*.52,.3,g+.79],[e*.47,.3,g+low]],[[e*.52,.15,g+.79],[e*.47,.15,g+low]]],e);
    if(!LOW){set(MAT.STUCCO,[104,94,92]);const a=bow(.45,.175,.505),b=bow(.41,.15,.47);sheet(a.map((p,i)=>[[...p,g+low+.004],[...b[i],g+low+.004]]),1);for(const e of[-1,1])for(const[q,c]of[[.078,[92,76,72]],[.066,[66,54,52]],[.045,[84,68,64]]]){set(MAT.STUCCO,c);disc(e*.2,.42,q,g+low+.005+(.078-q)*.05,14)}}}
  // niche: speckled granite back, its shelf and its sides; the arch over it
  const arc=(c,r,y0)=>k=>{const a=Math.PI/2-Math.asin(Math.max(-1,Math.min(1,(y0-c)/r)));return[Math.sin(k*a)*r,c+Math.cos(k*a)*r]},m=LOW?8:18,inn=arc(.747,.505,.72),ks=[...Array(m+1)].map((_,i)=>i/m*2-1);
  set(MAT.STUCCO,[112,82,70]);{const q=F(-.56,-.045,.56,-.045);B.panel(q,0,q.L,g+.7,g+1.44)}gr();sheet(ks.map(k=>{const p=inn(k);return[[p[0],.25,g+p[1]],[p[0],-.05,g+p[1]]]}),-1,p=>p[1]>.1?1:.55);
  sheet([[[-.53,-.05,g+.815],[.53,-.05,g+.815]],[[-.53,.15,g+.815],[.53,.15,g+.815]],[[-.53,.15,g+.76],[.53,.15,g+.76]]],1);
  // the two piers between foot and cornice, set back behind their rock faces
  for(const e of[-1,1]){const Q=R(.245,(.52-W)/2,e*.755,(.52+W)/2);gr();for(const q of Q)B.panel(q,0,q.L,g+.69,g+1.36);
    gr([128,104,98]);for(const[i,[l,t,u,v]]of[[.425,.69,1.02,.57],[.712,.985,1,.52],[1.015,1.295,.995,.51]].entries()){const a=[e*u,v],b=[e*u,W];rocky(S,e>0?a:b,e>0?b:a,g+l,g+t,.055,i+e*5+9,13,6)}}
  {const q=F(-.52,.2,.52,.2),top_=arc(.847,.72,1.3);sheet(ks.map(k=>{const p=inn(k),o=[k*.52,1.6];return[[p[0],.2,g+p[1]],[o[0],.2,g+1.6]]}),1)}
  const cap=LOW?[[-.01,1.3],[0,1.335],[.045,1.345],[.06,1.41],[.05,1.43],[0,1.435]]:[[-.012,1.295],[-.012,1.305],[0,1.32],[.018,1.33],[.045,1.337],[.048,1.365],[.055,1.372],[.055,1.388],[.072,1.394],[.078,1.408],[.072,1.422],[.03,1.428],[-.02,1.432]];
  for(const e of[-1,1]){const Q=R(.245,(.52-W)/2,e*.755,(.52+W)/2);gr([146,124,118]);round(Q,h(cap));top(Q,g+1.432,-.02)}
  // archivolt over the voussoirs
  {const pr=LOW?[[.86,.2],[.868,.235],[.925,.28],[.965,.285],[.965,.1]]:[[.862,.2],[.865,.225],[.9,.23],[.904,.245],[.928,.25],[.934,.268],[.95,.285],[.966,.287],[.97,.27],[.972,.1]],c=.645,a=k=>{const t=k*.6;return[Math.sin(t),Math.cos(t)]};gr([146,124,118]);bands(pr.map(([r,z])=>ks.map(k=>{const q=a(k);return[q[0]*r,z,g+c+q[1]*r]})),-1)}

  // red stone: the stage with the cherubs between two battered pedestals
  red();{const out=(w,z)=>ring([[-w[1],z[0]],[w[1],z[0]],[w[1],z[1]],[w[2],z[1]],[w[2],z[2]],[w[3],z[2]],[w[3],W],[-w[3],W],[-w[3],z[2]],[-w[2],z[2]],[-w[2],z[1]],[-w[1],z[1]]]),O=out([0,.575,.925,1.075],[.11,.465,0]);
    for(const[i,q]of O.entries())if(i!==0)B.mould(q,0,q.L,h(LOW?[[.055,1.42],[.055,1.6],[.02,1.69],[0,2.065]]:[[.055,1.42],[.055,1.602],[.048,1.612],[.048,1.632],[.036,1.638],[.034,1.66],[.024,1.67],[.021,1.692],[0,2.065]]));
    B.panel(O[0],0,O[0].L,g+1.42,g+2.065,-.035);
    round(O,h(LOW?[[0,2.06],[.035,2.085],[.055,2.115],[.055,2.145]]:[[0,2.06],[.004,2.066],[.03,2.078],[.034,2.083],[.034,2.108],[.04,2.114],[.052,2.117],[.055,2.124],[.055,2.138],[.048,2.145]]));lid(O,g+2.145,.046);
    // the order: back wall, pilasters, columns
    const bk=ring([[-1.03,-.05],[1.03,-.05],[1.03,W],[-1.03,W]]);round(bk,h(LOW?[[.05,2.14],[.03,2.25],[0,2.28],[0,4.12]]:[[.05,2.14],[.05,2.185],[.036,2.2],[.04,2.225],[.03,2.24],[.012,2.262],[0,2.285],[0,3.83],[.022,3.842],[.026,3.86],[.014,3.874],[0,3.88],[0,4.12]]));
    for(const e of[-1,1]){const Q=R(.115,.055,e*.745,.005);round(Q.filter((_,i)=>i!==2),h(LOW?[[.04,2.14],[.03,2.25],[0,2.28],[0,4.12]]:[[.05,2.14],[.05,2.185],[.036,2.2],[.04,2.225],[.03,2.24],[.012,2.262],[0,2.285],[0,3.83],[.022,3.842],[.026,3.86],[.014,3.874],[0,3.88],[0,3.99],[.02,4.02],[.03,4.12]]))}
    for(const e of[-1,1]){const C=F(e*.745-.5,.29,e*.745+.5,.29);bz();corinthian(B,C,.5,0,.113,g+2.17,g+4.115,{pl:.03});B.bake=true;gr(PS);lathe(e*.745,.29,h([[.118,2.845],[.1175,3.1],[.113,3.45],[.103,3.82]]),LOW?12:24);
      bz();lathe(e*.745,.29,h(LOW?[[.118,2.2],[.118,2.77],[.128,2.8],[.118,2.85]]:[[.117,2.25],[.117,2.755],[.127,2.762],[.129,2.772],[.121,2.782],[.119,2.81],[.127,2.826],[.129,2.838],[.12,2.85]]),LOW?12:24);
      // vines cast round the lower part, crossing, a leaf in every mesh
      if(!LOW){const at=(a,k,o=.118)=>[e*.745+Math.sin(a)*o,.29+Math.cos(a)*o,g+k],n=12;for(const w of[-1,1])for(let j=0;j<4;j++)for(let i=0;i<n;i++){const q=t=>at(w*(t/n*PI*1.15)+j*PI/2+.3,2.265+t/n*.49);rod(q(i),q(i+1),.0065,4)}
        for(let j=0;j<5;j++)for(let i=0;i<4;i++){const a=i*PI/2+.3+(j%2?PI/4:0)+j*.0,n=[Math.sin(a),Math.cos(a)],q=F(e*.745+n[0]*.116-n[1]*.05,.29+n[1]*.116+n[0]*.05,e*.745+n[0]*.116+n[1]*.05,.29+n[1]*.116-n[0]*.05),k=j%2?1:-1;lump(B,q,.05,g+2.3+j*.101,.014,.034,.011,0,k*.5);lump(B,q,.05-k*.017,g+2.29+j*.101,.01,.022,.01,0,-k*.7)}}}
    // entablature, breaking forward over the columns
    red();const E=ring([[-.865,.38],[.865,.38],[.865,-.05],[1.03,-.05],[1.03,W],[-1.03,W],[-1.03,-.05],[-.865,-.05]]);
    round(E,h(LOW?[[0,4.115],[0,4.33],[.075,4.455],[.195,4.46],[.205,4.6]]:[[0,4.115],[0,4.178],[.012,4.184],[.014,4.196],[0,4.204],[0,4.325],[.016,4.332],[.02,4.352],[.03,4.358],[.034,4.38],[.052,4.386],[.056,4.408],[.072,4.424],[.076,4.455],[.19,4.462],[.19,4.518],[.198,4.524],[.2,4.545],[.212,4.552],[.222,4.58],[.222,4.6]]));
    sheet([[[-.865,.38,g+4.115],[.865,.38,g+4.115]],[[-.865,-.1,g+4.115],[.865,-.1,g+4.115]]],1,.5);lid(E,g+4.598,.22);
    if(!LOW){const q=F(-.865,.38,.865,.38);for(let i=0;i<30;i++)B.box(q,-.03+i*.0605,-.03+i*.0605+.034,g+4.386,g+4.414,.03,.066,'flrb')}
    bz([56,61,70]);{const q=F(-.865,.38,.865,.38);for(let i=0;i<8;i++){const c=.865+(i-3.5)*.2155;if(LOW)lump(B,q,c,g+4.264,.046,.046,.02);else{for(let j=0;j<6;j++){const a=j*PI/3;lump(B,q,c+Math.cos(a)*.028,g+4.264+Math.sin(a)*.028,.02,.017,.018,0,a)}lump(B,q,c,g+4.264,.017,.017,.026)}}}
    // pediment: sunk field and raking cornice, the roof behind it running back to the wall
    red();{const X=1.087,Y=.43,b=4.6,q=F(-X,.45,X,.45);sheet([[[-X,.45,g+b-.02],[0,.45,g+b-.02],[X,.45,g+b-.02]],[[-X,.45,g+b],[0,.45,g+b+Y-.06],[X,.45,g+b]]],-1);
      const pr=LOW?[[-.13,.45],[-.12,.55],[-.06,.57],[0,.61],[.03,.66],[.045,.66],[.05,W]]:[[-.135,.45],[-.13,.47],[-.125,.55],[-.085,.555],[-.08,.568],[-.06,.572],[-.055,.585],[-.03,.598],[-.012,.622],[0,.628]],ld=LOW?[]:[[0,.628],[.006,.655],[.03,.662],[.042,.655],[.046,.6],[.05,W]];
      const rk=(L,c)=>{if(!L.length)return;const rows=L.map(([k,z])=>[[-X-.02,z,g+b+.0+k],[0,z,g+b+Y+k],[X+.02,z,g+b+.0+k]]);for(const[i,j]of[[0,1],[1,2]])bands(rows.map(r=>[r[i],r[j]]),-1);for(const s of[0,2])sheet(rows.map(r=>[[r[s][0],W,r[s][2]],r[s]]),s?1:-1)};
      const lo=pr.map(([k,z])=>[Math.max(k,-.135),z]);rk(LOW?pr:lo);set(MAT.LEAD,[150,152,154]);rk(ld);
      // block and lyre on the ridge
      set(MAT.STUCCO,[150,100,88]);const C=R(.15,.11,0,.5);round(C,h([[.03,4.98],[.03,5.06],[0,5.085],[0,5.14],[.015,5.15],[.015,5.17]]));top(C,g+5.17,.015);
      set(P0,[140,142,146]);const Z=.5,n=LOW?5:9,pt=(k,e)=>{const t=k/n;return[e*(.045+.105*Math.sin(PI*Math.min(1,t*1.25))*(1-.25*t)+.035*Math.max(0,t-.8)*5),Z,g+5.19+t*.4]};for(const e of[-1,1])for(let k=0;k<n;k++)rod(pt(k,e),pt(k+1,e),.021-.008*k/n,LOW?5:7);rod([-.1,Z,g+5.5],[.1,Z,g+5.5],.013,6);for(let i=-2;i<3&&!LOW;i++)rod([i*.022,Z,g+5.24],[i*.022,Z,g+5.5],.004,4);lathe(0,Z,h([[.085,5.165],[.09,5.185],[.06,5.21],[.05,5.25],[.02,5.27],[0,5.272]]),10)}

    // the little temple round the bust
    red();{const q=F(-.62,-.05,.62,-.05),c=3.14,r=.265,Ni=LOW?8:16,zf=-.02;
      for(const e of[-1,1]){const a=F(e>0?r:-.56,zf,e>0?.56:-r,zf);B.panel(a,0,a.L,g+2.15,g+c)}
      sheet(ks.map(k=>{const t=k*PI/2;return[[Math.sin(t)*r,zf,g+c+Math.cos(t)*r],[k*.56,zf,g+3.72-.17*k*k]]}),-1);
      // niche: a half drum under a quarter dome
      const dr=[...Array(Ni+1)].map((_,i)=>PI-i*PI/Ni);sheet([...(LOW?[1,.7,0]:[1,.92,.75,.5,.25,0]).map(k=>{const f=Math.sqrt(1-k*k)||0;return dr.map(t=>[Math.cos(t)*r*Math.max(.001,f),zf-Math.sin(t)*.2*f,g+c+k*r])}),dr.map(t=>[Math.cos(t)*r,zf-Math.sin(t)*.2,g+2.62])],1,p=>.55+.45*Math.max(0,(p[1]+.22)/.2));
      if(!LOW)sheet([[r+.03,.0],[r+.026,.014],[r+.01,.014],[r,-.02]].map(([a,z])=>[[-a,z+zf,g+2.64],...ks.map(k=>[Math.sin(k*PI/2)*a,z+zf,g+c+Math.cos(k*PI/2)*a]),[a,z+zf,g+2.64]]),1);
      // pedestal of the bust with its bronze tablet
      const Q=R(.285,.05,0,.015);round(Q,h(LOW?[[.05,2.14],[.03,2.4],[0,2.45],[0,2.58],[.045,2.62],[.045,2.64]]:[[.05,2.14],[.045,2.34],[.03,2.38],[.018,2.41],[.016,2.43],[0,2.436],[0,2.575],[.01,2.582],[.014,2.598],[.036,2.604],[.042,2.618],[.046,2.622],[.046,2.64]]));top(Q,g+2.64,.046);bz([62,68,76]);const A=F(-.255,.068,.255,.068);B.box(A,0,A.L,g+2.445,g+2.55,-.01,.002,'flrtb');red();
      // side pilasters: pedestal, panelled shaft, bell capital with its drop, impost
      for(const e of[-1,1]){const T=R(.07,.05,e*.475,.01),Fr=F(e*.475-.07,.06,e*.475+.07,.06);round(T.filter((_,i)=>i!==2),h(LOW?[[.022,2.14],[.012,2.45],[0,2.48],[0,3.17],[.02,3.18],[.008,3.3],[.07,3.35],[.07,3.43]]:[[.024,2.14],[.022,2.28],[.014,2.43],[.01,2.446],[0,2.462],[0,3.155],[.02,3.162],[.024,3.176],[.014,3.186],[.006,3.19],[.012,3.3],[.018,3.325],[.03,3.332],[.056,3.338],[.056,3.372],[.064,3.378],[.07,3.4],[.075,3.43]]));top(T,g+3.43,.07);
        if(!LOW){B.box(Fr,0,.016,g+2.48,g+3.0,0,.01,'flrt');B.box(Fr,.124,.14,g+2.48,g+3.0,0,.01,'flrt');for(const[k,w]of[[3.12,.05],[3.085,.04],[3.055,.026]])lump(B,Fr,.07,g+k,w,.028,.026);set(P0,[70,76,90]);for(const k of[-1,1])lump(B,Fr,.07+k*.02,g+3.262,.024,.034,.022,.01,k*.5);lump(B,Fr,.07,g+3.225,.016,.028,.022,.01);red()}}
      // its segmental hood
      const hp=LOW?[[.69,-.02],[.69,.13],[.77,.15],[.84,.2],[.85,-.05]]:[[.688,-.02],[.69,.1],[.694,.128],[.722,.13],[.727,.142],[.75,.146],[.756,.158],[.772,.162],[.792,.184],[.812,.19],[.818,.202],[.84,.204],[.846,.19],[.85,-.05]],cc=2.93;
      const row=hp.map(([a,z])=>{const t=Math.acos(Math.min(1,(3.43-cc)/a));return ks.map(k=>[Math.sin(k*t)*a,z,g+cc+Math.cos(k*t)*a])});bands(row,-1)}
  }
  // white mounting stones on the pavement either side of the bow
  {set(MAT.STUCCO,[138,138,134]);for(const e of[-1,1]){const c=[e*.535,.74],nn=LOW?10:20,pts=[...Array(nn+1)].map((_,i)=>{const a=-PI*.62+i*PI*1.24/nn+e*.35;return[c[0]+Math.sin(a)*.2,c[1]+Math.cos(a)*.2]});sheet([pts.map(p=>[...p,g+.135]),pts.map(p=>[...p,g-.2])],1);B.poly(pts.map(p=>P(...p)),[],g+.135,1,ctx.triF)}}
  wall(-1.08,-.1,-1.08,.65);wall(-1.08,.65,-.6,.65);wall(-.6,.65,0,.9);wall(0,.9,.6,.65);wall(.6,.65,1.08,.65);wall(1.08,.65,1.08,-.1);B.bake=false}

export const SC=[
  {k:'sc_harstone',at:HA,hd:HD,h:0,r:2,post:0,look:[[.27,.215,.20,1],[.44,.35,.33,.8],1,120],foot:(c,x,y,g)=>harris(c,x,y,HD,g),more:[{k:'sc_cherubs',dx:0,dy:0,h:0,hd:HD,look:[[.215,.066,.045,1],[.30,.115,.083,.7],1,100]},{k:'sc_harlion',dx:0,dy:0,h:0,hd:HD,look:[[.03,.03,.034,1],[.10,.10,.11,.8],1,110]},{k:'sc_bust',dx:0,dy:0,h:2.64,hd:HD,look:[[.085,.09,.10,1],[.21,.22,.25,.8],1,115]}]},
  {k:'sc_bowlgirl',at:SO,hd:SH,h:1.312,r:3.2,post:0,look:[[.040,.037,.033,1],[.115,.10,.085,.9],1,110],foot:(c,x,y,g)=>somerset(c,x,y,SH,g),more:[{k:'sc_rocks',dx:0,dy:0,h:0,hd:SH,look:[[.255,.24,.215,1],[.40,.38,.335,.6],1,70]}]},
  {at:[-997.55,-139],hd:242.8,r:3,post:0,foot:(c,x,y,g)=>jameswall(c,x,y,242.8,g)},
  {at:[-1636.35,1462.25],hd:168,r:3,post:0,foot:(c,x,y,g)=>trough(c,x,y,168,g+.035,LONG)},
  {k:'sc_wallace',at:WA,hd:WH,h:1.309,r:1.6,post:0,look:WL,foot:(c,x,y,g)=>wallace(c,x,y,WH,g)},
  {at:[-3344.5,-359.05],hd:25.2,r:2.4,post:0,foot:(c,x,y,g)=>trough(c,x,y,25.2,g+.055,{fountain:1,posts:1,setts:1})},
  {at:[-72.42,-952.15],hd:92.2,r:1.6,post:1.15,foot:(c,x,y,g)=>tide(c,x,y,92.2,g)},
  {k:'sc_tothill',at:[-400.72,-1055],hd:263.3,r:1.8,post:0,look:[[.37,.345,.30,1],[.50,.47,.41,.7],1,120],foot:(c,x,y,g)=>tothill(c,x,y,263.3,g)},
  {at:[-286.05,-957.16],hd:185.3,r:3.4,post:0,foot:(c,x,y,g)=>raid(c,x,y,185.3,g)},
  {at:[-1173.1,106.18],hd:56.9,r:1.2,post:0,foot:(c,x,y,g)=>k6(c,x,y,56.9,g)},
  {at:[686.7,178.25],hd:174,r:6.5,post:0,foot:(c,x,y,g)=>cabshelter(c,x,y,174,g)},
  {k:'sc_nymph',at:[-1570.2,-69.55],hd:141.2,h:.806,r:3,post:0,look:[[.42,.405,.37,1],[.60,.58,.54,.6],1,115],foot:(c,x,y,g)=>nymph(c,x,y,141.2,g)},
  {k:'sc_boy',at:[-764.2,-700.4],hd:312,h:1.522,r:3,post:0,look:[[.33,.335,.33,1],[.50,.505,.49,.6],1,120],foot:(c,x,y,g)=>boy(c,x,y,312,g)},
];
