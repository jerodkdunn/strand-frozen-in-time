// The foot of the Haymarket: His Majesty's Theatre (C. J. Phipps, 1897), the Theatre Royal (John Nash, 1821) and New Zealand House (Robert Matthew, 1963).
// Survey outlines replaced: 28349; 28303 with its portico 28348; 28345 (tower) and 28362 (podium).
import{begin,S}from'./lm_haymarket_kit.js?v=822f3a3a';
import{nz}from'./lm_haymarket_nz.js?v=822f3a3a';
import{hm}from'./lm_haymarket_hm.js?v=822f3a3a';
import{tr}from'./lm_haymarket_tr.js?v=822f3a3a';
export const NUM=[28349,28303,28348,28345,28362];
const KEEP=[[[-600.68,-229.89],[-625.7,-184.57],[-638.75,-161.01],[-677.58,-183.82],[-663.7,-208.44],[-639.88,-250.68]],[[-627.9,-136.8],[-623.8,-132.72],[-607.51,-117.94],[-591.32,-109.14],[-579.75,-131.38],[-614.47,-150.18],[-621.2,-148.9]]];
const inside=(x,y,e=0)=>KEEP.some(p=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));if(Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)<e)return true}return c});
export function plan(c){const D=c.D;for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='haymarket';
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],.6));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const k of['person','lamp','bench','car','bin','cab','bike'])if(c.inst?.[k])c.inst[k]=c.inst[k].filter(q=>!inside(q[0],q[1],.35))}
export function build(c){begin(c);const B=c.B,T=(n,f)=>{if(!globalThis.PROF)return f();const t=()=>{let v=0;for(const q of B.chunks.values())v+=q.tris;return v},a=t();f();console.log(n,t()-a)};if(globalThis.PROF)S.T=T;
  T('Theatre Royal',tr);T('His Majesty\'s',hm);T('New Zealand House',nz);B.bake=false;B.R=null}
