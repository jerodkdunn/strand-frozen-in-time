// St Marylebone parish church, Marylebone Road (Thomas Hardwick, 1813-17; the chancel and its diagonal wings recast by Thomas Harris, 1883-85).
// Cream render dressed with Portland stone: an eight-column Corinthian portico (six across, two behind), short wings each with a pair of columns,
// five-bay sides, a parapet of balusters, and over the entrance a clock storey, a round colonnade and a ribbed dome carried by eight gilded maidens.
// Measured from matched street photographs and the survey outline. Local axes: u runs south along the nave, v to the east. Heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=89e9b3a4';
import{kit,claim}from'./lm_picc_kit.js?v=89e9b3a4';
import{corinthian,corPilaster,lump}from'./orders.js?v=89e9b3a4';
import{kit as stj}from'./lm_stjames_kit.js?v=89e9b3a4';
const PI=Math.PI,RAD=PI/180,AX=[-2060.59,1427.95],CA=Math.cos(-74.49*RAD),SA=Math.sin(-74.49*RAD),V0=.23;
const P=(u,v)=>[AX[0]+u*CA-v*SA,AX[1]+u*SA+v*CA],inv=(x,y)=>{const a=x-AX[0],b=y-AX[1];return[a*CA+b*SA,-a*SA+b*CA]},m=v=>2*V0-v;
const CREAM=[226,216,196],STONE=[205,197,180],PORT=[218,211,196],SLATE=[98,102,110],LEAD=[134,137,138],IRON=[34,36,38],BLUE=[22,33,74],TAN=[203,190,166],OLDB=[74,62,50],GOLD=Object.assign([214,164,62],{mt:.95});
// heights
const FL=28.15,GB=25.4,CB=28.35,CT=38.12,FR=38.8,ET=39.72,CO=40.6,PB=41.42,PT=42.62,FOOT=27.32;
// plan: columns of the portico, and the ring the cornice runs round (anticlockwise)
const UF=-22.17,CV=[-8.82,-5.20,-1.56,2.02,5.66,9.28],UR=-18.6,UW=-15.2,WS=-10.05,WV=-15.07,RV=-13.05;
const SWa=[12.17,WS],SWb=[15.05,-14.15],SWc=[22.62,-8.4],SWd=[19.95,-4.68],APC=[19.05,V0],APR=4.95;
const HALF=[[-15.3,-9.27],[-15.3,WV],[-9.57,WV],[-9.57,WS],SWa,SWb,SWc,SWd],APSE=[-64,-44,-26,-9,9,26,44,64].map(a=>[APC[0]+APR*Math.cos(a*RAD),APC[1]+APR*Math.sin(a*RAD)]).slice(1,-1);
const RING=[[-22.64,-9.27],...HALF,...APSE,...HALF.map(([u,v])=>[u,m(v)]).reverse(),[-22.64,m(-9.27)]];
const ns=5,sb=i=>({u0:-23-.38*i,w:10.43+.38*i,h:FL-.166*i});
const inR=(u,v,e=0)=>{const a=Math.abs(v-V0);return u>-29+e&&u<-19.4&&a<17-e||u>=-19.4&&u<UW+.1&&a<10.2};
const pave=(u,v,z)=>{const t=Math.max(0,Math.min(1,Math.min(u+29,17-Math.abs(v-V0))/3));return z+(FOOT-z)*t*t*(3-2*t)};
export function deck(x,y,raw){const[u,v]=inv(x,y),a=Math.abs(v-V0);if(!inR(u,v))return null;if(a<9.8&&u>-19.4)return FL;for(let i=0;i<ns;i++){const s=sb(i);if(u>s.u0&&a<s.w)return s.h}return raw?pave(u,v,raw(x,y)):null}
function openGround(D){const g=D.g;if(!g?.i)return;const X=[...g.v],I=[],mid=new Map(),L=a=>inv(X[a*3]/100,X[a*3+1]/100),M=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(!mid.has(k)){mid.set(k,X.length/3);X.push(Math.round((X[a*3]+X[b*3])/2),Math.round((X[a*3+1]+X[b*3+1])/2),X[a*3+2])}return mid.get(k)};
  const go=(q,n)=>{const p=q.map(L),c=p.reduce((s,a)=>[s[0]+a[0]/3,s[1]+a[1]/3],[0,0]);if(p.every(a=>inR(...a)))return;const r=Math.max(...p.map(a=>Math.hypot(a[0]-c[0],a[1]-c[1])));if(c[0]+r<-29||c[0]-r>UW+.1||Math.abs(c[1]-V0)-r>17||r<.22||!n){if(r<.3&&inR(...c))return;I.push(...q);return}const[a,b,e]=q,i=M(a,b),j=M(b,e),k=M(e,a);for(const t of[[a,i,k],[i,b,j],[k,j,e],[i,j,k]])go(t,n-1)};
  for(let i=0;i<g.i.length;i+=3)go([g.i[i],g.i[i+1],g.i[i+2]],X[g.i[i]*3+2]===0?7:0);D.g={...g,v:X,i:I}}
export function plan(ctx){const D=ctx.D;claim(ctx,[21646],'marychurch',[RING.map(p=>P(...p)),[[-25.6,-13],[-19,-13],[-19,13.5],[-25.6,13.5]].map(p=>P(...p))]);openGround(D);
  D.fence=(D.fence||[]).filter(f=>!(f[0]===1&&f[1].every(p=>{const[u,v]=inv(...p);return v<-20&&v>-30&&u>-12&&u<22})));if(ctx.inst?.lamp)ctx.inst.lamp=ctx.inst.lamp.filter(q=>{const[u,v]=inv(q[0],q[1]);return Math.hypot(u-.4,v+15.2)>1});
  const t=D.pt?.tree;if(t)for(const[u,v,h]of[[-31.2,-14.6,170],[-30.6,11.5,150]])if(!t.some(q=>{const[a,b]=inv(...q);return Math.hypot(a-u,b-v)<4})){t.push(P(u,v));D.th?.push(h)}}
export function build(ctx){
  const K=kit(ctx),{B,low,set,bake,mld,wall,jamb,pane,box,op,poly}=K,LK=stj(ctx);B.ao=1;B.flag=0;
  const rend=(k=1)=>set(MAT.STUCCO,CREAM.map(v=>v*k)),st=(k=1)=>set(MAT.ASHLAR,STONE.map(v=>v*k)),pst=(k=1)=>set(MAT.ASHLAR,PORT.map(v=>v*k)),sel=(u,v,k='hero')=>B.sel(...P(u,v),k);
  const fr=(a,b,y0,y1,o)=>K.fr(P(...a),P(...b),y0,y1,o),mir=(a,b,e)=>e>0?[a,b]:[[b[0],m(b[1])],[a[0],m(a[1])]];
  const pr=(u,v)=>P(u,v);
  // columns and pilasters: the full order near, a plain one on the headset
  const column=(F,s,d,r,h0,h1,cap)=>{pst(.98);if(low){const q=F.at(s,d),c=r*2.35,t=r*.84,N=14,pl=.2;bake(true,()=>{B.lathe(q[0],q[1],[[r*1.36,h0],[r*1.4,h0+r*.14],[r*1.34,h0+r*.28],[r*1.12,h0+r*.36],[r*1.1,h0+r*.48],[r*1.2,h0+r*.58],[r*1.02,h0+r*.7],[r,h0+(h1-h0)*.34],[t,h1-c-.04],[t*1.08,h1-c]],N,{F,s,ur:r});box(F,s-r*1.42,s+r*1.42,h0-pl,h0,d-r*1.42,d+r*1.42,'flrt')});const C=B.c,bk=B.bake;B.bake=false;B.c=C.map(v=>v*.7);B.lathe(q[0],q[1],[[t*1.0,h1-c],[t*1.05,h1-c*.5],[t*1.5,h1-c*.13]],8,{F,s,ur:r});B.c=C.map(v=>v*.9);for(let k=0;k<2;k++)for(let i=0;i<8;i++){const a=(i+k*.5)*PI/4,y0=h1-c*(k?.68:.98),y1=h1-c*(k?.3:.6),w=t*.36,X=Math.cos(a),Y=Math.sin(a),P=(r0,u,y)=>[q[0]+X*r0-Y*u,q[1]+Y*r0+X*u,y],v=(p,o)=>B.v(p[0],p[1],p[2],X,Y,.15,p[0],p[2],0,0,o),b=[v(P(t*1.08,-w,y0),.7),v(P(t*1.08,w,y0),.7),v(P(t*1.3,w*.8,y1),1),v(P(t*1.3,-w*.8,y1),1),v(P(t*1.62,w*.5,y1+.02),.9),v(P(t*1.62,-w*.5,y1+.02),.9)];B.tri(b[0],b[1],b[2]);B.tri(b[0],b[2],b[3]);B.tri(b[3],b[2],b[4]);B.tri(b[3],b[4],b[5])}B.c=C;B.bake=bk;box(F,s-t*1.72,s+t*1.72,h1-c*.12,h1,d-t*1.72,d+t*1.72,'flrb')}else corinthian(B,F,s,d,r,h0,h1,{plain:1,cap,pl:.2})},
    pil=(F,c,w,x,h0=CB,h1=CT)=>{pst(.97);if(low)bake(true,()=>LK.pilLow(F,c,w,h0,h1,x));else{const b=B.bake;B.bake=true;corPilaster(B,F,c,w,h0,h1,x);B.bake=b}};
  // a stone window panel with a round-headed light, hood on consoles; leaded glass
  const LEADG=[44,46,50];
  const winP=(F,c,p,o={})=>{const d=.09,w=1.3,y0=34.5,y1=39.02;const pst=(k=1)=>set(MAT.ASHLAR,TAN.map(v=>v*k*1.02));pst(1);box(F,c-w,p.a,y0,y1,0,d,'flrt');box(F,p.z,c+w,y0,y1,0,d,'flrt');wall(F,p.a,p.z,p.y1-p.r,y1,[p],d);jamb(F,p,d,-.34,{sill:0});
    if(!low){K.arc(F,c,p.y1-p.r,[[p.z-c,d],[p.z-c+.02,d+.035],[p.z-c+.07,d+.035],[p.z-c+.09,d]],14);for(const e of[-1,1]){box(F,c+e*1.06-.03,c+e*1.06+.03,y0,38.35,d,d+.03,'flr');K.fine(F,c,()=>{pst(.95);mld(F,c+e*1.19-.1,c+e*1.19+.1,[[d,37.86],[d+.07,37.9],[d+.05,38.02],[d+.06,38.5],[d+.16,38.8],[d+.18,38.94],[d,38.94]]);lump(B,F,c+e*1.19,37.95,.08,.07,.05,d+.05)})}mld(F,c-1.02,c+1.02,[[d,38.42],[d+.03,38.44],[d+.03,38.52],[d,38.54]])}
    pst();mld(F,c-1.5,c+1.5,[[d,38.94],[d+.1,38.97],[d+.14,39.02],[d+.24,39.06],[d+.26,39.14],[d+.02,39.2],[d-.1,39.2]],{m0:0,m1:0});
    glassL(F,p,-.3,o.v??1)};
  const glassL=(F,p,d,v)=>{pane(F,p,d,10,LEADG,{fw:(p.z-p.a)*.62,fh:(p.y1-p.y0)*.75});if(!v||low)return;const c=(p.a+p.z)/2,h=p.y0+1.75;K.fine(F,c,()=>{set(MAT.PLAIN,[48,53,55]);box(F,c-.27,c+.27,h-.31,h+.31,d,d+.02,'flrtb');set(MAT.PLAIN,[14,15,17]);B.panel(F,c-.24,c+.24,h-.28,h+.28,d+.024);set(MAT.PLAIN,[96,106,108]);B.q(F,[c-.24,h-.02,d+.03],[c+.24,h-.02,d+.03],[c+.24,h+.06,d+.16],[c-.24,h+.06,d+.16],[0,.5,.8]);box(F,c-.25,c+.25,h-.03,h+.0,d+.02,d+.05,'fb')})};
  const lowW=(F,p)=>{pst(.96);const c=(p.a+p.z)/2,w=(p.z-p.a)/2;jamb(F,p,0,-.3);glassL(F,p,-.27);const q=op(c,2*w+.4,p.y0,p.y1+.2,p.r+.03,{seg:1,n:p.n});K.slab(F,hoopPts(q,p),0,.05);box(F,c-w-.28,c+w+.28,p.y0-.16,p.y0,-.02,.12,'flrtb')};
  const hoopPts=(q,p)=>{const n=low?4:8,o=[[q.a,q.y0],[q.a,K.crv(q,q.a)]],I=[];for(let i=1;i<=n;i++){const x=q.a+(q.z-q.a)*i/n;o.push([x,K.crv(q,x)])}o.push([q.z,q.y0],[p.z,q.y0]);for(let i=0;i<=n;i++){const x=p.z-(p.z-p.a)*i/n;I.push([x,K.crv(p,x)])}return[...o,...I,[p.a,q.y0]].reverse()};
  // ============================================ walls
  const WU=[-7.55,-3.19,1.18,5.55,9.91];
  for(const e of[1,-1]){const X=(a,b,y0,y1,o)=>{const[p,q]=mir(a,b,e);return fr(p,q,y0,y1,o)},S=(F,s)=>e>0?s:F.L-s;
    // long side
    {const F=X([-9.7,WS],SWa,GB,ET),O=WU.flatMap(u=>{const s=S(F,u+9.7);return[op(s,1.36,34.5,38.27,.68),op(s,1.0,30.3,31.85,.2,{seg:1})]});
      sel(-5,e>0?WS:m(WS));rend();bake(true,()=>{wall(F,0,F.L/2,GB,ET,O);sel(6,e>0?WS:m(WS));wall(F,F.L/2,F.L,GB,ET,O)});
      WU.forEach((u,i)=>{K.at(F,S(F,u+9.7));winP(F,S(F,u+9.7),O[i*2]);lowW(F,O[i*2+1])});
      pst(.95);K.at(F,F.L/2);mld(F,0,F.L,[[0,34.12],[.05,34.15],[.05,34.44],[.1,34.47],[.1,34.53],[0,34.55]],{tol:.03});bake(true,()=>mld(F,0,F.L,[[.1,GB],[.1,28.5],[0,28.58]]));
      // rainwater pipes in the corners
      for(const u of[-9.35,11.85]){const s=S(F,u+9.7);sel(u,e>0?WS:m(WS),low?'hero':'hi');set(MAT.PLAIN,IRON);box(F,s-.055,s+.055,28.2,37.9,.03,.14,'flr');if(!low)for(let y=29.5;y<37;y+=1.9)box(F,s-.1,s+.1,y,y+.1,.0,.16,'flrtb');if(u<0){box(F,s-.16,s+.16,37.9,38.0,.0,.26,'flrtb');box(F,s-.13,s+.13,37.62,37.9,.0,.22,'flrb')}}}
    // ---- the north wing: two columns before a shallow recess
    const wv=e>0?RV:m(RV);
    {const F=X([UW,RV],[-9.7,RV],GB,ET),c=F.L/2,o=op(c,1.3,30.43,32.41,.24,{seg:1});sel(-12.5,wv);rend();bake(true,()=>wall(F,0,F.L,GB,38.7,[o]));jamb(F,o,0,-.16);set(MAT.PLAIN,[186,172,150]);K.back(F,o,-.15,.9);
      pst(.95);K.slab(F,hoopPts(op(c,1.74,30.43,32.62,.28,{seg:1}),o),0,.06);box(F,c-.98,c+.98,30.2,30.43,-.02,.16,'flrtb');if(!low)for(const g of[-1,1])box(F,c+g*.75-.09,c+g*.75+.09,30.0,30.2,0,.1,'flrb');
      mld(F,.95,F.L-.95,[[0,34.83],[.05,34.86],[.05,35.15],[.09,35.18],[.09,35.25],[0,35.27]],{tol:.03});
      // blind panel above the string
      rend(.97);const pa=c-.92,pz=c+.92;if(!low)for(const[s0,s1,y0,y1]of[[pa,pa+.05,35.3,38.0],[pz-.05,pz,35.3,38.0],[pa,pz,37.95,38.0]])box(F,s0,s1,y0,y1,0,.035,'flrtb');
      for(const g of[0,1])pil(F,g?F.L-.475:.475,.95,.1);
      // the ends of the wing wall: antae on the north and south faces
      const N=X([UW,-9.0],[UW,RV],GB,ET);void N;
      const So=X([-9.7,RV],[-9.7,WS],GB,ET);sel(-9.7,wv);rend();bake(true,()=>wall(So,0,So.L,GB,ET));pil(So,S(So,.475),.95,.1);pst(.95);mld(So,e>0?.95:0,e>0?So.L:So.L-.95,[[0,34.12],[.05,34.15],[.05,34.44],[.1,34.47],[.1,34.53],[0,34.55]],{tol:.03});
      const C=X([UW-.3,WV+.47],[-9.57,WV+.47],0,0);for(const u of[-14.85,-10.04]){sel(u,e>0?-14.6:m(-14.6));column(C,S(C,u-UW+.3),0,.52,CB,CT,1.14);ctx.colliders.push([...P(u,e>0?-14.6:m(-14.6)),.6])}
      // floor of the wing, a stone step above the ground
      sel(-12.5,wv);set(MAT.ASHLAR,STONE);bake(true,()=>{const a=mir([UW-.35,-15.35],[-9.3,-15.35],e).map(p=>P(...p)),f=[[-15.55,RV],[-15.55,-15.35],[-9.3,-15.35],[-9.3,RV]].map(([u,v])=>P(u,e>0?v:m(v)));if(e<0)f.reverse();poly(f,CB-.0);void a;K.run(e>0?f:f,[[0,GB],[0,CB]])})}
    // ---- the diagonal wing at the south-west (and its fellow): window and door on the near face, paired pilasters and niches outside
    {const F=X(SWa,SWb,GB,ET),c=S(F,2.3),w=op(c,1.76,34.5,38.2,.88),d=op(S(F,2.3),1.5,28.2,31.75);sel(13.6,e>0?-12:m(-12));rend();bake(true,()=>wall(F,0,F.L,GB,ET,[w,d]));winP(F,c,w,{v:0});
      pst(.95);jamb(F,d,0,-.25);const k=(d.a+d.z)/2;for(const[a,b]of[[d.a-.24,d.a],[d.z,d.z+.24]])box(F,a,b,28.2,31.75,-.02,.07,'flr');box(F,d.a-.24,d.z+.24,31.75,32.02,-.02,.07,'flrb');mld(F,k-1.4,k+1.4,[[0,32.24],[.1,32.27],[.26,32.36],[.28,32.46],[0,32.54]],{m0:0,m1:0});bluedoor(F,d,-.22);pst(.95);
      mld(F,S(F,e>0?0:4.0),S(F,e>0?4.0:0),[[0,34.12],[.05,34.15],[.05,34.44],[.1,34.47],[.1,34.53],[0,34.55]],{tol:.03});pil(F,S(F,F.L-.55),1.1,.12);
      const G=X(SWb,SWc,GB,ET),n=[3.3,G.L-3.3].map(s=>op(S(G,s),.95,34.9,37.2,.47));sel(18.8,e>0?-11.3:m(-11.3));rend();bake(true,()=>wall(G,0,G.L,GB,ET,n));
      for(const o of n){const cc=(o.a+o.z)/2,N=low?4:8,h=o.y1-o.r;rend(.94);for(let i=0;i<N;i++){const t=PI*i/N,u=PI*(i+1)/N,q=(g,y)=>[cc-Math.cos(g)*.475,y,-Math.sin(g)*.42],mn=(t+u)/2;B.q(G,q(t,o.y0),q(u,o.y0),q(u,h),q(t,h),[Math.cos(mn),0,Math.sin(mn)],'s',[.8,.8,.8,.8]);for(let j=0;j<(low?2:4);j++){const M=low?2:4,f=(g,b)=>[cc-Math.cos(g)*.475*Math.cos(b),h+.47*Math.sin(b),-Math.sin(g)*.42*Math.cos(b)],b0=PI/2*j/M,b1=PI/2*(j+1)/M;B.q(G,f(t,b0),f(u,b0),f(u,b1),f(t,b1),[Math.cos(mn),-.4,Math.sin(mn)],'s',[.7,.7,.6,.6])}}pst();box(G,o.a-.08,o.z+.08,o.y0-.12,o.y0,-.42,.06,'ft')}
      for(const[s,w,x]of[[.72,1.44,.12],[1.86,.84,.04],[G.L-1.86,.84,.04],[G.L-.72,1.44,.12]])pil(G,S(G,s),w,x);
      const H=X(SWc,SWd,GB,ET);sel(21,e>0?-6.5:m(-6.5));rend();bake(true,()=>wall(H,0,H.L,GB,ET));pil(H,S(H,.55),1.1,.12);
      // a low bowed room against the outer face, as the survey outline shows it
      if(e>0){const A=[[16.34,-13.55],[18.04,-14.16],[19.54,-13.66],[20.74,-12.68],[21.61,-10.97],[21.75,-9.15]];sel(19.5,-12.5);rend();bake(true,()=>{for(let i=0;i<A.length-1;i++){const f=fr(A[i],A[i+1],GB,31.4);B.panel(f,0,f.L,GB,31.2,0);if(i>0&&i<4){const o=op(f.L/2,.8,28.9,30.6);set(MAT.PLAIN,[60,62,66]);pst();box(f,o.a-.14,o.z+.14,28.75,30.75,0,.05,'flrtb');pane(f,o,.055,10,[226,224,214]);rend()}}});pst();const r=A.map(p=>P(...p));K.run(r,[[0,31.0],[.08,31.05],[.12,31.16],[.2,31.22],[.2,31.3],[0,31.36]],{tol:.05});set(MAT.LEAD,LEAD);poly([...r,P(20.5,-10.0),P(17.2,-12.5)],31.33)}}
  }
  function bluedoor(F,p,d){set(MAT.PLAIN,BLUE);B.panel(F,p.a,p.z,p.y0,p.y1,d);if(low)return;const c=(p.a+p.z)/2,w=(p.z-p.a)/2,H=p.y1-p.y0;K.fine(F,c,()=>{for(const g of[-1,1])for(const[a,b]of[[.06,.3],[.36,.62],[.67,.94]]){set(MAT.PLAIN,BLUE.map(v=>v*.82));const s=c+g*w*.5,k=w*.34;box(F,s-k,s+k,p.y0+H*a,p.y0+H*b,d,d+.03,'flrtb');set(MAT.PLAIN,BLUE.map(v=>v*1.12));box(F,s-k+.06,s+k-.06,p.y0+H*a+.06,p.y0+H*b-.06,d+.03,d+.045,'flrtb')}set(MAT.PLAIN,[18,24,50]);box(F,c-.012,c+.012,p.y0,p.y1,d,d+.02,'f');set(MAT.PLAIN,[190,160,80]);for(const g of[-1,1])lump(B,F,c+g*.12,p.y0+1.02,.04,.04,.05,d+.03)})}
  // ---- chancel apse
  {const A=[SWd,...APSE,[SWd[0],m(SWd[1])]];for(let i=0;i<A.length-1;i++){const F=fr(A[i],A[i+1],GB,ET);sel(A[i][0],A[i][1]);rend();const o=i>0&&i<A.length-2&&i%2?[op(F.L/2,1.0,33.6,37.4,.5)]:[];bake(true,()=>wall(F,0,F.L,GB,ET,o));for(const p of o){pst(.95);jamb(F,p,0,-.3);glassL(F,p,-.28);K.arc(F,F.L/2,p.y1-p.r,[[.5,.0],[.5,.06],[.68,.06],[.68,0]],12);for(const[a,b]of[[p.a-.18,p.a],[p.z,p.z+.18]])box(F,a,b,p.y0,p.y1-p.r,0,.06,'flr');box(F,p.a-.24,p.z+.24,p.y0-.18,p.y0,0,.12,'flrtb')}}
    sel(23,0);pst(.95);K.run(A.map(p=>P(...p)),[[0,32.9],[.06,32.94],[.06,33.2],[0,33.25]],{tol:.05})}
  // ============================================ the front wall behind the portico
  {const v1=m(RV),F=fr([UW,v1],[UW,RV],GB,ET),s=v=>v1-v,D=[op(s(V0+7.14),1.9,FL,31.78),op(s(V0),1.96,FL,32.1),op(s(V0-7.14),1.9,FL,31.78)],W=[op(s(V0+7.14),1.34,34.52,37.85,.67),op(s(V0-7.14),1.34,34.52,37.85,.67)];
    sel(-15,0);rend();bake(true,()=>{sel(-15,7);wall(F,0,F.L/2,GB,ET,[...D,...W]);sel(-15,-7);wall(F,F.L/2,F.L,GB,ET,[...D,...W])});
    for(const p of W){const c=(p.a+p.z)/2;K.at(F,c);set(MAT.ASHLAR,TAN);jamb(F,p,0,-.34);glassL(F,p,-.3);K.arc(F,c,p.y1-p.r,[[.67,0],[.67,.05],[.8,.05],[.82,.09],[.95,.1],[.97,0]],14);for(const g of[-1,1])for(const[a,b,x]of low?[[.67,.97,.08]]:[[.67,.81,.05],[.81,.97,.1]])box(F,Math.min(c+g*a,c+g*b),Math.max(c+g*a,c+g*b),p.y0,p.y1-p.r,0,x,'flr')}
    pst(.95);sel(-15,0);mld(F,1.1,F.L-1.1,[[0,34.14],[.05,34.17],[.05,34.42],[.1,34.45],[.1,34.52],[0,34.54]],{tol:.03});bake(true,()=>mld(F,1.1,F.L-1.1,[[.1,GB],[.1,FL+.42],[0,FL+.5]]));
    D.forEach((p,i)=>{const c=(p.a+p.z)/2,w=(p.z-p.a)/2,y=p.y1,t=i===1?[y+.3,y+.68]:[32.02,32.34],hw=i===1?1.5:1.25;K.at(F,c);set(MAT.ASHLAR,TAN);jamb(F,p,0,-.5);for(const[a,b,x]of low?[[0,.24,.09]]:[[0,.1,.05],[.1,.24,.1]]){box(F,p.a-b,p.a-a,FL,y+b,-.02,x,'flr');box(F,p.z+a,p.z+b,FL,y+b,-.02,x,'flr');box(F,p.a-a,p.z+a,y+a,y+b,-.02,x,'fb')}
      const q=t[1];set(MAT.ASHLAR,TAN);mld(F,c-hw,c+hw,[[0,q-.08],[.12,q-.05],[.16,q+.02],[.34,q+.1],[.36,q+.22],[.38,q+.3],[0,q+.38]],{m0:0,m1:0});bluedoor(F,p,-.46);
      K.fine(F,c,()=>{set(MAT.ASHLAR,TAN);for(const g of[-1,1]){const k=c+g*(w+.36);if(i===1){mld(F,k-.11,k+.11,[[0,31.3],[.1,31.34],[.12,31.5],[.08,31.8],[.16,32.3],[.28,q-.16],[.28,q-.08],[0,q-.08]]);lump(B,F,k,31.42,.09,.1,.1,.06)}}
        if(i===1){// the inscribed tablet over the great door, with side scrolls
          const a=q+.38,b=34.1;box(F,c-1.0,c+1.0,a,b,0,.08,'flrt');mld(F,c-1.06,c+1.06,[[.08,b-.1],[.16,b-.05],[.16,b],[0,b+.03]],{m0:0,m1:0});for(const g of[-1,1]){K.slab(F,[[1,0],[1.34,0],[1.3,.2],[1.12,.45],[1.08,.85],[1,.9]].map(([x,y])=>[c+g*x,a+y]),0,.07);K.ring(F,c+g*1.2,a+.14,.05,.12,.07,.1,12)}
          set(MAT.PLAIN,[150,140,120]);for(let j=0;j<5;j++)box(F,c-.72+.05*(j%2),c+.72-.05*(j%2),b-.28-.13*j,b-.23-.13*j,.08,.084,'f');
          // lantern before the door and the gilt cross above
          set(MAT.PLAIN,[176,150,84]);box(F,c-.3,c-.27,32.0,32.5,.5,.9,'flrtb');lantern(...pv(F,c-.28,.9),31.35,.17,.45);set(MAT.PLAIN,GOLD);box(F,c-.05,c+.05,35.1,36.3,.02,.08,'flrtb');box(F,c-.36,c+.36,35.78,35.88,.02,.08,'flrtb');lump(B,F,c,35.6,.07,.32,.06,.1)}})});
    // moulded panels above the string, and the parish notice boards
    if(!low)for(const[a,b]of[[5.95,1.5],[-1.05,-5.5]]){rend(.96);const x=s(a),z=s(b);for(const[p,q,g,h]of[[x,z,35.84,35.9],[x,z,37.6,37.66],[x,x+.06,35.84,37.66],[z-.06,z,35.84,37.66]])box(F,p,q,g,h,0,.035,'flrtb')}
    for(const e of[1,-1]){const c=s(V0+e*3.15);K.at(F,c);set(MAT.PLAIN,BLUE);K.slab(F,[[c-.48,29.15],[c+.48,29.15],[c+.48,30.3],[c+.56,30.3],[c,30.72],[c-.56,30.3],[c-.48,30.3]],0,.16);set(MAT.PLAIN,[226,226,220]);for(const g of[-1,1])box(F,c+g*.21-.17,c+g*.21+.17,29.32,30.1,.16,.2,'flrt');const k=s(V0+e*1.95);set(MAT.PLAIN,[30,28,26]);box(F,k-.5,k+.5,29.25,30.72,0,.06,'flrtb');set(MAT.PLAIN,[222,224,212]);box(F,k-.43,k+.43,29.33,30.64,.06,.09,'flrt')}
    // responds opposite the two inner columns, and antae at the wings' corners
    for(const v of[CV[0],CV[5]])pil(F,s(v),1.05,.3);for(const c of[.475,F.L-.475])pil(F,c,.95,.1)}
  function pv(F,s,d){const p=F.at(s,d);return[p[0],p[1]]}
  function lantern(x,y,h,r,H){set(MAT.PLAIN,[120,112,84],0);B.lathe(x,y,[[0,h-.1],[r*.5,h-.02],[r*.6,h]],6);set(MAT.PLAIN,[238,226,190],0);B.emis=60;B.lathe(x,y,[[r*.62,h],[r,h+H*.66]],6);B.emis=0;set(MAT.PLAIN,IRON);B.lathe(x,y,[[r*1.15,h+H*.66],[r*1.1,h+H*.72],[r*.45,h+H*.95],[r*.5,h+H],[r*.12,h+H*1.08],[0,h+H*1.3]],6);if(!low)for(let i=0;i<6;i++){const a=i*PI/3,c=Math.cos(a),s=Math.sin(a),F=new Frame([[x+c*r*.62+s*.01,y+s*r*.62-c*.01],[x+c*r*.62-s*.01,y+s*r*.62+c*.01]]);F.R=null;B.q(F,[0,h,.01],[.02,h,.01],[.02,h+H*.66,r*.38+.01],[0,h+H*.66,r*.38+.01],[0,0,1])}ctx.glow.push([x,y,h+H*.35,.8])}
  // ============================================ portico
  {const F=fr([UF,m(-9.27)],[UF,-9.27],0,0),s=v=>m(-9.27)-v;for(const v of CV){sel(UF,v);column(F,s(v),0,.59,FL+.2,CT,1.16);ctx.colliders.push([...P(UF,v),.68])}for(const v of[CV[0],CV[5]]){sel(UR,v);column(F,s(v),UF-UR,.59,FL+.2,CT,1.16);ctx.colliders.push([...P(UR,v),.68])}}
  // architrave and frieze over portico and wings, then the cornice round the whole church
  const pts=RING.map(p=>P(...p)),n=RING.length,AR=[[0,CT],[0,38.36],[.035,38.37],[.035,38.62],[.07,38.64],[.14,38.73],[.14,38.79],[.01,FR],[.01,ET]],iW=RING.length-2;
  const ringF=pts.map((p,i)=>{const q=pts[(i+1)%n],a=RING[i],b=RING[(i+1)%n];return K.fr(p,q,CT,PT,{res:.8})});
  const sec=(list,prf,o={})=>{for(const g of list)K.run(g.map(([u,v])=>P(u,v)),prf,o)};
  const southE=HALF.slice(0,4).map(([u,v])=>[u,m(v)]).reverse(),front=[...southE,[-22.64,m(-9.27)],[-22.64,-9.27],...HALF.slice(0,4)];
  B.bake=true;for(let i=0;i<front.length-1;i++){const a=front[i],b=front[i+1];sel((a[0]+b[0])/2,(a[1]+b[1])/2);rend();const cross=(j)=>{if(j<=0||j>=front.length-1)return K.E||1e-9;const p=front[j-1],q=front[j],r=front[j+1],d=[q[0]-p[0],q[1]-p[1]],g=[r[0]-q[0],r[1]-q[1]];return Math.tan(Math.atan2(d[0]*g[1]-d[1]*g[0],d[0]*g[0]+d[1]*g[1])/2)||1e-9},f=ringF.find(f=>{const p=P(...a);return Math.hypot(f.p[0][0]-p[0],f.p[0][1]-p[1])<.01})||fr(a,b,CT,PT,{res:.8});pst(.98);mld(f,0,f.L,AR.slice(0,8),{m0:cross(i),m1:cross(i+1),tol:.05});rend();mld(f,0,f.L,AR.slice(7),{m0:cross(i),m1:cross(i+1)})}
  // the same on the outer faces of the diagonal wings, returned a little way round each corner
  for(const e of[1,-1]){const t=(a,b,d)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[a[0]+(b[0]-a[0])*d/l,a[1]+(b[1]-a[1])*d/l]},o=.13,q=[t(SWb,SWa,1.15),SWb,SWc,t(SWc,SWd,1.15)],w=q.map((p,i)=>{const nx=[.797,-.605],nn=[-.814,-.581],no=[.605,-.797],ns=[.814,.581];void nx;const A=i===0?[nn]:i===1?[nn,no]:i===2?[no,ns]:[ns];return[p[0]+A.reduce((s,k)=>s+k[0]*o,0),p[1]+A.reduce((s,k)=>s+k[1]*o,0)]});const r=e>0?w:w.map(([u,v])=>[u,m(v)]).reverse();sel(18.5,e>0?-11:m(-11));pst(.98);K.run(r.map(p=>P(...p)),AR.slice(0,8),{m0:0,m1:0,tol:.05});rend();K.run(r.map(p=>P(...p)),AR.slice(7),{m0:0,m1:0})}
  const COR=[[0,ET],[.04,39.73],[.1,39.8],[.18,39.85],[.19,39.88],[.19,40.03],[.66,40.04],[.67,40.22],[.7,40.24],[.8,40.38],[.84,40.44],[.84,40.5],[.1,40.66],[0,40.68]];
  const mitre=i=>{const p=RING[(i-1+n)%n],q=RING[i%n],r=RING[(i+1)%n],d=[q[0]-p[0],q[1]-p[1]],g=[r[0]-q[0],r[1]-q[1]];return Math.tan(Math.atan2(d[0]*g[1]-d[1]*g[0],d[0]*g[0]+d[1]*g[1])/2)||1e-9};
  for(let i=0;i<n;i++){const F=ringF[i],c=[(RING[i][0]+RING[(i+1)%n][0])/2,(RING[i][1]+RING[(i+1)%n][1])/2];sel(...c);pst();mld(F,0,F.L,COR,{m0:mitre(i),m1:mitre(i+1),tol:.07})}
  B.bake=false;
  if(!low)for(let i=0;i<n;i++){const F=ringF[i];if(F.L<1)continue;const k=Math.max(1,Math.round(F.L/.76)),q=F.L/k,m0=mitre(i),m1=mitre(i+1);for(let j=m0>0?0:1;j<=(m1>0?k:k-1);j++){const s=Math.min(F.L-.12,Math.max(.12,j*q));K.at(F,s,'hi');pst(.97);B.box(F,s-.16,s+.16,39.88,40.03,.18,.6,'flrb',.8);B.box(F,s-.19,s+.19,39.99,40.035,.18,.63,'flr',.8)}K.at(F,F.L/2,'hi');pst(.95);K.teeth(F,.05,F.L-.05,39.76,39.84,.06,.125,.16,.5)}
  // ceilings: the portico's in three rows of sunk panels, the wings' plain
  {const inner=[[-21.68,-8.31],[UW,-8.31],[UW,m(-8.31)],[-21.68,m(-8.31)]],outer=[[-22.64,-9.27],[UW,-9.27],[UW,m(-9.27)],[-22.64,m(-9.27)]];sel(-18,0);B.bake=true;pst(.94);
    for(const[a,b]of[[[-22.64,-9.27],[-22.64,m(-9.27)]]])void a,void b;
    for(const[u0,v0,u1,v1]of[[-22.64,-9.27,-21.7,m(-9.27)],[-21.7,-9.27,UW,-8.35],[-21.7,m(-8.35),UW,m(-9.27)]])poly([[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(p=>P(...p)),CT,-1);
    for(const[a,b]of[[[-21.7,-8.35],[-21.7,m(-8.35)]],[[UW,-8.35],[-21.7,-8.35]],[[-21.7,m(-8.35)],[UW,m(-8.35)]]]){const f=fr(a,b,0,0);B.panel(f,0,f.L,CT,38.85,0)}
    rend(.97);poly([[-21.7,-8.35],[UW,-8.35],[UW,m(-8.35)],[-21.7,m(-8.35)]].map(p=>P(...p)),38.85,-1);void inner;void outer;B.bake=false;
    if(!low){sel(-18,0,'hi');pst(.96);const X=(u0,v0,u1,v1)=>{const f=fr([u1,v0],[u1,v1]);B.box(f,0,f.L,38.6,38.85,-(u1-u0),0,'flrb',1);B.q(f,[0,38.6,-(u1-u0)],[f.L,38.6,-(u1-u0)],[f.L,38.85,-(u1-u0)],[0,38.85,-(u1-u0)],[0,0,-1],'f',[.9,.9,.75,.75])};for(const u of[-19.8,-17.6])X(u-.16,-8.35,u+.16,m(-8.35));for(let i=1;i<6;i++){const v=V0+(i-3)*2.86;X(-21.7,v-.16,-19.96,v+.16);X(-19.64,v-.16,-17.76,v+.16);X(-17.44,v-.16,UW,v+.16)}}
    for(const e of[1,-1]){const q=(u,v)=>P(u,e>0?v:m(v)),f=e>0?[[-15.3,WV],[-9.57,WV],[-9.57,RV],[-15.3,RV]]:[[-15.3,RV],[-9.57,RV],[-9.57,WV],[-15.3,WV]];sel(-12.5,e>0?-14:m(-14));rend(.95);bake(true,()=>poly(f.map(p=>q(...p)),CT,-1))}}
  // ============================================ pediment and the roofs
  {const F=ringF[n-1],L=F.L,c=L/2,ov=.84,y0=40.62,t=Math.tan(13.5*RAD),ya=y0+(c+ov)*t;B.bake=true;sel(-22.6,0);rend();
    K.slab(F,[[.3,40.6],[L-.3,40.6],[c,40.6+(c-.3)*t]],-.4,.0,{edge:false});
    // raking cornice: the profile swept up each slope
    const RK=[[0,-.52],[.18,-.42],[.19,-.3],[.66,-.29],[.67,-.1],[.8,.04],[.84,.1],[.84,.16],[-.6,.24]],ck=Math.cos(13.5*RAD);pst();
    const Rp=low?[[0,-.52],[.19,-.3],[.66,-.29],[.84,.1],[.84,.16],[-.6,.24]]:RK;for(const g of[-1,1])for(let i=0;i<Rp.length-1;i++){const[d0,h0]=Rp[i],[d1,h1]=Rp[i+1],q=(d,h,end)=>end?[c,ya+h/ck-.02,d]:[c+g*(c+ov),y0+h/ck-.02,d],l=Math.hypot(d1-d0,h1-h0),nd=(h1-h0)/l,nh=-(d1-d0)/l;B.q(F,q(d0,h0,0),q(d0,h0,1),q(d1,h1,1),q(d1,h1,0),[g*Math.sin(13.5*RAD)*nh*1,nh*ck,nd],Math.abs(nh)>.7?'t':'s')}
    B.bake=false;
    if(!low)for(const g of[-1,1]){const k=12;for(let i=1;i<k;i++){const s=c+g*(c)*i/k,y=y0+(c+ov-Math.abs(s-c))*t;K.at(F,s,'hi');pst(.97);B.box(F,s-.16,s+.16,y-.46,y-.3,.15,.6,'flrb',.8)}}
    // portico roof: two slate slopes back to the clock storey
    B.bake=true;set(MAT.SLATE,SLATE);sel(-19,0);const yb=y0+.14;for(const g of[-1,1]){const V=(u,v,h)=>{const q=P(u,v),w=[0,g*Math.sin(13.5*RAD)],nn=[-w[1]*SA,w[1]*CA];return B.v(q[0],q[1],h,nn[0],nn[1],ck,u,Math.abs(v)/ck,1/2048,1/2048,1)},E=V0+g*(c+.5),h=yb+(ov-.5)*t,a=[V(-22.2,E,h),V(-10.3,E,h),V(-10.3,V0,ya+.1),V(-22.2,V0,ya+.1)];B.tri(a[0],a[1],a[2]);B.tri(a[0],a[2],a[3])}B.bake=false}
  {// lead gutters behind the parapet and a low slate roof
    B.bake=true;set(MAT.LEAD,LEAD);sel(4,0);poly(pts,40.66);
    const HR=[[-9.9,-8.6],[11.6,-8.6],[15.2,-12.4],[20.9,-8.1],[18.6,-4.9],[18.6,m(-4.9)],[20.9,m(-8.1)],[15.2,m(-12.4)],[11.6,m(-8.6)],[-9.9,m(-8.6)]];void HR;
    const V=(u,v,h,N)=>{const q=P(u,v);return B.v(q[0],q[1],h,N[0]*CA-N[1]*SA,N[0]*SA+N[1]*CA,N[2],u,Math.abs(v),1/2048,1/2048,1)},face=(A,N)=>{const l=Math.hypot(...N);N=N.map(v=>v/l);const I=A.map(p=>V(...p,N));for(let i=1;i<I.length-1;i++)B.tri(I[0],I[i],I[i+1])};
    set(MAT.SLATE,SLATE);const h0=40.9,h1=43.15,w=8.7;for(const g of[-1,1])face([[-10.2,V0+g*w,h0],[20.5,V0+g*w,h0],[14,V0,h1],[-10.2,V0,h1]],[0,g*(h1-h0),w]);face([[20.5,V0-w,h0],[20.5,V0+w,h0],[14,V0,h1]],[h1-h0,0,6.5]);
    // diagonal wings: their own hipped slates
    for(const g of[1,-1]){const k=v=>g>0?v:m(v),a=[15.1,k(-12.9)],b=[21.3,k(-8.2)],c=[17.9,k(-3.5)],d=[11.7,k(-8.2)],r0=[15.6,k(-9.5)],r1=[17.4,k(-7.2)];void d;face([[...a,h0],[...b,h0],[...r1,42.6],[...r0,42.6]],[.605*1.7,-g*.797*1.7,2.6]);face([[...a,h0],[...r0,42.6],[11.6,k(-8.3),h0]],[-.8*1.7,-g*.58*1.7,2.6]);face([[...b,h0],[...c,h0],[...r1,42.6]],[.8*1.7,g*.58*1.7,2.6])}
    B.bake=false}
  // ============================================ parapet of turned balusters along wings and sides
  {const HP=(F,a,z,dies,o={})=>{const d=.02,t=.34;pst();B.bake=true;mld(F,a,z,[[d+.06,40.6],[d+.06,41.3],[d,PB],[d-t,PB]],{m0:o.m0,m1:o.m1});mld(F,a,z,[[d-t,42.35],[d+.03,42.35],[d+.07,42.4],[d+.07,42.55],[d+.03,PT],[d-t-.03,PT],[d-t-.03,42.35]],{m0:o.m0,m1:o.m1,tol:.05});let x=a;for(const[c,w]of[...dies,[z+9,9]]){const l=Math.max(a,c-w),r=Math.min(z,c+w);if(l>x+.2)bal(F,x+.02,l-.02,d-t/2);if(r>l){B.bake=true;pst();box(F,l,r,PB,PT+.02,d-t-.02,d+.045,'flrt');B.q(F,[l,PB,d-t-.02],[r,PB,d-t-.02],[r,PT,d-t-.02],[l,PT,d-t-.02],[0,0,-1])}x=Math.max(x,r)}B.bake=false},
    bal=(F,a,z,d)=>{B.bake=false;const nb=Math.max(1,Math.round((z-a)/(low?.72:.385))),q=(z-a)/nb;for(let i=0;i<nb;i++){const s=a+(i+.5)*q,p=F.at(s,d);pst(.97);K.at(F,s);const H=42.35-PB,r=.125;B.lathe(p[0],p[1],low?[[r*.8,PB],[r,PB+H*.35],[r*.45,PB+H*.8],[r*.8,PB+H]]:[[r*.85,PB],[r*.85,PB+H*.08],[r*.55,PB+H*.13],[r,PB+H*.32],[r*.9,PB+H*.44],[r*.42,PB+H*.72],[r*.42,PB+H*.8],[r*.75,PB+H*.86],[r*.8,PB+H]],low?4:6)}};
    const seg=(i,dies)=>{const F=ringF[i];K.at(F,F.L/2);HP(F,0,F.L,dies,{m0:mitre(i),m1:mitre(i+1)})};
    // ring indices: 1 north of the west wing, 2 its west face, 3 its south face, 4 the side, 5 the near face of the diagonal wing; mirrored on the east
    for(const e of[1,-1]){const I=j=>e>0?j:n-2-j,D=(j,d)=>{const L=ringF[I(j)].L;return(e>0?d:d.map(([c,w])=>[L-c,w])).sort((a,b)=>a[0]-b[0])};const L1=ringF[I(1)].L,L2=ringF[I(2)].L,L3=ringF[I(3)].L,L4=ringF[I(4)].L,L5=ringF[I(5)].L;
      seg(I(1),D(1,[[.3,.6],[L1-.45,.45]]));seg(I(2),D(2,[[.45,.45],[L2-.45,.45]]));seg(I(3),D(3,[[.45,.45],[L3*.5-.7,.42],[L3-.25,.5]]));
      seg(I(4),D(4,[[.2,.5],...[-5.37,-1.0,3.36,7.73].map(u=>[u+9.57,.42]),[L4-.2,.5]]));seg(I(5),D(5,[[.2,.6],[L5-.55,.75]]));
      // the parapet stops with a die turned round the corner
      const F=ringF[I(6)],s=e>0?[0,1.0]:[F.L-1,F.L];K.at(F,s[0]);pst();bake(true,()=>box(F,s[0],s[1],40.6,PT+.02,-.34,.07,'flrt'));if(!low)K.fine(F,s[0],()=>{pst();mld(F,s[0],s[1],[[.07,42.35],[.12,42.4],[.12,42.55],[.07,PT]],{m0:0,m1:0})})}}
  // ============================================ steeple
  {const TC=[-13.45,.15],TH=3.02,C=P(...TC),lathe=(pr,seg,o)=>B.lathe(C[0],C[1],pr,low?Math.max(10,Math.round(seg*.5)):seg,o),Q=(r,a)=>{const c=Math.cos(a*RAD),s=Math.sin(a*RAD);return P(TC[0]+r*c,TC[1]+r*s)},tang=(r,a,w)=>{const c=Q(r,a),q=[-Math.sin(a*RAD),Math.cos(a*RAD)],T=[q[0]*CA-q[1]*SA,q[0]*SA+q[1]*CA],F=new Frame([[c[0]-T[0]*w,c[1]-T[1]*w],[c[0]+T[0]*w,c[1]+T[1]*w]]);F.R=null;return F};
    const circ=(r,nn,y0,y1,res=.6)=>{const mk=k=>{const p=[];for(let i=0;i<=k;i++)p.push(Q(r,360*i/k));return new Frame(p)},a=mk(nn);let R=null;if(y1>y0){R=B.rect(a.L,y1-y0,res);R.y0=y0;R.pts=a.p}const F=low?mk(Math.round(nn*.5)):a;F.R=R;return F};
    const sq=[[-TH,-TH],[TH,-TH],[TH,TH],[-TH,TH]].map(([a,b])=>P(TC[0]+a,TC[1]+b)),Fs=sq.map((p,i)=>K.fr(p,sq[(i+1)%4],40.6,50.6,{res:.8}));
    sel(...TC);st();B.bake=true;Fs.forEach(F=>B.panel(F,0,F.L,40.6,50.1,0));st(1.02);const CP=[[0,49.98],[.05,50.02],[.06,50.12],[.2,50.2],[.24,50.32],[.27,50.42],[.02,50.55],[-.4,50.56]];K.run(sq,CP,{closed:1,F:Fs,tol:.05});K.run(sq,[[.12,40.6],[.12,44.6],[.04,44.75],[0,44.76]],{closed:1,F:Fs});
    poly([[-TH,-TH],[TH,-TH],[TH,TH],[-TH,TH]].map(([a,b])=>P(TC[0]+a*.99,TC[1]+b*.99)),50.55);B.bake=false;
    if(!low)Fs.forEach(F=>{K.at(F,F.L/2,'hi');st(.74);for(let y=45.3;y<49.9;y+=.52)B.box(F,.02,F.L-.02,y,y+.03,0,.004,'f');let r=0;for(let y=44.78;y<49.7;y+=.52){r^=1;for(let s=r?.95:.45;s<F.L-.2;s+=1.0)B.box(F,s-.012,s+.012,y+(y<45?.02:.03),Math.min(49.98,y+.52),0,.004,'f')}});
    // clock faces: white dials in gilt rims
    Fs.forEach(F=>{const c=F.L/2,h=48.95;K.at(F,c);set(MAT.PLAIN,[60,54,46]);K.arc(F,c,h,[[1.0,0],[1.0,.16]],low?10:24,0,2*PI);set(MAT.PLAIN,GOLD);K.arc(F,c,h,[[1.0,.16],[.94,.2],[.88,.16]],low?10:24,0,2*PI);set(MAT.PLAIN,[186,206,206]);K.disc(F,c,h,.9,.15,24);set(MAT.PLAIN,[40,46,70]);const ray=(t,a,b,w,d=.157)=>{const x=Math.sin(t),y=Math.cos(t),f=(r,o)=>[c+x*r+y*o,h+y*r-x*o,d];B.q(F,f(a,-w),f(b,-w),f(b,w),f(a,w),[0,0,1])};for(let i=0;i<12;i++)ray(i*PI/6,.58,.82,low?.05:.045);set(MAT.PLAIN,GOLD);ray(1.05,-.1,.5,.035,.18);ray(3.6,-.14,.74,.025,.19)});
    // the round colonnade
    sel(...TC);st(1.0);bake(true,()=>lathe([[2.98,50.54],[2.98,50.78],[2.9,50.82],[1.8,50.84]],36));
    const CF=circ(1.98,36,50.8,56,.6),O=[90,180,270].map(a=>op(CF.L*a/360,1.42,51.3,55.15));st(.98);bake(true,()=>wall(CF,0,CF.L,50.8,56.1,[...O,op(0,1.42,51.3,55.15),op(CF.L,1.42,51.3,55.15)]));
    for(const a of[0,90,180,270]){const T=tang(1.97,a,.72);sel(TC[0]+2*Math.cos(a*RAD),TC[1]+2*Math.sin(a*RAD));set(MAT.PLAIN,[24,24,26]);B.panel(T,0,1.44,51.25,55.2,-.3);st(.85);for(const[s,g]of[[0.01,1],[1.43,-1]])B.q(T,[s,51.3,0],[s,51.3,-.3],[s,55.15,-.3],[s,55.15,0],[g,0,0],'s',[.8,.5,.5,.8]);B.q(T,[0,55.15,0],[1.44,55.15,0],[1.44,55.15,-.3],[0,55.15,-.3],[0,-1,0]);if(!low){set(MAT.PLAIN,[58,58,58]);for(let k=0;k<14;k++){const y=51.34+k*.27;B.q(T,[.02,y,-.08],[1.42,y,-.08],[1.42,y+.17,-.26],[.02,y+.17,-.26],[0,.7,.7])}}}
    for(let k=0;k<12;k++){const a=15+30*k,T=tang(2.64,a,.5),q=Q(2.64,a);sel(TC[0]+2.6*Math.cos(a*RAD),TC[1]+2.6*Math.sin(a*RAD));st(1.0);bake(true,()=>B.lathe(q[0],q[1],low?[[.33,50.84],[.3,51.1],[.27,51.3],[.225,55.35],[.3,55.9]]:[[.36,50.84],[.37,50.92],[.33,50.97],[.3,51.0],[.33,51.07],[.3,51.12],[.275,51.18],[.275,52.5],[.255,54],[.225,55.36],[.26,55.38],[.26,55.43],[.23,55.45],[.25,55.62],[.3,55.82],[.31,55.86]],low?8:14));box(T,.18,.82,55.85,56.0,-.32,.32,'flrb');
      if(!low){sel(TC[0]+2.6*Math.cos(a*RAD),TC[1]+2.6*Math.sin(a*RAD),'hi');pst(.9);for(let i=0;i<8;i++){const g=i*PI/4,nx=Math.cos(g),ny=Math.sin(g),F=new Frame([[q[0]+nx*.24+ny*.1,q[1]+ny*.24-nx*.1],[q[0]+nx*.24-ny*.1,q[1]+ny*.24+nx*.1]]);F.R=null;lump(B,F,.1,i%2?55.66:55.56,.065,.12,.07,.01)}}}
    const RF=circ(2.86,48,55.9,58.2,.6);sel(...TC);st(1.02);B.bake=true;const pro=[[-.55,56.0],[0,56.0],[0,56.2],[.03,56.21],[.03,56.38],[.07,56.44],[.01,56.47],[.01,56.74],[.06,56.78],[.12,56.86],[.38,56.9],[.4,57.02],[.47,57.12],[.47,57.2],[-.05,57.34],[-.06,57.36]];B.mould(RF,0,RF.L,low?K.thin(pro,.05):pro,{m0:1e-9,m1:1e-9});st(.96);lathe([[1.9,56.0],[2.35,56.0]],36);
    {const m2=low?16:36;st(.97);for(let i=0;i<m2;i++){const p=[0,1].map(j=>360*(i+j)/m2),q=[[1.9,p[0]],[1.9,p[1]],[2.33,p[1]],[2.33,p[0]]].map(([r,a])=>{const x=Q(r,a);return B.v(x[0],x[1],56.0,0,0,-1,x[0],x[1],1/2048,1/2048,.55)});B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}
    // sloping drum in courses, up to the maidens' ledge
    st(.94);lathe(low?[[2.84,57.34],[2.7,57.6],[2.42,59.0],[2.4,59.06],[1.7,59.1]]:[[2.84,57.34],[2.82,57.5],[2.7,57.58],[2.6,58.1],[2.57,58.12],[2.5,58.55],[2.47,58.57],[2.41,58.98],[2.43,59.02],[2.41,59.08],[1.7,59.1]],36);B.bake=false;
    // the lantern behind them: eight small round-headed lights
    const LF=circ(1.82,40,59,61.5,.6),LO=[...Array(9).keys()].map(k=>op(LF.L*k/8,.56,59.35,60.6,.28));st(.96);bake(true,()=>wall(LF,0,LF.L,59.05,61.3,LO));
    for(let k=0;k<8;k++){const a=45*k,T=tang(1.81,a,.4),o=op(.4,.6,59.32,60.62,.3);sel(TC[0]+1.8*Math.cos(a*RAD),TC[1]+1.8*Math.sin(a*RAD));set(MAT.PLAIN,[22,24,40]);K.back(T,o,-.16,.8);st(.8);jamb(T,op(.4,.56,59.35,60.6,.28),.02,-.16);
      const b=a+22.5,F=tang(1.98,b,.36),q=Q(2.13,b),hd=(Math.atan2(q[0]-C[0],q[1]-C[1])/RAD+360)%360;ctx.statues.push({k:'maryangel',fig:1,x:q[0],y:q[1],h:59.12,hd,s:1.15,look:[[.80,.50,.12,.34],[.58,.34,.08,.35],0,200]});
      sel(TC[0]+2*Math.cos(b*RAD),TC[1]+2*Math.sin(b*RAD));st(1.0);box(F,.04,.68,59.1,61.1,-.3,-.16,'flr');box(F,-.02,.74,61.06,61.16,-.4,.3,'flrb');box(F,.02,.7,61.16,61.5,-.5,.24,'flr');mld(F,.0,.72,[[.24,61.46],[.27,61.48],[.36,61.58],[.38,61.66],[.3,61.72],[-.5,61.8]],{m0:0,m1:0})}
    sel(...TC);st(1.0);bake(true,()=>lathe(low?[[1.82,61.0],[1.9,61.2],[2.16,61.34],[2.12,61.42],[1.95,61.46]]:[[1.82,61.0],[1.88,61.06],[1.88,61.16],[1.98,61.2],[2.14,61.27],[2.17,61.35],[2.06,61.42],[1.95,61.46]],40));
    // ribbed dome: eight webs with a roll at each arris
    {const DP=[...Array(9).keys()].map(i=>{const t=i/8*1.35;return[2.0*Math.cos(t),61.42+2.95*Math.sin(t)]});set(MAT.LEAD,[150,152,146]);bake(true,()=>lathe(DP,low?24:32));if(!low)for(let k=0;k<8;k++){const a=(22.5+45*k),c=Math.cos(a*RAD),s=Math.sin(a*RAD),d=[c*CA-s*SA,c*SA+s*CA],t=[-d[1],d[0]];sel(TC[0]+c,TC[1]+s,'hi');set(MAT.LEAD,[142,144,138]);const R=DP.map(([r,h],i)=>{const g=.09-.006*i;return[[-g,0],[-g*.6,.06],[g*.6,.06],[g,0]].map(([o,e])=>{const nr=.6;return B.v(C[0]+d[0]*(r+e)+t[0]*o,C[1]+d[1]*(r+e)+t[1]*o,h+e*.5,d[0]*nr+t[0]*o*6,d[1]*nr+t[1]*o*6,.55,o,h,1/2048,1/2048,1)})});for(let i=0;i<R.length-1;i++)for(let j=0;j<3;j++){B.tri(R[i][j],R[i][j+1],R[i+1][j+1]);B.tri(R[i][j],R[i+1][j+1],R[i+1][j])}}}
    // little lantern, ball and weathervane
    sel(...TC);st(1.0);lathe([[.46,64.25],[.5,64.36],[.5,64.44],[.34,64.5],[.33,65.06],[.38,65.1],[.54,65.24],[.56,65.32],[.34,65.5],[.13,65.78],[.1,65.9]],low?10:18);if(!low){set(MAT.PLAIN,[40,40,44]);for(let k=0;k<8;k++){const T=tang(.34,45*k,.1);box(T,.04,.16,64.62,65.0,0,.02,'f')}}
    set(MAT.PLAIN,[60,58,52]);lathe([[.1,65.85],[.13,65.92],[.17,66.05],[.12,66.18],[.05,66.24],[.035,66.9],[.03,68.3],[0,68.35]],low?6:10);{const V1=K.fr(P(TC[0]-.65,TC[1]),P(TC[0]+.65,TC[1])),V2=K.fr(P(TC[0],TC[1]-.5),P(TC[0],TC[1]+.5));for(const[F,L,y]of[[V1,1.3,67.3],[V2,1.0,66.85]])for(const g of[1,-1])B.q(F,[0,y-.03,g*.02],[L,y-.03,g*.02],[L,y+.03,g*.02],[0,y+.03,g*.02],[0,0,g]);for(const g of[1,-1])B.q(V1,[0,67.24,g*.02],[.45,67.28,g*.02],[.45,67.4,g*.02],[0,67.52,g*.02],[0,0,g])}}
  // ============================================ steps, floor, ground, lamps, railings
  {sel(-24,0);B.bake=true;for(let i=0;i<=ns;i++){if(i===ns)break;const s=sb(i),lo=i<ns-1?sb(i+1).h:27.0,p=[[-19.4,V0+s.w],[s.u0,V0+s.w],[s.u0,V0-s.w],[-19.4,V0-s.w]].map(q=>P(...q)),pi=i?sb(i-1):null;st(1.0);K.run(p,low?[[0,lo],[0,s.h]]:[[-.03,lo],[-.03,s.h-.05],[0,s.h-.04],[0,s.h-.01],[-.02,s.h]],{});
      if(pi){const T=(u0,v0,u1,v1)=>poly([[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(q=>P(...q)),s.h);T(s.u0,V0-s.w,pi.u0+.03,V0+s.w);T(pi.u0+.03,V0-s.w,-19.4,V0-pi.w+.03);T(pi.u0+.03,V0+pi.w-.03,-19.4,V0+s.w)}}
    set(MAT.YORK,[190,184,172]);B.poly([[-23,V0-10.43],[-19.4,V0-10.43],[-19.4,V0-9.9],[UW,V0-9.9],[UW,V0+9.9],[-19.4,V0+9.9],[-19.4,V0+10.43],[-23,V0+10.43]].map(q=>P(...q)),[],FL,1,ctx.triF);
    // paving re-laid down to the foot of the steps
    set(MAT.YORK,[142,137,129]);B.flag=1;const nu=low?4:8,nv=low?8:17,U=[...Array(nu+1).keys()].map(i=>-29.1+4.3*i/nu),W=[...Array(nv+1).keys()].map(i=>V0-17.1+34.2*i/nv),g=(u,v)=>{const q=P(u,v),e=u<-29||Math.abs(v-V0)>17;return B.v(q[0],q[1],pave(u,v,ctx.raw(...q))-(e?.03:0),0,0,1,q[0],q[1],1/2048,1/2048,1)},grid=(U,W)=>{const G=U.map(u=>W.map(v=>g(u,v)));for(let i=0;i<U.length-1;i++)for(let j=0;j<W.length-1;j++){B.tri(G[i][j],G[i+1][j],G[i+1][j+1]);B.tri(G[i][j],G[i+1][j+1],G[i][j+1])}};grid(U,W);for(const e of[-1,1]){const a=[11.9,13.6,15.3,17.1].map(w=>V0+e*w).sort((p,q)=>p-q);grid([-24.9,-22,-19.4],a)}B.flag=0;B.bake=false;
    // the raised terrace each side: a rendered wall with railings above, and a lamp on a stone pier where the steps end
    for(const e of[1,-1]){const q=(u,v)=>[u,e>0?v:m(v)],w=V0-10.3,a=q(-19.4,w),b=q(-19.4,-17.0),F=e>0?fr(a,b,0,0):fr(b,a,0,0);sel(-19.4,e>0?-13:m(-13));rend();bake(true,()=>box(F,0,F.L,26.6,FL+.02,-.3,0,'flrt'));K.iron(F,.1,F.L-.1,FL+.02,1.1,-.15,IRON);K.post(P(...a),P(...b));
      const B2=q(8.5,-17.0),g2=e>0?fr(b,B2,0,0):fr(B2,b,0,0);if(e>0){const k=6;for(let i=0;i<k;i++){const u0=-19.4+27.9*i/k,u1=-19.4+27.9*(i+1)/k,f=fr([u0,-17],[u1,-17]),h=Math.min(ctx.GH(...P(u0,-16.8)),ctx.GH(...P(u1,-16.8)),FL)+.3;sel(u0+2,-17);rend(.95);bake(true,()=>box(f,0,f.L,26,h,-.3,0,'flrt'));K.iron(f,0,f.L,h,1.1,-.15,IRON);K.post(P(u0,-17),P(u1,-17))}}void g2;
      const c=q(-24.55,-12.35),L=fr(e>0?[c[0]-.5,c[1]+.5]:[c[0]-.5,c[1]+.5],[c[0]-.5,c[1]-.5]);sel(...c);st();bake(true,()=>{box(L,0,1,26.9,28.3,-1,0,'flrt');box(L,-.06,1.06,28.3,28.42,-1.06,.06,'flrtb');B.q(L,[0,26.9,-1],[1,26.9,-1],[1,28.42,-1],[0,28.42,-1],[0,0,-1])});ctx.colliders.push([...P(...c),.7]);
      const[x,y]=P(...c);set(MAT.PLAIN,IRON);B.lathe(x,y,[[.34,28.42],[.34,28.5],[.28,28.54]],8);if(low)B.lathe(x,y,[[.2,28.5],[.26,29.6],[.42,30.25],[.42,30.4],[.1,30.45]],6);else{for(let i=0;i<8;i++){const t=i*PI/4,A=[Math.cos(t),Math.sin(t)],T=[-A[1],A[0]],pr=[[.2,28.5],[.19,29.2],[.25,29.8],[.4,30.24]];for(let j=0;j<3;j++){const V=(r,h,o)=>[x+A[0]*r+T[0]*o,y+A[1]*r+T[1]*o,h],q4=[V(pr[j][0],pr[j][1],-.03),V(pr[j][0],pr[j][1],.03),V(pr[j+1][0],pr[j+1][1],.03),V(pr[j+1][0],pr[j+1][1],-.03)];for(const g of[1,-1]){const I=q4.map(p=>B.v(p[0],p[1],p[2],A[0]*g,A[1]*g,0,0,p[2],1/2048,1/2048,g>0?1:.5));if(g>0){B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}else{B.tri(I[0],I[2],I[1]);B.tri(I[0],I[3],I[2])}}}}B.lathe(x,y,[[.07,28.5],[.06,30.3]],6);B.lathe(x,y,[[.4,30.2],[.47,30.26],[.47,30.38],[.34,30.44],[.12,30.5]],10)}lantern(x,y,30.5,.27,.72)}
    // the old brick boundary of the churchyard to the west
    {const W=[[20.2,-27.7],[18.1,-26.9],[2.05,-23.87],[2.05,-25.9]];for(let i=0;i<W.length-1;i++){const a=W[i],b=W[i+1],F=fr(b,a,0,0),L=F.L,h0=Math.min(ctx.GH(...P(...a)),ctx.GH(...P(...b)),27.8)-.6;sel((a[0]+b[0])/2,(a[1]+b[1])/2);set(MAT.BRICK,OLDB);bake(true,()=>{box(F,i===2?-.3:0,L,h0,29.42,-.34,0,'flrt');B.q(F,[0,h0,-.34],[L,h0,-.34],[L,29.42,-.34],[0,29.42,-.34],[0,0,-1])});set(MAT.BRICK,[70,62,54]);box(F,i===2?-.34:0,L,29.38,29.5,-.38,.04,'flrtb');B.q(F,[0,29.38,-.38],[L,29.38,-.38],[L,29.5,-.38],[0,29.5,-.38],[0,0,-1]);K.post(P(...a),P(...b))}}
    // bollards along the kerb
    for(const v of[-9,-4.4,0,4.4,9]){const[x,y]=P(-27.1,v),h=ctx.GH(x,y);sel(-27.1,v);set(MAT.PLAIN,[36,38,42]);B.lathe(x,y,[[.15,h-.05],[.145,h+.1],[.11,h+.14],[.1,h+.85],[.12,h+.88],[.03,h+1.0]],4);ctx.colliders.push([x,y,.2])}
    // the notice board on two posts
    {const a=[-22.6,-14.3],b=[-21.2,-15.6],F=fr(a,b);sel(...a);const h=ctx.GH(...P(...a));set(MAT.PLAIN,IRON);for(const s of[.15,F.L-.15])box(F,s-.05,s+.05,h-.1,h+2.5,-.05,.05,'flrt');set(MAT.PLAIN,[28,40,58]);box(F,0,F.L,h+1.1,h+2.35,.05,.1,'flrtb');B.q(F,[0,h+1.1,.05],[F.L,h+1.1,.05],[F.L,h+2.35,.05],[0,h+2.35,.05],[0,0,-1]);if(!low){set(MAT.PLAIN,[206,210,206]);for(let i=0;i<7;i++)box(F,.1,F.L-.1-.12*(i%3),h+1.2+.15*i,h+1.25+.15*i,.1,.104,'f')}ctx.colliders.push([...P((a[0]+b[0])/2,(a[1]+b[1])/2),.8])}}
  // walkers stay out of the walls
  for(let i=1;i<n-2;i++){if(i===2||i===n-4)continue;K.post(P(...RING[i]),P(...RING[i+1]))}for(const e of[1,-1]){const q=(u,v)=>P(u,e>0?v:m(v));K.post(q(UW,RV),q(-9.7,RV))}K.post(P(UW,RV),P(UW,m(RV)));
}
