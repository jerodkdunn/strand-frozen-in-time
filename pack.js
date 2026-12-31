// Builder chunks merged into the pieces that are drawn: plain arrays, so a worker can hand them over without copying.
export function pack(B,low){
  const mg=new Map(),qz=low?4:2,out=[];for(const[k,m]of B.chunks){if(!m.idx.n)continue;const[a,x,y]=k.split('|'),K=a==='hi'||a==='glass'||a==='lo'?k:a+'|'+Math.floor(x/qz)+'|'+Math.floor(y/qz);(mg.get(K)||mg.set(K,[]).get(K)).push(m)}
  for(const[key,L]of mg){const o={key};for(const f of['pos','nrm','col','uv','lm','mat','idx']){if(L.length===1){o[f]=L[0][f].done();continue}const p=L.map(q=>q[f].done()),r=new p[0].constructor(p.reduce((s,a)=>s+a.length,0));let n=0,v=0;p.forEach((a,i)=>{r.set(a,n);if(f==='idx'&&v)for(let j=n;j<n+a.length;j++)r[j]+=v;n+=a.length;v+=L[i].nv});o[f]=r}
    // small pieces do not need 32-bit indices
    if(o.pos.length/3<65536)o.idx=new Uint16Array(o.idx);out.push(o)}
  B.chunks.clear();return out}
export const buffers=P=>P.flatMap(o=>['pos','nrm','col','uv','lm','mat','idx'].map(f=>o[f].buffer));
