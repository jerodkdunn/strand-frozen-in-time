// St Mary-le-Strand, measured from one frontal photograph (camera solved on the columns, pediment, porch and vane; 1.9 px over 17 points), with the flank bays from a second and the plan from the map.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{cornice as cornice0,balustrade,glass,pediment as pediment0}from'./facade.js?v=9e65f2b7';
import{corinthian,corPilaster,ionic,ionPilaster,lump,swag}from'./orders.js?v=9e65f2b7';
import{gablet as gablet0,recess}from'./gallery.js?v=9e65f2b7';
import{archHole,ring,disc}from'./stmartin.js?v=9e65f2b7';
// the ladder of levels, metres above sea level
const G=14.55,FL=16.36,L1=21.66,L2=23.07,FU=24.3,CU=29.3,TB=30.57,BT=31.87;export const TOP=TB;
const PORT=[216,208,190],PANEL=[204,195,175],LEAD=[142,148,152],GOLD=Object.assign([222,170,72],{mt:.95}),DK=[30,30,30],IRON=[22,23,24];
const set=(B,m,c)=>{B.m=m;B.c=c},cw=B=>set(B,MAT.ASHLAR,W);
// Portland stone in the lee of the rain turns black: cornices and hoods are painted with it, the flanks are browner than the west front
const SOOT=[116,110,100],dirty=(f,q=1)=>(B,...a)=>{const C=B.c;B.c=C.map((v,i)=>v*(1-q)+SOOT[i]*q);f(B,...a);B.c=C};let W=PORT;
const cornice=dirty(cornice0,.85),pediment=dirty(pediment0,.6),gablet=dirty(gablet0,.6);
// local axes of the church: s to the right as you face the west front, y in along the nave
const O=[388.09,259.01],T=[.5183,-.8552],A=[.8552,.5183],P=(s,y)=>[O[0]+T[0]*s+A[0]*y,O[1]+T[1]*s+A[1]*y];
export const footprint=[P(-6.845,0),P(6.845,0),P(6.845,26.3),P(-6.845,26.3)];
const X=.44,RC=.3; // how far the column pairs step forward, column radius
const urn2=(B,x,y,h,s=1)=>B.lathe(x,y,[[.3,h],[.3,h+.1],[.15,h+.18],[.12,h+.28],[.3,h+.46],[.35,h+.68],[.3,h+.8],[.22,h+.84],[.27,h+.9],[.2,h+1.02],[.1,h+1.1],[.1,h+1.16],[0,h+1.3]].map(p=>[p[0]*s,h+(p[1]-h)*s]),B.low?8:12);
// banded masonry around an opening
function bands(B,F,a,z,wa,wz,y0,y1,ho,h1,x=.05){const n=Math.round((y1-y0)/.44),h=(y1-y0)/n;for(let i=0;i<n;i++){const p=y0+i*h+.022,q=y0+(i+1)*h-.022;if(q<ho||p>h1)B.box(F,a,z,p,q,0,x,'ftb');else{B.box(F,a,wa,p,q,0,x,'frtb');B.box(F,wz,z,p,q,0,x,'fltb')}}}
// small arched window or blind niche in its own little temple front: moulded frame, scrolled brackets, fruit, a peaked or a rounded hood
function aedicule(B,F,c,w,y0,y1,o){const a=c-w,z=c+w,sp=y1-w,t=.17,d=.13;cw(B);
  if(o.blind){B.q(F,[a,y0,0],[a,y0,-.3],[a,sp,-.3],[a,sp,0],[1,0,0],'s',[.7,.45,.45,.7]);B.q(F,[z,y0,0],[z,y0,-.3],[z,sp,-.3],[z,sp,0],[-1,0,0],'s',[.7,.45,.45,.7]);set(B,MAT.ASHLAR,PANEL);B.panel(F,a,z,y0,y1,-.3,[.8,.8,.5,.5]);cw(B)}
  else glass(B,F,a,z,y0,y1,-.34,10,o.seed,[66,68,68],{arch:w});
  if(o.lod)return;
  B.box(F,a-t,a,y0-.02,sp,0,d,'flr');B.box(F,z,z+t,y0-.02,sp,0,d,'flr');ring(B,F,c,sp,w,w+t,0,d,12,0,Math.PI);B.box(F,a-t-.05,z+t+.05,y0-.16,y0,0,d+.05,'flrtb');B.box(F,a-t-.06,a-t+.05,y0,sp,0,d+.04,'flr');B.box(F,z+t-.05,z+t+.06,y0,sp,0,d+.04,'flr');
  const H=y1+.36,W=w+.5;for(const e of[-1,1]){const p=c+e*(w+.31);B.box(F,p-.1,p+.1,H-.3,H+.04,0,.3,'flrb');B.box(F,p-.08,p+.08,H-.56,H-.3,0,.18,'flrb');lump(B,F,p,H-.62,.1,.12,.16)}
  if(!B.low){swag(B,F,c,y1+.24,w*.8,-.06,.085,5);lump(B,F,c,y1+.2,.13,.15,.2)}
  B.box(F,c-W+.05,c+W-.05,H-.02,H+.1,0,.22,'flrb');pediment(B,F,c-W-.1,c+W+.1,H+.06,.36,0,o.seg,o.seg?.36:.38)}
// tablet with ears
const tablet=(B,F,c,y0,y1,w)=>{B.box(F,c-w,c+w,y0,y1,0,.1,'flrtb');B.box(F,c-w-.12,c+w+.12,y1-.1,y1,0,.13,'flrtb');B.box(F,c-w*.55,c+w*.55,y0-.07,y0,0,.1,'flrb')};
// upper bay with the small window
function bayA(B,F,a,z,c,o){const w=.43,y0=25.0,y1=27.13;cw(B);B.panel(F,a,c-w,L2,CU);B.panel(F,c+w,z,L2,CU);archHole(B,F,c-w,c+w,y0,y1,L2,CU);aedicule(B,F,c,w,y0,y1,o);if(o.lod)return;const p=Math.max(a+.12,c-1.12),q=Math.min(z-.12,c+1.12);bands(B,F,p,q,c-w-.24,c+w+.24,24.7,29.0,24.8,28.0);tablet(B,F,c,28.16,28.62,.42)}
// lower bay with niche or window
function bayL(B,F,a,z,c,o){const w=.46,y0=17.75,y1=20.25;cw(B);B.panel(F,a,c-w,FL-.1,L1+.1);B.panel(F,c+w,z,FL-.1,L1+.1);archHole(B,F,c-w,c+w,y0,y1,FL-.1,L1+.1);aedicule(B,F,c,w,y0,y1,o);if(o.lod)return;const p=Math.max(a+.12,c-1.2),q=Math.min(z-.12,c+1.2);bands(B,F,p,q,c-w-.24,c+w+.24,16.5,21.55,17.55,21.2);set(B,MAT.ASHLAR,PANEL);tablet(B,F,c,16.75,17.3,.46);cw(B)}
// big arched window between columns, standing on its own small order
function bayB(B,F,a,z,c,o,y0=FU){const w=1.0,y1=28.8,sp=y1-w,d=.16;cw(B);B.panel(F,a,c-w,L2,CU);B.panel(F,c+w,z,L2,CU);archHole(B,F,c-w,c+w,y0,y1,L2,CU);glass(B,F,c-w,c+w,y0,y1,-.34,10,o.seed,[70,74,74],{arch:w});cw(B);if(o.lod)return;
  ring(B,F,c,sp,w,w+.27,0,.1,14,0,Math.PI);ring(B,F,c,sp,w+.18,w+.3,0,.15,14,0,Math.PI);B.box(F,c-.12,c+.12,y1-.03,CU+.02,0,.26,'flrb');lump(B,F,c,y1+.2,.12,.17,.22,.12);
  for(const e of[-1,1]){const i=c+e*(w+.02),j=c+e*Math.min(w+.78,(e<0?c-a:z-c)-.05),p=Math.min(i,j),q=Math.max(i,j),m=e*.17;for(const v of[i+m,j-m]){B.box(F,v-.17,v+.17,FU,26.62,0,d,'flr');B.box(F,v-.21,v+.21,FU,FU+.16,0,d+.04,'flrt');B.mould(F,v-.17,v+.17,[[d+.03,26.6],[d,26.68],[d+.06,26.95],[d+.14,27.12],[d+.14,27.2]],{m0:.8,m1:.8});if(!B.low)for(const u of[-.1,.1]){lump(B,F,v+u,26.82,.075,.13,.07,d);lump(B,F,v+u*.6,27.03,.06,.09,.09,d+.03)}}
    B.mould(F,p,q,[[0,27.18],[d+.02,27.19],[d+.02,27.38],[d+.06,27.4],[d-.02,27.44],[d-.02,27.58],[d+.12,27.66],[d+.26,27.74],[d+.26,27.82],[0,27.87]],{m0:0,m1:0});
    B.q(F,[c+e*(w+.42),28.2,.015],[c+e*(w+.78),28.2,.015],[c+e*(w+.78),28.95,.015],[c+e*(w+.1),28.95,.015],[0,0,1],'f',[.55,.55,.55,.55])}}
// lower entablature, pedestal course and upper entablature over [a,z], standing x forward
function ents(B,F,a,z,x,lod,o={}){cw(B);const e={m0:o.m0??(a<.01?F.k0:0),m1:o.m1??(z>F.L-.01?F.k1:0)};B.bake=true;
  B.mould(F,a,z,[[0,L1],[x,L1],[x,21.86],[x+.03,21.87],[x+.03,22.02],[x+.09,22.07],[x+.09,22.12],[x,22.15],[x,22.47]],e);cornice(B,F,a,z,22.45,.62,x,{dent:!lod,...e});
  B.mould(F,a,z,[[x+.02,L2-.02],[x+.02,23.2],[x-.04,23.26],[x-.04,23.9],[x+.05,23.96],[x+.09,24.02],[x+.09,24.12],[x-.02,24.17],[-.02,24.18]],e);
  if(!o.low){B.mould(F,a,z,[[0,CU],[x,CU],[x,29.5],[x+.03,29.51],[x+.03,29.68],[x+.09,29.74],[x+.09,29.8],[x,29.83],[x,30.1]],e);cornice(B,F,a,z,30.06,.5,x,{dent:false,...e});if(!lod){B.bake=false;const n=Math.max(1,Math.round((z-a)/.34)),w=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*w;B.box(F,c-.07,c+.07,30.17,30.27,x,x+.22,'flrb',.85)}}}
  B.bake=false}
const piers=(B,F,c,d0=-.35,d1=.12,w=.29)=>{cw(B);B.box(F,c-w,c+w,TB-.05,BT-.12,d0,d1,'flrt');B.box(F,c-w-.05,c+w+.05,BT-.14,BT+.03,d0-.05,d1+.05,'flrtb');B.q(F,[c-w,TB,d0],[c+w,TB,d0],[c+w,BT,d0],[c-w,BT,d0],[0,0,-1])};
function bal(B,F,a,z,lod){cw(B);B.box(F,a,z,TB-.05,TB+.36,-.32,.08,'ft');if(lod)B.box(F,a,z,TB+.36,BT,-.3,.05,'ft');else balustrade(B,F,a,z,TB+.32,.98,-.3,.05,{pier:9})}
// rounded pediment
function segped(B,F,a,z,y,rise,dF,D){const c=(a+z)/2,w=(z-a)/2,R=(w*w+rise*rise)/(2*rise),hc=y+rise-R,t0=Math.asin(w/R),n=12,x=.42,Th=.3;const V=(t,r,d)=>[c+Math.sin(t)*r,hc+Math.cos(t)*r,d];
  for(let i=0;i<n;i++){const t=-t0+2*t0*i/n,u=-t0+2*t0*(i+1)/n,m=(t+u)/2,p=V(t,R,dF),q=V(u,R,dF);B.q(F,[p[0],y,dF],[q[0],y,dF],q,p,[0,0,1],'f',[.85,.85,.65,.65]);
    for(const[r0,d0,r1,d1]of[[R,dF,R+.04,dF+.16],[R+.04,dF+.16,R+.12,dF+.2],[R+.12,dF+.2,R+.14,dF+x-.05],[R+.14,dF+x-.05,R+Th,dF+x]]){const l=Math.hypot(r1-r0,d1-d0),nd=(r1-r0)/l,nr=-(d1-d0)/l,k=nr<-.4?.65:.9;B.q(F,V(t,r0,d0),V(u,r0,d0),V(u,r1,d1),V(t,r1,d1),[Math.sin(m)*nr,Math.cos(m)*nr,nd],'f',[k,k,k,k])}
    B.q(F,V(t,R+Th,dF+x),V(u,R+Th,dF+x),V(u,R+Th,-D),V(t,R+Th,-D),[Math.sin(m),Math.cos(m),0],'t');const p1=V(t,R+Th,-D),q1=V(u,R+Th,-D);B.q(F,[p1[0],y,-D],[q1[0],y,-D],q1,p1,[0,0,-1])}
  for(const e of[-1,1]){const p=V(e*t0,R,dF),q=V(e*t0,R+Th,dF+x);B.q(F,[p[0],y,dF+x],[q[0],q[1],dF+x],[q[0],q[1],-D],[p[0],y,-D],[e,.1,0],'s')}}
export function myWall(B,F,b,st,o){
  const L=F.L,lod=o.lod,hb=o.hb;W=L>20?[188,173,148]:o.west?PORT:[180,168,146];let sd=o.seed;const S=k=>({lod,seed:(sd+=37)&255,...k});cw(B);
  B.panel(F,0,L,hb,FL-.1,.12);B.mould(F,0,L,[[.12,FL-.12],[.2,FL-.1],[.2,FL+.02],[.05,FL+.08],[0,FL+.1]]);
  B.panel(F,0,L,L1,L2);B.panel(F,0,L,CU,TB);
  if(L>20){ // flank: seven bays, the pedimented ones pushed forward on their columns
    const n=3.13,w=(L-2*n)/5,C=[0,1,2,3,4,5].map(i=>n+i*w),nrm=(a,z)=>{ents(B,F,a,z,.12,lod)};
    bayL(B,F,0,n,1.72,S({}));bayL(B,F,L-n,L,L-1.72,S({}));bayA(B,F,0,n,1.72,S({}));bayA(B,F,L-n,L,L-1.72,S({}));
    for(let i=0;i<5;i++){const a=C[i],z=C[i+1],c=(a+z)/2;bayL(B,F,a,z,c,S({blind:1,seg:i%2===1}));bayB(B,F,a,z,c,S({}))}
    const e=RC*1.25;nrm(0,C[0]-e);nrm(C[1]+e,C[2]-e);nrm(C[3]+e,C[4]-e);nrm(C[5]+e,L);
    for(const i of[0,2,4]){const a=C[i]-e,z=C[i+1]+e;ents(B,F,a,z,X,lod,{m0:0,m1:0});cw(B);if(i===2)segped(B,F,a-.4,z+.4,TB-.06,1.0,X,.35);else gablet(B,F,{a:a-.42,z:z+.42,y:TB-.1,rise:1.15,dF:X,x:.44,T:.27,D:.3,dent:0});B.box(F,a,z,TB-.1,BT-.1,-.5,-.1,'ft')}
    if(!lod)for(const c of C){cw(B);B.box(F,c-RC*1.42,c+RC*1.42,L2,FU-.1,0,X+.1,'flrt');ionic(B,F,c,.1,RC,FL+.12,L1,{half:1});B.bake=true;corinthian(B,F,c,.1,RC,FU,CU,{plain:1,pl:.14,cap:.72});B.bake=false}
    for(const[a,z]of[[.55,C[0]-.3],[C[1]+.3,C[2]-.3],[C[3]+.3,C[4]-.3],[C[5]+.3,L-.55]])bal(B,F,a,z,lod);
    for(const c of C)piers(B,F,c);
  }else{const west=o.west,m=L/2;
    if(west){const cp=[m-3.34,m-2.36,m+2.36,m+3.34];
      for(const e of[-1,1]){const c=m+e*4.88,a=e<0?0:m+3.7,z=e<0?m-3.7:L;bayA(B,F,a,z,c,S({}));bayL(B,F,a,z,c,S({seg:1}))}
      cw(B);for(const[a,z]of[[m-3.7,m-1.75],[m+1.75,m+3.7]])B.panel(F,a,z,L2,CU);bayB(B,F,m-1.75,m+1.75,m,S({}),FU);
      // door under the porch, a fanlight over it
      cw(B);B.panel(F,m-3.7,m-.85,FL-.1,L1);B.panel(F,m+.85,m+3.7,FL-.1,L1);archHole(B,F,m-.85,m+.85,FL,20.6,FL-.1,L1);glass(B,F,m-.85,m+.85,19.5,20.6,-.34,0,9,[52,44,36],{arch:.85});set(B,MAT.PLAIN,[38,30,24]);for(const e of[-1,1]){B.panel(F,e<0?m-.85:m+.02,e<0?m-.02:m+.85,FL,19.4,-.36,[.7,.7,.5,.5]);for(let i=0;i<3;i++)B.box(F,m+e*.43-.3,m+e*.43+.3,FL+.15+i*.98,FL+1.0+i*.98,-.36,-.32,'flrtb')}cw(B);B.box(F,m-.85,m+.85,19.35,19.55,-.36,-.2,'ftb');
      if(!lod){ring(B,F,m,19.75,.85,1.12,0,.12,12,0,Math.PI);for(const e of[-1,1])B.box(F,m+(e<0?-1.12:.85),m+(e<0?-.85:1.12),FL,19.75,0,.12,'flr');for(const e of[-1,1])for(const v of[1.5,2.65])ionPilaster(B,F,m+e*v,.5,FL+.1,L1,.12)}
      ents(B,F,0,m-3.72,.12,lod);ents(B,F,m+3.72,L,.12,lod);ents(B,F,m-3.72,m+3.72,X,lod,{m0:0,m1:0});cw(B);
      if(!lod){for(const c of cp){B.box(F,c-RC*1.42,c+RC*1.42,L2,FU-.1,0,X+.1,'flrt');B.bake=true;corinthian(B,F,c,.17,RC,FU,CU,{plain:1,pl:.14,cap:.72});B.bake=false}}
      gablet(B,F,{a:m-4.13,z:m+4.13,y:TB-.12,rise:1.47,dF:X,x:.44,T:.3,D:.3,dent:0});B.box(F,m-3.7,m+3.7,TB-.1,BT-.1,-.5,-.1,'ft');for(const c of[m-3.35,m+3.35])piers(B,F,c);bal(B,F,.55,m-3.65,lod);bal(B,F,m+3.65,L-.55,lod)
    }else{ // east end: the straight pieces either side of the apse
      for(const e of[-1,1]){const a=e<0?0:m+3.05,z=e<0?m-3.05:L,c=e<0?1.95:L-1.95;bayA(B,F,a,z,c,S({}));cw(B);const w=.5;B.panel(F,a,c-w,FL-.1,L1);B.panel(F,c+w,z,FL-.1,L1);B.panel(F,c-w,c+w,18.75,L1);recess(B,F,c-w,c+w,FL-.1,18.75,.3);set(B,MAT.PLAIN,[40,34,30]);B.panel(F,c-w,c+w,FL-.1,18.75,-.3,[.7,.7,.4,.4]);cw(B);ents(B,F,a,z,.12,lod,{m0:e<0?F.k0:0,m1:e<0?0:F.k1});
        if(!lod){B.box(F,c-w-.16,c-w,FL,18.9,0,.11,'flr');B.box(F,c+w,c+w+.16,FL,18.9,0,.11,'flr');B.box(F,c-w-.16,c+w+.16,18.75,18.95,0,.11,'flrtb');swag(B,F,c,19.12,.45,-.05,.08,5);pediment(B,F,c-.85,c+.85,19.28,.34,0,true,.3);bands(B,F,a+(e<0?.95:.1),z-(e<0?.1:.95),c-w-.22,c+w+.22,16.5,21.5,16,19.8);tablet(B,F,c,20.3,21.0,.45)}
        bal(B,F,e<0?.55:a,e<0?z:L-.55,lod)}}
  }
  if(!lod)for(const c of[.42,L-.42]){cw(B);corPilaster(B,F,c,.66,FU,CU,.12);ionPilaster(B,F,c,.66,FL+.1,L1,.12)}
  for(const c of[.3,L-.3])piers(B,F,c,-.55,.08)
}
// rectangle of four frames round (0,yc), half sizes hw (across) and hd (along the nave); fn(frame,length,k) k:0 west 1 south 2 east 3 north
const four=(yc,hw,hd,fn)=>{const c=[P(-hw,yc-hd),P(hw,yc-hd),P(hw,yc+hd),P(-hw,yc+hd)];for(let i=0;i<4;i++){const S=new Frame([c[i],c[(i+1)%4]],1,1);S.R=null;fn(S,S.L,i)}};
export function myHero(B,ctx,GH){
  const{triF}=ctx;W=PORT;B.sel(...P(0,2),'hero');const lid=(yc,hw,hd,h,c=LEAD,up=1)=>{set(B,c===LEAD?MAT.LEAD:MAT.ASHLAR,c);B.poly([P(-hw,yc-hd),P(hw,yc-hd),P(hw,yc+hd),P(-hw,yc+hd)],[],h,up,triF);cw(B)};
  const lit=(S,H,y0,res=.5)=>{S.R=B.rect(S.L,H,res);S.R.y0=y0;S.R.pts=S.p;return S};
  // roof: low lead ridge behind the parapets
  {const F=new Frame([P(0,.6),P(0,25.7)]);F.R=null;B.bake=true;set(B,MAT.LEAD,LEAD);const l=F.L,w=6.4;for(const e of[-1,1])B.q(F,[4,TB+2.35,0],[l,TB+1.4,0],[l,TB-.1,e*w],[4,TB-.1,e*w],[0,.95,e*.3],'t');B.q(F,[4,TB-.1,-w],[4,TB-.1,w],[4,TB+2.35,.02],[4,TB+2.35,-.02],[-1,0,0],'s');B.q(F,[l,TB-.1,-w],[l,TB-.1,w],[l,TB+1.4,.02],[l,TB+1.4,-.02],[1,0,0],'s');B.bake=false}
  cw(B);for(const y of[.25,26.05])for(const s of[-6.55,6.55])urn2(B,...P(s,y),BT+.02,.8);for(const s of[-3.35,3.35])urn2(B,...P(s,.12),BT+.02,.8);
  {const n=3.13,w=(26.3-2*n)/5;for(let i=0;i<6;i++)for(const s of[-6.73,6.73]){cw(B);urn2(B,...P(s,n+i*w),BT+.02,.85)}}
  // ---- half-round porch
  const arc=(r,n,a0=-Math.PI/2,a1=Math.PI/2)=>[...Array(n+1)].map((_,i)=>{const t=a0+(a1-a0)*i/n;return P(Math.sin(t)*r,-Math.cos(t)*r)}),R=3.3,rc=.275,g=GH(...P(0,-7.5));cw(B);B.bake=true;
  {const E=lit(new Frame(arc(R+.3,16),0,0),9,FL-1),x=0;B.mould(E,0,E.L,[[0,L1+.08],[x,21.95],[x+.03,21.96],[x+.03,22.12],[x+.08,22.16],[x+.08,22.2],[x,22.22],[x,22.44]]);cornice(B,E,0,E.L,22.4,.58,0,{});
    const I=arc(R-.32,16);B.poly([...E.p,...I.slice().reverse()],[],L1+.08,-1,triF,{F:E,ao:.6});const W=new Frame(I.slice().reverse());W.R=E.R;B.panel(W,0,W.L,L1+.08,22.3,0,[.6,.6,.45,.45]);B.poly(I,[],22.3,-1,triF,{F:E,ao:.45});
    for(const t of[-62,-20.4,20.4,62]){const a=t*Math.PI/180,m=(a+Math.PI/2)*(R+.3),D=P(Math.sin(a)*R,-Math.cos(a)*R),n=[T[0]*Math.sin(a)-A[0]*Math.cos(a),T[1]*Math.sin(a)-A[1]*Math.cos(a)],K=new Frame([[D[0]+n[1]*.5,D[1]-n[0]*.5],[D[0]-n[1]*.5,D[1]+n[0]*.5]]);lit(K,6.2,FL-.3,.5);ionic(B,K,.5,0,rc,FL+.1,L1+.08,{})}
    for(const s of[-R,R]){const K=lit(new Frame([P(s-.3,-.16),P(s+.3,-.16)]),6,FL-.3);ionPilaster(B,K,.3,.52,FL+.1,L1+.08,.12)}
    // steps
    const n=Math.max(6,Math.round((FL-g)/.15)),t=(FL-g)/n;for(let i=0;i<n;i++){const r=R+.62+i*.34,h=FL-i*t,Q=arc(r,14),S=new Frame(Q);S.R=null;B.panel(S,0,S.L,h-t-(i===n-1?.4:0),h,0,[.75,.75,.95,.95]);const I2=i?arc(r-.34,14):[P(0,0)];B.poly(i?[...Q,...I2.slice().reverse()]:Q,[],h,1,triF)}
    // ribbed lead half-dome and its urn
    set(B,MAT.LEAD,LEAD);const an=Math.atan2(-A[1],-A[0]),dome=[[4.12,22.95],[3.75,23.16],[3.1,23.55],[2.3,23.88],[1.5,24.1],[.95,24.2]];B.lathe(...P(0,0),dome,20,{a0:an-Math.PI/2,a1:an+Math.PI/2,ur:2});B.bake=false;
    for(let i=1;i<16;i++){const a=an-Math.PI/2+Math.PI*i/16,c=Math.cos(a),q=Math.sin(a),o=P(0,0);for(let j=0;j<dome.length-1;j++){const[r0,h0]=dome[j],[r1,h1]=dome[j+1],v=(r,h,e,u)=>B.v(o[0]+c*r-q*e,o[1]+q*r+c*e,h+u,-q*Math.sign(e)*.5+c*.2,c*Math.sign(e)*.5+q*.2,.8,r,h,1/2048,1/2048,u?1:.6);const k=[v(r0,h0,-.05,0),v(r1,h1,-.045,0),v(r1,h1,0,.07),v(r0,h0,0,.07),v(r0,h0,.05,0),v(r1,h1,.045,0),v(r1,h1,1e-6,.07),v(r0,h0,1e-6,.07)];B.tri(k[0],k[1],k[2]);B.tri(k[0],k[2],k[3]);B.tri(k[4],k[5],k[6]);B.tri(k[4],k[6],k[7])}}
    cw(B);B.bake=true;B.lathe(...P(0,-.95),[[.95,24.12],[.95,24.24],[.7,24.3],[.48,24.42],[.44,24.6],[.36,24.75],[.2,24.92],[.18,25.02],[.36,25.12],[.6,25.24],[.7,25.4],[.6,25.52],[.34,25.58],[.22,25.7],[.26,25.8],[.16,25.88],[.2,25.98],[.2,26.1],[.12,26.22],[0,26.28]],18);B.bake=false}
  apse(B,ctx,lit,GH);tower(B,ctx,lid);forecourt(B,ctx,GH)
}
function apse(B,ctx,lit,GH){W=[186,174,152];const{triF}=ctx,yc=26.3-.65,R=3.12,D=Math.PI/180,AN=[-78,-68,-36,-26,-16,16,26,36,68,78].map(v=>v*D);
  // three flat facets carry the windows, the narrow ones the pilasters
  const pts=[-78,-68,-60,-44,-36,-26,-16,-8,8,16,26,36,44,60,68,78].map(v=>v*D).filter((_,i)=>1).map(t=>P(-Math.sin(-t)*-1*R*1,yc+Math.cos(t)*R));const p2=pts.map(q=>q);if((p2[1][0]-p2[0][0])*A[1]-(p2[1][1]-p2[0][1])*A[0]>0)p2.reverse();
  // bay facets: drop the inner vertices so each window sits on one flat piece
  const keep=[0,1,4,5,6,9,10,11,14,15],F=lit(new Frame(keep.map(i=>p2[i])),BT-G+1,G-.4,.35);B.sel(...P(0,28),'hero');cw(B);B.bake=true;const S=F.S,hb=G-.3;
  B.panel(F,0,F.L,hb,FL-.1,.1);B.mould(F,0,F.L,[[.1,FL-.12],[.18,FL-.1],[.18,FL+.02],[.04,FL+.08],[0,FL+.1]]);B.panel(F,0,F.L,L1,L2);B.panel(F,0,F.L,CU,TB);
  for(let i=0;i<9;i++){const a=S[i],z=S[i+1],c=(a+z)/2;if(i%3!==1){B.panel(F,a,z,FL-.1,L1);B.panel(F,a,z,L2,CU);continue}
    // tall lower window, the cornice arching over it
    const w=.5,y0=18.35,y1=22.0,sp=y1-w;B.panel(F,a,c-w,FL-.1,L2+.05);B.panel(F,c+w,z,FL-.1,L2+.05);archHole(B,F,c-w,c+w,y0,y1,FL-.1,L2+.05);B.bake=false;glass(B,F,c-w,c+w,y0,y1,-.34,10,40+i,[60,62,62],{arch:w});cw(B);ring(B,F,c,sp,w,w+.2,0,.13,12,0,Math.PI);for(const e of[-1,1])B.box(F,c+(e<0?-w-.2:w),c+(e<0?-w:w+.2),y0,sp,0,.13,'flr');B.box(F,c-w-.26,c+w+.26,y0-.17,y0,0,.2,'flrtb');B.box(F,c-.11,c+.11,y1-.02,y1+.3,0,.26,'flrb');
    {const C=B.c,a0=.36;B.c=C.map((v,k)=>v*.3+SOOT[k]*.7);B.bake=true;ring(B,F,c,22.15,.78,.96,0,.22,14,.2,Math.PI-.2);ring(B,F,c,22.15,.94,1.08,0,.46,14,a0,Math.PI-a0);ring(B,F,c,22.15,1.06,1.32,0,.74,14,a0,Math.PI-a0);B.bake=false;B.c=C}
    B.box(F,c-.62,c+.62,16.85,17.75,0,.05,'flrtb');if(!B.low)for(let k=0;k<9;k++)lump(B,F,c+((k%5)-2)*.2+(k>4?.1:0),17.3+(k>4?.16:-.13),.13,.12,.09,.05,k);
    if(!B.low)for(const e of[-1,1])for(let k=0;k<9;k++)lump(B,F,c+e*(w+.3),18.6+k*.31,.07,.15,.08,0,e*(k&1?.5:-.5));
    B.bake=true;const o={blind:1,seg:0};bayA(B,F,a,z,c,o)}
  // straight runs of the lower cornice between the arches
  for(let i=0;i<9;i++){const a=S[i],z=S[i+1],c=(a+z)/2;if(i%3===1){ents2(B,F,a,c-.84);ents2(B,F,c+.84,z)}else if(i%3===0){const q=S[Math.min(9,i+(i===8?1:1))];ents2(B,F,a,q)}else ents2(B,F,a,z)}
  {const x=.14;B.mould(F,0,F.L,[[x+.02,L2-.02],[x+.02,23.2],[x-.04,23.26],[x-.04,23.9],[x+.05,23.96],[x+.09,24.02],[x+.09,24.12],[x-.02,24.17],[-.02,24.18]],{m0:0,m1:0});B.mould(F,0,F.L,[[0,CU],[x,CU],[x,29.5],[x+.03,29.51],[x+.03,29.68],[x+.09,29.74],[x+.09,29.8],[x,29.83],[x,30.1]],{m0:0,m1:0});cornice(B,F,0,F.L,30.06,.5,x,{dent:false})}
  for(const i of[3,6,.4,8.6]){const v=i%1?(i<1?.3:F.L-.3):S[i];corPilaster(B,F,v,.6,FU,CU,.15);ionPilaster(B,F,v,.62,FL+.1,L1,.16)}
  B.bake=false;const n=9;for(let i=0;i<n;i++)bal(B,F,S[i]+(i?0:.1),S[i+1]-(i===8?.1:0),i%3!==1);for(const i of[3,6]){const q=F.at(S[i],-.1);piers(B,F,S[i]);urn2(B,q[0],q[1],BT+.02,.8)}
  set(B,MAT.LEAD,LEAD);B.poly(F.p,[],TB+.02,1,triF);cw(B)
}
const ents2=(B,F,a,z)=>{const x=.14;B.mould(F,a,z,[[0,L1],[x,L1],[x,21.86],[x+.03,21.87],[x+.03,22.02],[x+.09,22.07],[x+.09,22.12],[x,22.15],[x,22.47]],{m0:0,m1:0});cornice(B,F,a,z,22.45,.62,x,{m0:0,m1:0})};
// ---- Gibbs's steeple: wide across, thin along the nave
function thru(B,S,l,w,y0,y1,r0,r1,dep=.42){const c=l/2;archHole(B,S,c-w,c+w,y0,y1,r0,r1);B.panel(S,0,c-w,r0,r1);B.panel(S,c+w,l,r0,r1);
  // the inside face, seen through the opposite arch
  const bk=B.bake;B.bake=false;const n=8,sp=y1-w,d=-dep,k=[.45,.45,.35,.35],N=[0,0,-1];const q=(a,b,h0,h1)=>B.q(S,[a,h0,d],[b,h0,d],[b,h1,d],[a,h1,d],N,'f',k);q(dep,c-w,r0,r1);q(c+w,l-dep,r0,r1);q(c-w,c+w,r0,y0);for(let i=0;i<n;i++){const t=Math.PI*i/n,u=Math.PI*(i+1)/n;B.q(S,[c+Math.cos(t)*w,sp+Math.sin(t)*w,d],[c+Math.cos(u)*w,sp+Math.sin(u)*w,d],[c+Math.cos(u)*w,r1,d],[c+Math.cos(t)*w,r1,d],N,'f',k)}B.bake=bk}
function oculus(B,S,c,h,r,wr){ring(B,S,c,h,r,r+.13,0,.12,16);set(B,MAT.PLAIN,DK);disc(B,S,c,h,r+.01,.02,16);cw(B);if(!B.low&&wr)for(let i=0;i<10;i++){const t=i*Math.PI/5;lump(B,S,c+Math.cos(t)*(r+.24),h+Math.sin(t)*(r+.24),.1*wr,.13*wr,.13*wr,0,t)}}
const finial=(B,q,h,s)=>B.lathe(...q,[[.3,h],[.3,h+.35],[.15,h+.48],[.12,h+.6],[.3,h+.72],[.34,h+.9],[.2,h+1.02],[.12,h+1.14],[.17,h+1.26],[.1,h+1.36],[.17,h+1.5],[.14,h+1.66],[0,h+1.8]].map(p=>[p[0]*s,h+(p[1]-h)*s]),B.low?7:10);
function tower(B,ctx,lid){W=[196,188,171];const Y=2.6;B.sel(...P(0,Y),'hero');cw(B);
  // 1 clock stage on a stepped base
  four(Y,3.42,2.0,(S,l)=>{B.bake=true;B.panel(S,0,l,TB,32.2);B.mould(S,0,l,[[0,32.2],[-.05,32.3],[-.12,32.34]]);B.bake=false});
  four(Y,3.3,1.88,(S,l,k)=>{const c=l/2,h=34.27,R=.9;cw(B);B.bake=true;B.panel(S,0,l,32.2,34.8);cornice(B,S,0,l,34.74,.42,.02,{dent:false});B.panel(S,0,l,35.1,36.3,-.06);B.mould(S,0,l,[[-.06,35.8],[.0,35.84],[.0,36.2],[.05,36.24],[.05,36.36],[-.1,36.39]]);B.bake=false;B.box(S,c-2.05,c+2.05,32.2,34.74,0,.1,'flr');
    B.box(S,c-1.25,c+1.25,34.72,35.0,0,.42,'flrb');pediment(B,S,c-1.42,c+1.42,34.86,.5,0,false,.62);for(const e of[-1,1]){B.box(S,c+e*1.13-.13,c+e*1.13+.13,34.3,34.74,.1,.42,'flrb');B.box(S,c+e*1.13-.1,c+e*1.13+.1,33.85,34.3,.1,.26,'flrb')}
    ring(B,S,c,h,R,R+.11,.1,.3,28);if(k%2===0){set(B,MAT.PLAIN,[24,26,28]);disc(B,S,c,h,R+.01,.22,28);set(B,MAT.PLAIN,GOLD);ring(B,S,c,h,R*.6,R*.63,.22,.23,28);ring(B,S,c,h,R*.94,R*.985,.22,.23,28);
      for(let i=0;i<12;i++){const t=i*Math.PI/6,n=[2,1,2,3,2,2,2,3,3,2,2,2][i];for(let j=0;j<n;j++){const u=t+(j-(n-1)/2)*.13,V=(q,w)=>[c+Math.sin(u)*q*R+Math.cos(u)*w,h+Math.cos(u)*q*R-Math.sin(u)*w,.24];B.q(S,V(.68,-.018),V(.68,.018),V(.9,.022),V(.9,-.022),[0,0,1])}}
      for(const[t,q,w]of[[1.05,.5,.05],[3.6,.8,.035]]){const V=(r,v)=>[c+Math.sin(t)*r*R+Math.cos(t)*v,h+Math.cos(t)*r*R-Math.sin(t)*v,.27];B.q(S,V(-.14,-w),V(-.14,w),V(q,w*.35),V(q,-w*.35),[0,0,1])}}
    else{set(B,MAT.PLAIN,[44,50,52]);disc(B,S,c,h,R+.01,.14,28,.8);set(B,MAT.PLAIN,[84,86,84]);for(let i=-3;i<=3;i++){const v=i*.24,q=Math.sqrt(R*R-v*v);B.box(S,c+v-.015,c+v+.015,h-q,h+q,.14,.16,'f');B.box(S,c-q,c+q,h+v-.015,h+v+.015,.14,.16,'f')}}cw(B)});
  lid(Y,3.3,1.88,35.18);lid(Y,3.25,1.83,36.37,PORT);
  // 2 belfry: open arches, louvred to the front; free columns at the corners
  const S0=36.36,C2=40.32;four(Y,2.42,1.5,(S,l,k)=>{const wf=k%2===0,c=l/2,w=wf?.76:.62,y0=wf?S0+.05:S0+.05,y1=39.72;cw(B);B.bake=true;thru(B,S,l,w,y0,y1,S0,C2+.05);B.bake=false;
    if(wf){set(B,MAT.PLAIN,[20,20,20]);B.panel(S,c-w,c+w,y0,y1-1.15,-.36,[.5,.5,.4,.4]);set(B,MAT.PLAIN,[58,56,52]);for(let h=y0+.2;h<y1-1;h+=.27)B.q(S,[c-w,h,-.1],[c+w,h,-.1],[c+w,h+.16,-.33],[c-w,h+.16,-.33],[0,.85,.5],'f');cw(B)}
    ring(B,S,c,y1-w,w,w+.2,0,.1,12,0,Math.PI);for(const e of[-1,1])B.box(S,c+e*(w+.1)-.14,c+e*(w+.1)+.14,y1-w-.14,y1-w,0,.13,'flrtb');B.box(S,c-.11,c+.11,y1-.02,C2,0,.2,'flrb');
    const pl=wf?[2.06,1.38]:[1.18];for(const e of[-1,1])for(const v of pl)corLite(B,S,c+e*v,.5,S0,C2,.12)});
  for(const s of[-2.86,2.86])for(const y of[Y-1.62,Y+1.62]){const K=new Frame([P(s-.4,y),P(s+.4,y)]);K.R=null;cw(B);B.bake=true;colLite(B,K,.4,0,.21,S0+.1,C2);B.bake=false}
  four(Y,3.06,1.82,(S,l)=>{const c=l/2;B.bake=true;B.mould(S,0,l,[[-.5,C2],[0,C2],[0,C2+.16],[.03,C2+.17],[.03,C2+.3],[.07,C2+.34],[0,C2+.37],[0,C2+.6]]);cornice(B,S,0,l,C2+.56,.44,0,{});B.bake=false});lid(Y,3.06,1.82,C2,PORT,-1);lid(Y,3.3,2.06,C2+1.0);
  for(const s of[-2.75,2.75])for(const y of[Y-1.55,Y+1.55])finial(B,P(s,y),C2+.98,.95);
  // 3 attic with wreathed round holes
  const h3=41.26;four(Y,2.3,1.42,(S,l,k)=>{const c=l/2,h=42.62;cw(B);B.bake=true;B.panel(S,0,l,h3,43.0);B.mould(S,0,l,[[.1,h3],[.1,h3+.5],[0,h3+.6]]);for(const[a,z]of[[0,c-.6],[c+.6,l]])cornice(B,S,a,z,42.95,.26,0,{dent:false,m0:a?0:1,m1:a?1:0});B.panel(S,0,l,43.0,43.9,-.06);B.mould(S,0,l,[[-.06,43.7],[0,43.74],[0,43.86],[-.1,43.89]]);B.bake=false;ring(B,S,c,42.72,.58,.72,0,.24,12,.45,Math.PI-.45);oculus(B,S,c,h,.34,1);if(k%2===0&&!B.low)for(const e of[-1,1])for(let i=0;i<3;i++)lump(B,S,c+e*(1.0+i*.24),42.55+(i&1?.14:-.06),.14,.15,.12)});lid(Y,2.24,1.36,43.88,PORT);
  // 4 open arched stage
  const y4=43.88,C4=47.4;four(Y,1.5,1.04,(S,l,k)=>{const wf=k%2===0,c=l/2,w=wf?.45:.34,y1=46.49;cw(B);B.bake=true;thru(B,S,l,w,y4+.02,y1,y4,C4+.05,.34);B.bake=false;ring(B,S,c,y1-w,w,w+.17,0,.09,10,0,Math.PI);for(const e of[-1,1])B.box(S,c+e*(w+.12)-.14,c+e*(w+.12)+.14,y1-w-.12,y1-w,0,.12,'flrtb');if(!B.low){swag(B,S,c,46.98,.42,.12,.08,5);lump(B,S,c,47.1,.12,.13,.16)}
    for(const e of[-1,1])corLite(B,S,c+e*(wf?.92:.72),.4,y4,C4,.12);for(const e of[-1,1])corLite(B,S,c+e*(l/2-.16),.34,y4,C4,.05)});
  for(const s of[-1.8,1.8])for(const y of[Y-1.24,Y+1.24]){const K=new Frame([P(s-.4,y),P(s+.4,y)]);K.R=null;cw(B);B.bake=true;colLite(B,K,.4,0,.155,y4+.08,C4);B.bake=false}
  four(Y,1.95,1.4,(S,l)=>{B.bake=true;B.mould(S,0,l,[[-.4,C4],[0,C4],[0,C4+.12],[.03,C4+.13],[.03,C4+.22],[.06,C4+.25],[0,C4+.28],[0,C4+.5]]);cornice(B,S,0,l,C4+.46,.4,0,{dent:false});B.bake=false});lid(Y,1.95,1.4,C4,PORT,-1);lid(Y,2.15,1.6,C4+.86);
  for(const s of[-1.84,1.84])for(const y of[Y-1.28,Y+1.28])finial(B,P(s,y),C4+.84,.9);
  // 5 scrolled drum
  const h5=48.24;four(Y,1.36,1.08,(S,l,k)=>{const c=l/2;cw(B);B.bake=true;B.panel(S,0,l,h5,49.95);B.mould(S,0,l,[[.12,h5],[.12,h5+.45],[.02,h5+.52],[0,h5+.54]]);cornice(B,S,0,l,49.9,.26,0,{dent:false});B.bake=false;oculus(B,S,c,49.48,.23,.8);for(const e of[-1,1]){const p=c+e*(l/2-.24);B.box(S,p-.17,p+.17,49.62,49.86,0,.26,'flrb');B.box(S,p-.15,p+.15,49.2,49.62,0,.13,'flr');lump(B,S,p,49.06,.17,.16,.26)}});lid(Y,1.4,1.12,50.14);
  // 6 slim arched lantern, corners cut and buttressed
  const h6=50.12,C6=53.0;four(Y,1.0,.8,(S,l,k)=>{const wf=k%2===0,c=l/2,w=.24;cw(B);B.bake=true;thru(B,S,l,w,51.49,53.0-.02,h6,C6+.2,.3);B.mould(S,0,l,[[.18,h6],[.18,h6+.42],[.1,h6+.56],[.06,h6+.9],[0,h6+1.3]]);B.bake=false;ring(B,S,c,52.74,w,w+.12,0,.07,8,0,Math.PI);for(const e of[-1,1]){const p=c+e*(l/2-.16);B.box(S,p-.17,p+.17,h6+.4,C6+.2,0,.1,'flr')}cornice(B,S,0,l,C6+.14,.3,.08,{dent:false})});lid(Y,1.1,.9,C6+.42);
  // 7 neck with round holes, bell cap, spike, ball and vane
  const h7=53.4;four(Y,.74,.62,(S,l)=>{const c=l/2;cw(B);B.bake=true;B.panel(S,0,l,h7,55.1);B.mould(S,0,l,[[.16,h7],[.14,h7+.3],[.04,h7+.6],[0,h7+.75]]);cornice(B,S,0,l,55.02,.22,0,{dent:false});B.bake=false;oculus(B,S,c,54.52,.17,.65)});lid(Y,.8,.68,55.24);
  const x=P(0,Y);set(B,MAT.LEAD,[176,174,164]);B.bake=true;B.lathe(...x,[[.72,55.2],[.7,55.4],[.7,55.7],[.62,55.98],[.46,56.18],[.32,56.27],[.32,56.33],[.24,56.4],[.24,56.48],[.17,56.55],[.17,56.65],[.11,56.75],[.07,56.98]],14);set(B,MAT.PLAIN,GOLD);B.lathe(...x,[[.05,56.92],[.15,56.98],[.22,57.12],[.22,57.24],[.14,57.38],[.05,57.44],[.045,57.8],[.09,57.86],[.045,57.94],[.035,58.4],[.06,58.5],[.03,58.6],[.025,59.3],[0,59.4]],10);B.bake=false;
  {const a=.35,c=T[0]*Math.cos(a)+A[0]*Math.sin(a),n=T[1]*Math.cos(a)+A[1]*Math.sin(a),V=new Frame([[x[0]-c*.7,x[1]-n*.7],[x[0]+c*.7,x[1]+n*.7]]);V.R=null;for(const[p,q,h0,h1]of[[0,.36,58.44,58.74],[.34,.62,58.5,58.68],[.6,1.25,58.57,58.61],[1.2,1.34,58.52,58.66]]){B.box(V,p,q,h0,h1,-.03,.03,'flrtb');B.q(V,[p,h0,-.03],[q,h0,-.03],[q,h1,-.03],[p,h1,-.03],[0,0,-1])}}cw(B)
}
// capitals high up: right outline, fewer leaves
function corLite(B,S,c,w,h0,h1,x){B.box(S,c-w/2-.05,c+w/2+.05,h0,h0+.2,0,x+.05,'flrt');B.box(S,c-w/2,c+w/2,h0+.2,h1,0,x,'flr');const y=h1-w*1.1;B.mould(S,c-w/2,c+w/2,[[x+.03,y-.04],[x,y+.02],[x+.02,y+w*.35],[x+.09,y+w*.9]],{m0:.8,m1:.8});B.box(S,c-w*.66,c+w*.66,h1-.09,h1,0,x+.11,'flrb');if(!B.low)for(const u of[-.3,.3]){lump(B,S,c+u*w,y+w*.3,w*.2,w*.28,.06,x);lump(B,S,c+u*w*1.2,y+w*.78,w*.15,w*.2,.08,x+.04)}}
function colLite(B,S,s,d,r,h0,h1){const q=S.at(s,d),cap=r*2.3,y=h1-cap,rt=r*.84;B.box(S,s-r*1.4,s+r*1.4,h0-.12,h0,d-r*1.4,d+r*1.4,'flrt');B.lathe(q[0],q[1],[[r*1.32,h0],[r*1.32,h0+r*.25],[r*1.1,h0+r*.4],[r*1.18,h0+r*.6],[r,h0+r*.8],[r*.97,h0+(y-h0)*.4],[rt,y-.02],[rt*1.12,y],[rt,y+cap*.06],[rt*1.25,y+cap*.35],[rt*1.05,y+cap*.38],[rt*1.4,y+cap*.68],[rt*1.15,y+cap*.72],[rt*1.65,y+cap*.88]],B.low?9:14,{ur:r});B.box(S,s-r*1.35,s+r*1.35,h1-cap*.13,h1,d-r*1.35,d+r*1.35,'flrb');B.q(S,[s-r*1.35,h1-cap*.13,d-r*1.35],[s+r*1.35,h1-cap*.13,d-r*1.35],[s+r*1.35,h1,d-r*1.35],[s-r*1.35,h1,d-r*1.35],[0,0,-1])}
// ---- gate piers, dwarf wall, railings and the flagpole
function forecourt(B,ctx,GH){W=PORT;const gy=(s,y)=>GH(...P(s,y));
  for(const[s,y]of[[1.52,-18.96],[-2.78,-18.4]]){const q=P(s,y),g=gy(s,y),hw=.42;cw(B);B.sel(...q,'hero');const c=[P(s-hw,y-hw),P(s+hw,y-hw),P(s+hw,y+hw),P(s-hw,y+hw)];for(let i=0;i<4;i++){const S=new Frame([c[i],c[(i+1)%4]],1,1);S.R=null;const l=S.L;B.bake=true;B.mould(S,0,l,[[.14,g-.3],[.14,g+.75],[.1,g+.85],[0,g+.92]]);B.panel(S,0,l,g+.9,g+3.1);B.mould(S,0,l,[[0,g+3.05],[.06,g+3.1],[.18,g+3.22],[.18,g+3.36],[.05,g+3.46],[-.2,g+3.62]]);B.bake=false;B.box(S,.12,l-.12,g+1.1,g+2.95,0,-.0,'');for(const[a,z,h0,h1]of[[.1,.14,1.08,2.95],[l-.14,l-.1,1.08,2.95]])B.box(S,a,z,g+h0,g+h1,0,.04,'flr');B.box(S,.1,l-.1,g+2.91,g+2.95,0,.04,'fb');B.box(S,.1,l-.1,g+1.08,g+1.12,0,.04,'ft');if(!B.low)for(let k=0;k<9;k++){lump(B,S,l/2+(k&1?.07:-.07),g+1.3+k*.18,.11,.09,.07,0,k&1?.6:-.6)}}
    set(B,MAT.ASHLAR,PORT);B.lathe(...q,[[.42,g+3.55],[.3,g+3.66],[.16,g+3.76],[.16,g+3.84],[.34,g+4.0],[.4,g+4.2],[.36,g+4.34],[.2,g+4.4],[.24,g+4.48],[.12,g+4.6],[.1,g+4.68],[0,g+4.8]],12);ctx.colliders.push([...q,.6])}
  const run=(a,b)=>{const g=Math.min(gy(...a),gy(...b)),p=P(...a),q=P(...b),L=Math.hypot(q[0]-p[0],q[1]-p[1]);B.sel(...p,'hero');for(const[u,v]of[[p,q],[q,p]]){const S=new Frame([u,v]);S.R=null;set(B,MAT.ASHLAR,[190,182,164]);B.box(S,0,L,g-.3,g+.72,-.2,.18,'flr');B.box(S,0,L,g+.72,g+.84,-.2,.24,'flrtb');set(B,MAT.PLAIN,IRON);for(const h of[g+1.0,g+2.05])B.box(S,0,L,h,h+.05,-.02,.025,'ftb');const n=Math.round(L/(B.low?.26:.145));for(let i=0;i<n;i++){const s=(i+.5)*L/n;B.box(S,s-.013,s+.013,g+.84,g+2.2,0,.013,'flr');B.q(S,[s-.03,g+2.2,.0],[s+.03,g+2.2,.0],[s+.002,g+2.36,.0],[s-.002,g+2.36,.0],[0,0,1])}}
    for(let k=.4;k<L;k+=.9)ctx.colliders.push([p[0]+(q[0]-p[0])*k/L,p[1]+(q[1]-p[1])*k/L,.45])};
  const Q=[[[1.95,-18.6],[3.1,-18.4],[4.4,-12.1],[5.7,-5.8],[6.7,-.2]],[[-3.2,-18.0],[-4.1,-12.1],[-5.4,-6.2],[-6.7,-.2]],[[-6.95,26.5],[-6.5,28.8],[-5.8,30],[-4,31.7],[-2,32.5],[.4,32.7],[2.5,32.1],[3.7,31.2]],[[5.0,29.5],[5.5,28.4],[5.9,26.5]]];for(const q of Q)for(let i=0;i<q.length-1;i++)run(q[i],q[i+1]);
  {const q=P(1.42,-9),g=gy(1.42,-9);B.sel(...q,'hero');set(B,MAT.PLAIN,[222,218,206]);B.lathe(...q,[[.16,g],[.16,g+.5],[.075,g+.6],[.065,g+7],[.045,29.1]],8);set(B,MAT.PLAIN,GOLD);B.lathe(...q,[[0,29.05],[.09,29.15],[.09,29.24],[0,29.34]],8);ctx.colliders.push([...q,.3])}
}
