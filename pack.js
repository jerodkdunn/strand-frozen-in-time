// Builder chunks merged into the pieces that are drawn: plain arrays, so a worker can hand them over without copying.
export function pack(B,low){
  const mg=new Map(),qz=low?4:2,out=[];for(const[k,m]of B.chunks){if(!m.idx.n)continue;const[a,x,y]=k.split('|'),K=a==='hi'||a==='glass'||a==='lo'?k:a+'|'+Math.floor(x/qz)+'|'+Math.floor(y/qz);(mg.get(K)||mg.set(K,[]).get(K)).push(m)}
  for(const[key,L]of mg){const o={key};for(const f of['pos','nrm','col','uv','lm','mat','idx']){if(L.length===1){o[f]=L[0][f].done();continue}const p=L.map(q=>q[f].done()),r=new p[0].constructor(p.reduce((s,a)=>s+a.length,0));let n=0,v=0;p.forEach((a,i)=>{r.set(a,n);if(f==='idx'&&v)for(let j=n;j<n+a.length;j++)r[j]+=v;n+=a.length;v+=L[i].nv});o[f]=r}
    // small pieces do not need 32-bit indices
    if(o.pos.length/3<65536)o.idx=new Uint16Array(o.idx);out.push(o)}
  B.chunks.clear();return out}
export const buffers=P=>P.flatMap(o=>o.z?[o.z.buffer]:['pos','nrm','col','uv','lm','mat','idx'].map(f=>o[f].buffer));

// The fine detail of the fronts is most of the weight and is only seen close to: it stays squeezed until someone comes near.
const F=['pos','nrm','col','uv','lm','mat','idx'],run=async(b,s)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
export async function squeeze(o){const p=o.pos,a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(let i=0;i<p.length;i+=3)for(let k=0;k<3;k++){const v=p[i+k];if(v<a[k])a[k]=v;if(v>b[k])b[k]=v}const c=a.map((v,k)=>(v+b[k])/2);let r=0;for(let i=0;i<p.length;i+=3)r=Math.max(r,(p[i]-c[0])**2+(p[i+1]-c[1])**2+(p[i+2]-c[2])**2);
  const t=F.map(f=>[o[f].constructor.name,o[f].length]),n=F.reduce((s,f)=>s+Math.ceil(o[f].byteLength/4)*4,0),u=new Uint8Array(n);let q=0;for(const f of F){u.set(new Uint8Array(o[f].buffer,o[f].byteOffset,o[f].byteLength),q);q+=Math.ceil(o[f].byteLength/4)*4}
  return{key:o.key,z:await run(u,new CompressionStream('deflate-raw')),t,s:[...c,Math.sqrt(r)]}}
export async function swell(o){const u=await run(o.z,new DecompressionStream('deflate-raw')),r={key:o.key};let q=0;F.forEach((f,i)=>{const[n,l]=o.t[i],T=globalThis[n];r[f]=new T(u.buffer,q,l);q+=Math.ceil(l*T.BYTES_PER_ELEMENT/4)*4});return r}
export const canSqueeze=typeof CompressionStream!=='undefined'&&typeof DecompressionStream!=='undefined';
export async function squeezeAll(P){if(!canSqueeze)return P;const J=P.map((p,i)=>i).filter(i=>P[i].key.startsWith("hi|"));await Promise.all([0,1,2].map(async()=>{while(J.length){const i=J.pop();P[i]=await squeeze(P[i])}}));return P}
