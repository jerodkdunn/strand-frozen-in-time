// Tate Britain (Sidney R. J. Smith, 1897) and its Clore Gallery (James Stirling, 1987), set out from matched photographs and the survey outline.
// Local axes: a runs along the river front from its centre (+ = north-east), o runs out towards the river. Heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=b81dfdda';
import{glass,column,pilaster}from'./facade.js?v=b81dfdda';
import{corinthian,corPilaster,ionic,ionPilaster,lump}from'./orders.js?v=b81dfdda';
import{gablet}from'./gallery.js?v=b81dfdda';
const V=[.44327,.89639],N=[.89639,-.44327],O=[-310.51-1.16*V[0]-.85*N[0],-2105.48-1.16*V[1]-.85*N[1]];
export const NUM=[23266],DONE=["tsphinx","tbritannia","tlion","tunicorn"];
const P=(a,o)=>[O[0]+V[0]*a+N[0]*o,O[1]+V[1]*a+N[1]*o],loc=(x,y)=>{x-=O[0];y-=O[1];return[x*V[0]+y*V[1],x*N[0]+y*N[1]]};
const PI=Math.PI,cos=Math.cos,sin=Math.sin,HD=(a,o)=>(Math.atan2(V[0]*a+N[0]*o,V[1]*a+N[1]*o)*180/PI+360)%360;
const PORT=[197,191,178],LEAD=[116,120,124],GLZ=[116,132,134],DARK=[30,31,32],IRON=[24,25,27],STUC=[214,190,140],BRK=[150,84,62],GREEN=[46,128,84];
let ctx,B,low,K=1,seed=1;
const mt=(m,c,k=1)=>{B.m=m;B.c=k===1?c:c.map(v=>v*k);B.flag=0},st=(k=1)=>mt(MAT.ASHLAR,PORT,k*K);
const at=(a,o,k='hero')=>B.sel(...P(a,o),k),bake=(b,f)=>{const q=B.bake;B.bake=b;f();B.bake=q};
const fine=(a,o,f)=>{if(low)return;at(a,o,'hi');bake(false,f);at(a,o)};
// levels read off the photographs
const G=3.95,PL=4.40,S0=6.13,S1=6.46,TF=6.75,MB=8.13,MB1=8.47,TR=12.05,MC=12.55,MT=12.9,PAR=13.9;
const E0=17.87,E1=18.65,E2=19.22,E3=19.96,AP=22.85;             // the great order
const Q0=15.03,Q1=15.66,Q2=16.05,Q3=16.72,QA=18.4;              // the end pavilions
// a wall path, outward on the right of travel; lit = [foot, head] of its light map
const fr=(a0,o0,a1,o1,hb=G-.3,ht=24,k0=0,k1=0)=>{const F=new Frame([P(a0,o0),P(a1,o1)],k0,k1);F.R=null;if(F.L>1.1&&ht>hb){const R=B.rect(F.L,ht-hb,F.L>30?.9:.6);R.y0=hb;R.pts=F.p;F.R=R}F.A=[a0,o0,a1,o1];return F};
// wall facing sideways: e=1 north-east, -1 south-west; runs between o0 and o1 (o1 nearer the river). F.s(o) gives the distance along
const sd=(e,a,o0,o1,hb,ht,k0=0,k1=0)=>{const F=e>0?fr(a,o1,a,o0,hb,ht,k1,k0):fr(-a,o0,-a,o1,hb,ht,k0,k1);F.s=o=>e>0?o1-o:o-o0;F.iv=(x,y)=>{const p=F.s(x),q=F.s(y);return p<q?[p,q]:[q,p]};return F};
const poly=(p,h,up=1)=>B.poly(p.map(q=>P(...q)),[],h,up,ctx.triF);
const rectTop=(a0,o0,a1,o1,h,up=1)=>poly([[a0,o0],[a1,o0],[a1,o1],[a0,o1]],h,up);
// the orders; low is 1 for the headset version, 2 for the far flanks of the full one
const corC=(F,s,d,r,h0,h1,o)=>low===1?column(B,F,s,d,r,h0,h1,{order:'cor',cap:r*2.35,seg:9}):corinthian(B,F,s,d,r,h0,h1,o);
const corP=(F,c,w,h0,h1,x)=>low?pilaster(B,F,c,w,h0,h1,x,1):corPilaster(B,F,c,w,h0,h1,x);
const ionP=(F,c,w,h0,h1,x)=>low?pilaster(B,F,c,w,h0,h1,x,0):ionPilaster(B,F,c,w,h0,h1,x);
const ion=(F,s,d,r,h0,h1,o)=>{if(!low&&r>.2)return ionic(B,F,s,d,r,h0,h1,o);const q=F.at(s,d),k=low===1?5:10,H=h1-h0;st();B.lathe(q[0],q[1],[[r*1.36,h0],[r*1.36,h0+r*.3],[r*1.16,h0+r*.55],[r,h0+r*.85],[r*.85,h1-r*1.05],[r*1.0,h1-r*.62]],k,{F:F.R?F:null,s});bake(true,()=>{B.box(F,s-r*1.05,s+r*1.05,h1-r*.8,h1-r*.22,d-r*.95,d+r*.95,'flrb');B.box(F,s-r*1.3,s+r*1.3,h1-r*.24,h1,d-r*1.1,d+r*1.1,'flrb')});
  if(low!==1)for(const e of[-1,1])for(const[v,w]of[[d+r*.96,r*.44],[d-r*.96,r*.44]])if(v>d||!o?.pl){const c=s+e*r*1.1,hc=h1-r*.72;for(let i=0;i<8;i++){const a=PI*i/4,b=PI*(i+1)/4;B.q(F,[c,hc,v+r*.16],[c+cos(a)*w,hc+sin(a)*w,v+r*.1],[c+cos(b)*w,hc+sin(b)*w,v+r*.1],[c,hc,v+r*.16],[0,0,1],'f')}B.box(F,c-w*.9,c+w*.9,hc-w*.9,hc+w*.9,d-r*.9,v+r*.09,'lr')}};
// ------------------------------------------------------------------ walls with openings (arched or square)
const op=(c,hw,y0,y1,o={})=>({a:c-hw,z:c+hw,y0,y1,sp:o.r===0?y1:y1-hw,...o});
const ns=r=>low===1?(r>1.2?6:4):low?(r>1.2?8:5):r>1.2?18:12;
const crv=(p,x)=>{const c=(p.a+p.z)/2,r=(p.z-p.a)/2;return p.sp+(p.y1-p.sp)*Math.sqrt(Math.max(0,1-((x-c)/r)**2))};
function wall(F,a,z,h0,h1,ops=[],d=0){const X=[a,z];for(const p of ops)X.push(p.a,p.z);X.sort((p,q)=>p-q);
  for(let i=0;i<X.length-1;i++){const x0=X[i],x1=X[i+1];if(x1-x0<.004)continue;let y=h0;for(const p of ops.filter(p=>p.a<x0+.005&&p.z>x1-.005).sort((p,q)=>p.y0-q.y0)){if(p.y0>y+.005)B.panel(F,x0,x1,y,p.y0,d);
    if(p.y1>p.sp+.01){const c=(p.a+p.z)/2,r=(p.z-p.a)/2,n=ns(r);for(let k=0;k<n;k++){const s=c-r*cos(PI*k/n),t=c-r*cos(PI*(k+1)/n);B.q(F,[s,crv(p,s),d],[t,crv(p,t),d],[t,p.y1,d],[s,p.y1,d],[0,0,1])}}y=p.y1}if(h1>y+.005)B.panel(F,x0,x1,y,h1,d)}
  for(const p of ops)fill(F,p,d)}
function reveal(F,p,d,D){const w=[.85,.5,.5,.85];B.q(F,[p.a,p.y0,d],[p.a,p.y0,d-D],[p.a,p.sp,d-D],[p.a,p.sp,d],[1,0,0],'s',w);B.q(F,[p.z,p.y0,d],[p.z,p.y0,d-D],[p.z,p.sp,d-D],[p.z,p.sp,d],[-1,0,0],'s',w);B.q(F,[p.a,p.y0,d],[p.z,p.y0,d],[p.z,p.y0,d-D],[p.a,p.y0,d-D],[0,1,0],'t',[1,1,.6,.6]);
  if(p.y1<=p.sp+.01)B.q(F,[p.a,p.y1,d],[p.z,p.y1,d],[p.z,p.y1,d-D],[p.a,p.y1,d-D],[0,-1,0],'t',[.6,.6,.35,.35]);else{const c=(p.a+p.z)/2,r=(p.z-p.a)/2,R=p.y1-p.sp,n=ns(r);for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,m=(t+u)/2,a=[c+cos(t)*r,p.sp+sin(t)*R],b=[c+cos(u)*r,p.sp+sin(u)*R];B.q(F,[...a,d],[...b,d],[...b,d-D],[...a,d-D],[-cos(m),-sin(m),0],'s',[.75,.75,.4,.4])}}}
function back(F,p,d,ao=.8){if(p.sp>p.y0)B.panel(F,p.a,p.z,p.y0,p.sp,d,[ao,ao,ao*.8,ao*.8]);if(p.y1>p.sp+.01){const c=(p.a+p.z)/2,r=(p.z-p.a)/2,n=ns(r);for(let k=0;k<n;k++){const s=c-r*cos(PI*k/n),t=c-r*cos(PI*(k+1)/n);B.q(F,[s,p.sp,d],[t,p.sp,d],[t,crv(p,t),d],[s,crv(p,s),d],[0,0,1],'f',[ao*.8,ao*.8,ao*.6,ao*.6])}}}
function fill(F,p,d){const D=p.D??.35;if(p.fill==='none')return;const m=B.m,c0=B.c;reveal(F,p,d,D);
  if(p.fill==='stone'){st(.96);back(F,p,d-D)}else if(p.fill==='dark'){mt(MAT.PLAIN,DARK);back(F,p,d-D,.5)}
  else if(p.fill!=='open'){const k=p.y1>p.sp+.01,bd=p.door?6:1;
    glass(B,F,p.a,p.z,p.y0,p.y1,d-D,1,(seed+=37)&255,[60,62,62],k?{arch:p.y1-p.sp}:{});
    if(!low){mt(MAT.PLAIN,[196,194,186]);const w=p.z-p.a,c=(p.a+p.z)/2,nx=p.nx||3,e=d-D+.05;for(let i=1;i<nx;i++){const s=p.a+w*i/nx;B.box(F,s-.022,s+.022,p.y0,crv(p,s),d-D,e,'flr')}const ny=p.ny||5;for(let j=1;j<=ny;j++){const h=p.y0+(p.sp-p.y0)*j/ny;B.box(F,p.a,p.z,h-(j===ny?.05:.022),h+(j===ny?.05:.022),d-D,e,'ftb')}
      if(k){const r=w/2;for(const q of[.45,.94])arc(F,c,p.sp,r*q-.025,r*q+.025,d-D,e,0,PI,8);}}}
  B.m=m;B.c=c0}
function arc(F,c,h,R0,R1,d0,d1,a0=0,a1=PI,n=12){if(low)n=Math.max(4,n>>1);for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,m=(t+u)/2,Q=(v,r,d)=>[c+cos(v)*r,h+sin(v)*r,d];B.q(F,Q(t,R0,d1),Q(u,R0,d1),Q(u,R1,d1),Q(t,R1,d1),[0,0,1]);if(d1-d0<.04)continue;B.q(F,Q(t,R1,d0),Q(u,R1,d0),Q(u,R1,d1),Q(t,R1,d1),[cos(m),sin(m),0],'s');B.q(F,Q(t,R0,d0),Q(u,R0,d0),Q(u,R0,d1),Q(t,R0,d1),[-cos(m),-sin(m),0],'s',[.6,.6,.9,.9])}}
// moulded arch: profile [[r,d],...] swept round
function sweep(F,c,h,pr,n=16){if(low)n=low===1?6:8;for(let j=0;j<pr.length-1;j++){const[r0,d0]=pr[j],[r1,d1]=pr[j+1],l=Math.hypot(r1-r0,d1-d0)||1,nr=-(d1-d0)/l,nd=(r1-r0)/l;for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,m=(t+u)/2,Q=(v,r,d)=>[c+cos(v)*r,h+sin(v)*r,d];B.q(F,Q(t,r0,d0),Q(u,r0,d0),Q(u,r1,d1),Q(t,r1,d1),[cos(m)*nr,sin(m)*nr,nd],Math.abs(nr)>.7?'s':'f',nr<-.3?[.55,.55,.65,.65]:null)}}}
const archi=(F,c,h,r,w,d=0,x=.12)=>sweep(F,c,h,low===1?[[r,d],[r,d+x*.6],[r+w*.72,d+x*.8],[r+w,d+x*1.25],[r+w,d]]:[[r,d],[r,d+x*.5],[r+w*.34,d+x*.5],[r+w*.34,d+x*.72],[r+w*.7,d+x*.72],[r+w*.74,d+x],[r+w*.94,d+x*1.25],[r+w,d+x*1.25],[r+w,d]]);
const key=(F,c,h0,h1,w0,w1,d0,d1)=>{B.q(F,[c-w0/2,h0,d1],[c+w0/2,h0,d1],[c+w1/2,h1,d1+.05],[c-w1/2,h1,d1+.05],[0,0,1]);for(const e of[-1,1])B.q(F,[c+e*w0/2,h0,d0],[c+e*w0/2,h0,d1],[c+e*w1/2,h1,d1+.05],[c+e*w1/2,h1,d0],[e,0,0],'s',[.7,.9,.9,.7]);B.q(F,[c-w0/2,h0,d0],[c+w0/2,h0,d0],[c+w0/2,h0,d1],[c-w0/2,h0,d1],[0,-1,0],'t',[.4,.4,.7,.7]);if(!low){lump(B,F,c,h1-.14,w1*.42,.12,.1,d1+.03);lump(B,F,c,h0+.12,w0*.45,.1,.07,d1+.01)}};
// ------------------------------------------------------------------ mouldings common to the whole building
// modillion cornice with dentils: h0 = top of frieze, h1 = top of cornice, x = reach
function cornice(F,a,z,h0,h1,x,d=0,o={}){const H=h1-h0;bake(true,()=>B.mould(F,a,z,low===1?[[d,h0],[d+.2*x,h0+H*.12],[d+.3*x,h0+H*.58],[d+.86*x,h0+H*.6],[d+.87*x,h0+H*.78],[d+x,h0+H*.97],[d+x,h1],[o.in??-.4,h1+.06]]:[[d,h0],[d+.05,h0+H*.06],[d+.05,h0+H*.1],[d+.2*x,h0+H*.13],[d+.2*x,h0+H*.33],[d+.3*x,h0+H*.42],[d+.3*x,h0+H*.58],[d+.86*x,h0+H*.6],[d+.87*x,h0+H*.78],[d+.92*x,h0+H*.8],[d+x,h0+H*.97],[d+x,h1],[o.in??-.4,h1+.06]],o));
  if(low===1||o.dent===0)return;const B0=B.kind;if(o.hi!==0)at(...o.p||F.A,'hi');bake(false,()=>{const w=x*.24,n=Math.max(2,Math.round((z-a)/(w*3.3)));for(let i=0;i<n;i++){const c=a+(i+.5)*(z-a)/n;B.box(F,c-w/2,c+w/2,h0+H*.44,h0+H*.6,d+.28*x,d+.82*x,low?'fb':'flrb',.9)}if(low)return;
    const v=x*.11,m=Math.max(3,Math.round((z-a)/(v*2.1)));for(let i=0;i<m;i++){const c=a+(i+.5)*(z-a)/m;B.box(F,c-v/2,c+v/2,h0+H*.15,h0+H*.31,d+.18*x,d+.3*x,'frb',.9)}});at(...o.p||F.A,B0)}
// architrave of two fasciae and a cap
const arch=(F,a,z,h0,h1,d=0,o)=>{const H=h1-h0;B.mould(F,a,z,[[d-.02,h0],[d+.02,h0],[d+.03,h0+H*.3],[d+.055,h0+H*.32],[d+.065,h0+H*.72],[d+.1,h0+H*.78],[d+.14,h0+H*.93],[d+.14,h1],[d,h1+.02]],o)};
// the Doric belt that ties front and sides together at half height
function doric(F,a,z,d=0,o={}){if(low!==1)bake(true,()=>B.mould(F,a,z,[[d,TR-.03],[d+.05,TR],[d+.05,TR+.07],[d,TR+.08]],o));bake(true,()=>B.mould(F,a,z,low===1?[[d,MC-.04],[d+.1,MC+.06],[d+.3,MC+.1],[d+.36,MC+.3],[d+.38,MT],[d-.1,MT+.06]]:[[d,MC-.04],[d+.06,MC],[d+.1,MC+.06],[d+.3,MC+.1],[d+.3,MC+.2],[d+.36,MC+.3],[d+.38,MT],[d-.1,MT+.06]],o));
  if(low===1||o.tri===0)return;const B0=B.kind;at(...o.p||F.A,'hi');bake(false,()=>{const n=Math.max(1,Math.round((z-a)/.78));for(let i=0;i<n;i++){const c=a+(i+.5)*(z-a)/n,w=.28;if(low)B.box(F,c-w/2,c+w/2,TR+.08,MC-.06,d,d+.055,'flr');else for(const e of[-1,0,1])B.box(F,c+e*.095-.033,c+e*.095+.033,TR+.08,MC-.06,d,d+.055,'flr');if(low)continue;B.box(F,c-w/2,c+w/2,MC-.07,MC-.03,d,d+.07,'flrb');B.box(F,c-w/2,c+w/2,TR-.1,TR-.05,d,d+.05,'flrb')}});at(...o.p||F.A,B0)}
// the double base moulding of the plain walls
const base=(F,a,z,d=0,o)=>B.mould(F,a,z,low===1?[[d+.1,MB-.02],[d+.16,MB+.02],[d+.06,MB+.14],[d+.12,MB1-.1],[d,MB1+.03]]:[[d+.1,MB-.02],[d+.16,MB+.02],[d+.16,MB+.1],[d+.06,MB+.14],[d+.06,MB1-.13],[d+.12,MB1-.1],[d+.1,MB1-.03],[d,MB1+.03]],o);
// rusticated, worm-eaten basement with its heavy string
function basement(F,a,z,g,d=0,o={}){const D=d+.02;bake(true,()=>{st(.93);const ops=o.ops||[];
    const top=S0,cuts=ops.map(p=>[p.a,p.z]);const run=(h0,h1,x)=>{let s=a;for(const[c0,c1]of cuts.sort((p,q)=>p[0]-q[0])){if(c0>s)B.box(F,s,c0,h0,h1,0,x,'ft');s=c1}if(z>s)B.box(F,s,z,h0,h1,0,x,'ft')};
    wall(F,a,z,PL,top,ops.map(p=>({...p,y0:Math.max(p.y0,PL)})),D);for(const p of ops)B.q(F,[p.a,g,D],[p.z,g,D],[p.z,PL,D-.0],[p.a,PL,D-.0],[0,0,1]);
    run(g-.5,PL,D+.14);for(const p of ops)B.box(F,p.a,p.z,g-.5,g+.1,0,D+.14,'ft');
    for(const[x,e]of[[a,-1],[z,1]])if(o[e<0?'m0':'m1']!==0)B.q(F,[x,g-.5,-.3],[x,g-.5,D],[x,S1,D],[x,S1,-.3],[e,0,0],'s');
    st(.97);B.mould(F,a,z,[[D,S0-.02],[D+.06,S0],[D+.06,S0+.06],[D+.2,S0+.1],[D+.24,S0+.2],[D+.22,S0+.3],[D-.1,S1]],o)});
  if(low===1||o.plain)return;const B0=B.kind;at(...o.p||F.A,'hi');bake(false,()=>{const R=(PL+1e-3,(S0-PL)/4),n=Math.max(1,Math.round((z-a)/(low?2.9:1.15))),w=(z-a)/n,q=.045;for(let r=0;r<4;r++){const y=PL+r*R;for(let i=0;i<=n;i++){let s=a+(i-(r&1)*.5)*w,t=s+w;s=Math.max(a,s);t=Math.min(z,t);if(t-s<.2)continue;const seg=[[s,t]];for(const p of o.ops||[]){const c=(p.a+p.z)/2,rr=(p.z-p.a)/2+.62,hm=y+R*.5;if(hm>p.sp+rr)continue;const hw=Math.sqrt(Math.max(0,rr*rr-Math.max(0,hm-p.sp)**2));for(let k=seg.length;k--;){const[u,v]=seg[k];if(v<c-hw||u>c+hw)continue;seg.splice(k,1);if(c-hw-u>.15)seg.push([u,c-hw]);if(v-c-hw>.15)seg.push([c+hw,v])}}
        for(const[u,v]of seg){const k=.84+.13*((i*7+r*5)%4)/3;st(k);const x=D+.07;B.q(F,[u+q,y+q,x],[v-q,y+q,x],[v-q,y+R-q,x],[u+q,y+R-q,x],[0,0,1],'f',[.86,.86,1,1]);if(low){B.q(F,[u+q,y+q,D],[v-q,y+q,D],[v-q,y+q,x],[u+q,y+q,x],[0,-1,0],'t',[.4,.4,.6,.6]);continue}B.q(F,[u+q,y+R-q,x],[v-q,y+R-q,x],[v-q*.3,y+R-q*.3,D],[u+q*.3,y+R-q*.3,D],[0,.8,.6],'t');B.q(F,[u+q*.3,y+q*.3,D],[v-q*.3,y+q*.3,D],[v-q,y+q,x],[u+q,y+q,x],[0,-.8,.6],'t',[.4,.4,.6,.6]);B.q(F,[u+q*.3,y+q*.3,D],[u+q,y+q,x],[u+q,y+R-q,x],[u+q*.3,y+R-q*.3,D],[-.8,0,.6],'s',[.5,.8,.8,.5]);B.q(F,[v-q*.3,y+q*.3,D],[v-q,y+q,x],[v-q,y+R-q,x],[v-q*.3,y+R-q*.3,D],[.8,0,.6],'s',[.5,.8,.8,.5])}}}
    for(const p of o.ops||[]){const c=(p.a+p.z)/2,r=(p.z-p.a)/2,m=9;st(.95);for(let i=0;i<m;i++){const t=PI*(i+.06)/m,u=PI*(i+.94)/m,x=D+(i===4?.14:.1),Q=(v,k,d)=>[c+cos(v)*k,p.sp+sin(v)*k,d],R1=r+.58;B.q(F,Q(t,r,x),Q(u,r,x),Q(u,R1,x),Q(t,R1,x),[0,0,1]);B.q(F,Q(t,r,D),Q(u,r,D),Q(u,r,x),Q(t,r,x),[-cos((t+u)/2),-sin((t+u)/2),0],'s',[.5,.5,.8,.8]);B.q(F,Q(t,R1,D),Q(u,R1,D),Q(u,R1,x),Q(t,R1,x),[cos((t+u)/2),sin((t+u)/2),0],'s');for(const[v,e]of[[t,-1],[u,1]])B.q(F,Q(v,r,D),Q(v,r,x),Q(v,R1,x),Q(v,R1,D),[-e*sin(v),e*cos(v),0],'s',[.5,.8,.8,.5])}
      mt(MAT.PLAIN,[40,41,42]);for(let i=1;i<9;i++){const s=p.a+(p.z-p.a)*i/9;B.box(F,s-.012,s+.012,p.y0,crv(p,s),D-.16,D-.13,'flr')}}});at(...o.p||F.A,B0)}
// balusters of eight sides between rails
function balu(F,a,z,h,ht,d0,d1,o={}){const dm=(d0+d1)/2;B.box(F,a,z,h,h+.16,d0,d1,'ftlr');B.box(F,a,z,h+ht-.17,h+ht-.04,d0-.02,d1+.02,'fblr');B.box(F,a,z,h+ht-.04,h+ht,d0-.05,d1+.05,'ftblr');B.q(F,[a,h,d0],[z,h,d0],[z,h+.16,d0],[a,h+.16,d0],[0,0,-1]);B.q(F,[a,h+ht-.17,d0-.02],[z,h+ht-.17,d0-.02],[z,h+ht,d0-.05],[a,h+ht,d0-.05],[0,0,-1]);
  const n=Math.max(1,Math.round((z-a)/(low===1?(h>9?1.1:.62):low?.36:.29))),y0=h+.16,H=ht-.33;if(low===1){for(let i=0;i<n;i++){const c=a+(i+.5)*(z-a)/n;B.box(F,c-(h>9?.14:.1),c+(h>9?.14:.1),y0,y0+H,dm-.05,dm+.05,'f')}return}
  const K0=B.kind;if(o.p)at(...o.p,'hi');bake(false,()=>{for(let i=0;i<n;i++){const q=F.at(a+(i+.5)*(z-a)/n,dm);o.near?B.lathe(q[0],q[1],[[.075,y0],[.075,y0+H*.08],[.045,y0+H*.13],[.087,y0+H*.34],[.04,y0+H*.78],[.075,y0+H*.9],[.075,y0+H]],6,{F:F.R?F:null,s:a+(i+.5)*(z-a)/n}):y0>9?B.lathe(q[0],q[1],[[.06,y0],[.088,y0+H*.33],[.042,y0+H*.78],[.075,y0+H]],4,{F:F.R?F:null,s:a+(i+.5)*(z-a)/n}):B.lathe(q[0],q[1],[[.07,y0],[.05,y0+H*.12],[.088,y0+H*.33],[.042,y0+H*.78],[.075,y0+H]],5,{F:F.R?F:null,s:a+(i+.5)*(z-a)/n})}});if(o.p)at(...o.p,K0)}
const pier=(F,a,z,h0,h1,d0,d1,cap=.05)=>{B.box(F,a,z,h0,h1-.14,d0,d1,'flr');B.q(F,[a,h0,d0],[z,h0,d0],[z,h1,d0],[a,h1,d0],[0,0,-1]);B.box(F,a-cap,z+cap,h1-.14,h1,d0-cap,d1+cap,'flrtb')};
// a parapet of piers and balusters over a cornice
function parapet(F,a,z,h0,h1,d0,d1,bays,pw=.9,o={}){B.box(F,a,z,h0,h0+.28,d0,d1+.03,'ft');const L=z-a,n=bays,w=(L-pw)/n;for(let i=0;i<=n;i++){const c=a+pw/2+i*w;pier(F,c-pw/2,c+pw/2,h0,h1,d0,d1)}for(let i=0;i<n;i++)balu(F,a+pw+i*w,a+(i+1)*w,h0+.24,h1-h0-.3,d0,d1,o)}
// square stone post with a round-topped cap, as on the terrace
function post(a,o,w,h0,h1,big=0){const p=P(a,o),F=new Frame([P(a-w/2,o),P(a+w/2,o)]);F.R=null;for(const q of[[-w/2,w/2,w/2,w/2],[w/2,w/2,w/2,-w/2],[w/2,-w/2,-w/2,-w/2],[-w/2,-w/2,-w/2,w/2]]){const f=new Frame([P(a+q[0],o+q[1]),P(a+q[2],o+q[3])],1,1);f.R=null;st();B.box(f,0,f.L,h0,h0+.34,-.05,.07,'ft');B.panel(f,0,f.L,h0+.34,h1,0);st(.9);B.mould(f,0,f.L,[[0,h1-.02],[.03,h1],[.1,h1+.05],[.1,h1+.15],[-.04,h1+(big?.3:.2)]])}
  st(.86);const t=h1+(big?.3:.2);rectTop(a-w/2+.03,o-w/2+.03,a+w/2-.03,o+w/2-.03,t);if(!big&&low!==1){for(const e of low?[0]:[-1,1]){const hw=low?w*.44:w*.24,f=new Frame([P(a+e*w*.24-hw,o+w*.42),P(a+e*w*.24+hw,o+w*.42)]);f.R=null;for(const s of[0,1]){const g=s?new Frame([f.p[1],f.p[0]].map((_,i)=>P(a+e*w*.24+(i?-hw:hw),o-w*.42))):f;g.R=null;for(let i=0;i<8;i++){const u=PI*i/8,v=PI*(i+1)/8;const X=k=>[g.L/2+cos(k)*hw,t-.02+sin(k)*hw,0];B.q(g,[g.L/2,t-.02,0],X(u),X(v),[g.L/2,t-.02,0],[0,0,1]);if(!s)B.q(g,X(u),X(v),[X(v)[0],X(v)[1],-w*.84],[X(u)[0],X(u)[1],-w*.84],[cos((u+v)/2),sin((u+v)/2),0],'t')}}}}}
// seated winged sphinx, two to a corner
const fig=(k,a,o,h,da,d0,s=1,look=STONE)=>(ctx.statues??=[]).push({k,fig:1,x:P(a,o)[0],y:P(a,o)[1],h:lev(h),hd:HD(da,d0),s,look});
const STONE=[[.50,.47,.40,1],[.64,.61,.53,.7],0,60];
export{fig as _fig};
// ------------------------------------------------------------------ the centre: portico and the block behind it
const WA=7.83,LA=8.4,OB=6.4,AB=12.3,OW=16.0,CX=[-7.4,-6.0,-2.52,2.52,6.0,7.4],OC=18.35;
function portico(){at(0,17);K=1;const F=fr(-WA,OC,WA,OC,TF-.3,AP+1),c=F.L/2,Wl=fr(-WA,OW,WA,OW,TF-.3,18.2);
  st();for(const x of CX)corC(F,c+x,0,.53,9.0,E0,{plain:1,pl:.14});
  // pedestals: pairs at the ends, single within, running back to the wall
  const ped=(a0,a1)=>{const g=[[a0,OW,a0,19.28],[a0,19.28,a1,19.28],[a1,19.28,a1,OW]].map(q=>fr(q[2]===q[0]&&q[1]<q[3]?q[0]:q[0],q[1],q[2],q[3],TF-.3,9.2,1,1));
    bake(true,()=>{for(const f of g){st();B.mould(f,0,f.L,[[.1,TF],[.1,TF+.3],[.03,TF+.42],[0,TF+.46],[-.04,8.42],[.0,8.5],[.09,8.58],[.14,8.68],[.14,8.78],[-.06,8.86]])}rectTop(a0-.02,OW,a1+.02,19.24,8.86)})};
  ped(-8.05,-5.3);ped(-3.2,-1.84);ped(1.84,3.2);ped(5.3,8.05);
  // responds on the wall
  for(const x of[-6.0,-2.52,2.52,6.0])corP(Wl,WA+x,.98,8.95,E0,.72);
  for(const e of[-1,1]){const q=sd(e,LA-.1,15.55,16.95,TF-.3,18.2);corP(q,q.L/2,1.34,8.95,E0,.02);const f=fr(e<0?-LA+.1:LA-1.1,16.95,e<0?-LA+1.1:LA-.1,16.95,0,0);corP(f,.5,.98,8.95,E0,.02);st();bake(true,()=>{B.box(q,0,q.L,8.95,E0-1.1,-.9,0,'flr');B.box(f,0,1,8.95,E0-1.1,-1,0,'f')});
    bake(true,()=>{B.box(q,-.2,q.L+.1,TF-.2,8.55,-1,.05,'flrt');B.mould(q,-.2,q.L+.1,[[.05,8.5],[.12,8.58],[.17,8.7],[.17,8.8],[-.3,8.9]],{m0:.5,m1:.5});})}
  // the wall: three doors, three windows over them
  const ops=[];for(const[x,w,k]of[[-4.26,.78,0],[0,.95,1],[4.26,.78,0]]){ops.push(op(WA+x,w+.72,TF,k?12.05:11.75,{D:.75,fill:'none'}),op(WA+x,.72,14.15,k?17.35:17.2,{D:.45,nx:3,ny:5}))}
  st(.95);bake(true,()=>wall(Wl,0,Wl.L,TF-.2,E0,ops));
  for(const[x,w,k]of[[-4.26,.78,0],[0,.95,1],[4.26,.78,0]]){const s=WA+x,p=ops[k?2:x<0?0:4],y1=p.y1,sp=p.sp;st(.95);bake(true,()=>{reveal(Wl,p,0,.75)});archi(Wl,s,sp,w+.72,.42,0,.14);key(Wl,s,y1-.02,y1+.62,.3,.46,0,.3);
    // inner order: jamb columns, entablature on the springing line, square door and half-round light
    const d=-.75;st(.9);back(Wl,{...p,y0:sp},d-.0,.7);for(const e of[-1,1]){const q0=s+e*(w+.72),q1=s+e*w*.9;B.box(Wl,Math.min(q0,q1),Math.max(q0,q1),TF,sp,d-.3,d+.02,'flr');ion(Wl,s+e*(w+.36),d+.3,.19,TF+.4,sp-.42,{pl:.3})}
    B.mould(Wl,s-w-.72,s+w+.72,[[d,sp-.42],[d+.5,sp-.4],[d+.5,sp-.16],[d+.56,sp-.12],[d+.64,sp-.02],[d+.64,sp+.04],[d,sp+.06]],{m0:0,m1:0});
    mt(MAT.PLAIN,[26,26,27]);B.panel(Wl,s-w*.9,s+w*.9,TF,sp-.42,d-.28,[.5,.5,.35,.35]);mt(MAT.PLAIN,[52,40,30]);if(!low)for(const e of[-1,1]){B.box(Wl,s+e*w*.9-.07*(e>0?1:0),s+e*w*.9+.07*(e<0?1:0),TF,sp-.42,d-.28,d-.18,'flr')}B.box(Wl,s-w*.9,s+w*.9,sp-1.05,sp-.95,d-.28,d-.2,'fb');
    glass(B,Wl,s-w*.78,s+w*.78,sp+.08,sp+.08+w*.78,d+.02,1,7,[88,86,80],{arch:w*.78});st();arc(Wl,s,sp+.08,w*.78,w*.78+.1,d,d+.08,0,PI,10);
    // carved spandrels: figures lying on the arch
    if(!low){st(.84);for(const e of[-1,1]){const R=w+1.14,A=(t,r)=>[s+e*cos(t)*r,sp+sin(t)*r],L=(t,r,a,b,d,q)=>{const z=A(t,r);lump(B,Wl,z[0],z[1],a,b,d,0,q*e)};
        L(.30,R+.24,.13,.42,.16,.15);L(.52,R+.30,.17,.36,.2,.45);L(.78,R+.40,.24,.34,.26,.7);L(.80,R+.78,.13,.15,.22,0);L(1.05,R+.34,.10,.42,.16,1.15);L(1.27,R+.24,.16,.14,.14,1.4);L(.62,R+.72,.12,.36,.12,.5);L(.44,R+.62,.12,.24,.1,.2);L(.95,R+.72,.3,.1,.1,.9);L(.2,R+.16,.1,.2,.1,0)}}
    // belt over the door, balcony, window dressed with little columns
    st();B.mould(Wl,s-w-1.25,s+w+1.25,[[0,12.95],[.08,12.98],[.1,13.08],[.3,13.12],[.34,13.26],[0,13.34]],{m0:0,m1:0});const y=13.34;for(const e of[-1,1]){const x=s+e*1.22;B.box(Wl,x-.34,x+.34,y,14.1,0,.26,'flrt');for(const v of[-.17,.17]){ion(Wl,x+v,.15,.1,14.24,16.12,{pl:.14,cap:.2})}B.box(Wl,x-.3,x+.3,14.1,16.14,0,.05,'flr');B.mould(Wl,x-.32,x+.32,[[0,16.1],[.26,16.12],[.28,16.34],[.38,16.44],[.38,16.52],[0,16.56]],{m0:0,m1:0})}
    balu(Wl,s-.88,s+.88,y,.78,.02,.26,{p:[x,OW]});st();archi(Wl,s,ops[k?3:x<0?1:5].sp,.72,.26,0,.1)}
  // entablature, soffit and pediment
  st();bake(true,()=>{rectTop(-WA,OW,WA,OC+.43,E0,-1)});const Es=[fr(-WA,OC+.43,WA,OC+.43,E0-.3,AP+1,1,1),sd(-1,WA,OB,OC+.43,E0-.3,22,0,1),sd(1,WA,OB,OC+.43,E0-.3,22,0,1)];
  for(const[i,f]of Es.entries()){st();bake(true,()=>{arch(f,0,f.L,E0,E1);B.panel(f,0,f.L,E1,E2+.02,.0)});cornice(f,0,f.L,E2,E3,.72,0,{in:-.5,p:i?[i>1?WA:-WA,12]:[0,19]})}
  // inner face of the beam
  const f=Es[0];B.q(f,[0,E0,-.86],[f.L,E0,-.86],[f.L,E1,-.86],[0,E1,-.86],[0,0,-1],'f',[.6,.6,.4,.4]);
  {const F2=fr(-WA-.72,OC+.43,WA+.72,OC+.43,0,0);F2.R=f.R;gablet(B,F2,{a:0,z:F2.L,y:E3-.05,rise:AP-E3-.34,dF:0,x:.72,T:.4,D:5.2,dent:1});if(!low){at(0,19,'hi');bake(false,()=>{const sl=(AP-E3-.34)/(WA+.72),n=17;st(.95);for(const e of[-1,1])for(let i=1;i<n;i++){const s=F2.L/2+e*(WA+.72)*(1-i/n),h=E3-.05+(AP-E3-.34)*i/n;B.box(F2,s-.09,s+.09,h-.11,h+.02,.2,.62,'flrb',.85)}});at(0,17)}}
  // Britannia's stepped pedestal, and the blocks for the lion and the unicorn
  const blk=(a,o,w,d,h0,h1,x=.08)=>{for(const q of[[-w,d,w,d],[w,d,w,-d],[w,-d,-w,-d],[-w,-d,-w,d]]){const g=fr(a+q[0],o+q[1],a+q[2],o+q[3],0,0,1,1);bake(true,()=>{st(.96);B.mould(g,0,g.L,[[.12,h0],[.12,h0+.3],[0,h0+.36],[0,h1-.22],[x,h1-.16],[x,h1-.02],[-.1,h1]])})}rectTop(a-w,o-d,a+w,o+d,h1)};
  blk(0,17.4,1.0,1.05,AP-1.2,24.55);for(const e of[-1,1]){blk(e*7.0,17.75,1.0,1.25,E3,21.75)}
  st();bake(true,()=>{for(const e of[-1,1]){const q=sd(e,WA-.1,OB,16.2,0,0);}});
}
// one side bay of the portico block, seen from the gardens
function bayside(e){at(e*9,11);const F=sd(e,WA,OB,16.2,TF-1,20),u=o=>F.s(o),I=(x,y)=>F.iv(x,y),bc=11.35;st();
  const c=u(bc),w0=op(c,.62,14.1,17.0,{D:.42,nx:3,ny:5}),dr=op(c,1.28,TF,11.55,{D:.8,fill:'none'});
  bake(true,()=>wall(F,0,F.L,TF-1,E0,[dr,w0]));
  bake(true,()=>reveal(F,dr,0,.8));st(.95);archi(F,c,dr.sp,1.28,.36,0,.14);key(F,c,11.5,12.0,.26,.38,0,.28);
  {const d=-.8;mt(MAT.PLAIN,[150,150,146]);glass(B,F,dr.a,dr.z,TF,dr.y1,d,1,11,[70,70,68],{arch:1.28});if(!low){mt(MAT.PLAIN,[190,188,180]);for(let i=1;i<7;i++){const s=dr.a+i*2.56/7;B.box(F,s-.02,s+.02,TF,crv(dr,s),d,d+.06,'flr')}for(const h of[8.0,9.0,9.9,dr.sp])B.box(F,dr.a,dr.z,h-.04,h+.04,d,d+.07,'ftb');arc(F,c,dr.sp,.6,.66,d,d+.06,0,PI,10);arc(F,c,dr.sp,1.18,1.28,d,d+.08,0,PI,12)}
    st();for(const q of[-1,1]){ion(F,c+q*1.0,d+.36,.17,TF+1.3,9.75,{pl:.5});B.box(F,c+q*1.0-.3,c+q*1.0+.3,9.75,dr.sp,d,d+.66,'flrb');B.mould(F,c+q*1.06-.42,c+q*1.06+.42,[[d+.6,10.0],[.06,10.04],[.14,10.2],[.14,10.28],[d,10.3]],{m0:0,m1:0})}}
  // piers of the lower storey, each pair carrying the belt forward
  const prs=[[12.95,15.3,1],[6.5,9.2,1]];for(const[x,y]of prs){const[s,t]=I(x,y);st();bake(true,()=>{B.box(F,s,t,TF-1,MT,0,.34,'flr');for(const q of[[x,x+.95],[y-.95,y]]){const[a,b]=I(...q);B.box(F,a,b,TF-1,MC,.34,.62,'flr');B.mould(F,a,b,[[.72,MB],[.74,MB+.12],[.66,MB+.2],[.62,MB1]],{m0:1,m1:1})}});
    for(const q of[[x-.02,x+.97],[y-.97,y+.02]]){const[a,b]=I(...q);doric(F,a,b,.62,{m0:1,m1:1,p:[e*8.5,11]});st();
      bake(true,()=>{B.box(F,a+.02,b-.02,MT,13.5,0,.66,'flrt');B.mould(F,a+.02,b-.02,[[.66,13.42],[.72,13.46],[.74,13.56],[.6,13.62]],{m0:1,m1:1});B.box(F,a+.06,b-.06,13.56,13.98,0,.62,'flrt')});
      const o=(q[0]+q[1])/2;fig('tsphinx',e*(WA+.3),o,13.98,e,0,1)}
    const[a,b]=I(x+.97,y-.97);doric(F,a,b,.34,{p:[e*8.5,11]});}
  {const[a,b]=I(9.2,12.95);doric(F,a,b,0,{p:[e*8.5,11]});st();const g=c;B.box(F,g-1.15,g+1.15,MT,13.3,0,.32,'ft');for(const q of[-1,1]){B.box(F,g+q*.92-.24,g+q*.92+.24,MT,14.05,0,.34,'flrt');for(const v of[-.11,.11])ion(F,g+q*.94+v,.17,.09,14.15,16.0,{pl:.1,cap:.18});B.mould(F,g+q*.94-.27,g+q*.94+.27,[[0,16.0],[.28,16.02],[.3,16.2],[.38,16.3],[.38,16.38],[0,16.42]],{m0:0,m1:0})}balu(F,g-.68,g+.68,13.3,.75,.05,.3,{p:[e*8.5,11]});st();archi(F,g,w0.sp,.62,.24,0,.1);key(F,g,16.95,17.4,.2,.3,0,.2)}
  // upper pilaster strips with a cap band
  for(const o of[15.1,13.35,9.0,7.0]){const[a,b]=I(o-.42,o+.42);bake(true,()=>{B.box(F,a,b,14.0,E0,0,.16,'flr');B.mould(F,a,b,[[.16,E0-.42],[.22,E0-.38],[.22,E0-.3],[.16,E0-.26]],{m0:1,m1:1})})}
  {const[a,b]=I(OB,16.0);for(const q of[[13.95,14.7],[7.6,8.4]]){const[s,t]=I(...q);if(!low)B.box(F,s,t,15.9,16.08,0,.1,'flrb')}}
  parapet(F,...I(OB+1,15.6),E3+.05,21.55,-1.3,-.9,3,.95,{p:[e*7,11]});
  // low wall under the bay beside the portico
  const top=[[e*WA,OB],[e*WA,16.9],[0,16.9],[0,OB]];mt(MAT.LEAD,LEAD);poly(top,E3+.02)}
function block(){ // the square block behind, which carries the dome
  K=1;for(const e of[-1,1]){at(e*10,OB);const q=e<0?[-AB,-WA]:[WA,AB],F=fr(q[0],OB,q[1],OB,TF-1,22,e<0?1:0,e<0?0:1),X=a=>a-q[0],S=sd(e,AB,-19,OB,G-.5,22,0,1),L=F.L;st();
    const nA=e<0?1.1:L-1.1;
    bake(true,()=>{B.panel(F,0,L,TF-1,E0);});
    basement(S,...S.iv(-.72,OB),G,0,{p:[e*AB,2],m0:0,m1:0});const U=o=>S.s(o),ops=[op(U(2.2),.55,8.6,11.35,{D:.6,fill:'stone'}),op(U(2.2),.6,14.45,17.1,{D:.4,nx:3,ny:5})];at(e*AB,-2);st();bake(true,()=>wall(S,0,S.L,G-.5,E0,ops));
    for(const[f,p]of[[F,[e*10,OB]],[S,[e*AB,-2]]]){st();bake(true,()=>{B.mould(f,0,f.L,[[0,13.95],[.1,14.0],[.1,14.06],[.0,14.12]]);B.mould(f,0,f.L,[[0,13.28],[.12,13.34],[.12,13.44],[0,13.5]])});if(f===F)doric(f,0,f.L,0,{p});else{const[a,b]=S.iv(-.72,OB);doric(f,a,b,0,{p,m0:e>0?1:0,m1:e>0?0:1})}
      st();bake(true,()=>{arch(f,0,f.L,E0-.28,E1-.2,.02);B.panel(f,0,f.L,E1-.2,E2+.02,.02)});cornice(f,0,f.L,E2,E3,.72,0,{in:-.5,p})}
    // shallow pilasters and the sunk band between them
    const strips=e<0?[[.06,.62],[1.2,2.0]]:[[L-.62,L-.06],[L-2.0,L-1.2]];for(const[a,b]of strips){bake(true,()=>B.box(F,a,b,14.1,E0-.28,0,.14,'flr'));B.mould(F,a,b,[[.14,E0-.62],[.19,E0-.58],[.19,E0-.5],[.14,E0-.46]],{m0:1,m1:1})}B.box(F,0,L,16.38,16.5,0,.06,'ftb');
    for(const o of[5.9,4.1,.3,-1.5,-6,-10,-14]){const[a,b]=S.iv(o-.4,o+.4);bake(true,()=>B.box(S,a,b,14.1,E0-.28,0,.14,'flr'))}
    {const s=U(2.2);st();archi(S,s,ops[1].sp,.6,.24,0,.1);for(const q of[-1,1]){if(!low)for(const v of[0])ion(S,s+q*.95,.14,.09,14.45,16.2,{pl:.1,cap:.18});B.mould(S,s+q*.95-.2,s+q*.95+.2,[[0,16.2],[.24,16.22],[.3,16.4],[0,16.46]],{m0:0,m1:0})}B.box(S,s-1.25,s+1.25,13.5,13.62,0,.3,'flrt');balu(S,s-.62,s+.62,13.62,.72,.03,.27,{p:[e*AB,2]})}
    st();parapet(F,...(e<0?[1.9,L-.3]:[.3,L-1.9]),E3+.05,21.3,-.95,-.55,1,.5,{p:[e*10,OB]});parapet(S,...S.iv(-18.6,3.2),E3+.05,21.3,-.95,-.55,6,.9,{p:[e*AB,-6]});
    // the corner of the parapet: two blocks and a high one between
    const[a,b]=S.iv(3.2,OB-.3);bake(true,()=>{pier(F,...(e<0?[.35,1.9]:[L-1.9,L-.35]),E3,21.75,-1.5,-.35);pier(S,a+.05,b-.05,E3,21.55,-1.3,-.35)});
    mt(MAT.LEAD,LEAD);rectTop(e<0?-AB:WA,-19,e<0?-WA:AB,OB,E3+.03)}
  const R=fr(AB,-19,-AB,-19,12,22);st();bake(true,()=>B.panel(R,0,R.L,12,E3));parapet(R,0,R.L,E3,21.3,-.95,-.55,6,.9,{p:[0,-19]});mt(MAT.LEAD,LEAD);rectTop(-WA,-19,WA,OB,E3+.03);dome()}
function dome(){const a=0,o=-4.6,[x,y]=P(a,o),z0=22.15,R=6.85,H=5.55,N=36,prof=t=>[R*cos(t),z0+H*sin(t)],T1=Math.acos(2.35/R);at(a,o);st();
  bake(true,()=>{B.lathe(x,y,[[7.3,E3],[7.3,21.5],[7.4,21.56],[7.4,21.72],[7.15,21.8],[7.05,22.1],[6.85,22.2]],low?24:36);});
  mt(MAT.PLAIN,[62,84,78]);const n=low?6:10;bake(true,()=>B.lathe(x,y,[...Array(n+1)].map((_,i)=>prof(T1*i/n)),low?24:36));
  bake(false,()=>{mt(MAT.PLAIN,[222,226,224]);const M=low?5:9,NN=low?18:N;for(let k=0;k<NN;k++){const th=2*PI*k/NN,c=cos(th),s=sin(th),w=(low?.13:.1);for(let i=0;i<M;i++){const q=t=>{const[r,h]=prof(t),nr=cos(t)/R,nh=sin(t)/H,l=Math.hypot(nr,nh);return[r+nr/l*.1,h+nh/l*.1,nr/l,nh/l,r/R]},A=q(T1*i/M),C=q(T1*(i+1)/M);const v=(p,e,k2)=>B.v(x+c*(p[0]-(k2?.1*p[2]:0))-s*e*w*(.45+.55*p[4]),y+s*(p[0]-(k2?.1*p[2]:0))+c*e*w*(.45+.55*p[4]),p[1]-(k2?.1*p[3]:0),k2?-s*e:c*p[2],k2?c*e:s*p[2],k2?0:p[3],0,p[1],1/2048,1/2048,k2?.6:1);
      const i0=v(A,-1,0),i1=v(A,1,0),i2=v(C,1,0),i3=v(C,-1,0);B.tri(i0,i1,i2);B.tri(i0,i2,i3);if(!low)for(const e of[-1,1]){const p=[v(A,e,2),v(A,e,2),v(C,e,2),v(C,e,2)];const g=[B.v(x+c*A[0]-s*e*w*(.45+.55*A[4]),y+s*A[0]+c*e*w*(.45+.55*A[4]),A[1],-s*e,c*e,0,0,0,1/2048,1/2048,1),B.v(x+c*C[0]-s*e*w*(.45+.55*C[4]),y+s*C[0]+c*e*w*(.45+.55*C[4]),C[1],-s*e,c*e,0,0,0,1/2048,1/2048,1)];B.tri(p[0],g[0],g[1]);B.tri(p[0],g[1],p[2])}}}
    if(!low)for(let i=1;i<7;i++){const[r,h]=prof(T1*i/7);mt(MAT.PLAIN,[120,138,132]);B.lathe(x,y,[[r+.02,h-.05],[r+.05,h],[r,h+.05]],36)}
    // lantern: gallery with rail, glazed drum, ribbed cap
    mt(MAT.PLAIN,[176,182,182]);B.lathe(x,y,[[2.3,27.0],[2.55,27.2],[2.62,27.3],[2.62,27.5],[1.6,27.56]],24);mt(MAT.PLAIN,[62,68,70]);B.lathe(x,y,[[1.5,27.5],[1.5,28.2]],20);mt(MAT.PLAIN,[176,182,182]);B.lathe(x,y,[[1.5,28.2],[1.75,28.24],[1.78,28.4],[1.5,28.5],[.8,28.62],[.74,28.66]],20);if(!low)for(let i=0;i<20;i++){const t=i*PI/10;B.lathe(x+cos(t)*1.52,y+sin(t)*1.52,[[.05,27.5],[.05,28.2]],4)}
    mt(MAT.PLAIN,[88,106,102]);B.lathe(x,y,[0,.25,.5,.75,1].map(t=>[.72*cos(t*PI/2),28.66+.66*sin(t*PI/2)]),12);mt(MAT.PLAIN,[222,226,224]);for(let k=0;k<8;k++){const t=k*PI/4,F=new Frame([[x-cos(t)*.01,y-sin(t)*.01],[x+cos(t)*.72,y+sin(t)*.72]]);F.R=null;for(let i=0;i<4;i++){const q=j=>[.01+.75*cos(j*PI/8),28.66+.69*sin(j*PI/8),0];B.q(F,[q(i)[0],q(i)[1],.03],[q(i+1)[0],q(i+1)[1],.03],[q(i+1)[0],q(i+1)[1],-.03],[q(i)[0],q(i)[1],-.03],[cos((i+.5)*PI/8),sin((i+.5)*PI/8),0],'t')}}B.lathe(x,y,[[.07,29.3],[.03,29.55],[0,29.8]],6);
    if(!low){mt(MAT.PLAIN,[120,126,126]);for(let i=0;i<12;i++){const t=i*PI/6;B.lathe(x+cos(t)*2.5,y+sin(t)*2.5,[[.022,27.5],[.022,28.5]],4)}for(const h of[28.0,28.47])B.lathe(x,y,[[2.48,h],[2.52,h],[2.52,h+.035],[2.48,h+.035]],24)}});
  // flagpole on the portico roof
  {const[p,q]=P(-.1,6.2);mt(MAT.PLAIN,[226,226,222]);bake(false,()=>B.lathe(p,q,[[.11,E3],[.09,26],[.05,34.5],[.1,34.6],[0,34.8]],8))}}
// ------------------------------------------------------------------ the wings and the end pavilions
function wing(e){const o=-.72,a0=AB,a1=PI0,q=e<0?[-a1,-a0]:[a0,a1],F=fr(q[0],o,q[1],o,G-.5,15.5),L=F.L,m=e<0?a1-21.05:21.05-a0,p=[e*21,o];at(...p);st();
  const nic=op(m,1.0,6.92,11.5,{D:.55,fill:'stone'});bake(true,()=>wall(F,0,L,S1-.1,MT,[nic]));const bo=[-6.3,0,6.3].map(x=>op(m+x,.85,G+.3,5.45,{D:.4,nx:2,ny:2}));basement(F,0,L,G,0,{ops:bo,p});
  st();bake(true,()=>{base(F,0,m-2.8);base(F,m+2.8,L);B.box(F,0,L,S1-.06,S1+.2,0,.1,'ft')});doric(F,0,m-2.75,0,{p});doric(F,m+2.75,L,0,{p});
  st();bake(true,()=>{B.box(F,0,L,MT,PAR-.1,-.5,-.02,'ft');B.box(F,0,L,MT+.02,MT+.3,-.1,.04,'ft');B.box(F,0,L,PAR-.12,PAR,-.55,.06,'ftb')});
  // centre bay: paired Ionic pilasters, niche between two little columns, pediment and attic
  for(const s of[-1,1]){ionP(F,m+s*2.5,.5,MB1-.1,TR-.02,.16);ionP(F,m+s*1.79,.55,MB1-.1,TR-.02,.3);st();const a=s>0?m+1.48:m-2.84,b=a+1.36;bake(true,()=>{B.box(F,Math.min(m+s*1.44,m+s*2.14),Math.max(m+s*1.44,m+s*2.14),S1+.1,MB,0,.42,'flrt');B.box(F,a,b,S1+.1,MB,0,.26,'flrt')});base(F,Math.min(m+s*1.46,m+s*2.12),Math.max(m+s*1.46,m+s*2.12),.3,{m0:1,m1:1});base(F,Math.min(m+s*2.14,m+s*2.8),Math.max(m+s*2.14,m+s*2.8),.16,{m0:1,m1:1});
    // little column in the jamb, with its own entablature and plinth
    {const x=m+s*1.13;if(!low)ion(F,x,.06,.14,7.1,9.72,{pl:.12});st();bake(true,()=>{B.box(F,x-.28,x+.28,S1+.1,7.1,-.2,.2,'flrt');B.box(F,x-.27,x+.27,9.72,10.2,-.3,.14,'flrb')});B.mould(F,x-.3,x+.3,[[.14,10.16],[.2,10.2],[.24,10.3],[.3,10.34],[.3,10.44],[-.3,10.5]],{m0:1,m1:1})}}
  st(.9);B.mould(F,m-.98,m+.98,[[-.54,10.12],[-.46,10.2],[-.38,10.34],[-.38,10.44],[-.54,10.48]],{m0:0,m1:0});
  st();archi(F,m,10.5,1.0,.3,0,.14);key(F,m,11.45,12.0,.2,.3,0,.26);
  bake(true,()=>{arch(F,m-2.75,m+2.75,TR,TR+.3,.16,{m0:1,m1:1});B.box(F,m-2.75,m+2.75,TR+.28,MC+.05,0,.18,'flr');arch(F,m-2.1,m+2.1,TR,TR+.3,.3,{m0:1,m1:1});B.box(F,m-2.1,m+2.1,TR+.28,MC+.05,0,.3,'flr')});cornice(F,m-2.1,m+2.1,MC,MT+.05,.42,.3,{m0:1,m1:1,in:-.1,p});cornice(F,m-2.78,m-2.1,MC,MT+.05,.42,.14,{m0:1,m1:0,in:-.1,p});cornice(F,m+2.1,m+2.78,MC,MT+.05,.42,.14,{m0:0,m1:1,in:-.1,p});
  {const c=e*21.05,g=fr(c-2.52,o+.3,c+2.52,o+.3,0,0);g.R=null;st();gablet(B,g,{a:0,z:g.L,y:MT,rise:1.0,dF:0,x:.42,T:.24,D:.6,dent:1})}
  bake(true,()=>{st(.96);B.box(F,m-2.0,m+2.0,MT,15.05,-.75,-.12,'flrt');B.q(F,[m-2,MT,-.75],[m+2,MT,-.75],[m+2,15.05,-.75],[m-2,15.05,-.75],[0,0,-1]);B.box(F,m-2.06,m+2.06,14.9,15.1,-.8,-.06,'flrtb')});
  // scrolls against the attic
  if(!low)for(const s of[-1,1])for(const[x,y,r]of[[2.2,14.2,.3],[2.55,13.98,.2]])lump(B,F,m+s*x,y,r,r,.14,-.35);
  // ribbed roof of the gallery behind: up to a ridge and down again
  glaze(q[0],q[1],o-.55,-10.9,PAR-.02,15.9,1)}
// a long roof from (a0..a1) between o1 and o0, ridge in the middle; ribs every .75 m
function glaze(a0,a1,o1,o0,h0,h1,k=0){const r=(o0+o1)/2,F1=fr(a0,o1,a1,o1,0,0),W=o1-r,l=Math.hypot(W,h1-h0),nx=(h1-h0)/l,nz=W/l,L=a1-a0;mt(MAT.LEAD,[138,144,148]);at((a0+a1)/2,r);bake(true,()=>{B.q(F1,[0,h0,0],[L,h0,0],[L,h1,-W],[0,h1,-W],[0,nz,nx],'t');B.q(F1,[0,h1,-W],[L,h1,-W],[L,h0,-2*W],[0,h0,-2*W],[0,nz,-nx],'t');for(const s of[0,1]){const x=s*L;B.q(F1,[x,h0,0],[x,h0,-2*W],[x,h1,-W],[x,h1,-W],[s?1:-1,0,0],'s')}});
  if(low)return;at((a0+a1)/2,r,'hi');bake(false,()=>{mt(MAT.PLAIN,[176,180,182]);const n=Math.round(L/.75);for(let i=0;i<=n;i++){const s=i*L/n;for(const g of[0,1]){const d0=g?-2*W:0,z=g?-nx:nx;for(const e of[-1,1])B.q(F1,[s+e*.03,h0,d0],[s+e*.03,h1,-W],[s,h1+.1*nz,-W+.1*z],[s,h0+.1*nz,d0+.1*z],[e,.3,0],'s')}}});at((a0+a1)/2,r)}
// A pavilion: c = centre, faces given by the frame. Used on the river front and, plainer, on the flanks.
const PW=5.85,PC=34.95,OR=-11.0,PE=PC+PW,PI0=PC-PW;
function pavFace(F,p,rich=1){const L=F.L,m=L/2,ar=op(m,1.56,MB1-.1,14.6,{D:1.5,fill:'none'});at(...p);st();
  const bo=[op(m,.97,G+.2,5.42,{D:.55,nx:3,ny:3})];
  // projecting centre
  const C=4.12,d=.24;bake(true,()=>{wall(F,m-C,m+C,S1-.1,Q0,[ar],d);for(const s of[-1,1]){const x=m+s*C;B.q(F,[x,S1-.1,0],[x,S1-.1,d],[x,Q2,d],[x,Q2,0],[s,0,0],'s')}B.panel(F,0,m-C,S1-.1,Q0);B.panel(F,m+C,L,S1-.1,Q0)});
  basement(F,m-C,m+C,G,d,{ops:bo,p,m0:1,m1:1});basement(F,0,m-C,G,0,{p});basement(F,m+C,L,G,0,{p});
  // deep niche: barrel arch, curved back with a smaller arch, two little Ionic columns, balustrade
  st(.97);bake(true,()=>{reveal(F,ar,d,.55);B.q(F,[m-1.56,ar.y0,d-.55],[m+1.56,ar.y0,d-.55],[m+1.56,ar.y0,-1.5],[m-1.56,ar.y0,-1.5],[0,1,0],'t',[.8,.8,.5,.5]);
    const n=low?5:10,Z=ar.sp;for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,mm=(t+u)/2,X=(v,h)=>[m+cos(v)*1.56,h,d-.55-sin(v)*.95],A=.72-.18*sin(mm);B.q(F,X(t,ar.y0),X(u,ar.y0),X(u,Z),X(t,Z),[-cos(mm),0,sin(mm)],'f',[A,A,A,A]);for(let j=0;j<(low?3:5);j++){const J=low?3:5,f0=PI/2*j/J,f1=PI/2*(j+1)/J,Y=(v,f)=>[m+cos(v)*1.56*cos(f),Z+1.56*sin(f),d-.55-sin(v)*.95*cos(f)],fm=(f0+f1)/2;B.q(F,Y(t,f0),Y(u,f0),Y(u,f1),Y(t,f1),[-cos(mm)*cos(fm),-sin(fm),sin(mm)*cos(fm)],'f',[A*.95,A*.95,A*.85,A*.85])}}});
  st();archi(F,m,ar.sp,1.56,.38,d,.14);key(F,m,14.5,15.05,.28,.42,d,d+.3);if(!low){const k=m;for(const s of[-1,1])lump(B,F,k+s*.17,14.95,.09,.12,.12,d+.28)}
  B.mould(F,m-1.9,m-1.56,[[d,12.66],[d+.08,12.7],[d+.1,12.84],[d+.24,12.92],[d+.26,13.04],[d,13.08]],{m0:0,m1:0});B.mould(F,m+1.56,m+1.9,[[d,12.66],[d+.08,12.7],[d+.1,12.84],[d+.24,12.92],[d+.26,13.04],[d,13.08]],{m0:0,m1:0});
  for(const s of[-1,1]){const x=m+s*1.5;ion(F,x,d-.1,.245,MB1+.16,12.0,{pl:.2});st();bake(true,()=>B.box(F,x-.34,x+.34,12.0,12.66,-.5,d+.14,'flrb'));B.mould(F,x-.34,x+.34,[[d+.14,12.6],[d+.2,12.7],[d+.34,12.9],[d+.34,13.04],[d-.4,13.08]],{m0:0,m1:0});bake(true,()=>B.box(F,x-.4,x+.4,S1+.1,MB1-.1,0,d+.2,'flrt'))}
  {const n=low?4:10;for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,mm=(t+u)/2,X=(v,h,g)=>[m+cos(v)*(1.56-g),h,d-.55-sin(v)*(.95-g)];for(const[g0,h0,g1,h1]of[[.02,12.5,.14,12.62],[.14,12.62,.2,12.9],[.2,12.9,.2,13.04],[.2,13.04,0,13.08]])B.q(F,X(t,h0,g0),X(u,h0,g0),X(u,h1,g1),X(t,h1,g1),[-cos(mm),h1-h0<.05?1:0,sin(mm)],'f',[.75,.75,.75,.75])}}
  st();B.box(F,m-1.1,m+1.1,S1+.1,7.15,d-.1,d+.18,'ft');balu(F,m-1.1,m-.16,7.12,1.08,d-.08,d+.16,{p});balu(F,m+.16,m+1.1,7.12,1.08,d-.08,d+.16,{p});st();pier(F,m-.16,m+.16,S1+.1,8.24,d-.1,d+.2,.02);
  // paired pilasters on tall pedestals
  for(const s of[-1,1]){corP(F,m+s*3.52,.68,8.6,Q0,d+.27);corP(F,m+s*2.5,.68,8.6,Q0,d+.27);st();bake(true,()=>{const a=m+s*3.01-.94,b=m+s*3.01+.94;B.box(F,a-.08,b+.08,S1,7.05,0,d+.42,'flrt');B.box(F,a,b,7.0,8.34,0,d+.34,'flr');B.mould(F,a,b,[[d+.34,8.3],[d+.4,8.34],[d+.46,8.44],[d+.46,8.5],[d+.2,8.56]],{m0:1,m1:1})})}
  // belt passes between them
  {const[t0,t1]=[m-2.35,m+2.35];for(const[a,b]of[[0,m-C],[m+C,L]]){doric(F,a,b,0,{p,m0:0,m1:0});st();base(F,a,b,0,{m0:0,m1:0})}}
  // entablature breaking forward over the centre
  const x=.56;st();bake(true,()=>{arch(F,0,m-C,Q0,Q1,0,{m0:1,m1:0});arch(F,m+C,L,Q0,Q1,0,{m0:0,m1:1});arch(F,m-C,m+C,Q0,Q1,d+.16,{m0:1,m1:1});B.panel(F,0,L,Q1,Q2+.02,.01);B.box(F,m-C,m+C,Q0,Q2+.02,0,d+.155,'blr');B.box(F,m-C,m+C,Q1,Q2+.02,0,d+.17,'flr')});cornice(F,0,m-C,Q2,Q3,x,0,{m0:1,m1:0,p});cornice(F,m+C,L,Q2,Q3,x,0,{m0:0,m1:1,p});cornice(F,m-C,m+C,Q2,Q3,x,d+.17,{m0:1,m1:1,p});
  st();{const H=F;const a=m-C-x-.0,z=m+C+x;gablet(B,H,{a,z,y:Q3-.04,rise:QA-Q3-.28,dF:d+.17,x,T:.32,D:.8,dent:1});if(!low){at(...p,'hi');bake(false,()=>{const n=11,rise=QA-Q3-.28;for(const s of[-1,1])for(let i=1;i<n;i++){const u=m+s*(z-a)/2*(1-i/n),h=Q3-.04+rise*i/n;B.box(F,u-.075,u+.075,h-.1,h+.02,d+.3,d+.17+x*.86,'flrb',.85)}});at(...p)}}
  // attic parapet with corner blocks; cartouche under a segmental hood on each
  const A0=Q3+.02;st();bake(true,()=>{B.box(F,1.9,L-1.9,A0,18.48,-1.0,-.3,'f');B.box(F,1.9,L-1.9,18.4,18.52,-1.05,-.24,'ftb')});parapet(F,2.4,L-2.4,18.5,19.5,-.9,-.5,3,.42,{p});
  for(const s of[0,1]){const a=s?L-2.55:.12,b=a+2.43,c=(a+b)/2;bake(true,()=>{st(.95);B.box(F,a,b,A0,18.3,-2.5,-.12,'flr');B.mould(F,a,b,[[-.12,18.2],[-.04,18.26],[-.04,18.36],[-.14,18.42]],{m0:1,m1:1});st(.88);B.box(F,a+.05,b-.05,18.36,19.86,-2.5,-.17,'flrt')});
    st();for(const t of[-1,1])B.box(F,c+t*.56-.1,c+t*.56+.1,A0+.35,18.2,-.12,.06,'flr');B.mould(F,c-.8,c+.8,[[-.12,18.2],[.06,18.22],[.14,18.3],[.16,18.4],[-.12,18.44]],{m0:0,m1:0});{const R=1.05,h=18.44-.62;for(let i=0;i<(low?4:8);i++){const nn=low?4:8,t=PI*(.212+.576*i/nn),u=PI*(.212+.576*(i+1)/nn),Q=(v,r,d)=>[c+cos(v)*r,h+sin(v)*r,d];B.q(F,Q(t,R-.14,.14),Q(u,R-.14,.14),Q(u,R,.18),Q(t,R,.18),[0,0,1]);B.q(F,Q(t,R,-.2),Q(u,R,-.2),Q(u,R,.18),Q(t,R,.18),[cos((t+u)/2),sin((t+u)/2),0],'t');B.q(F,Q(t,R-.14,-.14),Q(u,R-.14,-.14),Q(u,R-.14,.14),Q(t,R-.14,.14),[-cos((t+u)/2),-sin((t+u)/2),0],'t',[.4,.4,.6,.6]);B.q(F,[c+cos(t)*(R-.14),18.44,-.1],[c+cos(u)*(R-.14),18.44,-.1],Q(u,R-.14,-.1),Q(t,R-.14,-.1),[0,0,1],'f',[.6,.6,.6,.6])}}
    if(!low){st(.84);lump(B,F,c,17.62,.34,.42,.14,-.12);lump(B,F,c,17.66,.2,.27,.1,-.02);for(const t of[-1,1]){lump(B,F,c+t*.32,18.0,.13,.13,.13,-.12);lump(B,F,c+t*.36,17.55,.09,.22,.1,-.12);lump(B,F,c+t*.27,17.16,.14,.1,.11,-.12)}lump(B,F,c,18.08,.16,.11,.13,-.12)}}
}
function pavilion(e){const c=PC*e,OF=.9,p=[c,OF],F=fr(c-PW,OF,c+PW,OF,G-.5,20,1,1);pavFace(F,p);
  // corner piers with sphinxes; each corner is shared by two faces
  const cor=(f,s,q)=>{const a=s?f.L-.72:.08,b=a+.64;st();bake(true,()=>{B.box(f,a,b,S1-.1,MC,0,.28,'flr');});base(f,a,b,.28,{m0:1,m1:1});doric(f,a-.02,b+.02,.28,{m0:1,m1:1,tri:0,p:q});st();bake(true,()=>{B.box(f,a,b,MT,13.62,0,.34,'flr');B.mould(f,a,b,[[.34,13.56],[.4,13.6],[.42,13.72],[.1,13.78]],{m0:1,m1:1});B.box(f,a+.04,b-.04,13.7,13.98,0,.32,'flrt');});basement(f,a-.04,b+.04,G,.24,{plain:0,m0:1,m1:1,p:q});const m=f.at((a+b)/2,.02);ctx.statues.push({k:'tsphinx',fig:1,x:m[0],y:m[1],h:lev(13.98),hd:(Math.atan2(f.nx,f.ny)*180/PI+360)%360,s:1,look:STONE})};
  cor(F,0,p);cor(F,1,p);
  // outer flank and inner return
  const out=sd(e,PC+PW,OR,OF,G-.5,20,1,1);pavFace(out,[e*PE,-5]);cor(out,0,[e*PE,-5]);cor(out,1,[e*PE,-5]);
  const I=e>0?fr(PI0,OR,PI0,OF,11.5,20,1,1):fr(-PI0,OF,-PI0,OR,11.5,20,1,1),q=[e*29.3,-5];at(...q);st();bake(true,()=>{B.panel(I,0,I.L,11.5,Q0);arch(I,0,I.L,Q0,Q1);B.panel(I,0,I.L,Q1,Q2+.02)});cornice(I,0,I.L,Q2,Q3,.56,0,{p:q});
  {const[a,b]=e>0?[I.L-1.62,I.L]:[0,1.62],s=e>0;const f=e>0?fr(PI0,-.75,PI0,OF,0,0,0,1):fr(-PI0,OF,-PI0,-.75,0,0,1,0);f.R=null;st();bake(true,()=>B.panel(f,0,f.L,G-.5,MT));basement(f,0,f.L,G,0,{p:q});doric(f,0,f.L,0,{p:q});base(f,0,f.L)}
  parapetRing(I,q);const Rr=fr(c+PW,OR,c-PW,OR,11.5,20,1,1);at(c,OR);st();bake(true,()=>{B.panel(Rr,0,Rr.L,11.5,Q0);arch(Rr,0,Rr.L,Q0,Q1);B.panel(Rr,0,Rr.L,Q1,Q2+.02)});cornice(Rr,0,Rr.L,Q2,Q3,.56,0,{p:[c,OR]});parapetRing(Rr,[c,OR]);
  mt(MAT.LEAD,LEAD);rectTop(c-PW,OR,c+PW,OF,18.3);lanternRoof(c-3.6,OR+1.5,c+3.6,OF-1.6,18.3,19.9)}
function parapetRing(F,p){const L=F.L,A0=Q3+.02;st();bake(true,()=>{B.box(F,1.9,L-1.9,A0,18.48,-1.0,-.3,'f');B.box(F,1.9,L-1.9,18.4,18.52,-1.05,-.24,'ftb');const w=2.43;for(const s of[0,1]){const a=s?L-w-.12:.12;st(.94);B.box(F,a,a+w,A0,19.86,-2.4,-.15,'flrt')}});st();parapet(F,2.4,L-2.4,18.5,19.5,-.9,-.5,3,.42,{p})}
// hipped glass lantern over a top-lit room
function lanternRoof(a0,o0,a1,o1,h0,h1,wall=.7){const h=h0+wall,A=[[a0,o1],[a1,o1],[a1,o0],[a0,o0]],w=a1-a0,d=o1-o0,k=Math.min(w,d)/2,R=w>d?[[a0+k,(o0+o1)/2],[a1-k,(o0+o1)/2]]:[[(a0+a1)/2,o1-k],[(a0+a1)/2,o0+k]];at((a0+a1)/2,(o0+o1)/2);
  for(let i=0;i<4;i++){const p=A[i],q=A[(i+1)%4],F=fr(...p,...q,0,0);F.R=null;const L=F.L;bake(true,()=>{mt(MAT.PLAIN,[150,150,144]);B.panel(F,0,L,h0,h);mt(MAT.PLAIN,GLZ);
      const long=(i%2===0)===(w>d),B0=long?k:L/2,B1=long?L-k:L/2,sl=(h1-h),l=Math.hypot(k,sl),n=[0,k/l,sl/l];B.q(F,[0,h,0],[L,h,0],[B1,h1,-k],[B0,h1,-k],n,'t');
      if(!low){mt(MAT.PLAIN,[206,210,210]);bake(false,()=>{const m=Math.max(2,Math.round(L/1.1));for(let j=0;j<=m;j++){const s=L*j/m,t=Math.min(1,Math.min(s,L-s)/k);if(t<.02&&j>0&&j<m)continue;const e=long?Math.min(1,t):Math.min(1,Math.min(s,L-s)/(L/2));if(j===0||j===m)continue;B.q(F,[s-.03,h+.03,.03],[s+.03,h+.03,.03],[s+.03,h+sl*e+.04,-k*e],[s-.03,h+sl*e+.04,-k*e],n,'t')}})}})}}
// ------------------------------------------------------------------ terrace and the broad steps
const SW=5.05,CHK=5.5,TO=19.85;
const bow=(()=>{const q=[];for(let i=0;i<=8;i++){const t=.655-(.655+.66)*i/8;q.push([6.65+8.6*cos(t),11.6+8.6*sin(t)])}return q})();
function terrace(){for(const e of[-1,1]){at(e*12,15);const path=[[[CHK+.33,TO],[12.45,TO]],[[12.45,TO],[12.45,18.6]],[[12.45,18.6],[13.95,18.6]],[[13.95,18.6],[13.95,bow[0][1]]],bow,[bow[8],[AB-.1,bow[8][1]]]],kk=[[0,1],[1,-1],[-1,1],[1,0],[0,1],[1,0]];
    path.forEach((q,i)=>{const pts=(e>0?q:[...q].reverse()).map(p=>P(e*p[0],p[1])),[k0,k1]=e>0?kk[i]:[kk[i][1],kk[i][0]],F=new Frame(pts,k0,k1);F.R=null;{const R=B.rect(F.L,5,.6);R.y0=G-.4;R.pts=F.p;F.R=R}const p=[e*(q[0][0]+q[q.length-1][0])/2,(q[0][1]+q[q.length-1][1])/2];
      const ops=i===0?[op(F.L/2,.8,G+.15,5.05,{D:.45,nx:3,ny:2})]:[];basement(F,0,F.L,G,0,{ops,p});st();bake(true,()=>B.box(F,0,F.L,S1-.02,6.78,-.42,.06,'ft'));if(i===1||i===2)return;
      const n=i===0?3:i===4?4:1,w=.0;if(i===3||i===5){balu(F,.1,F.L-.1,6.76,1.02,-.34,-.06,{p,near:1});return}const L=F.L,pw=.5;for(let j=0;j<n;j++){const a=L*j/n+(j?pw/2:.25),b=L*(j+1)/n-(j<n-1?pw/2:.25);if(F.curved){const B0=F.breaks(a,b);for(let m=0;m<B0.length-1;m++)balu(F.sub(B0[m],B0[m+1]),0,B0[m+1]-B0[m],6.76,1.02,-.34,-.06,{p,near:1})}else balu(F,a,b,6.76,1.02,-.34,-.06,{p,near:1})}});
    // posts: small ones along the wall, two great ones at the corner
    const X=CHK+.33,W=12.45-X;for(const a of[X+W/3,X+W*2/3])post(e*a,TO-.2,.56,6.78,7.66);for(const t of[2,4,6]){const[a,o]=bow[t];post(e*(a-.2),o,.6,6.78,7.66)}post(e*12.05,TO-.38,.9,6.78,7.98,1);post(e*13.5,18.2,.98,6.78,7.98,1);post(e*(bow[0][0]-.1),bow[0][1],.56,6.78,7.66);post(e*(bow[8][0]-.3),bow[8][1]+.3,.6,6.78,7.66);
    // paving
    mt(MAT.YORK,[176,170,158]);at(e*9,13);poly([[0,16.9],[e*8.3,16.9],[e*8.3,OB],[e*(AB),OB],[e*(AB),bow[8][1]],...[...bow].reverse().map(p=>[e*p[0],p[1]]),[e*13.95,18.6],[e*12.45,18.6],[e*12.45,TO],[0,TO]],TF);rectTop(0,OW-1,e*8.3,17,TF+.004);
    // pedestals of the two bronze groups
    at(e*12,11);{const a=e*12.1,o=11.4;for(const q of[[-.8,.8,.8,.8],[.8,.8,.8,-.8],[.8,-.8,-.8,-.8],[-.8,-.8,-.8,.8]]){const f=fr(a+q[0],o+q[1],a+q[2],o+q[3],0,0,1,1);st();B.mould(f,0,f.L,[[.12,TF],[.12,TF+.2],[0,TF+.28],[0,7.6],[.08,7.66],[.08,7.76],[-.1,7.8]])}rectTop(a-.72,o-.72,a+.72,o+.72,7.8)}
  }
  steps()}
function slab(F,s0,b0,t0,s1,b1,t1,w,ao=1){const l=Math.hypot(s1-s0,t1-t0),n=[-(t1-t0)/l,(s1-s0)/l,0];B.q(F,[s0,b0,0],[s1,b1,0],[s1,t1,0],[s0,t0,0],[0,0,1],'f');B.q(F,[s0,b0,-w],[s1,b1,-w],[s1,t1,-w],[s0,t0,-w],[0,0,-1],'f');B.q(F,[s0,t0,0],[s1,t1,0],[s1,t1,-w],[s0,t0,-w],n,'t')}
const ST=[[19.95,.39,8],[26.05,.36,10]],LZ=5.45; // first nosing, tread, risers; the landing
const stairH=o=>{if(o<=ST[0][0])return TF;const i=Math.floor((o-ST[0][0])/.39)+1;if(i<=8)return TF-(TF-LZ)*i/8;if(o<=ST[1][0])return LZ;const j=Math.floor((o-ST[1][0])/.36)+1;return j>=10?G:LZ-(LZ-G)*j/10};
function steps(){at(0,24);const g=G-.3;mt(MAT.YORK,[178,172,160]);bake(true,()=>{const F=fr(-SW-.3,TO,SW+.3,TO,0,0),L=F.L;let y=TF;const X=[...Array(8)].map((_,i)=>[ST[0][0]+i*.39,TF-(TF-LZ)*(i+1)/8]).concat([...Array(10)].map((_,j)=>[ST[1][0]+j*.36,LZ-(LZ-G)*(j+1)/10]));let o=TO;for(const[q,h]of X){B.q(F,[0,y,o-TO],[L,y,o-TO],[L,y,q-TO],[0,y,q-TO],[0,1,0],'t',[.75,.75,1,1]);if(!low)B.q(F,[0,y-.045,q-TO+.03],[L,y-.045,q-TO+.03],[L,y,q-TO+.03],[0,y,q-TO+.03],[0,0,1]),B.q(F,[0,y,q-TO],[L,y,q-TO],[L,y,q-TO+.03],[0,y,q-TO+.03],[0,1,0],'t');B.q(F,[0,h,q-TO],[L,h,q-TO],[L,y-(low?0:.045),q-TO],[0,y-(low?0:.045),q-TO],[0,0,1],'f',[.6,.6,.8,.8]);y=h;o=q}});
  for(const e of[-1,1]){const a=CHK+.33,F=e>0?fr(a,29,a,TO,G-.4,8.2):fr(-a,TO,-a,29,G-.4,8.2),S=o=>e>0?29-o:o-TO,w=.66,p=[e*CHK,24],sl=(o0,b0,t0,o1,b1,t1,W=w,F1=F)=>e>0?slab(F1,S(o1),b1,t1,S(o0),b0,t0,W):slab(F1,S(o0),b0,t0,S(o1),b1,t1,W);at(...p);
    st(.95);bake(true,()=>{sl(TO,g,6.8,23.1,g,5.62);sl(23.1,g,5.62,26.1,g,5.62);sl(26.1,g,5.62,28.7,g,4.55)});
    // mouldings under the balustrades, and sloping rails with their balusters
    const run=(o0,h0,o1,h1)=>{for(const[b,t,x]of[[.0,.16,.05],[.78,.98,.08]]){const Z=new Frame((e>0?[P(a+x-.0,29),P(a+x,TO)]:[P(-a-x,TO),P(-a-x,29)]));Z.R=F.R;sl(o0,h0+b,h0+t,o1,h1+b,h1+t,w+2*x,Z);if(b>.5)B.q(Z,[S(o0),h0+b,0],[S(o1),h1+b,0],[S(o1),h1+b,-w-2*x],[S(o0),h0+b,-w-2*x],[0,-1,0],'t',[.5,.5,.5,.5])}const n=Math.round((o1-o0)/(low?.5:.29));for(let i=0;i<n;i++){const o=o0+(i+.5)*(o1-o0)/n,h=h0+(h1-h0)*(i+.5)/n+.12,q=P(e*CHK,o),H=.7;if(low)B.box(F,S(o)-.06,S(o)+.06,h,h+H,-.4,-.26,'flr');else{at(...p,'hi');bake(false,()=>B.lathe(q[0],q[1],[[.075,h],[.045,h+.1],[.088,h+.22],[.08,h+.3],[.04,h+.52],[.07,h+.6],[.07,h+H]],6));at(...p)}}};
    st();run(20.1,6.8,23.2,5.62);run(23.8,5.62,25.5,5.62);run(26.1,5.62,28.6,4.5);
    post(e*CHK,19.95,.64,6.5,7.7);post(e*CHK,23.5,.68,5.3,6.72);post(e*CHK,25.85,.68,5.3,6.52);
    // rusticated flank of the stairs
    basementLite(F,S(26.0),S(TO+.2));
    // great block at the foot
    {const c=e*5.2,o=28.95,x=.85,d=.78;for(const q of[[-x,d,x,d],[x,d,x,-d],[x,-d,-x,-d],[-x,-d,-x,d]]){const f=fr(c+q[0],o+q[1],c+q[2],o+q[3],G-.3,6,1,1);st(.96);bake(true,()=>B.mould(f,0,f.L,[[.12,G-.3],[.12,G+.32],[.05,G+.42],[0,G+.45],[-.03,5.45],[.03,5.5],[.12,5.6],[.14,5.72],[.06,5.8],[-.3,5.95]]))}rectTop(c-x+.3,o-d+.3,c+x-.3,o+d-.3,5.95)}}}
const basementLite=(F,a,b)=>{if(a>b)[a,b]=[b,a];st(.93);for(let r=0;r<2;r++)for(let s=a+(r&1?.5:0);s<b-.3;s+=1.05)B.box(F,s+.03,Math.min(b,s+1.02),G+.5+r*.43,G+.9+r*.43,0,.07,low?'f':'flrtb')};
// ------------------------------------------------------------------ flanks, back, roofs
const LN=-117;
function flankWall(F,p,mids){const L=F.L;at(...p);st();const ops=mids.map(m=>op(m,.84,MB1,11.3,{D:.55,fill:'stone'}));bake(true,()=>wall(F,0,L,S1-.1,MT,ops));const bo=[];for(let s=3.4;s<L-3;s+=5.6)bo.push(op(s,.7,G+.55,5.4,{D:.4,nx:2,ny:2}));basement(F,0,L,G+.2,0,{ops:bo,p});st();bake(true,()=>{base(F,0,L);B.box(F,0,L,S1-.06,S1+.2,0,.1,'ft')});doric(F,0,L,0,{p});
  st();bake(true,()=>{B.box(F,0,L,MT,PAR-.1,-.5,-.02,'ft');B.box(F,0,L,PAR-.12,PAR,-.55,.06,'ftb')});
  for(const m of mids){st();archi(F,m,10.46,.84,.28,0,.12);key(F,m,11.25,11.75,.2,.3,0,.2);for(const s of[-1,1]){ionP(F,m+s*2.0,.46,MB1-.1,TR-.02,.13);ionP(F,m+s*1.5,.46,MB1-.1,TR-.02,.2);st();B.box(F,m+s*1.76-.56,m+s*1.76+.56,S1+.1,MB,0,.3,'flrt')}B.box(F,m-2.1,m+2.1,MT,14.9,-.5,-.0,'flrt')}}
function sides(){K=.985;const lw=low;low=low||2;
  {const o0=-51.5,F=sd(-1,PE,o0,OR,G-.3,15);flankWall(F,[-PE,-31],[F.L*.25,F.L*.5,F.L*.75])}
  {const F=sd(-1,PC+PW,-64,-51.5,G-.3,20,1,1),p=[-PE,-58];pavFace(F,p);for(const[q,w]of[[fr(-PE,-51.5,-30,-51.5,12,20,1,0),0],[fr(-30,-64,-PE,-64,12,20,0,1),1]]){st();at(-36,w?-64:-51.5);bake(true,()=>{B.panel(q,0,q.L,MT-.5,Q2)});cornice(q,0,q.L,Q2,Q3,.56,0,{p:[-36,-58]});st();bake(true,()=>{const a=w?q.L-2.5:.1;B.box(q,a,a+2.4,Q3,19.86,-2.5,-.15,'flrt');B.box(q,0,q.L,Q3,18.5,-.9,-.3,'f')});parapet(q,w?.3:2.6,w?q.L-2.6:q.L-.3,18.5,19.5,-.9,-.5,3,.42,{p:[-36,-58]})}const E=fr(-30,-51.5,-30,-64,12,20);st();bake(true,()=>{B.panel(E,0,E.L,MT-.5,Q3)});cornice(E,0,E.L,Q2,Q3,.56,0,{dent:0});parapet(E,.3,E.L-.3,18.5,19.5,-.9,-.5,4,.42,{p:[-30,-58]});st();B.panel(E,0,E.L,Q3,18.55,-.3);mt(MAT.LEAD,LEAD);rectTop(-PE+.1,-63.8,-30.2,-51.7,18.3);lanternRoof(-39.4,-61.5,-32.4,-54,18.3,20)}
  {const F=sd(-1,PE,-105,-64,G-.3,15);flankWall(F,[-PE,-84],[F.L*.25,F.L*.5,F.L*.75])}
  {const F=sd(-1,PC+PW,LN,-105,G-.3,20,1,1),p=[-PE,-111];pavFace(F,p);const R=fr(-PI0,LN,-PE,LN,G-.3,20,1,1);pavFace(R,[-PC,LN]);for(const q of[fr(-PE,-105,-PI0,-105,12,20,1,1),fr(-PI0,-105,-PI0,LN,12,20,1,1)]){at(-36,-106);st();bake(true,()=>B.panel(q,0,q.L,MT-.5,Q2));cornice(q,0,q.L,Q2,Q3,.56,0,{p:[-36,-108]});parapetRing(q,[-36,-108])}mt(MAT.LEAD,LEAD);rectTop(-PE+.1,LN+.2,-29.5,-105.2,18.3);lanternRoof(-39,LN+2.5,-32,-107.5,18.3,20)}
  // back to John Islip Street
  {const F=fr(41,LN,-PI0,LN,G-.3,16),p=[6,LN];flankWall(F,p,[7,17.6,28.2,42.1,52.7,63.3])}
  // north-east flank behind the Clore Gallery
  {const F=sd(1,41,LN,-34.5,G-.3,15);flankWall(F,[41,-76],[F.L*.2,F.L*.4,F.L*.6,F.L*.8])}
  {const F=sd(1,41,-34.5,OR,11.5,15);at(41,-24);st();B.panel(F,0,F.L,11.5,PAR);B.box(F,0,F.L,PAR-.12,PAR,-.5,.05,'ftb')}
  low=lw;K=1}
function roofs(){ // flat leads with rows of glazed lanterns, and the long sculpture hall down the middle
  const H=13.45;mt(MAT.LEAD,[132,134,134]);at(-24,-40);for(const[a0,a1]of[[-PE+.1,-7],[7,40.9]])for(const[o0,o1]of[[LN+.1,-64],[-64,-10.5]]){at((a0+a1)/2,(o0+o1)/2);rectTop(a0,o0,a1,o1,H)}rectTop(-7,LN+.1,7,-104,H);
  for(const e of[-1,1])for(const[a,w]of[[12.3,7],[22.2,8.2],[33.6,9.5]])for(const[o0,o1]of[[-34,-21.5],[-50,-36.5],[-66,-52.5],[-83,-69],[-101,-86],[-114.5,-104]]){if(a===33.6&&e<0&&(o0===-66||o0===-114.5))continue;lanternRoof(e*a-w/2,o0,e*a+w/2,o1,H,16.4,1.0)}
  // hall: stone walls with plain parapet, pitched glass; a taller octagon halfway
  const R=[[-6.6,-104],[6.6,-104],[6.6,-19],[-6.6,-19]];for(let i=0;i<4;i++){if(i===2)continue;const F=fr(...(i===1?[6.6,-19]:i===3?[-6.6,-104]:[6.6,-104]),...(i===1?[6.6,-104]:i===3?[-6.6,-19]:[-6.6,-104]),12.5,20);at(i===1?6.6:-6.6,-60);st(.93);bake(true,()=>B.panel(F,0,F.L,13,18.2));B.mould(F,0,F.L,[[0,17.5],[.15,17.55],[.25,17.75],[.25,17.9],[0,18]])}
  at(0,-60);mt(MAT.LEAD,LEAD);rectTop(-6.6,-104,6.6,-19,18.15);lanternRoof(-5.2,-54,5.2,-21,18.15,21.2,.5);lanternRoof(-5.2,-102,5.2,-72,18.15,21.2,.5);
  const q=7.4,oc=-63;for(let i=0;i<8;i++){const A=(i+.5)*PI/4,C=(i-.5)*PI/4,p=t=>[q*cos(t)/cos(PI/8),oc+q*sin(t)/cos(PI/8)],F=fr(...p(C),...p(A),13,22);F.R=null;const f=fr(...p(A),...p(C),0,0);f.R=null;const X=f;at(0,oc);st(.95);bake(true,()=>B.panel(X,0,X.L,13,20.4));B.mould(X,0,X.L,[[0,19.8],[.2,19.9],[.3,20.1],[.3,20.25],[-.1,20.4]]);const u=p(A),v=p(C),U=P(...u),W=P(...v),Z=P(0,oc);mt(MAT.PLAIN,GLZ);const L=X.L;bake(true,()=>B.q(X,[0,20.4,-.3],[L,20.4,-.3],[L/2,23,-q],[L/2,23,-q],[0,.94,.33],'t'));if(!low){mt(MAT.PLAIN,[206,210,210]);for(const s of[.25,.5,.75])B.q(X,[L*s-.04,20.45,-.28],[L*s+.04,20.45,-.28],[L/2+.02,23.05,-q],[L/2-.02,23.05,-q],[0,.94,.33],'t')}}}
// ------------------------------------------------------------------ the Clore Gallery: a grid of Portland squares filled with render and brick
const CT=13.15,CM=3.05;
function grid(F,p,o={}){const L=F.L,n=o.n||Math.max(1,Math.round(L/CM)),w=L/n,g=G-.3,R=3,rh=(CT-.9-G)/R,t=.17,cut=o.cut||(()=>0);at(...p);
  for(let i=0;i<n;i++)for(let r=0;r<R;r++){const k=cut(i,r,n);if(k===1)continue;const a=i*w,y=r?G+r*rh:g,z=G+(r+1)*rh;if(k===2){st();bake(true,()=>B.panel(F,a,a+w,y,z));continue}const bk=o.brick?.(i,r,n);mt(bk?MAT.BRICK:MAT.STUCCO,bk?BRK:STUC);const win=o.win?.(i,r,n);const ops=win?[op(a+w/2,win[0]/2,z-rh/2-win[1]/2,z-rh/2+win[1]/2,{r:0,D:.25,fill:'open'})]:[];bake(true,()=>wall(F,a,a+w,y,z,ops,0));if(win){const q=ops[0];B.m=MAT.STUCCO;mt(MAT.PLAIN,GREEN);if(!low){const m=3;for(let j=0;j<=m;j++){const s=q.a+(q.z-q.a)*j/m;B.box(F,s-.04,s+.04,q.y0,q.y1,-.2,-.1,'flr')}for(const h of[q.y0+.04,(q.y0+q.y1)/2,q.y1-.04])B.box(F,q.a,q.z,h-.04,h+.04,-.2,-.1,'ftb')}glass(B,F,q.a,q.z,q.y0,q.y1,-.24,1,(seed+=37)&255,[40,120,80])}}
  st();const pr=.05;for(let i=0;i<=n;i++){const s=i*w,a=Math.max(0,s-t),b=Math.min(L,s+t);for(let r=0;r<R;r++){if(cut(Math.min(i,n-1),r,n)===1&&cut(Math.max(i-1,0),r,n)===1)continue;B.box(F,a,b,r?G+r*rh:g,G+(r+1)*rh,0,pr,low?'f':'flr')}}
  for(let r=0;r<R;r++)for(let i=0;i<n;i++){if(cut(i,r,n)===1)continue;const h=G+(r+1)*rh;B.box(F,i*w,(i+1)*w,h-t,h+(r===2?0:t),0,pr,low?'f':'ftb')}
  bake(true,()=>{B.panel(F,0,L,CT-.9,CT+.55,pr);});B.mould(F,0,L,[[pr,CT-.95],[pr+.05,CT-.92],[pr+.05,CT-.8],[pr,CT-.78]]);B.mould(F,0,L,[[pr,CT-.32],[pr+.1,CT-.26],[pr+.28,CT-.14],[pr+.3,CT],[pr,CT+.05]]);B.box(F,0,L,CT+.5,CT+.62,-.4,pr+.05,'ftb')}
function clore(){const w=42.9-.0+1.16-1.16,A=a=>a+1.16,a0=A(42.3),a1=A(70.4),a2=A(96.5),o1=11.6,o2=-13.2,o3=-33.6;
  // court front, entrance front, river front, outer flank, back
  const C=fr(a0,o2,a1,o2,G-.3,14.5,0,-1);grid(C,[a0+14,o2],{win:(i,r,n)=>r===0&&i>0&&i<n-1?[1.9,1.9]:null});
  const F=fr(a1,o2,a1,o1,G-.3,14.5,-1,1);
  const c=F.L*.42,hw=3.9;at(a1,0);
  grid(F,[a1,0],{cut:(i,r,n)=>{const s=(i+.5)*F.L/n;return Math.abs(s-c)<hw?1:(Math.abs(s-c)<hw+3?2:0)}});
  {const n=Math.round(F.L/CM),wd=F.L/n,i0=Array.from({length:n},(_,i)=>i).filter(i=>Math.abs((i+.5)*wd-c)<hw),a=i0[0]*wd,z=(i0[i0.length-1]+1)*wd,m=(a+z)/2,H=CT-.9,eb=7.6,ap=eb+(z-a)/2-.5;st();
    const ring=[[a+.5,G-.3],[a+.5,eb],[m,ap],[z-.5,eb],[z-.5,G-.3]];bake(true,()=>{B.panel(F,a,a+.5,G-.3,eb);B.panel(F,z-.5,z,G-.3,eb);B.q(F,[a,eb,0],[a+.5,eb,0],[m,ap,0],[m,H,0],[0,0,1]);B.q(F,[a,eb,0],[m,H,0],[m,H,0],[a,H,0],[0,0,1]);B.q(F,[z-.5,eb,0],[z,eb,0],[m,H,0],[m,ap,0],[0,0,1]);B.q(F,[z,eb,0],[z,H,0],[m,H,0],[m,H,0],[0,0,1]);
      const D=1.9;for(let i=0;i<4;i++){const[p,q]=[ring[i],ring[i+1]],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nn=[(q[1]-p[1])/l,-(q[0]-p[0])/l,0];B.q(F,[...p,0],[...q,0],[...q,-D],[...p,-D],nn,'s',[.85,.85,.5,.5])}});
    const D=-1.9;mt(MAT.PLAIN,[60,84,76]);B.q(F,[a+.5,G-.2,D],[z-.5,G-.2,D],[z-.5,eb,D],[a+.5,eb,D],[0,0,1],'f',[.8,.8,.6,.6]);B.q(F,[a+.5,eb,D],[z-.5,eb,D],[m,ap,D],[m,ap,D],[0,0,1],'f',[.7,.7,.5,.5]);mt(MAT.PLAIN,[66,172,106]);const bars=low?6:12,yy=x=>eb+(ap-eb)*(1-Math.abs(x-m)/((z-a)/2-.5));for(let i=0;i<=bars;i++){const s=a+.5+(z-a-1)*i/bars;B.box(F,s-.055,s+.055,G-.2,Math.max(eb,yy(s)),D,D+.14,'flr')}for(let h=G+2.3;h<ap-.3;h+=1.15){const x=h>eb?((z-a)/2-.5)*(1-(h-eb)/(ap-eb)):(z-a)/2-.5;B.box(F,m-x,m+x,h-.05,h+.05,D,D+.14,'ftb')}
    B.box(F,m-1.35,m+1.35,G-.1,G+2.5,D,D+1.1,'flrt');mt(MAT.PLAIN,[30,44,40]);B.panel(F,m-1.2,m+1.2,G,G+2.3,D+1.12)}
  const Rv=fr(a1,o1,a2,o1,G-.3,14.5,1,1);grid(Rv,[a1+13,o1],{win:(i,r,n)=>i===n-2&&r===1?null:(r===1&&i>1&&i<n-3?[1.9,1.5]:null),brick:(i,r,n)=>i>=n-3+r});
  // the glazed bay thrown out at the corner
  {const L=Rv.L,a=L-9.2,z=L-3.2,m=(a+z)/2;at(a1+20,o1);for(const[s0,d0,s1,d1]of[[a,.05,m,1.5],[m,1.5,z,.05]]){const p=Rv.at(s0,d0),q=Rv.at(s1,d1),f=new Frame([[p[0],p[1]],[q[0],q[1]]]);f.R=null;glass(B,f,0,f.L,5.2,9.9,0,1,23,[40,120,80]);mt(MAT.PLAIN,[66,172,106]);for(let i=0;i<=4;i++){const s=f.L*i/4;B.box(f,s-.05,s+.05,5.2,9.9,0,.08,'flr')}for(const h of[5.2,6.4,7.6,8.8,9.9])B.box(f,0,f.L,h-.06,h+.06,0,.1,'ftb')}mt(MAT.PLAIN,[66,172,106]);for(const[h,u]of[[9.95,1],[5.15,-1]]){const q=[Rv.at(a,0),Rv.at(m,1.55),Rv.at(z,0)].map(p=>[p[0],p[1]]);B.poly(q,[],h,u,ctx.triF)}}
  const Nn=fr(a2,o1,a2,o3,G-.3,14.5,1,1);grid(Nn,[a2,-11],{brick:()=>1,win:(i,r)=>r<2&&i%2?[1.6,1.3]:null});
  const Bk=fr(a2,o3,a0-1,o3,G-.3,14.5,1,0);grid(Bk,[a0+26,o3],{brick:()=>1,win:(i,r)=>r<2&&i%3!==1?[1.8,1.2]:null});
  at(a0+27,-10);mt(MAT.LEAD,[140,142,140]);poly([[40.8,o3],[a2,o3],[a2,o1],[a1,o1],[a1,o2],[40.8,o2]],CT+.1);{const f=fr(40.6,o2,a0,o2,G-.3,14.5,0,0);st();bake(true,()=>{B.panel(f,0,f.L,G-.3,CT+.1)});B.box(f,0,f.L,CT-.25,CT+.25,-.4,.06,'ftb')}
  for(const[x0,y0,x1,y1]of[[a0+3,o3+4,a1-3,o3+9],[a0+3,o3+11.5,a1-3,o3+16.5],[a1+4,o3+4,a1+10,o1-5],[a1+14,o3+4,a1+20,o1-5]])lanternRoof(x0,y0,x1,y1,CT+.1,CT+2.3,.9);
  // pergola along the court and the sunk paving before the door
  mt(MAT.YORK,[170,164,150]);rectTop(a0+1,o2,a1,o1-1,ctx.GH(...P(a0+14,-3))+.03);st();const gy=ctx.GH(...P(a0+14,o2+2));for(let i=0;i<7;i++){const a=a0+2.5+i*3.6;for(const o of[o2+2.6]){const f=fr(a-.16,o+.16,a+.16,o+.16,0,0),q=P(a,o);B.lathe(q[0],q[1],[[.17,gy],[.17,gy+2.6]],low?6:10);ctx.colliders.push([q[0],q[1],.2])}mt(MAT.PLAIN,[120,160,140]);const f=fr(a-.06,o2+3.1,a+.06,o2+3.1,0,0);B.box(f,0,.12,gy+2.75,gy+2.95,-3.1,0,'flrtb');st()}{mt(MAT.PLAIN,[120,160,140]);const f=fr(a0+2,o2+2.68,a1-1.5,o2+2.68,0,0);B.box(f,0,f.L,gy+2.6,gy+2.76,-.16,0,'flrtb')}}
// ------------------------------------------------------------------ the front gardens: lawn to the railings, clipped hedge behind them
const LAWN0=[[-14,27],[-13.6,31],[-23.4,32.3],[-25.7,32.9],[-27.9,34.2],[-28.7,35.9],[-28.8,39.3],[-46.4,39.7],[-46.5,1.2],[-41.9,1.2],[-41.9,1.15],[-29,1.15],[-29,-.5],[-12.4,-.5],[-12.4,6.5],[-14,6.6],[-15.3,11.6],[-14,17],[-12.6,19.2],[-6.2,20.2],[-6.2,24],[-13.4,24]];
const LAWN=[LAWN0,[[14,27],[13.6,31],[23.4,32.3],[25.7,32.9],[27.9,34.2],[28.9,35.9],[29.3,39.3],[61,40.2],[61,14],[44.5,14],[44.5,1.2],[41,1.15],[29,1.15],[29,-.5],[12.4,-.5],[12.4,6.5],[14,6.6],[15.3,11.6],[14,17],[12.6,19.2],[6.2,20.2],[6.2,24],[13.4,24]]];
function gardens(){const{GH}=ctx;
  // paving over the surveyed footprint, which the map leaves open where the walls stand back from it
  mt(MAT.YORK,[176,172,164]);at(0,-50);for(const p of foot)B.poly(p,[],(a,b)=>{const g=GH(a,b);return(g>4.6?4.05:g)+.015},1,ctx.triF);
  const grid=(poly0)=>{const X=poly0.map(p=>p[0]),Y=poly0.map(p=>p[1]),S=4;const clip=(p,k,v,g)=>{const o=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],A=(a[k]-v)*g>=0,C=(b[k]-v)*g>=0;if(A)o.push(a);if(A!==C){const t=(v-a[k])/(b[k]-a[k]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return o};
    for(let x=Math.floor(Math.min(...X)/S)*S;x<Math.max(...X);x+=S){let q=clip(clip(poly0,0,x,1),0,x+S,-1);if(q.length<3)continue;for(let y=Math.floor(Math.min(...Y)/S)*S;y<Math.max(...Y);y+=S){const r=clip(clip(q,1,y,1),1,y+S,-1);if(r.length<3)continue;at(x,y);const pts=r.map(p=>P(...p)),u=pts.filter((p,i)=>{const n=pts[(i+1)%pts.length];return Math.hypot(p[0]-n[0],p[1]-n[1])>.02});if(u.length<3)continue;B.poly(u,[],(a,b)=>{const g=GH(a,b);return(g>4.75?4.1:Math.max(LW,g))+.07},1,ctx.triF)}}};
  mt(MAT.GRASS,[104,128,66]);for(const p of LAWN)grid(p);
  // hedge inside the railings
  for(const H of[[[-14.2,30.7],[-23.2,31.4],[-25.4,32.0],[-27.2,33.2],[-27.9,35.2],[-28,38.6],[-45.8,38.9]],[[7,24.2],[13.2,24.6],[13.6,30.7],[23.2,31.4],[25.4,32.0],[27.2,33.2],[28.1,35.2],[28.6,38.6],[60.4,39.5]]]){mt(MAT.GRASS,[52,70,34]);for(let i=0;i<H.length-1;i++){const[a0,o0]=H[i],[a1,o1]=H[i+1],F=new Frame([P(a0,o0),P(a1,o1)],0,0);F.R=null;at(a0,o0);const L=F.L,n=Math.max(1,Math.ceil(L/1.2)),hh=s=>GH(F.at(s,0)[0],F.at(s,0)[1]);const top=i=>.03*(((i*7919)%5)-2);for(let j=0;j<n;j++){const s=L*j/n,t=L*(j+1)/n,g0=hh(s),g1=hh(t),T=1.72;for(const[d,e]of[[.42,1],[-.42,-1]])B.q(F,[s,g0-.1,d],[t,g1-.1,d],[t,g1+T+top(j+1),d*.9],[s,g0+T+top(j),d*.9],[0,0,e],'f',[.55,.55,.95,.95]);B.q(F,[s,g0+T+top(j),.38],[t,g1+T+top(j+1),.38],[t,g1+T+top(j+1),-.38],[s,g0+T+top(j),-.38],[0,1,0],'t')}for(const s of[0,L])B.q(F,[s,hh(s)-.1,.42],[s,hh(s)-.1,-.42],[s,hh(s)+1.72,-.38],[s,hh(s)+1.72,.38],[s?1:-1,0,0],'s')}}}
// ------------------------------------------------------------------ figures
const BRZ=[[.030,.032,.030,.45],[.060,.072,.062,.5],0,120];
function figures(){fig('tbritannia',0,17.35,24.55,0,1,1.8);fig('tlion',-7.0,17.75,21.75,-1,.25,.92);fig('tunicorn',7.0,17.75,21.75,1,.25,.92)}
// ------------------------------------------------------------------ what the map must give way to
const inside=(x,y,m=0)=>{const[a,o]=loc(x,y),q=Math.abs(a);return q<41.8+m&&o<1.2+m&&o>LN-m||q<12.6+m&&o<=OB+m&&o>0||q<15.8+m&&o>OB-1-m&&o<TO+m||q<6.3+m&&o<29.9+m&&o>19||a>41+m*0&&a<98.8+m&&o<-13.2+m&&o>-33.8-m||a>71.5-m&&a<97.8+m&&o<11.8+m&&o>-20};
let foot=[];
export function plan(c){ctx=c;const D=c.D;foot=[];for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o)){b.hero='tate';const p=[];for(let i=0;i<b.p.length;i+=2)p.push([b.p[i]/100,b.p[i+1]/100]);foot.push(p)}
  // the railings of the north-east garden are missing from the map: the mirror image of the south-west ones
  D.fence.push([0,[[13.5,25.2],[13.9,27.3],[13.3,31.3],[23.4,32.6],[25.7,33.2],[27.9,34.5],[28.9,36],[29.3,39.6],[61.3,40.5],[63.9,43.1]].map(q=>P(...q))]);
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],.8));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const k of['person','lamp','bench','car','bin','cab','bike'])if(c.inst?.[k])c.inst[k]=c.inst[k].filter(q=>!inside(q[0],q[1],.4));
  if(D.fence)D.fence=D.fence.filter(f=>!f[1].some(p=>inside(p[0],p[1],-.2)));if(D.gates)D.gates=D.gates.filter(g=>!inside(g[0],g[1],.2));
  if(D.stairs)D.stairs=D.stairs.filter(s=>{const[x0,y0,x1,y1]=s[0].map(v=>v/100);return!(inside(x0,y0,1)||inside(x1,y1,1))})}
function colliders(){const C=(p)=>{for(let i=0;i<p.length-1;i++)ctx.colliders.push(['w',...P(...p[i]),...P(...p[i+1])])};
  for(const e of[-1,1]){const E=p=>p.map(([a,o])=>[a*e,o]);C(E([[PE,OR],[PE,.9],[PI0,.9],[PI0,-.72],[AB,-.72],[AB,OB],[LA,OB],[LA,16.9],[7.7,OW],[0,OW]]));C(E([[CHK+.33,TO-.2],[12.45,TO-.2],[13.8,18.4],...bow,[AB,bow[8][1]]]));C(E([[CHK,TO-.2],[CHK,29.7]]));for(const a of[6.68,2.52])C(E([[a-.7,OW],[a-.7,19.3],[a+.7,19.3],[a+.7,OW]]))}
  C([[-PE,OR],[-PE,LN],[41,LN],[41,-33.6],[97.6,-33.6],[97.6,11.6],[71.6,11.6],[71.6,-13.2],[PE,-13.2]])}
// the survey grid sags beside the terrace on the north-east; the lawn there is carried level
const LW=3.9,onLawn=(a,o)=>LAWN.some(p=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>o)!==(p[j][1]>o)&&a<(p[j][0]-p[i][0])*(o-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c});
export function deck(x,y,raw){const[a,o]=loc(x,y),q=Math.abs(a);if(q<64&&o<45&&o>-1&&onLawn(a,o)){const g=raw(x,y);if(g<LW)return LW+.07}if(q<SW+.3&&o>=19&&o<29.9)return Math.max(raw(x,y),lev(stairH(o)));if(o>OB&&o<TO&&q<(o>18.6?12.45:o>bow[0][1]?13.95:o<bow[8][1]?AB:6.65+Math.sqrt(Math.max(0,73.96-(o-11.6)**2))))return lev(TF);return null}
// the joint solution of the photographs puts every level 1.5% nearer the ground than the working figures above
const HS=.985,lev=h=>h>G?G+(h-G)*HS:h;
export function build(c){ctx=c;B=c.B;const bv=B.v;B.v=(x,y,h,...r)=>bv.call(B,x,y,lev(h),...r);low=B.low?1:0;B.R=null;B.flag=0;B.ao=1;B.emis=0;seed=1;K=1;ctx.statues??=[];const T=(n,f)=>{if(!globalThis.PROF)return f();const c=()=>{let t=0;for(const q of B.chunks.values())t+=q.tris;return t},a=c();f();console.log(n,c()-a)};
  T('portico',portico);T('bay',()=>{bayside(-1);bayside(1)});T('block',block);T('dome0',()=>0);T('wings',()=>{wing(-1);wing(1)});T('pav',()=>{pavilion(-1);pavilion(1)});T('terr',terrace);T('sides',sides);T('roofs',roofs);T('clore',clore);delete B.v;gardens();B.v=(x,y,h,...r)=>bv.call(B,x,y,lev(h),...r);figures();colliders();B.bake=false;delete B.v;for(let i=ctx.statues.length;i--;)if(/^t(sphinx|britannia|lion|unicorn|dirce|runner)$/.test(ctx.statues[i].k)&&!DONE.includes(ctx.statues[i].k))ctx.statues.splice(i,1)}
