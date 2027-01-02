// Draws a building from tools/oc_near.py: flat faces, each with its kind of stone, glass or roof; the walls carry baked light.
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{glass}from'./facade.js?v=2b0547ed';
const raw=(T,s)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
// look: colour of the source -> [material, colour] or 'glass'; skip(x,y,h): leave a face out
// a plain solid a step inside the walls, so no daylight shows through the gaps of the source
export function core(ctx,p,h0,h1,d,c){const{B}=ctx,n=p.length,bk=B.bake;B.bake=false;B.m=MAT.STUCCO;B.c=c;let A=0;for(let i=0,j=n-1;i<n;j=i++)A+=p[j][0]*p[i][1]-p[i][0]*p[j][1];const s=A>0?1:-1,N=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l*s,(b[0]-a[0])/l*s]};
  const q=p.map((v,i)=>{const a=N(p[(i+n-1)%n],v),b=N(v,p[(i+1)%n]),k=d/Math.max(.3,1+a[0]*b[0]+a[1]*b[1]);return[v[0]+(a[0]+b[0])*k,v[1]+(a[1]+b[1])*k]});
  for(let i=0;i<n;i++){const a=s>0?q[i]:q[(i+1)%n],b=s>0?q[(i+1)%n]:q[i];if(Math.hypot(b[0]-a[0],b[1]-a[1])<.3)continue;B.sel(a[0],a[1],'hero');const F=new Frame([a,b]);B.q(F,[0,h0,0],[F.L,h0,0],[F.L,h1,0],[0,h1,0],[0,0,1],'f',[.6,.6,.6,.6])}B.bake=bk}
export function ocModel(ctx,D,look,{skip,res=1.1,dh=0,pane=[228,226,220]}={}){
  const{B}=ctx,low=B.low,G=raw(Int16Array,D.g),V=raw(Int16Array,D.v),T=raw(Uint16Array,D.t),[x0,y0,z0]=D.o,h0=z0+dh,bk=B.bake,mid=w=>[(w[0]+w[2])/2,(w[1]+w[3])/2];
  const F=D.w.map(w=>{const f=new Frame([[w[0],w[1]],[w[2],w[3]]]);if(skip?.(...mid(w),w[5]))return null;f.R=B.rect(f.L,w[5]-w[4],res);f.R.y0=w[4]+dh;f.R.pts=f.p;return f});
  B.flag=0;B.emis=0;B.p2=0;B.ao=1;let v=0,t=0;
  for(let i=0;i<G.length;i+=4){const big=G[i]>>8&1,dbl=G[i]>>9&1,m=G[i]&255,wi=G[i+1],nv=G[i+2],nt=G[i+3],P=[],I=T.subarray(t,t+nt*3);t+=nt*3;for(let k=0;k<nv;k++,v+=3)P.push([x0+V[v]/100,y0+V[v+1]/100,h0+V[v+2]/100]);
    const ky=D.m[m].split('#')[1];if(look[ky]===null)continue;const L=look[ky]||[MAT.STUCCO,[200,196,184]],gl=L==='glass';if(low&&!big&&!gl)continue;
    let nx=0,ny=0,nz=0;for(let k=0;k<nt*3;k+=3){const a=P[I[k]],b=P[I[k+1]],c=P[I[k+2]],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];nx+=u[1]*w[2]-u[2]*w[1];ny+=u[2]*w[0]-u[0]*w[2];nz+=u[0]*w[1]-u[1]*w[0]}
    const l=Math.hypot(nx,ny,nz)||1,ar=l/2;nx/=l;ny/=l;nz/=l;let cx=0,cy=0,ch=0;for(const p of P){cx+=p[0]/nv;cy+=p[1]/nv;ch+=p[2]/nv}
    if(skip?.(cx,cy,ch))continue;const f=wi>=0?F[wi]:null;if(wi>=0&&!f)continue;
    const up=Math.abs(nz)>.3,hn=Math.hypot(nx,ny)||1,dx=up?nx/hn:-ny/hn,dy=up?ny/hn:nx/hn,S=p=>(p[0]-x0)*dx+(p[1]-y0)*dy;B.sel(cx,cy,'hero');
    if(gl){ // a pane that fills its outline becomes real glass
      let g=f;if(!up&&!(f&&Math.abs(nx*f.nx+ny*f.ny)>.98)){const e=P.map(p=>-ny*p[0]+nx*p[1]),a=Math.min(...e),b=Math.max(...e),k=nx*P[0][0]+ny*P[0][1],W=e=>[nx*k-ny*e,ny*k+nx*e];g=new Frame([W(a),W(b)])}
      if(!up){const f=g,s=P.map(p=>(p[0]-f.ax)*f.tx+(p[1]-f.ay)*f.ty),h=P.map(p=>p[2]),a=Math.min(...s),b=Math.max(...s),c=Math.min(...h),e=Math.max(...h);if(b-a>.25&&e-c>.3&&ar>.9*(b-a)*(e-c)){const d=(P[0][0]-f.ax)*f.nx+(P[0][1]-f.ay)*f.ny,q=Math.max(1,Math.round((e-c)/3.4));for(let k=0;k<q;k++)glass(B,f,a,b,c+(e-c)*k/q,c+(e-c)*(k+1)/q,d,1,(i*37+k*11)&255,pane);continue}}
      B.m=MAT.PLAIN;B.c=[46,56,64]}
    else[B.m,B.c]=L;
    B.bake=ar>1;for(const e of dbl?[1,-1]:[1]){const ao=f||nz>.5?1:.82,id=P.map(p=>{let q=[1/2048,1/2048];if(f)q=B.lmuv(f.R,(p[0]-f.ax)*f.tx+(p[1]-f.ay)*f.ty,p[2]);return B.v(...p,nx*e,ny*e,nz*e,up?(p[0]-x0)*-dy+(p[1]-y0)*dx:S(p),up?S(p):p[2],q[0],q[1],ao)});
    for(let k=0;k<nt*3;k+=3)B.tri(id[I[k]],id[I[k+1]],id[I[k+2]])}}
  B.bake=bk;B.sel(x0,y0)}
