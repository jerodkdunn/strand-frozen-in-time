// The National Portrait Gallery, measured from matched photographs: Ewan Christian's north wing with the 2023 doors, his pedimented porch, the low wing
// between them, the pilastered fronts to St Martin's Place that carry on the National Gallery, and the Duveen wing in Orange Street.
import{MAT,Frame,rng}from'./builder.js?v=86049957';
import{glass,cornice,balustrade,sign}from'./facade.js?v=86049957';
import{corPilaster,corinthian,lump}from'./orders.js?v=86049957';
import{surround,hood,recess,gablet}from'./gallery.js?v=86049957';
import{PORT,SHADE,LEAD,IRON,GREY,GOLD,BRONZE,BLACK,set,stone,plain,lit,wall,off,blk,courses,sweep,arc,legs,door,archWall,hole,fan,shaft,dentils,eggs,console,ringPath,disc,line,slope,rail,fine,giant,pila}from'./lm_npg_kit.js?v=86049957';
import{relief,bust,arms,WHO}from'./lm_npg_carve.js?v=86049957';
export const Z=17; // the sill of the three bronze doors, metres above sea level
const CLEAN=[218,211,196],BROWN=[62,42,30],GRAN=[158,158,154];
const EE=[-367.69,-20.27],WW=[-412.28,-30.78],TX=[-.22,.9756],SE=[EE[0]-TX[0]*31,EE[1]-TX[1]*31],LN=[-365.95,-27.99],LC=[-360.75,-26.79],L0=[-358.17,-37.89],PR=[-348.41,-35.61],Q0=[-345.91,-46.12],PN=[-342.58,-45.3],PS=[-338.48,-60.86],NB=[-341.24,-61.62],BN=[-339.39,-68.94],BS=[-335.98,-81.1],SS=[-334.12,-88.33],SW=[-340.23,-90.05];
export const BAYS=[3.55,8.92,13.02,17.13,22.41,27.76,31.86,35.96,41.69],NAMES=['HOLBEIN','VANDYCK','LELY','KNELLER','ROUBILIAC','HOGARTH','REYNOLDS','LAWRENCE','CHANTREY'],EB=[26.71,20.58,14.37];
const CH=.44,P0=17.62,V0=P0+9*CH,V1=V0+CH,V2=V1+.47;
const mul=(c,k)=>c.map(v=>v*k);
// ---- ground storey of the north and east walls. bays: [s, kind]; from a to z
function ground(B,F,a,z,bays,foot,seed){const jw=k=>k==='door'?1.57:1.5;let s=a;const edge=(x,y)=>x*(1+(y-V0)/2.2),vb=[.17,.51,.86,1.2,1.56];
  stone(B,CLEAN);B.bake=true;
  for(const[c,k]of[...bays,[z+99,0]]){const e=k?c-jw(k):z;if(e>s){courses(B,F,s,e,P0,CH,9);}s=k?c+jw(k):z}
  B.panel(F,a,z,V0,V2+.06,-.05,[.55,.55,.55,.55]);
  // courses that meet the flat arches, then the long plain course for the lettering
  const G=[a,...bays.flatMap(([c])=>[c-1,c+1]),z];for(let i=0;i<G.length;i+=2){const l=i?bays[i/2-1][0]:null,r=i<G.length-2?bays[i/2][0]:null,X=(c,e,w,y)=>c==null?(e<0?z:a):c+e*edge(w,y);
    blk(B,F,[[X(l,1,1.58,V0),V0],[X(r,-1,1.58,V0),V0],[X(r,-1,1.58,V1),V1],[X(l,1,1.58,V1),V1]]);blk(B,F,[[X(l,1,.87,V1),V1],[X(r,-1,.87,V1),V1],[X(r,-1,.87,V2),V2],[X(l,1,.87,V2),V2]])}
  for(const[c]of bays)for(let i=-4;i<5;i++){const q=Math.abs(i),x0=i>0?vb[i-1]:i<0?-vb[-i]:-vb[0],x1=i>0?vb[i]:i<0?-vb[-i-1]:vb[0],t=q===0?V2+.03:q<3?V2-.17:V1;blk(B,F,[[c+x0,V0],[c+x1,V0],[c+edge(x1,t),t],[c+edge(x0,t),t]],.034,.06,q?0:.02)}
  B.panel(F,a,z,V2,23.75,0);for(const[c]of bays)B.panel(F,c-.87*1.33,c+.87*1.33,V2-.17,V2+.01,0);
  // foot: granite, then the sloping plinth moulding
  s=a;for(const[c,k]of[...bays,[z+99,0]]){const dr=k==='door',e=dr?c-jw(k)+.06:z;if(k&&!dr)continue;if(e>s){const o={m0:s<=a+.01?undefined:0,m1:e>=z-.01?undefined:0};B.mould(F,s,e,[[.36,foot],[.36,17.04],[.38,17.08],[.38,17.22],[.33,17.3],[.16,17.5],[.1,17.56],[.02,17.62],[-.5,17.62]],o)}s=dr?c+jw(k)-.06:z}
  B.bake=false;
  for(const[c,k]of bays){const dr=k==='door',w=dr?1.11:1.16,y0=dr?Z:17.98,y1=21.2,A=dr?[[c-w,Z],[c-w,y1],[c+w,y1],[c+w,Z]]:[[c-w,17.62],[c-w,y1],[c+w,y1],[c+w,17.62]];stone(B,CLEAN);
    sweep(B,F,A,[[.46,-.05],[.46,.0],[.44,.03],[.39,.04],[.36,0],[.31,-.03],[.28,-.09],[.15,-.16],[.13,-.2],[.05,-.24],[0,-.29],[0,-.5,.5]]);
    if(dr){bronze(B,F,c,w,y1,seed+c);set(B,MAT.GRANITE,GRAN);B.q(F,[c-w-.5,Z+.015,.45],[c+w+.5,Z+.015,.45],[c+w+.5,Z+.015,-.8],[c-w-.5,Z+.015,-.8],[0,1,0],'t',[1,1,.5,.5]);for(const e of[-1,1]){const u=c+e*(w+.24);B.box(F,u-.24,u+.24,Z-.2,17.42,-.45,.02,'flrt')}stone(B,CLEAN);for(const e of[-1,1])B.box(F,c+e*(w+.1)-.12,c+e*(w+.1)+.12,20.02,20.12,-.35,-.02,'flrtb');
      plain(B,[255,226,178]);B.emis=150;B.box(F,c-.62,c+.62,y1-.07,y1-.03,-.3,-.24,'fb');B.emis=0}
    else{B.panel(F,c-w,c+w,17.62,17.72,-.1);B.q(F,[c-w,17.72,-.1],[c+w,17.72,-.1],[c+w,18.02,-.42],[c-w,18.02,-.42],[0,.73,.68],'t');
      B.bake=true;const m=.205;B.box(F,c-m,c+m,17.9,y1,-.5,-.25,'flr');B.bake=false;if(!B.low)for(const e of[-1,1])B.box(F,c+e*m-.035,c+e*m+.035,17.9,y1,-.3,-.215,'flr');B.box(F,c-w,c+w,20.03,20.21,-.5,-.22,'ftb');if(!B.low)B.box(F,c-w,c+w,20.16,20.24,-.5,-.18,'ftb');
      const sd=(seed*13+c*31|0)&255;for(const e of[-1,1]){const u=c+e*(m+(w-m)/2),h=(w-m)/2;glass(B,F,u-h,u+h,18,20.03,-.42,4,sd,BROWN);glass(B,F,u-h,u+h,20.21,y1,-.42,4,sd+9,BROWN)}}}
  // moulding, frieze of bull's-eyes, dentilled string
  stone(B,CLEAN);B.mould(F,a,z,[[0,22.98],[.05,23.0],[.07,23.05],[.07,23.1],[.02,23.16],[0,23.16]]);
  B.bake=true;B.mould(F,a,z,[[0,23.68],[.07,23.74],[.09,23.82],[.19,23.9],[.21,23.96],[.26,23.99],[.26,24.07],[.2,24.12],[0,24.16]]);B.bake=false;dentils(B,F,a,z,23.9,23.97,.19,.245,.17,.5);
  for(const[c]of bays){stone(B,CLEAN);sweep(B,F,[[c-1.4,23.24],[c-1.4,23.56],[c+1.4,23.56],[c+1.4,23.24],[c-1.4,23.24]],[[.05,0],[.05,.03],[.02,.035],[0,-.0]]);if(B.low)continue;
    for(const e of[-.7,.7]){const u=c+e;sweep(B,F,ringPath(u,23.4,.14,14),[[.09,0],[.09,.05],[.05,.07],[0,.03],[0,-.02]],{smooth:1});plain(B,[84,80,72]);disc(B,F,u,23.4,.14,12,.012,.5);stone(B,CLEAN)}B.box(F,c-.16,c+.16,23.3,23.5,0,.025,'flrtb')}}
// ---- Tracey Emin's doors: three leaves, five heads high, each head a few raised lines
function bronze(B,F,c,w,top,seed){const r=rng(seed*97|0),x=-.46;set(B,MAT.PLAIN,BRONZE);B.emis=0;B.panel(F,c-w,c+w,Z,top,x,[.8,.8,.6,.6]);const lw=2*w/3;
  for(let i=0;i<3;i++){const a=c-w+i*lw+.02,z=a+lw-.04,m=(a+z)/2;plain(B,mul(BRONZE,1.28));if(B.low){B.box(F,a,z,Z+.02,Z+.62,x,x+.035,'ft');for(let j=0;j<5;j++)B.box(F,a+.1,z-.1,Z+.72+j*.68,Z+1.28+j*.68,x,x+.02,'fb');continue}
    B.box(F,a,z,Z+.02,Z+.64,x,x+.045,'flrtb');B.box(F,a,a+.11,Z+.64,top-.05,x,x+.045,'flr');B.box(F,z-.11,z,Z+.64,top-.05,x,x+.045,'flr');for(let j=0;j<6;j++){const y=Z+.64+j*.68;B.box(F,a+.11,z-.11,j?y-.06:y,Math.min(y+.06,top-.05),x,x+.045,'ftb')}
    fine(B,()=>{for(let j=0;j<5;j++){const y=Z+1.02+j*.68,R=.15+r()*.03,H=.2+r()*.03,tx=(r()-.5)*.05,hh=r(),q=[];plain(B,mul(BRONZE,1.0));B.panel(F,a+.11,z-.11,y-.3,y+.3,x+.012);plain(B,mul(BRONZE,2.5));const L=(P,k=.006)=>line(B,F,P.map(([u,v])=>[m+tx+u,y+v]),k*(.8+r()*.5),x+.012,.014);
      const E=(cx,cy,rx,ry,t0,t1,n)=>{const P=[];for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n,w=1+(r()-.5)*.07;P.push([cx+Math.cos(t)*rx*w,cy+Math.sin(t)*ry*w])}return P};
      L(E(0,0,R*.82,H,2.6,6.9,9),.007);const e=.02+r()*.02;for(const s of[-1,1]){L(E(s*R*.36,e,R*.17,.018,0,6.3,6),.004);L(E(s*R*.36,e+.014,R*.25,.03,2.6,.6,4));if(r()<.6)L([[s*R*.36-.004,e],[s*R*.36+.006,e-.004]],.008)}
      const ns=r()<.5?-1:1;L([[ns*.012,e+.03],[ns*.02,-.03],[ns*.035,-.055],[0,-.062]]);L(E(0,-.10,.05,.014,2.9,.25,4));L(E(0,-.103,.042,.018,-2.9,-.25,4));
      if(hh<.45){for(const s of[-1,1]){L(E(0,.02,R*1.05,H*1.02,1.57,1.57+s*2.5,7),.008);L(E(0,-.02,R*1.25,H*1.15,1.5+s*.3,1.57+s*2.35,6));L([[s*R*.1,H*.95],[s*R*.5,H*.55],[s*R*.72,.02]])}}else if(hh<.8){L(E(0,.05,R*.98,H*.93,-.1,3.25,9),.009);for(let i=0;i<4;i++)L([[R*(-.7+i*.42),H*.93],[R*(-.5+i*.38),H*(.55+r()*.1)]])}else L(E(0,.06,R*1.0,H*.95,.1,3.05,8),.012);
      for(const s of[-1,1])L([[s*R*.42,-H*.8],[s*R*.45,-H*1.15],[s*R*1.3,-.29]])}})}}
// ---- the round-arched upper windows
// a carved portrait filling a roundel of radius r
const portrait=(B,F,s,y,r,d,who,c)=>{stone(B,c);const go=()=>relief(B,F,s,y,r,r,bust(WHO[who[0]+who.slice(1).toLowerCase()]||WHO.Lely),{d,kz:r*.8,nx:B.low?7:28,ny:B.low?8:30,ax:.97,ay:.97,in:(x,y)=>x*x+y*y<1.06});B.low?go():fine(B,go)};
function upper(B,F,bays,a,z,seed,T){const hc=27.42,R=1.42,n=B.low?8:20;stone(B,CLEAN);B.bake=true;let s=a;
  for(let i=0;i<bays.length;i++){const c=bays[i],e=i<bays.length-1?(c+bays[i+1])/2:z;archWall(B,F,s,e,24.16,32.1,c,1.8,24.16,hc,n);s=e}B.bake=false;
  bays.forEach((c,i)=>{stone(B,CLEAN);B.bake=true;for(const e of[-1,1]){const X=x=>c+e*x,V=[[1.8,0],[1.8,-.14],[1.58,-.14],[1.58,-.32],[1.36,-.32],[1.36,-.5],[1.15,-.5],[1.15,-.66]];for(let k=0;k<V.length-1;k++){const[p,d]=V[k],[q,f]=V[k+1],N=Math.abs(p-q)<.01?[-e,0,0]:[0,0,1];B.q(F,[X(p),24.16,d],[X(q),24.16,f],[X(q),hc,f],[X(p),hc,d],N,N[0]?'s':'f',[.75,.6,.6,.75])}}
    sweep(B,F,arc(c,hc,R,n),B.low?[[.63,0],[.6,.12],[.36,.04],[.17,-.1],[.17,-.24],[0,-.28],[0,-.46,.6]]:[[.63,0],[.63,.08],[.6,.12],[.52,.11],[.47,.05],[.42,.075],[.36,.03],[.32,-.03],[.2,-.08],[.17,-.1],[.17,-.22],[.02,-.26],[0,-.28],[0,-.46,.6]],{smooth:1});
    fan(B,F,c,hc,R,n,-.45);B.box(F,c-1.18,c+1.18,26.66,hc,-.66,-.44,'fb');B.q(F,[c-1.8,24.16,0],[c+1.8,24.16,0],[c+1.8,24.16,-.7],[c-1.8,24.16,-.7],[0,1,0],'t',[1,1,.6,.6]);B.bake=false;
    // impost ledges between the arches
    const l=i?bays[i-1]+2.05:a,r=i<bays.length-1?bays[i+1]-2.05:z;if(c-2.05-l>.2)B.mould(F,l,c-2.05,[[0,27.36],[.05,27.42],[.05,27.48],[.1,27.53],[.1,27.6],[0,27.66]],{m0:l===a?undefined:0,m1:0});if(i===bays.length-1&&r-c-2.05>.2)B.mould(F,c+2.05,r,[[0,27.36],[.05,27.42],[.05,27.48],[.1,27.53],[.1,27.6],[0,27.66]],{m0:0});
    for(const e of[-1,1])B.box(F,c+e*2.0-.1,c+e*2.0+.1,27.36,27.66,0,.13,'flrtb');
    for(const e of[-1,1])for(const[x,d]of[[1.72,-.03],[1.5,-.2],[1.28,-.38]])shaft(B,F,c+e*x,d,.082,24.2,hc-.04,{cap:.42});shaft(B,F,c,-.5,.105,24.2,27.3,{cap:.46,seg:10});
    // tympanum: a sunk lunette, roundel and the name on its tablet
    sweep(B,F,arc(c,hc+.12,1.16,B.low?8:16,Math.PI*.97,Math.PI*.03),[[.06,-.45],[.06,-.42],[0,-.42],[0,-.455]],{smooth:1});
    sweep(B,F,ringPath(c,27.96,.49,B.low?12:24),[[.1,-.45],[.1,-.39],[.06,-.36],[.02,-.38],[0,-.41],[0,-.47]],{smooth:1});
    if(T&&T[i])portrait(B,F,c,27.94,.46,-.47,T[i],mul(CLEAN,.97));stone(B,CLEAN);
    B.box(F,c-.31,c+.31,27.1,27.27,-.45,-.405,'flrtb');if(!B.low&&T&&T[i]){const q=T.txt(T[i],'serif');sign(B,F,c-.27,c+.27,27.125,27.25,-.395,q,[120,112,98])}
    if(!B.low)fine(B,()=>{const k=mul(CLEAN,.84);stone(B,k);for(let j=0;j<27;j++){const t=Math.PI*(j+.5)/27,u=c+Math.cos(t)*1.515,v=hc+Math.sin(t)*1.515;lump(B,F,u,v,.075,.055,.085,-.19,t+(j&1?.9:-.2))}})
    const sd=(seed*7+c*19|0)&255;for(const e of[-1,1]){const u=c+e*.64,h=.51;glass(B,F,u-h,u+h,24.22,26.66,-.62,4,sd,BROWN);plain(B,BROWN);B.box(F,u-h,u+h,25.42,25.48,-.62,-.58,'ftb')}stone(B,CLEAN);B.box(F,c-.15,c+.15,24.16,26.7,-.66,-.56,'flr')})}
// ---- everything above the arches: moulding, vents, the great bracketed cornice and the parapet with its dies
function crown(B,F,vents,dies,o={}){const L=F.L;stone(B,CLEAN);B.bake=true;B.mould(F,0,L,[[0,32.08],[.04,32.12],[.04,32.19],[.09,32.28],[.12,32.33],[.12,32.4],[0,32.46]]);let s=0;for(const c of[...vents,L+.58]){B.panel(F,s,Math.min(L,c-.575),32.46,33.05);if(c<L){B.panel(F,c-.575,c+.575,32.46,32.57);B.panel(F,c-.575,c+.575,32.97,33.05);recess(B,F,c-.575,c+.575,32.57,32.97,.35);plain(B,BLACK);B.panel(F,c-.575,c+.575,32.57,32.97,-.34,[.3,.3,.2,.2]);stone(B,CLEAN)}s=c+.575}
  B.mould(F,0,L,[[0,33.02],[.06,33.06],[.1,33.16],[.12,33.18],[.12,33.5],[.25,33.52],[.25,33.56],[.42,33.72],[.44,33.76],[.44,33.8],[.3,33.82],[.3,34.42],[.98,34.46],[1.0,34.48],[1.0,34.62],[1.04,34.66],[1.1,34.78],[1.1,34.84],[.9,34.9],[-.02,34.97]]);B.bake=false;
  dentils(B,F,0,L,33.24,33.48,.12,.23,.27,.58);eggs(B,F,0,L,33.56,33.74,.26,.41,.3);const n=Math.round(L/.97),w=L/n;for(let i=0;i<=n;i++){const c=i*w;if(B.low&&i%2)continue;if(c>.3&&c<L-.3)console(B,F,c,.3,33.84,34.44,.3,.88)}
  if(!B.low)for(let i=0;i<n;i++)B.box(F,(i+.24)*w,(i+.76)*w,34.3,34.43,.3,.8,'b',.6);
  B.bake=true;B.panel(F,0,L,34.95,36.5,-.06);B.mould(F,0,L,[[-.06,35.28],[-.02,35.3],[-.06,35.34]]);B.mould(F,0,L,[[-.06,36.46],[.05,36.5],[.07,36.56],[.07,36.64],[.02,36.7],[-.5,36.74]]);for(const c of dies){const a=Math.max(0,c-.55),z=Math.min(L,c+.55);B.box(F,a,z,34.95,36.52,-.06,.03,'flr');B.box(F,a-.04,z+.04,36.48,36.8,-.5,.14,'flrtb')}
  const Q=off(F,0,L,-.45);B.q(Q,[L,34.9,0],[0,34.9,0],[0,36.74,0],[L,36.74,0],[0,0,-1]);B.bake=false}
const quoins=(B,F,a,z)=>{stone(B,CLEAN);const n=18;for(let i=0;i<n;i++){const y=24.2+i*CH;if(y>27.3-CH&&y<27.5)continue;const k=i&1?.16:0,P=[[a+(a>F.L/2?k:0),y],[z-(a>F.L/2?0:k),y],[z-(a>F.L/2?0:k),y+CH-.01],[a+(a>F.L/2?k:0),y+CH-.01]];if(y+CH<32.1)blk(B,F,P,.035,.06,.055)}};
export function northWing(B,ctx,T){const{GH}=ctx,F=lit(B,wall([EE,WW]),15.5,21.4,.5),L=F.L,foot=15.9;B.sel(-385,-22,'hero');
  ground(B,F,0,L,BAYS.map((s,i)=>[s,i>0&&i<4?'door':'win']),foot,3);upper(B,F,BAYS,0,L,5,Object.assign([...NAMES],{txt:ctx.txt}));crown(B,F,BAYS,[.5,6.2,10.97,15.08,19.77,25.1,29.8,33.9,38.8,45.2]);quoins(B,F,.02,1.05);quoins(B,F,L-1.05,L-.02);
  const c=BAYS[2];sign(B,F,c-2.47,c+2.47,22.57,22.9,.012,ctx.txt([...'NATIONAL PORTRAIT GALLERY'].join('\u200a'),'serif'),[186,164,118]);
  plain(B,BLACK);const pq=BAYS[1]+2.05;B.box(F,pq-.31,pq+.31,18.78,19.08,0,.03,'flrtb');sign(B,F,pq-.24,pq+.24,18.86,19,.035,ctx.txt('ROSS PLACE','serif'),[196,190,178]);
  plain(B,IRON);for(const s of[6.2,19.77,38.75])B.box(F,s-.02,s+.02,17.6,34.4,.01,.045,'flr');
  for(const[s,k,u,t]of[[6.9,[40,44,54],[196,200,204],['PAUL','McCARTNEY','Photographs','1963-64']],[19.1,[176,28,38],[236,196,92],['YEVONDE','Life and Colour']]]){plain(B,k);B.box(F,s-.33,s+.33,17.98,21.68,.1,.13,'flrtb');sweep(B,F,ringPath(s+.1,21.42,.15,16),[[.015,.13],[.015,.137],[0,.137],[0,.13]]);plain(B,u);sweep(B,F,arc(s+.1,21.42,.16,18,Math.PI*1.9,Math.PI*.15),[[.016,.13],[.016,.138],[0,.138],[0,.13]]);t.forEach((q,i)=>sign(B,F,s-.24,s+.24,18.95-i*.14,19.06-i*.14,.136,ctx.txt(q,'sans'),u))}
  // the long east wall, whose foot is hidden behind the low wing and the porch
  const E=lit(B,wall([SE,EE]),15.5,21.4,.5),l=E.L,v=l-7.91;ground(B,E,v,l,[[EB[0],'win']],foot,11);stone(B,CLEAN);B.bake=true;B.panel(E,0,v,20,24.2);B.bake=false;B.mould(E,0,v,[[0,23.9],[.26,23.99],[.26,24.07],[0,24.16]],{m1:0});upper(B,E,[...EB].reverse(),0,l,9,null);crown(B,E,[...EB].reverse(),[.5,8.3,11.3,17.5,23.7,30.5]);quoins(B,E,l-1.05,l-.02);
  const X=lit(B,wall([WW,[-411.67,-35.72]],1,0),15.5,21.4,.6);ground(B,X,0,X.L,[],foot,1);stone(B,CLEAN);B.bake=true;B.panel(X,0,X.L,23.75,32.1);B.bake=false;crown(B,X,[],[.5]);quoins(B,X,.02,1.05)}
// ---- Orange Street: the Duveen wing of 1933, plain Portland stone with tall windows and a Greek key
export function duveen(B,ctx){B.sel(-430,-36,'hero');const K=[214,209,198];
  for(const[pts,k0,k1,ws]of[[[[-411.67,-35.72],[-417.12,-36.17]],0,0,[]],[[[-417.12,-36.17],[-417.16,-33.91]],0,1,[]],[[[-417.16,-33.91],[-445.46,-35.58]],1,1,[3.6,9.4,15.2,21]],[[[-445.46,-35.58],[-444.97,-46.09]],1,0,[5.2]]]){
    const F=lit(B,wall(pts,k0,k1),15.5,21.6,.6),L=F.L,g=15.9;stone(B,K);B.bake=true;let s=0;for(const c of[...ws,1e3]){const e=Math.min(L,c-1.05);B.panel(F,s,e,18.35,31.2);if(c<L){B.panel(F,c-1.05,c+1.05,18.35,18.6);B.panel(F,c-1.05,c+1.05,28.5,31.2);recess(B,F,c-1.05,c+1.05,18.6,28.5,.32)}s=c+1.05}
    set(B,MAT.GRANITE,GREY);B.mould(F,0,L,[[.1,g],[.1,18.2],[.06,18.3],[0,18.35]]);stone(B,K);
    B.mould(F,0,L,[[0,31.18],[.03,31.2],[.03,31.3],[0,31.32],[0,32.55],[.06,32.6],[.1,32.75],[.1,32.95],[.18,33.05],[.18,33.2],[.06,33.3],[.06,33.95],[.1,34],[.1,34.12],[.0,34.2],[-.04,34.3],[-.04,36.7],[.02,36.74],[.02,36.95],[-.5,37]]);B.bake=false;
    const Q=off(F,0,L,-.5);B.q(Q,[0,34.6,0],[L,34.6,0],[L,37,0],[0,37,0],[0,0,-1]);
    // Greek key
    if(!B.low){const n=Math.max(1,Math.round(L/1.15)),w=L/n,t=.075,h0=31.5,h1=32.4,x=.03;for(let i=0;i<n;i++){const a=i*w,b=(u0,u1,y0,y1)=>B.box(F,a+u0*w,a+u1*w,y0,y1,0,x,'flrtb');b(0,1,h0,h0+t);b(.06,.06+t/w,h0,h1);b(.06,.8,h1-t,h1);b(.8-t/w,.8,h0+.28,h1);b(.34,.8,h0+.28,h0+.28+t);b(.34,.34+t/w,h0+.28,h1-.27);b(.34,.6,h1-.27-t,h1-.27)}}
    for(const c of ws){const a=c-1.05,z=c+1.05;stone(B,K);if(!B.low)sweep(B,F,door(a-.32,z+.32,18.4,29.6),[[0,0],[-.02,-.012],[-.3,-.012]]);plain(B,[40,38,36]);B.box(F,a,z,22.5,24.2,-.3,-.2,'ftb');if(!B.low)for(let i=0;i<11;i++)B.box(F,a+.1+i*.175,a+.18+i*.175,22.6,24.1,-.2,-.17,'flr');for(const e of[-.36,.36])B.box(F,c+e-.03,c+e+.03,18.6,28.5,-.28,-.2,'flr');
      for(const[y0,y1]of[[18.6,22.5],[24.2,28.5]]){glass(B,F,a,z,y0,y1,-.27,4,(c*17|0)&255,[38,36,34]);B.box(F,a,z,y0+(y1-y0)*.68,y0+(y1-y0)*.68+.06,-.27,-.2,'ftb')}}}}
// ---- the porch of 1896: channelled stone, one great arch, a loggia of little Corinthian pilasters with roundels, and a pediment
export function porch(B,ctx){B.sel(-347,-41,'hero');const sL=1.28,{GH}=ctx,g=15.1,cy=19.25,T=[208,198,176];
  const F0=wall([Q0,PR],0,1),a=F0.at(sL,0),F=lit(B,wall([[a[0],a[1]],PR],1,1),15,14,.4),L=F.L,c=L/2;stone(B,T);B.bake=true;
  const ch=.425,h0=17.05,n=14,ht=h0+n*ch; // channelled courses stop at the arch
  B.mould(F,0,c-2.72,[[.22,g],[.22,15.75],[.16,15.85],[.1,15.95],[0,16.0],[-.2,16.0]],{m1:0});B.mould(F,c+2.72,L,[[.22,g],[.22,15.75],[.16,15.85],[.1,15.95],[0,16.0],[-.2,16.0]],{m0:0});
  const Rv=3.62,Ri=2.76,y00=16.0,N=17;for(let i=0;i<N;i++){const y0=y00+i*(23-y00)/N,y1=y0+(23-y00)/N,m=(y0+y1)/2,hw=y=>y<=cy?Ri:Math.sqrt(Math.max(0,Rv*Rv-(y-cy)**2)),o0=y1<=cy+.1?Ri:hw(y0),o1=y1<=cy+.1?Ri:hw(y1);if(y0>cy+Rv-.02)courses(B,F,0,L,y0,y1-y0,1);else for(const e of[-1,1]){const X=q=>c+e*q;const P=e<0?[[0,y0],[X(o0),y0],[X(o1),y1],[0,y1]]:[[X(o0),y0],[L,y0],[L,y1],[X(o1),y1]];B.panel(F,Math.min(P[0][0],P[3][0]),Math.max(P[1][0],P[2][0]),y0,y1,-.05,[.5,.5,.5,.5]);blk(B,F,P,.03,.05)}}
  // voussoirs: long and short alternate by pairs as in the photographs
  const nv=19;for(let i=0;i<nv;i++){const t0=Math.PI*(i/nv)*1.0,t1=Math.PI*(i+1)/nv,p=(t,r)=>[c+Math.cos(t)*r,cy+Math.sin(t)*r];blk(B,F,[p(t0,Ri),p(t0,Rv),p(t1,Rv),p(t1,Ri)],.03,.05)}
  // polished grey granite order
  set(B,MAT.GRANITE,[150,146,138]);const nA=B.low?12:28;sweep(B,F,legs(c,1.97,15.95,cy,nA),[[.79,-.06],[.79,.02],[.72,.05],[.64,.02],[.62,-.1],[.5,-.16],[.46,-.12],[.38,-.16],[.36,-.3],[.24,-.36],[.2,-.32],[.12,-.36],[.1,-.48],[0,-.52],[0,-.9,.5]],{smooth:1});B.box(F,c-2.76,c-1.97,g,15.96,-.8,.14,'flrt');B.box(F,c+1.97,c+2.76,g,15.96,-.8,.14,'flrt');
  stone(B,T);fan(B,F,c,cy+.02,1.97,nA,-.72);B.box(F,c-1.97,c+1.97,18.72,cy+.1,-.95,-.66,'fb');B.bake=false;sweep(B,F,[[c-1.66,cy+.14],...arc(c,cy+.14,1.66,nA),[c+1.66,cy+.14],[c-1.66,cy+.14]],[[.09,-.72],[.09,-.66],[.04,-.64],[0,-.68],[0,-.72]]);
  stone(B,T);(B.low?f=>f():f=>fine(B,f))(()=>relief(B,F,c,cy+.14+.62,1.5,.83,(x,y,z)=>arms(x,y+.42,z),{ax:1,ay:.553,d:-.72,kz:.85,nx:B.low?18:76,ny:B.low?10:44}));
  sign(B,F,c-1.9,c+1.9,18.86,19.14,-.65,ctx.txt([...'NATIONAL PORTRAIT GALLERY'].join('\u200a'),'serif'),GOLD);
  set(B,MAT.GRANITE,[150,146,138]);B.box(F,c-.19,c+.19,15.6,18.75,-.95,-.66,'flr');plain(B,[36,30,26]);B.panel(F,c-1.97,c+1.97,15.6,18.75,-1.6,[.5,.5,.3,.3]);B.box(F,c-1.97,c+1.97,15.3,15.6,-1.6,-.5,'ft');set(B,MAT.GRANITE,[118,114,108]);for(const e of[-1,1])B.q(F,[c+e*1.97,15.6,-1.6],[c+e*1.97,15.6,-.5],[c+e*1.97,18.75,-.5],[c+e*1.97,18.75,-1.6],[-e,0,0],'s',[.4,.8,.8,.4]);B.q(F,[c-1.97,18.73,-.66],[c+1.97,18.73,-.66],[c+1.97,18.73,-1.6],[c-1.97,18.73,-1.6],[0,-1,0],'t',[.6,.6,.3,.3]);stone(B,T);B.q(F,[0,g,-.5],[0,g,-.02],[0,25,-.02],[0,25,-.5],[-1,0,0],'s');
  // oak doors: square panels worked to a point
  for(const e of[-1,1]){const u=c+e*1.08,OAK=[128,72,38];plain(B,OAK);B.box(F,u-.86,u+.86,15.6,18.0,-1.35,-1.3,'flr');plain(B,mul(OAK,1.12));if(!B.low)fine(B,()=>{for(let a=0;a<4;a++)for(let b=0;b<6;b++){const x=u-.635+a*.423+(a<2?-.01:.01),y=15.82+b*.385,h=.155,C=[x,y,-1.255],Q=[[x-h,y-h],[x+h,y-h],[x+h,y+h],[x-h,y+h]].map(q=>[...q,-1.3]);for(let k=0;k<4;k++){const[p,q]=[Q[k],Q[(k+1)%4]],n=[[0,-.3],[.3,0],[0,.3],[-.3,0]][k];B.q(F,p,q,C,C,[...n,.95],'f',[.7,.7,1,1])}}plain(B,[60,34,18]);B.box(F,u-.012,u+.012,15.6,18,-1.3,-1.285,'f')});glass(B,F,u-.85,u+.85,18.02,18.72,-1.32,4,77,[60,40,26])}
  const upper_=(G,lg,bust)=>{const l=G.L;stone(B,T);B.bake=true;
    B.mould(G,0,l,[[0,22.95],[.05,22.98],[.07,23.04],[.02,23.1],[0,23.1],[0,23.52],[.06,23.56],[.1,23.64],[.24,23.7],[.28,23.76],[.33,23.8],[.33,23.88],[.1,23.95],[.06,23.97],[.06,24.18],[0,24.2]]);
    B.panel(G,0,lg,24.2,26.0);B.mould(G,0,l,[[0,25.78],[.05,25.8],[.05,25.95],[.09,25.97],[.09,26.08],[.14,26.12],[.16,26.16],[.1,26.2],[.1,26.36],[.36,26.42],[.38,26.52],[.66,26.56],[.66,26.72],[.7,26.76],[.74,26.87],[0,26.9]]);B.bake=false;dentils(B,G,0,l,26.2,26.4,.1,.3,.23,.56);
    };
  upper_(F,L);const pil=[.27,2.05,3.84,5.68,7.47,9.25].map(v=>v*L/9.52),mini=(G,s)=>{stone(B,T);B.box(G,s-.24,s+.24,24.2,24.34,0,.14,'flrt');B.box(G,s-.19,s+.19,24.34,25.48,0,.1,'flr');if(!B.low){sweep(B,G,[[s-.1,24.46],[s-.1,25.36],[s+.1,25.36],[s+.1,24.46],[s-.1,24.46]],[[.03,.1],[0,.075],[-.03,.1]]);stone(B,mul(T,.86));for(const[e,k]of[[-.13,.1],[0,.1],[.13,.1],[-.07,.2],[.07,.2]])lump(B,G,s+e,25.46+k,.055,.085,.06,.1);stone(B,T)}B.box(G,s-.25,s+.25,25.7,25.78,0,.19,'flrtb');B.box(G,s-.2,s+.2,25.44,25.7,0,.11,'flr')},wreath=(G,s,k)=>{const y=24.99;stone(B,T);sweep(B,G,ringPath(s,y,.44,B.low?12:24),[[.16,0],[.14,.07],[.08,.11],[.02,.07],[0,.02],[0,-.03]],{smooth:1});if(!B.low){stone(B,mul(T,.82));for(let i=0;i<20;i++){const t=i*Math.PI/10;lump(B,G,s+Math.cos(t)*.52,y+Math.sin(t)*.52,.085,.045,.05,.07,t+1.9)}}stone(B,T);B.box(G,s-.3,s+.3,24.25,24.36,0,.03,'flrtb');portrait(B,G,s,y,.43,-.03,['STANHOPE','CLARENDON','HOGARTH','CARLYLE','MACAULAY'][k],mul(T,.95));stone(B,T)};
  pil.forEach(s=>mini(F,s));[0,2,4].forEach((k,i)=>wreath(F,(pil[k]+pil[k+1])/2,[3,0,4][i]));
  for(const k of[1,3]){const s=(pil[k]+pil[k+1])/2,a=s-.44,z=s+.44;plain(B,[62,66,70]);B.panel(F,a,z,24.28,25.5,.006);plain(B,[36,38,40]);if(!B.low){for(let i=1;i<5;i++)B.box(F,a+i*.176-.008,a+i*.176+.008,24.28,25.5,0,.014,'f');for(let i=1;i<6;i++)B.box(F,a,z,24.28+i*.2-.008,24.28+i*.2+.008,0,.014,'f');sweep(B,F,ringPath(s,24.9,.24,14),[[.03,.006],[.03,.02],[0,.02],[0,.006]])}stone(B,T);surround(B,F,a,z,24.28,25.5,.12,.05)}
  // pediment
  stone(B,T);gablet(B,F,{a:-.72,z:L+.72,y:26.72,rise:2.42,dF:.02,x:.72,T:.42,D:9.2,dent:!B.low});
  // north flank
  const G=lit(B,wall([PR,L0],1,0),15,14,.5),l=G.L,m=4.4;stone(B,T);B.bake=true;B.mould(G,0,l,[[.22,g],[.22,15.75],[.1,15.95],[0,16.0],[-.4,16.0]]);
  for(let i=0;i<17;i++){const y0=16+i*(23-16)/17,h=7/17,y1=y0+h,o=y1<19.75?3.05:y0>21.9?0:y0<20.1?1.7:Math.sqrt(Math.max(.04,1.7*1.7-(Math.max(0,Math.min(y0,y1)-20.15))**2));if(!o)courses(B,G,0,l,y0,h,1);else{courses(B,G,0,m-o,y0,h,1);courses(B,G,m+o,l,y0,h,1)}}
  B.panel(G,m-3.05,m+3.05,16,19.75,-.35);B.panel(G,m-1.72,m+1.72,19.6,22.0,-.35);B.bake=false;
  sweep(B,G,arc(m,20.15,1.16,B.low?10:20),[[.55,-.05],[.55,.06],[.5,.1],[.42,.08],[.4,.0],[.2,-.06],[.16,-.02],[.04,-.06],[0,-.1],[0,-.35]],{smooth:1});for(const e of[-1,1])B.box(G,m+e*1.42-.28,m+e*1.42+.28,16,20.15,-.35,.04,'flr');
  for(const e of[-1,1]){B.box(G,m+e*2.86-.18,m+e*2.86+.18,16,19.45,-.35,.02,'flr');hood(B,G,...(e<0?[m-3.12,m-1.68]:[m+1.68,m+3.12]),19.5,.2,false);B.box(G,...(e<0?[m-3.05,m-1.7]:[m+1.7,m+3.05]),19.25,19.52,-.35,0,'fb');plain(B,[60,42,30]);glass(B,G,...(e<0?[m-2.66,m-1.7]:[m+1.7,m+2.66]),16,19.25,-.3,1,91,[70,50,34]);stone(B,T)}
  B.box(G,m-1.16,m+1.16,19.3,19.85,-.35,-.08,'fb');fan(B,G,m,19.85,1.16,12,-.3);B.box(G,m-.17,m+.17,16,19.3,-.35,-.1,'flr');sweep(B,G,ringPath(m,20.6,.4,18),[[.14,-.3],[.12,-.2],[.05,-.18],[0,-.24],[0,-.3]],{smooth:1});for(const e of[-1,1])glass(B,G,m+e*.66-.5,m+e*.66+.5,16,19.3,-.3,1,92,[80,54,34]);
  upper_(G,l);const pn=[.3,2.15,3.5,5.3,6.72,8.48];pn.forEach(s=>mini(G,s));[1.22,4.4,7.6].forEach((s,i)=>wreath(G,s,[1,2,3][i]));if(!B.low)for(const s of[2.83,6.0])sweep(B,G,[[s-.38,24.32],[s-.38,25.45],[s+.38,25.45],[s+.38,24.32],[s-.38,24.32]],[[.05,0],[.05,.04],[0,.02],[0,-.02]]);
  // the recessed link to the pilastered front
  const K=lit(B,wall([PN,Q0],0,0),15,14,.5),K2=lit(B,wall([Q0,[a[0],a[1]]],0,0),15,14,.5);stone(B,T);B.bake=true;B.panel(K,0,K.L,g,26.1);hole(B,K2,0,sL,g,20.6,.28,1.02,16.75,18.05);hole(B,K2,0,sL,20.6,26.1,.28,1.02,21.3,23.3);for(const[y0,y1]of[[16.75,18.05],[21.3,23.3]]){recess(B,K2,.28,1.02,y0,y1,.2);glass(B,K2,.28,1.02,y0,y1,-.2,0,33,BROWN);stone(B,T);surround(B,K2,.28,1.02,y0,y1,.12,.05)}B.bake=false;hood(B,K2,.05,1.25,18.35,.2,false);
  for(const q of[K,K2]){B.mould(q,0,q.L,[[0,20.62],[.07,20.66],[.07,20.84],[.11,20.9],[.11,20.96],[0,21]]);cornice(B,q,0,q.L,26.1,.95,.05,{dent:false,m0:0,m1:0})}for(const s of[.55,2.55])pila(B,K,s,.9,16.17,25.01,.2);
  // its side above the link
  const S=lit(B,wall([[...F0.at(sL,-9).slice(0,2)],[a[0],a[1]]],0,1),15,14,.6);stone(B,T);B.bake=true;B.panel(S,0,S.L,g,26.9);B.mould(S,0,S.L,[[0,26.4],[.66,26.56],[.74,26.87],[0,26.9]],{m0:0});B.bake=false;
  return{F,G,c}}
// ---- the low wing between porch and north wing
export function lowWing(B,ctx){B.sel(-360,-32,'hero');const A=[[[L0,LC],0,1,[2.57,8.83]],[[LC,LN],1,0,[2.68]]];for(const[p,k0,k1,ws]of A){const F=lit(B,wall(p,k0,k1),15,9.4,.5),L=F.L;ground2(B,F,ws);if(k0)['NATIONAL','PORTRAIT','GALLERY'].forEach((t,i)=>sign(B,F,.2,1.06,20.72-i*.44,20.95-i*.44,.02,ctx.txt(t,'serif'),GOLD));
    stone(B,CLEAN);B.bake=true;B.mould(F,0,L,[[0,22.62],[.05,22.66],[.08,22.74],[.02,22.8],[0,22.8],[0,23],[.08,23.05],[.1,23.1],[.1,23.52],[.4,23.56],[.42,23.72],[.46,23.78],[.5,23.9],[.1,24.02],[0,24.05]]);B.bake=false;const n=Math.round(L/.62);for(let i=0;i<n;i++)console(B,F,(i+.5)*L/n,.2,23.08,23.55,.1,.36)}}
function ground2(B,F,ws){const L=F.L;ground(B,F,0,L,ws.map(s=>[s,'win']),15.4,7)}
// ---- the pilastered fronts to St Martin's Place, same order and levels as the National Gallery
export function flank(B,ctx){const f=16.15,top=f+11,T=[214,206,189];
  const ent=(F,a,z,x)=>{B.mould(F,a,z,[[0,f+8.84],[x+.02,f+8.86],[x+.02,f+9.1],[x+.05,f+9.11],[x+.05,f+9.36],[x+.11,f+9.4],[x+.11,f+9.47],[x+.01,f+9.5],[x+.01,f+10.02],[0,f+10.03]])};
  const front=(pts,k0,k1,ws,pil,o={})=>{const F=lit(B,wall(pts,k0,k1),14.5,14.5,.5),L=F.L,rows=[[14.3,f+4.9],[f+4.9,f+11.04]],W=ws.flatMap(([c,k])=>[[c,.53,k==='door'?15.55:15.85,f+1.95,k],[c,.5,f+5.2,f+7.3,k==='blind'?'blind':'win']]);stone(B,T);B.bake=true;
    for(const[r0,r1]of rows){let s=0;const H=W.filter(q=>q[2]>=r0&&q[3]<=r1);for(const[c,w,y0,y1]of H){B.panel(F,s,c-w,r0,r1);B.panel(F,c-w,c+w,r0,y0);B.panel(F,c-w,c+w,y1,r1);s=c+w}B.panel(F,s,L,r0,r1)}
    B.mould(F,0,L,[[.27,14.3],[.27,f-.46],[.32,f-.44],[.32,f-.2],[.3,f-.12],[0,f-.06]]);B.bake=false;
    for(const[c,w,y0,y1,k]of W){const a=c-w,z=c+w,up=y0>f+4;stone(B,T);recess(B,F,a,z,y0,y1,.24);if(k==='blind'&&up){stone(B,mul(T,.94));B.panel(F,a,z,y0,y1,-.22,[.8,.8,.6,.6])}else if(k==='door'&&!up){plain(B,[34,58,46]);B.panel(F,a,z,y0,y1-.5,-.24);glass(B,F,a,z,y1-.5,y1,-.22,0,5,BROWN)}else glass(B,F,a,z,y0,y1,-.24,0,(c*37|0)&255,BROWN);stone(B,T);surround(B,F,a,z,y0,y1,.17,.06);if(up)hood(B,F,a-.24,z+.24,y1+.28,.2,false);else hood(B,F,a-.36,z+.36,y1+.3,.32,!B.low)}
    B.mould(F,0,L,[[0,f+4.5],[.07,f+4.53],[.07,f+4.72],[.13,f+4.78],[.13,f+4.9],[0,f+4.97]]);for(const c of pil)pila(B,F,c,.95,f+.02,f+8.86,.2);
    B.bake=true;ent(F,0,L,.02);cornice(B,F,0,L,f+10,1.0,.02,{dent:false});for(const[a,z]of o.res||[]){ent(F,a,z,.22);B.mould(F,a,z,[[0,f+10.02],[.3,f+10.06],[.34,f+10.2],[.72,f+10.34],[.8,f+10.5],[1.16,f+10.56],[1.16,f+10.78],[1.22,f+11],[0,f+11.02]],{m0:a<.1?undefined:0,m1:z>L-.1?undefined:0})}B.bake=false;dentils(B,F,0,L,f+10.2,f+10.42,.1,.52,.32,.55);
    B.panel(F,0,L,f+11,f+11.45,-.02);if(B.low)B.box(F,0,L,f+11.4,f+12.42,-.4,0,'ft');else balustrade(B,F,0,L,f+11.4,1.02,-.4,0,{pier:o.pier||3.2});for(const[a,z]of o.res||[])B.box(F,a+.1,z-.1,f+11,f+12.5,-.42,.1,'flrt');return F};
  B.sel(-338,-56,'hero');front([PS,PN],1,1,[[4.2,'blind'],[8.1,'blind'],[12.0,'blind']],[.47,2.3,5.85,10.35,13.85,15.63],{res:[[0,2.85],[5.3,6.4],[9.8,10.9],[13.3,16.09]],pier:5.3});
  front([NB,PS],0,1,[],[1.0,2.3],{});
  B.sel(-340,-66,'hero');front([BN,NB],0,0,[[.9,'win'],[3.75,'door'],[6.6,'win']],[]);
  B.sel(-335,-85,'hero');front([SS,BS],0,0,[[.9,'win'],[3.6,'win'],[6.3,'win']],[]);front([SW,SS],0,1,[[2.9,'blind']],[.9,5.5],{});
  // the bow: four giant columns round a drum, three windows between
  B.sel(-335,-75,'hero');const[cx,cy]=BOW,R=BOWR,ang=p=>Math.atan2(p[1]-cy,p[0]-cx),a0=ang(BS),a1=ang(BN),n=12,P=[];for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n;P.push([cx+Math.cos(t)*R,cy+Math.sin(t)*R])}P[0]=BS;P[n]=BN;
  const F=lit(B,wall(P,0,0),14.5,14.5,.5),L=F.L,wc=[.25,.5,.75].map(k=>k*L);stone(B,T);B.bake=true;for(const[r0,r1,y0,y1]of[[14.3,f+4.9,15.85,f+1.95],[f+4.9,f+11.04,f+5.2,f+7.3]]){let s=0;for(const c of wc){B.panel(F,s,c-.62,r0,r1);B.panel(F,c-.62,c+.62,r0,y0);B.panel(F,c-.62,c+.62,y1,r1);s=c+.62}B.panel(F,s,L,r0,r1)}B.mould(F,0,L,[[.27,14.3],[.27,f-.46],[.32,f-.44],[.32,f-.2],[.3,f-.12],[0,f-.06]]);B.bake=false;
  for(const c of wc)for(const[y0,y1]of[[15.85,f+1.95],[f+5.2,f+7.3]]){const S=off(F,c-.9,c+.9,0);S.R=F.R;const g=S.L/2;stone(B,T);recess(B,S,g-.62,g+.62,y0,y1,.24);glass(B,S,g-.62,g+.62,y0,y1,-.24,0,(c*29|0)&255,[206,202,190]);stone(B,T);surround(B,S,g-.62,g+.62,y0,y1,.16,.06);if(y0<18)hood(B,S,g-.98,g+.98,y1+.28,.3,false)}
  B.mould(F,0,L,[[0,f+4.5],[.07,f+4.53],[.07,f+4.72],[.13,f+4.78],[.13,f+4.9],[0,f+4.97]]);B.bake=true;const x=.95;B.mould(F,0,L,[[0,f+8.84],[x,f+8.86],[x,f+9.1],[x+.03,f+9.11],[x+.03,f+9.36],[x+.09,f+9.4],[x+.09,f+9.47],[x,f+9.5],[x,f+10.02],[x+.1,f+10.06],[x+.14,f+10.2],[x+.5,f+10.34],[x+.6,f+10.5],[x+.94,f+10.56],[x+.94,f+10.78],[x+1,f+11],[0,f+11.02]]);B.bake=false;dentils(B,F,.2,L-.2,f+10.2,f+10.4,x,x+.42,.4,.55);
  B.box(F,0,L,f+11,f+11.45,0,x-.1,'ft');const Bq=wall(P.map(p=>{const l=Math.hypot(p[0]-cx,p[1]-cy);return[cx+(p[0]-cx)/l*(l+.8),cy+(p[1]-cy)/l*(l+.8)]}));if(B.low)B.box(Bq,0,Bq.L,f+11.4,f+12.42,-.4,0,'ft');else balustrade(B,Bq,0,Bq.L,f+11.4,1.02,-.4,0,{pier:4.4});
  for(const k of[.125,.375,.625,.875])giant(B,F,k*L,.38,.44,f+.1,f+8.86);}
const BOW=[-339.0,-75.35],BOWR=6.42;
// ---- roofs, and the gallery's own skylights
export function roofs(B,ctx){const{triF}=ctx,P=(p,h,c=LEAD,m=MAT.LEAD)=>{set(B,m,c);B.poly(p,[],h,1,triF)};B.sel(-390,-40,'hero');B.bake=true;
  const main=[[-367.07,-20.57],[-411.87,-31.17],[-411.2,-36.3],[-417.5,-36.8],[-417.6,-34.7],[-444.7,-36.3],[-444.3,-46.6],[-439.6,-46.5],[-439.3,-51.6],[-426.1,-50.8],[-412.2,-49.7],[-411.6,-53.4],[-406.9,-52.4],[-404.6,-61.6],[-361.3,-50.1]];P(main,34.95,[150,152,150],MAT.LEAD);
  P([[-427.6,-54.6],[-421.4,-54.6],[-421.4,-48.8],[-427.6,-48.8]],(x,y)=>ctx.raw(x,y)-.03,[120,118,112],MAT.SETT); // the map leaves a hole in the yard here
  // walls that rise above the National Gallery behind
  const R=[[-444.97,-46.09],[-440.05,-45.94],[-439.74,-52.09],[-426.1,-51.22],[-412.15,-50.1],[-412.06,-53.9],[-407.29,-52.85],[-404.91,-62.14],SE];for(let i=0;i<R.length-1;i++){const F=lit(B,wall([R[i],R[i+1]],0,0),15,21,1.2);set(B,MAT.BRICK,[176,160,132]);B.panel(F,0,F.L,14,35.6);stone(B,CLEAN);B.box(F,0,F.L,35.6,35.75,-.4,.05,'ftb');const Q=off(F,0,F.L,-.4);B.q(Q,[Q.L,34.9,0],[0,34.9,0],[0,35.75,0],[Q.L,35.75,0],[0,0,-1])}
  // long lanterns over the top galleries
  const lantern=(a,b,w,h)=>{const F=new Frame([a,b],0,0),L=F.L,q=(s,d,y)=>{const p=F.at(s,d);return[p[0],p[1],y]};F.R=null;stone(B,CLEAN);for(const[d,n]of[[w,1],[-w,-1]])B.q(F,[0,34.9,d],[L,34.9,d],[L,35.5,d],[0,35.5,d],[0,0,n]);for(const e of[1,-1]){slope(B,[q(-.2,e*(w+.15),35.5),q(L+.2,e*(w+.15),35.5),q(L-1.4,0,35.5+h),q(1.4,0,35.5+h)],[150,172,184],MAT.PLAIN);set(B,MAT.LEAD,[226,228,226]);if(!B.low)for(let s=1;s<L;s+=1.2){const t=s<1.4?s/1.4:s>L-1.4?(L-s)/1.4:1,A=q(s,e*(w+.17),35.52),Bb=q(s,e*w*(1-t),35.54+h*t),C=q(s+.06,e*w*(1-t),35.54+h*t),D=q(s+.06,e*(w+.17),35.52);slope(B,[A,D,C,Bb],[226,228,226])}}
    for(const[s,u]of[[-.2,1.4],[L+.2,L-1.4]])slope(B,[q(s,w+.15,35.5),q(s,-w-.15,35.5),q(u,0,35.5+h)],[150,172,184],MAT.PLAIN);stone(B,CLEAN);for(const[s,n]of[[0,-1],[L,1]])B.q(F,[s,34.9,-w],[s,34.9,w],[s,35.5,w],[s,35.5,-w],[n,0,0],'s')};
  lantern([-371,-27.5],[-408,-36.2],2.6,1.5);lantern([-369,-36.5],[-404,-44.8],2.6,1.5);lantern([-366,-45.5],[-401,-54.3],2.4,1.4);lantern([-419,-40.5],[-442,-41.8],2.5,1.5);
  // porch roof is the gablet's own; low wing and the St Martin's Place side
  P([L0,LC,LN,[-361.6,-47]],23.95);P([L0,[-361.4,-47.2],[-360.87,-50.51],[-350.61,-49.68],[-346.2,-46.1],[-348.5,-35.9]],23.9);B.sel(-345,-60,'hero');P([SW,SS,BS,[-333.4,-79.4],[-332.0,-75.6],[-333,-71.3],[-337,-68.6],BN,NB,PS,PN,Q0,[-347.3,-44.4],[-356.2,-45.4],[-350.61,-49.68]],27.1);
  const hip=(a,b,w,y,h)=>{const F=new Frame([a,b],0,0),L=F.L,q=(s,d,z)=>{const p=F.at(s,d);return[p[0],p[1],z]};for(const e of[1,-1])slope(B,[q(0,e*w,y),q(L,e*w,y),q(L-w*.8,0,y+h),q(w*.8,0,y+h)],[104,106,110],MAT.SLATE);for(const[s,u]of[[0,w*.8],[L,L-w*.8]])slope(B,[q(s,w,y),q(s,-w,y),q(u,0,y+h)],[104,106,110],MAT.SLATE)};
  hip([-343.3,-62.5],[-347.0,-48.6],2.6,27.1,1.7);hip([-337.8,-87.5],[-341.7,-71],2.7,27.1,1.7);B.bake=false}
export const PL={EE,WW,SE,LN,LC,L0,PR,Q0,PN,PS,NB,BN,BS,SS,SW};
