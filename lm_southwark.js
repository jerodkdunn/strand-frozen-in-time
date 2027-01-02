// Southwark Cathedral: thirteenth-century choir and crossing, Blomfield's nave of 1897, flint and Bath stone, the pinnacled tower over all.
// Shape from OpenCities (after Boris Bikes, MIT), within 0.75 m of the laser survey.
import{MAT}from'./builder.js?v=89e9b3a4';import{ocModel}from'./oc_kit.js?v=89e9b3a4';import D from'./oc_southwark.js?v=89e9b3a4';
const A=MAT.ASHLAR,R=MAT.RAG,LOOK={'1c1a18':[MAT.PLAIN,[30,29,28]],afa897:[R,[168,160,143]],'74716a':[R,[120,117,109]],'5d6469':[MAT.LEAD,[104,110,114]],'9e9786':[A,[176,167,146]],'737a80':[MAT.LEAD,[116,122,126]],'8b9196':[MAT.LEAD,[134,140,144]],beb7a5:[A,[198,189,168]],'8d877a':[R,[146,139,125]],'40362b':[MAT.PLAIN,[62,50,38]],'232e41':[MAT.PLAIN,[32,40,56]],b7af9e:[A,[188,180,160]],'55534f':[MAT.SLATE,[88,88,86]],e0b04a:[MAT.PLAIN,Object.assign([216,172,76],{mt:.85})],'969083':[A,[160,153,137]]};
export function plan({D:M}){for(const b of M.b)if(b.o===200496)b.hero='southwark'}
export function build(ctx){ocModel(ctx,D,LOOK)}
