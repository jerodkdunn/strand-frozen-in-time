// London Eye: the wheel itself. Rim, spokes, hub, spindle, legs and back-stays; measured from laser heights and lined-up photographs.
import{MAT,rng}from'./builder.js?v=9e65f2b7';
import{PI,cos,sin,abs,max,min,hyp,mix,W,wd,P,ZC,sub,add,cr,un,lerp,mt,WHITE,DARK,STEEL,RED,GREYW,PINK}from'./lm_londoneye_kit.js?v=9e65f2b7';
import{pods,PHASE}from'./lm_londoneye_pod.js?v=9e65f2b7';
export const RO=60.9,RI=55.05,TO=4.1,DA=PI/32,NODE=i=>PHASE+(i-.5)*DA; // 64 cross tubes; a capsule sits between tubes 2k and 2k+1
const CABLE=mt([92,96,102],.25),BAND=mt([128,132,138],.4);
export function wheel(K){rim(K);hub(K);cables(K);legs(K);stays(K);pods(K)}
function rim(K){const{low}=K,N=64,sel=(a,kd)=>K.at(P(a,RO,0),kd);
  for(let i=0;i<N;i++){const a=NODE(i),b=NODE(i+1),m=(a+b)/2,pod=i%2===0,M=(b-a);sel(m);K.c(WHITE);
    const arc=(r,t,rad,n)=>{const k=low?1:2;K.sweep([...Array(k+1)].map((_,j)=>P(mix(a,b,j/k),r,t)),rad,n)};
    for(const t of[-TO,TO])arc(RO,t,.41,8);arc(RI,0,.33,7);
    // cross tube with its bolted ends
    K.tube(P(a,RO,-TO-.35),P(a,RO,TO+.35),.25,7);if(!low){sel(m,'hi');for(const g of[-1,1]){K.turn(P(a,RO,g*(TO+.3)),wd(0,g,0),[[.25,0],[.36,0],[.36,.14],[0,.14]],7)}sel(m)}
    // outer face crossed both ways
    K.tube(P(a,RO-.1,-TO),P(b,RO-.1,TO),.135,5);K.tube(P(a,RO+.05,TO),P(b,RO+.05,-TO),.135,5);
    // sides: from each inner node up to the four outer corners round it
    for(const t of[-TO,TO]){K.tube(P(m,RI,0),P(a,RO,t),.165,5);K.tube(P(m,RI,0),P(b,RO,t),.165,5)}
    // inner node: a welded plate for the spoke
    K.c(WHITE);if(!low){sel(m,'hi');K.ball(P(m,RI,0),.46,.46,.46,6,4);K.bar(P(m,RI-.15,0),P(m,RI-.95,0),.1,.42,wd(0,1,0));K.c(mt([120,124,126],.4));K.bar(P(m-.009,RI-.34,.3),P(m+.009,RI-.34,.3),.12,.3,un(sub(P(m,1,0),P(m,0,0))));sel(m)}
    // running plates the tyres press on, outside the chords
    for(const g of[-1,1]){const t0=g*(TO+.42),t1=g*(TO+.62),k=low?1:2;for(let j=0;j<k;j++){const u=mix(a,b,j/k),v=mix(a,b,(j+1)/k);K.c(mt([150,154,160],.3));const q=(r,t)=>[P(u,r,t),P(v,r,t),P(v,r,t),P(u,r,t)],F=(r0,tA,r1,tB,n)=>{const x=P(u,r0,tA),y=P(v,r0,tA),z=P(v,r1,tB),w=P(u,r1,tB);K.face([x,y,z,w],n)},R=un(sub(P((u+v)/2,1,0),P((u+v)/2,0,0))),I=R.map(x=>-x);F(60.5,t1,61.42,t1,wd(0,g,0));F(60.5,t0,61.42,t0,wd(0,-g,0));F(61.42,t0,61.42,t1,R);F(60.5,t0,60.5,t1,I)}
      if(!low){sel(m,'hi');K.c(WHITE);for(const q of[a,m])K.bar(P(q,RO,g*(TO+.2)),P(q,RO+.1,g*(TO+.5)),.12,.5,un(sub(P(q,1,0),P(q,0,0))));sel(m)}}
    // the river side carries the electricity: five dark busbars in clamps
    {const k=low?1:2;K.c(DARK);if(low)K.c(mt([128,131,136],.3)),K.bar(P(a,60.6,-TO-1),P(b,60.6,-TO-1),.16,.95,un(sub(P(m,1,0),P(m,0,0))),0);else for(let j=0;j<5;j++){const r=60.0+j*.3;for(let e=0;e<k;e++)K.tube(P(mix(a,b,e/k),r,-TO-1.0),P(mix(a,b,(e+1)/k),r,-TO-1.0),low?.07:.055,4)}if(!low){sel(m,'hi');for(const e of[.0,.5]){const q=a+M*e;K.c([26,27,30]);K.bar(P(q,59.8,-TO-1.0),P(q,61.45,-TO-1.0),.1,.17,wd(0,1,0));if(e===0||e===.5){K.c(WHITE);K.bar(P(q,60.6,-TO-.5),P(q,60.6,-TO-.95),.1,.16)}}sel(m)}}
    // a service rail with punched holes runs along the inside, landward of the middle
    {K.c([206,209,212]);const q=low?.18:.16;K.bar(P(a,RO-.55,1.45),P(b,RO-.55,1.45),q,.3,un(sub(P(m,1,0),P(m,0,0))),0);if(!low&&i%64>40){sel(m,'hi');K.c([92,95,98]);for(let e=0;e<6;e++){const u=a+M*(e+.5)/6;K.face([P(u-.0016,RO-.395,1.40),P(u+.0016,RO-.395,1.40),P(u+.0016,RO-.395,1.50),P(u-.0016,RO-.395,1.50)],un(sub(P(u,1,0),P(u,0,0))))}sel(m)}}
    // light strips along the inside of both outer tubes
    K.glow([255,44,150],70);for(const t of[-TO,TO]){const r=RO-.43,e=.09;K.face([P(a,r,t-e),P(b,r,t-e),P(b,r,t+e),P(a,r,t+e)],un(sub(P(m,0,0),P(m,1,0))))}K.c(WHITE);
    if(pod)frame(K,a,b,m)
    else if(!low){sel(m,'hi');K.c(WHITE);for(const t of[-1.3,1.3])K.tube(P(a,RO,t),P(b,RO,t),.07,4)}
  }}
// stool that carries one capsule: two heads standing off the rim, each on two wide legs and two slim ones
function frame(K,a,b,m){const{low}=K,R=63.42;K.at(P(m,RO,0)).c(WHITE);for(const t of[-1.3,1.3]){const g=Math.sign(t),h=P(m,R,t);for(const q of[a,b]){K.tube(P(q,RO+.1,g*TO*.97),h,.15,5,.13);K.tube(P(q,RO+.15,0),h,.085,4)}
    K.at(P(m,RO,0),'hi');K.ball(h,.22,.22,.22,6,4);K.c(mt([96,99,102],.4));K.tube(P(m,R,t),P(m,R+.34,t),.17,6);K.bar(P(m-.006,R+.2,t),P(m+.006,R+.2,t),.36,.16,wd(0,1,0));K.at(P(m,RO,0)).c(WHITE)}
  K.tube(P(m,R,-1.3),P(m,R,1.3),.09,4);if(!low){K.at(P(m,RO,0),'hi');for(const q of[a,b])K.tube(P(mix(q,m,.55),mix(RO,R,.55),-1.3-.0),P(mix(q,m,.55),mix(RO,R,.55),1.3),.06,4)}}
function hub(K){const{low}=K,O=W(0,0,ZC),T=wd(0,1,0);K.at(O).c(WHITE);
  // the drum, and the long tapered spindle that carries it from one side
  K.turn(O,T,[[0,-6.9],[1.0,-6.9],[1.0,-6.55],[1.62,-6.55],[1.62,-6.1],[2.02,-6.1],[2.02,4.6],[1.7,4.6],[1.7,5.5],[1.42,5.5]],low?14:28);
  K.c(mt([66,69,73],.5));for(const[t0,t1]of[[-6.25,-5.55],[3.75,4.45]]){K.turn(O,T,[[2.0,t0],[2.62,t0],[2.7,t0+.08],[2.7,t1-.08],[2.62,t1],[2.0,t1]],low?16:32)}
  if(!low){K.at(O,'hi');for(const t of[-5.9,4.1])for(let i=0;i<32;i++){const a=i*PI/16+.05;K.c(WHITE);K.bar(P(a,2.66,t),P(a,3.05,t),.15,.24,T);K.c(DARK);K.tube(P(a,2.95,t-.16),P(a,2.95,t+.16),.05,5)}K.c([70,73,78]);for(let i=0;i<16;i++){const a=i*PI/8;K.tube(P(a,1.3,-6.95),P(a,1.3,-6.5),.06,5)}K.at(O)}
  K.c(WHITE);const L=[5.4,8,11,14,17,19],Rr=[1.45,1.3,1.1,.9,.68,.55];for(let i=0;i<5;i++)K.tube(W(0,L[i],ZC-.03*i),W(0,L[i+1],ZC-.03*(i+1)),Rr[i],low?8:18,Rr[i+1],i===4?2:0);
  K.turn(W(0,18.4,ZC-.25),T,[[.5,0],[.8,0],[.8,.35],[.5,.35]],low?8:18);
  for(const[t,q]of[[7.2,1.36],[10.4,1.15],[13.6,.93]])K.turn(W(0,t,ZC-.1),T,[[q-.03,0],[q+.14,0],[q+.14,.2],[q-.08,.2]],low?8:18);
  // underslung walkway for the engineers, in a dark box truss
  K.c(mt([92,96,100],.3));const z0=70.1,z1=71.6;for(const s of[-.9,.9]){for(const z of[z0,z1])K.tube(W(s,5.6,z),W(s,18.9,z-.2),.07,4);const n=low?5:9;for(let i=0;i<=n;i++){const t=5.6+13.3*i/n,k=i/n*.2;K.tube(W(s,t,z0-k),W(s,t,z1-k),.045,4);if(i<n)K.tube(W(s,t,i%2?z0-k:z1-k),W(s,t+13.3/n,i%2?z1-k:z0-k),.035,3);if(!low&&i%2===0)K.tube(W(s,t,z1-k),W(s*.5,t,ZC-1.1),.045,4)}}
  {const a=2.3,t0=3.3,t1=7.6,z=69.7,q=mt([66,70,74],.3);K.c(q);for(const h of[z,z+1.5])for(const[A,C]of[[[-a,t0],[a,t0]],[[a,t0],[a-.4,t1]],[[a-.4,t1],[-a+.4,t1]],[[-a+.4,t1],[-a,t0]]])K.bar(W(...A,h),W(...C,h),.14,h===z?.34:.1);K.face([W(-a,t0,z),W(a,t0,z),W(a-.4,t1,z),W(-a+.4,t1,z)],[0,0,-1],.7);K.face([W(-a,t0,z+.1),W(a,t0,z+.1),W(a-.4,t1,z+.1),W(-a+.4,t1,z+.1)],[0,0,1]);
    if(!low)for(const g of[-1,1]){for(let i=0;i<=8;i++){const t=mix(t0,t1,i/8),s=g*mix(a,a-.4,i/8);K.tube(W(s,t,z),W(s,t,z+1.5),.03,3)}for(let i=0;i<=7;i++){const s=g*a*i/7;K.tube(W(s*.84,t1,z),W(s*.84,t1,z+1.5),.03,3);K.tube(W(s,t0,z),W(s,t0,z+1.5),.03,3)}for(const h of[.5,1])K.tube(W(g*a,t0,z+h),W(g*(a-.4),t1,z+h),.025,3)}
    K.c([44,46,50]);K.box(-.62,.62,5.0,6.9,66.9,69.6);K.c(WHITE);K.box(-.8,.8,5.0,7.0,69.9,73)}
  K.c([120,124,126]);K.face([W(-.9,5.6,z0),W(.9,5.6,z0),W(.9,18.9,z0-.2),W(-.9,18.9,z0-.2)],[0,0,-1],.8);K.face([W(-.9,5.6,z0+.03),W(.9,5.6,z0+.03),W(.9,18.9,z0-.17),W(-.9,18.9,z0-.17)],[0,0,1]);
}
function cables(K){const{low}=K,n=low?3:4;for(let i=0;i<64;i++){const m=NODE(i)+DA/2,t=i%2?4.1:-5.9,a=m,p=P(m,RI-.85,0),q=P(a,2.95,t);K.at(p).c(CABLE);K.tube(p,q,.045,n);if(!low){K.at(p,'hi').c(mt([90,94,98],.5));const d=un(sub(q,p));K.tube(p,add(p,d,1.5),.075,5,.05);K.tube(add(q,d,-1.1),q,.05,5,.075)}}
  // sixteen more leave the hub at a slant, eight each way, and turn the rim with it
  for(let i=0;i<16;i++){const g=i%2?1:-1,j=i*4+1,m=NODE(j)+DA/2,t=i%4<2?4.1:-5.9,p=P(m,RI-.7,0),q=P(m+g*1.25,2.72,t);K.at(p).c(CABLE);K.tube(p,q,.04,n)}}
function legs(K){const{low}=K;for(const g of[-1,1]){const base=W(g*11.45,33.2,14.5),top=W(g*.95,6.1,72.0);K.at(base).c(WHITE);
    // the tapered tube: slim at the pin, thickest at mid height
    const d=sub(top,base),f=[0,.03,.07,.14,.25,.4,.55,.7,.85,.95,1],r=[.38,.5,.78,.95,1.1,1.2,1.2,1.08,.89,.76,.7];K.B.bake=true;K.sweep(f.map(k=>add(base,d,k)),r,low?10:20);K.B.bake=false;
    K.turn(add(base,d,.07),d,[[.78,-.12],[1.0,-.12],[1.0,.12],[.78,.12]],low?8:18);K.turn(add(base,d,.965),d,[[.74,-.15],[.9,-.15],[.9,.2],[.7,.2]],low?8:18);
    // pin joint
    const ax=un(cr(d,[0,0,1])),D=un(d),c=add(base,D,-.2);K.c(WHITE);for(const e of[-.34,.34])K.bar(add(add(c,ax,e),D,-1.3),add(add(c,ax,e),D,.9),.2,1.05,cr(ax,D));K.c(STEEL);K.tube(add(c,ax,-.62),add(c,ax,.62),.24,10,.24,3);
    // spread foot: a flat white wedge, broad on the ground and narrowing to the pin
    K.c(WHITE);const F=(s,t,z)=>W(g*s,t,z),z0=4.6,lo=[[10.1,39.9],[15.5,40.7],[14.5,31.6],[11.6,31.3]],hi=[[11.3,34.1],[12.1,34.25],[12.0,32.9],[11.2,32.75]],A=lo.map(p=>F(...p,z0)),M=lo.map((p,i)=>F(mix(p[0],hi[i][0],.3),mix(p[1],hi[i][1],.36),7.6)),C=hi.map(p=>F(...p,13.7));
    K.B.bake=true;for(const[U,V]of[[A,M],[M,C]])for(let i=0;i<4;i++){const j=(i+1)%4,q=[U[i],U[j],V[j],V[i]];let n=un(cr(sub(q[1],q[0]),sub(q[3],q[0])));const o=sub(lerp(q[0],q[2],.5),lerp(lerp(U[0],U[2],.5),lerp(V[0],V[2],.5),.5));if(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0)n=n.map(v=>-v);K.face(q,n,[.8,.8,1,1])}K.face(C,[0,0,1]);K.B.bake=false;
    K.walls(A.map(p=>p.slice(0,2)));
    if(!low){K.at(base,'hi');K.c([180,183,186]);for(let i=0;i<4;i++)K.tube(A[i],M[i],.05,4);
      // climbing line and its clips up the top of the leg
      const up=un(cr(ax,D));if(up[2]<0)up.forEach((v,i)=>up[i]=-v);const q=k=>add(add(base,d,k),up,mix(1.0,1.24,min(1,k*3))*(k>.85?.9:1)+.12);K.c([150,153,156]);for(const e of[-.18,.18])K.sweep([.05,.15,.3,.5,.7,.85,.97].map(k=>add(q(k),ax,e)),.025,4);for(let i=0;i<46;i++){const k=.05+.92*i/46;K.tube(add(q(k),ax,-.18),add(q(k),ax,.18),.016,3)}}
    // mesh cage a third of the way up, to keep climbers off
    const cg=add(base,d,.245);K.at(base).c(mt([78,82,86],.3));const N=low?4:9;for(let j=0;j<N;j++){const t=j/N*PI,e=[0,1,2].map(k=>ax[k]*cos(t)+cr(D,ax)[k]*sin(t)),L=[];for(let i=0;i<=(low?6:12);i++){const f=i/(low?6:12)*2*PI;L.push(add(add(cg,e,cos(f)*2.0),D,sin(f)*1.75))}K.sweep(L,.022,3)}for(const h of low?[-.9,.9]:[-1.4,-.7,0,.7,1.4]){const R=2.0*Math.sqrt(1-h*h/3.0625),L=[];for(let i=0;i<=16;i++){const t=i/16*2*PI;L.push(add(add(cg,ax,cos(t)*R),cr(D,ax),sin(t)*R).map((v,k)=>v+D[k]*h))}K.sweep(L,.022,3)}
    // the light line from the cage to the hub
    K.c(CABLE);K.tube(add(cg,D,1.7),W(g*.7,6.4,70.6),.03,3)}
  // cross head tying both legs to the spindle
  K.at(W(0,6,ZC)).c(WHITE);K.bar(W(-2.3,6.1,ZC-.9),W(2.3,6.1,ZC-.9),1.5,1.7);K.bar(W(-1.5,6.1,ZC+.6),W(1.5,6.1,ZC+.6),1.3,1.2)}
export const STAY={c:[277.5,-728]}; // where the back-stays go to ground, inside a dark glass house
function stays(K){const{low}=K,foot=(s,z,d=0)=>[277.5+US2[0]*s+US3[0]*d,-728+US2[1]*s+US3[1]*d,z];
  // six thick spiral-laid stays: the outer two hang from the tail of the spindle, the inner four from the head of the legs. All end in polished sleeves
  for(const[s,a,top]of[[-1.73,W(-.55,18.5,ZC-.35),9.4],[1.73,W(.55,18.5,ZC-.35),9.4],[-1.06,W(-.62,6.9,69.6),9],[-.45,W(-.3,6.9,69.6),9],[.45,W(.3,6.9,69.6),9],[1.06,W(.62,6.9,69.6),9]]){const f=foot(s,5.4),d=sub(a,f),k=(top-5.4)/d[2];K.at(f).c(BAND);K.tube(add(f,d,k),a,.07,low?4:6);K.c(mt([196,200,204],.8));K.tube(f,add(f,d,k),.145,low?6:12,.11);
    if(!low){K.at(f,'hi');K.turn(add(f,d,k),d,[[.11,0],[.1,.05],[.07,.12]],10);K.c(DARK);const c=add(f,d,k+.016);K.turn(c,d,[[.07,-.07],[.11,-.07],[.11,.07],[.07,.07]],8);
      // the twist of the strands shows close to
      K.c([86,90,94]);const e=un(d),A=un(cr(e,[0,0,1])),C=cr(e,A);for(let w=0;w<3;w++){const L=[];for(let i=0;i<=28;i++){const t=i/28*9*PI/3*2+w*2.09,z=k+.018+i/28*.10;L.push(add(add(add(f,d,z),A,cos(t)*.068),C,sin(t)*.068))}K.sweep(L,.011,3)}}}
  // yokes that tie the inner four in pairs, and one that ties the pairs
  K.at(foot(0,6)).c(mt([72,76,80],.4));for(const g of[-1,1]){const a=W(g*.46,6.9,69.6),f=foot(g*.755,5.4),d=sub(f,a);for(const[k,w]of[[.05,.2],[.2,.27]]){const p=add(a,d,k);K.bar(add(p,wd(-w,0,0)),add(p,wd(w,0,0)),.26,.42)}}{const a=W(0,6.9,69.6),d=sub(foot(0,5.4),a),p=add(a,d,.11);K.bar(add(p,wd(-.5,0,0)),add(p,wd(.5,0,0)),.2,.34)}
  // two slim pairs spread wider, with clamps
  for(const g of[-1,1]){const a=W(g*.6,18.6,ZC-.2),f=foot(g*3.3,5.3,-2),d=sub(f,a);K.at(f).c(CABLE);for(const e of[-.07,.07])K.tube(add(a,wd(e,0,0)),add(f,wd(e,0,0)),.03,low?3:4);K.c(DARK);for(const k of[.35,.68]){const p=add(a,d,k);K.bar(add(p,wd(-.13,0,0)),add(p,wd(.13,0,0)),.14,.3)}K.c(mt([196,200,204],.8));K.tube(f,add(f,d,-.04),.1,low?5:8,.08,2)}
  // hoist ropes from the service cradle down to the gardens
  K.at(W(0,16,60)).c(CABLE);for(const s of[-.5,-.35,.4,.55])K.tube(W(s,16.5,70.3),W(s,15.9,9),.018,3)}
const US3=[cos(7.61*PI/180),-sin(7.61*PI/180)];
const US2=[sin(7.61*PI/180),cos(7.61*PI/180)];
// a light wheel for the far side of the river, until the real one is there
export function farWheel(K){K.at(W(0,0,0)).c(WHITE);const N=32;for(let i=0;i<N;i++){const a=PHASE+(i-.5)*2*DA,b=a+2*DA,m=(a+b)/2;for(const t of[-TO,TO])K.tube(P(a,RO,t),P(b,RO,t),.5,4);K.tube(P(a,RI,0),P(b,RI,0),.36,3);K.tube(P(a,RO,-TO),P(a,RO,TO),.25,3);K.tube(P(a,RO,-TO),P(b,RO,TO),.14,3);for(const t of[-TO,TO]){K.tube(P(m,RI,0),P(a,RO,t),.17,3);K.tube(P(m,RI,0),P(b,RO,t),.17,3)}
    for(const t of[-1.3,1.3])K.tube(P(m,RO-.2,t*1.8),P(m,63.6,t),.22,3);
    const c=P(m,65.6,.45);K.c([122,134,142]);K.ball(c,3.95,2,2,8,5,wd(0,1,0),wd(1,0,0));K.c([74,90,98]);for(const g of[-1,1])for(const e of[-1,1]){const q=(t,z)=>add(add(c,wd(g*2.02*Math.sqrt(max(0,1-(z/2)**2-(t/3.95)**2))+g*.04,t,0)),[0,0,z]);K.face(e>0?[q(1.5,-.7),q(3.1,-.5),q(3.1,.8),q(1.5,1.1)]:[q(-1.5,-.7),q(-3.1,-.5),q(-3.1,.8),q(-1.5,1.1)],wd(g,0,0))}K.c(WHITE);
    for(const o of[0,1]){K.c([150,154,158]);const u=m+(o-.5)*DA;K.tube(P(u,RI-.5,0),P(u,2.4,o?4.1:-5.9),.045,3)}K.c(WHITE)}
  K.turn(W(0,0,ZC),wd(0,1,0),[[0,-6.9],[1.6,-6.9],[2.6,-6.1],[2.02,-5.5],[2.02,3.8],[2.6,4.2],[1.4,4.8],[.95,19],[0,19]],12);
  for(const g of[-1,1]){const base=W(g*11.45,33.2,14.5),top=W(g*.95,6.1,72.0),d=sub(top,base);K.sweep([0,.07,.45,.95,1].map(k=>add(base,d,k)),[.4,.8,1.2,.86,.8],8);K.sweep([W(g*12.9,36,4),W(g*12.3,34.4,9),base],[2.6,1.5,.5],5);
    // drive towers and the platform between
    K.c([206,209,212]);for(const[t0,t1]of[[4.6,10.4],[-10.4,-5]])for(const[s0,s1,z0,z1]of[[16.5,23,10.5,13.1],[23,31,13.5,18.7]])K.box(min(g*s0,g*s1),max(g*s0,g*s1),t0,t1,z0,z1);for(const t of[7.2,-7.2])K.tube(W(g*25,t,-2),W(g*25,t,14),.9,6,1.5);K.c(WHITE)}
  K.c([196,199,202]);K.box(-38,38,-10.5,13,3.6,5.3);K.box(-29,29,4.5,13,10,10.4);K.box(-55,50,-57,-46,3.3,4.4);K.c([62,66,72]);K.box(-54.8,49.8,-56.8,-46.2,.6,3.3,'stuv');K.c([196,199,202]);for(const s of[-33.7,33.7])K.box(s-2,s+2,-46,-7.5,4.6,7.8);
  for(const s of[-1,-.35,.35,1]){K.c([150,154,158]);K.tube(W(s*.6,18.8,ZC-.2),[277.6+US2[0]*s,-728+US2[1]*s,5.4],.1,3)}}
