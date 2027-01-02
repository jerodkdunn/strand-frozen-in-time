// Apollo Victoria Theatre, built as the New Victoria Cinema (E. Wamsley Lewis, 1930): two nearly equal fronts, Wilton Road (west) and Vauxhall Bridge Road (east).
// Levels and windows of the stage end come from street photographs flattened on the survey line. u runs from the stage end (south) to the entrance end (north) on both fronts, heights are above sea level.
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{glass,sign}from'./facade.js?v=2b0547ed';
import{lump}from'./orders.js?v=2b0547ed';
export const NUM=[24609];
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot;
let ctx,B,low,seed=3;
const mt=(m,c,k=1)=>{B.m=m;B.c=k===1?c:c.map(v=>v*k);B.flag=0;B.p2=0;B.emis=0},bake=(b,f)=>{const o=B.bake;B.bake=b;f();B.bake=o};
const hi=f=>{if(low)return;const k=B.kind,m=B.M;B.kind='hi';B.M=B.mesh('hi');f();B.kind=k;B.M=m},big=f=>{if(!low)f()};
// a wall path whose light is baked, from height h0 to h1
const lit=(pts,h0,h1,res=.5)=>{const F=new Frame(pts),R=B.rect(F.L,h1-h0,res);R.y0=h0;R.pts=F.p;F.R=R;return F};
// flat wall a..z, h0..h1 standing at d, with rectangular openings H=[[s0,s1,h0,h1],...] left out
function wall(F,a,z,h0,h1,d=0,H=[]){H=H.filter(o=>o[1]>a+.001&&o[0]<z-.001&&o[3]>h0+.001&&o[2]<h1-.001);const ys=[...new Set([h0,h1,...H.flatMap(o=>[o[2],o[3]]).filter(y=>y>h0&&y<h1)].map(y=>+y.toFixed(4)))].sort((p,q)=>p-q);
  for(let i=0;i<ys.length-1;i++){const y0=ys[i],y1=ys[i+1],m=(y0+y1)/2;let s=a;for(const o of H.filter(o=>o[2]<m&&o[3]>m).sort((p,q)=>p[0]-q[0])){if(o[0]>s)B.panel(F,s,o[0],y0,y1,d);s=Math.max(s,o[1])}if(s<z)B.panel(F,s,z,y0,y1,d)}}
// the four sides of an opening, from d back to d-dep
function rev(F,a,b,c,e,d,dep,f='lrtb'){const q=F.breaks(a,b);if(f.includes('l'))B.q(F,[a,c,d],[a,c,d-dep],[a,e,d-dep],[a,e,d],[1,0,0],'s',[.85,.5,.5,.8]);if(f.includes('r'))B.q(F,[b,c,d],[b,c,d-dep],[b,e,d-dep],[b,e,d],[-1,0,0],'s',[.85,.5,.5,.8]);
  for(let i=0;i<q.length-1;i++){if(f.includes('b'))B.q(F,[q[i],c,d],[q[i+1],c,d],[q[i+1],c,d-dep],[q[i],c,d-dep],[0,1,0],'t',[1,1,.6,.6]);if(f.includes('t'))B.q(F,[q[i],e,d],[q[i+1],e,d],[q[i+1],e,d-dep],[q[i],e,d-dep],[0,-1,0],'t',[.6,.6,.35,.35])}}
const gl=(F,a,b,c,e,d,type,col,o)=>{const q=F.breaks(a,b);for(let i=0;i<q.length-1;i++)glass(B,F,q[i],q[i+1],c,e,d,type,(seed+=17)&255,col,o)};
// a metal window: glass in a plain border, nx upright and ny level bars, each [place 0..1]
function win(F,a,b,c,e,d,col,ny=[],nx=[],t=.05){gl(F,a,b,c,e,d,4,col);if(low&&t<.07)return;mt(MAT.PLAIN,col);const f=()=>{for(const y of ny){const h=c+(e-c)*y;B.box(F,a,b,h-t/2,h+t/2,d,d+.045,'ft')}for(const x of nx){const s=a+(b-a)*x;B.box(F,s-t/2,s+t/2,c,e,d,d+.05,'flr')}};f()}
const ring=(x,y,r)=>Array.from({length:24},(_,i)=>[x+cos(i*PI/12)*r,y+sin(i*PI/12)*r]);
// filled outline facing the street, points [s,h]
function fill(F,pts,d,ao=1){const c=pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0]),V=p=>B.fv(F,p[0],p[1],d,0,0,1,p[0],p[1],ao),m=V(c),v=pts.map(V);for(let i=0;i<v.length;i++)B.tri(m,v[i],v[(i+1)%v.length])}
const flat=(pts,h,up=1)=>B.poly(pts,[],h,up,ctx.triF);
const SW=[-1391.58,-1610.43],SE=[-1360.31,-1597.07],NE=[-1379.85,-1549.92],NW=[-1409.06,-1561.13];
const CREAM=[216,206,184],LOW=[178,166,146],BLACK=[24,24,27],STEEL=[70,72,70],BRONZE=Object.assign([62,54,44],{mt:.8}),GREEN=[22,122,62],LIME=[92,170,58],DKG=[14,46,30],CAP=[150,150,144],ROOFC=[120,122,120];
// Everything hangs on the lowest lip of the triple string, SB: 8.1 on Vauxhall Bridge Road, 9.15 on Wilton Road, whose pavement is higher.
const K=1.05,WIN=[1.4,5.45,9.6,13.7],WW=.77,TE=14.5,RR=.95,REC=-.16;let SB=8.1;
const Z=h=>SB+(h-7.8)*K,LINE=k=>Z(9.7+1.235*k),GLOW=[150,255,200];
const foot=(F,s,e=.4)=>{const p=F.at(s,.5);return ctx.GH(p[0],p[1])-e};
const pale=(k=1)=>mt(MAT.CONCRETE,CREAM,k),base=(k=1)=>mt(MAT.CONCRETE,LOW,k),blk=(k=1)=>mt(MAT.GRANITE,[BLACK[0]*k,BLACK[1]*k,BLACK[2]*k]);
function front(a,b,flip){SB=flip?9.15:8.1;const TOP=Z(19.5),F=lit([a,b],2.6,24.2,.42),L=F.L,UE=L-TE-RR;
  // G: the banded part, whose far end turns back in a quarter round
  const arc=Array.from({length:7},(_,i)=>{const t=PI/2*i/6;return[UE+sin(t)*RR,-RR+cos(t)*RR]}),gp=[[0,0],...arc].map(([u,d])=>F.at(flip?L-u:u,d).slice(0,2));if(flip)gp.reverse();const G=lit(gp,2.6,24.2,.42),GE=G.L;
  const mk=(F,L)=>{const W=(u,v)=>flip?[L-v,L-u]:[u,v];return{W,bx:(u,v,h0,h1,d0,d1,f='flrtb')=>{const[p,q]=W(u,v);B.box(F,p,q,h0,h1,d0,d1,f)},pn:(u,v,h0,h1,d)=>{const[p,q]=W(u,v);B.panel(F,p,q,h0,h1,d)},op:(u,v,h0,h1)=>[...W(u,v),h0,h1],md:(u,v,p)=>{const[x,y]=W(u,v);B.mould(F,x,y,p,{m0:0,m1:0})}}};
  const{W,bx,pn,op,md}=mk(G,GE),g=Math.min(foot(F,2),foot(F,L/2),foot(F,L-2));
  // ---- bands: eight lips 1.3 m apart; on the stage end every other tier is a recessed row of windows
  const SE_=15.6,rows=[0,1,2,3].map(i=>[LINE(2*i),LINE(2*i+1)]),wins=rows.flatMap(([p])=>WIN.map(c=>op(c-WW,c+WW,p+.2,p+1.16)));
  pale();bake(true,()=>{const[p,q]=W(0,SE_);wall(G,p,q,Z(8.6),TOP,REC,wins);pn(SE_,GE,Z(8.6),TOP,0);let y=Z(8.6);for(const[p0,p1]of[...rows,[TOP,0]]){bx(0,SE_,y,p0,REC,0);y=p1}});
  for(const o of wins){pale(.9);rev(G,...o,REC,.14,'lrtb');win(G,...o,REC-.14,STEEL,[.5],[.25,.5,.75],.05)}
  for(let k=0;k<8;k++){const y=LINE(k);pale(1.04);md(0,GE,low?[[REC,y-.12],[.26,y-.07],[.26,y+.06],[REC,y+.14]]:[[REC,y-.2],[.08,y-.18],[.1,y-.1],[.24,y-.08],[.28,y-.03],[.28,y+.07],[.2,y+.1],[REC,y+.14]]);mt(MAT.PLAIN,GLOW);B.emis=.55;pn(0,GE,y-.005,y+.045,.286);B.emis=0}
  // fluted coping
  pale(1.02);bake(true,()=>md(0,GE,[[0,Z(18.95)],[.1,Z(18.97)],[.1,Z(19.05)],[.02,Z(19.08)],[.02,Z(19.38)],[.16,Z(19.4)],[.16,TOP],[-.45,TOP],[-.45,TOP-.9]]));big(()=>{pale(.98);const n=Math.round(GE/.42);for(let i=0;i<n;i++){const s=GE*(i+.5)/n;B.box(G,s-.1,s+.1,Z(19.06),Z(19.4),.02,.12,'flr')}});
  // triple string over the lower wall
  pale(.98);bake(true,()=>md(0,GE,[[0,SB-.06],[.44,SB-.03],[.46,SB+.2],[.3,SB+.25],[.3,SB+.3],[.5,SB+.34],[.5,SB+.5],[.32,SB+.54],[.32,SB+.6],[.5,SB+.64],[.5,SB+.82],[.1,SB+.9],[0,SB+.92]]));mt(MAT.PLAIN,GLOW);B.emis=.5;for(const h of[.07,.4,.71])pn(0,GE,SB+h,SB+h+.045,.512);B.emis=0;
  hi(()=>{for(let u=.4;u<GE-2;u+=5.4){mt(MAT.PLAIN,[40,40,42]);bx(u-.25,u+.25,SB+.85,SB+1.25,.3,.62);bx(u-.05,u+.6,SB+.84,SB+.88,.2,.75)}});
  // ---- lower wall under the bands
  const y0=SB-3.15,lo=[[.45,1.95],[3.0,4.9],[8.6,10.1],[13.4,15.1]].map(o=>[...o,SB-1.2,SB-.6]),dr=[[5.7,7.7,g,SB-.42],[8.55,10.1,g,SB-2.4],[13.4,15.1,g,SB-2.35]],ex=[17.6,21.6,25.6,29.6].map(u=>[u,u+2.1,g,SB-2.1]),H=[...lo,...dr,...ex].map(o=>op(...o));
  base();bake(true,()=>{const[p,q]=W(0,GE);wall(G,p,q,g,SB+.1,0,H)});for(const o of H)base(.85),rev(G,...o,0,.3,'lrt');
  for(const o of lo)win(G,...op(...o),-.3,STEEL,[.5],[.25,.5,.75],.05);
  for(const o of[...dr,...ex]){const[p,q]=W(o[0],o[1]),y=foot(F,(p+q)/2,0),m=(p+q)/2,tall=o[3]>SB-1,e=Math.min(o[3],y+2.5);mt(MAT.PLAIN,BRONZE);B.panel(G,p,q,g,o[3],-.3);if(tall){mt(MAT.PLAIN,[30,30,32]);B.panel(G,p+.15,q-.15,y+2.55,o[3]-.15,-.27)}hi(()=>{mt(MAT.PLAIN,[88,78,62]);for(const[x,z]of[[p+.1,m-.04],[m+.04,q-.1]])for(const[h0,h1]of[[y+.15,y+1.0],[y+1.15,e-.15]])if(h1>h0+.1)B.box(G,x+.08,z-.08,h0,h1,-.3,-.27,'flrtb')})}
  base(.96);for(const u of[.05,2.4,5.3,8.1,10.7,12.85,15.7,19.9,24.65,28.65,32.6,35.1])bx(u-.28,u+.28,g,SB,0,.07,'flr');base(.8);{const[s0,s1]=W(0,GE),ds=[...dr,...ex].map(o=>W(o[0],o[1])).sort((p,q)=>p[0]-q[0]);let s=s0;for(const[p,q]of[...ds,[s1,s1]]){if(p>s+.05)B.box(G,s,p,g,foot(F,(s+p)/2,0)+.5,0,.1,'flrt');s=q}}
  const pos=(u,v,h0,h1,c,d=.02)=>{mt(MAT.PLAIN,[46,42,36]);bx(u-.1,v+.1,h0-.1,h1+.1,d,d+.08);mt(MAT.PLAIN,c);B.emis=.25;pn(u,v,h0,h1,d+.14);B.emis=0};
  pos(11.3,12.25,SB-2.95,SB-1.1,[196,184,120]);for(const[u,c]of[[16.2,GREEN],[20.4,LIME],[24.15,GREEN],[28.15,LIME],[32.9,GREEN]])pos(u,u+.95,SB-2.9,SB-.75,c);
  entrance(F,flip,L,g);
  const q=F.at(flip?7.6:L-7.6,2.2);ctx.glow.push([q[0],q[1],SB-1.2,1],[...F.at(flip?7.6:L-7.6,1).slice(0,2),SB+5,.45]);const z=F.at(flip?L-27:27,1.5);ctx.glow.push([z[0],z[1],SB-1.5,.35]);
}
// The entrance end, measured from a photograph flattened on the Wilton Road front. t runs from the north end of the front, in metres of that picture times K.
function entrance(F,flip,L,g){const T=t=>t*K,W=(a,b)=>{const p=T(a),q=T(b);return flip?[p,q]:[L-q,L-p]},X=t=>flip?T(t):L-T(t),bx=(a,b,h0,h1,d0,d1,f='flrtb')=>{const[p,q]=W(a,b);B.box(F,p,q,h0,h1,d0,d1,f)},pn=(a,b,h0,h1,d)=>{const[p,q]=W(a,b);B.panel(F,p,q,h0,h1,d)},md=(a,b,p)=>{const[x,y]=W(a,b);B.mould(F,x,y,p,{m0:0,m1:0})};
  const BOT=Z(7.45),SIDE=Z(20),CR=Z(21),pv=foot(F,X(7.3),0);
  // stacked quarter drum at the far north end
  {const C=F.at(X(.05),-.9),a0=Math.atan2(F.ny,F.nx),dir=flip?1:-1,A=dir>0?[a0-.05,a0+PI/2]:[a0-PI/2,a0+.05],o={F,s:X(.05),ur:1,a0:A[0],a1:A[1]},r=.95*K;pale();bake(true,()=>B.lathe(C[0],C[1],[[r,BOT],[r,Z(19.2)],[r-.1,Z(19.3)],[r-.1,SIDE-.1]],10,o));for(let k=0;k<8;k++){const y=LINE(k);pale(1.04);B.lathe(C[0],C[1],[[r,y-.14],[r+.2,y-.07],[r+.2,y+.07],[r,y+.14]],10,o);mt(MAT.PLAIN,GLOW);B.emis=.55;B.lathe(C[0],C[1],[[r+.206,y],[r+.206,y+.045]],10,o);B.emis=0}for(const h of[.07,.4,.71]){pale(1.03);B.lathe(C[0],C[1],[[r,SB+h-.14],[r+.28,SB+h-.08],[r+.28,SB+h+.07],[r,SB+h+.12]],10,o);mt(MAT.PLAIN,GLOW);B.emis=.5;B.lathe(C[0],C[1],[[r+.286,SB+h],[r+.286,SB+h+.045]],10,o);B.emis=0}}
  // stepped upright ribs on both sides, [from, to, stands out]
  const ribs=[[.95,1.35,-.35],[1.35,2.1,-.22],[2.1,2.35,-.3],[2.35,2.6,-.16],[2.6,2.85,-.02],[2.85,3.95,-.1],[10.65,11.75,-.1],[11.75,12.35,-.02],[12.35,12.75,-.14],[12.75,13.1,-.24],[13.1,13.4,-.34],[13.4,13.65,-.44],[13.65,14.1,-.6]];
  pale();bake(true,()=>{for(const[a,b,d]of ribs)bx(a,b,BOT,SIDE,-1.2,d,'flr');pn(.0,.95,BOT,SIDE,-.9);bx(0,14.1,SIDE-.02,SIDE,-1.2,-.3,'t')});hi(()=>{pale(.9);for(let h=Z(8.6);h<SIDE-.5;h+=.95)for(const[a,b,d]of ribs)bx(a+.01,b-.01,h,h+.02,d,d+.006,'f');mt(MAT.PLAIN,[92,88,78]);for(const h of[10.7,13.1,15.5,17.9])bx(1.65,1.85,Z(h),Z(h)+.2,-.22,-.2)});
  // recessed centre: raised crest with a fluted curtain of scallops
  pale();bake(true,()=>{for(const[a,b]of[[2.85,4.35],[10.3,11.75]])bx(a,b,SIDE-.1,CR-.15,-1.2,-.12,'flrt');pn(3.9,10.7,BOT,CR,-.75);for(const[a,b,d]of[[3.95,4.35,-.2],[4.35,4.65,-.35],[4.65,4.95,-.5],[10.05,10.35,-.5],[10.35,10.65,-.35],[10.0,10.05,-.5]])bx(a,b,BOT,d>-.25?CR-.1:CR,-.75,d,'flr')});
  {const n=7,w=5.1/n,N=low?3:6;for(let i=0;i<n;i++){const P=Array.from({length:N+1},(_,j)=>{const x=j/N;return[4.95+w*(i+x),-.72+.52*sin(PI*x)**.8*1]}),[p0,p1]=[P[0][0],P[N][0]];const E=P.map(([t,d])=>F.at(X(t),d).slice(0,2));if(!flip)E.reverse();const S=new Frame(E);S.R=null;pale(.94+.05*(i&1));const lo_=i===0||i===n-1?Z(18.0):i===1||i===n-2?Z(18.3):Z(18.5);B.panel(S,0,S.L,lo_,CR+.12,0);B.box(S,0,S.L,CR+.02,CR+.14,0,.05,'ftb')}mt(MAT.LEAD,CAP);bake(true,()=>bx(2.85,11.75,CR-.02,CR,-1.3,-.7,'t'))}
  // black shafts, eight-sided, with ringed lanterns and a globe
  for(const t of[3.48,11.15]){const q=F.at(X(t),.12),sx=X(t),o={F,s:sx,ur:.45};blk();B.lathe(q[0],q[1],[[.62,g],[.62,pv+.6],[.5,pv+.62],[.5,Z(12.1)],[.42,Z(12.15)],[.42,Z(18.6)],[.3,Z(18.65)]],8,o);pale(.95);B.lathe(q[0],q[1],[[.2,Z(18.65)],[.44,Z(18.7)],[.44,Z(18.95)],[.2,Z(19.0)]],8,o);blk(1.4);B.lathe(q[0],q[1],low?[[.28,Z(19)],[.34,Z(19.3)],[.28,Z(19.55)]]:[[.2,Z(19)],[.34,Z(19.05)],[.2,Z(19.12)],[.34,Z(19.2)],[.2,Z(19.27)],[.34,Z(19.35)],[.2,Z(19.42)],[.34,Z(19.5)],[.2,Z(19.55)]],8,o);pale(.95);B.lathe(q[0],q[1],[[.2,Z(19.55)],[.4,Z(19.58)],[.4,Z(19.7)],[0,Z(19.72)]],8,o);mt(MAT.PLAIN,[255,240,205]);B.emis=.9;B.lathe(q[0],q[1],[[0,Z(19.7)],[.16,Z(19.78)],[.2,Z(19.88)],[.16,Z(19.99)],[0,Z(20.05)]],8);B.emis=0}
  // theatre name in open letters on two rails
  {mt(MAT.PLAIN,[60,62,60]);for(const h of[19.0,19.78])bx(4.0,11.0,Z(h)-.03,Z(h)+.01,.1,.16);const[p,q]=W(4.0,11.05);B.emis=.5;sign(B,F,p,q,Z(19.02),Z(19.95),.2,ctx.txt('APOLLO VICTORIA','sans'),[250,246,255]);B.emis=0}
  // stepped show board: plain greens only
  const steps=(e,d,c,em)=>{mt(MAT.PLAIN,c);B.emis=em;for(const[a,b,h0,h1]of[[4.95,10.1,10.6,17.75],[5.7,9.35,17.75,18.1],[6.4,8.35,18.1,18.4],[5.65,9.4,10.25,10.6],[6.5,8.65,9.9,10.25]])bx(a+e,b-e,Z(h0)+(h0===10.6?e:h0<10.6?e:-e),Z(h1)+(h1===17.75?-e:h1>17.75?-e:e),-.5,d,'flrtb');B.emis=0};steps(0,-.02,[10,40,26],0);steps(.13,.03,GREEN,.3);mt(MAT.PLAIN,[14,64,38]);B.emis=.2;bx(5.35,9.7,Z(13.2),Z(17.1),0,.07,'flrtb');mt(MAT.PLAIN,LIME);B.emis=.35;bx(5.35,9.7,Z(11.2),Z(12.7),0,.09,'flrtb');B.emis=0;
  // ---- canopy, 3.9 m deep: name band over a gilt fringe, coffered soffit
  const c0=2.6,c1=12.1,cb=Z(8.55),ct=Z(9.2),D=3.9;blk(1.2);bx(c0,c1,cb+.22,ct,-.4,D);mt(MAT.PLAIN,[190,158,92]);bx(c0-.03,c1+.03,ct-.06,ct+.02,-.3,D+.03,'flr');mt(MAT.LEAD,[96,98,100]);bx(c0-.03,c1+.03,ct,ct+.02,-.3,D+.03,'t');mt(MAT.PLAIN,[190,158,92]);bx(c0-.03,c1+.03,cb+.2,cb+.26,-.3,D+.03);big(()=>{const n=34;for(let i=0;i<n;i++){const a=c0+(c1-c0)*(i+.5)/n;mt(MAT.PLAIN,i&1?[172,140,78]:[126,100,56]);bx(a-.1,a+.1,cb+(i&1?.02:.08),cb+.22,D-.1,D,'flrb')}for(const t of[c0,c1-.08])for(let i=0;i<13;i++){mt(MAT.PLAIN,i&1?[172,140,78]:[126,100,56]);bx(t,t+.08,cb+(i&1?.02:.08),cb+.22,.15+i*.28,.35+i*.28,'flrb')}});mt(MAT.PLAIN,[150,132,98]);{const[p,q]=W(c0+.1,c1-.1);B.q(F,[p,cb+.2,D-.12],[q,cb+.2,D-.12],[q,cb+.2,-.4],[p,cb+.2,-.4],[0,-1,0],'t')}
  big(()=>{mt(MAT.PLAIN,[92,78,54]);for(let i=1;i<9;i++){const a=c0+(c1-c0)*i/9;bx(a-.04,a+.04,cb+.1,cb+.2,0,D-.15,'flrb')}for(let i=0;i<4;i++)bx(c0+.1,c1-.1,cb+.1,cb+.2,.3+i*.95,.38+i*.95,'flrb');mt(MAT.PLAIN,[255,236,190]);B.emis=.9;for(let i=0;i<9;i++)for(const d of[.8,1.75,2.7]){const a=c0+(c1-c0)*(i+.5)/9,[p,q]=W(a-.09,a+.09);B.q(F,[p,cb+.19,d+.09],[q,cb+.19,d+.09],[q,cb+.19,d-.09],[p,cb+.19,d-.09],[0,-1,0],'t')}B.emis=0});
  mt(MAT.PLAIN,GREEN);B.emis=.2;pn(c0+.15,c1-.15,cb+.3,ct-.1,D+.02);B.emis=0;mt(MAT.PLAIN,[30,30,32]);for(const t of[4,7.35,10.7])bx(t-.1,t+.1,ct,ct+.28,D-.8,D-.4);
  // ---- below it: black stone, a deep porch with the doors, windows and relief panels at the sides
  const pb=Z(8.35),p0=4.15,p1=10.5,dh=pv+2.45,sides=[[.95,2.75],[11.95,14.1]],SH=sides.flatMap(([a,b])=>[[...W(a+.1,b-.05),Z(6.5),Z(7.35)],[...W(a+.1,b-.05),pv+.55,pv+1.75]]);
  blk(1.25);bake(true,()=>{const[a,b]=W(0,14.25),[u,v]=W(p0,p1);wall(F,a,b,g,BOT+.02,-.25,[...SH,[u,v,g,BOT+.02]]);bx(0,p0,BOT,BOT+.02,-1.2,-.1,'b');bx(p1,14.2,BOT,BOT+.02,-1.2,-.1,'b')});for(const o of SH){blk();rev(F,...o,-.25,.2,'lrtb');win(F,...o,-.45,[86,80,66],[.33,.67],[.2,.4,.6,.8],.05)}
  for(const[a,b]of sides){pale(.97);bx(a+.05,b,pv+1.95,Z(6.2),-.25,-.16);big(()=>{pale(1.02);const[p,q]=W(a+.05,b),c=(p+q)/2,h=(pv+1.95+Z(6.2))/2;for(const k of[-1,1]){const x=c+k*(q-p)*.24;lump(B,F,x,h+.3,.09,.11,.07,-.16);lump(B,F,x+k*.05,h+.05,.13,.22,.08,-.16,k*.5);lump(B,F,x-k*.18,h-.2,.3,.1,.08,-.16,k*.25);lump(B,F,x+k*.25,h+.12,.2,.06,.06,-.16,-k*.6)}lump(B,F,c,h+.02,.11,.3,.06,-.16)})}
  {const[p,q]=W(p0,p1),d=-2.4;blk(1.1);bake(true,()=>{B.panel(F,p,q,dh,BOT+.02,-.95);B.q(F,[p,g,-.25],[p,BOT,-.25],[p,BOT,d],[p,g,d],[1,0,0],'s',[.8,.7,.4,.5]);B.q(F,[q,g,d],[q,BOT,d],[q,BOT,-.25],[q,g,-.25],[-1,0,0],'s',[.5,.4,.7,.8]);B.panel(F,p,q,g,dh+.02,d)});mt(MAT.PLAIN,[120,104,70]);B.q(F,[p,dh,-.95],[q,dh,-.95],[q,dh,d],[p,dh,d],[0,-1,0],'t');mt(MAT.YORK,[150,144,134]);B.q(F,[p,pv+.05,.1],[q,pv+.05,.1],[q,pv+.05,d],[p,pv+.05,d],[0,1,0],'t');const m=8,w=(q-p-.2)/m;for(let i=0;i<m;i++)gl(F,p+.1+w*i+.03,p+.1+w*(i+1)-.03,pv+.06,dh-.05,d+.03,6,[158,136,84]);
    mt(MAT.PLAIN,[196,170,112]);B.emis=.2;sign(B,F,...W(4.7,9.15),dh+.12,dh+.6,-.92,ctx.txt('THE APOLLO VICTORIA','sans'),[214,186,124]);B.emis=0;mt(MAT.PLAIN,[60,54,40]);bx(4.3,8.25,dh+.85,Z(8.2),-.95,-.86);mt(MAT.PLAIN,GREEN);B.emis=.25;pn(4.4,8.15,dh+.95,Z(8.1),-.82);B.emis=0;for(let i=0;i<3;i++){const h=dh+.9+i*(Z(8.15)-dh-.9)/3,[a,b]=W(8.4,9.25);win(F,a,b,h,h+(Z(8.15)-dh-1.2)/3,-.93,[200,196,180],[.33,.67],[.33,.67],.05)}}
  for(const[a,b]of[W(0,p0),W(p1,14.2)])ctx.colliders.push(['w',...F.at(a,0).slice(0,2),...F.at(b,0).slice(0,2)]);{const[a,b]=W(p0,p1),A=F.at(a,-2.35),C=F.at(b,-2.35),A0=F.at(a,0),C0=F.at(b,0);ctx.colliders.push(['w',A[0],A[1],C[0],C[1]],['w',A0[0],A0[1],A[0],A[1]],['w',C0[0],C0[1],C[0],C[1]])}{const[a,b]=flip?[T(14.2),L]:[0,L-T(14.2)];ctx.colliders.push(['w',...F.at(a,0).slice(0,2),...F.at(b,0).slice(0,2)])}
}
const TOP=20.3;
// party walls, roof, fly tower over the stage and the auditorium's raised roof
function top(){const g=3;const mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],at=(u,v)=>mix(mix(SW,NW,u),mix(SE,NE,u),v);mt(MAT.BRICK,[150,138,122]);for(const[a,b,d]of[[SW,SE,0],[NE,NW,0]]){const F=lit([a,b],g,TOP+.3,1.1);bake(true,()=>{B.panel(F,0,F.L,g,TOP+.14,0);});const R=lit([b,a],TOP-.7,TOP+.3,1.5);B.panel(R,0,R.L,TOP-.7,TOP+.14,-.3);B.box(F,0,F.L,TOP+.13,TOP+.14,-.3,0,'t')}
  mt(MAT.LEAD,ROOFC);bake(true,()=>flat([SW,SE,NE,NW],TOP-.65));
  const blk=(u0,u1,v0,v1,h,c,m=MAT.BRICK,cap=1)=>{const q=[at(u0,v0),at(u0,v1),at(u1,v1),at(u1,v0)];for(let i=0;i<4;i++){const F=lit([q[i],q[(i+1)%4]],TOP-.7,h+.3,1);mt(m,c);bake(true,()=>B.panel(F,0,F.L,TOP-.7,h,0));if(cap){mt(MAT.CONCRETE,CREAM,.8);B.mould(F,0,F.L,[[0,h-.3],[.1,h-.28],[.1,h],[-.3,h]],{m0:0,m1:0})}}mt(MAT.LEAD,ROOFC,.95);bake(true,()=>flat(q,h-.02))};
  blk(.05,.3,.16,.84,24.4,[146,132,112]);blk(.36,.7,.14,.86,21.3,[168,160,146],MAT.CONCRETE);blk(.42,.64,.24,.76,22.2,[120,122,120],MAT.LEAD,0);blk(.78,.9,.3,.55,22,[150,148,142],MAT.CONCRETE,0);for(const[u,v]of[[.75,.7],[.8,.72],[.33,.5]])blk(u,u+.03,v,v+.07,TOP+.7,[150,154,154],MAT.PLAIN,0)}
export function plan(c){for(const b of c.D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='apollovic'}
export function build(c){ctx=c;B=c.B;low=!!B.low;B.R=null;B.flag=0;B.ao=1;B.emis=0;B.p2=0;seed=5;B.sel(-1385,-1580,'hero');front(SE,NE,false);front(NW,SW,true);top()}
