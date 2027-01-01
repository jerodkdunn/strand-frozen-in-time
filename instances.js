// Instanced street contents. Geometry is built in local space (x right, y forward, h up) with the same Builder.
import{Builder,MAT,Frame,rng}from'./builder.js?v=a9f69add';
import{fleet}from'./vehicles.js?v=a9f69add';
import{crowd}from'./crowd.js?v=a9f69add';
import{sculpt,stamp,human,cap,ell,rbox}from'./sdf.js?v=a9f69add';
const K={PLAIN:0,CAB:1,BUS:2,CAR:3,PERSON:4,METAL:5,EM:6,PHONE:7,WOOD:8,LEAF:9,SHELTER:10,BARK:12,STOP:13};
function local(fn){const B=new Builder();B.sel(0,0,'p');B.flag=0;B.m=K.PLAIN;B.c=[128,128,128];fn(B);return B.M}
const bx=(B,x,y,h,w,l,H,ao=1)=>{const F=new Frame([[x-w/2,y-l/2],[x+w/2,y-l/2]]);B.box(F,0,w,h,h+H,-l,0,'flrtb',ao);B.q(F,[0,h,-l],[w,h,-l],[w,h+H,-l],[0,h+H,-l],[0,0,-1])};
let LQ=false,LEAF=null,GEO=null;const PG={},once=(k,f)=>{if(!PG[k]){const v=PG[k]=f();for(const q of Array.isArray(v)?v:[v])q.name=k}return PG[k]};
function rounded(B,cx,cy,cz,w,l,h,r,seg=4,taper=null){if(LQ)seg=Math.min(seg,2); // rounded box centred, smooth normals
  const hw=[w/2,l/2,h/2],g=a=>{const o=[];for(let i=0;i<=seg;i++){const t=i/seg*Math.PI/4;o.push(-hw[a]+r-r*Math.tan(Math.PI/4-t))}const p=o.map(v=>-v).reverse();return o.concat(p)};
  for(let a=0;a<3;a++)for(const s of[-1,1]){const u=(a+1)%3,v=(a+2)%3,gu=g(u),gv=g(v),id=[];for(const q of gv)for(const p of gu){const P=[0,0,0];P[a]=s*hw[a];P[u]=p;P[v]=q;const c=P.map((x,i)=>Math.max(-hw[i]+r,Math.min(hw[i]-r,x))),n=P.map((x,i)=>x-c[i]),L=Math.hypot(...n)||1,N=n.map(x=>x/L),O=c.map((x,i)=>x+N[i]*r);if(taper)taper(O);id.push(B.v(cx+O[0],cy+O[1],cz+O[2],N[0],N[1],N[2],0,0,0,0,1))}
    const m=gu.length;for(let j=0;j<gv.length-1;j++)for(let i=0;i<m-1;i++){const A=id[j*m+i],b=id[j*m+i+1],C=id[(j+1)*m+i+1],D=id[(j+1)*m+i];s>0?(B.tri(A,b,C),B.tri(A,C,D)):(B.tri(A,C,b),B.tri(A,D,C))}}}

const G={
  lampStreet:()=>local(B=>{B.m=K.METAL;B.c=[34,44,40];B.lathe(0,0,[[.2,0],[.2,.25],[.14,.35],[.13,1.1],[.17,1.15],[.17,1.25],[.085,1.4],[.07,6.4],[.1,6.45],[.05,6.6],[.05,7.0]],10);for(const s of[-1,1]){const F=new Frame([[0,0],[s*1.0,0]]);const pts=[[0,6.5],[s*.3,6.95],[s*.65,7.12],[s*.95,7.1]];for(let i=0;i<3;i++){const a=pts[i],b=pts[i+1],d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d),n=[-d[1]/l*.03,d[0]/l*.03];for(const y of[-.03,.03]){const q=[[a[0]-n[0],a[1]-n[1]],[b[0]-n[0],b[1]-n[1]],[b[0]+n[0],b[1]+n[1]],[a[0]+n[0],a[1]+n[1]]].map(p=>B.v(p[0],y,p[1],0,Math.sign(y),0,0,0,0,0,1));B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}
      B.m=K.METAL;B.c=[34,44,40];B.lathe(s*.95,0,[[.03,7.25],[.24,7.12],[.3,7.0],[.29,6.95]],10);B.m=K.EM;B.c=[255,226,180];B.lathe(s*.95,0,[[.27,6.95],[.25,6.8],[.15,6.66],[0,6.62]].reverse(),10);B.m=K.METAL;B.c=[34,44,40]}}),
  lampHeritage:()=>local(B=>{B.m=K.METAL;B.c=[26,28,30];B.lathe(0,0,[[.3,0],[.3,.2],[.2,.3],[.18,.8],[.22,.86],[.12,1.0],[.09,1.2],[.075,3.9],[.13,4.0],[.06,4.1],[.05,4.4],[.16,4.5]],10);const F=new Frame([[-.4,0],[.4,0]]);B.box(F,0,.8,3.9,3.95,-.02,.02,'flrtb');B.m=K.EM;B.c=[255,214,150];B.lathe(0,0,[[.14,4.5],[.24,5.1],[.24,5.12]],6);B.m=K.METAL;B.c=[26,28,30];B.lathe(0,0,[[.27,5.1],[.27,5.14],[.13,5.36],[.06,5.42],[.05,5.6],[0,5.62]],6)}),
  bollard:()=>local(B=>{B.m=K.METAL;B.c=[24,25,27];B.lathe(0,0,[[.13,0],[.13,.1],[.09,.16],[.075,.72],[.1,.76],[.1,.8],[.075,.84],[.09,.92],[.06,1.0],[0,1.02]],10);B.c=[206,202,190];B.lathe(0,0,[[.078,.6],[.078,.68]],10)}),
  bench:()=>local(B=>{B.m=K.WOOD;B.c=[120,88,58];for(let i=0;i<5;i++)bx(B,0,-.18+i*.1,.44,1.8,.08,.035);for(let i=0;i<4;i++)bx(B,0,-.27-i*.02,.56+i*.11,1.8,.03,.085);B.m=K.METAL;B.c=[30,32,32];for(const x of[-.82,.82]){bx(B,x,.2,0,.06,.06,.64);bx(B,x,-.24,0,.06,.06,.95);bx(B,x,0,.62,.07,.52,.05)}}),
  signal:()=>local(B=>{B.m=K.METAL;B.c=[30,31,33];B.lathe(0,0,[[.09,0],[.075,.2],[.057,.25],[.057,3.6],[0,3.62]],8);rounded(B,0,.16,2.95,.3,.24,.95,.05,2);B.c=[20,21,22];bx(B,0,.12,2.4,.44,.02,1.1);const c=[[255,40,26],[70,44,8],[8,50,30]];for(let i=0;i<3;i++){B.m=i?K.PLAIN:K.EM;B.c=c[i];const id=[],z=3.24-i*.29,o=B.v(0,.293,z,0,1,0,0,0,0,0,1);for(let k=0;k<=12;k++){const a=k*Math.PI/6;id.push(B.v(Math.cos(a)*.095,.292,z+Math.sin(a)*.095,0,1,0,0,0,0,0,1))}for(let k=0;k<12;k++){B.tri(o,id[k+1],id[k])}B.m=K.METAL;B.c=[22,23,24];bx(B,0,.35,z+.1,.24,.14,.015)}B.c=[214,180,30];bx(B,0,.1,1.05,.12,.1,.2)}),
  post:()=>local(B=>{B.m=K.METAL;B.c=[190,26,24];B.lathe(0,0,[[.27,.18],[.24,.24],[.24,1.42],[.28,1.45],[.28,1.5],[.2,1.6],[.06,1.66],[0,1.66]],20);B.c=[16,16,18];B.lathe(0,0,[[.28,0],[.28,.18],[.24,.19]],20);bx(B,0,.225,1.28,.24,.05,.04);B.c=[230,228,220];bx(B,0,.232,1.0,.13,.03,.17)}),
  bin:()=>local(B=>{B.m=K.METAL;B.c=[30,32,34];B.lathe(0,0,[[.26,0],[.28,.05],[.28,.95],[.3,1.0],[.24,1.12],[0,1.16]],14)}),
  phone:()=>local(B=>{B.m=K.PHONE;B.c=[186,22,22];bx(B,0,0,.12,.86,.86,2.1);B.m=K.METAL;B.c=[150,20,20];bx(B,0,0,0,.92,.92,.13);B.c=[186,22,22];bx(B,0,0,2.2,.94,.94,.2);B.lathe(0,0,[[.66,2.4],[.6,2.48],[.36,2.56],[0,2.6]],4,{a0:Math.PI/4,a1:Math.PI*2.25});B.m=K.EM;B.c=[250,240,214];for(const[y,s]of[[.472,1],[-.472,-1]]){const F=new Frame(s<0?[[-.36,y],[.36,y]]:[[.36,y],[-.36,y]]);B.panel(F,0,.72,2.25,2.36)}}),
  // bus shelter: dark frame, thin curved-edge roof, red perch seat, a poster case at one end; the stop itself stands clear on its own post with the flag across the pavement
  shelter:()=>local(B=>{B.m=K.METAL;B.c=[46,48,50];for(const x of[-1.9,0,1.9])bx(B,x,-.6,0,.07,.07,2.5);rounded(B,0,0,2.56,4.2,1.5,.1,.045,2);B.c=[150,154,156];bx(B,0,.74,2.5,4.1,.03,.13);B.c=[46,48,50];for(const h of[.2,2.36])bx(B,0,-.6,h,3.8,.05,.05);B.c=[178,30,30];bx(B,0,-.42,.56,3.2,.26,.045);B.c=[46,48,50];for(const x of[-1.2,0,1.2])bx(B,x,-.5,.4,.05,.2,.17);
    bx(B,1.95,-.05,.34,.16,1.24,2.06);B.m=K.STOP;B.c=[200,200,200];bx(B,1.95,-.05,.46,.18,1.1,1.8);
    B.m=K.METAL;B.c=[120,124,126];B.lathe(-2.7,.62,[[.11,0],[.11,.03],[.04,.06],[.04,3.06],[.045,3.07],[.0,3.1]],LQ?6:10);bx(B,-2.7,.36,2.26,.03,.5,.78);B.c=[60,62,64];bx(B,-2.7,.62,1.2,.1,.34,.62);B.m=K.STOP;B.c=[200,200,200];bx(B,-2.7,.36,2.28,.04,.46,.74);bx(B,-2.7,.62,1.23,.12,.29,.56)}),
  shelterGlass:()=>local(B=>{B.m=K.SHELTER;B.c=[190,205,205];for(const F of[new Frame([[-1.87,-.6],[1.87,-.6]]),new Frame([[1.87,-.6],[-1.87,-.6]])])B.panel(F,0,3.74,.26,2.35)}),
  planter:()=>local(B=>{B.m=K.PLAIN;B.c=[166,160,150];rounded(B,0,0,.28,2.6,5.4,.56,.12,2);B.c=[62,54,44];bx(B,0,0,.5,2.4,5.2,.08)}),
  shrub:()=>local(B=>{B.m=K.LEAF;const r=rng(4);for(let i=0;i<170;i++){const a=r()*6.283,x=(r()-.5)*2.3,y=(r()-.5)*5.1,hh=.62+.5*r()*(1-Math.abs(x)*.4)+.25*Math.sin(y*2.3+1),s=.24+r()*.16,ty=(r()-.2)*.9,c=Math.cos(a),q=Math.sin(a);B.c=[[92,112,58],[116,124,66],[76,102,60],[104,108,72]][Math.floor(r()*4)];const id=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>B.v(x+c*u*s-q*v*s*ty,y+q*u*s+c*v*s*ty,hh+v*s*Math.sqrt(1-Math.min(.9,ty*ty)),x*.3-q*.4,y*.05+c*.4,.85,(u+1)/2,(v+1)/2,0,0,.55+.45*(v+1)/2));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}}),

  pigeon:()=>local(B=>{const m=sculpt([ell([0,.12,0],[.055,.06,.12]),cap([0,.16,.09],[0,.22,.12],.035,.028),ell([0,.235,.13],[.026,.028,.034]),cap([0,.12,-.1],[0,.10,-.22],.035,.02),cap([.025,.06,0],[.025,.0,.01],.008),cap([-.025,.06,0],[-.025,0,.01],.008)],.022,.03,(c,x,y,z)=>y>.17?[60,72,74]:z<-.12?[52,54,60]:[126,130,138]);B.m=K.PLAIN;stamp(B,m,0,0,0,0,1)}),
  flyer:()=>local(B=>{const m=sculpt([ell([0,0,0],[.05,.05,.13]),ell([0,.03,.14],[.027,.027,.035]),cap([0,0,-.1],[0,0,-.24],.03,.05)],.026,.03,()=>[120,124,132]);B.m=K.PLAIN;stamp(B,m,0,0,0,0,1);B.c=[132,136,144];B.raw=1;for(const s of[-1,1]){const q=[[0,.08,.02],[s*.2,.07,.14],[s*.36,-.03,.22],[s*.16,-.1,.09],[0,-.07,.01]].map(p=>B.v(p[0],p[1],p[2],-s*.4,0,.9,0,0,0,0,1));for(let i=1;i<4;i++){B.tri(q[0],q[i],q[i+1]);B.tri(q[0],q[i+1],q[i])}}})
};
// London plane: a trunk with a root flare, recursive limbs, and sprigs of leaves whose normals follow the clump and the crown they belong to
function tree(seed,LOW){
  const r=rng(seed*31+5),B=new Builder(),L=new Builder();B.sel(0,0,'p');L.sel(0,0,'p');B.m=K.BARK;B.c=[122,114,96];const tips=[];
  const limb=(p,d,l,ra,dep)=>{const n=dep===0?(LOW?5:9):dep===1?(LOW?3:5):3,sg=dep===0?(LOW?8:12):dep===1?(LOW?5:8):4;let q=[...p],rows=[],D=[...d];const ts=dep===0&&!LOW?[0,.03,.08,.16,.28,.43,.58,.73,.87,1]:dep===0?[0,.05,.16,.42,.72,1]:Array.from({length:n+1},(_,i)=>i/n);
    for(let i=0;i<=n;i++){const t=ts[i],rr=ra*(1-.42*t)*(dep===0?1+.75*Math.exp(-t*l/.28):1);const N=Math.abs(D[2])>.9?[1,0,0]:[0,0,1];let u=[D[1]*N[2]-D[2]*N[1],D[2]*N[0]-D[0]*N[2],D[0]*N[1]-D[1]*N[0]];const ul=Math.hypot(...u);u=u.map(v=>v/ul);const v=[D[1]*u[2]-D[2]*u[1],D[2]*u[0]-D[0]*u[2],D[0]*u[1]-D[1]*u[0]];const row=[];
      for(let k=0;k<=sg;k++){const a=k*2*Math.PI/sg,c=Math.cos(a),s=Math.sin(a),nn=[0,1,2].map(j=>u[j]*c+v[j]*s),f=dep===0?rr*(1+(.16*Math.exp(-t*l/.45)+.05)*Math.sin(a*(3+seed%2)+seed*2+t*1.5)):rr;row.push(B.v(q[0]+nn[0]*f,q[1]+nn[1]*f,q[2]+nn[2]*f,nn[0],nn[1],nn[2],k/sg,q[2],0,0,dep===0?.85:.7-dep*.06))}rows.push(row);
      if(i<n){if(dep>=1&&i>0)tips.push([...q,dep]);const dt=ts[i+1]-t;q=q.map((x,j)=>x+D[j]*l*dt);const wb=dep===0?.14:.3;D=D.map((x,j)=>x+(r()-.5)*wb+(j===2?(dep===0?.02:.07):0));const m=Math.hypot(...D);D=D.map(x=>x/m)}}
    for(let j=0;j<n;j++)for(let k=0;k<sg;k++){B.tri(rows[j][k],rows[j][k+1],rows[j+1][k+1]);B.tri(rows[j][k],rows[j+1][k+1],rows[j+1][k])}
    if(dep<(LOW?2:3)){const c=dep===0?5:3;for(let i=0;i<c;i++){const a=i*2*Math.PI/c+r()*1.2,sp=dep===0?.75:.7,nd=[D[0]*.7+Math.cos(a)*sp,D[1]*.7+Math.sin(a)*sp,D[2]*.75+.12+r()*.2],m=Math.hypot(...nd);limb(q,nd.map(x=>x/m),l*(dep===0?.62:.68)*(.8+r()*.4),ra*(dep===0?.44:.5),dep+1)}}else tips.push([...q,dep]);if(dep>=1)tips.push([...q,dep])};
  limb([0,0,-.15],[0,0,1],4.7,.27,0);
  let cx=0,cy=0,cz=0;for(const t of tips){cx+=t[0]/tips.length;cy+=t[1]/tips.length;cz+=t[2]/tips.length}
  const g3=()=>(r()+r()+r()-1.5)*.9,want=LOW?340:1050;
  for(let i=0;i<want;i++){const t=tips[Math.floor(r()*tips.length)],s=(LOW?.72:.5)*(.75+r()*.55),off=(v=>{const m=Math.hypot(...v),k=m>1.25?1.25/m:1;return v.map(x=>x*k)})([g3()*1.15,g3()*1.15,g3()*.9+.1]),c=[t[0]+off[0],t[1]+off[1],t[2]+off[2]];const o=[c[0]-cx,c[1]-cy,(c[2]-cz)*1.1],ol=Math.hypot(...o)||1,fl=Math.hypot(...off)||1;
    // the clump's own roundness first, the crown's second
    const n0=[0,1,2].map(j=>o[j]/ol*.75+off[j]/fl*.55);
    // sprigs hang outwards and a little down
    let u=[o[0]/ol+(r()-.5)*1.3,o[1]/ol+(r()-.5)*1.3,(r()-.62)*1.1],w=[r()-.5,r()-.5,(r()-.5)*.6];const un=Math.hypot(...u);u=u.map(v=>v/un);const dt=u[0]*w[0]+u[1]*w[1]+u[2]*w[2];w=w.map((v,j)=>v-u[j]*dt);const wn=Math.hypot(...w);w=w.map(v=>v/wn);
    L.m=K.LEAF;const g=.82+r()*.32,y=r(),dep=Math.min(1,ol/4.4),inn=Math.min(1,fl/1.1),hi=Math.max(0,Math.min(1,.5+off[2]*.45));L.c=[(LOW?112:106)*g*(1+y*.16),(LOW?152:146)*g,70*g*(1-y*.15)];const A=.3+.7*dep*(.5+.28*inn+.22*hi),q4=Math.floor(r()*4),U0=(q4&1)*.5,V0=(q4>>1)*.5,fx=r()<.5;
    const id=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const P=[0,1,2].map(j=>c[j]+(w[j]*a+u[j]*b)*s-(j===2&&b>0?s*.18:0));const n=[0,1,2].map(j=>n0[j]+(P[j]-c[j])*.45+(j===2?.22:0)),nl=Math.hypot(...n);return L.v(...P,n[0]/nl,n[1]/nl,n[2]/nl,U0+.5*(.01+.98*((fx?-a:a)+1)/2),V0+.5*(.01+.98*(b+1)/2),0,0,A)});L.tri(id[0],id[1],id[2]);L.tri(id[0],id[2],id[3])}
  return[B.M,L.M]
}
// four sprigs of plane leaves, each a twig with its leaves set out along it: inner ones darker, a few turned to show their pale undersides
function leafTex(THREE){const Z=1024,H=Z/2,c=document.createElement('canvas');c.width=c.height=Z;const x=c.getContext('2d'),r=rng(3);
  const P=[[0,-1],[.13,-.62],[.2,-.5],[.42,-.62],[.78,-.68],[.62,-.38],[.6,-.16],[.98,.14],[.66,.2],[.44,.34],[.42,.62],[.18,.5],[0,.56]],leaf=(px,py,a,s,g,y)=>{x.save();x.translate(px,py);x.rotate(a);x.scale(.72+r()*.3,1);x.fillStyle=`rgb(${Math.min(255,g*(.96+y*.14))|0},${g|0},${g*(.9-y*.1)|0})`;x.beginPath();P.forEach((p,k)=>k?x.lineTo(p[0]*s,p[1]*s):x.moveTo(p[0]*s,p[1]*s));for(let k=P.length-2;k>0;k--)x.lineTo(-P[k][0]*s,P[k][1]*s);x.closePath();x.fill();
    x.strokeStyle=`rgba(${g*.55|0},${g*.6|0},${g*.4|0},.5)`;x.lineWidth=Math.max(1,s*.035);x.beginPath();x.moveTo(0,s*.55);x.lineTo(0,-s*.85);for(const e of[-1,1]){x.moveTo(0,s*.35);x.lineTo(e*s*.62,-s*.52);x.moveTo(0,s*.38);x.lineTo(e*s*.8,s*.13)}x.stroke();x.restore()};
  for(let q=0;q<4;q++){x.save();x.beginPath();x.rect((q&1)*H,(q>>1)*H,H,H);x.clip();x.translate((q&1)*H+H/2,(q>>1)*H+H);
    const L=[],tw=[[0,-10,-1.57,H*.86]];for(const e of[-1,1]){tw.push([0,-H*(.2+r()*.1),-1.57+e*(.75+r()*.25),H*.42]);tw.push([0,-H*(.45+r()*.1),-1.57+e*(.65+r()*.3),H*.36])}
    x.strokeStyle='rgb(92,84,60)';for(const[a,b,d,l]of tw){const ex=a+Math.cos(d)*l,ey=b+Math.sin(d)*l;x.lineWidth=5;x.beginPath();x.moveTo(a,b);x.lineTo(ex,ey);x.stroke();const n=Math.round(l/26);for(let i=1;i<=n;i++){const t=i/n,e=i%2?1:-1,s=H*(.052+.03*r())*(1.12-.35*t),sa=d+e*(.9-.5*t)+(r()-.5)*.5,dd=s*(t>.97?.4:1.05);L.push([a+Math.cos(d)*l*t+Math.cos(sa)*dd,b+Math.sin(d)*l*t+Math.sin(sa)*dd,sa+1.57,s,t])}}
    L.sort(()=>r()-.5);const N=L.length;L.forEach(([a,b,an,s],i)=>{const k=i/N,under=r()<.1;leaf(Math.max(-H/2+s,Math.min(H/2-s,a)),Math.max(-H+s,Math.min(-s*.6,b)),an,s,(under?215:118+k*92+r()*40),r())});x.restore()}
  const t=new THREE.CanvasTexture(c);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4;return t}
export function buildInstances({THREE,scene,G:GG,D,U,mk,S,LOW,blob,blobM}){LQ=LOW;
  U.tLeaf=(LEAF??={value:leafTex(THREE)});
  const mat=mk(S.PROP_V,S.PROP_F),glassy=mk(S.PROP_V,S.PROP_F,{p:{transparent:true,depthWrite:false}}),leaf=mk(S.PROP_V,S.LEAF_F,{side:THREE.DoubleSide,p:LOW?{}:{alphaToCoverage:true}});
  const leafD=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,uniforms:U,side:THREE.DoubleSide,colorWrite:false,vertexShader:`in vec2 aUv;out vec2 vUv;void main(){vUv=aUv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`precision mediump float;uniform sampler2D tLeaf;in vec2 vUv;out vec4 o;void main(){if(texture(tLeaf,vUv).a<.45)discard;o=vec4(1);}`});
  const geo=m=>{const g=new THREE.BufferGeometry(),A=(a,n,z)=>new THREE.BufferAttribute(a,n,z);g.setAttribute('position',A(m.pos.done(),3));g.setAttribute('normal',A(m.nrm.done(),4,true));g.setAttribute('aCol',A(m.col.done(),4,true));g.setAttribute('aUv',A(m.uv.done(),2));g.setAttribute('aMat',A(m.mat.done(),4,true));g.setIndex(A(m.idx.done(),1));return g};
  const O=GG.inst,GH=GG.GH,M4=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),all=[];
  // instances are binned into spatial cells so frustum culling and distance LOD work per cell
  const add=(g,m,list,o={})=>{if(!list.length)return;const cells=new Map(),C=LOW&&!o.own?Math.max(260,(o.cell||0)*2):o.cell||140;for(const p of list){const k=Math.floor(p[0]/C)+','+Math.floor(p[1]/C);(cells.get(k)||cells.set(k,[]).get(k)).push(p)}
    for(const L of cells.values()){const im=new THREE.InstancedMesh(g,m,L.length);L.forEach((p,i)=>{q.setFromAxisAngle(Y,-p[2]*Math.PI/180);const s=p[3]||1;M4.compose(new THREE.Vector3(p[0],GH(p[0],p[1])+(p[5]||0)+(o.dy||0),-p[1]),q,new THREE.Vector3(s,s,s));im.setMatrixAt(i,M4)});im.userData.cast=o.cast!==false;if(o.depth)im.userData.depth=o.depth;im.computeBoundingSphere();im.userData.far=o.far||0;im.userData.near=o.near||0;im.matrixAutoUpdate=false;scene.add(im);all.push(im)}};
  const g=GEO??=Object.fromEntries(Object.keys(G).map(k=>{const q=geo(G[k]());q.name=k;return[k,q]}));
  const far=LOW?90:260;
  {const o={far:LOW?300:1200};add(g.lampStreet,mat,O.lamp.filter(l=>!l[3]).map(l=>[l[0],l[1],l[2],1]),o);add(g.lampHeritage,mat,O.lamp.filter(l=>l[3]).map(l=>[l[0],l[1],l[2],1]),o)}
  for(const k of['bollard','bench','signal','post','bin','phone','planter'])add(g[k],mat,O[k],{far:k==='signal'||k==='phone'?LOW?230:700:far});add(g.shrub,leaf,O.planter,{far,depth:leafD});add(g.shelter,mat,O.shelter,{cast:true});add(g.shelterGlass,glassy,O.shelter,{far:LOW?90:260});
  // buses, cabs, cars and vans: each kind once for the whole piece, drawn finer as you come near
  const veh=fleet({THREE,O,GH,mat,LOW,geo,Builder,put:m=>{scene.add(m);all.push(m)}});
  const folk=crowd({THREE,O,GH,mat,LOW,put:m=>{scene.add(m);all.push(m)}});
  add(g.pigeon,mat,O.pigeon.filter(p=>!p[4]),{far:LOW?40:110});add(g.flyer,mat,O.pigeon.filter(p=>p[4]),{far:LOW?60:150});
  for(let v=0;v<3;v++){const L=O.tree.filter(t=>t[4]===v).map(t=>[t[0],t[1],t[2],t[3]*.98]);const[a,b]=once('t'+v,()=>tree(v+1,LOW).map(geo));const D0=LOW?0:120;
    if(LOW){add(a,mat,L,{far:110,cell:60});add(b,leaf,L,{depth:leafD,far:110,cell:60});add(blob,blobM,L.map(t=>[t[0],t[1],t[2],t[3]*4.6,0,3.2*t[3]]),{near:110,cell:60,cast:false})}
    else{const[c,d]=once('u'+v,()=>tree(v+1,true).map(geo));add(a,mat,L,{far:D0,cell:70});add(b,leaf,L,{depth:leafD,far:D0,cell:70});add(c,mat,L,{near:D0,cell:70,cast:false});add(d,leaf,L,{near:D0,cell:70,depth:leafD,cast:false})}}
  // droplets hanging in the air above the fountains
  if(ctxF(GG).length){const P=[],r=rng(12);for(const[x,y,h,J]of ctxF(GG))for(let i=0;i<(LOW?1700:6000);i++){let px,py,pz,s;const k=r();if(k<.42){const a=r()*6.283,sp=r()*.55,t=r()*2.0,v0=9.2;px=x+Math.cos(a)*sp*t;py=y+Math.sin(a)*sp*t;pz=h+5.2+v0*.42*t-4.9*t*t*.42;if(pz<h+(Math.hypot(px-x,py-y)<2.4?4.9:2.4))continue;s=.5+r()}
      else if(k<.62&&J){const[u,v,z,du,dv,up,dp]=J[Math.floor(r()*J.length)],t=r(),w=.05+.15*t;px=u+du*t+(r()-.5)*w;py=v+dv*t+(r()-.5)*w;pz=z+up*t-dp*t*t+(r()-.5)*w;if(pz<h+.44)continue;s=.4+r()*.7}    // from the dolphins' mouths: where, which way, how far, rise, drop
      else{const a=r()*6.283,t=r(),lo=r()<.22,R=(lo?1.6:2.42)+.32*t+r()*.08;px=x+Math.cos(a)*R;py=y+Math.sin(a)*R;pz=h+(lo?3.55-1.15*t*t:4.9-2.5*t*t);s=.4+r()*.6}P.push(px,pz,-py,s)}
    const gg=new THREE.BufferGeometry(),a=new THREE.InterleavedBuffer(new Float32Array(P),4);gg.setAttribute('position',new THREE.InterleavedBufferAttribute(a,3,0));gg.setAttribute('aS',new THREE.InterleavedBufferAttribute(a,1,3));const m=mk(S.DROP_V,S.DROP_F,{p:{transparent:true,depthWrite:false}});U.uPx={value:innerHeight};const pt=new THREE.Points(gg,m);pt.frustumCulled=false;pt.renderOrder=5;scene.add(pt)}
  const c=new THREE.Vector3();
  return{all,lod(w,q=1){veh.lod(w,q);folk.lod(w,q);for(const m of all){const F=m.userData.far,N=m.userData.near;if(!F&&!N)continue;c.copy(m.boundingSphere.center);const d=c.distanceTo(w)-m.boundingSphere.radius*.6;m.visible=(!N||d>=N*q)&&(!F||d<F*(N?1:q))}if(U.uPx)U.uPx.value=innerHeight},shadowMode(on){if(on)for(const m of all)m.visible=m.userData.cast}}
}
const ctxF=GG=>GG.fount||[];
