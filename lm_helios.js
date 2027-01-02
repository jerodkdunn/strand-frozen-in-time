// The corner of Piccadilly Circus and Haymarket: the Horses of Helios and the Daughters of Helios (Rudy Weller, 1992) with the building that holds them,
// and the buildings facing it over Haymarket and Coventry Street. Measured from street photographs of 2010 to 2026 whose cameras were solved together.
// The Piccadilly front of this building is in lm_criterion.js; its courses, cornice, attic and roof run on here at the same heights.
import{MAT,Frame,EP,PI,cos,sin,hyp,abs,max,min,RAD,ROSE,IRON,WHITE,LEADC,SLAT,GILT,BRZ,B,ctx,low,init,stone,set,st,sm,at,bake,fine,wall,plain,slab,disc,arc,holed,cheeks,pane,win,arched,bands,wedges,cornice,frame,path,rings,glass,sign}from'./lm_helios_kit.js?v=bfe8897f';
import{corner,poles,fountain,crown,DIVERS,P,H,Q,C}from'./lm_helios_bow.js?v=bfe8897f';
import{row,rowPlan}from'./lm_helios_row.js?v=bfe8897f';
import{HORSES}from'./lm_helios_pose.js?v=bfe8897f';
const S0=[-731.19,-3.43],S1=[-734.76,-5.68],S2=[-732.85,-9.32],W0=[-771.67,-31.3];
const CO=[[0,37.95],[.1,38.0],[.1,38.1],[.25,38.18],[.25,38.66],[.92,38.68],[.92,38.88],[1.0,38.94],[1.08,39.12],[1.08,39.22],[-.35,39.32]],COL=[[0,38.0],[.25,38.3],[.25,38.66],[.95,38.68],[1.05,39.2],[-.35,39.32]];
const DARK=[.072,.064,.056,.55],BRONZE=[[.011,.0102,.0095,.50],[.034,.031,.027,.42],0,110],GOLD=[[.62,.40,.12,.62],[.86,.60,.22,.35],0,150];
// one front of the system: wide bays at X (arch, tall window, square window, attic), narrow lights at N between them
function front(F,X,N,o={}){const g=F.g,lean=o.lean,P2=o.pitch||8.84,HI=lean?'hero':'hi',cols=[...X.map(c=>[c,1.3,1]),...N.map(c=>[c,.5,0])].sort((a,b)=>a[0]-b[0]);at(F);
  const H1=[[27.0,34.65],[36.2,37.65]],H0=[[27.4,29.5],[31.8,33.75],[36.4,37.9]],AT1=[[40.45,41.85]],AT0=[[40.5,41.95]];
  bake(()=>{st(.86);let s=0;for(const[c,w,big]of cols){B.panel(F,s,c-w,26.3,38.2);B.panel(F,c-w,c+w,26.3,(big?H1:H0)[0][0]);if(big){arched(F,c,w,27,34.65,.5,.4,26.3,36.2);B.panel(F,c-w,c+w,37.65,38.2)}else holed(F,c-w,c+w,26.3,38.2,[[c,w,H0]]);s=c+w}B.panel(F,s,F.L,26.3,38.2);
    s=0;for(const[c,w,big]of cols){const r=big?2.25:.95;B.panel(F,s,c-r,g-1,26.3);if(big)arched(F,c,r,g-.6,25.35,r,.7,g-1,26.3);else holed(F,c-r,c+r,g-1,26.3,[[c,.62,[[g+.4,22.0],[23.75,24.85]]]]);s=c+r}B.panel(F,s,F.L,g-1,26.3);
    holed(F,0,F.L,39.3,43.0,cols.map(([c,w,big])=>[c,big?w:.46,big?AT1:AT0]),-.3)});
  for(const[c,w,big]of cols){at(F,'hero',c);if(big){pane(F,c-w,c+w,27,34.65,-.38,1,WHITE,.5);win(F,c-w,c+w,36.2,37.65,.28,0);win(F,c-w,c+w,40.45,41.85,.22,0,WHITE,-.3);rings(F,c-w-.42,c+w+.42,27.0,.98,.34)}else{H0.forEach(([a,b])=>win(F,c-w,c+w,a,b,.28,3));win(F,c-.46,c+.46,40.5,41.95,.22,3,WHITE,-.3);if(!lean)rings(F,c-.62,c+.62,27.0,.98,.26)}
    if(!lean)fine(F,()=>{at(F,'hi',c);sm(.97);if(big){slab(F,[[c-.17,34.4],[c+.17,34.4],[c+.3,36.15],[c-.3,36.15]],0,.18);frame(F,c-w-.32,c+w+.32,40.25,42.1,.1,.07,-.3);frame(F,c-w-.34,c+w+.34,36.0,37.85,.16,.1);for(const e of[-1,1])B.box(F,min(c+e*w,c+e*(w+.34)),max(c+e*w,c+e*(w+.34)),26.9,34.4,0,.07,'flr')}else{for(const[a,b]of H0)frame(F,c-w-.22,c+w+.22,a-.2,b+.2,.14,.08);frame(F,c-.7,c+.7,40.3,42.15,.08,.07,-.3)}});
    if(!low){sm();B.box(F,c-(big?1.75:.72),c+(big?1.75:.72),26.78,26.97,0,big?.42:.34,'flrtb')}}
  const BP=lean?{p:1.04,x:.09}:{p:.52,x:.1,g:.075},BG=lean?{p:1.1,x:.09}:{p:.55,x:.1,g:.075};
  for(let i=0;i<=cols.length;i++){const a=i?cols[i-1][0]+(cols[i-1][2]?1.64:.72):0,z=i<cols.length?cols[i][0]-(cols[i][2]?1.64:.72):F.L;if(z-a>.3)fine(F,()=>{at(F,HI,(a+z)/2);st();bands(F,a,z,26.9,38,BP)})}
  if(!lean)for(const[c,w,big]of cols)fine(F,()=>{at(F,'hi',c);st();if(big){for(const e of[-1,1])bands(F,min(c+e*.3,c+e*1.64),max(c+e*.3,c+e*1.64),34.7,36.0,BP)}else for(const[a,b]of[[29.72,31.58],[33.97,36.18]])bands(F,c-.72,c+.72,a,b,BP)});
  const all=cols.map(c=>c[0]);for(const[i,[c,w,big]]of cols.entries()){const a=max(0,i?cols[i-1][0]+(cols[i-1][2]?P2/2-.95:.95):0),z=min(F.L,i<cols.length-1?cols[i+1][0]-(cols[i+1][2]?P2/2-.95:.95):F.L);if(!big)continue;at(F,HI,c);st();const l=max(a,c-3.5),r=min(z,c+3.5);wedges(F,c,2.25,23.1,26.25,l,r,lean?4:6);if(!low){at(F,HI,c);st();bands(F,a,c-2.25,g+.9,23.1,BG);bands(F,c+2.25,z,g+.9,23.1,BG);if(l>a+.1)bands(F,a,l,23.1,26.25,BG);if(r<z-.1)bands(F,r,z,23.1,26.25,BG);sm();slab(F,[[c-.2,25.2],[c+.2,25.2],[c+.36,26.4],[c-.36,26.4]],0,.24)}shop(F,c,o.shops?.[X.indexOf(c)]||{},g)}
  for(const[c,w,big]of cols)if(!big){at(F,'hero',c);win(F,c-.62,c+.62,23.75,24.85,.3,3);win(F,c-.62,c+.62,g+.4,22.0,.35,2,BRZ)}
  fine(F,()=>{sm();const K=cols.map(([c,w,big])=>[c,big?2.25:.62]);for(let i=0;i<=K.length;i++){const a=i?K[i-1][0]+K[i-1][1]:0,z=i<K.length?K[i][0]-K[i][1]:F.L;if(z-a>.1)B.mould(F,a,z,[[.14,g-1],[.14,g+.8],[0,g+.9]],{m0:1,m1:1})}});
  cornice(F,0,F.L,low?[[0,26.2],[.18,26.35],[.2,26.5],[0,26.6]]:[[0,26.15],[.06,26.2],[.06,26.3],[.18,26.36],[.22,26.46],[.22,26.54],[0,26.6]],{m0:EP,m1:EP});
  cornice(F,0,F.L,low?COL:CO,{m0:EP,m1:EP,b:lean?null:{p:.74,w:.34,y0:38.3,y1:38.66,d0:.25,d1:.8}});
  cornice(F,0,F.L,[[-.3,42.85],[-.18,42.9],[-.1,43.05],[-.1,43.22],[-.9,43.3]],{m0:EP,m1:EP});
  // slates, hooded round dormers over the wide bays, plain round ones between, iron cresting
  const q=F.p,r=plain(q[0],q[1]),a=o.r0||0,z=F.L-(o.r1||0);bake(()=>{set(MAT.SLATE,SLAT);B.mould(r,a,z,[[-.8,43.2],[-1.9,46.2],[-3.0,48.2]],{m0:EP,m1:EP});set(MAT.LEAD,LEADC);B.mould(r,a,z,[[-3.0,48.2],[-2.9,48.3],[-2.9,48.5],[-3.3,48.6],[-9.5,48.8]],{m0:EP,m1:EP});B.q(r,[a,43,-9.5],[z,43,-9.5],[z,48.8,-9.5],[a,48.8,-9.5],[0,0,-1]);
    for(const[s,n]of[[a,-1],[z,1]]){const V=[[-.8,43.2],[-1.9,46.2],[-3.0,48.2],[-3.3,48.6],[-9.5,48.8],[-9.5,43]].map(([d,h])=>B.fv(r,s,h,d,n,0,0,d,h,.9));for(let i=1;i<5;i++)B.tri(V[0],V[i],V[i+1])}});
  if(!low)rings(r,a,z,48.6,.62,-3.05);
  const eye=(c,rr,y,hood)=>{if(c<a+1||c>z-1)return;const n=low?8:14,d=-.95;at(r,'hero',c);set(MAT.LEAD,[78,90,86]);const q=hood?rr+.55:rr+.28;arc(r,c,y,rr,q,-3,d+(hood?.35:0),n,0,hood?PI:2*PI);if(hood){for(const e of[-1,1])B.box(r,min(c+e*rr,c+e*q),max(c+e*rr,c+e*q),43.25,y,-3,d+.35,'flrb');const p=y+q+.1;arc(r,c,p,0,.34,d-2.6,d+.75,low?6:10,0,2*PI);set(MAT.PLAIN,[222,196,128],12);disc(r,c,p,.3,d+.77,10);B.flag=0}
    set(MAT.PLAIN,[44,50,52]);disc(r,c,y,rr,d-.3,n);pane(r,c-rr*.7,c+rr*.7,y-rr*.7,y+rr*.7,d-.27,0);set(MAT.PLAIN,WHITE);arc(r,c,y,rr-.13,rr,d-.3,d-.2,n,0,2*PI);if(low)return;for(const u of[-.34,.34])B.box(r,c+u*rr-.04,c+u*rr+.04,y-rr*.9,y+rr*.9,d-.29,d-.21,'f');B.box(r,c-rr*.95,c+rr*.95,y-.04,y+.04,d-.29,d-.21,'f')};
  for(const c of X)eye(c,1.2,45.3,1);if(!lean)for(const c of N)eye(c,.9,45.0,0);ctx.colliders.push(['w',...q[0],...q[1]])}
function shop(F,c,o,g){const r=2.25,d=-.62,n=3,w=2*r/n;at(F,'hero',c);pane(F,c-r,c+r,22.65,23.1+r,d,1,WHITE,r);set(MAT.PLAIN,[34,33,33]);B.box(F,c-r,c+r,21.95,22.7,d-.1,d+.12,'ftb');const gy=ctx.GH(...F.at(c,.5).slice(0,2));
  for(let k=0;k<n;k++)pane(F,c-r+k*w,c-r+(k+1)*w,gy+.05,21.95,d-.02,o.door===k?5:2,BRZ);if(!low)for(let k=0;k<=n;k++)B.box(F,c-r+k*w-.07,c-r+k*w+.07,gy-.1,21.95,d-.05,d+.1,'flr');
  if(o.name){set(MAT.PLAIN,o.ground||[66,72,70]);B.box(F,c-r,c+r,21.98,22.68,d,d+.3,'flrtb');sign(B,F,c-o.w/2,c+o.w/2,22.08,22.58,d+.32,ctx.txt(o.name,o.face||'serif'),o.ink||[232,224,204]);if(o.awn){set(MAT.PLAIN,o.awn);B.mould(F,c-r,c+r,[[d+.3,21.95],[.9,21.55],[.92,21.35],[.9,21.55],[d+.3,22.0]],{m0:EP,m1:EP})}ctx.glow.push([...F.at(c,.3).slice(0,2),22,1.2])}}
// the recess at the Jermyn Street end: a square corner taken out of the block, channelled, a ceiling stepped in square rings over the way in
function southCorner(){const g=18.2,F=path([S2,S1,S0],49,g);at(F,'hero');const i=F.S[1];bake(()=>{st(.84);B.panel(F,0,F.L,g-1,39.3);B.panel(F,0,F.L,39.3,43,-.3)});
  fine(F,()=>{st();bands(F,0,F.L,g+.9,22.9,{p:.55,x:.1,g:.075});bands(F,0,F.L,23.3,26.1,{p:.55,x:.1,g:.075});bands(F,0,F.L,26.9,38,{p:.52,x:.1,g:.075});sm();B.mould(F,0,F.L,[[.14,g-1],[.14,g+.8],[0,g+.9]],{m0:EP,m1:EP})});
  bake(()=>{sm(.95);B.mould(F,0,F.L,[[0,22.8],[.18,22.95],[.18,23.1],[0,23.2]],{m0:EP,m1:EP})});
  set(MAT.PLAIN,[16,16,17]);B.q(F,[i+.7,g-.3,.16],[i+3.1,g-.3,.16],[i+3.1,21.9,.16],[i+.7,21.9,.16],[0,0,1]);
  // the square canopy, in three steps, and the balcony over it on blocks
  const K=[S2[0]+S0[0]-S1[0],S2[1]+S0[1]-S1[1]],sq=k=>[S1,S0,K,S2].map(p=>[S1[0]+(p[0]-S1[0])*k+(K[0]-S1[0])*0,S1[1]+(p[1]-S1[1])*k]);
  set(MAT.STUCCO,[226,220,206]);for(const[k,h0,h1]of[[.72,24.5,24.9],[.86,24.9,25.3],[1.0,25.3,25.75]]){const q=sq(k);for(const[a,b]of[[q[3],q[2]],[q[2],q[1]]]){const f=plain(a,b);B.panel(f,0,f.L,h0,h1,0)}B.poly(q,[],h0,-1,ctx.triF)}
  const E=path([S2,K,S0],49,g);bake(()=>{st(.95);B.mould(E,0,E.L,[[-.4,25.75],[.1,25.8],[.1,26.15],[.45,26.25],[.5,26.35],[.5,26.6],[.4,26.72],[-2.6,26.8]],{m0:EP,m1:EP})});rings(E,0,E.L,26.8,.98,.3);
  fine(E,()=>{sm(.94);for(let k=0;k<9;k++){const s=(k+.5)*E.L/9;B.box(E,s-.16,s+.16,25.82,26.18,0,.38,'flrb',.9)}});
  for(const[a,b]of[[.7,2.6],[i+.8,i+3.3]])for(const[u,v]of[[27,30.4],[31,34.2],[35,37.4]]){const m=(a+b)/2;at(F,'hero',m);pane(F,a,b,u,v,.11,1)}
  at(F,'hero');cornice(F,0,F.L,low?COL:CO,{m0:EP,m1:EP});cornice(F,0,F.L,[[-.3,42.85],[-.18,42.9],[-.1,43.05],[-.1,43.22],[-1.5,43.3]],{m0:EP,m1:EP});ctx.colliders.push(['w',...S2,...S1],['w',...S1,...S0])}
export function plan(ctx){const{D,inst:O}=ctx,c=q=>q.map(v=>Math.round(v*100));
  for(const b of D.b)if(b.i===24943){const k=[...Array(b.p.length/2).keys()].find(j=>hyp(b.p[2*j]/100+748.24,b.p[2*j+1]/100-21.29)<.6);if(k===undefined)continue;
    b.p.splice(2*k,6,...c(H),...c(Q(2.3,5.6)),...c(Q(-2.3,5.6)),...c(P));b.e.splice(k,3,0,0,0,0);b.nh.splice(k,3,99,99,99,99);const n=b.p.length/2;for(let j=0;j<n;j++){const a=[b.p[2*j]/100,b.p[2*j+1]/100],near=q=>hyp(a[0]-q[0],a[1]-q[1])<.3;if(near(W0)||near(S2)||near(S1)||near(S0)||near(P)){b.e[j]=0;b.nh[j]=99}}b.fs=null;b.rs=null;b.sg=[];b.bd=null;b.rf='flat';
    // the flat roof stops behind the set-back attic; the plant room stays clear of the slates
    const inn=[.41,.28];for(let j=0;j<n;j++)for(const[q,d]of[[S0,1],[H,1],[S1,1],[S2,1]])if(hyp(b.p[2*j]/100-q[0],b.p[2*j+1]/100-q[1])<.1){b.p[2*j]-=Math.round(inn[0]*100*d);b.p[2*j+1]-=Math.round(inn[1]*100*d)}
    if(b.up)for(const u of b.up){const q=u[1],m=q.length/2;let x=0,y=0;for(let j=0;j<m;j++){x+=q[2*j]/m;y+=q[2*j+1]/m}for(let j=0;j<m;j++){q[2*j]=Math.round(x-150+(q[2*j]-x)*.66);q[2*j+1]=Math.round(y-100+(q[2*j+1]-y)*.66)}}}
  rowPlan(ctx);const inR=(q,r)=>hyp(q[0]-C[0],q[1]-C[1])<r;for(const k of['tree','lamp','bench','person','bollard','bin'])if(Array.isArray(O[k]))O[k]=O[k].filter(q=>!inR(q,5.6))}
export function build(c){init(c);stone(ROSE,MAT.ASHLAR);
  const FH=wall(S0,H,49);{const X=[FH.L-4.5,FH.L-13.35,FH.L-22.2].filter(s=>s>2.3),N=[FH.L-8.92,FH.L-17.77];front(FH,X,N,{r1:2.6,r0:1.2,shops:{2:{name:'Caffè Concerto',face:'script',w:3.2,ground:[70,84,80],awn:[78,92,88],door:2},1:{door:1},0:{door:1}}})}
  const FJ=wall(W0,S2,49);{const n=5,p=FJ.L/n,X=Array.from({length:n},(_,i)=>p*(i+.5)),N=X.slice(1).map(s=>s-p/2);front(FJ,X,N,{pitch:p,lean:1,r1:1.2,shops:{}})}
  southCorner();corner();crown();poles();fountain();
  for(const q of HORSES)ctx.statues.push({k:q.k,fig:1,x:q.x,y:q.y,h:q.h,hd:q.hd,s:1,look:BRONZE});
  for(const q of DIVERS)ctx.statues.push({k:q.k,fig:1,x:q.x,y:q.y,h:q.h,hd:q.hd,s:1,look:GOLD});
  stone(ROSE,MAT.ASHLAR);row();B.ao=1}
