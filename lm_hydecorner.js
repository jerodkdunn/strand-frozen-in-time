// Hyde Park Corner: the Wellington Arch and the memorials round it
import{artillery,RA}from'./lm_hydecorner_artillery.js?v=3c857997';
import{arch,WA}from'./lm_hydecorner_arch.js?v=3c857997';
import{bomber,BC}from'./lm_hydecorner_bomber.js?v=3c857997';
import{screen,apsley,SC,AH}from'./lm_hydecorner_burton.js?v=3c857997';
import{small,WE,MG,NZ}from'./lm_hydecorner_small.js?v=3c857997';
const GONE=new Set([11516,11518,11524,11513,11514,11515]);
// ground kept clear of trees, people and lamps: [centre x, y, direction of local x, half x, half y]
const CLEAR=[[RA.o[0]+.9,RA.o[1]-2.5,RA.X,5.6,11.6],[...WA.o,WA.X,11.6,9.8],[...BC.o,BC.X,12.2,9.8],[BC.o[0]+6.5*.591,BC.o[1]-6.5*.8065,BC.X,7.6,8.6],[BC.o[0]+4*BC.X[0]-2.4*.591,BC.o[1]+4*BC.X[1]+2.4*.8065,BC.X,38,2],[...SC.o,SC.X,27.2,4],[AH.o[0]-14.8*.3315,AH.o[1]+14.8*.9435,AH.X,21,16.5],[...WE.o,WE.X,3.4,4],[...MG.o,MG.X,3.6,2.2],[...NZ.o,NZ.X,6.5,5.5]];
const inside=(x,y,m=0)=>CLEAR.some(([a,b,X,w,l])=>{const u=x-a,v=y-b;return Math.abs(u*X[0]+v*X[1])<w+m&&Math.abs(-u*X[1]+v*X[0])<l+m});
export function plan(ctx){const{D,inst:I}=ctx;for(const b of D.b)if(GONE.has(b.i))b.hero='hydecorner';
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],1.2));D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const n in I)if(Array.isArray(I[n]))I[n]=I[n].filter(q=>!Array.isArray(q)||!inside(q[0],q[1],.4));
}
export function build(ctx){artillery(ctx);arch(ctx);bomber(ctx);screen(ctx);apsley(ctx);small(ctx)}
