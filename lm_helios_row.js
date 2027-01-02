// Across Haymarket from the horses: the old stone corner of Coventry Street (ground floor: Angus Steakhouse, black boards between pink granite piers), two brick houses, the yellow block with bays and the white corner block.
// The stone corner is built here from flattened photographs; the houses beyond keep the fronts measured for the ordinary map and get their shop signs here.
import{MAT,Frame,EP,PI,cos,sin,hyp,abs,max,min,IRON,WHITE,B,ctx,low,stone,set,st,sm,at,bake,fine,plain,slab,arc,holed,pane,win,arched,bands,cornice,path,rings,glass,sign}from'./lm_helios_kit.js?v=bfe8897f';
const A=[-704.19,38.53],P=[-723.3,32.1],D=[-724.08,28.34],E=[-716.4,16.7],STONE=[206,196,176];
const SHOPS=[['WOK AND FIRE',[-713.0,12.3],[-709.9,7.45],[22,22,24],[236,232,222]],['SOUVENIRS',[-716.5,17.4],[-713.2,12.5],[150,28,36],[244,240,230]],['OLE & STEEN',[-717.1,-22.1],[-719.1,-18.6],[26,30,34],[240,236,226]],['FALLOW',[-712.6,-29.9],[-715.1,-25.6],[34,38,34],[222,206,160]]];
export function rowPlan(ctx){const c=q=>q.map(v=>Math.round(v*100));for(const b of ctx.D.b)if(b.i===28273&&b.p.length===16){b.p.splice(0,4,...c(D),...c(E));b.p.splice(10,6,...c(A),...c(P));b.e.splice(7,1);b.nh.splice(7,1);for(const k of[0,5,6]){b.e[k]=0;b.nh[k]=99}b.top=40.3;b.fs=null;b.sg=null;b.bd=null;b.rf='flat';b.sty={...b.sty,noShop:1}}}
// rows of the front: first-floor arches, then three storeys of sashes in pairs between pilasters
const R2=[29.75,31.9],R3=[33.55,35.3],R4=[37.0,38.75];
function face(F,wins,pil,o={}){const g=F.g,hw=.55;at(F);
  bake(()=>{st(.9);let s=0;for(const c of wins){B.panel(F,s,c-.68,24.5,29.1);if(o.blank){B.panel(F,c-.68,c+.68,24.5,29.1)}else arched(F,c,.68,25.0,27.95,.68,.32,24.5,29.1);s=c+.68}B.panel(F,s,F.L,24.5,29.1);holed(F,0,F.L,29.1,40.4,wins.map(c=>[c,hw,[R2,R3,R4]]))});
  for(const c of wins){at(F,'hero',c);if(!o.blank)pane(F,c-.68,c+.68,25.0,27.95,-.28,0,[58,54,48],.68);for(const[a,b]of[R2,R3,R4])win(F,c-hw,c+hw,a,b,.24,1,[52,48,44]);
    at(F,'hi',c);fine(F,()=>{sm(1.04);arc(F,c,27.27,.68,.98,0,.12,low?6:10,0,PI);for(const e of[-1,1]){const x=c+e*.83;B.box(F,x-.14,x+.14,24.9,27.1,0,.1,'flr');B.box(F,x-.19,x+.19,27.08,27.27,0,.15,'flrtb')}
      for(const[a,b]of[R2,R3,R4]){for(const e of[-1,1])B.box(F,min(c+e*.55,c+e*.74),max(c+e*.55,c+e*.74),a-.02,b+.18,0,.07,'flr');B.box(F,c-.74,c+.74,b,b+.18,0,.07,'fb')}B.box(F,c-.78,c+.78,R3[0]-.14,R3[0],0,.14,'flrtb');B.box(F,c-.78,c+.78,R4[0]-.12,R4[0],0,.12,'flrtb');
      const y=32.2;B.box(F,c-.95,c+.95,y-.1,y+.06,0,.2,'flrtb');for(const e of[-1,1])slab(F,e>0?[[c,y+.58],[c,y+.74],[c+.98,y+.2],[c+.98,y+.05]].reverse():[[c,y+.58],[c,y+.74],[c-.98,y+.2],[c-.98,y+.05]],0,.2)})}
  fine(F,()=>{for(const[s,w]of pil){at(F,'hi',s);st();bands(F,s-w,s+w,24.5,28.3,{p:.38,x:.12});sm();B.box(F,s-w,s+w,28.3,29.1,0,.14,'flrtb');B.box(F,s-w*.8,s+w*.8,29.8,35.2,0,.11,'flr');B.box(F,s-w*.95,s+w*.95,35.2,35.75,0,.17,'flrb');B.box(F,s-w*.8,s+w*.8,36.9,39.6,0,.08,'flr')}})}
function run(F,g){at(F);sm(.98);
  cornice(F,0,F.L,low?[[0,24.2],[.42,24.35],[0,24.55]]:[[0,24.15],[.14,24.2],[.3,24.3],[.42,24.34],[.42,24.48],[.3,24.54],[0,24.58]],{m0:EP,m1:EP});
  cornice(F,0,F.L,[[0,29.0],[.2,29.08],[.5,29.3],[.5,29.44],[0,29.5]],{m0:EP,m1:EP});
  cornice(F,0,F.L,low?[[0,35.75],[.25,36.1],[.7,36.45],[0,36.75]]:[[0,35.7],[.1,35.78],[.12,36.0],[.25,36.06],[.25,36.28],[.62,36.34],[.66,36.5],[.72,36.62],[.3,36.7],[0,36.76]],{m0:EP,m1:EP,b:{p:.42,w:.16,y0:36.02,y1:36.28,d0:.2,d1:.55}});
  cornice(F,0,F.L,[[0,39.5],[.12,39.58],[.3,39.72],[.3,39.86],[.06,39.92],[.06,40.5],[.14,40.56],[.14,40.68],[-.5,40.7],[-.5,40.2]],{m0:EP,m1:EP});
  if(!low)rings(F,.3,F.L-.3,29.46,.72,.42)}
export function row(){stone(STONE,MAT.ASHLAR);const F=path([A,P,D,E],49,19.3),g=19.3;run(F,g);
  const N=plain(A,P),C2=plain(P,D),H=plain(D,E);for(const f of[N,C2,H])f.g=g;
  face(N,[1.0,2.95,6.5,8.9,12.15,14.45,17.35,19.15],[[4.6,.55],[10.35,.55],[16.0,.5]]);face(C2,[1.92],[[.42,.38],[3.42,.38]],{blank:1});face(H,[1.98,3.98,7.43,9.63,12.43],[[.5,.45],[5.75,.55],[11.1,.45],[13.5,.4]]);
  // shopfront: granite piers, cream fascia, plate glass
  const SH=[[N,[[.1,4.1],[5.1,9.9],[10.9,15.5],[16.5,19.7]]],[C2,[[.5,3.34]]],[H,[[.9,5.3],[6.2,10.7],[11.5,13.5]]]],T=ctx.txt('ANGUS','sans'),T2=ctx.txt('STEAKHOUSE','sans');
  for(const[f,L]of SH){at(f,'hero');const gy=ctx.GH(...f.at(f.L/2,.5).slice(0,2));let s=0;bake(()=>{set(MAT.GRANITE,[176,132,118]);for(const[a,b]of[...L,[f.L,0]]){if(a>s+.02)B.box(f,s,a,gy-.3,24.2,-.3,.06,'flr');s=b}});
    for(const[a,b]of L){at(f,'hero',(a+b)/2);set(MAT.PLAIN,[26,26,28]);B.box(f,a,b,22.75,24.1,-.3,.04,'fb');const c=(a+b)/2,w=min(.95,(b-a)*.34);sign(B,f,c-w,c+w,23.42,23.86,.055,T,[226,224,216]);sign(B,f,c-w,c+w,23.1,23.3,.055,T2,[226,224,216]);set(MAT.PLAIN,[186,62,48]);B.box(f,a,b,24.12,24.17,0,.16,'ftb');set(MAT.PLAIN,[40,38,36]);B.box(f,a,b,gy-.3,gy+.35,-.3,0,'ft');const n=max(1,Math.round((b-a)/1.5));for(let i=0;i<n;i++)pane(f,a+(b-a)*i/n,a+(b-a)*(i+1)/n,gy+.35,22.75,-.2,2,[44,42,40]);ctx.glow.push([...f.at(c,.4).slice(0,2),22.4,1])}
    ctx.colliders.push(['w',...f.p[0],...f.p[f.p.length-1]])}
  // street names
  if(!low){at(H,'hero',1);set(MAT.PLAIN,[240,240,236]);B.box(H,.08,1.34,25.0,25.5,.12,.15,'flrtb');sign(B,H,.16,1.26,25.13,25.37,.155,ctx.txt('HAYMARKET SW1','sans'),[178,26,34]);at(N,'hero',16);set(MAT.PLAIN,[240,240,236]);B.box(N,15.35,16.7,25.0,25.5,.12,.15,'flrtb');sign(B,N,15.42,16.63,25.13,25.37,.155,ctx.txt('COVENTRY STREET W1','sans'),[178,26,34])}
  // stone chimneys behind the parapet and the curved screen on the corner, switched to a plain colour: no advertising
  for(const[f,s]of[[N,4.6],[N,10.35],[H,4.8]]){at(f,'hi',s);st(.95);B.box(f,s-1.1,s+1.1,40.2,42.3,-1.5,-.55,'flrt');sm();B.box(f,s-1.2,s+1.2,42.3,42.6,-1.6,-.45,'flrtb')}
  {const M=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],K=[M(P,A,.36),M(P,A,.1),M(P,D,.25),M(P,D,.75),M(D,E,.14),M(D,E,.48)],S=path(K,49,g);at(S,'hi');set(MAT.PLAIN,[38,40,44]);B.mould(S,0,S.L,[[-.9,41.4],[-.45,41.4],[-.45,46.3],[-.9,46.3]],{m0:EP,m1:EP});B.panel(S,S.L,0,41.4,46.3,-.9);set(MAT.PLAIN,[74,62,132]);B.emis=150;B.mould(S,.15,S.L-.15,[[-.38,41.7],[-.38,46.1]],{m0:EP,m1:EP});B.emis=0;set(MAT.PLAIN,[70,72,74]);for(let i=0;i<7;i++){const s=(i+.5)*S.L/7;B.box(S,s-.06,s+.06,40.2,41.45,-.85,-.55,'flr')}}
  // shop signs on the houses beyond
  for(const[t,a,b,bg,ink]of SHOPS){const f=plain(b,a),q=f.nx*(a[0]+740)+f.ny*(a[1]-0)<0?f:plain(a,b);at(q,'hero');const y=ctx.GH(...q.at(q.L/2,1).slice(0,2))+3.05;set(MAT.PLAIN,bg);B.box(q,0,q.L,y,y+.68,-.2,.5,'flrtb');sign(B,q,q.L/2-min(1.5,q.L*.4),q.L/2+min(1.5,q.L*.4),y+.16,y+.52,.515,ctx.txt(t,'sans'),ink);ctx.glow.push([...q.at(q.L/2,.9).slice(0,2),y-.2,.8])}
}
