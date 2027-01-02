// The crossroads at Tottenham Court Road station: the open corner of the Underground with the building over it, the Dominion Theatre opposite, the striped houses on the north-west corner and the stair in front of the theatre.
// Measured from street photographs (see CREDITS.txt). x east, y north, h metres above sea level.
import{newBuilding,HALL,OUTLINE,inHall,hallDeck}from'./lm_tcrcorner_sp.js?v=aeb3b9e0';
import{dominion,DOM,stairPlan,stairDeck}from'./lm_tcrcorner_dom.js?v=aeb3b9e0';
import{northWest,NW,NWID}from'./lm_tcrcorner_nw.js?v=aeb3b9e0';
import{MAT}from'./builder.js?v=aeb3b9e0';
import{inside}from'./lm_cx_kit.js?v=aeb3b9e0';
const SP=[31511,31509,31513];
export const open=(x,y)=>inHall(x,y);
export function deck(x,y){if(x>-609&&x<-540&&y>650&&y<724)return hallDeck(x,y);return stairDeck(x,y)}
export function plan(ctx){const{D}=ctx;if(D.tcrcorner)return;D.tcrcorner=1;
  for(const b of D.b)if((SP.includes(b.i)||NWID.includes(b.i)))b.hero='tcrcorner';stairPlan(ctx);
  // the survey's own rail round the old stair goes
  const at=([x,y])=>x>-530.5&&x<-522&&y>744&&y<754.5;D.fence=(D.fence||[]).filter(f=>!f[1].some(at));if(D.stairs)D.stairs=D.stairs.filter(([a])=>!at([(a[0]+a[2])/200,(a[1]+a[3])/200]))}
export function build(ctx){const{B}=ctx;B.bake=false;B.R=null;B.flag=0;B.emis=0;B.ao=1;
  const I=ctx.inst,Z=[OUTLINE,...DOM,...NW,[[-529.2,753],[-525,753.2],[-524.6,745.2],[-528.8,745]],[[-520.1,745.9],[-515.4,747],[-514.8,744],[-519.5,742.9]]],gone=(x,y)=>Z.some(p=>inside(p,x,y));for(const k in I||{})if(Array.isArray(I[k]))I[k]=I[k].filter(p=>!(Array.isArray(p)&&typeof p[0]==='number'&&gone(p[0],p[1])));
  // the pavement is drawn up to the survey's outlines; where the real walls stand back from those, flags fill the strip between
  B.m=MAT.YORK;B.c=[142,137,129];B.flag=1;for(const P of[OUTLINE,...DOM,...NW]){let A=0;P.forEach((a,i)=>{const b=P[(i+1)%P.length];A+=a[0]*b[1]-b[0]*a[1]});const k=Math.sign(A);P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.05)return;const tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l,nx=ty*k,ny=-tx*k,n=Math.max(1,Math.ceil(l/4)),V=[];B.sel(Math.floor(a[0]/160)*160+80,Math.floor(a[1]/160)*160+80,'ground');
    for(let j=0;j<=n;j++)for(const d of[-1.3,1.7]){const e=d>0?(j===0?-.9:j===n?.9:0):0,x=a[0]+tx*(l*j/n+e)+nx*d,y=a[1]+ty*(l*j/n+e)+ny*d;V.push(B.v(x,y,Math.min(ctx.raw(x,y)-.03,P===OUTLINE&&d<0?25.09:99),0,0,1,x,y,0,0,1))}
    for(let j=0;j<n;j++){const q=V.slice(j*2,j*2+4);if(k>0){B.tri(q[0],q[1],q[3]);B.tri(q[0],q[3],q[2])}else{B.tri(q[0],q[3],q[1]);B.tri(q[0],q[2],q[3])}}})}B.flag=0;
  newBuilding(ctx);dominion(ctx);northWest(ctx)}
