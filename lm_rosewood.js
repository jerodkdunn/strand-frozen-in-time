// The Chancery Rosewood, formerly the United States Embassy (Eero Saarinen, 1960; rebuilt behind its fronts by David Chipperfield Architects, 2025), Grosvenor Square.
// Measured from three photographs of the old building and three of the finished hotel, solved together with the surveyed outline: one module is a window, 1.724 m; 52 to the square, 28 to each side.
// s runs along a wall from its left-hand corner, d outward from the stone face, h above sea level.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{glass,sign}from'./facade.js?v=4d62eca2';
const KEY='rosewood',ID=9639,Q=[[-2091.06,115.79],[-2116.09,201.86],[-2161.88,188.61],[-2136.85,102.54]];
export const AT=[-2126,152];
const N=[52,28,52,28];                       // modules on the front, north, west and south sides
const L0=48.82,ST=3.49,L4=L0-4*ST,EB=34.54;  // foot of the new top storey, storey, foot of the grid, its lower edge
const K1=54.87,KW=.988;                      // top of the new storey of double frames, half its window
const TB=33.7,CF=-2.2,GP=-2.95,BD=[28.35,29.07]; // foot of the beams, column faces, ground-floor glass, the stone band across it
const F0=26.87,PL={a:36.3,z:53.3,d:8.1,n:5,r:.42}; // the platform before the doors and its steps on three sides
const CN={a:33.3,z:56.5,d:10.7,y0:30.75,y1:31.17,hub:30.0,ps:[39.1,50.7],pd:4.75}; // the gilt canopy on its two posts
const P1=58.9,P2=60.8;                       // golden pavilion and the plant above it
const STN=[224,222,215],STD=[206,203,194],FLU=[208,204,194],COL=[218,215,207],SOF=[216,213,206],GOLD=Object.assign([172,146,84],{mt:.95}),GOLDP=[200,178,122],BRZ=Object.assign([92,80,56],{mt:.8}),DK=[40,42,44],FRM=[52,50,46],FRG=[150,126,70],GRY=[150,146,138];
const set=(B,m,c,f=0)=>{B.m=m;B.c=c;B.flag=f};
const at=(i,s,d)=>{const a=Q[i],b=Q[(i+1)%4],l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l];return[a[0]+t[0]*s+t[1]*d,a[1]+t[1]*s-t[0]*d]};
// the rectangle moved outward by d (inward when negative)
const ring=d=>Q.map((_,i)=>at(i,-d,d));
const lit=(B,F,h0,h1,r)=>{F.R=B.rect(F.L,h1-h0,r);F.R.y0=h0;F.R.pts=F.p;return F};
const frame=(B,i,d,h0,h1,r)=>{const P=ring(d),F=new Frame([P[i],P[(i+1)%4]],1,1);F.R=null;return r?lit(B,F,h0,h1,r):F};
// a box seen from behind as well
const solid=(B,F,a,z,y0,y1,d0,d1,f)=>{B.box(F,a,z,y0,y1,d0,d1,f.replace('k',''));const G=F.rev??=new Frame([F.at(F.L,0),F.at(0,0)],1,1);G.R=null;B.box(G,F.L-z,F.L-a,y0,y1,-d1,-d0,'f')};
const inside=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
// ---- ground: the survey flew over an open pit here; the pavement is carried across level from the streets on each side
const GL=[25.85,25.5,25.45,26.0];
const pav=(x,y)=>{const a=Q[0],b=Q[1],c=Q[3],u=((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/8034,v=((x-a[0])*(c[0]-a[0])+(y-a[1])*(c[1]-a[1]))/2272,p=Math.max(-.2,Math.min(1.2,u)),q=Math.max(-.3,Math.min(1.3,v));return(GL[0]*(1-p)+GL[1]*p)*(1-q)+(GL[3]*(1-p)+GL[2]*p)*q};
const sd=(x,y)=>{const a=Q[0],b=Q[1],t=[(b[0]-a[0])/89.64,(b[1]-a[1])/89.64];return[(x-a[0])*t[0]+(y-a[1])*t[1],(x-a[0])*t[1]-(y-a[1])*t[0]]}; // along and out from the square front
function podium(x,y){ // height of the platform and its steps, or null
  const[u,v]=sd(x,y);if(v<-3)return null;const e=Math.max(PL.a-u,u-PL.z,v-PL.d);if(e<=0)return F0;if(e>PL.n*PL.r)return null;const g=pav(x,y);return F0-(F0-g)*Math.ceil(e/PL.r)/(PL.n+1)}
const len=i=>{const a=Q[i],b=Q[(i+1)%4];return Math.hypot(b[0]-a[0],b[1]-a[1])};
const OPEN=4;                                  // bays with doors from floor to soffit: this many modules either side of the middle
const out=(x,y)=>{const a=Q[0],b=Q[1],c=Q[3],u=((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/89.64,v=((x-a[0])*(c[0]-a[0])+(y-a[1])*(c[1]-a[1]))/47.66;return Math.hypot(Math.max(0,-u,u-89.64),Math.max(0,-v,v-47.66))}; // metres outside the walls
const level=(x,y,d,h)=>{const t=Math.max(0,Math.min(1,(d-7)/10)),k=t*t*(3-2*t);return pav(x,y)*(1-k)+h*k};
export function deck(x,y,raw){if(x<-2195||x>-2055||y<75||y>230)return null;const d=out(x,y);if(d>17)return null;const p=podium(x,y);if(p!=null)return p;return level(x,y,d,raw(x,y))}
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(b.i===ID||b.o===ID)b.hero=KEY;
  // fill the pit in the survey's ground
  const g=D.hc;for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const x=g.x0+i*g.d,y=g.y0+j*g.d,d=out(x,y);if(d<17)g.v[j*g.nx+i]=Math.round(level(x,y,d,g.v[j*g.nx+i]/100)*100)}
  const S=ring(1.5),inn=(x,y)=>{if(inside(S,x,y))return true;const[u,v]=sd(x,y);return u>CN.a-1&&u<CN.z+1&&v>-3&&v<CN.d+.6},T=D.pt.tree,keep=T.map(([x,y])=>!inn(x,y));D.pt.tree=T.filter((_,i)=>keep[i]);D.th=D.th.filter((_,i)=>keep[i]);
  const st=(x,y)=>[[FDR,3.6],[IKE,2.6],[REA,2.2]].some(([p,r])=>Math.hypot(x-p[0],y-p[1])<r);for(const k in ctx.inst){const l=ctx.inst[k];if(Array.isArray(l)&&k!=='tree')ctx.inst[k]=l.filter(q=>!inn(q[0],q[1])&&!st(q[0],q[1]))}
  // the embassy's security fences and gates went when it became a hotel
  const W=ring(20),near=p=>p.some(q=>inside(W,q[0],q[1]));if(D.fence)D.fence=D.fence.filter(f=>f[0]===2||!near(f[1]));if(D.gates)D.gates=D.gates.filter(g=>!inside(W,g[0],g[1]))}
// ---- one wall of the grid
const WO=.676,FO=.385;                       // half openings of the plain and the fluted windows, in modules
function grid(ctx,i){const{B}=ctx,low=B.low,F=frame(B,i,0,EB,K1,.6),L=F.L,n=N[i],m=L/n,far=i===2;
  const sel=s=>{const p=F.at(s,0);B.sel(p[0],p[1],'hero')};
  const rev=(a,z,y0,y1,d)=>{const w=[.95,.55,.5,.85];B.q(F,[a,y0,0],[a,y0,-d],[a,y1,-d],[a,y1,0],[1,0,0],'s',w);B.q(F,[z,y0,0],[z,y0,-d],[z,y1,-d],[z,y1,0],[-1,0,0],'s',w);B.q(F,[a,y1,0],[z,y1,0],[z,y1,-d],[a,y1,-d],[0,-1,0],'t',[.6,.6,.35,.35]);B.q(F,[a,y0,0],[z,y0,0],[z,y0,-d],[a,y0,-d],[0,1,0],'t',[1,1,.6,.6])};
  B.bake=false;
  for(let r=0;r<4;r++){const t=L0-r*ST,b=t-ST,wt=t-.59,wb=t-2.81;
    for(let k=0;k<=n;k++){const c=k*m,half=k===0?1:k===n?-1:0,plain=(k+r)%2===1,sd=(k*37+r*91+i*53)&255;sel(Math.min(L-.1,Math.max(.1,c)));
      const clip=(u,v)=>half>0?[Math.max(u,.2),v]:half<0?[u,Math.min(v,L-.2)]:[u,v];
      const fo=FO*m,wo=WO*m/2*1.0+.0;                // plain window 1.35 m wide, fluted slot 1.33 m
      if(plain||0){const[a,z]=clip(c-.583,c+.583+0);const o0=clip(c-.6758,c+.6758),A=o0[0],Z=o0[1];
        // the frame round a plain window stands between two slots
        const e0=half>0?0:c-m+fo,e1=half<0?L:c+m-fo;
        set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,e0,A,b,t);B.panel(F,Z,e1,b,t);B.panel(F,A,Z,wt,t);B.panel(F,A,Z,b,wb);B.bake=false;
        rev(A,Z,wb,wt,.36);glass(B,F,A,Z,wb,wt,-.36,4,sd,FRM);
        if(!low&&!far){set(B,MAT.ASHLAR,STD);B.box(F,A-.02,Z+.02,wb-.07,wb,0,.05,'ftb')}}
      else{const[A,Z]=clip(c-fo,c+fo),y1=t-.55,y0=t-2.96;
        set(B,MAT.ASHLAR,STN);rev(A,Z,b,t,.36);
        if(half){set(B,MAT.ASHLAR,STN);B.panel(F,half>0?0:Z,half>0?A:L,b,t)}
        set(B,MAT.ASHLAR,FLU);B.panel(F,A,Z,y1,t,-.3);B.panel(F,A,Z,b,y0,-.3);
        const g=c-.05,h=c+.05;if(half)glass(B,F,A,Z,y0,y1,-.34,4,sd,FRG);else{glass(B,F,A,g,y0,y1,-.34,4,sd,FRG);glass(B,F,h,Z,y0,y1,-.34,4,sd,FRG);
          set(B,MAT.PLAIN,GOLDP);B.box(F,c-.045,c+.045,y0-.2,y1+.3,-.34,-.2,low?'f':'flr')}
        if(!low&&!half&&!far){set(B,MAT.ASHLAR,STN);for(let j=0;j<4;j++){const x=A+(j+.5+(j>1?.12:-.12))*(Z-A)/4;for(const[p,q]of[[y1-.02,t-.02],[b,y0+.02]]){
          B.q(F,[x-.075,p,-.3],[x+.02,p,-.06],[x+.02,q,-.06],[x-.075,q,-.3],[-.93,0,.37]);B.q(F,[x+.02,p,-.06],[x+.09,p,-.12],[x+.09,q,-.12],[x+.02,q,-.06],[.65,0,.76]);B.q(F,[x+.09,p,-.12],[x+.09,p,-.3],[x+.09,q,-.3],[x+.09,q,-.12],[1,0,0],'s')}}}}}
    // the twin line between storeys
    if(!low){set(B,MAT.ASHLAR,STD);sel(L/2);B.box(F,0,L,b-.02,b+.05,-.0,.035,'ftb')}}
  sel(L/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(F,0,L,[[-.4,EB],[0,EB],[0,EB+.12],[.04,EB+.14],[.04,L4-.03],[0,L4]]);
  B.mould(F,0,L,[[0,L0],[.05,L0+.03],[.05,L0+.1],[0,L0+.13]]);B.bake=false;
  // the storey added in 2025: the plain frames again at twice the size, a slot with a gilt fin between each two
  const y0=49.69,y1=53.21,h0=L0+.13,h1=54.42,G=.27;
  for(let k=0;k<=n;k+=2){const c=k*m,half=k===0?1:k===n?-1:0,A=half>0?.42:c-KW,Z=half<0?L-.42:c+KW,e0=half>0?0:c-m+G,e1=half<0?L:c+m-G,v=(k*29+i*57)&255;sel(Math.min(L-.1,Math.max(.1,c)));
    set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,e0,A,h0,h1);B.panel(F,Z,e1,h0,h1);B.panel(F,A,Z,y1,h1);B.panel(F,A,Z,h0,y0);B.bake=false;rev(A,Z,y0,y1,.45);glass(B,F,A,Z,y0,y1,-.45,4,v,FRM);
    if(k<n){const q=c+m;sel(q);const w=[.9,.5,.45,.8];set(B,MAT.ASHLAR,FLU);B.panel(F,q-G,q+G,h0,h1,-.34);B.q(F,[q-G,h0,0],[q-G,h0,-.34],[q-G,h1,-.34],[q-G,h1,0],[1,0,0],'s',w);B.q(F,[q+G,h0,0],[q+G,h0,-.34],[q+G,h1,-.34],[q+G,h1,0],[-1,0,0],'s',w);
      set(B,MAT.PLAIN,GOLDP);B.box(F,q-.05,q+.05,h0,h1-.05,-.34,-.19,low?'f':'flr');if(!low&&!far){set(B,MAT.ASHLAR,STN);B.box(F,q+.1,q+G,h1-.75,h1-.3,-.34,-.2,'flb');B.box(F,q+.17,q+G,h1-.3,h1,-.34,-.08,'flb')}}}
  sel(L/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(F,0,L,[[-.34,h1],[0,h1],[0,h1+.06],[.03,h1+.08],[.03,K1],[-2.4,K1+.02]]);B.bake=false;
  // pale gilt beam ends along the edge, seven to two windows, left out where the eagle stands
  const tn=n*3.5,p=L/tn,st=low?2:1;for(let j=0;j<tn;j+=st){const x=(j+.5*st)*p;if(i===0&&Math.abs(x-L/2)<2.5)continue;sel(x);const r=.15*st,g=K1+.06,t=K1+.5;
    set(B,MAT.PLAIN,[226,216,184]);B.q(F,[x-r,g,-.34],[x+r*.6,g,-.16],[x+r*.6,t,-.16],[x-r,t,-.34],[-.3,0,.95]);
    if(!low&&!far){B.q(F,[x+r*.6,g,-.16],[x+r,g,-.5],[x+r,t,-.5],[x+r*.6,t,-.16],[.95,0,.3],'s');B.q(F,[x-r,t,-.34],[x+r*.6,t,-.16],[x+r,t,-.5],[x-r,t,-.6],[0,1,0],'t')}}
  return F}
// ---- the underside and the ground floor: a diagonal grid of concrete beams on stone columns, one to every second window
function foot(ctx,i){const{B}=ctx,low=B.low,F=frame(B,i,0,25,EB,.7),L=F.L,n=N[i],m=L/n,far=i===2,sel=s=>{const p=F.at(s,-1.5);B.sel(p[0],p[1],'hero')},gr=s=>{const p=F.at(s,CF);return pav(p[0],p[1])};
  sel(L/2);set(B,MAT.YORK,[196,186,166]);B.bake=true;for(let k=0;k<n;k+=4){const P=[[k*m,.5],[(k+4)*m,.5],[(k+4)*m-(k+4>=n?3.1:0),-3.1],[k*m+(k?0:3.1),-3.1]].map(([s,d])=>{const p=F.at(s,d);return[s,pav(p[0],p[1])+.012,d]});B.q(F,...P,[0,1,0],'t',[1,1,.6,.6])}B.bake=false;
  // flat soffit, then the folded line of beams below it: out to the face between two columns, back to the head of each
  sel(L/2);set(B,MAT.CONCRETE,SOF);B.bake=true;for(let k=0;k<n;k+=4){const a=k*m,z=(k+4)*m;B.q(F,[a,EB,0],[z,EB,0],[z,EB,-3.2],[a,EB,-3.2],[0,-1,0],'t',[.9,.9,.55,.55])}B.bake=false;
  const tip=-.03,hub=CF-.1,w=.37,th=.34;
  for(let k=0;k<=n;k+=2){const c=k*m;sel(Math.min(L-.1,Math.max(.1,c)));
    for(const g of[-1,1]){if(k===0&&g<0||k===n&&g>0)continue;const a=c+g*w,z=c+g*m,l=Math.hypot(z-a,hub-tip),nx=g*(tip-hub)/l,nd=(Math.abs(z-a))/l;set(B,MAT.CONCRETE,SOF); // outer face, underside
      const o=(s,d)=>g<0?[s,d]:[s,d],P=[[a,tip],[z,hub]],I=[[c+g*Math.max(0,w-.36),tip-.45],[z-g*.42,hub-.02]];
      B.q(F,[P[0][0],TB,P[0][1]],[P[1][0],TB,P[1][1]],[P[1][0],EB,P[1][1]],[P[0][0],EB,P[0][1]],[nx,0,nd],'f',[.9,.7,.6,.8]);B.q(F,[P[0][0],TB,P[0][1]],[P[1][0],TB,P[1][1]],[I[1][0],TB,I[1][1]],[I[0][0],TB,I[0][1]],[0,-1,0],'t',[.8,.6,.55,.7]);
      if(!low)B.q(F,[I[0][0],TB,I[0][1]],[I[1][0],TB,I[1][1]],[I[1][0],EB,I[1][1]],[I[0][0],EB,I[0][1]],[-nx,0,-nd],'f',[.5,.5,.4,.4])}
    const x0=Math.max(0,c-w),x1=Math.min(L,c+w);set(B,MAT.PLAIN,GOLDP);B.q(F,[x0,TB,tip],[c,TB,tip+.16],[c,EB-.1,tip+.16],[x0,EB-.1,tip],[-.4,0,.92]);B.q(F,[c,TB,tip+.16],[x1,TB,tip],[x1,EB-.1,tip],[c,EB-.1,tip+.16],[.4,0,.92]);set(B,MAT.CONCRETE,SOF);if(!low)B.q(F,[x0,TB,tip],[x1,TB,tip],[c+.3*(x1>c),TB,tip-.4],[c-.3*(x0<c),TB,tip-.4],[0,-1,0],'t',[.7,.7,.6,.6]);if(!low)B.q(F,[x0,EB-.1,tip],[x1,EB-.1,tip],[x1,EB-.1,tip+.16],[x0,EB-.1,tip+.16],[0,1,0],'t')}
  for(let k=1;k<n;k+=2){const c=k*m,q=.4,d1=CF-.8,g=gr(c)-.25;sel(c);set(B,MAT.ASHLAR,COL);B.bake=true;B.box(F,k===n-1?L-3:c-q,k===1?3:c+q,g,TB,d1,CF,'flr');B.bake=false;if(!low&&!far){set(B,MAT.ASHLAR,STD);B.box(F,c-.05,c+.05,g,TB,CF,CF+.025,'flr')}}
  // glass between the columns: tall lights over a stone band, shop-height below; in the middle of the square front it is glass from floor to soffit
  const mid=n/2;for(let k=0;k<=n;k+=2){const c=k*m,a=k?c-m+.4:3,z=k<n?c+m-.4:L-3,open=i===0&&Math.abs(k-mid)<=OPEN,g=open?F0:Math.min(gr(a),gr(z))-.12,v=(k*29+i*7)&255;if(z-a<.3)continue;sel(c);
    const two=(y0,y1,t,f)=>{glass(B,F,a,c-.09,y0,y1,GP,t,v,f);glass(B,F,c+.09,z,y0,y1,GP,t,v+3&255,f)};
    two(open?BD[1]+.45:BD[1],TB+.5,4,FRM);if(open)two(g,BD[1]+.4,3,FRM);else{two(g,BD[0],(k/2+i)%3===1?3:4,FRM);set(B,MAT.ASHLAR,STN);B.bake=true;B.box(F,a,z,BD[0],BD[1],GP,GP+.2,low?'fb':'ftb');B.bake=false}
    set(B,MAT.PLAIN,GOLDP);if(low)B.panel(F,c-.1,c+.1,g,TB+.4,GP+.08);else for(const e of[-.075,.075])B.box(F,c+e-.045,c+e+.045,g,TB+.5,GP,GP+.24,'flr')
    if(open||i!==0&&k%6===4)ctx.glow.push([...F.at(c,-2.4),TB-.6,open?.8:.35])}
  const A=at(i,2.9,GP),Z=at(i,L-2.9,GP);ctx.colliders.push(['w',...A,...Z])}
// ---- before the doors: a stone platform with steps on three sides, and a wide gilt canopy whose glazed lattice dips to two posts
function entrance(ctx){const{B,triF}=ctx,low=B.low,F=frame(B,0,0,20,40),q=(s,d)=>F.at(s,d),sel=(s,d,k='hero')=>{const p=q(s,d);B.sel(p[0],p[1],k)};sel(44.8,5);
  set(B,MAT.YORK,[206,194,170]);B.bake=true;B.poly([q(PL.a,GP),q(PL.a,PL.d),q(PL.z,PL.d),q(PL.z,GP)].reverse(),[],F0,1,triF,{rot:[F.tx,F.ty]});
  for(let k=0;k<PL.n+1;k++){const e=k*PL.r,a=PL.a-e,z=PL.z+e,d=PL.d+e,y=s=>{const p=q(Math.max(PL.a,Math.min(PL.z,s)),d+.1),g=pav(p[0],p[1]);return[F0-(F0-g)*k/(PL.n+1),F0-(F0-g)*(k+1)/(PL.n+1)]},ya=y(a),yz=y(z),r=PL.r,last=k===PL.n;set(B,MAT.ASHLAR,[168,158,140]);
    B.q(F,[a,ya[1]-(last?.3:0),d],[z,yz[1]-(last?.3:0),d],[z,yz[0],d],[a,ya[0],d],[0,0,1]);B.q(F,[a,ya[1]-(last?.3:0),GP+.7],[a,ya[1]-(last?.3:0),d],[a,ya[0],d],[a,ya[0],GP+.7],[-1,0,0],'s');B.q(F,[z,yz[1]-(last?.3:0),GP+.7],[z,yz[1]-(last?.3:0),d],[z,yz[0],d],[z,yz[0],GP+.7],[1,0,0],'s');
    if(!last){set(B,MAT.YORK,[206,194,170]);B.q(F,[a-r,ya[1],d],[z+r,yz[1],d],[z+r,yz[1],d+r],[a-r,ya[1],d+r],[0,1,0],'t');B.q(F,[a-r,ya[1],GP+.7],[a,ya[1],GP+.7],[a,ya[1],d],[a-r,ya[1],d],[0,1,0],'t');B.q(F,[z,yz[1],GP+.7],[z+r,yz[1],GP+.7],[z+r,yz[1],d],[z,yz[1],d],[0,1,0],'t')}}B.bake=false;
  // canopy: a flat rim; each half is a shallow funnel of ribs down to its post, under glass
  const C=CN,mid=(C.a+C.z)/2;set(B,MAT.PLAIN,GOLD);sel(mid,C.d);solid(B,F,C.a,C.z,C.y0,C.y1,C.d-.22,C.d,'fktb');solid(B,F,C.a,C.z,C.y0,C.y1,.2,.42,'fktb');for(const s of[C.a,C.z-.22])B.box(F,s,s+.22,C.y0,C.y1,.42,C.d-.22,'lrtb');
  for(const[h,ps]of C.ps.entries()){const a=h?mid:C.a+.2,z=h?C.z-.2:mid,d0=.4,d1=C.d-.2,pd=C.pd,H=C.hub,Y=C.y0+.05;sel(ps,pd);
    const hgt=(s,d)=>{const u=s<ps?(ps-s)/(ps-a):(s-ps)/(z-ps),v=d<pd?(pd-d)/(pd-d0):(d-pd)/(d1-pd);return H+(Y-H)*Math.min(1,Math.max(u,v))};
    // a rib between two points: a deep thin blade, top edge on the funnel
    const rib=(s0,e0,s1,e1,w,t)=>{const l=Math.hypot(s1-s0,e1-e0),nx=-(e1-e0)/l*w/2,nd=(s1-s0)/l*w/2,y0=hgt(s0,e0)+.16,y1=hgt(s1,e1)+.16;set(B,MAT.PLAIN,GOLD);
      B.q(F,[s0-nx,y0-t,e0-nd],[s1-nx,y1-t,e1-nd],[s1+nx,y1-t,e1+nd],[s0+nx,y0-t,e0+nd],[0,-1,0],'t',[.9,.9,.9,.9]);if(low)return;for(const g of[-1,1])B.q(F,[s0+g*nx,y0-t,e0+g*nd],[s1+g*nx,y1-t,e1+g*nd],[s1+g*nx,y1,e1+g*nd],[s0+g*nx,y0,e0+g*nd],[g*nx/w*2,0,g*nd/w*2],'s')};
    for(const[s,d]of[[a,d0],[z,d0],[z,d1],[a,d1]])rib(ps,pd,s,d,.3,.34);
    const ns=low?4:7,nd=low?5:9;for(let k=1;k<ns;k++){const s=a+(z-a)*k/ns,t=s<ps?(ps-s)/(ps-a):(s-ps)/(z-ps);rib(s,d0,s,pd-(pd-d0)*t,.09,.24);rib(s,pd+(d1-pd)*t,s,d1,.09,.24);if(!low&&t>.3)rib(s,pd-(pd-d0)*t,s,pd+(d1-pd)*t,.09,.24)}
    for(let k=1;k<nd;k++){const d=d0+(d1-d0)*k/nd,t=d<pd?(pd-d)/(pd-d0):(d-pd)/(d1-pd);rib(a,d,ps-(ps-a)*t,d,.07,.2);rib(ps+(z-ps)*t,d,z,d,.07,.2);if(!low&&t>.3)rib(ps-(ps-a)*t,d,ps+(z-ps)*t,d,.07,.2)}
    // frosted panes over the ribs, and the same seen from above
    for(const[P,N]of[[[[a,d0],[z,d0]],1],[[[z,d0],[z,d1]],1],[[[z,d1],[a,d1]],1],[[[a,d1],[a,d0]],1]]){const t=[[...P[0]],[...P[1]],[ps,pd]].map(([s,d])=>{const p=q(s,d);return[p[0],p[1],hgt(s,d)+.17]});for(const g of[1,-1]){set(B,MAT.PLAIN,g>0?[216,208,164]:[226,222,200]);const v=t.map(r=>B.v(r[0],r[1],r[2]+g*.01,0,0,g,r[0],r[1],0,0,1));const c=(t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[1][1]-t[0][1])*(t[2][0]-t[0][0]);(c>0)===(g>0)?B.tri(v[0],v[1],v[2]):B.tri(v[0],v[2],v[1])}}
    set(B,MAT.PLAIN,GOLD);solid(B,F,ps-.3,ps+.3,F0,H+.12,pd-.3,pd+.3,'flrk');const p=q(ps,pd);ctx.colliders.push([p[0],p[1],.45]);ctx.glow.push([p[0],p[1],H-.5,1.4])}
  sign(B,F,C.z-9.2,C.z-5.4,C.y0+.09,C.y1-.09,C.d+.012,ctx.txt('THE CHANCERY ROSEWOOD','sans'),[70,62,44]);
  // handrails down the steps, bay trees in bronze tubs, the long bronze planters, and the lamp standards with their four gilt blocks
  if(!low){set(B,MAT.PLAIN,GOLDP);for(const s of[41.5,48.2]){const d0=PL.d-.5,d1=PL.d+PL.n*PL.r+.25,p=q(s,d1),g=pav(p[0],p[1]);sel(s,d0,'hi');for(const[d,y]of[[d0,F0],[(d0+d1)/2,(F0+g)/2-.1],[d1,g]])solid(B,F,s-.025,s+.025,y,y+.95,d-.025,d+.025,'flrk');B.q(F,[s-.03,F0+.95,d0],[s+.03,F0+.95,d0],[s+.03,g+.95,d1],[s-.03,g+.95,d1],[0,.9,.4],'t');for(const e of[-1,1])B.q(F,[s+e*.03,F0+.88,d0],[s+e*.03,g+.88,d1],[s+e*.03,g+.95,d1],[s+e*.03,F0+.95,d0],[e,0,0],'s');B.q(F,[s-.03,F0+.88,d0],[s+.03,F0+.88,d0],[s+.03,g+.88,d1],[s-.03,g+.88,d1],[0,-.9,-.4],'t')}}
  const tub=(s,d,y)=>{sel(s,d);set(B,MAT.PLAIN,BRZ);solid(B,F,s-.55,s+.55,y,y+.8,d-.55,d+.55,'flrkt');const p=q(s,d);set(B,MAT.GRASS,[84,92,60]);B.lathe(p[0],p[1],[[0,y+.78],[.5,y+.8],[.62,y+.95],[.45,y+1.1],[0,y+1.15]],low?6:9);set(B,MAT.BARK,[96,80,62]);B.lathe(p[0],p[1],[[.05,y+1],[.045,y+1.9]],5);set(B,MAT.GRASS,[66,80,48]);B.lathe(p[0],p[1],[[0,y+1.75],[.45,y+1.9],[.66,y+2.25],[.62,y+2.65],[.38,y+2.95],[0,y+3.05]],low?7:12);ctx.colliders.push([p[0],p[1],.7])};
  tub(CN.ps[0],CN.pd+1.5,F0);tub(CN.ps[1],CN.pd+1.5,F0);
  for(const[a,z]of[[2,31],[63,86]])for(let s=a;s<z-1;s+=7.25){const t=Math.min(z,s+7.25),p=q(s,6.7),r=q(t,6.7),g0=pav(p[0],p[1]),g1=pav(r[0],r[1]),y=(g0+g1)/2+.55;sel((s+t)/2,6.7);set(B,MAT.PLAIN,BRZ);solid(B,F,s,t,Math.min(g0,g1)-.15,y,6.3,7.0,'flrkt');set(B,MAT.GRASS,[104,118,66]);const u=low?2:6;for(let k=0;k<u;k++){const x0=s+.06+(t-s-.12)*k/u,x1=s+.06+(t-s-.12)*(k+1)/u,h=y+.18+.2*Math.abs(Math.sin(k*2.3+s)),xm=(x0+x1)/2;B.q(F,[x0,y,6.95],[x1,y,6.95],[xm+.2,h,6.68],[xm-.2,h,6.68],[0,.4,.9]);B.q(F,[x0,y,6.35],[x1,y,6.35],[xm+.2,h,6.62],[xm-.2,h,6.62],[0,.4,-.9])}ctx.colliders.push(['w',...p,...r])}
  for(const[s,d]of[[29.1,10.3],[61.4,9.3]]){const p=q(s,d),g=pav(p[0],p[1]);sel(s,d);set(B,MAT.PLAIN,GOLD);B.box(F,s-.07,s+.07,g,g+4.5,d-.07,d+.07,'flr');solid(B,F,s-.07,s+.07,g,g+4.5,d-.07,d+.07,'k');solid(B,F,s-.1,s+.1,g,g+.9,d-.1,d+.1,'flrkt');for(const[e,f,y]of[[-1,0,4.45],[1,0,4.45],[0,1,4.3],[0,-1,4.3]]){const x=s+e*.4,c=d+f*.4;B.box(F,Math.min(s,s+e*.3)-.04,Math.max(s,s+e*.3)+.04,g+y-.06,g+y+.06,Math.min(d,d+f*.3)-.04,Math.max(d,d+f*.3)+.04,low?'f':'flrtb');solid(B,F,x-.15,x+.15,g+y-.34,g+y+.34,c-.15,c+.15,'flrktb')}ctx.glow.push([p[0],p[1],g+4.1,.9]);ctx.colliders.push([p[0],p[1],.2])}}
// ---- the roof: terrace, golden pavilion with its thin overhanging roof, plant behind louvres
function roof(ctx){const{B,triF}=ctx,low=B.low;B.sel(...AT,'hero');B.R=null;B.bake=true;set(B,MAT.YORK,[178,174,164]);B.poly(ring(-2.3),[],K1+.02,1,triF);B.bake=false;
  for(let i=0;i<4;i++){const F=frame(B,i,-2.3,0,1),L=F.L;B.sel(...F.at(L/2,0).slice(0,2),'hero');
    // planting behind the edge
    for(let k=0;k<(low?5:11);k++){const s=L*(k+.5)/(low?5:11)+Math.sin(k*5+i)*1.5,h=.9+.7*Math.abs(Math.sin(k*3.1+i*2)),p=F.at(s,-1.2);set(B,MAT.GRASS,[92,110,62]);B.lathe(p[0],p[1],[[0,K1],[.5,K1+.3],[.6,K1+h*.6],[.3,K1+h],[0,K1+h+.15]],low?5:7)}}
  const box=(d0,d1,y0,y1,stp,ov)=>{const P=[[d0,d1],[len(0)-d0,d1],[len(0)-d0,len(1)-d1],[d0,len(1)-d1]].map(([s,t])=>at(0,s,-t));
    for(let i=0;i<4;i++){const F=new Frame([P[i],P[(i+1)%4]],1,1);F.R=null;const n=Math.round(F.L/stp),w=F.L/n;B.sel(...F.at(F.L/2,0).slice(0,2),'hero');
      const gn=Math.max(1,Math.round(n/4));if(ov)for(let k=0;k<gn;k++)glass(B,F,F.L*k/gn,F.L*(k+1)/gn,y0+.1,y1-.3,-.1,4,(k*13+i*41)&255,FRG);else{set(B,MAT.PLAIN,GOLD);B.panel(F,0,F.L,y0,y1,-.1)}
      set(B,MAT.PLAIN,GOLD);const st=low?2:1;for(let k=0;k<=n;k+=st){const s=Math.min(F.L-.05,Math.max(.05,k*w));B.box(F,s-.045*st,s+.045*st,y0,y1,-.1,.22,low?'f':'flr')}B.box(F,0,F.L,y1-.3,y1,-.1,.05,'fb')}
    const O=[[d0-ov,d1-ov],[len(0)-d0+ov,d1-ov],[len(0)-d0+ov,len(1)-d1+ov],[d0-ov,len(1)-d1+ov]].map(([s,t])=>at(0,s,-t));B.sel(...AT,'hero');B.R=null;B.bake=true;set(B,MAT.LEAD,GRY);B.poly(O,[],y1+.3,1,triF);set(B,MAT.PLAIN,GOLDP);if(ov)B.poly(O,[],y1,-1,triF,{ao:.75});B.bake=false;
    set(B,MAT.PLAIN,GOLD);for(let i=0;i<4;i++){const F=new Frame([O[i],O[(i+1)%4]],1,1);F.R=null;B.panel(F,0,F.L,y1,y1+.3)}};
  box(9,8.5,K1,P1-.3,.86,1.5);box(22,14,P1,P2-.3,.6,0)}
// ---- the gilt eagle on the edge over the doors, and the three presidents before the building and in the square
const LOOK_E=[[.27,.175,.062,.44],[.095,.060,.022,.5],0,150],LOOK_D=[[.030,.029,.028,.42],[.055,.058,.054,.5],0,170];
function figures(ctx){const{B,GH,triF}=ctx,low=B.low;ctx.statues??=[];
  const e=at(0,len(0)/2,-.12),F=frame(B,0,0,20,40),hd=Math.atan2(F.nx,F.ny)*180/Math.PI;ctx.statues.push({k:'roseagle',fig:1,x:e[0],y:e[1],h:K1+.05,hd,s:3,look:LOOK_E});
  // a tapering or plain stone block under each bronze: half width, half depth at foot and head
  const block=(x,y,hd,P,c=STN)=>{const a=hd*Math.PI/180,f=[Math.sin(a),Math.cos(a)],r=[f[1],-f[0]];B.sel(x,y,'hero');B.R=null;const at=(u,v)=>[x-r[0]*u+f[0]*v,y-r[1]*u+f[1]*v];
    for(let k=0;k<4;k++)for(let j=0;j<P.length-1;j++){const[w,d,h]=P[j],[w1,d1,h1]=P[j+1],C=(w,d)=>[[-w,d],[w,d],[w,-d],[-w,-d]],g=(k+1)%4,a0=at(...C(w,d)[k]),b0=at(...C(w,d)[g]),a1=at(...C(w1,d1)[k]),b1=at(...C(w1,d1)[g]),L=Math.hypot(b0[0]-a0[0],b0[1]-a0[1]),L1=Math.hypot(b1[0]-a1[0],b1[1]-a1[1]);if(L<.01&&L1<.01)continue;set(B,MAT.ASHLAR,c);
        let n=[[f[0],f[1]],[-r[0],-r[1]],[-f[0],-f[1]],[r[0],r[1]]][k];n=Math.abs(h1-h)<.01?[0,0,1]:[n[0],n[1],0];const V=[[...a0,h],[...b0,h],[...b1,h1],[...a1,h1]];const v=V.map((p,i)=>B.v(p[0],p[1],p[2],n[0],n[1],n[2],[0,L,L,0][i],p[2],0,0,1));
        const U=[0,1,2].map(i=>V[1][i]-V[0][i]),W=[0,1,2].map(i=>V[2][i]-V[0][i]),X=[U[1]*W[2]-U[2]*W[1],U[2]*W[0]-U[0]*W[2],U[0]*W[1]-U[1]*W[0]];if(X[0]*n[0]+X[1]*n[1]+X[2]*n[2]>0){B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}else{B.tri(v[0],v[2],v[1]);B.tri(v[0],v[3],v[2])}}
    return(d,lines)=>{const A=at(1.2,d),Z=at(-1.2,d),G=new Frame([A,Z],1,1);G.R=null;const s=Math.sign(G.nx*f[0]+G.ny*f[1]),K=s>0?G:new Frame([Z,A],1,1);K.R=null;for(const[t,w,h0,h1]of lines)sign(B,K,K.L/2-w/2,K.L/2+w/2,h0,h1,.012,ctx.txt(t,'serif'),[112,104,90])}};
  const put=(k,x,y,hd,h,s)=>{ctx.statues.push({k,fig:1,x,y,h,hd,s,look:LOOK_D});ctx.colliders.push([x,y,1])};
  {const[x,y]=FDR,g=GH(x,y),h=180+16;const t=block(x,y,h,[[2.5,2.5,g-.3],[2.5,2.5,g+.2],[2.0,2.0,g+.2],[2.0,2.0,g+.42],[1.45,1.45,g+.42],[1.35,1.35,g+.72],[1.06,1.06,g+.86],[.86,.86,g+4.15],[0,0,g+4.15]],[206,200,186]);t(.99,[['FRANKLIN DELANO',1.35,g+2.42,g+2.58],['ROOSEVELT',.85,g+2.17,g+2.33],['1882–1945',.7,g+1.87,g+2.03]]);put('pres_fdr',x,y,h,g+4.3,1.66)}
  {const[x,y]=IKE,g=ctx.GH(x,y),h=HIKE,a=h*Math.PI/180,f=[Math.sin(a),Math.cos(a)],r=[f[1],-f[0]],P=(u,v)=>[x-r[0]*u+f[0]*v,y-r[1]*u+f[1]*v];B.sel(x,y,'hero');B.R=null;
    const oc=(w,d,c)=>[[-w+c,d],[w-c,d],[w,d-c],[w,-d+c],[w-c,-d],[-w+c,-d],[-w,-d+c],[-w,d-c]].map(([u,v])=>P(u,v)),O0=oc(.76,.68,.32),O1=oc(.68,.60,.28),h0=g-.2,h1=g+1.98;set(B,MAT.ASHLAR,[214,208,194]);
    for(let k=0;k<8;k++){const a=O0[k],b=O0[(k+1)%8],c=O1[(k+1)%8],d=O1[k],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let n=[(a[0]+b[0])/2-x,(a[1]+b[1])/2-y];const l=Math.hypot(...n);n=[n[0]/l,n[1]/l];const V=[[...a,h0],[...b,h0],[...c,h1],[...d,h1]].map((p,i)=>B.v(p[0],p[1],p[2],n[0],n[1],.05,[0,L,L,0][i],p[2],0,0,1)),s=(b[0]-a[0])*n[1]-(b[1]-a[1])*n[0];if(s<0){B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3])}else{B.tri(V[0],V[2],V[1]);B.tri(V[0],V[3],V[2])}}
    const ccw=p=>{let s=0;for(let i=0;i<p.length;i++){const[a,b]=[p[i],p[(i+1)%p.length]];s+=a[0]*b[1]-a[1]*b[0]}return s>0?p:p.reverse()},round=(R,n=28)=>ccw(Array.from({length:n},(_,i)=>P(Math.cos(i*2*Math.PI/n)*R,Math.sin(i*2*Math.PI/n)*R)));
    B.poly(ccw(O1),[],h1,1,triF);set(B,MAT.GRANITE,[92,92,98]);B.poly(round(2.35),[],(x,y)=>ctx.GH(x,y)+.02,1,triF);set(B,MAT.GRANITE,[196,160,150]);B.poly(round(1.98),[],(x,y)=>ctx.GH(x,y)+.032,1,triF);set(B,MAT.PLAIN,[226,224,218]);
    for(let k=0;k<5;k++){const t=k*2*Math.PI/5+Math.PI/2,c=[Math.cos(t)*1.35,Math.sin(t)*1.35],S=Array.from({length:10},(_,i)=>{const e=t+i*Math.PI/5,q=i%2?.17:.44;return P(c[0]+Math.cos(e)*q,c[1]+Math.sin(e)*q)});B.poly(ccw(S),[],(x,y)=>ctx.GH(x,y)+.044,1,triF)}
    const e=.60+.005,A=P(.5,e+.02),Z=P(-.5,e+.02);let K=new Frame([A,Z],1,1);if(K.nx*f[0]+K.ny*f[1]<0)K=new Frame([Z,A],1,1);K.R=null;for(const[t,w,y0,y1]of[['DWIGHT',.5,1.62,1.74],['DAVID',.4,1.42,1.54],['EISENHOWER',.72,1.22,1.34]])sign(B,K,.5-w/2,.5+w/2,g+y0,g+y1,.012+(h1-g-y1)*.046,ctx.txt(t,'serif'),[150,142,128]);
    put('pres_ike',x,y,h,h1+.1,1.55)}
  {const[x,y]=REA,g=ctx.GH(x,y),h=HREA;const t=block(x,y,h,[[.85,.75,g-.3],[.85,.75,g+1.5],[0,0,g+1.5]],[214,206,186]);t(.75,[['RONALD REAGAN',1.25,g+1.0,g+1.16],['1911–2004',.7,g+.72,g+.86]]);put('pres_reagan',x,y,h,g+1.63,1.6)}}
const FDR=[-2007.52,225.52],IKE=[-2086.14,198.26],REA=[-2066.42,129.84],HIKE=72,HREA=118;
export function build(ctx){const{B}=ctx;B.flag=0;B.emis=0;B.R=null;B.ao=1;B.p2=0;
  for(let i=0;i<4;i++){grid(ctx,i);foot(ctx,i)}entrance(ctx);roof(ctx);figures(ctx);
  // dark core behind the glass: keeps daylight out of the shell
  set(B,MAT.PLAIN,[30,30,32]);B.sel(...AT,'base');B.bake=true;const C=ring(-4.2);for(let i=0;i<4;i++){const F=new Frame([C[i],C[(i+1)%4]]);F.R=null;B.panel(F,0,F.L,25,K1-.1)}const C2=ring(-.7);for(let i=0;i<4;i++){const F=new Frame([C2[i],C2[(i+1)%4]]);F.R=null;B.panel(F,0,F.L,EB+.05,K1-.05)}B.bake=false;
  B.flag=0;B.c=[255,255,255]}
