// The Korean War Memorial, Victoria Embankment Gardens (2014): a wedge-backed obelisk of Portland stone on Welsh slate, with Philip Jackson's bronze soldier.
// Every size was solved together with the cameras of seven photographs. Local axes: x to the right as you face it, y into the stone, h up from the paving.
import{MAT}from'./builder.js?v=d40747f8';import{Kit,rect}from'./lm_hydecorner_kit.js?v=d40747f8';import{Face,curve,jag,HILLS,PEAKS,COAST,ISLES,JEJU,LANDS}from'./lm_korea_relief.js?v=d40747f8';import{near,SPOTS}from'./lm_korea_near.js?v=d40747f8';
const O=[-93.40,-674.20],X=[.1564,.9877],Z0=4.76,HD=99,BRONZE=[[.066,.078,.068,.42],[.135,.185,.155,.6],0,190],BLUE=[[.056,.074,.084,.42],[.115,.160,.170,.6],0,170];
const STONE=[222,213,193],SLATE=[62,58,66],GR=[176,174,166],YORK=[165,149,122],DARK=[120,112,96],FLAG=[110,105,107];
const loc=(x,y)=>{const a=x-O[0],b=y-O[1];return[a*X[0]+b*X[1],a*X[1]-b*X[0]]};   // east and north to local x and forward
const site=(x,y,e=0)=>{const[u,f]=loc(x,y);return Math.abs(u)<3.6+e&&f>-4.3-e&&f<8.9+e||Object.values(SPOTS).some(s=>Math.hypot(x-s[0],y-s[1])<s[2]+e)};
export function plan(ctx){const{D}=ctx,I=ctx.inst||{};
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!site(t[0],t[1],.9));D.th=D.th?.length===k.length?D.th.filter((_,i)=>k[i]):D.th;D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const q of['person','lamp','bench','bin','bollard','pigeon'])if(Array.isArray(I[q]))I[q]=I[q].filter(p=>!site(p[0],p[1],.2));for(const q of['bench','lamp'])if(D.pt?.[q])D.pt[q]=D.pt[q].filter(p=>!site(p[0],p[1],.2))}
export function build(ctx){const{B}=ctx,low=B.low,K=new Kit(ctx,O,X,Z0),P=MAT.PLAIN;B.flag=0;B.ao=1;B.emis=0;B.sel(...O,'hero');
  paving(K,low);
  // slate base, its top weathered up to the stone
  B.bake=true;K.mat(P,SLATE);const A=rect(-.941,.941,-.076,1.90),A1=rect(-.922,.922,-.057,1.87),A2=rect(-.818,.818,0,1.736);K.loft(A,-.1,A1,.675,{top:0,ao:.72});K.loft(A1,.675,A2,.731,{top:0,ao:1});
  for(const s of[-1,1]){const a=s<0?[-.699,-.540]:[.540,.699];K.loft(rect(a[0],a[1],-1.139,-.05),-.1,rect(a[0],a[1],-.873,-.05),.414,{ao:.75})}
  // the obelisk
  K.mat(P,STONE);const h0=.731,ht=5.8,hs=4.179,W=.818,Wt=.593,Ws=.669,y1=.319,yb=1.736,ys=1.58,yr=.364;
  K.face([[-W,0,h0],[W,0,h0],[Wt,y1,ht],[-Wt,y1,ht]],[.86,.86,1,1]);K.face([[-Wt,y1,ht],[Wt,y1,ht],[Wt,yr,ht],[-Wt,yr,ht]]);K.face([[Ws,ys,hs],[-Ws,ys,hs],[-Wt,yr,ht],[Wt,yr,ht]]);
  for(const s of[-1,1]){const S=[[W*s,0,h0],[W*s,yb,h0],[Ws*s,ys,hs],[Wt*s,yr,ht],[Wt*s,y1,ht]];K.face(s>0?S:S.reverse(),s>0?[.86,.86,1,1,1]:[1,1,1,.86,.86])}
  const Lb=Math.hypot(hs-h0,yb-ys),F=new Face(K,[0,0,h0],[1,0,0],[0,y1,ht-h0]),Bk=new Face(K,[0,yb,h0],[-1,0,0],[0,ys-yb,hs-h0]),wb=v=>W-(W-Ws)*v/Lb,wf=v=>W-(W-Wt)*v/5.079;
  // back face round its sunk panel
  {const q=.387,a=2.65,b=3.175,Q=(P,ao=1)=>K.face(P.map(p=>Bk.at(...p)),ao,Bk.n);Q([[-wb(0),0],[wb(0),0],[wb(a),a],[-wb(a),a]],[.86,.86,1,1]);Q([[-wb(b),b],[wb(b),b],[wb(Lb),Lb],[-wb(Lb),Lb]]);Q([[-wb(a),a],[-q,a],[-q,b],[-wb(b),b]]);Q([[q,a],[wb(a),a],[wb(b),b],[q,b]]);
    const e=-.022,w=(p,r,ao)=>K.face([Bk.at(...p,e),Bk.at(...r,e),Bk.at(...r),Bk.at(...p)],ao);w([q,a],[-q,a],1);w([-q,b],[q,b],.55);w([-q,a],[-q,b],.7);w([q,b],[q,a],.7);B.c=STONE.map(v=>v*.86);Bk.quad(-q,q,a,b,e,.9);B.c=STONE}
  B.bake=false;joints(K,F,Bk,wf,wb,{W,Wt,h0,ht,y1,yr,hs,ys,yb,Ws});
  // the front: title and dates set letter by letter where they were measured, and the landscape
  for(const[t,X,v,c]of[['THE',[-.204,-.006,.190],4.38,.205],['KOREAN',[-.504,-.304,-.0875,.116,.288,.485],4.035,.205],['WAR',[-.200,.027,.233],3.68,.205],['1950-1953',[-.483,-.390,-.275,-.150,-.0125,.1125,.204,.320,.446],3.052,.150]])X.forEach((x,i)=>F.cut(t[i],x+.006,v,c,null));
  B.sel(...O,'hi');
  K.mat(P,STONE);HILLS.forEach(([h,a,b,...q],i)=>{if(low&&h<9)return;const Q=curve(q,low?2:5,low?0:.008,i+1).filter(p=>Math.abs(p[0])<wf(p[1])-.004);F.line(Q,h*.0012,a*.001,b*.001)});
  // the rocky tops: each face of a peak leans its own way
  PEAKS.forEach((p,i)=>{const c=p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]),n=p.length,h=i=>p[i][1]===Math.max(...p.map(q=>q[1]))?.026:.006+.010*((i*7+p.length*3)%5)/5;for(let j=0;j<n;j++){const k=(j+1)%n,T=[F.at(...c,.010),F.at(...p[k],h(k)),F.at(...p[j],h(j))];let A=(p[j][0]-c[0])*(p[k][1]-c[1])-(p[k][0]-c[0])*(p[j][1]-c[1]);K.face(A<0?T:[T[0],T[2],T[1]],[1,1,1]);const e=A<0?[p[j],p[k],h(j),h(k)]:[p[k],p[j],h(k),h(j)];K.face([F.at(...e[1],.001),F.at(...e[0],.001),F.at(...e[0],e[2]),F.at(...e[1],e[3])],[.6,.6,1,1])}});
  {const L=[],n=low?6:16;for(const s of[1,-1])for(let i=0;i<=n;i++){const t=s>0?i/n:1-i/n,w=.042*Math.sin(Math.PI*Math.pow(t,.72))*(1+.28*Math.sin(t*41+s)*(low?0:1));L.push([-.185+s*w,.115+t*.47])}F.raise(L.slice(0,-1),.012,.010);if(!low)for(let i=0;i<11;i++)F.line([[-.187+.012*(i%3-1),.16+i*.033],[-.186,.185+i*.033],[-.176-.012*(i%2),.215+i*.033]],.006,.004,.012,.012)}
  flag(K,Bk,low);korea(K,Bk,low);sides(K,low,{W,Wt,h0,ht});
  // the bronze: soldier on his ledge of rock
  for(const[k,look]of[['koreaman',BRONZE],['koreaplinth',BLUE]])ctx.statues.push({k,fig:1,x:O[0],y:O[1],h:Z0,hd:HD,s:1,look});
  letters(K);
  K.wall(rect(-.95,.95,-.08,1.9),4);K.wall(rect(-.72,.72,-1.53,-.05),3);for(const s of[-1,1])K.wall(rect(s*3.3-.2,s*3.3+.2,-8.4,-2.35),.3);near(ctx);B.sel(...O,'base')}
function letters(K){const a=Math.atan2(1.521-1.12,.581),F=new Face(K,[0,-1.521,0],[1,0,0],[0,1.521-1.12,.581]),c=[126,150,146];
  F.text('대한민국의 자유와 민주주의 수호를 위한',0,.530,.028,c,.71,'sans',.007);F.text('영국군 장병들의 희생에 감사드립니다',0,.470,.028,c,.67,'sans',.007);
  [['With gratitude for the sacrifices made',.400,.60],['by the British Armed Forces',.355,.44],['in defence of freedom and democracy',.310,.58],['in the Republic of Korea',.265,.38]].forEach(([t,v,w])=>F.text(t,0,v,.026,c,w,'hum',.007))}
function joints(K,F,Bk,wf,wb,g){const J=(E,v,w)=>E.joint([-w(v),v],[w(v),v]);for(const v of[4.66,4.215,3.335,2.355])J(F,v,wf);F.joint([-.385,4.215],[-.385,4.66],.008);for(const v of[1.34,2.368,3.33])J(Bk,v,wb);
  // the slope behind
  const S=new Face(K,[0,g.ys,g.hs],[-1,0,0],[0,g.yr-g.ys,g.ht-g.hs]);for(const v of[.55,1.08,1.6])S.joint([-g.Ws+v*.037,v],[g.Ws-v*.037,v]);
  // slate: three stones to each face
  const c=[104,100,106];for(const[E,w]of[[new Face(K,[0,-.076,0],[1,0,0],[0,.019,.675]),1],[new Face(K,[0,1.9,0],[-1,0,0],[0,-.03,.675]),1]])for(const u of[-.70,-.03,.70])E.joint([u,0],[u,.672],.008,c);for(const s of[-1,1]){const E=new Face(K,[.941*s,.912,0],[0,s,0],[-.019*s,0,.675]);for(const u of[-.33,.36])E.joint([u,0],[u,.672],.008,c)}}
const wrap=(t,n)=>{const o=[''];for(const w of t.split(' '))(o[o.length-1]+' '+w).trim().length>n&&o[o.length-1]?o.push(w):o[o.length-1]=(o[o.length-1]+' '+w).trim();return o};
function sides(K,low,g){const mk=s=>new Face(K,[g.W*s,0,g.h0],[0,s,0],[(g.Wt-g.W)*s,0,g.ht-g.h0]),N=mk(1),S=mk(-1),u0=v=>v*.0629,u1=v=>v<3.455?1.736-v*.0452:1.58-(v-3.455)*.750;
  for(const[E,s]of[[N,1],[S,-1]]){for(const v of[1.33,2.36,3.35,4.22,4.66])E.joint([s*u0(v),v],[s*u1(v),v]);if(!low)for(const[u,a,b]of[[.54,3.35,4.22],[.36,1.33,0],[1.44,0,1.33],[.55,1.33,2.36],[1.47,2.36,3.35]])E.joint([s*u,a],[s*u,b],.008)}
  const col=[128,119,102];
  {const c=.885;unitedNations(K,N,c,2.88,low);N.cut('UNITED',c+.01,1.64,.092,.43,'hum',col);N.cut('NATIONS',c+.01,1.495,.092,.51,'hum',col);
    let v=1.205;for(const l of['THE KOREAN WAR WAS THE FIRST','UN ACTION AGAINST AGGRESSION','','THE UN FORCES THAT FOUGHT','THE NORTH KOREAN INVASION','WERE DRAWN FROM 21 COUNTRIES','','ALTHOUGH EXHAUSTED AND','IMPOVERISHED AFTER','THE SECOND WORLD WAR','BRITAIN RESPONDED IMMEDIATELY','BY PROVIDING STRONG NAVAL','ARMY AND AIR FORCES','AND BECAME THE','SECOND LARGEST CONTRIBUTOR','AFTER THE UNITED STATES','','A DISTANT OBLIGATION','HONOURABLY DISCHARGED']){if(l)N.text(l,c+.01,v,.033,col,l.length*.0264,'hum');v-=l?.0545:.052}}
  {const c=-.885;union(K,S,c,2.88,low);S.cut('BRITISH',c,1.64,.092,.47,'hum',col);S.cut('FORCES',c,1.495,.092,.44,'hum',col);
    let v=1.235;for(const p of['IN THIS FIERCE AND BRUTAL CONFLICT THOSE WHO FOUGHT INCLUDED MANY SECOND WORLD WAR VETERANS REINFORCED BY RESERVISTS AND YOUNG NATIONAL SERVICEMEN','THE LAND BATTLE WAS FOUGHT AGAINST NUMERICALLY SUPERIOR COMMUNIST FORCES THE TERRAIN WAS MOUNTAINOUS AND THE WEATHER EXTREME','81,084 BRITISH SERVICEMEN SERVED IN THE THEATRE OF OPERATIONS','1,106 WERE KILLED IN ACTION THOUSANDS WERE WOUNDED AND 1,060 SUFFERED AS PRISONERS OF WAR']){for(const l of wrap(p,34)){S.text(l,c,v,.031,col,l.length*.0245,'hum');v-=.0495}v-=.045}}}
// the emblem of the United Nations: the lands seen from the pole, in rings, between branches of olive
function unitedNations(K,F,u,v,low){K.mat(MAT.PLAIN,STONE);const R=.345,pol=(lon,lat)=>{const r=(90-lat)/150*R,t=(lon-90)*Math.PI/180;return[u+Math.cos(t)*r,v+Math.sin(t)*r]},n=low?14:40;
  for(let k=1;k<=5;k++){const r=R*k/5,C=[];for(let i=0;i<=n;i++)C.push([u+Math.cos(i/n*6.28318)*r,v+Math.sin(i/n*6.28318)*r]);if(!low||k===5)for(let i=0;i<4;i++)F.line(C.slice(i*n/4|0,((i+1)*n/4|0)+1),.007,.006,.006)}
  for(let i=0;i<8;i++){const t=i*Math.PI/4,c=Math.cos(t),s=Math.sin(t);F.line([[u+c*R*.2,v+s*R*.2],[u+c*R*.6,v+s*R*.6],[u+c*R,v+s*R]],.007,.005,.005)}
  for(const L of LANDS){const Q=jag(L.map(p=>pol(...p)),low?1:2,.006);let a=0;Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length];a+=p[0]*q[1]-q[0]*p[1]});F.raise(a<0?Q.reverse():Q,.011,.003)}
  const m=low?6:13;for(const s of[-1,1]){for(let i=0;i<m;i++){const t=-Math.PI/2+s*(.20+i/(m-1)*2.15),r=.415,c=[u+Math.cos(t)*r,v+Math.sin(t)*r],d=t+s*Math.PI/2;for(const e of[-1,1]){const w=d+e*.45*s,l=.105,x=Math.cos(w),y=Math.sin(w),q=[c[0]+Math.cos(t)*e*.012,c[1]+Math.sin(t)*e*.012];const Q=[q,[q[0]+x*l*.45+y*.017,q[1]+y*l*.45-x*.017],[q[0]+x*l,q[1]+y*l],[q[0]+x*l*.45-y*.017,q[1]+y*l*.45+x*.017]];F.raise(Q,.011,.005)}}}}
function union(K,F,u,v,low){K.mat(MAT.PLAIN,STONE);const w=.43,h=.26,R=(a,b,c,d,e=.010)=>F.raise([[u+a,v+c],[u+b,v+c],[u+b,v+d],[u+a,v+d]],e,.004);R(-w,w,-h,h,.006);const f=new Face(K,F.at(0,0,.006),F.R,F.U);for(const s of[-1,1])for(const e of[-1,1]){const q=(a,b)=>[u+s*a*w,v+e*b*h],Q=[q(.17,.24),q(.30,.24),q(1,.86),q(1,1),q(.83,1)];let A=0;Q.forEach((p,i)=>{const k=Q[(i+1)%5];A+=p[0]*k[1]-k[0]*p[1]});f.raise(A<0?Q.reverse():Q,.006,.003)}f.raise([[u-w,v-.062],[u+w,v-.062],[u+w,v+.062],[u-w,v+.062]],.007,.004);f.raise([[u-.062,v-h],[u+.062,v-h],[u+.062,v+h],[u-.062,v+h]],.0075,.004)}
function flag(K,F,low){K.mat(MAT.PLAIN,STONE);const e=-.022,v=2.912,r=.129,n=low?16:36,C=Array.from({length:n},(_,i)=>[Math.cos(i/n*6.28318)*r,v+Math.sin(i/n*6.28318)*r]);F.raise(C,.018,.004,1,e);
  {const S=[];for(let i=0;i<=(low?6:12);i++){const t=i/(low?6:12)*Math.PI;S.push([-r/2-Math.cos(t)*r/2*.97,v+Math.sin(t)*r*.40])}for(let i=1;i<=(low?6:12);i++){const t=i/(low?6:12)*Math.PI;S.push([r/2-Math.cos(t)*r/2*.97,v-Math.sin(t)*r*.40])}const a=.42,c=Math.cos(a),s=Math.sin(a),T=S.map(([x,y])=>[x*c-(y-v)*s,v+x*s+(y-v)*c]);K.B.c=DARK;F.line(T,.001,.004,.004,e+.0195);K.B.c=STONE}
  const bar=(x,y,a,l,o)=>{const c=Math.cos(a),s=Math.sin(a),q=(i,j)=>[x+c*i-s*j,y+s*i+c*j],b=(i0,i1)=>F.raise([q(i0,-.0105),q(i1,-.0105),q(i1,.0105),q(i0,.0105)],.018,.002,1,e);o?(b(-l,-.006),b(.006,l)):b(-l,l)};
  [[-.205,3.038,1,[0,0,0]],[.188,3.038,-1,[1,0,1]],[-.205,2.773,-1,[0,1,0]],[.188,2.773,1,[1,1,1]]].forEach(([x,y,s,o])=>{const a=s*.98,N=[-Math.sin(a),Math.cos(a)];o.forEach((b,i)=>bar(x+N[0]*(i-1)*.036,y+N[1]*(i-1)*.036,a,.066,b))})}
function korea(K,F,low){K.mat(MAT.PLAIN,STONE);const Q=low?COAST:jag(COAST,3,.013,3);F.raise(Q,.010,.004);const n=Q.length;for(let i=0;i<n;i+=low?6:9){const s=[];for(let k=0;k<=(low?6:9);k++)s.push(Q[(i+k)%n]);F.line(s.reverse(),.007,.005,.007,.009)}F.raise(JEJU,.012,.006);if(!low)for(const[x,y,r]of ISLES)F.raise(Array.from({length:6},(_,i)=>[x+Math.cos(i*1.047)*r*1.2,y+Math.sin(i*1.047)*r]),.010,.003)}
// paving: slate round the stone, granite beyond, a York forecourt with a slate runner, low side walls
function paving(K,low){const{B}=K,S=MAT.PLAIN,hash=x=>{const f=Math.sin(x*12.9898)*43758.5453;return f-Math.floor(f)},tilt=f=>f<=2.35?0:-(f-2.35)*.0125;B.bake=false;
  const slab=(x0,x1,f0,f1,c,nx,nf,m=S,dh=0,k=.10)=>{K.mat(m,c.map(v=>v*.72));const q=(x,f,h=0)=>[x,-f,tilt(f)+dh+h];K.face([q(x0,f1,-.004),q(x1,f1,-.004),q(x1,f0,-.004),q(x0,f0,-.004)],.9,[0,0,1]);if(low)nx=Math.ceil(nx/3),nf=Math.ceil(nf/3);const g=.005;for(let j=0;j<nf;j++)for(let i=0;i<=nx;i++){const sh=c===YORK&&j%2?.5+.2*(hash(j)-.5):0,U=q=>x0+(x1-x0)*Math.max(0,Math.min(1,(q-sh)/nx)),a=U(i)+g,b=U(i+1)-g;if(b-a<.01)continue;const o=f0+(f1-f0)*j/nf+g,e=f0+(f1-f0)*(j+1)/nf-g,w=1-k/2+k*hash(i*7.1+j*13.7+x0*3+f0*5);B.c=c.map((v,l)=>v*w*(1+(hash(i*3+j*5+x0)-.5)*.03*(l-1)));K.face([q(a,e),q(b,e),q(b,o),q(a,o)],1,[0,0,1])}};
  const edge=(x0,x1,f0,f1,c)=>{K.mat(S,c);K.loft(rect(x0,x1,-f1,-f0),-.35,rect(x0,x1,-f1,-f0),-.006,{top:0,ao:.7})};
  edge(-3,3,-3.85,2.3,GR);K.loft(rect(-3.05,3.05,-8.85,-2.3),-.4,rect(-3.05,3.05,-8.85,-2.3),-.085,{top:0,ao:.7});
  slab(-1.97,1.97,-2.9,-1.9,FLAG,8,2);slab(-1.97,-.941,-1.9,1.15,FLAG,2,6);slab(.941,1.97,-1.9,1.15,FLAG,2,6);slab(-.941,.941,.07,1.15,FLAG,4,2);
  slab(-3,3,-3.85,-2.9,GR,6,1);slab(-3,-1.97,-2.9,1.15,GR,1,5);slab(1.97,3,-2.9,1.15,GR,1,5);slab(-3,-.72,1.15,2.3,GR,3,2);slab(.69,3,1.15,2.3,GR,3,2);slab(-.72,.69,1.15,2.3,YORK,3,2);
  slab(-3.05,-.47,2.35,8.8,YORK,4,11,S,0,.18);slab(.47,3.05,2.35,8.8,YORK,4,11,S,0,.18);slab(-.47,.47,2.35,5,FLAG,2,5);slab(-.47,.47,5,8.8,YORK,2,7,S,0,.18);slab(-3.05,3.05,2.3,2.35,[150,146,138],5,1,S,.004);
  // gravel round three sides
  K.mat(S,[158,146,124]);for(const[a,b,c,d]of[[-3.35,-3,-4.2,2.3],[3,3.35,-4.2,2.3],[-3,3,-4.2,-3.85]])K.flat(rect(a,b,-d,-c),-.012);
  for(const s of[-1,1]){K.mat(S,YORK);K.block(s*3.3-.2,s*3.3+.2,-8.4,-2.35,-.3,.17,{b:.012,ao:.8});if(!low){const E=new Face(K,[s*3.3,0,.17],[1,0,0],[0,1,0]);for(let i=1;i<6;i++)E.joint([-.19,-2.35-i*1.01],[.19,-2.35-i*1.01],.005,[112,104,90])}}
  wreaths(K,low);
  // the bronze plate let into the ground
  K.mat(S,[62,66,56]);K.block(-.487,.487,-2.314,-1.764,-.05,.012,{b:.004});K.mat(S,[88,94,80]);for(const q of[[-.47,.47,-2.297,-2.288],[-.47,.47,-1.79,-1.781],[-.47,-.461,-2.288,-1.79],[.461,.47,-2.288,-1.79]])K.flat(rect(...q),.0145)}
// wreaths of paper poppies, as in every photograph
function wreaths(K,low){const{B}=K;for(const[x,f,r]of[[1.04,1.42,.185],[.95,1.00,.17],[-.91,1.44,.185],[-.95,1.05,.18],[.10,2.88,.155]]){const z=.02-(f>2.35?(f-2.35)*.0125:0),n=low?9:21;K.mat(MAT.PLAIN,[44,56,36]);K.turn([x,-f,z-.02],[0,0,1],[[r+.030,0],[r+.030,.018],[r-.036,.018],[r-.036,0]],low?9:18);for(let i=0;i<n;i++)for(const e of low?[0]:[-1,1]){const t=(i+(e>0?.5:0))/n*6.28318,q=r+e*.030,c=[x+Math.cos(t)*q,-f+Math.sin(t)*q,z+.034+(e>0?-.006:.008)],d=[Math.cos(t)*e*.75+.15*Math.sin(i*9),Math.sin(t)*e*.75+.15*Math.cos(i*5),1];B.c=[150+26*Math.sin(i*4.1),12,18];K.turn(c,d,[[.050,.016],[.012,.0]],low?5:6);B.c=[138,10,16];K.turn(c,[-d[0],-d[1],-d[2]],[[.012,0],[.050,-.016]],low?5:6);if(!low){B.c=[18,18,16];K.turn(c,d,[[.010,.003],[0,.008]],5)}}K.mat(MAT.PLAIN,[238,238,232]);K.face([[x-.05,-f-.03,z+.045],[x+.05,-f-.035,z+.045],[x+.055,-f+.035,z+.045],[x-.045,-f+.04,z+.045]],1,[0,0,1])}}
