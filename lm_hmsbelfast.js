// HMS Belfast in the Pool of London, bow upstream, with her dolphins, gangway and the pavilion on the Queen's Walk.
import{MAT}from'./builder.js?v=2b0547ed';import{Bel,area,D,L,A,G,W,M,DECK,FP}from'./lm_hmsbelfast_kit.js?v=2b0547ed';import{hull,fittings}from'./lm_hmsbelfast_hull.js?v=2b0547ed';import{turret,drum}from'./lm_hmsbelfast_guns.js?v=2b0547ed';import{bridge,masts,funnels,dress}from'./lm_hmsbelfast_top.js?v=2b0547ed';import{waist,gundecks,after,quarter,alongside}from'./lm_hmsbelfast_mid.js?v=2b0547ed';import{pier,clear}from'./lm_hmsbelfast_pier.js?v=2b0547ed';import{deck,open,solids}from'./lm_hmsbelfast_walk.js?v=2b0547ed';export{deck,open};
export const O=[2835.176,-349.56],X=[-.9585,.2851];
// the drawn river stands at .9; she was surveyed afloat at 3.2
export const DZ=-2.3;
const SHIP=new Set([200325]);for(let i=201124;i<=201142;i++)SHIP.add(i);const PAV=new Set([200324,201244]);
export function plan(ctx){const d=ctx.D;for(const b of d.b)if(SHIP.has(b.i)||SHIP.has(b.o)||PAV.has(b.i)||PAV.has(b.o))b.hero='hmsbelfast';clear(ctx)}
export function build(ctx){const B=ctx.B,K=new Bel(ctx,O,X,DZ);K.tone=.84;hull(K);fittings(K);
  K.kind('hero',25,0);drum(K,33,-.1,10.5,11.02,3.45,[104,114,128]);drum(K,23.3,0,12.7,13.36,3.45,[96,108,128]);
  const gA=[150,158,176],gB=[120,134,156];turret(K,33,-.1,11,-12,[33,33,33],{p:L,s:D,f:L,r:[150,160,172],b:[gA,[118,130,150],gA]});turret(K,23.3,0,13.35,-14,[40,40,40],{p:D,s:L,f:L,reg:[area(1,[[-6,-1],[-6,3],[-.9,3],[-1,2.3],[-1.7,1.5],[-2.2,.7],[-2.4,-.1],[-2.4,-1]],A)],r:[132,152,172],b:[[96,110,132],gA,gA]});
  bridge(K);waist(K);funnels(K);gundecks(K);after(K);
  K.kind('hero',-85,0);turret(K,-80.5,-.3,13,180,[9,9,11],{p:D,s:G,f:G,r:[150,172,170],b:[gB,G,G]});turret(K,-91.1,-.4,10.5,180,[31,13,31],{p:L,s:G,f:L,reg:[area(1,[[-6,-1],[-6,3],[1.5,3],[-.8,1.6],[-2.4,.6],[-3.4,-.2],[-3.5,-1]],D)],r:[156,172,176],b:[L,L,L]});
  masts(K);dress(K);quarter(K);alongside(K);
  K.wall([[62.5,0],[48,-5.2],[30,-8],[0,-9.4],[-60,-10],[-97,-8],[-97,8],[-60,10],[0,9.4],[30,8],[48,5.2]],0);solids(K);
  pier(ctx);B.flag=0;B.emis=0}
