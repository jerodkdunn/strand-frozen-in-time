// Royal Festival Hall (1951, river front 1965): a stone and glass river front bowed a little, the curved roof of the auditorium riding above it,
// the broad terrace with shops below. Heights from the laser survey, the bands of the fronts triangulated from photographs.
import{SB,MAT,Frame,glass,sign,CONC,CONL,COND,DARK,WHITE,STEEL,PAVE,BLACK,h1}from'./lm_sbtheatres_kit.js?v=2b0547ed';
import{shift}from'./lm_bbc_kit.js?v=2b0547ed';
import{brand,putMark}from'./brands.js?v=2b0547ed';
const ST=[186,183,175],STL=[198,195,187],MUL=[150,152,150],GREY=[92,92,96],COP=[126,150,134],YEL=[238,196,20],GLASSY=[120,150,146];
const Y={t:8.5,s0:11.05,g0:12,g1:18.8,b1:21,l1:25.85,r:26.95,top:27.4};
const bow=a=>.85-1.95*(1-((a-16.7)/37.8)**2);
const roofA=[[-1,33.4],[2,34],[6,35.2],[10,36.4],[14,37],[18,37.3],[22,37.1],[26,36.4],[30,35.4],[34,34.1],[36.6,33.3]];
export function rfh(ctx){
  const K=new SB(ctx,361.84,-435.47,55.5),{B}=K,low=K.low,at=(a,b)=>K.at(a,b);const st=(k=1,c=ST)=>K.m(MAT.ASHLAR,c,k);
  B.bake=true;
  const N=31,A=i=>54.5-75.6*i/N,step=1,front=[];for(let i=0;i<=N;i+=step)front.push([A(i),bow(A(i))]);const F=K.bare(K.P(front)),L=F.L;K.selAt(16,0,'hero');
  // ---- river front, from the terrace up
  const deep=(y0,y1,d,c,k=1)=>{st(k,c);B.panel(F,0,L,y0,y1,d)};
  const ledge=(y,d0,d1,up,c=ST,k=1)=>{st(k,c);const br=F.breaks(0,L);for(let i=0;i<br.length-1;i++)B.q(F,[br[i],y,d0],[br[i+1],y,d0],[br[i+1],y,d1],[br[i],y,d1],[0,up,0],'t',up>0?[1,1,.6,.6]:[.7,.7,.45,.45])};
  // entrance storey, set back: dark stone ends, glass between
  K.m(MAT.PLAIN,[74,74,78]);B.panel(F,0,9.6,Y.t,Y.s0,-3.2);B.panel(F,L-9,L,Y.t,Y.s0,-3.2);K.glaze(F,9.6,L-9,Y.t,Y.s0,-3.2,{w:2.1,rows:[2.3,.8],c:[70,72,72],seed:3,ty:[4,4]});ledge(Y.s0,0,-3.2,-1,[172,166,154]);
  // stone band, the great windows, stone band
  deep(Y.s0,Y.g0,0);ledge(Y.g0,0,-.4,1);deep(Y.g1,Y.b1,0);ledge(Y.g1,0,-.4,-1);K.m(MAT.PLAIN,[40,42,42]);B.panel(F,0,L,Y.g1-.34,Y.g1,-.3);
  for(let i=0;i<N;i+=step){const s0=L*i/N,s1=L*(i+step)/N,full=i<8||i>=N-8;const y=full?[Y.g0,Y.g1-.3]:[Y.g0,Y.g0+2.25,Y.g1-.3];for(let j=0;j<y.length-1;j++)glass(B,F,s0,s1,y[j],y[j+1],-.36,4,(i*31+j*7)&255,MUL);if(!full){K.m(MAT.PLAIN,MUL);B.box(F,s0,s1,Y.g0+2.2,Y.g0+2.32,-.36,-.24,'ftb')}}
  K.m(MAT.PLAIN,MUL);for(let i=0;i<=N;i+=step){const s=L*i/N;B.box(F,Math.max(0,s-.06),Math.min(L,s+.06),Y.g0,Y.g1,-.36,-.06,'flr')}B.box(F,0,L,Y.g0,Y.g0+.1,-.36,-.1,'ft');
  // open gallery on the sixth floor: floor, back wall in glass and grey, round columns, soffit
  ledge(Y.b1,0,-7,1,[150,148,142]);ledge(Y.l1,.12,-7,-1,[186,182,172],.95);const q0=8.5,q1=17;for(const[a,z]of[[0,q0],[L-q0,L]]){K.m(MAT.PLAIN,GREY);B.panel(F,a,z,Y.b1,Y.l1,-4.3)}for(const[a,z]of[[q0,q1],[L-q1,L-q0]])K.glaze(F,a,z,Y.b1,Y.l1,-4.3,{w:1.22,c:[70,72,74],seed:17,ty:[4]});
  for(const s of[q1,L-q1]){K.m(MAT.PLAIN,GREY);B.q(F,[s,Y.b1,-4.3],[s,Y.b1,-7],[s,Y.l1,-7],[s,Y.l1,-4.3],[s<L/2?1:-1,0,0],'s')}K.glaze(F,q1,L-q1,Y.b1,Y.l1,-7,{w:1.5,c:[62,62,62],seed:23,ty:[4],rows:[1]});
  for(let i=0;i<5;i++){const p=F.at(24+(L-48)*i/4,-1.5);B.sel(p[0],p[1],'hero');st(1,STL);B.lathe(p[0],p[1],[[.42,Y.b1],[.42,Y.l1]],low?8:16)}K.selAt(16,0,'hero');
  deep(Y.l1,Y.top,.12);ledge(Y.top,.12,-.5,1,STL);st(1);for(const s of[0,L]){B.box(F,s?s-.9:0,s?s:.9,Y.b1,Y.l1,-7,0,'flr')}
  // soffit lamps
  if(!low){B.emis=190;K.m(MAT.PLAIN,[255,232,190]);for(let i=0;i<30;i++){const p=F.at(1.5+i*(L-3)/29,-1.4-(i%2)*1.6);B.sel(p[0],p[1],'hi');K.flat([[p[0]-.07,p[1]-.07],[p[0]+.07,p[1]-.07],[p[0]+.07,p[1]+.07],[p[0]-.07,p[1]+.07]],Y.l1-.01,-1)}B.emis=0}
  for(let i=0;i<7;i++){const p=F.at(5+i*11,-2.5);ctx.glow.push([p[0],p[1],Y.l1-1,.7]);const q=F.at(5+i*11,-2);ctx.glow.push([q[0],q[1],Y.s0-.6,.7])}
  // ---- the three other sides
  side(K,Y,1);side(K,Y,-1);back(K,Y);
  // ---- roofs
  const ring=[[54.5,.85],...front.slice(1,-1),[-21.1,.85],[-15.4,80.9],[48.4,80.5]];K.selAt(16,40,'hero');K.m(MAT.LEAD,[150,148,142]);K.flat(K.ring(ring).p,Y.r);
  const I=K.ring(K.inset(ring,.5)).p;st(.95);for(let i=0;i<I.length;i++){const G=K.bare([I[(i+1)%I.length],I[i]]);if(G.L>.1)B.panel(G,0,G.L,Y.r,Y.top)}{const o=K.ring(ring).p;let k0=0,bd=1e9;I.forEach((q,k)=>{const d=Math.hypot(q[0]-o[0][0],q[1]-o[0][1]);if(d<bd){bd=d;k0=k}});st(1,STL);for(let i=0;i<o.length;i++){const n=o.length;K.face([[...o[i],Y.top],[...o[(i+1)%n],Y.top],[...I[(i+1+k0)%n],Y.top],[...I[(i+k0)%n],Y.top]],[0,0,1])}}
  const box=(a0,a1,b0,b1,y0,y1,c=ST,m=MAT.ASHLAR)=>{K.selAt((a0+a1)/2,(b0+b1)/2,'hero');K.m(m,c);K.mass([[a0,b0],[a1,b0],[a1,b1],[a0,b1]],y0,y1,{v:1,roof:[MAT.LEAD,[150,148,142]]})};
  box(-14.5,-1,17.5,32.5,Y.r,31,[188,182,170]);box(37,49.5,16,39,Y.r,31.1,[188,182,170]);box(-14,-3,4,10,Y.r,28.2,[160,158,152],MAT.PLAIN);box(43,50,2.5,12,Y.r,28.4,[160,158,152],MAT.PLAIN);box(-13,-5,62,76,Y.r,28.9,[170,166,156],MAT.PLAIN);box(-1,36.6,71.6,73.8,Y.r,30.4,[186,180,168]);
  for(const[a,b,w,d,h]of[[43,48,5,8,1.4],[43,62,5,10,1],[-8,44,5,7,1.2],[44,74,6,5,1.3]])box(a-w/2,a+w/2,b-d/2,b+d/2,Y.r,Y.r+h,[150,150,148],MAT.PLAIN);
  // ---- the curved roof over the auditorium
  {const drop=b=>b<49?0:(b-49)*.127,BS=low?[13.2,49,71.8]:[13.2,24,36,49,56,64,71.8],O=.5,P=(a,b,h)=>[...at(a,b),h];K.selAt(17,42,'hero');
    for(let i=0;i<roofA.length-1;i++){const[a0,h0]=roofA[i],[a1,h1_]=roofA[i+1];for(let j=0;j<BS.length-1;j++){const b0=j?BS[j]:BS[j]-O,b1=j<BS.length-2?BS[j+1]:BS[j+1]+O;K.m(MAT.LEAD,COP,.95+.09*((i*7+j*5)%4)/3);const q=[P(a0,b0,h0-drop(b0)),P(a1,b0,h1_-drop(b0)),P(a1,b1,h1_-drop(b1)),P(a0,b1,h0-drop(b1))];K.face(q,[0,0,1]);
        if(!low){const n=3;K.m(MAT.PLAIN,COP,.86);B.sel(...at((a0+a1)/2,(b0+b1)/2),'hi');for(let k=0;k<n;k++){const t=k/n,m=(u,v)=>u.map((x,z)=>x+(v[z]-x)*t),e=m(q[0],q[1]),f=m(q[3],q[2]);e[2]+=.03;f[2]+=.03;K.rod(e,f,.07,{tri:1})}K.selAt(17,42,'hero')}}
      // end walls under the curve, and its thick edge
      for(const[b,o]of[[13.2,-1],[71.8,1]]){const d=drop(b),n=[at(0,o)[0]-at(0,0)[0],at(0,o)[1]-at(0,0)[1],0];st(1);K.face([P(a0,b,Y.r),P(a1,b,Y.r),P(a1,b,h1_-d-.5),P(a0,b,h0-d-.5)],n);st(1.02,STL);K.face([P(a0,b+o*O,h0-d-.55),P(a1,b+o*O,h1_-d-.55),P(a1,b+o*O,h1_-d),P(a0,b+o*O,h0-d)],n);K.face([P(a0,b,h0-d-.52),P(a1,b,h1_-d-.52),P(a1,b+o*O,h1_-d-.55),P(a0,b+o*O,h0-d-.55)],[0,0,-1],{ao:.6})}}
    for(const[i,o]of[[0,-1],[roofA.length-1,1]]){const[a,h]=roofA[i];for(let j=0;j<BS.length-1;j++){const b0=BS[j],b1=BS[j+1],n=[at(o,0)[0]-at(0,0)[0],at(o,0)[1]-at(0,0)[1],0];st(1);K.face([P(a,b0,Y.r),P(a,b1,Y.r),P(a,b1,h-drop(b1)),P(a,b0,h-drop(b0))],n)}}}
  B.bake=false;
  deck(K,Y);yardR(K,Y)
}
// end walls: e=1 towards the Hayward, -1 towards Hungerford Bridge; stone with three long rows of windows in the back half
function side(K,Y,e){const{B}=K,low=K.low,st=(k=1,c=ST)=>K.m(MAT.ASHLAR,c,k);
  const p=e>0?[[48.4,80.5],[54.5,.85]]:[[-21.1,.85],[-15.4,80.9]];const F=K.F(...p[0],...p[1]),L=F.L,S=b=>e>0?L-b:b;const R=(b0,b1)=>{const a=S(b0),z=S(b1);return[Math.min(a,z),Math.max(a,z)]};const mid=F.at(L/2,0);B.sel(mid[0],mid[1],'hero');st();
  const ops=[[35.4,59.6,24.4,26.1],[35.4,59.6,20.7,23.4],[35.4,59.6,15.4,19.6],[35.4,59.6,8.6,14.6]].map(([b0,b1,y0,y1])=>{const[a,z]=R(b0,b1);return{a,z,y0,y1}});
  const g=3.4,[o0,o1]=R(.02,8);ops.push({a:o0,z:o1,y0:Y.t,y1:Y.s0});K.wall(F,0,L,g,Y.top,ops);
  ops.forEach((o,i)=>{st(.95);const D=i===4?4:i===0?1.6:.55;K.reveal(F,o,0,D);if(i===4){K.m(MAT.PLAIN,[70,70,74]);B.panel(F,o.a,o.z,o.y0,o.y1,-D);const[a,z]=R(1.6,3);st(1.03,STL);B.box(F,a,z,o.y0,o.y1,-1.2,-.05,'flr')}else if(i===0){K.m(MAT.PLAIN,[120,118,112]);B.panel(F,o.a,o.z,o.y0,o.y1,-D);if(!low){K.m(MAT.PLAIN,[150,46,40]);for(let k=1;k<5;k++)B.box(F,o.a+k*4.8-.1,o.a+k*4.8+.1,o.y0,o.y1,-D,-D+.1,'flr')}}else{K.glaze(F,o.a,o.z,o.y0,o.y1,-D,{w:i===1?1.35:1.6,rows:i===3?[1,1,1]:i===2?[1,1]:[1,.5],c:i===3?[46,46,48]:[150,154,156],seed:31+i*11+e,ty:[3,3,3]})}});
  // a joint between the first bay and the rest
  if(!low){K.m(MAT.PLAIN,[120,116,108]);B.sel(mid[0],mid[1],'hi');const[a]=R(12,12);B.box(F,a-.02,a+.02,Y.s0,Y.top-.5,0,.01,'f')}
  for(const k of[1])K.ctx.colliders.push(['w',...K.at(...p[0]),...K.at(...p[1])])}
function back(K,Y){const{B}=K,low=K.low,st=(k=1,c=ST)=>K.m(MAT.ASHLAR,c,k);const F=K.F(-15.4,80.9,48.4,80.5),L=F.L;K.selAt(16,80,'hero');st();
  K.wall(F,0,L,Y.s0-.1,Y.top,[{a:1.2,z:L-1.2,y0:21.2,y1:22.9}]);const o={a:1.2,z:L-1.2,y0:21.2,y1:22.9};st(.95);K.reveal(F,o,0,.5);K.glaze(F,o.a,o.z,o.y0,o.y1,-.5,{w:1.25,rows:[1,2],c:[48,50,52],seed:71,ty:[3,3]});
  B.q(F,[0,Y.s0-.1,0],[L,Y.s0-.1,0],[L,Y.s0-.1,-4.5],[0,Y.s0-.1,-4.5],[0,-1,0],'t',[.7,.7,.45,.45]);
  for(let i=0;i<9;i++){const p=F.at(4+(L-8)*i/8,-.9);B.sel(p[0],p[1],'hero');st(1,STL);B.lathe(p[0],p[1],[[.36,3.4],[.36,Y.s0-.1]],low?8:14)}K.selAt(16,80,'hero');
  K.glaze(F,1,L-1,7.6,Y.s0-.1,-4.5,{w:2,c:[70,72,74],seed:83,ty:[3]});st(.98,[150,146,138]);B.box(F,0,L,6.6,7.6,-4.5,-3.3,'ftb');K.glaze(F,1,L-1,3.9,6.6,-4.5,{w:1.6,c:[50,52,54],seed:91,ty:[4]});for(const s of[0,L-1])B.box(F,s,s+1,3.4,Y.s0,-4.5,0,'flr');
  K.text(F,L/2,7.1,.55,-3.28,'ROYAL FESTIVAL HALL','sans',[52,50,48]);
  // a line drawing as tall as two floors, one unbroken black stroke (our own scribble)
  {const P=[];for(let i=0;i<=(low?40:130);i++){const t=i/(low?40:130);P.push([14+t*36+2.1*Math.sin(t*37),16.3+2.0*Math.sin(t*23+.6)*(.55+.45*Math.sin(t*9))+.9*Math.sin(t*51)])}const g=K.bare([K.at(-15.4,80.91),K.at(48.4,80.51)]);K.m(MAT.PLAIN,[44,46,52]);for(let i=1;i<P.length;i++)K.bar(g,P[i-1],P[i],.3,.012,0)}
  K.ctx.colliders.push(['w',...K.at(-15.4,76.4),...K.at(48.4,76)]);for(let i=0;i<5;i++)K.ctx.glow.push([...K.at(-8+i*12,78.5),Y.s0-.8,.6])}
// ---- the raised terrace, its glass balustrades, the shops beneath it and the steps
function deck(K,Y){const{B,ctx}=K,low=K.low,at=(a,b)=>K.at(a,b);
  const D1=[[-34.5,-5],[-33,-17.3],[69,-17.3],[71.5,-19.5],[76.6,-26.4],[77,-7.4],[79.6,-2.4],[79.4,9.6],[77.6,20],[77.4,29.8],[74.2,32.2],[72.4,32],[71.2,14],[70.4,4.2],[63,4.2],[62.6,12],[54,12],[54.5,1],[-21,1],[-24.3,10.4],[-22.6,33.8],[-19,33.8],[-16.6,70.5],[-26,71.5]];
  K.selAt(20,-10,'hero');const{p}=K.ring(D1);const H=K.ring(D1).L;B.bake=true;K.m(MAT.SLABS,[146,142,134]);K.flat(p,Y.t);K.m(MAT.CONCRETE,CONC);K.flat(p,Y.t-.42,-1);
  for(let i=0;i<p.length;i++){const a=H[i],b=H[(i+1)%p.length];const F=K.bare([p[i],p[(i+1)%p.length]]);if(F.L<.2)continue;const m=F.at(F.L/2,0);B.sel(m[0],m[1],'hero');K.m(MAT.METAL,[128,130,132]);B.panel(F,0,F.L,Y.t-.42,Y.t+.02,.02);    const river=a[1]===-17.3&&b[1]===-17.3,inner=a[1]>=.9&&a[1]<1.1&&b[1]>=.9&&b[1]<1.1;if(river)continue;K.m(MAT.CONCRETE,CONC);B.panel(F,0,F.L,Y.t-.75,Y.t-.42);if(!inner){K.hb(F,0,F.L,3.2,Y.t-.75,-.25)}}
  B.bake=false;
  // balustrades in glass where one could fall
  const gb=(...q)=>K.gbal(...q,Y.t);
  gb(69,-17.25,-33,-17.25);gb(-33,-17.3,-34.5,-5);gb(70.4,4.2,63,4.2);gb(72.4,32,70.4,4.2);gb(63,4.2,62.8,12);
  // ---- shop fronts under the terrace: real tenants, their own colours
  const F=K.F(69,-17.3,-33,-17.3),S=a=>69-a;K.selAt(20,-17,'hero');
  const shops=[[56,69,'GIRAFFE','Giraffe',[226,92,30],[244,240,232]],[43.5,55.4,'YO! SUSHI','YO!',[236,120,30],[240,240,236]],[28,42.9,'PRET A MANGER','Pret',[122,24,40],[244,243,238]],[3.2,27.4,'FOYLES','Foyles',[196,40,34],[196,40,34]],[-9,2.6,'RIVERSIDE TERRACE CAFE',null,[238,196,20],[244,243,238]],[-20.4,-9.6,'SOUTHBANK CENTRE',null,YEL,[24,24,26]],[-33,-21,'wagamama','wagamama',[200,30,38],[244,243,238]]];
  for(const[a0,a1,t,k,c,fc]of shops){const s0=S(a1),s1=S(a0);const i=s0|0;K.selAt((a0+a1)/2,-17,'hero');
    if(t==='SOUTHBANK CENTRE'){K.m(MAT.PLAIN,YEL);B.panel(F,s0,s1,3.6,Y.t-.42,-.5);K.text(F,(s0+s1)/2,6.9,.7,-.48,'SOUTHBANK','sans',[24,24,26],{max:s1-s0-1});K.text(F,(s0+s1)/2,6.1,.7,-.48,'CENTRE','sans',[24,24,26],{max:s1-s0-1});K.m(MAT.PLAIN,[28,28,30]);B.panel(F,(s0+s1)/2-1.1,(s0+s1)/2+1.1,3.9,5.5,-.47);continue}
    K.glaze(F,s0,s1,3.9,Y.t-.42,-.5,{w:2.6,rows:[1],c:[70,92,88],seed:i*7+5,ty:[2],mw:.03,x:.03});
    K.m(MAT.METAL,STEEL);const d=(s0+s1)/2;if(!low)for(const x of[d-1,d,d+1])B.box(F,x-.05,x+.05,4,6.4,-.45,-.36,'flr');
    B.emis=90;const h=t==='wagamama'?.52:.46;const w=K.text(F,d,Y.t-1.12,h*1.5,-.44,t,t==='wagamama'?'round':t==='FOYLES'?'serif':t==='GIRAFFE'?'heavy':t==='YO! SUSHI'?'heavy':'sans',fc,{max:s1-s0-1});B.emis=0;
    if(k==='Foyles'){K.text(F,d-3.4,6.0,.42,-.43,'FOYLES','serif',[236,236,230]);K.text(F,d-3.4,5.45,.3,-.43,'FOR','serif',[236,236,230]);K.text(F,d-3.4,4.95,.42,-.43,'BOOKS','serif',[236,236,230]);K.m(MAT.PLAIN,[196,40,34]);B.panel(F,d-7.4,d-5.9,5.2,6.1,-.43);K.text(F,d-6.65,5.65,.24,-.42,'READ MORE','sans',[244,240,232],{max:1.3})}
    ctx.glow.push([...at((a0+a1)/2,-18.6),6.6,.8])}
  K.m(MAT.CONCRETE,CONC);for(const a of[55.7,43.2,27.7,2.9,-9.3,-20.7]){K.selAt(a,-17,'hero');B.box(F,S(a)-.3,S(a)+.3,3.4,Y.t-.42,-.5,-.25,'flr')}
  ctx.colliders.push(['w',...at(69,-16.8),...at(-33,-16.8)]);
  // ---- steps: from the walk to the terrace by the Queen Elizabeth Hall, by the west end, and behind towards Belvedere Road
  const gh=(a,b)=>ctx.GH(...at(a,b));
  K.flight(-20,80.6,gh(-20,81),-21,71.2,Y.t,-7.4,{rail:[0,3.7,7.3],c:[150,146,138]});K.flight(58.4,29.5,gh(58,30),58.4,12,Y.t,7.6,{rail:[.1,7.5],c:CONL});
  K.flight(-43,-30,gh(-43,-31),-33.6,-14,Y.t,4.5,{rail:[.1,4.4],c:CONL})
}
function yardR(K,Y){const{B,ctx}=K,low=K.low,at=(a,b)=>K.at(a,b),gh=(a,b)=>ctx.GH(...at(a,b));
  // the two white slatted canopies and the glass bars beneath them
  for(const[a0,a1,b0,b1]of[[37,44.5,-20.5,-5.5],[-17,-1,-17,-1]]){const y=11.45;K.selAt((a0+a1)/2,(b0+b1)/2,'hero');K.m(MAT.PLAIN,WHITE);for(const[p,q]of[[[a0,b0],[a1,b0]],[[a1,b0],[a1,b1]],[[a1,b1],[a0,b1]],[[a0,b1],[a0,b0]]]){for(const F of[K.F(...p,...q),K.F(...q,...p)])B.box(F,0,F.L,y-.32,y,-.12,.12,'ftb')}
    const n=Math.round((b1-b0)/(low?1.6:.55));for(let i=1;i<n;i++){const b=b0+(b1-b0)*i/n,F=K.F(a0,b,a1,b);B.box(F,0,F.L,y-.24,y-.04,-.05,.05,'ftb');const G=K.F(a1,b,a0,b);B.panel(G,0,G.L,y-.24,y-.04,.05)}K.m(MAT.PLAIN,[206,164,28]);
    for(const[a,b]of[[a0+1,b1-1],[a1-1,b1-1]]){K.m(MAT.PLAIN,[44,44,46]);K.mass([[a-.35,b-.6],[a+.35,b-.6],[a+.35,b+.6],[a-.35,b+.6]],Y.t,y-.3,{v:1,top:0})}
    for(const[a,b]of[[a0+.6,b0+1.2],[a1-.6,b0+1.2]]){K.m(MAT.PLAIN,WHITE);K.rod([...at(a,b),Y.t],[...at(a,b-1),y-.2],.3)}
    K.m(MAT.PLAIN,YEL);K.mass([[a0+1.5,b1-3.4],[a1-1.5,b1-3.4],[a1-1.5,b1-.6],[a0+1.5,b1-.6]],Y.t,Y.t+1.05,{v:1});K.m(MAT.PLAIN,YEL,.96);K.mass([[a0+1.5,b1-.6],[a1-1.5,b1-.6],[a1-1.5,b1-.4],[a0+1.5,b1-.4]],Y.t,y-.35,{v:1,top:0});ctx.colliders.push([...at((a0+a1)/2,b1-2),1.6]);ctx.glow.push([...at((a0+a1)/2,b1-3),10.8,.7])}
  // poster box on the terrace: a show of our own invention
  {const F=K.F(46.2,-5.7,45.2,-8.8);K.selAt(45.7,-7,'hero');for(const f of[F]){K.m(MAT.PLAIN,[36,32,66]);B.box(f,0,f.L,Y.t,Y.t+3.1,-.35,0,'flrt')}K.m(MAT.PLAIN,[250,120,60]);const D=F;const c=[1.6,1.9],rr=[];for(let i=0;i<20;i++){const t=i/20*6.283;rr.push([c[0]+Math.cos(t)*.95,Y.t+c[1]+Math.sin(t)*.95])}K.paint(D,rr,.01,[238,110,52]);K.paint(D,[[.3,Y.t+.95],[1.1,Y.t+1.9],[1.6,Y.t+1.35],[2.2,Y.t+2.2],[2.9,Y.t+.95]],.02,[28,92,120]);K.text(D,D.L/2,Y.t+.62,.36,.02,'The Tide Orchestra','serif',[246,240,226],{max:2.8});K.text(D,D.L/2,Y.t+.24,.18,.02,'SOUTHBANK CENTRE','sans',[246,240,226],{max:1.8});ctx.colliders.push([...at(45.5,-7.2),1.5])}
  // leaning white masts with a ring of lamps, yellow banners
  for(const[a,b,la,lb]of[[47,-25,1.8,2],[-9.5,-28,-1.6,2]]){const y=gh(a,b),H=25,p=at(a,b),q=at(a+la,b+lb);K.selAt(a,b,'hero');K.m(MAT.PLAIN,[226,226,222]);const n=low?6:12,R=[.24,.42,.42,.3,.07],T=[0,.06,.4,.72,1],row=T.map((t,j)=>{const o=[];for(let i=0;i<=n;i++){const u=i/n*6.283,c=Math.cos(u),s=Math.sin(u);o.push(B.v(p[0]+(q[0]-p[0])*t+c*R[j],p[1]+(q[1]-p[1])*t+s*R[j],y+H*t,c,s,0,u,H*t,1/2048,1/2048,1))}return o});for(let j=0;j<4;j++)for(let i=0;i<n;i++){B.tri(row[j][i],row[j][i+1],row[j+1][i+1]);B.tri(row[j][i],row[j+1][i+1],row[j+1][i])}
    K.m(MAT.METAL,STEEL);const t=.62,cx=p[0]+(q[0]-p[0])*t,cy=p[1]+(q[1]-p[1])*t,cy0=y+H*t;for(let i=0;i<(low?6:12);i++){const m=low?6:12,u=i/m*6.283,v=(i+1)/m*6.283;K.rod([cx+Math.cos(u)*1.1,cy+Math.sin(u)*1.1,cy0],[cx+Math.cos(v)*1.1,cy+Math.sin(v)*1.1,cy0],.1);if(i%3===0)K.rod([cx,cy,cy0+.3],[cx+Math.cos(u)*1.1,cy+Math.sin(u)*1.1,cy0],.06)}
    const F=K.F(a+.5,b-.1,a+1.6,b-.1),G=K.F(a+1.6,b-.1,a+.5,b-.1);for(const f of[F,G]){K.m(MAT.PLAIN,YEL);B.panel(f,0,f.L,y+4,y+9,.02);K.text(f,f.L/2,y+4.75,.2,.035,'SOUTHBANK','sans',[24,24,26],{max:.95});K.text(f,f.L/2,y+4.48,.2,.035,'CENTRE','sans',[24,24,26],{max:.95})}K.m(MAT.METAL,STEEL);for(const h of[4,9])K.rod([...p,y+h],[...at(a+1.6,b-.1),y+h],.05);ctx.colliders.push([...p,.5])}
  // cafe tables under umbrellas before the shops
  const U=[[50,-21,[222,86,40]],[46,-22,[222,86,40]],[40,-21.5,YEL],[35.5,-22,YEL],[31.5,-21.2,YEL],[-5,-21.5,[186,26,36]],[-10,-21.5,[186,26,36]],[-14.5,-22,[186,26,36]],[-24,-21.5,[186,30,34]],[-29,-21.5,[186,30,34]]];
  for(const[a,b,c]of U){const y=gh(a,b),p=at(a,b);B.sel(p[0],p[1],'hero');K.m(MAT.PLAIN,[120,120,118]);B.lathe(p[0],p[1],[[.03,y],[.03,y+2.9]],5);const r=1.75,Q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[...at(a+u*r,b+v*r),y+2.2]),T=[...p,y+2.95];for(let i=0;i<4;i++){const A=Q[i],C=Q[(i+1)%4],m=[(A[0]+C[0])/2-p[0],(A[1]+C[1])/2-p[1]];K.m(MAT.PLAIN,c,i%2?.93:1);K.face([A,C,T],[m[0]*.3,m[1]*.3,1]);K.face([A,C,T],[-m[0]*.3,-m[1]*.3,-1],{ao:.6});K.face([A,C,[C[0],C[1],C[2]-.2],[A[0],A[1],A[2]-.2]],[m[0],m[1],0])}
    if(low)continue;B.sel(p[0],p[1],'hi');for(const[u,v]of[[-.9,-.8],[.9,.8],[-.9,.9],[1,-.8]]){const q=at(a+u,b+v);K.m(MAT.PLAIN,[196,190,178]);B.lathe(q[0],q[1],[[0,y+.72],[.36,y+.72],[.36,y+.75],[0,y+.75]],10);K.m(MAT.PLAIN,[70,70,70]);B.lathe(q[0],q[1],[[.2,y+.02],[.03,y+.05],[.03,y+.72]],6);for(const s of[-1,1]){const k=[a+u+s*.62,b+v];K.m(MAT.PLAIN,[178,140,96]);K.mass([[k[0]-.2,k[1]-.2],[k[0]+.2,k[1]-.2],[k[0]+.2,k[1]+.2],[k[0]-.2,k[1]+.2]],y+.43,y+.46,{v:1,bot:1});const o=s*.19;K.mass([[k[0]+o-.015,k[1]-.19],[k[0]+o+.015,k[1]-.19],[k[0]+o+.015,k[1]+.19],[k[0]+o-.015,k[1]+.19]],y+.46,y+.84,{v:1});for(const[g,h]of[[-.17,-.17],[.17,-.17],[.17,.17],[-.17,.17]])K.rod([...at(k[0]+g,k[1]+h),y],[...at(k[0]+g,k[1]+h),y+.44],.025,{tri:1})}}
    ctx.colliders.push([...p,1.5])}
  // rooftop name, seen from across the river
  {const F=K.F(30,bow(16)-.02,2,bow(16)-.02)}
}
