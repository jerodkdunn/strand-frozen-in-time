// Hyde Park Corner at street level: the ramps and stairs of the station and its subways, the wall along Piccadilly, Lanesborough Place,
// and the old station building of 1906 by Leslie Green, now the foot of The Wellesley hotel.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{tools,cutOut,mend,well,off,inside,mix,RED,BLUE,STEEL,INK}from'./lm_cx_kit.js?v=4d62eca2';
import{claim}from'./lm_ug_kit.js?v=4d62eca2';
import{castBollard}from'./lm_bollard.js?v=4d62eca2';
import{shutOld}from'./lm_oxcirc.js?v=4d62eca2';
const hyp=Math.hypot,PI=Math.PI,NAME=/Hyde Park Corner/;
const OX=[58,21,22],OXD=[40,14,15],OXL=[68,26,27]; // the old glazed blocks: liver red
const CON=[132,129,121],CAP=[124,121,112],ASH=[150,142,124],IRON=[25,26,28],CREAM=[206,202,188];
// ---- the survey saw down into the wells and behind the houses: the true level of the ground at those points of the height grid
const LEV={'-748':{'-2016':16.25,'-2012':16.2,'-2008':16.22},'-752':{'-2032':16.15,'-2028':16.15,'-2024':16.14,'-2020':16.12,'-2016':16.12,'-2012':16.12,'-2008':16.13},'-756':{'-2032':15.95,'-2028':15.97,'-2024':15.97,'-2020':15.98,'-2016':15.99,'-2012':16.02,'-2008':16.05},'-760':{'-2032':15.75,'-2028':15.78,'-2024':15.82,'-2020':15.88},
  '-700':{'-1992':16.84},'-704':{'-1992':16.83,'-1996':16.83},'-792':{'-2084':15.2},
  '-808':{'-2176':13.35},'-812':{'-2188':12.9,'-2184':12.95,'-2180':13.0,'-2176':13.1,'-2172':13.15,'-2168':13.15,'-2164':13.15,'-2160':13.15,'-2156':13.25,'-2152':13.45},'-816':{'-2184':12.95,'-2180':13.0,'-2176':13.05,'-2172':13.05,'-2168':13.05,'-2164':13.05,'-2160':13.05,'-2156':13.15,'-2152':13.4},'-820':{'-2180':13.0,'-2176':13.05,'-2172':13.05,'-2168':13.05,'-2164':13.05,'-2160':13.05,'-2156':13.15}};
const node=(x,y,raw)=>LEV[y]?.[x]??raw(x,y);
const level=(x,y,raw)=>{const i=Math.floor(x/4)*4,j=Math.floor(y/4)*4;if(!LEV[j]&&!LEV[j+4])return null;if([i,i+4].every(a=>[j,j+4].every(b=>LEV[b]?.[a]==null)))return null;const a=(x-i)/4,b=(y-j)/4;return mix(mix(node(i,j,raw),node(i+4,j,raw),a),mix(node(i,j+4,raw),node(i+4,j+4,raw),a),b)};
// ---- Lanesborough Place: metres from the hotel's north-east corner, a along its Knightsbridge front, b towards the street when negative
const O=[-2072.78,-785.04],LA=[-.94046,-.33991],LS=[.31575,-.94884],P=(a,b)=>[O[0]+LA[0]*a+LS[0]*b,O[1]+LA[1]*a+LS[1]*b];
// ---- the wells: each side of the way down [left, right] in the direction you walk down, and the levels [distance, height]
const T=.34; // thickness of the walls, whose middle line is the surveyed line
const mk=(L,R,pr,tail=4)=>{const l=off(L,-T/2),r=off(R,T/2),e=L.length-1,ll=hyp(l[e][0]-l[e-1][0],l[e][1]-l[e-1][1]),d=[(l[e][0]-l[e-1][0])/ll,(l[e][1]-l[e-1][1])/ll],ext=p=>[p[0]+d[0]*tail,p[1]+d[1]*tail],S=l.map((p,i)=>[p,r[i]]);const W=well([...S,[ext(l[e]),ext(r[e])]],pr);W.end=well(S,pr).L;W.Ls=L;W.Rs=R;W.d=d;W.tail=tail;W.mouth=S;return W};
const A=mk([[-2124.6,-745],[-2102.2,-742.3]],[[-2124.3,-747.5],[-2101.9,-744.7]],[[0,14.97],[1.2,14.95],[22.6,12.7],[30,12.7]]);
const C=mk([[-2114.4,-781.9],[-2093.5,-774.6]],[[-2113.6,-784.4],[-2092.7,-777.1]],[[0,14.58],[1.4,14.56],[22.1,12.2],[30,12.2]]);
const E_=mk([[-2003.9,-749.05],[-2033.8,-758.4]],[[-2005,-745.45],[-2036.3,-755.2]],[[0,16.27],[1,16.25],[32,12.75],[45,12.75]]);
const Bw=mk([[-2092.2,-746.4],[-2085.1,-745.6]],[[-2091.8,-749.6],[-2084.7,-748.7]],[[0,15.68],[.35,15.68],[2.9,14.21],[4.1,14.21],[6.65,12.74],[20,12.74]]);
const F_=mk([[-2021.8,-761.7],[-2029.4,-764.1]],[[-2022.9,-758.2],[-2031.8,-761]],[[0,15.84],[.5,15.84],[3.25,14.26],[4.45,14.26],[7.2,12.68],[20,12.68]]);
const G_=mk([[-1974.4,-736],[-1966.5,-733.5],[-1962.9,-732.4]],[[-1973.9,-739.7],[-1965.6,-737.1],[-1962,-736]],[[0,16.35],[1.4,16.35],[4.1,14.72],[5.2,14.72],[7.9,13.1],[20,13.1]]);
const H_=mk([[-1989.15,-702.4],[-1988.5,-705.5]],[[-1993.2,-703],[-1992,-706.9]],[[0,16.84],[.1,16.84],[5.1,13.6],[20,13.6]],4);
const D_=mk([P(11.3,-.05),P(17.1,-.05)],[P(11.3,-2.2),P(17.1,-2.2)],[[0,15.36],[.3,15.36],[3.4,13.4],[20,13.4]],.01);
const ALL=[A,Bw,C,D_,E_,F_,G_,H_];
// the pairs in the ground that are cut away, walls and all
const quads=W=>{const l=off(W.Ls,T/2-.02),r=off(W.Rs,-T/2+.02),q=[];for(let i=0;i<l.length-1;i++)q.push([l[i],r[i],r[i+1],l[i+1]]);return q};
const openAt=(x,y)=>{for(const W of ALL){const s=W.hit(x,y);if(s!=null&&s<W.end+(W===D_?0:2.6))return W.level(s)}return null};
// Lanesborough Place, from the mouth on Hyde Park Corner round to the back: its two kerbs
const NK=[[-2079.3,-772.5],[-2082.86,-773.9],[-2088,-776],[-2092.4,-778.0],P(24,-12.75),P(38,-12.7),P(44.5,-12.4),P(48.6,-10.6),P(51.2,-7.2),P(52.3,-2.6),P(53,2.2)],SK=[[-2072.6,-776.2],[-2078.6,-777.06],[-2084.17,-778.75],P(17.2,-7.75),P(25,-7.3),P(37,-7.35),P(42.2,-9.0),P(45.3,-8.3),P(47.2,-6.0),P(47.9,-2.2),P(48.5,2.2)];
// ---- the old station: s from its left end as you face it, d out to the street, levels above the pavement at FL
const FL=13.4,WA=[-2157.89,-815.68],WB=[-2175,-818.79],WL=hyp(WB[0]-WA[0],WB[1]-WA[1]),WT=[(WB[0]-WA[0])/WL,(WB[1]-WA[1])/WL],WN=[WT[1],-WT[0]],Q=(s,d)=>[WA[0]+WT[0]*s+WN[0]*d,WA[1]+WT[1]*s+WN[1]*d];
const YARD=[Q(-.3,0),Q(-.9,13.6),Q(17.2,14.4),Q(17.2,0)];
export function deck(x,y,raw){if(x<-2195||x>-1950||y>-690||y<-850)return null;const w=openAt(x,y);if(w!=null)return w;return raw?level(x,y,raw):null}
const ccw=p=>{let a=0;for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length];a+=q[0]*r[1]-r[0]*q[1]}return a<0?[...p].reverse():p};
export function plan(ctx){const{D}=ctx;if(D.hpc)return;D.hpc=1;
  const g=D.hc;for(const y in LEV)for(const x in LEV[y]){const i=(+x-g.x0)/g.d,j=(+y-g.y0)/g.d;if(i>=0&&j>=0&&i<g.nx&&j<g.ny)g.v[j*g.nx+i]=Math.round(LEV[y][x]*100)}
  shutOld(D,NAME);
  const n0=D.g.v.length/3;D.g={...D.g,v:[...D.g.v],i:[...D.g.i]};
  for(let i=0;i<NK.length-1;i++)cutOut(D,ccw([NK[i],SK[i],SK[i+1],NK[i+1]]));
  cutOut(D,ccw(YARD));
  for(const W of ALL)for(const q of quads(W))cutOut(D,ccw(q));
  mend(D,n0,[-218500,-82500,-195500,-69500]);
  // the kerb of the main road turns into Lanesborough Place on both sides
  for(const poly of D.road){let best=null;poly.forEach((r,k)=>{const n=r.length/2-1;const nr=p=>{let b=[1e9,0];for(let i=0;i<n;i++){const d=hyp(r[i*2]/100-p[0],r[i*2+1]/100-p[1]),ax=r[i*2]/100,ay=r[i*2+1]/100,bx=r[i*2+2]/100,by=r[i*2+3]/100,t=Math.max(0,Math.min(1,((p[0]-ax)*(bx-ax)+(p[1]-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2||1))),e=hyp(ax+(bx-ax)*t-p[0],ay+(by-ay)*t-p[1]);if(e<b[0])b=[e,i+t,[ax+(bx-ax)*t,ay+(by-ay)*t]]}return b};const a=nr(NK[0]),b=nr(SK[0]);if(a[0]<3&&b[0]<3)best=[k,a,b,n]});
    if(!best)continue;const[k,a,b,n]=best,r=poly[k],pts=[];for(let i=0;i<n;i++)pts.push([r[i*2]/100,r[i*2+1]/100]);const way=[a[2],...NK.slice(1),...[...SK].reverse().slice(0,-1),b[2]],fw=((b[1]-a[1])%n+n)%n,o=[];
    if(fw<n/2){for(let i=Math.floor(b[1])+1,c=0;c<n;c++,i++){const u=((i-a[1])%n+n)%n;if(u>0&&u<fw)continue;o.push(pts[i%n])}const i0=o.length;o.push(...way)}else{const bw=n-fw;for(let i=Math.floor(a[1])+1,c=0;c<n;c++,i++){const u=((i-b[1])%n+n)%n;if(u>0&&u<bw)continue;o.push(pts[i%n])}o.push(...[...way].reverse())}
    o.push(o[0]);poly[k]=o.flatMap(p=>[Math.round(p[0]*100),Math.round(p[1]*100)]);break}
  const bx=[[-2125.5,-2101,-748.5,-741.5],[-2093,-2084,-750.3,-745],[-2115.2,-2092,-785,-774],[-2092,-2083,-790,-786],[-2037,-1928,-765,-731],[-1998.5,-1988,-707.3,-698]];
  D.fence=D.fence.filter(f=>!(f[0]===1&&f[1].every(p=>bx.some(b=>p[0]>b[0]&&p[0]<b[1]&&p[1]>b[2]&&p[1]<b[3]))));
  D.fence=D.fence.filter(f=>!(f[0]===3&&hyp(f[1][0][0]+2106.28,f[1][0][1]+773.24)<.5)); // no guard rail there in the photographs
  // nothing may stand in the wells, on the walls or in the little road
  const road=(x,y,m=0)=>NK.slice(1).some((_,i)=>inside(ccw([NK[i],SK[i],SK[i+1],NK[i+1]]),x,y)),rings=ALL.map(W=>[off(W.Ls,.45)[0],...off(W.Ls,.45).slice(1),...[...off(W.Rs,-.45)].reverse()]);
  rings.push([Q(-.5,0),Q(-.5,6),Q(17.9,6),Q(17.9,0)]);claim(ctx,[11504,11503,11510],'hpcorner',rings);
  const I=ctx.inst;for(const k in I)if(Array.isArray(I[k]))I[k]=I[k].filter(q=>!Array.isArray(q)||!road(q[0],q[1]));
  if(I.shelter)I.shelter=I.shelter.filter(q=>hyp(q[0]+2113.1,q[1]+777.7)>2); // a flag only stands beside the ramp, no shelter
  if(D.pt?.bus_stop)D.pt.bus_stop=D.pt.bus_stop.filter(p=>!rings.some(r=>inside(r,p[0],p[1])))}
// ================================================================
export function build(ctx){
  const K=tools(ctx),{B,low,set,pl,fr,at,sel,face,tube,bx,sweep,along,sheet,stairs,topOf,words,post,GH,arc,disc,blocks,archivolt,keystone,op,wall}=K,raw=ctx.raw;
  B.bake=false;B.R=null;B.flag=0;B.emis=0;B.ao=1;B.p2=0;
  const glow=(x,y,h,k)=>ctx.glow?.push([x,y,h,k]),un=(a,b)=>{const l=hyp(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l,l]};
  const stone=(c=CON,m=MAT.CONCRETE)=>set(m,c);
  // ---------------------------------------------------------------- railings
  const IR=()=>pl(IRON);
  // heavy iron railing: stout square posts with an octagonal cap, two rails at the top, bars with small drops below the bottom rail. at = distances of the posts
  function heavy(path,h,o={}){const[a,b]=[path[0],path[path.length-1]],[tx,ty,L]=un(a,b),H=typeof h==='function'?h:()=>h,X=o.posts,z=o.h||1.02,p=s=>[a[0]+tx*s,a[1]+ty*s],hd=Math.atan2(tx,ty)*180/PI;IR();
    for(const s of X){const q=p(s),g=H(...q);sel(...q);IR();if(low){bx(...q,hd,.14,.14,g,g+z+.1);continue}bx(...q,hd,.24,.24,g,g+.11,'kt');bx(...q,hd,.19,.19,g+.11,g+.17,'kt');bx(...q,hd,.135,.135,g+.17,g+z-.06,'k');bx(...q,hd,.17,.17,g+z*.79,g+z*.83,'ktb');B.lathe(...q,[[.085,g+z-.06],[.125,g+z-.02],[.125,g+z+.04],[.09,g+z+.085],[0,g+z+.1]],8)}
    const s0=X[0],s1=X[X.length-1];if(low){sheet([p(s0),p(s1)],H,.1,z-.02,IRON);IR();for(const y of[z-.02])tube([...p(s0),H(...p(s0))+y],[...p(s1),H(...p(s1))+y],.035,4);return}
    for(let i=0;i<X.length-1;i++){const u=X[i]+.07,v=X[i+1]-.07,q=p(u),w=p(v),g=H(...q),e=H(...w);sel(...p((u+v)/2));IR();
      for(const[y,r]of[[z-.02,.034],[z*.81,.022],[.13,.024]])tube([...q,g+y],[...w,e+y],r,4);
      const n=Math.max(1,Math.round((v-u)/.137));for(let k=0;k<n;k++){const t=(k+.5)/n,c=p(mix(u,v,t)),y=mix(g,e,t);sel(...c,'hi');tube([...c,y+.13],[...c,y+z-.04],.0125,4);B.lathe(...c,[[.008,y+.115],[.026,y+.075],[.0,y+.03]],4)}}}
  // plain railing of close flat bars under one broad top rail, as round the stair before the screen
  function slat(path,h,o={}){const H=typeof h==='function'?h:()=>h,z=o.h||1.12;const[a,b]=[path[0],path[path.length-1]],[tx,ty,L]=un(a,b),p=s=>[a[0]+tx*s,a[1]+ty*s],hd=Math.atan2(tx,ty)*180/PI,N=Math.max(1,Math.round(L/(o.bay||1.76)));sel(...p(L/2));
    const e=(s,y)=>[...p(s),H(...p(s))+y];pl(o.top||[38,62,66]);{const m=[-ty,tx],w=.045;const q=(s,y,k)=>{const c=p(s);return[c[0]+m[0]*w*k,c[1]+m[1]*w*k,H(...c)+y]};face([q(0,z,-1),q(L,z,-1),q(L,z,1),q(0,z,1)],[0,0,1]);for(const k of[-1,1])face([q(0,z-.05,k),q(L,z-.05,k),q(L,z,k),q(0,z,k)],[m[0]*k,m[1]*k]);face([q(0,z-.05,-1),q(L,z-.05,-1),q(L,z-.05,1),q(0,z-.05,1)],[0,0,-1],.5)}
    IR();for(let i=0;i<=N;i++){const s=Math.min(L-.03,Math.max(.03,L*i/N)),q=p(s);bx(...q,hd+90,.06,.06,H(...q)-.02,H(...q)+z-.04,'k')}
    if(low){sheet([p(0),p(L)],H,.1,z-.05,IRON);return}tube(e(0,.11),e(L,.11),.02,4);const n=Math.round(L/.115);for(let k=0;k<n;k++){const s=(k+.5)*L/n,q=p(s);sel(...q,'hi');bx(...q,hd,.05,.012,H(...q)+.11,H(...q)+z-.05,'k')}}
  // light guard rail along a kerb, round posts with a ball
  function guard(P,o={}){const z=o.h||1.0;P.forEach(q=>{const g=GH(...q);sel(...q);IR();B.lathe(...q,low?[[.06,g-.05],[.045,g+z],[.0,g+z+.12]]:[[.085,g-.05],[.085,g+.05],[.06,g+.09],[.06,g+.3],[.045,g+.34],[.04,g+z-.02],[.065,g+z],[.065,g+z+.03],[.035,g+z+.05],[.05,g+z+.09],[.04,g+z+.14],[0,g+z+.16]],low?4:8)});
    for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if(o.skip?.includes(i))continue;const ga=GH(...a),gb=GH(...b),l=hyp(b[0]-a[0],b[1]-a[1]);post(a,b);sel((a[0]+b[0])/2,(a[1]+b[1])/2);IR();tube([...a,ga+z-.05],[...b,gb+z-.05],.024,low?3:6);if(low){sheet([a,b],(x,y)=>GH(x,y),.12,z-.05,IRON);continue}tube([...a,ga+.14],[...b,gb+.14],.018,4);const n=Math.round(l/.145);for(let k=1;k<n;k++){const t=k/n,c=[mix(a[0],b[0],t),mix(a[1],b[1],t)],y=mix(ga,gb,t);sel(...c,'hi');tube([...c,y+.14],[...c,y+z-.06],.0095,4)}}}
  // ---------------------------------------------------------------- walls
  // a wall on a line from a to b (with the well on the side n points to): top(t) its level, out(x,y) the ground outside, inn(t) the floor inside
  function wallOn(a,b,n,top,inn,o={}){const[tx,ty,L]=un(a,b),t=o.t||T,m=Math.max(1,Math.ceil(L/(low?6:2))),c=o.cap??.12,e=o.over??.04,O=(s,k,h)=>[a[0]+tx*s+n[0]*k,a[1]+ty*s+n[1]*k,h],S=[];for(let i=0;i<=m;i++)S.push(L*i/m);
    for(let i=0;i<m;i++){const u=S[i],v=S[i+1],h0=top(u),h1=top(v),q=O(u,-t/2,0),w=O(v,-t/2,0),g0=Math.min(o.out?o.out(u):GH(...O(u,-t/2-.12,0).slice(0,2)),h0-c-.02),g1=Math.min(o.out?o.out(v):GH(...O(v,-t/2-.12,0).slice(0,2)),h1-c-.02);sel(...O((u+v)/2,0,0).slice(0,2));
      stone(o.c,o.m);if(o.outer!==0)face([O(u,-t/2,g0-.25),O(v,-t/2,g1-.25),O(v,-t/2,h1-c),O(u,-t/2,h0-c)],[-n[0],-n[1]],[.72,.72,1,1]);
      const f0=inn(u),f1=inn(v),d=(f,h)=>Math.max(.42,1-Math.max(0,h-f)*.16);face([O(u,t/2,f0-.15-(o.deep||0)),O(v,t/2,f1-.15-(o.deep||0)),O(v,t/2,h1-c),O(u,t/2,h0-c)],n,[d(f0,h0),d(f1,h1),1,1]);
      stone(o.cc||CAP,o.m);if(c>0){for(const k of[-1,1]){face([O(u,k*(t/2+e),h0-c),O(v,k*(t/2+e),h1-c),O(v,k*(t/2+e),h1-.015),O(u,k*(t/2+e),h0-.015)],[n[0]*k,n[1]*k]);face([O(u,k*t/2,h0-c),O(v,k*t/2,h1-c),O(v,k*(t/2+e),h1-c),O(u,k*(t/2+e),h0-c)],[0,0,-1],.55)}}
      face([O(u,-(t/2+e),h0-.015),O(v,-(t/2+e),h1-.015),O(v,0,h1),O(u,0,h0)],[0,0,1]);face([O(u,0,h0),O(v,0,h1),O(v,t/2+e,h1-.015),O(u,t/2+e,h0-.015)],[0,0,1])}
    for(const[s,k]of[[0,-1],[L,1]]){const h=top(s),g=Math.min(inn(s),GH(...O(s+k*.1,0,0).slice(0,2)))-.25;stone(o.c,o.m);face([O(s,-t/2-e,g),O(s,t/2+e,g),O(s,t/2+e,h-.015),O(s,-t/2-e,h-.015)],[tx*k,ty*k],[.7,.7,1,1])}
    if(o.solid!==0)post(a,b);
    // joints of the stones, seen from near
    if(!low&&o.joint){pl(o.jc||[112,106,94]);for(const k of[-1,1])for(let s=o.joint*.5;s<L;s+=o.joint){const h=top(s)-c,g=k>0?inn(s):GH(...O(s,-t/2-.12,0).slice(0,2));sel(...O(s,0,0).slice(0,2),'hi');const N=Math.max(1,Math.round((h-g)/(o.course||.45)));for(let i=0;i<N;i++){const y0=g+(h-g)*i/N,y1=g+(h-g)*(i+1)/N,x=s+(i%2?o.joint/2:0);if(x<L-.05)face([O(x-.004,k*(t/2+.003),y0),O(x+.004,k*(t/2+.003),y0),O(x+.004,k*(t/2+.003),y1),O(x-.004,k*(t/2+.003),y1)],[n[0]*k,n[1]*k]);const z=Math.min(L,s+o.joint/2),z0=Math.max(0,s-o.joint/2);if(i)face([O(z0,k*(t/2+.003),y0-.004),O(z,k*(t/2+.003),y0-.004),O(z,k*(t/2+.003),y0+.004),O(z0,k*(t/2+.003),y0+.004)],[n[0]*k,n[1]*k])}}}}
  // what each well has in common: steps or slope, the closed end over the mouth of the passage, and the passage with its lights
  function pit(W,o){const e=W.end,[l,r]=W.at(e),f=W.level(e),lin=f+(o.head||2.25),d=W.d,top=o.top,tl=o.tail||W.tail;topOf(o.g0||W.pr[0][1]);sel(...l);
    if(o.ramp){const n=Math.ceil(W.L/(low?8:3)),S=[...new Set([0,...W.pr.map(p=>p[0]).filter(s=>s<W.L),W.L,...Array.from({length:n},(_,i)=>W.L*i/n)])].sort((a,b)=>a-b);for(let i=0;i<S.length-1;i++){const[a,b]=W.at(S[i]),[c,q]=W.at(S[i+1]),m=W.at((S[i]+S[i+1])/2)[0],z=s=>s>e?.45:Math.max(.55,1-(W.pr[0][1]-W.level(s))*.15);sel(...m);set(MAT.TARMAC,[132,130,126]);B.emis=S[i]>=e-.1?14:0;face([[...a,W.level(S[i])],[...b,W.level(S[i])],[...q,W.level(S[i+1])],[...c,W.level(S[i+1])]],[0,0,1],[z(S[i]),z(S[i]),z(S[i+1]),z(S[i+1])])}B.emis=0}
    else stairs(W,{step:o.step||[134,131,124],nose:[196,190,170],floor:[126,123,117],dark:.14});
    // sill where the way down begins
    {const[a,b]=W.at(0),h=W.pr[0][1];sel(...a);stone([158,154,146],MAT.GRANITE);const q=p=>[p[0]-d[0]*.4,p[1]-d[1]*.4],d0=un(...[W.at(0)[0],W.at(.5)[0]]),Z=p=>[p[0]-d0[0]*.4,p[1]-d0[1]*.4];face([[...Z(a),GH(...Z(a))+.012],[...Z(b),GH(...Z(b))+.012],[...b,h+.004],[...a,h+.004]],[0,0,1])}
    if(o.shut)return;
    // the wall over the mouth
    const a=W.Ls[W.Ls.length-1],b=W.Rs[W.Rs.length-1],n=[-d[0],-d[1]],F=fr(r,l),ln=F.L;sel(...a);
    wallOn(a,b,n,()=>top,()=>lin+.15,{t:T,c:o.c,m:o.m,cc:o.cc,cap:o.cap,over:o.over});
    stone(o.c,o.m);const P=(p,k,h)=>[p[0]+d[0]*k,p[1]+d[1]*k,h];face([P(l,-.0,lin),P(r,-.0,lin),P(r,T,lin),P(l,T,lin)],[0,0,-1],.45);
    // passage
    const X=s=>W.at(e+s),m=low?1:3;for(let i=0;i<m;i++){const u=tl*i/m,v=tl*(i+1)/m,[a0,b0]=X(u),[a1,b1]=X(v),f0=W.level(e+u),f1=W.level(e+v);sel(...a0);for(const[p,q,g]of[[a0,a1,1],[b0,b1,-1]]){const N=[d[1]*g,-d[0]*g];pl([98,98,94]);B.emis=16;face([[...p,f0-.3],[...q,f1-.3],[...q,f1+.35],[...p,f0+.35]],N,[.5,.5,.7,.7]);pl(CREAM);B.emis=26;face([[...p,f0+.35],[...q,f1+.35],[...q,lin],[...p,lin]],N,.8)}pl([150,150,146]);B.emis=20;face([[...a0,lin],[...b0,lin],[...b1,lin],[...a1,lin]],[0,0,-1],.6)}
    {const[p,q]=X(tl),f2=W.level(e+tl);pl([176,172,160]);B.emis=18;face([[...p,f2-.3],[...q,f2-.3],[...q,lin],[...p,lin]],n,.7);{const J=fr(p,q);at(J,J.L/2);pl(BLUE);B.emis=22;B.box(J,J.L*.14,J.L*.86,f2+1.62,f2+1.9,0,.03,'flrtb');B.emis=30;words(J,'Hyde Park Corner station',J.L/2,f2+1.76,.17,.034,[244,244,244],'sans',J.L*.66)}B.emis=0;post(...X(2.4))}
    for(let i=0;i<(low?1:2);i++){const[p,q]=X(.9+i*1.9),c=[(p[0]+q[0])/2,(p[1]+q[1])/2];pl([255,246,224]);B.emis=190;bx(...c,Math.atan2(d[0],d[1])*180/PI,.16,1.1,lin-.07,lin-.005,'kb');B.emis=0;glow(...c,lin-.15,.5)}}
  // sloping handrail fixed to the inside of a wall: k = 0 left, 1 right
  function hand(W,k,s0,s1,o={}){const c=o.c||[92,66,48],P=s=>{const q=W.at(s),a=q[k],b=q[1-k],[x,y]=un(a,b);return[a[0]+x*.085,a[1]+y*.085,W.level(s)+.93]},S=[s0,...W.pr.map(p=>p[0]).filter(s=>s>s0+.1&&s<s1-.1),s1];for(let i=0;i<S.length-1;i++){const a=P(S[i]),b=P(S[i+1]);sel(a[0],a[1]);pl(c);tube(a,b,.024,low?3:6)}
    if(!low)for(let s=s0+.4;s<s1;s+=1.9){const q=P(s),a=W.at(s)[k];sel(q[0],q[1],'hi');pl(c);tube([a[0],a[1],q[2]-.09],[q[0],q[1],q[2]-.02],.011,4);bx(a[0],a[1],0,.06,.06,q[2]-.13,q[2]-.05,'k')}}
  // ---------------------------------------------------------------- signs
  // the lit drum of the Underground on a grey pole: a ring you can see through, as deep as a hand is long
  function drum(x,y,g,h,hd,R=.595,t=.15){const w=R*1.13,bh=R*.2;sel(x,y);pl([150,152,154]);B.lathe(x,y,[[.13,g-.05],[.13,g+2.0]],low?6:12);B.lathe(x,y,[[.13,g+2],[.09,g+2.06],[.09,h-R+.02]],low?6:12);
    for(const a of[0,180]){const r=(hd+a)*PI/180,N=[Math.sin(r),Math.cos(r)],Tn=[-N[1],N[0]],F=fr([x-Tn[0]*w,y-Tn[1]*w],[x+Tn[0]*w,y+Tn[1]*w]),c=F.L/2,n=low?24:32;at(F,c);pl([44,45,48]);arc(F,c,h,[[R*.68,0],[R*.68,t]],n,0,2*PI);arc(F,c,h,[[R,t],[R,0]],n,0,2*PI);pl(RED);B.emis=14;arc(F,c,h,[[R*.68,t],[R,t]],n,0,2*PI);pl(BLUE);B.emis=18;B.box(F,0,F.L,h-bh,h+bh,0,t+.03,'flrtb');B.emis=30;words(F,'UNDERGROUND',c,h,bh*2*1.32,t+.055,[244,244,244],'sans',w*1.84);B.emis=0}ctx.colliders.push([x,y,.2])}
  // white street nameplate on a railing
  function plate(a,b,h,t1,t2,hh=.3){const F=fr(a,b);at(F,F.L/2);pl([206,206,200]);B.box(F,0,F.L,h,h+hh,.0,.02,'flrtb');if(t2){words(F,t1,F.L/2,h+hh*.66,hh*.5,.02+(low?.03:.006),INK,'sans',F.L*.9);words(F,t2,F.L/2,h+hh*.24,hh*.42,.02+(low?.03:.006),RED,'sans',F.L*.5)}else if(/ SW1$/.test(t1)){words(F,t1.slice(0,-4),F.L*.42,h+hh*.5,hh*.62,.02+(low?.03:.006),INK,'sans',F.L*.74);words(F,'SW1',F.L*.885,h+hh*.5,hh*.62,.02+(low?.03:.006),RED,'sans',F.L*.17)}else words(F,t1,F.L/2,h+hh*.5,hh*.62,.02+(low?.03:.006),INK,'sans',F.L*.92)}
  // Legible London post: dark slab with a yellow head
  function totem(x,y,hd,h=2.2){const g=GH(x,y);sel(x,y);pl([52,58,64]);bx(x,y,hd,.5,.11,g-.05,g+h);pl([246,196,20]);bx(x,y,hd,.5,.115,g+h,g+h+.13);const a=hd*PI/180,N=[Math.sin(a),Math.cos(a)],Tn=[-N[1],N[0]];for(const s of[1,-1]){const F=fr([x-Tn[0]*.24*s,y-Tn[1]*.24*s],[x+Tn[0]*.24*s,y+Tn[1]*.24*s]);at(F,.24);pl([196,208,186]);B.panel(F,.03,.45,g+.75,g+1.4,.062);pl([218,214,196]);B.panel(F,.03,.45,g+.25,g+.72,.062);words(F,'Hyde Park Corner',.24,g+h-.16,.085,.06,[240,240,236],'sans',.42)}ctx.colliders.push([x,y,.3])}
  // black sign post with a base, and a round or square plate
  function signpost(x,y,h,hd,kind){const g=GH(x,y);sel(x,y);IR();B.lathe(x,y,low?[[.06,g-.05],[.04,g+h]]:[[.11,g-.05],[.11,g+.16],[.085,g+.2],[.085,g+.85],[.1,g+.89],[.05,g+.96],[.04,g+h],[.06,g+h+.02],[.0,g+h+.14]],low?4:8);
    const a=hd*PI/180,N=[Math.sin(a),Math.cos(a)],Tn=[-N[1],N[0]],w=.24,F=fr([x-Tn[0]*w+N[0]*.05,y-Tn[1]*w+N[1]*.05],[x+Tn[0]*w+N[0]*.05,y+Tn[1]*w+N[1]*.05]),c=w,y0=g+h-.35;at(F,c);
    if(kind==='one'){pl([20,84,160]);B.box(F,0,2*w,y0-.3,y0+.3,0,.02,'flrtb');pl([244,244,244]);B.panel(F,c-.035,c+.035,y0-.2,y0+.08,.024);K.slab(F,[[c-.11,y0+.04],[c+.11,y0+.04],[c,y0+.22]],.0,.024,{edge:false})}
    else if(kind==='share'){pl([20,84,160]);disc(F,c,y0,.24,.02,low?10:20);pl([244,244,244]);B.panel(F,c-.15,c+.15,y0-.01,y0+.01,.024);for(const s of[-.09,.09]){arc(F,c+s,y0+.07,[[.035,.024],[.05,.024]],10,0,2*PI)}B.panel(F,c-.02,c+.02,y0-.16,y0-.04,.024);disc(F,c,y0-.03+.0,.022,.024,8)}
    else if(kind==='box'){IR();B.box(F,c-.02,c+.24,y0-.25,y0+.22,-.12,.06,'flrtb')}
    else if(kind==='bus'){pl([20,84,160]);B.box(F,-.12,2*w+.12,y0-.4,y0+.25,0,.02,'flrtb');pl([244,244,244]);B.panel(F,0,2*w*.72,y0+.02,y0+.16,.024);words(F,'taxi',.09,y0-.07,.11,.024,[244,244,244],'sans');for(let i=0;i<4;i++)B.panel(F,.05+i*.11,.1+i*.11,y0-.26+i*.045,y0-.235+i*.045,.024);words(F,'At all times',c,y0-.34,.09,.024,[244,244,244],'sans',.6)}
    ctx.colliders.push([x,y,.14])}
  const nrm=W=>{const d=W.d;return[[d[1],-d[0]],[-d[1],d[0]]]};// from the left wall inward, from the right wall inward
  const lev=W=>s=>W.level(s);
  // a stretch of a well's side wall between two distances
  const side=(W,k,s0,s1,top,o={})=>{const q=k?W.Rs:W.Ls,[tx,ty]=un(q[0],q[1]),a=[q[0][0]+tx*s0,q[0][1]+ty*s0],b=[q[0][0]+tx*s1,q[0][1]+ty*s1];wallOn(a,b,nrm(W)[k],typeof top==='function'?s=>top(s+s0):()=>top,o.inn||(s=>W.level(s+s0)),{deep:.8,...o});return[a,b]};
  const pt=(W,k,s)=>{const q=k?W.Rs:W.Ls,[tx,ty]=un(q[0],q[1]);return[q[0][0]+tx*s,q[0][1]+ty*s]};
  const RL={c:CON,cap:.1,over:.03,joint:1.6,course:.5};
  // ================================================================ C: the ramp before the Lanesborough
  { const W=C,L=hyp(W.Ls[1][0]-W.Ls[0][0],W.Ls[1][1]-W.Ls[0][1]),tN=15.28,tS=15.45;pit(W,{ramp:1,top:15.36,head:2.25,...RL});
    // street side: low wall, a framed opening in it, and the block at the corner
    side(W,0,0,2.4,15.4,RL);side(W,0,4.2,L,tN,RL);side(W,0,2.4,4.2,14.95,{...RL,cap:.06});
    {const a=pt(W,0,2.4),b=pt(W,0,4.2),F=fr(b,a),l=F.L;at(F,l/2);IR();for(const d of[-.06]){B.box(F,0,l,15.2,15.46,d,d+.14,'ftbk');B.box(F,0,l,14.95,15.03,d,d+.12,'ft');B.box(F,0,.07,14.95,15.3,d,d+.12,'fr');B.box(F,l-.07,l,14.95,15.3,d,d+.12,'fl')}const G=fr(a,b);at(G,l/2);B.box(G,0,l,15.2,15.46,0,.07,'ft');B.box(G,0,l,14.95,15.03,0,.07,'ft')}
    // hotel side
    side(W,1,2.4,L,tS,RL);side(W,1,0,2.4,14.98,{...RL,cap:.08});
    const X=(a,n,st)=>Array.from({length:n},(_,i)=>L-a-i*st).reverse();
    heavy(W.Ls,tN,{posts:X(.15,5,3.45)});heavy(W.Rs,tS,{posts:X(.15,5,3.35)});heavy([W.Ls[1],W.Rs[1]],15.36,{posts:[.15,2.48]});
    // round handrails on the low walls and the sloping one inside
    pl([46,46,48]);const tr=(k,s0,s1,h,o=.3)=>{const a=pt(W,k,s0),b=pt(W,k,s1);sel(...a);pl([46,46,48]);tube([...a,h+o],[...b,h+o],.024,low?3:6);tube([...a,h-.02],[...a,h+o],.02,4);tube([...b,h-.02],[...b,h+o],.02,4);for(let s=s0+2;s<s1-.5;s+=2){const q=pt(W,k,s);tube([...q,h-.02],[...q,h+o],.016,4)}};tr(0,.15,8.1,15.4,.28);tr(1,2.6,8.3,15.45,.26);
    hand(W,1,3.2,L-.3);hand(W,0,4.4,L-.3);
    // the folded gate that leans at the head of the ramp
    {const a=W.at(.35)[1],b=W.at(2.0)[1],n=nrm(W)[1],q=(p,h)=>[p[0]+n[0]*.1,p[1]+n[1]*.1,h],h0=14.7,h1=15.5;sel(...a);IR();tube(q(a,h1),q(b,h1),.022,low?3:6);tube(q(a,h0),q(b,h0),.02,4);tube(q(a,h0),q(a,h1),.022,4);tube(q(b,h0),q(b,h1),.022,4);if(!low)for(let i=1;i<12;i++){const p=[mix(a[0],b[0],i/12),mix(a[1],b[1],i/12)];tube(q(p,h0),q(p,h1),.009,4)}}
    // blue map of the subways on the far wall
    {const a=W.at(13.05)[1],b=W.at(12.25)[1],F=fr(b,a),f=W.level(12.6)+1.25;at(F,.4);pl([196,200,206]);B.box(F,0,F.L,f-.02,f+1.12,0,.03,'flrtb');pl([34,62,118]);B.panel(F,.03,F.L-.03,f+.0,f+1.09,.034);pl([120,170,206]);B.panel(F,.05,F.L-.05,f+.02,f+.3,.037);pl([138,176,120]);B.panel(F,.2,.5,f+.42,f+.68,.037);for(const[s,h]of[[.1,.75],[.35,.82],[.55,.72],[.15,.5],[.58,.5]]){pl([196,214,230]);B.panel(F,s,s+.13,f+h,f+h+.05,.037)}words(F,'Pedestrian subways',.4,f+1.02,.065,.037,[240,240,240],'sans',.6)}
    drum(-2093.56,-773.72,GH(-2093.56,-773.72),19.44,110);
    {const a=[mix(W.Rs[1][0],W.Ls[1][0],.16),mix(W.Rs[1][1],W.Ls[1][1],.16)],b=[mix(W.Rs[1][0],W.Ls[1][0],.5),mix(W.Rs[1][1],W.Ls[1][1],.5)],d=W.d,q=p=>[p[0]+d[0]*.07,p[1]+d[1]*.07];plate(q(a),q(b),15.84,'LANESBOROUGH','PLACE SW1',.36)}
    signpost(-2091.3,-772.9,2.7,105,'bus')}
  // ================================================================ A: the ramp on the park side
  { const W=A,L=hyp(W.Ls[1][0]-W.Ls[0][0],W.Ls[1][1]-W.Ls[0][1]),o={...RL,cap:.1},tp=s=>mix(15.3,15.86,s/L),tn=s=>Math.max(tp(s),GH(...pt(W,0,Math.min(L,s)))+.12);pit(W,{ramp:1,top:15.86,head:2.3,...o});side(W,0,0,L,tn,o);side(W,1,0,L,tp,o);
    const yy=k=>(x,y)=>{const a=pt(W,k,0),s=hyp(x-a[0],y-a[1]);return k?tp(s):tn(s)};slat([pt(W,0,.1),W.Ls[1]],yy(0),{h:1.05});slat([pt(W,1,.1),W.Rs[1]],yy(1),{h:1.05});slat([W.Ls[1],W.Rs[1]],15.86,{h:1.05});hand(W,0,1.2,L-.3);hand(W,1,1.2,L-.3);
    const a=pt(W,1,2.2),b=pt(W,1,4.3),n=nrm(W)[1],q=p=>[p[0]-n[0]*.05,p[1]-n[1]*.05];plate(q(a),q(b),16.0,'PUBLIC SUBWAY',null,.24)}
  // ================================================================ B: the stair before the screen
  { const W=Bw,L=hyp(W.Ls[1][0]-W.Ls[0][0],W.Ls[1][1]-W.Ls[0][1]),o={c:[150,145,132],cc:[138,134,122],cap:.0,over:.02,joint:1.35,course:.4},g=s=>GH(...pt(W,1,s)),tp=s=>mix(15.98,16.2,s/L);pit(W,{top:16.2,head:2.3,...o,cap:.14});side(W,0,0,L,tp,{...o,t:T+.08,cap:.12});side(W,1,0,L,tp,{...o,t:T+.08,cap:.12});
    const yy=k=>(x,y)=>{const a=pt(W,k,0);return tp(hyp(x-a[0],y-a[1]))};slat([pt(W,0,.12),W.Ls[1]],yy(0));slat([pt(W,1,.12),W.Rs[1]],yy(1));slat([W.Ls[1],W.Rs[1]],16.2);for(const k of[0,1])hand(W,k,.4,L-.2,{c:[40,40,42]});
    const n=nrm(W)[1],q=(s,e=.06)=>{const p=pt(W,1,s);return[p[0]-n[0]*e,p[1]-n[1]*e]};plate(q(5.9),q(6.95),16.86,'KNIGHTSBRIDGE SW1',null,.28);{const F=fr(q(2.9),q(3.3));at(F,.2);pl([232,232,228]);B.box(F,0,F.L,16.5,17.1,0,.02,'flrtb');words(F,'LFB',F.L/2,16.9,.17,.024,RED,'sans',.34)}
    // what stands on the broad end: two dark cabinets, the roundel, the map post, the short guard rail
    const d=W.d,e=[mix(W.Ls[1][0],W.Rs[1][0],.3),mix(W.Ls[1][1],W.Rs[1][1],.3)],r=(k,u)=>[mix(W.Ls[1][0],W.Rs[1][0],k)+d[0]*u,mix(W.Ls[1][1],W.Rs[1][1],k)+d[1]*u];{const p=r(.02,.5);drum(...p,raw(...p),20.35,80,.6,.25);sel(...p);pl([176,178,176]);B.lathe(...p,[[.05,20.93],[.06,21],[.03,21.08],[0,21.16]],low?4:8)}
    for(const[k,u,w,h]of[[.3,.5,.75,1.3],[.8,.55,1.15,1.15]]){const p=r(k,u),y=raw(...p);sel(...p);pl([30,32,33]);bx(...p,Math.atan2(d[0],d[1])*180/PI,w,.42,y-.05,y+h);pl([40,42,43]);bx(...p,Math.atan2(d[0],d[1])*180/PI,w+.06,.5,y+h,y+h+.05);ctx.colliders.push([...p,.5])}
    {const p=pt(W,0,6.2),m=nrm(W)[0];totem(p[0]-m[0]*1.1,p[1]-m[1]*1.1,170)}{const p=pt(W,0,1.2),m=nrm(W)[0];signpost(p[0]-m[0]*.9,p[1]-m[1]*.9,3.0,260,'share')}
    {const a=r(1.06,.1),b=r(1.06,1.3);guard([a,b])}}
  // ================================================================ E and F: ramp and stair in the island, stone walls without rails
  const AS={c:ASH,cc:[166,160,144],m:MAT.ASHLAR,cap:.13,over:.035,joint:.9,course:.33};
  { const W=E_,L=hyp(W.Ls[1][0]-W.Ls[0][0],W.Ls[1][1]-W.Ls[0][1]),M=hyp(W.Rs[1][0]-W.Rs[0][0],W.Rs[1][1]-W.Rs[0][1]),ts=()=>17.32;pit(W,{ramp:1,top:17.3,head:2.3,...AS});side(W,0,0,L,ts,AS);side(W,1,0,M,s=>mix(17.62,17.25,s/M),{...AS,c:[134,128,112],t:.44});hand(W,0,.15,L-.3,{c:[70,58,48]});hand(W,1,.15,L-.3,{c:[70,58,48]})}
  { const W=F_,L=hyp(W.Ls[1][0]-W.Ls[0][0],W.Ls[1][1]-W.Ls[0][1]),M=hyp(W.Rs[1][0]-W.Rs[0][0],W.Rs[1][1]-W.Rs[0][1]);pit(W,{top:16.28,head:2.3,...AS});side(W,0,0,L,16.3,AS);side(W,1,0,M,16.3,AS);hand(W,0,.5,L-.3,{c:[40,40,42]});hand(W,1,.5,L-.3,{c:[40,40,42]});for(const[a,b]of[[pt(W,0,.1),W.Ls[1]],[pt(W,1,.1),W.Rs[1]],[W.Ls[1],W.Rs[1]]])slat([a,b],16.3,{h:.95,top:IRON})}
  // ================================================================ G: the stair beside Piccadilly, and the long wall
  { const W=G_,o=AS,tp=17.33,n=nrm(W)[0];pit(W,{top:tp,head:2.3,...o});
    const R0=W.Rs[0],R1=W.Rs[2];side(W,1,0,hyp(R1[0]-R0[0],R1[1]-R0[1]),tp,o);hand(W,1,.35,W.end-.3,{c:[60,58,54]});hand(W,0,.35,W.end-.3,{c:[60,58,54]});
    // the long wall: coping .95 above the garden, falling with the street
    const Lw=[[-2005,-745.45],[-1974.4,-736],[-1966.5,-733.5],[-1962.9,-732.4],[-1960.1,-731.7],[-1956.4,-731.4],[-1950,-731.5],[-1938.2,-731.9],[-1929.5,-732.2]],ST=[118,113,100],H=[17.62,17.44,17.34,17.3,17.2,17.15,17.1,17.05,17.0];
    for(let i=0;i<Lw.length-1;i++){const a=Lw[i],b=Lw[i+1],[tx,ty,l]=un(a,b),m=[ty,-tx],iw=i===1||i===2;wallOn(a,b,m,s=>mix(H[i],H[i+1],s/l),s=>{const q=[a[0]+tx*s+m[0]*.3,a[1]+ty*s+m[1]*.3],h=iw?W.hit(...q):null;return iw?W.level(h??(i===1?hyp(q[0]-Lw[1][0],q[1]-Lw[1][1]):8.3+s)):GH(...q)},{...o,c:ST,cc:[136,131,117],t:.44,deep:iw?.8:0})}}
  // ================================================================ H: the stair beside Apsley House
  { const W=H_,o={c:[150,146,136],cap:.06,over:.02},tp=17.0,N=[[-1997.9,-701.4],[-1990,-698.4],[-1989.15,-702.4]];pit(W,{top:tp,head:2.05,...o,tail:4});side(W,0,0,hyp(.65,3.1),tp,o);side(W,1,0,hyp(1.2,3.9),tp,o);for(let i=0;i<2;i++){const[tx,ty]=un(N[i],N[i+1]);wallOn(N[i],N[i+1],[ty,-tx],()=>tp,()=>16.83,o)}
    for(const[a,b]of[[N[0],N[1]],[N[1],W.Ls[1]],[W.Ls[1],W.Rs[1]],[W.Rs[1],W.Rs[0]]])slat([a,b],tp,{h:1.05,top:IRON});hand(W,0,.1,W.end-.2,{c:[40,40,42]});hand(W,1,.1,W.end-.2,{c:[40,40,42]});{const d=W.d,q=k=>[mix(W.Ls[1][0],W.Rs[1][0],k)+d[0]*.05,mix(W.Ls[1][1],W.Rs[1][1],k)+d[1]*.05];plate(q(.75),q(.25),17.5,'PUBLIC SUBWAY',null,.24)}}
  // ================================================================ D: the areas under the hotel's windows, behind flower boxes
  { const W=D_,g0=15.36;pit(W,{top:0,shut:1});const o={c:[196,192,180],cap:.06,over:.02};const[l,r]=[W.Ls,W.Rs],n=nrm(W);
    wallOn(r[0],r[1],n[1],()=>15.5,s=>W.level(s),o);wallOn(r[1],l[1],[-W.d[0],-W.d[1]],()=>15.5,()=>13.4,o);{const a=W.at(0)[0],b=W.at(W.end)[0];set(MAT.STUCCO,[214,208,192]);face([[...a,15.0],[...b,13.2],[...b,15.6],[...a,15.6]],n[0],[.9,.5,1,1])}
    const box=(a0,a1)=>{const p=P(a0,-2.2),q=P(a1,-2.2),L=hyp(q[0]-p[0],q[1]-p[1]),h=Math.max(GH(...p),GH(...q))+.14;heavy([p,q],h,{posts:Array.from({length:5},(_,i)=>.1+(L-.2)*i/4),h:.95});post(p,q);
      // troughs of evergreens with red heads
      const[tx,ty]=un(p,q),m=[-ty,tx],mm=(LS[0]*m[0]+LS[1]*m[1])<0?m:[-m[0],-m[1]];let sd=17+a0*3|0;const R=()=>(sd=(sd*73+41)%1009)/1009;for(let k=0;k<4;k++){const u=.12+k*(L-.2)/4,v=u+(L-.2)/4-.06,c=s=>[p[0]+tx*s+mm[0]*.08,p[1]+ty*s+mm[1]*.08],e=c((u+v)/2),hd=Math.atan2(mm[0],mm[1])*180/PI;sel(...e);pl([30,31,33]);bx(...e,hd,v-u,.28,h+.66,h+.92,'kb');pl([34,48,28]);bx(...e,hd,v-u-.04,.3,h+.9,h+1.06,'kt');
        sel(...e,'hi');const n=low?10:70;for(let i=0;i<n;i++){const s=u+(v-u)*R(),w=(R()-.5)*.4,y=h+(R()<.3?.6+.3*R():.9+.28*R()),q=c(s),z=.035+.03*R(),f=R(),x=q[0]+mm[0]*w*1.1,Y=q[1]+mm[1]*w*1.1;pl(f<.28&&y>h+.95?[158,24,26]:[38+30*f,62+30*f,32+10*f]);const A=R()*6,ca=Math.cos(A)*z,sa=Math.sin(A)*z;face([[x-ca,Y-sa,y-z*.5],[x+sa*.6,Y-ca*.6,y],[x+ca,Y+sa,y+z*.6],[x-sa*.6,Y+ca*.6,y+z*.2]],[mm[0]*(w<0?-1:1),mm[1]*(w<0?-1:1),.9],.75+.25*f)}}};
    box(11.2,17.25);box(32.9,38.95)}
  // ---- the setts of Lanesborough Place and of the hotel yard, darker and greyer than the map's own
  { const sheetOf=(p,dz,nu,nv)=>{const at2=(u,v)=>{const a=[mix(p[0][0],p[3][0],u),mix(p[0][1],p[3][1],u)],b=[mix(p[1][0],p[2][0],u),mix(p[1][1],p[2][1],u)];return[mix(a[0],b[0],v),mix(a[1],b[1],v)]};for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const q=[at2(i/nu,j/nv),at2(i/nu,(j+1)/nv),at2((i+1)/nu,(j+1)/nv),at2((i+1)/nu,j/nv)];B.sel(...q[0],'ground');set(MAT.SETT,[86,89,94],1);face(q.map(c=>[...c,raw(...c)+dz]),[0,0,1]);B.flag=0}};
    for(let i=0;i<NK.length-1;i++){const l=hyp(NK[i+1][0]-NK[i][0],NK[i+1][1]-NK[i][1]);sheetOf([NK[i],SK[i],SK[i+1],NK[i+1]],-.11,Math.max(1,Math.round(l/3)),2)}sheetOf([YARD[0],YARD[3],YARD[2],YARD[1]],0,low?4:7,low?4:8);
    for(let i=0;i<4;i++){const a=YARD[i],b=YARD[(i+1)%4];B.sel(...a,'ground');for(let k=0;k<5;k++){const q=t=>[mix(a[0],b[0],t),mix(a[1],b[1],t)],u=q(k/5),v=q((k+1)/5);face([[...u,raw(...u)-.12],[...v,raw(...v)-.12],[...v,raw(...v)+.002],[...u,raw(...u)+.002]],[a[1]-b[1],b[0]-a[0]])}}}
  // ================================================================ Lanesborough Place: double yellow lines, guard rails, posts
  { const line=(path,d,c=[196,166,60],w=.05)=>{const p=off(path,d),a=off(path,d+w);for(let i=0;i<p.length-1;i++){const m=low?1:Math.max(1,Math.ceil(hyp(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1])/3));for(let k=0;k<m;k++){const e=(q,t)=>[mix(q[i][0],q[i+1][0],t),mix(q[i][1],q[i+1][1],t)],t0=k/m,t1=(k+1)/m,Z=q=>[...q,raw(...q)-.11+.012];B.sel(...e(p,t0),'marks');pl(c);face([Z(e(p,t0)),Z(e(p,t1)),Z(e(a,t1)),Z(e(a,t0))],[0,0,1])}}};
    line(NK.slice(1),.34);line(NK.slice(1),.47);line(SK.slice(1,4),-.39);line(SK.slice(1,4),-.52);line(SK.slice(6),-.39);line(SK.slice(6),-.52);
    guard([[-2076.1,-777.15],[-2078.19,-777.75],[-2080.3,-778.15],[-2082.33,-778.75],[-2084.33,-779.6],[-2086.42,-780.45],[-2088.3,-781.3],[-2089.95,-782.35]]);
    guard([P(33.6,-7.0),P(35.6,-7.05),P(37.6,-7.2),P(39.6,-7.75),P(41.3,-8.3)]);
    guard([P(30.6,-13.1),P(32.9,-13.1),P(35.2,-13.1),P(37.5,-13.05),P(39.8,-13)]);
    signpost(-2086.55,-773.43,2.55,100,'one');signpost(-2080.37,-778.85,2.6,60,'box');totem(-2083.72,-781.75,45);signpost(...P(39.2,-6.6),2.6,300,'box');
    // the map board on two legs
    {const q=P(39.3,-14),g=GH(...q);sel(...q);IR();const hd=340;for(const s of[-.22,.22]){const a=hd*PI/180;bx(q[0]-Math.cos(a)*s,q[1]+Math.sin(a)*s,hd,.05,.05,g-.05,g+1.05,'k')}bx(...q,hd,.62,.06,g+.78,g+1.2)}
    for(const[a,b]of[[45.9,-6.6],[46.9,-4.4],[47.1,-1.9],[45.1,-5.2],[49.9,-11],[52.3,-7.9]]){const q=P(a,b);sel(...q);castBollard(B,...q,GH(...q));ctx.colliders.push([...q,.16])}}
  station(ctx,K,{heavy,IR,stone,glow,un,wallOn});
}
// ================================================================ the old station, and the hotel over it
function station(ctx,K,U){const{B,low,set,pl,fr,at,sel,face,tube,bx,words,post,GH,arc,blocks,archivolt,keystone,op,wall,lunette,fine,mld,box,jamb,pane,balustrade}=K,y=h=>FL+h,F=fr(WA,WB,FL-.3,FL+20);const{IR,glow}=U;
  const X=[3.28,8.7,14.12],R=2.24,SP=5.5,STO=[218,212,198],white=(c=STO)=>{set(MAT.STUCCO,c);B.bake=true};at(F,WL/2);
  // ---- ox-blood ground storey
  const arches=X.map(c=>op(c,2*R,y(SP),y(SP+R),R,{n:low?10:24})),band=X.map(c=>op(c,2*R+.1,y(3.85),y(4.62))),lowr=X.map((c,i)=>op(c,i===1?3.4:2*R+.1,y(-.3),y(3.62)));B.bake=true;
  B.p2=0;blocks(F,0,WL,y(-.6),y(3.72),lowr,OX,{bh:.3,bw:.62});blocks(F,0,WL,y(3.72),y(4.7),band,OX,{bh:.32,bw:.62});blocks(F,0,WL,y(5.4),y(8.55),arches,OX,{bh:.3,bw:.55});
  // soldier course and string under the arches
  pl(OXD);B.bake=true;B.panel(F,0,WL,y(4.7),y(5.4),0);if(!low)fine(F,WL/2,()=>{for(let i=0,n=Math.round(WL/.27);i<n;i++){const s=WL*(i+.5)/n,k=.85+.3*((i*37%11)/11);pl(OX.map(v=>v*k));B.panel(F,s-.125,s+.125,y(4.74),y(5.22),.014)}});
  pl(OXL);B.bake=true;mld(F,0,WL,[[0,y(5.24)],[.06,y(5.27)],[.12,y(5.35)],[.12,y(5.42)],[.05,y(5.48)],[0,y(5.5)]]);mld(F,0,WL,[[0,y(4.64)],[.05,y(4.66)],[.05,y(4.72)],[0,y(4.75)]]);
  for(const[i,c]of X.entries()){archivolt(F,c,y(SP),R,.5,OX,low?14:30,{bead:0});keystone(F,c,y(SP+R-.02),y(SP+R+.62),.26,.38,.24,OX);const p=arches[i],d=-.3;pl(OXD);jamb(F,p,0,d);pl([44,52,52]);B.bake=false;arc(F,c,y(SP),[[R-.07,d],[R-.07,d+.06],[R,d+.06]],low?10:24);B.box(F,c-R,c+R,y(SP),y(SP)+.09,d,d+.08,'ft');for(const e of[-.76,.76])B.box(F,c+e-.045,c+e+.045,y(SP)+.05,y(SP)+Math.sqrt(R*R-e*e)-.02,d,d+.07,'flr');
    // curtains behind the glass
    pl([176,186,178]);B.bake=false;const n=low?8:30;for(let k=0;k<n;k++){const a=c-R+2*R*k/n,z=a+2*R/n,f=v=>Math.sqrt(Math.max(0,R*R-(v-c)**2));if(f(a)+f(z)<.15)continue;B.q(F,[a,y(SP),d+(k%2?-.03:.01)],[z,y(SP),d+(k%2?.01:-.03)],[z,y(SP)+f(z),d+(k%2?.01:-.03)],[a,y(SP)+f(a),d+(k%2?-.03:.01)],[k%2?.3:-.3,0,.95],'f',k%2?.72:.95)}
    // dark louvres
    const b=band[i];pl([30,34,34]);B.panel(F,b.a,b.z,b.y0,b.y1,-.14);if(!low)fine(F,c,()=>{pl([52,58,58]);for(let h=b.y0+.05;h<b.y1-.04;h+=.1)B.box(F,b.a,b.z,h,h+.035,-.13,-.06,'ft')});
    pl([16,17,18]);B.panel(F,lowr[i].a,lowr[i].z,y(-.3),y(3.62),-.3)}
  // frieze and cornice with its square brackets
  pl(OX);B.bake=true;B.panel(F,0,WL,y(8.5),y(9.0),.03);mld(F,0,WL,[[0,y(8.05)],[.05,y(8.08)],[.07,y(8.16)],[.03,y(8.2)]]);mld(F,0,WL,[[.03,y(8.82)],[.1,y(8.86)],[.14,y(8.95)],[.14,y(9.12)],[.5,y(9.14)],[.5,y(9.3)],[.58,y(9.36)],[.64,y(9.48)],[.64,y(9.54)],[0,y(9.62)]]);
  B.bake=false;if(!low)fine(F,WL/2,()=>{pl(OXL);for(let i=0,n=Math.round(WL/.34);i<n;i++){const s=WL*(i+.5)/n;B.box(F,s-.085,s+.085,y(8.98),y(9.13),.14,.42,'flrb')}});
  // ---- the three white storeys: coupled threes of windows between half columns
  const PX=[.42,5.99,11.41,16.97],wn=X.flatMap(c=>[c-1.5,c,c+1.5]),hw=.5,N3=[[9.68,11.2],[12.3,14.35],[15.3,17.2]];white();
  {const ops=N3.flatMap(([a,b])=>wn.map(c=>op(c,2*hw,y(a),y(b))));white();wall(F,0,WL,y(9.54),y(17.55),ops,0);for(const p of ops){white([206,200,186]);jamb(F,p,0,-.2);B.bake=false;pane(F,p,-.19,3,[236,236,232],{seed:(p.a*31+p.y0*7)|0});pl([236,236,232]);const w=.07;B.box(F,p.a,p.a+w,p.y0,p.y1,-.19,-.13,low?'f':'fr');B.box(F,p.z-w,p.z,p.y0,p.y1,-.19,-.13,low?'f':'fl');B.box(F,p.a,p.z,p.y1-w,p.y1,-.19,-.13,low?'f':'fb');const c=(p.a+p.z)/2;B.box(F,c-.045,c+.045,p.y0,p.y1-.45,-.19,-.12,low?'f':'flr');B.box(F,p.a,p.z,p.y1-.5,p.y1-.42,-.19,-.12,'ftb');B.box(F,p.a,p.z,p.y0,p.y0+.1,-.19,-.12,'ft')}}
  // banded stone beside the lowest windows
  if(!low)fine(F,WL/2,()=>{white([224,218,204]);B.bake=false;for(const c of wn)for(const e of[-1,1])for(let k=0;k<4;k++)B.box(F,e<0?c-hw-.22:c+hw,e<0?c-hw:c+hw+.22,y(9.78+k*.36),y(9.98+k*.36),0,.06,'flrtb');for(const c of wn){B.bake=false;K.slab(F,[[c-.1,y(11.2)],[c+.1,y(11.2)],[c+.17,y(11.62)],[c-.17,y(11.62)]],0,.09)}});
  for(const c of PX){const l=Math.max(0,c-.42),r=Math.min(WL,c+.42);white();B.box(F,l,r,y(9.54),y(12.1),0,.34,'flr');if(!low){B.box(F,l+.12,r-.12,y(10.2),y(11.6),.34,.37,'flrtb')}mld(F,l-.03,r+.03,[[.34,y(11.9)],[.42,y(11.96)],[.46,y(12.05)],[.46,y(12.14)],[0,y(12.2)]]);
    const q=F.at(Math.min(WL-.4,Math.max(.4,c)),.16);set(MAT.STUCCO,STO);B.bake=false;B.lathe(q[0],q[1],[[.42,y(12.18)],[.42,y(12.3)],[.36,y(12.36)],[.38,y(12.42)],[.33,y(12.5)],[.33,y(14.2)],[.285,y(17)],[.31,y(17.03)],[.31,y(17.08)]],low?8:18);
    // Ionic head
    B.box(F,c-.4,c+.4,y(17.38),y(17.55),0,.56,'flrb');for(const e of[-1,1]){const a=c+e*.3;for(const d of[.5]){B.c=STO;arc(F,a,y(17.24),[[.0,d+.02],[.1,d+.03],[.12,d],[.17,d],[.17,0]],low?6:12,0,2*PI)}}B.box(F,c-.3,c+.3,y(17.1),y(17.38),0,.46,'f')}
  // balconies: stone on brackets, iron above
  for(let i=0;i<3;i++){const a=PX[i]+.45,z=PX[i+1]-.45;for(const[h,ir]of[[12.0,0],[15.05,1]]){at(F,(a+z)/2);white();mld(F,a,z,[[0,y(h)],[.55,y(h)],[.6,y(h+.03)],[.62,y(h+.12)],[.68,y(h+.16)],[.68,y(h+.2)],[0,y(h+.2)]],{m0:0,m1:0});for(const s of[a,z])B.q(F,[s,y(h),0],[s,y(h),.62],[s,y(h+.2),.68],[s,y(h+.2),0],[s===a?-1:1,0,0],'s');
      for(let k=0;k<4;k++){const s=a+.25+(z-a-.5)*k/3;B.bake=false;B.box(F,s-.11,s+.11,y(h-.42),y(h),0,.24,low?'f':'flrb');B.box(F,s-.11,s+.11,y(h-.2),y(h),.24,.48,low?'f':'flrb')}
      if(!ir){white();B.bake=false;const g=y(h+.2);balustrade(F,a+.05,z-.05,g,.78,.62,.17,[[a+.2,.16],[mixx(a,z,1/3),.14],[mixx(a,z,2/3),.14],[z-.2,.16]],.19)}
      else{const g=y(h+.2);IR();B.box(F,a+.05,z-.05,g+1.0,g+1.04,.57,.61,'ftbk');if(low){K.iron(F,a+.05,z-.05,g+.04,.97,.59);continue}B.box(F,a+.05,z-.05,g+.1,g+.13,.57,.61,'ftb');fine(F,(a+z)/2,()=>{IR();for(let k=0,n=7;k<=n;k++){const s=a+.07+(z-a-.14)*k/n;B.box(F,s-.014,s+.014,g,g+1.12,.575,.605,'flr');if(k<n){const c=s+(z-a-.14)/n/2,rx=k%2?.11:.17;arc(F,c,g+.56,[[rx-.015,.59],[rx+.015,.59]],14,0,2*PI,k%2?1.3:1.9)}}for(const s of[a+.05,z-.05])for(const u of[.15,.3,.45])B.box(F,s-.01,s+.01,g+.1,g+1.0,u-.01,u+.01,'flr')})}}}
  // entablature
  at(F,WL/2);white();mld(F,0,WL,[[.3,y(17.55)],[.34,y(17.55)],[.34,y(17.72)],[.38,y(17.74)],[.38,y(17.92)],[.36,y(17.96)],[.36,y(18.2)],[.46,y(18.24)],[.46,y(18.34)],[.8,y(18.36)],[.8,y(18.48)],[.86,y(18.52)],[.92,y(18.62)],[.92,y(18.66)],[.3,y(18.74)]]);B.panel(F,0,WL,y(17.5),y(17.58),.0);B.q(F,[0,y(17.55),0],[WL,y(17.55),0],[WL,y(17.55),.34],[0,y(17.55),.34],[0,-1,0],'t',.6);
  B.bake=false;if(!low)fine(F,WL/2,()=>{white();B.bake=false;for(let i=0,n=Math.round(WL/.42);i<n;i++){const s=WL*(i+.5)/n;B.box(F,s-.1,s+.1,y(18.26),y(18.36),.46,.74,'flrb')}});
  // urns on the cornice, rail between them
  for(const c of PX){at(F,c);const q=F.at(Math.min(WL-.3,Math.max(.3,c)),.5);white();B.bake=false;B.box(F,Math.max(0,c-.24),Math.min(WL,c+.24),y(18.66),y(19.5),.28,.74,'flrtk');B.lathe(q[0],q[1],[[.2,y(19.5)],[.2,y(19.56)],[.08,y(19.62)],[.12,y(19.68)],[.22,y(19.86)],[.2,y(20)],[.13,y(20.04)],[.14,y(20.1)],[.0,y(20.28)]],low?6:12)}
  for(let i=0;i<3;i++){const a=PX[i]+.25,z=PX[i+1]-.25;at(F,(a+z)/2);IR();B.box(F,a,z,y(19.6),y(19.64),.5,.54,'ftb');if(low)K.iron(F,a,z,y(18.7),.92,.52);else{B.box(F,a,z,y(18.82),y(18.85),.5,.54,'ftb');fine(F,(a+z)/2,()=>{IR();const n=8;for(let k=0;k<=n;k++){const s=a+(z-a)*k/n;B.box(F,s-.012,s+.012,y(18.66),y(19.7),.51,.535,'flr');if(k%4===2){const q=(z-a)/n*.8;for(const[u,v]of[[-1,1],[1,1],[-1,-1],[1,-1]]){const e=[s+u*q,y(19.22)],t=[s,y(19.22+v*.3)];K.slab(F,[[e[0],e[1]-.012],[t[0],t[1]-.012],[t[0],t[1]+.012],[e[0],e[1]+.012]],.51,.53,{edge:false})}}}})}}
  // ---- slate mansard, steep to the street, with two rows of dormers and a steeper tower in the middle
  const SL=[104,108,112],e0=.25,RT=24.75,bk=-2.2,slate=()=>set(MAT.SLATE,SL),sl=(s0,s1,h0,h1,d0,d1,o)=>{const n=[0,-(d1-d0),h1-h0],l=hyp(n[1],n[2]);B.q(F,[s0,y(h0),d0],[s1,y(h0),d0],[o?o[1]:s1,y(h1),d1],[o?o[0]:s0,y(h1),d1],[0,n[1]/l,n[2]/l])};const md=h=>mixx(e0,bk,(h-18.7)/(RT-18.7));
  slate();at(F,WL/2);sl(.3,WL-.3,18.7,RT,e0,bk);{const a=6.35,z=11.05,a1=7.45,z1=9.95,t=.55,top=26.15,db=e0+.45,dt=md(top)+.75;sl(a,z,18.7,top,db,dt,[a1,z1]);for(const[p,q,n]of[[a,a1,-1],[z,z1,1]])B.q(F,[p,y(18.7),db],[p,y(18.7),bk-1],[q,y(top),bk-1],[q,y(top),dt],[n*.97,.2,0],'s',.9);set(MAT.LEAD,[96,98,100]);B.q(F,[a1,y(top),dt],[z1,y(top),dt],[z1,y(top),bk-1],[a1,y(top),bk-1],[0,1,0],'t');slate();B.q(F,[a1,y(top),bk-1],[z1,y(top),bk-1],[z,y(18.7),bk-1],[a,y(18.7),bk-1],[0,0,-1])}
  for(const[i,c]of X.entries())for(const[h0,h1,w]of[[18.95,20.65,1.15],[21.1,22.95,i===1?.82:1.15]]){const df=(i===1?.62:.3)+(h0<20?.05:-.75),hb=h0;at(F,c);pl([62,64,66]);const d0=md(h1)-.3;B.box(F,c-w-.14,c-w,y(hb),y(h1),d0,df,'fl');B.box(F,c+w,c+w+.14,y(hb),y(h1),d0,df,'fr');B.box(F,c-w-.28,c+w+.28,y(h1),y(h1+.12),d0,df+.28,'flrb');set(MAT.LEAD,[78,80,82]);B.q(F,[c-w-.28,y(h1+.12),df+.28],[c+w+.28,y(h1+.12),df+.28],[c+w+.1,y(h1+.38),d0],[c-w-.1,y(h1+.38),d0],[0,.95,.3],'t');B.box(F,c-w-.14,c+w+.14,y(hb-.1),y(hb),d0,df+.05,'ft');
    const p=op(c,2*w,y(hb),y(h1));pane(F,p,df-.06,3,[60,64,64],{seed:70+i*5+(h0|0)});pl([58,62,62]);const m=w<1?1:2;for(let k=1;k<=m;k++){const s=c-w+2*w*k/(m+1);B.box(F,s-.045,s+.045,y(hb),y(h1),df-.06,df-.01,low?'f':'flr')}B.box(F,c-w,c+w,y(h1-.56),y(h1-.49),df-.06,df-.01,low?'f':'ftb');for(const s of[c-w,c+w-.07])B.box(F,s,s+.07,y(hb),y(h1),df-.06,df-.01,'f')}
  // party walls with their stone copings, back and flat roof
  const G0=[[-2157.89,-815.68],[-2175,-818.79],[-2171.44,-840.71],[-2154.06,-838.12],[-2155.88,-827.56],[-2157.8,-817.85]];for(const[s,n]of[[0,-1],[WL-.3,1]]){white([206,200,188]);B.bake=false;at(F,Math.min(WL,Math.max(0,s)));const pr=[[.5,y(18.6)],[bk+.3,y(RT+.35)],[bk-1.2,y(RT+.35)],[bk-1.2,y(18)],[.5,y(18)]];for(const[u,m]of[[s,-1],[s+.3,1]]){const t=ctx.triF(pr,[]),id=pr.map(p=>B.fv(F,u,p[1],p[0],m,0,0,p[0],p[1],1));for(const q of t)m<0?B.tri(id[q[0]],id[q[1]],id[q[2]]):B.tri(id[q[0]],id[q[2]],id[q[1]])}B.q(F,[s,y(18.6),.5],[s+.3,y(18.6),.5],[s+.3,y(RT+.35),bk+.3],[s,y(RT+.35),bk+.3],[0,.4,.9]);B.q(F,[s,y(RT+.35),bk+.3],[s+.3,y(RT+.35),bk+.3],[s+.3,y(RT+.35),bk-1.2],[s,y(RT+.35),bk-1.2],[0,1,0],'t')}
  for(let i=1;i<G0.length;i++){const a=G0[i],b=G0[(i+1)%G0.length],E=fr(a,b,8,38);at(E,E.L/2);set(MAT.BRICK,[168,150,118]);B.bake=true;B.panel(E,0,E.L,8,y(RT),0)}
  sel(...G0[3]);set(MAT.LEAD,[112,112,110]);B.bake=false;{const q=[Q(0,bk),Q(WL,bk),...G0.slice(2)];for(const t of ctx.triF(q,[]))face(t.map(i=>[...q[i],y(RT)]),[0,0,1])}
  // ---- the white porch: two stout piers, the entablature with the name, glazed doors, a hanging lantern
  const c=8.45,D1=4.1,hwp=2.5,pw=.92,top=5.4,lin=3.75;const G=fr(Q(c-hwp,D1),Q(c+hwp,D1),FL-.3,FL+6),gl=G.L;at(G,gl/2);white([224,220,208]);
  for(const[a,z]of[[0,pw],[gl-pw,gl]]){B.box(G,a,z,y(-.6),y(lin),-pw,0,'flr');B.box(G,a-.05,z+.05,y(-.6),y(.3),-pw,.05,'flrt');B.box(G,a,z,y(-.2),y(lin),-pw,-pw+.001,'k')}
  B.box(G,0,gl,y(lin),y(4.05),-D1,0,'flr');B.q(G,[0,y(lin),0],[gl,y(lin),0],[gl,y(lin),-D1],[0,y(lin),-D1],[0,-1,0],'t',.6);{const V=fr(Q(c+hwp,D1),Q(c+hwp,0)),Y=fr(Q(c-hwp,0),Q(c-hwp,D1));for(const[f,m0,m1]of[[Y,0,1],[G,1,1],[V,1,0]]){white([224,220,208]);B.bake=f===G;mld(f,0,f.L,[[0,y(4.0)],[.08,y(4.04)],[.12,y(4.12)],[.12,y(4.2)],[.02,y(4.24)],[.02,y(5.06)],[.1,y(5.1)],[.2,y(5.2)],[.22,y(5.3)],[.02,y(5.38)],[0,y(5.4)]],{m0,m1})}}
  B.bake=false;white([210,206,196]);B.q(G,[0,y(top),0],[gl,y(top),0],[gl,y(top),-D1],[0,y(top),-D1],[0,1,0],'t');
  if(!low)for(const[a,z]of[[0,pw],[gl-pw,gl]]){white([224,220,208]);B.bake=false;B.box(G,a-.02,z+.02,y(4.24),y(5.06),0,.09,'flr');B.box(G,a+.16,z-.16,y(4.42),y(4.9),.09,.11,'flrtb')}
  {const fl=[Q(c-hwp-.1,D1+.25),Q(c+hwp+.1,D1+.25),Q(c+hwp+.1,0),Q(c-hwp-.1,0)];sel(...fl[0]);set(MAT.GRANITE,[120,118,114]);face(fl.map(p=>[...p,y(-.12)]),[0,0,1]);face([[...fl[0],y(-.6)],[...fl[1],y(-.6)],[...fl[1],y(-.12)],[...fl[0],y(-.12)]],WN)}
  words(G,'The',gl/2-.72,y(4.82),.27,.03,[70,70,72],'sans');words(G,'Wellesley',gl/2-.12,y(4.58),.46,.03,[70,70,72],'sans');
  {const a=pw,z=gl-pw,d=-.9;IR();B.box(G,a,z,y(3.3),y(3.34),-.2,-.16,'ftb');B.box(G,a,z,y(3.66),y(3.7),-.2,-.16,'ftb');if(!low)fine(G,gl/2,()=>{IR();for(let i=0,n=16;i<n;i++)arc(G,a+(z-a)*(i+.5)/n,y(3.5),[[.085,-.18],[.11,-.18]],10,0,2*PI)});
    pl([34,28,22]);B.emis=0;const p=op(gl/2,z-a,y(0),y(3.3));pane(G,p,d,5,[40,36,32],{seed:99});pl([38,34,30]);for(const s of[a,gl/2-1.0,gl/2-.05,gl/2+.9,z-.1])B.box(G,s,s+.1,y(0),y(3.3),d,d+.08,'flr');for(const h of[0,2.55,3.22])B.box(G,a,z,y(h),y(h+.1),d,d+.08,'ftb');pl([255,206,120]);B.emis=130;for(const s of[a+.32,z-.4])B.box(G,s,s+.1,y(1.5),y(2.15),d+.06,d+.12,'flrtb');B.emis=0;
    const q=G.at(gl/2,-.25);IR();B.lathe(q[0],q[1],[[.012,y(3.75)],[.012,y(3.1)],[.06,y(3.06)],[.14,y(2.98)],[.15,y(2.94)]],6);pl([255,226,170]);B.emis=120;B.lathe(q[0],q[1],[[.13,y(2.94)],[.09,y(2.6)],[0,y(2.57)]],6);B.emis=0;glow(q[0],q[1],y(2.8),.9);glow(...G.at(gl/2,-.6).slice(0,2),y(2),.6)}
  // ---- terraces either side: a white wall, a dark rippled screen, glass over it
  for(const[a,z]of[[.5,c-hwp-.1],[c+hwp+.1,WL-.5]]){const d=5.3,f=fr(Q(a,d),Q(z,d)),l=f.L,cw=.55;at(f,l/2);white([220,217,208]);B.bake=false;B.box(f,0,l,y(-.6),y(cw),-.3,0,'flrtk');post(Q(a,d),Q(z,d));post(Q(a,0),Q(a,d));post(Q(z,0),Q(z,d));
    for(const s of[a,z]){const e=fr(Q(s,0),Q(s,d));white([220,217,208]);for(const w of[fr(Q(s,0),Q(s,d)),fr(Q(s,d),Q(s,0))]){B.box(w,0,w.L,y(-.6),y(cw),-.0,.01,'ft')}}
    // wave of overlapping dark scales
    const hi=s=>y(2.2+.13*Math.sin(s*1.35+1.1)),rows=low?1:13,cols=low?6:Math.round(l/.2);for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const s0=l*k/cols,s1=l*(k+1)/cols,o=(r%2?.5:0)*l/cols*(low?0:1),u=Math.min(l,s0+o),v=Math.min(l,s1+o);if(v-u<.02)continue;const t=h=>mixx(y(cw),hi((u+v)/2),h),b0=t(r/rows),b1=t((r+1)/rows),g=34+((r*7+k*13)%5)*4;B.sel(...f.at((u+v)/2,0).slice(0,2),low?'hero':'hero');pl([g,g+1,g+2]);B.q(f,[u,b0,-.02],[v,b0,-.02],[v,b1,-.1],[u,b1,-.1],[((k*3+r)%3-1)*.14,.25,.95],'f',.9)}
    for(const e of[-.14]){pl([30,31,32]);const E2=fr(Q(z,d-.14),Q(a,d-.14));B.panel(E2,0,E2.L,y(cw),y(2.05),0)}
    // the glass and its slim roof
    set(MAT.PLAIN,[96,112,92],13);B.M=B.mesh('clear');B.panel(f,0,l,y(2.05),y(3.45),-.14);B.flag=0;at(f,l/2);pl([92,100,78]);B.box(f,-.05,l+.05,y(3.45),y(3.49),-d+.2,.1,'flrtb');for(let k=0;k<4;k++){const s=.05+(l-.1)*k/3;pl([120,126,118]);B.box(f,s-.02,s+.02,y(2.0),y(3.45),-.17,-.11,'flr')}
    if(!low)for(let k=0;k<3;k++){const q=f.at(l*(k+.5)/3,-1.6);pl([255,224,160]);B.emis=150;B.lathe(q[0],q[1],[[.05,y(3.3)],[.05,y(3.4)]],6);B.emis=0;glow(q[0],q[1],y(3.2),.35)}}
  // ---- the yard: side walls of white render, piers with lanterns at the pavement, flower tubs at the door
  const wl=(s,d0,d1,h)=>U.wallOn(Q(s,d0),Q(s,d1),[WT[0]*(s<5?1:-1),WT[1]*(s<5?1:-1)],()=>y(h),()=>y(-.35),{c:[222,220,212],cc:[214,211,202],m:MAT.STUCCO,t:.3,cap:.12,over:.05});wl(-.7,1,11.6,1.2);wl(17.35,1,13.6,1.2);
  for(const[s,pd]of[[-.9,12.2],[17.35,14.1]]){const[px,py]=Q(s,pd),hd=Math.atan2(WN[0],WN[1])*180/PI;sel(px,py);white([228,226,218]);B.bake=false;const b=(w,h0,h1,f='kt')=>bx(px,py,hd,w,w,y(h0),y(h1),f);b(1.06,-.5,.22);b(.96,.22,.34);b(.86,.34,2.25,'k');b(.96,2.25,2.33,'kb');b(1.1,2.33,2.47,'ktb');pl([26,28,30]);{const E=fr(Q(s-.2,pd+.44),Q(s+.2,pd+.44));at(E,.2);B.panel(E,0,E.L,y(1.55),y(1.85),0)}
    sel(px,py);IR();B.lathe(px,py,[[.16,y(2.47)],[.16,y(2.53)],[.07,y(2.58)],[.06,y(2.7)],[.14,y(2.76)],[.17,y(2.8)]],low?6:10);pl([255,232,184]);B.emis=70;B.lathe(px,py,[[.2,y(2.8)],[.3,y(3.42)]],low?4:6);B.emis=0;IR();B.lathe(px,py,[[.33,y(3.4)],[.33,y(3.46)],[.14,y(3.62)],[.14,y(3.68)],[0,y(3.8)]],low?4:6);glow(px,py,y(3.1),.8);ctx.colliders.push([px,py,.6])}
  for(const s of[c-2.05,c+2.05]){const[px,py]=Q(s,D1+.55);sel(px,py);pl([44,46,44]);B.lathe(px,py,[[.2,y(-.4)],[.27,y(.8)],[.24,y(.8)]],low?6:10);pl([70,92,54]);B.lathe(px,py,[[.24,y(.78)],[.36,y(.95)],[.34,y(1.15)],[.15,y(1.32)],[0,y(1.36)]],low?5:9);sel(px,py,'hi');if(!low)for(let i=0;i<40;i++){const a=i*2.4,r=.36*Math.sqrt((i%13)/13+.15),h=y(1.08+.26*((i*7%10)/10)-r*.1),z=.035;pl(i%3?[86,112,62]:[226,196,206]);face([[px+Math.cos(a)*r-z,py+Math.sin(a)*r,h],[px+Math.cos(a)*r,py+Math.sin(a)*r-z,h+.02],[px+Math.cos(a)*r+z,py+Math.sin(a)*r,h+.03],[px+Math.cos(a)*r,py+Math.sin(a)*r+z,h]],[Math.cos(a),Math.sin(a),1])}ctx.colliders.push([px,py,.3])}
  post(Q(-.2,0),Q(c-hwp,0));post(Q(c+hwp,0),Q(WL,0));post(Q(c-hwp,3.5),Q(c+hwp,3.5));
}
const mixx=(a,b,t)=>a+(b-a)*t;
