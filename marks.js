// Landmarks modelled one file each (lm_<key>.js). at: map position; the piece of the city that holds it draws it. r: how far its site reaches, so
// that the neighbouring pieces clear their share of the ground too. Only the pieces that need a file fetch it.
import{scansIn}from'./scanned.js?v=096c7a4c';
export const MARKS={
  soho:{at:[-665.6,610.5],r:6,load:()=>import('./lm_soho.js?v=096c7a4c')},
  marble:{at:[-2517.5,367.1],r:30,load:()=>import('./lm_marble.js?v=096c7a4c')},
  animals:{at:[-2415.4,134.2],r:30,load:()=>import('./lm_marble.js?v=096c7a4c').then(m=>m.warAnimals)},
  wcath:{at:[-1200,-1556],r:120,load:()=>import('./lm_wcath.js?v=096c7a4c')},
  kings:{at:[-206.8,-1182.9],r:80,load:()=>import('./lm_kings.js?v=096c7a4c')},
  circus:{at:[-824.3,10.7],r:60,load:()=>import('./lm_circus.js?v=096c7a4c')},
  hydecorner:{at:[-1950,-800],r:200,load:()=>import('./lm_hydecorner.js?v=096c7a4c')},
  temple:{at:[-3702.56,-384.04],r:20,load:()=>import('./lm_temple.js?v=096c7a4c')},
  albert:{at:[-3821.35,-819.45],r:45,load:()=>import('./lm_albert.js?v=096c7a4c')},
  alberthall:{at:[-3801.96,-975.02],r:125,load:()=>import('./lm_albert.js?v=096c7a4c')},
  paddington:{at:[-3717.1,723.4],r:320,load:()=>import('./lm_paddington.js?v=096c7a4c')},
  lanes:{at:[-2090,-822],r:45,load:()=>import('./lm_lanes.js?v=096c7a4c')},
  hilton:{at:[-1910,-468],r:76,load:()=>import('./lm_hilton.js?v=096c7a4c')},
  korea:{at:[-92.3,-676.1],r:80,load:()=>import('./lm_korea.js?v=096c7a4c')},
  selfridges:{at:[-2094.4,522.6],r:95,load:()=>import('./lm_selfridges.js?v=096c7a4c')},
  rcj:{at:[655,423],r:165,load:()=>import('./lm_rcj.js?v=096c7a4c')},
  hall:{at:[-232,-1100],r:110,load:()=>import('./lm_hall.js?v=096c7a4c')},
  boudicca:{at:[-79.63,-966.83],r:12,load:()=>import('./lm_boudicca.js?v=096c7a4c')},
  vicmem:{at:[-1247.5,-884.7],r:45,load:()=>import('./lm_vicmem.js?v=096c7a4c')},
  bpalace:{at:[-1338.6,-933.6],r:190,load:()=>import('./lm_bpalace.js?v=096c7a4c')},
};
export async function marksIn([x0,y0,x1,y1]){const out=[];for(const k in MARKS){const{at:[x,y],r=0,load}=MARKS[k],own=x>=x0&&x<x1&&y>=y0&&y<y1;if(!own&&(x<x0-r||x>x1+r||y<y0-r||y>y1+r))continue;const m=await load();if(own)out.push(m);else if(m.plan)out.push({plan:m.plan,deck:m.deck,open:m.open,build(){}})}const s=scansIn([x0,y0,x1,y1]);if(s)out.push(s);return out}
