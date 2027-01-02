// Ministry of Defence, Main Building (Vincent Harris, designed 1913-15, built 1939-59), Horse Guards Avenue.
// Four tall blocks across the site joined by three lower ranges, all standing on one two-storey podium; loggias in the attic of the
// north and south fronts, copper roofs, and Earth and Water reclining either side of the north door.
// Map axes throughout; heights above sea level. W(s,d), E(s,d): a place on the west or east front, s from the north end, d outward.
import{MAT,Frame}from'./builder.js?v=bfe8897f';
import{glass}from'./facade.js?v=bfe8897f';
import{kit}from'./lm_mch_kit.js?v=bfe8897f';
const KEY='mod',PI=Math.PI;
const IDS=new Set([28541,30385,30386,30392,30393,30394,30395,30398,30399,30400,30401,30402,30403,30404,30426,30427,30428,30429,30430,30431,30432,30433,30434,30435,30436,30437,30438,30439]);
const STN=[207,201,187],STD=[176,170,155],COP=[160,184,167],RFC=[126,158,139],COD=[104,142,126],LEA=[150,152,148],FRM=[150,152,148],GRN=[92,92,90],IRN=[28,31,32],BRZ=Object.assign([62,66,58],{mt:.8}),INN=[150,146,136];
// levels: foot, string, podium cornice, podium top, block string, capping, loggia head, cornice
const GF=5.9,ST1=10.25,PC=12.62,PT=14.1,BS=30.15,BP=33.9,AT=33.5,LA=33.9,EN=40.3,EV=42.27,RG=44.3,FL=31.95;
const ROW=[[14.14,16.33],[17.59,19.79],[21.03,23.13],[24.36,26.41],[27.64,29.64]],TOPW=[31,32.66],GW=[6,9.13],FW=[10.42,12.36];
const W0=[-196.44,-562.52],W1=[-192.65,-723.44],E0=[-107.41,-567.54],E1=[-129.9,-727];
const dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l,l]};
const wd=dir(W0,W1),ed=dir(E0,E1);
const W=(s,d=0)=>[W0[0]+wd[0]*s+wd[1]*d,W0[1]+wd[1]*s-wd[0]*d];
const E=(s,d=0)=>[E0[0]+ed[0]*s-ed[1]*d,E0[1]+ed[1]*s+ed[0]*d];
const LW=wd[2],LE=ed[2];
const BW=[[0,16.5],[47.9,64.45],[95.8,112.45],[144,LW]],BE=[[0,16.7],[48.35,64.75],[96.1,112.6],[144.2,LE]];
const CW=[8.35,56.15,104.1,152.55],CE=[8.35,56.55,104.35,152.6];
const dB=0,dS=-.75,dL=-1.95,dA=-2.95,dP=-.95,TE=.62,TN=.95,TS=1.45,VN=-.65,VS=-1.25;
// inner lines of the four blocks, west to east: north faces and south faces
const NF=[[[-188.31,-563.58],[-170.87,-563.44],[-151.79,-564.11],[-130.37,-565.85],[-116.12,-567.72]],
 [[-187.16,-611.41],[-182.52,-611.35],[-169.07,-611.22],[-154.93,-611.82],[-140.05,-613.11],[-127.31,-614.57],[-122.86,-615.14]],
 [[-186,-659.28],[-170.37,-659.28],[-157.86,-659.74],[-144.83,-660.85],[-133.49,-662.1],[-129.76,-662.56]],
 [[-184.78,-707.39],[-170.55,-707.34],[-160.45,-707.72],[-149.89,-708.5],[-140.37,-709.65],[-136.55,-710.13]]];
const SF=[[[-188.05,-577.63],[-180.51,-577.61],[-167.31,-577.77],[-152.93,-578.23],[-137.54,-579.57],[-125.5,-580.87],[-118.14,-581.8]],
 [[-186.79,-625.65],[-179.54,-625.6],[-168.7,-625.69],[-155.86,-626.15],[-143.35,-627.18],[-132.24,-628.43],[-125.02,-629.35]],
 [[-185.57,-673.62],[-178.74,-673.62],[-169.53,-673.66],[-158.69,-674.08],[-147.11,-674.91],[-138.46,-675.98],[-131.74,-676.9]],
 [[-184.24,-721.77],[-172.9,-721.73],[-161.31,-721.98],[-149.41,-722.94],[-138.71,-724.11]]];
// places on the returns at the four outer corners: u along the front from the corner, v outward
const ax=(o,t)=>{const[x,y]=dir(o,t);return(u,v,g=1)=>[o[0]+x*u+y*v*g,o[1]+y*u-x*v*g]};
const QSW=ax(W1,[-184.26,-723.2]),QSE=(u,v)=>ax(E1,[-138.87,-725.67])(u,v,-1),QNE=ax(E0,[-115.89,-566.27]),QNW=(u,v)=>ax([-196.44,-562.03],[-188.36,-561.95])(u,v,-1);
const PN=[[-188.36,-561.95],[-174.63,-561.94],[-160.4,-561.79],[-143.72,-562.77],[-130.32,-564.15],[-115.89,-566.27]];
const PS=[[-184.26,-723.2],[-170.03,-723.36],[-161.6,-723.75],[-153.18,-724.38],[-138.87,-725.67]];
const WR=8,ER=8.3,ES=6.4; // pavilion depth behind the podium face
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const SITE=[W0,W1,[-170.1,-723.4],[-170.1,-727.9],[-153.3,-728.6],[-153.2,-724.4],E1,E0,[-143.4,-562.8],[-143.4,-558.1],[-160.4,-557.4],[-160.4,-561.8]];
export function plan(ctx){const{D}=ctx,K=kit(ctx,[0,0],0);for(const b of D.b)if(IDS.has(b.i)||IDS.has(b.o))b.hero=KEY;K.sweep(D,(x,y)=>inP(SITE,x,y))}
let K,B,low;
const FIG=1,LOOK=[[.29,.265,.22,.10],[.16,.145,.12,.35],1,.7];
const st=(k=1)=>K.mt(MAT.ASHLAR,STN,k),pl=(k=1)=>K.mt(MAT.PLAIN,STN,k),cu=(k=1)=>K.mt(MAT.PLAIN,COP,k),cr=(k=1)=>K.mt(MAT.LEAD,RFC,k);
const turn=(a,b,q)=>{const x0=b[0]-a[0],y0=b[1]-a[1],x1=q[0]-b[0],y1=q[1]-b[1];return Math.tan(Math.atan2(x0*y1-y0*x1,x0*x1+y0*y1)/2)};
// closed outline made of sides [points,key]; mitred where sides meet
function sides(S,hb,ht,res=.8){const n=S.length,P=S.map((s,i)=>[...s[0],S[(i+1)%n][0][0]]);return P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],F=new Frame(p,turn(a[a.length-2],p[0],p[1]),turn(p[p.length-2],p[p.length-1],b[1]));F.key=S[i][1];F.k=S[i][2];if(hb!=null)K.rect(F,hb,ht,res);return F})}
// short returns take the baked shade of the wall beside them
const px=(R,s)=>R&&{...R,x:R.x+Math.round(Math.min(1,Math.max(0,s/R.L))*(R.w-1)),w:1};
const share=A=>{A.forEach((F,i)=>{if(F.R)return;const n=A.length,a=A[(i+n-1)%n],b=A[(i+1)%n],q=a.R&&(!b.R||a.L>b.L)?[a,a.L-.9]:b.R?[b,.9]:0;if(q)F.R1=px(q[0].R,q[1])});A.forEach(F=>{F.R||=F.R1||null});return A};
const open=(pts,hb,ht,res)=>{const F=new Frame(pts);if(hb!=null)K.rect(F,hb,ht,res);return F};
// where a point falls along a frame
const sOf=(F,x,y)=>{let b=0,m=1e9;for(let i=0;i<F.p.length-1;i++){const p=F.p[i],n=F.n[i],t=Math.max(0,Math.min(F.S[i+1]-F.S[i],(x-p[0])*n[0]+(y-p[1])*n[1])),q=Math.hypot(p[0]+n[0]*t-x,p[1]+n[1]*t-y);if(q<m){m=q;b=F.S[i]+t}}return b};
const H=(c,w,y0,y1)=>({a:c-w/2,z:c+w/2,y0,y1});
const even=(L,p,n)=>{const k=n||Math.max(1,Math.floor((L-1.6)/p));return[...Array(k)].map((_,i)=>L/2+(i-(k-1)/2)*p)};
// ---------------------------------------------------------------- windows: steel casements with small panes, deep in the wall
function win(F,c,w,y0,y1,d=0,o={}){const D=o.dep??.34,sd=((c*37+y0*11)|0)&255,a=c-w/2,z=c+w/2;st(.94);K.rev(F,{a,z,y0,y1},d,D,low?0:1);glass(B,F,a,z,y0,y1,d-D,low?1:4,sd,FRM);
  if(low)return;const p=F.at(c,0);K.mt(MAT.PLAIN,FRM);const nx=o.nx||4,ny=o.ny||Math.max(3,Math.round((y1-y0)/.42)),e=d-D+.03,q=(u,v,s,t)=>B.q(F,[u,s,e],[v,s,e],[v,t,e],[u,t,e],[0,0,1]);for(let i=1;i<nx;i++){const s=a+w*i/nx;q(s-.017,s+.017,y0,y1)}for(let i=1;i<ny;i++){const s=y0+(y1-y0)*i/ny;q(a,z,s-.017,s+.017)}
  if(o.sill!==0){pl();B.mould(F,a-.06,z+.06,[[d,y0-.16],[d+.06,y0-.14],[d+.06,y0],[d,y0]],{m0:0,m1:0})}B.sel(p[0],p[1],'hero')}
// moulding with its top edge lit and its foot undercut
const corn=(F,a,z,h,x,r,d=0,o={})=>{pl();K.bake(o.bk!==0,()=>B.mould(F,a,z,(low?[[0,-r],[x*.35,-r*.55],[x,-r*.42],[x,0],[-(o.in??.0),0]]:[[0,-r],[x*.14,-r*.96],[x*.16,-r*.78],[x*.38,-r*.6],[x*.42,-r*.5],[x*.9,-r*.46],[x*.9,-r*.2],[x,-r*.12],[x,0],[-(o.in??.0),0]]).map(q=>[d+q[0],h+q[1]]),o.e||{}))};
function dent(F,a,z,h,d,x=.16,p=.44){if(low)return;pl(.97);const n=Math.max(1,Math.round((z-a)/p));for(let i=0;i<n;i++){const c=a+(i+.5)*(z-a)/n;const P=F.at(c,0);if(!i||i%20===0)B.sel(P[0],P[1],'hi');B.box(F,c-p*.27,c+p*.27,h,h+.17,d,d+x,'flr')}const P=F.at(a,0);B.sel(P[0],P[1],'hero')}
// ground-floor window with a blocked surround under a bracketed hood
function hood(F,c,w,d=0){const y1=GW[1],t=10.3;pl();
  B.mould(F,c-w/2-.62,c+w/2+.62,low?[[d,t-.36],[d+.42,t-.22],[d+.46,t],[d,t+.02]]:[[d,t-.38],[d+.1,t-.34],[d+.14,t-.26],[d+.38,t-.22],[d+.4,t-.06],[d+.46,t],[d,t+.05]],{m0:0,m1:0});
  if(low){B.box(F,c-w/2-.42,c-w/2,GF,y1,d,d+.12,'flr');B.box(F,c+w/2,c+w/2+.42,GF,y1,d,d+.12,'flr');B.box(F,c-w/2-.42,c+w/2+.42,y1,t-.36,d,d+.12,'flr');return}
  for(let i=0;i<6;i++){const y=GF+(y1-GF)*i/6,h=(y1-GF)/6,x=i%2?.3:.5,k=i%2?.1:.17;for(const e of[-1,1])B.box(F,e<0?c-w/2-x:c+w/2,e<0?c-w/2:c+w/2+x,y+.02,y+h-.02,d,d+k,'flrtb')}
  const v=[[-.5,-.3],[-.3,-.13],[-.13,.13],[.13,.3],[.3,.5]];v.forEach(([a,z],i)=>{const s=w+.5,x=i===2?.24:i%2?.13:.19;B.box(F,c+a*s+.012,c+z*s-.012,y1-(i===2?.06:0),t-.38,d,d+x,'flrb')});
  for(const e of[-1,1])B.box(F,c+e*(w/2+.42)-.11,c+e*(w/2+.42)+.11,t-.95,t-.3,d,d+.34,'flrb')}
// tall window in a moulded frame under a small pediment
function aed(F,c,w,y0,y1,d,o={}){const dep=.36;win(F,c,w,y0,y1,d,{dep,ny:6,sill:0});pl();const x=.2;for(const e of[-1,1])B.box(F,e<0?c-w/2-x:c+w/2,e<0?c-w/2:c+w/2+x,y0-.1,y1+x,d,d+.09,'flr');B.box(F,c-w/2,c+w/2,y1,y1+x,d,d+.09,'fb');const h=y1+.52,hw=w/2+.48,r=.62,t=.14,k=.3;
  B.mould(F,c-hw,c+hw,low?[[d,h-.2],[d+k,h-.08],[d+k,h],[d,h]]:[[d,h-.26],[d+.07,h-.2],[d+.1,h-.14],[d+k-.03,h-.11],[d+k,h],[d,h]],{m0:0,m1:0});const A=(s,y,q)=>B.fv(F,s,y,q,0,0,1,s,y,.8);B.tri(A(c-hw,h,d+.05),A(c+hw,h,d+.05),A(c,h+r,d+.05));
  for(const e of[-1,1]){const p=c+e*hw;B.q(F,[p,h,d+k],[c,h+r-t*.4,d+k],[c,h+r+t,d+k],[p,h+t,d+k],[0,0,1]);B.q(F,[p,h+t,d+k],[c,h+r+t,d+k],[c,h+r+t,d],[p,h+t,d],[e*.5,.86,0],'t');B.q(F,[p,h,d+k],[c,h+r-t*.4,d+k],[c,h+r-t*.4,d+.05],[p,h,d+.05],[-e*.5,-.86,0],'t',[.5,.5,.35,.35]);B.q(F,[p,h,d],[p,h,d+k],[p,h+t,d+k],[p,h+t,d],[e,0,0],'s')}}
// wall with windows of several rows at given places
function grid(F,cs,w,rows,h0,h1,d=0,o={}){st();const X=o.x||[];K.bake(true,()=>K.wall(F,o.a??0,o.z??F.L,h0,h1,d,[...cs.flatMap(c=>rows.map(r=>H(c,w,...r))),...X]));for(const c of cs)for(const r of rows)win(F,c,w,Math.max(r[0],h0),r[1],d,o)}
// ---------------------------------------------------------------- podium
function podium(){const n=.62,out=[[[W(n-.35)],'W'],[[W(LW-n)],'q'],[[QSW(1.9,-n)],'q'],[[QSW(1.9,0),...PS,QSE(1.9,0)].slice(0,-1),'S'],[[QSE(1.9,0)],'q'],[[QSE(1.9,-n)],'q'],[[E(LE-n)],'E'],[[E(n)],'q'],[[QNE(1.9,-n)],'q'],[[QNE(1.9,0),...PN.slice().reverse()],'N'],[[QNW(1.9,0)],'q'],[[QNW(1.9,-n)],'q']];
  const R=share(sides(out,3.4,PT));R.forEach(F=>{const p=F.at(F.L/2,0);B.sel(p[0],p[1],'hero');const cs=[],hd=[],door=[];
    if(F.key==='W'||F.key==='E'){const C=F.key==='W'?CW:CE,fl=s=>F.key==='W'?s-.27:LE-.62-s;for(let k=0;k<4;k++)for(const j of[-1,0,1]){const q=fl(C[k]+j*3.45);if(j===0&&(k===1||k===2))door.push(q);else cs.push(q);if(j)hd.push(q)}for(let k=0;k<3;k++){const c=F.key==='W'?[32.15,80.1,128.1][k]:[32.5,80.4,128.4][k];for(let j=-4;j<=4;j++){const q=fl(c+j*3.45);cs.push(q);if(j&1)hd.push(q)}}}
    else if(F.key!=='q'){const N=F.key==='N',ends=N?[-115.9,-188.3]:[-184.3,-138.8],a=sOf(F,ends[0],N?-566.3:-723.2),z=sOf(F,ends[1],N?-562.3:-725.7),n=N?19:11,m=(a+z)/2;for(let i=0;i<n;i++){const s=m+(i-(n-1)/2)*3.45,q=F.at(s,0);if(N?q[0]>-161.3&&q[0]<-142.6:q[0]>-171&&q[0]<-152.3)continue;cs.push(s);if(i&1)hd.push(s)}
      // blank pavilion ends carry one window a floor
      for(const[s0,s1]of[[0,a],[z,F.L]])cs.push((s0+s1)/2)}
    const all=[...cs,...door].sort((x,y)=>x-y);st();K.bake(true,()=>{K.wall(F,0,F.L,GF,PT,0,[...cs.map(c=>H(c,1.45,...GW)),...all.map(c=>H(c,1.4,...FW)),...door.map(c=>H(c,1.5,GF+.02,GW[1]))]);pl(.78);B.mould(F,0,F.L,[[.06,3.4],[.06,GF-.16],[.14,GF-.1],[.14,GF-.02],[0,GF]])});
    for(const c of cs)win(F,c,1.45,...GW,0,{dep:.5,ny:8,nx:4});for(const c of all)win(F,c,1.4,...FW,0,{dep:hd.includes(c)?.72:.46,ny:5});for(const c of hd)hood(F,c,1.45);
    for(const c of door){st(.9);K.rev(F,H(c,1.5,GF+.02,GW[1]),0,.3);K.mt(MAT.PLAIN,[150,152,150]);B.panel(F,c-.75,c+.75,GF,GW[1],-.3);if(!low){K.mt(MAT.PLAIN,[116,120,120]);for(const e of[-.02,.02])B.box(F,c+e*18-.02,c+e*18+.02,GF+.1,GW[1]-.1,-.3,-.27,'flr');B.box(F,c-.75,c+.75,8,8.06,-.3,-.26,'ftb')}}
    // string, cornice, blocking course
    pl();const gaps=hd.slice().sort((x,y)=>x-y),e=1.35;let s=0;for(const g of[...gaps,1e9]){const a=s,z=Math.min(F.L,g-e);if(z>a+.05)B.mould(F,a,z,[[0,ST1-.1],[.06,ST1-.07],[.06,ST1+.02],[0,ST1+.05]],{m0:a?0:undefined,m1:z<F.L?0:undefined});s=g+e}
    corn(F,0,F.L,PC+.34,.3,.42);corn(F,0,F.L,PT,.1,.2,0,{bk:0})});
  return R}
// ---------------------------------------------------------------- main walls
function upper(){const S=[],P=(p,k,n)=>S.push([Array.isArray(p[0])?p:[p],k,n]);
  for(let k=0;k<4;k++){const[a,z]=BW[k],fa=k?a+1.1:1.45,fz=k<3?z-1.1:LW-2.15;if(k){P(W(a,dS),'s');P(W(fa,dS),'r')}P(W(fa,dB),'B',k);P(W(fz,dB),'r');P(W(fz,dS),'s');if(k<3){P(W(z,dS),'r');P(W(z,dL),'L',k);P(W(BW[k+1][0],dL),'r')}}
  const sf=SF[3];P(W(LW+VS,dS),'s',1);P(QSW(1.95,VS),'q');P(QSW(1.95,-.55),'F');P([sf[0][0]-.05,-723.2+.55],'q',1);P(sf.slice(0,-1),'S');P(sf[4],'q',2);P(QSE(8.95,-.55),'F');P(QSE(1.95,-.55),'q');P(QSE(1.95,VS),'s',2);
  for(let k=3;k>=0;k--){const[a,z]=BE[k],fa=k?a+1.1:1.8,fz=k<3?z-1.1:LE-2.15;if(k<3)P(E(z,dS),'s');else P(E(LE+VS,dS),'s');P(E(fz,dS),'r');P(E(fz,dB),'B',k);P(E(fa,dB),'r');P(E(fa,dS),'s');if(k){P(E(a,dS),'r');P(E(a,dL),'L',k-1);P(E(BE[k-1][1],dL),'r')}}
  const nf=NF[0];P(E(-VN,dS),'s',1);P(QNE(1.95,VN),'q');P(QNE(1.95,-.05),'F');P(QNE(8.75,-.05),'q',1);P(nf.slice(1).reverse(),'N');P([QNW(8.1,0)[0],nf[0][1]],'q',2);P(QNW(8.1,-.05),'F');P(QNW(2,-.05),'q');P(QNW(2,VN),'s',2);P(W(-VN-.35,dS),'s');P(W(1.45,dS),'r');
  const R=share(sides(S,PT-.1,BP));R.forEach(F=>{const p=F.at(F.L/2,0);B.sel(p[0],p[1],'hero');const t=F.key==='L'?BS:F.key==='F'||F.key==='q'?FL:BP;let cs=[];
    if(F.key==='B'){const C=(p[0]<-150?CW:CE)[F.k],q=sOf(F,...(p[0]<-150?W(C):E(C)));cs=[-1,0,1].map(j=>q+j*3.45)}
    if(F.key==='L'){const w=p[0]<-150,c=(w?[32.15,80.1,128.1]:[32.5,80.4,128.4])[F.k],q=sOf(F,...(w?W(c):E(c)));cs=[...Array(9)].map((_,j)=>q+(j-4)*3.45)}
    if(F.key==='N')cs=[...Array(19)].map((_,i)=>sOf(F,-151.46,-564.14)+(i-9)*3.45);if(F.key==='S')cs=even(F.L,3.45,11);
    grid(F,cs,1.35,F.key==='L'?ROW:[...ROW,TOPW],PT-.1,t);
    // the band that runs round above the sixth floor
    if(F.key==='L')return;pl();B.mould(F,0,F.L,low?[[0,BS],[.14,BS+.1],[.14,BS+.6],[0,BS+.7]]:[[0,BS],[.07,BS+.05],[.09,BS+.16],[.16,BS+.24],[.16,BS+.56],[.05,BS+.7],[0,BS+.72]]);
    const G=F.key==='N'||F.key==='S'?1:0;if(G){cu(.8);B.mould(F,0,F.L,[[.16,BS+.56],[.17,BS+.57],[.05,BS+.71],[.02,BS+.71]])}
    // the returns of the end fronts stop at a ledge, with the parapet set back above it
    const cap=(a,z,d,e,green)=>K.bake(true,()=>{pl();B.mould(F,a,z,[[d,BP-1.12],[d+.06,BP-1.08],[d+.06,BP-1]],e);if(green)cu();else pl(.97);B.mould(F,a,z,[[d+.06,BP-1],[d+.09,BP-.98],[d+.09,BP-.16],[d+.14,BP-.12],[d+.14,BP],[d-.5,BP+.02]],e)});
    if(F.key==='F'||F.key==='q'){const a=F.key==='F'||!F.k?0:F.k===1?0:.6,z=F.key==='F'||!F.k?F.L:F.k===1?F.L-.6:F.L;corn(F,0,F.L,FL+.02,.2,.3,0,{in:F.key==='F'?.62:0});
      if(F.key==='F'){st();K.bake(true,()=>B.panel(F,0,F.L,FL,BP-1.1,-.6));cap(0,F.L,-.6,{m0:0,m1:0})}else if(F.k){const u=F.k===1?.6:0,v=F.k===1?F.L:F.L-.6;st();K.bake(true,()=>B.panel(F,u,v,FL,BP,0))}return}
    cap(0,F.L,0,F.key==='s'&&F.k?{[F.k===1?'m1':'m0']:0}:{},F.key==='B');
    if(F.key==='B'){/* */}});
  return[R,S]}
// attic storey and cornice of the three lower ranges
function links(){for(let k=0;k<3;k++)for(const w of[1,0]){const a=w?BW[k][1]:BE[k][1],z=w?BW[k+1][0]:BE[k+1][0],f=w?W:E,L=z-a,G=w?[f(a,dL),f(z,dL)]:[f(z,dL),f(a,dL)],A=w?[f(a,dA),f(z,dA)]:[f(z,dA),f(a,dA)],F=open(G,BS-.2,BS+.8),T=open(A,BS+.5,LA),c=w?[32.15,80.1,128.1][k]:[32.5,80.4,128.4][k],q=w?c-a:z-c;
  const p=F.at(L/2,0);B.sel(p[0],p[1],'hero');corn(F,0,L,BS+.72,.26,.74,0,{in:dL-dA});for(const[s,e]of[[0,1],[L,-1]]){st(.95);B.q(T,[s,BS+.5,0],[s,BS+.5,dL-dA],[s,BP,dL-dA],[s,BP,0],[e,0,0],'s')}const cs=[...Array(9)].map((_,j)=>q+(j-4)*3.45);grid(T,cs,1.2,[[31.1,32.35]],BS+.6,LA-.55,0,{sill:0,ny:3});
  pl();K.bake(true,()=>B.mould(T,0,L,low?[[0,LA-.9],[.3,LA-.7],[.34,LA],[-1,LA]]:[[0,LA-.95],[.1,LA-.9],[.14,LA-.72],[.26,LA-.66],[.28,LA-.4],[.18,LA-.36],[.18,LA-.06],[.24,LA],[-1,LA]]))}}
// ---------------------------------------------------------------- attic of a block
const mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function attic(k){const wn=BW[k][0]+(k?TE:TN-.35),ws=BW[k][1]-(k<3?TE:TS),en=BE[k][0]+(k?TE:TN),es=BE[k][1]-(k<3?TE:TS),er=k<3?ER:ES;
  // pavilion corners: front north, front south, back south, back north
  const PW=[W(wn,dP),W(ws,dP),W(ws,-WR-(k?0:.5)),W(wn,-WR-(k?0:.5))],PE=[E(es,dP),E(en,dP),E(en,-er),E(es,-er)];
  const cut=(L,f)=>L.map(f),off=(L,d)=>{const F=new Frame(L);return L.map((q,i)=>{const p=F.at(Math.min(F.S[i]+(i?-1e-7:1e-7),F.L-1e-7),0);const n=F.n[Math.min(i,F.n.length-1)];return[q[0]+n[2]*d,q[1]+n[3]*d]})};
  const logN=k===0,logS=k===3,bN=-(logN?.35:.75),bS=-(logS?.35:.75);
  // middle faces, run with the outside on the right
  const ext=L=>{const n=L.length,e=(a,b)=>{const d=dir(b,a);return[a[0]+d[0]*5,a[1]+d[1]*5]};return[e(L[0],L[1]),...L.slice(1,-1),e(L[n-1],L[n-2])]},fn=ext(off(NF[k].slice().reverse(),bN)),fs=ext(off(SF[k],bS));
  const tie=(L,a,b)=>{const q=L.slice(1,-1);return[a,...q,b]};
  const pj=(F,x)=>{const i=F.findIndex((p,j)=>j<F.length-1&&(p[0]-x)*(F[j+1][0]-x)<=0),p=F[Math.max(0,i)],q=F[Math.max(0,i)+1],t=(x-p[0])/(q[0]-p[0]);return mid(p,q,t)};
  const xw=PW[2][0],xw2=PW[3][0],xe1=PE[3][0],xe2=PE[2][0];
  const FS=tie(fs,pj(fs,xw),pj(fs,xe1)).filter((p,i,a)=>!i||i===a.length-1||(p[0]>xw+.5&&p[0]<xe1-.5)),FN=tie(fn,pj(fn,xe2),pj(fn,xw2)).filter((p,i,a)=>!i||i===a.length-1||(p[0]>xw2+.5&&p[0]<xe2-.5));
  const S=[[[PW[0]],'P'],[[PW[1]],'e'],[[PW[2]],'r'],[FS.slice(0,-1),logS?'G':'M'],[[FS[FS.length-1]],'r'],[[PE[3]],'e'],[[PE[0]],'P'],[[PE[1]],'e'],[[PE[2]],'r'],[FN.slice(0,-1),logN?'G':'M'],[[FN[FN.length-1]],'r'],[[PW[3]],'e']];
  const R=share(sides(S,AT,EV));const Q=R.map(F=>F.p[0]);
  R.forEach(F=>{const p=F.at(F.L/2,0);B.sel(p[0],p[1],'hero');const L=F.L;
    if(F.key==='P'){const w=p[0]<-150,C=(w?CW:CE)[k],c=sOf(F,...(w?W(C):E(C))),cs=[-1,0,1].map(j=>c+j*3.45),bl=k===3&&!w;st();K.bake(true,()=>K.wall(F,0,L,AT,EV-.9,0,[...cs.map(s=>H(s,1.3,34.3,37.05)),...cs.map(s=>H(s,1.1,38.55,40.22))]));for(const s of cs){aed(F,s,1.3,34.3,37.05,0);if(bl){st(.97);K.rev(F,H(s,1.1,38.55,40.22),0,.07);B.panel(F,s-.55,s+.55,38.55,40.22,-.07)}else win(F,s,1.1,38.55,40.22,0,{ny:4,nx:3})}}
    else if(F.key==='M'){const n=Math.floor((L-3)/3.45),cs=even(L,3.45,n);st();K.bake(true,()=>K.wall(F,0,L,AT,EV-.9,0,[...cs.map(s=>H(s,1.3,34.6,37.05)),...cs.map(s=>H(s,1.1,38.55,40.22))]));for(const s of cs){aed(F,s,1.3,34.6,37.05,0);win(F,s,1.1,38.55,40.22,0,{ny:4,nx:3})}}
    else if(F.key==='G'){const p0=3.45,D=2.3,cr_=.41,a0=logN?sOf(F,-151.46,-564.14):L/2,cs=[];
      // plain round columns over the window axes, lintel, shadowed wall behind
      for(let c=a0-p0*Math.floor((a0-1.9)/p0);c<L-1.9;c+=p0)cs.push(c);
      for(const c of cs){const q=F.at(c,-.62),q0=F.at(Math.max(0,c-.3),0),q1=F.at(Math.min(L,c+.3),0),d=dir(q0,q1),G={R:px(F.R,c),ax:q[0],ay:q[1],tx:d[0],ty:d[1],nx:d[1],ny:-d[0]};
        pl();K.bake(true,()=>B.lathe(q[0],q[1],low?[[cr_,AT],[cr_*.9,EN]]:[[cr_+.05,AT+.3],[cr_+.05,AT+.46],[cr_,AT+.5],[cr_,AT+2.6],[cr_*.9,EN-.22],[cr_*.9+.04,EN-.18],[cr_*.9+.04,EN]],low?8:16,{F:G,s:0}));
      }
      st();K.bake(true,()=>{B.panel(F,0,L,EN,EV-.9,0);const X=F.breaks(0,L);for(let i=0;i<X.length-1;i++)B.q(F,[X[i],EN,0],[X[i+1],EN,0],[X[i+1],EN,-D],[X[i],EN,-D],[0,-1,0],'t',[.6,.6,.35,.35])});const X=F.breaks(0,L);
      B.ao=.42;const ws=[cs[0]-p0/2,...cs.map(c=>c+p0/2)].filter(c=>c>1&&c<L-1);st(.92);K.bake(true,()=>K.wall(F,0,L,AT,EN,-D,[...ws.map(s=>H(s,1.35,34.6,36.9)),...ws.map(s=>H(s,1.35,37.9,39.9))]));for(const s of ws){win(F,s,1.35,34.6,36.9,-D,{dep:.25});win(F,s,1.35,37.9,39.9,-D,{dep:.25})}B.ao=1;
      // the pavilions' flanks inside the loggia
      st(.85);for(const[z,n]of[[.02,1],[L-.02,-1]])for(const g of[n,-n])B.q(F,...(g>0?[[z,AT,-D-.3],[z,AT,0],[z,EN+.05,0],[z,EN+.05,-D-.3]]:[[z,AT,0],[z,AT,-D-.3],[z,EN+.05,-D-.3],[z,EN+.05,0]]),[g,0,0],'t',[.75,1,1,.75]);
      pl(.8);for(let i=0;i<X.length-1;i++)B.q(F,[X[i],AT+.32,0],[X[i+1],AT+.32,0],[X[i+1],AT+.32,-D],[X[i],AT+.32,-D],[0,1,0],'t')}
    else{st();K.bake(true,()=>B.panel(F,K.e0(F,0,0),L,AT,EV-.9,0))}
    // frieze line and cornice
    pl();st();B.panel(F,0,L,EV-.95,EV-.6,0);pl();if(!low)B.mould(F,0,L,[[0,EV-1.12],[.05,EV-1.09],[.05,EV-1],[0,EV-.96]]);if(!low)B.mould(F,0,L,[[0,EV-.6],[.1,EV-.56],[.1,EV-.46],[.16,EV-.42]]);corn(F,0,L,EV,.42,.6,0,{in:.5})});
  // plinth course hidden behind the parapet, and the flat behind it
  return{PW,PE,Q,FS,FN,k}}
// roofs: one long ridge over the middle, a pediment-ended ridge over each pavilion
function roofs({PW,PE,FS,FN,k}){const t=.42;
  const tri=(a,b,c,f=1)=>{const u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>c[i]-a[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(x=>x/l);if(f==='u'&&n[2]<0)n=n.map(x=>-x);const L=Math.hypot(n[0],n[1]),T=L>.01?[-n[1]/L,n[0]/L]:[1,0],I=[a,b,c].map(p=>B.v(...p,...n,p[0]*T[0]+p[1]*T[1],L>.01?-(p[0]*n[0]+p[1]*n[1])/L:p[1],1/2048,1/2048,1));B.tri(...I);return n},quad=(a,b,c,d,f)=>{tri(a,b,c,f);tri(a,c,d,f)};
  for(const[q,w]of[[PW,1],[PE,0]]){ // q: front a, front b, back b, back a ; ridge along the front
    const c=mid(q[0],q[2],.5);B.sel(...c,'hero');const u=dir(q[0],q[1]),v=[u[1],-u[0]],D=w?WR+(k?0:.5)+dP:(k<3?ER:ES)+dP,Ln=u[2],at=(s,d,h)=>[q[0][0]+u[0]*s+v[0]*d,q[0][1]+u[1]*s+v[1]*d,h],o=t+.02,rc=RG;
    // at(s,d): s along the front, d outward (front face d=0, back -D)
    const a0=at(-o,o,EV+.02),a1=at(Ln+o,o,EV+.02),b0=at(-o,-D-o,EV+.02),b1=at(Ln+o,-D-o,EV+.02),r0=at(-o,-D/2,rc),r1=at(Ln+o,-D/2,rc);
    K.bake(true,()=>{cr();quad(a0,a1,r1,r0,'u');quad(b1,b0,r0,r1,'u')});
    if(!low){cr(.9);const m=Math.round(Ln/.62);for(let i=1;i<m;i++){const s=-o+(Ln+2*o)*i/m;for(const[e0,e1]of[[o,-D/2],[-D-o,-D/2]]){const A=at(s-.03,e0,EV+.03),C=at(s+.03,e0,EV+.03),x=at(s+.03,e1,rc),y=at(s-.03,e1,rc);for(const z of[A,C,x,y])z[2]+=.05;B.sel(...c,'hi');quad(A,C,x,y,'u');B.sel(...c,'hero')}}}
    // stone pediment at each end
    for(const e of[0,1]){const F=new Frame(e?[at(Ln,0).slice(0,2),at(Ln,-D).slice(0,2)]:[at(0,-D).slice(0,2),at(0,0).slice(0,2)]),L=F.L,h=EV,m=L/2,r=rc-EV,x=.52,th=.34;F.R=null;st(.97);const V=(s,y,d,f=.85)=>B.fv(F,s,y,d,0,0,1,s,y,f);K.bake(true,()=>B.tri(V(0,h,.02),V(L,h,.02),V(m,h+r,.02)));
      pl();for(const g of[-1,1]){const p0=m-g*(m+o),s=(y,d)=>[p0,h+y,d],T=(y,d)=>[m,h+r+y,d],ny=(m+o)/Math.hypot(m+o,r),ns=-g*r/Math.hypot(m+o,r);B.q(F,s(-.02,x),T(-.02,x),T(.12,x),s(.12,x),[0,0,1]);B.q(F,s(.12,x),T(.12,x),T(.12,-.1),s(.12,-.1),[ns,ny,0],'t');
        // stepped underside of the raking cornice
        if(low)B.q(F,s(-.02,x),T(-.02,x),T(-th,.04),s(-th,.04),[-ns*.5,-ny*.7,.5],'t',[.6,.6,.45,.45]);else{B.q(F,s(-.02,x),T(-.02,x),T(-.02,x-.16),s(-.02,x-.16),[-ns,-ny,0],'t',[.55,.55,.45,.45]);B.q(F,s(-.14,x-.16),T(-.14,x-.16),T(-.02,x-.16),s(-.02,x-.16),[0,0,1]);B.q(F,s(-.14,x-.16),T(-.14,x-.16),T(-.14,.16),s(-.14,.16),[-ns,-ny,0],'t',[.5,.5,.35,.35]);B.q(F,s(-th,.1),T(-th,.1),T(-.14,.16),s(-.14,.16),[0,-.2,.98]);B.q(F,s(-th,.1),T(-th,.1),T(-th,.02),s(-th,.02),[-ns,-ny,0],'t',[.5,.5,.35,.35])}}}
    // flag and staff on the ridge
    const f=w?at(Ln*.5,-5.7):at(Ln*.64,-6.1),h0=rc-.5,T=54.5;B.lathe(f[0],f[1],[[.24,h0-.5],[.24,h0+.5],[.1,h0+.65]],low?6:10);K.mt(MAT.PLAIN,[206,206,200]);B.lathe(f[0],f[1],low?[[.08,h0+.3],[.05,T]]:[[.085,h0+.4],[.075,h0+4],[.045,T],[.1,T+.05],[.1,T+.2],[0,T+.25]],low?5:7);
    flag(f[0],f[1],T-.15)}
  // long roof between the pavilions
  const n=7,s=new Frame(FS),nn=new Frame(FN.slice().reverse().map(p=>[p[0],p[1]]));const G=[...Array(n)].map((_,i)=>{const a=s.at(s.L*i/(n-1),0),b=nn.at(nn.L*i/(n-1),0),d=dir(b,a);return[[a[0]+d[0]*t,a[1]+d[1]*t,EV+.02],[(a[0]+b[0])/2,(a[1]+b[1])/2,RG+.1],[b[0]-d[0]*t,b[1]-d[1]*t,EV+.02]]});
  // ends run on into the pavilion roofs
  for(const[i,j]of[[0,1],[n-1,n-2]]){const g=G[i],h=G[j];for(const q of[0,1,2]){const x=3.6/Math.abs(g[q][0]-h[q][0]);if(q===1)g[q]=[g[q][0]+(g[q][0]-h[q][0])*x,g[q][1]+(g[q][1]-h[q][1])*x,g[q][2]]}}
  for(let i=0;i<n-1;i++){const a=G[i],b=G[i+1],c=a[1];B.sel(c[0],c[1],'hero');K.bake(true,()=>{cr();quad(a[0],b[0],b[1],a[1],'u');quad(a[2],b[2],b[1],a[1],'u')})}
  if(!low)for(let i=0;i<n-1;i++){cr(.9);B.sel(G[i][1][0],G[i][1][1],'hi');const m=14;for(let j=0;j<m;j++){const u=(j+.5)/m,w=u+.005,I=(x,y,t)=>[0,1,2].map(q=>x[q]+(y[q]-x[q])*t+(q===2?.05:0));for(const q of[0,2])quad(I(G[i][q],G[i+1][q],u),I(G[i][q],G[i+1][q],w),I(G[i][1],G[i+1][1],w),I(G[i][1],G[i+1][1],u),'u')}}}
// Union flag flying, bent by the wind
function flag(x,y,h){const n=low?4:9,L=2.9,T=1.45,dx=[.86,-.5],pt=t=>[x+dx[0]*t*L*.9+.16*Math.sin(t*6.5),y+dx[1]*t*L*.9+.26*Math.sin(t*6.5),h-.5*t*t];const q=(u0,u1,v0,v1,c,e)=>{K.mt(MAT.PLAIN,c);const a=pt(u0),b=pt(u1);for(const s of[1,-1]){const nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny)||1,N=[nx/l*s,ny/l*s],V=(p,v)=>B.v(p[0]+N[0]*e*2.6,p[1]+N[1]*e*2.6,p[2]-T*v,N[0],N[1],0,0,0,1/2048,1/2048,1);const I=[V(a,v0),V(b,v0),V(b,v1),V(a,v1)];B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}};
  const R=[176,26,44],B0=[28,40,98],Wh=[232,232,226];for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;q(a,b,0,1,B0,0);q(a,b,.34,.66,Wh,.05);q(a,b,.41,.59,R,.075);if(!low){const c=(a+b)/2;for(const s of[1,-1]){const d=c<.5?1:1,v=.5+s*(c-.5);q(a,b,Math.max(0,v-.12),Math.min(1,v+.12),Wh,.018);q(a,b,Math.max(0,v-.03),Math.min(1,v+.05),R,.034)}}}q(.42,.58,0,1,Wh,.05);q(.455,.545,0,1,R,.075)}
// flat roofs: podium ledge, ranges, and the glazed middle
function flats(P,U){const ring=R=>R.flatMap(F=>F.p.slice(0,-1).map(p=>[p[0],p[1]]));B.sel(-150,-645,'hero');K.mt(MAT.LEAD,LEA);B.poly(ring(P),[],PT-.02,1,ctx0.triF);
  const A=U.flatMap(F=>F.key==='L'?[F.at(0,dA-dL),F.at(F.L,dA-dL)]:F.key==='F'?[F.at(0,-.6),F.at(F.L,-.6)]:F.p.slice(0,-1)).map(p=>[p[0],p[1]]).filter((p,i,a)=>{const q=a[(i+1)%a.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>.02});K.mt(MAT.LEAD,LEA,.92);K.bake(true,()=>B.poly(A,[],BP-.02,1,ctx0.triF))}
let ctx0;
function core(){for(let k=0;k<3;k++){const a=new Frame(SF[k]),b=new Frame(NF[k+1]),ia=p=>p[0]>-181.5&&p[0]<(k?-133:-128),q=[...SF[k].filter(ia),...NF[k+1].filter(ia).reverse()].reverse(),c=q.reduce((s,p)=>[s[0]+p[0]/q.length,s[1]+p[1]/q.length],[0,0]),P=q.map(p=>[p[0],c[1]+(p[1]-c[1])*.96]);B.sel(...c,'hero');st(.9);P.forEach((p,i)=>{const F=new Frame([p,P[(i+1)%P.length]].reverse());F.R=null;K.bake(true,()=>B.panel(F,0,F.L,BP-.1,34.9,0))});K.mt(MAT.LEAD,LEA);K.bake(true,()=>B.poly(P,[],34.9,1,ctx0.triF));
  // long glazed lights
  for(const t of[.3,.7]){const x0=-176,x1=k?-138:-134,y=c[1]+(t-.5)*20,z=y-(x1-x0)*.05;const F=new Frame([[x0,y-1.6],[x1,z-1.6]]);F.R=null;st();B.box(F,0,F.L,34.9,35.35,-3.2,0,'flr');const G=new Frame([[x1,z+1.6],[x0,y+1.6]]);G.R=null;B.panel(G,0,G.L,34.9,35.35,0);K.mt(MAT.PLAIN,[120,132,138]);B.q(F,[0,35.35,0],[F.L,35.35,0],[F.L,36.2,-1.6],[0,36.2,-1.6],[0,.88,.47],'t');B.q(F,[0,35.35,-3.2],[F.L,35.35,-3.2],[F.L,36.2,-1.6],[0,36.2,-1.6],[0,.88,-.47],'t')}}}
// ---------------------------------------------------------------- porches
// N: between the two great pedestals of Horse Guards Avenue; S: the same, plainer, to Richmond Terrace
function porch(o){const{pts,ped,g,doors}=o,F=open(pts,g-.6,PT);const p=F.at(F.L/2,0);B.sel(p[0],p[1],'hero');const L=F.L,cs=doors.map(q=>q[0]*L);
  st();K.bake(true,()=>K.wall(F,0,L,g-.6,PT,0,doors.map((q,i)=>H(cs[i],q[1],g+.3,q[2]))));
  doors.forEach((q,i)=>{const c=cs[i],w=q[1],a=c-w/2,z=c+w/2,y0=g+.3,y1=q[2],D=.9;st(.92);K.rev(F,{a,z,y0,y1},0,D);K.mt(MAT.PLAIN,BRZ);B.panel(F,a,z,y0,y1,-D);const dh=Math.min(y1-.9,y0+3.6);glass(B,F,a+.16,z-.16,dh+.16,y1-.14,-D+.02,low?1:10,9,BRZ);if(!low){K.mt(MAT.PLAIN,BRZ,1.35);B.box(F,a,z,dh-.05,dh+.14,-D,-D+.14,'ftb');const n=w>2.5?4:2,k=w/n;for(let j=0;j<n;j++)for(let r=0;r<4;r++)B.box(F,a+k*j+.13,a+k*(j+1)-.13,y0+.2+r*(dh-y0-.3)/4,y0+(r+1)*(dh-y0-.3)/4+.1,-D,-D+.05,'flrtb')}
    pl();const x=w>2.5?.42:.24,h=.1;for(const e of[-1,1])B.box(F,e<0?a-x:z,e<0?a:z+x,g,y1+x,0,h,'flr');B.box(F,a,z,y1,y1+x,0,h,'fb');if(w>2.5)corn(F,a-x-.25,z+x+.25,y1+x+.5,.5,.5,0,{e:{m0:0,m1:0}})});
  corn(F,0,L,PC+.34,.3,.42);corn(F,0,L,PT,.1,.2);K.mt(MAT.LEAD,LEA);const q=pts.map(p=>[p[0],p[1]]),b=o.back;B.poly([...q,...b],[],PT-.01,1,ctx0.triF);
  // steps
  K.mt(MAT.GRANITE,GRN,1.5);for(let i=0;i<2;i++)B.box(F,.05,L-.05,g-.5,g+.15*(i+1),-.9,.75-.36*i,'flrt')
  // pedestals: the podium's own cornice and blocking run round them, and on the north a lesser block lifts the figure
  for(const r of ped){const tier=(p,h0,h1)=>share(sides(p.map(q=>[[q],'q']),h0,h1)).map(f=>{const m=f.at(f.L/2,0);B.sel(m[0],m[1],'hero');st();K.bake(true,()=>B.panel(f,0,f.L,h0,h1,0));return f});
    for(const f of tier(r.p,g-.6,PT)){pl(.78);B.mould(f,0,f.L,[[.06,g-.6],[.06,GF-.16],[.14,GF-.1],[.14,GF-.02],[0,GF]]);corn(f,0,f.L,PC+.34,.3,.42);corn(f,0,f.L,PT,.1,.2)}
    pl();B.poly(r.p,[],PT-.005,1,ctx0.triF);K.walls(r.p);
    if(r.fig){const yn=Math.max(...r.p.map(a=>a[1])),q=K.inset(r.p,.34).map(a=>a[1]<yn-2?[a[0],a[1]+.62]:a),h=16.02;for(const f of tier(q,PT-.1,h)){pl();B.mould(f,0,f.L,[[.1,PT-.05],[.1,PT+.16],[.02,PT+.24],[0,PT+.24]]);corn(f,0,f.L,h,.12,.2)}pl();B.poly(q,[],h-.005,1,ctx0.triF);
      const c=[0,1].map(i=>r.p.reduce((a,p)=>a+p[i],0)/r.p.length);if(FIG)ctx0.statues.push({k:'mod_'+r.fig,fig:1,x:c[0],y:c[1]+.36,h:h+.2,hd:180,s:3.9,look:LOOK})}}}
// the iron fence kept by the map stands off the walls; here only what touches the building
export function build(ctx){ctx0=ctx;B=ctx.B;low=!!B.low;K=kit(ctx,[0,0],0);const f0=B.flag;
  const P=podium(),[U]=upper();links();flats(P,U);core();for(let k=0;k<4;k++)roofs(attic(k));
  porch({g:4.8,pts:[[-146.52,-560.04],[-157.96,-559.49]],back:[[-157.96,-562.3],[-146.52,-562.9]],doors:[[.5,3.3,10.9],[.165,1.5,8.9],[.835,1.5,8.9]],ped:[{p:[[-160.35,-562.2],[-157.96,-562.2],[-157.96,-557.45],[-160.35,-557.55]].reverse().reverse(),fig:'earth'},{p:[[-146.5,-563],[-143.45,-563],[-143.45,-558.3],[-146.5,-558.05]],fig:'water'}]});
  porch({g:4.6,pts:[[-166.96,-726.34],[-161.71,-726.6],[-156.45,-726.87]],back:[[-156.4,-724],[-167,-723.4]],doors:[[.5,2.6,10.4],[.16,1.4,8.8],[.84,1.4,8.8]],ped:[{p:[[-170.13,-727.78],[-167,-727.85],[-167,-723.3],[-170.05,-723.2]],},{p:[[-156.53,-728.39],[-153.38,-728.52],[-153.18,-724.2],[-156.35,-724]],}]});
  const C=[W0,W1,E1,E0];for(let i=0;i<4;i++)ctx.colliders.push(['w',...C[i],...C[(i+1)%4]]);ctx.colliders.push(['w',-146.52,-560.04,-157.96,-559.49],['w',-166.96,-726.34,-156.45,-726.87]);
  B.flag=f0;B.ao=1}
