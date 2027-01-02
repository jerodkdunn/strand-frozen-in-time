// The two curtain walls of the Tower of London with their towers and gates, the moat, the lanes between the walls and the wharf.
import{init}from'./lm_towerwalls_kit.js?v=2b0547ed';
import{plan as planGround,deck,open,ground}from'./lm_towerwalls_ground.js?v=2b0547ed';
import{west,north,east,bastions,houses,south}from'./lm_towerwalls_outer.js?v=2b0547ed';
import{curtains,northTowers,eastTowers,westTowers}from'./lm_towerwalls_inner.js?v=2b0547ed';
import{middle,byward,bloody,wakefield,stthomas,small}from'./lm_towerwalls_gates.js?v=2b0547ed';
export{deck,open};
// survey rows drawn here: every castle row the White Tower's piece leaves, save what stands outside the moat
const KEEP=[200345,200346,200347,200357,200359,200376,200377,200378,200380,200393,200394,200758,200772,200774];
export function plan(ctx){const{D,inst}=ctx;planGround(D,inst);for(const b of D.b){const o=b.o??b.i;if(o<200326||o>200776||b.hero||KEEP.includes(o))continue;let x=0,y=0;const k=b.p.length/2;for(let i=0;i<b.p.length;i+=2){x+=b.p[i]/100/k;y+=b.p[i+1]/100/k}if(open(x,y))b.hero='towerwalls'} /* only what stands inside the moat: the same run of numbers goes on over the streets around */}
export function build(ctx,note=()=>{}){init(ctx);ground();note('ground');west();north();east();note('outer');bastions();note('bastions');houses();note('houses');south();note('south');curtains();note('curtains');northTowers();note('north');eastTowers();note('east');westTowers();note('west');middle();note('middle');byward();note('byward');bloody();wakefield();note('bloody');stthomas();note('stthomas');small();note('small')}
