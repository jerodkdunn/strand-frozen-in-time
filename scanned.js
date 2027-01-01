// Statues and fountains that come from real scans (or small sculpted pieces): each entry of scans_*.js names a figure and says where it stands.
//   {k:'sc_name', at:[x,y], hd:compass heading, h:its feet above the ground, look:[...], r:clear space, foot(ctx,x,y,g){its plinth or basin}, more:[{k,dx,dy,h,hd,look}]}
import{SC as A}from'./scans_a.js?v=563ccca5';import{SC as B}from'./scans_b.js?v=563ccca5';
const ALL=[...A,...B],within=(e,[x0,y0,x1,y1])=>e.at[0]>=x0&&e.at[0]<x1&&e.at[1]>=y0&&e.at[1]<y1;
export function scansIn(box){const L=ALL.filter(e=>within(e,box));if(!L.length)return null;
  const near=(x,y)=>L.some(e=>Math.hypot(e.at[0]-x,e.at[1]-y)<(e.r||1.4));
  return{plan(ctx){const D=ctx.D;if(D.pt?.tree){const keep=D.pt.tree.map(t=>!near(t[0],t[1]));D.pt.tree=D.pt.tree.filter((_,i)=>keep[i]);if(D.th)D.th=D.th.filter((_,i)=>keep[i])}
      for(const k in ctx.inst)if(Array.isArray(ctx.inst[k]))ctx.inst[k]=ctx.inst[k].filter(q=>typeof q[0]!=='number'||!near(q[0],q[1]))},
    build(ctx){const S=ctx.statues??=[];for(const e of L){const[x,y]=e.at,g=ctx.GH(x,y);ctx.B.bake=false;ctx.B.flag=0;e.foot?.(ctx,x,y,g);ctx.B.bake=false;
      if(e.k)S.push({k:e.k,fig:1,x,y,h:g+(e.h||0),hd:e.hd||0,s:e.s||1,look:e.look});
      for(const m of e.more||[])S.push({k:m.k,fig:1,x:x+m.dx,y:y+m.dy,h:g+(m.h||0),hd:m.hd||0,s:m.s||1,look:m.look||e.look});
      if(e.post!==0)ctx.colliders.push([x,y,e.post||.8])}}}}
