// Lambeth Bridge (1932; Sir George Humphreys, with Sir Reginald Blomfield and G. Topham Forrest): five low steel arches painted red and black, granite piers with lantern pylons, and the two obelisks of the Lambeth bank.
import{MAT,Frame}from'./builder.js?v=2b0547ed';import{lump,swag}from'./orders.js?v=2b0547ed';import{BR,kit,level,clearBridge,fenceWalk,mix,clamp}from'./lm_bridge_kit.js?v=2b0547ed';
const b=BR['Lambeth Bridge'],W=b.W;
const PIER=[-77.3,-27.4,27.4,77.3],SPAN=[[-118.2,-79.5],[-75.1,-29.6],[-25.2,25.2],[29.6,75.1],[79.5,117.4]],SPR=4.9,RIB=.8;
const BLACK=[34,38,42],BLUE=[62,76,90],PINK=[196,92,98],PINKF=[120,104,100],MAUVE=[112,108,114],WHITE=[206,202,196],GREY=[74,74,74],GRN=[134,128,115],GRD=[108,103,92],WET=[92,92,72],IRON=[30,36,42];
const OB=[[126,12.55],[126,-12.55]];
// Lambeth side: stairs from the pavement to the river walk, and the paved platform the obelisks stand on
const ST={s0:119.7,s1:124.0,d0:W+1.1,run:6.4,n:17,bot:5.35,top:()=>level(b,122)-.02},PL={s0:124.5,s1:131.5,d:17.5};
const stair=(d,top)=>{const k=Math.ceil((d-ST.d0)/ST.run*ST.n);return k<=0?top:k>=ST.n?ST.bot:mix(top,ST.bot,k/ST.n)};
// levels for whoever walks here
export function deck(x,y){const[s,d]=b.sd(x,y),a=Math.abs(d);if(s<ST.s0-.55||s>PL.s1||a<W-.2||a>PL.d)return null;if(s>=PL.s0)return level(b,s);if(s>=ST.s0&&s<=ST.s1&&a<ST.d0+ST.run)return stair(a,ST.top());return null}
export function plan(ctx){clearBridge(ctx,b);const{D}=ctx,t=D.pt.tree,k=t.map(p=>{const[s,d]=b.sd(...p);return!(s>114&&s<132&&Math.abs(d)<22)});D.pt.tree=t.filter((_,i)=>k[i]);D.th=D.th.filter((_,i)=>k[i])}
// underside of an arch and its crown
const arch=([a,c])=>{const m=(a+c)/2,r=(c-a)/2,y=Math.min(b.H(a+4),b.H(c-4),b.H(m))<9.4?b.H(m)-1.42:b.H(m)-1.36;return s=>{const u=(s-m)/r;return SPR+(y-SPR)*(1-u*u)}};
export function build(ctx){const{B}=ctx,K=kit(ctx,b),{F,low,at,set,H,face,sweep,bar,strut,rail,post,stack}=K;B.ao=1;B.emis=0;B.flag=0;B.R=null;
  const steps=(a,c,n)=>Array.from({length:n+1},(_,i)=>mix(a,c,i/n));
  for(const S of SPAN){const[a,c]=S,A=arch(S),n=low?9:20,X=steps(a,c,n),m=(a+c)/2;at(m);
    // ---- the steel: outer ribs, spandrels, fascia
    B.bake=true;
    for(const g of[1,-1]){const d=g*(W-.05),lo=X.map(s=>[s,A(s)]),hi=X.map(s=>[s,Math.min(A(s)+RIB,H(s)-.5)]),tp=X.map(s=>[s,H(s)-.46]);
      set(MAT.PLAIN,PINK);face(lo,hi,d,g,[.85,.85,1,1]);set(MAT.PLAIN,MAUVE);const bd=g*(W-.16);face(hi,tp,bd,g,[.9,.9,.72,.72]);
      // white flanges above and below the red plate
      set(MAT.PLAIN,WHITE);B.bake=false;for(const[L,t]of[[lo,.07],[hi,-.07]]){const o=g*(W+.11),U=L.map(p=>[p[0],p[1]+t]);face(t>0?L:U,t>0?U:L,o,g);if(!low||t>0)sweep(t>0?U:L,d,o,1);sweep(t>0?L:U,t>0?g*(W-.5):d,o,-1,[.5,.5,.8,.8])}B.bake=true;
      // blue fascia with its pale ledge, black plinth
      const f=(x,y)=>[g*x,y];set(MAT.PLAIN,BLUE);rail([f(W-.16,-.56),f(W+.02,-.56),f(W+.02,-.46),f(W+.1,-.42),f(W+.1,-.18),f(W+.2,-.12),f(W+.2,-.05)],X);set(MAT.PLAIN,WHITE);rail([f(W+.2,-.05),f(W+.2,-.02),f(W,-.02)],X)}
    // ---- ribs under the deck with their bracing, and the deck's own underside
    set(MAT.PLAIN,GREY);sweep(X.map(s=>[s,H(s)-.5]),-W+.1,W-.1,-1,[.45,.45,.45,.45]);B.bake=false;
    const N=low?4:8,D0=Array.from({length:N-1},(_,i)=>-W+(i+1)*2*W/N),M=low?5:14,Y=steps(a,c,M);set(MAT.PLAIN,GREY);
    for(const d of D0){const lo=Y.map(s=>[s,A(s)+.05]),hi=Y.map(s=>[s,Math.min(A(s)+.75,H(s)-.5)]);sweep(lo,d-.16,d+.16,-1,[.8,.8,.8,.8]);if(!low){face(lo,hi,d-.02,-1,[.75,.75,.5,.5]);face(lo,hi,d+.02,1,[.75,.75,.5,.5])}}
    if(!low)for(let i=1;i<M;i++){const s=Y[i],y=A(s)+.3;strut([s,y,-W+.3],[s,y,W-.3],.16,.55);if(i%2)for(let k=0;k<N;k++){const d=-W+(k+.0)*2*W/N,e=d+2*W/N,z=Y[i+1]??c;strut([s,y,k%2?d:e],[z,A(z)+.3,k%2?e:d],.1,.5)}}
    // upright and level stiffeners on the spandrels and the rib plates
    const PN=Math.round((c-a)/2.15),pw=(c-a)/PN;
    for(const g of[1,-1]){const d=g*(W-.16),q=(s0,s1,h0,h1,x0,x1,col)=>{if(h1-h0<.05)return;B.c=col;const u=g*(W+x1);B.q(F,[s0,h0,u],[s1,h0,u],[s1,h1,u],[s0,h1,u],[0,0,g]);if(!low)for(const[s,k]of[[s0,-1],[s1,1]])B.q(F,[s,h0,g*(W+x0)],[s,h0,u],[s,h1,u],[s,h1,g*(W+x0)],[k,0,0],'s',[.6,.85,.85,.6])};
      for(let i=0;i<=PN;i++){const s=clamp(a+i*pw,a+.08,c-.08),y=A(s);at(s,low?'hero':'hero');if(!low||i%2===0){q(s-.05,s+.05,y+.07,y+RIB-.07,-.05,.06,PINK);const t=H(s)-.56,y1=Math.min(y+RIB,t);if(t-y1>.25){q(s-.07,s+.07,y1+.05,t,-.16,.0,[84,74,72]);if(!low&&t-y1>.7){q(s+.62,s+.7,y1+.25,t,-.16,-.06,[84,74,72])}}}}
      // level stringers
      if(!low)for(const r of[1.35,2.35,3.35])for(let i=0;i<n;i++){const s0=X[i],s1=X[i+1],y=s=>H(s)-r;if(y(s0)>A(s0)+RIB+.08&&y(s1)>A(s1)+RIB+.08)bar([s0,y(s0)],[s1,y(s1)],.09,Math.min(d,g*(W-.05)),Math.max(d,g*(W-.05)),g>0?'fu':'bu')}}}
  // ---- parapets
  const ends=[b.q[0],...PIER.flatMap(s=>[s-1.95,s+1.95]),b.q[1]];
  for(const g of[1,-1])for(let j=0;j<ends.length;j+=2){const a=ends[j],c=ends[j+1],n=Math.round((c-a)/2.15),p=(c-a)/n,S=steps(a,c,low?Math.ceil(n/3):n),f=(x,y)=>[g*(W+x),y];at((a+c)/2);B.bake=true;
      set(MAT.PLAIN,BLACK);
      // plinth and the heavy moulded rail, both faces
      rail(low?[f(.2,-.03),f(.2,.28),f(.02,.28),f(.02,0)]:[f(.24,-.03),f(.24,.04),f(.19,.08),f(.19,.24),f(.05,.24)],S);if(!low)rail([f(.05,.24),f(0,.24),f(0,.06),f(-.05,.03),f(-.05,-.01)],S);
      rail(low?[f(.03,1.0),f(.22,1.0),f(.22,1.2),f(0,1.2),f(0,1.0)]:[f(.05,.98),f(.2,.98),f(.21,1.07),f(.27,1.1),f(.27,1.17),f(.19,1.25),f(.03,1.25),f(-.05,1.17),f(-.05,1.1),f(.01,1.07),f(.02,.98)],S);B.bake=false;
      for(let i=0;i<=n;i++){const s=a+i*p,hw=i&&i<n?.42:.3,s0=Math.max(a,s-hw),s1=Math.min(c,s+hw),y=H(s);at(s);set(MAT.PLAIN,BLACK);const[x,z]=g>0?[W+.0,W+.2]:[-W-.2,-W];B.box(F,s0,s1,y+.27,y+1.02,x,z,'flr');B.q(F,[s0,y+.27,x],[s1,y+.27,x],[s1,y+1.02,x],[s0,y+1.02,x],[0,0,-1]);
        if(!low)for(const[u,k]of[[z+(g>0?.025:0),1],[x-(g>0?0:.025),-1]]){const v=k>0?[z,z+.03]:[x-.03,x];for(const e of[s0,s1-.1])B.box(F,e,e+.1,y+.05,y+.99,v[0],v[1],k>0?'flr':'lr'),k<0&&B.q(F,[e,y+.05,v[0]],[e+.1,y+.05,v[0]],[e+.1,y+.99,v[0]],[e,y+.99,v[0]],[0,0,-1])}
        if(i<n){const l0=s+hw,l1=s+p-(i===n-1?.3:.42),w=l1-l0,yy=t=>mix(H(s),H(s+p),(t-s)/p),P=(u,v)=>[l0+u*w,yy(l0+u*w)+.24+v*.76],d0=g>0?W+.05:-W-.15,d1=d0+.1;
          const L=(u0,v0,u1,v1,w)=>{B.c=PINKF;bar(P(u0,v0),P(u1,v1),w,d0,d1,low?'fb':'fbud',PINK)};set(MAT.PLAIN,PINKF);
          if(low){B.c=PINK;for(const[q0,q1]of[[0,.5],[.5,1]]){L(q0,0,q1,1,.1);L(q1,0,q0,1,.1)}L(.05,0,.05,1,.12);L(.95,0,.95,1,.12)}
          else{for(const u of[.02,.11,.2,.8,.89,.98])L(u,0,u,1,.05);L(0,.03,1,.03,.05);L(0,.97,1,.97,.05);const V=(u,v)=>[.2+.6*u/3,v/2];for(const[x0,y0,x1,y1]of[[0,0,2,2],[0,1,1,2],[1,0,3,2],[2,0,3,1]]){L(...V(x0,y0),...V(x1,y1),.05);L(...V(3-x0,y0),...V(3-x1,y1),.05)}}}}}
  // ---- granite piers
  const nose=(hw,hl,n)=>{const o=[];for(const g of[1,-1])for(let i=0;i<=n;i++){const t=Math.PI*i/n;o.push([g*hw*Math.cos(t),g*(hl+hw*Math.sin(t)*.95)])}return o};
  for(const p of PIER){at(p);B.bake=true;const ns=low?3:8,fn=k=>nose(2.32+k,12.6,ns).map(q=>[p+q[0],q[1]]);fn.c=[p,0];
    set(MAT.GRANITE,WET);stack(fn,[[.35,-4],[.35,-1.2],[.05,-.9],[0,2.6]],false);set(MAT.GRANITE,GRD);stack(fn,[[0,2.6],[0,4.35],[-.06,4.5]],false);set(MAT.GRANITE,GRN);stack(fn,low?[[-.06,4.5],[-.7,4.95],[-2.2,5.15]]:[[-.06,4.5],[-.25,4.74],[-.7,4.95],[-1.4,5.1],[-2.25,5.15]],false);
    const bt=H(p)-1.5,bl=H(p)-.35;
    // the body between the arches
    post(p-2.15,p+2.15,4.6,H(p)-.3,-W+.1,W-.1,'lr',.85);
    for(const g of[1,-1]){const q=(x,y)=>[g*x,y];
      // two buttresses that sweep up out of the cutwater, a deep slot between them
      const sw=low?[[12.9,5.05],[11.2,5.6],[10.35,bt-.6],[10.25,bt]]:[[13.1,5.05],[12.3,5.15],[11.6,5.5],[11.0,6.05],[10.6,6.75],[10.38,7.4],[10.3,bt]];
      for(const[s0,s1]of[[p-1.95,p-.38],[p+.38,p+1.95]]){set(MAT.GRANITE,GRN);for(let i=0;i<sw.length-1;i++){const[d0,h0]=sw[i],[d1,h1]=sw[i+1];if(h1<=h0)continue;const l=Math.hypot(h1-h0,d0-d1);B.q(F,[s0,h0,g*d0],[s1,h0,g*d0],[s1,h1,g*d1],[s0,h1,g*d1],[0,(d0-d1)/l,g*(h1-h0)/l],'f',i?null:[.7,.7,1,1]);for(const[s,k]of[[s0,-1],[s1,1]])B.q(F,[s,h0,g*(W-.1)],[s,h0,g*d0],[s,h1,g*d1],[s,h1,g*(W-.1)],[k,0,0],'s',[.5,.85,.95,.6])}}
      set(MAT.GRANITE,GRD);B.q(F,[p-.38,4.9,g*9.7],[p+.38,4.9,g*9.7],[p+.38,bt,g*9.7],[p-.38,bt,g*9.7],[0,0,g],'f',[.4,.4,.4,.4]);
      const box=(s0,s1,h0,h1,x0,x1,f='flrtb')=>{const d0=Math.min(g*x0,g*x1),d1=Math.max(g*x0,g*x1);B.box(F,s0,s1,h0,h1,d0,d1,f+'k');};
      // corbel course, pedestal through the parapet and its carved garland
      const bx=(hs,h0,h1,x0,x1,top=true)=>post(p-hs,p+hs,h0,h1,Math.min(g*x0,g*x1),Math.max(g*x0,g*x1),top?'flrtbk':'flrbk');
      set(MAT.GRANITE,GRN);bx(2.02,bt,bt+.35,8.9,10.5);bx(2.12,bt+.35,bl,8.9,10.75);bx(1.95,bl,H(p)+.95,W-.12,10.6);bx(2.05,H(p)+.95,H(p)+1.22,W-.2,10.75);bx(.98,H(p)+1.22,H(p)+1.75,9.3,10.75);bx(.84,H(p)+1.75,H(p)+1.9,9.42,10.63);
      B.bake=false;if(!low){const G=new Frame(g>0?[b.pt(p-2,10.6),b.pt(p+2,10.6)]:[b.pt(p+2,-10.6),b.pt(p-2,-10.6)]);G.R=null;B.sel(...b.pt(p,g*10.6),'hero');set(MAT.GRANITE,[178,168,150]);const y=H(p);swag(B,G,1.2,y+.86,.62,.38,.13,7);swag(B,G,2.8,y+.86,.62,.38,.13,7);for(const[s,r]of[[2,.3],[.55,.2],[3.45,.2]]){lump(B,G,s,y+.72,r,r*1.05,.2);lump(B,G,s,y+.38,r*.55,r*1.1,.13)}}
      // the tapering pylon with its lanterns
      pylon(ctx,K,p,g*10.03,H(p)+1.9,2.5,g);ctx.colliders.push([...b.pt(p,g*10.2),1.3])}}
  // ---- latticed iron lamp standards
  for(const s of[-104.9,-91.5,-61.6,-45.1,-9,9,45.1,61.6,91.5,104.9])for(const g of[1,-1])standard(ctx,K,s,g);
  // ---- abutments and landings
  for(const e of[-1,1])abut(ctx,K,e);
  for(const[s,d]of OB)obelisk(ctx,...b.pt(s,d),b.a*Math.PI/180);
  fenceWalk(ctx,b,W-.25)}
// square frustum on [s,d]: half widths r0 at h0, r1 at h1
function frus(K,s,d,r0,h0,r1,h1,ao=1){const{B,F}=K,l=Math.hypot(h1-h0,r0-r1)||1,n=(h1-h0)/l,m=(r0-r1)/l,C=(r,i)=>[[-r,-r],[r,-r],[r,r],[-r,r]][i%4],N=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const a=C(r0,i),c=C(r0,i+1),e=C(r1,i+1),g=C(r1,i);B.q(F,[s+a[0],h0,d+a[1]],[s+c[0],h0,d+c[1]],[s+e[0],h1,d+e[1]],[s+g[0],h1,d+g[1]],[N[i][0]*n,m,N[i][1]*n],Math.abs(h1-h0)<Math.abs(r0-r1)?'t':'f',[ao,ao,ao,ao])}}
function lantern(ctx,K,s,d,h,r,gold){const{B,set,low}=K;set(MAT.PLAIN,IRON);frus(K,s,d,r*.35,h-.1,r*.62,h);B.flag=6;B.emis=ctx.opt.bake?0:110;B.c=[226,222,204];frus(K,s,d,r*.58,h,r*.95,h+r*2.0);B.flag=0;B.emis=0;B.c=IRON;if(!low)for(const[u,v]of[[1,1],[1,-1],[-1,1],[-1,-1]])K.strut([s+u*r*.6,h,d+v*r*.6],[s+u*r*.98,h+r*2,d+v*r*.98],.035,1);
  frus(K,s,d,r*1.18,h+r*2.0,r*1.18,h+r*2.12);frus(K,s,d,r*1.18,h+r*2.12,r*.36,h+r*2.85);frus(K,s,d,r*.4,h+r*2.85,r*.3,h+r*3.15);if(gold)B.c=gold;frus(K,s,d,r*.16,h+r*3.15,r*.2,h+r*3.4);frus(K,s,d,r*.2,h+r*3.4,0,h+r*3.9);ctx.glow.push([...b.pt(s,d),h+r,1])}
function pylon(ctx,K,s,d,h,H,g){const{B,low,set,post}=K;B.sel(...b.pt(s,d),'hero');B.bake=true;set(MAT.GRANITE,GRN);frus(K,s,d,.62,h,.5,h+.14);frus(K,s,d,.48,h+.14,.35,h+H-.35);B.bake=false;frus(K,s,d,.4,h+H-.35,.4,h+H-.22);frus(K,s,d,.33,h+H-.22,.3,h+H+.15);B.poly([[-.3,-.3],[.3,-.3],[.3,.3],[-.3,.3]].map(p=>b.pt(s+p[0],d+p[1])),[],h+H+.15,1,ctx.triF);
  // crossed iron brackets with a lantern on each side
  set(MAT.PLAIN,IRON);for(const e of[-1,1]){K.strut([s,h+H-.02,d],[s+e*.62,h+H+.02,d],.07,1);if(!low){K.strut([s+e*.3,h+H-.45,d],[s+e*.62,h+H-.08,d],.045,1)}lantern(ctx,K,s+e*.72,d,h+H+.02,.24)}}
function standard(ctx,K,s,g){const{B,low,set,strut,post}=K,d=g*(W+.34),y=b.H(s),T=y+4.25,r=h=>mix(.36,.25,(h-y)/4.25);B.sel(...b.pt(s,d),'hero');set(MAT.PLAIN,IRON);
  post(s-.42,s+.42,y-.5,y+1.3,Math.min(d-.3*1,d+.3),d+.3,'flrtbk');frus(K,s,d,.48,y+1.28,.48,y+1.36);frus(K,s,d,.48,y+1.36,.36,y+1.5);
  const C=[[-1,-1],[1,-1],[1,1],[-1,1]],N=low?3:5,h0=y+1.45,h1=T;for(const[u,v]of C)strut([s+u*r(h0),h0,d+v*r(h0)],[s+u*r(h1),h1,d+v*r(h1)],.1,1);
  for(let i=0;i<N;i++){const a=mix(h0,h1,i/N),c=mix(h0,h1,(i+1)/N);for(let k=0;k<4;k++){const p=C[k],q=C[(k+1)%4],P=(c0,h)=>[s+c0[0]*r(h),h,d+c0[1]*r(h)];if(low&&k%2)continue;strut(P(p,a),P(q,c),.05,1);strut(P(q,a),P(p,c),.05,1);if(!low)strut(P(p,c-.02),P(q,c-.02),.07,1)}}
  if(!low)frus(K,s,d,.1,h0,.07,T);frus(K,s,d,.36,T-.05,.36,T+.06);frus(K,s,d,.3,T+.06,.12,T+.2);lantern(ctx,K,s,d,T+.22,.25,[150,118,70])}
// the granite ends: a pier against the bank, the lantern pylon at the end of the railings, and on the Lambeth side stairs down to the river walk
function abut(ctx,K,e){const{B,F,low,set,post,H}=K,{raw}=ctx,f=e<0?b.w[0]:b.w[1],q=e<0?b.q[0]:b.q[1],L=(s0,s1)=>[Math.min(s0,s1),Math.max(s0,s1)];K.at(f);B.bake=true;set(MAT.GRANITE,GRN);
  const[a,c]=L(f,f+e*3.6),h=H(f)-.3;post(a,c,-3,h,-W-.6,W+.6,'flrk');
  for(const g of[1,-1]){const bx=(s0,s1,h0,h1,x0,x1,o='flrtbk')=>{const[u,v]=L(s0,s1);post(u,v,h0,h1,Math.min(g*x0,g*x1),Math.max(g*x0,g*x1),o)};const p=e<0?-119.7:118.2,O=13.1,u0=e<0?p-1.1:p-1,u1=e<0?p+2:p+1;
    set(MAT.GRANITE,GRD);const wl=(a,c,d,e)=>ctx.colliders.push(['w',...b.pt(a,g*d),...b.pt(c,g*e)]);bx(f,q+e*1.2,-3,3.2,W,W+1.25,'flrtk');set(MAT.GRANITE,GRN);bx(f,q+e*1.2,3.2,H(q)-.55,W,W+1.1,'flrtk');bx(f-e*.1,q+e*1.3,H(q)-.55,H(q)-.2,W-.1,W+1.3);
    // the lantern pylon stands out over the river wall on its own block, tied to the railings by a low wall
    bx(u0,u1,2.5,H(p)-.35,W,O);bx(u0-.08,u1+.08,H(p)-.35,H(p)-.1,W,O+.1);bx(u0,u1,H(p)-.1,H(p)+1.15,W+.1,O);bx(u0-.08,u1+.08,H(p)+1.15,H(p)+1.4,W,O+.1);bx(p-.85,p+.85,H(p)+1.4,H(p)+1.75,O-1.95,O-.15);B.bake=false;pylon(ctx,K,p,g*(O-1.05),H(p)+1.75,2.75,g);wl(u0,u0,W,O);wl(u1,u1,W,O);B.bake=true;
    set(MAT.PLAIN,BLACK);bx(q-e*.1,q+e*.32,H(q)-.02,H(q)+1.3,W-.06,W+.3);
    if(e>0){const{s0,s1,d0,run,bot,n}=ST,top=ST.top(),R=low?8:n,wall=(s,t,P)=>{for(let k=0;k<P.length-1;k++){const[u0,h0]=P[k],[u1,h1]=P[k+1],l=Math.hypot(u1-u0,h1-h0),nn=(u1-u0)/l,nd=(h0-h1)/l;B.q(F,[s,h0,g*u0],[t,h0,g*u0],[t,h1,g*u1],[s,h1,g*u1],[0,nn,g*nd],'t');for(const[u,m]of[[s,-1],[t,1]])B.q(F,[u,3,g*u0],[u,3,g*u1],[u,h1,g*u1],[u,h0,g*u0],[m,0,0],'s')}const[u,h]=P[P.length-1];B.q(F,[s,3,g*u],[t,3,g*u],[t,h,g*u],[s,h,g*u],[0,0,g])};set(MAT.GRANITE,GRN);
      for(const[s,t]of[[s0-.5,s0],[s1,PL.s0]])wall(s,t,[[W+.3,top+1],[d0,top+1],[d0+run,bot+1],[d0+run+.9,bot+1],[d0+run+.9,bot+.5]]);
      // the landing, the flight
      B.bake=false;set(MAT.YORK,[150,142,126]);B.q(F,[s0,top,g*(W-.02)],[s1,top,g*(W-.02)],[s1,top,g*d0],[s0,top,g*d0],[0,1,0],'t');set(MAT.YORK,[146,138,122]);for(let i=0;i<R;i++){const y1=mix(top,bot,i/R),y0=mix(top,bot,(i+1)/R),u=d0+run*i/R,v=d0+run*(i+1)/R;B.q(F,[s0,y0,g*u],[s1,y0,g*u],[s1,y1,g*u],[s0,y1,g*u],[0,0,g],'f',[.5,.5,.9,.9]);B.q(F,[s0,y0,g*u],[s1,y0,g*u],[s1,y0,g*v],[s0,y0,g*v],[0,1,0],'t')}
      // the obelisk's platform with the mouth of the passage under the road
      B.bake=true;for(let i=0;i<3;i++){const u=mix(PL.s0,PL.s1,i/3),v=mix(PL.s0,PL.s1,(i+1)/3),a=level(b,u)+.004,c=level(b,v)+.004;set(MAT.YORK,[150,142,126]);B.q(F,[u,a,g*(W-.02)],[v,c,g*(W-.02)],[v,c,g*PL.d],[u,a,g*PL.d],[0,1,0],'t');set(MAT.GRANITE,GRN);B.q(F,[u,3,g*PL.d],[v,3,g*PL.d],[v,c,g*PL.d],[u,a,g*PL.d],[0,0,g])}
      const y=level(b,PL.s0);set(MAT.GRANITE,GRN);B.q(F,[PL.s0,3,g*(W+.3)],[PL.s0,3,g*PL.d],[PL.s0,y,g*PL.d],[PL.s0,y,g*(W+.3)],[-1,0,0],'s');bx(PL.s0,PL.s0+.45,y,y+.95,d0+1.6,PL.d);bx(PL.s0,PL.s1,y,y+.95,PL.d-.45,PL.d);
      wl(s0-.25,s0-.25,W+.2,d0+run+.9);wl(s1+.3,s1+.3,W+.2,d0+run+.9);wl(PL.s0,PL.s0,d0+1.6,PL.d);wl(PL.s0,PL.s1,PL.d,PL.d)}}
  // walls that carry the road down to the street
  const E=e<0?b.e[0]:b.e[1];if(e<0)for(const g of[1,-1])for(let i=0;i<(low?3:6);i++){const n=low?3:6,s0=q+e*1.2+(E-q-e*1.2)*i/n,s1=q+e*1.2+(E-q-e*1.2)*(i+1)/n,z=s=>ctx.GH(...b.pt(s,g*(W-.4))),[u,v]=L(s0,s1);set(MAT.GRANITE,GRD);B.q(F,[u,z(u)-2.6,g*W],[v,z(v)-2.6,g*W],[v,z(v),g*W],[u,z(u),g*W],[0,0,g])}B.bake=false}
// bridgehead obelisk, twin of the pair on the Westminster side, in cleaner stone
function obelisk(ctx,x,y,a){const{B,GH}=ctx,low=B.low,g=(deck(x,y)??GH(x,y))-.8,G=[138,124,105],G2=[146,138,122],LT=[158,148,130],set=(m,c)=>{B.m=m;B.c=c;B.flag=0},bare=p=>{const F=new Frame(p);F.R=null;return F};B.sel(x,y,'hero');const c=Math.cos(a),s=Math.sin(a),pt=(r,i)=>{const[u,v]=[[1,-1],[1,1],[-1,1],[-1,-1]][i];return[x+r*(u*c-v*s),y+r*(u*s+v*c)]};B.bake=true;
  const H=g+.8,T=H+14.6,prof=[[1.62,g],[1.62,H+.5],[1.42,H+.62],[1.42,H+1.35],[1.2,H+1.5],[1.14,H+1.6],[1.14,H+3.45],[1.24,H+3.5],[1.34,H+3.62],[1.58,H+3.74],[1.58,H+3.95],[1.24,H+4.05],[1.2,H+4.6],[1.3,H+4.68],[1.3,H+4.82],[1.1,H+5.0],[1.06,H+5.4],[1.14,H+5.48],[1.14,H+5.58],[.96,H+5.72],[.86,H+7.85],[.76,H+9.95],[.67,H+11.9],[.58,T-.35],[.34,T]];
  for(let k=0;k<prof.length-1;k++){const[r0,h0]=prof[k],[r1,h1]=prof[k+1];set(MAT.GRANITE,k<3?G2:k>18&&k%2?[G[0]-10,G[1]-9,G[2]-8]:G);for(let i=0;i<4;i++){const j=(i+1)%4,F=bare([pt(r0,i),pt(r0,j)]),L=F.L,d=r0-r1,l=Math.hypot(h1-h0,d)||1;B.q(F,[0,h0,0],[L,h0,0],[L-d,h1,-d],[d,h1,-d],[0,d/l,(h1-h0)/l],Math.abs(d)>Math.abs(h1-h0)?'t':'f');
      if(!low&&k===5){set(MAT.GRANITE,LT);B.box(F,.38,L-.38,h0+.25,h1-.25,0,.03,'flrt');set(MAT.GRANITE,G)}if(!low&&k===11)for(const m of[.28,.4,.52,L-.52,L-.4,L-.28])B.box(F,m-.035,m+.035,h0+.08,h1-.08,-.02,.05,'flrt')}}
  B.bake=false;const y0=T-.03,R=[108,84,60];set(MAT.PLAIN,R);B.lathe(x,y,[[.34,y0],[.4,y0+.08],[.18,y0+.2],[.2,y0+.3],[.46,y0+.46],[.48,y0+.54]],low?4:12);const sh=t=>.16+.4*Math.pow(Math.sin(Math.PI*(.16+.80*t)),.8);
  B.lathe(x,y,[0,.2,.4,.6,.8,1].map(t=>[sh(t)*.9,y0+.5+t*1.2]),low?4:12);if(!low)for(let j=0;j<6;j++){const t=.08+j*.15,Q=sh(t)*.9,n=10;for(let i=0;i<n;i++){const k=(i+j%2*.5)*Math.PI*2/n,cx=x+Math.cos(k)*Q,cy=y+Math.sin(k)*Q,F=bare([[cx+Math.sin(k)*.1,cy-Math.cos(k)*.1],[cx-Math.sin(k)*.1,cy+Math.cos(k)*.1]]),h=y0+.5+t*1.2,w=Q*.3,V=[[.1-w,h,0],[.1,h-.1,0],[.1+w,h,0],[.1,h+.12,0]],m=[.1,h,.09];for(let q=0;q<4;q++){const A=V[q],Z=V[(q+1)%4],nn=[(A[0]+Z[0]-.2)/w*.35,(A[1]+Z[1]-2*h)*2.2,.75],l=Math.hypot(...nn);B.tri(...[A,Z,m].map(p=>B.fv(F,...p,nn[0]/l,nn[1]/l,nn[2]/l,p[0],p[1],p===m?1:.5)))}}}
  ctx.colliders.push([x,y,2.1])}
