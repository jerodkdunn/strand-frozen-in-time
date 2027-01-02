// garden walls, railings and hedges along the back of the pavement, where the street photographs show them: each with its measured height
import{MAT,Frame}from'./builder.js?v=3c857997';
const MT={b:MAT.BRICK,s:MAT.STUCCO,t:MAT.ASHLAR};
export function hedges(ctx,l,t=11,raw=ctx.raw){const{B}=ctx,H=t/10,R=[[.42,-.1],[.48,H*.45],[.44,H-.14],[.28,H-.02],[0,H],[-.28,H-.02],[-.44,H-.14],[-.48,H*.45],[-.42,-.1]],n=l.length,D=[],ring=n>3&&Math.hypot(l[0][0]-l[n-1][0],l[0][1]-l[n-1][1])<.02;
  for(let i=0;i<n-1;i++){const a=l[i],b=l[i+1],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;D.push([(b[1]-a[1])/q,(a[0]-b[0])/q,q])}
  const end=(i,e)=>{const a=D[Math.min(i,n-2)],h=raw(...l[i]),q=R.map(([d,y])=>B.v(l[i][0]+a[0]*d,l[i][1]+a[1]*d,h+y,-a[1]*e,a[0]*e,0,d,y,0,0,1));for(let j=1;j<8;j++)B.tri(q[0],q[j],q[j+1])};
  let s=0,P=null;B.sel(l[0][0],l[0][1],'base');B.flag=21;B.m=MAT.GRASS;B.c=[78,100,46];
  for(let i=0;i<n;i++){const a=D[i-1]||(ring?D[n-2]:D[0]),b=D[i]||(ring?D[0]:D[n-2]),k=1/Math.max(.45,(1+a[0]*b[0]+a[1]*b[1])/2),N=[(a[0]+b[0])/2*k,(a[1]+b[1])/2*k],h=raw(...l[i]),row=()=>{let v=0;return R.map(([d,y],j)=>{const u=R[Math.max(0,j-1)],w=R[Math.min(8,j+1)],e=Math.hypot(w[0]-u[0],w[1]-u[1]);if(j)v+=Math.hypot(d-R[j-1][0],y-R[j-1][1]);const m=(w[1]-u[1])/e,z=(u[0]-w[0])/e;return B.v(l[i][0]+N[0]*d,l[i][1]+N[1]*d,h+y,N[0]*m/k**.5,N[1]*m/k**.5,z,s,j>4?2*H+.9-v:v,0,0,1)})};
    if(i){s+=D[i-1][2]}const Q=row();if(P)for(let j=0;j<8;j++){B.tri(P[j],P[j+1],Q[j+1]);B.tri(P[j],Q[j+1],Q[j])}
    else if(!ring)end(i,-1);
    if(i<n-1&&(i%4===0)){B.sel((l[i][0]+l[i+1][0])/2,(l[i][1]+l[i+1][1])/2,'base');B.flag=21;B.m=MAT.GRASS;B.c=[78,100,46];P=row()}else P=Q;
    if(i===n-1&&!ring)end(i,1)}
  B.flag=0}

// one line of fence: [3,points,wall height,rail top,hedge top (all dm),[r,g,b],material,bits: 1 pier at the start, 2 at the end, 4 a guard rail at the kerb]. The pavement is on the right of the line
export function gardens(ctx){for(const[t,l,hw,hf,hv,c,m,bits]of ctx.D.fence)if(t===3&&l.length>1)garden(ctx,l,hw/10,hf/10,hv/10,c,m,bits)}
function garden(ctx,l,hw,hf,hv,c,m,bits){const{B,GH:raw}=ctx,n=l.length,D=[],S=[0];
  for(let i=0;i<n-1;i++){const a=l[i],b=l[i+1],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;D.push([(b[1]-a[1])/q,(a[0]-b[0])/q,q]);S.push(S[i]+q)}
  const N=l.map((_,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(n-2,i)],k=1/Math.max(.45,(1+a[0]*b[0]+a[1]*b[1])/2);return[(a[0]+b[0])/2*k,(a[1]+b[1])/2*k]}),Z=l.map(p=>raw(...p));
  // a flat strip swept along the line between two places of the cross-section: out from the line, up from the ground
  const strip=(d0,y0,d1,y1,k=1,o=0)=>{const e=Math.hypot(d1-d0,y1-y0),u=(y1-y0)/e,w=(d0-d1)/e;for(let i=0;i<n-1;i++){B.sel((l[i][0]+l[i+1][0])/2,(l[i][1]+l[i+1][1])/2,'base');const q=[];for(const j of[i,i+1])for(const[d,y,v]of[[d0,y0,0],[d1,y1,e]])q.push(B.v(l[j][0]+N[j][0]*d,l[j][1]+N[j][1]*d,Z[j]+y,D[i][0]*u,D[i][1]*u,w,S[j],u?y*k+o:v,0,0,1));B.tri(q[0],q[1],q[3]);B.tri(q[0],q[3],q[2])}};
  B.bake=false;B.flag=0;B.ao=1;
  if(hw>0){const M=MT[m]??MAT.STUCCO,K=c.map(v=>Math.min(255,v*1.08+6));B.m=M;B.c=c;strip(.11,-.25,.11,hw-.06);strip(-.11,hw-.06,-.11,-.25);
    const cope=()=>{B.m=m==='b'?MAT.PLAIN:M;B.c=m==='b'?[150,142,128]:K};cope();strip(.11,hw-.06,.155,hw-.06);strip(.155,hw-.06,.155,hw);strip(.155,hw,-.155,hw);strip(-.155,hw,-.155,hw-.06);
    for(const[i,b]of[[0,1],[n-1,2]])if(bits&b){const t=D[Math.min(i,n-2)],u=i?-1:1,x=l[i][0]-t[1]*.2*u,y=l[i][1]+t[0]*.2*u,r=.2,h=hw+.16,X=-t[1],Y=t[0],P=[[-r,-r],[-r,r],[r,r],[r,-r]].map(([a,b])=>[x+X*a+t[0]*b,y+Y*a+t[1]*b]);
      B.sel(x,y,'base');for(const[g,a,e,z]of[[0,-.25,h-.07,0],[.045,h-.07,h,1]]){if(z)cope();else{B.m=M;B.c=c}for(let j=0;j<4;j++){const p=P[j],q=P[(j+1)%4],L=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/L,ny=(p[0]-q[0])/L,tx=(q[0]-p[0])/L*g,ty=(q[1]-p[1])/L*g,f=[[p[0]+nx*g-tx,p[1]+ny*g-ty,a,0],[q[0]+nx*g+tx,q[1]+ny*g+ty,a,L],[q[0]+nx*g+tx,q[1]+ny*g+ty,e,L],[p[0]+nx*g-tx,p[1]+ny*g-ty,e,0]].map(v=>B.v(v[0],v[1],Z[i]+v[2],nx,ny,0,v[3],v[2],0,0,1));B.tri(f[0],f[1],f[2]);B.tri(f[0],f[2],f[3])}
        if(z){const f=P.map(p=>B.v(x+(p[0]-x)*1.22,y+(p[1]-y)*1.22,Z[i]+e,0,0,1,0,0,0,0,1));B.tri(f[0],f[1],f[2]);B.tri(f[0],f[2],f[3])}}}}
  if(hf>hw+.15){const H=hf-hw,k=(bits&4?1.14:1.3)/H;B.flag=10;B.m=MAT.PLAIN;B.c=bits&4?[92,95,96]:[30,32,34];strip(0,hw-.02,0,hf,k,-(hw-.02)*k);strip(-.001,hf,-.001,hw-.02,k,-(hw-.02)*k);B.flag=0}
  if(hv>Math.max(hw,.4)+.1){const q=l.map((p,i)=>[p[0]-N[i][0]*.62,p[1]-N[i][1]*.62]);hedges(ctx,q,Math.round(hv*10),raw)}
  for(let i=0;i<n-1;i++)ctx.colliders.push(['w',...l[i],...l[i+1]]);B.flag=0}
