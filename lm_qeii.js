// Queen Elizabeth II Centre, Broad Sanctuary (Powell Moya & Partners, 1981-86). South front measured from five street photos with solved cameras (Mapillary, CC BY-SA 4.0): fins every 9.60 m, levels good to about 0.3 m.
// Other sides follow the same levels; their lower floors are only glimpsed.
// Local axes: u runs east along Broad Sanctuary, v runs north; the origin is the south-west corner. Heights are metres above sea level.
import{kit}from'./lm_mch_kit.js?v=dd270d3e';
import{glass,sign}from'./facade.js?v=dd270d3e';
const O=[-473.76,-1062.65],NUM=[23365,23366];
const CONC=[196,191,180],WHITE=[226,226,220],LEADC=[132,138,144],LEADD=[108,105,97],DARK=[30,33,36],FR=[54,58,62],STEEL=[150,153,154];
const Z={g:3.2,b2:8.4,t2:10.1,b3:12.3,t3:13.85,sof:16.65,sill:17.25,g3:19.3,l3:21.9,ea:22.5,rt:24.5,g5:26.2,s5:27.05,p5:28.15,g6:29.4,eu:30.0,ru:32.0,pl:35.1,pt:36.2};
// outlines, anticlockwise from the south-west corner
const LOW=[[0,0],[57.45,0],[57.9,16.8],[58.55,50.1],[47,60.4],[-2.35,60.4],[-2.3,32.2],[3.1,32.2],[3.2,25.4],[.05,25.4]];
const UP=[[4.54,5.2],[14.14,5.2],[14.14,6.2],[23.73,6.2],[23.73,5.2],[33.33,5.2],[33.33,6.2],[42.92,6.2],[42.92,5.2],[52.52,5.2],[52.52,23.5],[48.7,23.5],[45,50.5],[36.6,60.1],[.25,60.1],[.25,25.5],[4.54,25.5]];
const PLANT=[[10,12],[20.3,12],[20.3,27.6],[34,27.6],[34,12],[45.5,12],[45.5,24],[43,28.6],[40,48],[33.5,55.2],[5,55.2],[5,30.4],[10,30.4]];
const GRID=[4.54,14.14,23.73,33.33,42.92,52.52];
let K,B,low,ctx,seed=1;
const co=(k=1)=>K.mt(K.MAT.CONCRETE,CONC,k),wh=(k=1)=>K.mt(K.MAT.PLAIN,WHITE,k),le=(k=1)=>K.mt(K.MAT.LEAD,LEADC,k),ld=(k=1)=>K.mt(K.MAT.PLAIN,LEADD,k),dk=(k=1)=>K.mt(K.MAT.PLAIN,DARK,k);
// a strip of dark glass with slim uprights
function ribbon(F,a,z,h0,h1,d,w=1.45,t=3){const n=Math.max(1,Math.round((z-a)/(low?w*3:w))),p=(z-a)/n;for(let i=0;i<n;i++)glass(B,F,a+i*p,a+(i+1)*p,h0,h1,d,t,(seed+=29)&255,FR);if(!low){K.mt(K.MAT.PLAIN,FR);for(let i=1;i<n;i++)B.box(F,a+i*p-.03,a+i*p+.03,h0,h1,d,d+.07,'flr')}}
// white horizontal sun blades in front of a dark wall
function blades(F,a,z,h0,h1,d,n){dk(.9);K.wall(F,a,z,h0,h1,d-.32);const m=low?Math.ceil(n/2):n,p=(h1-h0)/m,t=low?p*.5:.13;wh();for(let i=0;i<m;i++){const y=h0+(i+.5)*p;K.bx(F,a,z,y-t/2,y+t/2,d-.3,d+.02,'ftb')}}
// lead roof rising from an eaves gutter: profile runs inwards; standing seams every so often
function leadRoof(F,d,r,h0,h1,ax,zx){K.bake(true,()=>{le(.9);K.mould(F,[[-.4,h0-.5],[d,h0-.5],[d,h0]]);le(1.06);K.mould(F,[[d,h0],[-r,h1]]);});
  if(!low){le(.86);const n=Math.round(F.L/.95),l=Math.hypot(d+r,h1-h0);for(let i=1;i<n;i++){const s=F.L*i/n;const lim=Math.min(1,...[[F.k0,s],[F.k1,F.L-s]].map(([k,x])=>k>.05?(x/k+d)/(r+d):1));if(lim<.1)continue;const e=-(r+d)*lim+d,y=h0+(h1-h0)*lim;B.q(F,[s-.025,h0+.07,d],[s+.025,h0+.07,d],[s+.025,y+.07,e],[s-.025,y+.07,e],[0,(r+d)/l,(h1-h0)/l],'t');}}}
// the storey that oversails: concrete edge beam, ribbon of glass, blades, gutter
function overSail(F,cols,o={}){const L=F.L;K.at2(F);K.bake(true,()=>{co();K.bx(F,0,L,Z.sof,Z.sill,-1.6,.12,'ftb');dk(.7);K.wall(F,0,L,Z.sill,Z.ea,-.62)});
  const X=[0,...cols,L].filter((v,i,a)=>!i||v-a[i-1]>.5);for(let i=0;i<X.length-1;i++){const a=X[i]+(i?.17:.05),z=X[i+1]-(i<X.length-2?.17:.05);ribbon(F,a,z,Z.sill,Z.g3,-.22,2.2);blades(F,a,z,Z.g3,Z.l3,.06,8)}
  co(1.04);for(const s of cols){B.box(F,s-.2,s+.2,Z.sof-.35,Z.ea+(o.fin?1.75:.1),-.4,.3,'flrt');if(o.fin)K.bake(true,()=>{const g=F.R;B.box(F,s-.2,s+.2,Z.ea-.3,Z.ea+1.75,-4.9,-.4,'lrt')})}le(.95);K.bx(F,0,L,Z.l3,Z.ea-.4,-.5,.02,'fb')}
// lower floors under the overhang: glass set back behind round-edged columns, with lead-clad floors pushed forward of it.
// P: pieces {a,z,l,d}: l = which floor the solid lead band belongs to, d = its face; glass stands on top of each band up to the next floor
function under(F,cols,P,o={}){const L=F.L,D=o.D??2.2,a0=o.a??D,z0=L-(o.z??D),c=.45,cd=o.cd??-D+.95;K.at2(F);
  K.bake(true,()=>{co(.95);B.q(F,[0,Z.sof,-Math.max(D,o.S||0)-.3],[L,Z.sof,-Math.max(D,o.S||0)-.3],[L,Z.sof,.12],[0,Z.sof,.12],[0,-1,0],'t',[.4,.4,.8,.8]);ld(.55);B.panel(F,a0,z0,Z.b2,Z.t2,-D);B.panel(F,a0,z0,Z.b3,Z.t3,-D);co();for(const s of cols)B.box(F,s-c,s+c,Z.g,Z.sof,cd-.85,cd,'flr')});
  ribbon(F,a0,z0,Z.g,Z.b2,-D-.05,1.5,5);ribbon(F,a0,z0,Z.t2,Z.b3,-D-.05,1.5,3);ribbon(F,a0,z0,Z.t3,Z.sof,-D-.05,1.5,3);
  for(const p of P)band(F,p,D)}
function band(F,p,D){const h0=p.l===3?Z.b3:Z.b2,h1=p.l===3?Z.t3:Z.t2,top=p.l===3?Z.sof:Z.b3,{a,z,d}=p;K.bake(true,()=>{ld();B.box(F,a,z,h0,h1,-D,d,'flrtb');if(!p.open){dk(1.2);B.box(F,a+.06,z-.06,h1,top,-D,d-.34,'lr')}});
  if(!low){ld(.84);const n=Math.round((z-a)/.75);for(let i=0;i<=n;i++){const s=a+.02+(z-a-.04)*i/n;B.box(F,s-.022,s+.022,h0,h1,d,d+.05,'flr')}ld(1.1);B.box(F,a-.03,z+.03,h1-.02,h1+.07,d-.3,d+.06,'flrtb')}if(!p.open)ribbon(F,a+.06,z-.06,h1+.05,top,d-.32,1.15,3)}
// white posts and blades of the glazed bay over the entrance
function glassBay(F,a,z,h0,h1,d,D){dk(.9);K.bake(true,()=>B.box(F,a,z,h0,h1,-D,d-.05,'lrtb'));K.mt(K.MAT.PLAIN,STEEL,1.25);ribbon(F,a,z,h0,h1,d-.04,1.1,3);K.mt(K.MAT.PLAIN,WHITE);const n=low?3:8;for(let i=0;i<=n;i++){const y=h0+(h1-h0)*i/n;B.box(F,a,z,y-.05,y+.05,d-.04,d+.05,'ftb')}for(const s of[a,(a+z)/2,z])B.box(F,s-.07,s+.07,h0,h1,d-.05,d+.07,'flr')}
// the other sides: the same floors, more simply, between columns
const sides=(L,cols,skip=[])=>{const X=[0,...cols,L],P=[];for(let i=0;i<X.length-1;i++){const a=X[i]+(i?.75:2.3),z=X[i+1]-(i<X.length-2?.75:2.3);if(z-a<1.5)continue;if(!skip.includes(i*2))P.push({a:a+(i%2?.9:0),z,l:3,d:-1.15});if(!skip.includes(i*2+1))P.push({a,z:z-(i%2?0:1.1),l:2,d:-1.35})}return P};
function lower(){const R=K.ring(LOW,Z.g-.4,Z.ea);const[S,E1,E2,NE,N,W2,w3,w4,w5,W1]=R,cE=[6.5,15.2,23.9,32.6];
  const DS=5.2,DE=2.4;
  overSail(S,GRID,{fin:1});under(S,GRID,[{a:2.4,z:12.9,l:3,d:-2.7},{a:14.6,z:22.6,l:3,d:-2.7},{a:25.2,z:30.2,l:3,d:-3.9},{a:35.2,z:38,l:3,d:-3.9},{a:38.2,z:51.3,l:3,d:-1.5},{a:7.2,z:12.6,l:2,d:-3.3},{a:39.3,z:51,l:2,d:-3.2}],{D:DS,a:DE,z:DE,cd:-3.4});glassBay(S,30.6,34.8,9.6,Z.sof-.9,-2.6,DS);
  const c1=[8.4],c2=[.2,8.6,17,25.4];overSail(E1,c1,{fin:0});under(E1,c1,[{a:3.2,z:12,l:3,d:-.9},{a:1.4,z:10.4,l:2,d:-1.1}],{D:DE,a:DS,z:0,S:0});overSail(E2,c2);under(E2,c2,sides(E2.L,c2).slice(1),{D:DE,a:0,z:DE});overSail(NE,[7.7]);under(NE,[7.7],sides(NE.L,[7.7]),{D:DE});
  // glazed stair that runs up the east side
  glassBay(E1,13.3,16.2,Z.g,Z.sof,-.5,DE);
  overSail(W1,[5.4,14.1]);under(W1,[5.4,14.1],sides(W1.L,[5.4,14.1]).slice(0,4),{D:DE,a:0,z:DS});overSail(W2,[9.3,18.6]);under(W2,[9.3,18.6],sides(W2.L,[9.3,18.6]),{D:DE,a:0,z:0});
  // the deep entry in the west side: a glazed stair
  for(const f of[w3,w4,w5]){K.at2(f);K.bake(true,()=>{co(.96);K.bx(f,0,f.L,Z.sof,Z.sill,-.3,0,'fb');K.wall(f,0,f.L,Z.g,Z.g+.5,0);K.wall(f,0,f.L,Z.l3,Z.ea,0)});ribbon(f,.05,f.L-.05,Z.g+.5,Z.sof,-.05);ribbon(f,.05,f.L-.05,Z.sill,Z.l3,-.05)}
  K.at2(N);K.bake(true,()=>{co(.9);K.wall(N,0,N.L,Z.g,Z.ea,0)});
  // lead slope all round, then the flat that the upper floors stand on
  for(const[f,r]of[[S,5.2],[E1,5.2],[E2,5.2],[NE,5.2],[N,.5],[W2,2.6],[w3,.6],[w4,.6],[w5,.6],[W1,4.6]]){K.at2(f);const k0=f.k0,k1=f.k1;if(f===W1||f===w5||f===W2){if(f===W1)f.k0=0;if(f===W2)f.k1=0;}leadRoof(f,.55,r,Z.ea,Z.ea+r*.35);f.k0=k0;f.k1=k1}
  K.at(28,20);K.bake(true,()=>{le(.92);K.poly([[4.5,5.1],[52.3,5.1],[53.2,47.6],[44.6,55.2],[.2,60],[.2,25],[4.5,25]],Z.ea+1.8)})}
// the two set-back floors: glass, blades, a lead panel, glass, deep eaves
function upper(){const R=K.ring(UP,Z.rt-.6,Z.eu);R.forEach((F,i)=>{K.at2(F);const L=F.L,base=Z.rt-.3;K.bake(true,()=>{dk(.8);K.wall(F,0,L,base-.5,Z.eu-.3,-.5);le(.85);K.bx(F,0,L,base-.6,base+.12,-.5,.05,'ft')});
    const n=Math.max(1,Math.round(L/8.7)),cs=L<9.7?[]:Array.from({length:n-1},(_,k)=>L*(k+1)/n),X=[0,...cs,L];
    for(let k=0;k<X.length-1;k++){const a=X[k]+(k?.4:.04),z=X[k+1]-(k<X.length-2?.4:.04);ribbon(F,a,z,base+.12,Z.g5,-.2);blades(F,a,z,Z.g5,Z.s5,.1,5);ld(1.25);K.wall(F,a,z,Z.s5,Z.p5,-.12);if(!low){ld(.9);for(let s=a+1;s<z;s+=1)B.panel(F,s-.015,s+.015,Z.s5,Z.p5,-.113)}ribbon(F,a,z,Z.p5,Z.g6,-.45);if(!low){K.mt(K.MAT.PLAIN,STEEL);B.box(F,a,z,Z.p5+.5,Z.p5+.54,-.16,-.12,'fltb')}}
    K.bake(true,()=>{co(1.03);for(const s of cs)B.box(F,s-.4,s+.4,base-1,Z.g6+.1,-.45,.42,'flrt')});le(.9);K.bake(true,()=>K.bx(F,0,L,Z.g6,Z.eu-.4,-.5,.0,'fb'));
    K.bake(true,()=>{le(.8);B.q(F,[K.e0(F,0,.95),Z.eu-.48,.95],[K.e1(F,L,.95),Z.eu-.48,.95],[L,Z.eu-.48,-.2],[0,Z.eu-.48,-.2],[0,-1,0],'t',[.7,.7,.45,.45])});leadRoof(F,.95,4.3,Z.eu,Z.ru)});
  const fl=K.inset(UP,4.25);K.at(25,40);K.bake(true,()=>{le(.95);K.poly(fl,Z.ru-.02)});
  // concrete fins between the bays, in line with those below, and the two end walls that close the front
  K.bake(true,()=>{for(const u of GRID.slice(1,5)){K.at(u,5);co(1.03);K.free(u,6.3,.5,3.2,Z.ea+1.5,Z.g6+.15,'flrt')}for(const[u,w]of[[4.5,1.1],[52.9,1.4]]){K.at(u,6);co(1.02);K.free(u,7.2,w,7.2,Z.ea+.9,28.9,'flrtk')}})}
// plant room with its glazed slope, tanks and masts
function plant(){const R=K.ring(PLANT);R.forEach(F=>{K.at2(F);K.bake(true,()=>{ld(.72);K.wall(F,0,F.L,Z.ru-.1,Z.pl,0)})});const q=K.inset(PLANT,2.2);K.at(25,40);K.mt(K.MAT.PLAIN,[62,80,90]);K.bake(true,()=>K.slope(PLANT,Z.pl,q,Z.pt));le(.9);K.bake(true,()=>K.poly(q,Z.pt));
  if(!low){K.mt(K.MAT.PLAIN,[150,156,158]);R.forEach(F=>{const n=Math.round(F.L/1.2),H=Z.pt-Z.pl,l=Math.hypot(2.2,H);for(let i=1;i<n;i++){const s=F.L*i/n,t=Math.min(1,...[[F.k0,s],[F.k1,F.L-s]].map(([k,x])=>k>.05?x/k/2.2:1));if(t>.15)B.q(F,[s-.03,Z.pl+.05,.03],[s+.03,Z.pl+.05,.03],[s+.03,Z.pl+H*t+.05,-2.2*t],[s-.03,Z.pl+H*t+.05,-2.2*t],[0,2.2/l,H/l],'t')}})}
  // lattice mast behind the west plant room, and small aerials
  K.at(17.6,20.4);K.mt(K.MAT.PLAIN,[128,138,134]);{const r=.75,h0=33,h1=44.6,n=low?4:9;for(let k=0;k<4;k++){const c=[[-r,-r],[r,-r],[r,r],[-r,r]],a=c[k],b=c[(k+1)%4],F=K.line([17.6+a[0],20.4+a[1]],[17.6+b[0],20.4+b[1]]);F.R=null;B.box(F,-.05,.05,h0,h1,-.05,.05,'flrtbk');for(let i=0;i<=n;i++){const y=h0+(h1-h0)*i/n;B.box(F,0,F.L,y-.03,y+.03,-.03,.03,'ftbk');if(i<n){const y1=h0+(h1-h0)*(i+1)/n,[p,q]=i%2?[y,y1]:[y1,y];for(const e of[1,-1])B.q(F,[0,p-.035,0],[F.L,q-.035,0],[F.L,q+.035,0],[0,p+.035,0],[0,0,e])}}}K.mt(K.MAT.PLAIN,[206,208,206]);for(const[x,y,h]of[[-1,-.9,44],[1,-.9,45],[1,.9,43.4],[-1,.9,44.6],[0,-1.1,42]])K.free(17.6+x,20.4+y,.3,.18,h-2.1,h,'flrtbk')}
  for(const[u,v,h]of[[12.6,14,39.6],[13.9,14,40.2],[40,16,38.4],[43.6,17,38.7]]){K.at(u,v);B.lathe(...K.P(u,v),[[.05,Z.pl],[.04,h],[0,h+.02]],4)}}
// canopy over the entrance and the lettering on it
function porch(){const u0=18.4,u1=38.2,v1=-5.2,h0=8.1,h1=9.25,R=K.ring([[u0,v1],[34.5,v1],[u1,v1+1.4],[u1,-2.6],[u0,-2.6]]);R.forEach((F,i)=>{K.at2(F);K.bake(true,()=>{dk(1.35);K.bx(F,0,F.L,h0,h1,-.5,0,'f')});if(i<3){K.mt(K.MAT.PLAIN,[196,160,206]);B.box(F,0,F.L,h0-.02,h0+.07,0,.03,'ftb')}});const q0=R.map(F=>K.loc(...F.p[0]));K.at(28.7,-4);K.bake(true,()=>{le(.8);K.poly(q0,h1-.05);co(1.0);K.poly(q0,h0,-1)});
  co(1.02);for(const u of[20,26,32,37.3]){B.lathe(...K.P(u,-3.9),[[.2,Z.g],[.2,h0]],low?6:12);ctx.colliders.push([...K.P(u,-3.9),.3])}
  const F=R[0],q=ctx.txt?.('QUEEN ELIZABETH II CENTRE','sans');if(q){K.at2(F);sign(B,F,2.6,15.2,h0+.28,h1-.22,.02,q,[244,244,240])}
  // flagpoles along the edge of the lawn
  if(ctx.GH)for(const u of[24.4,30.7,37,43.3,49.7]){const p=K.P(u,-23.4),y=ctx.GH(...p);B.sel(p[0],p[1],'hero');K.mt(K.MAT.PLAIN,[232,233,232]);B.lathe(p[0],p[1],[[.1,y-.1],[.06,y+6.7],[.1,y+6.72],[.1,y+6.85],[0,y+6.9]],low?5:8);ctx.colliders.push([...p,.15])}}
const inside=(x,y,e=0)=>{if(!K)return false;const[u,v]=K.loc(x,y);return u>-2.4-e&&u<58.6+e&&v>-.2-e&&v<60.5+e&&v<60.4-(u-47)*.89+e*1.4};
export function plan(c){K=kit(c,O,2);for(const b of c.D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='qeii';K.sweep(c.D,inside)}
export function build(c){ctx=c;K=kit(c,O,2);B=c.B;low=K.low;B.R=null;B.flag=0;B.ao=1;B.emis=0;seed=1;lower();upper();plant();porch();K.walls(LOW);B.bake=false;B.flag=0}
