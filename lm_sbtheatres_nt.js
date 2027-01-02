// The National Theatre (Denys Lasdun, 1976): terraces like strata, two fly towers, lift towers set at 45 degrees. Plan from the map's outlines,
// levels and edges triangulated from street photographs with solved cameras (CREDITS.txt).
import{SB,MAT,Frame,glass,sign,CONC,CONL,COND,COFF,DARK,BRONZE,WHITE,STEEL,PAVE,BLACK,h1}from'./lm_sbtheatres_kit.js?v=89e9b3a4';
const Z={G:5.25,L1:11.4,L1b:9.7,F1:10.3,T2:17.05,T2b:15.3,F2:15.95,T3:23.63,T3b:21.95,F3:22.5,T4:26.95,T4b:25.3,F4:25.85,R5:29.5,R6:32.6,FL:50.1,LY:36.7,LF:33.3};
// the plans, in metres along the river (a) and away from it (b)
const L1=[[-.4,40.3],[-.2,0],[34.8,.3],[34.9,-17],[32.5,-16.9],[27.9,-21.3],[27.7,-27.5],[34.7,-27.8],[39.4,-22.8],[39.4,-20.8],[60.2,-20.2],[60.1,-16.8],[56.3,-12.8],[56.3,-8],[60,-7.2],[90.4,-7],[90.4,-5],[117.6,-4.8],[117.6,10],[8,10],[8,40.3]];
const T2=[[4.8,33.3],[5,5.9],[38.4,6.1],[41.8,2.5],[42,-13],[90.8,-12.4],[90.7,-6.6],[118.5,-6.3],[117.7,77],[47,77],[47,42],[10.6,42],[10.6,33.4]];
const T3=[[46,-12.5],[90.8,-12.4],[90.7,-6.6],[118.5,-6.3],[118,68],[100.3,68],[86,53.6],[50.8,50.6],[50.8,32.8],[46,32.7]];
const T4=[[47.5,-10.8],[90,-10.7],[90,-4.9],[116.9,-4.6],[116.5,67],[98,67],[86.5,54.8],[84,50.6],[52,50.6],[52,32.8],[47.4,32.7]];
const WORK=[[6,42],[10.6,42],[10.6,76.5],[108.4,76.9],[107.5,101.5],[107.3,110],[63,110],[54.6,109.5],[51.7,106.8],[30.5,105.3],[6.3,104.8]];
const LT=[[20.3,43.2],[44.1,43.1],[44.1,66.6],[20.3,66.6]];
const A5=[[50.8,39.4],[69.9,39.5],[69.8,50.6],[105.7,50.5],[106.1,15],[94.1,15.2],[94.4,-3.4],[61.7,-3.7],[51.3,6.7],[50.9,33.8]];
const A6=[[76.3,36.4],[90.5,36.4],[90.6,17.7],[90.8,2.1],[87.5,-1.4],[68.7,-1.3],[53.6,14.3],[53.5,32.7],[57,36.2]];
const FM=[[76.3,37],[76.3,26.3],[80.3,22],[90.5,21.4],[96.3,24.5],[96.5,35.3],[91.4,41.6],[88,37]],FR=[[72.5,41.9],[91.4,41.6],[91.4,36.4],[72.4,36.5]],FS=[[90.5,21.5],[90.6,17.7],[96.2,18],[96.3,24.6]];
const LIFT=[[[48.3,1.7],[45.8,4.3],[48.4,6.8],[50.9,4.1]],[[48.3,-3.3],[45.8,-.7],[48.4,1.7],[50.8,-.9]],[[54,-9.5],[51.5,-6.9],[54.1,-4.4],[56.6,-7.1]],[[59,-9.6],[56.5,-7],[59.1,-4.6],[61.6,-7.2]]];
const LAV=[96,82,150],TEAL=[62,176,186],PINK=[214,70,112],RED=[196,52,44],GREEN=[18,92,74];
// the wall of a storey set back under the terrace above: [a,b,kind] from corner to corner; 'g' glass, 'c' concrete, alternating along each run
function storey(K,path,y0,y1,o={}){const{B}=K,per=o.per||8.2,gl=o.gl||.52,low=K.low;let run=0;for(let i=0;i<path.length-1;i++){const F=K.F(...path[i],...path[i+1]),L=F.L,n=Math.max(1,Math.round(L/per)),w=L/n;const m=F.at(L/2,0);B.sel(m[0],m[1],'hero');
    for(let k=0;k<n;k++){const a=k*w,c=(1-gl)*w/2;const g0=a+c,g1=a+w-c;K.m(MAT.CONCRETE,CONC,.97);K.hb(F,a,g0,y0,y1);K.hb(F,g1,a+w,y0,y1);for(const[s,f]of[[g0,1],[g1,-1]])B.q(F,[s,y0,0],[s,y0,-.45],[s,y1,-.45],[s,y1,0],[f,0,0],'s',[.8,.5,.5,.8]);
      K.glaze(F,g0,g1,y0,y1,-.45,{w:o.w||1.05,rows:o.rows||[2.3,1],c:BRONZE,seed:(run++*23+(o.seed||5))&255,ty:o.ty||[2,3]});
      if(o.door&&(k+i)%o.door===0&&!low){B.sel(...F.at((g0+g1)/2,0).slice(0,2),'hi');K.m(MAT.METAL,STEEL);const q=(g0+g1)/2;for(const s of[q-1,q,q+1])B.box(F,s-.05,s+.05,y0,y0+2.25,-.45,-.3,'flr');B.box(F,q-1.05,q+1.05,y0+2.2,y0+2.32,-.45,-.3,'ftb')}}
    if(o.fin){K.m(MAT.CONCRETE,CONC);const N=Math.max(1,Math.round(L/o.fin));for(let k=0;k<=N;k++){const s=L*k/N;B.box(F,Math.max(0,s-.17),Math.min(L,s+.17),y0,y1,0,o.fd||2.2,'flr')}}}}
export function nt(ctx){
  const K=new SB(ctx,519.2,-295.8,29.2),{B}=K,low=K.low;const conc=(k=1,c=CONC)=>K.m(MAT.CONCRETE,c,k);
  const out=(A,Q)=>!(A[1]>8.5&&Q[1]>8.5&&A[0]>7&&Q[0]>7||A[0]>117&&Q[0]>117||A[1]>40&&Q[1]>40||Math.abs(A[0]-8)<.2&&Math.abs(Q[0]-8)<.2);
  const ring=(L,f)=>{const{L:Q}=K.ring(L);return Q.map((q,i)=>f(q,Q[(i+1)%Q.length])?-1:i).filter(i=>i>=0)};
  B.bake=true;
  // ---- the strata
  K.selAt(40,0,'hero');K.stratum(L1,Z.L1b,Z.L1,{open:ring(L1,out),fl:Z.F1,cof:1.9,cl:4,rail:1});
  const t2=(A,Q)=>!(A[1]>41&&Q[1]>41||A[0]>10&&A[0]<11&&Q[0]>10&&Q[0]<11&&1||A[0]<11&&Q[0]<11&&A[1]>33&&Q[1]>33);
  K.stratum(T2,Z.T2b,Z.T2,{open:ring(T2,t2),fl:Z.F2,cof:1.9,cl:6,rail:1});
  K.stratum(T3,Z.T3b,Z.T3,{fl:Z.F3,cof:1.9,rail:1});K.stratum(T4,Z.T4b,Z.T4,{fl:Z.F4,cof:1.9,cl:3});
  // half level between, in front of the upper foyers on the Lyttelton side
  K.stratum([[46.3,12.4],[51,12.4],[51,32.7],[46.3,32.7]],19.45,20.7,{fl:19.75,cof:0,rail:1});
  // ---- the ground storey and what lies under each terrace
  {const O=[...L1.slice(1,17),[118.5,-6.3],[118.5,12],[6,12],[6,42],[-.4,42]],inp=(x,y)=>{let c=false;for(let i=0,j=O.length-1;i<O.length;j=i++){const[a,b]=O[i],[p,q]=O[j];if((b>y)!==(q>y)&&x<(p-a)*(y-b)/(q-b)+a)c=!c}return c},st=2.5;K.m(MAT.SLABS,PAVE);for(let a=-2.5;a<120;a+=st)for(let b=-30;b<42;b+=st){if(![[0,0],[st,0],[0,st],[st,st],[st/2,st/2]].some(([u,v])=>inp(a+u,b+v)))continue;K.selAt(a+1,b+1,'hero');K.face([[a,b],[a+st,b],[a+st,b+st],[a,b+st]].map(q=>{const p=K.at(...q);return[...p,K.ctx.GH(...p)-.025]}),[0,0,1])}}
  const g=(p,y0,y1,o)=>storey(K,p,y0,y1,o);
  // river side and Theatre Square at street level
  g([[38.2,-19.2],[38.2,1.6],[1.6,1.6],[1.6,31]].slice(0,2),Z.G,Z.L1b,{per:6.9,gl:.8,door:2,seed:3,rows:[1,1]});
  g([[1.6,1.6],[1.6,31]],3.2,Z.L1b,{per:7.35,gl:.84,door:2,seed:9,rows:[1,1]});
  g([[38.2,1.6],[1.6,1.6]],3.9,Z.L1b,{per:7.3,gl:.84,door:3,seed:11,rows:[1,1]});
  g([[58.6,-18.6],[38.2,-19.2]],Z.G,Z.L1b,{per:6.8,gl:.86,door:3,seed:21,rows:[1,1]});
  g([[116,-1.6],[88.5,-1.8],[88.5,-3.4],[74,-3.5]],Z.G,Z.L1b,{per:7,gl:.8,seed:31,rows:[1,1]});
  g([[58.6,-8],[58.6,-18.6]],Z.G,Z.L1b,{per:10,gl:.3,seed:33});
  // first floor: foyers and the long bar front under the planted terrace
  g([[39.5,7.7],[6.6,7.7],[6.6,31]],Z.F1,Z.T2b,{per:8.2,gl:.9,w:1.35,seed:41,rows:[2.6,1],door:2});
  g([[46.4,-8.6],[46.4,2.6],[41,7.7]],Z.F1,Z.T2b,{per:8,gl:.6,seed:47,door:1});
  g([[116,-1.8],[88.3,-2],[88.3,-7.4],[46.4,-8.6]],Z.F1,Z.T2b,{per:8.4,gl:.62,seed:51,door:2});
  g([[115.5,70],[115.5,-1.8]],3.6,Z.T2b,{per:9,gl:.3,seed:57});
  // second floor, two storeys high: blades of concrete with tall glass between
  g([[50.6,-8.4],[50.6,32.7]],Z.F2,Z.T3b,{per:8.2,gl:.44,seed:61,rows:[2.3,1,2.6],ty:[2,3,3],door:2});
  g([[114.6,-2.2],[88,-2.4],[88,-8],[50.6,-8.4]],Z.F2,Z.T3b,{per:8.2,gl:.46,seed:67,rows:[2.3,1,2.6],ty:[2,3,3],door:2});
  g([[84,50],[99.5,64.6],[114.6,64.6],[114.6,-2.2]],Z.F2,Z.T3b,{per:8.6,gl:.4,seed:71,rows:[2.3,1,2.6],ty:[2,3,3]});
  // third floor: strip windows behind fins
  g([[50.3,-7.6],[50.3,32.7]],Z.F3,Z.T4b,{per:5.9,gl:.74,seed:81,fin:5.9,fd:1.7,rows:[1],ty:[3]});
  g([[113.6,-1.4],[87.4,-1.5],[87.4,-7.4],[50.3,-7.6]],Z.F3,Z.T4b,{per:5.9,gl:.74,seed:87,fin:5.9,fd:1.7,rows:[1],ty:[3]});
  g([[82,50.4],[97,64],[113.6,64],[113.6,-1.4]],Z.F3,Z.T4b,{per:5.9,gl:.74,seed:91,fin:5.9,fd:1.7,rows:[1],ty:[3]});
  // ---- above the top terrace
  K.selAt(75,20,'hero');conc();K.mass(A5,Z.F4,Z.R5,{j:[5.5,1.2]});conc();K.mass(A6,Z.R5-.2,Z.R6,{j:[5.5,1.5]});
  // the Olivier's rim is a parapet, its roof a little below
  conc();K.mass(FM,Z.R6-.2,49.3,{j:[4.8,1.25]});conc();K.mass(FR,Z.R6-.2,Z.FL,{j:[4.8,1.25]});conc();K.mass(FS,Z.R6-.2,46.9,{j:[4.8,1.25]});
  conc();K.mass([[91.5,43.2],[98,43.2],[98,50],[91.5,50]],Z.R5-.2,36.6,{j:[6.8,1.25]});conc();K.mass([[98.7,35.6],[105.4,35.6],[105.4,42.5],[98.7,42.5]],Z.R5-.2,36.6,{j:[6.8,1.25]});
  // ---- lift towers, from the ground up through every terrace, and the lower wall that joins each pair
  for(const l of LIFT){const c=l[0];K.selAt(c[0],c[1]+2.5,'hero');conc();K.mass(l,3.5,Z.LF,{j:[9,1.25]})}
  K.selAt(48,2,'hero');conc();K.mass([[46.3,1.2],[46.9,.4],[49.6,1.1],[49.6,2.4],[46.9,3.1],[46.3,2.3]],3.5,31.3,{});conc();K.mass([[55.2,-8.4],[57.8,-8.3],[57.8,-5.8],[55.2,-5.9]],3.5,31.3,{});conc();K.mass([[50.6,-7.4],[52.6,-7.6],[52.6,-6],[50.6,-6.2]],Z.F4,31.6,{});
  // ---- the Lyttelton: fly tower, its roof fanning down to the terrace, the stair head at its foot
  K.selAt(32,55,'hero');conc(1.02);K.mass(LT,Z.F2,Z.LY,{j:[4.76,1.25]});
  {const N=[[18,23.8,18.35],[44.5,23.8,18.75],[44.5,40.5,21.4],[20.5,39.6,20.75]],A=p=>[...K.at(p[0],p[1]),p[2]];K.selAt(30,35,'hero');K.m(MAT.CONCRETE,CONC,1.03);K.face(N.map(A),[0,0,1]);K.face([[20.5,39.6,20.75],[44.5,40.5,21.4],[44.5,43.1,20.9],[20.5,43.2,19.7]].map(A),[0,0,1]);
    conc(.95);for(const[p,q]of[[N[1],N[0]],[N[2],N[1]],[N[0],N[3]]]){const F=K.F(p[0],p[1],q[0],q[1]);K.face([[...K.at(p[0],p[1]),Z.F2],[...K.at(q[0],q[1]),Z.F2],A(q),A(p)],[F.nx,F.ny,0])}
    const e=K.at(20.5,39.6),f=K.at(20.5,43.2),W=K.F(20.5,39.6,20.5,43.2);K.face([[...e,Z.F2],[...f,Z.F2],[...f,19.7],[...e,20.75]],[W.nx,W.ny,0]);
    if(!low){K.selAt(30,32,'hi');K.m(MAT.CONCRETE,CONL);const n=34;for(let i=0;i<=n;i++){const t=i/n,P=(u)=>{const s=[N[0][0]+(N[1][0]-N[0][0])*t,N[0][1],N[0][2]+(N[1][2]-N[0][2])*t],z=[N[3][0]+(N[2][0]-N[3][0])*t,N[3][1]+(N[2][1]-N[3][1])*t,N[3][2]+(N[2][2]-N[3][2])*t];return[...K.at(s[0]+(z[0]-s[0])*u,s[1]+(z[1]-s[1])*u),s[2]+(z[2]-s[2])*u+.03]};K.rod(P(0),P(1),.1,{tri:1})}}}
  K.selAt(15,42,'hero');conc();K.mass([[12.7,40.2],[19.6,40.2],[19.6,44.2],[12.7,44.2]],Z.F2,22.6,{j:[4,1.25]});
  // dark recess with two concrete fins where the stage door opens on the roof
  {const F=K.F(20.25,44.2,20.25,49.6);K.selAt(20,46,'hero');K.m(MAT.PLAIN,[40,40,41]);B.panel(F,1.6,5,18.1,22,.03);conc(1.03);B.box(F,1.5,1.95,Z.F2,22.1,0,.7,'flrt');B.box(F,3.2,5.1,Z.F2,22.1,0,.28,'flrt');B.box(F,1.5,5.1,22.05,22.4,0,.7,'flrtb')}
  // ---- workshops and back stage: blockwork above a concrete plinth, one long parapet
  workshops(K,Z);
  B.bake=false;
  front(K,Z);west(K,Z);roofs(K,Z);yard(K,Z);edges(K,Z)
}
function workshops(K,Z){const{B}=K,low=K.low,conc=(k=1)=>K.m(MAT.CONCRETE,CONC,k);const BLK=[138,132,122];
  const{p}=K.ring(WORK),n=p.length,Q=K.ring(WORK).L;K.selAt(50,90,'hero');
  for(let i=0;i<n;i++){const A=Q[i],C=Q[(i+1)%n],F=K.bare([p[i],p[(i+1)%n]]);if(F.L<.1)continue;const mid=F.at(F.L/2,0);B.sel(mid[0],mid[1],'hero');const inner=A[1]>70&&A[1]<78&&C[1]>70&&C[1]<78||Math.abs(A[0]-10.6)<.1&&Math.abs(C[0]-10.6)<.1;if(inner){conc();K.hb(F,0,F.L,Z.F2,Z.T2);continue}
    const west=A[0]<7&&C[0]<7;
    if(west){ // towards the bridge: wall, shadow gap, parapet
      conc();K.hb(F,0,F.L,3,15.0);B.q(F,[0,15,0],[F.L,15,0],[F.L,15,-.7],[0,15,-.7],[0,1,0],'t');K.m(MAT.PLAIN,DARK);B.panel(F,0,F.L,15,15.45,-.7);conc();B.q(F,[0,15.45,0],[F.L,15.45,0],[F.L,15.45,-.7],[0,15.45,-.7],[0,-1,0],'t',[.5,.5,.4,.4]);K.hb(F,0,F.L,15.45,Z.T2);K.joints(F,0,F.L,15.45,Z.T2,4.8,2);K.joints(F,0,F.L,3.5,15,4.8,1.2)}
    else if(A[1]>103||C[1]>103){ // Upper Ground: blockwork, concrete band, strip windows
      K.m(MAT.BRICK,BLK);B.panel(F,0,F.L,7.8,16.55);conc();K.hb(F,0,F.L,16.55,Z.T2-.2);conc(.97);B.box(F,0,F.L,6.75,7.8,-.02,.06,'fb');conc(.9);K.hb(F,0,F.L,3,5.6);B.q(F,[0,5.6,0],[F.L,5.6,0],[F.L,5.6,-.4],[0,5.6,-.4],[0,1,0],'t');
      const m=Math.max(1,Math.round(F.L/9.6)),w=F.L/m;for(let k=0;k<m;k++){const a=k*w,c=.55;conc(.92);K.hb(F,a,a+c,5.6,6.75);K.hb(F,a+w-c,a+w,5.6,6.75);for(const[s,f]of[[a+c,1],[a+w-c,-1]])B.q(F,[s,5.6,0],[s,5.6,-.4],[s,6.75,-.4],[s,6.75,0],[f,0,0],'s',[.7,.5,.5,.7]);K.glaze(F,a+c,a+w-c,5.6,6.75,-.4,{w:2.1,c:[60,62,62],seed:k*17+i*5,ty:[3]})}
      if(!low){B.sel(mid[0],mid[1],'hi');K.m(MAT.PLAIN,[62,58,54]);for(let k=1;k<m;k++)B.box(F,k*w-.02,k*w+.02,7.8,16.55,0,.006,'f')}}
    else{conc();K.hb(F,0,F.L,3,Z.T2)}
    if(!low){B.sel(mid[0],mid[1],'hi');K.tube(F,.1,F.L-.1,Z.T2+.55,-.25,.045,[Z.T2],WHITE,{mid:[Z.T2+.28]})}}
  // wall closing the east foyers off from the yard
  K.selAt(112,76,'hero');conc();K.mass([[107.8,76.1],[115,76.1],[115,68.5],[115.8,68.5],[115.8,76.7],[107.8,76.7]],3,Z.T2b+.1,{top:0,j:[4.8,1.25]});
  // roof and back of the parapet
  K.selAt(30,60,'hero');K.m(MAT.ASPHALT,[120,118,114]);K.flat(K.ring([[10.5,41.9],[47.1,41.9],[47.1,77],[10.5,77]]).p,Z.F2-.01);K.m(MAT.SLABS,PAVE);K.selAt(8,38,'hero');K.flat(K.ring([[4.8,33.2],[10.7,33.2],[10.7,42.1],[4.8,42.1]]).p,Z.F1);K.apron(4.9,122,-1,125,low?12:6,(a,b)=>a>12&&a<98&&b>12&&b<96);
  K.selAt(60,90,'hero');K.m(MAT.ASPHALT,[120,118,114]);K.flat(p,Z.F2);const I=K.ring(K.inset(WORK,.4)).p;conc(.95);for(let i=0;i<n;i++){const F=K.bare([I[(i+1)%n],I[i]]);if(F.L>.05)K.hb(F,0,F.L,Z.F2,Z.T2)}
  {let k0=0,bd=1e9;I.forEach((q,k)=>{const d=Math.hypot(q[0]-p[0][0],q[1]-p[0][1]);if(d<bd){bd=d;k0=k}});K.m(MAT.CONCRETE,CONL);for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],c=I[(i+1+k0)%n],d=I[(i+k0)%n];K.face([[...a,Z.T2],[...b,Z.T2],[...c,Z.T2],[...d,Z.T2]],[0,0,1])}}
  // the scene dock: black doors with the two letters in stencil
  {const F=K.F(25.6,105.15,15.6,104.95),f=K.bare([K.at(15.6,104.97),K.at(25.6,105.17)]);const D=f.ny*(K.at(20,110)[1]-K.at(20,105)[1])+f.nx*(K.at(20,110)[0]-K.at(20,105)[0])>0?f:F;K.selAt(20,105,'hero');conc();B.box(D,0,10,3,10.3,0,.35,'flrt');K.m(MAT.PLAIN,[26,26,28]);B.panel(D,.7,9.3,3,9.6,.36);conc(.9);K.m(MAT.PLAIN,[20,20,21]);B.panel(D,4.96,5.04,3.9,9.6,.372);
    const W=[206,206,202],g=Z=>Z,N=[[1.1,4.3],[2.9,4.3],[2.55,4.8],[2.45,7.2],[2.2,6.9],[1.95,6.6],[1.75,5]],N2=[[1.5,9.1],[3.1,9.1],[5,4.5],[3.9,4.5]],N3=[[4.1,9.1],[5,9.1],[4.85,8.4],[4.35,7.6],[4.0,7.3],[4.05,8.5]];
    K.selAt(20,106,'hero');for(const q of[N,N2,N3])K.paint(D,q,.38,W);K.paint(D,[[6.05,4.3],[8.05,4.3],[7.6,4.9],[7.5,9.1],[6.6,9.1],[6.5,4.9]],.38,W);K.paint(D,[[5.15,9.1],[6.3,9.1],[6.3,8.7],[5.9,8.3],[5.6,7.6],[5.2,7.3]],.38,W);K.paint(D,[[7.8,9.1],[8.95,9.1],[8.9,7.3],[8.5,7.6],[8.2,8.3],[7.8,8.7]],.38,W)}
  // the small windows cut at an angle high in the blockwork
  if(!low)for(const a of[29,35]){const F=K.bare([K.at(a-1.2,105.28),K.at(a+1.2,105.31)]);const s=F.ny*(K.at(a,120)[1]-K.at(a,105)[1])>0?F:K.bare([K.at(a+1.2,105.31),K.at(a-1.2,105.28)]);K.selAt(a,106,'hi');K.m(MAT.PLAIN,[44,42,40]);K.paint(s,[[.2,11.7],[1.1,11.7],[1.3,12.5],[2.3,12.6],[2.3,12.85],[.2,12.85]],.03,[44,42,40])}
  // the Max Rayne Centre: a raised glass box screened by fins
  {const L=[[61,109.9],[107.2,110],[107,123.2],[62.6,121.9],[61,120.4]],y0=7,y1=19.1;K.selAt(85,118,'hero');K.m(MAT.PLAIN,[70,68,70]);const fs=K.mass(L,y0,y0+.5,{top:0,bot:1,v:1});K.m(MAT.PLAIN,[190,184,186]);K.mass(K.inset(L,.5),y1-.5,y1,{v:1});K.m(MAT.PLAIN,[190,184,186]);K.mass(L,y0+.05,y0+.5,{v:1});
    const R=K.ring(L).p,IN=K.ring(K.inset(L,1)).p;for(let i=0;i<R.length;i++){const F=K.bare([R[i],R[(i+1)%R.length]]);const a=R[i],c=R[(i+1)%R.length],m=F.at(F.L/2,0);const bm=(m[0]-K.ox)*K.sn-(m[1]-K.oy)*K.cs;if(bm<111){B.sel(m[0],m[1],'hero');K.m(MAT.PLAIN,[190,184,186]);B.panel(F,0,F.L,y0,y1);continue}B.sel(m[0],m[1],'hero');const N=low?4:3;const rows=[1,1,1];K.glaze(F,.3,F.L-.3,y0+.5,y1-.5,-.9,{w:1.5,rows,c:[70,66,70],seed:91+i*7,ty:[2,2,2]});K.m(MAT.PLAIN,[120,112,116]);for(const y of[11.2,15.2])B.box(F,.2,F.L-.2,y-.2,y+.2,-.9,-.35,'ftb');
      B.sel(m[0],m[1],low?'hero':'hero');K.m(MAT.METAL,Object.assign([206,196,206],{mt:.35}));const k=Math.round(F.L/(low?2.2:.75));for(let j=0;j<=k;j++){const s=F.L*j/k,d=j%2?[196,182,198]:[176,160,182];K.m(MAT.PLAIN,d);B.box(F,Math.max(0,s-.05),Math.min(F.L,s+.05),y0+.1,y1,-.3,.16,'flr')}
      if(F.L>20){K.text(F,F.L*.5,y1-.72,.62,.19,'THE MAX RAYNE CENTRE','sans',[236,232,238])}}
    K.m(MAT.PLAIN,DARK);K.selAt(85,118,'hero');K.mass(K.inset(L,2.6),3,y0,{top:0,v:1});for(let a=64;a<107;a+=7)K.pier(a,121,.5,.5,3,y0,0)}
}
// river front: letters, struts, landings, banners, statue
function front(K,Z){const{B}=K,low=K.low,conc=(k=1)=>K.m(MAT.CONCRETE,CONC,k);
  {const F=K.F(60.2,-20.2,39.4,-20.8);K.selAt(50,-20,'hero');K.planks(F,0,F.L,Z.L1b,Z.L1,0,CONL,3);K.text(F,F.L-11.3,10.5,1.25,.14,'National Theatre','sans',[246,244,250],{left:1,max:9.4});B.emis=0;
    const W=K.F(34.9,-17,34.8,.3);K.selAt(34,-8,'hero');K.text(W,3.2,10.5,.95,.1,'National Theatre','serif',[72,68,62])}
  // raking struts carry the big cantilever
  for(const[a,t]of[[76,-3],[82.5,-3],[88.2,-3]]){const P=(x,y,h)=>[...K.at(x,y),h],w=.42;K.selAt(a,-9,'hero');conc(1.02);const b0=-5.2,b1=-11.6,y0=Z.G-.3,y1=Z.T2b+.05,d=.95;const c=[[a-w,a+w]];
    K.face([P(a-w,b0-d,y0),P(a+w,b0-d,y0),P(a+w+t,b1-d,y1),P(a-w+t,b1-d,y1)],[0,0,-1].map((v,i)=>i<2?(K.at(0,-1)[i]-K.at(0,0)[i]):-.4));K.face([P(a-w,b0+d,y0),P(a+w,b0+d,y0),P(a+w+t,b1+d,y1),P(a-w+t,b1+d,y1)],[K.at(0,1)[0]-K.at(0,0)[0],K.at(0,1)[1]-K.at(0,0)[1],.4]);
    for(const s of[-1,1])K.face([P(a+w*s,b0-d,y0),P(a+w*s,b0+d,y0),P(a+w*s+t,b1+d,y1),P(a+w*s+t,b1-d,y1)],[K.cs*s,K.sn*s,0])}
  // the open stair with its landings, two to a floor
  for(const[a0,a1,b0,b1,y]of[[61,65.5,-15.5,-8.4,8.35],[65.5,71,-13.6,-8.4,8.35],[62.5,66,-14,-8.4,12.6],[67.5,71.5,-12.6,-8.4,12.6]]){const L=[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];K.selAt((a0+a1)/2,b0,'hero');conc(1.03);K.mass(L,y-.75,y,{bot:1});K.railing(a1-.1,b0+.1,a0+.1,b0+.1,y,{st:1.4});K.railing(a0+.1,b0+.1,a0+.1,b1,y,{st:1.6});K.railing(a1-.1,b1,a1-.1,b0+.1,y,{st:1.6})}
  for(const a of[61.2,66,71.4]){K.selAt(a,-9,'hero');conc();K.mass([[a-.2,-10.6],[a+.2,-10.6],[a+.2,-7],[a-.2,-7]],3.6,Z.T2b,{top:0})}
  K.flight(70.5,-13,Z.G,62.5,-13,8.35,1.5,{rail:[.1,1.4]});K.flight(63,-10.3,8.35,70,-10.3,12.6,1.4,{rail:[.1]});
  // the stair from the walk up to the first terrace, in the prow
  K.flight(27.9,-25.9,Z.G,34.4,-25.9,Z.F1,2.4,{solid:3.2,par:[[-.2,1],[2.4,1]]});
  // soffit lamps
  if(!low){B.emis=150;for(let a=41;a<60;a+=3)for(const b of[-17,-14.5]){K.selAt(a,b,'hi');K.m(MAT.PLAIN,[255,236,200]);const c=K.at(a,b);K.flat([[c[0]-.1,c[1]-.1],[c[0]+.1,c[1]-.1],[c[0]+.1,c[1]+.1],[c[0]-.1,c[1]+.1]],Z.L1b-.305,-1)}B.emis=0}
  for(let a=42;a<60;a+=6)K.ctx.glow.push([...K.at(a,-16),Z.L1b-.6,.7]);for(let a=52;a<112;a+=9)K.ctx.glow.push([...K.at(a,-7),Z.T3b-1.5,.6]);for(let b=8;b<32;b+=6)K.ctx.glow.push([...K.at(4,b),Z.L1b-.7,.6]);
  // banners on steel masts along the walk
  const ban=[[22,-25,TEAL],[30,-30,LAV],[43,-25.5,TEAL],[52,-25,LAV],[62,-24,PINK],[74,-21,TEAL],[86,-20,LAV],[98,-18,TEAL]];for(const[a,b,c]of ban){const y=K.ctx.GH(...K.at(a,b)),p=K.at(a,b);B.sel(p[0],p[1],low?'hero':'hero');K.m(MAT.METAL,STEEL);B.lathe(p[0],p[1],[[.13,y-.1],[.11,y+9.3],[0,y+9.34]],8);for(const[u,v]of[[1,1],[-1,-1]]){const F=K.F(a,b+.18*u,a,b+1.33*u);for(const G of[K.F(a+.03,b+.2,a+.03,b+1.35),K.F(a-.03,b+1.35,a-.03,b+.2)].slice(u>0?0:1,u>0?1:2)){K.m(MAT.PLAIN,c);B.panel(G,0,G.L,y+3.4,y+9);if(!low){K.text(G,G.L/2,y+4.35,.34,.012,'National','sans',[240,240,244],{max:1});K.text(G,G.L/2,y+4.05,.34,.012,'Theatre','sans',[240,240,244],{max:1})}}}K.m(MAT.METAL,STEEL);for(const h of[3.35,9.05])K.rod([...p,y+h],[...K.at(a,b+1.4),y+h],.05);K.ctx.colliders.push([...p,.2])}
}
const rnd=h1;
// Theatre Square side: awnings, planting, the stair with its half-round wall, the box office band of letters
function west(K,Z){const{B}=K,low=K.low,conc=(k=1,c=CONC)=>K.m(MAT.CONCRETE,c,k);
  const F=K.F(5,5.9,4.8,33.3);K.selAt(5,20,'hero');K.text(F,F.L-3.4,16.55,.42,.05,'National Theatre','serif',[96,90,80],{max:2.3});
  K.m(MAT.PLAIN,[196,206,196]);B.box(F,.2,25.3,15.12,15.3,-.1,.06,'fbt');K.planks(F,0,F.L,Z.T2b,Z.T2,0,CONC,5);
  // green awnings
  for(const s of[1.2,9.6]){const w=6.4,q=(u,d,y)=>{const p=F.at(s+u,d);return[p[0],p[1],y]};K.m(MAT.PLAIN,GREEN);K.face([q(0,.05,15.1),q(w,.05,15.1),q(w,1.9,14.25),q(0,1.9,14.25)],[0,0,1]);K.face([q(0,.05,15.08),q(w,.05,15.08),q(w,1.9,14.23),q(0,1.9,14.23)],[0,0,-1],{ao:.7});K.m(MAT.PLAIN,[228,230,224]);K.face([q(0,1.9,14.05),q(w,1.9,14.05),q(w,1.9,14.26),q(0,1.9,14.26)],[F.nx,F.ny,0]);K.face([q(w,1.89,14.05),q(0,1.89,14.05),q(0,1.89,14.26),q(w,1.89,14.26)],[-F.nx,-F.ny,0])}
  // return wall at the stair, the flight to the planted terrace and the round wall below it
  conc();K.mass([[4.8,31.3],[9,31.3],[9,33.3],[4.8,33.3]],Z.F1,Z.T2b,{top:0});
  K.flight(5.2,33.6,13.95,10.6,33.6,Z.F2,-1.5,{th:.3});
  {const c=K.at(5.1,35.35),n=low?8:16,P=[];for(let i=0;i<=n;i++){const t=Math.PI*(i/n);P.push([5.1-Math.sin(t)*2.15,35.35-Math.cos(t)*2.15])}const W=K.P(P),f=K.bare(W),g=K.bare(K.P(P.map(p=>[5.1+(p[0]-5.1)*.88,35.35+(p[1]-35.35)*.88]).reverse()));const s=f.nx*(K.at(0,35)[0]-K.at(5,35)[0])+f.ny*(K.at(0,35)[1]-K.at(5,35)[1])>0;const U=s?f:K.bare([...W].reverse()),V=s?g:K.bare(K.P(P.map(p=>[5.1+(p[0]-5.1)*.88,35.35+(p[1]-35.35)*.88])));B.sel(c[0],c[1],'hero');conc(1.03);K.hb(U,0,U.L,13.9,15.85);conc(.95);K.hb(V,0,V.L,13.9,15.85);K.m(MAT.CONCRETE,CONL);K.flat([...W,...K.P(P.map(p=>[5.1+(p[0]-5.1)*.88,35.35+(p[1]-35.35)*.88]).reverse())],15.85);K.m(MAT.CONCRETE,COFF);K.flat(W,13.9,-1);K.m(MAT.SLABS,PAVE);K.flat(W,13.95)}
  conc();K.mass([[5.1,37.4],[10.6,37.4],[10.6,42],[5.1,42]],Z.F1,Z.T2,{});K.flight(5.3,37.2,Z.F1,10.2,37.2,13.95,-1.5,{th:.3,rail:[0]});
  // flight from Theatre Square up to the first terrace, solid balustrades
  {const g=K.ctx.GH(...K.at(-4,38));K.flight(-2.6,20,g,-2.6,34,Z.F1,-2,{solid:2.6,par:[[-2.2,-1],[0,1]]});conc();K.mass([[-4.8,34],[-.4,34],[-.4,40.3],[-4.8,40.3]],2.6,Z.F1,{});K.selAt(-3,37,'hero');const W=K.F(-4.8,34,-4.8,40.3),S=K.F(-4.8,40.3,-.4,40.3);conc();for(const f of[W,S]){B.box(f,0,f.L,Z.F1,Z.L1,-.3,0,'flrt');B.q(f,[0,Z.F1,-.3],[f.L,Z.F1,-.3],[f.L,Z.L1,-.3],[0,Z.L1,-.3],[0,0,-1])}}
  // planting: long grasses on the big terrace, boxes along the lower one
  grass(K,[[7.2,8.2],[17,8.2],[17,22.8],[7.2,31]],Z.F2+.35,1.15,1);grass(K,[[19,9],[38,9],[41,7],[44,10],[44,22.6],[19,22.6]],Z.F2+.35,1.1,2);
  grass(K,[[1,1.1],[33,1.3],[33,2.4],[1,2.2]],Z.F1+.55,.75,3);
  K.selAt(12,15,'hero');conc(.95);for(const q of[[[7,8],[17.2,8],[17.2,23],[7,31.3]],[[18.8,8.8],[38.2,8.8],[41.2,6.8],[44.2,9.8],[44.2,22.9],[18.8,22.9]]])K.mass(q,Z.F2,Z.F2+.4,{});conc(.95);K.mass([[.8,.9],[33.2,1.1],[33.2,2.6],[.8,2.4]],Z.F1,Z.F1+.6,{})
}
// tufts of long grass: crossed leaning blades, denser near
export function grass(K,L,y,h,seed){const{B}=K,low=K.low;const xs=L.map(p=>p[0]),ys=L.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);const inp=(x,y)=>{let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const[a,b]=L[i],[p,q]=L[j];if((b>y)!==(q>y)&&x<(p-a)*(y-b)/(q-b)+a)c=!c}return c};
  K.selAt((x0+x1)/2,(y0+y1)/2,'hero');K.m(MAT.GRASS,[104,112,62]);K.flat(K.ring(L).p,y+.05);const st=low?1.5:.72;let i=0;
  for(let a=x0+st/2;a<x1;a+=st)for(let b=y0+st/2;b<y1;b+=st){i++;const u=a+(h1(i,seed)-.5)*st,v=b+(h1(i,seed+9)-.5)*st;if(!inp(u,v))continue;const H=h*(.55+.7*h1(i,seed+4)),w=low?.9:.5,t=h1(i,seed+2)*3.14,c=h1(i,seed+7);K.m(MAT.GRASS,c<.6?[118,122,66]:c<.85?[150,140,84]:[96,112,58]);for(const q of low?[t]:[t,t+1.57]){const dx=Math.cos(q)*w/2,dy=Math.sin(q)*w/2,A=K.at(u-dx,v-dy),C=K.at(u+dx,v+dy),lx=(h1(i,3)-.5)*.3,ly=(h1(i,5)-.5)*.3;for(const s of[1,-1]){const n=[(C[1]-A[1])*s,-(C[0]-A[0])*s],l=Math.hypot(...n)||1;const I=[[...A,y],[...C,y],[C[0]*.72+A[0]*.28+lx,C[1]*.72+A[1]*.28+ly,y+H],[A[0]*.72+C[0]*.28+lx,A[1]*.72+C[1]*.28+ly,y+H*.9]].map((p,k)=>B.v(p[0],p[1],p[2],n[0]/l*.4,n[1]/l*.4,.9,k*.2,p[2],1/2048,1/2048,k<2?.55:1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}}}
// plant, glass pyramids and lanterns on the workshop roof
function roofs(K,Z){const{B}=K,low=K.low;
  for(const[a,b,w]of[[94,83,7],[103,84,7],[94,92,7],[103,93,7]]){const y=Z.F2+.5,t=y+4.6,c=K.at(a,b);K.selAt(a,b,'hero');K.m(MAT.PLAIN,[200,200,196]);K.mass([[a-w/2,b-w/2],[a+w/2,b-w/2],[a+w/2,b+w/2],[a-w/2,b+w/2]],Z.F2,y,{v:1});const q=[[a-w/2,b-w/2],[a+w/2,b-w/2],[a+w/2,b+w/2],[a-w/2,b+w/2]];for(let i=0;i<4;i++){const A=K.at(...q[i]),C=K.at(...q[(i+1)%4]),m=K.at((q[i][0]+q[(i+1)%4][0])/2-a+a,(q[i][1]+q[(i+1)%4][1])/2);K.m(MAT.PLAIN,i%2?[214,216,214]:[196,200,200]);K.face([[...A,y],[...C,y],[...c,t]],[m[0]-c[0],m[1]-c[1],1]);if(!low){K.m(MAT.PLAIN,WHITE);K.rod([...A,y],[...c,t],.1,{tri:1});for(let k=1;k<5;k++){const u=k/5;K.rod([A[0]+(C[0]-A[0])*u,A[1]+(C[1]-A[1])*u,y],[...c,t],.045,{tri:1})}for(let k=1;k<4;k++){const u=k/4;K.rod([A[0]+(c[0]-A[0])*u,A[1]+(c[1]-A[1])*u,y+(t-y)*u+.02],[C[0]+(c[0]-C[0])*u,C[1]+(c[1]-C[1])*u,y+(t-y)*u+.02],.045,{tri:1})}}}}
  for(const[a,b,w,d,h,c]of[[20,90,9,6,1.7,[150,150,146]],[38,88,12,5,2.2,[160,160,156]],[55,94,8,7,1.6,[140,140,138]],[75,92,14,8,2.6,[168,168,164]],[30,72,14,3,1.3,[150,148,142]],[60,64,11,8,2.6,[150,148,142]],[74,60,8,6,1.8,[120,122,124]],[110,30,4,10,1.2,[150,150,146]]]){K.selAt(a,b,'hero');K.m(MAT.PLAIN,c);K.mass([[a-w/2,b-d/2],[a+w/2,b-d/2],[a+w/2,b+d/2],[a-w/2,b+d/2]],b<50?Z.R5-.3:Z.F2,(b<50?Z.R5:Z.F2)+h,{v:1});if(!low){K.selAt(a,b,'hi');K.m(MAT.PLAIN,c,.8);for(const F of[K.F(a+w/2,b-d/2,a-w/2,b-d/2),K.F(a-w/2,b+d/2,a+w/2,b+d/2)])for(let y=.35;y<h-.2;y+=.22)B.box(F,.3,F.L-.3,(b<50?Z.R5:Z.F2)+y,(b<50?Z.R5:Z.F2)+y+.08,0,.05,'ftb')}}
  // white louvres in the back of the Olivier tower, lightning rods and rail on its top
  {const F=K.F(72.45,41.95,91.4,41.65);K.selAt(80,42,'hero');K.m(MAT.PLAIN,[222,222,218]);for(let y=34.5;y<45.5;y+=low?1.6:.8)B.box(F,.2,1.3,y,y+.36,0,.14,'flrtb');
    const S=K.F(91.5,50,98,50);K.m(MAT.PLAIN,[52,52,52]);for(let i=0;i<5;i++)B.panel(S,1+i*.95,1.5+i*.95,31.2,34,.02)}
  if(!low){for(const[a,b]of[[30,47],[38,62],[24,60]]){K.selAt(a,b,'hi');K.m(MAT.PLAIN,[120,120,118]);K.rod([...K.at(a,b),Z.LY],[...K.at(a,b),Z.LY+2.4],.06)}for(const[a,b]of[[74,39],[86,39],[90,40]]){K.selAt(a,b,'hi');K.m(MAT.PLAIN,[160,160,156]);K.mass([[a-1.4,b-.7],[a+1.4,b-.7],[a+1.4,b+.7],[a-1.4,b+.7]],Z.FL,Z.FL+.8,{v:1});K.rod([...K.at(a,b),Z.FL],[...K.at(a,b),Z.FL+3],.05)}}
}
// terrace furniture, the walls of rough granite and the two seated figures on the walk
function yard(K,Z){const{B}=K,low=K.low;const gh=(a,b)=>K.ctx.GH(...K.at(a,b));
  // low curved seat-wall of hewn granite, battered on both faces
  for(const[t0,t1,h0,h1]of[[-58,38,1.35,1.0],[70,128,.8,1.15],[161,206,1.0,.8],[222,243,.8,.8]]){const n=Math.max(2,Math.round((t1-t0)/(low?14:5.5))),P=[];for(let i=0;i<=n;i++){const t=(t0+(t1-t0)*i/n)*Math.PI/180;P.push([19.6+Math.cos(t)*7.7,-34.9+Math.sin(t)*7.7])}const S=(i,u,h)=>{const x=[(P[i][0]-19.6)/7.7,(P[i][1]+34.9)/7.7],y=gh(...P[i]);return[...K.at(P[i][0]+x[0]*u,P[i][1]+x[1]*u),y+h]};K.selAt(...P[0],'hero');const hh=j=>h0+(h1-h0)*j/n,sd=Math.round(t0+90);
    for(let i=0;i<n;i++){for(const s of[1,-1]){const d=K.at(P[i][0]+(P[i][0]-19.6)*s,P[i][1]+(P[i][1]+34.9)*s),o=K.at(...P[i]);const mid=.5+.16*(rnd(i,sd)-.5);for(const[u0,v0,u1,v1,q]of[[.6,-.1,.43,mid,0],[.43,mid,.24,9,1]]){K.m(MAT.GRANITE,[150,142,128],.88+.2*rnd(i*3+q,sd+s));const t=v1===9;K.face([S(i,u0*s,v0),S(i+1,u0*s,v0),S(i+1,u1*s,t?hh(i+1):v1),S(i,u1*s,t?hh(i):v1)],[d[0]-o[0],d[1]-o[1],.25])}
        if(!low){K.selAt(...P[i],'hi');K.m(MAT.PLAIN,[64,58,50]);if(i)K.rod(S(i,.605*s,0),S(i,.435*s,mid),.022,{tri:1});if(i%2)K.rod(S(i,.435*s,mid),S(i,.245*s,hh(i)),.022,{tri:1});K.rod(S(i,.435*s,mid),S(i+1,.435*s,mid),.022,{tri:1});K.selAt(...P[0],'hero')}}
      K.m(MAT.GRANITE,[158,150,136],.9+.2*rnd(i,sd));K.face([S(i,-.24,hh(i)),S(i,.24,hh(i)),S(i+1,.24,hh(i+1)),S(i+1,-.24,hh(i+1))],[0,0,1]);K.ctx.colliders.push(['w',...K.at(...P[i]),...K.at(...P[i+1])])}
    for(const i of[0,n]){const q=P[i?n-1:1],o=K.at(...P[i]),e=K.at(...q);K.m(MAT.GRANITE,[150,142,128]);K.face([S(i,-.6,-.1),S(i,.6,-.1),S(i,.43,.5),S(i,.24,hh(i)),S(i,-.24,hh(i)),S(i,-.43,.5)],[o[0]-e[0],o[1]-e[1],0])}}
  // London Pride: two seated women in bronze, made here as plain masses
  {const a=44,b=-29,y=gh(a,b);K.selAt(a,b,'hero');K.m(MAT.SLABS,[150,146,138]);K.mass([[a-1.6,b-1.3],[a+1.6,b-1.3],[a+1.6,b+1.3],[a-1.6,b+1.3]],y-.1,y+.14,{v:1});const BR=Object.assign([46,42,36],{mt:.45});K.m(MAT.METAL,BR);K.mass([[a-.95,b-.5],[a+.95,b-.5],[a+.95,b+.5],[a-.95,b+.5]],y+.14,y+.72,{v:1});
    for(const s of[-1,1]){const P=(u,v,h)=>[...K.at(a+u*.45*s+.0,b+v),y+h],c=P(1,0,0);const el=(u,v,h,r,H,n=low?6:10)=>{const q=K.at(a+u*s,b+v);B.lathe(q[0],q[1],[[0,y+h],[r*.72,y+h+H*.12],[r,y+h+H*.35],[r*.94,y+h+H*.6],[r*.6,y+h+H*.88],[0,y+h+H]],n)};el(.48,.1,.66,.3,.5);el(.48,.12,.98,.25,.62);el(.48,.1,1.42,.3,.3);el(.48,.06,1.62,.09,.3);el(.48,.02,1.76,.135,.34);
      const R=(p,q,w)=>K.rod(P(...p),P(...q),w);const o=.48/.45;R([o-.2,-.05,.86],[o-.25,-.72,.92],.21);R([o+.25,-.05,.86],[o+.2,-.75,.86],.21);R([o-.25,-.72,.92],[o-.1,-.86,.16],.15);R([o+.2,-.75,.86],[o+.25,-.8,.16],.15);R([o-.62,.06,1.58],[o-.7,-.1,1.16],.11);R([o-.7,-.1,1.16],[o-.15,-.6,1.02],.1);R([o+.62,.06,1.58],[o+.72,.02,1.14],.11);R([o+.72,.02,1.14],[o+.25,-.5,1.02],.1)}
    K.ctx.colliders.push([...K.at(a,b),1.3])}
  // tables, umbrellas on the river terrace
  const umb=[[2,-6,[206,120,140]],[7,-9,[120,160,190]],[12,-6,[206,120,140]],[17,-10,[226,222,212]],[22,-6.5,[120,160,190]],[27,-9.5,[206,120,140]]];for(const[a,b,c]of umb){const y=gh(a,b),p=K.at(a,b);B.sel(p[0],p[1],'hero');K.m(MAT.PLAIN,[180,180,176]);B.lathe(p[0],p[1],[[.035,y],[.035,y+2.5]],5);K.m(MAT.PLAIN,c);const n=8;for(let i=0;i<n;i++){const t=i/n*6.283,u=(i+1)/n*6.283,A=[p[0]+Math.cos(t)*1.5,p[1]+Math.sin(t)*1.5,y+2.05],C=[p[0]+Math.cos(u)*1.5,p[1]+Math.sin(u)*1.5,y+2.05],T=[p[0],p[1],y+2.62];K.m(MAT.PLAIN,c,i%2?.94:1);K.face([A,C,T],[Math.cos((t+u)/2)*.4,Math.sin((t+u)/2)*.4,1]);K.face([A,C,T],[-Math.cos((t+u)/2)*.4,-Math.sin((t+u)/2)*.4,-1],{ao:.6})}
    B.sel(p[0],p[1],low?'hero':'hi');K.m(MAT.PLAIN,[96,72,52]);K.mass([[a-.9,b-.38],[a+.9,b-.38],[a+.9,b+.38],[a-.9,b+.38]],y+.7,y+.75,{v:1,bot:1});for(const s of[-.72,.72]){K.mass([[a-.9,b+s-.14],[a+.9,b+s-.14],[a+.9,b+s+.14],[a-.9,b+s+.14]],y+.42,y+.46,{v:1,bot:1});}for(const u of[-.7,.7]){K.rod([...K.at(a+u,b-.75),y],[...K.at(a+u,b+.2),y+.7],.06);K.rod([...K.at(a+u,b+.75),y],[...K.at(a+u,b-.2),y+.7],.06)}K.ctx.colliders.push([...p,.9])}
}
function edges(K,Z){ // what stops a walker: the walls at street level
  for(const[p,q]of[[[38.2,-19.2],[38.2,1.6]],[[38.2,1.6],[1.6,1.6]],[[1.6,1.6],[1.6,31]],[[1.6,31],[1.6,42]],[[1.6,42],[6,42]],[[6,42],[6.3,104.8]],[[6.3,104.8],[30.5,105.3]],[[30.5,105.3],[33,107]],[[33,107],[54.6,109.5]],[[54.6,109.5],[64,112]],[[64,112],[64,119.5]],[[64,119.5],[105,120.5]],[[105,120.5],[107.5,101.5]],[[107.5,101.5],[108.4,76.9]],[[108.4,76.9],[115.5,76]],[[115.5,76],[115.5,-1.8]],[[115.5,-1.8],[88.5,-1.8]],[[88.5,-3.4],[60,-7]],[[60,-7],[58.6,-18.6]],[[58.6,-18.6],[38.2,-19.2]],[[-2.6,20],[-2.6,40.3]],[[-4.8,20],[-4.8,40.3]],[[-4.8,40.3],[0,42]],[[-4.8,20],[-2.6,20]]])K.wallc(...p,...q)
}
