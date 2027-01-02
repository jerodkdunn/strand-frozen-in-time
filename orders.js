// Corinthian columns and pilasters: fluted shafts, acanthus capitals, concave abacus. Sizes are in terms of the lower shaft radius r.
import{MAT}from'./builder.js?v=9e65f2b7';
const LM0=[1/2048,1/2048];
// one vertex at plan point (x,y), lit from the wall frame's lightmap when there is one
const vt=(B,F,x,y,h,nx,ny,nh,ao)=>{let l=LM0;if(F?.R)l=B.lmuv(F.R,(x-F.ax)*F.tx+(y-F.ay)*F.ty,h);return B.v(x,y,h,nx,ny,nh,x*.7+y*.7,h,l[0],l[1],ao)};
// an acanthus leaf standing at (x,y,h), facing (nx,ny): rises, leans out, and its tip curls over
function leaf(B,F,x,y,h,nx,ny,w,H,out){
  const tx=-ny,ty=nx,P=[[0,0,.80],[.05,.42,1],[.20,.78,.96],[.72,1,.66],[1,.86,.22]],rows=[];
  for(let i=0;i<P.length;i++){const[o,t,k]=P[i],a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];let nd=(b[1]-a[1])*H,nz=-(b[0]-a[0])*out;const l=Math.hypot(nd,nz)||1;nd/=l;nz/=l;const row=[];
    for(let j=-2;j<=2;j++){const e=Math.abs(j),lobe=e===2&&i&&i<4?(i%2?1.10:.86):1,mid=e===0?.10:e===1?.0:-.13,q=o*out+mid*w,s=j*.5*w*k*lobe,bend=j*.28;
      row.push(vt(B,F,x+nx*q+tx*s,y+ny*q+ty*s,h+t*H-(e===2?.03*H:0),nx*nd+tx*bend*(e===1?-1.3:1),ny*nd+ty*bend*(e===1?-1.3:1),nz,(e===1?.62:e===2?.80:1)*(i===0?.5:i===1?.78:1)))}rows.push(row)}
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const a=rows[i][j],b=rows[i][j+1],c=rows[i+1][j+1],d=rows[i+1][j];B.tri(a,b,c);B.tri(a,c,d)}
}
// corner volute: a ribbon that climbs from the leaves and rolls up under the abacus corner; (nx,ny) points to the corner
function volute(B,F,x,y,h,nx,ny,w,H,out){
  const tx=-ny,ty=nx,P=[[.0,0],[.18,.42],[.52,.80],[.86,.98],[1.08,.90],[1.12,.66],[.96,.52],[.82,.62]],rows=[];
  for(let i=0;i<P.length;i++){const[o,t]=P[i],a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];let nd=(b[1]-a[1])*H,nz=-(b[0]-a[0])*out;const l=Math.hypot(nd,nz)||1,k=1-.35*i/7;nd/=l;nz/=l;rows.push([-1,1].map(e=>[x+nx*o*out+tx*e*w*k,y+ny*o*out+ty*e*w*k,h+t*H,nd,nz,e]))}
  for(let i=0;i<P.length-1;i++){const[a,b]=rows[i],[d,c]=rows[i+1],V=(p,ao)=>vt(B,F,p[0],p[1],p[2],nx*p[3],ny*p[3],p[4],ao);const q=[V(a,.85),V(b,.85),V(c,.95),V(d,.95)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}
  // the two spiral cheeks
  for(const e of[0,1]){const s=e?1:-1,c=[x+nx*out*.93,y+ny*out*.93,h+.74*H],m=vt(B,F,c[0]+tx*s*w*.72,c[1]+ty*s*w*.72,c[2],tx*s,ty*s,0,1);let p=null;for(let i=0;i<P.length;i++){const r=rows[i][e],v=vt(B,F,r[0],r[1],r[2],tx*s,ty*s,0,.62);if(p!==null)B.tri(m,p,v);p=v}}
}
// square abacus with hollowed sides and cut corners
function abacus(B,F,x,y,h0,h1,R,ax,ay){
  const P=[];for(let k=0;k<4;k++){const c=Math.cos(k*Math.PI/2),s=Math.sin(k*Math.PI/2),nx=ax*c-ay*s,ny=ax*s+ay*c;for(const t of[-.9,-.45,0,.45,.9]){const q=R*(1-.17*(1-t*t));P.push([x+nx*q-ny*R*t,y+ny*q+nx*R*t])}}
  const n=P.length,hm=h0+(h1-h0)*.45,up=vt(B,F,x,y,h1,0,0,1,1),dn=vt(B,F,x,y,h0,0,0,-1,.4);let pu=null,pd=null;
  for(let i=0;i<=n;i++){const a=P[i%n],l=Math.hypot(a[0]-x,a[1]-y),nx=(a[0]-x)/l,ny=(a[1]-y)/l,k=.94,u=vt(B,F,a[0],a[1],h1,0,0,1,1),d=vt(B,F,x+(a[0]-x)*k,y+(a[1]-y)*k,h0,0,0,-1,.5);if(pu!==null){B.tri(up,pu,u);B.tri(dn,pd,d)}pu=u;pd=d}
  for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;if(nx*(a[0]-x)+ny*(a[1]-y)<0){nx=-nx;ny=-ny}
    for(const[g0,g1,k0,k1]of[[h0,hm,.94,.94],[hm,h1,1,1]]){const V=(p,k,h,ao)=>vt(B,F,x+(p[0]-x)*k,y+(p[1]-y)*k,h,nx,ny,0,ao),q=[V(a,k0,g0,.7),V(b,k0,g0,.7),V(b,k1,g1,1),V(a,k1,g1,1)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}
}
export function corinthian(B,F,s,d,r,h0,h1,o={}){
  const q=F.at(s,d),x=q[0],y=q[1],cap=o.cap??r*2.35,rt=r*.78,bk=B.bake,low=B.low;
  // what the light bake sees: a plain drum
  const face=(c,n)=>.62+.38*Math.max(-.6,c*F.nx+n*F.ny);
  B.bake=true;B.lathe(x,y,[[r*1.34,h0],[r*1.38,h0+r*.14],[r*1.34,h0+r*.28],[r*1.14,h0+r*.34],[r*1.10,h0+r*.44],[r*1.20,h0+r*.52],[r*1.18,h0+r*.62],[r*1.03,h0+r*.68],[r,h0+r*.8]],low?16:24,{F,s,ur:r});
  B.box(F,s-r*1.42,s+r*1.42,h0-(o.pl??r*.3),h0,d-r*1.42,d+r*1.42,'flrt');
  B.lathe(x,y,[[rt*.97,h1-cap],[rt*.96,h1-cap*.45],[rt*1.18,h1-cap*.14]],12,{F,s,ur:r});B.bake=bk;
  // shaft: 24 flutes, slightly swelling. Three points a flute give each groove a lit and a shaded side
  const y0=h0+r*.8,y1=h1-cap,N=72,hs=o.short?[0,1]:[0,.36,.7,1],rows=[];
  if(o.bakeShaft!==false){const M=B.bakeTris;for(let i=0;i<8;i++){const a=i*Math.PI/4,b=(i+1)*Math.PI/4,p=(t,R,h)=>[x+Math.cos(t)*R,h,-(y+Math.sin(t)*R)];M.push(...p(a,r,y0),...p(b,r,y0),...p(b,rt,y1),...p(a,r,y0),...p(b,rt,y1),...p(a,rt,y1));if(B.bakeCol)for(let k=0;k<2;k++)B.bakeCol.push(...B.c)}}
  B.bake=false;
  if(o.plain)B.lathe(x,y,[0,.25,.5,.75,1].map(t=>[r-(r-rt)*Math.pow(t,1.7),y0+(y1-y0)*t]),low?18:28,{F,s,ur:r});else{
  for(const t of hs){const R=r-(r-rt)*Math.pow(t,1.7),h=y0+(y1-y0)*t,row=[];for(let i=0;i<=N;i++){const k=i%3,a=(i+(k===1?.22:k===2?-.22:0))*Math.PI*2/N,c=Math.cos(a),n=Math.sin(a),g=k?R*.925:R,tl=k===1?.62:k===2?-.62:0,l=1/Math.hypot(1,tl);row.push(vt(B,F,x+c*g,y+n*g,h,(c-n*tl)*l,(n+c*tl)*l,0,(k?.66:1)*face(c,n)))}rows.push(row)}
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<N;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],e=rows[j+1][i];B.tri(a,b,c);B.tri(a,c,e)}}
  capital(B,F,x,y,rt,h1-cap,h1);B.bake=bk
}
function capital(B,F,x,y,rt,h0,h1){
  const H=h1-h0,fx=F.nx,fy=F.ny,C=B.c,w=.62+.10*Math.abs(Math.sin(x*3.1+y*1.7));B.c=[C[0]*w,C[1]*w*.985,C[2]*w*.96]; // London soot stays in the leaves
  B.lathe(x,y,[[rt*1.0,h0-.05*H],[rt*1.12,h0-.02*H],[rt*1.12,h0+.02*H],[rt*.98,h0+.045*H]],16,{F,s:0,ur:rt});
  for(let i=0;i<8;i++){const a=i*Math.PI/4,c=Math.cos(a),n=Math.sin(a),nx=fx*c-fy*n,ny=fx*n+fy*c;leaf(B,F,x+nx*rt*.96,y+ny*rt*.96,h0+.04*H,nx,ny,rt*.80,H*.40,rt*.42)}
  for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4,c=Math.cos(a),n=Math.sin(a),nx=fx*c-fy*n,ny=fx*n+fy*c;leaf(B,F,x+nx*rt*.93,y+ny*rt*.93,h0+.05*H,nx,ny,rt*.74,H*.66,rt*.52)}
  for(let i=0;i<4;i++){const a=(i+.5)*Math.PI/2,c=Math.cos(a),n=Math.sin(a),nx=fx*c-fy*n,ny=fx*n+fy*c;volute(B,F,x+nx*rt*.98,y+ny*rt*.98,h0+.52*H,nx,ny,rt*.15,H*.40,rt*.98);
    const p=Math.cos(i*Math.PI/2),q=Math.sin(i*Math.PI/2),mx=fx*p-fy*q,my=fx*q+fy*p;leaf(B,F,x+mx*rt*1.12,y+my*rt*1.12,h0+.62*H,mx,my,rt*.34,H*.32,rt*.36)}
  abacus(B,F,x,y,h0+.87*H,h1,rt*1.62,fx,fy);B.c=C
}
// flat pilaster with the same capital wrapped round its face
export function corPilaster(B,F,c,w,h0,h1,x){
  const cap=w*1.12,y=h1-cap,bk=B.bake;B.box(F,c-w/2-.09,c+w/2+.09,h0-.1,h0+w*.22,0,x+.09,'flrt');B.mould(F,c-w/2,c+w/2,[[x+.07,h0+w*.22],[x+.09,h0+w*.3],[x+.05,h0+w*.38],[x+.02,h0+w*.4],[x+.05,h0+w*.5],[x,h0+w*.56]],{m0:1,m1:1});B.box(F,c-w/2,c+w/2,h0+w*.5,y+cap*.9,0,x,'flr');B.bake=false;
  B.box(F,c-w/2-.03,c+w/2+.03,y-.05*cap,y,0,x+.035,'flrtb');
  const C=B.c;B.c=[C[0]*.80,C[1]*.79,C[2]*.76];
  const at=(s,d)=>F.at(s,d),L=(s,d,h,W,H,o,nx,ny)=>{const p=at(s,d);leaf(B,F,p[0],p[1],h,nx,ny,W,H,o)},n=F.nx,m=F.ny,t=F.tx,u=F.ty;
  for(const e of[-.34,0,.34])L(c+e*w,x-.01,y+.02*cap,w*.33,cap*.40,w*.15,n,m);for(const e of[-.17,.17])L(c+e*w,x-.02,y+.03*cap,w*.32,cap*.66,w*.19,n,m);
  for(const e of[-1,1]){L(c+e*w*.5,x*.5,y+.02*cap,Math.min(w*.33,x*1.2),cap*.4,w*.14,t*e,u*e);const k=Math.SQRT1_2,p=at(c+e*w*.40,x-.03);volute(B,F,p[0],p[1],y+.50*cap,(n+t*e)*k,(m+u*e)*k,w*.055,cap*.38,w*.30)}
  L(c,x+.02,y+.62*cap,w*.16,cap*.3,w*.12,n,m);
  const R=w*.70;B.mould(F,c-R,c+R,[[0,y+cap*.87],[x+w*.10,y+cap*.87],[x+w*.13,y+cap*.93],[x+w*.13,y+cap],[0,y+cap]],{m0:0,m1:0});B.c=C;B.bake=bk
}

// Ionic with four angle volutes, the kind Gibbs drew: fluteless shaft, egg band, scrolls to the corners. half: only the outward half shows
export function ionic(B,F,s,d,r,h0,h1,o={}){
  const q=F.at(s,d),x=q[0],y=q[1],rt=r*.84,cap=o.cap??r*1.15,bk=B.bake,low=B.low,nx=q[4],ny=q[5],G={R:F.R,nx,ny,tx:q[2],ty:q[3]};B.bake=true;
  B.lathe(x,y,[[r*1.34,h0],[r*1.38,h0+r*.14],[r*1.34,h0+r*.28],[r*1.14,h0+r*.34],[r*1.10,h0+r*.44],[r*1.20,h0+r*.52],[r*1.18,h0+r*.62],[r*1.03,h0+r*.68],[r,h0+r*.8],...[.35,.7,1].map(t=>[r-(r-rt)*t**1.7,h0+r*.8+(h1-cap-h0-r*.8)*t])],low?12:20,{F:G.R?{...G}:null,s,ur:r});
  B.box(F,s-r*1.42,s+r*1.42,h0-(o.pl??r*.3),h0,d-r*1.42,d+r*1.42,'flrt');B.bake=false;const y0=h1-cap;
  B.lathe(x,y,[[rt,y0-.02],[rt*1.08,y0],[rt*1.08,y0+cap*.07],[rt*.98,y0+cap*.1],[rt*1.02,y0+cap*.4],[rt*1.24,y0+cap*.62],[rt*1.1,y0+cap*.84]],14,{F:G.R?{...G}:null,s,ur:r});
  for(let i=0;i<4;i++){const a=(i+.5)*Math.PI/2,c=Math.cos(a),n=Math.sin(a),vx=nx*c-ny*n,vy=nx*n+ny*c;if(o.half&&vx*nx+vy*ny<0)continue;const C=B.c;B.c=C.map(v=>v*.93);volute(B,F,x+vx*rt*1.0,y+vy*rt*1.0,y0+cap*.16,vx,vy,rt*.20,cap*.72,rt*.78);B.c=C}
  abacus(B,F,x,y,y0+cap*.84,h1,rt*1.5,nx,ny);B.bake=bk
}
export function ionPilaster(B,F,c,w,h0,h1,x){
  const cap=w*.55,y=h1-cap,bk=B.bake;B.bake=true;B.box(F,c-w/2-.09,c+w/2+.09,h0-.1,h0+w*.2,0,x+.09,'flrt');B.mould(F,c-w/2,c+w/2,[[x+.07,h0+w*.2],[x+.09,h0+w*.28],[x+.03,h0+w*.36],[x+.05,h0+w*.44],[x,h0+w*.5]],{m0:1,m1:1});B.box(F,c-w/2,c+w/2,h0+w*.45,h1,0,x,'flr');B.bake=false;
  B.box(F,c-w/2-.03,c+w/2+.03,y-.04,y,0,x+.03,'flrtb');B.box(F,c-w*.36,c+w*.36,y+cap*.3,y+cap*.8,0,x+.07,'fb',.85);const k=Math.SQRT1_2,n=F.at(c,0);
  for(const e of[-1,1]){const p=F.at(c+e*w*.36,x-.04);volute(B,F,p[0],p[1],y+.02,(n[4]+n[2]*e)*k,(n[5]+n[3]*e)*k,w*.09,cap*.8,w*.32)}
  B.mould(F,c-w*.62,c+w*.62,[[0,y+cap*.82],[x+w*.1,y+cap*.82],[x+w*.14,y+cap],[0,y+cap]],{m0:0,m1:0});B.bake=bk
}
// a carved lump: the unit of swags, leaves and wreaths where they are too small or too high to model leaf by leaf
export function lump(B,F,s,h,rs,rh,d,x=0,t=0){const N=6,c=Math.cos(t),n=Math.sin(t),R=[1,.72,0].map((k,i)=>{const z=[0,.7,1][i]*d+x,row=[];for(let j=0;j<=(k?N:0);j++){const a=j*2*Math.PI/N,u=Math.cos(a)*rs*k,v=Math.sin(a)*rh*k,nu=Math.cos(a)*(1-i*.5),nv=Math.sin(a)*(1-i*.5),l=Math.hypot(nu,nv,.2+i*.6);row.push(B.fv(F,s+u*c-v*n,h+u*n+v*c,z,(nu*c-nv*n)/l,(nu*n+nv*c)/l,(.2+i*.6)/l,u,v,[.45,.85,1][i]))}return row});
  for(let j=0;j<N;j++){B.tri(R[0][j],R[0][j+1],R[1][j+1]);B.tri(R[0][j],R[1][j+1],R[1][j]);B.tri(R[1][j],R[1][j+1],R[2][0])}}
export function swag(B,F,c,h,w,drop,r=.09,n=7){for(let i=0;i<n;i++){const u=i/(n-1)*2-1,y=h-drop*(1-u*u),k=1-.35*Math.abs(u);lump(B,F,c+u*w,y,r*1.15*k,r*k,r*1.1,0,u*1.2)}}
