// Waterloo Station: the Victory Arch and the long curved office front, the ridged roof over the concourse and platforms, and the shell of the 1993 international hall.
// Shapes from OpenCities, whose plan and heights come from the national laser survey.
import{MAT}from'./builder.js?v=2b0547ed';
import{ocModel}from'./oc_kit.js?v=2b0547ed';
import D from'./oc_waterloo.js?v=2b0547ed';
const A=MAT.ASHLAR,LOOK={ddd7c9:[A,[212,206,190]],cfc9ba:[A,[200,194,178]],d9d4c6:[A,[208,202,186]],'38424a':'glass','414c54':'glass','2c2e30':[MAT.PLAIN,[38,40,42]],'8d9294':[MAT.LEAD,[132,136,138]],b3ab9c:[A,[172,164,148]],cfc6b3:[MAT.PLAIN,[150,150,140]],'8d6f58':[MAT.BRICK,[140,104,80]],'55504b':[MAT.PLAIN,[78,74,70]],'8f8f8a':[MAT.LEAD,[140,142,140]],a9b4b8:[MAT.LEAD,[150,160,164]],dcdcd6:[MAT.STUCCO,[208,208,202]],'7d8d96':[MAT.LEAD,[112,126,134]]};
export function plan({D:M}){for(const b of M.b)if([400053].includes(b.i)||[400053].includes(b.o))b.hero='waterloo'}
export function build(ctx){ocModel(ctx,D,LOOK)}
