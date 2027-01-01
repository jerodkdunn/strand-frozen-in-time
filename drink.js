// The drinking fountain of 1960 against the west wall of Trafalgar Square.
// Every radius, height and the niche outline are measured off artfletch's photogrammetry (CC BY 4.0, zenodo.org/records/10344513); u is one scan unit.
import{MAT,Frame}from'./builder.js?v=e64df3ad';
import{SW,SH}from'./brands.js?v=e64df3ad';
const S=.23,GR=[156,150,140],PI=Math.PI;
// column, step in, bowl, rim, and back down inside: [radius, height above the rim]
const TURN=[[.96,-3.74],[.965,-3.38],[.93,-3.32],[.84,-3.25],[.814,-3.12],[.814,-1.19],[.80,-1.15],[.748,-1.13],[.748,-.88],[.90,-.84],[1.03,-.75],[1.12,-.66],[1.18,-.58],[1.24,-.49],[1.29,-.42],[1.37,-.34],[1.49,-.27],[1.53,-.19],[1.55,-.10],[1.585,.02],[1.57,.07],[1.52,.09],[1.27,.07],[1.23,.03],[1.16,-.10],[1.0,-.14],[.2,-.165],[.16,-.10],[.13,-.06],[0,-.05]];
export function drink(B,ctx){const{GH,txt}=ctx,A=[-434.84,-180.97],Z=[-421.64,-230.18],L=Math.hypot(Z[0]-A[0],Z[1]-A[1]),D=[(Z[0]-A[0])/L,(Z[1]-A[1])/L],t=26.6,n=[-D[1],D[0]],off=.74,p=k=>[A[0]+D[0]*(t-k)+n[0]*off,A[1]+D[1]*(t-k)+n[1]*off];
  const W=1.28,F=new Frame([p(-W),p(W)]),q=F.at(W,.5),g=GH(q[0],q[1]);F.R=null;const Y=y=>g+(y+4.07)*S,X=x=>W+x*S,set=(m,c)=>{B.m=m;B.c=c;B.flag=0;B.emis=0};B.sel(q[0],q[1],'hero');B.ao=1;set(MAT.STUCCO,GR);
  // half outline of the niche from the foot up to the crown
  const half=(r,r0,cy)=>{const o=[];for(let i=0;i<=6;i++){const k=i/6;o.push([r0+(r-r0)*(1-Math.sqrt(Math.max(0,1-k*k*.98)))*1.16,.1+(cy-.1)*k])}o[6][0]=r;for(let i=1;i<=12;i++){const a=i/12*PI/2;o.push([Math.cos(a)*r,cy+Math.sin(a)*r])}return o};
  const O=half(1.86,1.35,1.30),I=half(1.5,1.0,1.30),d1=-.03,d2=-.15,w=W/S,top=3.66;
  for(const e of[-1,1]){for(let i=0;i<O.length-1;i++){const[a,b]=[O[i],O[i+1]],[c,d]=[I[i],I[i+1]],sx=x=>X(e*x),nr=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return[-e*(v[1]-u[1])/l,(v[0]-u[0])/l,0]};
      B.q(F,[sx(w),Y(a[1]),0],[sx(a[0]),Y(a[1]),0],[sx(b[0]),Y(b[1]),0],[sx(w),Y(b[1]),0],[0,0,1]);
      B.q(F,[sx(a[0]),Y(a[1]),d1],[sx(c[0]),Y(c[1]),d1],[sx(d[0]),Y(d[1]),d1],[sx(b[0]),Y(b[1]),d1],[0,0,1],'f',[.8,.95,.95,.8]);
      B.q(F,[sx(a[0]),Y(a[1]),0],[sx(b[0]),Y(b[1]),0],[sx(b[0]),Y(b[1]),d1],[sx(a[0]),Y(a[1]),d1],nr(a,b),'s',[.9,.9,.6,.6]);
      B.q(F,[sx(c[0]),Y(c[1]),d1],[sx(d[0]),Y(d[1]),d1],[sx(d[0]),Y(d[1]),d2],[sx(c[0]),Y(c[1]),d2],nr(c,d),'s',[.85,.85,.5,.5]);
      B.q(F,[sx(0),Y(c[1]),d2],[sx(c[0]),Y(c[1]),d2],[sx(d[0]),Y(d[1]),d2],[sx(0),Y(d[1]),d2],[0,0,1],'f',[.9,.62,.62,.9])}}
  const cr=1.3+1.86;B.q(F,[0,Y(cr),0],[F.L,Y(cr),0],[F.L,Y(top),0],[0,Y(top),0],[0,0,1]);B.q(F,[0,g-.15,0],[F.L,g-.15,0],[F.L,Y(.1),0],[0,Y(.1),0],[0,0,1],'f',[.6,.6,1,1]);
  B.box(F,0,F.L,g-.15,Y(top),-.94,-.0001,'lr');B.mould(F,0,F.L,[[0,Y(top)],[-.09,Y(4.03)],[-.85,Y(4.03)],[-.94,Y(top)],[-.94,g-.15]],{m0:0,m1:0});for(const s of[0,F.L]){const v=[[0,Y(top)],[-.09,Y(4.03)],[-.85,Y(4.03)],[-.94,Y(top)]];B.q(F,[s,v[0][1],v[0][0]],[s,v[1][1],v[1][0]],[s,v[2][1],v[2][0]],[s,v[3][1],v[3][0]],[s?1:-1,0,0],'s')}
  // joints in the masonry
  set(MAT.PLAIN,[112,107,98]);for(const[x0,x1,y]of[[-w,-1.88,1.27],[1.88,w,1.27],[-w,-.9,-1.15],[.9,w,-1.15]])B.box(F,X(x0),X(x1),Y(y)-.0025,Y(y)+.0025,0,.0015,'f');for(const[x,y0,y1]of[[-.92,3.03,3.66],[3.2,-1.15,1.27],[-2.9,-1.15,1.27],[2.1,-3.9,-1.15],[-2.2,-3.9,-1.15]])B.box(F,X(x)-.0025,X(x)+.0025,Y(y0),Y(y1),0,.0015,'f');
  // the turned column and bowl, half sunk in the wall, on its step
  set(MAT.STUCCO,[164,158,148]);const c=F.at(W,0);B.lathe(c[0],c[1],TURN.map(([r,y])=>[r*S,Y(y)]),B.low?18:36);B.box(F,X(-2.2),X(2.2),g-.1,Y(-3.74),0,3.05*S,'flrt');
  set(MAT.PLAIN,[126,98,52],12);{const a=F.at(X(.62),.12);B.lathe(a[0],a[1],[[.024,Y(-.16)],[.024,Y(-.13)],[0,Y(-.12)]],10)}
  // the inscription, cut letter by letter round the arch
  const cut=(ch,x,y,a,H)=>{const e=ch===' '?null:txt(ch,'sans');if(!e)return;const C=Math.cos(a),N=Math.sin(a),h=H/2;B.flag=2;const V=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const w0=h*e.w/64;return B.fv(F,X(x+(u*w0*C-v*h*N)),Y(y+(u*w0*N+v*h*C)),d2+.002,0,0,1,(u<0?e.x+1.5:e.x+e.w-1.5)/SW,(v>0?e.y+1.5:e.y+62.5)/SH,1)});B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3]);B.flag=0};
  set(MAT.PLAIN,[88,84,78]);for(const[T,r]of[['GIVEN BY THE METROPOLITAN',1.28],['DRINKING FOUNTAIN',.98],['ASSOCIATION',.68]]){const a=[...T],wd=k=>k==='I'?.55:k===' '?.8:k==='M'||k==='W'?1.3:1,sum=a.reduce((s,k)=>s+wd(k),0);let u=0;for(const k of a){const m=(u+wd(k)/2)/sum,th=PI*(.985-.97*m);cut(k,Math.cos(th)*r,1.30+Math.sin(th)*r,th-PI/2,.31);u+=wd(k)}}
  [...'1960'].forEach((k,i)=>cut(k,(i-1.5)*.235,1.28,0,.40));
  ctx.colliders.push([...F.at(W,.35).slice(0,2),.55]);set(MAT.PLAIN,[200,200,200])}
