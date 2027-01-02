// Seven house fronts of the Strand drawn from photographs instead of from a pattern: bay counts, storey levels and trim are read off the pictures,
// overall heights off the aerial laser survey. Heights below are metres above sea level.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{glass,balustrade,FX,ground}from'./facade.js?v=9e65f2b7';
import{lump,swag,corPilaster,corinthian}from'./orders.js?v=9e65f2b7';
import{recess,hood,surround}from'./gallery.js?v=9e65f2b7';
import{ring,disc}from'./stmartin.js?v=9e65f2b7';
const PI=Math.PI,WHITE=[236,235,229],DK=[46,48,50];
const set=(B,m,c)=>{B.m=m;B.c=c};
// a stretch of wall between two levels with its windows cut out; hole: {c,w,y0,y1,a rise of arch,t glass,f frame,d depth}
export function row(B,F,r0,r1,H,sd,o={}){H=H.slice().sort((a,b)=>a.c-b.c);let s=o.s0||0;const m=B.m,c0=B.c;for(const h of H){const a=h.c-h.w,z=h.c+h.w,ar=h.a||0,sp=h.y1-ar,d=h.d??.24;B.m=m;B.c=c0;
    B.panel(F,s,a,r0,r1);B.panel(F,a,z,r0,h.y0);B.panel(F,a,z,h.y1,r1);s=z;
    if(h.rc)set(B,MAT.STUCCO,h.rc);if(!ar)recess(B,F,a,z,h.y0,h.y1,d);else{const n=10,P=t=>[h.c+Math.cos(t)*h.w,sp+Math.sin(t)*ar];B.q(F,[a,h.y0,0],[a,h.y0,-d],[a,sp,-d],[a,sp,0],[1,0,0],'s',[.8,.5,.5,.85]);B.q(F,[z,h.y0,0],[z,h.y0,-d],[z,sp,-d],[z,sp,0],[-1,0,0],'s',[.8,.5,.5,.85]);B.q(F,[a,h.y0,0],[z,h.y0,0],[z,h.y0,-d],[a,h.y0,-d],[0,1,0],'t',[1,1,.6,.6]);
      for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,p=P(t),q=P(u),k=(t+u)/2;B.q(F,[...p,0],[...q,0],[q[0],h.y1,0],[p[0],h.y1,0],[0,0,1]);B.q(F,[...p,0],[...q,0],[...q,-d],[...p,-d],[-Math.cos(k),-Math.sin(k),0],'s',[.75,.75,.4,.4])}}
    if(h.t!==-1)glass(B,F,a,z,h.y0,h.y1,-d,h.t||0,(sd=(sd*7+31)&255),h.f||WHITE,{arch:ar})}
  B.m=m;B.c=c0;B.panel(F,s,o.s1??F.L,r0,r1)}
export const shelf=(B,F,y,x,h=.34,a=0,z=F.L,e={})=>B.mould(F,a,z,[[0,y],[x*.3,y+h*.08],[x*.38,y+h*.3],[x*.85,y+h*.42],[x,y+h*.72],[x,y+h],[0,y+h*1.12]],e);
export const dent=(B,F,a,z,y,x,p=.42,w=.5,h=.2)=>{const n=Math.max(1,Math.round((z-a)/p)),k=(z-a)/n;for(let i=0;i<n;i++)B.box(F,a+(i+.5-w/2)*k,a+(i+.5+w/2)*k,y,y+h,0,x,'flrb',.85)};
export const quoins=(B,F,s,y0,y1,dir,h=.46)=>{const n=Math.floor((y1-y0)/h);for(let k=0;k<n;k++){const w=k&1?.72:.46,y=y0+k*h;B.box(F,dir>0?s:s-w,dir>0?s+w:s,y+.02,y+h-.02,0,.06,'flrtb')}};
const parapet=(B,F,y0,y1,d=.32)=>{B.panel(F,0,F.L,y0,y1);if(!F.curved){B.q(F,[0,y0-.8,-d],[F.L,y0-.8,-d],[F.L,y1,-d],[0,y1,-d],[0,0,-1]);B.box(F,0,F.L,y1-.12,y1,-d-.05,.08,'ftb')}else B.mould(F,0,F.L,[[0,y1-.12],[.08,y1-.12],[.08,y1],[-d,y1],[-d,y0-.6]])};
// iron window guard with bars and a belly
export const guard=(B,F,a,z,y,h,x)=>{set(B,MAT.PLAIN,[26,27,29]);B.box(F,a,z,y+h-.05,y+h,x-.05,x,'flrtb');B.box(F,a,z,y,y+.05,0,x,'flrtb');const n=Math.max(3,Math.round((z-a)/.13));for(let i=0;i<=n;i++){const s=a+(z-a)*i/n;B.box(F,s-.012,s+.012,y,y+h,x-.04,x-.015,'flr')}for(const s of[a,z])for(let i=1;i<3;i++)B.box(F,s-.012,s+.012,y,y+h,x*i/3-.012,x*i/3+.012,'flr');for(let i=0;i<n;i+=2)ring(B,F,a+(z-a)*(i+1)/n,y+h*.55,.05,.075,x-.03,x-.01,8)};
const base=(B,F,b,st,o,gf,col,mat,cl)=>{const nb=Math.max(1,Math.round(F.L/3.4)),w=F.L/nb;ground(B,F,b,{...st,col,gmat:mat,mat,trim:cl||null},{...o,gf,trim:cl||col,nb,w,mg:0,X:j=>j*w,jog:F.L<1.6,set:(m,c)=>set(B,m,c)})};
// part of a wall as a wall of its own, keeping its place in the light map
const part=(F,a,z)=>{const P=F.breaks(a,z).map(s=>F.at(s,0).slice(0,2)),G=new Frame(P,a<.01?F.k0:0,z>F.L-.01?F.k1:0);G.hb=F.hb;if(F.R)G.R={...F.R,x:F.R.x+a/F.L*(F.R.w-1),w:1+(F.R.w-1)*G.L/F.L,L:G.L};return G};
// a rounded corner arrives joined to the straight walls either side: take the three apart
const split=(fn)=>(B,F,b,st,o)=>{if(!F.curved||F.L<20)return fn(B,F,b,st,o);const S=F.S,s=[0];for(let i=0;i<S.length-1;i++){const long=S[i+1]-S[i]>4;if(long){if(S[i]>s[s.length-1]+.1)s.push(S[i]);s.push(S[i+1])}}if(F.L-s[s.length-1]>.1)s.push(F.L);
  for(let i=0;i<s.length-1;i++){const a=s[i],z=s[i+1];if(z-a<.05)continue;fn(B,part(F,a,z),b,st,{...o,seed:o.seed+i*37,shops:(o.shops||[]).filter(q=>q.s>=a&&q.s<z).map(q=>({...q,s:q.s-a}))})}};
const arc=(p,q,c,R,n)=>{const u=[p[0]-c[0],p[1]-c[1]],v=[q[0]-c[0],q[1]-c[1]],a=Math.hypot(...u),b=Math.hypot(...v),U=u.map(k=>k/a),V=v.map(k=>k/b),half=Math.acos(U[0]*V[0]+U[1]*V[1])/2,t=R/Math.tan(half),A=[c[0]+U[0]*t,c[1]+U[1]*t],W=[c[0]+V[0]*t,c[1]+V[1]*t],m=[U[0]+V[0],U[1]+V[1]],l=Math.hypot(...m),O=[c[0]+m[0]/l*R/Math.sin(half),c[1]+m[1]/l*R/Math.sin(half)],a0=Math.atan2(A[1]-O[1],A[0]-O[0]);let da=Math.atan2(W[1]-O[1],W[0]-O[0])-a0;while(da>PI)da-=2*PI;while(da<-PI)da+=2*PI;return[...Array(n+1)].map((_,i)=>[O[0]+Math.cos(a0+da*i/n)*R,O[1]+Math.sin(a0+da*i/n)*R])};
const meet=(a,b,c,d)=>{const r=[b[0]-a[0],b[1]-a[1]],s=[d[0]-c[0],d[1]-c[1]],x=r[0]*s[1]-r[1]*s[0],t=((c[0]-a[0])*s[1]-(c[1]-a[1])*s[0])/x;return[a[0]+r[0]*t,a[1]+r[1]*t]};

// ---------------------------------------------------------------- plans
const CREAM=[228,216,184],TERRA=[190,160,118],PORT=[208,204,193],STUC=[236,228,206],STONE=[206,198,180],BRICK=[116,78,66],YBR=[134,112,86];
const flat={bal:false,order:false,cor:.2,roof:'flat',trim:null,vert:false};
export function frontsPlan(D){const f=i=>D.b.find(b=>b.i===i),pt=(b,k)=>[b.p[k*2]/100,b.p[k*2+1]/100],put=(b,P,E,N)=>{b.p=P.flat().map(v=>Math.round(v*100));b.e=E;b.nh=N||E.map(()=>0)},sty=(b,fx,top,col,mat,o={})=>{if(!b)return;b.fx=fx;b.top=top;b.up=null;b.sty={...flat,col,mat,gmat:mat,...o}};
  {const b=f(558);if(b){const P=b.e.map((_,k)=>pt(b,k)),c=meet(P[3],P[4],P[6],P[0]),A=arc(P[3],P[0],c,8.4,9);put(b,[P[0],P[1],P[2],P[3],...A],[2,2,0,2,...A.slice(1).map(()=>2),2],[0,0,28.5,...A.map(()=>0),0]);sty(b,'wellington',37.2,PORT,MAT.ASHLAR,{gf:4.5});b.fm=1}}
  {const b=f(627);if(b){const P=b.e.map((_,k)=>pt(b,k)),c=meet(P[4],P[5],P[7],P[8]),A=arc(P[4],P[8],c,8.6,9);put(b,[P[0],P[1],P[2],P[3],P[4],...A,P[8],P[9]],[2,0,0,0,2,...A.slice(1).map(()=>2),2,2,1],[0,22.6,22.6,22.6,...A.map(()=>0),0,0,0]);sty(b,'terra',30.2,TERRA,MAT.ASHLAR,{gf:4.4,roof:'none'});b.fm=1}}
  for(const i of[287,291]){const b=f(i);sty(b,'arcade',28.6,BRICK,MAT.BRICK,{gf:4.4,trim:STONE})}
  {const b=f(222);sty(b,'gatti',30.4,STUC,MAT.STUCCO,{gf:4.9});if(b)b.fm=1}
  // the map has the gateway bay twice over
  {const k=D.b.findIndex(b=>b.i===208);if(k>=0)D.b.splice(k,1)}
  {const b=f(209);sty(b,'cecil',null,[204,190,160],MAT.ASHLAR,{gf:9.6});if(b)delete b.top}
  {const b=f(303);if(b){b.e=b.e.map((e,k)=>k===1||k===2?2:e);sty(b,'john',22.2,[136,112,80],MAT.BRICK,{gf:4.1,trim:[226,222,210],roof:'mansard',dorm:false,bw:3.3,frame:WHITE});b.fm=1;b.sg=[]}}
  {const b=f(419);if(b){for(let k=5;k<16;k++){b.e[k]=0;b.nh[k]=99}sty(b,'burton',31.3,CREAM,MAT.STUCCO,{gf:3,roof:'none',noShop:true});b.sg=[]}}}

// ---------------------------------------------------------------- 1. Wellington House, 125-132 Strand
FX.wellington=split((B,F,b,st,o)=>{const L=F.L,g=o.h0,C=PORT,sd=o.seed;if(L<4){set(B,MAT.ASHLAR,C);B.panel(F,0,L,g-.4,37);return}
  const cur=F.curved,n=cur?5:L<20?4:8,pw=cur?0:1.7,w=(L-(cur?0:2*pw))/n,X=i=>(cur?0:pw)+(i+.5)*w;
  base(B,F,b,st,o,18.75-g,[34,34,34],MAT.PLAIN);
  // showroom windows over the shops, four lights to a bay
  set(B,MAT.ASHLAR,C);const m=cur?3:L<20?2:4,mw=L/m,big=[...Array(m)].map((_,i)=>({c:(i+.5)*mw,w:mw/2-.42,y0:19.35,y1:21.75,t:0,f:DK,d:.32}));row(B,F,18.75,22.7,big,sd);for(const h of big){set(B,MAT.ASHLAR,C);for(let k=1;k<4;k++){const s=h.c-h.w+h.w*k/2;B.box(F,s-.09,s+.09,19.35,21.75,-.3,-.04,'flr')}B.box(F,h.c-h.w-.06,h.c+h.w+.06,19.2,19.35,0,.12,'flrtb')}
  set(B,MAT.ASHLAR,C);shelf(B,F,22.35,.42,.42);shelf(B,F,23.0,.12,.14);
  const lv=[[23.55,25.45,.62],[26.75,28.6,.6],[29.95,31.75,.6],[33.05,34.75,.58]],hw=Math.min(cur?.82:.56,w*.36);let y=22.7;lv.forEach(([a,z],i)=>{const r1=i<3?(z+lv[i+1][0])/2+.1:37.2;set(B,MAT.ASHLAR,C);row(B,F,y,r1,[...Array(n)].map((_,k)=>({c:X(k),w:hw,y0:a,y1:z,f:DK,t:0,d:.3})),sd+i*19);y=r1;if(o.lod)return;for(let k=0;k<n;k++){B.box(F,X(k)-hw-.1,X(k)+hw+.1,a-.14,a,0,.1,'flrtb');if(i>0){B.box(F,X(k)-hw,X(k)+hw,a-.75,a-.2,0,.05,'flrtb')}}});
  // upright fins run through the three middle floors; the string courses stop against them
  if(!o.lod){set(B,MAT.ASHLAR,C);shelf(B,F,26.0,.16,.2);for(let k=0;k<=n;k++){const c=cur?k*w:pw+k*w;if(cur&&(k===0||k===n))continue;for(const e of cur?[-.34,.34]:[0]){B.box(F,c+e-.17,c+e+.17,26.3,35.3,0,.17,'flrt');B.box(F,c+e-.24,c+e+.24,35.0,35.3,0,.24,'flrtb')}}}
  set(B,MAT.ASHLAR,C);shelf(B,F,35.6,.5,.5);if(!o.lod)dent(B,F,0,L,35.42,.2,.5,.5,.18);
  // attic, standing back, and the thin copper roof reaching over it
  parapet(B,F,36.1,37.3);
  if(!cur)for(const s of[.85,L-.85]){ // tall piers with an arched niche and a little balcony at the top
    set(B,MAT.ASHLAR,C);B.box(F,s-.8,s+.8,23.3,38.9,-.4,.34,'flrt');B.box(F,s-.9,s+.9,38.5,38.9,-.4,.48,'flrtb');B.box(F,s-.9,s+.9,33.6,33.8,0,.8,'flrtb');for(const e of[-1,1])B.box(F,s+e*.5-.09,s+e*.5+.09,33.1,33.6,.3,.7,'flrb');set(B,MAT.PLAIN,[52,54,56]);B.box(F,s-.42,s+.42,34,36.3,.34,.352,'f',.5);disc(B,F,s,36.3,.42,.352,14,.5);set(B,MAT.ASHLAR,C);ring(B,F,s,36.3,.42,.6,.34,.44,10,0,PI);for(const e of[-1,1])B.box(F,s+e*.51-.09,s+e*.51+.09,33.8,36.3,.34,.44,'flr');guard(B,F,s-.72,s+.72,33.8,.95,.78)}
});
// ---------------------------------------------------------------- 2. the terracotta corner, 133-134 Strand
FX.terra=split((B,F,b,st,o)=>{const L=F.L,g=o.h0,C=TERRA,D=[168,138,98],sd=o.seed,fine=!o.lod;if(L<3){set(B,MAT.ASHLAR,C);B.panel(F,0,L,g-.4,30.2);return}
  const cur=F.curved,n=cur?5:Math.max(2,Math.round(L/1.75)),w=L/n,X=i=>(i+.5)*w,ends=0;void ends;
  base(B,F,b,st,o,17.9-g,cur?[24,34,96]:[40,32,28],MAT.PLAIN,C);
  const lv=[[18.75,20.95],[22.75,24.75],[26.55,28.75]],T=[21.55,25.45,29.4];let y=17.9;const hw=cur?.78:.52;
  lv.forEach(([a,z],i)=>{const r1=i<2?T[i]+.6:30.2;set(B,MAT.ASHLAR,C);row(B,F,y,r1,[...Array(n)].map((_,k)=>({c:X(k),w:hw,y0:a,y1:z,t:0,f:WHITE,d:.26})),sd+i*23);y=r1;
    set(B,MAT.ASHLAR,C);shelf(B,F,T[i]+.25,i===2?.55:.36,i===2?.5:.36);B.box(F,0,L,T[i]-.05,T[i]+.02,0,.12,'ftb');if(!fine)return;
    for(let k=0;k<n;k++){set(B,MAT.ASHLAR,C);const c=X(k);B.box(F,c-hw-.12,c+hw+.12,a-.16,a,0,.15,'flrtb');for(const e of[-1,1])B.box(F,c+e*(hw+.07)-.07,c+e*(hw+.07)+.07,a,z,0,.07,'flr');B.box(F,c-hw-.18,c+hw+.18,z,z+.16,0,.11,'flrtb');
      // stone mullion and transom in the top storey; moulded panel with scrolls under each sill
      if(i===2){B.box(F,c-.07,c+.07,a,z,-.24,.02,'flr');B.box(F,c-hw,c+hw,z-.78,z-.66,-.24,.02,'ftb')}
      set(B,MAT.ASHLAR,D);const py=(i?T[i-1]+.72:18.1),ph=a-.2-py;if(ph>.2){lump(B,F,c,py+ph/2,.16,ph*.42,.13,.0);for(const e of[-1,1]){lump(B,F,c+e*.32,py+ph/2,.16,ph*.3,.1,0,e*.6);lump(B,F,c+e*.6,py+ph*.55,.1,ph*.24,.08,0,-e*.6)}}}
    // buttress pilasters between the windows, each with a bracket head
    for(let k=0;k<=n;k++){const c=Math.min(L-.16,Math.max(.16,k*w)),q=cur?.24:.15;set(B,MAT.ASHLAR,C);B.box(F,c-q,c+q,i?T[i-1]+.62:17.95,T[i]-.05,0,.2,'flr');B.box(F,c-q-.05,c+q+.05,z-.1,z+.06,0,.28,'flrtb');B.box(F,c-q-.03,c+q+.03,T[i]-.05,T[i]+.28,0,.32,'flrb');lump(B,F,c,T[i]-.3,q*.9,.24,.16,.2);if(cur&&i<2){ring(B,F,c,a+.7,.08,.16,.2,.26,10)}}});
  set(B,MAT.ASHLAR,C);
  if(cur&&fine){balustrade(B,F,0,L,30.2,1.0,-.3,.12,{pier:L/5})}else parapet(B,F,30.2,30.8,.4);
  if(!fine||cur)return;
  // shaped gables with scrolled shoulders and a finial
  for(const c of L>18?[2.9,L*.62]:[L-3.3]){const W=2.35,y0=30.2,P=[[-W,y0],[-W,y0+1.5],[-W*.92,y0+1.75],[-W*.72,y0+1.95],[-W*.62,y0+2.7],[-W*.42,y0+3.3],[-W*.3,y0+3.5],[-W*.24,y0+4.3],[0,y0+5.0]],Q=[...P,...P.slice(0,-1).reverse().map(([s,h])=>[-s,h])];set(B,MAT.ASHLAR,C);
    const O=B.fv(F,c,y0+1.5,.16,0,0,1,c,y0,1),I=Q.map(p=>B.fv(F,c+p[0],p[1],.16,0,0,1,c+p[0],p[1],1));for(let i=0;i<I.length;i++)B.tri(O,I[i],I[(i+1)%I.length]);const O2=B.fv(F,c,y0+1.5,-.35,0,0,-1,c,y0,.8),J=Q.map(p=>B.fv(F,c+p[0],p[1],-.35,0,0,-1,c+p[0],p[1],.8));for(let i=0;i<J.length;i++)B.tri(O2,J[i],J[(i+1)%J.length]);
    for(let i=0;i<Q.length-1;i++){const p=Q[i],q=Q[i+1],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);B.q(F,[c+p[0],p[1],.26],[c+q[0],q[1],.26],[c+q[0],q[1],-.45],[c+p[0],p[1],-.45],[-dy/l,dx/l,0],'t');B.q(F,[c+p[0],p[1],.26],[c+q[0],q[1],.26],[c+q[0]+dy/l*.14,q[1]-dx/l*.14,.26],[c+p[0]+dy/l*.14,p[1]-dx/l*.14,.26],[0,0,1])}
    for(const e of[-.62,.62]){set(B,MAT.ASHLAR,C);B.box(F,c+e-.52,c+e-.42,y0+.3,y0+1.75,.16,.25,'flrt');B.box(F,c+e+.42,c+e+.52,y0+.3,y0+1.75,.16,.25,'flrt');B.box(F,c+e-.55,c+e+.55,y0+1.7,y0+1.86,.16,.32,'flrtb');glass(B,F,c+e-.42,c+e+.42,y0+.35,y0+1.7,.18,0,(sd+c*9)&255,WHITE)}
    set(B,MAT.ASHLAR,D);lump(B,F,c,y0+2.6,.42,.42,.16,.16);ring(B,F,c,y0+2.6,.44,.56,.16,.28,14);for(const e of[-1,1])lump(B,F,c+e*1.0,y0+2.2,.26,.2,.14,.16,e*.7);const p=F.at(c,-.1);B.lathe(p[0],p[1],[[.12,y0+4.9],[.18,y0+5.05],[.1,y0+5.2],[.2,y0+5.45],[.14,y0+5.7],[0,y0+6]],8)}
});
// ---------------------------------------------------------------- 3. brick over a stone arcade, 36-64 Strand; S runs along both plots from the east
FX.arcade=(B,F,b,st,o)=>{const L=F.L,g=o.h0,sd=o.seed,main=L>20&&F.ny>0,S0=b.i===291&&main?22.9:0,C=STONE,fine=!o.lod,stone=c=>set(B,MAT.ASHLAR,c||C);
  if(b.i===291&&main){const G=part(F,5.6,L);base(B,G,b,st,{...o,shops:(o.shops||[]).map(q=>({...q,s:Math.max(1,q.s-5.6)}))},18.35-g,C,MAT.ASHLAR,C);stone();B.panel(F,0,5.6,o.hb,18.35);for(let y=g+.6;y<18;y+=.5)for(const[a,z]of[[0,1.3],[4.6,5.6]])B.box(F,a,z,y,y+.44,0,.04,'ftb')}
  else base(B,F,b,st,o,18.35-g,b.i===287?[232,232,228]:C,MAT.ASHLAR,C);
  const n=main?0:Math.max(1,Math.round(L/3.2)),bays=(main?[[1.7,'n'],[4.3,'n'],[8.2,'A'],[12.2,'w'],[15.1,'w'],[18,'w'],[20.9,'w'],[25.8,'T'],[30.6,'w'],[33.5,'w'],[36.4,'w'],[39.3,'w'],[43.2,'A'],[47,'n'],[49.4,'n']]:[...Array(n)].map((_,i)=>[(i+.5)*L/n,'w'])).map(([s,k])=>[s-S0,k]).filter(([s])=>s>.6&&s<L-.6);
  const H1=[],H2=[],H3=[];for(const[c,k]of bays){if(k==='A'){H1.push({c,w:.52,y0:18.9,y1:22.3,t:3,d:.3});for(const e of[-1,1])H1.push({c:c+e*1.05,w:.34,y0:18.9,y1:22.3,t:3,d:.3})}else if(k==='T'){for(const[e,w]of[[-1.75,.45],[0,.72],[1.75,.45]]){H1.push({c:c+e,w,y0:18.75,y1:21.6,t:3,d:.3});H2.push({c:c+e,w,y0:24.0,y1:25.75,t:3,d:.16,rc:C});H3.push({c:c+e,w:w*.95,y0:26.75,y1:28.0,t:3,d:.16,rc:C})}}else{const w=k==='n'?.45:.6;H1.push({c,w,y0:18.75,y1:21.6,t:3,d:.3});H2.push({c,w:w*.98,y0:24.0,y1:25.75,t:3,d:.16,rc:C});H3.push({c,w:w*.86,y0:26.75,y1:28.0,t:3,d:.16,rc:C})}}
  for(const[c,k]of bays)if(k==='A'){for(const e of[-1,0,1])H3.push({c:c+e*.95,w:.38,y0:26.75,y1:28,t:3,d:.16,rc:C})}
  stone();row(B,F,18.35,23.55,H1,sd);set(B,MAT.BRICK,BRICK);row(B,F,23.55,26.3,H2,sd+40);row(B,F,26.3,28.6,H3,sd+80);
  stone();shelf(B,F,18.3,.42,.34);shelf(B,F,23.2,.22,.3);shelf(B,F,26.0,.62,.5);if(fine)dent(B,F,0,L,25.82,.3,.5,.45,.2);parapet(B,F,28.6,29.3);stone();shelf(B,F,28.5,.3,.3);
  if(!fine)return;
  for(const[c,k]of bays){stone();
    if(k==='w'||k==='n'){const w=k==='n'?.45:.6;for(const e of[-1,1])B.box(F,c+e*(w+.12)-.11,c+e*(w+.12)+.11,18.7,21.75,0,.08,'flr');shelf(B,F,21.68,.2,.22,c-w-.32,c+w+.32,{m0:0,m1:0});
      // shell in the head of each arch, garland between arches
      const y=21.95,R=w+.16;ring(B,F,c,y,R,R+.2,0,.13,12,0,PI);for(let i=0;i<7;i++){const t=PI*(i+.5)/7;lump(B,F,c+Math.cos(t)*R*.55,y+Math.sin(t)*R*.55,R*.42,.075,.09,0,t)}lump(B,F,c,y+.05,.12,.1,.14);B.box(F,c-.12,c+.12,y+R-.05,y+R+.34,0,.24,'flrtb');guard(B,F,c-w-.2,c+w+.2,18.7,.85,.42);
      set(B,MAT.STUCCO,C);for(const[a,z,q]of[[24.0,25.75,w*.98],[26.75,28,w*.86]]){B.box(F,c-q-.1,c+q+.1,a-.13,a,0,.1,'flrtb');for(const e of[-1,1])B.box(F,c+e*(q+.05)-.05,c+e*(q+.05)+.05,a,z,0,.035,'flr');set(B,MAT.BRICK,[136,88,72]);B.panel(F,c-q-.14,c+q+.14,z,z+.3,.014);set(B,MAT.STUCCO,C)}}
    if(k==='T'){for(const e of[-2.45,-1.02,1.02,2.45])B.box(F,c+e-.2,c+e+.2,18.6,21.9,0,.16,'flrt');shelf(B,F,21.85,.3,.34,c-2.75,c+2.75,{m0:1,m1:1});for(const e of[-1.75,0,1.75])guard(B,F,c+e-.72,c+e+.72,18.7,.85,.42);stone();for(const e of[-1.75,0,1.75])swag(B,F,c+e,22.85,.5,.24,.07);
      // the two brick storeys turn to stone over the entrance
      for(const[a,z]of[[23.6,26],[26.5,28.5]]){for(const e of[-2.45,-1.02,1.02,2.45])B.box(F,c+e-.31,c+e+.31,a,z,0,.07,'flr');B.panel(F,c-2.6,c+2.6,a,a+.38,.03);B.panel(F,c-2.6,c+2.6,z>27?28.0:25.75,z,.03)}}
    if(k==='A'){for(const e of[-2.05,2.05]){corPilaster(B,F,c+e,.5,18.6,25.85,.2);stone()}for(const e of[-.62,.62])B.box(F,c+e-.12,c+e+.12,18.6,22.4,-.05,.09,'flr');shelf(B,F,22.35,.26,.3,c-1.7,c+1.7,{m0:1,m1:1});
      B.panel(F,c-1.8,c+1.8,23.5,26,.03);const y=22.75,R=1.2;glass(B,F,c-R,c+R,y,y+R,.05,3,sd+c&255,WHITE,{arch:R});stone();ring(B,F,c,y,R,R+.36,.03,.24,18,0,PI);for(let i=1;i<6;i++){const t=PI*i/6;lump(B,F,c+Math.cos(t)*(R+.18),y+Math.sin(t)*(R+.18),.1,.1,.08,.24)}lump(B,F,c,y+R+.3,.2,.34,.26,.05);for(const e of[-1,1])ring(B,F,c+e*1.5,25.0,.16,.3,.03,.12,12)}}
  if(b.i===291&&main){const c=25.8-S0;stone();B.box(F,c-1.5,c-.75,g-.2,17.6,0,.3,'flrt');B.box(F,c+.75,c+1.5,g-.2,17.6,0,.3,'flrt');B.box(F,c-.75,c+.75,16.9,17.6,0,.3,'fb');hood(B,F,c-1.75,c+1.75,17.6,.6,true);set(B,MAT.PLAIN,[118,68,34]);B.box(F,c-.72,c+.72,g-.1,16.2,.1,.14,'f',.8);disc(B,F,c,16.2,.72,.14,16,.8);for(const e of[-.36,.36])for(const[a,z]of[[g+.25,15],[15.15,16.1]])B.box(F,c+e-.24,c+e+.24,a,z,.14,.17,'flrtb');stone();ring(B,F,c,16.2,.72,.95,.1,.36,12,0,PI)}
};
// ---------------------------------------------------------------- 4. 410 Strand (the Adelphi's neighbour) and the brick house next to it
FX.gatti=(B,F,b,st,o)=>{const L=F.L,g=o.h0,sd=o.seed,fine=!o.lod;if(L<8||F.ny>0){set(B,MAT.BRICK,YBR);B.panel(F,0,L,o.hb,30.6);return}
  const Q=8.5,C=STUC,cw=()=>set(B,MAT.STUCCO,C);
  // polished red granite front of the restaurant
  {const R=[104,62,52],top=19.25;B.flag=12;set(B,MAT.GRANITE,R);for(const[a,z]of[[0,.42],[2.55,3.05],[7.35,7.75],[8.08,Q]])B.box(F,a,z,o.hb,18.1,-.5,.1,'flr');B.flag=0;set(B,MAT.GRANITE,R);B.box(F,0,Q,18.1,18.75,-.5,.14,'fb');shelf(B,F,18.7,.55,.55,-.1,Q+.12,{m0:1,m1:1});B.panel(F,0,Q,18.7,19.4);
    set(B,MAT.PLAIN,[24,24,24]);B.panel(F,.42,2.55,o.hb,18.1,-.45);for(const e of[.98,1.98]){B.box(F,e-.42,e+.42,g+.1,g+2.5,-.45,-.38,'flrt');for(const[a,z]of[[g+.3,g+1.1],[g+1.25,g+2.3]])B.box(F,e-.3,e+.3,a,z,-.38,-.35,'flrtb')}glass(B,F,.6,2.4,g+2.7,17.9,-.42,3,sd,[30,30,30]);
    glass(B,F,3.05,7.35,g+2.75,18.1,-.5,3,sd+9,[40,38,36]);glass(B,F,3.05,7.35,g+.3,g+2.7,-.9,7,sd+19,[40,38,36]);set(B,MAT.PLAIN,[150,122,62]);B.box(F,3.05,7.35,g+2.62,g+2.86,-.6,.02,'ftb');set(B,MAT.PLAIN,[60,56,50]);B.q(F,[3.05,g+.06,-.9],[7.35,g+.06,-.9],[7.35,g+.06,0],[3.05,g+.06,0],[0,1,0],'t');for(const s of[4.1,5.2,6.3])B.box(F,s-.03,s+.03,g+.1,g+2.7,-.92,-.84,'flr');glass(B,F,7.75,8.08,g+.4,17.9,-.4,3,sd+3,[30,30,30]);
    ctx_sign(o,F,5.2,g+3.15,.62,3.4,'BYRON',-.42)}
  const X=[1.75,4.25,6.75];cw();row(B,F,19.4,23.1,X.map(c=>({c,w:.62,y0:19.75,y1:22.35,t:0,d:.26})),sd,{s1:Q});row(B,F,23.1,28.1,X.map(c=>({c,w:.6,y0:23.6,y1:26.05,t:0,d:.26})),sd+30,{s1:Q});row(B,F,28.1,30.4,X.map(c=>({c,w:.44,y0:28.75,y1:29.3,a:.5,t:0,d:.2})),sd+60,{s1:Q});
  shelf(B,F,27.75,.6,.5,0,Q,{m0:0,m1:0});B.mould(F,0,Q,[[.16,26.95],[.18,27.2],[.24,27.24],[.24,27.42],[0,27.46]],{m0:0,m1:0});shelf(B,F,30.1,.34,.34,0,Q,{m0:0,m1:0});B.q(F,[0,29.6,-.34],[Q,29.6,-.34],[Q,30.5,-.34],[0,30.5,-.34],[0,0,-1]);
  if(fine){dent(B,F,0,Q,27.6,.34,.3,.5,.16);balustrade(B,F,.1,Q-.1,30.45,1.1,-.3,.02,{pier:2.75});for(const s of[.42,3,5.5,Q-.42]){cw();B.box(F,s-.34,s+.34,19.4,20.1,0,.26,'flrt');corPilaster(B,F,s,.5,20.1,26.95,.2)}
    for(const c of X){cw();surround(B,F,c-.62,c+.62,19.75,22.35,.16,.07);surround(B,F,c-.6,c+.6,23.6,26.05,.16,.07);hood(B,F,c-.95,c+.95,22.55,.24,false);ring(B,F,c,29.3-.05,.44,.6,0,.09,12,0,PI);B.box(F,c-.62,c+.62,28.62,28.75,0,.12,'flrtb');for(let i=0;i<9;i++){const y=19.6+i*.42;if(y<22.3||y>23.6)for(const e of[-1,1])B.box(F,c+e*.96-.14,c+e*.96+.14,y+.02,y+.38,0,.025,'f')}guard(B,F,c-.98,c+.98,19.5,.95,.52);guard(B,F,c-.92,c+.92,23.35,.95,.48);
      set(B,MAT.PLAIN,[52,76,40]);for(const y of[20.3,24.1])for(let i=0;i<5;i++)lump(B,F,c-.4+i*.2,y+(i%2)*.16-.1,.16,.2,.18,.18,i)}}
  // the brick house with stone corners and a slate roof
  {const a=Q,z=L,W=z-a,XX=[a+1.6,a+W/2,z-1.6],S=[196,190,178];set(B,MAT.STUCCO,S);const G=F.sub(a,z);G.R=null;G.hb=F.hb;G.R=F.R&&{...F.R,x:F.R.x+a/F.L*(F.R.w-1),w:1+(F.R.w-1)*W/F.L,L:W};base(B,G,b,st,{...o,shops:[]},18.3-g,S,MAT.STUCCO,S);set(B,MAT.BRICK,YBR);row(B,F,18.3,27.4,[],sd,{s0:a});
    let y=18.3;[[19.2,21],[22,23.7],[24.8,26.4]].forEach(([p,q],i)=>{const r1=[21.5,24.3,27.4][i];XX.forEach((c,k)=>{glass(B,F,c-.5,c+.5,p,q,.012,0,sd+i*31+k*17&255,WHITE);if(fine){set(B,MAT.STUCCO,S);B.box(F,c-.62,c+.62,p-.14,p,0,.12,'flrtb');set(B,MAT.STUCCO,[166,120,82]);B.panel(F,c-.62,c+.62,q,q+.28,.016)}});y=r1});
    if(fine){set(B,MAT.STUCCO,S);quoins(B,F,a,18.4,27.2,1);quoins(B,F,z,18.4,27.2,-1)}set(B,MAT.STUCCO,S);shelf(B,F,27.1,.5,.5,a,z,{m0:0,m1:0});set(B,MAT.SLATE,[70,76,88]);B.q(F,[a,27.6,.0],[z,27.6,0],[z,30.7,-1.1],[a,30.7,-1.1],[0,.33,.94]);if(fine)for(const c of XX){set(B,MAT.PLAIN,[222,220,212]);B.box(F,c-.72,c+.72,28.1,29.9,-1.3,-.04,'flrt');glass(B,F,c-.56,c+.56,28.3,29.7,-.03,0,sd+c*7&255,WHITE)}}
};
const ctx_sign=(o,F,s,h,H,W,t,d)=>(o.ctx.mkSigns??=[]).push([F,s,h,H,W,t,d]);
// ---------------------------------------------------------------- 5. the front left standing from the Hotel Cecil, 80 Strand
FX.cecil=(B,F,b,st,o)=>{const L=F.L,g=o.h0,sd=o.seed,fine=!o.lod,C=[204,190,160],GR=[112,84,70],top=o.h0+o.H;if(L<30||F.ny<0)return false;
  const n=13,ak=6,w=L/n,cw=()=>set(B,MAT.ASHLAR,C),y1=23.4,sh=18.7;
  // shops and the tall windows over them stand behind a line of polished granite piers
  for(const[a,z]of[[0,ak*w+.3],[(ak+1)*w-.3,L]])base(B,part(F,a,z),b,st,{...o,n:ak,seed:sd+a*3|0,shops:(o.shops||[]).filter(q=>a?q.s>=(ak+.5)*w:q.s<(ak+.5)*w).map(q=>({...q,s:Math.max(.5,Math.min(z-a-.5,q.s-a))}))},sh-g,[42,36,32],MAT.PLAIN,[58,48,42]);
  const ac=(ak+.5)*w;set(B,MAT.PLAIN,[52,46,40]);B.panel(F,0,L,sh,y1,-.32);for(let k=0;k<n;k++){if(k===ak)continue;const c=(k+.5)*w;glass(B,F,c-w/2+.5,c+w/2-.5,19.5,22.6,-.3,3,sd+k*13&255,[52,44,38]);if(fine){set(B,MAT.PLAIN,[60,50,42]);for(const e of[-1/6,1/6])B.box(F,c+e*(w-1)-.07,c+e*(w-1)+.07,19.4,22.7,-.3,-.12,'flr');for(const e of[-1/3,0,1/3])ring(B,F,c+e*(w-1),22.2,w/6-.22,w/6-.1,-.3,-.14,10,0,PI);B.box(F,c-w/2+.4,c+w/2-.4,18.75,19.4,-.32,-.05,'ft')}}
  for(let k=0;k<=n;k++){const c=Math.min(L-.42,Math.max(.42,k*w));B.flag=12;set(B,MAT.GRANITE,GR);B.box(F,c-.36,c+.36,o.hb+.1,21.7,-.3,.32,'flr');B.flag=0;set(B,MAT.GRANITE,[150,132,112]);B.box(F,c-.42,c+.42,o.hb,g+.7,-.3,.4,'flrt');cw();B.box(F,c-.44,c+.44,21.7,21.95,-.3,.42,'flrtb');B.box(F,c-.38,c+.38,21.95,23.4,-.3,.3,'flr');if(fine){lump(B,F,c,22.95,.2,.24,.36,.26);lump(B,F,c,22.4,.32,.42,.34,.24);for(const e of[-1,1])lump(B,F,c+e*.3,22.75,.13,.34,.26,.26,-e*.4);lump(B,F,c,22,.24,.18,.24,.24)}}
  // the way in to the court: an arch two storeys high under a steep gable of stone
  {const R=w*.36,sp=21.2,a=ac-R,z=ac+R;set(B,MAT.PLAIN,[74,68,60]);B.panel(F,ac-w/2+.3,ac+w/2-.3,o.hb,y1+.5,-.02);set(B,MAT.PLAIN,[38,36,34]);B.panel(F,a,z,o.hb,sp,.0,[.5,.5,.35,.35]);disc(B,F,ac,sp,R,.0,20,.4);cw();B.panel(F,ac-w/2+.3,a,o.hb,26,.03);B.panel(F,z,ac+w/2-.3,o.hb,26,.03);
    const N=18;for(let i=0;i<N;i++){const t=PI*(1-i/N),u=PI*(1-(i+1)/N),p=[ac+Math.cos(t)*R,sp+Math.sin(t)*R],q=[ac+Math.cos(u)*R,sp+Math.sin(u)*R];B.q(F,[...p,.03],[...q,.03],[q[0],26,.03],[p[0],26,.03],[0,0,1])}
    for(const[r0,r1,x]of[[R,R+.26,.34],[R+.26,R+.62,.5]]){ring(B,F,ac,sp,r0,r1,.03,x,20,0,PI);for(const e of[-1,1])B.box(F,ac+e*(r0+r1)/2-(r1-r0)/2,ac+e*(r0+r1)/2+(r1-r0)/2,o.hb,sp,.03,x,'flr')}if(fine)for(let i=0;i<15;i++){const t=PI*(i+.5)/15;lump(B,F,ac+Math.cos(t)*(R+.44),sp+Math.sin(t)*(R+.44),.15,.12,.12,.5,t)}for(const e of[-1,1])B.box(F,ac+e*(R+.32)-.42,ac+e*(R+.32)+.42,sp-.35,sp,.03,.62,'flrtb');
    const wg=w*.62,yb=22.6,ya=27.7;for(const e of[-1,1]){const p=[ac+e*wg,yb],q=[ac,ya],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),nx=-dy/l*-e*-1,off=(k,d)=>[[p[0]-e*-1*dy/l*k*1,p[1]+Math.abs(dx)/l*k,d],[q[0],q[1]+k*l/Math.abs(dx),d]];const[A,Bq]=off(0,.72),[Cc,Dd]=off(.55,.72);B.q(F,A,Bq,Dd,Cc,[0,0,1]);const[E,G]=off(.55,.0);B.q(F,Cc,Dd,G,E,[e*dy/l,Math.abs(dx)/l,0],'t');const[H,I]=off(0,.03);B.q(F,A,Bq,I,H,[-e*dy/l,-Math.abs(dx)/l,0],'t',[.6,.6,.4,.4])}
    B.q(F,[ac-w*.5,23.4,.05],[ac+w*.5,23.4,.05],[ac,27.6,.05],[ac,27.6,.05],[0,0,1]);const p=F.at(ac,.35);B.lathe(p[0],p[1],[[.3,27.9],[.22,28.3],[.34,28.6],[.2,28.9],[.12,29.4],[0,29.8]],8,{F,s:ac,ur:.3})}
  // plain cornice over the piers, broken by the gable, then buff stone storeys with banded corners
  cw();for(const[a,z]of[[0,ac-w*.62],[ac+w*.62,L]]){B.panel(F,a,z,23.3,24.0);shelf(B,F,23.4,.62,.6,a,z,{m0:0,m1:0});if(fine)dent(B,F,a,z,23.32,.34,.46,.5,.2)}
  const T=[24,27.3,30.4,33.4,36.3,Math.max(38.6,top)],m=n*2;for(let i=0;i<5;i++){const H=[];for(let k=0;k<m;k++){const c=(k+.5)*L/m;if(i<1&&Math.abs(c-ac)<w*.55)continue;H.push({c,w:.52,y0:T[i]+.85,y1:T[i]+2.55,t:0,d:.24})}cw();row(B,F,T[i],T[i+1],H,sd+i*41);if(!fine)continue;for(const h of H){B.box(F,h.c-.7,h.c+.7,h.y0-.14,h.y0,0,.13,'flrtb');for(const e of[-1,1])B.box(F,h.c+e*.61-.08,h.c+e*.61+.08,h.y0,h.y1+.1,0,.07,'flr');B.box(F,h.c-.7,h.c+.7,h.y1,h.y1+.2,0,.1,'flrtb');if(i%2===0)hood(B,F,h.c-.78,h.c+.78,h.y1+.2,.2,false)}
    shelf(B,F,T[i+1]-.32,i===3?.5:.14,i===3?.4:.2)}
  if(fine)for(let k=0;k<=n;k+=2){const c=Math.min(L-.36,Math.max(.36,k*w));if(Math.abs(c-ac)<w*.7)continue;for(let y=24.2,i=0;y<35.8;y+=.5,i++){const q=i&1?.35:.24;B.box(F,c-q,c+q,y,y+.46,0,.06,'flrtb')}}cw();shelf(B,F,T[5]-.3,.7,.6);parapet(B,F,T[5],T[5]+1);
};
// ---------------------------------------------------------------- 6. brown brick with white arches, John Adam Street
FX.john=(B,F,b,st,o)=>{const L=F.L,g=o.h0,sd=o.seed,fine=!o.lod,W=[228,224,212],RD=[150,66,44],top=o.h0+o.H,q=(a)=>g+a;const wh=()=>set(B,MAT.STUCCO,W),br=()=>set(B,MAT.BRICK,[136,112,80]);const c3=[L*.19,L*.5,L*.81];
  base(B,F,b,st,o,3.9,W,MAT.STUCCO,W);br();row(B,F,q(3.9),q(8.3),c3.map(c=>({c,w:.72,y0:q(4.7),y1:q(7.35),a:.72,t:0})),sd);const c4=[...Array(5)].map((_,i)=>L/2+(i-2)*Math.min(1.75,L*.16));row(B,F,q(8.3),q(11.7),c4.map(c=>({c,w:.55,y0:q(8.95),y1:q(10.7),a:.55,t:0})),sd+30);const c6=c3.flatMap(c=>[c-.5,c+.5]);row(B,F,q(11.7),top,c6.map(c=>({c,w:.36,y0:q(12.25),y1:q(13.35),a:.34,t:0,d:.16})),sd+60);
  wh();shelf(B,F,q(3.75),.3,.3);shelf(B,F,q(8.15),.22,.28);shelf(B,F,q(11.6),.18,.24);shelf(B,F,top-.35,.75,.6);if(!fine)return;dent(B,F,0,L,top-.75,.55,.52,.36,.42);
  const arch=(c,w,sp,y0)=>{set(B,MAT.STUCCO,RD);ring(B,F,c,sp,w,w+.36,0,.05,14,0,PI);wh();ring(B,F,c,sp,w-.0,w+.09,0,.08,14,0,PI);for(const e of[-1,1]){B.box(F,c+e*(w+.14)-.14,c+e*(w+.14)+.14,y0,sp-.14,0,.1,'flr');B.box(F,c+e*(w+.14)-.2,c+e*(w+.14)+.2,sp-.18,sp,0,.17,'flrtb')}B.box(F,c-.1,c+.1,sp+w-.02,sp+w+.4,0,.13,'flrtb')};
  for(const c of c3)arch(c,.72,q(6.63),q(4.6));for(const c of c4)arch(c,.55,q(10.15),q(8.9));for(const c of c3){wh();for(const e of[-.86,0,.86])B.box(F,c+e-.12,c+e+.12,q(12.1),q(13.1),0,.09,'flrt');B.box(F,c-1.05,c+1.05,q(12.1),q(12.25),0,.12,'flrtb')}
  // long planted sill on brackets under the row of five
  wh();const a=c4[0]-.9,z=c4[4]+.9;B.box(F,a,z,q(8.7),q(8.86),0,.55,'flrtb');for(let i=0;i<8;i++)B.box(F,a+.1+i*(z-a-.3)/7,a+.28+i*(z-a-.3)/7,q(8.35),q(8.7),0,.42,'flrb');set(B,MAT.PLAIN,[54,82,40]);for(const c of[c4[0],c4[2],c4[4]])for(let i=0;i<9;i++)lump(B,F,c-.5+i*.125,q(8.95)-(i%3)*.16,.2,.26,.3,.42,i)
};
// ---------------------------------------------------------------- 7. the old Charing Cross Hospital by Decimus Burton: cream stucco, a round portico on the corner
const Bt={G:14.3,b1:17.0,b2:20.2,c0:27.2,c1:28.0,pa:31.3};
FX.burton=(B,F,b,st,o)=>{const L=F.L,g=o.h0,sd=o.seed,fine=!o.lod,cw=()=>set(B,MAT.STUCCO,CREAM);cw();if(L<2.2){B.panel(F,0,L,o.hb,31.3);shelf(B,F,Bt.c0,.5,.6);return}
  const n=Math.max(1,Math.round(L/2.95)),w=L/n,X=[...Array(n)].map((_,i)=>(i+.5)*w),R=[[o.hb,17.0,g+1.0,g+1.9,.42],[17.0,20.2,17.6,19.55,.5],[20.2,23.7,20.95,23.1,.5],[23.7,27.2,24.35,26.35,.5],[27.2,31.3,28.75,30.35,.46]];
  R.forEach(([r0,r1,y0,y1,h],i)=>{cw();row(B,F,r0,r1,X.map(c=>({c,w:h,y0,y1,t:0,f:[58,60,62],d:.22})),sd+i*29);if(!fine)return;for(const c of X){cw();if(i>1)B.box(F,c-h-.12,c+h+.12,y0-.13,y0,0,.11,'flrtb');if(i===2)hood(B,F,c-h-.28,c+h+.28,y1+.22,.26,true)}});
  // banded ground storeys, stopping at each window
  cw();if(fine)for(let y=o.hb+.6;y<19.7;y+=.46){const q=R.slice(0,2).find(q=>y+.4>q[2]-.03&&y<q[3]+.03);let s=0;for(const c of q?X:[]){B.box(F,s,c-q[4],y,y+.4,0,.035,'flrtb');s=c+q[4]}B.box(F,s,L,y,y+.4,0,.035,'ftb')}
  cw();shelf(B,F,19.9,.24,.34);shelf(B,F,20.6,.12,.14);shelf(B,F,Bt.c0,.62,.66);if(fine)dent(B,F,0,L,27.02,.26,.34,.5,.16);shelf(B,F,31.0,.3,.34);parapet(B,F,31.3,31.9)};
export function fronts(ctx){const{B,triF,GH,D}=ctx,low=B.low;B.ao=1;B.flag=0;B.emis=0;const lit=(pts,H,y0,res=.6,k0=0,k1=0)=>{const S=new Frame(pts,k0,k1);S.R=B.rect(S.L,H,res);S.R.y0=y0;S.R.pts=S.p;return S};
  const b=D.b.find(b=>b.fx==='burton');if(b){B.sel(-126,-22,'hero');const cw=()=>set(B,MAT.STUCCO,CREAM),P=k=>[b.p[k*2]/100,b.p[k*2+1]/100];
    // the block behind the portico, square to the corner, ends cut back to the wings
    const m=[-126.6,-22.9],n=[.565,-.825],t=[.825,.565],at=(s,d)=>[m[0]+t[0]*s+n[0]*d,m[1]+t[1]*s+n[1]*d],hw=5.6,FW=lit([at(-hw,0),at(hw,0)],27,13.6,.5,1,1),LW=lit([at(-hw,-9),at(-hw,0)],27,13.6,.8,0,1),RW=lit([at(hw,0),at(hw,-9)],27,13.6,.8,1,0),BW=lit([at(hw,-9),at(-hw,-9)],27,13.6,.8);
    B.bake=true;for(const F of[FW,LW,RW]){cw();B.panel(F,0,F.L,13.8,36);for(const y of[19.9])shelf(B,F,y,.24,.34);shelf(B,F,Bt.c0,.62,.66);shelf(B,F,31.0,.24,.3);shelf(B,F,35.5,.7,.6)}cw();B.panel(BW,0,BW.L,30,36);
    // pediment
    const ped=(F,h)=>{const L=F.L,a=-.7,z=L+.7,c=L/2,rise=2.5;B.q(F,[a,h,0],[z,h,0],[c,h+rise+.05,0],[c,h+rise+.05,0],[0,0,1]);for(const[p,q]of[[a,c],[z,c]]){const e=p<q?-1:1;B.q(F,[p,h,.7],[q,h+rise,.7],[q,h+rise+.42,.7],[p,h+.42,.7],[0,0,1]);B.q(F,[p,h,.7],[q,h+rise,.7],[q,h+rise,0],[p,h,0],[-e*.38,-.92,0],'t',[.6,.6,.4,.4])}};ped(FW,36.1);
    set(B,MAT.LEAD,[150,146,134]);const rf=[at(-hw-.7,.7),at(hw+.7,.7),at(hw+.7,-9.3),at(-hw-.7,-9.3)],C1=at(0,.7),C2=at(0,-9.3),V=(q,h,x,y)=>B.v(q[0],q[1],h,x,y,.92,q[0],q[1],1/2048,1/2048,1);for(const[a,z,e]of[[rf[0],rf[3],-1],[rf[1],rf[2],1]]){const I=[V(a,36.52,t[0]*.38*e,t[1]*.38*e),V(z,36.52,t[0]*.38*e,t[1]*.38*e),V(C2,39.02,t[0]*.38*e,t[1]*.38*e),V(C1,39.02,t[0]*.38*e,t[1]*.38*e)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}B.bake=false;
    cw();{const F=FW,c=hw;const G=(a,z,y0,y1,k)=>{glass(B,F,a,z,y0,y1,.015,0,k,[58,60,62])};glass(B,F,c-1.75,c+1.75,32.4,34.15,.02,0,7,[58,60,62],{arch:1.7});cw();ring(B,F,c,32.45,1.75,2.1,0,.16,18,0,PI);B.box(F,c-2.2,c+2.2,32.22,32.42,0,.2,'flrtb');for(const e of[-1,1]){const s=c+e*4.1;for(const[a,z,y0,y1]of[[s-.8,s+.8,32.3,34.6]]){B.box(F,a,a+.12,y0,y1,0,.08,'flr');B.box(F,z-.12,z,y0,y1,0,.08,'flr');B.box(F,a,z,y0,y0+.12,0,.08,'flrtb');B.box(F,a,z,y1-.12,y1,0,.08,'flrtb')}ring(B,F,c+e*2.45,34.65,.18,.3,0,.1,12);B.box(F,s-1.35,s-1.05,31.4,35.5,0,.12,'flr');B.box(F,s+1.05,s+1.35,31.4,35.5,0,.12,'flr');for(const[y0,y1]of[[17.6,19.55],[20.95,23.1],[24.35,26.35],[28.75,30.35]]){void y0;void y1}}}
    // its roofs, off the laser survey: a steep slate mansard round an open three-cornered court, and a wing of its own to the west
    {const nv=b.p.length/2,inset=(p,d)=>{const n=p.length;return p.map((q,i)=>{const a=p[(i+n-1)%n],c=p[(i+1)%n],u=[q[0]-a[0],q[1]-a[1]],v=[c[0]-q[0],c[1]-q[1]],l=Math.hypot(...u),k=Math.hypot(...v),n1=[-u[1]/l,u[0]/l],n2=[-v[1]/k,v[0]/k],s=1+n1[0]*n2[0]+n1[1]*n2[1],w=Math.min(2.2,1/Math.max(.3,s));return[q[0]+(n1[0]+n2[0])*d*w,q[1]+(n1[1]+n2[1])*d*w]})};
      const sk=(p,q,h0,h1)=>{for(let i=0;i<p.length;i++){const j=(i+1)%p.length,A=p[i],C=p[j],l=Math.hypot(C[0]-A[0],C[1]-A[1]);if(l<.05)continue;const F=new Frame([A,C]),e=Math.hypot((q[i][0]+q[j][0]-A[0]-C[0])/2,(q[i][1]+q[j][1]-A[1]-C[1])/2),dh=h1-h0,m=Math.hypot(e,dh),I=[[A,h0,0],[C,h0,l],[q[j],h1,l],[q[i],h1,0]].map(([r,h,s])=>B.v(r[0],r[1],h,F.nx*dh/m,F.ny*dh/m,e/m,s,h-h0,1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}},Y=31.9,Z=37.6,bk=B.bake;B.bake=false;B.sel(-160,-10,'base');
      // the main block's corners, without the small breaks in its long south front; then the court
      const M=[4,5,10,15,16,17,19,21,22].filter(k=>k<nv).map(P),K=[[-180.5,-13.6],[-145.6,-13.6],[-150.6,5.6],[-163.6,5.6],[-181.8,-9]],W=[0,1,24,25,26,27,31].filter(k=>k<nv).map(P);
      for(const[p,c]of[[M,K],[W,null]]){const e=inset(p,.55),r=inset(p,c?2.9:2.4);set(B,MAT.SLATE,[88,94,104]);sk(e,r,Y-.3,Z);set(B,MAT.LEAD,[128,130,132]);B.poly(p,[e],Y-.3,1,triF);if(c){const o=inset(c,-2.9);B.poly(r,[o],Z+.02,1,triF);set(B,MAT.SLATE,[92,98,106]);sk([...o].map((_,i)=>c[c.length-1-i]),[...o].map((_,i)=>o[c.length-1-i]),Y,Z+.02);set(B,MAT.BRICK,[168,150,118]);const q=c[3],g=GH(q[0],q[1]);for(let i=0;i<c.length;i++){const F=new Frame([c[(i+1)%c.length],c[i]]);B.panel(F,0,F.L,g-.4,Y);for(let y=g+1;y<Y-2;y+=3.5)for(let s=1.6;s<F.L-1.5;s+=3)glass(B,F,s-.55,s+.55,y+.4,y+2.3,.02,0,(s*7+y)|0,WHITE);set(B,MAT.BRICK,[168,150,118])}}else B.poly(r,[],Z+.02,1,triF)}
      // dormers along the street sides
      if(!low)for(let i=0;i<M.length;i++){const F=new Frame([M[i],M[(i+1)%M.length]]);if(F.L<9)continue;const n=Math.round(F.L/4.4);for(let k=0;k<n;k++){const s=(k+.5)*F.L/n;cw();B.box(F,s-.75,s+.75,32.6,34.9,-2.1,-.75,'flr');set(B,MAT.LEAD,[120,124,128]);B.box(F,s-.85,s+.85,34.9,35.02,-2.3,-.65,'flrt');glass(B,F,s-.55,s+.55,32.9,34.7,-.73,0,(i*31+k*7)&255,[58,60,62])}}B.bake=bk;B.sel(-126,-22,'hero')}
    // round portico: a two-storey drum, then columns two storeys high with windows between, entablature and parapet
    const R=4.15,N=low?14:24,rp=(r,a)=>{const x=Math.cos(a),y=Math.sin(a);return at(x*r,y*r-.35)},ringF=(r,H,y0)=>lit([...Array(N+1)].map((_,i)=>rp(r,PI*(1-i/N))).map(p=>p),H,y0,.45);
    const D0=ringF(R,8,13.6),D1=ringF(R-.75,9,19.8),D2=ringF(R-.1,4,26);B.bake=true;cw();
    const L0=D0.L,wx=[1/6,.5,5/6];row(B,D0,13.7,17,wx.map(u=>({c:u*L0,w:.45,y0:15.3,y1:16.2,t:0,f:[58,60,62],d:.2})),3);row(B,D0,17,20.2,wx.map(u=>({c:u*L0,w:.55,y0:17.6,y1:19.55,t:0,f:[58,60,62],d:.22})),13);const L1=D1.L;row(B,D1,20.2,23.7,wx.map(u=>({c:u*L1,w:.62,y0:20.95,y1:23.1,t:-1,d:.24})),23);row(B,D1,23.7,27.2,wx.map(u=>({c:u*L1,w:.62,y0:24.2,y1:26.4,t:-1,d:.24})),29);
    // the upper windows of the drum sit in the same wall
    for(const u of wx){glass(B,D1,u*L1-.62,u*L1+.62,20.95,23.1,-.24,0,(u*99)|0,[58,60,62]);glass(B,D1,u*L1-.62,u*L1+.62,24.2,26.4,-.24,0,(u*77)|0,[58,60,62]);cw();surround(B,D1,u*L1-.62,u*L1+.62,24.2,26.4,.14,.1);surround(B,D1,u*L1-.62,u*L1+.62,20.95,23.1,.14,.08);B.box(D1,u*L1-.85,u*L1+.85,24.02,24.2,0,.16,'flrtb')}
    cw();B.mould(D0,0,L0,[[0,19.85],[.1,19.9],[.16,20.05],[.3,20.1],[.36,20.3],[-.8,20.36]],{m0:0,m1:0});if(!low)for(let y=14.6;y<19.6;y+=.46){const q=[[15.3,16.2,.45],[17.6,19.55,.55]].find(q=>y+.4>q[0]-.03&&y<q[1]+.03);let s=0;for(const u of q?wx:[]){B.box(D0,s,u*L0-q[2],y,y+.4,0,.04,'flrtb');s=u*L0+q[2]}B.box(D0,s,L0,y,y+.4,0,.04,'ftb')}
    B.mould(D2,0,D2.L,[[-.7,26.5],[0,26.5],[0,26.75],[.05,26.78],[.05,27.05],[.12,27.1],[.12,27.16],[.02,27.2],[.02,27.66],[.2,27.74],[.5,27.84],[.56,28.05],[.68,28.12],[.68,28.24],[0,28.34],[0,28.4],[.02,29.42],[.1,29.46],[.1,29.62],[-.3,29.64],[-.3,28.4]],{m0:0,m1:0});B.bake=false;
    {const q=[];for(let i=0;i<=N;i++)q.push(rp(R-.1,PI*(1-i/N)));set(B,MAT.LEAD,[140,138,130]);B.poly(q,[],28.42,1,triF);cw();B.poly(q,[],26.5,-1,triF,{ao:.55});B.poly([...Array(N+1)].map((_,i)=>rp(R+.35,PI*(1-i/N))),[],20.36,1,triF)}
    {const n=Math.round(D2.L/.42);cw();if(!low)for(let i=0;i<n;i++){const s=(i+.5)*D2.L/n;B.box(D2,s-.1,s+.1,27.5,27.72,.02,.3,'flrb',.85)}for(let i=1;i<6;i++){const s=i*D2.L/6,p=D2.at(s,-.15);if(i%2){set(B,MAT.PLAIN,[120,112,86]);for(let k=-3;k<=3;k++){B.box(D2,s+k*.16-.045,s+k*.16+.045,28.7,29.15,.02,.035,'f',.35)}cw()}}}
    const F1=new Frame([at(-5,-.35),at(5,-.35)]);for(const u of[.02,1/3,2/3,.98]){const a=PI*(1-u),p=rp(R-.42,a),d=[Math.cos(a)*t[0]+Math.sin(a)*n[0],Math.cos(a)*t[1]+Math.sin(a)*n[1]],F=new Frame([[p[0]+d[1]*-1,p[1]+d[0]],[p[0]+d[1],p[1]-d[0]]]);void F1;F.R=null;cw();corinthian(B,F,1,0,.4,20.36,26.5,{})}
    // flagstaff
    {const p=at(0,1.2);set(B,MAT.PLAIN,[232,232,228]);B.lathe(p[0],p[1],[[.07,28.4],[.05,37.5],[.09,37.6],[0,37.75]],6)}
    // attic storey standing over the west wing's end, then slate behind the parapets
    const T1=lit([at(-hw-4.6,-1.2),at(-hw,-1.2)],22,13.6,.6,1,0);B.bake=true;cw();const TX=[1.3,3.3];[[13.8,17,15.3,16.2,.42],[17,20.2,17.6,19.55,.5],[20.2,23.7,20.95,23.1,.5],[23.7,27.2,24.35,26.35,.5],[27.2,31,28.55,30.3,.46],[31,34.6,31.9,33.4,.46]].forEach(([a,z,p,q,w],i)=>{cw();row(B,T1,a,z,TX.map(c=>({c,w,y0:p,y1:q,t:0,f:[58,60,62],d:.22})),i*31+5)});cw();shelf(B,T1,19.9,.24,.34);shelf(B,T1,Bt.c0,.62,.66);shelf(B,T1,31,.3,.34);shelf(B,T1,34.2,.4,.4);const T2=lit([at(-hw-4.6,-6),at(-hw-4.6,-1.2)],22,13.6,.8,0,1);B.panel(T2,0,T2.L,13.8,34.6);shelf(B,T2,34.2,.4,.4);B.bake=false;}
  // ---- the terracotta corner: curved slate roof with white arched dormers, striped chimneys, the lead spirelet
  const q=D.b.find(b=>b.fx==='terra');if(q){const P=[];for(let i=0;i<q.p.length;i+=2)P.push([q.p[i]/100,q.p[i+1]/100]);const n=P.length,c=P.reduce((a,p)=>[a[0]+p[0]/n,a[1]+p[1]/n],[0,0]),off=(k)=>P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],l=Math.hypot(...u),m=Math.hypot(...v),n0=[u[1]/l,-u[0]/l],n1=[v[1]/m,-v[0]/m],s=[n0[0]+n1[0],n0[1]+n1[1]],z=2/Math.max(.5,s[0]*s[0]+s[1]*s[1]);return[p[0]-s[0]*z*k/1,p[1]-s[1]*z*k]});
    B.sel(...c,'base');B.bake=true;const Q0=off(.5),Q1=off(2.2);set(B,MAT.LEAD,[128,130,130]);B.poly(P,[],30.25,1,triF);set(B,MAT.SLATE,[86,92,102]);for(let i=0;i<n;i++){const j=(i+1)%n,a=Q0[i],z=Q0[j],e=Q1[j],f=Q1[i],l=Math.hypot(z[0]-a[0],z[1]-a[1]);if(l<.05)continue;const nx=(z[1]-a[1])/l*.86,ny=-(z[0]-a[0])/l*.86,V=(p,h,u)=>B.v(p[0],p[1],h,nx,ny,.5,u,h*1.15,1/2048,1/2048,1),I=[V(a,30.2,0),V(z,30.2,l),V(e,33.2,l),V(f,33.2,0)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}set(B,MAT.LEAD,[132,136,138]);B.poly(Q1,[],33.2,1,triF);B.bake=false;
    B.sel(...c,'hi');const cf=ctx.fr.find(f=>f.b===627&&f.F.curved)?.F;if(cf)for(let i=0;i<6;i++){const s=(i+.5)*cf.L/6;set(B,MAT.PLAIN,[236,234,226]);B.box(cf,s-.72,s+.72,30.6,32.3,-1.9,-.72,'flrt');ring(B,cf,s,32.3,.5,.78,-1.2,-.66,12,0,PI);disc(B,cf,s,32.3,.72,-.7,14);glass(B,cf,s-.5,s+.5,30.9,32.75,-.66,0,i*41&255,WHITE,{arch:.5})}
    // chimneys in red and buff courses
    const stack=(x,y,h,w)=>{for(let k=0;k<(h-31)/.42;k++){set(B,k%3===2?MAT.PLAIN:MAT.BRICK,k%3===2?[206,186,150]:[150,72,50]);const y0=31+k*.42,F=new Frame([[x-w*.8,y-w*.45],[x+w*.8,y+w*.45]]),G=new Frame([F.p[1],F.p[0]]);for(const H of[F,G])B.box(H,0,H.L,y0,y0+.42,-.55,.55,'flr')}const F=new Frame([[x-w*.8,y-w*.45],[x+w*.8,y+w*.45]]);set(B,MAT.STUCCO,TERRA);B.box(F,-.15,F.L+.15,h,h+.35,-.7,.7,'flrtb');B.q(F,[-.15,h,-.7],[F.L+.15,h,-.7],[F.L+.15,h+.35,-.7],[-.15,h+.35,-.7],[0,0,-1]);set(B,MAT.PLAIN,[176,98,62]);for(let i=0;i<5;i++){const p=F.at((i+.5)*F.L/5,0);B.lathe(p[0],p[1],[[.14,h+.35],[.12,h+1],[.15,h+1.05],[0,h+1.08]],6)}};
    stack(259.5,161.2,38.2,1.3);stack(265.5,166.5,36.6,1);stack(260.5,151.5,37.4,1.2);stack(265,158,36.4,1);
    {const x=257.4,y=156.4;set(B,MAT.STUCCO,TERRA);B.lathe(x,y,[[1.35,30.2],[1.35,33.6],[1.6,33.8],[1.6,34.05],[1.3,34.1]],8);set(B,MAT.LEAD,[96,104,106]);B.lathe(x,y,[[1.55,34.05],[1.2,34.9],[.72,36.6],[.5,37.4],[.62,37.5],[.62,37.7],[.4,37.75],[.4,38.6],[.6,38.7],[.36,39.2],[.1,40.6],[.05,42.4],[0,42.5]],8)}}
}
