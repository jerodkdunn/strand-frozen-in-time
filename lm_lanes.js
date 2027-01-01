// The Lanesborough, Hyde Park Corner: William Wilkins's St George's Hospital of 1827-33.
// Measured from five photographs whose cameras were solved together against the surveyed ground plan: a runs west along the Knightsbridge front
// and b south along the front to Hyde Park Corner, both in metres from the north-east corner; heights are above sea level.
import{MAT,Frame}from'./builder.js?v=d40747f8';
import{glass,sign}from'./facade.js?v=d40747f8';
import{flag}from'./palace.js?v=d40747f8';
const O=[-2072.78,-785.04],A=[-.94046,-.33991],S=[.31575,-.94884];
const P=(a,b)=>[O[0]+A[0]*a+S[0]*b,O[1]+A[1]*a+S[1]*b];
const WH=[238,232,220],STONE=[196,192,182],GREY=[112,114,112],LEAD=[66,69,73],SLATE=[74,78,88],SASH=[240,238,232],IRON=[24,25,27],DARK=[120,118,112];
// plan: projecting centre of the north front; the two wings of the east front, the wall between them set back, and the portico before it
const NB=[17.42,32.58],NL=50.02,PR=-2.62,WN=9.44,WS=47.89,EL=57.16,RC=8.74,PF=2.88,PB=[22.27,35.24],BK=7.9;
// levels: plinth, ground-floor windows, string course, first floor, sill band, second floor, entablature, attic, parapet
const PL=16.42,G0=16.66,G1=19.18,ST=21.0,BL=21.6,F0=21.76,F1=24.55,SB=26.85,T0=27.08,T1=29.42,AR=29.55,CT=31.38,AT=31.72,A0=32.8,A1=34.34,AC=35.3,AE=35.73,PA=35.86,PT=36.55;
const COURSE=[16.95,17.53,18.1,18.68,19.25,19.83,20.41];
const UP=-.34; // the upper wall stands this far behind the ground storey; pilasters stand .14 in front of it
const set=(B,m,c)=>{B.m=m;B.c=c};
const lit=(B,c,e,f)=>{set(B,MAT.PLAIN,c);B.flag=6;B.emis=e;f();B.flag=0;B.emis=0};
const white=B=>set(B,MAT.STUCCO,WH);
const near=(B,F,s,k)=>{const q=F.at(s,0);B.sel(q[0],q[1],k)};
const o_=(s,F)=>s<.01||s>F.L-.01||F.door?0:.3;
// moulding on a face that stands p in front of the frame's line. Ends: 1 / -1 = mitre at an outward / inward corner of the wall itself, 2 = the face breaks forward
// by k here and the moulding returns to the wall behind it, 0 = plain end
function run(B,F,s0,s1,p,pr,e0,e1,k=.08){const q=pr.map(([d,h])=>[d+p,h]),b0=Math.abs(e0)>1,b1=Math.abs(e1)>1;B.mould(F,b0?s0+p:e0?s0:s0-Math.min(.3,o_(s0,F)),b1?s1-p:e1?s1:s1+Math.min(.3,o_(s1,F)),q,{m0:Math.sign(e0)||1e-9,m1:Math.sign(e1)||1e-9});
  for(const[f,s,x]of[[b0,s0,-1],[b1,s1,1]])if(f)for(let i=0;i<pr.length-1;i++){const[d0,h0]=pr[i],[d1,h1]=pr[i+1],l=Math.hypot(d1-d0,h1-h0)||1,n=[x*(h1-h0)/l,-(d1-d0)/l,0];B.q(F,[s+x*d0,h0,p+d0],[s+x*d0,h0,p+d0-k],[s+x*d1,h1,p+d1-k],[s+x*d1,h1,p+d1],n,'s',n[1]<-.3?[.45,.45,.6,.6]:[.9,.9,.9,.9])}}
// the same on a rectangle standing free: a0..a1 by b0..b1
function ring(B,a0,a1,b0,b1,pr){const C=[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];for(let i=0;i<4;i++){const F=new Frame([P(...C[i]),P(...C[(i+1)%4])],1,1);F.R=null;B.mould(F,0,F.L,pr,{m0:1,m1:1})}}
// level or sloping quad between plan points [a,b,h]
function quad(B,p,ao=1){const q=p.map(([a,b,h])=>[...P(a,b),h]),u=[0,1,2].map(i=>q[1][i]-q[0][i]),v=[0,1,2].map(i=>(q[3]||q[2])[i]-q[0][i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)*(n[2]<0?-1:1)||1;n=n.map(x=>x/l);const i=q.map((p,k)=>B.v(...p,...n,p[0],p[1],1/2048,1/2048,ao));B.tri(i[0],i[1],i[2]);if(q[3])B.tri(i[0],i[2],i[3])}
const lid=(B,a0,a1,b0,b1,h)=>quad(B,[[a0,b0,h],[a1,b0,h],[a1,b1,h],[a0,b1,h]]);
function block(B,a0,a1,b0,b1,h0,h1){ring(B,a0,a1,b0,b1,[[0,h0],[0,h1]]);lid(B,a0,a1,b0,b1,h1)}
function reveal(B,F,a,z,y0,y1,d,r){const w=[.8,.5,.5,.8];B.q(F,[a,y0,d],[a,y0,r],[a,y1,r],[a,y1,d],[1,0,0],'s',w);B.q(F,[z,y0,d],[z,y0,r],[z,y1,r],[z,y1,d],[-1,0,0],'s',w);B.q(F,[a,y0,d],[z,y0,d],[z,y0,r],[a,y0,r],[0,1,0],'t',[1,1,.6,.6]);B.q(F,[a,y1,d],[z,y1,d],[z,y1,r],[a,y1,r],[0,-1,0],'t',[.6,.6,.35,.35])}
// sash window three panes wide. The shader counts panes from the width it is told, so it is told a wider one
function sash(B,F,a,z,y0,y1,r,seed,low3){const M0=B.M,m=B.m,c=B.c;B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=17;B.emis=Math.min(255,Math.round((y1-y0)*12));B.p2=seed&255;B.flag=low3?4:0;B.c=SASH;
  const v=[[a,y0,.8],[z,y0,.8],[z,y1,.62],[a,y1,.62]].map(([s,y,o])=>B.fv(F,s,y,r,0,0,1,(s-a)/(z-a)*17/12,0,o));const T=B.M.uv,n=T.n;for(let i=0;i<4;i++){T.a[n-8+i*2]=i===1||i===2?1:0;T.a[n-7+i*2]=i>1?1:0}
  B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3]);B.M=M0;B.m=m;B.c=c;B.emis=0;B.p2=0;B.flag=0;
  if(low3){set(B,MAT.PLAIN,SASH);const w=z-a;for(const k of[1,2])B.panel(F,a+w*k/3-.012,a+w*k/3+.012,y0+.06,y1-.06,r+.006);B.panel(F,a+.05,z-.05,(y0+y1)/2-.03,(y0+y1)/2+.03,r+.01);B.m=m;B.c=c}}
// wall of one storey between y0 and y1 with its openings [centre, half width, sill, head]
function pierce(B,F,s0,s1,y0,y1,d,W){let s=s0;for(const[c,w,a,b]of W){B.panel(F,s,c-w,y0,y1,d);B.panel(F,c-w,c+w,y0,a,d);B.panel(F,c-w,c+w,b,y1,d);s=c+w}B.panel(F,s,s1,y0,y1,d)}
const ends=(F,d,s0,s1)=>[s0<=.001?-F.k0*d:s0,s1>=F.L-.001?F.L+F.k1*d:s1];
// architrave round an opening: two flat bands, the outer one proud
function frame(B,F,a,z,y0,y1,d,t,x=.05){B.box(F,a-t,a,y0,y1+t,d,d+x,'fl');B.box(F,z,z+t,y0,y1+t,d,d+x,'fr');B.box(F,a,z,y1,y1+t,d,d+x,'f');if(B.low){B.q(F,[a-t,y1+t,d+x],[z+t,y1+t,d+x],[z+t,y1+t,d],[a-t,y1+t,d],[0,1,0],'t');return}
  const k=.055,e=d+x+.035;B.box(F,a-t,a-t+k,y0,y1+t,d,e,'flr');B.box(F,z+t-k,z+t,y0,y1+t,d,e,'flr');B.box(F,a-t,z+t,y1+t-k,y1+t,d,e,'ftb')}
// scrolled bracket under a hood
function bracket(B,F,c,y,d){const pr=[[.0,-.52],[.07,-.5],[.1,-.44],[.07,-.36],[.1,-.24],[.2,-.14],[.24,-.05],[.2,.02]];for(let i=0;i<pr.length-1;i++){const[a,b]=pr[i],[e,f]=pr[i+1],l=Math.hypot(e-a,f-b);B.q(F,[c-.065,y+b,d+a],[c+.065,y+b,d+a],[c+.065,y+f,d+e],[c-.065,y+f,d+e],[0,-(e-a)/l,(f-b)/l],'f',[.8,.8,.95,.95]);for(const s of[-1,1])B.q(F,[c+s*.065,y+b,d],[c+s*.065,y+b,d+a],[c+s*.065,y+f,d+e],[c+s*.065,y+f,d],[s,0,0],'s',[.7,.8,.8,.7])}}
// wreath of leaves, tied at the foot
function wreath(B,F,c,y,d,R=.235){const n=B.low?8:16,Z=[];for(let i=0;i<=n;i++){const t=-Math.PI/2+.16+(Math.PI*2-.32)*i/n,o=i%2?1.13:.93,C=Math.cos(t),N=Math.sin(t);Z.push([[R*.66,0,-.6,.5],[R*.84,.055,-.1,1],[R*o*1.08,0,.6,.6]].map(([r,x,k,ao])=>B.fv(F,c+C*r,y+N*r,d+x,C*k,N*k,.8,C*r,N*r,ao)))}
  for(let i=0;i<n;i++)for(let j=0;j<2;j++){const[a,b]=[Z[i][j],Z[i+1][j]],[e,f]=[Z[i][j+1],Z[i+1][j+1]];B.tri(a,b,f);B.tri(a,f,e)}}
function dentils(B,F,s0,s1,y0,y1,d,x,w=.18){if(B.low)return;const k=B.bake;B.bake=false;const n=Math.max(1,Math.round((s1-s0)/w)),t=(s1-s0)/n;for(let i=0;i<n;i++){const c=s0+(i+.5)*t;B.box(F,c-t*.29,c+t*.29,y0,y1,d,d+x,'flr',.95)}B.bake=k}
// ---------------------------------------------------------------- storeys
// ground storey: channelled stucco. o: win [centres], br [ranges that stand .09 further out], foot (height the wall goes down to), led (top of the lower plinth)
function ground(B,F,o){const back=-.09,W=o.win.map(w=>Array.isArray(w)?w:[w,.56,G0,G1]),low=B.low;near(B,F,F.L/2,'hero');white(B);B.bake=true;
  const cut=[0,...(o.br||[]).flat(),F.L].filter((v,i,a)=>!i||v>a[i-1]+.01).sort((a,b)=>a-b),front=m=>(o.br||[[0,F.L]]).some(([a,b])=>m>a&&m<b);
  for(let i=0;i<cut.length-1;i++){const x0=cut[i],x1=cut[i+1],m=(x0+x1)/2,d=front(m)?0:back,[s0,s1]=ends(F,d,x0,x1),w=W.filter(q=>q[0]>x0&&q[0]<x1),e0=i?d?0:2:F.k0,e1=i<cut.length-2?d?0:2:F.k1;if(!d)for(const[f,s,n]of[[e0===2,x0,-1],[e1===2,x1,1]])if(f)B.q(F,[s,PL,0],[s,PL,back],[s,ST,back],[s,ST,0],[n,0,0],'s',[.8,.7,.7,.8]);
    // courses with a sunk channel between them
    const Y=[PL,...COURSE,ST],g=.028;
    for(let j=0;j<Y.length-1;j++){const y0=Y[j]+(j?g:0),y1=Y[j+1]-(j<Y.length-2?g:0);let s=s0;const bits=[];for(const[c,hw,a,b]of w){const t=.24;if(b+t>Y[j]&&a<Y[j+1]){bits.push([s,c-hw-(b+t>Y[j]+.3?t:0)]);s=c+hw+(b+t>Y[j]+.3?t:0)}}bits.push([s,s1]);
      for(const[p,q]of bits){B.panel(F,p,q,y0,y1,d);if(j){const y=Y[j],r=d-.045;if(low)B.panel(F,p,q,y-g,y+g,d,[.5,.5,.5,.5]);else{B.q(F,[p,y-g,d],[q,y-g,d],[q,y-g*.3,r],[p,y-g*.3,r],[0,.8,.6],'f',[.8,.8,.45,.45]);B.q(F,[p,y-g*.3,r],[q,y-g*.3,r],[q,y+g,d],[p,y+g,d],[0,-.7,.7],'f',[.35,.35,.5,.5])}}}}
    for(const[c,hw,a,b]of w){B.panel(F,c-hw-.24,c+hw+.24,PL,a,d);B.panel(F,c-hw-.24,c-hw,a,b+.24,d);B.panel(F,c+hw,c+hw+.24,a,b+.24,d);const top=COURSE.find(y=>y>b+.24)??ST;B.panel(F,c-hw,c+hw,b,Math.min(top-g,b+.55),d);B.panel(F,c-hw-.24,c-hw,b+.24,top-g,d);B.panel(F,c+hw,c+hw+.24,b+.24,top-g,d)}
    {const f=o.foot,l=o.led,D=w.find(q=>q[4]==='door'),pp=[[.17,f-.5],[.17,l-.1],[.09,l],[.09,PL-.2],[.13,PL-.15],[.13,PL-.05],[0,PL]];if(D){F.door=1;run(B,F,x0,D[0]-D[1]-.3,d,pp,e0,0);run(B,F,D[0]+D[1]+.3,x1,d,pp,0,e1);for(const k of[-1,1])B.panel(F,D[0]+(k<0?-D[1]-.36:D[1]),D[0]+(k<0?-D[1]:D[1]+.36),f-.5,PL,d);F.door=0}else run(B,F,x0,x1,d,pp,e0,e1,.09);run(B,F,x0,x1,d,[[0,ST-.02],[.05,ST],[.09,ST+.05],[.17,ST+.08],[.27,ST+.11],[.27,ST+.21],[.1,ST+.25],[-.1,ST+.27],[-.1,BL],[UP,BL]],e0,e1,.09)}
    for(const[c,hw,a,b,k]of w)if(k!=='door'){white(B);reveal(B,F,c-hw,c+hw,a,b,d,d-.22);sash(B,F,c-hw,c+hw,a,b,d-.22,(c*37+F.ax*3)|0);white(B);frame(B,F,c-hw,c+hw,a,b,d,.24);B.box(F,c-hw-.28,c+hw+.28,a-.1,a,d,d+.1,'flrt');
      // the cornice over the window merges with a course
      B.mould(F,c-hw-.42,c+hw+.42,[[d,b+.44],[d+.06,b+.47],[d+.15,b+.55],[d+.15,b+.62],[d,b+.66]],{m0:0,m1:0})}}}
// first and second floors with pilasters and the main entablature. o.w1: first floor windows [centre, kind], o.w2 second floor, pil, br: end bays that come forward
function piano(B,F,o){const d=UP,hw=.55,low=B.low;near(B,F,F.L/2,'hero');white(B);B.bake=true;const[s0,s1]=ends(F,d,0,F.L),W=o.win.flatMap(w=>Array.isArray(w)?[[w[0]-.83,hw],[w[0]+.83,hw]]:[[w,hw]]),br=o.br||[],pil=o.pil||[];
  pierce(B,F,s0,s1,BL,(F1+T0)/2,d,W.map(([c,w])=>[c,w,F0,F1]));pierce(B,F,s0,s1,(F1+T0)/2,AR,d,W.map(([c,w])=>[c,w,T0,T1]));
  for(const[c]of W)for(const[a,b]of[[F0,F1],[T0,T1]]){white(B);reveal(B,F,c-hw,c+hw,a,b,d,d-.2);sash(B,F,c-hw,c+hw,a,b,d-.2,(c*53+a*7+F.ay*3)|0);B.c=WH}
  white(B);B.bake=true;
  for(const c of pil){const p=UP+.14,q=.4;B.box(F,c-q,c+q,BL,AR,UP,p,'flr');for(const[a,b,x]of[[BL,BL+.13,.1],[BL+.13,BL+.22,.07],[BL+.26,BL+.34,.045]])B.box(F,c-q-x,c+q+x,a,b,UP,p+x,'flrt');B.box(F,c-q-.03,c+q+.03,29.02,29.07,UP,p+.03,'flrtb');
    B.mould(F,c-q+p,c+q-p,[[p,29.2],[p+.04,29.24],[p+.04,29.29],[p+.1,29.36],[p+.13,29.42],[p+.13,AR],[UP,AR]],{m0:1,m1:1});for(const e of[-1,1])B.box(F,e<0?c-q-.13:c+q,e<0?c-q:c+q+.13,29.38,AR,UP,p+.13,'lrb')}
  // entablature, coming forward with the end bays
  const cut=[0,...br.flat(),F.L].filter((v,i,a)=>!i||v>a[i-1]+.01).sort((a,b)=>a-b);
  for(let i=0;i<cut.length-1;i++){const x0=cut[i],x1=cut[i+1],m=(x0+x1)/2,f=br.some(([a,b])=>m>a&&m<b),p=f?-.2:-.28,e0=i?f?2:0:F.k0,e1=i<cut.length-2?f?2:0:F.k1;near(B,F,m,'hero');white(B);B.bake=true;
    run(B,F,x0,x1,p,low?[[UP-p,AR],[.02,AR],[.02,30.1],[.1,30.22],[0,30.32],[0,30.86],[.08,30.9],[.08,31.06]]:[[UP-p,AR],[0,AR],[0,29.8],[.025,29.8],[.025,30.04],[.05,30.06],[.05,30.1],[.07,30.12],[.1,30.2],[.1,30.25],[0,30.3],[0,30.84],[.05,30.87],[.07,30.9],[.07,31.08]],e0,e1);
    run(B,F,x0,x1,p,[[.07,31.08],[.24,31.09],[.27,31.12],[.58,31.13],[.58,31.24],[.63,31.27],[.72,31.36],[.73,CT]],e0,e1);set(B,MAT.LEAD,LEAD);run(B,F,x0,x1,p,[[.73,CT],[.74,CT+.07],[.68,CT+.1],[UP-p,AT]],e0,e1);white(B);near(B,F,m,'hi');
    const D=p+.07,g0=Math.abs(e0)>1?x0-.07:x0-e0*D,g1=Math.abs(e1)>1?x1+.07:x1+e1*D;dentils(B,F,g0,g1,30.91,31.08,p+.07,.13);B.bake=false;
    if(f||o.wr){const n=o.nw||5,l=x1-x0-.9;for(let k=0;k<n;k++)wreath(B,F,x0+.45+l*k/(n-1),30.57,p)}}
  // the sill band of the second floor and the small pilasters beside its windows
  near(B,F,F.L/2,'hi');white(B);B.bake=false;const gaps=[0,...pil.flatMap(c=>[c-.4,c+.4]),F.L];for(let i=0;i<gaps.length-1;i+=2)if(gaps[i+1]-gaps[i]>.3)B.mould(F,gaps[i],gaps[i+1],[[d,SB],[d+.05,SB+.02],[d+.09,SB+.07],[d+.09,SB+.14],[d,SB+.17]],{m0:i?0:F.k0||1e-9,m1:i<gaps.length-2?0:F.k1||1e-9});
  for(const w of o.win){const c=Array.isArray(w)?w[0]:w,two=Array.isArray(w),q=two?[c-.83-hw-.19,c,c+.83+hw+.19]:[c-hw-.19,c+hw+.19];for(const x of q){const t=two&&x===c?.25:.16;B.box(F,x-t,x+t,SB+.17,T1+.0,d,d+.05,'flr');B.box(F,x-t-.05,x+t+.05,T1-.06,AR-.02,d,d+.1,'flrb')}
    // first floor: architrave, and a hood on two brackets; over the double window a pediment
    if(!two){frame(B,F,c-hw,c+hw,F0,F1,d,.24);B.box(F,c-hw-.28,c+hw+.28,F0-.1,F0,d,d+.09,'flrt');B.mould(F,c-1.13,c+1.13,[[d,F1+.42],[d+.1,F1+.44],[d+.14,F1+.5],[d+.27,F1+.53],[d+.27,F1+.6],[d+.31,F1+.66],[d,F1+.71]],{m0:0,m1:0});for(const e of[-1,1])bracket(B,F,c+e*.94,F1+.42,d);if(!low)B.box(F,c-.86,c+.86,F1+.3,F1+.42,d,d+.04,'fb')}
    else{frame(B,F,c-.83-hw,c-.83+hw,F0,F1,d,.22);frame(B,F,c+.83-hw,c+.83+hw,F0,F1,d,.22);B.box(F,c-.2,c+.2,F0,F1+.1,d,d+.07,'f');B.mould(F,c-1.7,c+1.7,[[d,F1+.24],[d+.1,F1+.28],[d+.1,F1+.36],[d,F1+.4]],{m0:0,m1:0});const y=F1+1.02,X=1.95;B.mould(F,c-X,c+X,[[d,y],[d+.06,y+.02],[d+.22,y+.06],[d+.22,y+.13],[d,y+.15]],{m0:0,m1:0});
      for(const e of[-1,1]){const r=.48,l=Math.hypot(X,r),U=(t,h,x)=>[c+e*X*(1-t),y+.13+r*t+h,d+x],n=[e*r/l,X/l,0];B.q(F,U(0,0,.22),U(1,0,.22),U(1,.13,.25),U(0,.13,.25),[0,0,1]);B.q(F,U(0,.13,.25),U(1,.13,.25),U(1,.13,0),U(0,.13,0),n,'t');B.q(F,U(0,0,.22),U(1,0,.22),U(1,0,0),U(0,0,0),[-n[0],-n[1],0],'t',[.6,.6,.4,.4])}}}}
// attic storey, its cornice and blocking course
function attic(B,F,o){const d=UP,hw=.55,low=B.low;near(B,F,F.L/2,'hero');white(B);B.bake=true;const[s0,s1]=ends(F,d,0,F.L),pil=o.pil||[],W=o.win.map(w=>Array.isArray(w)?w:[w,A0,A1]);
  pierce(B,F,s0,s1,AT-.3,AC,d,W.map(([c,a,b])=>[c,hw,a,b]));for(const[c,a,b]of W){white(B);reveal(B,F,c-hw,c+hw,a,b,d,d-.17);sash(B,F,c-hw,c+hw,a,b,d-.17,(c*71+F.ax*5)|0,true)}
  white(B);B.bake=true;const X=[];for(const c of pil){const p=d+.1,q=.38;B.box(F,c-q,c+q,AT-.2,AC,d,p,'flr');if(o.base!==0){B.box(F,c-q-.06,c+q+.06,AT-.2,32.5,d,p+.06,'flrt');B.box(F,c-q-.03,c+q+.03,32.5,32.58,d,p+.03,'flrt')}X.push([c-q-.04,c+q+.04])}
  const pr=[[0,AC-.02],[.05,AC],[.07,AC+.06],[.16,AC+.15],[.2,AC+.17],[.42,AC+.18],[.42,AC+.3],[.5,AC+.4],[.52,AE]],tp=[[.52,AE],[.53,AE+.05],[.46,AE+.08],[-.14,PA]];
  const cut=[0,...X.flat(),F.L];for(let i=0;i<cut.length-1;i++){const f=i%2===1,x0=Math.max(0,cut[i]),x1=Math.min(F.L,cut[i+1]),p=f?d+.1:d+.02;if(x1-x0<.05)continue;const e0=x0<.25&&F.k0?F.k0:f?2:0,e1=x1>F.L-.25&&F.k1?F.k1:f?2:0,y0=e0===F.k0&&x0<.25?0:x0,y1=e1===F.k1&&x1>F.L-.25?F.L:x1;run(B,F,y0,y1,p,pr,e0,e1);set(B,MAT.LEAD,LEAD);run(B,F,y0,y1,p,tp,e0,e1);white(B)}
  near(B,F,F.L/2,'hi');B.bake=false;const g=[0,...X.flat(),F.L];for(let i=0;i<g.length-1;i+=2)if(g[i+1]-g[i]>.3)B.mould(F,g[i],g[i+1],[[d,34.82],[d+.04,34.84],[d+.04,34.9],[d,34.93]],{m0:i?0:F.k0||1e-9,m1:i<g.length-2?0:F.k1||1e-9});
  for(const c of pil){const p=d+.1;B.box(F,c-.41,c+.41,34.84,34.92,d,p+.03,'flrtb');for(let i=0;i<4;i++){const s=c-.285+i*.19;B.box(F,s-.055,s+.055,34.98,35.24,p,p+.05,'flrb');if(!low)B.box(F,s-.035,s+.035,34.94,34.98,p,p+.03,'flrb')}}
  for(const[c,a,b]of W){const t=.2;if(b-a<1)continue;frame(B,F,c-hw,c+hw,a,b,d,t,.035);B.box(F,c-hw-t,c+hw+t,a-t,a,d,d+.05,'flrtb')}}
// blocking course over the attic cornice, seen from both sides
function coping(B,a0,a1,b0,b1,h0,h1){ring(B,a0,a1,b0,b1,[[0,h0],[0,h1]]);lid(B,a0,a1,b0,b1,h1)}
// parapet block with its cap
function stump(B,a0,a1,b0,b1){white(B);ring(B,a0,a1,b0,b1,[[.05,PA-.1],[.05,PA+.1],[0,PA+.14],[0,37.08],[.04,37.1],[.1,37.17],[.1,37.27],[.02,37.3],[.02,37.47]]);lid(B,a0-.02,a1+.02,b0-.02,b1+.02,37.47)}
// hipped slate roof
function hip(B,a0,a1,b0,b1,h0,h1,ends=[1,1]){const w=a1-a0,l=b1-b0,al=w>l;if(al){const m=(b0+b1)/2,r=l/2,p=a0+r*ends[0],q=a1-r*ends[1];quad(B,[[a0,b0,h0],[a1,b0,h0],[q,m,h1],[p,m,h1]]);quad(B,[[a1,b1,h0],[a0,b1,h0],[p,m,h1],[q,m,h1]]);if(ends[0])quad(B,[[a0,b1,h0],[a0,b0,h0],[p,m,h1]]);if(ends[1])quad(B,[[a1,b0,h0],[a1,b1,h0],[q,m,h1]])}
  else{const m=(a0+a1)/2,r=w/2,p=b0+r*ends[0],q=b1-r*ends[1];quad(B,[[a0,b1,h0],[a0,b0,h0],[m,p,h1],[m,q,h1]]);quad(B,[[a1,b0,h0],[a1,b1,h0],[m,q,h1],[m,p,h1]]);if(ends[0])quad(B,[[a0,b0,h0],[a1,b0,h0],[m,p,h1]]);if(ends[1])quad(B,[[a1,b1,h0],[a0,b1,h0],[m,q,h1]])}}
function stack(B,a0,a1,b0,b1,h0,h1,pots){white(B);ring(B,a0,a1,b0,b1,[[.08,h0],[.08,h1-1.9],[0,h1-1.82],[0,h1-.35],[.05,h1-.3],[.16,h1-.16],[.16,h1],[0,h1+.06]]);lid(B,a0-.1,a1+.1,b0-.1,b1+.1,h1+.05);const al=a1-a0>b1-b0;
  // gabled ends and a row of pots between
  const L=al?a1-a0:b1-b0,n=pots;for(let i=0;i<n;i++){const u=(i+.5)/n,q=al?P(a0+L*u,(b0+b1)/2):P((a0+a1)/2,b0+L*u);B.lathe(q[0],q[1],[[.14,h1],[.11,h1+.42],[.14,h1+.45],[.14,h1+.52],[0,h1+.53]],8)}
  if(!al)for(const[b,e]of[[b0,1],[b1-.35,1]]){const m=(a0+a1)/2,w=(a1-a0)/2;for(const[h,k]of[[h1,.75],[h1+.22,.62],[h1+.4,.34]])block(B,m-w*k,m+w*k,b,b+.35,h,h+.24)}}
export function plan(ctx){const{D,inst:I}=ctx;for(const b of D.b)if(b.i===11517||b.o===11517)b.hero='lanes';
  const inn=(x,y,m)=>{const u=x-O[0],v=y-O[1],k=A[0]*S[1]-A[1]*S[0],a=(u*S[1]-v*S[0])/k,b=(A[0]*v-A[1]*u)/k;return a>-m&&a<NL+m&&b>-m&&b<63+m||a>NB[0]-m&&a<NB[1]+m&&b>-7-m&&b<1};
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inn(t[0],t[1],1));D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const n in I)if(Array.isArray(I[n]))I[n]=I[n].filter(q=>!Array.isArray(q)||!inn(q[0],q[1],.35));
}
export function build(ctx){const{B,GH}=ctx,low=B.low;B.flag=0;B.emis=0;B.ao=1;B.p2=0;
  const wall=(p,q,k0,k1,y0,y1=37.5)=>{const F=new Frame([P(...p),P(...q)],k0,k1);F.R=B.rect(F.L,y1-y0,.55);F.R.y0=y0;F.R.pts=F.p;return F},foot=F=>Math.min(...[0,.5,1].map(t=>GH(...F.at(F.L*t,1).slice(0,2))));
  const col=(...p)=>{for(let i=0;i<p.length-1;i++)ctx.colliders.push(['w',...P(...p[i]),...P(...p[i+1])])};
  // ---------------- the Knightsbridge front
  const N=[2.3,6.73,11.16,15.57],n1=wall([0,0],[NB[0],0],1,-1,14),n2=wall([NB[0],0],[NB[0],PR],-1,1,14),n3=wall([NB[0],PR],[NB[1],PR],1,1,14),n4=wall([NB[1],PR],[NB[1],0],1,-1,14),n5=wall([NB[1],0],[NL,0],-1,1,13.5),m=a=>NL-NB[1]-a;
  ground(B,n1,{win:N,br:[[0,4.95]],foot:15,led:15.55});piano(B,n1,{win:N,pil:[.6,4.35],br:[[0,4.79]]});
  ground(B,n5,{win:N.map(m).reverse(),br:[[m(4.95),NL-NB[1]]],foot:14,led:15.55});piano(B,n5,{win:N.map(m).reverse(),pil:[m(4.35),m(.6)],br:[[m(4.79),NL-NB[1]]]});
  for(const F of[n2,n4]){ground(B,F,{win:[],foot:15,led:15.55});piano(B,F,{win:[]})}
  const c3=n3.L/2;ground(B,n3,{win:[2.46,[c3,1,15.2,19.3,'door'],n3.L-2.46],foot:15,led:15.55});piano(B,n3,{win:[2.46,[c3],n3.L-2.46],pil:[.6,4.63,n3.L-4.63,n3.L-.6],br:[[0,5.07],[n3.L-5.07,n3.L]]});
  const na=wall([0,0],[NL,0],1,1,31,38),am=a=>NL-a;attic(B,na,{win:[...N,[19.77,33.6,A1],[24.18,33.6,A1],[25.84,33.6,A1],[am(19.77),33.6,A1],...N.map(am).reverse()],pil:[.58,4.35,17.55,21.9,am(21.9),am(17.55),am(4.35),am(.58)]});
  // what stands on the projection: a low course and four capped blocks
  near(B,n3,c3,'hero');white(B);B.bake=true;for(const[a,b]of[[17.35,19.15],[20.45,22.5],[am(22.5),am(20.45)],[am(19.15),am(17.35)]])ring(B,a,b,PR+.95,-.3,[[0,31.6],[0,32.98],[.05,33],[.09,33.07],[.09,33.2],[0,33.24]]),lid(B,a,b,PR+.95,-.3,33.24);
  block(B,NB[0]+.25,NB[1]-.25,PR+.32,.3,31.5,32.5);
  porch(ctx,wall);
  // ---------------- the front to Hyde Park Corner: two wings, and between them the wall behind the portico
  const e1=wall([0,WN],[0,0],1,1,13),e2=wall([RC,WN],[0,WN],-1,1,13),e3=wall([RC,PB[0]],[RC,WN],-1,-1,13.5),e4=wall([PF,PB[0]],[RC,PB[0]],1,-1,13.5),e5=wall([PF,PB[1]],[PF,PB[0]],1,1,13),e6=wall([RC,PB[1]],[PF,PB[1]],-1,1,13),e7=wall([RC,WS],[RC,PB[1]],-1,-1,13),e8=wall([0,WS],[RC,WS],1,-1,12.5),e9=wall([0,EL],[0,WS],1,1,12);
  const wp=L=>[.6,L/2,L-.6],ew=L=>[2.45,L-2.45];
  for(const F of[e1,e9]){ground(B,F,{win:ew(F.L),foot:F===e1?13.6:12.4,led:14.95});piano(B,F,{win:ew(F.L),pil:wp(F.L),br:[[0,F.L]],nw:10})}
  for(const[F,f]of[[e2,1],[e8,0]]){const s=b=>f?RC-b:b,w=[2.3,6.6].map(s).sort((a,b)=>a-b),pl=[.6,4.35].map(s).sort((a,b)=>a-b),bb=f?[[RC-4.79,RC]]:[[0,4.79]];ground(B,F,{win:w,br:f?[[RC-4.95,RC]]:[[0,4.95]],foot:14.5,led:14.95});piano(B,F,{win:w,pil:pl,br:bb})}
  {const w=[11.4,15.85,20.3];for(const[F,g]of[[e3,b=>PB[0]-b],[e7,b=>b-WN]]){ground(B,F,{win:w.map(g).sort((a,b)=>a-b),foot:14.5,led:14.95});piano(B,F,{win:w.map(g).sort((a,b)=>a-b)})}}
  const ea=wall([RC,WS],[RC,WN],-1,-1,31,38),eb=b=>WS-b,LW=[11.4,15.85,20.3];attic(B,ea,{win:[...LW.map(b=>EL-b).sort((a,b)=>b-a).map(eb),...[...LW].reverse().map(eb)],pil:[eb(34.2),eb(23)]});
  attic(B,wall([0,WN],[0,0],1,1,31,38),{win:ew(WN),pil:[.58,WN/2,WN-.58]});attic(B,wall([0,EL],[0,WS],1,1,31,38),{win:ew(EL-WS),pil:[.58,(EL-WS)/2,EL-WS-.58]});
  for(const[p,q,f]of[[[RC,WN],[0,WN],1],[[0,WS],[RC,WS],0]]){const F=wall(p,q,f?-1:1,f?1:-1,31,38),s=a=>f?RC-a:a;attic(B,F,{win:[2.3,6.6].map(s).sort((a,b)=>a-b),pil:[.58,4.35].map(s).sort((a,b)=>a-b)})}
  portico(ctx,wall,[e4,e5,e6]);terrace(ctx);
  // ---------------- south and west sides, plainer
  const s1=wall([12.99,EL],[0,EL],0,1,11.5),w=[1.9,6.1,10.55];ground(B,s1,{win:w,foot:11.6,led:14.95});piano(B,s1,{win:w});attic(B,wall([12.99,EL],[0,EL],0,1,31,38),{win:w,pil:[]});
  link(ctx,wall);rear(ctx,wall);roofs(ctx);
  for(const[a,b]of[[8.35,-8.5],[11.5,-3.9],[17.1,-7.2],[32.9,-6.8],[38.5,-3.9],[41.8,-8.3],[-2.5,1.45],[-2.5,12.7],[-2.5,37.1],[-2.5,46.4]])post(ctx,a,b);
  // ---------------- walls for walkers
  col([0,0],[NB[0],0],[NB[0],PR],[NB[1],PR],[NB[1],0],[NL,0],[NL,18]);col([0,0],[0,25.7],[PF,25.7],[PF,31.4],[0,31.4],[0,EL],[13,EL]);
}
// ---------------------------------------------------------------- porch to Knightsbridge: square piers at the corners, Doric columns between
function porch(ctx,wall){const{B,GH}=ctx,low=B.low,c=25.04,F0_=-6.58,g=Math.min(GH(...P(c,F0_)),GH(...P(c,PR-.5))),f=Math.max(g,15.38),x0=c-3.31,x1=c+3.31;const q=P(c,-4);B.sel(q[0],q[1],'hero');set(B,MAT.STUCCO,STONE);B.bake=true;
  block(B,x0-.1,x1+.1,F0_-.1,PR+.05,f-.6,f);
  for(const s of[-1,1]){const a=s<0?x0:x1-.76;for(const b of[F0_,PR-.45]){const d=b===F0_?.76:.5;ring(B,a,a+.76,b,b+d,[[.0,f],[0,20.38],[.03,20.4],[.03,20.45],[.06,20.48],[.06,20.6]])}
    // fluted column
    const a2=c+s*1.98,p=P(a2,F0_+.38),r=.35,t=.27,n=low?12:40,rows=[];for(const[k,R]of[[0,r],[.35,r*.985],[.7,r*.9],[1,t]]){const h=f+(20.27-f)*k,w=[];for(let i=0;i<=n;i++){const u=i*2*Math.PI/n,v=!low&&i%2?.93:1,C=Math.cos(u),N=Math.sin(u);w.push(B.v(p[0]+C*R*v,p[1]+N*R*v,h,C,N,0,u*r,h,1/2048,1/2048,!low&&i%2?.72:1))}rows.push(w)}
    for(let j=0;j<3;j++)for(let i=0;i<n;i++){B.tri(rows[j][i],rows[j][i+1],rows[j+1][i+1]);B.tri(rows[j][i],rows[j+1][i+1],rows[j+1][i])}
    B.lathe(p[0],p[1],[[t,20.27],[t+.02,20.29],[t+.02,20.32],[t+.06,20.36],[t+.11,20.42],[t+.11,20.44]],low?10:20);ring(B,a2-.4,a2+.4,F0_-.03,F0_+.77,[[0,20.44],[0,20.6]])}
  ring(B,x0,x1,F0_,PR+.1,[[-.7,20.6],[0,20.6],[0,20.88],[.02,20.89],[.02,20.94],[0,20.95],[0,21.18],[.03,21.21],[.08,21.24],[.12,21.28],[.12,21.38],[.02,21.43],[.02,21.98]]);lid(B,x0-.02,x1+.02,F0_-.02,PR+.3,21.98);lid(B,x0+.05,x1-.05,F0_+.05,PR,20.64);
  // parapet: solid corners, balusters between on all three sides
  const cap=[[-.05,21.98],[-.05,22.42],[-.02,22.45],[.04,22.5],[.04,22.58],[-.05,22.68]],solid=(a,b,e,h)=>{ring(B,a,b,e,h,cap);lid(B,a+.05,b-.05,e+.05,h-.05,22.68)};
  solid(x0,x0+1.45,F0_,F0_+.5);solid(x1-1.45,x1,F0_,F0_+.5);for(const a of[x0,x1-.5]){solid(a,a+.5,F0_+.4,F0_+1.2);solid(a,a+.5,PR-1.2,PR+.05)}
  const rail=(a0,a1,b0,b1)=>{B.bake=true;ring(B,a0,a1,b0,b1,[[0,22.42],[0,22.58]]);lid(B,a0,a1,b0,b1,22.58);B.bake=false;const al=a1-a0>b1-b0,L=al?a1-a0:b1-b0,n=Math.round(L/.27);if(low){block(B,a0+.13,a1-.13,b0+.13,b1-.13,21.98,22.42);return}for(let i=0;i<n;i++){const t=(i+.5)*L/n,z=al?P(a0+t,(b0+b1)/2):P((a0+a1)/2,b0+t);B.lathe(z[0],z[1],[[.07,21.98],[.07,22.02],[.045,22.05],[.095,22.13],[.085,22.2],[.045,22.33],[.06,22.38],[.06,22.42]],8)}};
  rail(x0+1.4,x1-1.4,F0_+.05,F0_+.4);rail(x0+.07,x0+.4,F0_+1.15,PR-1.15);rail(x1-.4,x1-.07,F0_+1.15,PR-1.15);
  // two black lanterns on the corners, the great hanging lamp, the door
  for(const s of[-1,1]){const a=c+s*2.48,b=F0_+.3;set(B,MAT.PLAIN,IRON);ring(B,a-.22,a+.22,b-.22,b+.22,[[0,22.66],[-.03,22.71],[-.1,22.79]]);for(const u of[-1,1])for(const v of[-1,1]){const r=.022;block(B,a+u*.1-r,a+u*.1+r,b+v*.1-r,b+v*.1+r,22.79,23.27)}ring(B,a-.12,a+.12,b-.12,b+.12,[[-.1,23.26],[.02,23.27],[.02,23.34],[-.04,23.4],[-.12,23.42]]);ctx.glow?.push([...P(a,b),23.05,.5])}
  {const z=P(c,F0_+1.5);set(B,MAT.PLAIN,IRON);B.lathe(z[0],z[1],[[.015,20.64],[.015,20.2],[.05,20.18],[.05,20.12],[.1,20.07],[.38,19.96],[.36,19.92]],6);lit(B,[255,238,204],165,()=>B.lathe(z[0],z[1],[[.34,19.93],[.2,19.3],[0,19.28]],6));ctx.glow?.push([z[0],z[1],19.6,1])}
  const D=new Frame([P(NB[0],PR),P(NB[1],PR)]);D.R=null;const s=c-NB[0],y0=f,y1=19.3,w=1,d=-.5;white(B);reveal(B,D,s-w,s+w,y0,y1,0,d);for(const e of[-1,1])for(const[t,x]of[[.34,.06]]){B.box(D,e<0?s-w-t:s+w,e<0?s-w:s+w+t,y0,y1+t,0,x,'flr')}B.box(D,s-w,s+w,y1,y1+.34,0,.06,'fbt');B.box(D,s-w-.34,s+w+.34,y1+.3,y1+.37,0,.1,'flrtb');
  const WOOD=[78,44,24];set(B,MAT.PLAIN,WOOD);B.panel(D,s-w,s+w,y0,y1,d,[.8,.8,.5,.5]);for(const[a,z,b,t]of[[-w,-w+.16,y0,y1],[w-.16,w,y0,y1],[-w,w,y1-.5,y1-.36],[-.06,.06,y0,y1-.5]])B.box(D,s+a,s+z,b,t,d,d+.07,'flrtb');glass(B,D,s-.78,s-.12,y0+.9,y1-.7,d+.03,3,40,WOOD,{arch:.0});glass(B,D,s+.12,s+.78,y0+.9,y1-.7,d+.03,3,41,WOOD);
  // the name cut in the frieze
  const E=new Frame([P(x0,F0_),P(x1,F0_)]);E.R=null;const t=ctx.txt?.('THE LANESBOROUGH','serif');if(t)sign(B,E,3.31-1.5,3.31+1.5,20.96,21.2,.006,t,[92,90,84]);
  for(const s of[-1,1]){const a=s<0?x0+.38:x1-.38;ctx.colliders.push([...P(a,F0_+.37),.5]);ctx.colliders.push([...P(c+s*1.98,F0_+.38),.4])}}
// ---------------------------------------------------------------- the great portico on its podium
function portico(ctx,wall,[N,E,So]){const{B}=ctx,low=B.low,b0=PB[0],b1=PB[1],m=(b0+b1)/2,T=BL+.02;
  for(const F of[N,So])ground(B,F,{win:[F===N?2.77:F.L-2.77],foot:14.5,led:14.95});
  const L=E.L,c=L/2;ground(B,E,{win:[[c-4.0,.36,G0,G1],[c,.8,14.6,19.25,'door'],[c+4.0,.36,G0,G1]],foot:13.6,led:14.95});
  const q=P(PF+2,m);B.sel(q[0],q[1],'hero');white(B);B.bake=true;lid(B,PF+.2,RC+.3,b0+.2,b1-.2,T);
  // door with a bracketed hood, three steps
  {const s=c,w=.8,y0=14.6,y1=19.25;reveal(B,E,s-w,s+w,y0,y1,0,-.35);set(B,MAT.PLAIN,[22,22,24]);B.panel(E,s-w,s+w,y0,y1,-.35,[.9,.9,.6,.6]);if(!low)for(const e of[-1,1])for(const[a,z]of[[y0+.25,y0+1.3],[y0+1.5,y0+3.2],[y0+3.4,y0+4.4]])B.box(E,s+(e<0?-.68:.12),s+(e<0?-.12:.68),a,z,-.35,-.32,'flrtb');white(B);frame(B,E,s-w,s+w,14.6,y1,0,.26);B.mould(E,s-1.5,s+1.5,[[0,y1+.44],[.1,y1+.47],[.16,y1+.55],[.34,y1+.58],[.34,y1+.67],[0,y1+.73]],{m0:0,m1:0});for(const e of[-1,1])bracket(B,E,s+e*1.22,y1+.44,0);
    set(B,MAT.YORK,[176,170,158]);const g=ctx.GH(...P(-.6,m)),k=5;for(let i=0;i<k;i++)B.box(E,c-2.8,c+2.8,g-.4,14.6-(14.6-g)*(i+1)/(k+1)+.1,0,.9+i*.36,'ft');
    for(const e of[-1,1]){set(B,MAT.PLAIN,IRON);const a=c+e*2.1,z=E.at(a,.55);B.box(E,a-.02,a+.02,18.0,18.04,0,.55,'flrtb');lantern(B,z[0],z[1],18.05,.9);ctx.glow?.push([z[0],z[1],18.5,.6])}}
  // the wall behind, with its own windows and cornice
  const W=wall([BK-UP*0,b1-.35],[BK,b0+.35],0,0,21,34),wc=W.L/2;piano(B,W,{win:[wc-3.7,[wc],wc+3.7]});for(const b of[b0+.35,b1-.35]){const F=b<m?new Frame([P(BK-.34*0,b),P(RC+.4,b)]):new Frame([P(RC+.4,b),P(BK,b)]);F.R=null;B.sel(q[0],q[1],'hero');white(B);B.bake=true;B.panel(F,0,F.L,BL,AT,0);}
  quad(B,[[BK-.3,b0+.3,AT],[RC+.6,b0+.3,AT],[RC+.6,b1-.3,AT],[BK-.3,b1-.3,AT]]);
  // piers: four in front, one behind each end; Wilkins's carved capitals have gone dark
  const X=[b0+.62,m-1.93,m+1.93,b1-.62],hw=.49,PX=PF+.15;const pier=(a,b)=>{const a1=a+hw*2;B.sel(...P(a,b),'hero');set(B,MAT.STUCCO,STONE);B.bake=true;ring(B,a,a1,b-hw,b+hw,[[.13,T],[.13,T+.12],[.09,T+.14],[.1,T+.2],[.05,T+.26],[.055,T+.32],[0,T+.36],[-.03,30.28]]);B.c=DARK;ring(B,a,a1,b-hw,b+hw,[[-.03,30.28],[.0,30.3],[.0,30.35],[-.025,30.37],[-.025,30.58],[.03,30.6],[.03,30.66],[.0,30.68],[.05,30.84],[.09,30.9],[.06,30.92],[.12,31.05],[.16,31.08],[.16,31.2]]);
    if(low)return;B.sel(...P(a,b),'hi');B.bake=false;B.c=STONE.map(v=>v*.8);const c0=[[P(a,b-hw),P(a1,b-hw)],[P(a1,b-hw),P(a1,b+hw)],[P(a1,b+hw),P(a,b+hw)],[P(a,b+hw),P(a,b-hw)]];for(const p of c0){const F=new Frame(p);F.R=null;for(let i=0;i<7;i++){const s=(i+.5)*F.L/7;B.box(F,s-.045,s+.045,30.4,30.54,-.03,.005,'flrt');B.box(F,s-.05,s+.05,30.71,30.82,-.01,.055,'flrb')}}};
  for(const b of X)pier(PX,b);for(const b of[X[0],X[3]])pier(BK-hw*2+.06,b);
  // entablature on three sides: architrave, a row of bosses, frieze with the old name, dentils, cornice
  const a0=PX+.02,y0=31.2,c0=b0+.15,c1=b1-.15;B.sel(q[0],q[1],'hero');white(B);B.bake=true;
  const pr=[[0,y0],[0,31.5],[.03,31.52],[.03,31.58],[0,31.6],[0,31.82],[.04,31.84],[.04,31.9],[0,31.92],[0,32.6],[.05,32.64],[.07,32.68],[.07,32.72]],co=[[.07,32.9],[.24,32.91],[.27,32.94],[.42,32.95],[.42,33.14],[.47,33.18],[.53,33.3],[.55,33.5]];
  for(const[u,v,m0,m1]of[[[RC+.3,c1],[a0,c1],1e-9,1],[[a0,c1],[a0,c0],1,1],[[a0,c0],[RC+.3,c0],1,1e-9]]){const E=new Frame([P(...u),P(...v)]);E.R=null;B.mould(E,0,E.L,pr,{m0,m1});B.mould(E,0,E.L,[[.07,32.72],[.07,32.9],...co.slice(1)],{m0,m1})}
  // ceiling and the inner faces of the beams
  B.c=[226,214,192];quad(B,[[a0,c0,y0],[a0+.95,c0,y0],[a0+.95,c1,y0],[a0,c1,y0]],.5);for(const b of[c0,c1-.95])quad(B,[[a0,b,y0],[BK+.3,b,y0],[BK+.3,b+.95,y0],[a0,b+.95,y0]],.5);quad(B,[[a0,c0,y0+.45],[RC,c0,y0+.45],[RC,c1,y0+.45],[a0,c1,y0+.45]],.45);
  {const F=new Frame([P(a0+.95,c0+.9),P(a0+.95,c1-.9)]);F.R=null;B.panel(F,0,F.L,y0,y0+.46,0,[.5,.5,.4,.4])}
  // sides, front: dentils, bosses, wreaths, letters
  const Ff=new Frame([P(a0,c1),P(a0,c0)]),Fn=new Frame([P(a0,c0),P(RC+.1,c0)]),Fs=new Frame([P(RC+.1,c1),P(a0,c1)]);for(const F of[Ff,Fn,Fs]){F.R=null;B.sel(q[0],q[1],'hi');white(B);B.bake=false;dentils(B,F,F===Fs?0:-.1,F===Fn?F.L:F.L+.1,32.73,32.9,.07,.14,.2);const n=Math.round(F.L/(low?1.4:.75));for(let i=0;i<=n;i++){const s=.14+(F.L-.28)*i/n,r=.085,k=low?5:8,h=31.71,z=B.fv(F,s,h,.06,0,0,1,0,0,1),R=[];for(let j=0;j<=k;j++){const t=j*2*Math.PI/k;R.push(B.fv(F,s+Math.cos(t)*r,h+Math.sin(t)*r,.01,Math.cos(t)*.7,Math.sin(t)*.7,.7,0,0,.7))}for(let j=0;j<k;j++)B.tri(z,R[j],R[j+1])}}
  for(let i=0;i<4;i++){wreath(B,Fn,.35+1.46*i,32.26,0,.25);wreath(B,Fs,Fs.L-.35-1.46*i,32.26,0,.25)}wreath(B,Ff,.75,32.26,0,.27);wreath(B,Ff,Ff.L-.75,32.26,0,.27);
  const t=ctx.txt?.('ST GEORGE’S HOSPITAL','serif');if(t)sign(B,Ff,1.45,Ff.L-1.45,31.9,32.66,.008,t,[168,164,156]);
  // pediment: tympanum set back, dark weathered raking cornice, roof behind
  const ya=35.57,yb=33.5,x=.55,hL=(c1-c0)/2+x,sl=(ya-.62-yb)/hL,G=Ff;B.sel(q[0],q[1],'hero');white(B);B.bake=true;const s0=-x,s1=Ff.L+x,mid=Ff.L/2;
  B.q(G,[s0+.3,yb-.02,.0],[s1-.3,yb-.02,0],[mid,yb+hL*sl+.02,0],[mid,yb+hL*sl+.02,0],[0,0,1],'f',[.85,.85,.7,.7]);B.q(G,[s0,yb,.55],[s1,yb,.55],[s1,yb,-.05],[s0,yb,-.05],[0,1,0],'t',[1,1,.7,.7]);
  const top=.62;set(B,MAT.STUCCO,GREY);for(const e of[-1,1]){const s=e<0?s0:s1,U=(u,h,d)=>[s+(mid-s)*u,yb+(ya-top-yb)*u+h,d],nn=1/Math.hypot(1,sl);for(const[d0,h0,d1,h1,ao]of[[0,0,.3,.02,.45],[.3,.02,.5,.04,.55],[.5,.04,.5,.34,1],[.5,.34,.58,.42,.9],[.58,.42,.62,top-.02,1]]){const l=Math.hypot(d1-d0,h1-h0);B.q(G,U(0,h0,d0),U(1,h0,d0),U(1,h1,d1),U(0,h1,d1),[0,-(d1-d0)/l,(h1-h0)/l],'f',[ao,ao,ao,ao])}
    B.q(G,[s,yb,0],[s,yb,.5],[s,yb+top,.62],[s,yb+top,0],[e,0,0],'s')}
  set(B,MAT.LEAD,[150,152,152]);const am=PX-.62;for(const[b,e]of[[c0-x,-1],[c1+x,1]]){quad(B,[[am,b,yb+top],[RC+.5,b,yb+top],[RC+.5,m,ya],[am,m,ya]]);B.c=GREY;const F=b<m?new Frame([P(am,b),P(RC+.4,b)]):new Frame([P(RC+.4,b),P(am,b)]);F.R=null;B.panel(F,0,F.L,yb,yb+top*.35,0);B.c=[150,152,152]}
  // thin rail along the eaves
  if(!low){B.sel(q[0],q[1],'hi');set(B,MAT.PLAIN,IRON);B.bake=false;for(const b of[c0-.45,c1+.45]){for(const h of[yb+.32,yb+.6]){const F=new Frame([P(a0+1,b),P(RC-.2,b)]);F.R=null;for(const g of[F,new Frame([F.p[1],F.p[0]])]){g.R=null;B.box(g,0,g.L,h-.015,h+.015,-.015,.015,'ftb')}}}}}
// the black gas lamps that stand along both fronts
function post(ctx,a,b){const{B,GH}=ctx,[x,y]=P(a,b),g=GH(x,y);B.sel(x,y,'hero');B.bake=false;set(B,MAT.PLAIN,IRON);B.lathe(x,y,[[.2,g-.1],[.2,g+.12],[.17,g+.16],[.17,g+.75],[.2,g+.8],[.12,g+.9],[.085,g+1.05],[.07,g+2.6],[.11,g+2.68],[.11,g+2.76],[.055,g+2.84],[.045,g+3.5],[.1,g+3.6],[.1,g+3.68],[.03,g+3.75],[.03,g+3.95]],B.low?6:10);lantern(B,x,y,g+3.95,1.08);ctx.glow?.push([x,y,g+4.35,.9]);ctx.colliders.push([x,y,.28])}
function lantern(B,x,y,h,s=1){set(B,MAT.PLAIN,IRON);const k=(a)=>a.map(([r,z])=>[r*s,h+z*s]);B.lathe(x,y,k([[.02,-.1],[.06,0],[.12,.04],[.13,.07]]),6);lit(B,[255,238,204],150,()=>B.lathe(x,y,k([[.12,.07],[.22,.55]]),4,{a0:Math.PI/4,a1:Math.PI*2.25}));set(B,MAT.PLAIN,IRON);B.lathe(x,y,k([[.25,.55],[.22,.6],[.1,.74],[.07,.78],[.07,.84],[.015,.9],[0,1.02]]),6)}
// ---------------------------------------------------------------- the white wall along the pavement, flush with the wings
function terrace(ctx){const{B,GH}=ctx;for(const[b0,b1,k]of[[WN-.0,25.7,0],[31.4,WS+.0,1]]){const F=new Frame([P(0,b1),P(0,b0)]),g=Math.min(GH(...P(-.4,b0)),GH(...P(-.4,b1)));F.R=B.rect(F.L,4,.55);F.R.y0=13;F.R.pts=F.p;const q=P(0,(b0+b1)/2);B.sel(q[0],q[1],'hero');white(B);B.bake=true;B.mould(F,0,F.L,[[.17,g-.5],[.17,14.85],[.09,14.95],[.09,PL-.2],[.13,PL-.15],[.13,PL-.05],[0,PL],[-.35,PL]],{m0:1e-9,m1:1e-9});
    // ends at the steps, and the area behind
    const s=k?b0:b1;const G=k?new Frame([P(PF,s),P(-.17,s)]):new Frame([P(-.17,s),P(PF,s)]);G.R=null;const H=k?new Frame([P(-.17,s),P(PF,s)]):new Frame([P(PF,s),P(-.17,s)]);H.R=null;B.panel(H,0,H.L,g-.5,PL,0);B.panel(G,0,G.L,g-.5,PL,0);
    const I=new Frame([P(.35,b0),P(.35,b1)]);I.R=null;B.panel(I,0,I.L,14.9,PL,0);
    set(B,MAT.YORK,[170,164,152]);const fl=15.1;quad(B,[[.3,b0,fl],[PF+.1,b0,fl],[PF+.1,b1,fl],[.3,b1,fl]]);const d0=k?PB[1]:WN,d1=k?WS:PB[0];quad(B,[[PF,d0,fl],[RC+.1,d0,fl],[RC+.1,d1,fl],[PF,d1,fl]])}
}
// ---------------------------------------------------------------- the narrow range over an archway that joins the hotel to its western neighbour
function link(ctx,wall){const{B}=ctx,a0=NL-.3,a1=58.1,b0=6.85,b1=10.2,c=54.2,r=3,sp=17.95,T=32.85,n=B.low?8:16,z0=13.4;for(const f of[1,0]){const F=f?wall([a0,b0],[a1,b0],0,0,z0,33):wall([a1,b1],[a0,b1],0,0,z0,33),L=F.L,s=f?c-a0:a1-c;near(B,F,L/2,'hero');white(B);B.bake=true;
    B.panel(F,0,s-r,z0,22.5,0);B.panel(F,s+r,L,z0,22.5,0);const X=i=>s-r*Math.cos(Math.PI*i/n),Y=i=>sp+r*.97*Math.sin(Math.PI*i/n);for(let i=0;i<n;i++){B.q(F,[X(i),Y(i),0],[X(i+1),Y(i+1),0],[X(i+1),22.5,0],[X(i),22.5,0],[0,0,1]);
      if(f){const u=Math.PI*(i+.5)/n;B.q(F,[X(i),Y(i),0],[X(i),Y(i),b0-b1],[X(i+1),Y(i+1),b0-b1],[X(i+1),Y(i+1),0],[Math.cos(u),-Math.sin(u),0],'s',[.7,.4,.4,.7]);
        const k=1.14,O=(j,e)=>[s-r*k*Math.cos(Math.PI*j/n),sp+r*.97*k*Math.sin(Math.PI*j/n),e];if(!B.low)B.q(F,[X(i),Y(i),.05],[X(i+1),Y(i+1),.05],O(i+1,.05),O(i,.05),[0,0,1],'f',[.8,.8,.8,.8])}}
    if(f)for(const e of[-1,1])B.q(F,[s+e*r,z0,0],[s+e*r,z0,b0-b1],[s+e*r,sp,b0-b1],[s+e*r,sp,0],[-e,0,0],'s',[.7,.4,.4,.7]);
    const W=[[s,1.75,22.6,25.85],[s,.95,27.15,30.2]];pierce(B,F,0,L,22.5,26.5,0,[W[0]]);pierce(B,F,0,L,26.5,T,0,[W[1]]);for(const[x,w,a,b]of W){white(B);reveal(B,F,x-w,x+w,a,b,0,-.3);glass(B,F,x-w,x+w,a,b,-.3,0,(x*9+a)|0,SASH)}
    white(B);for(const[y,d]of[[22.45,.06],[27.02,.06],[30.45,.05]])B.box(F,0,L,y,y+.12,0,d,'ftb');B.mould(F,0,L,[[0,31.6],[.06,31.65],[.06,31.72],[.22,31.78],[.22,31.9],[0,31.95]],{m0:1e-9,m1:1e-9});if(f&&!B.low){near(B,F,L/2,'hi');set(B,MAT.STUCCO,[186,182,174]);B.panel(F,0,L,30.6,31.55,.02);const m=Math.round(L/.85);for(let i=0;i<m;i++){const x=(i+.5)*L/m;B.box(F,x-.3,x+.3,30.78,31.38,.02,.07,'flrtb',.9);B.c=[150,147,140];B.panel(F,x-.18,x+.18,30.9,31.26,.072);B.c=[186,182,174]}}}
  near(B,new Frame([P(a0,b0),P(a1,b0)]),4,'hero');set(B,MAT.LEAD,[120,123,124]);lid(B,a0,a1,b0,b1,T-.5);white(B);for(const[a,b,e,h]of[[a0,a1,b0,b0+.3],[a0,a1,b1-.3,b1]])block(B,a,b,e+.01,h-.01,T-.6,T+.06);const E=wall([a1,b0],[a1,b1],0,0,z0,33);white(B);B.bake=true;B.panel(E,0,E.L,z0,T,0);
  // the lower block behind it
  const G=wall([54.3,b1],[54.4,17.95],0,1,11.5,32),H=wall([54.4,17.95],[NL,17.95],1,0,11.5,32);for(const F of[G,H]){white(B);B.bake=true;const q=F===G?[[F.L*.3,.55],[F.L*.72,.55]]:[[F.L/2,.55]];for(const[a,b,u,v]of[[G0,G1,11.5,ST],[F0,F1,ST,SB],[T0,T1,SB,31.4]]){pierce(B,F,0,F.L,u,v,0,q.map(([s,w])=>[s,w,a,b]));for(const[s,w]of q){white(B);reveal(B,F,s-w,s+w,a,b,0,-.18);sash(B,F,s-w,s+w,a,b,-.18,(s*17+a)|0);white(B)}}B.box(F,0,F.L,31.2,31.45,-.2,.12,'ftb')}set(B,MAT.LEAD,[120,123,124]);lid(B,NL,54.4,b1,17.95,31.3);
  for(const[a,b]of[[a0,c-r],[c+r,a1]])ctx.colliders.push(['w',...P(a,b0),...P(b,b0)]);for(const a of[c-r,c+r])ctx.colliders.push(['w',...P(a,b0),...P(a,b1)])}
// ---------------------------------------------------------------- the parts that do not face the park
function rear(ctx,wall){const{B,GH}=ctx,plain=(p,q,top,k0,k1,y0=10.8)=>{const F=wall(p,q,k0,k1,y0,top+.5),L=F.L,n=Math.max(0,Math.floor((L-.8)/4.1)),W=[...Array(n)].map((_,i)=>[L*(i+.5)/n,.55]);near(B,F,L/2,'hero');white(B);B.bake=true;const R=[[G0,G1,y0,ST],[F0,F1,ST,SB],[T0,T1,SB,31.1],[A0,A1,31.1,top]];
    for(let[a,b,u,v]of R){if(u>=top||v<=y0)continue;u=Math.max(u,y0);if(a<u)b=99;pierce(B,F,0,L,u,Math.min(v,top),0,b<top?W.map(([c,w])=>[c,w,a,b]):[]);if(b<top)for(const[c,w]of W){white(B);reveal(B,F,c-w,c+w,a,b,0,-.18);sash(B,F,c-w,c+w,a,b,-.18,(c*31+a*9)|0,b-a<1.8);white(B);if(!B.low)frame(B,F,c-w,c+w,a,b,0,.16,.03)}}
    white(B);run(B,F,0,L,0,[[0,PL-.3],[.08,PL-.25],[.08,PL-.05],[0,PL]],k0,k1);run(B,F,0,L,0,[[0,ST],[.15,ST+.08],[.15,ST+.2],[0,ST+.26]],k0,k1);run(B,F,0,L,0,[[0,top-.3],[.1,top-.25],[.35,top-.15],[.4,top],[-.3,top+.05]],k0,k1);if(top>33)run(B,F,0,L,0,[[0,31],[.2,31.05],[.35,31.2],[.35,31.35],[0,31.5]],k0,k1);return F};
  const T=AE,U=31.4;
  plain([NL,0],[NL,17.9],T,1,1,11.8);plain([NL,17.9],[16,17.9],T,1,0,16);
  plain([NL,17.95],[50.1,39],U,0,0,11);plain([50.1,39],[48.8,62.5],U,0,1);plain([48.8,62.5],[39.5,62.45],U,1,1);plain([39.5,62.45],[39.7,58],U,1,-1);plain([39.7,58],[36.4,58],U,-1,1);plain([36.4,58],[36.45,56.15],U,1,-1);plain([36.45,56.15],[24.06,56.2],U,-1,-1);plain([24.06,56.2],[23.94,58.9],U,-1,1);plain([23.94,58.9],[20.24,58.6],U,1,-1);plain([20.24,58.6],[20.32,62.65],U,-1,1);plain([20.32,62.65],[13.2,62.65],U,1,1);plain([13.2,62.65],[13,EL],U,1,0);
  // faces to the inner court
  plain([16,17.9],[16,56.2],T,0,1,21.2);plain([16,56.2],[13,56.2],T,1,-1,31.2);plain([13,56.2],[13,EL],T,-1,1,31.2);plain([42,47.5],[42,17.9],U,0,0,20);plain([16,47.5],[42,47.5],U,0,0,20);
}
function roofs(ctx){const{B}=ctx,q=P(25,20);B.sel(q[0],q[1],'hero');B.bake=true;white(B);const x=.42,w=.38;
  // blocking course round the attic, stepping back over the projection
  const par=(a0,a1,b0,b1)=>coping(B,a0,a1,b0,b1,PA-.12,PT);
  par(x,NL-x,x,x+w);par(x,x+w,x+w,WN-x);par(x+w,RC+x+w,WN-x-w,WN-x);par(RC+x,RC+x+w,WN-x,WS+x);par(x,RC+x+w,WS+x,WS+x+w);par(x,x+w,WS+x+w,EL-x);par(x,13,EL-x-w,EL-x);par(NL-x-w,NL-x,x+w,17.9);
  for(const b of[[.25,1.75,.25,2.05],[3.3,4.75,.3,1.2],[.3,1.2,WN-2.1,WN-.25],[NL-1.75,NL-.25,.25,2.05],[NL-4.75,NL-3.3,.3,1.2],[.25,1.75,EL-2.05,EL-.25],[.25,1.75,WS+.25,WS+2.1],[3.3,4.75,WS+.3,WS+1.2],[3.3,4.75,WN-1.2,WN-.3]])stump(B,...b);
  // raised balustrade over the middle of the recessed front, with the flagstaff
  const b0=23.3,b1=34.2,y=36.5;white(B);block(B,RC+.25,RC+1.1,b0,b1,PA-.1,y);for(const b of[b0+.3,b1-.3]){ring(B,RC+.2,RC+1.05,b-.4,b+.4,[[.06,PA],[.06,36.4],[0,36.45],[0,37.72],[.04,37.76],[.09,37.84],[.09,37.95],[.02,38.02]]);lid(B,RC+.18,RC+1.07,b-.42,b+.42,38.02)}
  for(const b of[(b0+b1)/2-2.45,(b0+b1)/2+2.45])block(B,RC+.25,RC+.75,b-.22,b+.22,y,37.7);ring(B,RC+.25,RC+.75,b0,b1,[[0,37.66],[.05,37.7],[.05,37.88],[0,37.9]]);lid(B,RC+.2,RC+.8,b0,b1,37.9);lid(B,RC+.2,RC+.8,b0,b1,37.67);
  B.sel(q[0],q[1],'hi');B.bake=false;const n=B.low?0:36;for(let i=0;i<n;i++){const b=b0+1+(b1-b0-2)*(i+.5)/n;if(Math.min(Math.abs(b-(b0+b1)/2-2.45),Math.abs(b-(b0+b1)/2+2.45))<.26)continue;const z=P(RC+.5,b);B.lathe(z[0],z[1],[[.09,y],[.09,y+.1],[.06,y+.14],[.115,y+.32],[.1,y+.48],[.055,y+.84],[.08,y+1],[.08,y+1.17]],7)}
  if(B.low){B.sel(q[0],q[1],'hero');block(B,RC+.42,RC+.6,b0+.9,b1-.9,y,37.67)}
  B.sel(q[0],q[1],'hero');B.bake=true;set(B,MAT.SLATE,SLATE);hip(B,1.1,NL-1.1,1,17.2,36.1,38.9,[1,1]);hip(B,1.1,17.2,1,WN-.9,36.1,37.6,[1,0]);hip(B,RC+1,16,10,EL-1,36.1,38.2,[0,1]);hip(B,1.1,16,WS+.9,EL-1,36.1,37.8,[1,0]);
  // gutters behind the parapets, rear ranges, and the glass roof of the court
  set(B,MAT.LEAD,LEAD);lid(B,.6,NL-.2,.6,17.85,35.84);lid(B,RC+.6,15.95,17,EL-.6,35.84);lid(B,.6,15.9,WS+.6,EL-.9,35.84);
  set(B,MAT.LEAD,[120,123,124]);quad(B,[[42,17.9,31.4],[NL+.3,17.9,31.4],[48.8,62.5,31.4],[42,62.5,31.4]]);quad(B,[[13,47.5,31.4],[42,47.5,31.4],[42,56.2,31.4],[13,56.2,31.4]]);quad(B,[[39.5,56.1,31.4],[42,56.1,31.4],[42,62.4,31.4],[39.5,62.4,31.4]]);quad(B,[[36.4,56.1,31.4],[39.6,56.1,31.4],[39.6,58,31.4],[36.4,58,31.4]]);quad(B,[[20.3,56.1,31.4],[24,56.1,31.4],[24,58.8,31.4],[20.3,58.8,31.4]]);quad(B,[[13.1,56.1,31.4],[20.3,56.1,31.4],[20.3,62.6,31.4],[13.1,62.6,31.4]]);
  lid(B,16,42,17.9,47.5,21);set(B,MAT.LEAD,[176,188,190]);hip(B,21,37,24,41,21.6,24.6);white(B);ring(B,20.8,37.2,23.8,41.2,[[0,21],[0,21.7]]);
  stack(B,17,18.2,5.3,8.9,36.5,40.95,5);stack(B,31.85,33.05,5.3,8.9,36.5,40.95,5);stack(B,22.7,26.2,7.1,8.1,36.5,40.75,5);stack(B,15.2,16.3,47.3,50,36,40.3,4);stack(B,13.9,15,20.3,22.9,36,39.9,4);
  // staff and flag
  const f=P(10.75,28.85);set(B,MAT.PLAIN,[228,228,224]);B.bake=false;B.lathe(f[0],f[1],[[.11,36],[.1,40],[.05,48.3],[.1,48.35],[.1,48.5],[0,48.58]],8);flag(ctx,f[0],f[1],48.1,2.9,1.5,{az:.2})}
