// Oxford Circus: the four quadrant buildings by Henry Tanner, 1913-28, one design in Portland stone set four times about the crossing.
// Each has a front hollowed to the circus (three bays between four giant Ionic pilasters) and runs on down both streets: a projecting pavilion, a plain stretch of nine
// windows, a second pavilion. All four share this code; only lengths, window paint and shops differ. Levels and bay lines were read off street photographs whose cameras
// were solved together (one set of levels for all four).
// A wall is a Frame: s to the right as you face it, d towards you from the wall face (the pilasters stand .3 in front of it), h metres above sea level.
import{MAT,Frame}from'./builder.js?v=89e9b3a4';
import{ug,claim,E}from'./lm_ug_kit.js?v=89e9b3a4';
import{inset}from'./lm_picc_kit.js?v=89e9b3a4';
import{lump}from'./orders.js?v=89e9b3a4';
import{sign}from'./facade.js?v=89e9b3a4';
import{putMark}from'./brands.js?v=89e9b3a4';
import{nameplates}from'./plates.js?v=89e9b3a4';
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot;
const STONE=[184,176,166],WORN=[160,152,142],SHADE=[168,161,149],SLATE=[93,93,85],LEAD=[66,68,69],LEADL=[92,94,93],IRON=[30,34,34],WHITE=[226,225,218],DARK=[40,39,37],BLACK=[22,22,23],BRONZE=Object.assign([72,58,44],{mt:.8});
const Y={head:31.7,fas:32.7,led:33.05,w1:[33.1,36.05],pan:[36.3,37.0],w2:[37.4,39.8],w3:[41.22,42.72],ent:43.25,cor:44.85,at:[45.35,46.75],ac:47.0,bal:47.38,top:48.36,slope:[47.42,53.05]},PX=.3;
const SB=.5,ST=2.4,slopeD=y=>-SB-(ST-SB)*(y-Y.slope[0])/(Y.slope[1]-Y.slope[0]);
// ---- the plan: outer face of the pilasters. arrises as solved from the photographs, far ends from the survey
const Q={
  SE:{p:[[-1312.67,604.51]],l:[-1319.97,602.5],r:[-1327.78,590.38],q:[[-1315.16,522.81],[-1310.6,520.06]]},
  SW:{p:[[-1347.49,543.89],[-1346.45,548.3]],l:[-1354.52,585.55],r:[-1365.87,594.46],q:[[-1379.46,590.65]]},
  NW:{p:[[-1391.73,632.49],[-1382.26,615.29]],l:[-1368.85,616.78],r:[-1362.03,629.49],q:[[-1368.3,664.6],[-1372.55,668.07]]},
  NE:{p:[[-1342.9,676.2]],l:[-1335.44,633.91],r:[-1324.21,624.85],q:[[-1316.49,626.46]]}};
const RAD=22.17,BW=4.49,E1=.63;// radius of the hollow front, bay, first pilaster from the arris
// points on the hollow front: the breaks fall on the pilasters and on the mullions of the wide windows, so every pane is flat
function hollow(l,r){const W=hyp(r[0]-l[0],r[1]-l[1]),t=[(r[0]-l[0])/W,(r[1]-l[1])/W],n=[t[1],-t[0]],A=Math.asin(W/2/RAD),h=RAD*cos(A),O=[(l[0]+r[0])/2+n[0]*h,(l[1]+r[1])/2+n[1]*h],L=2*A*RAD,e=E1,b=(L-2*e)/3,S=[0,e];
  for(let i=0;i<3;i++){const c=e+b*(i+.5);S.push(c-.78,c+.78,e+b*(i+1))}S.push(L);return{L,b,pts:S.map(s=>{const a=-A+s/RAD;return[O[0]+RAD*(sin(a)*t[0]-cos(a)*n[0]),O[1]+RAD*(sin(a)*t[1]-cos(a)*n[1])]})}}
// a path moved sideways by d (outwards +), mitred
export function shift(P,d){const n=P.length,T=[];for(let i=0;i<n-1;i++){const x=P[i+1][0]-P[i][0],y=P[i+1][1]-P[i][1],l=hyp(x,y);T.push([x/l,y/l])}
  return P.map((p,i)=>{const a=T[Math.max(0,i-1)],b=T[Math.min(n-2,i)],x=a[1]+b[1],y=-a[0]-b[0],k=2/(x*x+y*y);return[p[0]+x*k*d,p[1]+y*k*d]})}
const turn=(a,b,c)=>{const p=[b[0]-a[0],b[1]-a[1]],q=[c[0]-b[0],c[1]-b[1]];return Math.tan(Math.atan2(p[0]*q[1]-p[1]*q[0],p[0]*q[0]+p[1]*q[1])/2)};
function layout(q){const H=hollow(q.l,q.r),O=[...q.p,...H.pts,...q.q],P=shift(O,-PX);return{H,O,P,i0:q.p.length,i1:q.p.length+H.pts.length-1}}
// ---- how each street front is divided, in metres from the arris. P: pilasters in pairs; W: windows [x, half width, hood, group]; Z: shops' openings
const nine=(a,z)=>{const m=(a+z)/2,k=(z-a)/21.4;return[[-8.6,.6],[-6.15,.6,'tri'],[-3.85,.6],[-1.9,.34],[0,.6,'seg'],[1.9,.34],[3.85,.6],[6.15,.6,'tri'],[8.6,.6]].map(([x,...r])=>[m+x*k,...r])};
const ST_={
  SEl:{P:[[.62,6.5]],W:[],Z:[[1.42,6.0,'calz']]},
  SEr:{P:[[.55,6.48],[27.83,33.84],[56.5,62.75]],W:[[9.2,.6],[11.7,.6,'tri'],[14.22,.6],[16.65,.6],[19.15,.6,'tri'],[21.6,.6],[24.9,.6,'cor',1],[36.8,.6,'cor',1],[40.15,.6],[42.82,.6,'tri'],[45.5,.6],[48.17,.6],[50.85,.6,'tri'],[53.5,.6],[64.75,.5],[66.9,.5]],N:[[23.05,27.1],[34.6,38.4]],dark:x=>x>15.5,
    Z:[[1.15,5.95,'intR'],[7.3,8.35,'door'],[8.65,15.0,'kiko'],[16.3,23.1,'omega'],[24.5,26.85,'pink'],[28.6,33.05,'stories'],[34.6,36.95,'pink'],[38.5,45.9,'laderach'],[47.3,54.3,'natwest'],[57.25,62.0,'nwd'],[63.75,67.7,'plain']]},
  SWl:{P:[[.75,6.95],[29.3,35.25]],W:[...nine(6.95,29.3),[36.75,.35]],Z:[[1.6,6.1,'msR'],[7.85,14.85,'ms'],[15.9,21.05,'onDoor'],[22.05,28.75,'on'],[30.1,34.5,'onArt'],[36.05,37.4,'onEnd']]},
  SWr:{P:[[.62,6.55]],W:[[8.55,.6],[10.6,.6,'tri'],[12.65,.6]],Z:[[1.4,5.75,'msO'],[7.35,13.3,'ms2']]},
  NWl:{P:[[.62,6.5],[null,12.85]],W:[[7.95,.42],[9.68,.6,'tri'],[11.42,.42]],Z:[[1.4,5.8,'hmIn'],[7.4,12.15,'hmIn']]},
  NWr:{P:[[.62,6.49],[27.92,33.9]],W:[...nine(6.49,27.92),[35.05,.3]],Z:[[1.35,5.75,'hmW'],[7.25,13.9,'hmSale'],[14.9,19.2,'hmDoor'],[20.15,26.75,'hmW'],[28.6,33.15,'scrib'],[34.6,35.45,'plain']]},
  NEl:{P:[[.62,6.5],[27.9,33.9]],W:[...nine(6.5,27.9),[36.3,.6],[38.9,.6]],Z:[[1.35,5.8,'nike'],[7.25,13.9,'nike'],[14.9,19.2,'nikeD'],[20.15,26.75,'nike'],[28.6,33.15,'nike'],[35.1,40.5,'nike']]},
  NEr:{P:[[.62,6.5]],W:[],Z:[[1.4,5.75,'nikeO']]},
  // returns beyond the far corners
  SEe:{W:[[1.5,.42],[3.7,.42]],Z:[[.9,4.3,'plain']]},SWe:{W:[[2.2,.5]],Z:[[1,3.5,'plain']]},NWe:{W:[[1.5,.42],[3.9,.42]],Z:[[1,4.5,'plain']]},
  NWw:{P:[[.62,null],[null,6.5]],W:[[2.05,.42],[3.55,.6,'tri'],[5.05,.42],[8.1,.42],[9.6,.6,'seg'],[11.1,.42],[14,.5],[17,.5]],Z:[[1.45,5.7,'hmIn'],[7.4,12.2,'hmW'],[13.3,18.3,'plain']]}};
const ARC={SE:['int','int','int'],SW:['ms3','msD','ms3'],NW:['hmIn','hmRed','hmRed'],NE:['nike','nikeS','nike']};
const ME={SE:{b:{25656:[2,3,4,5,6],25658:[6],25657:[1,2]}},SW:{b:{25728:[1,2,3,4,5],25737:[0,5]}},NW:{b:{25727:[1,2,3,4,5,6]}},NE:{b:{25703:[16,17,0,1]},deep:3.1}};
// the ordinary map keeps the backs: the street edges of each block step in behind the new fronts and are not drawn
export function plan(ctx){const{D}=ctx,rings=[];
  for(const k in ME)for(const id in ME[k].b){const b=D.b.find(b=>b.i===+id);if(!b||b.quad)continue;b.quad=1;const K=new Set(ME[k].b[id]),n=b.p.length/2,P=Array.from({length:n},(_,i)=>[b.p[i*2]/100,b.p[i*2+1]/100]),d=ME[k].deep||2.5,ins=x=>inset(P,P.map((_,i)=>K.has(i)?x:b.e[i]===1&&x>2?1.4:0)),fl=p=>p.flatMap(q=>[Math.round(q[0]*100),Math.round(q[1]*100)]);
    for(const i of K){b.e[i]=0;b.nh[i]=99}b.p=fl(ins(d));if(k!=='NE'){b.up=[[25.55,fl(ins(3.7))]];b.rf='flat';b.h=Math.min(b.h,20)}b.sg=(b.sg||[]).filter(()=>false)}
  for(const k in Q){const{O}=layout(Q[k]);rings.push([...shift(O,.45),...shift(O,-3).reverse()])}
  claim(ctx,[],'quad',rings)}

export function build(ctx){
  const K=ug(ctx),{B,low,set,bake,fr,at,fine,mld,op,wall,jamb,pane,arc,ring,disc,box,slab,slope,pl,say,post}=K,GH=ctx.GH;
  const st=(c=STONE)=>set(MAT.ASHLAR,c),st1=(c=STONE)=>set(MAT.STUCCO,c);
  // round bar between two map points [x,y,h]
  const tube=(p,q,r,n=4)=>{const u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=hyp(...u);u.forEach((_,i)=>u[i]/=l);const a=Math.abs(u[2])>.9?[1,0,0]:[0,0,1],v=[u[1]*a[2]-u[2]*a[1],u[2]*a[0]-u[0]*a[2],u[0]*a[1]-u[1]*a[0]],m=hyp(...v);v.forEach((_,i)=>v[i]/=m);const w=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],I=[];
    for(let i=0;i<=n;i++){const t=i*2*PI/n+.5,N=[0,1,2].map(k=>v[k]*cos(t)+w[k]*sin(t));for(const e of[p,q])I.push(B.v(e[0]+N[0]*r,e[1]+N[1]*r,e[2]+N[2]*r,N[0],N[1],N[2],i*.1,e===p?0:l,1/2048,1/2048,1))}for(let i=0;i<n;i++){const k=i*2;B.tri(I[k],I[k+2],I[k+3]);B.tri(I[k],I[k+3],I[k+1])}};
  const P3=(F,s,h,d)=>{const q=F.at(s,d);return[q[0],q[1],h]};
  // ---- windows
  function win(F,c,w,y0,y1,o={}){const d=o.d??0,g=d-(o.dep??.24),p=op(c,2*w,y0,y1,o.r||0),f=o.f;st(SHADE);if(o.jamb!==0)jamb(F,p,g,d);pane(F,p,g,low?(o.r?4:0):4,f,{fw:1.1,fh:2});if(low)return;
    fine(F,c,()=>{pl(f);const e=.045,b=g+.05,q=(a,z,u,v)=>B.panel(F,a,z,u,v,b);if(o.t!==1.2){q(p.a,p.a+e,y0,y1);q(p.z-e,p.z,y0,y1)}q(p.a,p.z,y0,y0+e);if(!o.r)q(p.a,p.z,y1-e,y1);const t=y0+(y1-y0)*(o.t??.66);if(t<y1)q(p.a,p.z,t-.035,t+.035);if(w>.5)q(c-.028,c+.028,y0,o.r?y1-.1:y1)})}
  const surround=(F,c,w,y0,y1,d=0,t=.17,x=.05)=>fine(F,c,()=>{st1();box(F,c-w-t,c-w,y0,y1+t,d,d+x,'flr');box(F,c+w,c+w+t,y0,y1+t,d,d+x,'flr');box(F,c-w,c+w,y1,y1+t,d,d+x,'fb');box(F,c-w-t-.03,c+w+t+.03,y1+t,y1+t+.05,d,d+x+.05,'fb')});
  const sill=(F,a,z,h,x=.17,t=.24)=>{st1();at(F,(a+z)/2,'hero');mld(F,a,z,[[0,h-t],[x*.35,h-t+.03],[x*.5,h-t*.55],[x,h-t*.45],[x,h-.03],[0,h]],{m0:0,m1:0})};
  const raised=(F,a,z,y0,y1,d=0,x=.045)=>fine(F,(a+z)/2,()=>{st1();box(F,a,z,y0,y1,d,d+x,'flrtb')});
  // a sunk field: a moulded frame standing proud
  const sunk=(F,a,z,y0,y1,d=0,t=.06,x=.04)=>fine(F,(a+z)/2,()=>{st1();box(F,a,z,y0,y0+t,d,d+x,'ft');box(F,a,z,y1-t,y1,d,d+x,'fb');box(F,a,a+t,y0+t,y1-t,d,d+x,'fr');box(F,z-t,z,y0+t,y1-t,d,d+x,'fl')});
  const guttae=(F,c,y,d=0)=>fine(F,c,()=>{st1();for(const e of[-.39,-.13,.13,.39])box(F,c+e-.06,c+e+.06,y-.08,y,d,d+.06,'fb')});
  const L=(F,...a)=>lump(B,F,...a);
  // a leaf or husk too small to need more: a six-sided bud, shaded round. Same arguments as lump
  const bud=(F,s,h,rs,rh,d,x=0,t=0)=>{const c=cos(t),n=sin(t),z=B.fv(F,s,h,x+d,0,0,1,0,0,1),I=[];for(let j=0;j<5;j++){const a=j*2*PI/5+PI/2,u=cos(a)*rs,v=sin(a)*rh,nu=cos(a)*.9,nv=sin(a)*.9;I.push(B.fv(F,s+u*c-v*n,h+u*n+v*c,x-.005,nu*c-nv*n,nu*n+nv*c,.42,u,v,.5))}for(let j=0;j<5;j++)B.tri(I[j],I[(j+1)%5],z)};
  const dome=(F,c,h,rx,ry,d0,d1)=>{const n=low?6:9,Z=low?[[1,0],[.6,.8],[0,1]]:[[1,0],[.72,.72],[.35,.95],[0,1]],u=Z.length-1,R=Z.map(([r,z],i)=>Array.from({length:n+1},(_,j)=>{const t=j*2*PI/n,m=low?[.5,.8,1][i]:[.5,.72,.9,1][i];return B.fv(F,c+cos(t)*rx*r,h+sin(t)*ry*r,d0+(d1-d0)*z,cos(t)*(1-m*m)**.5,sin(t)*(1-m*m)**.5,m,0,0,[.7,.95,1,1][i])}));for(let i=0;i<u;i++)for(let j=0;j<n;j++){B.tri(R[i][j],R[i][j+1],R[i+1][j+1]);if(i<u-1)B.tri(R[i][j],R[i+1][j+1],R[i+1][j])}};
  // string of husks hanging down
  const husks=(F,c,y,len,r,d,n=3)=>fine(F,c,()=>{st1();for(let i=0;i<n;i++){const k=1-.45*i/n;bud(F,c,y-len*(i+.5)/n,r*k,len/n*.62,r*1.1*k,d)}});
  // oval shield in a strapwork frame, a shell over it, leaves down the sides
  function cartouche(F,c,h,rx,ry,d,o={}){st1();at(F,c,'hero');dome(F,c,h,rx*.84,ry*.86,d+.05,d+.05+rx*.36);if(low){if(rx>.3)arc(F,c,h,[[rx*.8,d+.1],[rx*1.1,d+.13],[rx*1.2,d]],8,0,2*PI,ry/rx);return}
    fine(F,c,()=>{arc(F,c,h,[[rx*.8,d+.04],[rx*.84,d+.15],[rx*.96,d+.17],[rx*1.04,d+.1],[rx*1.08,d]],o.n||10,0,2*PI,ry/rx);
      for(const t of[-.9,-.45,0,.45,.9])bud(F,c+sin(t)*rx*.5,h+ry*1.0+cos(t)*rx*.34,rx*.2,rx*.34,rx*.5,d,-t);bud(F,c,h+ry*1.02,rx*.3,rx*.2,rx*.6,d);
      const m=o.m||5;for(const e of[-1,1])for(let i=0;i<m;i++){const t=PI*.5-(i+1.1)*PI*.84/m,x=rx*1.2*cos(t),y=ry*1.14*sin(t);bud(F,c+e*x*.97,h+y*.97,rx*.19,rx*.44,rx*.4,d,e*t)}
      bud(F,c,h-ry*1.16,rx*.26,rx*.3,rx*.4,d);if(o.tail)for(let i=0;i<3;i++)bud(F,c,h-ry*1.16-rx*(.5+i*.42),rx*(.2-.04*i),rx*.28,rx*.3,d)})}
  const wreath=(F,c,h,r,d)=>{st1();at(F,c,'hero');if(low)return;fine(F,c,()=>{arc(F,c,h,[[r*.62,d],[r*.66,d+.09],[r*.84,d+.13],[r*1.03,d]],11,0,2*PI);for(let i=0;i<6;i++){const t=i*PI/3+.2;bud(F,c+cos(t)*r*.84,h+sin(t)*r*.84,r*.2,r*.28,.07,d+.1,t)}for(const e of[-1,1]){bud(F,c+e*r*.5,h+r*1.1,r*.42,r*.14,.08,d,-e*.35);bud(F,c+e*r*1.35,h+r*.95,r*.4,r*.11,.05,d,e*.5)}})};
  const mask=(F,c,h,r,d,k)=>{st1(k);if(low){bud(F,c,h,r,r*1.15,r*.9,d);return}fine(F,c,()=>{L(F,c,h,r*.72,r*.9,r*1.2,d);for(let i=0;i<7;i++){const t=-.45+i*(PI+.9)/6;bud(F,c+cos(t)*r*.85,h+sin(t)*r*.85,r*.36,r*.5,r*.7,d,t-PI/2)}L(F,c,h-r*.55,r*.42,r*.36,r*1.3,d)})};
  // ---- giant order: fluted shaft (the lowest third of each flute filled), scrolled capital with a drop of husks
  function pilaster(F,c){const w=.98,h0=Y.led+.06,h1=Y.ent,x=PX,sh0=h0+.5,sh1=h1-.58,mid=sh0+(sh1-sh0)*.32;st1();at(F,c,'hero');bake(true,()=>{const y=h0+.1;box(F,c-w/2-.09,c+w/2+.09,y,y+.16,0,x+.09,'flrt');mld(F,c-w/2,c+w/2,[[x+.07,y+.16],[x+.09,y+.22],[x+.03,y+.3],[x+.05,y+.36],[x,y+.42]],{m0:1,m1:1,tol:.05});box(F,c-w/2,c+w/2,y+.4,h1,0,low?x:x-.07,'flr')});
    box(F,c-w*.66,c+w*.66,h1-.1,h1,0,x+.17,'flrb');box(F,c-w/2-.03,c+w/2+.03,h1-.62,h1-.57,0,x+.03,'flrtb');
    // scrolls turned out to the corners, a hollow cushion between them
    st1(WORN);for(const e of[-1,1]){const k=.5,p=F.at(c+e*(w*.5+.08),x+.08),T=[p[2]*cos(k)-p[4]*sin(k)*e,p[3]*cos(k)-p[5]*sin(k)*e],G=fr([p[0]-T[0],p[1]-T[1]],[p[0]+T[0],p[1]+T[1]]);if(low){const r=.22;B.q(G,[1-r,h1-.1-2*r,.03],[1+r,h1-.1-2*r,.03],[1+r,h1-.1,.03],[1-r,h1-.1,.03],[0,0,1]);continue}arc(G,1,h1-.35,[[.05,.06],[.09,.12],[.12,.04],[.17,.12],[.235,.1],[.25,-.2]],8,0,2*PI)}
    if(!low)B.q(F,[c-w*.42,h1-.46,x+.05],[c+w*.42,h1-.46,x+.05],[c+w*.42,h1-.1,x+.09],[c-w*.42,h1-.1,x+.09],[0,0,1],'f',[.5,.5,.8,.8]);st1();bake(true,()=>box(F,c-w/2-.16,c+w/2+.16,Y.led-.02,h0+.1,0,x+.16,'flrt'));if(low)return;
    fine(F,c,()=>{const n=7,f=w/(n+.35),g=.72*f,a=c-w/2;for(const[y0,y1,dp]of[[sh0,mid,.014],[mid,sh1,.05]]){let s=a;for(let i=0;i<n;i++){const u=a+(i+.675)*f-g/2;B.panel(F,s,u,y0,y1,x);const k=g/3;B.q(F,[u,y0,x],[u+k,y0,x-dp],[u+k,y1,x-dp],[u,y1,x],[.75,0,.66],'f',[.75,.55,.55,.75]);B.q(F,[u+k,y0,x-dp],[u+2*k,y0,x-dp],[u+2*k,y1,x-dp],[u+k,y1,x-dp],[0,0,1],'f',[.6,.6,.6,.6]);B.q(F,[u+2*k,y0,x-dp],[u+g,y0,x],[u+g,y1,x],[u+2*k,y1,x-dp],[-.75,0,.66],'f',[.55,.75,.75,.55]);s=u+g}B.panel(F,s,a+w,y0,y1,x)}
      for(const e of[0,1])B.q(F,[a+e*w,sh0,x-.05],[a+e*w,sh0,x],[a+e*w,sh1,x],[a+e*w,sh1,x-.05],[e?1:-1,0,0],'s');
      st1(WORN);for(const e of[-1,1])for(let i=0;i<2;i++)bud(F,c+e*w*.3,h1-.68-i*.2,.08-.02*i,.13,.1-.015*i,x);bud(F,c,h1-.06,.15,.14,.2,x+.06);bud(F,c-.13,h1-.42,.11,.24,.17,x+.04,-.35);bud(F,c+.13,h1-.42,.11,.24,.17,x+.04,.35)})}
  // ---- bands that run the length of a front. D is how far the face stands out; m0, m1 mitres at the arrises (0 = returns on itself)
  const ENT=D=>[[0,Y.ent],[D,Y.ent],[D,43.43],[D+.03,43.43],[D+.03,43.62],[D+.06,43.63],[D+.06,43.74],[D+.15,43.84],[D+.15,43.89],[D,43.9],[D,44.2],[D+.07,44.24],[D+.13,44.33],[D+.13,44.5],[D+.74,44.5],[D+.74,44.62],[D+.8,44.64],[D+.9,44.74],[D+.95,44.85],[D+.62,44.93],[D-.25,45.1]],
    ENTL=D=>[[0,Y.ent],[D,Y.ent],[D+.06,43.74],[D+.13,43.88],[D,43.9],[D,44.24],[D+.13,44.5],[D+.74,44.5],[D+.95,44.85],[D-.25,45.1]];
  const mods=(F,a,z,D)=>{if(low)return;st1();const n=Math.max(1,Math.round((z-a)/.64)),q=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*q;at(F,c,'hi');B.box(F,c-.11,c+.11,44.3,44.5,D+.12,D+.66,'flrb',.9)}at(F,(a+z)/2,'hero')};
  const LEDGE=[[PX,Y.fas],[PX+.06,Y.fas+.03],[PX+.09,Y.fas+.1],[PX+.34,Y.fas+.15],[PX+.36,Y.fas+.3],[PX+.3,Y.fas+.34],[0,Y.led+.02]];
  const ACOR=A=>low?[[A,Y.ac-.02],[A+.07,Y.ac+.1],[A+.24,Y.ac+.3],[-.5,Y.bal]]:[[A,Y.ac-.02],[A+.05,Y.ac],[A+.07,Y.ac+.1],[A+.2,Y.ac+.2],[A+.24,Y.ac+.3],[A+.2,Y.ac+.33],[-.5,Y.bal]];
  const RAIL=A=>[[A-.02,Y.top-.16],[A+.05,Y.top-.13],[A+.05,Y.top-.02],[A-.3,Y.top]];
  // iron balcony: rails, bars, a wreath in the middle, a knob at each corner
  function balcony(F,c,w,y,d0,d1){const ht=.92,I=[fr(F.at(c-w,d0),F.at(c-w,d1)),fr(F.at(c+w,d1),F.at(c+w,d0))];for(const G of I)G.R=null;at(F,c,'hero');if(low){K.iron(F,c-w,c+w,y,ht,d1,IRON);return}
    fine(F,c,()=>{pl(IRON);for(const[u,v]of[[.06,.1],[.16,.19],[.8,.83],[.9,.95]])box(F,c-w,c+w,y+u,y+v,d1-.02,d1+.02,u>.8?'ft':'f');const n=Math.round(w*2/.155);for(let i=0;i<=n;i++){const s=c-w+2*w*i/n;if(Math.abs(s-c)<.24)continue;B.panel(F,s-.012,s+.012,y+.06,y+.92,d1)}
      arc(F,c,y+.49,[[.17,d1-.01],[.17,d1+.03],[.25,d1+.03],[.25,d1-.01]],10,0,2*PI);
      for(const s of[c-w,c-w*.5,c+w*.5,c+w]){box(F,s-.022,s+.022,y,y+1.02,d1-.02,d1+.02,'flr');const q=F.at(s,d1);B.lathe(q[0],q[1],[[.02,y+1.0],[.05,y+1.06],[0,y+1.18]],4)}
      for(const G of I){for(const[u,v]of[[.06,.1],[.8,.83],[.9,.95]])box(G,0,G.L,y+u,y+v,-.02,.02,'f');const m=Math.round(G.L/.155);for(let i=1;i<m;i++){const s=G.L*i/m;B.q(G,[s-.012,y+.06,0],[s+.012,y+.06,0],[s+.012,y+.92,0],[s-.012,y+.92,0],[0,0,1])}}})}
  const console_=(F,c,w,y0,y1,x)=>{st1();mld(F,c-w,c+w,[[0,y0],[x*.34,y0+(y1-y0)*.1],[x*.24,y0+(y1-y0)*.34],[x*.45,y0+(y1-y0)*.62],[x*.95,y0+(y1-y0)*.84],[x,y1],[0,y1]],{m0:0,m1:0,tol:.1})};
  // head over a second-floor window: 'seg' rounded, 'tri' pointed, both open at the base for a shield; 'cor' a level shelf
  function hood(F,c,w,k,y,big=0){st1();at(F,c,'hero');const a=w+(big?.72:.55),b=y+.28,x=.42;if(k==='cor'){mld(F,c-a-.1,c+a+.1,[[0,y+.15],[.1,y+.18],[.16,y+.34],[.36,y+.42],[.42,y+.5],[.42,y+.58],[0,y+.64]],{m0:0,m1:0});fine(F,c,()=>{for(const e of[-1,1])box(F,c+e*(a-.2)-.09,c+e*(a-.2)+.09,y-.2,y+.17,0,.12,'flrb')});return}
    const PR=[[0,b-.16],[.1,b-.14],[.16,b-.06],[x-.06,b-.02],[x,b+.05],[x,b+.12],[0,b+.13]];for(const e of[-1,1]){const p=c+e*a,q=c+e*(big?.78:.62);bake(true,()=>mld(F,Math.min(p,q),Math.max(p,q),PR,{m0:0,m1:0}));console_(F,c+e*(a-.2),.11,y-.32,b-.14,.3);fine(F,c,()=>{st1();for(let i=0;i<3;i++)box(F,c+e*(a-.2)-.1+i*.075,c+e*(a-.2)-.05+i*.075,y-.42,y-.33,0,.09,'fb')})}
    const rise=big?.96:.62,t=big?.17:.2;bake(true,()=>{if(k==='seg'){const R=(a*a+rise*rise)/2/rise,cy=b+.1+rise-R,A=Math.acos(a/R);arc(F,c,cy,[[R-t-.06,0],[R-t-.06,x-.2],[R-t,x-.12],[R-.06,x-.02],[R,x+.02],[R+.03,x+.02],[R+.03,0]],low?10:16,A,PI-A)}
      else for(const e of[-1,1]){const u=[[e*(a+.02),b+.02],[0,b+rise],[0,b+rise+t+.06],[e*(a+.02),b+.2]],o=q=>q.map(p=>[c+p[0],p[1]]);slab(F,o(u),0,x-.1);if(!low)slab(F,o([[e*(a+.02),b+.11],[0,b+rise+t*.45],[0,b+rise+t+.06],[e*(a+.02),b+.2]]),x-.1,x+.02)}});
    cartouche(F,c,b+(big?.16:.16),big?.35:.25,big?.45:.31,.05,{m:4,n:10});fine(F,c,()=>{for(const e of[-1,1]){bud(F,c+e*(big?.56:.44),b+.2,.1,.2,.16,.02,-e*.9);if(big){bud(F,c+e*.78,b+.16,.09,.2,.14,.02,-e*1.2);bud(F,c+e*.6,b+.42,.08,.17,.12,.02,-e*.6)}}})}
  // ---- attic pier over a pilaster: lion's head over a hanging field, husks at both sides
  function lion(F,c,A){st1();at(F,c,'hero');bake(true,()=>{B.box(F,c-.56,c+.56,45.05,Y.ac+.02,A-.02,A+.1,'flr');B.box(F,c-.36,c+.36,45.05,Y.ac+.02,A+.1,A+.2,'flr')});fine(F,c,()=>{st1();sunk(F,c-.27,c+.27,45.4,46.4,A+.2,.05,.03)});mask(F,c,46.72,.26,A+.2,WORN);for(const e of[-1,1])husks(F,c+e*.46,46.55,1.0,.11,A+.1,4)}
  // stone dormer of a pavilion: two piers, a round-headed window behind a small iron front, a pointed gable with a shield
  function aedicule(F,c,f){const d=PX-.02,g=-.12,T=50.3,bk=-1.9;st();at(F,c,'hero');bake(true,()=>{for(const e of[-1,1]){const a=c+e*.66,z=c+e*1.1;box(F,Math.min(a,z),Math.max(a,z),45.05,T,bk,d,'flr')}
      const o=op(c,1.24,48.0,49.98,.56,{n:low?6:10});wall(F,c-.66,c+.66,47.0,T,[o],g);jamb(F,o,g-.26,g,{sill:0});st1();mld(F,c-.66,c+.66,[[.02,47.5],[d-.1,47.6],[d+.06,47.72],[d+.1,47.84],[d+.1,47.95],[g-.3,47.98]],{m0:0,m1:0});
      // gable: bed, raking cornices, roof running back into the slates
      const a=1.42,y=T,x=d+.36,R=.92;for(const e of[-1,1]){const p=c+e*a,q=c+e*.62;mld(F,Math.min(p,q),Math.max(p,q),[[d-.02,y],[d+.08,y+.03],[d+.12,y+.12],[x-.06,y+.16],[x,y+.26],[x,y+.31],[d-.02,y+.33]],{m0:0,m1:0})}
      box(F,c-1.1,c+1.1,T-.02,T+.16,bk,d,'flr');slab(F,[[c-1.1,T+.1],[c+1.1,T+.1],[c,T+R-.05]],bk,d-.02);
      for(const e of[-1,1]){const s=q=>q.map(p=>[c+e*p[0],p[1]]);slab(F,s([[a+.04,y+.2],[0,y+R],[0,y+R+.3],[a+.04,y+.42]]),bk-.1,x-.1);slab(F,s([[a+.04,y+.31],[0,y+R+.12],[0,y+R+.3],[a+.04,y+.42]]),x-.1,x+.03)}});
    pane(F,op(c,1.24,48.0,49.98,.56,{n:low?6:10}),g-.26,4,f,{fw:1.1,fh:2});fine(F,c,()=>{pl(f);const b=g-.2;B.panel(F,c-.03,c+.03,48,49.9,b);B.panel(F,c-.62,c+.62,49.1,49.17,b);B.panel(F,c-.62,c-.56,48,49.4,b);B.panel(F,c+.56,c+.62,48,49.4,b);st1();arc(F,c,49.98-.9,[[.62,g],[.62,g+.06],[.78,g+.06],[.78,g]],10,.6,PI-.6);console_(F,c,.1,49.9,50.35,.2);for(const e of[-1,1]){L(F,c+e*.88,48.3,.12,.2,.06,d);sunk(F,c+e*.88-.14,c+e*.88+.14,45.4,46.9,d,.04,.03)}});
    for(const e of[-1,1])console_(F,c+e*.88,.15,49.45,T+.02,.26);cartouche(F,c,T+.42,.24,.33,d,{m:4,n:10});balcony(F,c,.64,47.98,g,d+.04)}
  // dormers of lead, one to each window below: flat, round, or the wide one with a gable
  function dormer(F,c,k,f){const d=-.82,w=k==='wide'?1.62:k==='flat3'?.82:.72,T=50.02;at(F,c,'hero');pl(LEAD);const gl=(a,z,y)=>{pane(F,op((a+z)/2,z-a,48.6,y),d+.012,4,f);if(!low)fine(F,c,()=>{pl(f);const m=(a+z)/2,q=(u,v,s,t)=>B.panel(F,u,v,s,t,d+.03);q(m-.025,m+.025,48.6,y);q(a,z,y-.05,y);q(a,a+.05,48.6,y);q(z-.05,z,48.6,y)});pl(LEAD)};
    bake(true,()=>{box(F,c-w,c+w,47.9,T,-2.0,d,'flr');if(k==='flat3'||k==='flat'||k==='wide'){const e=w+.17;box(F,c-e,c+e,T,T+.1,-2.0,d+.1,'flrb');box(F,c-e-.06,c+e+.06,T+.1,T+.27,-2.1,d+.24,'flrtb')}
      if(k==='round'||k==='wide'){const r=k==='wide'?.86:w+.2,b=k==='wide'?T+.2:T-.05,pts=[],n=low?6:10,R=k==='wide'?.55:.62;if(k==='wide')pts.push([c-r,b],[c+r,b],[c,b+R]);else for(let i=0;i<=n;i++)pts.push([c+cos(PI*i/n)*r,b+sin(PI*i/n)*R]);slab(F,pts,-2.3,d+.22)}});
    if(k==='round'){const e=w+.2;box(F,c-e,c+e,T-.12,T,-1.9,d+.16,'flrb');if(!low)fine(F,c,()=>{pl([44,46,48]);disc(F,c,T-.04,.56,d+.225,12)})}
    if(k==='wide'){gl(c-1.5,c-.84,49.85);gl(c-.66,c+.66,49.95);gl(c+.84,c+1.5,49.85)}else if(k==='flat3'){gl(c-.62,c+.62,49.88)}else gl(c-.56,c+.56,49.88)}
  // turned balusters, four-sided with a belly
  const rods=(F,a,z,h0,h1,d,p,r)=>{if(low){K.balusters(F,a,z,h0,h1,d,p,r);return}const n=Math.round((z-a)/p),q=(z-a)/n,H=h1-h0;for(let i=0;i<n;i++){const s=a+(i+.5)*q,P=[[.62,0],[1.1,.34],[.5,1]].map(([k,t])=>Array.from({length:4},(_,j)=>{const g=j*PI/2+PI/4;return B.fv(F,s+cos(g)*r*k*1.25,h0+t*H,d+sin(g)*r*k*1.25,cos(g),0,sin(g),j*.05,h0+t*H,t?.95:.6)}));for(let k=0;k<2;k++)for(let j=0;j<4;j++){const e=(j+1)%4;B.tri(P[k][j],P[k][e],P[k+1][e]);B.tri(P[k][j],P[k+1][e],P[k+1][j])}}};
  // ---- the hollow front
  function arcFront(F,bay,f,k0,k1){const N=F.S,Lg=F.L,Pc=[N[1],N[4],N[7],N[10]],Bc=[0,1,2].map(i=>(Pc[i]+Pc[i+1])/2);
    upper(F,-k0*0,Lg,[{t:'arc',a:0,z:Lg,D:PX,m0:k0,m1:k1}]);
    for(const c of Pc){pilaster(F,c);lion(F,c,PX-.25)}
    const rows=[[],[],[]];for(const c of Bc){for(const[x,w]of[[-1.15,.24],[0,.69],[1.15,.24]]){rows[0].push(op(c+x,2*w,...Y.w1));rows[1].push(op(c+x,2*w,...Y.w2))}for(const e of[-1,1])rows[2].push(op(c+e*.74,1.12,...Y.w3))}
    st();at(F,Lg/2,'hero');bake(true,()=>{wall(F,0,Lg,Y.led,36.6,rows[0]);wall(F,0,Lg,36.6,40.3,rows[1]);wall(F,0,Lg,40.3,Y.ent,rows[2])});
    {const A=PX-.25,ops=Bc.flatMap(c=>[[-1.08,.22],[0,.56],[1.08,.22]].map(([x,w])=>op(c+x,2*w,...Y.at)));attic(F,-k0*A,Lg+k1*A,A,ops);for(const c of Bc)for(const[x,w]of[[-1.08,.22],[0,.56],[1.08,.22]]){win(F,c+x,w,...Y.at,{f,d:A,t:1.2,dep:.26});if(x)fine(F,c,()=>{const m=c+Math.sign(x)*.71;st1();box(F,m-.1,m+.1,45.1,46.75,A,A+.07,'flr');box(F,m-.14,m+.14,46.6,46.78,A,A+.1,'flrb')})}}
    for(const c of Bc){for(const[x,w]of[[-1.15,.24],[0,.69],[1.15,.24]]){win(F,c+x,w,...Y.w1,{f,dep:.3});win(F,c+x,w,...Y.w2,{f,dep:.3})}for(const e of[-1,1])win(F,c+e*.74,.56,...Y.w3,{f,dep:.28,t:.5});
      for(const[y0,y1]of[Y.w1,Y.w2]){st1();at(F,c,'hero');const w=1.41,t=.16,x=.11;for(const e of[-1,1]){const p=c+e*w,q=c+e*(w+t);box(F,Math.min(p,q),Math.max(p,q),y0,y1+t,0,x,'flr');fine(F,c,()=>{const m=c+e*.8;st1();box(F,m-.085,m+.085,y0+.2,y1-.2,0,.05,'flr');box(F,m-.1,m+.1,y0,y0+.2,0,.07,'flrt');box(F,m-.11,m+.11,y1-.2,y1,0,.08,'flrb')})}box(F,c-w,c+w,y1,y1+t,0,x,'fb');fine(F,c,()=>{st1();mld(F,c-w-t-.05,c+w+t+.05,[[0,y1+t],[x+.02,y1+t],[x+.1,y1+t+.07],[x+.1,y1+t+.1],[0,y1+t+.12]],{m0:0,m1:0})})}
      raised(F,c-1.5,c+1.5,Y.pan[0]+.02,Y.pan[1]-.02,0,.04);sunk(F,c-1.15,c+1.15,Y.pan[0]+.08,Y.pan[1]-.07,.04,.05,.03);wreath(F,c,36.66,.33,.05);for(const e of[-1,1])husks(F,c+e*.9,36.93,.56,.09,.05,3);
      sill(F,c-1.62,c+1.62,37.36,.2);sunk(F,c-1.3,c+1.3,40.15,40.72,0,.07,.05);sill(F,c-1.72,c+1.72,41.16,.17,.22);
      fine(F,c,()=>{st1();for(const e of[-1,1])for(const q of[.0,1.52])if(q||e>0){const m=c+e*q,w=q?.13:.11;box(F,m-w,m+w,41.2,43.2,0,.07,'flr');box(F,m-w-.03,m+w+.03,42.95,43.24,0,.1,'flrb')}});
      dormer(F,c,'flat3',f)}
    Bc.forEach((c,i)=>{const P=[[Pc[i],.5],[Pc[i+1],.5]],A=PX-.25;st1();at(F,c,'hi');rods(F,Pc[i]+.66,Pc[i+1]-.66,Y.bal+.12,Y.top-.16,A-.15,.3,.088)});
    {const A=PX-.25;for(const p of Pc){const a=Math.max(-k0*A,p-.66),z=Math.min(Lg+k1*A,p+.66);st1();at(F,p,'hero');bake(true,()=>box(F,a,z,Y.bal+.1,Y.top-.14,A-.29,A+.03,'flrb'));fine(F,p,()=>{raised(F,Math.max(a+.14,p-.5),Math.min(z-.14,p+.5),Y.bal+.26,Y.top-.3,A+.03,.03)})}}
    // shops
    fascia(F,Lg,Pc.map((c,i)=>[i?c-.68:0,i<3?c+.68:Lg]).reduce((Z,[a,z],i,A)=>(i<3&&Z.push([z,A[i+1][0]]),Z),[]),k0,k1,[[Pc[0],1],[Pc[1],0],[Pc[2],0],[Pc[3],1]],bay,f)}
  // everything above the second-floor wall that runs on: entablature, attic, its cornice, parapet
  function upper(F,a0,z0,Z){for(const{t,a,z,D,m0=0,m1=0}of Z){const A=D-.25,m=(a+z)/2,o={m0:m0||0,m1:m1||0,tol:.02};st1();at(F,m,'hero');bake(true,()=>{B.mould(F,a,z,(low?ENTL:ENT)(D),{m0:m0||0,m1:m1||0})});mods(F,a+(m0?-m0*D:0)+.12,z+(m1?m1*D:0)-.12,D);
      bake(true,()=>{B.mould(F,a,z,ACOR(A),{m0:m0||0,m1:m1||0});B.mould(F,a,z,RAIL(A),{m0:m0||0,m1:m1||0});box(F,a-m0*A,z+m1*A,Y.bal-.02,Y.bal+.13,A-.28,A,'ft')})}}
  const attic=(F,a,z,A,ops)=>{st();at(F,(a+z)/2,'hero');bake(true,()=>wall(F,a,z,45.05,Y.ac+.02,ops,A))};
  // ground storey: piers of stone, shop openings Z = [[a,z,kind]], fascia and ledge over all
  function fascia(F,Lg,Z,k0,k1,caps,bay,f){const x=PX,g=s=>{const q=F.at(Math.max(.05,Math.min(Lg-.05,s)),1);return GH(q[0],q[1])};st();at(F,Lg/2,'hero');let c=-k0*x;const gs=[g(0),g(Lg/2),g(Lg)],lo=Math.min(...gs)-.35,ops=Z.map(([a,z])=>op((a+z)/2,z-a,lo,Y.head));
    bake(true,()=>{wall(F,-k0*x,Lg+k1*x,lo,Y.fas+.02,ops,x);for(const p of ops)jamb(F,p,-.12,x,{sill:0});B.mould(F,0,Lg,LEDGE,{m0:k0||0,m1:k1||0})});
    // pier foot, impost and fillet
    const ed=[-k0*x,...Z.flatMap(q=>[q[0],q[1]]),Lg+k1*x];st1();for(let i=0;i<ed.length;i+=2){const a=ed[i],z=ed[i+1],q=g((a+z)/2);if(z-a<.06)continue;at(F,(a+z)/2,'hero');const e0=i?.05:-k0*.07,e1=i<ed.length-2?.05:-k1*.07;box(F,a+e0*(i?-1:1),z-e1*(i<ed.length-2?-1:1),lo,q+.5,x,x+.07,'flrt');fine(F,(a+z)/2,()=>{st1();const u=i?a-.0:a-k0*.05,v=i<ed.length-2?z:z+k1*.05;mld(F,u,v,[[x,31.5],[x+.05,31.53],[x+.07,31.62],[x+.09,31.7],[x,31.74]],{m0:0,m1:0});if(z-a>.7)sunk(F,Math.max(a,0)+.16,Math.min(z,Lg)-.16,q+.62,31.35,x,.03,.012)})}
    for(const[s,b]of caps){if(b){cartouche(F,s,31.78,.33,.47,x+.01,{tail:1,m:5});fine(F,s,()=>{pl(BRONZE);const y=g(s)+1.95;box(F,s-.2,s+.2,y-.24,y+.24,x,x+.03,'flrtb')})}else{at(F,s,'hero');st1();if(!low){ring(F,s,32.28,.17,.25,x,x+.07,12);dome(F,s,32.28,.17,.17,x+.01,x+.06);fine(F,s,()=>{for(const e of[-1,1])for(let i=0;i<3;i++)bud(F,s+e*(.3-.02*i*i),32.34-i*.12,.06,.1,.06,x,e*.3);bud(F,s,32.58,.12,.07,.09,x)})}}}
    Z.forEach(([a,z,k],i)=>shop(F,a,z,g((a+z)/2),k||bay[i],f))}
  // ---- shops
  // H&M: slanted brush letters, as strokes in a cell one high
  const HM=[[[.1,0],[.27,1.02],.11],[[.47,-.03],[.66,1],.12],[[.12,.47],[.66,.56],.07],[[.86,.06],[1.1,.42],.055],[[1.1,.42],[1.0,.5],.05],[[1.0,.5],[1.16,.02],.05],[[.86,.06],[.84,.22],.05],[[.84,.22],[1.18,.3],.045],[[1.26,-.02],[1.47,1.02],.11],[[1.47,1.02],[1.63,.16],.1],[[1.63,.16],[1.95,1.06],.09],[[1.9,-.05],[2.08,1.04],.13]];
  const hm=(F,c,y,h,d,col,e=0)=>{at(F,c,'hi');pl(col);B.emis=e;for(const[a,b,t]of HM){const x=b[0]-a[0],q=b[1]-a[1],l=hyp(x,q),u=-q/l*t/2,v=x/l*t/2,P=(p,g,k)=>[c+(p[0]-1.09+u*g*k)*h,y+(p[1]-.5+v*g*k)*h,d];B.q(F,P(a,-1,.75),P(b,-1,1.1),P(b,1,1.1),P(a,1,.75),[0,0,1])}B.emis=0};
  const LAB={ms:'Microsoft',on:'Onitsuka Tiger',hm:'H&M'};
  function shop(F,a,z,g,kind,f){const c=(a+z)/2,w=z-a,y0=g+.02,d=-.12,C=SHOPS[kind]||SHOPS.plain,T=C.open?Y.head:Y.head-.1,fy=32.2,fx=PX+.02;at(F,c,'hero');
    const word=(t,x,y,H,dd,col,font,e=0,k=1)=>{if(t==='H&M'){hm(F,x,y,H*.58,dd,col,e);return}at(F,x,'hi');B.emis=e;say(F,t,x,y,H,dd,col,font,k);B.emis=0};
    if(C.lab){const l=C.lab;if(l.mk!=null){at(F,c,'hi');if(l.omega)word('OMEGA',c,fy,.5,fx,DARK,'hum');else putMark(B,F,ctx,sign,l.mk,c,fy,1.9,l.H||.34,fx,STONE,l.col||DARK,0);if(l.omega)for(const e of[-1,1])putMark(B,F,ctx,sign,53,c+e*1.2,fy,.5,.3,fx,STONE,DARK,0)}else word(l.t,c,fy,l.H||.52,fx,l.col||[46,41,36],l.f||'hum')}
    if(C.no)C.no.forEach(([t,u])=>word(t,c+u*w,fy,.3,fx,[60,54,48],'hum'));
    at(F,c,'hero');const dp=C.open?-3.6:C.deep||-3.2,wl=C.wall||[150,140,126],fc=C.fr||DARK,bt=y0+(C.stall??.35);
    // the room behind
    bake(true,()=>{pl(wl);B.panel(F,a,z,y0,T,dp,[.75,.75,.9,.9]);for(const[s,n]of[[a,1],[z,-1]])B.q(F,[s,y0,d],[s,y0,dp],[s,T,dp],[s,T,d],[n,0,0],'s',[.7,.55,.7,.85])});
    pl(C.floor||[96,84,72]);B.q(F,[a,y0,d],[z,y0,d],[z,y0,dp],[a,y0,dp],[0,1,0],'t',[.8,.8,.6,.6]);pl(C.ceil||[196,192,184]);B.emis=C.lit??40;B.q(F,[a,T,d],[z,T,d],[z,T,dp],[a,T,dp],[0,-1,0],'t',[.7,.7,.6,.6]);B.emis=0;
    if(!low)fine(F,c,()=>{pl([255,240,214]);B.emis=190;const n=Math.max(2,Math.round(w/1.1));for(let i=0;i<n;i++)for(const e of[-1,-2.2])B.q(F,[a+(i+.35)*w/n,T-.02,e],[a+(i+.65)*w/n,T-.02,e],[a+(i+.65)*w/n,T-.02,e-.3],[a+(i+.35)*w/n,T-.02,e-.3],[0,-1,0],'t');B.emis=0;
      // figures and tables in the window
      const col=C.goods||[[60,58,62],[150,60,70],[196,188,170],[70,84,110]],m=C.open?0:Math.round(w/1.35);for(let i=0;i<m;i++){const s=a+(i+.5)*w/m,e=-.9-.5*(i%2);if(C.door&&Math.abs(s-c-C.door*w)<.8)continue;const q=F.at(s,e);if(C.tables){pl([150,126,96]);box(F,s-.42,s+.42,y0,y0+.85,e-.3,e+.3,'flrt');pl(col[i%col.length]);box(F,s-.3,s+.3,y0+.85,y0+1.05,e-.2,e+.2,'flrt')}else{pl(col[i%col.length]);B.lathe(q[0],q[1],[[.13,bt],[.18,bt+.8],[.12,bt+1.06],[.2,bt+1.36],[.05,bt+1.47]],5);pl([214,206,196]);B.lathe(q[0],q[1],[[.05,bt+1.46],[.095,bt+1.57],[.08,bt+1.7],[0,bt+1.74]],5)}}
      // rails and shelves along the back
      const r=Math.max(2,Math.round(w/1.15));for(const[v0,v1]of[[.7,1.55],[1.85,2.55]])for(let i=0;i<r;i++){pl(col[(i*3+(v0>1?1:0))%col.length].map(v=>v*.8));B.panel(F,a+(i+.12)*w/r,a+(i+.88)*w/r,y0+v0,y0+v1,dp+.04)}});
    if(C.mid){const[t,h,y,col,ft]=C.mid;word(t,c,y0+y,h,C.open?-2.3:d-.3,col,ft,150);if(C.open){pl(DARK);B.panel(F,a,z,y0+3.1,T,-2.32)}}
    if(C.open){pl(fc);for(const u of[.02,.34,.66,.98])box(F,a+w*u-.05,a+w*u+.05,y0,T,-2.4,-2.3,'flr');return}
    // frame, sill, header
    pl(fc);const e=C.bar||.07;at(F,c,'hero');if(bt>y0+.05){if(C.door!=null){const q=c+C.door*w;box(F,a,q-.75,y0-.3,bt,d-.1,d+.06,'ft');box(F,q+.75,z,y0-.3,bt,d-.1,d+.06,'ft')}else box(F,a,z,y0-.3,bt,d-.1,d+.06,'ft')}box(F,a,a+e,bt,T,d-.05,d+.05,'fr');box(F,z-e,z,bt,T,d-.05,d+.05,'fl');box(F,a,z,T-.1,T+.12,d-.05,d+.06,'fb');
    const hy=C.hd?y0+C.hd.y:T-.1;if(C.hd){const q=C.hd;pl(q.c);B.emis=q.e??60;B.panel(F,a+e,z-e,hy,T-.1,d-.02);B.emis=0;pl(fc);box(F,a,z,hy-.07,hy,d-.05,d+.05,'ftb');if(q.mk!=null){at(F,c,'hi');putMark(B,F,ctx,sign,q.mk,c,(hy+T-.1)/2,w*(q.w||.5),(T-hy)*(q.h||.55),d+.01,q.c,q.ink,0)}else if(q.t)word(q.t,c,(hy+T-.1)/2+(q.sub?.14:0),q.H||.62,d+.01,q.ink,q.f,120,q.k||1);if(q.sub)word(q.sub,c+w*.12,hy+.28,.3,d+.01,q.ink,'script',90)}
    pl(fc);for(const u of C.mul||[])box(F,a+w*u-e/2,a+w*u+e/2,y0,hy,d-.05,d+.05,'flr');if(C.door!=null){const q=c+C.door*w;box(F,q-.78,q-.7,y0,hy,d-.06,d+.06,'flr');box(F,q+.7,q+.78,y0,hy,d-.06,d+.06,'flr');box(F,q-.7,q+.7,y0+2.5,y0+2.6,d-.06,d+.06,'fb');fine(F,c,()=>{pl(fc);box(F,q-.03,q+.03,y0,y0+2.5,d-.02,d+.03,'flr')})}
    // pictures and words on the glass
    for(const[u0,u1,v0,v1,col,t,H,ink,ft,mk]of C.post||[]){const s0=a+w*u0,s1=a+w*u1;at(F,c,'hi');if(col){pl(col);B.emis=25;B.panel(F,s0,s1,y0+v0,y0+v1,d-.06);B.emis=0}if(mk!=null)putMark(B,F,ctx,sign,mk,(s0+s1)/2,y0+(v0+v1)/2,(s1-s0)*.8,H,d-.045,col,ink,0);else if(t)word(t,(s0+s1)/2,y0+(v0+v1)/2,H,d-.045,ink,ft,40)}
    if(C.win4){at(F,c,'hi');const s=.17,q=c+(C.win4[0]||0)*w,y=y0+C.win4[1];[[-1,1,[232,62,44]],[1,1,[112,178,40]],[-1,-1,[24,146,222]],[1,-1,[250,184,24]]].forEach(([i,j,k])=>{pl(k);B.emis=90;B.panel(F,q+i*s-s*.94,q+i*s+s*.94,y+j*s-s*.94,y+j*s+s*.94,d+.07);B.emis=0})}
    at(F,c,'hero');set(MAT.PLAIN,C.tint||[74,86,92],13);B.M=B.mesh('clear');B.panel(F,a,z,bt,hy,d);B.flag=0;at(F,c,'hero')}
  const PK=[226,64,104],HMR=[214,20,40],SHOPS={plain:{},door:{stall:0,fr:[92,30,26],wall:[60,44,40]},
    int:{hd:{y:3.15,c:[136,138,122],t:'intimissimi',f:'thin',ink:[250,250,244],H:.72,sub:'The Art of Italian',e:50},wall:[196,120,140],goods:[[200,70,110],[236,228,220],[190,40,80],[240,150,170]],post:[[.3,.72,1.55,2.15,null,'SALE',.72,PK,'sans']],stall:.3},
    intR:{no:[['266-270',.36]],hd:{y:3.15,c:[136,138,122],t:'intimissimi',f:'thin',ink:[250,250,244],H:.72,e:50},wall:[190,150,160],goods:[[40,110,170],[236,228,220],[200,60,70],[250,200,70]],mul:[.8],post:[[.81,.985,2.2,4.3,[236,236,232],'SPIRELLA',.26,DARK,'sans']]},
    calz:{hd:{y:3.1,c:[128,58,46],t:'CALZEDONIA',f:'heavy',ink:[252,250,246],H:.62,e:60},wall:[190,150,110],tables:1,mul:[.5]},
    kiko:{lab:{t:'KIKO',H:.56,f:'sans'},no:[['262-264',-.42]],fr:[18,18,19],door:0,mul:[.33,.67],wall:[90,84,90],post:[[.06,.28,2.1,2.5,[226,226,224],'KIKO',.5,DARK,'sans'],[.72,.94,2.1,2.5,[226,226,224],'KIKO',.5,DARK,'sans'],[.07,.27,.45,1.95,[150,70,120],'SALE',.5,WHITE,'sans'],[.73,.93,.45,1.95,[70,130,160],'SALE',.5,WHITE,'sans']]},
    omega:{lab:{mk:52,H:.26,omega:1},no:[['260',-.38],['260',.38]],fr:[20,20,21],door:0,mul:[.36,.64],wall:[170,150,126],post:[[.05,.3,2.25,2.85,[236,234,230],'OMEGA',.4,[190,30,40],'serif'],[.7,.95,2.25,2.85,[236,234,230],'OMEGA',.4,[190,30,40],'serif'],[.06,.29,.4,2.0,[214,206,200]],[.71,.94,.4,2.0,[190,36,48]]]},
    pink:{fr:[120,112,100],wall:[180,170,160],post:[[.03,.97,.35,2.5,[232,166,176],'Sale',.5,[120,40,60],'serif']]},
    stories:{lab:{t:'& Other Stories',H:.46,f:'script'},fr:[26,26,27],door:-.25,wall:[196,188,176],mul:[.5]},
    laderach:{lab:{t:'Läderach',H:.46,f:'serif'},hd:{y:3.1,c:[60,58,54],t:'Läderach',f:'serif',ink:[206,196,170],H:.6,e:20},fr:[30,28,26],door:-.36,wall:[150,110,70],tables:1,goods:[[90,54,34],[196,160,110]]},
    nwd:{lab:{t:'NatWest',H:.5,f:'hum',col:[74,38,110]},fr:[46,44,42],door:0,wall:[170,164,160]},
    natwest:{lab:{t:'NatWest',H:.5,f:'hum',col:[74,38,110]},fr:[46,44,42],mul:[.25,.75],wall:[170,164,160]},
    ms:{lab:{t:'Microsoft',H:.62,f:'hum',col:[60,56,52]},fr:[58,46,38],door:-.05,mul:[.32,.68],wall:[196,190,180],tables:1,win4:[-.05,3.25],goods:[[60,120,190],[230,226,220]]},
    msR:{fr:[58,46,38],wall:[150,158,166],tables:1,goods:[[60,120,190],[230,226,220]]},
    msO:{lab:{t:'Microsoft',H:.62,f:'hum',col:[60,56,52]},fr:[58,46,38],wall:[196,190,180],tables:1,win4:[0,3.2]},ms2:{fr:[58,46,38],wall:[150,158,166],tables:1},
    ms3:{fr:[58,46,38],wall:[196,190,180],tables:1,win4:[0,3.35]},msD:{lab:{t:'Microsoft',H:.62,f:'hum',col:[60,56,52]},fr:[58,46,38],door:0,wall:[196,190,180],tables:1,win4:[0,3.35]},
    on:{lab:{t:'Onitsuka Tiger',H:.56,f:'pub'},fr:[36,35,34],mul:[.34,.66],wall:[206,200,190],tables:1,post:[[.02,.33,.4,4.1,[240,196,30],null,.9,DARK,'pub',78],[.35,.64,.4,4.1,[206,196,176]]]},
    onDoor:{lab:{t:'Onitsuka Tiger',H:.56,f:'pub'},fr:[36,35,34],door:.02,mul:[.36,.64],wall:[210,204,194],tables:1,goods:[[200,214,90],[240,236,226]]},
    onArt:{lab:{t:'Onitsuka Tiger',H:.56,f:'pub'},fr:[36,35,34],post:[[.0,1,.4,4.3,[212,210,212],'Izumi Kato',.5,DARK,'sans'],[.12,.24,1.7,3.9,[226,56,140]],[.3,.42,1.7,3.9,[214,40,90]],[.56,.68,1.7,3.9,[232,200,206]],[.76,.88,1.7,3.9,[226,214,220]]]},
    onEnd:{fr:[36,35,34],post:[[0,1,.4,4.3,[212,210,212],'Tiger',.4,DARK,'pub']]},
    hmIn:{lab:{t:'H&M',H:.62,f:'script',col:[46,40,36]},open:1,wall:[120,116,112],floor:[110,106,100],lit:90},hmRed:{lab:{t:'H&M',H:.62,f:'script',col:[46,40,36]},open:1,wall:[90,86,84],floor:[110,106,100],lit:90,mid:['H&M',.95,3.75,[255,40,56],'script']},
    hmW:{lab:{t:'H&M',H:.62,f:'script',col:[46,40,36]},fr:[62,52,44],wall:[214,210,202],stall:.4,goods:[[214,186,60],[56,54,58],[220,214,200],[36,50,80]]},
    hmSale:{lab:{t:'H&M',H:.62,f:'script',col:[46,40,36]},no:[['263',.42]],fr:[62,52,44],wall:[120,124,126],stall:.4,goods:[[90,92,94]],post:[[.2,.8,1.6,3.2,null,'Sale',1.7,[206,14,92],'sans']]},
    hmDoor:{lab:{t:'H&M',H:.62,f:'script',col:[46,40,36]},no:[['265',.4]],fr:[84,50,38],door:0,wall:[110,90,76],hd:{y:3.2,c:[34,26,24],t:'H&M',f:'script',ink:[255,40,56],H:1,e:10}},
    scrib:{lab:{t:'scribbler',H:.56,f:'round'},no:[['269',.4]],fr:[52,44,36],door:0,wall:[190,196,120],hd:{y:3.3,c:[70,70,62],e:10},tables:1,goods:[[206,70,80],[170,190,40],[240,236,226]]},
    nike:{fr:[16,16,17],hd:{y:3.3,c:[20,20,21],mk:282,w:.3,h:.5,ink:[250,250,250],e:20},wall:[70,70,74],mul:[.5],goods:[[240,90,40],[230,230,230],[30,30,32],[120,200,60]]},
    nikeO:{fr:[16,16,17],hd:{y:3.3,c:[20,20,21],mk:282,w:.3,h:.5,ink:[250,250,250],e:20},wall:[60,70,66],post:[[.05,.95,.4,3.1,[24,60,50],'JUST DO IT.',.6,WHITE,'heavy']]},
    nikeD:{lab:{t:'NIKETOWN LONDON',H:.44,f:'heavy'},fr:[16,16,17],door:0,hd:{y:3.3,c:[20,20,21],mk:282,w:.4,h:.6,ink:[250,250,250],e:20},wall:[70,70,74]},
    nikeS:{lab:{t:'NIKETOWN LONDON',H:.44,f:'heavy'},fr:[16,16,17],door:0,mul:[.28,.72],hd:{y:3.2,c:[20,20,21],mk:282,w:.5,h:.72,ink:[250,250,250],e:20},wall:[70,70,74]}};
  // ---- a street front. S: its table, x measured from the arris; fl: the arris is at its right-hand end
  function street(F,S,fl,k0,k1,fcol,o={}){const Lg=F.L,xo=PX*(fl?k1:k0),X=x=>fl?Lg-(x-xo):x-xo,xe=Lg+xo,col=x=>S.dark?(S.dark(x)?DARK:WHITE):fcol,Pp=(S.P||[]),pil=Pp.flat().filter(v=>v!=null);
    // zones: pavilions stand out, plain walls lie back
    const Z=[],add=(t,a,z,D)=>{if(z-a>.02)Z.push({t,a,z,D})};let c=0;for(const[p,q]of Pp){if(p==null){add('plain',c,q-.72,.03);add('pav',q-.72,Math.min(xe,q+.72),PX);c=Math.min(xe,q+.72);continue}const a=p<1?0:p-.72,z=q==null?p+.72:q+.72;
      let u=c;for(const[n0,n1]of S.N||[])if(n0>=c-1&&n1<=a+1){add('plain',u,n0,.03);add('mid',Math.max(u,n0),Math.min(n1,a),.15);u=Math.min(n1,a)}add('plain',u,a,.03);add('pav',a,Math.min(xe,z),PX);c=Math.min(xe,z)}
    {let u=c;for(const[n0,n1]of S.N||[])if(n0>=c-1&&n1<xe){const a=Math.max(c,n0);if(a>u+.02)add('plain',u,a,.03);add('mid',a,n1,.15);u=n1}add('plain',u,xe,.03)}
    const zs=Z.map(q=>{const a=X(q.a),z=X(q.z);return{...q,a:Math.min(a,z),z:Math.max(a,z)}}).sort((p,q)=>p.a-q.a);zs[0].a=0;zs[0].m0=k0;zs.at(-1).z=Lg;zs.at(-1).m1=k1;upper(F,0,Lg,zs);
    const inZ=x=>Z.find(q=>x>=q.a-.01&&x<=q.z+.01)||Z[0];
    // openings of every storey
    const PV=Pp.filter(([p,q])=>p!=null&&q!=null).map(([p,q])=>({c:(p+q)/2,k:(q-p)/5.93})),R=[[],[],[]],A=new Map(zs.map(q=>[q,[]])),W=S.W.map(([x,w,h])=>({x:X(x),w,h,D:inZ(x).D,f:col(x),X:x}));
    for(const w of W){R[0].push(op(w.x,2*w.w,...Y.w1));R[1].push(op(w.x,2*w.w,...Y.w2));R[2].push(op(w.x,2*w.w,...Y.w3))}
    for(const v of PV)for(const[e,w]of[[-1.86,.33],[0,.61],[1.86,.33]]){const x=X(v.c+e*v.k);R[0].push(op(x,2*w,...Y.w1));R[1].push(op(x,2*w,...Y.w2));R[2].push(op(x,2*w,...Y.w3))}
    const AW=[...W.map(w=>({...w,w:w.w>.5?.6:w.w})),...PV.flatMap(v=>[[-1.86,.33],[0,.6],[1.86,.33]].map(([e,w])=>({x:X(v.c+e*v.k),w,D:PX,f:col(v.c)})))];
    st();at(F,Lg/2,'hero');const cut=[0,...zs.slice(1).map(q=>q.a),Lg];
    for(let i=0;i<zs.length;i++){const q=zs[i];at(F,(q.a+q.z)/2,'hero');st();bake(true,()=>{const t=q.t==='mid'?.12:0;wall(F,q.a,q.z,Y.led,36.6,R[0],t);wall(F,q.a,q.z,36.6,40.3,R[1],t);wall(F,q.a,q.z,40.3,Y.ent,R[2],t);if(t)for(const s of[q.a,q.z])B.q(F,[s,Y.led,0],[s,Y.led,t],[s,Y.ent,t],[s,Y.ent,0],[s===q.a?-1:1,0,0],'s')});
      const ops=AW.filter(w=>w.x>q.a&&w.x<q.z).map(w=>op(w.x,2*w.w,...Y.at));attic(F,i?q.a:q.a-k0*(q.D-.25),i<zs.length-1?q.z:q.z+k1*(q.D-.25),q.D-.25,ops)}
    for(const w of AW)win(F,w.x,w.w,...Y.at,{f:w.f,d:w.D-.25,t:1.2,dep:.22});
    // plain windows, storey over storey
    for(const w of W){const t=w.D===.15?.12:0,{x,f,h}=w,F0=F,b=w.w;win(F,x,b,...Y.w1,{f,d:t});win(F,x,b,...Y.w2,{f,d:t});win(F,x,b,...Y.w3,{f,d:t,t:.5});const G=t?F:F;surround(G,x,b,...Y.w1,t,.15,.04);surround(G,x,b,...Y.w2,t,.17,.05);
      if(h==='tri'||h==='seg'){hood(F,x,b+.02,h,40.05);st1();at(F,x,'hero');bake(true,()=>mld(F,x-1.06,x+1.06,[[0,36.98],[.45,37.02],[.6,37.1],[.72,37.2],[.76,37.36],[0,37.38]],{m0:0,m1:0}));for(const e of[-1,1])console_(F,x+e*.82,.12,35.78,36.99,.6);balcony(F,x,1.0,37.38,0,.68)}
      else{if(h==='cor')hood(F,x,b+.1,'cor',40.0);else{guttae(F,x,40.42,t);raised(F,x-b-.1,x+b+.1,40.42,40.5,t,.05)}st1();at(F,x,'hero');mld(F,x-b-.28,x+b+.28,[[t,37.1],[t+.06,37.13],[t+.1,37.22],[t+.18,37.27],[t+.18,37.36],[0,37.39]],{m0:0,m1:0});raised(F,x-b-.1,x+b+.1,36.4,36.92,t);guttae(F,x,36.72,t+.04)}
      // third floor: string and little brackets under the sill, raised blocks between
      fine(F,x,()=>{st1();for(const e of[-1,1])box(F,x+e*(b+.06)-.07,x+e*(b+.06)+.07,40.72,40.95,t,t+.1,'flrb')})}
    for(const q of zs){if(q.t==='pav')continue;const t=q.t==='mid'?.12:0;st1();at(F,(q.a+q.z)/2,'hero');const tri=W.filter(w=>(w.h==='tri'||w.h==='seg')&&w.x>q.a&&w.x<q.z).sort((a,b)=>a.x-b.x);let u=q.a;for(const w of[...tri,{x:q.z+1.25}]){if(w.x-1.2>u+.1)mld(F,u,w.x-1.2,[[t,40.94],[t+.07,40.97],[t+.11,41.05],[t+.14,41.15],[t,41.19]],{m0:0,m1:0});u=w.x+1.2}
      const w3=W.filter(w=>w.x>q.a&&w.x<q.z).sort((a,b)=>a.x-b.x);for(let i=0;i<w3.length-1;i++){const a=w3[i].x+w3[i].w+.22,z=w3[i+1].x-w3[i+1].w-.22;if(z-a>.35)raised(F,a,z,41.32,42.78,t,.05)}
      // attic piers between windows, a cap to each; parapet solid but for a run of balusters before each window
      const A=q.D-.25;for(let i=0;i<=w3.length;i++){const a=i?w3[i-1].x+w3[i-1].w+.12:q.a+.02,z=i<w3.length?w3[i].x-w3[i].w-.12:q.z-.02;if(z-a<.3)continue;st1();at(F,(a+z)/2,'hero');box(F,a,z,45.05,46.8,A,A+.08,'flr');fine(F,(a+z)/2,()=>{st1();mld(F,a-.02,z+.02,[[A+.08,46.62],[A+.14,46.68],[A+.16,46.78],[A,46.82]],{m0:0,m1:0})})}
      let s=q.a-(q===zs[0]?k0*A:0);const sol=(a,z)=>{if(z-a<.05)return;st();at(F,(a+z)/2,'hero');bake(true,()=>box(F,a,z,Y.bal+.1,Y.top-.14,A-.28,A,'flr'));if(z-a>1)raised(F,a+.25,z-.25,Y.bal+.25,Y.top-.28,A,.04)};for(const w of w3){const b=Math.min(.82,w.w+.25);sol(s,w.x-b);st1();at(F,w.x,'hi');rods(F,w.x-b,w.x+b,Y.bal+.12,Y.top-.16,A-.14,.32,.088);at(F,w.x,'hero');s=w.x+b}sol(s,q.z+(q===zs.at(-1)?k1*A:0))}
    // pilasters and pavilions
    for(const p of pil){pilaster(F,X(p));lion(F,X(p),PX-.25)}
    for(const q of zs)if(q.t==='pav'){const A=PX-.25,v=PV.find(v=>X(v.c)>q.a&&X(v.c)<q.z),a=q.a-(q===zs[0]?k0*A:0),z=q.z+(q===zs.at(-1)?k1*A:0);st();at(F,(q.a+q.z)/2,'hero');bake(true,()=>{for(const[u,w]of v?[[a,X(v.c)-.66],[X(v.c)+.66,z]]:[[a,z]])box(F,u,w,Y.bal+.1,Y.top-.14,A-.28,A,'flr')});for(const p of pil)if(X(p)>q.a&&X(p)<q.z){st1();box(F,X(p)-.5,X(p)+.5,Y.bal,Y.top+.06,A-.05,A+.1,'flrt');raised(F,X(p)-.32,X(p)+.32,Y.bal+.22,Y.top-.22,A+.1,.04)}}
    for(const v of PV){const c=X(v.c),f=col(v.c),n=1.86*v.k;for(const e of[-n,0,n]){const w=e?.33:.61;win(F,c+e,w,...Y.w1,{f,dep:.28});win(F,c+e,w,...Y.w2,{f,dep:.28});win(F,c+e,w,...Y.w3,{f,dep:.28,t:.5});surround(F,c+e,w,...Y.w1,0,.15,.05);if(e)surround(F,c+e,w,...Y.w2,0,.15,.05)}
      hood(F,c,.66,'seg',40.02,1);balcony(F,c,1.02,Y.led+.02,PX,PX+.32);raised(F,c-1.12,c+1.12,Y.pan[0],Y.pan[1],0,.07);wreath(F,c,36.66,.33,.08);for(const e of[-1,1])husks(F,c+e*.95,36.95,.6,.1,.07,3);
      sill(F,c-1.2,c+1.2,37.4,.26);for(const e of[-n,n]){sill(F,c+e-.66,c+e+.66,37.36,.17);sill(F,c+e-.62,c+e+.62,41.17,.15,.2);raised(F,c+e-.42,c+e+.42,36.38,36.9);raised(F,c+e-.42,c+e+.42,40.2,40.75);fine(F,c+e,()=>{for(const g of[-1,1]){const m=c+e*.58;if(Math.sign(e)!==g)continue;st1();box(F,m-.17,m+.17,41.2,43.2,0,.06,'flr');sunk(F,m-.1,m+.1,41.4,42.9,.06,.03,.02);box(F,m-.2,m+.2,42.96,43.24,0,.1,'flrb')}})}
      aedicule(F,c,f)}
    // dormers
    const DK=o.dorm||[];for(const[x,k]of DK)dormer(F,X(x),k,col(x));
    fascia(F,Lg,S.Z.map(([a,z,k])=>{const u=X(a),v=X(z);return[Math.min(u,v),Math.max(u,v),k]}).sort((a,b)=>a[0]-b[0]),k0,k1,o.caps?o.caps.map(([x,b])=>[X(x),b]):[...pil.map(p=>[X(p),1])],[],fcol);return{X}}
  const dorms=S=>{const W=S.W.filter(w=>w[1]>.3),D=[];for(const w of W){const nr=S.P?.some(([p,q])=>p!=null&&q!=null&&Math.abs((p+q)/2-w[0])<3.2);if(nr)continue;if(w[1]<.4&&W.length>3)continue;D.push([w[0],w[2]==='seg'?'wide':w[2]==='tri'||w[2]==='cor'?'round':'flat'])}return D};
  // ---- roof: slated slope all along, lead rolls on hips, leafy knobs, a guard rail
  const finial=(p,s=1)=>{s*=.8;pl([84,87,86]);B.sel(p[0],p[1],'hero');const z=p[2];B.lathe(p[0],p[1],[[.13,z-.1],[.24,z+.06],[.14,z+.2],[.2,z+.36],[.31,z+.58],[.25,z+.72],[.0,z+.78]].filter((_,i)=>!low||i%2===0).map(q=>[q[0]*s,z+(q[1]-z)*s]),low?5:6);if(!low){B.sel(p[0],p[1],'hi');for(let i=0;i<5;i++){const t=i*PI*2/5,c=cos(t)*s,n=sin(t)*s;tube([p[0]+c*.2,p[1]+n*.2,z+.42*s],[p[0]+c*.36,p[1]+n*.36,z+.86*s],.085*s,3)}}};
  const roll=(p,q)=>{pl(LEADL);B.sel(p[0],p[1],'hero');tube(p,q,.11,low?3:6)};
  function roof(P,hips,rails){const a=shift(P,-SB),b=shift(P,-ST),c=shift(P,-5.2);B.sel(P[3][0],P[3][1],'hero');set(MAT.LEAD,[128,128,124]);slope(shift(P,.02),a,Y.bal-.01,Y.bal,{closed:false,sel:'hero'});bake(true,()=>{set(MAT.SLATE,SLATE);slope(a,b,...Y.slope,{closed:false,sel:'hero'});set(MAT.LEAD,[124,126,126]);slope(b,c,Y.slope[1]+.05,Y.slope[1]+.06,{closed:false,sel:'hero'});slope(c,c.map((p,i)=>p),Y.slope[1]+.06,Y.slope[1]+.07,{closed:false,sel:'hero'})});
    for(let i=0;i<b.length-1;i++)roll([...b[i],Y.slope[1]+.03],[...b[i+1],Y.slope[1]+.03]);for(const[i,f]of hips){roll([...a[i],Y.slope[0]],[...b[i],Y.slope[1]]);finial([...b[i],Y.slope[1]+.02],1.15)}
    if(!low){const r=shift(P,-ST-.35);for(let i=0;i<r.length-1;i++){const p=r[i],q=r[i+1],l=hyp(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(l/3));pl([96,98,98]);B.sel(p[0],p[1],'hi');for(const h of[.5,.95])for(let k=0,m=Math.ceil(l/20);k<m;k++)tube([p[0]+(q[0]-p[0])*k/m,p[1]+(q[1]-p[1])*k/m,Y.slope[1]+h],[p[0]+(q[0]-p[0])*(k+1)/m,p[1]+(q[1]-p[1])*(k+1)/m,Y.slope[1]+h],.022,3);for(let k=0;k<n;k++)tube([p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n,Y.slope[1]],[p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n,Y.slope[1]+.97],.022,3)}}}
  // the bare flank where a front stops: wall, parapet end and the end of the roof
  function flank(P,end){const n=P.length,a=end?P[n-1]:P[0],b=end?P[n-2]:P[1],l=hyp(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l*(end?-1:1),(b[1]-a[1])/l*(end?-1:1)],N=[t[1],-t[0]],Z=(d)=>[a[0]+N[0]*d,a[1]+N[1]*d],F=end?fr(Z(PX),Z(-5)):fr(Z(-5),Z(PX)),S=d=>end?PX-d:5+d,g=GH(...Z(.6))-.4;at(F,1,'hero');st(SHADE);bake(true,()=>{B.panel(F,Math.min(S(0),S(-5)),Math.max(S(0),S(-5)),g,Y.bal+.02,0);B.panel(F,Math.min(S(PX),S(0)),Math.max(S(PX),S(0)),g,Y.led,0);B.panel(F,Math.min(S(.05),S(-.25)),Math.max(S(.05),S(-.25)),Y.bal,Y.top,0);set(MAT.SLATE,SLATE);slab(F,[[S(-SB),Y.slope[0]-.05],[S(-ST),Y.slope[1]],[S(-5),Y.slope[1]],[S(-5),Y.slope[0]-.05]],-.01,0,{edge:false})})}
  // ================= the four
  const H0=26.4,H1=49,PLT={...ctx,D:{...ctx.D,pl:[]}};nameplates(PLT,()=>null);
  for(const k of['SE','SW','NW','NE']){const q=Q[k],{H,O,P,i0,i1}=layout(q),n=P.length,f=k==='SW'||k==='NE'?DARK:WHITE,mk=pts=>{const F=new Frame(pts);F.R=B.rect(F.L,H1-H0,.75);F.R.y0=H0;F.R.pts=F.p;return F},kt=i=>i<=0||i>=n-1?0:turn(P[i-1],P[i],P[i+1]);
    const FA=mk(P.slice(i0,i1+1)),Fl=mk([P[i0-1],P[i0]]),Fr=mk([P[i1],P[i1+1]]),Fl2=i0>1?mk([P[i0-2],P[i0-1]]):null,Fr2=i1<n-2?mk([P[i1+1],P[i1+2]]):null;
    arcFront(FA,ARC[k],f,kt(i0),kt(i1));
    const caps={SEr:[[.55,1],[6.48,1],[15.65,0],[23.8,0],[27.83,1],[33.84,1],[37.75,0],[46.6,0],[56.5,1],[62.75,1]],SWl:[[.75,1],[6.95,1],[15.4,0],[21.55,0],[29.3,1],[35.25,1]],NWr:[[.62,1],[6.49,1],[14.4,0],[19.7,0],[27.92,1],[33.9,1]],NEl:[[.62,1],[6.5,1],[14.4,0],[19.7,0],[27.9,1],[33.9,1]],SWr:[[.62,1],[6.55,1],[13.72,0]]};
    for(const[F,s,fl,a,b]of[[Fl,k+'l',1,i0-1,i0],[Fr,k+'r',0,i1,i1+1]])street(F,ST_[s],fl,kt(a),kt(b),f,{caps:caps[s],dorm:dorms(ST_[s])});
    if(Fl2)street(Fl2,ST_[k==='NW'?'NWw':'SWe'],1,0,kt(i0-1),f,{dorm:k==='NW'?[[3.55,'round'],[9.6,'round'],[15.5,'flat']]:[]});if(Fr2)street(Fr2,ST_[k+'e'],0,kt(i1+1),0,f,{dorm:[]});
    const hips=[[i0],[i1]];if(i0>1)hips.push([i0-1]);if(i1<n-2)hips.push([i1+1]);{/* the facets of the hollow next to each arris are left out of the roof line: drawn in 2.4 m and more they would cross the hip */const m={},RP=[];P.forEach((p,i)=>{if(i>i0&&i<i1&&Math.min(hyp(p[0]-P[i0][0],p[1]-P[i0][1]),hyp(p[0]-P[i1][0],p[1]-P[i1][1]))<3.2)return;m[i]=RP.length;RP.push(p)});roof(RP,hips.map(([i])=>[m[i]]))}flank(P,0);flank(P,1);
    // hips and knobs where a pavilion roof ends against the long slope
    for(const[F,s,fl]of[[Fl,k+'l',1],[Fr,k+'r',0]])for(const[p,r]of ST_[s].P)for(const x of[p!=null&&p>1?p-.55:null,r!=null?r+.6:null])if(x!=null&&x<F.L-.8){const u=fl?F.L-x:x;roll(P3(F,u,Y.slope[0],-SB+.04),P3(F,u,Y.slope[1],-ST+.04));finial(P3(F,u,Y.slope[1]+.02,-ST))}
    // hoist frame over the middle of the two southern fronts
    if(k[0]==='S'&&!low){const c=FA.L/2;pl([66,68,68]);at(FA,c,'hi');for(const e of[-.55,.55]){const t=P3(FA,c+e,55,-3.4);tube(P3(FA,c+e*1.15,53,-3.0),t,.05);tube(P3(FA,c+e*1.15,53,-4.8),t,.05);tube(P3(FA,c+e*4,53,-3.4),t,.03,3)}tube(P3(FA,c-.55,55,-3.4),P3(FA,c+.55,55,-3.4),.06)}
    // enamel plates on the pilasters by each arris
    if(!low){const np=(F,s,y,t)=>{const a=F.at(s-1.2,0),b=F.at(s+1.2,0),G=fr([a[0],a[1]],[b[0],b[1]]);at(F,s,'hi');PLT.nameplate(G,1.2,y,PX+.03,t,'W1',false)};const ox=k==='SE'||k==='NE',lS=(k==='SE'||k==='NW')?'Oxford Street':'Regent Street',rS=lS==='Oxford Street'?'Regent Street':'Oxford Street';np(FA,FA.S[1]-.02,33.72,'Oxford Circus');np(Fl,Fl.L-.62,33.75,lS);np(Fr,.62,33.75,rS);B.flag=0}
    // paving carried up to the new line, and the wall one cannot walk through
    {const o=shift(P,1.2),i=shift(P,-.4);set(MAT.YORK,[150,146,138]);for(let j=0;j<n-1;j++){const q4=[o[j],o[j+1],i[j+1],i[j]],m=Math.ceil(hyp(o[j+1][0]-o[j][0],o[j+1][1]-o[j][1])/5);B.sel(o[j][0],o[j][1],'base');for(let t=0;t<m;t++){const L2=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],C=[L2(o[j],o[j+1],t/m),L2(o[j],o[j+1],(t+1)/m),L2(i[j],i[j+1],(t+1)/m),L2(i[j],i[j+1],t/m)];B.poly(C,[],(x,y)=>GH(x,y)-.012,1,ctx.triF)}}}
    const w=shift(P,PX+.1);for(let j=0;j<n-1;j++)post(w[j],w[j+1])}
}
