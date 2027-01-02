// the ground of a published piece travels as differences, low bytes first then high ones (tools/gpack.py); this puts the two lists back. Anything not packed passes straight through.
const read=([k,n,m,b])=>{const s=atob(b),a=new Int32Array(m);for(let i=0;i<n;i++)for(let j=0,o=i*m;j<m;j++)a[j]|=s.charCodeAt(o+j)<<(8*i);return[a,k]};
export function unpack(D){if(!D?.gz)return D;const[a,k]=read(D.gz[0]),r=a.length/k,v=new Array(a.length);for(let c=0;c<k;c++){let t=0;for(let i=0;i<r;i++){const z=a[c*r+i];t+=z&1?-(z+1)/2:z/2;v[i*k+c]=t}}
  const[h]=read(D.gz[1]),ix=new Array(h.length);let w=0;for(let j=0;j<h.length;j++){const q=w-h[j];ix[j]=q;if(q>=w)w=q+1}
  D.g={v,i:ix};delete D.gz;return D}
