// Shared tools for the corner at Bond Street station: windows, canted bays, lit shop windows, halls, blocks of building behind the fronts.
// A wall is a Frame: s to the right as you face it, d towards you, h metres above sea level.
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{tools}from'./lm_cx_kit.js?v=2b0547ed';
import{putMark}from'./brands.js?v=2b0547ed';
import{sign}from'./facade.js?v=2b0547ed';
export const hyp=Math.hypot,PL=MAT.PLAIN;
export const BLK=[22,22,24],WH=[240,240,236],NAVY=[26,28,96];
export function kitOf(ctx){const T=tools(ctx),{B,low,set,bake,fr,at,fine,op,wall,jamb,pane,box,pl,disc,words,face,poly,slab}=T;
  // a piece of wall set out from another: (s0,d0) to (s1,d1); it borrows that wall's baked light
  const sub=(F,s0,d0,s1,d1)=>{const a=F.at(s0,d0),b=F.at(s1,d1),G=new Frame([[a[0],a[1]],[b[0],b[1]]]),R=F.R;G.R=null;if(R){const e=v=>Math.max(0,Math.min(1,v/R.L)),u=e(s0),v=e(s1);G.R={...R,x:R.x+Math.min(u,v)*(R.w-1),w:1+Math.max(.002,Math.abs(v-u))*(R.w-1),L:G.L}}return G};
  // window: jambs, glass, frame, n lights and a transom at height t (0..1); stone = colour of mullions standing in the plane of the wall
  function win(F,p,o={}){const d=o.d??0,dep=o.dep??.16,g=d-dep,fc=o.frame||[226,224,216];if(o.jc){const m=B.m,c=B.c;set(o.jm??B.m,o.jc);jamb(F,p,d,g,{sill:o.sill});B.m=m;B.c=c}else jamb(F,p,d,g,{sill:o.sill});
    pane(F,p,g+.01,o.t??4,fc,{seed:o.seed,fw:o.fw});const n=o.n||1,w=o.w||.09,z=o.d1??d-.02;
    if(n>1||o.tr){const m=B.m,c=B.c;set(o.mm??PL,o.mc||fc);for(let i=1;i<n;i++){const x=p.a+(p.z-p.a)*i/n;box(F,x-w/2,x+w/2,p.y0,p.r>.01?T.crv(p,x):p.y1,g,z,low?'f':'flr')}if(o.tr)for(const t of[].concat(o.tr)){const y=p.y0+(p.y1-p.y0)*t;box(F,p.a,p.z,y-w*.45,y+w*.45,g,z-.01,low?'f':'ftb')}B.m=m;B.c=c}
    if(!low&&o.fr!==0)fine(F,p.a,()=>{const m=B.m,c=B.c,e=.045;set(PL,fc);for(let i=0;i<n;i++){const a=p.a+(p.z-p.a)*i/n+(i?w/2:0),b=p.a+(p.z-p.a)*(i+1)/n-(i<n-1?w/2:0),y1=p.r>.01?p.y1-p.r:p.y1;for(const[u,v]of[[a,a+e],[b-e,b]])box(F,u,v,p.y0,y1,g+.01,g+.05,'flr');box(F,a,b,p.y0,p.y0+e*1.3,g+.01,g+.06,'ft');box(F,a,b,y1-e,y1,g+.01,g+.05,'fb')}B.m=m;B.c=c})}
  // three-sided bay: section [[s,d]...], storeys = window bands [[y0,y1]...], from h0 to h1
  function canted(F,S,h0,h1,W,o={}){for(let i=0;i<S.length-1;i++){const[a,b]=[S[i],S[i+1]],G=sub(F,a[0],a[1],b[0],b[1]);if(G.L<.05)continue;const e=o.e??.07,n=o.split?.[i]||1,ops=[];for(const[y0,y1]of W)for(let k=0;k<n;k++)ops.push(op((k+.5)*G.L/n,G.L/n-2*e,y0,y1));
      set(o.m??MAT.STUCCO,o.c);bake(!o.nb,()=>wall(G,0,G.L,h0,h1,o.blind?.includes(i)?[]:ops));if(!o.blind?.includes(i))for(const p of ops){set(o.m??MAT.STUCCO,o.c);win(G,p,{dep:o.dep??.1,t:4,frame:o.frame||[70,74,80],fr:0})}}}
  // upright walls round an outline and a flat top
  function block(P,h0,h1,o={}){const n=P.length;set(o.m??MAT.STUCCO,o.c||[150,148,142]);bake(true,()=>{for(let i=0;i<n;i++){if(o.skip?.includes(i))continue;const F=fr(P[i],P[(i+1)%n]);if(F.L<.02)continue;at(F,F.L/2);B.panel(F,0,F.L,h0,h1)}if(o.top!==0){set(MAT.LEAD,o.tc||[112,112,110]);B.sel(P[0][0],P[0][1],'hero');poly(P,h1)}})}
  // the lit inside of a shop window: back, sides, floor, ceiling, then clear glass with bars
  function shop(F,a,z,y0,y1,o={}){const d=o.d??-.06,D=d-(o.dep||1.5),bc=o.back||[150,140,126],e=o.e??34;at(F,(a+z)/2);if(o.bake!==0)B.bake=true;pl(bc);B.emis=e;B.panel(F,a,z,y0,y1,D,[.75,.75,1,1]);
      pl(bc.map(v=>v*.72));B.emis=e*.7;B.q(F,[a,y0,d],[a,y0,D],[a,y1,D],[a,y1,d],[1,0,0],'s',[.6,.8,.9,.7]);B.q(F,[z,y0,d],[z,y0,D],[z,y1,D],[z,y1,d],[-1,0,0],'s',[.6,.8,.9,.7]);pl(o.floor||[108,96,82]);B.q(F,[a,y0,d],[z,y0,d],[z,y0,D],[a,y0,D],[0,1,0],'t',[.9,.9,.7,.7]);pl(o.ceil||[196,192,184]);B.emis=e*1.4;B.q(F,[a,y1,d],[z,y1,d],[z,y1,D],[a,y1,D],[0,-1,0],'t',[.6,.6,.9,.9]);B.emis=0;B.bake=false;o.fill?.(D,d);
    if(!low&&o.spots!==0){at(F,(a+z)/2,'hi');for(let s=a+.45;s<z-.2;s+=o.sp||.9){pl([250,244,226]);B.emis=170;box(F,s-.05,s+.05,y1-.1,y1-.01,(d+D)/2-.05,(d+D)/2+.05,'flrb');B.emis=0}}
    at(F,(a+z)/2);if(o.glass!==0){set(PL,o.gc||[70,84,90],13);const M0=B.M;B.M=B.mesh('clear');B.panel(F,a,z,y0,y1,d);B.M=M0;B.flag=0}
    const n=o.n||1,w=o.w||.06;pl(o.frame||BLK);for(let i=0;i<=n;i++){const x=a+(z-a)*i/n;box(F,Math.max(a,x-w/2),Math.min(z,x+w/2),y0,y1,d-.03,d+.04,low?'f':'flr')}for(const y of[y0+.03,y1-.03,...(o.tr||[])])box(F,a,z,y-.03,y+.03,d-.03,d+.045,low?'f':'ftb')}
  // a standing dummy: legs, body, head, a shirt colour
  function dummy(F,s,y,d,c,o={}){if(low)return;const[x,Y]=F.at(s,d),k=o.k||1,L=(p,c)=>{pl(c);B.lathe(x,Y,p.map(q=>[q[0]*k,y+q[1]*k]),7)};B.emis=o.e??24;L([[.07,0],[.085,.45],[.13,.85]],o.leg||[34,34,38]);L([[.14,.82],[.13,1.0],[.19,1.34],[.12,1.43],[.05,1.47]],c);L([[.045,1.46],[.05,1.53],[.095,1.62],[.09,1.74],[0,1.8]],o.skin||[226,222,214]);for(const g of[-1,1]){const p=F.at(s+g*.21*k,d);pl(c);B.lathe(p[0],p[1],[[.03,y+.78*k],[.045,y+1.1*k],[.05,y+1.36*k],[0,y+1.4*k]],5)}B.emis=0}
  // a way in: floor following the pavement, side walls, back, ceiling with lamps
  function hall(F,a,z,top,D,o={}){const d=o.d??0,g=(s,e)=>{const p=F.at(s,Math.max(e,-.1));return ctx.GH(p[0],p[1])+.02},w=o.wall||[176,170,158];at(F,(a+z)/2);bake(true,()=>{pl(w);B.emis=o.e??14;const ya=g(a,d),yz=g(z,d);B.q(F,[a,ya,d-D],[z,yz,d-D],[z,top,d-D],[a,top,d-D],[0,0,1],'f',[.5,.5,.6,.6]);B.q(F,[a,ya,d],[a,ya,d-D],[a,top,d-D],[a,top,d],[1,0,0],'s',[.8,.5,.55,.8]);B.q(F,[z,yz,d],[z,yz,d-D],[z,top,d-D],[z,top,d],[-1,0,0],'s',[.8,.5,.55,.8]);set(o.fm??PL,o.floor||[112,110,106]);B.emis=0;B.q(F,[a,ya,d+.02],[z,yz,d+.02],[z,yz,d-D],[a,ya,d-D],[0,1,0],'t',[1,1,.6,.6]);pl(o.ceil||[96,96,98]);B.emis=6;B.q(F,[a,top,d],[z,top,d],[z,top,d-D],[a,top,d-D],[0,-1,0],'t',[.7,.7,.5,.5]);B.emis=0});
    const nx=Math.max(1,Math.round((z-a)/1.9)),nd=Math.max(1,Math.round(D/2.2));pl([255,250,236]);B.emis=190;for(let i=0;i<nx;i++)for(let j=0;j<nd;j++){const s=a+(z-a)*(i+.5)/nx,e=d-D*(j+.5)/nd;B.q(F,[s-.14,top-.015,e+.14],[s+.14,top-.015,e+.14],[s+.14,top-.015,e-.14],[s-.14,top-.015,e-.14],[0,-1,0],'t')}B.emis=0;const p=F.at((a+z)/2,d-D*.4);ctx.glow.push([p[0],p[1],top-.3,.6])}
  const brandMark=(F,i,c,y,W,H,d,on=BLK,ink=WH,own=0)=>{const r=putMark(B,F,ctx,sign,i,c,y,W,H,d,on,ink,own);B.flag=0;return r};
  // the sports shop's mark: its white letters alone, without the disc
  const JD=(F,c,y,H,d,col=WH)=>{const e=ctx.logo(267,1);if(!e)return;const w=H*(e.w/64)*2.3,h=H*2.3;B.emis=80;sign(B,F,c-w/2+H*.02,c+w/2+H*.02,y-h/2,y+h/2,d,e,col);B.flag=0;B.emis=0};const sgn=(...a)=>{sign(B,...a);B.flag=0};
  // flat square box with the station roundel, standing out from a wall: both faces
  function signBox(F,s,y,o={}){const w=o.w||.75,h=o.h||.68,x=o.x||.12;at(F,s);pl([236,236,234]);B.emis=40;box(F,s-.07,s+.07,y-h/2,y+h/2,x,x+w,'flrtb');B.emis=0;for(const g of[1,-1]){const G=g>0?sub(F,s-.072,x,s-.072,x+w):sub(F,s+.072,x+w,s+.072,x),c=G.L/2;at(G,c);B.emis=50;pl([206,32,36]);T.arc(G,c,y,[[h*.235,.004],[h*.34,.004]],low?10:18,0,2*Math.PI);pl([24,34,120]);B.panel(G,c-h*.42,c+h*.42,y-h*.075,y+h*.075,.007);if(!low)words(G,'UNDERGROUND',c,y,h*.17,.01,WH,'sans',h*.78);B.emis=0}}
  // place for a hard edge that walkers meet
  const stop=(F,a,z,d=0)=>{const p=F.at(a,d),q=F.at(z,d);ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])};
  const text=(F,t,c,y,H,d,col,f,max,e=60)=>{B.emis=e;const w=words(F,t,c,y,H,d,col,f,max);B.emis=0;return w};
  // bar between points of a wall's own space [s,h,d]
  const pole=T.ring,ring=(F,c,h,r0,r1,d0,d1,n=12)=>T.arc(F,c,h,[[r0,d0],[r0,d1],[r1,d1],[r1,d0]],n,0,2*Math.PI);
  const rod=(F,p,q,r,n=5)=>{const a=F.at(p[0],p[2]),b=F.at(q[0],q[2]);T.tube([a[0],a[1],p[1]],[b[0],b[1],q[1]],r,n)};
  const tri3=(F,L,ref,ao=1)=>face(L.map(p=>{const a=F.at(p[0],p[2]);return[a[0],a[1],p[1]]}),ref,ao);
  return{...T,ctx,sgn,pole,ring,sub,win,canted,block,shop,dummy,hall,brandMark,JD,signBox,stop,text,rod,tri3}}
// a sheet measured in one plane laid on another: the same point seen from the same camera
export const sheet=(c0,c1,zc,k)=>({s:v=>c1+(v-c0)*k,z:v=>zc+(v-zc)*k});
