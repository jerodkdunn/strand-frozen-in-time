import{standins}from'./landmarks.js?v=dd270d3e';
import{myHero,footprint as myFoot,TOP as MY_TOP}from'./stmary.js?v=dd270d3e';
import{smHero,TOP as SM_TOP}from'./stmartin.js?v=dd270d3e';
// Landmarks, modelled to survey positions (footprints, column centres, roof ridges) from OpenStreetMap via Overture.
import{ngHero,galleryLights,belvedere,TOP as NG_TOP}from'./gallery.js?v=dd270d3e';
import{MAT,rng,Frame}from'./builder.js?v=dd270d3e';
import{charingPlan,charingShed}from'./charing.js?v=dd270d3e';
import{nelsonShaft,nelsonCapital}from'./nelson.js?v=dd270d3e';
import{market}from'./market.js?v=dd270d3e';
import{roh}from'./roh.js?v=dd270d3e';
import{stpaul,stpaulPlan}from'./stpaul.js?v=dd270d3e';
import{glass,cornice,band,pediment,balustrade,column,pilaster,facade,styleOf,urn}from'./facade.js?v=dd270d3e';

import{inPoly}from'./core.js?v=dd270d3e';
const PORT=[214,207,190],BRONZE=[62,72,62],GRAN=[176,170,162],LEADC=[132,140,146],GOLD=[206,160,64];
const cen=p=>{let x=0,y=0;for(const q of p){x+=q[0]/p.length;y+=q[1]/p.length}return[x,y]};
export function preHero(b,un){ // trim porticos out of footprints so walls sit behind the columns; returns true if the body goes through the normal building path
  const drop=k=>{const p=[],e=[],n=[];const P=un(b.p);P.forEach((q,i)=>{if(!k.includes(i)){p.push(Math.round(q[0]*100),Math.round(q[1]*100));e.push(b.e[i]);n.push(0)}});b.p=p;b.e=e;b.nh=n};
  if(b.hero==='ngallery'){drop([7,8,13,14,19,20]);b.s='Q';b.f=2;b.top=NG_TOP;b.up=null;return true}
  if(b.hero==='stmary'){b.p=myFoot.flat().map(v=>Math.round(v*100));b.e=[2,2,2,2];b.nh=[0,0,0,0];b.s='C';b.f=2;b.top=MY_TOP;return true}
  if(b.hero==='stmartin'){b.p=[-299.8,-120.5,-257.9,-120.2,-258.1,-95.1,-299.8,-95.4].map(v=>Math.round(v*100));b.e=[2,2,2,2];b.nh=[0,0,0,0];b.s='C';b.f=2;b.top=SM_TOP;return true}
  if(b.hero==='stpaulcg'){stpaulPlan(b);return false}
  if(b.hero==='station'){charingPlan(b);return true}
  return false}
// Charles I's pedestal of 1675, from its photographs: three worn courses, a second block with a rounded back, a waisted shaft with bowed ends
// for the carved arms, and a cornice that flares out in leaves. Levels are [height, half width, half length, bow of the ends, depth of leaf].
function kingsPedestal(B,x,y,g,hd){
  const a=hd*Math.PI/180,C=Math.cos(a),S=Math.sin(a),low=B.low,ns=low?6:44,ne=low?6:24,P=[[-.3,1.05,1.64,0,0],[.5,1.035,1.62,0,0],[.51,1.02,1.605,0,0],[.9,1.01,1.595,0,0],[.91,1.0,1.585,0,0],[1.34,.985,1.57,0,0],[1.36,.99,1.56,.02,0],[1.84,.97,1.54,.02,0],[1.9,.93,1.5,.03,0],[1.98,.83,1.39,.05,0],[2.08,.7,1.26,.08,0],[2.14,.66,1.22,.1,0],[2.18,.61,1.17,.11,0],[3.98,.59,1.15,.11,0],[4.03,.63,1.2,.12,0],[4.14,.64,1.21,.13,0],[4.28,.73,1.31,.15,.022],[4.44,.86,1.45,.17,.035],[4.5,.92,1.5,.18,0],[4.55,.92,1.5,.18,.016],[4.74,1.02,1.6,.2,.036],[4.82,.99,1.57,.19,.012],[4.82,.1,.3,0,0]];
  const ring=([h,w,l,bow,leaf])=>{const o=[],put=(u,v,nu,nv,t)=>{const k=leaf*(Math.abs(Math.sin(t*Math.PI/.29))-.5);u+=nu*k;v+=nv*k;o.push([x+u*C+v*S,y-u*S+v*C,g+h])};
    for(let i=0;i<ns;i++){const v=-l+2*l*i/ns;put(w,v,1,0,v)}for(let i=0;i<ne;i++){const t=1-2*i/ne;put(w*t,l+bow*(1-t*t),0,1,w*t)}for(let i=0;i<ns;i++){const v=l-2*l*i/ns;put(-w,v,-1,0,v)}for(let i=0;i<ne;i++){const t=-1+2*i/ne;put(w*t,-l-bow*(1-t*t),0,-1,w*t)}return o};
  const R=P.map(ring),n=R[0].length;B.ao=1;B.bake=false;
  for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n,q=[R[j][i],R[j][k],R[j+1][k],R[j+1][i]],u=[q[2][0]-q[0][0],q[2][1]-q[0][1],q[2][2]-q[0][2]],v=[q[3][0]-q[1][0],q[3][1]-q[1][1],q[3][2]-q[1][2]];let N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const L=Math.hypot(...N)||1,mx=(q[0][0]+q[1][0])/2-x,my=(q[0][1]+q[1][1])/2-y;N=N.map(c=>c/L);
    const out=N[2]>.9?1:N[0]*mx+N[1]*my;const f=out<0?-1:1;N=N.map(c=>c*f);B.m=j<7?MAT.ASHLAR:MAT.PLAIN;const w=j<7?1:.96-(j>14&&j<18?.1:0);B.c=[198*w,192*w,180*w];const ao=h=>h<.1?.6:h>3.98&&h<4.45?.62:h>1.95&&h<2.2?.8:1;
    const id=q.map(c=>B.v(c[0],c[1],c[2],...N,c[0]*-S+c[1]*C+c[0]*C,c[2],0,0,ao(c[2]-g)));if(f>0){B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}else{B.tri(id[0],id[2],id[1]);B.tri(id[0],id[3],id[2])}}
}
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
const plinth=(B,x,y,h0,w,l,H,head,c=GRAN)=>{const a=head*Math.PI/180,tx=Math.cos(a),ty=-Math.sin(a),nx=Math.sin(a),ny=Math.cos(a);B.m=MAT.GRANITE;B.c=c;const q=(s,t)=>[x+tx*s*w/2+nx*t*l/2,y+ty*s*w/2+ny*t*l/2],P=[q(-1,-1),q(1,-1),q(1,1),q(-1,1)];for(let i=0;i<4;i++){const F=new Frame([P[i],P[(i+1)%4]],1,1);F.R=null;B.bake=true;B.panel(F,0,F.L,h0+H*.14,h0+H*.88);B.mould(F,0,F.L,[[.3,h0-.3],[.3,h0+H*.08],[.12,h0+H*.13],[0,h0+H*.14]]);B.bake=false;B.mould(F,0,F.L,[[0,h0+H*.88],[.1,h0+H*.9],[.22,h0+H*.95],[.22,h0+H]])}
  const g=P.map((p,i)=>{const d=.24;return q([-1,1,1,-1][i]*(1+d*2/w),[-1,-1,1,1][i]*(1+d*2/l))});B.poly(g,[],h0+H,1,TRI)};
export function heroes(ctx){
  const{B,D,GH,raw,un,triF}=ctx;TRI=triF;const H=Object.fromEntries(D.b.filter(b=>b.hero).map(b=>[b.hero,b])),hp=D.hp;B.flag=0;B.ao=1;
  const set=(k,x,y,h,hd,s=1)=>(ctx.statues??=[]).push({k,x,y,h,hd,s});
  const plane=(F,hb,H,res=.5)=>{F.R=B.rect(F.L,H,res);F.R.y0=hb;F.R.pts=F.p;return F};
  // ================= National Gallery
  {const col=hp.ng.filter(q=>q.h===13).map(q=>cen(un(q.p))),at=c=>col.filter(p=>Math.abs(p[0]-c)<8).sort((a,b)=>a[0]-b[0]);
    const s=col.filter(p=>p[0]>-405&&p[0]<-383&&(p[1]+138)-(p[0]+403)*.262<1.2).sort((a,b)=>a[0]-b[0]);ngHero(B,ctx,s,[at(-426),at(-365)],GH);galleryLights(B,ctx,502);belvedere(B,ctx,[-359.3,-69.6],33)}
  // floodlights at dusk, as in the night photographs: along the gallery front, round the church and its tower
  {const f=(x,y,h,k)=>(ctx.glow??=[]).push([x,y,h,k]);for(let x=-472;x<-330;x+=8){const y=-138+(x+403)*.262-9;f(x,y,GH(x,y)+.8,5)}for(const y of[-117,-111,-104,-98])f(-309,y,GH(-309,y)+.6,4);for(let x=-292;x<-262;x+=9)f(x,-126,GH(x,-126)+.8,4);for(const[x,y]of[[-297,-114],[-297,-101],[-285,-114],[-285,-101]])f(x,y,34,6)}
  // ================= St Martin-in-the-Fields
  smHero(B,ctx,GH);
  // ================= St Mary le Strand
  myHero(B,ctx,GH);
  // ================= Nelson's Column
  {const x=-369.5,y=-227.4,g=GH(x,y)-.1,rot=.258;B.sel(x,y,'hero');B.bake=true;let rel=0;const sq=(hw,h0,h1,c=GRAN,m=MAT.GRANITE,mo)=>{B.m=m;B.c=c;for(let i=0;i<4;i++){const a=rot+i*Math.PI/2,nx=Math.cos(a),ny=Math.sin(a);const F=new Frame([[x+nx*hw+ny*hw,y+ny*hw-nx*hw],[x+nx*hw-ny*hw,y+ny*hw+nx*hw]],1,1);F.R=null;B.panel(F,0,2*hw,h0,h1);if(mo)mo(F)}const P=[0,1,2,3].map(i=>{const a=rot+Math.PI/4+i*Math.PI/2;return[x+Math.cos(a)*hw*1.4142,y+Math.sin(a)*hw*1.4142]});B.poly(P,[],h1,1,triF)};
    sq(8.6,g-.5,g+1.7);sq(5.15,g+1.7,g+2.35);sq(4.36,g+2.35,g+3.0);sq(3.58,g+3.0,g+3.62);
    // pedestal: a laurelled torus, the die with a real opening for each bronze, dentils and cornice
    {const T=ctx.statues??=[],BRZ=[[.028,.028,.028,.52],[.050,.056,.055,.46]],G=[172,166,156];
      sq(3.02,g+3.62,g+4.0,G,MAT.GRANITE,F=>B.mould(F,0,F.L,[[.02,g+3.62],[.24,g+3.68],[.32,g+3.76],[.32,g+3.86],[.24,g+3.96],[.02,g+4.0]]));
      B.m=MAT.GRANITE;B.c=G;for(let i=0;i<4;i++){const a=rot+i*Math.PI/2,nx=Math.cos(a),ny=Math.sin(a),hw=2.58,F=new Frame([[x+nx*hw+ny*hw,y+ny*hw-nx*hw],[x+nx*hw-ny*hw,y+ny*hw+nx*hw]],1,1),L=F.L,m=L/2,e=2.045,y0=g+5.06,y1=g+9.34;F.R=null;
        B.panel(F,0,L,g+4.0,y0);B.panel(F,0,m-e,y0,y1);B.panel(F,m+e,L,y0,y1);B.panel(F,0,L,y1,g+11.3);
        B.mould(F,0,L,[[.42,g+4.0],[.40,g+4.08],[.16,g+4.22],[.04,g+4.4],[0,g+4.5]]);B.mould(F,0,L,[[0,g+9.95],[.10,g+10.02],[.12,g+10.14],[.32,g+10.52],[.60,g+10.7],[.62,g+10.98],[.80,g+11.16],[.86,g+11.3],[0,g+11.32]]);
        B.c=[178,172,160];for(let k=0;k<15;k++){const s0=.05+k*(L-.1)/15;B.box(F,s0,s0+.2,g+10.16,g+10.46,0,.24,'flrb')}B.c=G;
        const q=F.at(m,0);T.push({k:'battle'+i,fig:1,x:q[0],y:q[1],h:g+7.2,hd:Math.atan2(F.nx,F.ny)*180/Math.PI,s:1,look:BRZ})}
      B.poly([0,1,2,3].map(i=>{const a=rot+Math.PI/4+i*Math.PI/2;return[x+Math.cos(a)*3.44*1.4142,y+Math.sin(a)*3.44*1.4142]}),[],g+11.3,1,triF)}
    {const z=g-1.7;B.c=[176,170,158];sq(2.5,z+13,z+13.5,[176,170,158]);B.emis=9;const K=1.18,top=g+43.15,cz=top-3.72*K;nelsonShaft(B,x,y,z,rot,{h1:cz-.3-z});B.emis=16;nelsonCapital(B,x,y,z,rot,{z:cz,k:K});B.emis=11;
      // abacus with hollowed sides and clipped corners
      {const slab=(R,d,h0,h1)=>{const P=[];for(let i=0;i<4;i++){const a=rot+i*Math.PI/2,nx=Math.cos(a),ny=Math.sin(a),w=R-.24;for(let k=0;k<=8;k++){const t=k/4-1,q=R-d*(1-t*t);P.push([x+nx*q-ny*w*t,y+ny*q+nx*w*t])}}const F=new Frame([...P,P[0]],0,0);F.R=null;B.panel(F,0,F.L,h0,h1);B.poly(P,[],h1,1,triF);B.poly(P,[],h0,-1,triF)};B.m=MAT.GRANITE;B.c=[150,145,136];slab(2.06*K,.62*K,top-.6*K,top-.36*K);B.c=[172,166,156];slab(2.24*K,.64*K,top-.36*K,top)}
      const r=g+45.99;B.m=MAT.PLAIN;B.c=[172,166,156];B.lathe(x,y,[[1.52,top-.02],[1.50,top+.10],[1.40,top+.34],[1.30,top+.62],[1.28,top+.70],[1.24,top+.72],[1.17,top+1.4],[1.12,top+2.2],[1.10,r-.1],[1.10,r+.09]],28);B.c=[70,68,66];B.lathe(x,y,[[1.10,r-.05],[1.125,r-.05],[1.125,r+.05],[1.10,r+.05]],28);B.c=[172,166,156];B.lathe(x,y,[[1.10,r+.09],[1.09,r+.20]],28);B.emis=0;B.poly([...Array(24)].map((_,i)=>[x+Math.cos(i*Math.PI/12)*1.095,y+Math.sin(i*Math.PI/12)*1.095]),[],r+.20,1,triF);
      ctx.statues.push({k:'nelson2',fig:1,x:x+.19,y:y-.20,h:r+.18,hd:170,s:2.82,look:[[.33,.30,.25,1],[.47,.44,.37,.7],1]})}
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
      B.emis=10;const rr=rng(cx>-380?5:8),stain=(c,P,n)=>{let w=0;for(let i=0;i<n;i++){w=w*.45+(rr()-.42)*.9;const k=1-.42*Math.max(-.4,Math.min(1,w)),o=Math.min(1,Math.max(0,w+.5));B.c=c.map((q,j)=>Math.max(20,Math.min(255,q*k*[1,1-.07*o,1-.22*o][j])));B.lathe(cx,cy,P,2,{a0:i*2*Math.PI/n,a1:(i+1)*2*Math.PI/n})}};
      stain([164,138,104],[[4.22,g+.68],[4.24,g+.86],[4.10,g+.98],[3.98,g+1.04],[3.92,g+1.30],[3.92,g+1.58],[4.02,g+1.62],[4.06,g+1.72],[3.98,g+1.78],[3.96,g+1.98],[4.08,g+2.06],[4.18,g+2.18],[4.18,g+2.34],[4.08,g+2.42],[3.72,g+2.42],[3.62,g+2.30]],26);
      stain([138,102,68],[[1.05,g+2.2],[1.0,g+2.5],[.62,g+2.72],[.52,g+2.95],[.60,g+3.10],[1.15,g+3.24],[1.52,g+3.42],[1.60,g+3.54],[1.54,g+3.58],[1.35,g+3.47],[.6,g+3.42],[.50,g+3.62],[.46,g+3.90],[.58,g+4.06],[1.30,g+4.22],[2.05,g+4.48],[2.34,g+4.72],[2.40,g+4.86],[2.33,g+4.92],[2.10,g+4.80],[.5,g+4.72],[.22,g+4.85],[.16,g+5.02],[0,g+5.04]],22);B.bake=false;B.emis=0;
      B.flag=8;B.c=[90,140,144];const ring=(R,h)=>B.poly([...Array(28)].map((_,i)=>[cx+Math.cos(i*Math.PI/14)*R,cy+Math.sin(i*Math.PI/14)*R]),[],h,1,triF);ring(3.72,g+2.36);ring(1.45,g+3.53);ring(2.24,g+4.87);B.flag=0;
      const E=cx>-380,J=[];for(let i=0;i<2;i++){const k=E?i?'mermaid2':'triton2':i?'':'merchild2',a=(k?.2545:.26)+i*Math.PI,c=Math.cos(a),n=Math.sin(a);
        if(!k){set('mermaid',cx+c*9.4,cy+n*9.4,g+.45,-90-a*180/Math.PI,1.12);J.push([cx+c*7.95,cy+n*7.95,g+1.72,-c*2.5,-n*2.5,1.1,2.3]);continue}   // the merman's own pair: no photograph shows it whole
        // each bronze on its round granite foot, standing in the water; then its dolphins' mouths: across, height, forward, drift, reach, rise, drop
        const[x,y,t]={triton2:[-343.79,-184.91,9.94],mermaid2:[-362.54,-189.80,9.94],merchild2:[-392.65,-197.84,9.915]}[k];B.m=MAT.GRANITE;B.c=[108,103,90];B.bake=true;B.lathe(x,y,[[.51,g+.1],[.515,t-.17],[.505,t-.152],[.468,t-.148],[.47,t-.012],[.46,t],[0,t]],28);B.bake=false;
        ctx.statues.push({k,fig:1,x,y,h:t,hd:-90-a*180/Math.PI,s:1,look:[[.036,.052,.046,.48],[.105,.150,.130,.62],0,190]});
        for(const[u,z,f,d,r,q,w]of{triton2:[[-1.18,1.22,1.10,-.25,2.3,.5,1.9],[1.34,1.27,1.33,.4,2.3,.5,2],[-.24,.31,1.07,-.3,1.5,.5,.8]],mermaid2:[[-1.22,1.25,1.26,-.3,2.3,.5,2],[1.03,1.09,1.14,.3,2.3,.5,1.9],[0,.37,1.15,0,1.5,.5,.9]],merchild2:[[-.1,1,1.92,0,2,.5,1.7],[.02,.42,1,0,1.2,.5,.9]]}[k])J.push([x-c*f+n*u,y-n*f-c*u,t+z,-c*r+n*d,-n*r-c*d,q,w])}
      ctx.colliders.push([cx,cy,14.1]);(ctx.fount??=[]).push([cx,cy,g,J])}
    const S=D.basin,wall=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.3)return;const F0=plane(new Frame([a,b]),8.5,6,.5);/* faces into the square */const n=Math.max(1,Math.round(L/6));for(let i=0;i<n;i++){const s0=F0.L*i/n,s1=F0.L*(i+1)/n,m=F0.at((s0+s1)/2,-1.2),h=raw(m[0],m[1]),fl=GH(...F0.at((s0+s1)/2,.6));if(h-fl<.35)continue;B.sel(m[0],m[1],'hero');B.m=MAT.ASHLAR;B.c=[186,178,164];B.bake=true;B.panel(F0,s0,s1,fl-.3,h+.05);B.bake=false;B.box(F0,s0,s1,fl-.2,fl+.35,0,.12,'ft');B.box(F0,s0,s1,h-.05,h+.2,-.5,.14,'ftb');
        balustrade(B,F0,s0,s1,h+.18,.95,-.42,-.02,{pier:6});B.c=[170,164,152];B.box(F0,s0,s1,fl,fl+.46,.12,.62,'ftlr');
        ctx.colliders.push(['w',...F0.at(s0,0).slice(0,2),...F0.at(s1,0).slice(0,2)])}};
    for(let i=0;i<S.length;i++){if(i===3||i===4||i===5||(i===6&&ctx.trafWall))continue;const a=S[i],b=S[(i+1)%S.length];wall(a,b)}wall(S[3],S[4]);wall(S[5],S[6]);
    {const A=D.steps[1],Bt=D.steps[0],C=D.steps[2],hi=raw(A[0]-1,A[1]+3),n=20;B.sel(-386,-163,'hero');const wx=C[0]-A[0],wy=C[1]-A[1],dx=Bt[0]-A[0],dy=Bt[1]-A[1];B.m=MAT.ASHLAR;B.c=[182,176,164];B.bake=true;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,h=hi-(hi-9.4)*(i+1)/n+ (hi-9.4)/n;const p=t=>[A[0]+dx*t,A[1]+dy*t],a=p(t1),F=new Frame([a,[a[0]+wx,a[1]+wy]]);F.R=null;const run=Math.hypot(dx,dy)/n;B.q(F,[0,h-(hi-9.4)/n,0],[F.L,h-(hi-9.4)/n,0],[F.L,h,0],[0,h,0],[0,0,1],'f',[.6,.6,1,1]);B.q(F,[0,h,0],[F.L,h,0],[F.L,h,-run],[0,h,-run],[0,1,0],'t',[1,1,.75,.75])}
      for(const e of[A,C]){const q=[e[0]+dx,e[1]+dy],F=new Frame(e===A?[e,q]:[q,e]);F.R=null;const G=new Frame([F.p[1],F.p[0]]);G.R=null;for(const f of[F,G])B.panel(f,0,f.L,9,hi+1.05,.25);B.box(F,0,F.L,hi+.9,hi+1.1,-.3,.3,'flrtb')}B.bake=false;ctx.stepsTop=hi;
      /* the landing stone that closes the joint between the top tread and the paving of the terrace */{const q=Math.hypot(dx,dy)||1,ux=dx/q,uy=dy/q,F=new Frame([[A[0]+ux*.06,A[1]+uy*.06],[C[0]+ux*.06,C[1]+uy*.06]]);F.R=null;const s=(F.at(1,0)[4]*ux+F.at(1,0)[5]*uy)>0?-1:1,n=12,W=3.4,g=(x,d)=>{const p=F.at(x,d*s);return raw(p[0],p[1])+.018};B.m=MAT.ASHLAR;B.c=[176,172,165];for(let i=0;i<n;i++){const x0=F.L*i/n,x1=F.L*(i+1)/n,f0=Math.max(hi,g(x0,0)),f1=Math.max(hi,g(x1,0)),b0=g(x0,W),b1=g(x1,W),q=[[x0,f0,0],[x1,f1,0],[x1,b1,W*s],[x0,b0,W*s]],r=[[x0,b0,W*s],[x1,b1,W*s],[x1,g(x1,W+4)-.5,(W+4)*s],[x0,g(x0,W+4)-.5,(W+4)*s]];for(const t of[q,r])B.q(F,...(s>0?t.reverse():t),[0,1,0],'t')}}}
    // plinths: George IV (NE), empty plinth (NW), Havelock & Napier to the south
    const pl=(x,y,w,l,H,hd)=>{const g=GH(x,y);B.sel(x,y,'hero');plinth(B,x,y,g,w,l,H,hd);ctx.colliders.push([x,y,Math.max(w,l)/2+.4]);return g+H};
    let h=pl(-341.5,-152.6,2.6,4.8,4.6,194);set('george',-341.5,-152.6,h,194,1.4);pl(-429,-174.6,2.6,4.8,4.6,194);
    for(const[k,x,y,hd]of[['havelock',-411.5,-236.5,165],['napier',-341,-227.5,205]]){plinth(B,x,y,GH(x,y),1.75,1.75,.42,hd);const H=k==='havelock';h=pl(x,y,1.25,1.25,4,hd);set(k,x,y,h-.02,hd,H?1:1.8)}
    // Charles I on the roundabout — the point all distances from London are measured to
    {const g=GH(-350,-276);h=g+4.82;B.sel(-350,-276,'hero');kingsPedestal(B,-350,-276,g,176);ctx.colliders.push([-350,-276,1.7])}
    {const a=176*Math.PI/180,g=h-4.82,O=[];for(let i=0;i<24;i++){const t=i*Math.PI/12,u=Math.cos(t)*.6,v=Math.sin(t)*1.2;O.push([-350+u*Math.cos(a)+v*Math.sin(a),-276-u*Math.sin(a)+v*Math.cos(a)])}O.reverse();const F=new Frame([...O,O[0]],0,0);F.R=null;let ar=0;for(let i=0;i<O.length;i++){const p=O[i],q=O[(i+1)%O.length];ar+=p[0]*q[1]-q[0]*p[1]}if(ar<0){O.reverse()}const F2=new Frame([...O,O[0]],0,0);F2.R=null;B.m=MAT.GRANITE;B.c=[132,126,122];B.panel(F2,0,F2.L,h-.02,h+.2);B.poly(O,[],h+.2,1,triF);set('charles',-350,-276,h+.2,176,1);for(const s of[0,1]){const hd=176+s*180,b=hd*Math.PI/180;(ctx.statues??=[]).push({k:'karms'+s,m:'arms'+s,x:-350+Math.sin(b)*1.24,y:-276+Math.cos(b)*1.24,h:g+2.8,hd,s:.93,look:[[.66,.63,.56,1],[.62,.58,.50,.7],1,120]})}}}
  // Edith Cavell memorial
  {const x=-316,y=-47,g=GH(x,y);B.sel(x,y,'hero');plinth(B,x,y,g,3.4,3.4,2.4,184);plinth(B,x,y,g+2.4,2.4,2.4,8.6,184,[186,180,170]);set('cavell',x-.1,y-1.75,g+2.38,184,1.75);ctx.colliders.push([x,y,2.4])}
  // ================= Charing Cross: Eleanor Cross + the station behind the hotel
  {const x=-181,y=-158,g=GH(x,y);B.sel(x,y,'hero');B.c=[176,164,144];B.m=MAT.ASHLAR;B.bake=true;{const P=[...Array(8)].map((_,i)=>{const a=.3+(i+.5)*Math.PI/4;return[x+Math.cos(a)*2.95,y+Math.sin(a)*2.95]});const F=new Frame([...P,P[0]],0,0);F.R=null;B.panel(F,0,F.L,g-.4,g+.16);B.poly(P,[],g+.16,1,triF)}B.bake=false;set('eleanor',x,y,g+.12,90-.3*180/Math.PI,1);ctx.colliders.push([x,y,3.2]);
    mass(ctx,charingShed(),9,16.4,3,[168,170,170]);for(const q of hp.ns)if(q.m===7&&q.h>20){const p=un(q.p),[cx,cy]=cen(p);let A=0;p.forEach((a,i)=>{const n=p[(i+1)%p.length];A+=a[0]*n[1]-n[0]*a[1]});if(Math.abs(A)<200)continue;mass(ctx,p,GH(cx,cy)-1,q.h,3,[168,170,170],q.rs==='round')}}
  market(ctx);roh(ctx);stpaul(ctx);skyline(ctx)
  // crypt entrance pavilion (glass drum)
  {const p=un(H.crypt.p),[x,y]=cen(p),g=GH(x,y);B.sel(x,y,'hero');for(let i=0;i<p.length;i++){const F=new Frame([p[i],p[(i+1)%p.length]]);F.R=null;glass(B,F,0,F.L,g,g+3.6,0,3,i,[60,62,64])}B.m=MAT.LEAD;B.c=[120,122,124];B.poly(p,[],g+3.6,1,triF);const F=new Frame([...p,p[0]]);F.R=null;B.mould(F,0,F.L,[[0,g+3.4],[.35,g+3.45],[.35,g+3.7],[0,g+3.75]]);ctx.colliders.push([x,y,5.6])}
}
function mass(ctx,p,h0,H,st,col,round){const{B,triF}=ctx;const[cx,cy]=cen(p);for(let i=0;i<p.length;i++){const F=new Frame([p[i],p[(i+1)%p.length]]);F.hb=h0;F.R=B.rect(F.L,H,2.2);F.R.y0=h0;F.R.pts=F.p;B.sel(cx,cy,'mid');B.m=150;B.emis=120;B.p2=i*7+31;B.flag=15|(st<<4);B.c=col;B.bake=true;const id=[[0,h0],[F.L,h0],[F.L,h0+H],[0,h0+H]].map(q=>{const w=F.at(q[0],0),l=B.lmuv(F.R,q[0],q[1]);return B.v(w[0],w[1],q[1],w[4],w[5],0,q[0],q[1]-h0,l[0],l[1],1)});B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3]);B.emis=0;B.p2=0;B.flag=0}
  B.sel(cx,cy,'base');B.m=MAT.LEAD;B.c=[150,154,156];B.bake=true;if(!round)B.poly(p,[],h0+H,1,triF);else{const q=p.slice(0,4),l0=Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),l1=Math.hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]),w=l0<l1?q:[q[1],q[2],q[3],q[0]],n=12,W=Math.min(l0,l1);let pa=null;for(let i=0;i<=n;i++){const t=Math.PI*i/n,k=.5-Math.cos(t)*.5,y=Math.sin(t)*W*.36,a=[w[0][0]+(w[1][0]-w[0][0])*k,w[0][1]+(w[1][1]-w[0][1])*k],b=[w[3][0]+(w[2][0]-w[3][0])*k,w[3][1]+(w[2][1]-w[3][1])*k];const ux=(w[1][0]-w[0][0])/W,uy=(w[1][1]-w[0][1])/W,nn=[-Math.cos(t)*ux,-Math.cos(t)*uy,Math.sin(t)];const r=[B.v(a[0],a[1],h0+H+y,...nn,0,i,1/2048,1/2048,1),B.v(b[0],b[1],h0+H+y,...nn,Math.max(l0,l1),i,1/2048,1/2048,1)];if(pa){B.tri(pa[0],r[0],r[1]);B.tri(pa[0],r[1],pa[1])}pa=r}}B.bake=false}
// ================= St Paul's, the actors' church
// ================= skyline beyond the walkable area
function skyline(ctx){const{B,raw}=ctx;B.flag=0;B.bake=false;
  const T=(x,y,rot,st)=>{B.sel(x,y,'hero');tower(B,x,y,rot,st)};
  // the landmarks of the pieces that load later, in outline
  standins(ctx);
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
