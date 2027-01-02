// Kensington Gore beside the Albert Hall: Albert Hall Mansions, nos 1-30 (Norman Shaw, 1879-86), measured off street panoramas whose cameras
// were solved together: twelve window groups 5.46 m apart along 66.8 m of front, three gabled pavilions, two double loggias.
// N front: s metres westward from the north-east corner, d metres out from it. Levels are heights above the sea.
import{MAT}from'./builder.js?v=b81dfdda';
import{GK,inP}from'./lm_gore_kit.js?v=b81dfdda';
import{claim,inset}from'./lm_picc_kit.js?v=b81dfdda';
import{lerp,dist}from'./lm_bbc_kit.js?v=b81dfdda';
import{mansions2}from'./lm_kengore_b.js?v=b81dfdda';
const LOOK={brick:[MAT.BRICK,[176,94,62]],red:[MAT.PLAIN,[194,100,64]],stone:[MAT.ASHLAR,[204,194,172]],white:[MAT.PLAIN,[232,230,222]],slate:[MAT.SLATE,[96,94,92]],lead:[MAT.LEAD,[122,130,136]],iron:[MAT.PLAIN,[38,37,38]],pipe:[MAT.PLAIN,[44,40,40]]};
const NE=[-3687.44,-919.08],NW=[-3753.85,-925.99],LN=66.77,T=[(NW[0]-NE[0])/LN,(NW[1]-NE[1])/LN],O=[T[1],-T[0]],W=(s,d=0)=>[NE[0]+T[0]*s+O[0]*d,NE[1]+T[1]*s+O[1]*d];
const SW=[-3751.65,-947.13],{max,min,round,sin,cos}=Math,G0=17.2,P5=5.464,gc=i=>33.385+(i-5.5)*P5; // group centres, 0 at the east end
const PC=[gc(1.5),gc(5.5),gc(9.5)],HW=5.87;
// storeys: sill, crown at the side lights, rise of the middle head
const R={g:[20.42,22.78],f:[24.42,26.24],a:[27.4,31.02],b:[31.85,35.72],c:[36.72,39.98]};
// the survey outline from the west corner round the back to the north-east (anticlockwise seen from above)
const BACK=[NW,[-3751.65,-947.13],[-3750.4,-948.81],[-3748.87,-950.89],[-3745.71,-950.56],[-3745.18,-955.55],[-3733.88,-954.37],[-3734.35,-949.81],[-3732.88,-950.54],[-3730.54,-950.34],[-3729.67,-949.32],[-3728.14,-949.16],[-3727.23,-949.91],[-3724.89,-949.71],[-3723.86,-948.71],[-3723.37,-953.38],[-3711.58,-952.16],[-3712.07,-947.49],[-3710.71,-948.3],[-3708.36,-948.1],[-3707.45,-947.01],[-3705.99,-946.86],[-3704.93,-947.75],[-3702.58,-947.55],[-3701.25,-946.36],[-3700.78,-950.84],[-3689.62,-949.68],[-3690.08,-945.2],[-3688.97,-946.04],[-3686.62,-945.85],[-3685.24,-944.7],NE];
const WELLS=[[[-3734.14,-934.36],[-3727.06,-933.68],[-3726.67,-937.64],[-3733.76,-938.33]],[[-3704.31,-935.02],[-3711.52,-935.71],[-3711.88,-931.94],[-3704.67,-931.25]]];
let B,K,ctx,low;
const u=(n,k)=>K.u(n,k),flat=(P,h,up=1,o)=>B.poly(P,[],h,up,ctx.triF,o);
// three lights: a wide one between two narrow
const tri=(c,r,w=1)=>{const[y0,y1]=R[r]||r;return[[c-1.42,.64],[c,1.2],[c+1.42,.64]].map(([x,q],i)=>({a:x-q/2*w,z:x+q/2*w,y0,y1:y1+(i===1?.1:0),r:i===1?.16:.07,mid:i===1}))};
function lights(F,ops,o={}){const d=o.d||0;for(const p of ops){u('brick');K.sash(F,p,d,.2,0);if(o.hood!==0){u('red');if(low){if(p.mid)K.hood(F,p,.18,.05,0,d)}else K.hood(F,p,.15,.05,p.mid?.5:.42,d)}if(o.sill){u('red');if(!low||p.mid){B.box(F,p.a-.1,p.z+.1,p.y0-.16,p.y0,d-.2,d+.1,low?'ft':'flrtb');if(!low&&o.sill>1)for(let i=0;i<3;i++){const a=p.a+(p.z-p.a)*i/3,b=p.a+(p.z-p.a)*(i+1)/3;B.q(F,[a,p.y0-.16,d+.05],[b,p.y0-.16,d+.05],[(a+b)/2+.05,p.y0-.34,d+.02],[(a+b)/2-.05,p.y0-.34,d+.02],[0,0,1])}}}}}
// slab on brackets, with its iron rail
function balcony(F,a,z,y,x,o={}){const d=o.d||0;u('stone',.96);B.box(F,a,z,y-.16,y,d-.05,d+x,'flrtb');if(!low){B.box(F,a-.03,z+.03,y-.07,y,d+x,d+x+.05,'flrtb');for(const s of o.br||[])B.q(F,[s-.07,y-.16,d+x-.12],[s+.07,y-.16,d+x-.12],[s+.07,y-.5,d+.1],[s-.07,y-.5,d+.1],[0,-.8,.6]),B.box(F,s-.07,s+.07,y-.45,y-.16,d,d+.3,'flrb')}
  rail(F,a+.04,z-.04,y,d+x-.05);if(o.ends)for(const[s,k]of[[a+.04,-1],[z-.04,1]]){const p=F.at(s,d+x-.05),q=F.at(s,d);const G=K.bare([p.slice(0,2),q.slice(0,2)]);rail(G,0,G.L,y,0,1)}}
function rail(F,a,z,y,d,plain){K.grille(F,a,z,y+.02,y+1,d);u('iron');if(low)return;B.box(F,a,z,y+.97,y+1.02,d-.025,d+.025,'ftb');if(plain)return;const n=max(1,round((z-a)/.62));
  for(let i=0;i<n;i++){const c=a+(i+.5)*(z-a)/n;if(i%4===0)B.box(F,c-.3,c-.265,y,y+1.16,d-.02,d+.02,'flr');for(const[h,r]of[[.3,.15],[.62,.15]])for(let k=0;k<6;k++){const t=k*1.0472+.5,v=t+1.0472;B.q(F,[c+cos(t)*r,y+h+sin(t)*r,d+.012],[c+cos(v)*r,y+h+sin(v)*r,d+.012],[c+cos(v)*(r-.03),y+h+sin(v)*(r-.03),d+.012],[c+cos(t)*(r-.03),y+h+sin(t)*(r-.03),d+.012],[0,0,1])}}}
function corbel(F,s,y){const pr=[[.06,y-1.02],[.1,y-.86],[.2,y-.5],[.5,y-.22],[.62,y-.12],[.62,y]];for(let i=0;i<pr.length-1;i++){const[d,h]=pr[i],[e,k]=pr[i+1];if(low&&i<2)continue;B.q(F,[s-.13,h,d],[s+.13,h,d],[s+.13,k,e],[s-.13,k,e],[0,-(e-d),k-h])}for(const g of[-1,1])for(let i=low?2:0;i<pr.length-1;i++){const[d,h]=pr[i],[e,k]=pr[i+1];B.q(F,[s+g*.13,h,0],[s+g*.13,h,d],[s+g*.13,k,e],[s+g*.13,k,0],[g,0,0],'s')}if(!low)B.box(F,s-.18,s+.18,y-.08,y,0,.7,'flrb')}
// mouldings
const COR=(y,x=.5)=>low?[[0,y-1.25],[.1,y-1.2],[.1,y-.5],[x,y-.1],[x,y],[0,y+.04]]:[[0,y-1.32],[.07,y-1.3],[.07,y-1.16],[.12,y-1.1],[.12,y-.86],[.05,y-.84],[.05,y-.5],[.16,y-.46],[.2,y-.3],[x-.08,y-.22],[x-.08,y-.12],[x,y-.06],[x,y],[0,y+.05]],
  STR=(y,t=.16,x=.09)=>[[0,y-t],[x*.6,y-t],[x,y-t*.55],[x,y-.02],[0,y+.02]];
// the big curved gable; half outline from the eaves to the apex, c = its axis
const GAB=[[5.87,42.32],[5.87,44.15],[5.62,44.2],[5.5,44.72],[5.25,45.25],[4.9,45.7],[4.48,46.02],[4.3,46.05],[4.3,46.5],[3.98,46.5],[3.9,47.15],[3.5,47.2],[3.36,47.9],[3.1,48.45],[2.68,49.0],[2.2,49.34],[1.74,49.5],[1.7,49.52],[1.7,50.75],[1.85,50.82],[0,52.3]];
function gable(F,c,d,back){const H=GAB,P=[...H.map(([x,h])=>[c-x,h]),...H.slice(0,-1).reverse().map(([x,h])=>[c+x,h])],wi=[-.68,.68].map(x=>({a:c+x-.37,z:c+x+.37,y0:46.35,y1:47.95,r:.05}));u('brick');B.bake=true;K.sheet(F,P,d,low?[]:wi.map(o=>[[o.a,o.y0],[o.z,o.y0],[o.z,o.y1],[o.a,o.y1]]));B.bake=false;
  for(const o of wi){if(low){K.sash(F,{...o,cheap:1},d+.02,0);continue}K.sash(F,o,d,.18,0);u('red');K.hood(F,o,.12,.05,0,d)}
  u('brick',.92);K.sheet(F,P,d-.42,[],-1,.9);u('red');K.coping(F,[...P].filter((_,i)=>i>0&&i<P.length-1),d-.45,d+.14,.17);
  // the shafts of the head, its niches and little pediment
  if(!low){for(const x of[-1.55,0,1.55])B.box(F,c+x-.13,c+x+.13,46.1,50.6,d,d+.13,'flrt');for(const x of[-.78,.78]){const o={a:c+x-.42,z:c+x+.42,y1:49.5,r:.42};u('red');K.hood(F,o,.14,.1,0,d);u('red',.72);K.sheet(F,[[o.a,48.5],[o.z,48.5],...K.arc(o,6).reverse()],d+.015);u('red');B.box(F,o.a,o.z,48.3,48.5,d,d+.22,'flrtb')}
    B.mould(F,c-1.72,c+1.72,[[d,50.5],[d+.12,50.55],[d+.2,50.75],[d+.2,50.84],[d,50.88]]);B.mould(F,c-4.2,c+4.2,STR(46.16).map(([a,h])=>[a+d,h]));
    for(const k of[-1,1])for(const[x,h]of[[5.62,44.2],[4.14,46.5],[3.7,47.2]])B.box(F,c+k*x-.16,c+k*x+.16,h,h+.42,d-.3,d+.16,'flrt')}
  for(const k of[-1,1])oriel(F,c+k*P5/2,d)}
// white timber bay window under a small pediment
function oriel(F,c,d){const A=[[c-1.32,d],[c-.98,d+.72],[c+.98,d+.72],[c+1.32,d]],q=A.map(([s,e])=>F.at(s,e).slice(0,2)),b=A.map(([s,e])=>F.at(c+(s-c)*.9,d+(e-d)*.55).slice(0,2));
  for(let i=0;i<3;i++){const G=K.bare([q[i],q[i+1]]),L=G.L,o={a:.12,z:L-.12,y0:43.42,y1:45.55};u('white');K.wall(G,0,L,42.75,46,[o]);K.sash(G,{...o,cheap:1},0,.06,1,[240,238,230]);if(!low){B.box(G,-.02,L+.02,43.3,43.42,0,.07,'ftb');B.box(G,-.02,L+.02,45.62,45.74,0,.06,'ftb')}
    K.face([[...b[i],42.34],[...b[i+1],42.34],[...q[i+1],42.75],[...q[i],42.75]],[G.nx,G.ny,-.6])}
  u('white');K.flat([...b].reverse(),42.34,-1);const C=K.bare(q);B.mould(C,0,C.L,[[0,46],[.06,46.02],[.14,46.16],[.14,46.24],[0,46.28]],{m0:0,m1:0});
  // roof with a pedimented front
  const m=F.at(c,d+.72).slice(0,2),t=F.at(c,d).slice(0,2);u('lead');K.face([[...q[1],46.26],[...m,46.95],[...t,46.95],[...q[0],46.26]],[-F.tx,-F.ty,1.5]);K.face([[...q[2],46.26],[...m,46.95],[...t,46.95],[...q[3],46.26]],[F.tx,F.ty,1.5]);u('white');K.face([[...q[1],46.24],[...q[2],46.24],[...m,46.95]],[F.nx,F.ny,0])}
const arcO=(c,y0,sp,r=2.03)=>({a:c-r,z:c+r,y0,y1:sp+r,r});
function north(){const F=K.fr([NE,NW],G0,42.35,.9),L=F.L,lo=[],hiP=[],AR=[];B.bake=true;
  for(let i=0;i<12;i++)lo.push(...tri(gc(i),'g'),...tri(gc(i),'f'));for(const i of[1,2,5,6,9,10])for(const r of'abc')hiP.push(...tri(gc(i),r));for(const i of[3,4,7,8])AR.push(arcO(gc(i),27.35,29.25),arcO(gc(i),32.22,34.12));
  u('brick');K.wall(F,0,L,G0,27.3,lo);for(const c of PC)K.wall(F,c-HW,c+HW,27.3,42.35,hiP.filter(o=>Math.abs((o.a+o.z)/2-c)<HW));const LG=[[PC[0]+HW,PC[1]-HW],[PC[1]+HW,PC[2]-HW]];for(const[a,z]of LG)K.wall(F,a,z,27.3,37.1,AR.filter(o=>o.a>a&&o.z<z));
  B.bake=false;
  lights(F,lo,{sill:2});lights(F,hiP,{});
  // strings
  u('red');for(const[y,t]of[[20.34,.24],[26.76,.2]])B.mould(F,0,L,STR(y,t,.07),{m0:0,m1:0});
  u('brick');for(const o of AR){K.head(F,o,0,.55);for(const[x,k]of[[o.a,1],[o.z,-1]])B.q(F,[x,o.y0,0],[x,o.y0,-.55],[x,o.y1-o.r,-.55],[x,o.y1-o.r,0],[k,0,0],'s',[.85,.5,.5,.85]);u('red');K.hood(F,o,.36,.1,.85);u('brick')}
  for(const[a,z]of LG){const q=(s,d)=>W(s,d),c=(a+z)/2;
    // open galleries behind the arches
    for(const[y0,y1,r]of[[27.35,31.9,'a'],[32.22,36.95,'b']]){const I=K.fr([q(a,-1.8),q(z,-1.8)],y0,y1,.9),ops=[-P5/2,P5/2].flatMap(x=>tri(c+x-a,r));B.bake=true;u('brick',.9);K.wall(I,0,I.L,y0,y1,ops);B.bake=false;lights(I,ops,{hood:low?0:1});u('white',.78);flat([q(a,-.5),q(z,-.5),q(z,-1.8),q(a,-1.8)],y1-.35,-1);u('stone',.8);flat([q(a,0),q(z,0),q(z,-1.8),q(a,-1.8)],y0+.01,1);
      u('brick',.85);for(const[s,k]of[[a,1],[z,-1]]){const G=k>0?K.bare([q(s,0),q(s,-1.8)]):K.bare([q(s,-1.8),q(s,0)]);B.panel(G,0,G.L,y0,y1)}K.sheet(F,[[a,y1-.9],[z,y1-.9],[z,y1],[a,y1]],-.55,[],-1)
      // the back of the arcade is brick too
      if(!low)for(const s of[a+.33,c,z-.33])B.box(F,s-(s===c?.7:.35),s+(s===c?.7:.35),y0,y1-2.3,-.57,-.55,'f')}
    for(const sp of[29.25,34.12])for(const[s,w]of[[a+.35,.37],[c,.72],[z-.35,.37]]){u('red');if(low)B.box(F,s-w-.05,s+w+.05,sp-.5,sp,-.5,.12,'flrb');else{B.box(F,s-w-.1,s+w+.1,sp-.14,sp,-.6,.2,'flrtb');B.box(F,s-w-.05,s+w+.05,sp-.34,sp-.14,-.56,.13,'flrb');B.box(F,s-w-.02,s+w+.02,sp-.62,sp-.5,-.5,.07,'flrtb')}}
    if(!low)for(const[y0,y1]of[[29.25,32],[34.12,36.9]]){u('red');B.box(F,c-.16,c+.16,y0,y1,0,.13,'flr')}
    u('stone',.95);B.mould(F,a,z,[[0,31.98],[.14,32],[.2,32.12],[.2,32.24],[-.1,32.26]]);B.mould(F,a,z,[[0,36.82],[.12,36.86],[.22,37],[.3,37.14],[.3,37.2],[-.9,37.24]]);rail(F,a,z,32.24,.1);rail(F,a,z,37.2,.2);
    // the top storey stands back behind a terrace
    const J=K.fr([q(a,-.95),q(z,-.95)],37.1,41,.9),ops=[-P5/2,P5/2].flatMap(x=>tri(c+x-a,[37.35,38.35]));B.bake=true;u('brick');K.wall(J,0,J.L,37.1,41,ops);B.bake=false;lights(J,ops,{hood:0});u('red');B.mould(J,0,J.L,COR(41,.42));
    for(const[s,k]of[[a,1],[z,-1]]){const G=k>0?K.bare([q(s,0),q(s,-6.7)]):K.bare([q(s,-6.7),q(s,0)]);u('brick');B.panel(G,0,G.L,37.2,42.35)}}
  // the long balcony on its brackets, then the shorter ones of the pavilions
  u('red');for(let i=0;i<12;i++)for(const x of[-2.05,-.85,.85,2.05])corbel(F,gc(i)+x,27.2);
  balcony(F,-.15,L+.55,27.36,.95);{const G=K.bare([W(L+.55,.9),W(L+.55,-2)]);rail(G,0,G.L,27.36,0,1);const H=K.bare([W(-.15,-2),W(-.15,.9)]);rail(H,0,H.L,27.36,0,1)}
  for(const c of PC)for(const y of[31.8,36.66])balcony(F,c-HW+.2,c+HW-.1,y,.95,{ends:1,br:[c-3.6,c-1.9,c+1.9,c+3.6]});
  // cornices, gables and the pipes between
  for(const c of PC){K.sel(W(c,0));u('red');const P=[W(c-HW,-1.2),W(c-HW,0),W(c+HW,0),W(c+HW,-1.2)],f=K.bare(P);B.mould(f,0,f.L,COR(42.35,.55),{m0:0,m1:0});gable(F,c,0)}
  u('pipe');for(const c of PC)for(const k of[-5.15,5.15])for(const[y0,y1]of[[19.9,26.9],[27.4,31.5]]){if(low&&y0>20)continue;B.box(F,c+k-.07,c+k+.07,y0,y1,.03,.17,'flr')}
  // brick wall along the pavement, its coping stepped down twice
  {const d=1.15,seg=[[1.2,17,20.52],[17.5,49.6,20.1],[50.1,65.2,19.66]];for(const[a,z,y]of seg){u('brick',.9);B.box(F,a-.3,z+.3,G0+.6,y-.14,d-.3,d,'flr');u('stone');B.box(F,a-(a>2?.05:0),z+.02,y-.14,y+.04,d-.36,d+.06,'flrtb')}u('stone');for(const[s,y,h]of[[17,20.52,20.1],[49.6,20.1,19.66]])for(let i=0;i<4;i++){const a=i/4,b=(i+1)/4,e=t=>y+(h-y)*(3*t*t-2*t*t*t);B.q(F,[s+a*.5,e(a)+.04,d+.06],[s+b*.5,e(b)+.04,d+.06],[s+b*.5,e(b)+.04,d-.36],[s+a*.5,e(a)+.04,d-.36],[0,1,0],'t');B.q(F,[s+a*.5,e(a)-.14,d+.06],[s+b*.5,e(b)-.14,d+.06],[s+b*.5,e(b)+.04,d+.06],[s+a*.5,e(a)+.04,d+.06],[0,0,1])}
    for(const s of[1,65.4]){const G=s<9?K.bare([W(s-.1,0),W(s-.1,1.15)]):K.bare([W(s+.1,1.15),W(s+.1,0)]);u('brick',.9);B.panel(G,0,G.L,G0+.6,s<9?20.38:19.52);u('stone');B.box(G,0,G.L,(s<9?20.38:19.52),(s<9?20.56:19.7),-.36,.05,'flrt')}}
  return F}
// the two ends of the front, set back above the long balcony
function ends(F){for(const[a,z,wp]of[[0,PC[0]-HW,0],[PC[2]+HW,LN,1]]){K.sel(W((a+z)/2,-1));const I=K.fr([W(a,-2),W(z,-2)],27.3,42.35,.9),c=(wp?63.6:3.17)-a,ops=[...tri(c,'a'),...tri(c,'b'),...tri(c,'c')];B.bake=true;u('brick');K.wall(I,0,I.L,27.3,42.35,ops);const r=wp?K.fr([W(a,0),W(a,-2)],27.3,42.35,.9):K.fr([W(z,-2),W(z,0)],27.3,42.35,.9),so=[[28,30],[32.4,34.3],[37.1,38.9]].map(([y0,y1])=>({a:.72,z:1.42,y0,y1,r:.07}));K.wall(r,0,r.L,27.3,42.35,so);B.bake=false;
    lights(I,ops);for(const o of so){u('brick');K.sash(r,o,0,.2,0);if(!low){u('red');K.hood(r,o,.14,.05,.36)}}u('lead',.9);flat([W(a,0),W(z,0),W(z,-2),W(a,-2)],27.34);
    for(const y of[31.8,36.66])balcony(I,wp?.1:.25,I.L+(wp?.25:-.1),y,1.05,{ends:1,br:[1.6,4.2]});u('red');const P=wp?[W(a,-2),W(z,-2)]:[W(a,-2),W(z,-2)],f=K.bare(P);B.mould(f,0,f.L,COR(42.35,.55),{m0:0,m1:0})}}
const one=(c,w,y0,y1)=>({a:c-w/2,z:c+w/2,y0,y1,r:w>.9?.13:.07,mid:w>.9});
const ROW=[[20.5,22.9],[24.6,26.45],[28,30],[31.25,33.05],[34.3,36.05],[37.6,39.25]];
function west(){const F=K.fr([NW,SW],G0,44.5,.9),L=F.L;K.sel(lerp(NW,SW,.5));const lo=[],up=[],d=(o,...p)=>o.push(...p);
  for(const r of['g','f','a','b','c'])for(const c of[3.15,8.85])d(r==='g'||r==='f'?lo:up,one(c,.66,R[r][0],R[r][1]));for(const c of[11.15,12.85])for(const r of'abc')d(up,one(c,1.2,R[r][0]+(r==='a'?0:.25),R[r][1]));for(const c of[15.3,19.35])for(const[y0,y1]of ROW)d(y1<27?lo:up,one(c,1.12,y0,y1));for(const c of[3.4,8.2,11.25])d(up,one(c,c>11?1.2:.66,42.4,44.35));
  const E={a:10.45,z:13.55,y0:19.9,y1:26.15,r:1.55},B2=[];for(const c of[15.2,18.95])B2.push({a:c-.5,z:c+.5,y0:40.75,y1:42.3,r:.5,ov:1});B.bake=true;u('brick');K.wall(F,0,L,G0,27.3,[...lo,E]);K.wall(F,1.98,L,27.3,42.35,up.filter(o=>o.y0<42).concat(B2));K.wall(F,13.4,L,42.35,44.5,[]);B.bake=false;
  // wall back of the upper corner: the lower part runs two metres further north, and carries the balcony
  lights(F,[...lo,...up.filter(o=>o.y0<42)],{sill:1});for(const o of B2){u('brick');K.head(F,o,0,.2);K.sash(F,{...o,y0:o.y0},0,.18,0);if(!low){u('red');K.hood(F,o,.16,.05,.3);B.box(F,o.a-.1,o.z+.1,o.y0-.16,o.y0,-.1,.08,'flrtb')}}
  // the entrance: white joinery deep inside an arch
  u('brick');K.head(F,E,0,1.1);for(const[x,k]of[[E.a,1],[E.z,-1]])B.q(F,[x,E.y0,0],[x,E.y0,-1.1],[x,E.y1-E.r,-1.1],[x,E.y1-E.r,0],[k,0,0],'s',[.85,.6,.6,.85]);u('red');K.hood(F,E,.36,.09,.6);u('white',.92);{const q=[{a:10.75,z:11.75,y0:20.4,y1:22.7,r:.14},{a:12.25,z:13.25,y0:20.4,y1:22.7,r:.14},...[10.85,11.75,12.65].map(a=>({a,z:a+.42,y0:24.3,y1:25.5}))];K.wall(F,E.a,E.z,E.y0,E.y1,q,-1.1);for(const o of q){u('white',.92);K.sash(F,o,-1.1,.1,1,[236,236,232])}if(!low)B.box(F,E.a,E.z,23.35,23.55,-1.1,-.96,'ftb')}u('stone');B.box(F,E.a-.2,E.z+.2,19.72,19.92,-1.1,.16,'flrt');
  balcony(F,10.05,14.15,27.2,.9,{ends:1,br:[10.4,13.8]});
  u('red');for(const y of[27.9,32.75,37.5])B.mould(F,1.9,L,STR(y,.17,.07),{m0:0,m1:0});B.mould(F,0,L,STR(27.02,.2,.08),{m0:0,m1:0});B.mould(F,0,L,STR(20.1,.2,.06),{m0:0,m1:0});
  {const f=K.bare([W(LN,-2),W(LN,-13.6)]);B.mould(f,0,f.L,COR(42.35,.45),{m0:0,m1:0});}B.mould(F,13.4,L,COR(44.5,.45),{m0:0,m1:0});
  // the west gable and the great stack that rides it
  const P=[[1.95,42.35],[1.95,43.4],[2.25,44.4],[2.75,45.4],[3.4,46.3],[3.75,47.1],[4.3,48],[4.9,49.1],[5.1,49.9],[9.7,49.9],[9.8,49.3],[10.6,48.8],[11.3,48],[11.75,47],[11.95,46.1],[12.5,45.5],[13.1,45.1],[13.4,44.4],[13.4,42.35]],wg=up.filter(o=>o.y0>42),wi=[one(4.9,.7,45.95,47.3),one(9.9,.7,45.95,47.3)];u('brick');B.bake=true;K.sheet(F,P,0,[...wg,...wi].map(o=>[[o.a,o.y0],[o.z,o.y0],[o.z,o.y1],[o.a,o.y1]]));B.bake=false;u('brick',.9);K.sheet(F,P,-.42,[],-1);lights(F,[...wg,...wi]);u('red');K.coping(F,P.slice(1,9),-.45,.1,.15);K.coping(F,P.slice(9,18),-.45,.1,.15);B.mould(F,3.2,12.2,STR(45.85,.16,.08));B.mould(F,4.9,9.9,STR(50.05,.2,.1));
  u('brick');K.stack(F.at(5.1,-.02),F.at(9.6,-.02),1.3,49.9,54.4,6,.6);if(!low){u('brick');for(const s of[6.5,8.2])B.box(F,s-.12,s+.12,50.1,53.7,-.02,.08,'flr')}
  // southern part: two stacks and dormers over its parapet
  u('brick');K.stack(F.at(15.9,-.35),F.at(18,-.35),1.2,44.3,53,4);K.stack(F.at(20.6,-2.2),F.at(20.9,-5),1.1,44.3,52.4,4);for(const c of[14.55,18.95])dormer(F,c,44.5,-.55,1.15);
  u('pipe');for(const[s,y0,y1]of[[2.25,19.9,41.4],[9.35,23.2,46],[L-.3,19,43.5]])B.box(F,s-.07,s+.07,y0,y1,.03,.17,'flr');
  if(!low){B.m=MAT.PLAIN;B.c=[62,104,158];for(let i=0;i<10;i++){const t=i*.6283,v=t+.6283,c=F.L-1.6;B.tri(B.fv(F,c,22.6,.03,0,0,1,0,0,1),B.fv(F,c+cos(t)*.24,22.6+sin(t)*.24,.03,0,0,1,0,0,1),B.fv(F,c+cos(v)*.24,22.6+sin(v)*.24,.03,0,0,1,0,0,1))}}}
// white dormer under a small pediment; d = its face
function dormer(F,c,y,d,w=1.3,D=2.4,h=1.55){const o={a:c-w/2,z:c+w/2,y0:y+.25,y1:y+h};u('white');K.wall(F,c-w/2-.16,c+w/2+.16,y,y+h+.2,[o],d);K.sash(F,{...o,cheap:1},d,.07,1,[238,236,228]);const A=c-w/2-.16,Z=c+w/2+.16;u('lead',.9);for(const[s,k]of[[A,-1],[Z,1]])B.q(F,[s,y,d],[s,y,d-D],[s,y+h+.2,d-D],[s,y+h+.2,d],[k,0,0],'s');
  u('white');const a=A-.1,z=Z+.1,t=y+h+.2;if(!low)B.box(F,a,z,t-.1,t+.04,d-.1,d+.12,'flrb');K.sheet(F,[[a,t+.02],[z,t+.02],[c,t+.5]],d+.1);u('lead');for(const[s,k]of[[a,-1],[z,1]])B.q(F,[s,t+.03,d+.13],[c,t+.53,d+.13],[c,t+.53,d-D],[s,t+.03,d-D],[k*.5,1,0],'t')}
// the sides away from the Gore: bays and entrance blocks with evenly set windows
function back(){const N=BACK.length;for(let i=1;i<N-1;i++){const a=BACK[i],b=BACK[i+1],l=dist(a,b);K.sel(lerp(a,b,.5));const east=i===N-2,F=K.fr([a,b],G0,44.5,1),ops=[];
    const big=l>9&&!east;if(big)for(const c of[l*.27,l*.73])for(let r=0;r<7;r++){if(r===0)continue;const q=[24.6,28.1,31.3,34.4,37.6,40.9][r-1];ops.push(...tri(c,[q,q+1.75]))}
    else if(east)for(const c of[4.5,11.5,17.5,22.5])for(const[y0,y1]of[...ROW,[40.9,42.5]])ops.push(one(c,1.12,y0,y1));else if(l>2&&l<6)for(const[y0,y1]of[...ROW,[40.9,42.5]])ops.push(one(l/2,l>3.5?1.15:1.0,y0,y1));
    const doors=big?[-.95,.95].map(x=>({a:l/2+x-.62,z:l/2+x+.62,y0:18.9,y1:21.6,r:.62})):[];B.bake=true;u('brick',.97);K.wall(F,0,l,G0,44.5,[...ops,...doors]);B.bake=false;
    for(const p of ops){p.cheap=1;u('brick',.97);K.sash(F,p,0,.2,0);if(!low){u('red');K.hood(F,p,.14,.05,0);B.box(F,p.a-.08,p.z+.08,p.y0-.12,p.y0,-.15,.08,'ft')}}
    if(big){for(const o of doors){u('brick');K.head(F,o,0,.7);u('red');for(const[x,k]of[[o.a,1],[o.z,-1]])B.q(F,[x,o.y0,0],[x,o.y0,-.7],[x,o.y1-o.r,-.7],[x,o.y1-o.r,0],[k,0,0],'s');K.m(MAT.PLAIN,[84,38,26]);B.panel(F,o.a,o.z,o.y0,o.y1,-.7);u('red');K.hood(F,o,.2,.16,0)}if(!low)for(const x of[-1.85,0,1.85]){B.box(F,l/2+x-.22,l/2+x+.22,18.9,21.9,0,.3,'flr')}u('red');B.box(F,l/2-2.3,l/2+2.3,21.9,22.3,0,.45,'flrb');u('lead');B.q(F,[l/2-2.5,22.3,.6],[l/2+2.5,22.3,.6],[l/2+2.3,22.75,0],[l/2-2.3,22.75,0],[0,1,.5],'t')}}
  const f=K.bare(BACK.slice(1));u('red');for(const y of[27.02,31,40.6]){if(low&&y!==27.02)continue;B.mould(f,0,f.L,STR(y,.18,.07),{m0:0,m1:0})}B.mould(f,0,f.L,COR(44.5,.4),{m0:0,m1:0})}
function roofs(){K.sel(W(33,-8));const r=K.bare([NE,NW]),p=(s,d,h)=>[...W(s,d),h];
  // front range: one long ridge between the end gables, three cross roofs behind the big gables
  const RH=49.6,RD=-7.6,bk=-13.2;u('slate');const ev=[[0,PC[0]-HW,-2],[PC[0]+HW,PC[1]-HW,-.95],[PC[1]+HW,PC[2]-HW,-.95],[PC[2]+HW,LN,-2]];
  for(const[a,z,d]of ev){const y=d<-1?42.3:41;B.bake=true;K.face([p(a,d,y),p(z,d,y),p(z,RD,RH),p(a,RD,RH)],[O[0],O[1],.7]);B.bake=false}
  for(const c of PC){B.bake=true;for(const k of[-1,1])K.face([p(c+k*HW,-.4,43),p(c,-.4,51.7),p(c,RD-3.6,51.7),p(c+k*HW,RD-3.6,43)],[T[0]*k,T[1]*k,.7]);B.bake=false;K.face([p(c-HW,RD-3.6,43),p(c+HW,RD-3.6,43),p(c,RD-3.6,51.7)],[-O[0],-O[1],0])}
  B.bake=true;K.face([p(0,RD,RH),p(LN,RD,RH),p(LN,bk,42.3),p(0,bk,42.3)],[-O[0],-O[1],.7]);B.bake=false;
  u('red');if(!low)B.box(r,0,LN,RH-.05,RH+.14,RD-.1,RD+.1,'ftlr');
  for(const[a,z]of[ev[1],ev[2]]){const m=(a+z)/2;for(const x of[-3.1,0,3.1])dormer(r,m+x,41.5,-1.3,x?2.1:1.3,2.8,1.75);u('brick');K.stack(W(m+1.9,-4.2),W(m+.7,-4.2),1,44,46.9,2,.4)}for(const c of[3.2,64])dormer(r,c,42.6,-2.6,1.9,2.4,1.45);
  // east gable, plain
  {const E=K.bare([W(0,bk),W(0,-2)]),q=[[0,42.3],[E.L,42.3],[E.L,43.4],[E.L-1.2,45.2],[E.L-2.6,47.4],[E.L-3.6,49.9],[E.L-7.6,49.9],[E.L-8.6,47.4],[1.2,45.2],[0,43.4]];u('brick');K.sheet(E,q,0);K.sheet(E,q,-.4,[],-1);u('red');K.coping(E,q.slice(2).reverse(),-.45,.1,.15);u('brick');K.stack(E.at(E.L-7.4,-.02),E.at(E.L-3.8,-.02),1.2,49.9,54,5)}
  // the back range: slopes up to a lead flat, the light wells left open
  const Q=[W(0,bk),W(LN,bk),SW,[-3748.87,-950.89],[-3745.3,-950.56],[-3734.1,-950.2],[-3723.9,-950],[-3711.9,-948.9],[-3701,-948],[-3690,-946.8],[-3685.24,-944.7]],cw=[...Q].reverse();
  u('slate');const I=inset(Q,[0,2.4,2.2,2.4,2.4,2.4,2.4,2.4,2.4,2.4,2.4].map(v=>v)),h0=44.45,h1=47.6;B.bake=true;for(let i=1;i<Q.length;i++){const j=(i+1)%Q.length,a=Q[i],b=Q[j];K.face([[...a,h0],[...b,h0],[...I[j],h1],[...I[i],h1]],[b[1]-a[1],-(b[0]-a[0]),6])}B.bake=false;u('lead');B.poly(I,WELLS,h1,1,ctx.triF);K.face([p(0,bk,42.3),p(LN,bk,42.3),[...I[1],h1],[...I[0],h1]],[O[0],O[1],0]);
  for(let i=3;i<8;i++){const a=Q[i+1],b=Q[i],F=K.bare([b,a]);for(const s of[F.L*.3,F.L*.7])dormer(F,s,44.9,-.7,1.35,1.8,1.5)}
  u('brick',.8);for(const w of WELLS)for(let i=0;i<4;i++){const G=K.bare([w[i],w[(i+1)%4]].reverse());let m=lerp(w[i],w[(i+1)%4],.5),c=lerp(w[0],w[2],.5);if((c[0]-m[0])*G.nx+(c[1]-m[1])*G.ny<0){const g=K.bare([w[i],w[(i+1)%4]]);B.panel(g,0,g.L,24,h1)}else B.panel(G,0,G.L,24,h1)}for(const w of WELLS){K.m(MAT.ASPHALT,[90,90,88]);flat(w,24.01)}
  // stacks along the back
  for(const[x,y]of[[-3739,-944],[-3720.5,-944.5],[-3706,-941.5],[-3693,-941.5]]){u('brick');K.stack([x-1.6,y-.16],[x+1.6,y+.16],1.1,47.4,52.4,4)}}
export function plan(c){claim(c,[5143],'kengore',[[W(-.3,1.5),W(67.1,1.5),[-3752.1,-947.3],[-3745.3,-956],[-3689,-950.4],[-3684.8,-944.5]]]);mansions2.plan?.(c)}
export function build(c){ctx=c;B=c.B;low=!!B.low;B.R=null;B.flag=0;B.ao=1;B.emis=0;B.bake=false;K=new GK(c,LOOK);K.sel(W(33));const F=north();ends(F);west();back();roofs();const C=[W(1,1.2),W(65.4,1.2),W(65.4,0),...BACK.slice(0,-1),W(0,0),W(1,0)];for(let i=0;i<C.length;i++)c.colliders?.push(['w',...C[i],...C[(i+1)%C.length]]);mansions2.build?.(c,K);B.bake=false}
