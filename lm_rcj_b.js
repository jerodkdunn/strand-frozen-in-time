// The Law Courts' other three sides and the blocks inside: red brick ranges dressed with stone.
import{MAT}from'./builder.js?v=8b7ed1b1';
import{glass}from'./facade.js?v=8b7ed1b1';
import{K,P,mt,st,br,sl,ir,ld,at,bake,fr,pr,lathe,face,roof,wall,light,row,rowDress,mldg,leaf,corbels,sweep,gab,finial,shaft,RED,STONE,DARK,arc,tref}from'./lm_rcj_k.js?v=8b7ed1b1';
let B,low,ctx;const g=(u,v)=>ctx.GH(...P(u,v));
// one wall of a brick range: storeys of two-light windows in stone dressings between stone strings. Alternate storeys have pointed heads.
export function bwall(u0,v0,u1,v1,gr,he,o={}){const nx=v1-v0,ny=u0-u1,pub=ny>1&&v0>118||nx<-1&&u0<-33||nx>1&&u0>83||ny<-1&&v0<20,low=K.low||!pub;// walls no street can see stay flat
  const F=fr(u0,v0,u1,v1,gr-.3,he+.2,0,0,1),L=F.L,cx=(u0+u1)/2,cy=(v0+v1)/2;at(cx,cy);const H=he-gr,ns=o.ns??Math.max(1,Math.round(H/4.9)),sh=H/ns,bay=o.bay||4.4,nb=L>2.2?Math.max(1,Math.round((L-.8)/bay)):0,w=nb?L/nb:0,ops=[],W=o.w??(w<2.6?.5:.95);
  for(let j=0;j<ns;j++){const y=gr+j*sh,pt=(ns-j)%2===0;for(let i=0;i<nb;i++)ops.push({c:(i+.5)*w,w:W,y0:y+sh*(j?.24:.34),sp:y+sh*(pt?.66:.76),r:0,pt,bk:.3})}
  bake(true,()=>{o.stone?st():br();if(low)B.panel(F,0,L,gr-.4,he);else wall(F,0,L,gr-.4,he,ops)});
  for(const p of ops){const{c,w:q,y0,sp}=p,sd=(K.seed+=37)&255;st();if(low){B.panel(F,c-q-.18,c+q+.18,y0-.15,sp+.28,.02);glass(B,F,c-q,c+q,y0,sp,.035,1,sd,[60,60,62]);continue}
    B.q(F,[c-q,y0,0],[c-q,y0,-.26],[c-q,sp,-.26],[c-q,sp,0],[1,0,0],'s',[.8,.5,.5,.8]);B.q(F,[c+q,y0,0],[c+q,y0,-.26],[c+q,sp,-.26],[c+q,sp,0],[-1,0,0],'s',[.8,.5,.5,.8]);B.q(F,[c-q,y0,.1],[c+q,y0,.1],[c+q,y0+.05,-.26],[c-q,y0+.05,-.26],[0,1,0],'t');B.q(F,[c-q,sp,0],[c+q,sp,0],[c+q,sp,-.26],[c-q,sp,-.26],[0,-1,0],'t',[.5,.5,.3,.3]);
    glass(B,F,c-q,c+q,y0+.04,sp,-.24,1,sd,[46,46,48]);B.panel(F,c-q-.2,c-q,y0,sp,.03);B.panel(F,c+q,c+q+.2,y0,sp,.03);B.panel(F,c-q-.24,c+q+.24,sp,sp+.3,.035);B.panel(F,c-q-.24,c+q+.24,y0-.2,y0,.1);if(q>.6)B.box(F,c-.09,c+.09,y0,sp,-.24,-.02,'flr');
    if(p.pt){const A=arc(q+.2,1.05,4),z=B.fv(F,c,sp+.3,.03,0,0,1,c,sp,1),I=A.map(a=>B.fv(F,c+a[0],sp+.3+a[1],.03,0,0,1,c+a[0],sp+a[1],.95));for(let i=0;i<I.length-1;i++)B.tri(z,I[i],I[i+1]);at(cx,cy,'hi');sweep(F,c,q+.2,sp+.3,1.05,[[0,.03],[.02,.12],[.15,.12],[.18,0]],5);br(.92);B.fv&&0;tref(F,c,sp+.62,.3,.036);at(cx,cy)}}
  st();bake(true,()=>{for(let j=1;j<ns;j++){const h=gr+j*sh;if(low)B.box(F,0,L,h,h+.3,0,.1,'f');else mldg(F,0,L,h,.3,.12)}B.mould(F,0,L,low?[[0,he-.75],[.34,he-.1],[.34,he]]:[[0,he-.75],[.14,he-.7],[.14,he-.5],[.3,he-.3],[.34,he-.06],[.34,he],[0,he+.04]]);if(!low)B.mould(F,0,L,[[.16,gr-.3],[.16,gr+.9],[0,gr+1.05]])});return F}
// block of ranges: [u0,v0,u1,v1,eaves,ridge,dir,hip0,hip1,sides with windows 'snwe', ridge type]
export function mass(u0,v0,u1,v1,he,hr,dir,e0,e1,sides,o={}){const S={s:[u0,v0,u1,v0],e:[u1,v0,u1,v1],n:[u1,v1,u0,v1],w:[u0,v1,u0,v0]};for(const k of'senw'){if(sides.includes(k)){const q=S[k],mx=(q[0]+q[2])/2,my=(q[1]+q[3])/2;bwall(...q,o.g??g(mx,my),he,o)}else if(sides.includes(k.toUpperCase())){const q=S[k],F=fr(...q,he-(o.dp||8),he,0,0,1);at((q[0]+q[2])/2,(q[1]+q[3])/2);bake(true,()=>{br();B.panel(F,0,F.L,he-(o.dp||8),he)})}}
  at((u0+u1)/2,(v0+v1)/2);if(hr>he+.3)bake(true,()=>{roof(u0-.2,v0-.2,u1+.2,v1+.2,he,hr,dir,e0,e1);for(const[i,e]of[[0,e0],[1,e1]])if(!e){const w=dir==='u',F=w?(i?fr(u1,v0,u1,v1):fr(u0,v1,u0,v0)):(i?fr(u1,v1,u0,v1):fr(u0,v0,u1,v0));br();const L=F.L,a=B.fv(F,0,he,0,0,0,1,0,he),b=B.fv(F,L,he,0,0,0,1,L,he),z=B.fv(F,L/2,hr,0,0,0,1,L/2,hr);B.tri(a,b,z);gab(F,L/2,L/2+.1,he,hr+.25,0,{field:0,t:.3,x:.1,D:.35})}});else bake(true,()=>{ld();face([[u0,v0,he],[u1,v0,he],[u1,v1,he],[u0,v1,he]])})}
export function backs(c,{striped,stack}){ctx=c;B=c.B;low=!!B.low;const M=mass;
  // west side, towards Clement's Inn
  M(-43.8,2.9,-33.5,51.6,33.4,40,'v',0,0,'wE');M(-45.6,51.6,-33.4,84.2,33.6,40.6,'v',0,0,'wESN');M(-44.1,84.2,-33.5,127.5,33.4,40,'v',0,0,'wE');
  // Carey Street
  M(-44.3,127.5,-31.2,133.7,33.4,40.5,'v',0,0,'nwE',{g:15});M(-31.2,122.4,31.2,132.95,33.6,40.6,'u',0,0,'nS',{g:15});M(-18.46,128.3,-4.9,134.15,33.9,40.5,'v',0,0,'n',{g:14.9});M(4.1,128.3,17.5,134.15,33.9,40.5,'v',0,0,'n',{g:14.9});M(-4.9,128.3,4.07,134.3,35.8,42,'v',0,0,'nEW',{g:14.8,n:3,bay:9});M(31.2,119.4,44.2,133.65,33.4,40.5,'v',0,0,'neS',{g:15});
  // east side of the main block, on the courtyard
  M(34,3,44.45,52.1,33.2,40,'v',0,0,'eWS');M(34,52.1,45.6,84.3,34,42,'v',0,0,'eWSN');M(36.8,61.7,47.7,74.5,35.5,44.5,'v',0,0,'eNS');M(34.1,84.3,44.1,119.4,33.4,40,'v',0,0,'eW');
  // Bell Yard ranges and the link across the north of the courtyard
  M(72.7,4.1,83.3,107.8,33,40,'v',0,0,'wESN');M(83.3,18.3,91.6,134.6,32.5,39.5,'v',0,0,'eSNW');M(91.4,57.7,93.55,71.1,33,33,'v',0,0,'esn');M(87.3,107.9,94.5,123.6,33,38,'u',3,0,'eSN');M(46.1,107.8,80.7,119.3,32.5,40,'u',0,0,'nsW');M(73.4,119.3,80.7,125,32.5,39,'v',0,0,'wE');
  M(72.7,125,81.4,134.55,38.5,51,'v',4,4,'wneS',{ns:5});M(54.6,119.3,65.1,123.7,28,35,'v',0,0,'new');
  M(57.55,4,66.2,13.3,34,34.2,'v',0,0,'weN',{stone:1});M(66.2,4,72.8,15.6,29,32,'v',0,0,'wn');M(83.9,4.1,104.05,6.8,33,35.5,'u',0,0,'ne');M(97.3,-1.4,104.05,4.2,33,36,'u',0,0,'e');
  // courtrooms and the corridors round the Great Hall
  for(const e of[-1,1]){const q=(a,b,c,d,...r)=>e>0?M(a,b,c,d,...r):M(-c,b,-a,d,...r);for(const[a,b]of[[8.4,20.4],[22.3,34.2],[39.8,51.7],[53.6,65.4],[71.1,83]])q(17,a,33.9,b,26.3,30.3,'u',5,5,'NSWE',{dp:12});for(const[a,b]of[[20.4,22.3],[51.7,53.6],[83,85]])q(17,a,33.9,b,24,24,'u',0,0,'NSWE',{dp:10});for(const[a,b]of[[13.7,20.4],[34.2,39.8],[65.4,71.1],[83,113]])q(16.6,a,21.4,b,26,28.5,'v',0,0,'NSWE',{dp:12});for(const[a,b]of[[31.4,42.5],[48.9,56.5],[62.8,73.7]])q(9.4,a,17,b,25.3,25.3,'u',0,0,'NS',{dp:12});q(9.4,18.4,17,24.6,22,22,'u',0,0,'NS',{dp:9});q(9.4,80.7,17,86.7,21.5,21.5,'u',0,0,'NS',{dp:8})}
  M(-22,89.3,21.3,122.4,25.3,25.3,'u',0,0,'NSWE',{dp:11});M(21.3,85.1,33.95,102,31.5,31.5,'u',0,0,'NSE',{dp:10});M(-33.4,84,-21.4,96,28,31.5,'u',4,4,'NSWE',{dp:10});M(-14.1,103.4,-3.1,115.9,29,32.5,'v',5,5,'NSWE',{dp:5});M(2.4,103.5,13.2,115.7,29,32.5,'v',0,0,'NSWE',{dp:5});M(-33.5,107.3,-16.5,119.3,28.5,31.5,'u',4,4,'NSWE',{dp:12});M(17.1,107.5,34.1,119.4,28.5,31.5,'u',4,4,'NSWE',{dp:12});
  // stacks along the ridges, banded brick and stone
  for(const[u,v,h]of[[-38.6,14,45],[-38.6,30,45],[-38.6,46,45],[-39,66,45.5],[-38.8,98,45],[-38.8,114,45],[39.2,18,45],[39.2,34,45],[39.5,97,45],[39.5,111,45],[-25,127.5,45.5],[-11,127.5,45.5],[11,127.5,45.5],[25,127.5,45.5],[78,22,44.5],[78,44,44.5],[78,84,44.5],[87.5,40,44],[87.5,80,44],[87.5,100,44]]){at(u,v);striped(u,v,.65,1.15,h-7,h)}}
