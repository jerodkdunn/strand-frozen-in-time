// County Hall, between the London Eye and Westminster Bridge: Ralph Knott's river front with its great recessed crescent, six floors under a steep tiled roof.
// Shapes from OpenCities, whose plan and heights come from the national laser survey.
import{MAT}from'./builder.js?v=9e65f2b7';
import{ocModel,core}from'./oc_kit.js?v=9e65f2b7';
import D from'./oc_county.js?v=9e65f2b7';
const A=MAT.ASHLAR,LOOK={d8d2c4:[A,[206,200,184]],efece3:[MAT.STUCCO,[222,218,206]],dfdacd:[A,[212,206,192]],b0aa9f:[A,[170,164,150]],cdc6b6:[A,[196,189,172]],a9a297:[MAT.GRANITE,[150,146,136]],'39434b':'glass','33302e':[MAT.PLAIN,[40,38,36]],'7fbfa3':[MAT.LEAD,[120,164,142]],'8fcab0':[MAT.LEAD,[132,172,150]],'83827f':[MAT.LEAD,[126,128,128]],'573b2e':[MAT.SLATE,[122,72,52]]};
export function plan({D:M}){for(const b of M.b)if([401066,400017,400018].includes(b.i)||[401066].includes(b.o))b.hero='countyhall'}
export function build(ctx){ocModel(ctx,D,LOOK);const b=ctx.D.b.find(b=>b.i===401066);if(b){const r=[];for(let k=0;k<b.p.length;k+=2)r.push([b.p[k]/100,b.p[k+1]/100]);core(ctx,r,3.5,26.5,2.2,[196,190,176])}}
