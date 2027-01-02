// Tower of London kit: rag rubble, dressings, round-headed openings, battlements. Shared by the White Tower and the buildings of the inner ward.
import{MAT,Frame,rng}from'./builder.js?v=4d62eca2';
import{glass}from'./facade.js?v=4d62eca2';
export{MAT,Frame,rng};
export const PI=Math.PI,cos=Math.cos,sin=Math.sin,sqrt=Math.sqrt,abs=Math.abs,max=Math.max,min=Math.min,hyp=Math.hypot,EP=1e-9,RAD=PI/180;
export let B,ctx,low;export const init=c=>{ctx=c;B=c.B;low=B.low;B.R=null;B.ao=1;B.emis=0;B.flag=0;B.p2=0;B.bake=false};
export const PALE=[206,201,189],PALE2=[196,185,162],BUFF=[205,180,132],LEAD=[150,156,160],LEADD=[92,98,104],OAK=[112,94,74],IRON=[34,36,38],GILT=Object.assign([232,178,70],{mt:.95}),GLAZ=[52,56,62];
export const RAG=[[172,161,143],[152,141,125],[140,129,114],[165,160,151],[192,185,171],[138,136,130],[118,110,99],[174,158,128],[149,135,118],[185,177,160],[109,104,95],[142,124,108],[199,191,174],[131,128,124]];
export const set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f};
export const mul=(c,k,w=1)=>{const r=[min(255,c[0]*k*w),min(255,c[1]*k),min(255,c[2]*k/w)];if(c.mt)r.mt=c.mt;return r};
export const bake=f=>{const b=B.bake;B.bake=true;f();B.bake=b};
export const at=(F,k='hero',s=F.L/2)=>{const q=F.at(s,0);B.sel(q[0],q[1],k)};
// a wall with its own piece of baked light: points of its foot line, lowest and highest level
export function wall(P,y0,y1,res=.75,k0=EP,k1=EP){const F=new Frame(P,k0,k1);F.R=B.rect(F.L,y1-y0,res);F.R.y0=y0;F.R.pts=F.p;return F}
export const bare=P=>{const F=new Frame(P,EP,EP);F.R=null;return F};
// ---- openings: {c,w,y0,sp,y1}: half width w, sill y0, spring sp; y1 = crown (round if sp+w)
export const arch=(c,w,y0,y1,o={})=>({c,w,y0,y1,sp:o.flat?y1:o.sp??y1-w,round:!o.flat,...o});
const topAt=(o,s)=>{if(!o.round)return o.y1;const t=min(1,abs(s-o.c)/o.w),r=o.y1-o.sp;if(o.point){const R=(o.w*o.w+r*r)/(2*o.w),x=t*o.w+R-o.w;return o.sp+sqrt(max(0,R*R-x*x))}return o.sp+sqrt(max(0,1-t*t))*r};
const N=()=>low?6:12;
const samples=o=>{const n=N(),r=[];if(!o.round)return[o.c-o.w,o.c+o.w];for(let i=0;i<=n;i++)r.push(o.c-cos(PI*i/n)*o.w);return r};
// flat or curved wall with openings left in it. ku: how much finer the stone pattern is laid than the pattern's own size
export function holed(F,s0,s1,h0,h1,d,ops=[],ku=1,ao=1){const X=[s0,s1,...F.breaks(s0,s1)];const O=ops.filter(o=>o.c+o.w>s0&&o.c-o.w<s1);for(const o of O)X.push(...samples(o));
  const xs=[...new Set(X.filter(x=>x>=s0-1e-6&&x<=s1+1e-6).map(x=>+x.toFixed(4)))].sort((a,b)=>a-b);const M=(s,h)=>B.fv(F,s,h,d,0,0,1,s*ku,h*ku,ao);
  for(let i=1;i<xs.length;i++){const a=xs[i-1],b=xs[i];if(b-a<.0015)continue;const m=(a+b)/2,L=O.filter(o=>m>o.c-o.w&&m<o.c+o.w).sort((p,q)=>p.y0-q.y0);let ya=h0,yb=h0;
    const q=(a0,b0,a1,b1)=>{if(a1-a0<.002&&b1-b0<.002)return;const v=[M(a,a0),M(b,b0),M(b,b1),M(a,a1)];B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])};
    for(const o of L){q(ya,yb,max(h0,o.y0),max(h0,o.y0));ya=min(h1,topAt(o,a));yb=min(h1,topAt(o,b))}q(ya,yb,h1,h1)}}
// the sides, sill and head of an opening, from d back to d-dep
export function sides(F,o,d,dep,sill=1){const{c,w,y0,sp}=o,a=c-w,z=c+w,e=d-dep;B.q(F,[a,y0,e],[a,y0,d],[a,sp,d],[a,sp,e],[1,0,0],'s',[.5,.9,.9,.5]);B.q(F,[z,y0,e],[z,y0,d],[z,sp,d],[z,sp,e],[-1,0,0],'s',[.5,.9,.9,.5]);if(sill)B.q(F,[a,y0,d],[z,y0,d],[z,y0,e],[a,y0,e],[0,1,0],'t',[1,1,.6,.6]);
  const X=samples(o);for(let i=1;i<X.length;i++){const p=[X[i-1],topAt(o,X[i-1])],q=[X[i],topAt(o,X[i])],m=(X[i-1]+X[i])/2,nx=o.round?(c-m)/w:0,ny=-sqrt(max(.02,1-nx*nx));B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],q[1],e],[p[0],p[1],e],[nx,ny,0],'t',[.7,.7,.4,.4])}}
// the whole face of an opening as one flat piece (glass, or a dark hole)
export function fill(F,o,d,c,m=MAT.PLAIN){set(m,c);const X=samples(o);for(let i=1;i<X.length;i++){const a=X[i-1],b=X[i];B.q(F,[a,o.y0,d],[b,o.y0,d],[b,topAt(o,b),d],[a,topAt(o,a),d],[0,0,1])}}
let SD=7;const seed=()=>SD=(SD*29+41)&255;
export const pane=(F,o,d,t=1,c=GLAZ)=>glass(B,F,o.c-o.w,o.c+o.w,o.y0,o.y1,d,t,seed(),c,o.round?{arch:o.y1-o.sp}:{});
// a band of cut stones bent round an arch, each its own tone, standing from d to d+x
export function ring(F,c,y,r0,r1,d,x,n,o={}){const a0=o.a0||0,a1=o.a1??PI,R=rng(o.seed||((c*7+y*13)|0)+3),g=low?0:.010,key=o.key;if(low)n=min(n,6);const col=o.col||PALE,KY=o.ky||1;
  for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n+g/r1,u=a0+(a1-a0)*(i+1)/n-g/r1,mid=(t+u)/2,k=key&&i===(n-1)/2;set(MAT.STUCCO,mul(col,.92+.14*R(),.99+.03*R()));const rr=k?r1+key:r1,dx=x+(k?.03:0),P=(v,r,h)=>[c+cos(v)*r,y+sin(v)*r*KY,h];const m2=low?1:max(1,Math.round((u-t)*r1/.35));
    for(let j=0;j<m2;j++){const a=t+(u-t)*j/m2,b=t+(u-t)*(j+1)/m2,m=(a+b)/2;B.q(F,P(a,r0,d+dx),P(b,r0,d+dx),P(b,rr,d+dx),P(a,rr,d+dx),[0,0,1]);B.q(F,P(a,rr,d),P(b,rr,d),P(b,rr,d+dx),P(a,rr,d+dx),[cos(m),sin(m),0],'s',[.7,.7,1,1]);if(o.inner)B.q(F,P(a,r0,d),P(b,r0,d),P(b,r0,d+dx),P(a,r0,d+dx),[-cos(m),-sin(m),0],'s',[.5,.5,.8,.8])}
    if(!low)for(const[a,s]of[[t,-1],[u,1]])B.q(F,P(a,r0,d),P(a,rr,d),P(a,rr,d+dx),P(a,r0,d+dx),[-sin(a)*s,cos(a)*s,0],'s',[.5,.5,.8,.8])}}
// cut blocks up one upright edge: s the edge, e which way the wall lies (+1 to the right), lengths a and b turn about
export function quoins(F,s,e,y0,y1,d,o={}){const{a=.34,b=.56,h=.33,x=.018,col=PALE,sd=1}=o;if(y1-y0<.1)return;if(low){set(MAT.ASHLAR,mul(col,.97));const w=(a+b)/2;B.panel(F,min(s,s+e*w),max(s,s+e*w),y0,y1,d+x);return}
  const R=rng(Math.floor(abs(s*31+y0*7)*3)+sd),n=max(1,Math.round((y1-y0)/h)),q=(y1-y0)/n;for(let i=0;i<n;i++){const w=(i&1?a:b)*(.9+.2*R()),u=min(s,s+e*w),v=max(s,s+e*w),yy=y0+i*q;set(MAT.STUCCO,mul(col,.88+.17*R(),.985+.04*R()));if(yy<24&&!o.flat)B.box(F,u,v,yy+.006,yy+q-.006,d-.01,d+x+.014*R(),e>0?'frtb':'fltb');else B.panel(F,u,v,yy+.005,yy+q-.005,d+x)}}
// where no rubble may lie: boxes [s0,s1,h0,h1], half discs {c,y,r}, or only inside {inC,y,r,w}
export const clear=(F,k)=>(F.keep??=[]).push(k);
function free(K,s0,s1,y0,y1){let I=[[s0,s1]];const cut=(a,b)=>{const r=[];for(const[p,q]of I){if(b<=p||a>=q){r.push([p,q]);continue}if(a-p>.05)r.push([p,a]);if(q-b>.05)r.push([b,q])}I=r};
  for(const k of K){if(k.length){if(y1>k[2]+.02&&y0<k[3]-.02)cut(k[0],k[1])}else if(k.inC!=null){const y=max(0,y1-k.y),w=y<k.r?sqrt(k.r*k.r-y*y):0;cut(-1e3,k.inC-w);cut(k.inC+w,1e3)}else{const y=max(0,y0-k.y);if(y1>k.y&&y<k.r){const w=sqrt(k.r*k.r-y*y);cut(k.c-w,k.c+w)}}}return I}
// rag rubble: stones of every size laid in rough courses, each a small pillow of its own colour standing out of the mortar
export function rubble(F,s0,s1,h0,h1,d,o={}){if(low)return;const{z:z0=1,pal=RAG,x=.038,K=F.keep||[],sq=0,tone=1,warm=1,hi=h0>=19.9}=o,z=z0*(hi?1.44:1.27),R=rng((o.sd||1)*977+Math.floor(abs(s0*17+h0*5)));let y=h0;B.flag=0;B.m=MAT.STUCCO;const j=sq?.008:.03;
  while(y<h1-.05){let q=(sq?.16+.1*R():.14+.2*R())*z;if(y+q>h1-.09)q=h1-y;const cp=F.at((s0+s1)/2,0);for(const[a,b]of free(K,s0,s1,y,y+q)){let s=a;while(s<b-.03){let w=q*(sq?1.1+1.3*R():hi?.85+1.15*R():1.05+1.35*R());if(s+w>b-.1*z)w=b-s;const sub=!sq&&q>.25*z&&R()<.22;const C=sub?2:1;for(let t=0;t<C;t++)stone(F,s,s+w,y+q*t/C,y+q*(t+1)/C,d,x*(sq?.35:.55+.8*R()),j,pal[Math.floor(R()*pal.length*.9999)],(.84+.28*R())*tone,warm,R,sq?1:hi?2:0);s+=w}}y+=q}}
// one stone: an uneven six-sided outline with its belly off centre, so that no two catch the light alike
function stone(F,a,b,y0,y1,d,x,j,c,k,w,R,sq){const g=sq===1?.006:.014,hj=sq===2?2.6:0,e=sq?.022:.014,r=()=>(R()-.5)*2*j,V=(s,h,z,ns,nh,ao)=>B.fv(F,s,h,d+z,ns,nh,.82,s*1.7,h*1.7,ao);B.c=mul(c,k,w);a+=g;b-=g;y0+=g;y1-=g;const H=y1-y0,i=sq?0:min(.2*(b-a),.4*H)*(.2+1.1*R()),i2=sq?0:min(.2*(b-a),.4*H)*(.2+1.1*R()),m=y0+H*(.3+.4*R()),m2=y0+H*(.3+.4*R()),
  L=sq?[V(a+abs(r())*hj,y0+abs(r())*hj,e,-.3,-.3,.6),V(b-abs(r())*hj,y0+abs(r())*hj,e,.3,-.3,.6),V(b-abs(r())*hj,y1-abs(r())*hj,e,.3,.4,.95),V(a+abs(r())*hj,y1-abs(r())*hj,e,-.3,.4,.95)]:[V(a+r()*.4,m,e,-.3,0,.66),V(a+i,y0+r(),e,-.15,-.34,.42),V(b-i2,y0+r(),e,.15,-.34,.42),V(b+r()*.4,m2,e,.3,0,.66),V(b-i2*.8,y1+r(),e,.15,.3,.9),V(a+i*.8,y1+r(),e,-.15,.3,.9)],P=V(a+(b-a)*(.3+.4*R()),y0+H*(.4+.3*R()),x+(sq?.02:0),(R()-.5)*.3,(R()-.4)*.3,1);
  for(let q=0;q<L.length;q++)B.tri(L[q],L[(q+1)%L.length],P)}
// ground of a rubble wall: a pattern of irregular slabs laid half size, mortar-toned where stones will lie on it
export const mortar=(k=1)=>low?set(MAT.YORK,mul([152,145,131],k)):set(MAT.STUCCO,mul([172,158,140],k));
// string course or plinth: simple square-cut band with a sloped top, in separate lengths
export function band(F,s0,s1,y,t,x,d=0,col=PALE){bake(()=>{set(MAT.STUCCO,col);B.mould(F,s0,s1,[[d,y],[d+x,y+.01],[d+x,y+t*.62],[d+.01,y+t]],{m0:0,m1:0})})}
// battlements: wall top at y0 (sills) to y1, thickness t, merlons [[a,b],...]; face at d, standing back to d-t
export function battlements(F,s0,s1,y0,y1,d,t,M,o={}){const{stone=1,cap=.1,skin=mortar}=o,CAP=o.cap2||[134,126,110];for(const[a,b]of M){bake(()=>{at(F,'hero',(a+b)/2);skin(1);B.box(F,a,b,y0-.02,y1-cap,d-t,d,'flr');const G=F;B.q(G,[a,y0,d-t],[b,y0,d-t],[b,y1-cap,d-t],[a,y1-cap,d-t],[0,0,-1]);set(MAT.STUCCO,CAP);const k=.05;B.mould(F,a-k,b+k,low?[[d+k,y1-cap],[d-t*.45,y1+.03],[d-t-k,y1-cap]]:[[d,y1-cap],[d+k,y1-cap],[d+k,y1-cap*.45],[d-t*.45,y1+.03],[d-t-k,y1-cap*.45],[d-t-k,y1-cap]],{m0:0,m1:0})});
    if(stone&&!low){at(F,'hi',(a+b)/2);quoins(F,a,1,y0,y1-cap,d,{a:.24,b:.42,h:.27,flat:1});quoins(F,b,-1,y0,y1-cap,d,{a:.24,b:.42,h:.27,flat:1,sd:3});rubble(F,a+.4,b-.4,y0,y1-cap,d,{z:1.15,K:[],sd:a})}else if(stone&&skin===mortar){for(const[u,v]of[[a,a+.33],[b-.33,b]]){set(MAT.ASHLAR,PALE);B.panel(F,u,v,y0,y1-cap,d+.015)}}}
  // sills between
  const S=[...M].sort((p,q)=>p[0]-q[0]);let s=s0;bake(()=>{at(F,'hero');set(MAT.STUCCO,CAP);for(const[a,b]of[...S,[s1,s1]]){if(a-s>.02)B.mould(F,s,a,[[d,y0-.06],[d+.04,y0-.05],[d+.03,y0],[d-t*.5,y0+.05],[d-t-.03,y0],[d-t-.03,y0-.06]],{m0:0,m1:0});s=max(s,b)}});
  bake(()=>{at(F,'hero');skin(.95);B.q(F,[s0,o.in??y0-1.2,d-t],[s1,o.in??y0-1.2,d-t],[s1,y0,d-t],[s0,y0,d-t],[0,0,-1])})}
export const rod=(x,y,h0,h1,r,n=5)=>B.lathe(x,y,[[r,h0],[r,h1],[0,h1]],n);
// a straight bar between two points of space
export function bar(p,q,r,n=4){const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=hyp(...d)||1,u=abs(d[2]/l)>.9?[1,0,0]:[0,0,1],c=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nz=v=>{const k=hyp(...v)||1;return v.map(x=>x/k)},e=nz(c(d,u)),f=nz(c(d,e)),W=[1/2048,1/2048],V=[p,q].map(o=>Array.from({length:n},(_,i)=>{const t=(i+.5)*2*PI/n,m=[0,1,2].map(k=>e[k]*cos(t)+f[k]*sin(t));return[0,1,2].map(k=>o[k]+m[k]*r).concat(m)}));
  for(let i=0;i<n;i++){const j=(i+1)%n,a=V[0][i],b=V[0][j],g=V[1][j],h=V[1][i],m=nz([a[3]+b[3],a[4]+b[4],a[5]+b[5]]),I=[a,b,g,h].map((v,k)=>B.v(v[0],v[1],v[2],...m,(k===1||k===2)?r*1.6:0,k>1?l:0,...W));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}
// a beam of any four-cornered section: box between two points of the plan, h0..h1
export function beam(a,b,w,h0,h1,f='flrtb'){const l=hyp(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l],F=bare([[a[0]+n[0]*w/2,a[1]+n[1]*w/2],[b[0]+n[0]*w/2,b[1]+n[1]*w/2]]),G=bare([[b[0]-n[0]*w/2,b[1]-n[1]*w/2],[a[0]-n[0]*w/2,a[1]-n[1]*w/2]]);B.box(F,0,l,h0,h1,-w,0,f);B.panel(G,0,l,h0,h1,0)}

// ---- squared ragstone with honey-coloured dressings (the barracks of the 1840s)
export const HON=[164,140,104],HON2=[134,118,94],SLATE=[92,96,104];
export const sqrag=(k=1)=>set(MAT.YORK,mul([144,136,119],k));
export const flat=(c,w,y0,y1,o={})=>({c,w,y0,y1,sp:y1,round:0,...o});
// little cusped head of one light: the corners filled in
function spandrels(F,a,b,y,h,d){const c=(a+b)/2,w=(b-a)/2,n=low?2:4;for(const e of[-1,1]){const K=[c+e*w,y+h];let p=[c+e*w,y];for(let i=1;i<=n;i++){const t=i/n*PI/2,q=[c+e*w*cos(t),y+h*.96*Math.pow(sin(t),.8)];const I=[[...K,d],[...p,d],[...q,d]].map(v=>B.fv(F,v[0],v[1],v[2],0,0,1,v[0],v[1],1));B.tri(I[0],I[1],I[2]);p=q}}}
// window of n lights between stone bars, with a cross bar; o: an opening from flat() or arch()
export function lights(F,o,d=0,c={}){const{n=2,tr=1,dep=.34,col=HON,sur=.2,gl=10,head=1,sill=.14}=c,{c:m,w,y0,y1}=o,g=d-dep,t=.055;at(F,'hero',m);set(MAT.STUCCO,mul(col,.92));if(!low)bake(()=>sides(F,o,d,dep));pane(F,o,low?d+.012:g+.01,gl,[44,46,50]);at(F,low?'hero':'hi',m);set(MAT.STUCCO,col);const L=2*w/n,top=o.round?o.sp:y1;
  if(!low){for(let i=1;i<n;i++)B.box(F,m-w+i*L-t,m-w+i*L+t,y0,o.round?y1-.08:y1,g,g+.15,'flr');for(const e of[-1,1])B.panel(F,min(m+e*w,m+e*(w-.07)),max(m+e*w,m+e*(w-.07)),y0,top,g+.1);const Y=tr?[y0+(top-y0)*(c.ty||.48)]:[];for(const y of Y)B.box(F,m-w,m+w,y-.05,y+.05,g,g+.14,'ftb');if(head)for(let i=0;i<n;i++)for(const y of[top,...(c.cusp2?Y.map(v=>v-.05):[])])spandrels(F,m-w+i*L+t*.8,m-w+(i+1)*L-t*.8,y-min(.26,L*.42),min(.26,L*.42),g+.1)}
  else if(n>1)for(let i=1;i<n;i++)B.panel(F,m-w+i*L-t,m-w+i*L+t,y0,top,g+.1);
  if(sur){at(F,low?'hero':'hi',m);if(low){set(MAT.STUCCO,col);for(const e of[-1,1])B.panel(F,min(m+e*w,m+e*(w+sur)),max(m+e*w,m+e*(w+sur)),y0,top,d+.012)}else for(const e of[-1,1])quoins(F,m+e*w,e,y0-.1,top+(o.round?0:.2),d,{a:sur,b:sur*1.9,h:.36,flat:1,col,x:.014});if(o.round)archRing(F,o,sur,d,col);else{set(MAT.STUCCO,col);B.panel(F,m-w-sur*.4,m+w+sur*.4,y1,y1+.24,d+.02)}}
  if(sill){at(F,'hero',m);set(MAT.STUCCO,mul(col,.98));B.mould(F,m-w-.12,m+w+.12,[[d,y0-sill-.12],[d+.09,y0-sill],[d+.09,y0-sill*.5],[d-dep*.5,y0+.02]],{m0:0,m1:0})}}
export function archRing(F,o,t,d,col,x=.02){const n=low?4:10,X=[];for(let i=0;i<=n;i++){const a=PI*i/n,s=-cos(a);X.push([o.c+s*o.w,topOf(o,o.c+s*o.w),o.c+s*(o.w+t),topOf({...o,w:o.w+t,y1:o.y1+t},o.c+s*(o.w+t))])}set(MAT.STUCCO,col);for(let i=1;i<=n;i++){const p=X[i-1],q=X[i];B.q(F,[p[0],p[1],d+x],[q[0],q[1],d+x],[q[2],q[3],d+x],[p[2],p[3],d+x],[0,0,1])}}
export const topOf=topAt;
// ---- roofs: P four corners run round anticlockwise, the ridge from the middle of side 3-0 to the middle of side 1-2; ends hipped back by i0, i1 (0 = gable), y0 eaves, y1 ridge
export function roof(P,y0,y1,i0,i1,m,c,o={}){{let A=0;P.forEach((p,i)=>{const q=P[(i+1)%4];A+=p[0]*q[1]-q[0]*p[1]});if(A<0){P=[P[1],P[0],P[3],P[2]];[i0,i1]=[i1,i0]}}const{ov=.25}=o,mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],C=mid(mid(P[0],P[1]),mid(P[2],P[3])),Q=P.map(p=>{const l=hyp(p[0]-C[0],p[1]-C[1]);return[p[0]+(p[0]-C[0])/l*ov*1.4,p[1]+(p[1]-C[1])/l*ov*1.4]}),a=mid(Q[3],Q[0]),b=mid(Q[1],Q[2]),l=hyp(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],R0=[a[0]+u[0]*i0,a[1]+u[1]*i0,y1],R1=[b[0]-u[0]*i1,b[1]-u[1]*i1,y1],E=Q.map(q=>[...q,y0]);B.sel(C[0],C[1],'hero');
  const face=(V)=>{const e=V[1].map((v,k)=>v-V[0][k]),f=V[V.length-1].map((v,k)=>v-V[0][k]),g=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],q=hyp(...g)*(g[2]<0?-1:1),n=g.map(v=>v/q),le=hyp(...e),x=e.map(v=>v/le),w=[n[1]*x[2]-n[2]*x[1],n[2]*x[0]-n[0]*x[2],n[0]*x[1]-n[1]*x[0]],I=V.map(p=>{const r=p.map((v,k)=>v-V[0][k]);return B.v(...p,...n,r[0]*x[0]+r[1]*x[1]+r[2]*x[2],abs(r[0]*w[0]+r[1]*w[1]+r[2]*w[2]),1/2048,1/2048)});for(let k=2;k<I.length;k++)B.tri(I[0],I[k-1],I[k])};
  set(m,c);face([E[0],E[1],R1,R0]);face([E[2],E[3],R0,R1]);const end=(p,q,r,i)=>{if(i>0){set(m,c);face([p,q,r])}else{const F=bare([p.slice(0,2),q.slice(0,2)]);(o.gable||(()=>set(MAT.BRICK,[150,92,72])))();const I=[[0,y0],[F.L,y0],[F.L/2,y1]].map(v=>B.fv(F,v[0],v[1],-ov,0,0,1,v[0],v[1],1));B.tri(I[0],I[1],I[2])}};end(E[1],E[2],R1,i1);end(E[3],E[0],R0,i0);
  if(!low){set(o.rm||MAT.LEAD,o.rc||[120,122,126]);bar(R0,R1,.09,5);for(const[p,r,i]of[[E[1],R1,i1],[E[2],R1,i1],[E[3],R0,i0],[E[0],R0,i0]])if(i>0)bar(p,r,.07,4)}}
// chimney stack with its pots
export function stack(x,y,w,d,a,y0,y1,pots=4,c=[136,92,74]){c=mul(c,.82);const u=[cos(a),sin(a)],v=[-sin(a),cos(a)],P=(s,t)=>[x+u[0]*s+v[0]*t,y+u[1]*s+v[1]*t],Q=(k)=>[P(-w/2-k,-d/2-k),P(w/2+k,-d/2-k),P(w/2+k,d/2+k),P(-w/2-k,d/2+k)];B.sel(x,y,'hero');const tube=(k,h0,h1)=>{const q=Q(k);for(let i=0;i<4;i++){const F=bare([q[i],q[(i+1)%4]]);B.panel(F,0,F.L,h0,h1,0)}B.poly(q,[],h1,1,ctx.triF)};set(MAT.BRICK,c);tube(0,y0,y1-.35);set(MAT.BRICK,mul(c,.85));tube(.08,y1-.35,y1);if(!low)for(let i=0;i<pots;i++){const p=P((i-(pots-1)/2)*w/pots,0);set(MAT.PLAIN,[178,120,88]);B.lathe(...p,[[.13,y1],[.12,y1+.1],[.1,y1+.5],[.13,y1+.53],[.13,y1+.6],[.08,y1+.6]],7)}}
// white sash window set in brick: gl type, flat or cambered head
export function sashw(F,c,y0,y1,w,o={}){const q=o.arch?arch(c,w,y0,y1,{sp:y1-o.arch}):flat(c,w,y0,y1),dep=.13,W=o.col||[226,224,216];at(F,'hero',c);set(MAT.BRICK,mul(o.brick||[150,100,80],.8));if(!low)sides(F,q,0,dep);pane(F,q,low?.012:-dep+.01,o.gl??0,W);if(!low){at(F,'hi',c);set(MAT.PLAIN,W);B.box(F,c-w,c+w,y0-.1,y0,-.05,.07,'flrtb');for(const e of[-1,1])B.box(F,min(c+e*w,c+e*(w-.09)),max(c+e*w,c+e*(w-.09)),y0,q.sp,-dep,-.03,'flr');if(o.lint){set(MAT.BRICK,o.lint);if(q.round)archRing(F,q,.24,0,o.lint,.008);else B.panel(F,c-w-.1,c+w+.1,y1,y1+.3,.008)}if(o.jamb){set(MAT.BRICK,o.jamb);for(const e of[-1,1])B.panel(F,min(c+e*w,c+e*(w+.24)),max(c+e*w,c+e*(w+.24)),y0,q.sp+(q.round?0:.3),.007)}}return q}
// the plain inner side of a wall top that stands free above a roof
export function inner(a,b,y0,y1,t=.3){const l=hyp(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l*-t,(b[0]-a[0])/l*t],F=bare([[b[0]+n[0],b[1]+n[1]],[a[0]+n[0],a[1]+n[1]]]);at(F);B.panel(F,0,F.L,y0,y1,0);B.box(F,0,F.L,y1-.06,y1,-t,0,'t')}
