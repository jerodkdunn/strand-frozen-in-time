// BBC Broadcasting House, Langham Place. The 1932 building (G. Val Myer with Raymond McGrath and others; carving by Eric Gill and Gilbert Bayes)
// and the additions of 2005-2011 round the piazza, set out from matched photographs, the map outline and the laser survey.
// Map coordinates throughout; heights are metres above sea level.
import{MAT,Frame}from'./builder.js?v=87c20b03';
import{sign,glass}from'./facade.js?v=87c20b03';
import{Kit,shift,lerp,dist}from'./lm_bbc_kit.js?v=87c20b03';
import{modern}from'./lm_bbc_new.js?v=87c20b03';
const PI=Math.PI,sin=Math.sin,cos=Math.cos,RD=PI/180;
export const STONE=[184,178,164],PALE=[192,187,174],STEEL=[188,189,182],IRON=[30,31,33],SLATE=[96,100,104],LEAD=[128,131,132],BRZ=Object.assign([46,40,34],{mt:.8}),GILT=Object.assign([214,160,52],{mt:.95}),DARK=[24,25,27];
export const ROW=[[33.9,36.1],[37.6,39.85],[41.77,43.96],[46.19,48.4],[50.25,52.4],[54.22,55.65],[57.85,59.5]];
// ------------------------------------------------------------------ the plan
export const O=[-1455,945.92],R1=12.11,R2=10.29,BL=[-1457.21,933.8],BR=[-1449.34,934.82],BU=[7.87/7.936,1.02/7.936],BN=[BU[1],-BU[0]],FIT={k:.876,f:4.25*Math.PI/180,t:[.49,-1.3],hz:28.6};
// The 1932 building was drawn in the units of the first matched photographs; fit() sets that drawing on the surveyed ground, unfit() goes back
export const fit=(x,y)=>{const c=cos(FIT.f),s=sin(FIT.f),u=(x-O[0])*FIT.k,v=(y-O[1])*FIT.k;return[c*u-s*v+O[0]+FIT.t[0],s*u+c*v+O[1]+FIT.t[1]]},fitH=h=>FIT.hz+(h-FIT.hz)*FIT.k,unfit=(x,y)=>{const c=cos(FIT.f),s=-sin(FIT.f),u=(x-O[0]-FIT.t[0])/FIT.k,v=(y-O[1]-FIT.t[1])/FIT.k;return[c*u-s*v+O[0],s*u+c*v+O[1]]};
const EP=unfit(-1454.9,984.3);
export const EA=(Math.atan2(EP[1]-O[1],EP[0]-O[0])-Math.acos(R1/dist(EP,O)))/RD;
const PW=34.1,KN=[-26,-14.6,-5,5,14.6,26],KA=[14.25,15.53,17.22,21.47,28.08,38.09];
const WP=(()=>{const st=.1,n=Math.round(2*PW/st),P=[[0,0]];for(let i=0;i<n;i++){const s=-PW+(i+.5)*st;let k=0;while(k<4&&s>KN[k+1])k++;const t=Math.max(0,Math.min(1,(s-KN[k])/(KN[k+1]-KN[k]))),a=(KA[k]+(KA[k+1]-KA[k])*t)*RD;P.push([P[i][0]+sin(a)*st,P[i][1]-cos(a)*st])}const m=P[n/2];return P.map(p=>[p[0]-m[0]-1482.8,p[1]-m[1]+968.85])})();
// point of the west front; s runs south from its middle
export const west=s=>{const q=Math.max(0,Math.min(WP.length-1.001,(s+PW)/.1)),i=Math.floor(q);return lerp(WP[i],WP[i+1],q-i)};
export const drum=(a,r=R1)=>[O[0]+r*cos(a*RD),O[1]+r*sin(a*RD)],bay=(s,d=0)=>[BL[0]+BU[0]*s+BN[0]*d,BL[1]+BU[1]*s+BN[1]*d];
export const EW=[drum(EA),EP];
let ctx,B,K,low;
const st=(k=1)=>K.m(MAT.ASHLAR,STONE,k),iron=()=>K.m(MAT.PLAIN,IRON);
// a frame along listed stations; loc(s) turns a station into the frame's own length
function along(P,S,hb,ht,d=0,res=.8){const p=S.map(P),q=d?shift(p,d):p,F=hb==null?K.bare(q):K.fr(q,hb,ht,res);F.loc=s=>{let i=0;while(i<S.length-2&&s>S[i+1])i++;return F.S[i]+(s-S[i])/(S[i+1]-S[i])*(F.S[i+1]-F.S[i])};F.op=(c,w,y0,y1,o)=>{const s=F.loc(c);return{a:s-w/2,z:s+w/2,y0,y1,...o}};return F}
// steel window with white glazing bars: a broad transom two fifths down and a mullion below it
export function steel(F,o,d=0,D=.3){st(.97);K.reveal(F,o,d,D,low?'lr':'lrbt');glass(B,F,o.a,o.z,o.y0,o.y1,d-D,o.t??(low?1:10),(K.seed+=37)&255,STEEL);if(low)return;const w=o.z-o.a,h=o.y1-o.y0,y=o.y1-h*(o.tr??.4);K.m(MAT.PLAIN,STEEL);if(h>1.8)B.box(F,o.a,o.z,y-.035,y+.035,d-D,d-D+.05,'ftb');if(w>.75){const c=(o.a+o.z)/2;B.box(F,c-.03,c+.03,o.y0,h>1.8?y:o.y1,d-D,d-D+.05,'flr')}}
function wall(F,a,z,h0,h1,ops=[],d=0){st();K.wall(F,a,z,h0,h1,ops,d);for(const o of ops)if(!o.skip)steel(F,o,d)}
// iron railing on a parapet: rail, foot rail and close uprights
export function railing(F,a,z,h,H=.95,d=-.12,gap=.42){iron();const o=B.kind;B.box(F,a,z,h+H-.05,h+H,d-.03,d+.03,'ftb');if(!low)B.box(F,a,z,h+.1,h+.13,d-.02,d+.02,'f');const n=Math.max(1,Math.round((z-a)/(low?gap*4:gap)));for(let i=0;i<=n;i++){const s=a+(z-a)*i/n,w=i%5?.014:.028;B.box(F,s-w,s+w,h,h+H,d-w,d+w,low?'f':'flr')}}
const fillets=(F,a,z,y,o)=>B.mould(F,a,z,low?[[0,y-.62],[.12,y-.46],[.2,y-.28],[.2,y-.12],[0,y]]:[[0,y-.62],[.05,y-.6],[.05,y-.5],[.12,y-.46],[.12,y-.32],[.2,y-.28],[.2,y-.12],[.1,y-.1],[.1,y],[0,y]],o);
// carved panel: depth f(u,v) over a rectangle of wall, u and v in metres
export function carve(F,s0,s1,h0,h1,d,D,f,nx,ny){const W=s1-s0,H=h1-h0,e=.012,id=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=W*i/nx,v=H*j/ny,z=f(u,v),gx=(f(u+e,v)-f(u-e,v))/(2*e)*D,gy=(f(u,v+e)-f(u,v-e))/(2*e)*D,l=Math.hypot(gx,gy,1);id.push(B.fv(F,s0+u,h0+v,d+D*z,-gx/l,-gy/l,1/l,s0+u,h0+v,.55+.45*Math.min(1,z*1.3)))}for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=id[j*(nx+1)+i],b=id[j*(nx+1)+i+1],c=id[(j+1)*(nx+1)+i+1],q=id[(j+1)*(nx+1)+i];if((i+j)%2){B.tri(a,b,c);B.tri(a,c,q)}else{B.tri(a,b,q);B.tri(b,c,q)}}}
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const seg=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return[Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t),t]};
// ------------------------------------------------------------------ west front to Portland Place
const WC=[],STRIP=[16.3,18.13,19.97,21.8];for(let k=-7;k<=7;k++)WC.push(k*1.86);
const SM=[...STRIP.map(s=>-s).reverse(),...WC,...STRIP],CUT=[-22.95,-20.88,-19.05,-17.2,-14.65,...Array.from({length:14},(_,i)=>(i-6.5)*1.86),14.65,17.2,19.05,20.88,22.95];
function westFront(){K.sel(west(0));const gy=27,GF=[[-20.85,2.75],[-17.05,2.75],[-12.15,3],[-8.35,3],[-4.6,3],[4.6,3],[8.35,3],[12.15,3],[17.05,2.75],[20.85,2.75]];
  const F=along(west,CUT,gy,56.9),L=F.L,ops=[...GF.map(([s,w])=>F.op(s,w,28.72,32.02,{gf:1,skip:1})),F.op(0,1.95,gy,29.8,{skip:1}),F.op(0,1.8,30.9,31.95,{skip:1})];
  B.bake=true;wall(F,0,L,gy,33.3,ops.slice(0),.06);
  const up=[];for(const s of SM)for(let r=0;r<6;r++)up.push(F.op(s,1.03,...ROW[r]));wall(F,0,L,33.3,56.3,up);B.bake=false;
  // ground floor lights: white steel grids
  for(const o of ops.slice(0,10)){st(.97);K.reveal(F,o,.06,.3);glass(B,F,o.a,o.z,o.y0,o.y1,-.24,2,(K.seed+=37)&255,STEEL);grid(F,o,-.22,4,5,.38)}
  {const o=ops[10];st(.95);K.reveal(F,o,.06,.5,'lrt');K.m(MAT.PLAIN,BRZ);B.panel(F,o.a,o.z,o.y0,o.y1,-.44);const p=ops[11];st(.95);K.reveal(F,p,.06,.15);K.m(MAT.PLAIN,[150,146,136]);B.panel(F,p.a,p.z,p.y0,p.y1,-.09);if(!low)for(let i=0;i<9;i++)B.box(F,p.a+.08,p.z-.08,p.y0+.06+i*.11,p.y0+.11+i*.11,-.09,0,'ftb')}
  st();B.mould(F,0,L,[[.06,33.3],[.15,33.34],[.15,33.5],[.05,33.56],[0,33.56]],{m0:0,m1:0});B.mould(F,0,L,[[0,36.4],[.1,36.44],[.1,36.56],[.05,36.6],[0,36.6]],{m0:0,m1:0});B.mould(F,0,L,[[0,37.2],[.05,37.24],[.05,37.34],[0,37.36]],{m0:0,m1:0});
  if(!low){K.sel(west(0),'hi');st(.9);const n=72;for(let i=0;i<n;i++){const s=(i+.5)*L/n;for(let j=0;j<3;j++){const y=36.72+j*.13;K.bar(F,[s-.36,y+.03],[s-.18,y-.03],.04,.035,0);K.bar(F,[s-.18,y-.03],[s,y+.03],.04,.035,0)}for(let j=0;j<3;j++)K.bar(F,[s+.1+j*.1,36.72],[s+.16+j*.1,37.08],.05,.045,0)}K.sel(west(0))}
  // head of the wall: stepped mouldings, then the next storey a little behind
  st();B.mould(F,0,L,[[0,56.3],[.06,56.34],[.06,56.5],[.14,56.54],[.14,56.72],[.06,56.76],[.06,56.9],[-.4,56.92]],{m0:0,m1:0});
  // balcony with its carved front
  const b0=F.loc(-14.95),b1=F.loc(14.95),D=1.3;st();B.bake=true;B.box(F,b0,b1,40.9,41.12,0,D+.08,'flrtb');B.box(F,b0,b1,41.12,41.95,D-.16,D,'flrt');B.bake=false;B.box(F,b0-.02,b1+.02,41.95,42.07,D-.2,D+.07,'flrtb');for(const e of[b0,b1]){const s=e===b0?[b0,b0+.16]:[b1-.16,b1];B.box(F,...s,41.12,42.0,0,D-.16,'lrt')}B.box(F,b0+.1,b1-.1,40.72,40.9,0,D-.05,'flrb');
  for(let i=0;i<15;i++){const s=b0+.45+(b1-b0-.9)*i/14;B.box(F,s-.3,s+.3,40.5,40.72,0,1.0,'flrb');B.box(F,s-.24,s+.24,40.3,40.5,0,.72,'flrb')}
  {const W=b1-b0-.4,birds=[2.1,4.0,8.2,10.4,11.3,13.2,17.3,19.1,20.0,22.0,25.6,26.5].map((u,i)=>[u*W/29.5,.36+.13*((i*5)%3-1),i%2?-1:1]);const f=(u,v)=>{let e=.35+.65*ss(.05,.5,Math.abs(sin(u*.83+1.1*sin(u*.31))));let z=e*.5*Math.max(0,1-Math.abs(((u*2.6+v*1.5*(sin(u*.5)>0?1:-1))%1+1)%1-.5)*3.2);for(const[x,y,g]of birds){const dx=(u-x)*g,dy=v-y;if(Math.abs(dx)>.75)continue;const w1=seg(dx,dy,[-.05,.03],[-.42,.3]),w2=seg(dx,dy,[.02,.02],[.34,.32]),bd=seg(dx,dy,[-.34,-.16],[.4,.04]);z=Math.max(z*ss(.1,.2,Math.min(w1[0],w2[0],bd[0])),.95*(1-ss(.05,.085,bd[0]-.02)),.8*(1-ss(.07,.11,w1[0]))*(.75+.25*cos(w1[1]*22)),.8*(1-ss(.07,.11,w2[0]))*(.75+.25*cos(w2[1]*22)))}const m=Math.min(u,W-u,v,.72-v);return z*ss(0,.05,m)};
    K.sel(west(0),'hi');st(.96);if(low)B.panel(F,b0+.2,b1-.2,41.17,41.89,D+.02);else carve(F,b0+.2,b1-.2,41.17,41.89,D+.005,.085,f,420,9);K.sel(west(0))}
  // the carved arms: winged globe and shield between eagles' wings
  {const a=F.loc(-2.35),z=F.loc(2.35),W=z-a,H=1.9;const f=(u,v)=>{const x=Math.abs(u-W/2),y=v;let h=.12;const r=Math.hypot(x-.95,y-.15);const wing=x>.35&&y>.35&&r<1.55&&y<1.6-.1*x;if(wing){const t=Math.atan2(y-.15,x-.95+.35),q=((t*7.5)%1+1)%1;h=.28+.4*(1-q)*ss(.25,.6,r)+.12*(r<.9?1:0)}const bd=seg(x,y,[.62,1.25],[.45,.45]);h=Math.max(h,.8*(1-ss(.13,.22,bd[0])));const sh=Math.max(x-.36,Math.abs(y-.75)-.5);h=Math.max(h,.72*(1-ss(-.02,.03,sh)));const gl=Math.hypot(x,y-.78);h=Math.max(h,gl<.24?.72+.28*Math.sqrt(1-(gl/.24)**2):0);const cr=Math.hypot(x,(y-1.5)*1.15);h=Math.max(h,cr<.42?.62+.3*Math.abs(sin(Math.atan2(y-1.45,x)*5)):0);if(y<.17)h=Math.max(h,x<2.15?.5:0);const m=Math.min(u,W-u,v,H-v);return h*ss(0,.04,m)};
    st(.97);B.box(F,a-.06,z+.06,44.3,46.16,0,.1,'flrtb');K.sel(west(0),'hi');if(!low)carve(F,a,z,44.3,46.12,.1,.28,f,72,30);else carve(F,a,z,44.3,46.12,.1,.28,f,20,8);K.sel(west(0))}
  // recessed slices beside the end blocks: stair windows half a storey up
  for(const e of[-1,1]){const S=e<0?[-26,-22.95]:[22.95,26],G=along(west,S,gy,56.9,-.8),o=[...[35.3,39.05,43.2,47.6,51.9].map((y,i)=>G.op(e*24.35,1.05,y,y+[2.3,2.25,2.25,2.25,2.5][i])),G.op(e*24.35,1.3,30.5,31.9),G.op(e*24.45,1.6,gy,29.85,{skip:1})];B.bake=true;wall(G,0,G.L,gy,56.9,o);B.bake=false;const p=o[6];st(.95);K.reveal(G,p,0,.45,'lrt');K.m(MAT.PLAIN,BRZ);B.panel(G,p.a,p.z,p.y0,p.y1,-.45);
    // the returns
    const A=west(e*22.95),N=F.at(e<0?0:L,-.8);st();ret(e<0?[[N[0],N[1]],A]:[A,[N[0],N[1]]],gy,56.9)}
  // storey over, right across between the end blocks
  const U=along(west,[-26,-22.95,...CUT.slice(1,-1),22.95,26],56.5,65,-.4),hi=[];for(const s of[...SM,-24.35,24.35])hi.push(U.op(s,1.03,...ROW[6]));B.bake=true;wall(U,0,U.L,56.8,60.1,hi);B.bake=false;st();fillets(U,0,U.L,60.5,{m0:0,m1:0});B.box(U,0,U.L,60.5,60.92,-.35,.06,'ftb');
  for(const e of[-1,1]){const a=e<0?0:U.loc(13.6),z=e<0?U.loc(-13.6):U.L;railing(U,a,z,60.92,.85,-.12);
    // the strips' top storey, set back
    const q=along(west,e<0?[-26,-22.95,-20.88,-19.05,-17.2,-14.65,-12.6]:[12.6,14.65,17.2,19.05,20.88,22.95,26],60.5,64.3,-1.6),o=[...STRIP,24.35].map(s=>q.op(e*s,1.0,61.5,62.85));B.bake=true;wall(q,0,q.L,60.5,64.1,o);B.bake=false;st();B.box(q,0,q.L,64.1,64.3,-.3,.07,'ftb')}
  // the long attic with its seven round windows, its head stepping back
  {const S=[-13.3,...Array.from({length:14},(_,i)=>(i-6.5)*1.86),13.3],T=along(west,S,60.5,68.2,-.55);B.bake=true;st();const r=.56,ps=[-3,-2,-1,0,1,2,3].map(k=>T.loc(k*3.55)),yc=63.95;K.wall(T,0,T.L,60.9,66.1,ps.map(c=>({a:c-.75,z:c+.75,y0:yc-.75,y1:yc+.75})));B.bake=false;for(const c of ps)port(T,c,yc,r,.75);
    const SP=[[66.1,66.6,-.25],[66.6,67.05,-.5],[67.05,67.5,-.75],[67.5,68.05,-1]];for(const[a,z,d]of SP){st();const i=-d*.9;B.box(T,i,T.L-i,a,z,-2.5,d,'flrt')}B.box(T,0,T.L,66.0,66.1,-2.5,.06,'flrtb');
    st();const k=6.5;for(const e of[0,T.L]){const p=T.at(e,0),q=T.at(e,-k);ret(e?[p.slice(0,2),q.slice(0,2)]:[q.slice(0,2),p.slice(0,2)],60.5,66.1);ret(e?[T.at(e-.9,-1).slice(0,2),T.at(e-.9,-k).slice(0,2)]:[T.at(.9,-k).slice(0,2),T.at(.9,-1).slice(0,2)],66.1,68.05)}
    const bk=S.slice().reverse().map(s=>{const p=T.at(T.loc(s),-k);return[p[0],p[1]]}),G=K.bare(bk);st(.95);B.panel(G,0,G.L,60.5,68.05);K.m(MAT.LEAD,LEAD);K.flat([...S.map(s=>T.at(T.loc(s),-1).slice(0,2)),...bk],68.08);
    // aerial mast
    const c=T.at(T.loc(-11),-3);K.m(MAT.PLAIN,[120,124,128]);mast2(c[0],c[1],68.05)}
}
const ret=(P,h0,h1)=>{const F=K.bare(P);B.panel(F,0,F.L,h0,h1)};
function grid(F,o,d,nx,ny,tr){K.m(MAT.PLAIN,STEEL);const w=o.z-o.a,h=o.y1-o.y0,y=o.y1-h*tr;B.box(F,o.a,o.z,y-.05,y+.05,d-.02,d+.05,low?'f':'ftb');for(let i=1;i<nx;i++){const s=o.a+w*i/nx;B.box(F,s-.028,s+.028,o.y0,o.y1,d-.02,d+.04,low?'f':'flr')}if(!low)for(let i=1;i<ny;i++){const q=o.y0+h*i/ny;if(Math.abs(q-y)>.2)B.box(F,o.a,o.z,q-.018,q+.018,d-.02,d+.03,'f')}}
function port(F,c,y,r,q){const n=low?12:20;for(let i=0;i<n;i++){const t=i*2*PI/n,u=(i+1)*2*PI/n,sq=a=>{const k=q/Math.max(Math.abs(cos(a)),Math.abs(sin(a)));return[c+cos(a)*k,y+sin(a)*k]},P=(a,R,d)=>[c+cos(a)*R,y+sin(a)*R,d],m=(t+u)/2;st();B.q(F,[...sq(t),0],[...sq(u),0],P(u,r+.16,0),P(t,r+.16,0),[0,0,1]);B.q(F,P(t,r+.16,0),P(u,r+.16,0),P(u,r+.1,.09),P(t,r+.1,.09),[cos(m)*.8,sin(m)*.8,.6]);B.q(F,P(t,r+.1,.09),P(u,r+.1,.09),P(u,r,.05),P(t,r,.05),[0,0,1]);B.q(F,P(t,r,.05),P(u,r,.05),P(u,r,-.2),P(t,r,-.2),[-cos(m),-sin(m),0],'s',[.7,.7,.45,.45]);K.m(MAT.PLAIN,[60,68,76]);B.q(F,[c,y,-.18],P(t,r,-.18),P(u,r,-.18),[c,y,-.18],[0,0,1],'f',[.8,.7,.7,.8])}
  if(low)return;K.m(MAT.PLAIN,STEEL);for(const k of[-.2,.2]){const w=Math.sqrt(r*r-k*k);B.box(F,c+k-.02,c+k+.02,y-w,y+w,-.18,-.13,'f');B.box(F,c-w,c+w,y+k-.02,y+k+.02,-.18,-.13,'f')}}
function mast2(x,y,h){for(const[i,j]of[[1,1],[1,-1],[-1,-1],[-1,1]])K.rod([x+i*.3,y+j*.3,h],[x+i*.12,y+j*.12,h+3.6],.06);for(let k=0;k<5;k++){const a=.3-.036*k,b=.3-.036*(k+1),z=h+k*.72;K.rod([x-a,y-a,z],[x+b,y-b,z+.72],.035);K.rod([x+a,y+a,z],[x-b,y+b,z+.72],.035)}if(low)return;for(const z of[3.2,4.2,5])K.rod([x-1.1,y-.4,h+z],[x+1.1,y+.5,h+z],.035);K.rod([x,y,h+3.4],[x,y,h+5.6],.05)}
// ------------------------------------------------------------------ the two flat end blocks of the west front
function pylon(e){const S=e<0?[-PW,-26]:[26,PW],G=along(west,S,27,64.6,.25,.7),L=G.L,c=L/2,ops=[];K.sel(west(e*30));const r0=e<0?0:1;
  for(let r=r0;r<6;r++)for(const[x,w]of[[-2.68,1.06],[-1.1,.5],[0,1.04],[1.1,.5],[2.68,1.06]])ops.push({a:c+x-w/2,z:c+x+w/2,y0:ROW[r][0],y1:ROW[r][1]});
  ops.push({a:c-1.25,z:c+1.25,y0:58.6,y1:60.5,skip:1});
  const gd=e<0?{a:c-2.5,z:c+2.35,y0:27,y1:31.25,skip:1}:{a:c-2.1,z:c+2.1,y0:28.1,y1:31.9,skip:1};ops.push(gd);
  B.bake=true;wall(G,0,L,27,61.9,ops);st();B.box(G,.22,L-.22,61.9,62.9,-2.5,-.0,'flr');for(const s of[[.22,2.55],[L-2.55,L-.22]])B.box(G,...s,62.9,64.1,-2.5,-.25,'flrt');B.box(G,2.55,L-2.55,62.9,64.45,-2.5,-.02,'flrt');B.bake=false;
  const o=ops[ops.length-2];st(.97);K.reveal(G,o,0,.35);for(const[a,z]of[[0,.55],[.72,1.78],[1.95,2.5]])steel(G,{a:o.a+a,z:o.a+z,y0:o.y0,y1:o.y1},-.05,.28);st();B.box(G,o.a+.55,o.a+.72,o.y0,o.y1,-.35,-.05,'f');B.box(G,o.a+1.78,o.a+1.95,o.y0,o.y1,-.35,-.05,'f');
  if(!low){for(const s of[[.3,2.5],[L-2.5,L-.3]])for(let i=0;i<5;i++)B.box(G,...s,63.0+i*.19,63.09+i*.19,-.25,-.12,'ftb');for(let i=0;i<7;i++)B.box(G,2.7+i*.42,2.9+i*.42,64.15,64.45,-.02,.05,'flrtb')}
  st();B.mould(G,0,L,[[0,57.3],[.05,57.32],[.05,57.42],[0,57.44]]);B.mould(G,0,L,[[0,33.3],[.1,33.34],[.1,33.5],[0,33.56]]);
  // flagpole on its bronze bracket
  const p=G.at(c,.3),q=G.at(c,2.6),t=ctx;K.m(MAT.PLAIN,[48,66,58]);B.box(G,c-.3,c+.3,61.2,61.9,-.05,.75,'flrtb');B.box(G,c-.22,c+.22,60.95,61.2,-.05,.55,'flrb');for(const k of[-1,1])K.bar(G,[c,62.35],[c+k*1.15,62.55],.12,.1);K.m(MAT.PLAIN,[222,222,216]);K.rod([...G.at(c,.45).slice(0,2),61.7],[...G.at(c,3.0).slice(0,2),70.2],.11);
  if(e<0){ // garage doors, and Gill's panel over them between fluted cheeks
    st(.95);K.reveal(G,gd,0,.9,'lrt');K.m(MAT.PLAIN,BRZ);B.panel(G,gd.a,gd.z,gd.y0,gd.y1,-.9);if(!low)for(let i=0;i<=6;i++)B.box(G,gd.a+(gd.z-gd.a)*i/6-.04,gd.a+(gd.z-gd.a)*i/6+.04,gd.y0,gd.y1,-.9,-.84,'flr');st();B.box(G,c-3.6,c+3.0,31.3,31.95,0,.28,'flrtb');flutes(G,c-3.5,c-1.75,31.95,33.3,.06,low?4:11);flutes(G,c+1.35,c+2.9,31.95,33.3,.06,low?4:11);gill(G,c-1.45,c+1.1,31.95,33.85)}
  else{st(.95);K.reveal(G,gd,0,.3);glass(B,G,gd.a,gd.z,gd.y0,gd.y1,-.3,2,91,BRZ);K.m(MAT.PLAIN,BRZ);if(!low)for(let i=1;i<4;i++)B.box(G,gd.a+(gd.z-gd.a)*i/4-.03,gd.a+(gd.z-gd.a)*i/4+.03,gd.y0,gd.y1,-.3,-.24,'f');st();B.box(G,c-2.9,c+2.9,32.0,32.45,0,.3,'flrtb');flutes(G,c-2.9,c-1.45,32.45,34.2,.07,low?4:9);flutes(G,c+1.45,c+2.9,32.45,34.2,.07,low?4:9);gill(G,c-1.3,c+1.3,32.45,34.5)}
  // returns and top
  const A=G.at(0,0),Z=G.at(L,0),A1=G.at(0,-9),Z1=G.at(L,-9);st();const f=(P)=>ret(P.map(p=>[p[0],p[1]]),27,61.9);f([A1,A]);f([Z,Z1]);const A2=G.at(.22,-9),Z2=G.at(L-.22,-9),a2=G.at(.22,-2.5),z2=G.at(L-.22,-2.5);for(const P of[[A2,a2],[z2,Z2]])ret(P.map(p=>p.slice(0,2)),61.9,64.1);ret([Z2,A2].map(p=>p.slice(0,2)),60,64.1);K.m(MAT.LEAD,LEAD);K.flat([a2,z2,Z2,A2].map(p=>p.slice(0,2)),64.1);K.flat([A,Z,Z1,A1].map(p=>p.slice(0,2)),61.9)}
function flutes(F,a,z,h0,h1,d,n){const w=(z-a)/n;st(.97);for(let i=0;i<n;i++)B.box(F,a+i*w+.02,a+(i+.62)*w,h0,h1,0,d,low?'f':'flrt')}
// Ariel between two kneeling figures: one naked body with arms flung wide, and great fans of feathers closing the sides
function gill(F,a,z,h0,h1){const W=z-a,H=h1-h0;st(.98);const lim=(x,y,A,B2,r0,r1)=>{const[q,t]=seg(x,y,A,B2);const r=r0+(r1-r0)*t;return q<r?Math.sqrt(1-(q/r)**2)*r/.19:0};const f=(u,v)=>{const x=(u-W/2)/(W/2),y=v/H,X=Math.abs(x);let h=.05;const c=[.52,.72],dx=X-c[0]+.2,dy=y-c[1],r=Math.hypot(dx*.8,dy),t=Math.atan2(dy,dx);if(X>.42&&r<.86&&dx>0){const q=((t*(r>.42?6:5)+9)%1+1)%1;h=Math.max(h,(r>.42?.34:.56)+.3*q)}
      h=Math.max(h,1.0*(x*x/.03+(y-.52)**2/.09<1?Math.sqrt(1-(x*x/.03+(y-.52)**2/.09)):0),lim(x,y,[0,.34],[0,.02],.15,.12)*.9);h=Math.max(h,lim(X,y,[.12,.72],[.5,.84],.055,.05)*2.4,lim(X,y,[.5,.84],[.86,.93],.05,.035)*2.6);const hd=(x*x)/.016+(y-.86)**2/.02;if(hd<1)h=Math.max(h,.55+.5*Math.sqrt(1-hd));const k=(X-.42)**2/.016+(y-.66)**2/.022;if(k<1)h=Math.max(h,.5+.5*Math.sqrt(1-k));h=Math.max(h,lim(X,y,[.5,.5],[.4,.18],.14,.12)*1.0,lim(X,y,[.45,.4],[.1,.14],.06,.05)*2.7,lim(X,y,[.5,.3],[.24,.44],.05,.045)*2.4);const m=Math.min(u,W-u,v,H-v);return Math.min(1,h)*ss(0,.03,m)};
  B.box(F,a-.04,z+.04,h0,h1,0,.1,'flrtb');const k0=B.kind;B.sel(...F.at(a,0).slice(0,2),'hi');carve(F,a,z,h0,h1,.1,.34,f,low?16:64,low?10:44);B.sel(...F.at(a,0).slice(0,2),'hero')}
// ------------------------------------------------------------------ the drum
const WA=k=>249.6-13.2*k,DA=k=>307.6+13.2*k;
function drumSide(e){const A=e<0?[0,1,2].map(WA).reverse():[0,1,2,3,4].map(DA),h=6.6,end=e<0?[207.6,259.4]:[297.6,360+EA],S=[end[0]];for(const a of A){if(a-h>S[S.length-1]+.5)S.push(a-h);S.push(a-3.6,a+3.6)}if(end[1]>S[S.length-1]+.5)S.push(end[1]);else S[S.length-1]=end[1];
  const P=r=>a=>drum(a,r),F=along(P(R1),S,27,50.2,0,.7),L=F.L,ops=[];K.sel(drum(A[1]));for(const a of A){ops.push(F.op(a,1.4,...ROW[1]),F.op(a,1.04,...ROW[2]),F.op(a,1.04,...ROW[3]))}
  B.bake=true;wall(F,0,L,33.5,49.9,ops);
  const gf=A.map(a=>F.op(a,1.62,28.25,31.95,{skip:1}));wall(F,0,L,27,33.3,gf);st();B.box(F,0,L,49.9,50.05,-.5,.05,'ftb');B.bake=false;
  st();B.mould(F,0,L,[[0,33.3],[.1,33.34],[.1,33.46],[0,33.52]],{m0:0,m1:0});fillets(F,0,L,49.55,{m0:0,m1:0});for(const a of A){const o=F.op(a,1.4,...ROW[1]);st();B.box(F,o.a-.04,o.z+.04,o.y0-.28,o.y0,0,.09,'flrtb')}
  // tall ground-floor lights: a small pane over a broad grid, set between plain piers with reeded heads
  for(const o of gf){st(.97);K.reveal(F,o,0,.34);glass(B,F,o.a,o.z,o.y0,o.y1,-.34,2,(K.seed+=37)&255,STEEL);K.m(MAT.PLAIN,STEEL);grid(F,{a:o.a+.03,z:o.z-.03,y0:o.y0,y1:31.32},-.3,4,5,0);B.box(F,o.a,o.z,31.26,31.34,-.34,-.2,'ftb');st();for(const q of[[o.a,o.a+.2],[o.z-.2,o.z]])B.box(F,...q,31.34,31.95,-.34,-.16,'flr')}
  for(let i=0;i<=A.length;i++){const a=i?gf[i-1].z+.12:0,z=i<A.length?gf[i].a-.12:L;if(z-a<.4)continue;if(low)continue;const m=i===0&&e>0?a+.1:a,n=Math.round((z-a)/.085);flutes(F,a,z,31.5,31.95,.035,n)}
  // terrace, railing and the upper drum
  railing(F,0,L,50.05,.85,-.16,.36);K.m(MAT.LEAD,LEAD,.9);const ring=(a,b,y)=>{for(let i=0;i<S.length-1;i++)K.flat([drum(S[i],b),drum(S[i],a),drum(S[i+1],a),drum(S[i+1],b)].map(p=>p),y)};ring(R1-.1,R2-.5,49.95);
  const G=along(P(R2),S,49.9,57.4,0,.7),o2=[];for(const a of A)o2.push(G.op(a,1.03,...ROW[4]),G.op(a,1.03,...ROW[5]));B.bake=true;wall(G,0,G.L,49.9,57.0,o2);st();B.box(G,0,G.L,57.0,57.35,-.5,.05,'ftb');B.bake=false;st();fillets(G,0,G.L,56.75,{m0:0,m1:0});railing(G,0,G.L,57.35,.8,-.16,.36)}
// ------------------------------------------------------------------ entrance bay, clock tower and mast
const C0=3.97;
function entrance(){K.sel(bay(4));const F=K.fr([BL,BR],27,61,.5),L=F.L,c=C0,ops=[];for(const r of[2,3])for(const[x,w]of[[-2.56,.5],[-1.18,.5],[0,1.03],[1.18,.5],[2.56,.5]])ops.push({a:c+x-w/2,z:c+x+w/2,y0:ROW[r][0],y1:ROW[r][1]});for(const r of[4,5])for(const[x,w]of[[-1.18,.5],[0,1.03],[1.18,.5]])ops.push({a:c+x-w/2,z:c+x+w/2,y0:ROW[r][0],y1:ROW[r][1]});
  const T0=1.68,T1=6.26,nc={a:c-.93,z:c+.93,y0:35.4,y1:39.95,skip:1},rc={a:.95,z:L-.95,y0:35.35,y1:40.45,skip:1};
  B.bake=true;wall(F,0,L,33.6,52.75,[...ops.filter(o=>o.y0<52),rc]);st();
  // the recess round the niche, its jambs breaking inward in thin steps
  K.reveal(F,rc,0,.1,'lrt');const ST=[[.95,1.4,-.1],[1.4,1.9,-.18],[1.9,2.45,-.26],[2.45,2.82,-.34]];for(const[a,z,d]of ST){B.panel(F,a,z,35.35,40.45,d);B.panel(F,L-z,L-a,35.35,40.45,d);B.q(F,[z,35.35,d],[z,40.45,d],[z,40.45,d-.08],[z,35.35,d-.08],[1,0,0],'s',[.7,.7,.6,.6]);B.q(F,[L-z,35.35,d],[L-z,40.45,d],[L-z,40.45,d-.08],[L-z,35.35,d-.08],[-1,0,0],'s',[.7,.7,.6,.6])}
  K.wall(F,2.82,L-2.82,35.35,40.45,[nc],-.34);K.reveal(F,nc,-.34,.95,'lrt');B.panel(F,nc.a,nc.z,nc.y0,nc.y1,-1.29,[.55,.55,.35,.35]);
  // top stage
  wall(F,T0-.02,L-T0+.02,52.75,60.6,ops.filter(o=>o.y0>52));st();
  {const sh=(a,z)=>{B.q(F,[a,52.75,0],[z,52.75,0],[z,52.75,-.35],[a,52.75,-.35],[0,1,0],'t')};sh(0,T0);sh(L-T0,L);
    for(const e of[0,1]){const X=(a,z)=>e?[L-z,L-a]:[a,z],bx=(a,z,h0,h1,d,f='flrt')=>B.box(F,...X(a,z),h0,h1,-7,d,f);bx(.32,T0,52.75,53.05,-.12);bx(.46,T0,53.05,53.35,-.2);bx(.56,T0,53.35,57.0,-.3);bx(.9,T0,57.0,57.45,-.45);const g=X(.66,T0-.06);flutes2(F,...g,53.35,56.7,-.3,.1,4);
      // solid shoulders behind, down to the terraces
      bx(.02,.6,49.9,52.75,-.36,e?'r':'l')}}
  // returns of the bay and of the tower
  for(const[s,a,z]of[[0,27,52.75],[L,27,52.75],[T0,52.75,60.6],[L-T0,52.75,60.6]]){const p=F.at(s,0).slice(0,2),q=F.at(s,s===0||s===L?-2.4:-7).slice(0,2);ret(s<L/2?[q,p]:[p,q],a,z)}
  {const P=[F.at(T0,-7),F.at(L-T0,-7)].map(p=>p.slice(0,2));ret([P[1],P[0]],52,60.6);K.m(MAT.LEAD,LEAD);K.flat([F.at(T0,0),F.at(L-T0,0),F.at(L-T0,-7),F.at(T0,-7)].map(p=>p.slice(0,2)),60.6)}B.bake=false;
  st();B.mould(F,T0,L-T0,[[0,60.0],[.04,60.02],[.04,60.25],[-.06,60.27],[-.06,60.6]]);
  clock(F,c);wings(F,c);
  // canopy over the niche on two stepped corbels
  st();B.bake=true;B.box(F,c-2.45,c+2.45,40.62,41.35,0,1.1,'flrtb');B.bake=false;B.box(F,c-2.38,c+2.38,40.5,40.62,0,1.0,'flrb');B.box(F,c-2.3,c+2.3,40.4,40.5,-.5,.9,'flrb');for(const e of[-1,1]){const x=c+e*2.02;B.box(F,x-.3,x+.3,40.1,40.4,-.2,.78,'flrb');B.box(F,x-.24,x+.24,39.8,40.1,-.2,.58,'flrb')}
  if(!low)for(let i=0;i<46;i++)B.box(F,c-2.4+i*.1045,c-2.34+i*.1045,40.62,40.68,1.1,1.13,'ftb');
  // the great splayed lintel, in ledges
  st();B.bake=true;const sp=(a,z,h0,h1,d0,d1,t=.12)=>{B.q(F,[a,h0,d1],[z,h0,d1],[z,h1,d0],[a,h1,d0],[0,.2,.98]);B.box(F,a,z,h0-t,h0,-.5,d1,'flrb');B.q(F,[a,h1,d0],[z,h1,d0],[z,h1,-.5],[a,h1,-.5],[0,1,0],'t',[1,1,.7,.7]);for(const[s,n]of[[a,-1],[z,1]])B.q(F,[s,h0,-.5],[s,h0,d1],[s,h1,d0],[s,h1,-.5],[n,0,0],'s',[.7,.95,.95,.7])};
  sp(-.14,L+.14,35.1,35.38,.1,.14,.2);sp(-.3,L+.3,33.75,34.95,.3,.62,.12);B.bake=false;
  // capital blocks and piers either side of the doorway
  for(const e of[0,1]){const a=e?L-1.08:-.06,z=e?L+.06:1.08;st();B.box(F,a,z,27,31.85,-.6,.12,'flr');B.box(F,a-.06,z+.06,31.85,32.12,-.6,.3,'flrb');B.box(F,a,z,32.12,33.2,-.6,.26,'flr');flutes2(F,a+.05,z-.05,32.12,33.0,.26,.1,low?4:7);B.box(F,a-.07,z+.07,33.2,33.42,-.6,.42,'flrb');B.box(F,a-.16,z+.16,33.42,33.63,-.6,.52,'flrb')}
  const D={a:1.08,z:L-1.08,y0:27,y1:33.15};st(.9);B.box(F,D.a,D.z,33.15,33.63,-1.2,.2,'fb');for(const s of[D.a,D.z]){const n=s===D.a?1:-1;B.q(F,[s,27,.1],[s,27,-1.25],[s,33.15,-1.25],[s,33.15,.1],[n,0,0],'s',[.9,.5,.5,.8])}doors(F,D);
  // globe under the two figures
  {const p=F.at(c-.02,.28);st(1.02);const r=.89,n=low?8:16,pr=[];for(let i=0;i<=n;i++){const t=-PI/2+PI*i/n;pr.push([Math.max(.0001,r*cos(t)),34.83+r*sin(t)])}B.lathe(p[0],p[1],pr,low?14:36);const q=F.at(c,.02),hd=Math.atan2(BN[0],BN[1])/RD;ctx.statues?.push({k:'prospero',fig:1,x:q[0],y:q[1],h:35.66,hd,s:1,look:[[.60,.57,.50,1],[.76,.72,.64,.5],1,110]})}
  mast(-1453.3,937)}
function flutes2(F,a,z,h0,h1,d,x,n){const w=(z-a)/n;for(let i=0;i<n;i++){B.box(F,a+(i+.16)*w,a+(i+.84)*w,h0,h1,d,d+x,low?'f':'flrt')}}
function doors(F,o){const d=-1.2,y=31.45;K.m(MAT.PLAIN,BRZ);glass(B,F,o.a,o.z,y+.12,o.y1,d,2,77,BRZ);K.m(MAT.PLAIN,BRZ);B.box(F,o.a,o.z,y-.2,y+.12,d-.1,d+.14,'ftb');const W=o.z-o.a,nx=9;if(low){for(let i=0;i<=nx;i++)B.box(F,o.a+W*i/nx-.04,o.a+W*i/nx+.04,y,o.y1,d,d+.06,'f')}else{for(let i=0;i<=nx;i++)for(const k of i%2?[0]:[-.07,.07]){const s=Math.max(o.a+.03,Math.min(o.z-.03,o.a+W*i/nx+k));B.box(F,s-.022,s+.022,y+.12,o.y1,d,d+.07,'flr')}for(const k of[.18,.28,.55,.65,.92])B.box(F,o.a,o.z,y+.12+k*1.5,y+.16+k*1.5,d,d+.06,'ftb')}
  const n=3,w=W/n;for(let i=0;i<n;i++){const a=o.a+i*w,z=a+w;K.m(MAT.PLAIN,BRZ,1.15);B.box(F,a,a+.16,27,y-.2,d-.1,d+.12,'flr');B.box(F,z-.16,z,27,y-.2,d-.1,d+.12,'flr');K.m(MAT.PLAIN,BRZ);B.panel(F,a+.16,z-.16,27,y-.2,d-.04);B.box(F,(a+z)/2-.03,(a+z)/2+.03,27,y-.2,d-.04,d+.03,'flr');if(!low)for(const k of[0,1]){const x0=k?(a+z)/2+.06:a+.2,x1=k?z-.2:(a+z)/2-.06;for(let j=0;j<4;j++){const y0=28+j*.8,m=(x0+x1)/2;for(const t of[0,.16]){K.bar(F,[x0,y0+t],[m,y0+.5+t],.05,d+.01,.03);K.bar(F,[m,y0+.5+t],[x1,y0+t],.05,d+.01,.03)}}}}
  K.m(MAT.GRANITE,[150,148,142]);B.box(F,o.a,o.z,27,27.78,-1.3,.15,'ft')}
function clock(F,c){const P=1.19,y0=57.75,y1=59.6,yc=(y0+y1)/2,a=P-.02,b=(y1-y0)/2-.02;K.sel(bay(4,1));st();for(const[s,t,h0,h1]of[[-1.62,-P,57.45,59.95],[P,1.62,57.45,59.95],[-P,P,59.6,59.95],[-P,P,57.45,57.75]])B.box(F,c+s,c+t,h0,h1,0,.2,'flrtb');B.box(F,c-1.7,c+1.7,57.2,57.45,0,.34,'flrtb');B.box(F,c-1.35,c+1.35,57.0,57.2,0,.22,'flrb');
  for(const e of[-1,1]){const s=c+e*1.86,n=low?5:10;for(let i=0;i<n;i++){const h=57.5+i*2.35/n;B.box(F,s-.15,s+.15,h,h+1.35/n,0,.14,'flrtb')}}
  K.m(MAT.PLAIN,[34,38,48]);B.panel(F,c-P,c+P,y0,y1,.03);const n=low?24:48,el=(t,k,d)=>[c+a*k*cos(t),yc+b*k*sin(t),d],ring=(k0,k1,d,f)=>{for(let i=0;i<n;i++){const t=i*2*PI/n,u=(i+1)*2*PI/n;f();B.q(F,el(t,k0,d),el(u,k0,d),el(u,k1,d),el(t,k1,d),[0,0,1])}};
  const wh=()=>{K.m(MAT.PLAIN,[232,233,226])},bk=()=>K.m(MAT.PLAIN,[30,34,46]);B.emis=0;ring(0,.965,.05,wh);ring(.965,1,.06,bk);ring(.70,.735,.06,bk);ring(.40,.44,.06,bk);for(let i=0;i<12;i++){const t=i*PI/6,w=.02,q=(k,o)=>[c+a*k*cos(t)-o*sin(t),yc+b*k*sin(t)+o*cos(t),.062];bk();B.q(F,q(.44,-w),q(.7,-w),q(.7,w),q(.44,w),[0,0,1]);B.flag=12;B.c=GILT;const g=(k,o)=>{const p=q(k,o);p[2]=.066;return p};for(const o of i%3?[0]:[-.045,.045])B.q(F,g(.76,o-.018),g(.93,o-.018),g(.93,o+.018),g(.76,o+.018),[0,0,1]);B.flag=0}
  if(!low)for(const e of[-1,1])for(const f of[-1,1]){K.m(MAT.PLAIN,[176,178,176]);for(let i=0;i<4;i++){const x=c+e*(P-.07-i*.09),y=yc+f*(b-.06-(3-i)*.05);K.bar(F,[x,yc+f*(b-.02)],[c+e*(P-.03),y],.018,.05,0)}}
  // ten to two: gilded hands
  B.flag=12;B.m=MAT.PLAIN;B.c=GILT;const hand=(t,l,w)=>{const u=[a*cos(t),b*sin(t)],L=Math.hypot(...u),v=[-u[1]/L*w,u[0]/L*w],m=(k,o)=>[c+u[0]*k+v[0]*o,yc+u[1]*k+v[1]*o,.09];B.q(F,m(-.18,-.5),m(l*.7,-1),m(l,0),m(l*.7,1),[0,0,1]);B.q(F,m(-.18,-.5),m(-.18,.5),m(l*.7,1),m(l*.7,1),[0,0,1])};hand(62*RD,.62,.055);hand(150*RD,.88,.04);B.flag=0;ctx.glow?.push([...F.at(c,.9).slice(0,2),yc,.5]);K.sel(bay(4))}
function wings(F,c){st();const y=56.45;B.box(F,c-.3,c+.3,55.85,55.98,0,.34,'flrtb');B.box(F,c-.3,c+.3,56.95,57.07,0,.34,'flrtb');for(const e of[-1,1])B.box(F,c+e*.25-.05,c+e*.25+.05,55.98,56.95,0,.3,'flr');const p=F.at(c,.14);st(1.03);B.lathe(p[0],p[1],[[.19,55.98],[.2,56.12],[.12,56.36],[.05,56.47],[.12,56.58],[.2,56.82],[.19,56.95]],low?6:12);st();
  for(const e of[-1,1]){const S=x=>c+e*x;for(let i=0;i<5;i++){const h=56.02+i*.19,x1=1.75+i*.16;K.bar(F,[S(.95),h],[S(x1),h+.1+i*.05],.13,.16+.03*i,.1);K.bar(F,[S(.62),h+.03],[S(1.12),h-.02],.15,.24+.02*i,.12)}for(let j=0;j<3;j++)K.bar(F,[S(.36+j*.14),56.2+.05*j],[S(.36+j*.14),56.85-.03*j],.12,.3-.03*j,.1)}}
function mast(x,y){const H=60.6,T=72.2,W=[[60.6,.85],[61.8,.66],[63,.53],[65,.42],[68,.33],[70.6,.26],[T,.22]],w=h=>{let i=0;while(i<W.length-2&&h>W[i+1][0])i++;const t=(h-W[i][0])/(W[i+1][0]-W[i][0]);return W[i][1]+(W[i+1][1]-W[i][1])*t},rot=Math.atan2(BU[1],BU[0]),C=(i,h)=>{const r=w(h)*Math.SQRT2,a=rot+PI/4+i*PI/2;return[x+r*cos(a),y+r*sin(a),h]};K.sel([x,y]);K.m(MAT.PLAIN,[226,228,226]);const lv=[H];while(lv[lv.length-1]<T-.9)lv.push(lv[lv.length-1]+Math.max(.62,w(lv[lv.length-1])*1.55));lv[lv.length-1]=T;
  for(let i=0;i<4;i++){for(let k=0;k<(low?W.length-1:W.length-1);k++)K.rod(C(i,W[k][0]),C(i,W[k+1][0]),low?.16:.13);for(let k=0;k<lv.length-1;k++){K.rod(C(i,lv[k]),C((i+1)%4,lv[k+1]),.07,{tri:low});if(!low){K.rod(C((i+1)%4,lv[k]),C(i,lv[k+1]),.07);K.rod(C(i,lv[k+1]),C((i+1)%4,lv[k+1]),.06)}}}
  K.m(MAT.PLAIN,[150,154,152]);const q=.4*Math.SQRT2,P=[0,1,2,3].map(i=>[x+q*cos(rot+PI/4+i*PI/2),y+q*sin(rot+PI/4+i*PI/2)]);K.block(P,T,T+.16);K.m(MAT.PLAIN,[120,122,120]);K.flat(P,T,-1)}
// ------------------------------------------------------------------ piazza side and roofs of the 1932 building
function east(){ // four windows, a buttress, nineteen windows, a buttress and one more, in three storeys over the ground floor
  const[a,b]=EW,F=K.fr([a,b],27,50.1,.8),L=F.L,pt=(L-7.5)/21.6,ops=[],cs=[];K.sel(lerp(a,b,.5));for(let k=0;k<4;k++)cs.push(1.3+k*pt);const p1=1.3+3*pt+1.75,b0=p1+1.9;for(let k=0;k<19;k++)cs.push(b0+k*pt);const p2=b0+18*pt+1.7;cs.push(p2+1.75);
  for(const c of cs)for(let r=1;r<4;r++)ops.push({a:c-.49,z:c+.49,y0:ROW[r][0],y1:ROW[r][1]});
  const gf=[],two=(c)=>{gf.push({a:c-.3,z:c+.3,y0:28.9,y1:30.5},{a:c-.3,z:c+.3,y0:31,y1:32.4})};for(const c of[2.2,3.3,4.4,5.5])two(c);const q=b0-.3;two(q);two(q+1.5);for(let k=1;k<7;k++)gf.push({a:q+1.5+k*1.62-.33,z:q+1.5+k*1.62+.33,y0:31,y1:32.4});const q2=q+15.6;for(let k=0;k<7;k++)gf.push({a:q2+k*1.45-.33,z:q2+k*1.45+.33,y0:31,y1:32.4});
  const dr=[[q+2.5,q+11.4],[q2-.6,q2+8.9]].map(([a,z])=>({a,z,y0:27,y1:30.5,skip:1})),dd={a:q+13,z:q+14.1,y0:27,y1:30.2,skip:1};
  B.bake=true;wall(F,0,L,27,33.3,[...gf,...dr,dd]);wall(F,0,L,33.3,49.9,ops);st();B.box(F,0,L,49.9,50.05,-.5,.05,'ftb');for(const p of[p1,p2])B.box(F,p-.5,p+.5,27,49.4,0,.38,'flrt');B.bake=false;for(const p of[p1,p2]){B.box(F,p-.4,p+.4,49.4,49.75,0,.25,'flrt');B.box(F,p-.58,p+.58,32.2,32.6,0,.46,'flrtb');B.box(F,p-.54,p+.54,31.9,32.2,0,.42,'flrb')}
  st();fillets(F,0,L,49.55,{m0:0,m1:0});
  // the door with a carved group over it: Ariel piping, children dancing round him
  st();B.box(F,q+12.2,q+12.75,27,33,0,.16,'flrt');B.box(F,q+14.3,q+14.85,27,33,0,.16,'flrt');B.box(F,q+12.1,q+14.95,33,33.3,0,.24,'flrtb');st(.95);K.reveal(F,dd,0,.4,'lrt');K.m(MAT.PLAIN,BRZ);B.panel(F,dd.a,dd.z,27,30.2,-.4);piper(F,q+12.85,q+14.2,30.65,32.95);
  for(const o of dr){st(.9);K.reveal(F,o,0,.5,'lrt');const m=8,w=(o.z-o.a)/m;for(let i=0;i<m;i++){glass(B,F,o.a+w*i,o.a+w*(i+1),o.y0,o.y1-.3,-.36,2,(K.seed+=37)&255,DARK);K.m(MAT.PLAIN,DARK);B.box(F,o.a+w*i-.045,o.a+w*i+.045,o.y0,o.y1,-.36,-.26,'flr')}K.m(MAT.PLAIN,DARK);for(const s of[o.a+.14,(o.a+o.z)/2,o.z-.14])B.box(F,s-.14,s+.14,o.y0,o.y1,-.4,.34,'flr');B.box(F,o.a,o.z,o.y1-.34,o.y1,-.4,.34,'ftb')}
  // glass canopies on steel fins, with lamps hung under them
  const can=(s0,s1,n)=>{const y=33.1,D=2.9;for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;K.m(MAT.PLAIN,[158,160,156]);B.q(F,[s-.06,y+.45,0],[s-.06,y,0],[s-.06,y+.2,D],[s-.06,y+.38,D],[-1,0,0],'s');B.q(F,[s+.06,y,0],[s+.06,y+.45,0],[s+.06,y+.38,D],[s+.06,y+.2,D],[1,0,0],'s');B.q(F,[s-.06,y,0],[s+.06,y,0],[s+.06,y+.2,D],[s-.06,y+.2,D],[0,-1,.1],'t');B.q(F,[s-.06,y+.2,D],[s+.06,y+.2,D],[s+.06,y+.38,D],[s-.06,y+.38,D],[0,0,1]);if(i<n){const g=(s1-s0)/n;K.m(MAT.PLAIN,[140,166,162]);B.box(F,s+.07,s+g-.07,y+.44,y+.47,.1,D+.3,'flrtb');if(!low||i%2){const p=F.at(s+g/2,D*.66);K.m(MAT.PLAIN,[190,190,184]);B.lathe(p[0],p[1],[[.0001,y-.35],[.19,y-.35],[.19,y+.1],[.08,y+.13],[.08,y+.44]],low?6:10);K.m(MAT.PLAIN,[255,236,200]);B.emis=150;B.lathe(p[0],p[1],[[.0001,y-.36],[.15,y-.36]],8);B.emis=0;if(i%3===1)ctx.glow?.push([p[0],p[1],y-.6,.7])}}}};K.sel(lerp(a,b,.5));can(q+.6,q+12,8);can(q2-.8,q2+9.6,9)}
function piper(F,a,z,h0,h1){const W=z-a,H=h1-h0,lim=(x,y,P,Q,r)=>{const[q]=seg(x,y,P,Q);return q<r?Math.sqrt(1-(q/r)**2):0};const f=(u,v)=>{const x=u/W,y=v/H;let h=.05;const fig=(cx,s,k,L)=>{const X=(x-cx)*k/s,Y=y/s;h=Math.max(h,L*.95*lim(X,Y,[0,.5],[.02,.68],.1),L*.9*lim(X,Y,[-.04,.46],[-.1,.26],.06),L*.8*lim(X,Y,[-.1,.26],[-.02,.05],.045),L*lim(X,Y,[.05,.46],[.1,.24],.06),L*.85*lim(X,Y,[.1,.24],[.06,.03],.045),L*.95*lim(X,Y,[.1,.7],[.26,.78],.035),L*.95*lim(X,Y,[-.08,.68],[-.24,.6],.035),L*lim(X,Y,[.0,.86],[.01,.87],.072))};fig(.5,1,1.0,1);fig(.2,.7,1.1,.75);fig(.8,.7,-1.1,.75);const m=Math.min(u,W-u,v,H-v);return h*ss(0,.03,m)};st(.98);K.sel(F.at(a,0),'hi');carve(F,a,z,h0,h1,.02,.2,f,low?12:44,low?18:64);K.sel(F.at(a,0))}
function roofs(){ // slate slope over the piazza side, flat roofs, plant
  const[a,b]=EW,N=[cos(EA*RD),sin(EA*RD)],U=[-N[1],N[0]],L=dist(a,b),off=(p,d)=>[p[0]-N[0]*d,p[1]-N[1]*d],h0=49.95,h1=62.6,D=6.2;K.sel(lerp(a,b,.5));B.bake=true;K.m(MAT.SLATE,SLATE);const A=off(a,.9),Z=off(b,.9),A1=off(a,D),Z1=off(b,D);
  const m=6;for(let i=0;i<m;i++){const p=lerp(A,Z,i/m),q=lerp(A,Z,(i+1)/m),r=lerp(A1,Z1,(i+1)/m),s=lerp(A1,Z1,i/m);K.face([[...p,h0],[...q,h0],[...r,h1],[...s,h1]],[N[0],N[1],.5])}K.m(MAT.LEAD,LEAD);K.flat([a,b,Z,A],h0);
  // gable end of the slope towards the drum terrace, stone, with the tall fin and the plant beside it
  st();const c=off(a,13);K.face([[...A,h0],[...A1,h1],[...A1,h0]],[-U[0],-U[1],0]);ret([c,A1],h0,h1);
  const W=s=>{const p=along(west,[s-.1,s+.1],null,0,-1.7).at(.1,0);return p},inn=s=>{const p=west(s),q=west(s+.1),l=dist(p,q);return[p[0]-(q[1]-p[1])/l*1.8,p[1]+(q[0]-p[0])/l*1.8]};
  K.m(MAT.LEAD,LEAD);const P=[];for(let s=-34;s<=26;s+=6)P.push(inn(s));K.flat([...P,inn(26),c,A1,Z1],62.58);
  // link behind the clock tower, over the second terrace
  const hw=[drum(207,9.3),drum(262,6.0)];B.bake=true;{const F=K.fr(hw,57,65.3,.8),M=F.L,o=[];for(const k of[.16,.35,.54])o.push({a:M*k-.55,z:M*k+.55,y0:58.3,y1:59.8},{a:M*k-.55,z:M*k+.55,y0:61.9,y1:63.4});wall(F,0,M,57,65.3,o);st();B.box(F,0,M,65.05,65.3,-.3,.06,'ftb');const q=[drum(262,6),drum(100,1)],R=[...hw,drum(90,2),inn(26)];ret([hw[1],drum(90,2)],57,65.3);ret([inn(26),hw[0]],57,65.3);ret([drum(90,2),inn(26)],60,65.3);K.m(MAT.LEAD,LEAD);K.flat(R,65.3)}B.bake=false;
  K.m(MAT.LEAD,LEAD,.9);const T=[];for(let t=208;t<=378;t+=10)T.push(drum(Math.min(t,378),R2-.3));K.flat([...T,c,drum(150,10)],57.02);
  // terrace plant on the east: dark louvred box and the stone flue
  K.m(MAT.PLAIN,[62,68,74]);const d0=drum(318,7.6),d1=drum(352,7.4),d2=drum(20,4),d3=drum(290,3);K.block([d3,d0,d1,d2],57,61.2);if(!low){const F=K.bare([d0,d1]);K.m(MAT.PLAIN,[90,98,104]);for(let i=0;i<9;i++)B.box(F,-.3,F.L+.3,57.5+i*.33,57.62+i*.33,0,.16,'ftb')}st();const s0=drum(352,9.2),s1=drum(355.5,9.2),s2=drum(357.8,5.6),s3=drum(352,5.5);K.block([s0,s1,s2,s3],56.9,64.2)}
// the leaning glass screens that shelter the slate slope, on their steel frames
function screens(){const[a,b]=EW,N=[cos(EA*RD),sin(EA*RD)],L=dist(a,b),n=low?12:24,at=(s,d,h)=>{const p=lerp(a,b,s/L);return[p[0]+N[0]*d,p[1]+N[1]*d,h]};K.sel(lerp(a,b,.5));const S0=2.2,g=(L-S0)/n,lo=50.9,hi=63.2,d0=1.15,d1=-3.5,M=t=>[d0+(d1-d0)*t,lo+(hi-lo)*t];
  for(let i=0;i<n;i++){const s=S0+i*g,z=s+g*.985,top=i%6<2?1:i%6<4?.93:1.05;for(const[t0,t1,o]of[[0,.3,1],[.3,.42,i%5===2?0:1],[.42,.72,1],[.72,top,1]]){const[p,h]=M(t0+.004),[q,k]=M(t1-.004),P=[at(s,p,h),at(z,p,h),at(z,q,k),at(s,q,k)];if(!o)continue;K.m(MAT.PLAIN,[158,184,180],.94+.1*((i*7%5)/5));B.emis=12;K.face(P,[N[0],N[1],.4]);B.emis=0;K.m(MAT.PLAIN,[128,150,148]);K.face(P.map(v=>[v[0]-N[0]*.03,v[1]-N[1]*.03,v[2]-.01]),[-N[0],-N[1],-.4])}}
  const m=low?6:12,G=(L-S0)/m;for(let i=0;i<=m;i++){const s=S0+i*G;K.m(MAT.PLAIN,[74,80,82]);const[p,h]=M(0),[q,k]=M(1);K.rod(at(s,p-.14,h),at(s,q-.14,k),.11);for(const t of low?[.4]:[.04,.42,.8]){const[d,y]=M(t);K.rod(at(s,d-.14,y),at(s,-.9-5.3*Math.max(0,(y-51))/12.6,y-.1),.08)}}if(!low)for(const t of[0,.3,.42,.72,.98]){const[d,y]=M(t);K.rod(at(S0,d-.1,y),at(L,d-.1,y),.06)}}
// ------------------------------------------------------------------
// draw f() in the old units and set every point, and every baked wall, on the survey
function fitted(f){const v=B.v,sel=B.sel,n=B.rects.length,g=ctx.glow?.length||0,t=ctx.statues?.length||0,c=cos(FIT.f),s=sin(FIT.f);B.v=(x,y,h,a,b,...r)=>{const p=fit(x,y);return v.call(B,p[0],p[1],fitH(h),c*a-s*b,s*a+c*b,...r)};B.sel=(x,y,k)=>sel.call(B,...fit(x,y),k);f();B.v=v;B.sel=sel;
  for(const R of B.rects.slice(n)){if(R.pts)R.pts=R.pts.map(p=>fit(p[0],p[1]));R.y0=fitH(R.y0);R.L*=FIT.k;R.H*=FIT.k}for(const q of(ctx.glow||[]).slice(g)){const p=fit(q[0],q[1]);q[0]=p[0];q[1]=p[1];q[2]=fitH(q[2])}for(const q of(ctx.statues||[]).slice(t)){const p=fit(q.x,q.y);q.x=p[0];q.y=p[1];q.h=fitH(q.h);q.hd-=FIT.f/RD}}
const NUM=[25812,32253,32254];
// the paved ground of the piazza, out to its line of bollards
const PAVE=[[-1454.9,984.3],[-1456.9,992],[-1453.6,1000.5],[-1446,1001.8],[-1439.4,997.4],[-1435.8,989],[-1432.2,980.6],[-1427.9,979],[-1421.4,959.4],[-1425.9,957.8],[-1424.2,954.2],[-1422.6,952.6],[-1428,947.6],[-1432.2,943.6],[-1438.6,937.4],[-1445.1,931.4],[-1448.6,929.6],[-1454.4,928.2],[-1460.8,929.6],[-1467.2,935.4],[-1472.2,943.4],[-1476,951],[-1470,946.3],[-1463.6,937.6],[-1457,934.6],[-1449,935.3],[-1445.2,939.4],[-1444.2,946.5]];
const inP=(x,y,P)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])k=!k}return k};
const BOL=[[-1428.6,948.4],[-1432.6,944.4],[-1438.9,938.3],[-1445.3,932.3],[-1448.7,930.5],[-1454.4,929.1],[-1460.4,930.5],[-1466.6,936.1],[-1471.5,944]],BOLS=(()=>{const o=[];for(let i=0;i<BOL.length-1;i++){const n=Math.round(dist(BOL[i],BOL[i+1])/2.15)||1;for(let k=0;k<n;k++)o.push(lerp(BOL[i],BOL[i+1],k/n))}return o})();
export function plan(c){const D=c.D;for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='bbc';const inn=(x,y)=>inP(x,y,PAVE);if(D.pt?.tree){const k=D.pt.tree.map(t=>!inn(t[0],t[1]));if(D.th)D.th=D.th.filter((_,i)=>k[i]!==false);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const k of['lamp','bench','car','bin','cab','bike'])if(c.inst?.[k])c.inst[k]=c.inst[k].filter(q=>!inn(q[0],q[1]));if(D.fence)D.fence=D.fence.filter(f=>!f[1].some(p=>inn(p[0],p[1])))}
// grey granite flags, inlaid with the lines of a map of the world and set with small lights
function piazza(){const g=low?4:2,up=.03,x0=-1478,y0=928;K.sel([-1444,962]);const H=(x,y)=>ctx.GH(x,y)+up,id=new Map();K.m(MAT.GRANITE,[132,133,134]);const V=(x,y)=>{const k=x.toFixed(2)+'_'+y.toFixed(2);if(!id.has(k))id.set(k,B.v(x,y,H(x,y),0,0,1,x,y,1/2048,1/2048,1));return id.get(k)};
  for(let i=0;i<60/g;i++)for(let j=0;j<74/g;j++){const a=x0+i*g,b=y0+j*g,C=[[a,b],[a+g,b],[a+g,b+g],[a,b+g]],n=C.filter(p=>inP(p[0],p[1],PAVE)).length;if(n===4){const q=C.map(p=>V(...p));B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}else{const P=clip(a,b,g);if(P.length>2){const q=P.map(p=>V(...p));for(let k=1;k<q.length-1;k++)B.tri(q[0],q[k],q[k+1])}}}
  const strip=(P,w,c)=>{K.m(MAT.PLAIN,c);for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]];if(!inP(a[0],a[1],PAVE)||!inP(b[0],b[1],PAVE))continue;const l=dist(a,b),n=[-(b[1]-a[1])/l*w/2,(b[0]-a[0])/l*w/2],h=p=>H(p[0],p[1])+.006;K.face([[a[0]-n[0],a[1]-n[1],h(a)],[b[0]-n[0],b[1]-n[1],h(b)],[b[0]+n[0],b[1]+n[1],h(b)],[a[0]+n[0],a[1]+n[1],h(a)]],[0,0,1])}};
  const C=[-1446,1016],ry=(t,r)=>[C[0]+r*sin(t),C[1]-r*cos(t)];for(let k=-6;k<=7;k++){const t=.02+k*.052+.1,P=[];for(let r=18;r<90;r+=low?6:2)P.push(ry(t+.0006*(r-50)*Math.sign(k||1)*.3,r));strip(P,k%3?.035:.14,k%3?[92,94,96]:[40,42,44]);if(k%3)for(let r=19;r<82;r+=low?7:1.2){const p=ry(t+.0006*(r-50)*Math.sign(k||1)*.3,r);if(!inP(p[0],p[1],PAVE))continue;const h=H(p[0],p[1])+.012,w=.05;K.m(MAT.PLAIN,[236,240,240]);B.emis=200;K.face([[p[0]-w,p[1]-w,h],[p[0]+w,p[1]-w,h],[p[0]+w,p[1]+w,h],[p[0]-w,p[1]+w,h]],[0,0,1]);B.emis=0}}
  for(let r=22;r<88;r+=8){const P=[];for(let t=-.5;t<.62;t+=low?.14:.05)P.push(ry(t,r+2*sin(t*3)));strip(P,.035,[92,94,96])}
  // bollards and planters
  const n=low?5:8;for(const[x,y]of BOLS){const h=ctx.GH(x,y);K.sel([x,y],'hi');K.m(MAT.PLAIN,[24,25,27]);B.lathe(x,y,[[.15,h-.05],[.14,h+.12],[.12,h+.86],[.14,h+.88],[.13,h+.94],[.0001,h+1.04]],n);if(y<944&&x>-1450&&!low){K.m(MAT.PLAIN,[214,170,40]);B.lathe(x,y,[[.131,h+.66],[.13,h+.72]],n)}ctx.colliders.push([x,y,.16])}
  for(const[x,y,a]of[[-1459.6,931.9,.35],[-1445.9,934.1,-.55]]){const h=ctx.GH(x,y),u=[cos(a),sin(a)],P=[[-1.3,-.75],[1.3,-.75],[1.3,.75],[-1.3,.75]].map(([i,j])=>[x+u[0]*i-u[1]*j,y+u[1]*i+u[0]*j]);K.sel([x,y]);K.m(MAT.GRANITE,[176,172,164]);K.block(P,h-.1,h+.85);K.m(MAT.GRASS,[62,84,40]);for(let i=0;i<(low?10:34);i++){const r=(i*.618)%1,s=(i*.382+.13)%1,px=x+u[0]*(r-.5)*2.3-u[1]*(s-.5)*1.2,py=y+u[1]*(r-.5)*2.3+u[0]*(s-.5)*1.2,w=.34,z=h+.95+((i*7)%5)*.13;for(let k=0;k<3;k++){const t=i*1.7+k*2.1;K.m(MAT.PLAIN,[58+((i*11)%20),88+((i*5)%24),38]);const e=[cos(t)*w,sin(t)*w];K.face([[px,py,z-.15],[px+e[0]-e[1]*.5,py+e[1]+e[0]*.5,z+.16],[px+e[0]*1.3,py+e[1]*1.3,z+.05],[px+e[0]+e[1]*.5,py+e[1]-e[0]*.5,z+.16]],[0,0,1])}}ctx.colliders.push([x,y,1.1])}}
function clip(a,b,g){ // a grid square cut by the edge of the paving (coarse: corners plus crossings)
  const C=[[a,b],[a+g,b],[a+g,b+g],[a,b+g]],o=[];for(let i=0;i<4;i++){const p=C[i],q=C[(i+1)%4],I=inP(p[0],p[1],PAVE),J=inP(q[0],q[1],PAVE);if(I)o.push(p);if(I!==J){let s=0,e=1;for(let k=0;k<9;k++){const m=(s+e)/2,r=lerp(p,q,m);if(inP(r[0],r[1],PAVE)===I)s=m;else e=m}o.push(lerp(p,q,s))}}return o}
export function build(c){ctx=c;B=c.B;low=!!B.low;B.R=null;B.flag=0;B.ao=1;K=new Kit(c);fitted(()=>{westFront();pylon(-1);pylon(1);drumSide(-1);drumSide(1);entrance();east();roofs();screens()});modern({ctx,K,B,low});piazza();B.bake=false}
