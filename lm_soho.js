// The timber-framed hut in the middle of Soho Square: brick below, a jettied black-and-white storey, four gables under a steep tiled roof.
import{MAT,Frame}from'./builder.js?v=8824ff79';
export function plan(ctx){for(const b of ctx.D.b)if(b.i===27595||b.o===27595)b.hero='soho'}
export function build(ctx){
  const{B,D,raw,colliders}=ctx,b=D.b.find(b=>b.i===27595);if(!b)return;const p=[];for(let i=0;i<b.p.length;i+=2)p.push([b.p[i]/100,b.p[i+1]/100]);
  const c=[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length],z=Math.min(...p.map(q=>raw(...q))),n=p.length,OAK=[46,38,32],LIME=[226,218,198],BR=[128,74,56],TILE=[122,68,50];B.flag=0;
  const grow=k=>p.map(q=>{const l=Math.hypot(q[0]-c[0],q[1]-c[1]);return[c[0]+(q[0]-c[0])*(l+k)/l,c[1]+(q[1]-c[1])*(l+k)/l]});
  const lo=grow(-.25),up=grow(.16),ev=grow(.62),Z1=z+2.75,Z2=z+5.1,EV=Z2-.12,TOP=z+9.1;
  const side=(P,i)=>{const F=new Frame([P[i],P[(i+1)%n]]);F.R=null;return F};
  // a timber between two points on a wall
  const beam=(F,s0,h0,s1,h1,w,d)=>{const l=Math.hypot(s1-s0,h1-h0),x=-(h1-h0)/l*w/2,y=(s1-s0)/l*w/2;B.q(F,[s0+x,h0+y,d],[s0-x,h0-y,d],[s1-x,h1-y,d],[s1+x,h1+y,d],[0,0,1]);for(const k of[1,-1])B.q(F,[s0+x*k,h0+y*k,0],[s0+x*k,h0+y*k,d],[s1+x*k,h1+y*k,d],[s1+x*k,h1+y*k,0],[x*k/w*2,y*k/w*2,0],'s')};
  for(let i=0;i<n;i++){
    const F=side(lo,i),G=side(up,i),L=F.L,M=G.L;B.sel(c[0],c[1],'base');B.bake=true;
    B.m=MAT.BRICK;B.c=BR;B.panel(F,0,L,z-.3,Z1-.2,0);B.m=MAT.STUCCO;B.c=LIME;B.panel(G,0,M,Z1,Z2,0);B.bake=false;
    // the underside of the jetty and its joist ends
    B.m=MAT.PLAIN;B.c=OAK;B.box(G,0,M,Z1-.2,Z1+.06,-.5,.06);for(let s=.3;s<M-.2;s+=.42)B.box(G,s,s+.14,Z1-.36,Z1-.2,-.45,.02);
    B.sel(c[0],c[1],'hi');B.m=MAT.GRANITE;B.c=[150,146,136];B.box(F,-.03,L+.03,z-.3,z+.3,0,.08);B.m=MAT.PLAIN;B.c=OAK;
    for(const s of[0,L-.2])B.box(F,s,s+.2,z+.3,Z1-.2,0,.09);B.box(F,0,L,Z1-.52,Z1-.36,0,.07);
    if(i%4===1){B.c=[58,44,34];B.box(F,L/2-.52,L/2+.52,z+.05,z+2.12,0,.05);B.c=OAK;B.box(F,L/2-.64,L/2-.52,z+.05,z+2.26,0,.1);B.box(F,L/2+.52,L/2+.64,z+.05,z+2.26,0,.1);B.box(F,L/2-.64,L/2+.64,z+2.12,z+2.26,0,.11);for(let s=-.34;s<.5;s+=.17)B.box(F,L/2+s-.006,L/2+s+.006,z+.1,z+2.1,.05,.056);B.c=[30,30,30];B.box(F,L/2+.36,L/2+.42,z+1,z+1.16,.05,.1)}
    else{beam(F,.2,z+1.7,.85,Z1-.42,.13,.07);beam(F,L-.2,z+1.7,L-.85,Z1-.42,.13,.07)}
    // the upper storey: studs, a middle rail, curved braces near enough straight, a leaded window
    for(const s of[0,M-.2])B.box(G,s,s+.2,Z1,Z2,0,.07);B.box(G,0,M,Z2-.2,Z2,0,.07);const a=M/2-.62,e=M/2+.62;for(const s of[a-.14,e])B.box(G,s,s+.14,Z1+.06,Z2-.2,0,.065);B.box(G,a,e,Z1+.72,Z1+.86,0,.09);
    beam(G,.2,Z1+.1,a-.14,Z1+1.35,.12,.05);beam(G,M-.2,Z1+.1,e+.14,Z1+1.35,.12,.05);B.box(G,.2,a-.14,Z1+1.35,Z1+1.47,0,.055);B.box(G,e+.14,M-.2,Z1+1.35,Z1+1.47,0,.055);for(const s of[.32,.67])B.box(G,a+(e-a)*s-.05,a+(e-a)*s+.05,Z1+.06,Z1+.72,0,.055);
    B.c=[44,54,60];B.panel(G,a,e,Z1+.86,Z2-.2,.02);B.c=[70,70,66];for(let k=1;k<9;k++)B.box(G,a+(e-a)*k/9-.007,a+(e-a)*k/9+.007,Z1+.86,Z2-.2,.02,.032);for(let k=1;k<6;k++)B.box(G,a,e,Z1+.86+(Z2-Z1-1.06)*k/6-.007,Z1+.86+(Z2-Z1-1.06)*k/6+.007,.02,.03);B.c=OAK;for(const k of[1/3,2/3])B.box(G,a+(e-a)*k-.04,a+(e-a)*k+.04,Z1+.86,Z2-.2,0,.07);
    colliders.push(['w',...p[i],...p[(i+1)%n]])}
  // the roof: a tiled tent rising to a short post, crossed by four gables
  const face=(P,col,m)=>{B.m=m;B.c=col;const u=[P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]],v=[P[2][0]-P[0][0],P[2][1]-P[0][1],P[2][2]-P[0][2]];let q=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...q)*(q[2]<0?-1:1);q=q.map(k=>k/l);const w=Math.hypot(q[0],q[1])||1,id=P.map(a=>B.v(a[0],a[1],a[2],...q,(-q[1]*a[0]+q[0]*a[1])/w,a[2]*1.25,1/2048,1/2048));for(let i=2;i<id.length;i++)B.tri(id[0],id[i-1],id[i])};
  B.sel(c[0],c[1],'base');B.bake=true;for(let i=0;i<n;i++){const a=ev[i],d=ev[(i+1)%n];face([[...a,EV],[...d,EV],[...c,TOP]],TILE,MAT.SLATE);face([[...d,EV-.02],[...a,EV-.02],[...up[i],Z2-.02],[...up[(i+1)%n],Z2-.02]].slice(0,3),OAK,MAT.PLAIN)}
  for(let i=0;i<n;i+=2){const G=side(up,i),M=G.L,h=1.85,o=.34,mid=G.at(M/2,.3),R=[mid[0],mid[1],Z2+h],Q=(s,d,h)=>{const q=G.at(s,d);return[q[0],q[1],h]},t=(Z2+h-EV)/(TOP-EV),back=[mid[0]+(c[0]-mid[0])*Math.min(1,t+.12),mid[1]+(c[1]-mid[1])*Math.min(1,t+.12),Z2+h];
    B.bake=true;face([Q(-.12,.3,Z2-.1),R,back,Q(-.12,-1.3,Z2-.1)],TILE,MAT.SLATE);face([Q(M+.12,.3,Z2-.1),R,back,Q(M+.12,-1.3,Z2-.1)],TILE,MAT.SLATE);B.bake=false;
    B.m=MAT.STUCCO;B.c=LIME;const x=[Q(0,.02,Z2),Q(M,.02,Z2),Q(M/2,.02,Z2+h-.1)],id=x.map((a,k)=>B.v(a[0],a[1],a[2],G.at(0,1)[0]-G.at(0,0)[0],G.at(0,1)[1]-G.at(0,0)[1],0,k,a[2],1/2048,1/2048));B.tri(...id);
    B.sel(c[0],c[1],'hi');B.m=MAT.PLAIN;B.c=OAK;for(const k of[0,1])beam(G,k?M+.12:-.12,Z2-.12,M/2,Z2+h,.24,.31);B.box(G,M/2-.07,M/2+.07,Z2,Z2+h-.2,.02,.08);B.box(G,M*.27,M*.73,Z2+.78,Z2+.9,.02,.08);for(const k of[.3,.7])B.box(G,M*k-.05,M*k+.05,Z2,Z2+.8,.02,.07);B.sel(c[0],c[1],'base')}
  B.bake=false;B.sel(c[0],c[1],'hi');B.m=MAT.LEAD;B.c=[96,98,100];B.lathe(c[0],c[1],[[.34,TOP-.55],[.2,TOP-.1],[.1,TOP+.1],[.16,TOP+.24],[.05,TOP+.36],[.02,TOP+.95],[0,TOP+.96]],10)
}
