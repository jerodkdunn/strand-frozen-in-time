// Queen Caroline's Temple (William Kent, 1734), the summerhouse in Kensington Gardens above the Long Water. Measured from the scan, built crisp:
// an eight-sided room under a lead roof, a pedimented wing each side ending in a domed apse, and worm-eaten (vermiculated) stones round the three arches.
import{MAT,Frame,rng}from'./builder.js?v=f4e2691a';
import{site}from'./scans_b.js?v=f4e2691a';
const PI=Math.PI,P0=MAT.PLAIN,AT=[-3702.56,-384.04],HD=101.9,ID=8204,G0=19.42;
// The lawn is levelled for it: flat under the paving and a little beyond, easing back into the slope of the park.
const far=(x,y)=>{const a=HD*PI/180,f=[Math.sin(a),Math.cos(a)],X=x-AT[0],Y=y-AT[1],u=Math.abs(-X*f[1]+Y*f[0]),v=Math.abs(X*f[0]+Y*f[1]+.1);return Math.hypot(Math.max(0,u-7.4),Math.max(0,v-4.25))*(u<7.4&&v<4.25?0:1)},ease=d=>{const t=Math.max(0,Math.min(1,(13-d)/7));return t*t*(3-2*t)};
export function deck(x,y,raw){const d=far(x,y);if(d>13)return null;if(d===0)return G0+.03;const z=raw(x,y);return z+(G0-z)*ease(d)}
export function plan(ctx){const g=ctx.D.hc;for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const d=far(g.x0+i*g.d,g.y0+j*g.d);if(d<13){const k=j*g.nx+i;g.v[k]+=(G0*100-g.v[k])*ease(d)}}
  for(const b of ctx.D.b)if(b.i===ID||b.o===ID)b.hero='temple';const t=ctx.D.pt?.tree;if(t){const keep=t.map(q=>Math.hypot(q[0]-AT[0],q[1]-AT[1])>8.5);ctx.D.pt.tree=t.filter((_,i)=>keep[i]);if(ctx.D.th)ctx.D.th=ctx.D.th.filter((_,i)=>keep[i])}}
export function build(ctx){temple(ctx,...AT,HD,G0)}
export function temple(ctx,x,y,hd,g=0){const S=site(ctx,x,y,hd,'base'),{B,P,F,set,sheet,rod,top,wall}=S,LOW=B.low,ST=[162,153,134],IN=[168,164,152],LD=[104,110,120],IR=[26,27,30];
  const H=h=>g+h,pr=a=>a.map(([d,h])=>[d,g+h]),NA=LOW?8:20;
  // walls are runs of straight pieces; at each corner mouldings mitre by half the turn
  const ring=L=>{const Q=L.map((p,i)=>F(...p,...L[(i+1)%L.length])),n=L.length;for(let i=0;i<n;i++){const a=L[i],b=L[(i+1)%n],c=L[(i+2)%n],d=[b[0]-a[0],b[1]-a[1]],e=[c[0]-b[0],c[1]-b[1]],k=Math.tan(-Math.atan2(d[0]*e[1]-d[1]*e[0],d[0]*e[0]+d[1]*e[1])/2);Q[i].k1=k;Q[(i+1)%n].k0=k}return Q};
  const mir=(s,a)=>s>0?F(...a):F(-a[2],a[3],-a[0],a[1]),multi=q=>{const f=new Frame(q.map(p=>P(...p)));f.R=null;return f};
  // a skin through rows of points, turned to face a given point
  const skin=(rows,to,away)=>{const i=rows.length>>1,j=rows[0].length>>1,a=rows[i-1][j-1],b=rows[i-1][j],c=rows[i][j-1],U=[0,1,2].map(k=>b[k]-a[k]),V=[0,1,2].map(k=>c[k]-a[k]),n=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]],s=n[0]*(to[0]-a[0])+n[1]*(to[1]-a[1])+n[2]*(to[2]-g-a[2]);sheet(rows.map(r=>r.map(p=>[p[0],p[1],g+p[2],p[3],p[4]])),(s>0)!==!!away?1:-1)};
  // the outline of an arch, from the foot of one side over to the other: [across, height]
  const curve=(r,hs,hc,foot=0)=>[...(foot===null?[]:[[-r,foot]]),...Array.from({length:NA+1},(_,i)=>{const a=PI-i*PI/NA;return[Math.cos(a)*r,hs+Math.sin(a)*(hc-hs)]}),...(foot===null?[]:[[r,foot]])];
  const arched=(f,h0,h1,r,hs,hc,d=0,m=f.L/2)=>{B.panel(f,0,m-r,H(h0),H(h1),d);B.panel(f,m+r,f.L,H(h0),H(h1),d);const C=curve(r,hs,hc,null);for(let i=0;i<NA;i++){const a=C[i],b=C[i+1];B.q(f,[m+a[0],H(a[1]),d],[m+b[0],H(b[1]),d],[m+b[0],H(h1),d],[m+a[0],H(h1),d],[0,0,1])}};
  const flat=(q,n,c=1)=>{const l=Math.hypot(...n),w=P(n[0],n[1]),o=P(0,0),N=[(w[0]-o[0])/l,(w[1]-o[1])/l,n[2]/l],id=q.map(p=>{const k=P(p[0],p[1]);return B.v(k[0],k[1],g+p[2],...N,p[0],p[1]*.8+p[2]*.6,1/2048,1/2048,c)});for(let i=2;i<id.length;i++)B.tri(id[0],id[i-1],id[i])};
  // worm-eaten stone: a grid over the block, raised with a drafted edge and eaten by wandering pits
  const rn=rng(77),G=Array.from({length:4096},()=>rn()),nz=(a,b)=>{const i=Math.floor(a),j=Math.floor(b),s=a-i,t=b-j,e=s*s*(3-2*s),f=t*t*(3-2*t),q=(i,j)=>G[((i&63)*64+(j&63))&4095];return(q(i,j)*(1-e)+q(i+1,j)*e)*(1-f)+(q(i,j+1)*(1-e)+q(i+1,j+1)*e)*f};
  const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},worm=(s,h)=>{const q=nz(s*25+nz(s*12,h*12)*1.5,h*25+5),w=nz(s*43+3,h*43);return sm(.24,.6,q)*.78+w*.22};
  // pt(a,b) gives [s,h] for 0..1 both ways. A plain raised block is always there; near to, the eaten surface lies over it
  const stone=(f,pt,w,l,d0=0,hi=.042)=>{const c=pt(.5,.5),edge=(e,ao)=>{for(const[a,b]of[[[0,0],[1,0]],[[1,0],[1,1]],[[1,1],[0,1]],[[0,1],[0,0]]])for(let i=0,n=LOW||a[0]!==b[0]?1:4;i<n;i++){const t=k=>[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],p=pt(...t(i)),q=pt(...t(i+1)),n0=[q[1]-p[1],-(q[0]-p[0]),0],m=Math.hypot(...n0)*((n0[0]*(p[0]-c[0])+n0[1]*(p[1]-c[1]))<0?-1:1)||1;B.q(f,[p[0],H(p[1]),d0],[q[0],H(q[1]),d0],[q[0],H(q[1]),d0+e],[p[0],H(p[1]),d0+e],[n0[0]/m,n0[1]/m,0],'s',ao)}};
    const grid=(na,nb,z)=>{const id=[];for(let i=0;i<=na;i++)for(let j=0;j<=nb;j++){const[s,h]=pt(i/na,j/nb),e=z(i,j);let n=[0,0,1];if(na>1){const[s1,h1]=pt(Math.min(1,(i+1)/na),j/nb),[s0,h0]=pt(Math.max(0,(i-1)/na),j/nb),[s3,h3]=pt(i/na,Math.min(1,(j+1)/nb)),[s2,h2]=pt(i/na,Math.max(0,(j-1)/nb)),A=[s1-s0,h1-h0,z(i+1,j)-z(i-1,j)],C=[s3-s2,h3-h2,z(i,j+1)-z(i,j-1)];n=[A[1]*C[2]-A[2]*C[1],A[2]*C[0]-A[0]*C[2],A[0]*C[1]-A[1]*C[0]];const L=Math.hypot(...n)*(n[2]<0?-1:1)||1;n=n.map(k=>k/L)}id.push(B.fv(f,s,H(h),d0+e,...n,s,H(h),na>1?.7+.3*sm(.1,.8,e/hi):.9))}
      for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const k=(nb+1)*i+j,o=(i+j)&1;if(o){B.tri(id[k],id[k+1],id[k+nb+2]);B.tri(id[k],id[k+nb+2],id[k+nb+1])}else{B.tri(id[k],id[k+1],id[k+nb+1]);B.tri(id[k+1],id[k+nb+2],id[k+nb+1])}}};
    grid(1,LOW?2:4,()=>hi*.2);edge(hi*.6,[.55,.55,1,1]);if(LOW)return;const bk=B.bake;B.bake=false;B.sel(x,y,'hi');const na=Math.max(4,Math.round(w/.0255)),nb=Math.max(4,Math.round(l/.0255));grid(na,nb,(i,j)=>{if(i<=0||j<=0||i>=na||j>=nb)return hi*.6;const[s,h]=pt(i/na,j/nb);return hi*(.24+.9*worm(s+c[0]*3,h))});B.sel(x,y,'base');B.bake=bk};
  const block=(f,s0,s1,h0,h1,d0=0)=>{const j=.008;stone(f,(a,b)=>[s0+j+(s1-s0-2*j)*a,h0+j+(h1-h0-2*j)*b],s1-s0,h1-h0,d0)};
  // the paving round it
  B.bake=true;set(MAT.YORK,[138,126,112]);{const Q=S.R(7.4,4.25,0,-.1);S.round(Q,[[0,g-1],[0,g+.03]]);top(Q,g+.03)}
  // ---- outside
  const W=[[-5.7,1.67],[-5.35,1.67],[-5.35,1.87],[-2.56,1.87],[-2.56,1.7],[-2.25,1.7],[-2.25,2.13],[-1.38,3.03],[1.38,3.03],[2.25,2.13],[2.25,1.7],[2.56,1.7],[2.56,1.87],[5.35,1.87],[5.35,1.67],[5.7,1.67],[5.7,-1.93],[2.25,-1.93],[2.25,-2.1],[1.4,-2.97],[-1.4,-2.97],[-2.25,-2.1],[-2.25,-1.93],[-5.7,-1.93]],Q=ring(W),AR={2:[.93,1.83,2.75],12:[.93,1.83,2.75],7:[.88,1.83,2.67]},AP={15:1,23:-1};
  for(const[i,f]of Q.entries()){const L=f.L,m=L/2,o=AR[i],a=AP[i]?(AP[i]>0?1.67:1.93):0;
    // runs along the foot and the springing band, broken at the arches and at the apses
    const runs=o?[[0,m-o[0]+.05],[m+o[0]-.05,L]]:a?[[0,a-1.1],[a+1.1,L]]:[[0,L]];set(MAT.ASHLAR,ST);
    for(const[p,q]of runs){B.mould(f,p,q,pr([[.05,-.4],[.05,.415],[.042,.425],[0,.43]]));B.mould(f,p,q,pr([[0,1.595],[.045,1.6],[.05,1.606],[.05,1.825],[.044,1.832],[0,1.84]]))}
    if(o){B.panel(f,0,m-o[0],H(.43),H(1.6));B.panel(f,m+o[0],L,H(.43),H(1.6));arched(f,1.83,3.26,...o)}else{B.panel(f,0,L,H(.43),H(1.6));B.panel(f,0,L,H(1.83),H(3.26))}
    for(const[p,q]of runs)wall(...[p,q].flatMap(s=>{const A=W[i],C=W[(i+1)%W.length];return[A[0]+(C[0]-A[0])*s/L,A[1]+(C[1]-A[1])*s/L]}))}
  // ---- the worm-eaten stones: four to each jamb, then stepped arch stones up to a triple key
  for(const i of[2,7,12]){const f=Q[i],m=f.L/2,[r,hs,hc]=AR[i],end=i===7?1.345:1.375,ry=hc-hs,cen=i===7;
    for(const s of[-1,1]){const a=Math.min(m+s*r,m+s*end),b=Math.max(m+s*r,m+s*end);for(let k=0;k<4;k++)block(f,a,b,.43+k*.2925,.43+(k+1)*.2925);
      const st=[[end,1.845],[1.22,2.09],[1,2.375],[.79,2.66],[.53,2.935]],an=st.map(([u,h],k)=>k?Math.atan2((h-hs)/ry,u/r):.012);
      for(let k=0;k<4;k++){const[uo,h0]=st[k],[ui,ho]=st[k+1],a0=an[k],a1=an[k+1],I=t=>{const a=a0+(a1-a0)*t;return[Math.cos(a)*r,hs+Math.sin(a)*ry]},v=ho-h0,w=uo-ui+v,O=t=>{const q=t*w;return q<v?[uo,h0+q]:[uo-(q-v),ho]};
        stone(f,(a,b)=>{const t=.025+.95*b,p=I(t),q=O(t),e=.005+.985*a;return[m+s*(p[0]+(q[0]-p[0])*e),p[1]+(q[1]-p[1])*e]},Math.hypot(uo-.1,ho-hs)-r+.1,w)}}
    for(const[u0,u1]of[[-.53,-.19],[-.19,.19],[.19,.53]]){const at=u=>hs+Math.sqrt(Math.max(0,1-(u/r)**2))*ry;stone(f,(a,b)=>{const u=u0+.008+(u1-u0-.016)*a,h=at(u);return[m+u,h+(3.245-h)*b]},u1-u0,.5,0,u0===-.19?.05:.036)}}
  // quoins where the canted sides meet the wings, long and short
  for(const[i,s]of[[6,0],[8,1]]){const f=Q[i],g2=Q[s?9:5];for(const[h0,h1,l]of[[.43,.7,1],[.7,.985,0],[.985,1.27,1],[1.27,1.595,0],[1.84,2.09,1],[2.09,2.37,0],[2.37,2.65,1],[2.65,2.94,0],[2.94,3.24,1]]){const w=l?.6:.32;block(f,s?f.L-w:0,s?f.L:w,h0,h1);if(!LOW)block(g2,0,g2.L,h0,h1)}}
  // ---- the eight sided room above the wings: frieze, offset, string, dentils, lead roof
  const C=ring([[-1.38,3.03],[1.38,3.03],[2.25,2.13],[2.25,-2.1],[1.4,-2.97],[-1.4,-2.97],[-2.25,-2.1],[-2.25,2.13]]),U=-.105;
  const bands=LOW?[[0,3.25],[.055,3.255],[.055,3.53],[0,3.6],[-.02,3.74],[U,3.87],[U,4.41],[-.02,4.46],[-.02,4.5],[U,4.58],[U,5.16],[-.07,5.18],[-.07,5.31],[.03,5.34],[.09,5.42],[.09,5.45]]:[[0,3.25],[.05,3.253],[.055,3.258],[.055,3.525],[.045,3.54],[.012,3.56],[0,3.58],[-.006,3.71],[-.02,3.735],[-.06,3.765],[-.09,3.81],[U,3.87],[U,4.4],[-.085,4.405],[-.08,4.425],[-.045,4.44],[-.02,4.462],[-.02,4.5],[-.03,4.508],[-.085,4.54],[U,4.58],[U,5.155],[-.085,5.16],[-.07,5.18],[-.07,5.305],[-.01,5.31],[.03,5.325],[.03,5.365],[.045,5.375],[.05,5.39],[.078,5.41],[.09,5.43],[.09,5.455]];
  for(const[i,f]of C.entries()){set(MAT.ASHLAR,ST);B.mould(f,0,f.L,pr(bands));set(MAT.LEAD,LD);B.mould(f,0,f.L,pr([[.09,5.455],[.1,5.458],[.1,5.48],[.02,5.53]]));set(MAT.ASHLAR,ST);if(!LOW){const n=Math.round(f.L/.2);for(let k=0;k<n;k++){const s=(k+.5)*f.L/n;B.box(f,s-.06,s+.06,H(5.185),H(5.305),-.07,.0,'flrb')}}}
  const e=C.map((f,i)=>{const L=[[-1.38,3.03],[1.38,3.03],[2.25,2.13],[2.25,-2.1],[1.4,-2.97],[-1.4,-2.97],[-2.25,-2.1],[-2.25,2.13]][i],l=Math.hypot(...L);return[L[0]*(1+.02/l),L[1]*(1+.02/l),5.525]}),r0=[0,.84,6.4],r1=[0,-.84,6.4];set(MAT.LEAD,LD);
  flat([e[0],e[1],r0],[0,1,2.4]);flat([e[1],e[2],r0],[1,.9,2.6]);flat([e[2],e[3],r1,r0],[1,0,2.4]);flat([e[3],e[4],r1],[1,-.9,2.6]);flat([e[4],e[5],r1],[0,-1,2.4]);flat([e[5],e[6],r1],[-1,-.9,2.6]);flat([e[6],e[7],r0,r1],[-1,0,2.4]);flat([e[7],e[0],r0],[-1,.9,2.6]);
  {const R=(a,b)=>rod([a[0],a[1],g+a[2]+.005],[b[0],b[1],g+b[2]+.005],.024,LOW?3:6);R(r0,r1);for(let i=0;i<8;i++)R(e[i],i===0||i===1||i===2||i===7?r0:r1);if(!LOW){for(const t of[.2,.4,.6,.8])for(const s of[2,6]){const a=e[s],b=e[s+1];R([a[0],a[1]+(b[1]-a[1])*t,a[2]],[0,s===2?.84-1.68*t:-.84+1.68*t,6.4])}R([0,3.05,5.525],r0);R([0,-3,5.525],r1)}}
  // a gable's sloping mould: two steps, stone under, lead or stone over
  const rake=(f,m,w,h0,h1,th,d0,d1,d2,c2)=>{const q=(s,h,d)=>[m+s,H(h),d],c=B.c,mt=B.m,sl=(h1-h0)/w,N=Math.hypot(1,sl);for(const s of[-1,1]){const n=[s*sl/N,1/N,0],u=n.map(k=>-k),t=th*.58,b=(h,a)=>h-a;
      B.m=mt;B.c=c;B.q(f,q(s*w,b(h0,th),d1),q(0,b(h1,th),d1),q(0,b(h1,th-t),d1),q(s*w,b(h0,th-t),d1),[0,0,1]);B.q(f,q(s*w,b(h0,th),d0),q(0,b(h1,th),d0),q(0,b(h1,th),d1),q(s*w,b(h0,th),d1),u,'t',[.5,.5,.7,.7]);B.q(f,q(s*w,b(h0,th-t),d1),q(0,b(h1,th-t),d1),q(0,b(h1,th-t),d2),q(s*w,b(h0,th-t),d2),u,'t',[.5,.5,.8,.8]);
      B.q(f,q(s*w,b(h0,th),d0),q(s*w,b(h0,th),d1),q(s*w,h0,d1),q(s*w,h0,d0),[s,0,0],'s');if(c2){B.m=MAT.LEAD;B.c=c2}B.q(f,q(s*w,b(h0,th-t),d2),q(0,b(h1,th-t),d2),q(0,h1,d2),q(s*w,h0,d2),[0,0,1]);B.q(f,q(s*w,h0,d0),q(0,h1,d0),q(0,h1,d2),q(s*w,h0,d2),n,'t');B.q(f,q(s*w,b(h0,th-t),d1),q(s*w,b(h0,th-t),d2),q(s*w,h0,d2),q(s*w,h0,d1),[s,0,0],'s')}B.c=c;B.m=mt};
  const gable=(f,m,w,h0,h1,d)=>{const id=[[-w,h0],[w,h0],[0,h1]].map(([s,h])=>B.fv(f,m+s,H(h),d,0,0,1,s,H(h),1));B.tri(...id)};
  set(MAT.ASHLAR,ST);rake(C[0],C[0].L/2,1.43,4.56,5.13,.15,U,-.03,.0);
  // ---- the wings: entablature, pediment in front, blind gable behind, lead roof, lead-capped apse
  for(const s of[-1,1]){const fr=Q[s>0?12:2],bk=Q[s>0?16:22],sd=Q[s>0?15:23],strips=s>0?[10,14]:[0,4],ret=s>0?[11,13]:[1,3],m=fr.L/2,bm=s>0?5.7-3.95:3.95-2.25;
    for(const f of[bk,sd,...strips.map(i=>Q[i])]){set(MAT.ASHLAR,ST);B.panel(f,0,f.L,H(3.2),H(3.62),0);B.mould(f,0,f.L,pr([[0,3.25],[.05,3.253],[.055,3.26],[.055,3.585]]));set(MAT.LEAD,LD);B.mould(f,0,f.L,pr([[.055,3.585],[.078,3.588],[.08,3.6],[.075,3.645]]))}
    set(MAT.ASHLAR,ST);for(const f of[fr,...ret.map(i=>Q[i])])B.mould(f,0,f.L,pr(LOW?[[0,3.25],[.05,3.31],[.14,3.345],[.15,3.375],[-.02,3.46]]:[[0,3.25],[.018,3.256],[.022,3.275],[.045,3.29],[.055,3.315],[.055,3.328],[.13,3.333],[.13,3.36],[.15,3.366],[.15,3.378],[-.02,3.46]]));
    gable(fr,m,1.5,3.43,4.1,-.015);rake(fr,m,1.585,3.47,4.19,.19,-.02,.1,.17,LD);
    set(MAT.ASHLAR,ST);gable(bk,bm,1.27,3.58,4.14,.055);rake(bk,bm,1.3,3.6,4.19,.075,.05,.075,.09,LD);if(!LOW){rake(bk,bm,.47,3.585,3.785,.04,.05,.075,.085)}
    const u=k=>s*k,rz=[[5.775,3.645],[3.95+1.19,3.645],[3.95,4.185],[3.95-1.19,3.645],[2.12,3.645]];set(MAT.LEAD,LD);for(let k=0;k<4;k++){const[a,ha]=rz[k],[b,hb]=rz[k+1],v0=k===0?1.74:k===3?1.77:2.03;flat([[u(a),v0,ha],[u(b),v0,hb],[u(b),-2.0,hb],[u(a),-2.0,ha]],[s*(k===1?.54:k===2?-.54:0),0,1.19])}
    for(const[a,b]of[[5.535,5.14],[2.365,2.76]]){flat([[u(a),1.9,3.645],[u(b),1.9,3.645],[u(b),1.7,3.645],[u(a),1.7,3.645]],[0,0,1]);set(MAT.ASHLAR,ST);flat([[u(a),1.9,3.4],[u(b),1.9,3.4],[u(b),1.9,3.645],[u(a),1.9,3.645]],[0,1,0]);flat([[u(a),1.9,3.46],[u(a),1.9,3.645],[u(a),1.7,3.645],[u(a),1.7,3.46]],[a>4?s:-s,0,0]);set(MAT.LEAD,LD)}
    if(!LOW)for(const v of[1.2,.4,-.4,-1.2])for(const[a,b]of[[1,2],[2,3]])rod([u(rz[a][0]),v,g+rz[a][1]],[u(rz[b][0]),v,g+rz[b][1]],.02,5);
    // the apse: its round wall, lead band and dome, each stopping where it meets the wing
    const cu=5.353,NB=LOW?10:26,row=(r,h)=>{const t=Math.acos(Math.min(1,.345/r));return Array.from({length:NB+1},(_,i)=>{const a=t-2*t*i/NB;return[u(cu+Math.cos(a)*r),Math.sin(a)*r,h,a*1.15,g+h]})},out=[u(9),0,g+1],seg=(a,b)=>skin([row(...b),row(...a)],b[0]<a[0]&&b[1]-a[1]<.02?[u(6),0,g+99]:b[0]>a[0]&&b[1]-a[1]<.02?[u(6),0,g-99]:out);
    set(MAT.ASHLAR,ST);seg([1.197,-.4],[1.197,.42]);seg([1.197,.42],[1.147,.43]);seg([1.147,.43],[1.147,1.6]);set(MAT.LEAD,LD);seg([1.147,1.6],[1.2,1.602]);seg([1.2,1.602],[1.2,1.83]);seg([1.2,1.83],[1.155,1.85]);seg([1.155,1.85],[1.155,1.9]);
    const nd=LOW?5:12,top0=Math.acos(.35/1.14);skin(Array.from({length:nd+1},(_,i)=>{const a=top0*(1-i/nd);return row(1.14*Math.cos(a),1.9+1.07*Math.sin(a))}),out);
    if(!LOW)for(let k=-3;k<=3;k++){const t=k*.36;let o=null;for(let i=0;i<=8;i++){const a=top0*i/8,r=1.14*Math.cos(a)+.006,q=[u(cu+Math.cos(t)*r),Math.sin(t)*r,g+1.9+1.076*Math.sin(a)];if(q[0]*s<5.69)break;if(o)rod(o,q,.014,5);o=q}}
    for(let i=0;i<6;i++){const a=-1.25+i*.5,b=a+.5;if(i<5)wall(u(cu+Math.cos(a)*1.18),Math.sin(a)*1.18,u(cu+Math.cos(b)*1.18),Math.sin(b)*1.18)}
    // ---- inside the wing: a small square room with a shallow arched recess on every side
    set(MAT.STUCCO,IN);const A=[mir(s,[2.56,-1.17,5.33,-1.17]),mir(s,[5.33,-1.17,5.33,1.17]),mir(s,[5.33,1.17,2.56,1.17]),mir(s,[2.56,1.17,2.56,-1.17])],Z=[[1.17,1.83,3],[.87,1.87,2.75],[1.1,1.83,2.93],[.86,1.87,2.7]],in0=[u(3.95),0,g+1.3],at=(w,c,m)=>w===0||w===2?[u(m+c[0]),c[2],c[1]]:[c[2],c[0],c[1]];
    for(const[w,f]of A.entries()){arched(f,.03,3.24,...Z[w]);f.k0=f.k1=-1;B.mould(f,0,f.L,pr([[0,3.02],[.03,3.03],[.06,3.13],[.13,3.2],[.2,3.225]]));const r=Z[w][0]-.03;for(const[a,b]of[[0,f.L/2-r],[f.L/2+r,f.L]]){B.mould(f,a,b,pr([[.04,.03],[.04,.42],[0,.43]]));if(!LOW)B.mould(f,a,b,pr([[0,1.8],[.03,1.815],[.03,1.87],[0,1.885]]))}}
    const tun=(w,r,hs,hc,a,b,m=3.945)=>{const K=curve(r,hs,hc,.03);skin([K.map(c=>at(w,[c[0],c[1],a],m)),K.map(c=>at(w,[c[0],c[1],b],m))],w===0?[u(3.95),-1.3,g+1]:w===2?[u(3.95),1.5,g+1]:[u(2.4),0,g+1])};
    tun(0,1.17,1.83,3,-1.165,-1.4);{const f=mir(s,[2.7,-1.4,5.2,-1.4]);B.panel(f,0,f.L,H(.03),H(3.05));B.mould(f,0,f.L,pr([[.035,.03],[.035,.42],[0,.43]]))}
    tun(2,1.1,1.83,2.93,1.165,1.37);{const f=mir(s,[5.1,1.37,2.8,1.37]);arched(f,.03,3,.95,1.83,2.77)}set(MAT.ASHLAR,ST);tun(2,.93,1.83,2.75,1.365,1.875,3.955);
    for(const k of[-1,1])for(const[h0,h1]of[[.03,.42],[1.6,1.83]]){const f=F(...(k*s>0?[u(3.95)+.93*k*s,1.4,u(3.95)+.93*k*s,1.915]:[u(3.95)+.93*k*s,1.915,u(3.95)+.93*k*s,1.4]));B.box(f,0,f.L,H(h0),H(h1),0,.05,'flt'+(h0>1?'b':''))}
    set(MAT.STUCCO,IN);tun(3,.86,1.87,2.7,u(2.565),u(2.25));{const f=mir(s,[2.25,.9,2.25,-.9]);arched(f,.03,2.75,.5,2.12,2.1201)}
    set(MAT.STUCCO,[150,146,134]);{const K=[[-.5,.03],[-.5,2.12],[.5,2.12],[.5,.03]];for(let i=0;i<3;i++)flat([[u(2.25),K[i][0],K[i][1]],[u(2.25),K[i+1][0],K[i+1][1]],[u(1.57),K[i+1][0],K[i+1][1]],[u(1.57),K[i][0],K[i][1]]],[[0,1,0],[0,0,-1],[0,-1,0]][i],.7)}
    // the niche of the apse
    set(MAT.STUCCO,IN);const nr=(r,h)=>Array.from({length:NB+1},(_,i)=>{const a=PI/2-PI*i/NB;return[u(5.33+Math.cos(a)*r),Math.sin(a)*r,h,a,g+h]}),hole=[u(5.33),0,g+1.4];skin([nr(.87,1.87),nr(.87,.43)],hole);skin([nr(.83,.42),nr(.83,.03)],hole);skin([nr(.87,.421),nr(.83,.42)],[u(5.5),0,g+99]);skin(Array.from({length:nd+1},(_,i)=>{const a=PI/2*.999*(1-i/nd);return nr(.87*Math.cos(a),1.87+.88*Math.sin(a))}),hole);if(!LOW){const f=multi(nr(.87,0).map(p=>[p[0],p[1]])[s>0?'reverse':'slice']());B.mould(f,0,f.L,pr([[0,1.82],[.025,1.83],[.03,1.87],[0,1.885]]))}
    set(MAT.STUCCO,[176,172,162]);flat([[u(2.5),-1.2,3.225],[u(5.4),-1.2,3.225],[u(5.4),1.2,3.225],[u(2.5),1.2,3.225]],[0,0,-1],.75);
    wall(u(2.6),-1.38,u(5.3),-1.38);wall(u(1.9),.55,u(2.9),1.3);wall(u(1.9),-.55,u(2.7),-1.3);for(const k of[.52,-.52])wall(u(1.55),k,u(2.3),k)}
  // ---- inside the eight sided room: straight sides, bowed ends, dado, a deep cornice and a coved ceiling
  const ar=u=>.604+Math.sqrt(1.826**2-u*u),bow=(s,n=LOW?8:20)=>Array.from({length:n+1},(_,i)=>{const a=-1.58+3.16*i/n;return[a,s*(ar(a))]}),K=LOW?[[0,4.02],[.1,4.1],[.2,4.2]]:[[0,3.66],[.02,3.67],[.02,3.72],[0,3.74],[0,4],[.03,4.01],[.04,4.05],[.11,4.065],[.13,4.1],[.19,4.12],[.2,4.2],[.17,4.25]];
  const side=[F(1.58,-1.52,1.58,1.52),F(-1.58,1.52,-1.58,-1.52)],back=multi(bow(-1)),front=multi(bow(1).reverse());set(MAT.STUCCO,IN);
  for(const f of[...side,back,front]){const m=f.L/2,o=f===front?1.0:f===back?0:.5,runs=o?[[0,m-o],[m+o,f.L]]:[[0,f.L]],dr=o===.5?[[0,m-.66],[m+.66,f.L]]:runs;
    if(f===front){for(const[a,b]of runs)B.panel(f,a,b,H(.03),H(4.3));const C=curve(.94,1.83,2.73,null),sw=u=>{let l=0;const q=bow(1,160).reverse();for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i];if(u<=a[0]&&u>=b[0]){return l+(a[0]-u)/(a[0]-b[0])*Math.hypot(a[0]-b[0],a[1]-b[1])}l+=Math.hypot(a[0]-b[0],a[1]-b[1])}return u>0?0:l};
        for(let i=0;i<NA;i++){const a=C[NA-i],b=C[NA-i-1],s0=sw(a[0]),s1=sw(b[0]);B.q(f,[s0,H(a[1]),0],[s1,H(b[1]),0],[s1,H(4.3),0],[s0,H(4.3),0],[0,0,1])}
        for(const k of[0,1]){const s0=sw(k?-.94:1.1),s1=sw(k?-1.1:.94);B.panel(f,Math.min(s0,s1),Math.max(s0,s1),H(.03),H(4.3))}}
    else if(o)arched(f,.03,4.3,.5,2.12,2.1201);else B.panel(f,0,f.L,H(.03),H(4.3));
    B.mould(f,0,f.L,pr(K));for(const[a,b]of dr){B.mould(f,a,b,pr([[.05,.03],[.05,.2],[.02,.235],[0,.25]]));B.mould(f,a,b,pr([[0,.91],[.015,.92],[.045,.95],[.045,.98],[0,.995]]))}
    if(o===.5){for(const[a,b]of[[m-.66,m-.5],[m+.5,m+.66]])B.box(f,a,b,H(.03),H(2.12),0,.035);B.box(f,m-.66,m+.66,H(2.12),H(2.28),0,.035);if(!LOW)B.mould(f,m-.69,m+.69,pr([[.035,2.28],[.05,2.29],[.07,2.33],[.07,2.35],[0,2.36]]))}}
  {const loop=[...bow(-1),...bow(1).reverse()],rows=[[.17,4.25],[.12,4.4],[.16,4.65],[.34,4.85],[.6,4.96],[.72,4.985]].map(([d,h])=>[...loop,loop[0]].map(([a,b])=>{const k=1-d/1.58,q=1-d/2.43;return[a*k,b*q,h,a+b,g+h]}));skin(rows,[0,0,g+3]);flat(loop.map(([a,b])=>[a*(1-.72/1.58),b*(1-.72/2.43),4.985]),[0,0,-1],.8)}
  // the way in: a plastered tunnel from the bowed wall, then the stone arch
  {const A=curve(.94,1.83,2.73,.03);skin([A.map(c=>[c[0],ar(Math.min(1.5,Math.abs(c[0]))),c[1]]),A.map(c=>[c[0],2.77,c[1]])],[0,2.6,g+1]);const E=curve(.88,1.83,2.67,.03);set(MAT.ASHLAR,ST);skin([E.map(c=>[c[0],2.77,c[1]]),E.map(c=>[c[0],3.035,c[1]])],[0,2.9,g+1]);skin([A.map(c=>[c[0],2.77,c[1]]),E.map(c=>[c[0],2.77,c[1]])],[0,1,g+1]);
    for(const k of[-1,1])for(const[h0,h1]of[[.03,.42],[1.6,1.83]]){const f=F(...(k>0?[.88,2.77,.88,3.075]:[-.88,3.075,-.88,2.77]));B.box(f,0,f.L,H(h0),H(h1),0,.05,'flrt'+(h0>1?'b':''))}}
  for(const[a,b,c,d]of[[1.55,.5,1.55,1.5],[1.55,1.5,.95,2.1],[.95,2.1,.9,3],[1.55,-.5,1.55,-1.5],[1.55,-1.5,0,-2.38]])for(const s of[1,-1])wall(s*a,b,s*c,d);
  set(MAT.YORK,[132,124,110]);{const fl=[[-5.35,1.55],[-5.35,-1.4],[-1.5,-1.4],[-1,-2.3],[1,-2.3],[1.5,-1.4],[5.35,-1.4],[5.35,1.55]];flat([[-6.25,-.9,.04],[6.25,-.9,.04],[6.25,.9,.04],[-6.25,.9,.04]],[0,0,1],.8);flat([[-1.6,-2.45,.04],[1.6,-2.45,.04],[1.6,2.45,.04],[-1.6,2.45,.04]],[0,0,1],.8)}
  B.bake=false;
  // ---- rainwater heads and pipes: four behind, two on the upper walls
  set(P0,IR);for(const s of[-1,1]){for(const u of[2.42,5.4]){const q=s*u,v=-2.0;rod([q,v,g+.05],[q,v,g+2.78],.045,LOW?5:9);for(const h of[.2,1.15,2.15]){const f=F(q+.07,v-.03,q-.07,v-.03);B.box(f,0,.14,H(h),H(h+.06),0,.03)}const f=F(q+.15,-1.94,q-.15,-1.94);B.mould(f,.05,.25,pr([[.02,2.68],[.1,2.72],[.13,2.78]]));B.box(f,0,.3,H(2.78),H(2.96),0,.17);B.box(f,-.02,.32,H(2.96),H(3),0,.19);rod([q,v+.02,g+3],[q,v+.02,g+3.12],.03,6)}
    const f=F(...(s>0?[2.145,.14,2.145,-.14]:[-2.145,-.14,-2.145,.14]));B.box(f,0,.28,H(4.68),H(4.88),0,.24);B.box(f,-.02,.3,H(4.88),H(4.92),0,.26);rod([s*2.26,0,g+4.7],[s*2.3,0,g+3.8],.04,6)}}
