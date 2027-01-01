// Tiny SDF sculptor: smooth-union capsules & ellipsoids -> surface-nets mesh. Used for statues, lions, horses and people.
const sm=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
export const cap=(a,b,r0,r1=r0,c=0)=>({t:0,a,b,r0,r1,c}),ell=(p,r,c=0)=>({t:1,p,r,c}),rbox=(p,h,r,c=0)=>({t:2,p,h,r,c}),flare=(y0,y1,ra,rb,n,c=0)=>({t:3,p:[0,(y0+y1)/2,0],h:[rb,(y1-y0)/2,rb],ra,n,c,k:.02});
function ev(s,x,y,z){
  if(s.t===0){const[ax,ay,az]=s.a,bx=s.b[0]-ax,by=s.b[1]-ay,bz=s.b[2]-az,px=x-ax,py=y-ay,pz=z-az,h=Math.max(0,Math.min(1,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return Math.hypot(px-bx*h,py-by*h,pz-bz*h)-(s.r0+(s.r1-s.r0)*h)}
  if(s.t===1){const px=(x-s.p[0])/s.r[0],py=(y-s.p[1])/s.r[1],pz=(z-s.p[2])/s.r[2],k=Math.hypot(px,py,pz);return(k-1)*Math.min(s.r[0],s.r[1],s.r[2])*(k<1?1:1)}
  if(s.t===3){ // cloth hanging from the waist: a flared cone with folds that deepen towards a clean hem
    const X=x-s.p[0],Z=(z-s.p[2])*1.28,Y=y-s.p[1],t=Math.max(0,Math.min(1,.5-Y/(2*s.h[1]))),g=Math.atan2(X,Z),R=s.ra+(s.h[0]-s.ra)*t+.011*t*t*Math.sin(g*s.n+1.1*Math.sin(g*2));return Math.max((Math.hypot(X,Z)-R)*.9,Math.abs(Y)-s.h[1])}
  const qx=Math.abs(x-s.p[0])-s.h[0]+s.r,qy=Math.abs(y-s.p[1])-s.h[1]+s.r,qz=Math.abs(z-s.p[2])-s.h[2]+s.r;return Math.hypot(Math.max(qx,0),Math.max(qy,0),Math.max(qz,0))+Math.min(Math.max(qx,qy,qz),0)-s.r}
// parts: list of primitives; cols: colour table; returns {pos,nrm,col,idx} in local y-up space
export function sculpt(parts,cell,k,cols=[[90,90,90]],cut=null,bump=null){
  let lo=[9e9,9e9,9e9],hi=[-9e9,-9e9,-9e9];
  for(const s of parts){const P=s.t===0?[s.a,s.b]:[s.p],r=s.t===0?[Math.max(s.r0,s.r1)*1,0,0].fill(Math.max(s.r0,s.r1)):s.t===1?s.r:s.h;for(const p of P)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]-r[i]);hi[i]=Math.max(hi[i],p[i]+r[i])}}
  const pad=cell*2.5+k*.3;lo=lo.map(v=>v-pad);hi=hi.map(v=>v+pad);const n=lo.map((v,i)=>Math.ceil((hi[i]-v)/cell)+1),[nx,ny,nz]=n,F=new Float32Array(nx*ny*nz);
  const f=(x,y,z)=>{let d=9e9;for(const s of parts)d=sm(d,ev(s,x,y,z),s.k??k);if(bump&&d<.3)d+=bump(x,y,z);return cut?Math.max(d,cut(x,y,z)):d};
  for(let q=0,l=0;q<nz;q++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++,l++)F[l]=f(lo[0]+i*cell,lo[1]+j*cell,lo[2]+q*cell);
  const id=new Int32Array(nx*ny*nz).fill(-1),pos=[],nrm=[],col=[],idx=[];const S=[1,nx,nx*ny];
  for(let q=0;q<nz-1;q++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    const o=i+j*nx+q*nx*ny;let c=0,sx=0,sy=0,sz=0,m=0;const v=[];for(let e=0;e<8;e++){const w=F[o+(e&1)+((e>>1)&1)*nx+((e>>2)&1)*nx*ny];v.push(w);if(w<0)m|=1<<e}
    if(m===0||m===255)continue;
    for(let a=0;a<8;a++)for(let b=0;b<3;b++){const g=a^(1<<b);if(g>a&&((m>>a)&1)!==((m>>g)&1)){const t=v[a]/(v[a]-v[g]);sx+=(a&1)+(b===0?t:0);sy+=((a>>1)&1)+(b===1?t:0);sz+=((a>>2)&1)+(b===2?t:0);c++}}
    const x=lo[0]+(i+sx/c)*cell,y=lo[1]+(j+sy/c)*cell,z=lo[2]+(q+sz/c)*cell,e=cell*.35;
    let gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e);const l=Math.hypot(gx,gy,gz)||1;
    id[o]=pos.length/3;pos.push(x,y,z);nrm.push(gx/l,gy/l,gz/l);
    let bd=9e9,bc=0;for(const s of parts){const d=ev(s,x,y,z)-(s.t===3&&Math.abs(y-s.p[1])<s.h[1]+.012?.06:0);if(d<bd){bd=d;bc=s.c}}const cc=typeof cols==='function'?cols(bc,x,y,z):cols[bc]||cols[0];col.push(...cc)}
  for(let q=1;q<nz-1;q++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=i+j*nx+q*nx*ny,a=F[o]<0;
    for(let b=0;b<3;b++){if((F[o+S[b]]<0)===a)continue;const u=S[(b+1)%3],w=S[(b+2)%3],A=id[o],B=id[o-u],C=id[o-u-w],D=id[o-w];if(A<0||B<0||C<0||D<0)continue;a?idx.push(A,B,C,A,C,D):idx.push(A,C,B,A,D,C)}}
  return{pos,nrm,col,idx}
}
// stamp into builder at map x,y,h with heading (deg clockwise from north) and scale
export function stamp(B,m,x,y,h,head,s=1,col=null,ao=null){
  const a=head*Math.PI/180,c=Math.cos(a),q=Math.sin(a),o=[];const C=B.c;
  for(let i=0;i<m.pos.length;i+=3){const X=m.pos[i]*s,Y=m.pos[i+1]*s,Z=m.pos[i+2]*s,nx=m.nrm[i],ny=m.nrm[i+1],nz=m.nrm[i+2];B.c=col||[m.col[i],m.col[i+1],m.col[i+2]];
    // local +z is forward
    o.push(B.v(x+X*c+Z*q,y-X*q+Z*c,h+Y,nx*c+nz*q,-nx*q+nz*c,ny,X+Z*.5,Y,1/2048,1/2048,ao?ao(m.pos[i],m.pos[i+1],m.pos[i+2],ny):.72+.28*ny))}
  for(let i=0;i<m.idx.length;i+=3)B.tri(o[m.idx[i]],o[m.idx[i+1]],o[m.idx[i+2]]);B.c=C
}
export const lion=()=>{const k=.09,P=[cap([0,.95,-1.7],[0,1.05,.5],.62,.66),ell([0,1.0,-1.75],[.74,.80,.82]),ell([.55,.55,-1.75],[.33,.52,.74]),ell([-.55,.55,-1.75],[.33,.52,.74]),cap([.66,.2,-1.6],[.72,.18,-.55],.19,.16),cap([-.66,.2,-1.6],[-.72,.18,-.55],.19,.16),{...ell([.72,.17,-.42],[.2,.15,.24]),k},{...ell([-.72,.17,-.42],[.2,.15,.24]),k},
  cap([.42,.95,.7],[.46,.28,.95],.31,.22),cap([-.42,.95,.7],[-.46,.28,.95],.31,.22),{...cap([.46,.22,.85],[.45,.19,2.3],.21,.17),k},{...cap([-.46,.22,.85],[-.45,.19,2.3],.21,.17),k},{...ell([.45,.18,2.45],[.23,.17,.28]),k},{...ell([-.45,.18,2.45],[.23,.17,.28]),k},
  ell([0,1.62,.72],[.72,.86,.56],1),ell([0,1.15,.98],[.52,.66,.42],1),ell([0,2.05,.95],[.60,.58,.42],1),{...ell([0,2.16,1.24],[.36,.40,.38],2),k},{...ell([0,2.33,1.50],[.27,.09,.13],2),k},{...rbox([0,2.0,1.66],[.185,.16,.24],.09,2),k:.1},{...cap([0,2.26,1.5],[0,2.09,1.84],.085,.075,2),k:.06},{...ell([0,2.08,1.90],[.10,.06,.05],2),k:.03},{...ell([0,1.80,1.62],[.15,.09,.19],2),k:.05},{...ell([.2,2.0,1.48],[.13,.17,.17],2),k},{...ell([-.2,2.0,1.48],[.13,.17,.17],2),k},{...ell([.40,2.52,1.04],[.12,.14,.07],2),k:.05},{...ell([-.40,2.52,1.04],[.12,.14,.07],2),k:.05},
  {...cap([0,.6,-2.5],[.7,.22,-2.6],.09),k},{...cap([.7,.22,-2.6],[1.02,.17,-1.7],.08,.07),k},{...ell([1.03,.18,-1.55],[.12,.12,.24]),k}];
  const bump=(x,y,z)=>{let d=0;const m=Math.max(0,1-Math.hypot(x/.95,(y-1.65)/1.15,(z-.75)/.72));if(m>0){const a=Math.atan2(x,y-1.9);d-=Math.min(1,m*4)*.045*Math.sin(a*15+Math.sin(y*7+z*5)*1.3)*Math.min(1,Math.max(0,(1.42-z)*5))}for(const s of[-1,1])d+=.055*Math.max(0,1-Math.hypot((x-s*.165)/.1,(y-2.21)/.08,(z-1.62)/.16));d+=.03*Math.max(0,1-Math.abs(y-1.88)/.03)*(z>1.55&&z<2?1:0);return d};
  return sculpt(P,.06,.2,[[90,90,90]],null,bump)};
export const human=(o={})=>{ // 1.0 = 1.78 m tall adult; c: 0 skin 1 hair 2 top 3 legs 4 shoes 5 bag
  const w=o.walk??.0,ar=o.arm??w,f=o.f??0,sh=f?.17:.2,hp=f?.1:.095,L=.06+w*.32,P=[];
  const kn=(s,z)=>[s*hp,.50+(z>0?.03:0),z*.52+(z>0?.05:0)],ft=(s,z)=>[s*hp*1.02,.08+(z<0?Math.abs(z)*.14:0),z];
  for(const s of[-1,1]){const z=s*L*(w?1:.2),K=kn(s,z),A=ft(s,z-(z<0?.02:0));P.push({...cap([s*hp,.90,0],K,.095,.066,3),k:.05},{...cap(K,A,.062,.045,3),k:.04},{...cap([A[0],.045+(z<0?.05*w*2:0),A[2]-.03],[A[0]*1.1,.04,A[2]+.15],.048,.04,4),k:.03})}
  P.push(ell([0,.95,0],[hp+.085,.13,.12],3),cap([0,1.02,0],[0,1.33,.01],f?.115:.13,f?.125:.145,2),ell([0,1.30,0],[sh-.01,.15,.125],2),ell([0,1.12,.0],[f?.14:.165,.2,.12],2));
  if(o.coat)P.push(flare(f?.50:.55,1.1,f?.15:.17,f?.235:.245,7,2));if(o.skirt)P.push(flare(.52,1.02,.15,.235,8,2));
  for(const s of[-1,1]){const z=-s*ar*.30,e=[s*(sh+.06),1.10,z*.45-.02],h=o.phone&&s>0?[.09,1.2,.26]:o.fold?[-s*.08,1.12,.17]:[s*(sh+.05),.86,z+.06];P.push({...cap([s*sh,1.40,0],e,.058,.046,2),k:.045},{...cap(e,h,.043,.032,2),k:.03},{...ell([h[0],h[1]-.03,h[2]+.01],[.032,.055,.035],0),k:.02})}
  P.push({...cap([0,1.42,-.005],[0,1.54,.015],.055,.05,0),k:.04},{...ell([0,1.645,.02],[.075,.112,.095],0),k:.02},{...ell([0,1.60,.045],[.055,.07,.065],0),k:.03},{...ell([0,1.62,.115],[.013,.02,.018],0),k:.02});
  P.push({...ell([0,1.685,-.005],[.086,.092,.103],1),k:.012});if(o.long)P.push({...ell([0,1.55,-.06],[.085,.17,.06],1),k:.03});if(o.hat)P.push({...ell([0,1.72,0],[.1,.07,.115],5),k:.01});
  if(o.bag)P.push({...rbox([o.bag*(sh+.12),.82,.02],[.04,.12,.13],.03,5),k:.01});if(o.pack)P.push({...rbox([0,1.24,-.19],[.14,.2,.09],.06,5),k:.02});
  return sculpt(P,o.cell||.034,.06,o.cols)};
export const horse=()=>{const P=[cap([0,1.35,-.65],[0,1.38,.55],.36,.38),ell([0,1.42,-.75],[.36,.4,.42]),ell([0,1.4,.6],[.33,.42,.4]),cap([0,1.6,.8],[0,2.25,1.2],.27,.17),cap([0,2.3,1.2],[0,2.0,1.68],.16,.10),ell([.07,2.5,1.15],[.04,.1,.04]),ell([-.07,2.5,1.15],[.04,.1,.04]),
  cap([.2,1.2,.75],[.2,.85,1.25],.14,.09),cap([.2,.85,1.25],[.2,.45,1.02],.08,.06),cap([-.2,1.2,.7],[-.2,.6,.72],.14,.08),cap([-.2,.6,.72],[-.2,.08,.68],.075,.065),cap([.22,1.2,-.85],[.22,.68,-1.0],.2,.09),cap([.22,.68,-1.0],[.22,.08,-.9],.08,.07),cap([-.22,1.2,-.85],[-.22,.7,-.72],.2,.09),cap([-.22,.7,-.72],[-.22,.08,-.55],.08,.07),
  cap([0,1.55,-1.1],[0,1.3,-1.45],.09,.12),cap([0,1.3,-1.45],[0,.6,-1.5],.12,.05),
  // rider
  cap([0,1.85,0],[0,2.45,-.02],.2,.21),cap([.18,1.85,.05],[.38,1.35,.35],.13,.09),cap([-.18,1.85,.05],[-.38,1.35,.35],.13,.09),cap([.38,1.35,.35],[.4,.9,.2],.09,.07),cap([-.38,1.35,.35],[-.4,.9,.2],.09,.07),cap([.24,2.38,0],[.38,2.05,.2],.09,.07),cap([.38,2.05,.2],[.2,1.95,.5],.07,.06),cap([-.24,2.38,0],[-.4,2.05,.15],.09,.07),cap([-.4,2.05,.15],[-.2,1.95,.5],.07,.06),ell([0,2.78,.03],[.12,.16,.14]),ell([0,2.72,-.06],[.16,.18,.13])];return sculpt(P,.06,.12)};
export const nelson=()=>sculpt([cap([.12,.1,.02],[.11,.95,0],.09,.12),cap([-.12,.1,.05],[-.11,.95,0],.09,.12),cap([.12,.06,-.05],[.13,.06,.15],.07),cap([-.12,.06,0],[-.14,.06,.18],.07),cap([0,1.0,0],[0,1.42,0],.16,.19),ell([0,1.38,0],[.26,.16,.16]),ell([0,.85,-.06],[.2,.35,.16]),cap([.25,1.42,0],[.33,1.12,.08],.075,.06),cap([.33,1.12,.08],[.1,1.12,.2],.06),cap([-.25,1.42,0],[-.32,1.1,.05],.075,.06),cap([-.32,1.1,.05],[-.36,.85,.22],.06,.05),cap([-.36,.95,.25],[-.38,.05,.1],.025),ell([0,1.68,.01],[.095,.13,.11]),{...ell([0,1.80,0],[.24,.075,.09]),k:.02},ell([0,1.86,0],[.12,.09,.07]),ell([0,.3,-.25],[.16,.32,.12])],.05,.07);
export const dolphin=()=>sculpt([cap([0,.3,.5],[0,.55,0],.2,.22),cap([0,.55,0],[0,.9,-.4],.2,.12),cap([0,.9,-.4],[0,1.3,-.35],.11,.06),ell([.18,1.4,-.32],[.2,.06,.1]),ell([-.18,1.4,-.32],[.2,.06,.1]),ell([0,.28,.62],[.16,.15,.2])],.06,.12);
