// Statues and fountains that come from real scans (or small sculpted pieces): each entry of scans_*.js names a figure and says where it stands.
//   {k:'sc_name', at:[x,y], hd:compass heading, h:its feet above the ground, look:[...], r:clear space, foot(ctx,x,y,g){its plinth or basin}, more:[{k,dx,dy,h,hd,look}]}
import{SC as A}from'./scans_a.js?v=dd270d3e';import{SC as B}from'./scans_b.js?v=dd270d3e';
const ALL=[...A,...B],within=(e,[x0,y0,x1,y1])=>e.at[0]>=x0&&e.at[0]<x1&&e.at[1]>=y0&&e.at[1]<y1;
export function scansIn(box){const L=ALL.filter(e=>within(e,box));if(!L.length)return null;
  const near=(x,y)=>L.some(e=>Math.hypot(e.at[0]-x,e.at[1]-y)<(e.r||1.4));
  return{plan(ctx){const D=ctx.D;
      // gap: half the width of an opening in any railing that runs through the piece (benches or walls stand there instead)
      for(const e of L)if(e.gap&&D.fence)D.fence=D.fence.flatMap(f=>{const[x,y]=e.at,l=f[1],O=[];let c=[l[0]],hit=0;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],u=b[0]-a[0],v=b[1]-a[1],n=Math.hypot(u,v)||1e-9,t=((x-a[0])*u+(y-a[1])*v)/n,d=Math.abs((x-a[0])*v-(y-a[1])*u)/n,w=Math.sqrt(Math.max(0,e.gap**2-d*d)),p=Math.max(0,t-w),q=Math.min(n,t+w);
        if(d<1.2&&w>0&&q>p){hit=1;if(p>0){c.push([a[0]+u*p/n,a[1]+v*p/n])}if(c.length>1)O.push(c);c=q<n?[[a[0]+u*q/n,a[1]+v*q/n],b]:[b]}else c.push(b)}if(!hit)return[f];if(c.length>1)O.push(c);return O.map(c=>[f[0],c,...f.slice(2)])});
      if(D.pt?.tree){const keep=D.pt.tree.map(t=>!near(t[0],t[1]));D.pt.tree=D.pt.tree.filter((_,i)=>keep[i]);if(D.th)D.th=D.th.filter((_,i)=>keep[i])}
      for(const k in ctx.inst)if(Array.isArray(ctx.inst[k]))ctx.inst[k]=ctx.inst[k].filter(q=>typeof q[0]!=='number'||!near(q[0],q[1]))},
    build(ctx){const S=ctx.statues??=[];for(const e of L){const[x,y]=e.at,g=ctx.GH(x,y);ctx.B.bake=false;ctx.B.flag=0;e.foot?.(ctx,x,y,g);ctx.B.bake=false;
      if(e.k)S.push({k:e.k,fig:1,x,y,h:g+(e.h||0),hd:e.hd||0,s:e.s||1,look:e.look});
      for(const m of e.more||[])S.push({k:m.k,fig:1,x:x+m.dx,y:y+m.dy,h:g+(m.h||0),hd:m.hd||0,s:m.s||1,look:m.look||e.look});
      if(e.post!==0)ctx.colliders.push([x,y,e.post||.8])}}}}
