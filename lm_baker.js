// Chiltern Court (C. W. Clark, 1929) over Baker Street station, survey building 21590, with Farley Court (21604) which carries the same front on to
// Allsop Place, and the small stone lodge over the subway (21588). Set out from matched street photographs and the laser survey.
// Each street front is a Frame: s runs to the right as you face it, d comes out towards the street, heights are metres above sea level.
import{MAT}from'./builder.js?v=8b7ed1b1';
import{claim,inset}from'./lm_picc_kit.js?v=8b7ed1b1';
import{ug}from'./lm_ug_kit.js?v=8b7ed1b1';
const W1=[-2443.11,1483.59],W0=[-2418.03,1398.04],E0=[-2293.71,1433.44],E1=[-2302.22,1460.73],E2=[-2311.23,1484.23];
const RING=[W0,E0,E1,E2,[-2324.13,1491.23],[-2330.39,1477.1],[-2325.01,1474.74],[-2316.75,1448.72],[-2313.94,1449.6],[-2311.72,1441.77],[-2319.26,1439.73],[-2321.84,1448],[-2401.72,1425.7],[-2410.37,1457.9],[-2419.12,1491.2],[-2426.78,1488.45],[-2424.46,1480.77],[-2431.09,1478.9],[-2433.15,1486.18],W1];
const len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),LS=len(W0,E0),T=[(E0[0]-W0[0])/LS,(E0[1]-W0[1])/LS],N=[T[1],-T[0]],C=LS/2;
// a point of the Marylebone Road front's own grid
const P=(s,d)=>[W0[0]+T[0]*s+N[0]*d,W0[1]+T[1]*s+N[1]*d],inv=(x,y)=>{const a=x-W0[0],b=y-W0[1];return[a*T[0]+b*T[1],a*N[0]+b*N[1]]};
const WD=10.65,S0=22.2,S1=107,LODGE=[[2.5,4.3],[9.32,10.65],[11.44,10.65],[19.8,2.85]];
// the raised approach behind the street wall
const level=s=>s<24?27.35:s<47?27.35+.85*(s-24)/23:s<98?28.2:s<107?28.2-.35*(s-98)/9:27.85;
export function deck(x,y,raw){const[s,d]=inv(x,y);if(s>24&&s<S1&&d>=WD-.05&&d<WD+4.5&&raw){const g=raw(x,y),k=Math.min(1,(s-24)/3,(S1-s)/3),q=(d-WD)/4.5;return Math.min(g,g+(26.9+.1*q-g)*k*(1-q*q))}if(d<-.1||d>WD-.05||s<24||s>S1)return null;const g=raw?raw(x,y):27.3,h=level(s);return s<28?Math.max(g,g+(h-g)*(s-24)/4):s>103?g+(h-g)*(S1-s)/4:h}
export function plan(ctx){const q=(a,z,b,c)=>[P(a,b),P(a,c),P(z,c),P(z,b)];claim(ctx,[21590,21604,21588],'baker',[RING,LODGE.map(p=>P(...p)).reverse(),q(20,108,WD-2.2,WD+.35),q(-1,LS+1,-.5,1.2),q(26,58.5,1,4)]);
  // the street's own paving is kept down under the raised approach, which lays its own floor
const r0=ctx.raw0,r1=ctx.raw;ctx.bakerRaw=[r0,r1];ctx.raw0=ctx.raw=(x,y)=>{const[s,d]=inv(x,y);const g=r0(x,y);if(s<24||s>S1||d<.2||d>WD+4.5)return g;if(d>=WD-.05)return deck(x,y,r0)??g;const f=Math.max(0,Math.min(1,(s-26)/3,(S1-s)/3));return g+(Math.min(g,deck(x,y,r0)-.2)-g)*f}}

const ST=[186,178,162],SM=[191,183,167],JT=[122,116,104],SL=[92,92,84],LD=[40,43,46],FR=[36,42,42],BK=[50,43,40],RB=[80,49,42],STK=[150,136,110],GR=[120,120,118],PI=Math.PI;
const SD=[136,131,120],SW=[168,160,145]; // stone black with soot, and half-way there
const R4=[[37.35,39.55],[41.15,43.05],[44.7,46.2],[47.98,49.32]],STR=35.75,COR=50.15;
export function build(ctx){
  const K=ug(ctx),{B,low,set,bake,fr,at,fine,mld,slab,op,wall,jamb,back,pane,arc,ring,disc,box,teeth,balustrade,iron,poly,post,pl,say,roundel}=K,GH=ctx.GH;if(ctx.bakerRaw)[ctx.raw0,ctx.raw]=ctx.bakerRaw;
  const st=(c=ST)=>set(MAT.ASHLAR,c),sm=(c=SM)=>set(MAT.STUCCO,c);
  const FW=fr(W1,W0,26.5,62.5),FS=fr(W0,E0,26.5,62.5),FE=fr(E0,E1,26.5,62.5),FN=fr(E1,E2,26.5,62.5);
  const turn=(F,G)=>Math.tan(Math.atan2(F.tx*G.ty-F.ty*G.tx,F.tx*G.tx+F.ty*G.ty)/2),MW=turn(FW,FS),ME=turn(FS,FE),MN=turn(FE,FN);
  // ---- windows
  const win=(F,p,d,o={})=>{const g=d-(o.dp||.24);st();bake(true,()=>jamb(F,p,g-.01,d));pane(F,p,g,o.t??1,o.fr||FR,{fw:o.fw||1.1,fh:o.fh});const w=p.z-p.a,h=p.y1-p.y0,c=(p.a+p.z)/2;
    if(!low&&o.bars!==0){pl(o.fr||FR);const k=B.kind;at(F,c,'hi');box(F,c-.035,c+.035,p.y0,p.y1,g,g+.05,'flr');box(F,p.a,p.z,p.y0+h*.66,p.y0+h*.66+.06,g,g+.05,'ftb');for(const[a,z]of[[p.a,p.a+.06],[p.z-.06,p.z]])box(F,a,z,p.y0,p.y1,g,g+.04,'flr');box(F,p.a,p.z,p.y1-.06,p.y1,g,g+.04,'fb');at(F,c,k)}
    if(o.sill!==0){sm();box(F,p.a-.17,p.z+.17,p.y0-.17,p.y0,d,d+.13,'flrtb')}};
  // ---- banded masonry: flat blocks with open joints, round the openings
  const CH=.392,bands=(F,a,z,y0,y1,d,ops=[],o={})=>{if(low)return;st();const n=Math.max(1,Math.round((y1-y0)/CH)),h=(y1-y0)/n,t=o.t||.06;for(let i=0;i<n;i++){const u=y0+i*h+.02,v=u+h-.04;let x=a;for(const p of[...ops.filter(p=>p.y0<v-.03&&p.y1>u+.03&&p.a<z&&p.z>a).sort((p,q)=>p.a-q.a),{a:z,z:z}]){if(p.a>x+.03)box(F,x,p.a,u,v,d,d+t,'flrtb');x=Math.max(x,p.z)}}};
  // long and short blocks running on into the plain wall beside a pier; dir = +1 to the right
  const tails=(F,s,y0,y1,d,dir,ops=[])=>{if(low)return;st();const n=Math.round((y1-y0)/CH),h=(y1-y0)/n;for(let i=0;i<n;i++){const u=y0+i*h+.02,v=u+h-.04;let l=i%2?.5:.92;for(const p of ops)if(p.y0<v&&p.y1>u){const g=dir>0?p.a-s:s-p.z;if(g>-.01)l=Math.min(l,g-.02)}if(l>.1)box(F,dir>0?s:s-l,dir>0?s+l:s,u,v,d,d+.05,'flrtb')}};
  // the arched ground floor: voussoirs fan from each arch and turn into level courses. A = [{c,r,sp}], a..z the stretch, y0..STR
  const fan=(F,a,z,A,y0,d,o={})=>{if(low)return;const t=o.t||.07,g=.02,TP=o.top||STR;st();A.forEach((q,i)=>{const{c,r,sp}=q,H=TP-sp,n=Math.round(H/.44),h=H/n;
      for(const e of[-1,1]){const xb=e<0?(i?(A[i-1].c+A[i-1].r*(q.b??1)+c-r)/2*0+(A[i-1].c+c+(A[i-1].r-r))/2:a):(i<A.length-1?(c+A[i+1].c+(r-A[i+1].r))/2:z),X=v=>c+e*v,W=Math.abs(xb-c),J=[];
        for(let k=0;k<n;k++){const R=r*(1.24+.16*k/n),s=Math.min(.97,k*h/R),th=Math.asin(s);J.push({i:[r*Math.cos(th),r*s],o:[Math.min(W-.02,R*Math.cos(th)),k*h],th})}
        const m=3,t0=J[n-1].th,t1=PI/2-.085;for(let k=1;k<=m;k++){const th=t0+(t1-t0)*k/m;J.push({i:[r*Math.cos(th),r*Math.sin(th)],o:[Math.min(W-.02,H/Math.tan(th)),H],th})}
        for(let k=0;k<J.length-1;k++){const u=J[k],v=J[k+1],L=k<n-1,A2=[];const nu=[-Math.sin(u.th)*g,Math.cos(u.th)*g],nv=[-Math.sin(v.th)*g,Math.cos(v.th)*g],pt=(p,w,s)=>[X(p[0]+w[0]*s),sp+Math.min(H-.01,p[1]+w[1]*s)];
          A2.push(pt(u.i,nu,1));const tm=(u.th+v.th)/2;A2.push([X(r*Math.cos(tm)),sp+r*Math.sin(tm)]);A2.push(pt(v.i,nv,-1));
          if(L){A2.push([X(v.o[0]),sp+v.o[1]-g],[X(W),sp+v.o[1]-g],[X(W),sp+u.o[1]+g],[X(u.o[0]),sp+u.o[1]+g])}
          else if(k===n-1){A2.push(pt(v.o,nv,-1));A2.push([X(W),sp+H-.01],[X(W),sp+u.o[1]+g],[X(u.o[0]),sp+u.o[1]+g])}
          else A2.push(pt(v.o,nv,-1),pt(u.o,nu,1));slab(F,A2,d,d+t)}
        // level courses of the pier below the springing
        const m2=Math.max(1,Math.round((sp-y0)/.44)),h2=(sp-y0)/m2;for(let k=0;k<m2;k++)box(F,Math.min(X(r),xb),Math.max(X(r),xb),y0+k*h2+g,y0+(k+1)*h2-g,d,d+t,'flrtb')}
      const w0=r*.085-.02,w1=H*.0852-.02,kt=q.key||0;slab(F,[[c-w0,sp+r],[c+w0,sp+r],[c+w1,TP+(kt?.3:0)],[c-w1,TP+(kt?.3:0)]],d,d+t+.03+kt*.1);if(kt>1)for(const e of[-1,1])slab(F,[[c+e*(w0+.03),sp+r],[c+e*(w0*2.6),sp+r-.03],[c+e*(w1*2.3),STR+.12],[c+e*(w1+.03),STR+.12]],d,d+t+.06)})};
  // ---- the fillings of the arches. sh: {f:fascia colour,t:text,c:letter colour,k:'shop'|'open'|'door'|'louvre'}
  const arch=(F,q,y0,d)=>{const{c,r,sp}=q,sh=q.sh||{},g=d-.55,sl=sp+(q.sl??.25),p=op(c,2*r,y0,sp+r,r,{n:low?10:22}),lu=op(c,2*r,sl,sp+r,sp+r-sl>r?r:sp+r-sl,{n:low?10:22});lu.r=Math.min(r,sp+r-sl);const hw=Math.sqrt(Math.max(.01,r*r-Math.max(0,sl-sp)**2));lu.a=c-hw;lu.z=c+hw;
    st();bake(true,()=>jamb(F,p,g-.05,d,{sill:0}));
    // half-round light: three parts under the arch
    const V=y=>Math.sqrt(Math.max(0,r*r-(y-sp)**2));if(sh.k==='louvre'){pl([40,42,42]);const C2=12;for(let i=0;i<C2;i++){const u=c-hw+2*hw*i/C2,v=c-hw+2*hw*(i+1)/C2,f=x=>sp+Math.sqrt(Math.max(0,r*r-(x-c)**2));B.q(F,[u,sl,g],[v,sl,g],[v,Math.max(sl,f(v)),g],[u,Math.max(sl,f(u)),g],[0,0,1])}if(!low){at(F,c,'hi');for(let y=sl+.05;y<sp+r-.1;y+=.13){const w=V(y)-.03;if(w>.1)B.q(F,[c-w,y,g+.06],[c+w,y,g+.06],[c+w,y+.1,g+.01],[c-w,y+.1,g+.01],[0,.5,.86])}at(F,c)}}
    else{const X=[];const n=low?10:22;for(let i=0;i<=n;i++){const u=-Math.cos(PI*i/n)*hw;X.push([c+u,Math.max(sl,sp+Math.sqrt(Math.max(0,r*r-u*u)))])}const q2={a:c-hw,z:c+hw,y0:sl,y1:sp+r,r:0};
      // glass cut to the curve
      const M0=B.M,m=B.m,cc=B.c,f=B.flag,e=B.emis,p2=B.p2;B.M=B.mesh('hglass');B.m=Math.round(1.5*12);B.emis=Math.round(1.7*12);B.p2=q.seed||40;B.flag=1;B.c=FR;const v=(x,y)=>B.fv(F,x,y,g,0,0,1,((x-q2.a)/1.5)%1e3,(y-sl)/1.7,.75);for(let i=0;i<n;i++){const a=X[i],b=X[i+1],k=[v(a[0],sl),v(b[0],sl),v(b[0],b[1]),v(a[0],a[1])];B.tri(k[0],k[1],k[2]);B.tri(k[0],k[2],k[3])}B.M=M0;B.m=m;B.c=cc;B.flag=f;B.emis=e;B.p2=p2;
      pl(FR);arc(F,c,sp,[[r-.13,g],[r-.13,g+.12],[r,g+.12]],low?10:22);for(const e of[-.34,.34]){const y=sp+V(sp+0)*Math.sqrt(1-e*e);box(F,c+e*r-.09,c+e*r+.09,sl,y,g,g+.14,low?'f':'flr')}box(F,c-V(sp+r*.52),c+V(sp+r*.52),sp+r*.5,sp+r*.5+.09,g,g+.1,low?'f':'ftb');
      if(!low){at(F,c,'hi');for(let x=-r+.3;x<r-.2;x+=.3){const h=Math.sqrt(Math.max(0,r*r-x*x));if(h>.3)box(F,c+x-.012,c+x+.012,sl,sp+h-.05,g,g+.04,'flr')}for(let y=sl+.36;y<sp+r-.2;y+=.36)box(F,c-V(y)+.05,c+V(y)-.05,y,y+.024,g,g+.04,'ftb');at(F,c)}}
    // fascia and shop below
    const f1=sl-(sh.ap||0),f0=f1-(sh.h||.95),fd=g+.3;if(sh.ap){sm();box(F,p.a,p.z,f1,sl,g-.02,g+.34,'ftb');if(!low)box(F,p.a+.3,p.z-.3,f1+.2,sl-.2,g+.34,g+.38,'flrtb')}pl(sh.f||[44,34,30]);bake(true,()=>box(F,p.a,p.z,f0,f1,g,fd,'ftb'));if(sh.t)for(const[t,x,k,fo]of sh.t)say(F,t,c+x,(f0+f1)/2,k,fd+.012,sh.c||[226,190,120],fo||'sans',.9);
    const fl=sh.y??y0;if(sh.k==='open'){const D=-7;pl([128,122,108]);bake(true,()=>{for(const[x,e]of[[p.a,1],[p.z,-1]])B.q(F,[x,y0,g],[x,y0,D],[x,f0,D],[x,f0,g],[e,0,0],'s',[.5,.3,.35,.5]);B.panel(F,p.a,p.z,y0,f0,D,[.35,.35,.45,.45]);pl([196,190,172]);B.q(F,[p.a,f0,g],[p.z,f0,g],[p.z,f0,D],[p.a,f0,D],[0,-1,0],'t',[.5,.5,.35,.35]);pl([96,92,86]);B.q(F,[p.a,fl,.35],[p.z,fl,.35],[p.z,fl,D],[p.a,fl,D],[0,1,0],'t',[.6,.6,.4,.4])});B.emis=170;pl([250,244,226]);for(const x of[-1,1])box(F,c+x*.9-.07,c+x*.9+.07,f0-.06,f0-.02,-6,-1.4,'fb');B.emis=0;const gq=F.at(c,-2.5);ctx.glow.push([gq[0],gq[1],f0-.3,1.1]);pl([52,50,48]);box(F,p.a+.5,p.z-.5,fl,f0-1.0,-6.95,-6.9,'f');if(!low){pl([168,172,176]);for(let k=0;k<=5;k++){const x=p.a+.55+(p.z-p.a-1.1)*k/5;box(F,x-.11,x+.11,fl,fl+1.05,-5.6,-4.2,'flrt')}pl([128,46,42]);for(let k=0;k<5;k++){const x=p.a+.55+(p.z-p.a-1.1)*(k+.5)/5;box(F,x-.3,x+.3,fl+.25,fl+1.0,-4.95,-4.92,'f')}}pl([30,40,90]);box(F,c-1.2,c+1.2,f0-.75,f0-.4,-5.1,-5,'f');say(F,'Underground',c,f0-.575,.26,-4.985,[240,240,240],'hum',.8);return}
    const col=sh.w||[34,30,28];if(sh.k==='door'){pl(col);back(F,op(c,2*r,y0,f0),g,.7);sm();return}
    pane(F,{a:p.a,z:p.z,y0:fl+.45,y1:f0,r:0},g+.02,4,col,{fw:2,seed:q.seed});pl(col);box(F,p.a,p.z,y0,fl+.45,g,g+.08,'ft');const n=q.n||3;for(let i=0;i<=n;i++){const x=p.a+.05+(2*r-.1)*i/n;box(F,x-.05,x+.05,fl+.45,f0,g,g+.1,low?'f':'flr')}if(!low){pl([24,22,22]);box(F,c-.02,c+.02,fl,f0-.4,g+.1,g+.13,'flr');box(F,p.a+2*r/n,p.z-2*r/n,f0-.45,f0-.38,g,g+.11,'fb')}};
  // ---- carved and moulded parts over the plain wall
  const CON=[[0,42.25],[.08,42.3],[.13,42.42],[.1,42.55],[.2,42.68],[.36,42.82],[.42,42.98],[.4,43.12],[0,43.12]];
  const ped=(F,c,d,seg)=>{sm();const y=43.1,w=1.32,i=.62,rise=.52;for(const e of[-1,1])mld(F,c+e*.83-.13,c+e*.83+.13,CON.map(p=>[d+p[0],p[1]]),{m0:0,m1:0});
      const top=x=>seg?rise*Math.sqrt(Math.max(0,1-(x/w)**2*.93)):rise*(1-Math.abs(x)/w),n=low?4:seg?14:2,X=Array.from({length:n+1},(_,k)=>-w+2*w*k/n),O=X.map(x=>[c+x,y+.3+top(x)]),I=X.map(x=>x*i/w).reverse().map(x=>[c+x,y+.1+top(x/i*w)*.86]);
      if(low){slab(F,[[c-w,y],[c+w,y],...O.slice().reverse()],d,d+.45);sm([128,121,107]);slab(F,[[c-w*.72,y+.17],[c+w*.72,y+.17],...O.slice().reverse().map(p=>[c+(p[0]-c)*.72,y+.17+(p[1]-y-.3)*.72])],d,d+.456,{edge:false});sm();return}
      bake(true,()=>slab(F,[[c-w,y+.06],[c-i,y+.06],...I.slice().reverse(),[c+i,y+.06],[c+w,y+.06],...O.slice().reverse()],d,d+.42));slab(F,[[c-i-.02,y-.02],[c+i+.02,y-.02],...I],d,d+.2);
      // the overhanging edge that follows the rake, and the return under each end
      for(let k=0;k<n;k++){const a=O[k],b=O[k+1];slab(F,[[a[0]-(k?0:.08),a[1]-.1],[b[0]+(k<n-1?0:.08),b[1]-.1],[b[0]+(k<n-1?0:.08),b[1]+.04],[a[0]-(k?0:.08),a[1]+.04]],d+.3,d+.54)}
      for(const e of[-1,1]){const a=c+e*w,b=c+e*i;box(F,Math.min(a,b)-.05,Math.max(a,b)+.05,y,y+.09,d,d+.48,'flrtb');fine(F,c,()=>{box(F,c+e*.83-.09,c+e*.83+.09,42.02,42.27,d,d+.07,'flrb');box(F,c+e*.83-.05,c+e*.83+.05,41.9,42.03,d,d+.05,'flrb')})}};
  const surround=(F,c,w,y0,y1,d,e=.16,t=.06)=>{sm();if(low){for(const[a,z]of[[c-w/2-e,c-w/2],[c+w/2,c+w/2+e]])B.panel(F,a,z,y0,y1+e,d+.03);return}for(const[a,z,f]of[[c-w/2-e,c-w/2,'flr'],[c+w/2,c+w/2+e,'flr']])box(F,a,z,y0,y1,d,d+t,f);box(F,c-w/2-e,c+w/2+e,y1,y1+e,d,d+t,'flrtb')};
  const balcony=(F,a,z,d,n)=>{const x=.86;sm();bake(true,()=>mld(F,a,z,[[d,36.1],[d+x-.2,36.14],[d+x-.14,36.26],[d+x,36.34],[d+x,36.52],[d,36.58]],{m0:0,m1:0}));for(let i=0;i<n;i++){const c=a+.42+(z-a-.84)*i/(n-1);mld(F,c-.15,c+.15,[[d,35.35],[d+.1,35.4],[d+.22,35.6],[d+.3,35.85],[d+.62,36.0],[d+.66,36.14],[d,36.14]],{m0:0,m1:0})}
      const y=36.56,h=.98,e=d+x-.08;iron(F,a+.06,z-.06,y,h,e);for(const s of[a+.06,z-.06]){const p=F.at(s,d),q=F.at(s,e),G=fr([p[0],p[1]],[q[0],q[1]]);at(F,s);iron(G,0,G.L,y,h,0)}pl([24,26,28]);box(F,a+.03,z-.03,y+h-.05,y+h,e-.04,e+.03,'flrtb');if(!low)for(const s of[a+.06,z-.06])box(F,s-.02,s+.02,y+h-.05,y+h,d,e,'lrtb')
      if(!low){at(F,(a+z)/2,'hi');at(F,(a+z)/2);for(let s=a+.06;s<z;s+=(z-a-.12)/Math.round((z-a)/.2))box(F,s-.016,s+.016,y,y+h,e-.016,e+.016,'f');box(F,a+.06,z-.06,y+.06,y+.1,e-.02,e+.02,'f');box(F,a+.06,z-.06,y+.7,y+.73,e-.02,e+.02,'f');at(F,(a+z)/2)}};
  // ---- one stretch of the four plain storeys. cols: [s,'t'|'g'|0]; o.d = how far it stands forward
  const storeys=(F,a,z,cols,o={})=>{const d=o.d||0,w=o.w||1.02;at(F,(a+z)/2);const ops=[];for(const[s]of cols)for(const[y0,y1]of R4)ops.push(op(s,w,y0,y1));for(const[s]of cols)ops.push(op(s,w-.06,50.62,51.55));st(o.pav&&!low?JT:ST);bake(true,()=>wall(F,a,z,STR,52.15,ops,d));
      for(const p of ops)win(F,p,d+(o.pav&&!low?.05:0),{fh:1.25,dp:o.pav?.29:.24});if(o.pav)bands(F,a,z,36.3,49.2,d,ops.map(p=>({...p})));
      if(!low)for(const[s]of cols)for(const e of[-1,1])box(F,s+e*(w/2+.24)-.16,s+e*(w/2+.24)+.16,50.5,51.72,d,d+.07,'flrt');for(const[s,k]of cols)if(k){ped(F,s,d,k==='g');surround(F,s,w,41.1,42.95,d);surround(F,s,w,37.3,39.5,d,.2);sm();if(!low){box(F,s-.78,s+.78,39.72,40.9,d,d+.06,'flrtb');box(F,s-.52,s+.52,39.95,40.68,d+.06,d+.1,'flrtb');slab(F,[[s-.3,46.2],[s+.3,46.2],[s+.42,46.55],[s-.42,46.55]],d,d+.1);box(F,s-.66,s+.66,46.48,46.62,d,d+.16,'flrtb')}if(k!=='n')balcony(F,s-1.18,s+1.18,d,2)}
      // the blank panels between the windows under the cornice
      if(!low){sm();const S=cols.map(q=>q[0]);S.forEach((s,i)=>{const t=S[i+1];if(t&&t-s-w>.45)box(F,s+w/2+.12,t-w/2-.12,48.02,49.2,d+.0,d+(o.pav?.1:.06),'flrtb')})}};
  const CO=[[0,49.3],[.1,49.34],[.14,49.46],[.26,49.56],[.28,49.66],[1.16,49.66],[1.16,49.42],[1.28,49.42],[1.3,49.74],[1.4,49.86],[1.5,50.06],[1.5,50.14],[.1,50.24],[0,50.24]];
  const courses=(F,a,z,d,m0,m1,o={})=>{at(F,(a+z)/2);const M={m0,m1},q=p=>p.map(([x,y])=>[d+x,y]);sm();bake(true,()=>{mld(F,a,z,q([[0,35.7],[.07,35.74],[.07,35.98],[.17,36.06],[.2,36.22],[0,36.3]]),M);
      mld(F,a,z,q([[0,46.72],[.06,46.76],[.1,46.94],[0,46.98]]),M);mld(F,a,z,q([[0,47.18],[.1,47.26],[.14,47.42],[0,47.46]]),M);
      sm(SW);mld(F,a,z,q(CO),{...M,m0:o.end?1:m0,tol:.03});if(o.end){const p=F.at(a,0),q=F.at(a,1),G=fr([p[0],p[1]],[q[0],q[1]]);mld(G,0,.001,CO,{m0:1e-6,m1:1,tol:.03})}
      sm();mld(F,a,z,q([[0,51.98],[.06,52.02],[.1,52.14],[.3,52.24],[.32,52.44],[0,52.5]]),M)});
      if(!low){const n=Math.round((z-a)/.96),p=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*p;box(F,c-.2,c+.2,49.44,49.66,d+.2,d+1.1,'flrb',.9)}at(F,(a+z)/2,'hi');teeth(F,a,z,49.34,49.45,d+.1,d+.2,.19,.55);at(F,(a+z)/2)}
      const u=a+(o.b0||0)+.08,v=z-(o.b1||0)-.08,e=d+1.08;at(F,(a+z)/2);pl([34,36,36]);for(const y of[50.34,50.98,51.16])box(F,u,v,y,y+.032,e-.02,e+.02,'flrtb');const k=Math.max(1,Math.round((v-u)/1.36));for(let i=0;i<=k;i++){const s=u+(v-u)*i/k;box(F,s-.028,s+.028,50.2,51.3,e-.028,e+.028,'flrt');if(!low&&i<k){const w=(v-u)/k;for(const q of[.2,.8])box(F,s+w*q-.09,s+w*q+.09,50.55,50.8,e-.012,e+.012,'f');for(const q of[.12,.28,.5,.72,.88])box(F,s+w*q-.011,s+w*q+.011,50.36,50.99,e-.011,e+.011,'f')}}
      if(o.ret)for(const s of[u,v]){const p=F.at(s,d-.32+1.08),q=F.at(s,e),G=fr([p[0],p[1]],[q[0],q[1]]);for(const y of[50.34,50.98,51.16])box(G,0,G.L,y,y+.032,-.02,.02,'ft')}};
  const gf=(F,a,z,A,y0,d,o={})=>{at(F,(a+z)/2);const ops=[...A.map(q=>op(q.c,2*q.r,y0-.5,q.sp+q.r,q.r,{n:low?10:22})),...(o.ops||[])];st(low?ST:JT);bake(true,()=>wall(F,a,z,y0-.5,STR+.05,ops,d));for(const q of A)arch(F,q,y0-.5,d);fan(F,o.fa??a,o.fz??z,A,y0-.1,d)};
  // ---- mansard: two slopes up, one down behind, with its dormers
  const MS=[[-.35,52.45],[-1.95,58.35],[-4.1,60.3],[-6.8,57.75]];
  const mansard=(F,a,z,m0,m1)=>{at(F,(a+z)/2);set(MAT.SLATE,SL);bake(true,()=>{for(let i=0;i<3;i++){const[d0,h0]=MS[i],[d1,h1]=MS[i+1],l=Math.hypot(d1-d0,h1-h0);B.q(F,[a-m0*d0,h0,d0],[z+m1*d0,h0,d0],[z+m1*d1,h1,d1],[a-m0*d1,h1,d1],[0,(d0-d1)/l,(h1-h0)/l],'f')}});set(MAT.LEAD,LD);for(const[x,y]of[MS[1],MS[2]])box(F,a-m0*x,z+m1*x,y-.06,y+.07,x-.1,x+.09,'ftb')};
  const gable=(F,s,sg)=>{st();const p=MS.map(([d,h])=>[d,h]),G=F.at(s,0),H=F.at(s,-8),E=sg>0?fr([G[0],G[1]],[H[0],H[1]]):fr([H[0],H[1]],[G[0],G[1]]),x=d=>sg>0?-d:8+d;bake(true,()=>slab(E,[[x(-.35),52.3],...p.map(([d,h])=>[x(d),h]),[x(-6.8),52.3]],-.4,.02))};
  const slopeD=h=>-.35-(h-52.45)/(58.35-52.45)*1.6;
  const dormer=(F,s,w,y0,y1,o={})=>{const d=o.d??-.3,y2=y1+.14,bk=slopeD(y2+.35)-.3;at(F,s);set(MAT.LEAD,LD);const p=op(s,w-.2,y0+.12,y1-.05);bake(true,()=>{wall(F,s-w/2,s+w/2,y0,y2,[p],d);for(const e of[-1,1])B.q(F,[s+e*w/2,y0,slopeD(y0)],[s+e*w/2,y0,d],[s+e*w/2,y2,d],[s+e*w/2,y2,slopeD(y2)],[e,0,0],'s')});
      pane(F,p,d-.06,1,o.pc||[150,150,142],{fw:.9,fh:1.1});if(!low){pl(LD);box(F,s-.03,s+.03,p.y0,p.y1,d-.06,d-.01,'flr');jamb(F,p,d-.07,d)}
      set(MAT.LEAD,LD);const e=o.ov??.55,hd=o.hd;if(hd){const n=low?2:hd===2?2:6,f=x=>hd===2?1-Math.abs(x):Math.sqrt(1-x*x*.96),r=o.rise||.34,Q=Array.from({length:n+1},(_,i)=>{const x=-1+2*i/n;return[s+x*(w/2+.1),y2+.14+r*f(x)]});slab(F,[[s-w/2-.1,y2],[s+w/2+.1,y2],...Q.reverse()],bk,d+e)}else bake(true,()=>box(F,s-w/2-.17,s+w/2+.17,y2,y2+.15,bk,d+e,'flrtb'))};
  const trio=(F,S,mid)=>{S.forEach((s,i)=>{dormer(F,s,1.15,52.55,54.5,{d:-.32,hd:i===1&&mid===1?1:0});dormer(F,s,1.15,55.1,57.15,{d:-.72})});if(mid===2){const c=S[1];set(MAT.LEAD,LD);for(const e of[-1,1])box(F,c+e*1.03-.5,c+e*1.03+.5,52.7,54.55,-.6,-.34,'f');slab(F,[[c-2.75,54.62],[c+2.75,54.62],[c+2.75,54.78],[c,55.5],[c-2.75,54.78]],-1.3,.15)}};
  const chimney=(F,s,o={})=>{at(F,s);const w=o.w||.52,d1=o.d??-2.4,d0=d1-(o.l||3),h=o.h||62.3;st();bake(true,()=>{box(F,s-w,s+w,o.y0||56.5,h-.25,d0,d1,'flr');const G=F.at(s+w,d0),H=F.at(s-w,d0),E=fr([G[0],G[1]],[H[0],H[1]]);B.panel(E,0,E.L,57,h-.25,0)});sm();box(F,s-w-.1,s+w+.1,h-.62,h-.5,d0-.08,d1+.1,'flrtb');box(F,s-w-.14,s+w+.14,h-.25,h,d0-.12,d1+.14,'flrtb');
      const q=F.at(s-w-.14,d0-.12),r=F.at(s+w+.14,d0-.12),E=fr([r[0],r[1]],[q[0],q[1]]);B.panel(E,0,E.L,h-.25,h,0);if(!low){set(MAT.PLAIN,[176,110,70]);for(let i=0;i<3;i++){const p=F.at(s,d1-.5-i*(d1-d0-1)/2);B.lathe(p[0],p[1],[[.15,h],[.12,h+.42],[.15,h+.46],[.1,h+.46]],6)}}};
  // the curved stone attic in front of the roof over each outer pavilion, and its wide dormer
  const crest=(F,c,d)=>{at(F,c);st(SW);const L=[[-3.85,52.45],[-3.85,52.85],[-3.45,52.9]];const n=low?3:7;for(let i=0;i<=n;i++){const t=PI/2*i/n;L.push([-3.45+.95*(1-Math.cos(t)),52.95+1.5*Math.sin(t)])}L.push([-2.45,54.6]);const Q=[...L.map(p=>[c+p[0],p[1]]),...L.slice().reverse().map(p=>[c-p[0],p[1]])];bake(true,()=>slab(F,Q.reverse().reverse(),-1.1,d+.02));if(!low)box(F,c-3.95,c+3.95,52.5,52.66,-.6,d+.1,'flrtb');
      for(const e of[-1,1])dormer(F,c+e*.8,1.5,55.0,56.95,{d:-.85,ov:.5});set(MAT.LEAD,LD);box(F,c-1.95,c+1.95,57.05,57.25,-2.2,-.3,'flrtb');box(F,c-2.65,c+2.65,54.58,54.86,-1.9,d+.16,'flrtb')};

  // ================= Marylebone Road
  const mir=s=>LS-s,half=[['P',19.1,26.6],['B',26.6,50.2],['Q',50.2,58.1]];
  const CA=[[3.77],[5.88,'t'],[8.17],[10.27],[12.37],[14.53,'t'],[16.83]],CP=[[21],[22.8],[24.61]],CB=[[28.42],[30.48,'t'],[32.54],[34.48],[36.47],[38.52,'g'],[40.51],[42.47],[44.42],[46.51,'t'],[48.5]],CQ=[[52.38],[54.18],[55.98]],CC=[59.91,61.77,63.61];
  const mc=a=>a.map(([s,k])=>[mir(s),k]).reverse();
  const WHT=[222,220,210],BRN=[33,16,15];
  const shops={w:{22.83:{ap:1.0,h:1.0,f:[22,22,24],t:[['Accessorize',0,.8,'serif']],c:[240,240,238]},14.53:{f:WHT},30.48:{k:'open',f:WHT,h:1.0},38.5:{f:BRN,t:[['THAI SPA',1.85,.52,'serif']],c:[226,178,96]},46.51:{f:[46,34,26],t:[['THE METROPOLITAN BAR',0,.5,'sans']],c:[224,176,96]},54.18:{k:'louvre2',f:[36,38,38]}},e:{46.51:{f:BRN,t:[['PETIT PRET',0,.42,'serif']],c:[226,196,130]},38.5:{f:WHT},54.18:{f:BRN},22.83:{ap:1.0},5.88:{t:[['vodafone',0,.5,'hum']],f:[186,24,28],c:[245,245,245]}}};
  const fl=s=>{const p=F0.at(s,.8);return GH(p[0],p[1])+.02},F0=FS;
  const AA=[{c:5.88,r:2.75,sp:31.7},{c:14.53,r:2.75,sp:31.7}],AP=[{c:22.83,r:2.2,sp:32.39,key:0,sl:-.2}],AB=[{c:30.48,r:2.75,sp:31.7},{c:38.5,r:3.43,sp:31.07,sl:.4,n:4},{c:46.51,r:2.75,sp:31.7}],AQ=[{c:54.18,r:2.1,sp:32.5,key:1}];
  const withShop=(A,e)=>A.map((q,i)=>{const s0=q.c,c=e?mir(s0):s0,sh={...(e?shops.e:shops.w)[s0]};if(sh.k==='louvre2'){sh.k='louvre'}return{...q,c,sh:{...sh,y:fl(c)},seed:(i*61+(e?97:31))&255}}).sort((a,b)=>a.c-b.c);
  for(const e of[0,1]){const X=(a,z)=>e?[mir(z),mir(a)]:[a,z],cc=a=>e?mc(a):a;
    {const[a,z]=X(2.7,19.1);storeys(FS,a,z,cc(CA));gf(FS,a,z,withShop(AA,e),26.9,0);tails(FS,e?a:z,36.3,46.7,0,e?1:-1,R4.map(([y0,y1])=>op(e?mir(16.83):16.83,1.3,y0-.2,y1)))}
    {const[a,z]=X(19.1,26.6),d=.32;storeys(FS,a,z,cc(CP),{d,pav:1});gf(FS,a,z,withShop(AP,e),27,d);balcony(FS,a+.15,z-.15,d+.03,4)}
    {const[a,z]=X(26.6,50.2);storeys(FS,a,z,cc(CB));gf(FS,a,z,withShop(AB,e),27.2,0);const R=s=>R4.map(([y0,y1])=>op(s,1.3,y0-.2,y1));tails(FS,a,36.3,46.7,0,1,R(cc(CB)[0][0]));tails(FS,z,36.3,46.7,0,-1,R(cc(CB)[10][0]))}
    {const[a,z]=X(50.2,58.1),d=.32;storeys(FS,a,z,cc(CQ),{d,pav:1});gf(FS,a,z,withShop(AQ,e),27.6,d)}
    // returns of the stretches that stand forward
    for(const[q,sg]of[[19.1,-1],[26.6,1],[50.2,-1],[58.1,1]]){const s=e?mir(q):q,g=e?-sg:sg;at(FS,s);st();bake(true,()=>B.q(FS,[s,27,0],[s,27,.33],[s,52.2,.33],[s,52.2,0],[g,0,0],'s'))}
    {const[a,z]=X(0,2.7);at(FS,(a+z)/2);st(low?ST:JT);bake(true,()=>wall(FS,a,z,26.5,52.15,[],.02));bands(FS,a,z,26.9,35.7,.02,[],{t:.07});bands(FS,a,z,36.3,49.2,.02);tails(FS,e?a:z,36.3,46.7,0,e?-1:1,R4.map(([y0,y1])=>op(e?mir(3.77):3.77,1.3,y0-.2,y1)))}
  }
  // the middle: six columns, its arch, paired slits and two round medallions
  {const a=58.1,z=mir(58.1),CX=[...CC,...CC.map(mir).reverse()].map(s=>[s]);storeys(FS,a,z,CX);const sl=[58.72,59.98].flatMap(s=>[s,mir(s)]).map(s=>op(s,.62,33.15,34.85)),q={c:C,r:2.62,sp:32.03,key:2,sh:{f:[66,26,24],t:[['LEMONADE BY LEMONICA',0,.5,'sans']],c:[232,196,120],y:fl(C)},seed:77},dr=op(mir(59.35),1.5,27.5,30.55);
    gf(FS,a,z,[q],27.7,0,{fa:C-4.25,fz:C+4.25,ops:[...sl,dr]});for(const p of sl)win(FS,p,.06,{fw:.7});for(const[u,v]of[[a,C-4.25],[C+4.25,z]])bands(FS,u,v,27.6,35.7,0,[...sl,dr],{t:.07});
    st();bake(true,()=>jamb(FS,dr,-.5,.07));pl([40,34,30]);back(FS,dr,-.48,.7);sm();const dc=(dr.a+dr.z)/2;box(FS,dr.a-.28,dr.a,27.6,30.55,0,.14,'flr');box(FS,dr.z,dr.z+.28,27.6,30.55,0,.14,'flr');box(FS,dr.a-.28,dr.z+.28,30.55,30.9,0,.14,'flrtb');mld(FS,dc-1.25,dc+1.25,[[0,30.95],[.2,31.0],[.28,31.12],[.5,31.2],[.52,31.36],[0,31.44]],{m0:0,m1:0});
    for(const s of[C-3.42,C+3.42]){if(low)continue;sm();disc(FS,s,34.75,.5,.1,20);ring(FS,s,34.75,.48,.66,0,.17,20);fine(FS,s,()=>{pl([214,208,194]);say(FS,s<C?'MR':'BS',s,34.72,.62,.115,[150,144,130],'serif',.9)})}}
  {const B0=[[0,19.1,0],[19.1,26.6,.32],[26.6,50.2,0],[50.2,58.1,.32],[58.1,mir(58.1),0],[mir(58.1),mir(50.2),.32],[mir(50.2),mir(26.6),0],[mir(26.6),mir(19.1),.32],[mir(19.1),LS,0]];for(const[a,z,d]of B0)courses(FS,a,z,d,a<1?MW:0,z>LS-1?ME:0,{b0:a<1?-1:0,b1:z>LS-1?-1:0})}
  // roof
  for(const[a,z,m0,m1]of[[0,57,MW,0],[mir(57),LS,0,ME]])mansard(FS,a,z,m0,m1);
  const dS=(e,S,m)=>trio(FS,e?S.map(mir).reverse():S,m);
  for(const e of[0,1]){dS(e,[4.9,6.8,8.7],1);dS(e,[13.5,15.4,17.4],1);dS(e,[28.5,30.5,32.5],1);dS(e,[36.5,38.5,40.5],2);dS(e,[44.5,46.5,48.5],1);crest(FS,e?mir(22.85):22.85,.32);for(const s of e?[78.3,95.5,108.7,119.2]:[7.2,19.8,33.5,43.3,50.4])chimney(FS,s)}
  // the extra stone storey over each inner pavilion, and the tower between
  for(const e of[0,1]){const a=e?mir(56.6):50.4,z=e?mir(50.4):56.6,S=CQ.map(q=>e?mir(q[0]):q[0]).sort((p,q)=>p-q),d=.05,ops=S.map(s=>op(s,1,53.35,54.95));at(FS,(a+z)/2);st();bake(true,()=>{wall(FS,a,z,52.4,56.3,ops,d);for(const[s,g]of[[a,-1],[z,1]])B.q(FS,[s,52.4,-3],[s,52.4,d],[s,56.3,d],[s,56.3,-3],[g,0,0],'s');set(MAT.LEAD,LD);B.q(FS,[a,56.25,-3],[z,56.25,-3],[z,56.25,d],[a,56.25,d],[0,1,0],'t')});for(const p of ops)win(FS,p,d);sm();bake(true,()=>mld(FS,a-.02,z+.02,[[d,55.3],[d+.08,55.36],[d+.12,55.5],[d+.34,55.6],[d+.36,55.82],[d,55.88]],{m0:0,m1:0}));
    const c=(a+z)/2;for(const x of[-1.35,0,1.35])dormer(FS,c+x,1.34,56.3,57.55,{d:-1.15,ov:.35});set(MAT.LEAD,LD);box(FS,c-2.2,c+2.2,57.72,57.92,-2.6,-.55,'flrtb')}
  {const a=56.55,z=mir(56.55),dp=-9,S=[...CC,...CC.map(mir)],ops=S.flatMap(s=>[op(s,1,53.35,54.95),op(s,1,56.35,57.85)]);at(FS,C);st(low?ST:ST);const G=[FS.at(z,.08),FS.at(z,dp),FS.at(a,dp),FS.at(a,.08)].map(p=>[p[0],p[1]]),sd=[fr(G[0],G[1]),fr(G[1],G[2]),fr(G[2],G[3])];
    bake(true,()=>{wall(FS,a,z,52.4,60.4,ops,.08);for(const f of sd)B.panel(f,0,f.L,55,60.4,0)});for(const p of ops)win(FS,p,.08,{dp:.26});for(const[u,v,g]of[[a,a+1.5,1],[z-1.5,z,-1]]){bands(FS,u,v,52.6,59.5,.08);tails(FS,g>0?v:u,52.6,58.3,.08,g)}bands(sd[0],0,1.3,55.9,59.5,0);bands(sd[2],sd[2].L-1.3,sd[2].L,55.9,59.5,0);
    const pts=[G[2],G[3],G[0],G[1]];sm();bake(true,()=>{for(const pr of[[[0,58.35],[.08,58.4],[.1,58.56],[0,58.62]],[[0,59.5],[.12,59.56],[.16,59.72],[.38,59.84],[.42,60.1],[0,60.24]]])K.run(pts,pr,{closed:true,sel:'hero'})});
    // blocking course over the cornice, swelling to the middle
    const u=a+1.0,v=z-1.0,n=low?4:12,top=Array.from({length:n+1},(_,i)=>{const t=i/n;return[v-(v-u)*t,61.35+.75*Math.sin(PI*t)]});st();bake(true,()=>{slab(FS,[[u-.55,60.2],[v+.55,60.2],[v+.3,61.0],...top,[u-.3,61.0]],-1.1,-.3);set(MAT.LEAD,[96,98,98]);B.q(FS,[a,60.3,dp],[z,60.3,dp],[z,60.3,.0],[a,60.3,.0],[0,1,0],'t')});sm();for(let i=0;i<n;i++){const p=top[i+1],q=top[i];slab(FS,[[p[0],p[1]],[q[0],q[1]],[q[0],q[1]+.14],[p[0],p[1]+.14]],-1.2,-.18)}
    st();bake(true,()=>{box(FS,C-5,C+5,60.3,61.7,-7.5,-3.2,'flrt')});for(const s of[57.5,mir(57.5)])chimney(FS,s,{y0:60.2,h:62.7,w:.62,d:-1.3,l:2.6});
    const p=FS.at(64.8,-3.6);at(FS,64.8);pl([226,226,222]);B.lathe(p[0],p[1],[[.07,61],[.05,71.2],[.09,71.25],[0,71.4]],6);flag(FS,64.8,-3.6,69.3,71,2.9)}
  function flag(F,s,d,y0,y1,w){const p=F.at(s,d),q=F.at(s+w,d-.9),G=fr([p[0],p[1]],[q[0],q[1]]),H=fr([q[0],q[1]],[p[0],p[1]]),h=y1-y0,m=(y0+y1)/2;for(const E of[G,H]){const L=E.L;pl([28,40,104]);B.panel(E,0,L,y0,y1,.005);pl([236,234,230]);for(const[a,b]of[[[0,y0],[L,y1]],[[0,y1],[L,y0]]])B.q(E,[a[0],a[1]-.14,.008],[b[0],b[1]-.14,.008],[b[0],b[1]+.14,.008],[a[0],a[1]+.14,.008],[0,0,1]);B.panel(E,0,L,m-.27,m+.27,.011);B.panel(E,L/2-.27,L/2+.27,y0,y1,.011);pl([192,30,44]);B.panel(E,0,L,m-.16,m+.16,.014);B.panel(E,L/2-.16,L/2+.16,y0,y1,.014)}}

  // ================= Baker Street
  {const F=FW,L=F.L,m=s=>91.88-s,ped1=[23.48,31,38.51,45.94,m(38.51),m(31),m(23.48)],kind=s=>{const i=ped1.findIndex(v=>Math.abs(v-s)<.05);return i<0?0:i%2?'g':'t'};let M=[21.45,23.48,25.31,27.09,28.9,31,32.84,34.63,36.47,38.51,40.36,42.19,43.99];M=[...M,45.94,...M.slice().reverse().map(m)];
    const NP=12.2,NQ=19.9,SP=71.98,SQ=79.68,fy=s=>{const p=F.at(s,.9);return GH(p[0],p[1])+.02};
    storeys(F,0,2.73,[[1.08]]);storeys(F,4.3,NP,[[5.55],[7.74,'t'],[9.83]]);storeys(F,NP,NQ,[[14.08],[15.84],[17.62]],{d:.32,pav:1});storeys(F,NQ,45.94,M.filter(s=>s<45.93).map(s=>[s,kind(s)]));storeys(F,45.94-.0,SP,M.filter(s=>s>46).map(s=>[s,kind(s)]));storeys(F,SP,SQ,[[74.27],[76.05],[77.8]],{d:.32,pav:1});storeys(F,SQ,87.05,[[82.05],[84.14,'t'],[86.33]]);
    // the middle column sits on the line between two stretches
    {const s=45.94;at(F,s);for(const[y0,y1]of[...R4,[50.62,51.55]]){pl(FR);pane(F,op(s,1.02,y0,y1),.02,1,FR,{fw:1.1,fh:1.25});surround(F,s,1.02,y0,y1,0);sm();box(F,s-.68,s+.68,y0-.17,y0,0,.15,'flrtb')}ped(F,s,0,true);balcony(F,s-1.18,s+1.18,0,2)}
    for(const[a,z]of[[2.73,4.3],[87.05,L]]){at(F,(a+z)/2);st(low?ST:JT);bake(true,()=>wall(F,a,z,26.5,52.15,[],.02));bands(F,a,z,27,35.7,.02,[],{t:.07});bands(F,a,z,36.3,49.2,.02)}
    for(const q of[[2.73,-1],[4.3,1],[87.05,-1]])tails(F,q[0],36.3,46.7,0,q[1],R4.flatMap(([y0,y1])=>[op(1.08,1.3,y0-.2,y1),op(5.55,1.3,y0-.2,y1),op(86.33,1.3,y0-.2,y1)]));
    for(const[s,g,k]of[[NP,-1,9.83],[NQ,1,21.45],[SP,-1,m(21.45)],[SQ,1,82.05]]){tails(F,s,36.3,46.7,0,g,R4.map(([y0,y1])=>op(k,1.3,y0-.2,y1)));at(F,s);st();bake(true,()=>B.q(F,[s,27,0],[s,27,.33],[s,52.2,.33],[s,52.2,0],[g,0,0],'s'))}
    for(const[a,z]of[[NP,NQ],[SP,SQ]])balcony(F,a+.15,z-.15,.35,4);
    gf(F,0,2.73,[],27.2,0,{ops:[]});bands(F,0,2.73,27.4,35.7,0,[],{t:.07});gf(F,4.3,NP,[{c:7.74,r:2.75,sp:31.7,sh:{f:WHT,y:fy(7.7)},seed:19}],27.2,0);gf(F,SQ,87.05,[{c:84.14,r:2.75,sp:31.7,sh:{f:WHT,y:fy(84)},seed:23}],27,0);
    // the two entrances to the flats: a stone doorway under an arch
    for(const c of[15.84,76.05]){const a=c<40?NP:SP,z=c<40?NQ:SQ;gf(F,a,z,[{c,r:2.1,sp:32.5,key:1,sl:-.55,sh:{k:'door',f:SM,h:.95,y:fy(c),w:[46,38,30]},seed:41}],27.2,.32);at(F,c);const y=fy(c),g=-.2;sm();for(const e of[-1,1])box(F,c+e*1.3-.34,c+e*1.3+.34,y-.3,31.0,g-.1,.28,'flrt');pl([92,70,44]);box(F,c-.94,c+.94,30.45,31,g-.1,.05,'fb');pane(F,{a:c-.9,z:c+.9,y0:y+.05,y1:30.45,r:0},g,1,[92,70,44],{fw:.9,fh:1.2});pl([92,70,44]);for(const x of[-.92,-.03,.86])box(F,c+x,c+x+.06,y,30.45,g,g+.08,'flr');
      if(c>40){say(F,'CHILTERN COURT',c,31.47,.5,.11,[120,92,54],'serif',.82);fanCanopy(F,c,31.9,.35)}}
    // shops between: four narrow lights over a long stone name board and a flat arch, seven bays
    {const pr=[NQ+.55,27.25,34.75,42.2,49.7,57.15,64.65,SP-.55],ops=[],bays=[],TP=31.15;for(let i=0;i<7;i++){const a=pr[i]+.6,z=pr[i+1]-.6,c=(a+z)/2;bays.push([a,z,c]);ops.push(op(c,z-a,26.5,TP));for(const x of[-2.5,-.84,.84,2.5])ops.push(op(c+x,.84,32.75,34.45))}
      at(F,35);st(low?ST:JT);bake(true,()=>{wall(F,NQ,46,26.5,STR+.05,ops,0);at(F,60);wall(F,46,SP,26.5,STR+.05,ops,0)});
      bays.forEach(([a,z,c],i)=>{at(F,c);const y=fy(c),p=op(c,z-a,26.5,TP),red=i===4,co=i>4,FC=co?[19,27,24]:[36,33,31];for(const q of ops.filter(q=>q.y0>32&&q.a>a-.3&&q.z<z+.3)){win(F,q,.07,{fw:.84,fh:1.1});if(!low){const m=(q.a+q.z)/2;st();slab(F,[[m-.12,34.45],[m+.12,34.45],[m+.18,35.05],[m-.18,35.05]],.05,.12)}}st();bake(true,()=>jamb(F,p,-.5,.07,{sill:0}));
        bands(F,Math.max(NQ,a-1.2),a,27.9,35.7,0,ops,{t:.07});if(i===6)bands(F,z,SP,27.9,35.7,0,ops,{t:.07});bands(F,a,z,32.56,35.3,0,ops,{t:.07});sm();box(F,a+.15,z-.15,31.66,32.36,0,.14,'flrtb');if(!low){st();const n=13;for(let k=0;k<n;k++){const u=a+(z-a)*k/n,v=a+(z-a)*(k+1)/n,t=(k+.5)/n-.5;slab(F,[[u+.015,TP],[v-.015,TP],[v-.015+t*.1,31.62],[u+.015+t*.1,31.62]],0,.07)}box(F,a,z,32.4,32.56,0,.12,'flrtb');box(F,a,z,35.3,35.66,0,.07,'flrtb')}
        set(MAT.GRANITE,[104,106,110]);box(F,a-1.2+.04,a,26.5,28.35,0,.16,'flrt');if(i===6)box(F,z,SP,26.5,28.35,0,.16,'flrt');
        pl(FC);box(F,a,z,TP-.2,TP,-.5,-.25,'fb');pane(F,{a,z,y0:y+.5,y1:TP-.2,r:0},-.45,4,FC,{fw:(z-a)/5,seed:i*53+9});pl(FC);box(F,a,z,26.5,y+.5,-.5,-.36,'ft');box(F,a,z,30.42,30.52,-.45,-.34,'ftb');for(let k=0;k<=5;k++){const x=a+.05+(z-a-.1)*k/5;box(F,x-.05,x+.05,y+.5,TP-.2,-.45,-.34,low?'f':'flr')}
        if(co){for(const[w,dy]of[['co',.14],['op',-.13]]){say(F,w,c,32.01+dy,.36,.155,[104,84,50],'hum',.9);if(i===5)say(F,w,a+.68,29.9+dy*1.5,.52,-.43,[206,222,212],'hum',.9)}}
        // the burger shop's awning
        if(red){const u0=a-.45,z0=z+.45;pl([186,30,36]);for(let k=0,n=low?1:5;k<n;k++){const u=u0+(z0-u0)*k/n,v=u0+(z0-u0)*(k+1)/n-.03;B.q(F,[u,30.1,1.2],[v,30.1,1.2],[v,31.42,.06],[u,31.42,.06],[0,.66,.75]);B.q(F,[v,30.08,1.2],[u,30.08,1.2],[u,31.38,.06],[v,31.38,.06],[0,-.66,-.75])}B.panel(F,u0,z0,29.84,30.1,1.2);for(const e of[.2,.8])say(F,'FIVE GUYS',u0+(z0-u0)*e,29.97,.22,1.21,[245,245,240],'sans',.9)}})}
    sm();at(F,1.4);bake(true,()=>{mld(F,0,2.73,[[0,35.75],[.12,35.9],[.14,36.2],[0,36.26]],{m0:0});mld(F,0,2.73,[[0,52.0],[.1,52.14],[.28,52.24],[.3,52.44],[0,52.5]],{m0:0})});const bw=[[2.73,NP,0],[NP,NQ,.32],[NQ,46,0],[46,SP,0],[SP,SQ,.32],[SQ,L,0]];for(const[a,z,d]of bw)courses(F,a,z,d,0,z>L-1?MW:0,{ret:d>.1,end:a===2.73,b0:a===2.73?-1:0,b1:z>L-1?-1:0});
    mansard(F,0,L,0,MW);gable(F,0,-1);for(const S of[[5.5,7.6,9.7],[21,22.9,24.8],[36.5,38.5,40.5],[51.4,53.4,55.4],[67.1,69,71-.2],[80.4+1.2,83.4,85.3]])trio(F,S,1);dormer(F,1.6,1.15,52.55,54.5,{d:-.32});dormer(F,1.6,1.15,55.1,57.15,{d:-.72});for(const S of[[29,31,33],[44,46,48],[59,61,63]])trio(F,S,2);crest(F,15.84,.32);crest(F,76.05,.32);for(const s of[3.9,12,19.3,26.8,34.8,42.3,49.9,57.3,65,71.8,80.1])chimney(F,s)}
  // small domed blocks on the corners of the attic
  {const c=FW.at(3.5,-.95),h=.85,Q=[[-h,h],[h,h],[h,-h],[-h,-h]].map(([a,b])=>[c[0]+FW.tx*a+FW.nx*b,c[1]+FW.ty*a+FW.ny*b]);B.sel(c[0],c[1],'hero');dome(Q)}
  function dome(R){st();bake(true,()=>{for(let i=0;i<4;i++){const f=fr(R[i],R[(i+1)%4]);B.panel(f,0,f.L,52.4,53.3,0)}});sm();K.run(R,[[0,53.1],[.1,53.16],[.12,53.3],[0,53.34]],{closed:true});let pv=R,hh=53.34;for(const[i,y]of[[.16,53.7],[.45,53.95],[.8,54.06]]){const n=inset(R,i);K.slope(pv,n,hh,y);pv=n;hh=y}}
  for(const q of[W0,E0]){const c=inset([W0,E0,[E0[0]-N[0]*20,E0[1]-N[1]*20],[W0[0]-N[0]*20,W0[1]-N[1]*20]],1.0)[q===W0?0:1];B.sel(c[0],c[1],'hero');st();const h=.95,R=[[c[0]-T[0]*h+N[0]*h,c[1]-T[1]*h+N[1]*h],[c[0]+T[0]*h+N[0]*h,c[1]+T[1]*h+N[1]*h],[c[0]+T[0]*h-N[0]*h,c[1]+T[1]*h-N[1]*h],[c[0]-T[0]*h-N[0]*h,c[1]-T[1]*h-N[1]*h]];dome(R)}

  // the glass and iron fan over the residents' door
  function fanCanopy(F,c,y,d){const n=low?9:19,w=2.95,o=2.6,V=(t,r,h=0)=>[c-w*r*Math.cos(t),y+.1+.85*r+h,d+.05+o*r*Math.sin(t)];at(F,c);
    // long leaves of glass spreading from the wall, tilted up, their rounded ends standing past an iron rim
    for(let i=0;i<n;i++){const t=PI*(i+.5)/n,e=PI/n*.43,P=[V(t-e*.9,.16),V(t-e,.9),V(t-e*.6,.98),V(t,1),V(t+e*.6,.98),V(t+e,.9),V(t+e*.9,.16)];pl(i%2?[190,202,196]:[178,192,186]);const up=(a,b,g,q)=>{B.q(F,a,b,g,q,[0,.95,-.3],'t');B.q(F,b,a,q,g,[0,-.95,.3],'t')};up(P[0],P[6],P[5],P[1]);up(P[1],P[5],P[4],P[2]);up(P[2],P[4],P[3],P[3]);
      pl([30,31,33]);if(!low)for(const s of[-1,1]){const a=V(t+s*e,.1,-.03),b=V(t+s*e,.9,-.03),g=V(t+s*e,.9,.03),q=V(t+s*e,.1,.03);B.q(F,a,b,g,q,[s*Math.sin(t),0,0],'s');B.q(F,b,a,q,g,[-s*Math.sin(t),0,0],'s')}}
    pl([30,31,33]);const m=low?9:20;for(let i=0;i<m;i++){const a=PI*i/m,b=PI*(i+1)/m,k=(a+b)/2,nx=[-Math.cos(k),0,Math.sin(k)];for(const[r,h0,h1]of[[.78,-.2,.03],[.14,-.1,.06]]){B.q(F,V(a,r,h0),V(b,r,h0),V(b,r,h1),V(a,r,h1),nx,'s');B.q(F,V(b,r,h0),V(a,r,h0),V(a,r,h1),V(b,r,h1),nx.map(v=>-v),'s')}}
    if(!low){B.emis=150;pl([250,236,196]);for(let i=1;i<m;i++){const a=V(PI*i/m,.765,-.2);box(F,a[0]-.03,a[0]+.03,a[1]-.05,a[1]+.01,a[2]-.03,a[2]+.03,'flrb')}B.emis=0;pl([30,31,33]);
      // scrolled brackets at the two ends
      for(const e of[-1,1])for(const g of[0,1]){const s=c+e*2.2,a=F.at(s,g?1.6:-.2),b=F.at(s,g?-.2:1.6),G=fr([a[0],a[1]],[b[0],b[1]]),X=x=>g?1.6-x:x+.2;ring(G,X(d+.3),y-.12,.2,.25,-.02,.025,14);ring(G,X(d+.3),y-.12,.07,.11,-.02,.025,8);ring(G,X(d+.78),y+.12,.15,.19,-.02,.025,12);ring(G,X(d+.12),y-.55,.12,.16,-.02,.025,10);slab(G,[[X(d),y-.8],[X(d+.05),y-.8],[X(d+.05),y+.45],[X(d),y+.45]],-.02,.02,{edge:false})}}
    const q=F.at(c,d+.9);ctx.glow.push([q[0],q[1],y-.25,.9])}

  // ================= Allsop Place: the stone goes round the corner, then brick
  {const F=FE,L=F.L,fy=s=>{const p=F.at(s,.9);return GH(p[0],p[1])+.02},PA=9.47,PZ=17.17;at(F,1);st(low?ST:JT);bake(true,()=>wall(F,0,2.1,26.5,52.15,[],.02));bands(F,0,2.1,27.2,35.7,.02,[],{t:.07});bands(F,0,2.1,36.3,49.2,.02);
    storeys(F,2.1,PA,[[2.95],[5.01,'n'],[7.1]]);tails(F,2.1,36.3,46.7,0,1,R4.map(([y0,y1])=>op(2.95,1.3,y0-.2,y1)));tails(F,PA,36.3,46.7,0,-1,R4.map(([y0,y1])=>op(7.1,1.3,y0-.2,y1)));gf(F,2.1,PA,[{c:5.01,r:2.6,sp:31.75,sh:{f:[30,46,96],h:.6,y:fy(5)},seed:88}],27.3,0);
    pl([48,128,146]);for(let k=0,n=low?1:5;k<n;k++){const u=2.5+5*k/n,v=2.5+5*(k+1)/n-.03;B.q(F,[u,29.9,1.9],[v,29.9,1.9],[v,31.3,-.1],[u,31.3,-.1],[0,.8,.6]);B.q(F,[v,29.88,1.9],[u,29.88,1.9],[u,31.26,-.1],[v,31.26,-.1],[0,-.8,-.6]);B.panel(F,u,v,29.68,29.9,1.9)}
    storeys(F,PA,PZ,[[11.35],[13.1],[14.88]],{d:.32,pav:1});{const ops=[11.35,13.1,14.88].map(s=>op(s,1.02,33.35,35.15)),dr=op(13.3,4.4,26.5,31.2);at(F,13);st(low?ST:JT);bake(true,()=>wall(F,PA,PZ,26.5,STR+.05,[...ops,dr],.32));bands(F,PA,PZ,27.4,35.7,.32,[...ops,dr],{t:.07});for(const p of ops)win(F,p,.39);st();bake(true,()=>jamb(F,dr,-.9,.39,{sill:0}));pane(F,{...dr,y0:fy(13)},-.85,4,[44,42,40],{fw:1.4,seed:61});pl([44,42,40]);for(let k=0;k<=5;k++)box(F,dr.a+4.3*k/5,dr.a+.1+4.3*k/5,27.5,31.2,-.85,-.75,'flr');pl([46,58,54]);bake(true,()=>box(F,PA+.4,PZ-.4,31.25,31.7,.3,2.1,'flrtb'))}
    for(const[s,g]of[[PA,-1],[PZ,1]]){at(F,s);st();bake(true,()=>B.q(F,[s,27,0],[s,27,.33],[s,52.2,.33],[s,52.2,0],[g,0,0],'s'))}
    for(const[a,z,d]of[[0,PA,0],[PA,PZ,.32]])courses(F,a,z,d,a<1?ME:0,0,{b0:a<1?-1:0,ret:d>.1});mansard(F,0,L,ME,MN);trio(F,[2.95+.4,5.01,6.9],1);crest(F,13.1,.32);chimney(F,8.9);chimney(F,17.6);
    const br=(c=BK)=>set(MAT.BRICK,c),RW=[[28.1,30.0],[31.3,32.75],[34.4,35.95],...R4,[50.75,51.95]];
    for(const[G,a,z,cols,m]of[[F,PZ,L,[19.4,21.3,23.2,25.2,27.3],[27.3]],[FN,0,FN.L,[1.0,3.2,5.4,7.5,9.6,11.8,14,16.2,18.3,20.5,22.7],[7.5,16.2]]]){const ops=cols.flatMap(s=>RW.map(([y0,y1])=>op(s,m.includes(s)?1.0:1.08,y0,y1)));at(G,(a+z)/2);br();bake(true,()=>{wall(G,a,z,30.7,52.6,ops,0);st();wall(G,a,z,26.5,30.75,ops,0);set(MAT.LEAD,LD);B.q(G,[a,52.55,-.5],[z,52.55,-.5],[z,52.55,0],[a,52.55,0],[0,1,0],'t')});
      for(const p of ops){const g=-.12,c=(p.a+p.z)/2;p.y0<30.5?st():br();jamb(G,p,g,0);pane(G,p,g,0,[226,226,220],{fw:1.1,fh:1.6});if(!low){pl([226,226,220]);at(G,c,'hi');for(const[u,v]of[[p.a,p.a+.08],[p.z-.08,p.z]])box(G,u,v,p.y0,p.y1,g,g+.05,'flr');box(G,p.a,p.z,p.y1-.32,p.y1-.25,g,g+.05,'fb');at(G,c)}if(!low&&p.y0>30.5){set(MAT.BRICK,RB);slab(G,[[p.a-.04,p.y1],[p.z+.04,p.y1],[p.z+.14,p.y1+.3],[p.a-.14,p.y1+.3]],0,.015)}sm();box(G,p.a-.12,p.z+.12,p.y0-.14,p.y0,0,.1,'flrtb')}
      sm();bake(true,()=>{for(const[y,h,x]of[[30.6,.4,.14],[49.72,.5,.14],[52.3,.35,.25]])mld(G,a,z,[[0,y],[x*.5,y+h*.15],[x*.6,y+h*.4],[x,y+h*.55],[x,y+h*.9],[0,y+h]],{m0:G===F?0:MN,m1:G===F?MN:0})});
      for(const s of m){surround(G,s,1,41.1,42.95,0,.22);surround(G,s,1,37.3,39.5,0,.22);surround(G,s,1,34.35,35.6,0,.2);if(!low){sm();box(G,s-.72,s+.72,39.75,40.9,0,.05,'flrtb');slab(G,[[s-.3,46.2],[s+.3,46.2],[s+.42,46.55],[s-.42,46.55]],0,.1);surround(G,s,1,44.65,46.15,0,.2)}ped(G,s,0,G===F||s>10);balcony(G,s-1.18,s+1.18,0,2)}}
    mansard(FN,0,FN.L,MN,0);gable(FN,FN.L,1);const two=(G,s)=>{dormer(G,s,1.15,52.7,54.5,{d:-.32});dormer(G,s,1.15,55.1,57.15,{d:-.72})};for(const s of[19.4,21.3,23.2,25.2,27.3])two(F,s);for(const s of[1,3.2,5.4,7.5,11.8,14,16.2,18.3])two(FN,s);chimney(FN,9.7);chimney(FN,20.6)}

  // solid arrises where the fronts meet
  for(const[F,G,m]of[[FW,FS,MW],[FS,FE,ME]]){at(G,0);st();bake(true,()=>{for(const[y0,y1]of[[26.5,35.72],[36.28,49.3],[50.2,52.0]]){B.panel(F,F.L-.03,F.L+.09*m,y0,y1,.09);B.panel(G,-.09*m,.03,y0,y1,.09)}})}

  // ================= the yard side, in stock brick, and the flat roofs
  {const n=RING.length,RW=[[29.6,31.8],[33.2,35.1],...R4,[51.2,52.9],[54.4,56.2]];for(let i=3;i<n-1;i++){const F=fr(RING[i],RING[i+1],25,58.5,{res:1.6}),L=F.L;at(F,L/2);set(MAT.BRICK,STK);const k=Math.floor((L-1.2)/3.1),ops=[];if(L>3)for(let j=0;j<Math.max(1,k);j++){const s=L/2+(j-(Math.max(1,k)-1)/2)*3.1;for(const[y0,y1]of RW)ops.push(op(s,1.15,y0,y1))}
      bake(true,()=>wall(F,0,L,24.5,58.4,low?[]:ops,0));for(const p of ops){if(low){pane(F,p,.02,0,[222,220,210]);continue}set(MAT.BRICK,STK);jamb(F,p,-.12,0);pane(F,p,-.12,0,[222,220,210]);sm();box(F,p.a-.1,p.z+.1,p.y0-.12,p.y0,0,.08,'ft')}
      sm();bake(true,()=>{box(F,0,L,58.35,58.5,-.32,.06,'ft')});if(L>6)for(let s=5;s<L;s+=14){set(MAT.PLAIN,[60,62,62]);box(F,s-.06,s+.06,26,58.3,0,.13,'flr')}}
    const I=RING.map((_,i)=>i<3?3.6:i===n-1?3.6:0),Q=inset(RING,I);B.sel(...P(60,-14),'hero');set(MAT.LEAD,[112,114,112]);bake(true,()=>poly(Q,57.85));
    // lift and tank rooms
    for(const[s,d,w,l,h]of[[12,-13,5,4,2.6],[40,-14,7,4,2.4],[90,-14,6,4,2.4],[115,-14,5,4,2.6]]){st(STK);const R=[P(s-w/2,d+l/2),P(s+w/2,d+l/2),P(s+w/2,d-l/2),P(s-w/2,d-l/2)];B.sel(...P(s,d),'hero');set(MAT.BRICK,STK);bake(true,()=>{for(let i=0;i<4;i++){const f=fr(R[i],R[(i+1)%4]);B.panel(f,0,f.L,57.8,57.8+h,0)}set(MAT.LEAD,[96,98,98]);poly(R,57.8+h)})}}

  // ================= in front: canopies, roundels, the approach and its wall
  const canopy=(a,z,y,tx)=>{const F=FS,d0=.05,d1=3.1;at(F,(a+z)/2);pl([26,30,44]);bake(true,()=>{box(F,a,z,y,y+.62,d0,d1,'flrtb')});pl([16,22,62]);box(F,a-.02,z+.02,y+.06,y+.56,d0,d1+.03,'flr');const c=(a+z)/2;say(F,'BAKER STREET STATION',c-.2,y+.31,.44,d1+.045,[244,244,244],'hum',.92);for(const[s,g]of[[a-.02,-1],[z+.02,1]]){const p=F.at(s,g<0?d0:d1+.03),q=F.at(s,g<0?d1+.03:d0),G=fr([p[0],p[1]],[q[0],q[1]]);at(F,s);say(G,'BAKER STREET STATION',G.L/2,y+.31,.28,.012,[244,244,244],'hum',.9)}at(F,c);
      pl([250,246,230]);B.emis=170;if(!low)for(let s=a+1;s<z-.5;s+=1.6)box(F,s-.45,s+.45,y-.025,y,.9,1.1,'b');B.emis=0;const q=F.at(c,1.6);ctx.glow.push([q[0],q[1],y-.1,1.2]);if(!low){pl([44,46,50]);for(const s of[a+.5,c,z-.5])box(F,s-.03,s+.03,y+.62,y+1.3,.05,.12,'flr')}};
  canopy(27.1,34.1,30.25);canopy(50.6,58.0,30.45);
  {const F=FS,hd=74;for(const[s,d,h,R]of[[34.75,1.5,32.1,.62],[50.55,1.9,32.25,.62]]){const p=F.at(s,d);roundel(p[0],p[1],h,hd,R);at(F,s);pl([222,222,218]);box(F,s-.035,s+.035,h-.75,h+3.2,d-.035,d+.035,'flr');box(F,s-.03,s+.03,h-.7,h-.64,0,d,'lrtb')}const q=P(23.55,WD-.9);roundel(q[0],q[1],32.0,hd,.78);B.sel(q[0],q[1],'hero');pl([222,222,218]);B.lathe(q[0],q[1],[[.05,30.7],[.05,31.3]],6)}
  // floor of the approach
  {const S=[24,30,36,42,47,60,75,90,98,103,S1];B.sel(...P(60,6),'hero');set(MAT.YORK,[168,164,154]);for(let i=0;i<S.length-1;i++){const a=S[i],z=S[i+1],D=[0,4,7.5,WD-.4];for(let j=0;j<3;j++){const V=(s,d)=>{const p=P(s,d);return B.v(p[0],p[1],GH(p[0],p[1])+.025,0,0,1,p[0],p[1],1/2048*0,0,1)};const q=[[a,D[j+1]],[z,D[j+1]],[z,D[j]],[a,D[j]]];const F=FS;B.sel(...P((a+z)/2,5),'hero');const h=q.map(([s,d])=>{const p=P(s,Math.min(d,WD-.1));return GH(p[0],p[1])+.02});B.q(F,[q[0][0],h[0],q[0][1]],[q[1][0],h[1],q[1][1]],[q[2][0],h[2],q[2][1]],[q[3][0],h[3],q[3][1]],[0,1,0],'t')}}}
  street();lodge();
  function street(){const FF=fr(P(S0,WD),P(S1,WD),26,32),o=s=>s-S0,g=26.3,top=29.2,A=[27.5,31.05,34.65,38.2,41.75,45.25,51.9,58.95,mir(58.95),mir(51.9),mir(45.25),mir(41.75),mir(38.2),mir(34.65),mir(31.05),mir(27.5)],SQR=[55.5,mir(55.5)],ops=[];for(const s of A)ops.push({...op(o(s),1.88,27.2,28.14,.94,{n:low?6:12})});for(const s of SQR)ops.push(op(o(s),1.15,27.2,28.1));
    const PR=[[22.2,24.9],[47.1,50.1],[mir(50.1),mir(47.1)],[104.1,107]],MM=[61.2,mir(61.2)];
    for(const[a,z]of[[24.9,47.1],[50.1,61.3],[mir(61.3),mir(50.1)],[mir(47.1),104.1]]){at(FF,o((a+z)/2));st(low?ST:JT);bake(true,()=>wall(FF,o(a),o(z),g,top-.2,ops,0));const AA=ops.filter(p=>p.a>o(a)&&p.z<o(z));
      for(const p of AA){st();jamb(FF,p,-.3,.05);pl([34,38,40]);back(FF,p,-.28,.6);if(!low){const c=(p.a+p.z)/2;pl([20,21,22]);at(FF,c,'hi');for(let x=p.a+.12;x<p.z-.05;x+=.17){const h=p.r?27.2+Math.sqrt(Math.max(0,.94*.94-(x-c)**2)):p.y1;box(FF,x-.014,x+.014,p.y0,h,-.2,-.17,'flr')}for(const y of[27.45,27.75])box(FF,p.a+(p.r?.1:0),p.z-(p.r?.1:0),y,y+.03,-.2,-.16,'ftb');at(FF,c)}}
      st();box(FF,o(a),o(z),g,27.18,0,.14,'ft');{const rd=AA.filter(p=>p.r),sq=AA.find(p=>!p.r);rd.forEach((p,i)=>{const c=(p.a+p.z)/2,l=i?(sq?sq.z:(c+(rd[i-1].a+rd[i-1].z)/2)/2):o(a),e=i<rd.length-1?(sq?sq.a:(c+(rd[i+1].a+rd[i+1].z)/2)/2):o(z);at(FF,c);fan(FF,l,e,[{c,r:.94,sp:27.2}],27.18,0,{top:28.96,t:.07});if(!low){st();slab(FF,[[c-.15,28.1],[c+.15,28.1],[c+.25,28.96],[c-.25,28.96]],.07,.17)}});if(sq)bands(FF,sq.a,sq.z,28.1,28.96,0,[],{t:.07})}
      sm(SD);bake(true,()=>mld(FF,o(a),o(z),[[0,28.96],[.1,29.0],[.16,29.06],[.16,29.18],[.02,29.26],[-.55,29.26],[-.62,29.18],[-.62,29.0],[-.5,28.96]],{}));at(FF,o((a+z)/2));const bk=fr(P(z,WD-.5),P(a,WD-.5));st();bake(true,()=>B.panel(bk,0,bk.L,27,29,0))}
    // big jointed piers with a dark tablet
    PR.forEach(([a,z],i)=>{const h=30.9,D=-1.5;const q=[P(a,WD+.25),P(z,WD+.25),P(z,WD+D),P(a,WD+D)],c=(a+z)/2;at(FF,o(c));st(low?ST:JT);const fs=q.map((p,j)=>fr(p,q[(j+1)%4]));bake(true,()=>{fs.forEach(f=>B.panel(f,0,f.L,g,h-.3,0))});fs.forEach((f,j)=>{if(j===0){const t=[{a:f.L/2-.85,z:f.L/2+.85,y0:27.3,y1:30.1}];bands(f,0,f.L,27.3,h-.35,0,t,{t:.06});if(!low){st();B.panel(f,t[0].a,t[0].z,27.3,30.1,.015);slab(f,[[f.L/2-.2,29.75],[f.L/2+.2,29.75],[f.L/2+.3,30.5],[f.L/2-.3,30.5]],0,.13)}pl([40,38,36]);box(f,f.L/2-.38,f.L/2+.38,28.05,29.35,0,.07,'flrtb')}else bands(f,0,f.L,27.3,h-.35,0,[],{t:.06});st();box(f,0,f.L,g,27.25,0,.1,'flrt')});
      sm(SD);bake(true,()=>{K.run(q,[[0,h-.4],[.1,h-.34],[.22,h-.18],[.24,h],[0,h+.02]],{closed:true});poly(q,h+.02)});const t=inset(q,.28);for(let j=0;j<4;j++){const f=fr(t[j],t[(j+1)%4]);B.panel(f,0,f.L,h,h+.22,0)}poly(t,h+.22);for(let j=0;j<4;j++)post(q[j],q[(j+1)%4])});
    // low scrolled blocks on the coping either side of the memorial
    for(const s of[mir(69.25),mir(75.3),69.25,75.3]){at(FF,o(s));st(SD);slab(FF,[[o(s)-.6,29.2],[o(s)+.6,29.2],[o(s)+.6,29.42],[o(s)+.5,29.54],[o(s)+.3,29.58],[o(s)-.3,29.58],[o(s)-.5,29.54],[o(s)-.6,29.42]],-.55,.02);const k=fr(P(s+.6,WD-.55),P(s-.6,WD-.55));B.panel(k,0,k.L,29.2,29.55,0)}
    memorial();post(P(24.9,WD-.3),P(104,WD-.3));
    // steps at the east end
    function memorial(){const a=MM[0],z=MM[1],c=o(C),w=(z-a)/2,F=FF,d=.35;at(F,c);const q=[P(a,WD+d),P(z,WD+d),P(z,WD-1.1),P(a,WD-1.1)],fs=q.map((p,j)=>fr(p,q[(j+1)%4])),G=fs[0],m=G.L/2;G.R=F.R;G.R=null;st(low?ST:JT);const pn={a:m-2.1,z:m+2.1,y0:27.6,y1:30.0};bake(true,()=>{wall(G,0,G.L,g,30.5,[{...pn,r:0}],0);for(const f of fs.slice(1))B.panel(f,0,f.L,g,30.5,0);st();B.panel(G,pn.a,pn.z,pn.y0,pn.y1,-.22)});jamb(G,{...pn,r:0},-.22,.05);bands(G,0,G.L,27.35,30.4,0,[pn],{t:.05});for(const f of fs.slice(1))bands(f,0,f.L,28,30.4,0,[],{t:.05});
      for(let j=0;j<4;j++)post(q[j],q[(j+1)%4]);
      sm(SD);bake(true,()=>{K.run(q,[[0,30.42],[.08,30.46],[.14,30.6],[.3,30.7],[.32,30.86],[0,30.94]],{closed:true});poly(q,30.94)});for(const[y,x]of[[26.85,.5],[27.1,.34],[27.35,.18]])box(G,-.0,G.L,g,y,0,x,'flrt');
      // stepped course, blocking course with a scroll at each end, raised centre block
      st(SD);bake(true,()=>{slab(G,[[.02,30.94],[G.L-.02,30.94],[G.L-.02,31.18],[.02,31.18]],-1.1,0);slab(G,[[.95,31.18],[G.L-.95,31.18],[G.L-.95,31.78],[m+1.05,31.78],[m+.85,31.95],[m+.85,32.12],[m-.85,32.12],[m-.85,31.95],[m-1.05,31.78],[.95,31.78]],-1.0,-.1)});
      if(!low){for(const e of[-1,1]){const X=x=>m+e*(x-m),cx=.5,cy=31.4,q=[];for(let k=0;k<=26;k++){const a=-1.2+k*.42,r=.05+.0068*k;q.push([cx+r*1.12*Math.cos(a),cy+r*Math.sin(a)])}
          q.length=24;const l=q[q.length-1];q.push([.66,31.63],[.8,31.66],[.89,31.75],[.9,31.84]);at(F,c,'hi');const hw=i=>.014+.03*Math.min(1,i/14),L=[],R=[];q.forEach((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],n=Math.hypot(b[0]-a[0],b[1]-a[1]),x=-(b[1]-a[1])/n*hw(i),y=(b[0]-a[0])/n*hw(i);L.push([X(p[0]+x),p[1]+y]);R.push([X(p[0]-x),p[1]-y])});
          for(let i=1;i<q.length;i++){const Q=[L[i-1],L[i],R[i],R[i-1]],A=Q.reduce((s,p,j)=>{const n=Q[(j+1)%4];return s+p[0]*n[1]-n[0]*p[1]},0);slab(G,A>0?Q:Q.reverse(),-.3,-.04)}at(F,c);disc(G,X(cx),cy,.2,-.14,16);box(G,Math.min(X(.3),X(.95)),Math.max(X(.3),X(.95)),31.18,31.4,-.9,-.16,'flrt');K.lump(G,X(.88),31.86,.075,.08,.1,-.12)}
        for(let k=1;k<6;k++)box(G,k*G.L/6-.006,k*G.L/6+.006,30.95,31.17,-.01,.003,'f')}
      // the dropped blocks on the two piers
      st();for(const e of[-1,1]){const x=m+e*2.78;box(G,x-.3,x+.3,29.75,30.42,0,.07,'flrb');box(G,x-.33,x+.33,30.3,30.42,0,.1,'flrb')}
      // sloping foot of the recess, flat strips, bundled rods with axe and wreath, lion mask in a hung cloth, two bronze tablets
      bake(true,()=>{const s=pn.a,e=pn.z;B.mould(G,s,e,[[.0,27.6],[-.06,27.68],[-.2,27.8],[-.22,27.84]])});
      if(!low){box(G,pn.a,pn.z,28.0,28.05,-.22,-.19,'ftb');
        for(const e of[-1,1]){at(F,c);st();box(G,m+e*1.02-.11,m+e*1.02+.11,28.05,30,-.22,-.19,'flr');box(G,m+e*1.02-.05,m+e*1.02+.05,28.0,30,-.19,-.155,'flrb');const x=m+e*1.56;box(G,x-.17,x+.17,27.84,28.08,-.22,-.15,'flrt');
          at(F,c,'hi');sm();ring(G,x,29.57,.21,.35,-.22,-.15,24);for(let k=0;k<20;k++){const a=2*PI*k/20;K.lump(G,x+.315*Math.cos(a),29.57+.315*Math.sin(a),.075,.05,.1,-.17,a+.9);K.lump(G,x+.245*Math.cos(a+.15),29.57+.245*Math.sin(a+.15),.07,.045,.1,-.17,a+2.2)}
          for(const s of[-1,1])box(G,x+s*.28-.085,x+s*.28+.085,29.51,29.63,-.2,-.03,'flrtb');
          for(let k=0;k<5;k++){const a=x+(k-2)*.056,z=-.02-.035*Math.abs(k-2);box(G,a-.025,a+.025,28.6,29.62,-.22,z,'flrt')}
          for(const[y,hh]of[[29.5,.06],[29.38,.03],[28.72,.06],[28.62,.05]])slab(G,[[x-.155,y-hh/2],[x+.155,y-hh/2],[x+.155,y+hh/2],[x-.155,y+hh/2]],-.22,.01);
          for(const s of[-1,1])for(const y of[28.78,29.07]){const Q=s>0?[[x-.14,y],[x-.14,y+.06],[x+.14,y+.31],[x+.14,y+.25]]:[[x+.14,y],[x+.14,y+.06],[x-.14,y+.31],[x-.14,y+.25]];slab(G,s>0?Q.reverse():Q,-.1,-.004)}
          box(G,x-.055,x+.055,28.44,28.6,-.22,-.08,'flrb');K.lump(G,x,28.43,.05,.06,.1,-.2);
          // the axe blade above the bundle
          box(G,x-.035,x+.035,29.6,29.84,-.22,-.05,'flrt');slab(G,[[x-.17,29.66],[x-.06,29.72],[x+.07,29.7],[x+.17,29.62],[x+.2,29.72],[x+.18,29.84],[x+.1,29.87],[x+.05,29.79],[x-.05,29.79],[x-.13,29.84]],-.2,-.09)}
        at(F,c,'hi');sm();const y=29.76;
        for(const e of[-1,1]){const x=m+e*.56;box(G,x-.055,x+.055,29.88,29.99,-.22,-.07,'flrtb');for(let k=0;k<4;k++)K.lump(G,x,29.84-k*.09,.05,.055,.12,-.19);K.lump(G,x,29.5,.045,.07,.12,-.19);
          for(let k=0;k<4;k++)for(let j=0;j<6;j++){const u=(j+.5)/6,xx=m+e*(.5-.38*u),yy=29.93-.1*k*u-.2*u*(1-u)*(k+1)*.5-.06*k*u;K.lump(G,xx,yy,.05,.028,.11+.05*u,-.2,-e*(.35+.2*k)*(1-u))}
          for(let k=0;k<3;k++)K.lump(G,m+e*(.14+.05*k),29.56-.01*k,.03,.09,.12,-.19,e*.5)}
        for(let k=0;k<16;k++){const a=2*PI*k/16;K.lump(G,m+.17*Math.cos(a),y+.16*Math.sin(a),.07,.042,.15,-.2,a)}
        K.lump(G,m,y,.145,.155,.24,-.19);K.lump(G,m,y-.06,.085,.06,.16,-.06);K.lump(G,m,y-.02,.035,.06,.1,.01);K.lump(G,m,y-.13,.05,.03,.12,-.08);
        for(const e of[-1,1]){K.lump(G,m+e*.06,y+.06,.05,.022,.08,-.0,e*.3);K.lump(G,m+e*.12,y+.12,.035,.045,.16,-.16,e*-.5);K.lump(G,m+e*.05,y-.07,.045,.035,.1,.01)}at(F,c)}
      pl([44,38,30]);box(G,m-.56,m+.56,28.6,29.18,-.22,-.15,'flrtb');box(G,m-.31,m+.31,28.1,28.55,-.22,-.15,'flrtb');
      if(!low){pl([58,51,40]);at(F,c,'hi');for(const[a,b,r]of[[28.6,29.18,.56],[28.1,28.55,.31]]){box(G,m-r,m+r,b-.025,b,-.15,-.135,'flrtb');box(G,m-r,m+r,a,a+.025,-.15,-.135,'flrtb');for(const e of[-1,1])box(G,m+e*(r-.012)-.012,m+e*(r-.012)+.012,a,b,-.15,-.135,'flr')}at(F,c)}}
  }
  // the lodge over the subway: a stone trapezium, its two entrances on the slanting sides, a coffee shop at the point
  function lodge(){const Q=LODGE.map(p=>P(...p)),top=30.85,c=P(10.4,6);B.sel(c[0],c[1],'hero');const sides=Q.map((p,i)=>fr(p,Q[(i+1)%4],26.3,32));
    // side 0 = west slope, 1 = front, 2 = east slope, 3 = back; x = metres from the front corner along a slope
    sides.forEach((F,i)=>{const L=F.L,X=(a,z,y0,y1,k)=>({...(i===2?op((a+z)/2,z-a,y0,y1):op(L-(a+z)/2,z-a,y0,y1)),k});B.sel(c[0],c[1],'hero');
      const ops=i===1?[{...op(L/2,1.18,27.15,29.9),k:'shop'}]:i===3?[]:[X(.81,2.13,26.3,29.95,'shop'),X(3.5,5.76,26.3,29.5,'way'),...(i?[]:[X(7.13,8.5,27.9,29.95,'case')])];
      st(low?ST:JT);bake(true,()=>wall(F,0,L,26.3,top-.25,ops,0));bands(F,0,L,27.2,top-.35,0,ops,{t:.06});st();let x=0;for(const p of[...ops.filter(p=>p.y0<27).sort((a,b)=>a.a-b.a),{a:L,z:L}]){if(p.a>x+.02)box(F,x,p.a,26.3,27.2,0,.09,'flrt');x=p.z}
      for(const p of ops){const m=(p.a+p.z)/2;st();jamb(F,p,-.35,.06);
        if(p.k!=='way'){pane(F,p,-.3,p.k==='case'?1:4,[30,28,27],{fw:p.z-p.a,fh:1.4});pl([26,25,25]);box(F,p.a,p.z,p.y1-.62,p.y1,-.3,-.16,'fb');if(p.k==='shop'){box(F,p.a,p.z,p.y0,27.35,-.3,-.18,'ft');box(F,m-.03,m+.03,p.y0,p.y1-.6,-.3,-.22,'flr')}
          if(i===2){say(F,'BLACK SHEEP',m,p.y1-.17,.17,-.13,[236,234,228],'sans');say(F,'COFFEE',m,p.y1-.42,.24,-.13,[236,234,228],'sans')}else if(i===1)say(F,'COFFEE',m,p.y1-.4,.24,-.13,[236,234,228],'sans');
          if(!low){st();for(const e of[-1,0,1])slab(F,[[m+e*.4-.16,p.y1],[m+e*.4+.16,p.y1],[m+e*.5+.19,top-.3],[m+e*.5-.19,top-.3]],0,.09+(e?0:.07))}}
        else{pl([58,52,50]);back(F,p,-1.4,.35);pl([112,42,30]);for(const[a,b]of[[p.a,p.a+.1],[p.z-.1,p.z]])box(F,a,b,26.3,29.5,-1.2,.02,'flr');
          // stone block above the entrance, rising over the cornice
          const o=i===2?[2.44,6.65]:[L-6.65,L-2.44];st();bake(true,()=>{box(F,o[0],o[1],top-.34,31.42,-1.1,.16,'flrtb');for(const[a,b]of[[o[0],p.a-.12],[p.z+.12,o[1]]])box(F,a,b,27.2,top-.3,0,.1,'flr')});bands(F,o[0],o[1],top-.34,31.4,.16,[],{t:.04});
          if(!low)for(const e of[-2,-1,0,1,2])slab(F,[[m+e*.5-.17,30.74],[m+e*.5+.17,30.74],[m+e*.62+.2,31.4],[m+e*.62-.2,31.4]],.15,.24+(e?0:.06));
          sm();box(F,o[0]-.12,o[1]+.12,31.42,31.52,-1.18,.3,'flrtb');box(F,o[0]-.2,o[1]+.2,31.52,31.7,-1.24,.42,'flrtb');const bb=F.at(o[1]+.2,-1.24),ba=F.at(o[0]-.2,-1.24),E=fr([bb[0],bb[1]],[ba[0],ba[1]]);B.panel(E,0,E.L,top,31.7,0);
          pl([196,32,42]);bake(true,()=>box(F,m-1.26,m+1.26,29.45,30.72,.05,.3,'flrtb'));say(F,'WONDERPASS',m,30.02,.44,.31,[246,242,236],'sans',.82);
          if(!low){pl([222,222,226]);const X=i===2?p.z+.5:p.a-.5;box(F,X-.3,X+.3,28.0,28.9,.1,.16,'flrtb')}}}});
    sm();bake(true,()=>{K.run(Q,[[0,top-.34],[.1,top-.28],[.2,top-.14],[.24,top],[0,top+.04]],{closed:true,sel:'hero'});set(MAT.LEAD,[120,120,116]);poly(Q,top+.03)});for(let i=0;i<4;i++)post(Q[i],Q[(i+1)%4])}
  for(const[a,b]of[[W1,W0],[W0,E0],[E0,E1],[E1,E2]])post(a,b);B.flag=0;B.emis=0;B.ao=1;
}
