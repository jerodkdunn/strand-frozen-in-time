// Shared tools for the north side of Marble Arch: whole blocks walked round wall by wall, with breaks forward, rounded corners and mitred courses.
// A wall is a Frame: s to the right as you face it, d towards you, h metres above sea level. Every piece of wall keeps the measure of its side: c = place along the side as measured on the photographs.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
import{kitOf}from'./lm_bondst_kit.js?v=8b7ed1b1';
import{inset}from'./lm_picc_kit.js?v=8b7ed1b1';
const hyp=Math.hypot,PI=Math.PI;export{inset};
export const mk=ctx=>{const K=kitOf(ctx),{B,low,set,bake,at,wall,jamb,pane,op,box,fine,pl}=K;
  const line=(a,b)=>{const L=hyp(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[t[1],-t[0]];return{a,b,L,t,n,P:(s,d=0)=>[a[0]+t[0]*s+n[0]*d,a[1]+t[1]*s+n[1]*d]}};
  const meet=(A,da,C,dc)=>{const p=A.P(0,da),q=C.P(0,dc),k=A.t[0]*C.t[1]-A.t[1]*C.t[0],u=((q[0]-p[0])*C.t[1]-(q[1]-p[1])*C.t[0])/k;return[p[0]+A.t[0]*u,p[1]+A.t[1]*u]};
  // sides: [{a,b,r (radius of the corner at its end),segs:[{s0,s1,d,...}]}], anticlockwise. Gives the run of walls with their frames
  function round(sides,y0,y1,res=.9){const S=sides.map(q=>({...q,...line(q.a,q.b)})),n=S.length,cor=S.map((A,i)=>{const C=S[(i+1)%n],da=A.segs.at(-1).d,dc=C.segs[0].d,X=meet(A,da,C,dc),th=Math.atan2(A.t[0]*C.t[1]-A.t[1]*C.t[0],A.t[0]*C.t[0]+A.t[1]*C.t[1]),T=A.r*Math.tan(th/2);
      const sa=(X[0]-A.a[0])*A.t[0]+(X[1]-A.a[1])*A.t[1]-T,sc=(X[0]-C.a[0])*C.t[0]+(X[1]-C.a[1])*C.t[1]+T,p=A.P(sa,da),O=[p[0]-A.n[0]*A.r,p[1]-A.n[1]*A.r],a0=Math.atan2(A.n[1],A.n[0]),N=A.cn||7,pts=Array.from({length:N+1},(_,k)=>[O[0]+Math.cos(a0+th*k/N)*A.r,O[1]+Math.sin(a0+th*k/N)*A.r]);return{sa,sc,pts,O}});
    const E=[];S.forEach((A,i)=>{const G=A.segs;G.forEach((g,j)=>{const s0=j?g.s0:cor[(i+n-1)%n].sc,s1=j<G.length-1?g.s1:cor[i].sa;if(j&&Math.abs(G[j-1].d-g.d)>.01)E.push({...(g.d>G[j-1].d?g:G[j-1]),p:[A.P(s0,G[j-1].d),A.P(s0,g.d)],ret:1,side:A.k,s0:0,s1:0,k:'ret'});E.push({...g,p:[A.P(s0,g.d),A.P(s1,g.d)],side:A.k,s0,s1})});E.push({...A.cor,p:cor[i].pts,arc:1,side:A.k,s0:0,k:A.cor?.k||'arc'})});
    const dir=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),m=E.length;
    E.forEach((e,i)=>{const P=E[(i+m-1)%m].p,Q=E[(i+1)%m].p,w=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a},k0=Math.tan(w(dir(e.p[0],e.p[1])-dir(P.at(-2),P.at(-1)))/2),k1=Math.tan(w(dir(Q[0],Q[1])-dir(e.p.at(-2),e.p.at(-1)))/2),F=new Frame(e.p,k0,k1);F.R=null;if(F.L>1.2){const R=B.rect(F.L,y1-y0,res);R.y0=y0;R.pts=F.p;F.R=R}e.F=F;e.L=F.L});return E}
  // courses: run on a whole wall they turn the corners
  const course=(e,pr,tol=.07)=>{at(e.F,e.L/2);B.mould(e.F,0,e.L,low?K.thin(pr,tol):pr)};
  const some=(F,a,z,pr)=>B.mould(F,a,z,low?K.thin(pr,.07):pr,{m0:1e-9,m1:1e-9});
  // openings of a wall: [centre on the side, width, bottom, top]
  const ops=(e,L)=>L.map(([c,w,y0,y1,o])=>({...op(c-e.s0,w,y0,y1),...o}));
  // sash window in an opening already cut: reveals in the wall's own stone, glass, sill
  const sash=(F,p,o={})=>{const d=o.d||0,g=d-(o.dep??.2);jamb(F,p,d,g,{sill:o.sill===0?undefined:0});pane(F,p,g+.01,o.t??0,o.frame||[40,42,46],{seed:o.seed});if(o.sill===0)return;if(low)B.q(F,[p.a,p.y0,d],[p.z,p.y0,d],[p.z,p.y0,g],[p.a,p.y0,g],[0,1,0],'t');else box(F,p.a-.1,p.z+.1,p.y0-.12,p.y0,g,d+.07,'flrtb')};
  // blocks with open joints on a wall
  const rust=(F,a,z,y0,y1,h,o={})=>{if(z-a<.1)return;const n=Math.max(1,Math.round((y1-y0)/h)),q=(y1-y0)/n,d=o.d||0,t=o.t??.06,g=o.g??.03;if(low){B.box(F,a,z,y0,y1,d,d+t*.5,'flr');return}const k=B.kind;at(F,(a+z)/2,o.kind||'hi');for(let i=0;i<n;i++)B.box(F,a,z,y0+i*q+g,y0+(i+1)*q-g,d,d+t,'flrtb');at(F,(a+z)/2,k)};
  const teeth=(e,y0,y1,d0,d1,p)=>{if(low)return;const n=Math.max(1,Math.round(e.L/p)),q=e.L/n;at(e.F,e.L/2,'hi');for(let i=0;i<n;i++){const c=(i+.5)*q;B.box(e.F,c-q*.27,c+q*.27,y0,y1,d0,d1,'flrb',.85)}};
  // flag on a pole: x,y foot, h foot, H height of pole; the cloth hangs along way hd
  function flag(x,y,h,H,hd,o={}){const a=hd*PI/180,u=[Math.sin(a),Math.cos(a)],w=o.w||1.9,t=o.t||1.15,y1=h+H-.1;B.sel(x,y,'hero');pl([226,226,224]);B.lathe(x,y,[[.05,h],[.035,h+H],[0,h+H+.06]],6);const N=low?2:5,P=Array.from({length:N+1},(_,i)=>{const f=i/N,v=Math.sin(f*5.2)*.13*f;return[x+u[0]*w*f-u[1]*v,y+u[1]*w*f+u[0]*v,-f*f*.34]});
    for(let i=0;i<N;i++)for(const g of[1,-1]){const A=P[i],C=P[i+1],F=g>0?K.fr([A[0],A[1]],[C[0],C[1]]):K.fr([C[0],C[1]],[A[0],A[1]]),l=F.L,ya=g>0?A[2]:C[2],yc=g>0?C[2]:A[2],f=j=>g>0?j/N:1-j/N;const q=(c,t0,t1,a0,a1,b0,b1,d)=>{pl(c);B.q(F,[l*t0,y1-t+ya+(yc-ya)*t0+a0*t,d],[l*t1,y1-t+ya+(yc-ya)*t1+b0*t,d],[l*t1,y1-t+ya+(yc-ya)*t1+b1*t,d],[l*t0,y1-t+ya+(yc-ya)*t0+a1*t,d],[0,0,1])};
      q(o.c||[24,42,110],0,1,0,1,0,1,.004);if(o.c)continue;const X=j=>g>0?(i+j)/N:(N-i-1+j)/N,f0=X(0),f1=X(1);
      for(const[col,hw,d]of[[[238,238,236],.17,.008],[[200,24,44],.055,.012]]){for(const s of[1,-1]){const Y=f=>.5+s*(f-.5),c=v=>Math.max(0,Math.min(1,v));q(col,0,1,c(Y(f0)-hw*.7),c(Y(f0)+hw*.7),c(Y(f1)-hw*.7),c(Y(f1)+hw*.7),d)}}
      for(const[col,hw,d]of[[[238,238,236],.17,.016],[[200,24,44],.1,.02]]){q(col,0,1,.5-hw,.5+hw,.5-hw,.5+hw,d);const z=hw*t/w,a=Math.max(0,(.5-z-f0)*N),b=Math.min(1,(.5+z-f0)*N);if(b>a)q(col,a,b,0,1,0,1,d)}}}
  // softened run of points (corners cut once), ends kept
  const soft=(P,n=1)=>{for(let k=0;k<n;k++){const o=[P[0]];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if(i)o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25]);if(i<P.length-2)o.push([a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(P.at(-1));P=o}return P};
  // a long wall that follows many points
  const long=(P,y0,y1,res=.9)=>{const F=new Frame(P);const R=B.rect(F.L,y1-y0,res);R.y0=y0;R.pts=F.p;F.R=R;return F};
  return{...K,ctx,line,meet,round,course,some,ops,sash,rust,teeth,flag,soft,long}};
