// Tools for the street in front of Charing Cross: cutting the ground, open stairs, tubes, railings, stone piers with their globe lamps, and the roundel on its pole.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
import{ug}from'./lm_ug_kit.js?v=8b7ed1b1';
import{sign}from'./facade.js?v=8b7ed1b1';
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,LU=1/2048;
export const mix=(a,b,t)=>a+(b-a)*t;
export const RED=[206,32,36],BLUE=[24,34,120],STEEL=[186,188,190],INK=[24,25,27],STONE=[166,162,150],GRAN=[40,40,43],WHITE=[238,238,234];
export const inside=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
// ---- the ground is a sheet of triangles in whole centimetres, each point carrying the kind of its surface.
// cutOut: take a convex outline (anticlockwise, metres) out of the sheet, or give the part inside it another kind: to = {from: to}
export function cutOut(D,poly,to){const g=D.g,V=[...g.v],I=[],key=new Map(),P=poly.map(p=>[p[0]*100,p[1]*100]),x0=Math.min(...P.map(p=>p[0])),x1=Math.max(...P.map(p=>p[0])),y0=Math.min(...P.map(p=>p[1])),y1=Math.max(...P.map(p=>p[1]));
  const put=(x,y,t)=>{x=Math.round(x);y=Math.round(y);const k=x+'_'+y+'_'+t;if(!key.has(k)){key.set(k,V.length/3);V.push(x,y,t)}return key.get(k)},emit=(q,t,o)=>{const id=q.map((p,i)=>o&&p[2]!=null?p[2]:put(p[0],p[1],t));for(let i=1;i<id.length-1;i++)if(id[0]!==id[i]&&id[i]!==id[i+1]&&id[0]!==id[i+1])I.push(id[0],id[i],id[i+1])};
  for(let i=0;i<g.i.length;i+=3){const id=[g.i[i],g.i[i+1],g.i[i+2]],T=id.map(k=>[V[k*3],V[k*3+1],k]),t=V[id[0]*3+2],X=T.map(p=>p[0]),Y=T.map(p=>p[1]);
    if(Math.max(...X)<=x0||Math.min(...X)>=x1||Math.max(...Y)<=y0||Math.min(...Y)>=y1||(to&&!(t in to))){I.push(...id);continue}
    let q=T;const out=[];for(let k=0;k<P.length&&q.length>2;k++){const a=P[k],b=P[(k+1)%P.length],sd=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),A=[],O=[];
      for(let j=0;j<q.length;j++){const p=q[j],n=q[(j+1)%q.length],s=sd(p),u=sd(n);(s>=0?A:O).push(p);if(s===0)O.push(p);if(s*u<0){const r=s/(s-u),m=[p[0]+(n[0]-p[0])*r,p[1]+(n[1]-p[1])*r];A.push(m);O.push(m)}}
      if(O.length>2)out.push(O);q=A}
    if(q.length<3){I.push(...id);continue}
    for(const o of out)emit(o,t,1);if(to)emit(q,to[t],0)}
  D.g={...g,v:V,i:I}}
// after cutting: where a new point lies on the side of an untouched neighbour, split that neighbour too, so that no crack opens between them. n0 = the number of points before the cuts; inside the box the older points are treated the same way
export function mend(D,n0,[bx,by,cx,cy]){const g=D.g,V=[...g.v],I=[],N=new Map(),cell=(x,y)=>Math.floor(x/200)+'_'+Math.floor(y/200),seen=new Set();for(let k=0;k<V.length/3;k++){const x=V[k*3],y=V[k*3+1],q=x+'_'+y;if(k<n0&&(x<bx||x>cx||y<by||y>cy))continue;if(seen.has(q))continue;seen.add(q);const c=cell(x,y);N.has(c)||N.set(c,[]);N.get(c).push([x,y])}
  const go=(q,t,dep)=>{for(let e=0;e<3;e++){const a=q[e],b=q[(e+1)%3],ax=V[a*3],ay=V[a*3+1],dx=V[b*3]-ax,dy=V[b*3+1]-ay,l=hyp(dx,dy);if(l<2.5)continue;let best=null;for(let i=Math.floor((Math.min(ax,ax+dx)-2)/200);i<=Math.floor((Math.max(ax,ax+dx)+2)/200);i++)for(let j=Math.floor((Math.min(ay,ay+dy)-2)/200);j<=Math.floor((Math.max(ay,ay+dy)+2)/200);j++)for(const p of N.get(i+'_'+j)||[]){const u=((p[0]-ax)*dx+(p[1]-ay)*dy)/l;if(u<1.2||u>l-1.2)continue;const o=Math.abs((p[0]-ax)*dy-(p[1]-ay)*dx)/l;if(o<1.3&&(!best||o<best[1]))best=[p,o]}
      if(best&&dep<12){const c=q[(e+2)%3],m=V.length/3;V.push(best[0][0],best[0][1],t);go([a,m,c],t,dep+1);go([m,b,c],t,dep+1);return}}I.push(...q)};
  for(let i=0;i<g.i.length;i+=3)go([g.i[i],g.i[i+1],g.i[i+2]],V[g.i[i]*3+2],0);D.g={...g,v:V,i:I}}
// fill: close the holes in the sheet whose edge lies within r of a point
export function fillHole(D,x,y,r,triF){const g=D.g,V=[...g.v],I=[...g.i],E=new Map(),at=k=>V[k*3]+'_'+V[k*3+1];x*=100;y*=100;r*=100;
  for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){const a=I[i+k],b=I[i+(k+1)%3];if(hyp(V[a*3]-x,V[a*3+1]-y)>r&&hyp(V[b*3]-x,V[b*3+1]-y)>r)continue;const p=at(a),q=at(b);if(E.has(q+'|'+p))E.delete(q+'|'+p);else E.set(p+'|'+q,[a,b])}
  const nx=new Map();for(const[a,b]of E.values())nx.set(at(b),[b,a]);// walk round the hole the other way
  const used=new Set();for(const s of nx.keys()){if(used.has(s))continue;const L=[];let k=s;while(nx.has(k)&&!used.has(k)){used.add(k);const[b,a]=nx.get(k);L.push(b);k=at(a)}if(k!==s||L.length<3)continue;
    const P=L.map(i=>[V[i*3]/100,V[i*3+1]/100]);let A=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];A+=a[0]*b[1]-b[0]*a[1]}if(Math.abs(A)>80||P.some(p=>hyp(p[0]*100-x,p[1]*100-y)>r))continue;
    for(const t of triF(P,[])){const q=t.map(j=>L[j]),a=P[t[0]],b=P[t[1]],c=P[t[2]];(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>0?I.push(...q):I.push(q[0],q[2],q[1])}}
  D.g={...g,v:V,i:I}}
// ---- an open stair: matching points down its left and right sides, and its levels along the middle line as [distance, height]
export function well(S,pr){const M=S.map(([l,r])=>[(l[0]+r[0])/2,(l[1]+r[1])/2]),D=[0];for(let i=1;i<M.length;i++)D.push(D[i-1]+hyp(M[i][0]-M[i-1][0],M[i][1]-M[i-1][1]));const L=D[D.length-1];
  const at=s=>{let i=0;while(i<D.length-2&&s>D[i+1])i++;const t=(s-D[i])/(D[i+1]-D[i]),m=(a,b)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];return[m(S[i][0],S[i+1][0]),m(S[i][1],S[i+1][1])]};
  const level=s=>{if(s<=pr[0][0])return pr[0][1];for(let i=1;i<pr.length;i++)if(s<=pr[i][0])return mix(pr[i-1][1],pr[i][1],(s-pr[i-1][0])/(pr[i][0]-pr[i-1][0]));return pr[pr.length-1][1]};
  const hit=(x,y)=>{for(let i=0;i<S.length-1;i++){const[a,b]=S[i],[d,c]=S[i+1];if(!inside([a,b,c,d],x,y))continue;const e=(p,q)=>Math.abs((q[0]-p[0])*(y-p[1])-(q[1]-p[1])*(x-p[0]))/hyp(q[0]-p[0],q[1]-p[1]),u=e(a,b),v=e(d,c);return D[i]+(D[i+1]-D[i])*u/(u+v||1)}return null};
  return{S,pr,at,level,hit,L}}
// move a path sideways (d > 0 to the left of travel), mitred
export const off=(p,d)=>p.map((q,i)=>{const a=p[i-1]||q,b=p[i+1]||q,u=(m,n)=>{const l=hyp(n[0]-m[0],n[1]-m[1])||1;return[(n[0]-m[0])/l,(n[1]-m[1])/l]},t0=i?u(a,q):u(q,b),t1=i<p.length-1?u(q,b):t0,n=[-(t0[1]+t1[1]),t0[0]+t1[0]],l=hyp(...n)||1,c=(n[0]*-t0[1]+n[1]*t0[0])/l;return[q[0]+n[0]/l*d/c,q[1]+n[1]/l*d/c]});
// round the sharp corners of a path
export const round=(p,r,n=5)=>{const o=[p[0]];for(let i=1;i<p.length-1;i++){const a=p[i-1],q=p[i],b=p[i+1],la=hyp(a[0]-q[0],a[1]-q[1]),lb=hyp(b[0]-q[0],b[1]-q[1]),c=((q[0]-a[0])*(b[0]-q[0])+(q[1]-a[1])*(b[1]-q[1]))/la/lb;if(c>.8){o.push(q);continue}const k=Math.min(r,la*.48,lb*.48),A=[q[0]+(a[0]-q[0])*k/la,q[1]+(a[1]-q[1])*k/la],Z=[q[0]+(b[0]-q[0])*k/lb,q[1]+(b[1]-q[1])*k/lb];for(let j=0;j<=n;j++){const t=j/n,s=1-t;o.push([s*s*A[0]+2*s*t*q[0]+t*t*Z[0],s*s*A[1]+2*s*t*q[1]+t*t*Z[1]])}}o.push(p[p.length-1]);return o};
// ----------------------------------------------------------------
export function tools(ctx){
  const K=ug(ctx),{B,low,set,pl,fr,at,say,arc}=K,GH=ctx.GH;
  const sel=(x,y,k='hero')=>B.sel(x,y,k);
  // one flat face through map points [x,y,h]; ref = roughly the way it looks
  const face=(p,ref,ao=1)=>{const[a,b,c]=p,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...n);if(l<1e-7)return;n=n.map(q=>q/l);if(n[0]*ref[0]+n[1]*ref[1]+n[2]*(ref[2]||0)<0)n=n.map(q=>-q);
    const fl=Math.abs(n[2])>.75,t=fl?0:hyp(n[0],n[1])||1,tx=fl?1:-n[1]/t,ty=fl?0:n[0]/t,id=p.map((q,i)=>B.v(q[0],q[1],q[2],n[0],n[1],n[2],q[0]*tx+q[1]*ty,fl?q[1]:q[2],LU,LU,Array.isArray(ao)?ao[i]:ao));for(let i=1;i<id.length-1;i++)B.tri(id[0],id[i],id[i+1])};
  // a bar between two points, square or round
  const tube=(p,q,r,n=5,cap=0)=>{const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=hyp(...d)||1,t=d.map(v=>v/l);let u=Math.abs(t[2])>.9?[1,0,0]:[-t[1],t[0],0];const m=hyp(...u);u=u.map(v=>v/m);const w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]];if(low)n=Math.min(n,3);
    const R=[p,q].map(c=>[...Array(n+1).keys()].map(i=>{const a=i*2*PI/n+PI/4,N=[0,1,2].map(k=>u[k]*cos(a)+w[k]*sin(a));return[c[0]+N[0]*r,c[1]+N[1]*r,c[2]+N[2]*r,...N]})),I=R.map(k=>k.map(v=>B.v(v[0],v[1],v[2],v[3],v[4],v[5],0,0,LU,LU,1)));for(let i=0;i<n;i++){B.tri(I[0][i],I[0][i+1],I[1][i+1]);B.tri(I[0][i],I[1][i+1],I[1][i])}
    if(cap)for(const[k,s]of[[R[0],-1],[R[1],1]])face(k.slice(0,n),t.map(v=>v*s))};
  // upright box about a point, turned so that its front looks along hd
  const bx=(x,y,hd,w,d,h0,h1,f='ktb')=>{const a=hd*PI/180,n=[sin(a),cos(a)],t=[-n[1],n[0]],P=(u,v,h)=>[x+t[0]*u+n[0]*v,y+t[1]*u+n[1]*v,h],W=w/2,E=d/2;
    face([P(-W,E,h0),P(W,E,h0),P(W,E,h1),P(-W,E,h1)],n,[.9,.9,1,1]);if(f.includes('k'))face([P(-W,-E,h0),P(W,-E,h0),P(W,-E,h1),P(-W,-E,h1)],[-n[0],-n[1]],[.9,.9,1,1]);for(const s of[-1,1])face([P(s*W,-E,h0),P(s*W,E,h0),P(s*W,E,h1),P(s*W,-E,h1)],[t[0]*s,t[1]*s],[.9,.9,1,1]);
    if(f.includes('t'))face([P(-W,-E,h1),P(W,-E,h1),P(W,E,h1),P(-W,E,h1)],[0,0,1]);if(f.includes('b'))face([P(-W,-E,h0),P(W,-E,h0),P(W,E,h0),P(-W,E,h0)],[0,0,-1],.5)};
  // a strip standing along a path, closed or open: outline of the section as [[sideways, height]...]
  const sweep=(path,sec,h,o={})=>{const R=sec.map(([d])=>off(path,d)),H=typeof h==='function'?h:()=>h;for(let j=0;j<sec.length-1;j++){const d=sec[j+1][0]-sec[j][0],e=sec[j+1][1]-sec[j][1];for(let i=0;i<path.length-1;i++){const a=R[j][i],b=R[j][i+1],c=R[j+1][i+1],z=R[j+1][i],t=[b[0]-a[0],b[1]-a[1]],l=hyp(...t)||1,s=o.flip?-1:1,n=[-t[1]/l*e*s,t[0]/l*e*s,-d*s];face([[...a,H(...a)+sec[j][1]],[...b,H(...b)+sec[j][1]],[...c,H(...c)+sec[j+1][1]],[...z,H(...z)+sec[j+1][1]]],n,o.ao?[o.ao[j],o.ao[j],o.ao[j+1],o.ao[j+1]]:1)}}
    if(o.ends!==0)for(const[i,k]of[[0,1],[path.length-1,-1]]){const a=path[i],b=path[i+k],n=[a[0]-b[0],a[1]-b[1]];if(hyp(...n)>.01)face(sec.map((q,j)=>[...R[j][i],H(...R[j][i])+q[1]]),n)}};
  // every so often along a path: [x,y,direction x,direction y,distance]
  const along=(path,step,o={})=>{const L=[0];for(let i=1;i<path.length;i++)L.push(L[i-1]+hyp(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));const T=L[L.length-1],n=Math.max(1,Math.round(T/step)),r=[];for(let k=0;k<=n;k++){const s=(o.mid?(k+.5):k)*T/n;if(o.mid&&k===n)break;let i=0;while(i<L.length-2&&s>L[i+1]+1e-6)i++;const t=(s-L[i])/(L[i+1]-L[i]),a=path[i],b=path[i+1],l=L[i+1]-L[i];r.push([mix(a[0],b[0],t),mix(a[1],b[1],t),(b[0]-a[0])/l,(b[1]-a[1])/l,s])}return r};
  // the bars of a railing seen on the headset: one sheet with the bars drawn on it
  const sheet=(path,h,y0,y1,c=INK)=>{const H=typeof h==='function'?h:()=>h,K0=B.kind;B.flag=10;B.m=MAT.PLAIN;B.c=c;let s=0;for(let i=0;i<path.length-1;i++){const a=path[i],b=path[i+1],l=hyp(b[0]-a[0],b[1]-a[1]);B.sel(a[0],a[1],'marks');for(const g of[1,-1]){const n=[(b[1]-a[1])/l*g,-(b[0]-a[0])/l*g],id=[[a,y0,s,0],[b,y0,s+l,0],[b,y1,s+l,1.14],[a,y1,s,1.14]].map(([p,y,u,w])=>B.v(p[0],p[1],H(...p)+y,n[0],n[1],0,u,w,LU,LU,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}s+=l}B.flag=0;B.sel(path[0][0],path[0][1],K0)};
  // steps, landings and the lining of an open stair
  function stairs(W,o={}){const{pr,at,level}=W,s1=o.to??W.L;const c=at(s1/2)[0];sel(...c);
    for(let k=0;k<pr.length-1;k++){const[a,ha]=pr[k],[b,hb]=pr[k+1];if(a>=s1)break;const d=ha-hb,e=Math.min(b,s1);
      if(Math.abs(d)<.45){pl(o.floor||[128,126,122]);B.emis=o.e||0;const[l,r]=at(a),[m,q]=at(e);face([[...l,ha],[...r,ha],[...q,hb],[...m,hb]],[0,0,1],o.ao?.(a)??.7);continue}
      const n=Math.round(d/.172),t=(b-a)/n,r=d/n;for(let i=0;i<n;i++){const s=a+i*t,z=s+t,h=ha-(i+1)*r;if(s>=e)break;const[p,q]=at(s),[u,v]=at(z),ao=Math.max(.34,1-(ha0-h)*(o.dark??.2));pl(o.step||[122,120,116]);face([[...p,h],[...q,h],[...q,h+r],[...p,h+r]],[u[0]-p[0],u[1]-p[1]],[ao*.7,ao*.7,ao,ao]);face([[...p,h],[...q,h],[...v,h],[...u,h]],[0,0,1],[ao*.75,ao*.75,ao,ao]);
        if(!low){const[g,f]=at(z-.05);pl(o.nose||[206,196,150]);face([[...g,h+.003],[...f,h+.003],[...v,h+.003],[...u,h+.003]],[0,0,1],ao)}}}
    B.emis=0}
  var ha0=0;const topOf=h=>{ha0=h};
  // the roundel: a red ring you can see through, with the blue bar across it, both faces
  function ring(x,y,h,hd,R=.52,o={}){const n=low?14:24,w=R*1.17,bh=R*.215,t=.045;for(const g of[0,180]){const H=(hd+g)*PI/180,N=[sin(H),cos(H)],T=[-N[1],N[0]],F=fr([x-T[0]*w,y-T[1]*w],[x+T[0]*w,y+T[1]*w]),c=F.L/2;at(F,c);if(o.solid){pl(WHITE);K.disc(F,c,h,R*.74,t*.5,n)}pl(RED);B.emis=o.e??16;arc(F,c,h,[[R*.72,-.001],[R*.72,t],[R,t],[R,-.001]],n,0,2*PI);pl(BLUE);B.emis=(o.e??16)*1.3;B.box(F,0,F.L,h-bh,h+bh,0,t+.03,'flrtb');B.emis=o.e??30;words(F,'UNDERGROUND',c,h,bh*2.7,t+.036,[244,244,244],'sans',w*1.86);B.emis=0}}
  // text centred in a width: its height follows from it
  const words=(F,t,c,y,H,d,col,f='sans',max)=>{const q=ctx.txt(t,f);if(!q)return 0;let w=q.w/64*H,k=1;if(max&&w>max)k=max/w;w*=k;sign(B,F,c-w/2,c+w/2,y-H/2,y+H/2,d,q,col);B.flag=0;return w};
  const post=(a,b,z)=>ctx.colliders.push(z==null?['w',a[0],a[1],b[0],b[1]]:['w',a[0],a[1],b[0],b[1],z]);
  return{...K,GH,sel,face,tube,bx,sweep,along,sheet,stairs,topOf,ring,words,post}}
