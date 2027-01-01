// What is modelled by hand in each area: plan() edits the map data before building, build() adds the work, deck() raises the ground over bridges.
import'./gothic.js?v=cb00e8fb';
import{palacePlan,palace,palaceFar}from'./palace.js?v=cb00e8fb';
import{abbeyPlan,abbey,abbeyFar}from'./abbey.js?v=cb00e8fb';
import{wplan,wbridge,wdeck}from'./wbridge.js?v=cb00e8fb';
import{whitehallPlan,whitehall}from'./whitehall.js?v=cb00e8fb';
export const LANDMARKS={whitehall:{plan(ctx){palacePlan(ctx);abbeyPlan(ctx);wplan(ctx);whitehallPlan(ctx)},build(ctx){palace(ctx);abbey(ctx);wbridge(ctx);whitehall(ctx)},deck:wdeck,far(ctx){palaceFar(ctx);abbeyFar(ctx);const lo=ctx.B.low;ctx.B.low=true;wbridge({...ctx,raw:()=>8.5,glow:null,colliders:null});ctx.B.low=lo}}};
// drawn with the first piece, and hidden when the real thing arrives; order follows areas.json
export function standins(ctx){const{B}=ctx,raw=ctx.raw;Object.values(LANDMARKS).forEach((L,i)=>{if(!L.far)return;B.stand=i;L.far({...ctx,raw:()=>4.4});B.stand=null;B.flag=0;B.emis=0;B.p2=0;B.bake=false;B.R=null})}
export const STANDS=Object.keys(LANDMARKS);
