// Admiralty Arch: two crescents back to back, three vaulted carriageways and two footways. Plan from the map, roof from the laser survey,
// every level and width from one photograph on the Mall (camera solved on the six columns; 2.0 px over 16 points).
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{cornice,balustrade,glass}from'./facade.js?v=4d62eca2';
import{ionic,ionPilaster,lump,swag}from'./orders.js?v=4d62eca2';
import{gablet,recess,hood}from'./gallery.js?v=4d62eca2';
import{archHole,ring}from'./stmartin.js?v=4d62eca2';
const GR=7.5,PB=9.76,CAP=18.27,C1=20.35,A2=22.23,C2=22.62,BT=24.2,TOP=29.2;
const PORT=[204,199,186],SOOT=[142,138,128],ROCK=[168,160,143],LEAD=[128,132,134],IRON=[20,21,22],GOLD=Object.assign([222,170,72],{mt:.95}),WHITE=[232,230,222],DARK=[150,143,128],D2=Math.PI/180;
const set=(B,m,c)=>{B.m=m;B.c=c},cw=B=>set(B,MAT.ASHLAR,PORT),rock=B=>set(B,MAT.CONCRETE,ROCK);
// composite order: angle volutes over a collar of leaves
function column6(B,F,s,d,r,h0,h1){ionic(B,F,s,d,r,h0,h1,{cap:r*1.75,pl:.14});if(B.low)return;const rt=r*.84,y=h1-r*1.75;for(let i=0;i<9;i++){const t=(i-4)*.42,a=Math.sin(t),c=Math.cos(t);lump(B,F,s+a*rt*1.02,y+.24,.12,.26,.1,d+c*rt*1.0)}for(const e of[-1,0,1])lump(B,F,s+e*.32,y+.62,.09,.15,.12,d+(e?.6:1)*rt)}
function pilaster6(B,F,c,w,h0,h1,x){ionPilaster(B,F,c,w,h0,h1,x);if(B.low)return;for(let i=0;i<4;i++)lump(B,F,c+(i-1.5)*w*.27,h1-w*.55-.2,.1,.2,.09,x)}
// a crescent wall: centre, radius, bearing of its middle, ends; s runs left to right as you face it
const cres=(C,R,am,a0,a1)=>{const p=[],n=Math.ceil((a0-a1)*D2*R/1.05);for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*D2;p.push([C[0]+R*Math.cos(a),C[1]+R*Math.sin(a)])}const F=new Frame(p,0,0);F.mid=(a0-am)*D2*R*(F.L/((a0-a1)*D2*R));return F};
const MC=[-442.76,-356.54],TC=[-396.32,-319.41],mall=()=>cres(MC,24.35,34,112.3,-45.8),traf=()=>cres(TC,25.95,-135.3,-61.2,-207.6);
const MK={da:7.56,pav:4.13,w:2.9,left:'tall',right:'three',no:1.5,pt:2.12},TK={da:7.2,pav:4.1,w:2.8,left:'three',right:'tall',no:1.5,pt:2.12};
const NW=[[-419.24,-307.45],[-420.3,-306.93],[-420.13,-306.14],[-424.33,-305.44],[-447.88,-301.93],[-448.37,-302.33],[-453.79,-326.62],[-455.46,-328.48],[-452.52,-333.15]];
const SE=[[-425.68,-374.17],[-422.2,-379.25],[-402.67,-375.19],[-401.2,-376.35],[-399.21,-376.47],[-397.46,-375.37],[-396.75,-373.8],[-375.76,-369.54],[-373.09,-365.1],[-373.7,-364.67],[-378.77,-345.28],[-379.06,-343.94],[-385.36,-342.16]];
export const inset=(p,d)=>{const n=p.length;return p.map((q,i)=>{const a=p[(i+n-1)%n],b=p[(i+1)%n];let u=[q[0]-a[0],q[1]-a[1]],v=[b[0]-q[0],b[1]-q[1]];const lu=Math.hypot(...u)||1,lv=Math.hypot(...v)||1,x=-(u[1]/lu+v[1]/lv),y=u[0]/lu+v[0]/lv,k=2*d/Math.max(.8,x*x+y*y);return[q[0]+x*k,q[1]+y*k]})};
const at=(F,s,d)=>F.at(s,d).slice(0,2),arcPts=(F,a,z,d,n=10)=>[...Array(n+1)].map((_,i)=>at(F,a+(z-a)*i/n,d));
const lanes=(M,T)=>{const o=[];for(const[i,wm,wt]of[[-1,MK.w,TK.w],[0,MK.w,TK.w],[1,MK.w,TK.w],[-2,1.14,1.14],[2,1.14,1.14]]){const cm=Math.abs(i)===2?Math.sign(i)*(1.5*MK.da+MK.pav/2):i*MK.da,ct=Math.abs(i)===2?-Math.sign(i)*(1.5*TK.da+TK.pav/2):-i*TK.da;o.push({i,cm:M.mid+cm,ct:T.mid+ct,wm,wt})}return o};
let OPEN=null;
// where you can walk that the map's own footpath outline leaves out: the forecourt, the carriageways and the top of the Mall
export function archOpen(x,y){if(x<-468||x>-370||y<-382||y>-312)return false;if(!OPEN){const M=mall(),T=traf();OPEN=lanes(M,T).map(l=>[at(M,l.cm-l.wm,2),at(M,l.cm+l.wm,2),at(T,l.ct-l.wt,2),at(T,l.ct+l.wt,2)])}
  if(Math.hypot(x-MC[0],y-MC[1])<22.3)return true;if(Math.hypot(x-TC[0],y-TC[1])<24.2)return true;const inn=p=>{let c=false;for(let i=0,j=3;i<4;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};return OPEN.some(inn)}
export function archPlan(D,b){ // the two solid wings become the building outlines that flying and the map use
  const M=mall(),T=traf(),e=MK.pav+1.5*MK.da,f=TK.pav+1.5*TK.da,fl=p=>p.flat().map(v=>Math.round(v*100));
  const nw=[...arcPts(T,T.mid+f,T.L,0,6),...NW.slice(1,-1),...arcPts(M,0,M.mid-e,0,6)],se=[...arcPts(M,M.mid+e,M.L,0,6),...SE.slice(1,-1),...arcPts(T,0,T.mid-f,0,6)];
  b.p=fl(nw);b.e=nw.map(()=>2);b.nh=nw.map(()=>0);b.q=null;b.h=17;D.b.push({...b,i:16610,p:fl(se),e:se.map(()=>2),nh:se.map(()=>0)})}
export const sub=(F,a,z,d)=>{const S=new Frame([at(F,a,d),at(F,z,d)]);S.R=F.R?{...F.R,x:F.R.x+(a/F.L)*(F.R.w-1),w:1+(F.R.w-1)*((z-a)/F.L),L:S.L,pts:S.p}:null;return S};
function sash(B,F,c,w,y0,y1,seed,o={}){ // a sash window in a plain moulded frame; o.arch: a low curved head with a keystone
  const a=c-w,z=c+w;cw(B);recess(B,F,a,z,y0,y1,.24);glass(B,F,a,z,y0,y1,-.24,0,seed,WHITE);if(!o.fine)return;const t=.15,x=.06;
  B.box(F,a-t,a,y0,y1+t,0,x,'flr');B.box(F,z,z+t,y0,y1+t,0,x,'flr');B.box(F,a,z,y1,y1+t,0,x,'fb');B.box(F,a-t-.05,z+t+.05,y0-.14,y0,0,.14,'flrtb');
  if(o.arch){const n=4,W=w+.32;for(let i=0;i<n;i++){const u=-1+2*i/n,v=-1+2*(i+1)/n,h=k=>y1+.42-.2*k*k;B.q(F,[c+u*W,h(u)-.2,.22],[c+v*W,h(v)-.2,.22],[c+v*W,h(v),.26],[c+u*W,h(u),.26],[0,0,1]);B.q(F,[c+u*W,h(u),.26],[c+v*W,h(v),.26],[c+v*W,h(v)+.05,0],[c+u*W,h(u)+.05,0],[0,1,0],'t');B.q(F,[c+u*W,h(u)-.2,.22],[c+v*W,h(v)-.2,.22],[c+v*W,h(v)-.22,0],[c+u*W,h(u)-.22,0],[0,-1,0],'t',[.5,.5,.4,.4])}B.box(F,c-.11,c+.11,y1,y1+.36,0,.3,'flr')}
  if(o.apron){B.box(F,a-.05,z+.05,y0-.62,y0-.2,0,.05,'flrb');for(const e of[a+.12,z-.12])B.box(F,e-.05,e+.05,y0-.32,y0-.14,0,.1,'flrb')}}
// wall between two heights with the windows of one column cut out
export function column(B,F,a,z,c,w,wins,r0,r1){B.panel(F,a,c-w,r0,r1);B.panel(F,c+w,z,r0,r1);let y=r0;for(const[y0,y1]of wins){B.panel(F,c-w,c+w,y,y0);y=y1}B.panel(F,c-w,c+w,y,r1)}
// voussoirs that turn into level courses at the columns, rough and smooth by turns
function voussoirs(B,F,c,w,sp,ed,hb){const N=8,R=w+.95,P=(t,r,e,d)=>[c+e*Math.cos(t)*r,sp+Math.sin(t)*r,d];
  for(const e of[-1,1]){for(let i=0;i<N;i++){const t=Math.PI/2*(i+.04)/(N+.35),u=Math.PI/2*(i+.96)/(N+.35),d=i&1?.12:.07;i&1?cw(B):rock(B);const h0=sp+Math.sin(t)*R,h1=Math.min(CAP-.02,sp+Math.sin(u)*R),x0=Math.cos(t)*R,x1=Math.cos(u)*R;
      B.q(F,P(t,w,e,d),P(u,w,e,d),P(u,R,e,d),P(t,R,e,d),[0,0,1],'f',i&1?null:[.85,.85,.85,.85]);B.q(F,P(t,w,e,d),P(u,w,e,d),P(u,w,e,-.02),P(t,w,e,-.02),[-e*Math.cos((t+u)/2),-Math.sin((t+u)/2),0],'s',[.7,.7,.5,.5]);
      if(ed>x1+.02){B.q(F,[c+e*Math.min(x0,ed),h0,d],[c+e*ed,h0,d],[c+e*ed,h1,d],[c+e*x1,h1,d],[0,0,1],'f',i&1?null:[.85,.85,.85,.85]);B.q(F,[c+e*x0,h0,d],[c+e*ed,h0,d],[c+e*ed,h0,0],[c+e*x0,h0,0],[0,-1,0],'t',[.5,.5,.3,.3])}}
    const n=Math.round((sp-hb)/.42),q=(sp-hb)/n;for(let i=0;i<n;i++){const r=i&1;r?cw(B):rock(B);B.box(F,e<0?c-ed:c+w,e<0?c-w:c+ed,hb+i*q+.015,hb+(i+1)*q-.015,-.02,r?.12:.07,e<0?'frtb':'fltb',r?1:.85)}}
  cw(B);B.box(F,c-.36,c+.36,sp+w-.05,CAP,0,.34,'flrb');B.box(F,c-.26,c+.26,sp+w+.25,CAP-.2,.34,.42,'flrtb');if(!B.low){for(let i=0;i<5;i++)lump(B,F,c-.24+i*.12,CAP-.14,.07,.13,.12,.34);lump(B,F,c,sp+w+.6,.15,.2,.08,.42)}}
function crescent(B,F,K,o){const m=F.mid,L=F.L,b1=1.5*K.da,b2=b1+K.pav,cols=[-b2,-b1,-K.da/2,K.da/2,b1,b2],fine=o.fine;let sd=o.seed;const S=()=>(sd+=37)&255,hb=GR-1.6;
  const TALL=[[9.95,12.78,1],[14.68,17.42,0]],THREE=[[9.73,11.67,2],[13.05,14.98,1],[16.44,17.87,0]];
  const wing=side=>{const g=side<0,kind=g?K.left:K.right,W=kind==='tall'?TALL:THREE,room=(g?m:L-m)-b2,n=Math.floor((room-.9)/K.pt),X=u=>m+(g?-1:1)*(b2+u),rg=(a,z)=>g?[X(z),X(a)]:[X(a),X(z)];
    let u=.0;for(let i=0;i<n;i++){const c=K.no+i*K.pt,q=c+K.pt/2;if(!fine){const[a,z]=rg(u,q);column(B,F,a,z,X(c),.53,W,hb,CAP+.1);column(B,F,a,z,X(c),.46,[[C1,21.72]],C1-.3,C2)}for(const w of W)sash(B,F,X(c),.53,w[0],w[1],S(),{fine,arch:w[2]===1,apron:w[2]===0});sash(B,F,X(c),.46,C1,21.72,S(),{fine});
      if(fine&&(i<n-1||room-q>.5)){cw(B);pilaster6(B,F,X(q),.8,PB+.02,CAP,.16);B.box(F,X(q)-.5,X(q)+.5,PB-.35,PB,0,.28,'flrt')}u=q}
    if(!fine){const[a,z]=rg(u,room);cw(B);B.panel(F,a,z,hb,CAP+.1);B.panel(F,a,z,C1-.3,C2)}};
  // fine: only the applied detail; otherwise the body
  cw(B);wing(-1);wing(1);cw(B);
  for(const e of[-1,1]){const c=m+e*(b1+K.pav/2),a=c-K.pav/2,z=c+K.pav/2,w=1.14,sp=10.35;
    if(!fine){B.panel(F,a,c-w,hb,12.6);B.panel(F,c+w,z,hb,12.6);archHole(B,F,c-w,c+w,hb,sp+w,hb,12.6);column(B,F,a,z,c,.5,[[12.84,14.87],[16.49,17.81]],12.6,CAP+.1);column(B,F,a,z,c,.46,[[C1,21.72]],C1-.3,C2)}
    sash(B,F,c,.5,12.84,14.87,S(),{fine,arch:true});sash(B,F,c,.5,16.49,17.81,S(),{fine,apron:true});sash(B,F,c,.46,C1,21.72,S(),{fine});
    if(fine){const N=11;for(let i=0;i<N;i++){const t=Math.PI*(i+.05)/N,u=Math.PI*(i+.95)/N,k=i===5,R=k?1.95:1.72,d=k?.34:.12,Q=(v,r,q)=>[c+Math.cos(v)*r,sp+Math.sin(v)*r,q];k?cw(B):rock(B);B.q(F,Q(t,w,d),Q(u,w,d),Q(u,R,d),Q(t,R,d),[0,0,1],'f',k?null:[.85,.85,.85,.85]);B.q(F,Q(t,R,0),Q(u,R,0),Q(u,R,d),Q(t,R,d),[Math.cos((t+u)/2),Math.sin((t+u)/2),0],'s')}
      cw(B);ring(B,F,c,sp-.1,1.78,1.98,0,.42,12,.42,Math.PI-.42);for(const v of[-1,1])B.box(F,c+v*1.62-.2,c+v*1.62+.2,sp-.35,sp+.72,0,.34,'flrb');
      for(let y=12.75,i=0;y<CAP-.4;y+=.42,i++){i&1?cw(B):rock(B);for(const[p,q]of[[a+.48,c-.72],[c+.72,z-.48]])B.box(F,p,q,y+.015,y+.405,0,i&1?.12:.07,'flrtb',i&1?1:.85)}}}
  for(let i=-1;i<2;i++){const c=m+i*K.da,sp=17-K.w;cw(B);if(!fine){B.panel(F,c-K.da/2,c-K.w,hb,CAP+.1);B.panel(F,c+K.w,c+K.da/2,hb,CAP+.1);archHole(B,F,c-K.w,c+K.w,hb,17,hb,CAP+.1)}else voussoirs(B,F,c,K.w,sp,K.da/2-.46,PB-.1);
    const g=K.da/3.22;for(let j=-1;j<2;j++){const p=c+j*g;if(!fine)column(B,F,p-(j<0?K.da/2-g:g/2),p+(j>0?K.da/2-g:g/2),p,.46,[[C1,21.72]],C1-.3,C2);sash(B,F,p,.46,C1,21.72,S(),{fine})}}
  cw(B);
  // columns on their pedestals
  if(fine)for(const c of cols){B.box(F,m+c-.76,m+c+.76,hb,8.55,0,.92,'flrt');B.box(F,m+c-.7,m+c+.7,8.55,PB-.35,0,.86,'flr');B.box(F,m+c-.78,m+c+.78,PB-.36,PB-.14,0,.94,'flrtb');B.bake=true;column6(B,F,m+c,.2,.5,PB,CAP);B.bake=false;
    cw(B);if(Math.abs(c)<b1-1){B.box(F,m+c-.62,m+c+.62,21.1,C2+.12,0,.62,'flrb');B.box(F,m+c-.55,m+c+.55,C1,21.1,0,.3,'flr')}}
  // entablature, stepping forward over the columns
  const seg=[],x0=.24,x1=.66,h=.62;let p=0;for(const[a,z]of[[-b2-h,-b1+h],[-K.da/2-h,-K.da/2+h],[K.da/2-h,K.da/2+h],[b1-h,b2+h]]){seg.push([p,m+a,x0],[m+a,m+z,x1]);p=m+z}seg.push([p,L,x0]);
  for(const[a,z,x]of seg){const e={m0:0,m1:0};if(!fine){B.bake=true;B.mould(F,a,z,[[0,CAP],[x,CAP],[x,18.55],[x+.05,18.56],[x+.05,18.85],[x+.13,18.9],[x+.13,18.98],[x,19.02],[x,19.8]],e);const C=B.c;B.c=SOOT;cornice(B,F,a,z,19.76,.62,x,{dent:false,...e});B.c=C;if(x===x1){B.box(F,a,z,CAP,19.86,0,x-.004,'lr');B.box(F,a,z,19.86,20.3,0,x+.5,'lrb')}if(a===0||z===L){B.box(F,a,z,19.86,20.3,0,x+.5,a?'r':'l');B.box(F,a,z,A2+.14,C2,0,.34,a?'r':'l');B.box(F,a,z,CAP,19.86,0,x,a?'r':'l')}B.mould(F,a,z,[[0,A2],[.05,A2+.02],[.12,A2+.14],[.34,A2+.2],[.36,A2+.36],[0,C2]],e);B.bake=false}
    else{const n=Math.max(1,Math.round((z-a)/.5)),q=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*q;B.box(F,c-.11,c+.11,19.93,20.07,x,x+.42,'flrb',.85)}}}
  if(fine){const g=K.da/3.22;for(let i=-1;i<2;i++)for(let j=-1;j<1;j++)for(let k=0;k<4;k++){const c=m+i*K.da+(j+.5)*g;B.box(F,c-g/2+.66,c+g/2-.66,C1+.08+k*.42,C1+.42+k*.42,0,.06,'flrtb')}
    const A=m-b1+.05,Lb=2*b1-.1,n=Math.max(1,Math.round(Lb/(K.da/3)));for(let i=1;i<n;i++){const c=A+i*Lb/n;B.c=SOOT.map(v=>v+34);B.box(F,c-.42,c+.42,C2+.66,24.98,-.45,.2,'flrt');lump(B,F,c,24.2,.13,.42,.16,.2);lump(B,F,c,23.75,.1,.2,.12,.2);cw(B)}
    for(const e of[-1,1]){const room=(e<0?m:L-m)-b2,a=e<0?.6:m+b2+.9,z=e<0?m-b2-.9:L-.6;B.box(F,a,z,GR-1.6,GR+.05,2.2,2.6,'fbt');balustrade(B,F,a,z,GR+.05,1.05,2.2,2.6,{pier:K.pt})}}
  // parapets: balusters, the inscription wall set back between two solid blocks
  if(!fine){B.box(F,0,m-b2,C2-.04,C2+.34,-.42,.06,'ft');B.box(F,m+b2,L,C2-.04,C2+.34,-.42,.06,'ft');B.box(F,m-b1,m+b1,C2-.04,C2+.7,-.42,.1,'ft');B.bake=true;B.panel(F,m-b1-.3,m+b1+.3,C2,27.6,-1.15);const C=B.c;B.c=SOOT;cornice(B,F,m-b1-.3,m+b1+.3,27.55,.5,-1.15,{dent:false,m0:0,m1:0});B.c=SOOT.map(v=>v+16);B.box(F,m-b1-.3,m+b1+.3,28.02,TOP-.55,-1.7,-1.25,'ft');B.box(F,m-2.6,m+2.6,TOP-.6,TOP-.2,-1.7,-1.22,'flrt');
    for(const e of[-1,1]){const a=m+e*(b1+K.pav/2)-K.pav/2-.5,z=a+K.pav+1,G=sub(F,a,z,.12);cw(B);B.box(G,0,G.L,C2-.05,27.5,-5,0,'flr');B.c=SOOT;B.mould(G,-.0,G.L,[[0,27.4],[.12,27.45],[.2,27.6],[.5,27.7],[.52,27.95],[.1,28.05],[-.1,28.1]],{m0:1,m1:1});B.box(G,.1,G.L-.1,28.0,28.65,-5,-.1,'flrt');B.box(G,.9,G.L-.9,28.65,TOP,-5,-.25,'flrt');cw(B)}B.bake=false}
  else{for(const[a,z]of[[.4,m-b2-.5],[m+b2+.5,L-.4]])balustrade(B,F,a,z,C2+.3,BT-C2-.34,-.38,0,{pier:K.pt});balustrade(B,F,m-b1+.05,m+b1-.05,C2+.66,24.72-C2-.7,-.4,.05,{pier:K.da/3});
    for(const e of[-1,1]){const c=m+e*(b1+K.pav/2),d=.27;{const N=24,O=(t,k,x)=>[c+Math.cos(t)*k,25.15+Math.sin(t)*k*1.45,x];for(let i=0;i<N;i++){const t=i*2*Math.PI/N,u=(i+1)*2*Math.PI/N;B.q(F,[c,25.15,d+.04],O(t,.56,d+.02),O(u,.56,d+.02),[c,25.15,d+.04],[0,0,1],'f',[.8,.8,.8,.8]);for(const[r,w]of[[.5,.06],[.7,.07]]){B.q(F,O(t,r,d+.09),O(u,r,d+.09),O(u,r+w,d+.09),O(t,r+w,d+.09),[0,0,1]);B.q(F,O(t,r+w,d-.05),O(u,r+w,d-.05),O(u,r+w,d+.09),O(t,r+w,d+.09),[Math.cos(t),Math.sin(t),0],'s')}}}for(let i=0;i<30;i++){const t=i*Math.PI/15;lump(B,F,c+Math.cos(t)*.63,25.15+Math.sin(t)*.92,.075,.12,.1,d,t+1.9)}for(let i=0;i<12;i++){const t=i*2.4,r=Math.sqrt(i/12)*.42;lump(B,F,c+Math.cos(t)*r,25.15+Math.sin(t)*r*1.5,.11,.14,.09,d,t)}for(let i=0;i<5;i++)lump(B,F,c-.24+i*.12,26.32,.07,.16,.14,d);for(const q of[-1,1])for(const y of[23.4,26.8])lump(B,F,c+q*1.45,y,.1,.26,.12,d)}}
}
// the loft between a Mall arch and its opposite number on the Trafalgar side
function tunnel(B,M,T,l,sp,lit,GH){const P=[at(M,l.cm-l.wm,-.33),at(M,l.cm+l.wm,-.33),at(T,l.ct-l.wt,-.33),at(T,l.ct+l.wt,-.33)],hb=GR-1.4,big=l.wm>2,W=[new Frame([P[0],P[3]]),new Frame([P[2],P[1]])],col=[182,174,156];B.bake=true;
  const mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  W.forEach((F,k)=>{lit(F,sp+3.2-hb,hb,.6);set(B,MAT.ASHLAR,col);const L=F.L;
    if(big){const n=l.i===0||(l.i<0)===(k===1)?2:3,g=L/(n+.4),w=.72,y1=11.9;let s=0;for(let i=0;i<n;i++){const c=L/2+(i-(n-1)/2)*g;B.panel(F,s,c-w,hb,12.4);archHole(B,F,c-w,c+w,hb,y1,hb,12.4);s=c+w;const bk=B.c;B.c=[60,57,52];B.panel(F,c-w,c+w,hb,y1,-.33,[.6,.6,.4,.4]);B.c=bk;ring(B,F,c,y1-w,w,w+.2,0,.07,8,0,Math.PI)}B.panel(F,s,L,hb,12.4);B.panel(F,0,L,12.4,sp);B.mould(F,0,L,[[0,sp-.3],[.1,sp-.26],[.16,sp-.1],[.16,sp],[0,sp+.03]],{m0:0,m1:0})}else B.panel(F,0,L,hb,sp);
    const n=7,m=big?6:3;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const V=(t,th)=>{const u=k?1-t:t,A=mid(P[0],P[3],u),Z=mid(P[1],P[2],u),C=mid(A,Z,.5),e=k?-1:1,x=[(A[0]-C[0])*e,(A[1]-C[1])*e],w=Math.hypot(...x),c=Math.cos(th),s=Math.sin(th),h=sp+s*w,uv=B.lmuv(F.R,t*L,h);return B.v(C[0]+x[0]*c,C[1]+x[1]*c,h,-x[0]/w*c,-x[1]/w*c,-s,t*L,h+th,uv[0],uv[1],.8-.25*s)};const q=Math.PI/2/n,a=V(j/m,i*q),b=V((j+1)/m,i*q),c=V((j+1)/m,(i+1)*q),d=V(j/m,(i+1)*q);B.tri(a,b,c);B.tri(a,c,d)}});
  B.bake=false;
  // carriageway or paving, on the lie of the land
  B.bake=true;set(B,big?MAT.ASPHALT:MAT.YORK,big?[92,90,90]:[168,162,150]);{const X=big?5.6:.7,rows=[];for(const d of big?[X,X-.5,.4]:[X])rows.push([at(M,l.cm-l.wm,d),at(M,l.cm+l.wm,d),d===X?.03:.16]);const ro=[...rows];for(const d of big?[.4,X-.5,X]:[X])ro.push([at(T,l.ct+l.wt,d),at(T,l.ct-l.wt,d),d===X?.03:.16]);
    const a=[];ro.forEach((r,i)=>{const n=i===rows.length?8:1,q=ro[i-1];for(let k=i?1:0;k<=(i?n:0);k++)a.push(i?[mid(q[0],r[0],k/n),mid(q[1],r[1],k/n),q[2]+(r[2]-q[2])*k/n]:r)});const F=W[0],V=(r,e)=>{const p=mid(r[0],r[1],e),q=B.lmuv(F.R,Math.max(.2,Math.min(F.L-.2,(p[0]-F.ax)*F.tx+(p[1]-F.ay)*F.ty)),GR+.4+e);return B.v(p[0],p[1],GH(p[0],p[1])+r[2],0,0,1,p[0],p[1],q[0],q[1],1)};for(let k=0;k<a.length-1;k++)for(let e=0;e<2;e++){const v=[V(a[k],e/2),V(a[k],(e+1)/2),V(a[k+1],(e+1)/2),V(a[k+1],e/2)];B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}}B.bake=false;
  if(big&&l.i)W.forEach((F,k)=>{const n=2;for(let i=0;i<n;i++){const c=F.L*(.34+.32*i),y=sp+.75;set(B,MAT.PLAIN,[44,50,58]);const N=8;for(let j=0;j<N;j++){const t=j*Math.PI/N,u=(j+1)*Math.PI/N,r=.8;B.q(F,[c,y,.02],[c+Math.cos(t)*r,y+Math.sin(t)*r,.02],[c+Math.cos(u)*r,y+Math.sin(u)*r,.02],[c,y,.02],[0,0,1])}}});
  if(big){const c=mid(mid(P[0],P[1],.5),mid(P[3],P[2],.5),.5);set(B,MAT.PLAIN,IRON);B.lathe(...c,[[.02,16.6],[.02,14.6],[.2,14.45],[.34,14.25],[.3,14.2]],6);B.lathe(...c,[[.22,13.4],[.24,13.5],[.12,13.3],[0,13.2]],6);set(B,MAT.PLAIN,[255,214,150]);B.emis=150;B.lathe(...c,[[.2,13.5],[.28,14.2]],6);B.emis=0;set(B,MAT.PLAIN,IRON)}
}
// wrought-iron gates, the royal arms in gilt above the centre pair
function gates(B,M,l){const F=M,c=l.cm,d=-.55,w=l.wm-.05,sp=17-l.wm;set(B,MAT.PLAIN,IRON);const bar=(s0,s1,h0,h1,t=.03)=>{B.box(F,s0,s1,h0,h1,d-t,d+t,'flrtb');B.q(F,[s0,h0,d-t],[s1,h0,d-t],[s1,h1,d-t],[s0,h1,d-t],[0,0,-1])};
  for(const h of[GR+.12,GR+1.3,GR+1.5,13.6,14.3])bar(c-w,c+w,h,h+.07);const n=B.low?20:36;for(let i=0;i<=n;i++){const s=-w+2*w*i/n,top=sp+Math.sqrt(Math.max(0,w*w-s*s)),t=i%9===0?.035:.014;bar(c+s-t,c+s+t,GR+.05,i%9===0?Math.min(top,14.6):top,t)}
  if(B.low)return;for(const e of[-1,1])for(let i=0;i<4;i++)ring(B,F,c+e*(.4+i*.66),13.98,.17,.21,d-.02,d+.02,10);
  for(const e of[-1,1])for(const[x,y,r]of[[1.95,14.75,.34],[1.35,14.72,.26],[2.2,15.4,.2],[1.62,15.45,.36],[1.2,16.1,.3],[.6,16.45,.22]])for(const k of[1,.55])ring(B,F,c+e*x,y,r*k-.035,r*k,d-.02,d+.02,10);
  set(B,MAT.PLAIN,GOLD);for(let i=1;i<18;i++)lump(B,F,c-w+2*w*i/18,13.45,.035,.12,.05,d+.03);for(const e of[-1,1])lump(B,F,c+e*.05,13.98,.1,.1,.06,d+.03)}
// the outer elevations, plainer, on the same levels
function outer(B,F,seed,fine){const L=F.L,hb=GR-2.8;cw(B);let sd=seed;const n=Math.floor((L-1.6)/2.9);if(n<1){if(!fine){B.panel(F,0,L,hb,C2)}}else{const p=L/n;for(let i=0;i<n;i++){const c=(i+.5)*p;if(!fine){column(B,F,i*p,(i+1)*p,c,.53,[[9.73,11.67],[13.05,14.98],[16.44,17.87],[C1,21.72]],hb,C2)}for(const[y0,y1,k]of[[9.73,11.67,0],[13.05,14.98,1],[16.44,17.87,0],[C1,21.72,0]])sash(B,F,c,.53,y0,y1,(sd+=37)&255,{fine,arch:k===1})}}
  cw(B);if(!fine){B.bake=true;B.mould(F,0,L,[[0,CAP],[.24,CAP],[.24,18.6],[.36,18.9],[.36,18.98],[.24,19.02],[.24,19.8]]);cornice(B,F,0,L,19.76,.62,.24,{dent:false});B.mould(F,0,L,[[0,A2],[.12,A2+.14],[.34,A2+.2],[.36,A2+.36],[0,C2]]);B.mould(F,0,L,[[.25,hb],[.25,9.3],[.1,9.5],[0,9.52]]);B.box(F,0,L,C2-.04,C2+.34,-.42,.06,'ft');B.bake=false}else if(L>1.5){balustrade(B,F,.2,L-.2,C2+.3,BT-C2-.34,-.38,0,{pier:2.9});for(let y=9.9;y<CAP-.3;y+=.52)for(const[a,z]of[[0,Math.min(.8,L*.2)],[L-Math.min(.8,L*.2),L]])B.box(F,a,z,y,y+.46,0,.06,'flrtb')}}
// the ends that face the open space: banded piers, a pediment, and the block with the King's cipher
function end(B,F,seed,fine,o){const L=F.L,c=L/2,hb=GR-1.8,w=o.niche?1.0:.55;cw(B);const W=o.niche?[[10.4,17.9]]:[[9.73,11.67],[13.05,14.98],[16.44,17.87]];
  if(!fine){B.bake=true;column(B,F,0,L,c,w,W,hb,C2);if(o.niche){recess(B,F,c-w,c+w,10.4,17.9,.5);set(B,MAT.ASHLAR,DARK);B.panel(F,c-w,c+w,10.4,17.9,-.5,[.8,.8,.6,.6]);cw(B)}
    B.mould(F,0,L,[[0,CAP],[.24,CAP],[.24,18.6],[.36,18.9],[.36,18.98],[.24,19.02],[.24,19.8]]);cornice(B,F,0,L,19.76,.62,.24,{dent:false});gablet(B,F,{a:-.55,z:L+.55,y:C1-.12,rise:L*.23+.2,dF:.24,x:.6,T:.3,D:.3,dent:fine?2:0});B.mould(F,0,L,[[0,A2],[.12,A2+.14],[.34,A2+.2],[.36,A2+.36],[0,C2]]);B.mould(F,0,L,[[.25,hb],[.25,9.3],[.1,9.5],[0,9.52]]);
    B.box(F,.05,L-.05,C2-.05,25.3,-3.4,-.05,'flrt');B.q(F,[.05,C2,-3.4],[L-.05,C2,-3.4],[L-.05,25.3,-3.4],[.05,25.3,-3.4],[0,0,-1]);B.box(F,.75,L-.75,25.3,26.3,-3.2,-.3,'flrt');B.mould(F,.75,L-.75,[[-.3,26.2],[-.1,26.28],[-.08,26.45],[-.5,26.5]],{m0:1,m1:1});B.bake=false}
  if(!o.niche)for(const[y0,y1]of W)sash(B,F,c,w,y0,y1,(seed+=37)&255,{fine,arch:y0>13&&y0<14});
  if(fine){cw(B);for(let y=9.7;y<CAP-.3;y+=.52)for(const[a,z]of[[0,c-w-.3],[c+w+.3,L]])B.box(F,a,z,y+.02,y+.48,0,.1,'flrtb');
    if(o.niche){B.box(F,c-1.15,c+1.15,9.9,10.4,-.4,.7,'flrtb');swag(B,F,c,15.2,.75,.3,.12,9)}
    for(let i=0;i<7;i++)lump(B,F,c+(i-3)*.32,24.1+(i===3?.22:0),.16,i===3?.32:.22,.1,-.05);for(const e of[-1,1])lump(B,F,c+e*(L/2-1),24.1,.1,.42,.12,-.05)}}
export function arch(B,ctx,GH){const{triF}=ctx,M=mall(),T=traf(),lit=(S,H,y0,res=.6)=>{S.R=B.rect(S.L,H,res);S.R.y0=y0;S.R.pts=S.p;return S};B.sel(-424,-343,'hero');lit(M,30,GR-1.8);lit(T,30,GR-1.8);
  const fr=[];const add=(p,q,k,o)=>{const F=lit(new Frame([p,q],o?.k0??1,o?.k1??1),30,GR-2.8,.9);fr.push([F,k,o||{}])};
  add(NW[0],NW[3],'end',{k0:0});add(NW[3],NW[4],'out');add(NW[4],NW[6],'out');add(NW[6],NW[7],'out',{k0:0,k1:0});add(NW[7],NW[8],'end',{niche:1,k0:0,k1:0});
  add(SE[0],SE[1],'end',{niche:1,k0:0});add(SE[1],SE[2],'out');for(let i=2;i<6;i++)add(SE[i],SE[i+1],'out',{k0:0,k1:0});add(SE[6],SE[7],'out');add(SE[7],SE[8],'out',{k0:0,k1:0});add(SE[8],SE[10],'out');add(SE[10],SE[12],'end',{k1:0});
  for(const fine of[false,true]){const S=(x,y)=>B.sel(x,y,fine?'hi':'hero');B.bake=!fine;S(-424,-346);crescent(B,M,MK,{fine,seed:11});B.bake=!fine;S(-414,-337);crescent(B,T,TK,{fine,seed:77});for(const[F,k,o]of fr){B.bake=!fine;S(...at(F,F.L/2,.5));(k==='end'?end:outer)(B,F,F.L*31|0,fine,o)}}
  B.sel(-424,-343,'hero');const LN=lanes(M,T);for(const l of LN)tunnel(B,M,T,l,l.wm>2?17-l.wm:10.35,lit,GH);gates(B,M,LN[1]);{const p=M.at(LN[1].cm,-.42);(ctx.statues??=[]).push({k:'armsg',x:p[0],y:p[1],h:15.05,hd:(Math.atan2(p[4],p[5])*180/Math.PI+360)%360,s:1.0})}
  ctx.archLamps=[[M,MK],[T,TK]].flatMap(([F,K])=>[-1,1].map(e=>at(F,F.mid+e*(1.5*K.da+K.pav/2+.2),4.2)));
  for(const[F,k,o]of fr)if(o.niche){const p=F.at(F.L/2,-.5);ctx.statues.push({k:'arms1',x:p[0],y:p[1],h:15.45,hd:(Math.atan2(p[4],p[5])*180/Math.PI+360)%360,s:1.25})}
  // roofs: gutter, slate slope, lead flat; the attic mass over the arches
  const e=MK.pav+1.5*MK.da,f=TK.pav+1.5*TK.da;
  for(const p of[[...arcPts(T,T.mid+f,T.L,-.4,5),NW[2],NW[3],NW[4],NW[6],NW[7],...arcPts(M,0,M.mid-e,-.4,5)],[...arcPts(M,M.mid+e,M.L,-.4,5),SE[1],SE[2],SE[6],SE[7],SE[8],SE[10],...arcPts(T,0,T.mid-f,-.4,5)]]){const a=inset(p,1.7),z=inset(p,2.9);B.bake=true;set(B,MAT.LEAD,LEAD);B.poly(p,[],C2+.05,1,triF);B.poly(z,[],26.05,1,triF);set(B,MAT.SLATE,[96,100,108]);for(let i=0;i<p.length;i++){const j=(i+1)%p.length,F=new Frame([a[i],a[j]]),dx=F.nx,dy=F.ny,V=(q,h)=>B.v(q[0],q[1],h,dx*.8,dy*.8,.6,(q[0]-F.ax)*F.tx+(q[1]-F.ay)*F.ty,h,1/2048,1/2048,1),I=[V(a[i],C2),V(a[j],C2),V(z[j],26.05),V(z[i],26.05)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}B.bake=false}
  {const b1=e+.4,b2=f+.4,p=[...arcPts(M,M.mid-b1,M.mid+b1,-1.6,12),...arcPts(T,T.mid-b2,T.mid+b2,-1.6,12)];B.bake=true;set(B,MAT.LEAD,LEAD);B.poly(p,[],TOP-.7,1,triF);cw(B);for(const[a,z]of[[at(M,M.mid+b1,-1.6),at(T,T.mid-b2,-1.6)],[at(T,T.mid+b2,-1.6),at(M,M.mid-b1,-1.6)]]){const F=lit(new Frame([a,z]),7,C2,1);B.panel(F,0,F.L,C2,TOP);B.q(F,[0,TOP-.8,-.4],[F.L,TOP-.8,-.4],[F.L,TOP,-.4],[0,TOP,-.4],[0,0,-1]);B.box(F,0,F.L,TOP-.1,TOP,-.4,0,'t')}B.bake=false;
    const c=at(M,M.mid,-4.5);set(B,MAT.PLAIN,WHITE);B.lathe(...c,[[.5,TOP-.8],[.45,TOP+.4],[.17,TOP+.5],[.15,TOP+9],[.09,TOP+9.1],[.06,47]],8);set(B,MAT.PLAIN,GOLD);B.lathe(...c,[[0,46.95],[.14,47.1],[.14,47.2],[0,47.35]],8);for(const[F,k]of[[M,.07],[M,.93],[T,.08],[T,.92],[M,.2],[T,.8]]){const q=F.at(F.L*k,-4.2),G=new Frame([[q[0]-q[2]*1.6,q[1]-q[3]*1.6],[q[0]+q[2]*1.6,q[1]+q[3]*1.6]]);B.bake=true;cw(B);B.box(G,0,3.2,26,29.1,-.9,0,'flr');B.q(G,[0,26,-.9],[3.2,26,-.9],[3.2,29.1,-.9],[0,29.1,-.9],[0,0,-1]);B.c=SOOT;B.box(G,-.12,3.32,29.1,29.4,-1.02,.12,'flrt');B.bake=false;set(B,MAT.CONCRETE,[176,112,76]);for(let i=0;i<5;i++){const u=G.at(.4+i*.6,-.45);B.lathe(u[0],u[1],[[.16,29.4],[.13,30.1],[.17,30.15],[.1,30.16]],7)}}
    ctx.arch={M,sub,flag:[...c,46.6]}}
}
// where the lamp standards stand: on the kerbs either side of the carriageways, on both faces; with the direction along the wall
export function archLampAt(){return[[traf(),14.7,4.3],[mall(),15.4,4.3]].flatMap(([F,u,d])=>[-1,1].map(e=>{const p=F.at(F.mid+e*u,d);return[p[0],p[1],p[2],p[3]]}))}
