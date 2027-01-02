// What makes a London terrace: the sunk area behind black railings with a stone step to the door, an iron balcony along the first floor, and often a white stucco ground storey.
// Nothing here is baked, so it never disturbs a light map. A whole row shares one answer, because rows were built as one.
import{MAT,Frame}from'./builder.js?v=bfe8897f';
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,0x5bd1e995);return((h^h>>>15)>>>0)/4294967296};
// houses that stand shoulder to shoulder in one line, of one kind, are a row
export function rows(D){const H=[],P=new Map(),par=[],find=i=>par[i]===i?i:par[i]=find(par[i]);
  for(const b of D.b){if(b.hero||!'GNV'.includes(b.s))continue;const p=b.p,n=p.length/2;let A=null,C=null;
    // the whole street front, from its first corner to its last
    let k0=-1;for(let i=0;i<n;i++)if(b.e[i]===2&&b.e[(i+n-1)%n]!==2){k0=i;break}if(k0<0)continue;let k=k0,bl=0;for(let m=0;m<n&&b.e[k%n]===2;m++,k++){const a=[p[2*(k%n)]/100,p[2*(k%n)+1]/100],c=[p[2*((k+1)%n)]/100,p[2*((k+1)%n)+1]/100],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(l>bl){bl=l;A=a;C=c}}
    if(!A)continue;const i=H.length;par.push(i);H.push({b:b.i,s:b.s,t:Math.atan2(C[1]-A[1],C[0]-A[0]),A,C});for(const q of[A,C]){const g=Math.round(q[0]/2)+','+Math.round(q[1]/2);P.has(g)?P.get(g).push([i,q]):P.set(g,[[i,q]])}}
  H.forEach((h,i)=>{for(const q of[h.A,h.C]){const X=Math.round(q[0]/2),Y=Math.round(q[1]/2);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const[j,r]of P.get((X+a)+','+(Y+b))||[]){const o=H[j];if(j>=i||o.s!==h.s||Math.hypot(r[0]-q[0],r[1]-q[1])>1.7)continue;if(Math.cos(o.t-h.t)>.9){const u=find(i),v=find(j);if(u!==v)par[Math.max(u,v)]=Math.min(u,v)}}}});
  return new Map(H.map((h,i)=>[h.b,'r'+H[find(i)].b]))}
// before a house is drawn: does its row have a stucco ground storey?
export function rowStyle(ctx,b,st){const k=(ctx.rows??=rows(ctx.D)).get(b.i);if(!k)return;st.row=k;if(b.s==='G'&&!b.sty&&hash(k+'g')<.52){st.gmat=MAT.RUSTIC;st.gcol=[[226,220,206],[232,228,218],[220,212,194]][Math.floor(hash(k+'c')*3)]}}
// which half-metre squares are carriageway
function roadGrid(D){const[x0,y0,x1,y1]=D.box||[0,0,0,0],s=.5,P=40,nx=Math.ceil((x1-x0+2*P)/s),ny=Math.ceil((y1-y0+2*P)/s),G=new Uint8Array(nx*ny),X0=x0-P,Y0=y0-P;
  for(const poly of D.road){const E=[];for(const r of poly)for(let i=0,n=r.length;i<n;i+=2){const j=(i+2)%n;E.push([(r[i]/100-X0)/s,(r[i+1]/100-Y0)/s,(r[j]/100-X0)/s,(r[j+1]/100-Y0)/s])}
    const R=new Map();for(const[ax,ay,bx,by]of E){if(ay===by)continue;const lo=Math.max(0,Math.ceil(Math.min(ay,by)-.5)),hi=Math.min(ny-1,Math.ceil(Math.max(ay,by)-.5)-1);for(let j=lo;j<=hi;j++){const x=ax+(j+.5-ay)/(by-ay)*(bx-ax);let q=R.get(j);if(!q)R.set(j,q=[]);q.push(x)}}
    for(const[j,q]of R){q.sort((a,b)=>a-b);for(let i=0;i+1<q.length;i+=2)G.fill(1,j*nx+Math.max(0,Math.ceil(q[i]-.5)),j*nx+Math.min(nx,Math.ceil(q[i+1]-.5)))}}
  return(x,y)=>{const i=Math.floor((x-X0)/s),j=Math.floor((y-Y0)/s);return i>=0&&j>=0&&i<nx&&j<ny?G[j*nx+i]:0}}
export function terraces(ctx,O){
  const{B,D,GH,colliders}=ctx,road=roadGrid(D),IRON=[24,25,27],fen=[];for(const[,l]of D.fence)for(let i=0;i<l.length-1;i++){const a=l[i],b=l[i+1],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2)||1;for(let k=0;k<=n;k++)fen.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  const FG=new Map();for(const p of fen){const k=(p[0]>>3)+','+(p[1]>>3);FG.has(k)?FG.get(k).push(p):FG.set(k,[p])}
  const fenced=(x,y,r)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const p of FG.get(((x>>3)+i)+','+((y>>3)+j))||[])if(Math.hypot(p[0]-x,p[1]-y)<r)return true;return false};
  const strips=[];B.bake=false;B.emis=0;B.p2=0;B.ao=1;
  // an iron rail between two points of a frontage, standing on h
  const rail=(a,b,h0,h1,ht)=>{const F=new Frame([[a[0],a[1]],[b[0],b[1]]]);if(F.L<.08)return;B.sel(Math.floor(a[0]/160)*160+80,Math.floor(a[1]/160)*160+80,'marks');B.flag=10;B.m=MAT.PLAIN;B.c=IRON;
    for(const g of[1,-1]){const id=[[a,0,0],[b,0,1],[b,ht,1],[a,ht,0]].map(([r,h,k])=>B.v(r[0],r[1],(k?h1:h0)+h,F.nx*g,F.ny*g,0,k?F.L:0,h*1.35/ht,0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}B.flag=0};
  let na=0,nb=0,np=0;
  for(const f of ctx.fr){const{F,h0,st,drs}=f;if(!drs||!st.row||F.curved||F.L<3.6)continue;const L=F.L,c=f.s,k=st.row,at=(s,d)=>F.at(s,d);
    // ---- the area
    const porch=[];area:{
    const pA=c==='N'?.93:c==='G'?.96:c==='V'?.3:0;if(f.shop||!pA||hash(k+'a')>pA)break area;
    let W=99;for(let s=.4;s<L;s+=Math.min(2,Math.max(.8,L/4))){let w=99;for(let d=.5;d<9;d+=.5){const p=at(s,d);if(road(p[0],p[1])){w=d-.25;break}}W=Math.min(W,w)}
    if(W<3.1||W>9)break area;const d=Math.min(1.55,W-1.75);let bad=false;for(let s=0;s<=L;s+=1.5){const p=at(Math.min(s,L),d);if(fenced(p[0],p[1],1.7)||Math.abs(GH(p[0],p[1])-h0)>.75){bad=true;break}}if(bad)break area;
    const cuts=drs.map(([s,w])=>[Math.max(0,s-w/2-.22),Math.min(L,s+w/2+.22)]).sort((a,b)=>a[0]-b[0]),run=[];let u=.06;for(const[a,z]of cuts){if(a-u>.3)run.push([u,a]);u=z}if(L-.06-u>.3)run.push([u,L-.06]);
    const m=at(L/2,0);const G=(s,e)=>{const p=at(s,e);return GH(p[0],p[1])};F.R0=F.R;F.R=null;
    for(const[a,z]of run){const n=Math.ceil((z-a)/5);for(let i=0;i<n;i++){const s=a+(z-a)*i/n,e=a+(z-a)*(i+1)/n,g0=G(s,d),g1=G(e,d),lo=Math.min(g0,g1),hi=Math.max(g0,g1);
        // dark well, stone kerb, railings
        B.sel(m[0],m[1],'base');B.m=MAT.PLAIN;B.c=[19,20,22];const w=[[s,.03],[e,.03],[e,d-.08],[s,d-.08]].map(([x,y])=>{const p=at(x,y);return[p[0],p[1],G(x,y)+.03]}),id=w.map(p=>B.v(p[0],p[1],p[2],0,0,1,p[0],p[1],0,0,.5));B.tri(id[0],id[2],id[1]);B.tri(id[0],id[3],id[2]);
        B.m=MAT.ASHLAR;B.c=[176,170,156];B.box(F,s,e,lo-.1,hi+.13,d-.17,d,'ft');if(!B.low)B.q(F,[s,lo-.1,d-.17],[e,lo-.1,d-.17],[e,hi+.13,d-.17],[s,hi+.13,d-.17],[0,0,-1],'f');
        rail(at(s,d-.085),at(e,d-.085),g0+.1,g1+.1,1.15)}
      for(const s of[a,z]){const g=G(s,d*.5);rail(at(s,.02),at(s,d-.085),g+.1,g+.1,1.15)}const p=at(a,d),q=at(z,d);colliders.push(['w',p[0],p[1],q[0],q[1]])}
    // the step across to the door
    B.sel(m[0],m[1],'base');B.m=MAT.YORK;B.c=[178,172,158];for(const[a,z]of cuts){const g=Math.min(G(a,d),G(z,d));B.box(F,a+.06,z-.06,g-.1,Math.max(h0,g)+.13,-.05,d-.02,'flrt')}
    // a columned porch over the step, the mark of the stucco districts
    if(c==='N'&&f.nf>=2&&hash(k+'p')<.74&&d>1)for(const[a0,z0]of cuts){const a=Math.max(.1,a0-.28),z=Math.min(L-.1,z0+.28),y1=h0+f.gf-.06,y0=y1-.62,D1=d+.12,g=Math.min(G(a,d),G(z,d)),sq=B.low||hash(k+'q')<.3;if(y0-h0<2.3)continue;B.sel(m[0],m[1],'hi');B.m=MAT.STUCCO;B.c=st.trim||st.col.map(v=>Math.min(250,v*1.03));
      B.box(F,a,z,y0,y0+.36,0,D1-.05,'flrb');B.mould(F,a,z,[[D1-.05,y0+.34],[D1+.03,y0+.38],[D1+.06,y0+.5],[D1+.1,y0+.52],[D1+.1,y1],[0,y1]],{m0:0,m1:0});B.box(F,a-.1,z+.1,y1-.14,y1,0,D1+.1,'lrb');
      for(const s of[a+.2,z-.2])if(sq){B.box(F,s-.17,s+.17,g-.1,y0,D1-.42,D1-.08,'flr');B.q(F,[s-.17,g-.1,D1-.42],[s+.17,g-.1,D1-.42],[s+.17,y0,D1-.42],[s-.17,y0,D1-.42],[0,0,-1],'f');if(!B.low){B.box(F,s-.22,s+.22,g-.1,h0+.34,D1-.47,D1-.03,'flrt');B.box(F,s-.22,s+.22,y0-.16,y0,D1-.47,D1-.03,'flrb')}}
        else{B.box(F,s-.24,s+.24,g-.1,h0+.3,D1-.49,D1-.01,'flrt');const p=at(s,D1-.25);B.lathe(p[0],p[1],[[.21,h0+.3],[.22,h0+.36],[.175,h0+.42],[.172,h0+1.3],[.148,y0-.2],[.16,y0-.17],[.2,y0-.1],[.2,y0]],10)}
      const p=at(a,D1+.02),q=at(z,D1+.02),p0=at(a,.02),q0=at(z,.02);rail(p,q,y1,y1,.95);rail(p0,p,y1,y1,.95);rail(q,q0,y1,y1,.95);porch.push([a,z]);np++}
    F.R=F.R0;const A=at(0,0),C=at(L,0);strips.push([A[0],A[1],C[0],C[1],d+.3]);na++}
    // ---- balcony along the first floor
    const pB=c==='N'?.62:c==='G'?.5:0;
    if(pB&&f.nf>=2&&hash(k+'b')<pB&&!st.bayw){const y=h0+f.gf,d=c==='N'?.78:.52,m=at(L/2,0);B.sel(m[0],m[1],'hi');F.R0=F.R;F.R=null;const seg=[];let v=.12;for(const[a,z]of porch){if(a-v>.3)seg.push([v,a]);v=z}if(L-.12-v>.3)seg.push([v,L-.12]);for(const[a,z]of seg){B.sel(m[0],m[1],'hi');B.m=MAT.STUCCO;B.c=c==='N'?st.trim||st.col:[206,200,186];B.box(F,a,z,y-.1,y+.05,-.02,d,'flrtb');
      if(!B.low)for(let n=Math.max(1,Math.round((z-a)/2.6)),j=0;j<=n;j++){const s=a+.1+(z-a-.36)*j/n;B.box(F,s,s+.16,y-.34,y-.1,0,d*.72,'flrb')}
      const p=at(a+.03,d-.05),q=at(z-.03,d-.05),p0=at(a+.03,.02),q0=at(z-.03,.02);rail(p,q,y+.05,y+.05,.92);rail(p0,p,y+.05,y+.05,.92);rail(q,q0,y+.05,y+.05,.92)}F.R=F.R0;nb++}}
  B.flag=0;
  // nobody stands in the well
  const S=new Map(),cell=12;for(const s of strips){const n=Math.ceil(Math.hypot(s[2]-s[0],s[3]-s[1])/6)||1,K=new Set();for(let i=0;i<=n;i++){const x=s[0]+(s[2]-s[0])*i/n,y=s[1]+(s[3]-s[1])*i/n;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)K.add((Math.floor(x/cell)+a)+','+(Math.floor(y/cell)+b))}for(const k of K)S.has(k)?S.get(k).push(s):S.set(k,[s])}
  const inW=q=>(S.get(Math.floor(q[0]/cell)+','+Math.floor(q[1]/cell))||[]).some(([a,b,c,d,w])=>{const u=c-a,v=d-b,t=((q[0]-a)*u+(q[1]-b)*v)/(u*u+v*v);return t>-.02&&t<1.02&&Math.hypot(q[0]-a-u*t,q[1]-b-v*t)<w});
  for(const k in O)if(Array.isArray(O[k])&&!['tree','bus','cab','car','lamp'].includes(k))O[k]=O[k].filter(q=>!inW(q));
  ctx.terr=[na,nb,np]
}
