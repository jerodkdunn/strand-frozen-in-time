// Lancaster House, Stable Yard (Benjamin Dean Wyatt, Robert Smirke and Charles Barry, 1825-40): Bath stone, three storeys, Corinthian
// order over a channelled ground storey. Set out from three matched photographs: garden side, north-east and north-west.
// Local axes: u runs east along the garden front, v runs north to Stable Yard; the centre of the house is the origin. Heights above sea level.
import{MAT,Frame}from'./builder.js?v=3d391b97';
import{corinthian,corPilaster,lump}from'./orders.js?v=3d391b97';
import{glass}from'./facade.js?v=3d391b97';
import{kit,IRON}from'./lm_stjames_kit.js?v=3d391b97';
const PI=Math.PI,C=Math.cos(31.8*PI/180),S=Math.sin(31.8*PI/180),O=[-1146-.4*C,-664-.4*S];
const P=(u,v)=>[O[0]+u*C-v*S,O[1]+u*S+v*C];
const BATH=[192,170,135],BATHD=[177,155,120],WHITE=[240,240,236],LEAD=[134,150,142];
// levels: ground storey, band, first floor, entablature, attic, upper cornice, parapet
const G0=6.6,RT=12.5,B1=13.1,A0=19.9,CL=21.66,AT=21.95,UC=25.0,PB=25.72,PT=27.0;
const NUM=[24789];
export function plan(ctx){const D=ctx.D,uv=(x,y)=>{const a=x-O[0],b=y-O[1];return[a*C+b*S,-a*S+b*C]},inn=(x,y,m=1)=>{const[u,v]=uv(x,y);return Math.abs(u)<23.6+m&&v>-22.6-m&&v<18.9+m||Math.abs(u)<5.9+m&&v>0&&v<26.4+m};
  for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='lancaster';
  const t=D.pt?.tree;if(t){const k=t.map(q=>!inn(q[0],q[1],2));D.pt.tree=t.filter((_,i)=>k[i]);if(D.th)D.th=D.th.filter((_,i)=>k[i])}for(const k in ctx.inst)if(Array.isArray(ctx.inst[k]))ctx.inst[k]=ctx.inst[k].filter(q=>!inn(q[0],q[1],.4))}
export function build(ctx){
  const K=kit(ctx),{B,low,mt,sh,sel,fr,op,wall,lights,cap,roof}=K,GH=ctx.GH;B.ao=1;
  const cor=(F,s,d,r,h0,h1)=>low?K.colLow(F,s,d,r,h0,h1,1):corinthian(B,F,s,d,r,h0,h1,{pl:1});
  const st=(k=1)=>mt(MAT.ASHLAR,k===1?BATH:sh(BATH,k)),rs=()=>mt(MAT.ASHLAR,BATH),big=f=>{const b=B.bake;B.bake=true;f();B.bake=b};
  // channelled courses: a shadowed joint every 45 cm between the openings
  const chan=(F,ops,y0=7.62,y1=RT)=>{const n=Math.round((y1-y0)/.45),p=(y1-y0)/n;mt(MAT.ASHLAR,sh(BATH,.6));for(let i=1;i<n;i++){const y=y0+i*p;let s=0;const O=ops.filter(q=>q.y0<y&&q.y1>y-.02).sort((a,b)=>a.a-b.a);for(const q of [...O,{a:F.L,z:F.L}]){let a=q.a,z=q.z;if(q.sp!==undefined&&y>q.sp&&q.y1>q.sp+.05){const c=(a+z)/2,w=(z-a)/2*Math.sqrt(Math.max(0,1-((y-q.sp)/(q.y1-q.sp))**2));a=c-w;z=c+w}if(a-s>.03)B.q(F,[s,y-.026,.012],[a,y-.026,.012],[a,y+.018,.012],[s,y+.018,.012],[0,0,1]);s=z}}};
  // straight frames along a path, mitred where they meet
  const path=(Q,closed,hb=7,ht=27)=>{const n=Q.length,T=j=>{const p=Q[(j-1+n)%n],q=Q[j%n],r=Q[(j+1)%n],a=[q[0]-p[0],q[1]-p[1]],b=[r[0]-q[0],r[1]-q[1]];return Math.tan(Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1])/2)};const R=[];for(let i=0;i<(closed?n:n-1);i++){const a=Q[i],b=Q[(i+1)%n],F=fr(P(...a),P(...b),hb,ht,closed||i?T(i):0,closed||i<n-2?T(i+1):0);F.a=a;F.b=b;F.dir=[Math.sign(Math.round((b[0]-a[0])*10)),Math.sign(Math.round((b[1]-a[1])*10))];R.push(F)}return R};
  const EW=22.9,sN=18.19,sS=-21.62;
  const half=[[-EW,sS],[-14.2,sS],[-14.2,-20.31],[-8.75,-20.31],[-8.75,-20.75],[8.75,-20.75],[8.75,-20.31],[14.2,-20.31],[14.2,sS],[EW,sS],
    [EW,-15.55],[22.2,-15.55],[22.2,-10.0],[22.65,-10.0],[22.65,6.5],[22.2,6.5],[22.2,12.05],[EW,12.05],[EW,sN],
    [16.0,sN],[16.0,17.65],[8.75,17.65],[8.75,18.5],[-8.75,18.5],[-8.75,17.65],[-16.0,17.65],[-16.0,sN],[-EW,sN],
    [-EW,12.05],[-22.2,12.05],[-22.2,6.5],[-22.65,6.5],[-22.65,-10.0],[-22.2,-10.0],[-22.2,-15.55],[-EW,-15.55]];
  const FS=path(half,1);
  // ---------------------------------------------------------------- windows by side: [position along u or v, half width, kind]
  const at={S:{},E:{},N:{},W:{}};const side=F=>F.dir[1]===0?(F.dir[0]>0?'S':'N'):(F.dir[1]>0?'E':'W');const main=F=>F.L>2;
  const five=c=>[-5.74,-2.87,0,2.87,5.74].map(x=>c+x);
  const ATT={S:[[-18.46,.62],[18.46,.62],...[-12.95,-10,10,12.95].map(x=>[x,.67]),...five(0).map(x=>[x,.67])],N:[...[-19.35,-14.1,-10.12,-6.22,6.22,10.12,14.1,19.35].map(x=>[x,.65]),[-3.0,.65],[0,.65],[3.0,.65]],W:[15,10.45,7.47,-10.97,-13.95,-18.5,...five(-1.75)].map(x=>[x,.64])};ATT.E=ATT.W;
  const FF={S:[...[-12.97,-10.05,10.05,12.97].map(x=>[x,.69,'h']),...five(0).map(x=>[x,.68,'d'])],N:[[-19.35,.68,'p'],[19.35,.68,'p'],...[-14.1,-10.12,10.12,14.1].map(x=>[x,.66,'h']),...[-3.05,0,3.05].map(x=>[x,.84,'D'])],W:[[15,.64,'p'],[-18.5,.64,'p'],...[10.45,7.47,-10.97,-13.95].map(x=>[x,.62,'h']),...five(-1.75).map(x=>[x,.64,'d'])]};FF.E=FF.W.map(([x,w,k])=>[x,w,k==='d'?'h':k]);
  const GF={S:[...[-12.95,-10.0,10.0,12.95].map(x=>[x,.7,8.05]),...five(0).map(x=>[x,.72,7.4])],N:[...[-19.35,-14.1,-10.12,-6.22,6.22,10.12,14.1,19.35].map(x=>[x,.66,8.1]),[-3.05,.75,7.5],[0,1.05,6.9],[3.05,.75,7.5]],W:[...[15,10.45,7.47,-10.97,-13.95,-18.5].map(x=>[x,.64,8.1]),...five(-1.75).map(x=>[x,.7,7.5])]};GF.E=GF.W;
  const sOf=(F,x)=>{const h=F.dir[1]===0,a=h?F.a[0]:F.a[1],g=h?F.dir[0]:F.dir[1];return(x-a)*g};
  const pick=(F,L)=>main(F)?L.map(w=>[sOf(F,w[0]),...w.slice(1)]).filter(w=>w[0]>.5&&w[0]<F.L-.5):[];
  const win=(s,w,y0,y1,o={})=>op(s,w,y0,y1,{f:WHITE,D:.2,sill:0,bw:.07,t:0,...o});
  // moulded architrave round an opening
  const arch=(F,s,w,y0,y1,o={})=>{const t=o.t??.2,d=o.d||0;st(.97);for(const[q,x]of low?[[t,.07]]:[[t,.05],[t*.45,.085]]){const r=q===t?t:t,i=t-q;void r;B.box(F,s-w-t,s-w-i,y0,y1+t,d,d+x,'flr');B.box(F,s+w+i,s+w+t,y0,y1+t,d,d+x,'flr');B.box(F,s-w-i,s+w+i,y1+i,y1+t,d,d+x,'fb');B.q(F,[s-w-t,y1+t,d],[s+w+t,y1+t,d],[s+w+t,y1+t,d+x],[s-w-t,y1+t,d+x],[0,1,0],'t')}
    if(!low&&o.sill!==0)B.box(F,s-w-t-.04,s+w+t+.04,y0-.16,y0,d,d+.13,'flrtb')};
  const consoles=(F,s,e,y0,y1,x,w=.15)=>{for(const g of[-1,1]){const c=s+g*e;B.mould(F,c-w/2,c+w/2,[[0,y0],[x*.35,y0+.05],[x*.45,y0+(y1-y0)*.25],[x*.4,y0+(y1-y0)*.55],[x*.8,y0+(y1-y0)*.8],[x,y1-.03],[x,y1],[0,y1]],{m0:0,m1:0});for(const k of[-1,1])B.q(F,[c+k*w/2,y0,0],[c+k*w/2,y0+.1,x*.42],[c+k*w/2,y1,x],[c+k*w/2,y1,0],[k,0,0],'s')}};
  const hoodm=(F,s,e,y,x=.3)=>{st();B.mould(F,s-e,s+e,low?[[0,y],[x,y+.12],[x,y+.22],[0,y+.28]]:[[0,y],[.05,y+.02],[.07,y+.08],[x*.75,y+.1],[x*.8,y+.19],[x,y+.24],[x,y+.29],[0,y+.35]],{m0:0,m1:0});for(const g of[-1,1]){const c=s+g*e;B.q(F,[c,y,0],[c,y+.1,x*.75],[c,y+.29,x],[c,y+.35,0],[g,0,0],'s')}};
  const gab=(F,s,e,y,r,x=.3)=>{hoodm(F,s,e,y,x);const y0=y+.29;st(.96);const V=(a,b,d,n=[0,0,1])=>B.fv(F,a,b,d,...[n[0],n[1],n[2]],a,b,1);B.tri(V(s-e,y0,.05),V(s+e,y0,.05),V(s,y0+r,.05));for(const g of[-1,1]){const n=[g*r/Math.hypot(r,e),e/Math.hypot(r,e),0];st();B.q(F,[s+g*e,y0,x],[s,y0+r,x],[s,y0+r+.14,x],[s+g*e,y0+.12,x],[0,0,1]);B.q(F,[s+g*e,y0+.12,x],[s,y0+r+.14,x],[s,y0+r+.14,0],[s+g*e,y0+.12,0],n,'t');B.q(F,[s+g*e*.93,y0,x],[s,y0+r,x],[s,y0+r,.05],[s+g*e*.93,y0,.05],[-n[0],-n[1],0],'t',[.6,.6,.4,.4])}};
  // three lights side by side under a pediment, with a balustraded balcony (garden-side end blocks)
  const TRI=[[-1.66,-1.16],[-.66,.9-.0],[1.3,1.78]];void TRI;
  const tri=(F,s,y0,y1,top)=>{const Ls=[[-1.6,-1.12],[-.66,.84-.08],[1.2,1.68]].map(([a,z])=>[s+a-.04,s+z-.04]);return{Ls,ops:Ls.map(([a,z])=>op((a+z)/2,(z-a)/2,y0,y1,{f:WHITE,D:.22,sill:0,bw:.06})),trim(){st();const E=[s-1.95,Ls[0][1],Ls[1][1],s+1.88];for(const[a,z]of[[Ls[0][0]-.27,Ls[0][0]],[Ls[0][1],Ls[1][0]],[Ls[1][1],Ls[2][0]],[Ls[2][1],Ls[2][1]+.27]]){B.box(F,a,z,y0-.05,y1,0,.1,'flr');if(!low&&top)B.box(F,a-.02,z+.02,y1-.16,y1,.1,.14,'flrb')}void E;
      if(top){B.box(F,Ls[0][0]-.27,Ls[2][1]+.27,y1,y1+.5,0,.12,'flrb');hoodm(F,s,2.12,y1+.48,.32);gab(F,s,1.32,y1+.5,.42,.36);
        // balcony on brackets
        const a=s-2.4,z=s+2.4,x=1.15,yb=12.72;st();B.mould(F,a,z,[[0,yb],[x-.1,yb+.02],[x-.06,yb+.12],[x,yb+.16],[x,yb+.3],[0,yb+.32]],{m0:1,m1:1});for(const q of[-1.75,-.55,.55,1.75])B.mould(F,s+q-.13,s+q+.13,[[0,yb-.5],[.14,yb-.46],[.3,yb-.3],[x-.3,yb-.1],[x-.25,yb],[0,yb]],{m0:0,m1:0});
        const G=[fr(F.at(a,0),F.at(a,x-.12),0,0,0,1,0),fr(F.at(a,x-.12),F.at(z,x-.12),0,0,1,1,0),fr(F.at(z,x-.12),F.at(z,0),0,0,1,0,0)];for(const g of G)bal(g,0,g.L,yb+.32,1.1,g.L>3?[1.45,3.35]:[],.24)}}}};
  // balustrade standing on the face of a frame: rails, piers at the ends and at the given places, turned balusters
  function bal(F,a,z,h,H,piers=[],T=.3,o={}){st();const pw=o.pw??.34,R=h+H;const c=[a+(o.e0??pw/2),...piers,z-(o.e1??pw/2)];B.box(F,a,z,h,h+.2,-T,0,'ftb');B.q(F,[a,h,-T],[z,h,-T],[z,h+.2,-T],[a,h+.2,-T],[0,0,-1]);const o1={m0:0,m1:0};B.mould(F,a,z,[[0,R-.2],[.05,R-.17],[.06,R-.06],[0,R],[-T,R],[-T-.05,R-.06],[-T-.04,R-.17],[-T,R-.2],[0,R-.2]],o1);
    for(const s of c){B.box(F,s-pw/2,s+pw/2,h,R-.19,-T,.03,'flr');B.q(F,[s-pw/2,h,-T-.02],[s+pw/2,h,-T-.02],[s+pw/2,R-.19,-T-.02],[s-pw/2,R-.19,-T-.02],[0,0,-1])}
    for(let i=0;i<c.length-1;i++){const s0=c[i]+pw/2,s1=c[i+1]-pw/2,n=Math.max(1,Math.round((s1-s0)/(low?.5:.25)));for(let k=0;k<n;k++){const s=s0+(k+.5)*(s1-s0)/n,q=F.at(s,-T/2),y0=h+.2,y=R-.2-y0;if(low){B.q(F,[s-.07,y0,-T/2],[s+.07,y0,-T/2],[s+.07,R-.2,-T/2],[s-.07,R-.2,-T/2],[0,0,1]);B.q(F,[s-.07,y0,-T/2],[s+.07,y0,-T/2],[s+.07,R-.2,-T/2],[s-.07,R-.2,-T/2],[0,0,-1]);continue}B.lathe(q[0],q[1],[[.07,y0],[.045,y0+y*.1],[.095,y0+y*.34],[.05,y0+y*.72],[.045,y0+y*.8],[.075,y0+y*.9],[.07,y0+y]],5)}}}
  const dentils=(F,a,z,y,x,p=.24)=>{if(low)return;const n=Math.round((z-a)/p),k=(z-a)/n;st(1);for(let i=0;i<n;i++)B.box(F,a+(i+.22)*k,a+(i+.78)*k,y,y+.15,x-.1,x,'flb')};
  const entab=(F,a=0,z=F.L,d=0,o={})=>{st();B.mould(F,a,z,low?[[d,A0],[d+.06,A0],[d+.08,A0+.5],[d+.02,A0+.55],[d+.02,20.95],[d+.28,21.15],[d+.62,21.45],[d+.68,CL],[d,AT]]:[[d,A0],[d+.03,A0],[d+.03,A0+.14],[d+.055,A0+.15],[d+.055,A0+.31],[d+.08,A0+.32],[d+.08,A0+.46],[d+.15,A0+.53],[d+.15,A0+.57],[d+.03,A0+.6],[d+.03,20.9],[d+.1,20.96],[d+.1,21.0],[d+.14,21.02],[d+.14,21.2],[d+.3,21.27],[d+.56,21.29],[d+.56,21.43],[d+.62,21.47],[d+.7,21.62],[d+.7,CL+.02],[d,AT]],o);dentils(F,a+(o.m0>0?-.1:.02),z,21.02,d+.24)};
  // ---------------------------------------------------------------- the four walls
  big(()=>FS.forEach(F=>{sel(F.at(F.L/2,0));const k=side(F),gr=pick(F,GF[k]).map(([s,w,y])=>w>1?op(s,w,6.9,10.95,{k:'door',dc:[52,40,30],leaf:2,sill:0,D:.35}):win(s,w,y,k==='S'?10.86:10.95)),ff=pick(F,FF[k]).map(([s,w,g])=>win(s,w,g==='d'||g==='D'?13.35:13.97,g==='D'?18.1:17.37)),at=pick(F,ATT[k]).map(([s,w])=>win(s,w,21.97+.06,24.07));
    F.wing=k==='S'&&F.a[1]===sS&&main(F);if(F.wing){const s=sOf(F,Math.sign(F.a[0]+F.b[0])*18.6);F.t1=tri(F,s,14.05,17.41,1);F.t0=tri(F,s,7.45,11.03,0);ff.push(...F.t1.ops);gr.push(...F.t0.ops)}
    wall(F,0,F.L,G0,RT,gr,rs);chan(F,gr);wall(F,0,F.L,B1,A0+.02,ff,st);wall(F,0,F.L,AT-.02,UC,at,st)}));
  FS.forEach(F=>{sel(F.at(F.L/2,0));const k=side(F),L=F.L;st(.94);B.mould(F,0,L,[[.1,G0],[.1,7.5],[.04,7.56],[0,7.6]]);st();B.mould(F,0,L,low?[[0,RT],[.12,RT+.1],[.12,B1-.06],[0,B1]]:[[0,RT],[.05,RT+.03],[.06,RT+.1],[.02,RT+.13],[.02,B1-.24],[.1,B1-.18],[.13,B1-.1],[.13,B1-.05],[0,B1]]);B.mould(F,0,L,[[0,13.66],[.05,13.7],[.07,13.8],[.05,13.9],[0,13.93]]);entab(F,0,L);
    B.mould(F,0,L,[[0,AT-.05],[.07,AT],[.07,AT+.22],[0,AT+.3]]);B.mould(F,0,L,low?[[0,UC],[.15,UC+.1],[.42,UC+.35],[.46,UC+.55],[0,PB]]:[[0,UC-.12],[.05,UC-.1],[.05,UC-.02],[0,UC],[0,UC+.12],[.08,UC+.18],[.1,UC+.26],[.34,UC+.3],[.34,UC+.43],[.42,UC+.5],[.46,UC+.58],[.46,UC+.62],[0,PB]]);
    if(main(F)){for(const[s,w]of pick(F,ATT[k]))arch(F,s,w,22.03,24.07,{t:.2});
      for(const[s,w,g]of pick(F,FF[k])){const y0=g==='d'||g==='D'?13.35:13.97,y1=g==='D'?18.1:17.37;arch(F,s,w,y0,y1,{t:.22,sill:0});if(g==='p'){st();consoles(F,s,w+.36,16.95,17.85,.28);gab(F,s,w+.52,17.82,.42,.34)}else if(g!=='D'||1)hoodm(F,s,w+.36,y1+.34,.27)}}
    F.t1?.trim();F.t0?.trim();
    // parapet: solid over the projecting bits, balusters between
    if(L>2){const side3=[];const n=Math.max(1,Math.round(L/(k==='S'&&Math.abs(F.a[0])<9&&L>12?2.9:3)));const e=L>8&&L<9?1.0:.55;for(let i=1;i<n;i++)side3.push(e/2+(L-e)*i/n);bal(F,0,L,PB,PT-PB,L<4?[]:side3,.34,{pw:.5,e0:F.k0>0?.5:.25,e1:F.k1>0?.5:.25});for(const[q,g]of[[0,F.k0],[L,F.k1]])if(g>0){st();B.box(F,q?L-.95:0,q?L:.95,PB,PT-.19,-.4,.03,'flr')}}else{st();B.box(F,0,L,PB,PT-.19,-.34,0,'fr');B.mould(F,0,L,[[0,PT-.2],[.05,PT-.17],[.06,PT-.06],[0,PT],[-.34,PT]])}});
  // ---------------------------------------------------------------- giant order: paired pilasters on the garden ends, singles elsewhere
  const pil=(F,s,w=.84,x=.16)=>{st(1.05);B.box(F,s-w/2,s+w/2,B1+.0,B1+.24,0,x+.1,'flrt');low?K.pilLow(F,s,w,B1+.24,A0,x):corPilaster(B,F,s,w,B1+.24,A0,x)};
  // strip piers of the attic that answer the order below
  const strip=(F,s,w=.9,x=.12)=>{st(.99);B.box(F,s-w/2,s+w/2,AT+.3,UC-.12,0,x,'flr');B.mould(F,s-w/2,s+w/2,[[x,UC-.12],[x+.05,UC-.05],[x+.05,UC+.12],[x+.12,UC+.24],[.46+x,UC+.3],[.46+x,UC+.44],[.56+x,UC+.6],[0,PB]],{m0:.6,m1:.6});B.box(F,s-w/2,s+w/2,PB,PT-.19,0,x,'flr');B.box(F,s-w/2-.05,s+w/2+.05,PT-.19,PT,-.02,x+.06,'flrt')};
  for(const F of FS){if(!main(F))continue;const k=side(F),L=F.L;sel(F.at(L/2,0));if(F.wing){for(const s of[.5,1.72,L-1.72,L-.5]){pil(F,s);strip(F,s,.86,.1)}}
    else if(k==='S'&&L>12)for(const s of[.34,L-.34])pil(F,s,.62,.12),[-7.18,-4.31,-1.44,1.44,4.31,7.18].forEach(u=>s<1&&strip(F,sOf(F,u),.72,.14)),strip(F,s,.68,.1);
    else if(k==='N'&&L>12)for(const u of[-7.85,7.85,-4.66,4.66]){st(1.04);pil(F,sOf(F,u),1.0,.26);strip(F,sOf(F,u),1.15,.22)}
    else if(k==='E'&&L>12)for(const y of[-8.93,-6.06,-3.19,-.32,2.55,5.42]){pil(F,sOf(F,y),.86,.24);strip(F,sOf(F,y),.8,.14)}
    else if(k==='W'&&L>12)for(const s of[.34,L-.34]){pil(F,s,.62,.12);strip(F,s,.68,.1)}
    if(L>5&&L<7.5&&k!=='S'&&Math.abs(k==='N'?F.a[0]+F.b[0]:F.a[1]+F.b[1])>28){st(1.02);for(const[y0,y1]of[[B1+.95,A0-.5],[AT+.3,UC-.3]]){const ws=pick(F,y0<20?FF[k]:ATT[k]),s=ws[0]?.[0]??L/2,w=(ws[0]?.[1]??.6)+.3;const b0=y0<20?[y0,17.37+.7]:[y0,24.4];B.box(F,1.05,s-w,y0,y1,0,.05,'fl');B.box(F,s+w,L-1.05,y0,y1,0,.05,'fr');B.box(F,s-w,s+w,b0[1],y1,0,.05,'f');B.q(F,[1.05,y1,0],[L-1.05,y1,0],[L-1.05,y1,.05],[1.05,y1,.05],[0,1,0],'t')}}}
  // ---------------------------------------------------------------- colonnades to the garden and the park: six columns on an arcade
  function colonnade(F,c,d){const X=[-7.18,-4.31,-1.44,1.44,4.31,7.18].map(x=>c+x),a=c-7.75,z=c+7.75;sel(F.at(c,d));const fw=d+.48;
    const A=fr(F.at(a,0),F.at(a,fw),7,13,0,1),Z=fr(F.at(z,fw),F.at(z,0),7,13,1,0),M=fr(F.at(a,fw),F.at(z,fw),7,13.2,1,1),o=c-a;
    big(()=>{const ar=[-5.74,-2.87,0,2.87,5.74].map(x=>op(o+x,.95,6.9,12.06,{r:.95,k:'open',D:.75,sill:0,lc:[MAT.ASHLAR,BATHD]}));wall(M,0,M.L,G0,RT,ar,rs);chan(M,ar);for(const q of[A,Z]){wall(q,0,q.L,G0,RT,[],rs);chan(q,[])};st();B.poly([F.at(a,0),F.at(a,fw),F.at(z,fw),F.at(z,0)].map(p=>p.slice(0,2)),[],B1,1,ctx.triF);st(.8);B.poly([F.at(a,0),F.at(a,fw),F.at(z,fw),F.at(z,0)].map(p=>p.slice(0,2)),[],RT-.05,-1,ctx.triF);const I=fr(F.at(z,fw-.75),F.at(a,fw-.75),0,0,0,0,0);wall(I,0,I.L,G0,RT,ar.map(q=>({...q,a:I.L-q.z,z:I.L-q.a,k:'none'})),()=>st(.85))});
    for(const q of[A,M,Z]){st(.94);B.mould(q,0,q.L,[[.1,G0],[.1,7.5],[0,7.6]]);st();B.mould(q,0,q.L,[[0,RT],[.06,RT+.03],[.06,RT+.1],[.02,RT+.13],[.02,B1-.24],[.13,B1-.1],[.13,B1-.05],[0,B1]])}
    if(!low)for(const x of[-5.74,-2.87,0,2.87,5.74]){st(1.03);B.box(M,o+x-.16,o+x+.16,11.95,RT,0,.06,'flr')}
    big(()=>{for(const s of X)cor(F,s,d,.43,B1+.16,A0);
      const E=[fr(F.at(a+.16,0),F.at(a+.16,d+.34),0,0,0,1,0),fr(F.at(a+.16,d+.34),F.at(z-.16,d+.34),0,0,1,1,0),fr(F.at(z-.16,d+.34),F.at(z-.16,0),0,0,1,0,0)];for(const q of E){st();B.panel(q,0,q.L,A0,21);entab(q,0,q.L)}const top=[F.at(a-.5,0),F.at(a-.5,d+1),F.at(z+.5,d+1),F.at(z+.5,0)].map(p=>p.slice(0,2));mt(MAT.LEAD,[138,140,136]);B.poly(top,[],AT-.02,1,ctx.triF);st(.8);B.poly([F.at(a+.2,0),F.at(a+.2,d+.3),F.at(z-.2,d+.3),F.at(z-.2,0)].map(p=>p.slice(0,2)),[],A0+.06,-1,ctx.triF);const J=fr(F.at(z-.2,d-.34),F.at(a+.2,d-.34),0,0,0,0,0);B.panel(J,0,J.L,A0,A0+.5)});
    // scrolled iron guards between the columns
    for(let i=0;i<5;i++)irons(F,X[i]+.5,X[i+1]-.5,B1+.02,.92,d+.12)}
  function irons(F,a,z,y,h,d){mt(MAT.PLAIN,IRON);for(const q of[y+.06,y+h-.16,y+h-.02])B.box(F,a,z,q,q+.035,d-.02,d+.02,'ftb');const n=low?5:Math.round((z-a)/.3),p=(z-a)/n;for(let i=0;i<=n;i++)B.box(F,a+i*p-.012,a+i*p+.012,y,y+h,d-.012,d+.012,'flr');if(low)return;for(let i=0;i<n;i++){const c=a+(i+.5)*p;for(const[yy,r]of[[y+.27,.11],[y+.56,.11]])for(let j=0;j<8;j++){const t=j*PI/4,u=t+PI/4;B.q(F,[c+Math.cos(t)*r,yy+Math.sin(t)*r,d],[c+Math.cos(u)*r,yy+Math.sin(u)*r,d],[c+Math.cos(u)*(r+.022),yy+Math.sin(u)*(r+.022),d],[c+Math.cos(t)*(r+.022),yy+Math.sin(t)*(r+.022),d],[0,0,1])}}}
  const cen=k=>FS.find(F=>side(F)===k&&F.L>12);colonnade(cen('S'),8.75,1.55);{const F=cen('W');colonnade(F,sOf(F,-1.75),.95)}
  // ---------------------------------------------------------------- north portico over the carriage way
  function portico(){const F=cen('N'),c=8.75,d=25.1-18.5,dk=d+.62,e=5.35;const sg=fr(F.at(c-e,0),F.at(c-e,dk),7,13.2,0,1),M=fr(F.at(c-e,dk),F.at(c+e,dk),7,13.2,1,1),Z=fr(F.at(c+e,dk),F.at(c+e,0),7,13.2,1,0);sel(F.at(c,d));
    const sq=(x,w)=>op(x,w,6.9,11.45,{k:'open',D:.95,sill:0,lc:[MAT.ASHLAR,BATHD]}),mo=[sq(e-3.6+.35,.95),sq(e,1.35),sq(e+3.6-.35,.95)],so=L=>[sq(L/2+.0,2.0)];
    big(()=>{wall(M,0,M.L,G0,RT,mo,rs);chan(M,mo);for(const q of[sg,Z]){wall(q,0,q.L,G0,RT,so(q.L),rs);chan(q,so(q.L))};const R=[[c-e,0],[c-e,dk],[c+e,dk],[c+e,0]].map(p=>F.at(...p).slice(0,2));st();B.poly(R,[],B1,1,ctx.triF);st(.82);B.poly(R,[],12.0,-1,ctx.triF);
      for(const[A,Zz,ops,L]of[[F.at(c+e,dk-.95),F.at(c-e,dk-.95),mo,M.L]]){const I=fr(A,Zz,0,0,0,0,0);wall(I,0,I.L,G0,12.1,ops.map(q=>({...q,a:I.L-q.z,z:I.L-q.a,k:'none'})),()=>st(.85))}for(const g of[-1,1]){const x=c+g*(e-.95),I=g<0?fr(F.at(x,dk),F.at(x,0),0,0,0,0,0):fr(F.at(x,0),F.at(x,dk),0,0,0,0,0);wall(I,0,I.L,G0,12.1,so(I.L).map(q=>({...q,k:'none'})),()=>st(.85))}});
    for(const q of[sg,M,Z]){st(.94);B.mould(q,0,q.L,[[.1,G0],[.1,7.5],[0,7.6]]);st();B.mould(q,0,q.L,[[0,RT],[.06,RT+.03],[.06,RT+.1],[.02,RT+.13],[.02,B1-.24],[.15,B1-.1],[.15,B1-.05],[0,B1]])}
    big(()=>{for(const x of[-4.66,-3.56,-1.3,1.3,3.56,4.66])cor(F,c+x,d,.46,B1+.18,A0);for(const x of[-4.66,4.66])cor(F,c+x,1.55,.46,B1+.18,A0);
      const w=5.05,f=d+.4,E=[fr(F.at(c-w,0),F.at(c-w,f),0,0,0,1,0),fr(F.at(c-w,f),F.at(c+w,f),0,0,1,1,0),fr(F.at(c+w,f),F.at(c+w,0),0,0,1,0,0)];for(const q of E){st();B.panel(q,0,q.L,A0,21);entab(q,0,q.L)}
      const IN=[fr(F.at(c+w-.8,f-.8),F.at(c-w+.8,f-.8),0,0,0,0,0),fr(F.at(c-w+.8,f),F.at(c-w+.8,0),0,0,0,0,0),fr(F.at(c+w-.8,0),F.at(c+w-.8,f),0,0,0,0,0)];st(.9);for(const q of IN)B.panel(q,0,q.L,A0,A0+.75);st(.8);B.poly([[c-w,0],[c-w,f],[c+w,f],[c+w,0]].map(p=>F.at(...p).slice(0,2)),[],A0+.02,-1,(p,h)=>ctx.triF(p,h));
      // pediment, its slopes running back to the house as a low lead roof
      const G=E[1],hw=w+.7,y=CL+.02,r=2.35,m=G.L/2,V=(s,h,q,n=[0,0,1],k=1)=>B.fv(G,s,h,q,...n,s,h,k);st(.9);B.tri(V(m-hw+.5,AT-.1,.02),V(m+hw-.5,AT-.1,.02),V(m,AT+r-.38,.02));
      for(const g of[-1,1]){const l=Math.hypot(hw,r),n=[g*r/l,hw/l,0];st();for(const[o0,o1,x]of[[-.34,-.16,.3],[-.16,.06,.62],[.06,.16,.7]])B.q(G,[m+g*hw,y+o0+.12,x],[m,y+r+o0,x],[m,y+r+o1,x],[m+g*hw,y+o1+.12,x],[0,0,1]);B.q(G,[m+g*hw,y-.04,.62],[m,y+r-.16,.62],[m,y+r-.16,.02],[m+g*hw,y-.04,.02],[-n[0],-n[1],0],'t',[.55,.55,.4,.4]);
        mt(MAT.LEAD,[138,142,140]);B.q(G,[m+g*hw,y+.28,.7],[m,y+r+.16,.7],[m,y+r+.16,-1.1],[m+g*hw,y+.28,-1.1],n,'t');if(!low){st();const N=20;for(let i=0;i<N;i++){const t=(i+.4)/N,s=m+g*hw*(1-t*.97),h=y+.12+(r-.12)*t*.97-.42;B.box(G,s-.06,s+.06,h-.07,h+.1,.1,.3,'flrb')}}}
      mt(MAT.LEAD,[138,142,140]);B.poly([[c-hw,0],[c-hw,f+.5],[c+hw,f+.5],[c+hw,0]].map(p=>F.at(...p).slice(0,2)),[],AT-.01,1,ctx.triF);st(.9);{const Bk=V(m-hw,y+.28,-1.1,[0,0,-1]),Bm=V(m+hw,y+.28,-1.1,[0,0,-1]),Bt=V(m,y+r+.16,-1.1,[0,0,-1]);B.tri(Bk,Bt,Bm);B.q(G,[0,AT-.3,-1.1],[G.L,AT-.3,-1.1],[G.L,y+.28,-1.1],[0,y+.28,-1.1],[0,0,-1])}
      // arms and scrolling foliage in the tympanum
      st(.86);if(!low){lump(B,G,m,AT+.95,.42,.55,.22,.02);lump(B,G,m,AT+1.6,.24,.2,.16,.02);for(const g of[-1,1])for(const[x,h,a,b]of[[.75,.85,.34,.3],[1.3,.6,.36,.22],[1.9,.46,.34,.18],[2.5,.34,.3,.13],[3.1,.24,.28,.09],[.55,1.3,.18,.18]])lump(B,G,m+g*x,AT+h,a,b,.14,.02,g*.3)}});
    for(const[Q,a,z]of[[sg,2.0,dk-1.0],[Z,1.0,dk-2.0],[M,1.35,e-1.75],[M,e-.85,e+.85],[M,e+1.75,2*e-1.35]])bal(Q,a,z,B1,.98,[],.26,{pw:.2});
    // lantern hanging in the middle
    const p=F.at(c,d*.66);mt(MAT.PLAIN,IRON);B.lathe(p[0],p[1],[[.02,16.9],[.02,A0]],4);B.lathe(p[0],p[1],[[0,15.3],[.1,15.35],[.26,15.5],[.34,16.4],[.36,16.45],[.14,16.75],[.1,16.95],[0,17]],6);ctx.glow?.push([p[0],p[1],15.9,.6]);
    // balustraded areas either side, and steps up to the door
    for(const g of[-1,1]){const a=g<0?fr(P(16.0+6.9,20.3),P(5.6,20.3),0,0,0,0,0):fr(P(-5.6,20.3),P(-22.9,20.3),0,0,0,0,0);const y=GH(...a.at(a.L/2,0))-.02;sel(a.at(a.L/2,0));bal(a,0,a.L,y+.25,.95,[a.L/4,a.L/2,a.L*.75],.3,{pw:.5});st(.9);B.box(a,0,a.L,y-.4,y+.25,-.36,.06,'flrt');ctx.colliders.push(['w',...a.p[0],...a.p[1]])}
    st(.95);for(let i=0;i<3;i++){const Q=fr(F.at(c-2.2-i*.35,.5+i*.34),F.at(c+2.2+i*.35,.5+i*.34),0,0,0,0,0);B.box(Q,0,Q.L,6.6,7.68-i*.15,-1,0,'flrt')}
    for(const[x,y]of[[c-e+.5,dk-.5],[c+e-.5,dk-.5],[c-e+.5,.5],[c+e-.5,.5]]){const q=F.at(x,y);ctx.colliders.push([q[0],q[1],.8])}}
  portico();
  // ---------------------------------------------------------------- roofs, lantern over the staircase hall, stacks, flagpole
  big(()=>{mt(MAT.LEAD,LEAD);B.poly(half.map(p=>P(...p)),[],PB+.05,1,ctx.triF);const r=(u0,u1,v0,v1,h)=>{roof([P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)],PB+.1,h,LEAD,{m:MAT.LEAD});sel(P((u0+u1)/2,(v0+v1)/2))};r(-21.3,21.3,-19.6,-10.5,27.5);r(-21.3,21.3,8.4,16.6,27.5);r(-21.3,-11.5,-10,8,27.4);r(11.5,21.3,-10,8,27.4);
    const u=7.2,w=5.4,c0=-1.6,pts=[[-u,c0-w],[u,c0-w],[u,c0+w],[-u,c0+w]];for(let i=0;i<4;i++){const F=fr(P(...pts[i]),P(...pts[(i+1)%4]),26,30,1,1);const n=Math.round(F.L/2.05),p=F.L/n;wall(F,0,F.L,PB,29.3,[...Array(n)].map((_,k)=>op((k+.5)*p,.68,27.2,28.9,{r:.68,f:WHITE,D:.15,sill:0,bw:.06})),st);st();B.mould(F,0,F.L,[[0,26.9],[.08,26.95],[.08,27.05],[0,27.1]]);B.mould(F,0,F.L,[[0,29.2],[.08,29.25],[.12,29.4],[.34,29.46],[.38,29.66],[0,29.75]])}roof(pts.map(p=>P(...p)),29.7,31.4,LEAD,{m:MAT.LEAD,hip:5.2})});
  for(const[x,y,L,a]of[[-16,-5,2.2,1],[16,-5,2.2,1],[-16,4,2.2,1],[16,4,2.2,1],[-10,-15.5,2.4,0],[10,-15.5,2.4,0],[-10,12.5,2.4,0],[10,12.5,2.4,0]])K.stack(P(x,y),31.8*PI/180+(a?PI/2:0),L,.95,26.4,28.6,4,[196,182,150],{ph:.5});
  {const p=P(0,-1.6);sel(p);mt(MAT.PLAIN,[226,226,222]);B.lathe(...p,[[.08,30.5],[.05,39.4],[.1,39.45],[0,39.6]],6)}
  // paving where the surveyed outline is wider than the walls
  mt(MAT.YORK,[168,163,152]);B.sel(...O,'base');B.poly([[-1160.22,-651.67],[-1173.97,-659.1],[-1174.71,-662.3],[-1157.2,-691.64],[-1152.42,-693.83],[-1115.69,-670.28],[-1133.8,-639.52],[-1136.9,-634.99],[-1151.24,-644.07],[-1154.03,-639.12],[-1164.28,-644.95],[-1162.94,-647.29]].reverse(),[],(x,y)=>GH(x,y)+.01,1,ctx.triF);
  // solid outline for walkers
  for(let i=0;i<half.length;i++){const a=P(...half[i]),b=P(...half[(i+1)%half.length]);ctx.colliders.push(['w',...a,...b])}
}
