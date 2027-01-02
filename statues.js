// The carved figures: light meshes whose detail comes back, per pixel, from one grey height picture (made by tools/sculpt).
import*as THREE from'three';
const VS=`in vec2 aU;in float aA;out vec3 vW,vN;out vec2 vU;out float vA,vS;
void main(){mat4 M=modelMatrix;
#ifdef USE_INSTANCING
M=M*instanceMatrix;
#endif
vec4 w=M*vec4(position,1.);vW=w.xyz;vN=mat3(M)*normal;vU=aU;vA=aA;vS=length(M[0].xyz);gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`uniform sampler2D tCv;uniform float uRng,uG0;uniform vec4 uTint,uRec;uniform float uTone,uCav;
in vec3 vW,vN;in vec2 vU;in float vA,vS;out vec4 o;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 Ng=normalize(vN),V=normalize(cameraPosition-vW);
  // surface detail from heights, without tangents: h is +-uRng metres about the light mesh
  vec2 z=vec2(textureSize(tCv,0)),dx=dFdx(vU),dy=dFdy(vU),e=1./z;float rg=2.*uRng*vS,h0=texture(tCv,vU).r;
  float hu=texture(tCv,vU+vec2(e.x,0.)).r-texture(tCv,vU-vec2(e.x,0.)).r,hv=texture(tCv,vU+vec2(0.,e.y)).r-texture(tCv,vU-vec2(0.,e.y)).r;vec2 g=vec2(hu,hv)*.5*z*rg;
  vec3 Px=dFdx(vW),Py=dFdy(vW),r1=cross(Py,Ng),r2=cross(Ng,Px);float D=dot(Px,r1);vec3 G=sign(D)*(dot(g,dx)*r1+dot(g,dy)*r2),N=normalize(abs(D)*Ng-G);
  float cv=clamp(1.+(h0-texture(tCv,vU,3.2).r)*uRng*uCav,.18,1.3);
  float ao=mix(.10,1.,vA)*vA*min(cv,1.1);vec3 lm=glm(vW);lm.r=mix(sqrt(lm.r),1.,clamp((vW.y-uG0-1.)*.10,.30,1.));
  float nl=max(dot(N,uSun),0.),s=nl>0.?shadow(vW,Ng)*mix(1.,min(1.,ao*1.5),.6):0.;vec3 dN=fwidth(N);float rq=min(.35,dot(dN,dN)*.35);
  // rain-washed tops lighten or green, sheltered hollows darken
  float n=.6*n3(vW*vec3(2.1,1.1,2.1))+.4*n3(vW*7.3),up=smoothstep(-.1,.8,N.y)*.7+n*.6-.25;vec3 a=mix(uTint.rgb,uRec.rgb,clamp(up,0.,1.)*uRec.a)*(.82+.36*n);
  vec3 am=lm.r*amb(N)*ao+lm.g*uBnc*.6*ao+lm.b*uLamp*ao;
  if(uTone>.5){a*=mix(.42,1.,smoothstep(.25,.95,min(ao,1.)));a*=mix(1.,.78,smoothstep(.55,.2,n)*.8);o=fin(a*(am+uSunC*nl*s*mix(.6,1.,min(1.,cv)))+specSun(N,V,.75,.03)*s*.5,vW,1.);return;}
  vec3 R=reflect(-V,N);float dn=smoothstep(.10,-.22,R.y);R.y=abs(R.y);float r=sqrt(uTint.a*uTint.a+rq),F=mix(.10,.05,uRec.a)+.55*pow(1.-max(dot(N,V),0.),4.)*(1.-uTint.a);
  vec3 er=mix(env(vW,R,max(r,.3))*mix(.16,1.,smoothstep(.15,.9,lm.r)),(uBnc*.55*mix(.35,1.,lm.g)+amb(vec3(0.,1.,0.))*.22*lm.r),dn);   // polished undersides show the paving, not the sky
  er=mix(vec3(dot(er,vec3(.3,.5,.2))),er,.55)*vec3(1.16,.98,.78)*mix(.55,1.,smoothstep(.012,.045,uTint.r));am=mix(vec3(dot(am,vec3(.3,.5,.2))),am,.6); // metal colours what it mirrors: brown even under a blue sky
  o=fin(a*(am+uSunC*nl*s)+er*F*ao+specSun(N,V,max(r,.24),.16-.10*uRec.a)*s*min(1.,cv),vW,1.);}`;
//            colour, polish            what rain does to the tops, how much
const B1=[.052,.045,.037,.40],B2=[.060,.066,.056,.42],LOOKS={lion:[B1,[.075,.082,.072,.35],0,120],charles:[[.042,.039,.035,.40],[.055,.062,.056,.3],0,220],george:[[.040,.043,.038,.40],[.085,.115,.095,.45],0,220],havelock:[B2,[.10,.14,.115,.5],0,170],napier:[B2,[.10,.14,.115,.5]],mermaid:[[.085,.120,.102,.40],[.20,.29,.245,.7]],capital:[[.040,.040,.036,.5],[.085,.105,.09,.5]],nelson:[[.33,.30,.25,1],[.47,.44,.37,.7],1],armsm:[[.60,.55,.46,1],[.66,.61,.52,.7],1,130],arms0:[[.44,.39,.31,1],[.58,.53,.44,.7],1],eleanor:[[.56,.47,.35,1],[.66,.58,.45,.7],1,45],cavell:[[.68,.66,.61,1],[.80,.78,.73,.5],1,90]};LOOKS.churchill=[[.046,.050,.043,.40],[.075,.092,.078,.4],0,170];LOOKS.lloydgeorge=[[.060,.048,.036,.38],[.085,.080,.062,.4],0,190];LOOKS.palmerston=LOOKS.peel=[[.040,.046,.040,.42],[.085,.120,.098,.5],0,190];LOOKS.women=[[.040,.040,.038,.40],[.070,.074,.066,.4],0,110];LOOKS.triton=[...LOOKS.mermaid,0,240];LOOKS.arms1=LOOKS.arms0;LOOKS.neptune=[[.060,.066,.052,.42],[.12,.15,.12,.5],0,240];LOOKS.robed=[[.60,.57,.50,1],[.70,.67,.60,.6],1,90];LOOKS.sphinx=[B1,[.075,.082,.072,.35],0,120];LOOKS.james=[B1,[.060,.068,.058,.38],0,130];LOOKS.lamp=[[.050,.055,.046,.42],[.12,.14,.11,.5],0,190];LOOKS.genii=[[.40,.37,.31,1],[.55,.51,.44,.7],1,120];LOOKS.lionst=[[.42,.39,.33,1],[.56,.52,.45,.7],1,120];LOOKS.havelock2=[[.060,.066,.052,.42],[.12,.15,.12,.5],0,170];LOOKS.roharms=[[.62,.58,.5,.85],[.4,.37,.31,.9],0,200];LOOKS.mkarms=[[.50,.38,.25,.8],[.30,.21,.13,.85],0,200];LOOKS.peter=[[.62,.40,.10,.3],[.40,.24,.05,.45],0,170];LOOKS.armsg=[[.30,.17,.035,.32],[.03,.025,.018,.5]];for(let i=0;i<4;i++)LOOKS['relief'+i]=[B1,[.075,.082,.072,.35]];
async function read(text){
  const k=text.indexOf('\n'),H=JSON.parse(text.slice(0,k)),raw=Uint8Array.from(atob(text.slice(k+1).trim()),c=>c.charCodeAt(0)),d=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()),out={};let o=0;
  for(const m of H.m){const n=m.v,T=m.t*3,P=[];for(let i=0;i<15;i++){const l=i<13?n:T;P.push(d.subarray(o,o+l));o+=l}
    const idx=n>65535?new Uint32Array(T):new Uint16Array(T);let top=0;for(let i=0;i<T;i++){const q=P[13][i]|P[14][i]<<8;idx[i]=top-q;if(!q)top++}
    const A=new Int32Array(n*8),hi=[8,9,10,-1,-1,-1,11,12];let kn=0;
    for(let i=0;i<T;i++){const v=idx[i];if(v!==kn)continue;const f=i-i%3,e=i%3,a=idx[f+(e+1)%3],b=idx[f+(e+2)%3];
      for(let j=0;j<8;j++){let z=P[j][v]|(hi[j]<0?0:P[hi[j]][v]<<8);z=z&1?-(z+1>>1):z>>1;A[v*8+j]=z+(a<kn&&b<kn?A[a*8+j]+A[b*8+j]>>1:a<kn?A[a*8+j]:b<kn?A[b*8+j]:kn?A[(kn-1)*8+j]:0)}kn++}
    const p=new Float32Array(n*3),r=new Int8Array(n*4),u=new Uint16Array(n*2),a=new Uint8Array(n);
    for(let i=0;i<n;i++){const q=i*8;for(let j=0;j<3;j++)p[i*3+j]=A[q+j]*m.q+m.o[j];let x=(A[q+3]-32)/31,y=(A[q+4]-32)/31;const z=1-Math.abs(x)-Math.abs(y);if(z<0){const t=x;x=(1-Math.abs(y))*(t<0?-1:1);y=(1-Math.abs(t))*(y<0?-1:1)}const l=127/Math.hypot(x,y,z);r[i*4]=x*l;r[i*4+1]=y*l;r[i*4+2]=z*l;a[i]=A[q+5]*17;u[i*2]=A[q+6]/H.w*65535;u[i*2+1]=A[q+7]/H.h*65535}
    const g=new THREE.BufferGeometry(),B=(a,n,z)=>new THREE.BufferAttribute(a,n,z);g.setAttribute('position',B(p,3));g.setAttribute('normal',B(r,4,true));g.setAttribute('aU',B(u,2,true));g.setAttribute('aA',B(a,1,true));g.setIndex(B(idx,1));g.computeBoundingSphere();out[m.n]={g,r:m.r}}
  return out}
// each place: k which, x y on the map, h height, hd degrees clockwise from north it faces, s size
export function matrix(p){const a=p.hd*Math.PI/180,c=Math.cos(a)*p.s,q=Math.sin(a)*p.s;return new THREE.Matrix4().set(-c,0,q,p.x,0,p.s,0,p.h,-q,0,-c,-p.y,0,0,0,1)}
// a figure is drawn only as far off as it can be told from its plinth
export const FIGS=new Set();
export async function statues({text,pic,list,scene,U,mk,LOW,GH}){
  const M=await read(text);pic.generateMipmaps=true;pic.minFilter=THREE.LinearMipmapLinearFilter;pic.anisotropy=LOW?2:8;pic.format=THREE.RedFormat;pic.needsUpdate=true;const by={};for(const p of list)(by[p.k]??=[]).push(p);
  for(const k in by){const m=M[k==='armsg'?'arms0':by[k][0].m||k];if(!m)continue;const L=by[k][0].look||LOOKS[k]||LOOKS.napier,mat=mk(VS,FS);mat.uniforms={...U,tCv:{value:pic},uRng:{value:m.r},uG0:{value:GH?Math.min(...by[k].map(p=>GH(p.x,p.y))):12},uTint:{value:new THREE.Vector4(...L[0])},uRec:{value:new THREE.Vector4(...L[1])},uTone:{value:L[2]||0},uCav:{value:L[3]||440}};
    const n=by[k].length,o=n>1?new THREE.InstancedMesh(m.g,mat,n):new THREE.Mesh(m.g,mat);if(n>1){by[k].forEach((p,i)=>o.setMatrixAt(i,matrix(p)));o.computeBoundingSphere()}else{o.matrixAutoUpdate=false;o.matrix.copy(matrix(by[k][0]))}o.userData.cast=true;{if(!m.g.boundingSphere)m.g.computeBoundingSphere();const e=o.matrix.elements,s=n>1?o.boundingSphere.clone():m.g.boundingSphere.clone().applyMatrix4(o.matrix),r=m.g.boundingSphere.radius*(n>1?1:Math.hypot(e[0],e[1],e[2]));o.userData.view=[s,(LOW?80:260)+r*(LOW?55:150)];FIGS.add(o)}scene.add(o)}
}
