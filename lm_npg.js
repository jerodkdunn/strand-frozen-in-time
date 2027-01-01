// The National Portrait Gallery, Henry Irving outside it, and South Africa House.
import{northWing,duveen,porch,lowWing,flank,roofs}from'./lm_npg_gallery.js?v=dd270d3e';
import{forecourt,irving,inSite,IRV,at}from'./lm_npg_site.js?v=dd270d3e';
import{build as sahouse}from'./lm_npg_sah.js?v=dd270d3e';
export{deck}from'./lm_npg_site.js?v=dd270d3e';
const GONE=new Set([503,393,394]);
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(GONE.has(b.i)||GONE.has(b.o))b.hero='npg';clear(ctx)}
// what stands inside the new forecourt, the railed areas or the plinth goes; trees beside the steps stay
function clear(ctx){const{D}=ctx,out=(x,y)=>inSite(x,y)||Math.hypot(x-IRV.x,y-IRV.y)<2.2;
  const t55=D.pt.tree.find(t=>Math.hypot(t[0]+389.29,t[1]+5.37)<.6);if(t55){t55[0]=-383.65;t55[1]=-3.4}const t56=D.pt.tree.find(t=>Math.hypot(t[0]+400.05,t[1]+1.33)<.6);if(t56){t56[0]=-401.8;t56[1]=.1} // two planes by Irving's statue: surveyed at their crowns, the photos show their feet here
  const keep=D.pt.tree.map(t=>!out(t[0],t[1]));D.pt.tree=D.pt.tree.filter((_,i)=>keep[i]);D.th=D.th.filter((_,i)=>keep[i]);
  for(const k in ctx.inst)if(Array.isArray(ctx.inst[k]))ctx.inst[k]=ctx.inst[k].filter(q=>typeof q[0]!=='number'||!out(q[0],q[1]));
  D.fence=D.fence.filter(f=>!f[1].some(p=>inSite(...p)));for(const q of[[29.9,23.8],[30.2,22.3],[30.5,20.8],[30.6,19.2],[30.7,17.7],[31,16.3],[31.4,15],[31.9,13.6],[32.4,12.3],[32.8,11]])D.pt.bollard.push(at(...q));if(D.gates)D.gates=D.gates.filter(g=>!inSite(g[0],g[1]))}
export function build(ctx){const{B}=ctx;
  northWing(B,ctx,ctx);duveen(B,ctx);porch(B,ctx);lowWing(B,ctx);flank(B,ctx);roofs(B,ctx);forecourt(B,ctx);irving(B,ctx);sahouse(B,ctx);
  B.flag=0;B.emis=0}
