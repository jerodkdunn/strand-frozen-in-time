// The rest of London: 27k real footprints, extruded and drawn with the shader-only facade material.
import*as THREE from'three';
const PAL={0:[[206,197,178],[190,182,166],[214,206,190]],1:[[136,98,82],[148,126,100],[122,88,74],[142,116,94],[132,108,92]],2:[[226,220,206],[214,208,196]],3:[[120,136,146],[96,112,124],[142,152,156]],4:[[160,156,148],[142,140,134],[176,170,160]]};
export function decodeCity(buf,far,tri,TS=1000,AR=[]){const inA=(x,y)=>AR.findIndex(({box:b})=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]);
  const dv=new DataView(buf),n=dv.getUint32(0,true),H=[];let o=4,tot=0;
  for(let i=0;i<n;i++){H.push([dv.getUint8(o),dv.getUint8(o+1),dv.getUint16(o+2,true)/10,dv.getUint16(o+4,true)/10]);tot+=H[i][0];o+=6}
  const X=new Int16Array(buf.slice(o,o+tot*2)),Y=new Int16Array(buf.slice(o+tot*2,o+tot*4));
  const tiles=new Map();let k=0;
  for(let i=0;i<n;i++){const[c,st,h,m]=H[i];let cx=0,cy=0;const p=[];for(let j=0;j<c;j++){const x=X[k+j]/4,y=Y[k+j]/4;p.push([x,y]);cx+=x/c;cy+=y/c}k+=c;
    const ia=inA(cx,cy),key=ia>=0?'A'+ia:(TS>1000&&h>=24?'t':'')+Math.floor(cx/TS)+','+Math.floor(cy/TS);let t=tiles.get(key);if(!t)tiles.set(key,t={v:0,i:0,b:[]});
    let g=far(cx,cy);g=Math.max(g,3.2);const sq=c===4&&h<17&&m===0&&(st===1||st===2);t.b.push([p,st,h,m,g,i,sq]);t.v+=c*4+(sq?10:c);t.i+=c*6+(sq?18:(c-2)*3)}
  const out=[];
  for(const[tk,t]of tiles){
    const P=new Float32Array(t.v*3),N=new Int8Array(t.v*4),C=new Uint8Array(t.v*4),U=new Float32Array(t.v*2),M=new Uint8Array(t.v*4),I=new Uint32Array(t.i);let v=0,q=0;
    const put=(x,y,h,nx,ny,nh,c,u,w,m)=>{P[v*3]=x;P[v*3+1]=h;P[v*3+2]=-y;N[v*4]=nx*127;N[v*4+1]=nh*127;N[v*4+2]=-ny*127;C[v*4]=c[0];C[v*4+1]=c[1];C[v*4+2]=c[2];C[v*4+3]=255;U[v*2]=u;U[v*2+1]=w;M.set(m,v*4);return v++};
    for(const[p,st,h,m,g,id,sq]of t.b){
      const pal=PAL[st],c=pal[(id*7919>>>3)%pal.length],n=p.length,top=g+h,bot=m>0?g+m:g-2.5,fl=Math.min(15,Math.max(1,Math.round((h-4.5)/3.5)+1)),fh=h>50?3.8:Math.max(2.9,Math.min(4.2,(h-4.9)/Math.max(1,fl-1)||3.4)),big=h>54;
      const mat=[Math.round(fh*40),st===3?72:Math.round((2.6+(id%5)*.3)*40),id&255,(big?15:fl)|(st<<4)];
      for(let j=0;j<n;j++){const a=p[j],b=p[(j+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;
        // very tall towers restart the storey counter so the 15-storey field is never exceeded
        const y0=bot-g,y1=h,i0=put(...a,bot,nx,ny,0,c,0,big?y0%40:y0,mat),i1=put(...b,bot,nx,ny,0,c,l,big?y0%40:y0,mat),i2=put(...b,top,nx,ny,0,c,l,y1,mat),i3=put(...a,top,nx,ny,0,c,0,y1,mat);I.set([i0,i1,i2,i0,i2,i3],q);q+=6}
      const rc=sq?[96,92,94]:[[128,126,122],[112,110,108],[144,140,132]][id%3];
      if(sq){const l0=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]),l1=Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1]),w=l0>=l1?p:[p[1],p[2],p[3],p[0]],rh=Math.min(4,Math.min(l0,l1)*.38),mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],r0=mid(w[3],w[0]),r1=mid(w[1],w[2]),L=Math.hypot(w[1][0]-w[0][0],w[1][1]-w[0][1])||1,nx=(w[1][1]-w[0][1])/L,ny=-(w[1][0]-w[0][0])/L;
        for(const[a,b,s,e,sg]of[[w[0],w[1],r1,r0,1],[w[2],w[3],r0,r1,-1]]){const i=put(...a,top,nx*.55*sg,ny*.55*sg,.83,rc,0,0,mat);put(...b,top,nx*.55*sg,ny*.55*sg,.83,rc,0,0,mat);put(...s,top+rh,nx*.55*sg,ny*.55*sg,.83,rc,0,0,mat);put(...e,top+rh,nx*.55*sg,ny*.55*sg,.83,rc,0,0,mat);I.set([i,i+1,i+2,i,i+2,i+3],q);q+=6}
        for(const[a,b,s]of[[w[1],w[2],r1]]){const i=put(...a,top,-ny*-1,nx*-1,0,c,0,0,[mat[0],mat[1],mat[2],1|(st<<4)]);put(...b,top,-ny*-1,nx*-1,0,c,1,0,mat);I.set([i,i+1,i],q);q+=3;q+=3}
      }else{const s=v,ex=p[1][0]-p[0][0],ey=p[1][1]-p[0][1],el=Math.hypot(ex,ey)||1;for(const a of p)put(...a,top,0,0,1,rc,((a[0]-p[0][0])*ex+(a[1]-p[0][1])*ey)/el,(-(a[0]-p[0][0])*ey+(a[1]-p[0][1])*ex)/el,mat);for(const f of tri(p,[])){const A=p[f[0]],B=p[f[1]],D=p[f[2]];const cr=(B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0]);I.set(cr>0?[s+f[0],s+f[1],s+f[2]]:[s+f[0],s+f[2],s+f[1]],q);q+=3}}
    }
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,4,true));G.setAttribute('aCol',new THREE.BufferAttribute(C,4,true));G.setAttribute('aUv',new THREE.BufferAttribute(U,2));G.setAttribute('aMat',new THREE.BufferAttribute(M,4,true));G.setAttribute('aLm',new THREE.BufferAttribute(new Uint16Array(t.v*2),2,true));G.setIndex(new THREE.BufferAttribute(I.subarray(0,q),1));G.computeBoundingSphere();G.userData={tall:tk[0]==='t',area:tk[0]==='A'?+tk.slice(1):-1};out.push(G)}
  return out
}
export function farGround(hf){
  const nx=200,ny=160,P=new Float32Array((nx+1)*(ny+1)*3),I=[];let k=0;
  const s=(x,y)=>{const u=Math.min(hf.nx-1.01,(x-hf.x0)/hf.d),v=Math.min(hf.ny-1.01,(y-hf.y0)/hf.d),i=u|0,j=v|0,a=u-i,b=v-j,o=j*hf.nx+i;return((hf.v[o]*(1-a)+hf.v[o+1]*a)*(1-b)+(hf.v[o+hf.nx]*(1-a)+hf.v[o+hf.nx+1]*a)*b)/10};
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=-5000+i*50,y=-4000+j*50;P[k++]=x;P[k++]=Math.max(2.9,s(x,y))-.35;P[k++]=-y}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;I.push(a,a+1,a+nx+2,a,a+nx+2,a+nx+1)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setIndex(I);return G
}

// parks and embankments: tiny displaced crowns, one instanced draw per kilometre tile
export function farTrees(buf,far,low,AR=[]){const inA=(x,y)=>AR.findIndex(({box:b})=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]);
  const dv=new DataView(buf),n=dv.getUint32(0,true);let o=4,t=0;for(let i=0;i<n;i++){t+=dv.getUint8(o);o+=6}o+=t*4;const k=dv.getUint32(o,true);o+=4;const P=new Int16Array(buf.slice(o,o+k*4));
  const g=blobGeo(low?0:1);const tiles=new Map();for(let i=0;i<k;i+=low?2:1){const x=P[i*2],y=P[i*2+1],ia=inA(x,y),q=ia>=0?'A'+ia:Math.floor(x/(low?2500:1000))+','+Math.floor(y/(low?2500:1000));(tiles.get(q)||tiles.set(q,[]).get(q)).push([x,y])}
  const out=[],M=new THREE.Matrix4();for(const[q,L]of tiles){const m=new THREE.InstancedMesh(g,null,L.length);m.userData.area=q[0]==='A'?+q.slice(1):-1;L.forEach(([x,y],i)=>{const h=Math.abs(Math.sin(x*12.9+y*78.2)*43758.5)%1,s=4.2+h*3.6;M.makeRotationY(h*6.28).scale(new THREE.Vector3(s,s*1.05,s));M.setPosition(x,Math.max(3.5,far(x,y))-.5,-y);m.setMatrixAt(i,M)});m.computeBoundingSphere();m.matrixAutoUpdate=false;out.push(m)}
  return out
}
export function blobGeo(d,trunk){const g=new THREE.IcosahedronGeometry(1,d),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),d=1+.22*Math.sin(x*5.1+z*3.3)+.16*Math.sin(y*6.7+x*4.1);p.setXYZ(i,x*d,y*d*.85+1.25,z*d);c.push(.62+.38*y)}
  {const q=new Float32Array(p.count*3),v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.set(p.getX(i),(p.getY(i)-1.25)*1.2,p.getZ(i)).normalize();q.set([v.x,v.y,v.z],i*3)}g.setAttribute('normal',new THREE.BufferAttribute(q,3))}g.setAttribute('aO',new THREE.BufferAttribute(new Float32Array(c),1));if(!trunk)return g;
  // seen from the street a crown needs something to stand on
  const P=[...g.attributes.position.array],N=[...g.attributes.normal.array],C=[...c],R=[0,1,2].map(i=>[Math.cos(i*2.094)*.065,Math.sin(i*2.094)*.065]);for(let i=0;i<3;i++){const a=R[i],b=R[(i+1)%3],n=[(a[0]+b[0])*12,.05,(a[1]+b[1])*12];for(const[v,y]of[[a,-.72],[b,.7],[b,-.72],[a,-.72],[a,.7],[b,.7]]){P.push(v[0],y,v[1]);N.push(...n);C.push(.12)}}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));o.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));o.setAttribute('aO',new THREE.BufferAttribute(new Float32Array(C),1));return o}
