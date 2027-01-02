// Tottenham Court Road station: the plaza under Centre Point with its two glass wedges over the stairs, their gates, name bands and roundels, the dark slabs, the long seats and the steel posts.
// Measured from street photographs (see CREDITS.txt). x east, y north, h metres above sea level.
import{MAT,Frame,rng}from'./builder.js?v=2b0547ed';
import{cutOut,mend,fillHole,well,inside,tools,mix,STEEL,INK,GRAN,WHITE,RED}from'./lm_cx_kit.js?v=2b0547ed';
import{centrePoint,link,outernet}from'./lm_tcr_cp.js?v=2b0547ed';
const PI=Math.PI,hyp=Math.hypot;
const BAND=[38,34,104],BRZ=Object.assign([54,54,57],{mt:.8}),SIL=[198,194,184],MUL=[46,49,50],FRO=[76,85,87];
const inBox=(p,a,b,c,d)=>p[0]>a&&p[0]<c&&p[1]>b&&p[1]<d;
// u to the right as you go in, v along the way in
const SF=(o,e)=>{const r=[e[1],-e[0]];return{o,e,r,W:(u,v,h)=>{const q=[o[0]+e[0]*v+r[0]*u,o[1]+e[1]*v+r[1]*u];if(h!=null)q.push(h);return q},hd:Math.atan2(e[0],e[1])*180/PI}};
const unit=(a,b)=>{const l=hyp(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
// ---- the two glass houses. Corners by plan; the roof is one tilted plane; 'tall' = the end with the gate
export const S={tl:[-512.88,674.96],tr:[-501.3,676.5],ll:[-515.9,697.3],lr:[-505.85,691.46],nb:7,ne:4,roof:(x,y)=>39.65+.0751*(x+512.88)-.4843*(y-674.96),sill:25.62,g:25.22,metal:.14},
  N={tl:[-523.04,722.7],tr:[-515.3,724.55],ll:[-520.37,713.07],lr:[-511.91,708.3],nb:5,ne:4,roof:(()=>{// plane through three corners
    const[a,b,c]=[[-523.04,722.7,34.45],[-520.37,713.07,30.97],[-511.91,708.3,28.86]],x1=b[0]-a[0],y1=b[1]-a[1],z1=b[2]-a[2],x2=c[0]-a[0],y2=c[1]-a[1],z2=c[2]-a[2],d=x1*y2-x2*y1,p=(z1*y2-z2*y1)/d,q=(x1*z2-x2*z1)/d;return(x,y)=>a[2]+p*(x-a[0])+q*(y-a[1])})(),sill:26.18,g:25.7,metal:.21};
// ---- the ways down. South: stair on the left, two escalators on the right; north: one stair along the east wall
const FS=SF([-512.88,674.96],unit([-512.88,674.96],[-515.9,697.3])),FN=SF([-515.3,724.55],unit([-515.3,724.55],[-511.91,708.3]));
const HALL=18.4,WS=well([[FS.W(1.3,5.2),FS.W(8.6,5.2)],[FS.W(1.3,24),FS.W(8.6,24)]],[[0,25.22],[12.2,HALL],[18.8,HALL]]),WN=well([[FN.W(.45,3.6),FN.W(3.25,3.6)],[FN.W(.45,20.1),FN.W(3.25,20.1)]],[[0,25.72],[11.8,HALL],[16.5,HALL]]);
const HS=10,HN=9.2,LID=22.3;// how far the opening in the floor reaches, and the underside of the floor beyond it
const box=(W,a,b)=>{const p=W.at(a),q=W.at(b);return[p[0],p[1],q[1],q[0]]},ccw=p=>{let A=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];A+=a[0]*b[1]-b[0]*a[1]});return A<0?[...p].reverse():p};
// one can walk down as far as the opening reaches; under the floor beyond it the plaza above counts
export function deck(x,y){if(x<-523||x>-500||y<676||y>725)return null;let s=WS.hit(x,y);if(s!=null)return s<HS?WS.level(s):null;s=WN.hit(x,y);return s!=null&&s<HN?WN.level(s):null}
const SEATS=[[[-526.9,703.5],[-526.75,700.2],[-525.65,692.7],[-524.75,687.1],[-523.9,684.5],[-522.7,684.6],[-523.5,687.4],[-524.4,692.5],[-525.45,699.6],[-525.5,703.5]],[[-523.25,677.85],[-522.85,675.3],[-522.35,672.5],[-521.55,672.75],[-521.85,675.4],[-522.15,677.9]]];
const POSTS=[[-520.45,700.25],[-520.52,701.5],[-520.62,702.72],[-520.8,703.95],[-520.92,705.9],[-521.2,707.1],[-521.45,708.5],[-521.6,709.85],[-521.62,711.3],[-522.5,681.3],[-523.07,680.3],[-522.95,679.1],[-499.85,732.6],[-499.95,734.4],[-501.25,734.15],[-502.3,733.95],[-503.25,733.9],[-504.5,733.7],[-505.75,733.55]];
const PLAZA=[[[-533,664],[-448,664],[-448,702],[-533,702]],[[-533,702],[-448,702],[-448,749.5],[-533,737]],[[-533,640],[-512,640],[-516,664],[-533,664]]];
export function plan(ctx){const{D,triF}=ctx;if(D.tcr)return;D.tcr=1;
  // the map's guessed wells are closed; the two real openings are cut in their places
  const mine=h=>h[5]==='Tottenham Court Road'&&inBox(h,-530,665,-490,735);for(const h of D.holes||[])if(mine(h)){const a=h[2]*PI/180;fillHole(D,h[0]+Math.sin(a)*h[4]/2,h[1]+Math.cos(a)*h[4]/2,h[4]*.75+1,triF)}if(D.holes)D.holes=D.holes.filter(h=>!mine(h));
  const n0=D.g.v.length/3;for(const p of PLAZA)cutOut(D,ccw(p),{0:14,2:14,3:14});cutOut(D,ccw(box(WS,0,HS)));cutOut(D,ccw(box(WN,0,HN)));mend(D,n0,[-53400,63900,-44700,75100]);
  const seat=q=>inBox(q,-528,672,-521.5,704);D.fence=D.fence.filter(f=>!f[1].every(seat));
  const gone=q=>solid(q[0],q[1]);for(const k of['tree','bollard'])if(D.pt[k]){const keep=D.pt[k].map(p=>!gone(p));if(k==='tree'&&D.th)D.th=D.th.filter((_,i)=>keep[i]);D.pt[k]=D.pt[k].filter((_,i)=>keep[i])}
  if(D.pp)D.pp=D.pp.filter(([,,c])=>WS.hit(c[0]/100,c[1]/100)==null&&WN.hit(c[0]/100,c[1]/100)==null)}
// ground that is built on here, for clearing away what was strewn over it
const SOLID=[[[-516.2,697.6],[-512.9,674.2],[-500.9,676.2],[-505.5,691.7]],[[-523.5,723.9],[-520.6,712.7],[-511.6,707.9],[-515,725.6]],[[-520.4,661.8],[-512.8,624.5],[-463,658.5],[-475.5,674.3],[-497.8,667.8]],[[-510.5,728],[-494,731],[-484,727],[-483,690],[-498.5,689.5]],[[-483.1,731.05],[-485.25,709],[-455,716],[-438.5,668.25],[-415.5,659.5],[-442.2,743.3]]];
const solid=(x,y,m=0)=>SOLID.some(p=>inside(p,x,y))||SEATS.some(p=>inside(p,x,y));
export function build(ctx){
  const T=tools(ctx),{B,low,set,pl,fr,at,sel,face,tube,bx,stairs,topOf,ring,words,post,pane,op,GH}=T;B.bake=false;B.R=null;B.flag=0;B.emis=0;B.ao=1;
  const I=ctx.inst;for(const k in I||{})if(Array.isArray(I[k]))I[k]=I[k].filter(p=>!(Array.isArray(p)&&typeof p[0]==='number'&&(solid(p[0],p[1])||[...POSTS,[-516.6,673.9],[-525.6,724.8]].some(q=>hyp(p[0]-q[0],p[1]-q[1])<.6))));
  const glow=(x,y,h,k)=>ctx.glow?.push([x,y,h,k]),lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
  // ---------------------------------------------------------------- a glass house
  function house(Q,o){const rf=Q.roof,hr=(p,d=0)=>[...p,rf(...p)+d],mid=lerp(lerp(Q.tl,Q.lr,.5),lerp(Q.tr,Q.ll,.5),.5),out=(a,b)=>{const u=unit(a,b),m=lerp(a,b,.5),n=[u[1],-u[0]];return(m[0]-mid[0])*n[0]+(m[1]-mid[1])*n[1]>0?n:[-n[0],-n[1]]};
    // one glass wall from a to b in k bays; joints = heights at each end, frosted: the row between two joints that is clouded
    const wall=(a,b,k,J,fro,plinth=1)=>{const n=out(a,b),u=unit(a,b),L=hyp(b[0]-a[0],b[1]-a[1]),P=(t,d,h)=>{const q=lerp(a,b,t);return[q[0]+n[0]*d,q[1]+n[1]*d,h]},j=(i,t)=>mix(J[i][0],J[i][1],t),top=t=>rf(...lerp(a,b,t));sel(...lerp(a,b,.5));
      if(plinth){// the dark ledge that people sit on
        const F=fr(...(n[0]*u[1]-n[1]*u[0]>0?[a,b]:[b,a]),Q.g-.3,Q.sill+.1,{res:1.2});at(F,L/2);set(MAT.GRANITE,GRAN);B.bake=true;B.box(F,-.06,L+.06,Q.g-.3,Q.sill,-.1,Q.led||.42,'flrt');B.bake=false}
      for(let i=0;i<k;i++){const t0=(i+.022)/k,t1=(i+.978)/k;const rows=[[()=>Q.sill,J[0]?t=>j(0,t):top]];for(let q=0;q<J.length;q++)rows.push([t=>j(q,t),q+1<J.length?t=>j(q+1,t):top]);
        rows.forEach(([lo,hi],r)=>{const l0=lo(t0),l1=lo(t1),h0=Math.min(hi(t0),top(t0)),h1=Math.min(hi(t1),top(t1));if(h0<l0+.05&&h1<l1+.05)return;const f=fro(r,i),p=[P(t0,0,Math.min(l0,h0)+.015),P(t1,0,Math.min(l1,h1)+.015),P(t1,0,h1-.015),P(t0,0,h0-.015)];
          if(f){pl(FRO);face(p.map(q=>[q[0]-n[0]*.015,q[1]-n[1]*.015,q[2]]),n,[.8,.8,1,1]);face(p.map(q=>[q[0]-n[0]*.02,q[1]-n[1]*.02,q[2]]),[-n[0],-n[1]],.7)}{const K=B.kind;B.M=B.mesh('clear');set(MAT.PLAIN,[150,176,170],13);face(p,n);B.flag=0;B.sel(...lerp(a,b,.5),K)}
          if(!low&&r){pl(MUL);face([P(t0,.004,l0-.018),P(t1,.004,l1-.018),P(t1,.004,l1+.018),P(t0,.004,l0+.018)],n)}})}
      // the dark gaps between panes with the steel behind them
      for(let i=0;i<=k;i++){const t=i/k,w=.065/L,h=top(t);pl(MUL);face([P(t-w,.012,Q.sill),P(t+w,.012,Q.sill),P(t+w,.012,h),P(t-w,.012,h)],n);if(!low)face([P(t-w,-.012,Q.sill),P(t+w,-.012,Q.sill),P(t+w,-.012,h),P(t-w,-.012,h)],[-n[0],-n[1]])}
      // edge of the roof
      set(MAT.PLAIN,o.edge||[150,152,148],12);face([P(0,.05,top(0)-.03),P(1,.05,top(1)-.03),P(1,.05,top(1)+.12),P(0,.05,top(0)+.12)],n);face([P(0,.05,top(0)+.12),P(1,.05,top(1)+.12),P(1,-.1,top(1)+.12),P(0,-.1,top(0)+.12)],[0,0,1]);post(a,b)};
    wall(Q.tl,Q.ll,Q.nb,o.JW,o.fw);wall(Q.tr,Q.lr,Q.nb,o.JE,o.fw);wall(Q.ll,Q.lr,Q.ne,o.JL,o.fl);
    // roof: sheets of brushed steel over the low part, glass over the tall part
    const R=(s,t)=>lerp(lerp(Q.tl,Q.ll,t),lerp(Q.tr,Q.lr,t),s),nt=low?Q.nb:Q.nb*2,ns=low?2:4,K=(s0,s1,t0,t1,d,g)=>[R(s0+g,t0+g*.5),R(s1-g,t0+g*.5),R(s1-g,t1-g*.5),R(s0+g,t1-g*.5)].map(p=>hr(p,d));sel(...mid);
    for(let i=0;i<nt;i++){const t0=i/nt,t1=(i+1)/nt,glassy=t1<=1-Q.metal+.01;if(glassy){B.M=B.mesh('clear');set(MAT.PLAIN,[150,176,170],13);face(K(0,1,t0,t1,.06,.004),[0,0,1]);B.flag=0;sel(...mid)}else for(let j=0;j<ns;j++){set(MAT.PLAIN,[176,178,176].map(v=>v*(.94+.05*((i*3+j*5)%4)/2)),12);face(K(j/ns,(j+1)/ns,t0,t1,.1,low?0:.006),[0,0,1])}
      if(!glassy&&i%(low?1:2)===0){pl([128,130,126]);face(K(0,1,t0,Math.min(1,t0+(low?1:2)/nt),-.12,0),[0,0,-1],.6)}}
    // steel frames: a post each side and a beam across at every joint, and purlins along between them
    for(let i=1;i<Q.nb;i++){if(low&&i%2)continue;const a=lerp(Q.tl,Q.ll,i/Q.nb),b=lerp(Q.tr,Q.lr,i/Q.nb),u=unit(a,b),e=1.15,p=[a[0]+u[0]*e,a[1]+u[1]*e],q=[b[0]-u[0]*e,b[1]-u[1]*e],hd=Math.atan2(u[0],u[1])*180/PI;pl([58,62,62]);bx(...p,hd,.1,.3,Q.g-.1,rf(...p)-.2,'k');bx(...q,hd,.1,.3,Q.g-.1,rf(...q)-.2,'k');const w=[-u[1]*.05,u[0]*.05];if(!low)for(const[m,z]of[[a,p],[b,q]])tube([...m,rf(...m)-.15],[...z,rf(...z)-.45],.05,4);for(const s of[-1,1])face([[p[0]+w[0]*s,p[1]+w[1]*s,rf(...p)-.5],[q[0]+w[0]*s,q[1]+w[1]*s,rf(...q)-.5],[q[0]+w[0]*s,q[1]+w[1]*s,rf(...q)-.16],[p[0]+w[0]*s,p[1]+w[1]*s,rf(...p)-.16]],[w[0]*s,w[1]*s]);face([[p[0]-w[0],p[1]-w[1],rf(...p)-.5],[q[0]-w[0],q[1]-w[1],rf(...q)-.5],[q[0]+w[0],q[1]+w[1],rf(...q)-.5],[p[0]+w[0],p[1]+w[1],rf(...p)-.5]],[0,0,-1],.7)}
    // long lamps hung under every other beam
    for(let i=1;i<Q.nb;i+=2){const c=lerp(lerp(Q.tl,Q.ll,i/Q.nb),lerp(Q.tr,Q.lr,i/Q.nb),.5),h=Math.max(Q.g+2.9,rf(...c)-.85),u=unit(Q.tl,Q.tr),hd=Math.atan2(-u[1],u[0])*180/PI;if(rf(...c)-Q.g<4)continue;pl([250,247,236]);B.flag=6;B.emis=70;bx(...c,hd,2.2,.14,h,h+.07,'kb');B.flag=0;B.emis=0;glow(...c,h-.1,.8)}
    if(!low)for(let j=1;j<=4;j++){const a=R(j/5,0),b=R(j/5,1);pl([84,88,87]);tube([...a,rf(...a)-.14],[...b,rf(...b)-.14],.05,4)}}
  const SJ=[[29,29],[32.75,32.75],[36.4,36.4]];house(S,{JW:SJ,JE:SJ,JL:[[27,27.5],[28.2,29],[40,40]],fw:(r,i)=>r===0&&(i===1||i===4),fl:r=>r<2,edge:[120,122,120]});
  house(N,{JW:[[28.25,26.95],[30.26,28.65],[32.35,30]],JE:[[28.2,26.5],[30.3,27.9],[32.4,28.4]],JL:[[27.35,27],[28.55,27.65],[29.8,28.3]],fw:r=>r===1,fl:r=>r<4,edge:[206,204,194]});
  // ---------------------------------------------------------------- the gates: F runs so that its outside is the street
  function gate(F,o){const L=F.L,{g,top,y0,y1}=o,dd=o.d;at(F,L/2);const col=o.col,w=o.w;
    pl(col);for(const[a,b]of[[0,w],[L-w,L]])B.box(F,a,b,g-.05,top,-.9,dd,'flrk');B.q(F,[w,g,-.9],[w,g,dd],[w,top-w,dd],[w,top-w,-.9],[1,0,0],'s');B.box(F,0,L,top-o.hw,top,-.9,dd,'ftb');
    // glazing over the name band
    const F2=dd-.45,n=o.bars;B.M=B.mesh('clear');set(MAT.PLAIN,[150,176,170],13);for(let i=0;i<n;i++)B.panel(F,w+(L-2*w)*i/n+.03,w+(L-2*w)*(i+1)/n-.03,y1,top-o.hw,F2);B.flag=0;at(F,L/2);set(MAT.PLAIN,[150,152,148],12);for(let i=1;i<n;i++){const s=w+(L-2*w)*i/n;B.box(F,s-.035,s+.035,y1,top-o.hw,F2-.12,F2+.04,'flr')}
    B.box(F,w,L-w,y1,y1+.06,F2-.1,dd-.08,'ft');
    // the blue band, both faces, lit
    set(MAT.PLAIN,[170,170,172],12);B.box(F,w,L-w,y0-.05,y1,F2-.12,dd-.12,'ftb');pl(BAND);B.emis=14;B.panel(F,w+.06,L-w-.06,y0+.02,y1-.05,dd-.11);B.emis=40;words(F,'TOTTENHAM COURT ROAD STATION',L/2,(y0+y1)/2-.015,(y1-y0)*.94,dd-.1,[240,240,240],'hum',L*.56);B.emis=0;
    {const Fb=fr(F.at(L-w,F2-.13).slice(0,2),F.at(w,F2-.13).slice(0,2));pl(BAND);B.emis=14;B.panel(Fb,0,Fb.L,y0,y1,0);words(Fb,'WAY OUT',Fb.L/2,(y0+y1)/2,(y1-y0)*.9,.012,[240,240,240],'hum');B.emis=0}
    for(const s of[L*.25,L*.5,L*.75]){const p=F.at(s,-1.4);glow(p[0],p[1],y0-.2,.5)}
    // lamps in the soffit behind the band
    for(const s of[L*.3,L*.7]){at(F,s);pl([250,246,232]);B.flag=6;B.emis=80;B.box(F,s-.6,s+.6,y0-.1,y0-.05,-.75,-.62,'fb');B.flag=0;B.emis=0}
    const a=F.at(0,0),b=F.at(w,0),c=F.at(L-w,0),d=F.at(L,0);post(a,b);post(c,d)}
  // south gate: dark box standing a little in front of the glass, off centre to the west
  gate(fr([-511.75,674.4],[-503.1,675.7]),{g:S.g,top:38.9,y0:28.3,y1:28.78,d:.0,w:.26,hw:.75,bars:4,col:BRZ});
  {const a=S.tl,b=S.tr,F=fr(a,b),L=F.L;for(const[s0,s1]of[[.05,1.0],[9.9,L-.05]]){at(F,(s0+s1)/2);B.M=B.mesh('clear');set(MAT.PLAIN,[150,176,170],13);for(const[y0,y1]of[[S.sill,29],[29.03,32.75],[32.78,36.4],[36.43,38.9]])B.panel(F,s0,s1,y0,y1,0);B.flag=0;at(F,s0);set(MAT.GRANITE,GRAN);B.box(F,s0-.05,s1+.05,S.g-.3,S.sill,-.1,.1,'flrt');post(F.at(s0,0),F.at(s1,0))}
    set(MAT.PLAIN,SIL);B.box(F,0,L,39.5,39.85,-.1,.06,'ftb');at(F,L/2);B.M=B.mesh('clear');set(MAT.PLAIN,[150,176,170],13);B.panel(F,0,L,38.9,39.5,0);B.flag=0}
  // north gate: a frame of bright steel round a dark one
  gate(fr([-516.2,724.9],[-522.42,723.5]),{g:N.g,top:33.58,y0:28.91,y1:29.42,d:.08,w:.24,hw:.42,bars:4,col:BRZ});
  {const F=fr(N.tr,N.tl),L=F.L,tp=34.62;at(F,L/2);set(MAT.PLAIN,SIL);B.box(F,0,L,33.58,tp,-.35,.24,'ftblr');for(const s of[.06,.82,L-.72,L-.06])B.box(F,s-.07,s+.07,N.g,33.6,-.2,.24,'flr');for(const[s0,s1]of[[.13,.75],[L-.65,L-.13]]){B.M=B.mesh('clear');set(MAT.PLAIN,[150,176,170],13);for(const[y0,y1]of[[N.sill,28.4],[28.43,31],[31.03,33.58]])B.panel(F,s0,s1,y0,y1,.1);B.flag=0;at(F,L/2);set(MAT.GRANITE,GRAN);B.box(F,s0-.1,s1+.1,N.g-.3,N.sill,-.1,.2,'flrt');set(MAT.PLAIN,SIL);post(F.at(s0,0),F.at(s1,0))}}
  // ---------------------------------------------------------------- down the stairs
  const LTILE=[206,206,198];
  function shaft(W,F,u0,u1,v0,hs,g,o){const P=F.W,e=F.e,Z=W.L;sel(...P((u0+u1)/2,v0));topOf(g);const lv=s=>W.level(s);
    // side walls, white panels, a lit strip along their foot
    const C=[0,...W.pr.map(p=>p[0]),hs].filter((v,i,a)=>a.indexOf(v)===i).sort((a,b)=>a-b);
    for(const[u,sg]of[[u0,1],[u1,-1]]){const n=[F.r[0]*sg,F.r[1]*sg];for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],c=a>=hs-.01?LID:g+.02;pl(LTILE);const ya=Math.max(.45,1-(g-lv(a))*.07),yb=Math.max(.45,1-(g-lv(b))*.07);B.emis=a>6?40:0;face([P(u,v0+a,lv(a)-.3),P(u,v0+b,lv(b)-.3),P(u,v0+b,c),P(u,v0+a,c)],n,[ya*.8,yb*.8,yb,ya]);B.emis=0;
        if(!low){pl([150,150,146]);for(let s=a;s<b-.1;s+=1.5)face([P(u+sg*.005,v0+s,lv(s)),P(u+sg*.005,v0+s+.012,lv(s)),P(u+sg*.005,v0+s+.012,c),P(u+sg*.005,v0+s,c)],n)}}
      // parapet of dark stone with glass and a steel rail round the opening
      const c=P(u-sg*.1,v0+hs/2);set(MAT.GRANITE,[78,77,78]);bx(c[0],c[1],F.hd+90,hs,.2,g-.05,g+.16,'kt');B.M=B.mesh('clear');set(MAT.PLAIN,[150,176,170],13);{const a=P(u-sg*.1,v0,g+.16),b=P(u-sg*.1,v0+hs,g+.16);face([a,b,[b[0],b[1],g+1.05],[a[0],a[1],g+1.05]],n);B.flag=0;sel(...c);pl(STEEL,12);tube([a[0],a[1],g+1.08],[b[0],b[1],g+1.08],.028,6);post(a,b)}
      // handrail down the wall
      pl(STEEL,12);for(let i=0;i<W.pr.length-1;i++){const[a,ha]=W.pr[i],[b,hb]=W.pr[i+1];if(a<Z-.5)tube(P(u+sg*.09,v0+a,ha+.95),P(u+sg*.09,v0+Math.min(b,Z-.3),hb+.95),.024,5)}}
    // over the lower flight: the edge of the floor, its underside with lamps, the far wall with a sign
    {const a=P(u0,v0+hs),b=P(u1,v0+hs),E=[-e[0],-e[1]];pl(LTILE);face([[...a,LID],[...b,LID],[...b,g],[...a,g]],E);const A=P(u0-.2,v0+hs+.1),D=P(u1+.2,v0+hs+.1),c=lerp(A,D,.5);set(MAT.GRANITE,[78,77,78]);bx(c[0],c[1],F.hd,u1-u0+.4,.2,g-.05,g+.16,'kt');B.M=B.mesh('clear');set(MAT.PLAIN,[150,176,170],13);face([[...A,g+.16],[...D,g+.16],[...D,g+1.05],[...A,g+1.05]],E);B.flag=0;sel(...c);pl(STEEL,12);tube([...A,g+1.08],[...D,g+1.08],.028,6);post(A,D);
      const z0=P(u0,v0+Z),z1=P(u1,v0+Z);pl([150,150,146]);B.emis=20;face([[...a,LID],[...b,LID],[...z1,LID],[...z0,LID]],[0,0,-1],.5);pl([196,196,188]);B.emis=46;face([[...z0,HALL-.1],[...z1,HALL-.1],[...z1,LID],[...z0,LID]],E,.55);B.emis=0;
      const Fe=fr(F.r[0]*1>-9?P(u0,v0+hs-.02):a,P(u1,v0+hs-.02)),Fz=fr(z0,z1);for(const[G,y,w]of[[Fe,LID+.42,Math.min(3,u1-u0-.4)],[Fz,HALL+2.5,Math.min(4,u1-u0-.3)]]){at(G,G.L/2);pl(BAND);B.emis=34;const m=G.L/2,d=G===Fz?-.02:.0,q=G.at(m,1),s=(q[0]-G.at(m,0)[0])*-e[0]+(q[1]-G.at(m,0)[1])*-e[1]>0?1:-1;B.box(G,m-w/2,m+w/2,y-.16,y+.16,0,.06*s,'flrtb');B.emis=60;if(s>0)words(G,'Underground',m,y,.22,.07,[240,240,240],'hum')}B.emis=0;
      for(let s=hs+1;s<Z-.5;s+=2.2){const p=P((u0+u1)/2,v0+s);pl([255,250,238]);B.flag=6;B.emis=90;face([P(u0+.6,v0+s-.08,LID-.02),P(u1-.6,v0+s-.08,LID-.02),P(u1-.6,v0+s+.08,LID-.02),P(u0+.6,v0+s+.08,LID-.02)],[0,0,-1]);B.flag=0;B.emis=0;glow(p[0],p[1],LID-.2,.5)}}
  }
  const St=ctx.stepCol||[126,126,124];
  // south: 3.6 m of stairs, then two escalators between steel balustrades
  {const P=FS.W,cut=(a,b)=>well([[P(a,5.2),P(b,5.2)],[P(a,24),P(b,24)]],WS.pr);shaft(WS,FS,1.3,8.6,5.2,HS,S.g,{});topOf(S.g);stairs(cut(1.3,5.26),{step:St,nose:[214,206,170],floor:[120,120,118],dark:.1,e:0});
    const lv=s=>WS.level(s);pl([120,120,118]);for(const[u,w]of[[5.35,1.5],[7.0,1.5]]){const a=u+.15,b=u+w-.15;sel(...P(u,11));
      // moving steps with yellow edges
      const n=low?1:32,t=12.2/n;for(let i=0;i<n;i++){const s=i*t,h=lv(s+t);if(low){pl([64,66,68]);face([P(a,5.2,lv(0)),P(b,5.2,lv(0)),P(b,17.4,lv(12.2)),P(a,17.4,lv(12.2))],[FS.e[0]*.48,FS.e[1]*.48,.87]);continue}pl([58,60,62]);face([P(a,5.2+s,h),P(b,5.2+s,h),P(b,5.2+s,lv(s)),P(a,5.2+s,lv(s))],FS.e,.6);pl([92,94,96]);face([P(a,5.2+s,h),P(b,5.2+s,h),P(b,5.2+s+t,h),P(a,5.2+s+t,h)],[0,0,1],.8);pl([214,178,40]);face([P(a,5.2+s+t-.04,h+.002),P(b,5.2+s+t-.04,h+.002),P(b,5.2+s+t,h+.002),P(a,5.2+s+t,h+.002)],[0,0,1],.9)}
      pl([132,134,133]);face([P(a,4.2,S.g+.03),P(b,4.2,S.g+.03),P(b,5.2,S.g+.03),P(a,5.2,S.g+.03)],[0,0,1]);
      // steel balustrades with the black moving rail
      for(const c of[u+.02,u+w-.02]){const K=[[4.35,S.g],[5.2,S.g],[17.4,HALL],[18.3,HALL]];for(let i=0;i<3;i++){const[v0,h0]=K[i],[v1,h1]=K[i+1],lo=i?.0:0;pl([150,151,149]);for(const s of[-1,1])face([P(c+s*.14,v0,h0-.25+lo),P(c+s*.14,v1,h1-.25),P(c+s*.1,v1,h1+.9),P(c+s*.1,v0,h0+.9)],[FS.r[0]*s,FS.r[1]*s],[.7,.7,1,1]);pl(INK);face([P(c-.07,v0,h0+.96),P(c+.07,v0,h0+.96),P(c+.07,v1,h1+.96),P(c-.07,v1,h1+.96)],[0,0,1]);for(const s of[-1,1])face([P(c+s*.07,v0,h0+.88),P(c+s*.07,v1,h1+.88),P(c+s*.07,v1,h1+.96),P(c+s*.07,v0,h0+.96)],[FS.r[0]*s,FS.r[1]*s])}
        pl([150,151,149]);face([P(c-.14,4.35,S.g),P(c+.14,4.35,S.g),P(c+.1,4.35,S.g+.9),P(c-.1,4.35,S.g+.9)],[-FS.e[0],-FS.e[1]]);post(P(c,4.35),P(c,15))}
      pl([120,120,118]);face([P(u-.1,17.4,HALL+.002),P(u+w+.1,17.4,HALL+.002),P(u+w+.1,24,HALL+.002),P(u-.1,24,HALL+.002)],[0,0,1],.55)}
    // low stone wall beside the gate
    sel(...P(.9,3));set(MAT.GRANITE,[92,91,89]);{const c=P(.75,3.2);bx(c[0],c[1],FS.hd,.9,2.7,S.g-.05,27.1,'kt')}{const c=P(9.65,3.6);bx(c[0],c[1],FS.hd,.9,2.4,S.g-.05,27.1,'kt')}}
  // north: one broad stair along the east wall; beside it the lift in its white-tiled box and a grey stone pier
  {const P=FN.W;shaft(WN,FN,.45,3.25,3.6,HN,N.g,{});topOf(N.g);stairs(WN,{step:St,nose:[214,206,170],floor:[120,120,118],dark:.1,e:0});
    const LB=[[-518.45,719.5],[-520.75,719.05],[-519.2,712.95],[-516.9,712.1]],lt=29;LB.forEach((p,i)=>{const q=LB[(i+1)%4],F=fr(p,q,N.g-.1,lt,{res:.8}),L=F.L;at(F,L/2);B.bake=true;pl([226,228,218]);B.panel(F,0,L,N.g-.1,lt,0);B.bake=false;if(!low){pl([150,154,148]);for(let h=N.g+.9;h<lt;h+=.9)B.panel(F,0,L,h-.01,h+.01,.006);const m=Math.round(L/1.15);for(let k=1;k<m;k++)B.panel(F,L*k/m-.01,L*k/m+.01,N.g,lt,.006)}post(p,q);
      if(i===0){const c=L*.55;set(MAT.PLAIN,[150,142,126],12);B.box(F,c-.72,c+.72,N.g,27.75,0,.07,'flrt');pl([96,92,84]);B.panel(F,c-.56,c+.56,N.g+.03,27.55,.075);pl([24,24,26]);for(const s of[-.3,.3])B.panel(F,c+s-.15,c+s+.15,26.35,27.15,.08);pl([150,142,126]);B.panel(F,c-.01,c+.01,N.g+.03,27.55,.08);pl([240,240,236]);B.emis=40;B.box(F,c-.85,c+.85,27.85,28.15,0,.1,'flrtb');words(F,'Lift',c,28,.24,.11,[30,34,90],'hum');B.emis=0}});
    sel(-518.8,716);set(MAT.PLAIN,[150,150,146]);B.poly(LB,[],lt,1,ctx.triF);
    const PB=[[-520.72,722.95],[-522.22,722.6],[-521.85,721.1],[-520.35,721.45]];PB.forEach((p,i)=>{const q=PB[(i+1)%4],F=fr(p,q);at(F,F.L/2);set(MAT.GRANITE,[150,148,142]);B.panel(F,0,F.L,N.g-.1,28.75,0);post(p,q);if(i===0){pl([214,84,40]);B.panel(F,.25,.62,26.5,27.55,.012);pl([60,96,170]);B.panel(F,.28,.59,26.56,27,.016)}});sel(-521.3,722);set(MAT.GRANITE,[150,148,142]);B.poly(PB,[],28.75,1,ctx.triF);
    // ticket machines' yellow rail, and the sign hung under the band
    pl([222,186,40]);for(const[x,y]of[[-518.9,720.6],[-518.6,721.4]])tube([x,y,N.g],[x,y,N.g+1],.03,6,1)}
  // ---------------------------------------------------------------- seats: long pale blocks, their ends cut at a slant, the top a little wider than the foot
  SEATS.forEach((p,k)=>{const q=p,c=q.reduce((a,b)=>[a[0]+b[0]/q.length,a[1]+b[1]/q.length],[0,0]),hh=k?.5:.48;sel(...c);q.forEach((a,i)=>{const b=q[(i+1)%q.length],u=unit(a,b),n0=[u[1],-u[0]],m=lerp(a,b,.5),s=inside(q,m[0]+n0[0]*.05,m[1]+n0[1]*.05)?-1:1,n=[n0[0]*s,n0[1]*s],ga=GH(...a),gb=GH(...b),ka=[a[0]-n[0]*.14,a[1]-n[1]*.14],kb=[b[0]-n[0]*.14,b[1]-n[1]*.14];
      pl([168,163,151]);face([[...ka,ga-.1],[...kb,gb-.1],[...b,gb+hh],[...a,ga+hh]],[n[0],n[1],-.25],[.6,.6,1,1]);post(a,b)});
    pl([184,180,168]);B.poly(ccw(q),[],(x,y)=>GH(x,y)+hh,1,ctx.triF)});
  // ---- steel posts with a blue band
  for(const[x,y]of POSTS){const g=GH(x,y);sel(x,y);if(low){set(MAT.PLAIN,[178,180,180],12);B.lathe(x,y,[[.085,g-.05],[.085,g+1],[0,g+1.02]],6);pl([30,44,132]);B.lathe(x,y,[[.09,g+.66],[.09,g+.78]],6);ctx.colliders.push([x,y,.12]);continue}set(MAT.PLAIN,[178,180,180],12);B.lathe(x,y,[[.085,g-.05],[.085,g+.8]],low?6:10);pl([30,44,132]);B.lathe(x,y,[[.088,g+.66],[.088,g+.78]],low?6:10);set(MAT.PLAIN,[178,180,180],12);B.lathe(x,y,[[.085,g+.78],[.085,g+.98],[.06,g+1.02],[0,g+1.025]],low?6:10);ctx.colliders.push([x,y,.12])}
  // ---- black bins, and the tall signs with their roundels
  for(const[x,y]of[[-528.3,698.55],[-528.03,695.4]]){const g=GH(x,y);sel(x,y);pl([26,27,29]);B.lathe(x,y,[[.29,g-.05],[.32,g+.05],[.35,g+.72],[.33,g+.78],[.22,g+.76],[0,g+.74]],low?6:12);pl([60,62,64]);if(!low)B.lathe(x,y,[[.346,g+.6],[.349,g+.64]],12);ctx.colliders.push([x,y,.36])}
  {const[x,y]=[-525.5,675.6],g=GH(x,y);sel(x,y);pl([26,29,28]);bx(x,y,-78,.95,.5,g-.05,g+1.3,'kt');pl([38,42,40]);bx(x,y,-78,1,.55,g+1.3,g+1.34,'ktb');ctx.colliders.push([x,y,.5])}
  {const[x,y]=[-527.7,677.47],g=GH(x,y);sel(x,y);pl([22,23,25]);B.lathe(x,y,[[.13,g-.05],[.13,g+1.2],[.09,g+1.3],[.075,g+9.8],[0,g+9.85]],8);tube([x,y,g+9.6],[x+1.4,y+.3,g+9.95],.04,5);bx(x+1.6,y+.34,78,.3,.7,g+9.9,g+10.02,'ktb');glow(x+1.6,y+.34,g+9.8,.9);ctx.colliders.push([x,y,.15])}
  {const[x,y]=[-516.72,673.97],g=GH(x,y),hd=-10;sel(x,y);pl([24,25,28]);bx(x,y,hd,.3,.2,g-.05,28.35,'kt');ring(x,y,28.74,hd,.33,{solid:1});if(!low)for(const s of[1,-1]){const a=(hd+(s<0?180:0))*PI/180,n=[Math.sin(a),Math.cos(a)],t=[-n[1],n[0]],F=fr([x-t[0]*-.15+n[0]*.102,y-t[1]*-.15+n[1]*.102],[x-t[0]*.15+n[0]*.102,y-t[1]*.15+n[1]*.102]),q=F.at(.15,1),ok=(q[0]-x)*n[0]+(q[1]-y)*n[1]>0;const G=ok?F:fr(F.p[1],F.p[0]);at(G,.15);pl([92,96,98]);B.panel(G,.04,.26,26.5,27.8,.002);words(G,'Underground',.15,27.98,.1,.004,[240,240,240],'hum',.26)}ctx.colliders.push([x,y,.25])}
  {const[x,y]=[-525.6,724.85],g=GH(x,y),hd=254;sel(x,y);pl([24,25,28]);bx(x,y,hd,.52,.16,g-.05,28.66,'kt');ring(x,y,29.1,hd,.37,{solid:1});for(const s of[0,180]){const a=(hd+s)*PI/180,n=[Math.sin(a),Math.cos(a)],c=[x+n[0]*.095,y+n[1]*.095];pl([222,224,214]);B.emis=20;bx(c[0],c[1],hd+s,.42,.01,g+.75,g+1.65,'');B.emis=0}ctx.colliders.push(['w',x-.45,y,x+.45,y])}
  centrePoint(ctx);link(ctx);outernet(ctx);B.R=null;B.flag=0;B.emis=0;B.bake=false}
