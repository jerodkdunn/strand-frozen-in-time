// The Royal Military Chapel (Guards' Chapel), Birdcage Walk (Bruce George, 1963): a plain white box with a deep glazed slot near its west end, a bronze cross on the long wall,
// an undercut west porch of narrow slots and wide openings, and the low brick-and-copper memorial cloister that runs out from it towards the street.
// North and west fronts and the cloister measured from a street panorama of April 2024; the south side, the east end and everything behind the trees are supposed.
// Local frame: u runs east along the north wall from its west corner, d north out of it. Heights above sea level.
import{MAT}from'./builder.js?v=4d62eca2';
import{glass}from'./facade.js?v=4d62eca2';
import{set,lit,bare,flat,run,clear,inPoly,bx,open}from'./lm_parklane_kit.js?v=4d62eca2';
export const AT=[-886,-1048];
const KEY='guardschapel',IDS=new Set([23661,23662]);
const WHT=[222,217,202],WHD=[204,199,186],CON=[172,168,158],BRK=[146,124,98],COP=[150,186,166],BRZ=Object.assign([62,58,52],{mt:.8}),DKF=[44,44,46],LEA=[150,152,152],MAR=[222,219,210],YK=[176,172,160],ASH=[104,104,106];
const NW=[-915.05,-1043.58],NE=[-860.46,-1034.64],L=55.32,D=17.2,T=20.75,t=[(NE[0]-NW[0])/L,(NE[1]-NW[1])/L],P=(u,d)=>[NW[0]+t[0]*u-t[1]*d,NW[1]+t[1]*u+t[0]*d];
// cloister: along its west wall from the street end to the chapel
const C0=[-910.3,-1023.2],C1=[-907.1,-1042.3],CL=19.37,c=[(C1[0]-C0[0])/CL,(C1[1]-C0[1])/CL],Q=(a,e)=>[C0[0]+c[0]*a-c[1]*e,C0[1]+c[1]*a+c[0]*e];   // e: east into it
let B,low,ctx;
export function plan(k){const{D:dd}=k;for(const b of dd.b)if(IDS.has(b.i)||IDS.has(b.o))b.hero=KEY;
  const A=[P(-1.5,1),P(L+1,1),P(L+1,-D-1),P(-1.5,-D-1)],E=[Q(-2.6,-1),Q(-2.6,6.2),Q(CL,6.2),Q(CL,-1)];clear(k,(x,y)=>inPoly(A,x,y)||inPoly(E,x,y))}
// glazing of one tall slot, set back: dark bronze uprights and bars with plain panes between
function slot(F,a,z,y0,y1,dp,nx,ys,sd){const S=B.m,K=B.c;const Y=[y0,...ys,y1];for(let i=0;i<(low?1:nx);i++)for(let j=0;j<Y.length-1;j++){const w=(z-a)/(low?1:nx);glass(B,F,a+w*i,a+w*(i+1),Y[j],Y[j+1],-dp,4,(sd+i*37+j*13)&255,DKF)}
  set(B,MAT.PLAIN,BRZ);for(let i=1;i<nx;i++){const s=a+(z-a)*i/nx;B.box(F,s-.07,s+.07,y0,y1,-dp,-dp+.22,low?'f':'flr')}for(const y of ys)B.box(F,a,z,y-.07,y+.07,-dp,-dp+.16,low?'f':'ftb');set(B,S,K)}
const jamb=(F,a,z,y0,y1,d)=>{for(const[q,e]of[[a,1],[z,-1]])B.q(F,[q,y0,0],[q,y0,-d],[q,y1,-d],[q,y1,0],[e,0,0],'s',[.9,.6,.5,.8]);B.q(F,[a,y1,0],[z,y1,0],[z,y1,-d],[a,y1,-d],[0,-1,0],'t',[.6,.6,.4,.4]);B.q(F,[a,y0,0],[z,y0,0],[z,y0,-d],[a,y0,-d],[0,1,0],'t',[1,1,.7,.7])};
// wall with holes O=[[a,z,y0,y1],…] in order; lit as one piece
function holed(F,h0,h1,O){B.bake=true;let s=0;for(const[a,z,y0,y1]of O){B.panel(F,s,a,h0,h1);B.panel(F,a,z,h0,y0);B.panel(F,a,z,y1,h1);s=z}B.panel(F,s,F.L,h0,h1);B.bake=false}
function chapel(){const w=()=>set(B,MAT.STUCCO,WHT);B.sel(...P(L/2,-D/2),'hero');
  // north wall (towards the street): walked with the wall on the left, so along = L-u
  {const F=lit(B,[NE,NW],4.4,T,1),S=(u0,u1)=>[L-u1,L-u0],s=S(1.75,5.2);w();
    const nar=[30.5,34.6,38.7,42.8,46.9].map(u=>[...S(u-.3,u+.3),8.5,18.4]).reverse(),O=[...nar,[s[0],s[1],5.6,19.3]];holed(F,4.4,T,O);
    w();for(const[a,z,y0,y1]of O)jamb(F,a,z,y0,y1,a===s[0]?.65:.7);for(const[a,z,y0,y1]of nar)glass(B,F,a,z,y0,y1,-.7,4,Math.round(a*7)&255,DKF);
    slot(F,s[0],s[1],5.6,19.3,.65,3,[8.9,12.3,15.8],40);
    // bronze cross
    set(B,MAT.PLAIN,[92,84,70]);B.flag=12;const x=L-16.1;B.box(F,x-.11,x+.11,14.3,16.6,0,.2,'flrtb');B.box(F,x-.95,x+.95,15.4,15.62,0,.2,'flrtb');for(const[a,y]of[[x-.95,15.51],[x+.95,15.51],[x,16.6],[x,14.3]])B.box(F,a-.17,a+.17,y-.17,y+.17,0,.22,low?'f':'flrtb');B.flag=0;
    ctx.colliders.push(['w',...NE,...NW])}
  // west wall on its piers; the porch behind is 3.4 m deep
  {const A=NW,Z=P(0,-D),F=lit(B,[A,Z],4.4,T,.8),h=9.9,hs=10.42;w();B.bake=true;
    const sl=[[.5,1.2],[5.3,5.95],[D-5.95,D-5.3],[D-1.2,D-.5]],op=[[1.2,4.65],[6.6,D-6.6],[D-4.65,D-1.2]],cut=[...sl.map(q=>[...q,hs]),...op.map(q=>[...q,h])].sort((p,q)=>p[0]-q[0]),win=[7.75,10.1,17.2,19.25];
    let s=0;for(const[a,z,y]of cut){if(a>s+.01)B.panel(F,s,a,4.4,hs);if(y<hs)B.panel(F,a,z,y,hs);s=z}B.panel(F,s,D,4.4,hs);B.panel(F,0,win[0],hs,T);B.panel(F,win[1],D,hs,T);B.panel(F,win[0],win[1],hs,win[2]);B.panel(F,win[0],win[1],win[3],T);B.bake=false;
    jamb(F,...win,.5);glass(B,F,win[0],win[1],win[2],win[3],-.5,4,91,DKF);set(B,MAT.PLAIN,BRZ);B.box(F,(win[0]+win[1])/2-.06,(win[0]+win[1])/2+.06,win[2],win[3],-.5,-.3,'flr');B.box(F,win[0],win[1],18.17,18.29,-.5,-.3,low?'f':'ftb');
    // sides of the piers, ceiling, back wall with bronze doors
    w();let e=0;const pier=[];for(const[a,z]of cut){if(a>e+.01)pier.push([e,a]);e=z}pier.push([e,D]);for(const[a,z]of pier){if(a>.01)B.q(F,[a,4.4,0],[a,4.4,-.9],[a,hs,-.9],[a,hs,0],[-1,0,0],'s',[.9,.6,.5,.8]);if(z<D-.01)B.q(F,[z,4.4,0],[z,4.4,-.9],[z,hs,-.9],[z,hs,0],[1,0,0],'s',[.9,.6,.5,.8]);B.q(F,[a,4.4,-.9],[z,4.4,-.9],[z,hs,-.9],[a,hs,-.9],[0,0,-1],'f',[.6,.6,.5,.5]);const m=F.at((a+z)/2,-.45);ctx.colliders.push([m[0],m[1],.5])}
    for(const[a,z,y]of cut)B.q(F,[a,y,0],[z,y,0],[z,y,-.9],[a,y,-.9],[0,-1,0],'t',[.6,.6,.45,.45]);
    const X=3.4,K=[A,P(X,0),P(X,-D),Z];set(B,MAT.STUCCO,WHD);flat(ctx,K,hs,-1);const G=bare([P(X,0),P(X,-D)]);B.panel(G,0,D,4.4,hs);for(const[p,q]of[[A,P(X,0)],[P(X,-D),Z]]){const I=bare([p,q]);B.panel(I,0,I.L,4.4,hs)}
    for(const u of[2.9,D/2,D-2.9]){const wd=u>5&&u<12?3:1.9;glass(B,G,u-wd/2,u+wd/2,5.35,9,.03,4,Math.round(u*9),DKF);set(B,MAT.PLAIN,BRZ);for(let i=0;i<=(low?1:3);i++){const s=u-wd/2+wd*i/(low?1:3);B.box(G,s-.06,s+.06,5.3,9.06,0,.12,'flr')}B.box(G,u-wd/2,u+wd/2,8.94,9.06,0,.12,'ftb');B.box(G,u-wd/2,u+wd/2,7.5,7.6,0,.1,'ftb');set(B,MAT.STUCCO,WHD)}
    set(B,MAT.YORK,YK);flat(ctx,[P(-.9,.3),P(X,.3),P(X,-D-.3),P(-.9,-D-.3)],5.34,1);run(ctx,[P(-.9,-D-.3),P(-.9,.3)].reverse(),[[0,4.4],[0,5.34]],{skip:[1]});ctx.colliders.push(['w',...P(X,0),...P(X,-D)])}
  // south wall with a row of tall slits, and the blank east end
  {const F=lit(B,[P(0,-D),P(L,-D)],4.4,T,1),O=Array.from({length:10},(_,i)=>{const s=6.4+i*4.6;return[s-.3,s+.3,7.6,18.4]});w();holed(F,4.4,T,O);w();for(const o of O){jamb(F,...o,.7);glass(B,F,...o,-.7,4,Math.round(o[0]*5)&255,DKF)}ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
  {const F=lit(B,[P(L,-D),NE],4.4,T,1);w();B.bake=true;B.panel(F,0,F.L,4.4,T);B.bake=false;ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
  // flat roof behind a thin parapet
  const R=[NW,P(0,-D),P(L,-D),NE],I=[P(.35,-.35),P(.35,-D+.35),P(L-.35,-D+.35),P(L-.35,-.35)];B.bake=false;set(B,MAT.LEAD,LEA);flat(ctx,I,T-.55,1);w();for(let i=0;i<4;i++){const a=R[i],b=R[(i+1)%4],p=I[i],q=I[(i+1)%4],V=(s,h,n)=>B.v(s[0],s[1],h,...n,s[0],s[1],1/2048,1/2048,1),z=[V(a,T,[0,0,1]),V(b,T,[0,0,1]),V(q,T,[0,0,1]),V(p,T,[0,0,1])];B.tri(z[0],z[1],z[2]);B.tri(z[0],z[2],z[3]);const E=bare([q,p]);B.panel(E,0,E.L,T-.55,T)}
  set(B,MAT.STUCCO,WHD);for(const[u,d,a,b,h]of[[12,-6,5,4,1.3],[34,-10,7,3.4,1]]){const k=[P(u,d),P(u,d-b),P(u+a,d-b),P(u+a,d)];run(ctx,k,[[0,T-.6],[0,T+h-.6]]);flat(ctx,k,T+h-.6,1)}}
function cloister(){B.sel(...Q(CL/2,2.6),'hero');const W=5.2,h=9.3,k=()=>set(B,MAT.BRICK,BRK),con=()=>set(B,MAT.CONCRETE,CON);
  // west wall: stock brick with white marble panels, then an opening next to the chapel
  {const F=lit(B,[C0,C1],4.4,10.3,.8);k();B.bake=true;B.panel(F,0,12,4.4,h);B.panel(F,16.4,CL,4.4,h);con();B.panel(F,0,CL,h,10.3);B.bake=false;
    set(B,MAT.PLAIN,MAR);for(const s of[1.8,5,8.2,11.2])if(s<11)B.box(F,s-.55,s+.55,6.95,9.08,0,.07,'flrtb');
    con();B.box(F,0,CL,h,9.58,0,.14,'flrtb');for(const a of[12,16.4])bx(B,F,a-.18,a+.18,4.4,h,-.4,.06,'flrbk');
    // glazed screen in the opening
    for(let i=0;i<3;i++)glass(B,F,12.2+i*4/3,12.2+(i+1)*4/3,5.1,h,-.3,4,70+i*9,DKF);set(B,MAT.PLAIN,BRZ);for(let i=1;i<3;i++)B.box(F,12.2+i*4/3-.05,12.2+i*4/3+.05,5,h,-.3,-.16,'flr');con();B.box(F,12,16.4,4.4,5.1,-.3,-.05,'ft');ctx.colliders.push(['w',...C0,...C1])}
  // street end: an open porch on concrete posts; east wall plain brick
  {const F=lit(B,[Q(0,W),C0],4.4,10.3,.8);k();B.bake=true;B.panel(F,0,W/2-.9,4.4,h);B.panel(F,W/2+.9,W,4.4,h);con();B.panel(F,0,W,h,10.3);B.bake=false;glass(B,F,W/2-.9,W/2+.9,4.9,h,-.15,4,33,DKF);set(B,MAT.PLAIN,BRZ);B.box(F,W/2-.05,W/2+.05,4.9,h,-.15,0,'flr');con();B.box(F,W/2-.95,W/2+.95,4.4,4.9,-.15,.02,'ft');ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
  {const F=lit(B,[Q(CL,W),Q(0,W)],4.4,10.3,.8);k();B.bake=true;B.panel(F,0,CL,4.4,h);con();B.panel(F,0,CL,h,10.3);B.bake=false;ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
  con();for(const e of[.25,W/2,W-.25])for(const a of[-1.9]){const g=Q(a,e),q=ctx.GH(...g),F=bare([Q(a,e+.22),Q(a,e-.22)]);bx(B,F,0,.44,q-.2,h+.2,-.44,0,'flrk');ctx.colliders.push([...g,.35])}
  // flat copper roof with a deep edge, low slopes to a ridge
  const R=(a,e)=>Q(a,e),O=[R(-2.35,-.55),R(CL,-.55),R(CL,W+.55),R(-2.35,W+.55)];con();run(ctx,O,[[-.35,9.6],[0,9.62],[0,10.25]],{skip:[1]});set(B,MAT.STUCCO,WHD);flat(ctx,O,9.61,-1);set(B,MAT.LEAD,COP);run(ctx,O,[[0,10.25],[.06,10.25],[.06,10.42],[-.5,10.5]],{skip:[1]});
  const I=[R(-1.85,-.05),R(CL,-.05),R(CL,W+.05),R(-1.85,W+.05)],M0=R(0,W/2),M1=R(CL,W/2),V=(p,z,n)=>B.v(p[0],p[1],z,...n,p[0],p[1],1/2048,1/2048,1),up=[0,0,1],tri=(...v)=>{const q=v.map(([p,z])=>V(p,z,up));for(let i=2;i<q.length;i++)B.tri(q[0],q[i-1],q[i])};tri([I[0],10.5],[I[1],10.5],[M1,10.85],[M0,10.85]);tri([I[2],10.5],[I[3],10.5],[M0,10.85],[M1,10.85]);tri([I[3],10.5],[I[0],10.5],[M0,10.85])}
export function build(k){ctx=k;B=k.B;low=B.low;ctx.glow||=[];B.flag=0;B.emis=0;B.ao=1;B.p2=0;B.bake=false;chapel();cloister();B.bake=false;B.flag=0;B.emis=0}
