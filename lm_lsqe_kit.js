// Shared hands for the east side of Leicester Square: fronts with cut openings, sash and casement bars, lettering in relief, plain backs and roofs.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{sign}from'./facade.js?v=87c20b03';
import{kit,E}from'./lm_picc_kit.js?v=87c20b03';
export{E,MAT,Frame,sign};
export function hands(ctx){
  const K=kit(ctx),{B,low,set,bake,fr,at,fine,op,wall,jamb,pane,box,slab}=K,P=MAT.PLAIN;
  // letters laid flat on a wall: centre c,y; cap height h; w fixes the width
  const T=(F,t,f,c,y,h,d,col,o={})=>{const q=ctx.txt(t,f);if(!q)return 0;const hh=h*1.42,w=o.w?o.w*(q.w/(q.w-10)):q.w/64*hh*(o.k||1);at(F,c);const e=B.emis;B.emis=o.em??0;
    if(o.v)sign(B,F,c-hh/2,c+hh/2,y-w/2,y+w/2,d,q,col,{v:1});else sign(B,F,c-w/2,c+w/2,y-hh/2,y+hh/2,d,q,col);B.emis=e;return w};
  // a lit surface by day and night
  const lit=(c,e,f)=>{const m=B.m,k=B.c,g=B.flag,x=B.emis;B.m=P;B.c=c;B.flag=6;B.emis=e;f();B.m=m;B.c=k;B.flag=g;B.emis=x};
  // bars in front of a pane: fractions across and up, in frame colour
  const bars=(F,p,d,c,o={})=>fine(F,(p.a+p.z)/2,()=>{set(P,c);const w=p.z-p.a,h=p.y1-p.y0,b=o.b||.045,t=o.t||.06,e=d+.045,top=p.y1-(p.r||0);
    B.box(F,p.a,p.a+t,p.y0,top,d,e,'fr');B.box(F,p.z-t,p.z,p.y0,top,d,e,'fl');B.box(F,p.a+t,p.z-t,p.y0,p.y0+t*1.2,d,e,'ft');if(!p.r)B.box(F,p.a+t,p.z-t,p.y1-t,p.y1,d,e,'fb');
    for(const u of o.x||[]){const s=p.a+w*u;B.box(F,s-b/2,s+b/2,p.y0+t,p.r?K.crv(p,s):p.y1-t,d,e-.01,'flr')}for(const u of o.y||[]){const s=p.y0+h*u;B.box(F,p.a+t,p.z-t,s-b/2,s+b/2,d,e,'ftb')}});
  // a wall with openings. On the headset the glass simply lies on the wall.
  // opening extras: d depth of glass, t glass kind, f frame colour, bx/by bars, sill:[projection,height,overrun,colour]
  function front(F,a,z,h0,h1,ops,skin,o={}){const dd=o.d||0,s0=o.hole===0||low;at(F,(a+z)/2);skin();bake(true,()=>{wall(F,a,z,h0,h1,low?[]:ops,dd);if(!low)for(const p of ops)jamb(F,p,dd-(p.d??.22),dd)});
    for(const p of ops){at(F,(p.a+p.z)/2);const e=p.d??.22,g=low?dd+.02:dd-e;if(p.fill){p.fill(g,p)}else pane(F,p,g,p.t??0,p.f||[236,234,226],{fw:p.fw,fh:p.fh});if(p.bx||p.by)bars(F,p,dd-e+.01,p.f||[236,234,226],{x:p.bx,y:p.by,b:p.b,t:p.ft});
      if(p.sill){const[x,h,v,c]=p.sill;if(c)set(MAT.STUCCO,c);else skin();at(F,(p.a+p.z)/2);box(F,p.a-v,p.z+v,p.y0-h,p.y0,dd,dd+x,'flrtb')}}}
  // moulded surround of a square opening
  const sur=(F,p,t,x,o={})=>{const f=o.low?0:1,g=()=>{B.box(F,p.a-t,p.a,p.y0-(o.foot||0),p.y1+t,0,x,'flr');B.box(F,p.z,p.z+t,p.y0-(o.foot||0),p.y1+t,0,x,'flr');B.box(F,p.a,p.z,p.y1,p.y1+t,0,x,'fb');B.box(F,p.a-t,p.z+t,p.y1+t-.001,p.y1+t,0,x,'t')};if(low)return;fine(F,(p.a+p.z)/2,g)};
  const mould=(F,a,z,pr,o)=>{at(F,(a+z)/2);bake(true,()=>K.mld(F,a,z,pr,o))};
  // plain back or side wall. wins: rows [[y0,y1],...], spacing; edge wall lit
  function back(p,q,y0,y1,skin,o={}){const F=fr(p,q,y0,y1,{res:1.1});at(F,F.L/2);skin();const O=[];if(o.rows){const n=Math.max(1,Math.floor((F.L-1.4)/(o.p||3.1))),w=(F.L-1.4)/n;if(F.L>3.2)for(let i=0;i<n;i++)for(const[a,b]of o.rows)O.push(op(.7+(i+.5)*w,o.w||1.05,a,b))}
    bake(true,()=>B.panel(F,0,F.L,y0,y1));for(const s of O){if(!low){set(P,o.f||[226,224,216]);B.box(F,s.a-.06,s.z+.06,s.y0-.1,s.y1+.06,0,.05,'flrt')}pane(F,s,.06,o.t??0,o.f||[226,224,216])}
    if(y1-y0>2){const t=.22,b=y1-(o.in??1.5),e=F.L;skin();B.q(F,[0,b,-t],[e,b,-t],[e,y1,-t],[0,y1,-t],[0,0,-1]);B.q(F,[0,y1,0],[e,y1,0],[e,y1,-t],[0,y1,-t],[0,1,0],'t')}
    if(o.cope){skin();K.box(F,0,F.L,y1-.001,y1+.12,-.25,.06,'ftlrb')}return F}
  // one glyph of the cinema's octagonal letters: outer width w, height h, stroke t, shrunk by m. Returns {p,holes}
  function glyph(c,w,h,t,m){const a=m,b=w-m,g=h-m,k=w*.3,ck=Math.max(.02,k-m*.55),oc=(x0,x1,y0,y1,q,left=1)=>left?[[x0+q,y0],[x1-q,y0],[x1,y0+q],[x1,y1-q],[x1-q,y1],[x0+q,y1],[x0,y1-q],[x0,y0+q]]:[[x0,y0],[x1-q,y0],[x1,y0+q],[x1,y1-q],[x1-q,y1],[x0,y1]],i=t-m,ik=Math.max(.02,k-i*.55);
    if(c==='O')return{p:oc(a,b,a,g,ck),h:[oc(i,w-i,i,h-i,ik)]};if(c==='D')return{p:oc(a,b,a,g,ck,0),h:[oc(i,w-i,i,h-i,ik,0)]};
    if(c==='E'){const u=h/2-t/2+m,v=h/2+t/2-m,r=w*.86-m;return{p:[[a,a],[b,a],[b,i],[i,i],[i,u],[r,u],[r,v],[i,v],[i,h-i],[b,h-i],[b,g],[a,g]],h:[]}}
    const s=t*1.05;return{p:[[a,a],[i,a],[i,h-s*1.9-m*.3],[w-i-m*.2,a],[b,a],[b,g],[w-i,g],[w-i,s*1.9+m*.3],[i+m*.2,g],[a,g]],h:[]}}
  // ODEON in relief. place(i) gives the lower left corner of letter i; cols: [side and rim, groove, core]
  function odeon(F,place,w,h,t,d0,d1,cols,o={}){[...'ODEON'].forEach((c,i)=>{const q=place(i);if(!q)return;at(F,q[0]);const lay=(m,a,b,col,f)=>{const g=glyph(c,w,h,t,m),mv=p=>[q[0]+p[0],q[1]+p[1]];if(f)lit(col,f,()=>slab(F,g.p.map(mv),a,b,{holes:g.h.map(r=>r.map(mv).reverse()),edge:!low}));else{set(P,col);slab(F,g.p.map(mv),a,b,{holes:g.h.map(r=>r.map(mv).reverse())});if(!low&&b-a>.1)for(const r of g.h)rim(F,r.map(mv),a,b)}};
      B.emis=o.em??26;lay(0,d0,d1,cols[0]);B.emis=0;if(!low){fine(F,q[0],()=>{lay(t*.17,d1,d1+.012,cols[1]);B.emis=o.em??26;lay(t*.34,d1+.012,d1+.024,cols[2]);B.emis=0})}})}
  const rim=(F,r,d0,d1)=>{const n=r.length;for(let i=0;i<n;i++){const a=r[i],b=r[(i+1)%n],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y);if(l<.004)continue;B.q(F,[a[0],a[1],d0],[b[0],b[1],d0],[b[0],b[1],d1],[a[0],a[1],d1],[-y/l,x/l,0],'s',[.5,.5,.8,.8])}};
  // picture on a screen: colour(u,v) carried by a net of points
  function screen(F,a,z,y0,y1,d,f,nu,nv,em=70){if(low){nu=Math.ceil(nu/2);nv=Math.ceil(nv/2)}at(F,(a+z)/2);lit([0,0,0],em,()=>{const I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){B.c=f(i/nu,j/nv);const s=a+(z-a)*i/nu,h=y0+(y1-y0)*j/nv;I.push(B.fv(F,s,h,d,0,0,1,s,h,1))}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i;B.tri(I[k],I[k+1],I[k+nu+2]);B.tri(I[k],I[k+nu+2],I[k+nu+1])}})}
  // flat shape shining on a screen
  const shape=(F,pts,d,col,em=70)=>lit(col,em,()=>slab(F,pts,d,d,{edge:false}));
  const clear=(F,c,f)=>{const M=B.M,k=B.kind;at(F,F.L/2,'clear');set(P,c,13);f();B.flag=0;at(F,F.L/2,k);B.M=M};
  // turned things (columns, pots, shrubs) that take the wall's own light
  const turn=(F,s,d,prof,seg=8)=>{const q=F.at(s,d);B.lathe(q[0],q[1],prof,seg,{F,s})};
  // lettering on a slope: (y0,d0) is its lower edge, (y1,d1) its upper edge, c,t the middle of the word along it and up it (0..1), h the capital height
  const slopeText=(F,t,f,c,y0,d0,y1,d1,u,h,col,o={})=>{const q=ctx.txt(t,f);if(!q)return;const l=Math.hypot(y1-y0,d0-d1),hh=h*1.42,w=o.w?o.w*(q.w/(q.w-10)):q.w/64*hh*(o.k||1),n=[(d0-d1)/l,(y1-y0)/l],P=Object.create(B);at(F,c);P.fv=(F,s,v,d,a,b,e,x,y,ao)=>B.fv.call(P,F,s,y0+(y1-y0)*v/l+.015*n[0],d0+(d1-d0)*v/l+.015*n[1],0,n[0],n[1],x,y,ao);P.emis=o.em??0;sign(P,F,c-w/2,c+w/2,u*l-hh/2,u*l+hh/2,0,q,col,o)};
  // sloping awning: from wall height y1 at d0 to y0 at d1, with a valance
  function awning(F,a,z,y1,y0,d0,d1,v,col,o={}){at(F,(a+z)/2);const dy=y1-y0,dd=d1-d0,l=Math.hypot(dy,dd),n=[0,dd/l,dy/l],m=n.map(q=>-q),dk=col.map(q=>q*.62);set(MAT.STUCCO,col);B.q(F,[a,y0,d1],[z,y0,d1],[z,y1,d0],[a,y1,d0],n,'t');if(v)B.panel(F,a,z,y0-v,y0,d1);set(MAT.STUCCO,dk);B.q(F,[a,y0-.01,d1],[z,y0-.01,d1],[z,y1-.02,d0],[a,y1-.02,d0],m,'t',[.6,.6,.45,.45]);if(v)B.q(F,[a,y0-v,d1-.012],[z,y0-v,d1-.012],[z,y0,d1-.012],[a,y0,d1-.012],[0,0,-1],'f',[.6,.6,.6,.6]);
    if(o.side!==0){set(MAT.STUCCO,col);for(const[s,g]of[[a,-1],[z,1]])for(const e of[1,-1]){const i=[[s,y0,d1],[s,y1,d0],[s,y0,d0]].map(p=>B.fv(F,p[0],p[1],p[2],g*e,0,0,p[2],p[1],.8));B.tri(i[0],i[1],i[2])}}}
  // shop or doorway of glass leaves between posts, set back at depth d
  function leaves(F,a,z,y0,y1,d,n,col,o={}){at(F,(a+z)/2);const w=(z-a)/n;for(let i=0;i<n;i++)pane(F,op(a+(i+.5)*w,w-.01,y0,y1),d,o.t??5,col);if(!low)fine(F,(a+z)/2,()=>{set(P,col);for(let i=0;i<=n;i++){const s=a+i*w;B.box(F,s-.04,s+.04,y0,y1,d,d+.08,'flr')}if(o.h)B.box(F,a,z,o.h-.05,o.h+.05,d,d+.09,'ftb')})}
  const shopBed=(F,a,z,y0,y1,d,col)=>{at(F,(a+z)/2);set(P,col);B.q(F,[a,y0,d],[z,y0,d],[z,y0,0],[a,y0,0],[0,1,0],'t',[.5,.5,.8,.8]);B.q(F,[a,y1,d],[z,y1,d],[z,y1,0],[a,y1,0],[0,-1,0],'t',[.3,.3,.5,.5]);B.q(F,[a,y0,d],[a,y0,0],[a,y1,0],[a,y1,d],[1,0,0],'s',[.5,.8,.8,.5]);B.q(F,[z,y0,d],[z,y0,0],[z,y1,0],[z,y1,d],[-1,0,0],'s',[.5,.8,.8,.5])};
  return{...K,T,lit,bars,front,sur,mould,back,odeon,glyph,rim,screen,shape,clear,awning,turn,slopeText,leaves,shopBed,PL:P}}
