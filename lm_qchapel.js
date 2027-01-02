// The Queen's Chapel, Marlborough Road (Inigo Jones, 1623-27), the Dean's residence built against its south side, and the brick garden
// wall of Marlborough House with its gate and the Queen Alexandra Memorial (Alfred Gilbert, 1932).
// Set out on the survey's west corner and read off nine street photographs whose cameras were solved together: one square-on elevation to
// scale for the chapel's west front, one each for the residence's west and south walls and for the garden wall.
// Local axes: s runs south along the west front from its north corner, e runs east, both in metres; heights are above sea level.
import{MAT,Frame}from'./builder.js?v=b81dfdda';
import{sign}from'./facade.js?v=b81dfdda';
import{kit,IRON}from'./lm_stjames_kit.js?v=b81dfdda';
import{wallside}from'./lm_qchapel_wall.js?v=b81dfdda';
const PI=Math.PI,O=[-1003.74,-536.06],U=[.49514,-.86881],E=[.86881,.49514];
export const P=(s,e)=>[O[0]+U[0]*s+E[0]*e,O[1]+U[1]*s+E[1]*e];
export const inv=(x,y)=>[(x-O[0])*U[0]+(y-O[1])*U[1],(x-O[0])*E[0]+(y-O[1])*E[1]];
// chapel: width, length; levels: plinth, band, eaves mouldings, top of the level cornice, apex of the gable
const W=11.83,L=27.95,C=5.915,PL=8.12,B0=11.52,B1=11.98,A0=19.55,A1=19.87,SO=20.075,HC=20.17,AP=23.73,M=.49,G=7.35;
// Dean's residence: west face, south face, east ends of its two parts, top
const DE=1.28,DS=18.74,D2=15.5,DT=18.2,DB=12.05;
const YEL=[238,214,150],QU=[206,201,195],TAU=[118,110,94],LEADC=[116,122,128],SLATE=[74,70,64],GREY=[126,126,124],OLIVE=[112,101,74],PIPE=[60,62,66];
const OURS=[24779,24780];
const KERB=[[[4,-2.85],[7.9,-3.05],[13.1,-3.2],[16.4,-3.3],[18.3,-3.35],[19.3,-3.15],[20.5,-2.4],[21.6,-1.35],[22.35,-.3],[22.8,.9],[22.95,1.9],[22.65,3.5]],[[26.05,3.2],[26.5,2.0],[27.2,1.25],[28.1,.9],[29.5,.95],[31.6,.88],[34.2,.62],[36.2,.35],[38.3,.18],[40.5,.1]]];
// paving between the map's kerb line and the real one
const PAVE=[[[.2,-2.55],...KERB[0],[21.95,5.2],[21.7,5.2],[21.75,3.6],[21.45,2.9],[21,2.4],[19.4,1.65],[18.8,.95],[15,.75],[12.9,.3],[12.3,-.5],[9.4,-.75],[6.1,-1.55],[3.2,-2.05],[.2,-2.35]],[...KERB[1],[44.6,.2],[44.6,.45],[41.7,.45],[32.8,2.05],[29.8,2.45],[27.5,2.45],[26.5,2.9],[26.25,3.3]]];
export function plan(ctx){const D=ctx.D;for(const b of D.b)if(OURS.includes(b.i)||OURS.includes(b.o))b.hero='qchapel';
  // the surveyed garden wall along Marlborough Road is drawn here instead, with its gates and the memorial
  D.fence=D.fence.flatMap(f=>{const k=f[1].findIndex(p=>Math.hypot(p[0]+942.6,p[1]+630.2)<1.5);return f[0]===1&&k>0&&f[1].some(p=>Math.hypot(p[0]+990.9,p[1]+549.9)<1.5)?[[1,f[1].slice(0,k+1)]]:[f]});
  const on=(x,y)=>{const[s,e]=inv(x,y);return s>-1.2&&s<DS+.6&&e>-1&&e<L+1||s>18&&s<113&&e>3.2&&e<5.6||s>11.5&&s<19&&e>-.3&&e<2};
  D.gates=(D.gates||[]).filter(q=>{const[s,e]=inv(q[0],q[1]);return!(s>18&&s<66&&e>2&&e<7)});
  // the map's lamp standards here are not the ones in the street: photographs show gas-pattern lanterns on iron posts (built in lm_qchapel_wall.js)
  if(ctx.inst?.lamp)ctx.inst.lamp=ctx.inst.lamp.filter(q=>{const[s,e]=inv(q[0],q[1]);return!(s>25&&s<60&&e>-4&&e<4)});
  // the kerb as the photographs show it: a broad pavement swings round before the residence, and the gateway lies between two rounded ends
  for(const[[a0,a1],[b0,b1],N]of[[[.2,-2.6],[21.9,5.3],KERB[0]],[[25.8,5.3],[44.7,.2],KERB[1]]])
    for(const poly of D.road||[])poly.forEach((c,k)=>{let i=-1,j=-1;for(let q=0;q<c.length;q+=2){const[s,e]=inv(c[q]/100,c[q+1]/100);if(i<0&&Math.hypot(s-a0,e-a1)<.3)i=q;if(Math.hypot(s-b0,e-b1)<.3)j=q}
      if(i>=0&&j>i)poly[k]=[...c.slice(0,i+2),...N.flatMap(([s,e])=>P(s,e).map(v=>Math.round(v*100))),...c.slice(j)]});
  // no yellow lines are painted along this side
  if(D.mk)D.mk=D.mk.filter(([,c])=>{let n=0,m=0;for(let q=0;q<c.length;q+=2){const[s,e]=inv(c[q]/100,c[q+1]/100);m++;if(s>-4&&s<72&&e>-3.6&&e<7)n++}return n<m*.5});
  for(const k of['car','cab','bus'])if(ctx.inst?.[k])ctx.inst[k]=ctx.inst[k].filter(q=>{const[s,e]=inv(q[0],q[1]);return!(s>-2&&s<28&&e>-4.5&&e<8)});
  for(const k of['person','lamp','bench','car','cab','bus','bin','bollard','post'])if(ctx.inst?.[k])ctx.inst[k]=ctx.inst[k].filter(q=>!on(q[0],q[1]));
  if(D.pt?.tree){const t=D.pt.tree,h=[],u=[];t.forEach((q,i)=>{const big=Math.abs(q[0])>4000?.01:1,[s,e]=inv(q[0]*big,q[1]*big);if(!(s>-1&&s<DS+.5&&e>-.5&&e<L+.5)&&!(s>19&&s<100&&e>3.4&&e<5)){u.push(q);h.push(D.th?.[i])}});D.pt.tree=u;if(D.th)D.th=h}}
export function build(ctx){
  const K=kit(ctx),{B,low,mt,sh,sel,fr,op,wall,pane,lining,rail,pipe}=K;B.ao=1;
  const ye=(k=1)=>mt(MAT.STUCCO,sh(YEL,k)),qu=(k=1)=>mt(MAT.STUCCO,sh(QU,k)),ta=(k=1)=>mt(MAT.PLAIN,sh(TAU,k)),big=f=>{const b=B.bake;B.bake=true;f();B.bake=b};
  const box=(F,...a)=>B.box(F,...a);
  // a moulding across [a,z] whose ends turn back to the wall
  const hood=(F,a,z,pr)=>{B.mould(F,a,z,pr,{m0:1,m1:1});for(const[s,g]of[[a,-1],[z,1]])for(let i=0;i<pr.length-1;i++){const[d0,h0]=pr[i],[d1,h1]=pr[i+1];if(Math.max(d0,d1)<.005)continue;const l=Math.hypot(h1-h0,d1-d0)||1,nd=(h1-h0)/l,nh=-(d1-d0)/l;B.q(F,[s+g*d0,h0,0],[s+g*d0,h0,d0],[s+g*d1,h1,d1],[s+g*d1,h1,0],[g*nd,nh,0],Math.abs(nh)>.8?'t':'s',nh<-.3?[.4,.5,.6,.5]:[.85,.95,1,.9])}};
  // one quoin: a block with splayed edges; side = the end that stands on the corner (-1 left, 1 right)
  const quoin=(F,a,z,y0,y1,side)=>{const d=.062,b=low?0:.034,a1=side<0?a-d:a+b,z1=side>0?z+d:z-b,g=.008;y0+=g;y1-=g;if(low){box(F,side<0?a-d:a,side>0?z+d:z,y0,y1,0,d,side<0?'frb':'flb');return}
    const A=side<0?a-d:a,Z=side>0?z+d:z;B.q(F,[a1,y0+b,d],[z1,y0+b,d],[z1,y1-b,d],[a1,y1-b,d],[0,0,1]);
    B.q(F,[A,y1,.012],[Z,y1,.012],[z1,y1-b,d],[a1,y1-b,d],[0,.8,.6],'t');B.q(F,[A,y0,.012],[Z,y0,.012],[z1,y0+b,d],[a1,y0+b,d],[0,-.8,.6],'t',[.45,.45,.62,.62]);
    if(side<0)B.q(F,[Z,y0,.012],[Z,y1,.012],[z1,y1-b,d],[z1,y0+b,d],[.8,0,.6],'s');else B.q(F,[A,y0,.012],[A,y1,.012],[a1,y1-b,d],[a1,y0+b,d],[-.8,0,.6],'s')};
  const quoins=(F,side,y0,y1,n,w0,w1,first)=>{const p=(y1-y0)/n;for(let i=0;i<n;i++){const w=(i+first)&1?w1:w0;qu(1-.025*((i*5+n)%3));quoin(F,side<0?0:F.L-w,side<0?w:F.L,y0+i*p,y0+(i+1)*p,side)}};
  // moulded surround of a window: two steps, ears at the head; w its width
  const arch=(F,c,hw,y0,y1,w,o={})=>{qu();const r=o.ear??.07,eh=o.eh??.5,d1=.05,d2=.085,i=w*.66;
    for(const g of[-1,1]){const a=c+g*hw,b=c+g*(hw+w);box(F,Math.min(a,b),Math.max(a,b),y0,y1+w,0,d1,g<0?'fl':'fr');box(F,Math.min(c+g*(hw+i),b),Math.max(c+g*(hw+i),b),y0,y1+w,d1-.01,d2,'flr');if(r){const q=c+g*(hw+w+r);box(F,Math.min(b,q),Math.max(b,q),y1+w-eh,y1+w,0,d2,'flrb')}}
    box(F,c-hw,c+hw,y1,y1+w,0,d1,'f');box(F,c-hw-i,c+hw+i,y1+i,y1+w,d1-.01,d2,'fb');B.q(F,[c-hw-w-r,y1+w,0],[c+hw+w+r,y1+w,0],[c+hw+w+r,y1+w,d2],[c-hw-w-r,y1+w,d2],[0,1,0],'t');
    if(!low&&o.bead!==0){const q=hw+w+r,e=.03;box(F,c-q-.02,c+q+.02,y1+w-e,y1+w+.02,d2,d2+.03,'flrtb')}};
  // the entablature over a window: plain frieze, then a cornice reaching out x
  const CR=(y,x,h)=>low?[[0,y],[x*.55,y+h*.35],[x,y+h*.6],[x,y+h*.95],[0,y+h]]:[[0,y],[.05,y+.01],[.05,y+h*.12],[x*.3,y+h*.28],[x*.34,y+h*.36],[x*.84,y+h*.42],[x*.84,y+h*.66],[x*.9,y+h*.7],[x,y+h*.88],[x,y+h*.96],[0,y+h]];
  const head=(F,c,hw,y,yc,h,x,top=1)=>{qu(.97);box(F,c-hw,c+hw,y,yc,0,.045,'flr');hood(F,c-hw-.02,c+hw+.02,CR(yc,x,h));if(top&&!low){mt(MAT.LEAD,GREY);box(F,c-hw-x-.03,c+hw+x+.03,yc+h*.95,yc+h*.95+.03,0,x+.02,'flrt')}};
  // bronze-brown window frame filling an opening at depth d: lights = columns of panes, rows = heights of its transoms
  function frame(F,p,d,rows,o={}){const e=o.e??.075,m=.052,x=d+.05,Y=[p.y0,...rows,p.sp],c=(p.a+p.z)/2;ta();
    for(let i=0;i<Y.length-1;i++)for(const[a,z]of o.one?[[p.a+e,p.z-e]]:[[p.a+e,c-m],[c+m,p.z-e]])pane(F,{a,z,y0:Y[i]+(i?m:e),y1:Y[i+1]-(i===Y.length-2&&p.y1<=p.sp+.01?e:m),sp:99},d,10,[58,60,58]);
    box(F,p.a,p.a+e,p.y0,p.sp,d-.02,x,'fr');box(F,p.z-e,p.z,p.y0,p.sp,d-.02,x,'fl');box(F,p.a+e,p.z-e,p.y0,p.y0+e,d-.02,x,'ft');if(p.y1<=p.sp+.01)box(F,p.a+e,p.z-e,p.y1-e,p.y1,d-.02,x,'fb');
    if(!o.one)box(F,c-m,c+m,p.y0,p.y1-(p.y1>p.sp+.01?.02:0),d-.02,x+.01,'flr');for(const y of rows)box(F,p.a+e,p.z-e,y-m,y+m,d-.02,x,'ftb');if(o.cas)for(const[a,z,y]of o.cas)box(F,a,z,y-.022,y+.022,d-.02,x,'ftb')}
  const hole=(c,w,y0,y1,o={})=>op(c,w,y0,y1,{k:'none',sill:0,...o});
  // a console of the eaves: scroll under a small cap, a block when simplified
  const MP=low?[[0,-.23],[.16,-.23],[.49,-.12],[.49,0]]:[[0,-.235],[.10,-.235],[.155,-.215],[.19,-.165],[.26,-.14],[.35,-.15],[.44,-.145],[.475,-.11],[.475,-.05],[.505,-.045],[.505,0]];
  const console_=(F,c,y,w=.125,sl=0)=>{if(!sl){B.mould(F,c-w,c+w,MP.map(p=>[p[0],y+p[1]]),{m0:0,m1:0});return}
    // under the sloping eaves the consoles hang plumb and their tops follow the slope
    const q=(s,p)=>[s,y+p[1]-sl*(s-c),p[0]];for(let i=0;i<MP.length-1;i++){const a=MP[i],b=MP[i+1],l=Math.hypot(b[1]-a[1],b[0]-a[0])||1,nd=(b[1]-a[1])/l,nh=-(b[0]-a[0])/l;B.q(F,q(c-w,a),q(c+w,a),q(c+w,b),q(c-w,b),[0,nh,nd],'f',nh<-.3?[.8,.8,.95,.95]:[1,1,1,1])}
    for(const g of[-1,1]){const s=c+g*w,z=B.fv(F,...q(s,[0,-.1]),g,0,0,0,0,.7),v=MP.map(p=>B.fv(F,...q(s,p),g,0,0,p[0],p[1],.8));for(let i=0;i<v.length-1;i++)B.tri(z,v[i],v[i+1])}};
  const ARC=[[0,A0],[.035,A0+.005],[.035,A0+.09],[.06,A0+.1],[.06,A0+.2],[.085,A0+.22],[.13,A0+.28],[.13,A1],[0,A1]],ARL=[[0,A0],[.06,A0+.02],[.06,A0+.2],[.13,A0+.28],[.13,A1],[0,A1]];
  const COR=[[.6,SO],[.6,HC-.03],[.625,HC-.02],[.625,HC]];
  const CYM=low?[[.625,HC],[.74,HC+.3],[.74,HC+.33]]:[[.625,HC],[.64,HC+.03],[.648,HC+.1],[.68,HC+.19],[.72,HC+.25],[.74,HC+.28],[.74,HC+.33]];
  // level eaves on one wall; n consoles between the first and last, k: with the crowning moulding and gutter
  function eaves(F,n,cyma){big(()=>{qu(.97);B.mould(F,0,F.L,low?ARL:ARC);ye(1.02);B.panel(F,0,F.L,A1,SO);ye(1.14);B.mould(F,0,F.L,[[0,SO],[.53,SO]]);qu(1.1);B.mould(F,0,F.L,[[.53,SO],[.6,SO]]);qu(.98);B.mould(F,0,F.L,COR);if(cyma){B.mould(F,0,F.L,CYM);mt(MAT.LEAD,LEADC);B.mould(F,0,F.L,[[.74,HC+.33],[.5,HC+.33]])}else{mt(MAT.LEAD,sh(LEADC,.6));B.mould(F,0,F.L,[[.625,HC],[0,HC+.05]])}});
    qu(1.16);for(let i=0;i<n;i++)console_(F,.07+(F.L-.14)*i/(n-1),SO)}
  // gable over an end wall: t is measured plumb above the sloping foot of the wall's top edge
  const RK=.64,Y0=AP-1.13,rk=(s,t)=>Y0+t-M*Math.abs(s-C);
  function gable(F){const c=F.L/2;const poly=(g)=>{const w=(Y0-HC)/M;B.q(F,[c,HC,0],[c+g*w,HC,0],[c+g*w,HC+.001,0],[c,Y0,0],[0,0,1],'f')};big(()=>{ye(1.02);poly(-1);poly(1)});
    const run=(pr,tip,m)=>{for(const g of[-1,1])for(let i=0;i<pr.length-1;i++){const[d0,t0]=pr[i],[d1,t1]=pr[i+1],e=(d,t)=>tip?c+d:Math.min(c+.62,(Y0+t-HC)/M),a0=e(d0,t0),a1=e(d1,t1),l=Math.hypot(t1-t0,d1-d0)||1,nd=(t1-t0)/l,nh=-(d1-d0)/l,k=1/Math.hypot(1,M);B.q(F,[c,Y0+t0,d0],[c+g*a0,Y0+t0-M*a0,d0],[c+g*a1,Y0+t1-M*a1,d1],[c,Y0+t1,d1],[g*M*k*nh,nh*k,nd],Math.abs(nh)>.8?'t':'f',nh<-.3?[.45,.45,.6,.6]:[.9,.9,1,1])}};
    big(()=>{qu(.97);run(low?[[0,0],[.06,.02],[.06,.16],[.13,.27],[0,.27]]:[[0,0],[.035,0],[.035,.09],[.06,.1],[.06,.19],[.13,.25],[.13,.29],[0,.29]]);ye(1.02);run([[0,.29],[0,RK]]);ye(1.14);run([[0,RK],[.53,RK]]);qu(1.1);run([[.53,RK],[.6,RK]]);qu(.98);run([[.6,RK],[.6,RK+.09],[.625,RK+.1],[.625,RK+.12]]);run(low?[[.625,RK+.12],[.74,1.07],[.74,1.13]]:[[.625,RK+.12],[.645,RK+.17],[.66,RK+.24],[.69,RK+.34],[.73,1.06],[.74,1.08],[.74,1.13]],1);mt(MAT.LEAD,LEADC);run([[.74,1.13],[.2,1.13]],1)});
    qu(1.16);const n=10,p=(F.L-.14)/20;for(let i=-n;i<=n;i++){const s=c+i*p,y=Y0+RK-M*Math.abs(s-c);if(y-.2<HC-.12)continue;if(!i){console_(F,c,Y0+RK-M*.06);continue}console_(F,s,y,.125,Math.sign(i)*M)}}
  // ---------------------------------------------------------------- the chapel
  sel(P(C,4),'hero');
  const FW=fr(P(0,0),P(W,0),G,HC,1,1),FS=fr(P(W,0),P(W,L),G,HC,1,1),FE=fr(P(W,L),P(0,L),G,HC,1,1),FN=fr(P(0,L),P(0,0),G,HC,1,1);
  const c1=2.71,c3=9.12,wd=.78;
  const U1=hole(c1,wd,B1,15.47),U2=hole(C+.02,.94,B1,16.76,{r:.94}),U3=hole(c3,wd,B1,15.47),L1=hole(c1,wd,9.0,10.57),L3=hole(c3,wd,9.0,10.57),DO=hole(C+.02,.765,G,10.57);
  big(()=>wall(FW,0,W,G,A0,[U1,U2,U3,L1,L3,DO],ye));
  qu();for(const p of[U1,U2,U3,L1,L3,DO])lining(FW,p,0,.36);
  const band=(F,o={})=>{big(()=>{qu();B.mould(F,0,F.L,low?[[0,B0],[.13,B0+.16],[.13,B0+.2],[.09,B0+.2],[.09,B1],[0,B1]]:[[0,B0],[.03,B0+.015],[.045,B0+.05],[.085,B0+.11],[.13,B0+.15],[.13,B0+.19],[.09,B0+.19],[.09,B1],[0,B1]])})};
  const plinth=(F)=>{big(()=>{qu(.97);B.mould(F,0,F.L,[[.085,G],[.085,PL-.03],[.03,PL],[0,PL]])})};
  for(const F of[FW,FS,FE,FN]){band(F);const two=F===FW||F===FE;if(two||F===FN||F===FS){quoins(F,-1,PL,B0,6,1.13,.58,0);quoins(F,1,PL,B0,6,1.13,.58,0);quoins(F,-1,B1,A0,15,1,.5,0);quoins(F,1,B1,A0,15,1,.5,0)}}
  // plinth stopped at the door
  big(()=>{qu(.97);B.mould(FW,0,C-1.06,[[.085,G],[.085,PL-.03],[.03,PL],[0,PL]],{m1:0});B.mould(FW,C+1.1,W,[[.085,G],[.085,PL-.03],[.03,PL],[0,PL]],{m0:0})});for(const F of[FS,FE,FN])plinth(F);
  eaves(FW,21,0);eaves(FE,21,0);eaves(FN,49,1);eaves(FS,49,1);gable(FW);gable(FE);
  // west windows
  for(const[p,cas]of[[U1,1],[U3,0]]){frame(FW,p,-.36,[14.3],cas?{cas:[[p.a+.075,(p.a+p.z)/2-.05,13.17]]}:{});const c=(p.a+p.z)/2;arch(FW,c,wd,B1,15.47,.3);head(FW,c,wd+.3,15.77,15.97,.4,.38)}
  frame(FW,U2,-.36,[14.3,U2.sp-.02],{cas:[[U2.a+.075,C-.05,13.17]]});
  {const c=(U2.a+U2.z)/2,R=.94,y=U2.sp,n=low?6:16;pane(FW,{a:c-R,z:c+R,y0:y+.03,y1:y+R,sp:y+.03},-.36,3,[58,60,58]);ta();
    const at=(t,r)=>[c+Math.cos(t)*r,y+Math.sin(t)*r],ring=(r0,r1,d,n,t0=0,t1=PI,x=.05)=>{for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,b=t0+(t1-t0)*(i+1)/n,p=at(a,r0),q=at(b,r0),s=at(b,r1),t=at(a,r1);B.q(FW,[...p,d],[...q,d],[...s,d],[...t,d],[0,0,1]);if(x){const m=(a+b)/2;B.q(FW,[...p,d-x],[...q,d-x],[...q,d],[...p,d],[-Math.cos(m),-Math.sin(m),0],'t',[.5,.5,.7,.7]);B.q(FW,[...t,d-x],[...s,d-x],[...s,d],[...t,d],[Math.cos(m),Math.sin(m),0],'t')}}};
    ring(R-.075,R,-.31,n);box(FW,c-.05,c+.05,y,y+R-.04,-.38,-.3,'flr');
    if(!low){mt(MAT.PLAIN,[58,60,58]);for(const r of[.3,.58])ring(r-.008,r+.008,-.345,12,0,PI,0);for(let i=1;i<10;i++)if(i!==5){const t=PI*i/10,p=at(t-.008/.5,.3),q=at(t+.008/.5,.3),s=at(t+.008/.9,R-.07),v=at(t-.008/.9,R-.07);B.q(FW,[...p,-.345],[...q,-.345],[...s,-.345],[...v,-.345],[0,0,1])}}
    // its surround: jambs, imposts, archivolt in two steps
    qu();const w=.24;for(const g of[-1,1]){const a=c+g*R,b=c+g*(R+w);box(FW,Math.min(a,b),Math.max(a,b),B1,y-.34,0,.05,'flr');box(FW,Math.min(c+g*(R+.15),b),Math.max(c+g*(R+.15),b),B1,y-.34,.04,.085,'flr')}
    ring(R,R+.15,.05,n,0,PI,.05);ring(R+.14,R+w,.085,n,0,PI,.085);
    for(const g of[-1,1]){const a=Math.min(c+g*R,c+g*(R+w)),b=a+w;qu(.98);B.q(FW,[c+g*(R-.0),y-.34,.05],[c+g*R,y-.34,-.36],[c+g*R,y,-.36],[c+g*R,y,.05],[-g,0,0],'s');hood(FW,a,b,low?[[0,y-.34],[.08,y-.32],[.15,y-.1],[.15,y],[0,y+.01]]:[[0,y-.36],[.07,y-.35],[.07,y-.32],[.05,y-.31],[.05,y-.22],[.08,y-.18],[.12,y-.12],[.15,y-.09],[.15,y-.02],[.13,y],[0,y+.01]]);
      B.box(FW,g<0?a+w-.02:a-.13,g<0?a+w+.13:a+.02,y-.1,y,-.36,.13,g<0?'frtb':'fltb')}}
  // ground-floor windows: a broad flat frame with a raised edge all round
  for(const p of[L1,L3]){const c=(p.a+p.z)/2;frame(FW,p,-.34,[]);if(!low){mt(MAT.PLAIN,[196,196,190]);}qu();const w=.33,h=wd+w;for(const g of[-1,1])box(FW,g<0?c-h:c+wd,g<0?c-wd:c+h,8.67,10.88,0,.045,g<0?'fl':'fr');box(FW,c-wd,c+wd,10.57,10.88,0,.045,'f');box(FW,c-wd,c+wd,8.67,9.0,0,.045,'f');
    for(const g of[-1,1])box(FW,g<0?c-h-.02:c+h-.07,g<0?c-h+.07:c+h+.02,8.67,10.88,.03,.075,'flr');box(FW,c-h-.02,c+h+.02,8.64,8.73,0,.085,'flrtb');hood(FW,c-h-.02,c+h+.02,low?[[0,10.86],[.16,10.97],[.16,11.01],[0,11.03]]:[[0,10.84],[.045,10.85],[.045,10.88],[.08,10.9],[.1,10.94],[.15,10.97],[.16,11.0],[.16,11.02],[0,11.04]])}
  // west door
  {const c=C+.02,w=.765,d=-.34;mt(MAT.PLAIN,OLIVE);B.panel(FW,c-w,c+w,G,10.57,d,[.9,.9,.7,.7]);const pn=[[7.62,8.62],[8.78,9.45],[9.62,10.38]];for(const g of[-1,1]){const a=g<0?c-w:c;for(const[y0,y1]of pn){mt(MAT.PLAIN,sh(OLIVE,.72));box(FW,a+.12,a+w-.1,y0,y1,d,d+.008,'f');mt(MAT.PLAIN,sh(OLIVE,1.05));box(FW,a+.15,a+w-.13,y0+.035,y1-.035,d,d+.03,'flrtb')}}mt(MAT.PLAIN,sh(OLIVE,.45));box(FW,c-.012,c+.012,G,10.57,d,d+.012,'f');
    qu(.9);box(FW,c-w,c+w,G,7.56,-.4,.1,'ft');arch(FW,c,w,G,10.57,.31,{ear:.085,eh:.5});head(FW,c,w+.31,10.88,11.02,.38,.42,0);mt(MAT.LEAD,LEADC);box(FW,c-w-.78,c+w+.78,11.385,11.43,0,.45,'flrt');mt(MAT.PLAIN,[32,31,30]);box(FW,c+.27,c+.53,10.9,11.01,.04,.055,'f');
    // iron gate before it
    if(!low||1){const F=FW,y0=7.56,y1=8.72;mt(MAT.PLAIN,IRON);for(const y of[y0+.1,y1-.1])box(F,c-w,c+w,y,y+.045,.02,.06,'ftb');const n=12;for(let i=0;i<=n;i++){const s=c-w+.03+(2*w-.06)*i/n,r=i===0||i===n||i===6?.024:.011;box(F,s-r,s+r,y0,y1+(i%2?0:.05),.03-r+.01,.04+r,low?'f':'flr');if(!low)B.lathe(...F.at(s,.04).slice(0,2),[[.012,y1],[.03,y1+.05],[0,y1+.17]],4)}box(F,c-.17,c+.17,8.16,8.28,.02,.09,'flrtb');sel(P(C,4),'hero')}}
  // notice boards and the gratings in the plinth
  for(const[a,z,t]of[[3.97,4.7,0],[7.17,7.88,1]]){mt(MAT.PLAIN,[104,100,110]);box(FW,a,z,8.97,9.5,0,.045,'flrtb');mt(MAT.PLAIN,[70,68,76]);box(FW,a-.04,z+.04,9.5,9.54,0,.075,'flrtb');if(t){const r=[178,52,62];for(const[q,y,w]of[["THE QUEEN'S CHAPEL",9.415,.56],["ST. JAMES'S PALACE",9.345,.52]])sign(B,FW,(a+z)/2-w/2,(a+z)/2+w/2,y-.03,y+.035,.049,ctx.txt(q,'serif'),r)}if(!low){mt(MAT.PLAIN,t?[146,84,98]:[140,134,142]);for(let i=0;i<9;i++){const w=.29-.03*((i*7)%4);box(FW,(a+z)/2-w,(a+z)/2+w,9.0+i*.036,9.011+i*.036,.04,.047,'f')}}}
  mt(MAT.PLAIN,[28,28,28]);for(const s of[2.6,8.63,9.52])box(FW,s-.14,s+.14,7.68,7.88,.07,.092,'f');
  // north wall: tall windows under triangular pediments on scrolled consoles; rainwater pipes
  function sideWin(F,c,y1=15.3){const p={a:c-.76,z:c+.76,y0:B1,y1,sp:y1};qu();lining(F,p,0,.36);frame(F,p,-.36,[13.2,14.4]);arch(F,c,.76,B1,y1,.27,{ear:0});
    const h=1.03,y=y1+.27;qu(.97);box(F,c-h,c+h,y,y+.42,0,.05,'flr');for(const g of[-1,1]){const s=c+g*(h+.13);const pr=low?[[0,y-.5],[.1,y-.45],[.14,y-.1],[.3,y+.3],[.3,y+.42],[0,y+.42]]:[[0,y-.5],[.07,y-.49],[.1,y-.42],[.09,y-.34],[.13,y-.3],[.12,y-.2],[.1,y-.05],[.13,y+.1],[.22,y+.2],[.3,y+.26],[.32,y+.34],[.29,y+.42],[0,y+.42]];qu();B.mould(F,s-.12,s+.12,pr,{m0:0,m1:0})}
    const yc=y+.42,a=c-h-.27,z=c+h+.27;qu(.97);hood(F,a,z,low?[[0,yc],[.2,yc+.08],[.36,yc+.1],[.36,yc+.2],[0,yc+.21]]:[[0,yc],[.05,yc+.01],[.05,yc+.05],[.14,yc+.09],[.33,yc+.1],[.33,yc+.17],[.36,yc+.2],[0,yc+.21]]);
    // the little gable
    const w=(z-a)/2+.36,r=.72,T=.17,pt=(s,d)=>yc+.2+r*(1-Math.abs(s-c)/w)+d;for(const g of[-1,1]){const e=c+g*w;B.q(F,[c,yc+.2,.04],[e,yc+.2,.04],[e,yc+.201,.04],[c,pt(c,0),.04],[0,0,1],'f',[.8,.8,.7,.6]);B.q(F,[c,pt(c,0),.36],[e,pt(e,0),.36],[e,pt(e,T),.36],[c,pt(c,T),.36],[0,0,1]);B.q(F,[c,pt(c,0),.05],[e,pt(e,0),.05],[e,pt(e,0),.36],[c,pt(c,0),.36],[0,-1,0],'t',[.4,.4,.6,.6]);B.q(F,[e,pt(e,0),0],[e,pt(e,0),.36],[e,pt(e,T),.36],[e,pt(e,T),0],[g,0,0],'s');mt(MAT.LEAD,LEADC);B.q(F,[c,pt(c,T),0],[e,pt(e,T),0],[e,pt(e,T),.38],[c,pt(c,T),.38],[g*.3,.95,0],'t');qu(.97)}}
  const sides=[4.85,13.2,21.55],NW=sides.map(e=>({c:L-e}));
  big(()=>{wall(FN,0,L,G,A0,NW.map(q=>hole(q.c,.76,B1,15.3)),ye);wall(FS,0,L,G,A0,[],ye)});
  for(const q of NW)sideWin(FN,q.c);
  const down=(F,s,y1=19.3)=>{pipe(F,s,G,y1,.02,PIPE);if(!low){mt(MAT.PLAIN,PIPE);box(F,s-.05,s+.05,y1+.2,SO-.02,.1,.2,'flr')}};
  for(const e of[2.1,8.08,16.6,24.9])down(FN,L-e);
  // east end, towards the garden: the great three-light window
  eastEnd(FE);
  function eastEnd(F){const c=F.L/2,R=1.2,y=14.9,y0=B1+.25,si=.72,g1=1.72,A=hole(c,R,y0,y+R,{r:R}),S=[-1,1].map(g=>hole(c+g*(g1+si),si,y0,y-.55));big(()=>wall(F,0,F.L,G,A0,[A,...S],ye));qu();for(const p of[A,...S])lining(F,p,0,.36);frame(F,A,-.36,[13.4,A.sp-.02]);for(const p of S)frame(F,p,-.36,[13.4]);
    pane(F,{a:c-R,z:c+R,y0:y+.03,y1:y+R,sp:y+.03},-.36,10,[58,60,58]);ta();box(F,c-.05,c+.05,y,y+R-.03,-.38,-.3,'flr');const n=low?8:20;
    qu();for(let i=0;i<n;i++){const a=PI*i/n,b=PI*(i+1)/n,q=(t,r)=>[c+Math.cos(t)*r,y+Math.sin(t)*r];for(const[r0,r1,d]of[[R,R+.2,.06],[R+.18,R+.34,.11]]){B.q(F,[...q(a,r0),d],[...q(b,r0),d],[...q(b,r1),d],[...q(a,r1),d],[0,0,1]);B.q(F,[...q(a,r1),0],[...q(b,r1),0],[...q(b,r1),d],[...q(a,r1),d],[Math.cos(a),Math.sin(a),0],'t')}}
    for(const s of[c-g1+.26,c+g1-.26,c-g1-2*si-.26,c+g1+2*si+.26]){const w=.19;box(F,s-w-.05,s+w+.05,y0,y0+.25,0,.2,'flrt');box(F,s-w,s+w,y0+.25,y-.75,0,.14,'flr');hood(F,s-w,s+w,[[.14,y-.8],[.18,y-.76],[.15,y-.72],[.2,y-.58],[.2,y-.5],[0,y-.5]])}
    for(const g of[-1,1]){const a=g<0?c-g1-2*si-.5:c+R+.02,b=g<0?c-R-.02:c+g1+2*si+.5;qu(.98);box(F,a,b,y-.5,y-.3,0,.15,'flrb');hood(F,a,b,CR(y-.3,.34,.34))}qu();box(F,c-g1-2*si-.55,c+g1+2*si+.55,B1,y0,0,.14,'flrt')}
  // roof: lead at the front and along the gutters, stone slates above; two vents astride the ridge
  {sel(P(C,8),'hero');const up=s=>HC+.33+M*(Math.min(s,W-s)+.74)-.05,face=(g,e0,e1,a0,a1,m,c)=>{const S=a=>g<0?a:W-a,q=[[a0,e0],[a0,e1],[a1,e1],[a1,e0]].map(([a,e])=>[...P(S(a),e),up(a)]),k=1/Math.hypot(1,M),n=[U[0]*g*M*k,U[1]*g*M*k,k];mt(m,c);const I=q.map((p,i)=>B.v(p[0],p[1],p[2],n[0],n[1],n[2],[e0,e1,e1,e0][i],[a0,a0,a1,a1][i]*1.11,1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])};
    big(()=>{for(const g of[-1,1]){face(g,-.5,2.3,-.5,C,MAT.LEAD,[146,150,152]);face(g,L-1.2,L+.5,-.5,C,MAT.LEAD,[146,150,152]);face(g,2.3,L-1.2,-.5,1.9,MAT.LEAD,LEADC);face(g,2.3,L-1.2,1.9,C,MAT.SLATE,SLATE)}});
    const rd=AP-.05;mt(MAT.LEAD,LEADC);{const F=fr(P(C+.13,2.3),P(C+.13,L-1.2),0,0,0,0,0),H=fr(P(C-.13,L-1.2),P(C-.13,2.3),0,0,0,0,0);for(const q of[F,H])B.q(q,[0,rd-.1,0],[q.L,rd-.1,0],[q.L,rd+.05,-.13],[0,rd+.05,-.13],[0,.8,.6],'t')}
    const vent=(s,e,w,h)=>{const ye2=()=>ye(.98);K.box4(P(s,e),Math.atan2(E[1],E[0]),w,w,0,0,F=>{ye2();B.panel(F,0,F.L,rd-.75,h-.2);qu(.95);B.mould(F,0,F.L,[[0,h-.24],[.05,h-.22],[.13,h-.12],[.13,h],[0,h]],{m0:1,m1:1})});K.cap(K.grow(K.box4(P(s,e),Math.atan2(E[1],E[0]),w,w,0,0,()=>{}),.13),h,QU,MAT.STUCCO);mt(MAT.PLAIN,[52,48,48]);B.lathe(...P(s,e),[[.17,h],[.17,h+.4],[.1,h+.42],[0,h+.42]],8)};
    vent(C,1.15,.78,24.68);vent(C,7.8,.9,24.66)}
  // ---------------------------------------------------------------- the Dean's residence
  sel(P(15,6),'hero');const GW=fr(P(W,DE),P(DS,DE),G,DT,0,1),GS=fr(P(DS,DE),P(DS,D2),G,DT,1,1),GE=fr(P(DS,D2),P(15,D2),G,DT,1,0),GT=fr(P(15,D2),P(15,23.8),G,DT,0,1),GZ=fr(P(15,23.8),P(W,23.8),G,DT,1,0);
  const wx=s=>s-W,T0=17.36,dw=[13.75,16.58].map(wx),UP=dw.map(c=>hole(c,.72,DB,15.16)),DN=dw.map(c=>hole(c,.72,8.72,10.52)),SWN=hole(11.27-DE,.5,12.14,14.42);
  big(()=>{wall(GW,0,GW.L,G,T0,[...UP,...DN],ye);wall(GS,0,GS.L,G,T0,[SWN],ye);wall(GE,0,GE.L,G,T0,[],ye);wall(GT,0,GT.L,G,T0,[hole(2.4,.5,12.4,14.6),hole(5.6,.5,12.4,14.6),hole(2.4,.5,8.6,10.6),hole(5.6,.5,8.6,10.6)].map(p=>({...p,k:'sash',D:.14,f:TAU})),ye);wall(GZ,0,GZ.L,G,T0,[],ye)});
  for(const F of[GW,GS,GE,GT,GZ])big(()=>{qu();B.mould(F,0,F.L,[[0,DB-.33],[.055,DB-.32],[.055,DB-.02],[0,DB]]);qu(.97);B.mould(F,0,F.L,[[.05,G],[.05,8.24],[.02,8.27],[0,8.27]]);qu();B.mould(F,0,F.L,low?[[0,T0],[.05,T0],[.05,17.68],[.26,17.8],[.26,17.87],[0,17.9]]:[[0,T0],[.05,T0+.01],[.05,17.68],[.09,17.72],[.13,17.76],[.24,17.79],[.24,17.84],[.28,17.87],[.28,17.9],[.04,17.93]]);ye(1.02);B.panel(F,0,F.L,17.9,DT,.0);mt(MAT.LEAD,GREY);B.mould(F,0,F.L,[[0,DT-.02],[.05,DT-.01],[.05,DT+.03],[-.3,DT+.05],[-.3,DT-.4]])});
  quoins(GW,1,8.27,DB-.33,7,.98,.47,1);quoins(GW,1,DB,T0,11,.98,.47,0);quoins(GS,-1,8.27,DB-.33,7,.98,.53,1);quoins(GS,-1,DB,T0,11,.98,.53,0);
  // the flat behind its parapet
  mt(MAT.LEAD,LEADC);B.poly([P(W-.1,DE),P(DS,DE),P(DS,D2),P(15,D2),P(15,23.8),P(W-.1,23.8)],[],DT-.35,1,ctx.triF);
  const sash=(F,p,ny,d=-.36)=>{const e=.06;qu();lining(F,p,0,-d);pane(F,{a:p.a+e,z:p.z-e,y0:p.y0+e,y1:p.y1-e,sp:99},d,3,TAU);ta();const x=d+.045;box(F,p.a,p.a+e,p.y0,p.y1,d,x,'fr');box(F,p.z-e,p.z,p.y0,p.y1,d,x,'fl');box(F,p.a+e,p.z-e,p.y1-e,p.y1,d,x,'fb');box(F,p.a+e,p.z-e,p.y0,p.y0+e*1.3,d,x,'ft');const w=p.z-p.a-2*e,h=p.y1-p.y0-2*e;box(F,p.a+e,p.z-e,p.y0+e+h/2-.022,p.y0+e+h/2+.022,d,x-.005,'ftb');for(let i=1;i<4;i++)box(F,p.a+e+w*i/4-.011,p.a+e+w*i/4+.011,p.y0+e,p.y1-e,d,d+.02,low?'f':'flr');for(let i=1;i<ny*2;i++)if(i!==ny)box(F,p.a+e,p.z-e,p.y0+e+h*i/ny/2-.011,p.y0+e+h*i/ny/2+.011,d,d+.02,low?'f':'ftb')};
  UP.forEach((p,i)=>{sash(GW,p,4);arch(GW,dw[i],.72,DB,15.16,.245,{ear:0});head(GW,dw[i],.965,15.4,15.62,.33,.32)});
  DN.forEach((p,i)=>{const c=dw[i];sash(GW,p,2);arch(GW,c,.72,8.72,10.52,.255,{ear:.06,eh:.38});qu();box(GW,c-1.0,c+1.0,8.5,8.72,0,.085,'flrtb');
    // three stepped keystones
    for(const[x0,x1,w0,w1,y,d]of[[-.27,-.13,-.37,-.17,11.0,.12],[.13,.27,.17,.37,11.0,.12],[-.13,.13,-.18,.18,11.14,.16]]){const b=x0===-.13?10.49:10.52;B.q(GW,[c+x0,b,d],[c+x1,b,d],[c+w1,y,d],[c+w0,y,d],[0,0,1]);B.q(GW,[c+x0,b,0],[c+x0,b,d],[c+w0,y,d],[c+w0,y,0],[-1,0,0],'s',[.7,.8,.9,.8]);B.q(GW,[c+x1,b,0],[c+x1,b,d],[c+w1,y,d],[c+w1,y,0],[1,0,0],'s',[.7,.8,.9,.8]);B.q(GW,[c+w0,y,0],[c+w1,y,0],[c+w1,y,d],[c+w0,y,d],[0,1,0],'t');B.q(GW,[c+x0,b,-.2],[c+x1,b,-.2],[c+x1,b,d],[c+x0,b,d],[0,-1,0],'t',[.4,.4,.6,.6])}});
  sash(GS,SWN,2,-.3);mt(MAT.PLAIN,[40,40,40]);for(const[e,y]of[[11.4,16],[2.5,7.72]])box(GS,e-DE-.14,e-DE+.14,y-.1,y+.1,0,y<9?.06:.012,'f');
  pipe(GS,12.44-DE,G,17.1,0,[104,106,108]);if(!low)pipe(GS,12.27-DE,14.6,17.1,0,[104,106,108]);pipe(GW,.16,G,16.55,.0,[104,106,112]);
  // chimneys on the south wall
  const stack=(s,e,wS,wE,h,n)=>{const Q=K.box4(P(s,e),Math.atan2(E[1],E[0]),wE,wS,0,0,F=>{big(()=>{ye(1.02);B.panel(F,0,F.L,DT-.4,h-.25)});qu(.97);B.mould(F,0,F.L,[[0,h-.3],[.05,h-.28],[.14,h-.12],[.14,h-.04],[0,h]],{m0:1,m1:1})});K.cap(K.grow(Q,.13),h-.04,QU,MAT.STUCCO);for(let i=0;i<n;i++){const t=(i-(n-1)/2)*.58,p=P(s,e+t-.15);mt(MAT.PLAIN,[92,80,78]);B.lathe(p[0],p[1],[[.2,h-.04],[.17,h+.35],[.15,h+.58],[.08,h+.66],[0,h+.66]],low?5:9);mt(MAT.PLAIN,[20,18,18]);const F=new Frame([P(s+.178,e+t-.25),P(s+.178,e+t-.05)]);F.R=null;B.panel(F,0,F.L,h+.2,h+.5,.01)}};
  stack(DS-.43,8.55,.86,2.9,21.0,3);stack(13.6,16.6,.8,1.5,20.3,2);
  // spear railing in front of the residence, with its gate
  {const a=P(W+.12,-.1),b=P(DS-.35,-.1),c=P(DS+.12,.3),d=P(DS+.1,DE);rail(a,b,7.46,1.22,{p:.155,std:12});rail(b,c,7.46,1.22,{p:.155});rail(c,d,7.46,1.22,{p:.155})}
  const col=(...q)=>{for(let i=0;i<q.length-1;i++){const a=P(...q[i]),b=P(...q[i+1]);ctx.colliders.push(['w',a[0],a[1],b[0],b[1]])}};
  col([0,L],[0,0],[W,0],[W,DE],[DS,DE],[DS,D2],[15,D2],[15,23.8],[W,23.8],[W,L],[0,L]);
  // paving out to the kerb as it is now (the map's own paving stops short of it)
  const pave=Q=>{const V=[];Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/2.5));for(let k=0;k<n;k++)V.push(P(p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n))});sel(P(...Q[0]),'ground');const f=B.flag;B.flag=1;mt(MAT.YORK,[142,137,129]);
    const I=V.map(p=>B.v(p[0],p[1],ctx.raw(...p)+.007,0,0,1,p[0],p[1],0,0,1)),T=ctx.triF(V,[]).flat();for(let i=0;i<T.length;i+=3){const[a,b,c]=[T[i],T[i+1],T[i+2]],A=V[a],C=V[b],D=V[c];(C[0]-A[0])*(D[1]-A[1])-(C[1]-A[1])*(D[0]-A[0])>0?B.tri(I[a],I[b],I[c]):B.tri(I[a],I[c],I[b])}B.flag=f};
  for(const Q of PAVE)pave(Q);
  // the yard beside the east end, where the map's outline of the two buildings reached further than their walls
  for(const b of ctx.D.b)if(OURS.includes(b.i)){const q=[];for(let i=0;i<b.p.length;i+=2)q.push(inv(b.p[i]/100,b.p[i+1]/100));pave(q)}
  wallside(ctx,K,P);
}
