// London Eye Pier: two lattice brows out to a long pontoon under a white wave of a canopy, and the boom that keeps craft off.
import{rng}from'./builder.js?v=9e65f2b7';
import{PI,cos,sin,abs,max,min,hyp,mix,W,wd,sub,add,cr,un,lerp,mt,WHITE,DARK,STEEL,GREYW,PINK}from'./lm_londoneye_kit.js?v=9e65f2b7';
const PALE=mt([216,218,221],.06),HULL=[74,80,88];
export function pier(K){for(const g of[-1,1])brow(K,g);pontoon(K);booms(K)}
function brow(K,g){const{low}=K,c=W(g*33.7,-27,6),L=-7.6,R=-46.5,n=low?10:22,zb=t=>mix(5.0,4.7,(L-t)/(L-R)),H=2.75;K.at(c).c(WHITE);
  for(const e of[-2,2]){const s=g*33.7+e,p=(i,h)=>{const t=mix(L,R,i/n);return W(s,t,zb(t)+h)};K.tube(p(0,0),p(n,0),.13,low?4:7);K.tube(p(0,H),p(n,H),.13,low?4:7);for(let i=0;i<n;i++){K.tube(p(i,i%2?H:0),p(i+1,i%2?0:H),.075,low?3:5)}for(let i=0;i<=n;i+=2)K.tube(p(i,0),p(i,H),.06,low?3:5);
    if(!low){K.at(c,'hi');K.c(STEEL);for(const h of[.5,1.05])K.tube(W(s-Math.sign(e)*.22,L,zb(L)+h),W(s-Math.sign(e)*.22,R,zb(R)+h),.025,4);K.at(c).c(WHITE)}}
  const q=(a,t,h)=>W(g*33.7+a,t,zb(t)+h);K.c([150,152,154]);K.face([q(-2,L,.08),q(2,L,.08),q(2,R,.08),q(-2,R,.08)],[0,0,1]);K.c([120,124,128]);K.face([q(-2,L,-.1),q(2,L,-.1),q(2,R,-.1),q(-2,R,-.1)],[0,0,-1]);
  K.c(WHITE);for(let i=0;i<=n;i+=2){const t=mix(L,R,i/n);K.tube(q(-2,t,H),q(2,t,H),.07,low?3:5);K.tube(q(-2,t,-.02),q(2,t,-.02),.07,low?3:5)}
  // landing where the brow meets the platform, on a pair of piles
  K.c(PALE);K.box(g*33.7-3.4,g*33.7+3.4,-9.5,-4.5,4.5,5.1);if(g>0)K.box(30,g*33.7-3,-8.4,-5,4.5,5.1);K.c([122,118,110]);for(const e of[-2.6,2.6])K.tube(W(g*33.7+e,-8.6,4.5),W(g*33.7+e,-8.6,-2.4),.42,low?5:10);K.c(GREYW);K.rail([W(g*33.7+g*3.3,-9.4,5.1),W(g*33.7+g*3.3,-4.6,5.1),W(g*33.7-g*.5,-4.6,5.1)],{h:[1.1,.7,.35]})}
function pontoon(K){const{low}=K,c=W(-3,-51,4),s0=-55,s1=50,t0=-57,t1=-46.2;K.at(c).c(HULL);K.B.bake=true;K.box(s0,s1,t0,t1,-.6,3.25);K.c([226,228,229]);K.box(s0-.1,s1+.1,t0-.1,t1+.1,3.25,4.3);K.B.bake=false;
  K.c([128,132,134]);K.face([W(s0,t0,4.32),W(s1,t0,4.32),W(s1,t1,4.32),W(s0,t1,4.32)],[0,0,1]);
  // fenders, mooring posts, guard rails
  K.c([34,35,37]);for(let s=s0+1.5;s<s1;s+=low?9:3)K.box(s,s+.45,t0-.42,t0-.1,1.4,4.25);K.c([206,209,212]);for(const s of[-50,-28,28,45])for(const t of[t0-1.3]){K.tube(W(s,t,-2.4),W(s,t,8.6),.45,low?6:12,.45,2);K.c([228,186,40]);K.turn(W(s,t,8.6),[0,0,1],[[.47,-.6],[.47,0],[0,.35]],low?6:12);K.c([206,209,212])}
  K.c(GREYW);for(const L of[[[-55,-46.4],[-36.2,-46.4]],[[-31.2,-46.4],[31.2,-46.4]],[[36.2,-46.4],[50,-46.4],[50,-56.8],[40,-56.8]],[[-55,-46.4],[-55,-56.8],[-44,-56.8]],[[-36,-56.8],[-14,-56.8]],[[-6,-56.8],[14,-56.8]],[[22,-56.8],[33,-56.8]]])K.rail(L.map(([s,t])=>W(s,t,4.32)),{h:[1.1,.74,.38],gap:2});
  // canopy: a long upswept sheet on raking masts
  const n=low?10:36,cv=(s,u)=>{const t=mix(-46.3,-54.2,u),k=abs(s)/37;return W(s,t,7.75+2.5*Math.pow(u,1.5)-.5*Math.pow(k,3))};K.c([238,239,238]);const m=low?3:7;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=mix(-37,36,i/n),b=mix(-37,36,(i+1)/n),q=[cv(a,j/m),cv(b,j/m),cv(b,(j+1)/m),cv(a,(j+1)/m)];let N=un(cr(sub(q[2],q[0]),sub(q[3],q[1])));if(N[2]<0)N=N.map(v=>-v);K.face(q.map(p=>add(p,N,.06)),N);K.face(q.map(p=>add(p,N,-.06)),N.map(v=>-v),.8)}
  K.c(WHITE);for(const u of[0,1])K.sweep([...Array(n+1)].map((_,i)=>cv(mix(-37,36,i/n),u)),.11,low?4:6);for(let s=-36;s<=35;s+=low?14.2:7.1){K.tube(W(s,-48.6,4.3),cv(s,.42),.12,low?4:8);K.tube(W(s,-48.6,6.2),cv(s,.85),.07,low?3:5);K.sweep([0,.33,.66,1].map(u=>cv(s,u)),.07,low?3:5)}
  // leaning masts with stays at either end of the canopy
  for(const[s,d]of[[-41,-1],[-14,1],[13,-1],[40,1]]){const a=W(s,-46.9,4.3),b=W(s+d*1.2,-44.3,14.2);K.c(WHITE);K.tube(a,b,.2,low?5:10,.1,2);K.c(STEEL);for(const e of[-7,7])K.tube(b,cv(max(-36,min(35,s+e)),.5),.025,3)}
  // kiosk, screens, life-rings and passengers
  K.c([232,233,234]);K.box(-6,6,-49.5,-47.2,4.32,6.9);K.c([52,70,78]);K.box(-5.2,5.2,-49.56,-49.5,5.3,6.5,'u');K.c([176,48,40]);K.box(-36,-33,-55.2,-53.2,4.32,5.3);if(!low){K.at(c,'hi');for(const s of[-30,-12,12,30]){K.c([224,64,40]);const o=W(s,-46.55,5.0);K.sweep([...Array(14)].map((_,i)=>add(add(o,wd(1,0,0),cos(i/14*2*PI)*.33),[0,0,1],sin(i/14*2*PI)*.33)),.065,6,1)}K.c([30,60,120]);K.box(-20,-16,-46.34,-46.3,5.0,6.0,'uv');K.text('London Eye Pier',W(-18,-46.28,5.5),wd(-1,0,0),[0,0,1],.5,[255,255,255],{w:3.6});K.text('London Eye Pier',W(-18,-46.36,5.5),wd(1,0,0),[0,0,1],.5,[255,255,255],{w:3.6});K.c([120,92,66]);for(let s=-28;s<30;s+=6){K.box(s,s+2,-47.6,-47.2,4.72,4.8);K.box(s+.1,s+.2,-47.55,-47.25,4.32,4.72);K.box(s+1.8,s+1.9,-47.55,-47.25,4.32,4.72)}}}
function booms(K){const{low}=K;for(const g of[-1,1]){const a=W(g*55.5,-45,1.6),b=W(g*(g<0?104:92),12.2,1.6),N=low?4:11;K.at(lerp(a,b,.5));const d=sub(b,a),n=un([-d[1],d[0],0]);for(let i=0;i<N;i++){const p=lerp(a,b,(i+.03)/N),q=lerp(a,b,(i+.97)/N);for(const e of[-.42,.42]){K.c([158,162,164]);K.tube(add(p,n,e),add(q,n,e),.4,low?6:12,.4,3);if(!low){K.at(p,'hi').c(DARK);for(const k of[.02,.5,.97]){const m=lerp(p,q,k);K.turn(add(m,n,e),un(d),[[.4,-.09],[.45,-.09],[.45,.09],[.4,.09]],10)}K.at(lerp(a,b,.5))}}K.c(DARK);K.bar(add(q,n,-.6),add(q,n,.6),.35,.25)}
    // the slack ends at a pile by the wall
    K.c([118,114,106]);K.tube([b[0],b[1],-2.4],[b[0],b[1],4.6],.4,low?6:12,.4,2)}}
