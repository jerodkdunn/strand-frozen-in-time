// The corner of Piccadilly and Haymarket: the glazed bow over the recess of the Horses of Helios, the basin, the gates, the parapet, the dome.
import{MAT,Frame,EP,PI,cos,sin,hyp,abs,max,min,RAD,ROSE,IRON,WHITE,LEADC,SLAT,GILT,BLACK,B,ctx,low,set,st,sm,at,bake,fine,plain,pane,bands,cornice,slab,path,ringPts,rings,glass,sign}from'./lm_helios_kit.js?v=9e65f2b7';
// setting out: the corner's own axes, a along the chord towards Haymarket, b inwards
const J=[-749.2,22.88],bt=[-.2909,-.9567],pi=[.9567,-.2909];
export const Q=(a,b)=>[J[0]+a*pi[0]+b*bt[0],J[1]+a*pi[1]+b*bt[1]];
export const P=[-754.89,20.5],H=[-745.72,17.72],C=Q(0,4.2),SL=Q(2.565,4.63),SR=Q(-2.565,4.63),OUT=16.9,DOME=[-753.93,9.37];
const WATER=19.62,RIM=19.76,LB=22.85,LT=23.36,PT=20.34,GR=Q(3.3,5.07),GL=Q(-3.3,5.07),BR=Q(2.12,5.68),BL=Q(-2.12,5.68);
const ring=(r,a,b,n)=>ringPts(C,r,a,b,n),bend=(p,q,sag,n=3)=>Array.from({length:n+1},(_,i)=>{const t=i/n,k=4*t*(1-t)*sag,dx=q[0]-p[0],dy=q[1]-p[1],l=hyp(dx,dy);return[p[0]+dx*t-dy/l*k,p[1]+dy*t+dx/l*k]});
// round bar along a path of [x,y,h], radius r(t)
export function tube(P3,r,n=6){const N=P3.length,R=[];let px=null;for(let i=0;i<N;i++){const a=P3[max(0,i-1)],b=P3[min(N-1,i+1)],t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...t);t.forEach((_,k)=>t[k]/=l);let u=px||(abs(t[2])<.9?[0,0,1]:[1,0,0]);const k=u[0]*t[0]+u[1]*t[1]+u[2]*t[2];u=u.map((v,j)=>v-k*t[j]);const m=hyp(...u);u=u.map(v=>v/m);px=u;const w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],q=r(i/(N-1)),row=[];for(let j=0;j<=n;j++){const g=2*PI*j/n,e=[0,1,2].map(k=>u[k]*cos(g)+w[k]*sin(g));row.push(B.v(P3[i][0]+e[0]*q,P3[i][1]+e[1]*q,P3[i][2]+e[2]*q,e[0],e[1],e[2],j/n,i,1/2048,1/2048,1))}R.push(row)}
  for(let i=0;i<N-1;i++)for(let j=0;j<n;j++){B.tri(R[i][j],R[i][j+1],R[i+1][j+1]);B.tri(R[i][j],R[i+1][j+1],R[i+1][j])}}
const spline=(K,n)=>{const o=[];for(let i=0;i<K.length-1;i++){const a=K[max(0,i-1)],b=K[i],c=K[i+1],d=K[min(K.length-1,i+2)];for(let j=0;j<n;j++){const t=j/n;o.push(b.map((_,k)=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t)))}}o.push(K[K.length-1]);return o};
const COR=[[0,37.95],[.1,38.0],[.1,38.1],[.25,38.18],[.25,38.66],[.92,38.68],[.92,38.88],[1.0,38.94],[1.08,39.12],[1.08,39.22],[-.35,39.32]],CORL=[[0,38.0],[.25,38.3],[.25,38.66],[.95,38.68],[1.05,39.2],[-.35,39.32]];
export function corner(){const g=19.3,near=()=>B.sel(C[0],C[1],'hero'),A0=OUT+98.8,A1=OUT-98.8;near();
  // the two curved return walls, channelled from the pavement to the attic; no windows. Below the canopy they run back further, to the corners of the recess
  const LEDGE=low?[[0,LB],[.26,LB+.12],[.3,LT-.12],[0,LT]]:[[0,LB],[.16,LB+.02],[.19,LB+.07],[.19,LB+.27],[.25,LB+.31],[.31,LB+.36],[.33,LB+.42],[.31,LT-.03],[.24,LT],[0,LT]];
  for(const e of[1,-1]){const a=e>0?H:P,F=path(e>0?bend(H,SL,.16):bend(SR,P,.16),49,25.7),lo=[...bend(a,e>0?GR:GL,e*.13,3),...bend(e>0?GR:GL,e>0?BR:BL,e*.05,1).slice(1)],LO=path(e>0?lo:lo.reverse(),49,g),LX=path(e>0?lo.slice(0,4):lo.slice(1),49,g);bake(()=>{st(.86);B.panel(F,0,F.L,25.6,39.3);B.panel(F,0,F.L,39.3,43,-.3)});near();bake(()=>{st(.84);B.panel(LX,0,LX.L,g-.5,LB);B.panel(LO,0,LO.L,LB,25.75)});
    fine(F,()=>{B.sel(...F.at(F.L/2,0).slice(0,2),'hi');st();bands(F,0,F.L,26.9,38,{p:.52,x:.1,g:.075})});
    if(low){near();st();bands(LX,0,LX.L,PT,LB,{p:.502,x:.1,g:.08,fat:1});bands(LO,0,LO.L,LT,25.7,{p:.56,x:.1,g:.08,fat:1})}
    fine(LX,()=>{near();st();bands(LX,0,LX.L,PT,LB,{p:.502,x:.1,g:.08});bands(LO,0,LO.L,LT,25.7,{p:.56,x:.1,g:.08});sm();B.mould(LX,0,LX.L,[[.1,g-.3],[.1,PT-.03],[0,PT]],{m0:EP,m1:EP});set(MAT.PLAIN,[40,40,41]);const s=e>0?LX.L:LO.L-LX.L;B.box(LO,s-.03,s+.03,LT,25.5,.05,.16,'flr')});near();
    bake(()=>{sm(.95);B.mould(LO,0,LO.L,LEDGE,{m0:EP,m1:EP})});
    sm();B.mould(F,0,F.L,[[-.3,42.85],[-.18,42.9],[-.1,43.05],[-.1,43.22],[-.9,43.3]],{m0:EP,m1:EP});
    // the ledge goes round the arris on to the street front as far as the shop arch and carries a trough of flowers; the front pier is split by a dark slot
    const u=e>0?[.5665,-.8241]:[-.9303,-.3668],far=[a[0]+u[0]*2.22,a[1]+u[1]*2.22],FR=e>0?plain(far,a):plain(a,far),X=s=>e>0?FR.L-s:s,bx=(s0,s1,...r)=>B.box(FR,min(X(s0),X(s1)),max(X(s0),X(s1)),...r);bake(()=>{sm(.95);B.mould(FR,0,FR.L,LEDGE,{m0:EP,m1:EP})});set(MAT.PLAIN,[24,24,25]);bx(1.05,1.15,19,LB,-.02,.108,'f');bx(1.08,1.12,LT,26.1,-.02,.108,'f');
    set(MAT.PLAIN,[52,50,46]);bx(.45,2.1,LT,LT+.2,.02,.27,'flrt');flowers(FR,min(X(.45),X(2.1)),max(X(.45),X(2.1)),LT+.16,.15);
    if(e<0){set(MAT.PLAIN,[30,30,30]);bx(.1,.34,20.9,21.25,.1,.13,'flrtb');if(!low){set(MAT.PLAIN,[240,240,236]);bx(.45,1.65,25.55,25.95,.1,.13,'flrtb');sign(B,FR,.52,1.58,25.64,25.86,.135,ctx.txt('PICCADILLY W1','sans'),[178,26,34])}}}
  // the recess: a round back wall, black granite below the ledge, courses of stone over it
  {const n=low?8:14,deep=(a,b,d)=>{const A=Q(-a,b),E=Q(a,b),c=Q(0,b),o=[];for(let i=0;i<=n;i++){const t=PI*i/n,u=-cos(t)*a,v=sin(t)*d;o.push(Q(-u,b+v))}return o},F=path(deep(2.15,5.66,1.85),49,g),G=path(deep(2.95,5.0,2.5),49,g);B.sel(...Q(0,7),'hero');
    bake(()=>{set(MAT.GRANITE,[30,31,33]);B.panel(G,0,G.L,g-.5,LB+.05);st(.82);B.panel(F,0,F.L,LB,25.75);sm(.9);B.mould(F,0,F.L,LEDGE,{m0:EP,m1:EP})});set(MAT.PLAIN,[120,112,102]);B.poly([GL,...G.p.map?G.p.slice().reverse():[],GR],[],LB+.02,-1,ctx.triF);
    if(low){st(.95);bands(F,0,F.L,LT,25.7,{p:.56,x:.09,g:.07,fat:1})}
    fine(F,()=>{st(.95);bands(F,0,F.L,LT,25.7,{p:.56,x:.09,g:.07});F.R=null;
      set(MAT.PLAIN,[62,64,66]);const k=Math.round(G.L/.75);for(let i=1;i<k;i++)B.box(G,i*G.L/k-.006,i*G.L/k+.006,RIM,LB,0,.006,'f');for(const h of[20.6,21.35,22.1])B.box(G,0,G.L,h-.006,h+.006,0,.006,'f');
      // water running down the granite
      set(MAT.PLAIN,[196,204,206]);for(let i=0;i<22;i++){const s=G.L*(.12+.76*((i*.618)%1)),w=.018+.03*((i*.37)%1),h=21.0+.9*((i*.71)%1);B.q(G,[s-w,WATER,.03],[s+w,WATER,.03],[s+w*.4,h,.02],[s-w*.4,h,.02],[0,0,1])}});
    // polished black slabs standing at either side
    for(const e of[1,-1]){const a=Q(e*3.02,5.25),b=Q(e*2.72,6.2),F2=e>0?plain(a,b):plain(b,a);set(MAT.GRANITE,[38,39,41]);B.box(F2,0,F2.L,g-.3,LB-.1,-.3,.1,'flr')}}
  // ---- ceiling of the recess: the round white canopy with its lights
  near();const ctr=(prof,n,o={})=>B.lathe(C[0],C[1],prof,n,o),n1=low?18:28;
  set(MAT.PLAIN,[206,198,182]);B.poly([P,GL,Q(-2.6,7),Q(0,7.9),Q(2.6,7),GR,H],[],25.72,-1,ctx.triF);
  set(MAT.STUCCO,[226,219,203]);ctr([[0,25.6],[1.3,25.6],[1.34,25.56],[1.36,25.45],[1.42,25.44],[3.16,25.46],[3.2,25.5],[3.2,25.86],[3.05,25.9],[3.05,26.0]],n1);
  for(let i=0;i<14;i++){const t=(OUT+i*360/14)*RAD,r=2.42,x=C[0]+sin(t)*r,y=C[1]+cos(t)*r;if(!low){set(MAT.PLAIN,[120,112,96]);B.lathe(x,y,[[.0,25.43],[.14,25.43],[.14,25.46]],8)}set(MAT.PLAIN,[255,232,190]);B.emis=235;B.lathe(x,y,[[0,25.424],[.09,25.424],[.095,25.45]],6);B.emis=0;if(i%3===0)ctx.glow.push([x,y,25.2,.9])}
  if(!low){set(MAT.PLAIN,[120,112,98]);for(let i=0;i<14;i++){const t=(OUT+13+i*360/14)*RAD,x=sin(t),y=cos(t),w=.008,pt=(r,k,h)=>B.v(C[0]+x*r-y*w*k,C[1]+y*r+x*w*k,h,0,0,-1,0,0,1/2048,1/2048,1);for(const[a,b,h]of[[1.44,2.05,25.436],[2.07,3.14,25.44],[.02,1.28,25.592]]){const p=pt(a,1,h),q=pt(a,-1,h),r=pt(b,-1,h+(a>2?.008:0)),u=pt(b,1,h+(a>2?.008:0));B.tri(p,q,r);B.tri(p,r,u);B.tri(p,r,q);B.tri(p,u,r)}}ctr([[2.05,25.437],[2.07,25.437]],28)}
  // ---- the balcony: blocks, a bold rounded nose, the course of the string, iron rings
  const RS=ring(2.64,A0,A1,low?12:24),FB=path(RS,49,g),d=r=>r-2.64,N=low?6:20;
  bake(()=>{st(.9);B.mould(FB,0,FB.L,[[d(3.05),25.95],[d(3.42),25.98],[d(3.42),26.28],[d(3.9),26.34]],{m0:EP,m1:EP});sm(.97);B.mould(FB,0,FB.L,low?[[d(3.9),26.34],[d(4.07),26.42],[d(4.07),26.64],[d(3.74),26.78],[d(3.7),27.34],[0,27.4]]:[[d(3.9),26.34],[d(4.02),26.37],[d(4.07),26.44],[d(4.07),26.6],[d(4.0),26.67],[d(3.84),26.7],[d(3.78),26.78],[d(3.74),26.86],[d(3.74),27.2],[d(3.8),27.25],[d(3.8),27.36],[d(3.7),27.4],[0,27.43]],{m0:EP,m1:EP})});
  fine(FB,()=>{sm(.94);for(let i=0;i<22;i++){const s=(i+.5)*FB.L/22;B.box(FB,s-.11,s+.11,26.02,26.3,d(3.4),d(3.82),'flrb',.9)}});
  const ringF=(r,n)=>{const F=new Frame(ring(r,A0+(r>3?-3:0),A1+(r>3?3:0),n),EP,EP);F.R=null;return F};near();
  const FR=ringF(3.4,low?10:22);rings(FR,0,FR.L,27.45,1.14);
  // ---- the glazed bow: eight lights, a small lattice at its foot and a third of the way up
  for(let i=0;i<8;i++){const q=RS.length>20?3:0,a=ring(2.56,A0+(A1-A0)*i/8,A0+(A1-A0)*(i+1)/8,1),F=plain(a[0],a[1]);B.sel(C[0],C[1],'hero');glass(B,F,0,F.L,27.43,37.6,0,0,37+i*29,WHITE,{})}
  near();set(MAT.PLAIN,WHITE);for(let i=0;i<=8;i++){const a=(A0+(A1-A0)*i/8)*RAD,o=[C[0]+sin(a)*2.6,C[1]+cos(a)*2.6],t=[cos(a),-sin(a)],F=plain([o[0]+t[0]*.05,o[1]+t[1]*.05],[o[0]-t[0]*.05,o[1]-t[1]*.05]);B.box(F,0,F.L,27.43,37.6,-.1,.05,'flr')}
  for(const h of low?[28.3,31.1,32.1,32.62,34.6,36.6]:[27.95,28.45,29.3,30.2,31.1,32.08,32.6,33.6,34.6,35.6,36.6,37.5])B.box(FB,0,FB.L,h-.035,h+.035,-.09,.0,'ftb');
  if(!low)for(let i=0;i<32;i++)if(i%4){const s=i*FB.L/32;for(const[a,b]of[[27.45,27.95],[32.08,32.6]])B.box(FB,s-.025,s+.025,a,b,-.09,-.01,'f')}
  // ---- white ring and the great cornice carried round as a second balcony
  set(MAT.STUCCO,[232,226,212]);ctr([[2.5,37.52],[3.4,37.52],[3.5,37.56],[3.62,37.66],[3.62,37.98],[3.5,38.02]],n1);
  {const o=3.72-2.64;bake(()=>{sm(.97);B.mould(FB,0,FB.L,[[.7,37.96],...(low?CORL:COR).slice(0,-1).map(([x,h])=>[x+o,h]),[o-.1,39.4],[-.35,39.46]],{m0:EP,m1:EP})});fine(FB,()=>{sm(.94);for(let i=0;i<17;i++){const s=(i+.5)*FB.L/17;B.box(FB,s-.13,s+.13,38.3,38.66,o+.25,o+.8,'flrb',.85)}})}
  near();const FU=ringF(3.57,low?10:22);rings(FU,0,FU.L,39.46,1.14);
  // ---- upper drum with its glass and the stepped cap
  for(let i=0;i<8;i++){const a=ring(2.35,A0+(A1-A0)*i/8,A0+(A1-A0)*(i+1)/8,1),F=plain(a[0],a[1]);glass(B,F,0,F.L,39.44,41.05,0,0,11+i*17,WHITE,{});set(MAT.PLAIN,WHITE);B.box(F,-.04,.05,39.44,41.05,-.03,.06,'flr');for(const h of[40.1,41])B.box(F,0,F.L,h-.03,h+.03,-.02,.04,'ft')}
  set(MAT.STUCCO,[232,226,212]);ctr([[2.2,41.0],[2.68,41.02],[2.76,41.1],[2.76,41.6]],n1);
  set(MAT.STUCCO,ROSE.map(v=>v*.98));ctr(low?[[2.76,41.6],[3.1,41.9],[3.1,42.3],[2.76,42.4],[2.76,42.62],[2.42,42.7],[2.42,42.9],[0,43.1]]:[[2.76,41.6],[2.9,41.66],[3.02,41.74],[3.1,41.88],[3.1,42.26],[2.8,42.34],[2.76,42.4],[2.76,42.62],[2.46,42.68],[2.42,42.72],[2.42,42.92],[1.2,43.04],[0,43.08]],n1)}
// poles and gilded divers
export const DIVERS=[{k:'helios_d1',x:-750.3,y:20.7,h:45.25,hd:0},{k:'helios_d2',x:-749.95,y:20.0,h:46.05,hd:0},{k:'helios_d3',x:-751.6,y:20.15,h:45.8,hd:0}];
export function poles(){B.sel(C[0],C[1],'hero');set(MAT.PLAIN,[46,44,42]);const n=low?5:8,k=low?4:9;
  for(const K of[[[-750.62,19.35,42.9],[-750.58,19.45,44.2],[-750.5,19.8,45.25],[-750.4,20.25,45.55],[-750.33,20.62,45.32]],[[-750.72,19.2,42.9],[-750.62,19.22,44.1],[-750.35,19.42,45.2],[-750.1,19.72,45.75],[-749.9,20.0,46.08]],[[-750.98,19.4,42.9],[-751.02,19.42,44.1],[-751.2,19.65,45.0],[-751.42,19.92,45.5],[-751.6,20.15,45.82]]])tube(spline(K,k),t=>.075-.03*t,n);
  B.lathe(-750.77,19.3,[[.5,43.0],[.5,43.1],[.3,43.16],[0,43.18]],10)}
// ---- basin, water and gates at the foot of it
// flowers and trailing leaves along a trough: small crossed cards, always the same
function flowers(F,a,b,h,d){const n=low?10:Math.round((b-a)*52);for(let i=0;i<n;i++){const r=k=>((i*(.618+k*.137)+k*.31)%1),s=a+(b-a)*r(0),z=r(2),y=h+.02+.26*r(1)*(z>.5?1:.6)-(z<.3?.34*r(3):0),o=d+(z<.3?.2:.16*(r(4)-.5)*2),q=.05+.05*r(5),c=z<.66?[[62,92,40],[84,112,52],[48,76,34]][i%3]:[[196,44,88],[214,70,60],[226,120,150]][i%3],t=r(6)*3;set(MAT.PLAIN,c);for(const g of[t,t+1.6]){const x=cos(g)*q,w=sin(g)*q;B.q(F,[s,y-q,o],[s+x,y-q*.1,o+w],[s,y+q,o+.02],[s-x,y+q*.2,o-w],[0,.5,1]);B.q(F,[s,y-q,o],[s-x,y+q*.2,o-w],[s,y+q,o+.02],[s+x,y-q*.1,o+w],[0,.5,-1])}}}
export function fountain(){const g=19.35,K=[[3.35,5.9],[3.28,5.35],[1.9,4.3],[.33,3.45],[-1.2,2.72],[-2.5,2.32],[-3.55,2.62],[-4.02,3.45],[-3.75,4.5],[-3.35,5.5]].map(([a,b])=>[...Q(a,b),0]),RM=spline(K,low?2:4).map(p=>[p[0],p[1]]);B.sel(...Q(0,3),'hero');set(MAT.YORK,[145,137,126]);bake(()=>B.poly([[-4.75,3.95],[-3,1.3],[-.47,.9],[1.26,1.2],[2.45,2.0],[4.83,3.95],[3.3,5.1],[2.9,5.7],[1.2,4],[-3,3.4],[-3.3,5.1]].map(([a,b])=>Q(a,b)),[],(x,y)=>ctx.GH(x,y)+.014,1,ctx.triF));
  {const F=path(RM,RIM+.3,g),w=.56;bake(()=>{set(MAT.GRANITE,[44,45,47]);B.mould(F,0,F.L,[[w-.06,g-.3],[w-.06,RIM-.13],[w,RIM-.11],[w+.02,RIM-.03],[w-.03,RIM],[.02,RIM-.015],[0,RIM-.06],[0,WATER-.1]],{m0:EP,m1:EP})})}
  set(MAT.PLAIN,[44,54,56],12);B.poly([...RM,Q(-2.2,6.9),Q(0,7.5),Q(2.2,6.9)],[],WATER,1,ctx.triF);B.flag=0;
  // jets: thick boiling columns of white water before the horses
  set(MAT.PLAIN,[226,232,234]);B.emis=0;const J=[[-1.3,3.5,1.3,.19],[-1.75,3.6,1.15,.17],[-.85,3.55,1.2,.17],[-.35,3.8,.7,.14],[-2.3,3.7,.9,.15],[-1.5,3.15,.85,.14],[1.6,5.1,.45,.16]];
  for(const[i,[a,b,h,r]]of J.entries()){const q=Q(a,b),k=low?8:22,m=low?5:9,n=low?2:4; // a few thin ragged strands that lean apart; the drops about them are in instances.js
    for(let c=0;c<n;c++){const pr=[],t0=c*2.4+i,H=h*(c?.52+.36*((c*.618+i*.37)%1):1),rr=r*(c?.30:.36),x=q[0]+(c?cos(t0)*r*.55:0),y=q[1]+(c?sin(t0)*r*.55:0);for(let j=0;j<=k;j++){const t=j/k;pr.push([rr*(1.15-.85*t)*(1+.30*sin(j*1.9+i*1.7+c)+.22*sin(j*4.3+c*2.1))*(j===k?.05:1)+.004,WATER+H*t])}B.lathe(x,y,pr,m,{a0:i+c,a1:i+c+2*PI,ao:.97})}
    (ctx.inst.spray??=[]).push([q[0],q[1],WATER,h,r])}
  if(!low){set(MAT.PLAIN,[206,214,216]);for(let i=0;i<9;i++){const[a,b,,r]=J[i%7],q=Q(a+.1*cos(i*2),b+.1*sin(i*3));B.lathe(q[0],q[1],[[r*2.4,WATER+.012],[r*1.5,WATER+.03],[0,WATER+.05]],9)}}
  ctx.colliders.push([...Q(-.6,5),3.1]);
  // gates: posts with gilt balls, side leaves standing, the two middle leaves folded back outside them
  const T=ctx.txt('CRITERION','serif');
  for(const e of[1,-1]){const p0=Q(e*4.57,3.7),p1=Q(e*3.23,1.08);for(const p of[p0,p1]){set(MAT.PLAIN,[22,23,24]);const y=ctx.GH(p[0],p[1]);B.lathe(p[0],p[1],[[.085,y-.1],[.085,y+2.72],[.12,y+2.74],[.12,y+2.79],[.05,y+2.81]],low?6:10);set(MAT.PLAIN,GILT,12);B.lathe(p[0],p[1],[[.05,y+2.8],[.13,y+2.87],[.155,y+2.95],[.13,y+3.03],[.06,y+3.08],[0,y+3.1]],low?6:10);B.flag=0}
    const fold=[p1[0]+(p0[0]-p1[0])*.97+(e>0?1:1)*.22*sin((OUT+e*69)*RAD),p1[1]+(p0[1]-p1[1])*.97+.22*cos((OUT+e*69)*RAD)],q1=[p1[0]+.12*sin((OUT+e*69)*RAD),p1[1]+.12*cos((OUT+e*69)*RAD)];
    for(const[a,b,t]of[[p0,p1,null],[fold,q1,T]]){const[u,v]=e>0?[a,b]:[b,a];leaf(plain(u,v),t)}ctx.colliders.push(['w',...p0,...p1])}}
function leaf(F,T){const y=ctx.GH(...F.at(F.L/2,0).slice(0,2))+.09,a=.1,z=F.L-.1,top=s=>{const t=(s-a)/(z-a);return y+2.64+.34*(.5-.5*cos(2*PI*t))},bl=[20,21,22];
  // solid plate cut by slots: drawn as its bars, rails and plain middle
  for(const e of[1,-1]){set(MAT.PLAIN,bl);const qd=(s0,s1,h0,h1,d=e*.02)=>B.q(F,[s0,h0,d],[s1,h0,d],[s1,h1,d],[s0,h1,d],[0,0,e]),m0=a+(z-a)*.34,m1=a+(z-a)*.66,n=low?10:22;
    for(const[h0,h1]of[[y,y+.09],[y+.72,y+.9],[y+1.76,y+1.96]])qd(a,z,h0,h1);qd(m0,m1,y+1.96,y+2.5);qd(a,a+.06,y,y+2.6);qd(z-.06,z,y,y+2.6);
    for(let i=0;i<n;i++){const s0=a+(z-a)*i/n,s1=a+(z-a)*(i+1)/n,q=(s0+s1)/2,w=(s1-s0)*.27;for(const[h0,h1]of[[y+.09,y+.72],[y+.9,y+1.76]])qd(q-w,q+w,h0,h1);if(q<m0||q>m1)qd(q-w,q+w,y+1.96,y+2.5);B.q(F,[s0,y+2.48,e*.02],[s1,y+2.48,e*.02],[s1,top(s1)-.05,e*.02],[s0,top(s0)-.05,e*.02],[0,0,e]);set(MAT.PLAIN,[196,150,66],12);B.q(F,[s0,top(s0)-.1,e*.035],[s1,top(s1)-.1,e*.035],[s1,top(s1),e*.035],[s0,top(s0),e*.035],[0,0,e]);if(e>0)B.q(F,[s0,top(s0),-.035],[s1,top(s1),-.035],[s1,top(s1),.035],[s0,top(s0),.035],[0,1,0],'t');set(MAT.PLAIN,bl)}}
  if(T)sign(B,F,F.L/2-.42,F.L/2+.42,y+2.02,y+2.2,.03,T,[120,118,112])}
// ---- above the attic: stepped blocks, the hollow parapet, the drum and the ribbed dome with its gilt finial
export function crown(){const g=42.9,uP=[-.9303,-.3668],nP=[-.3668,.9303],uH=[.5665,-.8241],nH=[.8241,.5665],off=(o,u,n,s,d)=>[o[0]+u[0]*s+n[0]*d,o[1]+u[1]*s+n[1]*d];B.sel(...Q(0,7),'hero');
  const wallP=(s,d)=>off(P,uP,nP,s,d),wallH=(s,d)=>off(H,uH,nH,s,d);
  // blocks by the dormers, rising in steps from the coping
  for(const[w,e]of[[wallP,1],[wallH,-1]])for(const[s0,s1,h,d]of[[.45,1.3,43.85,-.55],[1.1,1.9,44.35,-.7],[1.75,2.85,46.25,-.85]]){const a=w(s0,0),b=w(s1,0),F=e>0?plain(a,b):plain(b,a);bake(()=>{sm(.96);B.box(F,0,F.L,g,h,d-1.5,d,'flr');B.box(F,0,F.L,h-.16,h,d-1.5,d+.05,'flrtb')})}
  const a=wallH(2.0,-1.1),b=wallP(2.0,-1.1),m=Q(0,7.5),n=low?6:12,pts=Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t,k=[2*m[0]-(a[0]+b[0])/2,2*m[1]-(a[1]+b[1])/2];return[a[0]*u*u+2*k[0]*u*t+b[0]*t*t,a[1]*u*u+2*k[1]*u*t+b[1]*t*t]}),F=path(pts,48,g);
  bake(()=>{st(.9);B.panel(F,0,F.L,g,46.1);sm(.97);B.mould(F,0,F.L,[[0,45.85],[.07,45.9],[.07,46.05],[.13,46.1],[.13,46.25],[-.7,46.3],[-.7,46.75],[-1.3,46.8],[-1.3,47.2],[-2.2,47.25]],{m0:EP,m1:EP})});
  // flat behind the parapet up to the drum
  set(MAT.LEAD,LEADC);B.poly([...pts,wallP(9,-1.2),[DOME[0]-4,DOME[1]+2],[DOME[0]+4,DOME[1]],wallH(9,-1.2)],[],45.6,1,ctx.triF);
  const D=(p,n,o)=>B.lathe(DOME[0],DOME[1],p,n,o),N=low?18:36;B.sel(...DOME,'hero');bake(()=>{set(MAT.STUCCO,ROSE.map(v=>v*.97));D(low?[[8.3,45.4],[8.3,46.6],[7.5,46.7],[7.5,47.4],[6.95,47.5],[6.95,50.0],[6.6,50.3],[6.6,50.9],[6.3,51.2]]:[[8.5,45.4],[8.5,46.3],[8.35,46.42],[8.0,46.45],[8.0,46.95],[7.9,47.02],[7.5,47.05],[7.5,47.5],[7.4,47.58],[6.95,47.6],[6.95,49.35],[7.1,49.45],[7.1,49.7],[7.0,49.78],[6.8,49.8],[6.8,50.2],[6.9,50.3],[6.9,50.55],[6.6,50.66],[6.6,51.0],[6.45,51.12],[6.3,51.15]],N)});
  const R=6.26,Z=51.2,tp=t=>[cos(t)*R,Z+sin(t)*6.24],T1=Math.acos(1.3/R),k=low?6:12;set(MAT.PLAIN,[158,164,156]);D(Array.from({length:k+1},(_,i)=>tp(T1*i/k)),N);
  set(MAT.PLAIN,[64,68,66]);for(let i=0;i<36;i+=low?2:1){const t=i*PI/18,c0=cos(t),s0=sin(t),w=low?.055:.04;for(let j=0;j<k;j++){const A=tp(T1*j/k),E=tp(T1*(j+1)/k),V=([r,h],e)=>{const rr=r+.035;return B.v(DOME[0]+c0*rr-s0*w*e,DOME[1]+s0*rr+c0*w*e,h+.02,c0*cos(T1*j/k),s0*cos(T1*j/k),sin(T1*j/k),0,h,1/2048,1/2048,1)};const p=V(A,-1),q=V(A,1),r=V(E,1),u=V(E,-1);B.tri(p,q,r);B.tri(p,r,u)}}
  if(!low)for(let j=1;j<7;j++){const t=T1*j/7,[r,h]=tp(t);D([[r+.012,h-.02],[r+.022-.005*j,h+.025]],36)}
  D([[6.42,51.12],[6.42,51.26],[6.2,51.28]],N);
  set(MAT.PLAIN,GILT,12);D([[1.28,57.2],[1.48,57.28],[1.5,57.42],[1.3,57.72],[.9,57.98],[.5,58.1],[.36,58.16],[.34,58.4],[.44,58.46],[.5,58.52],[.66,58.72],[.72,59.0],[.66,59.28],[.44,59.5],[.2,59.6],[0,59.62]],low?12:24);B.flag=0}
