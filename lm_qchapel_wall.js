// The garden wall of Marlborough House along Marlborough Road, its two carriage gates, and the Queen Alexandra Memorial
// (Sir Alfred Gilbert, unveiled 1932): bronze on granite, two lantern piers and a canted open screen about a canopied group of Faith, Hope and Love.
// Sizes come from two frontal photographs and one oblique one solved together as a mirror-symmetric whole (see lm_qchapel.js for the axes).
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{sign}from'./facade.js?v=2b0547ed';
import{IRON}from'./lm_stjames_kit.js?v=2b0547ed';
const RELIEF=[[[0,662],[0,700],[0,748]],[[4,664],[12,673],[24,663]],[[4,684],[18,676],[35,679]],[[3,692],[16,685],[39,697]],[[4,700],[14,691],[28,692],[40,706]],[[5,714],[10,700],[20,696],[24,704]],[[12,718],[16,705],[25,713]],[[8,720],[24,720],[41,720]],[[4,729],[14,735],[30,723]],[[3,740],[16,733],[26,738]],[[2,750],[14,742],[24,744]],[[17,774],[20,757],[10,747]],[[30,774],[30,746],[41,746]],[[24,774],[25,760]],[[3,672],[9,680],[5,690]],[[28,684],[34,688],[41,687]]];
const PI=Math.PI,STK=[124,104,76],COPE=[166,162,150],STONE=[212,206,192],BZ=[31,32,34],GR=[60,82,80],GRAN=[196,160,148];
export const AX=41.385; // the memorial's axis along the wall
export function wallside(ctx,K,P){
  const{B,low,mt,sh,sel,fr,rail}=K,big=f=>{const b=B.bake;B.bake=true;f();B.bake=b},hi=s=>sel(P(s,4),'hero');
  const G=(s,e=3.9)=>ctx.GH(...P(s,e)),col=(a,b)=>ctx.colliders.push(['w',...a,...b]);
  // a moulding carried along a line of points, mitred at every corner; d is to the right of travel
  const turn=(a,b,c)=>{const u=Math.atan2(b[1]-a[1],b[0]-a[0]),v=Math.atan2(c[1]-b[1],c[0]-b[0]);let t=v-u;while(t>PI)t-=2*PI;while(t<-PI)t+=2*PI;return Math.tan(t/2)};
  const run=(Q,pr,o={})=>{const n=Q.length,m=o.open?n-1:n;for(let i=0;i<m;i++){const a=Q[i],b=Q[(i+1)%n],k0=o.open&&!i?0:turn(Q[(i+n-1)%n],a,b),k1=o.open&&i===m-1?0:turn(a,b,Q[(i+2)%n]),F=new Frame([a,b],k0,k1);F.R=null;if(o.f)o.f(F,i);else B.mould(F,0,F.L,pr)}};
  // an octagon with unequal sides: half width h, corners cut by c, about (s,e)
  const oct=(s,e,h,c=h*.5858)=>[[-h,h-c],[-h,c-h],[c-h,-h],[h-c,-h],[h,c-h],[h,h-c],[h-c,h],[c-h,h]].map(([a,b])=>P(s+a,e+b));
  const lid=(Q,y,up=1)=>B.poly(Q,[],y,up,ctx.triF);
  const bx=(s,e,hs,he,y0,y1,f='flrb')=>{const F=new Frame([P(s-hs,e-he),P(s+hs,e-he)]);F.R=null;B.box(F,0,F.L,y0,y1,-2*he,0,f.replace('b',''));if(f.includes('b')){const H=new Frame([P(s+hs,e+he),P(s-hs,e+he)]);H.R=null;B.panel(H,0,H.L,y0,y1)}if(f.includes('u')){const Q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>P(s+a*hs,e+b*he));lid(Q,y1)}};
  // ------------------------------------------------ brick
  const br=(k=1)=>mt(MAT.BRICK,sh(STK,k)),W0=4.1,W1=4.56;
  // both faces and coping between a and z (positions along the wall), line e0; top given by heights at ends
  function length(a,z,y,o={}){const e=o.e??W0,f=o.e1??W1,A=P(a,e),Z=P(z,e),n=Math.max(1,Math.ceil((z-a)/16));for(let i=0;i<n;i++){const s0=a+(z-a)*i/n,s1=a+(z-a)*(i+1)/n,g=Math.min(G(s0),G(s1),G(s0,5),G(s1,5))-.25;hi((s0+s1)/2);const F=fr(P(s0,e),P(s1,e),7,11),H=fr(P(s1,f),P(s0,f),7,11);big(()=>{br(1);B.panel(F,0,F.L,g,y);br(.9);B.panel(H,0,H.L,g,y);mt(MAT.STUCCO,COPE);for(const q of[F,H])B.mould(q,0,q.L,[[0,y-.02],[.07,y-.02],[.07,y+.06],[-(f-e)/2,y+.11]])})}
    if(o.ends)for(const[s,g]of[[a,-1],[z,1]])if(o.ends.includes(g<0?'a':'z')){const F=fr(g<0?P(s,f):P(s,e),g<0?P(s,e):P(s,f),7,11,0,0,0);br(.95);B.panel(F,0,F.L,G(s)-.25,y);mt(MAT.STUCCO,COPE);B.panel(F,0,F.L,y-.02,y+.07,.01)}
    col(A,Z)}
  // a pier with stone foot, frieze and cap; lamp on top
  function pier(s,o={}){const e=4.42,h=.55,g=G(s)-.2,y=o.y??11.15;hi(s);const Q=k=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>P(s+a*(h+k),e+b*(h+k)));
    big(()=>{br(1.02);run(Q(0),[[0,g],[0,y]]);mt(MAT.STUCCO,sh(STONE,.92));run(Q(0),low?[[.1,g],[.1,g+.42],[0,g+.5]]:[[.12,g],[.12,g+.34],[.09,g+.37],[.09,g+.42],[.04,g+.46],[.03,g+.5],[0,g+.52]]);mt(MAT.STUCCO,STONE);run(Q(0),low?[[.03,y],[.03,y+.3],[.16,y+.4],[.16,y+.48],[-.2,y+.54]]:[[0,y-.02],[.05,y-.01],[.05,y+.03],[.025,y+.05],[.025,y+.27],[.05,y+.3],[.07,y+.35],[.15,y+.38],[.15,y+.44],[.18,y+.46],[.18,y+.5],[-.2,y+.56]])});lid(Q(-.18),y+.555);
    col(P(s-h,e-h),P(s+h,e-h));col(P(s+h,e-h),P(s+h,e+h));col(P(s+h,e+h),P(s-h,e+h));col(P(s-h,e+h),P(s-h,e-h));if(o.lamp)lantern(s,e,y+.55)}
  const lat=(s,e,pr,n=10)=>B.lathe(...P(s,e),pr,n);
  // scrolled iron standard with a four-sided lantern and a gilt crown
  function lantern(s,e,y){mt(MAT.PLAIN,IRON);lat(s,e,[[.13,y-.02],[.13,y+.04],[.06,y+.07],[.035,y+.16],[.055,y+.3],[.03,y+.36],[.03,y+.62],[.06,y+.68],[.05,y+.74],[0,y+.74]],8);
    const scroll=(a,w)=>{const c=Math.cos(a),q=Math.sin(a),pt=(r,h)=>{const p=P(s,e);return[p[0]+c*r,p[1]+q*r,y+h]},V=[];if(low)V.push([.05,.5],[.24,.36],[.3,.14],[.16,.03],[.07,.16]);else{for(let i=0;i<=14;i++){const t=i/14*PI*2.35,r=.145*(1-.62*i/14);V.push([.19-Math.cos(t+2.4)*r,.15+Math.sin(t+2.4)*r*1.05])}V.unshift([.05,.52],[.12,.5])}
      for(let i=0;i<V.length-1;i++){const A=pt(...V[i]),D=pt(...V[i+1]),l=Math.hypot(V[i+1][0]-V[i][0],V[i+1][1]-V[i][1])||1,t=.016,nr=-(V[i+1][1]-V[i][1])/l*t,nh=(V[i+1][0]-V[i][0])/l*t,o=(p,g,k)=>[p[0]+c*nr*k-q*w*g,p[1]+q*nr*k+c*w*g,p[2]+nh*k];const qd=(a,b,d,f,n)=>{const I=[a,b,d,f].map(p=>B.v(p[0],p[1],p[2],n[0],n[1],n[2],0,0,1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])};
        for(const g of[1,-1])qd(o(A,g,-1),o(D,g,-1),o(D,g,1),o(A,g,1),[-q*g,c*g,0]);for(const k of[1,-1])qd(o(A,-1,k),o(D,-1,k),o(D,1,k),o(A,1,k),[c*nr/t*k,q*nr/t*k,nh/t*k])}};
    const a0=Math.atan2(.86881,.49514);for(let i=0;i<4;i++)scroll(a0+i*PI/2,.011);
    // the lantern: square, wider at the top
    const S=(r)=>[[-r,-r],[r,-r],[r,r],[-r,r]].map(([a,b])=>P(s+a,e+b)),y0=y+.76,y1=y+1.24,Q0=S(.145),Q1=S(.215);
    for(let i=0;i<4;i++){const a=Q0[i],b=Q0[(i+1)%4],c=Q1[(i+1)%4],d=Q1[i],F=new Frame([a,b]),n=[F.nx,F.ny,-.14],q=(p0,p1,p2,p3)=>{const I=[p0,p1,p2,p3].map(p=>B.v(p[0],p[1],p[2],...n,0,0,1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])},L=(t,u,k)=>[(a[0]*(1-t)+b[0]*t)*(1-u)+(d[0]*(1-t)+c[0]*t)*u+(F.nx||0)*k,(a[1]*(1-t)+b[1]*t)*(1-u)+(d[1]*(1-t)+c[1]*t)*u+(F.ny||0)*k,y0+(y1-y0)*u];
      B.flag=6;B.emis=70;B.c=[238,232,214];B.m=MAT.PLAIN;q(L(0,0,0),L(1,0,0),L(1,1,0),L(0,1,0));mt(MAT.PLAIN,IRON);for(const[t0,t1,u0,u1]of[[0,.09,0,1],[.91,1,0,1],[0,1,0,.05],[0,1,.94,1],...(low?[]:[[.47,.53,0,1]])])q(L(t0,u0,.008),L(t1,u0,.008),L(t1,u1,.008),L(t0,u1,.008))}
    lid(S(.15),y0,-1);run(S(.215),[[0,y1-.01],[.035,y1+.01],[.035,y1+.04],[-.1,y1+.13],[-.14,y1+.15],[-.14,y1+.24]]);lat(s,e,[[.09,y1+.2],[.1,y1+.24],[.06,y1+.27],[0,y1+.27]],8);
    mt(MAT.PLAIN,[222,172,64]);lat(s,e,[[.05,y1+.26],[.075,y1+.3],[.085,y1+.37],[.05,y1+.4],[.055,y1+.44],[.02,y1+.49],[.03,y1+.52],[0,y1+.56]],8);ctx.glow.push([...P(s,e),y+1,1.1])}
  // a street lamp of the gas pattern: fluted post, ladder bar with scrolls, six-sided lantern under a little crown
  function street(s,e){hi(s);const g=ctx.GH(...P(s,e)),n=low?6:10;mt(MAT.PLAIN,IRON);lat(s,e,low?[[.16,g-.1],[.16,g+.18],[.1,g+.3],[.085,g+.8],[.05,g+.9],[.04,g+2.55],[.07,g+2.62],[.1,g+2.72]]:[[.17,g-.1],[.17,g+.12],[.15,g+.16],[.15,g+.24],[.11,g+.3],[.1,g+.36],[.095,g+.74],[.12,g+.78],[.12,g+.82],[.07,g+.88],[.055,g+.95],[.055,g+1.6],[.07,g+1.62],[.07,g+1.65],[.048,g+1.68],[.038,g+2.4],[.06,g+2.43],[.06,g+2.47],[.035,g+2.5],[.035,g+2.58],[.07,g+2.64],[.1,g+2.72]],n);
    for(const k of[-1,1]){strip([[...P(s,e+k*.03),g+2.45],[...P(s,e+k*.36),g+2.45]],.011);if(!low){const V=[];for(let i=0;i<=9;i++){const t=i/9*PI*1.8,q=.055*(1-.55*i/9);V.push([...P(s,e+k*(.30-Math.sin(t)*q)),g+2.395-.0*i+Math.cos(t)*q])}strip(V,.007);strip([[...P(s,e+k*.05),g+2.28],[...P(s,e+k*.14),g+2.38],[...P(s,e+k*.24),g+2.44]],.008)}}
    const S=r=>Array.from({length:6},(_,i)=>{const a=-i*PI/3+.3;return[P(s,e)[0]+Math.cos(a)*r,P(s,e)[1]+Math.sin(a)*r]}).reverse(),y0=g+2.74,y1=g+3.2,A=S(.105),D=S(.2);
    for(let i=0;i<6;i++){const a=A[i],b=A[(i+1)%6],c=D[(i+1)%6],d=D[i],F=new Frame([a,b]),qd=(t0,t1,u0,u1,k)=>{const v=(t,u)=>{const m=[0,1].map(j=>(a[j]*(1-t)+b[j]*t)*(1-u)+(d[j]*(1-t)+c[j]*t)*u);return B.v(m[0]+F.nx*k,m[1]+F.ny*k,y0+(y1-y0)*u,F.nx,F.ny,-.2,0,0,1/2048,1/2048,1)};const I=[v(t0,u0),v(t1,u0),v(t1,u1),v(t0,u1)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])};B.m=MAT.PLAIN;B.flag=6;B.emis=70;B.c=[236,230,212];qd(0,1,0,1,0);mt(MAT.PLAIN,IRON);qd(0,.1,0,1,.006);qd(.9,1,0,1,.006);qd(0,1,0,.06,.006);qd(0,1,.93,1,.006)}
    run(S(.2),low?[[0,y1-.01],[.03,y1+.02],[-.12,y1+.16]]:[[0,y1-.01],[.03,y1],[.035,y1+.03],[0,y1+.05],[-.09,y1+.13],[-.11,y1+.16]]);lat(s,e,[[.09,y1+.15],[.1,y1+.2],[.07,y1+.23],[.075,y1+.27],[.03,y1+.3],[.045,y1+.35],[.012,y1+.38],[0,y1+.46]],low?6:8);ctx.glow.push([...P(s,e),y0+.25,1.1]);col(P(s-.1,e),P(s+.1,e))}
  // double gates, panelled, their top line sagging to the middle
  function leaves(a,z,y1,sag){const e=4.5,F=new Frame([P(a,e),P(z,e)]),H=new Frame([P(z,e+.09),P(a,e+.09)]),g=G((a+z)/2,4.3)+.03,n=low?6:18,L=F.L;F.R=H.R=null;const top=s=>y1-sag*(1-((2*s/L-1)**2)),BK=[17,18,19];hi((a+z)/2);mt(MAT.PLAIN,BK);for(const q of[F,H])for(let i=0;i<n;i++){const s=L*i/n,t=L*(i+1)/n;B.q(q,[s,g,0],[t,g,0],[t,top(t),0],[s,top(s),0],[0,0,1]);if(q===F)B.q(F,[s,top(s),0],[t,top(t),0],[t,top(t),-.09],[s,top(s),-.09],[0,1,0],'t')}
    const w=L/2;mt(MAT.PLAIN,sh(BK,.5));B.box(F,w-.01,w+.01,g,top(w),0,.006,'f');for(const s0 of[0,w])for(const k of[0,1]){const a0=s0+.16+k*(w/2-.06),a1=a0+w/2-.26;for(const[y0,yt]of[[g+.16,g+.3],[g+.42,g+1.55],[g+1.72,g+2.35],[g+2.5,Math.min(top(a0),top(a1))-.14]]){if(yt-y0<.08)continue;mt(MAT.PLAIN,sh(BK,.6));B.box(F,a0-.025,a1+.025,y0-.025,yt+.025,0,.006,'f');mt(MAT.PLAIN,sh(BK,1.25));B.box(F,a0,a1,y0,yt,0,.035,'flrtb')}}
    mt(MAT.PLAIN,BK);for(const s0 of[.0,w+.012])B.box(F,s0,s0+w-.012,g+1.56,g+1.7,0,.02,'ftb');col(P(a,e),P(z,e))}
  // short wall with a doorway, from the residence to the first pier
  function postern(s0,s1,y,d0,d1,dt){hi(s0);const e=3.95,F=fr(P(s0,e),P(s1,e),7,11),H=fr(P(s1,e+.4),P(s0,e+.4),7,11),g=G(s0)-.2,a=d0-s0,z=d1-s0;big(()=>{br(.98);B.panel(F,0,a,g,y);B.panel(F,z,F.L,g,y);B.panel(F,a,z,dt,y);B.panel(H,0,F.L-z,g,y);B.panel(H,F.L-a,F.L,g,y);B.panel(H,F.L-z,F.L-a,dt,y);mt(MAT.STUCCO,sh(COPE,.9));for(const q of[F,H])B.mould(q,0,q.L,[[0,y-.02],[.05,y-.02],[.05,y+.05],[-.2,y+.08]])});
    mt(MAT.PLAIN,[226,224,216]);B.box(F,a,a+.07,g,dt,-.2,-.02,'fr');B.box(F,z-.07,z,g,dt,-.2,-.02,'fl');B.box(F,a,z,dt-.07,dt,-.2,-.02,'fb');mt(MAT.PLAIN,[20,22,25]);B.panel(F,a+.07,z-.07,g,dt-.07,-.16);B.panel(H,F.L-z,F.L-a,g,dt,-.15);mt(MAT.PLAIN,[28,31,35]);const w=(z-a-.14)/2;for(const k of[0,1])for(const[y0,y1]of[[g+.35,g+1.1],[g+1.25,dt-.2]])B.box(F,a+.07+k*w+.09,a+.07+(k+1)*w-.06,y0,y1,-.16,-.135,'flrtb');col(P(s0,e),P(s1,e))}
  function stoneGuard(s){hi(s);mt(MAT.STUCCO,sh(STONE,1.05));const g=G(s)-.1;bx(s-.03,4.3,.11,.16,g,10.3,'flrbu');lat(s-.1,3.84,[[.17,g],[.18,g+.2],[.15,g+.32],[.08,g+.4],[0,g+.42]],low?6:10)}
  // the whole line
  street(19.96,-2.18);street(-4.95,-2.8);street(57.0,2.0);
  const M0=AX-3.0,M1=AX+3.0,T=62.4;
  postern(18.76,21.72,10.68,19.36,20.36,9.95);pier(22.27,{lamp:1});leaves(22.82,26.05,10.68,.3);pier(26.6,{lamp:1});stoneGuard(23.02);
  length(27.15,29.2,10.58,{ends:'z'});
  // the ramp where the coping steps down
  {hi(29.5);const n=low?3:8,F=fr(P(29.2,W0),P(29.95,W0),7,11,0,0,0),H=fr(P(29.95,W1),P(29.2,W1),7,11,0,0,0),f=t=>10.23+.35*(1-t)*(1-t),g=G(29.5)-.25;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,s=a*F.L,t=b*F.L;br();B.q(F,[s,g,0],[t,g,0],[t,f(b),0],[s,f(a),0],[0,0,1]);br(.9);B.q(H,[H.L-t,g,0],[H.L-s,g,0],[H.L-s,f(a),0],[H.L-t,f(b),0],[0,0,1]);mt(MAT.STUCCO,COPE);B.q(F,[s,f(a)-.02,.07],[t,f(b)-.02,.07],[t,f(b)+.06,.07],[s,f(a)+.06,.07],[0,0,1]);B.q(F,[s,f(a)+.06,.07],[t,f(b)+.06,.07],[t,f(b)+.1,-.53],[s,f(a)+.1,-.53],[.3,.95,0],'t')}}
  length(29.95,M0,10.38,{ends:'z'});length(M1,T-4.9,10.38,{ends:'a'});
  postern(T-4.9,T-3.25,10.3,T-4.55,T-3.65,9.7);pier(T-2.7,{y:10.95});leaves(T-2.15,T+1.1,10.45,.28);pier(T+1.65,{y:10.95});stoneGuard(T-1.95);length(T+2.2,112,10.3,{});
  {const a=P(112,W0),b=[-942.6,-630.2];if(Math.hypot(a[0]-b[0],a[1]-b[1])>.3)col(a,b)}
  // ------------------------------------------------ the memorial
  const S=s=>AX+s,bz=(k=1,g=0)=>mt(MAT.PLAIN,BZ.map((v,i)=>Math.min(255,(v+(GR[i]-v)*g*.8)*k)));hi(AX);
  // one pass along the front for a line given on the north half, mirrored to the south
  const both=Q=>[...Q.map(([s,e])=>P(S(s),e)),...Q.slice().reverse().filter(q=>q[0]<-.001).map(([s,e])=>P(S(-s),e))];
  // granite
  {const gr=(k=1)=>mt(MAT.GRANITE,sh(GRAN,k)),g=G(AX)-.35,Q=both([[-3.1,5.9],[-3.1,4.3],[-2.95,4.05]]);big(()=>{gr();run(Q,[[0,g],[0,8.11],[-.03,8.14],[-.5,8.14]],{open:1})});mt(MAT.PLAIN,[92,76,70]);const F=new Frame([P(S(-3),4.05),P(S(3),4.05)]);F.R=null;for(const s of[-1.27,1.27])B.box(F,3+s-.006,3+s+.006,g,8.12,0,.003,'f');mt(MAT.PLAIN,[208,178,166]);B.box(F,3-.83,3+.83,7.83,8.07,0,.012,'flrtb');const c=[96,74,66];sign(B,F,3-.4,3+.4,7.965,8.045,.016,ctx.txt('FAITH. HOPE. LOVE.','serif'),c);sign(B,F,3-.79,3+.79,7.855,7.935,.016,ctx.txt('THE GUIDING VIRTUES OF QUEEN ALEXANDRA','serif'),c);B.R=null;
    col(P(S(-3.1),4.1),P(S(3.1),4.1));col(P(S(3.1),4.1),P(S(3.1),6));col(P(S(3.1),6),P(S(-3.1),6));col(P(S(-3.1),6),P(S(-3.1),4.1))}
  // moulded bronze plinth, breaking forward under the piers and the group; green where the rain runs
  const PL=[[-2.95,5.9],[-2.86,4.58],[-2.56,4.28],[-2.06,4.28],[-1.94,4.4],[-1.47,4.4],[-1.34,4.27]],PQ=both(PL);
  {const pr=low?[[.17,8.13],[.17,8.2],[.1,8.24],[.22,8.3],[.22,8.37],[.085,8.46],[.02,8.72]]:[[.17,8.13],[.18,8.16],[.17,8.18],[.14,8.19],[.12,8.22],[.13,8.25],[.17,8.27],[.21,8.285],[.235,8.31],[.235,8.345],[.215,8.37],[.19,8.38],[.19,8.392],[.15,8.405],[.115,8.43],[.1,8.455],[.085,8.46],[.085,8.53],[.095,8.535],[.095,8.55],[.065,8.56],[.045,8.58],[.04,8.6],[.05,8.605],[.05,8.62],[.02,8.63],[.02,8.69],[.035,8.7],[.035,8.72]],g=[0,.05,.1,0,0,0,.1,.3,.55,.75,.6,.5,.55,.6,.5,.3,.2,.1,.3,.5,.45,.35,.3,.35,.5,.2,.25,.5];
    for(let i=0;i<pr.length-1;i++){bz(1,low?.35:g[i]??.2);run(PQ,[pr[i],pr[i+1]],{open:1})}bz(1,.35);lid(PQ,8.72);lid(both([[-3.0,5.9],[-3.0,4.5],[-2.7,4.14],[-1.3,4.12]]),8.14,-1);{const F=new Frame([P(S(3.1),5.9),P(S(-3.1),5.9)]);F.R=null;bz(.8);B.panel(F,.13,6.07,8.13,8.72);mt(MAT.GRANITE,sh(GRAN,.9));B.panel(F,0,6.2,G(AX)-.35,8.14)}
    const F=new Frame([P(S(-1.34),4.27),P(S(1.34),4.27)]);F.R=null;const c=[120,132,126];sign(B,F,1.34-.2,1.34+.2,8.635,8.685,.024,ctx.txt('QUEEN ALEXANDRA','serif'),c);sign(B,F,1.34-.36,1.34+.36,8.47,8.52,.089,ctx.txt("A TRIBUTE OF THE EMPIRE'S LOVE",'serif'),c);sign(B,F,1.34-.97,1.34-.85,8.47,8.52,.089,ctx.txt('1844','serif'),c);sign(B,F,1.34+.85,1.34+.97,8.47,8.52,.089,ctx.txt('1925','serif'),c);B.R=null}
  // a small turned post
  const TP=[[.34,0],[.34,.06],[.2,.1],[.3,.16],[.16,.24],[.28,.34],[.16,.42],[.3,.5],[.34,.56],[.2,.62],[.3,.7],[.12,.8],[.16,.86],[0,1]];
  const post=(s,e,r,y0,y1,pr=TP,n=low?4:6)=>lat(S(s),e,(low?pr.filter((_,i)=>i%2===0||i===pr.length-1):pr).map(([a,b])=>[a*r*2.6,y0+(y1-y0)*b]),n);
  const FIN=[[.5,0],[.5,.12],[.28,.2],[.28,.42],[.55,.5],[.3,.58],[.42,.7],[.15,.84],[.2,.88],[0,1]],DROP=[[.0,0],[.4,.12],[.55,.3],[.3,.42],[.6,.55],[.6,.72],[.4,.8],[.4,1]];
  // reeded panel let into a face
  const reeds=(F,a,z,y0,y1,d=.0,n=4)=>{const t=(z-a);bz(.72);B.box(F,a,z,y0,y1,d,d+.002,'f');bz(1.12,.06);const m=.018;B.box(F,a,a+m,y0,y1,d,d+.022,'flr');B.box(F,z-m,z,y0,y1,d,d+.022,'flr');B.box(F,a,z,y0,y0+m,d,d+.022,'ft');B.box(F,a,z,y1-m,y1,d,d+.022,'fb');if(!low)for(let i=0;i<n;i++){const s=a+m+(t-2*m)*(i+.5)/n,w=(t-2*m)/n*.34;B.q(F,[s-w,y0+.04,d+.002],[s,y0+.05,d+.02],[s,y1-.05,d+.02],[s-w,y1-.04,d+.002],[-.6,0,.8]);B.q(F,[s,y0+.05,d+.02],[s+w,y0+.04,d+.002],[s+w,y1-.04,d+.002],[s,y1-.05,d+.02],[.6,0,.8])}};
  const reed=(F,a,z,y0,y1,d=.03,n=low?3:7)=>{}; // (kept flat: the faces carry their own reeds)
  void reed;
  function lampPier(g){const s=2.302*g,e=4.655,c=S(s),pt=(h,k)=>oct(c,e,h,k);hi(c);
    // pedestal with panels
    bz(1,.12);run(pt(.4,.17),[[.03,8.72],[.03,8.77],[0,8.8],[0,9.05],[.02,9.06],[.02,9.09],[-.04,9.13]]);run(pt(.4,.17),null,{f:(F,i)=>{if(i===2||i===0||i===4)reeds(F,.08,F.L-.08,8.83,9.02,.001,3)}});
    // shaft: reeded faces with raised angles
    bz();run(pt(.36,.165),[[0,9.1],[0,11.14]]);run(pt(.36,.165),null,{f:(F,i)=>{const q=i%2?.03:.05;if(i===5||i===7||i===6){return}reeds(F,q,F.L-q,9.2,11.08,.001,i%2?2:5);if(!low){bz(1.1);B.box(F,-.012,.012,9.14,11.12,-.01,.012,'flr')}}});
    // neck: rolls, a reeded band, rolls, turned drops, then the swelling foot of the lantern
    bz(1.05,.1);run(pt(.36,.165),low?[[0,11.13],[.05,11.17],[.02,11.22],[.02,11.36],[.06,11.42],[.0,11.46],[0,11.6],[.05,11.66],[.1,11.72],[.1,11.78],[.04,11.84]]:[[0,11.12],[.03,11.13],[.05,11.155],[.03,11.18],[.015,11.19],[.015,11.33],[.035,11.34],[.05,11.365],[.03,11.39],[.05,11.41],[.06,11.43],[.03,11.455],[0,11.46],[0,11.6],[.03,11.61],[.05,11.64],[.06,11.66],[.1,11.68],[.115,11.715],[.1,11.75],[.07,11.765],[.07,11.79],[.05,11.81],[.05,11.84]]);
    {const Q=pt(.385,.17);for(let i=0;i<8;i++){const a=Q[i],b=Q[(i+1)%8],n=low?1:2;for(let j=0;j<n;j++){const t=(j+.5)/n;B.lathe(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(low?[[0,0],[.5,.3],[.3,1]]:DROP).map(([r,h])=>[r*.05,11.46+.15*h]),low?4:6)}}}
    // lantern: posts at the cut corners, glass on the four wide sides, all leaning outward
    const q0=pt(.41,.2),q1=pt(.455,.215),y0=11.84,y1=12.4,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    for(let i=0;i<8;i++){const a=q0[i],b=q0[(i+1)%8],d=q1[i],f=q1[(i+1)%8],F=new Frame([a,b]),n=[F.nx,F.ny,-.08],qd=(t0,t1,u0,u1,k)=>{const v=(t,u)=>{const p=mix(mix(a,b,t),mix(d,f,t),u);return B.v(p[0]+F.nx*k,p[1]+F.ny*k,y0+(y1-y0)*u,...n,t*.5,u*.5,1/2048,1/2048,1)};const I=[v(t0,u0),v(t1,u0),v(t1,u1),v(t0,u1)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])};
      if(i%2){bz();qd(0,1,0,1,0);bz(1.15,.05);qd(.34,.66,.04,.2,.02);qd(.38,.62,.2,.8,.03);qd(.3,.7,.8,.94,.03);if(!low){bz(.8);qd(.1,.3,.05,.95,.004);qd(.7,.9,.05,.95,.004)}}
      else{B.m=MAT.PLAIN;B.flag=6;B.emis=34;B.c=[122,134,124];qd(.12,.88,.06,.95,-.03);bz(1.05);qd(0,.14,0,1,0);qd(.86,1,0,1,0);qd(.14,.86,0,.07,0);qd(.14,.86,.94,1,0);if(!low){bz(.6);qd(.14,.17,.07,.94,-.012);qd(.83,.86,.07,.94,-.012)}}}
    ctx.glow.push([...P(c,e),12.1,.9]);
    // roof: cornice, stepped and swept tiers
    bz(1.08,.12);run(pt(.455,.215),low?[[0,12.38],[.09,12.44],[.09,12.5],[.0,12.62],[-.2,12.82]]:[[0,12.38],[.02,12.4],[.05,12.42],[.08,12.43],[.1,12.455],[.1,12.49],[.075,12.505],[.06,12.53],[.03,12.55],[.03,12.57],[.05,12.58],[.05,12.6],[.0,12.64],[-.05,12.7],[-.08,12.72],[-.08,12.74],[-.14,12.77],[-.2,12.83]]);
    // upper stage: a small open crown on a panelled drum
    run(pt(.2,.1),low?[[.05,12.8],[-.05,12.9],[-.05,13.1],[0,13.12],[0,13.18]]:[[.06,12.81],[.06,12.83],[0,12.86],[-.03,12.9],[-.05,12.96],[-.05,13.1],[-.01,13.115],[.01,13.14],[.01,13.17],[-.02,13.18]]);run(pt(.2,.1),[[.03,13.06],[.055,13.065],[.055,13.1],[.03,13.105]]);
    lat(c,e,[[.15,13.17],[.085,13.25],[.06,13.35],[.04,13.48],[.025,13.55],[.05,13.57],[.025,13.6],[.05,13.64],[.055,13.67],[.03,13.71],[.015,13.74],[.03,13.77],[.012,13.8],[0,13.83]],8);
    {const Q=pt(.245,.13),R=pt(.37,.185),V=pt(.5,.24);for(let i=0;i<8;i++){B.lathe(...Q[i],FIN.map(([r,h])=>[r*.055,12.98+.38*h]),low?4:6);if(low&&i%2)continue;B.lathe(...R[i],FIN.map(([r,h])=>[r*.08,12.72+.36*h]),low?4:6);
        // curled stays from the eaves to the drum
        if(!low)strip([[...V[i],12.66],[...mix(V[i],R[i],.5),12.67],[...R[i],12.72],[...mix(R[i],Q[i],.45),12.84],[...mix(R[i],Q[i],.85),13.0],[...Q[i],13.1]],.014)}}
    // turned posts standing free at the foot, either side
    bz(1.1,.1);for(const k of[-.285,.3]){post(2.302*g+k*g,4.37,.032,8.76,9.24)}bz(1,.1);for(const k of[-.285,.3])bx(S(2.302*g+k*g),4.37,.055,.05,8.7,8.79,'flrbu')}
  // a square rod bent through points
  function strip(Q,t,w=t){for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1,u=d.map(v=>v/l);let x=[-u[1],u[0],0],m=Math.hypot(x[0],x[1]);if(m<.05){x=[1,0,0];m=1}x=x.map(v=>v/m);const y=[u[1]*x[2]-u[2]*x[1],u[2]*x[0]-u[0]*x[2],u[0]*x[1]-u[1]*x[0]],c=(p,i,j)=>[0,1,2].map(k=>p[k]+x[k]*i*w+y[k]*j*t);for(const[p,q,n]of[[[-1,-1],[1,-1],y.map(v=>-v)],[[1,-1],[1,1],x],[[1,1],[-1,1],y],[[-1,1],[-1,-1],x.map(v=>-v)]]){const I=[c(a,...p),c(a,...q),c(b,...q),c(b,...p)].map(r=>B.v(r[0],r[1],r[2],n[0],n[1],n[2],0,0,1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}}
  lampPier(-1);lampPier(1);hi(AX);
  // strips of bronze between the piers and the brick, with a pierced crest
  for(const g of[-1,1]){const a=S(Math.min(2.64*g,3.0*g)),F=new Frame([P(a,4.72),P(a+.36,4.72)]),H=new Frame([P(a+.36,4.78),P(a,4.78)]);F.R=H.R=null;bz(.95);B.panel(F,0,.36,8.14,10.02);B.panel(H,0,.36,8.14,10.02);for(const k of[.07,.18,.29]){bz(1.15,.05);B.box(F,k-.02,k+.02,8.2,9.96,0,.03,'flr')}bz(1.1);B.box(F,0,.36,10,10.07,-.06,.05,'flrtb');B.box(F,.04,.32,9.9,10,0,.06,'flrb');crest(F,.02,.34,10.07,10.58,1);}
  // pierced work: interlacing stems drawn as thin strips, doubled at the back
  function crest(F,a,z,y0,y1,nx){const w=(z-a)/nx,q=(x0,h0,x1,h1,t)=>{const l=Math.hypot(x1-x0,h1-h0)||1,nx_=-(h1-h0)/l*t,nh=(x1-x0)/l*t;B.q(F,[x0-nx_,h0-nh,.014],[x1-nx_,h1-nh,.014],[x1+nx_,h1+nh,.014],[x0+nx_,h0+nh,.014],[0,0,1]);B.q(F,[x1-nx_,h1-nh,-.014],[x0-nx_,h0-nh,-.014],[x0+nx_,h0+nh,-.014],[x1+nx_,h1+nh,-.014],[0,0,-1]);if(!low){B.q(F,[x0+nx_,h0+nh,.014],[x1+nx_,h1+nh,.014],[x1+nx_,h1+nh,-.014],[x0+nx_,h0+nh,-.014],[nx_/t,nh/t,0],'t');B.q(F,[x0-nx_,h0-nh,.014],[x1-nx_,h1-nh,.014],[x1-nx_,h1-nh,-.014],[x0-nx_,h0-nh,-.014],[-nx_/t,-nh/t,0],'t')}},H=y1-y0;
    bz(1.15);for(const[x0,x1,h0,h1]of[[a,z,y0,y0+.022],[a,z,y1-.022,y1],[a,a+.018,y0,y1],[z-.018,z,y0,y1]])for(const d of[1,-1])B.q(F,...(d>0?[[x0,h0,.016],[x1,h0,.016],[x1,h1,.016],[x0,h1,.016]]:[[x1,h0,-.016],[x0,h0,-.016],[x0,h1,-.016],[x1,h1,-.016]]),[0,0,d]);
    for(let i=0;i<nx;i++){const c=a+w*(i+.5);for(const g of[-1,1]){if(low){q(c,y0,c+g*w*.45,y0+H*.5,.014);q(c+g*w*.45,y0+H*.5,c,y1,.014);continue}
      // a stem springing from the foot, curling out and back into a volute, and its mirror from the head
      for(const v of[1,-1]){const Y=h=>v>0?y0+H*h:y1-H*h;let p=null;const pts=[[0,.02],[.1,.1],[.3,.17],[.42,.3],[.38,.45],[.24,.5],[.13,.42],[.16,.31],[.25,.3]];for(const[x,h]of pts){const t=[c+g*w*x,Y(h)];if(p)q(...p,...t,.0085);p=t}q(c+g*w*.1,Y(.1),c+g*w*.02,Y(.3),.007);q(c+g*w*.4,Y(.34),c+g*w*.48,Y(.2),.006)}}
      q(c,y0,c,y1,.008);if(!low){q(c-w*.1,y0+H/2,c,y0+H*.62,.012);q(c,y0+H*.62,c+w*.1,y0+H/2,.012);q(c+w*.1,y0+H/2,c,y0+H*.38,.012);q(c,y0+H*.38,c-w*.1,y0+H/2,.012)}}}
  // the screen: canted wings to the back wall, all three sides with the same head
  const SL=[[-1.93,4.78],[-1.12,5.78],[1.12,5.78],[1.93,4.78]].map(([s,e])=>P(S(s),e)),bar=(pr,k=1,g=.08)=>{bz(k,g);run(SL,pr,{open:1});run(SL.slice().reverse(),pr.map(([d,h])=>[d,h]),{open:1})};
  const T2=.05,hm=(y,a)=>a.map(([d,h])=>[d+T2,y+h]);
  bar(hm(12.42,low?[[-.05,0],[.05,.05],[.05,.14],[.09,.2],[.09,.27],[-.05,.3]]:[[-.05,0],[0,0],[.03,.02],[.03,.05],[.01,.06],[.01,.1],[.03,.12],[.045,.14],[.03,.155],[.05,.17],[.075,.2],[.095,.22],[.095,.25],[.07,.26],[.07,.275],[-.05,.3]]),1.1,.14);
  bar(hm(12.255,[[-.05,0],[0,0],[0,.03],[-.05,.03]]));bar(hm(11.79,[[-.05,0],[0,0],[0,.03],[-.05,.03]]));bar(hm(11.58,low?[[-.05,0],[.06,.05],[.06,.1],[-.05,.12]]:[[-.05,0],[.01,0],[.03,.02],[.03,.035],[.06,.05],[.07,.07],[.06,.09],[.03,.1],[.03,.115],[-.05,.12]]),1.1,.12);
  const along=(i,t)=>[SL[i][0]+(SL[i+1][0]-SL[i][0])*t,SL[i][1]+(SL[i+1][1]-SL[i][1])*t],BB=[[.5,0],[.5,.1],[.25,.2],[.6,.5],[.45,.72],[.2,.8],[.5,.9],[.5,1]],BL=[[.4,0],[.6,.5],[.4,1]];
  for(const i of[0,1,2]){const n=i===1?(low?9:17):(low?5:9),L=i===1?2.24:1.287;for(let j=0;j<n;j++){const p=along(i,(j+.5)/n);bz(1.08);B.lathe(...p,(low?BL:BB).map(([r,h])=>[r*.075,12.285+.14*h]),low?4:6);B.lathe(...p,(low?BL:BB).map(([r,h])=>[r*.05,11.69+.11*h]),low?4:6)}
    // pierced panels and the posts between them
    const F=new Frame([SL[i],SL[i+1]]),nP=i===1?4:1,w=L/nP;F.R=null;for(let j=0;j<nP;j++)crest(F,w*j+.05,w*(j+1)-.05,11.82,12.255,i===1?2:3);for(let j=0;j<=nP;j++){const s=Math.min(L-.03,Math.max(.03,w*j));bz();B.box(F,s-.032,s+.032,11.69,12.43,-.045,.045,'flr');const H=new Frame([SL[i+1],SL[i]]);H.R=null;B.panel(H,L-s-.032,L-s+.032,11.69,12.43,.045)}}
  // wings below: tall bars, knotted half-way, turned heads; a moulded bench under them
  for(const i of[0,2]){const n=7;for(let j=0;j<n;j++){const p=along(i,(j+.62)/(n+.24));bz(1.05,.1*(j%2));B.lathe(...p,low?[[.026,9.82],[.02,11.58]]:[[.03,9.8],[.03,10.35],[.019,10.5],[.019,10.9],[.04,10.93],[.045,11.0],[.03,11.05],[.04,11.09],[.018,11.12],[.018,11.36],[.035,11.39],[.018,11.43],[.03,11.48],[.03,11.58]],low?4:6)}
    bz(1.05,.18);const Q=[SL[i],SL[i+1]];for(const q of[Q,Q.slice().reverse()])run(q,[[.16,9.4],[.16,9.62],[.19,9.64],[.19,9.67],[.12,9.69],[.1,9.73],[.06,9.76],[.06,9.8],[-.06,9.82]],{open:1});bz(.9);for(const q of[Q,Q.slice().reverse()])run(q,[[.1,8.72],[.1,9.4],[.16,9.41]],{open:1})}
  // pedestals in the angles between the piers and the group
  for(const g of[-1,1]){hi(S(1.6*g));const c=S(1.66*g);bz(1,.14);const Q=(h,e0,e1)=>[[-h,e0],[h,e0],[h,e1],[-h,e1]].map(([s,e])=>P(c+s,e));const a=Q(.17,4.42,5.2);run(a,[[.03,8.72],[.03,8.76],[.01,8.79],[.01,9.02],[.03,9.04],[.03,9.07],[0,9.1],[0,9.55],[.02,9.57],[.05,9.6],[.05,9.63],[.02,9.65]]);lid(Q(.16,4.43,5.2),9.65);const F=new Frame([a[0],a[1]]);F.R=null;reeds(F,.04,.3,8.82,9.0,.012,3);reeds(F,.035,.305,9.14,9.52,.001,4);
    const d=S(1.33*g),b=[[-.2,4.82],[.2,4.82],[.2,5.7],[-.2,5.7]].map(([s,e])=>P(d+s,e));run(b,[[.02,8.72],[.02,8.94],[.04,8.96],[0,9.0],[0,9.46],[.04,9.49],[.04,9.53],[0,9.55]]);lid(b,9.55);const H=new Frame([b[0],b[1]]);H.R=null;reeds(H,.05,.35,8.77,8.92,.021,4);reeds(H,.04,.36,9.05,9.42,.001,5)}
  // the niche behind the group
  hi(AX);{const F=new Frame([P(S(-1.12),5.72),P(S(1.12),5.72)]),H=new Frame([P(S(1.12),5.86),P(S(-1.12),5.86)]),c=1.12;F.R=H.R=null;bz(.9);B.panel(F,0,2.24,8.72,11.6);B.panel(H,0,2.24,8.72,11.6);B.box(F,0,2.24,8.72,9.3,0,.3,'ft');
    const arc=(m,hw,y0,r,w,d)=>{const n=low?4:10,A=[];for(let i=0;i<=n;i++){const t=PI*(1-i/n);A.push([m+Math.cos(t)*hw,y0+Math.sin(t)*r])}A.unshift([m-hw,9.3]);A.push([m+hw,9.3]);for(let i=0;i<A.length-1;i++){const[a,b]=[A[i],A[i+1]],k=(hw+w)/hw,o=p=>[m+(p[0]-m)*k,p[1]>y0?y0+(p[1]-y0)*(r+w)/r:p[1]],p=o(a),q=o(b),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/l,nh=-(b[0]-a[0])/l;B.q(F,[...a,d],[...b,d],[...q,d],[...p,d],[0,0,1]);B.q(F,[...a,0],[...b,0],[...b,d],[...a,d],[nx,nh,0],'t');B.q(F,[...p,0],[...q,0],[...q,d],[...p,d],[-nx,-nh,0],'t')}};
    for(const[m,hw,y0,r]of[[c-.8,.2,10.72,.17],[c-.27,.2,10.78,.17],[c+.27,.2,10.78,.17],[c+.8,.2,10.72,.17]]){bz(1.12,.06);arc(m,hw,y0,r,.045,.05);arc(m,hw+.045,y0,r+.045,.03,.03);
      // a tree of life in low relief, its strokes read off the photograph: sideways in hundredths of the half-width, down from the head
      if(!low){bz(1.25,.05);const X=q=>m+q[0]*.0046,Y=q=>y0+r-.006-(q[1]-660)*.0046*(y0>10.75?1.03:1);for(const Z of RELIEF)for(const g of Z[0][0]===0&&Z[1][0]===0?[1]:[-1,1])for(let i=0;i<Z.length-1;i++){const a=[m+g*(X(Z[i])-m),Y(Z[i])],b=[m+g*(X(Z[i+1])-m),Y(Z[i+1])],l=Math.hypot(b[0]-a[0],b[1]-a[1]),w=i?.009:.005,v=i+2===Z.length?.003:.009,n=[-(b[1]-a[1])/l,(b[0]-a[0])/l];
        for(const k of[-1,1])B.q(F,[...a,.022],[...b,.022],[b[0]+n[0]*v*k,b[1]+n[1]*v*k,.001],[a[0]+n[0]*w*k,a[1]+n[1]*w*k,.001],[n[0]*k*.75,n[1]*k*.75,.66],k>0===n[1]>0?'f':'s')}}}
    // depressed arch moulding over them
    const n=low?6:16,f=t=>11.06+.14*(1-t*t);for(let i=0;i<n;i++){const a=i/n*2-1,b=(i+1)/n*2-1,x=t=>c+t*1.07;bz(1.15,.12);for(const[h0,d0,h1,d1]of low?[[0,0,.1,.08],[.1,.08,.12,0]]:[[0,0,.02,.05],[.02,.05,.045,.035],[.045,.035,.07,.06],[.07,.06,.09,.085],[.09,.085,.11,.085],[.11,.085,.13,0]])B.q(F,[x(a),f(a)+h0,d0],[x(b),f(b)+h0,d0],[x(b),f(b)+h1,d1],[x(a),f(a)+h1,d1],[0,h1-h0<.025&&d1<d0?1:-.3,.9])}
    // stacked shafts at the angles
    for(const g of[-1,1]){const s=1.14*g,e=5.56,O=(h,y)=>run(oct(S(s),e,h),y);bz(1.05,.1);O(.09,low?[[.05,11.2],[.0,11.3],[0,11.6]]:[[.0,11.18],[.055,11.2],[.055,11.23],[.01,11.27],[.01,11.33],[.035,11.345],[.035,11.365],[0,11.39],[0,11.44],[.025,11.455],[.025,11.475],[-.01,11.5],[-.01,11.55],[.02,11.57],[.02,11.6]]);lid(oct(S(s),e,.14),11.2,-1);for(const k of[-.085,0,.085])lat(S(s+k),e-.05,low?[[.02,10.4],[.02,11.2]]:[[0,10.5],[.03,10.56],[.015,10.6],[.035,10.66],[.02,10.7],[.02,10.95],[.035,10.99],[.018,11.02],[.018,11.1],[.03,11.14],[.03,11.2]],low?4:6);bx(S(s),e+.02,.1,.08,8.9,10.5,'flr')}
    // lidded pedestals that carry the two small saints
    for(const g of[-1,1]){const s=1.145*g,e=4.98,q=(h,pr)=>run(oct(S(s),e,h),pr);bz(1.05,.12);q(.05,low?[[-.05,9.66],[.03,9.8],[.06,9.9],[.02,10],[.01,10.1]]:[[-.045,9.66],[.0,9.68],[.02,9.71],[.0,9.74],[.01,9.78],[.055,9.82],[.055,9.86],[.03,9.875],[.03,9.9],[.07,9.925],[.07,9.95],[.045,9.965],[.045,9.985],[.06,10.0],[.06,10.02],[.02,10.04],[.0,10.08],[.02,10.095],[.02,10.11],[-.02,10.12]]);strip([[...P(S(s),e+.06),9.76],[...P(S(s),e+.3),9.72],[...P(S(s*.99),5.5),9.84]],.022);
      bz(1.1,.05);lat(S(s),e,low?[[.045,10.11],[.03,10.25],[.045,10.36],[.02,10.4],[.028,10.43],[0,10.47]]:[[.05,10.11],[.046,10.15],[.034,10.22],[.028,10.26],[.04,10.3],[.047,10.345],[.04,10.37],[.014,10.385],[.012,10.395],[.024,10.41],[.028,10.43],[.022,10.455],[0,10.465]],low?5:8);if(!low)for(const k of[-1,1])strip([[...P(S(s+k*.042),e),10.36],[...P(S(s+k*.062),e-.01),10.3],[...P(S(s+k*.03),e-.045),10.27]],.011)}}
  // canopies: a corbel spreading to a shelf with turned drops, a tiled ring, a dome with bowed ribs, an open lantern and a spire
  function canopy(s,e,R,y,H,foot,top){const c=S(s),O=(h,pr)=>run(oct(c,e,h),pr);hi(c);bz(.85);const wall=5.72-e;
    // the corbel: eight ribs of a cone leaning back to the wall
    {const a=oct(c,e,R*.96),b=oct(c,5.68,R*.34),n=8;for(let i=0;i<n;i++){const j=(i+1)%n,p=[...b[i],foot],q=[...b[j],foot],r=[...a[j],y],t=[...a[i],y],m=p.map((v,k)=>(v*1.35+t[k])/2.35-(k<2?0:.0)),u=q.map((v,k)=>(v*1.35+r[k])/2.35);m[2]=foot+(y-foot)*.62;u[2]=m[2];for(const Q of[[p,q,u,m],[m,u,r,t]]){const d1=[Q[1][0]-Q[0][0],Q[1][1]-Q[0][1],Q[1][2]-Q[0][2]],d2=[Q[3][0]-Q[0][0],Q[3][1]-Q[0][1],Q[3][2]-Q[0][2]],N=[d1[1]*d2[2]-d1[2]*d2[1],d1[2]*d2[0]-d1[0]*d2[2],d1[0]*d2[1]-d1[1]*d2[0]],l=Math.hypot(...N)||1;bz(i%2?.9:1.05);const I=Q.map(v=>B.v(v[0],v[1],v[2],N[0]/l,N[1]/l,N[2]/l,0,0,1/2048,1/2048,.7));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}
      bz(1.05,.1);const W=R*.42,F=new Frame([P(c-W,5.66),P(c+W,5.66)]);F.R=null;B.mould(F,0,2*W,[[-.06,foot-.28*R],[.0,foot-.2*R],[.04,foot-.16*R],[.04,foot-.06*R],[.1,foot],[.1,foot+.08*R],[.05,foot+.12*R],[.05,foot+.3*R],[.1,foot+.36*R],[.1,foot+.42*R],[0,foot+.5*R]],{m0:0,m1:0})}
    bz(1.1,.16);O(R,low?[[-.02,y],[.03,y+.02],[.03,y+.06],[-.06,y+.08]]:[[-.03,y-.01],[.0,y-.01],[.02,y+.01],[.035,y+.025],[.035,y+.045],[.01,y+.055],[.01,y+.07],[-.05,y+.08]]);lid(oct(c,e,R),y-.008,-1);
    // tiled roll
    bz(1.15,.1);O(R*.9,[[0,y+.07],[.03*R/.5+.005,y+.1],[.02,y+.1+.12*R],[-.07,y+.1+.2*R]]);
    const y2=y+.1+.16*R,yd=y2+H*.24;O(R*.66,low?[[0,y2-.03],[0,y2+H*.08],[-R*.3,yd]]:[[.02,y2-.03],[.02,y2+.02],[0,y2+.03],[-R*.02,y2+H*.06],[-R*.1,y2+H*.13],[-R*.22,y2+H*.19],[-R*.33,yd]]);
    const r=R*.3,y3=yd+H*.26;O(r,[[0,yd-.01],[.02,yd+.01],[.02,yd+.03],[-r*.3,yd+.04],[-r*.3,y3-.03],[.0,y3-.02],[.02,y3],[.02,y3+.02],[-r*.3,y3+.05]]);lat(c,e,[[r*.75,y3+.03],[r*.42,y3+H*.09],[r*.24,y3+H*.17],[r*.14,top-.1*H],[r*.3,top-.085*H],[r*.14,top-.06*H],[r*.28,top-.03*H],[0,top]],low?5:8);
    const A=oct(c,e,R*.96),D=oct(c,e,r*1.25);for(let i=0;i<8;i++){const a=A[i],d=D[i],h=.26*R+.03;
      B.lathe(...a,(low?[[0,0],[.5,.5],[.4,1]]:DROP).map(([q,t])=>[q*R*.11,y-h*1.15+h*1.15*t]),low?4:6);if(low&&i%2)continue;B.lathe(...a,FIN.map(([q,t])=>[q*R*.12,y+.05+(h*1.5)*t]),low?4:6);B.lathe(...d,FIN.map(([q,t])=>[q*R*.1,yd+.0+(y3-yd+H*.1)*t]),low?4:6);
      if(!low){const m=t=>[a[0]+(d[0]-a[0])*t,a[1]+(d[1]-a[1])*t],o=[[.0,y+.1],[-.02,y2+.02],[.08,y2+H*.1],[.32,y2+H*.17],[.55,y2+H*.16],[.8,y2+H*.2],[1,yd+.02]];bz(1.1);strip(o.map(([t,z])=>[...m(t),z]),R*.022)}}}
  canopy(0,5.34,.44,11.7,1.2,11.3,12.86);canopy(-.745,5.5,.21,11.37,.66,11.1,12.06);canopy(.745,5.5,.21,11.37,.66,11.1,12.06);hi(AX);
  // the steps the group sits on, with a grating in front
  {const q=(h,e0,e1)=>[[-h,e0],[h,e0],[h,e1],[-h,e1]].map(([s,e])=>P(S(s),e));bz(1,.18);run(q(.47,4.42,5.4),low?[[0,8.7],[0,8.88],[.05,8.92],[.05,9.02],[-.06,9.04],[-.06,9.14]]:[[0,8.72],[0,8.86],[.02,8.875],[.02,8.89],[.05,8.92],[.065,8.94],[.065,8.965],[.05,8.98],[.03,8.985],[.03,9.005],[.04,9.01],[.04,9.03],[-.03,9.045],[-.05,9.07],[-.05,9.12],[-.03,9.13],[-.03,9.14]]);lid(q(.44,4.45,5.4),9.14);const F=new Frame([P(S(-.45),4.31),P(S(.45),4.31)]);F.R=null;B.q(F,[0,8.72,0],[.9,8.72,0],[.84,8.84,-.1],[.06,8.84,-.1],[0,.6,.8]);for(const g of[0,1])B.q(F,[g?.9:0,8.72,0],[g?.84:.06,8.84,-.1],[g?.84:.06,8.72,-.12],[g?.9:0,8.72,-.12],[g?1:-1,0,0],'s');mt(MAT.PLAIN,[150,156,146]);const m=low?0:16;for(let i=0;i<m;i++){const s=.09+.72*(i+.5)/m;B.q(F,[s-.009,8.74,.0-.012],[s+.009,8.74,-.012],[s+.009,8.825,-.083],[s-.009,8.825,-.083],[0,.6,.8])}}
  if(ctx.statues)ctx.statues.push({k:'qalexandra',fig:1,x:P(AX,4.75)[0],y:P(AX,4.75)[1],h:8.715,hd:240.3,s:1,look:[[.012,.0135,.0145,.5],[.028,.044,.041,.56],0,125]});
  B.R=null}
