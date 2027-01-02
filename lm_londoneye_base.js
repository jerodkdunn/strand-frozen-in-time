// London Eye: the four drive towers astride the foot of the wheel, and the boarding platform with its glass hall on the river wall.
import{MAT,rng}from'./builder.js?v=4d62eca2';
import{PI,cos,sin,abs,max,min,hyp,mix,W,wd,P,ZC,sub,add,cr,un,lerp,mt,WHITE,DARK,STEEL,RED,GREYW,PINK}from'./lm_londoneye_kit.js?v=4d62eca2';
import{person}from'./lm_londoneye_pod.js?v=4d62eca2';
const PALE=mt([214,216,219],.06),SHADE=[150,152,155],CONC=[150,145,136],RUST=[204,58,26],TYRE=[30,31,33],MESH=[150,154,158];
export const DECK=5.35,BOARD=6.78;
const rimZ=(s,r=60.9)=>ZC-Math.sqrt(r*r-s*s);
export function base(K){for(const g of[-1,1])for(const h of[-1,1])tower(K,g,h);ties(K);platform(K);hall(K)}
// straight-sided solid between two four-cornered rings (given as [s,t] and a level each corner)
function loft(K,A,C){let o=[0,0,0];for(const p of[...A,...C])o=add(o,p,1/(A.length+C.length));for(let i=0;i<A.length;i++){const j=(i+1)%A.length,q=[A[i],A[j],C[j],C[i]];let n=un(cr(sub(q[2],q[0]),sub(q[3],q[1])));const m=lerp(q[0],q[2],.5),d=sub(m,o);if(n[0]*d[0]+n[1]*d[1]+n[2]*d[2]<0)n=n.map(v=>-v);K.face(q,n,n[2]<-.2?[.7,.7,.85,.85]:1)}}
// top of the sloping drive girder: it follows the rim a little over a metre below
const SL=.40,zD=s=>12.95+(s-16.5)*SL;
function tower(K,g,h){const{low,B}=K,w=(s,t,z)=>W(g*s,h*t,z),c=w(26,7,15),ck=.9285,D=(s,t,y)=>w(s+y*SL*ck,t,zD(s)-y*ck*1); // y = depth square to the slope
  K.at(c).c(PALE);B.bake=true;
  // hollow plate girder: upright inner side, narrow flat keel, long raking outer flank; its ends cut back
  const A=(s,k)=>[D(s,4.45,k),D(s,8.35,k)],sec=(a,b)=>{};const s0=16.5,s1=31.7,Y=2.75,top=[[s0,4.45],[s1,4.45],[s1,8.35],[s0,8.35]],o=D(24.5,6,1.3);
  const F=(Q,ao=1)=>{let n=un(cr(sub(Q[2],Q[0]),sub(Q[Q.length-1],Q[1])));const m=sub(lerp(Q[0],Q[2],.5),o);if(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<0)n=n.map(v=>-v);K.face(Q,n,ao)};
  F([D(s0,8.35,0),D(s1,8.35,0),D(s1,8.35,.5),D(s0,8.35,.5)]);F([D(s0,4.45,0),D(s1,4.45,0),D(s1,4.45,.7),D(s1-1.9,4.5,Y),D(s0+1.2,4.5,Y),D(s0,4.45,.5)]);
  F([D(s1-1.9,4.5,Y),D(s1-1.9,5.9,Y),D(s0+1.2,5.9,Y),D(s0+1.2,4.5,Y)],.7);F([D(s0,8.35,.5),D(s1,8.35,.5),D(s1-1.9,5.9,Y),D(s0+1.2,5.9,Y)],[.95,.95,.75,.75]);
  F([D(s1,4.45,0),D(s1,8.35,0),D(s1,8.35,.5),D(s1,4.45,.7)]);F([D(s1,4.45,.7),D(s1,8.35,.5),D(s1-1.9,5.9,Y),D(s1-1.9,4.5,Y)],[.95,.95,.8,.8]);F([D(s0,4.45,0),D(s0,8.35,0),D(s0,8.35,.5),D(s0+1.2,5.9,Y),D(s0+1.2,4.5,Y),D(s0,4.45,.5)]);
  // the main column, and a shorter one under the low end
  const col=(sa,wa,ta,tb,zt,zb,k)=>{const R=(z,q)=>[w(sa-wa*q,ta,z),w(sa+wa*q,ta,z),w(sa+wa*q,tb,z),w(sa-wa*q,tb,z)];loft(K,R(zb,k),R(8.7,1));loft(K,R(8.7,1),[w(sa-wa*1.12,ta,zt-.3),w(sa+wa*1.12,ta,zt+.6),w(sa+wa*1.12,tb,zt+.6),w(sa-wa*1.12,tb,zt-.3)])};
  col(25.9,.92,4.62,6.25,zD(25.9)-2.9,h>0?-2:4.2,.9);col(20.2,.55,4.75,5.95,zD(20.2)-2.9,h>0?4:4.2,1);loft(K,[w(19.7,4.75,9.4),w(20.7,4.75,9.4),w(20.7,5.9,9.4),w(19.7,5.9,9.4)],[w(18.7,4.6,zD(18.7)-3),w(22.2,4.6,zD(22.2)-3),w(22.2,5.9,zD(22.2)-3),w(18.7,5.9,zD(18.7)-3)]);B.bake=false;
  // plank deck on the girder, and two landings thrown out on brackets
  K.c([168,170,172]);K.face(top.map(([a,t])=>D(a,t,-.01)),un(wd(-g*SL,0,1)));
  const wing=(a,b,t)=>{K.at(c).c(PALE);const bm=(p,q,x=.14,y=.36)=>K.bar(p,q,x,y,[0,0,1]);bm(D(a,t,.18),D(b,t,.18));for(const e of[a,b])bm(D(e,8.3,.18),D(e,t,.18));K.c([104,108,112]);const Q=[D(a,8.3,.03),D(b,8.3,.03),D(b,t,.03),D(a,t,.03)],n=un(wd(-g*SL,0,1));if(low)K.face(Q,n),K.face(Q.map(p=>add(p,n,-.04)),n.map(v=>-v),.7);else{K.at(c,'hi');for(let i=0;i<11;i++){const t0=mix(8.35,t-.1,i/11),q=[D(a,t0,.03),D(b,t0,.03),D(b,t0+.13,.03),D(a,t0+.13,.03)];K.face(q,n);K.face(q.map(p=>add(p,n,-.03)),n.map(v=>-v),.7)}K.at(c)}
    K.c(PALE);const m=b-a>4?[a+(b-a)*.25,a+(b-a)*.82]:[(a+b)/2];for(const e of m){bm(D(e,t,.3),D(e,6.3,2.55),.3,.26);bm(D(e,8.3,.2),D(e,t,.2),.1,.24)}};
  wing(21.9,28.4,10.55);wing(16.6,19.2,10.3);
  if(!low){K.at(c,'hi').c([196,199,202]);for(const e of[18.2,21.1,30.3])K.bar(D(e,8.1,.62),D(e,7.1,1.6),.05,.2,[0,0,1])}
  const rl=L=>{const M=L.map(([a,t])=>D(a,t,0));K.at(c).c(GREYW);K.rail(M,{h:[1.15,.1],r:.028,gap:1.5});if(!low){K.at(c,'hi');for(let i=0;i<M.length-1;i++)K.bars(M[i],M[i+1],.1,1.13,MESH)}};
  rl([[16.65,4.9],[16.65,10.2],[19.15,10.2],[19.15,8.3],[21.95,8.3],[21.95,10.5],[28.35,10.5],[28.35,8.3],[31.6,8.3],[31.6,5.6]]);
  drives(K,g,h,w,c);stairs(K,g,h,w,c);
  // flood lights
  K.at(c).c(GREYW);K.tube(D(31.5,7.9,0),w(31.9,7.9,26.4),.1,6,.06);if(!low){K.at(c,'hi');const m=w(31.9,7.9,25.8);for(const e of[-2.1,2.1]){const q=w(31.9+e,7.9,25.4);for(const z of[.35,-.35])K.tube(add(m,[0,0,1],z),q,.03,4);K.c(DARK);K.bar(add(q,wd(-.28,0,0)),add(q,wd(.28,0,0)),.3,.44,[0,0,1]);K.glow([255,246,220],60);const n=wd(0,-h,0);K.face([[-.24,-.2],[.24,-.2],[.24,.2],[-.24,.2]].map(([x,y])=>add(add(add(q,wd(x,0,0)),[0,0,1],y),n,.16)),n);K.B.flag=0;K.B.emis=0;K.c(GREYW)}
    // three round no-entry pictograms on the end rail
    K.c([216,220,226]);const E=D(32.05,0,0)[2]-.0,z=zD(31.65)+.62;K.face([w(31.68,5.7,z-.45),w(31.68,8.2,z-.45),w(31.68,8.2,z+.45),w(31.68,5.7,z+.45)],wd(g,0,0));K.c([58,62,84]);for(const t of[6.15,6.95,7.75]){K.disc(w(31.7,t,z),wd(g,0,0),.34,14,.24);K.disc(w(31.7,t,z),wd(g,0,0),.1,8)}
    // a folding crane rides on the south landward girder
    if(g<0&&h>0){K.c([212,211,202]);K.tube(D(24.5,9.6,0),D(24.5,9.6,-1.5),.22,8);K.bar(D(24.5,9.6,-1.5),D(28,9.5,-1.75),.34,.4);K.bar(D(28,9.2,-1.75),D(25.4,9.2,-2.2),.24,.28);K.c(DARK);K.sweep([D(28,9.3,-1.9),D(28.5,9.3,-1.9),D(28.5,9.3,-1.5),D(27.7,9.3,-1.5)],.04,4);K.bar(D(24.2,9.7,-.2),D(25.4,9.7,-.2),.5,.5)}}}
// hydraulic rams that press pairs of rubber tyres on the running plates
function drives(K,g,h,w,c){const{low}=K;for(const s0 of[28.6,20.9]){const dk=zD(s0);const a=Math.asin(s0/60.9),s=s0,z=rimZ(s),T=un(wd(g*cos(a),0,sin(a))),R=un(wd(g*sin(a),0,-cos(a))),p=(x,y,t)=>add(add(w(s,t,z),T,x),R,y);K.at(c);
    for(const x of low?[-1.5,1.5]:[-2,-1.1,1.1,2]){for(const q of[5.3]){K.c(TYRE);K.turn(p(x,-.2,q),R,[[.2,0],[.5,0],[.56,.07],[.56,.33],[.5,.4],[.2,.4]],low?8:16);K.c(RUST);K.turn(p(x,-.32,q),R,[[0,0],[.22,0],[.22,.7],[0,.7]],low?6:10)}}
    K.c(RUST);K.bar(p(-2.7,.78,5.5),p(2.7,.78,5.5),.66,.34,R);K.bar(p(-2.6,-.62,5.6),p(2.6,-.62,5.6),.5,.24,R);for(const x of[-2.55,0,2.55])K.bar(p(x,-.6,5.75),p(x,.78,5.75),.3,.16,T);if(!low)for(let i=0;i<4;i++)K.bar(p(-2.5+i*1.27,i%2?-.6:.75,5.85),p(-1.25+i*1.27,i%2?.75:-.6,5.85),.12,.1,wd(0,1,0));K.tube(p(0,.05,5.95),p(0,.05,7.3),.24,low?6:10,.24,3);K.c(STEEL);K.tube(p(0,.05,7.3),p(0,.05,7.9),.12,8);K.c(RUST);K.bar(w(s+1.6,6.2,zD(s+1.6)),p(1.5,.5,6.0),.22,.3,wd(0,1,0));K.bar(w(s-1.6,6.2,zD(s-1.6)),p(-1.5,.5,6.0),.22,.3,wd(0,1,0));
    if(!low){K.at(c,'hi').c(RUST);K.turn(p(-1.5,.05,6.3),T,[[0,0],[.26,0],[.3,.06],[.3,.7],[.2,.8],[0,.8]],12);K.turn(p(.72,.05,6.3),T,[[0,0],[.2,0],[.3,.1],[.3,.74],[.26,.8],[0,.8]],12);K.c(DARK);for(const e of[-.3,0,.3])K.sweep([p(e,.2,7.7),p(e-.2,.8,7.6),p(e*.4,.55,7.2),p(e*.8,.35,6.4)],.03,4)}}
  // power packs and lockers on the landings
  const pk=(a,t,l,y,col)=>{K.c(col);const q=w(a,t,zD(a)+y/2-.05);K.bar(add(q,wd(-l/2,0,0)),add(q,wd(l/2,0,0)),.8,y)};K.at(c);pk(26.9,9.7,1.3,1.1,[176,52,30]);if(!low){K.at(c,'hi');pk(23.6,9.8,1.2,1.0,[92,96,100]);pk(17.9,9.6,1.1,.9,[176,52,30])}
  if(h<0){K.at(c).c(RUST);K.tube(w(24.6,4.3,10.2),w(23.3,4.35,14),.24,low?6:10,.24,3);K.c(STEEL);K.tube(w(23.3,4.35,14),w(22.9,4.4,15.6),.12,8)}}
function stairs(K,g,h,w,c){const{low}=K,zt=zD(32),zb=12.3,cx=33.25,ct=4.5,N=low?12:30,R=1.02;K.at(c).c(PALE);K.tube(w(cx,ct,zb-.9),w(cx,ct,zt+1.2),.13,low?5:10,.13,2);K.box(min(g*32,g*33.6),max(g*32,g*33.6),min(h*4.5,h*5.6),max(h*4.5,h*5.6),zt-.14,zt);
  const at=(i,r,z=0)=>{const a=-PI/2+i/N*PI*2.3;return w(cx+cos(a)*r,ct+sin(a)*r,mix(zt,zb,i/N)+z)};K.c([70,74,78]);for(let i=0;i<N;i++)K.face([at(i,.13),at(i,R),at(i+1,R,(zt-zb)/N),at(i+1,.13,(zt-zb)/N)],[0,0,1]),K.face([at(i,.13,-.03),at(i,R,-.03),at(i+1,R,(zt-zb)/N-.03),at(i+1,.13,(zt-zb)/N-.03)],[0,0,-1],.6);
  K.c(GREYW);const ln=(r,z,k)=>K.sweep([...Array(N+1)].map((_,i)=>at(i,r,z)),k,4);ln(R+.02,1.05,.03);if(!low){K.at(c,'hi');ln(R+.02,.55,.016);for(let i=0;i<=N;i+=2)K.tube(at(i,R+.02,-.1),at(i,R+.02,1.05),.018,3);for(let i=0;i<N;i++){const p=[at(i,R+.03,-.16),at(i+1,R+.03,-.16),at(i+1,R+.03,.1),at(i,R+.03,.1)];K.both(p)}}
  // landing, a gangway back to the column on a tube beam, then a flight down to the platform
  K.at(c).c(PALE);K.box(min(g*32.4,g*34.6),max(g*32.4,g*34.6),min(h*4.6,h*5.9),max(h*4.6,h*5.9),zb-.16,zb);K.tube(w(33.4,6.5,zb-.35),w(26,6.5,zb-1.0),.2,low?5:10,.2,1);const a=w(32.6,7.0,zb),m=w(29.6,7.0,zb-.1),b=w(21.5,7.0,BOARD),d=sub(b,m),n=24;K.c([150,153,156]);for(const e of[6.55,7.45]){const u=w(32.6,e,zb-.1),q=w(29.6,e,zb-.2),v=w(21.5,e,BOARD-.1);K.c(PALE);K.bar(u,q,.06,.26);K.bar(q,v,.06,.26);K.c(GREYW);K.rail([u,q,v],{h:[1.05,.55],r:.022,gap:1.3})}K.c([92,96,100]);K.face([w(32.6,6.5,zb),w(29.6,6.5,zb-.1),w(29.6,7.5,zb-.1),w(32.6,7.5,zb)],[0,0,1]);K.face([w(34.6,5.9,zb),w(32.4,5.9,zb),w(32.4,7.5,zb),w(34.6,7.5,zb)],[0,0,1]);if(!low){K.at(c,'hi');for(let i=1;i<n;i++){const p=lerp(m,b,i/n);K.bar(add(p,wd(0,-.45,0)),add(p,wd(0,.45,0)),.26,.04)}}}
function ties(K){const{low}=K;for(const g of[-1,1]){K.at(W(g*25,0,9)).c(WHITE);const s=g*26.7;K.tube(W(s,-6.6,9.35),W(s,6.6,9.35),.27,low?6:10,.27,3);for(const h of[-1,1]){K.tube(W(s,h*5.9,5.5),W(s,h*.4,9.2),.19,low?5:8);if(!low){K.at(W(s,0,9),'hi');K.turn(W(s,h*6.3,9.35),wd(0,h,0),[[.27,0],[.38,0],[.38,.16],[0,.16]],12);K.at(W(g*25,0,9))}}
    // river side: concrete cap on raking piles; land side: plain piers
    K.c(CONC);K.B.bake=true;K.box(g*25-3.1,g*25+3.1,-7.3,-3.9,2.3,4.25);K.box(g*25-1.2,g*25+1.2,-6.6,-4.4,4.2,5.0);K.B.bake=false;K.c([126,122,113]);for(const[a,b]of[[-2.3,-6.7],[0,-6.8],[2.3,-6.7],[-2.3,-4.6],[0,-4.5],[2.3,-4.6]])K.tube(W(g*25+a,b,2.5),W(g*25+a*1.45,b<-5.5?b-1.6:b+1.0,-2.4),.42,low?5:10);if(!low){K.at(W(g*25,-5,3),'hi').c([78,84,66]);for(const[a,b]of[[-2.3,-6.7],[0,-6.8],[2.3,-6.7]])K.tube(W(g*25+a*1.36,b-1.28,-1.4),W(g*25+a*1.45,b-1.6,-2.4),.435,10)}}}
function platform(K){const{low}=K;K.at(W(0,0,5)).c(PALE);K.B.bake=true;
  // steel deck, edge beams and piles
  K.box(-32.5,30.7,9.9,13.55,4.15,DECK);K.box(-32.5,30.7,-8.6,-5.3,4.15,5.2);K.box(-32.5,-23,-5.3,9.9,4.15,5.2);K.box(23,30.7,-5.3,9.9,4.15,5.2);K.box(-23,23,4.95,9.9,5.9,BOARD);K.box(-23,23,-5.3,4.95,3.5,3.9);K.B.bake=false;
  K.c([164,166,168]);const top=(s0,s1,t0,t1,z)=>K.face([W(s0,t0,z),W(s1,t0,z),W(s1,t1,z),W(s0,t1,z)],[0,0,1]);top(-32.5,30.7,9.9,13.5,DECK+.01);K.c([104,108,112]);top(-23,23,4.97,9.9,BOARD+.01);top(-23,23,-5.3,4.95,3.92);
  // ramps and steps from the quay deck up to the boarding level
  K.c([176,178,180]);for(const g of[-1,1])K.face([W(g*23,9.9,BOARD),W(g*23,8.0,BOARD),W(g*31,8.0,5.25),W(g*31,9.9,5.25)],un([0,0,1]));K.box(-5,7,9.9,11.5,DECK,5.83);K.box(-5,7,9.9,10.7,5.83,6.31);
  K.c([118,114,106]);for(let s=-30;s<=30;s+=7.5)for(const t of[-7.9,12.6])if(abs(abs(s)-22.5)>1||t>0)K.tube(W(s,t,4.2),W(s,t,-2.4),.38,low?5:10);
  // rails on both sides of the pit, trackside boxes and the safety net under the capsules
  K.c(GREYW);for(const L of[[[-23,-5.5,5.2],[23,-5.5,5.2]],[[-32.3,-8.45,5.2],[30.5,-8.45,5.2]],[[-32.3,-8.45,5.2],[-32.3,13.4,5.3]],[[30.5,-8.45,5.2],[30.5,13.4,5.3]]])K.rail(L.map(p=>W(...p)),{h:[1.1,.72,.36],gap:1.9,r:.024});
  for(const g of[-1,1])K.rail([W(g*23,8,BOARD),W(g*31,8,5.25)],{h:[1,.5],gap:1.5});
  if(!low){K.at(W(0,0,5),'hi');K.c([86,90,94]);for(let s=-22;s<=22;s+=2)K.tube(W(s,-5.2,4.7),W(s,4.9,4.7),.03,3);for(let t=-5;t<=4.9;t+=1.1)K.tube(W(-22,t,4.72),W(22,t,4.72),.03,3);K.c(DARK);for(let s=-21;s<21;s+=3.2)K.box(s,s+2.2,-5.2,-4.7,3.9,4.9);K.c([226,188,40]);K.box(-23,23,4.95,5.1,BOARD+.005,BOARD+.025,'T')}
  // people stepping aboard and waiting their turn
  if(!low){const r=rng(77);K.at(W(0,7,6),'hi');for(let i=0;i<34;i++){const s=-20+40*r(),t=i<12?5.6+r()*1.2:7.3+r()*2.2,h=r()*2*PI,c=cos(h),d=sin(h),k=.93+r()*.13;person(K,(x,y,z)=>W(s+x*c-y*d,t+x*d+y*c,BOARD+.02+z*k),r)}}
}
function hall(K){const{low}=K,c=W(0,9,9),Z=10.35,t0=4.55,t1=12.6;K.at(c).c(WHITE);
  // flat glass roof on white steel: columns, main beams across, purlins along, deep front fascia
  const S=[];for(let s=-29;s<=29.01;s+=low?9.67:4.833)S.push(s);for(const s of S){K.bar(W(s,t0,Z-.22),W(s,t1+.5,Z-.22),.12,.34);if(abs(s)>1)K.tube(W(s,12.7,DECK),W(s,12.7,Z-.35),.09,low?5:8)}for(const t of[t0,6.7,8.85,11,t1])K.bar(W(-29.3,t,Z-.02),W(29.3,t,Z-.02),.09,t===t0||t===t1?.3:.12);
  K.glass(c,()=>{for(let i=0;i<2;i++){const z=Z+.08+i*.02;K.face([W(-29.3,t0,z),W(29.3,t0,z),W(29.3,t1+.3,z),W(-29.3,t1+.3,z)],[0,0,1])}},[150,178,170]);
  if(!low){K.at(c,'hi').c([196,206,204]);for(let s=-29;s<=29;s+=1.611)K.bar(W(s,t0,Z+.11),W(s,t1+.3,Z+.11),.045,.03);K.c(STEEL);for(let s=-28;s<29;s+=3.222)for(const t of[5.6,7.8,9.9,12])K.ball(W(s,t,Z-.02),.07,.07,.07,6,3);K.c([60,62,66]);for(let s=-26.5;s<29;s+=4.833)for(const t of[7.8,11.5]){K.tube(W(s,t,Z-.2),W(s,t,Z-.55),.03,4);K.turn(W(s,t,Z-.55),[0,0,-1],[[.05,0],[.11,.04],[.11,.25],[0,.25]],8);K.ctx.glow?.push([...W(s,t,Z-.9),.35])}}
  // porch over the way in
  K.at(c).c(WHITE);const q=(s,t,z)=>W(s,t,z);for(const s of[-1.6,5.6]){K.bar(q(s,12.2,9.1),q(s,16.3,8.75),.12,.26);K.tube(q(s,13.3,DECK),q(s,13.3,9),.08,low?5:8)}for(const t of[12.4,13.7,15,16.3])K.bar(q(-1.6,t,9.1-(t-12.2)*.085+.14),q(5.6,t,9.1-(t-12.2)*.085+.14),.07,.1);K.glass(c,()=>K.face([q(-1.8,12.2,9.28),q(5.8,12.2,9.28),q(5.8,16.5,8.93),q(-1.8,16.5,8.93)],un(wd(0,.08,1))),[150,178,170]);
  // glazed screens under the roof, with a timber-lined box behind
  K.c(WHITE);for(const[a,b]of[[-27,-14],[-13.2,-5],[9,18.5]]){const n=Math.round((b-a)/2);for(let i=0;i<=n;i++){const s=mix(a,b,i/n);K.bar(W(s,10.9,DECK),W(s,10.9,Z-.3),.07,.1,wd(0,1,0))}for(const z of[DECK+.1,DECK+2.35,Z-.4])K.bar(W(a,10.9,z),W(b,10.9,z),.08,.09);K.glass(c,()=>K.face([W(a,10.9,DECK),W(b,10.9,DECK),W(b,10.9,Z-.3),W(a,10.9,Z-.3)],wd(0,1,0)),[120,150,150])}
  slats(K,-4.4,-1.9,9.2,10.9,DECK,9.3,[128,70,44]);slats(K,19.5,28.8,5.2,10.6,DECK,9.3,[78,70,64]);
  // the dark timber plant room on its own white frame at the north end
  slats(K,32.2,39.4,1.6,9.2,5.6,8.7,[50,46,45]);K.at(W(36,5,5)).c(WHITE);for(const t of[1.4,9.4])K.bar(W(30.5,t,5.35),W(39.8,t,5.35),.24,.44);for(const s of[32.2,35.8,39.4]){K.bar(W(s,1.2,5.0),W(s,9.5,5.0),.2,.3);K.bar(W(s,3,4.9),W(31,3,2.0),.16,.2)}for(const s of[32.2,39.4])for(const t of[1.6,9.2])K.bar(W(s,t,5.5),W(s,t,8.75),.13,.13,wd(1,0,0));for(const t of[3,8.4])K.tube(W(38.3,t,5),W(38.3,t,-2.4),.33,low?5:10);
  // white sail over the north walkway
  {const A=[W(40.5,1.0,8.6),W(40.5,9.9,8.9),W(31.5,10.4,9.7),W(31.5,.6,9.3)];K.c([236,236,232]);const n=low?3:8,pt=(i,j)=>{const u=i/n,v=j/n,p=lerp(lerp(A[0],A[1],u),lerp(A[3],A[2],u),v),k=sin(u*PI)*sin(v*PI);return[p[0],p[1],p[2]-.75*sin(u*PI)*(1-.7*sin(v*PI))-.2*k]};for(let i=0;i<n;i++)for(let j=0;j<n;j++){const q=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];let m=un(cr(sub(q[2],q[0]),sub(q[3],q[1])));if(m[2]<0)m=m.map(v=>-v);K.face(q,m);K.face(q,m.map(v=>-v),.75)}K.c(WHITE);for(const[s,t]of[[40.5,1],[40.5,9.9],[36,10.2],[31.5,10.4],[31.5,.6]])K.tube(W(s,t,5),W(s,t,9.6),.09,low?5:8);K.sweep([A[0],A[1],A[2]],.06,5)}
  // ticket-hall front on the walk: glass balustrade with its painted river, on a low steel plinth
  for(const[a,b]of[[-31.5,-1.9],[6.1,30.2]]){const t=14.35,n=Math.round((b-a)/2.05);K.at(W((a+b)/2,t,6)).c([190,193,195]);K.box(a,b,t-.16,t+.16,4.9,5.72);K.c([214,216,218]);K.box(a,b,t-.2,t+.24,5.72,5.8);K.c(STEEL);K.tube(W(a,t,7.0),W(b,t,7.0),.035,low?4:6);for(let i=0;i<=n;i++){const s=mix(a,b,i/n);K.c([226,228,230]);K.bar(W(s,t+.02,5.8),W(s,t+.1,7.15),.05,.12,wd(0,1,0))}K.glass(W((a+b)/2,t,6),()=>{K.face([W(a,t,5.84),W(b,t,5.84),W(b,t,6.9),W(a,t,6.9)],wd(0,1,0));K.face([W(a,t+.01,5.84),W(b,t+.01,5.84),W(b,t+.01,6.9),W(a,t+.01,6.9)],wd(0,1,0))},[60,84,92]);
    if(!low){K.at(W((a+b)/2,t,6),'hi');for(const[col,ph,am,w]of[[[232,120,36],0,.16,.07],[[44,150,200],1.7,.2,.05],[[236,160,60],3.1,.12,.03],[[30,110,160],4.4,.15,.04]]){K.c(col);const m=Math.round((b-a)*3);for(let i=0;i<m;i++){const f=s=>6.22+sin(s*.9+ph)*am+sin(s*.37+ph*2)*.1,s=mix(a,b,i/m),e=mix(a,b,(i+1)/m);if(sin(s*.21+ph)<-.55)continue;K.face([W(s,t+.03,f(s)-w),W(e,t+.03,f(e)-w),W(e,t+.03,f(e)+w),W(s,t+.03,f(s)+w)],wd(0,1,0))}}
      const r=rng(a<0?5:6);for(let i=0;i<n;i+=2){const s=mix(a,b,(i+.5)/n);K.c([236,140,50]);K.disc(W(s,t+.035,6.45+r()*.15),wd(0,1,0),.13,12,.09);K.disc(W(s+.45,t+.035,6.2),wd(0,1,0),.07,8)}
      // brushed steel strip lights in the plinth
      K.c([238,238,232]);for(let i=0;i<n;i++){const s=mix(a,b,(i+.5)/n);K.box(s-.5,s+.5,t+.16,t+.175,5.5,5.56,'v')}}
    K.wall(W(a,t+.25,0),W(b,t+.25,0))}
  K.wall(W(-1.9,14,0),W(6.1,14,0));
  // names over the door
  if(!low){K.at(c,'hi').c(PINK);K.box(-1.4,5.4,16.32,16.36,8.62,9.12);const n=wd(0,1,0),R=wd(-1,0,0);K.text('lastminute.com London Eye',W(2,16.38,8.88),R,[0,0,1],.5,[255,255,255],{w:6});K.c([24,26,30]);for(const[s,l]of[[-9,'Entrance'],[13.5,'River Cruise'],[-20,'Fast Track']]){K.c([38,40,46]);K.box(s-1.5,s+1.5,13.62,13.7,9.15,9.6);K.text(l,W(s,13.72,9.38),R,[0,0,1],.36,[250,250,250],{w:2.7})}}
}
export function slats(K,s0,s1,t0,t1,z0,z1,col){const{low}=K,c=W((s0+s1)/2,(t0+t1)/2,z0);K.at(c).c(col.map(v=>v*.62));K.box(s0,s1,t0,t1,z0,z1,'stuvT');if(low)return;K.at(c,'hi');const r=rng(Math.round(s0*7+t0)),n=Math.round((z1-z0)/.17);for(let i=0;i<n;i++){const z=z0+(i+.5)*(z1-z0)/n,k=.86+r()*.3;K.c(col.map(v=>min(255,v*k)));K.box(s0-.03,s1+.03,t0-.03,t1+.03,z-.068,z+.068,'stuvT')}}
