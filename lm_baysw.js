// The top of Queensway: Queensway Station under the Hilton hotel, Bayswater Station, and the street fronts between them.
import{MAT}from'./builder.js?v=89e9b3a4';
import{ug,claim}from'./lm_ug_kit.js?v=89e9b3a4';
import{hotel,RING}from'./lm_baysw_hotel.js?v=89e9b3a4';
import{plan as fronts,street}from'./lm_baysw_street.js?v=89e9b3a4';
import{chapel}from'./lm_baysw_chapel.js?v=89e9b3a4';
import{station,CAN}from'./lm_baysw_stn.js?v=89e9b3a4';
export const NUM=[6535,6417];
export function plan(ctx){fronts(ctx);for(const b of ctx.D.b)if(b.fs&&!b.fs.length)delete b.fs;const b=ctx.D.b.find(b=>b.i===6418);if(b){b.h=6.5;delete b.fs;b.e[2]=0;b.nh[2]=99}trees(ctx.D);claim(ctx,NUM,'baysw',[RING,CAN])}
// The survey's laser took lamp columns and baskets for trees: the street has five, set where the photographs show them.
function trees(D){const T=D.pt?.tree,H=D.th;if(!T||!H)return;const K=[],U=[],kx=y=>-4464-.2*(y-97);T.forEach((t,i)=>{if(t[1]>66&&t[1]<256&&Math.abs(t[0]-kx(t[1])+(t[1]<100?4:6))<11)return;K.push(t);U.push(H[i])});for(const[x,y,h]of[[-4475.3,138.3,6006070],[-4499.1,222,2006050],[-4482.7,164.8,7004100],[-4464.7,111.2,9004150],[-4495.98,192.5,4006040]]){K.push([x,y]);U.push(h)}D.pt.tree=K;D.th=U}
export function build(ctx){const K=ug(ctx);floor(ctx,K);hotel(ctx,K);station(ctx,K);street(ctx,K);chapel(ctx,K)}
// paving under the hotel's outline, where the front stands a little inside it
function floor(ctx,K){const{B,at,fr,set}=K;at(fr(RING[0],RING[1]),1,'base');set(MAT.FLAGS,[204,196,182]);B.poly(RING,[],26.985,1,ctx.triF)}
