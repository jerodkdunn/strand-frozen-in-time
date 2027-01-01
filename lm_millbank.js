// Millbank Tower (Ronald Ward & Partners, 1963) with its river podium, curved wing and the Y-shaped block, as it stood before rebuilding.
// Plan from the survey outline; bays and storeys counted in photographs, levels from the joint solution of their cameras. Map coordinates throughout.
import{MAT,Frame}from'./builder.js?v=b37083e9';
import{glass,sign}from'./facade.js?v=b37083e9';
export const NUM=[23279,23280,23281,23277,23278];
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot;
// levels, metres above sea level
const G=4.1,TS=19.6,TB=21.1,P=3.23,W=107.55,NS=26,PT=109.7,FB=113.95,FT=115.93,CT=120.8;       // soffit, glass foot, storey, head of offices, plant storey, fascia, crown
const L0=8.7,L1=9.5,LM=12.75,L2=15.73,LU=17.0,LR=16.25;                                         // podium: lower band, sill, middle, parapet, roof
const YT=34.2,YP=3.35,YB=32.9,YG=3.6;                                                           // the Y-shaped block
const STEEL=[158,160,156],BAR=[186,182,170],BLK=[24,25,28],FAS=[56,56,59],GFR=[58,64,66],SPN=[62,79,80],CON=[174,170,160],WHT=[208,207,200],RAIL=[126,146,156],BUFF=[132,118,96],DK=[36,38,40],GREY=[120,122,122];
let ctx,B,low,sd=1;
const mt=(m,c,k=1)=>{B.m=m;B.c=k===1?c:c.map(v=>Math.min(255,v*k));B.flag=0},bake=(b,f)=>{const q=B.bake;B.bake=b;f();B.bake=q},at=(p,k='hero')=>B.sel(p[0],p[1],k);
const h1=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// windows mostly without curtains or blinds: seeds the glass shader leaves clear, and a few with curtains or a drawn blind
const h11=p=>{p=p*.1031%1;p*=p+33.33;p*=p+p;return p%1},CLR=[],SOME=[];for(let i=0;i<256;i++){const c=h11(i*2.3+5);if(c>.79)CLR.push(i);else if(c<.6)SOME.push(i)}
const win=(F,a,b,y0,y1,d,t,n,c)=>{const v=h1(n*3.17+a*1.31+y0*.77),l=v<.06?SOME:CLR;glass(B,F,a,b,y0,y1,d,t,l[Math.floor(h1(n*1.7+b+y1*2.3)*l.length)],c)};
const lit=(F,h0,h1,res=1)=>{const R=B.rect(F.L,h1-h0,res);R.y0=h0;R.pts=F.p;F.R=R;return F};
const wall=(p,h0,h1,res,k0=0,k1=0)=>lit(new Frame(p,k0,k1),h0,h1,res);
const poly=(p,h,up=1)=>B.poly(p,[],h,up,ctx.triF);
// points along a smooth curve through p, n equal steps
function smooth(p,n){const q=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)],l=hyp(c[0]-b[0],c[1]-b[1]),la=hyp(b[0]-a[0],b[1]-a[1])||l,lc=hyp(d[0]-c[0],d[1]-c[1])||l;
    for(let k=0;k<20;k++){const t=k/20,t2=t*t,t3=t2*t,o=[];for(const j of[0,1]){const m0=i?((b[j]-a[j])/la+(c[j]-b[j])/l)/2*l:c[j]-b[j],m1=i<p.length-2?((c[j]-b[j])/l+(d[j]-c[j])/lc)/2*l:c[j]-b[j];o.push((2*t3-3*t2+1)*b[j]+(t3-2*t2+t)*m0+(3*t2-2*t3)*c[j]+(t3-t2)*m1)}q.push(o)}}q.push(p[p.length-1]);
  const S=[0];for(let i=1;i<q.length;i++)S.push(S[i-1]+hyp(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const o=[];for(let k=0,i=0;k<=n;k++){const s=S[S.length-1]*k/n;while(i<q.length-2&&S[i+1]<s)i++;const t=(s-S[i])/(S[i+1]-S[i]);o.push([q[i][0]+(q[i+1][0]-q[i][0])*t,q[i][1]+(q[i+1][1]-q[i][1])*t])}return o}
// ------------------------------------------------------------------ the tower: four arrises, hollow sides to east and west, swelling ones to north and south
const J=[-207.51,-1940.18],GG=[-214.76,-1969.19],Q=[-240.19,-1932.77],D=[-248.33,-1960.67];
// straight - bend - straight, one vertex to each bay; m = meeting point of the two straights, c = bays taken by the bend
function side(a,m,b,n,c){const la=hyp(m[0]-a[0],m[1]-a[1]),lb=hyp(b[0]-m[0],b[1]-m[1]),u=[(m[0]-a[0])/la,(m[1]-a[1])/la],v=[(b[0]-m[0])/lb,(b[1]-m[1])/lb],w=(la+lb)/n,T=c*w/2,q=[];
  const p0=[m[0]-u[0]*T,m[1]-u[1]*T],p1=[m[0]+v[0]*T,m[1]+v[1]*T],g=n-c,na=Math.round(g*(la-T)/(la+lb-2*T)),nb=g-na;
  for(let i=0;i<na;i++)q.push([a[0]+(p0[0]-a[0])*i/na,a[1]+(p0[1]-a[1])*i/na]);for(let i=0;i<=c;i++){const t=i/c,s=1-t;q.push([s*s*p0[0]+2*s*t*m[0]+t*t*p1[0],s*s*p0[1]+2*s*t*m[1]+t*t*p1[1]])}for(let i=1;i<=nb;i++)q.push([p1[0]+(b[0]-p1[0])*i/nb,p1[1]+(b[1]-p1[1])*i/nb]);
  const S=[0];for(let i=1;i<q.length;i++)S.push(S[i-1]+hyp(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));return{q,S,keep:[na,na+c]}}
const CONC=[2,4,4,4,4,4,2],CONV=[3,4,4,5,4,4,3],sum=a=>a.reduce((p,q)=>p+q,0);
const SIDES=[[GG,[-214.52,-1954.25],J,CONC,8],[J,[-221.65,-1932.4],Q,CONV,9],[Q,[-240.93,-1947.36],D,CONC,8],[D,[-235.7,-1969.3],GG,CONV,9]].map(([a,m,b,g,c])=>({...side(a,m,b,sum(g),c),g}));
// the same outline drawn in by e at the hollow sides and f at the others
function inset(e,f){const o=[];SIDES.forEach((s,i)=>{const p=SIDES[(i+3)%4],F=new Frame(s.q),F0=new Frame(p.q),d=i%2?f:e,d0=i%2?e:f,a=F.at(0,0),b=F0.at(F0.L,0);
    const x=[a[4],a[5]],y=[b[4],b[5]],k=x[0]*y[1]-x[1]*y[0],c=s.q[0],r=-d,r0=-d0;o.push([c[0]+(r*y[1]-r0*x[1])/k,c[1]+(r0*x[0]-r*y[0])/k]);
    for(let j=0;j<=6;j++){const t=s.S[s.keep[0]]+(s.S[s.keep[1]]-s.S[s.keep[0]])*j/6,g=F.at(t,-d),h=s.keep[0]+j*(s.keep[1]-s.keep[0])/6,n=Math.floor(h);if(h===n){const z=F.at(s.S[n],-d);o.push([z[0],z[1]])}else o.push([g[0],g[1]])}});return o}
function tower(){
  SIDES.forEach((s,i)=>{const F=wall(s.q,TS-.2,FT+.1,1.2,1,1),n=s.q.length-1,S=s.S,mid=s.q[n>>1],E=new Set;let c=0;for(const g of s.g){E.add(c);c+=g}E.add(n);at(mid);
    const runs=[];{let a=0;for(let k=1;k<=n;k++)if(k===n||k>=s.keep[0]&&k<=s.keep[1]){runs.push([a,k]);a=k}} // flat stretches
    const band=(y0,y1,d)=>{for(const[a,b]of runs)B.q(F,[S[a],y0,d],[S[b],y0,d],[S[b],y1,d],[S[a],y1,d],[0,0,1],'f')},bar=(y0,y1,d0,d1,f)=>{for(const[a,b]of runs)B.box(F,S[a],S[b],y0,y1,d0,d1,f)};
    const pane=(k,y0,y1,t=4)=>{sd=(sd*53+k*7+17)&255;win(F,S[k],S[k+1],y0,y1,-.05,t,sd,GFR)};
    const line=(y,o=0)=>{mt(MAT.PLAIN,[44,45,46]);band(y-.24,y+.24,-.04);if(low)return;mt(MAT.PLAIN,[150,148,140]);at(mid,'hi');for(const e of[-1,1])bar(y+e*.185-.032,y+e*.185+.032,-.05,.07,'ftb');at(mid)};
    bake(false,()=>{
      // offices: glass over an opaque apron, a dark slot between two bright rails at every floor
      for(let j=0;j<=NS;j++){const y=W-j*P;line(y);const top=y-.23,bot=j===NS?TB:y-P+.23,ap=j===NS?0:1.0;
        for(let k=0;k<n;k++)pane(k,bot+ap,top);
        if(ap){for(let k=0;k<n;){let m=k+1;const v=h1(k*3.7+j*19.1+i*77),q=.86+.22*Math.round(v*3)/3;if(low)for(m=k+1;m<n&&!(m>=s.keep[0]&&m<=s.keep[1]);m++);mt(MAT.GRANITE,SPN,low?.95:q);B.q(F,[S[k],bot,-.045],[S[m],bot,-.045],[S[m],bot+ap,-.045],[S[k],bot+ap,-.045],[0,0,1],'f');k=m}
          if(!low){at(mid,'hi');mt(MAT.PLAIN,STEEL,.72);bar(bot+ap-.03,bot+ap+.03,-.05,.0,'ft');at(mid)}}
        if(!low){at(mid,'hi');for(let k=(j+i)%2;k<n;k+=2){mt(MAT.PLAIN,STEEL,.7);B.box(F,S[k]+.05,S[k+1]-.05,top-.37,top-.31,-.05,-.012,'fb')}at(mid)}}
      // plant storey: a blind band, then glass three panes high
      line(PT,1);mt(MAT.GRANITE,SPN,.92);band(W+.23,PT-.2,-.045);
      const y=[PT+.2,PT+1.15,PT+2.6,FB];for(let r=0;r<3;r++)for(let k=0;k<n;k++)if(!low||1){pane(k,y[r],y[r+1])}
      mt(MAT.PLAIN,BLK);for(const r of[1,2])bar(y[r]-.035,y[r]+.035,-.05,.0,low?'f':'ftb');
      // uprights the whole height
      for(let k=1;k<n;k++){if(E.has(k)){mt(MAT.PLAIN,BLK);B.box(F,S[k]-.1,S[k]+.1,TB,FB,-.05,.05,'flr');if(!low){mt(MAT.PLAIN,STEEL,.85);for(const e of[-1,1])B.box(F,S[k]+e*.125-.025,S[k]+e*.125+.025,TB,W+.2,-.05,.09,'flr')}}
        else{mt(MAT.PLAIN,STEEL);B.box(F,S[k]-.035,S[k]+.035,TB,W+.2,-.05,.13,'flr');mt(MAT.PLAIN,BLK);B.box(F,S[k]-.03,S[k]+.03,W+.2,FB,-.05,.06,low?'f':'flr')}}
      mt(MAT.PLAIN,BAR,1.06);B.box(F,-.0,.2,TB,FB,-.05,.13,'fr');B.box(F,F.L-.2,F.L,TB,FB,-.05,.13,'fl')});
    for(const[u,v]of[[0,1]])bake(true,()=>{mt(MAT.PLAIN,FAS);B.mould(F,0,F.L,[[-.05,FB],[.22,FB],[.22,FT-.07]],{m0:1,m1:1});mt(MAT.PLAIN,BAR,.8);B.mould(F,0,F.L,[[.22,FT-.07],[.26,FT-.07],[.26,FT],[-.4,FT],[-.4,FT-.9]],{m0:1,m1:1});
      // apron at the foot: dark panels standing out from the glass
      mt(MAT.PLAIN,FAS,1.06);B.mould(F,0,F.L,[[-.5,TS],[.5,TS],[.5,TB],[-.05,TB+.04]],{m0:1,m1:1})});
    if(!low)bake(false,()=>{at(mid,'hi');mt(MAT.PLAIN,BLK);for(let k=0;k<n;k++)for(const t of[0,.5]){const x=S[k]+(S[k+1]-S[k])*t;if(x<.1)continue;B.box(F,x-.012,x+.012,FB+.03,FT-.1,.22,.228,'f');B.box(F,x-.012,x+.012,TS+.02,TB-.02,.5,.508,'f')}})});
  // arris posts
  bake(false,()=>SIDES.forEach((s,i)=>{const c=s.q[0];at(c);mt(MAT.PLAIN,BAR,1.06);const F=new Frame(s.q),F0=new Frame(SIDES[(i+3)%4].q),a=F.at(0,0),b=F0.at(F0.L,0);const X=[a[4],a[5]],Y=[b[4],b[5]],V=(p,q,h)=>[c[0]+X[0]*p+Y[0]*q,c[1]+X[1]*p+Y[1]*q,h];
    const w=.15,quad=(p,n)=>{const id=p.map(v=>B.v(v[0],v[1],v[2],n[0],n[1],0,0,v[2],1/2048,1/2048,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])};
    quad([V(w,0,TB),V(w,w,TB),V(w,w,FB),V(w,0,FB)],X);quad([V(0,w,TB),V(w,w,TB),V(w,w,FB),V(0,w,FB)],Y)}));
  const all=SIDES.flatMap(s=>s.q.slice(0,-1)),C=[-227.7,-1951];at(C);bake(true,()=>{mt(MAT.LEAD,[104,104,102]);poly(all,FT-.45);mt(MAT.PLAIN,DK,1.5);poly(inset(-.45,-.45),TS,-1)});
  // foot: glass set back behind dark square columns on the podium roof
  {const p=inset(3.1,3.1),F=wall([...p,p[0]],LR-.1,TS,1);at(C);mt(MAT.PLAIN,DK);bake(true,()=>B.panel(F,0,F.L,LR-.1,TS,-.12));const br=F.breaks(0,F.L);for(let i=0;i<br.length-1;i++){const l=br[i+1]-br[i],m=Math.max(1,Math.round(l/2.6));for(let k=0;k<m;k++){const a=br[i]+l*k/m,b=br[i]+l*(k+1)/m;if(h1(i*7+k*3)<.22){mt(MAT.PLAIN,GREY,.7);B.panel(F,a,b,LR,TS-.1,0)}else{sd+=31;win(F,a,b,LR+.15,TS-.12,0,4,sd&255,[92,94,94])}}}
    SIDES.forEach((s,i)=>{const F2=new Frame(s.q);let c=0;for(const g of s.g){if(c){const q=F2.at(s.S[c],-1.15);mt(MAT.PLAIN,BLK,1.25);const K=F2.sub(s.S[c]-.4,s.S[c]+.4);bake(true,()=>{B.box(K,.02,.78,LR-.05,TS,-1.5,-.8,'flr');B.box(K,.02,.78,LR-.05,TS,-1.5,-1.5,'f')});}c+=g}})}
  crown(C)}
// ribbed concrete plant house on the roof, with its aerials
function crown(C){const p=inset(3.6,4.2),F=wall([...p,p[0]],FT-.5,CT+.1,1);at(C);bake(true,()=>{mt(MAT.CONCRETE,CON,.9);B.panel(F,0,F.L,FT-.5,CT-.25);mt(MAT.CONCRETE,CON,1.05);B.mould(F,0,F.L,[[0,CT-.3],[.2,CT-.3],[.2,CT],[-.3,CT],[-.3,CT-.5]],{m0:0,m1:0});mt(MAT.LEAD,[120,118,112]);poly(p,CT-.3)});
  bake(false,()=>{const br=F.breaks(0,F.L);for(let i=0;i<br.length-1;i++){const l=br[i+1]-br[i],n=Math.max(1,Math.round(l/.66));mt(MAT.CONCRETE,CON,1.08);for(let k=0;k<n;k++){const c=br[i]+l*(k+.5)/n;B.box(F,c-.11,c+.11,FT-.45,CT-.3,0,.2,low?'f':'flr');if(low)B.box(F,c-.11,c-.11+.001,FT-.45,CT-.3,0,.2,'lr')}}
    if(low)return aerials(p,C);mt(MAT.PLAIN,GREY,1.1);const q=inset(4.3,4.9),R=new Frame([...q,q[0]]);for(const h of[CT+.5,CT+.95])B.box(R,0,R.L,h,h+.05,-.025,.025,'ftb');for(let s=.3;s<R.L;s+=2.2)B.box(R,s-.025,s+.025,CT-.3,CT+.95,-.025,.025,'flr');aerials(p,C)})}
const rod=(x,y,h0,h1,r=.05,k=6)=>B.lathe(x,y,[[r,h0],[r,h1],[0,h1]],low?4:k);
function dish(x,y,h,r,yaw,c=[200,198,190]){const a=yaw*PI/180,u=[sin(a),cos(a)],v=[cos(a),-sin(a)],n=low?8:14,ring=(rr,d)=>Array.from({length:n},(_,i)=>{const t=2*PI*i/n;return[x+u[0]*d+v[0]*cos(t)*rr,y+u[1]*d+v[1]*cos(t)*rr,h+sin(t)*rr]});
  const V=(p,nx,ny,nh)=>B.v(p[0],p[1],p[2],nx,ny,nh,p[0],p[2],1/2048,1/2048,1),A=ring(r,.28*r),Z=ring(r,-.35*r);mt(MAT.PLAIN,c);const f=V([x+u[0]*.28*r,y+u[1]*.28*r,h],u[0],u[1],0),g=V([x-u[0]*.55*r,y-u[1]*.55*r,h],-u[0],-u[1],0),fa=A.map(p=>V(p,u[0],u[1],0)),zb=Z.map(p=>V(p,-u[0],-u[1],0)),sa=[],sb=[];for(let i=0;i<n;i++){const t=2*PI*i/n,N=[v[0]*cos(t),v[1]*cos(t),sin(t)];sa.push(V(A[i],...N));sb.push(V(Z[i],...N))}
  for(let i=0;i<n;i++){const j=(i+1)%n;B.tri(f,fa[i],fa[j]);B.tri(g,zb[i],zb[j]);B.tri(sa[i],sb[i],sb[j]);B.tri(sa[i],sb[j],sa[j])}}
function lattice(x,y,h0,h1,w){mt(MAT.PLAIN,[96,94,92]);const P4=[[-w,-w],[w,-w],[w,w],[-w,w]];for(const[a,b]of P4)rod(x+a,y+b,h0,h1,.045,4);const n=Math.round((h1-h0)/(w*2));for(let i=0;i<=n;i++){const h=h0+(h1-h0)*i/n;for(let k=0;k<4;k++){const a=P4[k],b=P4[(k+1)%4];bar3([x+a[0],y+a[1],h],[x+b[0],y+b[1],h],.03);if(i<n&&!low)bar3([x+a[0],y+a[1],h],[x+b[0],y+b[1],h+(h1-h0)/n],.022)}}}
function bar3(a,b,r){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...d),t=d.map(v=>v/l),s=Math.abs(t[2])>.9?[1,0,0]:[t[1],-t[0],0],sl=hyp(...s),u=s.map(v=>v/sl),w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],c=[[1,1],[-1,1],[-1,-1],[1,-1]];
  for(let k=0;k<4;k++){const[p,q]=c[k],[e,f]=c[(k+1)%4],n=[0,1,2].map(j=>u[j]*(p+e)/2+w[j]*(q+f)/2),V=(z,p,q)=>B.v(z[0]+(u[0]*p+w[0]*q)*r,z[1]+(u[1]*p+w[1]*q)*r,z[2]+(u[2]*p+w[2]*q)*r,...n,0,0,1/2048,1/2048,1),i=V(a,p,q),j=V(a,e,f),m=V(b,e,f),o=V(b,p,q);B.tri(i,j,m);B.tri(i,m,o)}}
function aerials(p,C){const F=new Frame([...p,p[0]]),WH=[222,222,218];
  // [place round the edge 0..1, height of the pole, dish radius, dish height]
  for(const[t,h,r,y]of[[.03,2.1,.45,1.2],[.065,3.4,0],[.1,2.6,.55,1.7],[.135,4.6,0],[.17,2.2,0],[.2,1.8,.4,1.1],[.235,3.8,.35,1.5],[.262,2.9,.5,1.9],[.3,2.4,.75,1.2],[.335,1.7,.4,1],[.37,3.1,0],[.41,2.0,.5,1.1],[.45,4.2,0],[.49,2.3,.45,1.3],[.53,3.3,.3,2.0],[.57,2.0,0],[.61,2.7,.5,1.4],[.66,5.2,0],[.7,1.9,.45,1.1],[.745,2.4,.45,1.2],[.77,2.1,.55,1.3],[.82,3.6,0],[.87,2.0,0],[.91,2.8,.4,1.6],[.955,4.0,0]]){const a=F.at(F.L*t,-.05);at(C);mt(MAT.PLAIN,GREY,1.2);rod(a[0],a[1],CT-.5,CT+h,.05);if(h>3&&!low){mt(MAT.PLAIN,WH);for(const e of[-.3,.3])rod(a[0]+a[2]*e,a[1]+a[3]*e,CT+h-1.5,CT+h-.1,.07);bar3([a[0]-a[2]*.3,a[1]-a[3]*.3,CT+h-1],[a[0]+a[2]*.3,a[1]+a[3]*.3,CT+h-1],.03)}
    if(r){const yaw=Math.atan2(a[4],a[5])*180/PI+(h1(t*91)-.5)*50;dish(a[0]+a[4]*.3,a[1]+a[5]*.3,CT+y,r,yaw,h1(t*37)<.3?[70,72,76]:WH)}}
  // radome on its frame, lift housing, tall whips, the two lattice masts low on the river side
  lattice(C[0]-1.5,C[1]-5,CT-.3,CT+2.3,1.05);mt(MAT.PLAIN,WH);B.lathe(C[0]-1.5,C[1]-5,Array.from({length:9},(_,i)=>{const a=-.9+i*(.9+PI/2)/8;return[1.15*cos(a),CT+3.2+1.15*sin(a)]}),low?8:16);
  mt(MAT.PLAIN,GREY,1.15);for(const[x,y,h]of[[3,-2,7.5],[5.5,4,6],[-5,3,5],[1,7,8.2]])B.lathe(C[0]+x,C[1]+y,[[.06,CT-.4],[.05,CT+h*.6],[.02,CT+h],[0,CT+h]],low?4:6);
  const e=SIDES[0],E=new Frame(e.q);for(const s of[14,16.6]){const a=E.at(s,-1.7);lattice(a[0],a[1],FT-.5,FT+4.6,.3);mt(MAT.PLAIN,GREY);bar3([a[0]-1.6,a[1],FT+3.4],[a[0]+1.6,a[1],FT+3.4],.04)}
  const K=new Frame([[C[0]-4,C[1]+4],[C[0]+4,C[1]+2.5]]);mt(MAT.CONCRETE,CON,.8);B.box(K,0,K.L,CT-.3,CT+1.5,-5,0,'flrt');B.box(K,0,K.L,CT-.3,CT+1.5,-5,-5,'f');const K2=new Frame([K.p[1],K.p[0]]);B.panel(K2,0,K2.L,CT-.3,CT+1.5,5)}
// ------------------------------------------------------------------ podium and curved wing
const A0=[-219.18,-2001.8],A1=[-205.13,-1941.2],N0=[-190.83,-1877.1],N1=[-199.65,-1876.59],BK=[-214.44,-1935.79];
const FRONT=[A1,[-198.79,-1923.81],[-196.84,-1916.93],[-192.59,-1899.34],[-191.18,-1886.56],N0],BACK=[N1,[-200.88,-1887.39],[-201.88,-1897.75],[-206.3,-1914.06],[-207.64,-1918.18],BK];
// two glazed storeys between white bands. o.g = ground floor: 'glass' | 'open' | 'wall'
function pod(F,o={}){const g=o.g||'glass',Y0=G-.35,n=Math.max(1,Math.round(F.L/1.935)),w=F.L/n,pr=(a,b,d,e=.0)=>[[-.1,a],[d,a],[d,b],[e-.1,b]];F.k0=o.k0??0;F.k1=o.k1??0;
  bake(true,()=>{mt(MAT.STUCCO,WHT);B.mould(F,0,F.L,[[-.12,L2],[.1,L2],[.1,LU-.06],[.16,LU-.06],[.16,LU],[-.25,LU],[-.25,LR-.1]]);B.mould(F,0,F.L,[[-.1,L0],[.3,L0],[.3,L1-.06],[.24,L1],[-.12,L1]])});
  bake(false,()=>{for(let k=0;k<n;k++){const a=k*w,b=a+w;for(const[y0,y1]of[[L1,LM-.1],[LM+.1,L2]]){sd=(sd*29+k*11+7)&255;win(F,a,b,y0,y1,-.1,4,sd,[198,200,196]);if(k%2===0&&!low){mt(MAT.PLAIN,WHT,.85);B.box(F,a+.06,b-.06,y1-.62,y1-.55,-.1,-.05,'ftb')}}}
    mt(MAT.PLAIN,GREY);B.panel(F,0,F.L,LM-.1,LM+.1,-.06);mt(MAT.PLAIN,WHT,.85);for(const e of[-1,1])B.box(F,0,F.L,LM+e*.12-.035,LM+e*.12+.035,-.1,-.03,low?'f':'ftb');
    for(let k=0;k<=n;k++){const c=Math.min(F.L-.04,Math.max(.04,k*w));mt(MAT.PLAIN,WHT,.92);B.box(F,c-.04,c+.04,L1,L2,-.1,.05,'flr')}
    if(!o.norail){mt(MAT.PLAIN,RAIL);B.box(F,0,F.L,LU+.22,LU+.32,-.42,-.18,'ftb');if(!low)for(let s=.5;s<F.L;s+=1.93){mt(MAT.PLAIN,RAIL,.8);B.box(F,s-.03,s+.03,LU-.5,LU+.22,-.33,-.27,'flr')}}});
  for(const[a,b,t]of o.parts||[[0,F.L,g]]){const d=-1.6;if(t==='open')continue;if(t==='wall'){mt(MAT.BRICK,[150,146,138]);bake(true,()=>B.panel(F,a,b,Y0,L0,0));bake(false,()=>{for(let s=a+2;s<b-2.5;s+=4.6){if(F.breaks(s,s+2.1).length>2)continue;sd+=23;win(F,s,s+2.1,G+1.5,L0-.5,.02,4,sd&255,WHT)}});continue}
    // tall dark glass between stone piers, set back beneath the band
    bake(true,()=>{mt(MAT.GRANITE,[104,98,92]);B.panel(F,a,b,Y0,G+.35,d+.05);mt(MAT.PLAIN,DK);B.panel(F,a,b,L0-.35,L0,d);for(const[s,e]of[[a,1],[b,-1]])B.q(F,[s,Y0,d],[s,Y0,d-5],[s,L0,d-5],[s,L0,d],[-e,0,0],'s')});
    const m=Math.max(1,Math.round((b-a)/2.4)),x=(b-a)/m;bake(false,()=>{for(let k=0;k<m;k++){const u=a+k*x;sd+=41;win(F,u,u+x,G+.35,L0-.35,d,4,sd&255,[70,68,64]);if(k%2===0){mt(MAT.YORK,[150,142,126]);B.box(F,u-.36,u+.36,Y0,L0,d,d+.45,'flr')}}})}}
function podium(){const M=[-211,-1962];at(M);B.R=null;
  // the river front, 62 m straight, then the curve
  let F=wall([A0,A1],G-.4,LU,1);at(F.at(30,0));pod(F,{k0:1,parts:[[0,42.4,'glass'],[56.2,62.1,'glass']]});entrance(F,42.4,56.2);
  const fr=smooth(FRONT,24);for(const[a,b]of[[0,12],[12,24]]){F=wall(fr.slice(a,b+1),L0-.1,LU,1);at(F.p[6]);pod(F,{parts:[],k1:b===24?1:0})}
  F=wall([N0,N1],L0-.1,LU,1);at(N0);pod(F,{parts:[],k0:1,k1:1});
  const bk=smooth(BACK,22);F=wall(bk,L0-.1,LU,1);at(bk[11]);pod(F,{parts:[],k0:1,norail:1});
  F=wall([BK,[-221.21,-1932],[-225.43,-1931.43]],G-.4,LU,1);at(BK);pod(F,{g:'wall',norail:1});
  const wst=[[-240.24,-1931.98],[-240.55,-1932.77],[-241.3,-1947.3],[-248.7,-1960.6],[-252.99,-1969.75]];F=wall(wst,G-.4,LU,1);at(wst[2]);pod(F,{g:'wall',norail:1,k1:1});
  const sw=[[-252.99,-1969.75],[-247.55,-1975.43],[-239.47,-2002.16]];F=wall([sw[0],sw[1]],G-.4,LU,1);at(sw[1]);pod(F,{g:'wall',k0:1});F=wall([sw[1],sw[2]],G-.4,LU,1);at(sw[1]);pod(F,{g:'wall',k1:1});
  F=wall([sw[2],A0],G-.4,LU,1);at(A0);pod(F,{g:'glass',k0:1,k1:1});
  const out=[A0,...fr,N1,...bk.slice(1),[-221.21,-1932],[-225.43,-1931.43],...wst,...sw.slice(1)];at(M);bake(true,()=>{mt(MAT.YORK,[150,146,138]);poly(out,LR);mt(MAT.PLAIN,[196,194,186]);poly(out,L0,-1);
    // the paving runs on beneath the wing
    const fl=[A1,...fr.slice(1),N1,...bk.slice(1)],gh=(x,y)=>(ctx.GH?.(x,y)??G)+.02;mt(MAT.YORK,[176,172,164]);poly(fl,gh)});
  // under the wing: round concrete shafts in two rows, and the stair core
  const P1=new Frame(fr),P2=new Frame(bk),core=[[-198.6,-1898.6],[-197.1,-1889.8]];bake(true,()=>{
    for(let i=0;i<12;i++){const s=3.2+i*(P1.L-5.5)/11,a=P1.at(s,-1.35);at(a);mt(MAT.STUCCO,BUFF);B.lathe(a[0],a[1],[[.29,G-.3],[.29,L0]],low?8:16);const t=P2.L-(s-1)*P2.L/P1.L,b=P2.at(Math.max(1,Math.min(P2.L-1,t)),-1.35);at(b);B.lathe(b[0],b[1],[[.29,G-.3],[.29,L0]],low?8:16);for(const q of[a,b])ctx.colliders.push([q[0],q[1],.45])}
    const u=[core[1][0]-core[0][0],core[1][1]-core[0][1]],l=hyp(...u),v=[u[1]/l,-u[0]/l],c=(p,d)=>[p[0]+v[0]*d,p[1]+v[1]*d],q=[c(core[0],1.6),c(core[1],1.6),c(core[1],-1.6),c(core[0],-1.6)];
    for(let i=0;i<4;i++){const K=wall([q[i],q[(i+1)%4]],G-.3,L0,1);at(q[i]);mt(MAT.STUCCO,[150,148,142]);B.panel(K,0,K.L,G-.3,L0);if(K.L>5&&!low){mt(MAT.PLAIN,DK);B.panel(K,1,2.1,G,G+2.2,.02);mt(MAT.PLAIN,WHT,.6);B.box(K,.92,1,G,G+2.3,0,.05,'flr');B.box(K,2.1,2.18,G,G+2.3,0,.05,'flr')}ctx.colliders.push(['w',...q[i],...q[(i+1)%4]])}
    // wall closing the undercroft against the tower
    const K=wall([[-206.3,-1941.6],[-215.2,-1936.3]],G-.3,L0,1);at(A1);mt(MAT.GRANITE,[104,98,92]);B.panel(K,0,K.L,G-.3,L0);bake(false,()=>{for(let s=.6;s<K.L-2.4;s+=2.5){sd+=19;win(K,s,s+2.3,G+.4,L0-.5,.03,4,sd&255,[90,88,84])}})});
  // flagpoles over the river front
  F=new Frame([A0,A1]);bake(false,()=>{for(const s of[39.6,46.4]){const a=F.at(s,-.62);at(a);mt(MAT.PLAIN,[236,236,232]);B.lathe(a[0],a[1],[[.19,LR],[.19,LU+.9],[.1,LU+1.0],[.085,LU+8],[.06,LU+12.4],[.12,LU+12.45],[.12,LU+12.6],[0,LU+12.65]],low?6:10)}
    // roof-top plant south of the tower
    const K=new Frame([[-231.5,-1976.5],[-226.3,-1976.2]]);at(K.p[0]);mt(MAT.PLAIN,WHT,.8);B.box(K,0,K.L,LR,LR+2.3,-5.2,0,'flrt');const K2=new Frame([[-226.3,-1971],[-231.5,-1971.3]]);B.panel(K2,0,K2.L,LR,LR+2.3)})}
function entrance(F,a,b){const d=-2.4;at(F.at((a+b)/2,0));
  bake(true,()=>{mt(MAT.GRANITE,[86,80,76]);B.panel(F,a,b,G-.35,G+.12,d+.05);for(const[s,e]of[[a,1],[b,-1]])B.q(F,[s,G-.3,d+.8],[s,G-.3,d-1],[s,L0,d-1],[s,L0,d+.8],[e,0,0],'s');mt(MAT.PLAIN,DK);B.panel(F,a,b,L0-1.1,L0,d);
    // black canopy
    mt(MAT.PLAIN,[22,22,25]);B.box(F,a-.4,b-.1,L0-.92,L0+.08,-2.4,.95,'flrtb')});
  bake(false,()=>{const n=8,w=(b-a)/n;for(let k=0;k<n;k++){sd+=57;const dr=k===1||k===3||k===4||k===6;win(F,a+k*w,a+(k+1)*w,G+.12,L0-1.1,d,4,sd&255,[112,110,104]);if(dr&&!low){mt(MAT.PLAIN,[176,172,162]);B.box(F,a+k*w+.05,a+(k+1)*w-.05,G+2.35,G+2.43,d,d+.06,'ftb');B.box(F,a+(k+.5)*w-.03,a+(k+.5)*w+.03,G+.12,G+2.35,d,d+.06,'flr')}if(k){mt(MAT.PLAIN,[120,116,108]);B.box(F,a+k*w-.05,a+k*w+.05,G,L0-1.1,d,d+.1,'flr')}}
    const q=ctx.txt?.('M I L L B A N K   T O W E R','sans');sign(B,F,a+1.1,b-.1,L0-.78,L0-.08,.96,q,[226,222,208])})}
// ------------------------------------------------------------------ the Y-shaped block and the link to the podium
const YF=[[[-214.85,-1883.18],[-228.11,-1875.56]],[[-228.11,-1875.56],[-232.16,-1881.14],[-236.11,-1884.62],[-240.48,-1886.9],[-249.66,-1886.2],[-258.03,-1883.91],[-270.56,-1881.2]],[[-270.56,-1881.2],[-274.75,-1896.19]],[[-274.75,-1896.19],[-250.43,-1902.39],[-245.84,-1905.09],[-242.34,-1909.91],[-240.61,-1914.05],[-240.3,-1921.32]],[[-240.3,-1921.32],[-225.29,-1921.51]],[[-225.29,-1921.51],[-224.91,-1908.44],[-224,-1902.11],[-221.85,-1896.29],[-214.85,-1883.18]]];
function yblock(){const out=[];YF.forEach((p,i)=>{let L=0;for(let k=1;k<p.length;k++)L+=hyp(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]);const q=p.length>2?smooth(p,Math.round(L/3)):p,F=wall(q,YG-.4,YT,1.1,1,1),n=q.length>2?(q.length-1)*2:Math.round(F.L/1.5);out.push(...q.slice(0,-1));
    const X=k=>q.length>2?(k%2?(F.S[k>>1]+F.S[(k>>1)+1])/2:F.S[k>>1]):F.L*k/n;at(q[q.length>>1]);
    bake(true,()=>{mt(MAT.STUCCO,WHT);B.mould(F,0,F.L,[[-.1,YB],[.16,YB],[.16,YT-.08],[.22,YT-.08],[.22,YT],[-.3,YT],[-.3,YT-.9]]);for(let j=1;j<8;j++){const y=YB-j*YP;mt(MAT.STUCCO,WHT);B.mould(F,0,F.L,[[-.1,y],[.16,y],[.16,y+.62],[-.1,y+.66]])}});
    bake(false,()=>{for(let j=0;j<8;j++){const y1=YB-j*YP,y0=j===7?YG+.5:y1-YP+.66;mt(MAT.PLAIN,[38,44,48]);B.panel(F,0,F.L,j===7?YG-.4:y0,y0+.75,-.06);for(let k=0;k<n;k++){sd=(sd*37+k*5+3)&255;win(F,X(k),X(k+1),y0+.75,y1,-.08,4,sd,[150,156,158])}if(!low){mt(MAT.PLAIN,WHT,.8);B.box(F,0,F.L,y0+.72,y0+.79,-.08,-.02,'ft')}}
      mt(MAT.PLAIN,[176,182,182]);for(let k=0;k<=n;k++){const c=Math.min(F.L-.03,Math.max(.03,X(k)));B.box(F,c-.03,c+.03,YG-.3,YB,-.08,.02,low?'f':'flr')}})});
  const C=[-236,-1899];at(C);bake(true,()=>{mt(MAT.LEAD,[132,130,124]);poly(out,YT-.55)});
  // plant houses
  const box=(x,y,yaw,l,w,h,lv)=>{const a=yaw*PI/180,u=[sin(a),cos(a)],v=[u[1],-u[0]],c=(p,q)=>[x+u[0]*p+v[0]*q,y+u[1]*p+v[1]*q],q=[c(-l/2,w/2),c(l/2,w/2),c(l/2,-w/2),c(-l/2,-w/2)];bake(true,()=>{for(let i=0;i<4;i++){const K=new Frame([q[i],q[(i+1)%4]]);mt(MAT.PLAIN,WHT,.92);B.panel(K,0,K.L,YT-.6,YT+h);B.box(K,-.12,K.L+.12,YT+h-.18,YT+h,0,.12,'ftb');if(lv){mt(MAT.PLAIN,DK,1.4);for(let s=1;s<K.L-3;s+=4.4){B.panel(K,s,s+2.8,YT+.5,YT+h-.6,.02);if(!low){mt(MAT.PLAIN,GREY,.8);for(let y=YT+.7;y<YT+h-.7;y+=.3)B.box(K,s,s+2.8,y,y+.08,.02,.07,'ft');mt(MAT.PLAIN,DK,1.4)}}}}mt(MAT.LEAD,[140,138,132]);poly(q,YT+h)})};
  box(-252,-1892.6,-77,26,6.5,2.6,1);box(-234,-1896,15,13,8,3.4,1);box(-233.5,-1895.5,15,6,5,5.2,0);
  bake(false,()=>{mt(MAT.PLAIN,GREY,1.1);for(const[x,y,h]of[[-231,-1899,7.6],[-238,-1892,6.8],[-262,-1888,4.5]])rod(x,y,YT,YT+h);dish(-229.5,-1900.5,YT+4.2,.6,130)});
  // link
  for(const p of[[[-225.43,-1931.43],[-225.29,-1921.51]],[[-240.3,-1921.32],[-240.24,-1931.98]]]){const F=wall(p,G-.4,14.2,1);at(p[0]);bake(true,()=>{mt(MAT.STUCCO,WHT,.95);B.panel(F,0,F.L,G-.4,G+.5);for(const y of[7.3,10.6,13.6])B.box(F,0,F.L,y-.35,y+.35,-.1,.1,'ftb');B.panel(F,0,F.L,13.6,14.2)});bake(false,()=>{for(const[y0,y1]of[[G+.5,6.95],[7.65,10.25],[10.95,13.25]])for(let k=0;k<5;k++){sd+=43;win(F,F.L*k/5,F.L*(k+1)/5,y0,y1,-.04,4,sd&255,[170,174,174])}})}
  at([-233,-1927]);bake(true,()=>{mt(MAT.LEAD,[132,130,124]);poly([[-225.43,-1931.43],[-225.29,-1921.51],[-240.3,-1921.32],[-240.24,-1931.98]],14.15)});
  ctx.colliders.push(...out.map((p,i)=>['w',...p,...out[(i+1)%out.length]]));const lk=[[[-225.43,-1931.43],[-225.29,-1921.51]],[[-240.3,-1921.32],[-240.24,-1931.98]]];for(const[a,b]of lk)ctx.colliders.push(['w',...a,...b])}
// ------------------------------------------------------------------ plan: what leaves the ordinary map
const OUT=[[A0,A1,...FRONT.slice(1),N1,...BACK.slice(1),[-221.21,-1932],[-225.4,-1931.4],[-225.29,-1921.51],...YF[5].slice(1),[-228.11,-1875.56],...YF[1].slice(1),...YF[3],[-240.24,-1931.98],[-240.93,-1947.36],[-248.33,-1960.67],[-252.99,-1969.75],[-247.55,-1975.43],[-239.47,-2002.16]]];
const inside=(x,y,e=0)=>{for(const p of OUT){let c=false,near=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;if(e>0){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));if(hyp(x-a[0]-dx*t,y-a[1]-dy*t)<e)near=true}}if(c||near)return true}return false};
export function plan(c){ctx=c;const D=c.D;for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='millbank';
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!inside(t[0],t[1],1.5));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const k of['person','lamp','bench','car','bin','cab','bike'])if(c.inst?.[k])c.inst[k]=c.inst[k].filter(q=>!inside(q[0],q[1],.3))}
function colliders(){const C=p=>{for(let i=0;i<p.length-1;i++)ctx.colliders.push(['w',...p[i],...p[i+1]])},F=new Frame([A0,A1]),q=(s,d)=>{const a=F.at(s,d);return[a[0],a[1]]};C([[-239.47,-2002.16],q(0,0),q(0,-1.5),q(42.4,-1.5),q(42.4,-2.4),q(56.2,-2.4),q(56.2,-1.5),q(62,-1.5),[-206.3,-1941.6],BK,[-221.21,-1932],[-225.43,-1931.43]]);C([[-240.24,-1931.98],[-240.93,-1947.36],[-248.33,-1960.67],[-252.99,-1969.75],[-247.55,-1975.43],[-239.47,-2002.16]])}
export function build(c){ctx=c;B=c.B;low=B.low?1:0;B.R=null;B.flag=0;B.ao=1;B.emis=0;sd=1;const T=(n,f)=>{if(!globalThis.PROF)return f();const c=()=>{let t=0;for(const q of B.chunks.values())t+=q.tris;return t},a=c();f();console.log(n,c()-a)};
  T('tower',tower);T('podium',podium);T('yblock',yblock);colliders();B.bake=false;B.R=null}
