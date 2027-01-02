// Victoria Embankment: the quay at the height the laser survey gives it, the granite river wall with its dolphin lamps, and Cleopatra's Needle.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{lump}from'./orders.js?v=9e65f2b7';
const O=[156,-151],T=[.62524,.78043],N=[.78043,-.62524]; // u runs downstream along the quay, d towards the river
const Q=4.55,P0=-9.5,P1=24.2,PD=6.4,NU=7.7,ND=-3.2,LOWF=3.75;
const W=(u,d)=>[O[0]+T[0]*u+N[0]*d,O[1]+T[1]*u+N[1]*d],inv=(x,y)=>{const a=x-O[0],b=y-O[1];return[a*T[0]+b*T[1],a*N[0]+b*N[1]]};
const UP=[[-276.4,53.3],[-267,51],[-255,48],[-229.5,47.8],[-208,42.7],[-191.4,31.7],[-168.5,28],[-147.2,22.6],[-131.6,15.5],[-117,12.3],[-95.2,7.5],[-74.1,3.1],[-57,.6],[-38.5,-1.7],[-26.7,-2.9],[P0,-3.4]];
const DN=[[P1,-3.8],[36,-4.5],[49.4,-4],[66.5,-2.3],[86,.3],[106.8,3.8],[124.7,7.8],[147.3,13.3],[169.7,23],[193,31.4],[205.5,36.1],[219.3,48],[244,54],[274,67.3],[298,73.9],[335,95.3],[346.6,101.9],[389.3,129.7]];
const ALL=[...UP,...DN],wall=u=>{for(let i=1;i<ALL.length;i++)if(u<=ALL[i][0]){const a=ALL[i-1],b=ALL[i],k=(u-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*k}return 1e9};
const inPlat=(u,d)=>u>P0+.2&&u<P1-.2&&d>-3.6&&d<PD+.1,ss=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
export function embankGround(x,y,h){if(x<-22||y<-405||x>500||y>75)return h;const[u,d]=inv(x,y);if(u<-277||u>389.3)return h;const r=d-wall(u);if(r<-38)return h;if(u>P0-.3&&u<P1+.3&&d>-3&&d<PD+.3)return 3.2;const k=ss((r+38)/12)*(1-ss((x-470)/30));return h+(Math.max(h,Q)-h)*k}
// steps down to the lower landing round the foot of the Needle
const FL=(u,d)=>{const e=Math.abs(u-NU)<4.6?1:0;if(e)return Q;const k=Math.max(0,Math.min(5,Math.floor((d+1.4)/.34)+1));return Q-.16*k};
export function embankDeck(x,y){const[u,d]=inv(x,y);return inPlat(u,d)?FL(u,d):null}
export function embankOpen(x,y){const[u,d]=inv(x,y);if(u<-150||u>200)return undefined;if(inPlat(u,d))return d<PD-.7&&u>P0+.7&&u<P1-.7;const w=wall(u),r=d-w;return r>-.55?(r<12?false:undefined):r>-24?true:undefined}
// keeps trees on the pavement, clear of the wall and of the Needle
export function quayTree(o){const[u,d]=inv(o[0],o[1]);if(u<-270||u>330)return true;const r=d-wall(u);if(r<-3.6||r>60)return true;if(r>2||(u>P0-4&&u<P1+4&&d>-9)||Math.abs(u-NU)<5)return false;const p=W(u,wall(u)-5.2);o[0]=p[0];o[1]=p[1];return true}
export const needle=[W(NU,ND),W(NU-10.2,ND),W(NU+10.2,ND)];
const GRAN=[172,166,156],PINK=[176,150,134],BRZ=Object.assign([58,62,54],{mt:.8}),IRON=[34,40,38];
const set=(B,m,c)=>{B.m=m;B.c=c};
// a swept tube through points [x,y,h] with a radius for each
import{SIGN}from'./signs.js?v=9e65f2b7';import{SW,SH}from'./brands.js?v=9e65f2b7';
function tube(B,P,R,seg){const rows=[];for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const l=Math.hypot(...t)||1;t=t.map(v=>v/l);let e=Math.abs(t[2])>.95?[1,0,0]:[0,0,1];let s=[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]];const m=Math.hypot(...s);s=s.map(v=>v/m);const q=[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],row=[];
    for(let j=0;j<=seg;j++){const A=j/seg*6.2832,c=Math.cos(A),n=Math.sin(A),[ra,rb]=Array.isArray(R[i])?R[i]:[R[i],R[i]],v=[0,1,2].map(k=>s[k]*c+q[k]*n);row.push(B.v(P[i][0]+s[0]*c*ra+q[0]*n*rb,P[i][1]+s[1]*c*ra+q[1]*n*rb,P[i][2]+s[2]*c*ra+q[2]*n*rb,...v,j*.1,i*.1,1/2048,1/2048,.75+.25*Math.max(-.5,v[2])))}rows.push(row)}
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<seg;j++){B.tri(rows[i][j],rows[i][j+1],rows[i+1][j+1]);B.tri(rows[i][j],rows[i+1][j+1],rows[i+1][j])}}
function dolphinLamp(ctx,x,y,h,hd,lit){const{B}=ctx,n=B.low?8:14,L=p=>p.map(q=>[q[0],q[1]+h]);set(B,MAT.PLAIN,IRON);
  B.lathe(x,y,L([[.42,0],[.42,.07],[.34,.11],[.3,.2],[.2,.26],[.13,.4],[.1,1.0],[.085,1.9],[.12,1.98],[.09,2.05],[.07,2.2],[.1,2.3],[.17,2.36],[.19,2.44],[.12,2.48]]),n);
  // two sturgeon head down round the shaft, tails curling to the top
  const m=B.low?9:18;for(const e of[0,Math.PI]){const P=[],R=[];for(let i=0;i<=m;i++){const t=i/m,a=hd+e+t*4.3,r=.33*(1-t)*(1-t*.2)+.13+.05*Math.sin(t*9),z=.2+Math.pow(t,1.15)*1.75-.05*Math.sin(t*6.28);P.push([x+Math.cos(a)*r,y+Math.sin(a)*r,h+z]);const w=t<.12?.07+t*.75:.16-.125*Math.pow((t-.12)/.88,.8);R.push([w,w*1.12])}
    P.unshift([P[0][0]+(P[0][0]-x)*.3,P[0][1]+(P[0][1]-y)*.3,h+.17]);R.unshift([.025,.03]);tube(B,P,R,B.low?6:10);
    const q=P[m+1],a=hd+e+4.3;for(const f of[-1,1]){const c=Math.cos(a+f*.9),s=Math.sin(a+f*.9);for(const g of[1,-1]){const v=(X,Y,Z)=>B.v(X,Y,Z,-s*g,c*g,0,0,0,1/2048,1/2048,.9),i=v(q[0],q[1],q[2]-.02),j=v(q[0]+c*.24,q[1]+s*.24,q[2]+.18),k=v(q[0]+c*.1,q[1]+s*.1,q[2]+.12);B.tri(i,j,k)}}
    if(!B.low)for(let i=4;i<m-3;i+=2){const p=P[i],w=R[i][0],c=(p[0]-x),s=(p[1]-y),l=Math.hypot(c,s);tube(B,[[p[0]+c/l*w*.8,p[1]+s/l*w*.8,p[2]-.02],[p[0]+c/l*(w+.05),p[1]+s/l*(w+.05),p[2]+.04]],[.03,.004],4)}}
  set(B,MAT.PLAIN,[255,244,218]);B.flag=6;B.emis=lit?165:120;B.lathe(x,y,L([[.12,2.47],[.23,2.56],[.29,2.7],[.29,2.84],[.23,2.97],[.13,3.05]]),n);B.flag=0;B.emis=0;
  set(B,MAT.PLAIN,IRON);B.lathe(x,y,L([[.15,3.03],[.16,3.07],[.13,3.1],[.15,3.18],[.1,3.24],[.04,3.28],[.05,3.33],[0,3.38]]),8);if(!B.low)for(let k=0;k<8;k++){const a=k*Math.PI/4;tube(B,[[x+Math.cos(a)*.14,y+Math.sin(a)*.14,h+3.08],[x+Math.cos(a)*.17,y+Math.sin(a)*.17,h+3.2]],[.018,.006],4)}
  if(lit)ctx.glow?.push([x,y,h+2.6,.8])}
function lionRing(B,F,s,h,x){ // bronze mooring head with its ring, on the river face
  set(B,MAT.PLAIN,BRZ);lump(B,F,s,h,.34,.36,.10,x);lump(B,F,s,h+.02,.24,.27,.22,x);lump(B,F,s,h-.1,.13,.11,.32,x);for(const e of[-1,1]){lump(B,F,s+e*.1,h+.08,.06,.04,.27,x);lump(B,F,s+e*.2,h+.22,.07,.07,.2,x);for(let k=0;k<5;k++){const a=-1.2+k*.6;lump(B,F,s+e*Math.cos(a)*.3,h+Math.sin(a)*.32,.09,.13,.15,x,e*(a))}}
  const P=[];for(let i=0;i<=12;i++){const a=i/12*6.2832,p=F.at(s+Math.sin(a)*.2,x+.3+(1-Math.cos(a))*.02);P.push([p[0],p[1],h-.36+Math.cos(a)*.22])}tube(B,P,P.map(()=>.03),5)}
// ---- the carving: real signs by Gardiner number, ':' stacks, '*' sits side by side, <> is a royal ring. The two kings' titles and stock
// phrases of dedication, Thutmose III down the middle of each face and Ramesses II either side. In their spirit, not a transcript.
const T3='G5 E1:D44 N5:U7 M23*X1:L2*X1 V30:N16:N16 <N5:Y5:L1> G39:N5 <G26,F31*S29> D4:N35:I9 G17 Y5:N35:W24 I9:N35 M17*X1:I9 N5 G9*N27 X8*S34 I10*X1:N17',T4='G5 E1:D44 G17 R8*R8 N16:N16 M23*X1:L2*X1 <N5:Y5:L1> D4:N35:I9 M17*G43 V28*S42 O10 N5:U7 G39:N5 <G26,F31*S29> X8*S34 W19:N5 I10*X1:N17',
  R2='G5 E1:D44 N5:U7 M23*X1:L2*X1 V30:N16:N16 <N5,F12*C10,U21:N35> G39:N5 <N5*F31,S29*M23,M17*U7> X8*S34 W19:N5 I10*X1:N17';
function carve(B,ctx,side,R,DIR,at,low){const f=B.flag;B.flag=2;B.m=MAT.PLAIN;
  const put=(k,g,s,h,w,H,flip,v)=>{const S=g==='cart'?null:SIGN[g],e=ctx.glyph(S?'@'+g:g,S?Math.min(148,Math.ceil(S[0]/S[1]*60)+4):160);if(!e)return;const u0=(e.x+1.5)/SW,u1=(e.x+e.w-1.5)/SW,v1=(e.y+1.5)/SH,v0=(e.y+62.5)/SH;let q=v?[[u1,v0],[u1,v1],[u0,v1],[u0,v0]]:[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];if(flip&&!v)q=[q[1],q[0],q[3],q[2]];
    for(const[o,z,c]of low?[[0,.008,[104,82,70]]]:[[.013,.005,[214,190,170]],[0,.011,[98,77,66]]]){B.c=c;const i=[[-w/2,0],[w/2,0],[w/2,H],[-w/2,H]].map(([a,b],j)=>{const y=h+b-o,t=side(k,s+a+o*.5,R(y)+z,y),W=at(t);return B.v(W[0],W[1],W[2],...at.n(DIR[k]),.02,q[j][0],q[j][1],1/2048,1/2048,1)});B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])}};
  // one square group of signs, top at h, w wide; returns how deep it went
  const group=(k,g,s,h,w,flip,dry)=>{const rows=g.split(':').map(r=>{const c=r.split('*');if(flip)c.reverse();const z=c.map(n=>{const S=SIGN[n];return[n,S[2]*S[0]/S[1],S[2]]}),W=z.reduce((a,x)=>a+x[1],0)+.1*(z.length-1),q=Math.min(1,1/W);return{z,W:W*q,q,H:Math.max(...z.map(x=>x[2]))*q}}),T=rows.reduce((a,r)=>a+r.H,0)+.12*(rows.length-1),K=w*Math.min(1,1.2/T);let y=h;for(const r of rows){let x=s-r.W*K/2;for(const[n,a,b]of r.z){const ww=a*r.q*K,hh=b*r.q*K;if(!dry)put(k,n,x+ww/2,y-r.H*K/2-hh/2,ww,hh,flip);x+=ww+.1*r.q*K}y-=(r.H+.12)*K}return h-y-.12*K};
  for(let k=0;k<4;k++)for(let col=-1;col<=1;col++){const t=(col?R2:k%2?T4:T3).split(' '),sc=h=>R(h)/R(4.6),wd=col?.40:.47;let h=R.top-(col?.75:.45),i=0;while(h>7.35){const g=t[i++%t.length],q=sc(h),s=col*.735*q,w=wd*q*.86;
      if(g[0]==='<'){const p=g.slice(1,-1).split(','),H=p.reduce((a,x)=>a+group(k,x,s,h,w*.8,0,1)+.05*q,0)+.26*q;if(h-H<7.1)break;put(k,'cart',s,h-H,w*1.22,H,0,1);let y=h-.12*q;for(const x of p)y-=group(k,x,s,y,w*.8,col>0)+.05*q;h-=H+.07}else h-=group(k,g,s,h,w,col>0)+.075}}
  B.flag=f}
export function embank(ctx){const{B,GH,triF}=ctx,low=B.low;B.flag=0;B.emis=0;B.bake=true;
  const pts=[...UP,[P0,PD],[P1,PD],...DN].map(p=>W(...p)),F=new Frame(pts);F.R=null;B.ao=1;
  const pr=[[1.0,-1],[.85,1.2],[.68,2.6],[.55,3.45],[.55,3.6],[.68,3.68],[.74,3.82],[.68,3.96],[.5,4.04],[.42,4.12],[.42,5.12],[.52,5.17],[.56,5.26],[.5,5.36],[.3,5.42],[.02,5.42],[-.18,5.36],[-.24,5.26],[-.2,5.17],[-.1,5.12],[-.1,Q-1]];
  const lamps=[];for(let s=0;s<F.L-.1;){const e=Math.min(F.L,s+24),m=F.at((s+e)/2,0);B.sel(m[0],m[1],'hero');set(B,MAT.GRANITE,GRAN);B.mould(F,s,e,pr,{m0:1e-9,m1:1e-9});s=e}
  // masonry joints, pedestals, lions, lamps
  const SK=[UP.length-1,UP.length,UP.length+1,UP.length+2].map(i=>F.S[i]);const spots=SK.slice();for(let s=SK[0]-19;s>4;s-=19)spots.push(s);for(let s=SK[3]+19;s<F.L-4;s+=19)spots.push(s);
  B.bake=false;for(const s of spots){const p=F.at(s,.16),far=Math.hypot(p[0]-O[0],p[1]-O[1])>210,cn=SK.includes(s);B.sel(p[0],p[1],'hero');set(B,MAT.GRANITE,GRAN);const S=cn?new Frame([W(...inv(p[0],p[1]).map((v,i)=>v-(i?0:.9))),W(...inv(p[0],p[1]).map((v,i)=>v+(i?0:.9)))]):F,c=cn?.9:s,dx=cn?-.16:0;S.R=null;const box=(w,a,b,d0,d1)=>{B.box(S,c-w,c+w,a,b,d0+dx,d1+dx,'flrtb');B.q(S,[c-w,a,d0+dx],[c+w,a,d0+dx],[c+w,b,d0+dx],[c-w,b,d0+dx],[0,0,-1])};
    box(.82,1,4.05,-.3,1.02);box(.7,4.05,5.5,-.5,.84);box(.8,5.5,5.62,-.6,.94);box(.86,5.62,5.76,-.66,1.0);box(.62,5.76,5.92,-.42,.76);B.box(S,c-.9,c+.9,4.05,4.2,-.2,1.06+dx,'flrt');
    if(!low&&!far&&!cn)lionRing(B,F,s,3.0,1.02);dolphinLamp(ctx,p[0],p[1],5.92,s*.7,!far);ctx.colliders.push([p[0],p[1],.9])}
  if(!low){set(B,MAT.PLAIN,[96,92,86]);for(const[h,d]of[[1.9,.77],[2.6,.685]])for(let s=0;s<F.L-.1;s+=30){const e=Math.min(F.L,s+30),m=F.at((s+e)/2,0);B.sel(m[0],m[1],'hero');const b=F.breaks(s,e);for(let i=0;i<b.length-1;i++)B.q(F,[b[i],h,d+.006],[b[i+1],h,d+.006],[b[i+1],h+.02,d+.003],[b[i],h+.02,d+.003],[0,0,1])}}
  // ---- the landing: flags at quay level by the Needle, a lower floor either side
  const c=W(NU,0);B.sel(c[0],c[1],'hero');B.bake=true;set(B,MAT.GRANITE,[164,158,148]);const fl=(u0,u1,d0,d1,h)=>B.poly([W(u0,d0),W(u0,d1),W(u1,d1),W(u1,d0)],[],h,1,triF);
  fl(P0-6,P1+6,-14,-3.9,Q+.015);fl(P0,P1,-3.9,-1.4,Q+.015);fl(NU-4.6,NU+4.6,-1.4,PD,Q+.015);
  const X=new Frame([W(P0,0),W(P1,0)]);X.R=null;for(const[a,b]of[[P0,NU-4.6],[NU+4.6,P1]]){const o=v=>v-P0;for(let k=0;k<5;k++){const d=-1.4+k*.34,h=Q-.16*k;B.panel(X,o(a),o(b),h-.16,h+.015,d);if(k<4)fl(a,b,d,d+.34,h-.145)}fl(a,b,-.04,PD,Q-.785);const e=a>NU?a:b,z=a>NU?1:-1;const S=new Frame(z>0?[W(e,PD),W(e,-1.4)]:[W(e,-1.4),W(e,PD)]);S.R=null;B.panel(S,0,S.L,Q-.8,Q+.015,0)}
  // ---- Cleopatra's Needle
  const quad=(p,n,ao)=>{const i=p.map((q,j)=>{const w=W(NU+q[0],ND+q[1]);return B.v(w[0],w[1],Q+q[2],T[0]*n[0]+N[0]*n[1],T[1]*n[0]+N[1]*n[1],n[2],Math.abs(n[0])>.5?q[1]:q[0],q[2],1/2048,1/2048,ao?ao[j]:1)});B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])};
  const DIR=[[1,0],[0,1],[-1,0],[0,-1]],side=(k,s,r,h)=>{const[a,b]=DIR[k];return[a*r-b*s,b*r+a*s,h]};
  const ring=(r0,h0,r1,h1,ao)=>{const l=Math.hypot(h1-h0,r1-r0)||1,nh=-(r1-r0)/l,nr=(h1-h0)/l;for(let k=0;k<4;k++)quad([side(k,-r0,r0,h0),side(k,r0,r0,h0),side(k,r1,r1,h1),side(k,-r1,r1,h1)],[DIR[k][0]*nr,DIR[k][1]*nr,nh],ao)},prof=p=>{for(let i=0;i<p.length-1;i++)ring(...p[i],...p[i+1],p[i+1][0]>p[i][0]+.04?[.6,.6,.75,.75]:null)};
  set(B,MAT.GRANITE,GRAN);prof([[2.6,0],[2.6,.36],[2.3,.36],[2.3,.72],[2.0,.72],[2.0,1.5],[1.86,1.62],[1.66,1.7],[1.62,1.8],[1.56,3.9],[1.62,3.98],[1.8,4.1],[1.9,4.2],[1.9,4.42],[1.5,4.5],[1.42,4.62]]);
  B.bake=false;set(B,MAT.PLAIN,BRZ);// bronze plates with inscriptions, and the winged casings that hide the broken corners
  for(let k=0;k<4;k++){quad([side(k,-1.0,1.625,2.1),side(k,1.0,1.625,2.1),side(k,1.0,1.6,3.6),side(k,-1.0,1.6,3.6)],[DIR[k][0],DIR[k][1],0]);if(!low){set(B,MAT.PLAIN,[92,92,78]);for(let i=0;i<9;i++)quad([side(k,-.85+.1*(i%3),1.632,3.42-i*.14),side(k,.85-.1*(i%2),1.632,3.42-i*.14),side(k,.85-.1*(i%2),1.63,3.47-i*.14),side(k,-.85+.1*(i%3),1.63,3.47-i*.14)],[DIR[k][0],DIR[k][1],0]);set(B,MAT.PLAIN,BRZ)}
    // wings fold up each corner and curve down to a winged sun over the king's ring
    const rr=h=>1.19-.0204*(h-4.6)+.05,lit=(o,e)=>[(DIR[k][0]-DIR[k][1]*o*e)*.85,(DIR[k][1]+DIR[k][0]*o*e)*.85,.05],rib=(s0,s1,h1,x,e,h0=4.6)=>{const m=(s0+s1)/2,v=(s,h,o)=>side(k,s*(rr(h)/rr(4.6)),rr(h)+o,h),A=Math.min(s0,s1),C=Math.max(s0,s1);quad([v(A,h0,x),v(m,h0,x+.045),v(m,h1,x+.045),v(A,h1-.05,x)],lit(.6,-1),[.55,.7,1,1]);quad([v(m,h0,x+.045),v(C,h0,x),v(C,h1-.05,x),v(m,h1,x+.045)],lit(.6,1),[.7,.55,1,1]);quad([v(A,h1-.05,x),v(m,h1,x+.045),v(C,h1-.05,x),v(m,h1-.05,-.03)],[DIR[k][0]*.2,DIR[k][1]*.2,.97])};
    const n=low?5:11,Hw=a=>2.3*(.40+.60*Math.sqrt(1-a*a));for(const e of[-1,1]){for(let i=0;i<n;i++)rib(e*(1.235-i/n*.86),e*(1.235-(i+1)/n*.86),4.6+Hw((i+.3)/n),0,e);if(!low)for(let j=0;j<2;j++)for(let i=0;i<8;i++){const a=(i+.5)/8*.8;rib(e*(1.235-i/8*.7),e*(1.235-(i+1)/8*.7),4.6+Hw(a)*(.62-.27*j),.035+j*.03,e)}}
    rib(-.375,.375,5.45,.01,1);rib(-.17,.17,5.95,.06,1);{const P=[];for(let j=0;j<=10;j++){const a=j/10*2*Math.PI;P.push([Math.cos(a)*.17,6.05+Math.sin(a)*.17])}for(let j=0;j<10;j++)quad([side(k,0,rr(6)+.12,6.05),side(k,P[j][0],rr(6)+.06,P[j][1]),side(k,P[j+1][0],rr(6)+.06,P[j+1][1]),side(k,0,rr(6)+.12,6.05)],[DIR[k][0]*.99,DIR[k][1]*.99,.1])}
    quad([side(k,-1.3,1.3,4.5),side(k,1.3,1.3,4.5),side(k,1.27,1.27,4.72),side(k,-1.27,1.27,4.72)],[DIR[k][0],DIR[k][1],0])}
  ring(1.27,4.72,1.15,4.76);
  const y0=4.6,y1=23.7,r0=1.19,r1=.80,R=h=>r0+(r1-r0)*(h-y0)/(y1-y0);set(B,MAT.STUCCO,PINK);for(let i=0;i<6;i++){const a=y0+(y1-y0)*i/6,b=y0+(y1-y0)*(i+1)/6;ring(R(a),a,R(b),b)}ring(r1,y1,.06,25.45);ring(.06,25.45,0,25.47);
  {const Rf=h=>R(h);Rf.top=y1;const at=t=>{const w=W(NU+t[0],ND+t[1]);return[w[0],w[1],Q+t[2]]};at.n=d=>[T[0]*d[0]+N[0]*d[1],T[1]*d[0]+N[1]*d[1]];carve(B,ctx,side,Rf,DIR,at,low)}
  ctx.colliders.push([...needle[0],2.9]);
  // the sphinxes' pedestals
  for(const e of[-1,1]){const U=NU+e*10.2,S=(hl,hw,a,b)=>{const f=[[W(U-hl,ND+hw),W(U+hl,ND+hw)],[W(U+hl,ND+hw),W(U+hl,ND-hw)],[W(U+hl,ND-hw),W(U-hl,ND-hw)],[W(U-hl,ND-hw),W(U-hl,ND+hw)]];set(B,MAT.GRANITE,GRAN);B.bake=true;for(const p of f){const f0=new Frame(p,1,1);f0.R=null;B.mould(f0,0,f0.L,b)}B.bake=false};
    // mouldings turn the corner by setting out from a common line
    S(3.05,1.45,0,[[.22,Q-.9],[.22,Q+.32],[.12,Q+.36],[.1,Q+.5],[0,Q+.6],[0,Q+1.55],[.05,Q+1.6],[.14,Q+1.7],[.16,Q+1.86],[0,Q+1.92]]);set(B,MAT.GRANITE,GRAN);B.poly([W(U-3.06,ND-1.46),W(U-3.06,ND+1.46),W(U+3.06,ND+1.46),W(U+3.06,ND-1.46)],[],Q+1.92,1,triF);
    (ctx.statues??=[]).push({k:'sphinx',x:W(U,ND)[0],y:W(U,ND)[1],h:Q+1.91,hd:e<0?38.7:218.7,s:1});
    for(const o of[-1.8,0,1.8])ctx.colliders.push([...W(U+o,ND),1.75])}
  B.flag=0;B.emis=0;B.bake=false}
