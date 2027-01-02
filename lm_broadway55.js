// 55 Broadway over St James's Park station (Charles Holden, 1927-29). A cross of Portland stone stepping up to a clock tower, on a low
// block that fills the street corners; the station entrances at the ends of two arms.
// Own axes: a along the Broadway arm (north-east), b along the Petty France arm (north-west); heights in metres above sea level.
// Sizes measured from photographs with solved cameras and the aerial laser survey.
import{MAT,Frame}from'./builder.js?v=2d380640';import{glass,sign}from'./facade.js?v=2d380640';
const PI=Math.PI,cos=Math.cos,sin=Math.sin,hyp=Math.hypot,TH=35.4*PI/180,CO=cos(TH),SI=sin(TH),O=[-770,-1153];
const P=(a,b)=>[O[0]+CO*a-SI*b,O[1]+SI*a+CO*b],inv=(x,y)=>[CO*(x-O[0])+SI*(y-O[1]),-SI*(x-O[0])+CO*(y-O[1])];
const ST=[222,214,196],DIRT=[97,88,77],GR=[150,152,150],GRD=[112,112,110],IRON=[30,31,33],FRM=[206,198,170],BLUE=[24,40,118],RED=[196,34,34],WHITE=[238,238,234],LM0=[1/2048,1/2048];
// levels: pavement, head of the low block, first parapet, second parapet, roof of the arms, top of their parapet
const G=3.9,PT=12.5,H1=28.97,H2=35.9,H3=39.85;
const ROW=[[12.58,14.45],[15.77,17.7],[19.03,20.98],[22.32,24.3]],R5=[25.58,27.32];
const S1=[212,204,187],S2=[190,181,164],S3=[146,137,122],KC=[S2,S1,S3,S3,S2,S3,S3,S1,S2,S1,ST,S2,S2],KP=[S2,S1,S3,S2,S1],KR=[S2,S1,S3,S1,S2,S1,S1,S1,S2,S2,S2];
const CARVE=[[.66,.62,.53,1],[.48,.46,.39,.5],1,45],WINDS=[[.95,.86,.70,1],[.50,.46,.39,.6],1,70];
let B,ctx,low,seed=1,EDGE=1,SOOT=1;
const set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f},stone=(k=1)=>set(MAT.ASHLAR,ST.map(v=>Math.min(255,v*k))),plain=(k=1)=>set(MAT.STUCCO,ST.map(v=>Math.min(255,v*k)));
const at=(a,b,k='hero')=>B.sel(...P(a,b),k),bake=f=>{const o=B.bake;B.bake=true;f();B.bake=o};
const frW=(pts,hb,ht,res=.7)=>{const F=new Frame(pts);F.R=null;if(ht>hb){const R=B.rect(F.L,ht-hb,res);R.y0=hb;R.pts=F.p;F.R=R}return F},fr=(pts,hb,ht,res)=>frW(pts.map(p=>P(...p)),hb,ht,res);
function face(Q,hint,ao=1){const a=Q[0],b=Q[1],c=Q[2],e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=hyp(...n);if(l<1e-9)return;const g=n[0]*hint[0]+n[1]*hint[1]+n[2]*hint[2]<0?-1/l:1/l;n=n.map(v=>v*g);
  const nx=CO*n[0]-SI*n[1],ny=SI*n[0]+CO*n[1],I=Q.map((p,i)=>{const q=P(p[0],p[1]),side=Math.abs(n[0])>Math.abs(n[1]);return B.v(q[0],q[1],p[2],nx,ny,n[2],side?p[1]:p[0],Math.abs(n[2])>.7?p[1]:p[2],...LM0,Array.isArray(ao)?ao[i]:ao)});for(let i=1;i<I.length-1;i++)B.tri(I[0],I[i],I[i+1])}
function cub(u0,u1,v0,v1,h0,h1,o='b'){const q=(a,b,c,d,n,ao)=>face([a,b,c,d],n,ao);
  if(!o.includes('e'))q([u1,v0,h0],[u1,v1,h0],[u1,v1,h1],[u1,v0,h1],[1,0,0]);if(!o.includes('w'))q([u0,v0,h0],[u0,v1,h0],[u0,v1,h1],[u0,v0,h1],[-1,0,0]);
  if(!o.includes('n'))q([u0,v1,h0],[u1,v1,h0],[u1,v1,h1],[u0,v1,h1],[0,1,0]);if(!o.includes('s'))q([u0,v0,h0],[u1,v0,h0],[u1,v0,h1],[u0,v0,h1],[0,-1,0]);
  if(!o.includes('t'))q([u0,v0,h1],[u1,v0,h1],[u1,v1,h1],[u0,v1,h1],[0,0,1])}
// a moulding carried round a path of points (walked with the building on the left); profile [[d,h],...]. o.open: path not closed
function run(L,pr,o={}){const n=L.length,m=o.open?n-1:n,un=(x,y)=>{const l=hyp(x,y)||1;return[y/l,-x/l]};
  const N=L.map((a,i)=>{const b=L[(i+n-1)%n],c=L[(i+1)%n],q0=un(a[0]-b[0],a[1]-b[1]),q1=un(c[0]-a[0],c[1]-a[1]),p=o.open&&i===0?q1:q0,q=o.open&&i===n-1?q0:q1,k=1/Math.max(.3,1+p[0]*q[0]+p[1]*q[1]);return[(p[0]+q[0])*k,(p[1]+q[1])*k]}),X=(i,d)=>{i%=n;return[L[i][0]+N[i][0]*d,L[i][1]+N[i][1]*d]};
  if(low&&!o.all&&pr.length>4){const f=pr.length===13?(_,i)=>[0,1,3,7,8,10,11,12].includes(i):(_,i)=>i%2===0||i===pr.length-1;if(o.k)o={...o,k:o.k.filter(f).map((c,i)=>c===S3?S2:S1)};pr=pr.filter(f)}
  for(let j=0;j<pr.length-1;j++){const[d0,h0]=pr[j],[d1,h1]=pr[j+1],nh=-(d1-d0),up=nh/(hyp(d1-d0,h1-h0)||1),ao=up<-.3?[.45,.45,.65,.65]:1;for(let i=0;i<m;i++){if(o.skip?.(i))continue;if(o.k)B.c=o.k[Math.min(j,o.k.length-1)];const a=X(i,d0),b=X(i+1,d0),c=X(i+1,d1),e=X(i,d1),t=[b[1]-a[1],-(b[0]-a[0])];face([[...a,h0],[...b,h0],[...c,h1],[...e,h1]],[t[0]*(h1-h0),t[1]*(h1-h0),-(d1-d0)*hyp(...t)+1e-7],ao)}}}
const poly=(p,h,up=1)=>B.poly(p.map(q=>P(...q)),[],h,up,ctx.triF);
const hash=i=>{const v=sin(i*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
// ---- walls with openings {c: middle, w: half width, y0, y1, r: rise of arch}
function reveal(F,o,D,d=0){const a=o.c-o.w,z=o.c+o.w,y=o.y1-(o.r||0),w=[.85,.55,.5,.8];B.q(F,[a,o.y0,d],[a,o.y0,d-D],[a,y,d-D],[a,y,d],[1,0,0],'s',w);B.q(F,[z,o.y0,d],[z,o.y0,d-D],[z,y,d-D],[z,y,d],[-1,0,0],'s',w);B.q(F,[a,o.y0,d],[z,o.y0,d],[z,o.y0,d-D],[a,o.y0,d-D],[0,1,0],'t',[1,1,.6,.6]);
  if(!o.r)B.q(F,[a,y,d],[z,y,d],[z,y,d-D],[a,y,d-D],[0,-1,0],'t',[.6,.6,.35,.35]);else{const n=low?6:12;for(let i=0;i<n;i++){const t=PI*i/n,u=PI*(i+1)/n,m=(t+u)/2;B.q(F,[o.c+cos(t)*o.w,y+sin(t)*o.r,d],[o.c+cos(u)*o.w,y+sin(u)*o.r,d],[o.c+cos(u)*o.w,y+sin(u)*o.r,d-D],[o.c+cos(t)*o.w,y+sin(t)*o.r,d-D],[-cos(m),-sin(m),0],'s',[.7,.7,.4,.4])}}}
const ns=()=>(seed=seed*7+3&255)|1;
// a steel casement: fine panes, a thicker post and a rail under the top lights
function light(F,c,w,y0,y1,d,t=10){glass(B,F,c-w,c+w,y0,y1,d,t,ns(),FRM,{});if(low||y1-y0<1)return;const m=B.m,k=B.c;set(MAT.PLAIN,FRM);const y=y1-.52;B.q(F,[c-.03,y0,d+.03],[c+.03,y0,d+.03],[c+.03,y1,d+.03],[c-.03,y1,d+.03],[0,0,1]);B.q(F,[c-w,y-.03,d+.03],[c+w,y-.03,d+.03],[c+w,y+.03,d+.03],[c-w,y+.03,d+.03],[0,0,1]);B.m=m;B.c=k}
// wall between, over and under openings; ops over one another share a column; shade: darkening by height
const SH=(h,k)=>k?Math.min(1,.62+.38*Math.max(0,Math.min(1,(h-k+3.5)/5.5))):1;
function strip(F,a,z,h0,h1,d,k){if(z-a<.004||h1-h0<.004)return;if(!k){B.panel(F,a,z,h0,h1,d);return}
  // soot: whole blocks of stone gone brown-grey, thick low down, thinning out block by block towards the height k
  const C0=B.c,mix=(t,g=1)=>ST.map((v,i)=>(v*(1-t)+DIRT[i]*t)*g);if(low){const Y=[[h0,.75],[k-2,.45],[k,.15],[k+1.5,0]].filter(y=>y[0]>=h0&&y[0]<h1-.2);for(let i=0;i<Y.length;i++){B.c=mix(Y[i][1]*SOOT);B.panel(F,a,z,Y[i][0],Y[i+1]?.[0]??h1,d)}B.c=C0;return}
  const ch=.392,nc=Math.max(0,Math.min(Math.floor((h1-h0-.04)/ch),Math.ceil((k+1.6-h0)/ch))),bl=z-a>2?.95:Math.max(.5,(z-a)/Math.max(1,Math.round((z-a)/.75)));let id=Math.floor(a*31+h0*7+F.L*53+k*11);
  for(let j=0;j<nc;j++){const y=h0+j*ch,f=(y-h0)/(k-h0),X=[a];for(let x=a+bl*(j&1?.5:1);x<z-.12;x+=bl)X.push(x);X.push(z);for(let i=0;i<X.length-1;i++){const r=hash(id++),q=hash(id+900),m=(X[i]+X[i+1])/2,edge=EDGE&&z-a>2?Math.min(1,Math.max(0,(a<.01?m-a:z-m)/1.5)):1,t=Math.max(0,Math.min(1,(1.18-f*.85)*(.25+.75*edge)+.34*(r-.5)))*(f>.85?(r>f-.45?.7:.1):1);B.c=mix(t*.9*SOOT,.94+.12*q);B.panel(F,X[i],X[i+1],y,y+ch,d)}}
  B.c=k>h1+.3?mix(.72*SOOT):C0;if(h1-h0-nc*ch>.004)B.panel(F,a,z,h0+nc*ch,h1,d);B.c=C0}
function drips(F,a,z,y,len,d,step=.11,up=0){if(low)return;const C0=B.c,M0=B.m,b=B.bake;B.bake=false;B.m=MAT.PLAIN;let i=Math.floor(a*17+y*29+F.L*41);const ph=hash(i)*6;for(let s=a+step*.5;s<z-step*.5;s+=step*(.5+hash(i+3))){const r=hash(i++),q=hash(i+500),k=up?1:.5+.5*sin(s*1.7+ph)*sin(s*.63+ph*2);if(r>k*1.25)continue;const l=len*(.3+.7*hash(i+77))*(.5+.5*k),w=step*(.16+.24*q),e=up?l:-l;B.c=ST.map((v,n)=>v*(.55-.2*q)+DIRT[n]*(.45+.2*q)).map(v=>v*SOOT+190*(1-SOOT));B.q(F,[s-w,y,d],[s+w,y,d],[s+w*.35,y+e,d],[s-w*.35,y+e,d],[0,0,1])}B.c=C0;B.m=M0;B.bake=b}
function wall(F,a,z,h0,h1,ops=[],d=0,K=null){const C=[];for(const o of[...ops].sort((p,q)=>p.c-q.c||p.y0-q.y0)){const l=C[C.length-1];if(l&&Math.abs(l.c-o.c)<.01){l.o.push(o);l.w=Math.max(l.w,o.w)}else C.push({c:o.c,w:o.w,o:[o]})}
  let s=a,i=0;for(const k of C){strip(F,s,k.c-k.w,h0,h1,d,K?.(i++,(s+k.c)/2));let h=h0;for(const o of k.o){if(o.w<k.w-.005)for(const e of[-1,1])B.panel(F,...(e<0?[k.c-k.w,k.c-o.w]:[k.c+o.w,k.c+k.w]),o.y0,o.y1,d);const kk=K&&!o.strip?K(0,k.c):0;if(o.y0>h+.004)strip(F,k.c-k.w,k.c+k.w,h,o.y0,d,kk);if(o.r){const n=low?6:12,y=o.y1-o.r;for(let i=0;i<n;i++){const t=PI-PI*i/n,u=PI-PI*(i+1)/n,A=[k.c+cos(t)*o.w,y+sin(t)*o.r],Z=[k.c+cos(u)*o.w,y+sin(u)*o.r];B.q(F,[...A,d],[...Z,d],[Z[0],o.y1,d],[A[0],o.y1,d],[0,0,1])}}h=o.y1}if(h1>h+.004)strip(F,k.c-k.w,k.c+k.w,h,h1,d,K&&h1-h<3?K(0,k.c):0);s=k.c+k.w}strip(F,s,z,h0,h1,d,K?.(i,(s+z)/2))}
// a shallow strip running up through the storeys, with windows and sunk aprons between them; then the window of the top floor by itself
const CT=25.1,colOps=(c,w)=>[{c,w,y0:PT-.02,y1:CT,strip:1},{c,w:w-.02,y0:R5[0],y1:R5[1]}];
function column(F,c,w){const D=.13,a=c-w,z=c+w,y0=PT-.02;stone();
  bake(()=>{B.q(F,[a,y0,0],[a,y0,-D],[a,CT,-D],[a,CT,0],[1,0,0],'s',[.8,.6,.6,.8]);B.q(F,[z,y0,0],[z,y0,-D],[z,CT,-D],[z,CT,0],[-1,0,0],'s',[.8,.6,.6,.8]);B.q(F,[a,CT,0],[z,CT,0],[z,CT,-D],[a,CT,-D],[0,-1,0],'t',[.6,.6,.4,.4])});
  for(let i=0;i<4;i++){const[y,t]=ROW[i],n=i<3?ROW[i+1][0]:CT;if(!low){bake(()=>reveal(F,{c,w,y0:y,y1:t},.11,-D));light(F,c,w,y,t,-D-.09)}else light(F,c,w,y,t,-D-.002);
    // apron: washed pale under the sill, dark at its foot; a little vent
    stone(1.02);B.panel(F,a,z,t,n,-D,i<3?[.6,.6,1,1]:[.9,.9,.95,.95]);if(i<3&&!low)B.box(F,a,z,n-.13,n,-D,.03,'ftb');if(!low){set(MAT.PLAIN,[62,58,52]);B.panel(F,c-.17,c+.17,(t+n)/2-.05,(t+n)/2+.05,-D+.012);if(i<3){set(MAT.PLAIN,DIRT.map(v=>v*1.1));B.panel(F,a,z,t,t+.1,-D+.006);drips(F,a,z,t+.1,.5,-D+.006,.13,1)}stone()}}
  const o={c,w:w-.02,y0:R5[0],y1:R5[1]};if(!low)bake(()=>reveal(F,o,.25));light(F,c,w-.02,o.y0,o.y1,low?-.002:-.23)}
// an ordinary window in the upper walls
function win(F,o,D=.22,t=10){stone();if(!low)bake(()=>reveal(F,o,D));light(F,o.c,o.w,o.y0,o.y1,low?-.002:-D+.02,t);stone()}
// ---- the four arms. s runs outward along the arm, t to the left of someone looking out
const MID=-1.41,MIA=-3.19;
const W={NE:{m:(s,t)=>[s,MID+t],e:35.18,hw:7.38,we:5.39,cd:2.96,in:[5.5,6.2],ue:33.33,uw:4,uc:1.92,uh:5.3,k:24.4,t1:5.5,t2:5.1,f:[30.7,28.8,26.9,25.05],p:22.8,g:[20.35,18.68,17.02,15.35,13.68,12.02,10.35,8.68],q:6.87,tl:1.05,gr:1,n:'NE',so:1},
  NW:{m:(s,t)=>[MIA-t,s],e:24.56,hw:7.23,we:4.27,cd:1.74,in:[10.6,7.2],ue:22.19,uw:3.59,uc:.78,uh:5.27,k:18,t1:4.95,t2:4.55,n:'NW',so:.5},
  SW:{m:(s,t)=>[-s,MID-t],e:32.7,hw:7.38,we:5.0,cd:2.9,in:[13.4,12.4],ue:30.8,uw:3.9,uc:1.8,uh:5.3,k:22.6,t1:5.5,t2:5.1,f:[28.8,26.8,24.8,22.9],p:20.5,g:[18.25,16.58,14.9],n:'SW',so:.7},
  SE:{m:(s,t)=>[MIA+t,-s],e:29.35,hw:7.23,we:4.27,cd:1.74,in:[12.4,11.75],ue:26.98,uw:3.59,uc:.78,uh:5.27,k:22.9,t1:4.95,t2:4.55,n:'SE',so:.8}};
// every flank window as {s: distance out, w, p: in the slightly raised bay next to the inner corner}
function flank(w,left){const o=[],inn=w.in[left?1:0];if(w.f){for(const s of w.f)o.push({s,w:.52});if(w.p)o.push({s:w.p,w:.65,p:1});for(const s of w.g)if(s>inn+.9)o.push({s,w:.52});if(w.q)o.push({s:w.q,w:.65,p:1});return{o,pv:w.p?[w.p-1.72,w.p+1.72]:null}}
  for(let i=0;i<7;i++){const s=w.e-4.1-i*1.73;if(s>inn+2.4)o.push({s,w:.52})}const p=inn+1.2;o.push({s:p,w:.65,p:1});return{o,pv:[inn,inn+2.3]}}
const pathLow=w=>[[w.in[0],-w.hw],[w.e-w.cd,-w.hw],[w.e,-w.we],[w.e,w.we],[w.e-w.cd,w.hw],[w.in[1],w.hw]].map(p=>w.m(...p));
const pathUp=w=>{const b=w.hw-.2;return[[w.in[0],-b],[w.k,-b],[w.k,-w.uh],[w.ue-w.uc,-w.uh],[w.ue,-w.uw],[w.ue,w.uw],[w.ue-w.uc,w.uh],[w.k,w.uh],[w.k,b],[w.in[1],b]].map(p=>w.m(...p))};
const pathTop=w=>{const k=w.k-.35,j=k-3.7,q=w.tl||0;return[[4,-w.t2],[j,-w.t2],[j,-w.t1],[k,-w.t1],[k,w.t1-q],[j,w.t1-q],[j,w.t2-q],[4,w.t2-q]].map(p=>w.m(...p))};
// each cornice: a plain fascia standing furthest out, a second step behind it, a tall frieze, a thin top string; the rain has left the ledges black
const cornice=(a,b,H)=>[[0,a],[.24,a+.01],[.24,a+.35],[.24,a+.42],[.16,a+.43],[.16,a+.58],[.16,a+.64],[.05,a+.65],[.05,b],[.13,b+.02],[.13,H],[-.35,H+.01],[-.35,a+.96]];
const CORN1=cornice(27.34,28.78,H1),CORN2=cornice(34.3,35.7,H2),CORN3=cornice(38.1,39.72,H3);
function shaft(w,wi){const Q=pathLow(w),[R0,R1,E0,E1,L1,L0]=Q;
  // the staining reaches different heights from pier to pier
  const K=(n,q)=>(i,s)=>17.6+(w===W.NE&&n<3?2.5:0)+5.5*hash(wi*40+n*17+i)*q;
  for(const lf of[0,1]){const A=lf?L1:R0,Z=lf?L0:R1,F=fr([A,Z],PT-.05,H1,.75),len=F.L,S=s=>lf?w.e-w.cd-s:s-w.in[0],{o,pv}=flank(w,lf);at((A[0]+Z[0])/2,(A[1]+Z[1])/2);stone();const ops=o.flatMap(q=>colOps(S(q.s),q.w));bake(()=>wall(F,0,len,PT-.02,27.36,ops,0,K(lf+1,1)));for(const q of o)column(F,S(q.s),q.w);
    if(pv&&!low){stone();for(const q of o)if(q.p){const c=S(q.s),e=q.s===w.p?1.72:1.05,a=Math.max(0,c-e),z=Math.min(len,c+e);for(const[x,y]of[[a,c-q.w],[c+q.w,z]]){B.q(F,[x,PT,.09],[y,PT,.09],[y,27.36,.09],[x,27.36,.09],[0,0,1],'f',[.75,.75,1,1]);B.q(F,[x,PT,0],[x,PT,.09],[x,27.36,.09],[x,27.36,0],[-1,0,0],'s');B.q(F,[y,PT,0],[y,PT,.09],[y,27.36,.09],[y,27.36,0],[1,0,0],'s')}}}
    // lead downpipes with their hoppers
    if(!low){const c=S(w.e-w.cd-.75);set(MAT.PLAIN,[186,178,160]);const pipe=c=>{B.box(F,c-.07,c+.07,PT,27.2,.03,.17,'flr');B.box(F,c-.2,c+.2,27,27.34,.02,.26,'flrb')};pipe(c);if(pv)pipe(S(pv[1]+.14))}}
  for(const lf of[0,1]){const F=fr(lf?[E1,L1]:[R1,E0],PT-.05,H1,.75),c=F.L/2;at(...E0);stone();bake(()=>wall(F,0,F.L,PT-.02,27.36,colOps(c,.5),0,K(5+lf,.7)));column(F,c,.5)}
  {const F=fr([E0,E1],PT-.05,H1,.75),c=F.L/2,x=w.we>5?2.35:2.1;at(...E0);stone();const C=[-x,0,x].map(v=>c+v);bake(()=>wall(F,0,F.L,PT-.02,27.36,C.flatMap(v=>colOps(v,.5)),0,(i)=>i===0||i===3?21:22));for(const v of C)column(F,v,.5);
    slots(F,C,28.18,28.74,.07,5,.58)}}
// balusters standing in openings of a parapet: dark slots between square posts
function slots(F,C,y0,y1,d,n,w){if(low){for(const c of C){set(MAT.PLAIN,[96,90,80]);B.panel(F,c-w,c+w,y0,y1,d+.03)}return}for(const c of C){set(MAT.PLAIN,[58,54,48]);B.panel(F,c-w,c+w,y0,y1,d+.025);plain(.98);const st=2*w/n;for(let i=0;i<n;i++){const x=c-w+(i+.5)*st;B.box(F,x-.055,x+.055,y0,y1,d+.02,d+.075,'flr')}}}
function upper(w){const Q=pathUp(w);
  const F2=(i,res=.8)=>fr([Q[i],Q[i+1]],28.3,H2,res);
  for(const lf of[0,1]){const i=lf?8:0,F=F2(i),S=s=>lf?w.k-s:s-w.in[0],{o}=flank(w,lf);at(...Q[i]);stone();const ops=o.filter(q=>q.s<w.k-.7).flatMap(q=>[{c:S(q.s),w:q.w+.03,y0:29.6,y1:31.72},{c:S(q.s),w:q.w+.03,y0:32.95,y1:34.28}]);bake(()=>wall(F,0,F.L,28.4,34.32,ops));for(const q of ops)win(F,q);
    const G2=F2(lf?7:1);bake(()=>B.panel(G2,0,G2.L,28.4,34.32));
    const j=lf?6:2,E=F2(j),s0=w.ue-w.uc,T=s=>lf?s0-s:s-w.k,C=(w.gr?[w.e-5,w.e-8]:[w.e-5.35]).map(T),op=C.flatMap(c=>[{c,w:.5,y0:29.6,y1:31.1},{c,w:.5,y0:32.3,y1:33.7}]);stone();bake(()=>wall(E,0,E.L,28.4,34.32,op));for(const q of op)win(E,q)}
  for(const i of[3,5]){const F=F2(i);bake(()=>B.panel(F,0,F.L,28.4,34.32))}
  {const F=F2(4),c=F.L/2,x=w.gr?2.38:2.0,C=[-x,0,x].map(v=>c+v);stone();const op=C.flatMap(v=>[{c:v,w:.6,y0:29.7,y1:31.4},w.gr?{c:v,w:.64,y0:32.45,y1:33.25,g:1}:{c:v,w:.58,y0:32.85,y1:34.05}]);bake(()=>wall(F,0,F.L,28.4,34.32,op));for(const q of op){if(!q.g){win(F,q);continue}stone();bake(()=>reveal(F,q,.3));set(MAT.PLAIN,[74,68,60]);B.panel(F,q.c-q.w,q.c+q.w,q.y0,q.y1,-.29);
      // stone tracery of crossing curves low in the opening
      if(!low){plain(.95);const n=5,hh=.52;for(let i=-1;i<n;i++)for(const e of[1,-1]){const X=(t,o)=>Math.max(q.c-q.w,Math.min(q.c+q.w,q.c-q.w+2*q.w/n*(i+1+e*(.5*(1-cos(PI*t))-.5)+.0)+o)),Y=t=>q.y0+t*hh;for(let k=0;k<3;k++){const a=k/3,b=(k+1)/3;B.q(F,[X(a,-.022),Y(a),-.2],[X(a,.022),Y(a),-.2],[X(b,.022),Y(b),-.2],[X(b,-.022),Y(b),-.2],[0,0,1])}}}}
    slots(F,C,35.1,35.66,.07,w.gr?6:5,w.gr?.74:.62)}
  // flagstaffs on the slanted corners
  for(const lf of[0,1]){const a=lf?[w.ue-w.uc,w.uh]:[w.ue-w.uc,-w.uh],z=lf?[w.ue,w.uw]:[w.ue,-w.uw],m=[(a[0]+z[0])/2,(a[1]+z[1])/2],d=[Math.abs(a[1]-z[1]),(lf?1:-1)*w.uc],l=hyp(...d),q=w.m(m[0]+d[0]/l*.45,m[1]+d[1]/l*.45),p=P(...q),i=w.m(...m),s=low?5:8;at(...q);set(MAT.PLAIN,[222,214,190]);B.lathe(...p,[[.09,31.5],[.085,36],[.07,38.5],[.05,41],[.09,41.05],[.1,41.15],[0,41.28]],s);
    plain(.8);cub(q[0]-.17,q[0]+.17,q[1]-.17,q[1]+.17,31.2,31.62,'');set(MAT.PLAIN,IRON);cub(Math.min(q[0],i[0])-.09,Math.max(q[0],i[0])+.09,Math.min(q[1],i[1])-.09,Math.max(q[1],i[1])+.09,35.0,35.14,'')}}
function top(w){const Q=pathTop(w);const{o}=flank(w,0);
  for(let i=0;i<7;i++){const F=fr([Q[i],Q[i+1]],35.2,H3,.9);at(...Q[i]);stone();const long=i===0||i===6,mid=i===3,fr2=i===2||i===4;let op=[];const s=p=>i<3?p-(i===0?4:w.k-4.05):(i===6?w.k-4.05-p:w.k-.35-p);
    if(long)op=o.filter(q=>q.s<w.k-4.5).map(q=>({c:s(q.s),w:.5,y0:36.55,y1:37.75}));else if(fr2)op=[1.05,2.75].map(c=>({c,w:.5,y0:36.55,y1:37.8}));else if(mid)op=[];
    bake(()=>wall(F,0,F.L,35.2,38.13,op.filter(q=>q.c>.6&&q.c<F.L-.6)));for(const q of op)if(q.c>.6&&q.c<F.L-.6)win(F,q)}}
// ---- the tower
const TS=[// rectangles [a0,a1,b0,b1,h0,h1]
  [-12.6,4.8,-7.2,1.9,35,46.4],[-9.6,1.75,-12.3,7.6,35,44.35],[-9.1,2.1,-7.9,3.0,43,54.35],[-8.3,1.65,-9.85,5.0,43.5,52.55],[-8.9,2.1,-7.55,2.5,54,56.2],[-8,1,-7,1.9,56,58.55]];
const rect=([a0,a1,b0,b1])=>[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
function tower(){const ring=(i,pr)=>{plain();at(-3.5,-2.5);run(rect(TS[i]),pr)},walls=(i,h0,h1,ops={})=>{const R=rect(TS[i]);for(let j=0;j<4;j++){const F=fr([R[j],R[(j+1)%4]],h0,h1,.8);at(...R[j]);stone();const o=ops[j]?ops[j](F.L):[];bake(()=>wall(F,0,F.L,h0,h1,o));ops['f'+j]?.(F);for(const q of o)if(!q.x)win(F,q)}};
  const w=(c,hw,y0,y1)=>({c,w:hw,y0,y1});
  walls(0,35,45.0,{0:L=>[w(L-1.2,.45,39.2,41.2),w(1.4,.45,39.2,41.2)],2:L=>[w(1.2,.28,38.6,41.4),w(L-1.4,.45,39.2,41.2)],1:L=>[w(L/2-1,.5,40,41),w(L/2+1.4,.5,40,41)],3:L=>[w(L/2-1,.5,40,41),w(L/2+1.4,.5,40,41)]});
  walls(1,35,43.2,{1:L=>[w(1.4,.45,39.2,41.2),w(L-1.5,.4,38.9,41.2)],3:L=>[w(1.4,.45,39.2,41.2),w(L-1.5,.4,38.9,41.2)],2:L=>[w(3,.28,41.9,42.4)],0:L=>[w(3,.28,41.9,42.4)]});
  ring(0,[[0,44.1],[.1,44.12],[.1,44.5],[.04,44.54],[.04,44.9],[.12,44.94],[.12,45.1],[.05,45.14],[.05,46.3],[.09,46.32],[.09,46.42],[-.35,46.43],[-.35,45.6]]);
  ring(1,[[0,43.1],[.14,43.12],[.14,43.32],[.05,43.36],[.05,44.2],[.1,44.22],[.1,44.37],[-.35,44.38],[-.35,43.3]]);
  const sm={1:L=>[w(L/2-.1,.24,49.9,50.55)],3:L=>[w(L/2+.1,.24,49.9,50.55)]};walls(2,43.3,51.15,sm);
  const COR=[[0,51.1],[.12,51.14],[.12,51.28],[.3,51.34],[.3,51.5],[.1,51.58],[.1,51.9],[.05,51.94]];
  ring(2,[...COR,[.05,54.1],[.1,54.14],[.1,54.33],[-.5,54.36]]);
  // the two open loggias, north-west and south-east
  for(const j of[0,2]){const R=rect(TS[3]),F=fr([R[j],R[j+1]],43.5,51.15,.6),L=F.L,s=a=>j===2?1.65-a:a+8.3,o={c:s(-3.26),w:2.81,y0:45.95,y1:50.6};at(...R[j]);stone();bake(()=>{wall(F,0,L,43.5,51.15,[o]);const D=1.95,a=o.c-o.w,z=o.c+o.w;reveal(F,o,D);B.panel(F,a,z,o.y0,o.y1,-D,[.5,.5,.3,.3])});
    for(const c of[o.c-.95,o.c+.95]){const g=F.at(c,-.32),n=low?8:14;plain();B.lathe(g[0],g[1],[[.36,o.y0],[.36,o.y0+.12],[.285,o.y0+.14],[.265,50.02],[.3,50.06],[.3,50.16],[.27,50.18],[.27,50.34],[.33,50.38],[.33,50.6]],n)}
    set(MAT.PLAIN,[40,42,44]);B.panel(F,o.c-.42,o.c+.42,46,48.4,-1.94);glass(B,F,o.c-.36,o.c+.36,46.05,48.35,-1.92,10,ns(),FRM,{});glass(B,F,o.c-.3,o.c+.3,49.1,49.75,-1.92,10,ns(),FRM,{});
    if(!low){plain();B.box(F,o.c-o.w-.1,o.c+o.w+.1,50.6,50.72,0,.03,'fb');for(const e of[-1,1])B.box(F,o.c+e*(o.w+.05)-.05,o.c+e*(o.w+.05)+.05,45.95,50.7,0,.03,'flr');set(MAT.PLAIN,IRON);for(const y of[46.5,46.95])B.box(F,o.c-o.w,o.c+o.w,y-.02,y+.02,-.2,-.16,'ftb')
      plain(.8);for(const e of[-2.6,-.9,.9,2.6]){B.box(F,o.c+e-.2,o.c+e+.2,51.95,52.35,.05,.09,'flr')}}}
  for(const j of[1,3]){const R=rect(TS[3]),F=fr([R[j],R[(j+1)%4]],43.5,51.15,.8);stone();bake(()=>B.panel(F,0,F.L,43.5,51.15))}
  ring(3,[...COR,[.05,52.38],[.1,52.4],[.1,52.56],[-.4,52.58]]);
  // the clock storey and the top
  walls(4,54,56.0,{2:L=>low?[]:[w(L/2-2.05,.42,54.98,55.5),w(L/2,.8,54.98,55.5),w(L/2+2.05,.42,54.98,55.5)],0:L=>low?[]:[w(L/2-2.05,.42,54.98,55.5),w(L/2,.8,54.98,55.5),w(L/2+2.05,.42,54.98,55.5)],
    f1:F=>clock(F,F.L/2,54.45),f3:F=>clock(F,F.L/2,54.45),f2:F=>cons(F),f0:F=>cons(F)});
  ring(4,[[0,55.88],[.06,55.92],[.06,56.06],[.12,56.1],[.12,56.24],[-.6,56.26]]);walls(5,56,58.4);ring(5,[[0,58.34],[.07,58.37],[.07,58.55],[-.35,58.56],[-.35,57.4]]);
  plain(.9);for(const[i,h]of[[0,45.7],[1,43.25],[2,54.3],[3,52.5],[4,56.2],[5,57.35]])poly(rect(TS[i]).map(([a,b])=>[a+(a<-3?.1:-.1),b+(b<-2?.1:-.1)]),h);
  // the great flagstaff with its stays
  at(-3.1,-2.5);const p=P(-3.1,-2.5);set(MAT.PLAIN,[226,224,216]);B.lathe(...p,[[.2,57.3],[.2,61],[.17,61.05],[.15,67],[.11,67.05],[.08,75.9],[.14,75.95],[.14,76.15],[0,76.3]],low?6:10);if(!low){set(MAT.PLAIN,[120,120,118]);for(const[a,b]of[[.6,-6.6],[.6,1.5],[-7.6,-6.6],[-7.6,1.5]])for(const h of[61.5,67.5])for(const o of[[.012,0],[0,.012]])face([[a-o[0],b-o[1],57.5],[a+o[0],b+o[1],57.5],[-3.1+o[0],-2.5+o[1],h],[-3.1-o[0],-2.5-o[1],h]],[o[1],-o[0],0])}}
function cons(F){if(low)return;plain();const L=F.L;for(const e of[-1.24,1.24]){const c=L/2+e;B.box(F,c-.26,c+.26,55.38,55.66,0,.3,'flrtb');B.box(F,c-.2,c+.2,55.12,55.38,0,.2,'flrb');B.box(F,c-.15,c+.15,54.9,55.12,0,.12,'flrb')}}
// open iron dial: two rings, twelve numerals as bars, hands at ten past ten
function clock(F,c,h){const R=1.17,n=low?16:32,d=.11;set(MAT.PLAIN,[54,56,56]);const ring=(r0,r1)=>{for(let i=0;i<n;i++){const t=2*PI*i/n,u=2*PI*(i+1)/n,Q=(v,r,e)=>[c+cos(v)*r,h+sin(v)*r,e];B.q(F,Q(t,r0,d),Q(u,r0,d),Q(u,r1,d),Q(t,r1,d),[0,0,1]);if(!low){const m=(t+u)/2;B.q(F,Q(t,r1,0),Q(u,r1,0),Q(u,r1,d),Q(t,r1,d),[cos(m),sin(m),0],'s');B.q(F,Q(t,r0,0),Q(u,r0,0),Q(u,r0,d),Q(t,r0,d),[-cos(m),-sin(m),0],'s')}}};
  ring(R-.07,R);ring(R*.64-.035,R*.64);if(!low)ring(R*.33-.035,R*.33);const bar=(a,r0,r1,w0,w1=w0,e=d)=>{const X=[sin(a),cos(a)],Y=[X[1],-X[0]],p=(r,w)=>[c+X[0]*r+Y[0]*w,h+X[1]*r+Y[1]*w,e];B.q(F,p(r0,-w0),p(r0,w0),p(r1,w1),p(r1,-w1),[0,0,1])};for(let i=0;i<12;i++)bar(i*PI/6,R*.64,R*.94,i%3?.022:.034);bar(305*PI/180,-.15,.62,.06,.03,d+.03);bar(PI/3,-.2,.98,.045,.02,d+.05)}
// ---- bridges: a wall with a tall round arch closes each corner of the cross at the height of the first parapet
const J=[['NE','NW'],['NW','SW'],['SW','SE'],['SE','NE']].map(([x,y])=>({a:W[x].m(W[x].in[1],W[x].hw),b:W[y].m(W[y].in[0],-W[y].hw),x:W[x],y:W[y]}));
function bridge(j){const F=fr([j.a,j.b],PT-.3,H1,.7),L=F.L,o={c:L/2,w:Math.min(1.15,L/2-.5),y0:PT-.3,y1:27.15};o.r=o.w;at(...j.a);stone();bake(()=>{wall(F,0,L,PT-.3,27.36,[o]);reveal(F,o,1.1);B.panel(F,0,L,27.3,H1,-1.1)});
  // the walls behind it
  const m=(w,s,t)=>w.m(s,t),{x,y}=j,c0=m(x,x.in[1],x.t2-(x.tl||0)),c2=m(y,y.in[0],-y.t2),cc=Math.abs(c0[0]-j.a[0])<.01?[c2[0],c0[1]]:[c0[0],c2[1]],Q=[j.a,c0,cc,c2,j.b];
  for(let i=0;i<4;i++){const G2=fr([Q[i],Q[i+1]],11.8,38.2,1),l=G2.L;if(l<.05)continue;set(MAT.ASHLAR,[104,95,82]);const op=[];if(l>1.6&&i>0&&i<3)for(const[y0,y1]of[...ROW,R5,[29.5,31],[32.6,33.9],[36.4,37.5]])op.push({c:l/2,w:Math.min(.5,l/2-.3),y0,y1});bake(()=>{wall(G2,0,l,11.8,28.9,op.filter(q=>q.y0<28.9));stone(.96);wall(G2,0,l,28.9,38.12,op.filter(q=>q.y0>28.9))});for(const q of op)light(G2,q.c,q.w,q.y0,q.y1,-.04)}
  plain();poly([j.a,j.b,...[[j.b,-1.1],[j.a,-1.1]].map(([p,d])=>{const g=[j.b[0]-j.a[0],j.b[1]-j.a[1]],q=hyp(...g);return[p[0]+g[1]/q*d,p[1]-g[0]/q*d]})],H1-.02)}
// ---- the low block filling the corners of the cross
const say=(F,c,y,H,t,col,d=.01,fn='sans',sq=1)=>{const e=ctx.txt(t,fn);if(!e)return;const w=e.w/64*H*sq;sign(B,F,c-w/2,c+w/2,y-H/2,y+H/2,d,e,col);B.flag=0};
const spaced=(F,c,y,H,t,col,W,d)=>{const n=t.length,st=W/(n-1);[...t].forEach((q,i)=>{if(q!==' ')say(F,c-W/2+i*st,y,H,q,col,d)})};
// Underground roundel lying on a wall: ring, bar and name
function roundel(F,c,h,R,d,o={}){const n=low?16:28,r=R*.66,q=(v,k,e)=>[c+cos(v)*k,h+sin(v)*k,e],T=o.t??.05;if(o.disc){set(MAT.PLAIN,WHITE);for(let i=0;i<n;i++){const t=2*PI*i/n,u=2*PI*(i+1)/n,m=(t+u)/2;B.q(F,q(t,0,d),q(t,r+.01,d),q(u,r+.01,d),q(u,0,d),[0,0,1])}}
  set(MAT.PLAIN,RED);for(let i=0;i<n;i++){const t=2*PI*i/n,u=2*PI*(i+1)/n,m=(t+u)/2;B.q(F,q(t,r,d+T),q(u,r,d+T),q(u,R,d+T),q(t,R,d+T),[0,0,1]);if(!low&&!o.disc){B.q(F,q(t,R,d),q(u,R,d),q(u,R,d+T),q(t,R,d+T),[cos(m),sin(m),0],'s');B.q(F,q(t,r,d),q(u,r,d),q(u,r,d+T),q(t,r,d+T),[-cos(m),-sin(m),0],'s')}}
  set(MAT.PLAIN,BLUE);const w=R*(o.bw||1.38),b=R*.27;B.box(F,c-w,c+w,h-b,h+b,d+T,d+T+.04,'flrtb');say(F,c,h,b*1.55,'UNDERGROUND',WHITE,d+T+.065,'sans',(w*1.84)/(Math.max(1,ctx.txt('UNDERGROUND','sans')?.w||1)/64*b*1.55))}
// double-sided lit roundel on a staff standing out from the wall
function flagsign(F,s,h,y0,y1){const d0=.28,R=.62,c=d0+.1,A=F.at(s,c-R*1.3),Z=F.at(s,c+R*1.3);at(...inv(A[0],A[1]));const p=F.at(s,c),n=low?16:28;for(const e of[0,1]){const G2=new Frame(e?[[Z[0],Z[1]],[A[0],A[1]]]:[[A[0],A[1]],[Z[0],Z[1]]]);G2.R=null;const L=G2.L;roundel(G2,L/2,h,R,.14,{disc:1,t:.004,bw:1.18});if(!e){set(MAT.PLAIN,[206,208,210]);for(let i=0;i<n;i++){const t=2*PI*i/n,u=2*PI*(i+1)/n,m=(t+u)/2,q=(v,x)=>[L/2+cos(v)*(R+.03),h+sin(v)*(R+.03),x];B.q(G2,q(t,-.16),q(u,-.16),q(u,.145),q(t,.145),[cos(m),sin(m),0],'s')}}}
  set(MAT.PLAIN,[214,214,212]);B.lathe(p[0],p[1],[[.045,y0],[.045,h-R],[.045,h+R],[.035,y1],[.05,y1+.02],[0,y1+.1]],6);B.box(F,s-.03,s+.03,y0+.06,y0+.14,0,c,'lrtb')}
const PR1=[[0,8.26],[.17,8.28],[.17,8.64],[.05,8.7],[.05,8.97],[0,9]],PR2=[[0,9.36],[.12,9.38],[.12,9.53],[0,9.56]],PR3=[[0,11.12],[.24,11.16],[.24,11.46],[.15,11.5],[.15,11.84],[.07,11.88],[.07,12.34],[.13,12.37],[.13,12.5],[-.3,12.51],[-.3,11.9]];
const V=(x,y)=>inv(x,y),corner=w=>pathLow(w).slice(1,5);
const PORT=[-5.67,28.96],PE=[.58,24.4];
// closed outline of the low block, anticlockwise, starting at the south-west
const SWC=[-38.35,-9.0],N1=[W.NE.m(32.22,7.38),W.NW.m(22.82,-7.23)];
// the long fronts stand back from the corners of the arms: a short return of the arm's flank shows at each end
const IN=1.05,ret=(w,lf)=>w.m(w.e-w.cd-IN,lf?w.hw:-w.hw);
const LOWP=()=>{const[a,b]=corner(W.NE).slice(0),se=corner(W.SE),ne=corner(W.NE),nw=corner(W.NW),sw=corner(W.SW);return{sw,se,ne,nw,path:[sw[0],sw[1],SWC,...se,ret(W.SE,1),ret(W.NE,0),...ne,ret(W.NE,1),ret(W.NW,0),nw[0],nw[1],PE,PORT]}};
// shop glass in a dark steel frame
function shop(F,a,z,y0,y1,d,k){set(MAT.PLAIN,IRON);B.panel(F,a,z,y0-.55,y1,d);glass(B,F,a+.07,z-.07,y0,y1-.72,d+.02,3,ns(),[34,36,38],{});glass(B,F,a+.07,z-.07,y1-.62,y1-.06,d+.02,3,ns(),[34,36,38],{});if(!low){B.box(F,a,z,y0-.06,y0,d,d+.07,'ftb');B.box(F,a,z,y1-.72,y1-.62,d,d+.06,'ftb')}}
// one street front between two arms: n bays of granite columns each side of a stone doorway with carving over it
function front(p0,p1,o={}){const F=frW([p0,p1],G-.3,PT,.55),L=F.L,c=o.c??L/2,k=o.k??1,st=2.46*k,m=F.at(c,0);B.sel(m[0],m[1],'hero');const wi=[];for(const e of[-1,1])for(let i=0;i<8;i++){const s=c+e*((o.w0??4.6*k)+(o.wp??st)*i);if(s>.85&&s<L-.85)wi.push({c:s,w:.58,y0:9.56,y1:11.06})}
  stone();{const q=SOOT;SOOT=.55;bake(()=>wall(F,0,L,8.28,11.2,wi,0,()=>11));SOOT=q}for(const q of wi){win(F,q,.24);if(!low&&!o.plain){stone(1.05)}}
  const D=.74,pl=o.pl||3.2,bays=[];const half=e=>{const a=c+e*1.66,z=e<0?o.p0??pl:L-(o.p1??pl),n=o.bays??Math.max(1,Math.round(Math.abs(z-a-e*.9)/st)),s0=a+e*.9,w=(z-s0)/n;return{a,z,s0,w,n}};
  if(o.plain){const ws=wi.map(q=>({c:q.c,w:.62,y0:5.3,y1:7.3}));bake(()=>wall(F,0,L,G-.3,8.3,ws));for(const q of ws)win(F,q,.24,1);return F}
  const H=[half(-1),half(1)];stone(.97);bake(()=>{// plain ends, piers by the door, lintel over the columns, the wall behind
    {const q=SOOT;SOOT=.5;strip(F,0,H[0].z,G-.3,8.3,0,9.5);strip(F,H[1].z,L,G-.3,8.3,0,9.5);SOOT=q}for(const h of H){const a=Math.min(h.a,h.s0),z=Math.max(h.a,h.s0);B.panel(F,a,z,G-.3,8.3,0);B.box(F,a,z,G-.3,7.86,-D,0,'lr')}
    B.box(F,H[0].z-.01,H[0].z,G-.3,7.86,-D,0,'r');B.box(F,H[1].z,H[1].z+.01,G-.3,7.86,-D,0,'l');
    for(const[a,z]of[[H[0].z,H[0].s0],[H[0].a,H[1].a],[H[1].s0,H[1].z]]){B.panel(F,a,z,7.86,8.3,0);B.q(F,[a,7.86,0],[z,7.86,0],[z,7.86,-D],[a,7.86,-D],[0,-1,0],'t',[.6,.6,.35,.35]);B.panel(F,a,z,G-.3,7.86,-D,[.5,.5,.5,.5])}});
  set(MAT.GRANITE,GRD);for(const[a,z]of[[0,H[0].z],[H[1].z,L]])B.box(F,a,z,G-.3,4.75,0,.04,'ft');
  for(const h of H)for(let i=0;i<h.n;i++){const a=h.s0+h.w*i,z=a+h.w,x=Math.min(a,z)+.16,y=Math.max(a,z)-.16;if(i===2){// a side door in a stone surround
        stone(.9);const q=(x+y)/2;B.box(F,x,q-.62,G,7.86,-D,-.5,'fr');B.box(F,q+.62,y,G,7.86,-D,-.5,'fl');B.box(F,q-.62,q+.62,6.55,6.95,-D,-.5,'fb');set(MAT.PLAIN,[38,36,34]);B.panel(F,q-.62,q+.62,G,6.55,-D+.03);B.panel(F,q-.62,q+.62,6.95,7.86,-D+.03);if(!low)glass(B,F,q-.5,q+.5,4.5,6.4,-D+.05,5,ns(),[30,30,30],{})}
      else shop(F,x,y,4.75,7.84,-D+.05);if(i<h.n-1)pillar(F,z)}
  bake(()=>{stone();B.box(F,0,.01,G-.3,7.3,-1.3,0,'l');B.box(F,L-.01,L,G-.3,7.3,-1.3,0,'r')});
  // middle door
  for(const e of[-1,1])pillar(F,c+e*1.34);stone(.92);B.box(F,c-1.2,c-.75,G,7.86,-D,-.45,'fr');B.box(F,c+.75,c+1.2,G,7.86,-D,-.45,'fl');B.box(F,c-.75,c+.75,6.6,7.1,-D,-.45,'fb');set(MAT.PLAIN,[40,34,30]);B.panel(F,c-.75,c+.75,G,7.86,-D+.04);glass(B,F,c-.7,c+.7,4.15,6.55,-D+.06,5,ns(),[44,38,32],{});
  // the pier behind the carving, and its bed
  plain(.97);if(o.art){B.box(F,c-1.54,c+1.54,8.6,9.5,0,.62,'flrt');B.box(F,c-1.9,c+1.9,8.16,8.74,0,1.22,'flrtb');B.box(F,c-1.5,c+1.5,7.95,8.16,0,.7,'flrb');drips(F,c-1.85,c+1.85,8.74,.5,1.222,.09);drips(F,c-1.5,c-1,9.5,.4,.622,.09);drips(F,c+1,c+1.5,9.5,.4,.622,.09);
    const g=F.at(c,.02);ctx.statues.push({k:o.art,fig:1,x:g[0],y:g[1],h:8.74,hd:(Math.atan2(F.nx,F.ny)*180/PI+360)%360,s:1,look:CARVE})}
  return F}
function pillar(F,s){const g=F.at(s,-.27);set(MAT.GRANITE,[126,125,121]);B.lathe(g[0],g[1],[[.28,G-.1],[.28,4.12],[.235,4.16],[.215,7.38],[.225,7.42],[.225,7.5]],low?8:14);B.box(F,s-.245,s+.245,7.5,7.87,-.515,-.01,'flrb')}
// the foot of an arm: strings and first-floor windows round the end, the corner cut away below and the wall hanging over it
function foot(w,kind){const[R1,E0,E1,L1]=corner(w),un=(a,b)=>{const l=hyp(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]},e=un(E0,E1),cut=kind==='plain'?0:1.45;
  for(const lf of[0,1]){if(kind==='petty'&&lf)continue;const A=lf?E1:R1,Z=lf?L1:E0,F=fr([A,Z],7.2,PT,.6),c=F.L/2;at(...A);stone();const o=[{c,w:.56,y0:9.55,y1:11.05}];bake(()=>wall(F,0,F.L,7.2,11.2,o,0,()=>12.5));win(F,o[0]);if(kind==='petty'){stone();B.box(F,F.L-.01,F.L,G-.3,PT,-.45,0,'r')}
    if(cut){const C=lf?[E1[0]-e[0]*cut,E1[1]-e[1]*cut]:[E0[0]+e[0]*cut,E0[1]+e[1]*cut],g=lf?[C,Z]:[A,C],I=.5,K=fr(g,G-.3,7.25,.5),k=K.L/2;stone();const q=[{c:k,w:.68,y0:4.8,y1:6.65}];bake(()=>{wall(K,0,K.L,G-.3,7.25,kind==='petty'?[]:q,-I,()=>11)});if(kind!=='petty'){shop(K,k-.68,k+.68,4.85,6.65,-I-.05)}
        set(MAT.GRANITE,GRD);B.box(K,0,K.L,G-.3,4.8,-I,-I+.05,'ft');if(kind==='petty')board(K,k-.36,-I)
        stone(.8);{const n=[F.p[1][0]-F.p[0][0],F.p[1][1]-F.p[0][1]],T=lf?[E1,L1,C]:[R1,E0,C],m=w.m(w.e-5,0),q=T.map(p=>{const l=hyp(m[0]-p[0],m[1]-p[1]);return[p[0]+(m[0]-p[0])/l*.9,p[1]+(m[1]-p[1])/l*.9]});face([[...T[0],7.2],[...T[1],7.2],[...T[2],7.2]],[0,0,-1],.62);face([[...Z,7.2],[...A,7.2],[...q[lf?1:0],7.2],[...q[2],7.2]],[0,0,-1],.5)}}
    else{const q=[{c,w:.56,y0:5.2,y1:7.2}];stone();bake(()=>wall(F,0,F.L,G-.3,7.21,q));win(F,q[0],.22,1)}}
  if(kind==='petty')return;const F=fr([E0,E1],G-.3,PT,.5),L=F.L,c=L/2;at(...E0);
  if(kind==='plain'){stone();const q=[-2.1,0,2.1].flatMap(v=>[{c:c+v,w:.56,y0:5.2,y1:7.2},{c:c+v,w:.56,y0:9.55,y1:11.05}]);bake(()=>wall(F,0,L,G-.3,11.2,q));for(const o of q)win(F,o,.22,o.y0<6?1:10);return}
  if(kind==='plaindoor'){stone();const x=2.05,q=[-x,0,x].map(v=>({c:c+v,w:.72,y0:9.55,y1:10.85})),d=[-x,0,x].map(v=>({c:c+v,w:.82,y0:G-.02,y1:7.75}));bake(()=>{wall(F,cut,L-cut,G-.3,8.3,d);wall(F,0,L,8.28,11.2,q);B.panel(F,0,cut,7.2,8.3);B.panel(F,L-cut,L,7.2,8.3)});grilles(F,q);for(const o of d){stone();reveal(F,o,.7);doors(F,o,-.68)}return}
  // Broadway: the station
  const gr=[-2.29,0,2.25].map((v,i)=>({c:c+v,w:.85,y0:9.55,y1:10.82})),x0=c-3.6,x1=c+3.55;stone();bake(()=>{wall(F,0,L,8.28,11.2,gr,0,()=>12.5);strip(F,0,x0,7.2,8.3,0,12.5);strip(F,x1,L,7.2,8.3,0,12.5);strip(F,cut,x0,G-.3,7.21,0,11);strip(F,x1,L-cut,G-.3,7.21,0,11)});grilles(F,gr);
  const D=1.5,y=7.77;set(MAT.GRANITE,GR);bake(()=>{B.box(F,x0,x0+.48,G,8.28,-.6,.05,'flr');B.box(F,x1-.48,x1,G,8.28,-.6,.05,'flr');B.box(F,x0+.48,x1-.48,y,8.28,-.6,.05,'fb')});
  const a=x0+.48,z=x1-.48,cs=[c-1.14,c+1.1];for(const s of cs){const g=F.at(s,-.26);set(MAT.GRANITE,GR);B.lathe(g[0],g[1],[[.25,4.2],[.25,7.38],[.235,7.42],[.235,7.48],[.27,7.5]],low?8:16);B.box(F,s-.25,s+.25,7.5,7.79,-.52,-.01,'flrb')}
  set(MAT.PLAIN,[30,30,32]);B.panel(F,a,z,6.5,y,-.5);for(const[p,q]of[[a,cs[0]-.25],[cs[0]+.25,cs[1]-.25],[cs[1]+.25,z]]){const m=(p+q)/2;glass(B,F,p+.05,q-.05,6.56,y-.05,-.48,3,ns(),[36,36,38],{});
    // the shopping arcade's mark on the lights over the doors
    set(MAT.PLAIN,[38,70,160]);B.q(F,[m-.28,7.0,-.46],[m,6.78,-.46],[m+.28,7.0,-.46],[m,7.22,-.46],[0,0,1]);if(!low){set(MAT.PLAIN,[214,220,228]);for(const[u,v,t]of[[-.13,.1,.26],[-.03,.12,.4],[.09,.1,.28]])B.panel(F,m+u-v/2,m+u+v/2,7.1,7.1+t,-.455)}say(F,m,6.97,.15,'55 BROADWAY',WHITE,-.45);
    set(MAT.PLAIN,[26,27,29]);for(const e of[-1,1]){B.box(F,e<0?p:q-.06,e<0?p+.06:q,4.2,6.5,-1.3,-.45,'flr')}}
  // the dark hall behind open doors
  set(MAT.PLAIN,[32,30,28]);B.panel(F,a,z,4.2,6.5,-3.2);B.q(F,[a,6.5,-.5],[z,6.5,-.5],[z,6.5,-3.2],[a,6.5,-3.2],[0,-1,0],'t',.5&&[.5,.5,.4,.4]);B.q(F,[a,4.2,-.5],[a,4.2,-3.2],[a,6.5,-3.2],[a,6.5,-.5],[1,0,0],'s');B.q(F,[z,4.2,-.5],[z,4.2,-3.2],[z,6.5,-3.2],[z,6.5,-.5],[-1,0,0],'s');set(MAT.YORK,[150,144,132]);B.q(F,[a,4.2,.1],[z,4.2,.1],[z,4.2,-3.2],[a,4.2,-3.2],[0,1,0],'t');glass(B,F,a+.3,z-.3,4.25,6.3,-3.18,5,ns(),[30,28,26],{});
  const hp=F.at(c,-1.6);ctx.glow.push([hp[0],hp[1],6.1,.9]);set(MAT.GRANITE,[96,95,93]);for(const[h,d]of[[4.06,.75],[4.2,.4]])B.box(F,x0-.5,x1+.5,G-.3,h,0,d,'flrt');B.box(F,cut,x0,G-.3,4.8,0,.05,'ft');B.box(F,x1,L-cut,G-.3,4.8,0,.05,'ft');
  set(MAT.PLAIN,[70,66,58]);say(F,c,8.46,.3,"ST. JAMES'S PARK STATION",[92,85,73],.19,'sans',1.12);spaced(F,c,9.2,.25,'55 BROADWAY',[84,75,62],3.1,.02);set(MAT.PLAIN,[96,70,50]);if(!low)roundboss(F,c,8.84,.125,.06);
  if(!low){set(MAT.PLAIN,IRON);for(const s of[x0+.25,x1-.25]){B.box(F,s-.02,s+.02,4.2,5.05,.3,.34,'flr');B.box(F,s-.02,s+.02,5.02,5.06,-.1,.66,'flrtb');B.box(F,s-.02,s+.02,G,5.05,.62,.66,'flr')}}
  flagsign(F,.98,9.35,8.3,12.15);flagsign(F,L-.98,9.35,8.3,12.15)}
function roundboss(F,c,h,r,d){const n=10;for(let i=0;i<n;i++){const t=2*PI*i/n,u=2*PI*(i+1)/n;B.q(F,[c,h,d+.06],[c+cos(t)*r,h+sin(t)*r,d+.02],[c+cos(u)*r,h+sin(u)*r,d+.02],[c,h,d+.06],[0,0,1])}}
// bronze grilles with a fret, a small bracket between each pair
function grilles(F,G0){for(const o of G0){stone();bake(()=>reveal(F,o,.22));set(MAT.PLAIN,[46,46,44]);const a=o.c-o.w,z=o.c+o.w,w=z-a;B.panel(F,a,z,o.y0,o.y1,-.2);if(low)continue;B.c=[74,74,70];const r=(x0,x1,y0,y1)=>B.box(F,a+x0*w,a+x1*w,o.y0+y0,o.y0+y1,-.2,-.16,'ftb');for(const m of[0,1]){const X=(u,v,y0,y1)=>m?r(1-v,1-u,y0,y1):r(u,v,y0,y1);X(.04,.46,.06,.1);X(.04,.46,1.14,1.18);X(.04,.06,.1,1.14);X(.44,.46,.1,.9);X(.1,.38,.94,.98);X(.1,.12,.3,.94);X(.1,.32,.26,.3);X(.3,.32,.3,.76);X(.18,.32,.72,.76);X(.18,.2,.46,.72)}}
  for(let i=0;i<G0.length-1;i++){const s=(G0[i].c+G0[i+1].c)/2;plain();B.box(F,s-.24,s+.24,10.0,10.24,0,.34,'flrtb',.95);B.box(F,s-.2,s+.2,9.84,10.0,0,.24,'flrb',.8);B.box(F,s-.17,s+.17,9.5,9.84,0,.12,'flr',.9)}}
function doors(F,o,d){set(MAT.PLAIN,IRON);B.panel(F,o.c-o.w,o.c+o.w,o.y0,o.y1,d);glass(B,F,o.c-o.w+.05,o.c+o.w-.05,G+.05,6.4,d+.02,5,ns(),[38,38,40],{});glass(B,F,o.c-o.w+.05,o.c+o.w-.05,6.55,o.y1-.05,d+.02,3,ns(),[38,38,40],{})}
// black frame with the map and two posters
function board(F,c,d){set(MAT.PLAIN,IRON);B.box(F,c-1.6,c+1.6,4.72,6.35,d,d+.1,'flrtb');B.box(F,c-.85,c+.85,6.35,6.85,d,d+.06,'flrt');for(const[a,z,y0,y1,k]of[[-.72,.72,4.92,6.0,[214,222,226]],[-1.5,-.9,4.95,6.05,[232,226,206]],[.9,1.5,4.95,6.05,[206,222,200]]]){set(MAT.PLAIN,k);B.panel(F,c+a,c+z,y0,y1,d+.12)}
  if(!low){set(MAT.PLAIN,[120,150,190]);for(let i=0;i<4;i++)B.panel(F,c-.6,c+.6,5.15+i*.2,5.165+i*.2,d+.135);set(MAT.PLAIN,[190,60,50]);B.panel(F,c-.72,c+.72,4.92,5,d+.135)}say(F,c,6.17,.13,'UNDERGROUND',WHITE,d+.13)}
// Petty France: the station front standing across the foot of the arm
function portal(){{const q=corner(W.NW),A=fr([q[1],PE],G-.5,12.5,.5),Z=fr([q[1],q[2]],11.2,12.6,.5);at(...PE);stone();bake(()=>{B.panel(A,0,A.L,G-.5,12.5);B.panel(Z,0,Z.L,11.2,12.6)})}const E0=PE,F=fr([E0,PORT],G-.3,PT,.5),L=F.L,Y=12.1,a=1.08,z=6.83,y=6.88,c=3.82;at(...E0);stone(1.02);bake(()=>{wall(F,0,L,G-.5,7.6,[{c:(a+z)/2,w:(z-a)/2,y0:G-.5,y1:y}]);wall(F,0,L,7.6,11.1,[{c:3.94,w:3.52,y0:8.6,y1:10.5}]);B.panel(F,0,L,11.1,Y,.0)});
  {const R=[...F.p].length;plain();const Q=[E0,PORT];run(Q,[[0,11.1],[.1,11.14],[.1,11.44],[.05,11.48],[.05,11.74],[.02,11.78],[.02,12.0],[.06,12.02],[.06,12.12],[-.4,12.13],[-.4,11.5]],{open:1})}
  set(MAT.PLAIN,BLUE);B.box(F,.3,7.5,10.54,11.06,0,.12,'flrtb');say(F,c,10.8,.37,'55 BROADWAY',WHITE,.15);if(!low){B.c=[120,136,170];for(const s of[.31,1.95,5.8,7.49])B.box(F,s-.012,s+.012,10.54,11.06,.12,.13,'f')}
  // louvres
  const l0=.42,l1=7.46;set(MAT.PLAIN,[38,33,32]);B.panel(F,l0,l1,8.6,10.5,-.25);bake(()=>reveal(F,{c:3.94,w:3.52,y0:8.6,y1:10.5},.25));set(MAT.PLAIN,[58,50,48]);const n=low?6:20;for(let i=0;i<n;i++){const h=8.64+i*1.84/n,t=1.84/n;B.q(F,[l0,h,-.06],[l1,h,-.06],[l1,h+t*.8,-.2],[l0,h+t*.8,-.2],[0,.6,.8],'f')}if(!low)for(let i=0;i<8;i++){const s=l0+(l1-l0)*i/7;B.box(F,s-.03,s+.03,8.6,10.5,-.2,-.02,'flr')}
  roundel(F,c,9.5,.74,.02,{bw:1.42});plain(.86);B.box(F,.3,7.55,8.28,8.6,0,.14,'flrtb');B.box(F,.3,7.55,7.95,8.28,0,.05,'f');
  // canopy
  set(MAT.PLAIN,BLUE);B.box(F,.22,8.0,7.24,7.76,1.3,1.42,'flrtb');for(const s of[.22,7.88])B.box(F,s,s+.12,7.24,7.76,0,1.3,'lrtb');say(F,3.95,7.5,.25,"ST. JAMES'S PARK STATION",WHITE,1.45);set(MAT.PLAIN,[90,92,94]);B.q(F,[-.0,7.7,0],[7.95,7.7,0],[7.95,7.7,1.35],[-.0,7.7,1.35],[0,1,0],'t');set(MAT.PLAIN,[226,224,210]);B.q(F,[-.0,7.3,0],[7.95,7.3,0],[7.95,7.3,1.35],[-.0,7.3,1.35],[0,-1,0],'t');
  plain(.8);for(let i=0;i<(low?1:4);i++)B.box(F,-.1,7.5,7.16-i*.09,low?7.24:7.24-i*.09,0,.46-i*.11,'fb');
  // open hall: floor, dark walls, glazed inner doors
  const D=4.2;set(MAT.PLAIN,[54,48,42]);B.q(F,[a,G,0],[a,G,-D],[a,y,-D],[a,y,0],[1,0,0],'s',[.9,.5,.5,.9]);B.q(F,[z,G,0],[z,G,-D],[z,y,-D],[z,y,0],[-1,0,0],'s',[.9,.5,.5,.9]);B.q(F,[a,y,0],[z,y,0],[z,y,-D],[a,y,-D],[0,-1,0],'t',[.7,.7,.5,.5]);B.panel(F,a,z,G,y,-D);set(MAT.YORK,[120,113,101]);B.q(F,[a,G+.03,.05],[z,G+.03,.05],[z,G+.03,-D],[a,G+.03,-D],[0,1,0],'t');
  for(let i=0;i<4;i++)glass(B,F,a+.15+i*(z-a-.3)/4,a+.05+(i+1)*(z-a-.3)/4,G+.08,6.1,-D+.02,5,ns(),[46,40,34],{});set(MAT.PLAIN,[46,42,38]);B.box(F,a,z,6.35,y,-.35,-.3,'fb');spaced(F,(a+z)/2,6.6,.2,'55 BROADWAY',[196,184,156],2.0,-.28);if(!low)for(const s of[a+1.5,z-1.5]){set(MAT.PLAIN,[62,56,48]);B.box(F,s-.18,s+.18,G,6.35,-2.2,-1.84,'flr')}
  const hp=F.at((a+z)/2,-1.5);ctx.glow.push([hp[0],hp[1],6.3,1.1]);const cp=F.at(3.6,.8);ctx.glow.push([cp[0],cp[1],7.1,.6]);
  set(MAT.GRANITE,GRD);stone(.95);B.box(F,0,.01,4.6,7.2,-.6,0,'l');set(MAT.GRANITE,GRD);B.box(F,0,a,G-.5,4.6,-.5,.05,'ftrl');B.box(F,z,L,G-.5,4.6,0,.05,'ftl');
  for(const s of[.6,7.36]){set(MAT.PLAIN,IRON);B.box(F,s-.38,s+.38,4.75,6.25,-.02,.1,'flrtb');set(MAT.PLAIN,s<1?[40,150,160]:[96,110,190]);B.panel(F,s-.28,s+.28,4.95,6.05,.105)}
  flagsign(F,.3,8.95,7.8,11.85);flagsign(F,L+.02,8.95,7.8,11.85);
  poly([E0,PORT,W.NW.m(22.82,7.23),W.NW.m(20,-6)],11.7)}
function low0(){const{se,ne,nw,path}=LOWP();at(0,0);plain(.98);
  run(path,PR1,{open:1,k:KP,skip:i=>i===path.length-2});run(path,PR2,{open:1,k:KP,skip:i=>i===path.length-2});stone(1.0);run(path,PR3,{open:1,k:KR,skip:i=>i===path.length-2});
  if(!low)for(let i=0;i<path.length-1;i++){if(i===path.length-2)continue;const F=fr([path[i],path[i+1]],0,0);at(...path[i]);drips(F,.05,F.L-.05,12.34,.4,.078,.1);drips(F,.05,F.L-.05,9.35,.34,.006,.12);drips(F,.05,F.L-.05,8.64,.34,.176,.12)}
  EDGE=0;foot(W.NE,'station');SOOT=.35;foot(W.NW,'petty');SOOT=.7;foot(W.SE,'plaindoor');SOOT=1;EDGE=1;portal();
  front(P(...ret(W.SE,1)),P(...ret(W.NE,0)),{bays:5,p0:2.65,p1:2.65,w0:3.51,wp:2.37,art:'b55day'});for(const[a,b]of[[se[3],ret(W.SE,1)],[ret(W.NE,0),ne[0]],[ne[3],ret(W.NE,1)],[ret(W.NW,0),nw[0]]]){const F=fr([a,b],G-.3,PT,.6);at(...a);stone();bake(()=>wall(F,0,F.L,G-.3,11.2,[],0,()=>12.5));if(!low){set(MAT.PLAIN,[186,178,160]);const c=F.L/2+(a===se[3]||a===ne[3]?.1:-.1);B.box(F,c-.07,c+.07,9.45,PT,.2,.34,'flrb');B.box(F,c-.07,c+.07,G,8.3,.03,.17,'flr')}}
  front(P(...ret(W.NE,1)),P(...ret(W.NW,0)),{k:.87,w0:3.4,wp:2.45,art:'b55night'});front(P(...SWC),P(...se[0]),{plain:1});
  const[w0,w1]=LOWP().sw;front(P(...w1),P(...SWC),{plain:1});front(P(...w0),P(...w1),{plain:1});
  // the back: the two arms that meet over the railway go straight down behind the neighbours
  {const n=W.NW,w=W.SW,q=[n.m(22.82,7.23),n.m(n.in[1],7.23),w.m(w.in[0],-7.38),w.m(w.e-w.cd,-7.38)];for(let i=0;i<3;i++){const F=fr([q[i],q[i+1]],G-.3,PT,.8);at(...q[i]);stone(.9);bake(()=>B.panel(F,0,F.L,G-.3,PT+.1))}}
  set(MAT.ASPHALT,[120,118,112]);poly([...path.slice(0,-1),W.NW.m(22.82,7.23),W.NW.m(10,7.2)],11.9)}
function roofs(){set(MAT.ASPHALT,[150,146,136]);for(const k in W){const w=W[k];at(...w.m(w.e-6,0));poly(pathLow(w),28.3);poly(pathUp(w),35.2);poly(pathTop(w),38.8);set(MAT.GRASS,[104,116,78]);{const z=w.k-5.2;if(z>7)poly([[5.5,-w.t2+1.2],[z,-w.t2+1.2],[z,w.t2-1.2-(w.tl||0)],[5.5,w.t2-1.2-(w.tl||0)]].map(p=>w.m(...p)),38.86)}set(MAT.ASPHALT,[150,146,136])}}
function mouldings(){plain();for(const k in W){const w=W[k],L=pathLow(w),U=pathUp(w),T=pathTop(w);at(...w.m(w.e-6,0));cornice1(k);plain();run(U,CORN2,{open:1,k:KC});run(T,CORN3,{open:1,k:KC})}
  for(const j of J){at(...j.a);run([j.a,j.b],CORN1,{open:1,k:KC})}
  // the ledge at the foot of the shaft
  for(const k in W)run(pathLow(W[k]),[[.1,12.44],[.1,12.5],[0,12.53]],{open:1,all:1})}
// ---- the eight winds: [distance out along the arm, carving] on the right and the left flank of each arm
// known from photographs: north and south winds (Gill) on the east flanks of the SE and NW arms, west wind (Rabinovitch) and east wind (Wyon) on the south flanks of the NE and SW arms; the other four are stand-ins (…m)
const WIND={NE:[[22.8,'b55ww'],[22.8,'b55wem']],NW:[[16.3,'b55ws'],[16.3,'b55wnm']],SW:[[20.5,'b55wsm'],[20.5,'b55we']],SE:[[21,'b55wwm'],[21,'b55wn']]};
function carvings(){for(const k in WIND)for(const lf of[0,1]){const w=W[k],[s,n]=WIND[k][lf],t=lf?w.hw:-w.hw,F=new Frame((lf?[w.m(s+1.5,t),w.m(s-1.5,t)]:[w.m(s-1.5,t),w.m(s+1.5,t)]).map(p=>P(...p))),g=F.at(1.5,.01);ctx.statues.push({k:n,fig:1,x:g[0],y:g[1],h:27.77,hd:(Math.atan2(F.nx,F.ny)*180/PI+360)%360,s:1,look:WINDS})}}
// the second step of the first cornice stops each side of a carving
function cornice1(k){const w=W[k],L=pathLow(w),[[a],[b]]=WIND[k],hw=w.hw,P0=[L[0],w.m(a-1.2,-hw),w.m(a+1.2,-hw),...L.slice(1,5),w.m(b+1.2,hw),w.m(b-1.2,hw),L[5]];
  run(P0,CORN1,{open:1,k:KC,skip:i=>i===1||i===7});for(const i of[1,7]){run([P0[i],P0[i+1]],[...CORN1.slice(0,4),[.05,27.77],...CORN1.slice(8)],{open:1,all:1,k:[...KC.slice(0,4),S1,...KC.slice(8)]});
    const F=new Frame([P(...P0[i]),P(...P0[i+1])]),y0=27.77,y1=27.98;B.c=S2;if(!low)for(const[x,d]of[[0,1],[F.L,-1]])B.q(F,[x,y0,.05],[x,y0,.16],[x,y1,.16],[x,y1,.05],[d,0,0],'s')}}
const NUM=[23636,29651,...Array.from({length:12},(_,i)=>29917+i),...Array.from({length:11},(_,i)=>29930+i)];
function inside(x,y,m=.3){const q=inv(x,y),{path}=LOWP(),L=[...path,W.NW.m(22.82,7.23),W.NW.m(8,7.3)];let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],b=L[j];if((a[1]>q[1])!==(b[1]>q[1])&&q[0]<(b[0]-a[0])*(q[1]-a[1])/(b[1]-a[1])+a[0])c=!c;const d=[b[0]-a[0],b[1]-a[1]],t=Math.max(0,Math.min(1,((q[0]-a[0])*d[0]+(q[1]-a[1])*d[1])/(d[0]*d[0]+d[1]*d[1])));if(hyp(q[0]-a[0]-d[0]*t,q[1]-a[1]-d[1]*t)<m)return true}return c}
export function plan(c){const D=c.D;for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='broadway55';
  const T=D.pt?.tree;if(T){const k=T.map(p=>!inside(p[0],p[1],.3));D.pt.tree=T.filter((_,i)=>k[i]);if(D.th?.length===T.length)D.th=D.th.filter((_,i)=>k[i])}
  for(const k of Object.keys(D.pt||{}))if(k!=='tree'&&Array.isArray(D.pt[k]))D.pt[k]=D.pt[k].filter(p=>!(typeof p?.[0]==='number'&&inside(p[0],p[1])));
  for(const k of Object.keys(c.inst||{}))if(Array.isArray(c.inst[k]))c.inst[k]=c.inst[k].filter(v=>!(typeof v?.[0]==='number'&&inside(v[0],v[1])))}
export function build(c){ctx=c;B=c.B;low=!!B.low;B.R=null;B.flag=0;B.ao=1;B.emis=0;B.p2=0;B.bake=false;seed=1;
  low0();let i=0;for(const k in W){SOOT=W[k].so;shaft(W[k],i++);SOOT=1;upper(W[k]);top(W[k])}for(const j of J)bridge(j);tower();mouldings();roofs();carvings();
  const{path}=LOWP(),L=[...path,W.NW.m(22.82,7.23),W.NW.m(8,7.3)];L.forEach((a,i)=>{const b=L[(i+1)%L.length];ctx.colliders.push(['w',...P(...a),...P(...b)])})}
