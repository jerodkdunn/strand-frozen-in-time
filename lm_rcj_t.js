// Twinings, 216 Strand: a house one window wide with the little doorway of 1787, its lion and its two Chinese merchants.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{glass,sign}from'./facade.js?v=87c20b03';
const ID=28784,Q=[[676.18,389.72],[673.60,388.41],[677.46,381.58],[679.97,383.01]],WH=[226,221,208],BR=[126,100,78],GILT=Object.assign([206,164,78],{mt:.95});
export const TWN=[ID];
export function twinings(ctx){const B=ctx.B,low=!!B.low,g=ctx.GH(674.6,390.0),H=22.1,F=new Frame([Q[0],Q[1]],0,0),L=F.L,c=L/2,mt=(m,k)=>{B.m=m;B.c=k;B.flag=0;B.p2=0};B.sel(674.9,389,'hero');B.R=null;B.ao=1;const R=B.rect(L,H,.6);R.y0=g;R.pts=F.p;F.R=R;
  const T=g+H,y1=g+4.55,W=[[5.3,8.0],[8.95,11.3],[12.1,14.2],[15.0,16.9],[17.7,19.3]],w=.56;B.bake=true;
  // brick front with one sash to a floor
  mt(MAT.BRICK,BR);B.panel(F,0,c-w,y1,T);B.panel(F,c+w,L,y1,T);let y=y1;for(const[a,b]of W){B.panel(F,c-w,c+w,y,g+a);y=g+b}B.panel(F,c-w,c+w,y,T);
  for(let i=1;i<4;i++){const G=new Frame([Q[i],Q[(i+1)%4]],0,0);B.panel(G,0,G.L,i===2?g-.3:g+10,T)}mt(MAT.LEAD??MAT.PLAIN,[120,124,128]);{const v=Q.map(p=>B.v(p[0],p[1],T-.5,0,0,1,p[0],p[1],0,0,.9));B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}
  mt(MAT.PLAIN,WH);B.box(F,-.02,L+.02,T,T+.14,-.3,.08,'ftb');B.mould(F,0,L,[[0,T-1.5],[.1,T-1.42],[.12,T-1.3],[.26,T-1.22],[.28,T-1.1],[0,T-1.04]]);
  W.forEach(([a,b],i)=>{mt(MAT.PLAIN,WH);for(const e of[-1,1])B.q(F,[c+e*w,g+a,0],[c+e*w,g+a,-.14],[c+e*w,g+b,-.14],[c+e*w,g+b,0],[-e,0,0],'s',[.8,.6,.6,.8]);B.q(F,[c-w,g+b,0],[c+w,g+b,0],[c+w,g+b,-.14],[c-w,g+b,-.14],[0,-1,0],'t',[.6,.6,.45,.45]);B.box(F,c-w-.1,c+w+.1,g+a-.1,g+a,-.14,.09,'flrtb');glass(B,F,c-w,c+w,g+a,g+b,-.13,3,40+i*31,[232,228,218]);mt(MAT.BRICK,[150,92,70]);B.panel(F,c-w-.12,c+w+.12,g+b,g+b+.26,.012)});
  // painted front of the shop: piers, doorway with two columns, frieze with the name, pediment
  mt(MAT.PLAIN,WH);const dw=.62,dh=g+2.75;B.panel(F,0,c-dw,g-.3,y1);B.panel(F,c+dw,L,g-.3,y1);B.panel(F,c-dw,c+dw,dh,y1);for(const e of[-1,1]){B.q(F,[c+e*dw,g-.1,0],[c+e*dw,g-.1,-.5],[c+e*dw,dh,-.5],[c+e*dw,dh,0],[-e,0,0],'s',[.8,.5,.5,.8]);B.box(F,c+e*1.24-.18,c+e*1.24+.18,g-.1,g+3.0,0,.06,'flrt')}B.q(F,[c-dw,dh,0],[c+dw,dh,0],[c+dw,dh,-.5],[c-dw,dh,-.5],[0,-1,0],'t',[.6,.6,.35,.35]);
  mt(MAT.PLAIN,[34,48,38]);B.panel(F,c-dw,c+dw,g-.1,dh,-.5,[.6,.6,.5,.5]);glass(B,F,c-dw+.12,c-.05,g+.75,g+2.15,-.48,1,7,[34,48,38]);glass(B,F,c+.05,c+dw-.12,g+.75,g+2.15,-.48,1,8,[34,48,38]);glass(B,F,c-dw+.1,c+dw-.1,g+2.28,dh-.06,-.48,1,9,[34,48,38]);mt(MAT.YORK,[168,160,146]);B.box(F,c-.95,c+.95,g-.2,g+.1,-.5,.34,'flrt');
  for(const e of[-1,1]){const q=F.at(c+e*.82,.17);mt(MAT.PLAIN,WH);B.lathe(q[0],q[1],[[.17,g+.1],[.17,g+.2],[.135,g+.27],[.13,g+1.1],[.108,g+2.66],[.125,g+2.68],[.125,g+2.74],[.15,g+2.82],[.17,g+2.9]],low?8:14);B.box(F,c+e*.82-.18,c+e*.82+.18,g+2.9,g+3.0,-.01,.35,'flrtb')}
  const a0=c-1.12,a1=c+1.12;B.box(F,a0,a1,g+3.0,g+3.42,0,.32,'flrb');for(const[s0,s1,h0,h1,d]of[[a0-.05,a1+.05,3.42,3.48,.37],[a0-.13,a1+.13,3.48,3.56,.46],[a0-.17,a1+.17,3.56,3.62,.50]])B.box(F,s0,s1,g+h0,g+h1,0,d,'flrtb');
  {const s0=a0-.17,s1=a1+.17,h0=g+3.62,h1=g+4.16,t=.13,d=.48;const tri=(p,z)=>{const v=p.map(k=>B.fv(F,k[0],k[1],z,0,0,1,k[0],k[1],.9));B.tri(v[0],v[1],v[2])};tri([[s0+.1,h0],[s1-.1,h0],[c,h1-.06]],.30);for(const e of[0,1]){const s=e?s1:s0,k=e?-1:1;B.q(F,[s,h0,d],[s+k*.42,h0,d],[c,h1-t,d],[c,h1,d],[0,0,1]);B.q(F,[s,h0,d],[s,h0,0],[c,h1,0],[c,h1,d],[-k*.38,.92,0],'t');B.q(F,[s+k*.42,h0,d],[s+k*.42,h0,.3],[c,h1-t,.3],[c,h1-t,d],[k*.38,-.92,0],'t',[.7,.5,.5,.7])}}
  const q=ctx.txt?.('TWININGS','serif');if(q)sign(B,F,c-.78,c+.78,g+3.09,g+3.35,.325,q,GILT);B.mould(F,0,L,[[0,y1-.1],[.06,y1-.06],[.1,y1+.04],[0,y1+.08]]);
  // the lion on the apex block and the merchants on the slopes
  mt(MAT.PLAIN,WH);B.box(F,c-.50,c+.50,g+4.0,g+4.24,.05,.44,'flrtb');for(const e of[-1,1])B.box(F,c+e*.98-.22,c+e*.98+.22,g+3.62,g+3.80,.04,.46,'flrt');B.bake=false;
  const hd=(Math.atan2(F.nx,F.ny)*180/Math.PI+360)%360,S=(k,s,h,d,t,k2,look)=>{const p=F.at(s,d);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h:g+h,hd:(hd+t+360)%360,s:k2,look})};
  S('twlion',c,4.26,.25,0,.92,[[.56,.40,.13,.42],[.62,.46,.18,.3],0,110]);for(const e of[-1,1])S('twchina',c+e*.98,3.815,.20,e*16,.80,[[.44,.36,.25,1],[.50,.42,.31,.4],1,110]);
  ctx.glow?.push?.([...F.at(c,.8),g+2.6,.35]);B.R=null;B.flag=0;B.p2=0;
  if(ctx.colliders)for(let i=0;i<4;i++)ctx.colliders.push(['w',...Q[i],...Q[(i+1)%4]])}
