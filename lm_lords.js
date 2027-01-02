// Lord's Cricket Ground: the turf with its slope, the Pavilion (Thomas Verity, 1890), the stands round the field, the Media Centre, and the Grace Gates.
import{MAT,Frame}from'./builder.js?v=2d380640';
import{glass,sign}from'./facade.js?v=2d380640';
import{pane,P,UV,K,mt,sel,baked,face,sheet,patch,box,bar,lathe,poly,Line,tier,hyp,lerp,cl,O,U,V}from'./lm_lords_kit.js?v=2d380640';
import{pavilion}from'./lm_lords_pav.js?v=2d380640';
import{stands}from'./lm_lords_st.js?v=2d380640';
import{extras,NURS}from'./lm_lords_ex.js?v=2d380640';
const WHITE=[232,233,230],CONC=[178,174,164],STEEL=[206,209,210],DARK=[46,48,50],SHADE=[92,94,96];
// survey numbers of what is drawn here instead
const MINE=new Set([16524,16496,16490,16491,16495,16497,16503,16504,16529,16522]);
// the field: front walls of pavilion and stands, from the survey
const FIELD=[[-73.9,39.1],[-71.2,39.2],[-71.1,43.5],[-70.6,46.4],[-69.7,49.6],[-68.5,52.5],[-66.4,55.4],[-64.4,57.9],[-62.1,59.8],[-60.1,61.4],[-58.1,62.7],[-55.5,64],[-53.1,65.2],[-49.7,66],[-47.3,66.4],[-44,66.5],[53.9,67],[56.8,67.1],[59.4,66.9],[62.6,66.6],[66.5,65.2],[69.8,63.6],[73.8,61.1],[77,57.9],[80.2,53.5],[82.7,48.7],[85,38.5],[85.2,8],[85.2,-1],[85,-10.9],[84.8,-17.5],[84,-25.2],[82.1,-31.1],[79.8,-36.4],[76.7,-40.6],[72.5,-47],[67.6,-52.6],[64.2,-55.6],[59.3,-58.3],[54,-60.7],[48.6,-62.2],[43.3,-62.9],[-2.2,-63.7],[-45.5,-64.8],[-50.6,-64.7],[-55,-63.8],[-59.6,-62],[-62.6,-60.3],[-66.4,-57.2],[-69.3,-54.3],[-71.5,-50.5],[-72,-48.6],[-73.3,-43.5],[-74.3,-33.2],[-74.2,-28.1]];
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>y!==p[j][1]>y&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
// the slope: two and a half metres down from the Grand Stand to the Tavern, level from end to end
export const TURF=v=>39.86+.0197*cl(-66,68,v);
const WICKET=[5,4.6];
export function deck(x,y,raw){const[u,v]=UV(x,y);return inP(FIELD,u,v)?TURF(v):null}
let FLOOR=[];
export function plan(ctx){const{D}=ctx,S=new Set;for(const b of D.b)if(MINE.has(b.i)||MINE.has(b.o)){b.hero='lords';S.add(b)}
  FLOOR=D.b.filter(b=>b.hero==='lords'&&(b.i===16524||b.i===16496||b.o===16524||b.o===16496)).map(b=>{const q=[];for(let i=0;i<b.p.length;i+=2)q.push(UV(b.p[i]/100,b.p[i+1]/100));return q});
  const pol=D.b.filter(b=>b.hero==='lords').map(b=>{const q=[];for(let i=0;i<b.p.length;i+=2)q.push(UV(b.p[i]/100,b.p[i+1]/100));return q}),mine=(x,y)=>{const q=UV(x,y);return inP(FIELD,...q)||inP(NURS,...q)||pol.some(p=>inP(p,...q))};
  const keep=D.pt.tree.map(t=>!mine(...t));D.pt.tree=D.pt.tree.filter((_,i)=>keep[i]);D.th=D.th.filter((_,i)=>keep[i]);
  for(const k in ctx.inst)if(Array.isArray(ctx.inst[k]))ctx.inst[k]=ctx.inst[k].filter(q=>!mine(q[0],q[1]));
  {const g=D.g,I=[];for(let i=0;i<g.i.length;i+=3){let x=0,y=0;for(let k=0;k<3;k++){x+=g.v[g.i[i+k]*3]/300;y+=g.v[g.i[i+k]*3+1]/300}if(!inP(FIELD,...UV(x,y)))I.push(g.i[i],g.i[i+1],g.i[i+2])}g.i=I}
  {const o=[];for(const f of D.fence){if(!f[1].some(q=>mine(...q))){o.push(f);continue}const c=f[1].map(q=>UV(...q));if(c.every(q=>q[0]>-103&&q[0]<3&&q[1]<-80))continue;f[1]=f[1].filter((q,i)=>!mine(...q)&&!(c[i][0]<97&&c[i][0]>40&&c[i][1]<-60));if(f[1].length>1)o.push(f)}D.fence=o}}
const clip=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],s=a*q[0]+b*q[1]-c,t=a*r[0]+b*r[1]-c;if(s>=0)o.push(q);if(s>=0!==t>=0)o.push([lerp(q[0],r[0],s/(s-t)),lerp(q[1],r[1],s/(s-t))])}return o};
function turf(){const{B,low}=K;B.bake=true;const T=5.5,X=low?22:11,g=(i,j)=>{const a=(i&1)?1:.86,b=(j&1)?1.03:.97;return[86*a*b,112*a*b,46*a*b]};
  for(let i=-13;i<14;i++){const v0=WICKET[1]+(i-.5)*T,v1=v0+T;let s=clip(clip(FIELD,0,1,v0),0,-1,-v1);if(s.length<3)continue;for(let j=-9;j<9;j++){const u0=WICKET[0]+j*X,q=clip(clip(s,1,0,u0),-1,0,-u0-X);if(q.length<3)continue;sel(u0+X/2,(v0+v1)/2,'ground');mt(MAT.GRASS,g(i,j),1);poly(q,(u,v)=>TURF(v))}}
  B.bake=false;
  // the square, shaved close, and the strip in use; its creases, stumps and bails
  const[cu,cv]=WICKET,S=(u0,u1,v0,v1,c,z,m=MAT.GRASS)=>{mt(m,c,1);poly([[u0,v0],[u1,v0],[u1,v1],[u0,v1]],(u,v)=>TURF(v)+z)};sel(cu,cv,'base');
  for(let i=-9;i<9;i++)if(i!==0){const k=(i*37%7)/7;S(cu-12.5,cu+12.5,cv+(i-.5)*3.05,cv+(i+.5)*3.05,[112+k*26,128+k*16,62+k*14],.055)}
  S(cu-12.5,cu+12.5,cv-1.52,cv+1.52,[186,172,118],.055);
  for(const e of[-1,1]){const c=cu+e*10.06,w=.05;S(c-.03,c+.03,cv-1.32,cv+1.32,[236,236,230],.075,MAT.PLAIN);S(c-e*1.22-.03,c-e*1.22+.03,cv-1.83,cv+1.83,[236,236,230],.075,MAT.PLAIN);for(const s of[-1,1])S(Math.min(c-e*1.22,c+e*1.22),Math.max(c-e*1.22,c+e*1.22),cv+s*1.32-w/2,cv+s*1.32+w/2,[236,236,230],.075,MAT.PLAIN);
    if(!low){mt(MAT.PLAIN,[214,182,116]);sel(c,cv,'hi');for(const s of[-.095,0,.095])lathe(c,cv+s,[[.019,TURF(cv)],[.019,TURF(cv)+.71],[0,TURF(cv)+.715]],6);for(const s of[-.05,.05])bar([c,cv+s-.05,TURF(cv)+.722],[c,cv+s+.05,TURF(cv)+.722],.01,.01,4);sel(cu,cv,'base')}}
  // the boundary: a white foam wedge on the rope
  const R=[],n=low?40:96;for(let i=0;i<=n;i++){const a=i/n*2*Math.PI,c=Math.cos(a),s=Math.sin(a);R.push([5+74*Math.sign(c)*Math.abs(c)**.72,1.2+59.5*Math.sign(s)*Math.abs(s)**.72])}
  mt(MAT.PLAIN,WHITE);for(let i=0;i<n;i++){const a=R[i],b=R[i+1],l=hyp(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l],o=(p,d,h)=>[p[0]+n[0]*d,p[1]+n[1]*d,TURF(p[1])+h];sel(...a,'base');face([o(a,-.16,0),o(b,-.16,0),o(b,.02,.26),o(a,.02,.26)],[-n[0],-n[1],.6]);face([o(a,.2,0),o(b,.2,0),o(b,.02,.26),o(a,.02,.26)],[n[0],n[1],.6])}}
// the Media Centre (Future Systems, 1999): one welded aluminium shell, its glass front leaning out over the ground, a camera deck slung beneath, all on two round shafts
function media(){const{low}=K,G=40.5,VC=4.3,HW=19.5,UF=95.9,CH=57.15;const pr=[[.0,60.75],[.35,61.35],[1.6,61.85],[5,62.15],[9,62.2],[13,61.85],[16.5,61],[19.2,59.6],[21,57.7],[21.4,56.1],[20.6,54.6],[18.3,53.4],[14.5,52.6],[10,52.25],[6,52.2],[3.6,52.35],[2.5,52.75],[2.2,53.55]];
  const rows=[],ns=low?16:34,sp=(a,t)=>{const x=t*(a.length-1),i=Math.min(a.length-2,x|0),f=x-i,g=k=>a[cl(0,a.length-1,k)],c=j=>{const p0=g(i-1)[j],p1=g(i)[j],p2=g(i+1)[j],p3=g(i+2)[j];return .5*(2*p1+(p2-p0)*f+(2*p0-5*p1+4*p2-p3)*f*f+(3*p1-p0-3*p2+p3)*f*f*f)};return[c(0),c(1)]};
  const sec=s=>{const a=Math.abs(s),k=Math.pow(Math.max(0,1-Math.pow(a,2.9)),1/2.5),kh=Math.pow(Math.max(0,1-Math.pow(a,4)),1/4),f=3.1*Math.pow(a,3.2);return{k,kh,f}};
  const M=low?17:34;for(let i=0;i<=ns;i++){const s=Math.sin((i/ns-.5)*Math.PI),{k,kh,f}=sec(s),r=[];for(let j=0;j<=M;j++){const[d,h]=sp(pr,j/M);r.push([UF+f+d*k,VC+s*HW,CH+(h-CH)*kh])}rows.push(r)}
  sel(104,VC);mt(MAT.PLAIN,[226,229,228]);patch(rows,p=>[p[0]-UF-9,(p[1]-VC)*.4,(p[2]-CH)*2.2],(i,j)=>{const h=rows[i][j][2];return h<54?.55:h<57?.8:1});
  // the glass: a tilted sheet from the lower lip to the upper, in tall panes, two floors of it with the slab edge between
  const np=low?14:26,GW=18.3,gl=(s,t)=>{const kh=Math.pow(Math.max(0,1-Math.pow(Math.abs(s),4)),1/4),{k,f}=sec(s*GW/HW);return[UF+f+lerp(2.4,.5,.5+(t-.5)*kh)*k,VC+s*GW,CH+(lerp(53.55,60.72,t)-CH)*kh]};let pv=null;for(let i=0;i<=np;i++){const s=Math.sin((i/np-.5)*Math.PI),q=[0,.44,.53,1].map(t=>gl(s,t));if(pv){for(const[a,b]of[[0,1],[2,3]]){const k=.86+.28*((i*7+a*3)%5)/4;mt(MAT.PLAIN,[34*k,58*k,54*k],12);face([q[a],pv[a],pv[b],q[b]],[-1,0,-.3],1)}mt(MAT.PLAIN,[86,118,110],12);face([q[1],pv[1],pv[2],q[2]],[-1,0,-.3]);mt(MAT.PLAIN,[176,188,186]);if(!low)for(const[a,b]of[[0,3]])bar([pv[a][0]-.06,pv[a][1],pv[a][2]],[pv[b][0]-.06,pv[b][1],pv[b][2]],.05,.05,4)}pv=q}
  // white frame between the glass and the shell
  {const n=low?16:40;let p=null;mt(MAT.PLAIN,[226,229,228]);for(const t of[0,1]){p=null;for(let i=0;i<=n;i++){const s=Math.sin((i/n-.5)*Math.PI),a=gl(s,t),{k,kh,f}=sec(s),[d,h]=pr[t?0:pr.length-1],b=[UF+f+d*k,VC+s*HW,CH+(h-CH)*kh];if(p)sheet([p[0],a,b,p[1]],[-1,0,0]);p=[a,b]}}}
  // camera deck with pointed ends, hung on raking fins
  sel(97,5);mt(MAT.PLAIN,[228,230,229]);const D=[[95.4,-8.4],[95.4,20.6],[96.4,22.5],[100.6,22.5],[100.6,-10],[96.4,-10]];for(let i=0;i<6;i++){const a=D[i],b=D[(i+1)%6],n=[-(b[1]-a[1]),b[0]-a[0],0],t=i===1||i===5?.35:0,up=i===1?[[a[0],a[1],50],[b[0],b[1],50.25],[b[0],b[1],51.15],[a[0],a[1],50.95]]:i===5?[[a[0],a[1],50.25],[b[0],b[1],50],[b[0],b[1],50.95],[a[0],a[1],51.15]]:[[...a,t?50.2:i===0?50:50.25],[...b,i===0?50:50.25],[...b,i===0?50.95:51.15],[...a,i===0?50.95:51.15]];face(up,n);face(up.map(p=>[p[0],p[1],p[2]]),n.map(v=>-v),.7)}poly(D,50.3,1,.7);poly(D,50.05,-1,.5);
  mt(MAT.PLAIN,[212,216,216]);for(const v of[16.6,14.4,8.1,6.2,.6,-2,-4.6,11.4])sheet([[97.2,v-.0,50.3],[98.2,v,50.3],[100.8,v+.4,52.6],[99.0,v+.4,52.6]],[0,1,0]);if(!low)for(const h of[51.3,51.75])bar([95.5,-8.4,h],[95.5,20.6,h],.025,.025,4);if(!low)for(let v=-8.4;v<21;v+=2.18)bar([95.5,v,50.9],[95.5,v,51.75],.025,.025,4);
  // the shafts
  for(const v of[.3,13.4]){sel(107,v);mt(MAT.PLAIN,[222,224,222]);lathe(106,v,[[2.05,G-.6],[2.05,52.9]],low?14:24);K.ctx.colliders.push([...P(106,v),2.1]);if(!low){mt(MAT.PLAIN,[150,154,156]);for(let h=G+2.4;h<52;h+=2.4)lathe(106,v,[[2.065,h-.02],[2.065,h+.02]],24)}}}
// four masts that slide up out of their own casings on match days, drawn lowered
const MASTS=[[-82.4,77.6],[77.4,81.9],[-87.8,-68.2],[91.7,-74.9]];
function lights(){const{low,ctx}=K;for(const[u,v]of MASTS){const[x,y]=P(u,v),g=ctx.raw(x,y),H=87.2,l=hyp(u-5,v-4),d=[(5-u)/l,(4-v)/l],t=[-d[1],d[0]];sel(u,v);mt(MAT.PLAIN,STEEL);lathe(u,v,[[.95,g-.3],[.95,g+.5],[.78,g+.6],[.7,g+24],[.56,g+24.2],[.5,g+36],[.4,g+36.2],[.34,H]],low?8:14);ctx.colliders.push([x,y,1]);
  // head: four arms of lamps on either side of the mast, turned down to the field
  const at=(a,b,o=0)=>[u+t[0]*a+d[0]*(.55+o),v+t[1]*a+d[1]*(.55+o),b];for(let r=0;r<4;r++){const b=H-.35-r*1.42;mt(MAT.PLAIN,[92,96,100]);bar(at(-4.3,b),at(4.3,b),.09,.09,4);bar(at(-4.3,b+.5),at(4.3,b+.5),.04,.04,4);for(const e of[-1,1])for(let i=0;i<5;i++){const a=e*(.85+i*.82),c=at(a,b+.1,.34),k=at(a,b+.24,-.06);if(low){if(i%2)continue;const q=[[a-.7,b-.2],[a+.7,b-.2],[a+.7,b+.42],[a-.7,b+.42]].map(z=>at(...z,.3));mt(MAT.PLAIN,[206,212,216]);face(q,[d[0],d[1],-.35]);mt(MAT.PLAIN,[72,76,80]);face(q.map(z=>[z[0]-d[0]*.2,z[1]-d[1]*.2,z[2]+.05]),[-d[0],-d[1],.3],.8)}else{mt(MAT.PLAIN,[72,76,80]);bar(k,c,.13,.31,7);mt(MAT.PLAIN,[222,228,232]);const D=[d[0]*.92,d[1]*.92,-.39];face(Array.from({length:7},(_,k)=>{const q=k/7*2*Math.PI,s=.3*Math.sin(q),w=.3*Math.cos(q);return[c[0]+t[0]*w+d[0]*(.01+s*.39),c[1]+t[1]*w+d[1]*(.01+s*.39),c[2]+s*.92]}),D)}}}
  mt(MAT.PLAIN,[92,96,100]);for(const a of[-2.5,2.5])bar(at(a,H-5),at(a,H+.3),.06,.06,4)}}
export function build(ctx){K.B=ctx.B;K.low=ctx.B.low;K.ctx=ctx;const B=ctx.B;B.R=null;B.ao=1;turf();B.bake=false;for(const q of FLOOR){sel(...q[0],'ground');mt(MAT.YORK,[176,168,154],1);poly(q,(u,v)=>ctx.raw(...P(u,v))+.01)}pavilion(ctx);media();stands(ctx,FIELD,TURF);lights();extras(ctx,FIELD,TURF);mt(MAT.PLAIN,WHITE)}
