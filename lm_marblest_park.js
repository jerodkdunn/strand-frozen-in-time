// The gateway stair outside 140 Park Lane, with the big roundel through its beam, and the old concrete subway pavilion on the island.
import{MAT}from'./builder.js?v=aeb3b9e0';
import{cutOut,mend,fillHole,well,inside}from'./lm_cx_kit.js?v=aeb3b9e0';
import{claim}from'./lm_picc_kit.js?v=aeb3b9e0';
const PV=[[-2482.61,354.61],[-2491.42,352.8],[-2489.8,344.93],[-2491.81,344.52],[-2490.07,336.02],[-2478.05,338.48],[-2479.58,345.92],[-2480.77,345.67]];
// stair: s runs down it from the top step (south-south-east end), t across from the kerb side; the kerb side is the surveyed railing
const Q0=[-2464.39,382.59],Q1=[-2466.19,388.85],LN=Math.hypot(Q1[0]-Q0[0],Q1[1]-Q0[1]),U=[(Q1[0]-Q0[0])/LN,(Q1[1]-Q0[1])/LN],V=[U[1],-U[0]],X=(s,t)=>[Q0[0]+U[0]*s+V[0]*t,Q0[1]+U[1]*s+V[1]*t];
const W=3.9,G=27.9,IN=.18,NS=20,TR=.3,RS=.165,RUN=.15+NS*TR,BOT=G-NS*RS,PIT=LN-.1;
const WELL=well([[X(0,IN),X(0,W-IN)],[X(12,IN),X(12,W-IN)]],[[0,G],[.15,G],[RUN,BOT],[12,BOT]]);
export function deck(x,y){if(Math.hypot(x-Q0[0],y-Q0[1])>16)return null;const t=WELL.hit(x,y);return t!=null&&t>=0&&t<11.5?WELL.level(t):null}
export function parkPlan(ctx){const{D,triF}=ctx;claim(ctx,[9424],'marblest',[PV,[X(-.3,-.3),X(-.3,W+.3),X(LN+.3,W+.3),X(LN+.3,-.3)].reverse()],{keep:['bus','car','cab']});
  const near=(x,y)=>Math.hypot(x+2464.3,y-385.5)<4.5;
  if(D.g){if(D.holes)D.holes=D.holes.filter(h=>{if(!near(h[0],h[1]))return true;const a=h[2]*Math.PI/180;fillHole(D,h[0]+Math.sin(a)*h[4]/2,h[1]+Math.cos(a)*h[4]/2,h[4]*.75+1,triF);return false});
    const n0=D.g.v.length/3,P=[X(.02,IN),X(.02,W-IN),X(PIT,W-IN),X(PIT,IN)];cutOut(D,P);const x=P.map(p=>p[0]*100),y=P.map(p=>p[1]*100);mend(D,n0,[Math.min(...x)-200,Math.min(...y)-200,Math.max(...x)+200,Math.max(...y)+200])}
  if(D.stairs)D.stairs=D.stairs.filter(s=>!near(s[0][0]/100,s[0][1]/100));if(D.fence)D.fence=D.fence.filter(([t,l])=>!(l.length<4&&l.every(p=>near(p[0],p[1])))||false)}
export function park(ctx,K){const{B,low,set,bake,at,fr,wall,box,fine,pl,iron,poly,words}=K,raw=ctx.raw,I=[24,25,27];
  // ------------------------------------------------------------ stair
  {const f=(a,b)=>fr(a,b),g=Math.max(G,raw(...X(1,-.4))),conc=(k=1)=>set(MAT.GRANITE,[150,146,138].map(v=>v*k)),tile=(k=1)=>set(MAT.PLAIN,[212,208,196].map(v=>v*k));
    // walls of the well, inside faces
    const L=f(X(0,IN),X(12,IN)),Rr=f(X(12,W-IN),X(0,W-IN));bake(false,()=>{for(const F of[L,Rr]){at(F,3);tile(.9);const a=F===L?0:12-PIT,z=F===L?PIT:12;B.panel(F,a,z,BOT-.1,g+.02,0,[.35,.35,1,1]);tile(.5);B.panel(F,F===L?PIT:.0,F===L?12:12-PIT,BOT-.1,BOT+2.5,0,[.3,.3,.3,.3])}});
    const E=f(X(PIT,W-IN),X(PIT,IN)).constructor&&fr(X(PIT,IN),X(PIT,W-IN));at(E,1);const Ew=E.L;tile(.8);B.panel(E,0,Ew,BOT+2.5,g+.02,0);const EE=fr(X(12,IN),X(12,W-IN));at(EE,1);tile(.35);B.panel(EE,0,Ew,BOT-.1,BOT+2.5,0);
    B.sel(...X(9,2),'hero');tile(.3);poly([X(PIT,IN),X(12,IN),X(12,W-IN),X(PIT,W-IN)],BOT+2.5,-1);conc(.5);poly([X(RUN,IN),X(12,IN),X(12,W-IN),X(RUN,W-IN)],BOT);pl([250,244,226]);B.emis=130;poly([X(8,1.6),X(9.4,1.6),X(9.4,2.1),X(8,2.1)],BOT+2.48,-1);B.emis=0;
    // steps
    const H=(s)=>fr(X(s,W-IN),X(s,IN)),w=W-2*IN;if(low){const F=H(0);at(F,1);conc(.8);B.q(F,[0,g,-.1],[w,g,-.1],[w,BOT,-RUN],[0,BOT,-RUN],[0,.88,-.48],'t',[1,1,.5,.5])}else for(let i=0;i<=NS;i++){const y=G-i*RS,s=i?.15+(i-1)*TR:0,e=i?.15+i*TR:.15,F=fr(X(s,IN),X(s,W-IN)).constructor?fr(X(e,W-IN),X(e,IN)):0;at(F,w/2);const k=1-.5*i/NS;conc(k);if(i<NS||1)B.q(F,[0,y,e-s],[w,y,e-s],[w,y,0],[0,y,0],[0,1,0],'t');if(i<NS){const r=fr(X(e,IN),X(e,W-IN));conc(k*.8);B.panel(r,0,w,y-RS,y,0);const q=fr(X(e-.05,IN),X(e-.05,W-IN));pl([224,222,210].map(v=>v*k));B.q(q,[0,y+.004,0],[w,y+.004,0],[w,y+.004,.05],[0,y+.004,.05],[0,1,0],'t')}}
    // kerb round three sides, railings on it with a flat bar at the top, heavier posts at the ends
    const side=(a,b,bk)=>{const F=fr(a,b);at(F,F.L/2);conc(1);if(!bk)box(F,0,F.L,g-.3,g+.16,-IN,.02,'flrtb');const d=bk?IN/2:-IN/2;pl(I);if(low){if(!bk)iron(F,0,F.L,g+.16,.95,d,I)}else{at(F,F.L/2,'hi');const n=Math.round(F.L/.125);for(let i=1;i<n;i++){const s=i*F.L/n;box(F,s-.012,s+.012,g+.22,g+1.0,d-.012,d+.012,'flr')}box(F,0,F.L,g+.2,g+.25,d-.025,d+.025,'flrtb');box(F,0,F.L,g+.94,g+.99,d-.025,d+.025,'flrtb')}at(F,F.L/2);pl(I);box(F,0,F.L,g+1.1,g+1.17,d-.035,d+.035,'flrtb');const m=Math.max(1,Math.round(F.L/1.6));for(let i=0;i<=m;i++){const s=Math.min(F.L-.04,Math.max(.04,i*F.L/m));box(F,s-.04,s+.04,g+.1,g+1.15,d-.04,d+.04,'flr')}if(bk)return;ctx.colliders.push(['w',...a,...b]);side(b,a,1)};
    side(X(LN,0),X(0,0));side(X(0,W),X(LN,W));side(X(LN,W),X(LN,0));
    for(const t of[.09,W-.09]){const F=fr(X(.1,t+.07),X(.1,t-.07)).L?fr(X(0,t-.07),X(0,t+.07)):0;at(F,.07);pl(I);B.box(F,0,.14,g+.1,g+1.2,-.14,0,'flrtb')}
    // the gateway
    const s0=3.2,F=fr(X(s0,0),X(s0,W)),J=fr(X(s0+.24,W),X(s0+.24,0)),y1=g+2.95,y0=y1-.36;at(F,W/2);pl(I);for(const a of[-.06,W-.18])box(F,a,a+.24,g,y0+.01,-.24,0,'flr');for(const a of[-.06,W-.18]){const b=fr(X(s0+.24,W-a),X(s0+.24,W-a-.24));at(b,.1);B.panel(b,0,.24,g,y0,0)}at(F,W/2);box(F,-.06,W+.06,y0,y1,-.24,0,'flrtb');at(J,W/2);B.panel(J,-.06,W+.06,y0,y1,0);
    const R=.62,c=W/2,y=(y0+y1)/2,RED=[222,36,38],BLU=[22,36,138],WH=[242,242,240],sg=low?20:36;for(const H of[F,J]){at(H,c);const D=.06;pl(WH);K.disc(H,c,y,R*.64,D+.002,sg);pl(RED);K.arc(H,c,y,[[R*.64,D],[R,D]],sg,0,2*Math.PI);pl(I);K.arc(H,c,y,[[R,D],[R,-.121]],sg,0,2*Math.PI);pl(BLU);box(H,c-R*1.48,c+R*1.48,y-.17,y+.17,D-.06,D+.02,'flrtb');B.emis=70;words(H,'UNDERGROUND',c,y,.33,D+.024,WH,'hum',R*2.75);B.emis=0}ctx.glow.push([...X(s0,c),y,.3]);
    // handrails: one each side, a pair down the middle
    if(!low)for(const[t,col]of[[IN+.1,I],[W-IN-.1,I],[W/2-.14,[176,180,184]],[W/2+.14,[176,180,184]]]){const a=X(-.1+.25,t),b=X(RUN,t);B.sel(a[0],a[1],'hi');pl(col);const m=t>1&&t<3;K.tube([...a,G+.92],[...b,BOT+.95],.024,5);if(m){K.tube([...X(-.25,t),G+.92],[...a,G+.92],.024,5);K.tube([...X(-.25,t),G+.92],[...X(-.25,t),G+.02],.024,5);for(const u of[2,4,6]){const h=G-(u-.15)/TR*RS;K.tube([...X(u,t),h],[...X(u,t),h+.93],.02,4)}}}}
  // ------------------------------------------------------------ pavilion
  {const P=PV,gr=Math.min(...P.map(p=>raw(...p))),g=raw(-2478.3,342),top=g+3.35,C=[178,164,140],con=(k=1)=>set(MAT.CONCRETE,C.map(v=>v*k));
    const slab=(R,y0,y1)=>bake(true,()=>{R.forEach((p,i)=>{const F=fr(p,R[(i+1)%R.length]);at(F,F.L/2);con(1.03);B.panel(F,0,F.L,y0,y1)});B.sel(...R[0],'hero');con(.9);poly(R,y1);con(.72);poly(R,y0,-1)});
    // the closed north part, a hand lower
    const N=[P[0],P[1],P[2],P[7]];N.forEach((p,i)=>{const F=fr(p,N[(i+1)%4],gr-.5,top-.3);bake(true,()=>{at(F,F.L/2);con(.98);B.panel(F,0,F.L,gr-.5,top-.34)});if(i!==2)ctx.colliders.push(['w',...p,...N[(i+1)%4]])});slab(N,top-.36,top-.14);
    // the open south part: a deep roof slab that sails over, square piers at the corners, a low wall, wire mesh, and one bay boarded up
    const S=[P[3],P[4],P[5],P[6]],m=[(P[3][0]+P[5][0])/2,(P[3][1]+P[5][1])/2],O=S.map(p=>[p[0]+(p[0]-m[0])*.09,p[1]+(p[1]-m[1])*.09]);slab(O,top-.34,top);
    const pier=(F,a,z)=>{at(F,(a+z)/2);con();B.bake=true;box(F,a,z,g-.3,top-.3,-.6,0,'flr');B.bake=false;const p=F.at(z,-.6),q=F.at(a,-.6),r=fr([p[0],p[1]],[q[0],q[1]]);B.panel(r,0,z-a,g-.3,top-.3,0)},sill=F=>{at(F,F.L/2);con(1.02);bake(true,()=>box(F,0,F.L,gr-.5,g+.36,-.3,.04,'ftlr'));const p=F.at(F.L,-.3),q=F.at(0,-.3),r=fr([p[0],p[1]],[q[0],q[1]]);con(.8);B.panel(r,0,r.L,gr-.2,g+.36,0)},
      mesh=(F,a,z)=>{at(F,(a+z)/2);pl([120,120,116]);const n=Math.max(1,Math.round((z-a)/1.3));for(let i=0;i<=n;i++){const s=a+(z-a)*i/n;box(F,s-.025,s+.025,g+.36,top-.34,-.34,-.29,'flr')}for(const y of[g+.4,g+1.7,top-.42])box(F,a,z,y,y+.04,-.34,-.29,'ftb');if(!low){at(F,(a+z)/2,'hi');pl([150,150,146]);for(let s=a+.15;s<z;s+=.15)box(F,s-.004,s+.004,g+.4,top-.4,-.32,-.31,'f');for(let y=g+.55;y<top-.4;y+=.15)box(F,a,z,y-.004,y+.004,-.32,-.31,'f')}};
    S.forEach((p,i)=>{const q=S[(i+1)%4],F=fr(p,q),L=F.L;ctx.colliders.push(['w',...p,...q]);if(i===3){bake(true,()=>{at(F,L/2);con();B.panel(F,0,L,gr-.5,top-.3)});const r=fr(q,p);at(r,1);con(.6);B.panel(r,0,r.L,gr-.5,top-.3);return}
      sill(F);pier(F,.02,.72);pier(F,L-.72,L-.02);if(i===2){at(F,L-2);pl([132,106,80]);box(F,L-2.75,L-.72,g+.36,top-.34,-.34,-.24,'flr');const a=F.at(L-.72,-.34),b=F.at(L-2.75,-.34),r=fr([a[0],a[1]],[b[0],b[1]]);B.panel(r,0,r.L,g+.36,top-.34);mesh(F,.72,L-2.75)}else if(i===0){const h=L/2;pier(F,h-.3,h+.3);mesh(F,.72,h-.3);mesh(F,h+.3,L-.72)}else{pier(F,L/2-.3,L/2+.3);mesh(F,.72,L/2-.3);mesh(F,L/2+.3,L-.72)}});
    B.sel(...m,'hero');con(.55);poly(S,g+.02);pl([250,240,214]);B.emis=110;for(const k of[.35,.65]){const a=[S[2][0]*k+S[0][0]*(1-k),S[2][1]*k+S[0][1]*(1-k)];poly([[a[0]-.18,a[1]-.18],[a[0]+.18,a[1]-.18],[a[0]+.18,a[1]+.18],[a[0]-.18,a[1]+.18]],top-.35,-1)}B.emis=0;
  }
}
