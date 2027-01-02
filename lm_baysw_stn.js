// Bayswater Station: the low stone-and-stock front of 1868 under its balustrade, and the glass canopy on white columns that stands over the pavement before it.
// Heights and openings measured on street photographs of 2015 and 2021 with cameras solved against the survey's plan. Metres above sea level.
import{MAT}from'./builder.js?v=8b7ed1b1';
import{IVORY,BLACK}from'./lm_ug_kit.js?v=8b7ed1b1';
const S0=[-4511.08,272.21],S1=[-4513.74,294.17],SW=[-4511.86,277.85],SE=[-4508.2,278.41],NE=[-4509.38,287.98],NW=[-4513.0,287.4];
export const CAN=[NE,NW,SW,SE];
const STO=[166,155,132],STD=[138,128,106],YB=[128,112,84],NAVY=[16,24,84],WHT=[214,218,216],G=23.5;
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
export function station(ctx,K){const{B,low,set,bake,fr,at,fine,mld,run,op,wall,jamb,back,pane,box,slab,poly,pl,say,roundel,balustrade,arc,disc,iron}=K;
  const st=(c=STO)=>set(MAT.STUCCO,c);B.R=null;B.ao=1;B.flag=0;B.emis=0;
  // ---- the front -----------------------------------------------------------------------------------------------------------------
  const F=fr(S0,S1,23,30),L=F.L,A=op(2.75,4.7,23,26.5),E=op(10.7,3.6,23,26.72),D=op(14.1,1.1,23,25.9),C=op(18.6,5.9,23.0,26.3),OP=[A,E,D,C];
  at(F,L/2);bake(true,()=>{st();wall(F,0,L,23,28.55,OP);set(MAT.BRICK,YB);B.panel(F,0,L,28.55,29.3);st();B.panel(F,0,L,29.3,30.05)});
  // top: cornice on a row of small blocks, and the balustrade between square dies
  at(F,L/2);st();mld(F,0,L,[[0,29.28],[.07,29.3],[.07,29.42],[.2,29.5],[.42,29.72],[.42,29.9],[.48,29.98],[.48,30.05],[0,30.08]]);if(!low){at(F,L/2,'hi');for(let s=.2;s<L;s+=.42)box(F,s-.07,s+.07,29.52,29.7,.05,.36,'flrb')}
  {const dies=[];for(let s=.4;s<L+.1;s+=2.38)dies.push([Math.min(s,L-.3),.3]);at(F,L/2);st([168,158,136]);balustrade(F,0,L,30.07,.86,.12,.34,dies,.27);if(!low)fine(F,L/2,()=>{st(STO);for(const[c,w]of dies)box(F,c-w-.05,c+w+.05,30.9,31.0,-.32,.22,'flrtb')})}
  // string course, plinth, piers
  at(F,L/2);st();mld(F,0,L,[[0,28.5],[.06,28.52],[.12,28.62],[.12,28.7],[0,28.74]]);
  const pier=(a,z,top=28.5)=>{at(F,(a+z)/2);st();box(F,a,z,23,top,0,.14,'flr');st();box(F,a-.05,z+.05,top-.42,top,0,.2,'flrtb');box(F,a-.04,z+.04,23,23.75,0,.19,'flrt')};
  for(const[a,z]of[[0,.36],[5.2,5.75],[7.95,8.6],[12.8,13.4],[14.85,15.45],[21.6,22.1]])pier(a,z);
  // carved panel over the way in
  fine(F,10.7,()=>{st(STD);box(F,8.9,12.5,26.9,27.05,0,.1,'flrtb');box(F,9.2,12.2,27.25,28.2,0,.035,'flrtb');say(F,'BAYSWATER',10.7,27.72,.62,.055,[146,134,110],'rom',.9)});
  // the hall
  const J=(p,c=STO)=>{at(F,(p.a+p.z)/2);st(c);jamb(F,p,0,-.45,{sill:0})};J(E);
  {const d0=-.45,D1=-7.5,a=E.a-1.6,z=E.z+1.4,y0=G-.02,y1=27;at(F,10.7);bake(true,()=>{pl([150,146,134]);B.panel(F,a,z,y0,y1,D1,[.4,.4,.5,.5]);for(const[s,g]of[[a,1],[z,-1]])B.q(F,[s,y0,d0],[s,y0,D1],[s,y1,D1],[s,y1,d0],[g,0,0],'s',[.45,.3,.4,.55]);for(const[p,q]of[[a,E.a],[E.z,z]])B.q(F,[p,y0,d0-.01],[q,y0,d0-.01],[q,y1,d0-.01],[p,y1,d0-.01],[0,0,-1],'f',[.4,.4,.5,.5]);pl([112,106,98]);B.q(F,[a,y0,d0+.46],[z,y0,d0+.46],[z,y0,D1],[a,y0,D1],[0,1,0],'t',[.7,.7,.4,.4]);pl([196,194,186]);B.q(F,[a,y1,d0],[z,y1,d0],[z,y1,D1],[a,y1,D1],[0,-1,0],'t',[.5,.5,.4,.4])});
    if(!low){at(F,10.7,'hi');pl([236,234,222]);B.emis=150;for(const d of[-1.9,-3.9,-5.9])box(F,9.2,12.2,26.92,26.98,d-.09,d+.09,'fb');B.emis=0;
      // ticket gates and the sign over them
      set(MAT.PLAIN,Object.assign([150,154,158],{mt:.8}));for(let i=0;i<5;i++){const s=8.1+i*1.25;box(F,s-.13,s+.13,y0,G+1.02,-5.6,-4.1,'flrt')}pl([196,30,34]);for(let i=0;i<4;i++){const s=8.72+i*1.25;box(F,s-.42,s-.04,G+.35,G+.95,-4.9,-4.87,'fr');box(F,s+.04,s+.42,G+.35,G+.95,-4.9,-4.87,'fl')}
      pl([18,30,120]);box(F,8.6,12.8,26.2,26.6,-4.1,-4.0,'flrtb');say(F,'District and Circle lines',10.7,26.4,.3,-3.975,[240,240,240],'hum',.8);pl([60,62,64]);box(F,7.6,8.2,G,G+2.05,-2.6,-1.9,'flrt');pl([20,40,130]);box(F,7.68,8.12,G+.9,G+1.8,-1.9,-1.88,'f');
      // the folding gates drawn back
      pl([54,58,60]);for(const[s,g]of[[E.a+.05,1],[E.z-.05,-1]])for(let i=0;i<7;i++){const q=s+g*i*.055;box(F,q-.012,q+.012,G,26.6,-.4,-.36,'flr')}}}
  // shop on the left: souvenirs under a dark blind; white door; low tiled shop on the right
  const shop=(p,c,o={})=>{J(p);at(F,(p.a+p.z)/2);pl(c);pane(F,op((p.a+p.z)/2,p.z-p.a,G+.05,o.tr),-.3,2,c,{seed:o.seed});box(F,p.a,p.z,23,G+.35,-.32,-.2,'ft');box(F,p.a,p.z,o.tr-.03,p.y1,-.3,-.16,'fb');if(!low){const n=Math.round((p.z-p.a)/1.45);for(let i=0;i<=n;i++){const s=p.a+(p.z-p.a)*i/n;box(F,Math.max(p.a,s-.05),Math.min(p.z,s+.05),23,o.tr,-.3,-.2,'flr')}}};
  shop(A,[30,30,32],{tr:25.85,seed:3});fine(F,2.7,()=>{pl([26,28,34]);box(F,.45,5.1,25.95,26.5,-.05,.1,'flrtb');say(F,'GIFTS & SOUVENIRS',2.78,26.23,.44,.12,[240,236,220],'sans',.85)});
  shop(C,[226,228,228],{tr:25.7,seed:9});fine(F,18.6,()=>{pl([228,228,226]);box(F,15.6,21.6,25.8,26.4,-.05,.1,'flrtb')});
  J(D);at(F,14.1);pl([222,222,218]);back(F,D,-.3,1);if(!low)fine(F,14.1,()=>{pl([200,200,196]);box(F,13.75,14.45,23.6,24.6,-.3,-.27,'f');box(F,13.75,14.45,24.75,25.65,-.3,-.27,'f')});
  // posters and the line map on the blank stretch
  if(!low){at(F,6.9,'hi');for(const[a,z,c]of[[5.95,6.85,[36,74,132]],[6.98,7.85,[190,70,60]]]){set(MAT.PLAIN,Object.assign([168,170,172],{mt:.8}));box(F,a-.05,z+.05,24.3,26.1,0,.06,'flrtb');pl(c);B.panel(F,a,z,24.35,26.05,.07);pl([232,232,226]);B.panel(F,a+.08,z-.08,24.45,24.85,.075);B.panel(F,a+.1,z-.3,25.72,25.84,.075);B.panel(F,a+.1,z-.45,25.52,25.62,.075);pl(c.map(v=>v*.55+70));arc(F,(a+z)/2,25.18,[[.1,.076],[.27,.076]],14,0,Math.PI*2)}for(const[x,k]of[[5.3,.4],[1,1],[3.7,1]]){pl([60,60,62]);box(F,x-.36*k,x+.36*k,G+.12,G+1.85,.48,.56,'flrt');for(let j=0;j<6;j++)for(let q=0;q<4;q++){pl([[150,52,50],[58,80,120],[200,190,150],[78,104,84],[190,196,200],[120,90,70],[210,150,60]][(j*5+q*3+Math.round(x*2))%7]);B.panel(F,x-.33*k+q*.17*k,x-.19*k+q*.17*k,G+.3+j*.25,G+.5+j*.25,.57)}}}
  ctx.colliders.push(['w',...S0,...F.at(E.a,0).slice(0,2)],['w',...F.at(E.z,0).slice(0,2),...S1]);
  // ---- the canopy ------------------------------------------------------------------------------------------------------------------
  const H0=27.5,H1=28.08,Q=[NE,NW,SW,SE],FS=fr(SW,SE,H0,H1),FE=fr(SE,NE,H0,H1),FN=fr(NE,NW,H0,H1);
  for(const[W,t]of[[FS,1],[FE,2],[FN,0]]){at(W,W.L/2);pl(NAVY);box(W,-.02,W.L+.02,H0,H1,-.1,0,'flrtb');const bk=fr(W.at(W.L,-.1).slice(0,2),W.at(0,-.1).slice(0,2));pl(WHT);B.panel(bk,0,W.L,H0,H1,.005);box(W,-.05,W.L+.05,H1,H1+.07,-.14,.07,'flrtb');box(W,-.03,W.L+.03,H0-.05,H0,-.12,.03,'flrtb');
    fine(W,W.L/2,()=>{pl([120,128,170]);const n=W.L>6?4:2;for(let i=1;i<n;i++)box(W,W.L*i/n-.012,W.L*i/n+.012,H0,H1,0,.008,'flr')})}
  at(FS,2.5);say(FS,'BAYSWATER',2.42,27.79,.56,.02,[240,240,240],'hum',.86);at(FE,4.8);say(FE,'BAYSWATER STATION',4.83,27.79,.48,.02,[240,240,240],'hum',.86);
  // glass: three slopes up to a flat top, white bars on them
  {const t=.3,ins=(a,b,s,d)=>{const f=fr(a,b);return f.at(s,-d).slice(0,2)},P=[SW,SE,NE,NW],U=[ins(SW,SE,.02,1.05),ins(SW,SE,FS.L-1.15,1.05),ins(SE,NE,FE.L-1.05,1.15),ins(NE,NW,FN.L-.02,1.05)],y0=28.15,y1=29.12,GLS=[150,172,178];
    at(FE,4.8);pl(GLS);for(let i=0;i<3;i++){const f=fr(P[i],P[i+1]),l=p=>(p[0]-P[i][0])*f.tx+(p[1]-P[i][1])*f.ty,g=p=>(p[0]-P[i][0])*f.nx+(p[1]-P[i][1])*f.ny,a=U[i],b=U[i+1],dp=Math.hypot(1.05,y1-y0);for(const k of[1,-1]){const q=k>0?0:-.02,V=[[0,y0+q,0],[f.L,y0+q,0],[l(b),y1+q,g(b)],[l(a),y1+q,g(a)]];pl(k>0?GLS:[206,216,216]);B.q(f,...(k>0?V:[V[1],V[0],V[3],V[2]]),[0,k*1.05/dp,k*(y1-y0)/dp])}
      // bars
      pl(WHT);const n=Math.max(2,Math.round(f.L/1.2));if(!low)for(let j=0;j<=n;j++){const u=j/n,x0=f.L*u,x1=l(a)+(l(b)-l(a))*u,d1=g(a);B.q(f,[x0-.025,y0+.03,.01],[x0+.025,y0+.03,.01],[x1+.025,y1+.03,d1],[x1-.025,y1+.03,d1],[0,.73,.68])}}
    pl([178,192,194]);poly(U,y1,1);pl([196,206,206]);poly(U,y1-.03,-1);pl(WHT);run(U,[[.05,y1-.04],[.05,y1+.06],[-.05,y1+.06]],{closed:0})}
  // columns and the lattice beams they carry
  for(const s of[.42,4.9,9.2]){const p=FE.at(s,-.42);at(FE,s);pl([222,224,220]);B.lathe(p[0],p[1],[[.17,23.2],[.17,G+.06],[.115,G+.12],[.115,27.0],[.16,27.08],[.16,27.16],[.1,27.2],[.1,H1]],low?8:14);pl(BLACK);B.lathe(p[0],p[1],[[.12,G+1.0],[.12,G+1.16]],low?8:14);ctx.colliders.push([p[0],p[1],.14])}
  if(!low)for(const[W,a,z,d]of[[FE,.42,FE.L-.1,-.42],[FS,.1,FS.L-.42,-.42],[FE,.42,FE.L-.1,-3.2]]){at(W,(a+z)/2,'hi');pl(WHT);box(W,a,z,27.18,27.25,d-.03,d+.03,'flrtb');box(W,a,z,27.96,28.03,d-.03,d+.03,'flrtb');const n=Math.round((z-a)/.62);for(let i=0;i<n;i++){const x=a+(z-a)*i/n,w=(z-a)/n,m=x+w/2;for(const[p,q]of[[x,m],[x+w,m]]){const up=p<q?1:-1;for(const k of[1,-1]){const V=[[p-.02,27.25,d],[p+.02,27.25,d],[q+.02,27.96,d],[q-.02,27.96,d]];B.q(W,...(k>0?V:[V[1],V[0],V[3],V[2]]),[0,0,k])}}}}
  // strip lights under the glass
  if(!low){at(FE,4.8,'hi');pl([240,240,228]);B.emis=130;for(const s of[2.4,4.9,7.4])box(FE,s-.6,s+.6,27.9,27.95,-2.1,-1.98,'fb');B.emis=0}ctx.glow.push([-4510.6,283,27.7,.5]);
  // the paving runs on under the glass to the wall
  {const g=ctx.GH,R=[[F.at(5,0)],[F.at(15.8,0)]].map(q=>q[0].slice(0,2)),P=[SW,SE,NE,NW],o=[P[0],P[1],P[2],P[3],R[1],R[0]];at(FE,4.8,'base');set(MAT.FLAGS,[204,196,182]);const H=p=>g(p[0],p[1])+.005,m=[[SW,SE,NE,NW],[R[0],SW,NW,R[1]]];for(const q of m){const v=q.map(p=>B.v(p[0],p[1],H(p),0,0,1,p[0],p[1],ctx.LU??0,ctx.LU??0,.8));B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}}
}
