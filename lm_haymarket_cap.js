// A Corinthian capital by itself (leaves, angle scrolls, hollow abacus), so that it can be gilded or cut from another stone than its shaft. Same carving as orders.js.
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
export function capital(B,F,x,y,rt,h0,h1,soot=1){
  const H=h1-h0,fx=F.nx,fy=F.ny,C=B.c,w=.62+.10*Math.abs(Math.sin(x*3.1+y*1.7));if(soot)B.c=[C[0]*w,C[1]*w*.985,C[2]*w*.96];
  B.lathe(x,y,[[rt*1.0,h0-.05*H],[rt*1.12,h0-.02*H],[rt*1.12,h0+.02*H],[rt*.98,h0+.045*H]],16,{F,s:0,ur:rt});
  for(let i=0;i<8;i++){const a=i*Math.PI/4,c=Math.cos(a),n=Math.sin(a),nx=fx*c-fy*n,ny=fx*n+fy*c;leaf(B,F,x+nx*rt*.96,y+ny*rt*.96,h0+.04*H,nx,ny,rt*.80,H*.40,rt*.42)}
  for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4,c=Math.cos(a),n=Math.sin(a),nx=fx*c-fy*n,ny=fx*n+fy*c;leaf(B,F,x+nx*rt*.93,y+ny*rt*.93,h0+.05*H,nx,ny,rt*.74,H*.66,rt*.52)}
  for(let i=0;i<4;i++){const a=(i+.5)*Math.PI/2,c=Math.cos(a),n=Math.sin(a),nx=fx*c-fy*n,ny=fx*n+fy*c;volute(B,F,x+nx*rt*.98,y+ny*rt*.98,h0+.52*H,nx,ny,rt*.15,H*.40,rt*.98);
    const p=Math.cos(i*Math.PI/2),q=Math.sin(i*Math.PI/2),mx=fx*p-fy*q,my=fx*q+fy*p;leaf(B,F,x+mx*rt*1.12,y+my*rt*1.12,h0+.62*H,mx,my,rt*.34,H*.32,rt*.36)}
  abacus(B,F,x,y,h0+.87*H,h1,rt*1.62,fx,fy);B.c=C
}
export{leaf,volute};
