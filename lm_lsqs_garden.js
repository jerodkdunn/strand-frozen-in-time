// Leicester Square garden: dark granite paths and ring, lawns in low kerbs, granite seats winding round beds outside a steel blade fence, mirror-steel gates, benches, masts.
import{MAT,Frame,local,inside,PI,cos,sin,hyp,rnd}from'./lm_lsqs_kit.js?v=2b0547ed';import{GR}from'./lm_lsqs_g.js?v=2b0547ed';
const C=[-519.32,64.14],PATH=[84,87,92],LIGHT=[190,186,176],GRA=[134,136,138];
const m2=r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push([r[i]/100,r[i+1]/100]);return o};
export function gardenPlan(ctx){const D=ctx.D,inst=ctx.inst,In=(x,y)=>inside(GR.area,x,y);
  // the plain green goes; the parts below take its exact outline
  const g=D.g,o=[];for(let i=0;i<g.i.length;i+=3){const k=[g.i[i],g.i[i+1],g.i[i+2]],x=k.reduce((s,a)=>s+g.v[a*3],0)/300,y=k.reduce((s,a)=>s+g.v[a*3+1],0)/300;if(g.v[k[0]*3+2]===4&&x>-560&&x<-484&&y>30&&y<112)continue;o.push(...k)}D.g={...g,i:o};
  D.fence=D.fence.filter(([,l])=>!l.some?.(p=>Array.isArray(p)&&hyp(p[0]-C[0],p[1]-C[1])<50));if(D.gates)D.gates=D.gates.filter(p=>!(hyp(p[0]-C[0],p[1]-C[1])<50));
  // trees: those the photographs no longer show on the ring go, a few move to where they really stand
  const GONE=[[-524.3,66.4],[-514.6,58.8],[-505.4,62.4],[-522.2,48.3],[-542.3,74.4]],MOVE=[[[-528.2,50.6],[-526.9,53.8]],[[-532.7,72.7],[-532,71.2]],[[-535.7,59.7],[-537.4,59.2]],[[-526.3,79.8],[-526.6,81.6]],[[-507,103],[-508.9,102.6]],[[-489.8,93],[-491.6,93.2]],[[-550,47.6],[-546.5,48.2]]],near=(a,b)=>hyp(a[0]-b[0],a[1]-b[1])<1.2,T=D.pt.tree,nt=[],nh=[];
  T.forEach((t,i)=>{if(GONE.some(q=>near(q,t)))return;const m=MOVE.find(q=>near(q[0],t));nt.push(m?m[1]:t);nh.push(D.th?.[i])});D.pt.tree=nt;if(D.th)D.th=nh;
  const S=GR.seat.map(([a,b])=>[...a,...b.slice().reverse()]),bad=(x,y)=>In(x,y)||S.some(s=>inside(s,x,y))||inside(GR.ter,x,y);
  for(const k of['bench','waste_basket','bollard','street_lamp','post_box'])if(D.pt[k])D.pt[k]=D.pt[k].filter(p=>!bad(p[0],p[1])&&!(k==='bench'&&hyp(p[0]-C[0],p[1]-C[1])<75));
  D.pp=(D.pp||[]).filter(([,,c])=>!bad(c[0]/100,c[1]/100));if(D.bike)D.bike=D.bike.filter(p=>!bad(p[0],p[1]))}
export function gardenBuild(ctx){const K=local(ctx,[0,0],0,'hi'),{B,low}=K,raw=ctx.raw,hc=ctx.D.hc,S=hc.d,H=a=>a.map(p=>raw(p[0],p[1])),col=ctx.colliders;
  const gs=(x,y)=>B.sel(Math.floor(x/160)*160+80,Math.floor(y/160)*160+80,'ground');
  // one part of the ground, cut on the height grid so that it follows it exactly
  const lay=(rings,m,c,k,rot,up=0)=>{const P=rings.map(m2),all=P.flat(),[c0,s0]=rot,T=ctx.triF(P[0],P.slice(1));B.flag=1;B.m=m;B.c=c;B.bake=true;
    const clip=(p,ax,v,sg)=>{const o=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],x=(a[ax]-v)*sg,y=(b[ax]-v)*sg;if(x>=0)o.push(a);if(x*y<0){const t=x/(x-y);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return o};
    for(const t of T){const q=t.map(i=>all[i]),x0=Math.min(...q.map(p=>p[0])),x1=Math.max(...q.map(p=>p[0])),y0=Math.min(...q.map(p=>p[1])),y1=Math.max(...q.map(p=>p[1]));
      for(let i=Math.floor((x0-hc.x0)/S);i*S+hc.x0<x1;i++){let a=clip(clip(q,0,i*S+hc.x0,1),0,(i+1)*S+hc.x0,-1);if(a.length<3)continue;for(let j=Math.floor((y0-hc.y0)/S);j*S+hc.y0<y1;j++){const p=clip(clip(a,1,j*S+hc.y0,1),1,(j+1)*S+hc.y0,-1);if(p.length<3)continue;gs(p[0][0],p[0][1]);const id=p.map(v=>B.v(v[0],v[1],raw(v[0],v[1])+up,0,0,1,(v[0]*c0+v[1]*s0)*(k[0]??k),(-v[0]*s0+v[1]*c0)*(k[1]??k),0,0,1));for(let n=1;n<id.length-1;n++)B.tri(id[0],id[n],id[n+1])}}}
    B.bake=false;B.flag=0};
  const r=a=>[cos(a*PI/180),sin(a*PI/180)];
  for(const g of GR.lawn)lay(g,MAT.GRASS,[80,98,46],1,[1,0],.05);for(const g of GR.path)lay(g,MAT.GRANITE,PATH,[.9,2.2],r(-20));
  // the ring round the fountain: wedge-cut slabs in rings, and the pale gutter
  const ring=(r0,r1,c,kv,m)=>{B.m=m;B.c=c;B.flag=1;B.bake=true;const n=48,q=Math.max(1,Math.round((r1-r0)/1.9));for(let j=0;j<q;j++)for(let i=0;i<n;i++){const A=[r0+(r1-r0)*j/q,r0+(r1-r0)*(j+1)/q],P=[[A[0],i],[A[1],i],[A[1],i+1],[A[0],i+1]].map(([R,k])=>{const t=k*2*PI/n,x=C[0]+.02+R*cos(t),y=C[1]-.04+R*sin(t);return[x,y,k*.9,R*kv]});gs(P[0][0],P[0][1]);const id=P.map(p=>B.v(p[0],p[1],raw(p[0],p[1]),0,0,1,p[2],p[3],0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}B.bake=false;B.flag=0};
  ring(3,12.55,[80,84,89],.5,MAT.GRANITE);ring(12.55,12.95,[122,122,120],1,MAT.PLAIN);
  if(!low)for(let i=0;i<24;i++)for(const R of[6.4,9.6]){const t=(i+.5)*PI/12,x=C[0]+R*cos(t),y=C[1]+R*sin(t);B.sel(x,y,'hi');K.mt(MAT.PLAIN,[196,194,188]);B.flag=1;const z=raw(x,y)+.006,id=[...Array(8)].map((_,k)=>B.v(x+.13*cos(k*PI/4),y+.13*sin(k*PI/4),z,0,0,1,0,0,0,0,1));for(let k=1;k<7;k++)B.tri(id[0],id[k],id[k+1]);B.flag=0}
  // kerbs of the lawns
  for(const e of GR.lawnEdge){K.mt(MAT.PLAIN,[112,114,116]);const p=e,f=[[-.1,.03],[-.1,.09],[.1,.09],[.1,.03]].reverse();K.sweep2(p,[[.1,-.04],[.1,.09],[-.1,.09],[-.1,-.04]],H(p))}
  // beds and their seats
  for(const[o0,i0]of GR.seat){const o=GR.ccw<0?o0.slice().reverse():o0,b=GR.ccw<0?i0.slice().reverse():i0,g=H(o),gi=H(b),n=o.length;
    const inn=(d)=>o.map((p,i)=>{const a=o[Math.max(0,i-1)],c=o[Math.min(n-1,i+1)],l=hyp(c[0]-a[0],c[1]-a[1]);return[p[0]-(c[1]-a[1])/l*d,p[1]+(c[0]-a[0])/l*d]}),top=inn(.6);
    K.mt(MAT.PLAIN,LIGHT);K.sweep2(o,[[-.03,.335],[0,.36],[0,.47],[-.02,.49],[-.6,.5],[-.6,.36]],g,{ao:[.5,1,1,1,.8]});K.mt(MAT.PLAIN,[118,114,108]);K.sweep2(o,[[-.24,-.05],[-.24,.335],[-.03,.335]],g,{ao:[.62,.4]});
    // joints between the blocks
    if(!low){K.mt(MAT.PLAIN,[92,89,84]);let s=0;for(let i=1;i<n-1;i++){s+=hyp(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]);if(s<2.1)continue;s=0;const a=o[i],c=o[i+1],l=hyp(c[0]-a[0],c[1]-a[1]),t=[(c[0]-a[0])/l*.012,(c[1]-a[1])/l*.012];K.sweep2([a,[a[0]+t[0],a[1]+t[1]]],[[.003,.36],[.003,.473],[-.02,.493],[-.6,.503]],[g[i],g[i]])}}
    // soil, the back wall toward the garden, the end walls
    B.flag=1;for(let i=0;i<n-1;i++){B.sel(o[i][0],o[i][1],'hi');B.m=MAT.ASPHALT;B.c=[78,62,46];const q=[[top[i],g[i]],[top[i+1],g[i+1]],[b[i+1],gi[i+1]],[b[i],gi[i]]].map(([p,h])=>B.v(p[0],p[1],h+.43,0,0,1,p[0],p[1],0,0,1));B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}B.flag=0;
    K.mt(MAT.PLAIN,GRA);const bb=b.slice().reverse();K.sweep2(bb,[[.0,-.1],[.0,.5],[-.14,.5],[-.14,.4]],H(bb));
    for(const e of[0,n-1]){const a=e?o[e]:b[e],c=e?b[e]:o[e],m=[(a[0]+c[0])/2,(a[1]+c[1])/2],l=[a,m,c];K.mt(MAT.PLAIN,GRA.map(v=>v*1.12));K.sweep2(l,[[.02,-.06],[.02,.5],[-.3,.5],[-.3,.4]],l.map(p=>raw(...p)),{caps:1})}
    o.forEach((p,i)=>{if(i)col.push(['w',...o[i-1],...p])});col.push(['w',...o[0],...b[0]],['w',...o[n-1],...b[n-1]]);
    // planting: evergreen mounds, lower flowers by the seat, tall grasses
    const G=[[46,70,34],[62,90,40],[84,104,48],[38,58,36],[96,92,44],[70,96,58]];for(let i=0;i<n-1;i++)for(let k=0;k<(low?1:3);k++){const s=i*7+k*13+n*31,f=rnd(s),t=low?.5:k===0?.22+.1*f:k===1?.55:.82,u=rnd(s+1),A=[top[i][0]+(top[i+1][0]-top[i][0])*u,top[i][1]+(top[i+1][1]-top[i][1])*u],E=[b[i][0]+(b[i+1][0]-b[i][0])*u,b[i][1]+(b[i+1][1]-b[i][1])*u],x=A[0]+(E[0]-A[0])*t,y=A[1]+(E[1]-A[1])*t,w=hyp(A[0]-E[0],A[1]-E[1]);if(w<.5||(!low&&k===1&&w<1.3))continue;const R=low?.62:[.3,.52,.6][k]*(.8+.5*rnd(s+2));K.bush(x,y,g[i]+.43+R*.72,R,s,G[(rnd(s+3)*6)|0],k===2||low?1.25:.95)}
  }
  // palms by the gates
  const palm=(x,y,h,t)=>{const g=raw(x,y)+.4;B.sel(x,y,'hi');K.mt(MAT.BARK,[92,74,56]);B.lathe(x,y,[[.17,g],[.12,g+.4],[.13,g+h]],6);B.m=MAT.GRASS;B.c=[70,96,48];B.flag=1;const n=low?9:17;for(let i=0;i<n;i++){const a=i*2.4+t,e=1.15-.95*(i/n),L=1.35+.3*rnd(i+t),d=[cos(a),sin(a)],w=.1,s=low?2:4;let p=[x,y,g+h],q=e,V=[];for(let j=0;j<=s;j++){const k=w*(j?1-.9*(j/s)**3:.5)*1.5;V.push([-1,1].map(z=>[p[0]-d[1]*k*z,p[1]+d[0]*k*z,p[2]-.25*k]));p=[p[0]+d[0]*cos(q)*L/s,p[1]+d[1]*cos(q)*L/s,p[2]+sin(q)*L/s];q-=1.9/s}
      for(const f of[1,-1])for(let j=0;j<s;j++){const Q=[V[j][0],V[j][1],V[j+1][1],V[j+1][0]].map((p,k)=>B.v(p[0],p[1],p[2],d[0]*-.3*f,d[1]*-.3*f,.9*f,k&1,k>>1,0,0,f>0?1:.6));if(f>0){B.tri(Q[0],Q[1],Q[2]);B.tri(Q[0],Q[2],Q[3])}else{B.tri(Q[0],Q[2],Q[1]);B.tri(Q[0],Q[3],Q[2])}}}B.flag=0};
  for(const[x,y,h,t]of[[-507.6,111.2,1.9,1],[-496.4,107.3,1.6,2],[-493.3,101.5,1.5,3],[-487.1,50.5,1.3,4],[-534.9,32.4,1.4,5],[-512.2,110.4,1.3,6]])palm(x,y,h,t);
  // the blade fence: flat steel uprights close together, each leaf turned a little, two rails
  const ST=[150,152,154];
  for(const l0 of GR.fence){const l=GR.ccw<0?l0.slice().reverse():l0,g=H(l);l.forEach((p,i)=>{if(i)col.push(['w',...l[i-1],...p])});
    if(low){for(const P of[l,l.slice().reverse()]){K.mt(MAT.PLAIN,ST);const gg=H(P);let s=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=hyp(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/L,(a[0]-b[0])/L];B.sel(a[0],a[1],'hi');B.flag=10;const q=[[a,0,s,gg[i]],[b,0,s+L,gg[i+1]],[b,1.82,s+L,gg[i+1]],[a,1.82,s,gg[i]]].map(([p,h,u,z])=>B.v(p[0],p[1],z+h,n[0],n[1],0,u,h*.69,0,0,1));B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3]);s+=L}B.flag=0}continue}
    K.mt(MAT.PLAIN,ST);for(const h of[.14,1.5])K.sweep2(l,[[.02,h],[.02,h+.05],[-.02,h+.05],[-.02,h],[.02,h]],g);
    let s=0,k=0;for(let i=0;i<l.length-1;i++){const a=l[i],b=l[i+1],L=hyp(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/L,(b[1]-a[1])/L];B.sel(a[0],a[1],'hi');B.flag=12;B.m=MAT.PLAIN;for(;s<L;s+=.14,k++){const x=a[0]+t[0]*s,y=a[1]+t[1]*s,z=raw(x,y)+.03,w=.05,q=.5+.35*sin(k*.35),h=1.8+.06*sin(k*.21),d=[t[0]*cos(q)-t[1]*sin(q),t[1]*cos(q)+t[0]*sin(q)],n=[d[1],-d[0]],lean=.02*sin(k*.5);B.c=k%17?[112,115,118]:[84,86,88];
        for(const e of[1,-1]){const V=[[-w,0],[w,0],[w,h],[-w,h]].map(([u,v])=>B.v(x+d[0]*u+n[0]*lean*v,y+d[1]*u+n[1]*lean*v,z+v,n[0]*e,n[1]*e,0,u,v,0,0,1));if(e>0){B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3])}else{B.tri(V[0],V[2],V[1]);B.tri(V[0],V[3],V[2])}}}s-=L}B.flag=0}
  // the gates stand open: two leaves of rippling mirror blades swung in along the path
  GR.gate.forEach(([x0,y0,x1,y1],gi)=>{const c=[C[0]-(x0+x1)/2,C[1]-(y0+y1)/2],l=hyp(...c),W=hyp(x1-x0,y1-y0)/2-.15;for(const[x,y,sx,sy]of[[x0,y0,x1-x0,y1-y0],[x1,y1,x0-x1,y0-y1]]){const L=hyp(sx,sy),a=[sx/L,sy/L],e=[c[0]/l,c[1]/l],dx=e[0]-a[0]*.12,dy=e[1]-a[1]*.12,q=hyp(dx,dy),t=[dx/q,dy/q],n=[t[1],-t[0]],g=raw(x,y),N=low?Math.round(W/.34):Math.round(W/.115),m=low?4:9;
      B.sel(x,y,'hi');K.mt(MAT.PLAIN,[120,122,124]);K.cube(x,y,.06,.06,g,g+1.95,Math.atan2(t[1],t[0]),'frklt');for(const h of[.1,1.78])for(const s of[1,-1]){const A=[x+n[0]*.03*s,y+n[1]*.03*s],Z=[A[0]+t[0]*W,A[1]+t[1]*W];B.panel(s>0?new Frame([A,Z]):new Frame([Z,A]),0,W,g+h,g+h+.05,0)}
      B.flag=12;B.c=[168,171,174];for(let i=0;i<N;i++){const s=(i+.5)*W/N,bw=(low?.13:.045);const V=[];for(let j=0;j<=m;j++){const h=.06+1.84*j/m,ph=h*6.2+gi+(low?i*.9:i*.33),o=.05*sin(ph),dn=-.05*6.2*cos(ph),sl=.045*sin(h*4.1+i*.33);V.push([-bw,bw].map(u=>{const d=s+u+sl;return[x+t[0]*d+n[0]*o,y+t[1]*d+n[1]*o,g+h,dn]}))}
        for(const f of[1,-1]){const Q=V.map(r=>r.map(p=>{const z=p[3],k=hyp(1,z);return B.v(p[0],p[1],p[2],n[0]*f/k,n[1]*f/k,z*f/k,0,0,0,0,1)}));for(let j=0;j<m;j++){const[A,D]=Q[j],[E,G]=Q[j+1];if(f>0){B.tri(A,D,G);B.tri(A,G,E)}else{B.tri(A,G,D);B.tri(A,E,G)}}}}
      B.flag=0;col.push(['w',x,y,x+t[0]*W,y+t[1]*W])}});
  // the long benches round the ring: slats on bronze frames, backs to the lawn
  const unit=(a0)=>{const R=16.35,da=1.02/R,p=a=>[C[0]+R*cos(a),C[1]+R*sin(a)],F=new Frame([p(a0+da),p(a0-da)]),g=raw(...F.at(F.L/2,0)),L=F.L;B.sel(...p(a0),'hi');F.R=null;B.flag=1;B.m=MAT.PLAIN;const WD=[168,112,66];
    for(let i=0;i<(low?1:5);i++){B.c=i%2?WD:WD.map(v=>v*.9);low?B.box(F,0,L,g+.41,g+.45,-.42,.06,'flrt'):B.box(F,0,L,g+.41,g+.45,-.42+i*.1,-.335+i*.1,'flrt')}
    for(let i=0;i<(low?1:3);i++){B.c=i%2?WD.map(v=>v*.9):WD;const y=g+(low?.56:.56+i*.11),h=low?.3:.085,d=-.47-i*.03;B.box(F,0,L,y,y+h,d-.035,d,'flrt');if(!i||!low){const G=new Frame([F.at(L,d-.035),F.at(0,d-.035)]);B.panel(G,0,L,y,y+h,0)}}
    B.c=[78,62,46];for(const s of[.18,L-.24]){B.box(F,s,s+.06,g,g+.41,-.06,.02,'flr');B.box(F,s,s+.06,g,g+.86,-.54,-.48,'flr');B.box(F,s,s+.06,g+.35,g+.41,-.5,.02,'flrb')}B.flag=0;col.push(['w',...F.at(0,0).slice(0,2),...F.at(L,0).slice(0,2)],['w',...F.at(0,-.5).slice(0,2),...F.at(L,-.5).slice(0,2)])};
  for(const[a,b]of[[-27,44],[82,139],[181,228],[-96,-63]]){const st=2.2/16.35*180/PI,n=Math.floor((b-a)/st);for(let i=0;i<n;i++)unit((a+(i+.5)*(b-a)/n)*PI/180)}
  // the three great planes by the ring: bossed trunks in round pits
  for(const[x,y,t]of[[-526.9,53.8,1],[-508.1,57.1,2],[-532,71.2,3]]){const g=raw(x,y),n=low?8:14,m=low?5:13;B.sel(x,y,'hi');K.mt(MAT.BARK,[120,110,94]);B.flag=1;const V=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const q=j/m,h=q*6.2,a=i%n*2*PI/n,R=(.92-.5*q**.6+.32*Math.exp(-h*2.2))*(1+.13*sin(a*3+j*1.7+t)+.1*sin(a*5-j*2.3+t*2)),c=cos(a),s=sin(a);V.push(B.v(x+c*R,y+s*R,g-.05+h,c,s,.12,i*.4,h,0,0,.75+.25*sin(a*3+j*1.7+t)))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;B.tri(V[a],V[a+1],V[a+n+2]);B.tri(V[a],V[a+n+2],V[a+n+1])}
    // the limbs it parts into, lost in the crown
    for(const[a,o,l]of[[t*1.3,1.9,5.6],[t*1.3+1.7,2.6,4.6],[t*1.3+3.3,2.2,6.2],[t*1.3+4.8,2.9,4.2]]){const k=low?3:6,sg=low?2:5,W=[];for(let j=0;j<=sg;j++){const u=j/sg,r=.34*(1-u)+.09,d=.12+o*u**1.35,X=x+cos(a)*d,Y=y+sin(a)*d,H=g+5.5+.7*u*0+l*u+.25*sin(j*2+t);for(let i=0;i<=k;i++){const q=i%k*2*PI/k;W.push(B.v(X+r*cos(q),Y+r*sin(q),H,cos(q),sin(q),.1,i*.4,l*u,0,0,.8))}}for(let j=0;j<sg;j++)for(let i=0;i<k;i++){const a=j*(k+1)+i;B.tri(W[a],W[a+1],W[a+k+2]);B.tri(W[a],W[a+k+2],W[a+k+1])}}
    K.mt(MAT.PLAIN,[96,80,62]);B.flag=1;const id=[...Array(12)].map((_,k)=>B.v(x+1.25*cos(k*PI/6),y+1.25*sin(k*PI/6),g+.012,0,0,1,0,0,0,0,1));for(let k=1;k<11;k++)B.tri(id[0],id[k],id[k+1]);B.flag=0;col.push([x,y,.95])}
  // masts of light, the lantern post by the south-west gate, bins
  const mast=(x,y,h,rot)=>{const g=raw(x,y);B.sel(x,y,'hi');K.mt(MAT.PLAIN,[44,46,49]);B.lathe(x,y,[[.13,g],[.13,g+.9],[.085,g+.95],[.06,g+h],[0,g+h+.02]],8);for(let i=0;i<4;i++){const a=rot+i*PI/2,z=g+h-.5-(i%2)*.7,q=[x+.3*cos(a),y+.3*sin(a)];K.cube(q[0],q[1],.17,.13,z-.14,z+.1,a,'frklt');if(!low){K.mt(MAT.PLAIN,[240,232,206]);B.poly([[-.12,-.09],[.12,-.09],[.12,.09],[-.12,.09]].map(p=>[q[0]+p[0],q[1]+p[1]]),[],z-.145,-1,ctx.triF);K.mt(MAT.PLAIN,[44,46,49])}}ctx.glow?.push([x,y,g+h-1,1.1]);col.push([x,y,.2])};
  for(const[x,y,h,t]of[[-508.6,81.4,11,.3],[-538.3,75.9,11,1],[-533.3,46.2,11,.6],[-503.1,49.6,11,0],[-497.6,86,11,.8],[-545.5,62,11,1.4],[-521,98.6,11,.2],[-513.6,42.8,11,.5]])mast(x,y,h,t);
  const lant=(x,y)=>{const g=raw(x,y);B.sel(x,y,'hi');K.mt(MAT.PLAIN,[26,27,29]);B.lathe(x,y,[[.2,g],[.2,g+.25],[.12,g+.35],[.11,g+.9],[.07,g+1],[.055,g+4.5],[.09,g+4.55],[.03,g+4.7],[0,g+5]],8);for(const e of[-1,1]){K.bar([x,y,g+4.3],[x+e*.55,y,g+4.55],.025);K.mt(MAT.PLAIN,[238,230,205]);B.lathe(x+e*.6,y,[[.09,g+4.5],[.17,g+4.95]],6);K.mt(MAT.PLAIN,[26,27,29]);B.lathe(x+e*.6,y,[[.2,g+4.94],[.1,g+5.1],[.03,g+5.2],[0,g+5.3]],6);ctx.glow?.push([x+e*.6,y,g+4.8,.5])}col.push([x,y,.2])};
  lant(-541.5,30.5);lant(-556.9,58.8);lant(-497.6,114.6);
  for(const[x,y,a]of[[-487.2,88.5,1.6],[-487.9,96.5,1.55],[-485.3,68,1.75],[-484.6,57,1.7],[-484.2,40,2.2],[-540.5,100.6,.5],[-556,89.8,.6],[-519.5,111.4,.55],[-536.9,33.1,-.9],[-512.9,80.7,1.1],[-504.6,52.6,2.3]])K.bin(x,y,a);
}
