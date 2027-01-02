// The Temple Bar memorial (Horace Jones, 1880) in the middle of Fleet Street: a stone pier on a granite plinth, the Queen and the Prince of Wales in niches, the City's dragon on top.
import{MAT}from'./builder.js?v=89e9b3a4';
import{sign}from'./facade.js?v=89e9b3a4';
import{K,P,AN,fr,ngon,mt,at,wall,sweep,lathe,face,lump,mldg}from'./lm_rcj_k.js?v=89e9b3a4';
const PI=Math.PI,cos=Math.cos,sin=Math.sin,CU=85.35,CV=-18.6,PST=[170,159,139],CRV=[150,138,118],BRZ=Object.assign([58,50,40],{mt:.8}),GRN=[118,108,98],GRB=[112,92,80];
export const MC=P(CU,CV);
// four faces of a block with half sizes a (along the street) and b; mitred corners
const four=(a,b,fn)=>{const C=[[CU-a,CV-b],[CU+a,CV-b],[CU+a,CV+b],[CU-a,CV+b]];for(let i=0;i<4;i++)fn(fr(...C[i],...C[(i+1)%4],null,null,1,1),i)};
const ring=(a,b,pf)=>four(a,b,F=>K.B.mould(F,0,F.L,pf)),lid=(a,b,h)=>face([[CU-a,CV-b,h],[CU+a,CV-b,h],[CU+a,CV+b,h],[CU-a,CV+b,h]]);
// half-round niche with a shell head
function niche(F,c,w,y0,sp,D){const B=K.B,n=K.low?6:12,m=K.low?2:5,X=t=>-cos(t)*w,Z=t=>-sin(t)*D;mt(MAT.ASHLAR,PST.map(v=>v*.9));
  for(let i=0;i<n;i++){const a=i*PI/n,b=(i+1)*PI/n,t=(a+b)/2,N=[cos(t),0,sin(t)];B.q(F,[c+X(a),y0,Z(a)],[c+X(b),y0,Z(b)],[c+X(b),sp,Z(b)],[c+X(a),sp,Z(a)],N,'s',[.55,.5,.6,.7]);
    for(let j=0;j<m;j++){const p=j*PI/2/m,q=(j+1)*PI/2/m,fl=1,S=(t,p,k)=>[c+X(t)*cos(p),sp+sin(p)*w,Z(t)*cos(p)*k];B.q(F,S(a,p,fl),S(b,p,fl),S(b,q,fl),S(a,q,fl),[cos(t)*cos(p),-sin(p),sin(t)*cos(p)],'s',[.7,.7,.5,.5])}}
  const z=B.fv(F,c,y0,0,0,1,0,0,0,.7),I=[];for(let i=0;i<=n;i++){const t=i*PI/n;I.push(B.fv(F,c+X(t),y0,Z(t),0,1,0,0,0,.5))}for(let i=0;i<n;i++)B.tri(z,I[i+1],I[i])}
// a sculpted relief set on a wall face
const HD=F=>(Math.atan2(F.nx,F.ny)*180/PI+360)%360,ST=[[.40,.345,.26,1],[.45,.40,.31,.6],1,90];
const relief=(k,F,s,h,d)=>{const q=F.at(s,d);K.ctx.statues.push({k,fig:1,x:q[0],y:q[1],h,hd:HD(F),s:1,look:ST})};
function capital(F,s,h,w,d){const B=K.B;mt(MAT.ASHLAR,PST);B.box(F,s-w*.62,s+w*.62,h+.27,h+.32,0,d+.075,'flrtb');mt(MAT.ASHLAR,CRV);B.mould(F,s-w*.5,s+w*.5,[[d,h],[d+.02,h+.02],[d,h+.04],[d+.01,h+.14],[d+.055,h+.27]]);if(K.low)return;for(let i=-1;i<=1;i++)lump(B,F,s+i*w*.33,h+.10,.05,.065,.05,d+.005);for(const e of[-.5,.5])lump(B,F,s+e*w*.66,h+.18,.045,.055,.055,d+.015);for(const e of[-1,1])lump(B,F,s+e*w*.46,h+.235,.045,.04,.055,d+.03)}
export function memorial(ctx){const B=K.B,low=K.low,g=13.93;at(CU,CV);const bk=B.bake;B.bake=true;
  // granite: kerb, sub-plinth, die with bronze panels, shelf
  mt(MAT.ASHLAR,GRN);ring(1.3,.98,[[0,g-.25],[0,g+.14],[-.03,g+.17]]);lid(1.3,.98,g+.17);ring(1.06,.66,[[.06,g+.15],[.06,14.5],[.02,14.56],[.02,14.95],[.05,15.0],[.05,15.05],[-.05,15.07]]);
  mt(MAT.PLAIN,GRB);ring(1.0,.565,[[.0,15.05],[.05,15.10],[.055,15.15],[.02,15.24],[0,15.36],[0,15.56],[.03,15.68]]);mt(MAT.ASHLAR,PST);ring(1.0,.585,[[.0,15.66],[.02,15.68],[.05,15.72],[.05,15.79],[0,15.81],[-.04,15.83],[-.04,15.98],[-.08,16.06],[-.08,16.18]]);lid(.95,.53,16.18);
  // the pier: short ends with pilasters and a portrait, long sides with niches
  const a=.875,b=.475;four(a,b,(F,i)=>{const L=F.L,c=L/2,end=i%2===1,y0=16.18,y1=18.7;mt(MAT.ASHLAR,PST);const pw=end?.25:.27,px=[pw/2+.01,L-pw/2-.01];
    if(end){B.panel(F,0,L,y0,y1)}else{const p={c,w:.475,y0:16.2,sp:17.93,r:.475,open:1};wall(F,0,L,y0,y1,[p]);niche(F,c,.475,16.2,17.93,.37);mt(MAT.ASHLAR,PST);sweep(F,c,.475,17.93,.475,[[0,-.0],[.01,.03],[.05,.035],[.06,0]],low?6:10);B.q(F,[c-.40,16.02,0],[c+.40,16.02,0],[c+.40,16.13,.36],[c-.40,16.13,.36],[0,-.95,.3],'t',[.5,.5,.6,.6]);B.box(F,c-.44,c+.44,16.13,16.205,-.02,.40,'flrtb')}
    for(const s of px){mt(MAT.ASHLAR,PST);B.box(F,s-pw/2,s+pw/2,y0,18.4,0,.06,'flr');B.box(F,s-pw/2-.02,s+pw/2+.02,y0,16.3,0,.09,'flrt');capital(F,s,18.38,pw,.06);if(!low){B.box(F,s-pw/2+.015,s-pw/2+.035,16.36,18.33,.06,.075,'flr');B.box(F,s+pw/2-.035,s+pw/2-.015,16.36,18.33,.06,.075,'flr')}relief(((i>>1)+(s>c?1:0))%2?'tbtroph1':'tbtroph0',F,s,16.42,.055)}
    if(end)relief('tbport',F,c,16.38,-.004);
    // bronze relief in the die: a procession under the old gateway
    const G=F,sh=end?.15:.115;mt(MAT.PLAIN,BRZ);const q=end?.40:.80;B.box(G,c-q,c+q,15.14,15.60,sh-.02,sh+.012,'flrtb');mldg(G,c-q-.03,c+q+.03,15.11,.04,.035,sh);mldg(G,c-q-.03,c+q+.03,15.59,.04,.035,sh);if(!low){const n=end?7:15;for(let j=0;j<n;j++){const s=c+(j-(n-1)/2)*(q*1.86/n),k=(j*5+i*3)%4;lump(B,G,s,15.27+.02*(k&1),.045,.10,.05,sh+.01);lump(B,G,s+.01,15.40+.02*(k&1),.022,.026,.045,sh+.01);if(k===2)lump(B,G,s+.02,15.24,.08,.05,.06,sh+.01)}}});
  // entablature: architrave, lettered frieze, cornice with dentils
  mt(MAT.ASHLAR,PST);ring(a,b,[[-.01,18.67],[.07,18.68],[.07,18.76],[.09,18.77],[.09,18.83],[.06,18.84],[.06,19.16],[.10,19.19],[.10,19.24],[.2,19.28],[.22,19.38],[.05,19.42],[-.02,19.5]]);lid(a+.05,b+.05,19.42);
  if(!low)four(a,b,F=>{const n=Math.round((F.L+.12)/.075);mt(MAT.ASHLAR,PST);for(let i=0;i<n;i++){const s=-.06+(i+.5)*(F.L+.12)/n;B.box(F,s-.02,s+.02,19.17,19.235,.06,.125,'flrb')}});
  four(a,b,(F,i)=>{if(i!==1)return;const q=ctx.txt?.('FORMERLY','serif');if(q)sign(B,F,F.L/2-.4,F.L/2+.4,18.9,19.1,.066,q,[96,84,66])});
  // blocking course with flutes, laurel roll, pedestal with concave consoles and a wreathed shield
  mt(MAT.ASHLAR,PST);ring(.90,.5,[[0,19.4],[0,19.68],[.02,19.7],[.02,19.79],[0,19.8]]);lid(.9,.5,19.8);if(!low)four(.90,.5,F=>{mt(MAT.ASHLAR,CRV);const n=Math.round(F.L/.06);for(let i=0;i<n;i++){const s=(i+.5)*F.L/n;B.box(F,s-.012,s+.012,19.69,19.785,.02,.034,'flr')}});
  mt(MAT.ASHLAR,CRV);ring(.84,.45,[[0,19.79],[.05,19.81],[.075,19.875],[.05,19.94],[0,19.97]]);lid(.84,.45,19.97);if(!low)four(.84,.45,F=>{const n=Math.round(F.L/.11);for(let i=0;i<n;i++)for(const[h,t]of[[19.845,.45],[19.905,-.45]])lump(B,F,(i+.5)*F.L/n,h,.06,.026,.03,.055,t)});
  mt(MAT.ASHLAR,PST);ring(.70,.38,[[.06,19.96],[.06,20.02],[.02,20.07],[.0,20.14],[.0,20.30],[.03,20.39],[.06,20.41],[.06,20.47],[0,20.49]]);lid(.7,.38,20.49);
  four(.70,.38,F=>{const c=F.L/2;mt(MAT.ASHLAR,CRV);lump(B,F,c,20.22,.08,.1,.05,0);for(const e of[-1,1]){if(!low)for(let j=0;j<4;j++)lump(B,F,c+e*(.1+.035*j),20.14+.035*j,.055,.018,.03,0,e*(1.1-.2*j));mt(MAT.ASHLAR,PST);B.box(F,c+e*(F.L/2-.05)-.05,c+e*(F.L/2-.05)+.05,20.08,20.40,0,.06,'flrb');mt(MAT.ASHLAR,CRV)}});
  mt(MAT.PLAIN,BRZ);ring(.58,.36,[[0,20.47],[0,20.60],[-.03,20.63]]);lid(.58,.36,20.625);
  // granite bollards at the corners
  for(const e of[-1,1])for(const f of[-1,1]){at(CU+e*1.02,CV+f*.68);mt(MAT.PLAIN,GRB);const x=CU+e*1.03,y=CV+f*.70,c0=low?6:16;lathe(x,y,[[.235,g+.14],[.225,g+.36],[.215,g+.37],[.205,g+.55],[.215,g+.56],[.21,g+.60],[.195,g+.61],[.185,g+.76],[.195,g+.77],[.165,g+.82],[.15,g+.86],[.18,g+.9],[.175,g+.96],[.11,g+1.02],[0,g+1.04]],c0);if(!low){mt(MAT.PLAIN,GRB.map(v=>v*.55));for(let k=0;k<12;k++){const t=k*PI/6+.1;for(const[h0,h1,r]of[[.40,.52,.212],[.64,.74,.194]]){const F=fr(x+cos(t-.1)*r+.0,y+sin(t-.1)*r,x+cos(t+.1)*r,y+sin(t+.1)*r);B.panel(F,0,F.L,g+h0,g+h1,.006)}}}}
  B.bake=bk;
  const hd=(du,dv)=>{const c=cos(AN),s=sin(AN);return(Math.atan2(du*c-dv*s,du*s+dv*c)*180/PI+360)%360};
  const BR=[[.040,.040,.034,.42],[.060,.066,.056,.40],0,150],MB=[[.60,.55,.455,1],[.68,.635,.54,.6],1,90];
  ctx.statues.push({k:'tbdragon',fig:1,x:MC[0],y:MC[1],h:20.68,hd:hd(-1,0),s:1,look:BR});
  for(const[k,f]of[['tbqueen',-1],['tbprince',1]]){const q=P(CU,CV+f*(b-.05));ctx.statues.push({k,fig:1,x:q[0],y:q[1],h:16.2,hd:hd(0,f),s:1.06,look:MB})}
  const C=[[-1.3,-.98],[1.3,-.98],[1.3,.98],[-1.3,.98]].map(c=>P(CU+c[0],CV+c[1]));for(let i=0;i<4;i++)ctx.colliders.push(['w',...C[i],...C[(i+1)%4]])}
