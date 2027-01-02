import{unpack as unpackG}from'./unpack.js?v=89e9b3a4';
import{arrived}from'./crowd.js?v=89e9b3a4';
import{drawLettering,SW}from'./brands.js?v=89e9b3a4';
import*as THREE from'three';
import{generate,heights,inPoly}from'./core.js?v=89e9b3a4';
import{decodeCity,farGround,farTrees,blobGeo}from'./city.js?v=89e9b3a4';
import*as S from'./shaders.js?v=89e9b3a4';
import{buildInstances}from'./instances.js?v=89e9b3a4';import{LIFT}from'./trees.js?v=89e9b3a4';
import{statues,FIGS}from'./statues.js?v=89e9b3a4';
import{ui}from'./ui.js?v=89e9b3a4';
import{pack,squeeze,swell,squeezeAll,canSqueeze}from'./pack.js?v=89e9b3a4';
import{marksIn}from'./marks.js?v=89e9b3a4';
import{STANDS}from'./landmarks.js?v=89e9b3a4';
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
  tSky:{value:null},tGLM:{value:null},tGP:{value:null},uGB:{value:new THREE.Vector4(-560,-400,1/1060,1/740)},tSh0:{value:null},tSh1:{value:null},uShM0:{value:new THREE.Matrix4()},uShM1:{value:new THREE.Matrix4()},uShT:{value:new THREE.Vector2()},uShOn:{value:1},
  tAlb:{value:null},tNrm:{value:null},uTile:{value:S.TILE},tLM:{value:null},tSign:{value:null},tCls:{value:null},uReg:{value:[new THREE.Vector4(-560,-400,500,340),...Array.from({length:23},()=>new THREE.Vector4(1,1,0,0))]},uRegN:{value:1},tOn:{value:null}};
const mkU=u=>(vs,fs,o={})=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:(o.def||'')+vs,fragmentShader:(LOW?'#define LOWQ\n':'')+(o.def||'')+S.LIGHT+fs,uniforms:u,side:o.side??THREE.FrontSide,...o.p});
const mk=mkU(U);
const mats=mk=>({solid:mk(S.SOLID_V,S.SOLID_F),marks:mk(S.SOLID_V,S.SOLID_F,{p:{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6}}),clear:mk(S.SOLID_V,S.SOLID_F,{side:THREE.DoubleSide,p:{transparent:true,depthWrite:false}}),glass:mk(S.SOLID_V,S.GLASS_F),far:mk(S.SOLID_V,S.FAR_F),city:mk(S.SOLID_V,S.FAR_F,{def:'#define CITY\n'}),sky:mk(S.SKY_V,S.SKY_F,{side:THREE.BackSide,p:{depthWrite:false,depthFunc:THREE.LessEqualDepth}}),fground:mk(S.WV,S.FGROUND_F),water:mk(S.WV,S.WATER_F)}),M=mats(mk);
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
const signAtlas=list=>signTex(drawLettering(list));
function signTex(d){const t=new THREE.DataTexture(d,SW,d.length/SW,THREE.RedFormat,THREE.UnsignedByteType);t.unpackAlignment=1;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=8;t.needsUpdate=true;return t}
const flat=(r,g,b)=>{const t=new THREE.DataTexture(new Uint8Array([r,g,b,255]),1,1);t.needsUpdate=true;return t};
async function tex(u,o={}){try{const b=await getBlob(u);const im=await createImageBitmap(b,{imageOrientation:o.flip===false?'none':'flipY',colorSpaceConversion:'none',premultiplyAlpha:'none'});if(o.cpu)o.cpu(im);const t=new THREE.Texture(im);t.flipY=false;t.generateMipmaps=!!o.mip;t.minFilter=o.mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.magFilter=THREE.LinearFilter;if(o.pick){t.minFilter=t.magFilter=THREE.NearestFilter;t.format=THREE.RGFormat}t.needsUpdate=true;return t}catch(e){console.warn('missing',u,e.message);return null}}
const EMB=window.EMBED;async function getBlob(u){if(EMB&&EMB[u])return EMB[u];const r=await fetch('./'+u+(window.BUILD?'?v='+BUILD:''));if(!r.ok)throw new Error(r.status+' '+u);return r.blob()}
// ---- geometry upload
const groups={hglass:[],ground:[],marks:[],base:[],mid:[],hi:[],glass:[],lo:[],hero:[]};
const KEEP=Q.has('keep'),freed=function(){if(!KEEP)this.array=null},stub=s=>{const g=new THREE.BufferGeometry();g.boundingSphere=new THREE.Sphere(new V3(s[0],s[1],s[2]),s[3]);return g};
function geo(o){const g=new THREE.BufferGeometry();g.userData.b=['pos','nrm','col','uv','lm','mat','idx'].reduce((s,k)=>s+o[k].byteLength,0);const A=(a,n,z)=>new THREE.BufferAttribute(a,n,z).onUpload(freed);g.setAttribute('position',A(o.pos,3));g.setAttribute('normal',A(o.nrm,4,true));g.setAttribute('aCol',A(o.col,4,true));g.setAttribute('aUv',A(o.uv,2));g.setAttribute('aLm',A(o.lm,2,true));g.setAttribute('aMat',A(o.mat,4,true));g.setIndex(A(o.idx,1));g.computeBoundingBox();g.computeBoundingSphere();return g}
const KIND=M=>new Proxy({},{get:(_,k)=>KINDS(M)[k.replace(/\d+$/,'')]}),KINDS=M=>({stand:M.solid,sglass:M.glass,hi:M.solid,base:M.solid,hero:M.solid,ground:M.solid,marks:M.marks,glass:M.glass,clear:M.clear,lo:M.far,mid:M.far,hglass:M.glass});
// ---- shadows
const shRT=[];function shadowInit(){const max=R.capabilities.maxTextureSize,s=Number(Q.get('sh'))||(LOW?4096:Math.min(8192,max));for(const z of[s,LOW?2048:4096]){const d=new THREE.DepthTexture(z,z,THREE.UnsignedIntType);d.compareFunction=THREE.LessEqualCompare;d.minFilter=d.magFilter=THREE.LinearFilter;const rt=new THREE.WebGLRenderTarget(z,z,{depthTexture:d,depthBuffer:true,generateMipmaps:false,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,format:THREE.RedFormat});shRT.push(rt)}U.tSh0.value=shRT[0].depthTexture;U.tSh1.value=shRT[1].depthTexture;U.uShT.value.set(1/s,1/(LOW?2048:4096))}
const shCam=new THREE.OrthographicCamera(-1,1,1,-1,1,2000),shM=new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:`#ifdef USE_INSTANCING\n#endif\nin vec4 aCol,aMat;${LIFT}void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*vec4(lift(position,instanceMatrix,aMat),1.);\n#endif\ngl_Position=projectionMatrix*viewMatrix*modelMatrix*p;}`,fragmentShader:`precision mediump float;out vec4 o;void main(){o=vec4(1);}`,side:THREE.DoubleSide,colorWrite:false,polygonOffset:true,polygonOffsetFactor:1.2,polygonOffsetUnits:2});
let nearC=new V3(1e9,0,0);
function shadowPass(i,c,hw,hh,dep){rig.visible=false;const d=LOOK.sun.dir;shCam.left=-hw;shCam.right=hw;shCam.top=hh;shCam.bottom=-hh;shCam.near=1;shCam.far=dep*2;shCam.position.copy(c).addScaledVector(d,dep);shCam.up.set(Math.abs(d.y)>.98?1:0,Math.abs(d.y)>.98?0:1,0);shCam.lookAt(c);shCam.updateMatrixWorld(true);shCam.updateProjectionMatrix();
  // snap to texels so nothing crawls while walking
  const vis=[];const set=(o,v)=>{vis.push([o,o.visible]);o.visible=v};scene.traverse(o=>{if(o.isMesh||o.isPoints)set(o,i===0?(o.userData.kind==='lo'||o.userData.cast===true&&o.userData.kind!=='hi'):o.userData.cast===true&&!o.userData.farOnly&&(!o.userData.z||o.userData.up===2))});if(app.inst)app.inst.shadowMode(true);for(const a of app.areas||[])a.inst?.shadowMode(true);
  const xe=R.xr.enabled;R.xr.enabled=false;scene.overrideMaterial=null;const swap=[];scene.traverse(o=>{if(o.isMesh&&o.visible){swap.push([o,o.material]);o.material=o.userData.depth||shM}});
  R.setRenderTarget(shRT[i]);R.clear();R.render(scene,shCam);R.setRenderTarget(null);R.xr.enabled=xe;rig.visible=true;for(const[o,m]of swap)o.material=m;for(const[o,v]of vis)o.visible=v;if(app.inst)app.inst.shadowMode(false);for(const a of app.areas||[])a.inst?.shadowMode(false);
  U[i?'uShM1':'uShM0'].value.multiplyMatrices(shCam.projectionMatrix,shCam.matrixWorldInverse)}
const wp=new V3();
const SHC=[new V3(-30,14,30),560,330];let shF=null,shI=0,shV=0,shT=0;const shP=new V3();function shadows(force){if(!LOOK[app.look].on&&shI)return;shI=1;cam.getWorldPosition(wp);const fa=app.areaAt?.(wp.x,-wp.z)||null;if(force||fa!==shF){shF=fa;shadowPass(0,...(fa?.sh||SHC),900)}const g=new V3(wp.x,app.GH?app.GH(wp.x,-wp.z):12,wp.z);const T=performance.now(),sp=Math.hypot(wp.x-shP.x,wp.y-shP.y,wp.z-shP.z)/Math.max(.004,(T-shT)/1000);shP.copy(wp);shT=T;shV+=(sp-shV)*.1;const xp=R.xr.isPresenting;if(force||g.distanceTo(nearC)>(xp?24:14)&&!(xp&&(shV>8||wp.y-g.y>45))){nearC.copy(g);shadowPass(1,g,62,62,220)}}
// ---- look
app.setLook=k=>{const L=LOOK[k];app.look=k;makeSky(k);U.uSun.value.copy(L.dir);for(const[u,v]of[['uSunC','sunC'],['uSkyU','skyU'],['uSkyH','skyH'],['uSkyD','skyD'],['uBnc','bnc'],['uLamp','lamp'],['uFogC','fogC'],['uFogS','fogS']])U[u].value.set(...L[v]);U.uFog.value=L.fog;U.uExp.value=L.exp;U.uNight.value=L.night;U.uWet.value=L.wet;U.uShOn.value=L.on;if(app.built)shadows(true);app.onLook?.(k)};
// ---- post
let rt,ao,dn=[],PM;const pr=()=>LOW?1:Math.min(devicePixelRatio||1,app.scale||1.5);
function post(){rt?.dispose();ao?.dispose();dn.forEach(d=>d.dispose());const w=Math.max(2,innerWidth*pr()|0),h=Math.max(2,innerHeight*pr()|0);R.setPixelRatio(1);R.setSize(w,h,false);
  if(LOW)return;const d=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:Number(Q.get('aa')??4),depthTexture:d,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false});ao=new THREE.WebGLRenderTarget(w>>1,h>>1,{depthBuffer:false,format:THREE.RedFormat});dn=[2,4,8,16].map(k=>new THREE.WebGLRenderTarget(Math.max(1,w/k|0),Math.max(1,h/k|0),{type:THREE.HalfFloatType,depthBuffer:false}));
  PM??={ao:raw(S.SSAO_F,{tD:{value:null},uR:{value:new THREE.Vector2()},uP:{value:new THREE.Matrix4()},uIP:{value:new THREE.Matrix4()}}),dn:raw(S.DOWN_F,{tI:{value:null},uR:{value:new THREE.Vector2()},uT:{value:0}}),cp:raw(S.COMP_F+S.LIGHT.slice(S.LIGHT.indexOf('vec3 agx'),S.LIGHT.indexOf('vec4 fin')).replace(/uExp/g,'uExp')+S.NOISE+S.COMP_M,{tI:{value:null},tAO:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},uTime:U.uTime,uBloom:{value:0},uR:{value:new THREE.Vector2()},uExp:U.uExp})};
  if(!PM.set){PM.set=1;PM.cp.fragmentShader=PM.cp.fragmentShader.replace('uniform sampler2D tI,tAO','uniform float uExp;uniform sampler2D tI,tAO');PM.cp.needsUpdate=true}}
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
const lodD=LOW?95:230;
// fine detail is unpacked as you come near it and packed away again behind you
let busy=0;const want=[];function unpack(){want.sort((a,b)=>a[1]-b[1]);while(want.length&&busy<3){const m=want.shift()[0],u=m.userData;if(u.gone||u.up!==1)continue;busy++;swell(u.z).then(p=>{busy--;if(u.gone||u.up!==1)return;m.geometry.dispose();m.geometry=geo(p);u.up=2;if(!busy&&!want.length)nearC.set(1e9,0,0);unpack()},e=>{busy--;u.up=-1;console.warn('detail',e.message)})}}
app.settle=async()=>{await arrived();lod();while(busy||want.length)await new Promise(r=>setTimeout(r,20))};
const trim=async()=>{if(!canSqueeze||KEEP)return;for(const m of groups.hi.slice()){const g=m.geometry,t=g.attributes;if(m.userData.z||m.visible||!t.position?.array)continue;const o=await squeeze({key:'hi|',pos:t.position.array,nrm:t.normal.array,col:t.aCol.array,uv:t.aUv.array,lm:t.aLm.array,mat:t.aMat.array,idx:g.index.array}).catch(()=>null);if(!o||m.visible||!t.position.array)continue;m.geometry=stub(o.s);g.dispose();m.userData.z=o;m.userData.up=0}};
function lod(){cam.getWorldPosition(wp);const w0=want.length;for(const m of groups.hi){const c=m.geometry.boundingSphere,d=Math.max(0,wp.distanceTo(c.center)-c.radius*.7),u=m.userData;let n=d<lodD*app.q;if(u.z){if(u.up===0&&d<lodD*1.2+40){u.up=1;want.push([m,d])}else if(u.up>0&&d>lodD*1.5+110){if(u.up===2){m.geometry.dispose();m.geometry=stub(u.z.s)}u.up=0}n&&=u.up===2}m.visible=n;if(m.userData.g)m.userData.g.visible=n;if(m.userData.l)m.userData.l.visible=!n}if(want.length>w0||want.length&&!busy)unpack();for(const o of groups.marks){const c=o.geometry.boundingSphere;o.visible=wp.distanceTo(c.center)-c.radius<(LOW?160:420)}for(const o of FIGS){const v=o.userData.view;o.visible=!(o.userData.away=wp.distanceTo(v[0].center)-v[0].radius>v[1])}app.inst?.lod(wp,app.q);for(const a of app.areas||[])a.inst?.lod(wp,app.q);if(LOW){const g=app.GH?wp.y-app.GH(wp.x,-wp.z):0,off=Math.hypot(Math.max(-560-wp.x,0,wp.x-500),Math.max(-400+wp.z,0,-wp.z-340))>420;for(const o of groups.hero){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const c=o.geometry.boundingBox;if(o.visible||o.userData.hid)o.visible=!(o.userData.hid=g<14&&(c.max.y<48&&c.distanceToPoint(wp)>330||off&&c.distanceToPoint(wp)>420))}for(const o of app.lows){const b=o.geometry.boundingSphere,d=wp.distanceTo(b.center);o.visible=g>9||d<b.radius*.8&&!o.isInstancedMesh;const c=o.userData.cut||o.geometry.userData.cut;if(c&&o.visible){const n=c[d-b.radius>1700?0:d-b.radius>650?1:2];if(o.isInstancedMesh)o.count=n;else o.geometry.setDrawRange(0,n)}}}}
// ---- the city beyond comes in as you near it and goes again when it is far behind
function areaLoader({areas,place,H,ftm}){
  let job=null;const queue=[];const NEAR=LOW?210:330,GONE=LOW?380:620,MOST=LOW?5:14;
  // which pieces stand: their plain stand-ins and the plain ground under them step aside
  const mark=()=>{const on=areas.filter(a=>a.state===3),d=U.tOn.value.image.data;d.fill(0);if(app.farMarks)d[255]=255;for(const a of on)d[a.i]=255;U.tOn.value.needsUpdate=true;on.slice(0,23).forEach((a,k)=>U.uReg.value[k+1].set(...a.box));U.uRegN.value=1+Math.min(23,on.length)};
  const away=(a,x,y)=>Math.hypot(Math.max(a.box[0]-x,0,x-a.box[2]),Math.max(a.box[1]-y,0,y-a.box[3]));
  const make=(text,low)=>new Promise(async(ok,no)=>{
    const here=async()=>{const{generateArea}=await import('./area.js?v=89e9b3a4');const D=unpackG(JSON.parse(text)),G=generateArea(D,tri,{low,marks:await marksIn(D.box)});return{hc:D.hc,P:await squeezeAll(pack(G.B,low)),signs:G.signs,colliders:G.colliders,statues:G.statues,glow:G.glow,inst:G.inst,ms:G.ms}};
    if(EMB||!window.Worker||Q.has('noworker'))return here().then(ok,no);let w;try{w=new Worker('./worker.js'+(window.BUILD?'?v='+BUILD:''),{type:'module'})}catch{return here().then(ok,no)}
    w.onerror=e=>{w.terminate();console.warn('worker',e.message);here().then(ok,no)};w.onmessage=e=>{w.terminate();e.data.error?no(new Error(e.data.error)):ok(e.data)};w.postMessage({text,low,keep:KEEP})});
  async function load(a){a.state=1;job=a;try{const n='area-'+a.name,[text,lm,gl,gp]=await Promise.all([getBlob(n+'.json').then(b=>b.text()),tex(n+'-lm.webp',{flip:false}),tex(n+'-glm.webp',{flip:false,cpu:im=>a.vis=visOf(im,a.box)}),tex(n+'-gp.webp',{flip:false,pick:1})]);
      const D=unpackG(JSON.parse(text));a.D=D;const r=await make(text,LOW);if(r.hc)D.hc=r.hc; // landmarks may have put the survey right about themselves
        const{areaHeights}=await import('./area.js?v=89e9b3a4');a.r=r;const mk=await marksIn(D.box);a.openMk=mk.filter(m=>m.open).map(m=>m.open);const h=areaHeights(D,mk);a.GH=h.GH;a.iGH=h.iGH;if(r.inst?.lift){const up=new Set(r.inst.lift);a.iGH=(x,y)=>up.has(x+','+y)?h.GH(x,y):h.iGH(x,y)} // people a bridge's module stood on its deck
       a.deckAt=h.deckAt;a.raw=h.raw;const[x0,y0,x1,y1]=a.box;
      const u=a.U={...U,tLM:{value:lm||flat(150,120,20)},tGLM:{value:gl||flat(170,120,20)},tGP:{value:gp||flat(0,0,0)},uGB:{value:new THREE.Vector4(x0,y0,1/(x1-x0),1/(y1-y0))},tSign:{value:r.sign?signTex(r.sign):r.signs?.length?signAtlas(r.signs):U.tSign.value}};a.tex=[u.tLM.value,u.tGLM.value,u.tGP.value,...(u.tSign.value===U.tSign.value?[]:[u.tSign.value])];
      const mk2=mkU(u);a.M=mats(mk2);a.sh=[new V3((x0+x1)/2,14,-(y0+y1)/2),(( x1-x0)*.79+(y1-y0)*.62)/2+20,((x1-x0)*.62+(y1-y0)*.79)*.258+95];
      a.meshes=place(r.P,a.M);if(D.lake?.length){const p=[],ix=[];for(const[li,poly]of D.lake.entries()){const q=poly.map(k=>{const o=[];for(let i=0;i<k.length-2;i+=2)o.push([k[i]/100,k[i+1]/100]);return o}),all=q.flat(),b=p.length/3,z=D.lz&&D.lz[li]<1e5?D.lz[li]/100:Math.min(...q[0].map(v=>a.raw(...v)))-.25;for(const v of all)p.push(v[0],z,-v[1]);for(const t of tri(q[0],q.slice(1)))ix.push(...t.map(i=>i+b))}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setIndex(ix);g.computeBoundingSphere();const o=new THREE.Mesh(g,a.M.lake=M.water.clone());o.material.uniforms=U;o.material.side=THREE.DoubleSide;o.matrixAutoUpdate=false;a.meshes.push(o)}
      a.inst=buildInstances({blob:blobGeo(0,true),blobM:ftm,THREE,scene:{add:o=>{o.userData.inst=1;a.meshes.push(o)}},G:{inst:r.inst,GH:a.iGH},D,U:u,mk:mk2,S,LOW,tri,H});
      await figures(r.statues.filter(q=>q.fig),{add:o=>{o.userData.own=1;a.meshes.push(o)}},u,mk2,a.tex,a.GH);if(r.statues.some(q=>!q.fig)){const sn='sculpt-'+a.name+(LOW||EMB?'-lo':'');const[t,p]=await Promise.all([getBlob(sn+'.txt').then(b=>b.text()).catch(()=>null),tex(sn+'.webp',{flip:false})]);if(t&&p){a.tex.push(p);await statues({text:t,pic:p,list:r.statues.filter(q=>!q.fig),scene:{add:o=>{o.userData.own=1;a.meshes.push(o)}},U:u,mk:mk2,LOW,GH:a.GH})}}
      r.P=null;a.state=2;a.todo=a.meshes.slice()}catch(e){console.warn('area',a.name,e.message);a.state=-1}job=null}
  // new pieces enter a few at a time, and the distant stand-ins leave with the last of them
  function enter(a,all){let n=all?1e9:LOW?3:8;while(a.todo.length&&n--)scene.add(a.todo.shift());if(a.todo.length)return;for(const o of a.far)o.visible=false;a.state=3;mark();app.onArea?.(a);shF=undefined}
  function drop(a){a.nav=null;for(const o of a.far)o.visible=true;const S0=new Set(a.meshes);for(const k in groups)groups[k]=groups[k].filter(o=>!S0.has(o));for(const o of a.meshes){scene.remove(o);o.userData.gone=1;FIGS.delete(o);if(o.isInstancedMesh)o.dispose();if(!o.userData.inst)o.geometry.dispose()}for(const t of a.tex)t.dispose();for(const k in a.M)a.M[k].dispose();a.meshes=[];a.todo=[];a.inst=a.M=a.U=a.D=a.r=a.vis=null;a.state=0;mark()}
  app.tend=()=>{cam.getWorldPosition(wp);const x=wp.x,y=-wp.z;let best=null,bd=NEAR,n=0,far=null,fd=0;for(const a of areas){const d=away(a,x,y);if(a.state===2)enter(a);if(a.state===3){n++;if(d>GONE&&!a.keep)drop(a);else if(d>fd&&!a.keep){fd=d;far=a}}if(a.state===0&&(d<bd||a.keep)){bd=a.keep?-1:d;best=a}}if(n>=MOST&&best){if(far&&fd>bd+60)drop(far);else best=null}if(best&&!job)load(best)};
  app.need=async n=>{const a=areas.find(a=>a.name===n);if(!a)return;while(job)await job_();if(a.state===0)await load(a);if(a.state===2)enter(a,true)};const job_=()=>new Promise(r=>setTimeout(r,50))}
// how open the sky is over a spot, for the eye's adaptation
function visOf(im,[x0,y0,x1,y1]){const w=Math.round((x1-x0)/4),h=Math.round((y1-y0)/4),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data;
  return(X,Y)=>{let s=0,n=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const a=Math.round((X-x0)/4)+i,b=Math.round((y1-Y)/4)+j;if(a<0||b<0||a>=w||b>=h){s+=.9;n++;continue}const v=d[(b*w+a)*4]/255;s+=v*v*2;n++}return s/n}}
const core={};
// a sculpture that has files of its own: fig_<name>.txt and .webp, fetched by the pieces that show it
async function figures(L,scene,u,mk,tx,GH){await Promise.all([...new Set(L.map(q=>q.k))].map(async k=>{const n='fig_'+k+(LOW||EMB?'-lo':'');const[t,p]=await Promise.all([getBlob(n+'.txt').then(b=>b.text()).catch(()=>null),tex(n+'.webp',{flip:false})]);if(!t||!p)return;tx?.push(p);await statues({text:t,pic:p,list:L.filter(q=>q.k===k),scene,U:u,mk,LOW,GH}).catch(e=>console.warn('figure',k,e.message))}))}
// ---- boot
async function boot(){
  app.look=Q.get('look')||'sun';if(!LOOK[app.look])app.look='sun';prog(.04,'Reading the map');
  const sn='sculpt'+(LOW||EMB?'-lo':''),stq=Promise.all([getBlob(sn+'.txt').then(b=>b.text()).catch(()=>null),tex(sn+'.webp',{flip:false})]);
  const[cj,cb,lm,gl,gp,cl,AR]=await Promise.all([getBlob('core.json').then(b=>b.text()),(EMB?getBlob('city.bin').then(b=>b.arrayBuffer()):getBlob('city.json').then(b=>b.text()).then(t=>Uint8Array.from(atob(JSON.parse(t).join('')),c=>c.charCodeAt(0)).buffer)),tex('lm.webp',{flip:false}),tex('glm.webp',{flip:false,cpu:im=>{core.vis=visOf(im,[-560,-400,500,340])}}),tex('gp.webp',{flip:false,pick:1}),tex('ground.png'),getBlob('areas.json').then(b=>b.text()).then(JSON.parse).catch(()=>[])]);
  const D=unpackG(JSON.parse(cj));app.D=D;prog(.2,'Raising the Strand');await tick();
  const G=generate(D,tri,{low:LOW,marks:await marksIn([-560,-400,500,340])});app.GH=G.GH;app.G=G;prog(.5,'Laying brick and Portland stone');await tick();
  U.tLM.value=lm||flat(150,120,20);U.tGLM.value=gl||flat(170,120,20);U.tGP.value=gp||flat(0,0,0);U.tCls.value=cl||flat(0,0,0);if(cl){cl.minFilter=cl.magFilter=THREE.NearestFilter}
  const place=(P,M,own)=>{const by={},K=KIND(M),out=[];for(const p of P){const kind=p.key.split('|')[0],o=new THREE.Mesh(p.z?stub(p.s):geo(p),K[kind]);if(p.z){o.userData.z=p;o.userData.up=0;o.visible=false}o.matrixAutoUpdate=false;o.userData.cast=!['ground','marks','lo','clear'].includes(kind);o.userData.kind=kind;{const q=kind.match(/^(?:stand|sglass)(\d+)$/);if(q){(app.standins??=[]).push([+q[1],o]);o.userData.cast=false;o.userData.farOnly=true}}(groups[kind]??=[]).push(o);by[p.key]=o;out.push(o)}
    for(const k in by)if(k.startsWith('hi|')){const s=k.slice(3);by[k].userData.g=by['glass|'+s];by[k].userData.l=by['lo|'+s]}return out};
  for(const o of place(pack(G.B,LOW),M))scene.add(o);
  await makeTextures();U.tSign.value=signAtlas(G.signs);prog(.72,'The rest of London');await tick();
  {const t=new THREE.DataTexture(new Uint8Array(256),256,1,THREE.RedFormat,THREE.UnsignedByteType);t.needsUpdate=true;U.tOn.value=t}const H=heights(D),areas=AR.map((a,i)=>({...a,i:i+1,state:a.ready?0:-1,meshes:[],far:[]}));app.areas=areas;app.text=n=>getBlob(n).then(b=>b.text());for(const g of decodeCity(cb,H.far,tri,LOW?1700:1000,LOW)){const o=new THREE.Mesh(g,M.city);o.matrixAutoUpdate=false;scene.add(o);if(LOW&&!g.userData.tall)app.lows.push(o)}
  app.joinStandins=()=>{for(const[i,o]of app.standins||[]){const a=areas.find(a=>a.name===STANDS[i]);if(a&&!a.far.includes(o)){a.far.push(o);o.visible=a.state!==3}}};app.joinStandins();const ftm=mk(S.FTREE_V,S.FTREE_F);for(const o of farTrees(cb,H.far,LOW)){o.material=ftm;scene.add(o);if(LOW)app.lows.push(o)}const fg=new THREE.Mesh(farGround(D.hf),M.fground);fg.frustumCulled=false;scene.add(fg);const wt=new THREE.Mesh(new THREE.PlaneGeometry(12800,8600,1,1).rotateX(-Math.PI/2),M.water);wt.position.set(-1400,.9,-300);scene.add(wt);
  const sk=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),M.sky);sk.frustumCulled=false;sk.renderOrder=10;scene.add(sk);
  const sc=await stq;if(sc[0]&&sc[1])await statues({text:sc[0],pic:sc[1],list:G.statues.filter(q=>!q.fig),scene,U,mk,LOW,GH:G.GH}).catch(e=>console.warn('statues',e));await figures(G.statues.filter(q=>q.fig),scene,U,mk,null,G.GH);
  app.areaAt=(x,y)=>areas.find(a=>a.state===3&&x>=a.box[0]&&x<a.box[2]&&y>=a.box[1]&&y<a.box[3]);app.GH=(x,y,h)=>(app.areaAt(x,y)?.GH||G.GH)(x,y,h);app.vis=(x,y)=>(app.areaAt(x,y)?.vis||core.vis)(x,y);
  areaLoader({areas,place,H,ftm});
  app.inst=buildInstances({blob:blobGeo(0,true),blobM:ftm,THREE,scene,G,D,U,mk,S,LOW,tri,H});prog(.85,'Shadows and sky');await tick();
  shadowInit();app.built=true;post();app.setLook(app.look);
  app.R=R;app.scene=scene;app.cam=cam;app.rig=rig;app.draw=draw;app.U=U;app.M=M;app.post=post;app.LOW=LOW;app.groups=groups;app.inPoly=inPoly;app.THREE=THREE;app.shadows=shadows;
  ui(app);addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();post()});cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
  draw();prog(1,'Ready');app.ready=true;document.body.classList.add('on');setTimeout(trim,2500);if(typeof DecompressionStream!=='undefined')app.fm=getBlob('fm.bin').then(blob=>import('./farmarks.js?v=89e9b3a4').then(m=>m.farMarks({blob,scene,mk,LOW,on(){app.farMarks=1;U.tOn.value.image.data[255]=255;U.tOn.value.needsUpdate=true}}))).catch(e=>console.warn('distant landmarks',e));
  let last=performance.now();if(!Q.has('still'))R.setAnimationLoop((t,fr)=>{const n=performance.now(),raw=(n-last)/1000,dt=Math.min(R.xr.isPresenting?.1:.05,raw);last=n;pace(raw);app.xrt=R.getRenderTarget();app.tend();app.step(dt,fr);draw();app.fps=(app.fps||60)*.95+.05/Math.max(raw,1e-3)});
}
boot().catch(e=>{console.error(e);document.getElementById('lt').textContent='Could not start: '+e.message});
