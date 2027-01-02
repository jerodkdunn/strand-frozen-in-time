// Shared pieces for the junction at Knightsbridge station: bays that carry their mouldings round them, gables, dormers, chimneys, slate slopes.
// A wall is a Frame: s to the right as you face it, d towards you, h metres above sea level.
import{MAT}from'./builder.js?v=8b7ed1b1';
import{mk}from'./lm_marblest_kit.js?v=8b7ed1b1';
export const SLATE=[92,96,104],LEADC=[132,136,136],SASH=[228,226,218],BLK=[24,25,27],GREY=[74,78,84],WHITE=[240,240,236],BLUE=[24,34,120],RED=[206,32,36];
export const kitFor=ctx=>{const K=mk(ctx),{B,low,set,bake,at,fr,wall,op,box,fine,pl,slab,poly,sub,face}=K,PI=Math.PI;
  // on the headset a window is its glass set flush in the opening, and the small strings are left out
  const win=low?(F,p,o={})=>{K.pane(F,p,(o.d??0)-.02,o.t??0,o.frame||SASH,{seed:o.seed,fw:o.fw})}:K.win;
  const deep=pr=>{let a=9,z=-9;for(const[d]of pr){a=Math.min(a,d);z=Math.max(z,d)}return z-a>.3},run=(P,pr,o)=>{if(!low||deep(pr))K.run(P,pr,o)},mld=(F,a,z,pr,o)=>{if(!low||deep(pr))K.mld(F,a,z,pr,o)};
  // turned balusters: each a folded strip with its two swellings
  const balusters=(F,a,z,h0,h1,d,p=.24,r=.08)=>{const n=Math.max(1,Math.round((z-a)/p)),q=(z-a)/n,H=h1-h0,R=[[r*.6,0],[r,.36],[r*.45,.84],[r*.8,1]];for(let i=0;i<n;i++){const s=a+(i+.5)*q;for(let k=0;k<3;k++){const[u,y]=R[k],[v,w]=R[k+1];for(const g of[-1,1])B.q(F,[s,h0+y*H,d+u*.9],[s+g*u,h0+y*H,d-.02],[s+g*v,h0+w*H,d-.02],[s,h0+w*H,d+v*.9],[g*.7,0,.7],'f',k?[1,.7,.7,1]:[.7,.5,.7,1])}}};
  // a moulding that follows the plan of a bay: S = [[s,d]...] on wall F; the outside is on the right of travel
  const round3=(F,S,pr,o={})=>run(S.map(([s,d])=>{const p=F.at(s,d);return[p[0],p[1]]}),pr,o);
  // three-sided bay with white sashes: section [[s,d]...], window bands [[y0,y1]...]
  const canted=(F,S,h0,h1,W,o={})=>{for(let i=0;i<S.length-1;i++){const[a,b]=[S[i],S[i+1]],G=sub(F,a[0],a[1],b[0],b[1]);if(G.L<.05)continue;const e=o.e??.1,n=o.split?.[i]||1,O=[];for(const[y0,y1]of W)for(let k=0;k<n;k++)O.push(op((k+.5)*G.L/n,G.L/n-2*e,y0,y1));set(o.m,o.c);bake(true,()=>wall(G,0,G.L,h0,h1,O));for(const p of O){set(o.m,o.c);win(G,p,{dep:o.dep??.13,t:0,frame:SASH,fr:0})}}};
  // flat lid or soffit over a bay
  const lid=(F,S,h,up=1)=>{const P=S.map(([s,d])=>{const p=F.at(s,d);return[p[0],p[1]]});const A=P.reduce((m,p,i)=>{const q=P[(i+1)%P.length];return m+p[0]*q[1]-q[0]*p[1]},0);B.poly(A<0?P.slice().reverse():P,[],h,up,ctx.triF)};
  // sloping face of slate between two levels of an outline drawn in
  const slopes=(P,Q,h0,h1,c=SLATE,skip=[])=>{const n=P.length;set(MAT.SLATE,c);for(let i=0;i<n;i++){if(skip.includes(i))continue;const a=P[i],b=P[(i+1)%n],e=Q[(i+1)%n],f=Q[i],t=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...t)||1;if(l<.05)continue;B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');face([[...a,h0],[...b,h0],[...e,h1],[...f,h1]],[t[1]/l,-t[0]/l,.5])}};
  // the curved head of a gable: points of a half circle or a flat arc
  const bow=(c,w,y,r,n=8)=>{const R=(w*w/4+r*r)/2/r,o=[];n=low?4:n;for(let i=0;i<=n;i++){const x=w/2-w*i/n;o.push([c+x,y+r-R+Math.sqrt(Math.max(0,R*R-x*x))])}return o};
  // pediment standing on a wall: segmental (r) or pointed, with its moulded edge
  const ped=(F,c,w,y,r,d0,d1,o={})=>{const P=o.pt?[[c+w/2,y],[c,y+r],[c-w/2,y]]:bow(c,w,y,r),pj=o.pj??.16;slab(F,P,d0,d1,{edge:true});for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(a[0]-b[0],a[1]-b[1]),n=[(a[1]-b[1])/l*-1,(a[0]-b[0])/l],t=.16,N=[n[0],n[1],0],A=[a[0]+n[0]*t,a[1]+n[1]*t],C=[b[0]+n[0]*t,b[1]+n[1]*t];
      B.q(F,[C[0],C[1],d1+pj],[A[0],A[1],d1+pj],[a[0],a[1],d1+pj*.3],[b[0],b[1],d1+pj*.3],[0,-.5,.86],'f',[1,1,.6,.6]);B.q(F,[C[0],C[1],d0],[A[0],A[1],d0],[A[0],A[1],d1+pj],[C[0],C[1],d1+pj],N,'t')}
    mld(F,c-w/2-.1,c+w/2+.1,[[d1,y-.2],[d1+.06,y-.18],[d1+.1,y-.08],[d1+pj,y-.05],[d1+pj,y+.02],[d1,y+.05]])};
  // scrolled bracket under a balcony
  const scroll=(F,s,y0,y1,d0,d1,w=.3)=>{const n=low?1:4,a=s-w/2,z=s+w/2,C=[];for(let i=0;i<=n;i++){const u=i/n;C.push([d0+(d1-d0)*Math.pow(Math.sin(u*PI/2),1.35),y0+(y1-y0)*(1-Math.cos(u*PI/2))])}
    for(let i=0;i<n;i++){const[p,y]=C[i],[q,v]=C[i+1],l=Math.hypot(q-p,v-y)||1;B.q(F,[a,y,p],[z,y,p],[z,v,q],[a,v,q],[0,-(q-p)/l,(v-y)/l],'f',[.6,.6,.75,.75]);for(const[x,g]of[[a,-1],[z,1]])B.q(F,[x,y,d0],[x,y,p],[x,v,q],[x,v,d0],[g,0,0],'s',[.7,.85,.9,.7])}};
  // chimney stack: brick shaft with stone bands, oversailing top and pots
  const stack=(x,y,hd,w,d,h0,h1,o={})=>{B.sel(x,y,'hero');set(MAT.BRICK,o.c||[150,80,56]);K.bx(x,y,hd,w,d,h0,h1-.9);set(MAT.STUCCO,o.b||[120,92,74]);K.bx(x,y,hd,w+.16,d+.16,h1-1.5,h1-1.35);K.bx(x,y,hd,w+.2,d+.2,h1-.9,h1-.6);K.bx(x,y,hd,w+.42,d+.42,h1-.6,h1-.3);K.bx(x,y,hd,w+.1,d+.1,h1-.3,h1);if(low)return;const a=hd*PI/180,t=[-Math.cos(a),Math.sin(a)],nn=[Math.sin(a),Math.cos(a)],L=d>w?d:w,u=d>w?nn:t,n=Math.max(2,Math.round(L/.8));B.sel(x,y,'hi');set(MAT.PLAIN,[176,92,60]);for(let i=0;i<n;i++){const k=((i+.5)/n-.5)*L;B.lathe(x+u[0]*k,y+u[1]*k,[[.14,h1],[.11,h1+.5],[.14,h1+.52],[.13,h1+.62]],6)}};
  const vase=(F,s,y,d,k=1)=>{const p=F.at(s,d);B.lathe(p[0],p[1],(low?[[.16,0],[.2,.55],[0,1]]:[[.16,0],[.08,.18],[.22,.5],[.09,.7],[.12,.82],[0,1.02]]).map(q=>[q[0]*k,y+q[1]*k]),low?4:6)};
  const post=F=>{for(let i=0;i<F.p.length-1;i++)ctx.colliders.push(['w',...F.p[i],...F.p[i+1]])};
  const gnd=(F,s,d=.3)=>{const p=F.at(s,d);return ctx.GH(p[0],p[1])};
  // square text set as letters standing off a wall
  return{...K,win,run,mld,balusters,canted,round3,lid,slopes,bow,ped,scroll,stack,vase,post,gnd}};
