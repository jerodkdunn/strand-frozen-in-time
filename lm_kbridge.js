// Knightsbridge station and the junction round it: Park Mansions, the glass stair house, the main entrance in Brompton Road with the shops of its block, Harvey Nichols with the stair before it.
// Set out from street photographs of 2022-2026 (see CREDITS.txt) on the surveyed outlines.
import{kitFor}from'./lm_kbridge_kit.js?v=bfe8897f';
import{park,OUT}from'./lm_kbridge_park.js?v=bfe8897f';
import{estate,BLOCK}from'./lm_kbridge_estate.js?v=bfe8897f';
import{hn,HN}from'./lm_kbridge_hn.js?v=bfe8897f';
import{stn,stnPlan,PAV,WELLS}from'./lm_kbridge_stn.js?v=bfe8897f';
import{claim,inset}from'./lm_picc_kit.js?v=bfe8897f';
const near=(x,y)=>Math.hypot(x+2640,y+890)<75||Math.hypot(x+2776,y+1098)<16||Math.hypot(x+2678,y+968)<12;
// the surveyed heights still hold the pits of the rebuilding behind these fronts (to 6.4 m, the street being at 10): fill them evenly from the streets round about
function fill(D){const g=D.hc;if(!g)return;const ins=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c},away=(P,x,y)=>{if(ins(P,x,y))return 0;let m=99;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t))}return m};
  const v=g.v.slice(),bad=[];for(let j=1;j<g.ny-1;j++)for(let i=1;i<g.nx-1;i++){const x=g.x0+i*g.d,y=g.y0+j*g.d;if(x<-2710||x>-2530||y<-1015||y>-865)continue;if(away(BLOCK,x,y)<6||away(HN,x,y)<4)bad.push(j*g.nx+i)}
  for(const k of bad)v[k]=985;for(let n=0;n<500;n++)for(const k of bad)v[k]=(v[k-1]+v[k+1]+v[k-g.nx]+v[k+g.nx])/4;for(const k of bad)v[k]=Math.round(v[k]);g.v=v}
export function plan(ctx){const{D}=ctx;if(D.kbridge)return;D.kbridge=1;fill(D);
  claim(ctx,[12652,12673],'kbridge',[OUT,BLOCK,HN,inset(PAV,-.5),...WELLS.map(w=>{const P=w.P,e=.5;return[P(-e,-w.W/2-e),P(w.L+e,-w.W/2-e),P(w.L+e,w.W/2+e),P(-e,w.W/2+e)]})],{keep:['bus','car','cab']});
  // the plain markers and stairs that stood here before
  if(D.tube)D.tube=D.tube.filter(t=>!near(t[0],t[1])&&!near(t[0]/100,t[1]/100));if(D.steps)D.steps=D.steps.filter(t=>!near(t[0],t[1])&&!near(t[0]/100,t[1]/100));if(D.stairs)D.stairs=D.stairs.filter(t=>{const p=Array.isArray(t[0])?t[0]:t;return!near(p[0],p[1])&&!near(p[0]/100,p[1]/100)});
  stnPlan(ctx)}
export function build(ctx){const K=kitFor(ctx),{B}=K;const z=()=>{B.ao=1;B.emis=0;B.flag=0;B.R=null;B.bake=false};z();stn(ctx,K);z();park(ctx,K);z();estate(ctx,K);z();hn(ctx,K);z()}
