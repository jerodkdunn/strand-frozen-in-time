// Shared mason's kit for the Pall Mall clubs: pierced walls, window dressings, quoins, block cornices, balustrades, street lamps, carved friezes.
// Every repeated part has one cheap build; `low` (headset) keeps the same lit walls and leaves out only small relief.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{glass}from'./facade.js?v=4d62eca2';
// sash window of two triangles; W and H are the sizes told to the glass material, which draws a pane to every .55 by .5 m of them
function sash(B,F,a,z,y0,y1,d,seed,frame,W=1.45,H=y1-y0){const S=[B.M,B.m,B.c,B.emis,B.p2,B.flag];B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.round(Math.max(W,z-a)*12);B.emis=Math.min(255,Math.round(H*12));B.p2=seed&255;B.flag=1;B.c=frame;
  const V=(s,y,u,v,ao)=>B.fv(F,s,y,d,0,0,1,u,v,ao),p=V(a,y0,0,0,.85),q=V(z,y0,1,0,.85),r=V(z,y1,1,1,.66),t=V(a,y1,0,1,.66);B.tri(p,q,r);B.tri(p,r,t);[B.M,B.m,B.c,B.emis,B.p2,B.flag]=S}
const PI=Math.PI;
export const sh=(c,k)=>c.map(v=>Math.min(255,v*k));
export function kit(ctx,o={}){
  const B=ctx.B,low=B.low,K={B,low};let sd=o.seed||5;
  const mt=K.mt=(m,c)=>{B.m=m;B.c=c};
  const big=K.big=f=>{const b=B.bake;B.bake=true;f();B.bake=b};
  // wall path with its own light; outside on the right of travel
  K.lit=(a,b,h0,h1,k0=0,k1=0,res=.9)=>{const F=new Frame([a,b],k0,k1);F.R=B.rect(F.L,h1-h0,res);F.R.y0=h0;F.R.pts=F.p;return F};
  K.bare=(a,b,k0=0,k1=0)=>{const F=new Frame([a,b],k0,k1);F.R=null;return F};
  // a parallel path moved out by d and trimmed to s0..s1, borrowing the light of F
  K.off=(F,s0,s1,d,k0=0,k1=0)=>{const p=F.at(s0,d),q=F.at(s1,d),G=new Frame([[p[0],p[1]],[q[0],q[1]]],k0,k1),R=F.R;if(R){G.R={...R,x:R.x+s0/R.L*(R.w-1),w:1+(R.w-1)*(s1-s0)/R.L,L:s1-s0}}return G};
  // wall s0..s1 x h0..h1 at depth d with openings H=[[a,z,y0,y1,arch?],...]; openings in one column share a and z
  K.face=(F,s0,s1,h0,h1,H=[],d=0)=>big(()=>{const C=new Map();for(const q of H){const k=q[0].toFixed(2);if(q[1]>s0&&q[0]<s1&&q[3]>h0&&q[2]<h1)(C.get(k)||C.set(k,[]).get(k)).push(q)}
    let s=s0;for(const L of[...C.values()].sort((a,b)=>a[0][0]-b[0][0])){const[a,z]=L[0];B.panel(F,s,a,h0,h1,d);let h=h0;for(const q of L.sort((a,b)=>a[2]-b[2])){B.panel(F,a,z,h,q[2],d);if(q[4])K.spandrel(F,a,z,q[3]-q[4],q[4],q[3],d);h=q[3]}B.panel(F,a,z,h,h1,d);s=z}B.panel(F,s,s1,h0,h1,d)});
  const AN=low?6:12;
  K.spandrel=(F,a,z,sp,r,top,d=0)=>{const c=(a+z)/2,w=(z-a)/2;for(let i=0;i<AN;i++){const t=PI*(1-i/AN),u=PI*(1-(i+1)/AN),p=[c+Math.cos(t)*w,sp+Math.sin(t)*r],q=[c+Math.cos(u)*w,sp+Math.sin(u)*r];B.q(F,[...p,d],[...q,d],[q[0],top,d],[p[0],top,d],[0,0,1])}};
  // jambs, head and sill of an opening from depth d back to d-D
  K.line=(F,a,z,y0,y1,d,D,r=0,sill=1)=>{const e=d-D,sp=y1-r,w=[.85,.5,.5,.85];B.q(F,[a,y0,d],[a,y0,e],[a,sp,e],[a,sp,d],[1,0,0],'s',w);B.q(F,[z,y0,d],[z,y0,e],[z,sp,e],[z,sp,d],[-1,0,0],'s',w);if(sill)B.q(F,[a,y0,d],[z,y0,d],[z,y0,e],[a,y0,e],[0,1,0],'t',[1,1,.6,.6]);
    if(!r)B.q(F,[a,y1,d],[z,y1,d],[z,y1,e],[a,y1,e],[0,-1,0],'t',[.6,.6,.35,.35]);else{const c=(a+z)/2,h=(z-a)/2;for(let i=0;i<AN;i++){const t=PI*i/AN,u=PI*(i+1)/AN,m=(t+u)/2,p=[c+Math.cos(t)*h,sp+Math.sin(t)*r],q=[c+Math.cos(u)*h,sp+Math.sin(u)*r];B.q(F,[...p,d],[...q,d],[...q,e],[...p,e],[-Math.cos(m),-Math.sin(m),0],'s',[.75,.75,.4,.4])}}};
  // glazed opening: lined and glazed. o.t pane pattern (or 'sash'), o.f frame colour, o.D depth
  K.win=(F,a,z,y0,y1,o={})=>{if(o.c){B.m=o.m??B.m;B.c=o.c}const d=o.d||0,D=o.D??.3,s=(sd=(sd*29+17)&255);if(!low||o.deep||o.r)K.line(F,a,z,y0,y1,d,D,o.r||0);const g=low&&!o.deep&&!o.r?d+.012:d-D,f=o.f||[238,236,228];(o.t||'sash')==='sash'&&!o.r?sash(B,F,a,z,y0,y1,g,s,f,o.W,o.H):glass(B,F,a,z,y0,y1,g,o.t==='sash'?0:o.t??1,s,f,{arch:o.r||0})};
  // H list for K.face: in the headset version plain windows are laid on the wall, so only the deep ones are cut
  K.holes=L=>low?L.filter(q=>q[4]||q[5]):L;
  K.box=(F,a,z,y0,y1,d0,d1,f='flrtb',ao)=>B.box(F,a,z,y0,y1,d0,d1,f,ao);
  // moulding given as [[out,up],...] above level h and standing on face d; square ends
  K.run=(F,a,z,h,pr,d=0,o={m0:0,m1:0})=>B.mould(F,a,z,pr.map(p=>[p[0]+d,p[1]+h]),o);
  // architrave round an opening, two fasciae; ears optional
  K.arch=(F,a,z,y0,y1,t,x,o={})=>{const d=o.d||0;if(low){for(const[u,v,p,q]of[[a-t,a,y0,y1+t],[z,z+t,y0,y1+t],[a,z,y1,y1+t]])B.box(F,u,v,p,q,d,d+x,'f',.97);B.box(F,a-t,z+t,y0,y1+t,d,d+x,'lr',.9);return}const k=t*.45;B.box(F,a-t,a,y0,y1+t,d,d+x*.6,'fr');B.box(F,z,z+t,y0,y1+t,d,d+x*.6,'fl');B.box(F,a,z,y1,y1+t,d,d+x*.6,'fb');B.box(F,a-t,a-t+k,y0,y1+t,d,d+x,'flr');B.box(F,z+t-k,z+t,y0,y1+t,d,d+x,'flr');B.box(F,a-t+k,z+t-k,y1+t-k,y1+t,d,d+x,'fb')};
  // flat hood: bed mould, corona, top
  K.hood=(F,a,z,y,h,x,d=0)=>low?B.mould(F,a,z,[[d,y],[d+x*.95,y+h*.5],[d+x,y+h],[d,y+h*1.06]],{m0:0,m1:0}):B.mould(F,a,z,[[d,y],[d+x*.3,y+h*.06],[d+x*.42,y+h*.32],[d+x*.86,y+h*.36],[d+x*.86,y+h*.66],[d+x,y+h*.95],[d+x,y+h],[d,y+h*1.1]],{m0:0,m1:0});
  // triangular (or segmental) pediment from a to z on base y; h cornice height, r rise above it, x projection
  K.ped=(F,a,z,y,h,r,x,o={})=>{const d=o.d||0,c=(a+z)/2,n=o.seg?(low?4:8):2,P=[],T=h*.72;for(let i=0;i<=n;i++){const t=i/n*2-1;P.push([c+(z-a)/2*t,o.seg?y+h*.55+r*(1-t*t):y+h*.55+r*(1-Math.abs(t))])}
    B.mould(F,a+x*.2,z-x*.2,low?[[d,y],[d+x*.8,y+h*.4],[d+x*.8,y+h*.55],[d,y+h*.6]]:[[d,y],[d+x*.35,y+h*.05],[d+x*.4,y+h*.25],[d+x*.8,y+h*.28],[d+x*.8,y+h*.52],[d,y+h*.58]],{m0:0,m1:0});
    if(!low&&o.dent){const m=Math.round((z-a-x*.6)/o.dent),p=(z-a-x*.6)/m;for(let i=0;i<m;i++)B.box(F,a+x*.3+(i+.2)*p,a+x*.3+(i+.8)*p,y+h*.02,y+h*.24,d+x*.3,d+x*.62,'fb',.85)}
    for(let i=0;i<n;i++){const[s0,y0]=P[i],[s1,y1]=P[i+1],l=Math.hypot(s1-s0,y1-y0),nx=-(y1-y0)/l,ny=(s1-s0)/l,Y=y+h*.55;const k=low?[[x,0,T]]:[[x*.78,-T*.42,T*.3],[x,T*.3,T]];
      B.q(F,[s0,Y,d+.03],[s1,Y,d+.03],[s1,Math.max(Y,y1),d+.03],[s0,Math.max(Y,y0),d+.03],[0,0,1],'f',[.8,.8,.6,.6]);
      for(const[e,t0,t1]of k){const L=v=>Math.max(Y+(i||v?0:0),v);B.q(F,[s0,Math.max(Y,y0+t0),d+e],[s1,Math.max(Y,y1+t0),d+e],[s1,y1+t1,d+e],[s0,y0+t1,d+e],[0,0,1]);B.q(F,[s0,Math.max(Y,y0+t0),d+.03],[s1,Math.max(Y,y1+t0),d+.03],[s1,Math.max(Y,y1+t0),d+e],[s0,Math.max(Y,y0+t0),d+e],[-nx,-ny,0],'t',[.5,.5,.7,.7])}
      B.q(F,[s0,y0+T,d+x],[s1,y1+T,d+x],[s1,y1+T,d],[s0,y0+T,d],[nx,ny,0],'t')}
    for(const[s,e]of[[a,-1],[z,1]])B.q(F,[s,y+h*.55,d],[s,y+h*.55,d+x],[s,y+h*.55+T,d+x],[s,y+h*.55+T,d],[e,0,0],'s')};
  // scrolled bracket under a hood: seen from the side an S, thick above
  K.scroll=(F,c,w,y0,y1,x0,x1,d=0)=>{const H=y1-y0;if(low){B.box(F,c-w/2,c+w/2,y0,y1,d,d+(x0+x1)*.5,'flr');return}B.mould(F,c-w/2,c+w/2,[[d,y0],[d+x0*.7,y0+H*.04],[d+x0,y0+H*.17],[d+x0*.5,y0+H*.34],[d+x0*.8,y0+H*.55],[d+x1*.8,y0+H*.72],[d+x1,y0+H*.86],[d+x1*.92,y1]],{m0:0,m1:0})};
  // turned balusters standing at depth d
  K.bals=(F,a,z,y0,y1,d,r=.085,p=.3)=>{const n=Math.max(2,Math.round((z-a)/(low?p*1.7:p))),H=y1-y0,S=y0>16?[[0,.85],[.36,1.08],[.76,.46],[1,.95]]:[[0,.95],[.1,.95],[.16,.55],[.38,1.05],[.74,.45],[.86,.9],[1,.9]];for(let i=0;i<n;i++){const c=a+(i+.5)*(z-a)/n;if(low){B.q(F,[c-r*1.1,y0,d],[c+r*1.1,y0,d],[c+r*.8,y1,d],[c-r*.8,y1,d],[0,0,1]);B.q(F,[c-r*1.1,y0,d],[c+r*1.1,y0,d],[c+r*.8,y1,d],[c-r*.8,y1,d],[0,0,-1]);continue}
      for(let j=0;j<S.length-1;j++){const[u,ra]=S[j],[v,rb]=S[j+1],A=ra*r,C=rb*r,m=y0+u*H,t=y0+v*H;if(v-u<.11&&j%5)0;B.q(F,[c-A,m,d+A],[c+A,m,d+A],[c+C,t,d+C],[c-C,t,d+C],[0,0,1]);B.q(F,[c-A,m,d-A],[c+A,m,d-A],[c+C,t,d-C],[c-C,t,d-C],[0,0,-1]);B.q(F,[c-A,m,d-A],[c-A,m,d+A],[c-C,t,d+C],[c-C,t,d-C],[-1,0,0],'s',[.35,.7,.6,.3]);B.q(F,[c+A,m,d+A],[c+A,m,d-A],[c+C,t,d-C],[c+C,t,d+C],[1,0,0],'s',[.7,.35,.3,.6])}}};
  // balusters cut in the thickness of a wall under a window: only their fronts are seen
  K.balf=(F,a,z,y0,y1,d,r=.07,p=.24)=>{const n=Math.max(2,Math.round((z-a)/(low?p*1.9:p))),H=y1-y0;for(let i=0;i<n;i++){const c=a+(i+.5)*(z-a)/n;for(const[u,ra,v,rb]of low?[[0,1,1,.8]]:[[0,.7,.36,1.15],[.36,1.15,1,.6]]){const A=ra*r,C=rb*r,m=y0+u*H,t=y0+v*H,f=d+r;if(low){B.q(F,[c-A,m,f],[c+A,m,f],[c+C,t,f],[c-C,t,f],[0,0,1]);continue}for(const e of[-1,1])B.q(F,[c,m,f],[c+e*A,m,d],[c+e*C,t,d],[c,t,f],[e*.7,0,.7])}}};
  // alternating corner stones. e=-1 corner at s0 going right, +1 corner at s1 going left
  K.quoin=(F,s,e,y0,y1,n,w0,w1,x,g=.035,d=0)=>{const p=(y1-y0)/n,C=B.c;for(let i=0;i<n;i++){const w=i&1?w0:w1,a=e<0?s-x:s-w,z=e<0?s+w:s+x;if(!low)B.c=sh(C,1-.03*((i*5)%3));B.box(F,a,z,y0+i*p+(low?0:g*.5),y0+(i+1)*p-(low?0:g*.5),d,d+x,low?'f'+(e<0?'r':'l'):'ftb'+(e<0?'r':'l'))}B.c=C};
  // row of blocks under a cornice
  K.blocks=(F,a,z,p,w,y0,y1,d0,d1,f='flrb',ao=.85)=>{const n=Math.max(1,Math.round((z-a)/p)),q=(z-a)/n;for(let i=0;i<n;i++)B.box(F,a+(i+.5)*q-w/2,a+(i+.5)*q+w/2,y0,y1,d0,d1,f,ao)};
  // fluted or plain round shaft
  K.shaft=(F,s,d,r0,r1,y0,y1,fl=20,o={})=>{const q=F.at(s,d),low6=low?8:0;if(low||!fl){B.lathe(q[0],q[1],[0,.4,1].map(t=>[r0-(r0-r1)*t**1.6,y0+(y1-y0)*t]),low?12:22,{F:F.R?F:undefined,s,ur:r0});return}
    const N=fl*2,rows=[];for(const t of[0,.35,.7,1]){const R=r0-(r0-r1)*t**1.6,h=y0+(y1-y0)*t,row=[];for(let i=0;i<=N;i++){const a=i*PI*2/N,g=i&1,c=Math.cos(a),n=Math.sin(a),rr=R*(g?.9:1),X=q[0]+c*rr,Y=q[1]+n*rr,l=F.R?B.lmuv(F.R,s+c*F.tx*r0+n*F.ty*r0,h):[1/2048,1/2048];row.push(B.v(X,Y,h,c,n,0,a*r0,h,l[0],l[1],(g?.5:1)*(.66+.34*Math.max(-.5,c*F.nx+n*F.ny))))}rows.push(row)}
    for(let j=0;j<3;j++)for(let i=0;i<N;i++){B.tri(rows[j][i],rows[j][i+1],rows[j+1][i+1]);B.tri(rows[j][i],rows[j+1][i+1],rows[j+1][i])}};
  K.lathe=(F,s,d,pr,n=12,o={})=>{const q=F.at(s,d);B.lathe(q[0],q[1],pr,n,{F:F.R?F:undefined,s,ur:pr[0][0],...o})};
  // Corinthian column: Attic base, entasis, two rows of acanthus, corner scrolls and a hollow-sided abacus. o.half: the back is in the wall
  K.corin=(F,s,d,r,h0,h1,o={})=>{const q=F.at(s,d),x=q[0],y=q[1],nx=q[4]??F.nx,ny=q[5]??F.ny,rt=r*.85,cap=o.cap??r*2.35,y0=h1-cap,C=B.c,ph=Math.atan2(ny,nx),ar=o.half?{a0:ph-1.85,a1:ph+1.85}:{},N=low?(o.half?6:8):(o.half?14:22),L=(p,n=N,g={})=>B.lathe(x,y,p,n,{F:F.R?F:undefined,s,ur:r,...ar,...g}),bk=B.bake,b=h0+r*.72;
    B.bake=true;B.box(F,s-r*1.38,s+r*1.38,h0,h0+r*.2,d-r*1.38,d+r*1.38,'flrt');L(low?[[r*1.34,h0+r*.2],[r*1.3,h0+r*.42],[r,b]]:[[r*1.3,h0+r*.2],[r*1.37,h0+r*.28],[r*1.3,h0+r*.38],[r*1.12,h0+r*.42],[r*1.1,h0+r*.5],[r*1.2,h0+r*.54],[r*1.18,h0+r*.64],[r*1.04,h0+r*.68],[r,b]]);
    if(o.fl&&!low){B.bake=false;K.shaft(F,s,d,r,rt,b,y0,o.fl);B.bake=true}else L((low?[0,.45,1]:[0,.33,.66,1]).map(t=>[r-(r-rt)*t**1.6,b+(y0-b)*t]));
    B.bake=false;B.c=sh(C,.9);if(!low)L([[rt*1.02,y0-.04],[rt*1.13,y0-.01],[rt*1.13,y0+.02],[rt,y0+.045]]);B.c=sh(C,low?.72:.5);L(low?[[rt*1.02,y0],[rt*1.18,y0+cap*.3],[rt*1.08,y0+cap*.4],[rt*1.5,y0+cap*.86]]:[[rt*.96,y0],[rt*.98,y0+cap*.55],[rt*1.25,y0+cap*.88]],low?N:12);
    const pt=(a,R,h,u=0)=>{const c=Math.cos(a),n=Math.sin(a);return[x+c*R-n*u,y+n*R+c*u,h]},Q=(P,n,ao)=>{const id=P.map((p,i)=>{const l=F.R?B.lmuv(F.R,s+(p[0]-x)*F.tx+(p[1]-y)*F.ty,p[2]):[1/2048,1/2048];return B.v(p[0],p[1],p[2],n[0],n[1],n[2],p[0],p[2],l[0],l[1],ao[i])});B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};
    const vis=a=>!o.half||Math.cos(a-ph)>-.3;B.c=sh(C,.94);
    if(!low)for(const[row,h,w,R,n]of[[.5,.68,.3,1.0,8],[0,.4,.38,1.03,8]])for(let i=0;i<n;i++){const a=ph+(i+row)*PI/4;if(!vis(a))continue;const c=Math.cos(a),e=Math.sin(a),S=[[.03,0,.8],[.4,.05,1],[.78,.2,.86],[1,.5,.5],[.88,.66,.28]];for(let j=0;j<4;j++)for(const g of[-1,1]){const[t,k,v]=S[j],[t2,k2,v2]=S[j+1],W=w*rt,y1=y0+t*h*cap,y2=y0+t2*h*cap,A=rt*(R+k*.62),Z=rt*(R+k2*.62);Q([pt(a,A+.1*rt,y1),pt(a,A-.03*rt,y1,g*W*v),pt(a,Z-.03*rt,y2,g*W*v2),pt(a,Z+.1*rt,y2)],[c*.75-e*g*.55,e*.75+c*g*.55,j>1?-.45:.1],[.95,.5,.62,1].map(z=>z*(.7+.3*t2)))}}
    // scrolls under the four corners
    for(let i=0;i<4;i++){const a=ph+(i+.5)*PI/2;if(!vis(a))continue;const c=Math.cos(a),e=Math.sin(a),R0=rt*1.36,hc=h1-cap*.3,rr=cap*.15,w=rt*.13;if(low){for(const g of[-1,1])Q([pt(a,rt*1.05,h1-cap*.5,g*w),pt(a,rt*1.6,h1-cap*.42,g*w),pt(a,rt*1.6,h1-cap*.12,g*w),pt(a,rt*1.05,h1-cap*.12,g*w)],[-e*g,c*g,0],[.6,.8,.9,.7]);continue}
      const M=8;for(let k=0;k<M;k++){const u=k/M*2*PI,v=(k+1)/M*2*PI,A=[R0+Math.cos(u)*rr,hc+Math.sin(u)*rr],Z=[R0+Math.cos(v)*rr,hc+Math.sin(v)*rr],m=(u+v)/2;Q([pt(a,A[0],A[1],-w),pt(a,A[0],A[1],w),pt(a,Z[0],Z[1],w),pt(a,Z[0],Z[1],-w)],[c*Math.cos(m),e*Math.cos(m),Math.sin(m)],[.9,.9,.9,.9]);if(k%2===0)for(const g of[-1,1]){const Y=[R0+Math.cos(v+PI/M*2)*rr,hc+Math.sin(v+PI/M*2)*rr];Q([pt(a,A[0],A[1],g*w),pt(a,Z[0],Z[1],g*w),pt(a,Y[0],Y[1],g*w),pt(a,R0,hc,g*w*1.5)],[-e*g,c*g,0],[1,1,1,.45])}}
      for(const g of[-1,1])Q([pt(a,rt*1.02,y0+cap*.5,g*w),pt(a,rt*1.2,y0+cap*.5,g*w),pt(a,R0+rr*.3,hc+rr*.96,g*w),pt(a,R0-rr*.8,hc+rr*.9,g*w)],[-e*g,c*g,0],[.6,.7,.95,.8])}
    // abacus
    {B.c=C;const P=[],ya=h1-cap*.12;for(let i=0;i<4;i++){const a=ph+(i+.5)*PI/2,Rc=rt*1.95,t=.085;P.push([a-t,Rc],[a+t,Rc]);if(!low)P.push([a+PI/4,rt*1.24])}for(let i=0;i<P.length;i++){const[a,R]=P[i],[b2,Z]=P[(i+1)%P.length],m=Math.atan2(Math.sin(a)+Math.sin(b2),Math.cos(a)+Math.cos(b2));if(!vis(m))continue;const n=[Math.cos(m),Math.sin(m)];Q([pt(a,R*.95,ya),pt(b2,Z*.95,ya),pt(b2,Z,h1),pt(a,R,h1)],[n[0],n[1],-.2],[.85,.85,1,1]);Q([pt(a,R*.95,ya),pt(b2,Z*.95,ya),pt(b2,rt*.9,ya),pt(a,rt*.9,ya)],[0,0,-1],[.6,.6,.35,.35])}
      if(!low)for(let i=0;i<4;i++){const a=ph+i*PI/2;if(!vis(a))continue;const c=Math.cos(a),e=Math.sin(a),R=rt*1.34,k=cap*.1,h=ya+.02;for(const g of[-1,1])Q([pt(a,R-.02,h-k),pt(a,R-.06,h,g*k),pt(a,R-.02,h+k),pt(a,R+.05,h)],[c*.8-e*g*.5,e*.8+c*g*.5,0],[.7,.7,1,1])}}
    B.c=C;B.bake=bk};
  // iron lamp standard with a shallow bowl, or with a glass lantern
  K.lamp=(x,y,h,H,o={})=>{const b=B.bake,S=H/3;B.bake=false;mt(MAT.PLAIN,[26,29,28]);const n=low?5:8,W=o.b??1,L=(p,k=n)=>B.lathe(x,y,p.map(([r,t])=>[r*S*(t<.75?W:1),h+t*S]),k);
    L(low?[[.34,0],[.3,.12],[.12,.62],[.07,.7],[.06,2.2]]:[[.38,0],[.38,.08],[.27,.14],[.24,.36],[.13,.5],[.16,.56],[.09,.66],[.1,.72],[.066,.8],[.05,2.1],[.08,2.14],[.05,2.2]],low?5:6);
    if(!low)for(let i=0;i<4;i++){const a=(i+.5)*PI/2,c=Math.cos(a)*.3*S*W,e=Math.sin(a)*.3*S*W;B.lathe(x+c,y+e,[[.09*S,h],[.11*S,h+.07*S],[.05*S,h+.2*S],[0,h+.34*S]],4)}
    if(o.vase){L(low?[[.05,2.2],[.3,2.34],[.12,2.42],[.27,2.86],[0,2.8]]:[[.05,2.2],[.12,2.26],[.32,2.34],[.33,2.38],[.1,2.38],[.13,2.44],[.21,2.52],[.2,2.72],[.28,2.86],[.28,2.9],[.2,2.84],[0,2.78]])}else if(!o.lantern){L(low?[[.05,2.2],[.05,2.6],[.15,2.72],[.28,3],[0,2.9]]:[[.045,2.2],[.04,2.56],[.1,2.58],[.1,2.62],[.07,2.65],[.15,2.72],[.19,2.84],[.27,2.97],[.27,3.01],[.2,2.96],[0,2.9]]);}
    else{L([[.05,2.2],[.16,2.25],[.1,2.34]]);mt(MAT.PLAIN,[224,222,206]);B.emis=70;L([[.1,2.34],[.24,2.5],[.3,2.72],[.28,2.86]],low?6:8);B.emis=0;mt(MAT.PLAIN,[26,29,28]);L([[.32,2.84],[.33,2.9],[.16,3.06],[.07,3.14],[.08,3.24],[0,3.38]]);ctx.glow?.push([x,y,h+2.7*S,1])}B.bake=b};
  // flat roof or slope from polygons in plan with a height for each point
  K.slab=(pts,h,up=1,ao=1)=>B.poly(pts,[],h,up,ctx.triF,{ao});
  K.slope=(P,ao=1)=>{const[a,b,c]=P,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;if(n[2]<0)n=n.map(x=>-x);n=n.map(x=>x/l);const ux=Math.hypot(u[0],u[1])||1,e=[u[0]/ux,u[1]/ux],id=P.map(p=>B.v(p[0],p[1],p[2],n[0],n[1],n[2],(p[0]-a[0])*e[0]+(p[1]-a[1])*e[1],Math.hypot((p[0]-a[0])*e[1]-(p[1]-a[1])*e[0],p[2]-a[2]),1/2048,1/2048,ao));for(let i=1;i<P.length-1;i++)B.tri(id[0],id[i],id[i+1])};
  // hipped roof on a rectangle a,b,c,d (anticlockwise), eaves he, run in by w to a flat at ht
  K.hip=(R,he,ht,w,m,c,mt2,c2)=>{const J=K.inset(R,w);mt(m,c);big(()=>{for(let i=0;i<4;i++){const j=(i+1)%4;K.slope([[...R[i],he],[...R[j],he],[...J[j],ht],[...J[i],ht]])}mt(mt2||m,c2||c);K.slab(J,ht)});return J};
  K.inset=(P,w)=>{const n=P.length,f=i=>Array.isArray(w)?w[i]:w;return P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],l=Math.hypot(...u),m=Math.hypot(...v),n1=[-u[1]/l,u[0]/l],n2=[-v[1]/m,v[0]/m],w1=f((i+n-1)%n),w2=f(i),D=n1[0]*n2[1]-n1[1]*n2[0];if(Math.abs(D)<1e-4)return[p[0]+n1[0]*w1,p[1]+n1[1]*w1];return[p[0]+(w1*n2[1]-w2*n1[1])/D,p[1]+(n1[0]*w2-n2[0]*w1)/D]})};
  // plain chimney stack with pots
  K.stack=(x,y,tx,ty,L,W,h0,h1,c,n=4)=>{const p=(u,v)=>[x+tx*u-ty*v,y+ty*u+tx*v],R=[p(-L/2,-W/2),p(L/2,-W/2),p(L/2,W/2),p(-L/2,W/2)];mt(MAT.STUCCO,c);big(()=>{for(let i=0;i<4;i++){const F=K.bare(R[i],R[(i+1)%4],1,1);B.panel(F,0,F.L,h0,h1);B.mould(F,0,F.L,[[0,h1-.45],[.16,h1-.36],[.16,h1-.12],[0,h1]])}});K.slab(R,h1);if(!low)for(let i=0;i<n;i++){mt(MAT.PLAIN,[176,118,84]);const q=p((i+.5)/n*L-L/2,0);B.lathe(q[0],q[1],[[.15,h1],[.12,h1+.45],[.16,h1+.5],[.1,h1+.52]],6)}};
  // ---- carving in relief: every limb is a ridged strip, p to q, half widths a to b, standing out t from the ground at x
  K.limb=(F,p,q,a,b,x,t)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,u=-dy/l,v=dx/l,r=.02+x;for(const e of[1,-1]){const n=[u*e*.75,v*e*.75,.66],k=e*u+e*v>0?1:.72;B.q(F,[p[0],p[1],x+t],[q[0],q[1],x+t],[q[0]+u*e*b,q[1]+v*e*b,r],[p[0]+u*e*a,p[1]+v*e*a,r],n,'f',[1,1,.55*k,.55*k])}};
  // a figure or horse is a list of limbs in units of its own height; m=-1 turns it round
  K.carved=(F,s,y,k,L,x,m=1,w=1)=>{for(const[a,b,c,d,p0,q0,t,o]of L){if(low&&o)continue;const p=p0*w,q=q0*w;const A=[s+m*a*k,y+b*k],C=[s+m*c*k,y+d*k];if(low){const dx=C[0]-A[0],dy=C[1]-A[1],l=Math.hypot(dx,dy)||1,u=-dy/l*k,v=dx/l*k;B.q(F,[A[0]-u*p,A[1]-v*p,x+.05],[C[0]-u*q,C[1]-v*q,x+.05],[C[0]+u*q,C[1]+v*q,x+.05],[A[0]+u*p,A[1]+v*p,x+.05],[0,0,1],'f',[.75,.9,.9,.75])}else K.limb(F,A,C,p*k,q*k,x,t*k)}};
  return K}
// people and horses for a processional frieze: [x0,y0,x1,y1, half width there, half width here, relief, 1=left out far off]
const HD=(x=0,y=0)=>[[x,.8+y,x+.01,.87+y,.035,.055,.13],[x+.01,.865+y,x+.015,.975+y,.052,.05,.15]];
export const FIG=[
  [[-.06,0,-.05,.52,.075,.085,.12],[.06,0,.05,.52,.065,.08,.15],[0,.48,0,.8,.095,.13,.17],[-.14,.78,-.17,.5,.04,.03,.12,1],[.14,.78,.17,.58,.04,.035,.14,1],[.17,.58,.03,.5,.035,.03,.2,1],...HD()],
  [[.02,.5,.13,.26,.075,.05,.16],[.13,.26,.1,.01,.045,.03,.13],[-.03,.5,-.1,.26,.075,.05,.11,1],[-.1,.26,-.22,.03,.045,.028,.1],[0,.44,.03,.8,.09,.12,.17],[-.08,.78,-.24,.36,.05,.09,.08],[.1,.76,.24,.62,.04,.03,.18,1],...HD(.05)],
  [[-.05,0,-.03,.55,.1,.09,.13],[.08,0,.05,.5,.06,.07,.15,1],[0,.5,.01,.8,.1,.125,.17],[.12,.77,.2,.93,.04,.028,.15],[-.13,.77,-.2,.6,.04,.035,.13,1],[-.2,.6,-.14,.44,.03,.03,.14,1],...HD(.02)],
  [[0,0,0,.5,.16,.11,.1],[-.03,.05,-.02,.5,.05,.05,.17,1],[0,.48,-.01,.79,.11,.13,.16],[-.12,.74,.14,.6,.045,.04,.19],...HD(-.05)],
  [[-.08,0,-.08,.36,.11,.1,.06],[-.06,.4,.2,.43,.075,.06,.18],[.2,.43,.19,.02,.06,.04,.15],[.1,.4,.1,.05,.07,.06,.09,1],[-.07,.4,-.05,.78,.1,.12,.16],[.03,.75,.16,.58,.04,.03,.18,1],[.16,.58,.26,.72,.03,.025,.15,1],...HD(-.03,-.02)]];
export const HORSE=[
  [[-.4,.5,.2,.53,.13,.135,.19],[.18,.55,.4,.84,.11,.06,.17],[.39,.87,.55,.71,.055,.03,.15],[-.47,.55,-.62,.3,.03,.045,.08,1],[-.36,.46,-.47,.25,.065,.03,.17],[-.47,.25,-.37,.02,.028,.022,.13],[-.28,.44,-.26,.22,.055,.028,.11,1],[-.26,.22,-.4,.03,.025,.02,.1,1],[.16,.47,.34,.38,.05,.03,.19],[.34,.38,.27,.2,.027,.02,.15],[.12,.46,.2,.24,.05,.028,.12,1],[.2,.24,.1,.02,.025,.02,.1,1],
   [-.03,.56,.02,.85,.075,.09,.24],[.02,.85,.03,.98,.05,.038,.22],[0,.6,.12,.38,.055,.035,.26,1],[.12,.38,.05,.22,.033,.025,.22,1],[.05,.8,.2,.68,.032,.025,.25,1],[-.06,.8,-.28,.66,.04,.085,.12,1]],
  [[-.4,.5,.2,.53,.13,.135,.19],[.18,.55,.34,.86,.11,.06,.17],[.33,.88,.5,.8,.055,.03,.15],[-.47,.55,-.66,.4,.03,.05,.08,1],[-.36,.46,-.36,.24,.065,.03,.17],[-.36,.24,-.5,.04,.028,.022,.13],[-.28,.44,-.42,.26,.055,.028,.11,1],[-.42,.26,-.3,.03,.025,.02,.1,1],[.16,.47,.28,.3,.05,.03,.19],[.28,.3,.4,.16,.027,.02,.15],[.12,.46,.3,.4,.05,.028,.12,1],[.3,.4,.36,.22,.025,.02,.1,1],
   [-.03,.56,-.02,.85,.075,.09,.24],[-.03,.85,-.03,.98,.05,.038,.22],[0,.6,.13,.4,.055,.035,.26,1],[.13,.4,.03,.24,.033,.025,.22,1],[-.06,.8,-.2,.95,.032,.025,.2,1],[-.04,.78,-.2,.5,.05,.08,.1,1]]];
// a Union flag streaming from the top of its staff, its crosses laid on as strips
export function union(K,x,y,h,w,H,[dx,dy],sag=.5){const{B,low,mt}=K,F=K.bare([x,y],[x+dx*w,y+dy*w]),n=low?4:8,f=(u,v,o)=>[u*w*.93,h+v*H-u*u*sag,Math.sin(u*7+v)*.16*u+o],C=v=>Math.max(0,Math.min(1,v));
  const strip=(c,a,b,k,o,u0=0,u1=1)=>{mt(MAT.PLAIN,c);for(let i=0;i<n;i++){const p=u0+(u1-u0)*i/n,q=u0+(u1-u0)*(i+1)/n;for(const e of[1,-1]){const P=[[p,C(a+k*p)],[q,C(a+k*q)],[q,C(b+k*q)],[p,C(b+k*p)]].map(t=>f(t[0],t[1],e*o));B.q(F,...P,[0,0,e])}}},W=[214,210,204],R=[176,30,42];
  strip([26,42,100],0,1,0,.004);for(const k of[1,-1]){const a=k>0?0:1;strip(W,a-.11,a+.11,k,.007);if(!low)strip(R,a-.045,a+.045,k,.01)}strip(W,.33,.67,0,.013);strip(W,0,1,0,.013,.41,.59);strip(R,.4,.6,0,.016);strip(R,0,1,0,.016,.445,.555)}
// pavements over the basement areas: the survey saw down into the wells in front of these houses and the map's ground sags there.
// R=[[a,b,s0,s1,d0,d1,level(s)],...] along walls a to b; the ground inside is brought up to the level of the street
export function level(R){const S=R.map(([a,b,s0,s1,d0,d1,z])=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l];return(x,y)=>{const u=x-a[0],v=y-a[1],s=u*t[0]+v*t[1],d=u*t[1]-v*t[0];return s>=s0&&s<=s1&&d>=d0&&d<=d1?z(s):null}}),at=(x,y)=>{let h=null;for(const f of S){const z=f(x,y);if(z!=null)h=h==null?z:Math.max(h,z)}return h};
  return{deck:(x,y,raw)=>{const z=at(x,y);return z==null?null:Math.max(z,raw(x,y))},plan(D){const g=D.hc;if(!g)return;for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const z=at(g.x0+i*g.d,g.y0+j*g.d);if(z!=null)g.v[j*g.nx+i]=Math.max(g.v[j*g.nx+i],Math.round(z*100))}}}}
// extra carved parts that need only the builder
export function carve(K){const{B,low}=K,Q=(F,...a)=>B.q(F,...a),O={};
  // faceted boss: a low pyramid standing on the wall
  O.boss=(F,s,y,w,h,x,d=0)=>{const c=[s,y,d+x],p=[[s-w/2,y-h/2,d],[s+w/2,y-h/2,d],[s+w/2,y+h/2,d],[s-w/2,y+h/2,d]],N=[[0,-.6,.8],[.6,0,.8],[0,.6,.8],[-.6,0,.8]];for(let i=0;i<4;i++)Q(F,p[i],p[(i+1)%4],c,c,N[i],'f',[.7,.7,1,1])};
  // Greek key band, cut as raised fillets
  O.key=(F,a,z,y0,y1,x=.02,p=.42)=>{if(low||z-a<.3)return;const n=Math.max(1,Math.round((z-a)/p)),w=(z-a)/n,h=y1-y0;for(let i=0;i<n;i++){const s=a+i*w,b=(u,v,q,r)=>B.q(F,[s+u*w,y0+q*h,x],[s+v*w,y0+q*h,x],[s+v*w,y0+r*h,x],[s+u*w,y0+r*h,x],[0,0,1]);b(0,.14,0,1);b(.14,.86,.84,1);b(.72,.86,.3,.84);b(.3,.72,.3,.46);b(.3,.42,.46,.66);b(.14,1,0,.14)}};
  // running scroll of leaves and roses
  O.scrolls=(F,a,z,y0,y1,x,p=.9)=>{const n=Math.round((z-a)/(low?p*1.3:p)),w=(z-a)/n,h=y1-y0;for(let i=0;i<n;i++){const s=a+(i+.5)*w,e=i&1?1:-1;O.boss(F,s,y0+h*.5,h*.62,h*.62,x);if(low)continue;O.boss(F,s-w*.36,y0+h*(.5+e*.2),w*.3,h*.42,x*.7);O.boss(F,s+w*.3,y0+h*(.5-e*.24),w*.34,h*.3,x*.7);O.boss(F,s+w*.1,y0+h*(.5+e*.4),w*.4,h*.14,x*.6)}};
  O.acan=(F,a,z,y0,y1,x,p=1)=>{const n=Math.max(1,Math.round((z-a)/p)),w=(z-a)/n,h=y1-y0,N=low?5:7;for(let i=0;i<n;i++){const s=a+(i+.5)*w,e=i&1?1:-1,y=y0+h*.5,R=h*.42;let A=[s-w*.55,y-e*R*.9];for(let k=0;k<=N;k++){const t=-PI*.75+k/N*PI*1.75,r=R*(1.05-.5*k/N),U=[Math.cos(t)*1.15,e*Math.sin(t)],C=[s+U[0]*r,y+U[1]*r];if(k)K.limb(F,A,C,h*.085,h*.075,x,.09);if(!low&&k<N){const v=(k&1?.34:.44)*h,q=.55*e,D=[U[0]-U[1]*q,U[1]+U[0]*q];K.limb(F,C,[C[0]+D[0]*v,Math.max(y0+.02,Math.min(y1-.02,C[1]+D[1]*v))],h*.115,h*.02,x,.07)}A=C}
    if(low)O.boss(F,s,y,h*.4,h*.4,.1,x);else for(let k=0;k<5;k++){const t=k*1.2566+.3;K.limb(F,[s,y],[s+Math.cos(t)*h*.24,y+Math.sin(t)*h*.24],h*.03,h*.09,x,.1)}}};
  // curved band over an opening: chord a..z at height y, rise r, band t thick standing out x; fill closes the field below it
  O.arc=(F,a,z,y,r,t,x,d=0,fill)=>{const n=low?4:10,c=(a+z)/2,w=(z-a)/2,P=i=>{const u=i/n*2-1;return[c+u*w,y+r*(1-u*u),-2*r*u/w]};for(let i=0;i<n;i++){const[p,q,g]=P(i),[u,v,k]=P(i+1),l=Math.hypot(1,(g+k)/2),nx=-(g+k)/2/l,ny=1/l;B.q(F,[p,q,d+x],[u,v,d+x],[u,v+t,d+x],[p,q+t,d+x],[0,0,1]);B.q(F,[p,q+t,d+x],[u,v+t,d+x],[u,v+t,d],[p,q+t,d],[nx,ny,0],'t');B.q(F,[p,q,d+x],[u,v,d+x],[u,v,d],[p,q,d],[-nx,-ny,0],'t',[.6,.6,.4,.4]);if(fill!=null)B.q(F,[p,y,d+fill],[u,y,d+fill],[u,v,d+fill],[p,q,d+fill],[0,0,1],'f',.85)}};
  O.lion=(F,s,y,k,d)=>{O.boss(F,s,y,k,k*1.1,k*.3,d);if(low)return;for(let i=0;i<9;i++){const a=i/9*Math.PI*2+.35;K.limb(F,[s+Math.sin(a)*k*.3,y+Math.cos(a)*k*.34],[s+Math.sin(a)*k*.62,y+Math.cos(a)*k*.66],k*.13,k*.05,d,k*.16)}O.boss(F,s,y-k*.1,k*.34,k*.4,k*.5,d);for(const e of[-1,1])O.boss(F,s+e*k*.2,y+k*.16,k*.2,k*.16,k*.42,d)};
  // Doric frieze blocks
  O.trig=(F,cs,w,y0,y1,d,x=.05)=>{for(const c of cs){if(low){B.box(F,c-w/2,c+w/2,y0,y1,d,d+x,'flr');continue}for(const i of[-1,0,1]){const e=c+i*w*.34;B.q(F,[e-w*.14,y0,d+x*.25],[e,y0,d+x],[e,y1-.06,d+x],[e-w*.14,y1-.06,d+x*.25],[-.5,0,.85],'f',[.75,1,1,.75]);B.q(F,[e,y0,d+x],[e+w*.14,y0,d+x*.25],[e+w*.14,y1-.06,d+x*.25],[e,y1-.06,d+x],[.5,0,.85],'f',[1,.75,.75,1])}B.box(F,c-w/2,c+w/2,y1-.06,y1,d,d+x*1.1,'flrb');B.box(F,c-w/2,c+w/2,y0-.1,y0-.05,d,d+x*1.1,'flrb');for(let i=0;i<6;i++)B.box(F,c+(i-2.5)*w/6-w*.055,c+(i-2.5)*w/6+w*.055,y0-.17,y0-.1,d,d+x,'f',.9)}};
  // great double bracket under a balcony, its belly curved like a cornucopia
  O.brack=(F,c,w,y0,y1,x0,x1,d=0)=>{const n=low?2:5,P=[];for(let i=0;i<=n;i++){const t=i/n,a=t*Math.PI/2;P.push([x0+(x1-x0)*(1-Math.cos(a)),y0+(y1-y0)*.98*Math.sin(a)])}
    for(const g of low?[0]:[-1,1]){const W=low?w:w*.42,m=c+g*w*.27;for(let i=0;i<n;i++){const[p,q]=P[i],[r,t]=P[i+1],l=Math.hypot(r-p,t-q);B.q(F,[m-W/2,q,d+p],[m+W/2,q,d+p],[m+W/2,t,d+r],[m-W/2,t,d+r],[0,-(r-p)/l,(t-q)/l],'f',[.7,.7,.6,.6]);for(const e of[-1,1])B.q(F,[m+e*W/2,q,d],[m+e*W/2,q,d+p],[m+e*W/2,t,d+r],[m+e*W/2,t,d],[e,0,0],'s',[.6,.8,.8,.6])}B.q(F,[m-W/2,y1-(y1-y0)*.02,d+x1],[m+W/2,y1-(y1-y0)*.02,d+x1],[m+W/2,y1,d+x1],[m-W/2,y1,d+x1],[0,0,1])}};
  // flat wedge stones over an opening, drawn as sunk joints
  O.fan=(F,a,z,y0,y1,sp,n,x)=>{if(low)return;const c=(a+z)/2,w=(z-a)/2,C=B.c;B.c=C.map(v=>v*.62);for(let i=0;i<=n;i++){const t=i/n*2-1,u=c+t*w,v=c+t*(w+sp),g=.016;B.q(F,[u-g,y0,x],[u+g,y0,x],[v+g,y1,x],[v-g,y1,x],[0,0,1])}B.c=C};
  // iron balustrade: slim turned bars and a rail
  O.iron=(F,a,z,y0,y1,d)=>{const C=[24,26,27];K.mt(10,C);const k=B.bake;B.bake=false;B.box(F,a,z,y1-.07,y1,d-.05,d+.05,low?'ft':'flrtb');B.box(F,a,z,y0+.03,y0+.08,d-.03,d+.03,'ft');const n=Math.round((z-a)/(low?.42:.205)),H=y1-y0-.1;for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n,r=low?.035:.024;for(const[u,v,A,Z]of low?[[0,1,r,r]]:[[0,1,r*1.1,r*.95]]){const p=y0+.04+u*H,q=y0+.04+v*H;for(const[e,f]of low?[[1,0],[-1,0]]:[[1,0],[-1,0],[0,1],[0,-1]]){if(f)B.q(F,[s+f*A,p,d-A],[s+f*A,p,d+A],[s+f*Z,q,d+Z],[s+f*Z,q,d-Z],[f,0,0],'s');else B.q(F,[s-A,p,d+e*A],[s+A,p,d+e*A],[s+Z,q,d+e*Z],[s-Z,q,d+e*Z],[0,0,e])}}}B.bake=k};
  // three-legged bronze brazier
  O.tripod=(F,s,d,y,H)=>{K.mt(10,[30,31,30]);const k=B.bake;B.bake=false;const q=F.at(s,d);B.lathe(q[0],q[1],[[.06,y+H*.62],[.3,y+H*.7],[.34,y+H*.78],[.26,y+H*.84],[.34,y+H],[.28,y+H*.97],[0,y+H*.9]],low?6:10);for(let i=0;i<3;i++){const a=i*2.094+.5,c=Math.cos(a),e=Math.sin(a),G=K.bare([q[0]+c*.3-e*.03,q[1]+e*.3+c*.03],[q[0]+c*.3+e*.03,q[1]+e*.3-c*.03]);B.box(G,0,.06,y,y+H*.72,-.06,0,'flrb');if(!low)B.box(G,-.02,.08,y,y+.08,-.08,.03)}if(!low)B.lathe(q[0],q[1],[[.2,y+H*.3],[.22,y+H*.32],[.2,y+H*.34]],8);B.bake=k};
  // wreath in low relief
  O.wreath=(F,s,y,r,d)=>{const n=low?6:12;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;B.q(F,[s+Math.sin(a)*r*.68,y-Math.cos(a)*r*.68,d+.03],[s+Math.sin(a)*r,y-Math.cos(a)*r,d+.03],[s+Math.sin(b)*r,y-Math.cos(b)*r,d+.03],[s+Math.sin(b)*r*.68,y-Math.cos(b)*r*.68,d+.03],[0,0,1])}};
  return O}
