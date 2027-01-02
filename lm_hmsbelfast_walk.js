// Where visitors can walk: up the ramp, past the doors, out along the gangway and down the brow to her quarterdeck. Heights in map metres.
import{BD,HK}from'./lm_hmsbelfast_lines.js?v=4d62eca2';
const O=[2835.176,-349.56],X=[-.9585,.2851],DZ=-2.3,G=[2866,-415];
export const FOOT=3.67,HEAD=5.9,R0=[2873.9,-430],R1=[2858.9,-427.1];
// straight pieces: from, to, half width, height at each end
const g=(x,y)=>[G[0]+x,G[1]+y],RUN=[[R0,R1,1.15,FOOT,HEAD],[g(-2.2,-12.4),g(.3,-1.5),.85,5.17,6],[g(-1.6,-.15),g(1.4,-.15),1.3,6,6],[g(1.3,-.2),g(60.3,1.2),1.15,6,6.75],[g(63.55,3.9),g(69.35,28.3),1.1,6.75,5.72],[g(69.2,27.7),g(69.75,30.2),1.1,5.74,5.47]];
const POLY=[[[[-1.3,-2.65],[12.9,-2.3],[12.9,-.45],[-1.3,-.45]].map(([a,b])=>[2847.09+a*.9643+b*.2653,-422.89-a*.2653+b*.9643]),HEAD],[[g(60.1,-.1),g(64.6,-.1),g(65,3.6),g(64.7,4.4),g(62.3,4.4),g(60.1,2.5)],6.75]];
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export function deck(x,y){if(x<2840||x>2962||y<-432||y>-370)return null;
  for(const[p,h]of POLY)if(inP(p,x,y))return h;
  {const a=x-O[0],b=y-O[1],s=a*X[0]+b*X[1],t=b*X[0]-a*X[1];if(s>-119.5&&s<-97&&Math.abs(t)<BD(s)-.25)return HK(s)+DZ+.01}
  for(const[a,b,w,ha,hb]of RUN){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),t=((x-a[0])*dx+(y-a[1])*dy)/L;if(t>=-.02&&t<=L+.02&&Math.abs((x-a[0])*dy-(y-a[1])*dx)/L<=w)return ha+(hb-ha)*Math.min(1,Math.max(0,t/L))}
  return null}
export const open=(x,y)=>deck(x,y)!=null;
// things standing on the quarterdeck, in the ship's frame
export function solids(K){K.wall([[-108.4,-4.2],[-103.5,-4.2],[-103.5,-1.6],[-108.4,-1.6]]);K.wall([[-100.6,1.2],[-98.4,1.2],[-98.4,2.8],[-100.6,2.8]]);K.wall([[-110.9,.6],[-109.6,.6],[-109.6,2],[-110.9,2]]);for(const[x,y,r]of[[-102.15,5.3,.6],[-102.15,-5.6,.6],[-112.15,3.9,.6],[-112.15,-3.9,.6],[-116.15,2.6,.6],[-116.15,-2.6,.6],[-113.5,0,.7]])K.ctx.colliders.push([...K.map(x,y).slice(0,2),r])}
