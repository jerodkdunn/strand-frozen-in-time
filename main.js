import{drawLettering,SW,SH}from'./brands.js?v=1631348d';
import*as THREE from'three';
import{generate,heights,inPoly}from'./core.js?v=1631348d';
import{decodeCity,farGround,farTrees,blobGeo}from'./city.js?v=1631348d';
import*as S from'./shaders.js?v=1631348d';
import{buildInstances}from'./instances.js?v=1631348d';
import{statues}from'./statues.js?v=1631348d';
import{ui}from'./ui.js?v=1631348d';
const V3=THREE.Vector3,DEG=Math.PI/180,Q=new URLSearchParams(location.search);
const mobile=/Quest|Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),LOW=Q.has('low')||mobile;
export const tri=(p,h)=>THREE.ShapeUtils.triangulateShape(p.map(q=>new THREE.Vector2(q[0],q[1])),h.map(r=>r.map(q=>new THREE.Vector2(q[0],q[1]))));
const az=(a,e)=>new V3(Math.sin(a*DEG)*Math.cos(e*DEG),Math.sin(e*DEG),-Math.cos(a*DEG)*Math.cos(e*DEG));
export const LOOK={
  sun:{name:'Afternoon sun',mode:0,dir:az(218,31),sunC:[5.0,4.3,3.35],on:1,skyU:[.66,.84,1.18],skyH:[.80,.84,.92],skyD:[.46,.41,.35],bnc:[2.7,2.25,1.7],lamp:[0,0,0],night:0,exp:.75,fog:.00016,fogC:[.62,.70,.82],fogS:[.75,.48,.22],wet:0,bloom:.05},
  grey:{name:'Overcast',mode:1,dir:az(200,48),sunC:[0,0,0],on:0,skyU:[1.12,1.16,1.24],skyH:[.80,.84,.90],skyD:[.34,.34,.33],bnc:[0,0,0],lamp:[.5,.30,.13],night:.32,exp:1.02,fog:.00042,fogC:[.72,.75,.79],fogS:[0,0,0],wet:.75,bloom:.07},
  dusk:{name:'Blue hour',mode:2,dir:az(262,3),sunC:[0,0,0],on:0,skyU:[.085,.125,.30],skyH:[.17,.16,.24],skyD:[.05,.045,.05],bnc:[0,0,0],lamp:[2.6,1.42,.58],night:1,exp:1.5,fog:.00022,fogC:[.095,.115,.20],fogS:[.32,.13,.05],wet:.85,bloom:.16}};
const app=window.STRAND={lows:[],LOOK,ready:false};
const cv=document.getElementById('c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:LOW||!!navigator.xr,powerPreference:'high-performance',alpha:false});
R.outputColorSpace=THREE.LinearSRGBColorSpace;R.toneMapping=THREE.NoToneMapping;R.autoClear=true;R.info.autoReset=false;
R.xr.enabled=true;R.xr.setReferenceSpaceType('local-floor');
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(66,1,.12,9000),rig=new THREE.Group();rig.add(cam);scene.add(rig);scene.matrixWorldAutoUpdate=true;
const U={uSun:{value:new V3()},uSunC:{value:new V3()},uSkyU:{value:new V3()},uSkyH:{value:new V3()},uSkyD:{value:new V3()},uBnc:{value:new V3()},uLamp:{value:new V3()},uFogC:{value:new V3()},uFogS:{value:new V3()},uFog:{value:0},uExp:{value:1},uInline:{value:0},uNight:{value:0},uTime:{value:0},uWet:{value:0},
  tSky:{value:null},tGLM:{value:null},uGB:{value:new THREE.Vector4(-560,-400,1/1060,1/740)},tSh0:{value:null},tSh1:{value:null},uShM0:{value:new THREE.Matrix4()},uShM1:{value:new THREE.Matrix4()},uShT:{value:new THREE.Vector2()},uShOn:{value:1},
  tAlb:{value:null},tNrm:{value:null},uTile:{value:S.TILE},tLM:{value:null},tSign:{value:null},tCls:{value:null},uReg:{value:new THREE.Vector4(-560,-400,500,340)}};
const mk=(vs,fs,o={})=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:vs,fragmentShader:(LOW?'#define LOWQ\n':'')+(o.def||'')+S.LIGHT+fs,uniforms:U,side:o.side??THREE.FrontSide,...o.p});
const M={solid:mk(S.SOLID_V,S.SOLID_F),marks:mk(S.SOLID_V,S.SOLID_F,{p:{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6}}),clear:mk(S.SOLID_V,S.SOLID_F,{side:THREE.DoubleSide,p:{transparent:true,depthWrite:false}}),glass:mk(S.SOLID_V,S.GLASS_F),far:mk(S.SOLID_V,S.FAR_F),city:mk(S.SOLID_V,S.FAR_F,{def:'#define CITY\n'}),sky:mk(S.SKY_V,S.SKY_F,{side:THREE.BackSide,p:{depthWrite:false,depthFunc:THREE.LessEqualDepth}}),fground:mk(S.WV,S.FGROUND_F),water:mk(S.WV,S.WATER_F)};
// ---- fullscreen helper
const fsS=new THREE.Scene(),fsC=new THREE.OrthographicCamera(-1,1,1,-1,0,1),fsM=new THREE.Mesh(new THREE.PlaneGeometry(2,2));fsM.frustumCulled=false;fsS.add(fsM);
function pass(mat,rt,layer=0){const x=R.xr.enabled;R.xr.enabled=false;fsM.material=mat;R.setRenderTarget(rt,layer);R.render(fsS,fsC);R.setRenderTarget(null);R.xr.enabled=x}
const raw=(fs,u)=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:S.FSQ,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
const tick=()=>new Promise(r=>setTimeout(r,0));
const prog=(p,t)=>{const b=document.getElementById('bar');if(b){b.style.width=(p*100)+'%';document.getElementById('lt').textContent=t}};
// ---- textures
async function makeTextures(){
  const n=S.TILE.length,sz=Number(Q.get('tex'))||(LOW?512:1024),opt={format:THREE.RGBAFormat,type:THREE.UnsignedByteType,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,generateMipmaps:true,depthBuffer:false,anisotropy:LOW?4:8};
  const m=raw(S.TEXGEN,{uL:{value:0},uOut:{value:0},uS:{value:1}});
  for(const[k,q]of[['tAlb',0],['tNrm',1]]){const rt=new THREE.WebGLArrayRenderTarget(sz,sz,n,opt);for(let i=0;i<n;i++){m.uniforms.uL.value=i;m.uniforms.uOut.value=q;m.uniforms.uS.value=S.TILE[i];rt.texture.generateMipmaps=i===n-1;pass(m,rt,i);if(i%3===2)await tick()}U[k].value=rt.texture}
}
const skyRT={};
function makeSky(k){if(!skyRT[k]){const w=Number(Q.get('sky'))||(LOW?1536:3072);const rt=new THREE.WebGLRenderTarget(w,w/2,{type:THREE.HalfFloatType,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,generateMipmaps:true,depthBuffer:false});pass(raw(S.SKYGEN,{uSun:{value:LOOK[k].dir},uMode:{value:LOOK[k].mode}}),rt);skyRT[k]=rt}U.tSky.value=skyRT[k].texture}
function signAtlas(list){const t=new THREE.DataTexture(drawLettering(list),SW,SH,THREE.RedFormat,THREE.UnsignedByteType);t.unpackAlignment=1;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=8;t.needsUpdate=true;return t}
const flat=(r,g,b)=>{const t=new THREE.DataTexture(new Uint8Array([r,g,b,255]),1,1);t.needsUpdate=true;return t};
async function tex(u,o={}){try{const b=await getBlob(u);const im=await createImageBitmap(b,{imageOrientation:o.flip===false?'none':'flipY',colorSpaceConversion:'none',premultiplyAlpha:'none'});if(o.cpu)o.cpu(im);const t=new THREE.Texture(im);t.flipY=false;t.generateMipmaps=!!o.mip;t.minFilter=o.mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t}catch(e){console.warn('missing',u,e.message);return null}}
const EMB=window.EMBED;async function getBlob(u){if(EMB&&EMB[u])return EMB[u];const r=await fetch('./'+u+(window.BUILD?'?v='+BUILD:''));if(!r.ok)throw new Error(r.status+' '+u);return r.blob()}
// ---- geometry upload
const groups={hglass:[],ground:[],marks:[],base:[],mid:[],hi:[],glass:[],lo:[],hero:[]};
function upload(m){if(Array.isArray(m)){if(m.length===1)m=m[0];else{const cat=f=>{const p=m.map(q=>q[f].done()),r=new p[0].constructor(p.reduce((s,a)=>s+a.length,0));let o=0,v=0;p.forEach((a,i)=>{r.set(a,o);if(f==='idx'&&v)for(let j=o;j<o+a.length;j++)r[j]+=v;o+=a.length;v+=m[i].nv});return{done:()=>r}};m=Object.fromEntries(['pos','nrm','col','uv','lm','mat','idx'].map(f=>[f,cat(f)]))}}
  const g=new THREE.BufferGeometry(),A=(a,n,z)=>new THREE.BufferAttribute(a,n,z);g.setAttribute('position',A(m.pos.done(),3));g.setAttribute('normal',A(m.nrm.done(),4,true));g.setAttribute('aCol',A(m.col.done(),4,true));g.setAttribute('aUv',A(m.uv.done(),2));g.setAttribute('aLm',A(m.lm.done(),2,true));g.setAttribute('aMat',A(m.mat.done(),4,true));g.setIndex(A(m.idx.done(),1));g.computeBoundingSphere();return g}
// ---- shadows
const shRT=[];function shadowInit(){const max=R.capabilities.maxTextureSize,s=Number(Q.get('sh'))||(LOW?4096:Math.min(8192,max));for(const z of[s,LOW?2048:4096]){const d=new THREE.DepthTexture(z,z,THREE.UnsignedIntType);d.compareFunction=THREE.LessEqualCompare;d.minFilter=d.magFilter=THREE.LinearFilter;const rt=new THREE.WebGLRenderTarget(z,z,{depthTexture:d,depthBuffer:true,generateMipmaps:false,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,format:THREE.RedFormat});shRT.push(rt)}U.tSh0.value=shRT[0].depthTexture;U.tSh1.value=shRT[1].depthTexture;U.uShT.value.set(1/s,1/(LOW?2048:4096))}
const shCam=new THREE.OrthographicCamera(-1,1,1,-1,1,2000),shM=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:`#ifdef USE_INSTANCING\n#endif\nin vec4 aCol;void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\ngl_Position=projectionMatrix*viewMatrix*modelMatrix*p;}`,fragmentShader:`precision mediump float;out vec4 o;void main(){o=vec4(1);}`,side:THREE.DoubleSide,colorWrite:false,polygonOffset:true,polygonOffsetFactor:1.2,polygonOffsetUnits:2});
let nearC=new V3(1e9,0,0);
function shadowPass(i,c,hw,hh,dep){rig.visible=false;const d=LOOK.sun.dir;shCam.left=-hw;shCam.right=hw;shCam.top=hh;shCam.bottom=-hh;shCam.near=1;shCam.far=dep*2;shCam.position.copy(c).addScaledVector(d,dep);shCam.up.set(Math.abs(d.y)>.98?1:0,Math.abs(d.y)>.98?0:1,0);shCam.lookAt(c);shCam.updateMatrixWorld(true);shCam.updateProjectionMatrix();
  // snap to texels so nothing crawls while walking
  const vis=[];const set=(o,v)=>{vis.push([o,o.visible]);o.visible=v};scene.traverse(o=>{if(o.isMesh||o.isPoints)set(o,o.userData.cast===true&&(i===0||!o.userData.farOnly))});if(app.inst)app.inst.shadowMode(true);
  const xe=R.xr.enabled;R.xr.enabled=false;scene.overrideMaterial=null;const swap=[];scene.traverse(o=>{if(o.isMesh&&o.visible){swap.push([o,o.material]);o.material=o.userData.depth||shM}});
  R.setRenderTarget(shRT[i]);R.clear();R.render(scene,shCam);R.setRenderTarget(null);R.xr.enabled=xe;rig.visible=true;for(const[o,m]of swap)o.material=m;for(const[o,v]of vis)o.visible=v;if(app.inst)app.inst.shadowMode(false);
  U[i?'uShM1':'uShM0'].value.multiplyMatrices(shCam.projectionMatrix,shCam.matrixWorldInverse)}
const wp=new V3();
let shI=0,shV=0,shT=0;const shP=new V3();function shadows(force){if(!LOOK[app.look].on&&shI)return;shI=1;cam.getWorldPosition(wp);if(force)shadowPass(0,new V3(-30,14,30),560,330,900);const g=new V3(wp.x,app.GH?app.GH(wp.x,-wp.z):12,wp.z);const T=performance.now(),sp=Math.hypot(wp.x-shP.x,wp.y-shP.y,wp.z-shP.z)/Math.max(.004,(T-shT)/1000);shP.copy(wp);shT=T;shV+=(sp-shV)*.1;const xp=R.xr.isPresenting;if(force||g.distanceTo(nearC)>(xp?24:14)&&!(xp&&(shV>8||wp.y-g.y>45))){nearC.copy(g);shadowPass(1,g,62,62,220)}}
// ---- look
app.setLook=k=>{const L=LOOK[k];app.look=k;makeSky(k);U.uSun.value.copy(L.dir);for(const[u,v]of[['uSunC','sunC'],['uSkyU','skyU'],['uSkyH','skyH'],['uSkyD','skyD'],['uBnc','bnc'],['uLamp','lamp'],['uFogC','fogC'],['uFogS','fogS']])U[u].value.set(...L[v]);U.uFog.value=L.fog;U.uExp.value=L.exp;U.uNight.value=L.night;U.uWet.value=L.wet;U.uShOn.value=L.on;if(app.built)shadows(true);app.onLook?.(k)};
// ---- post
let rt,ao,dn=[],PM;const pr=()=>LOW?1:Math.min(devicePixelRatio||1,app.scale||1.5);
function post(){rt?.dispose();ao?.dispose();dn.forEach(d=>d.dispose());const w=Math.max(2,innerWidth*pr()|0),h=Math.max(2,innerHeight*pr()|0);R.setPixelRatio(1);R.setSize(w,h,false);
  if(LOW)return;const d=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:Number(Q.get('aa')??4),depthTexture:d,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false});ao=new THREE.WebGLRenderTarget(w>>1,h>>1,{depthBuffer:false,format:THREE.RedFormat});dn=[2,4,8,16].map(k=>new THREE.WebGLRenderTarget(Math.max(1,w/k|0),Math.max(1,h/k|0),{type:THREE.HalfFloatType,depthBuffer:false}));
  PM??={ao:raw(S.SSAO_F,{tD:{value:null},uR:{value:new THREE.Vector2()},uP:{value:new THREE.Matrix4()},uIP:{value:new THREE.Matrix4()}}),dn:raw(S.DOWN_F,{tI:{value:null},uR:{value:new THREE.Vector2()},uT:{value:0}}),cp:raw(S.COMP_F+S.LIGHT.slice(S.LIGHT.indexOf('vec3 agx'),S.LIGHT.indexOf('vec4 fin')).replace(/uExp/g,'uExp')+S.NOISE+S.COMP_M,{tI:{value:null},tAO:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},uTime:U.uTime,uBloom:{value:0},uR:{value:new THREE.Vector2()},uExp:U.uExp})};
  PM.cp.fragmentShader=PM.cp.fragmentShader.replace('uniform sampler2D tI,tAO','uniform float uExp;uniform sampler2D tI,tAO');PM.cp.needsUpdate=true}
app.stats={};
function draw(){
  const xt=R.xr.isPresenting?app.xrt:null;
  lod();shadows(false);R.info.reset();
  if(LOW||R.xr.isPresenting){U.uInline.value=1;R.setRenderTarget(xt);R.render(scene,cam);app.stats={calls:R.info.render.calls,tris:R.info.render.triangles};return}
  U.uInline.value=0;R.setRenderTarget(rt);R.clear();R.render(scene,cam);app.stats={calls:R.info.render.calls,tris:R.info.render.triangles};R.setRenderTarget(null);
  const w=rt.width,h=rt.height;PM.ao.uniforms.tD.value=rt.depthTexture;PM.ao.uniforms.uR.value.set(w,h);PM.ao.uniforms.uP.value.copy(cam.projectionMatrix);PM.ao.uniforms.uIP.value.copy(cam.projectionMatrixInverse);pass(PM.ao,ao);
  let s=rt;dn.forEach((d,i)=>{PM.dn.uniforms.tI.value=s.texture;PM.dn.uniforms.uR.value.set(s.width,s.height);PM.dn.uniforms.uT.value=i===0?(1.1/U.uExp.value):0;pass(PM.dn,d);s=d});
  const c=PM.cp.uniforms;c.tI.value=rt.texture;c.tAO.value=ao.texture;c.tB0.value=dn[1].texture;c.tB1.value=dn[2].texture;c.tB2.value=dn[3].texture;c.uBloom.value=LOOK[app.look].bloom*4;pass(PM.cp,null)
}
// in the headset, detail draws in when frames run late and comes back when there is room
app.q=1;let late=0;const pace=raw=>{if(!R.xr.isPresenting){app.q=1;return}if(raw>.2)return;late+=(raw-late)*.05;if(late>.0165)app.q=Math.max(.5,app.q-raw*.35);else if(late<.0146)app.q=Math.min(1,app.q+raw*.03)};
const lodD=LOW?95:230;function lod(){cam.getWorldPosition(wp);for(const m of groups.hi){const c=m.geometry.boundingSphere,d=Math.max(0,wp.distanceTo(c.center)-c.radius*.7),n=d<lodD*app.q;m.visible=n;if(m.userData.g)m.userData.g.visible=n;if(m.userData.l)m.userData.l.visible=!n}app.inst?.lod(wp,app.q);if(LOW){const g=app.GH?wp.y-app.GH(wp.x,-wp.z):0;for(const o of app.lows)o.visible=g>9||wp.distanceTo(o.geometry.boundingSphere.center)<o.geometry.boundingSphere.radius*.8&&!o.isInstancedMesh}}
// ---- boot
async function boot(){
  app.look=Q.get('look')||'sun';if(!LOOK[app.look])app.look='sun';prog(.04,'Reading the map');
  const sn='sculpt'+(LOW||EMB?'-lo':''),stq=Promise.all([getBlob(sn+'.txt').then(b=>b.text()).catch(()=>null),tex(sn+'.webp',{flip:false})]);
  const[cj,cb,lm,gl,cl]=await Promise.all([getBlob('core.json').then(b=>b.text()),(EMB?getBlob('city.bin').then(b=>b.arrayBuffer()):getBlob('city.json').then(b=>b.text()).then(t=>Uint8Array.from(atob(JSON.parse(t).join('')),c=>c.charCodeAt(0)).buffer)),tex('lm.webp',{flip:false}),tex('glm.webp',{flip:false,cpu:im=>{const w=265,h=185,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;app.vis=(X,Y)=>{let s=0,n=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const a=Math.round((X+560)/4)+i,b=Math.round((340-Y)/4)+j;if(a<0||b<0||a>=w||b>=h){s+=.9;n++;continue}const v=d[(b*w+a)*4]/255;s+=v*v*2;n++}return s/n}}}),tex('ground.png')]);
  const D=JSON.parse(cj);app.D=D;prog(.2,'Raising the Strand');await tick();
  const G=generate(D,tri,{low:LOW});app.GH=G.GH;app.G=G;prog(.5,'Laying brick and Portland stone');await tick();
  U.tLM.value=lm||flat(150,120,20);U.tGLM.value=gl||flat(170,120,20);U.tCls.value=cl||flat(0,0,0);if(cl){cl.minFilter=cl.magFilter=THREE.NearestFilter}
  const by={},mg=new Map(),qz=LOW?4:2;for(const[k,m]of G.B.chunks){if(!m.idx.n)continue;const[a,x,y]=k.split('|'),K=a==='hi'||a==='glass'||a==='lo'?k:a+'|'+Math.floor(x/qz)+'|'+Math.floor(y/qz);(mg.get(K)||mg.set(K,[]).get(K)).push(m)}for(const[k,m]of mg){const[kind,cx,cy]=k.split('|'),g=upload(m),mat={hi:M.solid,base:M.solid,hero:M.solid,ground:M.solid,marks:M.marks,glass:M.glass,clear:M.clear,lo:M.far,mid:M.far,hglass:M.glass}[kind];const o=new THREE.Mesh(g,mat);o.matrixAutoUpdate=false;o.userData.cast=!['ground','marks','lo','clear'].includes(kind);scene.add(o);(groups[kind]??=[]).push(o);by[k]=o}
  for(const k in by)if(k.startsWith('hi|')){const s=k.slice(3);by[k].userData.g=by['glass|'+s];by[k].userData.l=by['lo|'+s]}
  G.B.chunks.clear();await makeTextures();U.tSign.value=signAtlas(G.signs);prog(.72,'The rest of London');await tick();
  const H=heights(D);for(const g of decodeCity(cb,H.far,tri,LOW?2500:1000)){const o=new THREE.Mesh(g,M.city);o.matrixAutoUpdate=false;scene.add(o);if(LOW&&!g.userData.tall)app.lows.push(o)}
  const ftm=mk(S.FTREE_V,S.FTREE_F);for(const o of farTrees(cb,H.far,LOW)){o.material=ftm;scene.add(o);if(LOW)app.lows.push(o)}const fg=new THREE.Mesh(farGround(D.hf),M.fground);fg.frustumCulled=false;scene.add(fg);const wt=new THREE.Mesh(new THREE.PlaneGeometry(10000,8000,1,1).rotateX(-Math.PI/2),M.water);wt.position.y=.9;scene.add(wt);
  const sk=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),M.sky);sk.frustumCulled=false;sk.renderOrder=10;scene.add(sk);
  const sc=await stq;if(sc[0]&&sc[1])await statues({text:sc[0],pic:sc[1],list:G.statues,scene,U,mk,LOW}).catch(e=>console.warn('statues',e));
  app.inst=buildInstances({blob:blobGeo(0),blobM:ftm,THREE,scene,G,D,U,mk,S,LOW,tri,H});prog(.85,'Shadows and sky');await tick();
  shadowInit();app.built=true;post();app.setLook(app.look);
  app.R=R;app.scene=scene;app.cam=cam;app.rig=rig;app.draw=draw;app.U=U;app.M=M;app.post=post;app.LOW=LOW;app.groups=groups;app.inPoly=inPoly;app.THREE=THREE;app.shadows=shadows;
  ui(app);addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();post()});cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
  draw();prog(1,'Ready');app.ready=true;document.body.classList.add('on');
  let last=performance.now();if(!Q.has('still'))R.setAnimationLoop((t,fr)=>{const n=performance.now(),raw=(n-last)/1000,dt=Math.min(R.xr.isPresenting?.1:.05,raw);last=n;pace(raw);app.xrt=R.getRenderTarget();app.step(dt,fr);draw();app.fps=(app.fps||60)*.95+.05/Math.max(raw,1e-3)});
}
boot().catch(e=>{console.error(e);document.getElementById('lt').textContent='Could not start: '+e.message});
