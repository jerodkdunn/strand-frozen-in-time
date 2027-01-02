// The Italian Gardens at the head of the Long Water, Kensington Gardens (1860-61): four basins round a small central one, the pump house, the Tazza fountain and the
// water nymphs, balustrades and urns, and the seat with Jenner's statue. Local plan: e runs east across the axis, n runs up it from the middle of the central basin.
import{MAT,Frame,rng}from'./builder.js?v=87c20b03';import{glass,reveal,sign}from'./facade.js?v=87c20b03';import{lump}from'./orders.js?v=87c20b03';
const O=[-3667.95,84.25],T=[-.1386,.99035],N=[T[1],-T[0]],AX=Math.atan2(N[1],N[0]),PI=Math.PI;
const P=(e,n)=>[O[0]+N[0]*e+T[0]*n,O[1]+N[1]*e+T[1]*n],inv=(x,y)=>{const u=x-O[0],v=y-O[1];return[u*N[0]+v*N[1],u*T[0]+v*T[1]]};
const G=16.4,TOP=G+1.15,WATER=14.83,POOL=15.12; // terrace, top of every pedestal and rail, the Long Water, the Tazza's pool
// the surveyed outlines
const OCT=[[2.35,-8,7.3,-3.1,16.6,-3.1,21.6,-8,21.6,-29.8,16.8,-34.6,7.4,-34.7,2.2,-29.8],[2.1,6.5,7.3,1.7,16.4,1.6,21.55,6.5,21.5,28.6,16.5,33.35,7.3,33.4,2,28.6],[-2.75,-8.1,-8.2,-3,-17.5,-3.1,-22.1,-8.1,-22.1,-29.9,-17.1,-35.1,-7.6,-34.9,-2.8,-29.8],[-2.85,6.5,-7.7,1.6,-17.3,1.6,-22.1,6.5,-22.1,28.6,-17.6,33.4,-8,33.45,-2.9,28.6]].map(a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i],a[i+1]]);let s=0;r.forEach((p,i)=>{const q=r[(i+1)%r.length];s+=p[0]*q[1]-q[0]*p[1]});return s<0?r.reverse():r});
const MID=[[-1.2,-3.5],[1.1,-3.4],[2.75,-1.75],[2.75,.55],[1,2.2],[-1.4,2.2],[-3,.5],[-2.9,-1.9]];
const STONE=[150,143,128],WORN=[136,129,114],RIM=[112,106,95],HOUSE=[178,169,150],IRON=[30,32,34],MOSS=[50,48,37],WET=[232,238,242],PAVE=[122,112,99];
const LUMP=lump;let B,ctx,low;
const set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f},sel=(e,n,k='hero')=>{const p=P(e,n);B.sel(p[0],p[1],k)};
const fr=(...a)=>{const F=new Frame(a.map(p=>P(...p)));F.R=null;return F};
const turn=(Q,i)=>{const n=Q.length,a=Q[(i+n-1)%n],p=Q[i],b=Q[(i+1)%n],x=p[0]-a[0],y=p[1]-a[1],u=b[0]-p[0],v=b[1]-p[1];return Math.tan(Math.atan2(x*v-y*u,x*u+y*v)/2)};
// one moulded outline all round a closed shape (corners anticlockwise, in the local plan)
const ring=(Q,pr)=>{const n=Q.length;for(let i=0;i<n;i++){const F=new Frame([P(...Q[i]),P(...Q[(i+1)%n])],turn(Q,i),turn(Q,(i+1)%n));F.R=null;B.mould(F,0,F.L,pr)}};
const sq=(e,n,a,b=a)=>[[e-a,n-b],[e+a,n-b],[e+a,n+b],[e-a,n+b]];
const top=(Q,h)=>B.poly(Q.map(q=>P(...q)),[],h,1,ctx.triF);
const block=(e,n,a,b,pr)=>{ring(sq(e,n,a,b),pr);const d=pr.at(-1)[0];top(sq(e,n,a+d,b+d),pr.at(-1)[1])};
const lathe=(e,n,pr,seg,o)=>{const p=P(e,n);B.lathe(p[0],p[1],pr,seg,o)};
// a thin three-sided strand through points of the plan [e,n,h]
function strand(Q,w0,w1){const q=Q.map(a=>{const p=P(a[0],a[1]);return[p[0],p[1],a[2]]}),m=q.length-1;for(let k=0;k<3;k++){const a0=k*2.094+.5,a1=a0+2.094,am=a0+1.047;let pa,pb;for(let i=0;i<=m;i++){const w=w0+(w1-w0)*i/m,a=B.v(q[i][0]+Math.cos(a0)*w,q[i][1]+Math.sin(a0)*w,q[i][2],Math.cos(am),Math.sin(am),.3,0,q[i][2],0,0,1),b=B.v(q[i][0]+Math.cos(a1)*w,q[i][1]+Math.sin(a1)*w,q[i][2],Math.cos(am),Math.sin(am),.3,0,q[i][2],0,0,1);if(i){B.tri(pa,pb,b);B.tri(pa,b,a)}pa=a;pb=b}}}
const jet=(e,n,h,H,w,seed)=>{const r=rng(seed),k=low?4:9;set(MAT.PLAIN,[246,249,252]);B.emis=20;for(let i=0;i<k;i++){const a=i*2.4,t=H*(i?.35+.6*r():1),d=i?w*(.25+r()*.9):.03,x=()=>(r()-.5)*w*.35;strand([[e+x()*.5,n+x()*.5,h],[e+Math.cos(a)*d*.3+x(),n+Math.sin(a)*d*.3+x(),h+t*.45],[e+Math.cos(a)*d*.55+x(),n+Math.sin(a)*d*.55+x(),h+t*.8],[e+Math.cos(a)*d*.8,n+Math.sin(a)*d*.8,h+t],...(low?[]:[[e+Math.cos(a)*d*1.5,n+Math.sin(a)*d*1.5,h+t*.72]])],w*.26,w*.1)}B.emis=0};
export function plan(c){const{D}=c,I=c.inst||{};
  const inn=(x,y,m=0)=>{const[e,n]=inv(x,y);return e>-27-m&&e<26.6+m&&n>-47-m&&n<53+m};
  for(const b of D.b)if(b.i===8197||b.o===8197)b.hero='italian';
  D.fence=D.fence.filter(f=>{const q=f[1].map(p=>inv(...p));return!(q.every(([e,n])=>Math.abs(e)<27&&n>-47&&n<54)&&!(q.some(([e,n])=>n>53.2)))});
  // the map's own ground is left out where the paving and the basins cover all of it: its large triangles came up through both
  {const{v,i}=D.g,ok=Array.from({length:v.length/3},(_,k)=>{const[e,n]=inv(v[k*3]/100,v[k*3+1]/100);return e>-25.8&&e<25.4&&n>-38.7&&n<38.5}),o=[];for(let k=0;k<i.length;k+=3)if(!(ok[i[k]]&&ok[i[k+1]]&&ok[i[k+2]]))o.push(i[k],i[k+1],i[k+2]);D.g={...D.g,i:o}}
  if(D.pt?.tree){const k=D.pt.tree.map(t=>{const[e,n]=inv(t[0],t[1]);return!(Math.abs(e)<26.8&&n>-47.5&&n<51.5)});D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  const wet=(x,y)=>{const[e,n]=inv(x,y);if(Math.hypot(e,n+46)<5.4||Math.hypot(e,n+.6)<3.6)return true;if(Math.abs(e)<6.4&&n>38&&n<51.2)return true;return OCT.some(o=>{let c=false;for(let i=0,j=o.length-1;i<o.length;j=i++)if((o[i][1]>n)!==(o[j][1]>n)&&e<(o[j][0]-o[i][0])*(n-o[i][1])/(o[j][1]-o[i][1])+o[i][0])c=!c;return c})};
  if(I.person)I.person=I.person.filter(q=>!wet(q[0],q[1])&&!(inn(q[0],q[1])&&(Math.abs(inv(q[0],q[1])[0]-25.5)<1.2||inv(q[0],q[1])[1]<-38)));
  for(const k of['bench','bin','lamp'])if(I[k])I[k]=I[k].filter(q=>{const[e,n]=inv(q[0],q[1]);return!(k!=='bench'&&inn(q[0],q[1]))&&!(Math.abs(e-25)<1.8&&Math.abs(n+.6)<2.9)})
}
export function build(c){ctx=c;B=c.B;low=B.low;B.R=null;B.ao=1;B.emis=0;B.flag=0;B.p2=0;
  for(const f of[paving,basins,house,tazza,terrace,sides,jenner])f();B.bake=false;B.flag=0;B.emis=0}
// ---- flagstones between the basins, laid on the ground as surveyed
function paving(){const z=(e,n)=>ctx.raw(...P(e,n))+.05,v=(e,n)=>{const p=P(e,n);return B.v(p[0],p[1],z(e,n),0,0,1,n,e,1/2048,1/2048,1)},st=low?4:2.2;set(MAT.YORK,PAVE,1);
  const rect=(a,b,c,d)=>{const i=Math.max(1,Math.round((b-a)/st)),j=Math.max(1,Math.round((d-c)/st));for(let x=0;x<i;x++)for(let y=0;y<j;y++){const e0=a+(b-a)*x/i,e1=a+(b-a)*(x+1)/i,n0=c+(d-c)*y/j,n1=c+(d-c)*(y+1)/j;sel(e0,n0);const A=v(e0,n0),q=v(e1,n0),C=v(e1,n1),D=v(e0,n1);B.tri(A,q,C);B.tri(A,C,D)}};
  const W=-25.9,E=25.5;rect(W,E,-38.8,-34.85);rect(W,E,-3.05,1.65);rect(W,E,33.4,38.55);for(const[c,d]of[[-34.9,-3],[1.6,33.45]]){rect(W,-22.1,c,d);rect(-2.8,2.15,c,d);rect(21.58,E,c,d)}
  // the cut corners of the basins
  for(const o of OCT){const x=o.map(p=>p[0]),y=o.map(p=>p[1]),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),d=Math.max(...y);for(const[e,n,se,sn]of[[a,c,1,1],[b,c,-1,1],[b,d,-1,-1],[a,d,1,-1]]){sel(e,n);const A=v(e-se*.2,n-sn*.2),q=v(e+se*5.1,n-sn*.2),C=v(e-se*.2,n+sn*5.1);B.tri(A,q,C)}}
  // inside the two quarter curves of the balustrade
  sel(0,-42);for(const g of[-1,1]){const v=(e,n)=>{const p=P(e,n);return B.v(p[0],p[1],z(e,n)+.07,0,0,1,n,e,1/2048,1/2048,1)},c=v(g*8,-38.75),m=low?4:8;let p;for(let i=0;i<=m;i++){const t=PI/2*i/m,q=v(g*(8+4.6*Math.cos(t)),-38.75-4.6*Math.sin(t));if(p)g>0?B.tri(c,q,p):B.tri(c,p,q);p=q}}
  // round the Tazza's pool, out to the balustrades
  const k=low?8:16;let pr=null;sel(0,-42);for(let i=0;i<=k;i++){const t=PI*(.045+.91*i/k),c=Math.cos(t),s=Math.sin(t),e=[4.9*c,-46+4.9*s];let r=7.2/Math.max(s,.01);if(Math.abs(r*c)>8){r=Math.min(r,8/Math.abs(c));const q=-46+r*s;if(q>-43.3){/* inside the quarter curve */let w=r;while(w<14){const u=Math.abs(w*c),h=-46+w*s;if(h>-38.8||Math.hypot(u-8.2,h+38.9)<4.3===false&&h>-43.3&&u>8.2||u>12.4)break;w+=.1}r=w}}
    const row=[0,.5,1].map(f=>[e[0]+(r-4.9)*c*f,e[1]+(r-4.9)*s*f]).map(q=>v(...q));if(pr)for(let j=0;j<2;j++){B.tri(pr[j],pr[j+1],row[j+1]);B.tri(pr[j],row[j+1],row[j])}pr=row}
  B.flag=0}
// ---- the four basins and the octagon in the middle
function basins(){
  const g=G-.12;B.bake=false;OCT.forEach((o,i)=>{const c=[(Math.min(...o.map(p=>p[0]))+Math.max(...o.map(p=>p[0])))/2,(Math.min(...o.map(p=>p[1]))+Math.max(...o.map(p=>p[1])))/2];sel(...c);set(MAT.ASHLAR,RIM);
    ring(o,low?[[.2,g-.25],[.22,g+.3],[.05,g+.39],[-.28,g+.34],[-.36,g-.5]]:[[.16,g-.25],[.18,g+.1],[.27,g+.2],[.2,g+.34],[.02,g+.385],[-.18,g+.35],[-.28,g+.2],[-.2,g+.05],[-.36,g+.02],[-.38,g-.6]]);
    for(let k=0;k<o.length;k++){const a=o[k],b=o[(k+1)%o.length],p=P(...a),q=P(...b);ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])}
    // a rosette of stone under the jets, and a ring of thin falls
    set(MAT.PLAIN,MOSS);lathe(...c,[[.62,15.6],[.66,16.2],[.5,16.3],[.25,16.34],[.2,16.5],[0,16.5]],8);jet(c[0],c[1],16.4,2.3,.2,i+3);set(MAT.PLAIN,WET);B.emis=14;const m=low?4:8;for(let k=0;k<m;k++){const a=k*2*PI/m,f=r=>[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r];strand((low?[0,.5,1]:[0,.25,.5,.75,1]).map(t=>[...f(.5+2*t),16.2+5.2*t*(1-t)]),.03,.05)}B.emis=0});
  sel(0,0);B.bake=true;set(MAT.ASHLAR,[190,172,134]);ring(MID,low?[[.3,G-.2],[.3,G+.15],[.2,G+.2],[.12,G+.36],[.22,G+.5],[-.15,G+.5],[-.2,G-.1]]:[[.36,G-.2],[.36,G+.14],[.3,G+.17],[.24,G+.2],[.13,G+.27],[.1,G+.36],[.13,G+.4],[.24,G+.44],[.26,G+.52],[.2,G+.57],[-.08,G+.57],[-.14,G+.52],[-.16,G+.4],[-.3,G+.1]]);B.bake=false;
  set(MAT.PLAIN,[40,54,46],8);top(MID.map(p=>[p[0]*.97,(p[1]+.6)*.97-.6]),G+.34);B.flag=0;jet(-.1,-.6,G+.34,3.1,.3,1);{const p=P(0,-.6);ctx.colliders.push([p[0],p[1],3.1])}}
// ---- the pump house: an arcaded pavilion of Portland stone under a pantiled roof, its chimney dressed up as a tower
const HW=-6.18,HE=6.04,HS=38.6,HN=50.8,FL=17.04,SP=19.47,AR=.915,CB=21.1;
function house(){const C=[[HW,HS],[HE,HS],[HE,HN],[HW,HN]],cx=(HW+HE)/2,cn=(HS+HN)/2;
  C.forEach((a,k)=>{const b=C[(k+1)%4],F=fr(a,b),L=F.L,X=[0,1,2].map(i=>L/2+(i-1)*3.22);sel((a[0]+b[0])/2,(a[1]+b[1])/2);const on=(i,h)=>k===0?'open':k===1?['open','door','win'][i]:k===3?['win','door','open'][i]:'blind',d=-.07;
    B.bake=true;set(MAT.ASHLAR,HOUSE);
    // plinth, banded corner piers
    B.mould(F,0,L,[[.12,G-.5],[.12,FL-.16],[.06,FL-.08],[.06,FL]],{m0:1,m1:1});set(MAT.PLAIN,HOUSE);const nq=low?1:12,qh=(CB-FL)/12;for(const s of[0,L-.92])for(let i=0;i<nq;i++){const y=FL+(low?0:i*qh);B.box(F,s,s+.92,y+(low?0:.022),y+(low?CB-FL:qh-.022),-.05,.05,low?'flr':'flrt')}
    // the wall with its arches
    set(MAT.PLAIN,HOUSE);const yT=CB-.2,n=low?4:10;let s=.92;for(let i=0;i<3;i++){const c=X[i];B.panel(F,s,c-AR,FL,SP,d);B.panel(F,i?(X[i-1]+c)/2:.92,c-AR,SP,CB,d);B.panel(F,c+AR,i<2?(X[i+1]+c)/2:L-.92,SP,CB,d);s=c+AR;
      for(let j=0;j<n;j++){const t0=PI*(1-j/n),t1=PI*(1-(j+1)/n),p=(t,r)=>[c+Math.cos(t)*r,SP+Math.sin(t)*r],A=p(t0,AR),b1=p(t1,AR),A2=p(t0,1.4),b2=p(t1,1.4),tm=(t0+t1)/2;B.q(F,[...A,d],[...b1,d],[b1[0],CB,d],[A[0],CB,d],[0,0,1]);B.bake=false;
        // archivolt in two steps
        const M=p(t0,1.12),M1=p(t1,1.12);B.q(F,[...A,d+.05],[...b1,d+.05],[...M1,d+.05],[...M,d+.05],[0,0,1]);B.q(F,[...M,d+.09],[...M1,d+.09],[...b2,d+.13],[...A2,d+.13],[Math.cos(tm)*-.15,Math.sin(tm)*-.15,1],'f',[.8,.8,1,1]);if(!low)B.q(F,[...A2,d],[...b2,d],[...b2,d+.13],[...A2,d+.13],[Math.cos(tm),Math.sin(tm),0],'t');
        // soffit
        B.q(F,[...A,d+.05],[...b1,d+.05],[...b1,-.42],[...A,-.42],[-Math.cos(tm),-Math.sin(tm),0],'t',[.8,.8,.45,.45]);B.bake=true}
      B.bake=false;for(const g of[-1,1])B.q(F,[c+g*AR,FL,d+.02],[c+g*AR,SP,d+.02],[c+g*AR,SP,-.42],[c+g*AR,FL,-.42],[-g,0,0],'s',[.85,.9,.5,.45]);
      // mask on the keystone
      B.box(F,c-.17,c+.17,SP+AR-.05,SP+1.45,d,d+.22,'flrtb');if(!low&&k!==2){lump(B,F,c,SP+1.14,.14,.2,.17,d+.2);lump(B,F,c,SP+1.3,.19,.1,.12,d+.2)}
      const kd=on(i);B.bake=true;if(kd!=='open'){const dd=-.42;if(kd==='door'){set(MAT.PLAIN,[26,27,28]);B.panel(F,c-AR,c+AR,FL-.5,SP+AR,dd);B.bake=false;for(const g of[-1,1])for(const[y0,y1]of[[FL+.1,FL+1],[FL+1.15,SP-.1]])B.box(F,c+g*.45-.3,c+g*.45+.3,y0,y1,dd,dd+.04,'flrtb');if(!low)B.box(F,c-.04,c+.04,FL,SP,dd,dd+.07,'flr')}else if(kd==='win'){glass(B,F,c-AR,c+AR,FL+.5,SP+AR,dd+.02,0,i+k,[30,30,32],{arch:AR});set(MAT.PLAIN,HOUSE);B.panel(F,c-AR,c+AR,FL,FL+.5,dd+.1);B.q(F,[c-AR,FL+.5,dd],[c+AR,FL+.5,dd],[c+AR,FL+.5,d],[c-AR,FL+.5,d],[0,1,0],'t')}else{set(MAT.PLAIN,[196,188,170]);B.panel(F,c-AR,c+AR,FL,SP+AR,dd+.3)}set(MAT.PLAIN,HOUSE)}
      B.bake=false}
    B.bake=true;B.panel(F,s,L-.92,FL,SP,d);B.bake=false;
    // capitals of the piers, sunk panels below them
    const E=[.92,...X.flatMap(c=>[c-AR,c+AR]),L-.92];for(let i=0;i<8;i+=2){const a=E[i],b=E[i+1];B.mould(F,a-(i?.04:0),b+(i<6?.04:0),[[d,SP-.16],[d+.05,SP-.14],[d+.05,SP-.05],[d+.13,SP+.01],[d+.13,SP+.06],[d+.1,SP+.1],[d,SP+.1]],{m0:0,m1:0});if(!low){B.box(F,a+.16,b-.16,FL+.2,SP-.34,d,d+.035,'flrtb');B.box(F,a+.23,b-.23,FL+.27,SP-.41,d+.035,d+.036,'f',.8)}if(!low)B.box(F,a-.03,b+.03,FL,FL+.16,d,d+.05,'flt')}
    // cornice with its blocks
    B.mould(F,.92,L-.92,[[d,CB-.16],[.01,CB-.14],[.01,CB],[.05,CB]],{m0:1e-9,m1:1e-9});B.bake=true;B.mould(F,0,L,[[.05,CB],[.05,CB+.3],[.1,CB+.32],[.13,CB+.44],[.46,CB+.46],[.48,CB+.6],[.56,CB+.7],[.58,CB+.76],[.2,CB+.78]],{m0:1,m1:1});B.bake=false;const nb=17;if(!low)for(let i=0;i<nb;i++){const s=.1+(L-.2)*i/(nb-1);B.box(F,s-.07,s+.07,CB+.3,CB+.46,.1,.4,'flrb',.9)}});
  // steps before the open arches, the loggia within
  B.bake=true;set(MAT.ASHLAR,WORN);const fs=fr([HW,HS],[HE,HS]);for(let i=0;i<2;i++)B.box(fs,1.9,10.3,G-.3,G+.2*(i+1)+.02,.06,.95-.36*i,'flrt');
  const i0=HW+.42,i1=HE-.42,i2=HS+.42,i3=42.7;set(MAT.PLAIN,[168,156,138]);for(const[a,b]of[[[i1,i3],[i0,i3]],[[i0,i3],[i0,i2]],[[i1,i2],[i1,i3]]].slice(0,1)){const F=fr(b,a);B.panel(F,0,F.L,FL,CB,0,[.7,.7,.55,.55])}
  for(const[a,b]of[[[i0,i2],[i1,i2]]]){const F=fr(b,a);const X=[3.22,0,-3.22].map(x=>F.L/2+x);let s=0;for(const c of[...X].sort((p,q)=>p-q)){B.panel(F,s,c-AR,FL,CB,0,[.6,.6,.5,.5]);s=c+AR;const n=7;for(let j=0;j<n;j++){const t=PI*(1-j/n),u=PI*(1-(j+1)/n);B.q(F,[c+Math.cos(t)*AR,SP+Math.sin(t)*AR,0],[c+Math.cos(u)*AR,SP+Math.sin(u)*AR,0],[c+Math.cos(u)*AR,CB,0],[c+Math.cos(t)*AR,CB,0],[0,0,1],'f',[.5,.5,.5,.5])}}B.panel(F,s,F.L,FL,CB,0,[.6,.6,.5,.5])}
  for(const g of[0,1]){const e=g?i1:i0,F=g?fr([e,i3],[e,i2]):fr([e,i2],[e,i3]);// side walls have the third arch open
    const c=(HE-HW)/2-3.22-.42,s=g?F.L-c:c;const a=Math.max(0,s-AR),b=Math.min(F.L,s+AR);B.panel(F,0,a,FL,CB,0,[.6,.6,.5,.5]);B.panel(F,b,F.L,FL,CB,0,[.6,.6,.5,.5]);B.panel(F,a,b,SP+AR,CB,0,[.5,.5,.5,.5])}
  set(MAT.YORK,[140,132,118]);top([[i0-.45,i2-.45],[i1+.45,i2-.45],[i1+.45,i3],[i0-.45,i3]],FL+.005);B.poly([[i0,i2],[i1,i2],[i1,i3],[i0,i3]].map(q=>P(...q)),[],CB-.05,-1,ctx.triF,{ao:.5});B.bake=false;
  set(MAT.PLAIN,[24,26,28]);for(const x of[-3.3,3.15]){const F=fr([x-.85,i3-.6],[x+.85,i3-.6]);B.box(F,0,1.7,FL+.42,FL+.48,-.45,.05,'flrtb');B.box(F,0,1.7,FL+.5,FL+1,-.5,-.45,'flrt');for(const s of[.05,1.6])B.box(F,s,s+.06,FL,FL+.45,-.45,.05,'flr')}
  // pantiles: rolls running down each slope
  const ey=CB+.8,dy=23.27,o=.68,J=[-3.55,3.42,42,47.4],Eo=[HW-o,HE+o,HS-o,HN+o];const red=[122,64,48];
  for(const[a,b,c,d,f]of[[[Eo[0],Eo[2]],[Eo[1],Eo[2]],[J[1],J[2]],[J[0],J[2]]],[[Eo[1],Eo[2]],[Eo[1],Eo[3]],[J[1],J[3]],[J[1],J[2]]],[[Eo[1],Eo[3]],[Eo[0],Eo[3]],[J[0],J[3]],[J[1],J[3]]],[[Eo[0],Eo[3]],[Eo[0],Eo[2]],[J[0],J[2]],[J[0],J[3]]]]){void f;const F=fr(a,b),g=p=>{const[x,y]=P(...p);return[(x-F.ax)*F.tx+(y-F.ay)*F.ty,(x-F.ax)*F.nx+(y-F.ay)*F.ny]},[c0,cd]=g(c),[d0,dd]=g(d),H=dy-ey,nl=Math.hypot(H,dd),nn=[0,-dd/nl,H/nl];sel((a[0]+b[0])/2,(a[1]+b[1])/2);
    B.bake=true;set(MAT.PLAIN,low?red:[92,48,38]);B.q(F,[0,ey,0],[F.L,ey,0],[c0,dy,cd],[d0,dy,dd],nn);B.bake=false;set(MAT.PLAIN,[120,60,44]);B.box(F,0,F.L,ey-.09,ey,-.3,.0,'fb');
    if(!low){const w=.34,m=Math.floor(F.L/w),r=rng(7);for(let i=0;i<m;i++){const s=(i+.5)*F.L/m,t=s<d0?s/d0:s>c0?(F.L-s)/(F.L-c0):1,q=.55+.5*r();B.c=[104*q+34,54*q+22,40*q+16].map(x=>Math.min(255,x));const hw=.11,up=.075;const p=(k,x,y)=>[s+x,ey+H*k+y*nn[1]+.0,dd*k+y*nn[2]+(k?0:.03)],A=p(0,-hw,0),A1=p(0,0,up*1.3),A2=p(0,hw,0),Z=p(t,-hw,0),Z1=p(t,0,up*1.3),Z2=p(t,hw,0);B.q(F,A,A1,Z1,Z,[-.6,.7,.4]);B.q(F,A1,A2,Z2,Z1,[.6,.7,.4])}}
    // ridges of the hips
    set(MAT.PLAIN,[112,58,44]);strand([[a[0],a[1],ey+.04],[d[0],d[1],dy+.05]],.1,.1)}
  sel(cx,cn);set(MAT.LEAD,[96,98,102]);block((J[0]+J[1])/2,(J[2]+J[3])/2,(J[1]-J[0])/2,(J[3]-J[2])/2,[[.05,dy-.15],[.1,dy],[.1,dy+.12],[0,dy+.14]]);
  // iron cresting round the flat
  {const Q=[[J[0]+.12,J[2]+.12],[J[1]-.12,J[2]+.12],[J[1]-.12,J[3]-.12],[J[0]+.12,J[3]-.12]],h=dy+.14;set(MAT.PLAIN,IRON);Q.forEach((a,i)=>{const b=Q[(i+1)%4],F=fr(a,b);B.box(F,0,F.L,h+.02,h+.07,-.02,.02,'ft');B.box(F,0,F.L,h+.5,h+.55,-.02,.02,'ftb');const B2=fr(b,a);B.box(B2,0,F.L,h+.5,h+.55,-.02,.02,'f');
      if(!low){const m=Math.round(F.L/.3);for(let j=0;j<m;j++){const s=(j+.5)*F.L/m,w=F.L/m/2;for(const g of[1,-1]){B.q(F,[s-w,h+.07,0],[s-w+.03,h+.07,0],[s+w,h+.5,0],[s+w-.03,h+.5,0],[0,0,g]);B.q(F,[s+w,h+.07,0],[s+w-.03,h+.07,0],[s-w,h+.5,0],[s-w+.03,h+.5,0],[0,0,g])}}}
      lathe(...a,[[.07,h],[.07,h+.6],[.11,h+.64],[.05,h+.72],[.1,h+.82],[.07,h+.92],[.02,h+1.02],[.02,h+1.2],[0,h+1.3]],low?4:6)})}
  // tower: scrolled foot, panelled shaft with a shell niche on each face, cornice, a little pantiled cap and an iron crown
  const te=-.1,tn=44.72,h0=dy+.1;B.bake=true;set(MAT.ASHLAR,HOUSE);block(te,tn,1.5,1.5,[[.06,h0],[.06,h0+.35],[0,h0+.4],[-.32,h0+.42]]);ring(sq(te,tn,1.16),[[0,h0+.4],[0,25.28],[.05,25.32],[.22,25.42],[.24,25.55],[-.02,25.62],[-.02,25.72]]);set(MAT.PLAIN,HOUSE);ring(sq(te,tn,1.03),[[.05,25.6],[.05,25.75],[0,25.8],[0,28.3],[.07,28.34],[.09,28.5],[.02,28.54],[.02,28.8],[.08,28.84],[.12,28.9],[.32,28.93],[.34,29.05],[.4,29.1],[.1,29.12]]);B.bake=false;
  for(let k=0;k<4;k++){const Q=sq(te,tn,1.03),F=fr(Q[k],Q[(k+1)%4]),L=F.L;
    for(const s of[.02,L-.4]){B.box(F,s,s+.38,25.8,28.1,0,.08,'flr');if(!low)for(const g of[-1,1])lump(B,F,s+.19+g*.12,28.24,.13,.12,.14,.06)}
    if(low)continue;B.box(F,.48,L-.48,26.05,27.55,0,.03,'flrtb');for(let i=0;i<9;i++){lump(B,F,L/2+(i%2?.09:-.09)*(i<8?1:0),26.2+i*.145,.1,.085,.05,.03)}
    // niche: an arch with ribs fanning in it
    B.box(F,.44,L-.44,27.6,27.68,0,.1,'flrtb');for(let i=0;i<10;i++){const t0=PI*i/10,t1=PI*(i+1)/10,c=L/2,y=27.68,p=(t,r)=>[c+Math.cos(t)*r,y+Math.sin(t)*r];B.q(F,[...p(t0,.46),.1],[...p(t1,.46),.1],[...p(t1,.57),.1],[...p(t0,.57),.1],[0,0,1]);B.q(F,[...p(t0,.46),0],[...p(t1,.46),0],[...p(t1,.46),.1],[...p(t0,.46),.1],[-Math.cos((t0+t1)/2),-Math.sin((t0+t1)/2),0],'t',[.5,.5,.7,.7]);const a=(t0+t1)/2;B.tri(...[[c,y+.03,.02],[...p(t0+.03,.42),.01],[...p(a,.44),.08]].map(q=>B.fv(F,q[0],q[1],q[2],.3,0,1,0,0,.8)));B.tri(...[[c,y+.03,.02],[...p(a,.44),.08],[...p(t1-.03,.42),.01]].map(q=>B.fv(F,q[0],q[1],q[2],-.3,0,1,0,0,1)))}
    lump(B,F,L/2,28.32,.1,.16,.14,.08);const Q2=sq(te,tn,1.16),F2=fr(Q2[k],Q2[(k+1)%4]);for(const s of[.3,F2.L-.3]){B.box(F2,s-.17,s+.17,24.2,25.28,0,.12,'flrt');lump(B,F2,s,25.1,.17,.13,.14,.1);lump(B,F2,s,24.3,.17,.16,.2,.1)}
    // a scroll leaning on each side of the foot
    for(const s of[-.02,F2.L+.02]){lump(B,F2,s,24.25,.2,.28,.16,.05)}
    {const q=F2;B.mould(q,F2.L/2-.3,F2.L/2+.3,[[0,24.42],[.05,24.44],[.05,25],[0,25.02]],{m0:0,m1:0})}}
  set(MAT.PLAIN,[116,60,45]);B.bake=true;ring(sq(te,tn,1.03),[[.46,29.1],[.47,29.17],[-.35,29.56]]);B.bake=false;set(MAT.LEAD,[90,90,92]);block(te,tn,.7,.7,[[.06,29.5],[.06,29.72],[.02,29.76]]);set(MAT.PLAIN,IRON);
  for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])lathe(te+a*.7,tn+b*.7,[[.07,29.7],[.05,30.25],[.1,30.4],[.05,30.5],[.08,30.66],[.02,30.8],[.02,31.1],[0,31.2]],low?4:6);{const Q=sq(te,tn,.7);Q.forEach((a,i)=>{const F=fr(a,Q[(i+1)%4]);B.box(F,0,F.L,30.1,30.16,-.02,.02,'ftb');if(!low)for(let j=0;j<5;j++)B.box(F,.14+j*.27,.17+j*.27,29.74,30.1,-.01,.01,'f')})}
  for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])strand([[te+a*.7,tn+b*.7,30.2],[te+a*.35,tn+b*.35,30.55],[te,tn,30.6]],.03,.03);lathe(te,tn,[[.06,29.7],[.06,30.6],[.13,30.75],[.05,30.9],[.05,31.9],[.02,32],[.01,33.4],[0,33.5]],low?4:6);
  // pots of flowers either side of the middle arch
  for(const x of[-2.05,1.9]){B.bake=true;set(MAT.ASHLAR,WORN);block(x,HS-1.05,.36,.36,[[.03,G-.2],[.03,G+.12],[0,G+.16],[0,G+.62],[.05,G+.68],[.05,G+.76]]);set(MAT.PLAIN,STONE);lathe(x,HS-1.05,[[.24,G+.76],[.12,G+.9],[.2,G+1],[.42,G+1.2],[.46,G+1.3],[.4,G+1.3],[.3,G+1.22]],12);B.bake=false;bush(x,HS-1.05,G+1.25,.42,.35)}
  for(const[a,b]of C.map((a,i)=>[a,C[(i+1)%4]])){const p=P(...a),q=P(...b);ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])}}
const bush=(e,n,h,r,H)=>{set(MAT.GRASS,[84,112,52]);lathe(e,n,[[r*.8,h-.05],[r*1.05,h+H*.35],[r*.9,h+H*.7],[r*.4,h+H],[0,h+H]],low?5:8)};
// ---- urns of five patterns: k picks the trimmings
// two carved designs stand for the five or more real ones (tools/sculpt/italurn.py); the headset version keeps plain turned ones
function urn(e,n,h,k,hd=0,S=1){if(!low){const p=P(e,n),ram=k%5===1||k%5===2||k%5===4;ctx.statues.push({k:ram?'italurn1':'italurn2',fig:1,x:p[0],y:p[1],h,hd:-AX*180/PI+(ram?60:0)+(hd?90:0)+(k%5>2?180:0),s:S,look:[[.60,.57,.50,1],[.66,.63,.56,.7],1,120]});plant(e,n,h,k,S);return}
  set(MAT.PLAIN,[[158,150,135],[140,133,119],[150,143,128],[146,139,124],[134,127,113]][k%5]);const pr=low?[[.34,h],[.12,h+.27],[.38,h+.62],[.42,h+.84],[.29,h+1.02],[.43,h+1.29]]:[[.36,h],[.35,h+.08],[.22,h+.17],[.12,h+.28],[.17,h+.37],[.28,h+.48],[.42,h+.74],[.3,h+.98],[.32,h+1.14],[.43,h+1.26],[.3,h+1.24]];B.bake=true;lathe(e,n,pr.map(q=>[q[0]*S,h+(q[1]-h)*S]),low?6:8);B.bake=false;
  const fa=(a)=>{const u=[Math.cos(a),Math.sin(a)];return[u,[-u[1],u[0]]]},A=hd;
  // handles: an S from shoulder to lip
  if(k%5!==1)for(const g of[0,1]){const[u]=fa(A+g*PI),at=(r,y)=>[e+u[0]*r*S,n+u[1]*r*S,h+y*S];strand(low?[at(.42,.78),at(.55,1.15),at(.4,1.3)]:[at(.4,.74),at(.51,.8),at(.44,1),at(.55,1.24),at(.5,1.38),at(.42,1.28)],.05,.045)}
  if(!low){const m=k%5===1?4:2;for(let i=0;i<m;i++){const[u,w]=fa(A+(k%5===1?.25:.5)*PI+i*2*PI/m),p=P(e+u[0]*.36*S,n+u[1]*.36*S),t=[N[0]*w[0]+T[0]*w[1],N[1]*w[0]+T[1]*w[1]],F=new Frame([[p[0]-t[0]*.5,p[1]-t[1]*.5],[p[0]+t[0]*.5,p[1]+t[1]*.5]]);F.R=null;const d=F.nx*(N[0]*u[0]+T[0]*u[1])+F.ny*(N[1]*u[0]+T[1]*u[1])>0?1:-1,f=d>0?F:new Frame([[p[0]+t[0]*.5,p[1]+t[1]*.5],[p[0]-t[0]*.5,p[1]-t[1]*.5]]);f.R=null;
      const lump=(b,f,s,y,a,q,d,x,t)=>LUMP(b,f,.5+(s-.5)*S,h+(y-h)*S,a*S,q*S,d*S,x,t);if(k%5===1){lump(B,f,.5,h+.84,.11,.17,.2);lump(B,f,.5,h+.93,.24,.1,.11)}else{lump(B,f,.5,h+.82,.14,.2,.16);lump(B,f,.5,h+.72,.34,.1,.1)}
      if(k%5!==3)for(let j=0;j<(k%5===4?1:0);j++){const a=(j-1)*.55,q=.5+Math.sin(a)*.42;lump(B,f,q,h+.64-.1*Math.cos(a*1.6),.12,.075,.1,-(1-Math.cos(a))*.4)}}}
  plant(e,n,h,k,S)}
function plant(e,n,h,k,S){const fa=a=>{const u=[Math.cos(a),Math.sin(a)];return[u,[-u[1],u[0]]]};if(k!==9){set(MAT.GRASS,[96,122,70]);const m=low?3:8;for(let i=0;i<m;i++){const a=i*2.4,[u,w]=fa(a),l=.2+.14*(i%3),q=(r,y,s)=>{const p=P(e+(u[0]*r+w[0]*s)*S,n+(u[1]*r+w[1]*s)*S);return B.v(p[0],p[1],h+y*S,-u[0]*.5,-u[1]*.5,.8,0,0,0,0,1)};B.tri(q(.02,1.22,-.05),q(.02,1.22,.05),q(l,1.3+.5-.12*(i%3),0))}}}
// pedestal under an urn, its four faces with a carved panel
function pedestal(e,n,k,o={}){const b=o.b??G-.3,t=o.t??TOP,w=.34;o.f??=0;sel(e,n);B.bake=true;set(MAT.ASHLAR,STONE);block(e,n,w,w,low?[[.05,b],[.03,G+.16],[0,t-.2],[.11,t-.07],[.11,t]]:[[.07,b],[.07,G+.1],[0,G+.2],[0,t-.2],[.08,t-.09],[.11,t-.06],[.11,t]]);B.bake=false;
  if(!low){set(MAT.PLAIN,[150,143,129]);const Q=sq(e,n,w);for(const i of[o.f,(o.f+2)%4]){const F=fr(Q[i],Q[(i+1)%4]);B.q(F,[.1,G+.27,.004],[.58,G+.27,.004],[.58,t-.27,.004],[.1,t-.27,.004],[0,0,1],'f',[.72,.72,.72,.72]);for(const[x,y,r]of i===o.f?[[.34,G+.5,.12],[.24,G+.68,.09],[.44,G+.68,.09]]:[])lump(B,F,x,y,r,r*1.1,.05,.003)}}
  if(k!=null)urn(e,n,t,k,o.hd||0,o.S);if(!o.nc){const p=P(e,n);ctx.colliders.push([p[0],p[1],.45])}}
// ---- iron railing: posts with cone finials, two rails, a stone kerb
function rail(a,b){const F=fr(a,b),L=F.L,m=Math.max(1,Math.round(L/(low?4.6:2.4))),g=s=>{const q=F.at(s,0);return ctx.raw(q[0],q[1])};if(L<.5)return;
  for(let i=0;i<m;i++){const s=L*i/m,t=L*(i+1)/m,e=a[0]+(b[0]-a[0])*i/m,n=a[1]+(b[1]-a[1])*i/m,z=Math.max(G-.1,g(s)),z1=Math.max(G-.1,g(t));sel(e,n);set(MAT.ASHLAR,WORN);B.q(F,[s,z-.3,.16],[t,z1-.3,.16],[t,z1+.13,.16],[s,z+.13,.16],[0,0,1]);B.q(F,[s,z-.3,-.16],[t,z1-.3,-.16],[t,z1+.13,-.16],[s,z+.13,-.16],[0,0,-1]);B.q(F,[s,z+.13,.16],[t,z1+.13,.16],[t,z1+.13,-.16],[s,z+.13,-.16],[0,1,0],'t');
    set(MAT.PLAIN,IRON);if(i||1)lathe(e,n,low?[[.06,z+.1],[.045,z+1],[.08,z+1.12],[0,z+1.3]]:[[.09,z+.12],[.05,z+.24],[.075,z+.56],[.042,z+.66],[.045,z+1.02],[.085,z+1.12],[0,z+1.3]],low?3:4);
    for(const y of low?[.95]:[.56,.95]){const r=.028;B.q(F,[s,z+y-r,r],[t,z1+y-r,r],[t,z1+y+r,r],[s,z+y+r,r],[0,.3,1]);B.q(F,[s,z+y-r,-r],[t,z1+y-r,-r],[t,z1+y+r,-r],[s,z+y+r,-r],[0,.3,-1]);if(!low)B.q(F,[s,z+y+r,r],[t,z1+y+r,r],[t,z1+y+r,-r],[s,z+y+r,-r],[0,1,0],'t')}}
  const p=P(...a),q=P(...b);ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])}
function sides(){const S=[-34.5,-28,-18.2,-9.2,-.7,7.5,16.8,26.8,33.5];
  for(const[e,g]of[[-26.15,-1],[25.72,1]]){for(let i=0;i<S.length-1;i++){let a=S[i]+.38,b=S[i+1]-.38;if(g>0&&i===3)b=-3.5;if(g>0&&i===4)a=2.3;rail(g>0?[e,a]:[e,b],g>0?[e,b]:[e,a])}
    S.forEach((n,i)=>{if(i===0||g>0&&i===4)return;pedestal(e,n,(i+(g>0?0:2))%5,{hd:PI/2,f:g>0?3:1})});
    // north of the basins: the way in, then the lawns beside the house
    const n1=g>0?52.2:49.2,e2=g>0?HE+.1:HW-.1;pedestal(e,38.7,g>0?0:3,{hd:PI/2});pedestal(e,n1,4,{hd:0});if(g>0){rail([e,39.1],[e,n1-.4]);rail([e-.4,n1],[e2-.9,n1])}else{rail([e,n1-.4],[e,39.1]);rail([e2,n1],[e+.4,n1])}
    for(const n of[34.4,37.8]){const x=e-g*1.3;sel(x,n);set(MAT.PLAIN,[176,164,142]);block(x,n,.36,.36,[[0,G-.1],[0,G+.5],[.04,G+.52],[.04,G+.56]]);set(MAT.GRASS,[46,70,34]);lathe(x,n,[[.3,G+.5],[.4,G+.7],[.3,G+1.3],[.12,G+1.9],[0,G+2.05]],low?6:9)}}
}
// ---- the south edge over the Long Water
function wall(pts,b){// balustrade on a closed plinth; pts run with the water on their right
  const F=fr(...pts),L=F.L;sel(...pts[0]);B.bake=true;set(MAT.ASHLAR,WORN);const o={m0:1e-9,m1:1e-9};B.mould(F,0,L,[[.26,b],[.26,G-.06],[.2,G],[.2,G+.3],[.13,G+.34],[-.13,G+.34],[-.2,G+.3],[-.2,G-.4]],o);set(MAT.PLAIN,STONE);B.mould(F,0,L,[[.1,TOP-.22],[.14,TOP-.2],[.22,TOP-.1],[.24,TOP-.02],[.18,TOP],[-.18,TOP],[-.24,TOP-.02],[-.22,TOP-.1],[-.14,TOP-.2],[-.1,TOP-.22],[.1,TOP-.22]],o);B.bake=false;
  const m=Math.floor(L/(low?.6:.3)),h=G+.34,H=TOP-.22-h;for(let i=0;i<m;i++){const q=F.at((i+.5)*L/m,0),r=.1;B.lathe(q[0],q[1],low?[[r*.8,h],[r*1.1,h+H*.3],[r*.5,h+H]]:[[r*.9,h],[r*.62,h+.07],[r*1.15,h+H*.32],[r*.52,h+H*.75],[r*.9,h+H]],4)}
  const p=pts.map(q=>P(...q));for(let i=1;i<p.length;i++)ctx.colliders.push(['w',p[i-1][0],p[i-1][1],p[i][0],p[i][1]])}
function medallion(a,b,bot){// solid wall with a half-round head over a carved roundel, on both faces
  const F=fr(a,b),Bk=fr(b,a),L=F.L,c=L/2,R=.76,o={m0:1e-9,m1:1e-9},k=low?5:8;sel(...a);B.bake=true;set(MAT.PLAIN,STONE);B.mould(F,0,c-R,[[.3,bot],[.3,G+.15],[.2,G+.2],[.2,TOP-.16],[.28,TOP-.1],[.28,TOP-.02],[-.28,TOP-.02],[-.28,TOP-.1],[-.2,TOP-.16],[-.2,G+.2],[-.3,G+.15],[-.3,bot]],o);B.mould(F,c+R,L,[[.3,bot],[.3,G+.15],[.2,G+.2],[.2,TOP-.16],[.28,TOP-.1],[.28,TOP-.02],[-.28,TOP-.02],[-.28,TOP-.1],[-.2,TOP-.16],[-.2,G+.2],[-.3,G+.15],[-.3,bot]],o);
  const y=G+.93;for(const f of[F,Bk]){B.panel(f,c-R,c+R,bot,y,.24);for(let i=0;i<k;i++){const t0=PI*i/k,t1=PI*(i+1)/k,p=(t,r)=>[c+Math.cos(t)*r,y+Math.sin(t)*r],m=(t0+t1)/2;B.tri(...[[c,y],p(t0,R),p(t1,R)].map(q=>B.fv(f,q[0],q[1],.24,0,0,1,q[0],q[1],1)));B.q(f,[...p(t0,R),.24],[...p(t1,R),.24],[...p(t1,R),0],[...p(t0,R),0],[Math.cos(m),Math.sin(m),0],'t');B.q(f,[...p(t0,R-.1),.29],[...p(t1,R-.1),.29],[...p(t1,R+.02),.31],[...p(t0,R+.02),.31],[0,0,1]);B.q(f,[...p(t0,R+.02),.31],[...p(t1,R+.02),.31],[...p(t1,R+.02),.2],[...p(t0,R+.02),.2],[Math.cos(m),Math.sin(m),0],'t');B.q(f,[...p(t0,R-.1),.24],[...p(t1,R-.1),.24],[...p(t1,R-.1),.29],[...p(t0,R-.1),.29],[-Math.cos(m),-Math.sin(m),0],'t',[.6,.6,.8,.8])}
    B.bake=false;if(!low&&f===Bk){// children in the roundel, in low relief
      const yr=G+.98,r=.5;for(let i=0;i<14;i++){const t0=2*PI*i/14,t1=2*PI*(i+1)/14,p=(t,r)=>[c+Math.cos(t)*r,yr+Math.sin(t)*r];B.q(f,[...p(t0,r),.28],[...p(t1,r),.28],[...p(t1,r+.06),.28],[...p(t0,r+.06),.28],[0,0,1]);B.q(f,[...p(t0,r),.245],[...p(t1,r),.245],[...p(t1,r),.28],[...p(t0,r),.28],[-Math.cos(t0),-Math.sin(t0),0],'t',[.5,.5,.8,.8])}
      for(const[x,s]of[[-.3,.8],[-.1,1],[.08,.9],[.3,.85]]){lump(B,f,c+x,yr+.24*s,.07,.085,.09,.24);lump(B,f,c+x,yr+.02,.085,.16*s,.1,.24);lump(B,f,c+x,yr-.24,.07,.15,.08,.24)}for(let i=0;i<3;i++)lump(B,f,c-.3+i*.3,yr+.37-.06*Math.abs(i-1),.16,.06,.05,.24);lump(B,f,c,yr-.43,.3,.05,.06,.24);
      for(const g of[-1,1]){const s=c+g*(R+.5);B.box(f,Math.min(s-.3,s+.3),Math.max(s-.3,s+.3),G+.42,G+.72,.2,.225,'flrtb')}}B.bake=true}
  B.bake=false;const p=P(...a),q=P(...b);ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])}
function terrace(){const S=-38.85,bt=14.4,arc=[];for(let i=0;i<=(low?5:10);i++){const a=i/(low?5:10)*PI/2;arc.push([8.2+4.3*Math.cos(a),S-.05-4.3*Math.sin(a)])}
  for(const g of[1,-1]){const E=g>0?25.72:26.15,X=e=>g*e,w=(Q,b)=>wall(g>0?Q.map(q=>[q[0],q[1]]).reverse():Q.map(q=>[-q[0],q[1]]),b);const m=(a,b)=>g>0?medallion(a,b,15):medallion([-b[0],b[1]],[-a[0],a[1]],15);
    m([E,S],[E,-34.5]);{const a=[21.45,S],b=[E,S];m(a,b)}
    w([[21.45,S],[17,S]],bt);w([[17,S],[12.5,S]],bt);w(arc,bt);w([[8.2,S-4.35],[8.2,-45.6]],bt);w([[8,-45.75],[6.3,-45.75]].reverse(),14.2);pedestal(X(6.1),-45.75,1,{b:14.2,f:2});
    [[E,-34.5,1],[E,S,2],[21.45,S,0],[17,S,1],[12.5,S,3]].forEach(([e,n,k])=>pedestal(X(e),n,k,{b:14.6,hd:k===3?PI/2:0,f:n>S+1?(g>0?3:1):2}));
    // the last pedestal stands in the lake on stepped blocks with a fish mask that spouts
    pedestal(X(8.2),-45.75,1,{b:14.2});B.bake=true;set(MAT.ASHLAR,[150,142,126]);block(X(8.2),-45.75,.5,.5,[[.1,14],[.1,15.15],[.02,15.2],[.02,15.75],[-.06,15.85],[-.1,G-.1]]);B.bake=false;
    if(!low)for(const[a,b]of[[[X(8.2)-.34,-46.1],[X(8.2)+.34,-46.1]]]){const F=fr(a,b);set(MAT.PLAIN,STONE);for(let i=0;i<8;i++){const t=i*PI/4;lump(B,F,.34+Math.cos(t)*.19,G+.52+Math.sin(t)*.25,.07,.09,.05,.005,0)}lump(B,F,.34,G+.58,.15,.13,.17);lump(B,F,.34,G+.42,.13,.06,.16);set(MAT.PLAIN,WET);B.emis=12;const q=X(8.2);strand([[q,-46.25,G+.38],[q,-46.45,G+.2],[q,-46.6,15.4],[q,-46.65,WATER]],.02,.03);B.emis=0}
    // wall from there to the nymph, and the rock she sits on
    B.bake=true;set(MAT.PLAIN,[86,82,68]);block(X(4.95),-45.7,.62,.62,[[.14,14],[.14,15.25],[.03,15.4],[0,16],[-.05,16.15]]);B.bake=false;nymph(X(5.1),-45.7,16.15,g)
    // three steps down beside the pool
    for(let i=0;i<3;i++){B.bake=true;set(MAT.ASHLAR,STONE);const n1=-43.7-i*.42,z=G-.04-i*.15;const F=g>0?fr([5.1+i*.1,n1-.42],[7.95,n1-.42]):fr([-7.95,n1-.42],[-5.1-i*.1,n1-.42]);B.box(F,0,F.L,z-1.2,z,-.5,0,'ft');B.bake=false}
  }}
// a seated water nymph tipping a jar into the pool (tools/sculpt/italnymph.py); the one across the axis is her mirror image
function nymph(e,n,h,g){const S=1.5,t=.44,u=[-g*Math.cos(t),-Math.sin(t)],f=(r,w)=>[e+g*.22+u[0]*r-u[1]*w,n+u[1]*r+u[0]*w],p=P(...f(0,0)),q=P(...f(1,0));ctx.statues.push({k:g>0?NY[0]:NY[1],fig:1,x:p[0],y:p[1],h:h+.5*S-.02,hd:Math.atan2(q[0]-p[0],q[1]-p[1])*180/PI,s:S,look:[[.47,.45,.40,1],[.60,.575,.52,.7],1,120]});
  const z=h+.72*S-.16;set(MAT.PLAIN,WET);B.emis=12;for(const s of low?[0]:[-.06,0,.06])strand([[...f(.56*S,s),z],[...f(.64*S,s),z-.2],[...f(.69*S,s),z-.9],[...f(.71*S,s),POOL]],.02,.035);B.emis=0}
function limb(Q,w0,w1){const q=Q.map(a=>{const p=P(a[0],a[1]);return[p[0],p[1],a[2]]}),m=q.length-1,s=low?4:7;let pr;for(let i=0;i<=m;i++){const a=q[Math.max(0,i-1)],b=q[Math.min(m,i+1)],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d);d.forEach((x,j)=>d[j]=x/l);const u=Math.abs(d[2])<.8?[-d[1],d[0],0]:[1,0,-d[0]/(d[2]||1)],ul=Math.hypot(...u);u.forEach((x,j)=>u[j]=x/ul);const v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]],w=w0+(w1-w0)*i/m,row=[];for(let j=0;j<=s;j++){const t=j/s*2*PI,c=Math.cos(t),n=Math.sin(t),z=u.map((x,k)=>x*c+v[k]*n);row.push(B.v(q[i][0]+z[0]*w,q[i][1]+z[1]*w,q[i][2]+z[2]*w,z[0],z[1],z[2],j/s,i,0,0,1))}if(pr)for(let j=0;j<s;j++){B.tri(pr[j],pr[j+1],row[j+1]);B.tri(pr[j],row[j+1],row[j])}else cap(row,q[i],d.map(x=>-x),s);pr=row;if(i===m)cap(row,[q[i][0]+d[0]*w*.5,q[i][1]+d[1]*w*.5,q[i][2]+d[2]*w*.5],d,s)}}
function cap(row,c,d,s){const z=B.v(c[0],c[1],c[2],d[0],d[1],d[2],0,0,0,0,1);for(let j=0;j<s;j++)B.tri(z,row[j],row[j+1])}
// ---- the Tazza: a great scalloped bowl on brackets in its own round pool, the lake beyond
function tazza(){sel(0,-46);const k=low?12:30,C=[0,-46];B.bake=true;set(MAT.ASHLAR,STONE);
  // pool kerb: a horseshoe towards the gardens, a lower lip towards the lake
  const arc=(a0,a1,r,n)=>[...Array(n+1)].map((_,i)=>{const a=a0+(a1-a0)*i/n;return[C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r]});
  {const F=fr(...arc(0,PI,4.9,low?8:18).reverse());B.mould(F,0,F.L,[[.05,15],[.05,16.28],[-.02,16.34],[-.62,16.34],[-.68,16.3],[-.68,14.9]].map(([d,h])=>[d,h]),{m0:0,m1:0});const H=fr(...arc(PI,2*PI,4.6,low?8:18));set(MAT.PLAIN,[104,98,80]);B.mould(H,0,H.L,[[.5,14.2],[.55,POOL-.15],[.62,POOL-.05],[.5,POOL+.06],[.1,POOL+.08],[-.02,POOL-.2]],{m0:0,m1:0})}
  B.bake=false;set(MAT.PLAIN,[30,44,38],8);top(arc(0,2*PI,4.86,low?16:32).slice(0,-1),POOL);B.flag=0;
  const h=POOL,bowl=(r,y,f,w)=>{/* scalloped ring */return[...Array(k*w)].map((_,i)=>{const a=i*2*PI/(k*w),R=r*(1+f*Math.cos(a*16));return[R*Math.cos(a),R*Math.sin(a),y]})};void bowl;
  set(MAT.PLAIN,MOSS);B.bake=true;lathe(...C,[[1.02,h-.3],[1.02,h+.18],[.86,h+.26],[.82,h+.5],[.9,h+.56],[.7,h+.68],[.5,h+.95],[.42,h+1.25],[.5,h+1.6],[.62,h+1.8]],low?8:14);set(MAT.PLAIN,[66,61,48]);lathe(...C,[[.55,h+1.7],[.9,h+1.84],[1.35,h+2.1],[1.5,h+2.3]],low?8:14);
  // the shell edge
  const m=low?16:48,rim=[...Array(m+1)].map((_,i)=>{const a=i*2*PI/m,s=low?0:Math.cos(i*PI/1.5)*.05;return[a,s]});let pv=null;for(const[a,s]of rim){const q=(r,z,nr,nz,ao)=>{const p=P(C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r),u=Math.cos(a+AX),v=Math.sin(a+AX);return B.v(p[0],p[1],z,u*nr,v*nr,nz,a*1.5,z,0,0,ao)},row=[q(1.42,h+2.2,.8,-.6,.6),q(1.66+s,h+2.34+s*.5,.9,-.3,.75),q(1.72+s,h+2.5,.8,.5,1),q(1.5,h+2.48,-.3,.9,.9),q(1.35,h+2.4,-.3,.9,.8)];if(pv)for(let j=0;j<4;j++){B.tri(pv[j],pv[j+1],row[j+1]);B.tri(pv[j],row[j+1],row[j])}pv=row}
  B.bake=false;
  // four bearded heads and the scrolls that carry the bowl
  for(let i=0;i<4;i++){const a=(i+.5)*PI/2,u=[Math.cos(a),Math.sin(a)],at=(r,z)=>[C[0]+u[0]*r,C[1]+u[1]*r,h+z];limb([at(.5,.9),at(.8,1.2),at(.84,1.55),at(1,1.95)],.2,.24);if(!low){limb([at(.6,.5),at(.98,.55),at(.95,.85),at(.6,1)],.17,.17);limb([at(.86,1.42),at(.98,1.62),at(.98,1.8)],.17,.15)}}
  set(MAT.PLAIN,[36,48,42],8);top(arc(0,2*PI,1.5,low?12:24).slice(0,-1),h+2.44);B.flag=0;set(MAT.PLAIN,[44,42,36]);lathe(...C,[[.95,h+2.3],[.7,h+2.62],[.4,h+2.72],[.36,h+2.95],[.5,h+3.02],[.3,h+3.1],[0,h+3.1]],low?8:14);
  set(MAT.PLAIN,WET);B.emis=12;const r=rng(4),n=low?7:24;for(let i=0;i<n;i++){const a=i*2*PI/n+.06,t=.9+r()*.2,q=(d,z)=>[C[0]+Math.cos(a)*d,C[1]+Math.sin(a)*d,h+z];strand(low?[q(1.72,2.44),q(1.95*t,.02)]:[q(1.72,2.44),q(1.86*t+.02,1.5),q(1.95*t,.02)],.012,.03)}for(let i=0;i<(low?4:12);i++){const a=i*2.4,q=(d,z)=>[C[0]+Math.cos(a)*d,C[1]+Math.sin(a)*d,h+z];strand([q(.06,3.05),q(.14,3.5-.1*(i%3)),q(.32,3.55-.1*(i%3)),q(.55,3.1),q(.75,2.5)],.05,.03)}B.emis=0;
  // light iron fence on the kerb
  set(MAT.PLAIN,IRON);{const Q=arc(.12,PI-.12,4.62,low?8:16);for(const y of[17.25,16.6].slice(0,low?1:2))strand(Q.map(q=>[...q,y]),.02,.02);Q.forEach(q=>strand([[...q,16.3],[...q,17.33]],.018,.012));if(!low)for(let i=0;i<Q.length-1;i++)for(const t of[.33,.67])strand([[Q[i][0]+(Q[i+1][0]-Q[i][0])*t,Q[i][1]+(Q[i+1][1]-Q[i][1])*t,16.6],[Q[i][0]+(Q[i+1][0]-Q[i][0])*t,Q[i][1]+(Q[i+1][1]-Q[i][1])*t,17.3]],.01,.01);
    const w=arc(0,PI,4.9,10).map(q=>P(...q));for(let i=1;i<w.length;i++)ctx.colliders.push(['w',w[i-1][0],w[i-1][1],w[i][0],w[i][1]])}}
// ---- Edward Jenner (William Calder Marshall, 1858) between two stone seats
function jenner(){const e=25.55,n=-.6,C=[186,175,151];sel(e,n);const g=G+.05,ph=g+1.86;B.bake=true;set(MAT.ASHLAR,C);
  // octagon-cornered pedestal: a block with a shallow bow towards the gardens
  block(e,n,.72,.52,[[.16,g-.4],[.16,g+.2],[.13,g+.24],[.13,g+.4],[.03,g+.56],[0,g+.6],[0,ph-.24],[.04,ph-.2],[.15,ph-.13],[.16,ph-.06],[.12,ph]]);
  for(const s of[-1,1]){const a=n+s*.6,b=n+s*2.05,m=(a+b)/2;block(e+.14,m,.14,Math.abs(b-a)/2,[[0,g-.3],[0,g+.74],[.05,g+.79],[.05,g+.86]]);block(e-.2,m,.22,.68,[[0,g+.37],[0,g+.42],[.02,g+.46]]);for(const t of[-.45,.45])block(e-.18,m+t,.15,.09,[[0,g-.2],[0,g+.37]]);block(e-.15,m,.46,.8,[[0,g-.2],[0,g+.05]]);
    if(!low){const F=s>0?fr([e,a+.5],[e,a]):fr([e,a],[e,a-.5]);lump(B,F,.25+.2*s*0,g+.95,.24,.16,.08,.0)}
    block(e+.03,n+s*2.32,.24,.27,[[.05,g-.3],[.05,g+.1],[0,g+.16],[0,g+.76],[.05,g+.82],[.07,g+.88]]);urn(e+.03,n+s*2.32,g+.88,0,PI/2,.64);set(MAT.ASHLAR,C)}
  B.bake=false;const F=fr([e-.72,n+.6],[e-.72,n-.6]);set(MAT.GRANITE,[150,94,78]);B.box(F,.31,.89,g+.78,g+1.36,0,.03,'flrtb');const q=ctx.txt?.('JENNER','serif');if(q)sign(B,F,.35,.85,g+1.03,g+1.15,.036,q,[58,40,34]);
  set(MAT.PLAIN,C);if(!low)for(let i=0;i<7;i++)lump(B,F,.1+i*.167,ph-.3,.085,.06,.03,.03);
  const p=P(e,n);ctx.colliders.push([p[0],p[1],1.3]);for(const s of[-1,1]){const a=P(e,n+s*.8),b=P(e,n+s*2.9);ctx.colliders.push(['w',a[0],a[1],b[0],b[1]])}
  if(STATUE)ctx.statues.push({k:'italjenner',fig:1,x:p[0],y:p[1],h:ph,hd:262,s:1,look:[[.012,.0125,.0125,.4],[.032,.035,.032,.45],0,190]})}
const STATUE=true,NY=['italnymph','italnymphr'];
