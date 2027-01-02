// St Martin-in-the-Fields, measured from one photograph (camera solved on the six columns, both pediment corners, the vane and the laser survey's ridge and tip).
import{MAT,Frame}from'./builder.js?v=2b0547ed';
import{cornice,balustrade,glass,urn}from'./facade.js?v=2b0547ed';
import{corinthian,corPilaster}from'./orders.js?v=2b0547ed';
import{gablet,recess,hood}from'./gallery.js?v=2b0547ed';
export const FOOT=15.55,CAP=26.16,TOP=28.1;
const PORT=[214,207,190],LEAD=[128,132,134],GOLD=Object.assign([222,170,72],{mt:.95}),DK=[34,34,33],BLUE=[44,92,138];
const set=(B,m,c)=>{B.m=m;B.c=c},cw=B=>set(B,MAT.ASHLAR,PORT);
// James Gibbs's own window: big blocks breaking the frame, three-part keystone
export function gibbs(B,F,a,z,y0,y1,arch,x=.13){const c=(a+z)/2,w=(z-a)/2,sp=arch?y1-w:y1,n=Math.max(2,Math.round((sp-y0)/.44)),h=(sp-y0)/n;
  for(let i=0;i<n;i++){const big=(i&1)===(n&1),t=big?.46:.26,d=big?x:x*.55;for(const e of[-1,1])B.box(F,e<0?a-t:z,e<0?a:z+t,y0+i*h+.015,y0+(i+1)*h-.015,0,d,'flrtb')}
  if(arch){const N=9;for(let i=0;i<N;i++){const t=Math.PI*i/N,u=Math.PI*(i+1)/N,big=i%2===0&&i!==0&&i!==8,key=i===4,R=w+(key?.62:big?.48:.27),d=key?x*1.7:big?x:x*.55,P=(v,r,q)=>[c+Math.cos(v)*r,sp+Math.sin(v)*r,q],g=.012,A=t+g,Z=u-g,m=(t+u)/2;
      B.q(F,P(A,w,d),P(Z,w,d),P(Z,R,d),P(A,R,d),[0,0,1]);B.q(F,P(A,R,0),P(Z,R,0),P(Z,R,d),P(A,R,d),[Math.cos(m),Math.sin(m),0],'s');for(const[v,e]of[[A,-1],[Z,1]])B.q(F,P(v,w,0),P(v,R,0),P(v,R,d),P(v,w,d),[-Math.sin(v)*e,Math.cos(v)*e,0],'s',[.7,.7,.9,.9])}}
  else for(const[o,q,k]of[[-.62,.36,.46],[-.2,.4,.62],[.26,.36,.46]])B.box(F,c+o*w*1.1,c+o*w*1.1+q*w*1.35,y1,y1+k,0,k>.5?x*1.7:x,'flrtb');
  B.box(F,a-.42,z+.42,y0-.24,y0,0,.24,'flrtb')}
export function archHole(B,F,a,z,y0,y1,r0,r1,s0,s1){const c=(a+z)/2,w=(z-a)/2,sp=y1-w;B.panel(F,a,z,r0,y0);B.panel(F,a,z,y1,r1);const n=10;for(let i=0;i<n;i++){const t=Math.PI*(n-i)/n,u=Math.PI*(n-i-1)/n,p=[c+Math.cos(t)*w,sp+Math.sin(t)*w],q=[c+Math.cos(u)*w,sp+Math.sin(u)*w];B.q(F,[p[0],p[1],0],[q[0],q[1],0],[q[0],y1,0],[p[0],y1,0],[0,0,1]);B.q(F,[p[0],p[1],0],[q[0],q[1],0],[q[0],q[1],-.34],[p[0],p[1],-.34],[-Math.cos((t+u)/2),-Math.sin((t+u)/2),0],'s',[.75,.75,.4,.4])}
  const w4=[.75,.45,.45,.8];B.q(F,[a,y0,0],[a,y0,-.34],[a,sp,-.34],[a,sp,0],[1,0,0],'s',w4);B.q(F,[z,y0,0],[z,y0,-.34],[z,sp,-.34],[z,sp,0],[-1,0,0],'s',w4);B.q(F,[a,y0,0],[z,y0,0],[z,y0,-.34],[a,y0,-.34],[0,1,0],'t',[1,1,.6,.6])}
function win(B,F,c,w,y0,y1,arch,r0,r1,seed,lod){const a=c-w,z=c+w;cw(B);if(arch)archHole(B,F,a,z,y0,y1,r0,r1);else{B.panel(F,a,z,r0,y0);B.panel(F,a,z,y1,r1);recess(B,F,a,z,y0,y1,.34)}glass(B,F,a,z,y0,y1,-.34,1,seed,[58,60,60],arch?{arch:w}:{});cw(B);if(!lod)gibbs(B,F,a,z,y0,y1,arch)}
const ent=(B,F,a,z,x,lod)=>{B.mould(F,a,z,[[0,CAP-.02],[x,CAP],[x,CAP+.26],[x+.04,CAP+.27],[x+.04,CAP+.52],[x+.11,CAP+.57],[x+.11,CAP+.64],[x,CAP+.67],[x,CAP+1.18],[0,CAP+1.19]]);cornice(B,F,a,z,CAP+1.16,.78,x,{dent:false});
  if(!lod){const n=Math.round((z-a)/.62),w=(z-a)/n;for(let i=0;i<n;i++){const c=a+(i+.5)*w;B.box(F,c-.13,c+.13,CAP+1.42,CAP+1.58,x,x+.52,'flrb',.85)}}};
export function smWall(B,F,b,st,o){
  const L=F.L,f=FOOT,hb=o.hb,flank=L>35,west=!flank&&F.nx<0,lod=o.lod,mid=f+5.0,x=.32;cw(B);let sd=o.seed;const W=(c,y0,y1,w,arch,r0,r1)=>win(B,F,c,w,y0,y1,arch,r0,r1,(sd+=37)&255,lod);
  const strip=(a,z)=>B.panel(F,a,z,hb,CAP+.02),bay=(a,z,c,w=.72)=>{B.panel(F,a,c-w,hb,CAP+.02);B.panel(F,c+w,z,hb,CAP+.02);W(c,f+1.15,f+3.2,w,false,hb,mid);W(c,f+5.85,f+9.75,w,true,mid,CAP+.02)};
  const pil=c=>{if(!lod)corPilaster(B,F,c,1.02,f,CAP,x)};
  if(flank){const e=6.1;
    for(const s of[0,1]){const m=v=>s?L-v:v,rg=(a,z)=>s?[L-z,L-a]:[a,z];strip(...rg(0,1.2));strip(...rg(4.95,e));pil(m(.62));pil(m(5.5));
      // giant columns standing in an open recess, a door behind them
      const[a,z]=rg(1.2,4.95),c=(a+z)/2,D=1.5,G=F;const w4=[.8,.5,.5,.8];B.q(F,[a,hb,0],[a,hb,-D],[a,CAP,-D],[a,CAP,0],[1,0,0],'s',w4);B.q(F,[z,hb,0],[z,hb,-D],[z,CAP,-D],[z,CAP,0],[-1,0,0],'s',w4);B.q(F,[a,CAP,0],[z,CAP,0],[z,CAP,-D],[a,CAP,-D],[0,-1,0],'t',[.6,.6,.35,.35]);
      const back=new Frame([F.at(a,-D),F.at(z,-D)].map(p=>[p[0],p[1]]));back.R=F.R?{...F.R,x:F.R.x+(a/L)*(F.R.w-1),w:1+(F.R.w-1)*(back.L/L),L:back.L}:null;if(back.R)back.R.pts=back.p;const l=back.L/2;B.box(F,a,z,hb,f,-D,.0,'ft');
      B.panel(back,0,l-.72,f,CAP);B.panel(back,l+.72,2*l,f,CAP);win(B,back,l,.72,f+5.85,f+9.75,true,mid,CAP,(sd+=37)&255,lod);cw(B);B.panel(back,l-.72,l+.72,f+2.9,mid);recess(B,back,l-.72,l+.72,f,f+2.9,.3);set(B,MAT.PLAIN,[58,44,32]);B.panel(back,l-.72,l+.72,f,f+2.9,-.3,[.6,.6,.4,.4]);cw(B);if(!lod){hood(B,back,l-1.1,l+1.1,f+3.2,.42,true);
        B.bake=true;for(const v of[a+.62,z-.62])corinthian(B,F,v,-.55,.5,f+.12,CAP,{plain:1,pl:.14});B.bake=false}}
    const w=(L-2*e)/5;for(let i=0;i<5;i++){bay(e+i*w,e+(i+1)*w,e+(i+.5)*w);if(i)pil(e+i*w)}
  }else{const c=L/2,P=[.62,4.55,8.3];for(const q of P){pil(q);pil(L-q)}
    if(west){B.panel(F,0,1.2,hb,CAP+.02);B.panel(F,L-1.2,L,hb,CAP+.02);const E=[1.2,4.55,8.3,L-8.3,L-4.55,L-1.2];for(let i=0;i<5;i++){const a=E[i],z=E[i+1],m=(a+z)/2;if(i%4===0){bay(a,z,m);continue}const dw=.95;B.panel(F,a,m-dw,hb,CAP+.02);B.panel(F,m+dw,z,hb,CAP+.02);W(m,f+5.85,f+9.75,.95,true,mid,CAP+.02);cw(B);B.panel(F,m-dw,m+dw,hb,f);B.panel(F,m-dw,m+dw,f+3.7,mid);recess(B,F,m-dw,m+dw,f,f+3.7,.4);set(B,MAT.PLAIN,[60,44,32]);B.panel(F,m-dw,m+dw,f,f+3.7,-.4,[.6,.6,.4,.4]);for(let r=0;r<3;r++)for(const e of[-1,1])B.box(F,m+e*.48-.34,m+e*.48+.34,f+.25+r*1.12,f+1.2+r*1.12,-.4,-.36,'flrtb',.8);cw(B);if(!lod){B.box(F,m-dw-.24,m-dw,f,f+3.94,0,.12,'flrt');B.box(F,m+dw,m+dw+.24,f,f+3.94,0,.12,'flrt');B.box(F,m-dw,m+dw,f+3.7,f+3.94,0,.12,'fbt');hood(B,F,m-dw-.5,m+dw+.5,f+4.15,.45,true)}}}
    else{bay(0,4.55,2.6);bay(L-4.55,L,L-2.6);bay(4.55,8.3,6.42);bay(L-8.3,L-4.55,L-6.42);
      // the Venetian window over the altar
      B.panel(F,8.3,c-2.55,hb,CAP+.02);B.panel(F,c+2.55,L-8.3,hb,CAP+.02);const y0=f+2.6,ys=f+6.6;for(const e of[-1,1]){const a=e<0?c-2.55:c+1.35,z=a+1.2;B.panel(F,a,z,hb,y0);B.panel(F,a,z,ys,CAP+.02);recess(B,F,a,z,y0,ys,.34);glass(B,F,a,z,y0,ys,-.34,1,sd&255,[58,60,60]);cw(B);B.panel(F,e<0?c-1.35:c+1.05,e<0?c-1.05:c+1.35,hb,CAP+.02)}
      win(B,F,c,1.05,y0,f+8.7,true,hb,CAP+.02,sd&255,true);cw(B);if(!lod){for(const s of[c-2.68,c-1.2,c+1.2,c+2.68])B.lathe(...F.at(s,.16).slice(0,2),[[.24,y0],[.24,y0+.14],[.17,y0+.2],[.15,ys-.4],[.2,ys-.3],[.24,ys-.06],[.24,ys]],10,{F,s,ur:.2});for(const e of[-1,1]){const a=e<0?c-2.95:c+.98;hood(B,F,a,a+1.97,ys,.5,false)}B.box(F,c-3,c+3,y0-.3,y0,0,.34,'flrtb');const N=9,sp=f+7.65;for(let i=0;i<N;i++){const t=Math.PI*i/N+.012,u=Math.PI*(i+1)/N-.012,R=i===4?1.75:i%2?1.32:1.6,d=i===4?.24:.14,Q=(v,r,q)=>[c+Math.cos(v)*r,sp+Math.sin(v)*r,q];B.q(F,Q(t,1.05,d),Q(u,1.05,d),Q(u,R,d),Q(t,R,d),[0,0,1]);B.q(F,Q(t,R,0),Q(u,R,0),Q(u,R,d),Q(t,R,d),[Math.cos((t+u)/2),Math.sin((t+u)/2),0],'s')}}}
  }
  cw(B);B.mould(F,0,L,[[.44,hb],[.44,f-.5],[.36,f-.36],[.36,f-.16],[.06,f-.04],[0,f-.02]]);
  if(!lod)for(const[a,z]of flank?[[0,1.2],[4.95,L-4.95],[L-1.2,L]]:[[0,L]])B.mould(F,a,z,[[0,mid-.04],[.07,mid],[.07,mid+.2],[.1,mid+.24],[.1,mid+.32],[0,mid+.36]]);
  ent(B,F,0,L,x,lod);B.panel(F,0,L,TOP-.2,TOP+.02,x);
  const bal=(a,z)=>{B.box(F,a,z,TOP-.05,TOP+.3,-.3,.2,'ftlr');if(lod)B.box(F,a,z,TOP+.3,TOP+1.4,-.3,.1,'ftlr');else balustrade(B,F,a,z,TOP+.26,1.15,-.3,.1,{pier:6.1})};
  if(flank)bal(0,L);else{bal(0,2.9);bal(L-2.9,L);if(!west)gablet(B,F,{a:2.9,z:L-2.9,y:TOP-.18,rise:4.05,dF:x,x:.62,T:.36,D:1,dent:2})}
}
export function smHero(B,ctx,GH){
  const{triF}=ctx,f=FOOT,ax=-306.43,ym=-108.2,s=3.53,W=5*s,F=new Frame([[ax,ym+W/2],[ax,ym-W/2]]),D=6.6,r=.57,g=GH(-312,-108);B.sel(-303,-108,'hero');F.R=B.rect(W,20,.5);F.R.y0=g-.5;F.R.pts=F.p;cw(B);B.bake=true;
  for(let i=0;i<6;i++)corinthian(B,F,i*s,0,r,f+.12,CAP,{plain:1,pl:.14,cap:1.2});for(const e of[0,W])corinthian(B,F,e,-3.4,r,f+.12,CAP,{plain:1,pl:.14,cap:1.2});
  B.bake=true;const n=11,e=r*1.6,t=(f-g)/n;for(let i=0;i<n;i++)B.box(F,-e-i*.34,W+e+i*.34,i===n-1?g-.5:f-(i+1)*t,f-i*t,-D,e+i*.34,'flrt');
  const dF=r*.86,x0=-dF,x1=W+dF,A=F.at(x0,-D),P=F.at(x0,dF),Q=F.at(x1,dF),E=F.at(x1,-D),mk=(p,q,k0,k1)=>{const S=new Frame([[p[0],p[1]],[q[0],q[1]]],k0,k1);S.R=null;return S},SF=mk(P,Q,1,1);SF.R={...F.R};SF.R.pts=SF.p;ctx.sm={F:SF,h:CAP+.93};
  const rg=S=>{B.mould(S,0,S.L,[[0,CAP],[.0,CAP+.26],[.04,CAP+.27],[.04,CAP+.52],[.11,CAP+.57],[.11,CAP+.64],[0,CAP+.67],[0,CAP+1.2]]);B.bake=true;cornice(B,S,0,S.L,CAP+1.16,.78,0,{dent:false});B.bake=false;const n=Math.round(S.L/.62),w=S.L/n;for(let i=0;i<n;i++){const c=(i+.5)*w;B.box(S,c-.13,c+.13,CAP+1.42,CAP+1.58,0,.52,'flrb',.85)}B.bake=true};rg(SF);rg(mk(A,P,0,1));rg(mk(Q,E,1,0));
  B.box(F,x0,x1,CAP,CAP+1,-dF,dF,'b',1.3);for(const q of[x0,x1-2*dF])B.box(F,q,q+2*dF,CAP,CAP+1,-D,-dF,'lrb',1.2);B.q(F,[x0,CAP,-dF],[x1,CAP,-dF],[x1,CAP+1,-dF],[x0,CAP+1,-dF],[0,0,-1]);B.box(F,x0,x1,CAP+.6,CAP+.7,-D,dF,'b',1.5);B.bake=false;for(let i=1;i<10;i++)B.box(F,i*W/10-.13,i*W/10+.13,CAP+.2,CAP+.62,-D,-dF,'lrb',1.3);for(let i=1;i<4;i++){const d=-dF-(D-dF)*i/4;B.box(F,x0,x1,CAP+.2,CAP+.62,d-.13,d+.13,'fb',1.3)}
  gablet(B,F,{a:x0-.78,z:x1+.78,y:TOP-.18,rise:4.17,dF,x:.78,T:.36,D,dent:2});{const p=F.at(W/2,dF+.0);(ctx.statues??=[]).push({k:'armsm',x:p[0],y:-108.326,h:29.584,hd:270,s:1})}
  // attic blocks beside the pediment and the long lead roof
  B.bake=true;set(B,MAT.LEAD,LEAD);{const X0=-300.4,X1=-258.6,hr=TOP+4.2,he=TOP+.25,R=new Frame([[X0,ym],[X1,ym]]);R.R=null;const l=R.L;B.q(R,[0,hr,0],[l,hr,0],[l,he,12.3],[0,he,12.3],[0,.95,.31],'t');B.q(R,[0,hr,0],[l,hr,0],[l,he,-12.3],[0,he,-12.3],[0,.95,-.31],'t');cw(B);for(const[v,k]of[[0,-1],[l,1]]){B.q(R,[v,he,-12.3],[v,he,12.3],[v,hr,.02],[v,hr,-.02],[k,0,0],'s')}}
  tower(B,ctx,-295.85,ym)
}
const FACES=(B,x,y,r,n,fn)=>{const k=Math.tan(Math.PI/n);for(let i=0;i<n;i++){const a=i*2*Math.PI/n+(n===8?0:0),nx=Math.cos(a),ny=Math.sin(a),h=r*k,S=new Frame([[x+nx*r+ny*h,y+ny*r-nx*h],[x+nx*r-ny*h,y+ny*r+nx*h]],k,k);S.R=null;fn(S,S.L,i)}};
export function ring(B,S,c,h,R0,R1,d0,d1,n=20,a0=0,a1=2*Math.PI){for(let i=0;i<n;i++){const t=a0+(a1-a0)*i/n,u=a0+(a1-a0)*(i+1)/n,m=(t+u)/2,P=(v,r,d)=>[c+Math.cos(v)*r,h+Math.sin(v)*r,d];B.q(S,P(t,R0,d1),P(u,R0,d1),P(u,R1,d1),P(t,R1,d1),[0,0,1]);B.q(S,P(t,R1,d0),P(u,R1,d0),P(u,R1,d1),P(t,R1,d1),[Math.cos(m),Math.sin(m),0],'s');B.q(S,P(t,R0,d0),P(u,R0,d0),P(u,R0,d1),P(t,R0,d1),[-Math.cos(m),-Math.sin(m),0],'s',[.6,.6,.9,.9])}}
export function disc(B,S,c,h,R,d,n=20,ao=1){const z=B.fv(S,c,h,d,0,0,1,0,0,ao),I=[];for(let i=0;i<=n;i++){const t=i*2*Math.PI/n;I.push(B.fv(S,c+Math.cos(t)*R,h+Math.sin(t)*R,d,0,0,1,0,0,ao))}for(let i=0;i<n;i++)B.tri(z,I[i],I[i+1])}
const cap=(B,x,y,r,n,h,triF)=>{const R=r/Math.cos(Math.PI/n),P=[];for(let i=0;i<n;i++){const a=(i+.5)*2*Math.PI/n;P.push([x+Math.cos(a)*R,y+Math.sin(a)*R])}B.m=MAT.LEAD;B.c=LEAD;B.poly(P,[],h,1,triF);cw(B)};
function tower(B,ctx,x,y){
  const{triF}=ctx;B.sel(x,y,'hero');cw(B);
  // 1 square base with a round window in each face
  FACES(B,x,y,3.8,4,(S,l)=>{const c=l/2;cw(B);B.bake=true;B.panel(S,0,l,TOP,37.02);cornice(B,S,0,l,37.0,.55,0,{dent:false});B.bake=false;ring(B,S,c,34.75,.95,1.3,0,.12,28);ring(B,S,c,34.75,.95,1.06,0,.18,28);set(B,MAT.PLAIN,DK);disc(B,S,c,34.75,.96,.015,28,.8);set(B,MAT.PLAIN,[70,72,72]);for(let i=-3;i<=3;i++){const v=i*.26,q=Math.sqrt(.9-v*v);B.box(S,c+v-.015,c+v+.015,34.75-q,34.75+q,.015,.04,'f');B.box(S,c-q,c+q,34.75+v-.015,34.75+v+.015,.015,.04,'f')}cw(B)});cap(B,x,y,3.9,4,37.52,triF);
  // 2 belfry
  FACES(B,x,y,3.4,4,(S,l)=>{const c=l/2,w=.78,y0=38.55,y1=42.45,sp=y1-w;cw(B);B.bake=true;B.mould(S,0,l,[[.24,37.5],[.24,38.0],[.16,38.1],[.1,38.2],[0,38.22]]);B.panel(S,0,c-w,38.1,43.3);B.panel(S,c+w,l,38.1,43.3);archHole(B,S,c-w,c+w,y0,y1,38.1,43.3);B.bake=false;
    set(B,MAT.PLAIN,[26,26,26]);B.panel(S,c-w,c+w,y0,y1,-.34,[.5,.5,.4,.4]);set(B,MAT.PLAIN,[112,108,98]);for(let h=y0+.12;h<y1-.1;h+=.235){const q=h>sp?Math.sqrt(Math.max(0,w*w-(h-sp)**2)):w;B.q(S,[c-q,h,-.06],[c+q,h,-.06],[c+q,h+.13,-.3],[c-q,h+.13,-.3],[0,.85,.5],'f');B.box(S,c-q,c+q,h-.03,h,-.09,-.05,'fb')}cw(B);gibbs(B,S,c-w,c+w,y0,y1,true,.14);
    for(const e of[-1,1])for(const o of[.42,1.5]){const p=c+e*(l/2-o);B.box(S,p-.36,p+.36,38.2,38.55,0,.24,'flrt');B.box(S,p-.29,p+.29,38.5,42.85,0,.17,'flr');B.box(S,p-.33,p+.33,42.82,42.9,0,.21,'flrtb');for(const q of[-1,1])ring(B,S,p+q*.27,43.02,.03,.13,.0,.26,10);B.box(S,p-.38,p+.38,43.12,43.25,0,.26,'flrtb')}
    B.mould(S,0,l,[[0,43.22],[.2,43.24],[.2,43.42],[.24,43.44],[.24,43.5],[.19,43.52],[.19,43.68]]);B.bake=true;cornice(B,S,0,l,43.62,.48,.17,{dent:false});B.bake=false});cap(B,x,y,3.75,4,44.06,triF);
  for(const a of[1,3,5,7]){const R=3.05*Math.SQRT2,p=[x+Math.cos(a*Math.PI/4)*R,y+Math.sin(a*Math.PI/4)*R];cw(B);B.lathe(p[0],p[1],[[.42,44.05],[.42,44.4],[.3,44.44],[.15,44.55],[.16,44.68],[.42,45.05],[.5,45.4],[.46,45.5],[.54,45.56],[.52,45.68],[.3,45.8],[.16,45.92],[.1,46.05],[0,46.12]],12)}
  // 3 clock stage: cornice lifts in an arch over each dial
  FACES(B,x,y,2.62,4,(S,l)=>{const c=l/2,h=45.72,R=1.17;cw(B);B.bake=true;B.panel(S,0,l,44,46.8);B.mould(S,0,l,[[.2,44],[.2,44.35],[.05,44.5],[0,44.52]]);const Rh=1.5,sx=Math.sqrt(Rh*Rh-(46.55-h)**2);for(const[a,z]of[[0,c-sx],[c+sx,l]])cornice(B,S,a,z,46.55,.4,0,{dent:false});B.bake=false;
    const a0=Math.asin((46.55-h)/Rh);ring(B,S,c,h,Rh-.18,Rh,-.3,.18,16,a0,Math.PI-a0);ring(B,S,c,h,Rh-.02,Rh+.2,-.5,.38,16,a0,Math.PI-a0);{const n=16;for(let i=0;i<n;i++){const t=a0+(Math.PI-2*a0)*i/n,u=a0+(Math.PI-2*a0)*(i+1)/n;B.q(S,[c+Math.cos(t)*Rh,46.55,.01],[c+Math.cos(u)*Rh,46.55,.01],[c+Math.cos(u)*Rh,h+Math.sin(u)*Rh,.01],[c+Math.cos(t)*Rh,h+Math.sin(t)*Rh,.01],[0,0,1])}}
    ring(B,S,c,h,R,R+.12,0,.16,28);set(B,MAT.PLAIN,BLUE);disc(B,S,c,h,R+.01,.09,28);set(B,MAT.PLAIN,GOLD);ring(B,S,c,h,R*.60,R*.625,.09,.1,28);ring(B,S,c,h,R*.95,R*.985,.09,.1,28);
    for(let i=0;i<12;i++){const t=i*Math.PI/6,k=[2,1,2,3,2,2,2,3,3,2,2,2][i];for(let j=0;j<k;j++){const u=t+(j-(k-1)/2)*.12,P=(q,w)=>[c+Math.sin(u)*q*R+Math.cos(u)*w,h+Math.cos(u)*q*R-Math.sin(u)*w,.11];B.q(S,P(.68,-.018),P(.68,.018),P(.9,.022),P(.9,-.022),[0,0,1])}}
    for(const[t,q,w]of[[2.1,.52,.055],[.75,.82,.038]]){const P=(r,v)=>[c+Math.sin(t)*r*R+Math.cos(t)*v,h+Math.cos(t)*r*R-Math.sin(t)*v,.14];B.q(S,P(-.14,-w),P(-.14,w),P(q,w*.35),P(q,-w*.35),[0,0,1])}cw(B)});cap(B,x,y,2.8,4,46.93,triF);
  // 4 octagonal lantern, a column on every corner
  FACES(B,x,y,2.32,8,(S,l)=>{cw(B);B.bake=true;B.panel(S,0,l,46.8,48.6);B.mould(S,0,l,[[0,48.5],[.1,48.55],[.16,48.66],[.16,48.76],[-.2,48.8]]);B.bake=false});
  FACES(B,x,y,2.08,8,(S,l)=>{const c=l/2,w=.43,y0=49.3,y1=51.75;cw(B);B.bake=true;B.panel(S,0,c-w,48.7,52.5);B.panel(S,c+w,l,48.7,52.5);archHole(B,S,c-w,c+w,y0,y1,48.7,52.5);B.bake=false;set(B,MAT.PLAIN,[24,24,25]);B.panel(S,c-w,c+w,y0,y1,-.34,[.4,.4,.3,.3]);cw(B);
    for(const e of[-1,1])B.box(S,e<0?c-w-.14:c+w,e<0?c-w:c+w+.14,y0,y1-w,0,.06,'flr');ring(B,S,c,y1-w,w,w+.15,0,.07,10,0,Math.PI);B.box(S,c-.1,c+.1,y1-.02,y1+.34,0,.14,'flrtb');for(const e of[-1,1])B.box(S,c+e*(w+.07)-.13,c+e*(w+.07)+.13,y1-w-.1,y1-w,0,.1,'flrtb');B.box(S,c-w-.2,c+w+.2,y0-.14,y0,0,.12,'flrtb');
    B.mould(S,0,l,[[0,52.3],[.1,52.32],[.1,52.62],[.16,52.66],[.1,52.7]]);B.bake=true;cornice(B,S,0,l,52.72,.48,.1,{dent:false});B.bake=false});
  for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4,R=2.52,p=[x+Math.cos(a)*R,y+Math.sin(a)*R];cw(B);B.lathe(p[0],p[1],[[.3,48.75],[.3,48.86],[.24,48.96],[.2,49.05],[.19,50.4],[.165,51.8]],10,{ur:.2});const C=B.c;B.c=C.map(v=>v*.82);B.lathe(p[0],p[1],[[.165,51.78],[.2,51.8],[.17,51.86],[.24,52.05],[.2,52.07],[.3,52.24],[.3,52.32]],8,{ur:.2});B.c=C;
    const nx=Math.cos(a),ny=Math.sin(a),h=.33,S=new Frame([[x+nx*2.78+ny*h,y+ny*2.78-nx*h],[x+nx*2.78-ny*h,y+ny*2.78+nx*h]]);S.R=null;B.box(S,0,2*h,52.32,52.74,-.7,0,'flrb');B.box(S,-.1,2*h+.1,52.74,52.86,-.7,.1,'flrb');B.box(S,-.26,2*h+.26,52.95,53.24,-.7,.34,'flrtb');
    B.lathe(x+nx*2.55,y+ny*2.55,[[.16,53.22],[.16,53.36],[.07,53.42],[.18,53.66],[.2,53.78],[.1,53.9],[.03,54.06],[0,54.08]],8)}cap(B,x,y,2.5,8,53.19,triF);
  // 5 hollow-sided stage and the spire, pierced with round holes
  const o={a0:Math.PI/8,a1:Math.PI/8+2*Math.PI,ur:1.4},oct=p=>B.lathe(x,y,p.map(([r,h])=>[r/Math.cos(Math.PI/8),h]),8,o);cw(B);B.bake=true;oct([[1.86,53.15],[1.62,53.5],[1.5,54.0],[1.5,54.55],[1.62,54.82]]);oct([[1.62,54.82],[1.92,54.95],[2.0,55.12],[2.0,55.22],[1.75,55.3]]);oct([[1.75,55.3],[1.45,55.62],[1.27,56.1],[1.2,56.5]]);oct([[1.2,56.5],[1.24,56.54],[1.24,56.64],[1.16,56.68]]);
  const S0=56.68,S1=64.6,rs=h=>1.14-(1.14-.33)*(h-S0)/(S1-S0);oct([[rs(S0),S0],[rs(S1),S1]]);oct([[.33,S1],[.4,S1+.06],[.38,S1+.16],[.15,S1+.26]]);B.bake=false;
  for(let i=0;i<8;i++){const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);for(const[h,R]of[[54.25,.27],[57.9,.27],[59.9,.23],[61.9,.18],[63.4,.11]]){const q=(h<56?1.5:rs(h))-.0,sl=h<56?0:.102,S=new Frame([[x+nx*q+ny,y+ny*q-nx],[x+nx*q-ny,y+ny*q+nx]]);S.R=null;cw(B);const n=12,V=(t,r,d)=>[1+Math.cos(t)*r,h+Math.sin(t)*r,d-Math.sin(t)*r*sl];for(let j=0;j<n;j++){const t=j*2*Math.PI/n,u=(j+1)*2*Math.PI/n;B.q(S,V(t,R,.05),V(u,R,.05),V(u,R+.07,.02),V(t,R+.07,.02),[0,0,1])}set(B,MAT.PLAIN,[22,22,23]);for(let j=0;j<n;j++){const t=j*2*Math.PI/n,u=(j+1)*2*Math.PI/n;B.q(S,[1,h,.03],V(t,R,.03),V(u,R,.03),[1,h,.03],[0,0,1])}}}
  // gilt ball, crown and vane, turned to the wind
  B.bake=true;set(B,MAT.PLAIN,GOLD);B.lathe(x,y,[[.1,S1+.2],[.16,S1+.45],[.08,S1+.6],[.2,S1+.8],[.07,S1+.95],[.07,S1+1.1],[.24,S1+1.18],[.36,S1+1.38],[.36,S1+1.5],[.24,S1+1.7],[.07,S1+1.78],[.05,S1+2.4],[.12,S1+2.48],[.045,S1+2.6],[.04,S1+3.4],[.15,S1+3.55],[.15,S1+3.7],[.03,S1+3.85],[0,S1+3.98]],10);B.bake=false;
  {const a=-.24,V=new Frame([[x-Math.cos(a)*1.1,y-Math.sin(a)*1.1],[x+Math.cos(a)*1.1,y+Math.sin(a)*1.1]]);V.R=null;for(const[p,q,h0,h1]of[[1.15,2.15,S1+2.78,S1+3.2],[.2,1.1,S1+2.96,S1+3.03],[.05,.3,S1+2.86,S1+3.13]]){B.box(V,p,q,h0,h1,-.025,.025,'flrtb');B.q(V,[p,h0,-.025],[q,h0,-.025],[q,h1,-.025],[p,h1,-.025],[0,0,-1])}}cw(B)
}
