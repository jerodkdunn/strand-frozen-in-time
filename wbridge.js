// Westminster Bridge: seven iron arches on granite piers. Pier centres from the map, deck widths from the mapped lanes, profile from the river photograph.
import{MAT,Frame,rng}from'./builder.js?v=bfe8897f';
import{ring}from'./stmartin.js?v=bfe8897f';
import{lump}from'./orders.js?v=bfe8897f';
import{set,pan,plain}from'./gothic.js?v=bfe8897f';
const K=Math.hypot(1,.0471),TX=1/K,TY=-.0471/K,NX=TY,NY=-TX,A=[-67,-990.36]; // s runs east from the Westminster quay, d is + to the south (upstream)
export const S=[0,30.5,65.8,103.9,143.5,181.6,216.8,247.8],L=S[7],E=L+78,W=12.75;
export const wpt=(s,d)=>[A[0]+TX*s+NX*d,A[1]+TY*s+NY*d];
export const top=s=>s>L?8.5-3*Math.min(1,(s-L)/70)**1.4:8.6+2.3*(1-((s-L/2)/(L/2))**2)-(s/L)*.1;
const mix=(a,b,t)=>a+(b-a)*t,east=s=>{const t=Math.max(0,Math.min(1,s/20));return t*t*(3-2*t)};
// lines across the deck: footway | cycle track | kerb | road | kerb | cycle track | footway; at the quay they meet the measured kerbs
const LINE=[[-12.6,-12.6],[-9.9,-8.8],[-9.8,-7.25],[3.35,7.25],[7.05,8.8],[12.6,12.6]],ln=(i,s)=>mix(...LINE[i],east(s));
export function wdeck(x,y,raw){const u=x-A[0],v=y-A[1],s=u*TX+v*TY,d=u*NX+v*NY;if(s<0||s>E||Math.abs(d)>W)return null;const h=top(s),r=d>ln(1,s)&&d<ln(4,s)?-.11:0;return mix(raw(x,y),h,Math.min(1,.0+s/3))+r}
export function wplan(ctx){const{D}=ctx,off=(x,y)=>x>-66.4&&y<-960&&y>-1030;D.quay=D.quay.filter(q=>!q.every((v,i)=>i%2||v>-6200));D.boats=D.boats||[];
  for(const m of D.mk){const p=m[1];let n=0;while(n<p.length&&!off(p[n]/100,p[n+1]/100))n+=2;p.length=n}D.mk=D.mk.filter(m=>m[1].length>=4);
  const g=D.g,I=[];for(let i=0;i<g.i.length;i+=3){let x=0,y=0;for(let k=0;k<3;k++){x+=g.v[g.i[i+k]*3]/300;y+=g.v[g.i[i+k]*3+1]/300}if(!off(x,y))I.push(g.i[i],g.i[i+1],g.i[i+2])}g.i=I;
  D.road=D.road.map(r=>r.filter(q=>!off(q[0]/100,q[1]/100))).filter(r=>r.length);
  const t=D.pt.tree,keep=t.map(p=>!off(...p));D.pt.tree=t.filter((_,i)=>keep[i]);D.th=D.th.filter((_,i)=>keep[i]);D.fence=D.fence.filter(f=>!f[1].some(p=>off(...p)));D.bike=D.bike.filter(p=>!off(p[0],p[1]));for(const k in ctx.inst)ctx.inst[k]=ctx.inst[k].filter(p=>!off(p[0],p[1]))}
const GR=[98,124,104],GL=[126,150,128],GRN=[158,154,142];
export function wbridge(ctx){const{B,raw}=ctx,low=B.low,at=(s,k='hero')=>B.sel(...wpt(s,0),k),F=new Frame([wpt(0,0),wpt(1,0)]);F.R=null;F.L=E;B.bake=false;B.ao=1;B.flag=0;B.emis=0;
  const H=(s,o=0)=>{const p=wpt(s,0);return mix(raw(...p),top(s),Math.min(1,s/3))+o},step=[];for(let s=0;s<E-.1;s+=s<21?3:low?12:6)step.push(s);step.push(E);
  const strip=(i,j,m,c,o,a=0,b=0,z=1)=>{for(let k=0;k<step.length-1;k++){const s=step[k],e=step[k+1];at((s+e)/2,z?'base':'marks');set(B,m,c);const f=(q,l,x)=>ln(l,q)+x;B.q(F,[s,H(s,o),f(s,j,b)],[e,H(e,o),f(e,j,b)],[e,H(e,o),f(e,i,a)],[s,H(s,o),f(s,i,a)],[0,1,0],'t')}};
  strip(0,1,MAT.YORK,[142,137,129],0);strip(1,2,MAT.ASPHALT,[94,98,105],-.11);strip(2,3,MAT.ASPHALT,[92,92,93],-.11);strip(3,4,MAT.ASPHALT,[94,98,105],-.11);strip(4,5,MAT.YORK,[142,137,129],0);
  // upstands: footway kerbs and the kerb that keeps the traffic out of the cycle tracks
  const up=(i,x,sg,o0,o1)=>{for(let k=0;k<step.length-1;k++){const s=step[k],e=step[k+1];at((s+e)/2,'base');set(B,MAT.PLAIN,[150,148,144]);const d=q=>ln(i,q)+x;B.q(F,[s,H(s,o0),d(s)],[e,H(e,o0),d(e)],[e,H(e,o1),d(e)],[s,H(s,o1),d(s)],[0,0,sg])}};
  up(1,0,1,-.12,.002);up(4,0,-1,-.12,.002);for(const[i,g]of[[2,-1],[3,1]]){const k=step.findIndex(s=>s>=20);const sv=step.splice(0,k);up(i,g*.3,g,-.12,.0);up(i,0,-g,-.12,0);strip(i,i,MAT.PLAIN,[156,154,148],0,g<0?-.3:0,g<0?0:.3);step.unshift(...sv)}
  const line=(i,j,t,w,on,offs,c)=>{for(let s=1;s<E-3;s+=on+offs){const e=Math.min(E,s+on);at(s,'marks');set(B,MAT.PLAIN,c);const d=q=>mix(ln(i,q),ln(j,q),t);B.q(F,[s,H(s,-.098),d(s)+w],[e,H(e,-.098),d(e)+w],[e,H(e,-.098),d(e)-w],[s,H(s,-.098),d(s)-w],[0,1,0],'t')}},WH=[214,214,206];B.flag=1;
  line(2,3,.5,.06,4,2,WH);line(2,3,.25,.05,1,5,WH);line(2,3,.75,.05,1,5,WH);line(2,3,.035,.05,5,0,[168,34,30]);line(2,3,.965,.05,5,0,[168,34,30]);B.flag=0;
  // the iron: outer ribs with pierced spandrels, and the grid of ribs behind them
  const N=low?10:20,spr=3.5,arch=(i,t)=>{const a=S[i]+(i?1.55:.4),b=S[i+1]-(i<6?1.55:.4),s=mix(a,b,t),c=top((a+b)/2)-1.45,u=Math.abs(t*2-1);return[s,spr+(c-spr)*Math.sqrt(Math.max(0,1-u*u))]};
  const at2=i=>Array.from({length:N+1},(_,j)=>arch(i,.5-.5*Math.cos(j/N*Math.PI)));
  for(let i=0;i<7;i++){const P=at2(i),mid=(S[i]+S[i+1])/2;at(mid);
    for(const k of[-1,1])for(let j=0;j<N;j++){const[s0,h0]=P[j],[s1,h1]=P[j+1],D=12.75*k,nz=[0,0,k],t0=top(s0)-.62,t1=top(s1)-.62,r0=Math.min(t0,h0+.75),r1=Math.min(t1,h1+.75);
      set(B,MAT.PLAIN,GL);B.q(F,[s0,h0,D],[s1,h1,D],[s1,r1,D],[s0,r0,D],nz);const n=[h1-h0,-(s1-s0)],l=Math.hypot(...n);B.q(F,[s0,h0,D-.45*k],[s1,h1,D-.45*k],[s1,h1,D],[s0,h0,D],[-n[0]/l*-1,n[1]/l,0],'t',[.6,.6,.7,.7]);
      // sunk spandrel with its frame
      if(t0-r0>.12||t1-r1>.12){set(B,MAT.PLAIN,[62,82,70]);B.q(F,[s0,r0,D-.16*k],[s1,r1,D-.16*k],[s1,t1,D-.16*k],[s0,t0,D-.16*k],nz)}}
    // roundels, cusps and a shield in each corner of the spandrels
    if(!low)for(const k of[-1,1]){const G=k>0?F:new Frame([wpt(E,0),wpt(0,0)]);G.R=null;const X=s=>k>0?s:E-s;for(const e of[0,1])for(const[u,r]of[[1.5,1.05],[3.5,.68],[4.95,.44],[6.0,.28]]){const s=e?S[i+1]-(i<6?1.6:.5)-u:S[i]+(i?1.6:.5)+u,y=top(s)-.75-r;const m=[12.6,12.75];set(B,MAT.PLAIN,GR);ring(B,G,X(s),y,r*.84,r,m[0],m[1],14);if(r>.4){for(let q=0;q<4;q++){const a=q*1.571+.785;ring(B,G,X(s)+Math.cos(a)*r*.42,y+Math.sin(a)*r*.42,r*.3,r*.38,m[0],m[1]-.03,8)}}if(r>1){set(B,MAT.PLAIN,[196,190,170]);lump(B,G,X(s),y,.42,.5,.16,12.6)}}}
    // ribs and cross bearers under the deck
    const R=low?5:13,n2=low?6:12,Q=Array.from({length:n2+1},(_,j)=>arch(i,.5-.5*Math.cos(j/n2*Math.PI)));set(B,MAT.PLAIN,[70,86,78]);for(let r=0;r<R;r++){const d=-11.6+r*23.2/(R-1);for(let j=0;j<n2;j++){const[s0,h0]=Q[j],[s1,h1]=Q[j+1],b0=Math.min(top(s0)-.7,h0+.7),b1=Math.min(top(s1)-.7,h1+.7);for(const g of[-1,1])B.q(F,[s0,h0,d+g*.07],[s1,h1,d+g*.07],[s1,b1,d+g*.07],[s0,b0,d+g*.07],[0,0,g],'f',[.6,.6,.35,.35]);const n=[h1-h0,-(s1-s0)],l=Math.hypot(...n);B.q(F,[s0,h0,d-.14],[s1,h1,d-.14],[s1,h1,d+.14],[s0,h0,d+.14],[n[0]/l,n[1]/l,0],'t',[.7,.7,.7,.7])}}
    set(B,MAT.PLAIN,[52,60,56]);const a=S[i]+1,b=S[i+1]-1;for(let j=0;j<4;j++){const s=mix(a,b,j/4),e=mix(a,b,(j+1)/4);B.q(F,[s,top(s)-.66,-12.4],[e,top(e)-.66,-12.4],[e,top(e)-.66,12.4],[s,top(s)-.66,12.4],[0,-1,0],'t',[.28,.28,.28,.28])}
    // white-painted plates at the haunches
    set(B,MAT.PLAIN,[196,198,190]);for(const e of[0,1]){const s=e?b-.1:a+.1;for(const[t0,t1]of[[.0,.012],[.012,.05]]){const p=arch(i,e?1-t0:t0),q=arch(i,e?1-t1:t1);const n=[q[1]-p[1],-(q[0]-p[0])],l=Math.hypot(...n)*(e?-1:1);B.q(F,[p[0],p[1]+.03,-11.9],[q[0],q[1]+.03,-11.9],[q[0],q[1]+.03,11.9],[p[0],p[1]+.03,11.9],[n[0]/l,n[1]/l,0],'t',[.6,.6,.6,.6])}}}
  // piers: stained granite below, octagonal shafts to the parapet
  for(let i=1;i<7;i++){const s=S[i],t=top(s);at(s);const cut=(w,d,h0,h1,c)=>{set(B,MAT.GRANITE,c);const P=[[-w,-d+w*1.3],[0,-d],[w,-d+w*1.3],[w,d-w*1.3],[0,d],[-w,d-w*1.3]].map(p=>wpt(s+p[0],p[1])).reverse();const G=new Frame([...P,P[0]]);G.R=null;B.panel(G,0,G.L,h0,h1,0,[.7,.7,1,1]);B.poly(P,[],h1,1,ctx.triF)};
    cut(1.9,15.4,-1,1.5,[84,86,72]);cut(1.8,15.1,1.5,3.1,[132,128,114]);cut(1.5,14.7,3.1,3.8,GRN);for(const k of[-1,1]){const D=(a,b)=>k>0?[a,b]:[-b,-a];const bx=(w,a,b,h0,h1)=>{const[x,y]=D(a,b);B.box(F,s-w,s+w,h0,h1,x,y,'flrt');B.q(F,[s-w,h0,x],[s+w,h0,x],[s+w,h1,x],[s-w,h1,x],[0,0,-1])};set(B,MAT.GRANITE,GRN);bx(1.5,12.2,13.6,3.6,t-.9);bx(1.7,12.2,13.8,t-.9,t-.45);bx(1.55,12.35,13.65,t-.45,t+1.15);bx(1.7,12.25,13.8,t+1.15,t+1.4)}}
  // cornice and parapet of cast trefoils
  for(let k=0;k<step.length-1;k++){const s=step[k],e=step[k+1],a=top(s),b=top(e);at((s+e)/2);for(const g of[-1,1]){const lay=(d0,d1,y0,y1,c)=>{set(B,MAT.PLAIN,c);const o=g*d1,i=g*d0;B.q(F,[s,a+y0,o],[e,b+y0,o],[e,b+y1,o],[s,a+y1,o],[0,0,g]);B.q(F,[s,a+y0,i],[e,b+y0,i],[e,b+y1,i],[s,a+y1,i],[0,0,-g]);B.q(F,[s,a+y1,-Math.max(-o,-i)],[e,b+y1,-Math.max(-o,-i)],[e,b+y1,Math.max(o,i)],[s,a+y1,Math.max(o,i)],[0,1,0],'t');B.q(F,[s,a+y0,Math.min(o,i)],[e,b+y0,Math.min(o,i)],[e,b+y0,Math.max(o,i)],[s,a+y0,Math.max(o,i)],[0,-1,0],'t',[.5,.5,.5,.5])};
        lay(12.5,13,-.62,-.4,GR);lay(12.5,13.15,-.4,-.12,GL);lay(12.55,12.85,-.12,.18,GR);pan(B,.36,.7);lay(12.62,12.78,.18,1.02,[84,108,92]);plain(B);lay(12.5,12.9,1.02,1.16,GL)}}
  // approach on the Lambeth side
  at(L+30);set(B,MAT.GRANITE,GRN);for(const g of[-1,1])B.q(F,[L,-1,12.5*g],[E,-1,12.5*g],[E,top(E),12.5*g],[L,top(L),12.5*g],[0,0,g]);B.q(F,[L,-1,-12.5],[L,-1,12.5],[L,top(L)-.6,12.5],[L,top(L)-.6,-12.5],[-1,0,0],'s');
  // three-headed lamps over every pier and arch
  const lamp=(s,d)=>{const p=wpt(s,d),h=top(s)+1.3;B.sel(...p,'hero');const n=low?5:8,G=[70,98,80],Y=[206,170,80];set(B,MAT.PLAIN,G);B.lathe(...p,[[.34,h],[.3,h+.5],[.2,h+.6],[.13,h+1.0],[.11,h+2.3],[.2,h+2.4],[.09,h+2.55],[.07,h+3.6]],n);for(const[u,z]of[[0,3.6],[-.72,2.75],[.72,2.75]]){const q=wpt(s+u,d);set(B,MAT.PLAIN,G);if(u){const f=new Frame([wpt(s,d),q]);f.R=null;B.box(f,0,f.L,h+2.55,h+2.63,-.03,.03,'flrtb')}B.flag=6;B.emis=ctx.opt.bake?0:110;set(B,MAT.PLAIN,[255,240,206]);B.lathe(...q,[[.12,h+z],[.21,h+z+.12],[.24,h+z+.46]],n);B.emis=0;B.flag=0;set(B,MAT.PLAIN,Y);B.lathe(...q,[[.27,h+z+.44],[.27,h+z+.5],[.12,h+z+.74],[.05,h+z+.82],[.07,h+z+.9],[0,h+z+1.02]],n)}ctx.glow?.push([p[0],p[1],h+3.4,1])};
  const posts=[];for(let i=0;i<7;i++){posts.push((S[i]+S[i+1])/2);if(i)posts.push(S[i])}posts.push(.8,L);for(const s of posts)for(const g of[-1,1])lamp(s,g*12.75);
  const C=ctx.colliders;if(!C)return;for(const g of[-1,1])for(let i=0;i<8;i++){C.push(['w',...wpt(i*40,g*12.5),...wpt(Math.min(E,i*40+40),g*12.5)])}C.push(['w',...wpt(E,-12.6),...wpt(E,12.6)]);
  const O=ctx.inst,r=rng(1862),put=(k,s,d,h)=>O[k].push([...wpt(s,d),h,1]);put('bus',88,-5.4,92.7);put('cab',60,-1.9,92.7);put('car',122,-1.9,92.7);put('cab',150,-5.4,92.7);put('bus',206,-5.4,92.7);put('bus',52,5.3,272.7);put('cab',108,1.9,272.7);put('car',136,5.3,272.7);put('bus',170,5.3,272.7);put('cab',222,1.9,272.7);
  for(let i=0;i<64;i++){const s=4+r()*(L+10),g=r()<.5?-1:1;O.person.push([...wpt(s,g*(9.3+r()*2.7)),(r()<.5?92.7:272.7)+(r()-.5)*16,.92+r()*.13,Math.floor(r()*5)])}}

// on the bridge, between its parapets (m metres clear of them)
export function onDeck2(x,y,m=0){const u=x-A[0],v=y-A[1],s=u*TX+v*TY,d=u*NX+v*NY;return s>-1&&s<E&&Math.abs(d)<W-m}
