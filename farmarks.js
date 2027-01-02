// The landmarks beyond the detailed pieces: St Paul's, the Shard, King's Cross… One file (tools/farmarks.py), fetched once the city stands.
// Each model's parts are stored large to small, so from far off only the large ones are drawn.
// Models: OpenCities (opencities.dev), (c) OpenStreetMap contributors, ODbL; some shapes from Boris Bikes, MIT.
import*as THREE from'three';
export const FM_V=`in vec4 aCol;out vec3 vW,vC;out float vG,vH;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vH=position.y*.02;vC=aCol.rgb*aCol.rgb;vG=1.-aCol.a;gl_Position=projectionMatrix*viewMatrix*w;}`;
export const FM_F=`in vec3 vW,vC;in float vG,vH;out vec4 o;
void main(){vec3 N=normalize(cross(dFdx(vW),dFdy(vW))),V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;
  float op=.5+.5*smoothstep(0.,16.,vH);vec3 a=vC*.92,c=a*(amb(N)*op+uSunC*max(dot(N,uSun),0.)*shadow(vW,N));
  if(vG>.5){vec3 R=reflect(-V,N);c=a*.35*amb(N)*op+amb(R)*(.10+.75*pow(1.-max(dot(N,V),0.),4.))*op;}
  o=fin(c,vW,1.);}`;
export async function farMarks({blob,scene,mk,LOW,on}){
  const u=new Uint8Array(await new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()),l=new DataView(u.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(u.subarray(4,4+l)));
  const mat=mk(FM_V,FM_F,{side:THREE.DoubleSide}),K=LOW?420:800,S=[8,4,2,1],c=new THREE.Vector3(),out=[];let o=4+l;const take=(T,n)=>{const a=new T(u.buffer,o,n);o+=Math.ceil(a.byteLength/4)*4;return a};
  for(const m of H){const P=take(Int16Array,m.nv*3),C=take(Uint8Array,m.nv*4),I=take(Uint32Array,m.ni),G=new THREE.BufferGeometry();
    G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('aCol',new THREE.BufferAttribute(C,4,true));G.setIndex(new THREE.BufferAttribute(m.nv<65536?Uint16Array.from(I):I,1));G.computeBoundingSphere();
    const q=new THREE.Mesh(G,mat);q.scale.setScalar(.02);q.position.set(m.x,m.z,-m.y);q.updateMatrix();q.updateMatrixWorld(true);q.matrixAutoUpdate=false;q.name=m.id;const s=G.boundingSphere,r=s.radius*.02;
    q.onBeforeRender=(R,_,cam)=>{c.setFromMatrixPosition(cam.matrixWorld);const d=Math.max(1,c.distanceTo(q.position)-r)/K;let i=S.findIndex(t=>t<d);if(i<0)i=4;G.setDrawRange(0,Math.max(m.cut[i],m.cut[0],300))};scene.add(q);out.push(q)}
  on();return out}
