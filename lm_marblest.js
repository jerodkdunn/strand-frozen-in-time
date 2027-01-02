// The north side of Marble Arch: the Cumberland hotel (F. J. Wills, 1933) with the Underground station and shops in its foot, the corner blocks between
// Great Cumberland Place and Edgware Road (One Great Cumberland Place, Marble Arch Place and its round-ended tower), the gateway stair in Park Lane and the old subway pavilion on the island.
// Set out from street photographs of 2023-2026 (see CREDITS.txt) on the surveyed outlines.
import{mk}from'./lm_marblest_kit.js?v=89e9b3a4';
import{hotel,hotelPlan}from'./lm_marblest_hotel.js?v=89e9b3a4';
import{west,westPlan}from'./lm_marblest_west.js?v=89e9b3a4';
import{park,parkPlan,deck}from'./lm_marblest_park.js?v=89e9b3a4';
export{deck};
export function plan(ctx){if(ctx.D.marblest)return;ctx.D.marblest=1;hotelPlan(ctx);westPlan(ctx);parkPlan(ctx)}
export function build(ctx){const K=mk(ctx),{B}=K;B.ao=1;B.emis=0;B.flag=0;B.R=null;B.bake=false;hotel(ctx,K);west(ctx,K);park(ctx,K);B.bake=false;B.flag=0;B.emis=0;B.ao=1}
