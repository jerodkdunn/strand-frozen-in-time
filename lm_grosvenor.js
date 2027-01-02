// The Grosvenor Hotel (1862, now The Clermont Victoria) along Buckingham Palace Road: yellow brick and carved stone, an end pavilion at each end with a swelling French roof,
// an arcaded lantern and two square lead domes, and a seventeen-bay range between them.
// Plan (x,y): from the corner of Buckingham Palace Road and the forecourt, x runs east along the forecourt front, y runs south along the road. Set out from two matched photographs, the map and the laser survey.
import{MAT}from'./builder.js?v=9e65f2b7';
import{glass,sign}from'./facade.js?v=9e65f2b7';
import*as K from'./lm_vickit.js?v=9e65f2b7';
const{PI,cos,sin,mt,tone,bake,fr,op,wall,chan,extr,arc,sweep,key,corn,strg,surr,slope,leaves,rail,blk,P,solid,lump}=K;
const BK=[118,106,87],ST=[150,141,122],CV=[144,135,118],WH=[206,201,188],SLT=[70,72,71],LD=[112,113,112],COP=[112,160,136],IR=[34,35,37];
let ctx,B,low;
const W=24.5,L=82.2,PD=10.7,N=17,BW=(L-2*PD)/N,SB=1.5,G=4.75;
const H=(x,y)=>P(-33.4+x+.0171*y,13.3+y),at=(x,y,k='hero')=>B.sel(...H(x,y),k),F2=(x0,y0,x1,y1,hb,ht,res)=>fr(H(x0,y0),H(x1,y1),hb,ht,res);
const st=(k=1)=>mt(MAT.ASHLAR,tone(ST,k)),br=(k=1)=>mt(MAT.BRICK,tone(BK,k)),cv=(k=1)=>mt(MAT.ASHLAR,tone(CV,k));
const M={m0:1,m1:1};
// pierced or carved parapet panel: a row of discs and leaves
function fret(F,a,z,h0,h1,d,c=CV){const m=(h0+h1)/2,r=(h1-h0)*.36;mt(MAT.ASHLAR,tone(c,.66));B.panel(F,a,z,h0,h1,d);mt(MAT.ASHLAR,tone(c,1.12));if(low)return;const n=Math.max(1,Math.round((z-a)/(r*3.1)));for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;arc(F,s,m,r*.62,r,d,d+.06,0,2*PI,8);if(i<n-1)lump(B,F,s+(z-a)/n/2,m,r*.3,r*.8,.06,d,i%2?.5:-.5)}}
// a roundel with a bust looking out of it
const BUST=[];
function roundel(F,c,h,r,d){mt(MAT.ASHLAR,tone(CV,.72));arc(F,c,h,0,r,d,d+.02,0,2*PI,low?8:12,1,{f:1});cv(1.08);sweep(F,c,h,[[r*.84,d+.02],[r*.86,d+.12],[r*.95,d+.14],[r*1.04,d+.08],[r*1.06,d]],0,2*PI,low?6:12);const q=F.at(c,d+.03);BUST.push([q[0],q[1],h-r*.78,(Math.atan2(q[4],q[5])*180/PI+360)%360,r])}
// the pattern of one front: xs bay centres, w half width of the openings
function front(F,a,z,xs,o={}){const g=o.g||0,pv=!o.range,mo=o.m||M,hb=o.hb||0;
  // ---- ground floor: channelled stone, round-headed windows, keystone heads and garlands
  if(!hb){const og=xs.map((x,i)=>op(x,o.door===i?1.15:.95,o.door===i?G:6.35,9.5,{r:o.door===i?1.15:.95,D:.42,f:WH,g:o.door===i?6:3}));st();chan(F,a,z,5.9,9.98,0,og,{c:.46});mt(MAT.ASHLAR,tone(WH,.94));wall(F,a,z,G-.6,5.9,.1,og.filter(p=>p.y0<5.5));B.box(F,a,z,5.82,5.95,0,.16,'ft');
    for(const p of og){const c=(p.a+p.z)/2;st(1.02);sweep(F,c,p.sp,[[p.z-c,-.02],[p.z-c+.1,.05],[p.z-c+.26,.06],[p.z-c+.3,0]],0,PI,12);if(!low)key(F,c,9.35,10.0,.14,.22,0,.26);cv(1.05);lump(B,F,c,9.72,.2,.28,.24,.16)}
    st();strg(F,a,z,9.95,.3,.12,0,mo);if(!low){cv();for(const x of xs)for(const e of[-1,1])for(let i=0;i<6;i++){const u=i/5;lump(B,F,x+e*(.32+u*1.1),9.66-.3*Math.sin(u*PI),.118,.118,.12,.02,e*u)}}
    // first-floor balcony
    st(1.04);bake(()=>{strg(F,a,z,10.2,.42,1.02,0,mo)});if(!low)for(let i=0,n=Math.round((z-a)/1.15);i<n;i++){const c=a+(i+.5)*(z-a)/n;B.box(F,c-.11,c+.11,9.95,10.25,0,.78,'flrb')}
    st();B.mould(F,a,z,[[.72,10.62],[.84,10.62],[.84,10.78]],mo);B.mould(F,a,z,[[.84,10.78],[.84,11.5]],mo);B.mould(F,a,z,[[.84,11.5],[.92,11.52],[.92,11.66],[.62,11.66],[.62,10.64]],mo);
    for(const[i,x]of xs.entries()){const p=(xs[1]-xs[0])/2;fret(F,x-p+.3,x+p-.3,10.84,11.46,.845,CV);st(1.03);B.box(F,x-p-.3,x-p+.3,10.64,11.72,.6,.93,low?'f':'flrt')}}
  // ---- first floor: arched windows between brick piers
  const w1=pv?.9:.82,o1=xs.map(x=>op(x,w1,10.72,15.35,{r:w1,D:.34,f:WH,g:3})),F1=hb||10.3;if(F1<15){br();wall(F,a,z,F1,15.95,0,o1);}
  if(F1<15)for(const p of o1){const c=(p.a+p.z)/2;st();sweep(F,c,p.sp,[[w1,.02],[w1+.1,.08],[w1+.3,.1],[w1+.38,.04],[w1+.5,.04],[w1+.54,0]],0,PI,14);if(!low)for(const e of[-1,1])B.box(F,...(e<0?[p.a-.16,p.a]:[p.z,p.z+.16]),10.7,14.2,0,.05,'flr')}
  const seg=(y0,y1,x,d,m)=>{let s=a;for(const p of [...m,{a:z,z:z}]){if(p.a>s+.02)strg(F,s,p.a,y0,y1-y0,x,d,{m0:s===a?mo.m0:0,m1:p.a===z?mo.m1:0});s=p.z}};
  if(F1<15){st();seg(14.18,14.5,.1,0,o1.map(p=>({a:p.a-.02,z:p.z+.02})));if(!low){cv();seg(13.82,14.1,.06,0,o1)}
    cv(.96);for(let i=0;i<xs.length-1;i++){const c=(xs[i]+xs[i+1])/2;roundel(F,c,pv?15.2:15.22,pv?.46:.36,.02)}if(!low)for(const[s,e]of[[a,1],[z,-1]]){if(Math.abs(s-(e>0?xs[0]:xs[xs.length-1]))>1.6)for(let i=0;i<5;i++)lump(B,F,s+e*(.35+(i%3)*.38),14.8+(i>>1)*.38,.26,.22,.1,.02,i)}}
  // ---- second-floor balcony with its iron rail
  if(F1<16){st(1.04);bake(()=>strg(F,a,z,15.72,.4,.9,0,mo));if(!low)for(const x of xs)for(const e of[-1,1]){const c=x+e*(w1+.42);B.box(F,c-.1,c+.1,15.05,15.8,0,.34,'flr');B.box(F,c-.1,c+.1,15.45,15.8,.3,.72,'flrb')}
    const r0=mo.m0?-.8:a,r1=mo.m1?z+.8:z;rail(F,r0,r1,16.15,1.05,.8,IR,.2);if(!low){mt(MAT.PLAIN,IR);B.flag=10;B.q(F,[r0,16.3,.8],[r1,16.3,.8],[r1,16.95,.8],[r0,16.95,.8],[0,0,1]);B.flag=0}}
  // ---- second floor
  const w2=pv?.84:.8,o2=xs.map(x=>op(x,w2,Math.max(16.16,hb),20.35,{r:w2,D:.34,f:WH,g:3})),F2_=Math.max(15.95,hb);br();wall(F,a,z,F2_,21.4,0,o2);
  for(const p of o2){const c=(p.a+p.z)/2;st();surr(F,p,0,.2,.06);if(pv){for(const e of[-1,1]){const s=c+e*1.42;B.box(F,s-.14,s+.14,19.7,20.75,0,.26,low?'f':'flrb');if(!low){B.box(F,s-.12,s+.12,20.2,20.75,.26,.5,'flrb');lump(B,F,s,19.6,.15,.22,.18,0)}}bake(()=>B.mould(F,c-1.78,c+1.78,[[0,20.72],[.42,20.78],[.46,20.9],[.62,20.98],[.62,21.08],[0,21.16]],M))}}
  if(!pv){ // long brackets carry a continuous shelf over the range's second-floor windows
    st(.94);for(let i=0;i<=xs.length;i++){const s=i<xs.length?xs[i]-BW/2:xs[i-1]+BW/2;if(s<a+.1||s>z-.1)continue;B.box(F,s-.36,s+.36,16,20.1,0,.14,low?'f':'flr');for(const e of low?[0]:[-.62,0,.62]){B.box(F,s+e-.12,s+e+.12,19.55,20.85,0,.3,'flrb');B.box(F,s+e-.12,s+e+.12,20.2,20.85,.3,.56,'flrb')}}
    bake(()=>strg(F,a,z,20.82,.42,.74,0,{m0:0,m1:0}))}
  // ---- dentilled string, third floor
  st();strg(F,a,z,21.38,.62,.34,0,mo);if(!low)for(let i=0,n=Math.round((z-a)/.34);i<n;i++){const c=a+(i+.5)*(z-a)/n;B.box(F,c-.08,c+.08,21.42,21.62,0,.24,'flrb',.9)}
  const w3=pv?.8:.78,o3=xs.map(x=>op(x,w3,22.12,24.1,{D:.3,f:WH,g:3}));br();wall(F,a,z,21.95,25.2,0,o3);for(const p of o3){st();surr(F,p,0,.3,.07,{s:.14});if(!low)B.box(F,p.a-.42,p.z+.42,24.4,24.56,0,.16,'flrtb')}
  if(!pv){st();for(let i=0;i<=xs.length;i++){const s=i<xs.length?xs[i]-BW/2:xs[i-1]+BW/2;if(s<a+.1||s>z-.1)continue;B.box(F,s-.34,s+.34,21.98,25.1,0,.13,low?'f':'flr');B.box(F,s-.42,s+.42,24.75,25.05,0,.2,low?'f':'flrb')}}
  st(1.02);strg(F,a,z,25.12,.4,.36,0,mo);if(!low){cv(.9);leaves(F,a,z,25.05,.09,.06)}
  // ---- top floor: an arcade, carved spandrels and busts
  const w4=pv?.9:.84,c4=pv?27.98:28.0,o4=xs.map(x=>op(x,w4,25.58,c4,{r:w4,D:.36,f:WH,g:3}));br();wall(F,a,z,25.5,29.1,0,o4);
  for(const p of o4){const c=(p.a+p.z)/2;st(1.03);sweep(F,c,p.sp,[[w4,.02],[w4+.1,.1],[w4+.36,.12],[w4+.42,.05],[w4+.6,.05],[w4+.7,.14],[w4+.82,.1],[w4+.84,0]],0,PI,14);if(!low)for(const e of[-1,1])B.box(F,...(e<0?[p.a-.14,p.a]:[p.z,p.z+.14]),25.5,26.95,0,.05,'flr')}
  const band=o4.map(p=>({a:p.a-.02,z:p.z+.02}));st();seg(26.95,27.25,.14,0,band);if(!low){cv(.95);seg(26.7,26.92,.07,0,band)}
  for(let i=-1;i<xs.length;i++){const c=i<0?(a+xs[0]-1.3)/2:i===xs.length-1?(z+xs[i]+1.3)/2:(xs[i]+xs[i+1])/2;if(i>=0&&i<xs.length-1&&pv){cv();roundel(F,c,28.08,.6,.03);if(!low)for(const[u,v]of[[-.72,28.72],[.72,28.72],[-.42,27.5],[.42,27.5]])lump(B,F,c+u,v,.24,.2,.1,.02,u*2)}
    else if(pv){cv();if(low)lump(B,F,c,28.2,.7,.7,.08,.02);else for(let j=0;j<9;j++)lump(B,F,c+((j%3)-1)*.55,27.5+(j/3|0)*.56,.3,.26,.13,.02,j*1.1)}
    else if(i>=0&&i<xs.length-1){st(1.03);B.box(F,c-.3,c+.3,25.52,26.6,0,.12,low?'f':'flr');cv(1.06);if(low)B.box(F,c-.44,c+.44,26.6,27.3,0,.34,'f');else{B.mould(F,c-.32,c+.32,[[.12,26.5],[.3,26.9],[.42,27.1],[.42,27.3],[0,27.32]],M);for(const u of[-.22,0,.22])lump(B,F,c+u,26.82,.13,.24,.2,.16)}roundel(F,c,28.22,.42,.02)}}
  // ---- carved frieze and the deep bracketed cornice
  st();strg(F,a,z,28.98,.34,.24,0,mo);cv(.86);B.mould(F,a-0,z,[[.05,29.3],[.05,30.25]],mo);cv(1.05);if(!low)for(let i=0,n=Math.round((z-a)/.6);i<n;i++){const c=a+(i+.5)*(z-a)/n;lump(B,F,c,29.78+(i%2?.14:-.14),.27,.2,.13,.05,i%2?.7:-.7)}
  st();strg(F,a,z,30.25,.5,.3,0,mo);st(.62);B.mould(F,a,z,[[0,30.7],[0,32.05]],mo);{const n=Math.max(2,Math.round((z-a)/(low?1.8:.92)));for(let i=0;i<=n;i++){const c=Math.min(z-.12,Math.max(a+.12,a+i*(z-a)/n));st(.95);B.box(F,c-.12,c+.12,30.8,31.5,0,.3,low?'f':'flrb');B.box(F,c-.13,c+.13,31.45,32.05,0,.86,low?'f':'flrb');if(!low&&i<n){mt(MAT.PLAIN,[40,40,42]);if(i%2)B.panel(F,c+.3,c+(z-a)/n-.3,30.95,31.7,.02)}}}
  st(1.02);bake(()=>corn(F,a,z,31.95,1.08,1.16,0,{...mo,wx:.72,u:.2}))}
// curved slate roof round a pavilion, its lantern and the two domes. Insets grow from the eaves to the lantern's foot
const PR=[[0,34.7],[.05,36.4],[.16,38.2],[.38,39.9],[.68,41.3],[1,42.15]];
function crown(Y,sg){ // Y(y): pavilion depth 0..PD to plan y; sg +1 north, -1 south
  const Hh=(x,y,h)=>{const p=H(x,Y(y));return[p[0],p[1],h]},IN=[4.2,3.4,4.2,1.9],q=(a,b,c,d)=>{let n=[(b[1]-a[1])*(d[2]-a[2])-(b[2]-a[2])*(d[1]-a[1]),(b[2]-a[2])*(d[0]-a[0])-(b[0]-a[0])*(d[2]-a[2]),(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])];const l=Math.hypot(...n)||1;n=n.map(v=>v/l);const C=H(W/2,Y(5.5)),m=[(a[0]+c[0])/2,(a[1]+c[1])/2];if(n[0]*(m[0]-C[0])+n[1]*(m[1]-C[1])+n[2]*.3<0)n=n.map(v=>-v);const L2=Math.hypot(b[0]-a[0],b[1]-a[1]);const I=[[a,0,a[2]],[b,L2,b[2]],[c,L2,c[2]],[d,0,d[2]]].map(([v,u,w])=>B.v(v[0],v[1],v[2],n[0],n[1],n[2],u,w,1));const g=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);void g;const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],nn=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];if(nn[0]*n[0]+nn[1]*n[1]+nn[2]*n[2]>=0){B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}else{B.tri(I[0],I[2],I[1]);B.tri(I[0],I[3],I[2])}};
  const e=.5,R=k=>[e+IN[0]*k,e+IN[1]*k,W-e-IN[2]*k,PD+1.3-IN[3]*k-e],c4=(k,h)=>{const[x0,y0,x1,y1]=R(k);return[Hh(x0,y0,h),Hh(x1,y0,h),Hh(x1,y1,h),Hh(x0,y1,h)]};
  at(W/2,Y(5));bake(()=>{for(let i=0;i<PR.length-1;i++){const a=c4(...PR[i]),b=c4(...PR[i+1]);mt(MAT.SLATE,SLT);for(let j=0;j<4;j++)q(a[j],a[(j+1)%4],b[(j+1)%4],b[j]);if(!low){mt(MAT.LEAD,LD);for(let j=0;j<4;j++){const C=H(W/2,Y(5.5)),o=(p,k)=>{const d=Math.hypot(p[0]-C[0],p[1]-C[1]);return[p[0]+(p[0]-C[0])/d*.1+k*(C[1]-p[1])/d*.16,p[1]+(p[1]-C[1])/d*.1-k*(C[0]-p[0])/d*.16,p[2]+.05]};q(o(a[j],-1),o(a[j],1),o(b[j],1),o(b[j],-1))}}}});
  // lantern: a wing under each dome, a lower arcade between
  const y0=3.9,y1=9.4,X0=4.3,X1=10,X2=14.5,X3=20.2,loop=(x0,a,x1,b)=>{const c=[[x1,a],[x0,a],[x0,b],[x1,b]];if(sg<0)c.reverse();return c.map((p,i)=>{const n=c[(i+1)%4];return F2(p[0],Y(p[1]),n[0],Y(n[1]),0,0)})};
  const arcade=(x0,a,x1,b,top,nA)=>loop(x0,a,x1,b).forEach((F,i)=>{const n=Math.max(3,Math.round(F.L/1.02));void nA;void i;mt(MAT.LEAD,tone(LD,.8));bake(()=>wall(F,0,F.L,42,top,0,Array.from({length:n},(_,j)=>op(F.L*(j+.5)/n*.86+F.L*.07,.27,42.98,44.15,{r:.27,D:.3,k:'dark',f:[26,27,30],rc:tone(LD,.6)}))));B.mould(F,0,F.L,[[.3,42],[.3,42.35],[.12,42.5],[.12,42.78],[.2,42.84],[.2,42.95],[0,42.98]],M);mt(MAT.LEAD,tone(LD,.72));B.mould(F,0,F.L,[[0,top-.42],[.14,top-.36],[.14,top-.2],[.38,top-.12],[.38,top],[-.2,top+.04]],M);if(!low){mt(MAT.LEAD,tone(LD,.95));for(let j=0;j<=n;j++){const c=F.L*.07+F.L*.86*j/n;B.box(F,c-.09,c+.09,42.98,43.85,0,.07,'flr')}}});
  arcade(X0,y0,X1,y1,44.95);arcade(X2,y0,X3,y1,44.95);arcade(X1-.1,y0+.55,X2+.1,y1-.55,44.55);mt(MAT.LEAD,LD);B.poly([H(X1-.1,Y(y0+.5)),H(X2+.1,Y(y0+.5)),H(X2+.1,Y(y1-.5)),H(X1-.1,Y(y1-.5))],[],44.56,1,ctx.triF);
  for(const[a,b]of[[X0,X1],[X2,X3]]){const cx=(a+b)/2,cy=(y0+y1)/2,r=2.72,n=low?4:8,c=k=>{const t=k*PI/2/n,R=r*cos(t)+.02,h=44.98+2.95*sin(t);return[[cx-R,cy-R],[cx+R,cy-R],[cx+R,cy+R],[cx-R,cy+R]].map(p=>Hh(p[0],p[1],h))};mt(MAT.LEAD,tone(LD,1.08));bake(()=>{for(let i=0;i<n;i++){const p=c(i),s=c(i+1);for(let j=0;j<4;j++)q(p[j],p[(j+1)%4],s[(j+1)%4],s[j])}});
    if(!low){mt(MAT.LEAD,tone(LD,1.3));const C=H(cx,Y(cy));for(let i=0;i<n;i++){const p=c(i),s=c(i+1);for(let j=0;j<4;j++)for(const[u,w]of[[0,.07],[.2,.03],[.4,.03],[.6,.03],[.8,.03]]){const L3=(A,D,t)=>A.map((v,k)=>v+(D[k]-v)*t),f=(A,D,t)=>{const o=L3(A,D,t),d=Math.hypot(o[0]-C[0],o[1]-C[1])||1;return[o[0]+(o[0]-C[0])/d*.035,o[1]+(o[1]-C[1])/d*.035,o[2]+.035]},wd=w/(2*Math.max(.3,r*cos(i*PI/2/n)));q(f(p[j],p[(j+1)%4],u-wd),f(p[j],p[(j+1)%4],u+wd),f(s[j],s[(j+1)%4],u+wd),f(s[j],s[(j+1)%4],u-wd))}}}
    const t=H(cx,Y(cy));if(sg>0){mt(MAT.LEAD,COP);B.lathe(t[0],t[1],[[.34,47.8],[.2,47.95],[.34,48.1],[.42,48.35],[.34,48.6],[.16,48.75],[.17,48.95],[.38,49.75],[.5,49.95],[.3,50.1],[.17,50.9],[.08,52.2],[0,53.4]],8)}else{mt(MAT.LEAD,LD);B.lathe(t[0],t[1],[[.3,47.85],[.14,48],[.12,48.2],[.4,48.45],[.46,48.75],[.34,49.05],[0,49.2]],8)}}}
// windows in a pavilion roof
function roofWindows(F,xs){for(const x of xs){mt(MAT.STUCCO,WH);blk(F,x-.95,x+.95,34.95,36.5,-1.2,-.34,'lrt');wall(F,x-.95,x+.95,34.95,36.5,-.34,[op(x,.62,35.15,36.3,{D:.14,f:WH,g:3})]);surr(F,op(x,.62,35.15,36.3),-.34,.12,.05);
    const u=.9;mt(MAT.STUCCO,WH);blk(F,x-u,x+u,37.8,39.9,-2.6,-.58,'lr');wall(F,x-u,x+u,37.8,40.0,-.58,[op(x,.58,38.05,39.75,{r:.3,D:.16,f:WH,g:3})]);
    arc(F,x,39.72,.58,1.02,-2.9,-.5,0,PI,low?5:10,.86);arc(F,x,39.72,1.0,1.18,-2.9,-.34,0,PI,low?5:10,.86);for(const e of[-1,1]){B.box(F,x+e*1.1-.24,x+e*1.1+.24,39.6,39.78,-1.6,-.3,low?'f':'flrtb');if(!low){B.box(F,x+e*.8-.1,x+e*.8+.1,37.8,39.6,-.58,-.5,'flr');lump(B,F,x+e*.4,39.95,.2,.16,.12,-.5,e)}}lump(B,F,x,40.15,.3,.26,.18,-.5);B.box(F,x-1,x+1,37.68,37.84,-.7,-.42,low?'f':'flrtb')}}
function parapet(F,a,z,xs){const p=xs.length>1?(xs[1]-xs[0])/2:2;st(.85);B.mould(F,a,z,[[.4,33.0],[.05,33.12],[.05,33.8]],M);st();B.mould(F,a,z,[[.05,33.8],[.05,34.72],[.16,34.76],[.16,34.9],[-.25,34.9],[-.25,33.4]],M);for(const x of xs)fret(F,x-p+.35,x+p-.35,33.92,34.6,.055,tone(CV,1.1))}
// one end pavilion, mirrored for the south end
function pavilion(south){const Y=south?y=>L-y:y=>y,dir=south?[[0,0,W,0],[W,0,W,PD],[0,PD,0,0]]:[[W,0,0,0],[W,PD,W,0],[0,0,0,PD]],c5=[-8.84,-4.42,0,4.42,8.84].map(u=>W/2+u),c2=[3.15,7.75];
  const A=F2(dir[0][0],Y(dir[0][1]),dir[0][2],Y(dir[0][3]),G,34.9,.55),E=F2(dir[1][0],Y(dir[1][1]),dir[1][2],Y(dir[1][3]),G,34.9,.7),R=F2(dir[2][0],Y(dir[2][1]),dir[2][2],Y(dir[2][3]),G,34.9,.55);
  const xa=south?c5:c5.map(x=>W-x).reverse(),xe=(south?c2:c2.map(y=>PD-y).reverse()),xr=south?c2.map(y=>PD-y).reverse():c2;
  at(W/2,Y(0));front(A,0,A.L,xa,{hb:south?15.95:0});parapet(A,0,A.L,xa);roofWindows(A,[-8.3,-4.15,0,4.15,8.3].map(u=>A.L/2+u));
  at(W,Y(5));front(E,0,E.L,xe,{hb:south?15.95:0});parapet(E,0,E.L,xe);roofWindows(E,[E.L/2+(south?-.9:.9)]);
  at(0,Y(5));front(R,0,R.L,xr);parapet(R,0,R.L,xr);roofWindows(R,[R.L/2+(south?.9:-.9)]);
  solid(A,0,A.L);solid(E,0,E.L);solid(R,0,R.L);
  // short returns where the pavilion stands proud of the range
  for(const[x0,x1]of[[0,SB],[W,W-1.4]]){const T=south!==(x0===0)?F2(x0,Y(PD),x1,Y(PD),G,34.9):F2(x1,Y(PD),x0,Y(PD),G,34.9);at(x0,Y(PD));st(.96);B.panel(T,0,T.L,G-.5,33,0);B.panel(T,0,T.L,33,34.9,-.1)}
  // pavilion roof above the range behind it
  at(W/2,Y(PD));{const T=south?F2(0,Y(PD+.8),W,Y(PD+.8),0,0):F2(W,Y(PD+.8),0,Y(PD+.8),0,0);void T}
  mt(MAT.LEAD,tone(LD,.8));B.poly([H(.2,Y(.2)),H(W-.2,Y(.2)),H(W-.2,Y(PD+.9)),H(.2,Y(PD+.9))],[],34.3,1,ctx.triF);crown(Y,south?-1:1)}
function range(){const y0=PD,y1=L-PD,F=F2(SB,y0,SB,y1,G,33,.6),xs=Array.from({length:N},(_,i)=>(i+.5)*BW),D=11;at(SB,L/2);front(F,0,F.L,xs,{range:1,m:{m0:0,m1:0},door:D});
  // eaves, scroll-sided dormers, slate slope and the flat behind it
  st(.9);B.box(F,0,F.L,33.0,33.5,-.4,.5,'ft');mt(MAT.SLATE,SLT);bake(()=>{slope(F,0,F.L,33.5,-.2,36.7,-2.2)});mt(MAT.LEAD,tone(LD,.95));B.box(F,0,F.L,36.62,36.84,-2.5,-2.05,'ftb');
  for(const x of xs){mt(MAT.STUCCO,WH);blk(F,x-.82,x+.82,33.5,36.2,-2.4,-.12,'lr');wall(F,x-.82,x+.82,33.5,36.3,-.12,[op(x,.56,34.0,35.85,{r:.28,D:.16,f:WH,g:3})]);arc(F,x,36.1,.5,1.0,-2.6,-.02,0,PI,low?5:9,.95);arc(F,x,36.1,0,.5,-.2,-.1,0,PI,low?4:8,.95,{f:1});for(const e of[-1,1]){if(low)B.box(F,x+e*.98-.16,x+e*.98+.16,33.5,34.8,-.3,-.1,'f');else{extr(F,[[x+e*.8,33.5],[x+e*1.32,33.5],[x+e*1.3,33.85],[x+e*1.0,34.3],[x+e*.9,35.2],[x+e*.8,35.6]],-.34,-.1);K.coil(F,x+e*1.08,33.85,.24,-.36,-.04,e,PI/2,1.3)}B.box(F,x+e*.9-.2,x+e*.9+.2,36.0,36.16,-.9,.02,low?'f':'flrtb')}lump(B,F,x,36.5,.3,.3,.16,-.1)}
  solid(F,0,F.L,[op(xs[D],1.15,G,9)]);
  // flat roof with the stacks the laser survey shows along its spine
  const E=F2(W-1.4,y1,W-1.4,y0,G,33.6,.8);at(W,L/2);mt(MAT.BRICK,tone(BK,.84));const ox=Array.from({length:N},(_,i)=>(i+.5)*BW);bake(()=>wall(E,0,E.L,14,33.6,0,ox.flatMap(x=>[[16.4,18.6],[19.8,22],[23.2,25.3],[26.6,28.5],[29.7,31.4]].map(([a,b])=>op(x,.58,a,b,{D:.16})))));st(.9);bake(()=>corn(E,0,E.L,32.7,.9,.5,0));
  mt(MAT.LEAD,tone(LD,.78));const z=(a,b,h)=>B.poly([H(a,y0),H(b,y0),H(b,y1),H(a,y1)],[],h,1,ctx.triF);z(SB+2.2,W-1.2-4,36.72);bake(()=>{slope(E,0,E.L,33.6,0,36.72,-3.9)});
  for(let i=0;i<8;i++){const y=y0+4+i*(y1-y0-8)/7,x=i%2?17.6:12.2;at(x,y);const T=F2(x+1.3,y-.55,x-1.3,y-.55,0,0);mt(MAT.BRICK,tone(BK,.9));K.stack(T,1.3,2.5,-1.1,0,36.6,39.4,0);mt(MAT.PLAIN,[126,84,66]);for(let j=0;j<(low?3:6);j++){const q=T.at(.3+j*(low?.9:.4),-.55);B.lathe(q[0],q[1],[[.13,39.4],[.11,40.1],[.14,40.2],[.08,40.2]],6)}}
  return{F,x:xs[D]}}
// the way in from Buckingham Palace Road: a red canopy, steps and flags over it
function entrance({F,x}){at(SB,PD+x);mt(MAT.PLAIN,[120,30,34]);bake(()=>{B.box(F,x-1.9,x+1.9,8.05,8.45,.1,3.1,'flrt')});mt(MAT.PLAIN,[78,22,26]);B.q(F,[x-1.9,8.05,.1],[x+1.9,8.05,.1],[x+1.9,8.05,3.1],[x-1.9,8.05,3.1],[0,-1,0]);const q=ctx.txt('The Clermont','times');if(q)sign(B,F,x-1.1,x+1.1,8.1,8.4,3.12,q,[232,214,170]);mt(MAT.PLAIN,[176,150,88]);for(const e of[-1,1]){const p=F.at(x+e*1.75,2.95);B.lathe(p[0],p[1],[[.05,G-.2],[.04,8.05]],6);ctx.colliders.push([p[0],p[1],.1])}
  st(1.1);for(let i=0;i<2;i++)B.box(F,x-1.5,x+1.5,G-.3,G+.14*(2-i),.1,.5+i*.35,'flrt');const g=F.at(x,1.6);ctx.glow.push([g[0],g[1],7.6,1.2]);
  const flag=(s,c)=>{mt(MAT.PLAIN,[200,198,190]);const a=[s,11.9,.8],b=[s,14.1,3.4];B.q(F,[s-.035,a[1],a[2]],[s+.035,a[1],a[2]],[s+.035,b[1],b[2]],[s-.035,b[1],b[2]],[0,-.5,.8]);for(const e of[-1,1])B.q(F,[s,a[1]-.04,a[2]],[s,a[1]+.04,a[2]],[s,b[1]+.04,b[2]],[s,b[1]-.04,b[2]],[e,0,0]);const at2=t=>[s,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],n=low?2:5;for(const e of[-1,1]){mt(MAT.PLAIN,c);for(let i=0;i<n;i++){const t=.3+.66*i/n,u=.3+.66*(i+1)/n,p=at2(t),q=at2(u),w=v=>.09*Math.sin(v*9);B.q(F,[s+w(t),p[1]-2.1,p[2]],[s+w(u),q[1]-2.1,q[2]],[s,q[1],q[2]],[s,p[1],p[2]],[e,0,0])}
      if(c[2]>90){const X=(t,y,T,Y,c2)=>{mt(MAT.PLAIN,c2);const p=at2(t),q=at2(T);B.q(F,[s+e*.03+.09*Math.sin(t*9),p[1]-y-.0,p[2]],[s+e*.03+.09*Math.sin(T*9),q[1]-y,q[2]],[s+e*.03,q[1]-Y,q[2]],[s+e*.03,p[1]-Y,p[2]],[e,0,0])};X(.55,2.1,.71,0,[226,224,216]);X(.3,1.35,.96,.75,[226,224,216]);X(.585,2.1,.675,0,[176,34,44]);X(.3,1.2,.96,.9,[176,34,44])}}};
  flag(x,[34,44,98]);flag(x-BW*1.5,[62,80,70]);flag(x+BW*1.5,[62,80,70])}
// single-storey stone forebuilding on the forecourt side (the map and the laser survey give its plan and height)
function forebuilding(){const a=6.8,b=W+.9,d=-3.5,h=8.9,Fs=[F2(b,d,a,d,G,h+.9,.55),F2(a,d,a,0,G,h+.9),F2(b,2,b,d,G,h+.9)];Fs.forEach((F,i)=>{at((a+b)/2,d);const n=i?1:5,xs=Array.from({length:n},(_,j)=>F.L*(j+.5)/n),o=xs.map((x,j)=>op(x,i?.7:1.15,!i&&j===2?G:5.9,8.1,{r:i?.7:1.15,D:.4,f:WH,g:!i&&j===2?6:3}));st();chan(F,0,F.L,5.6,h-.3,0,o,{c:.46});mt(MAT.ASHLAR,tone(WH,.94));wall(F,0,F.L,G-.6,5.6,.08,o.filter(p=>p.y0<5.5));st();for(const p of o){const c=(p.a+p.z)/2;sweep(F,c,p.sp,[[p.z-c,-.02],[p.z-c+.1,.05],[p.z-c+.26,.06],[p.z-c+.3,0]],0,PI,12)}bake(()=>corn(F,0,F.L,h-.3,.5,.45,0,M));B.mould(F,0,F.L,[[.08,h+.2],[.08,h+.85],[.16,h+.88],[.16,h+1],[-.2,h+1],[-.2,h+.15]],M);for(let j=0;j<n;j++)fret(F,xs[j]-F.L/n/2+.35,xs[j]+F.L/n/2-.35,h+.3,h+.78,.085,CV);solid(F,0,F.L)});mt(MAT.LEAD,tone(LD,.85));B.poly([H(a,d),H(b,d),H(b,2),H(a,2)],[],h+.16,1,ctx.triF)}
export function plan(c){for(const b of c.D.b)if(b.i===11827||b.o===11827)b.hero='grosvenor';const inside=(x,y)=>{const[s,v]=K.SV(x,y);return s>-35&&s<-6.5&&v>9&&v<97.5};for(const k of['lamp','person','pigeon','planter','bin','box'])if(Array.isArray(c.inst?.[k]))c.inst[k]=c.inst[k].filter(q=>typeof q[0]!=='number'||!inside(q[0],q[1]))}
export function build(c){ctx=c;B=c.B;low=B.low;K.init(c);BUST.length=0;K.SOOT.k=.7;pavilion(false);entrance(range());pavilion(true);forebuilding();K.SOOT.k=1;
  for(const[x,y,h,hd,r]of BUST)ctx.statues.push({k:'gros_bust',fig:1,x,y,h:h-1.235*r*2.5,hd,s:r*2.5,look:[[.25,.22,.175,1],[.36,.325,.26,.6],1,120]})}
