// Fronts built from measurements taken off square-on photographs (tools/fronts.py writes b.fs): every storey, window, bay, balcony, cornice, gable and shopfront stands where it was read.
// A measured front: w ends [x,y,x,y] on the map (dm), W its width, then heights in metres above the pavement. Stretches of wall nobody photographed carry on the same rhythm.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{glass,reveal,archFill,cornice,band,pediment,balustrade,pilaster,column,sign}from'./facade.js?v=9e65f2b7';
import{brand,putMark,wide}from'./brands.js?v=9e65f2b7';
const PL=MAT.PLAIN,IRON=[30,32,34],fr=(c,k)=>c.map(v=>Math.min(255,v*k)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const MT={b:MAT.BRICK,s:MAT.ASHLAR,u:MAT.STUCCO,p:MAT.BRICK,t:MAT.ASHLAR,l:PL,c:MAT.CONCRETE,m:PL,g:PL};
const BARS=[3,0,1,3,3];
// which measured stretches lie on this run of wall
export function stretches(F,fs,L=F.L){const out=[];for(const q of fs){if(!q.w)continue;const P=(x,y)=>{let bd=1e9,R=null;for(let i=0;i<F.p.length-1;i++){const a=F.p[i],l=F.S[i+1]-F.S[i],n=F.n[i],t=clamp((x-a[0])*n[0]+(y-a[1])*n[1],0,l),d=Math.hypot(a[0]+n[0]*t-x,a[1]+n[1]*t-y);if(d<bd){bd=d;R=F.S[i]+t}}return[R,bd]};
    const[x0,y0,x1,y1]=q.w.map(v=>v/10),[a,da]=P(x0,y0),[z,dz]=P(x1,y1),[m,dm]=P((x0+x1)/2,(y0+y1)/2);if(dm>3.2||z-a<Math.min(1.2,q.W*.3))continue;
    // the wall must run the same way as the one photographed
    const n=F.n[Math.max(0,F.S.findIndex(s=>s>m)-1)]||F.n[0],l=Math.hypot(x1-x0,y1-y0)||1;if(((x1-x0)*n[0]+(y1-y0)*n[1])/l<.8)continue;
    out.push({s0:a,s1:z,q})}
  // the same wall measured twice: keep the better reading
  out.sort((a,b)=>(b.s1-b.s0)*b.q.q-(a.s1-a.s0)*a.q.q);for(let i=0;i<out.length;i++)for(let j=out.length-1;j>i;j--){const o=Math.min(out[i].s1,out[j].s1)-Math.max(out[i].s0,out[j].s0);if(o>.3*(out[j].s1-out[j].s0))out.splice(j,1)}
  out.sort((a,b)=>a.s0-b.s0);for(let i=1;i<out.length;i++)if(out[i].s0<out[i-1].s1){const m=(out[i].s0+out[i-1].s1)/2;out[i].s0=out[i-1].s1=m}
  return out.filter(o=>o.s1-o.s0>.8)}
const pitch=x=>{if(x.length<2)return 0;const d=[];for(let i=1;i<x.length;i++)d.push(x[i]-x[i-1]);d.sort((a,b)=>a-b);return d[d.length>>1]};
// the same rhythm for a wall without a photograph: windows at the measured spacing, doors and shop windows left out
function echo(q,g){const st=(q.st||[]).map(s=>{const p=Math.max(1.2,Math.min(pitch(s.x)||2.8,7)),n=Math.max(1,Math.floor((g-.5)/p)),v=s.w.map(v=>v||1).sort((a,b)=>a-b),w=Math.min(v.length?v[v.length>>1]:1.1,p*.9);return{...s,x:[...Array(n)].map((_,i)=>g/2+(i-(n-1)/2)*p),w:[w]}});
  const o0=(q.gr?.o||[]).find(o=>o[2]==='w'||o[2]==='a'),p=st[0]?Math.max(1.2,pitch(st[0].x)||2.8):2.8,n=Math.max(1,Math.floor((g-.5)/p)),gh=q.gr?.h||4,o=[];for(let i=0;i<n;i++){const c=g/2+(i-(n-1)/2)*p,w=o0?Math.min(o0[1]-o0[0],p*.8):Math.min(1.2,p*.5);o.push([c-w/2,c+w/2,o0?o0[2]:'w',o0?o0[3]:1,o0?o0[4]:Math.min(gh-.5,2.9)])}
  // a painted shopfront keeps to the front it was seen on; round the corner the plain wall comes down to the pavement
  const gc=q.gr?.c,sf=q.c&&(q.gr?.o||[]).some(o=>o[2]==='s')&&(q.gr?.m==='p'||gc&&gc[0]+gc[1]+gc[2]<480);
  return{...q,W:g,st,gr:{h:gh,...(sf?{m:q.m,c:q.c}:{m:q.gr?.m,c:q.gr?.c,ru:q.gr?.ru}),o},by:0,ba:0,ga:0,pi:q.pi?.map(r=>[...r.slice(0,4),(k=>[...Array(k+1)].map((_,i)=>r[2]/2+.05+(g-r[2]-.1)*i/k))(Math.max(1,Math.round(g/Math.max(2,pitch(r[4])||4))))]),eco:1}}
// a second wall material (brick above, stone below; a rendered bay on a brick house): parts of a panel take the colour of the zone they lie in
let ZO=null;
function pan(B,F,s0,s1,h0,h1,d=0,k=0){if(s1-s0<.01||h1-h0<.01)return;if(!ZO)return B.panel(F,s0,s1,h0,h1,d);
  for(;k<ZO.length;k++){const[a,z,y0,y1,m,c]=ZO[k],x0=Math.max(s0,a),x1=Math.min(s1,z),v0=Math.max(h0,y0),v1=Math.min(h1,y1);if(x1-x0<.05||v1-v0<.05)continue;
    pan(B,F,s0,x0,h0,h1,d,k+1);pan(B,F,x1,s1,h0,h1,d,k+1);pan(B,F,x0,x1,h0,v0,d,k+1);pan(B,F,x0,x1,v1,h1,d,k+1);const M=B.m,C=B.c;B.m=m;B.c=c;B.panel(F,x0,x1,v0,v1,d);B.m=M;B.c=C;return}
  B.panel(F,s0,s1,h0,h1,d)}
// open places in a wall: panels round them, one column at a time. O: [x0,x1,y0,y1,arch rise] sorted
function around(B,F,a,b,y0,y1,O,d=0){let c=a;const P=(s0,s1,h0,h1)=>pan(B,F,s0,s1,h0,h1,d);
  // a row of equal windows: one strip under, one over, and the piers between
  if(O.length>1&&!F.curved&&O.every((o,i)=>Math.abs(o[2]-O[0][2])<.015&&Math.abs(o[3]-O[0][3])<.015&&(!i||o[0]>=O[i-1][1]-.001)&&o[2]>y0&&o[3]<y1)){const u=O[0][2],v=O[0][3];P(a,b,y0,u);P(a,b,v,y1);for(const o of O){P(c,o[0],u,v);if(o[4])archFill(B,F,o[0],o[1],o[3]-o[4],o[4],o[3]);c=o[1]}P(c,b,u,v);return}
  for(const o of O){P(c,o[0],y0,y1);P(o[0],o[1],y0,Math.max(y0,o[2]));P(o[0],o[1],o[3],y1);if(o[4])archFill(B,F,o[0],o[1],o[3]-o[4],o[4],o[3]);c=Math.max(c,o[1])}P(c,b,y0,y1)}
const fit=(O,a,b)=>{O=O.map(o=>[Math.max(o[0],a+.05),Math.min(o[1],b-.05),...o.slice(2)]).filter(o=>o[1]-o[0]>.25).sort((p,q)=>p[0]-q[0]);for(let i=1;i<O.length;i++)if(O[i][0]<O[i-1][1]+.06){const m=(O[i][0]+O[i-1][1])/2;O[i-1][1]=m-.03;O[i][0]=m+.03}return O.filter(o=>o[1]-o[0]>.2)};
function rail(B,F,s0,s1,y,H,d,ends=d){const m=B.m,c=B.c,f=B.flag,R=F.R;B.m=PL;B.c=IRON;B.flag=10;F.R=null;const sh=(p,q,n)=>{for(const g of[1,-1]){const l=Math.hypot(q[0]-p[0],q[1]-p[1]),i=[[p,0,0],[q,l,0],[q,l,1],[p,0,1]].map(([r,u,h])=>B.v(r[0],r[1],y+h*H,n[0]*g,n[1]*g,0,u,h*1.16,1/2048,1/2048,1));B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])}},br=F.breaks(s0,s1);
  for(let i=0;i<br.length-1;i++){const p=F.at(br[i]+.001,d),q=F.at(br[i+1]-.001,d);sh(p,q,[p[4],p[5]])}if(ends>.1)for(const s of[s0,s1]){const p=F.at(s,d),q=F.at(s,d-ends);sh(q,p,[p[2],p[3]])}B.m=m;B.c=c;B.flag=f;F.R=R}
const arcs=(k,w)=>k==='r'?w/2:k==='s'?Math.min(.34,w*.16):0;

export function measured(B,F,b,st,o,S){
  const{L}=F,h0=o.h0,hb=o.hb,top=h0+o.H,lo=o.lod||B.low,set=(m,c)=>{B.m=m;B.c=c};
  // whole wall: the photographed stretches and echoes between them
  const main=b.fs.reduce((a,q)=>(q.W*(q.q||1)>a.W*(a.q||1)?q:a)),near=s=>{let r=main,d=1e9;for(const t of S){const e=Math.max(t.s0-s,s-t.s1,0);if(e<d){d=e;r=t.q}}return r};
  const J=[];let c=0;const gap=(a,z)=>{if(z-a<.02)return;if(z-a<1.7){J.push({a,z,q:{...near((a+z)/2),st:near((a+z)/2).st?.map(s=>({...s,x:[],w:[1]})),gr:{...near((a+z)/2).gr,o:[],n:0,fy:0,aw:0,po:0,ra:0},by:0,ba:0,ga:0,pi:0,W:z-a,pl:1}});return}J.push({a,z,q:echo(near((a+z)/2),z-a)})};
  for(const t of S){gap(c,t.s0);J.push({a:t.s0,z:t.s1,q:t.q});c=t.s1}gap(c,L);
  const drs=o.drs,res=[];
  for(const{a,z,q}of J){const r=piece(B,F,b,st,o,a,z,q,{h0,hb,top,lo,set,first:a<.02,last:z>L-.02,drs});res.push(r)}
  const dx=[];for(const{a,z,q}of J)if(!q.eco&&q.ro?.d)for(const x of q.ro.d)dx.push([a+x*(z-a)/q.W,Math.min(1.1,(q.ro.dw||1.1)/2)]);if(S.some(t=>t.q.ro||t.q.q>1))F.dx=dx.filter(d=>d[0]>.5&&d[0]<L-.5);
  return res}
function piece(B,F,b,st,o,A,Z,q,K){
  const{h0,hb,top,lo,set}=K,kx=(Z-A)/Math.max(.5,q.W),X=x=>A+x*kx,Y=h=>h0+h,W=Z-A,M=MT[q.m]??st.mat,C=q.c||st.col,TM=q.t?MT[q.t]:(q.tc?MAT.STUCCO:M===MAT.BRICK?MAT.STUCCO:M),TC=q.tc||(M===MAT.BRICK?[214,206,190]:fr(C,1.03)),FR=q.f||st.frame,sd=o.seed+Math.round(A*3);
  const wall=()=>set(M,C),trim=()=>set(TM,TC),jog=W<.5;
  // where the trim is rubbed brick it stays round the windows: doorcases and balconies under it are stone or stucco, as the ground storey is
  const gm=q.gr?.m?MT[q.gr.m]:M,gc=q.gr?.c,red=TM===MAT.BRICK&&M===MAT.BRICK,pl=red?()=>set(gm!==MAT.BRICK&&gc&&gc[0]+gc[1]+gc[2]>360?gm:MAT.STUCCO,gm!==MAT.BRICK&&gc&&gc[0]+gc[1]+gc[2]>360?fr(gc,1.03):[214,206,190]):trim;
  const H=top-h0,gh=clamp(q.gr?.h??Math.min(4.4,H*.4),1.6,H),pa=q.pa?.[0],bay=(q.by||[]).map(r=>({x0:X(r[0]),x1:X(r[1]),y0:Math.max(hb,r[2]<.5?hb:Y(r[2])),y1:Math.min(Y(r[3]),top+6),k:r[4]})).filter(r=>r.x1-r.x0>.9&&r.y1-r.y0>1&&r.x0>A-.3&&r.x1<Z+.3).map(r=>({...r,x0:Math.max(r.x0,A+.02),x1:Math.min(r.x1,Z-.02)}));
  const inBay=(x,y)=>bay.find(r=>x>r.x0&&x<r.x1&&y>r.y0-.1&&y<r.y1+.1);
  // storeys with their windows, in wall metres
  const ST=(q.st||[]).map((s,i)=>{const y0=Y(s.y[0]),y1=Y(s.y[1]);return{i,y0,y1,s:s.s,d:s.d,g:s.g,w:s.x.map((x,j)=>{const w=(s.w[Math.min(j,s.w.length-1)]||1)*kx;return[X(x)-w/2,X(x)+w/2]})}}).filter(s=>s.y1-s.y0>.25).sort((a,b)=>a.y0-b.y0).reduce((R,s)=>{const t=R.at(-1);s.w=s.w.map(w=>[w[0],w[1],s]);if(t&&s.y0<t.y1-.15&&(s.w.length||1)){t.w=[...t.w,...s.w].sort((a,b)=>a[0]-b[0]);t.r1=Math.max(t.r1,s.y1);t.r0=Math.min(t.r0,s.y0)}else R.push({...s,r0:s.y0,r1:s.y1});return R},[]);
  ZO=q.zo?.length?q.zo.map(r=>[X(r[0]),X(r[1]),Y(r[2]),Y(r[3]),MT[r[4]]??M,r[5]]):null;
  const wallTop=top+.04,low=ST.filter(s=>s.r1<wallTop-.05),high=ST.filter(s=>s.r1>=wallTop-.05);
  // ---- ground storey
  const y1=Y(gh);ground(B,F,b,st,o,A,Z,q,K,{X,Y,y1,wall,trim:gm===MAT.BRICK?trim:pl,C,M,TC,TM,FR,sd,bay,inBay,kx});
  // ---- upper storeys
  let y=y1;const win=(G,a,z,w0,w1,s,d=0,seed=0,e=0)=>{const ar=arcs(s.s,z-a),cw=M===PL&&s.g===4,dep=e?.07:s.g===0||s.g===4?.14:M===MAT.BRICK?.15:.24;reveal(B,G,a,z,w0,w1,dep,ar);glass(B,G,a,z,w0,w1,-dep+d,BARS[s.g]??0,seed,FR,{arch:ar});
    if(lo||e&&s.d==='n')return;const k=s.d,t=clamp((z-a)*.15,.1,.22),c=(a+z)/2;
    trim();if(s.g!==4)B.box(G,a-.1,z+.1,w0-.14,w0,-.02,.13,'flrtb');
    if(k==='n'||e&&k!=='h')return;
    if(k==='b'){set(M===MAT.BRICK?MAT.STUCCO:M,fr(C,M===MAT.BRICK?1.14:.94));if(!ar)B.panel(G,a-.1,z+.1,w1,w1+.28,.012);else{wall();ring(B,G,c,(z-a)/2,w1-ar,ar,.24,.02,fr(C,1.14))}return}
    const x=.075;if(!ar){B.box(G,a-t,a,w0,w1+t,0,x,'fl');B.box(G,z,z+t,w0,w1+t,0,x,'fr');B.box(G,a,z,w1,w1+t,0,x,'fb')}else{B.box(G,a-t,a,w0,w1-ar,0,x,'fl');B.box(G,z,z+t,w0,w1-ar,0,x,'fr');ring(B,G,c,(z-a)/2,w1-ar,ar,t,x,TC)}
    if(k==='k')B.box(G,c-.12,c+.12,w1-.03,w1+t+.16,0,x+.09,'flrtb');
    const yy=w1+t;if(k==='h'&&!ar)B.mould(G,a-t-.08,z+t+.08,[[0,yy+.05],[.1,yy+.09],[.22,yy+.2],[.22,yy+.28],[0,yy+.33]],{m0:0,m1:0});
    if((k==='t'||k==='c')&&!ar){B.box(G,a-t,z+t,yy,yy+.1,0,x*.7,'f');pediment(B,G,a-t-.12,z+t+.12,yy+.1,.24,0,k==='c')}
    if((k==='h'||k==='t'||k==='c')&&!ar)for(const e of[a-t+.02,z+t-.14])B.box(G,e,e+.12,yy-.2,yy+.06,0,.13,'flrb')};
  for(let i=0;i<low.length;i++){const s=low[i],n=low[i+1],ye=n?clamp((s.r1+n.r0)/2,s.r1+.05,Math.max(s.r1+.06,n.r0)):wallTop;if(s.r1-y<.25||ye<=y)continue;
    let O=fit(s.w.map((w,j)=>{const t=w[2],ys=Math.max(t.y0,y+.02);return[w[0],w[1],ys,t.y1,arcs(t.s,w[1]-w[0]),j,t]}).filter(p=>p[3]-p[2]>.2),A,Z);
    // windows that belong to a bay are drawn on the bay; the wall behind it is left open
    const mine=O.filter(p=>!inBay((p[0]+p[1])/2,(p[2]+p[3])/2)),V=bay.filter(r=>r.y0<ye-.1&&r.y1>y+.1);
    wall();const cut=V.map(r=>[r.x0,r.x1,Math.max(y,r.y0),Math.min(ye,r.y1),0]),all=[...mine.filter(p=>!V.some(r=>p[1]>r.x0&&p[0]<r.x1)),...cut].sort((p,q)=>p[0]-q[0]);
    around(B,F,A,Z,y,ye,all);for(const p of all)if(p.length>5)wall(),win(F,p[0],p[1],p[2],p[3],p[6],0,(sd*7+i*31+p[5]*57)&255);y=ye}
  wall();if(y<wallTop)pan(B,F,A,Z,y,wallTop);ZO=null;
  for(const r of bay)bayOut(B,F,r,ST,{wall,trim,C,M,TC,TM,FR,sd,win,A,Z,h0,lo,q,X,Y});
  if(jog)return{};
  // ---- bands, pilasters, corners
  if(!lo){trim();for(const[h,t,k]of q.bd||[]){const v=Y(h);if(v>top-.1)continue;k>1?band(B,F,A,Z,v,clamp(t,.12,.6),.16,{m0:0,m1:0}):B.box(F,A,Z,v,v+clamp(t,.1,.9),0,.05,'ftb')}
    for(const[p0,p1,w,k,xs]of q.pi||[])for(const x of xs){const c=clamp(X(x),A+w/2+.02,Z-w/2-.02),a=Math.max(Y(p0),hb),z=Math.min(Y(p1),top+.5);if(z-a<1.2||inBay(c,(a+z)/2))continue;trim();if(k==='c'&&w>.25){column(B,F,c,w*.32,w/2,a,z,{order:'ion'})}else pilaster(B,F,c,clamp(w,.2,1.6),a,z,.14,w<1.2?1:0)}
    if(q.qu){const n=Math.floor((top-.5-y1)/.42);for(let k=0;k<n;k++){const v=y1+k*.42,g=k&1?.62:.4;if(K.first)B.box(F,A,A+g,v+.02,v+.4,0,.05,'frtb');if(K.last)B.box(F,Z-g,Z,v+.02,v+.4,0,.05,'fltb')}}
    for(const[x0,x1,h,k]of q.ba||[]){const a=clamp(X(x0),A,Z),z=clamp(X(x1),A,Z),v=Y(h),d=k==='g'?1.25:.72;if(z-a<.5||v>top+1)continue;pl();B.box(F,a,z,v-.16,v,0,d,'flrtb',.95);if(k!=='g')for(let c=a+.2;c<z;c+=Math.max(1.2,(z-a)/Math.max(1,Math.round((z-a)/2))-.01))B.box(F,c-.09,c+.09,v-.55,v-.16,0,d*.55,'flrb');
      if(k==='i')rail(B,F,a+.03,z-.03,v,1.02,d-.05);else if(k==='s')balustrade(B,F,a,z,v,.98,d-.26,d);else{set(PL,[168,178,180]);for(const g of[1,-1]){const P=g>0?d-.02:d-.06;B.q(F,[a,v+.02,P],[z,v+.02,P],[z,v+1.02,P],[a,v+1.02,P],[0,0,g])}B.box(F,a,a+.03,v,v+1.02,0,d,'lr');B.box(F,z-.03,z,v,v+1.02,0,d,'lr');B.box(F,a,z,v+1.0,v+1.05,d-.07,d,'flrtb')}}}
  // ---- cornice, parapet
  const co=q.co,cy=co?clamp(Y(co[0]),y1,top+.1):top-.2;trim();
  if(co)cornice(B,F,A,Z,Math.min(cy,top+.35-[.2,.45,.8][co[1]-1]),[.22,.48,.85][clamp(co[1],1,3)-1],0,{dent:!lo&&co[1]>2,m0:K.first?undefined:0,m1:K.last?undefined:0});
  const pk=q.pa?.[1]||'w',pt=clamp(pa?Y(pa):top+.95,top+.3,top+1.5);
  if(pk==='b'&&W>2.5&&!lo)balustrade(B,F,A,Z,top+.02,clamp(pt-top,.7,1.2),-.34,0);
  else{wall();B.panel(F,A,Z,top,pt-.12);B.q(F,[A,top-.6,-.34],[Z,top-.6,-.34],[Z,pt,-.34],[A,pt,-.34],[0,0,-1]);trim();if(!F.curved)B.box(F,A,Z,pt-.14,pt,-.4,.06,'ftb');else B.mould(F,A,Z,[[0,pt-.14],[.07,pt-.14],[.07,pt],[-.4,pt]],{m0:0,m1:0});if(pk==='r'&&!lo)rail(B,F,A,Z,pt,.95,-.15,0)}
  // ---- gables
  for(const[x0,x1,g0,g1,k]of q.ga||[])gable(B,F,clamp(X(x0),A,Z),clamp(X(x1),A,Z),Math.min(Y(g0),pt),Math.min(Y(g1),top+9),k,{wall,trim,C,M,TC,high,win,sd,top});
  for(const s of high)for(const[w0,w1,t]of s.w){const c=(w0+w1)/2;if((q.ga||[]).some(r=>c>X(r[0])&&c<X(r[1]))||t.y1<pt-.05)continue;
    // a top storey standing above the surveyed wall: a plain attic box carries it
    if(!K.att){K.att=1;const t=Math.min(s.y1+.5,top+3.4);wall();B.panel(F,A,Z,pt-.02,t,-.05);B.q(F,[A,pt-.02,-.4],[Z,pt-.02,-.4],[Z,t,-.4],[A,t,-.4],[0,0,-1]);trim();B.box(F,A,Z,t-.12,t,-.45,.05,'flrtb')}if(s.y1<top+3.2){trim();B.box(F,w0-.1,w1+.1,s.y0-.1,s.y1+.1,-.05,.0,'flrtb');glass(B,F,w0,w1,s.y0,s.y1,.012,BARS[s.g]??0,sd&255,FR)}}
  return{}}
function ring(B,F,c,R,sp,ar,t,x,col){const k=ar/R,n=8,P=(u,q)=>[c+Math.cos(u)*q,sp+Math.sin(u)*q*k];B.c=col;for(let i=0;i<n;i++){const t0=Math.PI*i/n,t1=Math.PI*(i+1)/n,a=P(t0,R),b=P(t0,R+t),d=P(t1,R+t),e=P(t1,R),m=(t0+t1)/2;B.q(F,[a[0],a[1],x],[b[0],b[1],x],[d[0],d[1],x],[e[0],e[1],x],[0,0,1]);if(x>.03)B.q(F,[b[0],b[1],0],[d[0],d[1],0],[d[0],d[1],x],[b[0],b[1],x],[Math.cos(m),Math.sin(m),0],'s')}}
// ---------------------------------------------------------------- a bay window standing out from the wall
function bayOut(B,F,r,ST,K){const P=Math.min(.95,(r.x1-r.x0)*.3+.25),w=r.x1-r.x0,k=r.k==='s'?0:r.k==='b'?0:Math.min(w*.26,.85),pts=r.k==='b'?[0,1,2,3,4,5,6].map(i=>{const t=Math.PI*(1-i/6);return[(r.x0+r.x1)/2+Math.cos(t)*w/2,Math.sin(t)*P]}):[[r.x0,0],[r.x0+k,P],[r.x1-k,P],[r.x1,0]];
  const y0=r.y0,y1=r.y1,R=F.R,sides=[];
  for(let i=0;i<pts.length-1;i++){const p=pts[i],q=pts[i+1],A=F.at(p[0],p[1]),C=F.at(q[0],q[1]),G=new Frame([[A[0],A[1]],[C[0],C[1]]]);const l=G.L;if(l<.05)continue;
    // light: the piece of the parent wall's map at the same place
    G.R=R?{...R,x:R.x+(Math.min(p[0],q[0])/R.L)*(R.w-1),w:1+(R.w-1)*(Math.max(.06,q[0]-p[0])/R.L),L:l,pts:undefined}:null;sides.push([p,q,G])}
  const S=ST.map(s=>{const w=s.w.find(w=>(w[0]+w[1])/2>r.x0&&(w[0]+w[1])/2<r.x1);return w?{...w[2],w:s.w}:s}).filter(s=>(s.y0+s.y1)/2>y0&&(s.y0+s.y1)/2<y1);
  for(const[p,q,G]of sides){const front=q[0]-p[0]>w*.3,side=r.k==='s'&&q[0]-p[0]<.01;let y=y0;
    for(let i=0;i<S.length;i++){const s=S[i],n=S[i+1],ye=n?(s.y1+n.y0)/2:y1,a=Math.max(s.y0,y+.05),z=Math.min(s.y1,ye-.05);let O=[];
      if(z-a>.3){if(front){const U=s.w.filter(w=>(w[0]+w[1])/2>p[0]-.1&&(w[0]+w[1])/2<q[0]+.1);O=U.length?U.map(w=>[(w[0]-p[0])*G.L/(q[0]-p[0]),(w[1]-p[0])*G.L/(q[0]-p[0]),a,z,0]):s.w.some(w=>w[1]>r.x0&&w[0]<r.x1)?[[.16,G.L-.16,a,z,0]]:[]}
        else if(s.w.some(w=>w[1]>r.x0&&w[0]<r.x1)&&!(side&&G.L<.5))O=[[G.L*.14,G.L*.86,a,z,0]]}
      O=fit(O,0,G.L);K.wall();around(B,G,0,G.L,y,ye,O);for(const o of O)K.wall(),K.win(G,o[0],o[1],o[2],o[3],{...s,s:'f'},0,(K.sd*13+i*5)&255,1);if(!K.lo){K.trim();B.mould(G,0,G.L,[[0,ye-.2],[.07,ye-.16],[.07,ye-.06],[0,ye]])}y=ye}
    K.wall();if(y<y1)B.panel(G,0,G.L,y,y1);K.trim();B.mould(G,0,G.L,[[0,y1-.1],[.12,y1-.04],[.12,y1+.08],[-.1,y1+.12]])}
  const q3=pts.length;for(const[y,n]of[[y1+.06,1],[y0,-1]]){if(n<0&&y0<K.h0+.3)continue;if(n>0)B.m=MAT.LEAD,B.c=[120,122,124];else K.trim();const i=pts.map(p=>B.fv(F,p[0],y,p[1],0,n,0,p[0],p[1],n>0?1:.45));for(let j=1;j<q3-1;j++)B.tri(i[0],i[j],i[j+1])}}
// ---------------------------------------------------------------- gables
function gable(B,F,a,z,y0,y1,k,K){if(z-a<1||y1-y0<.5)return;const c=(a+z)/2,w=z-a,h=y1-y0,ped=k==='p';
  const pts=k==='c'?[[a,y0],[a,y0+h*.3],[a+w*.16,y0+h*.36],[a+w*.2,y0+h*.58],[a+w*.36,y0+h*.66],[a+w*.4,y0+h*.9],[c,y1],[z-w*.4,y0+h*.9],[z-w*.36,y0+h*.66],[z-w*.2,y0+h*.58],[z-w*.16,y0+h*.36],[z,y0+h*.3],[z,y0]]:k==='s'?(()=>{const p=[[a,y0]];for(let i=0;i<4;i++){const u=a+w*.115*i,v=y0+h*(i+1)/4;p.push([u,v],[u+w*.115,v])}const m=p.slice(1).map(q=>[2*c-q[0],q[1]]).reverse();return[...p,...m,[z,y0]]})():k==='q'?[[a,y0],[a,y1],[z,y1],[z,y0]]:[[a,y0],[c,y1],[z,y0]];
  if(ped){K.trim();pediment(B,F,a,z,y0,Math.min(.6,h*.3),0,false,h*.75);return}
  const d=.03;K.wall();const o=B.fv(F,c,y0+h*.2,d,0,0,1,c,y0,1),id=pts.map(p=>B.fv(F,p[0],p[1],d,0,0,1,p[0],p[1],1));for(let i=0;i<id.length-1;i++)B.tri(o,id[i],id[i+1]);B.tri(o,id[id.length-1],id[0]);
  const o2=B.fv(F,c,y0+h*.2,-.35,0,0,-1,c,y0,.8),i2=pts.map(p=>B.fv(F,p[0],p[1],-.35,0,0,-1,p[0],p[1],.8));for(let i=0;i<i2.length-1;i++)B.tri(o2,i2[i],i2[i+1]);
  K.trim();for(let i=0;i<pts.length-1;i++){const p=pts[i],q=pts[i+1],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);if(l<.05)continue;B.q(F,[p[0],p[1],.12],[q[0],q[1],.12],[q[0],q[1],-.42],[p[0],p[1],-.42],[-dy/l,dx/l,0],'t');B.q(F,[p[0],p[1],.12],[q[0],q[1],.12],[q[0]+dy/l*.16,q[1]-dx/l*.16,.12],[p[0]+dy/l*.16,p[1]-dx/l*.16,.12],[0,0,1])}
  // its roof running back
  B.m=MAT.SLATE;B.c=[92,98,108];if(k==='q'){B.q(F,[a,y1-.05,0],[z,y1-.05,0],[z,y1-.05,-5],[a,y1-.05,-5],[0,1,0],'t');K.wall();B.q(F,[a,y0-.3,0],[a,y1,0],[a,y1,-5],[a,y0-.3,-5],[-1,0,0],'s');B.q(F,[z,y0-.3,0],[z,y1,0],[z,y1,-5],[z,y0-.3,-5],[1,0,0],'s');B.q(F,[a,y0-.3,-5],[z,y0-.3,-5],[z,y1,-5],[a,y1,-5],[0,0,-1])}else{const u=y1-.25;B.q(F,[a,y0,-.3],[c,u,-.3],[c,u,-4.2],[a,y0,-4.2],[-h/Math.hypot(h,w/2),w/2/Math.hypot(h,w/2),0],'t');B.q(F,[z,y0,-.3],[c,u,-.3],[c,u,-4.2],[z,y0,-4.2],[h/Math.hypot(h,w/2),w/2/Math.hypot(h,w/2),0],'t')}
  for(const s of K.high)for(const[w0,w1,t]of s.w){const m=(w0+w1)/2;if(m<a||m>z||t.y1>y1)continue;K.trim();B.box(F,w0-.1,w1+.1,t.y0-.12,t.y0,d,d+.12,'flrtb');B.box(F,w0-.12,w1+.12,t.y1,t.y1+.12,d,d+.08,'flrtb');glass(B,F,w0,w1,t.y0,t.y1,d+.012,BARS[t.g]??0,K.sd&255,[236,234,226],{arch:arcs(t.s,w1-w0)})}}
// ---------------------------------------------------------------- the ground storey as measured
function ground(B,F,b,st,o,A,Z,q,K,V){
  const g=q.gr||{},{h0,hb,lo,set}=K,{X,Y,y1,C,M,TC,sd,bay,FR,kx}=V,GM=g.ru?MAT.RUSTIC:g.m?MT[g.m]:M,GC=g.c||C,W=Z-A,gw=()=>set(GM,GC),fy=g.fy&&g.fy[1]-g.fy[0]>.12?[clamp(Y(g.fy[0]),h0+1.5,y1),clamp(Y(g.fy[1]),h0+1.6,y1+.5)]:null,FC=g.fc||[40,40,42];
  let O=(g.o||[]).map(r=>{const k=r[2],ar=k==='a'||k==='ad'?(X(r[1])-X(r[0]))/2:0,door=k==='d'||k==='ad';let a=door||k==='g'?h0+.03:Math.max(Y(r[3]),h0+.12),z=Math.min(Y(r[4]),y1-.06);if(fy&&k==='s')z=Math.min(z,fy[0]);if(door)z=Math.max(z,h0+1.95);return[X(r[0]),X(r[1]),a,z,Math.min(ar,(z-a)*.5),k]}).filter(r=>r[3]-r[2]>.3);O=fit(O,A,Z);
  const V2=bay.filter(r=>r.y0<y1-.3),cut=V2.map(r=>[r.x0,r.x1,r.y0,y1,0]);O=O.filter(p=>!V2.some(r=>p[1]>r.x0+.1&&p[0]<r.x1-.1));
  gw();around(B,F,A,Z,hb,y1,[...O,...cut].sort((p,q)=>p[0]-q[0]));
  for(const r of V2){gw();r.y0=Math.min(r.y0,hb)}
  const anyShop=O.some(p=>p[5]==='s');
  O.forEach((p,i)=>{const[a,z,u,v,ar,k]=p,w=z-a,seed=(sd*3+i*17)&255;gw();
    if(k==='s'){const dp=.16;reveal(B,F,a,z,u,v,dp,ar);set(PL,FC);glass(B,F,a,z,u,v,-dp,2,seed,FC,{arch:ar});if(!lo){const n=Math.max(1,Math.round(w/1.7));set(PL,FC);for(let j=0;j<=n;j++){const c=a+w*j/n;B.box(F,Math.max(a,c-.035),Math.min(z,c+.035),u,v-ar,-dp,-.04,'flr')}if(v-u>2.2)B.box(F,a,z,v-ar-.62,v-ar-.56,-dp,-.05,'ftb');B.box(F,a,z,u-.08,u,-dp,.06,'ftlr')}}
    else if(k==='g'){const dp=.5;reveal(B,F,a,z,u-.3,v,dp,ar);set(PL,[44,46,48]);B.panel(F,a,z,u-.3,v,-dp,[.5,.5,.35,.35]);if(!lo&&w>1.6){set(PL,[62,64,66]);for(let h=u+.3;h<v-.1;h+=.42)B.box(F,a,z,h,h+.03,-dp,-dp+.03,'f')}}
    else if(k==='d'||k==='ad'){const dp=.3,dw=w>1.5&&!anyShop?Math.min(w,1.25):w,c=(a+z)/2;K.drs?.push([c,w]);reveal(B,F,a,z,u,v,dp,ar);const col=anyShop?FC:[[26,28,30],[22,40,34],[30,38,62],[96,24,28],[48,44,40]][(sd+i)%5];
      if(v-u>2.75&&!ar){const t=u+2.3;glass(B,F,a,z,u,t,-dp,anyShop?5:6,seed,col);set(PL,FR);B.box(F,a,z,t,t+.07,-dp-.02,-dp+.06,'ftb');glass(B,F,a,z,t+.07,v,-dp,0,seed,FR)}else glass(B,F,a,z,u,v,-dp,anyShop?5:6,seed,col,{arch:ar});
      if(!lo&&!anyShop){V.trim();const e=ar?0:.02,y=ar?v-ar:v+.05;B.box(F,a-.2,a-e,h0,y,0,.1,'flr');B.box(F,z+e,z+.2,h0,y,0,.1,'flr');if(ar){ring(B,F,(a+z)/2,(z-a)/2,v-ar,ar,.2,.1,B.c);B.box(F,(a+z)/2-.1,(a+z)/2+.1,v-.03,v+.3,0,.16,'flrtb')}if(!ar)B.mould(F,a-.34,z+.34,[[0,v+.04],[.16,v+.1],[.26,v+.24],[.26,v+.32],[0,v+.36]],{m0:0,m1:0})}}
    else{const dp=GM===MAT.BRICK?.15:.28;reveal(B,F,a,z,u,v,dp,ar);glass(B,F,a,z,u,v,-dp,q.st?.[0]?BARS[q.st[0].g]??0:0,seed,FR,{arch:ar});if(!lo){V.trim();B.box(F,a-.1,z+.1,u-.13,u,-.02,.13,'flrtb');if(ar)B.box(F,(a+z)/2-.12,(a+z)/2+.12,v-.04,v+.34,0,.12,'flrtb')}}});
  if(K.first||K.last||W>1){if(!lo&&W>.6){gw();let c=A;set(GM===MAT.RUSTIC?MAT.ASHLAR:GM,fr(GC,.93));for(const p of[...O,...cut].filter(p=>p[2]<h0+.5)){if(p[0]-c>.05)B.box(F,c,p[0],hb,h0+.45,0,.06,'ftlr');c=p[1]}if(Z-c>.05)B.box(F,c,Z,hb,h0+.45,0,.06,'ftlr')}}
  // ---- fascia, name, awnings
  if(fy&&W>.8){const sh=O.filter(p=>p[5]==='s'||p[5]==='d'),a=A+.03,z=Z-.03;set(PL,FC);B.box(F,a,z,fy[0],fy[1],0,.12,'flrtb');if(!lo){B.mould(F,a,z,[[.12,fy[1]-.06],[.22,fy[1]],[.26,fy[1]+.06],[0,fy[1]+.11]],{m0:0,m1:0})}}
  // a known shop behind a front without shop windows still has its name over the door, if there is wall to put it on
  const sill=Math.max(...O.map(p=>p[3]),h0+2),room=y1-sill,late=!g.n&&!fy&&O.length&&room>.5&&!O.some(p=>p[5]==='s')&&W>2.5?(o.shops||[]).filter(s=>s.s>=A&&s.s<=Z).filter(s=>{const b=brand(s.n);return b.L||b.pub}).slice(0,1):[];
  const N=(g.n||(late.length?late.map(s=>[s.n,(s.s-A)/kx]):O.some(p=>p[5]==='s')?(o.shops||[]).filter(s=>s.s>=A&&s.s<=Z).map(s=>[s.n,(s.s-A)/kx]):[])),my=fy?(fy[0]+fy[1])/2:late.length?sill+room*.5:Math.min(y1-.5,h0+3.6),fh=fy?fy[1]-fy[0]:late.length?Math.min(.9,room*.8):.8;
  if(o.txt)N.forEach((n,i)=>{const br=brand(n[0]),lt=FC[0]+FC[1]>330,col=n[2]||g.nc||(lt?[24,26,30]:[240,236,222]),L=!br.pub&&o.ctx?.logo&&br.L,w=L?L.w>=0?L.w:L.s:-1,e=w>=0?{w:64*wide(w)}:o.txt(n[0],br.y||'sans');if(!e)return;const c=clamp(X(n[1]??q.W*(i+.5)/N.length),A+.4,Z-.4),mw=Math.min(W*.94,2*Math.min(c-A,Z-c)*.96,N.length>1?W/N.length*.95:99),h=Math.min(fh*.72,.95,mw/(e.w/64)),ww=e.w/64*h;if(w>=0){const ar=wide(w),gl=!fy&&O.some(p=>c>p[0]&&c<p[1]&&my<p[3]&&my>p[2]),H=fy?Math.min(fh*.84,1.2):ar>1.9?.95:1.35,D=(fy?.12:.02)+.014,on=fy?FC:gl?[52,56,62]:C;if(L.w>=0||mw<H*ar+1)putMark(B,F,o.ctx,sign,w,c,my,fy?mw:Math.min(mw,4.2),H,D,on,fy||n[2]?col:gl?[240,238,230]:C[0]+C[1]>300?[30,30,32]:[240,238,230],!n[2]&&!g.nc);else{const t=o.txt(br.t.replace(/[★●]\s*|^M  /g,''),br.y||'sans'),h1=H*.72,tw=t?Math.min(t.w/64*h1,mw-H*ar-.15):0,x=c-(H*ar+.15+tw)/2;putMark(B,F,o.ctx,sign,w,x+H*ar/2,my,H*ar+.01,H,D,on,col);if(tw>.3){const k=tw/(t.w/64*h1)*h1;B.emis=70;sign(B,F,x+H*ar+.15,x+H*ar+.15+tw,my-k/2,my+k/2,D,t,col);B.emis=0}}}
    else{B.emis=70;sign(B,F,c-ww/2,c+ww/2,my-h/2,my+h/2,(fy?.12:.02)+.014,e,col);B.emis=0}if(br.cafe||br.pub)(o.front||[]).push({F,s0:A,s1:Z,h0,br})});
  if(!lo)for(const[x0,x1,h,c]of g.aw||[]){const a=clamp(X(x0),A,Z),z=clamp(X(x1),A,Z),y=Math.min(Y(h),y1),D=1.2,e=.6;if(z-a<.6)continue;set(PL,c||[40,44,40]);for(const k of[1,-1]){B.q(F,[a,y,.12],[z,y,.12],[z,y-e,D],[a,y-e,D],[0,.9*k,.43*k],'t');B.q(F,[a,y-e-.22,D],[z,y-e-.22,D],[z,y-e,D],[a,y-e,D],[0,0,k])}}
  if(!lo&&g.ra&&!anyShop){let c=A+.1;const d=1.15;for(const p of O.filter(p=>p[5]==='d'||p[5]==='ad').concat([[Z-.1,Z]])){if(p[0]-.15-c>.6){const p0=F.at(c,d);rail(B,F,c,p[0]-.15,h0+.02,1.12,d,d)}c=p[1]+.15}}
  for(const[x0,x1,h]of g.po||[]){const a=clamp(X(x0),A,Z),z=clamp(X(x1),A,Z),y=clamp(Y(h),h0+2.4,y1+1.2),d=1.5,r=clamp((z-a)*.06,.13,.3);if(z-a<1.2)continue;V.trim();const ec=Math.min(.7,(y-h0)*.14);B.box(F,a,z,y-ec,y,0,d,'flrtb');B.mould(F,a-.02,z+.02,[[d,y-.3],[d+.1,y-.22],[d+.18,y-.1],[d+.18,y],[0,y+.02]],{m0:0,m1:0});for(const s of[a+r+.06,z-r-.06])column(B,F,s,d-r-.06,r,h0,y-ec,{});if(!lo)rail(B,F,a+.05,z-.05,y+.02,.8,d-.08,d-.1)}
  // ---- the moulding over the ground storey
  V.trim();if(!lo&&W>1&&!q.bd?.some(r=>Math.abs(Y(r[0])-y1)<.5))B.mould(F,A,Z,[[0,y1-.2],[.08,y1-.16],[.2,y1-.05],[.2,y1+.05],[0,y1+.09]],{m0:0,m1:0})
}
