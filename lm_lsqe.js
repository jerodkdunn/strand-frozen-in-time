// The east side of Leicester Square and the mouth of Irving Street, from the glass drum over Burger King to The Terrace.
// Measured from street photographs (Mapillary, CC BY-SA 4.0) whose cameras were solved against the surveyed walls, and from the laser heights.
import{claim}from'./lm_picc_kit.js?v=1696f85c';
import{hands}from'./lm_lsqe_kit.js?v=1696f85c';
import{odeon}from'./lm_lsqe_odeon.js?v=1696f85c';
import{moon,global,irvingNorth}from'./lm_lsqe_south.js?v=1696f85c';
import{drum,market,jollibee}from'./lm_lsqe_north.js?v=1696f85c';
import{irvingSouth}from'./lm_lsqe_irving.js?v=1696f85c';
const MINE=[529,528,523,524,522,521,520,519,506,508,509,510];
export function plan(ctx){const D=ctx.D,S=new Set(MINE),rings=[];
  for(const b of D.b)if(S.has(b.i)){const p=[];for(let i=0;i<b.p.length;i+=2)p.push([b.p[i]/100,b.p[i+1]/100]);rings.push(p)}
  // the canopy, the blinds and the tables outside stand on the pavement: nothing else may
  rings.push([[-485.6,118.5],[-481.9,92.2],[-476.4,49],[-473.6,27.5],[-468.5,23.5],[-432.5,16.6],[-431.5,20],[-466,30],[-478,118.6]],[[-432.6,7.2],[-462,13.2],[-479.5,16.6],[-479,12],[-432.6,3.5]],[[-484.6,122],[-483.6,128.6],[-478.9,133.6],[-472,134.8],[-472,130],[-479,120]]);
  claim(ctx,MINE,'lsqe',rings);
  // photographs of 2022 and 2026 show no tree on the paving before the cinema's north end nor in the western half of Irving Street
  const T=[[-489.8,93],[-459.7,20.3],[-439.8,15.8],[-440.9,12.8]];if(D.pt?.tree){const k=D.pt.tree.map(t=>!T.some(q=>Math.hypot(t[0]-q[0],t[1]-q[1])<1.2));if(D.th)D.th=D.th.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}}
export function build(ctx){const H=hands(ctx),{B}=ctx;
  for(const f of[drum,market,jollibee,odeon,moon,global,irvingNorth,irvingSouth]){B.sel(-474,80,'hero');B.ao=1;B.R=null;B.emis=0;B.flag=0;B.bake=false;f(ctx,H)}
  B.ao=1;B.emis=0;B.flag=0;B.bake=false}
