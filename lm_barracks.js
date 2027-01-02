// Wellington Barracks on Birdcage Walk (Francis Smith and Philip Hardwick, 1833-34): the long stucco range behind the parade ground, its two pavilions,
// the low links between them, the guardroom by the gate and the railings along the street.
// Measured from a street panorama of April 2024 whose camera was solved against the surveyed corners; the two halves of the range are taken to mirror each other.
// Local frame of the range: u runs west along the front from its middle, d north from the front wall towards the parade ground. Heights above sea level.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{set,lit,bare,front,flat,run,clear,inPoly,bx}from'./lm_parklane_kit.js?v=9e65f2b7';
export const AT=[-1041.7,-1084];
const KEY='barracks',IDS=new Set([23663,23664,23668,23669]);
const CR=[233,224,197],CRD=[222,212,184],WH=[240,238,230],SLT=[104,108,114],LEA=[134,137,138],IR=[24,25,27],STP=[186,180,166],DK=[40,44,46];
const unit=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);return[x/l,y/l,l]};
// a building's own frame: o = middle of its front, going west along the front = +u, out of it = +d
const site=(e,w)=>{const[t0,t1,L]=unit(e,w),o=[(e[0]+w[0])/2,(e[1]+w[1])/2],n=[t1,-t0];return{L,H:L/2,P:(u,d)=>[o[0]+t0*u+n[0]*d,o[1]+t1*u+n[1]*d]}};
const M=site([-994.54,-1078.42],[-1088.8,-1094.43]),PE=site([-968.03,-1074.25],[-981.58,-1076.45]),PW=site([-1101.84,-1096.16],[-1115.68,-1098.62]);
const G0=4.6,STR=9.72,E0=16.38,E1=18.1,ATT=20.05;                 // ground, string course, foot and top of the entablature, top of the attic
const ROWS=[[5.9,8.32],[10.36,12.36],[14.12,16.0]],WW=.96;
const ENT=[[0,E0],[.05,E0],[.05,E0+.36],[.12,E0+.4],[.12,E0+.5],[.03,E0+.52],[.03,E0+.98],[.12,E0+1.04],[.16,E0+1.14],[.5,E0+1.2],[.5,E0+1.42],[.58,E0+1.5],[.62,E1],[0,E1+.04]];
const BND=[[0,STR-.02],[.08,STR],[.1,STR+.1],[.1,STR+.24],[.03,STR+.3],[0,STR+.33]];
let B,low,ctx;
const st=(c=CR)=>set(B,MAT.STUCCO,c);
const fr=(S,u0,u1,d,a=0,b=0)=>bare([S.P(u0,d),S.P(u1,d)],a,b);
// square Doric pilaster from the string course to the entablature
function pil(F,c,w=.74,x=.15,h0=STR+.33,h1=E0){if(low){B.box(F,c-w/2,c+w/2,h0,h1,0,x,'flr');return}
  B.box(F,c-w/2-.05,c+w/2+.05,h0,h0+.22,0,x+.05,'flrt');B.box(F,c-w/2,c+w/2,h0+.22,h1-.34,0,x,'flr');B.box(F,c-w/2-.03,c+w/2+.03,h1-.44,h1-.38,0,x+.03,'flrtb');B.box(F,c-w/2,c+w/2,h1-.34,h1-.2,0,x,'flr');B.box(F,c-w/2-.09,c+w/2+.09,h1-.2,h1,0,x+.09,'flrb')}
// dressings of one window: thin architrave and sill; on the first floor of the pilastered parts a little cornice on top
const trim=hood=>(F=>(a,z,y0,y1,j,i,lo)=>{const C=B.c;st(CR.map(v=>v*1.02));const t=.15;
  if(!lo){B.box(F,a-t,a,y0,y1+t,0,.05,'fl');B.box(F,z,z+t,y0,y1+t,0,.05,'fr');B.box(F,a-t,z+t,y1,y1+t,0,.05,'ftb')}
  B.box(F,a-t-.05,z+t+.05,y0-.13,y0,-.05,.11,lo?'ft':'flrtb');
  if(i===1&&hood?.(j))B.mould(F,a-t-.12,z+t+.12,lo?[[0,y1+.58],[.2,y1+.7],[.2,y1+.8],[0,y1+.84]]:[[0,y1+.5],[.05,y1+.52],[.07,y1+.6],[.2,y1+.66],[.2,y1+.74],[.24,y1+.8],[0,y1+.84]],{m0:0,m1:0});B.c=C});
// a stretch of wall with its rows of windows. ws: window middles along it; o.door: index of a window that is a door on the ground floor
function wall(S,u0,u1,d,ws,o={}){const F=lit(B,[S.P(u0,d),S.P(u1,d)],o.g??G0-.3,o.top??E0,.8);B.sel(...F.at(F.L/2,0).slice(0,2),'hero');st(o.c);
  front(B,F,0,F.L,o.g??G0-.3,o.top??E0,ws.map(w=>w-u0),o.rows||ROWS,{w:WW,dp:.16,frame:WH,rev:CR,skip:o.skip,keep:o.keep,trim:o.plain?null:trim(o.hood)(F)});
  st();for(const p of o.pil||[])pil(F,p-u0,o.pw);ctx.colliders.push(['w',...F.p[0],...F.p[1]]);return F}
// triangular gable with its raking cornice. s0..s1 along F, foot at h, rise r
function gable(F,s0,s1,h,r,x=.6,back=-1.2){const c=(s0+s1)/2,bk=B.bake;B.bake=true;st();const q=(p,n,pl)=>B.q(F,...p,n,pl||'f');
  {const a=B.fv(F,s0,h,0,0,0,1,s0,h,.9),b=B.fv(F,s1,h,0,0,0,1,s1,h,.9),e=B.fv(F,c,h+r,0,0,0,1,c,h+r,.75);B.tri(a,b,e)}
  const l=Math.hypot((s1-s0)/2,r),cs=(s1-s0)/2/l,sn=r/l,PR=low?[[0,-.02],[x*.9,.1],[x,.42],[back,.42]]:[[0,-.06],[.1,-.03],[.14,.08],[x*.85,.12],[x*.85,.3],[x,.42],[back,.42]];
  for(const e of[-1,1]){const foot=e<0?s0:s1,V=(t,[d,y])=>[foot-e*((t*(l+.0))*cs)+e*-sn*-y*1*(t?0:1)*0,h+t*l*sn+y/cs,d];
    for(let i=0;i<PR.length-1;i++){const a=V(0,PR[i]),b=V(1,PR[i]),f=V(1,PR[i+1]),g=V(0,PR[i+1]);let nd=PR[i+1][1]-PR[i][1],nn=-(PR[i+1][0]-PR[i][0]);const m=Math.hypot(nd,nn)||1;nd/=m;nn/=m;q([a,b,f,g],[e*sn*nn,cs*nn,nd],Math.abs(nn)>.8?'t':'f')}}
  B.bake=bk}
// Doric porch: square piers at the outer corners, round columns between, entablature with a blocking course. w half width over the piers, D depth, cols = middles of the columns
function porch(S0,c,w,D,cols,o={}){const S=o.b?{...S0,P:(u,d)=>S0.P(u,d+o.b)}:S0,F=fr(S,c-w-.6,c+w+.6,D),x0=.6,x1=F.L-.6,T=10.2,A=8.62,z=G0+.3,Y=F.at(F.L/2,-D/2);B.sel(Y[0],Y[1],'hero');const bk=B.bake;B.bake=true;
  const box=[S.P(c-w,-.05),S.P(c-w,D),S.P(c+w,D),S.P(c+w,-.05)];st();
  // entablature all round, and the flat roof over it
  const pr=low?[[0,A],[0,T-.7],[.3,T-.55],[.34,T-.3],[0,T-.26],[0,T]]:[[0,A],[0,A+.34],[.05,A+.38],[.05,A+.46],[0,A+.48],[0,T-.74],[.08,T-.7],[.3,T-.62],[.3,T-.42],[.36,T-.3],[.03,T-.26],[.03,T]];
  const U=[S.P(c-w+.02,-.05),S.P(c-w+.02,D-.02),S.P(c+w-.02,D-.02),S.P(c+w-.02,-.05)];run(ctx,U,pr,{skip:[3]});set(B,MAT.LEAD,LEA);flat(ctx,box,T,1);st(CRD);flat(ctx,box,A,-1);
  set(B,MAT.YORK,STP);run(ctx,box.map((p,i)=>S.P(c+(i<2?-1:1)*(w+.35),i===1||i===2?D+.35:-.05)),[[0,G0-.4],[0,z]],{skip:[3]});flat(ctx,[S.P(c-w-.35,-.05),S.P(c-w-.35,D+.35),S.P(c+w+.35,D+.35),S.P(c+w+.35,-.05)],z,1);
  st();const pw=.72,pier=(a,b,d0,d1)=>{const f=low?'flrk':'flrk';bx(B,F,a,b,z,A,d0,d1,f);if(!low){B.bake=false;bx(B,F,a-.05,b+.05,z,z+.2,d0-.05,d1+.05,'flrtk');bx(B,F,a-.09,b+.09,A-.2,A,d0-.09,d1+.09,'flrbk');bx(B,F,a-.03,b+.03,A-.42,A-.36,d0-.03,d1+.03,'flrtbk');B.bake=true}};
  for(const e of[x0,x1-pw])pier(e,e+pw,-pw,-.02);for(const e of[x0,x1-pw])bx(B,F,e,e+pw,z,A,-D,-D+.16,'flr');
  for(const u of cols){const q=S.P(c+u,D-pw/2),r=.37;B.lathe(q[0],q[1],low?[[r,z],[r*.84,A-.4],[r*1.25,A-.2]]:[[r*1.02,z],[r,z+1],[r*.95,z+2.2],[r*.84,A-.62],[r*.9,A-.58],[r*.84,A-.54],[r*.84,A-.42],[r*1.0,A-.36],[r*1.22,A-.24],[r*1.26,A-.18]],low?9:20,{ur:r});const s=x0+w+u;bx(B,F,s-r*1.32,s+r*1.32,A-.2,A,-pw/2-r*1.32,-pw/2+r*1.32,'flrbk')}
  B.bake=false;
  // the door behind: dark leaves, a fanlight, white frame
  for(const u of o.doors||[0]){const s=x0+w+u,f=-D+.02;set(B,MAT.PLAIN,WH);B.box(F,s-.78,s+.78,z,A-.35,f,f+.1,'flrt');set(B,MAT.PLAIN,DK);B.box(F,s-.6,s+.6,z,z+2.35,f,f+.13,'f');set(B,MAT.PLAIN,[92,104,110]);B.box(F,s-.6,s+.6,z+2.5,A-.5,f,f+.12,'f');if(!low){set(B,MAT.PLAIN,[62,68,70]);for(const[a,b]of[[-.5,-.06],[.06,.5]])for(const[c0,c1]of[[.2,1.0],[1.2,2.2]])B.box(F,s+a,s+b,z+c0,z+c1,f,f+.15,'flrtb')}}
  ctx.glow.push([...S.P(c,D*.5),A-.5,.35]);for(const u of[-w+pw/2,...cols,w-pw/2])ctx.colliders.push([...S.P(c+u,D-pw/2),.42]);B.bake=bk}
// ---------------------------------------------------------------- the long range
const W=[0,3.43,6.95,10.35,13.7,17.15,20.7,24.05,27.5,31.1,34.45,38.0,41.8,45.6],DEP=14.15;
//     from    to    forward  pilasters
const Q=[[36.35,47.8,.14,[36.85,39.35,40.45,43.15,44.25,47.3]],[29.15,36.35,0,[]],[19.05,29.15,.14,[19.5,21.95,22.8,25.35,26.2,28.7]],[11.9,19.05,0,[]],[5.72,11.9,.14,[6.16,8.22,9.08,11.45]]];
function range(){const S=M;
  const sec=[...Q.map(([a,b,d,p])=>[-b,-a,d,p.map(v=>-v).reverse()]),[-5.72,5.72,.5,[-5.25,-1.72,1.72,5.25]],...[...Q].reverse()],all=[...W.slice(1).map(v=>-v).reverse(),...W];
  const porches=[[-24.05,3.05],[0,5.5],[24.05,3.05]],hid=u=>porches.some(([c,w])=>Math.abs(u-c)<w-.9);
  for(const[a,b,d,p]of sec){const ws=all.filter(w=>w>a&&w<b);wall(S,a,b,d,ws,{pil:p,hood:()=>d>0,skip:(j,i)=>i===0&&hid(ws[j])})}
  // returns of the breaks
  st();B.bake=true;for(let i=1;i<sec.length;i++){const u=sec[i][0],d0=sec[i-1][2],d1=sec[i][2],lo=Math.min(d0,d1),hi=Math.max(d0,d1);if(hi-lo<.05)continue;const F=d1>d0?bare([S.P(u,lo),S.P(u,hi)]):bare([S.P(u,hi),S.P(u,lo)]);B.panel(F,0,F.L,G0-.3,E0)}B.bake=false;
  // east and west ends, each with its own gable
  for(const e of[-1,1]){const A=S.P(e*S.H,.14),Z=S.P(e*S.H,-DEP),F=lit(B,e<0?[Z,A]:[A,Z],G0-.3,E0,.8),L=F.L,c=L/2;B.sel(...A,'hero');st();const cs=[c-3.75,c,c+3.75];front(B,F,0,L,G0-.3,E0,cs,ROWS,{w:WW,dp:.16,frame:WH,rev:CR,trim:trim(()=>true)(F),skip:(j,i)=>i===0&&j!==1});st();for(const k of[.5,c-2.3,c-1.45,c+1.45,c+2.3,L-.5])pil(F,k);ctx.colliders.push(['w',...A,...Z]);gable(F,.02,L-.02,E1,2.35)}
  // back: the same windows, no dressing
  {const F=lit(B,[S.P(S.H,-DEP),S.P(-S.H,-DEP)],G0-.3,E0,1.1),n=23;B.sel(...S.P(0,-DEP),'hero');st(CRD);front(B,F,0,F.L,G0-.3,E0,Array.from({length:n},(_,i)=>F.L*(i+.5)/n),ROWS,{w:WW,dp:.14,frame:WH,rev:CR,trim:(a,z,y0,y1,j,i,lo)=>B.box(F,a-.1,z+.1,y0-.12,y0,-.05,.09,'ft')});ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
  // string course, entablature and attic follow every break
  const O=[...sec.flatMap(([a,b,d])=>[S.P(a,d),S.P(b,d)]),S.P(S.H,-DEP),S.P(-S.H,-DEP)],nO=O.length;B.sel(...S.P(0,0),'hero');st();B.bake=true;run(ctx,O,low?[[0,E0],[.08,E0+.4],[.04,E0+1],[.5,E0+1.2],[.62,E1],[0,E1+.04]]:ENT);run(ctx,O,low?[BND[0],BND[2],BND[3],BND[5]]:BND);
  const at=(a,b)=>[S.P(a,-.25),S.P(b,-.25)],wallAt=(a,b)=>{const F=lit(B,at(a,b),E1,ATT,1.2);B.panel(F,0,F.L,E1,ATT-.5);B.mould(F,0,F.L,[[0,ATT-.5],[.08,ATT-.46],[.14,ATT-.38],[.14,ATT-.06],[.1,ATT],[-.45,ATT],[-.45,E1-.1]],{m0:0,m1:0});return F};
  const x=S.H-.6;for(const[a,b]of[[-x,-5.9],[5.9,x]]){const F=wallAt(a,b);if(!low){B.bake=false;st(CR.map(v=>v*.95));for(const w of all){if(w<a+.5||w>b-.5)continue;const s=w-a,ros=[24.05].includes(Math.abs(w));B.box(F,s-.34,s+.34,ATT-.98,ATT-.9,0,.06,'flrtb');for(const g of[-.22,0,.22])B.box(F,s+g-.05,s+g+.05,ATT-1.16,ATT-.98,0,.045,'flrb')}st();B.bake=true}}
  {const F=fr(S,-5.72,5.72,.5);gable(F,.02,F.L-.02,E1,2.0,.6,-1.3);B.bake=false;
    // royal arms in the tympanum: a shield between its two beasts, crown over
    set(B,MAT.PLAIN,[158,64,44]);const c=F.L/2,y=E1+.85;B.box(F,c-.3,c+.3,y-.35,y+.3,0,.14,'flrtb');if(!low){set(B,MAT.PLAIN,[190,150,70]);B.box(F,c-.2,c+.2,y+.32,y+.56,0,.14,'flrtb');for(const e of[-1,1]){B.box(F,c+e*.58-.16,c+e*.58+.16,y-.38,y+.3,0,.1,'flrtb');B.box(F,c+e*.66-.1,c+e*.66+.1,y+.28,y+.5,0,.12,'flrtb')}set(B,MAT.PLAIN,[206,196,170]);B.box(F,c-.95,c+.95,y-.52,y-.4,0,.1,'flrtb')}B.bake=true}
  // roof: low slate slopes behind the attic, rising to the middle as the laser saw it
  set(B,MAT.LEAD,LEA);flat(ctx,O,E1,1);const R=[[-x+.3,-.7],[x-.3,-.7],[x-.3,-DEP+.5],[-x+.3,-DEP+.5]],T=[[-x+4,-6],[x-4,-6],[x-4,-DEP+6],[-x+4,-DEP+6]];set(B,MAT.SLATE,SLT);
  for(let i=0;i<4;i++){const j=(i+1)%4,a=S.P(...R[i]),b=S.P(...R[j]),c=S.P(...T[j]),e=S.P(...T[i]),l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l*.55,-(b[0]-a[0])/l*.55,.83],V=(p,h,u,v)=>B.v(p[0],p[1],h,...n,u,v,1/2048,1/2048,1),q=[V(a,18.3,0,0),V(b,18.3,l,0),V(c,20.95,l-4,5.6),V(e,20.95,4,5.6)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}
  set(B,MAT.LEAD,LEA);flat(ctx,T.map(p=>S.P(...p)),20.95,1);
  B.bake=false;
  porch(S,-24.05,3.05,2.2,[-1.6,1.6]);porch(S,24.05,3.05,2.2,[-1.6,1.6]);porch(S,0,5.3,3.1,[-2.45,-1.45,1.45,2.45],{b:.5,doors:[-3.6,0,3.6]})}
// ---------------------------------------------------------------- the two pavilions: three bays each way under crossing gables
function pavilion(S,dep){const H=S.H,f=[-3.72,0,3.72].map(v=>v*H/6.865),F=wall(S,-H,H,0,f,{hood:()=>true,skip:(j,i)=>i===0&&j===1,pil:[-H+.42,-H+1.5,-2.35,-1.45,1.45,2.35,H-1.5,H-.42],pw:.76});gable(F,.02,F.L-.02,E1,2.35);
  for(const e of[-1,1]){const A=S.P(e*H,0),Z=S.P(e*H,-dep),F=lit(B,e<0?[Z,A]:[A,Z],G0-.3,E0,.8),c=F.L/2;st();front(B,F,0,F.L,G0-.3,E0,[c-3.72,c,c+3.72],ROWS,{w:WW,dp:.16,frame:WH,rev:CR,trim:trim(()=>true)(F),skip:(j,i)=>i===0&&j===2});st();for(const k of[.42,c-2.3,c-1.45,c+1.45,c+2.3,F.L-.42])pil(F,k);ctx.colliders.push(['w',...A,...Z])}
  {const F=lit(B,[S.P(H,-dep),S.P(-H,-dep)],G0-.3,E0,1);st(CRD);front(B,F,0,F.L,G0-.3,E0,[F.L/2-3.7,F.L/2,F.L/2+3.7],ROWS,{w:WW,dp:.14,frame:WH,rev:CR});gable(F,.02,F.L-.02,E1,2.35);ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
  const O=[S.P(-H,0),S.P(H,0),S.P(H,-dep),S.P(-H,-dep)];B.bake=true;st();run(ctx,O,low?[[0,E0],[.08,E0+.4],[.04,E0+1],[.5,E0+1.2],[.62,E1],[0,E1+.04]]:ENT);run(ctx,O,low?[BND[0],BND[2],BND[3],BND[5]]:BND);
  // slate roof with its ridge running back from the front gable
  set(B,MAT.SLATE,SLT);for(const e of[-1,1]){const a=S.P(e*(H+.55),.2),b=S.P(e*(H+.55),-dep-.2),c=S.P(0,-dep-.2),d=S.P(0,.2),l=dep,k=Math.hypot(H,2.5),q0=S.P(0,0),q1=S.P(1,0),n=[(q1[0]-q0[0])*e*2.5/k,(q1[1]-q0[1])*e*2.5/k,H/k],V=(p,h,u,v)=>B.v(p[0],p[1],h,...n,u,v,1/2048,1/2048,1),q=[V(a,E1+.06,0,0),V(b,E1+.06,l,0),V(c,E1+2.62,l,k),V(d,E1+2.62,0,k)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}
  B.bake=false;
  porch(S,0,3.1,2.2,[-1.72,1.72])}
// ---------------------------------------------------------------- the one-storey links, with the taller block standing back behind them
function link(a,b){const S=site(a,b),H=S.H,T=12.35,F=lit(B,[S.P(-H,-.15),S.P(H,-.15)],G0-.3,T,.8);B.sel(...S.P(0,0),'hero');st();B.bake=true;const o=[-3.6,0,3.6];
  front(B,F,0,F.L,G0-.3,T,o.map(v=>v+H),[[G0+.2,8.0]],{w:1.5,dp:.3,frame:WH,rev:CR,pane:(p,q,y0,y1,d)=>{set(B,MAT.PLAIN,DK);B.q(F,[p,y0,d],[q,y0,d],[q,y1,d],[p,y1,d],[0,0,1]);set(B,MAT.PLAIN,[92,104,110]);B.q(F,[p+.1,y1-.7,d+.03],[q-.1,y1-.7,d+.03],[q-.1,y1-.1,d+.03],[p+.1,y1-.1,d+.03],[0,0,1])}});
  B.bake=true;st();B.mould(F,0,F.L,BND,{m0:0,m1:0});B.mould(F,0,F.L,[[0,T-.45],[.06,T-.42],[.12,T-.3],[.3,T-.24],[.34,T-.06],[0,T-.02],[0,T+.0],[-.4,T]],{m0:0,m1:0});
  set(B,MAT.LEAD,LEA);flat(ctx,[S.P(-H,-.3),S.P(H,-.3),S.P(H,-12.5),S.P(-H,-12.5)],T-.1,1);
  const K=lit(B,[S.P(-H,-5.2),S.P(H,-5.2)],T-.2,16.5,1);st();B.panel(K,0,K.L,T-.2,16.5);B.mould(K,0,K.L,[[0,16.2],[.1,16.24],[.1,16.5],[-.4,16.5]],{m0:0,m1:0});B.bake=false;
  // the long strip of windows in the upper block
  const n=9,w=1.02,s0=K.L/2-n*w/2;set(B,MAT.PLAIN,[70,80,88]);B.panel(K,s0,s0+n*w,13.3,14.95,.02);st(CR);for(let i=0;i<=n;i++)B.box(K,s0+i*w-.12,s0+i*w+.12,13.3,14.95,.02,.14,'flr');B.box(K,s0-.2,s0+n*w+.2,13.16,13.3,0,.18,'ftb');B.bake=true;set(B,MAT.LEAD,LEA);flat(ctx,[S.P(-H,-5.2),S.P(H,-5.2),S.P(H,-12.5),S.P(-H,-12.5)],16.45,1);
  const Z=lit(B,[S.P(H,-12.5),S.P(-H,-12.5)],G0-.3,16.5,1.2);st(CRD);front(B,Z,0,Z.L,G0-.3,16.5,[-4,0,4].map(v=>v+H),ROWS.slice(0,2),{w:WW,dp:.14,frame:WH,rev:CR});B.bake=false;
  ctx.colliders.push(['w',...F.p[0],...F.p[1]]);ctx.colliders.push(['w',...Z.p[0],...Z.p[1]])}
// ---------------------------------------------------------------- guardroom by the gate: one storey, a little temple front in the middle and an open porch at the west end
function lodge(){const S=site([-943.58,-1025.56],[-963.84,-1029.01]),H=S.H,D=7.95,g=4.45,T=8.42,X=H-2.35;  // X: where the open porch begins
  const ent=low?[[0,T-.8],[.05,T-.5],[.28,T-.26],[.32,T],[0,T+.03]]:[[0,T-.86],[.05,T-.86],[.05,T-.62],[.08,T-.59],[.02,T-.56],[.02,T-.34],[.08,T-.3],[.27,T-.24],[.27,T-.1],[.33,T],[0,T+.03]],rows=[[5.64,7.26]];
  const A=-H+.35,ws=[-7.73,-5.77,-3.79,-1.52,2.07,5.73],F=lit(B,[S.P(-H,0),S.P(X,0)],g-.3,T,.7);B.sel(...S.P(0,0),'hero');st();front(B,F,0,F.L,g-.3,T-.86,ws.map(v=>v+H),rows,{w:.82,dp:.16,frame:WH,rev:CR,trim:trim()(F)});
  st();for(const u of[A-.1,-8.75,-6.85,-4.91,-2.58,-.35,4.75,6.94,X-.26])pil(F,u+H,.44,.09,g+.1,T-.86);
  const O=[S.P(-H,0),S.P(H,0),S.P(H,-D),S.P(-H,-D)];B.bake=true;run(ctx,O,ent);B.bake=false;
  for(const[p,q,rw]of[[S.P(X,-.05),S.P(X,-D),[D/2]],[S.P(X,-D),S.P(-H,-D),[2,5,8,11,14]],[S.P(-H,-D),S.P(-H,0),[D/2]]]){const E=lit(B,[p,q],g-.3,T,.9);st();front(B,E,0,E.L,g-.3,T-.86,rw,rows,{w:.82,dp:.16,frame:WH,rev:CR})}
  // the open porch: corner pier and round columns on the two outer sides
  B.bake=true;const col=(u,d)=>{const q=S.P(u,d),r=.22,b=T-.86;st();B.lathe(q[0],q[1],low?[[r,g],[r*.84,b-.35],[r*1.25,b-.16]]:[[r,g],[r*.97,g+1],[r*.84,b-.34],[r*.9,b-.31],[r*.84,b-.28],[r*.84,b-.22],[r*1.25,b-.12],[r*1.3,b-.08]],low?9:18,{ur:r});const C=fr(S,u-.31,u+.31,d+.31);bx(B,C,0,.62,b-.09,b,-.62,0,'flrbk');ctx.colliders.push([...q,.4])};
  for(const[u,d]of[[H-.32,-.32],[H-1.28,-.32],[H-.32,-2.7],[H-.32,-5.25],[H-.32,-D+.32]])col(u,d);st(CRD);flat(ctx,[S.P(X,0),S.P(H,0),S.P(H,-D),S.P(X,-D)],T-.86,-1);set(B,MAT.YORK,STP);flat(ctx,[S.P(X,.25),S.P(H+.25,.25),S.P(H+.25,-D-.2),S.P(X,-D-.2)],g+.06,1);B.bake=false;
  // small pediment on two columns over the middle window
  {const P=.95,u0=.3,u1=4.2,F=fr(S,u0,u1,P),L=F.L;st();B.bake=true;run(ctx,[S.P(u0,-.02),S.P(u0,P),S.P(u1,P),S.P(u1,-.02)],ent,{skip:[3]});gable(F,0,L,T,.56,.33,-1.4);st(CRD);flat(ctx,[S.P(u0,0),S.P(u0,P),S.P(u1,P),S.P(u1,0)],T-.86,-1);B.bake=false;col(u0+.68,P-.32);col(u1-.68,P-.32);{const G=fr(S,u0,u1,P-.06);for(const a of[0,L-.4])bx(B,G,a,a+.4,g,T-.86,-P,0,'flrb')}
    set(B,MAT.SLATE,SLT);for(const e of[-1,1]){const c=(u0+u1)/2,a=S.P(c+e*(L/2+.4),P+.3),b=S.P(c+e*(L/2+.4),-1.5),f=S.P(c,-2.6),d=S.P(c,P+.3),V=p=>B.v(p[0],p[1],p[2],0,0,1,p[0],p[1],1/2048,1/2048,1),q=[V([...a,T+.12]),V([...b,T+.5]),V([...f,T+.72]),V([...d,T+.72])];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}
  // slate roof, gabled at the ends, and a chimney
  set(B,MAT.SLATE,SLT);B.bake=true;const rg=T+1.25;for(const[d,e]of[[.38,1],[-D-.38,-1]]){const a=S.P(-H-.3,d),b=S.P(H+.3,d),c=S.P(H+.3,-D/2),f=S.P(-H-.3,-D/2),k=Math.hypot(D/2+.38,1.2),n0=S.P(0,0),n1=S.P(0,1),n=[(n1[0]-n0[0])*e*1.2/k,(n1[1]-n0[1])*e*1.2/k,(D/2)/k],V=(p,h,u,v)=>B.v(p[0],p[1],h,...n,u,v,1/2048,1/2048,1),q=[V(a,T+.05,0,0),V(b,T+.05,2*H,0),V(c,rg,2*H,k),V(f,rg,0,k)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}
  st();for(const[p,q]of[[S.P(H+.1,0),S.P(H+.1,-D)],[S.P(-H-.1,-D),S.P(-H-.1,0)]]){const E=bare([p,q]),L=E.L,a=B.fv(E,0,T,0,0,0,1,0,T,1),b=B.fv(E,L,T,0,0,0,1,L,T,1),c=B.fv(E,L/2,rg,0,0,0,1,L/2,rg,1);B.tri(a,b,c)}
  B.bake=false;
  for(const[p,q]of[[[-H,0],[X,0]],[[X,0],[X,-D]],[[X,-D],[-H,-D]],[[-H,-D],[-H,0]]])ctx.colliders.push(['w',...S.P(...p),...S.P(...q)])}
// ---------------------------------------------------------------- railings along Birdcage Walk: spear bars on a low stone kerb, and the gates between openwork iron piers
// a gate: middle of the carriage opening, its width, and on which side the wicket stands (+1 west, -1 east, 0 a plain pair of leaves without piers)
const RL=[[-841.7,-1005.4],[-973.7,-1027.5],[-1130.4,-1053.8]],GATES=[[-972.6,-1027.33,3.83,-1,.76],[-1110.6,-1050.5,3.83,1,.76],[-935.1,-1021.05,3,-1,2.3],[-945.3,-1022.75,3.5,0,0]],PW2=.49,RH=1.95;
function rails(){const{GH}=ctx,bars=(a,b,z0,z1,H,k=.25)=>{B.flag=10;set(B,MAT.PLAIN,IR);const F=bare([a,b]),L=F.L;for(const g of[1,-1]){const I=[[a,0,z0,0],[b,L*1.02,z1,0],[b,L*1.02,z1,1],[a,0,z0,1]].map(([p,u,z,v])=>B.v(p[0],p[1],z+k+v*H,F.nx*g,F.ny*g,0,u,v*1.28,1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}B.flag=0;return F};
  for(let i=0;i<RL.length-1;i++){const[t0,t1,L]=unit(RL[i],RL[i+1]),at=s=>[RL[i][0]+t0*s,RL[i][1]+t1*s],cut=GATES.map(([x,y,w,k,W])=>[(x-RL[i][0])*t0+(y-RL[i][1])*t1,w,k,W]).filter(q=>q[0]>0&&q[0]<L).sort((p,q)=>p[0]-q[0]);let s=0;const spans=[];for(const[c,w,k,WK]of cut){const wk=4*PW2+WK;const a=c-w/2-(k?(k<0?wk:2*PW2):.06),b=c+w/2+(k?(k>0?wk:2*PW2):.06);spans.push([s,Math.max(s,a)]);s=b}spans.push([s,L]);
    for(const[a,b]of spans){const n=Math.max(1,Math.round((b-a)/7.5));if(b-a<.05)continue;for(let k=0;k<n;k++){const p=at(a+(b-a)*k/n),q=at(a+(b-a)*(k+1)/n),z0=GH(...p),z1=GH(...q);B.sel(...p,'base');set(B,MAT.YORK,[162,158,146]);const K=bare([p,q]);B.q(K,[0,z0-.2,.17],[K.L,z1-.2,.17],[K.L,z1+.25,.17],[0,z0+.25,.17],[0,0,1]);B.q(K,[0,z0-.2,-.17],[K.L,z1-.2,-.17],[K.L,z1+.25,-.17],[0,z0+.25,-.17],[0,0,-1]);B.q(K,[0,z0+.25,-.17],[K.L,z1+.25,-.17],[K.L,z1+.25,.17],[0,z0+.25,.17],[0,1,0],'t');
        bars(p,q,z0,z1,RH);ctx.colliders.push(['w',...p,...q]);B.sel(...p,'hi');set(B,MAT.PLAIN,IR);const h=.25+RH*.875,e=[z0+h,z1+h];for(const g of[1,-1])B.q(K,[0,e[0]-.02,g*.025],[K.L,e[1]-.02,g*.025],[K.L,e[1]+.025,g*.025],[0,e[0]+.025,g*.025],[0,0,g]);B.q(K,[0,e[0]+.025,-.025],[K.L,e[1]+.025,-.025],[K.L,e[1]+.025,.025],[0,e[0]+.025,.025],[0,1,0],'t');B.lathe(p[0],p[1],[[.035,z0],[.035,z0+2.1],[.06,z0+2.15],[.02,z0+2.22],[0,z0+2.38]],low?4:6)}}
    for(const[c,w,k,WK]of cut){const f=(a,b)=>bars(at(a),at(b),GH(...at(a)),GH(...at(b)),RH,.05);B.sel(...at(c),'base');f(c-w/2,c);f(c,c+w/2);ctx.colliders.push(['w',...at(c-w/2),...at(c+w/2)]);if(!k){for(const e of[-1,1])post(...at(c+e*(w/2)));continue}
      for(const e of[-1,1])pier(at(c+e*(w/2+PW2)),[t0,t1]);const a=w/2+2*PW2;f(c+k*a-(k<0?WK:0),c+k*a+(k<0?0:WK));pier(at(c+k*(a+WK+PW2)),[t0,t1]);
      // braces of the two leaves and their meeting stile
      const K=bare([at(c-w/2),at(c+w/2)]),z=GH(...at(c)),br=(s0,h0,s1,h1,r)=>{const x=s1-s0,y=h1-h0,l=Math.hypot(x,y),a=-y/l*r,b=x/l*r;for(const g of[1,-1])B.q(K,[s0-a,z+h0-b,g*.03],[s1-a,z+h1-b,g*.03],[s1+a,z+h1+b,g*.03],[s0+a,z+h0+b,g*.03],[0,0,g])};B.sel(...at(c),'hi');set(B,MAT.PLAIN,IR);br(.05,.2,w/2-.05,1.6,.03);br(w-.05,.2,w/2+.05,1.6,.03);br(w/2,.05,w/2,1.9,.05)}}
  function post(x,y){const z=GH(x,y);B.sel(x,y,'base');set(B,MAT.PLAIN,IR);B.lathe(x,y,[[.07,z],[.07,z+2.2],[.11,z+2.28],[.03,z+2.4],[0,z+2.6]],6)}
  function pier(p,t){const z=GH(...p)+.14,w=PW2-.03,n=[t[1],-t[0]],Q=(a,b)=>[p[0]+t[0]*a+n[0]*b,p[1]+t[1]*a+n[1]*b],c=[Q(-w,w),Q(w,w),Q(w,-w),Q(-w,-w)];B.sel(...p,'base');set(B,MAT.YORK,[162,158,146]);const k=[Q(-w-.08,w+.08),Q(w+.08,w+.08),Q(w+.08,-w-.08),Q(-w-.08,-w-.08)];run(ctx,k,[[0,z-.5],[0,z]]);flat(ctx,k,z,1);ctx.colliders.push([...p,.55]);set(B,MAT.PLAIN,IR);
    for(let i=0;i<4;i++){const F=bare([c[i],c[(i+1)%4]]),L=F.L,bar=(s0,h0,s1,h1,r)=>{const x=s1-s0,y=h1-h0,l=Math.hypot(x,y),a=-y/l*r,b=x/l*r;for(const g of[1,-1])B.q(F,[s0-a,z+h0-b,g*.02],[s1-a,z+h1-b,g*.02],[s1+a,z+h1+b,g*.02],[s0+a,z+h0+b,g*.02],[0,0,g])};
      bx(B,F,0,.08,z,z+2.2,-.08,0,'flrtk');for(const y of[.04,.78,1.02,1.9,2.08])bx(B,F,0,L,z+y,z+y+.05,-.05,.02,low?'ftk':'ftbk');
      // crossed bars below, a pointed oval of bars above, a comb of spears on top
      bar(.08,.08,L-.08,.78,.022);bar(L-.08,.08,.08,.78,.022);const m=L/2;bar(m,1.06,.12,1.48,.03);bar(.12,1.48,m,1.9,.03);bar(m,1.06,L-.12,1.48,.03);bar(L-.12,1.48,m,1.9,.03);bar(m,1.06,m,1.9,.05);if(!low){bar(m,.08,.1,.43,.025);bar(m,.08,L-.1,.43,.025);bar(.1,.43,m,.78,.025);bar(L-.1,.43,m,.78,.025);bar(.1,.9,L-.1,.9,.05);for(const e of[.27,.73])bar(L*e,1.06,L*e,1.9,.02)}
      const j=low?3:6;for(let i=0;i<j;i++){const s=.04+(L-.08)*i/(j-1);B.q(F,[s-.016,z+2.08,0],[s+.016,z+2.08,0],[s+.016,z+2.3,0],[s-.016,z+2.3,0],[0,0,1]);B.q(F,[s-.03,z+2.3,0],[s+.03,z+2.3,0],[s,z+2.48,0],[s,z+2.48,0],[0,0,1])}}}}
// ---------------------------------------------------------------- the parade ground: pink tarmac from the railings to the fronts, a strip of grass under the plane trees
function parade(){const S=M,GH=(x,y)=>{let z=ctx.GH(x,y);for(const[i,j]of[[2,0],[-2,0],[0,2],[0,-2],[1.4,1.4],[-1.4,1.4],[1.4,-1.4],[-1.4,-1.4]])z=Math.max(z,ctx.GH(x+i,y+j));return z},lay=(a,b,c,d,m,n,k,col,mt)=>{B.sel(...S.P((a+b)/2,(c+d)/2),'base');set(B,mt,col);B.bake=false;B.flag=1;for(let i=0;i<m;i++){const I=[];for(let e=0;e<2;e++){I.push([]);for(let j=0;j<=n;j++){const u=a+(b-a)*(i+e)/m,w=c+(d-c)*j/n,p=S.P(u,w);I[e].push(B.v(p[0],p[1],GH(...p)+k,0,0,1,p[0],p[1],0,0,1))}}for(let j=0;j<n;j++){B.tri(I[0][j],I[1][j],I[1][j+1]);B.tri(I[0][j],I[1][j+1],I[0][j+1])}}B.flag=0};
  lay(-74,80,-1.3,46.3,low?20:40,low?6:12,.09,[168,142,134],MAT.ASPHALT);lay(-62,66,43.1,46.2,low?16:32,1,.12,[74,92,44],MAT.GRASS)}
export function plan(c){const{D}=c;for(const b of D.b)if(IDS.has(b.i)||IDS.has(b.o))b.hero=KEY;
  const G=M.P,inn=(x,y)=>{for(const[S,p,q]of[[M,4.5,15],[PE,3,15],[PW,3,15]]){const o=S.P(0,0),n=S.P(0,1),t=S.P(1,0),u=(x-o[0])*(t[0]-o[0])+(y-o[1])*(t[1]-o[1]),d=(x-o[0])*(n[0]-o[0])+(y-o[1])*(n[1]-o[1]);if(Math.abs(u)<S.H+1&&d<p&&d>-q)return true}return inPoly([[-964.5,-1028],[-963,-1038],[-939.8,-1034],[-941.3,-1024.3]],x,y)};clear(c,inn);
  // nobody and nothing stands in the railings or the gateways
  const near=(x,y)=>{for(let i=0;i<2;i++){const[t0,t1,L]=unit(RL[i],RL[i+1]),s=(x-RL[i][0])*t0+(y-RL[i][1])*t1,d=Math.abs((x-RL[i][0])*t1-(y-RL[i][1])*t0);if(s>-1&&s<L+1&&d<.7)return true}return false};const I=c.inst;for(const k of['person','bench','lamp','bin','post'])if(Array.isArray(I[k]))I[k]=I[k].filter(q=>!near(q[0],q[1]));
  D.gates=D.gates?.filter(q=>!near(q[0],q[1]))}
export function build(c){ctx=c;B=c.B;low=B.low;ctx.glow||=[];B.flag=0;B.emis=0;B.ao=1;B.p2=0;B.bake=false;
  range();pavilion(PE,13.63);pavilion(PW,15.3);link([-981.58,-1076.45],[-994.54,-1078.42]);link([-1088.8,-1094.43],[-1101.84,-1096.16]);lodge();rails();parade();B.bake=false;B.flag=0;B.emis=0}
