// Selfridges, Oxford Street. Plan from the survey outline; bays, columns and storey levels from five photographs whose cameras were solved together (typical miss 3-4 cm in the near bays).
// Set out front by front: s metres along the front from a corner, d metres out from the survey line, h metres above sea level.
import{MAT,Frame,rng}from'./builder.js?v=aeb3b9e0';
import{glass,sign}from'./facade.js?v=aeb3b9e0';
import{lump}from'./orders.js?v=aeb3b9e0';
import{flag}from'./palace.js?v=aeb3b9e0';
const SW=[-2157.01,469.49],SE=[-2004.83,498.40],NE=[-2043.06,618.20],NW=[-2185.02,569.55],BACK=[NE,[-2104.74,600.11],[-2106.24,592.85],[-2138.4,583.07],[-2151.46,579.09],[-2151.14,577.9],NW];
const PITCH=6.575,C0=77.45,WR=49.6;                     // column spacing; middle of the long front; depth of the columned returns
const LED=28.72,HB=29.42,HN=41.24,AR=42.0,FZ=42.85,CO=45.3,TOP=46.5,BAL=48.95;
const PORT=[197,192,180],PORTD=[182,176,163],BR=[34,29,28],BRL=[47,40,36],BRD=[25,22,21],GOLD=Object.assign([206,158,60],{mt:.95}),ROOF=[118,120,120],BLK=[24,24,26],DARK=[14,14,16],GRAN=[60,60,64];
let B,low,ctx,sd;
const set=(m,c)=>{B.m=m;B.c=c},stone=(c=PORT)=>set(MAT.ASHLAR,c),metal=(c=BR)=>set(MAT.PLAIN,c);
const at=(F,s,k='hi',d=0)=>{const p=F.at(s,d);B.sel(p[0],p[1],k)};
const big=f=>{const b=B.bake;B.bake=true;f();B.bake=b};
const lit=(F,h0,H,res)=>{F.R=B.rect(F.L,H,res);F.R.y0=h0;F.R.pts=F.p;return F};
const GH=(F,s,d=.4)=>{const p=F.at(s,d);return ctx.GH(p[0],p[1])};
const inside=(x,y,m=0)=>{const P=[SW,SE,...BACK];let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[e,f]=P[j];if(b>y!==f>y&&x<(e-a)*(y-b)/(f-b)+a)c=!c}if(c||!m)return c;for(const[u,v]of[[m,0],[-m,0],[0,m],[0,-m]])if(inside(x+u,y+v))return true;return false};
export function plan(c){const D=c.D;for(const b of D.b)if(b.i===10056||b.o===10056)b.hero='selfridges';
  const keep=D.pt.tree.map(t=>!inside(t[0],t[1],1.5));D.pt.tree=D.pt.tree.filter((_,i)=>keep[i]);D.th=D.th.filter((_,i)=>keep[i]);
  for(const k in c.inst)if(Array.isArray(c.inst[k]))c.inst[k]=c.inst[k].filter(q=>typeof q[0]!=='number'||!inside(q[0],q[1],.5));
  D.fence=D.fence.filter(f=>!f[1].some(p=>inside(p[0],p[1],.3)));D.gates=(D.gates||[]).filter(g=>!inside(g[0],g[1],.5))}
// ---------------------------------------------------------------- the order
const vt=(F,x,y,h,nx,ny,nh,ao)=>{let l=[1/2048,1/2048];if(F.R)l=B.lmuv(F.R,(x-F.ax)*F.tx+(y-F.ay)*F.ty,h);return B.v(x,y,h,nx,ny,nh,x*.7+y*.7,h,l[0],l[1],ao)};
const RB=.66,RT=.57,Y0=HB+.62,rad=h=>{const t=Math.max(0,Math.min(1,(h-Y0)/(HN-Y0)));return RB-(RB-RT)*t**1.6};
// one fluted shaft on its base. a0,a1: the part of the round that shows, as angles from straight out (+ to the right)
const stud=(F,s,h,r,d,x)=>{const z=B.fv(F,s,h,x+d,0,0,1,s,h,1),p=[[-r,0],[0,-r],[r,0],[0,r]].map(([a,b])=>B.fv(F,s+a,h+b,x,a/r*.8,b/r*.8,.6,s,h,.7));for(let i=0;i<4;i++)B.tri(z,p[i],p[(i+1)%4])};
function shaft(F,s,d,a0,a1){
  const q=F.at(s,d),x=q[0],y=q[1],R=RB,dir=t=>[F.nx*Math.cos(t)+F.tx*Math.sin(t),F.ny*Math.cos(t)+F.ty*Math.sin(t)],n=24,step=Math.PI*2/n,i0=Math.round(a0/step),i1=Math.round(a1/step),full=i1-i0>=n;
  const th=Math.atan2(F.ny,F.nx),base=[[R*1.36,HB],[R*1.40,HB+.10],[R*1.36,HB+.2],[R*1.17,HB+.24],[R*1.12,HB+.31],[R*1.22,HB+.37],[R*1.20,HB+.46],[R*1.06,HB+.5],[R*1.03,Y0]];
  at(F,s,'hero');big(()=>B.lathe(x,y,low?[base[0],base[2],base[3],base[6],base[8]]:base,low?14:20,{F,s,ur:R,a0:full?0:th-a1,a1:full?Math.PI*2:th-a0}));
  if(!low){const M=B.bakeTris,P=(t,r,h)=>[x+Math.cos(t)*r,h,-(y+Math.sin(t)*r)];for(let i=0;i<10;i++){const a=i*Math.PI/5,b=(i+1)*Math.PI/5;M.push(...P(a,R,Y0),...P(b,R,Y0),...P(b,RT,AR),...P(a,R,Y0),...P(b,RT,AR),...P(a,RT,AR));if(B.bakeCol)for(let k=0;k<2;k++)B.bakeCol.push(...B.c)}}
  const hs=low?[Y0,HN]:[Y0,35.2,HN],K=low?[[0,1,0]]:[[-.5,1,-.35],[-.34,1,.35],[-.24,.90,.75],[.24,.90,-.75]],rows=[];
  if(low){const m=10;for(const h of hs){const r=rad(h),row=[];for(let i=0;i<=m;i++){const t=a0+(a1-a0)*i/m,c=dir(t);row.push(vt(F,x+c[0]*r*.97,y+c[1]*r*.97,h,c[0],c[1],0,.55+.35*Math.max(0,Math.cos(t))))}rows.push(row)}}
  else for(const h of hs){const r=rad(h),row=[];for(let i=i0;i<i1;i++)for(const[o,g,l]of K){const t=(i+o)*step,c=dir(t),e=dir(t+Math.PI/2),m=Math.hypot(1,l);row.push(vt(F,x+c[0]*r*g,y+c[1]*r*g,h,(c[0]+e[0]*l)/m,(c[1]+e[1]*l)/m,0,(g<1?.60:1)*(.68+.32*Math.max(-.5,Math.cos(t)))))}if(full)row.push(row[0]);rows.push(row)}
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<rows[0].length-1;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],e=rows[j+1][i];B.tri(a,b,c);B.tri(a,c,e)}
  if(low)return;
  // carved in the flutes: reeds at the foot, chains of husks a third of the way up, pendants under the neck
  at(F,s,'hi');const C=B.c,V=(t,r,h,nt,nh,ao)=>{const c=dir(t),e=dir(t+nt);return vt(F,x+c[0]*r,y+c[1]*r,h,e[0]*Math.sqrt(1-nh*nh),e[1]*Math.sqrt(1-nh*nh),nh,ao)};
  const bud=(t,h,w,H,o)=>{const r=rad(h),z=V(t,r*.97+o,h+H*.12,0,0,1),p=[[0,H*.5,0,.6],[w,0,.9,0],[0,-H*.5,0,-.6],[-w,0,-.9,0]].map(([u,v,a,m],i)=>V(t+u/r,r*(i&1?.955:.935),h+v,a,m,.5));for(let i=0;i<4;i++)B.tri(z,p[i],p[(i+1)%4])};
  for(let i=i0;i<i1;i++){const t=i*step;if(Math.abs(t)>1.6)continue;const r=rad(30.1),w=step*.20;
    const a=V(t-w,r*.93,Y0,-.9,0,.6),b=V(t,r*1.0,Y0,0,0,1),c=V(t+w,r*.93,Y0,.9,0,.6),e=V(t-w,r*.93,30.16,-.9,0,.6),f=V(t,r*1.0,30.16,0,0,1),g=V(t+w,r*.93,30.16,.9,0,.6);B.tri(a,b,f);B.tri(a,f,e);B.tri(b,c,g);B.tri(b,g,f);bud(t,30.2,.062,.2,.05);
    const tall=i&1;for(let k=0;k<5;k++)bud(t,33.1+k*.295,.064,.31,.03+(k%3===0?.015:0));if(tall)for(let k=0;k<2;k++)bud(t,34.62+k*.36,.056-.01*k,.38,.032);
    for(let k=0;k<(tall?3:1);k++)bud(t,HN-.18-k*.30,.056,.32,.032);
    const t2=t+step/2;bud(t2,33.8,.05,.24,.03)}
  B.c=C}
// a whole column: pier behind, shaft, and the cast capital placed on top
function col(F,s,d=-.78,o={}){stone();shaft(F,s,d,o.a0??-2.36,o.a1??2.36);const p=F.at(s,d);ctx.statues.push({k:'selfcap',fig:1,x:p[0],y:p[1],h:HN,hd:HD(F),s:1,look:STONE})}
const HD=F=>(Math.atan2(F.nx,F.ny)*180/Math.PI+360)%360,STONE=[[.56,.52,.44,1],[.66,.62,.53,.6],1,70],BRONZE=[[.034,.025,.018,.35],[.016,.012,.009,.4],0,180];
// ---------------------------------------------------------------- the metal bays between the columns
const TIER=[[HB,30.05,33.45],[33.45,34.8,37.55],[37.55,38.95,41.62]];
function bay(F,c,kind){const w=2.39,g=-2.0,q=F.at(c,0);at(F,c,'hero');const a=c-w,b=c+w;
  if(low){TIER.forEach(([,h0,h1],i)=>{metal(BR);glass(B,F,a,b,h0,h1,g+.25,4,(++sd*7)&255,BR);B.box(F,a,b,i?TIER[i-1][2]:HB,h0,g,g+(i===1?.55:.4),'ftb')});for(const e of[-1,1])B.box(F,c+e*1.46-.19,c+e*1.46+.19,HB,41.62,g,g+.4,'flr');B.box(F,a,b,41.62,AR,g,g+.4,'fb');return}
  TIER.forEach(([y,h0,h1],i)=>{const sdd=++sd*7;
    glass(B,F,c-1.24,c+1.24,h0,h1,g,4,sdd&255,BR);
    for(const e of[-1,1]){const u=e<0?a+.08:c+1.68,v=e<0?c-1.68:b-.08,tr=h1-.78;glass(B,F,u,v,h0,tr,g,4,(sdd+e)&255,BR);glass(B,F,u,v,tr+.12,h1,g,4,(sdd+e*3)&255,BR);metal();B.box(F,u,v,tr,tr+.12,g,g+.1,'ftb');B.box(F,e<0?a:b-.08,e<0?a+.08:b,h0,h1,g,g+.16,'flr')}
    metal();for(const e of[-1,1]){const m=c+e*1.46;B.box(F,m-.22,m+.22,h0-.02,h1+.02,g,g+.16,'flr');B.box(F,m-.13,m+.13,h0-.02,h1+.02,g+.16,g+.27,'flr')}
    B.box(F,c-1.24,c+1.24,h1-.07,h1,g,g+.08,'fb')});
  // spandrels: the lower one heavier and carved, the upper one a pierced lattice
  metal();const S=(y0,y1,x,full)=>B.mould(F,a,b,full?[[g,y0],[g+x*.5,y0],[g+x*.62,y0+.1],[g+x*.3,y0+.17],[g+x*.3,y1-.3],[g+x*.55,y1-.26],[g+x*.9,y1-.13],[g+x,y1-.1],[g+x,y1-.02],[g+.1,y1]]:[[g,y0],[g+x,y0+.03],[g+x,y1-.05],[g+.1,y1]],{m0:0,m1:0});
  S(HB,30.05,.45);S(33.45,34.8,.62,1);S(37.55,38.95,.5,1);B.mould(F,a,b,[[g,41.62],[g+.2,41.62],[g+.32,41.75],[g+.32,AR],[g,AR]],{m0:0,m1:0});
  at(F,c,'hi');metal(BRL);
  for(const[y0,y1,n]of[[37.82,38.58,8]]){const x=g+.18,W=3.3/n;for(let i=0;i<n;i++){const u=c-1.65+i*W;for(const e of[0,1]){const p=[u+(e?W:0),y0],r=[u+(e?0:W),y1],t=.045;B.q(F,[p[0]-t,p[1],x],[p[0]+t,p[1],x],[r[0]+t,r[1],x],[r[0]-t,r[1],x],[0,0,1],'f')}stud(F,u+W/2,(y0+y1)/2,.075,.05,x)}B.box(F,c-1.72,c+1.72,y0-.06,y0,x-.03,x+.03,'ft');B.box(F,c-1.72,c+1.72,y1,y1+.06,x-.03,x+.03,'fb')}
  // the middle of each spandrel stands forward: a framed lattice above, below it a plain tablet between two swags
  {const x=g+.2;metal(BRD);B.box(F,c-1.66,c+1.66,38.66,38.94,x,g+.58,'flrtb');B.box(F,c-1.60,c+1.60,37.56,37.70,x,g+.40,'flrt');for(const e of[-1,1]){const m=c+e*1.66;B.box(F,m-.06,m+.06,37.70,38.66,x-.04,x+.12,'flr');const u=c+e*2.02;metal(BR);B.box(F,u-.26,u+.26,37.84,38.54,x-.05,x+.02,'flrtb');metal(BRD)}
    B.box(F,c-1.66,c+1.66,34.52,34.79,x,g+.72,'flrtb');B.box(F,c-1.34,c+1.34,33.72,34.24,x-.03,x+.16,'flrtb');B.box(F,c-1.44,c+1.44,34.24,34.34,x-.03,x+.2,'flrtb');metal(BRL);for(const e of[-1,1]){for(let i=0;i<5;i++){const u=(i/4)*2-1;stud(F,c+e*1.94+u*.34,34.28-.24*(1-u*u),.10,.10,x-.02)}stud(F,c+e*1.94,34.3,.09,.08,x-.02)}metal()}
  if(kind==='corner'){ // the corner bays carry a balcony, and at the top two twisted colonnettes on consoles under a curved pediment
    at(F,c,'hi');metal();for(const e of[-1,1]){const m=c+e*1.46,x=g+.62,p=F.at(m,x);
      for(let j=0,n=18;j<n;j++){const h0=39.28+j*.115,h1=h0+.115,R=.155,N=8,W=(h,i)=>{const t=i*Math.PI*2/N,tw=h*5.2,r=R*(1+.22*Math.cos(3*(t-tw)));return[p[0]+Math.cos(t)*r,p[1]+Math.sin(t)*r,t]},v=(h,i)=>{const k=W(h,i);return vt(F,k[0],k[1],h,Math.cos(k[2]),Math.sin(k[2]),.15,.75+.25*Math.cos(3*(k[2]-h*5.2)))};for(let i=0;i<N;i++){const A=v(h0,i),b2=v(h0,i+1),c2=v(h1,i+1),d2=v(h1,i);B.tri(A,b2,c2);B.tri(A,c2,d2)}}
      B.box(F,m-.24,m+.24,39.05,39.28,g+.2,x+.24,'flrtb');B.box(F,m-.22,m+.22,41.2,41.4,g+.2,x+.22,'flrb');
      B.mould(F,m-.19,m+.19,[[g+.16,37.5],[g+.34,37.62],[g+.36,37.9],[g+.5,38.3],[g+.84,38.6],[g+.9,38.85],[g+.9,39.05],[g,39.05]],{m0:0,m1:0});lump(B,F,m,38.45,.15,.32,.14,g+.62)}
    const n=10,y=41.38,x0=g,x1=g+.95;for(let i=0;i<n;i++){const k=j=>{const u=j/n*2-1;return[c+u*1.95,y+.12+.72*Math.cos(u*1.25)-.72*Math.cos(1.25)]},p=k(i),q2=k(i+1);B.q(F,[p[0],y,x0+.5],[q2[0],y,x0+.5],[q2[0],q2[1],x0+.5],[p[0],p[1],x0+.5],[0,0,1]);B.q(F,[p[0],p[1],x1],[q2[0],q2[1],x1],[q2[0],q2[1]+.15,x1],[p[0],p[1]+.15,x1],[0,0,1]);B.q(F,[p[0],p[1],x0],[q2[0],q2[1],x0],[q2[0],q2[1],x1],[p[0],p[1],x1],[0,-1,0],'t');B.q(F,[p[0],p[1]+.15,x0],[q2[0],q2[1]+.15,x0],[q2[0],q2[1]+.15,x1],[p[0],p[1]+.15,x1],[0,1,0],'t')}
    B.box(F,c-1.95,c+1.95,y-.02,y+.1,x0,x1-.05,'flrb');for(const u of[-.8,-.4,0,.4,.8])lump(B,F,c+u,y+.3-.12*Math.abs(u),.22,.14,.1,x0+.5);
    B.box(F,c-1.95,c+1.95,39.0,39.1,g,g+.86,'ftb');B.mould(F,c-1.95,c+1.95,[[g,HB],[g+.9,HB],[g+.9,HB+.55],[g+1.02,HB+.62],[g+1.02,HB+.72],[g,HB+.72]],{m0:0,m1:0});lump(B,F,c,HB+.5,.5,.12,.1,g+.92)}
  stone()}
// ---------------------------------------------------------------- what the columns carry
// o.ax = [[s,size]...] cartouche places; o.win = [[centre,kind]...] groups of attic lights
function entab(F,a,b,o){const mm={m0:o.m0??0,m1:o.m1??0},w=-.3,g=-.62,d=.8;stone();at(F,(a+b)/2,'hero');const seg=[];for(let s=a;s<b-.01;){const e=Math.min(b,s+26);seg.push([s,e]);s=e}
  for(const[u,v]of seg){const m={m0:u===a?mm.m0:-1e-9,m1:v===b?mm.m1:-1e-9};at(F,(u+v)/2,'hero');big(()=>{
    B.box(F,u,v,AR,AR+.02,-2.7,-.2,'b');
    B.mould(F,u,v,low?[[-.2,AR],[-.1,42.6],[.2,42.72],[.2,42.85],[w,42.9]]:[[-.2,AR],[-.2,42.22],[-.15,42.24],[-.15,42.44],[-.09,42.47],[-.09,42.52],[.02,42.64],[.05,42.7],[.2,42.72],[.2,42.85],[w,42.9]],m);
    B.mould(F,u,v,low?[[w,45.3],[.25,45.72],[1.0,45.74],[1.0,46.02],[1.2,46.5],[-.6,46.6]]:[[w,CO-.14],[w+.1,CO-.1],[w+.1,CO],[w+.12,CO],[w+.12,45.44],[w+.3,45.46],[w+.34,45.5],[w+.5,45.66],[w+.5,45.76],[.94,45.76],[.94,46.0],[1.0,46.03],[1.0,46.1],[1.08,46.16],[1.2,46.4],[1.2,46.5],[-.6,46.62]],m)})}
  // frieze wall with its lights
  const H0=42.88,H1=CO-.12,op=[];for(const[c,k]of o.win){if(k==='n')op.push([c-.8,c+.8,1],[c-2.33,c-1.45,0],[c+1.45,c+2.33,0]);if(k==='c')op.push([c-1.05,c+1.05,2],[c-2.4,c-1.62,0],[c+1.62,c+2.4,0]);if(k==='p')op.push([c-.85,c+.85,3])}op.sort((p,q)=>p[0]-q[0]);
  let p=a;const cA=a-(mm.m0?mm.m0*w:0),cB=b+(mm.m1?mm.m1*w:0);p=cA;for(const[u,v,k]of[...op,[cB,cB,-1]]){const y1=k===0?44.95:45.08,y0=43.05;at(F,(p+u)/2,'hero');stone();big(()=>B.panel(F,p,u,H0,H1,w));if(k>=0){big(()=>{B.panel(F,u,v,y1,H1,w);B.panel(F,u,v,H0,y0,w)});for(const[s,n]of[[u,1],[v,-1]])B.q(F,[s,y0,g],[s,y0,w],[s,y1,w],[s,y1,g],[n,0,0],'s',[.5,.9,.9,.5]);B.q(F,[u,y1,g],[v,y1,g],[v,y1,w],[u,y1,w],[0,-1,0],'t',[.35,.35,.6,.6]);B.q(F,[u,y0,g],[v,y0,g],[v,y0,w],[u,y0,w],[0,1,0],'t',[.6,.6,1,1]);glass(B,F,u,v,y0,y1,g,o.dark&&o.dark(u)?4:k===0?4:3,(++sd*13)&255,k===0?[50,48,46]:[40,38,36]);
      if(!low&&k){metal(BRD);B.box(F,(u+v)/2-.04,(u+v)/2+.04,y0,y1,g,g+.05,'flr');stone();for(const e of[-1,1]){const s=e<0?u:v,z=s+e*.38,l=Math.min(s,z),r=Math.max(s,z);B.box(F,l,r,y0,y1+.16,w,w+.12,'flrt');at(F,s,'hi');for(let i=0;i<4;i++)lump(B,F,(l+r)/2,y0+.3+i*.47,.10,.20,.05,w+.12);at(F,s,'hero')}B.box(F,u,v,y1,y1+.16,w,w+.12,'fb')}}p=v}
  stone();for(const[s,k]of o.ax){at(F,s,'hero');const r=k>1?1.45:.84;B.box(F,s-r,s+r,H0,45.3,w,w+.16,'flr');B.mould(F,s-r-.02,s+r+.02,[[w+.12,45.28],[w+.42,45.34],[w+.5,45.5],[w+.56,45.7]],{m0:0,m1:0});
    const q=F.at(s,w+.16);ctx.statues.push({k:k>1?'selfbig':'selfcart',fig:1,x:q[0],y:q[1],h:44.14,hd:HD(F),s:1,look:STONE});
    if(!low)for(const e of k>1?[-.75,.75]:[0]){const z=F.at(s+e,1.13);ctx.statues.push({k:'selflion',fig:1,x:z[0],y:z[1],h:46.3,hd:HD(F),s:1,look:STONE})}}
  // brackets under the cornice: plain ones between, a pair of droplet mutules over every column
  if(!low){const X=o.ax.map(v=>v[0]);for(const s of X){at(F,s,'hi');for(const e of o.ax.find(v=>v[0]===s)[1]>1?[-.95,0,.95]:[-.4,.4]){B.box(F,s+e-.3,s+e+.3,45.60,45.77,.2,.88,'flrb');for(let i=0;i<3;i++)for(let j=0;j<3;j++){const u=s+e-.2+i*.2,v=.34+j*.2,y=45.6,k=.075,z=B.fv(F,u,45.5,v,0,-1,0,u,0,1),c4=[[-k,-k],[k,-k],[k,k],[-k,k]].map(([a,b])=>B.fv(F,u+a,y,v+b,a*9,-.5,b*9,u,0,.8));for(let q=0;q<4;q++)B.tri(z,c4[q],c4[(q+1)%4])}}}
    const ends=[a+(mm.m0?.1:0),...X,b-(mm.m1?.1:0)];for(let i=0;i<ends.length-1;i++){const u=ends[i],v=ends[i+1],big2=j=>o.ax.find(x=>x[0]===j)?.[1]>1,u2=u+(i?(big2(u)?1.35:.8):.2),v2=v-(i<ends.length-2?(big2(v)?1.35:.8):.2),n=Math.round((v2-u2)/.82);if(n<1)continue;for(let k=0;k<n;k++){const s=u2+(v2-u2)*(k+.5)/n;at(F,s,'hi');B.box(F,s-.15,s+.15,45.59,45.77,.2,.78,'flrb')}}
    for(let s=a+.1;s<b-.1;s+=.29){at(F,s,'hi');B.box(F,s,s+.165,CO+.01,45.43,w+.12,w+.27,'flrb',.9)}
    for(let s=a+.15;s<b-.1;s+=.36){at(F,s,'hi');const x=w+.40;const V=(u,h,q,n)=>B.fv(F,u,h,q,n[0],n[1],n[2],u,h,1),t=V(s,45.585,x+.13,[0,-.4,.9]),z=[[s-.1,45.6,x-.02,[-.9,0,.4]],[s,45.48,x-.04,[0,-.9,.3]],[s+.1,45.6,x-.02,[.9,0,.4]]].map(p=>V(...p));B.tri(t,z[0],z[1]);B.tri(t,z[1],z[2])}
    // rosette lamps along the soffit between columns, and the little guttae tablet at mid bay
    for(const[l,r]of o.sof){const c=(l+r)/2,n=Math.round((r-l-1.9)/.66);at(F,c,'hi');stone();B.box(F,c-.6,c+.6,42.42,42.60,-.15,.06,'flrtb');for(let k=0;k<6;k++)B.box(F,c-.52+k*.19,c-.43+k*.19,42.35,42.42,-.1,0,'flrb');set(MAT.PLAIN,BLK);for(let k=0;k<n;k++){const s=l+.95+(r-l-1.9)*(k+.5)/n,p=F.at(s,-.95);B.lathe(p[0],p[1],[[0,41.84],[.13,41.87],[.16,42.0]],6)}B.box(F,l+.8,r-.8,41.965,42.0,-.97,-.93,'flr');stone()}}
  // parapet
  const pB=-.02,pA=-.46,h0=46.55;stone();const P=[...o.ax.map(v=>v[0])],all=[];for(let i=0;i<P.length;i++){all.push([P[i],.80]);if(i<P.length-1)all.push([(P[i]+P[i+1])/2,.38])}
  for(const[u,v]of seg){at(F,(u+v)/2,'hero');big(()=>{B.box(F,u,v,h0-.1,h0+.3,pA,pB,'ft');B.box(F,u,v,BAL-.22,BAL,pA-.05,pB+.08,'ftb')});if(low)B.panel(F,u,v,h0+.3,BAL-.22,pA+.1);B.q(F,[u,h0-.1,pA],[v,h0-.1,pA],[v,BAL,pA],[u,BAL,pA],[0,0,-1],'f')}
  for(const[s,r]of all){at(F,s,'hero');if(r<.5){B.box(F,s-r,s+r,h0,BAL-.2,pA-.02,pB+.03,'flr');continue}
    B.box(F,s-r,s+r,h0,BAL,pA-.06,pB+.05,'flr');B.box(F,s-r-.06,s+r+.06,BAL-.02,BAL+.14,pA-.1,pB+.13,'flrtb');B.box(F,s-.58,s+.58,h0,BAL+.1,pB,pB+.17,'flr');B.box(F,s-.64,s+.64,BAL+.1,BAL+.28,pA-.1,pB+.25,'flrtb');if(low)continue;
    at(F,s,'hi');const x=pB+.17,y=h0+1.05;B.box(F,s-.36,s+.36,y-.34,y+.66,x,x+.03,'flrtb');for(const e of[-1,1])B.box(F,s+e*.40-.13,s+e*.40+.13,y-.36,y-.2,x,x+.13,'flrtb');stud(F,s,y+.06,.24,.24,x+.03);stud(F,s-.2,y-.1,.14,.14,x+.03);stud(F,s+.2,y-.1,.14,.14,x+.03);stud(F,s,y+.5,.15,.15,x+.03);stud(F,s-.16,y+.34,.10,.12,x+.03);stud(F,s+.16,y+.34,.10,.12,x+.03)}
  if(!low)for(let i=0;i<all.length-1;i++){const u=all[i][0]+all[i][1],v=all[i+1][0]-all[i+1][1],n=Math.max(1,Math.round((v-u)/.44));for(let k=0;k<n;k++){const s=u+(v-u)*(k+.5)/n,z=(pA+pB)/2;at(F,s,'hi');for(const[y0,y1,r0,r1]of[[h0+.3,h0+.85,.07,.145],[h0+.85,BAL-.22,.145,.065]]){B.q(F,[s-r0,y0,z+r0],[s+r0,y0,z+r0],[s+r1,y1,z+r1],[s-r1,y1,z+r1],[0,0,1]);B.q(F,[s-r0,y0,z-r0],[s-r0,y0,z+r0],[s-r1,y1,z+r1],[s-r1,y1,z-r1],[-1,0,0],'s');B.q(F,[s+r0,y0,z-r0],[s+r0,y0,z+r0],[s+r1,y1,z+r1],[s+r1,y1,z-r1],[1,0,0],'s')}}}
}
// ---------------------------------------------------------------- the shops
const pier=(F,c,w=1.75,d=-.2,back=-1.1)=>{const g=GH(F,c)-.3,a=c-w/2,b=c+w/2;stone();at(F,c,'hero');big(()=>{B.box(F,a,b,g,28.4,back,d,'flr');B.box(F,a-.05,b+.05,g,g+.85,back,d+.06,'flrt')});
  const m={m0:1,m1:1};B.mould(F,a,b,low?[[d,27.9],[d+.2,28.2],[d+.2,28.4]]:[[d,27.22],[d+.06,27.25],[d+.06,27.33],[d,27.36],[d,27.86],[d+.05,27.9],[d+.05,27.96],[d+.16,28.1],[d+.19,28.14],[d+.19,28.28],[d+.1,28.4]],m)};
function shop(F,a,b,door,sgn){const c=(a+b)/2,g0=Math.min(GH(F,a),GH(F,b)),g1=Math.max(GH(F,a),GH(F,b)),f=-.72,y=27.25;at(F,c,'hero');set(MAT.GRANITE,GRAN);const q=g1+.42;if(!door)B.box(F,a,b,g0-.3,q,f-.1,f+.16,'ft');
  const k=++sd*11;if(door){const w=(b-a)/2-.95;for(const e of[-1,1]){const u=e<0?a:b-w,v=u+w;set(MAT.GRANITE,GRAN);B.box(F,u,v,g0-.3,q,f-.1,f+.1,'ftlr');glass(B,F,u,v,q,y,f,7,(k+e)&255,BRD)}metal();floor(F,c-.96,c+.96,f-.55);metal();glass(B,F,c-.95,c+.95,g0-.1,g0+2.6,f-.5,6,k&255,BRD);B.box(F,c-.95,c+.95,g0+2.6,y,f-.5,f-.02,'fb');for(const e of[-1,1])B.q(F,[c+e*.95,g0-.2,f-.5],[c+e*.95,g0-.2,f],[c+e*.95,y,f],[c+e*.95,y,f-.5],[-e,0,0],'s')}
  else glass(B,F,a,b,q,y,f,k%4?2:7,k&255,BRD);
  metal(BRD);B.box(F,a,b,y,28.38,f-.05,f+.14,'fb');if(low)return;B.box(F,a,b,y-.06,y+.05,f,f+.22,'ftb');for(const s of[a+.07,b-.07])B.box(F,s-.07,s+.07,g0,y,f,f+.12,'flr');
  if(sgn){const S=ctx.txt(sgn,'serif');if(S)sign(B,F,c-1.5,c+1.5,27.55,28.1,f+.17,S,[226,206,150])}}
const ledge=(F,a,b,m0=-1e-9,m1=-1e-9)=>{stone();for(let u=a;u<b-.01;){const v=Math.min(b,u+26);at(F,(u+v)/2,'hero');const m={m0:u===a?m0:-1e-9,m1:v===b?m1:-1e-9};big(()=>{B.box(F,u,v,28.38,28.4,-1.1,-.12,'b');B.mould(F,u,v,low?[[-.12,28.4],[.36,LED],[.42,29.3],[.1,HB]]:[[-.12,28.4],[-.12,28.56],[-.06,28.6],[.02,28.68],[.3,28.74],[.36,28.76],[.36,29.2],[.42,29.24],[.44,29.36],[.1,HB]],m);B.q(F,[u,HB,-2.6],[v,HB,-2.6],[v,HB,.1],[u,HB,.1],[0,1,0],'t')});u=v}};
// a square pier of plain ashlar at a corner, from ledge to architrave, with the same capital pieces at its edges
function pylon(F,a,b,f=-.2){stone();at(F,(a+b)/2,'hero');big(()=>{B.box(F,a,b,HB,AR,-2.7,f,'flr');B.mould(F,a,b,[[f+.14,HB],[f+.14,HB+.3],[f+.1,HB+.36],[f+.05,HB+.42],[f+.07,HB+.5],[f,HB+.6]],{m0:1,m1:1});B.mould(F,a,b,[[f,41.1],[f+.05,41.16],[f+.05,41.24],[f,41.28]],{m0:1,m1:1})});
  B.mould(F,a,b,[[f,41.72],[f+.1,41.76],[f+.1,AR]],{m0:1,m1:1});for(const s of[a+.5,b-.5]){const p=F.at(s,f-.5);ctx.statues.push({k:'selfcap',fig:1,x:p[0],y:p[1],h:HN,hd:HD(F),s:1,look:STONE})}}
const backPier=(F,s,w=.9)=>{stone();at(F,s,'hero');big(()=>B.box(F,s-w,s+w,HB,AR,-2.6,-1.3,'flr'))};
// ---------------------------------------------------------------- a columned return: seven bays, six columns, corner pylons
function side(F,X){const s=x=>X(x),ord=(a,b)=>[Math.min(s(a),s(b)),Math.max(s(a),s(b))],L=WR;const ax=[1.845],wn=[];for(let i=0;i<7;i++){ax.push(1.845+PITCH*(i+1))}ax[7]=L-1.845;
  const k0=F.K0||0,k1=F.K1||0,[a,b]=ord(0,L),near0=s(0)<s(L);
  for(let i=0;i<7;i++){const c=(ax[i]+ax[i+1])/2;wn.push([s(c),'n']);bay(F,s(c),i===0||i===6?'corner':'n')}
  for(let i=1;i<7;i++){backPier(F,s(ax[i]));col(F,s(ax[i]))}
  for(const[u,v]of[[.2,2.7],[L-2.7,L-.2]]){const[p,q]=ord(u,v);pylon(F,p,q)}
  const m={m0:near0?k0:0,m1:near0?0:k1};entab(F,a,b,{...m,ax:ax.map(x=>[s(x),1]).sort((p,q)=>p[0]-q[0]),win:wn,sof:ax.slice(0,7).map((x,i)=>ord(x,ax[i+1]))});ledge(F,a,b,m.m0||-1e-9,m.m1||-1e-9);
  for(let i=1;i<7;i++)pier(F,s(ax[i]));for(const[u,v]of[[.1,2.7],[L-2.7,L-.1]])pier(F,s((u+v)/2),v-u);
  for(let i=0;i<7;i++){const[u,v]=ord(i?ax[i]+.875:2.7,i<6?ax[i+1]-.875:L-2.7);shop(F,u,v,i===3)}}
// ---------------------------------------------------------------- the long front
function front(F){const L=F.L,M=s=>L-s,W=[...Array(9)].map((_,i)=>8.42+PITCH*i),A=[1.845,...W],cols=[...W,...W.map(M)],P0=68.3,P1=69.85,F1=73.67;
  for(const s of cols){backPier(F,s);col(F,s)}
  for(const mir of[0,1]){const X=s=>mir?M(s):s,ord=(a,b)=>mir?[M(b),M(a)]:[a,b];
    for(let i=0;i<10;i++)bay(F,X((i?W[i-1]:1.845)+PITCH/2),i===0&&!mir?'corner':'n');
    for(const x of[67.6]){const[u,v]=ord(66.7,P0+.1);stone();at(F,X(x),'hero');big(()=>B.box(F,u,v,HB,AR,-2.6,-1.3,mir?'fr':'fl'));col(F,X(x),-.78,mir?{a0:-.35,a1:2.36}:{a0:-2.36,a1:.35})}
    col(F,X(F1),-.5,{a0:-Math.PI,a1:Math.PI});
    pylon(F,...ord(.2,2.7));
    // entrance pylon: a plain slab with a raised carved strip down its outer edge
    {const[u,v]=ord(P0,P1);stone();at(F,(u+v)/2,'hero');big(()=>{B.box(F,u,v,HB,AR,-1.7,-.16,'flr');B.box(F,u,v,HB,HB+.55,-.3,.02,'flrt');const w=ord(P1-.5,P1);B.q(F,[w[0],HB,-1.7],[w[1],HB,-1.7],[w[1],45.2,-1.7],[w[0],45.2,-1.7],[0,0,-1],'f')});const e=ord(P0+.02,P0+.62);B.box(F,...e,HB+.55,AR,-.2,-.06,'flr');if(!low){at(F,(u+v)/2,'hi');for(let i=0;i<11;i++)cast('selfleaf',F,(e[0]+e[1])/2,-.06,HB+.72+i*1.0,1,STONE);const z=X(P1-.18);B.box(F,z-.05,z+.05,HB+.6,AR,-.2,-.12,'flr')}}
    ledge(F,...ord(0,P1),mir?-1e-9:F.K0,mir?F.K1:-1e-9)}
  ledge(F,P1,M(P1));
  const ax=[...A,68.45].map(s=>[s,s>68?1.9:1]),aa=[...ax,[F1,1],[M(F1),1],...ax.map(v=>[M(v[0]),v[1]])].sort((p,q)=>p[0]-q[0]),wn=[];for(let i=0;i<10;i++){const c=(i?W[i-1]:1.845)+PITCH/2;wn.push([c,'n'],[M(c),'n'])}wn.push([C0,'c'],[71.72,'p'],[M(71.72),'p']);
  const sf=[];for(let i=0;i<10;i++){const c=i?W[i-1]:1.845;sf.push([c,c+PITCH],[M(c+PITCH),M(c)])}sf.push([P1-.4,F1],[F1,M(F1)],[M(F1),M(P1)+.4]);
  entab(F,0,L,{m0:F.K0,m1:F.K1,ax:aa,win:wn,sof:sf,dark:s=>s>70&&s<85});
  for(const s of cols)pier(F,s);pier(F,1.4,2.6);pier(F,M(1.4),2.6);
  for(let i=0;i<10;i++){const a=i?W[i-1]+.875:2.7,b=i<9?W[i]-.875:66.9;shop(F,a,b,i===4||i===8);shop(F,M(b),M(a),i===1||i===6,i===1?'ENTRANCE':'')}
  loggia(F,P1-.5,M(P1)+.5,F1)}
const cast=(k,F,s,d,h,sc=1,look=BRONZE)=>{const p=F.at(s,d);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h,hd:HD(F),s:sc,look})};
function loggia(F,a,b,f1){const c=C0,dp=-5.3,z=(a+b)/2,hi=45.2;at(F,z,'hero');
  stone(PORTD);big(()=>B.q(F,[a,HB,dp],[b,HB,dp],[b,HB,-1.7],[a,HB,-1.7],[0,1,0],'t',[.5,.5,.8,.8]));
  metal(BRD);B.q(F,[a-.1,hi,dp-.12],[b+.1,hi,dp-.12],[b+.1,hi,-2.7],[a-.1,hi,-2.7],[0,-1,0],'t',[.2,.2,.3,.3]);B.panel(F,a,b,HB,hi+.1,dp-.05,[.5,.5,.25,.25]);
  if(!low)for(let i=1;i<7;i++){const s=a+(b-a)*i/7;B.box(F,s-.14,s+.14,hi-.5,hi,dp,-2.7,'lrb',.5)}
  const f2=2*c-f1,cells=[[a+1.05,f1-.45],[f1+.45,f2-.45],[f2+.45,b-1.05]],TI=[[HB+.2,37.3,5],[38.8,41.2,2]];
  for(const[u,v]of cells){const n=Math.max(2,Math.round((v-u)/1.4));for(const[y0,y1,m]of TI){const k=++sd*5;at(F,z,'hero');glass(B,F,u,v,y0,y1,dp+.05,4,k&255,BRD);if(low)continue;at(F,z,'hi');metal();const w=(v-u)/n,h=(y1-y0)/m,x=dp+.18;for(let i=0;i<=n;i++)B.box(F,u+i*w-.07,u+i*w+.07,y0,y1,x-.12,x+(i&1?.05:.1),'flr');for(let j=0;j<=m;j++)B.box(F,u,v,y0+j*h-.06,y0+j*h+.06,x-.12,x+.04,'ftb');
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=u+i*w,q=y0+j*h;for(const e of[0,1])B.q(F,[p+(e?w:0)-.03,q,x],[p+(e?w:0)+.03,q,x],[p+(e?0:w)+.03,q+h,x],[p+(e?0:w)-.03,q+h,x],[0,0,1],'f');lump(B,F,p+w/2,q+h/2,.09,.09,.06,x)}}
    at(F,z,'hero');metal();B.mould(F,u-.1,v+.1,[[dp,37.3],[dp+.3,37.34],[dp+.3,37.52],[dp+.14,37.56],[dp+.14,38.22],[dp+.34,38.34],[dp+.44,38.54],[dp+.44,38.7],[dp,38.8]],{m0:0,m1:0});B.mould(F,u-.1,v+.1,[[dp,41.2],[dp+.3,41.28],[dp+.4,41.6],[dp+.4,41.75],[dp,41.8]],{m0:0,m1:0});
    if(!low){const n2=Math.round((v-u)/1.45);for(let j=0;j<n2;j++)if(Math.abs(u+(j+.5)*(v-u)/n2-c)>1.1)cast('selfswag',F,u+(j+.5)*(v-u)/n2,dp+.14,38.12,(v-u)/n2/1.5)}}
  // bronze uprights with medallions, and at the two ends a ladder of trophies
  for(const s of[f1,f2]){at(F,s,'hero');metal();B.box(F,s-.45,s+.45,HB,41.9,dp,dp+.26,'flr');if(!low)for(let i=0;i<5;i++)cast('selfstrip',F,s,dp+.26,HB+.45+i*2.2,1.045)}
  for(const e of[-1,1]){const s=e<0?a+.5:b-.5;at(F,s,'hero');metal();B.box(F,s-.5,s+.5,HB,41.9,dp,dp+.3,'flr');if(low)continue;at(F,s,'hi');for(const x of[-.44,.44])B.box(F,s+x-.05,s+x+.05,HB,41.9,dp+.3,dp+.4,'flr');for(let k=0;k<5;k++)cast('selftroph',F,s,dp+.3,HB+.35+k*2.4)}
  // the group over the middle lights
  if(!low)cast('selfarms',F,c,dp+.2,37.45);
  // the two stone side walls: a door with a hood below, two slits with a bearded mask between them above
  for(const e of[-1,1]){const P=(s,d)=>{const q=F.at(s,d);return[q[0],q[1]]},G=lit(new Frame(e<0?[P(a,-1.7),P(a,dp)]:[P(b,dp),P(b,-1.7)]),HB,16,.5),X=d=>e<0?-1.7-d:d-dp,m=X(-3.05);at(F,e<0?a:b,'hero');stone();const hole=[[m-.62,m+.62,HB,33.1],[m-.24,m+.24,35.4,36.8],[m-.24,m+.24,37.95,39.45]];
    big(()=>{const ys=[HB,33.1,35.4,36.8,37.95,39.45,hi];for(let i=0;i<6;i++){const q=hole.find(v=>Math.abs(v[2]-ys[i])<.01);if(q){B.panel(G,0,q[0],ys[i],ys[i+1]);B.panel(G,q[1],G.L,ys[i],ys[i+1])}else B.panel(G,0,G.L,ys[i],ys[i+1])}});
    hole.forEach(([u,v,y0,y1],i)=>{for(const[s,n]of[[u,1],[v,-1]])B.q(G,[s,y0,-.4],[s,y0,0],[s,y1,0],[s,y1,-.4],[n,0,0],'s',[.4,.8,.8,.4]);B.q(G,[u,y1,-.4],[v,y1,-.4],[v,y1,0],[u,y1,0],[0,-1,0],'t',[.3,.3,.6,.6]);if(i)glass(B,G,u,v,y0,y1,-.4,4,(++sd*5)&255,BRD);else{metal(BLK);B.panel(G,u,v,y0,y1,-.4);if(!low)for(let k=0;k<17;k++)B.q(G,[u,y0+k*.21,-.38],[v,y0+k*.21,-.38],[v,y0+k*.21+.09,-.24],[u,y0+k*.21+.09,-.24],[0,-.8,.6],'f');stone()}});
    if(low)continue;stone();B.mould(G,m-.95,m+.95,[[0,33.75],[.1,33.8],[.14,33.95],[.3,34.02],[.36,34.2],[.38,34.3],[0,34.36]],{m0:0,m1:0});for(const[x0,x1]of[[m-.84,m-.62],[m+.62,m+.84]])B.box(G,x0,x1,HB,33.3,0,.07,'flrt');B.box(G,m-.84,m+.84,33.1,33.32,0,.07,'ftb');for(const x of[m-.74,m+.74])lump(B,G,x,33.62,.13,.26,.2,0);B.box(G,m-.34,m+.34,36.95,37.06,0,.16,'flrtb');B.box(G,m-.14,m+.14,34.6,35.3,0,.05,'flrt');
    cast('selflion',G,m,0,37.42,1.15,STONE);
    // console under the soffit
    const s=e<0?a+.5:b-.5;at(F,s,'hi')}
  // ground floor of the entrance: two broad piers under the free columns, doors behind
  for(const s of[c-3.85,c+3.85])pier(F,s,1.9,-.12,-3.2);for(const s of[68.68,2*c-68.68])pier(F,s,4.3,-.12,-3.2);
  const g=GH(F,c),y=26.35;metal(BRD);at(F,c,'hero');B.panel(F,67,2*c-67,y-.05,28.4,-2.9);B.box(F,67,2*c-67,y-.1,y+.02,-2.9,-2.6,'fb');for(const[u,v]of[[70.9,c-4.6],[c-2.65,c+2.65],[c+4.6,2*c-70.9]]){const n=Math.max(1,Math.round((v-u)/1.9)),w=(v-u)/n;for(let i=0;i<n;i++){glass(B,F,u+i*w,u+(i+1)*w,g-.15,g+2.25,-3.0,6,(++sd*3)&255,BRD);glass(B,F,u+i*w,u+(i+1)*w,g+2.3,y,-3.0,4,(++sd*3)&255,GOLD)}}
  // the dark behind the doors, the lobby ceiling and the wall over the canopy between the piers
  {const u=66.9,v=2*c-66.9;at(F,c,'hero');metal(DARK);B.panel(F,u,v,g-.6,28.4,-3.12);B.q(F,[u,26.36,-3.1],[v,26.36,-3.1],[v,26.52,-.15],[u,26.52,-.15],[0,-1,0],'t',[.3,.3,.7,.7]);stone();B.panel(F,u,v,26.5,28.4,-.5)}
  floor(F,66.9,2*c-66.9,-3.05);canopy(F,c);
  group(F,c)}
function canopy(F,c){const a=c-10.15,b=c+10.15,d=4.2,h0=26.62,h1=27.02,n=low?40:124,w=(b-a)/n;at(F,c,'hero');
  const DK=[30,26,23];metal(DK);B.box(F,a,b,h1,h1+.05,-.2,d,'t');for(const e of[a,b])B.box(F,e-.04,e+.04,h0,h1+.05,-.2,d,'lr');B.panel(F,a,b,h0,h1+.05,d);B.box(F,a,b,h1,h1+.06,d-.1,d+.1,'ftb');B.box(F,a,b,h0-.03,h0+.05,d-.1,d+.06,'ftb');
  const emi=(c2,e,f)=>{const o=B.emis,C=B.c;B.emis=e;B.c=c2;f();B.emis=o;B.c=C};
  if(!low){at(F,c,'hi');const V=(u,h,x,q)=>B.fv(F,u,h,x,q[0],q[1],q[2],u,h,1);B.box(F,a,b,h0+.03,h0+.1,d,d+.035,'ftb');metal(BLK);B.box(F,a,b,h0+.1,h0+.112,d,d+.02,'f');metal(DK);
    for(let i=0;i<n;i++){const s=a+(i+.5)*w,z=d+.01,y0=h0+.115,y1=h1+.0;
      // a pleated glass shade, flared forward at the top, its lamp glowing in the lower half
      metal([44,36,31]);for(const e of[-1,1]){const k=[e*.7,-.15,.7],A=V(s,y0,z+.02,k),q=V(s,y1,z+.085,k),r=V(s+e*w*.42,y1,z+.02,k);B.tri(A,q,r);B.tri(q,V(s+e*w*.42,y1+.02,z-.02,[0,1,.2]),r)}
      B.emis=56;B.c=[255,184,92];const m=y0+.25*(y1-y0),o=y0+.64*(y1-y0);B.tri(V(s,m-.03,z+.06,[0,0,1]),V(s+w*.10,o,z+.085,[0,0,1]),V(s-w*.10,o,z+.085,[0,0,1]));B.emis=0;
      // chevrons between the shades
      metal([62,52,44]);const c2=s+w/2;if(i<n-1)for(const q of[.10,.17,.24]){const t=.014;for(const e of[-1,1])B.q(F,[c2,y0+q-.07,z],[c2+e*w*(.42-q*.9),y0+q,z],[c2+e*w*(.42-q*.9),y0+q+t,z],[c2,y0+q-.07+t,z],[0,0,1],'f')}}
    metal(DK);at(F,c,'hero')}
  set(MAT.PLAIN,[178,166,100]);B.emis=32;B.q(F,[a,h0-.1,-.2],[b,h0-.1,-.2],[b,h0,d-.1],[a,h0,d-.1],[0,-1,0],'t');B.emis=0;
  // the soffit: deep perforated zigzag ribs all in step, and thin bars that cut each row into two ranks of diamonds
  if(!low){set(MAT.PLAIN,[26,23,20]);at(F,c,'hi');const rows=6,q=(d+.1)/rows,H=x=>h0-.108+.1*(x+.2)/(d+.1),N=2*Math.round((b-a)/.57),p=(b-a)/N,z=(i,j)=>j===rows?d-(i&1?.36:.14):-.2+j*q+(i&1?-1:1)*q*.20+q*.05,X=x=>Math.max(-.2,Math.min(d-.08,x)),rib=(s0,x0,s1,x1,t,y,f)=>{x0=X(x0);x1=X(x1);B.q(F,[s0,H(x0)-y,x0-t],[s1,H(x1)-y,x1-t],[s1,H(x1)-y,x1+t],[s0,H(x0)-y,x0+t],[0,-1,0],'t');if(f)B.q(F,[s0,H(x0)-y,x0+t],[s1,H(x1)-y,x1+t],[s1,H(x1),x1+t],[s0,H(x0),x0+t],[0,0,1],'f')};
    for(let j=0;j<=rows;j++)for(let i=0;i<N;i++){if(j<rows)rib(a+i*p,z(i,j),a+(i+1)*p,z(i+1,j),.035,.055,1);if(j){const k=i&1?[j,j-1]:[j-1,j];rib(a+i*p,z(i,k[0]),a+(i+1)*p,z(i+1,k[1]),.018,.012)}}for(let i=0;i<N;i++)B.q(F,[a+i*p,H(d)-.014,z(i,rows)],[a+(i+1)*p,H(d)-.014,z(i+1,rows)],[a+(i+1)*p,H(d)-.014,d-.04],[a+i*p,H(d)-.014,d-.04],[0,-1,0],'t');at(F,c,'hero')}}
// paving carried in from the street to the foot of a recessed front
const floor=(F,a,b,d)=>{set(MAT.GRANITE,[150,146,138]);const n=Math.max(1,Math.round((b-a)/5));for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n,y=GH(F,u)+.015,z=GH(F,v)+.015;B.q(F,[u,y,d],[v,z,d],[v,z,.12],[u,y,.12],[0,1,0],'t',[.45,.45,1,1])}};
// ---------------------------------------------------------------- later and plainer parts
function plain(F,a,b,n,o={}){const y1=o.top??44.6,w=(b-a)/n,f=o.f??-.25,bands=o.rows??[[30.2,33.0],[34.2,37.0],[38.2,40.8],[41.7,43.3]];at(F,(a+b)/2,'hero');stone(o.c??PORTD);if(o.brick)set(MAT.BRICK,o.brick);
  const g=Math.min(GH(F,a),GH(F,b))-.4,mat=B.m,col=B.c;big(()=>B.q(F,[a,g,f],[b,g,f],[b,y1,f],[a,y1,f],[0,0,1],'f'));
  for(let i=0;i<n;i++){const u=a+w*(i+.5),hw=w*(o.ww??.3);at(F,u,'hero');for(const[h0,h1]of bands){glass(B,F,u-hw,u+hw,h0,h1,f+.012,o.type??0,(++sd*9)&255,[70,72,70]);if(!low){at(F,u,'hi');B.m=mat;B.c=col;B.box(F,u-hw-.18,u-hw,h0-.15,h1+.2,f,f+.14,'flrtb');B.box(F,u+hw,u+hw+.18,h0-.15,h1+.2,f,f+.14,'flrtb');B.box(F,u-hw-.25,u+hw+.25,h0-.2,h0,f,f+.2,'flrtb');B.box(F,u-hw,u+hw,h1,h1+.2,f,f+.14,'fb');at(F,u,'hero')}}
    if(o.shops!==0){const s0=u-w*.42,s1=u+w*.42,G=Math.max(GH(F,s0),GH(F,s1));glass(B,F,s0,s1,G+.4,27.9,f+.02,o.shops??7,(++sd*9)&255,BRD);metal(BRD);B.box(F,s0,s1,27.9,28.5,f,f+.1,'ftb')}}
  B.m=mat;B.c=col;if(o.cor!==0){big(()=>{B.mould(F,a,b,[[f,y1-1.0],[f+.15,y1-.9],[f+.2,y1-.6],[f+.6,y1-.5],[f+.65,y1-.2],[f+.75,y1],[f-.6,y1+.05]]);B.mould(F,a,b,[[f,28.6],[f+.3,28.75],[f+.3,29.1],[f,29.2]])});B.box(F,a,b,y1,y1+1.1,f-.5,f-.05,'ft')}}
// the modern entrance on Duke Street: tall bronze-clad columns in front of a sheet of glass
function newdoor(F,a,b){at(F,(a+b)/2,'hero');const n=7,w=(b-a)/n,g=GH(F,(a+b)/2),y1=43.4,d=-3.2;stone(PORTD);big(()=>{B.box(F,a,b,y1,46.2,-4,-.2,'ftb');B.box(F,a,a+.6,g-.4,y1,d,-.2,'fr');B.box(F,b-.6,b,g-.4,y1,d,-.2,'fl')});floor(F,a,b,d-.05);for(let i=0;i<n;i++){const u=a+i*w,v=u+w;for(let k=0;k<4;k++){const h0=k?g+.1+4.9*k:g-.6,h1=Math.min(y1,g+4.9*(k+1)-.1);glass(B,F,u,v,h0,h1,d,k?4:2,(++sd*3)&255,BRD);metal();B.box(F,u,v,h1,Math.min(y1,h1+.25),d,d+.15,'ftb')}if(i){metal(BRL);B.box(F,u-.06,u+.06,g,y1,d,d+.3,'flr');const p=F.at(u,-1.2);set(MAT.PLAIN,[70,52,36]);big(()=>B.lathe(p[0],p[1],[[.5,g-.3],[.5,g+.3],[.42,g+.32],[.42,y1-.4],[.5,y1-.35],[.5,y1]],low?8:16,{F,s:u}))}}}
function block(F,s0,s1,d0,d1,h0,h1,c,m=MAT.PLAIN){const P=(s,d)=>{const q=F.at(s,d);return[q[0],q[1]]},R=[P(s0,d1),P(s1,d1),P(s1,d0),P(s0,d0)];big(()=>{for(let i=0;i<4;i++){const G=new Frame([R[i],R[(i+1)%4]]);at(F,(s0+s1)/2,'hero',(d0+d1)/2);set(m,c);B.panel(G,0,G.L,h0,h1,0)}set(MAT.LEAD,ROOF);B.poly(R,[],h1,1,ctx.triF)})}
function roofs(F,O,D){const P=[SW,SE,...BACK];B.sel(-2094,523,'hero');set(MAT.LEAD,ROOF);const In=P.map(p=>{const x=-2094,y=523;const l=Math.hypot(p[0]-x,p[1]-y);return[p[0]+(x-p[0])/l*.55,p[1]+(y-p[1])/l*.55]});big(()=>B.poly(In,[],46.5,1,ctx.triF));
  const S=[176,172,164];block(F,8,F.L-8,-34,-9,46.4,50.9,S,MAT.STUCCO);block(F,16,F.L-16,-48,-14,50.8,54.2,[150,150,148]);block(F,22,112,-78,-52,46.4,51.6,S,MAT.STUCCO);block(F,19,25.7,-12,-3,46.4,54.6,[190,182,160],MAT.STUCCO);block(F,20.4,24.6,-11.2,-3.2,54.6,56.2,[190,182,160],MAT.STUCCO);block(F,120,140,-100,-60,46.4,50.6,S,MAT.STUCCO);
  if(low)return;at(F,77,'hi',-20);for(let i=0;i<9;i++){const s=22+i*13;block(F,s,s+5,-30-(i%3)*3,-25,54.2,55.6+(i%2)*.5,[132,134,134])}
  for(let i=0;i<22;i++){const s=10+i*6.4;glass(B,F,s,s+4,47.6,50,-8.98,4,(i*31)&255,[70,72,70])}}
// flags along the parapet
function flags(F){const L=F.L,A=[1.845,...[...Array(10)].map((_,i)=>8.42+PITCH*i)],X=[...A,73.67,C0,L-73.67,...A.map(s=>L-s)].sort((p,q)=>p-q);X.forEach((s,i)=>{const p=F.at(s,-.9),H=i===12?55.4:54;B.sel(p[0],p[1],'hero');set(MAT.PLAIN,[214,212,206]);B.lathe(p[0],p[1],[[.07,46.6],[.06,50],[.035,H-.1],[.09,H-.05],[.09,H+.05],[0,H+.12]],low?4:6);const uk=i===9||i===12||i===15;if(low&&i%2)return;B.sel(p[0],p[1],low?'hero':'hi');flag(ctx,p[0],p[1],H-1.25,1.75,1.15,{az:.35+.5*Math.sin(i*2.3),...(uk?{}:{col:[238,196,22]})})});stone()}
// the river-god's head over a blank shield on each corner pier, and the street's name cut in the ledge above it
function boss(F,s,txt){const g=GH(F,s)-.3;stone();at(F,s,'hero');big(()=>B.box(F,s-1.02,s+1.02,g,28.4,-.2,0,'flr'));cast('selfhead',F,s,0,27.16,1,STONE);if(!txt)return;stone();B.box(F,s-.78,s+.78,28.72,29.24,.3,.47,'flrtb');txt.split(' ').forEach((w,i)=>{const q=ctx.txt?.(w,'serif');if(q)sign(B,F,s-.095*w.length,s+.095*w.length,29.0-i*.215,29.2-i*.215,.476,q,[112,104,90])});stone()}
export function build(c){ctx=c;B=c.B;low=!!B.low;B.R=null;B.flag=0;B.ao=1;B.emis=0;sd=3;
  const T=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],x=u[0]*v[1]-u[1]*v[0],y=u[0]*v[0]+u[1]*v[1];return Math.tan(Math.atan2(x,y)/2)};
  const kw=T(NW,SW,SE),ke=T(SW,SE,NE),res=.8,mk=(a,b,k0,k1)=>{const F=lit(new Frame([a,b],0,0),22,27,res);F.K0=k0;F.K1=k1;return F};
  const O=mk(NW,SW,0,kw),F=mk(SW,SE,kw,ke),D=mk(SE,NE,ke,0),Lo=O.L;
  front(F);side(O,x=>Lo-x);side(D,x=>x);boss(O,Lo-1.4,'ORCHARD STREET');boss(F,1.4,'OXFORD STREET');boss(F,F.L-1.4,'OXFORD STREET');boss(D,1.4,'DUKE STREET');
  plain(O,0,Lo-WR,9);newdoor(D,WR,75);plain(D,75,D.L,8,{top:45.2});
  let p=NE;for(let i=1;i<BACK.length;i++){const G=lit(new Frame([p,BACK[i]]),22,27,1.2);p=BACK[i];if(G.L>4)plain(G,0,G.L,Math.max(1,Math.round(G.L/4.2)),{top:45,brick:[150,126,98],shops:0,ww:.22,f:0,cor:0,rows:[[27,29],[30.6,32.8],[34.2,36.6],[38.2,40.4],[41.6,43.4]]});else{B.sel(G.ax,G.ay,'hero');set(MAT.BRICK,[150,126,98]);B.panel(G,0,G.L,22,45)}B.sel(G.ax,G.ay,'hero');set(MAT.BRICK,[150,126,98]);B.panel(G,0,G.L,45,46.6);B.q(G,[0,45,-.4],[G.L,45,-.4],[G.L,46.6,-.4],[0,46.6,-.4],[0,0,-1],'f');B.q(G,[0,46.6,-.4],[G.L,46.6,-.4],[G.L,46.6,0],[0,46.6,0],[0,1,0],'t')}
  roofs(F,O,D);flags(F);
  const R=[SW,SE,...BACK];R.forEach((q,i)=>{const r=R[(i+1)%R.length];ctx.colliders.push(['w',...q,...r])})}

// ---------------------------------------------------------------- the clock: plinth, ship's prow, post, two dials, little ship; the figures are castings (tools/sculpt/selfqueen.py, selftriton.py)
const LOOKG=[[.33,.185,.036,.40],[.16,.085,.02,.45],0,180],LOOKB=[[.011,.016,.066,.42],[.020,.019,.024,.50],0,235],LOOKW=[[.016,.013,.011,.43],[.008,.007,.006,.4],0,190];
const UP=.2,rise=(B,u)=>new Proxy(B,{get:(o,k)=>k==='q'?(F,a,b,c,d,...r)=>o.q(F,...[a,b,c,d].map(v=>[v[0],v[1]+u,v[2]]),...r):k==='box'?(F,a,b,y0,y1,...r)=>o.box(F,a,b,y0+u,y1+u,...r):k==='lathe'?(x,y,p,...r)=>o.lathe(x,y,p.map(v=>[v[0],v[1]+u]),...r):typeof o[k]==='function'?o[k].bind(o):o[k],set:(o,k,v)=>(o[k]=v,true)});
const group=(F,c)=>clock(F,c,rise(B,UP));
function clock(F,c,B){const q=(a,b2,c2,d,n,p)=>B.q(F,a,b2,c2,d,n,p);at(F,c,'hero');stone([176,172,160]);
  big(()=>{B.box(F,c-1.26,c+1.26,HB-.5,29.66,-1.3,.38,'flrt');B.box(F,c-.95,c+.95,29.66,29.96,-1.2,.26,'flrt');B.box(F,c-.52,c+.52,29.9,30.22,-1.1,.34,'flrt');for(const e of[-1,1]){const[u,v]=e<0?[c-2.55,c-1.26]:[c+1.26,c+2.55];B.box(F,u,v,HB-.7,29.36,-1.0,.34,'flrt')}});
  if(!low){at(F,c,'hi');for(const e of[-1,1])for(let k=0;k<4;k++){const s0=c+e*(1.44+k*.31),y=29.36,r=.11,n=9;let p=null;for(let i=0;i<=n;i++){const a=i/n*5.2-.4,rr=r*(1-.11*i),P=[s0-e*Math.cos(a)*rr,y+.02+Math.sin(a)*rr];if(p){const nx=Math.cos(a-.3)*-e,ny=Math.sin(a-.3);B.q(F,[p[0],p[1],0],[P[0],P[1],0],[P[0],P[1],.38],[p[0],p[1],.38],[nx,ny,0],'t');B.q(F,[p[0],p[1],.38],[P[0],P[1],.38],[s0+(P[0]-s0)*.62,y+.02+(P[1]-y-.02)*.62,.38],[s0+(p[0]-s0)*.62,y+.02+(p[1]-y-.02)*.62,.38],[0,0,1],'f')}p=P}}at(F,c,'hero')}
  // the stem: a band that climbs from under the ledge, leans out and rolls over into a scroll with fruit in its eye
  set(MAT.PLAIN,[168,164,152]);const ed=1.70,eh=29.72,sp=(a,r)=>[ed+Math.cos(a)*r,eh+Math.sin(a)*r],S=[[1.02,28.58],[1.13,28.72],[1.30,28.88],[1.52,29.05],[1.74,29.22],[1.91,29.40]],nS=low?6:11;for(let i=0;i<=nS;i++)S.push(sp(-.42+i/nS*4.5,.335-.10*Math.max(0,i/nS-.35)));
  const wi=i=>.075+.075*Math.min(1,i/6),th=i=>i<6?.13:Math.max(.05,.11-.06*(i-6)/nS),dir=i=>{const a=S[Math.max(0,i-1)],b2=S[Math.min(S.length-1,i+1)],l=Math.hypot(b2[0]-a[0],b2[1]-a[1]);return[(b2[0]-a[0])/l,(b2[1]-a[1])/l]},inn=i=>{const[u,v]=dir(i);return[S[i][0]-v*th(i),S[i][1]+u*th(i)]};
  for(let i=0;i<S.length-1;i++){const a=S[i],b2=S[i+1],w=wi(i),w1=wi(i+1),A=inn(i),C=inn(i+1),[u,v]=dir(i),n=[0,-u,v];q([c-w,a[1],a[0]],[c+w,a[1],a[0]],[c+w1,b2[1],b2[0]],[c-w1,b2[1],b2[0]],n,'f');for(const e of[-1,1]){q([c+e*w,a[1],a[0]],[c+e*w1,b2[1],b2[0]],[c+e*w1,C[1],C[0]],[c+e*w,A[1],A[0]],[e,0,0],'s');q([c+e*w,A[1],A[0]],[c+e*w1,C[1],C[0]],[c+e*(w1-.05),C[1],C[0]],[c+e*(w-.05),A[1],A[0]],[0,u,-v],'t')}}
  for(const e of[-1,1]){for(let i=5;i<S.length-1;i++){const A=inn(i),C=inn(i+1),x=c+e*(wi(i)-.05);q([x,eh,ed],[x,A[1],A[0]],[x,C[1],C[0]],[x,eh,ed],[e,0,0],'s')}
    // the bow: hollow cheeks running back from the stem to the plinth, with a fluted rail
    const N=low?4:8,J=[1.44,29.68],rail=u=>[J[0]-1.14*u,J[1]+.28*Math.min(1,u*1.15)**.8,.17+.36*u**.7],foot=u=>{const k=(1-u)*5,i=Math.min(4,Math.floor(k)),f=k-i,A=inn(i),C=inn(i+1);return[A[0]+(C[0]-A[0])*f,A[1]+(C[1]-A[1])*f,wi(k)-.02]},back=.38,pt=(u,v)=>{const A=rail(u),C=foot(u),g=.12*v+.88*v**2.4,D=C[0]+(A[0]-C[0])*v;return[c+e*(C[2]+(A[2]-C[2])*g),C[1]+(A[1]-C[1])*v,Math.max(back-.1,D)]},V=low?[0,.5,1]:[0,.2,.4,.6,.8,1];
    for(let i=0;i<N;i++)for(let j=0;j<V.length-1;j++){const P0=pt(i/N,V[j]),P1=pt((i+1)/N,V[j]),P2=pt((i+1)/N,V[j+1]),P3=pt(i/N,V[j+1]),x=[P2[0]-P0[0],P2[1]-P0[1],P2[2]-P0[2]],y=[P3[0]-P1[0],P3[1]-P1[1],P3[2]-P1[2]];let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);if(n[0]*e<0)n=n.map(v=>-v);q(P0,P1,P2,P3,n,'s')}
    for(let i=0;i<N;i++){const A=rail(i/N),C=rail((i+1)/N);q([c,A[1]+.02,A[0]],[c,C[1]+.02,C[0]],[c+e*(C[2]+.03),C[1]+.02,C[0]],[c+e*(A[2]+.03),A[1]+.02,A[0]],[0,1,0],'t');q([c+e*(A[2]+.03),A[1]-.09,A[0]],[c+e*(C[2]+.03),C[1]-.09,C[0]],[c+e*(C[2]+.03),C[1]+.02,C[0]],[c+e*(A[2]+.03),A[1]+.02,A[0]],[e*.85,0,.5],'s');q([c+e*A[2],A[1]-.11,A[0]],[c+e*C[2],C[1]-.11,C[0]],[c+e*(C[2]+.03),C[1]-.09,C[0]],[c+e*(A[2]+.03),A[1]-.09,A[0]],[e*.4,-.9,0],'s')}
    if(low)continue;at(F,c,'hi');for(let i=0;i<26;i++){const A=rail((i+.5)/26),x=c+e*(A[2]+.032);q([x,A[1]-.075,A[0]-.011],[x,A[1]-.075,A[0]+.011],[x,A[1]+.005,A[0]+.011],[x,A[1]+.005,A[0]-.011],[e*.3,0,-.9],'s')}
    {const A=rail(0),G=F.at(c+e*(A[2]-.01),A[0]+.01);B.lathe(G[0],G[1],[[.0,A[1]-.16],[.055,A[1]-.15],[.05,A[1]-.02],[.075,A[1]+.0],[.075,A[1]+.05],[0,A[1]+.055]],8)}
    for(let i=0;i<8;i++){const a=i*.82,rr=i?.10:0,G=F.at(c+e*(wi(9)-.045),ed+Math.cos(a)*rr),y=eh+Math.sin(a)*rr;B.lathe(G[0],G[1],[[0,y-.055],[.045,y-.03],[.055,y],[.04,y+.035],[0,y+.055]],6)}at(F,c,'hero')}
  // the bronze post
  const dk=-.53,dc=-.06,Z=.68;metal(BR);const pst=(y0,y1,r0,r1)=>{for(const e of[-1,1]){q([c+e*r0,y0,dk-r0],[c+e*r0,y0,dk+r0],[c+e*r1,y1,dk+r1],[c+e*r1,y1,dk-r1],[e,0,0],'s')}for(const e of[-1,1])q([c-r0,y0,dk+e*r0],[c+r0,y0,dk+e*r0],[c+r1,y1,dk+e*r1],[c-r1,y1,dk+e*r1],[0,0,e],'f')};
  pst(30.22,30.32,.27,.27);pst(30.32,30.46,.24,.18);pst(30.46,32.3,.17,.245);pst(32.3,32.44,.30,.34);if(!low){at(F,c,'hi');metal(BRL);for(const e of[-1,1])for(let j=0;j<12;j++)for(let i=0;i<3;i++){const y=30.62+j*.14,r=.17+.075*(y-30.46)/1.84;for(const[f,g]of[[1,0],[0,1]]){if(g&&e<0)continue;const u=-.09+i*.075,v=u+.035,m=(a,y)=>f?[c+e*(r+.014),y,dk+a]:[c+a,y,dk+r+.014];B.q(F,m(u,y),m(v,y),m(v,y+.1),m(u,y+.1),f?[e,0,0]:[0,0,1],'s')}}at(F,c,'hero')}
  // two round dials set at an angle, their edges meeting over her head
  const H=33.47,R=.68,N=low?16:36;for(const e of[-1,1]){const A=e*1.15,nx=Math.sin(A),nd=Math.cos(A),P=(u,x)=>F.at(c+nx*(.37+x)+nd*u,dc+nd*(.37+x)-nx*u),a=P(-R,0),b2=P(R,0);let G=new Frame([[a[0],a[1]],[b2[0],b2[1]]]);if((G.nx*(F.tx*nx+F.nx*nd)+G.ny*(F.ty*nx+F.ny*nd))<0)G=new Frame([[b2[0],b2[1]],[a[0],a[1]]]);G.R=null;const pt=(r,t)=>[R+Math.sin(t)*r*Z,H+Math.cos(t)*r*Z],ring=(r0,r1,d0,d1,col,nn,em=0)=>{metal(col);B.emis=em;for(let i=0;i<N;i++){const t=i*2*Math.PI/N,t2=(i+1)*2*Math.PI/N,f=(r,t,d)=>{const p=pt(r,t);return[p[0],p[1],d]},m=(t+t2)/2;B.q(G,f(r0,t,d0),f(r0,t2,d0),f(r1,t2,d1),f(r1,t,d1),nn===1?[Math.sin(m),Math.cos(m),0]:nn===-1?[-Math.sin(m),-Math.cos(m),0]:[0,0,1],nn?'s':'f')}B.emis=0};
    for(let k=0;k<1;k++){const C=[[178,160,88],[200,182,112],[160,150,86],[190,172,104]];for(let i=0;i<N;i++){const t=i*2*Math.PI/N,t2=t+2*Math.PI/N,o2=pt(0,0),p=pt(.68,t),r2=pt(.68,t2);metal(C[(i*7)%4]);B.emis=12;B.q(G,[...o2,.02],[...p,.02],[...r2,.02],[...o2,.02],[0,0,1],'f');B.emis=0}}
    ring(.68,.92,.03,.03,[172,156,92],0,8);ring(.66,.70,.05,.05,[122,90,36],0);ring(.92,1.0,.07,.07,[84,66,40],0);ring(.92,.92,.03,.07,[120,92,42],-1);ring(1.0,1.0,-.20,.07,[74,64,46],1);ring(1.0,.93,-.20,-.36,BR,1);
    if(low)continue;at(F,c,'hi');const blue=[22,26,96],bar=(t,x0,y0,x1,y1,w2,d)=>{const f=(x,y)=>{const ct=Math.cos(t),st=Math.sin(t);return[R+(y*st+x*ct)*Z,H+(y*ct-x*st)*Z,d]},l=Math.hypot(x1-x0,y1-y0),ox=-(y1-y0)/l*w2,oy=(x1-x0)/l*w2;B.q(G,f(x0-ox,y0-oy),f(x1-ox,y1-oy),f(x1+ox,y1+oy),f(x0+ox,y0+oy),[0,0,1],'f')},NUM=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];metal(blue);
    NUM.forEach((s,i)=>{const t=i*Math.PI/6,W={I:.05,V:.10,X:.10},tot=[...s].reduce((p,k)=>p+W[k],0);let x=-tot/2;for(const k of s){const w2=W[k],m=x+w2/2;if(k==='I')bar(t,m,.70,m,.91,.022,.06);else if(k==='V'){bar(t,m-.035,.90,m,.71,.024,.06);bar(t,m+.035,.90,m,.71,.014,.06)}else{bar(t,m-.035,.90,m+.035,.71,.024,.06);bar(t,m+.035,.90,m-.035,.71,.014,.06)}x+=w2}bar(t,-tot/2,.705,tot/2,.705,.008,.061);bar(t,-tot/2,.905,tot/2,.905,.008,.061)});
    const hnd=(t,l,w2)=>{bar(t,0,-.12,0,l*.8,w2*.45,.085);bar(t,0,l*.36,0,l*.62,w2*1.25,.087);bar(t,0,l*.76,0,l,w2*.7,.086);bar(t,0,-.05,0,.05,w2*1.5,.088)};hnd(1.02,.46,.05);hnd(3.85,.64,.042);at(F,c,'hero')}
  // what binds them, and the ship on top
  metal(BR);B.box(F,c-.10,c+.10,32.84,34.14,dc-.3,dc+.62,'lrtbf');B.box(F,c-.19,c+.19,34.08,34.18,dc-.25,dc+.4,'flrt');B.box(F,c-.24,c+.24,32.44,32.9,dk-.22,dc+.22,'flrtb');if(!low){at(F,c,'hi');metal(BRL);for(let i=0;i<11;i++)stud(F,c+(i&1?.045:-.045),32.94+UP+i*.105,.05,.06,dc+.62)}at(F,c,'hero');metal(BR)
  {const st=[[-.34,.04,.30],[-.22,.12,.23],[0,.14,.15],[.2,.11,.18],[.38,.02,.29]],y=34.18;metal(BR);for(let i=0;i<4;i++){const[d0,w0,h0]=st[i],[d1,w1,h1]=st[i+1];for(const e of[-1,1]){q([c+e*.03,y,dc+d0*.7],[c+e*.03,y,dc+d1*.7],[c+e*w1,y+h1,dc+d1],[c+e*w0,y+h0,dc+d0],[e*.9,-.3,0],'s')}q([c-w0,y+h0-.03,dc+d0],[c+w0,y+h0-.03,dc+d0],[c+w1,y+h1-.03,dc+d1],[c-w1,y+h1-.03,dc+d1],[0,1,0],'t')}
    if(!low){at(F,c,'hi');for(const[x,hh]of[[-.14,.86],[.13,.74]]){const p=F.at(c,dc+x);B.lathe(p[0],p[1],[[.022,y+.2],[.016,y+hh]],5);B.lathe(p[0],p[1],[[.02,y+hh-.10],[.05,y+hh-.05],[.055,y+hh-.035],[0,y+hh-.035]],6);metal([92,90,84]);for(const[y0,y1,w2,bl]of[[.25,.46,.17,.09],[.49,hh-.14,.11,.06]]){const k=(u,v)=>[c+u*w2*(1.1-.2*v),y+y0+(y1-y0)*v,dc+x+.02+bl*Math.sin(v*Math.PI)*(1-.5*u*u)];for(const i of[-1,-.5,0,.5])for(let j=0;j<3;j++)for(const n of[1,-1])q(k(i,j/3),k(i+.5,j/3),k(i+.5,(j+1)/3),k(i,(j+1)/3),[0,0,n],'f')}metal(BR)}}}
  const fig=(k,s,d,h,hd,sc,look)=>{const p=F.at(s,d);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h,hd,s:sc,look})},hd=HD(F);
  for(const[k,l]of[['selfqg',LOOKG],['selfqb',LOOKB],['selfqc',LOOKW]])fig(k,c-.02,.98,29.86+UP,hd,1.64,l);fig('selfqw',c-.02,.90,30.38,hd,1.47,LOOKW);
  fig('selftria',c-1.78,-.12,29.44,hd-58,1.52,BRONZE);fig('selftrib',c+1.78,-.12,29.44,hd+58,1.52,BRONZE);fig('selfgirls',c,-.58,30.12,hd,1.38,BRONZE);
  // a gilt crescent in each triton's ring
  if(!low){at(F,c,'hi');metal([176,128,40]);const A=58*Math.PI/180,z=.39*1.52,y=29.44-UP+.687*1.52,R=.200,n=9;for(const e of[-1,1])for(const o of[-.045,.045]){const s0=c+e*1.78-e*(Math.sin(A)*z+Math.cos(A)*o),d0=-.12+Math.cos(A)*z-Math.sin(A)*o,pt=(r,a,k)=>{const u=Math.cos(a)*r+k;return[s0-e*Math.sin(A)*u,y+Math.sin(a)*r,d0+Math.cos(A)*u]};for(let i=0;i<n;i++){const a=Math.PI*(.5+1.25*(i/n-.5)+.5)-.3,b=Math.PI*(.5+1.25*((i+1)/n-.5)+.5)-.3;for(const f of[1,-1])q(pt(R,a,0),pt(R,b,0),pt(R*.84,b,R*.22),pt(R*.84,a,R*.22),[e*Math.cos(A)*f,0,Math.sin(A)*f],'f')}}at(F,c,'hero')}
}
