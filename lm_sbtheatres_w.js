// The western half of the South Bank theatres, which stands in the first piece of the map: Royal Festival Hall, Queen Elizabeth Hall and Purcell Room,
// Hayward Gallery, BFI Southbank under Waterloo Bridge with the book market, and the street-food yard.
import{rfh}from'./lm_sbtheatres_rfh.js?v=2b0547ed';
import{qeh}from'./lm_sbtheatres_qeh.js?v=2b0547ed';
import{hay}from'./lm_sbtheatres_hay.js?v=2b0547ed';
import{bfi}from'./lm_sbtheatres_bfi.js?v=2b0547ed';
import{clearSite}from'./lm_sbtheatres_site.js?v=2b0547ed';
const MINE=new Set([1667,1668,1675,1676,1677]);// the map's own numbers: 400029, 400232, 400355, 400356, 400357
export function plan(ctx){for(const b of ctx.D.b)if(MINE.has(b.i))b.hero='sbtheatres';clearSite(ctx)}
export function build(ctx){rfh(ctx);qeh(ctx);hay(ctx);bfi(ctx)}
