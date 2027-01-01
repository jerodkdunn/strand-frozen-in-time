// The National Gallery, measured. Heights come from one photograph whose camera was solved against the eight mapped columns, and agree with the aerial laser survey.
import{MAT,Frame}from'./builder.js?v=e64df3ad';
import{cornice,balustrade,glass}from'./facade.js?v=e64df3ad';
import{corinthian,corPilaster}from'./orders.js?v=e64df3ad';
export const FOOT=16.15,TOP=FOOT+11; // foot of the columns, top of the main cornice (metres above sea level)
const PORT=[212,205,190],DARK=[196,188,170],LEAD=[158,162,164],SCALE=[78,78,75],IRON=[24,25,27],WHITE=[228,226,218];
const set=(B,m,c)=>{B.m=m;B.c=c};
// opening with a moulded surround
export function surround(B,F,a,z,y0,y1,t,x){B.box(F,a-t,a,y0,y1+t,0,x,'flr');B.box(F,z,z+t,y0,y1+t,0,x,'flr');B.box(F,a,z,y1,y1+t,0,x,'fb');const k=t*.38;B.box(F,a-t-.05,a-t+k,y0,y1+t+.05,0,x+.045,'flrt');B.box(F,z+t-k,z+t+.05,y0,y1+t+.05,0,x+.045,'flrt');B.box(F,a-t+k,z+t-k,y1+t-k,y1+t+.05,0,x+.045,'fbt')}
export function hood(B,F,a,z,y,x,con){const p=[[0,y],[.05,y],[.09,y+.06],[x*.62,y+.13],[x*.66,y+.2],[x*.95,y+.24],[x,y+.34],[0,y+.40]];B.mould(F,a,z,p,{m0:0,m1:0});if(con)for(const e of[a+.05,z-.21]){B.box(F,e,e+.16,y-.2,y+.02,0,x*.62,'flrb');B.box(F,e+.015,e+.145,y-.44,y-.2,0,x*.36,'flrb');B.box(F,e+.03,e+.13,y-.56,y-.44,0,x*.2,'flrb')}}
export function recess(B,F,a,z,y0,y1,d){const w=[.75,.45,.45,.8];B.q(F,[a,y0,0],[a,y0,-d],[a,y1,-d],[a,y1,0],[1,0,0],'s',w);B.q(F,[z,y0,0],[z,y0,-d],[z,y1,-d],[z,y1,0],[-1,0,0],'s',w);B.q(F,[a,y0,0],[z,y0,0],[z,y0,-d],[a,y0,-d],[0,1,0],'t',[1,1,.6,.6]);B.q(F,[a,y1,0],[z,y1,0],[z,y1,-d],[a,y1,-d],[0,-1,0],'t',[.6,.6,.35,.35])}
// one stretch of wall. holes: [centre, half width, y0, y1, kind]
export function ngWall(B,F,b,st,o){
  const L=F.L,f=FOOT,hb=o.hb,cw=(m=MAT.ASHLAR,c=PORT)=>set(B,m,c),jog=L<2.6,front=L>30&&L<36,pav=!front&&L>4&&L<13.5;cw();
  const H=[],pil=[];
  if(front){ // pavilion, back wall of the portico, pavilion
    const c=L/2;for(const e of[-1,1]){const p=c+e*(c-3.05);H.push([p,.68,f+.15,f+2.2,'win'],[p,.55,f+5.47,f+7.49,'blind']);pil.push(p-e*2.35,p+e*2.3);H.push([c+e*6.75,1.05,f,f+3.9,'door'],[c+e*6.75,.6,f+5.5,f+7.6,'niche']);pil.push(c+e*3.6,c+e*9.45)}
    H.push([c,1.05,f,f+3.7,'door'],[c,1.6,f+5.05,f+7.4,'wreath'])
  }else if(!jog){const m=pav?.95:.6,n=Math.max(1,Math.round((L-2*m)/(pav?2.6:3.45))),w=(L-2*m)/n;for(let i=0;i<n;i++){const p=m+(i+.5)*w;H.push([p,.68,f+.15,f+2.2,'win'],[p,.55,f+5.47,f+7.49,'blind'])}if(pav)pil.push(.5,L-.5)}
  // wall in two storeys, cut round the openings
  const rows=[[hb,f+4.9],[f+4.9,f+11.04]];for(const[r0,r1]of rows){const h=H.filter(q=>q[2]>=r0-.01&&q[3]<=r1).sort((a,b)=>a[0]-b[0]);let s=0;for(const[c,w,y0,y1]of h){B.panel(F,s,c-w,r0,r1);B.panel(F,c-w,c+w,r0,y0);B.panel(F,c-w,c+w,y1,r1);s=c+w}B.panel(F,s,L,r0,r1)}
  // plinth
  B.mould(F,0,L,[[.27,hb],[.27,f-.34],[.32,f-.32],[.32,f-.14],[.30,f-.06],[0,f-.0]]);
  for(const[c,w,y0,y1,k]of H){const a=c-w,z=c+w,seed=(o.seed*7+c*31|0)&255;cw();
    if(k==='win'){recess(B,F,a,z,y0,y1,.24);glass(B,F,a,z,y0,y1,-.24,1,seed,WHITE);if(o.lod)continue;surround(B,F,a,z,y0,y1,.2,.07);hood(B,F,a-.36,z+.36,y1+.36,.34,true);B.box(F,a-.22,z+.22,y0-.14,y0,-.02,.12,'flrtb')}
    else if(k==='blind'){recess(B,F,a,z,y0,y1,.2);cw(MAT.STUCCO,DARK);B.panel(F,a,z,y0,y1,-.2,[.8,.8,.6,.6]);cw();if(o.lod)continue;surround(B,F,a,z,y0,y1,.17,.06);hood(B,F,a-.24,z+.24,y1+.24,.2,false)}
    else if(k==='door'){recess(B,F,a,z,y0,y1,.6);set(B,MAT.PLAIN,[40,38,36]);B.panel(F,a,z,y0,y1,-.6,[.6,.6,.35,.35]);set(B,MAT.PLAIN,[62,58,52]);for(const e of[-1,1]){B.box(F,c+(e<0?-w:.02),c+(e<0?-.02:w),y0,y1-1.1,-.6,-.52,'f',.7)}glass(B,F,a+.1,z-.1,y1-1,y1-.1,-.5,1,seed,[70,66,58]);cw();surround(B,F,a,z,y0,y1,.3,.10);hood(B,F,a-.5,z+.5,y1+.5,.5,true)}
    else if(k==='niche'){recess(B,F,a,z,y0,y1,.45);B.panel(F,a,z,y0,y1,-.45,[.5,.5,.35,.35]);surround(B,F,a,z,y0,y1,.18,.07);hood(B,F,a-.24,z+.24,y1+.24,.2,false);
      const p=F.at(c,-.2),G={...F,R:F.R};B.lathe(p[0],p[1],[[.26,y0],[.26,y0+.1],[.19,y0+.12],[.21,y0+.5],[.17,y0+.95],[.22,y0+1.3],[.20,y0+1.42],[.07,y0+1.5],[.085,y0+1.56],[.1,y0+1.68],[.07,y0+1.78],[0,y0+1.8]],10,{F:G,s:c,ur:.2})}
    else{recess(B,F,a,z,y0,y1,.14);B.panel(F,a,z,y0,y1,-.14,[.7,.7,.55,.55]);surround(B,F,a,z,y0,y1,.16,.06);const m=(y0+y1)/2,n=28,R=.72;for(let i=0;i<n;i++){const t=i*2*Math.PI/n,q=(i+1)*2*Math.PI/n,P=(u,r,d)=>[c+Math.cos(u)*r,m+Math.sin(u)*r,d],k=i&1?.7:1;B.q(F,P(t,R-.12,.0),P(q,R-.12,.0),P(q,R,.05),P(t,R,.05),[-Math.cos(t)*.6,-Math.sin(t)*.6,.7],'f',[k,k,k,k]);B.q(F,P(t,R,.05),P(q,R,.05),P(q,R+.12,-.02),P(t,R+.12,-.02),[Math.cos(t)*.6,Math.sin(t)*.6,.7],'f',[k,k,k,k])}}}
  if(!o.lod){cw();
    if(!jog)B.mould(F,0,L,[[0,f+4.98],[.07,f+5.0],[.07,f+5.16],[.11,f+5.2],[.11,f+5.32],[0,f+5.37]]);
    for(const c of pil)corPilaster(B,F,c,.86,f+.02,f+8.86,.2);
    // entablature: three fasciae, frieze, dentil cornice, solid course, balustrade
    B.mould(F,0,L,[[0,f+8.84],[.22,f+8.86],[.22,f+9.1],[.25,f+9.11],[.25,f+9.36],[.31,f+9.4],[.31,f+9.47],[.21,f+9.5],[.21,f+10.02],[0,f+10.03]])}
  cw();cornice(B,F,0,L,f+10.0,1.0,.16,{dent:!o.lod&&!jog});
  B.panel(F,0,L,f+11,f+11.45,-.02);if(!o.lod&&L>1.2)balustrade(B,F,0,L,f+11.4,1.02,-.4,0,{pier:3.45});else B.box(F,0,L,f+11.4,f+12.42,-.4,0,'ft');
  // lead gallery roofs, set back behind the balustrade
  if(L>8){const bk=B.bake,a=.9,z=L-.9,y0=f+10.9,y1=f+13.1;B.bake=true;set(B,MAT.LEAD,LEAD);B.q(F,[a,y0,-1.7],[z,y0,-1.7],[z,y1,-2.7],[a,y1,-2.7],[0,.41,.91]);B.q(F,[a,y1,-2.7],[z,y1,-2.7],[z,y1+.25,-7.5],[a,y1+.25,-7.5],[0,1,0],'t');for(const[q,e]of[[a,-1],[z,1]])B.q(F,[q,y0,-1.7],[q,y1,-2.7],[q,y1+.25,-7.5],[q,y0,-7.5],[e,0,0],'s');B.q(F,[a,y0,-7.5],[z,y0,-7.5],[z,y1+.25,-7.5],[a,y1+.25,-7.5],[0,0,-1]);B.bake=bk}
}
// a pediment built like the real thing: tympanum set back, raking cornice with its own soffit and dentils, lead or stone back slopes
export function gablet(B,F,{a,z,y,rise,dF,x=.66,T=.36,D=4,dent=1,open=0}){
  const m=(a+z)/2,d=dF+x,sl=rise/(m-a),q=1/Math.hypot(1,sl),bk=B.bake;B.bake=true;
  if(!open){const e=x*.95,h=y+e*sl+.03;B.q(F,[a+e,y-.02,dF],[m,y-.02,dF],[m,y+rise+.03,dF],[a+e,h,dF],[0,0,1],'f',[.8,.8,.6,.6]);B.q(F,[m,y-.02,dF],[z-e,y-.02,dF],[z-e,h,dF],[m,y+rise+.03,dF],[0,0,1],'f',[.8,.8,.6,.6])}
  for(const e of[-1,1]){const s=e<0?a:z,U=(o,h,dd)=>[s+(m-s)*o,y+rise*o+h,dd];
    for(const[d0,h0,d1,h1]of[[dF,-.02,dF+.18,.0],[dF+.18,.0,dF+.22,.12],[dF+.22,.12,d-.04,.14],[d-.04,.14,d-.04,T*.75],[d-.04,T*.75,d+.06,T]]){const l=Math.hypot(d1-d0,h1-h0),nd=(h1-h0)/l,nh=-(d1-d0)/l,k=nh<-.4?.72:.9;B.q(F,U(0,h0,d0),U(1,h0,d0),U(1,h1,d1),U(0,h1,d1),[0,nh,nd],nh<-.4?'t':'f',[k,k,k,k])}
    B.q(F,U(0,T,d+.06),U(1,T,d+.06),U(1,T,-D-.3),U(0,T,-D-.3),[e*sl*q,q,0],'t');B.q(F,[s,y,d],[s,y+T,d+.06],[s,y+T,-D],[s,y,-D],[e,0,0],'s')}
  if(dent){B.bake=false;const w=dent===1?.065:.10,N=Math.round((m-a)/(w*5));for(const e of[-1,1]){const s=e<0?a:z;for(let i=2;i<N;i++){const o=(i+.5)/N,p=s+(m-s)*o,h=y+rise*o;B.box(F,p-w,p+w,h-.14,h+.02+w*sl,dF,dF+(dent===1?.2:x*.58),'flrb',.85)}}}B.bake=bk}
// ---- the great portico, its podium, stairs, railings; the dome; the flat side porticoes
export function ngHero(B,ctx,main,sides,GH){
  const f=FOOT,r=.54,{triF}=ctx;const F=new Frame([main[0],main[main.length-1]]),L=F.L,D=7.35,sp=L/7,g=GH(-394,-145);B.sel(-394,-137,'hero');
  F.R=B.rect(L,20,.5);F.R.y0=g-.5;F.R.pts=F.p;ctx.ng={F,L,f,sp};
  const lit=(S,H,y0,res)=>{S.R=B.rect(S.L,H,res);S.R.y0=y0;S.R.pts=S.p;return S};
  const cw=(m=MAT.ASHLAR,c=PORT)=>set(B,m,c);cw();B.bake=true;
  for(const c of main){const s=(c[0]-F.ax)*F.tx+(c[1]-F.ay)*F.ty;corinthian(B,F,s,0,r,f+.12,f+9.48,{pl:.14})}
  for(const s of[0,L])corinthian(B,F,s,-3.05,r,f+.12,f+9.48,{pl:.14});for(const s of[sp*3-.4,sp*4+.4])corinthian(B,F,s,-4.2,r*.92,f+.12,f+9.48,{pl:.14});
  B.bake=true;for(const s of[0,L]){B.box(F,s-.45,s+.45,f,f+9.48,-D,-D+.45,'flr');corPilaster(B,lit(new Frame([F.at(s-.6,-D+.45),F.at(s+.6,-D+.45)].map(p=>[p[0],p[1]])),10,f,.5),.6,.88,f+.02,f+9.48,.03)}
  // floor, three steps all round, and the long podium wall in front
  B.bake=true;for(let i=0;i<3;i++)B.box(F,-1.1-i*.32,L+1.1+i*.32,f-(i+1)*.17-(i===2?1:0),f-i*.17,-D,.95+i*.32,'flrt');
  const W0=-8.3,W1=L+8.3,O=1.3-W0,Pz=W1+O,PS=lit(new Frame([F.at(-O,2),F.at(W1+1.3,2)].map(p=>[p[0],p[1]])),f-g+.7,g-.5,.4);   // its own light: the wall behind it is buried
  B.box(PS,1.3,Pz,g-.6,f-.51,-.5,0,'flrt');B.mould(PS,1.3,Pz,[[0,g-.6],[.12,g-.6],[.12,g+.5],[.02,g+.6],[0,g+.62]]);B.mould(PS,1.3,Pz,[[0,f-.86],[.05,f-.84],[.1,f-.74],[.1,f-.51],[-.6,f-.51]]);
  for(const e of[0,Pz]){B.box(PS,e,e+1.3,g-.6,f-.42,-1.1,.25,'flrt');B.box(PS,e-.12,e+1.42,f-.42,f-.2,-1.22,.37,'flrtb')}
  B.q(F,[W0,g-.6,1.5],[W1,g-.6,1.5],[W1,f-.51,1.5],[W0,f-.51,1.5],[0,0,-1]);for(const e of[W0-1.3,W1])B.q(F,[e,g-.6,.9],[e+1.3,g-.6,.9],[e+1.3,f-.2,.9],[e,f-.2,.9],[0,0,-1]);const n=20;for(const e of[-1,1])for(let i=0;i<n;i++){const s=e<0?-1.7-(i+1)*.32:L+1.7+i*.32;B.box(F,s,s+.32,g-.3,f-.51-(i+1)*(f-.51-g)/n,-2.4,1.5,e<0?'flt':'frt')}B.box(F,-1.75,L+1.75,g-.3,f-.51,-2.4,1.5,'flrt');
  // entablature carried round three sides, open coffered ceiling inside it
  const x0=-r*.86,x1=L+r*.86,dF=r*.86,e0=f+9.48,e1=f+10.56,Pf=[[-D+.02,x0],[dF,x0]];cw();
  const ring=(S,l,m0,m1)=>{B.mould(S,0,l,[[0,e0],[.0,e0+.2],[.03,e0+.21],[.03,e0+.42],[.09,e0+.46],[.09,e0+.53],[0,e0+.56],[0,e1]],{m0,m1});cornice(B,S,0,l,e1-.06,.66,0,{m0,m1})};
  const A=F.at(x0,-D),Bq=F.at(x0,dF),C=F.at(x1,dF),E=F.at(x1,-D),mk=(p,q,k0,k1)=>{const S=new Frame([[p[0],p[1]],[q[0],q[1]]],k0,k1);S.R=null;return S};const SF=mk(Bq,C,1,1);SF.R={...F.R};SF.R.pts=SF.p;
  ring(SF,SF.L,1,1);const S1=mk(A,Bq,0,1),S2=mk(C,E,1,0);ring(S1,S1.L,0,1);ring(S2,S2.L,1,0);
  B.box(F,x0,x1,e0,e1,-dF,dF,'b',1.3);for(const s of[x0,x1-2*dF])B.box(F,s,s+2*dF,e0,e1,-D,-dF,'lrb',1.2);B.q(F,[x0+2*dF,e0,-dF],[x1-2*dF,e0,-dF],[x1-2*dF,e1,-dF],[x0+2*dF,e1,-dF],[0,0,-1]);
  B.box(F,x0,x1,e0+.62,e0+.7,-D,dF,'b',1.5);B.bake=false;for(let i=1;i<14;i++){const s=i*L/14;B.box(F,s-.12,s+.12,e0+.18+(i&1)*.16,e0+.64,-D,-dF,'lrb',1.3)}for(let i=1;i<5;i++){const d=-dF-(D-dF)*i/5;B.box(F,x0,x1,e0+.22,e0+.64,d-.12,d+.12,'fb',1.3);B.q(F,[x0,e0+.22,d-.12],[x1,e0+.22,d-.12],[x1,e0+.64,d-.12],[x0,e0+.64,d-.12],[0,0,-1],'f',[.6,.6,.4,.4])}B.bake=true;
  gablet(B,F,{a:x0-.66,z:x1+.66,y:e1+.54,rise:1.62,dF,x:.66,T:.36,D});
  // iron rails between the columns
  B.bake=false;set(B,MAT.PLAIN,IRON);for(let i=0;i<7;i++){const a=i*sp+.72,z=(i+1)*sp-.72;for(const h of[.12,.86,1.02])B.box(F,a,z,f+h,f+h+.04,-.03,.03,'ftb');for(let k=0;k<=10;k++){const s=a+(z-a)*k/10;if(k%5===0)B.box(F,s-.022,s+.022,f,f+1.05,-.022,.022,'flr')}
    for(const c of[a+(z-a)*.25,a+(z-a)*.75])for(const R of[.29,.16])for(let k=0;k<10;k++){const t=k*Math.PI/10,u=(k+1)*Math.PI/10,P=(v,q)=>[c+Math.cos(v)*q,f+.14+Math.sin(v)*q*2.1,.02];B.q(F,P(t,R),P(u,R),P(u,R+.03),P(t,R+.03),[0,0,1])}}
  // ---- dome: round drum with pierced windows, lead scales between ribs, stone lantern
  const x=-396.26,y=-125.68;B.sel(x,y,'hero');cw();B.bake=true;const fa=Math.atan2(F.ny,F.nx),seg=48,l0=g=>({seg});
  {const q=5.9,P=[0,1,2,3,0].map(i=>{const a=fa+Math.PI/4+i*Math.PI/2;return[x+Math.cos(a)*q*1.4142,y+Math.sin(a)*q*1.4142]});for(let i=0;i<4;i++){const S=new Frame([P[i],P[i+1]],1,1);S.R=null;B.panel(S,0,S.L,f+10.6,f+13.1);B.mould(S,0,S.L,[[0,f+12.85],[.12,f+12.9],[.2,f+13.0],[.2,f+13.12],[-.2,f+13.12]])}B.m=MAT.LEAD;B.c=LEAD;B.poly(P.slice(0,4),[],f+13.08,1,triF)}
  cw();const lathe=(p,s=seg)=>B.lathe(x,y,p,s,{ur:4.4});B.lathe(x,y,[[4.72,f+13],[4.72,f+13.5],[4.5,f+13.62],[4.42,f+13.7],[4.42,f+18.45]],seg,{ur:4.4});B.lathe(x,y,[[4.42,f+18.45],[4.48,f+18.49],[4.5,f+18.58],[4.66,f+18.66],[4.67,f+18.8],[4.46,f+18.86]],seg,{ur:4.4});B.lathe(x,y,[[4.44,f+18.86],[4.40,f+19.2],[4.47,f+19.24],[4.45,f+19.34],[4.28,f+19.44]],seg,{ur:4.4});
  B.bake=false;for(let i=0;i<8;i++){const a=fa+i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a),S=new Frame([[x+nx*4.4+ny*1,y+ny*4.4-nx*1],[x+nx*4.4-ny*1,y+ny*4.4+nx*1]]);S.R=null;const w=.46,y0=f+14.7,yc=f+17.2,c=S.L/2,arc=(R0,R1,d0,d1,k)=>{for(let j=0;j<10;j++){const t=j*Math.PI/10,u=(j+1)*Math.PI/10,P=(v,R,d)=>[c+Math.cos(v)*R,yc+Math.sin(v)*R,d];B.q(S,P(t,R0,d1),P(u,R0,d1),P(u,R1,d1),P(t,R1,d1),[0,0,1],'f',[k,k,k,k]);B.q(S,P(t,R1,d0),P(u,R1,d0),P(u,R1,d1),P(t,R1,d1),[Math.cos(t+.157),Math.sin(t+.157),0],'s')}};
    cw();for(const e of[-1,1])B.box(S,e<0?c-w-.2:c+w,e<0?c-w:c+w+.2,y0,yc,-.1,.12,'flr');arc(w,w+.2,-.1,.12,1);B.box(S,c-w-.28,c+w+.28,y0-.16,y0,-.1,.17,'flrtb');
    set(B,MAT.PLAIN,[42,41,38]);B.panel(S,c-w,c+w,y0,yc,.03,[.7,.7,.7,.7]);for(let j=0;j<8;j++){const t=j*Math.PI/8,u=(j+1)*Math.PI/8;B.q(S,[c,yc,.03],[c+Math.cos(t)*w,yc+Math.sin(t)*w,.03],[c+Math.cos(u)*w,yc+Math.sin(u)*w,.03],[c,yc,.03],[0,0,1])}
    cw();for(let k=0;k<=4;k++){const s=c-w+k*w/2,hh=yc+Math.sqrt(Math.max(0,w*w-(s-c)**2));B.box(S,s-.055,s+.055,y0,hh,.03,.075,'flr')}for(let k=1;k<13;k++){const h=y0+k*.225,ww=h>yc?Math.sqrt(Math.max(0,w*w-(h-yc)**2)):w;if(ww>.05)B.box(S,c-ww,c+ww,h-.05,h+.05,.03,.07,'ftb')}}
  // profile fitted to the photograph: radius at a height t up the shell
  const Hd=3.95,R0=4.26,rad=t=>.60+(R0-.60)*Math.pow(Math.max(0,1-Math.pow(t,2.15)),.62),hh=t=>f+19.42+Hd*t,nr=t=>{const e=.01,dr=rad(Math.min(1,t+e))-rad(Math.max(0,t-e)),dh=Hd*(Math.min(1,t+e)-Math.max(0,t-e)),l=Math.hypot(dr,dh);return[dh/l,-dr/l]};
  B.m=MAT.PLAIN;B.c=[52,52,51];B.bake=true;B.lathe(x,y,[...Array(13)].map((_,i)=>[rad(i/12)-.03,hh(i/12)]),32,{ur:2});B.bake=false;
  const LM=1/2048,V=(a,t,off,tn,tt,ao)=>{const[n0,n1]=nr(t),R=rad(t)+off*n0,c=Math.cos(a),s=Math.sin(a);let p=n0*(1-0)+0,q=n1;const rr=p-tn*q,hq=q+tn*p,l=Math.hypot(rr,hq,tt);return B.v(x+c*R,y+s*R,hh(t)+off*n1,(c*rr-s*tt)/l,(s*rr+c*tt)/l,hq/l,a*R,hh(t),LM,LM,ao)};
  const NR=16,rows=11;for(let k=0;k<NR;k++){const a0=fa+(k+.0)*2*Math.PI/NR,a1=a0+2*Math.PI/NR,mid=(a0+a1)/2;
    for(let j=0;j<rows;j++){const t0=.012+.93*Math.pow(j/rows,.93),t1=.012+.93*Math.pow((j+1)/rows,.93),n=j>8?1:j&1?3:2,off=j&1?1:0,wd=(a1-a0)*.86;
      for(let i=0;i<n;i++){let u0=i/n,u1=(i+1)/n;if(n===3){u0=[0,.25,.75][i];u1=[.25,.75,1][i]}const A=mid-wd/2+wd*u0,Z=mid-wd/2+wd*u1,m=(A+Z)/2,sh=.86+.28*((k*7+j*13+i*5)%8)/8;B.c=SCALE.map(v=>v*sh);
        const top0=V(A,t1,.012,.1,0,.3),top1=V(Z,t1,.012,.1,0,.3),l=V(A,t0+(t1-t0)*.42,.05,-.05,-.25,.8),rr=V(Z,t0+(t1-t0)*.42,.05,-.05,.25,.8),lo=V(m,t0-(t1-t0)*.10,.10,-.12,0,1.15),ll=V(A+(m-A)*.42,t0+(t1-t0)*.08,.085,-.1,-.2,1.05),lr=V(Z-(Z-m)*.42,t0+(t1-t0)*.08,.085,-.1,.2,1.05),ce=V(m,t0+(t1-t0)*.55,.075,0,0,.95);
        for(const[p,q]of[[top0,l],[l,ll],[ll,lo],[lo,lr],[lr,rr],[rr,top1],[top1,top0]])B.tri(ce,p,q)}}
    // rib with a chain of rings
    const w=.085;for(let j=0;j<26;j++){const t0=j/26*.985,t1=(j+1)/26*.985,k0=j&1?.62:1.1,g=t=>w*R0/rad(t)*(.35+.65*rad(t)/R0)/1;B.c=[128,127,121];const e=[g(t0)*.35,g(t1)*.35],q=[V(a0-e[0],t0,.13,0,0,k0),V(a0+e[0],t0,.13,0,0,k0),V(a0+e[1],t1,.13,0,0,k0),V(a0-e[1],t1,.13,0,0,k0)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3]);for(const s of[-1,1]){const p=[V(a0+s*e[0],t0,.13,0,s*1.2,.9),V(a0+s*e[0]*1.7,t0,.0,0,s*1.2,.6),V(a0+s*e[1]*1.7,t1,.0,0,s*1.2,.6),V(a0+s*e[1],t1,.13,0,s*1.2,.9)];B.tri(p[0],p[1],p[2]);B.tri(p[0],p[2],p[3])}}}
  lantern(B,x,y,fa,f+23.33,.5,2.05);
  // ---- wing cupolas
  for(const[cx,cy]of[[-446.8,-136.1],[-347.1,-109.5]]){B.sel(cx,cy,'hero');cw();const r=1.75;B.bake=true;B.lathe(cx,cy,[[2.35,f+10.8],[2.35,f+12.9],[2.05,f+13.0],[1.95,f+13.15]],8,{a0:fa+Math.PI/8,a1:fa+Math.PI/8+2*Math.PI,ur:2});
    for(let i=0;i<8;i++){const a=fa+i*Math.PI/4,k=Math.tan(Math.PI/8),h=r*k,nx=Math.cos(a),ny=Math.sin(a),S=new Frame([[cx+nx*r+ny*h,cy+ny*r-nx*h],[cx+nx*r-ny*h,cy+ny*r+nx*h]],k,k);S.R=null;const l=S.L,c=l/2,w=.33,y0=f+13.7,yc=f+15.9;B.bake=true;B.panel(S,0,l,f+13,f+17.1);B.bake=false;
      set(B,MAT.PLAIN,[46,45,42]);B.panel(S,c-w,c+w,y0,yc,.012,[.7,.7,.7,.7]);for(let j=0;j<6;j++){const t=j*Math.PI/6,u=(j+1)*Math.PI/6;B.q(S,[c,yc,.012],[c+Math.cos(t)*w,yc+Math.sin(t)*w,.012],[c+Math.cos(u)*w,yc+Math.sin(u)*w,.012],[c,yc,.012],[0,0,1])}cw();for(let q=0;q<7;q++)B.box(S,c-w,c+w,y0+.15+q*.33,y0+.22+q*.33,.01,.06,'ftb');B.box(S,c-w-.1,c-w,y0,yc,0,.08,'flr');B.box(S,c+w,c+w+.1,y0,yc,0,.08,'flr');
      for(let j=0;j<6;j++){const t=j*Math.PI/6,u=(j+1)*Math.PI/6,P=(v,R)=>[c+Math.cos(v)*R,yc+Math.sin(v)*R,.08];B.q(S,P(t,w),P(u,w),P(u,w+.1),P(t,w+.1),[0,0,1])}
      B.box(S,0,.16,f+13.2,f+16.6,0,.09,'fr');B.box(S,l-.16,l,f+13.2,f+16.6,0,.09,'fl');B.bake=true;cornice(B,S,0,l,f+16.6,.42,0,{dent:false})}
    B.lathe(cx,cy,[[1.86,f+17],[1.86,f+17.35],[1.7,f+17.5]],8,{a0:fa+Math.PI/8,a1:fa+Math.PI/8+2*Math.PI,ur:2});B.m=MAT.PLAIN;B.c=[150,146,134];B.lathe(cx,cy,[[1.68,f+17.5],[1.62,f+17.9],[1.42,f+18.45],[1.05,f+18.95],[.6,f+19.3],[.26,f+19.5],[.2,f+19.75],[.3,f+19.85],[.16,f+20.1],[.05,f+20.5],[0,f+20.9]],16,{ur:1.6});B.bake=false}
  // ---- side porticoes: paired columns, flat top
  for(const q of sides){const a=q[0],z=q[q.length-1],S=new Frame([a,z]),l=S.L,dp=3.5;B.sel(a[0],a[1],'hero');S.R=B.rect(l,20,.6);S.R.y0=g-.5;S.R.pts=S.p;cw();B.bake=true;for(const c of q)corinthian(B,S,(c[0]-S.ax)*S.tx+(c[1]-S.ay)*S.ty,0,.47,f+.1,f+8.86,{pl:.12});B.bake=true;
    B.box(S,-1,l+1,g-.6,f,-dp,1,'flrt');B.mould(S,-1,l+1,[[1,f-.42],[1.06,f-.4],[1.06,f-.2],[1,f-.16]]);
    const y0=f+8.86,X0=-.44,X1=l+.44,P=[S.at(X0,-dp),S.at(X0,.44),S.at(X1,.44),S.at(X1,-dp)].map(p=>[p[0],p[1]]);B.box(S,X0,X1,y0,y0+.1,-dp,.44,'b',1.3);for(let i=0;i<3;i++){const G=new Frame([P[i],P[i+1]],i?1:0,i<2?1:0);G.R=null;if(i===1){G.R={...S.R};G.R.pts=G.p}B.mould(G,0,G.L,[[0,y0],[0,y0+.24],[.03,y0+.25],[.03,y0+.5],[.09,y0+.54],[.09,y0+.61],[0,y0+.64],[0,f+10.05]]);cornice(B,G,0,G.L,f+10,1.0,-.06);B.panel(G,0,G.L,f+11,f+11.45,-.24);balustrade(B,G,0,G.L,f+11.4,1.02,-.6,-.22,{pier:3.4})}B.m=MAT.LEAD;B.c=LEAD;B.poly(P,[],f+11.1,1,triF);B.bake=false}
}
function lantern(B,x,y,fa,h,r,H){B.m=MAT.ASHLAR;B.c=[206,200,184];const o={a0:fa+Math.PI/8,a1:fa+Math.PI/8+2*Math.PI,ur:.6};B.bake=true;B.lathe(x,y,[[.98,h-.12],[.92,h+.02],[.78,h+.08],[.72,h+.2],[r+.02,h+.26],[r,h+.3],[r,h+H],[r+.05,h+H+.03],[r+.16,h+H+.12],[r+.16,h+H+.2],[r-.02,h+H+.26]],8,o);B.bake=false;
  for(let i=0;i<8;i++){const a=fa+i*Math.PI/4,ap=r*Math.cos(Math.PI/8),nx=Math.cos(a),ny=Math.sin(a),w=.12,S=new Frame([[x+nx*ap+ny*w,y+ny*ap-nx*w],[x+nx*ap-ny*w,y+ny*ap+nx*w]]);S.R=null;B.m=MAT.PLAIN;B.c=[44,43,40];B.panel(S,0,2*w,h+.42,h+H-.14,.01,[.8,.8,.6,.6]);B.m=MAT.ASHLAR;B.c=[206,200,184];B.box(S,-.09,-.01,h+.32,h+H,0,.05,'flr');B.box(S,2*w+.01,2*w+.09,h+.32,h+H,0,.05,'flr')}
  B.m=MAT.PLAIN;B.c=[120,117,106];const t=h+H+.24;B.lathe(x,y,[[r-.02,t],[r-.06,t+.1],[r-.2,t+.32],[.2,t+.5],[.09,t+.6],[.13,t+.68],[.1,t+.78],[.03,t+.86],[0,t+1.0]],8,o)}
// the picture galleries are lit from above: long hipped glass lanterns in lead kerbs, one over each enfilade, in the axes of the building
export function galleryLights(B,ctx,id){
  const r=ctx.fr.find(f=>f.b===id),b=ctx.D.b.find(b=>b.i===id);if(!r||!b)return;
  const P=[];for(let i=0;i<b.p.length;i+=2)P.push([b.p[i]/100,b.p[i+1]/100]);
  const inP=(x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],q=P[j];if((a[1]>y)!==(q[1]>y)&&x<(q[0]-a[0])*(y-a[1])/(q[1]-a[1])+a[0])c=!c}return c};
  const ax=Math.hypot(1,.262),ux=1/ax,uy=.262/ax,vx=-uy,vy=ux,O=[-403,-138],W=(u,v)=>[O[0]+ux*u+vx*v,O[1]+uy*u+vy*v],y=r.top,bk=B.bake,R=B.R;B.bake=false;B.R=null;B.flag=0;
  const ok=(u,v)=>{const p=W(u,v);return inP(...p)&&!(Math.hypot(u-10.5,v-16)<14)};
  const one=(u0,u1,v,w,h)=>{const F=new Frame([W(u0,v),W(u1,v)],0,0),L=F.L;F.R=null;B.sel(...W((u0+u1)/2,v),'hero');const k=y+.75,t=k+h,e=w*.85;
    set(B,MAT.LEAD,LEAD);for(const s of[1,-1])B.q(F,[0,y-.2,s*w],[L,y-.2,s*w],[L,k,s*w],[0,k,s*w],[0,0,s]);for(const[s,n]of[[0,-1],[L,1]])B.q(F,[s,y-.2,-w],[s,y-.2,w],[s,k,w],[s,k,-w],[n,0,0],'s');
    set(B,MAT.PLAIN,[142,164,176]);const l=Math.hypot(w,h),ny=w/l,nd=h/l;for(const s of[1,-1])B.q(F,[-.12,k,s*(w+.12)],[L+.12,k,s*(w+.12)],[L-e,t,0],[e,t,0],[0,ny,nd*s]);for(const[s,a,n]of[[-.12,e,-1],[L+.12,L-e,1]])B.q(F,[s,k,w+.12],[s,k,-w-.12],[a,t,0],[a,t,0],[n*h/Math.hypot(e,h),e/Math.hypot(e,h),0]);
    if(!B.low){set(B,MAT.LEAD,[214,218,216]);for(let s=1.1;s<L-.5;s+=1.5){const q=Math.min(1,s/e,(L-s)/e);for(const d of[1,-1])B.q(F,[s-.04,k+.03,d*(w+.13)],[s+.04,k+.03,d*(w+.13)],[s+.04,k+h*q+.03,d*w*(1-q)],[s-.04,k+h*q+.03,d*w*(1-q)],[0,ny,nd*d])}B.box(F,e,L-e,t-.02,t+.1,-.09,.09,'flrt')}};
  for(let v=16;v<100;v+=11.5)for(let a=-110,st=null;a<=90;a+=1){const w=3.1,g=[-w-2.4,0,w+2.4].every(d=>ok(a,v+d)&&ok(a-2,v+d)&&ok(a+2,v+d))&&!(st!==null&&a-st>24);if(g&&st===null)st=a;else if(!g&&st!==null){if(a-st>7)one(st+.8,a-1.4,v,w,2.1);st=null}}
  B.bake=bk;B.R=R}
// the belvedere over the eastern galleries: a square stone lantern, three open arches a side between corner piers, and a pinnacled parapet. Set out from the photograph taken across St Martin's Place
export function belvedere(B,ctx,[x,y],y0){
  const ax=Math.hypot(1,.262),u=[1/ax,.262/ax],v=[-u[1],u[0]],S=2.65,P=(a,b)=>[x+u[0]*a+v[0]*b,y+u[1]*a+v[1]*b],c=[[-S,-S],[S,-S],[S,S],[-S,S]].map(q=>P(...q)),bk=B.bake,R=B.R,n=B.low?4:8;B.bake=false;B.R=null;B.sel(x,y,'hero');
  const A0=39.0,SP=41.1,CO=42.75,w=.62,pw=.95,bays=3,L=S*2,bw=(L-2*pw)/bays;
  for(let i=0;i<4;i++){const F=new Frame([c[i],c[(i+1)%4]],0,0);F.R=null;set(B,MAT.ASHLAR,PORT);
    B.q(F,[0,y0-.3,0],[L,y0-.3,0],[L,A0,0],[0,A0,0],[0,0,1]);B.mould(F,-.06,L+.06,[[0,A0-.5],[.12,A0-.42],[.12,A0-.2],[.05,A0-.12],[0,A0]]);
    for(const[a,z]of[[0,pw],[L-pw,L]])B.box(F,a,z,A0,CO,-pw,.03,'flr');B.box(F,0,L,A0-.1,A0,-w,0,'tk');
    for(let b=0;b<bays;b++){const m=pw+bw*(b+.5),r=bw/2-.13,hh=SP+r; // arch: voussoir face, soffit, and the wall above it
      if(b)B.lathe(...F.at(pw+bw*b,-w/2).slice(0,2),[[.17,A0],[.17,A0+.12],[.12,A0+.18],[.11,SP-.25],[.17,SP-.12],[.19,SP]],B.low?5:8);
      for(const[d,nz]of[[0,1],[-w,-1]])for(let k=0;k<n;k++){const t0=Math.PI*(1-k/n),t1=Math.PI*(1-(k+1)/n),a=[m+Math.cos(t0)*r,SP+Math.sin(t0)*r],z=[m+Math.cos(t1)*r,SP+Math.sin(t1)*r],q=[[a[0],a[1],d],[z[0],z[1],d],[z[0],CO,d],[a[0],CO,d]];B.q(F,...(nz>0?q:[q[1],q[0],q[3],q[2]]),[0,0,nz],'f',nz>0?[1,1,1,1]:[.5,.5,.5,.5])}
      for(const e of[-1,1]){const p0=Math.min(m+e*bw/2,m+e*r),p1=Math.max(m+e*bw/2,m+e*r);B.q(F,[p0,SP,0],[p1,SP,0],[p1,CO,0],[p0,CO,0],[0,0,1]);B.q(F,[p1,SP,-w],[p0,SP,-w],[p0,CO,-w],[p1,CO,-w],[0,0,-1],'f',[.5,.5,.5,.5])}
      for(let k=0;k<n;k++){const t0=Math.PI*(1-k/n),t1=Math.PI*(1-(k+1)/n),tm=(t0+t1)/2;B.q(F,[m+Math.cos(t0)*r,SP+Math.sin(t0)*r,-w],[m+Math.cos(t1)*r,SP+Math.sin(t1)*r,-w],[m+Math.cos(t1)*r,SP+Math.sin(t1)*r,0],[m+Math.cos(t0)*r,SP+Math.sin(t0)*r,0],[-Math.cos(tm),-Math.sin(tm),0],'t',[.5,.5,.8,.8])}}
    B.mould(F,-.5,L+.5,[[0,CO-.1],[.1,CO],[.14,CO+.16],[.42,CO+.3],[.5,CO+.5],[.02,CO+.58]]);
    if(B.low)B.box(F,pw,L-pw,CO+.55,CO+1.45,-.35,-.05,'ftk');else balustrade(B,F,pw-.1,L-pw+.1,CO+.55,1.0,-.38,-.06,{});
    const Q=F.at(.42,-.42);set(B,MAT.ASHLAR,PORT);
    const G=new Frame([F.at(-.02,-.02),F.at(.86,-.02)],0,0);G.R=null;B.box(G,0,.88,CO+.5,CO+3.1,-.88,0,'flr');B.q(G,[.88,CO+.5,-.88],[0,CO+.5,-.88],[0,CO+3.1,-.88],[.88,CO+3.1,-.88],[0,0,-1]);B.box(G,-.12,1.0,CO+3.1,CO+3.42,-1.0,.12,'flrtb');B.q(G,[1,CO+3.1,-1],[-.12,CO+3.1,-1],[-.12,CO+3.42,-1],[1,CO+3.42,-1],[0,0,-1]);B.lathe(Q[0],Q[1],[[.34,CO+3.4],[.30,CO+3.62],[.12,CO+3.8],[0,CO+3.92]],B.low?5:8)}
  set(B,MAT.LEAD,LEAD);const t=(z,o)=>{const k=o.map(q=>P(...q)),F=new Frame([k[0],k[1]],0,0),l=F.L;B.q(F,[0,z,0],[l,z,0],[l,z,-S*2+.1],[0,z,-S*2+.1],[0,1,0],'t')};t(CO+.56,[[-S+.05,-S+.05],[S-.05,-S+.05]]);t(A0+.01,[[-S+.05,-S+.05],[S-.05,-S+.05]]);
  {const k=[P(-S+.05,S-.05),P(S-.05,S-.05)],F=new Frame(k,0,0);B.q(F,[0,CO-.05,2*S-.1],[F.L,CO-.05,2*S-.1],[F.L,CO-.05,0],[0,CO-.05,0],[0,-1,0],'t',[.4,.4,.4,.4])}
  B.bake=bk;B.R=R}
