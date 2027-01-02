// Westminster station at street level: the two flights of steps in Parliament Street and the one on the Embankment beside Boadicea, each under its
// iron frame with the lettered board and the roundel; the roundel on its mast, the news stand and the bollards before the arcade in Bridge Street;
// the souvenir stalls at the foot of the bridge; and the dwarf wall with its tall railing on the south side, where no steps come up any more.
// Every place was found from street photographs with known cameras.
import{MAT,Frame}from'./builder.js?v=3c857997';
import{tools,cutOut,mend,well,off,mix,INK,RED,BLUE,WHITE,STEEL}from'./lm_cx_kit.js?v=3c857997';
import{shutOld}from'./lm_oxcirc.js?v=3c857997';
const hyp=Math.hypot,PI=Math.PI,cos=Math.cos,sin=Math.sin;
// l/r = left and right as one walks down; 0 = the top step under the frame, 1 = the far end
const WELLS=[
  {k:'W',l0:[-265.30,-951.44],r0:[-268.10,-951.18],l1:[-266.0,-958.43],r1:[-268.87,-958.2],big:1},
  {k:'E',l0:[-233.50,-953.84],r0:[-235.96,-953.53],l1:[-233.92,-961.5],r1:[-236.38,-961.19],big:1},
  {k:'R',l0:[-80.98,-957.55],r0:[-82.33,-957.55],l1:[-81.5,-963.9],r1:[-82.78,-963.85]}];
// west face of the granite parapet that stands over the river
const WALL=[[-81.52,-964.5],[-80.6,-954.2],[-79.55,-942.6],[-78.83,-934.6]];
const wallX=y=>{for(let i=0;i<WALL.length-1;i++){const[a,b]=[WALL[i],WALL[i+1]];if(y>=a[1]&&y<=b[1])return mix(a[0],b[0],(y-a[1])/(b[1]-a[1]))}return null};
// the dwarf wall on the south side, from the bridge to Big Ben
const SOUTH=[[-68.3,-1002.5],[-73.6,-1002.9],[-78.5,-1002],[-82.3,-1001.2],[-90.4,-998.7],[-94.5,-997.3],[-113.2,-995.4],[-121.58,-994.16]];
const southY=x=>{for(let i=0;i<SOUTH.length-1;i++){const[b,a]=[SOUTH[i],SOUTH[i+1]];if(x>=a[0]&&x<=b[0])return mix(a[1],b[1],(x-a[0])/(b[0]-a[0]))}return null};
// pavement held level where the survey grid lets it slide towards the river and the garden
export function deck(x,y,raw){
  if(x>-86&&x<-77&&y>-966.4&&y<-934.6){const w=wallX(Math.max(-964.5,y)),r=raw(x,y);if(w!=null&&x<=w+.24)return mix(r,Math.max(r,raw(-86,y)),Math.min(1,(-934.6-y)/3.4))}
  if(x>-94.52&&x<-82&&y<-993&&y>-1002){const s=southY(x);if(s!=null&&y>=s-.2&&y<s+2)return Math.max(raw(x,y),raw(x,s+2))}
  return null}
const quad=w=>{const i=w.big?.14:.12,L=off([w.l0,w.l1],w.k==='R'?0:-i),R=off([w.r0,w.r1],i);return{L,R,ring:[L[0],L[1],R[1],R[0]]}};
const ccw=p=>{let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]});return s>0?p:[...p].reverse()};
const inW=(w,x,y,e)=>{const c=[w.l0,w.l1,w.r1,w.r0],m=[(w.l0[0]+w.r1[0])/2,(w.l0[1]+w.r1[1])/2],d=[w.l1[0]-w.l0[0],w.l1[1]-w.l0[1]],l=hyp(...d),u=[d[0]/l,d[1]/l],X=x-m[0],Y=y-m[1];return Math.abs(X*u[0]+Y*u[1])<l/2+e&&Math.abs(X*u[1]-Y*u[0])<hyp(w.l0[0]-w.r0[0],w.l0[1]-w.r0[1])/2+e};
// stalls: the two ends of the open front, left to right as one stands before it, and how deep they are
const SP=(a,b,d)=>{const l=hyp(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*d,(b[0]-a[0])/l*d];return[a,b,[b[0]+n[0],b[1]+n[1]],[a[0]+n[0],a[1]+n[1]]]};
const STALLS=[{K:SP([-81.75,-971.05],[-78.35,-973.75],1.35),k:'A'},{K:SP([-70,-971.65],[-69.5,-975.23],1.45),k:'B'}],NEWS=[-168.2,-163.85,-971.2,-969.5],LAMPS=[[-149.8,-973.4,14.9,1],[-82.25,-976.11,16.4]],MAST=[-151.8,-972.15],TOTEM=[-72.17,-974.18];
const PHB=[];for(let i=-4;i<15;i++){const x=-162.7+i*1.5727;PHB.push([x,-972.8-(x+162.7)*.0636])}
const KERB=[[-273.5,-965.25],[-272.05,-964.85],[-270.6,-964.35],[-269.2,-963.75],[-267.95,-963],[-266.75,-962.1],[-265.7,-961.05],[-264.86,-959.92],[-264.26,-958.6],[-263.78,-957.21],[-263.2,-955.81],[-262.9,-954.38],[-262.8,-952.93],[-262.8,-951.5],[-264.5,-948.6],[-265.4,-947.5],[-265.2,-946.2],[-265.1,-944.8]];
export function plan(ctx){const{D}=ctx,O=ctx.inst;
  if(D.g?.i){shutOld(D,/^Westminster/);const n0=D.g.v.length/3;
    for(const w of WELLS)cutOut(D,ccw(quad(w).ring));
    // the sheet of the ground is taken up where it sags; build() lays it level again
    for(let i=0;i<WALL.length-1;i++){const[a,b]=[WALL[i],WALL[i+1]];if(!i)cutOut(D,ccw([[-86,-966.4],[a[0]+.2,-966.4],[a[0]+.2,a[1]],[-86,a[1]]]));cutOut(D,ccw([[-86,a[1]],[a[0]+.2,a[1]],[b[0]+.2,b[1]],[-86,b[1]]]))}
    for(const i of[3,4]){const[b,a]=[SOUTH[i],SOUTH[i+1]];cutOut(D,ccw([[a[0],a[1]-.15],[b[0],b[1]-.15],[b[0],b[1]+2],[a[0],a[1]+2]]))}
    mend(D,n0,[-27400,-100600,-6200,-92500])}
  else shutOld(D,/^Westminster/);
  const near=(x,y,e)=>WELLS.some(w=>inW(w,x,y,e))||STALLS.some(({K:[a,b,c]})=>{const l=hyp(b[0]-a[0],b[1]-a[1]),d=hyp(c[0]-b[0],c[1]-b[1]),u=((x-a[0])*(b[0]-a[0])+(y-a[1])*(b[1]-a[1]))/l,v=((x-b[0])*(c[0]-b[0])+(y-b[1])*(c[1]-b[1]))/d;return u>-e&&u<l+e&&v>-e&&v<d+e})||LAMPS.some(q=>hyp(q[0]-x,q[1]-y)<.3+e)||(x>NEWS[0]-e&&x<NEWS[1]+e&&y>NEWS[2]-e&&y<NEWS[3]+e);
  // lamp, signal and telephone box where the photographs have them
  const mv=(k,x,y,X,Y)=>{for(const q of O[k]||[])if(hyp(q[0]-x,q[1]-y)<.5){q[0]=X;q[1]=Y}};mv('lamp',-268.61,-964.97,-278.45,-965);mv('signal',-261.57,-951,-262.95,-950.35);mv('phone',-261.89,-944.01,-271.2,-944.05);mv('signal',-88.89,-960.51,-88.9,-962.9);
  for(const k in O)if(Array.isArray(O[k])){const car=/bus|cab|car$/.test(k);if(car)continue;const e=k==='person'?.45:.4;O[k]=O[k].filter(q=>!near(q[0],q[1],e)&&hyp(q[0]-MAST[0],q[1]-MAST[1])>.5&&hyp(q[0]-TOTEM[0],q[1]-TOTEM[1])>.5)}
  if(O.person)O.person=O.person.filter(q=>{const w=q[1]>-966&&q[1]<-934.6?wallX(Math.max(-964.5,q[1])):null;if(w!=null&&q[0]>w-.35&&q[0]<w+1)return false;const s=q[1]<-990?southY(q[0]):null;return!(s!=null&&Math.abs(q[1]-s)<.45)});
  if(D.pt?.tree){const T=D.pt.tree,ok=T.map(t=>!near(t[0],t[1],1)&&hyp(t[0]+68.9,t[1]+999.2)>.5);D.pt.tree=T.filter((_,i)=>ok[i]);if(D.th?.length===T.length)D.th=D.th.filter((_,i)=>ok[i])}
  const gone=([t,l])=>{const at=(x,y)=>hyp(l[0][0]-x,l[0][1]-y)<.3;return at(-235.3,-952.8)||at(-266.9,-951)||at(-121.58,-994.16)||at(-68.3,-1002.4)||at(-83.42,-1002.32)||at(-96.63,-1001.71)};
  if(D.fence)D.fence=D.fence.filter(f=>!gone(f));
  // ribbed bollards along both kerbs, each place read from two photographs; they join the borough's measured ones
  if(O.bollard){O.bollard=O.bollard.filter(q=>hyp(q[0]+263.5,q[1]+957.8)>.5);for(const[L,a]of[[KERB,10],[PHB,3]])for(const[x,y]of L)if(!O.bollard.some(q=>hyp(q[0]-x,q[1]-y)<.7)&&Math.abs(x+149.8)>.6)O.bollard.push([x,y,a,1,0])}
  if(O.lamp)O.lamp=O.lamp.filter(q=>hyp(q[0]+162.17,q[1]+972.8)>.5&&hyp(q[0]+73.12,q[1]+979.54)>.5);if(O.signal)O.signal.push([-79.1,-979.5,95,1],[-89.2,-976.2,6.9,1])}
const GRA=[132,128,120],TILE=[150,148,140],CREAM=[168,158,134];
export function build(ctx){const{B,low,GH}=ctx.B?{B:ctx.B,low:ctx.B.low,GH:ctx.GH}:ctx,T=tools(ctx),{pl,fr,at,sel,face,tube,bx,sweep,along,sheet,stairs,topOf,ring,words,post,say}=T;
  B.bake=false;B.ao=1;B.emis=0;B.flag=0;B.R=null;
  const gr=c=>{B.m=MAT.GRANITE;B.c=c||GRA;B.flag=0};
  const ball=(x,y,h,r,n=6)=>B.lathe(x,y,[[0,h-r],[r*.75,h-r*.66],[r,h],[r*.75,h+r*.66],[0,h+r]],low?4:n);
  // a flat ribbon through points of a wall plane: p(s,y) gives the map point
  const ribbon=(P,L,w,ref)=>{for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],d=[b[0]-a[0],b[1]-a[1]],l=hyp(...d)||1,n=[-d[1]/l*w/2,d[0]/l*w/2];for(const r of[ref,[-ref[0],-ref[1]]])face([P(a[0]-n[0],a[1]-n[1]),P(b[0]-n[0],b[1]-n[1]),P(b[0]+n[0],b[1]+n[1]),P(a[0]+n[0],a[1]+n[1])],r)}};
  // one S of the scroll band, one unit high and about half as wide, curled in at both ends
  const SC=(()=>{const q=[];for(let i=0;i<=5;i++){const t=i/5,a=PI*(-.5+1.62*t),r=.1+.13*t;q.push([.26+r*cos(a)*1.02,.755+r*sin(a)])}return[...q,...q.map(([x,y])=>[.5-x,1-y]).reverse()]})();
  // ---- paving laid level, in the colour each street has in the photographs
  {const TN=ctx.D.tn,tone=(x,y)=>{const C=[145,137,126];if(!TN)return C;const[x0,y0,S,nx,ny,t]=TN,u=Math.max(0,Math.min(nx-1.001,(x-x0)/S)),v=Math.max(0,Math.min(ny-1.001,(y-y0)/S)),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,f=(p,q,o)=>t.charCodeAt((q*nx+p)*2+o)-65,G=o=>((f(i,j,o)*(1-a)+f(i+1,j,o)*a)*(1-b)+(f(i,j+1,o)*(1-a)+f(i+1,j+1,o)*a)*b)/30-1,l=Math.exp(G(0)*.125),w=Math.exp(G(1)*.02);return[C[0]*l*w,C[1]*l,C[2]*l/w]};
    const lay=(rows,n)=>{for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const Q=[[j,i],[j,i+1],[j+1,i+1],[j+1,i]].map(([r,k])=>[mix(rows[r][0][0],rows[r][1][0],k/n),mix(rows[r][0][1],rows[r][1][1],k/n)]);B.sel(Math.floor(Q[0][0]/160)*160+80,Math.floor(Q[0][1]/160)*160+80,'ground');const v=Q.map(([x,y])=>{B.m=MAT.YORK;B.c=tone(x,y);return B.v(x,y,deck(x,y,ctx.raw)??ctx.raw(x,y),0,0,1,x,y,0,0,1)});B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}};
    B.flag=1;if(ctx.D.g?.i){const{R}=quad(WELLS[2]),row=(y,x)=>[[-86,y],[x??wallX(Math.max(-964.5,y))+.2,y]],rx=y=>mix(R[0][0],R[1][0],(y-R[0][1])/(R[1][1]-R[0][1]));
      lay([row(-966.4),row(-965.2),row(-964.5),row(R[1][1])],3);lay([-963.85,-962.3,-960.7,-959.1,-957.55].map(y=>row(y,rx(y))),3);lay([-957.55,-956,-954.2,-952,-950,-947.5,-945,-942.6,-940,-938,-936.9,-935.8,-934.6].map(y=>row(y)),3);
      const r=x=>[[x,southY(x)+2],[x,southY(x)-.15]];lay([-94.5,-92.5,-90.4,-88.3,-86.3,-84.3,-82.3].map(r),2)}B.flag=0}
  // ---- the black railing of Parliament Street: plinth, spear-headed bars, scrolls and the slanting strip at the foot
  function spears(path,g){const C=path,G=()=>g;gr([120,117,110]);const c=path[1];sel(...c);
    sweep(C,[[-.17,-.3],[-.17,.27],[-.14,.31],[.16,.31],[.16,-.1]],G,{flip:1,ao:[.6,1,1,1,.6]});
    pl(INK);const y0=.31,rails=[[y0+.04,.035],[y0+.19,.03],[y0+.62,.03],[y0+.8,.025],[y0+1.06,.035]];
    for(const[y,h]of rails)sweep(C,[[-.022,y-h/2],[-.022,y+h/2],[.022,y+h/2],[.022,y-h/2]],G,{ends:0,flip:1});
    if(low){sheet(C,G,y0,y0+1.42);return}
    for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],L=hyp(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=Math.round(L/.135),p=L/n,ref=[u[1],-u[0]],P=(s,y)=>[a[0]+u[0]*s,a[1]+u[1]*s,g+y];
      for(let k=1;k<n;k++){const[x,y]=P(k*p,0);sel(x,y);tube([x,y,g+y0+.62],[x,y,g+y0+1.19],.01,3);B.lathe(x,y,[[.034,g+y0+1.14],[.011,g+y0+1.19],[.024,g+y0+1.27],[0,g+y0+1.43]],4)}
      const m=Math.round(L/.4),w=L/m;for(let k=0;k<m;k++){const s=k*w;sel(P(s,0)[0],P(s,0)[1],'hi');for(const f of[0,1])ribbon(P,SC.map(([x,y])=>[s+(f?w-x*w*.98:x*w*.98),y0+.21+y*.39]),.02,ref);for(const e of[0,.33,.67])ribbon(P,[[s+w*e+.02,y0+.05],[s+w*e+.1,y0+.18]],.03,ref);ribbon(P,[[s,y0+.05],[s,y0+.62]],.018,ref)}}
    sel(...c)}
  // the heavier standards at the corners and where the stays stand
  const standard=(x,y,g,top)=>{pl(INK);sel(x,y);B.lathe(x,y,[[.085,g+.3],[.085,g+.44],[.05,g+.48],[.045,g+1.3],[.075,g+1.34],[.075,g+1.4],[.045,g+1.44],[.04,top-.1],[.065,top-.06],[.03,top]],low?4:8)};
  // ---- the frame over the top step. a, b = feet of its posts as one looks at the lettering from the street; q = heights above the pavement
  function frame(a,b,g,q){const F=fr(a,b),L=F.L,k=q.k,P=(s,y)=>{const p=F.at(s,0);return[p[0],p[1],g+y]},n=low?3:6;pl(INK);at(F,L/2);
    const r=Math.min(.42*k,q.top-q.sp),arch=[[0,q.foot],[0,q.sp]];for(let i=1;i<=(low?3:6);i++){const t=i/(low?3:6)*PI/2;arch.push([r*(1-cos(t)),q.sp+(q.top-q.sp)*sin(t)])}
    const full=[...arch,...arch.map(([s,y])=>[L-s,y]).reverse()];for(let i=0;i<full.length-1;i++)tube(P(...full[i]),P(...full[i+1]),i===0||i===full.length-2?.03:.022,n);
    for(const s of[0,L]){const[x,y]=P(s,0);B.lathe(x,y,[[.1,g+q.base-(q.base?0:.14)],[.1,g+q.base+.2],[.06,g+q.base+.26],[.05,g+q.foot-.22],[.09,g+q.foot-.16],[.09,g+q.foot-.08],[.045,g+q.foot],[.03,g+q.foot+.22]],low?4:8);for(const h of[q.bb-.04,q.bt+.05,q.sp])ball(x,y,g+h,.05)}
    for(const s of[r*.9,L-r*.9]){const[x,y]=P(s,q.top);B.lathe(x,y,[[.012,g+q.top],[.035,g+q.top+.05],[.03,g+q.top+.08],[0,g+q.top+.16]],low?4:6)}
    // curled leaves along the top of the arch and at its shoulders
    if(!low)for(const[f,e]of[[.3,1],[.4,1],[.6,-1],[.7,-1]]){const o=P(L*f,q.top),h=.09*k,c=[[0,0],[e*h*.6,h*.5],[e*h*.35,h],[-e*h*.25,h*.8]].map(([a,b])=>P(L*f+a,q.top+b));sel(o[0],o[1],'hi');for(let i=0;i<3;i++)tube(c[i],c[i+1],.009,3)}
    if(!low)for(const[s,e]of[[0,-1],[L,1]]){sel(P(s,0)[0],P(s,0)[1],'hi');tube(P(s,q.sp+.04),P(s+e*.07*k,q.sp+.2*k),.014,3);tube(P(s+e*.07*k,q.sp+.2*k),P(s+e*.02,q.sp+.3*k),.01,3)}at(F,L/2);
    // the spire, which runs down through the ring as a rod and hangs below the board
    const[mx,my]=P(L/2,0);tube([mx,my,g+q.bt],[mx,my,g+q.top+.05],.013,n);ball(mx,my,g+q.top+.28*k,.045);B.lathe(mx,my,[[.03,g+q.top],[.018,g+q.top+.1],[.014,g+q.top+.4*k],[.02,g+q.top+.44*k],[.004,g+q.top+1.0*k]],low?3:5);
    B.lathe(mx,my,[[0,g+q.bb-.33*k],[.03,g+q.bb-.27*k],[.045,g+q.bb-.2*k],[.02,g+q.bb-.14*k],[.03,g+q.bb-.07*k],[.02,g+q.bb]],low?4:6);
    // the board, lettered on both faces
    const d=.045;for(const e of[q.bb-.05*k,q.bt+.05*k,q.bt+.14*k])tube(P(0,e),P(L,e),.014,n);
    for(const E of[F,fr(b,a)]){at(E,L/2);pl([20,23,24]);B.box(E,.035,L-.035,g+q.bb,g+q.bt,-.001,d,'flrtb');pl([70,72,74]);if(!low)for(const[y0,y1]of[[q.bb+.012,q.bb+.02],[q.bt-.02,q.bt-.012]])B.panel(E,.05,L-.05,g+y0,g+y1,d+.002);
      const H=q.bt-q.bb,W=[236,236,230],o=d+.004;B.emis=14;words(E,'Westminster Station',L/2,g+q.bb+H*.57,H*.8,o,W,'serif',L*.8);const h=H*.45;
      if(q.sub){words(E,'Public Subway',L*.3,g+q.bb+H*.22,h,o,W,'serif',L*.38);words(E,'Toilets',L*.72,g+q.bb+H*.19,h*.9,o,W,'serif',L*.18);if(!low){pl(W);at(E,L*.9,'hi');for(let i=0;i<3;i++){const s=L*.855+i*.075*k;B.panel(E,s-.012,s+.012,g+q.bb+H*.1,g+q.bb+H*.25,o);B.panel(E,s-.01,s+.01,g+q.bb+H*.265,g+q.bb+H*.3,o)}words(E,'City of Westminster',L/2,g+q.bb+H*.89,H*.12,o,[190,190,184],'serif')}}
      B.emis=0}
    const hd=Math.atan2(b[1]-a[1],-(b[0]-a[0]))*180/PI;ring(mx,my,g+q.rc,hd,q.R,{e:22});B.emis=0;ctx.glow?.push([mx,my,g+q.rc,.5])}
  // a stay: up from the side rail, then bent over and up to the post of the frame
  const stay=(f,p,g,h0,h1)=>{const top=[p[0],p[1],g+h1],k=[mix(f[0],p[0],.06),mix(f[1],p[1],.06),g+h0+.42];pl(INK);sel(...f);B.lathe(f[0],f[1],[[.06,g+h0-.12],[.075,g+h0-.04],[.03,g+h0+.02],[.022,g+h0+.1]],low?4:7);tube([f[0],f[1],g+h0],[f[0],f[1],g+h0+.34],.018,5);tube([f[0],f[1],g+h0+.34],k,.018,5);tube(k,top,.018,5)};
  // ---- one open stair
  function flight(w){const{L,R}=quad(w),m=hyp(L[1][0]-L[0][0],L[1][1]-L[0][1]),gs=[w.l0,w.r0,w.l1,w.r1].map(p=>GH(p[0]-(w.k==='R'?1.2:0),p[1])),g=Math.max(...gs),u=[(L[1][0]-L[0][0])/m,(L[1][1]-L[0][1])/m],ext=(p,d)=>[p[0]+u[0]*d,p[1]+u[1]*d],E=3.2;
    const n=Math.floor((m-.45)/.283),dep=n*.172,W=well([[L[0],R[0]],[L[1],R[1]],[ext(L[1],E),ext(R[1],E)]],[[0,g],[.3,g],[m-.15,g-dep],[m+E,g-dep]]),top=g+(w.big?.31:.4),f=g-dep,head=f+2.3;topOf(g);
    sel(...L[1]);gr([150,146,138]);const gl=(p,d)=>(w.k==='R'?deck(p[0],p[1],ctx.raw):null)??GH(p[0]+d,p[1]),z0=gl(L[0],0),z1=gl(R[0],0),F0=ext(L[0],-.14),F1=ext(R[0],-.14);// a stone sill takes the slope of the pavement up to the level of the first step
    face([[...F0,z0+.004],[...F1,z1+.004],[...R[0],g+.006],[...L[0],g+.006]],[0,0,1]);face([[...L[0],g+.006],[...R[0],g+.006],[...W.at(.3)[1],g+.002],[...W.at(.3)[0],g+.002]],[0,0,1]);face([[...L[0],z0-.4],[...R[0],z1-.4],[...R[0],g],[...L[0],g]],[-u[0],-u[1]]);face([[...L[0],z0-.4],[...R[0],z1-.4],[...R[0],g],[...L[0],g]],u,.5);for(const[p,q,z,t]of[[L[0],F0,z0,-1],[R[0],F1,z1,1]])face([[...p,z-.1],[...q,z-.1],[...q,z+.004],[...p,g+.006]],[-u[1]*-t,u[0]*-t]);
    stairs(W,{step:[126,124,119],nose:[214,206,170],floor:[122,114,102],dark:.14,ao:s=>s<.2?1:.5});
    const wall=(a,b,y0,y1,ref,c,a0,a1)=>{pl(c);face([[...a,y0],[...b,y0],[...b,y1],[...a,y1]],ref,[a0,a0,a1,a1])},side=[u[1],-u[0]];
    for(const[S,s]of[[L,-1],[R,1]]){const ref=[side[0]*-s,side[1]*-s],e=ext(S[1],E);
      // tiles in courses, a dark band along the steps, the light failing as one goes down
      for(let i=0,N=low?2:4;i<N;i++){const y0=mix(f,g-.02,i/N),y1=mix(f,g-.02,(i+1)/N);wall(S[0],S[1],y0,y1,ref,TILE,.38+.5*i/N,.38+.5*(i+1)/N)}
      wall(S[0],S[1],g-.02,(w.k==='R'&&s<0)?g+.25:top-.05,ref,GRA,.9,1);B.emis=9;wall(S[1],e,f,head,ref,TILE,.55,.55);B.emis=0;
      if(!low){pl([66,64,62]);const q=(a,t)=>{const p=W.at(a)[s<0?0:1];return[p[0]+ref[0]*.004,p[1]+ref[1]*.004,t]};face([q(.3,g+.02),q(m-.15,f+.02),q(m-.15,f+.17),q(.3,g+.17)],ref,.7)}
      // the yellow handrail
      if(w.big||s>0){pl([206,168,40]);const o=.09,p=(a,h)=>{const q=W.at(a)[s<0?0:1];return[q[0]+ref[0]*o,q[1]+ref[1]*o,h]};const A=p(.02,g+.28),K=p(.3,g+.92),Z=p(m-.1,f+.92);tube(A,K,.02,6);tube(K,Z,.02,6);if(!low)for(let i=0;i<5;i++){const a=mix(.5,m-.4,i/4),h=mix(K[2],Z[2],(a-.3)/(m-.4)),t=p(a,h),b=W.at(a)[s<0?0:1];tube(t,[b[0],b[1],h-.06],.01,4)}}}
    // the end over the passage, and the passage itself with its lamps
    const a=W.at(m)[0],b=W.at(m)[1];wall(a,b,head,g-.02,[-u[0],-u[1]],TILE,.5,.85);wall(a,b,g-.02,top-.05,[-u[0],-u[1]],GRA,.9,1);
    const a2=ext(L[1],E),b2=ext(R[1],E);B.emis=14;wall(a2,b2,f,head,[-u[0],-u[1]],[196,194,184],.6,.6);pl([170,168,160]);face([[...a,head],[...b,head],[...b2,head],[...a2,head]],[0,0,-1],.5);B.emis=170;pl([255,246,226]);const c=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=ext(c,.5),e=ext(c,2.2),x=side.map(v=>v*.07);face([[d[0]-x[0],d[1]-x[1],head-.02],[d[0]+x[0],d[1]+x[1],head-.02],[e[0]+x[0],e[1]+x[1],head-.02],[e[0]-x[0],e[1]-x[1],head-.02]],[0,0,-1]);B.emis=0;
    for(const[p,q]of[[w.l0,w.l1],[w.l1,w.r1],[w.r1,w.r0],[w.r0,w.l0]])post(p,q);
    return{g,W,m}}
  const Q={k:1,base:.31,foot:1.5,bb:2.55,bt:3.12,sp:3.85,top:4.3,rc:3.67,R:.42,sub:1};
  for(const w of WELLS){const{g,m}=flight(w);if(w.big){
      spears([w.l0,w.l1,w.r1,w.r0],g);for(const p of[w.l1,w.r1])standard(...p,g,g+2.0);
      frame(w.r0,w.l0,g,Q);for(const[a,b]of[[w.l0,w.l1],[w.r0,w.r1]]){const t=2.88/hyp(b[0]-a[0],b[1]-a[1]),f=[mix(a[0],b[0],t),mix(a[1],b[1],t)];standard(...f,g,g+1.56);stay(f,a,g,1.58,3.14)}}
    else rail(w,g)}
  // ---- the Embankment stair: a plain grey railing on a granite kerb against the parapet
  function rail(w,g){const P=[w.r0,w.r1,w.l1],G=()=>g;gr([126,122,113]);sel(...w.r1);sweep(P,[[-.16,-.3],[-.16,.36],[-.13,.4],[.14,.4],[.14,-.1]],G,{flip:1,ao:[.6,1,1,1,.6]});
    pl([92,94,92]);for(const[y,h,d]of[[.47,.03,.02],[1.36,.045,.032]])sweep(P,[[-d,y-h/2],[-d,y+h/2],[d,y+h/2],[d,y-h/2]],G,{ends:0,flip:1});
    if(low)sheet(P,G,.4,1.36,[92,94,92]);else for(const[x,y]of along(P,.105)){sel(x,y);tube([x,y,g+.4],[x,y,g+1.35],.008,4)}
    for(const[x,y,dx,dy]of along(P,1.55)){pl([84,86,84]);bx(x,y,Math.atan2(dx,dy)*180/PI,.05,.05,g+.38,g+1.38,'kt')}
    const a=[w.r0[0]-.12,w.r0[1]-.07],b=[-80.68,-957.67],q={k:.7,base:.0,foot:1.45,bb:2.8,bt:3.2,sp:3.7,top:3.92,rc:3.52,R:.285,sub:1};frame(a,b,g,q);
    for(const[p,f]of[[a,[-82.5,-960.2]],[b,[-81.02,-960.2]]])stay(f,p,g,1.3,3.02);
    // the pier of the parapet with its cast-iron lamp, after the photographs
    {const x=-80.02,y=-955.2,z=9.5,l=-79.72;gr([128,121,113]);bx(x,y,-84.5,.78,1.5,7.3,z-.14,'k');bx(x,y,-84.5,.9,1.62,z-.14,z,'ktb');pl([46,38,35]);const n=low?6:12;B.lathe(l,y,[[.3,z-.01],[.3,z+.07],[.22,z+.14],[.25,z+.24],[.17,z+.34],[.2,z+.5],[.16,z+.62],[.17,z+.78],[.25,z+.84],[.25,z+.89],[.15,z+.93],[.17,z+.98],[.12,z+1.05],[.135,z+1.15],[.075,z+2.82],[.09,z+2.86],[.14,z+2.95],[.14,z+3.02],[.07,z+3.1],[.05,z+3.18],[.03,z+3.24]],n);
      if(!low)for(let i=0;i<4;i++){const a=i*PI/2+.5,c=cos(a),s=sin(a);tube([l+c*.05,y+s*.05,z+3.14],[l+c*.25,y+s*.25,z+3.34],.012,3);tube([l+c*.25,y+s*.25,z+3.34],[l+c*.33,y+s*.33,z+3.6],.012,3)}
      B.lathe(l,y,[[.31,z+3.58],[.35,z+3.6],[.35,z+3.66],[.3,z+3.69]],n);B.emis=70;pl([244,236,214]);B.lathe(l,y,[[.03,z+3.26],[.16,z+3.32],[.27,z+3.5],[.31,z+3.6]],n);B.emis=20;pl([214,212,204]);B.lathe(l,y,[[.31,z+3.68],[.25,z+3.82],[.13,z+3.9]],n);B.emis=0;pl([46,38,35]);B.lathe(l,y,[[.14,z+3.88],[.1,z+3.96],[.12,z+4.02],[.1,z+4.06],[.13,z+4.18],[.02,z+4.16]],low?5:8);ctx.glow?.push([l,y,z+3.5,1]);
      // a black litter bin before the railing
      const bg=ctx.GH(-83.15,-961.35);pl([25,26,28]);bx(-83.15,-961.35,-86,.62,.5,bg-.03,bg+1.02,'kt');bx(-83.15,-961.35,-86,.68,.56,bg+1.02,bg+1.1,'ktb');if(!low){pl([8,8,9]);bx(-83.41,-961.37,-86,.42,.01,bg+.74,bg+.9,'');pl([176,150,70]);bx(-83.41,-961.37,-86,.2,.01,bg+.42,bg+.5,'')}ctx.colliders.push([-83.15,-961.35,.4])}
    // the plate with the name of the road, towards the pavement
    const F=fr([w.r1[0]+.02,-962.2].map((v,i)=>i?v:-82.68),[-82.75,-963.2]);at(F,F.L/2);pl([236,236,230]);B.box(F,0,F.L,g+.78,g+1.16,.03,.05,'flrtb');words(F,'VICTORIA',F.L/2-.03,g+1.07,.2,.053,[24,24,26],'sans',.62);words(F,'EMBANKMENT SW1',F.L/2,g+.95,.17,.053,[24,24,26],'sans',.88);words(F,'CITY OF WESTMINSTER',F.L/2,g+.845,.08,.053,[176,30,40],'sans',.7)}
  // ---- black boxes of the utilities against Boadicea's plinth, and the slim post with its yellow head
  {const g=GH(-82.6,-967);pl([26,27,29]);for(const[y,w,h]of[[-967.68,.74,1.36],[-968.44,.56,1.34],[-966.15,.5,.66]]){sel(-82.1,y);bx(-82.08,y,-90,w,.38,g-.05,g+h);if(!low){pl([14,15,16]);bx(-82.28,y,-90,.012,.012,g+.06,g+h-.06,'');pl([40,42,44]);bx(-82.28,y+w*.3,-90,.05,.02,g+h*.5,g+h*.5+.1,'');pl([26,27,29])}}
    sel(-82.55,-965.2);bx(-82.55,-965.2,-90,.1,.1,g-.05,g+1.3);pl([214,178,30]);bx(-82.55,-965.2,-90,.11,.11,g+1.3,g+1.5)}
  // ---- the roundel on its mast in Bridge Street
  {const[x,y]=MAST,g=GH(x,y),h=10.5;sel(x,y);pl([150,152,152]);B.lathe(x,y,[[.13,g-.03],[.13,g+.05],[.075,g+.09],[.065,h-.3]],low?6:12);const r=.55,w=r*1.2,t=.09;for(const s of[0,180]){const a=(100+s)*PI/180,N=[sin(a),cos(a)],U=[-N[1],N[0]],F=fr([x-U[0]*w,y-U[1]*w],[x+U[0]*w,y+U[1]*w]),c=w,n=low?14:26;at(F,c);pl([120,122,124]);T.arc(F,c,h,[[r,t],[r+.008,t],[r+.008,-.001]],n,0,2*PI);pl([30,31,34]);T.disc(F,c,h,r*.73,t*.4,n);pl(RED);B.emis=20;T.arc(F,c,h,[[r*.7,t*.4],[r*.7,t],[r,t]],n,0,2*PI);pl(BLUE);B.box(F,0,F.L,h-.115,h+.115,0,t+.03,'flrtb');B.emis=34;words(F,'UNDERGROUND',c,h,.33,t+.036,[244,244,244],'sans',w*1.84);B.emis=0}
    B.emis=0;ctx.glow?.push([x,y,h,.7]);post([x-.08,y],[x+.08,y])}
  // the black lamp columns: a tall square foot with a gilt band, a slim shaft and one lantern
  for(const[x,y,z,big]of LAMPS){const g=GH(x,y);sel(x,y);pl([22,23,25]);if(big){bx(x,y,3,.5,.5,g-.05,g+.3,'kt');bx(x,y,3,.4,.4,g+.3,g+1.8,'kt');pl([104,80,40]);bx(x,y,3,.3,.3,g+1.8,g+1.86,'kt');B.lathe(x,y,[[.13,g+2.1],[.13,g+2.16]],low?6:10);pl([22,23,25]);B.lathe(x,y,[[.14,g+1.86],[.12,g+2.1],[.12,g+2.2],[.07,g+2.3],[.07,g+2.6]],low?6:10);
      pl([226,226,222]);bx(x+.01,y-.1,183,.36,.02,g+2.45,g+2.98);if(!low){pl([120,122,126]);for(let i=0;i<6;i++)bx(x+.01,y-.113,183,.29,.002,g+2.52+i*.07,g+2.54+i*.07,'')}pl([22,23,25])}
    else B.lathe(x,y,[[.13,g-.03],[.13,g+1.1],[.1,g+1.16],[.06,g+1.25]],low?5:9);
    B.lathe(x,y,[[.06,g+1.2],[.05,z-1.1],[.1,z-1.05],[.1,z-.98],[.05,z-.9],[.05,z-.72],[.16,z-.68]],low?5:9);B.emis=40;pl([240,232,208]);B.lathe(x,y,[[.15,z-.68],[.24,z-.25]],low?5:8);B.emis=0;pl([22,23,25]);B.lathe(x,y,[[.27,z-.25],[.27,z-.2],[.12,z-.06],[.03,z]],low?5:8);ctx.glow?.push([x,y,z-.45,1]);post([x-.12,y],[x+.12,y])}
  // the river roundel on its black and blue post, for the pier
  {const[x,y]=TOTEM,g=GH(x,y),h=12.15;sel(x,y);pl([22,26,34]);bx(x,y,-120,.52,.14,g-.03,g+3.0);pl([30,92,170]);bx(x,y,-120,.53,.15,g+1.95,g+2.25,'k');pl([224,120,40]);bx(x,y,-120,.4,.15,g+1.55,g+1.8,'k');pl([60,62,66]);tube([x,y,g+3],[x,y,h-.25],.03,5);
    for(const s of[0,180]){const t=(-120+s)*PI/180,N=[sin(t),cos(t)],U=[-N[1],N[0]],F=fr([x-U[0]*.45,y-U[1]*.45],[x+U[0]*.45,y+U[1]*.45]);at(F,F.L/2);pl([40,150,206]);T.arc(F,F.L/2,h,[[.27,-.001],[.27,.04],[.37,.04],[.37,-.001]],low?12:22,0,2*PI);pl(BLUE);B.box(F,0,F.L,h-.08,h+.08,0,.06,'flrtb');words(F,'RIVER',F.L/2,h,.17,.066,WHITE,'sans',.7)}post([x-.25,y],[x+.25,y])}
  news();for(const s of STALLS)stall(s);south();sign20();
  // ---- the news stand under its canvas roof
  function news(){const[x0,x1,y0,y1]=NEWS,g=GH((x0+x1)/2,y0),e=8.42,c=(y0+y1)/2;sel((x0+x1)/2,c);const TIM=[92,62,40];pl(TIM);const r=(a,b,c,d)=>[[a,c],[a,d],[b,d],[b,c]];
    const X0=x0+.55,X1=x1-.55,Y0=y0+.25,Y1=y1-.1;
    // counter, posts and back
    bx((X0+X1)/2,(Y0+Y1)/2,180,X1-X0,Y1-Y0,g-.05,g+.85,'kt');pl([38,30,26]);bx((X0+X1)/2,Y1-.12,180,X1-X0,.1,g+.8,e);pl(TIM);for(const x of[X0,(X0+X1)/2,X1])for(const y of[Y0,Y1])bx(x,y,180,.09,.09,g,e,'k');
    const cols=[[116,34,36],[158,150,136],[36,50,86],[136,112,52],[52,80,58],[120,72,84],[30,30,34],[92,112,126]];let q=7;const rnd=()=>q=(q*37+59)&255;
    // papers and cards in racks on the three open sides
    const F=[fr([X0,Y0],[X1,Y0]),fr([X1,Y0],[X1,Y1]),fr([X0,Y1],[X0,Y0])];F.forEach((f,j)=>{const n=Math.floor((f.L-.1)/(low?.4:.16)),R=low?3:8;for(let i=0;i<n;i++)for(let k=0;k<R;k++){const s=.07+i*(f.L-.1)/n;if(k>R/2&&!j&&Math.abs(s/f.L-.5)<.2)continue;const cn=(i*i*3+k*5+i*k*2+(rnd()>>5))%8;const w=(f.L-.1)/n*.84,h=1.7/R,y=g+.1+k*1.72/R;at(f,s,low?'hero':'hi');pl(cols[cn].map(v=>v*.7+6));B.q(f,[s,y,.13],[s+w,y,.13],[s+w,y+h*.92,.05],[s,y+h*.92,.05],[0,.3,.95])}
      if(!low)for(let i=0;i<Math.floor(f.L/.34);i++){const s=.2+i*.34,p=f.at(s,.06),y=e-.42-(i%2)*.06;at(f,s,'hi');pl(cols[rnd()%8]);B.lathe(p[0],p[1],[[.15,y],[.14,y+.02],[.085,y+.03],[.07,y+.12],[0,y+.14]],6)}
      // dark skirt flaring under the eaves, and the timber board with the name
      at(f,f.L/2);pl([40,33,30]);B.q(f,[-.1,e-.32,.08],[f.L+.1,e-.32,.08],[f.L+.3,e-.02,.34],[-.3,e-.02,.34],[0,-.5,.8]);if(!j){pl([104,68,40]);B.box(f,.3,f.L-.3,e-.3,e-.05,.2,.25,'flrtb');words(f,'NEWS STAND',f.L/2,e-.175,.24,.255,[214,190,140],'serif',1.5)}});
    // canvas: two peaks with a sagging ridge between them
    const P1=[x0+1.25,c,9.62],P2=[x1-1.25,c,9.62],M=[(P1[0]+P2[0])/2,c,9.44],C=[[x0,y0,e],[x1,y0,e],[x1,y1,e],[x0,y1,e]],mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2-.16],mf=[M[0],y0,e],mb=[M[0],y1,e];pl(CREAM);
    const tent=(a,b,p)=>{const o=mid(a,p),t=mid(b,p),n=[(a[1]-b[1])*-1,(a[0]-b[0])*-1];let ref=[(a[0]+b[0])/2-p[0],(a[1]+b[1])/2-p[1],1.2];face([a,b,t,o],ref);face([o,t,p],[ref[0],ref[1],.6])};
    tent(C[0],mf,P1);tent(mf,C[1],P2);tent(C[1],C[2],P2);tent(C[2],mb,P2);tent(mb,C[3],P1);tent(C[3],C[0],P1);for(const[m,t]of[[mf,-1],[mb,1]])for(const p of[P1,P2]){const o=mid(m,p);face([m,o,M],[0,t,1]);face([o,p,M],[0,t,1])}
    for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4];face([[a[0],a[1],e-.11],[b[0],b[1],e-.11],b,a],[a[1]-b[1],b[0]-a[0]].map(v=>-v))}for(const p of[P1,P2])ball(p[0],p[1],p[2]+.03,.05);
    B.emis=60;pl([255,240,206]);bx((X0+X1)/2,c,180,X1-X0-.6,.06,e-.14,e-.1,'kb');B.emis=0;ctx.glow?.push([(X0+X1)/2,Y0,e-.3,.5]);
    const K=[[X0,Y0-.1],[X1,Y0-.1],[X1,Y1],[X0,Y1]];K.forEach((a,i)=>post(a,K[(i+1)%4]))}
  // ---- a souvenir stall hung all round with hats, bags and shirts
  function stall({K,k}){const A=k==='A',X=(K[0][0]+K[2][0])/2,Y=(K[0][1]+K[2][1])/2,g=GH(X,Y),e=g+(A?2.5:2.65),W0=hyp(K[1][0]-K[0][0],K[1][1]-K[0][1]),D0=hyp(K[2][0]-K[1][0],K[2][1]-K[1][1]),hd=Math.atan2(K[1][1]-K[0][1],-(K[1][0]-K[0][0]))*180/PI;
    sel(X,Y);pl([30,28,29]);bx(X,Y,hd,W0-.4,D0-.4,g-.05,e,'k');pl(A?[20,58,44]:[40,38,40]);bx(X,Y,hd,W0+(A?.5:0),D0+(A?.5:0),e,e+.07);if(A){pl([16,46,36]);bx(X,Y,hd,W0-.2,D0-.2,e+.07,e+.2,'kt')}
    let q=A?11:83;const rnd=()=>q=(q*37+59)&255,RD=[120,20,26],NV=[16,24,60],BK=[20,20,23],GY=[74,76,82],WT=[176,172,164],PK=[128,64,88],SK=[62,86,118],OC=[120,96,44],PAL=[[BK,NV,BK,GY],[RD,WT,NV],[GY,BK,WT,PK],[NV,RD,BK],[WT,SK,PK,OC],[BK,RD,OC]];
    for(let j=0;j<4;j++){const f=fr(K[j],K[(j+1)%4]),nb=Math.max(1,Math.round(f.L/.8)),bw=f.L/nb,lod=low?'hero':'hi';
      for(let b=0;b<nb;b++){const s0=b*bw+.02,w=bw-.05,kind=(b*2+j+(A?0:3))%5,P=PAL[(b*5+j*2+(A?0:1))%6],col=()=>P[rnd()%P.length],Q=(s,y,W,H,z,c,t=.06,k=0)=>{at(f,s,lod);pl(c);B.q(f,[s+k,y,z],[s+W-k,y,z],[s+W,y+H,z-t],[s,y+H,z-t],[0,.2,.97])};
        // each bay holds its own goods: shirts on hangers, rows of caps, bags with the flag, scarves, or racks of small things
        if(low){for(let r=0;r<5;r++)for(let i=0;i<3;i++)Q(s0+i*w/3,g+.14+r*.46,w/3-.03,.4,-.03-.03*((i+r)%2),col().map(v=>v*.85));continue}
        if(kind===0)for(let r=0;r<3;r++)for(let i=0;i<2;i++){const W=w/2-.02,s=s0+i*w/2,y=g+.14+r*.78,c=col();Q(s+W*.14,y,W*.72,.66,-.03-.02*i,c,.02);Q(s,y+.44,W*.3,.22,-.045-.02*i,c,.02,.03);Q(s+W*.7,y+.44,W*.3,.22,-.045-.02*i,c,.02,.03);Q(s+W*.34,y+.34,W*.32,.16,-.02-.02*i,c===WT?RD:WT,.006)}
        else if(kind===1)for(let r=0;r<7;r++){pl([40,34,30]);for(let i=0;i<3;i++){const p=f.at(s0+w*(i+.5)/3,-.02),y=g+.2+r*.31;at(f,s0+w*(i+.5)/3,'hi');pl(col());B.lathe(p[0],p[1],[[.125,y],[.105,y+.07],[0,y+.15]],5)}}
        else if(kind===2)for(let r=0;r<4;r++)for(let i=0;i<2;i++){const W=w/2-.05,s=s0+i*w/2+.02,y=g+.16+r*.58,c=(r+i+b)%3?col():NV;Q(s,y,W,.4,-.02,c,.03);Q(s+W*.25,y+.4,.02,.13,-.05,c,.01);Q(s+W*.75-.02,y+.4,.02,.13,-.05,c,.01);if(c===NV){Q(s,y+.15,W,.1,-.022,WT,.002);Q(s+W/2-.05,y,.1,.4,-.012,WT,.03);Q(s,y+.175,W,.05,-.014,RD,.002);Q(s+W/2-.025,y,.05,.4,-.006,RD,.03)}}
        else if(kind===3)for(let r=0;r<2;r++)for(let i=0;i<7;i++){const y=g+.2+r*1.12+.05*(rnd()%4);Q(s0+i*w/7,y,w/7-.012,g+1.25+r*1.12-y,-.02-.02*(i%2),col(),.02)}
        else for(let r=0;r<10;r++)for(let i=0;i<5;i++)Q(s0+i*w/5,g+.14+r*.225,w/5-.03,.17,-.02,col(),.05)}
      // a row of caps along the eaves
      if(!low)for(let i=0,n=Math.round(f.L/.3);i<n;i++){const s=(i+.5)*f.L/n,p=f.at(s,.12);at(f,s,'hi');pl([RD,BK,WT,NV][(i+j)%4]);B.lathe(p[0],p[1],[[.12,e-.3],[.1,e-.24],[0,e-.17]],5)}
      // strings of bags and toys at the corners
      if(!low)for(const s of[.08,f.L-.08])for(let i=0;i<5;i++){const p=f.at(s,.1),y=g+.95+i*.28;at(f,s,'hi');pl([[190,150,96],[170,40,46],[210,206,196]][(i+j)%3]);B.lathe(p[0],p[1],[[0,y],[.09,y+.1],[0,y+.24]],4)}
      at(f,f.L/2);if(!low){pl([70,54,40]);B.box(f,0,f.L,g+.03,g+.1,-.25,.04,'flrtb')}
      if(!A){pl(j?[70,20,22]:[186,24,28]);B.box(f,j?0:-.1,f.L+(j?0:.1),e+.02,e+.82,-.05,.06,'flrtb');if(!j){words(f,'BUY TICKETS HERE',f.L*.56,e+.58,.44,.065,[250,214,40],'sans',f.L*.78);words(f,'HOP-ON HOP-OFF',f.L*.56,e+.22,.42,.065,[245,240,230],'sans',f.L*.76);pl([120,14,18]);B.panel(f,f.L*.02,f.L*.14,e+.16,e+.66,.066);pl([236,232,224]);B.panel(f,f.L*.03,f.L*.13,e+.3,e+.5,.07)}}
      else{pl([18,52,40]);B.q(f,[-.25,e-.16,.3],[f.L+.25,e-.16,.3],[f.L+.25,e+.07,.25],[-.25,e+.07,.25],[0,0,1])}
      post(K[j],K[(j+1)%4])}
    B.emis=50;pl([255,240,206]);const f=fr(K[0],K[1]);at(f,f.L/2);B.box(f,.3,f.L-.3,e-.1,e-.05,.1,.15,'fb');B.emis=0;ctx.glow?.push([(K[0][0]+K[1][0])/2,(K[0][1]+K[1][1])/2,e-.3,.5])}
  // ---- the south side: dwarf wall of grey granite with a weathered coping, and the tall railing with its flowered heads
  function south(){const P=[...SOUTH].reverse(),H=(x,y)=>Math.max(GH(x,y+.5),x<-90?ctx.raw(x,y+3):0);// west to east: the pavement lies to the left
    for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],c=[(a[0]+b[0])/2,(a[1]+b[1])/2];sel(...c)}
    const S=along(P,low?6:3).map(q=>[q[0],q[1]]);gr([118,116,108]);sel(-90,-998.7);sweep(S,[[-.2,-1.6],[-.2,.8],[-.24,.82],[-.24,.9],[0,.97],[.24,.9],[.24,.82],[.2,.8],[.2,-1.3]],H,{flip:1,ao:[.5,.9,1,1,1,1,1,.95,.6]});
    pl([33,30,29]);const y0=.94,hT=2.28;for(const[y,h]of[[y0+.08,.04],[y0+.66,.035],[hT,.045],[hT-.16,.03]])sweep(S,[[-.022,y-h/2],[-.022,y+h/2],[.022,y+h/2],[.022,y-h/2]],H,{ends:0,flip:1});
    if(low)sheet(S,H,y0,hT+.24,[33,30,29]);else{let i=0;for(const[x,y]of along(P,.155)){const g=H(x,y);sel(x,y);tube([x,y,g+y0],[x,y,g+hT+.02],.011,3);
        i++%3?B.lathe(x,y,[[.008,g+hT],[.034,g+hT+.07],[0,g+hT+.2]],3):B.lathe(x,y,[[.034,g+hT+.04],[.01,g+hT+.1],[.032,g+hT+.17],[0,g+hT+.28]],4)}
      // closer bars in the lower half
      for(const[x,y]of along(P,.155,{mid:1})){if(x<-94.5)continue;const g=H(x,y);sel(x,y,'hi');tube([x,y,g+y0],[x,y,g+y0+.66],.008,3)}}
    for(const[x,y,dx,dy,s]of along(P,3.1)){const g=H(x,y);sel(x,y);pl([33,30,29]);bx(x,y,Math.atan2(dx,dy)*180/PI,.07,.07,g+y0,g+hT+.1,'kt');B.lathe(x,y,[[.03,g+hT+.1],[.06,g+hT+.16],[.03,g+hT+.22],[.05,g+hT+.34],[0,g+hT+.52]],low?4:6);
      // its stay on the garden side, and the curled brackets
      tube([x+dy*.55,y-dx*.55,g+.86],[x,y,g+y0+.95],.016,4);if(!low)for(const k of[-1,1])tube([x+dx*k*.05,y+dy*k*.05,g+hT+.02],[x+dx*k*.24,y+dy*k*.24,g+hT-.15],.01,4)}
    for(let i=0;i<P.length-1;i++)post(P[i],P[i+1]);
    const t=[-84.6,-1000.46],F=fr([t[0]+.22,t[1]+.07],[t[0]-.22,t[1]-.07]);at(F,F.L/2);pl([232,232,228]);B.box(F,0,F.L,GH(...t)+1.62,GH(...t)+1.94,.03,.04,'flrtb');words(F,'WARNING',F.L/2,GH(...t)+1.86,.09,.043,[190,30,34],'sans')}
  // ---- 20 mph on its black post with two flat heads
  function sign20(){for(const[x,y,hd,sun]of[[-82.09,-979.24,-95],[-84.4,-996.7,-95,1]]){const g=GH(x,y);sel(x,y);pl([26,27,29]);B.lathe(x,y,[[.1,g-.03],[.1,g+.85],[.055,g+.95],[.045,g+5.6],[0,g+5.62]],low?5:8);pl([30,31,33]);B.lathe(x,y,[[.05,g+2.95],[.3,g+3.0],[.3,g+3.06],[.05,g+3.1]],low?6:12);
      if(sun){pl([24,28,44]);const q=[[-.45,-.28,5.35],[.45,-.28,5.35],[.45,.28,5.85],[-.45,.28,5.85]].map(([a,b,z])=>[x+a,y+b,g+z]);face(q,[0,-.67,.75]);pl([150,152,154]);face(q.map(v=>[v[0],v[1],v[2]-.03]),[0,.67,-.75])}
      for(const s of[0,180]){const t=(hd+s)*PI/180,N=[sin(t),cos(t)],U=[-N[1],N[0]],F=fr([x-U[0]*.38,y-U[1]*.38],[x+U[0]*.38,y+U[1]*.38]),c=F.L/2;at(F,c);pl(WHITE);T.disc(F,c,g+2.55,.3,.075,low?12:20);pl([196,28,34]);T.arc(F,c,g+2.55,[[.285,.07],[.285,.08],[.375,.08],[.375,-.001]],low?12:24,0,2*PI);words(F,'20',c,g+2.55,.5,.082,[22,22,24],'sans')}
      post([x-.06,y],[x+.06,y])}}
  B.emis=0;B.flag=0}
