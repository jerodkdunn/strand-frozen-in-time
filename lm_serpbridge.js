// The Serpentine Bridge, Hyde Park (George and John Rennie, 1825-28): five segmental arches over the water, a round-headed land arch in each abutment.
// Local plan: s runs north along the east face from the first springing, d runs east from that face (so the bridge lies between d = -W and 0).
import{MAT,Frame}from'./builder.js?v=2d380640';
const O=[-3480,-441],T=[.44535,.89536],N=[.89536,-.44535],W=17.53,L=84.88,BAY=L/5,E0=10.3,WL=14.8;
const P=(s,d)=>[O[0]+T[0]*s+N[0]*d,O[1]+T[1]*s+N[1]*d],inv=(x,y)=>{const u=x-O[0],v=y-O[1];return[u*T[0]+v*T[1],u*N[0]+v*N[1]]};
// the surveyed level of the road along the bridge and its approaches
const ZT=[[-24,20.15],[-22.6,20.15],[-7.7,20.15],[2.2,20.17],[22.2,20.23],[37.2,20.25],[52.2,20.25],[67.1,20.22],[82.1,20.15],[97.1,20.05],[107,19.95],[109,19.93]];
const Z=s=>{let i=0;while(i<ZT.length-2&&s>ZT[i+1][0])i++;const a=ZT[i],b=ZT[i+1],t=Math.max(0,Math.min(1,(s-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*t+.02};
// levels, all set from the top of the parapet rail
const RT=21.20,CROWN=RT-2.46,SPR=RT-4.75,HP=.76,A=BAY/2-HP,RISE=CROWN-SPR,R0=(A*A+RISE*RISE)/(2*RISE),YC=CROWN-R0;
const LC=5.3,LR=1.6,LS=CROWN-LR+.1,PV=3.0,PROUD=.9,WP=.45; // land arch: centre, radius, springing; abutment pier: width, how far it and the wing wall stand out
const STONE=[180,168,143],PALE=[196,187,166],OLD=[160,150,130],DAMP=[132,124,108],WHITE=[222,216,202];
// lines across the bridge: west pavement | road | kerbed strip | cycle track | riders' track | east pavement
const KL={w:-W+.4,rw:-15.3,re:-8.75,se:-8.25,ce:-4.9,te:-2.55,e:-.4};
let B,ctx,low;
const set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f};
export function plan(c){const{D,inst:I}=c;
  for(const d of D.deck||[])if((d.n==='West Carriage Drive'||d.n==='Serpentine Bridge')&&d.p[0]<-300000&&d.s)d.s=d.s.map(()=>0);
  const on=(x,y,m=0)=>{const[s,d]=inv(x,y);return s>-E0-m&&s<L+E0+m&&d>-W-1-m&&d<1+m};
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!on(t[0],t[1],2.5));D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  if(I.lamp)I.lamp=I.lamp.filter(q=>!on(q[0],q[1],13));
  if(I.person)I.person=I.person.filter(q=>{if(!on(q[0],q[1]))return true;const d=inv(q[0],q[1])[1];return d<KL.rw-.3||d>KL.ce-.3});
  if(I.bus)I.bus=I.bus.filter(q=>!on(q[0],q[1],14))
}
export function build(c){ctx=c;B=c.B;low=B.low;B.R=null;B.ao=1;B.emis=0;B.flag=0;
  const sel=(s,d,k)=>{const p=P(s,d);B.sel(p[0],p[1],k)};
  for(const e of[1,-1])side(e,sel);
  barrels(sel);road(sel);boom(sel);for(const s of[-9.6,L+9.6])for(const d of[-.85,-W+.85])lamp(s,d,sel);B.bake=false;B.flag=0}
function side(e,sel){const LT=L+2*E0,F=e>0?new Frame([P(-E0,0),P(L+E0,0)]):new Frame([P(L+E0,-W),P(-E0,-W)]);F.R=null;
  const at=(u,k)=>{const s=e>0?u-E0:L+E0-u;sel(s,e>0?0:-W,k)},q=(a,b,c,d,n,ao,pl='f')=>B.q(F,a,b,c,d,n,pl,ao);
  const top=RT-1.42; // underside of the cornice
  // ---- spandrels and arch rings
  const n=low?10:24,RW=.52,X=.07;
  for(let k=0;k<5;k++){const c=E0+(k+.5)*BAY;at(c,'hero');B.bake=true;
    const th=Math.asin(A/R0),pt=(t,r)=>[c+Math.sin(t)*r,YC+Math.cos(t)*r];
    for(let i=0;i<n;i++){const t0=-th+2*th*i/n,t1=-th+2*th*(i+1)/n,tm=(t0+t1)/2,a=pt(t0,R0),b=pt(t1,R0),g=pt(t0,R0+RW),h=pt(t1,R0+RW);
      const lim=z=>[Math.max(c-BAY/2,Math.min(c+BAY/2,z[0])),z[1]];const G=lim(g),Hh=lim(h);
      set(MAT.PLAIN,PALE);q([...a,X],[...b,X],[...Hh,X],[...G,X],[0,0,1]);
      // the moulding that runs round the outside of the ring
      const g1=lim(pt(t0,R0+RW+.11)),h1=lim(pt(t1,R0+RW+.11));set(MAT.PLAIN,PALE);q([...G,.17],[...Hh,.17],[...h1,.17],[...g1,.17],[0,0,1],[.8,.8,1,1]);q([...G,X],[...Hh,X],[...Hh,.17],[...G,.17],[-Math.sin(tm),-Math.cos(tm),0],[.5,.5,.6,.6],'t');q([...g1,0],[...h1,0],[...h1,.17],[...g1,.17],[Math.sin(tm),Math.cos(tm),0],null,'t');
      set(MAT.RUSTIC,STONE);q([...g1,0],[...h1,0],[h1[0],top,0],[g1[0],top,0],[0,0,1],[.8,.8,.9,.9])}
    // what is left above the pier caps, and the keystone
    const g=pt(-th,R0+RW+.11);if(g[0]>c-BAY/2){q([c-BAY/2,g[1],0],[g[0],g[1],0],[g[0],top,0],[c-BAY/2,top,0],[0,0,1]);q([2*c-g[0],g[1],0],[c+BAY/2,g[1],0],[c+BAY/2,top,0],[2*c-g[0],top,0],[0,0,1])}
    B.bake=false;set(MAT.PLAIN,PALE);{const y0=CROWN-.05,y1=CROWN+RW+.16,w=.27;if(low)B.box(F,c-w,c+w,y0,y1,0,.28,'flrb');else B.mould(F,c-w,c+w,[[.1,y0],[.2,y0+.02],[.24,y0+.09],[.18,y0+.17],[.16,y0+.3],[.22,y0+.46],[.36,y0+.58],[.38,y0+.66],[.34,y1],[0,y1]],{m0:0,m1:0})}}
  // ---- river piers with rounded cutwaters
  for(let k=0;k<=5;k++){const u=E0+k*BAY;at(u,'hero');B.bake=true;const p=F.at(u,0),hd=Math.atan2(F.ny,F.nx),o={a0:k===0||k===5?hd-Math.PI/2:hd-Math.PI/2,a1:hd+Math.PI/2};
    set(MAT.ASHLAR,OLD);const r=.8;B.lathe(p[0],p[1],[[r+.06,WL-1],[r+.06,WL+.3],[r,WL+.36],[r,SPR-.52],[r+.1,SPR-.49],[r+.12,SPR-.2],[r+.1,SPR-.14],[r-.02,SPR-.08],[r-.1,SPR+.12],[.42,SPR+.62],[.2,SPR+.86],[0,SPR+.9]],low?8:14,o)}
  // ---- abutments: the projecting pier, the land arch and the wing beyond it
  for(const m of[0,1]){const U=v=>m?LT-v:v,bx=(a,b,...r)=>m?B.box(F,LT-b,LT-a,...r):B.box(F,a,b,...r),c=E0-LC,g=Math.min(c-LR,0);void g;at(U(E0-2),'hero');B.bake=true;
    set(MAT.ASHLAR,STONE);bx(E0-PV,E0,WL-1.5,top,0,PROUD,'flr');set(MAT.ASHLAR,OLD);bx(E0-PV-.06,E0+.06,WL-1.5,WL+1.5,0,PROUD+.07,'flrt');
    // wing wall with the arch cut in it
    set(MAT.RUSTIC,STONE);const seg=(a,b,h0,h1)=>m?B.panel(F,LT-b,LT-a,h0,h1,WP):B.panel(F,a,b,h0,h1,WP);seg(0,c-LR,WL-1,top);seg(c+LR,E0-PV,WL-1,top);
    const na=low?8:14;for(let i=0;i<na;i++){const t0=Math.PI*i/na,t1=Math.PI*(i+1)/na,A0=[U(c-Math.cos(t0)*LR),LS+Math.sin(t0)*LR],A1=[U(c-Math.cos(t1)*LR),LS+Math.sin(t1)*LR],r=LR+.42,C0=[U(c-Math.cos(t0)*r),LS+Math.sin(t0)*r],C1=[U(c-Math.cos(t1)*r),LS+Math.sin(t1)*r];
      set(MAT.RUSTIC,STONE);q([...A0,WP],[...A1,WP],[A1[0],top,WP],[A0[0],top,WP],[0,0,1]);set(MAT.PLAIN,PALE);q([...A0,WP+.07],[...A1,WP+.07],[...C1,WP+.07],[...C0,WP+.07],[0,0,1]);const tm=(t0+t1)/2,sg=m?-1:1;if(!low)q([...C0,WP],[...C1,WP],[...C1,WP+.07],[...C0,WP+.07],[-Math.cos(tm)*sg,Math.sin(tm),0],null,'t')}
    for(const x of[c-LR-.42,c+LR])bx(x,x+.42,WL-.5,LS,WP,WP+.07,'flr')}
  B.bake=false;
  // ---- cornice, parapet
  const cor=(a,b,d,m0,m1)=>{const o={m0,m1};set(MAT.ASHLAR,PALE);B.bake=true;B.mould(F,a,b,[[d,top-.1],[d+.06,top-.08],[d+.06,top],[d+.1,top+.02],[d+.1,top+.25],[d+.5,top+.27],[d+.52,top+.42],[d+.46,top+.47],[d+.02,top+.5]],o);B.bake=false;
    const nb=Math.round((b-a)/.566);at((a+b)/2,low?'hero':'hi');for(let i=0;i<nb;i++){const u=a+(b-a)*(i+.5)/nb;B.box(F,u-.12,u+.12,top+.03,top+.25,d+.1,d+.44,low?'f':'flrb',.9)}};
  const E=1e-9,a=E0-PV,z=LT-E0;const runs=[[0,a,WP],[a,E0,PROUD],[E0,z,0],[z,z+PV,PROUD],[z+PV,LT,WP]];
  for(const[s0,s1,d]of runs){const k=Math.max(1,Math.round((s1-s0)/BAY));for(let i=0;i<k;i++){const x0=s0+(s1-s0)*i/k,x1=s0+(s1-s0)*(i+1)/k;at((x0+x1)/2,'hero');cor(x0,x1,d,d===PROUD?1:E,d===PROUD?1:E)}}
  const DC=.38; // thickness of the parapet
  const para=(x0,x1,d)=>{const np=Math.max(1,Math.round((x1-x0)/(BAY/5))),w=(x1-x0)/np,pw=.78,y0=top+.5,y1=y0+.2,y2=RT-.13;
    for(let i=0;i<np;i++){const s0=x0+w*i,s1=s0+w;at((s0+s1)/2,'hero');set(MAT.ASHLAR,PALE);B.bake=true;
      for(const[g,f0]of[[F,0],[null,1]]){void g;void f0}
      B.box(F,s0,s1,y0-.05,y1,-DC,.02,'ft');q([s0,y0-.05,-DC],[s1,y0-.05,-DC],[s1,y1,-DC],[s0,y1,-DC],[0,0,-1]);
      B.box(F,s0,s1,y2,RT,-DC-.05,.06,'ftb');q([s0,y2,-DC-.05],[s1,y2,-DC-.05],[s1,RT,-DC-.05],[s0,RT,-DC-.05],[0,0,-1]);
      B.box(F,s0,s0+pw/2,y1,y2,-DC,.02,'fr');B.box(F,s1-pw/2,s1,y1,y2,-DC,.02,'fl');for(const[u,v]of[[s0,s0+pw/2],[s1-pw/2,s1]])q([u,y1,-DC],[v,y1,-DC],[v,y2,-DC],[u,y2,-DC],[0,0,-1]);B.bake=false;
      at((s0+s1)/2,low?'hero':'hi');const nb=9,a=s0+pw/2+.02,z=s1-pw/2-.02;for(let j=0;j<nb;j++)baluster(F,a+(z-a)*(j+.5)/nb,-DC/2+.01,y1,y2)}
  };
  for(const[s0,s1,d]of runs)if(d!==PROUD)para(s0,s1,d);else{at((s0+s1)/2,'hero');set(MAT.ASHLAR,PALE);B.bake=true;B.box(F,s0+.12,s1-.12,top+.48,RT+.02,-DC-.1,PROUD-.04,'flr');B.box(F,s0+.02,s1-.02,RT+.02,RT+.24,-DC-.2,PROUD+.07,'flrtb');for(const[y0,y1,x]of[[top+.48,RT+.02,DC+.1],[RT+.02,RT+.24,DC+.2]])q([s0+.02,y0,-x],[s1-.02,y0,-x],[s1-.02,y1,-x],[s0+.02,y1,-x],[0,0,-1]);B.bake=false}
  // walkers stay between the parapets
  const w0=F.at(0,-DC/2),w1=F.at(LT,-DC/2);ctx.colliders.push(['w',w0[0],w0[1],w1[0],w1[1],19.4]);
}
function baluster(F,c,d,y0,y1){const h=y1-y0,p=F.at(c,d);set(MAT.PLAIN,WHITE);
  if(low){for(const[a,b,ra,rb]of[[0,.42,.055,.10],[.42,1,.10,.05]])for(const f of[1,-1])B.q(F,[c-ra,y0+h*a,d+f*ra*.7],[c+ra,y0+h*a,d+f*ra*.7],[c+rb,y0+h*b,d+f*rb*.7],[c-rb,y0+h*b,d+f*rb*.7],[0,0,f]);return}
  B.lathe(p[0],p[1],[[.095,y0],[.095,y0+h*.08],[.06,y0+h*.14],[.1,y0+h*.38],[.045,y0+h*.78],[.085,y0+h*.9],[.085,y1]],6)}
function barrels(sel){const n=low?10:24,F=new Frame([P(0,0),P(L,0)]);F.R=null;const th=Math.asin(A/R0);
  B.bake=true;const ao=[.5,.5,.5,.5];
  for(let k=0;k<5;k++){const c=(k+.5)*BAY;sel(c,-W/2,'hero');for(let i=0;i<n;i++){const t0=-th+2*th*i/n,t1=-th+2*th*(i+1)/n,tm=(t0+t1)/2,a=[c+Math.sin(t0)*R0,YC+Math.cos(t0)*R0],b=[c+Math.sin(t1)*R0,YC+Math.cos(t1)*R0];
      set(MAT.ASHLAR,OLD);for(const[d0,d1,x,y]of[[.07,-3,.75,.42],[-3,-W/2,.42,.3],[-W/2,-W+3,.3,.42],[-W+3,-W-.07,.42,.75]])B.q(F,[...a,d0],[...b,d0],[...b,d1],[...a,d1],[-Math.sin(tm),-Math.cos(tm),0],'t',[x,x,y,y])}}
  // pier sides below the springing; the outer two are the faces of the abutments
  for(let k=0;k<=5;k++){const c=k*BAY;sel(c,-W/2,'hero');set(MAT.ASHLAR,DAMP);for(const g of[-1,1]){if(k===0&&g<0||k===5&&g>0)continue;const s=c+g*HP;for(const[d0,d1,x,y]of[[0,-W/2,.7,.3],[-W/2,-W,.3,.7]])B.q(F,[s,WL-1,d0],[s,WL-1,d1],[s,SPR+.06,d1],[s,SPR+.06,d0],[g,0,0],'s',[x,y,y,x])}}
  // the land arches: a vaulted passage through each abutment
  for(const c of[-E0+E0-LC,L+LC]){sel(c,-W/2,'hero');set(MAT.BRICK,[150,132,112]);const m=low?8:14,D=[[WP+.07,-3,.75,.42],[-3,-W/2,.42,.3],[-W/2,-W+3,.3,.42],[-W+3,-W-WP-.07,.42,.75]];
    for(const[d0,d1,x,y]of D){for(const g of[-1,1])B.q(F,[c+g*LR,WL,d0],[c+g*LR,WL,d1],[c+g*LR,LS,d1],[c+g*LR,LS,d0],[-g,0,0],'s',[x,y,y,x]);
      for(let i=0;i<m;i++){const t0=Math.PI*i/m,t1=Math.PI*(i+1)/m,tm=(t0+t1)/2;B.q(F,[c-Math.cos(t0)*LR,LS+Math.sin(t0)*LR,d0],[c-Math.cos(t1)*LR,LS+Math.sin(t1)*LR,d0],[c-Math.cos(t1)*LR,LS+Math.sin(t1)*LR,d1],[c-Math.cos(t0)*LR,LS+Math.sin(t0)*LR,d1],[Math.cos(tm),-Math.sin(tm),0],'t',[x,x,y,y])}}
    {const G=new Frame([P(c,8),P(c,-W-8)]);G.R=null;set(MAT.ASPHALT,[134,116,92],1);const h=(s,d)=>ctx.raw(...P(s,d))+.14;for(let i=0;i<9;i++){const d0=8-i*(W+16)/9,d1=8-(i+1)*(W+16)/9;B.q(F,[c-LR,h(c-LR,d0),d0],[c+LR,h(c+LR,d0),d0],[c+LR,h(c+LR,d1),d1],[c-LR,h(c-LR,d1),d1],[0,1,0],'t')}B.flag=0;void G}
    for(const g of[-1,1]){const a=P(c+g*(LR+.1),0),b=P(c+g*(LR+.1),-W);ctx.colliders.push(['w',a[0],a[1],b[0],b[1],-1e9,19])}}
  B.bake=false}
// ---- road, riders' track and pavements, and the made ground that carries the road down to the park at each end
const KA=[[-22.6,-16.9,-15.0,-7.0,-6.6,-3.6,-1.6,1.2],[-10.3,...Object.values(KL)],[95.18,...Object.values(KL)],[106.9,-17.4,-15.7,-8.2,-7.8,-5.0,-3.2,-1.2]];
const cols=s=>{let i=0;while(i<2&&s>KA[i+1][0])i++;const a=KA[i],b=KA[i+1],t=Math.max(0,Math.min(1,(s-a[0])/(b[0]-a[0])));return a.slice(1).map((v,k)=>v+(b[k+1]-v)*t)};
function road(sel){const{raw}=ctx,F=new Frame([P(0,0),P(1,0)]);F.R=null;const S=[-22.6,-18.5,-14.4,-10.3];for(let i=1;i<=14;i++)S.push(-10.3+105.48*i/14);S.push(99.1,103,106.9);
  const band=(s0,s1,a0,a1,b0,b1,dz0,dz1,m,c)=>{set(m,c,1);B.q(F,[s0,Z(s0)+dz0,a1],[s1,Z(s1)+dz0,b1],[s1,Z(s1)+dz1,b0],[s0,Z(s0)+dz1,a0],[0,1,0],'t')};
  for(let i=0;i<S.length-1;i++){const a=S[i],b=S[i+1],p=cols(a),q=cols(b),K=.11,br=a>-10.4&&b<95.3;sel((a+b)/2,-W/2,'hero');B.bake=true;
    const GV=[116,104,88],AS=MAT.ASPHALT,U=.045;band(a,b,p[1],p[2],q[1],q[2],-K,-K,AS,[84,70,69]);band(a,b,p[0],p[1]-.3,q[0],q[1]-.3,0,0,AS,GV);band(a,b,p[3],p[4],q[3],q[4],0,0,AS,[78,78,81]);band(a,b,p[4],p[5],q[4],q[5],0,0,AS,[108,94,77]);band(a,b,p[5]+.3,p[6],q[5]+.3,q[6],U,U,AS,GV);
    const KB=[160,153,140];band(a,b,p[1]-.3,p[1],q[1]-.3,q[1],0,0,MAT.PLAIN,KB);band(a,b,p[2],p[3],q[2],q[3],U,U,MAT.PLAIN,KB);band(a,b,p[5],p[5]+.3,q[5],q[5]+.3,U,U,MAT.PLAIN,KB);
    for(const[k,g,l,u]of[[1,1,-K,0],[2,-1,-K,U],[3,1,0,U],[5,-1,0,U]]){set(MAT.PLAIN,KB);B.q(F,[a,Z(a)+l,p[k]],[b,Z(b)+l,q[k]],[b,Z(b)+u,q[k]],[a,Z(a)+u,p[k]],[0,0,g])}
    if(!br){bank(a,b,p[0],q[0],-1);bank(a,b,p[6],q[6],1)}B.bake=false}
  function bank(a,b,da,db,g){const n=6,h=(s,d,o)=>Math.max(raw(...P(s,d))-.3,Z(s)-.02-Math.max(0,o-.6)*.55);set(MAT.GRASS,[86,112,52],1);for(let j=0;j<n;j++){const o0=j*1.9,o1=(j+1)*1.9,A0=da+g*o0,A1=da+g*o1,B0=db+g*o0,B1=db+g*o1;B.q(F,[a,h(a,A0,o0),A0],[b,h(b,B0,o0),B0],[b,h(b,B1,o1),B1],[a,h(a,A1,o1),A1],[0,.9,g*.43],'t')}}
  // painted lines
  const mk=(d,w,on,off,c=[214,214,206],y=-.092)=>{for(let s=-8;s<L+6;s+=on+off){sel(s,d,'marks');set(MAT.PLAIN,c,1);const e=Math.min(L+8,s+on);B.q(F,[s,Z(s)+y,d+w],[e,Z(e)+y,d+w],[e,Z(e)+y,d-w],[s,Z(s)+y,d-w],[0,1,0],'t')}};
  mk((KL.rw+KL.re)/2,.05,2,4);mk(KL.ce,.06,12,0,undefined,.018);for(const o of[.28,.46])mk(KL.rw+o,.04,12,0,[206,168,60]);B.flag=0;
  // the end faces of the masonry, seen where the banks fall away
}
// the chain hung between posts in the water, eight metres out on the east side
function boom(sel){const n=23,w=3.6,d=8.1,y=t=>WL+.62-.4*(1-(2*t-1)**2);for(let i=0;i<=n;i++){const s=1.9+i*w,p=P(s,d),F=new Frame([P(s-.15,d),P(s+.15,d)]);F.R=null;sel(s,d,'hi');set(MAT.BARK,[128,118,100]);B.box(F,0,.3,WL-.6,WL+.78,-.15,.15,'flrt');B.q(F,[0,WL-.6,-.15],[.3,WL-.6,-.15],[.3,WL+.78,-.15],[0,WL+.78,-.15],[0,0,-1]);
    if(i<n&&!low){const F=new Frame([p,P(s+w,d)]);F.R=null;set(MAT.PLAIN,[120,118,112]);for(let j=0;j<6;j++){const a=j/6,b=(j+1)/6;for(const f of[1,-1])B.q(F,[w*a,y(a)-.02,f*.02],[w*b,y(b)-.02,f*.02],[w*b,y(b)+.02,f*.02],[w*a,y(a)+.02,f*.02],[0,0,f]);B.q(F,[w*a,y(a)+.02,.02],[w*b,y(b)+.02,.02],[w*b,y(b)+.02,-.02],[w*a,y(a)+.02,-.02],[0,1,0],'t')}}}}
// the four lamps at the ends of the bridge: an iron column with a glazed globe under a crown
function lamp(s,d,sel){const p=P(s,d),z=Z(s);sel(s,d,'hero');set(MAT.PLAIN,[34,36,38]);B.lathe(p[0],p[1],[[.26,z],[.26,z+.14],[.2,z+.2],[.17,z+.7],[.2,z+.78],[.09,z+.9],[.075,z+2.6],[.05,z+3.9],[.1,z+3.95],[.05,z+4.02],[.16,z+4.2]],low?6:10);B.emis=90;set(MAT.PLAIN,[232,228,212]);B.lathe(p[0],p[1],[[.13,z+4.2],[.25,z+4.34],[.29,z+4.55],[.24,z+4.76],[.14,z+4.86]],low?6:10);B.emis=0;set(MAT.PLAIN,[34,36,38]);B.lathe(p[0],p[1],[[.16,z+4.85],[.18,z+4.9],[.08,z+5.0],[.03,z+5.15],[0,z+5.3]],6);ctx.colliders.push([p[0],p[1],.25]);ctx.glow.push([p[0],p[1],z+4.55,1])}
