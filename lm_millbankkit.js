// What the two Millbank blocks of Sir Frank Baines (1927-30) share: steel casements in rusticated Portland stone, flared lintels, modillion cornices, Ionic columns,
// iron balconies, mask keystones and ribbed roofs. Heights are above sea level; wall paths run with the street on their right.
import{MAT,Frame}from'./builder.js?v=89e9b3a4';
import{set,ring}from'./lm_parklane_kit.js?v=89e9b3a4';
import{lump}from'./orders.js?v=89e9b3a4';
export{set,ring};
export const STN=[207,204,194],RUS=[184,180,168],PALE=[220,217,208],GRN=[166,166,163],GRN2=[150,151,150],FRM=[226,224,214],IRON=[34,35,38],SOOT=[150,144,130],BRZ=Object.assign([58,48,35],{mt:.8});
export const here=(B,F,s,k='hero')=>{const q=F.at(s,0);B.sel(q[0],q[1],k)};
// metal casement: two triangles, the small panes drawn by the glass material, which is told the window is kx by ky times larger so that it draws more of them
export function pane(B,F,a,z,y0,y1,d,seed,kx=2.15,ky=1.75,frame=FRM,ty=1){const S=[B.M,B.m,B.c,B.emis,B.p2,B.flag];B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.min(255,Math.round((z-a)*kx*12));B.emis=Math.min(255,Math.round((y1-y0)*ky*12));B.p2=seed&255;B.flag=ty;B.c=frame;
  const V=(s,y,u,v,ao)=>B.fv(F,s,y,d,0,0,1,u,v,ao),p=V(a,y0,0,0,.85),q=V(z,y0,1,0,.85),r=V(z,y1,1,1,.66),t=V(a,y1,0,1,.66);B.tri(p,q,r);B.tri(p,r,t);[B.M,B.m,B.c,B.emis,B.p2,B.flag]=S}
// the rusticated material with its courses drawn at their true height, a foot or so
export function fine(B,fn){B.fv=function(F,s,h,d,a,b,c,u,w,ao){return Object.getPrototypeOf(this).fv.call(this,F,s,h,d,a,b,c,u*1.25,w*1.5,ao)};fn();delete B.fv}
// one storey of wall: O=[[a,z,y0,y1,seed],...] left to right. Near version: real openings; headset: panes laid on a plain wall
export function storey(B,F,s0,s1,h0,h1,O,o={}){const low=B.low,M=B.m,C=B.c,bk=B.bake,d=o.d||0,dp=o.dp??.28;B.bake=o.bake??true;
  const wall=()=>{if(low)B.panel(F,s0,s1,h0,h1,d);else{let s=s0;for(const[a,z,y0,y1]of O){B.panel(F,s,a,h0,h1,d);B.panel(F,a,z,h0,y0,d);B.panel(F,a,z,y1,h1,d);s=z}B.panel(F,s,s1,h0,h1,d)}};if(M===MAT.RUSTIC)fine(B,wall);else wall();
  B.bake=false;
  for(const[a,z,y0,y1,sd=0,rd,op=0]of O){const g=low?d+.03:d-(rd??dp);if(!low){set(B,MAT.ASHLAR,(o.rev||C).map(v=>v*.88));B.q(F,[a,y0,d],[a,y0,g],[a,y1,g],[a,y1,d],[1,0,0],'s',[.85,.55,.5,.85]);B.q(F,[z,y0,d],[z,y0,g],[z,y1,g],[z,y1,d],[-1,0,0],'s',[.85,.55,.5,.85]);if(!(op&1))B.q(F,[a,y1,d],[z,y1,d],[z,y1,g],[a,y1,g],[0,-1,0],'t',[.6,.6,.35,.35]);if(!(op&2))B.q(F,[a,y0,d],[z,y0,d],[z,y0,g],[a,y0,g],[0,1,0],'t',[1,1,.65,.65])}
    if(sd!==-1)pane(B,F,a,z,y0,y1,g,(a*17+y0*31+sd)|0,o.kx,o.ky,o.frame,o.ty)}
  B.bake=bk;set(B,M,C)}
export const O=(cols,w,y0,y1)=>cols.map(c=>[c-w/2,c+w/2,y0,y1]);
// flared lintel: wedges standing forward in turn, the middle one most; n odd
export function flare(B,F,c,w,y0,y1,n=5,x=.05,col=PALE){const low=B.low,M=B.m,C=B.c;set(B,MAT.ASHLAR,col);if(low){B.q(F,[c-w/2,y0,.03],[c+w/2,y0,.03],[c+w/2+.28,y1,.03],[c-w/2-.28,y1,.03],[0,0,1]);set(B,M,C);return}
  const W0=w,W1=w+.56,m=(n-1)/2;for(let i=0;i<n;i++){const k=Math.abs(i-m),d=.04+x*(i%2===m%2?1.5:.6)+(k===0?.05:0),h=y1-(k===m?.16:k?.06:0),p=c-W0/2+W0*i/n,q=c-W0/2+W0*(i+1)/n,r=c-W1/2+W1*(i+1)/n,t=c-W1/2+W1*i/n;
    B.q(F,[p,y0,d],[q,y0,d],[r,h,d],[t,h,d],[0,0,1]);B.q(F,[p,y0,0],[p,y0,d],[t,h,d],[t,h,0],[-1,0,0],'s',[.6,.9,.95,.65]);B.q(F,[q,y0,0],[q,y0,d],[r,h,d],[r,h,0],[1,0,0],'s',[.6,.9,.95,.65]);B.q(F,[t,h,d],[r,h,d],[r,h,0],[t,h,0],[0,1,0],'t')}
  set(B,M,C)}
// sill string with a plain band under it
export function string(B,F,s0,s1,h,o={}){const M=B.m,C=B.c;set(B,MAT.ASHLAR,o.c||STN);const x=o.x??.12,t=o.t??.5;if(B.low){B.q(F,[s0,h-t,.025],[s1,h-t,.025],[s1,h,.025],[s0,h,.025],[0,0,1]);set(B,M,C);return}
  B.mould(F,s0,s1,[[0,h-t],[.03,h-t+.02],[.03,h-.2],[x,h-.14],[x,h-.03],[0,h]],{m0:o.m0??0,m1:o.m1??0});set(B,M,C)}
// main cornice: bed mould, modillions, corona and a soot-dark weathering. Lip at height h, projection x
export function corn(B,F,s0,s1,h,x,o={}){const M=B.m,C=B.c,bk=B.bake,m0=o.m0??0,m1=o.m1??0,d=o.d||0;B.bake=true;set(B,MAT.ASHLAR,STN);
  B.mould(F,s0,s1,[[d,h-x*1.15],[d+x*.1,h-x*1.05],[d+x*.1,h-x*.92],[d+x*.24,h-x*.8],[d+x*.24,h-x*.5],[d+x*.8,h-x*.46],[d+x*.84,h-x*.14],[d+x,h]],{m0,m1});set(B,MAT.ASHLAR,SOOT);B.mould(F,s0,s1,[[d+x,h],[d,h+x*.22]],{m0,m1});B.bake=false;
  if(!B.low&&o.mod!==false){set(B,MAT.ASHLAR,STN);const n=Math.max(1,Math.round((s1-s0)/(o.step||.62)));for(let i=0;i<n;i++){const c=s0+(i+.5)*(s1-s0)/n;B.box(F,c-.11,c+.11,h-x*.78,h-x*.48,d+x*.2,d+x*.74,'flrb')}}
  B.bake=bk;set(B,M,C)}
// simple bed-and-corona for smaller entablatures
export function cap(B,F,s0,s1,h,x,o={}){const M=B.m,C=B.c;set(B,MAT.ASHLAR,o.c||STN);const d=o.d||0,t=o.t??x*1.5;B.mould(F,s0,s1,B.low?[[d,h-t],[d+x,h-t*.3],[d+x,h],[d,h+.03]]:[[d,h-t],[d+x*.25,h-t*.85],[d+x*.3,h-t*.6],[d+x*.75,h-t*.5],[d+x*.8,h-t*.16],[d+x,h],[d,h+.05]],{m0:o.m0??1,m1:o.m1??1});set(B,M,C)}
// a mask on a keystone: brow, nose, cheeks, beard or hair; i picks who it is. About 90 triangles
export function mask(B,F,c,y,s=1,i=0,d=0){const M=B.m,C=B.c;set(B,MAT.ASHLAR,[PALE,STN,[202,193,174]][i%3]);if(B.low){B.box(F,c-.15*s,c+.15*s,y,y+.42*s,d,d+.2*s,'flrtb');set(B,M,C);return}
  const N=10,beard=i%3!==1,hair=i%2,R=[[.0,.02,.05],[.06,.09,beard?.17:.1],[.12,.125,beard?.2:.16],[.18,.145,.2],[.235,.155,.235],[.29,.155,.2],[.345,.15,.225],[.41,hair?.17:.13,.18],[.46,.07,.06]],P=R.map(([h,w,z],j)=>{const row=[];for(let k=0;k<=N;k++){const t=Math.PI*k/N,x=-Math.cos(t),f=Math.sin(t);let e=Math.pow(f,.7)*z;if(k===5){if(j===3)e+=.055;if(j===4)e+=.03;if(j===2)e+=.01}if((k===3||k===4||k===6||k===7)&&j===5)e-=.045;if((k===3||k===7)&&j===3)e+=.015;if(j===2&&k>3&&k<7)e-=.02;row.push([c+x*w*s,y+h*s,d+.01+e*s])}return row});
  for(let j=0;j<R.length-1;j++)for(let k=0;k<N;k++){const a=P[j][k],b=P[j][k+1],e=P[j+1][k+1],f=P[j+1][k],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[f[0]-a[0],f[1]-a[1],f[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(q=>q/l);if(n[2]<0&&Math.abs(n[2])>.2)n=n.map(q=>-q);const deep=(j===5||j===4)&&k>1&&k<8&&k!==5?.62:.95;B.q(F,a,b,e,f,n,'f',[deep,deep,deep,deep])}
  set(B,M,C)}
// iron balcony: rails and uprights round a shallow rectangle
export function iron(B,F,a,z,y,ht=.95,x=.42,d=0){const M=B.m,C=B.c;set(B,MAT.PLAIN,IRON);const low=B.low,n=Math.round((z-a)/(low?.5:.17));B.box(F,a,z,y+ht-.05,y+ht,d+x-.04,d+x,low?'f':'ft');if(!low){B.box(F,a,z,y+.06,y+.1,d+x-.03,d+x,'f');for(const e of[a,z]){B.box(F,e-.015,e+.015,y+ht-.05,y+ht,d,d+x,'lr');B.box(F,e-.03,e+.03,y,y+ht+.1,d+x-.06,d+x,'flr')}}
  for(let i=1;i<n;i++){const c=a+(z-a)*i/n;B.panel(F,c-.014,c+.014,y+.08,y+ht-.04,d+x-.01)}if(!low)for(const e of[a,z])for(let k=1;k<3;k++)B.box(F,e-.012,e+.012,y+.08,y+ht,d+x*k/3-.012,d+x*k/3+.012,'lr');set(B,M,C)}
// Ionic column with angle volutes, plain tapering shaft. Engaged (half drawn) unless o.free
export function col(B,F,s,d,r,h0,h1,o={}){const M=B.m,C=B.c,bk=B.bake,low=B.low,q=F.at(s,d),az=Math.atan2(q[5],q[4]),free=o.free,seg=low?(free?6:4):(free?14:9),a={F:F.R?{R:F.R,nx:q[4],ny:q[5],tx:q[2],ty:q[3]}:null,s,ur:r,...(free?{}:{a0:az-Math.PI*.56,a1:az+Math.PI*.56})},H=h1-h0,rt=r*.86,cp=r*1.15;set(B,MAT.ASHLAR,o.c||PALE);
  B.bake=!low&&free?true:false;B.bake=false;
  B.box(F,s-r*1.36,s+r*1.36,h0,h0+r*.34,d-r*1.36,d+r*1.36,low?'flr':'flrt');
  B.lathe(q[0],q[1],low?[[r*1.25,h0+r*.34],[r,h0+r*.8],[rt,h1-cp],[rt*1.3,h1-cp*.2]]:[[r*1.34,h0+r*.34],[r*1.34,h0+r*.5],[r*1.12,h0+r*.6],[r*1.2,h0+r*.74],[r*1.02,h0+r*.86],[r,h0+r*1.0],[r*.985,h0+H*.35],[r*.94,h0+H*.68],[rt,h1-cp],[rt*1.1,h1-cp*.97],[rt*1.1,h1-cp*.88],[rt,h1-cp*.82],[rt*1.28,h1-cp*.3]],seg,a);
  // capital: cushion, four scrolls, hollow abacus
  if(low)B.box(F,s-r*1.3,s+r*1.3,h1-cp*.55,h1,d-r*1.1,d+r*1.1,free?'flrb':'flrb');else{const y=h1-cp*.56,R=r*.46;
    for(const e of[-1,1])for(const g of free?[1,-1]:[1]){const c=s+e*r*1.0,z=d+g*r*1.0,k=Math.SQRT1_2,nx=e*k,nz=g*k,N=8,P=[];for(let i=0;i<=N;i++){const t=i*2*Math.PI/N;P.push([Math.cos(t)*R,Math.sin(t)*R])}
      const tx=-nz,tz=nx,hw=r*.2,pt=(p,w)=>[c+nx*p[0]+tx*w,y+p[1],z+nz*p[0]+tz*w];for(let i=0;i<N;i++){const p=P[i],u=P[i+1],m=(i+.5)*2*Math.PI/N;B.q(F,pt(p,-hw),pt(u,-hw),pt(u,hw),pt(p,hw),[nx*Math.cos(m),Math.sin(m),nz*Math.cos(m)],'s')}
      for(const w of[-1,1]){const a0=B.fv(F,...pt([0,0],w*hw*1.25),tx*w,0,tz*w,0,0,1);const id=P.map(p=>B.fv(F,...pt(p,w*hw),tx*w,0,tz*w,p[0],p[1],.66));for(let i=0;i<N;i++)B.tri(a0,id[i],id[i+1])}}
    B.box(F,s-r*1.02,s+r*1.02,h1-cp*.44,h1-cp*.16,d-r*.9,d+r*.95,free?'flrb':'flr');B.box(F,s-r*1.34,s+r*1.34,h1-cp*.16,h1,d-r*1.34,d+r*1.34,'flrtb')}
  if(free&&!low)B.q(F,[s-r*1.34,h1-cp*.16,d-r*1.34],[s+r*1.34,h1-cp*.16,d-r*1.34],[s+r*1.34,h1,d-r*1.34],[s-r*1.34,h1,d-r*1.34],[0,0,-1]);
  B.bake=bk;set(B,M,C)}
// plan shifted inward by t (mitred); P runs anticlockwise
export function inset(P,t){const n=P.length,T=Array.isArray(t)?t:P.map(()=>t),L=P.map((a,i)=>{const b=P[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];return[a[0]-u[1]*T[i],a[1]+u[0]*T[i],...u]});
  return L.map((q,i)=>{const p=L[(i+n-1)%n],d=p[2]*q[3]-p[3]*q[2];if(Math.abs(d)<1e-3)return[q[0],q[1]];const t=((q[0]-p[0])*q[3]-(q[1]-p[1])*q[2])/d;return[p[0]+p[2]*t,p[1]+p[3]*t]})}
// pitched range round a court: eave line P, ridge R, inner eave I, all with the same number of corners. ribs every step along the outer slopes; col(i) colours edge i
export function ribbed(ctx,P,R,I,h0,hr,h1,col,o={}){const{B}=ctx,low=B.low,n=P.length,bk=B.bake;B.bake=true;
  const slope=(a,b,c,d,ha,hc,i,rib)=>{const F=new Frame([a,b]),L=F.L;F.R=null;const c2=col(i);set(B,MAT.LEAD,c2);B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');const loc=p=>[(p[0]-a[0])*F.tx+(p[1]-a[1])*F.ty,(p[0]-a[0])*F.nx+(p[1]-a[1])*F.ny],C_=loc(c),D_=loc(d),run=-D_[1],H=hc-ha,l=Math.hypot(run,H),nm=[0,run/l,H/l];
      B.bake=true;B.q(F,[0,ha,0],[L,ha,0],[C_[0],hc,C_[1]],[D_[0],hc,D_[1]],nm,'f');B.bake=false;
      if(rib&&!low){const k=Math.round(L/rib);set(B,MAT.PLAIN,c2.map(v=>v*(o.ribc||1.08)));for(let j=1;j<k;j++){const s=j*L/k;let t=1;if(s<D_[0])t=s/D_[0];if(s>C_[0])t=Math.min(t,(L-s)/(L-C_[0]));if(t<.04)continue;const w=.075,x=.09,A=[s,ha+nm[1]*x,nm[2]*x],Z=[s,ha+H*t+nm[1]*x,-run*t+nm[2]*x];
          for(const e of[-1,1]){const g=Math.SQRT1_2;B.q(F,[s+e*w,ha,0],A,Z,[s+e*w,ha+H*t,-run*t],[e*g,nm[1]*g,nm[2]*g],'f',e>0?[.9,1,1,.9]:[.55,.95,.95,.55])}}}};
  for(let i=0;i<n;i++){const j=(i+1)%n;slope(P[i],P[j],R[j],R[i],h0,hr,i,o.rib?.(i));if(I)slope(I[j],I[i],R[i],R[j],h1,hr,i+100,0);
    if(!low){set(B,MAT.PLAIN,(o.ridge||[168,140,92]));for(const[p,q,a,b]of[[R[i],R[j],hr,hr],[P[i],R[i],h0,hr]]){const F=new Frame([p,q]);F.R=null;if(F.L<.3)continue;for(const e of[-1,1])B.q(F,[0,a-.02,e*.16],[F.L,b-.02,e*.16],[F.L,b+.13,0],[0,a+.13,0],[0,.7,.7*e],'f')}}}
  B.bake=bk}
// a pair of bronze leaves cast in square panels with rosettes, and a lunette of leafwork above
export function doors(B,F,a,z,y0,y1,d,lu,o={}){const low=B.low,m=(a+z)/2,BR=o.dark?[44,40,34]:BRZ;set(B,MAT.PLAIN,BR);B.panel(F,a,z,y0,y1,d);
  if(lu){const n=low?6:14,r=(z-a)/2,c=m,sp=lu-r+.02;B.box(F,a,z,y1,sp,d,d+.1,'fb');for(let i=0;i<n;i++){const t=Math.PI*i/n,u=Math.PI*(i+1)/n,f=(k,t)=>[c+Math.cos(t)*r*k,sp+Math.sin(t)*r*k,d];const q=[[c,sp,d],f(1,t),f(1,u)].map(p=>B.fv(F,...p,0,0,1,p[0],p[1],.7));B.tri(...q)}
    if(!low){set(B,MAT.PLAIN,BR.map(v=>v*1.45));for(let i=1;i<8;i++)for(const k of[.38,.68,.9])lump(B,F,c+Math.cos(Math.PI*i/8)*r*k*.93,sp+.04+Math.sin(Math.PI*i/8)*r*k*.93,.09,.05,.05,d,Math.PI*i/8+(i%2?.9:-.9));B.box(F,a,z,y1-.02,y1+.06,d,d+.14,'ftb')}}
  if(low){set(B,MAT.PLAIN,BR.map(v=>v*.5));B.panel(F,m-.02,m+.02,y0,y1,d+.01);return}
  const rows=o.rows||8,C=BR.map(v=>v*1.35),E=BR.map(v=>v*1.1),H=(y1-y0-.1)/rows;for(const[p,q]of[[a+.03,m-.03],[m+.03,z-.03]]){set(B,MAT.PLAIN,C);for(let i=0;i<=rows;i++)B.box(F,p,q,y0+.03+i*H,y0+.07+i*H,d,d+.05,'ftb');for(let k=0;k<=3;k++){const u=p+(q-p-.04)*k/3;B.box(F,u,u+.04,y0+.05,y1-.05,d,d+.05,'flr')}
    // a faceted boss in every square
    for(let k=0;k<3;k++)for(let i=0;i<rows;i++){const w=(q-p-.04)/3,c=p+.02+(k+.5)*w,y=y0+.05+(i+.5)*H,r=w*.33,t=H*.36,T=[c,y,d+.09],V=[[c-r,y-t,d+.01],[c+r,y-t,d+.01],[c+r,y+t,d+.01],[c-r,y+t,d+.01]],N=[[0,-.6,.8],[.6,0,.8],[0,.6,.8],[-.6,0,.8]];set(B,MAT.PLAIN,E);for(let j=0;j<4;j++){const v=[V[j],V[(j+1)%4],T].map((p,n)=>B.fv(F,...p,...N[j],p[0],p[1],n===2?1:.7));B.tri(...v)}}}
  set(B,MAT.PLAIN,[20,18,16]);B.panel(F,m-.02,m+.02,y0,y1,d+.05)}
// flag hanging nearly still
export function flag(B,fx,fy,T){const low=B.low;set(B,MAT.PLAIN,[40,52,104]);const n=low?3:8,pt=(i,v)=>{const u=i/n;return[fx-.1-u*1.9,fy+Math.sin(u*7)*.22*u+.25*u,T-v*1.7-u*u*1.5]};for(let i=0;i<n;i++)for(const sd of[1,-1]){const a=pt(i,1),b=pt(i+1,1),c=pt(i+1,0),d=pt(i,0),V=[a,b,c,d].map((p,k)=>B.v(...p,0,sd,0,p[0],p[2],0,0,1));B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3])}}

// glazed bronze doors: a pair of leaves in small square panes under a transom light
export function glazed(B,F,a,z,y0,y1,d){const low=B.low,C=[92,66,40],m=(a+z)/2,t=y1-.85;pane(B,F,a,z,y0,y1,d,a*9|0,1,1.15,C);if(low)return;set(B,MAT.PLAIN,C);for(const x of[a+.04,m,z-.04])B.box(F,x-.05,x+.05,y0,y1,d,d+.07,'flr');for(const y of[y0+.1,t,y1-.05])B.box(F,a,z,y-.05,y+.05,d,d+.07,'ftb');set(B,MAT.PLAIN,[170,150,110]);for(const e of[-1,1])B.box(F,m+e*.16-.02,m+e*.16+.02,y0+.9,y0+1.5,d+.07,d+.12,'flr')}
