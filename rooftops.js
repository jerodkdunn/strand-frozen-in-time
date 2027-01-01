// What stands on the roofs: chillers, air handling, ducts, tanks, lanterns, louvred rooms, flues and aerials, laid out in rows in each building's own axes.
import{MAT}from'./builder.js?v=cb00e8fb';
const h1=(a,b=0)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)};
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export function rooftops(ctx){
  const{B}=ctx,low=B.low;B.bake=false;B.emis=0;B.p2=0;B.flag=0;B.ao=1;let n=0;
  for(const q of ctx.roofs||[]){const p=q.p;let L=0,ux=1,uy=0,ar=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const dx=p[i][0]-p[j][0],dy=p[i][1]-p[j][1],l=Math.hypot(dx,dy);if(l>L){L=l;ux=dx/l;uy=dy/l}ar+=p[j][0]*p[i][1]-p[i][0]*p[j][1]}
    ar=Math.abs(ar)/2;if(ar<90)continue;const vx=-uy,vy=ux,H=q.h;let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9,cx=0,cy=0;for(const[x,y]of p){const a=x*ux+y*uy,b=x*vx+y*vy;a0=Math.min(a0,a);a1=Math.max(a1,a);b0=Math.min(b0,b);b1=Math.max(b1,b);cx+=x/p.length;cy+=y/p.length}
    const at=(a,b)=>[a*ux+b*vx,a*uy+b*vy],free=(a,b,w,d)=>{for(const[s,t]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){const[x,y]=at(a+s*(w/2+1.1),b+t*(d/2+1.1));if(!inP(p,x,y)||q.up?.some(u=>inP(u,x,y)))return false}return true};
    // a plain box, and one with a pitched glass top
    const face=(P,N,w,h)=>{const id=P.map((r,i)=>B.v(r[0],r[1],r[2],N[0],N[1],N[2],i===1||i===2?w:0,i>1?h:0,0,0,i>1?1:.72));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};
    const box=(a,b,w,d,z0,z1,top=true)=>{const c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>at(a+s*w/2,b+t*d/2)),N=[[-vx,-vy,0],[ux,uy,0],[vx,vy,0],[-ux,-uy,0]];for(let i=0;i<4;i++){const e=c[i],f=c[(i+1)%4];face([[...e,z0],[...f,z0],[...f,z1],[...e,z1]],N[i],i&1?d:w,z1-z0)}if(top)face(c.map(e=>[...e,z1]),[0,0,1],w,d)};
    const paint=(m,c,k='hi')=>{B.sel(cx,cy,k);B.m=m;B.c=c};
    const big=ar>450,dens=(q.s==='M'||q.s==='D'||q.s==='S'||q.s==='B'?.62:q.s==='V'?.4:.24)*(big?1.15:.8),cw=6.2,cd=5.2,na=Math.max(1,Math.floor((a1-a0)/cw)),nb=Math.max(1,Math.floor((b1-b0)/cd));let left=low?Math.min(5,1+ar/300|0):Math.min(26,2+ar/85|0),k=0;
    const seen=[];for(let i=0;i<na;i++)for(let j=0;j<nb;j++)seen.push([h1(q.i+i*3.1,j*7.7),i,j]);seen.sort((a,b)=>a[0]-b[0]);const metal=[[150,153,152],[128,132,134],[170,169,162],[112,116,118]][Math.floor(h1(q.i,5)*4)];
    for(const[r0,i,j]of seen){if(left<=0||k++>na*nb*dens)break;const a=a0+(i+.5)*(a1-a0)/na,b=b0+(j+.5)*(b1-b0)/nb,r=h1(q.i*.7+i*5.3,j*3.9+1),z=H-.15;
      if(r<.34){ // a bank of chillers with fans
        const m=2+Math.floor(r0*7)%3,w=m*1.25;if(!free(a,b,w,1.3))continue;paint(MAT.PLAIN,metal,big?'base':'hi');for(let s=0;s<m;s++){const e=a-w/2+(s+.5)*1.25;box(e,b,1.12,1.0,z+.18,H+1.55);if(!low){B.c=[46,48,50];const[x,y]=at(e,b);B.lathe(x,y,[[.4,H+1.55],[.4,H+1.68],[.34,H+1.68],[.3,H+1.58],[.02,H+1.6]],8);B.c=metal}}left--;n++}
      else if(r<.55){ // an air handler and its duct
        if(!free(a,b,4.6,1.9))continue;paint(MAT.LEAD,metal,'base');box(a,b,3.6,1.7,z+.25,H+1.9);if(!low){paint(MAT.PLAIN,[168,172,172]);box(a+2.15,b,.75,.75,z,H+1.25);if(free(a,b+2.6,4.4,1)){box(a+2.15,b+1.5,.7,2.3,H+.35,H+1.0);box(a-.1,b+2.6,5.2,.7,H+.35,H+1.0)}}left--;n++}
      else if(r<.66){ // a glazed lantern over a stair
        const w=2.2+r0*1.6,d=1.9;if(!free(a,b,w,d))continue;paint(MAT.STUCCO,[206,202,192]);box(a,b,w,d,z,H+.5,false);B.m=MAT.PLAIN;B.c=[74,92,102];const e=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>[...at(a+s*w/2,b+t*d/2),H+.5]),g=[[...at(a-w/2+.5,b),H+1.25],[...at(a+w/2-.5,b),H+1.25]];face([e[0],e[1],g[1],g[0]],[-vx*.7,-vy*.7,.7],w,1);face([e[2],e[3],g[0],g[1]],[vx*.7,vy*.7,.7],w,1);face([e[1],e[2],g[1],g[1]],[ux*.8,uy*.8,.6],d,1);face([e[3],e[0],g[0],g[0]],[-ux*.8,-uy*.8,.6],d,1);left--;n++}
      else if(r<.76&&big){ // a louvred plant room
        if(!free(a,b,5,3.8))continue;paint(MAT.LEAD,metal.map(v=>v*.86),'base');box(a,b,5,3.8,z,H+2.7);left-=2;n++}
      else if(r<.85){if(!free(a,b,2,2))continue;paint(MAT.PLAIN,r<.8?[62,66,64]:[196,194,186]);box(a,b,1.9,1.5,z+.3,H+1.5);left--;n++} // a tank
      else if(!low){ // flues and an aerial
        if(!free(a,b,1.4,1))continue;paint(MAT.PLAIN,[158,162,162]);for(let s=0;s<2+Math.floor(r0*3);s++){const[x,y]=at(a+s*.55-.5,b),t=H+1+h1(s,q.i)*.9;B.lathe(x,y,[[.13,z],[.13,t],[.2,t+.02],[.2,t+.1],[.02,t+.22]],6)}if(r>.93){const[x,y]=at(a+.2,b+.9);B.c=[70,72,74];B.lathe(x,y,[[.03,z],[.02,H+3.6]],4);box(a+.2,b+.9,1.1,.04,H+3.1,H+3.14);box(a+.2,b+.9,.8,.04,H+2.7,H+2.74)}left--;n++}}}
  ctx.nroof=n}
