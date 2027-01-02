import{looks}from'./looks.js?v=9e65f2b7';
import{withKinds}from'./bollards.js?v=9e65f2b7';
import{paveBits}from'./pavebits.js?v=9e65f2b7';
import{gardens}from'./garden.js?v=9e65f2b7';
import{measured,stretches}from'./measured.js?v=9e65f2b7';
import{deck,bridge,bridgeProps}from'./bridge.js?v=9e65f2b7';
import{bikes}from'./cycle.js?v=9e65f2b7';
import{MAT,rng,Builder,Frame}from'./builder.js?v=9e65f2b7';
import{frontsPlan,fronts}from'./fronts.js?v=9e65f2b7';
import{embank,embankGround,embankDeck}from'./embank.js?v=9e65f2b7';
import{lawns}from'./lawns.js?v=9e65f2b7';
import{drink}from'./drink.js?v=9e65f2b7';
import{coutts,couttsPlan}from'./coutts.js?v=9e65f2b7';
import{lamps}from'./lamps.js?v=9e65f2b7';
import{charing}from'./charing.js?v=9e65f2b7';
import{facade,styleOf,glass,cornice,band,pediment}from'./facade.js?v=9e65f2b7';import{rowStyle}from'./terraces.js?v=9e65f2b7';
import{heroes,preHero}from'./heroes.js?v=9e65f2b7';
import{props}from'./props.js?v=9e65f2b7';
import{arch,archPlan}from'./arch.js?v=9e65f2b7';
import{somerset,courtGround,courtSink}from'./somerset.js?v=9e65f2b7';
import{marketGround,marketIn,marketPit}from'./market.js?v=9e65f2b7';
import{rohPlan}from'./roh.js?v=9e65f2b7';
import{savoy,savoyPlan,savoyGround}from'./savoy.js?v=9e65f2b7';
import{places}from'./places.js?v=9e65f2b7';
import{lettering}from'./brands.js?v=9e65f2b7';
import{nash,isNash}from'./nash.js?v=9e65f2b7';
import{rampHole,rampAt,rampNear,rampCut,rampPlan,underpass}from'./underpass.js?v=9e65f2b7';
import{church,isChurch}from'./church.js?v=9e65f2b7';
export function inPoly(p,x,y){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
const un=(a,k=100)=>{const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i]/k,a[i+1]/k]);return r};
const area=p=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j][0]*p[i][1]-p[i][0]*p[j][1];return s/2};
export const BASIN=9.4;
export function heights(D){
  const g=D.hc,f=D.hf,s=(q,x,y,k)=>{const u=Math.max(0,Math.min(q.nx-1.001,(x-q.x0)/q.d)),v=Math.max(0,Math.min(q.ny-1.001,(y-q.y0)/q.d)),i=u|0,j=v|0,a=u-i,b=v-j,o=j*q.nx+i;return((q.v[o]*(1-a)+q.v[o+1]*a)*(1-b)+(q.v[o+q.nx]*(1-a)+q.v[o+q.nx+1]*a)*b)/k};
  const far=(x,y)=>s(f,x,y,10),raw0=(x,y)=>savoyGround(x,y,courtGround(x,y,embankGround(x,y,x>-590&&x<550&&y>-430&&y<390?s(g,x,y,100):far(x,y)))),raw=(x,y)=>marketGround(x,y,raw0(x,y));
  const bs=D.basin,st=D.steps,A=st[1],Bb=st[0]; // steps run from A (top) to B (bottom)
  const dx=Bb[0]-A[0],dy=Bb[1]-A[1],l2=dx*dx+dy*dy;
  const floor=(x,y)=>{const t=Math.min(1,Math.max(0,(-214-y)/26));return BASIN*(1-t)+Math.min(BASIN,raw(x,y))*t};
  const GH=(x,y,e=0)=>{if(x>-440&&x<-318&&y<-150&&y>-248){
      if(inPoly(st,x,y)){const t=Math.min(1,Math.max(0,((x-A[0])*dx+(y-A[1])*dy)/l2));return raw(A[0]-1,A[1]+3)*(1-t)+BASIN*t}
      if(inPoly(bs,x,y))return floor(x,y)}
    const r=rampAt(x,y);if(r!==null)return r;const q=deck(x,y,raw);return q?q.h:embankDeck(x,y)??raw(x,y)};
  return{GH,raw,raw0,far,floor}
}
export function generate(D,triF,opt={}){
  const B=Object.assign(new Builder(),{resK:1,shelves:[]}),{GH:GH0,raw,raw0,floor}=heights(D),MD=(opt.marks||[]).filter(m=>m.deck),GH=(x,y,e=0)=>{for(const m of MD){const h=m.deck(x,y,raw);if(h!=null)return h}return GH0(x,y,e)};B.bakeCol=[];B.low=!!opt.low;const colliders=[],shopEm=[],LT=lettering(),signs=LT.list;
  const ctx={B,D,GH,raw,raw0,floor,triF,signs,colliders,shopEm,un,area,opt,txt:LT.txt,fit:LT.fit,plate:LT.plate,glyph:LT.glyph,logo:LT.logo,fr:[],front:[]};
  const T0=Date.now();
  if(!D.arch){D.arch=1;D.pt.bollard=withKinds(D.pt.bollard,[-560,-400,500,340]);const b=D.b.find(b=>b.i===1661);if(b){b.hero='arch';archPlan(D,b)}savoyPlan(D);rampPlan(D);rohPlan(D);frontsPlan(D);couttsPlan(D);for(const b of D.b)if(b.i===546||b.i===547||b.i===642||b.i===549)b.hero='som';D.fence=D.fence.filter(([,l])=>!l.some(p=>courtSink(...p)));D.mk=D.mk.filter(([,c])=>{const p=un(c);return!p.some(q=>courtSink(...q))});D.road=D.road.filter(r=>!un(r[0]).every(q=>courtSink(...q)))}
  for(const m of opt.marks||[])m.plan?.(ctx);
  for(const b of D.b){if(b.hero&&!preHero(b,un))continue;building(ctx,b)}
  ground(ctx);paveBits(ctx);gardens(ctx);bikes(ctx,D.bike);
  ctx.mark=Object.fromEntries([...B.chunks].map(([k,m])=>[k,m.nv]));
  heroes(ctx);charing(ctx);arch(B,ctx,GH);somerset(B,ctx,GH);savoy(B,ctx,GH);bridge(ctx);underpass(ctx);
  const rp=D.road.map(p=>p.map(q=>un(q)));ctx.inRoad=([x,y])=>rp.some(p=>inPoly(p[0],x,y)&&!p.slice(1).some(h=>inPoly(h,x,y)));places(ctx);
  ctx.inst=props(ctx);ctx.pits?.(ctx.inst.tree);bridgeProps(ctx,ctx.inst);rampPlan(D,ctx.inst);
  fronts(ctx);lamps(ctx);embank(ctx);lawns(ctx);drink(B,ctx);coutts(B,ctx);for(const m of opt.marks||[]){B.tag=127;m.build(ctx);B.tag=0;B.flag=0;B.emis=0;B.p2=0;B.bake=false;B.R=null;B.ao=1}
  return{B,signs,colliders,shopEm,GH,raw,fount:ctx.fount,statues:ctx.statues||[],glow:ctx.glow||[],inst:ctx.inst,ms:Date.now()-T0}
}
function farQuad(B,F,kind,cx,cy,h0,h1,col,fh,bw,seed,style,floors){
  B.sel(cx,cy,kind);const m=B.m,e=B.emis,p=B.p2,f=B.flag,c=B.c;B.m=Math.min(255,Math.round(fh*40));B.emis=Math.min(255,Math.round(bw*40));B.p2=seed&255;B.flag=(Math.min(15,floors)|(style<<4));B.c=col;B.bake=true;
  const br=F.breaks(0,F.L);for(let i=0;i<br.length-1;i++){const P=[[br[i],F.hb],[br[i+1],F.hb],[br[i+1],h1],[br[i],h1]];const id=P.map(q=>{const w=F.at(q[0],0),l=B.lmuv(F.R,q[0],q[1]);return B.v(w[0],w[1],q[1],w[4],w[5],0,q[0],q[1]-h0,l[0],l[1],1)});B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}
  B.bake=false;B.m=m;B.emis=e;B.p2=p;B.flag=f;B.c=c
}
const FST={S:0,T:0,P:0,Q:0,C:0,CB:1,H:0,N:2,V:1,G:1,D:0,M:3,B:4,K:1,L:1,W:0};
function offsetRing(p,d){const n=p.length,o=[];for(let i=0;i<n;i++){
    const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],d0=d[(i+n-1)%n],d1=d[i];
    const e0=[b[0]-a[0],b[1]-a[1]],e1=[c[0]-b[0],c[1]-b[1]],l0=Math.hypot(...e0),l1=Math.hypot(...e1);
    const n0=[e0[1]/l0,-e0[0]/l0],n1=[e1[1]/l1,-e1[0]/l1],x=e0[0]/l0*e1[1]/l1-e0[1]/l0*e1[0]/l1;
    if(Math.abs(x)<.17){const m=(d0+d1)/2;o.push([b[0]+(n0[0]+n1[0])/2*m,b[1]+(n0[1]+n1[1])/2*m]);continue}
    // intersect offset lines
    const p0=[b[0]+n0[0]*d0,b[1]+n0[1]*d0],p1=[b[0]+n1[0]*d1,b[1]+n1[1]*d1],t=((p1[0]-p0[0])*e1[1]/l1-(p1[1]-p0[1])*e1[0]/l1)/x;o.push([p0[0]+e0[0]/l0*t,p0[1]+e0[1]/l0*t])}
  return o}
function okRing(p,q){const A=area(p),a=area(q);if(!(a>A*.3))return false;for(let i=0;i<p.length;i++){const j=(i+1)%p.length,e=[p[j][0]-p[i][0],p[j][1]-p[i][1]],f=[q[j][0]-q[i][0],q[j][1]-q[i][1]];if(e[0]*f[0]+e[1]*f[1]<0)return false;if(Math.hypot(q[i][0]-p[i][0],q[i][1]-p[i][1])>9)return false}return true}
function ringSkirt(B,P,Q,h0,h1,ao=1,one){for(let i=0,n=one?1:P.length;i<n;i++){const j=(i+1)%P.length,a=P[i],b=P[j],c=Q[j],d=Q[i];let ex=b[0]-a[0],ey=b[1]-a[1];const l=Math.hypot(ex,ey);if(l<.02)continue;ex/=l;ey/=l;
    const run=(a[0]+b[0]-c[0]-d[0])/2*ey-(a[1]+b[1]-c[1]-d[1])/2*ex,rise=h1-h0,L=Math.hypot(run,rise)||1,nh=run/L,no=rise/L,nx=ey*no,ny=-ex*no;
    const s=(a[0]*ex+a[1]*ey),u=p=>p[0]*ex+p[1]*ey-s,sky=[1/2048,1/2048];
    const i0=B.v(a[0],a[1],h0,nx,ny,nh,u(a),h0,...sky,ao*.8),i1=B.v(b[0],b[1],h0,nx,ny,nh,u(b),h0,...sky,ao*.8),i2=B.v(c[0],c[1],h1,nx,ny,nh,u(c),h0+L,...sky,ao),i3=B.v(d[0],d[1],h1,nx,ny,nh,u(d),h0+L,...sky,ao);
    B.tri(i0,i1,i2);B.tri(i0,i2,i3)}}
export function pots(B,x,y,h,dx,dy,n,r){for(let i=0;i<n;i++){const t=(i-(n-1)/2)*.42;B.c=[168,98,66];B.m=MAT.PLAIN;if(B.low)B.lathe(x+dx*t,y+dy*t,[[.13,h],[.15,h+.72]],4);else B.lathe(x+dx*t,y+dy*t,[[.13,h],[.12,h+.5+r()*.25],[.15,h+.62],[.15,h+.72],[.09,h+.74]],6)}}
function chimney(B,x,y,dx,dy,h0,h1,L,col,r){
  const F=new Frame([[x-dx*L/2+dy*.38,y-dy*L/2-dx*.38],[x+dx*L/2+dy*.38,y+dy*L/2-dx*.38]]);
  B.m=MAT.BRICK;B.c=col;B.bake=true;B.box(F,0,L,h0,h1,-.76,0,'flrt');B.q(F,[0,h0,-.76],[L,h0,-.76],[L,h1,-.76],[0,h1,-.76],[0,0,-1]);B.bake=false;
  B.box(F,-.07,L+.07,h1-.3,h1-.08,-.83,.07,'flrtb');B.q(F,[-.07,h1-.3,-.83],[L+.07,h1-.3,-.83],[L+.07,h1-.08,-.83],[-.07,h1-.08,-.83],[0,0,-1]);
  pots(B,x,y,h1,dx,dy,Math.min(7,Math.max(2,Math.floor(L/.45))),r)
}
export function building(ctx,b){
  if(isChurch(b)&&church(ctx,b))return;
  if(isNash(b)&&nash(ctx,b))return;
  const{B,GH,triF,un}=ctx,r=rng(b.i+17),p=un(b.p),n=p.length,st=styleOf(b.s,r);if(n<3)return;if(b.rf)st.roof=b.rf;if(b.kc)st.col=b.kc;if(b.sty)Object.assign(st,b.sty);
  const E=[];for(let i=0;i<n;i++){const a=p[i],c=p[(i+1)%n];E.push({a,c,l:Math.hypot(c[0]-a[0],c[1]-a[1]),e:b.e[i]===0&&st.back&&b.h-b.nh[i]>7&&Math.hypot(c[0]-a[0],c[1]-a[1])>5?1:b.e[i],g:GH((a[0]+c[0])/2,(a[1]+c[1])/2),nh:b.nh[i]})}
  const turn=i=>{const e=E[(i+n-1)%n],f=E[i],x=((e.c[0]-e.a[0])*(f.c[1]-f.a[1])-(e.c[1]-e.a[1])*(f.c[0]-f.a[0]))/(e.l*f.l),d=((e.c[0]-e.a[0])*(f.c[0]-f.a[0])+(e.c[1]-e.a[1])*(f.c[1]-f.a[1]))/(e.l*f.l);return Math.atan2(x,d)};
  const rt=E.filter(e=>e.e===2),ref=rt.length?rt:E.filter(e=>e.e===1).length?E.filter(e=>e.e===1):E;
  let gs=0,gl=0;for(const e of ref){gs+=e.g*e.l;gl+=e.l}const hg=gs/gl,top=b.top??hg+b.h;
  // merge edges into frames
  const T=E.map((_,i)=>turn(i)),mer=i=>{const e=E[(i+n-1)%n],f=E[i];if(e.e!==f.e||!f.e)return false;const a=Math.abs(T[i]);return a<.1||(a<.75&&e.l<6.5&&f.l<6.5)};
  let start=0;for(let i=0;i<n;i++)if(!mer(i)){start=i;break}
  const runs=[];for(let k=0;k<n;k++){const i=(start+k)%n;if(k&&mer(i))runs[runs.length-1].push(i);else runs.push([i])}
  let cx=0,cy=0;for(const q of p){cx+=q[0]/n;cy+=q[1]/n}
  if(ctx.inst&&rt.length)rowStyle(ctx,b,st);
  // London brick is sooty: pull mapped and guessed reds and yellows towards grey
  if(b.fm&&!b.hero&&!b.sty&&st.mat===MAT.BRICK){const dull=c=>{const l=c[0]*.35+c[1]*.5+c[2]*.15,k=c[0]>c[1]*1.33?.36:.2;return c.map(v=>(v+(l-v)*k)*.97)},g=st.gcol||st.col;if(g===st.col||st.gmat===MAT.BRICK)st.gcol=st.gcol&&dull(st.gcol);st.col=dull(st.col)}
  const ms=b.fs&&!b.hero&&!b.fx&&!b.top?b.fs:null;if(ms){const q=ms.reduce((a,q)=>q.W*q.q>a.W*a.q?q:a);st.mat={b:MAT.BRICK,p:MAT.BRICK,s:MAT.ASHLAR,t:MAT.ASHLAR,u:MAT.STUCCO,c:MAT.CONCRETE}[q.m]??MAT.PLAIN;if(q.c)st.col=st.gcol=ms.soot?q.c:(ms.forEach(f=>{const d=(c,m)=>{if(!c||m!=='b')return c;const l=c[0]*.35+c[1]*.5+c[2]*.15;return c.map(v=>(v+(l-v)*.32)*.93)};f.c=d(f.c,f.m);f.zo?.forEach(z=>z[5]=d(z[5],z[4]));if(f.gr)f.gr.c=d(f.gr.c,f.gr.m||f.m)}),ms.soot=1,q.c);st.trim=q.tc||(st.mat===MAT.BRICK?[214,206,190]:null);if(q.f)st.frame=q.f;st.fst={b:1,p:1,s:0,t:0,u:2,c:4}[q.m]??3;st.nw=b.i}
  const route=rt.length>0,sg=(b.sg||[]).map(q=>{const x=q[1]/10,y=q[2]/10;let k=-1,bd=1e9;E.forEach((e,i)=>{if(e.e!==2)return;const t=Math.max(0,Math.min(1,((x-e.a[0])*(e.c[0]-e.a[0])+(y-e.a[1])*(e.c[1]-e.a[1]))/(e.l*e.l))),d=Math.hypot(x-e.a[0]-(e.c[0]-e.a[0])*t,y-e.a[1]-(e.c[1]-e.a[1])*t);if(d<bd){bd=d;k=i;q.t=t*e.l}});return{n:q[0],k,t:q.t,c:q[3]}});let ds=[];
  const mans=st.roof==='mansard'||st.roof==='gable';
  // strips of party wall left open where this house steps out past its neighbour or stands over a lower one (tools/strips.py); drawn live, so baked light never depends on them
  if(b.gw&&!b.top){const bk=B.bake,rr=B.R;B.R=null;B.bake=false;B.sel(cx,cy,'base');for(let q=0;q<b.gw.length;q+=4){const k=b.gw[q],e=E[k];if(!e||e.e!==0)continue;const s0=b.gw[q+1]/10,s1=Math.min(e.l,b.gw[q+2]/10),h0=b.gw[q+3]?hg+b.gw[q+3]/10-.6:Math.min(hg,e.g)-1.2,h1=Math.min(Math.max(hg,hg-1+e.nh)+.02,top+(mans?3.1:.9));if(h1-h0<.4||s1-s0<.1)continue;
    const F=new Frame([e.a,e.c]);F.R=null;const near=s1-s0<3&&((s0<.3&&E[(k+n-1)%n].e===2)||(s1>e.l-.3&&E[(k+1)%n].e===2)),face=near||st.inner||st.mat===MAT.BRICK;B.m=face?st.mat:MAT.BRICK;B.c=(near?st.col:face?st.col.map(v=>v*.92):[154,138,112]).map(v=>v*.78);B.panel(F,s0,s1,h0,h1)}B.bake=bk;B.R=rr}
  for(const R of runs){
    const e0=E[R[0]],e1=E[R[R.length-1]],kind=e0.e;
    if(kind===0){for(const i of R){const e=E[i],h0=Math.max(hg,hg-1+e.nh),h1=top+(mans?3.1:.9);if(h1-h0<.4)continue;const F=new Frame([e.a,e.c]);B.sel(cx,cy,'base');B.m=st.inner?st.mat:MAT.BRICK;B.c=st.inner||st.mat===MAT.BRICK?st.col.map(v=>v*.92):[154,138,112];B.bake=true;B.panel(F,0,F.L,h0,h1);B.bake=false;if(e.l>5&&r()<.62&&'VGNST'.includes(b.s))chimney(B,(e.a[0]+e.c[0])/2-F.nx*.4,(e.a[1]+e.c[1])/2-F.ny*.4,F.tx,F.ty,h1-.5,h1+1.5+r()*.8,1.3+r()*1.8,[150,112,80],r)}continue}
    const pts=[e0.a,...R.map(i=>E[i].c)],ip=R[0],im=(R[R.length-1]+1)%n;
    const mk=(i,o)=>E[o].e?Math.max(-1.2,Math.min(1.2,Math.tan(T[i]/2))):0;
    const F=new Frame(pts,mk(ip,(ip+n-1)%n),mk(im,im));
    let g0=1e9,gm=0;for(let s=0;s<=4;s++){const q=F.at(F.L*s/4,.3),h=GH(q[0],q[1]);g0=Math.min(g0,h);gm+=h/5}
    F.hb=g0-.25;const h0=gm,H=top-h0;const mid=F.at(F.L/2,0);
    F.R=B.rect(F.L,top+1.4-F.hb,(kind===2?.62:B.shelves&&(b.low||b.up||b.i>=40000&&b.i<41000)?1.5:1.3)*(B.resK||1));F.R.y0=F.hb;F.R.pts=pts;
    const fl=Math.max(1,b.f),fhh=(H-4.6)/Math.max(1,fl-1);
    const inr=kind===1&&st.inner&&b.fx;farQuad(B,F,kind===2||inr?'lo':'mid',mid[0],mid[1],h0,top+.9,st.col,Math.max(2.4,fhh),st.bw,b.i*13+ip,st.fst??FST[b.s],fl);
    if(inr){B.sel(mid[0],mid[1],'hi');facade(B,F,b,st,{r,H,h0,hb:F.hb,f:fl,seed:b.i*13+ip,shops:[],inner:1,clip:hg+Math.min(...R.map(i=>E[i].nh))-.3,ctx})}
    if(kind===2){B.sel(mid[0],mid[1],'hi');const drs=[];let run=0;const mine=[];for(const i of R){for(const q of sg)if(q.k===i)mine.push({n:q.n,s:run+q.t,c:q.c});run+=E[i].l}const rs=!!b.rs&&R.some(i=>b.rs.includes(i)),shop=F.L>3&&!st.noShop&&(mine.length>0||rs||(!b.fm&&(sg.length>0?F.L<30:r()<.5)));
      const fo={r,H,h0,hb:F.hb,f:fl,seed:b.i*13+ip,shop,shops:mine,fm:rs?3:b.fm,txt:ctx.txt,front:ctx.front,ctx,drs};if(ms)measured(B,F,b,st,fo,stretches(F,ms));else facade(B,F,b,st,fo);ctx.fr.push({F,h0,top,b:b.i,drs:ms?null:drs,s:b.s,nf:fl-1,hs:b.fm===2&&!mine.length&&!rs,shop,gf:fl===1?H:Math.min(st.gf,H*.42),st});
      if(shop)ctx.shopEm.push([pts,h0]);F.st=st}
    ds.push([R,F,kind])
  }
  // a floor, so flying in through a wall never shows the river under the house; drawn live, outside the baked light
  if(!b.top&&!b.inner&&st.roof!=='none'){const bk=B.bake,rr=B.R;B.R=null;B.bake=false;B.sel(cx,cy,'base');B.flag=0;B.m=MAT.PLAIN;B.c=[46,44,42];B.poly(p,[],hg-.04,1,ctx.triF);B.bake=bk;B.R=rr}
  // courtyards and light wells: paved at the height the laser found their floor
  if(b.cf){B.sel(cx,cy,'base');B.bake=true;for(const[h,q]of b.cf){B.m=h>1?MAT.LEAD:MAT.SLABS;B.c=h>1?[112,112,110]:[126,124,118];B.poly(un(q),[],hg+h,1,ctx.triF)}B.bake=false}
  roof(ctx,b,p,E,T,st,top,ds,r,route,cx,cy);if(b.up)raised(ctx,b,hg,top,st,cx,cy)
}
// fly towers, set-back floors and plant rooms, as the roof survey found them
function raised(ctx,b,hg,top,st,cx,cy){
  const{B,un,triF}=ctx,m=st.mat;let k=0;for(const[h,q,o]of b.up){const p=un(q),t=hg+h,hs=(o?.q||[]).map(q=>un(q));let b0=top-.3;
    if(o)b0=Math.max(b0,o.b?hg+o.b-.3:0);else{const[mx,my]=p.reduce((a,v)=>[a[0]+v[0]/p.length,a[1]+v[1]/p.length],[0,0]);for(const[g,w]of b.up)if(g<h-1&&inPoly(un(w),mx,my))b0=Math.max(b0,hg+g-.3)}
    const col=st.col.map(v=>v*(m===MAT.BRICK?.95:.93)),rise=t+.5-b0,R=[p,...hs];B.sel(cx,cy,'base');B.bake=true;B.m=m;B.c=col;
    // long tall sides are floors with windows
    for(const p of R)for(let i=0,N=p.length;i<N;i++){const a=p[i],c=p[(i+1)%N],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(l<.05)continue;if(B.shelves&&rise>2.9&&l>3.4&&st.bw){const F=new Frame([a,c]);F.hb=b0;F.R=B.rect(l,rise,1.4*(B.resK||1));F.R.y0=b0;F.R.pts=[a,c];const nf=Math.max(1,Math.round((t-b0)/3.3)),M=F.at(l/2,0);farQuad(B,F,'mid',M[0],M[1],b0,t+.5,col,Math.max(2.4,(t-b0)/nf),st.bw,b.i*13+i,FST[b.s],nf);B.sel(cx,cy,'base');B.bake=true;B.m=m;B.c=col}else ringSkirt(B,[a,c],[a,c],b0,t+.5,1,1)}
    const I=R.map(p=>offsetRing(p,p.map(()=>-.35))),ok=okRing(p,I[0]);B.m=MAT.STUCCO;B.c=st.trim||st.col;if(ok)R.forEach((p,j)=>ringSkirt(B,p,I[j],t+.5,t+.52));
    B.m=MAT.LEAD;B.c=[[120,118,114],[128,128,126],[110,112,114]][k++%3];B.poly(ok?I[0]:p,ok?I.slice(1):hs,t+(ok?.3:.5),1,triF);if(ok&&b.fm&&!b.hero&&!st.noPlant)(ctx.roofs??=[]).push({p:I[0],h:t+.3,i:b.i+k*.37,s:b.s,up:b.up.filter(v=>v[0]>h+1).map(v=>un(v[1])).concat(hs)});B.bake=false}
}
function roof(ctx,b,p,E,T,st,top,ds,r,route,cx,cy){
  const{B,triF}=ctx,n=p.length;B.sel(cx,cy,'base');B.bake=true;
  const D=v=>E.map(e=>e.e?-v:0),top3=(h,q)=>{if(b.fm&&!b.hero&&!st.noPlant)(ctx.roofs??=[]).push({p:q,h,i:b.i,s:b.s,up:b.up?.map(u=>ctx.un(u[1]))})};let done=false;if(st.roof==='none'){B.bake=false;return}
  if((st.roof==='mansard'||st.roof==='gable')&&n<60)for(const k of[1,.6]){
    const a=offsetRing(p,D(.42)),q=offsetRing(p,D(.42+1.25*k)),z=offsetRing(p,D(.42+3.2*k));
    if(okRing(p,a)&&okRing(p,q)&&okRing(p,z)){
      B.m=MAT.SLATE;B.c=pick(r,[[92,98,108],[94,98,105],[100,102,106]]);ringSkirt(B,p,a,top+.02,top+.05,.6);ringSkirt(B,a,q,top+.05,top+2.75);B.m=MAT.LEAD;B.c=b.fm?[[108,112,116],[116,116,112],[98,101,104],[126,124,118]][(b.i*7>>1)&3]:[108,112,116];ringSkirt(B,q,z,top+2.75,top+3.2);if(b.fm&&!b.hero){const e=E.reduce((a,b)=>b.l>a.l?b:a);B.flag=3;B.p2=b.i&255;B.poly(z,[],top+3.2,1,triF,{rot:[(e.c[0]-e.a[0])/e.l,(e.c[1]-e.a[1])/e.l]});B.flag=0;B.p2=0;top3(top+3.2,z)}else B.poly(z,[],top+3.2,1,triF);
      done=true;B.bake=false;
      if(st.dorm)for(const[R,F,kind]of ds){if(kind!==2||F.L<3.2||F.curved&&F.L<9)continue;B.sel(F.at(F.L/2,0)[0],F.at(F.L/2,0)[1],'hi');if(F.dx){for(const[c,hw]of F.dx)dormer(B,F,c,hw,top,st,b.i);continue}const nb=Math.max(1,Math.round((F.L-1.4)/st.bw)),w=(F.L-1.4)/nb;
        for(let j=0;j<nb;j++){if(nb>3&&(j&1)&&b.i%3===0)continue;const c=.7+(j+.5)*w;if(st.roof==='gable'&&nb>1&&j===nb>>1){gable(B,F,c,Math.min(4.6,w*1.5),top,st,b.i+j);continue}
          const hw=Math.min(.78,w*.3),y0=top+.75,y1=top+2.35;B.m=MAT.PLAIN;B.c=st.frame[0]>150?[226,222,212]:[70,74,76];
          B.box(F,c-hw-.12,c-hw,y0-.25,y1,-2.1,-.62,'flr');B.box(F,c+hw,c+hw+.12,y0-.25,y1,-2.1,-.62,'flr');B.box(F,c-hw,c+hw,y0-.25,y0,-1.2,-.6,'ft');
          glass(B,F,c-hw,c+hw,y0,y1,-.72,st.bars,(b.i*5+j*11)&255,st.frame);B.m=MAT.LEAD;B.c=[126,132,138];
          if(b.i%2)B.box(F,c-hw-.22,c+hw+.22,y1,y1+.16,-2.3,-.5,'flrtb');else pediment(B,F,c-hw-.22,c+hw+.22,y1,.2,-.72,b.i%4===0,.42),B.box(F,c-hw-.16,c+hw+.16,y1,y1+.2,-2.4,-.72,'lrt')}}
      break}}
  if(!done){B.m=MAT.LEAD;B.c=pick(r,[[120,118,114],[104,104,106],[136,132,124]]);B.sel(cx,cy,'base');B.bake=true;const ho=[];{const e=E.reduce((a,b)=>b.l>a.l?b:a);B.flag=3;B.p2=b.i&255;B.poly(p,ho,top-.25,1,triF,{rot:[(e.c[0]-e.a[0])/e.l,(e.c[1]-e.a[1])/e.l]});B.flag=0;B.p2=0}B.bake=false;
    const A=area(p);if(st.roof==='step'||st.roof==='plant'||A>300){let up=false;const q=offsetRing(p,D(3.4)),q2=offsetRing(p,E.map(e=>e.e?-3.4:-.5));if(st.roof!=='flat'&&okRing(p,q)&&!b.up){up=true;B.m=st.roof==='step'?st.mat:MAT.PLAIN;B.c=st.roof==='step'?st.col:[128,130,130];B.bake=true;ringSkirt(B,q,q,top-.25,top+3.1);B.m=MAT.LEAD;B.c=[118,118,116];B.poly(q,[],top+3.1,1,triF);B.bake=false}
      // plant
      if(!up)top3(top-.25,p);const nP=b.fm||b.up||st.noPlant?0:Math.min(7,Math.floor(A/220)+1);for(let i=0;i<nP;i++){const k=Math.floor(r()*n),t=r()*.6+.1,x=p[k][0]*(1-t)*.6+cx*(t+(1-t)*.4),y=p[k][1]*(1-t)*.6+cy*(t+(1-t)*.4);const e=E[0],dx=(e.c[0]-e.a[0])/e.l,dy=(e.c[1]-e.a[1])/e.l,s=1+r()*2.2,F=new Frame([[x-dx*s,y-dy*s],[x+dx*s,y+dy*s]]);B.m=MAT.PLAIN;B.c=pick(r,[[150,152,150],[120,124,126],[172,170,164]]);const h=top+(up?3.1:-.3),H=1.2+r()*1.8,d=1+r()*2;B.box(F,0,2*s,h-.5,h+H,-d,0,'flrt');B.q(F,[0,h-.5,-d],[2*s,h-.5,-d],[2*s,h+H,-d],[0,h+H,-d],[0,0,-1])}}}
  B.bake=false
}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
function dormer(B,F,c,hw,top,st,i){const y0=top+.75,y1=top+2.35;B.m=MAT.PLAIN;B.c=st.frame[0]>150?[226,222,212]:[70,74,76];B.box(F,c-hw-.12,c-hw,y0-.25,y1,-2.1,-.62,'flr');B.box(F,c+hw,c+hw+.12,y0-.25,y1,-2.1,-.62,'flr');B.box(F,c-hw,c+hw,y0-.25,y0,-1.2,-.6,'ft');glass(B,F,c-hw,c+hw,y0,y1,-.72,st.bars,(i*5)&255,st.frame);B.m=MAT.LEAD;B.c=[126,132,138];B.box(F,c-hw-.22,c+hw+.22,y1,y1+.16,-2.3,-.5,'flrtb')}
function gable(B,F,c,w,top,st,seed){
  const a=c-w/2,z=c+w/2,h=top+2.1,ap=top+4.9;B.m=st.mat;B.c=st.col;const pts=[[a,top],[z,top],[z,h],[c+w*.3,h+.55],[c+w*.27,h+1.2],[c+w*.1,ap-.4],[c+w*.07,ap],[c-w*.07,ap],[c-w*.1,ap-.4],[c-w*.27,h+1.2],[c-w*.3,h+.55],[a,h]];
  const o=B.fv(F,c,h,.03,0,0,1,c,h,1),id=pts.map(p=>B.fv(F,p[0],p[1],.03,0,0,1,p[0],p[1],1));for(let i=0;i<id.length;i++)B.tri(o,id[i],id[(i+1)%id.length]);
  B.m=MAT.STUCCO;B.c=st.trim||[214,206,190];for(let i=1;i<pts.length-1;i++){const p=pts[i],q=pts[i+1],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);B.q(F,[p[0],p[1],.14],[q[0],q[1],.14],[q[0],q[1],-.4],[p[0],p[1],-.4],[dy/l,-dx/l,0],'t');B.q(F,[p[0],p[1],.14],[q[0],q[1],.14],[q[0]+dy/l*-.16,q[1]+dx/l*.16,.14],[p[0]+dy/l*-.16,p[1]+dx/l*.16,.14],[0,0,1])}
  B.box(F,c-.75,c+.75,top+.72,top+.86,.03,.2,'flrtb');glass(B,F,c-.62,c+.62,top+.86,h+.45,.05,0,seed,st.frame,{arch:.62});
  B.m=MAT.SLATE;B.c=[92,98,108];B.q(F,[a,h-.1,0],[c,ap-.6,0],[c,ap-.6,-4],[a,h-.1,-4],[-.7,.7,0],'t');B.q(F,[z,h-.1,0],[c,ap-.6,0],[c,ap-.6,-4],[z,h-.1,-4],[.7,.7,0],'t');
  B.m=st.mat;B.c=st.col;B.q(F,[a,top,0],[a,h,0],[a,h,-3],[a,top,-3],[-1,0,0],'s');B.q(F,[z,top,0],[z,h,0],[z,h,-3],[z,top,-3],[1,0,0],'s')
}
// ---------------------------------------------------------------- ground
const LOWT={1:1,7:1,11:1,12:1,13:1}; // the kinds of ground that lie a kerb lower than the pavement
export function ground(ctx){
  const{B,D,GH,un,area}=ctx,g=D.g,V=g.v,I=g.i,GM=[MAT.YORK,MAT.ASPHALT,MAT.SETT,MAT.GRANITE,MAT.GRASS,MAT.GRANITE,MAT.ASPHALT,MAT.ASPHALT,MAT.GRASS,MAT.ASPHALT,MAT.ASPHALT,MAT.ASPHALT,MAT.SETT,MAT.BLOCK,MAT.SLABS],GC=[[145,137,126],[97,96,95],[112,106,100],[160,157,150],[74,92,44],[156,153,147],[214,190,150],[94,98,105],[96,74,48],[150,142,128],[92,84,74],[126,92,83],[122,116,106],[132,134,137],[104,108,113]];
  // how light and how warm each street's paving is, off the street photographs
  const TN=D.tn,tone=(x,y)=>{if(!TN)return GC[0];const[x0,y0,S,nx,ny,t]=TN,u=Math.max(0,Math.min(nx-1.001,(x-x0)/S)),v=Math.max(0,Math.min(ny-1.001,(y-y0)/S)),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,
    g=o=>{const f=(p,q)=>t.charCodeAt((q*nx+p)*2+o)-65;return((f(i,j)*(1-a)+f(i+1,j)*a)*(1-b)+(f(i,j+1)*(1-a)+f(i+1,j+1)*a)*b)/30-1},l=Math.exp(g(0)*.125),w=Math.exp(g(1)*.02);return[GC[0][0]*l*w,GC[0][1]*l,GC[0][2]*l/w]};
  B.flag=1;B.ao=1;const map=new Map(),ez=1/50;
  // the ground opens over the market's sunken courtyards
  const cut=(q,id,n)=>{if(!marketPit(...q[0],...q[1],...q[2]))return B.tri(...id);if(!n)return;const m=[[0,1],[1,2],[2,0]].map(([a,b])=>[(q[a][0]+q[b][0])/2,(q[a][1]+q[b][1])/2]),v=m.map(p=>B.v(p[0],p[1],ctx.raw0(...p)-.3,0,0,1,p[0],p[1],0,0,1));for(const[a,b,c]of[[0,3,5],[3,1,4],[5,4,2],[3,4,5]]){const Q=[...q,...m],J=[...id,...v];cut([Q[a],Q[b],Q[c]],[J[a],J[b],J[c]],n-1)}};
  for(let i=0;i<I.length;i+=3){
    const x=V[I[i]*3]/100,y=V[I[i]*3+1]/100;B.sel(Math.floor(x/160)*160+80,Math.floor(y/160)*160+80,'ground');const id=[];
    B.bake=true;
    for(let k=0;k<3;k++){const v=I[i+k],key=B.M.key+v;let q=map.get(key);if(q===undefined){const X=V[v*3]/100,Y=V[v*3+1]/100,m=V[v*3+2];B.m=GM[m];B.c=m?GC[m]:tone(X,Y);
        const cxm=(V[I[i]*3]+V[I[i+1]*3]+V[I[i+2]*3])/300,cym=(V[I[i]*3+1]+V[I[i+1]*3+1]+V[I[i+2]*3+1])/300;
        const inB=m===5,h=courtSink(X,Y)?8.2:(inB?ctx.floor(X,Y):ctx.raw0(X,Y))-(LOWT[m]?.11:marketIn(X,Y,5)?.3:0);q=B.v(X,Y,h,0,0,1,X,Y,0,0,1);map.set(key,q)}id.push(q)}
    const q=[0,1,2].map(k=>[V[I[i+k]*3]/100,V[I[i+k]*3+1]/100]);if(ctx.ramps?.near(q)){const P=ctx.ramps.cut(q);if(P.length!==1||P[0]!==q){B.sel(Math.floor(x/160)*160+80,Math.floor(y/160)*160+80,'ground');const ty=V[I[i]*3+2],dz=LOWT[ty]?.11:0;B.m=GM[ty];B.c=GC[ty];for(const p of P){const v=p.map(a=>B.v(a[0],a[1],ctx.raw0(...a)-dz,0,0,1,a[0],a[1],0,0,1));for(let j=2;j<v.length;j++)B.tri(v[0],v[j-1],v[j])}continue}}
    if(marketPit(...q[0],...q[1],...q[2])){cut(q,id,4);continue}
    if(rampNear(q)){const k=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0]),P=rampCut(q);if(P.length!==1||P[0].length!==3||P[0].some((p,i)=>p!==q[i])){const ty=V[I[i]*3+2],dz=LOWT[ty]?.11:0;B.m=GM[ty];B.c=GC[ty];for(const p of P){const v=p.map(a=>B.v(a[0],a[1],ctx.raw0(...a)-dz,0,0,1,a[0],a[1],0,0,1));for(let j=2;j<v.length;j++)B.tri(v[0],v[j-1],v[j])}continue}}
    B.tri(id[0],id[1],id[2])}
  B.bake=false;
  // kerbs
  const flat=(a,b,nx,ny,d0,d1,h0,h1,nn)=>{ // strip along edge between offsets
    const P=[[a,d0,h0],[b,d0,h0],[b,d1,h1],[a,d1,h1]].map(([p,d,h])=>{const x=p[0]+nx*d,y=p[1]+ny*d;return B.v(x,y,ctx.raw(p[0],p[1])+h,nn[0],nn[1],nn[2],p[0]*-ny+p[1]*nx,d+h+.16,0,0,1)});
    B.tri(P[0],P[1],P[2]);B.tri(P[0],P[2],P[3])};
  // (none where the road only runs on into the next piece of the city)
  const bx=D.box||[-560,-400,500,340],onEdge=(a,b)=>[0,1].some(k=>[bx[k],bx[k+2]].some(v=>Math.abs(a[k]-v)<.04&&Math.abs(b[k]-v)<.04));
  for(const poly of D.road)poly.forEach((r,k)=>{let p=un(r);p.pop();const A=area(p);if((A>0)!==(k===0))p.reverse();
    for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.03||onEdge(a,b)||ctx.ramps?.hole((a[0]+b[0])/2,(a[1]+b[1])/2)||rampHole((a[0]+b[0])/2,(a[1]+b[1])/2))continue;const nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L,m=Math.max(1,Math.ceil(L/10));
      for(let s=0;s<m;s++){const q=[a[0]+(b[0]-a[0])*s/m,a[1]+(b[1]-a[1])*s/m],w=[a[0]+(b[0]-a[0])*(s+1)/m,a[1]+(b[1]-a[1])*(s+1)/m];B.sel(q[0],q[1],'ground');B.sel(Math.floor(q[0]/160)*160+80,Math.floor(q[1]/160)*160+80,'ground');B.m=MAT.GRANITE;B.c=[140,137,134];B.flag=22;
        flat(q,w,nx,ny,0,0,-.13,.012,[-nx,-ny,0]);flat(q,w,nx,ny,0,.3,.012,.008,[0,0,1]);B.flag=1}}});
  // markings
  for(const[t,c]of looks(D)){const p=un(c);const w=[.075,.1,.16,.26,.075,.08,.22,.1,.15,.25,1.4,1.4,1.4,1.4,.075,.13,.15,.1,.15,.2,.3,.1,.07,.2,.07,.085,.065][t],on=[1e9,2,.2,1e9,1e9,.9,.4,4,1e9,1e9,1e9,1e9,1e9,1e9,.6,1e9,1,1e9,1e9,1e9,1e9,1e9,1e9,1e9,1e9,1e9,1e9][t],off=[0,4,.22,0,0,1.6,.4,2,0,0,0,0,0,0,.6,0,1,0,0,0,0,0,0,0,0,0,0][t],up=t===25?.012:t>9&&t<14?-.104:-.095;B.m=MAT.PLAIN;B.c=t===0||(t>14&&t<17||t>22&&t<26)?[204,172,92]:t===4?[168,34,30]:t>9&&t<14?[[64,96,70],[58,92,132],[128,62,52],[164,146,108]][t-10]:[214,214,206];let acc=0;
    for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.02)continue;const dx=(b[0]-a[0])/L,dy=(b[1]-a[1])/L,jn=(o,q,e)=>{if(!o||!q||on<1e8||t>9&&t<14)return 0;const l=Math.hypot(q[0]-o[0],q[1]-o[1])||1,c=Math.max(-.2,(q[0]-o[0])/l*dx+(q[1]-o[1])/l*dy);return c>.9999?0:w/2*Math.sqrt((1-c)/(1+c))},E0=jn(p[i-1],a),E1=jn(b,p[i+2]);let s=0;
      while(s<L){let ph=on>1e8?0:acc%(on+off),run=on>1e8?Math.min(6,L-s):ph<on?Math.min(on-ph,L-s):Math.min(on+off-ph,L-s);if(run<1e-4)run=1e-3;
        if(on>1e8||ph<on){const e0=s<1e-6?E0:0,e1=s+run>L-1e-6?E1:0,x0=a[0]+dx*(s-e0),y0=a[1]+dy*(s-e0),x1=a[0]+dx*(s+run+e1),y1=a[1]+dy*(s+run+e1);B.sel(Math.floor(x0/160)*160+80,Math.floor(y0/160)*160+80,'marks');
          const P=[[x0+dy*w/2,y0-dx*w/2],[x1+dy*w/2,y1-dx*w/2],[x1-dy*w/2,y1+dx*w/2],[x0-dy*w/2,y0+dx*w/2]].map(p=>B.v(p[0],p[1],ctx.raw(p[0],p[1])+up,0,0,1,p[0],p[1],0,0,1));B.tri(P[0],P[1],P[2]);B.tri(P[0],P[2],P[3])}
        s+=run;acc+=run}}}
  // arrows, studs and bars, and the iron covers in the road and the pavement, each where the photographs show it
  B.flag=1;for(const[k,z,c]of D.pp||[]){B.m=k?MAT.METAL:MAT.PLAIN;B.c=k===1?[102,92,82]:k===2?[60,58,57]:[214,214,206];const up=z?.014:-.096;B.sel(Math.floor(c[0]/16000)*160+80,Math.floor(c[1]/16000)*160+80,'marks');const V=[];for(let i=0;i<c.length;i+=2){const x=c[i]/100,y=c[i+1]/100;V.push(B.v(x,y,ctx.raw(x,y)+up,0,0,1,x,y,0,0,1))}for(let i=1;i<V.length-1;i++)B.tri(V[0],V[i],V[i+1])}B.flag=0;
  // railings and garden walls along the surveyed fence lines
  const mb=D.b.find(b=>b.hero==='market'),mkp=mb&&un(mb.p);for(const[t,l]of D.fence)if(t<3&&Math.hypot(l[0][0]-392,l[0][1]-262)>34)if(!t||l.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-l[i][0],p[1]-l[i][1]),0)>5)for(let i=0;i<l.length-1;i++){const a=l[i],b=l[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.2)continue;const m=Math.ceil(L/8);for(let s=0;s<m;s++){const p=u=>[a[0]+(b[0]-a[0])*u/m,a[1]+(b[1]-a[1])*u/m],q=p(s),w=p(s+1);const c0=(q[0]+w[0])/2,c1=(q[1]+w[1])/2;if(inPoly(D.basin,c0,c1)||mkp&&inPoly(mkp,c0,c1))continue;
      // oak posts with a rail, where the market's service yard meets the street
      if(!t&&Math.hypot(c0+24.7,c1-186)<14){const n=Math.max(1,Math.round(L/m/1.75));B.flag=0;B.m=MAT.PLAIN;B.c=[66,52,40];for(let k=0;k<n;k++){const r=[q[0]+(w[0]-q[0])*k/n,q[1]+(w[1]-q[1])*k/n],e=[(w[0]-q[0])/n,(w[1]-q[1])/n],f=new Frame([r,[r[0]+e[0],r[1]+e[1]]]),z=ctx.raw(...r);f.R=null;B.sel(r[0],r[1],'base');B.box(f,0,.2,z-.2,z+1.08,-.1,.1,'flrt');B.q(f,[0,z-.2,-.1],[.2,z-.2,-.1],[.2,z+1.08,-.1],[0,z+1.08,-.1],[0,0,-1]);if(k%4!==2){B.box(f,.2,f.L,z+.52,z+.66,-.05,.05,'ftb');B.q(f,[.2,z+.52,-.05],[f.L,z+.52,-.05],[f.L,z+.66,-.05],[.2,z+.66,-.05],[0,0,-1])}}continue}
      const F=new Frame([q,w]),h0=Math.min(ctx.raw(...q),ctx.raw(...w)),H=t?1.0:1.35;if(t){B.sel(q[0],q[1],'base');B.flag=5;B.m=MAT.ASHLAR;B.c=[178,170,154];B.box(F,0,F.L,h0-.2,h0+H,-.18,.18,'flrt');B.q(F,[0,h0-.2,-.18],[F.L,h0-.2,-.18],[F.L,h0+H,-.18],[0,h0+H,-.18],[0,0,-1])}
      else{B.sel(Math.floor(q[0]/160)*160+80,Math.floor(q[1]/160)*160+80,'marks');B.flag=10;B.m=MAT.PLAIN;B.c=[34,36,38];for(const g of[1,-1]){const id=[[q,0],[w,0],[w,H],[q,H]].map(([r,h],k)=>B.v(r[0],r[1],h0-.05+h,F.nx*g,F.ny*g,0,(k===1||k===2?F.L:0)+s*7.7,h,0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}}}}
  B.flag=0
}
