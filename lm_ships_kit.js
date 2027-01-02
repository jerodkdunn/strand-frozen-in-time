// A small shipwright's kit: hulls lofted from a few lines, deckhouses, rails, rigging, boats. Local frame: x towards the bow, y to port, h above the water.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';import{Kit}from'./lm_hydecorner_kit.js?v=9e65f2b7';import{glass}from'./facade.js?v=9e65f2b7';
const un=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const WL=.9,mix=(a,b,t)=>a+(b-a)*t;
// piecewise linear or eased table: [[x,v],...]
export const tab=T=>x=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const[a,p]=T[i-1],[b,q]=T[i];return p+(q-p)*(x-a)/(b-a)}return T[T.length-1][1]};
// smooth table (monotone cubic), for sheer lines and plan curves
export const curve=T=>{const n=T.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((T[i+1][1]-T[i][1])/(T[i+1][0]-T[i][0]));for(let i=0;i<n;i++)m.push(i===0?d[0]:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
  return x=>{if(x<=T[0][0])return T[0][1];if(x>=T[n-1][0])return T[n-1][1];let i=0;while(x>T[i+1][0])i++;const h=T[i+1][0]-T[i][0],t=(x-T[i][0])/h,a=t*t,b=a*t;return T[i][1]*(2*b-3*a+1)+m[i]*h*(b-2*a+t)+T[i+1][1]*(3*a-2*b)+m[i+1]*h*(b-a)}};
export class Ship extends Kit{
  constructor(ctx,o,X,z=WL){super(ctx,o,X,z);this.low=ctx.B.low;this.kd='hero'}
  kind(k,x=0,y=0){const p=this.map(x,y);this.kd=k;this.B.sel(p[0],p[1],k);return this}
  col(c,m=MAT.PLAIN){this.B.m=m;this.B.c=c;this.B.flag=0;this.B.emis=0;return this}
  // H={x0(h),x1(h): ends of the hull at a height; b(x,h): half breadth; top(x): deck edge; } rows=[h or function of x ...] bands=[colour between rows]; cols = stations as fractions 0..1
  hull(H,rows,bands,cols,sides=[1,-1]){
    const N=cols.length,P=(j,i)=>{const t=cols[i],X=mix(H.x0(0),H.x1(0),t),r=rows[j],h=typeof r==='function'?r(X):r,x=mix(H.x0(h),H.x1(h),t);return[x,H.b(x,h,t),h]};
    const G=rows.map((_,j)=>cols.map((_,i)=>P(j,i)));
    const nr=(j,i)=>{const a=G[j][Math.max(0,i-1)],b=G[j][Math.min(N-1,i+1)],c=G[Math.max(0,j-1)][i],d=G[Math.min(rows.length-1,j+1)][i];let n=cr(sub(d,c),sub(b,a));if(Math.hypot(...n)<1e-7)n=i>N/2?[1,0,0]:[-1,0,0];return un(n)};
    for(const s of sides)for(let j=0;j<rows.length-1;j++){if(!bands[j])continue;this.B.c=bands[j];const R=[j,j+1].map(q=>cols.map((_,i)=>{const p=G[q][i],n=nr(q,i);return this.v([p[0],p[1]*s,p[2]],[n[0],n[1]*s,n[2]],p[0],p[2],p[2]<.3?.7:1)}));
      for(let i=0;i<N-1;i++){if(G[j][i][1]+G[j][i+1][1]>1e-4)this.B.tri(R[0][i],R[0][i+1],R[1][i+1]);if(G[j+1][i][1]+G[j+1][i+1][1]>1e-4)this.B.tri(R[0][i],R[1][i+1],R[1][i])}}
    this.H=H;return G}
  // point and outward normal on the hull side
  on(x,h,s){const H=this.H,e=.15,b=H.b(x,h),n=un([-(H.b(x+e,h)-H.b(x-e,h))/(2*e),1,-(H.b(x,h+e)-H.b(x,h-e))/(2*e)]);return{p:[x,b*s,h],n:[n[0],n[1]*s,n[2]]}}
  // a deck between two side curves, following a height curve
  deck(xs,hy,hf,camber=0,off=0){const R=xs.map(x=>{const b=Math.max(0,hy(x)+off),h=hf(x);return[-1,0,1].map(s=>this.v([x,b*s,h+(s?0:camber)],[0,-s*camber*.3,1],x,b*s))});for(let i=0;i<xs.length-1;i++)for(let k=0;k<2;k++){this.B.tri(R[i][k],R[i+1][k],R[i+1][k+1]);this.B.tri(R[i][k],R[i+1][k+1],R[i][k+1])}}
  // a strip standing on a path: 3 sided bar between points (no caps)
  line(p,q,r=.012){const d=un(sub(q,p)),a=un(cr(d,Math.abs(d[2])>.9?[1,0,0]:[0,0,1])),b=cr(d,a),n=3,R=[p,q].map(c=>[0,1,2,3].map(i=>{const t=i/n*6.2832+.52,e=[0,1,2].map(k=>a[k]*Math.cos(t)+b[k]*Math.sin(t));return this.v([0,1,2].map(k=>c[k]+e[k]*r),e,0,0)}));for(let i=0;i<n;i++){this.B.tri(R[0][i],R[0][i+1],R[1][i+1]);this.B.tri(R[0][i],R[1][i+1],R[1][i])}}
  wire(P,r=.012){for(let i=0;i<P.length-1;i++)this.line(P[i],P[i+1],r)}
  // rail: path of deck points, bars at given heights, posts every gap
  rail(P,o={}){const hs=o.h||[1,.66,.33],gap=(o.gap||1.5)*(this.low?2.5:1),r=o.r||.016,low=this.low,H=low?[hs[0],hs[hs.length>2?1:hs.length-1]]:hs;
    for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(...sub(b,a));if(L<.05)continue;for(const h of H)this.line([a[0],a[1],a[2]+h],[b[0],b[1],b[2]+h],h===hs[0]?r*1.3:r);const n=Math.max(1,Math.round(L/gap));for(let k=(i?0:0);k<(i===P.length-2&&!o.open?n+1:n);k++){const t=k/n,c=[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];this.line(c,[c[0],c[1],c[2]+hs[0]],r*1.2)}}}
  // a pane (or row of panes) on a wall that runs p -> q, outward to the right of travel
  win(p,q,h0,h1,o={}){const a=this.map(...p),b=this.map(...q),F=new Frame([a,b]);F.R=null;const n=o.n||1,g=o.g??.12,L=F.L,w=(L-g*(n+1))/n;if(this.low&&n>6&&!o.keep){const ty=this.B.flag;}
    for(let i=0;i<n;i++){const s=g+i*(w+g);glass(this.B,F,s,s+w,this.z+h0,this.z+h1,o.d??.02,o.t??4,(o.seed||7)*31+i*17+Math.round(p[0]*5),o.f||[232,232,228])}this.B.emis=0;this.B.flag=0}
  // round port: dark glass and a raised rim
  port(p,n,r=.17,rim=[206,204,196]){const B=this.B,a=un(cr([0,0,1],n)),b=cr(n,a),k=this.low?5:8,c=B.c,f=(R,e,t)=>[0,1,2].map(i=>p[i]+n[i]*e+(a[i]*Math.cos(t)+b[i]*Math.sin(t))*R);B.c=[26,32,38];const z=this.v(f(0,.012,0),n,0,0),I=[];for(let i=0;i<=k;i++)I.push(this.v(f(r,.012,i/k*6.2832),n,0,0));for(let i=0;i<k;i++)B.tri(z,I[i],I[i+1]);
    if(!this.low&&rim){B.c=rim;for(let i=0;i<k;i++){const t=i/k*6.2832,u=(i+1)/k*6.2832;const q=[f(r*.96,.03,t),f(r*.96,.03,u),f(r*1.28,.03,u),f(r*1.28,.03,t)];this.face(q,1,n);this.face([q[3],q[2],f(r*1.32,0,u),f(r*1.32,0,t)],1,un([0,1,2].map(j=>a[j]*Math.cos(t+.4)+b[j]*Math.sin(t+.4)+n[j]*.3)))}}B.c=c}
  // round-cornered outline, anticlockwise
  rr(x0,x1,y0,y1,r=.3,n=3){if(this.low)n=Math.max(1,n>>1);const P=[];for(const[cx,cy,a]of[[x1-r,y0+r,-90],[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180]])for(let i=0;i<=n;i++){const t=(a+90*i/n)*Math.PI/180;P.push([cx+Math.cos(t)*r,cy+Math.sin(t)*r])}return P}
  // deckhouse: walls of an outline with a roof that oversails by e
  house(A,h0,h1,wall,roof,e=.12,t=.07){this.col(wall);this.loft(A,h0,A,h1,{top:0,ao:.82});this.lid(A,h1,roof,e,t,wall)}
  lid(A,h,roof,e=.12,t=.07,edge=roof){const n=A.length,O=A.map((p,i)=>{const a=A[(i+n-1)%n],c=A[(i+1)%n],u=un([p[0]-a[0],p[1]-a[1],0]),v=un([c[0]-p[0],c[1]-p[1],0]),m=un([u[1]+v[1],-u[0]-v[0],0]),k=1/Math.max(.4,m[0]*u[1]-m[1]*u[0]);return[p[0]+m[0]*e*k,p[1]+m[1]*e*k]});this.col(edge);this.loft(O,h,O,h+t,{top:0,ao:1});this.flat(O,h,-1,.45);this.col(roof);this.flat(O,h+t,1)}
  // elliptical tube: list of [cx,h,rx,ry]; lit inside when open
  tube(L,seg=20,y=0,cap=null){if(this.low)seg=Math.ceil(seg*.55);const R=L.map(([x,h,a,b])=>{const r=[];for(let i=0;i<=seg;i++){const t=i/seg*6.2832,c=Math.cos(t),s=Math.sin(t);r.push(this.v([x+c*a,y+s*b,h],un([c/a,s/b,0]),0,h))}return r});for(let j=0;j<L.length-1;j++){for(let i=0;i<seg;i++){this.B.tri(R[j][i],R[j][i+1],R[j+1][i+1]);this.B.tri(R[j][i],R[j+1][i+1],R[j+1][i])}}
    if(cap){this.B.c=cap;const[x,h,a,b]=L[L.length-1],P=[];for(let i=0;i<seg;i++){const t=i/seg*6.2832;P.push([x+Math.cos(t)*a,y+Math.sin(t)*b])}this.flat(P,h,1,.5)}}
  // ship's boat: double ended, canvas cover or open; c centre of keel, L long, w half beam
  boat(x,y,h,L,w,d,hullc,cover){const n=this.low?6:10,X=[...Array(n+1)].map((_,i)=>i/n*2-1),bw=t=>w*Math.pow(Math.max(0,1-Math.abs(t)**2.6),.75),top=t=>h+d+.22*d*t*t*1.4,C=this.B.c;
    for(const s of[1,-1])for(let i=0;i<n;i++){const a=X[i],b=X[i+1],q=(t,k)=>{const B=bw(t);return k===0?[x+t*L*.47,y+s*B*.12,h+.1*t*t*d]:k===1?[x+t*L*.49,y+s*B*.8,h+d*.42+.1*t*t]:[x+t*L*.5,y+s*B,top(t)]};this.B.c=hullc;for(const[e,g]of[[0,1],[1,2]]){const P=[q(a,e),q(b,e),q(b,g),q(a,g)],N=un([0,s,e?-.15:-.9]);this.face(P,1,N)}
      this.B.c=cover;const r=t=>[x+t*L*.48,y,top(t)+.3*(1-t*t)];this.face([q(a,2),q(b,2),r(b),r(a)],1,un([0,s*.5,.85]))}this.B.c=C}
  davit(x,y,h,s,H,out){const P=[[x,y,h],[x,y,h+H*.7],[x,y+s*out*.25,h+H*.93],[x,y+s*out*.65,h+H],[x,y+s*out,h+H*.96]];this.wire(P,.06)}
  // ventilator with a bell mouth looking along dir (1 = ahead)
  cowl(x,y,h,r,H,dir,c,inn){const S=this.low?6:10,n=this.low?2:4,Rb=r*1.25,hs=H-Rb-r,M=[[0,0,0,r],[0,hs,0,r]];for(let i=1;i<=n;i++){const a=i/n*Math.PI/2;M.push([Rb*(1-Math.cos(a)),hs+Rb*Math.sin(a),a,r*(1+.12*i/n)])}M.push([Rb+r*.5,hs+Rb,Math.PI/2,r*1.3]);
    const row=M.map(([px,ph,a,R])=>{const rr=[];for(let i=0;i<=S;i++){const t=i/S*6.2832,u=Math.cos(t),s=Math.sin(t);rr.push([[x+dir*(px+u*R*Math.cos(a)),y+s*R,h+ph-u*R*Math.sin(a)],[dir*u*Math.cos(a),s,-u*Math.sin(a)]])}return rr});
    this.B.c=c;const V=row.map(r=>r.map(p=>this.v(p[0],p[1],0,0)));for(let j=0;j<V.length-1;j++)for(let i=0;i<S;i++){this.B.tri(V[j][i],V[j][i+1],V[j+1][i+1]);this.B.tri(V[j][i],V[j+1][i+1],V[j+1][i])}
    this.B.c=inn;this.face(row[row.length-1].slice(0,S).map(p=>p[0]),.6,[dir,0,0]);this.B.c=c}
  // ladder or stair between two levels: treads and two strings with rails
  stair(p,q,w,c,rail=1){const n=Math.max(2,Math.round(Math.abs(q[2]-p[2])/.24)),d=un([q[0]-p[0],q[1]-p[1],0]),s=[-d[1]*w/2,d[0]*w/2],C=this.B.c;this.B.c=c;for(const k of[-1,1]){const a=[p[0]+s[0]*k,p[1]+s[1]*k,p[2]],b=[q[0]+s[0]*k,q[1]+s[1]*k,q[2]];this.bar(a,b,.05,.2);if(rail)this.rail([a,b],{h:[.95,.5],gap:1.3})}
    if(!this.low)for(let i=1;i<n;i++){const t=i/n,m=[mix(p[0],q[0],t),mix(p[1],q[1],t),mix(p[2],q[2],t)];this.bar([m[0]+s[0],m[1]+s[1],m[2]],[m[0]-s[0],m[1]-s[1],m[2]],.22,.03)}else this.face([[p[0]+s[0],p[1]+s[1],p[2]],[p[0]-s[0],p[1]-s[1],p[2]],[q[0]-s[0],q[1]-s[1],q[2]],[q[0]+s[0],q[1]+s[1],q[2]]],1,un([-(q[2]-p[2])*d[0],-(q[2]-p[2])*d[1],Math.hypot(q[0]-p[0],q[1]-p[1])]));this.B.c=C}
  // pub table with a bench each side; end on to x when a=0
  table(x,y,h,a,c=[120,92,66],leg=[206,206,202]){const k=this.sub(x,y,a,h);k.B=this.B;k.mat(MAT.PLAIN,c);k.block(-.35,.35,-.75,.75,.7,.75);if(!this.low)for(const s of[1,-1])k.block(s*.62-.14,s*.62+.14,-.75,.75,.42,.46);k.mat(MAT.PLAIN,leg);for(const q of[-.5,.5]){k.block(-.04,.04,q-.04,q+.04,0,.7);if(!this.low)for(const s of[1,-1])k.block(s*.62-.03,s*.62+.03,q-.03,q+.03,0,.42)}}
}
