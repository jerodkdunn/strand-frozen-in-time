// Devonshire House, Piccadilly (Carrere & Hastings with C. H. Reilly, 1924-26), survey building 25274.
// Set out from eight street photographs whose cameras were solved together with the surveyed outline (tools/measure/solve_devonshire.py).
// Ground plan: x runs east along Piccadilly from the Stratton Street corner (0..60.7), y runs back to Mayfair Place (0..48.5). Heights are metres above the sea.
// Four six-storey wings stand on the corners; between and behind them rises the tall block, a T in plan. A two-storey front with a shop order runs all the way round.
import{MAT}from'./builder.js?v=89e9b3a4';
import{claim,E}from'./lm_picc_kit.js?v=89e9b3a4';
import{ug}from'./lm_ug_kit.js?v=89e9b3a4';
import{sign}from'./facade.js?v=89e9b3a4';
export const NUM=[25274];
const CS=[-1409.47,-328],CE=[-1361.6,-290.67],CN=[-1390.68,-252.1],CW=[-1439.66,-289.72],X=60.7,Y=48.5;
const Q=(x,y)=>{const a=x/X,b=y/Y;return[0,1].map(i=>(CS[i]*(1-a)+CE[i]*a)*(1-b)+(CW[i]*(1-a)+CN[i]*a)*b)};
const line=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l];return(s,d)=>[a[0]+t[0]*s+t[1]*d,a[1]+t[1]*s-t[0]*d]};
const STONE=[206,199,183],STONEL=[212,206,191],STONED=[176,169,153],LEAD=[104,108,110],METAL=[25,25,27],BRONZE=Object.assign([38,37,36],{mt:.8}),SASH=[26,27,29],PAVE=[150,145,134];
// levels
const G=19,SP0=22.87,SP1=23.57,SH=25.4,FR0=25.6,FR1=26.4,CR=27.52,M0=28.12,M1=29.35,ST=30.15,PB=30.5,PT=31.4,FL=[[30.85,32.86],[34.2,36.1],[37.52,39.33],[40.66,42.48],[44.38,46.06],[47.9,49.45]],WC=39.98,WT=40.78,WA=44.0,HC=51.15,HT=53,HA=56.35;
// plan
const WX=12.99,WY=16.4,NX=13.55,NY=32.1,RX=6.65,RY=3.5,LK=.3,PJ=2.91,FW=.65,SW=1.09;
const PB1=[2.84,6.64,10.44],PBC=[-4,-3,-2,-1,0,1,2,3,4].map(k=>30.35+k*3.76);
const LB=48.3,LS=48.75,LM=61.76,SB=[2.82,6.49,10.1,13.73],SC=[18.35,22.2];
export const SCREEN=[15.7,22.5]; // the arched lodges of the Mayfair Place screen, measured along it
const PM=line(CN,CW),OUT=[Q(-.1,-.1),Q(X+.1,-.1),Q(X+.1,Y+.1),PM(15.3,0),PM(15.3,3.5),PM(LM-15.3,3.5),PM(LM-15.3,0),Q(-.1,Y+.1)];
export function plan(ctx){claim(ctx,NUM,'devonshire',[OUT]);
  // the station entrance and its sign are built here: the map's own sign and post for it go
  if(ctx.D.tube)ctx.D.tube=ctx.D.tube.filter(t=>t[2]!==25274&&Math.hypot(t[0]-CS[0]-7,t[1]-CS[1]+1.3)>3);
  // photographs show no lamp posts on the south side of Mayfair Place
  const near=q=>{const dx=CW[0]-CN[0],dy=CW[1]-CN[1],l=Math.hypot(dx,dy),s=((q[0]-CN[0])*dx+(q[1]-CN[1])*dy)/l,d=((q[0]-CN[0])*dy-(q[1]-CN[1])*dx)/l;return s>3&&s<58&&d>-1&&d<6.5};if(ctx.inst?.lamp)ctx.inst.lamp=ctx.inst.lamp.filter(q=>!near(q))}
export function build(ctx){
  const K=ug(ctx),{B,low,set,bake,fr,at,fine,mld,run,slab,op,wall,jamb,pane,arc,ring,disc,box,teeth,balustrade,poly,slope,post,lump,roundel}=K,PI=Math.PI,cos=Math.cos,sin=Math.sin,GH=ctx.GH,q=(...a)=>B.q(...a);
  B.R=null;B.ao=1;B.flag=0;B.emis=0;B.sel(...Q(30,0),'hero');
  const st=(k=1,m=MAT.ASHLAR)=>set(m,STONE.map(v=>v*k)),ru=(k=1)=>set(MAT.RUSTIC,STONE.map(v=>Math.min(255,v*k*1.03))),me=(c=METAL)=>set(MAT.PLAIN,c);
  const say=(F,t,c,y,H,d,col,f='hum')=>{const e=ctx.txt(t,f);if(!e)return 0;const w=e.w/64*H;sign(B,F,c-w/2,c+w/2,y-H/2,y+H/2,d,e,col);B.flag=0;return w};
  // carvings that were modelled in clay (tools/sculpt/devonshire.py), set on a wall: F, place along it, height, distance out, scale
  const LOOK=[[.60,.54,.43,1],[.55,.49,.385,.6],0,40],fig=(F,k,s,h,d,sc=1)=>{const p=F.at(s,d);ctx.statues.push({k,fig:1,x:p[0],y:p[1],h,hd:Math.atan2(F.nx,F.ny)*180/PI,s:sc,look:LOOK})};
  // the smallest leaf: a six-sided boss
  const lf=(F,s,h,rs,rh,d,x=0,t=0)=>{const c=cos(t),n=sin(t),A=B.fv(F,s,h,x+d,0,0,1,0,0,1),V=[];for(let i=0;i<6;i++){const a=i*PI/3,u=cos(a)*rs,v=sin(a)*rh,U=u*c-v*n,W=u*n+v*c,l=Math.hypot(U,W)||1;V.push(B.fv(F,s+U,h+W,x,U/l*.85,W/l*.85,.5,u,v,.5))}for(let i=0;i<6;i++)B.tri(A,V[i],V[(i+1)%6])};
  const PF=(a,b,h0,h1,res)=>fr(a,b,h0,h1,{res});
  // ------------------------------------------------------------------------------------------------ windows of the upper floors
  // rows: list of [y0,y1]; cols: centres. Draws wall a..z between h0 and h1 with the openings cut, sashes set back in them, and sills.
  function floors(F,a,z,h0,h1,cols,rows,o={}){const d=o.d||0,hw=o.hw||FW,O=[];for(const[y0,y1]of rows)for(const c of cols)if(c>a&&c<z&&y1<h1)O.push(op(c,2*hw,y0,y1));
    bake(true,()=>{if(o.zones)for(const[u,v,r]of o.zones){r?ru():st();wall(F,u,v,h0,h1,O,d)}else{o.rust?ru():st();wall(F,a,z,h0,h1,O,d)}});
    st(.96);for(const p of O){const c=(p.a+p.z)/2;at(F,c);jamb(F,p,d-.3,d);pane(F,p,d-.28,10,SASH,{fw:.82,fh:(p.y1-p.y0)*.8});if(o.sill!==0){st();box(F,p.a-.11,p.z+.11,p.y0-.15,p.y0,d,d+.1,'flrtb')}
      fine(F,c,()=>{me(SASH);const m=(p.y0+p.y1)/2;box(F,p.a,p.z,m-.035,m+.035,d-.28,d-.22,'ftb');box(F,p.a,p.a+.07,p.y0,p.y1,d-.28,d-.22,'fr');box(F,p.z-.07,p.z,p.y0,p.y1,d-.28,d-.22,'fl')});st(.96)}
    at(F,(a+z)/2);return O}
  // fan of cut stones over a square-headed window
  function fan(F,c,y,d,H=.62){if(low)return;at(F,c);for(let i=-3;i<4;i++){const w=FW+.12,u0=(i-.5)/3.5*w+.012,u1=(i+.5)/3.5*w-.012,k=1.42,t=i?H:H+.1,e=i?d+.045:d+.09;st(i%2?.97:1.01);slab(F,[[c+u0,y+.01],[c+u1,y+.01],[c+u1*k,y+t],[c+u0*k,y+t]],d,e)}}
  // moulded frame with ears round an opening
  function frame(F,c,y0,y1,hw,d,o={}){at(F,c);st(1.02);const t=o.t||.17,x=o.x||.07;box(F,c-hw-t,c-hw,y0,y1+t,d,d+x,'flr');box(F,c+hw,c+hw+t,y0,y1+t,d,d+x,'flr');box(F,c-hw,c+hw,y1,y1+t,d,d+x,'fb');if(low)return;box(F,c-hw-t-.09,c-hw-t,y1-.1,y1+t,d,d+x,'flb');box(F,c+hw+t,c+hw+t+.09,y1-.1,y1+t,d,d+x,'frb');
    fine(F,c,()=>{box(F,c-hw-t-.1,c+hw+t+.1,y1+t-.05,y1+t+.02,d,d+x+.05,'flrtb');box(F,c-hw-t-.02,c-hw-t+.05,y0,y1-.1,d,d+x+.04,'flr');box(F,c+hw+t-.05,c+hw+t+.02,y0,y1-.1,d,d+x+.04,'flr')})}
  // ------------------------------------------------------------------------------------------------ the shop order
  const PIT=.405,Y0=19.74,NC=15;
  // one banded pilaster, its base, and the scrolled capital; w0,w1 widths at foot and neck
  function pilaster(F,c,d,o={}){const w0=.98,w1=.84,top=FR0+.06,hw=y=>(w0+(w1-w0)*Math.min(1,Math.max(0,(y-Y0)/(top-Y0))))/2;at(F,c);
    bake(true,()=>{st(.72);box(F,c-.4,c+.4,G-.5,FR1,d-.5,d-.05,'flr')});
    if(low){ru();for(const[a,b]of[[-1,1]])q(F,[c-w0/2,G-.5,d],[c+w0/2,G-.5,d],[c+w1/2,top,d],[c-w1/2,top,d],[0,0,1]);for(const e of[-1,1])q(F,[c+e*w0/2,G-.5,d-.16],[c+e*w0/2,G-.5,d],[c+e*w1/2,top,d],[c+e*w1/2,top,d-.16],[e,0,0],'s');st()}
    else{for(let i=0;i<NC;i++){const y=Y0+i*PIT,h=Math.min(y+PIT-.045,top),w=hw(y+.2);if(h<y+.05)continue;st(.95+.09*((i*7+Math.round(c*3))%5)/4);box(F,c-w,c+w,y,h,d-.3,d,y<20.6?'flrt':'flrb')}}
    st();box(F,c-.54,c+.54,G-.6,G+.5,d-.3,d+.07,low?'flrt':'flrt');if(!low)mld(F,c-.5,c+.5,[[d+.05,G+.5],[d+.075,G+.55],[d+.04,G+.62],[d+.03,G+.64],[d+.05,G+.69],[d,G+.74]],{m0:1,m1:1});else box(F,c-.5,c+.5,G+.5,G+.72,d-.1,d+.03,'flrt');
    capital(F,c,d,w1/2)}
  function capital(F,c,d,w){at(F,c);st(.98);box(F,c-w,c+w,FR0+.06,FR1-.02,d-.3,d+.015,'flr');const v=FR1-.27;for(const e of[-1,1]){const u=c+e*(w+.04);if(low){disc(F,u,v,.18,d+.1,8);continue}arc(F,u,v,[[0,d+.17],[.05,d+.15],[.062,d+.1],[.095,d+.1],[.11,d+.15],[.155,d+.14],[.18,d+.05],[.18,d-.06]],9,0,2*PI)}
    if(low){box(F,c-w,c+w,FR1-.17,FR1-.03,d,d+.1,'fb');return}
    // the bolster between the scrolls rises in the middle and is bound with leaf
    const n=6;for(let i=0;i<n;i++){const X=t=>c+(t*2-1)*(w-.03),Yy=t=>FR1-.24+.13*sin(PI*t),t0=i/n,t1=(i+1)/n,V=(t,y,x,ny,nz)=>B.fv(F,X(t),Yy(t)+y,d+x,0,ny,nz,t,y,.8),R=[[-.09,.02,-.9,.4],[-.05,.1,-.5,.85],[.03,.11,.3,.95],[.085,.03,.9,.4]].map(r=>[V(t0,...r),V(t1,...r)]);for(let j=0;j<3;j++){B.tri(R[j][0],R[j][1],R[j+1][1]);B.tri(R[j][0],R[j+1][1],R[j+1][0])}}
    fine(F,c,()=>{st(.9);for(let i=-3;i<4;i++)lf(F,c+i*.105,FR1-.245+.13*cos(i/3.4*PI/2),.045,.085,.05,d+.1,-i*.13);st();box(F,c-w-.1,c+w+.1,FR1-.035,FR1+.02,d-.1,d+.13,'fb')})}
  // the strips of walling beside the glass, banded with the same courses, and their little cap
  function jambs(F,a,z,d){at(F,(a+z)/2);if(z-a<.05)return;const e=d-.15;bake(true,()=>{st(.72);box(F,a,z,G-.5,FR0,d-.5,e-.05,'flr')});
    if(low){ru();box(F,a,z,G-.5,FR0,e-.06,e,'flr');st();return}
    for(let i=0;i<NC;i++){const y=Y0+i*PIT,h=Math.min(y+PIT-.045,FR0-.12);if(h<y+.05)continue;st(.95+.09*((i*5+Math.round(a*3))%5)/4);box(F,a,z,y,h,e-.3,e,y<20.6?'flrt':'flrb')}
    st();box(F,a,z,G-.6,G+.5,e-.3,e+.05,'flrt');box(F,a,z,G+.5,Y0-.02,e-.3,e+.02,'flrt');mld(F,a,z,[[e,FR0-.16],[e+.03,FR0-.12],[e+.03,FR0-.08],[e+.07,FR0-.04],[e+.07,FR0]])}
  // carved frieze between two capitals: a mask in the middle, scrolls of leaf running out from it
  function frieze(F,a,z,c,d){at(F,c);const e=d-.07;st(.97);bake(true,()=>B.panel(F,a,z,FR0,FR1+.02,e));B.q(F,[a,FR0,d-.5],[z,FR0,d-.5],[z,FR0,e],[a,FR0,e],[0,-1,0],'t',[.35,.35,.6,.6]);fig(F,low?'devfriezl':'devfrieze',c,FR0+.005,e-.005)}
  // black metal band between shop and upper window, with its row of palmettes
  function spandrel(F,a,z,d){const e=d-.3;me();at(F,(a+z)/2);box(F,a,z,SP0,SP1,e-.1,e,'ftb');box(F,a,z,SP1-.1,SP1,e,e+.1,'ftb');box(F,a,z,SP0,SP0+.1,e,e+.08,'ftb');if(low)return;fine(F,(a+z)/2,()=>{const n=Math.round((z-a)/.2);for(let i=0;i<n;i++){const s=a+(z-a)*(i+.5)/n,y=SP0+.14;me([46,45,43]);if(i%2)for(const t of[-.8,0,.8])lf(F,s+sin(t)*.05,y+.08+cos(t)*.06,.026,.07,.035,e,-t);else lf(F,s,y+.11,.065,.085,.045,e)}})}
  const SHOPS={};
  // one shop bay: everything between two pilasters
  function bay(F,c,d,o={}){const a=c-SW,z=c+SW,w0=.49;at(F,c);
    jambs(F,a-o.jl,a,d);jambs(F,z,z+o.jr,d);frieze(F,a-o.jl-.04,z+o.jr+.04,c,d);
    const e=d-.42,D={a,z,y1:SH,r:0};spandrel(F,a,z,d);
    // upper window
    at(F,c);if(o.louv){me([30,30,31]);box(F,a,z,SP1,SP1+.52,e-.05,e+.08,'ft');if(!low)fine(F,c,()=>{for(let i=0;i<7;i++){me(i%2?[20,20,21]:[44,44,45]);B.panel(F,a+.05,z-.05,SP1+.04+i*.065,SP1+.1+i*.065,e+.085)}});pane(F,op(c,2*SW,SP1+.5,SH),e,5,METAL)}else pane(F,op(c,2*SW,SP1,SH),e,5,METAL);
    me();if(o.bars!==0){for(const t of[-.33,.33])box(F,c+t*SW*2*.5-.025,c+t*SW*2*.5+.025,SP1,SH,e,e+.06,low?'f':'flr');box(F,a,z,SH-.5,SH-.45,e,e+.06,low?'f':'ftb')}box(F,a,z,SH-.06,SH,e-.02,e+.1,'fb');box(F,a,a+.06,SP1,SH,e,e+.07,low?'f':'fr');box(F,z-.06,z,SP1,SH,e,e+.07,low?'f':'fl');
    st(.9);box(F,a,z,SH,FR0,d-.5,d-.16,'fb');
    // ground floor
    const y0=o.door?G+.02:G+.42;if(o.kind==='tube'){tube(F,c,d);return}
    if(!o.door){st(.97);box(F,a,z,G-.6,y0,e-.1,d-.1,'flrt')}
    const P=op(c,2*SW,y0,SP0);
    if(o.kind==='film'){me(o.col||[156,196,212]);B.panel(F,a,z,y0,SP0,e);if(o.atm)fine(F,c,()=>{for(const s of[-.42,.5]){me([92,96,100]);box(F,c+s-.3,c+s+.3,G+.75,G+1.62,e,e+.07);me([176,26,30]);box(F,c+s-.25,c+s+.25,G+1.36,G+1.55,e+.07,e+.08);me([22,26,30]);box(F,c+s-.2,c+s+.1,G+1.02,G+1.3,e+.07,e+.075)}})}
    else if(o.kind==='black'){me([24,24,25]);B.panel(F,a,z,y0,SP0,e);if(!low)fine(F,c,()=>{me([40,40,41]);for(let i=0;i<5;i++)box(F,a+.1+i*.42,a+.45+i*.42,G+.15,SP0-.3,e,e+.03)})}
    else if(o.door){const h=21.35;me(METAL);box(F,a,z,h,h+.12,e-.1,e+.08,'ftb');pane(F,op(c,2*SW,h+.1,SP0),e,4,METAL);pane(F,op(c,2*SW,G,h),e-.12,5,METAL,{fw:2.2,fh:2.4});for(const t of[-.72,0,.72])box(F,c+t-.045,c+t+.045,G,h,e-.12,e+.02,low?'f':'flr')}
    else{pane(F,P,e,2,METAL);if(o.posts!==0){me();for(const t of o.posts||[])box(F,c+t-.03,c+t+.03,y0,SP0,e,e+.07,low?'f':'flr')}}
    me();box(F,a,a+.06,y0,SP0,e,e+.07,low?'f':'fr');box(F,z-.06,z,y0,SP0,e,e+.07,low?'f':'fl');
    if(o.blind){me(o.blind);B.panel(F,a+.07,z-.07,SP0-1.55,SP0,e+.02)}
    if(o.shut){me([116,74,42]);B.panel(F,a+.07,z-.07,y0+.05,y0+1.05,e+.01);if(!low)fine(F,c,()=>{me([82,50,28]);for(let i=0;i<9;i++)B.panel(F,a+.1,z-.1,y0+.1+i*.1,y0+.13+i*.1,e+.016)})}
    if(o.sign){const[t,col,H=.3,y=SP0-.55,bg]=o.sign;if(bg){me(bg);B.panel(F,a+.06,z-.06,y-H*.95,y+H*.95,e+.03)}if(o.food){say(F,'M&S',c,y+.05,H*1.5,e+.045,col);say(F,'FOOD',c,y-H*.95,H*.62,e+.045,col)}else say(F,t,c,y,H,e+.045,col)}}
  // Green Park station: the way down from Piccadilly
  function tube(F,c,d){const a=c-SW,z=c+SW,e=d-.35,y=21.72;at(F,c);me([34,34,36]);pane(F,op(c,2*SW,y+.42,SP0),e,4,METAL);box(F,c-.03,c+.03,y+.42,SP0,e,e+.06,'flr');box(F,a,z,y-.28,y+.42,e-.3,d-.1,'flrtb');
    me([18,28,104]);box(F,a+.03,z-.03,y-.2,y+.24,d-.1,d-.06,'flrtb');say(F,'GREEN PARK STATION',c,y+.02,.215,d-.05,[240,240,240]);
    // jambs of dark steel, a tiled passage and the stairs going down
    me([30,30,34]);for(const g of[-1,1]){const s=g<0?a:z-.2;box(F,s,s+.2,G-.3,y-.28,e-.4,d-.14,'flr')}
    bake(true,()=>{const t=a+.2,u=z-.2,D=-7.5,y1=y-.28;set(MAT.PLAIN,[206,206,198]);q(F,[t,G-3.2,e],[t,G-3.2,D],[t,y1,D],[t,y1,e],[1,0,0],'s',[.5,.3,.3,.6]);q(F,[u,G-3.2,e],[u,G-3.2,D],[u,y1,D],[u,y1,e],[-1,0,0],'s',[.5,.3,.3,.6]);set(MAT.PLAIN,[168,168,164]);q(F,[t,y1,e],[u,y1,e],[u,y1-1.9,D],[t,y1-1.9,D],[0,-1,0],'t',[.6,.6,.35,.35]);set(MAT.PLAIN,[120,122,126]);B.panel(F,t,u,G-3.3,y1,D,[.3,.3,.3,.3]);
      set(MAT.YORK,[120,116,108]);const n=low?8:16;for(let i=0;i<n;i++){const h=G+.02-i*3.0/n,x=-.75-i*6/n,r=3.0/n,w=6/n;q(F,[t,h,x],[u,h,x],[u,h,x-w],[t,h,x-w],[0,1,0],'t',[.8,.8,.6,.6]);q(F,[t,h-r,x-w],[u,h-r,x-w],[u,h,x-w],[t,h,x-w],[0,0,1],'f',[.4,.4,.5,.5])}q(F,[t,G+.02,d],[u,G+.02,d],[u,G+.02,-.75],[t,G+.02,-.75],[0,1,0],'t')});
    fine(F,c,()=>{me([196,196,190]);for(const g of[a+.27,z-.27])for(let i=0;i<6;i++){const p=F.at(g,-.8-i*1.1);box(F,g-.02,g+.02,G+.9-i*.55,G+.95-i*.55,-.8-i*1.1-1.1,-.8-i*1.1,'flrtb')}B.emis=170;me([250,246,232]);for(let i=0;i<4;i++)box(F,c-.5,c+.5,y-.34-.45*i,y-.3-.45*i,-1.2-1.6*i,-.95-1.6*i,'fb');B.emis=0});
    // round sign in the light over the door
    const p=F.at(c,d-.28);roundel(p[0],p[1],SP0-.38,Math.atan2(F.nx,F.ny)*180/PI,.27,{t:.04});ctx.glow.push([...F.at(c,.2).slice(0,2),y-.4,.55])}
  const ENT=[[-.12,FR1],[0,FR1+.02],[.03,FR1+.05],[.03,FR1+.24],[.06,FR1+.26],[.06,FR1+.44],[.1,FR1+.48],[.1,FR1+.54],[.03,FR1+.56],[.03,FR1+.62],[.1,FR1+.64],[.1,FR1+.77],[.16,FR1+.8],[.4,FR1+.82],[.4,FR1+.94],[.46,FR1+.97],[.5,FR1+1.03],[.57,CR-.05],[.57,CR-.01],[-.1,CR+.07]];
  const entab=(F,a,z,d,m0=E,m1=E)=>{at(F,(a+z)/2);st();bake(true,()=>mld(F,a,z,ENT.map(p=>[p[0]+d,p[1]]),{m0,m1,tol:.06}));if(!low)for(let s=a;s<z-.01;s+=6){const t=Math.min(z,s+6);fine(F,(s+t)/2,()=>{st(.97);teeth(F,s,t,FR1+.645,FR1+.765,d+.09,d+.17,.127,.55)})}};
  // the low storey over it: sunk panels or banded stone, masks on the keystones. kind 0 banded, 1 plain piers, 2 shields between the windows
  function mezz(F,a,z,cols,d,kind,m0=E,m1=E){const e=d-.04,O=cols.map(c=>op(c,2*FW,M0,M1));at(F,(a+z)/2);kind?st():ru();bake(true,()=>wall(F,a,z,CR-.1,ST,O,e));
    for(const p of O){const c=(p.a+p.z)/2;st(.95);at(F,c);jamb(F,p,e-.3,e);pane(F,p,e-.28,10,SASH,{fw:1,fh:.8});fine(F,c,()=>{me(SASH);const m=p.y0+.5;box(F,p.a,p.z,m-.03,m+.03,e-.28,e-.22,'ftb')});
      frame(F,c,CR,M1,FW,e,{t:kind===1?.26:.2,x:.06});
      // keystone mask
      if(low)slab(F,[[c-.13,M1-.02],[c+.13,M1-.02],[c+.2,ST-.02],[c-.2,ST-.02]],e,e+.24);else fig(F,'devmask',c,M1-.07,e-.01,.84)}
    const mid=[];for(let i=0;i<=cols.length;i++){const u=i?cols[i-1]+FW+.3:a+.12,v=i<cols.length?cols[i]-FW-.3:z-.12;mid.push([u,v])}
    if(!low)for(const[u,v]of mid){if(v-u<.5)continue;const c=(u+v)/2;at(F,c);if(kind===1){st(1.01);box(F,c-.48,c+.48,CR,ST-.02,e,e+.06,'flr')}
      else if(kind===0&&v-u>.9)fine(F,c,()=>{const w=(v-u)/2-.12,h=(ST-.16-CR)/5;st(1.03);for(let i=0;i<5;i++)for(const g of i%2?[-1,1]:[0]){const[a,z]=g?[c+(g<0?-w:.02),c+(g<0?-.02:w)]:[c-w,c+w];box(F,a,z,CR+.02+i*h+.025,CR+.02+(i+1)*h-.02,e,e+.06,'flrtb')}})
      else if(kind===2&&v-u>.9){st(1.02);box(F,c-.82,c-.76,CR+.1,ST-.15,e,e+.05,'flr');box(F,c+.76,c+.82,CR+.1,ST-.15,e,e+.05,'flr');box(F,c-.82,c+.82,ST-.15,ST-.09,e,e+.05,'fb');if(!low)fig(F,'devpanel',c,CR+.3,e-.05,1.18)}}
    st();at(F,(a+z)/2);bake(true,()=>mld(F,a,z,[[e,ST-.1],[d+.03,ST-.06],[d+.03,ST+.04],[d+.1,ST+.1],[d+.1,ST+.24],[d+.03,PB-.02],[d,PB+.02]],{m0,m1}))}
  // ------------------------------------------------------------------------------------------------ wing cornice on scrolled brackets
  const WCO=[[0,WC-.34],[.05,WC-.3],[.05,WC-.16],[.1,WC-.12],[.16,WC-.02],[.5,WC],[.5,WC+.12],[.54,WC+.16],[.56,WC+.3],[.62,WC+.38],[.7,WC+.56],[.7,WC+.64],[.1,WT],[-.26,WT+.03]];
  const wcorn=(F,a,z,m0=E,m1=E,d=0)=>{at(F,(a+z)/2);st();bake(true,()=>mld(F,a,z,WCO.map(p=>[p[0]+d,p[1]]),{m0,m1,tol:.06}));if(!low)for(let s=a;s<z-.01;s+=6){const t=Math.min(z,s+6);fine(F,(s+t)/2,()=>{st(.97);teeth(F,s,t,WC-.15,WC-.03,d+.06,d+.16,.16,.5);})}};
  function bracket(F,c,d=0){at(F,c);const w=.15,y1=WC-.02,y0=37.93,P=[[.1,y0],[.2,y0+.04],[.24,y0+.2],[.18,y0+.42],[.15,y0+.66],[.2,y0+.98],[.3,y0+1.3],[.42,y0+1.56],[.47,y0+1.78],[.43,y1]];st(.98);
    if(low){for(let i=1;i<P.length-2;i+=3)q(F,[c-w,P[i][1],d+P[i][0]],[c+w,P[i][1],d+P[i][0]],[c+w,P[Math.min(9,i+3)][1],d+P[Math.min(9,i+3)][0]],[c-w,P[Math.min(9,i+3)][1],d+P[Math.min(9,i+3)][0]],[0,-.25,.97]);for(const g of[-1,1]){const I=[[0,y0],...P,[0,y1]].map(p=>B.fv(F,c+g*w,p[1],d+p[0],g,0,0,p[0],p[1],.7));for(let i=1;i<I.length-1;i++)B.tri(I[0],I[i],I[i+1])}return}
    mld(F,c-w,c+w,P.map(p=>[d+p[0],p[1]]).concat([[d,y1]]),{m0:0,m1:0});
    fine(F,c,()=>{st(.9);lump(F,c,y0+.14,.11,.1,.09,d+.2);lump(F,c,y0+1.45,.1,.3,.06,d+.36);for(const g of[-1,1]){const[x0,x1]=[c+g*(w+.02),0];box(F,c+g*w-.02,c+g*w+.02,y0+1.5,y1,d+.1,d+.5,'flrb')}lump(F,c,y0-.12,.07,.16,.08,d)})}
  // cartouche over the top windows of the banded bays
  const crest=(F,c,d=0)=>fine(F,c,()=>{st(.97);const y=39.62;lump(F,c,y+.06,.12,.24,.14,d+.05);for(const g of[-1,1]){lump(F,c+g*.2,y-.02,.17,.07,.09,d+.05,g*.5);lump(F,c+g*.38,y-.1,.12,.05,.07,d+.05,g*-.3)}lump(F,c,y+.3,.08,.09,.1,d+.05)});
  // attic over the wings: low windows, a small cornice, and carved blocks at the ends
  function attic(F,a,z,cols,d,o={}){const y0=o.y0??WT-.1,y1=o.y1??WA,w=o.w||FW,h=o.h||[41.6,42.55],O=cols.map(c=>op(c,2*w,h[0],h[1]));at(F,(a+z)/2);st();bake(true,()=>{wall(F,a,z,y0,y1-.05,O,d)});for(const p of O){st(.95);at(F,(p.a+p.z)/2);jamb(F,p,d-.25,d);pane(F,p,d-.23,10,SASH,{fw:1,fh:.6})}
    at(F,(a+z)/2);st();mld(F,a,z,[[d,y1-.5],[d+.05,y1-.46],[d+.05,y1-.36],[d+.1,y1-.3],[d+.26,y1-.26],[d+.3,y1-.12],[d+.3,y1],[d-.5,y1+.03],[d-.5,y1-.6]],{m0:o.m0??E,m1:o.m1??E});if(!o.plain)fine(F,(a+z)/2,()=>{st();for(const c of[a+.35,z-.35]){const k=(c-a<1?o.e0:o.e1);if(k===0)continue;box(F,c-.3,c+.3,y1,y1+.2,d-.3,d+.24,'flrt');lump(F,c,y1+.3,.3,.2,.16,d+.05);lump(F,c-.24,y1+.26,.12,.1,.18,d+.05);lump(F,c+.24,y1+.26,.12,.1,.18,d+.05)}})}
  // ------------------------------------------------------------------------------------------------ the great cornice of the tall block
  const HCO=[[0,HC-.95],[.05,HC-.9],[.05,HC-.55],[.12,HC-.46],[.12,HC-.28],[.2,HC-.22],[.2,HC-.02],[.3,HC+.08],[.34,HC+.14],[.34,HC+.5],[1,HC+.52],[1,HC+.82],[1.06,HC+.9],[1.12,HC+1.05],[1.28,HC+1.45],[1.3,HC+1.55],[1.3,HC+1.68],[.1,HT+.02]];
  function hcorn(F,a,z,m0=E,m1=E,o={}){at(F,(a+z)/2);st();bake(true,()=>mld(F,a,z,HCO,{m0,m1,tol:.08}));const n=Math.max(1,Math.round((z-a+(m0>.5?1:0)+(m1>.5?1:0))/.62)),s0=a-(m0>.5?.7:m0<-.5?-.9:0),s1=z+(m1>.5?.7:m1<-.5?-.9:0),w=(s1-s0)/n;st(.96);
    for(let i=0;i<n;i++){const c=s0+(i+.5)*w;at(F,c);box(F,c-.13,c+.13,HC+.2,HC+.5,.3,.94,low?'f':'flrb',.9)}
    if(!low)for(let s=a;s<z-.01;s+=6){const t=Math.min(z,s+6);fine(F,(s+t)/2,()=>{st(.97);teeth(F,s,t,HC-.2,HC-.04,.19,.3,.31,.55)})}}
  function hattic(F,a,z,cols,m0=E,m1=E){attic(F,a,z,cols,0,{y0:HT-.05,y1:HA,h:[53.75,54.68],w:.6,m0,m1,plain:1})}
  const strings=(F,a,z,y,d=0,m0=E,m1=E)=>{at(F,(a+z)/2);st();mld(F,a,z,[[d,y-.2],[d+.06,y-.17],[d+.06,y],[d+.12,y+.05],[d+.12,y+.17],[d,y+.22]],{m0,m1})};
  const quoin=(F,a,z,h0,h1)=>{if(low)return;at(F,(a+z)/2);ru();const n=Math.round((h1-h0)/.5),p=(h1-h0)/n;st();for(let i=0;i<n;i++)box(F,a,z,h0+i*p+.02,h0+(i+1)*p-.02,0,.05,'flrtb')};
  // ================================================================================================ street fronts
  const S1=5.35; // where the banded bay of a four-window wing gives way to plain stone
  function wing(F,a,z,cols,o){ // a..z along F; o: m0,m1 mitres, kind of mezzanine, zones of banded stone
    const mm={m0:o.m0??E,m1:o.m1??E};entab(F,a,z,0,mm.m0,mm.m1);mezz(F,a,z,cols,0,o.kind,mm.m0,mm.m1);
    floors(F,a,z,PB,WC-.2,cols,FL.slice(0,3),{zones:o.zones});at(F,(a+z)/2);
    const B4=o.b4||cols;for(const c of B4){fan(F,c,FL[1][1],0);if(!low)frame(F,c,FL[2][0],FL[2][1],FW,0,{t:.15,x:.05});crest(F,c)}for(const s of o.br)bracket(F,s);wcorn(F,a,z,mm.m0,mm.m1);attic(F,a,z,cols,-.2,{m0:mm.m0,m1:mm.m1,e0:o.e0,e1:o.e1})}
  function shopRow(F,cols,ds,z0,z1,edges,cfg){ // pilasters stand midway between shop windows
    for(const p of edges)pilaster(F,p[0],p[1]);
    cols.forEach((c,i)=>{const d=ds[i],L=edges.map(p=>p[0]).filter(s=>s<c),R=edges.map(p=>p[0]).filter(s=>s>c),l=Math.max(...L),r=Math.min(...R);bay(F,c,d,{jl:Math.max(.1,c-SW-l-.41),jr:Math.max(.1,r-c-SW-.41),...(cfg[i]||{})})})}
  const between=(c,k)=>c.slice(1).map((v,i)=>[(v+c[i])/2,k]);
  const MS=o=>({sign:['M&S',[52,54,56],.26,SP0-.75],food:1,blind:[196,214,222],...o});
  // ---- Piccadilly
  const FP=PF(CS,CE,G-1,WA+.5,.8);{const F=FP,L=F.L,cc=PBC,wa=PB1,wb=PB1.map(v=>L-v).reverse();
    const ed=[[.92,0],...between(wa,0),[12.42,0],[13.43,-LK],...between(cc,-LK),[L-13.43,-LK],[L-12.42,0],...between(wb,0),[L-.92,0]];
    const black=[18,18,20],RED=[214,30,38],W=[244,244,244];
    shopRow(F,[...wa,...cc,...wb],[0,0,0,...cc.map(()=>-LK),0,0,0],0,L,ed,[{blind:[186,206,214]},{kind:'tube',door:1},MS(),MS({louv:1,bars:0}),MS({louv:1,bars:0}),MS({louv:1,bars:0,door:1}),{kind:'film',atm:1,louv:1,bars:0},{door:1,bars:0,sign:['Santander',RED,.3,SP0-.55]},{bars:0},{bars:0},{sign:['METRO BANK',W,.34,SP0-.55,[22,48,150]]},{},{sign:['METRO BANK',W,.27,SP0-.5,[150,26,34]]},{door:1},{}]);
    for(const[a,z]of[[0,.5],[L-.5,L]])jambs(F,a,z,0);jambs(F,12.85,13.0,0);jambs(F,L-13.0,L-12.85,0);
    st();for(const s of[0,L-.5])box(F,s,s+.5,FR0,FR1,-.3,-.07,'flr');for(const s of[12.85,L-13])box(F,s,s+.15,G,FR1,-.4,-.05,'flr');
    const br=[.72,1.68,4.05,5.55,7.85,9.2,11.65,12.55];
    wing(F,0,WX,wa,{m0:1,m1:1,kind:2,zones:[[0,WX,1]],br,e1:1});wing(F,L-WX,L,wb,{m0:1,m1:1,kind:2,zones:[[L-WX,L,1]],br:br.map(s=>L-s)});
    entab(F,WX,L-WX,-LK,-1,-1);mezz(F,WX,L-WX,cc,-LK,1,-1,-1);
    // parapet of the terrace
    const dies=[[WX+.3,.3]];for(let i=0;i<8;i++)dies.push([(cc[i]+cc[i+1])/2,.36]);dies.push([L-WX-.3,.3]);st();at(F,L/2);for(let i=0;i<dies.length-1;i++){const a=i?dies[i][0]:WX,z=i<dies.length-2?dies[i+1][0]:L-WX;at(F,(a+z)/2);balustrade(F,a,z,PB,PT-PB,-LK-.02,.3,[dies[i],dies[i+1]].map(d=>d),.25)}
    for(let i=0;i<15;i++){}}
  // ---- Berkeley Street and Stratton Street: two four-window wings, a low link between
  const sideFront=(F,left,right,cfg,mir)=>{const L=F.L,wa=SB,wb=SB.map(v=>L-v).reverse(),k=(L-LB)/2,cc=[SC[0]+k*.5,SC[1]+k*.8,L-SC[1]-k*.8,L-SC[0]-k*.5];
    const ed=[[.92,0],...between(wa,0),[15.63,0],[16.72,-LK],...between(cc,-LK),[L-16.72,-LK],[L-15.63,0],...between(wb,0),[L-.92,0]];shopRow(F,[...wa,...cc,...wb],[0,0,0,0,...cc.map(()=>-LK),0,0,0,0],0,L,ed,cfg);
    for(const[a,z]of[[0,.5],[L-.5,L]])jambs(F,a,z,0);jambs(F,16.05,WY,0);jambs(F,L-WY,L-16.05,0);st();for(const s of[0,L-.5])box(F,s,s+.5,FR0,FR1,-.3,-.07,'flr');for(const s of[16.05,L-WY])box(F,s,s+.35,G,FR1,-.4,-.05,'flr');
    const br=[.72,1.62,4.02,4.85,11.75,12.55,14.9,15.75],zn=[[0,S1-.5,1],[S1-.5,11.55,0],[11.55,WY,1]];
    wing(F,0,WY,wa,{m0:1,m1:1,kind:0,zones:zn,br,b4:[wa[0],wa[3]]});wing(F,L-WY,L,wb,{m0:1,m1:1,kind:0,zones:zn.map(([a,z,r])=>[L-z,L-a,r]).reverse(),br:br.map(s=>L-s),b4:[wb[0],wb[3]]});
    entab(F,WY,L-WY,-LK,-1,-1);mezz(F,WY,L-WY,cc,-LK,0,-1,-1);const dies=[[WY+.45,.45],...between(cc,0).map(p=>[p[0],.95]),[L-WY-.45,.45]];st();for(let i=0;i<dies.length-1;i++){const a=i?dies[i][0]:WY,z=i<dies.length-2?dies[i+1][0]:L-WY;at(F,(a+z)/2);balustrade(F,a,z,PB,PT-PB+.25,-LK-.02,.3,[dies[i],dies[i+1]],.25)}};
  const W=[244,244,244],FB=PF(CE,CN,G-1,WA+.5,.8),FS=PF(CW,CS,G-1,WA+.5,.8);
  sideFront(FB,0,0,[{sign:['METRO BANK',W,.27,SP0-.5,[150,26,34]]},{},{},{},{sign:['METRO BANK',W,.25,SP0-.4,[22,48,150]]},{blind:[190,186,176]},{kind:'black',door:1},{},{sign:['STARBUCKS',W,.36,SP0-.42,[20,20,21]]},{kind:'film',col:[206,206,200]},{blind:[214,212,204]},{door:1,sign:['BARCLAYS',[0,140,200],.32,SP0-.35,[222,226,226]]}]);
  sideFront(FS,0,0,[{shut:1},{kind:'black',door:1},{shut:1},{shut:1},{},{door:1},{},{},MS(),MS({door:1}),MS(),MS()]);
  // ---- Mayfair Place: two three-window wings, and the tall block coming straight down behind the screen
  const FM=PF(CN,CW,G-1,HT+3.5,.8),L=FM.L,NW=13.8,MC=L/2;{const F=FM,wa=[3.02,7.02,11.05],wb=wa.map(v=>L-v).reverse();
    for(const[cols,ed,cfg,o]of[[wa,[[.92,0],...between(wa,0),[12.95,0]],[{sign:['BARCLAYS',[0,140,200],.24,SP0-.3,[214,216,214]]},{blind:[214,212,206]},{}],0],[wb,[[L-12.95,0],...between(wb,0),[L-.92,0]],[{shut:1},{shut:1},{shut:1}],1]])shopRow(F,cols,[0,0,0],0,L,ed,cfg);
    for(const[a,z]of[[0,.5],[L-.5,L]])jambs(F,a,z,0);st();for(const s of[0,L-.5])box(F,s,s+.5,FR0,FR1,-.3,-.07,'flr');
    const br=[.72,1.8,4.3,5.9,8.2,9.85,12.3,13.2];wing(F,0,NW,wa,{m0:1,m1:0,kind:0,zones:[[0,NW,1]],br,e1:0});wing(F,L-NW,L,wb,{m0:0,m1:1,kind:0,zones:[[L-NW,L,1]],br:br.map(s=>L-s),e0:0});
    st(1.02);if(!low)for(const[a,z]of[[NW-.5,NW-.03],[L-NW+.03,L-NW+.5]]){at(F,a);box(F,a,z,PB+.02,WC-.35,0,.09,'flr')}
    // ground floor and the slot windows beside the screen
    const slots=[op(NW+.95,.6,20.1,21.9),op(NW+.95,.6,24.1,25.6),op(L-NW-.95,.6,20.1,21.9),op(L-NW-.95,.6,24.1,25.6)],AC=(SCREEN[0]+SCREEN[1])/2+.02,halls=[op(AC,3.7,G-.1,26.3),op(L-AC,3.7,G-.1,26.3)],bays=[-5.04,-1.68,1.68,5.04].map(c=>op(MC+c,2.86,G+.02,26.6));
    at(F,MC);bake(true,()=>{ru();wall(F,13.45,SCREEN[0]+.4,G-.6,FR1,slots);wall(F,L-SCREEN[0]-.4,L-13.45,G-.6,FR1,slots);st(.98);wall(F,SCREEN[0]+.4,L-SCREEN[0]-.4,G-.6,CR+.1,[...halls,...bays])});
    for(const p of slots){st(.9);jamb(F,p,-.3,0);pane(F,p,-.28,1,METAL)}
    for(const p of[...halls,...bays]){const c=(p.a+p.z)/2,h=p===halls[0]||p===halls[1],a=p.a,z=p.z,y=22.2;st(.9);at(F,c);jamb(F,p,-.55,0,h?{sill:0}:{});pane(F,p,-.53,5,BRONZE);me(BRONZE);box(F,a,z,y-.08,y+.12,-.53,-.4,'ftb');for(const t of[-.5,0,.5])box(F,c+t*(z-a)*.66-.03,c+t*(z-a)*.66+.03,p.y0,h?p.y1-.35:p.y1,-.53,-.45,low?'f':'flr');box(F,a,z,24.1,24.16,-.53,-.45,'fb')}
    entab(F,NW,SCREEN[0]+.4,0);entab(F,L-SCREEN[0]-.4,L-NW,0);ru();at(F,15);bake(true,()=>{wall(F,NW,SCREEN[0]+1.2,CR,ST,[]);wall(F,L-SCREEN[0]-1.2,L-NW,CR,ST,[])});
    const prs=[];for(const k of[-2,-1,0,1,2])for(const e of[-1,1])prs.push(MC+k*6.2+e*1.19);
    floors(F,NW,L-NW,CR-.1,HC-.8,prs,FL.map(r=>r));quoin(F,NW,NW+2.5,ST,HC-1);quoin(F,L-NW-2.5,L-NW,ST,HC-1);strings(F,NW+2.5,L-NW-2.5,43.5);
    hcorn(F,NW,L-NW,1,1);hattic(F,NW,L-NW,prs,1,1)}
  // ================================================================================================ the screen in Mayfair Place
  {const T=fr(FM.at(0,PJ).slice(0,2),FM.at(L,PJ).slice(0,2),G-1,29.5,{res:.6}),[A0,A1]=SCREEN,C=(A0+A1)/2,y1=28.2,SPR=23.95,R=1.8,AC=C+.02;
    for(const m of[0,1]){const M=s=>m?L-s:s,rg=(u,v)=>{const a=M(u),z=M(v);return a<z?[a,z]:[z,a]},c=M(AC);at(T,c);
      const big=op(c,2*R,G-.6,SPR+R,R),sm=op(c,2.9,G-.6,SPR+1.3,1.45);st(1.01);bake(true,()=>{const[a,z]=rg(A0,A1);wall(T,a,z,G-.6,27.1,[big]);
        // the hollow splay of the arch
        const n=low?10:20,N=3;for(let j=0;j<N;j++){const f=j/N,g=(j+1)/N,r=t=>[R-.36*Math.sin(t*PI/2),-.62*(1-Math.cos(t*PI/2))-.06*t],[r0,d0]=r(f),[r1,d1]=r(g);arc(T,c,SPR,[[r1,d1],[r0,d0]],n);for(const e of[-1,1])q(T,[c+e*r0,G-.6,d0],[c+e*r0,SPR,d0],[c+e*r1,SPR,d1],[c+e*r1,G-.6,d1],[-e*.7,0,.7],'s',[.9,.9,.7,.7])}
        jamb(T,op(c,2*(R-.36),G-.6,SPR+R-.36,R-.36),-1.1,-.68,{sill:0});
        // side and inner walls of the lodge, and its back
        const[sa,sb]=[M(A0),M(A1)],o=m?-1:1;q(T,[sa,G-.6,0],[sa,G-.6,-PJ],[sa,27.1,-PJ],[sa,27.1,0],[-o,0,0],'s');q(T,[sb,G-.6,0],[sb,G-.6,-1.1],[sb,27.1,-1.1],[sb,27.1,0],[o,0,0],'s');wall(T,a,z,G-.6,27.1,[op(c,2*(R-.36),G-.6,SPR+R-.36,R-.36)],-1.1)});
      // worm-eaten blocks, long and short, climbing into the arch stones; the faces themselves are one clay figure (devarch)
      const verm=(pts,d)=>{st(1.02);slab(T,pts,0,d);if(ctx.verm&&!m)ctx.verm.push([pts.map(p=>[p[0]-c,p[1]-G]),d])};
      const H=.49;for(let i=0;i<10;i++){const y=G+.25+i*H;if(y+H>SPR+.1)break;for(const e of[-1,1]){const r=R+.02,w=i%2?.92:.68,a=c+e*r,z=c+e*(r+w);verm([[a,y+.02],[z,y+.02],[z,y+H-.03],[a,y+H-.03]],.1);st(1.01);if(!low){const z1=M(e*(m?-1:1)<0?A0:A1);const[u,v]=z<z1?[z+.03,z1]:[z1,z-.03];if(v-u>.05)box(T,u,v,y+.02,y+H-.03,0,.035,'flrtb')}}}
      for(let i=0;i<9;i++){const X=Math.abs(i-4),r=R+.02,Hh=[3.1,2.62,2.2,1.6,.95][X],Wd=[9,9,2.22,2.72,2.5][X],g=.016/r,t0=PI*i/9+g,t1=PI*(i+1)/9-g,P=[],k=low?1:3,ray=t=>{const C=cos(t),S=sin(t),l=Math.min(Wd/Math.max(1e-6,Math.abs(C)),Hh/Math.max(1e-6,S));return[c+C*l,SPR+S*l]};
        for(let j=0;j<=k;j++){const t=t1+(t0-t1)*j/k;P.push([c+cos(t)*r,SPR+sin(t)*r])}P.push(ray(t0));const q=Math.atan2(Hh,Wd),z=i<4?q:PI-q;if(X>1&&z>t0&&z<t1)P.push([c+(i<4?Wd:-Wd),SPR+Hh]);P.push(ray(t1));verm(P,X?.1:.16)}
      fig(T,'devarch',c,G,.004)
      st(1.01);if(!low)for(const e of[-1,1]){const z1=M(e*(m?-1:1)<0?A0:A1)}
      // carved panels level with the capitals
      for(const u of[A0+.55,A1-.55]){const s=M(u);st();at(T,s);box(T,s-.5,s+.5,26.42,27.0,0,.03,'flrtb');fine(T,s,()=>{st(.94);for(const g of[-1,1]){arc(T,s+g*.27,26.72,[[.03,.11],[.08,.1],[.12,.06],[.19,.09],[.21,.03]],10,0,2*PI);for(let k=0;k<5;k++)lump(T,s+g*.27+cos(k*1.26)*.2,26.72+sin(k*1.26)*.2,.06,.035,.07,.03,k*1.26+.7)}lump(T,s,26.74,.09,.16,.12,.03)})}
      // the side wall has a door to the court and a carved panel over it
      {const S=m?fr(T.at(L-A0,0).slice(0,2),T.at(L-A0,-PJ).slice(0,2)):fr(T.at(A0,-PJ).slice(0,2),T.at(A0,0).slice(0,2));at(S,1.4);me([24,24,26]);box(S,.55,2.15,G-.2,22.4,0,.02);st();box(S,.4,.55,G-.2,22.55,0,.06);box(S,2.15,2.3,G-.2,22.55,0,.06);box(S,.4,2.3,22.4,22.6,0,.08);if(!low){for(let i=0;i<15;i++){const y=G+i*.49;box(S,y<22.3?2.33:.05,PJ,y+.02,y+.46,0,.03,'ftb')}if(!low)fig(S,'devbeast',1.35,23.3,.004);}}}
    // entablature: it breaks forward over the lodges
    const EN=[[-.02,26.98],[.0,27.0],[.04,27.03],[.04,27.22],[.08,27.25],[.08,27.45],[.13,27.5],[.06,27.53],[.06,27.58],[.12,27.6],[.12,27.72],[.2,27.76],[.44,27.78],[.44,27.9],[.5,27.94],[.62,y1-.06],[.62,y1],[-.4,y1+.08]],N_=d=>EN.map(p=>[p[0]+d,p[1]]),dd=-.3;
    st();at(T,MC);bake(true,()=>{for(const[a,z]of[[A0,A1],[L-A1,L-A0]]){at(T,(a+z)/2);mld(T,a,z,N_(0),{m0:1,m1:1,tol:.06})}for(const[a,z,o]of[[A0,A1,0],[L-A1,L-A0,1]]){const s=o?z:a,G2=o?fr(T.at(s,0).slice(0,2),T.at(s,-PJ).slice(0,2)):fr(T.at(s,-PJ).slice(0,2),T.at(s,0).slice(0,2));at(G2,1);mld(G2,0,PJ,N_(0),o?{m0:1,m1:E,tol:.06}:{m0:E,m1:1,tol:.06})}
      at(T,MC);box(T,A1-.3,L-A1+.3,26.95,27.02,-1.15,dd,'fb');mld(T,A1,L-A1,N_(dd),{tol:.06});box(T,A1,L-A1,26.95,28.2,-1.15,-1.1,'');q(T,[A1,26.95,-1.1],[L-A1,26.95,-1.1],[L-A1,28.2,-1.1],[A1,28.2,-1.1],[0,0,-1],'f',[.5,.5,.6,.6])});
    if(!low)for(const[a,z,d]of[[A0,A1,0],[A1,MC,dd],[MC,L-A1,dd],[L-A1,L-A0,0]])fine(T,(a+z)/2,()=>{st(.97);teeth(T,a,z,27.6,27.72,d+.11,d+.2,.13,.55)});
    // roof of the porch: lead over the lodges, glass between
    set(MAT.LEAD,LEAD);at(T,MC);bake(true,()=>{for(const[a,z]of[[A0-.02,A1],[L-A1,L-A0+.02]])q(T,[a,y1+.06,.1],[z,y1+.06,.1],[z,y1+.12,-PJ],[a,y1+.12,-PJ],[0,1,0],'t');q(T,[A1,y1+.06,-.2],[L-A1,y1+.06,-.2],[L-A1,y1+.06,-1.2],[A1,y1+.06,-1.2],[0,1,0],'t')});
    {const M=B.M;set(MAT.PLAIN,[112,156,150],13);B.M=B.mesh('clear');for(const g of[1,-1])q(T,[A1,27.7,-1.1],[L-A1,27.7,-1.1],[L-A1,28.35,-PJ+.02],[A1,28.35,-PJ+.02],[0,g*.94,g*.3],'t');B.M=M;B.flag=0;at(T,MC);me([66,84,80]);const n=low?8:16;for(let i=0;i<=n;i++){const s=A1+(L-2*A1)*i/n;q(T,[s-.03,27.72,-1.1],[s+.03,27.72,-1.1],[s+.03,28.37,-PJ+.03],[s-.03,28.37,-PJ+.03],[0,.94,.3],'t');q(T,[s-.03,27.6,-1.1],[s+.03,27.6,-1.1],[s+.03,28.25,-PJ+.03],[s-.03,28.25,-PJ+.03],[0,-.94,-.3],'t')}}
    for(const a of[A0,L-A1]){bake(true,()=>{set(MAT.PLAIN,[196,190,176]);at(T,a+3);q(T,[a,26.9,0],[a+A1-A0,26.9,0],[a+A1-A0,26.9,-PJ],[a,26.9,-PJ],[0,-1,0],'t',[.5,.5,.4,.4])})}
    // columns, one at the middle and two each side, with half columns against the lodges
    const cols=[-2,-1,0,1,2].map(k=>[MC+k*3.36,1]).concat([[A1+.02,0],[L-A1-.02,0]]);
    for(const[s,full]of cols){at(T,s);const r=.54,rt=.45,d=-.72,p=T.at(s,d),yb=G+.02,yc=26.42,PR=[[r*1.3,yb+.22],[r*1.34,yb+.3],[r*1.28,yb+.4],[r*1.12,yb+.43],[r*1.1,yb+.48],[r*1.2,yb+.53],[r*1.17,yb+.61],[r*1.02,yb+.64],[r,yb+.76],[r*.995,yb+2.4],[r*.96,yb+4],[r*.9,yb+5.6],[rt,yc-.06],[rt*1.07,yc-.04],[rt*1.07,yc+.02],[rt*1.0,yc+.04],[rt*1.03,yc+.14],[rt*1.18,yc+.3]];st(1.01);
      bake(true,()=>{B.lathe(p[0],p[1],low?PR.filter((_,i)=>[0,2,3,8,10,12,17].includes(i)):PR,low?14:26,{F:T,s});box(T,s-r*1.38,s+r*1.38,G-.6,yb+.22,d-r*1.38,d+r*1.38,'flrt')});
      st();box(T,s-rt*1.5,s+rt*1.5,26.86,26.97,d-rt*1.32,d+rt*1.32,'flrtb');
      // Ionic scrolls front and back
      for(const g of[1,-1]){const Z=x=>d+g*x,e=rt*1.13;for(const u of[-1,1]){const cx=s+u*rt*1.22,cy=26.62;if(low){if(g>0)disc(T,cx,cy,.24,Z(e+.02),12);continue}
          const pr=[[0,.09],[.05,.08],[.065,.03],[.1,.03],[.115,.08],[.15,.08],[.165,.04],[.195,.04],[.21,.09],[.245,.08],[.25,-.0]];for(let j=0;j<pr.length-1;j++){const[r0,a0]=pr[j],[r1,a1]=pr[j+1],l=Math.hypot(r1-r0,a1-a0)||1,nr=-(a1-a0)/l,nd=(r1-r0)/l;if(g<0&&j%2)continue;for(let i=0;i<14;i++){const t=i*PI/7,v=(i+1)*PI/7,mm=(t+v)/2,V=(w,r,a)=>[cx+cos(w)*r,cy+sin(w)*r,Z(e+a)];q(T,V(t,r0,a0),V(v,r0,a0),V(v,r1,a1),V(t,r1,a1),[cos(mm)*nr,sin(mm)*nr,nd*g],'f',nd<.4?[.55,.55,.7,.7]:null)}}}
        if(g>0)box(T,s-rt*1.25,s+rt*1.25,26.7,26.86,Z(.3),Z(e+.05),'fb')}
      // rolled sides between front and back scroll
      for(const u of[-1,1]){const cx=s+u*rt*1.22,N=low?6:10;for(let i=0;i<N;i++){const t=i*2*PI/N,v=(i+1)*2*PI/N,mm=(t+v)/2,V=(w,x)=>[cx+cos(w)*.235,26.62+sin(w)*.235,d+x],k=rt*1.13;q(T,V(t,-k),V(v,-k),V(v,k),V(t,k),[cos(mm),sin(mm),0],'s',[.8,.8,.8,.8])}}
      ctx.colliders.push([p[0],p[1],r*1.25])}
    // stepped blocking over each lodge with the crowned shield on it
    for(const c of[AC,L-AC]){at(T,c);st();bake(true,()=>{box(T,c-2.55,c+2.55,y1,y1+.34,-1.9,-.6,'flrtb');mld(T,c-2.55,c+2.55,[[-.6,y1+.34],[-.52,y1+.4],[-.4,y1+.5],[-.4,y1+.58],[-.7,y1+.62]]);box(T,c-2.45,c+2.45,y1+.34,y1+.62,-1.9,-.6,'flrt')});ctx.glow.push([...FM.at(c,PJ-1.4).slice(0,2),25,.5]);shieldStatue(T,c,y1+.06,-.16)}
    for(const k of[-2,-1,0,1,2]){const s=MC+k*3.36;const p=FM.at(s,.45);ctx.glow.push([p[0],p[1],22.4,.5]);at(FM,s);me(BRONZE);box(FM,s-.05,s+.05,22,22.9,0,.1);box(FM,s-.14,s+.14,22.3,22.95,.1,.38,'flrtb');B.emis=170;me([250,226,170]);box(FM,s-.11,s+.11,22.37,22.88,.38,.39,'f');B.emis=0}
    // floor of the porch
    set(MAT.YORK,PAVE);at(T,MC);bake(true,()=>poly([FM.at(A0,0),FM.at(L-A0,0),FM.at(L-A0,PJ+.05),FM.at(A0,PJ+.05)].map(p=>p.slice(0,2)).reverse(),(x,y)=>GH(x,y)+.03,1));
    for(const s of[A0,L-A0])post(FM.at(s,0).slice(0,2),FM.at(s,PJ).slice(0,2));for(const[a,z]of[[A0,C-1.6],[C+1.6,A1],[L-A1,L-C-1.6],[L-C+1.6,L-A0]]){post(FM.at(a,PJ).slice(0,2),FM.at(z,PJ).slice(0,2));post(FM.at(a,PJ-1.1).slice(0,2),FM.at(z,PJ-1.1).slice(0,2))}}
  function shieldStatue(T,c,y,d){ctx.statues.push({k:'devshield',fig:1,x:T.at(c,d)[0],y:T.at(c,d)[1],h:y,hd:Math.atan2(T.nx,T.ny)*180/PI,s:.84,look:[[.60,.54,.43,1],[.47,.42,.33,.7],1,90]})}
  // ================================================================================================ behind the street fronts
  const PL=(x0,y0,x1,y1,h0,h1,res=1)=>fr(Q(x0,y0),Q(x1,y1),h0,h1,{res});
  // returns of the corner wings towards the courts and the terrace
  function ret(F,a,z,cols,o={}){at(F,(a+z)/2);floors(F,a,z,PB-.4,WC-.2,cols,FL.slice(0,3),{zones:o.zones});wcorn(F,a,z,o.m0??E,o.m1??E);attic(F,a,z,cols,-.2,{m0:o.m0??E,m1:o.m1??E,e0:0,e1:0});if(o.br)for(const s of o.br)bracket(F,s)}
  {const a=PL(WX,0,WX,RY,30,45),b=PL(X-WX,RY,X-WX,0,30,45);ret(a,0,a.L,[1.95],{zones:[[0,a.L,1]],m0:1});ret(b,0,b.L,[b.L-1.95],{zones:[[0,b.L,1]],m1:1})}
  // the little step where the link stands back from the wings
  for(const[x,y,e,m]of[[WX,0,LK,0],[X-WX,LK,0,1],[X,WY,X-LK,0],[X-LK,Y-WY,X,1],[0,WY,LK,1],[LK,Y-WY,0,0]]){const F=x===WX||x===X-WX?PL(x,y,x,e,G-1,31):PL(x,y,e,y,G-1,31),o=m?{m0:-1,m1:1}:{m0:1,m1:-1};at(F,0);st();bake(true,()=>B.panel(F,0,F.L,G-.6,FR1+.1,0));B.panel(F,-.05,F.L+.07,CR-.1,PB,-.045);entab(F,0,F.L,0,o.m0,o.m1);mezz(F,0,F.L,[],0,1,o.m0,o.m1)}
  {const a=PL(X,WY,X-RX,WY,30,45),b=PL(RX,WY,0,WY,30,45);ret(a,0,a.L,[3.1],{zones:[[0,a.L,1]],m0:1});ret(b,0,b.L,[b.L-3.1],{zones:[[0,b.L,1]],m1:1})}
  {const a=PL(X-NX,NY,X,NY,30,45),b=PL(0,NY,NX,NY,30,45);ret(a,0,a.L,[a.L-3.1,a.L-8.3],{zones:[[0,a.L-5.5,0],[a.L-5.5,a.L,1]],m1:1});ret(b,0,b.L,[3.1,8.3],{zones:[[0,5.5,1],[5.5,b.L,0]],m0:1})}
  // the tall block
  const wallH=(F,a,z,h0,cols,rows,o={})=>{floors(F,a,z,h0,HC-.8,cols,rows,o);strings(F,a,z,46.95,0,o.m0,o.m1);hcorn(F,a,z,o.m0??E,o.m1??E);hattic(F,a,z,o.ac||cols,o.m0??E,o.m1??E)};
  {const F=PL(RX,RY,X-RX,RY,30,57,.9),s=x=>x-RX,cc=PBC.map(s),L=F.L;wallH(F,0,L,WA-.62,[s(10.5),...cc,s(X-10.5)],FL.slice(4),{m0:1,m1:1});at(F,L/2);floors(F,s(WX)-.3,L-s(WX)+.3,PB-.4,WA-.6,cc,FL.slice(0,4));quoin(F,0,2.6,WA,HC-1);quoin(F,L-2.6,L,WA,HC-1);
    // broken pediments with a shell over every other window of the second floor
    for(const i of[0,2,4,6,8]){const c=cc[i],y=FL[1][1];frame(F,c,FL[1][0],y,FW,0,{t:.2,x:.12});st();at(F,c);if(low){box(F,c-1.45,c+1.45,y+.2,y+.45,0,.3,'ftb')}fig(F,'devcrest',c,y+.2,-.005)}
    // carved consoles and garlands between the top windows
    if(!low)for(let i=0;i<cc.length-1;i++){const c=(cc[i]+cc[i+1])/2;fine(F,c,()=>{st(.97);for(const g of[-1,1]){lump(F,c+g*.95,HC-1.35,.13,.36,.24,0);lump(F,c+g*.95,HC-1.75,.09,.16,.14,0)}for(let k=0;k<9;k++){const u=k/4-1;lf(F,c+u*.82,HC-1.5-.42*(1-u*u),.13,.1,.13,0,u*.9)}lump(F,c,HC-1.3,.16,.16,.14,0)})}}
  for(const m of[0,1]){const P=(x0,y0,x1,y1,h0,h1,r)=>m?PL(X-x1,y1,X-x0,y0,h0,h1,r):PL(x0,y0,x1,y1,h0,h1,r),f=(F,v)=>m?F.L-v:v,A=(F,a,z)=>m?[F.L-z,F.L-a]:[a,z],mi=(a,b)=>m?{m0:b,m1:a}:{m0:a,m1:b};
    // east end: runs back from the Piccadilly face
    {const F=P(X-RX,RY,X-RX,WY,43,57);wallH(F,0,F.L,WA-.62,[2.8,6.5,10.2].map(v=>f(F,v)),FL.slice(4),mi(1,1));quoin(F,...A(F,0,1.9),WA,HC-1);quoin(F,...A(F,F.L-1.9,F.L),WA,HC-1)}
    // its back, over the court
    {const F=P(X-RX,WY,X-NX,WY,30,57);wallH(F,0,F.L,PB-.4,[1.75,5.2].map(v=>f(F,v)),FL,mi(1,-1))}
    // long wall at the back of the court and above the north wing
    {const F=P(X-NX,WY,X-NX,Y,30,57,.9),cv=[2.2,6.2,10.2,14.1].map(v=>f(F,v)),cu=[19.4,23.3,27.2].map(v=>f(F,v)),[a,z]=A(F,0,NY-WY);at(F,F.L/2);floors(F,a,z,PB-.4,WA-.6,cv,FL.slice(0,4));wallH(F,0,F.L,WA-.62,[...cv,...cu],FL.slice(4),mi(-1,1));quoin(F,...A(F,F.L-2,F.L),WA,HC-1)}}
  // ---- roofs and terraces
  const ld=()=>set(MAT.LEAD,LEAD),flat=(r,h)=>{const c=r[0];B.sel(...Q(...c),'hero');poly(r.map(p=>Q(...p)),h,1)};
  bake(true,()=>{ld();flat([[WX-.2,.5],[X-WX+.2,.5],[X-WX+.2,RY+.2],[WX-.2,RY+.2]],PB-.1);for(const[a,z]of[[.5,NX+.1],[X-NX-.1,X-.5]])flat([[a,WY-.1],[z,WY-.1],[z,NY+.1],[a,NY+.1]],PB-.1);
    for(const[a,z]of[[.5,WX-.5],[X-WX+.5,X-.5]])flat([[a,.5],[z,.5],[z,WY-.5],[a,WY-.5]],WA-.5);for(const[a,z]of[[.5,NX],[X-NX,X-.5]])flat([[a,NY+.5],[z,NY+.5],[z,Y-.5],[a,Y-.5]],WA-.5);
    const T=[[RX+.45,RY+.45],[X-RX-.45,RY+.45],[X-RX-.45,WY-.45],[X-NX-.45,WY-.45],[X-NX-.45,Y-.45],[NX+.45,Y-.45],[NX+.45,WY-.45],[RX+.45,WY-.45]];B.sel(...Q(30,20),'hero');poly(T.map(p=>Q(...p)),HA-.55,1);
    // low lead roofs and plant rooms behind the parapet: kept to the heights the laser survey gives
    const room=(x0,y0,x1,y1,h,s)=>{const o=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],p=o.map(p=>Q(...p)),n=[[x0+s,y0+s],[x1-s,y0+s],[x1-s,y1-s],[x0+s,y1-s]].map(p=>Q(...p));B.sel(...p[0],'hero');ld();slope(p,n,HA-.6,h);poly(n,h,1)};
    room(14,6.4,46.7,13.6,58.1,2.6);room(18.5,19,42.2,44.5,58.3,3);
    set(MAT.PLAIN,[150,146,136]);const blk=(x0,y0,x1,y1,h0,h1)=>{const p=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(p=>Q(...p));B.sel(...p[0],'hero');for(let i=0;i<4;i++)B.panel(fr(p[i],p[(i+1)%4]),0,i%2?y1-y0:x1-x0,h0,h1);poly(p,h1,1)};blk(24,24,37,31,58,59.8);blk(27,35.5,33.5,40,58,59.5);st(.94);for(const[x,y]of[[10,10],[50.7,10],[16,30],[44.7,30]])blk(x-.5,y-1.1,x+.5,y+1.1,HA-.6,58.9)});
  // flagstaff over the middle of Piccadilly
  {const p=Q(30.9,RY+.7);B.sel(...p,'hero');me([226,224,216]);B.lathe(...p,[[.09,HA-.5],[.085,HA+2],[.05,HA+6.4],[.09,HA+6.45],[.08,HA+6.6],[0,HA+6.65]],8);if(!low){B.sel(...p,'hi')}const d=[.86,.5],N=low?4:10,W=2.7,H=1.5,y=HA+4.75,Z=(u)=>sin(u*5.2)*.16*u-u*.12;
    const col=(u,v)=>{const a=Math.abs(u-.5)*2,b=Math.abs(v-.5)*2;if(a<.1||b<.2)return[176,26,40];if(a<.17||b<.34)return[232,232,228];const k=Math.abs(a-b);return k<.1?[196,70,76]:k<.26?[228,228,226]:[24,38,92]};B.m=MAT.PLAIN;B.flag=0;const M=low?4:10;for(let i=0;i<N;i++)for(let j=0;j<M;j++){B.c=col((i+.5)/N,(j+.5)/M);const V=(a,b)=>[p[0]+d[0]*W*a+d[1]*Z(a),p[1]+d[1]*W*a-d[0]*Z(a),y+H*b-a*a*.25];for(const g of[1,-1]){const I=[V(i/N,j/M),V((i+1)/N,j/M),V((i+1)/N,(j+1)/M),V(i/N,(j+1)/M)].map(v=>B.v(...v,d[1]*g,-d[0]*g,0,0,0,1/2048,1/2048,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}}}
  // the big Underground sign on its arm over the pavement
  {const s=8.54,F=FP,p=F.at(s,1.55);at(F,s);me([64,66,70]);box(F,s-.07,s+.07,23.55,23.72,0,1.0,'flrtb');box(F,s-.14,s+.14,23.4,23.9,0,.05);const a=F.at(s,1.55);B.lathe(a[0],a[1],[[.085,23.25],[.085,24.1]],10);box(F,s-.05,s+.05,23.58,23.7,.9,1.55,'lrtb');me([38,38,40]);roundel(p[0],p[1],24.75,Math.atan2(F.tx,F.ty)*180/PI,.6,{t:.16});ctx.glow.push([p[0],p[1],24.7,.35])}
  // small hanging signs
  const hang=(F,s,y,w,h,t,bg,fg)=>{at(F,s,'hi');me([40,40,42]);box(F,s-.02,s+.02,y+h/2,y+h/2+.04,0,w+.25,'flrtb');for(const g of[1,-1]){const p=F.at(s,.2),r=F.at(s,.2+w),H=g>0?fr(p.slice(0,2),r.slice(0,2)):fr(r.slice(0,2),p.slice(0,2));B.sel(p[0],p[1],'hi');me(bg);B.panel(H,0,w,y-h/2,y+h/2,.03);if(t)say(H,t,w/2,y,Math.min(h*.5,.2),.036,fg)}};
  if(!low){hang(FP,19.0,23.4,.55,.55,'M&S',[240,240,238],[50,50,52]);hang(FP,43.4,22.6,.7,.4,'METRO BANK',[22,48,150],W);hang(FB,23.9,22.6,.5,.75,'',[24,24,26],W);hang(FB,47.3,22.9,.6,.4,'BARCLAYS',[226,230,232],[0,120,190]);hang(FS,1,22.9,.55,.5,'KWANT',[22,22,24],W)}
  for(const[a,b]of[[CS,CE],[CE,CN],[CN,CW],[CW,CS]])post(a,b);
}
