// Landmarks, modelled to survey positions (footprints, column centres, roof ridges) from OpenStreetMap via Overture.
import{MAT,rng,Frame}from'./builder.js?v=426cac25';
import{glass,cornice,band,pediment,balustrade,column,pilaster,facade,styleOf}from'./facade.js?v=426cac25';

import{inPoly}from'./core.js?v=426cac25';
const PORT=[214,207,190],BRONZE=[62,72,62],GRAN=[176,170,162],LEADC=[132,140,146],GOLD=[206,160,64];
const cen=p=>{let x=0,y=0;for(const q of p){x+=q[0]/p.length;y+=q[1]/p.length}return[x,y]};
export function preHero(b,un){ // trim porticos out of footprints so walls sit behind the columns; returns true if the body goes through the normal building path
  const drop=k=>{const p=[],e=[],n=[];const P=un(b.p);P.forEach((q,i)=>{if(!k.includes(i)){p.push(Math.round(q[0]*100),Math.round(q[1]*100));e.push(b.e[i]);n.push(0)}});b.p=p;b.e=e;b.nh=n};
  if(b.hero==='ngallery'){drop([7,8,14,15,20,21].filter(i=>i));b.e=b.e.map((e,i)=>e);b.s='Q';b.f=2;b.h=15.6;return true}
  if(b.hero==='stmary'){drop([3,4,5,6]);b.e=b.e.map(()=>2);b.s='C';b.f=2;b.h=15.4;return true}
  if(b.hero==='stmartin'){b.p=[-299.8,-120.5,-257.9,-120.2,-258.1,-95.1,-299.8,-95.4].map(v=>Math.round(v*100));b.e=[2,2,2,2];b.nh=[0,0,0,0];b.s='C';b.f=2;b.h=14.6;return true}
  if(b.hero==='stpaulcg'){b.p=[-99.4,191.6,-86.8,173.9,-57.5,194.7,-70.1,212.4].map(v=>Math.round(v*100));b.e=[2,2,2,2];b.nh=[0,0,0,0];b.s='CB';b.f=1;b.h=10.4;return true}
  if(b.hero==='station'){b.p=[-159.4,-146.4,-197.2,-189.7,-179.6,-205,-141.8,-161.8].map(v=>Math.round(v*100));b.e=[2,2,1,2];b.nh=[0,0,0,0];b.s='H';b.f=6;b.h=26;return true}
  return false}
// ---- portico: front frame F (columns stand on it), depth back to the wall
function portico(B,F,o){
  const{h0,hc,r,dep}=o,L=F.L,h1=h0+hc,ent=o.ent??hc*.17,b=B.bake;B.m=o.mat??MAT.ASHLAR;B.c=o.col||PORT;B.bake=true;
  const e=r*1.5;
  if(o.pod)B.box(F,-e,L+e,o.pod,h0,-dep,e*.9,'flrt');
  if(o.steps){const n=o.steps,t=(h0-o.pod)/n;for(let i=0;i<n;i++)B.box(F,-e-(i+1)*.0,L+e,o.pod-.3,h0-(i+1)*t,e*.9,e*.9+(i+1)*.34,'flrt')}
  for(const s of o.at)column(B,F,s,0,r,h0+r*.3,h1,{order:o.order||'cor',seg:o.seg||16});
  if(o.back)for(const s of o.back)column(B,F,s,-dep*.52,r,h0+r*.3,h1,{order:o.order||'cor',seg:12});
  if(o.anta)for(const s of[0,L]){B.box(F,s-r,s+r,h0,h1,-dep,-dep+.5,'flr')}
  B.box(F,-r*1.05,L+r*1.05,h1,h1+ent*.62,-dep,r*1.0,'flrb');B.box(F,-r*1.0,L+r*1.0,h1+ent*.55,h1+ent,-dep,r*.95,'flr');
  B.mould(F,-r*1.05,L+r*1.05,[[r*1.0,h1+ent*.3],[r*1.12,h1+ent*.33],[r*1.12,h1+ent*.38],[r*1.0,h1+ent*.4]],{m0:0,m1:0});
  const cx=ent*.42,y=h1+ent;if(o.text)o.text(F,h1+ent*.42,h1+ent*.95,r*1.0);
  const a=F.at(-r,r),d=F.at(-r,-dep),c=F.at(L+r,r),g=F.at(L+r,-dep);
  for(const[P,Q]of[[d,a],[c,g]]){const S=new Frame([[P[0],P[1]],[Q[0],Q[1]]],P===d?0:1,P===d?1:0);S.R=null;B.mould(S,0,S.L,[[0,y-.05],[cx*.5,y+cx*.2],[cx,y+cx*.5],[cx,y+cx*.8],[0,y+cx*.9]],{m0:P===d?0:1,m1:P===d?1:0})}
  pediment(B,F,-r-cx,L+r+cx,y,cx,r,false,o.rise??L*.19);
  // dentils under raking cornice
  const rise=(o.rise??L*.19),W=L+2*(r+cx),yb=y+cx*.5,mid=L/2;
  B.m=o.roof??MAT.LEAD;B.c=o.roofc||LEADC;const z=yb+rise+cx*.42,lo=yb+cx*.42;
  B.q(F,[-r-cx,lo,r+cx],[mid,z,r+cx],[mid,z,-dep-(o.over||0)],[-r-cx,lo,-dep-(o.over||0)],[-.36,.93,0],'t');B.q(F,[L+r+cx,lo,r+cx],[mid,z,r+cx],[mid,z,-dep-(o.over||0)],[L+r+cx,lo,-dep-(o.over||0)],[.36,.93,0],'t');
  B.bake=b
}
// ---- polygonal tower stages
function tower(B,x,y,rot,st){
  for(const s of st){const n=s.n||4,k=Math.tan(Math.PI/n),hw=s.r*k;B.m=s.mat??MAT.ASHLAR;B.c=s.c||PORT;
    for(let i=0;i<n;i++){const a=rot+i*2*Math.PI/n,nx=Math.cos(a),ny=Math.sin(a),tx=-ny,ty=nx;const F=new Frame([[x+nx*s.r-tx*hw,y+ny*s.r-ty*hw],[x+nx*s.r+tx*hw,y+ny*s.r+ty*hw]],k,k);F.R=null;const L=F.L;B.bake=true;
      if(s.op){const w=s.op.w*L,a0=(L-w)/2,a1=a0+w,c0=s.h0+s.op.y*(s.h1-s.h0),c1=c0+s.op.h*(s.h1-s.h0),ar=s.op.sq?0:w/2;B.panel(F,0,L,s.h0,c0);B.panel(F,0,L,c1,s.h1);B.panel(F,0,a0,c0,c1);B.panel(F,a1,L,c0,c1);
        const m=8;if(ar)for(let j=0;j<m;j++){const t=Math.PI*(m-j)/m,u=Math.PI*(m-j-1)/m,cx=L/2,p=[cx+Math.cos(t)*ar,c1-ar+Math.sin(t)*ar],q=[cx+Math.cos(u)*ar,c1-ar+Math.sin(u)*ar];B.q(F,[p[0],p[1],0],[q[0],q[1],0],[q[0],c1,0],[p[0],c1,0],[0,0,1])}
        B.bake=false;B.q(F,[a0,c0,0],[a0,c0,-.5],[a0,c1-ar,-.5],[a0,c1-ar,0],[1,0,0],'s',[.8,.4,.4,.8]);B.q(F,[a1,c0,0],[a1,c0,-.5],[a1,c1-ar,-.5],[a1,c1-ar,0],[-1,0,0],'s',[.8,.4,.4,.8]);
        const C=B.c;B.c=s.op.c||[34,34,34];B.m=MAT.PLAIN;B.panel(F,a0-.02,a1+.02,c0,c1,-.45,[.4,.4,.3,.3]);if(!s.op.c){B.c=[70,68,62];for(let q=c0+.3;q<c1-.1;q+=.42)B.box(F,a0,a1,q,q+.09,-.44,-.2,'fb')}B.c=C;B.m=s.mat??MAT.ASHLAR;
        for(const[e,f]of[[a0-.22,a0],[a1,a1+.22]])B.box(F,e,f,c0,c1-ar,0,.09,'flr');if(ar)B.box(F,L/2-.16,L/2+.16,c1-.05,c1+.45,0,.18,'flrb')}
      else B.panel(F,0,L,s.h0,s.h1);
      B.bake=false;
      if(s.pil){const w=s.pil;for(const c of n===4?[w*.7,w*2,L-w*2,L-w*.7]:[w*.55,L-w*.55])pilaster(B,F,c,w,s.h0,s.h1,.22,1)}
      if(s.cols){const r=s.cols;for(const c of[r*1.6,L-r*1.6]){const F2=F;column(B,F2,c,r*1.5,r,s.h0+r*.3,s.h1,{order:'cor',seg:8});}B.box(F,0,L,s.h1-.02,s.h1+.35,0,r*2.6,'flrb')}
      if(s.clock){const R=s.clock,cy=s.ch??(s.h0+s.h1)/2;B.m=MAT.PLAIN;B.c=s.cc||[30,42,74];disc(B,F,L/2,cy,.12,R*1.12,24,GOLD);disc(B,F,L/2,cy,.14,R,24,s.cc||[30,42,74],s.ce||0);B.c=GOLD;for(let i=0;i<12;i++){const t=i*Math.PI/6;const p=[L/2+Math.sin(t)*R*.84,cy+Math.cos(t)*R*.84];B.box(F,p[0]-R*.045,p[0]+R*.045,p[1]-R*.09,p[1]+R*.09,.14,.17,'f')}
        B.c=s.ce?[20,20,24]:GOLD;hand(B,F,L/2,cy,R*.5,2.1,R*.07);hand(B,F,L/2,cy,R*.8,.55,R*.045);B.m=s.mat??MAT.ASHLAR;B.c=s.c||PORT}
      cornice(B,F,0,L,s.h1,s.cor??.5,0,{dent:(s.cor??.5)>.5});if(s.bal)balustrade(B,F,0,L,s.h1+(s.cor??.5),1,-.3,0,{pier:9});
      if(s.urn){const p=F.at(0,-.3);urn(B,p[0],p[1],s.h1+(s.cor??.5),s.urn)}}
    const P=[];for(let i=0;i<n;i++){const a=rot+(i+.5)*2*Math.PI/n,R=s.r/Math.cos(Math.PI/n);P.push([x+Math.cos(a)*R,y+Math.sin(a)*R])}B.m=MAT.LEAD;const C=B.c;B.c=LEADC;B.poly(P,[],s.h1+(s.cor??.5)-.02,1,TRI);B.c=C}
}
let TRI;
function disc(B,F,s,h,d,R,n,c,em=0){const C=B.c;B.c=c;B.emis=em;const z=B.fv(F,s,h,d,0,0,1,0,0,1),id=[];for(let i=0;i<n;i++){const t=i*2*Math.PI/n;id.push(B.fv(F,s+Math.cos(t)*R,h+Math.sin(t)*R,d,0,0,1,0,0,1))}for(let i=0;i<n;i++)B.tri(z,id[i],id[(i+1)%n]);B.c=C;B.emis=0}
function hand(B,F,s,h,l,t,w){const c=Math.sin(t),q=Math.cos(t),d=.18,P=[[s-q*w-c*l*.15,h+c*w-q*l*.15],[s+q*w-c*l*.15,h-c*w-q*l*.15],[s+q*w*.3+c*l,h-c*w*.3+q*l],[s-q*w*.3+c*l,h+c*w*.3+q*l]].map(p=>[p[0],p[1],d]);B.q(F,...P,[0,0,1])}
export function urn(B,x,y,h,s=1){B.lathe(x,y,[[.3,h],[.3,h+.3],[.12,h+.4],[.16,h+.5],[.36,h+.85],[.34,h+1.05],[.4,h+1.1],[.14,h+1.25],[.05,h+1.5],[0,h+1.52]].map(p=>[p[0]*s,h+(p[1]-h)*s]),8)}
const plinth=(B,x,y,h0,w,l,H,head,c=GRAN)=>{const a=head*Math.PI/180,tx=Math.cos(a),ty=-Math.sin(a),nx=Math.sin(a),ny=Math.cos(a);B.m=MAT.GRANITE;B.c=c;const q=(s,t)=>[x+tx*s*w/2+nx*t*l/2,y+ty*s*w/2+ny*t*l/2],P=[q(-1,-1),q(1,-1),q(1,1),q(-1,1)];for(let i=0;i<4;i++){const F=new Frame([P[i],P[(i+1)%4]],1,1);F.R=null;B.bake=true;B.panel(F,0,F.L,h0+H*.14,h0+H*.88);B.mould(F,0,F.L,[[.3,h0-.3],[.3,h0+H*.08],[.12,h0+H*.13],[0,h0+H*.14]]);B.bake=false;B.mould(F,0,F.L,[[0,h0+H*.88],[.1,h0+H*.9],[.22,h0+H*.95],[.22,h0+H]])}
  const g=P.map((p,i)=>{const d=.24;return q([-1,1,1,-1][i]*(1+d*2/w),[-1,-1,1,1][i]*(1+d*2/l))});B.poly(g,[],h0+H,1,TRI)};
export function heroes(ctx){
  const{B,D,GH,raw,un,triF}=ctx;TRI=triF;const H=Object.fromEntries(D.b.filter(b=>b.hero).map(b=>[b.hero,b])),hp=D.hp;B.flag=0;B.ao=1;
  const set=(k,x,y,h,hd,s=1)=>(ctx.statues??=[]).push({k,x,y,h,hd,s});
  const plane=(F,hb,H,res=.5)=>{F.R=B.rect(F.L,H,res);F.R.y0=hb;F.R.pts=F.p;return F};
  // ================= National Gallery
  {const g=GH(-394,-145),col=hp.ng.filter(q=>q.h===13).map(q=>cen(un(q.p)));B.sel(-394,-130,'hero');
    const mkP=(a,b,pts,r,o)=>{const F=plane(new Frame([a,b]),g-.5,20);const at=[],bk=[];for(const p of pts){const s=(p[0]-F.ax)*F.tx+(p[1]-F.ay)*F.ty,d=(p[0]-F.ax)*F.nx+(p[1]-F.ay)*F.ny;(Math.abs(d)<1?at:bk).push(s)}portico(B,F,{at,r,h0:g+2.6,hc:10.4,pod:g-.4,ent:2,order:'cor',...o})};
    const main=col.filter(p=>p[0]>-405&&p[0]<-383),fr=main.filter(p=>(p[1]+138)-(p[0]+403)*.262<1.2);const s=[...fr].sort((a,b)=>a[0]-b[0]);
    mkP(s[0],s[s.length-1],s,.62,{dep:7.2,rise:3.7,back:[.0,19]});
    // flanking stairs up to the portico floor, as on the real terrace front
    {const F=new Frame([s[0],s[s.length-1]]);F.R=null;B.m=MAT.ASHLAR;B.c=PORT;B.bake=true;for(const e of[-1,1])for(let i=0;i<16;i++){const x0=e<0?-1.4-(i+1)*.36:F.L+1.4+i*.36;B.box(F,x0,x0+.36,g-.3,g+2.6-(i+1)*.163,-2.6,.4,'flrt')}
      B.box(F,-7.4,-1,g-.3,g+.9,.4,.75,'flrt');B.box(F,F.L+1,F.L+7.4,g-.3,g+.9,.4,.75,'flrt');B.bake=false}
    for(const c of[-426,-365]){const q=col.filter(p=>Math.abs(p[0]-c)<8).sort((a,b)=>a[0]-b[0]);B.sel(c,-127,'hero');mkP(q[0],q[q.length-1],q,.55,{dep:3.3,rise:1.6,ent:1.9,anta:false})}
    B.sel(-396,-125,'hero');const t=g+15.6;B.bake=true;tower(B,-396.3,-125.7,.26,[{n:8,r:5.2,h0:t-1,h1:t+5.4,op:{w:.42,y:.25,h:.6},pil:.5,cor:.7}]);B.m=MAT.LEAD;B.c=LEADC;B.lathe(-396.3,-125.7,[[5.5,t+6],[5.2,t+6.7],[5.0,t+7.6],[4.4,t+9.2],[3.3,t+10.7],[1.9,t+11.7],[1.1,t+12],[1.1,t+13.6],[1.35,t+13.7],[.9,t+14.6],[.2,t+15.2],[.06,t+16.8],[0,t+16.8]],20);
    for(const[x,y]of[[-446.8,-136.1],[-347.1,-109.5]]){B.sel(x,y,'hero');tower(B,x,y,.26,[{n:8,r:1.85,h0:t-.5,h1:t+3.6,op:{w:.55,y:.2,h:.7},cor:.35}]);B.m=MAT.LEAD;B.c=LEADC;B.lathe(x,y,[[2.1,t+3.9],[1.95,t+4.6],[1.5,t+5.6],[.8,t+6.2],[.25,t+6.5],[.12,t+7.6],[0,t+7.6]],14)}B.bake=false}
  // ================= St Martin-in-the-Fields
  {const x0=-307.2,g=GH(-311,-108),F=plane(new Frame([[x0+1.1,-98.6],[x0+1.1,-117.6]]),g-.5,24);B.sel(-303,-108,'hero');const n=6,L=F.L;
    portico(B,F,{at:[...Array(n)].map((_,i)=>L*i/(n-1)),r:.68,h0:g+1.7,hc:10.6,pod:g-.3,ent:2.3,dep:6.6,rise:3.9,steps:10,order:'cor',back:[0,L]});
    const t=g+14.6,cx=-293.2,cy=-108;B.sel(cx,cy,'hero');
    tower(B,cx,cy,0,[{r:4.6,h0:t-1,h1:t+7.2,op:{w:.3,y:.3,h:.52},pil:.7,cor:.75,mat:MAT.RUSTIC,urn:1.1},{r:4.15,h0:t+7.9,h1:t+17.2,op:{w:.36,y:.16,h:.66},pil:.72,cor:.8,urn:1.3},{r:3.6,h0:t+18,h1:t+22,clock:1.45,cor:.55,cc:[24,40,86]},{n:8,r:2.75,h0:t+22.5,h1:t+29.4,op:{w:.55,y:.1,h:.76,c:[62,66,70]},pil:.34,cor:.55}]);
    B.m=MAT.ASHLAR;B.c=PORT;B.bake=true;const s=t+30;B.lathe(cx,cy,[[2.7,s],[2.55,s+.6],[2.0,s+1.8],[1.72,s+3.4],[1.3,s+7],[.72,s+12],[.34,s+14.6],[.42,s+14.9],[.2,s+15.2]],8,{a0:Math.PI/8,a1:Math.PI/8+2*Math.PI});for(let i=0;i<8;i+=2)for(const[q,r]of[[4.4,1.5],[8.2,1.06]]){const a=i*Math.PI/4;B.m=MAT.PLAIN;B.c=[40,42,44];B.lathe(cx+Math.cos(a)*r*.93,cy+Math.sin(a)*r*.93,[[0,s+q-.55],[.28,s+q-.2],[.28,s+q+.2],[0,s+q+.55]],8)}
    B.m=MAT.PLAIN;B.c=GOLD;B.lathe(cx,cy,[[0,s+15.1],[.42,s+15.4],[.5,s+15.8],[.3,s+16.2],[.06,s+16.3],[.05,s+18],[0,s+18]],10);B.bake=false;const vF=new Frame([[cx-.9,cy],[cx+.7,cy]]);vF.R=null;B.box(vF,0,1.6,s+17.2,s+17.55,-.03,.03,'flrtb');
    // giant pilasters along the nave
    for(const[a,b]of[[[-299.8,-120.5],[-257.9,-120.2]],[[-258.1,-95.1],[-299.8,-95.4]]]){const G=new Frame([a,b]);G.R=null;B.sel(-280,-108,'hero');B.m=MAT.ASHLAR;B.c=PORT;for(let i=0;i<=8;i++)pilaster(B,G,.6+(G.L-1.2)*i/8,1.0,g+1.2,g+13.6,.3,1)}}
  // ================= St Mary le Strand
  {const ux=.853,uy=.522,wx=388.15,wy=258.95,g=GH(382,256),t=g+15.4;B.sel(388,259,'hero');
    // semicircular Ionic porch
    B.m=MAT.ASHLAR;B.c=PORT;B.bake=true;const R=2.9,an=Math.atan2(-uy,-ux);const P=[];for(let i=0;i<=12;i++){const a=an-Math.PI/2+Math.PI*i/12;P.push([wx+Math.cos(a)*(R+.5),wy+Math.sin(a)*(R+.5)])}const F=new Frame(P,0,0);F.R=null;
    for(let i=0;i<4;i++){const Q=[];for(let j=0;j<=12;j++){const a=an-Math.PI/2+Math.PI*j/12,r=R+.6+(4-i)*.32;Q.push([wx+Math.cos(a)*r,wy+Math.sin(a)*r])}const G=new Frame(Q);G.R=null;B.panel(G,0,G.L,g-.4,g+.16*(i+1));B.poly(Q,[],g+.16*(i+1),1,triF)}
    for(let i=0;i<6;i++){const a=an-Math.PI/2+Math.PI*(i+.5)/6;const c=new Frame([[wx+Math.cos(a)*R-Math.sin(a)*-1,wy+Math.sin(a)*R-Math.cos(a)],[wx+Math.cos(a)*R+Math.sin(a)*-1,wy+Math.sin(a)*R+Math.cos(a)]]);c.R=null;column(B,c,1,0,.3,g+.75,g+6.2,{order:'ion',seg:12})}
    B.panel(F,0,F.L,g+6.2,g+7);cornice(B,F,0,F.L,g+7,.5);B.poly(P,[],g+6.2,-1,triF);B.m=MAT.LEAD;B.c=LEADC;B.lathe(wx,wy,[[3.4,g+7.4],[3.1,g+8.3],[2.3,g+9.2],[1.2,g+9.8],[.3,g+10],[.35,g+10.5],[0,g+11.2]],20);
    // west pediment and Gibbs steeple
    const cx=wx+ux*4.2,cy=wy+uy*4.2,rot=Math.atan2(uy,ux);B.sel(cx,cy,'hero');
    tower(B,cx,cy,rot,[{r:3.0,h0:t-1,h1:t+3.6,cor:.5,urn:.9,clock:.95},{r:2.5,h0:t+4.1,h1:t+11,op:{w:.4,y:.1,h:.76},cols:.26,cor:.6,urn:.8},{r:1.9,h0:t+12,h1:t+18,op:{w:.4,y:.1,h:.76},cols:.2,cor:.5,urn:.7},{r:1.4,h0:t+18.9,h1:t+22.6,op:{w:.42,y:.1,h:.76},pil:.26,cor:.4,urn:.5}]);
    B.m=MAT.LEAD;B.c=LEADC;B.bake=true;const s=t+23;B.lathe(cx,cy,[[1.35,s],[1.3,s+.6],[.9,s+1.5],[.5,s+2.1],[.4,s+3.4],[.62,s+3.6],[.3,s+4.4],[.08,s+5],[.05,s+7.2],[0,s+7.2]],12);B.c=GOLD;B.m=MAT.PLAIN;B.lathe(cx,cy,[[0,s+5],[.3,s+5.3],[0,s+5.6]],10);B.bake=false}
  // ================= Nelson's Column
  {const x=-369.5,y=-227.4,g=GH(x,y)-.1,rot=.258;B.sel(x,y,'hero');B.bake=true;let rel=0;const sq=(hw,h0,h1,c=GRAN,m=MAT.GRANITE,mo)=>{B.m=m;B.c=c;for(let i=0;i<4;i++){const a=rot+i*Math.PI/2,nx=Math.cos(a),ny=Math.sin(a);const F=new Frame([[x+nx*hw+ny*hw,y+ny*hw-nx*hw],[x+nx*hw-ny*hw,y+ny*hw+nx*hw]],1,1);F.R=null;B.panel(F,0,2*hw,h0,h1);if(mo)mo(F)}const P=[0,1,2,3].map(i=>{const a=rot+Math.PI/4+i*Math.PI/2;return[x+Math.cos(a)*hw*1.4142,y+Math.sin(a)*hw*1.4142]});B.poly(P,[],h1,1,triF)};
    sq(8.6,g-.5,g+1.7);sq(5.15,g+1.7,g+2.7);sq(4.36,g+2.7,g+3.7);sq(3.58,g+3.7,g+4.7);
    sq(2.58,g+4.7,g+13,[172,166,156],MAT.GRANITE,F=>{const L=F.L;B.mould(F,0,L,[[.35,g+4.7],[.35,g+5.1],[.1,g+5.4],[0,g+5.5]]);B.mould(F,0,L,[[0,g+11.8],[.2,g+12],[.55,g+12.4],[.55,g+12.8],[0,g+13]]);const mid=F.at(L/2,.02);set('relief'+(rel++),mid[0],mid[1],g+8.25,Math.atan2(F.nx,F.ny)*180/Math.PI,1);B.c=[178,172,160];for(let k=0;k<15;k++){const s0=.05+k*(L-.1)/15;B.box(F,s0,s0+.2,g+11.72,g+11.98,0,.17,'flrb')}B.m=MAT.GRANITE;B.c=[172,166,156]});
    B.m=MAT.PLAIN;B.c=[178,170,156];const nfl=20;{ // fluted shaft
      const rows=[];const z=[[2.0,14],[2.0,14.3],[1.85,14.5],[1.78,14.9],[1.62,15.1]];B.lathe(x,y,[[2.1,g+13],...z.map(q=>[q[0],g+q[1]])],24);
      const seg=nfl*4,hs=[15.1,22,29,36,42.3];for(const h of hs){const r=1.62*(1-.14*((h-15.1)/27.2)**1.6),row=[];for(let i=0;i<=seg;i++){const t=i*2*Math.PI/seg,f=Math.cos(t*nfl),R=r-.075*(f*.5+.5),dn=-.62*Math.sin(t*nfl);const nx=Math.cos(t)-Math.sin(t)*-dn*-1,ny=Math.sin(t)+Math.cos(t)*-dn*-1,l=Math.hypot(nx,ny);row.push(B.v(x+Math.cos(t)*R,y+Math.sin(t)*R,g+h,nx/l,ny/l,0,t*r,h,1/2048,1/2048,1-.35*(f*.5+.5)))}rows.push(row)}
      for(let j=0;j<4;j++)for(let i=0;i<seg;i++){B.tri(rows[j][i],rows[j][i+1],rows[j+1][i+1]);B.tri(rows[j][i],rows[j+1][i+1],rows[j+1][i])}
      B.c=[62,62,56];B.lathe(x,y,[[1.36,g+42.3],[1.28,g+43.6],[1.36,g+44.8],[1.75,g+45.45]],24);for(let i=0;i<4;i++)set('capital',x,y,g+42.3,90-(rot+i*Math.PI/2)*180/Math.PI,1);
      // abacus with hollowed sides and clipped corners
      {const slab=(R,d,h0,h1)=>{const P=[];for(let i=0;i<4;i++){const a=rot+i*Math.PI/2,nx=Math.cos(a),ny=Math.sin(a),w=R-.24;for(let k=0;k<=8;k++){const t=k/4-1,q=R-d*(1-t*t);P.push([x+nx*q-ny*w*t,y+ny*q+nx*w*t])}}const F=new Frame([...P,P[0]],0,0);F.R=null;B.panel(F,0,F.L,h0,h1);B.poly(P,[],h1,1,triF);B.poly(P,[],h0,-1,triF)};B.m=MAT.GRANITE;B.c=[150,145,136];slab(2.16,.52,g+45.42,g+45.62);B.c=[172,166,156];slab(2.30,.52,g+45.62,g+46)}
      B.m=MAT.PLAIN;B.c=[172,166,156];B.lathe(x,y,[[1.2,g+46],[1.2,g+47],[1.05,g+47.2],[1.05,g+48],[1.2,g+48.08],[1.17,g+48.12]],24);B.poly([...Array(24)].map((_,i)=>[x+Math.cos(i*Math.PI/12)*1.175,y+Math.sin(i*Math.PI/12)*1.175]),[],g+48.12,1,triF)}
    set('nelson',x,y,g+47.94,194,2.8);
    for(const[ax,ay]of[[-383.6,-219.2],[-377.3,-241.3],[-355.3,-235.6],[-361.3,-213]]){const dx=ax-x,dy=ay-y,l=Math.hypot(dx,dy),hd=Math.atan2(dx,dy)*180/Math.PI,px=x+dx/l*12.6,py=y+dy/l*12.6;plinth(B,px,py,g-.1,2.9,7.2,3.1,hd,[164,158,150]);set('lion',px,py,g+2.98,hd,1)}
    ctx.colliders.push([x,y,9.4])}
  // ================= Trafalgar Square: fountains, retaining walls, stairs, plinths
  {const W=[D.fo[1],D.fo[3]];for(const w of W){const p=w.slice(0,-1);let A=0;p.forEach((q,i)=>{const n=p[(i+1)%p.length];A+=q[0]*n[1]-n[0]*q[1]});if(A<0)p.reverse();const[cx,cy]=cen(p),g=GH(cx,cy);B.sel(cx,cy,'hero');B.m=MAT.GRANITE;B.c=[170,166,160];B.bake=true;
      const ins=k=>p.map(q=>{const dx=q[0]-cx,dy=q[1]-cy,l=Math.hypot(dx,dy);return[q[0]-dx/l*k,q[1]-dy/l*k]});const In=ins(.55),Ot=ins(-.12);
      const sk=(P,Q,h0,h1,ao)=>{for(let i=0;i<P.length;i++){const j=(i+1)%P.length,F=new Frame([P[i],P[j]]);F.R=null;const ex=F.tx,ey=F.ty;const run=(P[i][0]-Q[i][0])*F.nx+(P[i][1]-Q[i][1])*F.ny,l=Math.hypot(run,h1-h0)||1,nh=run/l,no=(h1-h0)/l;const v=(q,h)=>B.v(q[0],q[1],h,F.nx*no,F.ny*no,nh,q[0]*ex+q[1]*ey,h+q[0]*F.nx+q[1]*F.ny,1/2048,1/2048,ao);const a=v(P[i],h0),b=v(P[j],h0),c=v(Q[j],h1),d=v(Q[i],h1);B.tri(a,b,c);B.tri(a,c,d)}};
      sk(p,p,g-.2,g+.5,.9);sk(Ot,Ot,g+.5,g+.68,1);sk(Ot,In,g+.68,g+.681,1);{const r=[...In].reverse();sk(r,r,g-.1,g+.68,.7)}B.bake=false;
      B.flag=8;B.m=MAT.PLAIN;B.c=[56,104,112];B.poly(In,[],g+.44,1,triF);B.flag=0;
      // Lutyens' centrepiece: moulded drum on an eight-sided foot, a small bowl under a great one, stained by the water
      B.m=MAT.PLAIN;B.bake=true;B.c=[168,146,114];for(let i=0;i<8;i++)B.lathe(cx,cy,[[4.75,g+.2],[4.75,g+.62],[4.56,g+.70]],1,{a0:.26+(i+.5)*Math.PI/4,a1:.26+(i+1.5)*Math.PI/4});{const P=[...Array(8)].map((_,i)=>{const a=.26+Math.PI/8+i*Math.PI/4;return[cx+Math.cos(a)*4.56,cy+Math.sin(a)*4.56]});B.poly(P,[],g+.7,1,triF)}
      const rr=rng(cx>-380?5:8),stain=(c,P,n)=>{let w=0;for(let i=0;i<n;i++){w=w*.45+(rr()-.42)*.9;const k=1-.42*Math.max(-.4,Math.min(1,w)),o=Math.min(1,Math.max(0,w+.5));B.c=c.map((q,j)=>Math.max(20,Math.min(255,q*k*[1,1-.07*o,1-.22*o][j])));B.lathe(cx,cy,P,2,{a0:i*2*Math.PI/n,a1:(i+1)*2*Math.PI/n})}};
      stain([164,138,104],[[4.22,g+.68],[4.24,g+.86],[4.10,g+.98],[3.98,g+1.04],[3.92,g+1.30],[3.92,g+1.58],[4.02,g+1.62],[4.06,g+1.72],[3.98,g+1.78],[3.96,g+1.98],[4.08,g+2.06],[4.18,g+2.18],[4.18,g+2.34],[4.08,g+2.42],[3.72,g+2.42],[3.62,g+2.30]],26);
      stain([138,102,68],[[1.05,g+2.2],[1.0,g+2.5],[.62,g+2.72],[.52,g+2.95],[.60,g+3.10],[1.15,g+3.24],[1.52,g+3.42],[1.60,g+3.54],[1.54,g+3.58],[1.35,g+3.47],[.6,g+3.42],[.50,g+3.62],[.46,g+3.90],[.58,g+4.06],[1.30,g+4.22],[2.05,g+4.48],[2.34,g+4.72],[2.40,g+4.86],[2.33,g+4.92],[2.10,g+4.80],[.5,g+4.72],[.22,g+4.85],[.16,g+5.02],[0,g+5.04]],22);B.bake=false;
      B.flag=8;B.c=[90,140,144];const ring=(R,h)=>B.poly([...Array(28)].map((_,i)=>[cx+Math.cos(i*Math.PI/14)*R,cy+Math.sin(i*Math.PI/14)*R]),[],h,1,triF);ring(3.72,g+2.36);ring(1.45,g+3.53);ring(2.24,g+4.87);B.flag=0;
      for(let i=0;i<2;i++){const a=.26+i*Math.PI;set(i?'mermaid':'triton',cx+Math.cos(a)*9.4,cy+Math.sin(a)*9.4,g+.45,-90-a*180/Math.PI,1.12)}
      ctx.colliders.push([cx,cy,14.1]);(ctx.fount??=[]).push([cx,cy,g])}
    const S=D.basin,wall=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.3)return;const F0=plane(new Frame([a,b]),8.5,6,.5);/* faces into the square */const n=Math.max(1,Math.round(L/6));for(let i=0;i<n;i++){const s0=F0.L*i/n,s1=F0.L*(i+1)/n,m=F0.at((s0+s1)/2,-1.2),h=raw(m[0],m[1]),fl=GH(...F0.at((s0+s1)/2,.6));if(h-fl<.35)continue;B.sel(m[0],m[1],'hero');B.m=MAT.ASHLAR;B.c=[186,178,164];B.bake=true;B.panel(F0,s0,s1,fl-.3,h+.05);B.bake=false;B.box(F0,s0,s1,fl-.2,fl+.35,0,.12,'ft');B.box(F0,s0,s1,h-.05,h+.2,-.5,.14,'ftb');
        balustrade(B,F0,s0,s1,h+.18,.95,-.42,-.02,{pier:6});B.c=[170,164,152];B.box(F0,s0,s1,fl,fl+.46,.12,.62,'ftlr');
        ctx.colliders.push(['w',...F0.at(s0,0).slice(0,2),...F0.at(s1,0).slice(0,2)])}};
    for(let i=0;i<S.length;i++){if(i===3||i===4||i===5)continue;const a=S[i],b=S[(i+1)%S.length];wall(a,b)}wall(S[3],S[4]);wall(S[5],S[6]);
    {const A=D.steps[1],Bt=D.steps[0],C=D.steps[2],hi=raw(A[0]-1,A[1]+3),n=20;B.sel(-386,-163,'hero');const wx=C[0]-A[0],wy=C[1]-A[1],dx=Bt[0]-A[0],dy=Bt[1]-A[1];B.m=MAT.ASHLAR;B.c=[182,176,164];B.bake=true;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,h=hi-(hi-9.4)*(i+1)/n+ (hi-9.4)/n;const p=t=>[A[0]+dx*t,A[1]+dy*t],a=p(t1),F=new Frame([a,[a[0]+wx,a[1]+wy]]);F.R=null;const run=Math.hypot(dx,dy)/n;B.q(F,[0,h-(hi-9.4)/n,0],[F.L,h-(hi-9.4)/n,0],[F.L,h,0],[0,h,0],[0,0,1],'f',[.6,.6,1,1]);B.q(F,[0,h,0],[F.L,h,0],[F.L,h,-run],[0,h,-run],[0,1,0],'t',[1,1,.75,.75])}
      for(const e of[A,C]){const q=[e[0]+dx,e[1]+dy],F=new Frame(e===A?[e,q]:[q,e]);F.R=null;const G=new Frame([F.p[1],F.p[0]]);G.R=null;for(const f of[F,G])B.panel(f,0,f.L,9,hi+1.05,.25);B.box(F,0,F.L,hi+.9,hi+1.1,-.3,.3,'flrtb')}B.bake=false;ctx.stepsTop=hi}
    // plinths: George IV (NE), empty plinth (NW), Havelock & Napier to the south
    const pl=(x,y,w,l,H,hd)=>{const g=GH(x,y);B.sel(x,y,'hero');plinth(B,x,y,g,w,l,H,hd);ctx.colliders.push([x,y,Math.max(w,l)/2+.4]);return g+H};
    let h=pl(-341.5,-152.6,2.6,4.8,4.6,194);set('george',-341.5,-152.6,h,194,1.4);pl(-429,-174.6,2.6,4.8,4.6,194);
    for(const[k,x,y,hd]of[['havelock',-411.5,-236.5,165],['napier',-341,-227.5,205]]){plinth(B,x,y,GH(x,y),1.75,1.75,.42,hd);const H=k==='havelock';h=pl(x,y,1.25,1.25,4,hd);set(k,x,y,h-.02,hd,H?1:1.8)}
    // Charles I on the roundabout — the point all distances from London are measured to
    h=pl(-350,-276,2.2,3.9,4.1,176);{const a=176*Math.PI/180,g=h-4.1,O=[];for(let i=0;i<24;i++){const t=i*Math.PI/12,u=Math.cos(t)*.72,v=Math.sin(t)*1.5;O.push([-350+u*Math.cos(a)+v*Math.sin(a),-276-u*Math.sin(a)+v*Math.cos(a)])}O.reverse();const F=new Frame([...O,O[0]],0,0);F.R=null;let ar=0;for(let i=0;i<O.length;i++){const p=O[i],q=O[(i+1)%O.length];ar+=p[0]*q[1]-q[0]*p[1]}if(ar<0){O.reverse()}const F2=new Frame([...O,O[0]],0,0);F2.R=null;B.m=MAT.GRANITE;B.c=[132,126,122];B.panel(F2,0,F2.L,h-.02,h+.2);B.poly(O,[],h+.2,1,triF);set('charles',-350,-276,h+.2,176,1);for(const s of[0,1]){const hd=176+s*180,b=hd*Math.PI/180;set('arms'+s,-350+Math.sin(b)*1.93,-276+Math.cos(b)*1.93,g+2.1,hd,1.02)}}}
  // Edith Cavell memorial
  {const x=-316,y=-47,g=GH(x,y);B.sel(x,y,'hero');plinth(B,x,y,g,3.4,3.4,2.4,184);plinth(B,x,y,g+2.4,2.4,2.4,8.6,184,[186,180,170]);set('cavell',x-.1,y-1.75,g+2.38,184,1.75);ctx.colliders.push([x,y,2.4])}
  // ================= Charing Cross: Eleanor Cross + the station behind the hotel
  {const x=-181,y=-158,g=GH(x,y);B.sel(x,y,'hero');B.c=[196,178,150];const C=[196,178,150];tower(B,x,y,.3,[{n:8,r:2.7,h0:g-.2,h1:g+.5,cor:.15,c:C},{n:8,r:2.2,h0:g+.5,h1:g+1.0,cor:.12,c:C},{n:8,r:1.75,h0:g+1,h1:g+6,op:{w:.55,y:.35,h:.5,c:[120,106,86]},cor:.4,urn:.7,c:C,pil:.16},{n:8,r:1.3,h0:g+6.3,h1:g+11,op:{w:.6,y:.12,h:.72,c:[90,80,66]},cor:.35,urn:.6,c:C,pil:.12},{n:8,r:.85,h0:g+11.3,h1:g+15,op:{w:.55,y:.1,h:.75,c:[90,80,66]},cor:.25,urn:.4,c:C}]);B.m=MAT.ASHLAR;B.c=C;B.bake=true;B.lathe(x,y,[[.95,g+15.2],[.6,g+16.6],[.2,g+20],[.32,g+20.1],[.05,g+20.6],[.04,g+21.4],[0,g+21.4]],8);B.bake=false;for(let i=0;i<8;i++){const a=.3+(i+.5)*Math.PI/4;for(const[r,h,s]of[[1.95,6.4,1.5],[1.45,11.4,1.1]])B.lathe(x+Math.cos(a)*r,y+Math.sin(a)*r,[[.16*s,g+h-1],[.16*s,g+h+.6],[.2*s,g+h+.62],[0,g+h+2*s]],4)}ctx.colliders.push([x,y,3.2]);
    for(const q of hp.ns)if(q.m===7&&q.h>20||(q.h===30)){const p=un(q.p),[cx,cy]=cen(p);let A=0;p.forEach((a,i)=>{const n=p[(i+1)%p.length];A+=a[0]*n[1]-n[0]*a[1]});if(Math.abs(A)<200)continue;mass(ctx,p,GH(cx,cy)-1,q.h,3,[168,170,170],q.rs==='round')}}
  market(ctx,plane);stpaul(ctx,plane);skyline(ctx)
  // crypt entrance pavilion (glass drum)
  {const p=un(H.crypt.p),[x,y]=cen(p),g=GH(x,y);B.sel(x,y,'hero');for(let i=0;i<p.length;i++){const F=new Frame([p[i],p[(i+1)%p.length]]);F.R=null;glass(B,F,0,F.L,g,g+3.6,0,3,i,[60,62,64])}B.m=MAT.LEAD;B.c=[120,122,124];B.poly(p,[],g+3.6,1,triF);const F=new Frame([...p,p[0]]);F.R=null;B.mould(F,0,F.L,[[0,g+3.4],[.35,g+3.45],[.35,g+3.7],[0,g+3.75]]);ctx.colliders.push([x,y,5.6])}
}
function mass(ctx,p,h0,H,st,col,round){const{B,triF}=ctx;const[cx,cy]=cen(p);for(let i=0;i<p.length;i++){const F=new Frame([p[i],p[(i+1)%p.length]]);F.hb=h0;F.R=B.rect(F.L,H,2.2);F.R.y0=h0;F.R.pts=F.p;B.sel(cx,cy,'mid');B.m=150;B.emis=120;B.p2=i*7+31;B.flag=15|(st<<4);B.c=col;B.bake=true;const id=[[0,h0],[F.L,h0],[F.L,h0+H],[0,h0+H]].map(q=>{const w=F.at(q[0],0),l=B.lmuv(F.R,q[0],q[1]);return B.v(w[0],w[1],q[1],w[4],w[5],0,q[0],q[1]-h0,l[0],l[1],1)});B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3]);B.emis=0;B.p2=0;B.flag=0}
  B.sel(cx,cy,'base');B.m=MAT.LEAD;B.c=[150,154,156];B.bake=true;if(!round)B.poly(p,[],h0+H,1,triF);else{const q=p.slice(0,4),l0=Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),l1=Math.hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]),w=l0<l1?q:[q[1],q[2],q[3],q[0]],n=12,W=Math.min(l0,l1);let pa=null;for(let i=0;i<=n;i++){const t=Math.PI*i/n,k=.5-Math.cos(t)*.5,y=Math.sin(t)*W*.36,a=[w[0][0]+(w[1][0]-w[0][0])*k,w[0][1]+(w[1][1]-w[0][1])*k],b=[w[3][0]+(w[2][0]-w[3][0])*k,w[3][1]+(w[2][1]-w[3][1])*k];const ux=(w[1][0]-w[0][0])/W,uy=(w[1][1]-w[0][1])/W,nn=[-Math.cos(t)*ux,-Math.cos(t)*uy,Math.sin(t)];const r=[B.v(a[0],a[1],h0+H+y,...nn,0,i,1/2048,1/2048,1),B.v(b[0],b[1],h0+H+y,...nn,Math.max(l0,l1),i,1/2048,1/2048,1)];if(pa){B.tri(pa[0],r[0],r[1]);B.tri(pa[0],r[1],pa[1])}pa=r}}B.bake=false}
// ================= Covent Garden Market
function market(ctx,plane){
  const{B,GH,un,triF,D}=ctx,g=GH(-5,240),P=D.hp.mk,ST=[204,190,160],hip=P.filter(q=>q.rs==='hipped').map(q=>cen(un(q.p)));
  const ar=p=>{let A=0;p.forEach((a,i)=>{const n=p[(i+1)%p.length];A+=a[0]*n[1]-n[0]*a[1]});return A/2};
  for(const q of P){const p=un(q.p);const A=ar(p),[cx,cy]=cen(p);B.sel(cx,cy,'hero');const h=q.h??5,m=q.m??0,rh=q.rh??0;
    if(A<1.5){ // granite colonnade
      B.m=MAT.GRANITE;B.c=[172,166,158];const F=new Frame([[cx-1,cy],[cx+1,cy]]);F.R=null;column(B,F,1,0,.27,g+.1,g+Math.min(h,4.6),{order:'dor',seg:9,cap:.4});continue}
    const wall=h-rh,glassy=q.rs==='hipped'||m>=8&&wall-m>.3;
    B.bake=true;B.m=MAT.BRICK;B.c=[166,146,114];
    if(A<14||wall-m>.05)for(let i=0;i<p.length;i++){const F=plane(new Frame([p[i],p[(i+1)%p.length]]),g-.3,h+.6,1);if(F.L<.05)continue;const h0=g+(m||-.3),h1=g+wall;
      if(q.rs==='pyramidal'||(!m&&h>=4.9&&h<9&&F.L>5)){ // shop ranges: round-headed openings
        const n=Math.max(1,Math.round(F.L/3.4)),w=F.L/n;B.m=q.rs==='pyramidal'?MAT.RUSTIC:MAT.BRICK;B.c=q.rs==='pyramidal'?ST:[166,146,114];B.panel(F,0,F.L,g+3.7,h1);for(let j=0;j<n;j++){const a=j*w+w*.2,z=(j+1)*w-w*.2;B.panel(F,j*w,a,g-.3,g+3.7);B.panel(F,z,(j+1)*w,g-.3,g+3.7);B.bake=false;const M=B.m,C=B.c;B.m=MAT.PLAIN;B.c=[26,52,40];B.box(F,a,z,g-.2,g+.5,-.2,-.05,'ft');glass(B,F,a,z,g+.5,g+3.7,-.12,2,i*13+j*7,[30,58,44],{});B.box(F,a,z,g+2.75,g+2.95,-.14,-.02,'ftb');B.m=MAT.STUCCO;B.c=ST;B.box(F,a-.15,z+.15,g+3.7,g+3.95,0,.12,'flrtb');B.m=M;B.c=C;B.bake=true}
        B.bake=false;B.m=MAT.STUCCO;B.c=ST;B.mould(F,0,F.L,[[0,h1-.4],[.12,h1-.3],[.3,h1-.1],[.3,h1],[0,h1+.05]]);B.bake=true}
      else if(glassy&&F.L>1.5){B.bake=false;const n=Math.max(1,Math.round(F.L/2.4));for(let j=0;j<n;j++)glass(B,F,F.L*j/n,F.L*(j+1)/n,h0,h1,0,1,j*5+i,[210,214,206]);B.bake=true}
      else B.panel(F,0,F.L,h0,h1)}
    // roofs
    B.m=q.rs==='skillion'||q.rs==='hipped'?MAT.LEAD:MAT.SLATE;B.c=q.rs==='skillion'?[120,130,134]:[104,110,118];const top=g+h,gz=q.rs==='hipped'||q.rs==='skillion'&&h>=11;if(gz){B.bake=false;B.sel(cx,cy,'marks');B.flag=11}
    if(q.rs==='skillion'){const t=hip.reduce((a,b)=>Math.hypot(a[0]-cx,a[1]-cy)<Math.hypot(b[0]-cx,b[1]-cy)?a:b);let ux=cx-t[0],uy=cy-t[1];const e=p.map((a,i)=>[a,p[(i+1)%p.length]]).sort((a,b)=>Math.hypot(b[0][0]-b[1][0],b[0][1]-b[1][1])-Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]))[0],l=Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]);let nx=(e[1][1]-e[0][1])/l,ny=-(e[1][0]-e[0][0])/l;if(nx*ux+ny*uy<0){nx=-nx;ny=-ny}const pr=p.map(a=>a[0]*nx+a[1]*ny),lo=Math.min(...pr),hi=Math.max(...pr);const id=[];const sl=rh/(hi-lo||1),nl=Math.hypot(sl,1);const T=triF(p,[]);for(const e of[1,-1]){id.length=0;p.forEach((a,i)=>id.push(B.v(a[0],a[1],top-rh*(pr[i]-lo)/(hi-lo||1),e*nx*sl/nl,e*ny*sl/nl,e/nl,a[0]*-ny+a[1]*nx,pr[i],1/2048,1/2048,e>0?1:.6)));for(const f of T)B.tri(id[f[0]],id[f[1]],id[f[2]])}}
    else if((q.rs==='gabled'||q.rs==='hipped'||q.rs==='pyramidal')&&rh>0){pitched(B,p,g+wall,rh,q.rs)}
    else{B.c=[134,134,130];B.poly(p,[],top,1,triF);if(m){B.c=[196,190,174];B.m=MAT.STUCCO;B.poly(p,[],top-.12,-1,triF,{ao:.8})}}
    B.flag=0;B.bake=false}
  B.bake=true;B.bake=false
}
function pitched(B,p,h,rh,kind){ // roof over the oriented bounding quad
  let best=null;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1)continue;const ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,s=p.map(q=>q[0]*ux+q[1]*uy),t=p.map(q=>-q[0]*uy+q[1]*ux),A=(Math.max(...s)-Math.min(...s))*(Math.max(...t)-Math.min(...t));if(!best||A<best.A)best={A,ux,uy,s0:Math.min(...s),s1:Math.max(...s),t0:Math.min(...t),t1:Math.max(...t)}}
  let{ux,uy,s0,s1,t0,t1}=best;if(s1-s0<t1-t0){[ux,uy,s0,s1,t0,t1]=[-uy,ux,t0,t1,-s1,-s0]}
  const e=.35;s0-=e;s1+=e;t0-=e;t1+=e;const w=(t1-t0)/2,in_=kind==='gabled'?0:kind==='pyramidal'?(s1-s0)/2-.01:Math.min(w,(s1-s0)/2-.01),X=(s,t)=>[s*ux-t*uy,s*uy+t*ux],tm=(t0+t1)/2,k=Math.hypot(rh,w);
  const quad=(P,n)=>{for(const e of[1,-1]){const id=P.map(q=>{const a=X(q[0],q[1]);return B.v(a[0],a[1],q[2],e*(n[0]*ux-n[1]*uy),e*(n[0]*uy+n[1]*ux),e*n[2],q[0],q[1]*1.1,1/2048,1/2048,e>0?1:.6)});for(let i=1;i<id.length-1;i++)B.tri(id[0],id[i],id[i+1])}};
  quad([[s0,t0,h],[s1,t0,h],[s1-in_,tm,h+rh],[s0+in_,tm,h+rh]],[0,-rh/k,w/k]);quad([[s1,t1,h],[s0,t1,h],[s0+in_,tm,h+rh],[s1-in_,tm,h+rh]],[0,rh/k,w/k]);
  if(in_>0){const j=Math.hypot(rh,in_);quad([[s1,t0,h],[s1,t1,h],[s1-in_,tm,h+rh]],[rh/j,0,in_/j]);quad([[s0,t1,h],[s0,t0,h],[s0+in_,tm,h+rh]],[-rh/j,0,in_/j])}
  else{const C=B.c,M=B.m;B.m=MAT.BRICK;B.c=[166,146,114];quad([[s1-e,t0+e,h],[s1-e,t1-e,h],[s1-e,tm,h+rh-.1]],[1,0,0]);quad([[s0+e,t1-e,h],[s0+e,t0+e,h],[s0+e,tm,h+rh-.1]],[-1,0,0]);B.c=C;B.m=M}
}
// ================= St Paul's, the actors' church
function stpaul(ctx,plane){const{B,GH}=ctx,g=GH(-52,208);B.sel(-60,205,'hero');const F=plane(new Frame([[-53.6,199.7],[-65.2,216.1]].reverse()),g-.4,18);F.R=null;const G=plane(new Frame([[-54.0,199.2],[-65.4,215.2]]),g-.4,18);
  B.bake=true;const L=G.L,h=9.4;B.m=MAT.ASHLAR;B.c=[204,192,168];for(const s of[.9,L-.9])B.box(G,s-.75,s+.75,g-.2,g+h,-1.5,0,'flrtb');for(const s of[L*.36,L*.64])column(B,G,s,-.75,.72,g+.2,g+h,{order:'dor',seg:18,cap:.9});
  B.box(G,-.2,L+.2,g+h,g+h+1.1,-7,.1,'flrb');B.bake=false;B.m=MAT.PLAIN;B.c=[196,186,164];for(let i=0;i<Math.floor(L/.9);i++)B.box(G,i*.9+.3,i*.9+.62,g+h+1.1,g+h+1.42,-6,1.5,'flrb');B.bake=true;B.m=MAT.ASHLAR;B.c=[204,192,168];pediment(B,G,-1.3,L+1.3,g+h+1.4,1.5,.1,false,5.0);
  // main roof runs the length of the church
  const a=[-51.6+.9,198.9-1.3],b=[-64.2-.9,216.6+1.3],c=[-99.4-.9,191.6+1.3],d=[-86.8+.9,173.9-1.3];const m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],r0=m(a,b),r1=m(c,d),e0=g+h+1.7,rr=e0+5.2;B.m=MAT.SLATE;B.c=[96,102,112];const n=[.815*.45,-.58*.45*0-.0,.9];
  const qd=(P,s)=>{const nx=-.58*s*.45*-1,ny=-.815*s*.45*-1;const id=P.map((p,i)=>B.v(p[0],p[1],p[2],nx,ny,.89,p[0]*.815+p[1]*.58,p[2]*1.8,1/2048,1/2048,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};qd([[...d,e0],[...a,e0],[...r0,rr],[...r1,rr]],-1);qd([[...b,e0],[...c,e0],[...r1,rr],[...r0,rr]],1);
  B.m=MAT.BRICK;B.c=[142,100,80];const W=new Frame([[-99.4,191.6],[-86.8,173.9]]);W.R=null;pediment(B,W,-.6,W.L+.6,g+h+1.4,.8,0,false,5);B.bake=false;ctx.colliders.push([-54.8,200.4,1.2],[-64.6,214.1,1.2])}
// ================= skyline beyond the walkable area
function skyline(ctx){const{B,raw}=ctx;B.flag=0;B.bake=false;
  const T=(x,y,rot,st)=>{B.sel(x,y,'hero');tower(B,x,y,rot,st)};
  // Elizabeth Tower & Palace of Westminster
  {const x=-141,y=-1010,g=4,C=[188,174,144];T(x,y,.12,[{r:6.1,h0:g-3,h1:g+54,cor:.8,c:C,pil:1.1},{r:6.9,h0:g+54.8,h1:g+65,cor:1,c:C,clock:3.5,cc:[236,232,214],ce:110},{r:6.0,h0:g+66,h1:g+71,cor:.7,c:C,op:{w:.6,y:.1,h:.8}}]);B.m=MAT.PLAIN;B.c=[70,76,78];B.lathe(x,y,[[8.8,g+71.7],[5.2,g+80],[5.2,g+83.5],[5.6,g+84],[1.2,g+94],[.15,g+99],[0,g+99]],4,{a0:.12+Math.PI/4,a1:.12+Math.PI/4+2*Math.PI});
    T(-206,-1262,.12,[{r:11.5,h0:0,h1:92,cor:1.6,c:C,pil:1.8,urn:7}]);B.m=MAT.ASHLAR;B.c=C;for(const[u,v,w,l,h]of[[-150,-1135,34,250,27]]){B.sel(u,v,'hero');const a=.12,F=new Frame([[u+w/2+Math.sin(a)*l/2,v-l/2],[u+w/2-Math.sin(a)*l/2,v+l/2]]);F.R=null;B.box(F,0,F.L,0,h,-w,0,'flrt');for(let i=0;i<34;i++)B.box(F,i*F.L/34,i*F.L/34+1.4,0,h+4,0,.9,'flrt')}T(-168,-1128,.12,[{n:8,r:6,h0:25,h1:58,cor:.9,c:C,pil:.7}]);B.c=C;B.lathe(-168,-1128,[[6,58],[4,64],[.3,91],[0,91]],8)}
  // London Eye
  {const x=208,y=-723,a=.16,ux=Math.sin(a),uy=Math.cos(a),cz=72,Rr=60;B.sel(x,y,'hero');B.m=MAT.PLAIN;B.c=[232,234,238];const bar=(p,q,w)=>{const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d);let n=Math.abs(d[2])<.9*l?[0,0,1]:[1,0,0];let u=[d[1]*n[2]-d[2]*n[1],d[2]*n[0]-d[0]*n[2],d[0]*n[1]-d[1]*n[0]];let ul=Math.hypot(...u);u=u.map(v=>v/ul);const v=[(d[1]*u[2]-d[2]*u[1])/l,(d[2]*u[0]-d[0]*u[2])/l,(d[0]*u[1]-d[1]*u[0])/l];const C=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let i=0;i<4;i++){const[a0,b0]=C[i],[a1,b1]=C[(i+1)%4];const n2=[(a0+a1)/2,(b0+b1)/2],N=[0,1,2].map(k=>u[k]*n2[0]+v[k]*n2[1]),P=(o,s,t)=>B.v(o[0]+(u[0]*s+v[0]*t)*w,o[1]+(u[1]*s+v[1]*t)*w,o[2]+(u[2]*s+v[2]*t)*w,...N,0,0,1/2048,1/2048,1);const i0=P(p,a0,b0),i1=P(p,a1,b1),i2=P(q,a1,b1),i3=P(q,a0,b0);B.tri(i0,i1,i2);B.tri(i0,i2,i3)}};
    const pt=(t,r,o)=>[x+ux*Math.cos(t)*r+uy*o,y+uy*Math.cos(t)*r-ux*o,cz+Math.sin(t)*r];for(let i=0;i<64;i++){const t=i*Math.PI/32,u=(i+1)*Math.PI/32;for(const[r,o]of[[Rr,3],[Rr,-3],[Rr-5,0]])bar(pt(t,r,o),pt(u,r,o),.42);bar(pt(t,Rr,3),pt(t,Rr-5,0),.2);bar(pt(t,Rr,-3),pt(t,Rr-5,0),.2);bar(pt(t,Rr-5,0),pt(t,1,i%2?2:-2),.07)}
    B.c=[196,210,220];for(let i=0;i<32;i++){const c=pt((i+.5)*Math.PI/16,Rr+4.6,0);B.lathe(c[0],c[1],[[0,c[2]-2],[1.6,c[2]-1.4],[2.4,c[2]],[1.6,c[2]+1.4],[0,c[2]+2]],8,{ex:1.3,ey:1.3})}
    B.c=[232,234,238];bar(pt(0,0,-5),pt(0,0,14),1.6);for(const e of[-1,1])bar([x+uy*18+ux*e*22,y-ux*18+uy*e*22,3],pt(0,0,12),1.1)}
  // St Paul's Cathedral
  {const x=1678,y=445,g=16,C=[206,200,186];T(x,y,.1,[{n:12,r:20,h0:g+22,h1:g+36,cor:1,c:C},{n:12,r:16.5,h0:g+37,h1:g+56,cor:1.4,c:C,pil:1.4,op:{w:.4,y:.1,h:.7}},{n:12,r:15.4,h0:g+57,h1:g+62,cor:.8,c:C}]);B.m=MAT.LEAD;B.c=[132,142,150];B.lathe(x,y,[[16,g+62.5],[15.6,g+68],[13.6,g+74],[10,g+79.5],[5.4,g+83],[3.2,g+84],[3.2,g+93],[3.6,g+93.4],[2.2,g+97],[.5,g+100],[1.2,g+101],[1.2,g+102.5],[.2,g+103],[.2,g+108],[0,g+108]],28);for(const[u,v]of[[-94,-12],[-94,14]])T(x+u,y+v,.1,[{r:5.5,h0:g,h1:g+42,cor:1,c:C,pil:1.2},{n:8,r:4,h0:g+43,h1:g+54,cor:.8,c:C,op:{w:.5,y:.1,h:.8}},{n:8,r:2.4,h0:g+55,h1:g+62,cor:.6,c:C}])}
  // Hungerford Bridge and the Golden Jubilee footbridges
  {const a=[-22,-262],b=[262,-520],F=new Frame([a,b]);F.R=null;B.sel(120,-390,'hero');B.m=MAT.PLAIN;B.c=[112,72,62];for(const d of[-8,8]){B.box(F,0,F.L,8.4,9.4,d-.4,d+.4,'flrtb');B.box(F,0,F.L,13.4,14.1,d-.4,d+.4,'flrtb');const n=60;for(let i=0;i<n;i++){const s=F.L*i/n,e=F.L/n;B.q(F,[s,9.4,d+.2],[s+.5,9.4,d+.2],[s+e+.5,13.4,d+.2],[s+e,13.4,d+.2],[0,0,1]);B.q(F,[s,9.4,d-.2],[s+.5,9.4,d-.2],[s+e+.5,13.4,d-.2],[s+e,13.4,d-.2],[0,0,-1])}}B.box(F,0,F.L,8.2,8.8,-8,8,'tb');
    B.c=[236,236,238];for(const d of[-16,16]){B.box(F,-10,F.L+10,9.6,10,d-2.3,d+2.3,'flrtb');for(let i=1;i<7;i++){const s=F.L*i/7,o=Math.sign(d);const q=F.at(s,d+o*3.5);B.lathe(q[0],q[1],[[.5,-1],[.5,32],[0,32.4]],6);for(let k=-3;k<=3;k++){if(!k)continue;const u=s+k*5.4;B.q(F,[s,30,d+o*3.5],[s+.09,30,d+o*3.5],[u+.09,10,d],[u,10,d],[0,0,1]);B.q(F,[s,30,d+o*3.5],[s+.09,30,d+o*3.5],[u+.09,10,d],[u,10,d],[0,0,-1])}}}B.c=[150,104,84];for(let i=1;i<7;i++)B.box(F,F.L*i/7-2,F.L*i/7+2,-1,8.2,-10,10,'flrt')}
}
