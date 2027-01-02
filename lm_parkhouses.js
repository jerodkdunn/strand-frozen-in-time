// 93 to 99 Park Lane: the row of bow-fronted houses of the 1820s north of Grosvenor House, each bulging towards the park on its survey outline,
// with iron balconies, tented canopies and slate mansards. Outlines and heights are the survey's; the dressing of each front is typical, not measured.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{cornice,glass}from'./facade.js?v=87c20b03';
import{bx,set,lit,bare,flat,clear,inPoly,open,front,ring}from'./lm_parklane_kit.js?v=87c20b03';
const WHT=[232,227,214],CRM=[222,211,186],GRY=[206,202,192],BRK=[150,132,104],SLT=[92,96,104],IRN=[34,34,36],FRM=[242,240,234];
// front = the bowed side from north to south; back = the rest of the outline, going on round; door: which bay; top: cornice above ground; k: canopy colour, or 0
const H=[
 {id:9496,f:[[-2348.38,79.38],[-2349.56,77.46],[-2349.56,76.4],[-2348.81,74.58],[-2347.74,73.53],[-2346.03,72.99],[-2344.32,73.53],[-2343.68,70.86]],b:[[-2325.73,75.87],[-2325.09,74.05],[-2321.53,75.23],[-2324.98,85.35]],col:CRM,top:13.6,door:3,k:[120,146,132],side:1},
 {id:9495,f:[[-2343.68,70.86],[-2343.5,68.72],[-2343.69,67.87],[-2343.57,66.59],[-2342.83,65.42],[-2341.12,64.47]],b:[[-2323.81,69.9],[-2325.73,75.87]],col:BRK,br:1,top:14,door:0,k:0},
 {id:9494,f:[[-2341.12,64.47],[-2341.97,63.08],[-2341.9,61.4],[-2341.34,59.99],[-2338.87,58.71]],b:[[-2322.96,63.72],[-2323.6,65.42],[-2322.32,65.84],[-2323.81,69.9]],col:WHT,top:14.6,door:0,k:[112,140,130]},
 {id:9493,f:[[-2338.87,58.71],[-2339.0,57.2],[-2338.67,55.83],[-2337.81,54.44],[-2336.32,53.38]],b:[[-2321.17,58.06],[-2322.96,63.72]],col:GRY,top:14,door:0,k:0},
 {id:9492,f:[[-2336.32,53.38],[-2336.25,51.5],[-2335.77,49.98],[-2334.82,49.11],[-2332.56,48.95]],b:[[-2319.63,53.53],[-2321.17,58.06]],col:WHT,top:13.9,door:0,k:[96,104,104]},
 {id:9491,f:[[-2332.56,48.95],[-2332.91,46.52],[-2332.21,45.05],[-2331.26,44.1],[-2329.79,44.18]],b:[[-2319.98,47.9],[-2321.88,52.73]],col:BRK,br:1,top:13.8,door:0,k:[120,146,132]},
 {id:9590,f:[[-2329.79,44.18],[-2328.48,40.98],[-2329.61,40.03],[-2329.96,38.04],[-2329.1,36.74],[-2326.92,35.87],[-2326.4,34.83]],b:[[-2311.34,39.44],[-2315.47,53.5],[-2321.27,51.52],[-2319.98,47.9]],col:CRM,top:13.8,door:0,k:[112,140,130],side:2}];
const IDS=new Set(H.map(h=>h.id)),all=h=>[...h.f,...h.b];
// the survey's corners eased into a bow
function ease(p,n){const o=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)],turn=(u,v,w)=>{const x=(v[0]-u[0])*(w[1]-v[1])-(v[1]-u[1])*(w[0]-v[0]);return x};const sharp=(u,v,w)=>u===v||v===w||turn(u,v,w)<0;
    for(let k=1;k<=n;k++){const t=k/n,f=j=>{const m0=sharp(a,b,c)?(c[j]-b[j]):(c[j]-a[j])/2,m1=sharp(b,c,d)?(c[j]-b[j]):(d[j]-b[j])/2,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b[j]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*c[j]+(t3-t2)*m1};o.push([f(0),f(1)])}}return o}
// outline pulled back by r
function inset(p,r){return p.map((q,i)=>{const a=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)],x=c[0]-a[0],y=c[1]-a[1],l=Math.hypot(x,y)||1;return[q[0]-y/l*r,q[1]+x/l*r]})}
function house(ctx,h){const{B,GH}=ctx,low=B.low,P=ease(h.f,low?1:3),g=Math.min(GH(...h.f[0]),GH(...h.f.at(-1)))-.35,z=g+.35,T=z+h.top,c=P[P.length>>1];B.sel(...c,'hero');
  const F=lit(B,P,g,T+.9,.7),W=F.L,mat=h.br?MAT.BRICK:MAT.STUCCO,n=h.side&&W>9?4:3,bw=W/n,cs=Array.from({length:n},(_,i)=>(i+.5)*bw),w=Math.min(1.12,bw*.62),FL=[[z+1.0,z+3.05],[z+4.15,z+6.95],[z+8.0,z+10.1],[z+11.1,z+12.6]],door=Math.min(h.door,n-1),hw=w/2;
  // stucco ground storey, then the fronts in their own stuff
  set(B,MAT.STUCCO,h.br?WHT:h.col);open(B,F,0,W,g,z+3.75,cs.map((q,i)=>[q-hw,q+hw,i===door?[[z+.15,z+2.45,6,i,[36,44,52]],[z+2.52,z+3.1,4,i,FRM]]:[[...FL[0],'sash',i,FRM]],.2]));
  set(B,mat,h.col);open(B,F,0,W,z+3.75,T,cs.map((q,i)=>[q-hw,q+hw,[[...FL[1],'sash',i+3,FRM],[...FL[2],'sash',i+6,FRM],[...FL[3],'sash',i+9,FRM]].filter(r=>r[1]<T-.35),.17]));
  const S=h.br?WHT:h.col.map(v=>v*.97);set(B,MAT.STUCCO,S);if(!low){for(let y=z+.9;y<z+3.3;y+=.42)for(let i=0;i<=n;i++){const a=i?cs[i-1]+hw+.02:0,b=i<n?cs[i]-hw-.02:W;set(B,MAT.PLAIN,S.map(v=>v*.72));B.panel(F,a,b,y,y+.03,.006)}set(B,MAT.STUCCO,S);for(const q of cs)for(const[y0,y1]of FL.slice(1))if(y1<T-.35){B.box(F,q-hw-.14,q-hw,y0,y1+.14,0,.05,'flrt');B.box(F,q+hw,q+hw+.14,y0,y1+.14,0,.05,'flrt');B.box(F,q-hw,q+hw,y1,y1+.14,0,.05,'ftb');B.box(F,q-hw-.14,q+hw+.14,y0-.12,y0,0,.1,'flrtb')}}
  B.bake=true;B.mould(F,0,W,[[0,z+3.55],[.06,z+3.58],[.14,z+3.68],[.14,z+3.8],[0,z+3.84]],{m0:0,m1:0});B.mould(F,0,W,[[0,T-.28],[.05,T-.25],[.1,T-.12],[.26,T-.06],[.3,T+.05],[0,T+.1],[0,T+.85],[.05,T+.87],[.05,T+.97],[-.25,T+.97],[-.25,T+.3]],{m0:0,m1:0});B.bake=false;
  // first-floor balcony and its tented canopy
  {const y=z+3.84,o=.72;set(B,MAT.STUCCO,S);B.box(F,.05,W-.05,y,y+.1,0,o,'flrtb');set(B,MAT.PLAIN,IRN);bx(B,F,.05,W-.05,y+1.0,y+1.05,o-.05,o,'ftkb');bx(B,F,.05,W-.05,y+.18,y+.21,o-.05,o,'fk');const k=Math.round(W/(low?.45:.13));for(let i=0;i<=k;i++){const s=.05+(W-.1)*i/k;bx(B,F,s-.01,s+.01,y+.1,y+1,o-.035,o-.015,low?'f':'flrk')}
    if(h.k){const m=low?4:10;const y1=z+7.35;for(let i=0;i<m;i++){const a=.05+(W-.1)*i/m,b=.05+(W-.1)*(i+1)/m,R=[[0,y1+.5],[.18,y1+.22],[.45,y1+.04],[.86,y1-.08]];set(B,MAT.LEAD,i%2?h.k:h.k.map(v=>v*.86));for(let j=0;j<3;j++){const[d0,h0]=R[j],[d1,h1]=R[j+1],l=Math.hypot(d1-d0,h0-h1);B.q(F,[a,h1,d1],[b,h1,d1],[b,h0,d0],[a,h0,d0],[0,(d1-d0)/l,(h0-h1)/l],'t');if(!low||j===2)B.q(F,[a,h1-.02,d1],[b,h1-.02,d1],[b,h0-.02,d0],[a,h0-.02,d0],[0,-(d1-d0)/l,-(h0-h1)/l],'t',[.5,.5,.5,.5])}
        B.q(F,[a,y1-.24,.86],[b,y1-.24,.86],[b,y1-.08,.86],[a,y1-.08,.86],[0,0,1]);B.q(F,[a,y1-.24,.85],[b,y1-.24,.85],[b,y1-.08,.85],[a,y1-.08,.85],[0,0,-1])}
      set(B,MAT.PLAIN,IRN);for(let i=0;i<=n;i++){const s=Math.min(W-.1,Math.max(.1,i*bw));bx(B,F,s-.025,s+.025,y+1,y1-.05,o-.06,o-.01,low?'f':'flrk')}}}
  // door: step and two small columns
  {const q=cs[door];set(B,MAT.YORK,[170,164,150]);B.box(F,q-hw-.3,q+hw+.3,g,z+.15,0,.7,'flrt');if(!low){set(B,MAT.STUCCO,WHT);for(const e of[-1,1]){const p=F.at(q+e*(hw+.17),.3);B.lathe(p[0],p[1],[[.17,z+.15],[.17,z+.25],[.13,z+.3],[.11,z+2.7],[.16,z+2.78],[.18,z+2.9]],10)}B.box(F,q-hw-.4,q+hw+.4,z+2.9,z+3.3,0,.52,'flrtb')}ctx.glow.push([...F.at(q,.9).slice(0,2),z+2.7,.3])}
  for(let i=0;i<P.length-1;i++)ctx.colliders.push(['w',...P[i],...P[i+1]]);
  // mansard behind the parapet, dormers, chimneys on the party walls
  const party=(Q,r)=>{for(const[i,e,t]of[[0,P[0],h.b.at(-1)],[Q.length-1,P.at(-1),h.b[0]]]){const x=t[0]-e[0],y=t[1]-e[1],l=Math.hypot(x,y);Q[i]=[e[0]+x/l*r,e[1]+y/l*r]}return Q},Q0=party(inset(P,.45),.45),Q1=party(inset(P,1.35),1.35),y0=T+.3,y1=T+2.95,G=bare(Q0);set(B,MAT.SLATE,SLT);B.bake=true;for(let i=0;i<Q0.length-1;i++){const a=Q0[i],b=Q0[i+1],e=Q1[i+1],d=Q1[i],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1,N=[y/l*.94,-x/l*.94,.34],V=(p,h,u,w)=>B.v(p[0],p[1],h,...N,u,w,1/2048,1/2048,1),q=[V(a,y0,0,0),V(b,y0,l,0),V(e,y1,l,2.8),V(d,y1,0,2.8)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}
  // close the two ends of the slope against the neighbours
  for(const e of[0,Q0.length-1]){const a=Q0[e],b=Q1[e],q=P[e];for(const[u,v]of[[b,q],[q,b]]){const X=bare([u,v]),w=X.L,t=Math.hypot(a[0]-q[0],a[1]-q[1]),f=u===q,k=s=>f?s:w-s;B.q(X,[k(0),T+.25,0],[k(w),T+.25,0],[k(w),y1,0],[k(t),y0,0],[0,0,1])}}
  set(B,MAT.LEAD,[116,118,118]);flat(ctx,[...Q1,...h.b],y1,1);flat(ctx,[...P,...[...Q0].reverse()],T+.32,1);B.bake=false;
  for(const t of[.3,.7]){const s=G.L*t,D=G;set(B,MAT.STUCCO,WHT);B.box(D,s-.62,s+.62,y0+.3,y0+2.0,-1.2,0,'flr');set(B,MAT.LEAD,[110,112,112]);B.box(D,s-.72,s+.72,y0+2,y0+2.12,-1.4,.1,'flrtb');glass(B,D,s-.46,s+.46,y0+.5,y0+1.85,.02,1,(s*9|0),FRM)}
  // party walls and back
  const E=[P.at(-1),...h.b,P[0]];for(let i=0;i<E.length-1;i++){const wall=lit(B,[E[i],E[i+1]],g,y1+.5,1.2),w1=wall.L,street=(h.side===1&&i===E.length-2)||(h.side===2&&i===0),rear=!street&&i===(h.side===2?1:h.b.length-1);B.sel((E[i][0]+E[i+1][0])/2,(E[i][1]+E[i+1][1])/2,'hero');
    if(street){const k=Math.max(2,Math.floor(w1/2.9)),cc=Array.from({length:k},(_,j)=>w1*(j+.5)/k);set(B,MAT.STUCCO,h.col);front(B,wall,0,w1,g,T+.9,cc,FL.filter(r=>r[1]<T-.35),{w:1.05,dp:.16,frame:FRM,skip:(j,r)=>r>0&&j%3===2});set(B,MAT.STUCCO,S);B.bake=true;B.mould(wall,0,w1,[[0,z+3.55],[.06,z+3.58],[.14,z+3.68],[.14,z+3.8],[0,z+3.84]],{m0:0,m1:0});B.mould(wall,0,w1,[[0,T-.28],[.05,T-.25],[.1,T-.12],[.26,T-.06],[.3,T+.05],[0,T+.1],[0,T+.97],[-.25,T+.97],[-.25,T+.3]],{m0:0,m1:0});B.bake=false;
      // mansard slope on the street side
      const X=wall.at(0,-.5),Y=wall.at(w1,-.5),M=bare([[X[0],X[1]],[Y[0],Y[1]]]);set(B,MAT.SLATE,SLT);B.bake=true;B.panel(M,0,w1,T+.3,y1);set(B,MAT.LEAD,[116,118,118]);B.q(wall,[0,T+.32,-.5],[w1,T+.32,-.5],[w1,T+.32,0],[0,T+.32,0],[0,1,0],'t');set(B,MAT.BRICK,[146,128,104]);const e=h.side===1?1:-1;for(const x of[.01,w1-.01])B.q(wall,[x,T+.3,-.5],[x,T+.3,0],[x,y1,0],[x,y1,-.5],[e,0,0],'s');B.bake=false;ctx.colliders.push(['w',...E[i],...E[i+1]])}
    else{set(B,MAT.BRICK,[146,128,104]);B.bake=true;if(rear){B.bake=false;const k=2,cc=[w1*.27,w1*.73];front(B,wall,0,w1,g,y1,cc,FL,{w:1,dp:.14,frame:FRM});ctx.colliders.push(['w',...E[i],...E[i+1]])}else{B.panel(wall,0,w1,g,T+.95);
        // the fire wall standing up between the roofs, and its stacks
        bx(B,wall,i===0?1.1:0,i===E.length-2?w1-1.1:w1,T+.95,y1+.45,-.32,0,'flrtk')}B.bake=false;
      if(!rear&&i===0)for(const t of[.3,.72]){const s=w1*t,k=low?2:4;set(B,MAT.BRICK,[150,126,98]);B.bake=true;bx(B,wall,s-1,s+1,y1-.2,y1+2,-.62,.1,'flrtk');B.bake=false;set(B,MAT.STUCCO,GRY);bx(B,wall,s-1.07,s+1.07,y1+1.82,y1+2,-.7,.18,'flrtbk');for(let j=0;j<k;j++){const q=wall.at(s-.72+1.44*j/(k-1),-.26);set(B,MAT.PLAIN,[178,112,76]);B.lathe(q[0],q[1],[[.15,y1+2],[.12,y1+2.55],[.15,y1+2.6],[.1,y1+2.62]],low?5:8)}}}}}
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(IDS.has(b.i)||IDS.has(b.o))b.hero='parkhouses';const O=H.map(all);clear(ctx,(x,y)=>O.some(p=>inPoly(p,x,y)))}
export function build(ctx){const{B}=ctx;ctx.glow||=[];B.flag=0;B.emis=0;B.ao=1;B.p2=0;for(const h of H)house(ctx,h);B.bake=false;B.flag=0;B.emis=0}
