// The back of the National Gallery: the pilastered west side on the passage to Orange Street, the recessed link with its panelled door,
// and the 1970s north extension, blank stone below and its top storey pushed out over the street. From photographs N2, N3 and N4; the far ends are carried on by the same rhythm.
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{cornice,glass}from'./facade.js?v=2b0547ed';
import{surround,hood,recess}from'./gallery.js?v=2b0547ed';
const PORT=[214,208,194],PALE=[208,200,184],GREY=[150,152,152],DARK=[92,92,90],WHITE=[230,229,224];
export function build(ctx){const{B,GH}=ctx,H=17.5,low=B.low,bk=B.bake;B.flag=0;B.emis=0;B.ao=1;
  const set=(m,c)=>{B.m=m;B.c=c},fr=(a,b,d,h,res,y)=>{const t=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...t),n=[t[1]/l*d,-t[0]/l*d],F=new Frame([[a[0]+n[0],a[1]+n[1]],[b[0]+n[0],b[1]+n[1]]]);F.R=B.rect(F.L,h,res);F.R.y0=y;F.R.pts=F.p;return F};
  const ends=(F,y0,y1,d)=>{B.q(F,[0,y0,-d],[0,y0,0],[0,y1,0],[0,y1,-d],[-1,0,0],'s');B.q(F,[F.L,y0,0],[F.L,y0,-d],[F.L,y1,-d],[F.L,y1,0],[1,0,0],'s')};
  const g=GH(-486,-95),T=.34;
  // the old building's side: windows 4.87 m apart between pilasters
  for(const[a,b,first]of[[[-481.8,-82.4],[-477.5,-98.6],2.4],[[-474.1,-97.6],[-466.7,-124.1],2.9]]){const F=fr(a,b,T,H+1,1.1,g-.5),L=F.L;B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');B.bake=true;set(MAT.ASHLAR,PORT);
    const W=[];for(let s=first;s<L-1;s+=4.87)W.push(s);const y0=g+2.5,y1=g+4.7,w=.6;let s=0;
    for(const c of W){B.panel(F,s,c-w,g-.5,g+H);B.panel(F,c-w,c+w,g-.5,y0);B.panel(F,c-w,c+w,y1,g+H);s=c+w}B.panel(F,s,L,g-.5,g+H);ends(F,g-.5,g+H,T);
    B.mould(F,0,L,[[.2,g-.5],[.2,g+1.3],[.26,g+1.34],[.26,g+1.5],[.14,g+1.6],[0,g+1.66]]);
    for(const c of W){set(MAT.ASHLAR,PORT);recess(B,F,c-w,c+w,y0,y1,.26);glass(B,F,c-w,c+w,y0,y1,-.26,1,(c*37|0)&255,WHITE);
      B.m=MAT.PLAIN;B.c=WHITE;for(const k of[-.2,.2])B.box(F,c+k-.015,c+k+.015,y0,y1,-.26,-.22,'flr');for(const k of[.55,1.1,1.65])B.box(F,c-w,c+w,y0+k-.015,y0+k+.015,-.26,-.22,'ftb');
      set(MAT.ASHLAR,PORT);if(!low){surround(B,F,c-w,c+w,y0,y1,.16,.06);hood(B,F,c-w-.3,c+w+.3,y1+.28,.3,true)}B.box(F,c-w-.16,c+w+.16,y0-.14,y0,0,.12,'flrtb')}
    // a pilaster midway between windows, and one at each end
    for(const c of[.5,...W.slice(1).map(q=>q-2.43),L-.5]){B.box(F,c-.47,c+.47,g+1.6,g+12.6,0,.16,'flr');if(!low){B.box(F,c-.54,c+.54,g+1.6,g+1.95,0,.24,'flrt');B.box(F,c-.54,c+.54,g+12.25,g+12.6,0,.24,'flrb')}}
    {const P=[0,...[.5,...W.slice(1).map(q=>q-2.43),L-.5].flatMap(c=>[c-.47,c+.47]),L];for(let i=0;i<P.length;i+=2)if(P[i+1]-P[i]>.1)B.mould(F,P[i],P[i+1],[[0,g+6.7],[.1,g+6.74],[.1,g+6.96],[0,g+7.02]],{m0:0,m1:0})}
    B.mould(F,0,L,[[0,g+12.6],[.2,g+12.62],[.2,g+13.2],[0,g+13.22]]);cornice(B,F,0,L,g+13.2,.8,.14,{dent:!low})}
  // the link: grey, set back, a small window over a black panelled door
  {const F=fr([-479.1,-81.9],[-481.8,-82.4],.1,9,1.2,g-.3);B.sel(-480,-82,'hero');B.bake=true;set(MAT.STUCCO,GREY);B.panel(F,0,F.L,g-.3,g+8.6)}
  {const F=fr([-490.1,-81.3],[-480,-78.6],T,H+1,1.1,g-.5),L=F.L,a=L-2.35,z=L-.95;B.sel(-485,-80,'hero');B.bake=true;set(MAT.ASHLAR,PALE);
    B.panel(F,0,L-3.1,g+2.1,g+14);set(MAT.GRANITE,DARK);B.panel(F,0,L-3.1,g-.5,g+2.1,.03);set(MAT.STUCCO,GREY);
    B.panel(F,L-3.1,a,g-.5,g+14);B.panel(F,z,L,g-.5,g+14);B.panel(F,a,z,g+2.5,g+3.4);B.panel(F,a,z,g+4.7,g+14);recess(B,F,a,z,g+3.4,g+4.7,.18);glass(B,F,a,z,g+3.4,g+4.7,-.18,1,71,WHITE);
    set(MAT.PLAIN,[22,23,24]);B.panel(F,a,z,g-.1,g+2.5,-.12);if(!low)for(const k of[.1,.75])for(const[q,r]of[[.15,1],[1.15,2.3]])B.box(F,a+k,a+k+.55,g+q,g+r,-.12,-.09,'flrtb');
    set(MAT.ASHLAR,PORT);surround(B,F,a,z,g-.1,g+2.5,.2,.08);if(!low)hood(B,F,a-.3,z+.3,g+2.74,.24,false);surround(B,F,a,z,g+3.4,g+4.7,.14,.05);ends(F,g-.5,g+14,T)}
  // the north extension: west side and Orange Street
  const up=7.4,out=1.5,top=14.2;
  for(const[a,b]of[[[-457.2,-31.7],[-500.1,-43.1]],[[-500.1,-43.1],[-490.1,-81.3]]]){const h=Math.min(GH(a[0],a[1]+2),GH(b[0],b[1]+2),g),F=fr(a,b,T,up+1,1.1,h-.5),L=F.L;B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');B.bake=true;set(MAT.ASHLAR,PALE);
    const n=Math.round(L/7.2),S=[];for(let i=0;i<n;i++)S.push((i+.5)*L/n);let s=0;const w=.28,y0=h+2.6,y1=h+6.6;
    for(const c of S){B.panel(F,s,c-w,h-.5,h+up);B.panel(F,c-w,c+w,h-.5,y0);B.panel(F,c-w,c+w,y1,h+up);recess(B,F,c-w,c+w,y0,y1,.3);set(MAT.PLAIN,[38,44,50]);B.panel(F,c-w,c+w,y0,y1,-.3,[.7,.7,.6,.6]);set(MAT.ASHLAR,PALE);s=c+w}B.panel(F,s,L,h-.5,h+up);ends(F,h-.5,h+up,T);
    B.mould(F,0,L,[[.08,h-.5],[.08,h+1],[0,h+1.05]]);
    // upper storey: fins and tall narrow lights
    const e=a[0]<-490?[a,b]:[a,b],G=fr(e[0],e[1],T+out,top-up+1,1.1,h+up-.2),l=G.L;B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');set(MAT.ASHLAR,PORT);const u0=h+up,u1=h+top,v0=u0+1.3,v1=u1-1.5;
    B.panel(G,0,l,u0,v0);B.panel(G,0,l,v1,u1);const m=Math.round(l/1.5);for(let i=0;i<m;i++){const p=i*l/m,q=(i+1)*l/m,c=(p+q)/2,k=.24;B.panel(G,p,c-k,v0,v1);B.panel(G,c+k,q,v0,v1);recess(B,G,c-k,c+k,v0,v1,.35);set(MAT.PLAIN,[44,52,60]);B.panel(G,c-k,c+k,v0,v1,-.35,[.75,.75,.6,.6]);set(MAT.ASHLAR,PORT)}
    for(const[p,d]of[[-out,1],[l,1]]){/* corner squares */}
    B.q(G,[0,u0,-out-T],[l,u0,-out-T],[l,u0,0],[0,u0,0],[0,-1,0],'t',[.5,.5,.8,.8]);B.q(G,[0,u1,0],[l,u1,0],[l,u1,-out-T],[0,u1,-out-T],[0,1,0],'t');ends(G,u0,u1,out+T)}
  // the corner between the two upper storeys
  {const h=Math.min(g,GH(-500,-41)),c=[-500.1,-43.1],d=[[-.257,.966],[-.967,-.253]].map(v=>v.map(q=>q*(T+out))),P=[[c[0]+d[0][0],c[1]+d[0][1]],[c[0]+d[0][0]+d[1][0],c[1]+d[0][1]+d[1][1]],[c[0]+d[1][0],c[1]+d[1][1]]];B.sel(-500,-43,'hero');set(MAT.ASHLAR,PORT);
    for(const[a,b]of[[P[0],P[1]],[P[1],P[2]]]){const F=new Frame([a,b]);F.R=B.rect(F.L,top-up,1.1);F.R.y0=h+up;F.R.pts=F.p;B.panel(F,0,F.L,h+up,h+top)}B.poly([P[0],P[1],P[2],c],[],h+top,1,ctx.triF);B.poly([P[0],P[1],P[2],c],[],h+up,-1,ctx.triF)}
  B.bake=bk;B.R=null}
