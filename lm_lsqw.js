// W London at Swiss Court: a veil of pale glass over the curved shop windows of M&M's World, the folded entrance on Wardour Street, and the Swiss clock with its bells. Lies in the piece west of the square.
import{claim,inside}from'./lm_marylebone_kit.js?v=9e65f2b7';import{MAT,Frame,local,sign,PI,cos,sin,hyp,rnd}from'./lm_lsqs_kit.js?v=9e65f2b7';
const P=[[-632.7,137.98],[-632.86,136.04],[-612.92,84.57],[-610.35,82.82],[-608.17,82.68],[-587.37,90.69],[-585.9,91.97],[-585.09,94],[-585.25,95.28],[-610.49,147.53],[-611.97,148.28],[-613.55,148.13],[-631.47,139.52]];
const G=17.6,V0=26.3,TP=54.1,DK=[30,32,34],YE=[226,178,20],GL=[216,234,240];
// Swiss Court is open paving: no trees stand there in any photo
const COURT=[[-613,80.5],[-608,81.5],[-586,90],[-576,100],[-571,74],[-601,60]];
export function plan(ctx){if(ctx.guest)return;claim(ctx,[28258],'lsqw');const D=ctx.D,T=D.pt?.tree;if(T){const k=T.map(t=>!inside(COURT,t[0],t[1]));D.pt.tree=T.filter((_,i)=>k[i]);if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false)}}
export function build(ctx){const K=local(ctx,[0,0],0,'hero'),{B,low}=K,dk=(k=1)=>K.mt(MAT.PLAIN,DK,k);let sd=3;
  const n=P.length,Fr=K.ring(P,G,TP,1.4),long=[1,4,8,11],gr=(F,s,d=.3)=>{const q=F.at(s,d);return ctx.raw(q[0],q[1])};
  // ---- the veil: storey-high panes, each a hair out of line with the next, dark slots between some of them
  Fr.forEach((F,e)=>{const L=F.L,y0=V0,H=(TP-y0)/8,m=Math.max(1,Math.round(L/(low?3.6:1.25)));K.on(F);K.bake(true,()=>{dk();K.bx(F,0,L,y0,TP,-.3,-.12,'f');K.mt(MAT.PLAIN,[120,132,140]);K.bx(F,0,L,TP-.12,TP,-.3,.14,'ftb');dk();K.bx(F,0,L,y0-.1,y0+.06,-.3,.12,'fb')});
    for(let i=0;i<m;i++)for(let j=0;j<(low?4:8);j++){const h=low?H*2:H,a=i*L/m,z=(i+1)*L/m,t=rnd(e*131+i*17+j*7),slot=!low&&L>10&&(i*5+(j>>1)*3+e)%11===0;if(slot)continue;const k=.9+.14*t,x=(rnd(sd++)-.5)*(low?0:.035),y=(rnd(sd++)-.5)*(low?0:.03);K.mt(MAT.PLAIN,GL,k);B.flag=12;B.q(F,[K.e0(F,a,.08)+(a>0?.012:0),y0+j*h+.015,.08],[K.e1(F,z,.08)-(z<L-.001?.012:0),y0+j*h+.015,.08],[K.e1(F,z,.08)-(z<L-.001?.012:0),y0+(j+1)*h-.015,.08],[K.e0(F,a,.08)+(a>0?.012:0),y0+(j+1)*h-.015,.08],[x,y,1]);B.flag=0}
    // behind the slots, a window
    if(!low&&L>10)for(let i=0;i<m;i++)for(let j=0;j<4;j++)if((i*5+j*3+e)%11===0)K.gl(F,{a:i*L/m,z:(i+1)*L/m,y0:y0+2*j*H,y1:y0+(2*j+2)*H,sp:y0+(2*j+2)*H},-.1,4,[60,66,70])});
  // ---- below: tall curved shop windows under a grating of dark louvres
  const shopE=[2,3,4,5,6,7];for(const e of[...shopE,1,8]){const F=Fr[e],a=e===1?F.L-5.2:0,z=e===8?17:F.L;K.on(F);const g=Math.min(gr(F,a+.1),gr(F,z-.1)),m=Math.max(1,Math.round((z-a)/(low?6:2.4)));
    for(let i=0;i<m;i++){const s=a+(z-a)*i/m,t=a+(z-a)*(i+1)/m;K.gl(F,{a:s,z:t,y0:g+.15,y1:25.2,sp:25.2},-.3,8,DK);if(!low){K.mt(MAT.PLAIN,[120,128,128]);B.box(F,s-.02,s+.02,g+.1,25.2,-.3,-.18,'flr')}}
    K.bake(true,()=>{dk();K.bx(F,a,z,g-.3,g+.18,-.35,-.2,'ft');K.bx(F,a,z,25.1,26.2,-.35,-.15,'f');});
    // the louvred brow
    K.mt(MAT.PLAIN,[48,50,52]);K.bx(F,a,z,25.78,26.28,-.2,1.05,'ftb');if(!low){const k=Math.max(1,Math.round((z-a)/.5));for(let i=0;i<k;i++){const s=a+(z-a)*(i+.5)/k;K.mt(MAT.PLAIN,[74,78,80]);B.box(F,s-.03,s+.03,25.55,25.8,-.15,1.02,'flrb')}}}
  {const F=Fr[4],g=gr(F,9),yb=(a,z,y0,y1,d0,d1,c=YE)=>{K.mt(MAT.PLAIN,c);B.box(F,a,z,y0,y1,d0,d1,'flrtb')};K.on(F);
    // the yellow portal with red doors, the round m, the name over it
    yb(8.2,8.6,g-.1,g+3.5,-.3,.35);yb(12.4,12.8,g-.1,g+3.5,-.3,.35);yb(8.2,12.8,g+3.1,g+3.5,-.3,.35);K.mt(MAT.PLAIN,[96,30,26]);B.panel(F,8.6,12.4,g,g+3.1,-.12);for(let i=0;i<4;i++)K.gl(F,{a:8.72+i*.92,z:9.44+i*.92,y0:g+.25,y1:g+2.9,sp:g+2.9},-.1,5,[120,40,34]);
    const disc=(F,c,y,R,d,col,t='m')=>{K.mt(MAT.PLAIN,col);B.emis=50;const N=low?12:24,m=B.fv(F,c,y,d,0,0,1,0,0,1),q=[...Array(N)].map((_,k)=>B.fv(F,c+R*cos(k*2*PI/N),y+R*sin(k*2*PI/N),d,0,0,1,0,0,1));for(let k=0;k<N;k++)B.tri(m,q[k],q[(k+1)%N]);sign(B,F,c-R*.8,c+R*.8,y-R*.52,y+R*.52,d+.012,ctx.txt(t,'serif'),[250,248,240]);B.emis=0};
    disc(F,7.2,g+1.55,.62,-.02,[196,28,34]);disc(F,15.2,g+4.1,.9,-.05,[236,184,24]);B.emis=70;sign(B,F,8.9,12.1,g+3.75,g+4.55,.0,ctx.txt("M&M'S",'heavy'),[96,50,30]);B.emis=0;
    for(const s of[2,5,14.2,17,20])yb(s,s+.22,g,25.1,-.9,-.7,[70,120,110]);
    // the two lit buttons on the Wardour Street corner
    const W=Fr[1],s=W.L-1.1;K.on(W);K.mt(MAT.PLAIN,[60,62,64]);B.box(W,s-.08,s+.08,21.6,25.9,.3,.42,'flrt');for(const sg of[1,-1]){const A=sg>0?K.sub(W,s,.4,s,2.1):K.sub(W,s,2.1,s,.4);K.on(W);disc(A,.95,24.75,.8,.1,[206,30,36]);disc(A,.95,23.05,.74,.1,[240,190,24])}}
  // ---- Wardour Street: louvred plant doors, a leaning sheet of fritted glass, the dark folded mouth of the hotel, then glass to the ground
  {const F=Fr[1],L=F.L,g=Math.min(gr(F,L-6),gr(F,10));K.on(F);const q=(a,b,c,d,nn=[0,0,1])=>B.q(F,a,b,c,d,nn);K.bake(true,()=>{dk(1.1);B.panel(F,L-41,L-5.2,G,V0,-.35)});
    const a=L-15.4,z=L-5.2;K.mt(MAT.PLAIN,[84,92,90]);if(low)B.panel(F,a,z,g+.5,25.4,-.1);else for(let y=g+.5;y<25.3;y+=.13)B.q(F,[a,y,-.02],[z,y,-.02],[z,y+.11,-.16],[a,y+.11,-.16],[0,.45,.9]);K.mt(MAT.PLAIN,[104,106,104]);B.box(F,a,z,G,g+.5,-.3,.02,'ft');dk();B.box(F,z-.15,z+.12,G,V0,-.3,.1,'flr');B.box(F,a,z,25.35,V0,-.3,.9,'fb');
    // leaning glass: foot on the wall line, head well out
    const pn=(s0,s1,t0,t1)=>{const N=low?1:4,M=low?1:2;for(let i=0;i<N;i++)for(let j=0;j<M;j++){const X=(u,v)=>{const b=s0+(s1-s0)*u,t=t0+(t1-t0)*u;return[b+(t-b)*v,g+.05+(25.9-g)*v,.02+1.0*v]};K.mt(MAT.PLAIN,[226,242,238],.95+.08*rnd(sd++));B.flag=12;const e=.004;q(X(i/N+e,j/M+e),X((i+1)/N-e,j/M+e),X((i+1)/N-e,(j+1)/M-e),X(i/N+e,(j+1)/M-e),[0,-.14,.99]);B.flag=0}};pn(L-29,L-16.2,L-25.4,L-14);
    dk(.8);q([L-16.2,g,.0],[L-15.4,g,-.1],[L-13.6,V0,-.1],[L-14,V0,1.02],[.9,0,.4]);
    // the mouth
    const m0=L-38,m1=L-29;dk(.55);q([m0,g+.02,-3.2],[m1,g+.02,-3.2],[m1,24.6,-.34],[m0,22.6,-.34],[0,-.5,.8]);dk(.8);q([m1,g,0],[m1+3.6,V0-.3,1.0],[m1+1,V0-.3,-.3],[m1,g,-3.2],[-1,0,.2]);dk(.7);q([m0,g,0],[m0,g,-3.2],[m0,22.6,-.34],[m0,V0-.4,.06],[1,0,.1]);K.mt(MAT.PLAIN,[72,74,76]);q([m0,g+.03,0],[m1,g+.03,0],[m1,g+.03,-3.2],[m0,g+.03,-3.2],[0,1,0]);
    // the slanted violet W
    K.mt(MAT.PLAIN,[92,80,214]);B.emis=90;{const c=m1-2.4,y=g+.1,h=3,st=[[0,1],[.3,0],[.52,.72],[.74,0],[1.04,1]];for(let i=0;i<4;i++){const A=st[i],C=st[i+1],w=.16;q([c+A[0]*1.9,y+A[1]*h,-.5],[c+A[0]*1.9+w,y+A[1]*h,-.5],[c+C[0]*1.9+w,y+C[1]*h,-.5],[c+C[0]*1.9,y+C[1]*h,-.5].slice(),[0,0,1])}}B.emis=0;
    for(let i=0,N=low?4:12;i<N;i++){const s=i*(m0)/N,t=(i+1)*(m0)/N,w=.94+.1*rnd(sd++);K.mt(MAT.PLAIN,GL,w);B.flag=12;B.panel(F,s+.012,t-.012,g+.1,V0,.06);B.flag=0}K.bake(true,()=>{dk();B.panel(F,0,m0,G,V0,-.02)})}
  // ---- the lanes behind: dark panels, glass doors, shutters
  for(const e of[0,8,9,10,11,12]){const F=Fr[e],a=e===8?17:0,z=F.L,m=Math.max(1,Math.round((z-a)/4));K.on(F);K.bake(true,()=>{K.mt(MAT.PLAIN,[62,66,70]);B.panel(F,a,z,G,V0,0)});if(z-a>6)for(let i=0;i<m;i++){const s=a+(z-a)*(i+.14)/m,t=a+(z-a)*(i+.86)/m,g=gr(F,(s+t)/2);if(i%3===1){K.mt(MAT.PLAIN,[96,100,102]);B.box(F,s,t,g-.1,g+3.6,0,.06,'flrt')}else K.gl(F,{a:s,z:t,y0:g+.1,y1:g+4.6,sp:g+4.6},.03,i%3?8:4,DK)}}
  // ---- roof
  const R=K.inset(P,3.2);K.bake(true,()=>{K.mt(MAT.LEAD,[140,142,142]);K.flat(P,TP-.1);K.mt(MAT.PLAIN,[120,126,130]);for(let i=0;i<R.length;i++){const F=new Frame([R[i],R[(i+1)%R.length]]);F.R=null;B.panel(F,0,F.L,TP-.1,TP+1.6,0)}K.mt(MAT.LEAD,[128,128,126]);K.flat(R,TP+1.6);K.mt(MAT.PLAIN,[150,152,152]);K.cube(-611,118,7,4.5,TP+1.5,TP+3.4,1.95);K.cube(-599,104,3,3,TP+1.5,TP+2.9,1.95)});
  K.solid(P);
  // ---- the Swiss clock: a dark post, a drum of cantonal shields, tiers of bells, the clock box with the cross
  {const x=-593.6,y=79.2,g=ctx.raw(x,y),r=.3,F0=(a,w,R)=>{const c=cos(a),s=sin(a),q=[x+c*R,y+s*R];return new Frame([[q[0]+s*w/2,q[1]-c*w/2],[q[0]-s*w/2,q[1]+c*w/2]])};B.sel(x,y,'hi');K.mt(MAT.PLAIN,[44,46,50]);K.cube(x,y,.28,.28,g-.1,g+8.3,r);K.mt(MAT.PLAIN,[70,74,80]);K.cube(x,y,.42,.42,g-.05,g+.25,r);
    const N=low?10:26;K.mt(MAT.PLAIN,[176,182,190]);B.lathe(x,y,[[.3,g+3.15],[1.62,g+3.3],[1.68,g+3.42],[1.6,g+3.46],[1.6,g+4.9],[1.68,g+4.95],[1.66,g+5.06],[.3,g+5.15]],low?12:26);const COL=[[196,30,38],[240,240,236],[34,70,150],[236,190,40],[24,110,66],[30,30,34]];
    for(let i=0;i<N;i++){const F=F0(i*2*PI/N,.34,1.625);F.R=null;const c=COL[(i*5)%6],e=COL[(i*5+2+i%3)%6],s=.17;for(const row of low?[0]:[0,1]){const y0=g+3.56+row*.68,sh=(a,b,cc,d)=>{K.mt(MAT.PLAIN,cc);K.plate(F,[[a,y0+.55],[a,y0+.2],[(a+b)/2,y0],[b,y0+.2],[b,y0+.55]].reverse().map(p=>p),0,d,{edge:0})};sh(.02,.32,c,.012);if(!low){K.mt(MAT.PLAIN,e);i%2?B.q(F,[.14,y0+.1,.02],[.2,y0+.1,.02],[.2,y0+.54,.02],[.14,y0+.54,.02],[0,0,1]):B.q(F,[.03,y0+.3,.02],[.31,y0+.3,.02],[.31,y0+.4,.02],[.03,y0+.4,.02],[0,0,1])}}}
    for(const[h,R,m,k]of[[5.75,1.25,low?4:9,1.15],[6.6,.95,low?4:8,.95],[7.35,.7,low?0:6,.75]])for(let i=0;i<m;i++){const a=i*2*PI/m+h,X=x+R*cos(a),Y=y+R*sin(a);B.sel(x,y,'hi');K.mt(MAT.PLAIN,[92,80,58]);B.lathe(X,Y,[[.19*k,g+h-.3*k],[.13*k,g+h-.14*k],[.1*k,g+h+.02],[.03,g+h+.08]],low?5:8);if(!low){K.mt(MAT.PLAIN,[50,52,56]);K.bar([x,y,g+h+.2],[X,Y,g+h+.06],.018)}}
    K.mt(MAT.PLAIN,[190,28,34]);K.cube(x,y,.72,.72,g+7.75,g+9.25,r);K.mt(MAT.PLAIN,[60,62,66]);K.cube(x,y,.8,.8,g+9.25,g+9.4,r);for(let i=0;i<4;i++){const F=F0(r+i*PI/2,1.44,.725);F.R=null;if(i%2){K.mt(MAT.PLAIN,[246,246,244]);B.panel(F,.6,.84,g+8.1,g+8.9,.01);B.panel(F,.32,1.12,g+8.38,g+8.62,.01)}else{K.mt(MAT.PLAIN,[236,234,224]);const M=low?10:20;K.plate(F,[...Array(M)].map((_,k)=>[.72+.6*cos(k*2*PI/M),g+8.5+.6*sin(k*2*PI/M)]),0,.01,{edge:0});K.mt(MAT.PLAIN,[24,24,26]);B.q(F,[.69,g+8.45,.02],[.75,g+8.45,.02],[.74,g+9,.02],[.7,g+9,.02],[0,0,1]);B.q(F,[.7,g+8.47,.022],[.72,g+8.53,.022],[.38,g+8.72,.022],[.36,g+8.67,.022],[0,0,1])}}
    ctx.colliders.push([x,y,.5])}}
