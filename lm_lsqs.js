// Leicester Square: the garden and the south and west sides. Each part has its own file; this one claims the survey's buildings and sets the order.
import{claim,inside}from'./lm_marylebone_kit.js?v=2b0547ed';import{gardenPlan,gardenBuild}from'./lm_lsqs_garden.js?v=2b0547ed';import{radBuild}from'./lm_lsqs_rad.js?v=2b0547ed';import{fanumBuild}from'./lm_lsqs_w.js?v=2b0547ed';import{londonerBuild}from'./lm_lsqs_o.js?v=2b0547ed';import{numberOneBuild}from'./lm_lsqs_n.js?v=2b0547ed';import{kioskBuild,kioskDeck}from'./lm_lsqs_kiosk.js?v=2b0547ed';
export function plan(ctx){if(ctx.guest)return;gardenPlan(ctx);claim(ctx,[517,518,533,1621,1622],'lsqs')}
export function deck(x,y,raw){return kioskDeck(x,y,raw)}
export function build(ctx){gardenBuild(ctx);kioskBuild(ctx);radBuild(ctx);fanumBuild(ctx);londonerBuild(ctx);numberOneBuild(ctx)}
