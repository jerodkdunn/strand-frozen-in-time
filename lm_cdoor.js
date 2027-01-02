// Cellar Door (the glass pavilion over the stairs of the old public lavatory at Aldwych) and Wellington Street as it is now, from Aldwych to Exeter Street:
// the two-way cycle track C10, tarmac near Aldwych and grey blocks beyond, flush with the pavement, with its markings, bollards, round planters and cycle hire dock.
// Every place and size is measured off street photographs with solved cameras: see CREDITS.txt.
import{MAT,Frame,rng}from'./builder.js?v=b81dfdda';
import{tools,cutOut,mend,well,inside}from'./lm_cx_kit.js?v=b81dfdda';
import{sign}from'./facade.js?v=b81dfdda';
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,LU=1/2048,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),un=a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i]/100,a[i+1]/100]);return r};
// ---------------------------------------------------------------- the street: s metres from Aldwych along the middle line, d metres to the hotel's side of it
const CP=[[232.3,174.2],[230.6,177],[226.7,183.2],[222.7,189.4],[218.3,196],[213.9,202.8],[210.6,207.9],[206.8,212.3],[202,216.5],[196.5,220.4],[190,224]];
const LINE=(()=>{const n=CP.length,Q=[[2*CP[0][0]-CP[1][0],2*CP[0][1]-CP[1][1]],...CP,[2*CP[n-1][0]-CP[n-2][0],2*CP[n-1][1]-CP[n-2][1]]],o=[];for(let i=1;i<Q.length-2;i++){const[a,b,c,d]=Q.slice(i-1,i+3);for(let k=0;k<40;k++){const t=k/40;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(CP[n-1]);let s=0;return o.map((p,i)=>(s+=i?hyp(p[0]-o[i-1][0],p[1]-o[i-1][1]):0,[...p,s]))})();
const on=s=>{let a=0,b=LINE.length-1;while(b-a>1){const m=a+b>>1;LINE[m][2]>s?b=m:a=m}const p=LINE[a],q=LINE[b],t=(s-p[2])/(q[2]-p[2]||1);return[mix(p[0],q[0],t),mix(p[1],q[1],t)]};
const dir=s=>{const a=on(s-.4),b=on(s+.4),l=hyp(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
const at=(s,d)=>{const p=on(s),t=dir(s);return[p[0]+t[1]*d,p[1]-t[0]*d]};
const sd=(x,y)=>{let k=0,e=1e9;LINE.forEach((p,i)=>{const q=hyp(p[0]-x,p[1]-y);if(q<e){e=q;k=i}});const p=LINE[k],t=dir(p[2]),vx=x-p[0],vy=y-p[1];return[p[2]+vx*t[0]+vy*t[1],vx*t[1]-vy*t[0]]};
const tab=T=>s=>{let i=0;while(i<T.length-2&&s>T[i+1][0])i++;return mix(T[i][1],T[i+1][1],clamp((s-T[i][0])/(T[i+1][0]-T[i][0]),0,1))};
// the edges of the track between its granite bands, and the second, thinner band across the pavement on the theatre's side
const ER=tab([[2.9,1.62],[6,1.7],[10,1.8],[14,1.8],[20,1.86],[26,1.98],[32,2.08],[38,2.1],[42,2.07],[48,1.9],[52,1.75],[56,1.57],[60,1.5],[63,1.45]]);
const EL=tab([[2.7,-1.75],[9,-1.8],[14,-2.05],[18,-2.05],[21,-1.86],[26,-1.8],[30,-1.65],[34,-1.5],[38,-1.38],[42,-1.33],[46,-1.4],[50,-1.7],[54,-1.95],[57,-2.05],[60.3,-2.1],[66.4,-3.9]]);
const E2=tab([[18.6,-4.45],[24,-4.45],[34,-4.5],[40,-4.35],[48,-4.15],[52,-4.3],[58,-4.6]]);
const S0=2.9,S1=18.28,S2=60,XE=d=>63.85-.68*d;// mouth, where the blocks begin, and the slanting edge at Exeter Street
const inTrack=(x,y,m=.3)=>{const[s,d]=sd(x,y);return s>S0-.1&&s<XE(d)+.1&&d>EL(s)-m&&d<ER(s)+m};
// ---------------------------------------------------------------- the pavilion: u across (to the hotel), v from its low end to the door
const O=[232.23,184.67],UF=[-.537,.8436],UR=[.8436,.537],P=(u,v)=>[O[0]+UR[0]*u+UF[0]*v,O[1]+UR[1]*u+UF[1]*v],HD=-32.5,UV=(x,y)=>[(x-O[0])*UR[0]+(y-O[1])*UR[1],(x-O[0])*UF[0]+(y-O[1])*UF[1]];
const W=1.8,L=4.6,HW=.66,V0=1.0;// plinth outside, half width of the stair, and where the stair's far wall stands
const HOLE=[[-HW,V0],[HW,V0],[HW,L-.02],[-HW,L-.02]].map(p=>P(...p));
// ground levels (cm) on the 5 m net round the corner: the survey from the air took the pavilion's roof for ground and left a mound of 40 cm
const LEV={195:{220:1574,225:1556,230:1530},190:{215:1566,220:1553,225:1537,230:1514,235:1503},185:{215:1546,220:1534,225:1519,230:1505},180:{220:1516,225:1508}};
// One Aldwych stands this much further back than the map draws it (cm), by its own photographs; the pavement in front of it is that much wider
const HOTEL=623,BACK=[60,99];
export function plan(ctx){const{D}=ctx;if(D.cdoor)return;const M=D.cdoor={mk:[],old:null};
  const g=D.hc;for(const y in LEV)for(const x in LEV[y])g.v[(+y-g.y0)/g.d*g.nx+(+x-g.x0)/g.d]=LEV[y][x];
  let n1=D.g.v.length/3;
  // the old stair: closed (left out of the list, the others keep their numbers)
  const h=D.holes?.[0];if(h&&hyp(h[0]-226.5,h[1]-179.6)<1){const a=h[2]*PI/180,g=D.g,n=g.v.length/3,q=[[1,0],[1,1],[-1,1],[-1,0]].map(([u,v])=>[h[0]+cos(a)*h[3]/2*u+sin(a)*h[4]*v,h[1]-sin(a)*h[3]/2*u+cos(a)*h[4]*v]);n1=n;D.g={...g,v:[...g.v,...q.flatMap(p=>[Math.round(p[0]*100),Math.round(p[1]*100),0])],i:[...g.i,n,n+1,n+2,n,n+2,n+3]};delete D.holes[0]}
  // the street is no longer a road: its kerbs go, and all of it lies level with the pavement
  for(const q of D.road)q.forEach((r,k)=>{const p=un(r);p.pop();const near=(a,e)=>{let b=-1,m=e;p.forEach((c,i)=>{const l=hyp(c[0]-a[0],c[1]-a[1]);if(l<m){m=l;b=i}});return b};
    const cut=(A,B,mid)=>{const i=near(A,1.2),j=near(B,1.2);if(i<0||j<0||j<=i)return;p.splice(i+1,j-i-1,...mid);};
    cut([197.46,225.82],[187.66,220.65],[at(XE(3.4),3.4),at(XE(1.9),1.9),at(XE(-3.9),-3.9)]);cut([228.99,174.85],[233.17,176.38],[at(2.7,-1.95),at(2.9,1.75)]);
    if(p.length!==r.length/2-1){p.push(p[0]);q[k]=p.flat().map(v=>Math.round(v*100))}});
  D.road=D.road.filter(q=>!(hyp(q[0][0]/100-226.5,q[0][1]/100-192.1)<1&&q[0].length<400));// a lay-by drawn across the pavement behind the pavilion
  const n0=n1,flat={1:0,7:0,2:0,12:0,13:0},S=[[2.9,2.7],[7,7],[11,11],[15,15],[19,19],[23,23],[27,27],[31,31],[35,35],[39,39],[43,43],[46,46],[49,49],[52,52],[55,55],[58,58],[60.4,60.4]],wide=3.4,ccw=q=>{let A=0;q.forEach((a,i)=>{const b=q[(i+1)%q.length];A+=a[0]*b[1]-b[0]*a[1]});return A>0?q:q.reverse()};
  for(let i=0;i<S.length-1;i++){const a=S[i],b=S[i+1],r=i?wide:1.95,l=i?wide:2.3;cutOut(D,ccw([at(a[0],r),at(b[0],wide),at(b[1],-wide),at(a[1],-l)]),flat)}
  cutOut(D,ccw([at(60.4,wide),at(XE(3.4),3.4),at(XE(-4),-4),at(60.4,-wide-1.4)]),flat);
  cutOut(D,ccw([[225,193.2],[225,190.2],[227.3,189],[230.5,188.3],[231.2,189.7],[227,192.4]]),flat);cutOut(D,ccw([[230.5,188.3],[241.2,184.4],[242.1,186.6],[233.6,190.4],[231.2,189.7]]),flat);
  cutOut(D,ccw(HOLE.map(p=>[...p])));cutOut(D,[[231.2,174.6],[234,174.6],[234,177.9],[231.2,177.9]],{7:1});mend(D,n0,[18400,17200,24400,23000]);
  // paint and iron: what lay on the road there is lifted on to the new surface
  const mine=c=>{const p=un(c),m=p.reduce((a,b)=>[a[0]+b[0]/p.length,a[1]+b[1]/p.length],[0,0]);return inTrack(...m)};
  D.mk=D.mk.filter(([t,c])=>{const p=un(c),q=p.map(a=>sd(...a)),l=p.slice(1).reduce((s,b,i)=>s+hyp(b[0]-p[i][0],b[1]-p[i][1]),0);
    if(t===0&&q.every(([s,d])=>s>25&&s<62&&Math.abs(d)<3))return false;// no yellow lines on this stretch
    if(t===0&&l<2.4&&q.every(([s,d])=>s>.5&&s<3.5&&d<0&&d>-1.2))return false;
    if((t===19||t===23)&&q.every(([s,d])=>s>.9&&s<3.1&&Math.abs(d)<2.3))return false;
    if(t===23&&q[0][0]>64.5&&q[1][0]<64&&l<5&&Math.abs(q[0][1])<1)return false;
    if(!q.some(([s,d])=>s>3&&s<XE(d)&&Math.abs(d)<2.9)||!mine(c))return true;if((t===17||t===22)&&!(p.length===4&&l>3)){const[s,d]=[0,1].map(k=>q.reduce((a,b)=>a+b[k],0)/q.length),e=s>12.5&&s<14&&d>0?.38:s>4&&s<8&&d>.8&&t===22?.26:0;M.mk.push([t,e?p.flatMap((a,i)=>at(q[i][0],q[i][1]+e).map(v=>v*100)):c])}return false});
  D.pp=(D.pp||[]).filter(q=>!mine(q[2]));
  D.bike=D.bike.filter(([x,y,a])=>{if(!inTrack(x,y))return true;{const[s,d]=sd(x,y),e=s>12&&s<13.5&&d>0?.38:0;(M.bike||=[]).push([...at(s-e,d+e),a,1])}return false});
  // trees, lamps, bollards, bins that the photographs do not show here
  const box=(p,a,b,e=9)=>{const[s,d]=sd(p[0],p[1]);return s>a&&s<b&&Math.abs(d)<e};
  {const k=[],t=[];D.pt.tree.forEach((p,i)=>{if((box(p,8,45,7)||box(p,66,72,11))&&sd(...p)[1]<0)return;k.push(p);t.push(D.th?.[i])});D.pt.tree=k;if(D.th)D.th=t}
  for(const k of['bollard','waste_basket','street_lamp','traffic_signals','bicycle_rental'])D.pt[k]=(D.pt[k]||[]).filter(p=>!(box(p,2,61.5,k==='bollard'?6.2:k==='traffic_signals'?4:3.6)));
  for(const k of['bike','hire','dock','hoop','terminal','signP'])if(D.xt?.[k])D.xt[k]=D.xt[k].filter(p=>{const[s,d]=sd(p[0],p[1]);return!(s>2&&s<62&&Math.abs(d)<7)});
  // One Aldwych back to its line
  const b=D.b.find(b=>b.i===HOTEL);if(b&&!b.moved){b.moved=1;M.old=un(b.p);const mv=a=>{for(let i=0;i<a.length;i+=2){a[i]+=BACK[0];a[i+1]+=BACK[1]}};mv(b.p);for(const u of b.up||[])mv(u[1]);for(const q of b.sg||[]){q[1]+=6;q[2]+=10}for(const f of b.fs||[])if(f.w)f.w=f.w.map((v,i)=>v+(i%2?10:6))}
}
// ================================================================
const RIB=[28,31,33],FRIT=[80,105,98],FIN=[78,104,97],TOP=[92,123,116],UND=[126,156,148],GLASS=[44,70,62],PL=[86,79,75],STEEL=[94,97,99],INK=[20,21,22],NAVY=[20,27,48],CORTEN=[98,55,33],BAND=[142,140,134],BLK=[121,122,121],PAINT=[208,208,200];
export function build(ctx){
  const T=tools(ctx),{B,low,set,pl,fr,sel,face,tube,bx,stairs,topOf,words,post}=T,raw=ctx.raw,M=ctx.D.cdoor||{mk:[]},R=rng(623);B.bake=false;B.R=null;B.flag=0;B.emis=0;B.ao=1;
  const bake=f=>{B.bake=true;f();B.bake=false},V3=(u,v,h)=>[...P(u,v),h];
  const clearGlass=f=>{const m=B.M;B.M=B.mesh('clear');f();B.M=m;B.flag=0};
  pavilion();street();furniture();
  // ---------------------------------------------------------------- Cellar Door
  function pavilion(){
    const g=Math.min(raw(...P(-W/2,0)),raw(...P(W/2,0))),T0=g+.27,X=W/2,ce=P(0,L/2);sel(...ce);
    // plinth of brown granite: two long walls, the low end closed, the door end open
    bake(()=>{set(MAT.GRANITE,PL);const lo=g-.15,S=(a,b,n,z=T0)=>face([[...P(...a),lo],[...P(...b),lo],[...P(...b),z],[...P(...a),z]],n,[.8,.8,1,1]),n=(u,v)=>[UR[0]*u+UF[0]*v,UR[1]*u+UF[1]*v];
      S([-X,0],[X,0],n(0,-1));for(const s of[-1,1]){S([s*X,0],[s*X,L],n(s,0));S([s*HW,L],[s*X,L],n(0,1));face([V3(s*HW,V0,T0),V3(s*X,V0,T0),V3(s*X,L,T0),V3(s*HW,L,T0)],[0,0,1],.9)}face([V3(-X,0,T0),V3(X,0,T0),V3(X,V0,T0),V3(-X,V0,T0)],[0,0,1],.9)});
    // the stair down from the door, its walls darkening, and the warm light of the bar at the foot
    {const gd=raw(...P(0,L)),d=2.24,w=well([[P(HW,L-.02),P(-HW,L-.02)],[P(HW,V0),P(-HW,V0)]],[[0,gd+.004],[.22,gd+.004],[3.1,gd-d],[L-.02-V0,gd-d]]);topOf(gd);stairs(w,{step:[104,92,84],nose:[150,138,120],floor:[70,44,34],dark:.26,ao:s=>s<1?.95:.4});
      sel(...ce);for(const s of[-1,1])for(let k=0;k<4;k++){const a=T0-k*(d+.4)/4,b=T0-(k+1)*(d+.4)/4,A=.9-k*.2,Z=.7-k*.17;pl(k?[92,42,38]:[62,56,54]);B.emis=k*5;face([V3(s*HW,V0,b),V3(s*HW,L,b),V3(s*HW,L,a),V3(s*HW,V0,a)],[-s*UR[0],-s*UR[1]],[Z,Z,A,A])}
      pl([104,44,38]);B.emis=10;face([V3(-HW,V0,gd-d),V3(HW,V0,gd-d),V3(HW,V0,T0),V3(-HW,V0,T0)],UF,[.4,.4,.8,.8]);pl([255,190,120],6);B.emis=90;face([V3(-.38,V0+.02,gd-d),V3(.38,V0+.02,gd-d),V3(.38,V0+.02,gd-d+1.5),V3(-.38,V0+.02,gd-d+1.5)],UF,.8);B.emis=0;B.flag=0;
      for(const s of[-1,1]){pl(INK);tube(V3(s*(HW-.06),L-.1,gd+.95),V3(s*(HW-.06),V0+.7,gd-d+1),.02,5);tube(V3(s*(HW-.06),L-.1,gd+.95),V3(s*(HW-.06),L-.1,gd),.02,5)}}
    // ribs: seven frames set square to the sloping roof; each rises a little outward, turns in at the shoulder and carries its leaf of glass on a short neck
    const N=7,foot=i=>.274+i*.648,top=i=>1.17+i*.162,LEAN=.175,// i from the low end; height of the rib's head above the plinth
      u=(i,t)=>{const H=top(i),h=t*H,s=H-.3;if(h<s)return X-.045+.075*h/s;const q=clamp((h-s)/.3,0,1);return X+.03-.3*(1-Math.sqrt(1-q*q*.96))-.06*q},
      at3=(i,s,t,o=0)=>{const i0=clamp(Math.floor(i),0,N-1),i1=Math.min(N-1,i0+1),f=i-i0,uu=mix(u(i0,t),u(i1,t),f)+o,h=t*mix(top(i0),top(i1),f),v=foot(i)-LEAN*h;return V3(s*uu,v,T0+h)},
      dU=s=>[UR[0]*s,UR[1]*s];
    const TS=low?[0,.45,.72,.86,1]:[0,.2,.45,.62,.72,.79,.86,.93,1],NR=s=>t=>{const q=clamp((t-.74)/.26,0,1);return[UR[0]*s*(1-.45*q),UR[1]*s*(1-.45*q),.75*q]};
    for(let i=0;i<N;i++)for(const s of[-1,1]){pl(RIB);const e=.036,d=.1;for(let k=0;k<TS.length-1;k++){const a=TS[k],b=TS[k+1],q=(t,o,w)=>{const p=at3(i,s,t,o);return[p[0]+UF[0]*w,p[1]+UF[1]*w,p[2]+LEAN*w]},n=NR(s)((a+b)/2);
        bake(()=>face([q(a,.012,-e),q(a,.012,e),q(b,.012,e),q(b,.012,-e)],n));face([q(a,-d,-e),q(a,-d,e),q(b,-d,e),q(b,-d,-e)],n.map(v=>-v),.7);for(const w of[-1,1])face([q(a,-d,w*e),q(a,.012,w*e),q(b,.012,w*e),q(b,-d,w*e)],[UF[0]*w,UF[1]*w],.85)}
      // neck, and the two arms under the leaf
      const c=at3(i,s,1,-.05),H=T0+top(i),z=leaf(i);tube(c,V3(s*(u(i,1)-.1),foot(i)-LEAN*top(i)-.01,H+.09),.034,4);
      const A=z(-.26),Bq=z(.33),un2=s*(u(i,1)-.12);for(const w of low?[0]:[-.013,.013])face([V3(un2+w,A[0]-.1,A[1]-.13),V3(un2+w,A[0]+.16,A[1]-.13),V3(un2+w,Bq[0],Bq[1]-.03),V3(un2+w,Bq[0],Bq[1]-.012),V3(un2+w,A[0]-.1,A[1]-.012)],low?dU(s):dU(Math.sign(w)),.8);if(low)face([V3(un2,A[0]-.1,A[1]-.13),V3(un2,Bq[0],Bq[1]-.03),V3(un2,A[0]-.1,A[1]-.012)],dU(-s),.8)}
    // a cross bar between each pair of heads
    for(let i=0;i<N;i++){pl(RIB);const v=foot(i)-LEAN*top(i),q=u(i,1)-.1;tube(V3(-q,v,T0+top(i)+.05),V3(q,v,T0+top(i)+.05),.026,4)}
    // where a leaf lies: q metres towards the door from its rib's head -> [v, height]
    function leaf(i){return q=>[.356+.624*i+q,T0+1.308+.162*i+q*.156]}
    for(let i=0;i<N;i++){const z=leaf(i),a=-.395,b=.395,hw=.886,m=low?3:7,o=[],r=.42;// outline with broad round ends
      for(const[cu,cv,a0]of[[hw-r,.03,0],[-hw+r,.03,90],[-hw+r,-.03,180],[hw-r,-.03,270]])for(let k=0;k<=m;k++){const t=(a0+90*k/m)*PI/180;o.push([cu+cos(t)*r,cv+sin(t)*(b-.03)])}
      const at=(p,dz)=>{const w=z(p[1]);return V3(p[0],w[0],w[1]+dz)};bake(()=>{pl(TOP.map(c=>c*(.95+.1*R())));B.emis=0;face(o.map(p=>at(p,.012)),[-UF[0]*.16,-UF[1]*.16,1])});pl(UND);B.emis=10;face(o.map(p=>at(p,-.012)),[UF[0]*.16,UF[1]*.16,-1],.9);B.emis=0;
      pl([150,186,174]);for(let k=0;k<o.length;k++){const p=o[k],q=o[(k+1)%o.length],n=[(q[1]-p[1]),-(q[0]-p[0])];face([at(p,-.012),at(q,-.012),at(q,.012),at(p,.012)],[UR[0]*n[0]+UF[0]*n[1],UR[1]*n[0]+UF[1]*n[1]])}
      if(!low){pl(STEEL);for(const[x,y]of[[-.62,-.25],[.62,-.25],[-.62,.28],[.62,.28],[0,-.25],[0,.28]]){const c=at([x,y],.016);face([0,1,2,3,4,5].map(k=>[c[0]+cos(k*PI/3)*.022,c[1]+sin(k*PI/3)*.022,c[2]]),[0,0,1])}}}
    // glass between the ribs: one bent sheet a bay, painted green round its edge, its far corners round
    for(let i=0;i<N-1;i++)for(const s of[-1,1]){const j0=.075,j1=.97,t0=.015,t1=.965,H=mix(top(i),top(i+1),.5),rr=.27,rt=Math.min(.5,H*.33),fw=.16,ew=.05,tb=.075,ts=low?[0,.06,.2,.5,.78,.92,1]:[0,.025,.06,.11,.18,.4,.62,.74,.82,.88,.93,.97,1];
      const edge=t=>{const r=t<.5?rr:rt,y=Math.min(t,1-t)*(t1-t0)*H,b=y<r?r-Math.sqrt(Math.max(0,r*r-(r-y)**2)):0;return j0+b*(t<.5?.9:.72)/.6},inner=t=>{const y=Math.min(t,1-t)*(t1-t0)*H-tb;if(y<=0)return null;const r=.2,b=y<r?r-Math.sqrt(Math.max(0,r*r-(r-y)**2)):0;return j0+(fw+b*.9)/.6};
      const p=(a,t)=>at3(i+a,s,mix(t0,t1,t),-.012);for(let k=0;k<ts.length-1;k++){const a=ts[k],b=ts[k+1],n=NR(s)(mix(t0,t1,(a+b)/2)),ea=edge(a),eb=edge(b),ia=inner(a),ib=inner(b),R1=j1-ew/.6,F=(q,ao=1)=>{face(q,n,ao);face(q,n.map(v=>-v),ao*.62)};pl(FRIT);
        if(ia==null||ib==null){F([p(ea,a),p(j1,a),p(j1,b),p(eb,b)]);continue}
        F([p(ea,a),p(ia,a),p(ib,b),p(eb,b)]);F([p(R1,a),p(j1,a),p(j1,b),p(R1,b)]);
        clearGlass(()=>{pl(GLASS,13);face([p(ia,a),p(R1,a),p(R1,b),p(ib,b)],n)})}}
    // the door end: a green fin on each side, upright in front and rounded off above, edged in dark steel, with a framed poster
    for(const s of[-1,1]){const i=N-1,n=dU(s),vF=L-.1,k=low?4:9,q=[];const f0=foot(i);// the front edge stands upright; above, a quarter of an oval runs back to the rib
      const hs=1.33,ht=1.78,vt=f0-LEAN*ht+.03;for(let j=0;j<=k;j++){const t=j/k*PI/2;q.push([mix(vt,vF,cos(t)),hs+(ht-hs)*sin(t)])}
      const uh=h=>s*(u(i,clamp(h/top(i),0,1))-.012),pt=(v,h,o=0)=>V3(uh(h)+s*o,v,T0+h),base=[[f0+.03,0],[vF,0]],out=[...base,...q];const cols=[[base[0],base[1],q[0],[f0-LEAN*hs+.03,hs]],...q.slice(1).map((c,j)=>[[f0-LEAN*q[j][1]+.03,q[j][1]],q[j],c,[f0-LEAN*c[1]+.03,c[1]]])];
      for(const c of cols){pl(FIN);face(c.map(c=>pt(...c)),n);pl([40,54,50]);face(c.map(c=>pt(...c,-.02)),n.map(v=>-v),.8)}
      pl(RIB);for(let j=1;j<out.length-1;j++){const a=out[j],b=out[j+1],t=[b[0]-a[0],b[1]-a[1]],l=hyp(...t)||1,m=[t[1]/l,-t[0]/l],w=.05,I=c=>[c[0]-m[0]*w,c[1]-m[1]*w];if(l<.01)continue;
        face([pt(...a,.014),pt(...b,.014),pt(...I(b),.014),pt(...I(a),.014)],n);face([pt(...a,-.06),pt(...b,-.06),pt(...I(b),-.06),pt(...I(a),-.06)],n.map(v=>-v));face([pt(...a,.014),pt(...b,.014),pt(...b,-.06),pt(...a,-.06)],[UF[0]*m[0],UF[1]*m[0],m[1]])}
      // poster
      const ph=.93,pv=4.24,F=s>0?fr(P(uh(ph+.25)+s*.0,pv-.17).map((c,k)=>c+UR[k]*s*.012),P(uh(ph+.25),pv+.17).map((c,k)=>c+UR[k]*s*.012)):fr(P(uh(ph+.25),pv+.17).map((c,k)=>c+UR[k]*s*.012),P(uh(ph+.25),pv-.17).map((c,k)=>c+UR[k]*s*.012));
      pl(INK);B.box(F,0,F.L,T0+ph,T0+ph+.43,-.03,.03,'flrtb');pl([150,42,88]);B.panel(F,.03,F.L-.03,T0+ph+.03,T0+ph+.4,.034);if(!low){pl([226,214,206]);B.panel(F,.12,F.L-.05,T0+ph+.09,T0+ph+.27,.037);words(F,'CABARET',F.L/2,T0+ph+.335,.06,.04,[240,220,226],'deco',.26)}}
    // a slender rail along both sides
    for(const s of[-1,1]){pl([70,74,76]);const p=(i,o)=>at3(i,s,(.74+.017*i)/top(i),o);tube(p(0,.055),p(N-1,.055),.014,low?3:5);if(!low)for(let i=0;i<N;i++)tube(p(i,0),p(i,.055),.01,3)}
    // the low end: a black ventilation box behind a pierced screen, and the sign of bulbs standing on it
    {const c=P(0,.34);pl([33,35,39]);bx(...c,HD+180,1.1,.46,T0,T0+.97);const F=fr(P(-.55,.1),P(.55,.1));pl([48,50,55]);for(const[y0,y1]of[[.03,.47],[.5,.94]]){B.box(F,.02,1.08,T0+y0,T0+y1,0,.022,'flrtb');if(!low){pl([9,10,11]);for(let r=0;r<7;r++)for(let k=0;k<15;k++){const x=.07+k*.068+(r%2)*.034,y=T0+y0+.06+r*.054;B.q(F,[x-.021,y,.024],[x,y-.021,.024],[x+.021,y,.024],[x,y+.021,.024],[0,0,1])}pl([48,50,55])}else{pl([24,25,28]);B.panel(F,.06,1.04,T0+y0+.05,T0+y1-.05,.024);pl([48,50,55])}}
      const G=fr(P(-.5,.2),P(.5,.2));B.emis=70;words(G,'BAR',G.L/2,T0+1.1,.3,0,[236,224,190],'sans',.7);B.emis=0;B.flag=0}
    post(P(-X,0),P(-X,L));post(P(X,0),P(X,L));post(P(-X,0),P(X,0));post(P(-HW,L-.3),P(HW,L-.3));
    // a few warm bulbs under the glass and the light at the door
    if(!low){pl([255,206,140],6);B.emis=150;for(const i of[2,4,6]){const z=T0+top(i)-.05,c=P(0,foot(i)-LEAN*top(i));B.lathe(c[0],c[1],[[0,z-.045],[.03,z-.03],[.042,z],[.03,z+.03],[0,z+.045]],8)}B.emis=0;B.flag=0}ctx.glow?.push([...P(0,3.2),T0+1.5,.5]);
  }
  // ---------------------------------------------------------------- ground
  function street(){B.flag=22;
    const seat=(s,d)=>{const p=at(s,d);B.sel(Math.floor(p[0]/160)*160+80,Math.floor(p[1]/160)*160+80,'marks')};
    // a piece of ground between corner points given as [s,d]; the pattern runs along the street
    const pv=(q,up,m,c,turn=1,kx=1,ky=1)=>{const n=q.length;B.m=m;B.c=c;seat(...q[0]);const id=q.map(([s,d,z],i)=>{const[x,y]=at(s,d);return B.v(x,y,raw(x,y)+(z??up),0,0,1,(turn?d+20:s)*kx,(turn?s:d+20)*ky,0,0,1)});for(let i=1;i<n-1;i++)B.tri(id[0],id[i],id[i+1])};
    const run=(a,b,step,f)=>{const n=Math.max(1,Math.round((b-a)/step));for(let i=0;i<n;i++)f(a+(b-a)*i/n,a+(b-a)*(i+1)/n)};
    const TAR=[92,91,90];
    // tarmac from Aldwych, rising from the carriageway over the first metre; then blocks laid in courses across the way
    pv([[S0,EL(S0)],[S0,0],[S0,ER(S0)],[2.1,1.2,-.1],[1.9,0,-.1],[1.7,-1.5,-.1]],.0105,MAT.ASPHALT,[97,96,95]);
    run(S0,S1,1.3,(a,b)=>{pv([[a,EL(a)],[b,EL(b)],[b,0],[a,0]],.009,MAT.ASPHALT,TAR);pv([[a,0],[b,0],[b,ER(b)],[a,ER(a)]],.009,MAT.ASPHALT,TAR)});
    run(S1+.3,S2,1.2,(a,b)=>{pv([[a,EL(a)],[b,EL(b)],[b,0],[a,0]],.009,MAT.FLAGS,BLK,1,2.5,3);pv([[a,0],[b,0],[b,ER(b)],[a,ER(a)]],.009,MAT.FLAGS,BLK,1,2.5,3)});
    pv([[S2,EL(S2)],[62.3,EL(62.3)],[64.3,EL(64.3)],[XE(-3.9),-3.9],[XE(-1.9),-1.9],[XE(0),0],[S2,0]],.009,MAT.FLAGS,BLK,1,2.5,3);pv([[S2,0],[XE(0),0],[XE(ER(62.8)),ER(62.8)],[S2,ER(S2)]],.009,MAT.FLAGS,BLK,1,2.5,3);
    // down to Exeter Street
    for(const[a,b]of[[-3.9,-1.9],[-1.9,0],[0,1.9]])pv([[XE(a),a],[XE(b),b],[XE(b)+.7,b+.3,-.1],[XE(a)+.7,a+.3,-.1]],.0105,MAT.ASPHALT,[97,96,95]);
    // granite: the bands beside the track, the sill between tarmac and blocks, the thin band on the theatre's side
    const band=(f,w,a,b,c=BAND,st=1.2)=>run(a,b,st,(s,t)=>pv([[s,f(s)],[t,f(t)],[t,f(t)+w],[s,f(s)+w]],.0105,MAT.GRANITE,c,0));
    band(ER,.36,S0,62.6);band(EL,-.33,2.7,66.2);band(E2,.2,18.6,58,[140,139,136]);pv([[S1,EL(S1)-.3],[S1+.3,EL(S1)-.3],[S1+.3,0],[S1,0]],.0107,MAT.GRANITE,BAND,1);pv([[S1,0],[S1+.3,0],[S1+.3,ER(S1)+.3],[S1,ER(S1)+.3]],.0107,MAT.GRANITE,BAND,1);pv([[18.4,-4.45],[18.65,-4.45],[18.65,-2.35],[18.4,-2.35]],.0104,MAT.GRANITE,BAND,1);
    pv([[17.95,2.4],[18.5,2.4],[18.5,5.2],[17.95,5.2]],.0104,MAT.DIMPLE,[134,131,126],1);// the ribbed slabs where the shared pavement begins
    // the strip of pavement left when the hotel goes back to its line
    if(M.old){B.flag=1;const P0=M.old,n=P0.length,w=[BACK[0]/100,BACK[1]/100];for(let i=0;i<n;i++){const a=P0[i],b=P0[(i+1)%n],e=[b[0]-a[0],b[1]-a[1]],l=hyp(...e);if((e[1]*w[0]-e[0]*w[1])/l>-.02)continue;const m=Math.ceil(l/4);for(let k=0;k<m;k++){const q=t=>[a[0]+e[0]*t,a[1]+e[1]*t],A=q(k/m),C=q((k+1)/m),H=[raw(...A),raw(...C)];B.sel(Math.floor(A[0]/160)*160+80,Math.floor(A[1]/160)*160+80,'marks');B.m=MAT.YORK;B.c=[143,136,126];const id=[[A,0,H[0]],[C,0,H[1]],[C,1.15,H[1]],[A,1.15,H[0]]].map(([p,f,h])=>B.v(p[0]+w[0]*f,p[1]+w[1]*f,h,0,0,1,p[0]+w[0]*f,p[1]+w[1]*f,0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}}}
    // ---- paint
    B.flag=1;B.m=MAT.PLAIN;B.c=PAINT;
    const ln=(a,b,w,up=.02,c=PAINT)=>{const l=hyp(b[0]-a[0],b[1]-a[1]);if(l<.01)return;const x=(b[0]-a[0])/l,y=(b[1]-a[1])/l;B.c=c;B.sel(Math.floor(a[0]/160)*160+80,Math.floor(a[1]/160)*160+80,'marks');const id=[[a,1],[b,1],[b,-1],[a,-1]].map(([p,k])=>{const X=p[0]-y*w/2*k,Y=p[1]+x*w/2*k;return B.v(X,Y,raw(X,Y)+up,0,0,1,X,Y,0,0,1)});B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};
    const way=(q,w,up,c)=>{for(let i=0;i<q.length-1;i++)ln(at(...q[i]),at(...q[i+1]),w,up,c)};
    {const C=[...Array(11).keys()].map(k=>at(32.64+.31*sin(k*PI/5),.97+.12*cos(k*PI/5)));for(let i=0;i<10;i++)ln(C[i],C[i+1],.07)}
    for(const[t,c]of M.mk){const p=un(c),w=t===17?.1:.07;for(let i=0;i<p.length-1;i++)ln(p[i],p[i+1],w)}
    // the little bicycles that go with the route's number, as large as the letters
    for(const[x,y,a]of M.bike||[]){const h=a*PI/180,f=[sin(h),cos(h)],r=[f[1],-f[0]],q=(u,v)=>[x+r[0]*u*.52+f[0]*(v+.3)*1.05,y+r[1]*u*.52+f[1]*(v+.3)*1.05],n=low?7:12;for(const u of[-.42,.42])for(let i=0;i<n;i++)ln(...[i,i+1].map(k=>q(u+.27*cos(k/n*2*PI),-.52+.27*sin(k/n*2*PI))),.045);for(const[a,b,c,d]of[[-.42,-.52,-.16,-.02],[-.16,-.02,.26,-.02],[.26,-.02,-.02,-.5],[-.02,-.5,-.16,-.02],[-.02,-.5,-.42,-.52],[.42,-.52,.24,.16],[.24,.16,.4,.2],[-.16,-.02,-.2,.12],[-.32,.12,-.08,.12]])ln(q(a,b),q(c,d),.05)}
    for(const[a,b,d]of[[47.9,48.4,.18],[48.7,49.5,.1],[50.4,51.4,-.04],[52.3,53.3,-.16],[54.1,55,-.22],[56,56.9,-.27],[58.1,59,-.25],[60,60.9,-.22],[61.8,62.5,-.36],[63.3,63.9,-.62]])way([[a,d],[b,d-.03]],.11);
    way([[9.35,-.08],[15.65,-.06]],.15);way([[9.45,-.1],[9.45,1.72]],.2);way([[9.08,.05],[9.08,1.1]],.13);way([[3.1,.15],[2.95,-1.72]],.25);
    // double yellow lines round the corner, across the mouth of the track, and across the end at Exeter Street
    const YL=[204,172,92];for(const o of[0,.16]){way([[1.3-o,1.9],[1.65-o,1.62-o],[2.1-o,1.45-o]],.075,-.094,YL);way([[2.05-o,1.42],[1.9-o*.8,0],[1.62-o*.7,-1.6],[2.95-o,-2.1-o*.3]].slice(0,3),.075,-.09,YL)}
    for(const o of[.78,.94])way([[XE(-3.9)+o,-3.9],[XE(-1.9)+o,-1.9],[XE(0)+o,0],[XE(2.2)+o,2.2],[XE(3.2)+o,3.2]],.07,-.092,YL);
    // iron covers
    const iron=(s,d,l,w,c=[74,70,66])=>{B.m=MAT.METAL;B.c=c;const q=[[s-l/2,d-w/2],[s+l/2,d-w/2],[s+l/2,d+w/2],[s-l/2,d+w/2]].map(k=>at(...k));B.sel(Math.floor(q[0][0]/160)*160+80,Math.floor(q[0][1]/160)*160+80,'marks');const id=q.map(([x,y])=>B.v(x,y,raw(x,y)+.017,0,0,1,x,y,0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};
    iron(19.6,2.0,.72,.62);iron(19.6,1.12,.7,.58);iron(28.1,2.72,1.2,.72);iron(19.3,-2.72,1.6,.6);iron(23.7,-2.95,1.1,.62);iron(25.5,1.7,1.3,.66);iron(62.6,-3.1,.58,.58);iron(45.9,.45,1.05,.62,[62,64,66]);iron(44.8,-3.1,.55,.4);iron(55.1,-4.65,1.8,.7);B.flag=0}
  // ---------------------------------------------------------------- what stands there
  function furniture(){const I=ctx.inst,hd=s=>{const t=dir(s);return Math.atan2(t[0],t[1])*180/PI},put=(k,s,d,h,...r)=>{const p=at(s,d);(I[k]||=[]).push([...p,h,...r]);return p},off=(k,f)=>{if(I?.[k])I[k]=I[k].filter(p=>!f(p))};
    const planters=[[30.7,3.4,1.06],[35,3.5,1.06],[38.95,3.95,1.06]].map(([s,d,r])=>[...at(s,d),r,s]).concat([[203.6,226.4,1.06,57]]);
    const taken=p=>{const[u,v]=UV(p[0],p[1]),[s,d]=sd(p[0],p[1]);return Math.abs(u)<2.2&&v>-.5&&v<L+1.5||s>3&&s<65&&d>-2.6&&d<2.6||s>40&&s<61&&d>0&&d<5.5||planters.some(q=>hyp(q[0]-p[0],q[1]-p[1])<2)};
    for(const k of['person','pigeon','bench','post','phone','planter','car','cab','bus'])off(k,taken);off('bike',p=>{const[s,d]=sd(p[0],p[1]);return s>12&&s<30&&d>-3&&d<9});
    for(const[s,d]of[[4.3,-.1],[16.6,0],[59.95,1.9],[60.15,-.06],[60.4,-3.6],[60.5,-4.75]])put('bollard',s,d,hd(s),1,1);
    put('signal',3.4,2.75,hd(3)+180,1);put('signal',3.5,-3.05,hd(3)+180,1);
    put('lamp',26.95,2.72,0,1);
    // bicycles left at the sign and along the hotel's wall: the models are dealt out by place, so a place is chosen that gives the colour seen there
    const kind=p=>Math.abs(Math.round(p[0]*7.3+p[1]*3.1))%4,bike=(s,d,h,k)=>{const r=q=>q.map(v=>Math.round(v*10)/10);let p=r(at(s,d));for(let j=0;j<40&&k!=null&&kind(p)!==k;j++)p=r(at(s+j*.04,d+(j%3-1)*.05));(I.bike||=[]).push([...p,h,1])};
    bike(15.6,2.35,hd(15)+12,0);bike(15.0,3.05,hd(15)+186,2);for(const[s,k]of[[17.6,0],[18.5,2],[19.3,1],[20.1,0],[24.2,1],[25,1]])bike(s,s<22?5.5:5.35,hd(s)+62,k);
    // the hire dock: navy posts on pale feet, a red bicycle behind nearly every one
    const dk=tab([[41,2.98],[46,3],[49,2.85],[53,2.65],[58,2.4]]),nd=23;for(let i=0;i<nd;i++){const s=41.2+i*.748,d=dk(s),h=hd(s)+270,[x,y]=at(s,d),z=raw(x,y);B.sel(x,y,'hi');const a=h*PI/180,f=[sin(a),cos(a)],r=[f[1],-f[0]],q=(u,v,w)=>[x+r[0]*u+f[0]*v,y+r[1]*u+f[1]*v,z+w],w=.115;
      pl([150,148,143]);bx(...at(s,d+.12),h,.27,.62,z-.05,z+.07,'kt');pl(NAVY);for(const e of[-1,1])face([q(e*w,.2,.06),q(e*w,-.16,.06),q(e*w,-.12,.72),q(e*w,0,.9),q(e*w,.13,.9)],[r[0]*e,r[1]*e]);face([q(-w,.2,.06),q(w,.2,.06),q(w,.13,.9),q(-w,.13,.9)],f);face([q(-w,.13,.9),q(w,.13,.9),q(w,0,.9),q(-w,0,.9)],[0,0,1]);face([q(-w,0,.9),q(w,0,.9),q(w,-.12,.72),q(-w,-.12,.72)],[-f[0],-f[1],.8]);if(!low)face([q(-w,-.16,.06),q(w,-.16,.06),q(w,-.12,.72),q(-w,-.12,.72)],[-f[0],-f[1]]);
      if(![3,14].includes(i))put('hire',s,d+.78,h+(R()-.5)*7,1);if(i%3===1)ctx.colliders.push([...at(s,d+.5),1.05])}
    bike(58.6,3.2,hd(58.6)+255,1);
    // its totem: red and white roundels above, maps and buttons below
    {const[x,y]=[198,223.35],h=-15.7,z=raw(x,y);B.sel(x,y,'hero');pl([150,148,143]);bx(x,y,h,.56,1.1,z-.05,z+.06);pl([22,26,36]);bx(x,y,h,.5,1.02,z+.06,z+1.78);pl([196,36,34]);bx(x,y,h,.51,1.03,z+1.78,z+1.95);pl([232,232,228]);bx(x,y,h,.51,1.03,z+1.95,z+2.44);
      B.sel(x,y,'hi');for(const[w,dd,e]of[[.5,.52,0],[.5,.52,180],[1.02,.26,90],[1.02,.26,270]]){const a=(h+e)*PI/180,n=[sin(a),cos(a)],t=[-n[1],n[0]],m=[x+n[0]*dd,y+n[1]*dd],F=fr([m[0]-t[0]*w/2,m[1]-t[1]*w/2],[m[0]+t[0]*w/2,m[1]+t[1]*w/2]);if((F.nx*n[0]+F.ny*n[1])<0)continue;const c=F.L/2;
        pl([200,32,36]);T.arc(F,c,z+2.2,[[.115,.002],[.115,.008],[.165,.008],[.165,.002]],low?10:20,0,2*PI);B.box(F,c-.19,c+.19,z+2.17,z+2.23,0,.012,'f');if(low)continue;words(F,'CYCLES',c,z+2.2,.055,.014,[240,240,240],'sans',.3);words(F,'Wellington Street',c,z+1.865,.075,.004,[240,232,230],'sans',w*.86);
        if(e===90||e===270){for(const[k,q]of[[1.5,[44,84,164]],[1.29,[40,150,86]],[1.08,[214,98,40]]]){pl(q);B.panel(F,.2,F.L-.2,z+k,z+k+.17,.004)}pl([196,206,214]);B.panel(F,.34,F.L-.3,z+.68,z+.84,.004)}else{pl([158,178,170]);B.panel(F,.05,F.L-.05,z+.95,z+1.68,.004);pl([70,96,128]);B.panel(F,.12,F.L-.1,z+1.1,z+1.36,.006);pl([222,222,214]);B.panel(F,.1,F.L-.16,z+.5,z+.8,.004)}}
      ctx.colliders.push([x,y,.6])}
    // round planters: a black drum, curved seats of rusted steel at its two ends, shrubs above and ivy spilling towards the track
    const leaves=(x,y,h,rx,rh,n,c,wild=1,sq=null)=>{for(let k=0;k<n;k++){const t=R()*2*PI,f=Math.sqrt(R()),z=Math.pow(R(),.8),q=rx*(.66+.34*f)*(1-.45*z*z)*(.9+.3*sin(t*3+x)*wild),p=[x+cos(t)*q,y+sin(t)*q,h+rh*z*(.82+.3*sin(t*2+y)*wild)],w=(low?.08:.042)+.034*R(),e=R()*2*PI,s=.55+.5*z+.25*R(),l=(low?.12:.075)+.05*R(),A=[cos(e)*l,sin(e)*l,(R()-.35)*l*1.3],C=[-sin(e)*w,cos(e)*w,(R()-.5)*w];pl(c[(k%c.length+(cos(t)>.3||cos(t)<-.55?4:0))%c.length].map(v=>v*s));face([[p[0]-A[0],p[1]-A[1],p[2]-A[2]],[p[0]+C[0],p[1]+C[1],p[2]+C[2]],[p[0]+A[0],p[1]+A[1],p[2]+A[2]],[p[0]-C[0],p[1]-C[1],p[2]-C[2]]],[cos(t)*.6,sin(t)*.6,.7],.6+.4*z)}};
    const heart=(x,y,h,r,rh,c)=>{const m=low?6:9,Q=[[.86,0],[.95,.45],[.6,.9]].map(([k,z])=>[...Array(m).keys()].map(i=>{const t=i*2*PI/m,f=k*(.85+.25*R());return[x+cos(t)*r*f,y+sin(t)*r*f,h+rh*z*(.85+.25*R())]}));const tp=[x,y,h+rh*.97];for(let i=0;i<m;i++){const e=(i+1)%m,t=(i+.5)*2*PI/m,N=[cos(t),sin(t),.35];for(let k=0;k<2;k++){pl(c.map(v=>v*(.5+.2*R())));face([Q[k][i],Q[k][e],Q[k+1][i]],N,.7);face([Q[k][e],Q[k+1][e],Q[k+1][i]],N,.75)}pl(c.map(v=>v*.6));face([Q[2][i],Q[2][e],tp],[cos(t)*.4,sin(t)*.4,1],.85)}};
    const GR=[[84,106,48],[112,128,56],[62,86,44],[98,116,58],[134,144,112],[120,132,100],[88,104,74]],DR=[[70,88,52],[104,92,62],[62,84,48],[120,104,74]];
    planters.forEach(([x,y,r,s],i)=>{const z=raw(x,y),t=dir(s),a0=Math.atan2(t[1],t[0]),dr=r*.64,n=low?12:26;B.sel(x,y,'hero');pl([26,27,28]);B.lathe(x,y,[[dr-.06,z-.05],[dr-.06,z+.06],[dr,z+.07],[dr,z+.72],[dr+.015,z+.74],[dr+.015,z+.78],[dr-.05,z+.78],[dr-.05,z+.68]],n);pl([56,46,38]);face([...Array(10).keys()].map(k=>[x+cos(k*PI/5)*(dr-.04),y+sin(k*PI/5)*(dr-.04),z+.69]),[0,0,1],.8);
      for(const e of i===3?[1]:[0,1]){const m=low?4:9,A=a0+e*PI,sp=50*PI/180,P2=(k,rr,h)=>{const q=A-sp+2*sp*k/m;return[x+cos(q)*rr,y+sin(q)*rr,z+h]};pl(CORTEN);for(let k=0;k<m;k++){const q=A-sp+2*sp*(k+.5)/m,n=[cos(q),sin(q)];face([P2(k,dr+.03,.47),P2(k+1,dr+.03,.47),P2(k+1,r,.47),P2(k,r,.47)],[0,0,1]);face([P2(k,r,.33),P2(k+1,r,.33),P2(k+1,r,.47),P2(k,r,.47)],n,.85);face([P2(k,r,.33),P2(k+1,r,.33),P2(k+1,dr+.3,.33),P2(k,dr+.3,.33)],[0,0,-1],.5)}for(const k of[0,m])face([P2(k,dr+.03,.33),P2(k,r,.33),P2(k,r,.47),P2(k,dr+.03,.47)],[cos(A+(k?sp:-sp)+(k?1:-1)*PI/2),sin(A+(k?sp:-sp)+(k?1:-1)*PI/2)],.9);pl([24,24,25]);for(const k of[1,m-1]){const p=P2(k,r-.22,0);bx(p[0],p[1],0,.06,.06,z-.02,z+.34,'k')}}
      B.sel(x,y,'hi');const c=i===2?DR:GR;heart(x,y,z+.56,dr*1.14,.86,[62,80,46]);leaves(x,y,z+.6,dr*1.5,1.1,low?60:i===3?560:980,c);
      // ivy down the side towards the track
      if(i<3){const q=Math.atan2(t[0],-t[1]);const ix=x+cos(q)*dr*.95,iy=y+sin(q)*dr*.95;heart(ix,iy,z-.02,.44,.72,[48,70,38]);leaves(ix,iy,z,.66,.95,low?24:330,[[54,80,42],[70,96,52],[44,68,36]],.4)}
      ctx.colliders.push([x,y,r])});
    // black boxes of shrubs at the feet of the Lyceum's columns
    for(const[s,d]of[[30.7,-5],[33.2,-5],[35.9,-5.05],[39.3,-5.05]]){const[x,y]=at(s,d),h=hd(s),z=raw(x,y);B.sel(x,y,'hero');pl([24,25,26]);bx(x,y,h,.9,1.5,z-.05,z+.62,'k');pl([30,31,32]);bx(x,y,h,.96,1.56,z+.56,z+.66,'ktb');pl([52,44,36]);bx(x,y,h,.84,1.44,z+.6,z+.665,'t');B.sel(x,y,'hi');for(const o of low?[0]:[-.38,.36]){const t=dir(s);heart(x+t[0]*o,y+t[1]*o,z+.6,low?.62:.42,.62,[58,72,46]);leaves(x+t[0]*o,y+t[1]*o,z+.64,.56,.78,low?30:170,o>0?DR:GR,.5)}ctx.colliders.push([x,y,.75])}
    // square litter and recycling bins
    for(const[s,d]of[[23.95,2.35],[37.2,2.62]]){const[x,y]=at(s,d),h=hd(s),z=raw(x,y);B.sel(x,y,'hi');pl(INK);bx(x,y,h,.52,.78,z-.04,z+1.02,'k');bx(x,y,h,.56,.82,z+.06,z+.1,'kt');pl([150,118,62]);bx(x,y,h,.535,.795,z+.14,z+.16,'k');bx(x,y,h,.535,.795,z+.94,z+.96,'k');pl(INK);bx(x,y,h,.56,.84,z+1.02,z+1.07);bx(x,y,h,.4,.7,z+1.07,z+1.2);pl([96,190,40]);bx(x,y,h,.41,.3,z+1.09,z+1.17,'k');const a=(h+90)*PI/180,n=[sin(a),cos(a)];for(const g of[1,-1])for(const[k,c]of[[.78,[36,132,128]],[.66,[46,120,182]],[.54,[196,70,48]],[.42,[50,70,140]]]){pl(c);const m=[x+n[0]*g*.263,y+n[1]*g*.263],q=[n[1]*.13,-n[0]*.13];face([[m[0]-q[0],m[1]-q[1],z+k],[m[0]+q[0],m[1]+q[1],z+k],[m[0]+q[0],m[1]+q[1],z+k+.1],[m[0]-q[0],m[1]-q[1],z+k+.1]],[n[0]*g,n[1]*g])}ctx.colliders.push([x,y,.45])}
    const pole=(s,d,H,r=.045,c=INK)=>{const[x,y]=at(s,d),z=raw(x,y);B.sel(x,y,'hi');pl(c);B.lathe(x,y,[[r*1.7,z-.04],[r*1.7,z+.3],[r,z+.34],[r,z+H],[0,z+H+.02]],low?6:10);ctx.colliders.push([x,y,.15]);return[x,y,z]};
    // flat plate on a pole, seen from both sides
    const plate=(x,y,h,w,y0,y1,f,b)=>{for(const[g,c]of[[0,f],[180,b]]){const a=(h+g)*PI/180,n=[sin(a),cos(a)],t=[-n[1],n[0]],m=[x+n[0]*.06*(g?-.6:1),y+n[1]*.06*(g?-.6:1)],F=fr([m[0]-t[0]*w/2,m[1]-t[1]*w/2],[m[0]+t[0]*w/2,m[1]+t[1]*w/2]);c(F,F.L/2,y0,y1)}},board=c=>(F,m,a,b)=>{pl(c);B.panel(F,0,F.L,a,b)};
    // the cycleway plan at the end of the track
    {const[x,y,z]=pole(15.15,2.7,3.34,.05),h=hd(15.15)+14;plate(x,y,h,.66,z+2.36,z+3.3,(F,m,a,b)=>{const k=a+(b-a)*.64;pl([236,236,232]);B.panel(F,0,F.L,a,b);pl([88,170,52]);B.panel(F,.02,F.L-.02,k,b-.02,.004);pl([30,78,168]);B.panel(F,.02,F.L-.02,a+.02,k,.004);pl([232,236,240]);for(const q of[[.16,.2,.07,.34],[.16,.46,.3,.34],[.42,.46,.3,.56]])B.panel(F,q[0],q[1],a+q[2],a+q[3],.008);B.panel(F,.06,.58,a+.2,a+.23,.007);pl(INK);B.panel(F,m-.12,m+.12,k+.1,k+.13,.008);for(const e of[-.1,.1])B.lathe;for(const e of[-.1,.1])T.arc(F,m+e,k+.13,[[.045,.002],[.045,.008],[.065,.008],[.065,.002]],low?6:10,0,2*PI);B.panel(F,m-.03,m+.02,k+.15,k+.29,.008)},board([120,124,126]))}
    // the box a rider or walker presses, and the traffic signal's yellow
    {const[x,y,z]=pole(12.95,2.5,.95,.05),h=hd(13)+180;B.sel(x,y,'hi');pl(INK);bx(x,y,h,.15,.13,z+.93,z+1.2);pl([216,170,40]);bx(x,y,h,.155,.09,z+1.19,z+1.215);const a=(h+48)*PI/180;void a;const n=[sin((h)*PI/180),cos(h*PI/180)],q=[-n[1]*.06,n[0]*.06],m=[x-n[0]*.078,y-n[1]*.078];pl([255,150,60],6);B.emis=120;face([[m[0]-q[0],m[1]-q[1],z+1.0],[m[0]+q[0],m[1]+q[1],z+1.0],[m[0]+q[0],m[1]+q[1],z+1.05],[m[0]-q[0],m[1]-q[1],z+1.05]],[-n[0],-n[1]]);B.emis=0;B.flag=0}
    // warning triangle and the blue roundel of a shared way on two lamp posts
    for(const[s,d,g]of[[26.95,2.72,180],[60.32,-6.48,180]]){const[x,y]=at(s,d),z=raw(x,y),h=hd(s)+g;B.sel(x,y,'hi');const disc=(F,m,a,b)=>{pl([236,238,240]);T.disc(F,m,(a+b)/2,.3,.0,low?12:24);pl([28,84,172]);T.disc(F,m,(a+b)/2,.275,.005,low?12:24);pl([236,238,240]);for(const e of[-.09,.09])T.arc(F,m+e,(a+b)/2+.06,[[.04,.006],[.04,.012],[.058,.012],[.058,.006]],8,0,2*PI);B.panel(F,m-.02,m+.03,(a+b)/2-.19,(a+b)/2-.03,.01);B.panel(F,m-.1,m+.1,(a+b)/2+.07,(a+b)/2+.09,.01)};
      plate(x,y,h,.6,z+2.35,z+2.95,disc,disc);plate(x,y,h,.68,z+3.0,z+3.6,(F,m,a,b)=>{const t=(k,c,e)=>{pl(c);const o=(1-k)*.2;B.q(F,[m-.34*k,a+o*.9,e],[m+.34*k,a+o*.9,e],[m,b-o*1.9,e],[m,b-o*1.9,e],[0,0,1])};t(1,[190,30,34],0);t(.72,[238,238,234],.005);pl(INK);for(const e of[-.06,.05])B.panel(F,m+e-.02,m+e+.03,a+.1,a+.3,.009)},(F,m,a,b)=>{pl([62,64,66]);B.q(F,[m-.34,a,0],[m+.34,a,0],[m,b,0],[m,b,0],[0,0,1])})}
    // the black map post
    {const[x,y]=at(18.0,-2.95),h=hd(18)+14,z=raw(x,y);B.sel(x,y,'hi');pl([22,24,27]);bx(x,y,h,.62,.16,z-.05,z+2.2);pl([232,186,42]);bx(x,y,h,.625,.165,z+2.08,z+2.2);for(const g of[0,180]){const a=(h+g)*PI/180,n=[sin(a),cos(a)],q=[-n[1],n[0]],m=[x+n[0]*.084,y+n[1]*.084],F=fr([m[0]-q[0]*.31,m[1]-q[1]*.31],[m[0]+q[0]*.31,m[1]+q[1]*.31]);pl([160,186,190]);B.panel(F,.05,.57,z+.7,z+1.42,.002);pl([206,206,190]);B.panel(F,.14,.5,z+.84,z+1.2,.004);if(!low){words(F,'Aldwych',.31,z+1.94,.09,.003,[236,236,232],'sans',.5);pl([70,110,150]);B.panel(F,.05,.57,z+1.5,z+1.8,.002)}}ctx.colliders.push([x,y,.36])}
    // ---- round the pavilion
    const g=(u,v)=>raw(...P(u,v)),box=(u,v,w,d,h,c=INK,t=0)=>{const p=P(u,v);B.sel(...p,'hero');pl(c);bx(...p,HD+t,w,d,g(u,v)-.06,g(u,v)+h);return p};
    {const p=box(-1.62,1.08,.6,.7,1.44);pl([30,31,32]);bx(...p,HD,.625,.725,g(-1.62,1.08)-.05,g(-1.62,1.08)+.3,'kt');if(!low){B.sel(...p,'hi');pl([44,45,47]);const F=fr(P(-1.925,1.4),P(-1.925,.76));B.panel(F,.31,.325,g(-1.6,1)+.33,g(-1.6,1)+1.4,.003);pl([206,206,200]);B.panel(F,.1,.17,g(-1.6,1)+1.28,g(-1.6,1)+1.35,.004)}ctx.colliders.push([...p,.5])}
    {const p=box(1.3,1.78,.42,.5,.97);box(1.3,1.33,.36,.3,.72);ctx.colliders.push([...p,.4]);const q=P(1.3,1.02),z=g(1.3,1.02);pl([108,112,113]);B.lathe(q[0],q[1],[[.09,z-.05],[.09,z+.64],[0,z+.66]],low?6:10)}
    B.sel(...P(-1.25,3),'hi');for(const v of[2.35,2.78,3.2,3.62]){const q=P(-1.24,v),z=g(-1.24,v);pl([100,98,94]);B.lathe(q[0],q[1],[[.235,z-.02],[.24,z+.03],[.22,z+.07],[.03,z+.08],[.03,z+.08],[0,z+.085]],low?8:18);pl(STEEL);B.lathe(q[0],q[1],[[.028,z+.07],[.028,z+.4],[0,z+.4]],6)}
    // two rope posts with red ropes back to the door, and a sign on a stand at each side
    {const Z=g(0,L);for(const s of[-1,1]){const u=s*.72,v=L+1.12,q=P(u,v),z=g(u,v);B.sel(...q,'hi');pl(STEEL,0);B.lathe(q[0],q[1],[[.17,z],[.17,z+.02],[.05,z+.05],[.026,z+.07],[.026,z+.88],[.036,z+.89],[.036,z+.93],[0,z+.95]],low?7:14);ctx.colliders.push([...q,.2]);
        pl([168,24,30]);const n=low?5:10,pt=k=>{const t=k/n;return V3(mix(u,s*(X2-.06),t),mix(v,L+.01,t),mix(z+.85,Z+1.0,t)-.42*4*t*(1-t)*.8)};for(let k=0;k<n;k++)tube(pt(k),pt(k+1),.021,low?4:6);
        const a=P(s*1.02,L+.24),y=g(s*1.02,L+.24);pl([104,106,108]);bx(...a,HD,.3,.3,y-.01,y+.02);tube([...a,y],[...a,y+1.06],.014,5);pl(INK);bx(...a,HD,.25,.03,y+1.03,y+1.4);for(const e of[0,180]){const w=(HD+e)*PI/180,nn=[sin(w),cos(w)],tt=[-nn[1],nn[0]],m=[a[0]+nn[0]*.017,a[1]+nn[1]*.017],F=fr([m[0]-tt[0]*.11,m[1]-tt[1]*.11],[m[0]+tt[0]*.11,m[1]+tt[1]*.11]);pl([158,36,84]);B.panel(F,0,F.L,y+1.045,y+1.385,.001);if(!low){words(F,'CELLAR',.11,y+1.3,.055,.004,[246,232,236],'deco',.19);words(F,'DOOR',.11,y+1.235,.055,.004,[246,232,236],'deco',.19);words(F,'this way down',.11,y+1.12,.032,.004,[246,232,236],'hum',.19)}}}
      pl([82,28,28]);B.sel(...P(0,L+.6),'hi');face([V3(-.62,L+.02,Z+.012),V3(.62,L+.02,Z+.012),V3(.62,L+1.15,g(0,L+1.1)+.012),V3(-.62,L+1.15,g(0,L+1.1)+.012)],[0,0,1])}
    // the board with the evening's bill, leaning open near the hotel's wall
    {const[x,y]=[229.55,191.5],h=222,a=h*PI/180,n=[sin(a),cos(a)],t=[-n[1],n[0]],z=raw(x,y);B.sel(x,y,'hi');for(const e of[1,-1]){const q=(u,w,b)=>[x+t[0]*u*e+n[0]*e*(.3*(1-w)+.02+b),y+t[1]*u*e+n[1]*e*(.3*(1-w)+.02+b),z+w*1.12];pl(INK);for(const[u0,u1,w0,w1]of[[-.32,-.28,0,1],[.28,.32,0,1],[-.3,.3,.12,.16],[-.3,.3,.96,1]]){const k=[q(u0,w0,0),q(u1,w0,0),q(u1,w1,0),q(u0,w1,0)];face(k,[n[0]*e,n[1]*e,.25]);face(k,[-n[0]*e,-n[1]*e,-.25],.6)}pl([222,222,216]);face([q(-.27,.18,0),q(.27,.18,0),q(.27,.95,0),q(-.27,.95,0)],[n[0]*e,n[1]*e,.25]);pl([90,90,92]);face([q(-.27,.18,-.01),q(.27,.18,-.01),q(.27,.95,-.01),q(-.27,.95,-.01)],[-n[0]*e,-n[1]*e,-.25],.6);
        if(!low){const m=[x+n[0]*e*.19,y+n[1]*e*.19];void m;pl([74,74,78]);for(const[w0,w1,c,r]of[[.86,.9,0,.2],[.8,.825,0,.14],[.755,.765,0,.21],[.725,.735,0,.21],[.695,.705,0,.17],[.42,.66,0,.1],[.36,.37,0,.2],[.33,.34,0,.2],[.27,.29,0,.12]])face([q(-r,w0,.004),q(r,w0,.004),q(r,w1,.004),q(-r,w1,.004)],[n[0]*e,n[1]*e,.25])}}ctx.colliders.push([x,y,.4])}
  }
}
const X2=W/2;
