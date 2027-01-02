// Theatre Royal, Haymarket (John Nash, 1821): six Corinthian columns with gilded capitals standing out over the pavement, the sheer stucco wall behind with its row of rosette windows.
// The front was measured in one frontal photograph whose camera is solved against the survey outline; rear and roofs follow the survey.
import{MAT,Frame}from'./builder.js?v=aeb3b9e0';
import{sign,cornice}from'./facade.js?v=aeb3b9e0';
import{lump}from'./orders.js?v=aeb3b9e0';
import{sweep,arc}from'./lm_npg_kit.js?v=aeb3b9e0';
import{capital,leaf}from'./lm_haymarket_cap.js?v=aeb3b9e0';
import{arms}from'./lm_haymarket_orn.js?v=aeb3b9e0';
import{S,PI,cos,sin,hyp,mt,bake,at,near,h1,win,lit,wall,bare,poly,xy,rod,walls,flat,round,rim,rake,disc,pierced,reveal,face,sheet}from'./lm_haymarket_kit.js?v=aeb3b9e0';
const G=12.9,CREAM=[216,203,178],TRIM=[222,210,186],WHITE=[236,234,226],GOLD=Object.assign([222,170,58],{mt:.95}),IRON=[22,22,24],SLATE=[104,108,114],LEAD=[150,152,150],WOOD=[36,22,13],GLASS=[236,232,222];
const N0=[-623.8,-132.72],S0=[-614.47,-150.18],BODY=[N0,S0,[-588.97,-136.38],[-579.75,-131.38],[-591.32,-109.14],[-607.51,-117.94],[-605.13,-122.38]];
const C=9.9,SP=2.83,R=.42,DP=4.6,CX=[0,1,2,3,4,5].map(i=>C+(i-2.5)*SP),AC=[-2,-1,0,1,2].map(i=>9.72+i*2.62);
const A0=20.96,A1=21.62,FR=22.1,LIP=22.43,APX=25.04,TIP=7.95,DF=5.1,DL=5.84;                // architrave, frieze, lip, apex; face and lip of the portico front
let sd=3;
// rosette window: ten petals of glass cut through a white wheel
function rosette(F,c,h,r,d=-.16){const B=S.B,n=10;if(S.low){mt(MAT.PLAIN,WHITE);disc(F,c,h,r,d,10,.9);mt(MAT.PLAIN,[36,40,50]);for(let i=0;i<n;i++){const a=(i+.5)*2*PI/n,p=(q,t)=>[c+cos(a+t)*q*r,h+sin(a+t)*q*r,d+.01];B.q(F,p(.2,0),p(.66,-.24),p(.86,0),p(.66,.24),[0,0,1])}return}
  win(F,c-r,c+r,h-r,h+r,d-.12,4,sd+=7,GLASS,0,{arch:0});mt(MAT.PLAIN,WHITE);
  const Q=[[.24,.06],[.45,.16],[.64,.225],[.76,.215],[.83,.14],[.86,0]],K=PI/n;
  for(let i=0;i<n;i++){const a=(i+.5)*2*K,P=(q,t)=>[c+cos(a+t)*q*r,h+sin(a+t)*q*r],z=(p,x)=>[p[0],p[1],x];for(const e of[-1,1]){const A=[];for(let j=0;j<Q.length;j++){const q=Q[j],o=j===0?[P(.1,0),P(.1,e*K)]:null;A.push([P(q[0],e*q[1]),P(j===Q.length-1?1:q[0],e*K)])}
      for(let j=0;j<A.length-1;j++){B.q(F,z(A[j][0],d),z(A[j][1],d),z(A[j+1][1],d),z(A[j+1][0],d),[0,0,1]);const u=A[j][0],v=A[j+1][0],l=hyp(v[0]-u[0],v[1]-u[1]);near(()=>B.q(F,z(u,d),z(v,d),z(v,d-.1),z(u,d-.1),[(v[1]-u[1])/l*e,-(v[0]-u[0])/l*e,0],'s',[.8,.8,.5,.5]))}
      B.q(F,z(P(.86,0),d),z(P(1,0),d),z(P(1,e*K),d),z(P(1,e*K),d),[0,0,1]);B.q(F,z(P(.1,0),d),z(P(.1,e*K),d),z(A[0][1],d),z(A[0][0],d),[0,0,1])}}
  disc(F,c,h,r*.13,d+.05,8,1);near(()=>sweep(B,F,arc(c,h,r*.13,8,PI,-PI),[[.04,d],[.0,d+.05]],{}))}
const ring=(F,c,h,r,x=.06,n=24)=>sweep(S.B,F,arc(c,h,r,S.low?10:n,PI,-PI),S.low?[[.12,0],[.1,x],[0,x*.6],[0,-.16]]:[[.13,0],[.12,x],[.06,x+.02],[.04,x*.5],[0,x*.5],[0,-.16]],{smooth:1});
// flambeau standard: a black iron stem on a tripod with a flame of glass
function torch(x,y,h,H=1.72){const B=S.B,l=S.low;mt(MAT.PLAIN,IRON);B.lathe(x,y,[[.1,h],[.07,h+.1],[.035,h+.3],[.06,h+.42],[.03,h+.5],[.045,h+.8],[.03,h+.9],[.04,h+H-.5],[.17,h+H-.36],[.12,h+H-.33]],l?5:10);if(!l)for(let i=0;i<3;i++){const a=i*2.094+.5;for(const[p,q,u,v]of[[.22,.02,.12,.22],[.12,.22,.04,.3]])rod([x+cos(a)*p,y+sin(a)*p,h+q],[x+cos(a)*u,y+sin(a)*u,h+v],.022)}
  mt(MAT.PLAIN,[176,166,136]);B.emis=14;B.lathe(x,y,[[.12,h+H-.34],[.17,h+H-.22],[.13,h+H-.08],[.05,h+H+.06],[0,h+H+.12]],l?5:10);B.emis=0;S.ctx.glow.push([x,y,h+H-.1,.5])}
const crest=(F,c,h,k,d)=>arms(F,c,h-k*.42,k,d,GOLD);
function front(){const B=S.B,low=S.low,F=wall([N0,S0],12.3,29.25,.55,0,0),L=F.L,K=low?10:18;at(xy(F,L/2));
  const z0=1.42,z1=L-1.42,RO=[...Array(9).keys()].map(i=>9.8+(i-4)*1.4),HR=26.18,rr=.52;
  const oc=(c,sp,r,y)=>[[c-r,y],[c-r,sp],...arc(c,sp,r,low?6:10).slice(1,-1),[c+r,sp],[c+r,y]],rect=(a,b,y0,y1)=>[[a,y0],[a,y1],[b,y1],[b,y0]];
  const wn=AC.map(c=>rect(c-.58,c+.58,18.13,20.32)),dr=AC.map(c=>oc(c,15.94,.64,12.4)),sdr=[z0+.02,z1-.02].map(c=>rect(c-.69,c+.69,12.4,15.8));
  bake(true,()=>{mt(MAT.STUCCO,CREAM);flat(F,[[0,12.3],[L,12.3],[L,27.3],[0,27.3]],[...wn,...dr,...sdr,...RO.map(c=>round(c,HR,rr,K)),...[19.43,23.55].flatMap(h=>[z0,z1].map(c=>round(c,h,.54,K)))]);
    for(const h of[...wn,...dr,...sdr])rim(F,h,0,-.28,.75);
    // head of the wall: dark-edged cornice under a plain blocking course
    mt(MAT.STUCCO,TRIM);B.mould(F,0,L,[[0,27.24],[.06,27.26],[.06,27.5],[.14,27.56],[.17,27.72],[.34,27.8],[.37,27.9],[.47,27.94],[.47,28.1]],{m0:1,m1:1});mt(MAT.LEAD,[126,132,132]);B.mould(F,0,L,[[.47,28.1],[.52,28.12],[.52,28.18],[.02,28.26]],{m0:1,m1:1});
    mt(MAT.STUCCO,CREAM);B.panel(F,0,L,28.2,29.2,0);mt(MAT.STUCCO,TRIM);B.box(F,0,L,29.08,29.22,-.45,.03,'ft');
    // the portico's entablature goes on across the two side bays
    for(const[a,b,m,n]of[[0,CX[0]-.45,0,0],[CX[5]+.45,L,0,0]]){mt(MAT.STUCCO,TRIM);B.mould(F,a,b,[[0,20.68],[.05,20.7],[.05,21.08],[.09,21.1],[.09,21.34],[.14,21.38],[.14,21.44],[.03,21.48],[.03,21.78],[.12,21.84],[.3,21.9],[.4,21.96],[.44,22.06],[.47,22.16],[0,22.24]],{m0:a<.1?1:0,m1:b>L-.1?1:0})}
    // strings below the first-floor windows
    for(const[y,t,x]of[[18.06,.1,.06],[17.42,.09,.05]])B.mould(F,CX[0]-.4,CX[5]+.4,[[0,y-t],[x,y-t*.8],[x,y],[0,y+.03]],{m0:0,m1:0});
    B.mould(F,CX[0]-.4,CX[5]+.4,[[0,15.66],[.05,15.68],[.05,15.9],[.09,15.94],[0,15.98]],{m0:0,m1:0});
    for(const c of AC){sweep(B,F,[[c-.64,15.94],...arc(c,15.94,.64,low?6:12).slice(1,-1),[c+.64,15.94]],[[.3,0],[.28,.05],[.16,.04],[.14,.07],[.02,.07],[0,0]],{smooth:0});B.box(F,c-.14,c+.14,16.55,17.1,0,.14,'flrb');B.box(F,c-.17,c+.17,17.06,17.15,0,.17,'flrtb');
      B.box(F,c-.66,c+.66,18.03,18.13,0,.09,'flrt')}
    // plinth and side doors: architrave, frieze panel and hood on brackets
    mt(MAT.PLAIN,[30,30,31]);let s=0;for(const d of[...sdr,...dr].map(h=>[h[0][0],h[2][0]]).sort((a,b)=>a[0]-b[0]).map(q=>[q[0]-.02,q[1]+.02])){if(d[0]>s)B.box(F,s,d[0],12.3,13.35,0,.06,'flrt');s=Math.max(s,d[1])}B.box(F,s,L,12.3,13.35,0,.06,'flrt');
    for(const c of[z0,z1]){mt(MAT.STUCCO,TRIM);for(const e of[-1,1])B.box(F,c+e*.82-.13,c+e*.82+.13,13.35,15.85,0,.07,'flr');B.box(F,c-.95,c+.95,15.8,16.0,0,.1,'flrb');B.mould(F,c-1.0,c+1.0,[[0,15.98],[.16,16.0],[.2,16.08],[.2,16.13],[0,16.17]],{m0:0,m1:0});B.box(F,c-.9,c+.9,16.15,16.5,0,.05,'flrt');
      for(const e of[-1,1])B.box(F,c+e*.84-.09,c+e*.84+.09,15.45,15.95,0,.16,'flrb')}
    // rosettes of the side bays and the long carved window of the gallery
    mt(MAT.STUCCO,WHITE);for(const h of[19.43,23.55])for(const c of[z0,z1])ring(F,c,h,.54);
    const p0=2.82,p1=16.78,y0=25.62,y1=27.02;mt(MAT.STUCCO,TRIM);B.box(F,p0-.06,p1+.06,y1-.02,y1+.1,0,.12,'flrtb');B.box(F,p0,p1,y0-.05,y0+.03,0,.07,'flrtb');for(const x of[p0,p1-.07])B.box(F,x,x+.07,y0,y1,0,.07,'flr');for(const c of RO)ring(F,c,HR,rr,.07)});
  for(const c of RO)rosette(F,c,HR,rr);for(const h of[19.43,23.55])for(const c of[z0,z1])rosette(F,c,h,.54);
  // acanthus between the wheels, and a palmette at each end
  if(!low)near(()=>{mt(MAT.STUCCO,WHITE);const pet=(c,h,a,l,w)=>{const x=cos(a),y=sin(a),P=(t,u,d)=>[c+x*t*l-y*u*w,h+y*t*l+x*u*w,d];for(const e of[-1,1]){const n=[-y*e*.7,x*e*.7,.7];B.q(F,P(0,0,.05),P(.55,e,.02),P(1,0,.06),P(.5,0,.11),n,'f',[.6,.7,1,1])}};
    for(let i=0;i<8;i++){const c=(RO[i]+RO[i+1])/2;for(const g of[1,-1])for(const[a,l]of[[90,.3],[62,.34],[118,.34],[38,.3],[142,.3]])pet(c,HR+g*.28,g*a*PI/180,l,.05);lump(B,F,c,HR,.07,.24,.08)}
    for(const[c,g]of[[RO[0]-1.28,0],[RO[8]+1.28,180]]){for(let k=-4;k<=4;k++)pet(c+(g?.06:-.06),HR,(g+k*17)*PI/180,.62-.03*Math.abs(k),.062);for(const e of[-1,1])for(const[x,a]of[[.34,70],[.34,110]])pet(c+(g?-x:x)*.9,HR+e*.34,e*a*PI/180,.26,.05)}});
  // windows, fanlights, doors
  bake(false,()=>{for(const c of[...AC,z0,z1]){mt(MAT.PLAIN,[20,16,13]);B.panel(F,c-.7,c+.7,12.3,c>z0&&c<z1?16.5:15.9,-.275);mt(MAT.YORK,[120,114,104]);B.box(F,c-.7,c+.7,12.2,12.73,-.27,-.06,'ft')}for(const c of AC){win(F,c-.58,c+.58,18.13,20.32,-.22,4,sd+=11,WHITE,.3);mt(MAT.PLAIN,[222,218,206]);for(const[x,w]of[[-.55,.06],[-.19,.03],[.19,.03],[.55,.06]])B.box(F,c+x-w/2,c+x+w/2,18.13,20.32,-.22,-.18,low?'f':'flr');for(const[y,w]of[[18.17,.08],[18.68,.03],[19.22,.07],[19.77,.03],[20.28,.08]])B.box(F,c-.58,c+.58,y-w/2,y+w/2,-.22,-.175,low?'f':'ftb');
        win(F,c-.64,c+.64,15.98,16.58,-.2,4,sd+=5,[40,34,28],0,{arch:.6});mt(MAT.PLAIN,WOOD);B.panel(F,c-.64,c+.64,15.62,15.98,-.2);
        win(F,c-.64,c,12.72,15.62,-.24,6,sd+=5,WOOD,0);win(F,c,c+.64,12.72,15.62,-.24,6,sd+=5,WOOD,0);if(!low){mt(MAT.PLAIN,GOLD);for(const e of[-1,1])B.box(F,c+e*.09-.02,c+e*.09+.02,13.9,14.35,-.22,-.15,'flrtb')}}
      for(const c of[z0,z1]){win(F,c-.69,c,12.72,15.8,-.24,6,sd+=5,[30,19,12],0);win(F,c,c+.69,12.72,15.8,-.24,6,sd+=5,[30,19,12],0)}
      // playbills in gilt frames
      for(const c of[...AC.slice(0,-1).map(c=>c+1.31),AC[4]+1.33,AC[0]-1.1])if(c>CX[0]+.2&&c<CX[5]-.2){mt(MAT.PLAIN,[170,128,50]);B.box(F,c-.47,c+.47,14.02,15.56,0,.07,'flrtb');mt(MAT.PLAIN,[[72,30,24],[34,38,52],[120,104,84],[58,24,30],[30,40,44]][Math.round(c*3)%5]);B.panel(F,c-.4,c+.4,14.09,15.49,.075);if(!low){mt(MAT.PLAIN,[206,196,172]);B.panel(F,c-.33,c+.33,15.2,15.4,.08);B.panel(F,c-.3,c+.3,14.16,14.4,.08)}}
      const q=S.ctx.txt?.('STALLS EXIT','serif');for(const c of[z0,z1])sign(B,F,c-.56,c+.56,16.22,16.43,.056,q,[196,182,150])});
  // royal arms over the middle door
  if(!low)near(()=>{crest(F,AC[2],17.85,1.5,.12)});return F}
function portico(F){const B=S.B,low=S.low,a=CX[0]-.47,b=CX[5]+.47,E=lit(new Frame([xy(F,a,0),xy(F,a,DF),xy(F,b,DF),xy(F,b,0)],0,0),A0-.1,APX+.1,.5),L=E.L,f0=DF,f1=DF+b-a;at(xy(F,C,4));
  bake(true,()=>{mt(MAT.STUCCO,TRIM);B.mould(E,0,L,[[0,A0],[0,A0+.24],[.035,A0+.25],[.035,A1-.1],[.1,A1-.06],[.1,A1],[-.0,A1+.02],[-.0,FR],[.06,FR+.01],[.06,FR+.05]],{m0:0,m1:0});mt(MAT.STUCCO,CREAM,.97);B.mould(E,0,L,[[.06,FR+.05],[.12,FR+.05],[.12,FR+.2],[.2,FR+.22],[.66,FR+.24],[.66,LIP-.04]],{m0:0,m1:0});mt(MAT.STUCCO,TRIM);B.mould(E,0,L,[[.66,LIP-.04],[.7,LIP],[-.0,LIP+.05]],{m0:0,m1:0});
    // the underside: beam, ceiling and cross beams from column to wall
    const q=.78,I=[[a+q,DF-q],[b-q,DF-q],[b-q,0],[a+q,0]];mt(MAT.STUCCO,CREAM);const pl=(s0,s1,d0,d1,h)=>B.q(F,[s0,h,d0],[s1,h,d0],[s1,h,d1],[s0,h,d1],[0,-1,0],'t',[.8,.8,.6,.6]);pl(a,b,DF,DF-q,A0);pl(a,a+q,DF-q,0,A0);pl(b-q,b,DF-q,0,A0);pl(a+q,b-q,DF-q,0,A0+.42);
    const V=(p,q,n)=>B.q(F,[p[0],A0,p[1]],[q[0],A0,q[1]],[q[0],A0+.42,q[1]],[p[0],A0+.42,p[1]],n,'f',[.8,.8,.5,.5]);V(I[0],I[1],[0,0,-1]);V(I[1],I[2],[-1,0,0]);V(I[3],I[0],[1,0,0]);
    for(let i=1;i<5;i++)B.box(F,CX[i]-.2,CX[i]+.2,A0+.12,A0+.42,0,DF-q,'blr');
    // pediment: recessed field with its wheel, raking cornice
    const sl=(APX-LIP)/TIP,T=[[C-TIP+.75,LIP+.02],[C+TIP-.75,LIP+.02],[C,APX-.5]],hc=[C,23.62],r=.7;mt(MAT.STUCCO,CREAM);flat(F,T,[round(...hc,r,low?12:24)],DF,(s,h)=>h>23.3?.85:1);mt(MAT.STUCCO,WHITE);{const G=bare([xy(F,0,DF),xy(F,F.L,DF)]);G.R=F.R&&null;ring(G,...hc,r,.07,28);rosette(G,...hc,r)}
    const pr=[[-.62,DF],[-.58,DF+.06],[-.5,DF+.07],[-.5,DF+.13],[-.33,DF+.14],[-.3,DF+.2],[-.28,DL-.08],[-.14,DL-.06],[-.1,DL],[0,DL+.02]];mt(MAT.STUCCO,CREAM,.97);rake(F,[C-TIP,LIP+.08],[C,APX],pr);rake(F,[C+TIP,LIP+.08],[C,APX],pr);
    // dentils
    if(!low)near(()=>{mt(MAT.STUCCO,TRIM);const n=46;for(let i=0;i<n;i++){const s=f0+(f1-f0)*(i+.5)/n;B.box(E,s-.1,s+.1,FR+.04,FR+.19,.05,.34,'flrb')}for(const[u,v]of[[.2,f0-.2],[f1+.2,L-.2]])for(let i=0;i<14;i++){const s=u+(v-u)*(i+.5)/14;B.box(E,s-.1,s+.1,FR+.04,FR+.19,.05,.34,'flrb')}
      for(const e of[-1,1])for(let i=0;i<22;i++){const x=C+e*(.24+i*.325),h=APX-Math.abs(x-C)*sl;B.box(F,x-.1,x+.1,h-.5,h-.34,DF+.02,DF+.36,'flrb')}});
    // roof back to the wall
    mt(MAT.SLATE,SLATE);const P=(s,d,h)=>[...xy(F,s,d),h];for(const e of[-1,1])sheet([P(C+e*TIP,DL+.02,LIP+.1),P(C,DL+.02,APX+.02),P(C,0,APX+.02),P(C+e*TIP,0,LIP+.1)],1)});
  // gilt letters and the two royal ciphers
  bake(false,()=>{const t=S.ctx.txt?.('·THEATRE·ROYAL·HAYMARKET·','serif'),G=bare([xy(F,0,DF),xy(F,F.L,DF)]);sign(B,G,C-5.1,C+5.1,21.44,22.08,.11,t,[196,140,42]);if(!low)near(()=>{for(const c of[C-6.2,C+6.2])crest(G,c,21.84,.46,.02)})});
  // columns on black plinths
  for(const s of CX){const q=xy(F,s,DP),g=S.ctx.GH?.(...q)??G;at(q);bake(true,()=>{mt(MAT.GRANITE,[26,26,27]);B.box(F,s-.57,s+.57,Math.min(g,12.7)-.15,13.24,DP-.57,DP+.57,'flr');B.box(F,s-.57,s+.57,12.5,13.24,DP-.57,DP-.57,'f');B.mould(F,s-.57,s+.57,[[DP+.57,13.24],[DP+.5,13.31]],{m0:-.0,m1:0});B.q(F,[s-.57,13.24,DP+.57],[s+.57,13.24,DP+.57],[s+.57,13.3,DP-.57],[s-.57,13.3,DP-.57],[0,1,0],'t');
      mt(MAT.STUCCO,TRIM);const r=R,h0=13.27,y1=19.9;B.lathe(q[0],q[1],[[r*1.3,h0],[r*1.36,h0+.06],[r*1.3,h0+.13],[r*1.14,h0+.15],[r*1.12,h0+.19],[r*1.2,h0+.22],[r*1.18,h0+.28],[r*1.04,h0+.3],[r,h0+.36],[r*.99,h0+2],[r*.94,h0+4.2],[r*.86,y1]],low?10:24,{ur:r})});
      mt(MAT.PLAIN,GOLD);if(low){const c=q;B.lathe(c[0],c[1],[[.40,19.88],[.36,19.95],[.42,20.25],[.5,20.5],[.44,20.55],[.6,20.82]],8);B.box(F,s-.6,s+.6,20.82,20.96,DP-.6,DP+.6,'flrb');B.box(F,s-.6,s+.6,20.82,20.96,DP-.6,DP-.6,'f')}else capital(B,F,q[0],q[1],.36,19.9,20.96,0);S.ctx.colliders.push([q[0],q[1],.62])}
  // torches on the pediment, lamps hanging from the ceiling, gilt-lettered signboard
  bake(false,()=>{for(const[s,h]of[[C,APX],[C-TIP+.72,LIP+.34],[C+TIP-.72,LIP+.34]])torch(...xy(F,s,DL-.42),h);
    for(const[d,y]of[[DP-.2,19.15],[1.6,19.0]])for(let i=0;i<5;i++){if(d<2&&i%2)continue;const s=(CX[i]+CX[i+1])/2,p=xy(F,s,d);mt(MAT.PLAIN,IRON);rod([...p,y+.1],[...p,A0+.42],.012);if(!low)for(const e of[-1,1]){const u=xy(F,s+e*.3,d);rod([...p,A0-.35],[...u,A0-.05],.013);rod([...u,A0-.05],[...p,A0+.02],.013)}mt(MAT.PLAIN,[255,226,160]);B.emis=low?60:200;B.lathe(...p,[[.03,y+.12],[.07,y+.02],[.06,y-.06],[0,y-.1]],low?4:8);B.emis=0;S.ctx.glow.push([...p,y,.7])}
    const K=bare([xy(F,CX[4]+.9,1.9),xy(F,CX[4]+.9,3.5)]),K2=bare([K.p[1],K.p[0]]),t=S.ctx.txt?.('THEATRE ROYAL HAYMARKET','serif');for(const k of[K,K2]){mt(MAT.PLAIN,[58,52,42]);B.panel(k,0,1.6,19.0,19.7,.05);sign(B,k,.08,1.52,19.25,19.45,.055,t,[214,170,80])}mt(MAT.PLAIN,IRON);rod([...xy(F,CX[4]+.9,2.7),19.7],[...xy(F,CX[4]+.9,2.7),A0],.03)})}
// the house behind: party walls, roofs, and the plain front to Suffolk Street
function body(F){const B=S.B,low=S.low,H=28.3,P=BODY;at([-602,-130]);const E=wall([P[3],P[4]],9.7,24.2,.9,0,0),hs=23.6;
  for(const i of[1,2,4,5,6]){const W=wall([P[i],P[(i+1)%7]],14,29.2,1.2);at(P[i]);const top=i===1||i===6?29.0:H-1;bake(true,()=>{mt(MAT.BRICK,[168,150,124]);B.panel(W,0,W.L,9.7,i===1||i===6?top:hs+.2);mt(MAT.STUCCO,CREAM,.9);B.box(W,0,W.L,(i===1||i===6?top:hs)+.0,(i===1||i===6?top:hs)+.2,-.35,.06,'ftb')})}
  // Suffolk Street
  at(P[3]);const n=7,w=E.L/n,O=[];for(let k=0;k<n;k++){const c=w*(k+.5);for(const[a,b]of[[k===1||k===5?10.45:11.7,14.3],[16.2,18.7],[19.6,21.4]])O.push([c-.55,c+.55,a,b])}
  bake(true,()=>{mt(MAT.STUCCO,CREAM,.97);pierced(E,0,E.L,9.7,22.6,O);for(const o of O)reveal(E,...o,0,-.18);mt(MAT.STUCCO,TRIM);B.box(E,0,E.L/7*1.5-.57,9.7,11.1,0,.05,'ftr');B.box(E,E.L/7*1.5+.57,E.L/7*5.5-.57,9.7,11.1,0,.05,'flrt');B.box(E,E.L/7*5.5+.57,E.L,9.7,11.1,0,.05,'flt');for(const o of O)if(o[2]>11)B.box(E,o[0]-.1,o[1]+.1,o[2]-.1,o[2],0,.1,'flrtb');B.mould(E,0,E.L,[[0,15.4],[.1,15.44],[.14,15.6],[0,15.68]]);B.mould(E,0,E.L,[[0,22.3],[.1,22.36],[.14,22.5],[.4,22.62],[.44,22.8],[0,22.9]]);B.panel(E,0,E.L,22.85,hs,0);B.box(E,0,E.L,hs-.12,hs,-.35,.05,'ft')});
  bake(false,()=>{for(const[i,o]of O.entries()){if(i%3===0&&(i===3||i===15)){win(E,...o,-.16,6,sd+=9,WOOD,0)}else win(E,...o,-.16,0,sd+=9,WHITE,.5)}});
  // roofs: flat lead behind the front wall, then the long slated roof over the house with its gable to the west
  at([-602,-130]);const q=(s,d,h)=>[...xy(F,s,d),h],g0=-4.2,g1=-31.5,a=3.2,b=F.L-3.2,m=(a+b)/2;
  bake(true,()=>{mt(MAT.LEAD,LEAD);poly([P[0],P[1],xy(F,F.L,g0),xy(F,0,g0)],28.4);poly(P,hs-.15);
    mt(MAT.STUCCO,CREAM,.95);face([q(a,g0,hs-.3),q(b,g0,hs-.3),q(b,g0,28.9),q(m,g0,31.5),q(a,g0,28.9)],[F.nx,F.ny,0]);face([q(a,g1,hs-.3),q(b,g1,hs-.3),q(b,g1,28.9),q(m,g1,31.5),q(a,g1,28.9)],[-F.nx,-F.ny,0]);
    for(const[s,e]of[[a,-1],[b,1]]){mt(MAT.BRICK,[168,150,124]);face([q(s,g0,hs-.3),q(s,g1,hs-.3),q(s,g1,28.7),q(s,g0,28.7)],[F.tx*e,F.ty*e,0]);mt(MAT.SLATE,SLATE);sheet([q(s+e*.25,g0+.1,28.72),q(s+e*.25,g1-.1,28.72),q(m,g1-.1,31.6),q(m,g0+.1,31.6)])}
    mt(MAT.LEAD,LEAD);for(let d=-9;d>-30;d-=7){const c=xy(F,m,d),y=31.2;B.lathe(c[0],c[1],[[.45,y],[.45,y+.9],[.65,y+1],[.1,y+1.5],[0,y+1.5]],low?6:12)}});
  // flagstaff in front of the gable
  bake(false,()=>{const c=xy(F,10.05,-3.2);at(c);mt(MAT.PLAIN,[226,222,210]);B.lathe(c[0],c[1],[[.11,28.3],[.1,33],[.06,40.2],[.11,40.25],[.1,40.4],[0,40.45]],low?5:8);mt(MAT.PLAIN,IRON);for(const e of[-1,1])rod([...xy(F,10.05+e*1.6,-3.2),28.9],[...c,31.6],.03)});
  walls(P,1)}
function floor(F){const g=(x,y)=>(S.ctx.GH?.(x,y)??G)+.025,P=[];for(const s of[0,F.L/2,F.L])P.push(xy(F,s,-.3));for(const s of[F.L,F.L/2,0])P.push(xy(F,s,5.3));at(xy(F,F.L/2));bake(true,()=>{mt(MAT.YORK,[150,146,136]);poly(P,g)})}
export const tr=()=>{sd=3;const F=front();floor(F);portico(F);body(F)};
