// Road vehicles as panel surfaces: a band of body side that runs round the car, bonnet and boot patches, a glasshouse, a roof, and wheels standing in open arches.
// Local space is x right, z forward, y up, metres, road at 0; everything is measured from the axles, so changing one length moves the parts that depend on it.
const PI=Math.PI,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
// what the shader does with a face (aMat.y)
export const P={PAINT:0,GLASS:1,TRIM:2,METAL:3,HEAD:4,TAIL:5,PLATEF:6,PLATER:7,GRILLE:8,SIGN:9,TYRE:10,RIM:11,GLOSS:12,AMBER:13,BLIND:14,BAND:15,FLAT:16,FOG:17,RING:18,BEAM:19};
const COL={[P.TRIM]:[30,31,33],[P.METAL]:[176,178,182],[P.TYRE]:[27,27,28],[P.GLOSS]:[17,17,19],[P.GRILLE]:[20,20,22]};
// a smooth line through given points, never overshooting them
function line(p){const n=p.length,m=[],d=[];for(let i=0;i<n-1;i++)d.push((p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
  return x=>{if(x<=p[0][0])return p[0][1];if(x>=p[n-1][0])return p[n-1][1];let i=0;while(x>p[i+1][0])i++;const h=p[i+1][0]-p[i][0],t=(x-p[i][0])/h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*p[i][1]+(t3-2*t2+t)*h*m[i]+(3*t2-2*t3)*p[i+1][1]+(t3-t2)*h*m[i+1]}}
// Collects faces, welds their corners, then gives every corner the area-weighted normal of the faces that meet it within a fold angle: flats stay flat, bevels turn, folds stay sharp.
class Form{
  constructor(){this.V=[];this.map=new Map();this.I=[];this.A=[];this.T=[];this.C=[];this.part=0;this.col=null;this.ao=null;this.dir=null;this.mirror=true}
  p(x,y,z){const k=(Math.round(x*2000)+8192)*536870912+(Math.round(y*2000)+1024)*32768+Math.round(z*2000)+16384;let i=this.map.get(k);if(i===undefined){i=this.V.length/3;this.V.push(x,y,z);this.map.set(k,i)}return i}
  tri(a,b,c,ua,ub,uc){if(this.mirror){this._t(a,b,c,ua,ub,uc,0);this._t([-a[0],a[1],a[2]],[-b[0],b[1],b[2]],[-c[0],c[1],c[2]],ua,ub,uc,1)}else this._t(a,b,c,ua,ub,uc,0)}
  _t(a,b,c,ua,ub,uc,m){const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;if(nx*nx+ny*ny+nz*nz<1e-11)return;
    const d=this.dir,cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3,cz=(a[2]+b[2]+c[2])/3,o=m?d(-cx,cy,cz):d(cx,cy,cz);if((m?-nx:nx)*o[0]+ny*o[1]+nz*o[2]<0){let t=b;b=c;c=t;t=ub;ub=uc;uc=t;nx=-nx;ny=-ny;nz=-nz}
    const i=this.p(a[0],a[1],a[2]),j=this.p(b[0],b[1],b[2]),k=this.p(c[0],c[1],c[2]);if(i===j||j===k||i===k)return;this.I.push(i,j,k);this.A.push(nx,ny,nz);ua?this.T.push(ua[0],ua[1],ub[0],ub[1],uc[0],uc[1]):this.T.push(0,0,0,0,0,0);const C=this.col||COL[this.part]||[128,128,128];this.C.push(this.part,C[0],C[1],C[2],this.ao===null?-1:this.ao)}
  quad(a,b,c,d,u){ // split along the shorter diagonal
    const e=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2;if(e(a,c)<=e(b,d)){this.tri(a,b,c,u&&u[0],u&&u[1],u&&u[2]);this.tri(a,c,d,u&&u[0],u&&u[2],u&&u[3])}else{this.tri(a,b,d,u&&u[0],u&&u[1],u&&u[3]);this.tri(b,c,d,u&&u[1],u&&u[2],u&&u[3])}}
  // rows of points; cell(i,j) names the part, or null for none
  grid(R,cell,uv){for(let j=0;j<R.length-1;j++)for(let i=0;i<R[j].length-1;i++){const k=typeof cell==='number'?cell:cell(i,j);if(k===null)continue;this.part=k;this.quad(R[j][i],R[j][i+1],R[j+1][i+1],R[j+1][i],uv&&uv(i,j,k))}}
  // a box with its edges planed off; t reshapes its points
  box(x,y,z,w,h,l,b,t){const s=[w/2,h/2,l/2],c=[x,y,z],id=(a,sx,sy,sz)=>{const g=[sx,sy,sz],q=g.map((v,i)=>v*(i===a?s[i]:Math.max(0,s[i]-b)));if(t)t(q);return[c[0]+q[0],c[1]+q[1],c[2]+q[2]]},D=this.dir;this.dir=(X,Y,Z)=>[(X-x)/w,(Y-y)/h,(Z-z)/l];const S=[-1,1];
    for(const p of S)for(const q of S){this.quad2(id(0,p,-1,q*0-1),id(0,p,1,-1),id(0,p,1,1),id(0,p,-1,1),q>0);this.quad2(id(1,-1,p,-1),id(1,1,p,-1),id(1,1,p,1),id(1,-1,p,1),q>0);this.quad2(id(2,-1,-1,p),id(2,1,-1,p),id(2,1,1,p),id(2,-1,1,p),q>0);
      if(b>0){this.quad(id(0,p,q,-1),id(1,p,q,-1),id(1,p,q,1),id(0,p,q,1));this.quad(id(0,p,-1,q),id(2,p,-1,q),id(2,p,1,q),id(0,p,1,q));this.quad(id(1,-1,p,q),id(2,-1,p,q),id(2,1,p,q),id(1,1,p,q));for(const r of S)this.tri(id(0,r,p,q),id(1,r,p,q),id(2,r,p,q))}}this.dir=D}
  quad2(a,b,c,d,go){if(go)this.quad(a,b,c,d)}
  // write into a Builder mesh
  emit(B,kind,fold=.82){const{V,I,A,T,C}=this,nt=I.length/3,nv=V.length/3,head=new Int32Array(nv).fill(-1),next=new Int32Array(I.length),U=new Float32Array(nt*3);for(let t=0;t<nt;t++){const l=Math.hypot(A[t*3],A[t*3+1],A[t*3+2]);U[t*3]=A[t*3]/l;U[t*3+1]=A[t*3+1]/l;U[t*3+2]=A[t*3+2]/l;for(let k=0;k<3;k++){const v=I[t*3+k];next[t*3+k]=head[v];head[v]=t*3+k}}
    const out=new Int32Array(I.length).fill(-1),raw=B.raw;B.raw=1;B.m=kind;const N=new Float32Array(I.length*3);
    for(let v=0;v<nv;v++)for(let c=head[v];c>=0;c=next[c]){const t=c/3|0,ax=U[t*3],ay=U[t*3+1],az=U[t*3+2];let x=0,y=0,z=0;for(let d=head[v];d>=0;d=next[d]){const s=d/3|0;if(U[s*3]*ax+U[s*3+1]*ay+U[s*3+2]*az>fold){x+=A[s*3];y+=A[s*3+1];z+=A[s*3+2]}}const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l;N[c*3]=x;N[c*3+1]=y;N[c*3+2]=z;
      let hit=-1;for(let d=head[v];d!==c;d=next[d]){const s=d/3|0;if(C[s*5]===C[t*5]&&C[s*5+1]===C[t*5+1]&&C[s*5+4]===C[t*5+4]&&Math.abs(N[d*3]-x)+Math.abs(N[d*3+1]-y)+Math.abs(N[d*3+2]-z)<.02&&T[d*2]===T[c*2]&&T[d*2+1]===T[c*2+1]){hit=out[d];break}}
      if(hit<0){B.emis=C[t*5];B.c=[C[t*5+1],C[t*5+2],C[t*5+3]];const Y=V[v*3+1],a=C[t*5+4]<0?.42+.58*ss(.05,.62,Y):C[t*5+4];hit=B.v(V[v*3],V[v*3+2],Y,x,z,y,T[c*2],T[c*2+1],0,0,a)}out[c]=hit}
    for(let t=0;t<nt;t++)B.tri(out[t*3],out[t*3+2],out[t*3+1]);B.raw=raw;B.emis=0}
}
// ---- wheel: tyre with tread, shoulder and wall, a rim lip, a dished barrel and spokes standing in it
function wheel(S,x,z,r,w,lv,o={}){const rr=r*(o.rim||.69),xo=x+w/2,N=lv>1?22:lv?12:7,D=S.dir,ring=(R,X)=>Array.from({length:N+1},(_,i)=>{const a=i*2*PI/N;return[X,r+Math.sin(a)*R,z+Math.cos(a)*R]});S.ao=.9;const cap=c=>{const q=rr-.013;S.dir=()=>[1,0,0];S.ao=.95;S.col=c;S.grid([ring(q,xo-.02),ring(q*.66,xo-.034),ring(q*.56,xo-.012)],P.FLAT);S.col=null;const g=ring(q*.4,xo+.012);S.grid([ring(q*.56,xo-.012),g],P.METAL);S.part=P.METAL;for(let i=0;i<N;i++)S.tri(g[i],g[i+1],[xo+.02,r,z]);S.ao=null;S.dir=D};
  if(!lv){S.dir=()=>[1,0,0];const t=ring(r,xo),h=ring(rr,xo);S.col=null;for(let i=0;i<N;i++){S.part=P.TYRE;S.quad(t[i],t[i+1],h[i+1],h[i])}S.part=P.RIM;S.col=o.steel||o.rimc||COL[P.METAL];for(let i=1;i<N-1;i++)S.tri(h[0],h[i],h[i+1],...[0,i,i+1].map(k=>[Math.cos(k*2*PI/N),Math.sin(k*2*PI/N)]));S.col=null;S.dir=D;S.ao=null;return}
  S.dir=(X,Y,Z)=>[X>x+w*.3?.6:0,(Y-r)/r,(Z-z)/r];S.grid(lv>1?[ring(r*.93,x-w/2),ring(r,x-w*.36),ring(r,x+w*.36),ring(r*.955,x+w*.5)]:[ring(r,x-w/2),ring(r,x+w*.4)],P.TYRE);
  S.dir=()=>[1,0,0];S.grid(lv>1?[ring(r*.955,xo),ring((r+rr)*.5,xo+.006),ring(rr+.006,xo-.004)]:[ring(r,x+w*.4),ring(rr,xo)],P.TYRE);
  if(lv>1){S.col=o.rimc||COL[P.METAL];S.grid([ring(rr+.006,xo-.004),ring(rr-.012,xo-.008)],P.METAL);S.col=[70,71,74];S.dir=(X,Y,Z)=>[0,r-Y,z-Z];S.ao=.45;S.grid([ring(rr-.012,xo-.008),ring(rr-.02,xo-.085)],P.METAL);S.dir=()=>[1,0,0];S.ao=.3;S.col=[34,34,36];S.part=P.TRIM;const b=ring(rr-.02,xo-.085);for(let i=1;i<N-1;i++)S.tri(b[0],b[i],b[i+1]);
    if(o.steel)return cap(o.steel);S.col=o.rimc||COL[P.METAL];S.ao=.95;const n=o.spokes||5,tw=o.twin??1,f=rr-.013;for(let i=0;i<n;i++)for(const e of tw?[-1,1]:[0]){const a=(i+.25)*2*PI/n,c=Math.cos(a),s=Math.sin(a),pt=(R,q,X)=>[X,r+s*R+c*q,z+c*R-s*q],w0=tw?.013:.026,w1=tw?.015:.034,q0=e*.018,q1=e*(tw===2?.03:.056),X0=xo-.028,X1=xo-.012,A=pt(.03,q0-w0,X0),B=pt(.03,q0+w0,X0),C=pt(f,q1+w1,X1),E=pt(f,q1-w1,X1),k=p=>[p[0]-.03,p[1],p[2]];S.part=P.METAL;S.dir=()=>[1,0,0];S.quad(A,B,C,E);S.col=[60,61,64];S.dir=()=>[0,-s*0+c,-s];S.quad(B,C,k(C),k(B));S.dir=()=>[0,-c,s];S.quad(A,E,k(E),k(A));S.col=o.rimc||COL[P.METAL]}
    S.dir=()=>[1,0,0];const h=[];for(let i=0;i<8;i++)h.push([xo-.02,r+Math.sin(i*PI/4)*.05,z+Math.cos(i*PI/4)*.05]);S.part=P.METAL;for(let i=1;i<7;i++)S.tri(h[0],h[i],h[i+1])}
  else{S.part=P.RIM;S.col=o.steel||o.rimc||COL[P.METAL];const h=ring(rr,xo),c=[xo-.03,r,z];for(let i=0;i<N;i++)S.tri(h[i],h[i+1],c,[Math.cos(i*2*PI/N),Math.sin(i*2*PI/N)],[Math.cos((i+1)*2*PI/N),Math.sin((i+1)*2*PI/N)],[0,0])}
  S.col=null;S.ao=null;S.dir=D}
// a four-sided patch between a front edge, a back edge and a side; the fourth side is the centre line, whose height is c(z)
function patch(F,K,Sd,c,e=2.2){const n=F.length-1,m=Sd.length-1,z0=Sd[0][2],z1=Sd[m][2],f0=F[0],k0=K[0],R=[];for(let j=0;j<=m;j++){const t=m===0?0:Math.abs(z1-z0)<1e-4?j/m:(Sd[j][2]-z0)/(z1-z0),row=[],zc=mix(f0[2],k0[2],t),C=[0,c?(j===0?f0[1]:j===m?k0[1]:c(zc)):mix(f0[1],k0[1],t),zc];for(let i=0;i<=n;i++){if(j===0){row.push(F[i]);continue}if(j===m){row.push(K[i]);continue}if(i===n){row.push(Sd[j]);continue}const u=n?mix(F[i][0]/F[n][0],K[i][0]/K[n][0],t):0,q=[0,0,0];for(let a=0;a<3;a++){const w=a===1?u**e:a===2?u*u:u,lin=mix(F[i][a],K[i][a],t),s=mix(C[a],Sd[j][a],w),b=mix(mix(F[0][a],F[n][a],w),mix(K[0][a],K[n][a],w),t);q[a]=lin+s-b}row.push(q)}R.push(row)}return R}
const W3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
// ---- the car
export function car(S,o,lv){const{L,H,r}=o,W=o.W/2,zF=L/2,zR=-L/2,zf=zF-o.fo,zr=zR+o.ro,Ra=r+(o.gap||.04),Af=o.Af||.6,Ar=o.Ar||.4,nf=o.nf||2.5,mf=o.mf||2,nr=o.nr||3.4,mr=o.mr||2.2,z0=zF-Af,z1=zR+Ar;
  const body=(x,y,z)=>[x,(y-.72)*1.2,z-clamp(z,zR+.9,zF-.9)];S.dir=body;
  // plan outline: straight sides closing in curves at nose and tail
  const plan=(x,z,front)=>{if(front!==undefined&&z===null){const k=front?1:0;z=k?z0+Af*(1-(x/W)**nf)**(1/mf):z1-Ar*(1-(x/W)**nr)**(1/mr)}else if(x===null)x=z>z0?W*(1-((z-z0)/Af)**mf)**(1/nf):z<z1?W*(1-((z1-z)/Ar)**mr)**(1/nr):W;
    let nx=1,nz=0;if(z>z0){nx=nf/W*(x/W)**(nf-1);nz=mf/Af*((z-z0)/Af)**(mf-1)}else if(z<z1){nx=nr/W*(x/W)**(nr-1);nz=-mr/Ar*((z1-z)/Ar)**(mr-1)}const l=Math.hypot(nx,nz);return{x,z,nx:nx/l,nz:nz/l,f:ss(.05,.8,(z-z0)/Af),b:ss(.05,.75,(z1-z)/Ar)}};
  const zA=o.zA,shl=line([[zR,o.belt2?o.belt2-.11:o.sh1],[zr,o.sh1-.004],[zA,o.sh0],[zf,o.sh0-.012],[zF,o.sh0-.09]]),belt=line([[zR,o.belt2||o.belt1],...o.belt2?[[zR+.42,mix(o.belt1,o.belt2,.22)]]:[],[o.zC,o.belt1],[zA,o.belt0],[zf+.05,mix(o.belt0,o.nose,.3)],[zF-.12,o.nose],[zF,o.nose-.01]]);
  // rails round the body: [height, set back] at side, nose and tail
  const si=o.sill||.2,RL=o.rails({si,shl,belt,o}),keep=lv>1?RL.map((_,i)=>i):lv?o.lowRails:o.farRails,nR=keep.length;
  const bow=z=>.02*((z-.1)/(L/2))**2;
  const rail=(j,s)=>{const q=RL[j],a=q[0](s.z),y=mix(mix(a,q[2],s.f),q[4],s.b),d=mix(mix(q[1]+bow(s.z),q[3],s.f),q[5],s.b);return[y,d]};
  // stations round the body, nose to tail
  const st=[],add=(s,k)=>{s.k=k;st.push(s)},xs=lv>1?o.xf:lv?o.xf1:o.xf0,arch=(zw,t)=>{if(!lv){return}const n=lv>1?14:7;add({...plan(null,zw+Ra+.001)},t);for(let i=0;i<=n;i++){const a=i*PI/n,z=zw+Math.cos(a)*(Ra-(i===0||i===n?.0008:0));add({...plan(null,z),arch:r+Math.sin(a)*Ra},t)}add({...plan(null,zw-Ra-.001)},t)};
  const xe=lv>1?[...o.xr.filter(x=>x<W*.85),W*.885,W*.945]:lv?o.xr1:o.xr0;for(const x of xs)add(plan(x,null,true),'f');arch(zf,'af');const cut=(z,w)=>{if(lv>1){add(plan(null,z+.004),'c'+w);add(plan(null,z-.004),'c')}else add(plan(null,z),'c')};
  if(!lv){add(plan(null,z0),'s')}if(lv!==1)cut(o.dA,'1');if(lv&&zA<zf-Ra-.02&&Math.abs(zA-o.dA)>.05)add(plan(null,zA),'A');if(lv>1)add(plan(null,(o.dA+o.dB)/2),'m');if(lv)cut(o.dB,'2');if(lv>1&&o.dC!==undefined)add(plan(null,(o.dC+o.dB)/2),'m');if(o.dC!==undefined&&lv>1)cut(o.dC,'3');arch(zr,'ar');if(!lv)add(plan(null,z1),'s');if(lv>1)for(const u of[.978,.996])add(plan(W*u,null,false),'s');for(const x of xe)add(plan(x,null,false),'r');
  st.sort((a,b)=>{const u=s=>s.z>z0?-s.nx*0+(Math.atan2(s.x/W,Math.max(0,(s.z-z0)/Af))):s.z<z1?100+Math.atan2(Math.max(0,(z1-s.z)/Ar),s.x/W):10+(z0-s.z);return u(a)-u(b)});
  // the rear door shuts round the wheel: its upper part leans back over the arch
  const wrap=o.wrap||0,lean=(z,y)=>{if(!wrap||o.dC===undefined)return 0;const d=z>o.dC?ss(o.dB-.02,o.dC,z*1):ss(zr-Ra,o.dC,z);return-wrap*ss(r+Ra*.8,shl(o.dC)+.02,y)*(z>o.dC?1-ss(o.dC,o.dB-.05,z):ss(zr-Ra*.95,o.dC,z))};
  const G=keep.map(()=>[]);st.forEach((s,i)=>{const pr=keep.map(j=>rail(j,s));let yA=-1,oA=0;if(s.arch){yA=s.arch;let j=0;while(j<nR-2&&pr[j+1][0]<yA)j++;const t=clamp((yA-pr[j][0])/(pr[j+1][0]-pr[j][0]),0,1);oA=mix(pr[j][1],pr[j+1][1],t)}s.aY=yA;s.aO=oA;for(let j=0;j<nR;j++){let[y,d]=pr[j];if(y<yA){y=yA;d=oA}const fl=o.flare&&lv?o.flare*Math.exp(-(((Math.hypot(s.z-(s.z>0?zf:zr),y-r)-Ra)/.07)**2)):0,q=[s.x-s.nx*(d-fl),y,s.z-s.nz*(d-fl)+lean(s.z,y)];if(q[0]<.0005)q[0]=0;G[j].push(q)}});
  const mid=(i)=>({x:(st[i].x+st[i+1].x)/2,z:(st[i].z+st[i+1].z)/2,f:(st[i].f+st[i+1].f)/2,b:(st[i].b+st[i+1].b)/2,cut:/^c\d/.test(st[i].k)&&st[i+1].k==='c'?+st[i].k[1]:0});const cells=st.slice(1).map((_,i)=>mid(i));
  COL[P.HEAD]=COL[P.GRILLE]=[20*(o.face||0),0,0];const row=q=>keep.findIndex(k=>k>=q),up=[row(Math.min(6,lv>1?o.gr0??6:6)),row(7)],lw=[row(2),row(4)];
  S.grid(G,(i,j)=>{const c=cells[i];return o.cell(c,keep[j],keep[j+1],lv)},(i,j,k)=>{if(k===P.HEAD||k===P.TAIL||k===P.GRILLE){const a=k===P.GRILLE?[0,1]:k===P.HEAD?o.lampF:o.lampR,g=q=>k===P.GRILLE?q.x:(q.x-a[0])/(a[1]-a[0]);const A=g(st[i]),B=g(st[i+1]),hi=j>=up[0],b=hi?up:lw,Y=q=>(hi?1.01:.01)+.98*(G[q][i][1]-G[b[0]][i][1])/(G[b[1]][i][1]-G[b[0]][i][1]),y0=k===P.GRILLE?Y(j):0,y1=k===P.GRILLE?Y(j+1):1;return[[A,y0],[B,y0],[B,y1],[A,y1]]}});
  const top=G[nR-1];
  // arches: a turned lip, then the dark well with the wheel standing in it
  if(lv)for(const[zw,t]of[[zf,'af'],[zr,'ar']]){const e=[];st.forEach((s,i)=>{if(s.k===t&&s.arch)e.push(G[0][i])});const D=S.dir,xi=W-.32,lo=si+.02,ie=[];st.forEach((s,i)=>{if(s.k===t&&!s.arch)ie.push(i)});const col=i=>G.map(q=>q[i]).filter(q=>q[1]<r-.004),E=[...col(ie[0]),...e,...col(ie[1]).reverse()];
    S.dir=(x,y,z)=>[0,r-y,zw-z];S.ao=.22;S.col=null;if(lv>1)S.grid([E,E.map(p=>[p[0]-.03,p[1],p[2]])],o.clad?P.TRIM:P.PAINT);S.ao=.12;S.col=[12,12,13];S.grid([lv>1?E.map(p=>[p[0]-.03,p[1],p[2]]):E,E.map(p=>[xi,p[1],p[2]])],P.TRIM);S.dir=()=>[1,0,0];S.part=P.TRIM;const q=E.map(p=>[xi,p[1],p[2]]);for(let i=1;i<q.length-1;i++)S.tri(q[0],q[i],q[i+1]);S.col=null;S.ao=null;
    if(o.clad){S.dir=(x,y,z)=>[1,(y-r)*.4,(z-zw)*.4];const cw=o.clad,out=(p,R,d)=>{const a=Math.atan2(p[1]-r,p[2]-zw),s=plan(null,clamp(zw+Math.cos(a)*R,zR+.02,zF-.02));return[Math.max(p[0]-.012,s.x-s.nx*(p[0]<s.x-.03?s.x-p[0]:.004))+d,r+Math.sin(a)*R,zw+Math.cos(a)*R]};const A=e.map(p=>p.slice()),B=e.map(p=>out(p,Ra+cw,.012)),C=e.map(p=>out(p,Ra+cw+.004,-.02));const lw=q=>[q[0]-.008,si+.1,q[2]];S.grid([[lw(A[0]),...A,lw(A[A.length-1])],[lw(B[0]),...B,lw(B[B.length-1])],[lw(C[0]),...C,lw(C[C.length-1])]],P.TRIM)}S.dir=D}
  // floor
  {const D=S.dir;S.dir=()=>[0,-1,0];S.ao=.1;S.col=[10,10,11];S.part=P.TRIM;const f=si+.03,x=W-.33;S.quad([0,f,zF-.25],[x,f,zF-.25],[x,f,zR+.25],[0,f,zR+.25]);S.quad([x,f,zf-Ra-.02],[W-.1,f,zf-Ra-.02],[W-.1,f,zr+Ra+.02],[x,f,zr+Ra+.02]);S.col=null;S.ao=null;S.dir=D}
  // wheels
  const xw=W-.022-o.tw/2;for(const z of[zf,zr])wheel(S,lv?xw:W-o.tw/2+.035,z,r,o.tw,lv,o.wh);
  // ---- glasshouse
  const kF=st.findIndex(s=>s.k==='f'&&s.x>=xs[xs.length-1]-1e-6)-0,iK=kF,near=z=>{let b=0,d=9;top.forEach((p,i)=>{if(i>=iK&&st[i].z<z0+.3&&st[i].z>z1-.3){const e=Math.abs(p[2]-z);if(e<d&&st[i].k!=='c'){d=e;b=i}}});return b},rf=line(o.roof);
  const xb=W-o.in0,xt=W-o.in1,cu=st.slice(0,iK+1).map(s=>s.x/st[iK].x);
  const cant=z=>rf(z)-o.cant;
  const scr=(xA,z,y,bw,dy,U)=>U.map(u=>[xA*u,y-dy*u**2.4,z-bw*u*u]);
  const y0=belt(zA)-.012,wsB=scr(xb-.045,o.cowl,o.cowlY,o.cowl-zA-.03,o.cowlY-y0,cu),wsT=scr(xt-.05,o.head,rf(o.head)-.012,o.hbow||.09,rf(o.head)-.012-cant(o.head-(o.hbow||.09))-.008,cu);
  const hd=o.hd||.955,rows=lv>1?[0,.045,.35,.68,hd,1]:lv?[0,.5,hd,1]:[0,1],bulge=(R,d,ax)=>R;
  const loft=(A,B,bx,bz,vs=rows)=>vs.map(v=>A.map((a,i)=>{const p=W3(a,B[i],v),b=4*v*(1-v);p[0]+=(bx*b+(v===hd&&bx?o.eave||0:0))*(a[0]>0?1:0);p[2]+=bz*b;p[1]+=Math.abs(bz)*b*.6;return p}));
  const gd=(x,y,z)=>[x,(y-belt(0)+.1),(z-clamp(z,o.back.z0+.5,zA-.5))*1.2],gz=[clamp(Math.round((zA)*40)+128,0,255),clamp(Math.round(o.zC*40)+128,0,255),clamp(Math.round((H-1)*100),0,255)],guv=(i,j,k)=>k===P.GLASS?[[belt(0),xt],[belt(0),xt],[belt(0),xt],[belt(0),xt]]:null;
  S.dir=gd;COL[P.GLASS]=gz;S.ao=1;
  const last=rows.length-2,ws=loft(wsB,wsT,0,o.wsb??.02);S.grid(ws,(i,j)=>j===last&&lv?P.PAINT:lv>1&&(j===0||j===last-1&&0)?P.GLOSS:P.GLASS,guv);
  // side: [foot, head] of each upright, and what follows it
  const sd=o.side(lv),yb=z=>belt(z)-.012,sB=sd.map(q=>[xb-(q[3]||0),yb(q[0]),q[0]]),sT=sd.map(q=>[xt-(q[3]||0),cant(q[1]),q[1]]),sw=loft(sB,sT,o.barrel??.016,0);
  S.grid(sw,(i,j)=>{const k=sd[i][2];return lv>1&&j===0?(o.chrome?P.METAL:o.back.solid?P.PAINT:P.GLOSS):lv&&j===last?(o.railc??P.PAINT):k},guv);
  // the pillar between the windscreen and the side
  {const a=ws.map(q=>q[q.length-1]),b=sw.map(q=>q[0]);S.grid(a.map((p,j)=>[p,b[j]]),P.PAINT)}
  // back: the tail glass and the pillar to it
  const bg=o.back,rx=lv>1?[0,bg.solid?.005:.3,.62,.88,1]:lv?[0,.6,1]:[0,1],rB=rx.map(u=>[(xb-bg.p0)*u,mix(bg.y0,yb(bg.z0),u**3),bg.z0+bg.b0*u*u]),rT=rx.map(u=>[(xt-bg.p1)*u,mix(rf(bg.z1)-.03,cant(bg.z1)-.004,u**3),bg.z1+bg.b1*u*u]),rw=loft(rB,rT,0,-(bg.bulge??.012));
  S.grid(rw,(i,j)=>bg.port&&(i>=(lv>1?2:1)||lv&&j===last||lv>1&&j===0)?P.PAINT:bg.solid?(lv>1&&i===0?P.GLOSS:P.PAINT):lv&&j===last?P.GLOSS:lv>1&&j===0?P.GLOSS:lv>1&&i===3?P.GLOSS:P.GLASS,guv);{const a=rw.map(q=>q[q.length-1]),b=sw.map(q=>q[q.length-1]);S.grid(a.map((p,j)=>[p,b[j]]),P.PAINT)}
  // roof
  S.dir=()=>[0,1,0];{const rE=o.lip?rx.map(u=>[(xt-bg.p1)*u*1.0,mix(rf(bg.z1-o.lip)-.004,cant(bg.z1)-.006,u**3),bg.z1-o.lip+bg.b1*u*u]):null,U=cu,F=wsT,K=U.map(u=>{const u2=u;return[(xt-bg.p1)*u2,mix(rf(bg.z1)-.004*0-.03*0,cant(bg.z1),u2**3)-(o.lip?0:.0),bg.z1+bg.b1*u2*u2]});K[K.length-1]=rT[rT.length-1].slice();if(!o.lip)U.forEach((u,i)=>{K[i][1]=mix(rf(bg.z1)-.03,cant(bg.z1)-.004,u**3)});
    const Sd=[wsT[wsT.length-1],...sT,rT[rT.length-1]].filter((p,i,A)=>i===0||i===A.length-1||p[2]<A[i-1][2]-1e-4&&p[2]>A[A.length-1][2]+.02),R=patch(F,K,Sd,z=>rf(z),o.crown||3);if(o.roofc!==undefined)S.col=null;S.grid(R,o.roofc??P.PAINT);
    if(o.lip){const E=U.map(u=>[(xt-bg.p1-.01)*u,mix(rf(bg.z1-o.lip)-.012,cant(bg.z1)-.012,u**3),bg.z1-o.lip+(bg.b1+o.lip*.55)*u**3]),E2=E.map(p=>[p[0],p[1]-.03,p[2]+.004]),Q=K.map((p,i)=>[p[0],p[1]-.045,p[2]+.012]);S.grid([K,E],P.PAINT);S.dir=()=>[0,-.2,-1];S.grid([E,E2],P.PAINT);S.dir=()=>[0,-1,-.3];S.ao=.3;S.grid([E2,Q],P.TRIM);S.ao=1}}
  // bonnet, with its shut line, up to the wiper trough
  S.ao=null;S.dir=()=>[0,1,.15];const iA=near(zA),hood=line(o.valley||[[zA,o.cowlY+.004],[o.cowl+.02,o.cowlY+.002],[mix(o.cowl,zF,.5),mix(o.cowlY,o.nose+.012,.42)],[zF-.1,o.nose+.016],[zF,o.nose]]);
  {const F=top.slice(0,iK+1),Sd=top.slice(iK,iA+1),e=o.cowl+.035,K=F.map((p,i)=>{const u=p[0]/F[iK][0];return[Sd[Sd.length-1][0]*u,mix(hood(e)-.006,Sd[Sd.length-1][1],u**2.6),mix(e,Sd[Sd.length-1][2],u*u)]}),cr=lv?o.hoodCrease||0:0;
    if(lv>1){const g=.007,inn=(p,a)=>p,F2=F.map((p,i)=>[i===iK?p[0]-g:p[0],p[1],p[2]-g]),S2=Sd.map((p,i)=>i===0?F2[iK]:[p[0]-g,p[1],p[2]]),K2=K.map((p,i)=>i===iK?S2[S2.length-1]:p);const R=patch(F2,K2,S2,hood);if(cr)for(let j=1;j<R.length-1;j++)for(let i=1;i<iK;i++){const u=R[j][i][0]/R[j][iK][0],t=j/(R.length-1);R[j][i][1]+=cr*ss(.86,.62,u)*Math.sin(t*PI)**.5}S.grid(R,P.PAINT);S.ao=.3;S.grid([F,F2],P.GLOSS);S.grid([Sd,S2],P.GLOSS)}else S.grid(patch(F,K,Sd,hood),o.old?i=>i?P.PAINT:null:P.PAINT);
    S.ao=.35;S.grid([K,wsB.map((p,i)=>[lv?(K[i]?K[i][0]:p[0]):p[0],p[1]-.012,p[2]-.03])],P.GLOSS)}
  // ledge under the side windows, then boot lid or tail
  S.ao=null;S.dir=()=>[.3,1,0];const nx=xe.length,iD=Math.min(top.length-nx,near(sd[sd.length-1][0]));{const a=top.slice(iA,iD+1);S.grid([a,a.map(p=>[xb-.03,p[1]-.006,p[2]])],o.back.solid?P.PAINT:P.GLOSS)}
  S.dir=()=>[0,1,-.15];{const F=top.slice().reverse(),n=nx-1,E=F.slice(0,n+1),Sd=F.slice(n,F.length-iD),K=E.map((p,i)=>{const u=p[0]/E[n][0];return[Sd[Sd.length-1][0]*u,mix(bg.y0-.008,Sd[Sd.length-1][1]-.004,u**3),mix(bg.z0-.01,Sd[Sd.length-1][2],u*u)]}),dk=o.deck?line(o.deck):null;S.grid(Sd.length>1?patch(E,K,Sd,dk):[E,K],P.PAINT)}
  S.dir=body;return{W,zF,zR,zf,zr,xb,xt,belt,shl,rf,cant,plan,rail,ws,sw,rw,wsB,wsT,top,nose:G.map(r=>r[0]),tail:G.map(r=>r[r.length-1])}}
// ---- the kinds. Lengths in metres: L W H, fo/ro front and rear overhang, r tyre radius; heights are read off against the wheel.
const G_=P.GLASS,B_=P.GLOSS,PT=P.PAINT;
const rails=({si,shl,belt,o})=>{const n=o.nose,a=o.lampY0,b=o.lampY1,t=o.belt2||o.belt1,c=o.tailY0,d=o.tailY1,k=o.tuck??1,ti=o.ti??1,h=o.sh0-.013,q=si+.17,i0=o.bd??.05,i1=o.bi??.062;return[[()=>si,.11,si,.2,si+.04,.14],[()=>si+.025,.05,si+.02,.07,si+.06,.05],[()=>si+.11,.026,si+.08,.015,si+.14,.012],[()=>q,.05*k,si+.12,.004,si+.21,0],[()=>mix(q,h,.3),.034*k,a-.185,0,mix(si+.21,c,.6),0],[()=>mix(q,h,.64),.014*k,a-.08,.004,o.bump||c-.13,o.bumpD??.03],
  [z=>shl(z)-.013,0,a,.03,c,.045*ti],[z=>shl(z)+.008,.005,b,.085*(o.fl??1),d,.055*ti],[z=>belt(z)-.022,i0,n-.014,.13*(o.fl??1),t-.02,.075*ti],[z=>belt(z),i1,n,.155*(o.fl??1),t,.09*ti]]};
const cell=o=>(c,j,k,lv)=>{if(c.z>o.L/2-.5&&c.f>.12){const x=c.x,q=o.grl||.42;if(j>=6&&k<=7&&x>o.lampF[0]&&x<o.lampF[1])return P.HEAD;if(j>=(o.gr0??6)&&k<=7&&x<q&&!o.ev)return P.GRILLE;if(k<=2)return P.TRIM;if(j>=2&&k<=4&&x<(o.inl||.5)+(lv>1?0:o.inx??.1))return P.GRILLE;return PT}
  if(c.z<-o.L/2+.45&&c.b>.1){if(j>=6&&k<=7&&c.x>o.lampR[0]&&c.b>(o.tb||.1))return P.TAIL;if(o.back.solid&&c.x<.005&&j>=2)return P.GLOSS;if(c.cut&&j>=4)return P.GLOSS;if(k<=(o.clad?3:2))return P.TRIM;return PT}
  if(k<=(o.clad?3:1))return P.TRIM;if(c.cut&&j>=2)return P.GLOSS;return PT};
const spec=o=>{o={lowRails:[0,2,4,6,7,9],farRails:[0,6,7,9],xf:[0,.14,.32,.46,.57,.7,.8],xf1:[0,.46,.8],xf0:[0,.46,.78],xr:[0,.16,.32,.52,.66,.78,.85],xr1:[0,.57,.82,.94,.99].map(q=>q*o.W/2),xr0:[0,.52,.8],lampF:[.46,.81],lampR:[.5,.9],in0:.075,cant:.05,tw:.205,rails,...o};o.cell??=cell(o);return o};
// the uprights along the side: door glass, middle post, rear door glass, and any quarter light, each as foot and head positions
const ups=(a,b,c,d)=>lv=>{const m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],o=[[...a,G_]];if(lv>1)o.push([...m(a,b),G_]);if(lv)o.push([...b,B_],[b[0]-.09,b[1]-.08,G_]);if(lv>1)o.push([...m(b,c),G_]);if(c.length>2){if(lv)o.push([c[0],c[1],B_],[c[0]-.06,c[1]-.05,G_]);o.push([c[2],c[3],PT])}else o.push([...c,PT]);if(lv>1)o.push([...m(c.slice(-2),d),PT]);o.push([...d,PT]);return o};
const old=o=>spec({hd:.9,crown:2.5,bi:.075,lampF:[9,9],grl:0,gr0:7,lampR:[.7,.95],tb:.5,wrap:.06,mh:.1,mw:.17,round:1,eave:.03,hand:[o.dB+.13,o.dB-.14],...o});
export const KINDS={
  small:spec({face:1,L:4.05,W:1.76,H:1.46,fo:.81,ro:.68,r:.318,grl:.32,inl:.56,sh0:.8,sh1:.87,belt0:.93,belt1:1.0,nose:.815,lampY0:.635,lampY1:.785,tailY0:.76,tailY1:.93,zA:.88,cowl:1.08,cowlY:.985,head:.36,in1:.275,dA:.74,dB:-.17,dC:-.95,zC:-1.12,wrap:.2,wh:{spokes:5},
    roof:[[-1.78,1.345],[-1.25,1.425],[-.3,1.46],[.36,1.395],[.5,1.35]],side:ups([.84,.2],[-.13,-.18],[-1.16,-1.07],[-1.8,-1.55]),back:{y0:1.0,z0:-1.905,b0:.07,p0:.07,z1:-1.62,b1:.05,p1:.035},lip:.12}),
  hatch:spec({L:4.28,W:1.79,H:1.45,fo:.86,ro:.78,r:.327,sh0:.79,sh1:.855,belt0:.92,belt1:.985,nose:.79,lampY0:.655,lampY1:.755,tailY0:.77,tailY1:.905,zA:.92,cowl:1.13,cowlY:.965,head:.31,in1:.285,dA:.79,dB:-.18,dC:-.97,zC:-1.2,wrap:.22,inl:.6,lampF:[.42,.82],xf:[0,.14,.28,.42,.58,.71,.81],xf1:[0,.42,.81],xf0:[0,.42,.79],grl:.4,wh:{spokes:5,twin:2,rim:.7},
    roof:[[-1.85,1.33],[-1.3,1.415],[-.3,1.45],[.31,1.385],[.45,1.34]],side:ups([.87,.14],[-.14,-.19],[-1.2,-1.06,-1.42,-1.22],[-1.86,-1.58]),back:{y0:.99,z0:-1.99,b0:.09,p0:.07,z1:-1.66,b1:.05,p1:.035},lip:.12}),
  suv:spec({face:2,L:4.45,W:1.84,H:1.64,fo:.88,ro:.85,r:.352,gap:.05,sill:.27,clad:.055,sh0:.945,sh1:.99,belt0:1.07,belt1:1.12,nose:.98,lampY0:.79,lampY1:.91,tailY0:.88,tailY1:1.03,zA:.96,cowl:1.17,cowlY:1.125,head:.5,in1:.265,dA:.83,dB:-.12,dC:-.93,zC:-1.4,wrap:.17,Af:.52,nf:2.8,xf:[0,.14,.28,.41,.49,.63,.75,.84],xf1:[0,.41,.49,.84],xf0:[0,.49,.8],lampF:[.49,.85],grl:.41,gr0:5,inl:.63,railc:P.PAINT,wh:{spokes:5,rim:.68},
    roof:[[-2.0,1.535],[-1.4,1.61],[-.3,1.64],[.5,1.575],[.62,1.54]],side:ups([.92,.33],[-.08,-.13],[-1.1,-1.06,-1.62,-1.5],[-1.98,-1.82]),back:{y0:1.12,z0:-2.09,b0:.08,p0:.07,z1:-1.9,b1:.05,p1:.035},lip:.13,bars:1}),
  saloon:spec({face:3,L:4.7,W:1.85,H:1.44,fo:.8,ro:1.05,r:.338,sh0:.785,sh1:.85,belt0:.905,belt1:.98,nose:.765,lampY0:.645,lampY1:.735,tailY0:.785,tailY1:.905,zA:1.12,cowl:1.35,cowlY:.935,head:.46,in1:.3,dA:.98,dB:-.06,dC:-.9,zC:-1.1,wrap:.2,Af:.62,lampF:[.44,.85],xf:[0,.14,.26,.37,.44,.6,.74,.84],xf1:[0,.37,.44,.84],xf0:[0,.44,.8],grl:.38,gr0:5,inl:.6,chrome:1,wh:{spokes:7,twin:0,rim:.71},
    roof:[[-1.2,1.31],[-.85,1.395],[-.15,1.44],[.46,1.385],[.6,1.34]],side:ups([1.06,.28],[-.02,-.1],[-1.14,-.83],[-1.6,-1.0]),back:{y0:1.035,z0:-1.72,b0:.1,p0:.1,z1:-1.05,b1:.06,p1:.04},deck:[[-2.35,.98],[-2.2,1.01],[-1.72,1.03]]}),
  cross:spec({face:4,L:4.5,W:1.89,H:1.59,fo:.84,ro:.84,r:.365,gap:.045,sill:.25,clad:.035,sh0:.885,sh1:.955,belt0:1.0,belt1:1.08,nose:.85,lampY0:.745,lampY1:.815,tailY0:.93,tailY1:.985,zA:1.06,cowl:1.3,cowlY:1.045,head:.42,in1:.3,dA:.93,dB:-.08,dC:-.97,zC:-1.2,wrap:.2,Af:.58,ev:1,inl:.62,lampF:[.5,.87],lampR:[-1,1],xf:[0,.14,.3,.5,.64,.77,.86],xf1:[0,.5,.86],xf0:[0,.5,.82],roofc:P.GLOSS,railc:P.GLOSS,wh:{spokes:5,twin:0,rim:.73,rimc:[120,122,126]},
    roof:[[-1.95,1.42],[-1.3,1.53],[-.3,1.59],[.42,1.525],[.56,1.48]],side:ups([1.0,.24],[-.04,-.1],[-1.1,-1.02,-1.5,-1.32],[-1.95,-1.68]),back:{y0:1.08,z0:-2.1,b0:.09,p0:.08,z1:-1.74,b1:.06,p1:.04},lip:.14}),
  van:spec({face:5,ti:.2,bumpD:-.012,tb:.4,L:5.45,W:2.0,H:2.28,fo:.93,ro:1.08,r:.345,gap:.055,sill:.3,sh0:1.0,sh1:1.0,belt0:1.16,belt1:1.18,nose:.98,lampY0:.76,lampY1:.93,tailY0:.86,tailY1:1.1,bd:.014,bi:.02,tuck:.5,zA:1.5,cowl:1.78,cowlY:1.24,head:1.0,hbow:.1,in0:.03,in1:.165,cant:.075,crown:4,dA:1.31,dB:.5,dC:-.72,zC:.5,Af:.5,Ar:.16,nf:2.8,nr:5,xf:[0,.14,.3,.5,.68,.82,.92],xf1:[0,.5,.92],xf0:[0,.5,.88],xr:[0,.004,.3,.6,.84,.92,.96],xr1:[0,.84,.96],xr0:[0,.84,.95],lampF:[.5,.93],lampR:[.84,1],grl:.48,inl:.6,wh:{spokes:6,twin:0,rim:.62,rimc:[92,94,98]},tw:.215,
    roof:[[-2.66,2.2],[-2.2,2.26],[-.4,2.28],[.6,2.24],[1.0,2.13],[1.12,2.08]],side:lv=>lv?[[1.46,.86,G_],[1.0,.7,G_],[.56,.5,P.GLOSS],[.5,.44,PT],...lv>1?[[-.71,-.71,P.GLOSS],[-.718,-.718,PT],[-1.6,-1.6,PT]]:[],[-2.62,-2.58,PT]]:[[1.46,.86,G_],[.5,.44,PT],[-2.62,-2.58,PT]],back:{y0:1.17,z0:-2.69,b0:.055,p0:.05,z1:-2.655,b1:.045,p1:.03,solid:1,bulge:0}}),
  cab:spec({tb:.45,fl:.6,gr0:5,L:4.86,W:1.87,H:1.8,fo:.83,ro:1.04,r:.348,gap:.06,flare:.014,sill:.24,sh0:.96,sh1:.98,belt0:1.06,belt1:1.08,nose:.955,lampY0:.68,lampY1:.88,tailY0:.8,tailY1:1.0,zA:1.12,cowl:1.32,cowlY:1.105,head:.76,hbow:.1,in1:.215,cant:.06,crown:3,dA:.98,dB:.2,dC:-.95,zC:-1.6,wrap:.1,Af:.5,nf:3,Ar:.36,nr:3.6,xf:[0,.14,.28,.4,.56,.72,.84],xf1:[0,.4,.84],xf0:[0,.4,.8],lampF:[9,9],lampR:[.7,1],xr:[0,.16,.32,.52,.7,.81,.89],xr1:[0,.6,.81,.905],xr0:[0,.7,.86],face:6,grl:.4,inl:.56,wh:{spokes:8,twin:0,rim:.66},
    roof:[[-2.1,1.7],[-1.6,1.775],[-.3,1.8],[.5,1.77],[.76,1.7],[.88,1.65]],side:ups([1.08,.6],[.24,.2],[-1.02,-.98,-1.72,-1.62],[-2.1,-1.93]),back:{y0:1.085,z0:-2.25,b0:.09,p0:.07,z1:-2.02,b1:.05,p1:.035},round:1}),
  // the two older cabs: wings lower than a tall narrow bonnet that stands between them, a screen close to upright, and a dome carried back over the rear seat
  tx:old({L:4.57,W:1.78,H:1.83,fo:.75,ro:.935,r:.332,tw:.19,sill:.235,sh0:.93,sh1:.87,belt0:1.04,belt1:1.0,nose:.89,lampY0:.6,lampY1:.8,tailY0:.59,tailY1:.79,zA:1.02,cowl:1.16,cowlY:1.12,head:.82,hbow:.1,in1:.235,cant:.12,dA:.94,dB:.03,dC:-1.0,zC:-1.55,Af:.5,nf:2.7,Ar:.44,nr:3,ti:1.25,inl:.5,wh:{spokes:7,twin:0,rim:.64},face:7,
    valley:[[1.02,1.05],[1.2,1.0],[1.6,.89],[2.1,.84],[2.285,.82]],roof:[[-1.7,1.59],[-1.35,1.735],[-.5,1.83],[.25,1.8],[.68,1.72],[.88,1.65]],side:ups([.98,.75],[.03,.0],[-1.0,-.97,-1.56,-1.44],[-1.7,-1.5]),belt2:.88,back:{y0:1.04,z0:-1.86,b0:.14,p0:.09,z1:-1.67,b1:.11,p1:.05},deck:[[-2.285,.885],[-2.12,.965],[-1.86,1.035]],pf:.41,pr:.7,
    old:{gw:.27,gt:.955,gb:.545,gz:2.29,gr:.075,bw:[.33,.44,.62],bt:[.985,1.03,1.125],bs:.62,lx:.62,ly:.735,lR:.112,lz:2.225,pod:[.03,.10,.085],bars:7,sw:.5}}),
  fx:old({L:4.42,W:1.74,H:1.77,fo:.68,ro:.93,r:.345,tw:.17,gap:.05,sill:.25,sh0:.9,sh1:.83,belt0:1.02,belt1:.975,nose:.865,lampY0:.6,lampY1:.77,tailY0:.57,tailY1:.73,zA:.94,cowl:1.06,cowlY:1.095,head:.79,hbow:.07,in1:.215,cant:.115,dA:.87,dB:-.03,dC:-1.03,zC:-1.5,Af:.42,nf:3,Ar:.46,nr:2.8,ti:1.5,inl:0,inx:0,chrome:1,wh:{steel:[30,30,32],rim:.6,rimc:[92,93,96]},pf:.345,pr:.665,
    valley:[[.94,1.03],[1.1,.97],[1.5,.85],[2.0,.80],[2.21,.77]],roof:[[-1.62,1.53],[-1.28,1.675],[-.5,1.77],[.2,1.745],[.62,1.67],[.83,1.6]],side:ups([.9,.73],[-.03,-.05],[-1.02,-.99],[-1.55,-1.4]),belt2:.81,back:{y0:1.025,z0:-1.76,b0:.17,p0:.12,z1:-1.6,b1:.14,p1:.07,port:1},deck:[[-2.21,.815],[-2.05,.91],[-1.76,1.015]],
    old:{gw:.255,gt:.965,gb:.5,gz:2.235,gr:.05,bw:[.285,.4,.58],bt:[.985,1.02,1.1],bs:.8,lx:.595,ly:.715,lR:.092,lz:2.17,pod:[.022,.075,.07],bars:9,bump:.07,sw:.44,mark:1}})
};
// what makes the older cabs: bonnet, grille and lamp-bearing wings as separate volumes that run into the body, and the sign on the front edge of the roof
function classic(S,f,lv,o){const q=o.old,zb=o.cowl+.04,gz=q.gz,D=S.dir;S.col=null;S.ao=null;
  // bonnet: half a section at each step from the screen to the grille, its shoulder rounder on the later cab
  {const T=lv>1?[0,.2,.45,.7,.88,.955,.985,1]:lv?[0,.45,.93,1]:[0,1],zn=gz-.025,w=line([[0,q.bw[2]],[.5,q.bw[1]],[1,q.bw[0]]]),h=line([[0,q.bt[2]],[.5,q.bt[1]],[1,q.bt[0]]]),v=line(o.valley),pr=lv>1?[[0,1],[.38,.985],[.66,.94],[.85,.84],[.96,.66],[1,.4],[1.02,0]]:lv?[[0,1],[.55,.96],[.86,.8],[1,.4],[1.02,0]]:[[0,1],[.8,.86],[1.02,0]],e=q.bs;
    const Rr=T.map(t=>{const z=mix(zb,zn,t),y1=h(t)-(q.bt[0]-q.gt+.012)*ss(.9,1,t)**1.5,y0=v(z)-.05,W0=w(t);return pr.map(([a,b])=>[W0*a,mix(y0,y1,b===0?0:1-(1-b)*(b>.9?1:mix(.8,1.1,e))),z-(1-b)*.03*t])});S.dir=(x,y,z)=>[x*1.2,(y-.86),.12];S.grid(Rr,P.PAINT);
    if(lv>1){S.part=P.GLOSS;S.dir=(x,y,z)=>[x,.4,0];const a=Rr.map(r=>r[5]).slice(0,6),k=4;S.grid([a.map(p=>[p[0]+.004,p[1]-.002,p[2]]),a.map(p=>[p[0]+.004,p[1]-.010,p[2]])],P.GLOSS)}}
  // grille: an upright frame with a rolled top, bars set back in it
  {const W=q.gw,t=q.gt,b=q.gb,g=q.gr,out=(d)=>{const w=W-d,y1=t-d,y0=b+d,r=Math.max(.01,g-d),P0=[[0,y1]];const n=lv>1?4:lv?2:1;for(let i=0;i<=n;i++){const a=PI/2*(1-i/n);P0.push([w-r+Math.cos(a)*r,y1-r+Math.sin(a)*r])}P0.push([w*.94,y0+.012],[w*.94-.014,y0],[0,y0]);return P0},zz=(y,d)=>gz-(y-b)*.07-d,ring=(d,e)=>out(d).map(p=>[p[0],p[1],zz(p[1],e)]);
    S.dir=(x,y,z)=>[x,y-(t+b)/2,.02];const fr=.026;S.grid(lv?[ring(0,.2),ring(0,.03)]:[ring(0,.12),ring(0,0)],P.PAINT);if(lv>1)S.grid([ring(0,.03),ring(0,.008),ring(.008,0)],P.METAL);S.dir=()=>[0,0,1];if(lv)S.grid([lv>1?ring(.008,0):ring(0,.03),ring(fr,.002)],P.METAL);if(lv>1){S.dir=(x,y,z)=>[-x,(t+b)/2-y,.3];S.ao=.4;S.grid([ring(fr,.002),ring(fr+.002,.035)],P.METAL)}
    S.ao=.7;S.dir=()=>[0,0,1];S.part=P.FLAT;S.col=[12,12,13];const I=lv?ring(fr+.002,lv>1?.035:.004):ring(.03,-.002);for(let i=1;i<I.length-1;i++)S.tri(I[0],I[i],I[i+1]);S.col=null;S.ao=null;
    if(lv){const n=lv>1?q.bars:5,y0=b+fr+.015,y1=t-fr-.012,h=(y1-y0)/n*(q.mark?.42:.34);S.part=P.METAL;S.col=q.mark?null:[96,98,102];for(let i=0;i<n;i++){const y=mix(y0,y1,(i+.5)/n),w=(W-fr)*(y>t-g?.86:.955),d=lv>1?.016:.002;S.dir=()=>[0,.25,1];S.quad([0,y-h/2,zz(y,d+.004)],[w,y-h/2,zz(y,d+.004)],[w,y+h/2,zz(y,d)],[0,y+h/2,zz(y,d)]);}S.col=null;
      if(q.mark){S.mirror=false;S.dir=(x,y,z)=>[x,y-t,z-gz+.03];S.box(0,t+.006,gz-.045,.05,.02,.05,0);S.mirror=true}}}
  // wings: each lamp sits in the end of a rounded form that swells back into the body
  {const N=lv>1?18:lv?8:6,{lx,ly,lR,lz,pod}=q,W=f.W,rg=(a,b,z,ox=0,oy=0)=>Array.from({length:N+1},(_,i)=>{const c=Math.cos(i*2*PI/N),s=Math.sin(i*2*PI/N);return[Math.min(W-.012,lx+ox+c*a),ly+oy+s*b,z-c*a*.16]}),r1=lR+pod[0],r2=r1+pod[1]*.55,r3=r1+pod[1];S.dir=(x,y,z)=>[x-lx,y-ly,.03];
    S.grid(lv>1?[rg(r1,r1,lz),rg(r1+.018,r1+.018,lz-.012),rg(r2,r2,lz-.075),rg(r3,r3*1.0,lz-.19,0,-.004),rg(r3+.03,r3+.012,lz-.42,.0,-.0),rg(r3+.03,r3+.02,lz-.75,.0,.004)]:lv?[rg(r1,r1,lz),rg(r2+.012,r2+.012,lz-.09),rg(r3+.02,r3+.006,lz-.42)]:[rg(r2,r2,lz-.02),rg(r3+.02,r3,lz-.3)],P.PAINT);
    S.dir=()=>[0,0,1];if(lv)S.grid(lv>1?[rg(r1,r1,lz),rg(lR+.012,lR+.012,lz+.014),rg(lR,lR,lz+.008)]:[rg(r1,r1,lz),rg(lR,lR,lz+.01)],P.METAL);else S.grid([rg(r2,r2,lz-.02),rg(lR,lR,lz)],P.PAINT);
    S.part=P.BEAM;const l=rg(lR,lR,lz+(lv?.008:0)),k=lv>1?rg(lR*.55,lR*.55,lz+.03):null,u=(i,m)=>[Math.cos(i*2*PI/N)*m,Math.sin(i*2*PI/N)*m],c=[lx,ly,lz+.036];if(k)S.grid([l,k],P.BEAM,(i)=>[u(i,1),u(i+1,1),u(i+1,.55),u(i,.55)]);const e=k||l,m=k?.55:1;S.part=P.BEAM;for(let i=0;i<N;i++)S.tri(e[i],e[i+1],c,u(i,m),u(i+1,m),[0,0]);
    // side lamp and indicator under it, on the earlier cab; at its outer flank on the later
    if(lv){S.mirror=true;S.dir=(x,y,z)=>[0,0,1];if(q.mark){S.part=P.AMBER;const y=ly-r1-.055,z=lz-.012;S.dir=(X,Y,Z)=>[X-lx,Y-y,Z-z+.03];if(lv>1)S.box(lx,y,z-.02,.12,.052,.09,.01);else{S.dir=()=>[0,0,1];S.quad([lx-.06,y-.026,z+.02],[lx+.06,y-.026,z+.01],[lx+.06,y+.026,z+.01],[lx-.06,y+.026,z+.02])}}else{const y=ly-r1-.045;S.dir=(X,Y,Z)=>[X-lx,Y-y,Z-lz+.03];S.part=P.AMBER;if(lv>1)S.box(lx+.035,y,lz-.05,.13,.04,.09,.01);else{S.dir=()=>[0,0,1];S.quad([lx-.03,y-.02,lz-.02],[lx+.1,y-.02,lz-.04],[lx+.1,y+.02,lz-.04],[lx-.03,y+.02,lz-.02])}}}}
  // bumpers stand off the earlier cab as bright bars; the later one has a dark strip let into the skirt
  const bar=(fr,y,h,d,part)=>{const X=lv>1?[0,.25,.5,.68,.79,.85]:lv?[0,.6,.83]:[0,.6,.84],pl=X.map(x=>f.plan(x*f.W/.87,null,fr)),e=pl.map(p=>[p.x,p.z,p.nx,p.nz]);const z=fr?f.zf+.45:f.zr-.45;{const p=f.plan(null,z);e.push([p.x,p.z,p.nx,p.nz])}const at=(k,u,v)=>e.map(p=>[Math.max(0,p[0]+p[2]*u*(u>.02?.35:1)),y+v*h,p[1]+p[3]*u]);S.col=part===P.METAL?[158,160,165]:null;S.dir=(x,Y,zz)=>[x*.6,(Y-y)*2,zz-(fr?f.zf:f.zr)];S.grid(lv>1?[at(0,.0,-.5),at(0,d-.012,-.5),at(0,d,-.3),at(0,d,.3),at(0,d-.012,.5),at(0,.0,.5)]:lv?[at(0,d,-.5),at(0,d,.5),at(0,.0,.5)]:[at(0,d,-.5),at(0,d,.5)],part);S.col=null};
  if(q.bump){bar(true,.475,.095,q.bump,P.METAL);bar(false,.485,.095,q.bump,P.METAL)}else if(lv>1){bar(true,.505,.05,.012,P.TRIM);bar(false,.505,.05,.012,P.TRIM)}
  // the sign: amber face in a painted housing that dies back into the dome
  {S.mirror=false;const z=o.head-.085,w=q.sw,h=.115,y=f.rf(z)-.012;S.dir=(X,Y,Z)=>[X,Y-y,Z-z+.12];S.part=P.PAINT;const x=w/2+.016,A=[[-x,y,z],[-x+.012,y+h,z-.012],[x-.012,y+h,z-.012],[x,y,z]],B=[[-x+.03,f.rf(z-.2)-.02,z-.2],[-x+.05,y+h*.93,z-.17],[x-.05,y+h*.93,z-.17],[x-.03,f.rf(z-.2)-.02,z-.2]];S.grid([A,B],P.PAINT);S.dir=()=>[0,.1,-1];S.quad(...B);S.dir=()=>[0,0,1];S.quad(...A);S.part=P.SIGN;const k=[[0,0],[1,0],[1,1],[0,1]],zz=v=>z+.004-.012*v;S.quad([w/2,y+.022,zz(.2)],[-w/2,y+.022,zz(.2)],[-w/2+.008,y+h-.01,zz(.92)],[w/2-.008,y+h-.01,zz(.92)],k);S.mirror=true}
  S.dir=D;S.ao=null}
// ---- plates, mirrors, handles, wipers, and what each kind has of its own
function fittings(S,f,lv,o){const W=f.W,D=S.dir;S.ao=null;
  const end=(y,fr)=>{const c=fr?f.nose:f.tail;let i=0;while(i<c.length-2&&c[i+1][1]<y)i++;return mix(c[i][2],c[i+1][2],clamp((y-c[i][1])/(c[i+1][1]-c[i][1]||1),0,1))};
  if(lv){S.mirror=false;const pl=(y,fr,w=.26,h=.056)=>{const z=fr?Math.max(end(y-h,1),end(y+h,1))+.006:Math.min(end(y-h),end(y+h))-.006,sg=fr?-1:1,t=fr?0:.0,q=[[-w*sg,y-h,z],[w*sg,y-h,z],[w*sg,y+h,z],[-w*sg,y+h,z]];S.part=fr?P.PLATEF:P.PLATER;S.dir=()=>[0,0,fr?1:-1];S.quad(q[0],q[1],q[2],q[3],[[0,0],[1,0],[1,1],[0,1]])};
    pl(o.pf??(o.lampY0-.135),1);pl(o.pr??o.tailY0-.075,0);S.mirror=true;
    const mz=o.zA-.1,my=f.belt(mz)+(o.mh||.075),mx=W+.045,mw=o.mw||.2,h=o.mhh||.125;S.col=null;S.part=o.mirc??P.PAINT;S.box(mx,my,mz,mw,h,.1,lv>1?.022:0,q=>{const u=(q[0]/mw+.5);if(q[2]>0){q[0]=(q[0]-(-mw/2))*.86-mw/2;q[1]*=.72}q[2]-=u*.05;q[1]*=mix(.8,1,u)});S.part=P.METAL;S.dir=()=>[0,0,-1];S.ao=.8;const x0=mx-mw/2+.02,x1=mx+mw/2-.022,zz=u=>mz-.0525-u*.05;S.col=[150,156,164];S.quad([x0,my-h*.32,zz(.1)],[x1,my-h*.4,zz(.9)],[x1,my+h*.4,zz(.9)],[x0,my+h*.32,zz(.1)]);S.col=null;S.ao=null;S.part=P.GLOSS;if(lv>1)S.box(W-.06,my-h*.42,mz+.02,.1,.03,.07,0)}
  if(lv>1){S.part=P.PAINT;for(const z of o.hand||[o.dB+.15,o.dC-(o.wrap||0)*.5+.18]){const y=f.shl(z)-.055;S.box(W-.002,y,z,.026,.024,.17,.006)}
    // wipers lie along the foot of the screen, both sweeping toward the driver on the right
    S.mirror=false;S.part=P.GLOSS;S.dir=()=>[0,.6,1];const w=f.ws,at=(u,v)=>{const a=Math.abs(u),n=w[0].length-1,V=v*(w.length-1),j=Math.min(w.length-2,V|0),t=V-j,x=j2=>{const r=w[j2],m=r[n][0]*a;let i=0;while(i<n-1&&r[i+1][0]<m)i++;return W3(r[i],r[i+1],clamp((m-r[i][0])/(r[i+1][0]-r[i][0]),0,1))},p=W3(x(j),x(j+1),t);return[p[0]*Math.sign(u||1),p[1]+.012,p[2]+.012]};for(const[a,b,c,d]of[[-.1,.26,.86,.32],[-.78,.26,.06,.31]]){let p=at(a,b);for(let i=1;i<=4;i++){const q=at(mix(a,c,i/4),mix(b,d,i/4));S.quad(p,q,[q[0],q[1]+.018,q[2]-.012],[p[0],p[1]+.018,p[2]-.012]);p=q}}
    if(!o.round&&!o.back.solid){S.part=P.PAINT;const z=o.back.z1+.25;S.box(0,f.rf(z)+.02,z,.035,.055,.13,0,q=>{if(q[1]>0){q[0]*=.3;q[2]=q[2]*.35-.03}})}S.mirror=true;
    if(o.bars){S.part=P.GLOSS;const z0=o.head-.35,z1=o.back.z1+.05;for(let i=0;i<5;i++){const a=mix(z0,z1,i/5),b=mix(z0,z1,(i+1)/5),y=z=>f.cant(z)+.034,x=f.xt-.02;S.dir=(X,Y,Z)=>[X-x,Y-y(Z)+.001,0];for(const[u,v,p,q]of[[-.014,0,-.014,.022],[-.014,.022,.014,.022],[.014,.022,.014,0]])S.quad([x+u,y(a)+v-.01,a],[x+u,y(b)+v-.01,b],[x+p,y(b)+q-.01,b],[x+p,y(a)+q-.01,a])}}}
  if(o.old)classic(S,f,lv,o);else if(o.round){ // the taxi: round lamps in their own bezels, the orange sign over the screen
    const N=lv>1?20:lv?10:6,cx=.665,cy=.785,cz=f.zF-.15,R=.1,rg=(q,Z)=>Array.from({length:N+1},(_,i)=>[cx+Math.cos(i*2*PI/N)*q,cy+Math.sin(i*2*PI/N)*q,Z-(Math.cos(i*2*PI/N)*q)*.56]);S.dir=(X,Y)=>[X-cx,Y-cy,.05];S.ao=.9;if(lv){S.col=null;S.grid([rg(R+.02,cz-.08),rg(R+.02,cz+.012),rg(R,cz+.03)],P.GLOSS)}S.dir=()=>[0,0,1];S.part=18;const l=rg(R,cz+.026),c=[cx,cy,cz+.04];for(let i=0;i<N;i++)S.tri(l[i],l[i+1],c,[Math.cos(i*2*PI/N),Math.sin(i*2*PI/N)],[Math.cos((i+1)*2*PI/N),Math.sin((i+1)*2*PI/N)],[0,0]);
    S.mirror=false;S.ao=1;const sz=.5,sy=f.rf(sz)+.055;S.part=P.GLOSS;S.box(0,sy,sz-.03,.5,.15,.16,lv>1?.02:0);S.dir=(X,Y,Z)=>[0,0,Z-sz+.03];S.part=P.SIGN;for(const g of[1,-1])S.quad([.225*g,sy-.05,sz-.03+g*.084],[-.225*g,sy-.05,sz-.03+g*.084],[-.225*g,sy+.055,sz-.03+g*.084],[.225*g,sy+.055,sz-.03+g*.084],[[0,0],[1,0],[1,1],[0,1]]);S.mirror=true}
  S.dir=D}
// ---- the double decker: one rounded shell, with every pane, door and lamp laid on it by distance round the plan (positive to the driver's side) and height
function bus(S,lv){const L=11.2,W=1.26,zF=L/2,zR=-zF,Af=.8,Ar=.72,z0=zF-Af,z1=zR+Ar,zf=2.98,zr=-2.75,r=.485,Ra=.56,T=[],nk=lv>1?9:lv?5:3;
  // plan: front centre round to rear centre
  const push=(x,z,nx,nz)=>{const l=Math.hypot(nx,nz),q=T[T.length-1];T.push([x,z,nx/l,nz/l,q?q[4]+Math.hypot(x-q[0],z-q[1]):0])},M=lv>1?40:24;for(let i=0;i<=M;i++){const a=i/M*PI/2,x=W*Math.sin(a)**.76,z=z0+Af*Math.cos(a)**.9;push(x,z,(x/W)**1.63/W,Math.max(1e-3,(z-z0)/Af)**1.22/Af)}for(let i=0;i<=M;i++){const a=i/M*PI/2,x=W*Math.cos(a)**.72,z=z1-Ar*Math.sin(a)**.85;push(x,z,(x/W)**1.78/W,-(Math.max(1e-3,(z1-z)/Ar)**1.35)/Ar)}
  const SS=T[T.length-1][4],s0=T[M][4],pz=z=>s0+z0-z,at=p=>{let sg=1;if(p<0){sg=-1;p=-p}if(p>SS){p=2*SS-p;sg=-sg}let i=0,j=T.length-1;while(j-i>1){const m=(i+j)>>1;T[m][4]<=p?i=m:j=m}const a=T[i],b=T[j],t=clamp((p-a[4])/(b[4]-a[4]||1),0,1);return{x:mix(a[0],b[0],t)*sg,z:mix(a[1],b[1],t),nx:mix(a[2],b[2],t)*sg,nz:mix(a[3],b[3],t)}};
  const dS=line([[.2,.05],[.3,.0],[3.75,.015],[3.98,.055],[4.17,.14],[4.3,.29],[4.36,.45]]),dF=line([[.2,.10],[.36,.0],[1.0,.0],[2.2,.05],[2.75,.10],[3.7,.26],[3.98,.38],[4.17,.55],[4.3,.8],[4.36,1.05]]),dR=line([[.2,.12],[.4,.02],[1.2,.0],[2.6,.04],[3.7,.13],[3.98,.22],[4.17,.36],[4.3,.58],[4.36,.8]]);
  const sf=(p,y,o=0)=>{const q=at(p),f=clamp((q.z-z0+1.3)/(Af+1.3),0,1),b=clamp((z1+1.3-q.z)/(Ar+1.3),0,1);return[q.x*(1-dS(y)/W)+q.nx*o,y,q.z-dF(y)*f+dR(y)*b+q.nz*o]};
  const body=(x,y,z)=>[x,(y-2.3)*.8,z-clamp(z,zR+1.4,zF-1.4)];S.dir=body;S.mirror=true;
  const bend=[];for(let i=0;i<=nk;i++)bend.push(s0*i/nk);for(let i=0;i<=nk;i++)bend.push(pz(z1)+(SS-pz(z1))*i/nk);
  // shell
  {const st=bend.map(p=>({p}));if(lv)for(const z of[zf,zr]){const n=lv>1?14:8;st.push({p:pz(z+Ra+.001),e:z});for(let i=0;i<=n;i++){const a=i*PI/n;st.push({p:pz(z+Math.cos(a)*(Ra-(i%n?0:.0008))),a:r+Math.sin(a)*Ra,e:z})}st.push({p:pz(z-Ra-.001),e:z})}st.sort((a,b)=>a.p-b.p);
    const ys=lv>1?[.24,.3,1.0,2.3,3.75,3.9,4.05,4.17,4.26,4.36]:lv?[.24,.3,2.3,3.75,4.05,4.22,4.36]:[.26,1.15,2.12,2.8,3.62,4.12,4.36],G=ys.map(y=>st.map(q=>{const P0=sf(q.p,Math.max(y,q.a||0));if(P0[0]<.001)P0[0]=0;return P0}));COL[P.GLASS]=[128,128,128];S.grid(G,(i,j)=>lv?j===0?P.TRIM:P.PAINT:j===1&&st[i].p<pz(z1)-.01||j===3?P.GLASS:P.PAINT,(i,j,k)=>k===P.GLASS?Array(4).fill([ys[j],ys[j+1]]):null);
    const t=G[G.length-1];S.dir=()=>[0,1,0];S.part=P.PAINT;S.grid([t,t.map(q=>[q[0]*.5,4.395,clamp(q[2],-4.4,4.2)]),t.map(q=>[0,4.4,clamp(q[2],-4.2,4.0)])],P.PAINT);
    if(lv)for(const z of[zf,zr]){const E=[];st.forEach((q,i)=>{if(q.e===z&&q.a)E.push(G[0][i])});const lo=.26,F=[[E[0][0],lo,E[0][2]],...E,[E[E.length-1][0],lo,E[E.length-1][2]]],I=F.map(q=>[W-.4,q[1],q[2]]);S.dir=(x,y,zz)=>[0,r-y,z-zz];S.ao=.12;S.col=[12,12,13];S.grid([F,I],P.TRIM);S.dir=()=>[1,0,0];S.part=P.TRIM;for(let i=1;i<I.length-1;i++)S.tri(I[0],I[i],I[i+1]);S.col=null;S.ao=null}
    S.dir=()=>[0,-1,0];S.ao=.1;S.col=[10,10,11];S.part=P.TRIM;S.quad([0,.27,5.2],[W-.42,.27,5.2],[W-.42,.27,-5.2],[0,.27,-5.2]);S.quad([W-.42,.27,zf-Ra],[W-.05,.27,zf-Ra],[W-.05,.27,zr+Ra],[W-.42,.27,zr+Ra]);S.col=null;S.ao=null;
    for(const z of[zf,zr])wheel(S,lv?W-.03-.14:W-.1,z,r,.28,lv,{spokes:10,twin:0,rim:.6,rimc:[118,120,124]})}
  S.mirror=false;S.dir=(x,y,z)=>[x,0,z-clamp(z,zR+1.4,zF-1.4)];S.ao=.95;
  // a panel laid on the shell between two distances and two heights (either may slope)
  const lay=(p0,p1,lo,hi,off,part,uv,nr=1)=>{off*=lv>1?1.6:lv?3:6;const ps=[p0,p1],lf=typeof lo==='function'?lo:()=>lo,hf=typeof hi==='function'?hi:()=>hi;for(const b of bend)for(const q of[b,-b,2*SS-b])if(q>p0+.03&&q<p1-.03)ps.push(q);if(typeof lo==='function'||typeof hi==='function')for(let i=1;i<(lv>1?10:lv?5:2);i++)ps.push(mix(p0,p1,i/(lv>1?10:lv?5:2)));ps.sort((a,b)=>a-b);const R=[];for(let j=0;j<=nr;j++)R.push(ps.map(p=>sf(p,mix(lf(p),hf(p),j/nr),off)));
    S.grid(R,part,(i,j,k)=>{if(uv==='g'){const a=lf(p0),b=hf(p0);return[[a,b],[a,b],[a,b],[a,b]]}const u=q=>uv<0?1-(q-p0)/(p1-p0):(q-p0)/(p1-p0);return[[u(ps[i]),j/nr],[u(ps[i+1]),j/nr],[u(ps[i+1]),(j+1)/nr],[u(ps[i]),(j+1)/nr]]})};
  const glass=(p0,p1,lo,hi)=>{COL[P.GLASS]=[128,128,128];lay(p0,p1,lo,hi,.010,P.GLASS,'g',lo<2.5&&hi>2.5?2:1)},black=(p0,p1,lo,hi)=>lay(p0,p1,lo,hi,.005,P.GLOSS,1,1),panes=(p0,p1,lo,hi,w)=>{const n=Math.max(1,Math.round((p1-p0)/w)),d=(p1-p0)/n;black(p0-.04,p1+.04,lo-.045,hi+.045);if(lv<2&&n>1){for(let i=0;i<n;i+=2)glass(p0+d*i+.02,p0+d*Math.min(n,i+2)-.02,lo,hi);return}for(let i=0;i<n;i++)glass(p0+d*i+.022,p0+d*(i+1)-.022,lo,hi)};
  const u0=2.83,u1=3.6,l0=1.18,l1=2.1,ws=s0-.12;
  COL[P.HEAD]=[0,0,0];for(const g of[1,-1]){const a=g>0?.86:-1.2,b=g>0?1.2:-.86;if(lv)black(a-.03,b+.03,.56,.84);lay(a,b,.59,.81,.012,P.HEAD,g);const c=SS-1.12,d=SS-.98;if(lv)lay(g>0?c-.03:-d-.03,g>0?d+.03:-c+.03,.55,1.05,.006,P.GLOSS,g);lay(g>0?c:-d,g>0?d:-c,.58,1.02,.012,P.TAIL,g)}
  if(!lv)return;
  // nose: windscreen, blind, upper window, and the glass that sweeps between them on the kerb side
  black(-ws,ws,.92,2.36);glass(-ws+.05,ws-.05,.98,2.28);black(-1.02,1.02,2.36,2.74);lay(-.9,.9,2.42,2.68,.012,P.BLIND,-1);
  black(-ws-.13,ws+.13,u0-.07,u1+.06);glass(-ws-.03,-.02,u0-.02,u1);glass(.02,ws+.03,u0-.02,u1);black(-ws-.03,-1.0,2.3,u0-.04);glass(-ws+.02,-1.09,2.3,u0-.06);
  // upper deck windows
  const e=ws+.14,back=pz(-4.55);panes(e,pz(-3.05),u0,u1,1.42);panes(-back,-e,u0,u1,1.42);
  // driver's side: cab window, saloon windows, and the front stair climbing back to the upper deck
  panes(ws+.06,pz(3.66),l0,l1,1.2);panes(pz(2.25),pz(-3.6),l0,l1,1.46);
  const slope=(z0a,z0b,y0,z1a,z1b,y1,off,part)=>{const R=[];for(let j=0;j<=2;j++){const t=j/2,a=pz(mix(z0a,z1a,t)),b=pz(mix(z0b,z1b,t)),y=mix(y0,y1,t);R.push([a,b].map(p=>sf(p,y,off*(lv>1?1.6:3))))}S.grid(R,part,part===P.GLASS?()=>[[l0,u1],[l0,u1],[l0,u1],[l0,u1]]:null)};
  slope(3.5,2.2,l0-.04,3.5,2.2,l1,.005,P.GLOSS);slope(3.46,2.26,l0,3.46,2.26,l1,.010,P.GLASS);slope(3.5,2.2,l1,2.05,.75,u0,.005,P.GLOSS);slope(3.44,2.26,l1,2.0,.82,u0,.010,P.GLASS);
  // tail: the stair sweeps up from the platform, across the back, round the corner and into the upper deck
  {const pA=pz(-2.95),pB=SS+1.32,t=p=>(pB-p)/(pB-pA),lo=p=>mix(l0-.06,u0,ss(-.1,1.0,t(p))),hi=p=>mix(l1-.05,u1,ss(-.05,.62,t(p)));lay(pA,pB,p=>lo(p)-.05,p=>hi(p)+.045,.006,P.GLOSS,1,1);lay(pA+.03,pB-.05,lo,hi,.011,P.GLASS,'g',1)}
  // kerb side: three doors and the windows between them
  const door=(za,zb)=>{const a=-pz(zb),b=-pz(za);black(a,b,.33,2.2);const m=(a+b)/2;glass(a+.05,m-.025,.45,2.12);glass(m+.025,b-.05,.45,2.12)};
  door(4.72,3.62);door(.75,-.62);door(-3.95,-4.85);panes(-pz(.95),-pz(2.36),l0,l1,1.4);panes(-pz(-3.75),-pz(-.8),l0,l1,1.46);
  {lay(-pz(-3.4),-pz(1.7),2.27,2.68,.008,P.BAND,-1);lay(pz(.35),pz(-2.5),2.27,2.68,.008,P.BAND,-1);black(-pz(1.95),-pz(3.2),2.24,2.52);lay(-pz(1.98),-pz(3.17),2.27,2.49,.012,P.BLIND,-1)}
  // lamps, plates, vents, mirrors
  {COL[P.GRILLE]=[140,0,0];lay(SS-.62,SS+.62,.52,.84,.006,P.GRILLE,1);lay(-.26,.26,.42,.53,.014,P.PLATEF,-1);lay(SS-.26,SS+.26,.9,1.01,.012,P.PLATER,-1);S.ao=null;for(const g of[1,-1]){S.part=P.GLOSS;S.box(g*1.42,2.18,5.2,.17,.36,.11,lv>1?.03:0);S.box(g*1.27,2.4,5.12,.3,.035,.05,0);S.part=P.METAL;S.col=[150,156,164];const D=S.dir;S.dir=()=>[0,0,-1];S.quad([g*1.42-.065,2.03,5.143],[g*1.42+.065,2.03,5.143],[g*1.42+.065,2.33,5.143],[g*1.42-.065,2.33,5.143]);S.dir=D;S.col=null}
    if(lv>1){S.part=P.GLOSS;for(const[p,q]of[[-.75,-.05],[.15,.85]])for(let i=0;i<4;i++){const A=sf(mix(p,q,i/4),1.05+.03*i,.03),b=sf(mix(p,q,(i+1)/4),1.08+.03*i,.03);S.quad(A,b,[b[0],b[1]+.028,b[2]],[A[0],A[1]+.028,A[2]])}
      for(const z of[-1.9,-.4,1.1])lay(pz(z)-.006,pz(z)+.006,.34,1.1,.003,P.GLOSS,1);for(const z of[1.6,-1.7,-3.3])if(Math.abs(z-zr)>Ra)lay(-pz(z)-.006,-pz(z)+.006,.34,1.1,.003,P.GLOSS,1)}}
}
const KID={cab:1,tx:1,fx:1,bus:2,van:11};
export function make(B,k,lv){const S=new Form();S.fold=.82;if(k==='bus')bus(S,lv);else{const o=KINDS[k];fittings(S,car(S,o,lv),lv,o)}S.emit(B,KID[k]||3)}

// ---- the fleet: which kind stands where, and how finely each is drawn from where you are
const hash=(x,y,k)=>{const v=Math.sin(x*12.9898+y*78.233+k*37.719)*43758.5453;return v-Math.floor(v)};
const PICK=[['small',.27],['hatch',.24],['suv',.2],['saloon',.11],['cross',.11],['van',.07]];
export const TYPES=[...PICK.map(q=>q[0]),'cab','tx','fx','bus'];
// far off, the four private hatchbacks share one shape stretched to each one's size
const FARAS={small:['hatch',1.76/1.79,1.46/1.45,4.05/4.28],suv:['hatch',1.84/1.79,1.64/1.45,4.45/4.28],cross:['hatch',1.89/1.79,1.59/1.45,4.5/4.28],fx:['tx',1.74/1.78,1.77/1.83,4.56/4.58]};
// most of the older cabs are black, with a few in dark blue, maroon and green
const coat=(k,h)=>k!=='tx'&&k!=='fx'?h:h<.85?h*.9:h<.91?.92:h<.96?1.1:1.3;
let GEO={};
export function fleet({THREE,O,GH,mat,LOW,geo,Builder,put}){
  const get=(k,lv)=>GEO[k+lv]??=(()=>{const B=new Builder();B.sel(0,0,'p');B.flag=0;make(B,k,lv);const g=geo(B.M);g.name=k+lv;return g})();
  // neighbours within a few metres, by 8 m squares
  const G8=new Map(),g8=(x,y)=>Math.floor(x/8)*65536+Math.floor(y/8);for(const v of O.car){const i=g8(v[0],v[1]);(G8.get(i)||G8.set(i,[]).get(i)).push(v)}
  const beside=v=>{const o=[];for(let a=-8;a<9;a+=8)for(let b=-8;b<9;b+=8){const L=G8.get(g8(v[0]+a,v[1]+b));if(L)o.push(...L)}return o};
  // the kinds, by position; a sixth value on the list names one outright
  const all=[],vans=[],C=O.car;for(const v of C){let k=typeof v[4]==='string'?v[4]:null;if(!k){let h=hash(v[0],v[1],1),i=0;while(i<PICK.length-1&&h>PICK[i][1]){h-=PICK[i][1];i++}k=PICK[i][0];if(k==='van'&&vans.some(w=>Math.hypot(w[0]-v[0],w[1]-v[1])<11.4))k='suv'}if(k==='van')vans.push(v);
    // one of a row at the kerb is parked with its lights out
    const a=v[2]*PI/180,sx=Math.sin(a),sy=Math.cos(a),row=beside(v).some(w=>{if(w===v)return false;const dx=w[0]-v[0],dy=w[1]-v[1],al=Math.abs(dx*sx+dy*sy);return al<6.3&&al>4.4&&Math.abs(dx*sy-dy*sx)<.7});all.push([v,k,row?0:1])}
  for(const v of O.cab){const h=hash(v[0],v[1],3);all.push([v,typeof v[4]==='string'?v[4]:h<.55?'cab':h<.85?'tx':'fx',1])}for(const v of O.bus)all.push([v,'bus',1]);
  const M=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),V=new THREE.Vector3(),sc=new THREE.Vector3(),mats=(x,y,z,hd,s,t)=>{q.setFromAxisAngle(Y,-hd*PI/180);return M.compose(V.set(x,z,-y),q,sc.set(s*t[1],s*t[2],s*t[3])).toArray()};
  // each vehicle: place, both matrices, paint and lamps; far ones are kept by large cells
  const near={},far=new Map();let n=0;for(const[v,k,lit]of all){const z=GH(v[0],v[1])-.1,f=FARAS[k]||[k,1,1,1],e={x:v[0],y:v[1],z,m:mats(v[0],v[1],z,v[2],v[3]||1,[0,1,1,1]),fm:mats(v[0],v[1],z,v[2],v[3]||1,f),c:[coat(k,hash(v[0],v[1],2)),lit,0],l:-1};(near[k]??=[]).push(e);const id=f[0]+'|'+Math.floor(v[0]/240)+'|'+Math.floor(v[1]/240);(far.get(id)||far.set(id,[]).get(id)).push(e);n++}
  const out=[],mesh=(k,lv,L,f)=>{const m=new THREE.InstancedMesh(get(k,0),mat,L.length);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(L.length*3),3);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.matrixAutoUpdate=false;m.userData.cast=true;m.userData.far=m.userData.near=0;m.count=0;put(m);out.push(m);return{m,L,lv,f,k}};
  const levels=LOW?[[1,45,70]]:[[2,38,60],[1,130,240]],sets=[];for(const k in near)for(const[lv,a,b]of levels)sets.push({...mesh(k,lv,near[k],'m'),R:k==='bus'?b:a});
  const fars=[];for(const[id,L]of far){const k=id.split('|')[0],o=mesh(k,0,L,'fm');let x=0,y=0;for(const e of L){x+=e.x/L.length;y+=e.y/L.length}o.x=x;o.y=y;o.r=Math.max(...L.map(e=>Math.hypot(e.x-x,e.y-y)))+6;o.F=k==='bus'?(LOW?420:1400):(LOW?330:1100);o.dirty=true;fars.push(o)}
  const fill=(o,L)=>{if(L.length&&o.lv)o.m.geometry=get(o.k,o.lv);const a=o.m.instanceMatrix.array,c=o.m.instanceColor.array;L.forEach((e,i)=>{a.set(e[o.f],i*16);c.set(e.c,i*3)});o.m.count=L.length;o.m.instanceMatrix.clearUpdateRanges();o.m.instanceMatrix.addUpdateRange(0,L.length*16);o.m.instanceMatrix.needsUpdate=true;o.m.instanceColor.clearUpdateRanges();o.m.instanceColor.addUpdateRange(0,L.length*3);o.m.instanceColor.needsUpdate=true;if(L.length)o.m.computeBoundingSphere()};
  let px=1e9,py=0,pz=0,pq=0,wait=false;
  // finer castings are made as they are first needed, a few milliseconds' worth at each call; until then the next coarser one stands in, except for a vehicle close at hand
  let t0=0;const ready=(k,lv,d)=>{if(!GEO[k+lv]&&d>18&&performance.now()-t0>8){wait=true;return false}get(k,lv);return true};
  const lod=(w,qq=1)=>{const x=w.x,y=-w.z;if(wait||Math.hypot(x-px,w.y-py,y-pz)>3||Math.abs(qq-pq)>.08){px=x;py=w.y;pz=y;pq=qq;wait=false;t0=performance.now();
      for(const k in near){const S_=sets.filter(s=>s.k===k),B=S_.map(()=>[]);for(const e of near[k]){const d=Math.hypot(e.x-x,e.y-y,e.z-w.y);let l=0;while(l<S_.length&&(d>S_[l].R*qq||!ready(k,S_[l].lv,d)))l++;if(l<S_.length)B[l].push(e);const f=l<S_.length?1:0;if(e.l!==f){e.l=f;e.ch=1}}S_.forEach((s,i)=>{if(B[i].length||s.m.count)fill(s,B[i])})}
      for(const o of fars)if(o.dirty||o.L.some(e=>e.ch)){o.dirty=false;fill(o,o.L.filter(e=>!e.l));}for(const o of fars)for(const e of o.L)e.ch=0}
    for(const s of sets)s.m.visible=s.m.count>0;for(const o of fars)o.m.visible=o.m.count>0&&Math.hypot(o.x-x,o.y-y)-o.r<o.F*qq};
  return{lod,meshes:out,count:n}}

// ---- shading. Five by seven dot letters serve the destination blind and the number plates.
const FONT='A0e11111f111111 B1e11111e11111e C0e11101010110e D1e11111111111e E1f10101e10101f F1f10101e101010 G0e11101711110f H1111111f111111 I0e04040404040e J0702020202120c K11121418141211 L1010101010101f M111b1515111111 N11111915131111 O0e11111111110e P1e11111e101010 Q0e11111115120d R1e11111e141211 S0f10100e01011e T1f040404040404 U1111111111110e V11111111110a04 W1111111515150a X11110a040a1111 Y1111110a040404 Z1f01020408101f 00e11131519110e 1040c040404040e 20e11010204081f 31f02040201110e 402060a121f0202 51f101e0101110e 60608101e11110e 71f010204080808 80e11110e11110e 90e11110f01020c'.split(' '),GL=" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const glyphs=(()=>{const o=[0,0];for(const c of GL.slice(1)){const f=FONT.find(q=>q[0]===c),r=[];for(let i=0;i<7;i++)r.push(parseInt(f.slice(1+i*2,3+i*2),16));o.push(r[0]<<10|r[1]<<5|r[2],r[3]<<15|r[4]<<10|r[5]<<5|r[6])}return o})();
const ROUTES=[['11','FULHAM'],['24','PIMLICO'],['9','ALDWYCH'],['12','OXFORD CIR'],['88','CLAPHAM'],['159','STREATHAM'],['453','DEPTFORD'],['139','WATERLOO']],RT=ROUTES.flatMap(([n,d])=>[...n.padStart(3),...d.padEnd(10)].map(c=>GL.indexOf(c)));
const AD=['TAKE A SLOWER DAY','OPEN ALL SUMMER  ','SEE IT ON STAGE  '].flatMap(t=>[...t].map(c=>GL.indexOf(c)));
export const VEH_G=`
const uint GLY[${glyphs.length}]=uint[](${glyphs.map(v=>v+'u').join(',')});const int ADS[${AD.length}]=int[](${AD.join(',')});const int RTE[${RT.length}]=int[](${RT.join(',')});
float dots(int c,vec2 q){if(c<=0||q.x<0.||q.x>=5.||q.y<0.||q.y>=7.)return 0.;int x=int(q.x),y=6-int(q.y);return float((y<3?GLY[c*2]>>uint((2-y)*5+4-x):GLY[c*2+1]>>uint((6-y)*5+4-x))&1u);}
float nz(float v){return v<0.?min(v,-1e-3):max(v,1e-3);}
// where a reflected ray lands along the street fronts, measured from the vehicle so that a curved panel does not sweep past a hundred of them
vec3 wE(vec3 R){vec2 h=normalize(R.xz+1e-5);return vec3(vL.x,vW.y,vL.z)+vec3(-h.y,0.,h.x)*atan(h.y,h.x)*10.;}
vec3 livery(int k,float t){if(k==1)return t<.84?vec3(.011):t<.9?vec3(.05,.052,.056):t<.95?vec3(.02,.04,.11):t<1.?vec3(.52):t<1.2?vec3(.085,.007,.012):vec3(.008,.042,.022);if(k==11)return t<.8?vec3(.54,.55,.55):t<.88?vec3(.36,.37,.38):t<.95?vec3(.014):vec3(.016,.032,.08);
  return t<.21?vec3(.012,.012,.013):t<.38?vec3(.048,.051,.056):t<.52?vec3(.15,.155,.165):t<.7?vec3(.50,.51,.50):t<.8?vec3(.30,.31,.32):t<.87?vec3(.010,.022,.062):t<.91?vec3(.028,.058,.095):t<.955?vec3(.27,.010,.012):t<.98?vec3(.018,.045,.03):vec3(.095,.075,.055);}
`;
export const VEH_F=`if(k==1||k==2||k==3||k==11){int q=vM.y;float t=vS.x;
    if(q==0){a=k==2?vec3(.40,.010,.012):livery(k,t);rough=mix(.42,.3,smoothstep(-.1,.45,N.y));}
    else if(q==1&&k==2){gl=1.;vec3 D=normalize(p-vCm);float yb=vUv.x,yt=vUv.y,X=(D.x>0.?1.2:-1.2),te=(X-p.x)/nz(D.x);vec3 h=p+D*te;float th=smoothstep(yb-.02,yb+.03,h.y)*smoothstep(yt+.02,yt-.03,h.y)*step(abs(h.z),5.);
      float sd=0.;for(int i=0;i<2;i++){float xs=sign(D.x)*(float(i)*1.1-.55),ts=(xs-p.x)/nz(D.x);if(ts>0.&&ts<te){vec3 s=p+D*ts;float n=floor(s.z/.84),zz=s.z-(n+.5)*.84;sd=max(sd,rr(vec2(zz,s.y),vec2(-.20,yb-.6),vec2(.02,yb+.20),.05));if(h21(vec2(n,vI*31.+float(i)+yb))>.52)sd=max(sd,max(smoothstep(.125,.10,length(vec2(zz-.12,s.y-yb-.30))),rr(vec2(zz,s.y),vec2(-.03,yb-.6),vec2(.3,yb+.14),.1)));}}
      float cl=smoothstep(.0,.5,(p.y+D.y*min(te,1.6)-yb)/(yt-yb));sd*=smoothstep(.03,.12,abs(D.x));IN=(vec3(.02,.019,.02)+env(wE(-V),-V,.5)*th*.28*(.35+.65*lmS))*(1.-.8*sd)+vec3(1.,.93,.78)*(night*.11*(.25+.75*cl)*(.8+.4*h11(floor(h.z*1.2)+vI))+.018*cl)*(1.-.88*sd);}
    else if(q==1){gl=1.;vec3 D=normalize(p-vCm),e=sqrt(vC)*255.;float z0=(e.x-128.)/40.,z1=(e.y-128.)/40.,yr=1.+e.z*.01-.05,yb=vUv.x,xt=vUv.y;
      // look through: what the ray meets inside, or the light of the far window
      float tx=((D.x>0.?xt:-xt)-p.x)/nz(D.x),tz=((D.z>0.?z0:z1)-p.z)/nz(D.z),ty=((D.y>0.?yr:yb)-p.y)/nz(D.y),te=max(0.,min(max(tx,.0),max(tz,0.)));float th=smoothstep(-.02,.06,ty-te);
      for(int i=0;i<2;i++){float zs=z0-1.02-.86*float(i),ts=(zs-p.z)/D.z;if(ts>0.&&ts<te){vec3 h=p+D*ts;float X=abs(abs(h.x)-.36);th*=1.-max(rr(vec2(X,h.y),vec2(-.13,yb-.3),vec2(.13,yb+.20),.05),rr(vec2(X,h.y),vec2(-.24,yb-.5),vec2(.24,yb+.045),.05));}}
      IN=(vec3(.016,.016,.017)+env(wE(-V),-V,.5)*th*.30*(p.z<z0-1.2&&vI>.55?.25:1.))*(.35+.65*lmS);}
    else if(q==4){rough=.42;int f=int(sqrt(vC.r)*12.75+.5);vec2 u=vUv,w=fwidth(u)+.01;float L=0.,dr=0.,m=1.,am=0.;a=vec3(.022);
      if(f==1){vec2 c=(u-vec2(.47,.5))*vec2(2.15,2.);m=smoothstep(1.,1.-2.5*w.y,pow(dot(pow(abs(c),vec2(2.6)),vec2(1)),.385));float d=length((u-vec2(.44,.5))*vec2(2.5,1.));a=mix(a,vec3(.36),smoothstep(.30,.26,d)*(.4+.6*smoothstep(.10,.2,d)));L=smoothstep(.22,.08,d);dr=smoothstep(.31,.34,d)*smoothstep(.42,.39,d);}
      else if(f==2){dr=smoothstep(.70,.74,u.y)*smoothstep(.95,.91,u.y)*smoothstep(.03,.06,u.x)*smoothstep(.98,.95,u.x);for(int i=0;i<2;i++){vec2 b=abs(u-vec2(.30+.33*float(i),.34))-vec2(.12,.20);float d=max(b.x*2.6,b.y);a=mix(a,vec3(.33),smoothstep(.02,-.02,d)*(.5+.5*smoothstep(-.10,-.02,d)));L+=smoothstep(-.04,-.12,d);}a*=1.-.8*smoothstep(.62,.66,u.y);}
      else if(f==3){float lo=mix(.52,.02,smoothstep(0.,.55,u.x));m=smoothstep(lo,lo+2.*w.y,u.y);dr=smoothstep(.07,.05,abs(u.y-lo-.13))*smoothstep(.03,.06,u.x);dr=max(dr,smoothstep(.022,.014,abs(u.x-.93))*step(lo+.1,u.y)*step(u.y,.9));for(int i=0;i<3;i++){vec2 b=(u-vec2(.42+.18*float(i),.66))*vec2(3.6,1.);float d=length(b);a=mix(a,vec3(.34),smoothstep(.22,.18,d)*(.45+.55*smoothstep(.08,.14,d)));L+=smoothstep(.16,.06,d);}}
      else if(f==4){for(int i=0;i<4;i++){vec2 b=abs(u-vec2(.16+.225*float(i),.5))-vec2(.085,.30);float d=max(b.x*4.,b.y);a=mix(a,vec3(.36),smoothstep(.03,-.03,d));if(i>1)L+=smoothstep(.0,-.1,d);else dr=max(dr,smoothstep(.0,-.06,d));}}
      else if(f==5){vec2 b=abs(u-vec2(.40,.52))-vec2(.30,.34);float d=max(b.x*2.,b.y);a=mix(a,vec3(.30),smoothstep(.03,-.03,d)*(.7+.3*step(.5,fract(u.x*14.))));L=smoothstep(.30,.05,length((u-vec2(.42,.52))*vec2(2.,1.)));am=smoothstep(.76,.79,u.x)*smoothstep(.12,.16,u.y)*smoothstep(.92,.88,u.y);}
      else{for(int i=0;i<2;i++){vec2 b=(u-vec2(.36+.36*float(i),.60))*vec2(3.,1.);float d=length(b);a=mix(a,vec3(.34),smoothstep(.34,.29,d)*(.45+.55*smoothstep(.14,.22,d)));L+=smoothstep(.22,.12,d);}dr=smoothstep(.10,.13,u.y)*smoothstep(.27,.23,u.y)*smoothstep(.04,.07,u.x)*smoothstep(.97,.94,u.x);}
      a=mix(a,vec3(.75),dr);a=mix(a,vec3(.5,.2,.02),am);a=mix(livery(k,t),a,m);em+=(dr*(.18+1.3*night)+min(L,1.)*2.6*night)*vS.y*m;}
    else if(q==5){rough=.12;vec2 u=vUv;float b=smoothstep(.12,.16,u.y)*smoothstep(.9,.86,u.y)*smoothstep(.05,.09,u.x),i2=smoothstep(.62,.66,u.y);a=mix(vec3(.10,.004,.005),vec3(.36,.010,.010),b)*(1.-.45*i2*b);E0+=vec3(1.,.025,.018)*(b*(.02+(.04+.5*night)*vS.y)+b*(1.-i2)*(.03+.9*night)*vS.y);}
    else if(q==6||q==7){vec2 u=vUv*vec2(46.,9.4)-vec2(2.4,1.2);float gp=step(23.4,u.x)*step(u.x,26.4);if(u.x>23.4)u.x-=3.;float i=floor(u.x/5.85);u.x-=i*5.85;int n=int(i);float s=0.;if(n>=0&&n<7){float r=h11(vI*17.3+i*3.71);int c=n==2?28+int(r*2.):n==3?28+int(r*8.):n<2?(n==0?12:1+int(r*24.)):1+int(r*25.);float w=fwidth(vUv.x)*46.;vec2 g=u-.5,b=floor(g),z=g-b;s=smoothstep(.35,.65,mix(mix(dots(c,b),dots(c,b+vec2(1,0)),z.x),mix(dots(c,b+vec2(0,1)),dots(c,b+1.),z.x),z.y));s=mix(s,.42*step(0.,u.y)*step(u.y,7.),smoothstep(.7,1.8,w));}s*=1.-gp;a=mix(q==6?vec3(.74,.75,.74):vec3(.74,.52,.03),vec3(.015),s);rough=.4;E0+=a*night*.10;}
    else if(q==8){int f=int(sqrt(vC.r)*12.75+.5);bool up=vUv.y>1.;float v=up?vUv.y-1.:vUv.y,x=abs(vUv.x),wx=fwidth(vUv.x)+.002,wv=fwidth(vUv.y)+.01,m=1.,ch=0.,n=up?3.:4.,g=0.,hw=9.;
      // bars across, bars upright or mesh, each fading to its average with distance
      float hb=mix(smoothstep(.22,.38,abs(fract(v*n)-.5)),.5,smoothstep(.3,.9,wv*n)),vb=mix(smoothstep(.26,.36,abs(fract(vUv.x*26.)-.5)),.35,smoothstep(.4,1.,wx*26.)),ms=mix(smoothstep(.2,.34,max(abs(fract(vUv.x*22.+v*(up?3.:2.5))-.5),abs(fract(vUv.x*22.-v*(up?3.:2.5))-.5))),.6,smoothstep(.3,.8,wx*22.));
      vec3 bk=vec3(.012),br=vec3(.05);g=hb;
      if(f==0){hw=up?mix(.27,.40,v):mix(.56,.44,v);}
      else if(f==1){hw=up?.27:mix(.36,.30,v*v);g=up?0.:ms;if(up)m=smoothstep(.52,.52+wv,v)*smoothstep(.94,.94-wv,v);}
      else if(f==2){hw=up?.405:.60;if(up){g=vb;br=vec3(.30);ch=smoothstep(.09,.09-wv,min(v,1.-v))*.7;}else{ch=smoothstep(.36,.36-wv,v)*step(x,.42)*.8;}}
      else if(f==3){hw=up?.375-.10*abs(v-.55):.57;g=up?ms:hb;br=up?vec3(.11):br;if(up)ch=max(smoothstep(hw-.022-wx,hw-.022,x),smoothstep(.12,.12-wv,min(v,1.-v)));else m=1.-smoothstep(.016+wx,.016,abs(x-.36+.05*v));}
      else if(f==4){hw=.52+.05*v;m=smoothstep(.12,.12+wv,v)*smoothstep(.66,.66-wv,v);}
      else if(f==5){hw=up?.47:.58;if(up){n=2.;g=smoothstep(.16,.26,abs(fract(v*n)-.5));br=vec3(.03);}}
      else if(f==6){if(up){g=vb;br=vec3(.42);}}
      m*=smoothstep(hw,hw-wx,x);a=mix(livery(k,t),mix(mix(bk,br,g),vec3(.42),ch),m);if(k==2)a=mix(bk,br,g);rough=.4;}
    else if(q==9){vec2 u=(vUv-.5)*vec2(30.,11.)+vec2(11.5,3.5);float i=floor(u.x/6.);int n=int(i);float s=n>=0&&n<4&&u.x>=0.?dots(n==0?20:n==1?1:n==2?24:9,vec2(u.x-i*6.,u.y)):0.;a=mix(vec3(.75,.33,.03),vec3(.02),s);E0+=vec3(1.,.42,.06)*(1.-s)*(.12+1.9*night);rough=.3;}
    else if(q==11){float r=length(vUv),g=atan(vUv.y,vUv.x)*5./6.2832,f=abs(fract(g)-.5),sp=smoothstep(.10,.16,f)*smoothstep(.40,.34,f);a=mix(vec3(.018),vC,max(max(sp*step(r,.95),step(.9,r)),step(r,.2)));if(vC.r<.03)a=mix(vec3(.40),mix(vC,vec3(.10),step(.93,r)),smoothstep(.52,.56,r));rough=.4;}
    else if(q==10){rough=.9;}else if(q==12){rough=.14;}else if(q==3){rough=.3;E0+=env(wE(reflect(-V,N)),reflect(-V,N),.35)*a*.55*vA*(.3+.7*lmS);a*=.6;}
    else if(q==18){rough=.1;float r=length(vUv);a=mix(vec3(.05),vec3(.55),smoothstep(.5,.4,r)*smoothstep(.12,.2,r));float d=smoothstep(.70,.75,r)*smoothstep(.97,.92,r)*smoothstep(-.25,-.1,abs(atan(vUv.y,vUv.x))-.5);a=mix(a,vec3(.8),d);em+=(d*(.2+1.2*night)+smoothstep(.42,.1,r)*2.8*night)*vS.y;}
    else if(q==19){rough=.08;float r=length(vUv),fl=.5+.5*sin(vUv.x*42.);fl=mix(fl,.5,smoothstep(.02,.07,fwidth(vUv.x)));a=vec3(.27,.28,.29)*(.45+.55*fl)*mix(1.,.45,smoothstep(.35,.95,r))*(1.-.6*smoothstep(.17,.11,r));em+=smoothstep(1.,.1,r)*(.05+2.6*night)*vS.y;}
    else if(q==13){a=vec3(.55,.22,.02);rough=.2;}else if(q==16){rough=.3;}
    else if(q==15){int v=int(vI*2.99);vec3 bg=v==0?vec3(.62,.44,.03):v==1?vec3(.02,.09,.27):vec3(.60,.58,.53),fg=v==1?vec3(.75):vec3(.03,.03,.05);vec2 u=vec2(vUv.x*108.-5.,vUv.y*11.-2.);float i=floor(u.x/6.);int n=int(i);float s=0.;if(u.x>=0.&&n<17){vec2 g=vec2(u.x-i*6.,u.y)-.5,b=floor(g),z=g-b;int c=ADS[v*17+n];s=mix(smoothstep(.35,.65,mix(mix(dots(c,b),dots(c,b+vec2(1,0)),z.x),mix(dots(c,b+vec2(0,1)),dots(c,b+1.),z.x),z.y)),.4*step(0.,u.y)*step(u.y,7.)*step(1.,float(c)),smoothstep(.6,1.6,fwidth(u.x)));}a=mix(bg,fg,s);rough=.35;}else if(q==17){a=vec3(.5);rough=.1;em+=.15+.5*night;}
    else if(q==14){vec2 u=vUv*vec2(88.,11.)-vec2(3.,2.);float gp=step(18.,u.x)*step(u.x,23.);if(u.x>18.)u.x-=5.;int ro=int(vI*7.99)*13;float i=floor(u.x/6.);int n=int(i);float s=0.;if(n>=0&&n<13&&u.x>=0.)s=dots(RTE[ro+n],vec2(u.x-i*6.-(n>2?1.:0.)*0.,u.y));s*=1.-gp;float w=fwidth(vUv.x)*88.;vec2 f=fract(u)-.5;s*=mix(smoothstep(.5,.36,length(f)),.62,smoothstep(.25,.6,w));a=vec3(.008);E0+=vec3(1.,.78,.42)*s*(.75+.5*night);rough=.2;}
    else rough=.75;
  }`;
