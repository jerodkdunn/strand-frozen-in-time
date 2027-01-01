// The people in the streets: sixteen sculpted Londoners (tools/sculpt/crowd_*.py), one file of light meshes for the whole map, each in three finenesses.
// One casting serves many passers-by: skin, hair and every garment are coloured in the shader from the place a person stands at.
const PI=Math.PI,hash=(x,y,k)=>{const s=Math.sin(x*12.9898+y*78.233+k*37.719)*43758.5453;return s-Math.floor(s)};
// how each may be used: w how often, room the clear space it needs about it, tone the range of skin (0 light .. 1 dark), pair stands well in talk,
// f what the clothes are of: 1 jeans, 2 knitted or jersey top, 4 padded nylon, 8 trousers to match the jacket, 16 grey-haired, 32 cloth shoes, 64 skirt, 128 loud sports colours
const WHO={suit:{w:1,tone:[0,.45],f:8},overcoat:{w:1.1,tone:[0,.3],f:16},puffer:{w:1.2,tone:[0,.5],f:5|32},hoodie:{w:1.1,tone:[.55,1],f:3|32},dress:{w:1,tone:[0,.5],f:1|64},hijabi:{w:.7,tone:[.2,.75],f:0},backpacker:{w:1.1,tone:[.25,.6],f:1},
  traveller:{w:.7,room:1.3,tone:[.5,.9],f:0},parent:{w:.45,room:1.9,tone:[.05,.5],f:1|32},oldman:{w:.5,room:.9,tone:[0,.25],f:16},
  phoner:{w:1.3,tone:[0,.5],f:1|32},talker:{w:1,pair:1,tone:[0,.25],f:0},listener:{w:1.1,pair:1,tone:[.6,1],f:0},courier:{w:.4,room:1,tone:[.05,.7],f:32|128},wheelchair:{w:.28,room:1.2,tone:[0,.45],f:3|32},waiting:{w:1,pair:1,tone:[.05,.4],f:1|32}};
const WALK=['suit','overcoat','puffer','hoodie','dress','hijabi','backpacker','traveller','parent','oldman'],STAND=['phoner','talker','listener','courier','wheelchair','waiting'];
let FILE,READY,NIL;
async function read(LOW){
  const n=LOW||window.EMBED?'crowd-lo':'crowd',E=window.EMBED,get=f=>fetch('./'+f+(window.BUILD?'?v='+BUILD:'')).then(r=>{if(!r.ok)throw new Error(r.status+' '+f);return r.blob()});
  // some hosts will not serve .bin: then the same bytes come as base64 text
  const b=E&&E[n+'.bin']?E[n+'.bin']:await get(n+'.bin').catch(()=>get(n+'.txt').then(t=>t.text()).then(t=>new Blob([Uint8Array.from(atob(t),c=>c.charCodeAt(0))]))),u=new Uint8Array(await b.arrayBuffer()),hl=new DataView(u.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(u.subarray(4,4+hl)));
  const d=new Uint8Array(await new Response(new Blob([u.subarray(4+hl)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()),out={};let o=0;
  for(const q of H){await new Promise(r=>setTimeout(r,0));const f=WALK.concat(STAND).indexOf(q.n);out[q.n]=q.l.map(m=>{
    const ops=d.subarray(o,o+=m.o),ext=d.subarray(o,o+=m.e),pl=[];for(let i=0;i<12;i++)pl.push(d.subarray(o,o+=m.v));
    // triangles first: every one leans on an edge lately used
    const T=m.t*3,idx=m.v>65535?new Uint32Array(T):new Uint16Array(T),pr=new Int32Array(m.v*3),ef=[],vf=[];let n=0,x=0,t=0;
    const num=()=>{let r=0,s=0,c;do{c=ext[x++];r|=(c&127)<<s;s+=7}while(c&128);return r},see=v=>{const i=vf.indexOf(v);if(i>=0)vf.splice(i,1);vf.unshift(v);if(vf.length>14)vf.pop()};
    for(const op of ops){const i=op>>4,l=op&15;if(i<15){const[a,b,e]=ef[i];let c;if(!l){c=n++;pr[c*3]=a;pr[c*3+1]=b;pr[c*3+2]=e}else c=l<15?vf[l-1]:n-num();idx[t]=b;idx[t+1]=a;idx[t+2]=c;ef.splice(i,1);see(c);ef.unshift([a,c,b],[c,b,a])}
      else{for(let j=0;j<3;j++){const r=num();let c;if(!r){c=n++;pr.fill(c-1,c*3,c*3+3)}else c=n-r;idx[t+j]=c;see(c)}const a=idx[t],b=idx[t+1],c=idx[t+2];ef.unshift([a,b,c],[b,c,a],[c,a,b])}
      if(ef.length>15)ef.length=15;t+=3}
    const P=new Int16Array(m.v*4),N=new Int8Array(m.v*4),C=new Uint8Array(m.v*4),M=new Uint8Array(m.v*4),A=new Int32Array(m.v*8),G=pl[11],R=(1<<m.b-1)-1;
    for(let i=0;i<m.v;i++){const a=pr[i*3],b=pr[i*3+1],e=pr[i*3+2],k=i*8;for(let j=0;j<8;j++){let z=pl[j][i]|(j<3?pl[8+j][i]<<8:0);z=z&1?-(z+1>>1):z>>1;A[k+j]=z+(a<0?0:j<3?(a===b?A[a*8+j]:A[a*8+j]+A[b*8+j]-A[e*8+j]):A[a*8+j]+A[b*8+j]>>1)}if(a>=0)G[i]^=G[a];
      for(let j=0;j<3;j++)P[i*4+j]=A[k+j];let X=(A[k+3]-R)/R,Y=(A[k+4]-R)/R;const Z=1-Math.abs(X)-Math.abs(Y);if(Z<0){const t=X;X=(1-Math.abs(Y))*(t<0?-1:1);Y=(1-Math.abs(t))*(Y<0?-1:1)}const L=127/Math.hypot(X,Y,Z);N[i*4]=X*L;N[i*4+1]=Y*L;N[i*4+2]=Z*L;
      C[i*4]=128;C[i*4+1]=A[k+6]*17;C[i*4+2]=A[k+7]*17;C[i*4+3]=A[k+5]*255/63;M[i*4]=4;M[i*4+1]=G[i];M[i*4+2]=f;M[i*4+3]=WHO[q.n].f}
    return{idx,P,N,C,M,q:m.q}})}
  return out}
function shape(THREE,m,name){if(m.g)return m.g;const g=m.g=new THREE.BufferGeometry(),A=(a,z,n)=>new THREE.BufferAttribute(a,z,n),P=new Float32Array(m.P.length/4*3);for(let i=0,j=0;i<m.P.length;i+=4){P[j++]=m.P[i]*m.q;P[j++]=m.P[i+1]*m.q;P[j++]=m.P[i+2]*m.q}
  g.setAttribute('position',A(P,3));g.setAttribute('normal',A(m.N,4,true));g.setAttribute('aCol',A(m.C,4,true));g.setAttribute('aMat',A(m.M,4,true));g.setAttribute('aUv',A(new Uint8Array(P.length/3*4),4,true));g.setIndex(A(m.idx,1));g.name=name;return g}
// settled when the people have come (or failed to)
export const arrived=()=>FILE||Promise.resolve();
export function crowd({THREE,O,GH,mat,LOW,put}){
  const L=O.person,set=[],near=new Map(),key=(x,y)=>Math.floor(x/10)*65536+Math.floor(y/10),about=(x,y)=>{const o=[];for(let a=-10;a<11;a+=10)for(let b=-10;b<11;b+=10){const l=near.get(key(x+a,y+b));if(l)o.push(...l)}return o};
  if(!L.length)return{lod(){}};
  const M=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),V=new THREE.Vector3(),S=new THREE.Vector3();
  for(const p of L){const e={x:p[0],y:p[1],p,gap:1e9};(near.get(key(...p))||near.set(key(...p),[]).get(key(...p))).push(e);set.push(e)}
  for(const e of set)for(const o of about(e.x,e.y))if(o!==e)e.gap=Math.min(e.gap,Math.hypot(o.x-e.x,o.y-e.y));
  // who is who: drawn by lot from the place itself, never the same as anyone within nine metres if it can be helped
  const kinds={};for(const e of set){const[x,y,hd,s,k]=e.p,near_=about(x,y).filter(o=>o.k&&Math.hypot(o.x-x,o.y-y)<9).map(o=>o.k);
    const C=(k>4?STAND:WALK).filter(n=>(WHO[n].room||0)<e.gap&&!(k>4&&e.gap<1&&!WHO[n].pair)).map((n,i)=>[n,Math.pow(hash(x,y,11+i*3),1/WHO[n].w)-(near_.includes(n)?1:0)]).sort((a,b)=>b[1]-a[1]);e.k=C[0][0];
    const r=WHO[e.k].tone,z=GH(x,y);e.z=z;q.setFromAxisAngle(Y,-hd*PI/180);S.setScalar((s||1)*(.965+.07*hash(x,y,5)));e.m=new Float32Array(M.compose(V.set(x,z,-y),q,S).toArray());e.c=[r[0]+(r[1]-r[0])*hash(x,y,2),hash(x,y,3),hash(x,y,4)];(kinds[e.k]??=[]).push(e)}
  // distances in metres to which each fineness serves
  const R=LOW?[10,30,62]:[14,45,240],ALL=[];let on=0,px=1e9,py=0,pz=0,pq=0;
  NIL??=(()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(3),3));return g})();
  for(const k in kinds)for(let lv=0;lv<3;lv++){const n=kinds[k].length,o=new THREE.InstancedMesh(NIL,mat,n);o.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3);o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);o.instanceColor.setUsage(THREE.DynamicDrawUsage);o.matrixAutoUpdate=false;o.count=0;o.visible=false;o.userData.cast=true;o.userData.far=o.userData.near=0;put(o);ALL.push({o,k,lv})}
  // the shapes come after the street is laid out; until then nobody is about
  const start=F=>{for(const{o,k,lv}of ALL)if(F[k])o.geometry=shape(THREE,F[k][lv],'crowd-'+k+lv);on=1;px=1e9};
  if(READY)start(READY);else(FILE??=read(LOW).then(F=>READY=F).catch(e=>{console.warn('crowd',e);return null})).then(F=>F&&start(F));
  return{count:set.length,kinds,lod(w,qq=1){if(!on)return;const x=w.x,y=-w.z;
    if(Math.hypot(x-px,y-py,w.y-pz)>1||Math.abs(qq-pq)>.08){px=x;py=y;pz=w.y;pq=qq;const f=Math.max(.6,qq);
      for(const e of set){const d=Math.hypot(e.x-x,e.y-y,e.z+1-w.y);e.l=d<R[0]*f?0:d<R[1]*f?1:d<R[2]*qq?2:3}
      for(const{o,k,lv}of ALL){let n=0;const a=o.instanceMatrix.array,c=o.instanceColor.array;for(const e of kinds[k])if(e.l===lv){a.set(e.m,n*16);c.set(e.c,n*3);n++}if(n||o.count){o.count=n;for(const[b,z]of[[o.instanceMatrix,16],[o.instanceColor,3]]){b.clearUpdateRanges();b.addUpdateRange(0,n*z);b.needsUpdate=true}if(n)o.computeBoundingSphere()}}}
    for(const{o}of ALL)o.visible=o.count>0}}}

// ---- colouring. vM: 4, garment, figure, what the clothes are of; vS: skin tone and two lots; vC.g blush and lips (on the eye the iris), vC.b brows and stubble (on the eye the pupil)
export const CROWD_G=`
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 coatC(float t){int i=int(t*20.);return i<4?vec3(.017,.021,.036):i<8?vec3(.014,.014,.015):i<10?vec3(.075,.077,.080):i<12?vec3(.25,.165,.090):i<14?vec3(.058,.062,.036):i<15?vec3(.17,.165,.155):i<16?vec3(.055,.034,.022):i<17?vec3(.20,.022,.024):i<18?vec3(.030,.070,.13):i<19?vec3(.34,.30,.24):vec3(.020,.065,.050);}
vec3 legC(float t,int f){if((f&1)>0)return t<.35?vec3(.022,.032,.062):t<.6?vec3(.060,.092,.155):t<.8?vec3(.013,.013,.015):t<.9?vec3(.15,.20,.28):vec3(.055,.057,.060);return t<.4?vec3(.016,.017,.020):t<.65?vec3(.060,.062,.068):t<.82?vec3(.020,.025,.044):vec3(.20,.16,.11);}
vec3 loudC(float t){int i=int(t*10.);return i<2?vec3(.36,.040,.030):i<4?vec3(.42,.20,.025):i<5?vec3(.030,.16,.20):i<6?vec3(.13,.035,.12):i<7?vec3(.45,.43,.38):i<8?vec3(.045,.11,.055):i<9?vec3(.33,.12,.15):vec3(.06,.10,.24);}
`;
export const CROWD_F=`{int g=vM.y,f=vM.w;float t=vS.x,A=vS.y,B=vS.z,C=fract(A*7.13+B*3.71),D=fract(A*3.37+B*11.9),px=length(fwidth(p)),nr=smoothstep(.006,.0015,px);rough=.85;
    vec3 hc=(f&16)>0?mix(vec3(.16,.155,.15),vec3(.46,.45,.43),A):t>.5?vec3(.010,.008,.007):A<.34?vec3(.014,.010,.008):A<.62?vec3(.048,.027,.015):A<.80?vec3(.10,.056,.026):A<.90?vec3(.24,.155,.075):A<.95?vec3(.13,.043,.016):vec3(.13,.125,.12);
    float an=atan(p.x,p.z);
    if(g==0){a=t<.5?mix(vec3(.60,.375,.285),vec3(.40,.225,.145),t*2.):mix(vec3(.40,.225,.145),vec3(.085,.042,.027),t*2.-1.);float l=vC.g,h=vC.b;a*=mix(vec3(1),vec3(.93,.58,.56),l);a=mix(a,hc*1.15,h);a*=.95+.10*n2(p.xy*70.+p.z*40.);rough=.62;}
    else if(g==1){float s=n2(vec2(an*46.+3.*n2(p.xy*9.),p.y*16.)),s2=n2(vec2(an*130.,p.y*22.+A*9.));a=hc*mix(1.,mix(.45+.75*s+.45*s2,.80+.22*s+.16*s2,smoothstep(.03,.25,hc.r)),smoothstep(.02,.004,px));rough=.6;}
    else if(g==2){a=(f&128)>0?loudC(C):coatC(B);if((f&8)>0)a=C<.45?vec3(.018,.023,.042):C<.75?vec3(.060,.062,.066):C<.9?vec3(.014):vec3(.10,.085,.065);if((f&2)>0)a=mix(a,coatC(C),step(.5,D));
      if((f&2)>0)a*=1.-.22*nr*(.5+.5*sin(p.y*2200.))*(.6+.4*sin(an*900.));else if((f&4)>0){rough=.52;a*=1.05;}else a*=1.-.28*nr*(h21(floor(vec2(p.x+p.z,p.y)*620.))-.35);}
    else if(g==3){vec3 b=(f&64)>0?(C<.6?coatC(D):loudC(D)):legC(C,f);if((f&8)>0)b=C<.45?vec3(.018,.023,.042):C<.75?vec3(.060,.062,.066):C<.9?vec3(.014):vec3(.10,.085,.065);a=b;
      if((f&65)==1){float w=n2(p.xy*vec2(9.,5.)+7.*B);a*=.82+.42*w*smoothstep(1.05,.55,p.y);a*=1.+.22*nr*sin((p.x+p.z)*2600.+p.y*2600.);}else a*=1.-.22*nr*(h21(floor(vec2(p.x+p.z,p.y)*700.))-.4);}
    else if(g==4){a=(f&32)>0?(A<.50?vec3(.56,.55,.53):A<.84?vec3(.020):A<.93?vec3(.24,.20,.15):loudC(D)*.35):(A<.6?vec3(.014,.012,.011):vec3(.070,.034,.018));rough=(f&32)>0?.7:.42;}
    else if(g==5){a=D<.35?vec3(.020,.021,.024):D<.55?vec3(.13,.065,.030):D<.7?vec3(.060,.075,.055):D<.85?vec3(.045,.050,.065):loudC(A);rough=.6;if(vM.z==9)a=coatC(fract(B*3.3))*.9;if(vM.z==13)a=A<.5?vec3(.03,.33,.28):vec3(.016);}
    else if(g==6){a=C<.45?vec3(.60,.60,.58):C<.7?vec3(.34,.42,.55):C<.8?vec3(.50,.42,.44):C<.9?vec3(.05,.055,.07):vec3(.26,.27,.28);if(vM.z==0&&D>.6)a*=1.-.35*smoothstep(.005,.001,px)*step(.6,fract(p.x*90.));}
    else if(g==7){a=C<.3?coatC(D):loudC(D);if(vM.z==5)a=D<.3?vec3(.020,.020,.022):D<.5?vec3(.33,.26,.21):D<.65?vec3(.27,.14,.14):D<.8?vec3(.16,.17,.19):vec3(.10,.13,.10);if(vM.z==4)a*=1.-.3*step(.5,fract(p.y*26.))*step(.45,A);if(vM.z==1||vM.z==11)a*=1.-.30*nr*(.5+.5*sin((p.y+p.x*.6)*1500.))*step(.3,h21(floor(p.xy*300.)));if(vM.z==13)a=A<.6?vec3(.50):vec3(.02);}
    else if(g==8){a=(f&32)>0?(A<.75?vec3(.58,.57,.55):vec3(.03)):vec3(.014);}
    else if(g==9){float i=vC.g,u=vC.b;a=mix(vec3(.43,.40,.37)*(.55+.45*vA),t<.35&&B<.45?vec3(.10,.15,.19):t<.35&&B<.6?vec3(.11,.11,.05):vec3(.055,.028,.013),smoothstep(.25,.75,i));a*=1.-.96*smoothstep(.3,.7,u);rough=.15;}
    else if(g==10){a=vM.z==9?vec3(.055,.022,.011):vec3(.32,.33,.34);rough=vM.z==9?.5:.3;}
    else if(g==11){a=vec3(.014,.014,.016);}
    else{a=vec3(.014);rough=.5;}
    N=normalize(N-uSun*max(dot(N,uSun),0.)*.999*(1.-smoothstep(.05,.42,vA)));}`;          // deep folds are finer than the shadow map: what the sky cannot see the sun does not light either
