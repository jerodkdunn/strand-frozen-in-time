// The Queen's Walk: river wall, railing, dolphin lamps on their granite blocks, festoon bulbs, tree pits, banner masts, queue barriers.
import{MAT,rng}from'./builder.js?v=2b0547ed';
import{PI,cos,sin,abs,max,min,hyp,mix,W,wd,inv,add,un,lerp,mt,WHITE,STEEL}from'./lm_londoneye_kit.js?v=2b0547ed';
const GRAN=[150,147,140],CAPS=[168,165,157],IRON=mt([26,27,30],.35),BLUE=mt([26,62,128],.2),TIMB=[96,44,30];
export const LAMPS=[[191.9,-910.7],[193.4,-898.6],[191.7,-871.9],[192.8,-863.6],[194,-854.9],[195.1,-846.7],[203.6,-821.3],[205.2,-809.4],[206.7,-797.4],[208.2,-785.5],[209.7,-773.5],[211.1,-761.6],[212.65,-749.6],[214.3,-737.5],[215.8,-725.4],[217.35,-713.5],[218.9,-701.2],[220.6,-689.3],[222.1,-677.1],[223.7,-666.1],[227.2,-647.7],[230.5,-629.7],[234.5,-611.8],[239.3,-593.7]];
const Q=[[249.3,-560.5],[238.9,-594.4],[230.2,-630.3],[223.4,-666.8],[220.7,-687.5],[212.56,-750.5],[203.3,-822.2],[203,-824],[198,-823.4],[188.4,-894.6],[188.2,-897.7],[193.1,-898.4],[190.47,-919.5]];
export const NORTH=Q.slice(0,5),MID=Q.slice(4,6),SOUTH=Q.slice(5);
const cut=(L,g)=>{const o=[L[0]];for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],l=hyp(b[0]-a[0],b[1]-a[1]),k=max(1,Math.round(l/g));for(let j=1;j<=k;j++)o.push([mix(a[0],b[0],j/k),mix(a[1],b[1],j/k)])}return o};
export function walk(K){const{ctx,B,low}=K,g=(x,y)=>ctx.GH(x,y);
  // level of the paving just inside the wall
  const lev=L=>L.map((p,i)=>{const a=L[max(0,i-1)],b=L[min(L.length-1,i+1)],l=hyp(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];return g(p[0]-n[0]*1.8,p[1]-n[1]*1.8)});
  // ---- wall north of the wheel: low kerb with the railing on it
  const N=cut(NORTH,low?14:6),zn=lev(N);K.at(N[0]).c(GRAN,MAT.GRANITE);B.bake=true;K.ribbon(N,i=>[[.62,-2],[.34,zn[i]-.35],[.34,zn[i]-.2],[.42,zn[i]-.14],[.42,zn[i]+.2],[.36,zn[i]+.26],[-.26,zn[i]+.28],[-.3,zn[i]+.24],[-.3,zn[i]-.5]],{kind:'hero',ends:0});B.bake=false;
  const M=cut(MID,low?16:7),zm=lev(M);K.c(GRAN,MAT.GRANITE);K.ribbon(M,i=>[[.62,-2],[.3,zm[i]-.3],[.3,zm[i]+.02],[-.3,zm[i]+.02],[-.3,zm[i]-.5]],{kind:'hero',ends:0});
  // ---- south: solid parapet with a rounded coping
  const S=cut(SOUTH,low?16:8),zs=lev(S).map(v=>max(4.7,v));K.c(GRAN,MAT.GRANITE);B.bake=true;K.ribbon(S,i=>[[.6,-2],[.3,zs[i]-.3],[.3,zs[i]-.1],[.4,zs[i]-.02],[.4,zs[i]+.1],[.26,zs[i]+.16],[.26,zs[i]+.84],[.36,zs[i]+.9],[.36,zs[i]+1.02],[.24,zs[i]+1.12],[0,zs[i]+1.16],[-.24,zs[i]+1.12],[-.36,zs[i]+1.02],[-.36,zs[i]+.9],[-.26,zs[i]+.84],[-.26,zs[i]-.5]],{kind:'hero',ends:0});B.bake=false;
  for(const L of[NORTH,MID,SOUTH])for(let i=0;i<L.length-1;i++)K.wall(L[i],L[i+1]);
  // ---- lamps; blocks stand across the wall line
  const dirAt=p=>{let b=0,d=1e9;for(let i=0;i<Q.length-1;i++){const a=Q[i],c=Q[i+1],l=hyp(c[0]-a[0],c[1]-a[1]),t=max(0,min(1,((p[0]-a[0])*(c[0]-a[0])+(p[1]-a[1])*(c[1]-a[1]))/l/l)),e=hyp(p[0]-a[0]-(c[0]-a[0])*t,p[1]-a[1]-(c[1]-a[1])*t);if(e<d&&l>2){d=e;b=[(c[0]-a[0])/l,(c[1]-a[1])/l]}}return b};
  const top=LAMPS.map((p,i)=>{const d=dirAt(p),n=[d[1],-d[0]],z=max(4.7,g(p[0]-n[0]*1.9,p[1]-n[1]*1.9)),st=inv(...p)[0],mid=st>-31&&st<31;let h=z+1.13;K.at(p).c(GRAN,MAT.GRANITE);
    if(!mid){B.bake=true;K.block(p,.72,.72,z-.6,z+.2,d);K.block(p,.66,.66,z+.18,h-.2,d,{top:0});K.c(CAPS,MAT.GRANITE);K.block(p,.7,.7,h-.2,h,d,{bot:1});B.bake=false;K.ctx.colliders.push([p[0],p[1],.85])}
    else{h=z+.55;K.block(p,.5,.5,z-.5,h,d);K.ctx.colliders.push([p[0],p[1],.6])}
    lamp(K,p[0],p[1],h,Math.atan2(d[1],d[0]));return[p[0],p[1],h+3.95]});
  // ---- festoon: cable and bulbs from lamp to lamp
  for(let i=0;i<top.length-1;i++){const a=top[i],b=top[i+1],l=hyp(b[0]-a[0],b[1]-a[1]);if(l>21||i<2)continue;const n=low?3:9,sg=.35+l*.03,f=t=>{const p=lerp(a,b,t);p[2]-=sg*4*t*(1-t);return p};K.at(lerp(a,b,.5),'hi').c([30,30,32]);const L=[];for(let j=0;j<=n;j++)L.push(f(j/n));K.sweep(L,.014,low?3:3);K.glow([255,226,176],70);const m=Math.round(l/.9);if(!low)for(let j=1;j<m;j++){const p=f(j/m);p[2]-=.07;oct(K,p,.045,.065)}}
  // ---- railing between the blocks
  const at=(L,Z,s)=>{for(let i=1;i<L.length;i++){const l=hyp(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(s<=l||i===L.length-1){const t=s/l;return[mix(L[i-1][0],L[i][0],t),mix(L[i-1][1],L[i][1],t),mix(Z[i-1],Z[i],t)]}s-=l}};
  {let tot=0;for(let i=1;i<N.length;i++)tot+=hyp(N[i][0]-N[i-1][0],N[i][1]-N[i-1][1]);const stops=[0];for(const p of LAMPS.slice().reverse()){if(p[1]<-688)continue;let b=0,d=9;for(let s=0;s<tot;s+=.1){const q=at(N,zn,s),e=hyp(q[0]-p[0],q[1]-p[1]);if(e<d){d=e;b=s}}stops.push(b)}stops.push(tot);
   for(let k=0;k<stops.length-1;k++){const s0=stops[k]+(k?.72:0),s1=stops[k+1]-(k<stops.length-2?.72:0),l=s1-s0;if(l<1)continue;const nb=Math.round(l/1.95);for(let j=0;j<nb;j++){const a=at(N,zn,s0+l*j/nb),b=at(N,zn,s0+l*(j+1)/nb),u=p=>[p[0],p[1],p[2]+.27],A=u(a),C=u(b),up=(p,h)=>[p[0],p[1],p[2]+h];K.at(A).c(BLUE);K.bar(A,up(A,.86),.07,.045,un([b[0]-a[0],b[1]-a[1],0]),0);if(j===nb-1)K.bar(C,up(C,.86),.07,.045,un([b[0]-a[0],b[1]-a[1],0]),0);K.c(TIMB);if(low)K.bar(up(A,.9),up(C,.9),.11,.08,[0,0,1],0);else K.tube(up(A,.9),up(C,.9),.058,8);K.at(A,'hi').c([226,228,230]);for(const h of[.09,.82])K.bar(up(A,h),up(C,h),.035,.03,[0,0,1],0);K.bars(A,C,.09,.82,[226,228,230])}}}
  // ---- pits round the trees of the walk, gravel in a steel edge
  for(const q of ctx.D.pt.tree){const s=abs(q[0])>1000?.01:1,x=q[0]*s,y=q[1]*s;if(x>263||y<-700||y>-558||x<222)continue;const d=dirAt([x,y]),z=g(x,y)+.035;const kd=ctx.londoneyeWalk?.(x,y);if(kd===false)continue;K.at([x,y]).c([128,112,92],MAT.ASPHALT);K.block([x,y],1.15,1.15,z-.06,z,d);K.c([86,84,80]);if(!low)for(const e of[-1,1])for(const[i,j]of[[1,0],[0,1]]){const n=[d[1],-d[0]],c=[x+(d[0]*i+n[0]*j)*1.17*e,y+(d[1]*i+n[1]*j)*1.17*e];K.block(c,i?.02:1.19,i?1.19:.02,z-.06,z+.012,d)}}
  // ---- tapered granite posts across the walk and along the Eye
  for(const[s0,t0,s1,t1,n]of[[39,18.5,39,29,6],[-35,16,-35,24,5]])for(let i=0;i<n;i++){const p=W(mix(s0,s1,i/(n-1)),mix(t0,t1,i/(n-1)),0),z=g(p[0],p[1]);K.at(p).c(CAPS,MAT.GRANITE);K.turn([p[0],p[1],z-.2],[0,0,1],[[.19,0],[.155,1.05],[.13,1.14],[0,1.17]],10);ctx.colliders.push([p[0],p[1],.22])}
  // ---- banner masts
  const ban=[['COUNTY HALL',[30,46,84]],['SEA LIFE',[0,96,160]],['LONDON EYE',[200,20,100]]];let bi=0;
  for(const[s,t]of[[-126,8],[-106,8],[-86,8],[-62,24],[-46,24]]){const p=W(s,t,0),z=g(p[0],p[1]);if(z<4)continue;const[tx,col]=ban[bi++%3];K.at(p).c(mt([150,154,158],.5));K.tube([p[0],p[1],z-.2],[p[0],p[1],z+7.2],.085,8,.06,2);K.c(STEEL);const d=un(wd(0,1,0)),q=(a,h)=>add([p[0],p[1],z+h],d,a);K.tube(q(0,6.9),q(1.15,6.9),.025,4);K.tube(q(0,3.9),q(1.15,3.9),.025,4);K.c(col);K.both([q(.1,3.95),q(1.1,3.95),q(1.1,6.85),q(.1,6.85)]);for(const e of[-1,1]){const nn=wd(e,0,0),c=add(q(.6,5.4),nn,.012);K.text(tx,c,[0,0,e*1],un([-d[0]*e*e,-d[1],0]),.62,[255,255,255],{w:2.5})}ctx.colliders.push([p[0],p[1],.15])}
  // ---- queue barriers before the boarding hall: steel posts, red tape
  const gate=(s0,s1,t,n)=>{let a=null;for(let i=0;i<=n;i++){const p=W(mix(s0,s1,i/n),t,0);p[2]=g(p[0],p[1]);K.at(p,'hi').c(STEEL);K.turn(p,[0,0,1],[[.17,0],[.17,.02],[.03,.05],[.03,.94],[.04,.95],[.04,1.02],[0,1.03]],8);if(a){K.c([206,70,30]);K.both([[a[0],a[1],a[2]+.9],[p[0],p[1],p[2]+.9],[p[0],p[1],p[2]+.97],[a[0],a[1],a[2]+.97]])}a=p}};
  for(const t of[19.6,21,22.4])gate(-14+(t-19.6),12+(t-19.6),t,low?5:12);
}
function oct(K,p,r,h){const B=K.B,T=[[0,0,1],[1,0,0],[0,1,0],[-1,0,0],[0,-1,0],[0,0,-1]].map(n=>K.v([p[0]+n[0]*r,p[1]+n[1]*r,p[2]+n[2]*h],n));for(let i=1;i<5;i++){const j=i%4+1;B.tri(T[0],T[i],T[j]);B.tri(T[5],T[j],T[i])}}
// Vulliamy's dolphin lamp, 4.9 m over its block: tails up round a leafed shaft, globe in a crowned frame
export function lamp(K,x,y,h,hd){const{low}=K,n=low?5:8,p=[x,y,h],Z=[0,0,1],c=Math.cos(hd),s=Math.sin(hd);K.at(p).c(IRON);
  for(const[a,z0,z1]of low?[[.53,0,.24],[.41,.22,.68]]:[[.56,0,.14],[.49,.14,.26],[.4,.26,.62],[.46,.62,.7]])K.block(p,a,a,h+z0,h+z1,[c,s]);
  K.turn(p,Z,low?[[.4,.66],[.2,.9],[.13,2.0],[.2,2.1],[.1,2.2]]:[[.42,.69],[.36,.78],[.24,.86],[.17,1.0],[.14,1.2],[.13,2.0],[.2,2.1],[.13,2.2]],n);if(low){K.tube([x,y,h+2.2],[x,y,h+3.7],.1,4,.085);K.turn(p,Z,[[.09,3.7],[.2,3.9],[.1,3.94]],4)}else K.turn(p,Z,[[.13,2.2],[.16,2.28],[.1,2.36],[.095,2.75],[.15,2.82],[.09,2.9],[.085,3.25],[.14,3.31],[.08,3.38],[.075,3.66],[.17,3.78],[.2,3.9],[.1,3.94]],low?5:8);
  const m=low?5:10;for(const e of[0,PI]){const P=[],R=[];for(let i=0;i<=m;i++){const t=i/m,a=hd+PI/4+e+t*5,r=.24*Math.pow(1-t,1.5)+.125;P.push([x+cos(a)*r,y+sin(a)*r,h+.86+Math.pow(t,1.1)*1.5]);R.push(t<.12?.12+t*.7:.2-.155*Math.pow((t-.12)/.88,.6))}P.unshift([mix(x,P[0][0],1.35),mix(y,P[0][1],1.35),h+.72]);R.unshift(.05);K.sweep(P,R,low?3:6);
    const q=P[m+1],a=hd+PI/4+e+5;for(const f of[-1,1]){const u=cos(a+f*.9),v=sin(a+f*.9);K.both([[q[0],q[1],q[2]-.04],[q[0]+u*.34,q[1]+v*.34,q[2]+.24],[q[0]+u*.12,q[1]+v*.12,q[2]+.17]])}
    if(!low){for(let i=4;i<m-1;i+=2){const t=P[i],w=R[i],l=hyp(t[0]-x,t[1]-y)||1,ux=(t[0]-x)/l,uy=(t[1]-y)/l;K.face([[t[0]+ux*w*.8,t[1]+uy*w*.8,t[2]-.08],[t[0]+ux*(w+.08),t[1]+uy*(w+.08),t[2]+.07],[t[0]+ux*w*.7,t[1]+uy*w*.7,t[2]+.1]],[-uy,ux,0]);K.face([[t[0]+ux*w*.8,t[1]+uy*w*.8,t[2]-.08],[t[0]+ux*(w+.08),t[1]+uy*(w+.08),t[2]+.07],[t[0]+ux*w*.7,t[1]+uy*w*.7,t[2]+.1]],[uy,-ux,0])}}}
  // globe, ring, ribs, crown
  K.glow([250,244,228],45);K.turn(p,Z,low?[[.1,3.9],[.38,4.17],[.38,4.33],[.12,4.62]]:[[.1,3.9],[.28,3.98],[.38,4.17],[.38,4.33],[.28,4.53],[.1,4.62]],low?6:8);K.c(IRON);if(!low)K.turn(p,Z,[[.38,4.2],[.46,4.21],[.46,4.3],[.38,4.31]],low?6:12);
  if(!low)for(let i=0;i<4;i++){const a=i*PI/2+hd+.4,u=cos(a),v=sin(a),L=[[.16,3.84],[.4,4.1],[.42,4.36],[.25,4.6]].map(([r,z])=>[x+u*r,y+v*r,h+z]);K.sweep(L,.017,3)}
  if(low)K.turn(p,Z,[[.26,4.56],[.12,4.66],[.15,4.8],[0,5.03]],4);else K.turn(p,Z,[[.24,4.56],[.26,4.6],[.12,4.66],[.1,4.74],[.15,4.8],[.06,4.86],[.03,4.9],[.045,4.97],[0,5.03]],low?5:8);
  if(!low){K.c(mt([150,120,60],.5));for(let i=0;i<8;i++){const a=i*PI/4,u=cos(a),v=sin(a);K.both([[x+u*.16-v*.03,y+v*.16+u*.03,h+4.6],[x+u*.16+v*.03,y+v*.16-u*.03,h+4.6],[x+u*.2,y+v*.2,h+4.76]])}}
  K.ctx.glow.push([x,y,h+4.3,.8])}
