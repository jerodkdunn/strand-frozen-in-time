// Tools shared by the red-brick buildings south and east of the Albert Hall: windows under flat arches, curved gables, railings, slate roofs.
import{MAT}from'./builder.js?v=ae43ef97';
import{glass}from'./facade.js?v=ae43ef97';
import{Kit,LM0}from'./lm_bbc_kit.js?v=ae43ef97';
const PI=Math.PI,{sin,cos,max,min,round,hypot}=Math;
export class GK extends Kit{
  constructor(c,look={}){super(c);this.L=look;this.hi='hero'}
  // materials by name: brick, red (rubbed brick), stone, white, slate, lead, iron
  u(n,k=1){const[m,c]=this.L[n];this.m(m,c,k)}
  // points along the head of an opening {a,z,y1,r}; r = rise of the arch
  arc(o,n,g=0){const c=(o.a+o.z)/2,w=(o.z-o.a)/2+g,sp=o.y1-o.r,rr=o.r+g*min(1,o.r/w*1.2+.25),P=[];
    if(o.r>=(o.z-o.a)/2-.02)for(let i=0;i<=n;i++){const t=PI*(1-i/n);P.push([c+cos(t)*w,sp+sin(t)*(o.r+g)])}
    else for(let i=0;i<=n;i++){const u=i/n*2-1;P.push([c+u*w,sp+g+o.r*(1-u*u)])}return P}
  // wall filled in above the arch; underside too
  head(F,o,d,D){const{B,low}=this;if(!o.r||(low&&o.r<.5))return;const n=o.r>1?(low?6:12):o.r>.4?(low?4:8):4,P=this.arc(o,n);for(let i=0;i<n;i++){const p=P[i],q=P[i+1];B.q(F,[p[0],p[1],d],[q[0],q[1],d],[q[0],o.y1+.002,d],[p[0],o.y1+.002,d],[0,0,1]);if(!low||o.r>1)B.q(F,[q[0],q[1],d],[p[0],p[1],d],[p[0],p[1],d-D],[q[0],q[1],d-D],[-(p[0]+q[0]-o.a-o.z)/(o.z-o.a)*min(1,o.r),-.7,0],'s',[.7,.7,.4,.4])}}
  // jambs, sill and sash; the wall material must be set for the spandrels
  sash(F,o,d=0,D=.22,t=0,col='white'){const{B,low}=this;this.head(F,o,d,D);const s=o.y1-(low&&o.r<.5?0:o.r||0);if(!(low&&o.cheap)){const S=[B.m,B.c];if(o.wj!==0)this.u('white',.97);for(const[x,k]of[[o.a,1],[o.z,-1]])B.q(F,[x,o.y0,d],[x,o.y0,d-D],[x,s,d-D],[x,s,d],[k,0,0],'s',[.95,.7,.7,.95]);[B.m,B.c]=S}
    const a=low||!o.r?0:o.r,c=Array.isArray(col)?col:this.L[col][1];glass(B,F,o.a,o.z,o.y0,o.y1,d-D,o.t??t,(this.seed+=37)&255,c,a?{arch:a}:{})}
  // flat or arched band of voussoirs standing a little out of the wall, with a key block
  hood(F,o,t=.16,x=.06,key=0,d=0){const{B,low}=this;if(low){B.box(F,o.a-.08,o.z+.08,o.y1,o.y1+t,d,d+x,'fb');return}const n=o.r>1?12:o.r>.4?8:o.r?4:1,P=o.r?this.arc(o,n,.02):[[o.a-.02,o.y1],[o.z+.02,o.y1]],Q=o.r?this.arc(o,n,t):[[o.a-t*.4,o.y1+t],[o.z+t*.4,o.y1+t]];
    for(let i=0;i<n;i++){const p=P[i],q=P[i+1],r=Q[i+1],s=Q[i],mx=(p[0]+q[0]-o.a-o.z)/2,my=max(.3,o.r||1),l=hypot(mx,my);B.q(F,[...p,d+x],[...q,d+x],[...r,d+x],[...s,d+x],[0,0,1]);B.q(F,[...s,d+x],[...r,d+x],[...r,d],[...s,d],[mx/l,my/l,0],'t');B.q(F,[...p,d+x],[...q,d+x],[...q,d],[...p,d],[-mx/l,-my/l,0],'t',[.6,.6,.4,.4])}
    if(key){const c=(o.a+o.z)/2,w=key>.9?.24:.11;B.box(F,c-w,c+w,o.y1-.02,o.y1+key,d,d+x+.05,'flrtb');B.box(F,c-w-.05,c+w+.05,o.y1+key,o.y1+key+.09,d,d+x+.1,'flrtb')}}
  sill(F,o,x=.1,t=.12,e=.1){this.B.box(F,o.a-e,o.z+e,o.y0-t,o.y0,-.2,x,this.low?'ft':'flrtb')}
  // upright iron rail seen through, both ways
  grille(F,s,z,y,y1,d=0,p=null){const B=this.B,C=p||this.L.iron[1];const S=[B.m,B.c,B.flag];B.m=MAT.PLAIN;B.c=C;B.flag=10;for(const g of[1,-1]){const A=F.at(s,d),Z=F.at(z,d),i=[[A,0,0],[Z,z-s,0],[Z,z-s,1],[A,0,1]].map(([r,u,h])=>B.v(r[0],r[1],y+h*(y1-y),F.nx*g,F.ny*g,0,u,h*1.27,LM0,LM0,1));B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])}[B.m,B.c,B.flag]=S}
  // upright sheet of any outline [s,h], with holes; face at d, looking out (or back with sg -1)
  sheet(F,P,d,holes=[],sg=1,ao=1){const B=this.B,A=P.concat(...holes),T=this.ctx.triF(P,holes),I=A.map(p=>B.fv(F,p[0],p[1],d,0,0,sg,p[0],p[1],ao));for(const[a,b,c]of T)B.tri(I[a],I[b],I[c])}
  // coping along an outline: top face and a raised front band
  coping(F,P,d0,d1,t=.16,end=1){const B=this.B;for(let i=0;i<P.length-1;i++){const p=P[i],q=P[i+1],dx=q[0]-p[0],dy=q[1]-p[1],l=hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,a=[p[0]+nx*.05,p[1]+ny*.05],b=[q[0]+nx*.05,q[1]+ny*.05];B.q(F,[...a,d1],[...b,d1],[...b,d0],[...a,d0],[nx,ny,0],'t');B.q(F,[p[0]-nx*t,p[1]-ny*t,d1],[q[0]-nx*t,q[1]-ny*t,d1],[...b,d1],[...a,d1],[0,0,1]);if(!this.low){B.q(F,[p[0]-nx*t,p[1]-ny*t,d1],[q[0]-nx*t,q[1]-ny*t,d1],[q[0]-nx*t,q[1]-ny*t,d1-.1],[p[0]-nx*t,p[1]-ny*t,d1-.1],[-nx,-ny,0],'t',[.5,.5,.4,.4]);B.q(F,[p[0]-nx*t,p[1]-ny*t,d0],[q[0]-nx*t,q[1]-ny*t,d0],[...b,d0],[...a,d0],[0,0,-1])}}}
  // moulding round a broken path of map points, outward to the right of travel
  run(P,pr,o={}){const F=this.bare(P);this.B.mould(F,0,F.L,pr,{m0:o.m0||0,m1:o.m1||0});return F}
  // slab face in space
  f3(P,n,o){this.face(P,n,o)}
  // chimney stack between two map points, depth d to the left of travel, with pots
  stack(a,b,d,h0,h1,pots=3,cap=.5){const{B,low}=this,F=this.bare([a,b]),L=F.L,ring=(x,y0,y1)=>{const q=[[-x,x],[L+x,x],[L+x,-d-x],[-x,-d-x]].map(([s,e])=>F.at(s,e).slice(0,2));for(let i=0;i<4;i++){const G=this.bare([q[i],q[(i+1)%4]]);B.panel(G,0,G.L,y0,y1)}B.poly(q,[],y1,1,this.ctx.triF);if(!low&&x>.05)B.poly(q,[],y0,-1,this.ctx.triF,{ao:.5})};
    ring(0,h0,h1);this.u('red');ring(.12,h1-cap,h1-cap+.14);ring(.1,h1-.2,h1);if(pots){this.m(MAT.PLAIN,[168,104,74]);for(let i=0;i<pots;i++){const p=F.at(L*(i+.5)/pots,-d/2);B.lathe(p[0],p[1],[[.15,h1],[.12,h1+.55],[.16,h1+.6],[.16,h1+.7]],low?5:8)}}this.u('brick')}
}
export const inP=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
