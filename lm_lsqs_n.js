// Number One Leicester Square: seven ribbons of steel windows between white bands, turned round the corner to Swiss Court, over dark shopfronts.
import{MAT,Frame,local,walls,sign,PI,cos,sin,hyp,rnd}from'./lm_lsqs_kit.js?v=87c20b03';import{putMark}from'./brands.js?v=87c20b03';
const P=[[-556.7,127.63],[-581.04,113.61],[-574.83,100.83],[-573.41,99.55],[-570.48,98.81],[-568.53,99.45],[-545.69,111.73],[-554.4,127.25],[-555.96,126.34]];
const WH=[222,216,205],DK=[40,42,46],FR=[62,66,70],G=19.4,B0=26.7,TP=53.9,PI0=3.58;
export function numberOneBuild(ctx){const K=local(ctx,[0,0],0,'hero'),{B,low}=K,wh=(k=1)=>K.mt(MAT.STUCCO,WH,k),dk=(k=1)=>K.mt(MAT.PLAIN,DK,k);K.bare=(a,b)=>{const F=new Frame([a,b]);F.R=null;return F};
  // west front, round corner and south front are one wall
  const a=[-575.9,103.03],c=[-566.6,100.49],k=[-573.1,97.6],m=8,arc=[];for(let i=0;i<=m;i++){const t=i/m,x=(1-t)**2,y=2*t*(1-t),z=t*t;arc.push([a[0]*x+k[0]*y+c[0]*z,a[1]*x+k[1]*y+c[1]*z])}
  const pts=[P[1],...arc,P[6]],F=K.lit(new Frame(pts),G,TP,1.5),L=F.L,W1=hyp(P[1][0]-a[0],P[1][1]-a[1]),S0=L-hyp(P[6][0]-c[0],P[6][1]-c[1]);
  // ribbons: [from,to,lights]
  const rb=[[.9,4.6,3],[5.3,W1-.5,4],[W1+.1,(W1+S0)/2-.2,3],[(W1+S0)/2+.2,S0-.1,3]],q=(L-S0-1.2)/4;for(let i=0;i<4;i++)rb.push([S0+.5+i*q,S0+.5+(i+1)*q-.75,4]);
  const rows=[0,1,2,3,4,5,6].map(i=>28.1+PI0*i),on=()=>K.on(F),strip=(f)=>f();on();
  const ops=[];for(const y of rows)for(const[a,z]of rb)ops.push({a,z,y0:y,y1:y+1.62,sp:y+1.62});
  K.bake(true,()=>{wh();K.wall(F,0,L,B0,TP,0,low?[]:ops);B.mould(F,0,L,[[0,TP-.5],[.12,TP-.45],[.12,TP],[-.35,TP+.02]]);B.mould(F,0,L,[[0,B0-.05],[.3,B0],[.3,B0+.28],[0,B0+.34]]);for(const y of rows){B.box(F,0,L,y-.16,y-.04,0,.09,'ftb');if(!low)B.box(F,0,L,y+1.68,y+1.78,0,.07,'ftb')}});
  for(const[i,p]of ops.entries()){const n=rb[i%8][2],D=low?-.02:.22;if(!low){wh();K.rev(F,p,0,D)}const arcd=i%8===2||i%8===3,c=arcd&&!low?n:1;for(let j=0;j<c;j++)K.gl(F,{...p,a:p.a+(p.z-p.a)*j/c,z:p.a+(p.z-p.a)*(j+1)/c},-D+(low&&arcd?.28:0),low?1:4,FR);if(low)continue;K.mt(MAT.PLAIN,FR);for(let j=0;j<=n;j++){const s=Math.max(p.a,Math.min(p.z-.06,p.a+(p.z-p.a)*j/n-.03));B.box(F,s,s+.06,p.y0,p.y1,-D,-D+.09,'flr')}for(const y of[p.y0,p.y0+1.14,p.y1-.05])B.box(F,p.a,p.z,y,y+.05,-D,-D+.09,'ftb')}
  // upright ribs at the western end
  if(!low)for(const s of[.35,4.95,W1-.2]){on();wh(.96);B.box(F,s-.14,s+.14,27.1,TP+.5,0,.34,'flrt')}
  B.emis=0;for(const[c,w,t]of[[(W1+S0)/2-1.7,2.5,'hotel'],[(W1+S0)/2+1.75,3.6,'INDIGO']])sign(B,K.tan(F,c,w,.14),0,w,37.1,38.35,0,ctx.txt(t,'hum'),[52,54,58]);
  // two dark storeys of shops
  const g=s=>{const v=F.at(s,.5);return ctx.raw(v[0],v[1])};dk();K.bake(true,()=>{dk();B.panel(F,0,L,24.05,B0,0);B.panel(F,0,L,G,24.05,-.3);B.box(F,0,L,23.75,24.1,-.3,.9,'ftb')});
  for(let i=0;i<4;i++){const a=S0+.4+i*q,z=a+q-.35;K.gl(F,{a,z,y0:24.3,y1:26.3,sp:26.3},.02,4,DK);if(!low){dk(.8);for(let j=0;j<=4;j++){const s=a+(z-a)*j/4;B.box(F,s-.05,s+.05,24.2,26.4,0,.1,'flr')}B.box(F,a,z,25.1,25.2,0,.08,'f')}}
  // Greggs on the corner, a closed front, souvenirs, sweets, a tobacconist
  const shop=(a,z,name,col,ink,ty=2,mk=-1,tp=23.7)=>{on();const y=g((a+z)/2);K.mt(MAT.PLAIN,col);B.box(F,a,z,22.75,tp,-.3,.1,'flrtb');B.box(F,a,a+.3,y-.1,22.75,-.3,.05,'flr');B.box(F,z-.3,z,y-.1,22.75,-.3,.05,'flr');{const A=a+.3,Z=z-.3,c=a<S0&&z>W1?Math.round((Z-A)/1.5):1;for(let j=0;j<c;j++)K.gl(F,{a:A+(Z-A)*j/c,z:A+(Z-A)*(j+1)/c,y0:y+.05,y1:22.72,sp:22.72},-.22,ty,DK)}if(!low){dk();const n=Math.max(2,Math.round((z-a)/1.6));for(let j=1;j<n;j++){const s=a+(z-a)*j/n;B.box(F,s-.04,s+.04,y,22.75,-.24,-.14,'flr')}}
    B.emis=55;if(mk>=0){B.emis=0;for(const c of[a+2.2,z-2])putMark(B,K.tan(F,c,3.4,.12),ctx,sign,mk,1.7,23.22,3.2,.62,0,col,ink)}else sign(B,F,a+.5,z-.5,22.9,23.55,.12,ctx.txt(name,'heavy'),ink);B.emis=0};
  shop(W1-3.6,S0+2.3,'',[24,86,160],[255,255,255],7,13);K.mt(MAT.PLAIN,[24,86,160]);B.box(F,W1-3.7,W1-3.2,G,26.6,0,.06,'flr');B.box(F,S0+1.9,S0+2.4,G,26.6,0,.06,'flr');
  shop(.5,W1-4,'SWISS COURT GIFTS',[36,38,44],[236,230,214],8);shop(S0+2.7,S0+7.2,'',[74,78,84],[200,200,200],4);shop(S0+7.4,S0+11.4,'WEST END FOOD & DRINK',[22,84,70],[240,244,240],8);shop(S0+11.6,S0+18.6,'COOL BRITANNIA',[226,228,236],[30,60,150],7);shop(S0+18.8,L-.4,'LONDON SOUVENIRS',[30,32,36],[240,214,90],8);
  // back to Lisle Street and the party wall
  const N=K.lit(new Frame([P[0],P[1]]),G,TP,1.6),n=8;K.on(N);{const o=[];for(const y of[22,25,...rows])for(let i=0;i<n;i++)o.push(K.op((i+.5)*N.L/n,2.3,y,y+1.5));K.bake(true,()=>{K.mt(MAT.STUCCO,WH,.9);K.wall(N,0,N.L,G,TP,0,low?[]:o)});for(const p of o){if(!low){wh(.9);K.rev(N,p,0,.16)}K.gl(N,p,low?.02:-.16,3,FR)}}
  for(const[i,j]of[[6,7],[7,8],[8,0]]){const E=K.lit(new Frame([P[i],P[j]]),G,TP,1.8);K.on(E);K.bake(true,()=>{K.mt(MAT.BRICK,[168,150,126]);B.panel(E,0,E.L,G,TP,0)})}
  // roof with its rail and plant rooms
  const R=[...pts,P[7],P[8],P[0]];K.bake(true,()=>{K.mt(MAT.LEAD,[138,138,136]);K.flat(R,TP-.5);K.mt(MAT.STUCCO,WH,.92);K.cube(-561.5,115,8.5,4.2,TP-.5,TP+2.6,.5);K.mt(MAT.PLAIN,[130,132,134]);K.cube(-572,108,2.6,1.8,TP-.5,TP+1.7,.5);K.cube(-554,117,2.2,2.2,TP+2,TP+3.9,.5)});
  for(const[i,j]of[[0,1],[6,7]]){const E=K.bare(P[j],P[i]);K.on(E);K.bake(true,()=>{wh(.9);B.panel(E,0,E.L,TP-.5,TP,.02)})}{const E=new Frame(pts.slice().reverse());E.R=null;K.on(E);wh(.9);B.panel(E,0,E.L,TP-.5,TP,-.02)}
  for(let i=0;i<pts.length-1;i++)ctx.colliders.push(['w',...pts[i],...pts[i+1]]);for(const[i,j]of[[6,7],[7,8],[8,0],[0,1]])ctx.colliders.push(['w',...P[i],...P[j]])}
