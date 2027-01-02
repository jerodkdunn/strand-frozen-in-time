// Leicester Square: the garden and the south and west sides. Each part has its own file; this one claims the survey's buildings and sets the order.
import{claim,inside}from'./lm_marylebone_kit.js?v=b81dfdda';import{gardenPlan,gardenBuild}from'./lm_lsqs_garden.js?v=b81dfdda';import{radBuild}from'./lm_lsqs_rad.js?v=b81dfdda';import{fanumBuild}from'./lm_lsqs_w.js?v=b81dfdda';import{londonerBuild}from'./lm_lsqs_o.js?v=b81dfdda';import{numberOneBuild}from'./lm_lsqs_n.js?v=b81dfdda';import{kioskBuild,kioskDeck}from'./lm_lsqs_kiosk.js?v=b81dfdda';
export function plan(ctx){if(ctx.guest)return;gardenPlan(ctx);claim(ctx,[517,518,533,1621,1622],'lsqs')}
export function deck(x,y,raw){return kioskDeck(x,y,raw)}
export function build(ctx){gardenBuild(ctx);kioskBuild(ctx);radBuild(ctx);fanumBuild(ctx);londonerBuild(ctx);numberOneBuild(ctx)}
