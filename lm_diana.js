// The Diana, Princess of Wales Memorial Fountain (Kathryn Gustafson and Neil Porter, 2004): a closed stream of Cornish granite laid on its slope south of the Serpentine.
// The two edges are the surveyed ones; how the bed changes round the ring is read from photographs. a is the bearing from the middle of the ring, u runs across the stone from the outer edge.
import{MAT,rng}from'./builder.js?v=bfe8897f';
const C=[-3389,-573.5],PI=Math.PI,D2=PI/180;
const OUT=[-3382.9,-539.4,-3380,-541,-3375.9,-543.3,-3371.3,-546.9,-3367.8,-550.7,-3365.7,-553.9,-3364.1,-558.4,-3363.6,-561.6,-3363.3,-566.2,-3363.5,-574.6,-3364.7,-580,-3366.8,-588,-3369,-593.7,-3371.3,-598.7,-3374.8,-605.1,-3378.4,-609.6,-3380.6,-611.4,-3382.8,-613,-3385.4,-613.8,-3388.2,-614.1,-3390.3,-613.8,-3392.7,-613,-3395.4,-611.4,-3399.7,-607.4,-3402.3,-603.7,-3406,-597.8,-3408,-594.2,-3410.7,-587.6,-3413,-580.2,-3414.4,-570.8,-3414.8,-563.6,-3414.5,-555.5,-3413.7,-549.4,-3412.7,-544.8,-3411.3,-540.9,-3409.4,-538,-3407.8,-536,-3406.2,-534.9,-3404,-533.9,-3401.4,-533.4,-3397.7,-533.7,-3393.4,-534.9,-3389,-536.4];
const INN=[-3409.9,-552,-3410.9,-554.8,-3411.8,-559.6,-3412.3,-565.7,-3412.1,-570.5,-3411.2,-577.4,-3410.4,-581.7,-3408.6,-587.6,-3404.9,-595,-3402.2,-599.7,-3399.7,-603.2,-3397.3,-606.1,-3394.3,-608.3,-3391.8,-609.8,-3389,-610.7,-3386.9,-610.6,-3384.8,-610.1,-3382.6,-609,-3380.4,-607.5,-3378.1,-605.2,-3376,-602.5,-3373.4,-598.4,-3371.2,-594.1,-3369.4,-588.8,-3367.9,-583.7,-3366.8,-579.6,-3366.4,-575.5,-3366,-570.3,-3366.1,-565.3,-3366.8,-560.8,-3367.7,-557.5,-3369.3,-554,-3371.7,-550.6,-3374.6,-547.7,-3380.1,-544.3,-3384,-542.2,-3386.6,-541.3,-3390.7,-540.3,-3394,-539.9,-3397.4,-540.1,-3400.3,-540.7,-3403.5,-542.2,-3405.7,-544,-3407.3,-546.3,-3409.1,-549.7];
const brg=(x,y)=>(Math.atan2(x-C[0],y-C[1])/D2+360)%360;
const edge=P=>{const n=P.length/2,q=i=>[P[(i%n)*2],P[(i%n)*2+1]];return a=>{const dx=Math.sin(a*D2),dy=Math.cos(a*D2);let best=0;for(let i=0;i<n;i++){const A=q(i),B=q(i+1),ex=B[0]-A[0],ey=B[1]-A[1],ax=A[0]-C[0],ay=A[1]-C[1],d=dx*ey-dy*ex;if(Math.abs(d)<1e-9)continue;const t=(ax*ey-ay*ex)/d,s=(ax*dy-ay*dx)/d;if(t>0&&s>=-1e-6&&s<=1.000001)best=Math.max(best,t)}return best}};
const ro=edge(OUT),ri=edge(INN);
// bearing: height of the outer rim over the path, of the inner edge over the lawn, where the stream runs across the stone, half its width, its depth, how rough its bed, and how far the outer bank slopes (0 a wall, 1 a long slide)
const KEY=[[0,.42,.07,.52,.34,.13,0,0],[35,.44,.05,.56,.2,.09,.012,.6],[62,.43,.03,.53,.12,.08,.022,1],[90,.3,.03,.44,.11,.1,.025,.8],[112,.24,.03,.38,.11,.13,.01,.5],[132,.24,.05,.38,.18,.14,0,.3],[146,.27,.06,.43,.22,.15,0,.25],[155,.31,.12,.38,.18,.19,0,0],[168,.38,.3,.44,.24,.22,0,0],[185,.42,.38,.5,.3,.2,0,0],[218,.44,.34,.5,.3,.18,0,0],[238,.43,.12,.5,.33,.07,.03,.1],[275,.4,.06,.52,.35,.06,.03,.1],[300,.34,.04,.5,.26,.12,.015,.3],[330,.36,.05,.52,.32,.13,0,0],[360,.42,.07,.52,.34,.13,0,0]];
const key=a=>{let i=0;while(i<KEY.length-2&&a>KEY[i+1][0])i++;const A=KEY[i],B=KEY[i+1],t=(a-A[0])/(B[0]-A[0]),s=t*t*(3-2*t);return A.map((v,k)=>v+(B[k]-v)*s)};
// where the paths cross into the middle: bearing and half width in metres
const X=[[brg(-3369.7,-593.2),1.55],[brg(-3383.2,-541),1.5]];
const cross=(a,r)=>{let k=0;for(const[b,w]of X){const d=Math.abs((a-b+540)%360-180)*D2*r;k=Math.max(k,d<w?1:d<w+.12?1-(d-w)/.12:0)}return k};
const inside=(x,y,m=0)=>{const a=brg(x,y),r=Math.hypot(x-C[0],y-C[1]);return r>ri(a)-m&&r<ro(a)+m};
export function plan(c){const{D,inst:I}=c;
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],2.6));D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const k of['person','bench','bin','lamp'])if(I?.[k])I[k]=I[k].filter(q=>!inside(q[0],q[1],.5))}
export function build(ctx){const{B,raw}=ctx,low=B.low;B.R=null;B.ao=1;B.emis=0;B.flag=0;B.bake=false;
  const at=(a,r)=>[C[0]+Math.sin(a*D2)*r,C[1]+Math.cos(a*D2)*r],set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f};
  // stations about every 1.3 m (3.4 m in the headset), closer at the two crossings
  const A=[];{const st=low?2.6:.95;let a=0;while(a<360){A.push(a);a+=st/(ro(a)*D2)}for(const[b,w]of X){const e=w/(ro(b)*D2),g=(w+.12)/(ro(b)*D2);for(let i=A.length-1;i>=0;i--)if(Math.abs((A[i]-b+540)%360-180)<g+.6)A.splice(i,1);A.push(b-g,b-e,b+e,b+g)}A.sort((p,q)=>p-q)}
  const n=A.length,sm=(f,a)=>{let s=0;for(let k=-3;k<=3;k++)s+=f((a+k*2.2+360)%360);return s/7},rn=rng(11);
  const S=A.map(a=>{const R=ro(a),r=ri(a),w=R-r,k=key(a),x=cross(a,R),go=sm(b=>raw(...at(b,ro(b)+.6)),a),gi=sm(b=>raw(...at(b,ri(b)-.6)),a),f=1-x;
    let zo=go+k[1]*f+.05,zi=gi+k[2]*f+.05;const zw=Math.min(zo,zi)-.05-(k[5]*.35),fl=zw-k[5]*.65,sl=k[7],c=k[3]+.055*sl*Math.sin(a*D2*19),h=k[4],P=(u,z)=>{const p=at(a,R-u*w);return[p[0],p[1],z]},top=u=>zo+(zi-zo)*Math.min(1,Math.max(0,u)),m=k[6],j=()=>(rn()-.5)*m*2;
    const mix=(u,z)=>P(u,z*f+top(u)*x);
    // one smooth line across the stone: rounded outer lip, rim, the hollow of the stream, and the long shore that runs out into the lawn
    const B1=Math.max(.13,c-h-.05-.1*(c-h)),B0=B1+(.24-B1)*sl,sh=Math.min(zi,fl+k[5]+.06),e=c+h;
    const L=low?[[.01/w,zo-.03,1],[.09/w,zo+.01,1],[B0,zo-.03],[c-h+.03,fl+.015],[c,fl],[e-.03,fl+.015],[e+.06,sh+(zi-sh)*.3],[1-.05/w,zi,1]]:
      [[.02/w,zo-.1,1],[0,zo-.05,1],[.02/w,zo-.015,1],[.07/w,zo+.008,1],[.13/w,zo+.012,1],[B0*.6+.05,zo-.005],[B0,zo-.03],[B0+.04+(c-h-B0-.04)*.5*sl,zo-.03-(zo-fl)*(.3+.2*sl)],[c-h,fl+(zo-fl)*(.22-.06*sl)],[c-h+.05,fl+.012],[c-h*.5,fl-.008+j()],[c,fl-.014+j()],[c+h*.5,fl-.008+j()],[e-.05,fl+.012],[e,fl+.05],[e+.05,sh],[e+(1-e)*.35,sh+(zi-sh)*.42],[e+(1-e)*.7,sh+(zi-sh)*.8],[1-.12/w,zi-.002,1],[1-.04/w,zi-.008,1],[1,zi-.06,1]];
    const line=L.map(([u,z,r])=>r?P(u,z):mix(u,z));
    return{a,x,w,R,zw,c,h,pool:k[4]>.2&&(a>160&&a<232||a<32||a>318),line,wet:L.map(q=>Math.max(0,1-Math.abs(q[0]-c)/(h+.03))>.02?1:0),face:[P(.13/w,go-.55),low?P(.02/w,zo-.06):P(.03/w,zo-.1)],inn:[line.at(-1),P(1,gi-.5)],rim:[P(.1/w,zo+.014),mix(B0,zo-.028)],beach:[mix(e+.05,sh+.003),P(1-.06/w,zi)],
      wat:[mix(c-h-.01,zw),mix(c+h+.03,zw)],path:[P(.06/w,go+.045),P(-1.35/w,raw(...at(a,R+1.35))+.05),P(-3.9/w,raw(...at(a,R+3.9))+.03)]}});
  const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],nor=(p,q,r)=>{const u=sub(q,p),v=sub(r,p),m=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...m)||1;return m.map(z=>z/l)};
  let run=0;const len=[0];for(let i=0;i<n;i++){const p=at(A[i],S[i].R),q=at(A[(i+1)%n],S[(i+1)%n].R);run+=Math.hypot(p[0]-q[0],p[1]-q[1]);len.push(run)}
  const strip=(name,ao,flat)=>{for(let i=0;i<n;i++){const s=S[i],t=S[(i+1)%n],a=s[name],b=t[name];B.sel(a[0][0],a[0][1],'hero');for(let k=0;k<a.length-1;k++){let m=flat||nor(a[k],b[k],a[k+1]);if(name==='face'||name==='lip'&&k===0){const o=Math.sin(s.a*D2)*m[0]+Math.cos(s.a*D2)*m[1];if(o<0)m=m.map(z=>-z)}else if(name==='inn'&&k===1){const o=Math.sin(s.a*D2)*m[0]+Math.cos(s.a*D2)*m[1];if(o>0)m=m.map(z=>-z)}else if(m[2]<0)m=m.map(z=>-z);
        const v=(p,u,w)=>B.v(p[0],p[1],p[2],m[0],m[1],m[2],u,w,1/2048,1/2048,ao),L=len[i],M=len[i+1],q=[v(a[k],L,k*.5),v(b[k],M,k*.5),v(b[k+1],M,k*.5+.5),v(a[k+1],L,k*.5+.5)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}};
  const G=[146,148,144],WT=[112,118,115];B.bake=true;set(MAT.GRANITE,G);strip('face',.92);
  // the worked surface, shaded smoothly in both directions
  {const m=S[0].line.length,UP=(()=>{const q=S[0].line,k=low?3:10;return nor([0,0,0],sub(S[1].line[k],S[n-1].line[k]),sub(q[k+1],q[k-1]))[2]<0?-1:1})(),N=S.map((s,i)=>s.line.map((p,k)=>{const a=S[(i+n-1)%n].line[k],b=S[(i+1)%n].line[k],c=s.line[Math.max(0,k-1)],d=s.line[Math.min(m-1,k+1)],v=nor([0,0,0],sub(b,a),sub(d,c));return v.map(z=>z*UP)}));
    for(let i=0;i<n;i++){const s=S[i],t=S[(i+1)%n],j=(i+1)%n;B.sel(s.line[0][0],s.line[0][1],'hero');const row=(q,z,L)=>q.line.map((p,k)=>{const w=q.wet[k]&&q.x<.5;B.c=w?(q.pool?[118,148,138]:WT):G;return B.v(p[0],p[1],p[2],...N[z][k],L,k*.16,1/2048,1/2048,w?.9:1)}),a=row(s,i,len[i]),b=row(t,j,len[i+1]);for(let k=0;k<m-1;k++){B.tri(a[k],b[k],b[k+1]);B.tri(a[k],b[k+1],a[k+1])}}}
  set(MAT.GRANITE,G);strip('inn',.95);B.bake=false;
  set(MAT.ASPHALT,[74,75,74],1);strip('path',1,[0,0,1]);B.flag=0;
  // the water, left out under the crossings
  for(let i=0;i<n;i++){const s=S[i],t=S[(i+1)%n];if(s.x>.9||t.x>.9)continue;B.sel(s.wat[0][0],s.wat[0][1],'clear');set(MAT.PLAIN,[70,96,92],13);const v=p=>B.v(p[0],p[1],p[2],0,0,1,p[0],p[1],1/2048,1/2048,1),q=[v(s.wat[0]),v(t.wat[0]),v(t.wat[1]),v(s.wat[1])];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3]);B.flag=0;B.sel(s.wat[0][0],s.wat[0][1],'hero');
    // white water where the bed is steep or broken
    const steep=Math.abs(s.zw-t.zw)/(len[i+1]-len[i]||1),k=key(s.a)[6],m=low?0:Math.round(k*260+(steep>.045?4:0));set(MAT.PLAIN,[168,175,174]);for(let j=0;j<m;j++){const u=.12+.76*rn(),f=rn()*.6,g=f+.35+rn()*.5,d=.004+.008*rn(),p=(f,u)=>{const a=s.wat.map((z,c)=>z.map((x,y)=>x+(t.wat[c][y]-x)*f));return a[0].map((x,y)=>x+(a[1][y]-x)*u+(y===2?.008:0))},y=[p(f,u),p((f+g)/2,u+d),p(g,u+.01),p((f+g)/2,u-d)].map(z=>B.v(z[0],z[1],z[2],0,0,1,0,0,1/2048,1/2048,1));B.tri(y[0],y[1],y[2]);B.tri(y[0],y[2],y[3])}}
  // joints between the stones, and the dark slots where the stream goes under the paths
  if(!low){set(MAT.PLAIN,[92,94,92]);for(let i=0;i<n;i++){const s=S[i];if(s.x>0&&s.x<1||i%2)continue;B.sel(s.rim[0][0],s.rim[0][1],'hi');const t=[Math.cos(s.a*D2)*.011,-Math.sin(s.a*D2)*.011],o=[Math.sin(s.a*D2)*.004,Math.cos(s.a*D2)*.004];for(const[p,q,up]of[[s.face[0],s.face[1],0],[s.rim[0],s.rim[1],1],[s.beach[0],s.beach[1],1]]){const m=up?[0,0,1]:[Math.sin(s.a*D2),Math.cos(s.a*D2),0],v=(z,g)=>B.v(z[0]+t[0]*g+(up?0:o[0]),z[1]+t[1]*g+(up?0:o[1]),z[2]+(up?.005:0),...m,0,0,1/2048,1/2048,1),y=[v(p,-1),v(p,1),v(q,1),v(q,-1)];B.tri(y[0],y[1],y[2]);B.tri(y[0],y[2],y[3])}}}
  for(const[b,w]of X)for(const g of[-1,1]){const k=key(b),q=(o,u,h)=>{const a=b+g*(w+.12+o)/(ro(b)*D2),R=ro(a),p=at(a,R-u*(R-ri(a)));return[p[0],p[1],h]},s=S.reduce((m,z)=>Math.abs(z.a-b)<Math.abs(m.a-b)?z:m),z=s.rim[0][2]-.02,N=low?4:10;B.sel(...at(b,ro(b)),'hero');set(MAT.PLAIN,[9,10,10]);let last;
    for(let i=0;i<=N;i++){const t=i/N*2-1,u=k[3]+k[4]*1.05*t,d=.34*(1-t*t),y=[q(-.05,u,z),q(d,u,z-.03-d*.1)].map(v=>B.v(...v,0,0,1,0,0,1/2048,1/2048,1));if(last){B.tri(last[0],last[1],y[1]);B.tri(last[0],y[1],y[0])}last=y}}
  // nobody walks on the stone except where the paths cross
  for(let i=0;i<n;i+=low?1:3){const j=Math.min(n,i+(low?1:3)),s=S[i],t=S[j%n];let g=false;for(let k=i;k<=j;k++)if(S[k%n].x>.01)g=true;if(g)continue;for(const r of[ro,ri]){const p=at(s.a,r(s.a)),q=at(t.a,r(t.a));ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])}}
  B.flag=0}
