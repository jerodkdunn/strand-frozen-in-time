// The ships at Temple, Victoria Embankment: HMS Wellington (sloop, 1934) with her pier and pontoon, and the boats at Temple Pier.
import{MAT}from'./builder.js?v=dd270d3e';
import{Ship,tab,curve,mix}from'./lm_ships_kit.js?v=dd270d3e';
import{temple}from'./lm_ships_temple.js?v=dd270d3e';
const WH=[212,214,213],WG=[196,200,202],BUFF=[226,206,142],GRN=[74,92,78],BLK=[30,31,33],WEED=[56,52,38],STAIN=[208,198,162],RED=[196,36,34],GREY=[150,154,156],IRON=[58,60,62],ROPE=[196,188,166],TEAK=[150,126,98];
// ---- HMS Wellington: 266 ft long, 36 ft in the beam. x = metres ahead of midships, h = above the water.
export const WA={o:[713.02,89.3],X:[-.9944,-.1056]};
const sheer=curve([[-41.4,4.9],[-18,4.98],[-9,5.02],[-1.5,5.14],[6,5.3],[11,5.43],[20,5.8],[27,6.1],[33,6.43],[38,6.76],[40.8,6.95]]),low2=curve([[-41.4,3.28],[-34,3.13],[-26,3.05],[-18,3.05],[-6,3.05],[10,3.25],[30,3.6],[40.8,4]]);
const bd=curve([[-41.4,0],[-41.05,1.25],[-40,2.4],[-38,3.2],[-34.4,4.05],[-30,4.6],[-22,5.05],[-10,5.35],[10,5.35],[17,5.2],[25,4.7],[31.5,3.6],[35.8,2.35],[38.5,1.1],[40.8,.05]]),bw=curve([[-41.4,0],[-40,.8],[-36.5,2.2],[-30,3.8],[-22,4.75],[-10,5.25],[9,5.25],[17,4.75],[24.5,3.5],[31,2],[36,.95],[40.8,.04]]);
const stem=curve([[-1,39],[0,39.3],[3,39.9],[6.95,40.8]]),stern=curve([[-1,-36],[0,-38.7],[.8,-40.1],[1.8,-41.05],[3.2,-41.4],[7,-41.5]]);
const wb=(x,h)=>{const a=stern(h),b=stem(h),s=-41.4+82.2*Math.max(0,Math.min(1,(x-a)/(b-a))),t=Math.max(0,Math.min(1.1,h/(s>0?mix(3.1,6.7,Math.min(1,s/36)):3.1)));return mix(bw(s),bd(s),Math.pow(t,s>10?1.35:.8))};
export const WH_HULL={x0:stern,x1:stem,b:wb};
function wellington(ctx){
  const k=new Ship(ctx,WA.o,WA.X),{B,low}=k,cols=n=>[...Array(n+1)].map((_,i)=>{const t=i/n;return t-.13*Math.sin(2*Math.PI*t)/1});
  // hull
  k.kind('hero').col(WH);const C=cols(low?20:42);
  k.hull(WH_HULL,[-.7,.16,.34,.62,1.5,low2],[WEED,STAIN,mixc(STAIN,WH,.6),WH,WH],C);
  const up={x0:()=>-9,x1:stem,b:wb};k.hull(up,[x=>low2(x)-.02,x=>mix(low2(x),sheer(x),.34),x=>mix(low2(x),sheer(x),.67),sheer],[WH,WH,WH],cols(low?14:30));k.H=WH_HULL;
  // the side set back under the boat deck, and its two returns
  for(const s of[1,-1]){const P=[-18,-15,-12,-9].map(x=>[x,(wb(x,3)-.45)*s]),q=P.map(p=>p[0]);for(let i=0;i<3;i++){const a=P[i],b=P[i+1],w=s>0?[a,b]:[b,a];k.col(WH);k.face([[...w[1],low2(w[1][0])],[...w[0],low2(w[0][0])],[...w[0],sheer(w[0][0])],[...w[1],sheer(w[1][0])]],[.9,.9,.6,.6])}
    k.face([[-9,wb(-9,3)*s,low2(-9)],[-9,(wb(-9,3)-.5)*s,low2(-9)],[-9,(wb(-9,3)-.5)*s,sheer(-9)],[-9,wb(-9,4.6)*s,sheer(-9)]],.8,[-1,0,0])}
  k.col(WH);k.face([[-18,4.7,low2(-18)],[-18,-4.7,low2(-18)],[-18,-4.7,4.98],[-18,4.7,4.98]],.75,[-1,0,0]);
  // decks
  const xs=(a,b,n)=>[...Array(n+1)].map((_,i)=>mix(a,b,i/n));k.col(GRN);k.deck(xs(-18.3,40.7,low?12:26),x=>wb(x,sheer(x)),x=>sheer(x)-.03,.1,-.02);k.deck(xs(-41.3,-18,low?8:16),x=>wb(x,low2(x)),x=>low2(x)-.02,.06,-.02);
  // edge of the boat deck where it oversails
  for(const s of[1,-1]){const P=[[-18.3,sheer(-18.3)],[-9,sheer(-9)]].map(([x,h])=>[x,wb(x,3)*s,h]);k.col(WH);k.bar([P[0][0],P[0][1]-.06*s,P[0][2]-.05],[P[1][0],P[1][1]-.06*s,P[1][2]-.05],.14,.12);k.flat(s>0?[[-18.3,4.3],[-9,4.3],[-9,wb(-9,3)],[-18.3,wb(-18.3,3)]]:[[-18.3,-wb(-18.3,3)],[-9,-wb(-9,3)],[-9,-4.3],[-18.3,-4.3]],4.86,-1,.5)}
  bridge(k);amidships(k);quarterdeck(k);sides(k);masts(k);rails(k);pontoon(k);pier(k,ctx);columns(k)
}
const mixc=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
function bridge(k){const{B,low}=k,d=x=>sheer(x)-.05,Y=2.8;
  // lower house with its round front; the platform above oversails it ahead
  const arc=(cx,r,rx,n)=>[...Array(n+1)].map((_,i)=>{const a=(-90+180*i/n)*Math.PI/180;return[cx+Math.cos(a)*rx,Math.sin(a)*r]}),n=low?6:12,A=[[12.9,-Y],...arc(17.1,Y,2.7,n),[12.9,Y]],h1=7.72;
  k.col(WH);k.kind('hero',13);k.loft(A,5.4,A,h1,{top:0});const E=[[12.9,-Y-.06],...arc(17.3,Y+.25,3.5,n),[12.9,Y+.06]];k.loft(E,h1-.02,E,h1+.24,{top:0,bot:1});k.col(GRN);k.flat(E,h1+.16,1);
  k.house([[2.75,-Y],[12.9,-Y],[12.9,Y],[2.75,Y]],5.1,7.72,WG,GRN,.05,.07);
  // wheelhouse; its bulwark flares out on all sides round the open bridge, lower abaft the look-outs
  const W=[[4.55,-2.3],[12.9,-2.3],[13.35,-1.95],[13.35,1.95],[12.9,2.3],[4.55,2.3]],T=[[4.4,-2.36],[10.95,-2.5],[13.1,-2.6],[13.85,-2.1],[13.85,2.1],[13.1,2.6],[10.95,2.5],[4.4,2.36]],t1=10.9,t0=9.9;
  k.col(WH);k.loft(W,7.7,W,10,{top:0});k.loft(T,t0,T,t1,{top:0,bot:1});const inn=T.map(p=>[p[0]>9?p[0]-.06:p[0]+.06,p[1]*.975]);k.col(WG);k.flat(inn,t1-.55,1);for(let i=0;i<T.length;i++){const j=(i+1)%T.length;k.face([[...inn[j],t1-.55],[...inn[i],t1-.55],[...inn[i],t1],[...inn[j],t1]],.8);k.face([[...T[i],t1],[...T[j],t1],[...inn[j],t1],[...inn[i],t1]],1,[0,0,1])}
  k.kind('hi',13);k.col(WG);for(const y of[-1.5,-.75,0,.75,1.5])k.face([[13.36,y,9.6],[13.36,y,9.92],[13.8,y,9.92]],.8,[0,1,0]),k.face([[13.36,y,9.6],[13.36,y,9.92],[13.8,y,9.92]],.8,[0,-1,0]);k.kind('hero',13);
  // the two look-out tubs on the bridge sides
  for(const s of[1,-1]){const P=arc(0,1,.8,low?4:8).map(([a,b])=>[9.65+b*1.25,s*(2.3+a)]);if(s>0)P.reverse();k.col(WH);k.loft(P,t0+.03,P,t1+.06,{top:0,bot:1});k.col(WG);k.flat(P.map(p=>[9.65+(p[0]-9.65)*.95,s*2.3+(p[1]-s*2.3)*.95]),t1-.4,1)}
  // wings on braced legs: the fore part of the screen stands higher
  for(const s of[1,-1]){const y0=Y*s,y1=4.5*s,a=Math.min(y0,y1),b=Math.max(y0,y1),e=.07;k.col(WH);k.block(9,13.3,a,b,7.66,7.8,{bot:1});k.block(9,13.3,s>0?y1-e:y1,s>0?y1:y1+e,7.8,8.6);k.block(9,9+e,a,b,7.8,8.6);k.block(13.3-e,13.3,a,b,7.8,9.1);k.block(11.1,13.3,s>0?y1-e:y1,s>0?y1:y1+e,8.58,9.1);k.col(GRN);k.flat([[9.07,a+.06],[13.2,a+.06],[13.2,b-.06],[9.07,b-.06]],7.81,1);k.col(WH);
    for(const x of[9.1,11.15,13.2])k.bar([x,y1-.08*s,d(x)],[x,y1-.08*s,7.7],.12,.12,[0,1,0]);k.kind('hi',11);for(const x of[9.1,11.15]){k.bar([x,y1-.08*s,5.5],[x+2.05,y1-.08*s,7.65],.07,.07,[0,1,0]);k.bar([x+2.05,y1-.08*s,5.5],[x,y1-.08*s,7.65],.07,.07,[0,1,0])}k.kind('hero',11);
    if(s>0){k.col([206,32,40]);k.block(11.2,13.25,y1,y1+.02,8.75,9.1)}
    // lockers and drum under the wing
    k.kind('hi',11);k.col(WG);k.block(12.2,13.4,s>0?Y:-Y-.7,s>0?Y+.7:-Y,5.45,6.5);k.turn([14.3,(Y+.55)*s,5.5],[0,0,1],[[.42,0],[.42,1.1],[.46,1.12],[.46,1.2],[0,1.25]],low?6:10);k.kind('hero',11)}
  // windows
  const ws=(x,y,h,w,hh)=>{const s=Math.sign(y);s>0?k.win([x+w/2,y],[x-w/2,y],h-hh/2,h+hh/2,{g:0,d:.03}):k.win([x-w/2,y],[x+w/2,y],h-hh/2,h+hh/2,{g:0,d:.03})};
  for(const s of[1,-1]){for(const x of[17.1,15.6,14.1])ws(x,(Y+.01)*s,7.1,.5,.66);for(const x of[9.05,7.75,6.36])ws(x,2.31*s,9.1,.5,.72);k.col([88,70,54]);k.block(11.7,12.35,s>0?2.3:-2.34,s>0?2.34:-2.3,7.8,9.5);k.col(WG);k.block(4.6,5.1,s>0?2.3:-2.34,s>0?2.34:-2.3,7.8,9.6)}
  for(const y of[-1.2,0,1.2])k.win([13.36,y-.36],[13.36,y+.36],8.55,9.3,{g:0,d:.03});
  k.kind('hi',12);for(const s of[1,-1]){for(const[x,z]of[[8,6.9],[4.2,6.9]])k.port([x,(Y+.02)*s,z],[0,s,0],.17,WH);k.port([12.6,2.32*s,9.35],[0,s,0],.15,WH);k.port([18.9,2.1*s,6.9],[.66,.75*s,0],.18,WH)}
  // bell and honours board on the round front
  k.col([196,170,70]);k.block(19.8,19.86,-.6,.6,6.3,7.3);k.col([176,178,176]);k.block(19.86,19.88,-.5,.5,6.4,7.2);k.turn([20.15,0,7],[0,0,1],[[0,-.3],[.2,-.3],[.15,-.05],[.05,0],[0,0]],8);
  // name board
  k.kind('hi',5);for(const s of[1,-1]){k.col([196,186,150]);k.block(5.3,7.65,s>0?2.42:-2.47,s>0?2.47:-2.42,10.18,10.72);k.text('WELLINGTON',[6.48,2.48*s,10.33],[-s,0,0],[0,0,1],.42,[24,24,26],2.15,'sans')}
  // what stands on the bridge: radar on its post, lights, whip aerial; a yellow chest on the platform
  k.kind('hi',12);k.col(WH);k.rod([13,0,10.3],[13,0,13.3],.07,6);k.block(12.9,13.4,-.15,.15,12.1,12.3);k.bar([13.2,-.75,12.45],[13.2,.75,12.45],.14,.12);k.bar([13.1,-.95,13.45],[13.1,.95,13.45],.16,.12);k.turn([13,0,12.7],[0,0,1],[[.0,0],[.18,.02],[.2,.14],[.12,.3],[0,.34]],8);k.line([11.2,.6,10.3],[11.2,.6,17.2],.025);
  k.col(BUFF);k.block(15.9,17.5,.9,2.3,7.9,8.35,{b:.05});k.kind('hero',0)}
function amidships(k){const{B,low}=k;k.kind('hero',-2);const d=x=>sheer(x)-.03;
  // funnel
  const X=-1.9,f=(h,a=1.33,b=1.2)=>[X-(h-5)*.012,h,a,b];k.col(BUFF);k.tube([f(5),f(10.6)],28);k.col(BLK);k.tube([f(10.55,1.37,1.24),f(10.78,1.41,1.28),f(10.86,1.41,1.28)],28);k.col([34,30,28]);k.flat([...Array(20)].map((_,i)=>{const a=i/20*6.2832;return[X-.06+Math.cos(a)*1.34,Math.sin(a)*1.22]}),10.8,1,.5);
  k.col(BUFF);k.tube([f(5,1.52,1.38),f(5.22,1.52,1.38),f(5.28,1.33,1.2)],28);k.kind('hi',-2);k.tube([f(8.35,1.35,1.22),f(8.42,1.35,1.22)],20);k.rod([X+.2,1.3,5.2],[X+.15,1.3,10.5],.05,5);k.rod([X+1.45,.3,5.2],[X+1.4,.3,11.4],.06,5);
  // the company's arms on a white ground
  for(const s of[1,-1]){const at=(a,h,e=0)=>[X-.05+Math.cos(a)*(1.36+e),s*Math.sin(a)*(1.23+e),h],a0=Math.PI/2+.02,a1=a0+.5,Q=(u0,u1,v0,v1,c,e)=>{k.col(c);const f=(u,v)=>at(mix(a0,a1,u),mix(8.5,9.5,v),e);k.face([f(u0,v0),f(u1,v0),f(u1,v1),f(u0,v1)],1,[Math.cos((a0+a1)/2),s*Math.sin((a0+a1)/2),0])};Q(0,1,0,1,[214,212,202],0);Q(.36,.64,.3,.66,[40,44,78],.01);Q(.14,.32,.2,.62,[52,52,58],.01);Q(.68,.86,.2,.62,[52,52,58],.01);Q(.4,.6,.68,.88,[70,62,50],.01);Q(.2,.8,.08,.18,[66,62,56],.01)}
  // locker, skylights, chest
  k.kind('hi',-8);const Y=BUFF;k.col(Y);k.block(-4.5,-3.4,1.2,2.4,d(-4),5.75,{b:.04});
  const sky=(a,b)=>{const e=5.45,r=5.98;for(const s of[1,-1]){k.col(Y);k.block(a,b,s>0?.2:-1.95,s>0?1.95:-.2,d(b)-.05,e);const n=low?4:9;k.face(s>0?[[b,2,e],[a,2,e],[a,.2,r],[b,.2,r]]:[[a,-2,e],[b,-2,e],[b,-.2,r],[a,-.2,r]]);k.col([222,224,218]);for(let i=0;i<n;i++){const x=mix(a+.15,b-.15,(i+.5)/n);k.bar([x,1.95*s,e+.04],[x,.22*s,r+.03],.13,.04)}}
    k.col(Y);for(const x of[a,b])k.face(x===b?[[x,-1.95,e],[x,1.95,e],[x,.1,r],[x,-.1,r]]:[[x,1.95,e],[x,-1.95,e],[x,-.1,r],[x,.1,r]])};sky(-8.3,-5.15);sky(-14.5,-10.9);
  k.col(Y);k.block(-10.3,-8.4,-1.9,2.1,4.95,6.55,{b:.04});k.col(WH);k.block(-15.6,-15,1.4,2,4.95,6.1,{b:.05});
  for(const s of[1,-1])for(const x of[-13,-6.5,1.5])k.turn([x,4.4*s,sheer(x)-.04],[0,0,1],[[.16,0],[.16,.55],[.28,.6],[.28,.72],[0,.8]],low?5:8);
  k.kind('hero',0)}
function quarterdeck(k){const{B,low}=k;
  // glazed shelter over the after deck: eaves follow the ship's side, ridge on the centre line
  const xs=[-18,-19.8,-21.6,-23.4,-25.2,-27,-28.8,-30.6,-32.4,-34.2,-35.9,-37.4,-38.6],e=x=>wb(x,low2(x))-.14,eh=x=>5.25,rh=x=>x>-26?mix(5.3,5.92,Math.max(0,(-21-x)/5)):x>-36.8?5.92:mix(5.92,5.4,(-36.8-x)/1.8);
  const P=xs.map(x=>[x,e(x)]),end=[[-39.5,2.3],[-40,1],[-40,-1],[-39.5,-2.3]],all=[...P,...end,...P.slice().reverse().map(p=>[p[0],-p[1]])];
  k.kind('hero',-28);k.col([214,217,218]);for(let i=0;i<xs.length-1;i++)for(const s of[1,-1]){const a=xs[i],b=xs[i+1],q=[[a,e(a)*s*1.03,eh(a)],[b,e(b)*s*1.03,eh(b)],[b,0,rh(b)],[a,0,rh(a)]];k.face(q,1,[0,s*.2,.97]);k.face(q,.5,[0,-s*.2,-.97])}
  {const z=xs[xs.length-1],L=[[z,e(z),eh(z)],...end.map(p=>[...p,5.25]),[z,-e(z),eh(z)]];for(let i=0;i<L.length-1;i++){const t=[L[i],L[i+1],[z,0,rh(z)]];k.face(t,1,[-.3,0,.95]);k.face(t,.5,[.3,0,-.95])}}
  for(let i=0;i<all.length-1;i++){const a=all[i],b=all[i+1],ha=low2(a[0]),hb=low2(b[0]),ta=5.25,tb=5.25,c=[[...b,hb],[...a,ha],[...a,ta],[...b,tb]];
    B.M0=B.M;B.M=B.mesh('clear');B.flag=13;B.c=[150,182,176];k.face(c,1);B.M=B.M0;B.flag=0;
    k.col(WH);k.bar([...a,ha],[...a,ta],.07,.07,[0,1,0]);const m=(p,h,t,f)=>[...p,mix(h,t,f)];k.bar(m(a,ha,ta,.99),m(b,hb,tb,.99),.08,.12);k.bar(m(a,ha,ta,.52),m(b,hb,tb,.52),.05,.05);k.kind('hi',-28);k.bar(m(a,ha,ta,.02),m(b,hb,tb,.02),.05,.08);if(!low){const q=[mix(a[0],b[0],.5),mix(a[1],b[1],.5)];k.bar([...q,mix(ha,hb,.5)],[...q,mix(ta,tb,.5)],.04,.04,[0,1,0])}k.kind('hero',-28)}
  // ladder frame and ensign staff
  k.kind('hi',-28);k.col(WH);for(const x of[-25.4,-26])k.rod([x,1,5.5],[x,1,7.95],.05,5);for(const h of[6.6,7.2,7.9])k.line([-25.4,1,h],[-26,1,h],.03);
  k.col([120,110,96]);k.rod([-40.3,0,3.2],[-40.6,0,8.2],.05,6,.03);k.col([190,24,32]);flag(k,[-40.58,0,8.1],-1,1.9,1)}
function flag(k,[x,y,h],dir,w,hh){const n=5,P=[];for(let i=0;i<=n;i++){const t=i/n;P.push([x+dir*t*w*.55,y+Math.sin(t*5)*.12,h-t*w*.55])}for(let i=0;i<n;i++){const a=P[i],b=P[i+1],q=[a,b,[b[0],b[1],b[2]-hh],[a[0],a[1],a[2]-hh]],s=i%2?.85:1;k.face(q,s,[0,1,0]);k.face(q,s,[0,-1,0])}}
// the quay side has round ports where the river side has square lights
const SP=[34.2,31.9,30.5,29.1,27.7,26.3,24.9,23.5,22.1,20.7,19.3,17.7,14.2,12.7,11.2,6.9,5.4,1.6,.4,-.9,-2.45,-4,-5.5,-7,-8.5];
const UP=[33.6,31.9,30.5,29.1,27.8,26.5,25.2,23.9],SQ=[22.6,21.35,20.1,18.6,17.05,15.5],MID=[13.8,12.3,10.7,6.84,5.26],QD=[3.72,2.95,2.17,1.37],AFT=[-.15,-.9,-2.45,-4,-5.5,-6.2,-7,-7.75,-8.5],LO=[29.4,27.4,25.3,23.3,21.4,18.6,17.1,15.4,13.1,11.5,9.95,8.4,6.1,4.5,2.9],ST=[-15.3,-16.2,-18.4,-20.65,-22.9,-25.3,-27.7,-29.5,-31,-33.2],STW=[-19.1,-19.85,-22.05,-31.6,-32.65];
function sides(k){const{B,low}=k;
  for(const s of[1,-1]){const P=(x,h,r,rim)=>{const q=k.on(x,h,s);q.p=q.p.map((v,i)=>v+q.n[i]*.035);k.kind('hi',x);k.port(q.p,q.n,r,rim)},H=x=>tab([[-20,4.3],[0,4.35],[10,4.48],[15,4.57],[24,4.8],[34,5.12]])(x);
    for(const x of s>0?[...UP,...MID,...AFT]:SP)P(x,H(x),.16,WH);for(const x of LO)P(x,tab([[0,2.27],[10,2.35],[20,2.58],[30,2.84]])(x),.17,WG);for(const x of ST)P(x,2.25,.16,WG);
    const sq=(x,h,w,hh,n=1)=>{const a=k.on(x+w/2,h,s).p,b=k.on(x-w/2,h,s).p,o=(p)=>[p[0],p[1]+s*.03];s>0?k.win(o(a),o(b),h-hh/2,h+hh/2,{g:0,n,d:.02}):k.win(o(b),o(a),h-hh/2,h+hh/2,{g:0,n,d:.02})};k.kind('hero',0);
    for(const x of s>0?SQ:[]){sq(x,H(x)-.16,.62,.34,2);sq(x,H(x)+.21,.62,.3)}k.col([126,118,106]);{const a=k.on(8.78,4.5,s).p;k.block(7.95,9.6,a[1]-.03,a[1]+.03,4.02,4.97)}k.H=WH_HULL;sq(9.18,4.5,.66,.78);sq(8.37,4.5,.66,.78);if(s>0)for(const x of QD)sq(x,4.36,.46,.64);else{const a=k.on(3.3,4.45,s).p;k.col([126,118,106]);k.block(2.5,4.1,a[1]-.03,a[1]+.03,3.98,4.92);sq(3.7,4.45,.64,.78);sq(2.9,4.45,.64,.78)}
    for(const x of STW)sq(x,2.35,.42,.62);for(const x of[-13.8,-16]){const y=s*(wb(x,3)-.44);s>0?k.win([x+.24,y],[x-.24,y],4,4.65,{g:0,d:.03}):k.win([x-.24,y],[x+.24,y],4,4.65,{g:0,d:.03})}
    // plating: a few long strakes that catch the light, belting aft, name on the quarter
    k.kind('hi',0);k.col(WG);if(!low)for(const[h,a,b]of[[3.45,-8.8,38.6],[1.7,-34,37]]){let p=null;for(let i=0;i<=26;i++){const x=mix(a,b,i/26),q=k.on(x,h+.25*Math.max(0,x/40)**2,s).p;q[1]+=s*.012;if(p)k.bar(p,q,.03,.05);p=q}}
    {const q=k.on(-35.2,2.85,s);k.text('WELLINGTON',[q.p[0],q.p[1]+s*.05,2.75],[-s*.985,-.17,0],[0,0,1],.2,[70,70,74],1.5,'sans')}}
  // hawse pipe and cable
  for(const s of[1,-1]){const q=k.on(37.8,5.34,s);k.kind('hero',38);k.col(WH);k.turn([q.p[0],q.p[1]-q.n[1]*.1,q.p[2]-.02],[q.n[0]+.25,q.n[1],q.n[2]-.1],[[.5,0],[.52,.16],[.44,.24],[.3,.24],[.28,.1],[0,.1]],low?8:14);k.col([26,26,28]);
    const a=[q.p[0]+.1,q.p[1]+s*.22,q.p[2]-.1],b=[43.5,s*(1.6),-.4];k.kind('hi',40);const n=low?10:44,sag=t=>-.35*4*t*(1-t);let p=a;for(let i=1;i<=n;i++){const t=i/n,c=[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)+sag(t)];if(low)k.line(p,c,.05);else k.bar(p,c,i%2?.13:.045,i%2?.045:.13);p=c}}
}
function masts(k){const{B,low}=k;k.kind('hero',20);
  k.col(BUFF);k.turn([22.35,0,5.8],[-.112,0,1],[[.5,0],[.26,.45],[.22,.75],[.2,8],[.13,15.6],[.1,17.5],[.0,17.5]],12,{smooth:1});k.turn([20.4,0,23.15],[0,0,1],[[.1,0],[.2,.1],[.2,.28],[0,.3]],8);
  k.bar([21.05,-1.9,17.4],[21.05,1.9,17.4],.1,.1);
  k.turn([-21.55,0,5],[-.025,0,1],[[.45,0],[.24,.45],[.2,.75],[.16,9],[.1,18.6],[0,18.6]],12,{smooth:1});k.col(BLK);k.turn([-22.02,0,23.5],[0,0,1],[[.11,0],[.13,.1],[.13,.3],[0,.32]],6);
  // standing rigging
  k.col([70,70,72]);const r=low?.02:.014;for(const s of[1,-1]){for(const[x,y,h]of[[14.6,5.1,5.55],[16.2,5.1,5.6],[17.8,5,5.65],[19.2,5,5.75]])k.line([20.5,0,21.6],[x,y*s,h],r);k.line([20.75,1.8*s,17.35],[19.6,4.6*s,5.8],r);k.line([20.5,0,21],[20.75,1.85*s,17.4],r);for(const x of[-24.2,-20.2,-18.8])k.line([-22,0,22.6],[x,4.3*s,x<-20.5?5.25:5],r)}
  k.line([20.6,0,20],[37,0,6.9],r);k.line([20.5,0,22.6],[40,0,7.1],r);k.line([20.4,0,22.4],[12.5,0,10.9],r);k.line([20.4,0,22.9],[-22,0,23.2],r);
  // jackstaff
  k.kind('hi',40);k.col([222,206,160]);k.rod([40.2,0,6.8],[40.05,0,11.2],.06,6,.04);k.col(WH);for(const s of[1,-1])k.line([39,.55*s,6.8],[40.15,0,8.9],.025);union(k,[40.03,0,10.9]);
  // bell, lifebelts, windlass, bollards on the forecastle
  k.col(WG);k.block(37.9,39.3,-.9,.9,6.55,6.95,{b:.1});for(const x of[28.4,27]){for(const s of[1,-1]){k.turn([x,2.5*s,6],[0,0,1],[[.3,0],[.22,.1],[.2,.35],[.3,.45],[0,.5]],8)}}
  k.turn([33.5,0,6.3],[0,0,1],[[.7,0],[.5,.15],[.42,.5],[.6,.62],[.55,.8],[0,.85]],12);
  k.col([222,60,36]);for(const[x,y,h]of[[19.35,1.75,6.9],[19.35,-1.75,6.9],[-14.9,4.9,5.6]])k.turn([x,y,h],[0,1,0],[[.24,-.05],[.38,-.05],[.38,.05],[.24,.05],[.24,-.05]],10)}
function union(k,[x,y,h]){const w=1.5,H=.85,n=3,P=(t,z)=>[x-t*w*.9,y+Math.sin(t*4)*.1,h-t*.45-z*H];for(const s of[1,-1]){const C=(q,c,o)=>{k.B.c=c;k.face(q.map(([t,z])=>{const p=P(t,z);return[p[0],p[1]+s*o,p[2]]}),1,[0,s,0])};C([[0,0],[1,0],[1,1],[0,1]],[28,44,112],0);for(const[c,wd,o]of[[[236,236,236],.16,.006],[[200,28,40],.07,.012]]){C([[0,0],[wd,0],[1,1-wd],[1,1]],c,o);C([[0,1-wd],[1-wd,0],[1,0],[wd,1]],c,o);C([[.5-wd,0],[.5+wd,0],[.5+wd,1],[.5-wd,1]],c,o+.003);C([[0,.5-wd*1.3],[1,.5-wd*1.3],[1,.5+wd*1.3],[0,.5+wd*1.3]],c,o+.003)}}}
function rails(k){const{low}=k;k.kind('hi',20);k.col(WH);const R=(xs,o={})=>{for(const s of[1,-1])k.rail(xs.map(x=>[x,(wb(x,sheer(x))-.12)*s,sheer(x)]),{h:[1.05,.55],gap:2,...o})};
  for(const[a,b]of[[20,38]]){R([...Array(8)].map((_,i)=>mix(b,a,i/7)),{h:[1.15,.6]})}k.kind('hi',0);R([20,13,6,-1,-7,-12,-18],{h:[1,.5]});for(const s of[1,-1])k.rail([[-18.2,4.8*s,4.98],[-18.2,1,4.98]],{h:[1,.5]});
  k.kind('hi',14);const a=[];for(let i=0;i<=8;i++){const t=(-90+180*i/8)*Math.PI/180;a.push([17.3+Math.cos(t)*3.4,Math.sin(t)*2.95,7.95])}k.rail(a,{h:[1,.66,.33]});k.rail([[13.4,2.9,7.95],[17.3,2.95,7.95]],{h:[1,.5]});k.rail([[13.4,-2.9,7.95],[17.3,-2.95,7.95]],{h:[1,.5]});
  k.kind('hi',3);for(const s of[1,-1])k.rail([[8.9,2.75*s,7.8],[2.85,2.75*s,7.8],[2.85,s>0?2.5:-2.7,7.8]],{h:[1,.66,.33]});for(const s of[1,-1])k.stair([.9,2.1*s,5.2],[2.8,2.1*s,7.78],.7,WH)}
// the floating stage on the river side, and its sloping gangway up to the after deck
function pontoon(k){const{low}=k;k.kind('hero',-5);const y0=5.75,y1=8.3,a=-6.3,b=4.4;k.col([38,40,44]);k.block(a,b,y0,y1,-.5,1.45,{b:.05});k.col([92,94,92]);k.flat([[a+.08,y0+.08],[b-.08,y0+.08],[b-.08,y1-.08],[a+.08,y1-.08]],1.465,1);k.col([60,62,64]);k.block(a-.02,b+.02,y1-.01,y1+.07,1.2,1.4);k.block(a-.02,b+.02,y1-.01,y1+.07,.2,.34);
  const g0=[-5.5,7,1.55],g1=[-17.6,5.95,3.15];k.col([88,92,96]);k.kind('hi',-8);k.rail([[1,y1-.12,1.45],[a+.15,y1-.12,1.45],[a+.15,7.7,1.45]],{h:[1.1,.88,.66,.44,.22],gap:1.6});k.col(WH);for(const x of[-5.5,-3,-.5])k.turn([x,y1-.3,1.45],[0,0,1],[[.09,0],[.09,.4],[.13,.42],[.13,.47],[0,.47]],6);k.turn([b-.3,y1-.3,1.45],[0,0,1],[[.14,0],[.16,.3],[.1,.5],[0,.62]],8);k.col([222,60,36]);k.turn([-5.2,y1-.02,2.1],[0,1,0],[[.24,-.05],[.38,-.05],[.38,.05],[.24,.05],[.24,-.05]],10);
  k.kind('hero',2);k.col([150,154,156]);k.block(1.1,4,6,8,1.45,3.5);k.col([176,178,178]);k.block(1,4.1,5.9,8.1,3.5,3.62);k.col([104,110,114]);for(let i=0;i<(low?0:9);i++)k.block(1.2+i*.31,1.24+i*.31,8,8.02,1.5,3.45);k.kind('hero',-14);gang(k,g0,g1,1.1);k.col(GREY);k.block(-19.2,-17.5,4.9,6.5,3.02,3.14);k.col(WH);k.kind('hi',-18);k.rail([[-17.5,6.45,3.14],[-19.2,6.45,3.14],[-19.2,5,3.14]],{h:[1.05,.55],gap:.8})}
function gang(k,p,q,w,c=[96,100,104]){const d=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...d),n=[-d[1]/l*w/2,d[0]/l*w/2],e=(s,h,t)=>[mix(p[0],q[0],t)+n[0]*s,mix(p[1],q[1],t)+n[1]*s,mix(p[2],q[2],t)+h];k.col([86,84,80]);k.face([e(1,0,0),e(-1,0,0),e(-1,0,1),e(1,0,1)],1,[0,0,1]);k.face([e(1,-.06,0),e(-1,-.06,0),e(-1,-.06,1),e(1,-.06,1)],.5,[0,0,-1]);k.col(c);
  for(const s of[1,-1]){k.bar(e(s,-.02,0),e(s,-.02,1),.07,.2);k.bar(e(s,1.05,0),e(s,1.05,1),.06,.06);const N=Math.max(3,Math.round(l/(k.low?2.4:1.2)));for(let i=0;i<=N;i++)k.bar(e(s,0,i/N),e(s,1.05,i/N),.04,.04,[0,1,0]);if(!k.low)for(const h of[.35,.7])k.line(e(s,h,0),e(s,h,1),.015)}}
// the quay side: a steel pontoon and a timber dolphin between ship and wall, the covered brow from the pavement, a landing and the steps up to her deck
const BROW=false,QW=-21.9,PAV=3.7,PAR=4.95,BLUE=[40,66,128],TIMB=[58,50,40];
function pier(k,ctx){const{B,low}=k;
  // pontoon (survey outline), its raised housing at the far end
  k.kind('hero',-5,-9);k.col([52,54,56]);k.block(-10.5,.6,-10.5,-6.5,-.5,1.4,{b:.04});k.col([96,94,88]);k.flat([[-10.4,-10.4],[.5,-10.4],[.5,-6.6],[-10.4,-6.6]],1.415,1);k.col([44,46,48]);k.block(-10.5,-8.6,-10.5,-6.5,1.4,2.25);k.col([84,54,44]);k.block(.6,14,-5.95,-5.45,-.3,.45);
  // dolphin: planked faces between square piles, and the heavy frame on it
  k.kind('hero',5,-9);k.col(TIMB);k.block(.9,7.8,-10.5,-6,-1,2.35);k.col(mixc(TIMB,[120,110,92],.35));k.flat([[.9,-10.5],[7.8,-10.5],[7.8,-6],[.9,-6]],2.36,1);for(const[x,y]of[[7.9,-10.5],[7.9,-8.9],[7.9,-7.6],[7.9,-6.1],[5.5,-10.6],[3,-10.6],[.9,-10.6]]){k.col(mixc(TIMB,[92,84,66],(x*7+y*3)%1>.5?.5:.2));k.block(x-.18,x+.18,y-.18,y+.18,-1,2.55)}
  k.col([44,42,40]);for(const y of[-9.8,-8.3])k.block(4.9,5.2,y-.15,y+.15,2.3,3.95);k.block(4.85,5.25,-10.05,-8.05,3.6,3.95);if(!low){k.kind('hi',6,-9);k.col([40,36,30]);for(let i=0;i<8;i++)k.block(7.8,7.83,-10.4,-6.1,-.9+i*.4,-.86+i*.4);k.col([216,214,206]);k.block(7.86,7.89,-8.6,-7.8,1.75,2)}
  // (not to be seen in the 2026 photograph from Waterloo Bridge: BROW=false leaves it out)
  if(BROW){
  // brow: two lattice girders over deep lettered side plates, with a blue awning
  const x=-6,w=1.9,y0=-10,h0=3.5,y1=QW-.3,h1=PAR,H=2.25,at=(t,s,h)=>[x+s*w/2,mix(y0,y1,t),mix(h0,h1,t)+h],n=low?5:8;k.kind('hero',-6,-16);k.col([92,92,90]);k.face([at(0,1,0),at(0,-1,0),at(1,-1,0),at(1,1,0)],1,[0,0,1]);k.face([at(0,1,-.5),at(0,-1,-.5),at(1,-1,-.5),at(1,1,-.5)],.5,[0,0,-1]);
  for(const s of[1,-1]){k.col([206,204,194]);const q=[at(0,s,-.5),at(1,s,-.5),at(1,s,.35),at(0,s,.35)];k.face(q,1,[s,0,0]);k.face(q,.8,[-s,0,0]);k.bar(at(0,s,.38),at(1,s,.38),.12,.1);k.bar(at(0,s,H),at(1,s,H),.1,.1);for(let i=0;i<=n;i++)k.bar(at(i/n,s,.35),at(i/n,s,H),.09,.09,[1,0,0]);for(let i=0;i<n;i++)k.bar(at(i/n,s,i<n/2?H:.35),at((i+1)/n,s,i<n/2?.35:H),.07,.07,[1,0,0]);k.kind('hi',-6,-16);k.line(at(0,s*.94,1.1),at(1,s*.94,1.1),.03);const c=at(.5,s,-.2),L=Math.hypot(y1-y0,h1-h0),d=[0,(y1-y0)/L,(h1-h0)/L];c[0]+=s*.03;k.text('HQS WELLINGTON',c,d.map(v=>v*-s),[0,-d[2]*Math.sign(d[1]),Math.abs(d[1])],.5,[34,34,36],5.4,'sans');k.kind('hero',-6,-16)}
  for(const[a,b,z,N]of[[-1.15,0,.28,[-.25,0,1]],[0,1.15,.28,[.25,0,1]]]){const q=[[a,a?0:z],[b,b?0:z]].map(([u,v])=>[0,1].map(t=>[x+u,mix(y0+.9,y1-.4,t),mix(h0,h1,t)+H+.06+v])),f=[q[0][0],q[1][0],q[1][1],q[0][1]];k.col(BLUE);k.face(f,1,un3(N));k.col([64,84,130]);k.face(f,.6,un3(N).map(v=>-v));k.col(BLUE);const e=a?q[0]:q[1],g=e.map(p=>[p[0],p[1],p[2]-.22]),F=[e[0],e[1],g[1],g[0]];k.face(F,1,[a?-1:1,0,0]);k.face(F,.7,[a?1:-1,0,0])}
  // steps down inside the parapet
  k.kind('hero',-6,-23);k.col([120,122,122]);for(let i=0;i<5;i++)k.block(x-w/2,x+w/2,QW-1.2-(i+1)*.32,QW-1.2-i*.32,PAV-.05,mix(PAR,PAV,(i+1)/5.5));k.block(x-w/2,x+w/2,QW-1.25,QW-.3,PAV-.05,PAR);k.col([70,74,78]);for(const s of[1,-1])k.rail([[x+s*w/2,QW-.3,PAR],[x+s*w/2,QW-1.2,PAR],[x+s*w/2,QW-2.8,PAV]],{h:[1.05,.55],gap:1});{const[a,b]=[k.map(x-w/2,QW-.2),k.map(x+w/2,QW-.2)],[c,d]=[k.map(x-w/2,QW-2.8),k.map(x+w/2,QW-2.8)];ctx.colliders.push(['w',...a,...c],['w',...b,...d],['w',...c,...d])}
  }
  // landing on white legs, steps up to the boat deck, side platform and steps down to the dolphin
  k.kind('hero',-5,-8.5);k.col([150,152,152]);k.block(-8,-2.6,-10.2,-7.6,3.36,3.5);k.col(WH);for(const px of[-7.9,-5.3,-2.7])for(const py of[-10.1,-7.7])k.block(px-.06,px+.06,py-.06,py+.06,1.4,3.4);k.kind('hi',-5,-8.5);k.rail([[-7,-10.15,3.5],[-7.95,-10.15,3.5],[-7.95,-7.65,3.5],[-7.1,-7.65,3.5]],{h:[1.1,.73,.36],gap:.9});k.rail([[-5,-10.15,3.5],[-2.65,-10.15,3.5],[-2.65,-9,3.5]],{h:[1.1,.73,.36],gap:.9});k.rail([[-5.9,-7.65,3.5],[-2.65,-7.65,3.5]],{h:[1.1,.73,.36],gap:.9});
  k.stair([-6.5,-7.6,3.5],[-6.5,-5.3,sheer(-6)],1,WH);k.stair([-2.6,-8.4,3.45],[-.4,-8.4,2.4],1,WH);k.stair([2.6,-7.3,2.36],[1,-7.3,3.05],.9,[58,60,62]);k.col([150,152,152]);k.block(-1,1.2,-7.8,-5.2,2.95,3.05);k.col(WH);k.rail([[-1,-5.4,3.05],[-1,-7.75,3.05],[1.15,-7.75,3.05]],{h:[1.05,.55],gap:.8});for(const px of[-.9,1.1])k.block(px-.05,px+.05,-7.75,-7.65,1.4,2.95);
  k.rail([[.45,-10.4,1.4],[-8.5,-10.4,1.4]],{h:[1.1,.73,.36],gap:1.5});k.rail([[-8.6,-10.4,2.25],[-10.4,-10.4,2.25],[-10.4,-6.6,2.25]],{h:[1,.5],gap:1.3});k.col([222,60,36]);for(const[a,b,c]of[[1.2,-6.4,3.65],[-4.4,-7.62,4.1]])k.turn([a,b,c],a>0?[1,0,0]:[0,1,0],[[.24,-.05],[.38,-.05],[.38,.05],[.24,.05],[.24,-.05]],10)}
const un3=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
// the two tall tubes that hold her, each in a floating ring, with the chains to them
function columns(k){const{low}=k;for(const[x,y,n]of[[44.6,-3.6,0],[-61,-1,1]]){k.kind('hero',x,y);const S=low?10:18;k.col([82,86,92]);k.turn([x,y,-2],[0,0,1],[[.61,0],[.61,8.7],[.55,8.75],[0,8.75]],S,{smooth:1});k.col([70,76,80]);k.turn([x,y,-.3],[0,0,1],[[2.3,0],[2.3,.75],[2.35,.78],[2.35,.95],[2.25,1],[.8,1]],S);k.col([196,198,196]);for(let i=0;i<7;i++)k.block(x+(n?.3:-.1),x+(n?.5:.1),y+.53+(n?-.02:0),y+.63,.9+i*.5,1.15+i*.5);
    k.kind('hi',x,y);k.col([66,46,36]);const a=n?[-39.6,-.4,1]:[39.2,-.3,1.1],b=n?[x+2.1,y,.7]:[x-1.6,y+1.5,.7];chain(k,a,b,n?1.3:.3,n?60:22)}}
function chain(k,a,b,s,n){let p=a;n=k.low?n>>2:n;for(let i=1;i<=n;i++){const t=i/n,c=[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)-4*s*t*(1-t)];if(k.low)k.line(p,c,.05);else k.bar(p,c,i%2?.14:.05,i%2?.05:.14);p=c}}
// the plain hulls of the map go, and the trees and gates that the survey put in the river (masts and pontoon gates in truth)
export function plan(ctx){const D=ctx.D;D.boats=(D.boats||[]).filter(([,q])=>{const x=(q[0][0]+q[2][0])/2,y=(q[0][1]+q[2][1])/2;return!(x>500&&x<770&&y>40&&y<110)});
  const wet=(x,y)=>x>495&&x<770&&y>30&&y<Math.min(70+(x-500)*.27,102),T=D.pt?.tree;if(T){const k=T.map(([x,y])=>!wet(x,y));if(D.th?.length===T.length)D.th=D.th.filter((_,i)=>k[i]);D.pt.tree=T.filter((_,i)=>k[i])}if(D.gates)D.gates=D.gates.filter(([x,y])=>!wet(x,y))}
export function build(ctx){ctx.B.bake=false;wellington(ctx);temple(ctx)}
