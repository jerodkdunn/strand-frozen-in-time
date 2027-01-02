// Tools shared by the South Bank theatres: board-marked concrete in flat boards, terraces with parapets and coffered undersides, glazed foyers, tube rails, flights of steps, painted walls.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{glass,sign}from'./facade.js?v=4d62eca2';
import{Kit,LM0}from'./lm_bbc_kit.js?v=4d62eca2';
export{MAT,Frame,glass,sign,LM0};
export const CONC=[121,118,110],CONL=[134,131,123],COND=[104,100,91],COFF=[116,113,106],DARK=[34,35,37],BRONZE=[58,52,46],WHITE=[232,232,228],STEEL=Object.assign([176,178,180],{mt:.7}),PAVE=[152,148,140],BLACK=[22,22,24];
const h1=(a,b=0)=>{let t=Math.imul((a*374761393+b*668265263)|0,1274126177);t^=t>>>13;t=Math.imul(t,1103515245);t^=t>>>16;return(t>>>0)/4294967296};
export{h1};
export class SB extends Kit{
  constructor(ctx,ox,oy,deg){super(ctx);this.ox=ox;this.oy=oy;const t=deg*Math.PI/180;this.cs=Math.cos(t);this.sn=Math.sin(t)}
  // plan coordinates: a along the river (down-stream), b away from it
  at(a,b){return[this.ox+a*this.cs+b*this.sn,this.oy+a*this.sn-b*this.cs]}
  P(L){return L.map(p=>this.at(p[0],p[1]))}
  // closed plan turned so that the outside is on the right hand
  ring(L){const p=this.P(L);let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return s<0?{p:p.reverse(),L:[...L].reverse()}:{p,L:[...L]}}
  // plan inset by d, corners mitred
  inset(L,d){const{L:Q}=this.ring(L),n=Q.length,nr=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/l,-(b[0]-a[0])/l]},o=[];
    for(let i=0;i<n;i++){const u=nr(Q[(i+n-1)%n],Q[i]),v=nr(Q[i],Q[(i+1)%n]),k=Math.max(.3,1+u[0]*v[0]+u[1]*v[1]);o.push([Q[i][0]+(u[0]+v[0])/k*d,Q[i][1]+(u[1]+v[1])/k*d])}return o} // (a,b) is a mirrored frame: right of travel is inward here
  F(a0,b0,a1,b1){return this.bare([this.at(a0,b0),this.at(a1,b1)])} // face looks to the right when walking from first to second on the ground
  selAt(a,b,k){const p=this.at(a,b);this.B.sel(p[0],p[1],k)}
  // concrete cast against flat boards: the board texture turned on its side
  hb(F,s0,s1,y0,y1,d=0,ao=null){if(s1-s0<.004||y1-y0<.004)return;const B=this.B,br=F.breaks(s0,s1),A=ao||[1,1,1,1];for(let i=0;i<br.length-1;i++){const a=br[i],b=br[i+1],v=[[a,y0],[b,y0],[b,y1],[a,y1]].map((p,k)=>B.fv(F,p[0],p[1],d,0,0,1,p[1],p[0],A[k]));B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}}
  // real boards, each a few millimetres out of line with its neighbours, for walls one can walk up to
  planks(F,s0,s1,y0,y1,d=0,c=CONC,seed=1){if(this.low)return;const B=this.B,o=[B.kind,B.m,B.c,B.flag];const p=F.at((s0+s1)/2,0);B.sel(p[0],p[1],'hi');const bh=.15,n=Math.max(1,Math.round((y1-y0)/bh)),H=(y1-y0)/n;
    for(let j=0;j<n;j++){let s=s0,k=0;while(s<s1-.05){let l=2.2+h1(seed*31+j,k)*2.6;if(s+l>s1-.8)l=s1-s;const e=d+.004+h1(seed*17+j,k+9)*.011,q=.95+.1*h1(seed*7+j,k+3),a=y0+j*H+.003,b=a+H-.006;this.m(MAT.CONCRETE,c,q);const t=s+.004,z=s+l-.004;this.hb(F,t,z,a,b,e);B.q(F,[t,b,e],[z,b,e],[z,b,d],[t,b,d],[0,1,0],'t',[.9,.9,.6,.6]);B.q(F,[t,a,d],[z,a,d],[z,a,e],[t,a,e],[0,-1,0],'t',[.4,.4,.5,.5]);s+=l;k++}}
    B.sel(p[0],p[1],o[0]);B.m=o[1];B.c=o[2];B.flag=o[3]}
  // ground under and beside a building, a hand below the map's own paving, so no gap is left where the map stops short of a wall
  apron(a0,a1,b0,b1,st=6,skip=null){const{B,ctx}=this,na=Math.ceil((a1-a0)/st),nb=Math.ceil((b1-b0)/st),z=(a,b)=>[...this.at(a,b),ctx.raw(...this.at(a,b))-.09];this.m(MAT.SLABS,[132,126,116]);for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const u=a0+(a1-a0)*i/na,v=a0+(a1-a0)*(i+1)/na,p=b0+(b1-b0)*j/nb,q=b0+(b1-b0)*(j+1)/nb;if(skip&&skip((u+v)/2,(p+q)/2))continue;this.selAt((u+v)/2,(p+q)/2,'hero');this.face([z(u,p),z(v,p),z(v,q),z(u,q)],[0,0,1])}}
  // casting joints on tall walls: a dark line between lifts, a faint one between panels
  joints(F,s0,s1,y0,y1,dv=4.8,dh=1.25,c=COND){if(this.low)return;const was=[this.B.m,this.B.c,this.B.flag];if(s1-s0>9&&y1-y0>9){const B=this.B,n=Math.round((s1-s0)/dv);this.m(MAT.PLAIN,c,.86);for(let i=1;i<n;i++){const s=s0+(s1-s0)*i/n;B.panel(F,s-.03,s+.03,y0,y1,.014)}for(let y=y0+5;y<y1-2;y+=5)B.panel(F,s0,s1,y-.02,y+.02,.014)}const B=this.B,p=F.at((s0+s1)/2,0),k=B.kind;B.sel(p[0],p[1],'hi');this.m(MAT.PLAIN,c,.8);const nv=Math.max(1,Math.round((s1-s0)/dv)),nh=Math.max(1,Math.round((y1-y0)/dh));
    for(let i=1;i<nv;i++){const s=s0+(s1-s0)*i/nv;B.box(F,s-.018,s+.018,y0,y1,0,.012,'flr')}for(let j=1;j<nh;j++){const y=y0+(y1-y0)*j/nh;B.box(F,s0,s1,y-.008,y+.008,0,.008,'ft')}B.sel(p[0],p[1],k);[B.m,B.c,B.flag]=was}
  // upright mass on a closed plan; o.skip sides, o.top lid
  mass(L,y0,y1,o={}){const{p}=this.ring(L),n=p.length;const sk=o.skip||[];const fs=[];for(let i=0;i<n;i++){const F=this.bare([p[i],p[(i+1)%n]]);fs.push(F);if(sk.includes(i))continue;if(o.v)this.B.panel(F,0,F.L,y0,y1);else this.hb(F,0,F.L,y0,y1);if(o.j)this.joints(F,0,F.L,y0,y1,o.j[0],o.j[1])}
    if(o.top!==0){const c=this.B.c,m=this.B.m;if(o.roof)this.m(...o.roof);this.flat(p,y1);this.m(m,c)}if(o.bot)this.flat(p,y0,-1);return fs}
  // one stratum: parapet round the plan from bot to top, floor inside, underside with coffers. o.open: indices of sides that carry no parapet; o.t thickness; o.fl floor level; o.hole plan of a hole in floor and soffit
  stratum(L,bot,top,o={}){const{p,L:Q}=this.ring(L),n=p.length,t=o.t??.34,fl=o.fl??top-1.1,c=o.c||CONC,op=o.open||[],B=this.B;const I=this.ring(this.inset(L,t));const ip=I.p;const C=p.reduce((s,q)=>[s[0]+q[0]/n,s[1]+q[1]/n],[0,0]);B.sel(C[0],C[1],'hero');
    // match inner ring start
    let k0=0,bd=1e9;for(let k=0;k<n;k++){const d=Math.hypot(ip[k][0]-p[0][0],ip[k][1]-p[0][1]);if(d<bd){bd=d;k0=k}}const q=i=>ip[(i+k0)%n];
    for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],F=this.bare([a,b]);this.m(MAT.CONCRETE,c);if(op.includes(i)){this.hb(F,0,F.L,bot,fl);continue}this.hb(F,0,F.L,bot,top);const G=this.bare([q(i+1),q(i)]);this.m(MAT.CONCRETE,c,.97);this.hb(G,0,G.L,fl,top);this.m(MAT.CONCRETE,CONL);this.face([[...a,top],[...b,top],[...q(i+1),top],[...q(i),top]],[0,0,1]);
      if(o.rail&&!this.low){const R=this.bare([a,b]);B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hi');this.tube(R,.1,R.L-.1,top+.24,-t/2,.05,[top],o.railc||WHITE);B.sel(C[0],C[1],'hero')}
      if(o.j&&!this.low)this.joints(F,0,F.L,bot,top,o.j,9)}
    const H=(o.hole||[]).map(h=>this.P(h));
    this.m(o.fm??MAT.SLABS,o.fc||PAVE);this.flat(p,fl,1,H);this.m(MAT.CONCRETE,COFF);this.flat(p,bot,-1,H);if(o.cof!==0&&!this.low)this.coffer(Q,bot,o.cof||1.8,o.cl||5.5);if(o.cap)o.cap(p)}
  // coffers: two crossing sets of ribs at 45 degrees hung below the soffit, as deep as cl metres in from the edge
  coffer(Q,y,st,cl){const B=this.B,n=Q.length,C=Q.reduce((s,q)=>[s[0]+q[0]/n,s[1]+q[1]/n],[0,0]);this.m(MAT.CONCRETE,CONC,.86);const ins=this.inset(Q,.35),seg=(u)=>{ // lines a*cos+b*sin = k
      const out=[],pr=Q.map(q=>q[0]*u[0]+q[1]*u[1]),lo=Math.min(...pr),hi=Math.max(...pr);for(let k=Math.ceil(lo/st)*st+.01;k<hi;k+=st){const X=[];for(let i=0;i<n;i++){const A=ins[i],D=ins[(i+1)%n],a=A[0]*u[0]+A[1]*u[1]-k,b=D[0]*u[0]+D[1]*u[1]-k;if(a*b<0){const t=a/(a-b);X.push([A[0]+(D[0]-A[0])*t,A[1]+(D[1]-A[1])*t])}}X.sort((p,q)=>(p[0]-q[0])*-u[1]+(p[1]-q[1])*u[0]);for(let i=0;i+1<X.length;i+=2)out.push([X[i],X[i+1]])}return out};
    for(const u of[[Math.SQRT1_2,Math.SQRT1_2],[Math.SQRT1_2,-Math.SQRT1_2]])for(const[a,b]of seg(u)){const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.5)continue;const cut=L>cl*2?[[a,[a[0]+(b[0]-a[0])*cl/L,a[1]+(b[1]-a[1])*cl/L]],[[b[0]+(a[0]-b[0])*cl/L,b[1]+(a[1]-b[1])*cl/L],b]]:[[a,b]];for(const[c,d]of cut){const m=this.at((c[0]+d[0])/2,(c[1]+d[1])/2);B.sel(m[0],m[1],'hi');for(const F of[this.F(...c,...d),this.F(...d,...c)])B.box(F,0,F.L,y-.3,y,-.09,.09,'f');const F=this.F(...c,...d);B.box(F,0,F.L,y-.3,y,-.09,.09,'b')}}
    B.sel(...this.at(C[0],C[1]),'hero')}
  // tube rail: a top tube at y, mid tubes, posts from floor
  tube(F,s0,s1,y,d,w,mids,c=WHITE,o={}){const B=this.B;this.m(MAT.PLAIN,c);const e=w/2;B.box(F,s0,s1,y-e,y+e,d-e,d+e,'ftblr');const K=this.B;const G=null;B.q(F,[s0,y-e,d-e],[s1,y-e,d-e],[s1,y+e,d-e],[s0,y+e,d-e],[0,0,-1]);const n=Math.max(1,Math.ceil((s1-s0)/(o.st||1.8)));const y0=Array.isArray(mids)?mids[0]:mids;for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;B.box(F,s-e*.8,s+e*.8,y0,y-e,d-e*.8,d+e*.8,'flr');B.q(F,[s-e*.8,y0,d-e*.8],[s+e*.8,y0,d-e*.8],[s+e*.8,y-e,d-e*.8],[s-e*.8,y-e,d-e*.8],[0,0,-1])}
    for(const m of(o.mid||[])){B.box(F,s0,s1,m-e*.7,m+e*.7,d-e*.7,d+e*.7,'ftb');B.q(F,[s0,m-e*.7,d-e*.7],[s1,m-e*.7,d-e*.7],[s1,m+e*.7,d-e*.7],[s0,m+e*.7,d-e*.7],[0,0,-1])}}
  railing(a0,b0,a1,b1,fl,o={}){const F=this.F(a0,b0,a1,b1),p=F.at(F.L/2,0);this.B.sel(p[0],p[1],'hi');if(this.low&&!o.low)return F;this.tube(F,0,F.L,fl+(o.h||1.05),0,.05,[fl],o.c||WHITE,{mid:(o.n===0?[]:[.3,.62].map(v=>fl+v)),st:o.st});return F}
  // glazed wall: a grid of mullions and panes along a frame
  // clear sheet glass one can see through from both sides
  clear(F,s0,s1,y0,y1,d,c=[112,150,142]){const B=this.B,M=B.M;this.m(MAT.PLAIN,c);B.flag=13;B.M=B.mesh('clear');B.panel(F,s0,s1,y0,y1,d);B.M=M;B.flag=0}
  // glass balustrade with a steel rail
  gbal(a0,b0,a1,b1,y,o={}){const{B,low}=this,F=this.F(a0,b0,a1,b1),n=Math.max(1,Math.round(F.L/1.5)),m=F.at(F.L/2,0),h=o.h||1.12;B.sel(m[0],m[1],'hero');this.clear(F,0,F.L,y+.04,y+h-.04,-.05,o.c);if(!low){B.sel(m[0],m[1],'hi');this.m(MAT.METAL,STEEL);B.box(F,0,F.L,y+h-.04,y+h+.02,-.09,-.01,'ftbk');for(let i=0;i<=n;i++){const s=F.L*i/n;B.box(F,Math.max(0,s-.022),Math.min(F.L,s+.022),y,y+h-.04,-.11,-.055,'flrk')}}
    this.ctx.colliders.push(['w',...this.at(a0,b0),...this.at(a1,b1)])}
  glaze(F,s0,s1,y0,y1,d,o={}){const B=this.B,w=o.w||1.5,rows=o.rows||[1],n=Math.max(1,Math.round((s1-s0)/w)),W=(s1-s0)/n,c=o.c||BRONZE,x=o.x??.12,mw=o.mw??.06,H=y1-y0;const p=F.at((s0+s1)/2,0);let y=y0;const cum=[0];for(const r of rows)cum.push(cum[cum.length-1]+r);const T=cum[cum.length-1];
    const big=this.low?Math.max(1,Math.round(n/3)):n,WB=(s1-s0)/big;
    for(let j=0;j<rows.length;j++){const a=y0+H*cum[j]/T,b=y0+H*cum[j+1]/T;for(let i=0;i<big;i++){if(o.skip?.(i,j))continue;glass(B,F,s0+i*WB,s0+(i+1)*WB,a,b,d,(o.ty??[2,3][j>0?1:0]),(o.seed||7)+(o.same?0:i*3+j*29)&255,c)}}
    this.m(MAT.PLAIN,c);if(!this.low){const k=B.kind;B.sel(p[0],p[1],o.kind||'hi');for(let i=0;i<=n;i++){const s=s0+i*W;B.box(F,Math.max(s0,s-mw/2),Math.min(s1,s+mw/2),y0,y1,d,d+x,'flr')}for(let j=0;j<=rows.length;j++){const a=y0+H*cum[j]/T;B.box(F,s0,s1,Math.max(y0,a-.04),Math.min(y1,a+.04),d,d+x*.7,'ftb')}B.sel(p[0],p[1],k)}}
  // blade pier, square to its frame
  pier(a,b,w,dp,y0,y1,rot=0,c=CONC){const t=rot*Math.PI/180,u=[Math.cos(t),Math.sin(t)],v=[-u[1],u[0]],q=(i,j)=>[a+u[0]*w/2*i+v[0]*dp/2*j,b+u[1]*w/2*i+v[1]*dp/2*j];this.m(MAT.CONCRETE,c);this.mass([q(-1,-1),q(1,-1),q(1,1),q(-1,1)],y0,y1,{top:0,v:1})}
  // straight flight from (a0,b0,y0) up to (a1,b1,y1), w wide to the right of the way up
  flight(a0,b0,y0,a1,b1,y1,w,o={}){const A=this.at(a0,b0),Z=this.at(a1,b1),L=Math.hypot(Z[0]-A[0],Z[1]-A[1]),u=[(Z[0]-A[0])/L,(Z[1]-A[1])/L],v=[u[1],-u[0]],n=this.low?Math.max(1,Math.round((y1-y0)/.9)):Math.max(1,Math.round((y1-y0)/.16)),B=this.B;const X=(s,d)=>[A[0]+u[0]*s+v[0]*d,A[1]+u[1]*s+v[1]*d];B.sel(...X(L/2,w/2),o.kind||'hero');const H=(y1-y0)/n,S=L/n;const c=o.c||CONC;this.m(o.mat??MAT.CONCRETE,c);
    for(let i=0;i<n;i++){const y=y0+i*H,s=i*S;this.face([[...X(s,0),y],[...X(s,w),y],[...X(s,w),y+H],[...X(s,0),y+H]],[-u[0],-u[1],0]);this.face([[...X(s,0),y+H],[...X(s,w),y+H],[...X(s+S,w),y+H],[...X(s+S,0),y+H]],[0,0,1])}
    const th=o.th??.35;if(o.solid){for(const[d,k]of[[0,-1],[w,1]]){this.face([[...X(0,d),o.solid],[...X(L,d),o.solid],[...X(L,d),y1],[...X(0,d),y0+H]],[v[0]*k,v[1]*k,0])}}else{this.face([[...X(0,0),y0-th],[...X(0,w),y0-th],[...X(L,w),y1-th],[...X(L,0),y1-th]],[0,0,-1],{ao:.6});for(const[d,k]of[[0,-1],[w,1]])this.face([[...X(0,d),y0-th],[...X(L,d),y1-th],[...X(L,d),y1],[...X(0,d),y0+H]],[v[0]*k,v[1]*k,0])}
    // solid sloping parapets either side
    for(const[d,k]of(o.par||[])){const t=.2,ph=o.ph||1.0;for(const[e,g]of[[d,-1],[d+t,1]])this.face([[...X(0,e),y0-(o.solid?y0-o.solid:th)],[...X(L,e),y1-(o.solid?y1-o.solid:th)],[...X(L,e),y1+ph],[...X(0,e),y0+ph]],[v[0]*g,v[1]*g,0]);this.face([[...X(0,d),y0+ph],[...X(0,d+t),y0+ph],[...X(L,d+t),y1+ph],[...X(L,d),y1+ph]],[0,0,1]);this.face([[...X(0,d),y0-th],[...X(0,d+t),y0-th],[...X(0,d+t),y0+ph],[...X(0,d),y0+ph]],[-u[0],-u[1],0])}
    if(!this.low)for(const d of(o.rail||[])){B.sel(...X(L/2,w/2),'hi');this.m(MAT.PLAIN,o.rc||WHITE);this.rod([...X(0,d),y0+1],[...X(L,d),y1+1],.05);this.rod([...X(0,d),y0+.55],[...X(L,d),y1+.55],.035);const m=Math.max(1,Math.round(L/1.6));for(let i=0;i<=m;i++){const s=L*i/m,y=y0+(y1-y0)*i/m;this.rod([...X(s,d),y],[...X(s,d),y+1],.045)}}}
  text(F,c,y,h,d,t,font,col,o={}){const q=this.ctx.txt(t,font);if(!q)return 0;let w=q.w/64*h;const k=o.max?Math.min(1,o.max/w):1;w*=k;const H=h*k;const s=o.left?c:c-w/2;sign(this.B,F,s,s+w,y-H/2,y+H/2,d,q,col);return w}
  // flat-topped figure filled with colour a hair in front of a wall: pts in wall coordinates
  paint(F,pts,d,c){const B=this.B;this.m(MAT.PLAIN,c);const v=pts.map(p=>B.fv(F,p[0],p[1],d,0,0,1,p[0],p[1],1));for(const t of this.ctx.triF(pts.map(p=>[p[0],p[1]]),[]))B.tri(v[t[0]],v[t[1]],v[t[2]])}
  wallc(a0,b0,a1,b1){this.ctx.colliders.push(['w',...this.at(a0,b0),...this.at(a1,b1)])}
  solid(L){for(let i=0;i<L.length;i++)this.wallc(...L[i],...L[(i+1)%L.length])}
}
// ---- pieces shared by the Hayward and Queen Elizabeth Hall group of 1967
export const RIB=[122,118,110],YEL=[240,200,24];
// wall of ribbed aggregate panels: dark face, thin pale upright ribs
export function rib(K,F,s0,s1,y0,y1,d=0,c=RIB,st=1.22){const{B}=K;K.m(MAT.CONCRETE,c);B.panel(F,s0,s1,y0,y1,d);if(K.low)return;const p=F.at((s0+s1)/2,0),k=B.kind;B.sel(p[0],p[1],'hi');K.m(MAT.PLAIN,[168,162,150]);const n=Math.max(1,Math.round((s1-s0)/st));for(let i=1;i<n;i++){const s=s0+(s1-s0)*i/n;B.box(F,s-.03,s+.03,y0,y1,d,d+.03,'flr')}B.sel(p[0],p[1],k)}
export function ribs(K,L,y0,y1,o={}){const{p}=K.ring(L),n=p.length;const c=p.reduce((s,q)=>[s[0]+q[0]/n,s[1]+q[1]/n],[0,0]);K.B.sel(c[0],c[1],'hero');const Fs=[];for(let i=0;i<n;i++){const F=K.bare([p[i],p[(i+1)%n]]);Fs.push(F);if(F.L<.05)continue;K.B.sel(c[0],c[1],'hero');const b=o.cap??.55;rib(K,F,0,F.L,y0,y1-b,0,o.c);if(b){K.m(MAT.CONCRETE,CONC);K.B.box(F,0,F.L,y1-b,y1,0,.12,'ftb')}}
  const par=o.par??.4;if(o.top!==0){K.m(MAT.LEAD,[132,130,124]);K.flat(p,y1-par);const I=K.ring(K.inset(L,.3)).p;K.m(MAT.CONCRETE,CONC,.94);if(par)for(let i=0;i<I.length;i++){const G=K.bare([I[(i+1)%I.length],I[i]]);K.B.panel(G,0,G.L,y1-par,y1)}if(par)for(const F of Fs)K.B.q(F,[0,y1,.12],[F.L,y1,.12],[F.L,y1,-.32],[0,y1,-.32],[0,1,0],'t')}return Fs}
// parapet of two long beams with a slot of light between, standing on short posts
export function beams(K,pts,fl,o={}){const{B,low}=K;for(let i=0;i<pts.length-1;i++){const F=K.F(...pts[i],...pts[i+1]);if(F.L<.2)continue;const m=F.at(F.L/2,0);B.sel(m[0],m[1],'hero');K.m(MAT.CONCRETE,CONC);if(o.lo!==0){K.hb(F,0,F.L,fl-(o.lo??.95),fl+.12,.02);B.q(F,[0,fl+.12,.02],[F.L,fl+.12,.02],[F.L,fl+.12,-.3],[0,fl+.12,-.3],[0,1,0],'t')}
    const t=.36,y0=fl+.46,y1=fl+1.06;K.m(MAT.CONCRETE,CONC,.97);K.hb(F,0,F.L,y0,y1,.06);B.box(F,0,F.L,y0,y1,.06-t,.06,'tb');const G=K.F(...pts[i+1],...pts[i]);K.hb(G,0,G.L,y0,y1,t-.06);B.q(G,[0,fl,.3],[G.L,fl,.3],[G.L,fl+.12,.3],[0,fl+.12,.3],[0,0,1],'f');const n=Math.max(1,Math.round(F.L/3.2));K.m(MAT.CONCRETE,COND);for(let j=0;j<=n;j++){const s=Math.min(F.L-.3,Math.max(0,F.L*j/n-.15));B.box(F,s,s+.3,fl+.1,y0,-.26,-.02,'flr');B.q(F,[s,fl+.1,-.26],[s+.3,fl+.1,-.26],[s+.3,y0,-.26],[s,y0,-.26],[0,0,-1],'f')}
    K.ctx.colliders.push(['w',...K.at(...pts[i]),...K.at(...pts[i+1])])}}
