// The White Tower and the inner ward of the Tower of London.
import{init,hyp}from'./lm_whitetower_kit.js?v=9e65f2b7';
import{keep,walls}from'./lm_whitetower_keep.js?v=9e65f2b7';
import{ground,plan as planGround,deck,inside}from'./lm_whitetower_ground.js?v=9e65f2b7';
import{waterloo,fusiliers}from'./lm_whitetower_barracks.js?v=9e65f2b7';
export{deck};
import{chapel,hospital,armouries,green}from'./lm_whitetower_houses.js?v=9e65f2b7';
// survey rows drawn here
const OWN=[200332,200334,200335,200337,200338,200360,200361,200362,200364,200372,200734,200741,200742,200745,200761,200733].filter(i=>i!==200733);
const wide=(x,y)=>x>3128&&x<3296&&y>-256.5&&y<-112&&deck(x,y)!=null;
export function plan(ctx){const{D,inst}=ctx;planGround(D);for(const b of D.b)if(OWN.includes(b.i)||OWN.includes(b.o))b.hero='whitetower';
  const T=D.pt?.tree,ghost=[[3245.6,-195],[3179.1,-150.7],[3267.4,-236.1],[3243.6,-228.1],[3171.6,-212.9],[3174.4,-202.4],[3175.2,-188.4],[3181.6,-182.8],[3234.7,-144.6],[3292.8,-187.5],[3172.7,-230.6],[3159.6,-132.6],[3164.6,-123.7],[3295.7,-145.5],[3294.7,-130.5],[3181.6,-121.6],[3268.8,-259.4],[3269.8,-252.4]];if(T){const k=T.map(([x,y])=>!(wide(x,y)&&ghost.some(g=>hyp(g[0]-x,g[1]-y)<.7)));D.pt.tree=T.filter((_,i)=>k[i]);D.th=D.th.filter((_,i)=>k[i]);for(const[x,y,h]of ADD){D.pt.tree.push([x,y]);D.th.push(h)}}
  for(const S of[D.inst,inst])for(const k of['lamp','bench','bin','car','cab','bus','bike','bollard'])if(S?.[k])S[k]=S[k].filter(q=>!wide(q[0],q[1]));for(const k of['bench','waste_basket','street_lamp'])if(D.pt?.[k])D.pt[k]=D.pt[k].filter(q=>!wide(q[0],q[1]));
  if(D.fence)D.fence=D.fence.filter(f=>!f[1].some(p=>wide(p[0],p[1])));if(D.gates)D.gates=D.gates.filter(p=>!wide(p[0],p[1]));if(D.stairs)D.stairs=D.stairs.filter(s=>!wide(s[0][0]/100,s[0][1]/100))}
const ADD=[[3240.3,-233.5,20400250],[3273,-233.2,6006065],[3182.6,-151.5,9000130],[3171.6,-213.8,10000155],[3170,-202,10000150],[3171,-189,10000155],[3248.3,-191.6,9004092]];
export function build(ctx,note=()=>{}){init(ctx);ground();note('ground');keep();const W=walls();W.forEach((p,i)=>ctx.colliders.push(['w',...p,...W[(i+1)%W.length]]));note('keep');waterloo();note('waterloo');fusiliers();note('fusiliers');chapel();note('chapel');hospital();note('hospital');armouries();note('armouries');green();note('green')}
