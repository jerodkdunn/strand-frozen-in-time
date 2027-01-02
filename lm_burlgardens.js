// 6 Burlington Gardens: James Pennethorne's front for the University of London (1866-70), now the north face of the Royal Academy. Survey building 25154.
// A portico and five great arched windows between two clock towers, a wing of three bays and a plain pavilion to each side; scholars of every age stand on the skyline and in the niches.
// Plan and levels were solved from two photographs taken from opposite ends of the street, the front being the same to left and right of its middle.
import{MAT,Frame}from'./builder.js?v=aeb3b9e0';
import{kit,claim,E}from'./lm_picc_kit.js?v=aeb3b9e0';
import{sign}from'./facade.js?v=aeb3b9e0';
import{flag}from'./palace.js?v=aeb3b9e0';
const A=[-1196.54,23.87],Z=[-1256.13,-11.51],L=Math.hypot(Z[0]-A[0],Z[1]-A[1]),T=[(Z[0]-A[0])/L,(Z[1]-A[1])/L],P=(s,d)=>[A[0]+T[0]*s+T[1]*d,A[1]+T[1]*s-T[0]*d],C=L/2;
const BACK=[[-1256.13,-11.51],[-1243.23,-32.23],[-1235.71,-27.62],[-1229.73,-36.87],[-1186.85,-11.29],[-1184.73,-14.85],[-1175.93,-9.61],[-1179.91,-2.96],[-1188.12,-7.86],[-1191.43,-2.32],[-1183.46,2.43],[-1185.35,5.59],[-1184.28,6.22],[-1192.96,20.7],[-1194.19,19.96],[-1196.54,23.87]];
export const NUM=[25154];
const STN=[207,199,183],RED=[150,104,82],LEAD=[116,122,126],DARK=[26,28,32],IRON=[24,25,27],BRK=[150,130,102],GILT=Object.assign([206,164,74],{mt:.95}),PAVE=[150,146,138];
// distances from the middle: pavilion, two pilasters, tower, columns
const PV=30.05,P1=25.3,P2=20.25,PW=.42,TO=15.6,TI=11.05,C1=10.15,C2=6.17,C3=2.1;
// depths from the survey line
const WL=-.5,DP=.6,DV=.35,DT=1.55,DA=.25,DC=1.22,PF=5.25;
// levels
const PL=23.87,FR=24.73,FT=25.1,IM=28.42,CO=29.05,CT=29.5,DB=29.74,BD=30.92,BT=31.31,WC0=35.82,WC1=36.5,WT=37.5,TC0=38.35,TC1=39.25,TT=41.15,UC0=45.25,UC1=45.8,UT=46.65,FL=24.0;
export const walk=[[P(C-13.8,.8),P(C+13.8,.8),P(C+13.8,5.1),P(C-13.8,5.1)]];
export function plan(ctx){claim(ctx,NUM,'burlgardens',[[P(-.3,3),P(L+.3,3),...BACK.slice(0,-1)],[P(C-18.4,7.2),P(C-18.4,0),P(C+18.4,0),P(C+18.4,7.2)]])}
const inR=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export const open=(x,y)=>walk.some(r=>inR(r,x,y));
// the floor of the portico and its terrace, the steps up between the columns and at the two ends
export function deck(x,y,raw){const s=(x-A[0])*T[0]+(y-A[1])*T[1],d=(x-A[0])*T[1]-(y-A[1])*T[0],u=Math.abs(s-C);if(d<-.2||d>6.9||u>17.6)return null;const g=raw?raw(x,y):22.9;
  if(u<8.6&&d>4.2)return Math.max(g,Math.min(FL,FL-Math.ceil((d-4.2)/.3)*.16));if(u<=14.1&&d<5.2)return FL;if(u>14.1&&d<3.4)return Math.max(g,FL-Math.ceil((u-14.1)/.34)*.15);return null}
export function build(ctx){
  const K=kit(ctx),{B,low,set,bake,fr,at,fine,thin,mld,run,slab,op,wall,jamb,back,pane,arc,ring,disc,box,teeth,balusters,poly,slope,post,crv}=K,PI=Math.PI,cos=Math.cos,sin=Math.sin,GH=ctx.GH;
  const st=(k=1)=>set(MAT.ASHLAR,STN.map(v=>v*k)),rd=(k=1)=>set(MAT.ASHLAR,RED.map(v=>v*k)),ru=(k=1)=>set(MAT.ASHLAR,STN.map(v=>v*k));
  // channelled masonry: a dark line in the shade of each course, near only; pieces of wall [s0,s1] in front of plane d
  const bands=(G,c,S,y0,y1,d,h=.335)=>fine(G,c,()=>{set(MAT.PLAIN,STN.map(v=>v*.6));const n=Math.round((y1-y0)/h);for(let i=1;i<n;i++){const y=y0+i*(y1-y0)/n;for(const[a,z]of S)B.q(G,[a,y-.017,d+.006],[z,y-.017,d+.006],[z,y+.017,d+.006],[a,y+.017,d+.006],[0,-.35,.93])}});
  const F=fr(A,Z,22.4,42),sh=(pr,d)=>pr.map(([a,h])=>[a+d,h]),glow=(p,h,k)=>ctx.glow.push([p[0],p[1],h,k]);
  // a round shaft standing against a wall: only the half that faces the street
  const shaft=(s,d,pr,n,half=1)=>{const q=P(s,d),a=Math.atan2(F.ny,F.nx);B.lathe(q[0],q[1],pr,n,half?{F,s,a0:a-PI*.62,a1:a+PI*.62}:{F,s})};
  // leaves and corner scrolls round a block: the capital of every pilaster and engaged column here, w half width, d front
  const capital=(s,d0,d1,w,y0,y1,col,o={})=>{const H=y1-y0,c0=col.map(v=>v*.93),m=MAT.ASHLAR;set(m,c0.map(v=>v*.8));
    if(low){slab(F,[[s-w,y0],[s+w,y0],[s+w*1.42,y1-H*.12],[s-w*1.42,y1-H*.12]],d0,d1+w*.2);box(F,s-w*1.42,s+w*1.42,y1-H*.12,y1,d0,d1+w*.35,'f');return}
    for(const[y,g]of[[y0-.04,.035]])box(F,s-w-g,s+w+g,y,y+.07,d0,d1+g,'flrtb');
    const W=(a,z,h0,h1,e)=>{B.q(F,[s-w,y0+H*a,d1],[s+w,y0+H*a,d1],[s+w*e,y0+H*z,d1+w*(e-1)],[s-w*e,y0+H*z,d1+w*(e-1)],[0,-.3,.95]);for(const g of[-1,1])B.q(F,[s+g*w,y0+H*a,d0],[s+g*w,y0+H*a,d1],[s+g*w*e,y0+H*z,d1+w*(e-1)],[s+g*w*e,y0+H*z,d0],[g*.95,-.3,0],'s')};W(0,.88,0,0,1.18);
    set(m,c0);const leaf=(x,dd,h,hw,t,n)=>{ // folded leaf with a tip that turns out; n = 0 front, -1/1 the sides
      const V=(a,y,o,ao)=>n?B.fv(F,s+n*(w+o),y,dd+a,n*.8,-.1,.1+a*2,a,y,ao):B.fv(F,x+a,y,d1+o,a*2/hw*.35,-.1,.93,a,y,ao),r=[[.92,0,.0],[1,.5,.05],[.72,.86,.13],[.2,.97,.19]].map(([k,q,o])=>[V(-hw*k,h+t*q,o*w*2.1,.6),V(0,h+t*q,o*w*2.1+.03,1),V(hw*k,h+t*q,o*w*2.1,.6)]);for(let i=0;i<3;i++)for(let j=0;j<2;j++){B.tri(r[i][j],r[i][j+1],r[i+1][j+1]);B.tri(r[i][j],r[i+1][j+1],r[i+1][j])}};
    for(const x of[-.66,0,.66])leaf(s+x*w,0,y0+.04,w*.33,H*.42,0);for(const x of[-.34,.34])leaf(s+x*w,0,y0+.1*H,w*.33,H*.6,0);if(d1-d0>.2&&!o.noside)for(const g of[-1,1]){leaf(0,d1-w*.35,y0+.04,w*.33,H*.42,g);leaf(0,d1-w*.1,y0+.1*H,w*.3,H*.6,g)}
    for(const g of[-1,1]){const r=H*.17,x=s+g*w*1.2,h=y1-H*.27;slab(F,Array.from({length:8},(_,i)=>[x+cos(i*PI/4)*r,h+sin(i*PI/4)*r]),d1-.02,d1+w*.34);K.lump(F,x,h,r*.42,r*.42,.05,d1+w*.34)}
    leaf(s,0,y0+H*.56,w*.2,H*.3,0);set(m,c0);box(F,s-w*1.42,s+w*1.42,y1-H*.12,y1,d0,d1+w*.4,'flrb')};
  // base of an order: w half width, d front
  const base=(s,d0,d1,w,y,h,o={})=>{box(F,s-w*1.3,s+w*1.3,y,y+h*.45,d0,d1+w*.3,'flrt');const Q=low?[[.3,.45],[.28,.62],[0,1]]:[[.27,.45],[.3,.54],[.26,.64],[.13,.68],[.1,.78],[.16,.84],[.13,.92],[0,1]];run([P(s-w,d0),P(s-w,d1),P(s+w,d1),P(s+w,d0)],Q.map(([a,t])=>[a*w,y+h*t]),{sel:'hero',tol:.02})};
  const pil=(s,d0,d1,w,y0,c0,c1,col,o={})=>{set(MAT.ASHLAR,col);base(s,d0,d1,w,y0,o.bh??.42);set(MAT.ASHLAR,col);bake(true,()=>box(F,s-w,s+w,y0+(o.bh??.42),c0,d0,d1,'flr'));if(o.panel&&!low)fine(F,s,()=>{set(MAT.ASHLAR,col.map(v=>v*.86));for(const[a,b]of[[y0+.75,y0+1.25],[y0+1.35,c0-.95],[c0-.85,c0-.35]]){const e=w*.5;box(F,s-e,s+e,a,a+.03,d1,d1+.02,'flrt');box(F,s-e,s+e,b-.03,b,d1,d1+.02,'flrb');box(F,s-e,s-e+.03,a,b,d1,d1+.02,'flr');box(F,s+e-.03,s+e,a,b,d1,d1+.02,'flr')}});capital(s,d0,d1,w,c0,c1,o.cap||col,o)};
  const column=(s,d,r,y0,c0,c1,col,o={})=>{set(MAT.ASHLAR,o.bc||STN);const b=o.bh??.4;box(F,s-r*1.35,s+r*1.35,y0,y0+b*.4,d-r*1.3,d+r*1.35,'flrt');bake(true,()=>{shaft(s,d,low?[[r*1.3,y0+b*.4],[r*1.28,y0+b*.7],[r,y0+b]]:[[r*1.3,y0+b*.4],[r*1.34,y0+b*.5],[r*1.28,y0+b*.62],[r*1.12,y0+b*.68],[r*1.1,y0+b*.78],[r*1.18,y0+b*.86],[r*1.04,y0+b*.96],[r,y0+b]],o.n||12);set(MAT.ASHLAR,col);shaft(s,d,[[r,y0+b],[r*.99,y0+(c0-y0)*.4],[r*.86,c0]],o.n||12)});capital(s,d-r*.5,d+r*.8,r*.84,c0,c1,o.bc||STN)};
  // a run of moulding that breaks forward: pts are [s,d] along the front
  const brk=(Q,pr,o={})=>run(Q.map(q=>P(...q)),pr,{sel:'hero',...o});
  // Vitruvian scroll and Greek fret, near only
  const scrolls=(a,z,y,h,d)=>fine(F,(a+z)/2,()=>{const n=Math.max(1,Math.round((z-a)/(h*1.5))),q=(z-a)/n;st(.8);for(let i=0;i<n;i++){const c=a+(i+.5)*q;arc(F,c,y,[[h*.2,d+.02],[h*.36,d+.03]],6,-PI*.5,PI*1.1);B.q(F,[c-h*.75,y-h*.36,d+.02],[c,y-h*.36,d+.02],[c,y-h*.2,d+.02],[c-h*.75,y-h*.26,d+.02],[0,0,1])}});
  const fret=(a,z,y0,y1,d)=>fine(F,(a+z)/2,()=>{const h=y1-y0,n=Math.max(1,Math.round((z-a)/(h*1.7))),q=(z-a)/n,t=h*.1;st(.74);for(let i=0;i<n;i++){const x=a+i*q,R=(p,r,u,v)=>B.q(F,[x+p*q,y0+u*h,d+.012],[x+r*q,y0+u*h,d+.012],[x+r*q,y0+v*h,d+.012],[x+p*q,y0+v*h,d+.012],[0,0,1]);R(.02,.1,.12,.9);R(.02,.94,.8,.9);R(.86,.94,.3,.9);R(.3,.94,.3,.4);R(.3,.38,.3,.62);R(.3,.66,.54,.62);R(.1,1.02,.12,.2)}});
  const lower=[[0,CO-.1],[.06,CO-.06],[.12,CO+.02],[.16,CO+.06],[.2,CO+.1],[.62,CO+.12],[.62,CO+.28],[.72,CO+.36],[.74,CT-.04],[.1,DB-.05]];
  const upper=(y0,y1,k=1)=>{const h=y1-y0;return[[0,y0],[0,y0+h*.16],[.03,y0+h*.17],[.03,y0+h*.33],[.1,y0+h*.37],[.02,y0+h*.39],[.02,y0+h*.56],[.08,y0+h*.6],[.14,y0+h*.66],[.16,y0+h*.76],[.6*k,y0+h*.78],[.6*k,y0+h*.87],[.7*k,y0+h*.95],[.72*k,y0+h*.98],[0,y1+.03]]};
  const mod=(a,z,y,h,d0,d1,p=.52)=>{const n=Math.max(1,Math.round((z-a)/p)),q=(z-a)/n;st(.74);at(F,(a+z)/2,low?'hero':'hi');if(low&&p<.9)return;for(let i=0;i<n;i++){const c=a+(i+.5)*q;B.box(F,c-.1,c+.1,y,y+h,d0,d1,'flrb',.85)}};
  // which way a run must go: from small s to large s
  const ord=(e,a,b)=>e<0?[C-b,C-a]:[C+a,C+b];
  // ================================================================ the two wings and end pavilions
  const NAMES=[['GALILEO','GOETHE','LAPLACE'],['DAVY','HUME','HUNTER']],NICH=[['LEIBNITZ','CUVIER','LINNAEUS'],['BACON','LOCKE','ADAM SMITH']],fig=(k,s,d,h,tn=0,sc=1.42)=>{const p=P(s,d);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h,hd:Math.atan2(F.nx,F.ny)*180/PI+tn,s:sc,look:LOOK})};
  const LOOK=[[.60,.54,.44,.02],[.34,.30,.24,.6],.7,.8];
  const KN=[['schcoat','schcloak','schol'],['schol','schcoat','schcloak']],KF=[['schol','schcoat','schcloak'],['schcloak','schcoat','schtoga']];
  const spandrel=(c,w,y0,y1,d,o)=>{}; // (the walls round the arches are cut by wall())
  for(const e of[-1,1]){const ei=e<0?0:1,S=u=>C+e*u;
    const bays=[[P1+PW,PV],[P2+PW,P1-PW],[TO,P2-PW]];
    bays.forEach(([ua,ub],bi)=>{const[a,z]=ord(e,ua,ub),c=(a+z)/2,w=z-a;at(F,c);const G=low?0:1,pc=w/3.06;
      // ground storey: rusticated wall with a red niche in a carved frame
      const nq=op(c,1.24,FT+.6,28.62,.62,{n:low?6:12}),ho=op(c,2.02,FT+.14,29.02);
      bake(true,()=>{ru();wall(F,a,z,FT,CO,[ho],WL);rd();wall(F,ho.a,ho.z,ho.y0,ho.y1,[nq],WL-.02);rd();box(F,a,z,PL,FR,WL-.1,WL+.02,'f');st();wall(F,a,z,22.2,PL,[],WL+.12)});
      bands(F,c,[[a,ho.a],[ho.z,z]],FT,CO,WL);
      // the hollow of the niche
      rd(.8);{const r=.62,n=low?4:8,sp=28.0,yy=nq.y0;for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,Q=(v,y)=>[c-cos(v)*r,y,WL-.02-sin(v)*.5],m=(t+u)/2;B.q(F,Q(t,yy),Q(u,yy),Q(u,sp),Q(t,sp),[cos(m),0,sin(m)],'f',[.75,.75,.6,.6]);const cr=[c,sp+r*.98,WL-.02],V=(p,ao)=>B.fv(F,p[0],p[1],p[2],cos(m)*.6,-.5,sin(m)*.6,p[0],p[1],ao),R=(v,k)=>[c-cos(v)*r*cos(k),sp+sin(k)*r,WL-.02-sin(v)*.5*cos(k)];for(const[k0,k1]of low?[[0,PI/2]]:[[0,PI/4],[PI/4,PI/2]]){const q=[V(R(t,k0),.6),V(R(u,k0),.6),V(R(u,k1),.45),V(R(t,k1),.45)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}B.q(F,[c-r,yy,WL],[c+r,yy,WL],[c+r,yy,WL-.5],[c-r,yy,WL-.5],[0,1,0],'t')}
      st(.96);arc(F,c,28.0,[[.62,WL-.02],[.62,WL+.03],[.7,WL+.03],[.7,WL-.02]],12);for(const g of[-1,1])box(F,c+g*.66-.04,c+g*.66+.04,nq.y0,28.0,WL-.02,WL+.03,'flr');
      // carved frame, name tablet, plinth of the figure
      for(const[x0,x1,y0,y1]of[[ho.a,ho.a+.17,ho.y0+.2,ho.y1],[ho.z-.17,ho.z,ho.y0+.2,ho.y1],[ho.a+.17,ho.z-.17,ho.y1-.17,ho.y1]])box(F,x0,x1,y0,y1,WL-.02,WL+.09,'flrb');if(!low)fine(F,c,()=>{st(.84);const H=ho.y1-ho.y0-.3,n=26;for(const g of[ho.a+.085,ho.z-.085])for(let i=0;i<n;i++)box(F,g-.05,g+.05,ho.y0+.3+i*H/n,ho.y0+.3+(i+.55)*H/n,WL+.09,WL+.12,'fb');for(let i=0;i<12;i++)box(F,ho.a+.2+i*.137,ho.a+.28+i*.137,ho.y1-.14,ho.y1-.04,WL+.09,WL+.12,'fb')});
      st();box(F,ho.a,ho.z,ho.y0-.02,ho.y0+.2,WL-.02,WL+.1,'ftlr');box(F,c-.6,c+.6,ho.y0+.2,nq.y0+.02,WL-.4,WL+.06,'ftlr');sign(B,F,c-.085*NICH[ei][bi].length*.5-.05,c+.085*NICH[ei][bi].length*.5+.05,ho.y0+.04,ho.y0+.15,WL+.112,ctx.txt(NICH[ei][bi],'serif'),[120,112,98]);
      fig(KF[ei][bi],c,WL-.12,nq.y0+.03,e*[8,-6,4][bi],1.3);
      // grey tablet below
      rd(1.05);box(F,c-.86,c+.86,PL+.18,FR-.12,WL+.02,WL+.07,'flrtb');set(MAT.PLAIN,[156,162,170]);box(F,c-.56,c+.56,PL+.32,FR-.26,WL+.07,WL+.075,'f');
      st();bake(true,()=>{mld(F,a,z,[[WL+.18,22.2],[WL+.18,23.5],[WL+.12,23.56],[WL+.16,23.66],[WL+.1,23.76],[WL+.02,PL]]);box(F,a,z,FR,FT,WL,WL+.08,'ftb')});fret(a+.05,z-.05,FR,FT,WL+.08);
      // cornice of the ground storey and the panelled stage over it
      bake(true,()=>{mld(F,a,z,sh(lower,WL));st();wall(F,a,z,DB-.06,BD,[],WL-.02);box(F,a,z,BD,BT,WL-.4,WL+.06,'ftb')});mod(a,z,CO+.1,.14,WL+.2,WL+.56,.6);for(let i=-1;i<=1;i++){const q=c+i*pc;rd();box(F,q-.52,q+.52,DB+.24,BD-.2,WL-.02,WL+.01,'f');if(!low){st();for(const[x0,x1,y0,y1]of[[q-.6,q+.6,BD-.2,BD-.13],[q-.6,q+.6,DB+.17,DB+.24],[q-.6,q-.52,DB+.24,BD-.2],[q+.52,q+.6,DB+.24,BD-.2]])box(F,x0,x1,y0,y1,WL-.02,WL+.03,'flrtb')}}scrolls(a+.05,z-.05,(BD+BT)/2,.3,WL+.06);
      // upper storey: three tall windows with flat arched heads between red columns
      const O=[-1,0,1].map(i=>op(c+i*pc,.98,BT+.1,34.95,.2,{seg:1,n:low?3:6}));bake(true,()=>{rd();wall(F,a,z,BT,WC1,O,WL-.42)});for(const q of O){rd();jamb(F,q,WL-.7,WL-.42,{sill:0});pane(F,q,WL-.66,4,DARK);set(MAT.PLAIN,DARK);box(F,q.a,q.z,BT+.1,BT+.22,WL-.7,WL-.6,'ft');box(F,q.a,q.z,33.18,33.26,WL-.68,WL-.6,'ftb');if(!low)for(const g of[q.a,q.z-.05])box(F,g,g+.05,BT+.1,34.7,WL-.66,WL-.6,'flr');
        if(!low){rd(1.06);const R=(.49*.49+.04)/.4,th=Math.asin(.49/R);arc(F,(q.a+q.z)/2,34.95-R,[[R+.06,WL-.42],[R+.06,WL-.36],[R+.14,WL-.34],[R+.2,WL-.3],[R+.22,WL-.42]],6,PI/2-th*1.12,PI/2+th*1.12);fine(F,(q.a+q.z)/2,()=>{rd(.9);for(let k=-2;k<=2;k++)arc(F,(q.a+q.z)/2+k*.2,35.72,[[.065,WL-.4],[.115,WL-.4]],7,0,2*PI)})}}
      for(const i of[-.5,.5])column(c+i*pc,WL-.06,.235,BT,WC0,WC1,RED,{bh:.36,n:10});
      for(const g of[-1,1])pil(c+g*(w/2-.17),WL-.42,WL+.06,.19,BT,WC0,WC1,RED,{bh:.36,cap:STN,noside:1});
      // entablature, balustrade
      st();bake(true,()=>{mld(F,a,z,sh(upper(WC1,WT),WL+.12));B.q(F,[a,WC1,WL-.42],[z,WC1,WL-.42],[z,WC1,WL+.12],[a,WC1,WL+.12],[0,-1,0],'t',[.4,.4,.6,.6])});mod(a,z,WC1+.72,.1,WL+.26,WL+.62,.42);
      {const d=WL+.56;st();bake(true,()=>box(F,a,z,WT,WT+.2,d-.4,d,'ft'));box(F,a,z,WT+.9,WT+1.08,d-.42,d+.04,'ftb');let x=a;for(const[m,h]of[[c-w*.17,.2],[c+w*.17,.2],[z,0]]){balusters(F,x+.02,m-h-.02,WT+.2,WT+.9,d-.2,.3,.085);if(h)box(F,m-h,m+h,WT+.2,WT+.9,d-.4,d+.02,'flr');x=m+h}}
    });
    // pilasters between the bays: rusticated below, panelled above, a scholar on top
    [P1,P2].forEach((u,i)=>{const s=S(u),w=PW,k=i+1;at(F,s);const box3=(w1,d1,y0,y1,f='flr')=>box(F,s-w1,s+w1,y0,y1,WL-.45,d1,f);
      bake(true,()=>{ru();box3(w,DP,FT,IM);rd();box3(w,DP,PL,FR);st();box3(w+.03,DP+.04,FR,FT,'flrtb');box3(w+.02,DP+.02,IM,CO)});
      const Q=(x=0)=>[[s-w-x,WL],[s-w-x,DP+x],[s+w+x,DP+x],[s+w+x,WL]];st();bake(true,()=>{brk(Q(),[[.2,22.2],[.2,23.5],[.12,23.56],[.16,23.66],[.1,23.76],[0,PL]]);brk(Q(),lower);box3(w+.0,DP,DB-.06,BD);brk(Q(),[[0,DB-.05],[.06,DB-.02],[.06,DB+.12],[0,DB+.2]]);brk(Q(),[[0,BD-.1],[.06,BD-.04],[.06,BD],[.06,BT-.03],[.02,BT],[-.3,BT]])});
      bands(F,s,[[s-w,s+w]],FT,IM,DP);fret(s-w,s+w,FR,FT,DP+.04);scrolls(s-w,s+w,(BD+BT)/2,.3,DP+.06);if(!low)fine(F,s,()=>{st(.85);for(const g of[-1,0,1])box(F,s+g*.2-.05,s+g*.2+.05,IM+.12,CO-.14,DP+.02,DP+.05,'flrb');box(F,s-w,s+w,IM+.04,IM+.1,DP+.02,DP+.05,'flrtb')});
      sign(B,F,s-.36,s+.36,30.25,30.42,DP+.005,ctx.txt(NAMES[ei][k],'serif'),[120,112,98]);
      pil(s,WL-.4,DP-.06,w-.04,BT,WC0,WC1,STN,{bh:.5,panel:1});st();bake(true,()=>{brk([[s-w+.04,WL],[s-w+.04,DP-.06],[s+w-.04,DP-.06],[s+w-.04,WL]],upper(WC1,WT))});mod(s-w-.3,s+w+.3,WC1+.72,.1,DP,DP+.44,.42);
      bake(true,()=>{const d=DP-.1;box(F,s-.46,s+.46,WT,WT+.98,d-.92,d,'flr');run([P(s-.46,d-.92),P(s-.46,d),P(s+.46,d),P(s+.46,d-.92)],[[0,WT+.94],[.08,WT+.98],[.1,WT+1.08],[0,WT+1.14]],{sel:'hero'});box(F,s-.45,s+.45,WT+1.12,39.2,d-.9,d-.01,'flrt')});if(!low)fine(F,s,()=>{st(.86);const d=DP-.1;for(const[x0,x1,y0,y1]of[[-.28,.28,WT+.78,WT+.82],[-.28,.28,WT+.22,WT+.26],[-.28,-.24,WT+.26,WT+.78],[.24,.28,WT+.26,WT+.78]])box(F,s+x0,s+x1,y0,y1,d,d+.03,'flrtb')});
      fig(KN[ei][k],s,DP-.55,39.2,e*-4,1.52);post(P(s-w-.1,DP+.2),P(s+w+.1,DP+.2))});
    // end pavilion: plain banded stone with its own pedestal and scholar
    {const[a,z]=ord(e,PV,C),s=(a+z)/2,inn=e<0?z:a,out=e<0?a:z;at(F,s);const Q=e<0?[[a,-1.2],[a,DV],[z,DV],[z,WL]]:[[a,WL],[a,DV],[z,DV],[z,-1.2]],R=Q.map(q=>P(...q)),W=(y0,y1,d=0)=>{for(let i=0;i<3;i++){const G=i===1?F:fr(R[i],R[i+1]);if(i===1)B.panel(F,a-d,z+d,y0,y1,DV+d);else B.panel(G,i?-d:0,G.L+(i?0:d),y0,y1,d)}};
      bake(true,()=>{ru();W(FT,IM);rd();W(PL,FR);st();W(FR,FT,.03);W(IM,CO);W(DB-.06,BD);ru();W(BT,WC1);st();brk(Q,[[.2,22.2],[.2,23.5],[.12,23.56],[.16,23.66],[.1,23.76],[0,PL]]);brk(Q,lower);brk(Q,[[0,BD-.1],[.06,BD-.04],[.06,BT-.03],[0,BT]]);brk(Q,upper(WC1,WT))});
      bands(F,s,[[a,z]],FT,IM,DV);bands(F,s,[[a+.83,z-.83]],BT,WC1,DV);fret(a+.05,z-.05,FR,FT,DV+.035);scrolls(a,z,(BD+BT)/2,.3,DV+.06);mod(a-.3,z+.3,WC1+.72,.1,DV+.1,DV+.52,.42);mod(a,z,CO+.1,.14,DV+.2,DV+.56,.6);
      // corner strips, a round boss in the frieze, the name
      st(1.02);if(!low)for(const g of[a+.42,z-.42]){box(F,g-.4,g+.4,BT,WC1-.5,DV,DV+.05,'flr');mld(F,g-.44,g+.44,[[DV+.05,WC1-.5],[DV+.12,WC1-.44],[DV+.12,WC1-.34],[DV,WC1-.3]]);ring(F,g,CO-.32,.14,.22,DV,DV+.04,12)}
      sign(B,F,s-.5,s+.5,30.22,30.42,DV+.01,ctx.txt(NAMES[ei][0],'serif'),[120,112,98]);
      bake(true,()=>{const d=DV-.1;st();box(F,a+.05,z-.05,WT,WT+.97,d-.5,d,'flrt');box(F,s-.7,s+.7,WT,39.0,d-1,d+.04,'flrt');mld(F,s-.78,s+.78,[[d+.04,38.72],[d+.14,38.8],[d+.14,38.9],[d+.04,39]])});fig(KN[ei][0],s,DV-.55,39.0,e*-4,1.52);post(P(a,DV),P(z,DV));post(P(inn,DV),P(inn,WL))}
    post(P(...(e<0?[C-PV,WL]:[C+TO,WL])),P(...(e<0?[C-TO,WL]:[C+PV,WL])));
    // ================================================================ clock tower
    {const[a,z]=ord(e,TI,TO),s=(a+z)/2,w=.46,D=DT-.3;at(F,s);const pa=a+w,pz=z-w,Q=[[a,WL],[a,DT],[z,DT],[z,WL]];
      const door=op(s,1.1,FL,27.35),win=op(s,.92,BT+.12,33.55),R=Q.map(q=>P(...q)),side=(y0,y1)=>{for(const i of[0,2]){const G=fr(R[i],R[i+1]);B.panel(G,0,G.L,y0,y1,0)}};
      bake(true,()=>{ru();wall(F,a,z,FT,CO-.45,[door],DT-.06);side(FT,CO-.45);rd();wall(F,a,z,PL,FR,[door],DT-.05);side(PL,FR);st();wall(F,a,z,FR,FT,[door],DT-.03);side(FR,FT);wall(F,a,z,CO-.46,CO,[],DT-.04);side(CO-.46,CO);brk(Q,lower);wall(F,a,z,DB-.06,BD,[],DT-.04);side(DB-.06,BD);brk(Q,[[-.02,DB-.05],[.05,DB-.02],[.05,DB+.12],[-.04,DB+.2]]);brk(Q,[[-.04,BD-.1],[.06,BD-.04],[.06,BT-.03],[-.3,BT]]);wall(F,a,z,BT,TC1,[win],D);side(BT,TC1)});
      st();brk(Q,[[.14,22.2],[.14,23.5],[.08,23.56],[.12,23.66],[.06,23.76],[0,PL]]);jamb(F,door,D-.3,DT-.05,{sill:0});set(MAT.PLAIN,[116,70,38]);box(F,door.a,door.z,FL,26.2,D-.3,D-.24,'f');if(!low)for(const g of[-1,1])box(F,s+g*.27-.18,s+g*.27+.18,24.3,25.9,D-.24,D-.21,'flrtb');pane(F,op(s,1.1,26.3,27.35),D-.26,4,DARK);box(F,door.a,door.z,26.2,26.3,D-.3,D-.2,'ftb');
      bands(F,s,[[a,door.a],[door.z,z]],FT,27.4,DT-.06);bands(F,s,[[a,z]],27.4,CO-.46,DT-.06);fret(a,door.a,FR,FT,DT-.03);fret(door.z,z,FR,FT,DT-.03);scrolls(a,z,(BD+BT)/2,.3,DT+.06);mod(a,z,CO+.1,.14,DT+.16,DT+.52,.6);rd();box(F,s-1.1,s+1.1,DB+.24,BD-.22,DT-.04,DT-.01,'f');if(!low)fine(F,s,()=>{st(.86);for(let i=0;i<7;i++)ring(F,a+.35+i*(z-a-.7)/6,CO-.28,.09,.15,DT-.04,DT,10)});
      for(const q of[pa,pz])pil(q,WL,DT,w,BT,TC0,TC1,STN,{bh:.6});
      // small window with red columns and a gable, red band, trophy panel
      st();jamb(F,win,D-.28,D);pane(F,win,D-.24,4,DARK);for(const g of[-1,1]){column(s+g*.72,D+.16,.14,BT,33.3,33.72,RED,{bh:.26,n:8})}st();mld(F,s-.95,s+.95,[[D,33.72],[D+.34,33.74],[D+.34,33.86],[D+.3,33.88],[D+.3,34.08],[D+.36,34.12],[D+.66,34.16],[D+.66,34.28],[D,34.34]]);
      {const y=34.3,x=1.02,r=.56;slab(F,[[s-x,y],[s+x,y],[s,y+r]],D,D+.3);for(const g of[-1,1]){const pr=[[0,0],[0,.62],[.13,.7],[.17,.6],[.17,0]],l=Math.hypot(x,r);for(let j=0;j<4;j++){const[h0,d0]=pr[j],[h1,d1]=pr[j+1],q=[[s+g*x*1.04,y+h0,D+d0],[s,y+r+h0,D+d0],[s,y+r+h1,D+d1],[s+g*x*1.04,y+h1,D+d1]];B.q(F,...q,[-(h1-h0?0:0)+g*(j>1?.48:0),j>1?.87:j?0:-.9,j===0?.1:j<3?.8:.1])}}}
      rd();box(F,a+2*w,z-2*w,35.62,36.1,D,D+.03,'f');st();mld(F,a+2*w,z-2*w,[[D,36.1],[D+.1,36.14],[D+.16,36.24],[D,36.3]]);{const x0=a+2*w+.22,x1=z-2*w-.22,y0=36.5,y1=38.5;for(const[p,q,u,v]of[[x0,x1,y1-.1,y1],[x0,x1,y0,y0+.1],[x0,x0+.1,y0+.1,y1-.1],[x1-.1,x1,y0+.1,y1-.1]])box(F,p,q,u,v,D,D+.1,'flrtb');trophy(s,(y0+y1)/2,(x1-x0)/2-.14,.84,D)}
      st();bake(true,()=>brk([[a,-3.6],[a,DT],[a+2*w,DT],[a+2*w,D+.1],[z-2*w,D+.1],[z-2*w,DT],[z,DT],[z,-3.6]],upper(TC1,TT,1.05)));B.q(F,[a,TC1,WL],[z,TC1,WL],[z,TC1,DT],[a,TC1,DT],[0,-1,0],'t',[.4,.4,.6,.6]);mod(a+2*w,z-2*w,TC1+1.36,.14,D+.3,D+.74,.36);for(const q of[a,z-2*w])mod(q,q+2*w,TC1+1.36,.14,DT+.16,DT+.62,.36);
      // the clock stage: four square sides, angle pilasters, dial, balustrade
      const y0=TT,N=-3.0,uw=.36,a1=a+.12,z1=z-.12,D1=DT-.12,X=[P(a1,N),P(a1,D1),P(z1,D1),P(z1,N)];for(let i=0;i<4;i++){const G=i===1?fr(X[1],X[2],y0,47,{res:1}):fr(X[i],X[(i+1)%4],y0,47,{res:1.4}),l=G.L;at(G,l/2);bake(true,()=>{st();wall(G,0,l,y0-3.5*(i===3?1:0),UC1,[],-.16);for(const q of[0,l-2*uw])box(G,q,q+2*uw,y0,UC1,-.16,0,'flr')});
        for(const q of[uw,l-uw]){st();mld(G,q-uw,q+uw,[[.1,y0],[.1,y0+.5],[.04,y0+.58],[.08,y0+.7],[0,y0+.8]]);const H=F;cap2(G,q,uw,UC0,UC1)}mld(G,2*uw,l-2*uw,[[-.16,y0+.95],[-.06,y0+1],[-.04,y0+1.1],[-.16,y0+1.16]]);
        if(i===1){const m=l/2,h=(y0+1.16+UC1)/2+.0,r=1.02;set(MAT.PLAIN,DARK);box(G,m-1.3,m+1.3,y0+1.2,UC1-.02,-.16,-.06,'flrtb');arc(G,m,h,[[r+.02,-.06],[r+.04,.06],[r+.16,.08],[r+.2,-.06]],low?12:28,0,2*PI);set(MAT.PLAIN,[222,226,224]);disc(G,m,h,r,-.04,low?14:28);set(MAT.PLAIN,GILT);if(!low){arc(G,m,h,[[.56,-.035],[.56,-.03],[.6,-.03],[.6,-.035]],24,0,2*PI);for(let k=0;k<12;k++){const t=k*PI/6,c1=cos(t),s1=sin(t),q=(x,y)=>[m+c1*x-s1*y,h+s1*x+c1*y,-.03];B.q(G,q(.66,-.045),q(.96,-.06),q(.96,.06),q(.66,.045),[0,0,1])}}set(MAT.PLAIN,DARK);for(const[t,len,wd]of[[2.2,.56,.05],[-.5,.84,.035]]){const c1=cos(t),s1=sin(t),q=(x,y)=>[m+c1*x-s1*y,h+s1*x+c1*y,-.025];B.q(G,q(-.14,-wd),q(len,-wd*.4),q(len,wd*.4),q(-.14,wd),[0,0,1])}}
        else{st();for(const[p,q,u,v]of low?[]:[[2*uw+.15,l-2*uw-.15,UC1-.5,UC1-.42]])box(G,p,q,u,v,-.16,-.1,'ftb')}
        st();bake(true,()=>mld(G,0,l,upper(UC1,UT,.56),{m0:1,m1:1}));if(!low){at(G,l/2,'hi');const n=Math.round(l/.4);st(.9);for(let k=0;k<n;k++){const q=(k+.5)*l/n;B.box(G,q-.07,q+.07,UC1+.56,UC1+.66,.12,.3,'flrb')}}at(G,l/2);st();box(G,-.25,l+.25,UT,UT+.16,-.2,.26,'ftb');box(G,-.25,l+.25,UT+.86,UT+1.02,-.16,.3,'ftb');balusters(G,.4,l-.4,UT+.16,UT+.86,.05,.3,.085);for(const q of[-.3,l-.3])box(G,q,q+.6,UT,UT+1.2,-.3,.3,'flrt')}
      set(MAT.LEAD,LEAD);poly(X.slice().reverse(),UT+.05,1);post(P(a,DT),P(a,WL));post(P(a,DT),P(z,DT));post(P(z,DT),P(z,WL))}
  }
  // leaves along the top of a small pilaster on any frame
  function cap2(G,s,w,y0,y1){const H=y1-y0;st(.86);if(low){slab(G,[[s-w,y0],[s+w,y0],[s+w*1.28,y1-.08],[s-w*1.28,y1-.08]],-.1,.08);return}slab(G,[[s-w,y0],[s+w,y0],[s+w*1.3,y1-.09],[s-w*1.3,y1-.09]],-.1,.05);for(const x of[-.7,0,.7])K.lump(G,s+x*w,y0+H*.28,w*.3,H*.26,.09,.05);for(const x of[-.35,.35])K.lump(G,s+x*w,y0+H*.56,w*.3,H*.24,.12,.05);for(const g of[-1,1])K.lump(G,s+g*w*1.1,y1-.2*H-.05,w*.26,H*.18,.14,.05);st(.95);box(G,s-w*1.32,s+w*1.32,y1-.09,y1,-.1,.16,'flrb')}
  // a carved trophy: shield, crossed pieces, two sitting figures, in low relief
  function trophy(s,h,w,hh,d){st(.93);const U=(x,y,a,b,t=0,q=.14)=>K.lump(F,s+x*w,h+y*hh,a,b,q,d,t);if(low){U(0,0,w*.3,hh*.8);for(const g of[-1,1])U(g*.62,-.1,w*.26,hh*.7);return}
    for(const[x,y,a,b,t,q]of[[0,-.1,.24,.5,0,.2],[0,.55,.18,.2,0,.24],[0,.85,.12,.12,0,.2],[.34,.1,.08,.72,.5,.1],[-.34,.1,.08,.72,-.5,.1]])U(x,y,a*w*1.1,b*hh,t,q);
    for(const g of[-1,1])for(const[x,y,a,b,t,q]of[[.72,.58,.11,.15,0,.2],[.7,.2,.18,.3,.1,.2],[.6,-.15,.13,.34,1.1,.22],[.52,-.5,.1,.34,.15,.16],[.84,-.45,.15,.42,-.1,.14],[.48,.3,.07,.28,.9,.16],[.9,.1,.07,.34,-.2,.12]])U(g*x,y,a*w*1.2,b*hh,-g*t,q)}
  // ================================================================ the middle: five arched windows between giant columns
  {const X=[-C1,-C2,-C3,C3,C2,C1],a=C-TI,z=C+TI;
    for(let i=0;i<5;i++){const s0=C+X[i],s1=C+X[i+1],c=(s0+s1)/2,wb=s1-s0,x0=i?s0:a,x1=i<4?s1:z;at(F,c);const r=1.16,sp=36.95,o=op(c,2*r,BT,sp+r,r,{n:low?8:16}),W0=DA;
      bake(true,()=>{st();wall(F,x0,x1,DB-.06,BT,[],W0+.1);wall(F,x0,x1,BT,TC1,[o],W0)});st();jamb(F,o,W0-.42,W0);
      // archivolt with a carved band, scroll keystone
      arc(F,c,sp,low?[[r,W0],[r,W0+.12],[r+.36,W0+.1],[r+.36,W0]]:[[r,W0],[r,W0+.06],[r+.1,W0+.07],[r+.12,W0+.11],[r+.28,W0+.12],[r+.3,W0+.17],[r+.37,W0+.15],[r+.38,W0]],low?8:18);slab(F,[[c-.17,sp+r-.12],[c+.17,sp+r-.12],[c+.26,sp+r+.86],[c-.26,sp+r+.86]],W0,W0+.42);if(!low)fine(F,c,()=>{st(.9);for(const[y,d]of[[.74,.42],[.05,.4]])K.lump(F,c,sp+r+y,.2,.12,.1,W0+d);for(const g of[-1,1])for(const[x,y,a1,b1,t]of[[.98,.95,.26,.14,.7],[1.25,.62,.2,.12,.4],[1.35,1.05,.2,.16,0],[.66,1.12,.16,.1,.3]])K.lump(F,c+g*x,sp+y,a1,b1,.07,W0,-g*t)});
      // inside the arch: red tympanum with carving over a wide window, red columns to the sides
      rd();B.bake=true;wall(F,c-r,c+r,35.5,sp+r,[],W0-.42);B.bake=false;for(let k=0,n=low?8:16;k<n;k++){}const wq=op(c,1.34,BT+.1,35.3);rd();wall(F,c-r,c+r,BT,35.5,[wq],W0-.42);jamb(F,wq,W0-.66,W0-.42,{sill:0});pane(F,wq,W0-.62,4,DARK);set(MAT.PLAIN,[214,208,194]);if(!low)for(const g of[wq.a,wq.z-.07])box(F,g,g+.07,BT+.1,35.3,W0-.62,W0-.55,'flr');box(F,wq.a,wq.z,33.5,33.57,W0-.62,W0-.56,'ftb');
      st(.94);box(F,c-r,c+r,36.55,36.86,W0-.42,W0-.28,'ftb');rd(1.05);box(F,c-r,c+r,35.5,36.0,W0-.42,W0-.36,'ftb');arc(F,c,sp,[[r-.3,W0-.42],[r-.3,W0-.36],[r-.2,W0-.34],[r-.2,W0-.42]],low?6:12);if(!low)fine(F,c,()=>{st(.82);for(const[x,y,a1,b1]of[[0,.36,.16,.22],[0,.64,.09,.1],[-.3,.26,.16,.13],[.3,.26,.16,.13],[-.55,.16,.12,.09],[.55,.16,.12,.09],[-.22,.52,.11,.08],[.22,.52,.11,.08]])K.lump(F,c+x,sp+y,a1,b1,.08,W0-.42)});
      for(const g of[-1,1]){const q=c+g*(r+.22);column(q,W0+.12,.17,BT,35.9,36.5,RED,{bh:.34,n:8});st();box(F,q-.3,q+.3,36.5,36.86,W0-.1,W0+.36,'flrtb')}
      // entablature between the columns
      st();bake(true,()=>mld(F,x0+(i?.5:0),x1-(i<4?.5:0),sh(upper(TC1,TT,1.05),DA+.35)));B.q(F,[x0,TC1,DA],[x1,TC1,DA],[x1,TC1,DA+.35],[x0,TC1,DA+.35],[0,-1,0],'t',[.4,.4,.6,.6]);mod(s0+.5,s1-.5,TC1+1.36,.14,DA+.55,DA+.99,.36);if(!low)fine(F,c,()=>{st(.84);const n=10;for(let k=0;k<n;k++)K.lump(F,s0+.6+(k+.5)*(wb-1.2)/n,TC1+.9,.13,.1,.05,DA+.38)});
      const d=DA+.95;bake(true,()=>box(F,x0,x1,TT,TT+.95,d-.42,d,'ft'));box(F,x0,x1,TT+1.62,TT+1.8,d-.44,d+.04,'ftb');balusters(F,x0+.5,x1-.5,TT+.95,TT+1.62,d-.2,.3,.085);
      scrolls(s0+.45,s1-.45,(BD+BT)/2,.3,W0+.1)}
    X.forEach((x,i)=>{const s=C+x,r=.44;at(F,s);st();bake(true,()=>{box(F,s-.62,s+.62,DB-.06,BT,DA,DC+.62,'flrt');});column(s,DC,r,BT,TC0,TC1,STN,{bh:.6,n:low?10:16});
      st();bake(true,()=>brk([[s-.44,DA+.3],[s-.44,DC+.4],[s+.44,DC+.4],[s+.44,DA+.3]],upper(TC1,TT,1.05)));B.q(F,[s-.44,TC1,DA],[s+.44,TC1,DA],[s+.44,TC1,DC+.4],[s-.44,TC1,DC+.4],[0,-1,0],'t',[.4,.4,.6,.6]);mod(s-.44,s+.44,TC1+1.36,.14,DC+.5,DC+1,.3);
      bake(true,()=>{const d=DC+.34;box(F,s-.5,s+.5,TT,TT+1.8,d-1,d,'flr');run([P(s-.5,d-1),P(s-.5,d),P(s+.5,d),P(s+.5,d-1)],[[.1,TT],[.1,TT+.5],[0,TT+.6],[0,TT+1.72],[.09,TT+1.8],[.11,TT+1.94],[0,TT+2]],{sel:'hero'});box(F,s-.46,s+.46,TT+2,43.85,d-.95,d-.04,'flrt')});
      fig(['schtoga','schol','schtoga','schcloak','schtoga','schol'][i],s,DC-.16,43.85,[-6,5,0,4,-5,3][i],1.38)})}
  // ================================================================ portico: four round columns between square piers, a balcony with arms and seated men of learning
  {const OU=9.95,IU=8.55,pw=(OU-IU)/2,pc=(OU+IU)/2,f0=PF-.9,cb=27.85,ct=28.25;
    // back wall of the porch with its doors
    at(F,C);const D5=[-C2-2.03,-(C2+C3)/2,0,(C2+C3)/2,C2+2.03].map((u,i)=>op(C+u,i===2?1.7:1.35,FL,i===2?27.3:27.0));bake(true,()=>{rd(.8);wall(F,C-TI,C+TI,FL-.2,29.6,D5,DA+.1)});for(const q of D5){st();jamb(F,q,DA-.35,DA+.1,{sill:0});pane(F,q,DA-.3,4,[84,54,32]);set(MAT.PLAIN,[84,54,32]);box(F,q.a,q.z,26.2,26.32,DA-.3,DA-.2,'ftb');box(F,(q.a+q.z)/2-.05,(q.a+q.z)/2+.05,FL,26.2,DA-.3,DA-.22,'flr')}
    for(const x of[-C2,-C3,C3,C2]){ru();bake(true,()=>box(F,C+x-.5,C+x+.5,FL,ct,DA+.1,DA+.45,'flr'))}
    const g0=22.3;
    for(const e of[-1,1]){const s=C+e*pc;at(F,s);bake(true,()=>{for(const[y0,y1,m]of[[g0,23.9,0],[FR,FT,3],[23.9,FR,1],[FT,27.9,2]]){m===1?rd():m===2?ru():st();const q=m===0?.14:m===3?.04:0;const X=[P(s-pw-q,f0-q-.5),P(s-pw-q,PF+q),P(s+pw+q,PF+q),P(s+pw+q,f0-q-.5)];for(let i=0;i<4;i++){const G=fr(X[i],X[(i+1)%4]);B.panel(G,0,G.L,y0,y1,0)}if(m===0||m===3)poly(X.slice().reverse(),y1,1)}});
      for(const G of[fr(P(s-pw,PF),P(s+pw,PF)),e<0?fr(P(s-pw,f0-.5),P(s-pw,PF)):fr(P(s+pw,PF),P(s+pw,f0-.5))])bands(G,G.L/2,[[0,G.L]],FT,27.9,0);
      st();for(const[G,l]of[[fr(P(s-pw,PF),P(s+pw,PF)),1],[e<0?fr(P(s-pw,f0-.5),P(s-pw,PF)):fr(P(s+pw,PF),P(s+pw,f0-.5)),1]]){mld(G,0,G.L,[[0,27.85],[.06,27.9],[.06,28.0],[.14,28.1],[.14,28.25],[0,28.25]],{m0:1,m1:1});if(!low){const m=G.L/2;for(const[x0,x1,y0,y1]of[[-.42,.42,27.5,27.56],[-.42,.42,26.6,26.66],[-.42,-.36,26.66,27.5],[.36,.42,26.66,27.5]])box(G,m+x0,m+x1,y0,y1,0,.05,'flrtb')}}
      for(const q of[[P(s-pw,PF),P(s+pw,PF)],[P(s-pw,f0-.5),P(s-pw,PF)],[P(s+pw,f0-.5),P(s+pw,PF)]])post(...q);
      // pilaster where the porch meets the front
      ru();bake(true,()=>box(F,C+e*(OU-.45)-.45,C+e*(OU-.45)+.45,FL,ct,DA,DA+.9,'flr'))}
    for(const x of[-C2,-C3,C3,C2]){const s=C+x,q=P(s,PF-.62);at(F,s);st();bake(true,()=>{box(F,s-.66,s+.66,g0,23.95,PF-1.28,PF+.04,'flrt');B.lathe(q[0],q[1],low?[[.6,23.95],[.58,24.15],[.47,24.3],[.46,25.5],[.4,cb],[.56,ct-.12]]:[[.6,23.95],[.62,24.03],[.6,24.11],[.5,24.15],[.5,24.2],[.47,24.28],[.465,25.5],[.4,cb-.1],[.44,cb-.07],[.44,cb-.02],[.4,cb+.02],[.42,cb+.1],[.55,ct-.16]],low?9:18,{F,s})});box(F,s-.58,s+.58,ct-.16,ct,PF-1.2,PF-.04,'flrtb');post(P(s-.5,PF-.1),P(s+.5,PF-.1));post(P(s-.5,PF-1.1),P(s+.5,PF-1.1))}
    // entablature on three sides and the flat ceiling
    const Q=[[C-OU,DA],[C-OU,PF],[C+OU,PF],[C+OU,DA]],EN=[[0,ct],[0,ct+.24],[.05,ct+.26],[.05,ct+.33],[0,ct+.35],[0,CO-.02],[.06,CO+.02],[.16,CO+.08],[.2,CO+.14],[.5,CO+.16],[.5,CO+.3],[.6,CO+.4],[.62,CT],[.1,CT+.1]];st();bake(true,()=>{brk(Q,EN,{tol:.05});for(const[p,q]of[[[C+OU-1.1,PF-1.1],[C-OU+1.1,PF-1.1]],[[C-OU+1.1,PF-1.1],[C-OU+1.1,DA]],[[C+OU-1.1,DA],[C+OU-1.1,PF-1.1]]]){const G=fr(P(...p),P(...q));B.panel(G,0,G.L,ct,CO-.1,0)}set(MAT.STUCCO,[196,190,176]);poly([P(C-OU,DA),P(C+OU,DA),P(C+OU,PF),P(C-OU,PF)].reverse(),CO-.1,-1);poly([P(C-OU+1.1,DA),P(C-OU+1.1,PF),P(C-OU,PF),P(C-OU,DA)],ct,-1);poly([P(C+OU-1.1,DA),P(C+OU-1.1,PF),P(C+OU,PF),P(C+OU,DA)],ct,-1);poly([P(C-OU,PF),P(C-OU,PF-1.1),P(C+OU,PF-1.1),P(C+OU,PF)],ct,-1)});
    if(!low)fine(F,C,()=>{st(.85);for(let i=0;i<36;i++){const s=C-OU+.28+i*(2*OU-.56)/35;if(i%2)ring(F,s,CO-.3,.1,.16,PF,PF+.04,10);else for(const g of[-.1,0,.1])box(F,s+g-.03,s+g+.03,CO-.5,CO-.08,PF,PF+.04,'flr')}});mod(C-OU-.3,C+OU+.3,CO+.13,.13,PF+.14,PF+.46,.5);
    set(MAT.LEAD,LEAD);bake(true,()=>poly([P(C-OU-.1,DA),P(C+OU+.1,DA),P(C+OU+.1,PF+.1),P(C-OU-.1,PF+.1)],CT+.1,1));
    // balustrade
    const bt=30.85,d=PF;st();for(const[p,q,l]of[[[C-OU,DA+1],[C-OU,d],0],[[C-OU,d],[C+OU,d],1],[[C+OU,d],[C+OU,DA+1],0]]){const G=l?F:fr(P(...p),P(...q)),o=l?C-OU:0,n=G.L,a=l?C-OU:0,z=l?C+OU:n,D0=l?d:0;at(G,(a+z)/2);bake(true,()=>box(G,a,z,CT+.08,CT+.32,D0-.45,D0,'flrtb'));box(G,a,z,bt-.18,bt,D0-.48,D0+.05,'flrtb');const dies=l?[-pc,-C2,-C3,C3,C2,pc].map((u,i)=>[C+u,i%5?.62:.72]):[[.4,.5],[n-.5,.6]];let x=a;for(const[c,h]of[...dies.sort((p,q)=>p[0]-q[0]),[z+9,9]]){const e0=Math.min(z,c-h);if(e0>x+.2)balusters(G,x+.03,e0-.03,CT+.32,bt-.18,D0-.22,.28,.09);if(c<z)box(G,Math.max(a,c-h),Math.min(z,c+h),CT+.3,bt-.17,D0-.46,D0+.02,'flr');x=Math.max(x,c+h)}}
    // arms on tall pedestals at the corners
    for(const e of[-1,1]){const s=C+e*pc,w=.62,X=[P(s-w,d-1.3),P(s-w,d-.06),P(s+w,d-.06),P(s+w,d-1.3)];at(F,s);st();bake(true,()=>{run(X,[[.08,bt],[.08,bt+.18],[0,bt+.26],[0,32.6],[.06,32.62],[.16,32.74],[.16,32.86],[0,32.95]],{closed:1,sel:'hero'});poly(X.slice().reverse(),32.95,1)});const q=P(s,d-.68);B.lathe(q[0],q[1],low?[[.5,32.95],[.3,33.2],[.14,33.5],[0,33.8]]:[[.52,32.95],[.5,33.08],[.34,33.16],[.32,33.28],[.18,33.36],[.1,33.44],[.16,33.56],[.15,33.66],[.05,33.78],[.06,33.84],[0,33.9]],low?6:12);
      if(!low)for(const G of[fr(X[1],X[2]),e<0?fr(X[0],X[1]):fr(X[2],X[3])]){const m=G.L/2;at(G,m,'hi');st(.9);for(const[x0,x1,y0,y1]of[[-.44,.44,32.36,32.42],[-.44,.44,31.22,31.28],[-.44,-.38,31.28,32.36],[.38,.44,31.28,32.36]])box(G,m+x0,m+x1,y0,y1,0,.05,'flrtb');for(const[x,y,a,b]of[[0,31.78,.2,.24],[0,31.78,.12,.15],[0,32.12,.14,.1],[-.24,31.7,.09,.2],[.24,31.7,.09,.2],[-.15,31.45,.14,.09],[.15,31.45,.14,.09],[0,32.24,.07,.08]])K.lump(G,m+x,y,a,b,.1,0)}}
    [-C2,-C3,C3,C2].forEach((u,i)=>{const s=C+u;at(F,s);st();bake(true,()=>box(F,s-.62,s+.62,bt,bt+.22,d-1.35,d-.02,'flrt'));fig('schseat',s,d-.72,bt+.22,[-4,5,-5,4][i],1.28)});
    // flagstaffs over the porch
    if(!low)for(const u of[-4.1,0,4.1]){const s=C+u,a=F.at(s,d),b=F.at(s,d+3.6),y0=30.6,y1=32.2;at(F,s);set(MAT.PLAIN,[226,224,216]);const V=(p,h,t)=>B.v(p[0]+T[0]*cos(t)*.045,p[1]+T[1]*cos(t)*.045,h+sin(t)*.045,T[0]*cos(t),T[1]*cos(t),sin(t),0,0,1/2048,1/2048,1);for(let k=0;k<5;k++){const t=k*PI*.4,v=t+PI*.4,q=[V(a,y0,t),V(a,y0,v),V(b,y1,v),V(b,y1,t)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}
      if(u){const M=fr(P(s,d+1.35),P(s,d+3.3)),c=u<0?[196,30,40]:[60,120,160];set(MAT.PLAIN,c);for(const g of[1,-1]){const I=[[0,y0+.55-2.75],[1.95,y0+1.42-2.75],[1.95,y0+1.42],[0,y0+.55]].map(([x,y])=>B.fv(M,x,y,g*.008,0,0,g,x,y,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}const M2=fr(P(s,d+3.3),P(s,d+1.35));if(u<0)for(const[G,x]of[[M,.35],[M2,.35]])sign(B,G,x,x+1.2,y0-.15,y0+.45,.02,ctx.txt('RA','sans'),[240,236,230])}}
    // porch floor, steps between the columns and at the ends, terrace walls with lamps
    {const TE=14.1,fd=PF-.35;set(MAT.YORK,PAVE);bake(true,()=>{poly([P(C-TE,DA),P(C+TE,DA),P(C+TE,fd),P(C-TE,fd)],FL,1);for(let i=0;i<5;i++){const n=8;box(F,C+[-IU,-C2,-C3,C3,C2][i],C+[-C2,-C3,C3,C2,IU][i],FL-.3,FL-.005,PF-1.2,PF-1.05,'ft');const xs=[-IU,-C2,-C3,C3,C2,IU],x0=C+xs[i]+(i?.66:0),x1=C+xs[i+1]-(i<4?.66:0);for(let k=0;k<n;k++)box(F,x0,x1,FL-(k+1)*.16-.2,FL-(k+1)*.16,PF-1.05+k*.3,PF-.75+k*.3,'ft')}
        for(const e of[-1,1])for(let k=0;k<6;k++){const[a,z]=ord(e,TE+k*.34,TE+(k+1)*.34);box(F,a,z,22.3,FL-(k+1)*.15,DT,3.3,'flrt')}});
      for(const e of[-1,1]){const[a,z]=ord(e,OU+.05,TE);at(F,(a+z)/2);st();bake(true,()=>{box(F,a,z,22.2,FL+.05,fd-.3,fd,'flrt')});box(F,a,z,FL+.05,FL+.16,fd-.34,fd+.04,'ftb');box(F,a,z,FL+.72,FL+.88,fd-.36,fd+.05,'flrtb');balusters(F,a+.1,z-.6,FL+.16,FL+.72,fd-.15,.27,.08);const s=C+e*(TE-.05);bake(true,()=>{box(F,s-.32,s+.32,22.2,FL+1.0,fd-.5,fd+.12,'flrt')});
        // side wall back to the steps, sloping rails of the end stair
        const G=e<0?fr(P(C-TE,3.3),P(C-TE,fd)):fr(P(C+TE,fd),P(C+TE,3.3));at(G,G.L/2);st();bake(true,()=>box(G,0,G.L,22.2,FL+.05,-.3,0,'ft'));box(G,0,G.L,FL+.72,FL+.88,-.34,.04,'ftb');balusters(G,.1,G.L-.5,FL+.05,FL+.72,-.15,.27,.08);post(P(C+e*TE,3.3),P(C+e*TE,fd));post(P(C+e*(OU+.05),fd),P(C+e*TE,fd));
        for(const dd of[DT+.16,3.3]){const q0=C+e*TE,q1=C+e*(TE+2.3),y=(t,h)=>FL+h-t*1.0;for(const[h0,h1,w]of[[-1.9,.1,.1],[.72,.88,.16]]){const X=[[q0,y(0,h0)],[q1,y(1,h0)],[q1,y(1,h1)],[q0,y(0,h1)]];slab(F,e>0?X:X.slice().reverse(),dd-w,dd+w);B.q(F,[q0,y(0,h1),dd-w],[q1,y(1,h1),dd-w],[q1,y(1,h1),dd+w],[q0,y(0,h1),dd+w],[0,1,0],'t');const Y=fr(P(Math.max(q0,q1),dd-w),P(Math.min(q0,q1),dd-w));}
          const n=low?3:8;for(let k=0;k<n;k++){const t=(k+.5)/n,q=P(q0+(q1-q0)*t,dd);at(F,q0);B.lathe(q[0],q[1],[[.05,y(t,.08)],[.085,y(t,.28)],[.045,y(t,.56)],[.06,y(t,.74)]],4)}box(F,q1-.22,q1+.22,22.2,y(1,1.0),dd-.22,dd+.22,'flrt');post(P(q0,dd),P(q1,dd))}
        // three-light lamp of dark bronze
        const p=P(s,fd-.19),y=FL+1;at(F,s);set(MAT.PLAIN,[30,34,34]);B.lathe(p[0],p[1],low?[[.3,y],[.14,y+.25],[.12,y+.9],[0,y+1]]:[[.3,y],[.28,y+.1],[.14,y+.2],[.17,y+.36],[.1,y+.5],[.16,y+.72],[.08,y+.9],[.05,y+1.02],[0,y+1.04]],low?6:10);for(const g of[-1,1]){const v=P(s+g*.34,fd-.19);if(!low)for(let k=0;k<4;k++){const t=k/4,u=(k+1)/4,f=t=>[s+g*.34*t,y+.55+.3*t*t+.1*sin(t*3.1)];const[x0,y2]=f(t),[x1,y3]=f(u);B.q(F,[x0,y2-.03,fd-.16],[x1,y3-.03,fd-.16],[x1,y3+.03,fd-.16],[x0,y2+.03,fd-.16],[0,0,1]);B.q(F,[x0,y2-.03,fd-.22],[x1,y3-.03,fd-.22],[x1,y3+.03,fd-.22],[x0,y2+.03,fd-.22],[0,0,-1])}B.lathe(v[0],v[1],[[.03,y+.8],[.1,y+.92],[.06,y+.96]],6);set(MAT.PLAIN,[255,240,210]);B.emis=60;B.lathe(v[0],v[1],[[.07,y+.96],[.14,y+1.1],[.11,y+1.24],[.03,y+1.38],[0,y+1.42]],low?5:9);B.emis=0;set(MAT.PLAIN,[30,34,34]);glow(v,y+1.15,.6)}
      }}
  }
  // long low steps before the two wings
  for(const e of[-1,1]){const[a,z]=ord(e,TO+1.2,C-.4);for(const[d,h]of[[2.3,.18],[1.8,.34]]){at(F,(a+z)/2);set(MAT.YORK,[176,172,162]);const n=4;for(let i=0;i<n;i++){const x0=a+(z-a)*i/n,x1=a+(z-a)*(i+1)/n,p=P((x0+x1)/2,2),y=GH(p[0],p[1])+h;bake(true,()=>box(F,x0,x1,y-.9,y,WL,d,'flrt'))}}}
  // ================================================================ the block behind
  {const top=37.4,C2_=BACK.slice(0,-1);bake(true,()=>{for(let i=0;i<C2_.length;i++){const p=C2_[i],q=BACK[i+1],G=fr(p,q,21,38,{res:1.6});if(i===C2_.length-1&&0)continue;at(G,G.L/2);const n=Math.round(G.L/3.6),o=[];if(G.L>6)for(let k=0;k<n;k++)for(const[y,h]of[[25,2.6],[31.6,3.1]])o.push(op((k+.5)*G.L/n,1.3,y,y+h));const sd=i===0||i===12;set(sd?MAT.ASHLAR:MAT.BRICK,sd?STN:BRK);wall(G,0,G.L,20.6,top,o);bake(false,()=>{for(const g of o){jamb(G,g,-.2,0);pane(G,g,-.18,0,[216,212,200])}});st();box(G,0,G.L,top,top+.14,-.3,.08,'ftb');box(G,0,G.L,29.3,29.6,0,.08,'ftb')}});
    // wall of the front where it stands above the roof, flat lead and hipped slates
    const ring2=[P(0,-1.0),P(L,-1.0),...BACK.slice(1,-1)];at(F,C);B.sel(...P(C,-12),'hero');set(MAT.LEAD,LEAD);bake(true,()=>poly(ring2,top,1));const H=fr(P(C+TI,-1.2),P(C-TI,-1.2));st(.94);bake(true,()=>B.panel(H,0,H.L,top,TT+.4,0));for(const e of[-1,1]){const[a,z]=ord(e,TO,C),G=fr(P(z,-1.0),P(a,-1.0));at(G,G.L/2);st(.94);bake(true,()=>B.panel(G,0,G.L,top,WT+.2,0))}
    const roof=(s0,s1,d0,d1,y0,y1,k,c=[96,100,108])=>{const a=P(s0,d0),b=P(s1,d0),c2=P(s1,d1),d=P(s0,d1),q=[P(s0+k,d0-k*.8),P(s1-k,d0-k*.8),P(s1-k,d1+k*.8),P(s0+k,d1+k*.8)];B.sel(...P((s0+s1)/2,(d0+d1)/2),'hero');set(MAT.SLATE,c);bake(true,()=>{slope([d,c2,b,a].reverse(),[q[3],q[2],q[1],q[0]].reverse(),y0,y1);set(MAT.LEAD,LEAD);poly(q.slice().reverse(),y1,1)})};
    roof(2,C-13,-1.8,-18,top+.02,40.6,5);roof(C+13,L-2,-1.8,-19,top+.02,40.6,5);roof(C-11,C+11,-2.2,-20,top+.02,42.2,5);roof(C-20,C+12,-21,-29,top+.02,39.4,3);
    // glazed lanterns along the ridges
    for(const[a,z,d]of[[6.5,C-18,-10],[C+18,L-6.5,-10],[C-5,C+5,-11]]){const y=d===-11?42.2:40.6;set(MAT.PLAIN,[150,164,170]);B.sel(...P((a+z)/2,d),'hero');for(const g of[-1,1]){const G=g>0?fr(P(a,d+1.3),P(z,d+1.3)):fr(P(z,d-1.3),P(a,d-1.3));B.q(G,[0,y,0],[G.L,y,0],[G.L,y+1.1,-1.3],[0,y+1.1,-1.3],[0,.76,.65])}for(const[x,g]of[[a,-1],[z,1]]){const V=(q,h)=>{const p=P(x,q);return B.v(p[0],p[1],h,T[0]*g,T[1]*g,0,q,h,1/2048,1/2048,1)},i=[V(d-1.3,y),V(d+1.3,y),V(d,y+1.1)];B.tri(i[0],i[1],i[2])}}}
  for(let i=0;i<BACK.length-1;i++)post(BACK[i],BACK[i+1]);post(P(C-TI,DA),P(C+TI,DA));B.bake=false;B.R=null
}
