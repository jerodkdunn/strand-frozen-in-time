// St Peter's, Eaton Square (Henry Hakewill, 1824-27, rebuilt 1837; east end by Sir Arthur Blomfield, 1872-75): a six-columned Greek Ionic
// portico, a low temple body of pale brick with stone dressings, a clock tower over the porch, and yellow-brick transepts with a chancel behind.
// Measured from matched photographs, the survey outline and the national laser survey.
// Local axes: the origin is the middle of the portico's front edge; u runs back along the church (north-east), v to the left of it (north-west).
// Heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=bfe8897f';
import{kit,claim}from'./lm_picc_kit.js?v=bfe8897f';
import{lump}from'./orders.js?v=bfe8897f';
import{sign}from'./facade.js?v=bfe8897f';
const O=[-1856.52,-1338.855],U=[.70944,.70476],V=[-.70476,.70944],PI=Math.PI,cos=Math.cos,sin=Math.sin;
const P=(u,v)=>[O[0]+u*U[0]+v*V[0],O[1]+u*U[1]+v*V[1]];
// stone: warm where it has weathered, paler where the rain washes it; two bricks; copper, lead, slate; gilding
const BATH=[170,146,106],PALE=[186,171,140],GREY=[160,151,131],GAULT=[160,150,124],STOCK=[157,147,115],DRESS=[136,123,95],LEAD=[134,142,148],SLATE=[96,102,112],COPPER=[98,128,110],DARK=[34,36,40],IRON=[22,23,25],GOLD=Object.assign([222,178,84],{mt:.95});
const W=10.55,FL=8.59,HC=18.98,HA=20.06,HB=21.27,HT=21.7,RIDGE=24.4;      // body half width; floor, capital top, architrave top, frieze top, cornice top
const BODY=[[-.1,-11.3],[34.4,-10.9],[34.4,-15.72],[48.62,-15.72],[48.6,-12],[54.7,-12],[54.7,10.4],[48.85,10.4],[48.85,14.8],[43.1,14.8],[43.1,15.84],[34.0,15.84],[34.0,10.9],[-.1,11.3]];
const FENCE=[[-12.3,16],[-10.9,-22.1],[54.3,-22.05]];
export function plan(ctx){const D=ctx.D;claim(ctx,[11959],'peter',[BODY.map(p=>P(...p)),[[-2.2,-11],[0,-11],[0,11],[-2.2,11]].map(p=>P(...p))]);
  const loc=(x,y)=>{x-=O[0];y-=O[1];return[x*U[0]+y*U[1],x*V[0]+y*V[1]]};
  // our own railings stand where the survey's plain ones did
  D.fence=(D.fence||[]).filter(f=>!(f[0]===0&&f[1].some(p=>{const[u,v]=loc(p[0],p[1]);return Math.abs(u+10.62)<.6&&Math.abs(v+22.2)<.6})));
  // the shrub by the south wall is a small one
  (D.pt?.tree||[]).forEach((t,i)=>{const[u,v]=loc(t[0],t[1]);if(Math.hypot(u-6.1,v+15)<1&&D.th)D.th[i]=42})}
export function build(ctx){
  const K=kit(ctx),{B,low,set,bake,wall,jamb,pane,arc,slab,mld,run,op,poly,box}=K;B.ao=1;B.flag=0;
  const A=MAT.ASHLAR,BR=MAT.BRICK,PL=MAT.PLAIN,mul=(c,k)=>c.map(v=>Math.min(255,v*k));
  const bath=(k=1)=>set(A,mul(BATH,k)),pale=(k=1)=>set(A,mul(PALE,k)),grey=(k=1)=>set(A,mul(GREY,k)),gault=(k=1)=>set(BR,mul(GAULT,k)),stock=(k=1)=>set(BR,mul(STOCK,k)),dress=(k=1)=>set(A,mul(DRESS,k));
  // stones laid one by one, no two quite alike: k tone, ch course height, bl stone length, top = a slope that cuts them off
  const h2=(i,j)=>{const x=sin(i*127.1+j*311.7)*43758.5453;return x-Math.floor(x)},blk=(F,a,z,y0,y1,c,o={})=>{const{k=1,ch=.55,bl=1.3,d=0,va=.16,top,sd=0,dark=.16,hot:hh=1}=o;if(low&&!top){set(A,mul(c,k));B.panel(F,a,z,y0,y1,d);return}const n=low?1:Math.max(1,Math.round((y1-y0)/ch)),m=low?4:Math.max(1,Math.round((z-a)/bl));for(let j=0;j<n;j++){const b0=y0+(y1-y0)*j/n,b1=y0+(y1-y0)*(j+1)/n,sh=j%2?.5:0,X=[a];for(let i=0;i<=m;i++){const x=a+(z-a)*(i+sh)/m;if(x>a+.05&&x<z-.05)X.push(x)}X.push(z);if(top&&low)X.splice(0,X.length,a,(a+z)/2,z);for(let i=0;i<X.length-1;i++){const t=h2(i+sd*7,j+sd*3),x0=X[i],x1=X[i+1];let q0=b1,q1=b1;if(top){q0=Math.min(b1,top(x0));q1=Math.min(b1,top(x1));if(q0<=b0+.005&&q1<=b0+.005)continue;q0=Math.max(q0,b0);q1=Math.max(q1,b0)}const hot=!hh?[1,1,1]:h2(j+sd,i+5)>.82?[1.02,.95,.85]:h2(i,j+sd+9)>.8?[.86,.87,.9]:[1,1,1];set(A,mul(c,k*(1-va/2+va*t)*(j===n-1&&n>2?1-dark*h2(i+3,sd):1)).map((v,e)=>v*hot[e]));B.q(F,[x0,b0,d],[x1,b0,d],[x1,q1,d],[x0,q0,d],[0,0,1])}}};
  // a run of moulding cut into stones of slightly different tone
  const mstone=(F,a,z,pr,c,o={})=>{const n=low?1:Math.max(1,Math.round((z-a)/(o.bl||1.6)));for(let i=0;i<n;i++){const t=h2(i+(o.sd||0)*5,(o.sd||0)+2),g=h2(i+9,(o.sd||0)+4);set(A,mul(c,(o.k||1)*(.9+.17*t)).map((v,e)=>v*(g>.84?[.84,.86,.9][e]:g<.16?[1.02,.95,.86][e]:1)));mld(F,a+(z-a)*i/n,a+(z-a)*(i+1)/n,pr,{m0:i?K.E:o.m0||K.E,m1:i<n-1?K.E:o.m1||K.E})}};
  const at=(u,v,k='hero')=>B.sel(...P(u,v),k),fine=(u,v,f)=>{if(low)return;at(u,v,'hi');const b=B.bake;B.bake=false;f();B.bake=b;at(u,v)};
  // walls in church axes. SE runs forward (outside = -v), NW runs back (+v), SW is a front (-u), NE the back (+u). S turns u or v into distance along the wall
  const fr=(a,b,y0=0,y1=0,o)=>{const F=K.fr(P(...a),P(...b),y0,y1,o);F.S=F.S;return F};
  const SE=(u0,u1,v,y0,y1,o)=>{const F=fr([u0,v],[u1,v],y0,y1,o);F.s=u=>u-u0;return F},NW=(u0,u1,v,y0,y1,o)=>{const F=fr([u1,v],[u0,v],y0,y1,o);F.s=u=>u1-u;return F};
  const SW=(v0,v1,u,y0,y1,o)=>{const F=fr([u,v1],[u,v0],y0,y1,o);F.s=v=>v1-v;return F},NE=(v0,v1,u,y0,y1,o)=>{const F=fr([u,v0],[u,v1],y0,y1,o);F.s=v=>v-v0;return F};
  const rc=(u0,u1,v0,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(p=>P(...p)),top=(u0,u1,v0,v1,h,up=1)=>poly(rc(u0,u1,v0,v1),h,up);
  const four=(u0,u1,v0,v1,y0=0,y1=0,o)=>[SE(u0,u1,v0,y0,y1,o),NE(v0,v1,u1,y0,y1,o),NW(u0,u1,v1,y0,y1,o),SW(v0,v1,u0,y0,y1,o)];
  const ring=(u0,u1,v0,v1,pr,o={})=>run(rc(u0,u1,v0,v1),pr,{closed:1,...o});
  const quad=(a,b,c,d,ao=1,dn=0)=>{const q=[a,b,c,d].map(([u,v,h])=>[...P(u,v),h]),e=(i,j)=>[0,1,2].map(k=>q[j][k]-q[i][k]),x=e(0,1),y=e(0,2);let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...n)||1;n=n.map(k=>k/l);if((n[2]<0)!==!!dn)n=n.map(k=>-k);const L=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),H=Math.hypot(a[0]-d[0],a[1]-d[1],a[2]-d[2]),t=[[0,0],[L,0],[L,H],[0,H]],id=q.map((p,i)=>B.v(...p,...n,t[i][0],t[i][1],1/2048,1/2048,ao));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};
  const roof=(...q)=>{quad(...q);quad(...q.map(([u,v,h])=>[u,v,h-.03]),.6,1)};   // slates with their underside
  // ------------------------------------------------------------ the Greek Ionic column: scrolls front and back, a waisted bolster between them
  function ionic(u,v,r,h0,h1,o={}){const F=fr([u,v+1],[u,v-1]),[x,y]=P(u,v),rt=r*.9,vs=o.vs||1,cp=r*1.42*vs,y1=h1-cp,b0=h0+(o.pl??0),bk=B.bake,sc=o.c||PALE,col=(k=1)=>set(A,mul(sc,k));col();
    B.bake=true;if(o.pl)box(F,1-r*1.36,1+r*1.36,h0,b0,-r*1.36,r*1.36,'flrt');if(o.pl)B.q(F,[1-r*1.36,h0,-r*1.36],[1+r*1.36,h0,-r*1.36],[1+r*1.36,b0,-r*1.36],[1-r*1.36,b0,-r*1.36],[0,0,-1]);
    B.lathe(x,y,low?[[r*1.33,b0],[r*1.33,b0+r*.22],[r*1.12,b0+r*.3],[r*1.2,b0+r*.52],[r,b0+r*.66]]:[[r*1.3,b0],[r*1.36,b0+r*.08],[r*1.36,b0+r*.17],[r*1.28,b0+r*.25],[r*1.13,b0+r*.28],[r*1.1,b0+r*.38],[r*1.18,b0+r*.42],[r*1.23,b0+r*.5],[r*1.18,b0+r*.58],[r*1.05,b0+r*.61],[r*1.0,b0+r*.72]],o.sg||24);
    // what casts the shade is a plain drum; the eye sees 24 flutes with narrow fillets
    const sy=b0+r*.72,R=t=>r-(r-rt)*Math.pow(t,1.5);
    {const T=B.bakeTris,n=8;for(let i=0;i<n;i++){const a=i*2*PI/n,c=(i+1)*2*PI/n,p=(t,q,h)=>[x+cos(t)*q,h,-(y+sin(t)*q)];T.push(...p(a,r,sy),...p(c,r,sy),...p(c,rt,y1),...p(a,r,sy),...p(c,rt,y1),...p(a,rt,y1));if(B.bakeCol)for(let k=0;k<2;k++)B.bakeCol.push(...B.c)}}B.bake=false;
    if(o.plain||low)B.lathe(x,y,[0,.35,.7,1].map(t=>[R(t),sy+(y1-sy)*t]),low?16:20);
    else{const N=24,rows=[];for(const t of[0,.012,.33,.66,.985,1]){const q=R(t),h=sy+(y1-sy)*t,end=t===0||t===1,row=[];for(let i=0;i<=N*4;i++){const k=i%4,f=Math.floor(i/4),a=(f+[.0,.16,.58,1.0][k])*2*PI/N,dp=end?0:k===2?.105:0,c=cos(a),s=sin(a),g=q*(1-dp),tl=end?0:k===1?.9:k===3?-.9:0,l=1/Math.hypot(1,tl);row.push(B.v(x+c*g,y+s*g,h,(c-s*tl)*l,(s+c*tl)*l,0,a*r,h,1/2048,1/2048,k===2&&!end?.55:k===1||k===3?.86:1))}rows.push(row)}
      for(let j=0;j<rows.length-1;j++)for(let i=0;i<N*4;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],d=rows[j+1][i];B.tri(a,b,c);B.tri(a,c,d)}}
    // necking, then the echinus
    col(.96);B.lathe(x,y,[[rt*1.0,y1-.02],[rt*1.07,y1],[rt*1.07,y1+cp*.05],[rt*1.0,y1+cp*.07],[rt*1.0,y1+cp*.26],[rt*1.18,y1+cp*.42],[rt*1.2,y1+cp*.52],[rt*1.0,y1+cp*.6]],low?12:20);
    if(!low&&!o.plain)fine(u,v,()=>{col(.94);for(const e of[-1,1]){const G=e<0?F:fr([u,v-1],[u,v+1]);for(let i=-2;i<=2;i++)lump(B,G,1+i*rt*.34,y1+cp*.44,rt*.13,cp*.1,rt*.16,rt*Math.sqrt(1.25-(i*.34)**2)-.02)}});
    // scrolls: centres at cx either side, radius q; the face stands at depth D
    const q=r*.67*vs,cx=r*(.03+1.03*vs),hy=y1+cp*.47,D=r*.98,hs=low?10:22;col();B.bake=true;
    for(const e of[-1,1]){const G=e<0?F:fr([u,v-1],[u,v+1]);
      // the band that joins the two scrolls, sagging a little in the middle
      const n=low?2:6,X=i=>-cx+2*cx*i/n,sag=i=>hy-q*.02-q*.2*(1-(2*i/n-1)**2)*-1,tp=y1+cp*.9;for(let i=0;i<n;i++){const a=1+X(i),b=1+X(i+1);B.q(G,[a,sag(i),D*.94],[b,sag(i+1),D*.94],[b,tp,D*.94],[a,tp,D*.94],[0,0,1],'f',[.72,.72,.95,.95]);B.q(G,[a,sag(i),0],[b,sag(i+1),0],[b,sag(i+1),D*.94],[a,sag(i),D*.94],[0,-1,0],'t',[.3,.3,.6,.6])}
      if(!low)for(const[y0,y2]of[[tp-q*.16,tp],[hy+q*.2,hy+q*.32]])box(G,1-cx,1+cx,y0,y2,D*.9,D,'fbt');
      for(const g of[-1,1]){const c=1+g*cx;
        // the disc behind, its rim, and a raised spiral of two and a half turns
        const V0=B.fv(G,c,hy,D*.9,0,0,1,0,0,.7),I=[];for(let i=0;i<=hs;i++){const t=i*2*PI/hs;I.push(B.fv(G,c+cos(t)*q*.96,hy+sin(t)*q*.96,D*.9,0,0,1,cos(t),sin(t),.66))}for(let i=0;i<hs;i++)B.tri(V0,I[i],I[i+1]);
        const m=low?10:46,w=q*(low?.17:.12),z=D*1.04,S=i=>{const t=i/m,a=PI/2-g*-1*0+(g>0?1:-1)*-1*t*(low?2*PI:5*PI),ro=q*(low?1:Math.pow(1-t*.9,1.25)*1+.06);return[a,ro]};
        for(let i=0;i<m;i++){const[a0,r0]=S(i),[a1,r1]=S(i+1),w0=low?w*1.4:Math.min(w,r0*.42),w1=low?w*1.4:Math.min(w,r1*.42),p=(a,ro,d)=>[c+cos(a)*ro,hy+sin(a)*ro,d],am=(a0+a1)/2;B.q(G,p(a0,r0-w0,z),p(a1,r1-w1,z),p(a1,r1,z),p(a0,r0,z),[0,0,1]);if(!low){B.q(G,p(a0,r0,D*.9),p(a1,r1,D*.9),p(a1,r1,z),p(a0,r0,z),[cos(am),sin(am),0],'s',[.5,.5,.9,.9]);B.q(G,p(a0,r0-w0,D*.9),p(a1,r1-w1,D*.9),p(a1,r1-w1,z),p(a0,r0-w0,z),[-cos(am),-sin(am),0],'s',[.5,.5,.9,.9])}}
        if(!low)K.ring(G,c,hy,0,q*.13,D*.9,D*1.08,8)}}
    // bolsters, waisted in the middle and tied with a band
    for(const g of[-1,1]){const pr=low?[[q*.97,D],[q*.7,0],[q*.97,-D]]:[[q*.99,D*.98],[q*.97,D*.8],[q*.78,D*.42],[q*.7,D*.16],[q*.8,D*.12],[q*.8,-D*.12],[q*.7,-D*.16],[q*.78,-D*.42],[q*.97,-D*.8],[q*.99,-D*.98]],n=low?10:18,R_=pr.map(([a,d],j)=>{const A0=pr[Math.max(0,j-1)],B0=pr[Math.min(pr.length-1,j+1)];let nr=-(B0[1]-A0[1]),nd=(B0[0]-A0[0]);const l=Math.hypot(nr,nd)||1;nr/=l;nd/=l;const row=[];for(let i=0;i<=n;i++){const t=i*2*PI/n;row.push(B.fv(F,1+g*cx+cos(t)*a,hy+sin(t)*a,d,cos(t)*nr,sin(t)*nr,nd,t*a,d,.9-.25*(sin(t)<-.3)))}return row});for(let j=0;j<R_.length-1;j++)for(let i=0;i<n;i++){B.tri(R_[j][i],R_[j][i+1],R_[j+1][i+1]);B.tri(R_[j][i],R_[j+1][i+1],R_[j+1][i])}}
    // thin moulded abacus
    const ab=r*1.14,a0=y1+cp*.88,hh=h1;col();const pa=rc(u-ab,u+ab,v-ab,v+ab);run(pa,low?[[0,a0],[.05*r,hh]]:[[0,a0],[.02*r,a0],[.1*r,a0+(hh-a0)*.55],[.1*r,hh]],{closed:1});poly(pa,a0,-1);poly(pa,hh,1);B.bake=bk}
  // raking cornice over a gable: top line runs from (±hw, e) up to (0, a) about s=c; profile [depth, distance below the top line]
  const rake=(F,c,hw,e,a,pr)=>{for(const g of[-1,1])for(let j=0;j<pr.length-1;j++){const[d0,t0]=pr[j],[d1,t1]=pr[j+1],l=Math.hypot(t0-t1,d1-d0)||1,sl=(a-e)/hw,k=Math.hypot(1,sl),nd=(t0-t1)/l,nh=-(d1-d0)/l;if(l<1e-4)continue;B.q(F,[c+g*hw,e-t0,d0],[c,a-t0,d0],[c,a-t1,d1],[c+g*hw,e-t1,d1],[nh*g*sl/k,nh/k,nd],Math.abs(nh)>.7?'t':'f',nh<-.5?[.5,.5,.6,.6]:null)}};
  // ============================================================ the temple body
  const EN=h=>[[0,HC],[0,HA-.1],[.04,HA-.08],[.08,HA-.0],[.08,HA+.06],[.01,HA+.08],[.01,HB-.1],[.06,HB-.07],[.12,HB+.02],[.48,HB+.0],[.48,HB+.05],[.52,HB+.06],[.52,HB+.27],[.58,HB+.31],[.62,HT-.02],[.62,HT],...(h?[[h,HT+.02]]:[])];
  at(1,0);
  // ---- steps and floor of the portico
  const g0=Math.min(ctx.GH(...P(-1,-9)),ctx.GH(...P(-1,9)),ctx.GH(...P(2,-11.6)))-.3,NS=4,rise=(FL-.12-(g0+.3))/NS;
  bake(true,()=>{for(let i=0;i<=NS-1;i++){const t=FL-.12-rise*i,o=.34*i;set(MAT.YORK,mul([176,166,146],1-.02*i));const p=[[3.4,-10.95-o],[3.4,10.95+o],[-.35-o,10.95+o],[-.35-o,-10.95-o]].map(q=>P(...q));const q=[p[1],p[2],p[3],p[0]];run(q,low?[[0,i===NS-1?g0:t-rise-.01],[0,t]]:[[-.03,i===NS-1?g0:t-rise-.01],[-.03,t-.05],[0,t-.04],[0,t-.012],[-.012,t]],{});top(-.35-o,3.4,-10.95-o,10.95+o,t)}});
  top(0,5.4,-10.4,10.4,FL-.11);for(const g of[-1,1])for(let i=0;i<NS;i++){const t=FL-.12-rise*i,o=.34*i,F=g<0?NE(-10.95-o,-10.5,3.4):NE(10.5,10.95+o,3.4);set(MAT.YORK,[160,152,134]);B.panel(F,0,F.L,g0,t)}
  pale(.7);top(-.62,.02,-11.32,11.32,HT+.004);
  {const a=P(-.6,-11.2),b=P(-.6,11.2);void a;void b}
  // ---- six columns
  for(let i=0;i<6;i++)ionic(.57,-9.94+3.976*i,.585,FL-.12,HC,{pl:.3}),K.post(P(.1,-9.94+3.976*i-.4),P(.1,-9.94+3.976*i+.4)),K.post(P(1.1,-9.94+3.976*i-.4),P(1.1,-9.94+3.976*i+.4)),K.post(P(.1,-9.94+3.976*i-.4),P(1.1,-9.94+3.976*i-.4)),K.post(P(.1,-9.94+3.976*i+.4),P(1.1,-9.94+3.976*i+.4));
  at(1,0);
  // ---- the entablature, all round
  const E1=34.4,EB=12.05,XF=.1,vF=10.7,sF=SW(-vF,vF,0,HC,HT+2.8),sS=SE(0,E1,-vF,HC,HT),sN=NW(0,E1,vF,HC,HT);
  bake(true,()=>{for(const F of[sF,sS,sN]){const pr=EN(0),f=F===sF,S=F===sS,cutAt=[[0,5,f?1.0:.97,PALE,3.97],[5,11,1.0,BATH,1.9],[11,pr.length-1,.8,PALE,1.25]];
    for(const[a,b,k,c,bl]of cutAt){const q=pr.slice(a,b+1),q2=q.map(([d,t])=>[d-XF,t]),sd=a+(f?0:S?20:40);if(f)mstone(F,0,F.L,q,c,{k,bl,sd,m0:1,m1:1});else if(S){mstone(F,0,EB,q,c,{k,bl,sd,m0:1,m1:0});mstone(F,EB,F.L,q2,c,{k:k*1.04,bl,sd:sd+1,m0:0,m1:K.E})}else{mstone(F,F.L-EB,F.L,q,c,{k,bl,sd,m0:0,m1:1});mstone(F,0,F.L-EB,q2,c,{k:k*1.04,bl,sd:sd+1,m0:K.E,m1:0})}
      // the little step where the porch end stops
      if(!f){set(A,mul(c,k*.9));for(let j=0;j<q.length-1;j++){const[d0,t0]=q[j],[d1,t1]=q[j+1],e=F.s(EB),n=S?1:-1;B.q(F,[e,t0,d0-XF],[e,t0,d0],[e,t1,d1],[e,t1,d1-XF],[n,0,0],'s')}}}}});
  // joints of the big cornice stones along the front
  // inner face of the portico beam, its soffit and the ceiling
  bake(true,()=>{pale(.9);for(const q of[NW(1.14,5.2,-9.45),SE(1.14,5.2,9.45),NE(-9.45,9.45,1.14)])B.panel(q,0,q.L,HC,HA-.35);for(const g of[-1,1])for(const[a,b,w]of[[3.4,EB,vF],[EB,34.4,vF-XF]])poly(rc(a,b,g<0?-w:10.3,g<0?-10.3:w),HC-.004,-1);poly(rc(0,1.14,-vF,vF),HC,-1);poly(rc(1.14,5.2,-vF,-9.45),HC,-1);poly(rc(1.14,5.2,9.45,vF),HC,-1);set(MAT.STUCCO,[176,168,150]);poly(rc(1.14,5.2,-9.45,9.45),HA-.4,-1)});
  if(!low)for(let i=1;i<5;i++){pale(.86);const v=-9.94+3.976*i,G=[SE(1.14,5.2,v-.35,0,0),NW(1.14,5.2,v+.35,0,0)];for(const F of G)B.panel(F,0,F.L,HA-.62,HA-.4);poly(rc(1.14,5.2,v-.35,v+.35),HA-.62,-1)}
  // ---- pediment
  bake(true,()=>{const c=vF;blk(sF,0,2*c,HT,RIDGE-.45,[176,156,120],{ch:.52,bl:1.5,d:.01,sd:3,va:.22,top:x=>HT+.06+(RIDGE-.5-HT)*(1-Math.abs(x-c)/c)});pale(.9);
    rake(sF,c,11.32,HT+.02,RIDGE,low?[[.02,.62],[.48,.5],[.5,.16],[.62,0]]:[[.01,.66],[.05,.63],[.11,.54],[.46,.53],[.46,.48],[.5,.47],[.5,.26],[.53,.25],[.53,.2],[.57,.17],[.62,.05],[.62,0]])});
  {set(PL,COPPER);for(const g of[-1,1])quad([-.62,g*11.32,HT+.05],[6.6,g*11.32,HT+.05],[6.6,0,RIDGE+.03],[-.62,0,RIDGE+.03]);rake(sF,vF,11.34,HT+.05,RIDGE+.03,[[.6,.05],[.64,.05],[.64,0]]);if(!low)fine(3,0,()=>{set(PL,mul(COPPER,.86));for(const g of[-1,1])for(let u=.2;u<6.4;u+=.62){const h=v=>HT+.05+(RIDGE-.02-HT)*(1-v/11.32);quad([u,g*11.3,h(11.3)+.045],[u+.05,g*11.3,h(11.3)+.045],[u+.05,0,h(0)+.045],[u,0,h(0)+.045])}})
    // the leaf at each corner
    for(const g of[-1,1]){at(0,g*11,'hero');set(PL,mul(COPPER,.8));const F=SW(g*11-.5,g*11+.5,-.3);slab(F,[[.2,HT],[.8,HT],[.86,HT+.16],[.74,HT+.24],[.66,HT+.22],[.6,HT+.36],[.5,HT+.42],[.4,HT+.36],[.34,HT+.22],[.26,HT+.24],[.14,HT+.16]],-.12,.1)}}
  // ---- front wall of the church under the portico, its antae and doors
  at(4,0);const WU=5.2,wf=SW(-9.3,9.3,WU,FL-.2,HA),DR=[op(wf.s(5.45),1.9,FL-.11,12.55),op(wf.s(0),2.3,FL-.11,13.3),op(wf.s(-5.45),1.9,FL-.11,12.55)];
  bake(true,()=>{set(BR,[120,106,84]);wall(wf,0,wf.L,FL-.2,HA-.4,DR);bath(.74);B.mould(wf,0,wf.L,[[.06,FL-.2],[.06,FL+.42],[0,FL+.5]],{m0:K.E,m1:K.E})});
  DR.forEach((p,i)=>{const c=(p.a+p.z)/2,w=p.z-p.a,tp=p.y1;pale(.76);jamb(wf,p,0,-.45,{sill:0});
    // moulded surround with ears, frieze and a cornice
    const t=.34;for(const[a,b]of[[p.a-t,p.a],[p.z,p.z+t]])box(wf,a,b,FL-.11,tp+t,0,.09,'flr');box(wf,p.a,p.z,tp,tp+t,0,.09,'fb');for(const[a,b]of[[p.a-t-.12,p.a-t],[p.z+t,p.z+t+.12]])box(wf,a,b,tp-.25,tp+t,0,.09,'flrb');box(wf,p.a-t,p.z+t,tp+t,tp+t+.3,0,.05,'flr');mld(wf,p.a-t-.3,p.z+t+.3,[[0,tp+t+.3],[.08,tp+t+.32],[.12,tp+t+.4],[.3,tp+t+.42],[.3,tp+t+.52],[.36,tp+t+.58],[.36,tp+t+.62],[0,tp+t+.64]],{m0:0,m1:0});
    // panelled leaves, painted red
    set(PL,[46,13,13]);B.panel(wf,p.a,p.z,p.y0,p.y1,-.42,[.6,.6,.5,.5]);if(!low)fine(4,wf.L/2-c,()=>{for(const e of[-1,1]){const x0=c+(e<0?-w/2+.08:.05),x1=c+(e<0?-.05:w/2-.08);for(const[a,b]of[[.25,1.1],[1.25,2.75],[2.9,tp-p.y0-.2]]){const m=[[x0+.1,x1-.1,p.y0+a,p.y0+b]];for(const[s0,s1,h0,h1]of m){set(PL,[36,10,10]);box(wf,s0,s1,h0,h1,-.42,-.395,'flrt');set(PL,[52,15,14]);box(wf,s0+.07,s1-.07,h0+.07,h1-.07,-.395,-.375,'flrtb')}}}set(PL,[20,18,18]);box(wf,c-.012,c+.012,p.y0,p.y1,-.42,-.405,'f');set(PL,GOLD);for(const e of[-1,1])K.disc(wf,c+e*.13,p.y0+1.15,.04,-.37,8)})});
  // antae: broad stone piers ending the side walls
  const cap=(F,a,z,x=.0,k=1)=>{pale(.95*k);mld(F,a,z,[[x+.0,HC-.5],[x+.03,HC-.48],[x+.03,HC-.43],[x+.0,HC-.42],[x+.0,HC-.34],[x+.06,HC-.28],[x+.09,HC-.2],[x+.06,HC-.17],[x+.13,HC-.1],[x+.13,HC]],{m0:1,m1:1})};
  const foot=(F,a,z,x)=>{bath(.94);mld(F,a,z,[[x+.1,FL-.9],[x+.1,FL+.3],[x+.05,FL+.36],[x+.07,FL+.44],[x+.0,FL+.52]],{m0:1,m1:1})};
  for(const g of[-1,1]){at(3.8,g*10);const v0=g<0?-10.62:9.25,v1=g<0?-9.25:10.62,Q=four(3.45,3.93,v0,v1,0,0),f=SW(v0,v1,3.45,FL-1,HC);bake(true,()=>{blk(f,0,f.L,FL-1,HC,BATH,{ch:.6,bl:1.4,sd:11+g});const a=Q[0],b=Q[2];blk(a,0,a.L,FL-1,HC,BATH,{ch:.6,bl:.6,sd:14});blk(b,0,b.L,FL-1,HC,BATH,{ch:.6,bl:.6,sd:15});bath(.95);B.panel(Q[1],0,Q[1].L,FL-1,HC)});cap(f,0,f.L);for(const q of[Q[0],Q[2]]){cap(q,0,q.L)}foot(f,0,f.L,0);foot(Q[0],0,Q[0].L,0);foot(Q[2],0,Q[2].L,0);
    // inner return of the side wall
    const I=g<0?NW(3.93,WU,-9.3,FL-.2,HA):SE(3.93,WU,9.3,FL-.2,HA);bake(true,()=>{set(BR,[126,112,88]);B.panel(I,0,I.L,FL-.2,HA-.4)})}
  // ---- the two long sides: brick between flat stone pilasters, a round window over a square one, then four tall arched lights
  const AW=[14.45,20.0,25.55,31.1],SP=16.72,side=(mk,g)=>{const F=mk(3.93,E1,g*W,7,HC),s=F.s,y0=Math.min(ctx.GH(...P(8,g*11.5)),ctx.GH(...P(30,g*11.5)))-.5;at(10,g*W);
    const Ow=AW.map(u=>op(s(u),2.2,11.1,SP+1.1,1.1)),rw=op(s(8.75),1.2,11.1,14.1),od=.7,RH=16.85;
    bake(true,()=>{gault(1.06);const c=s(8.75),n=16,x0=c-od,x1=c+od;
      // brickwork, with a round hole for the upper window
      wall(F,0,F.L,y0,HC,[...Ow,rw,{a:x0,z:x1,y0:RH-od,y1:RH+od,r:0}]);for(let i=0;i<n;i++){const a=x0+2*od*i/n,b=x0+2*od*(i+1)/n,k=x=>Math.sqrt(Math.max(0,od*od-(x-c)**2));for(const e of[-1,1]){const p=[a,RH+e*k(a),0],q=[b,RH+e*k(b),0],r=[b,RH+e*od,0],t=[a,RH+e*od,0];B.q(F,p,q,r,t,[0,0,1])}}});
    bath(.98);mld(F,0,F.L,[[.12,y0],[.12,FL+.35],[.05,FL+.44],[0,FL+.46]]);
    // string under the windows and the one they spring from, stopped at the pilasters
    const PS=[[5.85,7.15],[10.5,11.95],[33.0,34.3]],runs=(a,z,h,pr,sk)=>{const X=[[a,z]];let R=[[a,z]];for(const[p,q]of sk){R=R.flatMap(([x,y])=>q<=x||p>=y?[[x,y]]:[[x,p],[q,y]].filter(([m,n])=>n-m>.03))}for(const[x,y]of R){const A=Math.min(s(x),s(y)),Z=Math.max(s(x),s(y));mld(F,A,Z,pr.map(([d,t])=>[d,h+t]))}void X};
    const jam=AW.map(u=>[u-1.12,u+1.12]),JW=AW.map(u=>[u-1.6,u+1.6]);void JW;
    pale(.94);runs(3.93,34.35,10.78,[[0,0],[.1,.02],[.14,.12],[.14,.2],[.06,.28],[0,.3]],PS);pale(.98);runs(11.95,33.0,SP-.35,[[0,0],[.03,.01],[.03,.12],[.07,.15],[.07,.22],[.13,.28],[.13,.34],[0,.36]],jam);
    // pilasters
    for(const[a,b]of PS){const x0=Math.min(s(a),s(b)),x1=Math.max(s(a),s(b)),x=.12;bake(true,()=>{blk(F,x0,x1,y0,HC,BATH,{ch:.62,bl:1.0,d:x,sd:x0*3+g,k:.96});bath(.9);box(F,x0,x1,y0,HC,0,x,'lr')});cap(F,x0,x1,x);foot(F,x0,x1,x)}
    // round window: a broad moulded ring, leaded glass
    const c=s(8.75),RW=(pr,n)=>arc(F,c,RH,pr,n,0,2*PI);pale(.97);RW(low?[[.66,-.3],[.66,.02],[.91,.07],[.95,0]]:[[.64,-.3],[.64,-.02],[.68,.02],[.76,.03],[.78,.07],[.89,.09],[.93,.05],[.95,0]],low?16:36);{const M=B.M,o=B.m,cc=B.c,e=B.emis,p2=B.p2,f=B.flag;const t={a:c-.66,z:c+.66,y0:RH-.66,y1:RH+.66,r:0};void M;void o;void cc;void e;void p2;void f;B.sel(...P(8.75,g*W),'hero');pane(F,{...t,r:.66,y0:RH,n:12},-.28,4,DARK);pane(F,{a:c-.66,z:c+.66,y0:RH-.66,y1:RH,r:0},-.285,4,DARK)}
    // square window with an eared surround
    pale(.97);jamb(F,rw,0,-.3);for(const[a,b]of[[rw.a-.28,rw.a],[rw.z,rw.z+.28]])box(F,a,b,rw.y0,rw.y1+.28,-.02,.07,'flr');box(F,rw.a,rw.z,rw.y1,rw.y1+.28,-.02,.07,'fb');for(const[a,b]of[[rw.a-.37,rw.a-.28],[rw.z+.28,rw.z+.37]])box(F,a,b,rw.y1-.18,rw.y1+.28,-.02,.07,'flrb');box(F,rw.a-.37,rw.z+.37,rw.y1+.28,rw.y1+.34,-.02,.11,'flrtb');pane(F,rw,-.28,1,[54,56,58],{fw:.9});
    const bars=(p,d,nx,hs,x0=.018)=>{if(low)return;set(PL,DARK);for(let i=1;i<nx;i++){const q=p.a+(p.z-p.a)*i/nx;box(F,q-x0,q+x0,p.y0,K.crv(p,q),d,d+.035,'flr')}for(const h of hs)box(F,p.a,p.z,h-x0,h+x0,d,d+.03,'ftb')};
    fine(8.75,g*W,()=>{const R=.64;set(PL,DARK);for(const k of[-.3,0,.3]){const l=Math.sqrt(R*R-k*k);box(F,c+k-.012,c+k+.012,RH-l,RH+l,-.28,-.25,'flr');box(F,c-l,c+l,RH+k-.012,RH+k+.012,-.28,-.25,'ftb')}bars(rw,-.28,4,[11.7,12.3,12.9,13.5],.012)});
    // the tall lights: stone jamb and moulded arch, a second order set back, small leaded panes
    AW.forEach((u,i)=>{const p=Ow[i],c=s(u),sp=SP;at(u,g*W);bath(1);for(const e of[-1,1])box(F,c+e*1.28-.19,c+e*1.28+.19,11.08,SP-.35,-.02,.035,'flr');pale(1);jamb(F,p,0,-.24);
      arc(F,c,sp,low?[[1.1,0],[1.1,.08],[1.36,.1],[1.58,.15],[1.62,0]]:[[1.1,-.02],[1.1,.06],[1.25,.06],[1.25,.09],[1.41,.09],[1.42,.12],[1.5,.17],[1.58,.17],[1.62,.1],[1.62,0]],22);
      const q={...p,a:c-.84,z:c+.84,y0:11.3,y1:sp+.84,r:.84};bath(.96);
      // the inner order closes the gap between the two widths
      for(const e of[-1,1])box(F,c+e*.97-.131,c+e*.97+.131,11.08,sp,-.5,-.22,'flr');arc(F,c,sp,[[.84,-.5],[.84,-.22],[1.11,-.22]],18);box(F,p.a,p.z,11.08,11.3,-.5,-.1,'ft');
      pane(F,q,-.46,1,[58,60,62],{fw:1.6,fh:6});fine(u,g*W,()=>{const hs=[];for(let h=11.9;h<sp+.05;h+=.6)hs.push(h);bars(q,-.46,4,hs,.02);set(PL,DARK);arc(F,c,sp,[[.38,-.46],[.38,-.425],[.42,-.425],[.42,-.46]],10);for(let k=1;k<4;k++){const t=PI*k/4,a=[c+cos(t)*.4,sp+sin(t)*.4],b=[c+cos(t)*.84,sp+sin(t)*.84],n=[-sin(t)*.018,cos(t)*.018];B.q(F,[a[0]-n[0],a[1]-n[1],-.425],[b[0]-n[0],b[1]-n[1],-.425],[b[0]+n[0],b[1]+n[1],-.425],[a[0]+n[0],a[1]+n[1],-.425],[0,0,1])}});
      // little black air grilles between the windows
      {const gx=s(u+2.98);if(i<3){set(PL,[20,20,22]);box(F,gx-.2,gx+.2,15.68,15.9,-.02,.008,'f')}}});
    {const gx=s(12.3);set(PL,[20,20,22]);box(F,gx-.2,gx+.2,15.68,15.9,-.02,.008,'f')}
    K.post(P(4,g*10.9),P(E1,g*10.9))};
  side(SE,-1);side(NW,1);K.post(P(WU-.3,-9.3),P(WU-.3,9.3));for(const g of[-1,1])K.post(P(3.5,g*9.3),P(3.5,g*10.8));
  // ---- roof of the body: low slates rising to a flat lead top
  bake(true,()=>{at(20,0);for(const g of[-1,1]){set(MAT.SLATE,SLATE);quad([6.1,g*11.21,HT+.005],[E1+.2,g*11.21,HT+.005],[E1+.2,g*4.9,23.1],[6.1,g*4.9,23.1])}set(MAT.LEAD,mul(LEAD,.85));for(const g of[-1,1])top(6.1,EB,g<0?-11.33:11.1,g<0?-11.1:11.33,HT+.004);top(6.5,E1+.6,-4.9,4.9,23.1);const F=NE(-11.2,11.2,E1+.2);stock(.95);slab(F,[[.1,18.5],[22.3,18.5],[22.3,HT],[16.1,23.1],[6.3,23.1],[.1,HT]],-.02,0,{edge:false})});
  // ============================================================ the blocks that carry the tower
  at(9.4,-8);
  // full-width attic with a small gable at each end
  {const u0=6.2,u1=11.9,c=(u1-u0)/2,h=24.36,ap=25.0;for(const g of[-1,1]){const F=(g<0?SE:NW)(u0,u1,g*10.62,HT-.1,h),f=SW(g<0?-10.62:6.3,g<0?-6.3:10.62,u0,HT-.1,h),b=NE(g<0?-10.62:6.3,g<0?-6.3:10.62,u1,HT-.1,h);
      bake(true,()=>{for(const q of[f,b])blk(q,0,q.L,HT-.1,h-.3,PALE,{k:.92,sd:21+g,va:.2});pale(.9);for(const q of[f,b])B.panel(q,0,q.L,h-.3,h);const p={a:1.0,z:F.L-1.0,y0:22.3,y1:23.66,r:0};wall(F,0,F.L,HT-.2,h,[p]);jamb(F,p,0,-.07);grey(.9);K.back(F,p,-.07);
        pale(.86);const co=[[0,h-.36],[.04,h-.34],[.06,h-.26],[.2,h-.24],[.2,h-.12],[.26,h-.04],[.26,h]];mld(F,0,F.L,co.slice(0,5).concat([[.0,h-.11]]),{m0:1,m1:1});for(const q of[f,b])mld(q,0,q.L,co,g<0===(q===f)?{m0:K.E,m1:1}:{m0:1,m1:K.E});
        pale(.95);slab(F,[[0,h-.12],[F.L,h-.12],[F.L,h-.05],[c,ap-.18],[0,h-.05]],0,.01,{edge:false});rake(F,c,c+.28,h-.0,ap,[[0,.24],[.2,.22],[.2,.1],[.27,.03],[.27,0]]);
        set(MAT.LEAD,mul(LEAD,.95));const a=g*6.3,z=g*10.82;quad([u0-.28,a,h],[u0-.28,z,h],[u0+c,z,ap],[u0+c,a,ap]);quad([u1+.28,a,h],[u1+.28,z,h],[u0+c,z,ap],[u0+c,a,ap]);
        // the low block over the gable
        pale(.84);const q=[u0+c-.8,u0+c+.8,g<0?-10.45:9.5,g<0?-9.5:10.45];ring(...q,[[0,h],[0,25.2],[.07,25.22],[.07,25.33],[0,25.36]]);top(...q,25.36)})}}
  // the upper attic: plain, with sunk panels in flat corner strips, a small cornice and a blocking course
  {const u0=6.38,u1=12.0,v=6.38,Q=four(u0,u1,-v,v,23,27.44);bake(true,()=>{Q.forEach((F,i)=>{at(9.4,i%2?0:i?5:-5);{const z=i===1||i===3?22.6:24;blk(F,0,F.L,z,26.9,PALE,{k:.9,ch:.62,bl:1.7,sd:30+i,va:.24,dark:.35})}for(const c of[.55,F.L-.55]){box(F,c-.5,c+.5,24,26.88,0,.05,'flr');if(!low){const p={a:c-.3,z:c+.3,y0:24.75,y1:26.6,r:0};grey(.82);B.panel(F,p.a,p.z,p.y0,p.y1,.052);pale(.98);for(const[a,b,y,z]of[[p.a-.06,p.a,p.y0-.06,p.y1+.06],[p.z,p.z+.06,p.y0-.06,p.y1+.06],[p.a,p.z,p.y1,p.y1+.06],[p.a,p.z,p.y0-.06,p.y0]])box(F,a,b,y,z,.05,.085,'flrtb')}}});
      at(9.4,0);grey(.8);ring(u0,u1,-v,v,[[0,26.86],[.05,26.88],[.07,26.94],[.17,26.96],[.19,27.04],[0,27.08]]);pale(.93);ring(u0,u1,-v,v,[[0,27.06],[0,27.36],[.05,27.38],[.05,27.44],[-.3,27.47]]);set(MAT.LEAD,mul(LEAD,.9));top(u0+.3,u1-.3,-v+.3,v-.3,27.47)})}
  // ============================================================ the tower
  const TU=9.27,sq=h=>[TU-h,TU+h,-h,h],lit=(h,y0,y1)=>four(...sq(h),y0,y1,{res:.5}),S=2.55;at(TU,0);
  bake(true,()=>{grey(.66);ring(...sq(2.8),[[0,27.4],[0,28.28],[-.08,28.33],[-.22,28.44],[-.25,28.46]]);const C=lit(S,28.4,31.9);C.forEach((F,i)=>blk(F,0,F.L,28.4,31.9,[186,170,134],{k:.94,ch:.58,bl:1.5,sd:50+i,va:.1,hot:0}));
    grey(.5);ring(...sq(S),[[0,31.78],[.04,31.8],[.06,31.88],[.3,31.93],[.3,32.02],[.36,32.08],[.4,32.18],[.4,32.2],[.1,32.26]]);ring(...sq(2.72),[[0,32.2],[0,32.56],[-.03,32.6]]);top(...sq(2.7),32.6);
    clock(C)});
  function clock(C){if(1)for(const F of C){const c=F.L/2,h=30.19,R=1.0;K.bake(false,()=>{grey(.55);arc(F,c,h,low?[[R,0],[R,.06],[1.08,.05],[1.09,0]]:[[R-.04,.02],[R-.02,.09],[R+.02,.1],[R+.05,.05],[R+.07,.06],[R+.1,0]],low?24:40,0,2*PI);
        set(PL,[96,90,76]);K.ring(F,c,h,.525,.9,0,.045,low?24:48);K.ring(F,c,h,.95,.98,0,.045,low?24:48);set(PL,[24,27,32]);K.disc(F,c,h,.53,.06,28);K.ring(F,c,h,.9,.955,.0,.05,low?24:48);
        const rad=(a,r0,r1,w,d=.04,t=0)=>{const x=sin(a),y=cos(a),px=y,py=-x,p=(r,q)=>[c+x*r+px*q,h+y*r+py*q,d];B.q(F,p(r0,-w+t),p(r0,w+t),p(r1,w-t),p(r1,-w-t),[0,0,1])};set(PL,GOLD);
        ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((n,i)=>{const a=i*PI/6,wd={I:.05,V:.1,X:.11},T=[...n].reduce((s,k)=>s+wd[k],0);let x=-T/2;for(const k of n){const m=x+wd[k]/2,w=.022,f=(a0,a1)=>{const X=sin(a),Y=cos(a),p=(r,q)=>[c+X*r+Y*q,h+Y*r-X*q,.085];B.q(F,p(.57,a0-w),p(.57,a0+w),p(.87,a1+w),p(.87,a1-w),[0,0,1])};if(k==='I')f(m,m);else if(k==='V'){f(m,m-.035);f(m,m+.035)}else{f(m-.035,m+.035);f(m+.035,m-.035)}x+=wd[k]}});
        if(!low)for(let i=0;i<60;i++)rad(i*PI/30,.915,.95,.008,.07);
        const th=(12+14/60)*PI/6,tm=14*PI/30;rad(th,-.12,.42,.034,.1);K.disc(F,c+sin(th)*.42,h+cos(th)*.42,.07,.101,8);rad(tm,-.16,.78,.026,.13);K.disc(F,c,h,.05,.135,10)})}}
  // ---- belfry: a pier at each corner, two Ionic columns between, an arched and louvred light behind them
  {const H=2.31,y0=32.6,yc=37.62,wp=.62,rec=.58;bake(true,()=>{const core=lit(H-rec,y0,yc+.1),lg=[];
      core.forEach((F,i)=>{const c=F.L/2,p=op(c,1.14,34.08,36.82,.57);pale(.6);wall(F,0,F.L,y0,yc+.1,[p]);jamb(F,p,0,-.3);set(PL,[26,28,32]);K.back(F,p,-.34,.6);set(PL,[58,61,62]);if(!low)for(let k=0;k<9;k++){const h=34.16+k*.3,w=h>36.25?Math.sqrt(Math.max(.01,.57**2-(h-36.25)**2)):.57;if(w<.15)continue;B.q(F,[c-w,h,-.06],[c+w,h,-.06],[c+w,h+.2,-.28],[c-w,h+.2,-.28],[0,.74,.67],'f');B.q(F,[c-w,h-.03,-.06],[c+w,h-.03,-.06],[c+w,h,-.06],[c-w,h,-.06],[0,0,1])}
        pale(.98);if(!low)arc(F,c,36.25,[[.57,0],[.57,.03],[.69,.03],[.69,0]],14);for(const e of low?[]:[-1,1])box(F,c+e*.63-.06,c+e*.63+.06,34.08,36.25,0,.03,'flr');box(F,c-.72,c+.72,33.86,34.08,0,.08,'flrtb');pale(.86);box(F,.4,F.L-.4,33.74,33.8,0,.03,'ftb');void i});
      for(const a of[-1,1])for(const b of[-1,1]){const u=TU+a*(H-wp/2),v=b*(H-wp/2),q=[u-wp/2,u+wp/2,v-wp/2,v+wp/2];at(u,v);pale(1);ring(...q,low?[[.08,y0],[.08,y0+.25],[0,y0+.32],[0,yc]]:[[.1,y0],[.1,y0+.14],[.05,y0+.17],[.07,y0+.24],[.01,y0+.3],[0,y0+.34],[0,yc-.34],[.02,yc-.33],[.02,yc-.28],[0,yc-.27],[0,yc-.2],[.05,yc-.13],[.08,yc-.05],[.08,yc]])}
      // columns, two to a side
      for(const e of[-1,1]){for(const[a,b]of[[TU-H+.3,e*.98],[TU+H-.3,e*.98]])lg.push([a,b,0]);for(const[a,b]of[[TU+e*.98,-H+.3],[TU+e*.98,H-.3]])lg.push([a,b,1])}
      for(const[u,v,t]of lg){at(u,v);t?ionicTurned(u,v,.285,y0,yc):ionic(u,v,.285,y0,yc,{plain:1,sg:16,vs:1.22})}
      at(TU,0);pale(1.02);ring(...sq(H),[[0,yc],[0,37.95],[.04,37.97],[.06,38.02],[.06,38.06],[0,38.08],[0,38.38]]);poly(rc(...sq(H)),yc,-1);grey(.48);ring(...sq(H),[[0,38.34],[.05,38.38],[.08,38.44],[.34,38.46],[.34,38.54],[.4,38.58],[.46,38.68],[.46,38.7],[.1,38.76]]);grey(.66);ring(...sq(2.34),[[0,38.7],[0,39.02],[-.06,39.06]]);top(...sq(2.3),39.06);
      // a gabled block at each corner, like the lid of a sarcophagus
      for(const a of[-1,1])for(const b of[-1,1]){const u=TU+a*1.72,v=b*1.72,w=.78;at(u,v);grey(.66);ring(u-w,u+w,v-w,v+w,[[0,38.72],[0,39.16],[.05,39.18],[.07,39.26],[.07,39.3]]);const k=w+.07;grey(.58);
        for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){const F=x?(x>0?NE(v-k,v+k,u+k):SW(v-k,v+k,u-k)):(y>0?NW(u-k,u+k,v+k):SE(u-k,u+k,v-k));B.tri(...[[0,39.3],[2*k,39.3],[k,39.6]].map(p=>B.fv(F,p[0],p[1],0,0,0,1,p[0],p[1],.95)))}
        for(const e of[-1,1]){quad([u+e*k,v-k,39.3],[u+e*k,v-e*0+k,39.3],[u,v+k,39.6],[u,v-k,39.6]);quad([u-k,v+e*k,39.3],[u+k,v+e*k,39.3],[u+k,v,39.6],[u-k,v,39.6])}}})}
  // the side columns turn their scrolls to face the side: the same column, drawn in axes turned a quarter round
  function ionicTurned(u,v,r,h0,h1){const a=[...U],b=[...V],o=[...O],q=P(u,v);U[0]=b[0];U[1]=b[1];V[0]=-a[0];V[1]=-a[1];O[0]=q[0];O[1]=q[1];ionic(0,0,r,h0,h1,{plain:1,sg:16,vs:1.22});U[0]=a[0];U[1]=a[1];V[0]=b[0];V[1]=b[1];O[0]=o[0];O[1]=o[1]}
  // ---- drum, lead cap, gilded cross
  at(TU,0);{const[x,y]=P(TU,0),L=(p,n=32)=>B.lathe(x,y,low?K.thin(p,.04):p,n);bake(true,()=>{grey(.72);L([[1.76,38.9],[1.76,40.7],[1.7,40.84],[1.66,40.9],[1.66,41.22],[1.6,41.38],[1.55,41.44]]);grey(.6);L([[1.55,41.44],[1.58,41.48],[1.58,41.9],[1.52,41.96],[1.5,42.0],[1.5,42.78],[1.55,42.84],[1.55,43.0],[1.58,43.08],[1.72,43.16],[1.76,43.26],[1.76,43.34],[1.5,43.44]]);
      set(PL,LEAD);L([[1.47,43.4],[1.47,43.95],[1.5,43.98],[1.5,44.03],[1.27,44.07],[1.25,44.2],[1.17,44.48],[1.02,44.75],[.8,44.97],[.5,45.12],[.27,45.2],[.24,45.3],[.24,45.5],[.3,45.54],[.3,45.58],[.14,45.64]])});
    const tan=(r,a,w)=>{const c=[x+cos(a)*r,y+sin(a)*r],t=[-sin(a),cos(a)],F=new Frame([[c[0]-t[0]*w,c[1]-t[1]*w],[c[0]+t[0]*w,c[1]+t[1]*w]]);F.R=null;return F};
    for(let i=0;i<10;i++){const a0=(i+.5)*PI/5+Math.atan2(U[1],U[0]),F=tan(1.47,a0,.5);if(!low){grey(.84);for(const[w,z,d0,d1]of[[.33,.27,.04,.075],[.18,.14,.03,.065]]){const h=42.4;box(F,.5-w,.5-w+.06,h-z,h+z,-.06,d1,'flrt');box(F,.5+w-.06,.5+w,h-z,h+z,-.06,d1,'flrt');box(F,.5-w,.5+w,h+z-.05,h+z,-.06,d1,'ftb');box(F,.5-w,.5+w,h-z,h-z+.05,-.06,d1,'ftb');void d0}}
      // small round-headed lucarnes in the lead
      const G=tan(1.45,a0,.3);set(PL,mul(LEAD,.94));const p=op(.3,.17,43.72,44.1,.085);box(G,.16,.215,43.66,44.06,-.1,.1,'flr');box(G,.385,.44,43.66,44.06,-.1,.1,'flr');arc(G,.3,44.03,[[.085,.1],[.14,.1],[.14,-.25]],6);set(PL,[36,40,46]);K.back(G,p,.03)}
    set(PL,GOLD);L([[.14,45.6],[.16,45.66],[.09,45.72],[.09,45.84],[.17,45.9],[.17,45.96],[.1,46.0],[.19,46.08],[.22,46.18],[.19,46.28],[.08,46.36],[.07,46.5],[.14,46.55],[.14,46.6],[.05,46.66]],14);
    const F=SW(-.6,.6,TU),c=.6;box(F,c-.045,c+.045,46.6,47.55,-.045,.045,'flrt');B.q(F,[c-.045,46.6,-.045],[c+.045,46.6,-.045],[c+.045,47.55,-.045],[c-.045,47.55,-.045],[0,0,-1]);box(F,c-.48,c+.48,47.03,47.12,-.045,.045,'flrtb');B.q(F,[c-.48,47.03,-.045],[c+.48,47.03,-.045],[c+.48,47.12,-.045],[c-.48,47.12,-.045],[0,0,-1]);
    for(const[a,b]of[[0,.53],[-.53,0],[.53,0]])for(const[e,f,z]of[[0,0,.1],[.07,0,.055],[-.07,0,.055],[0,.07,.055],[0,-.07,.055]]){const q=P(TU,-(a+(a?0:e)+(a?e:0))),h=(a?47.075:47.56)+f+(a?0:0);B.lathe(q[0],q[1],[[0,h-z],[z*.8,h-z*.5],[z,h],[z*.8,h+z*.5],[0,h+z]],6)}if(!low)K.ring(F,c,47.075,.1,.15,-.03,.03,12)}
  // ============================================================ the east end: two gabled transepts of yellow stock brick and the chancel
  // arched opening in brick with a brick-on-edge hood; kind: glass or blank
  const arched=(F,c,w,y0,sp,o={})=>{const r=w/2,p=op(c,w,y0,sp+r,r),d=-(o.d??.3),b=o.b??.3;dress(o.k??.92);arc(F,c,sp,[[r,-.02],[r,.02],[r+b,.02],[r+b,.05],[r+b+.07,.06],[r+b+.07,0]],o.n||14);stock(.86);jamb(F,p,0,d);if(o.blank){stock(.95);K.back(F,p,d)}else{pane(F,p,d+.02,1,[40,44,46]);if(!low){set(PL,[36,40,42]);box(F,c-r,c+r,(y0+sp)/2-.03,(y0+sp)/2+.03,d+.02,d+.06,'ftb')}}dress(.9);if(o.sill!==0)box(F,c-r-.05,c+r+.05,y0-.12,y0,-.1,.07,'ftlrb');return p};
  const corb=(F,a,z,h,k=1,m0=1,m1=1)=>{ // brick cornice: corbel table, dentils, moulded edge
    dress(.82*k);mld(F,a,z,[[0,h-.02],[.05,h],[.05,h+.12],[.14,h+.16],[.14,h+.34],[.2,h+.38],[.34,h+.44],[.34,h+.56],[.4,h+.62],[.4,h+.66],[-.1,h+.7]],{m0,m1});if(low)return;K.teeth(F,a+.05,z-.05,h+.18,h+.33,.1,.24,.24,.5);K.teeth(F,a+.05,z-.05,h-.24,h-.02,0,.1,.36,.55)};
  const trans=g=>{const mk=g<0?SE:NW,X=g*15.72,GY=Math.min(ctx.GH(...P(40,g*18)),ctx.GH(...P(34,g*13)),ctx.GH(...P(48,g*17)))-.4,Ht=19.55,u0=34.4,uA=43.95,u1=48.62,F=mk(u0,uA,X,7,Ht+.7),G=mk(uA,u1,X-g*.35,7,Ht+.7),s=F.s,t=G.s;at(39,X);
    // ---- gabled bay: three arched lights over a great arch with the door in it
    const ux=[37.3,39.15,41.0],c=s(39.15),up=ux.map(u=>op(s(u),.98,15.4,17.42+.49,.49)),big=op(c,4.3,GY,10.82+2.15,2.15);
    bake(true,()=>{stock(1);const ps=[[u0,35.85],[42.2,uA]];for(const[a,b]of ps){const m=Math.min(s(a),s(b)),n=Math.max(s(a),s(b));B.panel(F,m,n,GY,Ht);}const a=Math.min(s(35.85),s(42.2)),z=Math.max(s(35.85),s(42.2));wall(F,a,z,GY,Ht,[...up,big],-.1);for(const[q,n]of[[a,1],[z,-1]])B.q(F,[q,GY,-.1],[q,GY,0],[q,Ht-.3,0],[q,Ht-.3,-.1],[n,0,0],'s');B.q(F,[a,Ht-.3,-.1],[z,Ht-.3,-.1],[z,Ht-.3,0],[a,Ht-.3,0],[0,-1,0],'t')});
    const Fi={...F,at:(q,d)=>F.at(q,d-.1),breaks:F.breaks.bind(F),L:F.L};Object.setPrototypeOf(Fi,Frame.prototype);
    ux.forEach((u,i)=>{arched(Fi,s(u),.98,15.4,17.42,{b:.3,d:.34});void i});dress(.84);for(const[a,b]of[[35.95,36.72],[37.88,38.57],[39.73,40.42],[41.58,42.15]])mld(Fi,Math.min(s(a),s(b)),Math.max(s(a),s(b)),[[0,17.14],[.06,17.16],[.06,17.22],[.03,17.24],[.03,17.36],[.08,17.38],[.08,17.44],[0,17.46]]);
    dress(.84);{const a=Math.min(s(35.86),s(42.19)),z=Math.max(s(35.86),s(42.19));mld(Fi,a,z,[[0,13.82],[.05,13.84],[.05,14.04],[.14,14.08],[.18,14.2],[.18,14.26],[0,14.32]]);if(!low)K.teeth(Fi,a+.05,z-.05,13.88,14.04,.04,.14,.2,.5);for(const e of[-1,1]){const q=c+e*2.6;dress(.7);arc(Fi,q,13.28,[[.34,-.04],[.34,.03],[.42,.04],[.44,0]],12,0,2*PI);set(PL,[52,48,40]);K.disc(Fi,q,13.28,.35,.02,12,.7)}}
    // great arch: three orders going in, a carved tympanum with a roundel, two doors under a lintel
    dress(.96);arc(Fi,c,10.82,[[2.15,-.02],[2.15,.03],[2.7,.03],[2.7,.07],[2.78,.07],[2.8,0]],24);stock(.84);jamb(Fi,big,0,-.45,{sill:0});dress(.8);arc(Fi,c,10.82,[[1.8,-.95],[1.8,-.45],[2.15,-.45]],20);for(const e of[-1,1])box(Fi,c+e*1.975-.18,c+e*1.975+.18,GY,10.82,-.95,-.45,'flr');
    {const q=op(c,3.6,GY,10.82+1.8,1.8);dress(.78);K.back(Fi,{...q,y0:9.95},-.9);arc(Fi,c,11.68,[[.78,-.88],[.78,-.8],[.95,-.8],[.97,-.9]],20,0,2*PI);set(A,mul(DRESS,1.05));K.disc(Fi,c,11.68,.78,-.885,18,.85);dress(.9);box(Fi,c-1.8,c+1.8,9.85,10.12,-.9,-.78,'fb');box(Fi,c-.14,c+.14,GY,9.85,-.9,-.78,'flr');set(PL,[46,14,14]);B.panel(Fi,c-1.8,c+1.8,GY,9.85,-.89,[.6,.6,.5,.5])}
    // cornice and gable
    corb(F,0,F.L,Ht,1,g<0?1:0,g<0?0:1);const cc=F.L/2,he=Ht+.68,ap=22.25;bake(true,()=>{stock(.98);slab(F,[[0,he-.1],[F.L,he-.1],[F.L,he],[cc,ap-.35],[0,he]],0,.01,{edge:false});dress(.84);rake(F,cc,cc+.45,he,ap,low?[[.02,.5],[.36,.3],[.42,0]]:[[.01,.52],[.14,.48],[.14,.34],[.3,.26],[.34,.24],[.34,.12],[.42,.04],[.42,0]])});if(!low)fine(39,X,()=>{dress(.78);const k=(ap-he)/(cc+.45);for(let q=.3;q<cc-.2;q+=.26)for(const e of[-1,1]){const m=cc+e*(cc-q),h=he+k*(q+.45)-.49;B.box(F,m-.06,m+.06,h,h+.13,.02,.2,'flrb',.85)}});
    // ---- lower bay beyond: one tall blank arch between piers
    at(46,X);{const a0=t(45.45),B1=op(a0,1.3,GY,17.0+.65,.65);bake(true,()=>{stock(1);const L0=Math.min(t(uA),t(47.62)),L1=Math.max(t(uA),t(47.62));wall(G,L0,L1,GY,Ht-.3,[B1],-.12);const m=Math.min(t(47.62),t(u1)),n=Math.max(t(47.62),t(u1));B.panel(G,m,n,GY,Ht-.3);B.q(G,[t(47.62),GY,-.12],[t(47.62),GY,0],[t(47.62),Ht-.3,0],[t(47.62),Ht-.3,-.12],[g<0?-1:1,0,0],'s')});const Gi=Object.setPrototypeOf({...G,at:(q,d)=>G.at(q,d-.12)},Frame.prototype);arched(Gi,a0,1.3,GY+.2,17.0,{b:.6,blank:1,d:.3,sill:0,n:16});dress(.84);for(const[a,b]of[[44.1,44.75],[46.15,47.6]])mld(Gi,Math.min(t(a),t(b)),Math.max(t(a),t(b)),[[0,16.7],[.06,16.72],[.06,16.8],[.03,16.82],[.03,16.92],[.08,16.94],[.08,17.0],[0,17.02]]);corb(G,0,G.L,Ht-.3,.98,g<0?K.E:1,g<0?1:K.E);const J=SE(0,1,0);void J;
      bake(true,()=>{stock(.95);const q=g<0?NE(-15.72,-15.2,uA,0,0):NE(15.2,15.72,uA,0,0);B.panel(q,0,q.L,GY,Ht+.7)})}
    // ---- the return wall toward the square: three arched lights over three small ones
    const R=g<0?SW(-15.72,-10.6,u0,7,Ht+.7):SW(10.6,15.72,u0,7,Ht+.7),rv=v=>R.s(g*v);at(34.4,g*13);const r1=[11.45,12.63,13.8].map(v=>[rv(v),.64,15.4,17.38,.3]),r2=[11.85,13.25].map(v=>[rv(v),.6,11.3,12.4,.38]);
    bake(true,()=>{stock(.98);const pc=rv(14.3),e=rv(15.72),a=Math.min(pc,e),z=Math.max(pc,e);B.panel(R,a,z,GY,Ht);const b0=a<.01?z:0,b1=a<.01?R.L:a;wall(R,b0,b1,GY,Ht,[...r1,...r2].map(q=>op(q[0],q[1],q[2],q[3]+q[1]/2,q[1]/2)),-.1);B.q(R,[pc,GY,-.1],[pc,GY,0],[pc,Ht,0],[pc,Ht,-.1],[a<.01?1:-1,0,0],'s')});
    {const X=(g<0?SE:NW)(34.38,34.56,g*W);gault(1);B.panel(X,0,X.L,GY,Ht+.6)}const Ri=Object.setPrototypeOf({...R,at:(q,d)=>R.at(q,d-.1)},Frame.prototype);for(const q of[...r1,...r2])arched(Ri,q[0],q[1],q[2],q[3],{b:q[4],d:.16,n:10});dress(.84);for(const[a,b]of[[10.95,11.12],[11.78,12.3],[12.96,13.47],[14.13,14.3]])mld(Ri,Math.min(rv(a),rv(b)),Math.max(rv(a),rv(b)),[[0,17.1],[.06,17.12],[.06,17.18],[.03,17.2],[.03,17.3],[.08,17.32],[.08,17.38],[0,17.4]]);{const a=Math.min(rv(14.3),rv(15.72)),z=Math.max(rv(14.3),rv(15.72));mld(R,a,z,[[0,18.9],[.04,18.92],[.04,19.02],[0,19.04]])}
    // the raised wall behind, level and then raking down toward the street
    bake(true,()=>{const y=19.6,t=22.3,A1=SW(g<0?-15.3:5.3,g<0?-5.3:15.3,35.0),B1=NE(g<0?-15.3:5.3,g<0?-5.3:15.3,35.5),pf=(Q)=>[[15.3,y],[5.3,y],[5.3,t],[13.3,t],[15.3,20.95]].map(([v,h])=>[Q.s(g*v),h]);stock(.9);for(const Q of[A1,B1]){let p=pf(Q);if((p[1][0]-p[0][0])<0)p=p.reverse();slab(Q,p,-.02,0,{edge:false})}dress(.72);quad([34.94,g*5.3,t+.02],[35.56,g*5.3,t+.02],[35.56,g*13.34,t+.02],[34.94,g*13.34,t+.02]);quad([34.94,g*13.34,t+.02],[35.56,g*13.34,t+.02],[35.56,g*15.34,20.95],[34.94,g*15.34,20.95]);for(const[Q,d]of[[A1,0],[B1,0]])for(const[a,b,h,k]of[[5.3,13.34,t,t],[13.34,15.34,t,20.93]]){const x=Q.s(g*a),z=Q.s(g*b);B.q(Q,[x,h-.14,d+.06],[z,k-.14,d+.06],[z,k+.02,d+.06],[x,h+.02,d+.06],[0,0,1]);B.q(Q,[x,h-.14,0],[z,k-.14,0],[z,k-.14,d+.06],[x,h-.14,d+.06],[0,-1,0],'t')}});
    dress(.84);{const a=Math.min(rv(10.62),rv(14.3)),z=Math.max(rv(10.62),rv(14.3));mld(Ri,a,z,[[0,13.9],[.06,13.92],[.06,14.06],[.12,14.1],[.12,14.18],[0,14.22]]);mld(R,0,R.L,[[.1,GY],[.1,10.1],[.04,10.2],[0,10.22]])}corb(R,0,R.L,Ht,.97,g<0?K.E:1,g<0?1:K.E);
    dress(.84);for(const[a,b]of[[0,c-2.2],[c+2.2,F.L]])mld(F,a,b,[[.1,GY],[.1,8.75],[.04,8.85],[0,8.87]]);
    // back of the transept
    const E=g<0?NE(-15.37,-12,u1,7,Ht+.7):NE(10.4,15.37,u1,7,Ht+.7);at(48.6,g*13.5);bake(true,()=>{stock(.95);B.panel(E,0,E.L,GY,Ht-.3)});corb(E,0,E.L,Ht-.3,.98,g<0?1:K.E,g<0?K.E:1);{const X=g<0?NE(-12.05,-5.2,u1-.02):NE(5.2,10.45,u1-.02);stock(.95);bake(true,()=>B.panel(X,0,X.L,15,Ht+.1))}
    // ---- slates: the gable's own roof running in, the rest falling to the eaves and to a gutter along the chancel wall
    bake(true,()=>{at(40,g*11);set(MAT.SLATE,SLATE);const e=he-.02,o=g*16.15,i=g*5.3,m=(u0+uA)/2,A1=ap-.04;roof([u0-.42,o,e],[u0-.42,i,e],[m,i,A1],[m,o,A1]);roof([uA+.45,o,e],[uA+.45,i,e],[m,i,A1],[m,o,A1]);const u2=u1+.4,mid=g*10.2;roof([uA-.6,o,e-.3],[u2,o,e-.3],[u2-1.6,mid,20.95],[uA-3,mid,20.95]);roof([uA-.6,i,19.6],[u2,i,19.6],[u2-1.6,mid,20.95],[uA-3,mid,20.95]);roof([u2,o,e-.3],[u2,i,19.6],[u2-1.6,mid,20.95],[u2-1.6,mid,20.95])});
    for(const[a,b]of[[[u0,g*10.8],[u0,g*15.9]],[[u0,g*15.9],[u1,g*15.9]],[[u1,g*15.9],[u1,g*11]]])K.post(P(...a),P(...b))};
  trans(-1);trans(1);
  // ---- chancel: high brick walls with a slate roof, and its lower east end
  {const v=5.3,u0=34.4,u1=54.7,e=23.4,ap=25.15,GY=ctx.GH(...P(56,0))-.5;for(const g of[-1,1]){const F=(g<0?SE:NW)(u0,u1,g*v,19,e);at(44,g*v);bake(true,()=>{stock(.98);B.panel(F,0,F.L,g?15:0,e)});corb(F,0,F.L,e-.66,.98,0,0);for(let i=0;i<5;i++)arched(F,F.s(37+i*3.6),.9,20.9,21.75,{b:.24,d:.2,n:10})}
    at(54,0);const F=NE(-v,v,u1,7,e+1.8),f=SW(-v,v,u0,22,e+1.8),c=v;bake(true,()=>{stock(1);const q=[-3,0,3].map(w=>op(c+w,1.5,13,18.2+(w?0:.8)+.75,.75));wall(F,0,F.L,GY,e,q);slab(F,[[0,e],[2*v,e],[c,ap-.1]],-.02,0,{edge:false});slab(f,[[0,e-.7],[0,e],[c,ap-.1],[2*v,e],[2*v,e-.7]],-.02,0,{edge:false});dress(.84);rake(F,c,v+.4,e,ap,[[.01,.45],[.14,.42],[.14,.3],[.34,.22],[.34,.1],[.4,0]]);rake(f,c,v+.4,e,ap,[[.01,.4],[.1,.38],[.1,.1],[.2,0]]);set(MAT.SLATE,SLATE);for(const g of[-1,1])roof([u0-.2,g*(v+.4),e],[u1+.4,g*(v+.4),e],[u1+.4,0,ap],[u0-.2,0,ap])});
    [-3,0,3].forEach(w=>arched(F,c+w,1.5,13,18.2+(w?0:.8),{b:.34,d:.35}));
    // vestries either side, flat-roofed
    for(const g of[-1,1]){const a=g<0?-12:v,b=g<0?-v:10.4,h=16.4,Q=[g<0?SE(48.62,u1,-12,7,h):NW(48.62,u1,10.4,7,h),NE(a,b,u1,7,h)];at(52,g*8);bake(true,()=>{stock(.96);Q.forEach((q,i)=>{const ws=(i?[1.7,q.L-1.7]:[q.L/2]).flatMap(m=>[op(m,1.0,9.3,11.6,.5),op(m,1.0,13,14.8,.5)]);wall(q,0,q.L,GY,h,ws);q.ws=ws})});Q.forEach((q,i)=>{for(const w of q.ws)arched(q,(w.a+w.z)/2,1,w.y0,w.y1-.5,{b:.26,d:.22,n:10});corb(q,0,q.L,h-.66,.98,(g<0)===(i===0)?K.E:1,(g<0)===(i===0)?1:K.E);dress(.84);mld(q,0,q.L,[[0,12.3],[.08,12.33],[.1,12.45],[0,12.5]])});set(MAT.LEAD,mul(LEAD,.9));top(48.3,u1+.1,a,b,h)}
    K.post(P(48.6,-12.2),P(u1+.2,-12.2));K.post(P(u1+.2,-12.2),P(u1+.2,10.6));K.post(P(u1+.2,10.6),P(48.6,10.6))}
  // ============================================================ forecourt: dwarf wall, spear-headed railings, gates, the notice board and the numbered pier
  {const gh=(u,v)=>ctx.raw?ctx.raw(...P(u,v)):ctx.GH(...P(u,v)),bar=(F,s,h0,h1,r)=>{set(PL,IRON);B.box(F,s-r,s+r,h0,h1,-r,r,'flr');B.q(F,[s-r,h0,-r],[s+r,h0,-r],[s+r,h1,-r],[s-r,h1,-r],[0,0,-1]);const z=.17,w=.034;for(const e of[1,-1])B.q(F,[s,h1-.02,e*.012],[s+w,h1+.05,e*.004],[s,h1+z,0],[s-w,h1+.05,e*.004],[0,0,e])};
    // from a to b; pl height of the plinth (0 none), ht height of the rail above the pavement
    const rail=(a,b,o={})=>{const F=fr(a,b),L=F.L,n=Math.max(1,Math.round(L/5)),pl=o.pl??.58,ht=o.ht??2.8;for(let i=0;i<n;i++){const s0=L*i/n,s1=L*(i+1)/n,m=[a[0]+(b[0]-a[0])*(i+.5)/n,a[1]+(b[1]-a[1])*(i+.5)/n],z=gh(m[0],m[1]+(Math.abs(b[0]-a[0])>5?-.4:0)),h=z+(pl||.08);at(...m);if(pl){set(MAT.GRANITE,[74,72,69]);bake(true,()=>{const pr=low?[[.2,z-.35],[.2,h-.06],[0,h]]:[[.2,z-.35],[.2,h-.1],[.17,h-.03],[.12,h],[0,h+.005]];B.mould(F,s0,s1,pr,{m0:K.E,m1:K.E});B.mould(fr(b,a),L-s1,L-s0,pr,{m0:K.E,m1:K.E})})}
        const tp=z+ht;set(PL,IRON);if(low){K.iron(F,s0,s1,h,tp-h+.12,0,IRON);K.iron(fr(b,a),L-s1,L-s0,h,tp-h+.12,0,IRON)}else{for(const y of[h+.1,tp-.14]){B.box(F,s0,s1,y,y+.045,-.02,.02,'ftb');B.q(F,[s0,y,-.02],[s1,y,-.02],[s1,y+.045,-.02],[s0,y+.045,-.02],[0,0,-1])}const k=Math.max(1,Math.round((s1-s0)/.165));for(let j=0;j<k;j++)bar(F,s0+(j+.5)*(s1-s0)/k,h-.01,tp,.0115);
          B.box(F,s0-.025,s0+.025,h-.01,tp+.03,-.025,.025,'flrt');B.q(F,[s0-.025,h,-.025],[s0+.025,h,-.025],[s0+.025,tp+.03,-.025],[s0-.025,tp+.03,-.025],[0,0,-1])}}
      K.post(P(...a),P(...b))},
    // a gate post with a ball
    gp=(u,v,ht)=>{const z=gh(u,v);at(u,v);set(PL,IRON);const[x,y]=P(u,v);B.lathe(x,y,[[.07,z-.1],[.07,z+ht],[.1,z+ht+.03],[.1,z+ht+.07],[.03,z+ht+.1],[.07,z+ht+.17],[.06,z+ht+.24],[0,z+ht+.27]],low?6:10)};
    const c=FENCE[1],g1=[-11.0,-20.2],g2=[-11.2,-14.3],n1=[-11.85,5.2],n2=[-12.0,9.6],fo={ht:1.85,pl:.3};
    rail([-9.3,24.5],[-12.3,24.4],fo);rail([-12.3,24.4],FENCE[0],fo);rail(FENCE[0],n2,fo);rail(n2,n1,{ht:1.8,pl:0});rail(n1,g2,fo);rail(g2,g1,{ht:1.8,pl:0});for(const q of[g1,g2,n1,n2])gp(...q,1.95);rail([-9.95,-22.1],[-3.5,-22.1]);rail([-3.5,-22.1],[-.2,-22.1],{pl:0});for(const q of[[-3.5,-22.1],[-.2,-22.1]])gp(...q,2.85);rail([-.2,-22.1],[6,-22.1],{ht:2.65,pl:.48});rail([6,-22.1],FENCE[2],{ht:2.4,pl:.34});
    // pier at the corner with the address on it, a parish poster case either side
    {const u=-10.45,v=-22.0,z=gh(u,v),w=.38,q=[u-w,u+w,v-w,v+w],h=z+2.62;at(u,v);bake(true,()=>{set(A,[150,142,122]);ring(...q,[[.06,z-.4],[.06,z+.35],[0,z+.42],[0,h-.3],[.04,h-.28],[.09,h-.2],[.09,h-.1],[-.05,h-.02],[-w,h+.06]])});for(const F of[SW(v-w,v+w,u-w),SE(u-w,u+w,v-w)]){set(PL,[196,196,190]);box(F,.04,2*w-.04,h-.86,h-.4,0,.02,'flrtb');const T=(s,h0,H,wd,c,f='serif')=>{const t=ctx.txt?.(s,f);if(t)sign(B,F,w-wd/2,w+wd/2,h0,h0+H,.024,t,c)};T('EATON',h-.6,.11,.4,[24,24,26]);T('SQUARE SW1',h-.77,.11,.64,[24,24,26]);T('119',h-1.3,.22,.38,[58,54,46])}K.post(P(q[0],q[2]),P(q[1],q[2]));K.post(P(q[0],q[2]),P(q[0],q[3]));K.post(P(q[0],q[3]),P(q[1],q[3]));K.post(P(q[1],q[2]),P(q[1],q[3]));
      for(const[F,s0,s1]of[[SE(-9.95,-8.95,-22.18),.03,.95],[SW(-21.5,-20.3,-11.12),.05,1.1]]){const y=z+1.15,y1=z+2.3;set(PL,[30,42,62]);box(F,s0,s1,y,y1,-.05,.03,'flrtb');set(PL,[186,190,190]);box(F,s0+.05,s1-.05,y+.05,y1-.05,.03,.034,'f');if(!low){const C=[[120,138,160],[196,180,120],[210,206,196],[150,96,84],[112,140,118],[204,204,200]];for(let i=0;i<6;i++){set(PL,C[i]);const a=s0+.1+(i%3)*(s1-s0-.2)/3,b=y+.1+(i>2?.5:0);box(F,a,a+(s1-s0-.2)/3-.05,b,b+.44,.034,.037,'f')}}}}
    // the parish notice board, hung on the gate by the south road
    {const u0=-3.95,u1=-.25,v=-22.3,F=SE(u0,u1,v),z=gh(-2,-22.6),y0=z+.66,y1=z+2.28,L=F.L,ap=.17,sh=[[0,y0],[L,y0],[L,y1],[L/2,y1+ap],[0,y1]];at(-2,v);set(PL,[24,28,32]);slab(F,sh,-.05,.02);slab(NW(u0,u1,v+.05),sh,-.05,.005);set(PL,[200,200,194]);for(const[a,b,c,d]of[[.02,.035,y0+.02,y1-.01],[L-.035,L-.02,y0+.02,y1-.01],[.02,L-.02,y0+.02,y0+.035]])box(F,a,b,c,d,.02,.024,'f');for(const e of[-1,1])B.q(F,[L/2,y1+ap-.035,.024],[L/2+e*(L/2-.02),y1-.03,.024],[L/2+e*(L/2-.02),y1-.015,.024],[L/2,y1+ap-.02,.024],[0,0,1]);
      const T=(s,h,H,w,x=L/2)=>{const q=ctx.txt?.(s,'serif');if(q)sign(B,F,x-w/2,x+w/2,h,h+H,.026,q,[214,214,208])};T('CHURCH OF ENGLAND',y1+.0,.085,1.05);T('THE PARISH OF ST. PETER EATON SQUARE',y1-.24,.19,3.3);T('SUNDAY SERVICES',y1-.45,.12,1.05);T('WEEKDAY SERVICES',y1-1.12,.12,1.1);if(!low){for(const[t,h,w]of[['8.15 am  Holy Communion',.6,1.25],['10.00 am  Family Eucharist',.73,1.32],['11.15 am  Sung Eucharist',.86,1.25],['Morning Prayer',1.28,.8],['Holy Communion',1.4,.85],['Evening Prayer',1.52,.8]])T(t,y1-h,.08,w);for(const x of[.5,L-.5])for(let i=0;i<5;i++)T(['PARISH OFFICE','Eaton Square','London','SW1',' '][i],y1-.5-i*.1,.065,.5,x)}}}
}
