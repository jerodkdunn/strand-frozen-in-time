// Two kings of men outside the Palace of Westminster: Marochetti's Richard the Lionheart in Old Palace Yard and
// Thornycroft's Oliver Cromwell with his lion in the garden before Westminster Hall.
import{Frame,MAT}from'./builder.js?v=3d391b97';import{sign}from'./facade.js?v=3d391b97';
const R=Math.PI/180;
const RI={x:-204.17,y:-1184.44,hd:187.5},CR={x:-223.49,y:-1106.12,hd:281};
const BRONZE=[[.024,.024,.025,.42],[.046,.052,.052,.24],0,220],DARK=[[.020,.020,.021,.44],[.044,.052,.050,.26],0,220];
// (u,v): u to the statue's right, v forward
const axes=o=>{const a=o.hd*R,f=[Math.sin(a),Math.cos(a)],r=[f[1],-f[0]];return(u,v)=>[o.x+r[0]*u+f[0]*v,o.y+r[1]*u+f[1]*v]};
// a stack of closed rings [height,points,colour?] with the same count of points, skinned with crisp faces
// (o.grain: big plain blocks; the picture of granite has joints every metre, so its coordinates are folded back and forth between them)
const FX=.94,FY=.57,fold=(t,w)=>{const q=((t%(2*w))+2*w)%(2*w);return q>w?2*w-q:q};
function loft(B,W,g,rows,o={}){const n=rows[0][1].length;let run=0;
  for(let j=0;j<rows.length-1;j++){const[h0,P0]=rows[j],[h1,P1,c]=rows[j+1];if(c)B.c=c;run=0;
    for(let i=0;i<n;i++){const k=(i+1)%n,q=[[P0[i],h0],[P0[k],h0],[P1[k],h1],[P1[i],h1]].map(([p,h])=>{const m=W(p[0],p[1]);return[m[0],m[1],g+h]}),e=[q[1][0]-q[0][0],q[1][1]-q[0][1]],e2=[q[2][0]-q[3][0],q[2][1]-q[3][1]],L=Math.max(Math.hypot(...e),Math.hypot(...e2));
      if(L<.002)continue;const d=[(q[2][0]+q[3][0]-q[0][0]-q[1][0])/2,(q[2][1]+q[3][1]-q[0][1]-q[1][1])/2,h1-h0],t=Math.hypot(...e)>Math.hypot(...e2)?e:e2;let N=[t[1]*d[2],-t[0]*d[2],t[0]*d[1]-t[1]*d[0]];const l=Math.hypot(...N);if(l<1e-7){run+=L;continue}N=N.map(v=>v/l);
      const under=N[2]<-.35,ao0=h0<.12?.72:under?.62:1,ao1=under?.72:1,flat=Math.abs(N[2])>.7;if(o.grain){const wd=Math.hypot(...d),p0=rows[0][1],K=Math.ceil(Math.hypot(p0[k][0]-p0[i][0],p0[k][1]-p0[i][1])/FX);  // the same splits in every row, so that no hole opens between rows
        const at=(t,s,x)=>{const a=q[s?3:0],b=q[s?2:1];return B.v(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,...N,.02+x*FX,.015+fold(flat?s*wd+.01:(s?h1:h0),FY),1/2048,1/2048,s?ao1:ao0)};
        for(let z=0;z<K;z++){const x0=z%2,A=at(z/K,0,x0),b=at((z+1)/K,0,1-x0),c_=at((z+1)/K,1,1-x0),D_=at(z/K,1,x0);B.tri(A,b,c_);B.tri(A,c_,D_)}run+=L;continue}
      const id=q.map((p,s)=>B.v(p[0],p[1],p[2],N[0],N[1],N[2],flat?p[0]:run+(s===1||s===2?L:0),flat?p[1]:p[2]-(o.v0||0),1/2048,1/2048,s<2?ao0:ao1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3]);run+=L}}}
const cap=(ctx,W,P,h)=>ctx.B.poly(P.map(p=>W(...p)),[],h,1,ctx.triF);
// counter-clockwise on the map: (u right, v forward) runs back-left, back-right, front-right, front-left
const rect=(w,l)=>[[-w,-l],[w,-l],[w,l],[-w,l]];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
// raised letters in the round uncial hand of the plinth: strokes [x,y] in a box one unit high, joined by broad and thin lines
const T_=(...p)=>p,arc=(cx,cy,rx,ry,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*R;return[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});
const GL={
  R:[.74,[[[.16,0],[.16,1]],.17],[[[.05,.97],[.36,.97],...arc(.36,.73,.24,.24,80,-90,7),[.2,.49]],.12],[[[.34,.47],[.5,.2],[.60,.03],[.74,.05]],.14],[[[.03,.03],[.29,.03]],.07]],
  I:[.34,[[[.17,0],[.17,1]],.17],[[[.03,.97],[.31,.97]],.07],[[[.03,.03],[.31,.03]],.07]],
  C:[.74,[arc(.40,.5,.31,.45,60,300,14),.17],[[[.60,.80],[.64,.98]],.09],[[[.60,.20],[.66,.05]],.07]],
  H:[.78,[[[.16,0],[.16,1]],.17],[[[.03,.97],[.18,.97]],.07],[[[.2,.52],...arc(.42,.36,.22,.28,120,0,8),[.62,.12],[.56,-.02]],.16]],
  A:[.84,[[[.10,.03],[.30,.60],[.44,1.]],.08],[[[.42,.98],[.60,.5],[.72,.0]],.18],[[[.20,.36],[.62,.36]],.08],[[[.0,.02],[.22,.02]],.07],[[[.28,.98],[.56,.98]],.07]],
  D:[.80,[[[.16,0],[.16,1]],.17],[[[.03,.97],[.30,.97],...arc(.34,.5,.34,.46,80,-80,12),[.30,.03],[.03,.03]],.13]],
  Œ:[1.10,[arc(.36,.5,.29,.45,0,360,18),.15],[arc(.74,.5,.28,.45,95,300,14),.15],[[[.50,.5],[.98,.5]],.08],[[[.76,.95],[.98,.86],[.96,.66]],.10]],
  U:[.80,[[[.16,1],[.16,.36],...arc(.40,.30,.24,.27,190,330,8)],.16],[[[.64,1],[.64,.0]],.17],[[[.03,.97],[.18,.97]],.07],[[[.52,.97],[.66,.97]],.07]],
  E:[.72,[arc(.40,.5,.31,.45,70,300,14),.17],[[[.12,.5],[.62,.5]],.08],[[[.48,.95],[.66,.84],[.62,.58]],.10]],
  L:[.62,[[[.16,0],[.16,1]],.17],[[[.03,.97],[.30,.97]],.07],[[[.06,.04],[.46,.05],[.58,.24]],.11]],
  O:[.78,[arc(.39,.5,.30,.45,0,360,20),.17]],
  N:[.80,[[[.16,0],[.16,.98]],.17],[[[.03,.97],[.18,.97]],.07],[[[.2,.80],...arc(.40,.66,.25,.30,120,0,8),[.65,.2],[.70,.0]],.17]],
  1:[.30,[[[.16,0],[.16,1]],.17],[[[.02,.97],[.18,.97]],.07],[[[.02,.03],[.30,.03]],.07]],
  8:[.60,[arc(.30,.74,.19,.22,0,360,12),.13],[arc(.30,.26,.23,.24,0,360,12),.14]],
  9:[.60,[arc(.29,.68,.22,.27,0,360,12),.14],[[[.50,.68],[.48,.36],[.36,.1],[.14,.03]],.13]],
  '·':[.28,[[[.07,.5],[.21,.5]],.15]],':':[.24,[[[.05,.86],[.19,.86]],.14],[[[.05,.14],[.19,.14]],.14]],'-':[.62,[[[.08,.5],[.54,.5]],.09],[[[.24,.5],[.38,.5]],.17]],' ':[.16]};
function letters(B,F,s,text,h0,h,w,d){const G=[...text],W=G.reduce((a,c)=>a+GL[c][0]+.05,0),k=w/W;let x=s-w/2;const t=.014;
  for(const ch of G){const[adv,...S]=GL[ch];for(const[p,b]of S){const n=p.length,L=[];for(let i=0;i<n;i++){const a=p[Math.max(0,i-1)],c=p[Math.min(n-1,i+1)];let dx=(c[0]-a[0])*k,dy=(c[1]-a[1])*h;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
        // a broad pen: thick on the uprights, thin on the level strokes
        const wd=b*h*.68*(p.length>3?.45+.55*Math.abs(dy):1);L.push([[x+p[i][0]*k-dy*wd,h0+p[i][1]*h+dx*wd],[x+p[i][0]*k+dy*wd,h0+p[i][1]*h-dx*wd]])}
      for(let i=0;i<n-1;i++){const[A,Q]=L[i],[D,C]=L[i+1];B.q(F,[...A,d+t],[...Q,d+t],[...C,d+t],[...D,d+t],[0,0,1]);for(const[a,b]of[[A,D],[Q,C]]){const nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny)||1,g=a===A?1:-1;B.q(F,[...a,d],[...b,d],[...b,d+t],[...a,d+t],[nx/l*g,ny/l*g,0])}}
      for(const[e,g]of[[L[0],-1],[L[n-1],1]])B.q(F,[...e[0],d],[...e[1],d],[...e[1],d+t],[...e[0],d+t],[(p[g>0?n-1:0][0]-p[g>0?n-2:1][0])||.01,p[g>0?n-1:0][1]-p[g>0?n-2:1][1],.01].map((v,i,a)=>v/Math.hypot(...a)))}
    x+=(adv+.05)*k}}
// ---- Richard: grey granite, 1867
function richard(ctx){const{B}=ctx,W=axes(RI),g=ctx.raw(RI.x,RI.y),S=[166,161,155],S2=[176,171,164],D=.611,L=2.019,w=(o,l=o)=>rect(D+o,L+l),c=(o)=>w(o,o*1.28);
  B.sel(RI.x,RI.y,'hero');B.m=MAT.GRANITE;B.c=S;B.flag=0;B.ao=1;B.emis=0;B.bake=true;
  loft(B,W,g,[[-.25,rect(1.207,2.649),S],[0,rect(1.207,2.649),S],[.254,rect(1.207,2.649),S],[.266,rect(1.195,2.637),S],[.266,rect(.909,2.319),[138,133,127]],[.354,rect(.909,2.319),S],[.362,rect(.902,2.312),S2],[.366,rect(.884,2.294)],[.382,rect(.862,2.272)],[.412,rect(.812,2.222)],[.450,rect(.765,2.175)],[.497,rect(.722,2.131)],[.548,rect(.690,2.099)],[.596,rect(.668,2.077)],[.622,rect(.660,2.069)],[.633,rect(.650,2.059)],[.635,w(.006)],[.641,w(0),S],[1.14,w(0),S],[1.71,w(0),S],
    [1.786,w(0),S],[1.789,w(-.006),S],[1.793,w(-.006),S],[1.796,w(.002),S],[1.822,w(.004)],[1.850,w(.016)],[1.878,w(.038)],[1.898,w(.060)],[1.900,w(.068)],[1.934,w(.098)],[1.937,w(.100)],
    [1.938,c(.176),S],[1.950,c(.189),S2],[1.975,c(.190)],[1.998,c(.180)],[2.015,c(.160)],[2.020,c(.148)],[2.022,c(.112)],[2.034,c(.110)],[2.036,c(.098)],[2.058,c(.074)],[2.090,c(.047)],[2.130,c(.022)],[2.166,c(.008)],[2.182,c(.004)],[2.184,c(-.014)],[2.214,c(-.020)],[2.222,c(-.03)]],{grain:1});
  cap(ctx,W,c(-.03),g+2.222);
  // bronze plate with canted corners
  const P=(w,l,c)=>[[-w+c,-l],[w-c,-l],[w,-l+c],[w,l-c],[w-c,l],[-w+c,l],[-w,l-c],[-w,-l+c]];B.m=MAT.PLAIN;B.c=[52,52,50];loft(B,W,g,[[2.215,P(.515,1.937,.20)],[2.318,P(.515,1.937,.20)],[2.325,P(.508,1.930,.197)]]);cap(ctx,W,P(.508,1.930,.197),g+2.325);B.bake=false;
  // joints of the lower step
  B.sel(RI.x,RI.y,'hi');B.m=MAT.PLAIN;B.c=[104,100,95];for(const[a,b,L_]of[[[1.207,-2.649],[1.207,2.649],5.298],[[-1.207,2.649],[-1.207,-2.649],5.298],[[1.207,2.649],[-1.207,2.649],2.414],[[-1.207,-2.649],[1.207,-2.649],2.414]]){const F=new Frame([W(...a),W(...b)]);F.R=null;for(const s of L_>3?[.55,1.62,2.65,3.7,4.75]:[1.2])B.box(F,s-.004,s+.004,g+.0,g+.256,0,.0015,'f')}
  // the name in raised bronze letters
  const F=new Frame([W(D,L),W(-D,L)]);F.R=null;B.sel(RI.x,RI.y,'hero');
  B.c=[44,43,42];if(B.low){for(const[t,h,z,m]of[[':RICHARD · I:',.15,1.515,.80],[':CŒUR·DE·LION:',.15,1.342,1.08],[':1189 - 1199:',.12,1.18,.51]]){const q=ctx.txt?.(t,'serif');if(q)sign(B,F,D-m/2,D+m/2,g+z-h/2,g+z+h/2,.004,q,[44,43,42])}}
  else{letters(B,F,D,':RICHARD·I:',g+1.463,.103,.79,0);letters(B,F,D,':CŒUR·DE·LION:',g+1.291,.103,1.078,0);letters(B,F,D,':1189 - 1199:',g+1.137,.083,.51,0)}
  // frames of the two bronze reliefs; the scenes themselves are cast figures
  for(const k of[1,-1]){const u=k*D,G=k>0?new Frame([W(u,-1.725),W(u,1.838)]):new Frame([W(u,1.838),W(u,-1.725)]),l=3.563,h0=g+.855,h1=g+1.565;G.R=null;B.c=[58,58,57];B.sel(RI.x,RI.y,'hero');B.panel(G,.05,l-.05,h0+.05,h1-.05,.006);
    const pr=[[0,.030],[.012,.034],[.030,.034],[.034,.026],[.044,.030],[.056,.022],[.060,.006]];  // in from the edge, out from the stone
    const c=[[0,h0],[l,h0],[l,h1],[0,h1]],dr=[[1,1],[-1,1],[-1,-1],[1,-1]];let pv=[0,0];for(const q of pr){for(let i=0;i<4;i++){const j=(i+1)%4,p=(z,e)=>[c[z][0]+dr[z][0]*e[0],c[z][1]+dr[z][1]*e[0],e[1]],t=[[0,-1],[1,0],[0,1],[-1,0]][i],dn=q[0]-pv[0],dz=q[1]-pv[1],m=Math.hypot(dn,dz)||1;B.q(G,p(i,pv),p(j,pv),p(j,q),p(i,q),[t[0]*dz/m,t[1]*dz/m,dn/m])}pv=q}
    ctx.statues.push({k:(k>0?'richwest':'richeast')+(B.low?'low':''),fig:1,...at(W(u+k*.004,.0565)),h:h0+.05,hd:RI.hd+90*k,s:1,look:DARK})}
  for(const k of['lionhorse','richard','richhead'])ctx.statues.push({k,fig:1,x:RI.x,y:RI.y,h:g+2.323,hd:RI.hd,s:1,look:BRONZE});
  const E=rect(1.207,2.649).map(p=>W(...p));E.forEach((a,i)=>ctx.colliders.push(['w',...a,...E[(i+1)%4]]))}
const at=p=>({x:p[0],y:p[1]});
// ---- Cromwell: Portland stone, 1899
// a square with four canted corners standing forward of the sides by e; the sides keep one width all the way up
const oct=(h,e=.01,k=.526)=>{const o=[];for(let q=0;q<4;q++){const c=[1,0,-1,0][q],s=[0,1,0,-1][q],P=[[h-e,-k],[h,-k]].map(p=>p);/* side to the right of this corner */for(const[a,b]of[[k,h-e],[k,h],[h,k],[h-e,k]].reverse())o.push([a*c-b*s,a*s+b*c])}return o};
// four piers on the diagonals joined by walls that swell outward a little; o grows the whole plan
const QM=14;
const quay=(o,n=QM)=>{const P=[],s=.70711,R0=3.022+o,H=.441+o,z0=2.352+o,rho=4.9,Z=x=>z0-x*x/(2*rho),A=[(R0-H)*s,(R0+H)*s];let t=0,x=A[0],z=A[1];while(z>Z(x)&&t<900){t++;x-=.0010;z-=.0010}const X=x;
  for(let q=0;q<4;q++){const c=[1,0,-1,0][q],k=[0,1,0,-1][q],put=(a,b)=>P.push([a*c-b*k,a*k+b*c]);put(A[1],A[0]);put(A[0],A[1]);for(let i=0;i<=n;i++){const u=X-2*X*i/n;put(u,Z(u))}}
  return P};
function cromwell(ctx){const{B}=ctx,W=axes(CR),g=ctx.raw(CR.x,CR.y),low=B.low,S=[203,197,185],S1=[212,206,195],DK=[176,170,156],n=low?4:QM,q=(h,o,c)=>[h,quay(o,n),c];
  B.sel(CR.x,CR.y,'hero');B.m=MAT.PLAIN;B.c=S;B.flag=0;B.ao=1;B.emis=0;B.bake=true;
  const rows=[q(-.4,.12,DK),q(0,.108,DK),q(.565,.072,[190,184,171]),q(.58,.066,S),q(.592,.090),q(.612,.104),q(.640,.108),q(.662,.100),q(.676,.082),q(.682,.074),q(.700,.062),q(.735,.040),q(.780,.020),q(.826,.006),q(.832,0,S1)];
  let y=.832;for(const t of[1.18,1.52,1.86,2.176]){if(!low)rows.push(q(y+.004,-.012,[150,144,132]),q(y+.022,-.012,[150,144,132]),q(y+.026,0,S1));if(t<2.17){rows.push(q(t-.013,0,S1));y=t-.013}else rows.push(q(t,0,S1))}
  rows.push(q(2.176,.083,[172,166,152]),q(2.384,.083,[196,190,176]),q(2.392,.075,DK),q(2.394,-.004,DK),q(2.592,-.004,[192,187,175]),q(2.600,-.012,S));loft(B,W,g,rows);B.c=[196,191,180];cap(ctx,W,quay(-.012,n),g+2.600);
  // step, two blocks, moulded foot, shaft, cornice and weathered cap
  const G1=[150,176,164],r=(h,w,e,c)=>[h,oct(w,e),c];B.c=S;
  loft(B,W,g,[r(2.59,1.60,.05,S),r(2.862,1.60,.05,S),r(2.870,1.592,.05,DK),r(2.870,1.166,.05,DK),r(3.450,1.166,.05,S1),r(3.472,1.084,.045,S),r(3.796,1.082,.045,S1),r(3.803,1.072,.045,S),r(3.806,1.088,.04,DK),r(3.818,1.103,.04,S),r(3.838,1.110,.04),r(3.862,1.102,.04),r(3.884,1.076,.036),r(3.900,1.030,.032),r(3.926,.966,.026),r(3.960,.914,.022),r(3.996,.880,.018),r(4.014,.868,.016),r(4.017,.880,.016),r(4.026,.892,.016),r(4.042,.896,.016),r(4.058,.890,.016),r(4.067,.876,.014),r(4.072,.864,.012),r(4.100,.850,.010),r(4.138,.845,.008,S1),
    ...(low?[]:[4.144,4.584,5.024,5.465]).flatMap(h=>[r(h-.003,.845,.008,S1),r(h-.002,.841,.008,DK),r(h+.002,.841,.008,DK),r(h+.003,.845,.008,DK)]),
    r(5.734,.845,.008,S1),r(5.736,.862,.012,DK),r(5.746,.871,.012,S),r(5.762,.873,.012),r(5.774,.866,.012),r(5.783,.850,.010,DK),r(5.785,.845,.008,DK),r(5.900,.845,.008,S1),r(5.902,.864,.012,DK),r(5.914,.876,.014,S),r(5.930,.879,.014),r(5.944,.872,.014),r(5.952,.858,.012,DK),r(5.955,.880,.020,DK),r(5.992,.900,.030,S),r(5.994,.930,.034,DK),r(6.018,.945,.040,S),r(6.026,.968,.045,DK),r(6.040,1.000,.050),r(6.056,1.055,.056),r(6.064,1.100,.060),r(6.078,1.105,.060),r(6.074,1.190,.066,DK),r(6.068,1.228,.070,DK),r(6.170,1.228,.070,[198,192,178]),r(6.176,1.246,.070,DK),r(6.188,1.247,.070,[150,145,132]),r(6.194,1.258,.070),r(6.214,1.268,.070),r(6.232,1.272,.070),r(6.236,1.262,.070,DK),r(6.246,1.225,.068,[184,184,172]),r(6.266,1.120,.060),r(6.300,1.000,.050),r(6.345,.905,.040,[180,186,175]),r(6.400,.840,.026,[170,184,173]),r(6.452,.806,.012,G1),r(6.458,.790,.010,G1),r(6.500,.740,.006,G1),r(6.571,.655,.004,[142,170,158])]);
  cap(ctx,W,oct(.655,.004),g+6.571);B.bake=false;
  // upright joints of the base, broken from course to course
  if(!low){B.sel(CR.x,CR.y,'hi');B.m=MAT.PLAIN;B.c=[150,144,132];const Q=quay(0,n),hs=[[.858,1.167],[1.193,1.507],[1.533,1.847],[1.873,2.170]];for(let q=0;q<4;q++)hs.forEach(([h0,h1],c)=>{for(const i of(c%2?[2,7,11]:[4,9])){const a=Q[q*(n+3)+2+i],b=Q[q*(n+3)+3+i],F=new Frame([W(...a),W(...b)]);F.R=null;B.panel(F,.05,.057,g+h0,g+h1,.0015)}})}
  // scallops on the four piers
  for(let k=0;k<4;k++){const a=(45+90*k)*R,du=[Math.cos(a),Math.sin(a)],tu=[-du[1],du[0]],R1=3.007,V=(s,h,d)=>{const m=W(du[0]*(R1-d)+tu[0]*s,du[1]*(R1-d)+tu[1]*s);return[m[0],m[1],g+h]};scallop(ctx,V,du,tu,W,low)}
  // his name and years on the west face
  const F=new Frame([W(.837,.837),W(-.837,.837)]);F.R=null;B.sel(CR.x,CR.y,'hero');for(const[t,z,h,w]of[['OLIVER',5.246,.092,.53],['CROMWELL',5.093,.092,.79],['1599',4.876,.092,.37],['1658',4.738,.092,.36]]){const q=ctx.txt?.(t,'serif');if(q)sign(B,F,.872-w/2,.872+w/2,g+z-h*.95,g+z+h*.95,.0035,q,[60,56,50])}
  // bronze
  for(const k of['cromwell','cromhead'])ctx.statues.push({k,fig:1,x:CR.x,y:CR.y,h:g+6.565,hd:CR.hd,s:1,look:BRONZE});ctx.statues.push({k:'cromlion',fig:1,x:CR.x,y:CR.y,h:g+2.598,hd:CR.hd,s:1,look:DARK});
  // a shingle border in the lawn, following the plan
  B.sel(CR.x,CR.y,'base');B.m=MAT.PLAIN;B.c=[158,140,112];const O=quay(.56,4).map(p=>W(...p));B.poly(O,[],g+.035,1,ctx.triF);
  const C=quay(.108,2).map(p=>W(...p));C.forEach((a,i)=>ctx.colliders.push(['w',...a,...C[(i+1)%C.length]]))}
// one pier's crest: a round-headed stone, sunk face with an eight-petalled shell, its back scooped down to the deck
function scallop(ctx,V,du,tu,W,low){const{B}=ctx,r=.392,y0=2.600,yc=2.722,N=low?10:22,back=h=>{const t=Math.min(1,Math.max(0,(h-2.655)/(yc+r-2.655)));return .185+.315*(1-Math.sqrt(1-(1-t)*(1-t)))},S=[208,202,191];
  const O=[[r,y0],[r,2.655]];for(let i=0;i<=N;i++){const a=Math.PI*i/N;O.push([r*Math.cos(a),yc+r*Math.sin(a)])}O.push([-r,2.655],[-r,y0]);
  const nrm=(s,h,d)=>{const o=W(0,0),p=W(du[0]*-d+tu[0]*s,du[1]*-d+tu[1]*s);return[p[0]-o[0],p[1]-o[1],h]},vert=(p,n,ao=1)=>{const m=V(p[0],p[1],p[2]),l=Math.hypot(...n)||1;return B.v(m[0],m[1],m[2],n[0]/l,n[1]/l,n[2]/l,p[0],p[1],1/2048,1/2048,ao)},quad=(P,n,ao=1)=>{const N_=nrm(...n),i=P.map(p=>vert(p,N_,ao));B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])};
  B.sel(...W(0,0),'hero');B.m=MAT.PLAIN;B.c=S;B.bake=true;
  for(let i=0;i<O.length-1;i++){const a=O[i],b=O[i+1],n=[b[1]-a[1],-(b[0]-a[0]),0];quad([[...a,0],[...b,0],[...b,back(b[1])],[...a,back(a[1])]],n,.96)}
  // the back: level strips from side to side
  const H=[y0,2.655];for(let i=1;i<=(low?4:9);i++)H.push(2.655+(yc+r-2.655)*Math.sin(i/(low?4:9)*Math.PI/2));const hw=h=>h<yc?r:Math.sqrt(Math.max(0,r*r-(h-yc)**2));for(let i=0;i<H.length-1;i++){const a=H[i],b=H[i+1],da=back(a),db=back(b);quad([[hw(a),a,da],[-hw(a),a,da],[-hw(b),b,db],[hw(b),b,db]],[0,(da-db)/Math.hypot(da-db,b-a),(b-a)/Math.hypot(da-db,b-a)],.85)}
  // face: border, sunk field
  const ri=.318,yb=2.672,I=[[ri,yb]];for(let i=0;i<=N;i++){const a=Math.PI*i/N;I.push([ri*Math.cos(a),yc+ri*Math.sin(a)])}I.push([-ri,yb]);const O2=O.slice(1,-1),k=.022;
  for(let i=0;i<I.length-1;i++)quad([[...O2[i],0],[...O2[i+1],0],[...I[i+1],0],[...I[i],0]],[0,0,-1]);quad([[r,y0,0],[-r,y0,0],[-r,2.655,0],[r,2.655,0]],[0,0,-1]);quad([[r,2.655,0],[-r,2.655,0],[-ri,yb,0],[ri,yb,0]],[0,0,-1]);
  for(let i=0;i<I.length-1;i++){const a=I[i],b=I[i+1];quad([[...a,0],[...b,0],[...b,k],[...a,k]],[-(b[1]-a[1]),b[0]-a[0],0],.7)}quad([[ri,yb,0],[-ri,yb,0],[-ri,yb,k],[ri,yb,k]],[0,1,0],.8);
  B.c=[190,184,170];{const c=[0,yb,k];for(let i=0;i<I.length-1;i++){const n=nrm(0,0,-1),a=[c,[...I[i],k],[...I[i+1],k]].map(p=>vert(p,n,.8));B.tri(...a)}}B.bake=false;
  // petals: swelling from the boss, rolled over at the tip, a groove down each
  B.c=S;const M=low?4:9;for(let j=0;j<8;j++){const g=j<4?1:-1,m=(j<4?j:7-j),a0=(9+m*22.5)*R,L=.262,c=[];for(let i=0;i<=M;i++){const t=i/M,a=a0+.20*t*t*(m<3?1:.55),rr=.055+L*t;c.push([Math.cos(a)*rr,Math.sin(a)*rr,.010+.034*Math.sin(Math.PI*Math.min(1,.12+t*.80))])}
    const P=c.map((p,i)=>{const q=c[Math.min(M,i+1)],o=c[Math.max(0,i-1)];let x=q[0]-o[0],y=q[1]-o[1];const l=Math.hypot(x,y);x/=l;y/=l;return[-1,-.45,.0,.45,1].map((u,e)=>[g*(p[0]-y*u*p[2]),yb+.012+p[1]+x*u*p[2],k-[0,.020,.007,.020,0][e]*(i===M?.4:1)*(i===0?.4:1)])});
    for(let i=0;i<M;i++)for(let e=0;e<4;e++){const Q=[P[i][e],P[i][e+1],P[i+1][e+1],P[i+1][e]],u=[Q[1][0]-Q[0][0],Q[1][1]-Q[0][1],Q[1][2]-Q[0][2]],v=[Q[3][0]-Q[0][0],Q[3][1]-Q[0][1],Q[3][2]-Q[0][2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(n[2]>0)n=n.map(z=>-z);quad(Q,n,e===1||e===2?.78:1)}
    // rolled tip
    if(!low){const p=c[M],x=g*(p[0]-.010),y=yb+.012+p[1]-.004,z=[];for(let i=0;i<8;i++){const a=i/8*2*Math.PI;z.push([x+.017*Math.cos(a),y+.017*Math.sin(a),k-.012])}for(let i=0;i<8;i++){const n=nrm(Math.cos((i+.5)/8*2*Math.PI)*.7,Math.sin((i+.5)/8*2*Math.PI)*.7,-.7),a=[[x,y,k-.026],z[i],z[(i+1)%8]].map(q=>vert(q,n));B.tri(...a)}}}
  {const z=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI;z.push([.062*Math.cos(a),yb+.052*Math.sin(a),k-.012])}for(let i=0;i<8;i++){const n=nrm(Math.cos((i+.5)/8*Math.PI)*.5,Math.sin((i+.5)/8*Math.PI)*.5,-.8),a=[[0,yb,k-.030],z[i],z[i+1]].map(q=>vert(q,n));B.tri(...a)}}}
export function plan(ctx){const D=ctx.D,near=(x,y,m)=>{const a=axes(RI),b=axes(CR),d=(o,w,l)=>{const t=o.hd*R,dx=x-o.x,dy=y-o.y,f=dx*Math.sin(t)+dy*Math.cos(t),r=dx*Math.cos(t)-dy*Math.sin(t);return Math.abs(r)<w+m&&Math.abs(f)<l+m};return d(RI,1.21,2.65)||d(CR,2.6,2.6)};
  for(const b of D.b)if(b.i===23360||b.o===23360)b.hero='kings';
  // (and the row the survey puts along the palace wall behind Richard, which none of the photographs shows)
  const T=D.pt?.tree;if(T){const k=T.map(p=>!near(p[0],p[1],2.5)&&!(p[0]>-202&&p[0]<-188&&p[1]>-1240&&p[1]<-1155));D.pt.tree=T.filter((_,i)=>k[i]);if(D.th?.length===T.length)D.th=D.th.filter((_,i)=>k[i])}
  if(D.fence)D.fence=D.fence.filter(f=>{const P=Array.isArray(f[1])?f[1]:f;for(let i=0;i<P.length-1;i++)for(let t=0;t<=1;t+=.05){const a=P[i],b=P[i+1];if(near(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,.6))return false}return true});
  for(const k of Object.keys(ctx.inst||{}))if(Array.isArray(ctx.inst[k]))ctx.inst[k]=ctx.inst[k].filter(v=>!(typeof v?.[0]==='number'&&near(v[0],v[1],.5)))}
export function build(ctx){richard(ctx);cromwell(ctx)}
