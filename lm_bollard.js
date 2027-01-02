// The street posts of Westminster, each drawn from its photographs.
// bollard: the black cast-iron post of the Strand and Charing Cross, square and tapered, plain at the foot, ribbed above, with a low pointed cap. 0.92 m high.
// castBollard: the round black post with a collar and a domed head. stoneBollard: the round granite post of Trafalgar Square.
import{MAT}from'./builder.js?v=9e65f2b7';
const TAU=Math.PI*2;
// square rings [half width, height] stacked up and closed by a cap; every side keeps its own flat light, so the edges stay crisp
function rings(B,x,y,h,hd,R){const a=hd*Math.PI/180,c=Math.cos(a),s=Math.sin(a),C=[[-1,-1],[1,-1],[1,1],[-1,1]];
  const V=(r,z,k,nx,ny,nh,ao)=>{const u=C[k][0]*r,v=C[k][1]*r;return B.v(x+u*c+v*s,y-u*s+v*c,h+z,nx*c+ny*s,-nx*s+ny*c,nh,u+v,z,1/2048,1/2048,ao)};
  for(let j=0;j<R.length-1;j++){const[r0,z0,a0=1]=R[j],[r1,z1,a1=1]=R[j+1],l=Math.hypot(z1-z0,r0-r1)||1,n=(z1-z0)/l,m=(r0-r1)/l;
    for(let k=0;k<4;k++){const q=(k+1)%4,nx=[0,1,0,-1][k]*n,ny=[-1,0,1,0][k]*n,i=V(r0,z0,k,nx,ny,m,a0),e=V(r0,z0,q,nx,ny,m,a0);if(r1<.003){B.tri(i,e,V(r1,z1,k,nx,ny,m,a1));continue}const f=V(r1,z1,q,nx,ny,m,a1),g=V(r1,z1,k,nx,ny,m,a1);B.tri(i,e,f);B.tri(i,f,g)}}}
const keep=(B,f)=>{const o=[B.m,B.c,B.flag,B.emis,B.bake,B.ao];B.emis=0;B.bake=false;B.ao=1;f();[B.m,B.c,B.flag,B.emis,B.bake,B.ao]=o};
// x,y = the middle of the post on the map, h = height of the pavement above sea level, hd = the way one face looks (degrees from north)
export function bollard(B,x,y,h,low=B.low,hd=47){keep(B,()=>{B.m=MAT.PLAIN;B.c=[29,30,32];B.flag=0;
  const R=low?[[.13,-.05,.6]]:[[.13,-.06,.5],[.13,.04,.8],[.119,.055,.95]],w=z=>.119-.032*(z-.05)/.8;
  if(low){R.push([w(.34),.34],[w(.35)-.006,.35,.7],[w(.84),.84],[w(.84)-.006,.868,.9],[0,.915])}
  else{const z0=.335,n=9,p=(.845-z0)/n;R.push([w(z0),z0]);for(let i=0;i<n;i++){const z=z0+i*p;R.push([w(z)-.008,z+p*.3,.5],[w(z+p),z+p,1])}R.push([.086,.868],[0,.92])}
  rings(B,x,y,h,hd,R)})}
export function castBollard(B,x,y,h,low=B.low){keep(B,()=>{B.m=MAT.PLAIN;B.c=[27,28,30];B.flag=0;
  B.lathe(x,y,(low?[[.17,-.05],[.17,.08],[.125,.14],[.1,.84],[.13,.88],[.1,.96],[0,1.01]]:[[.175,-.05],[.175,.07],[.15,.1],[.15,.13],[.125,.17],[.1,.8],[.1,.82],[.128,.84],[.132,.875],[.105,.895],[.112,.94],[.07,.99],[0,1.01]]).map(p=>[p[0],h+p[1]]),low?6:10)})}
export function stoneBollard(B,x,y,h,low=B.low){keep(B,()=>{B.m=MAT.GRANITE;B.c=[150,147,141];B.flag=0;
  B.lathe(x,y,(low?[[.27,0],[.21,.2],[.2,.82],[.27,.88],[0,1.02]]:[[.275,-.05],[.275,.14],[.225,.2],[.2,.8],[.275,.86],[.27,.95],[0,1.025]]).map(p=>[p[0],h+p[1]]),low?5:9)})}
