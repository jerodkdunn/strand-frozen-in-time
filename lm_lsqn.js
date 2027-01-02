// North side of Leicester Square, west to east: the Empire, Queen's House, Victory House, a low shop, Bella Italia, and the Vue West End with its two carved reliefs.
// Survey outlines replaced: 28255, 28254, 28252 with 28253, 27368, 27369, 27370.
import{begin,S}from'./lm_haymarket_kit.js?v=3d391b97';
import{vh}from'./lm_lsqn_vh.js?v=3d391b97';
import{qh}from'./lm_lsqn_qh.js?v=3d391b97';
import{emp}from'./lm_lsqn_emp.js?v=3d391b97';
import{vue,bella}from'./lm_lsqn_vue.js?v=3d391b97';
export const NUM=[1620,532,531,530,3,4,5];
const KEEP=[[[-554.4,127.25],[-545.0,110.3],[-532.3,118],[-532.5,116.4],[-513.6,126.7],[-515.4,131.24],[-531.02,157.11],[-548.1,185.71],[-592.94,160.38],[-587.63,151.6],[-582.17,154.65],[-571.07,135.19],[-586.85,125.78],[-581.04,113.61],[-556.7,127.63]],[[-517.2,155.2],[-504.9,133.2],[-503.5,131.8],[-490.4,139.6],[-487.2,143.8],[-486.6,146.9],[-480.8,148.9],[-461.4,156.5],[-471.78,208.45],[-473.86,210.28],[-497.34,206.32],[-496.35,200.83],[-494.69,201.17],[-487.67,166.22],[-490,165.56],[-491.13,171.19],[-499.52,163.89],[-500.05,164.79],[-506.47,161.41]]];
const inside=(x,y,e=0)=>KEEP.some(p=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));if(Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)<e)return true}return c});
export function plan(c){const D=c.D;for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='lsqn';
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],.6));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const k of['person','lamp','bench','car','bin','cab','bike'])if(c.inst?.[k])c.inst[k]=c.inst[k].filter(q=>!inside(q[0],q[1],.35))}
export function build(c){begin(c);const B=c.B,T=(n,f)=>{if(!globalThis.PROF)return f();const t=()=>{let v=0;for(const q of B.chunks.values())v+=q.tris;return v},a=t();f();console.log(n,t()-a)};
  T('Empire',emp);T('Queen\'s House',qh);T('Victory House',vh);T('Bella Italia',bella);T('Vue',vue);B.bake=false;B.R=null;B.emis=0}
