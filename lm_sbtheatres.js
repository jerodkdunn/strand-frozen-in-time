// The National Theatre, which stands in the eastern piece of the map. The rest of the South Bank theatres are in lm_sbtheatres_w.js.
import{clearSite}from'./lm_sbtheatres_site.js?v=4d62eca2';
import{nt}from'./lm_sbtheatres_nt.js?v=4d62eca2';
const ROWS=[231,...Array.from({length:16},(_,i)=>1077+i)].map(i=>400000+i),MINE=new Set(ROWS);
export function plan(ctx){for(const b of ctx.D.b)if(MINE.has(b.i)||b.o!=null&&MINE.has(b.o))b.hero='sbtheatres';clearSite(ctx)}
export function build(ctx){nt(ctx)}
