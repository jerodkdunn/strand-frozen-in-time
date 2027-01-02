// The Landmark London, built 1899 as the Great Central Hotel (R. W. Edis), set out from matched photographs and the laser survey.
// Local axes: u along Marylebone Road from the Harewood Avenue corner, v back towards the station. Heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
import{kit}from'./lm_marylebone_kit.js?v=8b7ed1b1';
export const HO=[-2802.82,1288.17],HD=16.67;
const BR=[146,74,48],TC=[200,146,86],SL=[74,76,82],LD=[120,126,132],IR=[30,28,28],PI=Math.PI;
const W=60.25,CR=[[0,0],[W,0],[58.25,77.6],[-13.4,77.67]];
// levels
const Z={gc:34.35,f1:38.6,st:43.4,c3:46.0,c4:49.7,top:50.2,c5:53.6,pa:54.1,fl:59.4},WY=[[35.85,38.15],[39.75,42.05],[43.55,45.72],[47.1,49.15],[51.05,53.0]];
export function hotel(c){
  const K=kit(c,HO,HD),{B,low}=K,mt=K.mt,br=(k=1)=>mt(MAT.BRICK,BR,k),tc=(k=1)=>mt(MAT.STUCCO,TC,k),sl=(k=1)=>mt(MAT.SLATE,SL,k),ld=(k=1)=>mt(MAT.LEAD,LD,k),GH=c.GH;
  const LV=[[Z.gc+.4,Z.f1+.3],[Z.f1+.3,Z.st],[Z.st,Z.c3+.35],[Z.c3+.35,Z.top]];
  // ---- dressings
  const quoin=(F,s,w,y0,y1,d,x=.05,e=0)=>{tc();if(low){B.box(F,s-w/2,s+w/2,y0,y1,d,d+x,'f');return}B.box(F,s-w/2,s+w/2,y0,y1,d,d+x,'flr');const n=Math.max(1,Math.round((y1-y0)/.84)),p=(y1-y0)/n;for(let i=0;i<n;i++){if(e<=0)B.panel(F,s-w/2-.1,s-w/2,y0+(i+.5)*p,y0+(i+1)*p,d+x*.8);if(e>=0)B.panel(F,s+w/2,s+w/2+.1,y0+(i+.5)*p,y0+(i+1)*p,d+x*.8)}};
  let lite=0;const sur=(F,p,d,w)=>{tc();const t=.17,x=.06,hd=.3;if(low){B.panel(F,p.a-t,p.z+t,p.y0-.14,p.y1+hd,d+.02);return}if(lite){B.panel(F,p.a-t,p.a,p.y0,p.y1+hd,d+.02);B.panel(F,p.z,p.z+t,p.y0,p.y1+hd,d+.02);B.panel(F,p.a,p.z,p.y1,p.y1+hd,d+.02);B.box(F,p.a-t,p.z+t,p.y0-.14,p.y0,d,d+.1,'ft');return}
    for(const[a,z,e]of[[p.a-t,p.a,-1],[p.z,p.z+t,1]]){B.box(F,a,z,p.y0,p.y1,d,d+x,'flr');const h=(p.y1-p.y0)/4;for(let i=1;i<4;i+=2)B.panel(F,e<0?a-.11:z,e<0?a:z+.11,p.y0+i*h,p.y0+(i+1)*h,d+x*.8)}
    B.box(F,p.a-t-.03,p.z+t+.03,p.y1,p.y1+hd,d,d+x,'flrt');const m=(p.a+p.z)/2;B.box(F,m-.1,m+.1,p.y1-.02,p.y1+hd+.05,d,d+x+.05,'flr');B.box(F,p.a-t-.05,p.z+t+.05,p.y0-.15,p.y0,d-.02,d+.13,'flrtb')};
  const ped=(F,a,z,y,rise,seg,d=0)=>{tc();if(low){seg?0:B.q(F,[a,y,d+.05],[z,y,d+.05],[(a+z)/2,y+rise,d+.05],[(a+z)/2,y+rise,d+.05],[0,0,1]);return}B.mould(F,a,z,[[d,y-.16],[d+.1,y-.1],[d+.14,y],[d,y+.02]],{m0:0,m1:0});const n=seg?6:2,m=(a+z)/2,P=i=>[a+(z-a)*i/n,seg?y+rise*Math.sin(PI*i/n):y+rise*(1-Math.abs(i/n*2-1))];for(let i=0;i<n;i++){const p=P(i),q=P(i+1);B.q(F,[p[0],y,d+.03],[q[0],y,d+.03],[q[0],q[1],d+.03],[p[0],p[1],d+.03],[0,0,1]);B.q(F,[...p,d+.14],[...q,d+.14],[q[0],q[1]+.1,d+.14],[p[0],p[1]+.1,d+.14],[0,0,1]);const l=Math.hypot(q[0]-p[0],q[1]-p[1]);B.q(F,[p[0],p[1]+.1,d+.14],[q[0],q[1]+.1,d+.14],[q[0],q[1]+.1,d],[p[0],p[1]+.1,d],[-(q[1]-p[1])/l,(q[0]-p[0])/l,0],'t')}};
  // the horizontal courses of one wall, a to z
  const courses=(F,a,z,d=0)=>{K.on(F);tc();const fr=(y0,y1)=>{B.panel(F,K.e0(F,a,d+.02),K.e1(F,z,d+.02),y0,y1,d+.02)};
    fr(Z.gc-.5,Z.gc);K.bake(true,()=>K.str(F,Z.gc,.42,.36,a,z,d));fr(Z.f1-.42,Z.f1);K.str(F,Z.f1,.3,.22,a,z,d);if(!low)K.str(F,Z.st,.13,.09,a,z,d);fr(Z.c3-.42,Z.c3);K.bake(true,()=>K.str(F,Z.c3,.36,.3,a,z,d));fr(Z.c4-.5,Z.c4);K.bake(true,()=>K.str(F,Z.c4,.5,.48,a,z,d));
    if(!low)for(const[y,r]of[[Z.c4-.25,.09],[Z.c3-.21,.07]]){const n=Math.floor((z-a)/.62);if(n>1)for(let i=0;i<n;i++){const s=a+(i+.5)*(z-a)/n;B.box(F,s-r,s+r,y-r,y+r,d+.02,d+.05,'f')}}};
  // ordinary floors 1 to 4 over a stretch of wall with window columns at S
  const floors=(F,a,z,S,o={})=>{for(let k=0;k<4;k++){if(o.skip?.includes(k))continue;const ws=S.map(s=>Array.isArray(s)?s:[s,o.w||.95]).map(([s,w])=>({s,w,y0:WY[k][0],y1:WY[k][1]}));K.storey(F,a,z,LV[k][0],LV[k][1],ws,{d:o.d||0,wm:br,dress:(F,p,d,w)=>{sur(F,p,d,w);if(k===1&&o.ped!==0)ped(F,p.a-.3,p.z+.3,p.y1+.52,.34,o.seg,d)}})}};
  const ground=(F,a,z,S,o={})=>{const g=o.g??27,ws=S.map(s=>Array.isArray(s)?s:[s,1.15]).map(([s,w])=>({s,w,y0:30.1,y1:33.1,arch:1,ty:1}));K.storey(F,a,z,g,Z.gc+.4,ws,{d:o.d||0,wm:br,dress:(F,p,d)=>{tc();const r=(p.z-p.a)/2,m=(p.a+p.z)/2;if(low){B.panel(F,p.a-.2,p.a,p.y0,p.sp,d+.02);B.panel(F,p.z,p.z+.2,p.y0,p.sp,d+.02);K.arc(F,m,p.sp,[[r+.22,d+.02],[r,d+.02]]);return}for(const[s,e]of[[p.a-.12,-1],[p.z+.12,1]])quoin(F,s,.24,p.y0,p.sp,d,.06,e);K.arc(F,m,p.sp,[[r+.3,d],[r+.3,d+.09],[r,d+.05]]);B.box(F,p.a-.3,p.z+.3,p.y0-.18,p.y0,d,d+.16,'flrtb')}});
    tc();K.str(F,31.85,.16,.1,a,z,o.d||0);mt(MAT.ASHLAR,TC,.8);K.bx(F,a,z,g,29.5,o.d||0,(o.d||0)+.12,'ft')};
  // canted bay rising from the ground to the main cornice, with a balustrade over it
  const bay=(F,s,o={})=>{const a=o.a??2.55,b=o.b??1.4,d=o.d??1.15,top=o.top??Z.top,G=K.cant(F,s,a,b,d,27,top+1),GM=o.gm;
    for(const[i,f]of G.entries()){const L=f.L,m=L/2;for(let k=0;k<4;k++)K.storey(f,0,L,LV[k][0],LV[k][1],[{s:m,w:i===1?1.05:.85,y0:WY[k][0],y1:WY[k][1]}],{wm:br,dress:(F,p,d)=>{sur(F,p,d);if(k===1)ped(F,p.a-.28,p.z+.28,p.y1+.5,.3,0,d)}});
      if(o.up){K.storey(f,0,L,Z.top,54.3,i===1&&o.up>1?[]:[{s:m,w:.85,y0:WY[4][0],y1:53.3}],{wm:br,dress:sur});tc();B.panel(f,K.e0(f,0,.02),K.e1(f,L,.02),53.7,54.1,.02);K.bake(true,()=>K.str(f,54.05,.42,.4))}
      courses(f,0,L);if(!low)for(const s of[.14,L-.14])for(let k=0;k<(o.up?5:4);k++)quoin(f,s,.26,k<4?LV[k][0]+.05:50.25,k<4?LV[k][1]-.55:53.65,0,.045,s<1?1:-1);
      // terracotta base with its wide openings
      mt(MAT.ASHLAR,TC,.92);const w=i===1?1.9:1.1,ps=[{s:m,w,y0:31.3,y1:33.6,ty:1,dep:.5,fr:[90,70,50]},{s:m,w:w*.9,y0:28.9,y1:30.2,ty:0,dep:.4,fr:[60,50,44]}];K.storey(f,0,L,26.6,Z.gc-.45,ps,{wm:()=>mt(MAT.ASHLAR,TC,.92)});tc();K.str(f,30.75,.3,.14);K.bal(f,m-w/2,m+w/2,31.05,.85,-.3,-.02,{pier:9,nopier:1});
      if(!o.up){tc();K.bal(f,0,L,Z.top+.05,1.0,-.3,-.05,{pier:f.L,pw:.3})}}
    const p=[F.at(s-a,0),F.at(s-b,d),F.at(s+b,d),F.at(s+a,0)].map(q=>[q[0],q[1]]);ld();K.flat(p,o.up?54.5:Z.top+.06);return G};
  // shaped gable: straight rakes between scrolled steps; half widths at each height, over the gable cornice
  const gable=(F,s,o={})=>{const h=o.h??3.4,y=Z.pa+.45,k=o.k??1,R=[[2.35,0],[2.2,.42],[1.72,.72],[1.58,1.12],[1.58,1.4],[1.42,1.55],[.74,h-.42],[.74,h]].map(p=>[p[0]*k,p[1]]),P=[...R.map(p=>[s+p[0],y+p[1]]),...R.slice().reverse().map(p=>[s-p[0],y+p[1]])];br();K.on(F);const w=o.w??.95,y0=55.0,y1=56.45;
    const hole=o.pair?[]:[[s-w/2,y0],[s+w/2,y0],[s+w/2,y1],[s-w/2,y1]];K.bake(true,()=>K.plate(F,P,-.34,0,{holes:hole.length?[hole]:[],back:1}));const p=K.op(s,w,y0,y1);if(!low)K.rev(F,p,0,.2);K.gl(F,p,low?-.06:-.2,0);sur(F,p,0);
    tc();K.trim(F,P,.2,-.38,.07);if(!low){for(const e of[-1,1]){K.arc(F,s+e*1.66*k,y+1.12,[[.02,.12],[.16,.12],[.16,0]],0,2*PI,8);K.arc(F,s+e*2.26*k,y+.3,[[.02,.12],[.15,.12],[.15,0]],0,2*PI,8);B.box(F,s+e*1.55*k-.14,s+e*1.55*k+.14,Z.pa,y+1.1,0,.05,'flr')}}
    B.box(F,s-.8*k,s+.8*k,y+h,y+h+.12,-.42,.1,'flrtb');
    // the slate roof behind it
    const D=o.back??5,q=(x,d,z)=>{const p=F.at(x,d);return K.loc(p[0],p[1]).concat(z)},hw=1.95*k,rg=y+h-.35;sl();K.quad(q(s+hw,-.3,y-.2),q(s+hw,-D,y-.2),q(s+.5,-D,rg),q(s+.5,-.3,rg));K.quad(q(s-hw,-D,y-.2),q(s-hw,-.3,y-.2),q(s-.5,-.3,rg),q(s-.5,-D,rg));ld();K.quad(q(s-.5,-.3,rg),q(s+.5,-.3,rg),q(s+.5,-D,rg),q(s-.5,-D,rg),'t')};
  const ball=(x,y,h,r=.17)=>B.lathe(x,y,[[r*.9,h],[r*.5,h+r*.5],[r*.45,h+r],[r*.95,h+r*1.5],[r*1.05,h+r*2.2],[r*.7,h+r*2.9],[0,h+r*3.2]],8);
  // attic storey of a gabled wing from a to z, with windows, cornice and parapet
  const attic=(F,a,z,S,o={})=>{K.storey(F,a,z,Z.top,Z.pa+.45,S.slice().sort((a,b)=>a[0]-b[0]).map(([s,w,y0=WY[4][0],ty])=>({s,w,y0,y1:WY[4][1],ty})),{wm:br,dress:sur});tc();B.panel(F,K.e0(F,a,.02),K.e1(F,z,.02),Z.c5-.38,Z.c5,.02);K.bake(true,()=>K.str(F,Z.c5,.4,.3,a,z));K.str(F,Z.pa+.33,.14,.09,a,z);
    // the ends lean in a little: quoined strips, and the returns behind
    for(const[s,e]of[[a,1],[z,-1]])if(!(o.noend||'').includes(e>0?'a':'z')){quoin(F,s+e*.2,.4,Z.top,Z.c5-.4,0,.07,e);const G=e>0?K.sub(F,a,-4.4,a,0):K.sub(F,z,0,z,-4.4);br(.95);K.bake(true,()=>B.panel(G,0,G.L,Z.top,Z.pa+.45,0));tc();K.str(G,Z.c5,.4,.2)}
    const G=K.sub(F,z,-.35,a,-.35);br(.9);B.panel(G,0,G.L,Z.pa,Z.pa+.45,0);tc();B.box(F,a,z,Z.pa+.44,Z.pa+.5,-.4,.06,'ftlr')};
  const pot=(x,y,h)=>{mt(MAT.PLAIN,[214,190,140]);B.lathe(x,y,low?[[.15,h],[.13,h+.7]]:[[.15,h],[.13,h+.62],[.16,h+.72],[.09,h+.74]],low?4:5)};
  // chimney stack in local axes
  const stack=(u,v,a,b,h0,h1,o={})=>{K.at(u,v);br();K.bake(true,()=>K.blk(u,v,a,b,h0,h1,'flrk'));if(!low){tc();for(const e of[-1,1]){K.blk(u+e*(a-.16),v,.17,b+.03,h0,h1-1.1,'frlk');}if(b>1.4){K.blk(u,v,a+.03,.2,h0,h1-1.1,'lrfk')}}tc();K.cap(u,v,a,b,[[0,h1-1.15],[.06,h1-1.1],[.08,h1-.95],[.24,h1-.8],[.26,h1-.68],[0,h1-.6]]);K.cap(u,v,a,b,[[0,h1-.25],[.12,h1-.16],[.14,h1-.02],[0,h1]]);mt(MAT.PLAIN,[120,100,84]);K.flat([[-1,-1],[1,-1],[1,1],[-1,1]].map(p=>K.P(u+p[0]*a,v+p[1]*b)),h1);const n=o.n??Math.max(1,Math.round(Math.max(a,b)*2/.55));for(let i=0;i<n;i++){const t=(i+.5)/n*2-1;const q=a>b?K.P(u+t*a*.85,v):K.P(u,v+t*b*.85);if(!low||i%2===0)pot(q[0],q[1],h1)}};
  // ---- mansard with two rows of dormers between balustrade and flat; F the wall, a..z the stretch, S dormer centres
  const mansard=(F,a,z,S,o={})=>{const q=(x,d,h)=>{const p=F.at(x,d);return K.loc(p[0],p[1]).concat(h)},pr=[[-.95,50.3],[-1.5,53.4],[-3.0,56.4],[-6.9,57.3],[-6.95,Z.fl]];K.on(F);for(let i=0;i<4;i++){i>2?ld(.8):i>1?ld():sl(i===1?.95:1);K.bake(true,()=>K.quad(q(a,...pr[i]),q(z,...pr[i]),q(z,...pr[i+1]),q(a,...pr[i+1])))}ld(.9);for(const i of[1,2,4]){const[d,h]=pr[i];B.box(F,a,z,h-.06,h+.1,d-.1,d+.1,'ft')}
    K.quad(q(a,-.3,50.3),q(z,-.3,50.3),q(z,-.95,50.3),q(a,-.95,50.3),'t');tc();K.bal(F,a,z,Z.top,.95,-.32,-.04,{pier:3});
    for(const[j,s]of S.entries()){const dark=[104,106,110];for(const t of[0,1]){if(t&&o.up===0)continue;const d=t?-1.7:-.72,y0=t?53.55:50.5,y1=t?55.3:52.75,hw=.72,D=t?1.1:.75;mt(MAT.LEAD,dark,t?1:.9);K.bake(true,()=>{B.box(F,s-hw,s+hw,y0,y1,d-D,d,'lr');K.wall(F,s-hw,s+hw,y0,y1,d,[K.op(s,.92,y0+.35,y1-.3)])});const p=K.op(s,.92,y0+.35,y1-.3);K.gl(F,p,d-.05,0);mt(MAT.LEAD,dark,1.05);if(t){B.box(F,s-hw-.12,s+hw+.12,y1,y1+.14,d-D-.9,d+.14,'flrtb')}else{const P=[[s-hw-.15,y1],[s+hw+.15,y1],[s,y1+.62]];K.plate(F,P,d-.9,d+.12,{})}}}};
  // ================= Marylebone Road
  const Ft=K.ring(CR,26.4,55.2),[F,E,N,Wt]=Ft,mir=(t,L)=>L-t;
  for(const sg of[1,-1]){const x=t=>sg>0?t:W-t,sp=(a,z,f)=>sg>0?f(a,z):f(W-z,W-a);
    // plain stretches between the bays
    for(const[a,z,S]of[[0,.69,[]],[5.79,8.96,[[7.38,1.6]]],[14.06,21.65,[16.0,18.1,20.2]]])sp(a,z,(p,q)=>{const ws=S.map(s=>Array.isArray(s)?[x(s[0]),s[1]]:x(s));floors(F,p,q,ws,{ped:0});ground(F,p,q,ws.map(s=>Array.isArray(s)?[s[0],1.7]:s));courses(F,p,q)});
    for(const t of[3.24,11.51])bay(F,x(t));
    // two gables and the little round one between them
    sp(.95,14.4,(p,q)=>attic(F,p,q,[[2.55,.78],[3.95,.78],[7.38,1.6,50.4,1],[10.8,.78],[12.2,.78]].map(([s,...r])=>[x(s),...r])));
    for(const t of[3.24,11.51])gable(F,x(t));{const s=x(7.38),y=Z.pa+.45,P=[];for(let i=0;i<=8;i++)P.push([s+.85*Math.cos(PI*i/8),y+.15+.85*Math.sin(PI*i/8)]);P.push([s-.85,y-.1],[s+.85,y-.1]);br();K.on(F);K.plate(F,P,-.34,.02,{back:1});tc();K.trim(F,P.slice(0,9),.16,-.38,.1);const b=F.at(s,-.14);ball(b[0],b[1],y+1.0,.19);if(!low)for(const e of[-1,1])K.bal(F,s+e*1.25-.35,s+e*1.25+.35,y+.02,.72,-.3,-.05,{pier:9,nopier:1})}
    sp(14.4,21.7,(p,q)=>mansard(F,p,q,[15.75,18.2,20.6].map(x)));
    // stacks along the inner gable, flagstaff
    stack(x(12.15),3.3,.4,2.3,54,57.75,{n:9});notch(F,sg>0?Wt:E,sg);if(!low){const q=K.P(x(7.38),1.4);mt(MAT.PLAIN,[226,222,210]);B.lathe(...q,[[.08,54],[.045,66.6],[.1,66.65],[.1,66.8],[0,66.9]],6)}}
  {const a=36.9,z=46,pr=[[3.15,56.3],[3.15,58.7],[5,60.6],[9,60.6],[9,57]],gl=[150,172,186],q=(u,i)=>[u,...pr[i]];K.at(41,4);for(let i=0;i<4;i++){i===2?ld():mt(MAT.LEAD,gl,i?1.05:.95);K.bake(true,()=>K.quad(q(a,i),q(z,i),q(z,i+1),q(a,i+1)))}mt(MAT.LEAD,gl,.8);const f=K.line([a,9],[a,3.15]),L=f.L;K.plate(f,[[0,57],[L,56.3],[L,58.7],[L-1.85,60.6],[0,60.6]],-.1,0,{edge:0});mt(MAT.LEAD,[92,98,104]);const n=low?4:11;for(let k=0;k<=n;k++){const u=a+(z-a)*k/n,w=.04,e=.05;for(const[i,dv]of[[0,-e],[1,-e]])K.quad([u-w,pr[i][0]+dv,pr[i][1]+(i?e:0)],[u+w,pr[i][0]+dv,pr[i][1]+(i?e:0)],[u+w,pr[i+1][0]+dv,pr[i+1][1]+(i?e:0)],[u-w,pr[i+1][0]+dv,pr[i+1][1]+(i?e:0)])}for(const[v,h]of[[3.15,58.7],[5,60.6]])K.blk((a+z)/2,v,(z-a)/2,.07,h-.08,h+.1,'ft')}
  function notch(F,G,sg){const q=(a,b)=>{const p=F.at(sg>0?a:W-a,-b);return K.loc(p[0],p[1])},h=(p,z)=>[...p,z];K.at(...q(1,1));sl(.9);const A=q(1.05,.15),C=q(.15,1.05),A1=q(2.9,2.0),C1=q(2.0,2.9);K.bake(true,()=>sg>0?K.quad(h(C,50.25),h(A,50.25),h(A1,57.3),h(C1,57.3)):K.quad(h(A,50.25),h(C,50.25),h(C1,57.3),h(A1,57.3)));ld();K.poly(sg>0?[C,A,A1,C1]:[A,C,C1,A1],50.27);K.flat(sg>0?[[C1,A1,q(4,3),q(3,4)]].flat().map(p=>K.P(...p)):[A1,C1,q(3,4),q(4,3)].map(p=>K.P(...p)),57.3);
    // leaning ends of the two attics, and the round dormer between
    for(const[f,e]of[[F,sg>0?1:-1],[G,sg>0?-1:1]]){const x=t=>e>0?t:f.L-t,P=[[x(.2),50.2],[x(.97),50.2],[x(.97),54.55],[x(.8),54.55],[x(.72),53.4],[x(.45),51.6]];if(e<0)P.reverse();K.on(f);br();K.plate(f,P,-.34,0,{back:1});tc();const T=e>0?[P[2],P[3],P[4],P[5],P[0]]:[P[5],P[0],P[1],P[2],P[3]];K.trim(f,T,.2,-.36,.05)}
    const a=q(.75,1.95),b=q(1.95,.75),f=K.line(...(sg>0?[a,b]:[b,a])),m=f.L/2;mt(MAT.LEAD,[104,106,110]);K.bake(true,()=>B.box(f,m-.62,m+.62,54.3,55.9,-2,0,'flr'));K.arc(f,m,55.25,[[.62,0],[.62,.1],[.44,.1],[.42,.03]],0,2*PI,low?8:16);K.arc(f,m,55.55,[[.74,-1.8],[.74,.14],[.6,.14]],0,PI,low?5:10);mt(MAT.PLAIN,[206,214,216]);K.arc(f,m,55.25,[[.44,.04],[0,.04]],0,2*PI,low?8:16)}
  // centre: a bay on either side of the gabled middle over the entrance
  const cu=W/2;for(const e of[-1,1]){bay(F,cu+e*5.85,{a:2.62,b:1.25,d:1.3,up:2})}
  {const a=cu-3.23,z=cu+3.23,S=[cu-1.45,cu,cu+1.45];floors(F,a,z,S,{ped:0});courses(F,a,z);attic(F,a,z,S.map(s=>[s,.95]),{noend:'az'});gable(F,cu,{h:3.15,w:.72,back:2.2});tc();K.bake(true,()=>B.box(F,a+.3,z-.3,Z.top-.1,Z.top+.1,.1,1.0,'flrtb'));K.bal(F,a+.3,z-.3,Z.top+.1,.9,.75,1.0,{pier:2.5});
    K.storey(F,a,z,26.4,Z.gc+.4,[{s:cu,w:3.2,y0:28.3,y1:33.3,arch:1,ty:1,dep:.6,fr:[60,44,34]}],{wm:()=>mt(MAT.ASHLAR,TC,.95)});tc();K.arc(F,cu,31.7,[[2.05,0],[2.05,.2],[1.8,.16],[1.6,.1],[1.6,-.5]])}
  tower(c,K,{br,tc,sl,ld,sur,quoin});
  // ================= the two side streets: the same composition, set out from the front corner
  for(const[G,rev]of[[E,0],[Wt,1]])for(const half of[0,1]){const L=G.L,r=rev!==half,x=t=>r?L-t:t,sp=(a,z,f)=>r?f(L-z,L-a):f(a,z);side(G,L,x,sp,half)}
  function side(G,L,x,sp,half){
    const seg=(a,z,S,o={})=>sp(a,z,(p,q)=>{const ws=S.map(x);floors(G,p,q,ws,{seg:1,...o});ground(G,p,q,o.gs?o.gs.map(x):ws);courses(G,p,q)});
    lite=0;seg(0,5.8,[]);seg(5.8,8.9,[7.1]);seg(8.9,18,[11.9,15.0],{skip:[0,1],ped:0});for(const[a,z]of[[8.9,10.4],[16.5,18]])sp(a,z,(p,q)=>{br();K.on(G);K.bake(true,()=>K.wall(G,p,q,LV[0][0],LV[1][1]))});
    sp(.95,18,(p,q)=>attic(G,p,q,[[7.1,.95],[11.9,.95],[15,.95]].map(([s,w])=>[x(s),w])));gable(G,x(13.9));
    {const at=(s,d,a,b,h)=>{const p=G.at(x(s),d),q=K.loc(p[0],p[1]);stack(...q,a,b,54,h)};at(17.3,-1,.85,.72,58.4);at(10.8,-3.2,1.4,.42,57.5)}
    lite=1;if(!half){seg(18,32.35,[19.4,22.1,24.8,27.5,30.3],{ped:0});seg(38.45,42.5,[40.3],{ped:0});seg(42.5,L-18,[44.5,47.4,50.3,53.2,56.1].filter(s=>s<L-19),{ped:0});
      sp(18,32.35,(p,q)=>mansard(G,p,q,[20.2,23.9,27.6,31.1].map(x)));sp(42.5,L-18,(p,q)=>mansard(G,p,q,[44.5,48.5,52.5,56.5].map(x)));
      // stack with a curved shoulder beside the turret
      sp(38.45,42.5,(p,q)=>attic(G,p,q,[[x(40.3),.8]],{noend:'az'}));const p=G.at(x(40.2),-.5);corner(K.loc(p[0],p[1]),Math.atan2(G.tx*K.V[0]+G.ty*K.V[1],G.tx*K.U[0]+G.ty*K.U[1]),G,x(40.2),1.35,60.9)}lite=0;
    // the blind tablet on the corner block
    K.on(G);tc();const t=x(2.9);B.box(G,t-1.05,t+1.05,41.8,44.6,0,.05,'flrt');B.box(G,t-.85,t+.85,42.1,44.4,.05,.07,'f');B.box(G,t-1.3,t+1.3,41.6,41.8,0,.16,'flrtb');ped(G,t-1.35,t+1.35,44.9,.55,1);
    // canted oriel through the first and second floors
    {const s=x(13.45),Q=K.cant(G,s,3.2,2.35,.95,34,45);br();for(const[i,f]of Q.entries()){const L=f.L;for(let k=0;k<2;k++)K.storey(f,0,L,LV[k][0]+(k?0:.9),LV[k][1],i===1?[{s:L/2-1.55,w:.95,y0:WY[k][0],y1:WY[k][1]},{s:L/2+1.55,w:.95,y0:WY[k][0],y1:WY[k][1]}]:[],{wm:br,dress:sur});tc();B.panel(f,0,L,Z.f1-.4,Z.f1,.02);K.str(f,Z.f1,.3,.22);K.str(f,42.9,.35,.25);mt(MAT.BRICK,BR);B.panel(f,0,L,43.3,44,0);K.storey(f,0,L,Z.gc-3,Z.gc+.95,[],{wm:br});tc();K.str(f,Z.gc,.42,.3)}ld();K.flat([G.at(s-3.2,0),G.at(s-2.35,.95),G.at(s+2.35,.95),G.at(s+3.2,0)].map(q=>[q[0],q[1]]),44)}
    // stair turret under its pyramid roof, in the middle of the side
    if(!half){const m=x(35.4),H=3.05,d=.3;floors(G,m-H,m+H,[m-1.15,m+1.15],{skip:[3],ped:0,d});K.storey(G,m-H,m+H,LV[3][0],55.5,[m-1.15,m+1.15].map(s=>({s,w:.95,y0:50.3,y1:52.7})),{d,wm:br,dress:sur});ground(G,m-H,m+H,[m-1.15,m+1.15],{d});const q=(s,d)=>{const p=G.at(s,d);return K.loc(p[0],p[1])},C=[q(m-H,d),q(m+H,d),q(m+H,-3.3),q(m-H,-3.3)];
      for(const[e,i]of[[m-H,0],[m+H,1]]){const f=i?K.sub(G,e,d,e,0):K.sub(G,e,0,e,d);br();B.panel(f,0,f.L,27,50,0)}
      const str=(y,h,o)=>{K.on(G);K.str(G,y,h,o,m-H,m+H,d)};tc();str(Z.gc,.42,.3);str(Z.f1,.3,.2);str(Z.c3,.34,.25);str(53.5,.2,.12);
      for(const[i,f]of K.ring(C).entries()){const L=f.L,S=i===0?[L/2-1.1,L/2+1.1]:i===1?[1.3]:i===3?[L-1.3]:[];if(i){K.on(f);br();K.bake(true,()=>B.panel(f,0,L,50,55.5,0))}K.storey(f,0,L,55.5,58.9,S.map(s=>({s,w:i?1.05:.7,y0:56.1,y1:57.8})),{wm:tc,dress:(F,p,d)=>{tc(1.06);B.box(F,p.a-.14,p.z+.14,p.y1,p.y1+.22,d,d+.06,low?'f':'flrt')}});tc();K.str(f,55.4,.35,.2);K.str(f,58.2,.16,.1);mt(MAT.LEAD,[60,62,66]);B.mould(f,0,L,[[0,58.5],[.1,58.6],[.5,58.8],[.55,58.95],[0,59.0]]);if(!low){tc(1.06);for(const s of[.3,L-.3])B.box(f,s-.3,s+.3,55.75,58.2,0,.07,'flr')}}
      sl(.85);const c0=q(m,-1.5),t=[q(m-1.5,-1.3),q(m+1.5,-1.3),q(m+1.5,-1.7),q(m-1.5,-1.7)];K.at(...c0);K.bake(true,()=>{K.slope(K.inset(C,-.5),58.95,K.inset(C,.25),59.5);K.slope(K.inset(C,.25),59.5,t,62.2)});ld();K.poly(t,62.2)}
    // pipes
    if(!low)for(const[s,h]of[[.3,49.2],[5.75,58],[8.5,52.6],[8.9,49.2],[17.9,45.8]]){K.pipe(G,x(s),28,h,.1,.045);B.box(G,x(s)-.12,x(s)+.12,h-.35,h,0,.24,'flrtb')}}
  // corner stacks stand flush with the side walls
  for(const[G,s]of[[E,5.05],[E,E.L-5.05],[Wt,Wt.L-5.05],[Wt,5.05]]){const p=G.at(s,-.5),q=K.loc(p[0],p[1]),rot=Math.atan2(G.tx*K.V[0]+G.ty*K.V[1],G.tx*K.U[0]+G.ty*K.U[1]);corner(q,rot,G,s)}
  function corner([u,v],rot,G,s,a=1.85,h1=60.1){K.at(u,v);br();const b=.5;K.bake(true,()=>{K.blk(u,v,a,b,53,h1,'flrk',rot)});tc();for(const f of[[-a+.25,0],[.3,0],[a-.25,0]]){const t=s+f[0];B.box(G,t-.2,t+.2,Z.pa+.5,h1-1.1,0,.05,'flr')}
    const ring=(x,y0,h)=>{const c0=Math.cos(rot),s0=Math.sin(rot),Q=[[-a,-b],[a,-b],[a,b],[-a,b]].map(([i,j])=>[u+i*c0-j*s0,v+i*s0+j*c0]);for(const f of K.ring(Q))B.mould(f,0,f.L,[[0,y0],[x*.3,y0+h*.2],[x*.4,y0+h*.4],[x,y0+h*.6],[x,y0+h*.85],[0,y0+h]])};ring(.28,h1-1.5,.6);ring(.16,h1-.3,.3);mt(MAT.PLAIN,[120,100,84]);{const c0=Math.cos(rot),s0=Math.sin(rot);K.poly([[-a,-b],[a,-b],[a,b],[-a,b]].map(([i,j])=>[u+i*c0-j*s0,v+i*s0+j*c0]),h1)}
    // curved shoulders
    for(const e of[-1,1]){const P=[[s+e*a,54.5],[s+e*(a+1.1),54.5],[s+e*(a+1.0),54.9],[s+e*(a+.45),55.6],[s+e*(a+.2),56.6],[s+e*a,57.2]];if(e<0)P.reverse();br();K.plate(G,P,-.5,0,{back:1});tc();const Q=e>0?P.slice(1):P.slice(0,-1);K.trim(G,Q,.2,-.54,.06)}}
  // ================= towards the station
  lite=1;
  // set out from a photograph taken under the porch: a gabled wing, a mansard, a gabled block over three arches, a forward block, and the far wing by likeness
  {const L=N.L,G2=(a,z,S)=>ground(N,a,z,S),w1=[3,5.5,9.8,12.3],w2=[14.85,17.25,19.65,22.05],w3=[25.85,27.9,30.05,32.05],w4=[35.3,37.4],w5=[41.6,44,46.4,48.8,51.2,53.6,56],w6=w1.map(s=>L-s).reverse();
    for(const[a,z,w,o]of[[0,13.3,w1,{}],[13.3,23.3,w2,{}],[39.8,L-13.3,w5,{ped:0}],[L-13.3,L,w6,{}]]){floors(N,a,z,w,{ped:0,...o});ground(N,a,z,w);courses(N,a,z);if(a===13.3&&!low)for(const s of[17.25,19.65])ped(N,s-.75,s+.75,42.6,.42,0)}
    // the block over the arches keeps its own storey heights
    {const a=23.3,z=33.9;floors(N,a,z,w3,{skip:[0,1],ped:0});lite=0;K.storey(N,a,z,37.2,LV[1][1],[25.85,28.6,31.4].map(s=>({s,w:1.35,y0:37.75,y1:39.95})),{wm:br,dress:sur});K.storey(N,a,z,27,37.2,[25.85,28.6,31.4].map(s=>({s,w:1.95,y0:31.2,y1:35.5,arch:1,ty:1})),{wm:br,dress:(F,p,d)=>{tc();K.arc(F,(p.a+p.z)/2,p.sp,[[1.35,0],[1.35,.12],[1.2,.1],[.98,.05],[.97,-.1]]);if(!low)for(const[e,w]of[[p.a-.16,-1],[p.z+.16,1]])quoin(F,e,.3,p.y0,p.sp,d,.06,w);B.box(F,p.a-.35,p.z+.35,p.y0-.2,p.y0,0,.18,low?'ft':'flrtb')}});tc();K.on(N);K.str(N,36.95,.3,.22,a,z);K.bake(true,()=>{K.str(N,Z.c3,.36,.3,a,z);B.panel(N,a,z,Z.c4-.5,Z.c4,.02);K.str(N,Z.c4,.5,.48,a,z)});attic(N,a+.3,z,[[28.75,1.05],[30.45,1.05]]);gable(N,29.65,{k:1.45,h:3.3,w:2.2});mt(MAT.ASHLAR,TC,.8);K.bx(N,a,z,27,30.9,0,.12,'ft')}
    // the forward block
    {const a=33.9,z=39.8,d=.9;lite=1;floors(N,a,z,w4,{ped:0,d});ground(N,a,z,w4,{d});for(const[e,i]of[[a,0],[z,1]]){const f=i?K.sub(N,e,d,e,0):K.sub(N,e,0,e,d);br();B.panel(f,0,f.L,27,55.2,0)}tc();K.on(N);for(const[y,h,o]of[[Z.gc,.42,.36],[Z.f1,.3,.22],[Z.c3,.36,.3],[Z.c4,.5,.48]])K.str(N,y,h,o,a,z,d);K.storey(N,a,z,Z.top,55.5,[36.05,37.6].map(s=>({s,w:.95,y0:51.2,y1:53.6})),{d,wm:br,dress:sur});tc();K.str(N,54.2,.3,.25,a,z,d);K.str(N,55.35,.3,.15,a,z,d);const q=(s,d)=>{const p=N.at(s,d);return K.loc(p[0],p[1])};for(const f of K.ring([q(a,d),q(z,d),q(z,-5),q(a,-5)]).slice(1)){br();B.panel(f,0,f.L,50,55.6,0)}ld();K.poly([q(a,d),q(z,d),q(z,-5),q(a,-5)],55.6)}
    lite=1;for(const[g,a,z]of[[7.65,0,13.3],[L-7.65,L-13.3,L]]){attic(N,a,z,[-4.5,-2.3,2.3,4.5].map(e=>[g+e,.95]));gable(N,g,{k:1.15,h:3.3})}
    mansard(N,13.3,23.3,[15.35,17.75,20.1,22.3]);mansard(N,39.8,L-13.3,[42,45.2,48.4,51.6,54.8]);
    for(const[s,d,h]of[[13.8,-1.2,57.2],[32.9,-1.6,57.0],[40.4,-1.4,57.2],[L-13.8,-1.2,57.2]]){const p=N.at(s,d);stack(...K.loc(p[0],p[1]),.55,.9,54,h)}
    if(!low)for(const s of[13.4,23.2,33.8,39.9,L-13.4])K.pipe(N,s,30,49.3,.1,.05)}
  // ================= roofs: the flat, and the glazed winter garden that fills the court
  {const R=K.inset(CR,6.95);ld(.8);K.at(W/2,38);K.bake(true,()=>K.poly(R,Z.fl));K.poly(K.inset(CR,.3),54.4);for(const f of K.ring(R))B.panel(f,0,f.L,54.4,Z.fl,0);const b=[[16,21.5],[44,21.5],[44,66],[16,66]],t=[[23,31],[37,31],[37,58],[23,58]],gls=[150,172,184];mt(MAT.LEAD,gls,.9);K.bake(true,()=>{for(const f of K.ring(b))B.panel(f,0,f.L,Z.fl,62.4,0);mt(MAT.LEAD,gls);K.slope(b,62.4,t,67)});mt(MAT.LEAD,gls,1.05);K.poly(t,67);
    // its glazing bars and gutters
    mt(MAT.LEAD,[196,204,208]);for(const[i,f]of K.ring(b).entries()){B.box(f,0,f.L,62.3,62.55,-.1,.14,'ftb');B.box(f,0,f.L,Z.fl,Z.fl+.3,0,.1,'ft');if(low)continue;const a=b[i],e=b[(i+1)%4],c0=t[i],c1=t[(i+1)%4],n=Math.round(f.L/2);for(let k=0;k<=n;k++){const q=k/n,m=(x,y)=>[x[0]+(y[0]-x[0])*q,x[1]+(y[1]-x[1])*q],p0=m(a,e),p1=m(c0,c1),w=[(e[0]-a[0])/f.L*.05,(e[1]-a[1])/f.L*.05];B.panel(f,k/n*f.L-.05,k/n*f.L+.05,Z.fl,62.4,.04);K.quad([p0[0]-w[0],p0[1]-w[1],62.47],[p0[0]+w[0],p0[1]+w[1],62.47],[p1[0]+w[0],p1[1]+w[1],67.06],[p1[0]-w[0],p1[1]-w[1],67.06])}}}
  K.solid(CR);
  return K;
}
// The clock tower
function tower(c,K,{br,tc,sl,ld,sur,quoin}){
  const{B,low}=K,cu=W/2-.17,cv=4.9,a=2.01,r=.66,mt=K.mt;K.at(cu,cv);
  const C=[[cu-a-.35,cv-a-.35],[cu+a+.35,cv-a-.35],[cu+a+.35,cv+a+.35],[cu-a-.35,cv+a+.35]],FF=K.ring(C,54,67,.6),Y={c:63.05,r:1.38};
  for(const[i,F]of FF.entries()){K.at(cu,cv);const L=F.L,m=L/2,win=i===0||i===2;
    br();K.bake(true,()=>{K.wall(F,0,L,54,59.2,0,win?[K.op(m,.9,57.5,59.0)]:[])});if(win){const p=K.op(m,.9,57.5,59.0);if(!low)K.rev(F,p,0,.2);K.gl(F,p,low?-.05:-.2,0,[60,56,50]);sur(F,p,0)}
    tc();if(!win)for(let k=0;k<5;k++)B.box(F,.9,L-.9,55.5+k*.74,55.86+k*.74,0,.03,'f');
    // frieze of swags, clock stage, cornice
    B.panel(F,0,L,59.2,61.7,.06);K.str(F,60.35,.3,.2,0,L,.06);K.str(F,61.45,.3,.2,0,L,.06);if(!low)for(let k=0;k<4;k++)K.arc(F,1.15+k*(L-2.3)/3,61.35,[[.1,.16],[.3,.16],[.36,.06]],PI,2*PI,5);
    br(.92);K.bake(true,()=>B.panel(F,0,L,61.7,65,0));tc();K.bake(true,()=>B.panel(F,0,L,65,65.9,.03));{const R=Y.r;K.arc(F,m,Y.c,[[R+.42,.0],[R+.42,.07],[R+.16,.1],[R+.1,.16],[R,.16],[R,.05]],0,2*PI,low?14:28);if(!low){tc(.8);for(let q=0;q<4;q++){const e=q&1?1:-1,f=q>1?1:-1,P=[[m+e*R*1.05,Y.c+f*R*.45],[m+e*R*1.05,Y.c+f*R*1.35],[m+e*R*.2,Y.c+f*R*1.35],[m+e*R*.72,Y.c+f*R*.86]];if(e*f<0)P.reverse();K.plate(F,P,0,.04,{edge:0});tc(.95);K.arc(F,m+e*R*.86,Y.c+f*R*.98,[[.2,.04],[.15,.1],[0,.12]],0,2*PI,6)}tc()}
      clock(B,low,F,m,Y.c,R)}
    tc();if(!low)for(let k=0;k<6;k++){const s=1.0+k*(L-2)/5;K.arc(F,s,65.45,[[.12,.07],[.2,.07],[.2,.03]],0,2*PI,8)}K.bake(true,()=>K.str(F,65.9,.45,.42));
    // round-headed pediment with its ball
    const P=[];for(let k=0;k<=8;k++)P.push([m+1.0*Math.cos(PI*k/8),66.3+1.0*Math.sin(PI*k/8)]);tc(.8);K.plate(F,P,-.4,.0,{back:1});tc();K.trim(F,P,.2,-.45,.16);const b=F.at(m,-.15);B.lathe(b[0],b[1],[[.2,67.25],[.12,67.4],[.1,67.5],[.17,67.66],[.16,67.84],[.05,68.1],[0,68.12]],8)}
  // round turrets on the corners
  for(const i of[-1,1])for(const j of[-1,1]){const q=K.P(cu+i*a,cv+j*a),sg=low?6:10,L=(P,col=1)=>{tc(col);B.lathe(...q,P,sg)};B.sel(...q,'hero');const pr=[[r*.62,54],[r*.62,58.9]];tc();K.blk(cu+i*(a+.02),cv+j*(a+.02),.55,.55,54,59.3,'flrk');if(!low){for(const f of K.ring([[-1,-1],[1,-1],[1,1],[-1,1]].map(p=>[cu+i*(a+.02)+p[0]*.55,cv+j*(a+.02)+p[1]*.55]))){tc(.8);for(let y=54.6;y<58.9;y+=.62)B.panel(f,0,f.L,y,y+.035,.008);tc();for(const e of[.14,f.L-.14])K.arc(f,e,59.5,[[.22,.1],[.1,.14],[0,.1]],0,2*PI,8);B.mould(f,0,f.L,[[0,58.85],[.08,58.95],[.08,59.1],[0,59.15]])}};
    B.bake=true;L([[.5,59.3],[.56,59.4],[.56,59.6],[.5,59.7],[.66,59.95],[.74,60.15],[r+.12,60.35],[r+.14,60.55],[r,60.65],[r,61.5],[r+.12,61.62],[r+.12,61.75],[r,61.8]]);for(let k=0;k<5;k++){const y=61.8+k*.64;br();B.lathe(...q,[[r,y],[r,y+.36]],sg);L([[r,y+.36],[r+.015,y+.37],[r+.015,y+.63],[r,y+.64]])}
    L([[r,65],[r+.05,65.05],[r+.05,65.85],[r+.15,65.95],[r+.34,66.12],[r+.36,66.3],[.66,66.36],[.62,66.45],[.6,67.15],[.74,67.25],[.76,67.38],[.64,67.45],[.64,67.65],[.56,67.98],[.36,68.28],[.16,68.42],[.09,68.55],[.08,68.75],[.16,68.9],[.16,69.02],[.07,69.2],[.03,69.5],[0,69.52]]);B.bake=false}
  // slated spire-base and octagonal lantern
  K.at(cu,cv);const oct=(R,t=PI/8)=>Array.from({length:8},(_,k)=>[cu+R*Math.cos(t+k*PI/4),cv+R*Math.sin(t+k*PI/4)]),sq=w=>[[w,-w],[w,w],[-w,w],[-w,-w]];
  const s8=w=>oct(1).map(([x,y])=>{const X=x-cu,Y=y-cv,k=w/Math.max(Math.abs(X),Math.abs(Y));return[cu+X*k,cv+Y*k]}),o8=R=>oct(R);sl(.85);B.bake=true;K.slope(s8(2.1),66.3,s8(1.72),67.5);K.slope(s8(1.72),67.5,o8(1.36),69.5);B.bake=false;
  const R=1.24,LZ=-.72;for(const[k,f]of K.ring(oct(R)).entries()){B.bake=true;tc();B.panel(f,0,f.L,69.4,71.7,0);B.mould(f,0,f.L,[[0,69.3],[.14,69.4],[.14,69.55],[.05,69.65],[.05,69.8],[0,69.85]]);B.bake=false;
    if(!low){tc(.62);B.panel(f,.2,f.L-.2,70.05,71.15,.012);tc(1.05);K.arc(f,f.L/2,70.9,[[.3,.03],[.22,.07],[.1,.02]],0,PI,5);B.box(f,f.L/2-.05,f.L/2+.05,70.05,70.9,.012,.1,'flrt');for(const e of[-1,1])B.box(f,f.L/2+e*.2-.04,f.L/2+e*.2+.04,70.05,70.75,.012,.07,'flr');for(const e of[.09,f.L-.09])B.box(f,e-.09,e+.09,69.85,71.3,0,.05,'flr')}
    tc();B.mould(f,0,f.L,[[0,71.25],[.05,71.32],[.05,71.55],[.16,71.68],[.16,71.82],[0,71.9]])}ld();K.poly(oct(R),71.88);
  // open copper cage, ball and vane
  const CO=[120,190,168],q=K.P(cu,cv),cg=[[1.13,71.88],[1.15,72.1],[1.05,72.45],[.8,72.82],[.46,73.1],[.14,73.28]];mt(MAT.PLAIN,CO);const nr=low?8:16;for(let k=0;k<nr;k++){const t=k/nr*2*PI,f=new Frame([[q[0],q[1]],[q[0]+Math.cos(t),q[1]+Math.sin(t)]]);for(let i=0;i<cg.length-1;i++){const[p0,h0]=cg[i],[p1,h1]=cg[i+1],w=.035;for(const e of low?[1]:[1,-1]){B.q(f,[p0,h0,e*.02],[p0-.05,h0,e*.02],[p1-.05,h1,e*.02],[p1,h1,e*.02],[0,0,e]);}B.q(f,[p0,h0,-w],[p0,h0,w],[p1,h1,w],[p1,h1,-w],[.8,.6,0],'s')}}for(const[x,h]of[[1.15,72.08],[.95,72.62],[.52,73.05]])B.lathe(...q,[[x,h-.03],[x+.03,h],[x,h+.03]],low?8:16);
  B.lathe(...q,[[.2,73.2],[.1,73.35],[.06,73.6],[.13,73.72],[.06,73.84],[.05,74.3],[.16,74.42],[.21,74.6],[.14,74.8],[.05,74.95],[.06,75.2],[.02,75.3],[.02,76.15],[0,76.2]],8);
}
// white glass dial in a black iron skeleton, Roman hours, ten to ten
function clock(B,low,F,m,y,R){const d=.05,n=low?16:32,P=(t,r)=>[m+Math.sin(t)*r,y+Math.cos(t)*r];B.m=MAT.PLAIN;B.c=[236,238,234];B.emis=26;for(let i=0;i<n;i+=2){const a=P(i/n*2*PI,R),b=P((i+1)/n*2*PI,R),c=P((i+2)/n*2*PI,R);B.q(F,[m,y,d],[...c,d],[...b,d],[...a,d],[0,0,1])}B.emis=0;B.c=[30,30,34];
  const bar=(t,r0,r1,w0,w1,e)=>{const s=Math.sin(t),c=Math.cos(t);B.q(F,[m+s*r0-c*w0,y+c*r0+s*w0,d+e],[m+s*r0+c*w0,y+c*r0-s*w0,d+e],[m+s*r1+c*w1,y+c*r1-s*w1,d+e],[m+s*r1-c*w1,y+c*r1+s*w1,d+e],[0,0,1])};
  const ring=(r0,r1)=>{for(let i=0;i<n;i++){const t=i/n*2*PI,u=(i+1)/n*2*PI;B.q(F,[...P(t,r0),d+.012],[...P(t,r1),d+.012],[...P(u,r1),d+.012],[...P(u,r0),d+.012],[0,0,1])}};ring(R*.94,R);if(!low)ring(R*.58,R*.61);
  const H=[3,2,2,3,3,3,3,4,4,3,2,3];for(let h=0;h<12;h++){const t=(h+1)/12*2*PI;if(low)bar(t,R*.66,R*.92,.1,.13,.014);else{const k=H[h];for(let j=0;j<k;j++){const o=(j-(k-1)/2)*.085;bar(t+o/(R*.8),R*.66,R*.91,.026,.034,.014)}}}
  if(!low){for(let k=0;k<12;k++){const t=(k+.5)/12*2*PI;bar(t,R*.61,R*.94,.01,.012,.012);if(k%2)bar(t,R*.3,R*.58,.018,.018,.012)}const g=(a,b)=>{const p=P(a,R*.3),q=P(b,R*.3),l=Math.hypot(q[0]-p[0],q[1]-p[1]),x=-(q[1]-p[1])/l*.018,y=(q[0]-p[0])/l*.018;B.q(F,[p[0]-x,p[1]-y,d+.012],[p[0]+x,p[1]+y,d+.012],[q[0]+x,q[1]+y,d+.012],[q[0]-x,q[1]-y,d+.012],[0,0,1])};for(let k=0;k<6;k++)g((2*k+1.5)/12*2*PI,(2*k-.5)/12*2*PI)}
  const M=50,hh=9+M/60;bar(hh/12*2*PI,-.15,R*.55,.06,.1,.04);bar(M/60*2*PI,-.2,R*.86,.045,.06,.055)}
