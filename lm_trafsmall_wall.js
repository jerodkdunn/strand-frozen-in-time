// North wall of Trafalgar Square between the west stairs and the George IV plinth, with the piers of Cunningham, Jellicoe and Beatty.
// Heights and depths of the piers were solved from 17 photographs together (tools/fit/pier.py); the rhythm of the parapet is read off a level view of the whole wall.
import{MAT,Frame}from'./builder.js?v=3c857997';
import{place,say,clearing}from'./lm_trafsmall.js?v=3c857997';
import{SW,SH}from'./brands.js?v=3c857997';
/** grains of the granite over a flat face (d one depth, or the two depths at foot and head of a sloping one): bands of one printed strip, each begun at another place */
function grain(B,ctx,F,s0,s1,h0,h1,d,c,seed=1){const e=ctx.glyph('speck',1024);if(!e||B.low)return;const m=B.m,k=B.c,f=B.flag;B.m=MAT.PLAIN;B.c=c;B.flag=2;const PX=.00125,H=62*PX,W=1000*PX;let n=seed*7;const v1=(e.y+1)/SH,v0=(e.y+63)/SH;
  for(let h=h0;h<h1-.01;h+=H)for(let s=s0,g=0;s<s1-.005;g++){n=(n*73+41)%997;const o=g?0:n/997*.8,w=Math.min(W*(1-o),s1-s),t=Math.min(H,h1-h),u0=(e.x+12+o*1000)/SW,u1=u0+w/PX/SW,a=n%2?[v0,v0+(v1-v0)*t/H]:[v1,v1+(v0-v1)*t/H],i=[[s,h,u0,a[0]],[s+w,h,u1,a[0]],[s+w,h+t,u1,a[1]],[s,h+t,u0,a[1]]].map(([x,y,u,v])=>B.fv(F,x,y,d.length?d[0]+(d[1]-d[0])*(y-h0)/(h1-h0):d,0,0,1,u,v,1));B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3]);s+=w}
  B.m=m;B.c=k;B.flag=f}
const A=[-372.5,-164.5],Z=[-347,-157.6],L=Math.hypot(Z[0]-A[0],Z[1]-A[1]),DX=[(Z[0]-A[0])/L,(Z[1]-A[1])/L],IN=[DX[1],-DX[0]];
const at=(s,d)=>[A[0]+DX[0]*s+IN[0]*d,A[1]+DX[1]*s+IN[1]*d],sd=(x,y)=>[(x-A[0])*DX[0]+(y-A[1])*DX[1],(x-A[0])*IN[0]+(y-A[1])*IN[1]];
export const HEAD=(Math.atan2(IN[0],IN[1])*180/Math.PI+360)%360;
// along the wall: middles of the three piers; groups of six balusters; the door of the old police room
const PIER=[['cunningham',.36,'CUNNINGHAM','1883-1963'],['jellicoe',9.34,'JELLICOE','1859-1935'],['beatty',18.46,'BEATTY','1871-1936']],SEAT=2.37,TOP=3.80,SD=.03;
const GROUP=[[1.58,3.58],[4.20,6.21],[6.83,8.86],[10.29,12.40],[13.05,15.15],[15.74,17.72],[19.20,21.25],[21.90,23.95]],DOOR=[13.02,15.10],BENCH=[1.95,6.05,10.5,16.35,20.7],BIN=[4.05,8.55,17.55];
export function wallPlan(ctx){ctx.trafWall=true;clearing(ctx,(x,y,k)=>{const[s,d]=sd(x,y);if(k==='person')return s>-1&&s<L+1&&d>-.7&&d<2.1;if(k==='lamp'||k==='bin'||k==='bench')return s>-1&&s<L+1&&d>-1.5&&d<2.8;return s>-1&&s<L+1&&d>-.8&&d<1.2});
  for(const k of['street_lamp','bench','waste_basket'])if(ctx.D.pt?.[k])ctx.D.pt[k]=ctx.D.pt[k].filter(p=>{const[s,d]=sd(p[0],p[1]);return!(s>-1&&s<L+1&&d>-1.5&&d<2.8)})}
export function wall(ctx){const{B}=ctx,low=B.low,set=(m,c)=>{B.m=m;B.c=c;B.flag=0;B.emis=0};B.sel(...at(L/2,0),'hero');
  const g=9.4,Y=h=>g+h,F=new Frame([A,Z]);F.R=null;const ends={m0:1e-9,m1:1e-9},ring={m0:1,m1:1},G=[134,139,146],G2=[126,131,138],DK=[84,87,92],MICA=[86,90,96],WHITE=[172,176,182],P=new Frame([at(0,SD),at(L,SD)]);P.R=null;
  const spans=(a,b,cut)=>{let r=[[a,b]];for(const[c,d]of cut)r=r.flatMap(([p,q])=>d<=p||c>=q?[[p,q]]:[[p,c],[d,q]].filter(([x,y])=>y-x>.01));return r};
  const piers=PIER.map(p=>[p[1]-.557,p[1]+.557]);
  // ---- the wall itself: skirting, two courses of ashlar, the projecting band, the foot of the parapet
  B.bake=true;for(const[a,b]of spans(0,L,[DOOR])){set(MAT.GRANITE,G2);B.mould(F,a,b,[[.36,Y(-.3)],[.355,Y(.50)],[.345,Y(.515)],[.10,Y(1.09)],[.05,Y(1.112)]],a<DOOR[0]?{m0:0,m1:0}:{m0:0,m1:0});B.panel(F,a,b,Y(1.10),Y(2.225),.045)}
  B.panel(F,DOOR[0],DOOR[1],Y(2.05),Y(2.225),.045);set(MAT.GRANITE,G);
  B.mould(F,0,L,[[.045,Y(2.205)],[.135,Y(2.225)],[.135,Y(2.235)],[.060,Y(2.60)],[.060,Y(2.845)],[.085,Y(2.86)],[.10,Y(2.885)],[.095,Y(2.915)],[.07,Y(2.935)],[-.03,Y(2.94)]],{m0:0,m1:0});
  // back of the parapet, towards the terrace
  const K=new Frame([Z,A]);K.R=null;const back=.42;B.mould(K,0,L,[[back,Y(1.9)],[back,Y(2.93)],[back-.08,Y(2.94)]],{m0:0,m1:0});
  // capping with its small mouldings
  for(const[fr,o]of[[F,0],[K,back-.03]])B.mould(fr,0,L,[[-.05+o,Y(3.575)],[0+o,Y(3.58)],[.02+o,Y(3.60)],[.055+o,Y(3.625)],[.075+o,Y(3.66)],[.085+o,Y(3.70)],[.085+o,Y(3.755)],[.06+o,Y(3.775)],[-.2,Y(3.79)]],{m0:0,m1:0});
  // ---- solid blocks between the balusters, balusters
  const solid=spans(0,L,GROUP);for(const[a,b]of solid){B.panel(F,a,b,Y(2.93),Y(3.59),-.02);B.panel(K,L-b,L-a,Y(2.93),Y(3.59),back-.08);for(const[s,sg]of[[a,-1],[b,1]])if(s>.01&&s<L-.01)B.q(F,...(sg>0?[[s,Y(2.93),-.02],[s,Y(2.93),-back+.08],[s,Y(3.59),-back+.08],[s,Y(3.59),-.02]]:[[s,Y(2.93),-back+.08],[s,Y(2.93),-.02],[s,Y(3.59),-.02],[s,Y(3.59),-back+.08]]),[sg,0,0],'s')}
  B.bake=false;
  const pr=low?[[.100,0],[.100,.12],[.052,.20],[.098,.40],[.106,.44],[.106,.56],[.098,.60],[.052,.80],[.100,.88],[.100,1]]:[[.102,0],[.102,.115],[.090,.125],[.060,.165],[.050,.205],[.060,.27],[.082,.33],[.094,.385],[.094,.43],[.108,.44],[.108,.56],[.094,.57],[.094,.615],[.082,.67],[.060,.73],[.050,.795],[.060,.835],[.090,.875],[.102,.885],[.102,1]];
  for(const[p,q]of GROUP)for(let i=0;i<6;i++){const c=p+(q-p)*(i+.5)/6,m=at(c,-.18),W=(u,v)=>[m[0]+DX[0]*u+IN[0]*v,m[1]+DX[1]*u+IN[1]*v],f=new Frame([[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].map(([u,v])=>W(u*.05,v*.05)).reverse());f.R=null;B.mould(f,0,f.L,pr.map(([r,h])=>[r-.05,Y(2.93+.655*h)]),ring)}
  // ---- joints of the ashlar
  if(!low){B.sel(...at(L/2,0),'hi');set(MAT.PLAIN,DK);const J=(s0,s1,h0,h1,d)=>B.panel(F,s0,s1,Y(h0),Y(h1),d);for(const[p,q]of spans(0,L,[DOOR,...piers]))J(p,q,1.664,1.672,.0475);
    J(0,L,2.596,2.602,.0630);for(const[p,q]of spans(0,L,[DOOR,...piers])){grain(B,ctx,F,p,q,Y(1.13),Y(2.19),.0468,MICA,3);grain(B,ctx,F,p,q,Y(0),Y(.50),[.3585,.3565],MICA,11);grain(B,ctx,F,p,q,Y(.52),Y(1.085),[.3445,.1040],MICA,13)}for(const[p,q]of spans(0,L,piers))grain(B,ctx,F,p,q,Y(2.24),Y(2.59),[.1362,.0642],MICA,17);for(const[p,q]of solid.flatMap(r=>spans(...r,piers.map(([a,b])=>[a+.2,b-.2]))))grain(B,ctx,F,p,q,Y(2.95),Y(3.57),-.0188,MICA,19);for(const[p,q]of spans(0,L,piers))grain(B,ctx,F,p,q,Y(2.62),Y(2.84),.0618,MICA,5);for(const[p,q]of GROUP)for(const e of[p-.003,q+.003])J(e-.003,e+.003,3.60,3.78,.0875);B.sel(...at(L/2,0),'hero')}
  // ---- the piers
  const Q=(s,hw,v0,v1)=>{const f=new Frame([at(s-hw,SD+v0),at(s-hw,SD+v1),at(s+hw,SD+v1),at(s+hw,SD+v0)]);f.R=null;return f},flat=(s,hw,v0,v1,h)=>B.poly([at(s-hw,SD+v0),at(s+hw,SD+v0),at(s+hw,SD+v1),at(s-hw,SD+v1)],[],h,1,ctx.triF);
  PIER.forEach(([k,s,N,Yr],n)=>{const S=SEAT;B.bake=true;set(MAT.GRANITE,[142,147,154]);
    // shaft and its cap
    B.mould(Q(s,.36,-.45,0),0,9,[[0,Y(S+.30)],[0,Y(3.60)]],ends);B.mould(new Frame([at(s+.36,-.45+SD),at(s-.36,-.45+SD)]),0,.72,[[0,Y(1.9)],[0,Y(3.6)]],ends);
    const cap=new Frame([at(s+.36,SD),at(s+.36,SD-.45),at(s-.36,SD-.45),at(s-.36,SD),at(s+.36,SD)]);cap.R=null;B.mould(cap,0,cap.L,[[0,Y(3.585)],[.015,Y(3.60)],[.02,Y(3.62)],[.06,Y(3.65)],[.085,Y(3.69)],[.10,Y(3.70)],[.10,Y(3.775)],[.085,Y(3.795)],[0,Y(3.815)],[-.2,Y(3.82)]],ring);
    // rising step, sloping shoulders, the band course, the seat and the block with the name
    const q=Q(s,.421,-.01,.064);B.mould(q,0,q.L,[[0,Y(S+.30)],[0,Y(S+.487)],[-.014,Y(S+.501)],[-.07,Y(S+.503)]],ends);
    const tf=(p,o)=>{const e=i=>[p[i][0]-p[0][0],p[i][1]-p[0][1],p[i][2]-p[0][2]],[a,b]=[e(1),e(2)];let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const l=(Math.hypot(...n)||1)*(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0?-1:1);n=n.map(x=>x/l);B.q(F,...p.map(([u,y,v])=>[s+u,Y(S+y),SD+v]),n,Math.abs(n[1])>.8?'t':Math.abs(n[0])>.7?'s':'f')};
    // shoulder block: front a concave slope, sides sloping too, a level seat cut into it for the bust
    const T=[[.424,.321,.106],[.430,.305,.116],[.437,.262,.150],[.443,.20,.215],[.452,.10,.33],[.460,.012,.418]],c=k==='cunningham'?.335:.172,sh=low?[T[0],T[2],T[5]]:T;
    for(const g of[1,-1]){const C_=c*g;tf([[C_,.321,-.01],[.415*g,.321,-.01],[.415*g,.321,.106],[C_,.321,.106]],[0,1,0]);for(let i=0;i<sh.length-1;i++){const a=sh[i],b=sh[i+1];tf([[C_,b[1],b[2]],[b[0]*g,b[1],b[2]],[a[0]*g,a[1],a[2]],[C_,a[1],a[2]]],[0,1,1]);tf([[b[0]*g,b[1],b[2]],[b[0]*g,b[1],-.01],[a[0]*g,a[1],-.01],[a[0]*g,a[1],a[2]]],[g,.2,0]);tf([[C_,0,b[2]],[C_,b[1],b[2]],[C_,a[1],a[2]],[C_,0,a[2]]],[-g,0,0])}}
    tf([[-c,0,.106],[c,0,.106],[c,.321,.106],[-c,.321,.106]],[0,0,1]);tf([[-c,.321,.106],[c,.321,.106],[c,.321,-.01],[-c,.321,-.01]],[0,1,0]);flat(s,c,.10,.55,Y(S)+.014);
    {const q=Q(s,.501,-.01,.418);B.mould(q,0,q.L,[[.008,Y(S-.112)],[0,Y(S)],[-.01,Y(S+.012)],[-.16,Y(S+.013)]],ends);const r=Q(s,.335,.40,.55);B.mould(r,0,r.L,[[.0,Y(S-.116)],[0,Y(S-.004)],[-.004,Y(S)]],ends)}
    set(MAT.GRANITE,[145,150,157]);const q2=Q(s,.557,-.01,.490);B.mould(q2,0,q2.L,[[0,Y(-.3)],[0,Y(S-.150)],[-.018,Y(S-.124)],[-.2,Y(S-.112)]],ends);B.bake=false;set(MAT.PLAIN,[141,146,153]);const r2=Q(s,.35,.35,.581);B.mould(r2,0,r2.L,[[0,Y(-.3)],[0,Y(S-.124)],[-.004,Y(S-.12)],[-.1,Y(S-.1195)]],ends);B.bake=false;
    if(!low){set(MAT.PLAIN,DK);for(const y of[S-.593,S-1.14,S-1.72])B.mould(r2,0,r2.L,[[.0015,Y(y-.003)],[.0015,Y(y+.003)]],ends);for(const y of[S-.80,S-1.5])B.mould(q2,0,q2.L,[[.0015,Y(y-.003)],[.0015,Y(y+.003)]],ends)}
    if(!low){const c=(r2.L-.70)/2,c2=(q2.L-1.114)/2;B.sel(...at(s,SD),'hi');
      for(const[C,n]of[[MICA,2],[WHITE,9]]){grain(B,ctx,r2,c,c+.70,Y(.0),Y(S-.126),.0007,C,n);for(const[a,b]of[[c2,c2+.207],[c2+.907,c2+1.114]])grain(B,ctx,q2,a,b,Y(0),Y(S-.152),.0007,C,n+1);for(const[a,b]of[[0,c2],[q2.L-c2,q2.L]])grain(B,ctx,q2,a,b,Y(0),Y(S-.152),.0007,C,n+2);const f=new Frame([at(s-1,SD),at(s+1,SD)]);f.R=null;grain(B,ctx,f,.64,1.36,Y(S+.50),Y(3.58),.0007,C,n+3);grain(B,ctx,f,.58,1.42,Y(S+.325),Y(S+.485),.0647,C,n+4);grain(B,ctx,f,1-.499,1.499,Y(S-.110),Y(S-.002),[.4265,.4187],C,n+5);grain(B,ctx,f,1-.335,1.335,Y(S-.114),Y(S-.006),.5507,C,n+15);const cc=k==='cunningham'?.335:.172;if(k!=='cunningham')grain(B,ctx,f,1-cc,1+cc,Y(S+.02),Y(S+.32),.1067,C,n+6);for(let i=0;i<5;i++){const a=T[i],b=T[i+1];for(const[u,v]of[[1-b[0]+.006,1-cc],[1+cc,1+b[0]-.006]])grain(B,ctx,f,u,v,Y(S+b[1]),Y(S+a[1]),[b[2]+.0012,a[2]+.0012],C,n+7+i)}}B.sel(...at(s,SD),'hero')}
    const m=r2.L/2;say(B,ctx,r2,m,Y(S-.27),N.length>8?.104:.118,N,[50,49,47],{f:'hum',k:N.length>8?1.06:1.2});say(B,ctx,r2,m,Y(S-.40),.092,Yr,[50,49,47],{f:'hum',k:1.12});
    lamp(ctx,at(s,SD-.21),Y(3.82));if(k&&ctx.bust!==false){const p=at(s,SD);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h:Y(S),hd:HEAD,s:1,look:LOOK[n]})}});
  // ---- door with its granite frame
  {const[a,b]=DOOR,w=.19,h=2.07,d=.02;B.bake=true;set(MAT.GRANITE,[139,144,151]);B.box(F,a,b,Y(-.2),Y(.03),d,.20,'ft');for(const[p,q,f]of[[a,a+w,'fr'],[b-w,b,'fl']])B.box(F,p,q,Y(-.2),Y(h),d,.17,f+(f==='fr'?'l':'r'));B.box(F,a+w,b-w,Y(h-.10),Y(h),d,.17,'fb');B.box(F,a,b,Y(h-.001),Y(h),d,.17,'t');set(MAT.PLAIN,[34,38,39]);B.panel(F,a+w,b-w,Y(0),Y(h-.1),d);B.bake=false;
    set(MAT.PLAIN,[14,15,16]);const m=(a+b)/2+.12;B.panel(F,m-.006,m+.006,Y(.02),Y(h-.1),d+.004);if(!low){set(MAT.PLAIN,[214,206,196]);B.panel(F,m-.64,m-.36,Y(1.36),Y(1.52),d+.006);B.panel(F,m+.30,m+.50,Y(1.36),Y(1.52),d+.006);set(MAT.PLAIN,[150,40,36]);B.panel(F,m-.62,m-.38,Y(1.47),Y(1.50),d+.008);set(MAT.PLAIN,[120,118,112]);B.box(F,m-.14,m-.11,Y(.95),Y(1.15),d,d+.05,'flrtb')}}
  // ---- seats: two long timbers on dark drums, a round rail for the back; bins
  for(const s of BENCH){const n=low?8:14;B.sel(...at(s,1.3),'hi');const rod=(h,d,r,a,b,cl)=>{set(MAT.PLAIN,cl);const pt=[];for(let i=0;i<=n;i++){const t=i/n*6.2832;pt.push([d+Math.sin(t)*r,h+Math.cos(t)*r,Math.sin(t),Math.cos(t)])}for(let i=0;i<n;i++){const[p,q]=[pt[i],pt[i+1]];B.q(F,[a,Y(q[1]),q[0]],[b,Y(q[1]),q[0]],[b,Y(p[1]),p[0]],[a,Y(p[1]),p[0]],[0,(p[3]+q[3])/2,(p[2]+q[2])/2],'f')}for(const[e,sg]of[[a,-1],[b,1]]){const c=B.fv(F,e,Y(h),d,sg,0,0,0,0,1),v=pt.map(p=>B.fv(F,e,Y(p[1]),p[0],sg,0,0,p[0],p[1],1));for(let i=0;i<n;i++)sg>0?B.tri(c,v[i],v[i+1]):B.tri(c,v[i+1],v[i])}};
    rod(.80,1.02,.095,s-1.4,s+1.4,[44,38,34]);set(MAT.PLAIN,[150,108,66]);for(const d of[1.16,1.40])B.box(F,s-1.35,s+1.35,Y(.40),Y(.46),d,d+.20,'flrtb');
    for(const u of[-.95,0,.95]){const p=at(s+u,1.36);set(MAT.PLAIN,[30,31,32]);B.lathe(p[0],p[1],[[.15,Y(-.02)],[.15,Y(.38)],[.14,Y(.40)],[0,Y(.40)]],low?8:16)}for(const u of[-.7,.7]){set(MAT.PLAIN,[30,31,32]);B.box(F,s+u-.03,s+u+.03,Y(0),Y(.74),.99,1.05,'flrb')}
    ctx.colliders.push(['w',...at(s-1.4,1.0),...at(s+1.4,1.0)],['w',...at(s-1.4,1.6),...at(s+1.4,1.6)])}
  for(const s of BIN){const p=at(s,.9);B.sel(...p,'hi');set(MAT.PLAIN,[32,33,34]);B.lathe(p[0],p[1],[[.24,Y(-.02)],[.24,Y(.74)],[.25,Y(.75)],[.25,Y(.82)],[.20,Y(.83)],[.19,Y(.78)],[0,Y(.78)]],low?10:22);ctx.colliders.push([p[0],p[1],.26])}
  // brass standards of length let into the wall east of Beatty
  B.sel(...at(L-2,0),'hi');
  ctx.colliders.push(['w',...at(0,.36),...at(L,.36)],['w',...at(0,-.5),...at(L,-.5)]);for(const[,s]of PIER)ctx.colliders.push(['w',...at(s-.56,.62),...at(s+.56,.62)],['w',...at(s-.56,0),...at(s-.56,.62)],['w',...at(s+.56,.62),...at(s+.56,0)])}
const LOOK=[[[.019,.020,.018,.36],[.042,.048,.041,.5],0,520],[[.018,.018,.017,.38],[.042,.045,.041,.45],0,520],[[.017,.017,.016,.39],[.038,.040,.037,.45],0,520]];
function lamp(ctx,p,y){const{B}=ctx,low=B.low,n=low?8:14,set=c=>{B.m=MAT.PLAIN;B.c=c;B.flag=0;B.emis=0},I=[22,23,24],Y=h=>y+h;set(I);
  B.lathe(p[0],p[1],[[.27,Y(0)],[.27,Y(.05)],[.22,Y(.09)],[.165,Y(.17)],[.165,Y(.24)],[.125,Y(.30)],[.11,Y(.36)],[.085,Y(.42)],[.07,Y(.46)],[.060,Y(1.2)],[.050,Y(1.68)],[.085,Y(1.70)],[.085,Y(1.76)],[.045,Y(1.80)],[.04,Y(1.96)],[.17,Y(2.02)],[.17,Y(2.06)]],n);set([200,200,196]);for(const h of[.79,1.23])B.lathe(p[0],p[1],[[.064,Y(h-.02)],[.064,Y(h+.02)]],n);set(I);
  const f=new Frame([[p[0]-DX[0]*.5,p[1]-DX[1]*.5],[p[0]+DX[0]*.5,p[1]+DX[1]*.5]]);f.R=null;B.box(f,0,1,Y(1.62),Y(1.645),-.0125,.0125,'flrtb');
  // four-sided lantern, wider at the top
  const W=(u,v)=>[p[0]+DX[0]*u+IN[0]*v,p[1]+DX[1]*u+IN[1]*v],sq=r=>{const g=new Frame([[r,r],[-r,r],[-r,-r],[r,-r],[r,r]].map(q=>W(...q)).reverse());g.R=null;return g},b=sq(.16),E={m0:1e-9,m1:1e-9};
  B.m=MAT.PLAIN;B.c=[222,220,206];B.flag=6;B.emis=90;B.mould(b,0,b.L,[[0,Y(2.06)],[.10,Y(2.56)]],E);B.flag=0;B.emis=0;set(I);B.mould(b,0,b.L,[[.10,Y(2.55)],[.16,Y(2.56)],[.16,Y(2.59)],[.02,Y(2.70)],[-.06,Y(2.86)],[-.10,Y(2.88)],[-.16,Y(2.90)]],E);B.lathe(p[0],p[1],[[.05,Y(2.86)],[.06,Y(2.92)],[.025,Y(2.95)],[.035,Y(2.98)],[0,Y(3.02)]],8);
  if(!low)for(const[a,c]of[[1,1],[1,-1],[-1,1],[-1,-1]])for(const[nx,nv]of[[a,0],[0,c]]){const g=new Frame([W(-1,0),W(1,0)]);g.R=null;const w=.016,q=(r,h,k)=>nx?[1+a*(r+.002),Y(h),c*(r-k*w)]:[1+a*(r-k*w),Y(h),c*(r+.002)];B.q(g,q(.16,2.06,0),q(.16,2.06,1),q(.26,2.56,1),q(.26,2.56,0),[nx,0,nv])}
  ctx.glow.push([p[0],p[1],Y(2.35),1])}
