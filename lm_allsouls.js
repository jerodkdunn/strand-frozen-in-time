// All Souls, Langham Place (John Nash, 1822-24): Bath stone. A round Ionic porch on six steps, a drum with four clocks, a ring of
// fourteen Corinthian columns and a sharp fourteen-sided spire, set at an angle before a plain galleried nave.
// Measured from matched street panoramas and the survey outline. Local axes: the middle of the porch is the origin, u runs back along
// the nave, v to the left of it (north-west). Angles are degrees from u. Heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=4d62eca2';
import{kit,claim,inset}from'./lm_picc_kit.js?v=4d62eca2';
import{corinthian,lump}from'./orders.js?v=4d62eca2';
const PI=Math.PI,RAD=PI/180,AX=[-1425.19,915.10],CA=Math.cos(60.6*RAD),SA=Math.sin(60.6*RAD);
const P=(u,v)=>[AX[0]+u*CA-v*SA,AX[1]+u*SA+v*CA],inv=(x,y)=>{const a=x-AX[0],b=y-AX[1];return[a*CA+b*SA,-a*SA+b*CA]},Q=(r,a)=>P(r*Math.cos(a*RAD),r*Math.sin(a*RAD));
const BATH=[197,170,141],PALE=[207,183,155],DARK=[46,46,48],SLATE=[92,98,106],LEAD=[128,132,134],GOLD=Object.assign([224,176,78],{mt:.95});
const N=14,ST=360/N,COL=[...Array(12).keys()].map(k=>180+ST*(k-5.5)),FL=28.3,W0=6.06,WB=33.95,VN=12.87,VS=-12.79;
const BODY=[[W0,VS],[29.55,VS],[29.55,-9.84],[WB,-9.84],[WB,10.05],[29.45,10.05],[29.45,VN],[W0,VN]];
const STEPS=[...Array(7).keys()].map(i=>[8.2+.37*i,FL-.15*i]),RS=10.42,RG=11.6,FOOT=27.3;
// the pavement runs down to the foot of the steps
const pave=(r,z)=>{const t=Math.max(0,Math.min(1,(r-RS)/(RG-RS)));return FOOT+(z-FOOT)*t*t*(3-2*t)};
export function deck(x,y,raw){const[u,v]=inv(x,y);if(u>W0)return null;const r=Math.hypot(u,v);if(r>=RG)return null;if(r>RS)return raw?pave(r,raw(x,y)):null;let h=FOOT;for(const[q,z]of STEPS)if(r<=q)h=Math.max(h,z);return h}
// open the ground under the steps: triangles are halved near the edge until they fit
function openGround(D){const g=D.g;if(!g?.i)return;const V=[...g.v],I=[],mid=new Map(),L=a=>inv(V[a*3]/100,V[a*3+1]/100),M=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(!mid.has(k)){mid.set(k,V.length/3);V.push(Math.round((V[a*3]+V[b*3])/2),Math.round((V[a*3+1]+V[b*3+1])/2),V[a*3+2])}return mid.get(k)};
  const go=(q,n)=>{const p=q.map(L),d=p.map(([u,v])=>Math.hypot(u,v));if(Math.max(...d)<RG&&Math.max(...p.map(a=>a[0]))<W0+.3)return;let x=0,y=0;for(const a of p){x+=a[0]/3;y+=a[1]/3}const s=Math.max(...p.map(a=>Math.hypot(a[0]-x,a[1]-y))),c=Math.hypot(x,y);if(!n||c-s>RG||x-s>W0+.3||s<.16)return c<RG-.05&&x<W0+.2&&n===0?0:I.push(...q);const[a,b,e]=q,i=M(a,b),j=M(b,e),k=M(e,a);for(const r of[[a,i,k],[i,b,j],[k,j,e],[i,j,k]])go(r,n-1)};
  for(let i=0;i<g.i.length;i+=3)go([g.i[i],g.i[i+1],g.i[i+2]],V[g.i[i]*3+2]===0?7:0);D.g={...g,v:V,i:I}}
export function plan(ctx){const ring=[];for(let a=40;a<=320;a+=10)ring.push(Q(11.1,a));claim(ctx,[25801],'allsouls',[BODY.map(p=>P(...p)),ring]);if(ctx.D.fence)ctx.D.fence=ctx.D.fence.filter(f=>!f[1].some(p=>{const[u,v]=inv(...p);return u>-11&&u<30&&Math.abs(v)<16}));openGround(ctx.D)}
export function build(ctx){
  const K=kit(ctx),{B,low,set,bake,fr,mld,wall,jamb,pane,arc,box,op,poly}=K;B.ao=1;B.flag=0;
  const A=MAT.ASHLAR,st=(k=1)=>set(A,BATH.map(v=>v*k)),pale=(k=1)=>set(A,PALE.map(v=>v*k)),at=(u,v,k='hero')=>B.sel(...P(u,v),k);
  // ---- round walls: a wall path along part of a circle; s is turned into an angle by S(); the lit sheet is the same in both versions
  const circ=(r,a0,a1,n,h0,h1,res=.6)=>{const mk=m=>{const p=[];for(let i=0;i<=m;i++)p.push(Q(r,a0+(a1-a0)*i/m));return new Frame(p)};const F0=mk(n);let R=null;if(h1>h0){R=B.rect(F0.L,h1-h0,res);R.y0=h0;R.pts=F0.p}const F=low?mk(Math.max(8,Math.round(n*.45))):F0;F.R=R;F.a0=a0;F.a1=a1;F.r=r;F.S_=a=>(a-a0)/(a1-a0)*F.L;return F};
  const E0={m0:1e-9,m1:1e-9},rm=(F,pr,o={})=>B.mould(F,o.s0??0,o.s1??F.L,low?K.thin(pr,o.tol??.06):pr,E0);
  // flat wall piece at an angle on a round wall, for doors and windows: tangent frame, s=0 in the middle
  const tang=(r,a,w)=>{const c=Q(r,a),t=[-Math.sin(a*RAD),Math.cos(a*RAD)],T=[t[0]*CA-t[1]*SA,t[0]*SA+t[1]*CA];const F=new Frame([[c[0]-T[0]*w,c[1]-T[1]*w],[c[0]+T[0]*w,c[1]+T[1]*w]]);F.R=null;return F};
  const annulus=(r0,r1,a0,a1,h,up,n)=>{if(low)n=Math.round(n*.5);const o=[],I=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push(a)}for(let i=0;i<n;i++){const q=[Q(r0,o[i]),Q(r1,o[i]),Q(r1,o[i+1]),Q(r0,o[i+1])].map(p=>B.v(p[0],p[1],h,0,0,up,p[0],p[1],1/2048,1/2048,up>0?1:.62));B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}void I};
  // ================================================================ porch
  const G0=27.0;
  at(0,0);B.bake=true;set(A,[200,182,162]);
  const aw=r=>Math.acos(Math.min(1,W0/r))/RAD;
  STEPS.forEach(([r,h],i)=>{const a=aw(r),F=circ(r,a,360-a,64,0,0),lo=i<6?STEPS[i+1][1]:G0,nx=i?STEPS[i-1][0]:0;
    if(low){B.panel(F,0,F.L,lo,h,0)}else rm(F,[[-.03,lo],[-.03,h-.05],[0,h-.04],[0,h-.01],[-.02,h]]);if(i)annulus(nx-.04,r-.01,a,360-a,h,1,64)});
  {const a=aw(8.2),p=[];for(let i=0;i<=(low?24:48);i++)p.push(Q(8.19,a+(360-2*a)*i/(low?24:48)));set(MAT.YORK,[186,170,146]);poly(p,FL)}
  {const a0=aw(RS)-.5,n=low?30:60,m=low?3:6,rs=[];for(let j=0;j<=m;j++){const r=RS-.05+(RG+.14-RS)*j/m,row=[];for(let i=0;i<=n;i++){const p=Q(r,a0+(360-2*a0)*i/n);row.push([p,pave(r,ctx.raw(...p))-(j===m?.03:0)])}rs.push(row)}
    set(MAT.YORK,[142,137,129]);B.flag=1;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const V=([p,h])=>B.v(p[0],p[1],h,0,0,1,p[0],p[1],1/2048,1/2048,1),a=V(rs[j][i]),b=V(rs[j+1][i]),c=V(rs[j+1][i+1]),d=V(rs[j][i+1]);B.tri(a,b,c);B.tri(a,c,d)}B.flag=0}
  B.bake=false;
  // ---- the cella: a plain drum with the great west door, round windows, small sashes and two bands
  const RC=4.38,CE=37.65,CF=circ(RC,32,328,64,FL-.1,CE,.5),ang=a=>CF.S_(a),hole=(a,w,y0,y1,r=0)=>op(ang(a),w*2,y0,y1,r);
  const DO=hole(180,.95,FL,32.38),W1=[105.5,254.5].map(a=>hole(a,.32,29.5,31));
  set(A,[190,160,126]);bake(true,()=>wall(CF,0,CF.L,FL-.1,CE,[DO,...W1]));
  at(-3,0);
  {const T=tang(RC+.02,180,1.6),p=op(1.6,1.9,FL,32.38);pale(.98);jamb(T,p,0,-.42);set(MAT.PLAIN,[58,57,58]);B.panel(T,p.a,p.z,FL,32.38,-.40,[.7,.7,.5,.5]);
    // moulded surround, consoles, and the cornice the upper band runs into
    pale();for(const[t0,t1,x]of low?[[0,.34,.09]]:[[0,.15,.05],[.15,.28,.08],[.28,.34,.12]]){box(T,p.a-t1,p.a-t0,FL,32.38+t1,-.02,x,'flr');box(T,p.z+t0,p.z+t1,FL,32.38+t1,-.02,x,'flr');box(T,p.a-t0,p.z+t0,32.38+t0,32.38+t1,-.02,x,'fb')}
    if(!low){at(-4,0,'hi');for(const e of[-1,1]){const c=1.6+e*1.42;pale();B.mould(T,c-.1,c+.1,[[0,31.78],[.1,31.8],[.15,31.92],[.1,32.06],[.13,32.3],[.24,32.55],[.3,32.7],[.3,32.78],[0,32.78]],{m0:0,m1:0});lump(B,T,c,31.74,.09,.1,.13);lump(B,T,c,32.62,.1,.11,.12,.2)}
      // two leaves with long panels and a roundel in the middle
      const z=-.40;for(const e of[-1,1]){const c=1.6+e*.475;set(MAT.PLAIN,[50,49,51]);for(const[a,b]of[[FL+.18,29.62],[30.78,32.2]]){box(T,c-.34,c+.34,a,b,z,z+.035,'flrtb');set(MAT.PLAIN,[62,61,62]);box(T,c-.27,c+.27,a+.07,b-.07,z+.035,z+.05,'flrtb');set(MAT.PLAIN,[50,49,51])}K.ring(T,c,30.2,.28,.35,z,z+.05,20);K.ring(T,c,30.2,.0,.24,z,z+.02,16)}set(MAT.PLAIN,[24,24,26]);box(T,1.59,1.61,FL,32.38,z,z+.02,'flr')}
    at(-4,0);const cf=circ(RC,180-20.5,180+20.5,12,0,0);pale();rm(cf,[[0,32.74],[.14,32.76],[.16,32.84],[.3,32.88],[.32,32.94],[.4,33.0],[.42,33.08],[.1,33.2],[0,33.2]]);if(!low){B.sel(...P(-4,0),'hi');K.teeth(cf,.05,cf.L-.05,32.79,32.86,.14,.24,.1,.6)}}
  at(-3,0);
  for(const[y0,y1,x]of[[32.9,33.14,.07],[31.72,32.1,.06]])for(const[a,b]of[[33,180-(y0>32?20.5:20)],[180+(y0>32?20.5:20),327]]){pale(y0>32?1:.97);rm(CF,[[0,y0],[x,y0+.03],[x,y1-.05],[0,y1]],{s0:ang(a),s1:ang(b)})}
  pale(.9);rm(CF,[[.05,FL-.1],[.05,28.78],[0,28.84]],{s0:ang(33),s1:ang(167)});rm(CF,[[.05,FL-.1],[.05,28.78],[0,28.84]],{s0:ang(193),s1:ang(327)});
  for(const a of[105.5,254.5]){const T=tang(RC,a,.6),p=op(.6,.64,29.5,31);at(...[Math.cos(a*RAD)*4,Math.sin(a*RAD)*4]);st();jamb(T,p,0,-.22);pane(T,p,-.2,10,[226,222,210]);pale();box(T,.2,1.0,29.38,29.5,-.02,.07,'flrtb')}
  // round windows: six spokes and a hub
  for(const a of[105.4,180,254.6]){const T=tang(RC,a,.6);at(Math.cos(a*RAD)*4,Math.sin(a*RAD)*4);set(MAT.PLAIN,[30,32,36]);K.disc(T,.6,35.5,.36,.012,20,.7);st(.8);arc(T,.6,35.5,[[.35,.014],[.37,.04],[.42,.02],[.42,-.03]],low?8:20,0,2*PI);if(!low){set(MAT.PLAIN,[206,198,178]);K.ring(T,.6,35.5,.1,.13,.012,.04,12);for(let i=0;i<6;i++){const t=i*PI/3+PI/6,c=Math.cos(t),s=Math.sin(t),g=.014,f=(q,w)=>[.6+c*q-s*w,35.5+s*q+c*w,.035];B.q(T,f(.12,-g),f(.36,-g),f(.36,g),f(.12,g),[0,0,1])}}}
  // slate notices beside the door, and the bust of the architect on its tall block
  for(const[a,y0,y1,w]of[[206,30.03,31.43,.3],[154,30.35,31.4,.27],[154,29.7,30.05,.25]]){const T=tang(RC,a,.5);at(Math.cos(a*RAD)*4,Math.sin(a*RAD)*4);set(MAT.PLAIN,DARK);box(T,.5-w,.5+w,y0,y1,-.05,.05,'flrt')}
  {const[x,y]=Q(RC+.3,231);at(...inv(x,y));const T=tang(RC,231,.5);set(A,[206,196,176]);bake(true,()=>box(T,.19,.81,FL,30.42,-.1,.52,'flrt'));st(.9);box(T,.12,.88,30.2,31.4,-.02,.03,'flrt');
    set(A,[222,214,198]);const q=T.at(.5,.27);
    const p=T.at(.5,.22);void q;ctx.statues.push({k:'nashbust',fig:1,x:p[0],y:p[1],h:30.42-1.14*1.25,hd:90-231-60.6+360,s:1.25,look:[[.74,.71,.63,.15],[.62,.58,.49,.25],1,1.2]})}
  // ---- twelve Ionic columns with cherubs' heads between the scrolls
  const RO=7.5,y0=28.5,CB=35.95,CT=36.97;
  const scroll=(x,y,h,nx,ny,R,w)=>{const tx=-ny,ty=nx,m=12,pr=[[0,.60],[.22,.58],[.26,.44],[.46,.40],[.52,.52],[.62,.50],[.66,.38],[.84,.36],[.9,.5],[1,.46],[1,-.46],[.9,-.5],[.84,-.36],[.66,-.38],[.62,-.50],[.52,-.52],[.46,-.40],[.26,-.44],[.22,-.58],[0,-.60]],rows=[];
    for(let j=0;j<pr.length;j++){const[k,z]=pr[j],a=pr[Math.max(0,j-1)],b=pr[Math.min(pr.length-1,j+1)];let nr=-(b[1]-a[1])*w,nz=(b[0]-a[0])*R;const l=Math.hypot(nr,nz)||1;nr/=l;nz/=-l;nz=-nz;if(z>0)nz=Math.abs(nz);else nz=-Math.abs(nz);const row=[];for(let i=0;i<=m;i++){const t=i*2*PI/m,c=Math.cos(t),s=Math.sin(t);row.push(B.v(x+nx*c*k*R+tx*z*w,y+ny*c*k*R+ty*z*w,h+s*k*R,nx*c*nr+tx*nz,ny*c*nr+ty*nz,s*nr,c,s,1/2048,1/2048,Math.abs(z)<.42&&k<.9?.6:.95))}rows.push(row)}
    for(let j=0;j<rows.length-1;j++)for(let i=0;i<m;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],d=rows[j+1][i];if(pr[j][0]>0)B.tri(a,b,c);if(pr[j+1][0]>0)B.tri(a,c,d)}};
  const shaft=(x,y,r,rt,h0,h1,seg)=>B.lathe(x,y,[[r*1.34,h0],[r*1.38,h0+r*.16],[r*1.34,h0+r*.3],[r*1.14,h0+r*.36],[r*1.1,h0+r*.46],[r*1.2,h0+r*.54],[r*1.18,h0+r*.64],[r*1.03,h0+r*.7],[r,h0+r*.85],...[.3,.55,.78,1].map(t=>[r-(r-rt)*t**1.6,h0+r*.85+(h1-h0-r*.85)*t])],seg);
  COL.forEach(a=>{const T=tang(RO,a,1),q=Q(RO,a),n=[T.nx,T.ny],t=[T.tx,T.ty];B.sel(q[0],q[1],'hero');pale(.97);B.bake=true;box(T,.265,1.735,FL,y0,-.735,.735,'flrt');B.q(T,[.265,FL,-.735],[1.735,FL,-.735],[1.735,y0,-.735],[.265,y0,-.735],[0,0,-1]);
    if(low){B.lathe(q[0],q[1],[[.67,y0],[.67,y0+.2],[.5,y0+.4],[.47,y0+3.5],[.4,CB],[.44,CB+.1],[.43,CB+.35],[.66,CT-.4],[.5,CT-.12]],16)}else shaft(q[0],q[1],.5,.4,y0,CB,24);B.bake=false;
    if(low){box(T,.36,1.64,CT-.12,CT,-.64,.64,'flrb');for(const[e,g]of[[-1,1],[1,1]])box(T,1+e*.55-.14,1+e*.55+.14,CB+.2,CT-.14,.2,.62,'flrb')}
    else{const c0=B.c;pale(.9);B.lathe(q[0],q[1],[[.4,CB-.04],[.45,CB],[.45,CB+.06],[.4,CB+.09],[.405,CB+.3],[.43,CB+.36],[.53,CB+.5],[.5,CB+.58],[.44,CB+.9]],18);
      for(let i=0;i<4;i++){const g=(i+.5)*PI/2,c=Math.cos(g),s=Math.sin(g),nx=n[0]*c+t[0]*s,ny=n[1]*c+t[1]*s;pale(.98);scroll(q[0]+nx*.605,q[1]+ny*.605,CB+.52,nx,ny,.262,.2);
        // the band that runs from the middle of the capital out to each scroll
        const F=new Frame([[q[0]+nx*.3-ny*.0,q[1]+ny*.3],[q[0]+nx*.7,q[1]+ny*.7]]);F.R=null;box(F,0,.34,CB+.62,CB+.86,-.1,.1,'ftb');B.q(F,[0,CB+.62,-.1],[.34,CB+.62,-.1],[.34,CB+.86,-.1],[0,CB+.86,-.1],[0,0,-1]);
        const m=i*PI/2,cx=Math.cos(m),sx=Math.sin(m),ux=n[0]*cx+t[0]*sx,uy=n[1]*cx+t[1]*sx,H=new Frame([[q[0]+ux*.43+uy*-.5,q[1]+uy*.43+ux*.5].map((v,j)=>j?q[1]+uy*.43-ux*.5:q[0]+ux*.43+uy*.5),[q[0]+ux*.43-uy*.5,q[1]+uy*.43+ux*.5]]);H.R=null;B.sel(q[0],q[1],'hi');pale(.94);lump(B,H,.5,CB+.66,.085,.1,.14);for(const e of[-1,1]){lump(B,H,.5+e*.17,CB+.62,.13,.05,.08,0,e*.35);lump(B,H,.5+e*.2,CB+.74,.15,.045,.07,0,e*.12)}for(let k=0;k<4;k++)lump(B,H,.2+k*.2,CB+.43,.055,.075,.06,.06);B.sel(q[0],q[1],'hero')}
      B.c=c0;pale();
      // hollow-sided abacus
      const pt=[];for(let k=0;k<4;k++){const c=Math.cos(k*PI/2),s=Math.sin(k*PI/2),nx=n[0]*c+t[0]*s,ny=n[1]*c+t[1]*s;for(const w of[-.88,-.45,0,.45,.88]){const r=.6*(1-.17*(1-w*w));pt.push([q[0]+nx*r-ny*.6*w,q[1]+ny*r+nx*.6*w])}}
      const Z=new Frame([...pt,pt[0]]);Z.R=null;B.mould(Z,0,Z.L,[[-.06,CT-.15],[-.03,CT-.1],[0,CT-.07],[0,CT]],E0);poly(pt,CT-.15,-1)}
    ctx.colliders.push([q[0],q[1],.62])});
  // two half-hidden columns against the nave wall close the ring
  for(const a of[180+ST*6.5-.0,180-ST*6.5]){const q=Q(RO,a);void q}
  // ---- entablature, ceiling, balustrade
  const a0=aw(8.28)-1.2,EF=circ(7.44,a0,360-a0,72,36.9,40.3,.6);at(0,0);pale();B.bake=true;
  rm(EF,[[0,CT],[0,37.18],[.03,37.19],[.03,37.46],[.06,37.47],[.06,37.62],[.13,37.68],[.14,37.75],[.02,37.78],[.02,38.43],[.06,38.46],[.1,38.47],[.1,38.62],[.3,38.64],[.72,38.66],[.74,38.78],[.82,38.88],[.82,38.92],[.1,39.0]],{tol:.05});
  {const I=low?24:60;st(.92);const r=7.06;for(let i=0;i<I;i++){const a=a0+(360-2*a0)*i/I,b=a0+(360-2*a0)*(i+1)/I,p=Q(r,a),q=Q(r,b),c=Math.cos((a+b)/2*RAD),s=Math.sin((a+b)/2*RAD),n=[-(c*CA-s*SA),-(c*SA+s*CA)],k=[[...p,CT],[...q,CT],[...q,CE],[...p,CE]].map(z=>B.v(z[0],z[1],z[2],n[0],n[1],0,0,z[2],1/2048,1/2048,.7));B.tri(k[0],k[1],k[2]);B.tri(k[0],k[2],k[3])}
    pale(.9);annulus(7.06,7.45,a0,360-a0,CT,-1,60);set(MAT.STUCCO,[214,206,190]);annulus(4.3,7.08,30,330,CE,-1,60)}
  B.bake=false;if(!low){B.sel(...P(-6,0),'hi');pale(.95);K.teeth(EF,.1,EF.L-.1,38.48,38.61,.09,.21,.13,.6);at(0,0)}
  const turn=(x,y,h0,h1,r)=>{const H=h1-h0;if(low)B.lathe(x,y,[[r*.6,h0],[r,h0+H*.35],[r*.45,h0+H*.75],[r*.7,h1]],4);else B.lathe(x,y,[[r*.72,h0],[r*.72,h0+H*.09],[r*.5,h0+H*.13],[r,h0+H*.33],[r*.93,h0+H*.45],[r*.42,h0+H*.68],[r*.42,h0+H*.78],[r*.66,h0+H*.83],[r*.7,h1]],7)};
  const parapet=(r,h,t,Hp,dz,n,br,a0,a1,F)=>{const d=r-F.r,o={};pale();B.bake=true;rm(F,[[d,h],[d,h+Hp[0]],[d-t,h+Hp[0]]]);rm(F,[[d-t*.9,h+Hp[1]],[d+.03,h+Hp[1]],[d+.07,h+Hp[1]+.05],[d+.07,h+Hp[2]-.03],[d+.03,h+Hp[2]],[d-t-.04,h+Hp[2]],[d-t-.04,h+Hp[1]]],{tol:.045});B.bake=false;
    for(let k=-7;k<7;k++){const c=180+ST*(k+.5);if(c<a0-.5||c>a1+.5)continue;const T=tang(r,c,1);B.sel(...Q(r,c),'hero');pale();B.bake=true;box(T,1-dz,1+dz,h+Hp[0]-.02,h+Hp[1]+.02,-t,.02,'flr');B.q(T,[1-dz,h+Hp[0],-t],[1+dz,h+Hp[0],-t],[1+dz,h+Hp[1],-t],[1-dz,h+Hp[1],-t],[0,0,-1]);B.bake=false;
      if(c+ST>a1+.5)continue;const g=dz/r/RAD,m=low?Math.ceil(n/2):n;for(let i=0;i<m;i++){const a=c+g+(ST-2*g)*(i+.5)/m,q=Q(r-t/2,a);turn(q[0],q[1],h+Hp[0],h+Hp[1],br)}}};
  parapet(7.72,39.0,.3,[.24,.98,1.18],.385,7,.14,a0,360-a0,EF);
  for(const e of[-1,1]){const T=tang(7.72,180+e*(180-a0-2.2),1);at(...inv(...T.at(1,0)));pale();bake(true,()=>box(T,.66,1.34,39,40.2,-.34,.04,'flrt'))}
  set(MAT.LEAD,LEAD);bake(true,()=>annulus(3.4,7.5,0,360,39.0,1,48));
  // ================================================================ clock drum, upper ring, spire
  const DF=circ(3.5,0,360,48,39,44.3,.7);at(0,0);st(1.02);B.bake=true;B.panel(DF,0,DF.L,39,44.2,0);pale();rm(DF,[[0,44.1],[.05,44.14],[.06,44.24],[.34,44.34],[.38,44.5],[.46,44.58],[.46,44.66],[.2,44.78],[0,44.8]]);B.bake=false;set(MAT.LEAD,LEAD);rm(DF,[[.46,44.665],[.2,44.95],[.17,45.1],[-.1,45.12]]);
  for(const a of[90,180,270]){const T=tang(3.5,a,1),z=43.24;at(Math.cos(a*RAD)*3.5,Math.sin(a*RAD)*3.5);pale();
    // stone frame with a sill, the dial set back a little inside it
    box(T,-.06,2.06,z-1.14,z-1.0,-.4,.16,'flrtb');for(const[p,q,g,h]of[[0,.2,z-1,z+.98],[1.8,2,z-1,z+.98],[.2,1.8,z-1,z-.8],[.2,1.8,z+.8,z+.98]])box(T,p,q,g,h,-.45,.09,'flrtb');
    set(MAT.PLAIN,[24,24,26]);B.panel(T,.2,1.8,z-.8,z+.8,.0);set(MAT.PLAIN,GOLD);const Y=.012;K.ring(T,1,z,.745,.765,0,Y,low?12:32);
    // gilded leaves in the corners
    for(const[p,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const C=[1+p*.75,z+q*.75],A=[1+p*.75,z+q*.3],E=[1+p*.3,z+q*.75],M=[1+p*.56,z+q*.56],t=(a,b,c)=>{const k=p*q>0?[a,b,c]:[a,c,b],v=k.map(o=>B.fv(T,o[0],o[1],Y,0,0,1,o[0],o[1],1));B.tri(...v)};t(C,E,M);t(C,M,A)}
    for(let i=0;i<12;i++){const t=i*PI/6,c=Math.sin(t),s=Math.cos(t),f=(r,w)=>[1+c*r+s*w,z+s*r-c*w,Y];for(const o of i%3?[-.045,.045]:[-.065,0,.065])B.q(T,f(.47,o*.8-.02),f(.69,o-.024),f(.69,o+.024),f(.47,o*.8+.02),[0,0,1])}
    if(!low){K.ring(T,1,z,.435,.45,0,Y,24);for(let i=0;i<60;i++){const t=i*PI/30,c=Math.sin(t),s=Math.cos(t);B.q(T,...[[.715,-.009],[.745,-.009],[.745,.009],[.715,.009]].map(([r,w])=>[1+c*r+s*w,z+s*r-c*w,Y]),[0,0,1])}}
    for(const[t,l,w]of[[.9,.4,.03],[4.1,.66,.022]]){const c=Math.sin(t),s=Math.cos(t),f=(r,o)=>[1+c*r+s*o,z+s*r-c*o,.05];B.q(T,f(-.14,-w),f(l,-w*.5),f(l,w*.5),f(-.14,w),[0,0,1])}}
  const UC=3.3,UB=45.3,UT=50.78,ri=2.45,CI=circ(ri,0,360,42,45.1,UT,.7),so=a=>CI.S_(a),OP=[...Array(7).keys()].map(i=>({a:180+i*360/7})).map(q=>op(so(q.a%360||.001)+0,.6,45.75,49.85));
  // ring of openings: one at the front, then every other gap; the frame starts at the back so none is cut
  st();at(0,0);bake(true,()=>wall(CI,0,CI.L,45.1,UT,OP.filter(p=>p.a>0&&p.z<CI.L)));
  for(let i=0;i<7;i++){const a=180+i*360/7,T=tang(ri,a,.5),p=op(.5,.6,45.75,49.85);at(Math.cos(a*RAD),Math.sin(a*RAD));st(.9);jamb(T,p,.02,-.25);set(MAT.PLAIN,[22,22,24]);B.panel(T,.2,.8,45.75,49.85,-.24);if(!low){set(MAT.PLAIN,[52,52,54]);for(let k=0;k<16;k++){const y=45.8+k*.253;B.q(T,[.2,y,-.06],[.8,y,-.06],[.8,y+.17,-.22],[.2,y+.17,-.22],[0,.7,.7])}}
    if(!low){pale();for(const e of[-1,1])box(T,.5+e*.47-.1,.5+e*.47+.1,45.15,50.2,-.06,.05,'flrt')}}
  for(let k=0;k<N;k++){const a=180+ST*(k+.5),T=tang(UC,a,.5),q=Q(UC,a);B.sel(q[0],q[1],'hero');pale();
    if(low){bake(true,()=>B.lathe(q[0],q[1],[[.38,UB-.15],[.38,UB+.1],[.29,UB+.3],[.235,50.0],[.28,50.08],[.3,50.3],[.42,UT-.08]],12));box(T,.5-.36,.5+.36,UT-.1,UT,-.36,.36,'flrb')}else corinthian(B,T,.5,0,.285,UB,UT,{plain:1,cap:.72,pl:.15})}
  const UF=circ(3.58,0,360,56,50.7,52.4,.6);at(0,0);pale();B.bake=true;rm(UF,[[-.55,UT],[0,UT],[0,50.92],[.03,50.93],[.03,51.02],[.08,51.08],[.02,51.1],[.02,51.22],[.06,51.25],[.28,51.28],[.3,51.38],[.37,51.44],[.37,51.48],[.05,51.55]]);st(.9);annulus(2.4,3.05,0,360,UT,-1,42);B.bake=false;
  parapet(3.6,51.55,.17,[.14,.64,.78],.19,5,.062,-10,370,UF);
  set(MAT.LEAD,LEAD);annulus(1.9,3.5,0,360,51.6,1,28);
  // the spire, one flat face over each gap between columns, a thin raised arris between faces
  {const h0=51.5,h1=74.45,r0=2.12;B.bake=true;st(1.03);const n=N,m=low?1:5;for(let i=0;i<n;i++){const a=180+ST*(i-.5),b=a+ST,c=a+ST/2,k=Math.hypot(h1-h0,r0),nz=r0/k,nn=(h1-h0)/k,w=[Math.cos(c*RAD)*CA-Math.sin(c*RAD)*SA,Math.cos(c*RAD)*SA+Math.sin(c*RAD)*CA];
      for(let j=0;j<m;j++){const t=j/m,u=(j+1)/m,V=(q,s)=>{const p=Q(r0*(1-s),q),W=r0*(1-s)*ST*RAD/2;return B.v(p[0],p[1],h0+(h1-h0)*s,w[0]*nn,w[1]*nn,nz,q===a?-W:W,h0+(h1-h0)*s,1/2048,1/2048,1)};const A0=V(a,t),A1=V(b,t);if(j<m-1){const B1=V(b,u),B0=V(a,u);B.tri(A0,A1,B1);B.tri(A0,B1,B0)}else B.tri(A0,A1,V(c,1))}
      if(!low){pale(.82);const p=Q(r0+.012,a),q=Q(.02,a),d=[Math.cos(a*RAD)*CA-Math.sin(a*RAD)*SA,Math.cos(a*RAD)*SA+Math.sin(a*RAD)*CA],T=[-d[1],d[0]],g=.022;const I=[[p,-g,h0],[p,g,h0],[q,g*.3,h1-.1],[q,-g*.3,h1-.1]].map(([o,s,h])=>B.v(o[0]+T[0]*s,o[1]+T[1]*s,h,d[0]*nn,d[1]*nn,nz,s,h,1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3]);st(1.03)}}
    B.bake=false;const t=Q(0,0);set(MAT.PLAIN,[60,58,54]);B.lathe(t[0],t[1],[[.035,h1-.35],[.05,h1-.2],[.02,h1-.1],[.012,h1+.5],[0,h1+.5]],6)}
  // ================================================================ nave
  const GB=26.8,EV=37.92,pts=BODY.map(p=>P(...p)),WIN=[...Array(6).keys()].map(i=>4.24+2.93*i),sides=pts.map((p,i)=>{const q=pts[(i+1)%pts.length];return fr(p,q,GB,EV+.7,{res:.8})});
  const names=['S','e1','e2','E','e3','e4','Nn','W'];void names;
  const win=(F,c,lower)=>{const p=lower?op(c,1.16,29.48,31.06,.2,{seg:1}):op(c,1.24,32.98,36.42,.62);return p};
  sides.forEach((F,i)=>{const L=F.L;K.at(F,L/2);let O=[],dr=[];
    if(i===0||i===6){const S=WIN.map(s=>i===0?s:L-s);O=S.flatMap(s=>[win(F,s,1),win(F,s,0)])}
    if(i===3)O=[L/2-5.6,L/2,L/2+5.6].flatMap(s=>[win(F,s,1),win(F,s,0)]);
    if(i===7){dr=[op(VN-9.78,1.15,27.3,29.93),op(25.66-(VN-9.78),1.15,27.3,29.93)]}
    st();bake(true,()=>{if(i===7){// the middle of the front stands back behind the porch: walls only outside it
        const a=VN-6.3,b=VN+6.3;wall(F,0,a,GB,EV,dr);wall(F,b,L,GB,EV,dr);wall(F,a,b,CE,EV+.4)}else wall(F,0,L,GB,EV,O)});
    for(const p of O){st(.94);jamb(F,p,0,-.3);pane(F,p,-.27,10,[240,238,228]);if(p.y0<30){pale();box(F,p.a-.1,p.z+.1,29.2,29.48,-.02,.1,'flrtb')}}
    for(const p of dr){st(.9);jamb(F,p,0,-.22);set(MAT.PLAIN,[44,48,46]);B.panel(F,p.a,p.z,27.3,29.93,-.2);if(!low){at(W0,0,'hi');for(const e of[0,1])for(const[y,z]of[[27.6,28.3],[28.4,29.1],[29.2,29.8]])box(F,p.a+.1+e*.52,p.a+.53+e*.52,y,z,-.2,-.17,'flrtb')}}
    // plinth, lower band, upper string, eaves cornice
    if(i===7)return;K.at(F,L/2);courses(F,0,L)});
  function courses(F,s0,s1,e={}){const o={m0:e.m0??(s0<.01?(F.q0||1e-9):1e-9),m1:e.m1??(s1>F.L-.01?(F.q1||1e-9):1e-9)};void o}
  // the same courses round the whole body, mitred; the front is broken by the porch
  const turnR=(pr,tol)=>K.run(pts,pr,{closed:1,F:sides,skip:[7],tol});
  const front=(pr,tol)=>{const F=sides[7];mld(F,0,VN-6.3,pr,{m0:1,tol});mld(F,VN+6.3,F.L,pr,{m1:1,tol})};
  at(18,0);pale(.93);for(const pr of[[[.07,GB],[.07,28.16],[0,28.24]]]){turnR(pr);front(pr)}
  pale();for(const pr of[[[0,31.6],[.06,31.63],[.06,31.9],[0,31.95]],[[0,32.7],[.07,32.73],[.1,32.84],[.1,32.9],[0,32.94]]]){turnR(pr,.03);front(pr,.03)}
  B.bake=true;{const pr=[[0,37.72],[.05,37.76],[.06,37.92],[.1,37.94],[.1,38.12],[.3,38.16],[.36,38.3],[.46,38.44],[.5,38.5],[.5,38.58],[.1,38.66]];turnR(pr);front(pr)}B.bake=false;
  if(!low)sides.forEach((F,i)=>{for(const[a,b]of i===7?[[.05,VN-7],[VN+7,F.L-.05]]:[[.05,F.L-.05]]){if(b-a<1)continue;K.at(F,(a+b)/2,'hi');pale(.95);K.teeth(F,a,b,37.95,38.1,.1,.22,.17,.58)}});
  // the recess on each side of the drum: a set-back wall with a panelled door under a hood
  for(const e of[1,-1]){const q=e>0?[P(5.3,6.5),P(5.3,1.95)]:[P(5.3,-1.95),P(5.3,-6.5)],F=fr(q[0],q[1],FL-.1,CE,{res:.8}),c=e>0?6.5-2.75:2.75-1.95,p=op(c,1.46,FL,31.45);at(5,e*4);st(.97);bake(true,()=>{wall(F,0,F.L,FL-.1,CE,[p]);
      const r=e>0?[P(5.3,1.95),Q(RC-.02,32)]:[Q(RC-.02,328),P(5.3,-1.95)],G=fr(r[0],r[1],0,0);B.panel(G,0,G.L,FL-.1,CE,0);const w=e>0?[P(W0,6.5),P(5.3,6.5)]:[P(5.3,-6.5),P(W0,-6.5)],H=fr(w[0],w[1],0,0);B.panel(H,0,H.L,FL-.1,CE+.3,0)});
    st(.9);jamb(F,p,0,-.3);set(MAT.PLAIN,[72,76,78]);B.panel(F,p.a,p.z,FL,31.45,-.28);pale();for(const[a,b]of[[p.a-.24,p.a],[p.z,p.z+.24]])box(F,a,b,FL,31.45,-.02,.07,'flr');box(F,p.a-.24,p.z+.24,31.45,31.7,-.02,.07,'flrb');mld(F,Math.max(0,p.a-.3),Math.min(F.L,p.z+.3),[[0,31.7],[.1,31.74],[.24,31.84],[.26,31.92],[0,31.98]]);mld(F,0,F.L,[[0,32.7],[.07,32.73],[.1,32.84],[.1,32.9],[0,32.94]]);
    if(!low){at(5,e*4,'hi');for(let i=0;i<4;i++)for(let j=0;j<3;j++){const a=p.a+.12+i*.335,y=FL+.28+j*.97;set(MAT.PLAIN,[26,28,31]);box(F,a,a+.2,y,y+.78,-.28,-.265,'f')}set(MAT.PLAIN,[176,172,160]);box(F,e>0?F.L-.16:.04,e>0?F.L-.04:.16,FL,37.0,.02,.14,'flr');box(F,e>0?F.L-.24:-.02,e>0?F.L+.02:.24,37.0,37.35,0,.24,'flrtb')}}
  // notice board and slate plaques by the side door
  {const F=sides[7],s=v=>VN-v;at(6,10);set(MAT.PLAIN,DARK);box(F,s(11.85),s(10.7),29.06,30.04,0,.1,'flrtb');set(MAT.PLAIN,[74,84,84]);box(F,s(11.78),s(10.77),29.13,29.97,.1,.11,'f');set(MAT.PLAIN,DARK);box(F,s(12.03),s(10.62),28.6,28.9,0,.05,'flrtb');box(F,s(8.97),s(7.6),28.58,28.9,0,.05,'flrtb')}
  // roofs: lead flats over the galleries, a slated roof down the middle hipped to the front
  {const C=inset(BODY,-.05);set(MAT.LEAD,LEAD);at(18,0);bake(true,()=>{poly(C.map(p=>P(...p)),38.66);
      const V=(u,v,h,n)=>{const q=P(u,v),m=[n[0]*CA-n[1]*SA,n[0]*SA+n[1]*CA];return B.v(q[0],q[1],h,m[0],m[1],n[2],u,Math.hypot(v,h),1/2048,1/2048,1)},F4=(a,n)=>{const I=a.map(p=>V(...p,n));B.tri(I[0],I[1],I[2]);if(I[3]!=null)B.tri(I[0],I[2],I[3])};const a=8.4,b=33.4,h0=39.4,h1=43.3,w=8,c=Math.hypot(h1-h0,w),nh=w/c,ns=(h1-h0)/c;
      set(MAT.SLATE,SLATE);F4([[a,w,h0],[b,w,h0],[b,0,h1],[a+5,0,h1]],[0,ns,nh]);F4([[a,-w,h0],[b,-w,h0],[b,0,h1],[a+5,0,h1]],[0,-ns,nh]);F4([[a,w,h0],[a,-w,h0],[a+5,0,h1]],[-.6,0,.8]);
      for(const[p,q]of[[P(a,w),P(a,-w)],[P(a,-w),P(b,-w)],[P(b,w),P(a,w)]]){const F=fr(p,q);set(MAT.BRICK,[150,128,96]);B.panel(F,0,F.L,38.6,h0,.05)}
      const F=fr(P(b,-w),P(b,w));set(MAT.BRICK,[150,128,96]);K.slab(F,[[0,38.6],[2*w,38.6],[2*w,h0],[w,h1],[0,h0]],-.3,.05)})}
  // ---- area railings on the street side and handrails at the ends of the steps
  const GH=(u,v)=>ctx.GH(...P(u,v));
  {const pth=[[W0+.2,VN],[W0+.2,VN+1.45],[29.3,VN+1.45]],g=u=>GH(u,VN+1.6);for(let i=0;i<2;i++){const a=pth[i],b=pth[i+1],n=i?6:1;for(let k=0;k<n;k++){const t=k/n,z=(k+1)/n,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],q=[a[0]+(b[0]-a[0])*z,a[1]+(b[1]-a[1])*z],F=fr(P(...q),P(...p)),h=Math.min(g(p[0]),g(q[0]));at(...p);set(MAT.GRANITE,[168,160,146]);box(F,0,F.L,h-.3,h+.12,-.12,.12,'flrt');B.q(F,[0,h-.3,-.12],[F.L,h-.3,-.12],[F.L,h+.12,-.12],[0,h+.12,-.12],[0,0,-1]);K.iron(F,0,F.L,h+.1,1.12,0,[40,46,44]);K.post(P(...p),P(...q))}}}
  if(!low)for(const e of[1,-1])for(const rr of[7.0,8.6]){const p=Q(Math.hypot(W0-.5,rr),e*Math.atan2(rr,W0-.5)/RAD),q=Q(Math.hypot(W0-.5,rr+2.2),e*Math.atan2(rr+2.2,W0-.5)/RAD),h=u=>deck(...u,ctx.raw)??ctx.GH(...u),F=fr(p,q);if(rr>8)continue;at(W0,e*9,'hi');set(MAT.PLAIN,[44,44,46]);const hp=FL,hq=GH(W0-.5,e*(rr+3.6)),F2=fr(p,P(W0-.5,e*(rr+3.6)));for(const g of[1,-1])B.q(F2,[0,hp+.92,g*.02],[F2.L,hq+.92,g*.02],[F2.L,hq+.97,g*.02],[0,hp+.97,g*.02],[0,0,g]);for(let i=0;i<=3;i++){const s=F2.L*i/3,y=hp+(hq-hp)*i/3;box(F2,s-.02,s+.02,y-.25,y+.95,-.02,.02,'flr')}void F;void h}
  // walkers stay out of the drum and the nave
  for(let i=0;i<16;i++){const a=32+296*i/16,b=32+296*(i+1)/16;K.post(Q(RC,a),Q(RC,b))}K.post(P(5.3,6.5),P(5.3,2));K.post(P(5.3,-2),P(5.3,-6.5));for(let i=0;i<8;i++)if(i!==7)K.post(pts[i],pts[(i+1)%8]);K.post(P(W0,VN),P(W0,6.5));K.post(P(W0,-6.5),P(W0,VS));
}
