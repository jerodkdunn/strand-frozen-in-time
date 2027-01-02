// The Peninsula London (Hopkins Architects, 2023), Hyde Park Corner and Grosvenor Place: a stone block round an open court, five storeys of bronze bay windows
// between grooved piers, an open loggia under the cornice and two dark glazed storeys set back behind terraces.
// Measured from the survey outline, the airborne laser survey and street photographs of the finished building whose cameras were solved together.
// s runs along a front from its left-hand corner, d outward, h above sea level. U(s,w): s from the east corner along Hyde Park Corner, w back from that front.
import{MAT,Frame,rng}from'./builder.js?v=87c20b03';
import{glass,sign}from'./facade.js?v=87c20b03';
const KEY='peninsula',IDS=[12354,30596];export const AT=[-2044,-915];
const A=[-1992.4,-922.34],Z=[-2045.68,-867.34],LN=76.575,T=[(Z[0]-A[0])/LN,(Z[1]-A[1])/LN],U=(s,w)=>[A[0]+T[0]*s-T[1]*w,A[1]+T[1]*s+T[0]*w];
const NW0=[-2050.43,-869.06],W0=[-2099,-916.43],S0=[-2042.92,-974.17],E0=[-1994.03,-927.29],E1=[-1995.68,-925.48],N1=[-2048.89,-870.64];
const RO=8,CW=3;                            // open corners of the top stone storey: how far they run back, how deep
const SI=22.45,SJ=54.1,RC=1.8;               // ends of the two end blocks, depth of the middle
// ---- levels
const PL=12.6,FL=12,L0=16.25,L1=17.05,C0=19.78,C1=20.9,BD=[[24.44,24.84],[28.36,28.77],[32.29,32.71]],K0=35.6,K1=36.25,T0=40.12,T1=40.5,SL=[43.75,44.2],EV=48.1;
const STN=[232,230,222],STP=[237,235,228],GRA=[150,150,147],GRV=[96,93,86],JT=[176,172,162],BRZ=Object.assign([50,44,39],{mt:.8}),BRD=[36,32,29],BRL=[78,66,53],BRT=[104,90,66],DK=[38,39,41],DKW=[58,58,60],FRM=[44,39,35],LED=[120,120,118],LEAF=[54,74,40],LEA2=[66,86,46],FLW=[232,226,222],PAV=[186,180,166],MRB=[236,234,226];
const set=(B,m,c)=>{B.m=m;B.c=c;B.flag=0};
const here=(B,F,s,k='hero')=>{const q=F.at(s,0);B.sel(q[0],q[1],k)};
const bare=(a,b,k0=0,k1=0)=>{const F=new Frame([a,b],k0,k1);F.R=null;return F};
const lit=(B,a,b,h0,h1,k0=0,k1=0)=>{const F=new Frame([a,b],k0,k1);F.R=B.rect(F.L,h1-h0,.9);F.R.y0=h0;F.R.pts=F.p;return F};
const inPoly=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const ring=p=>p.map((a,i)=>[a,p[(i+1)%p.length]]);
// ---- one leaf or sprig: a small lozenge at o, lit as if it faced d
function leaf(B,r,o,d,w,c){const b=r()*6.283,e=[Math.cos(b)*w,Math.sin(b)*w,(r()-.3)*w*1.4],q=.7+r()*.65,u=[-e[1]*.5,e[0]*.5,w*.35],n=[d[0]*.8,d[1]*.8,d[2]*.6+.35];B.c=c.map(v=>Math.min(250,v*q));const V=(x,y,h)=>B.v(o[0]+x,o[1]+y,o[2]+h,...n,0,0,1/2048,1/2048,.75+.25*d[2]),v=[V(0,0,0),V(e[0]+u[0],e[1]+u[1],e[2]+u[2]),V(e[0]*2,e[1]*2,e[2]*2),V(e[0]-u[0],e[1]-u[1],e[2]-u[2])];B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}
// ---- greenery: clipped hedge and clipped ball with a broken surface
function hedge(B,F,s0,s1,h0,h1,d0,d1,c=LEAF,step=.3,o={}){const r=rng(Math.round(Math.abs(F.ax*7+s0*31+h0*3))),n=Math.max(1,Math.round((s1-s0)/(B.low?step*5:step))),m=Math.max(1,Math.round((h1-h0)/(B.low?step*5:step))),j=()=>(r()-.5)*step*.55;B.m=MAT.GRASS;B.flag=0;
  const P=[];for(let y=0;y<=m;y++){P.push([]);for(let i=0;i<=n;i++)P[y].push([s0+(s1-s0)*i/n+(i&&i<n?j():0),h0+(h1-h0)*y/m+(y?j():0),d1+(i&&i<n?j():0)])}
  for(let y=0;y<m;y++)for(let i=0;i<n;i++){const k=.62+r()*.2;B.c=c.map(v=>Math.min(250,v*k));B.q(F,P[y][i],P[y][i+1],P[y+1][i+1],P[y+1][i],[(r()-.5)*.5,(r()-.3)*.5,.85])}
  for(let i=0;i<n;i++){const k=.8+r()*.25,a=P[m][i],b=P[m][i+1];B.c=c.map(v=>Math.min(250,v*k));B.q(F,a,b,[b[0],h1,d0],[a[0],h1,d0],[(r()-.5)*.5,.9,0],'t')}
  B.c=c.map(v=>v*.8);B.box(F,s0,s1,h0,h1,d0,d1,'lr');if(B.low||o.bare)return;B.m=MAT.PLAIN;const k=Math.round((s1-s0)*(h1-h0+.3)*(h1-h0>2?24:44));here(B,F,(s0+s1)/2,'hi');for(let i=0;i<k;i++){const s=s0+r()*(s1-s0),t=r()*(h1-h0+.3),top=t>h1-h0,p=F.at(s,top?d0+r()*(d1-d0):d1);leaf(B,r,[p[0],p[1],top?h1:h0+t],[p[4]*(top?.2:1),p[5]*(top?.2:1),top?1:.2],h1-h0>2?.10+r()*.06:.05+r()*.035,c.map(v=>v*1.25))}here(B,F,(s0+s1)/2)}
function ball(B,x,y,h,R,c=LEAF){const low=B.low,n=low?6:12,m=low?4:8,r=rng(Math.round(Math.abs(x*13+y*7))),V=[];B.m=MAT.GRASS;B.flag=0;for(let j=0;j<=m;j++){V.push([]);for(let i=0;i<n;i++){const t=Math.PI*(j/m-.5),a=2*Math.PI*i/n,k=R*(.9+r()*.22);V[j].push([Math.cos(t)*Math.cos(a),Math.cos(t)*Math.sin(a),Math.sin(t),k])}}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=[V[j][i],V[j][(i+1)%n],V[j+1][(i+1)%n],V[j+1][i]],g=.95+r()*.2;B.c=c.map(v=>Math.min(250,v*g));const id=q.map(p=>B.v(x+p[0]*p[3],y+p[1]*p[3],h+p[2]*p[3],p[0]*.8+(r()-.5)*.6,p[1]*.8+(r()-.5)*.6,p[2]*.8+.15,0,0,1/2048,1/2048,.55+.45*(p[2]*.5+.5)));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}
  if(!low&&R<.7){B.m=MAT.PLAIN;for(let i=0;i<170;i++){const a=r()*6.283,t=Math.asin(r()*2-1),k=R*(.92+r()*.14),d=[Math.cos(t)*Math.cos(a),Math.cos(t)*Math.sin(a),Math.sin(t)];leaf(B,r,[x+d[0]*k,y+d[1]*k,h+d[2]*k],d,.06+r()*.035,c.map(v=>v*1.15))}}}
// small maple or street shrub: bent stems with clouds of leaves
function maple(B,x,y,h,H,c,L=.14){const r=rng(Math.round(Math.abs(x*17+y*5))),low=B.low,n=low?6:14;B.m=MAT.BARK;B.flag=0;B.c=[84,72,62];B.lathe(x,y,[[.11,h],[.08,h+H*.3],[.05,h+H*.5]],6);
  for(let i=0;i<n;i++){const a=i*2.4,q=Math.sqrt((i+.5)/n)*H*.36,X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q,Z=h+H*(.94-.5*(q/(H*.36))*(.5+r()*.5)),R=H*(.12+r()*.07);if(low){ball(B,X,Y,Z,R,c);continue}
    B.m=MAT.BARK;B.c=[84,72,62];const G=bare([x,y],[X+.001,Y]),g=G.L,t=h+H*.34;for(const[k,w]of[[0,.025],[1,-.025]])B.q(G,[0,t-.03,w],[g,Z-.02,w*.4],[g,Z+.02,w*.4],[0,t+.03,w],[0,.3,k?-1:1]);B.q(G,[0,t,-.03],[g,Z,-.012],[g,Z,.012],[0,t,.03],[0,1,0],'t');
    B.m=MAT.PLAIN;for(let k=0;k<95;k++){const a=r()*6.283,t=Math.asin(r()*2-1),u=Math.cbrt(r())*R,d=[Math.cos(t)*Math.cos(a),Math.cos(t)*Math.sin(a),Math.sin(t)];leaf(B,r,[X+d[0]*u*1.25,Y+d[1]*u*1.25,Z+d[2]*u*.7],d,L*(.7+r()*.6),c)}}}
// ---- bars of a railing between two points of a front
function rail(B,F,a,z,h,d,o={}){const low=B.low,t=o.t||1.05;set(B,MAT.PLAIN,o.c||BRD);B.box(F,a,z,h+t-.05,h+t,d-.03,d+.03,'fb'+(low?'':'t'));if(low)return;B.box(F,a,z,h+t-.2,h+t-.17,d-.015,d+.015,'f');B.box(F,a,z,h+.06,h+.1,d-.015,d+.015,'f');const n=Math.max(2,Math.round((z-a)/(o.p||.16)));for(let i=0;i<=n;i++){const s=a+.02+(z-a-.04)*i/n;B.q(F,[s-.011,h,d],[s+.011,h,d],[s+.011,h+t-.05,d],[s-.011,h+t-.05,d],[0,0,1])}}
// glass balustrade with a dark handrail
function pane(B,F,a,z,h,d,o={}){const low=B.low,t=o.t||1.15,n=Math.max(1,Math.round((z-a)/(low?6:1.7)));for(let i=0;i<n;i++)glass(B,F,a+(z-a)*i/n,a+(z-a)*(i+1)/n,h,h+t-.05,d,4,(i*7+Math.round(a*5))&255,[96,104,104]);set(B,MAT.PLAIN,DK);B.box(F,a,z,h+t-.06,h+t,d-.04,d+.04,'ftb');if(!low)for(let i=0;i<=n;i++){const s=a+(z-a)*i/n;B.box(F,s-.025,s+.025,h,h+t-.05,d-.03,d+.03,'flr')}}
// ---- windows. a..z the opening in the stone, h0..h1 its height, hp the bronze panel under the lintel
function reveal(B,F,a,z,h0,h1,dp,c=STN){set(B,MAT.ASHLAR,c);const w=[.92,.62,.6,.9];B.q(F,[a,h0,0],[a,h0,-dp],[a,h1,-dp],[a,h1,0],[1,0,0],'s',w);B.q(F,[z,h0,0],[z,h0,-dp],[z,h1,-dp],[z,h1,0],[-1,0,0],'s',w)}
function flush(B,F,a,z,h0,h1,hp,sd,o={}){const low=B.low,d=-(o.dp??.42),c=(a+z)/2,w=z-a,e=w*.07,m=w*.28;here(B,F,c);glass(B,F,a+.05,z-.05,h0+.05,h1-hp,d,4,sd,FRM);set(B,MAT.PLAIN,BRZ);B.box(F,a,z,h1-hp,h1,d,d+.07,'fb');
  for(const[p,q]of[[a,a+e],[z-e,z]])B.box(F,p,q,h0,h1-hp,d,d+.1,'flr');for(const s of[c-m,c+m])B.box(F,s-.07,s+.07,h0,h1-hp,d,d+(low?.06:.12),low?'f':'flr');if(low)return;B.box(F,c-.06,c+.06,h0,h1-hp,d,d+.06,'flr');B.box(F,a+e,z-e,h0,h0+.09,d,d+.06,'ft');B.box(F,a+e,z-e,h1-hp-.07,h1-hp,d,d+.05,'fb');
  here(B,F,c,'hi');if(o.rail!==0)rail(B,F,c-m,c+m,h0,d+.2)}
// canted bay: side lights back in the opening, wide light forward of the stone, splayed lights between them
const DS=-.5,DC=.12;
const cant=(a,z)=>{const c=(a+z)/2,w=z-a,i=w*.31,f=w*.185;return[[a,DS],[c-i,DS],[c-f,DC],[c+f,DC],[c+i,DS],[z,DS]]};
function bay(B,F,a,z,h0,h1,hp,sd){const low=B.low,P=cant(a,z);if(!low){here(B,F,(a+z)/2);set(B,MAT.PLAIN,BRZ);for(const[s,d]of P.slice(1,5))B.box(F,s-.06,s+.06,h0,h1,d-.08,d+.055,'flr')}for(let k=0;k<5;k++){const q0=F.at(...P[k]),q1=F.at(...P[k+1]),G=bare(q0,q1),L=G.L,sl=k===0||k===4;here(B,G,L/2);glass(B,G,.02,L-.02,h0+.04,h1-hp,0,4,(sd+k*3)&255,FRM);set(B,MAT.PLAIN,BRZ);B.box(G,0,L,h1-hp,h1,0,.05,'f'+(low?'':'b'));
    const j=sl?.13:.11,e0=k===0?.14:j,e1=k===4?.14:j;B.box(G,0,e0,h0,h1-hp,0,.05,low?'f':'flr');B.box(G,L-e1,L,h0,h1-hp,0,.05,low?'f':'flr');if(!low){B.box(G,e0,L-e1,h0,h0+.09,0,.045,'ft');if(sl){here(B,G,L/2,'hi');rail(B,G,.06,L-.06,h0,.12,{p:.17})}}}}
// bay of the side streets: a pair of glazed doors with a barred rail, and a solid bronze cheek running back to the jamb on the side of Hyde Park Corner.
// e: 1 cheek at the right-hand end, -1 at the left; x: how far the doors stand out from the stone
const side=(a,z,e,x)=>{const k=(z-a)*.2;return e>0?[[a,x],[z-k,x],[z,x-.72]]:[[a,x-.72],[a+k,x],[z,x]]};
function doors(B,F,a,z,h0,h1,hp,sd,e,x){const low=B.low,P=side(a,z,e,x),[p,q]=e>0?[a,P[1][0]]:[P[1][0],z],c=(p+q)/2;here(B,F,c);const C=e>0?[P[1],P[2]]:[P[0],P[1]],G=bare(F.at(...C[0]),F.at(...C[1]));set(B,MAT.PLAIN,BRZ);B.panel(G,0,G.L,h0,h1);if(!low){B.box(G,0,.07,h0,h1,0,.03,'flr');B.box(G,G.L-.07,G.L,h0,h1,0,.03,'flr');B.box(G,0,G.L,h1-hp-.03,h1-hp,0,.025,'ftb')}
  glass(B,F,p+.1,q-.1,h0+.05,h1-hp,x-.1,4,sd,FRM);B.box(F,p,q,h1-hp,h1,x-.1,x,'fb');B.box(F,p,p+.17,h0,h1-hp,x-.1,x,low?'f':'flr');B.box(F,q-.17,q,h0,h1-hp,x-.1,x,low?'f':'flr');B.box(F,c-.07,c+.07,h0,h1-hp,x-.1,x-.02,low?'f':'flr');const o=e>0?a:z;if(x>.02){B.q(F,[o,h0,x],[o,h0,-.6],[o,h1,-.6],[o,h1,x],[-e,0,0],'s',[.9,.6,.6,.9])}if(low)return;B.box(F,p+.17,q-.17,h0,h0+.12,x-.1,x-.02,'ft');B.box(F,p+.17,q-.17,h1-hp-.08,h1-hp,x-.1,x-.02,'fb');B.box(F,p+.04,q-.04,h1-hp-.06,h1-hp+.02,x,x+.05,'ftb');here(B,F,c,'hi');rail(B,F,p+.05,q-.05,h0+.02,x+.07,{p:.15,t:1.12})}
// the stone band over a bay follows its plan; x how far it stands out from the glass
const band=(a,z,e)=>{const k=(z-a)*.2;return e>0?[[a,.2],[z-k,.2],[z-.12,-.1],[z,-.1]]:[[a,-.1],[a+.12,-.1],[a+k,.2],[z,.2]]};
function apron(B,F,a,z,h0,h1,P,x=.1){const IN=Math.min(...P.map(p=>p[1]))-.05;if(P[0][1]>.02)B.q(F,[a,h0,IN],[a,h0,P[0][1]+x],[a,h1,P[0][1]+x],[a,h1,IN],[-1,0,0],'s');if(P.at(-1)[1]>.02)B.q(F,[z,h0,IN],[z,h0,P.at(-1)[1]+x],[z,h1,P.at(-1)[1]+x],[z,h1,IN],[1,0,0],'s');set(B,MAT.ASHLAR,STP);for(let k=0;k<P.length-1;k++){const[p,d]=P[k],[q,e]=P[k+1],L=Math.hypot(q-p,e-d);B.q(F,[p,h0,d+x],[q,h0,e+x],[q,h1,e+x],[p,h1,d+x],[(d-e)/L,0,(q-p)/L]);B.q(F,[p,h1,d+x],[q,h1,e+x],[q,h1,IN],[p,h1,IN],[0,1,0],'t',[1,1,.7,.7]);B.q(F,[p,h0,d+x],[q,h0,e+x],[q,h0,IN],[p,h0,IN],[0,-1,0],'t',[.6,.6,.35,.35])}}
// square dark recess with a bronze box window standing in it
function boxwin(B,F,a,z,h0,h1,sd){const low=B.low,c=(a+z)/2,d=-.6,p=.12,x0=c-1.5,x1=c+1.5,y0=h0+.62,y1=h1-.12;here(B,F,c);set(B,MAT.PLAIN,[46,43,41]);B.panel(F,a,z,h0,h1,d);set(B,MAT.PLAIN,[62,54,47]);B.box(F,x0,x1,y0,y1,d,p-.06,'lrtb');for(const[q,r,u,v]of[[x0,x0+.14,y0,y1],[x1-.14,x1,y0,y1],[x0,x1,y0,y0+.14],[x0,x1,y1-.14,y1]])B.box(F,q,r,u,v,p-.1,p,'flrtb');glass(B,F,x0+.14,x1-.14,y0+.14,y1-.14,p-.1,4,sd,FRM);if(!low)for(const s of[x0+.72,x1-.72])B.box(F,s-.05,s+.05,y0+.1,y1-.1,p-.1,p-.02,'flr')}
// engraved lines on a pier
function grooves(B,F,p,q,h0,h1,n,d=0,o=.26){if(B.low||q-p<.7)return;here(B,F,(p+q)/2);set(B,MAT.PLAIN,GRV);for(let i=1;i<=n;i++){const y=h0+(h1-h0)*i/(n+1);B.q(F,[p+o,y-.018,d+.004],[q-o,y-.018,d+.004],[q-o,y+.018,d+.004],[p+o,y+.018,d+.004],[0,0,1])}}
const joint=(B,F,p,q,y,d=0)=>{if(B.low)return;B.q(F,[p,y-.008,d+.003],[q,y-.008,d+.003],[q,y+.008,d+.003],[p,y+.008,d+.003],[0,0,1])};
// ---- one front between two heights. O: [[a,z,k]...], k one letter per storey (c canted, f flat, b box window, p small punched, x solid)
// rows: [[sill,head,panel],...]; the stone between two rows is the band
function storeys(ctx,F,O,rows,o={}){const{B}=ctx,low=B.low,L=F.L,h0=rows[0][0],h1=rows.at(-1)[1],gr=o.gr||(()=>1);let s=0;O=[...O].sort((a,b)=>a[0]-b[0]);
  const pier=(p,q,i)=>{if(q-p<.01)return;here(B,F,(p+q)/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,p,q,h0,h1);B.bake=false;if(low)return;rows.forEach(([y0,y1],r)=>{if(gr(i,r))grooves(B,F,p,q,y0,y1,o.ng||4,0,o.gi??.26)});set(B,MAT.PLAIN,JT);for(let r=0;r<rows.length-1;r++){joint(B,F,p,q,rows[r][1]);joint(B,F,p,q,rows[r+1][0])}};
  O.forEach(([a,z,k],i)=>{pier(s,a,i);s=z;here(B,F,(a+z)/2);const dp=.6;reveal(B,F,a,z,h0,h1,dp);B.bake=true;set(B,MAT.ASHLAR,STN);B.panel(F,a,z,h0,h1,-dp-.03);B.bake=false;B.q(F,[a,h1,0],[z,h1,0],[z,h1,-dp-.03],[a,h1,-dp-.03],[0,-1,0],'t',[.6,.6,.4,.4]);
    rows.forEach(([y0,y1,hp],r)=>{const t=k[Math.min(r,k.length-1)],sd=(i*37+r*53+Math.round(F.ax*3))&255,up=rows[r+1]?.[0];if(t==='c'&&o.e)doors(B,F,a,z,y0,y1,hp,sd,o.e,.26);else if(t==='f'&&o.e)doors(B,F,a,z,y0,y1,hp,sd,o.e,-.12);else if(t==='c')bay(B,F,a,z,y0,y1,hp,sd);else if(t==='b')boxwin(B,F,a,z,y0,y1,sd);else if(t==='p'){const w=o.pw||.6,sl=o.sill||.35;here(B,F,(a+z)/2);set(B,MAT.ASHLAR,STN);B.panel(F,a,a+w,y0,y1);B.panel(F,z-w,z,y0,y1);B.panel(F,a+w,z-w,y0,y0+sl);B.box(F,a+w,z-w,y0,y0+sl,-.4,0,'t');reveal(B,F,a+w,z-w,y0+sl,y1,.4);B.q(F,[a+w,y1,0],[z-w,y1,0],[z-w,y1,-.4],[a+w,y1,-.4],[0,-1,0],'t',[.6,.6,.4,.4]);glass(B,F,a+w,z-w,y0+sl,y1,-.38,4,sd,FRM);set(B,MAT.PLAIN,BRZ);if(!low)for(const q of z-a>3?[a+w+.06,a+(z-a)*.22,(a+z)/2,z-(z-a)*.22,z-w-.06]:[a+w+.06,(a+z)/2,z-w-.06])B.box(F,q-.05,q+.05,y0+sl,y1,-.38,-.3,'flr')}else if(t!=='x')flush(B,F,a,z,y0,y1,hp,sd,{dp:o.fd});
      if(up!=null){here(B,F,(a+z)/2);if(t==='c'||k[r+1]==='c')apron(B,F,a,z,y1,up,o.e?band(a,z,o.e):cant(a,z));else{set(B,MAT.ASHLAR,STP);B.box(F,a,z,y1,up,-dp,0,'ftb')}}})});
  pier(s,L,O.length);return F}
// string course and cornices, each a few crisp steps
const CN=(y0,y1,x)=>[[0,y0],[.05,y0],[.05,y0+(y1-y0)*.42],[x*.55,y0+(y1-y0)*.5],[x,y0+(y1-y0)*.62],[x,y1-.03],[x-.04,y1],[-.7,y1]];
function corn(B,F,y0,y1,x,o={}){const s0=o.a??0,s1=o.z??F.L;here(B,F,(s0+s1)/2);set(B,MAT.ASHLAR,STP);B.bake=true;B.mould(F,s0,s1,CN(y0,y1,x),{m0:o.m0??F.k0,m1:o.m1??F.k1});B.bake=false}
// floodlights on brackets over the piers
const flood=(B,F,c,h,d=.12)=>{here(B,F,c);set(B,MAT.PLAIN,[48,43,38]);B.box(F,c-.84,c+.84,h+.02,h+.27,d,d+.3,B.low?'ft':'flrtb');if(!B.low)B.box(F,c-.8,c+.8,h+.27,h+.33,d+.05,d+.16,'flrt')};
// ---- openings
const EP=[[2.05,7],[8.7,13.65],[15.35,20.35]],NP=[[56.2,61.1],[62.85,67.9],[69.55,74.5]],CP=[[SI+.02,27.1],[28.9,34],[35.7,40.75],[42.6,47.55],[49.35,SJ-.02]];
const NWO=[[5.75,9.8],[12.3,16.3],[19.75,23.6],[26.4,30.15],[33,36.8],[39.7,43.4],[46.5,50.1],[53.9,57.7],[60.6,64.6]];
const SEO=Array.from({length:9},(_,k)=>{const r=61.85-6.94*(8-k);return[r-4.5,r]});   // from the west end: bay 9 first
const R5=[[C1,BD[0][0],.52],[BD[0][1],BD[1][0],.52],[BD[1][1],BD[2][0],.52],[BD[2][1],K0,.14]],R1=[L1,C0,.1],RS=[[L1,C0+.55,.5],[C1,BD[0][0],.52],[BD[0][1],BD[1][0],.52],[BD[1][1],BD[2][0],.52],[BD[2][1],K0,.14]];
// paved landing with steps down to the street
function landing(ctx,F,a,z,d0,d1,n,o={}){const{B,GH}=ctx,FL=o.fl||12,g=Math.min(...[a,(a+z)/2,z].map(s=>GH(...F.at(s,d1+n*.34).slice(0,2))))-.05,r=(FL-g)/(n+1);here(B,F,(a+z)/2);set(B,MAT.YORK,PAV);B.bake=true;B.q(F,[a,FL,d1],[z,FL,d1],[z,FL,d0],[a,FL,d0],[0,1,0],'t');B.bake=false;set(B,MAT.GRANITE,[164,163,158]);for(let i=0;i<=n;i++){const y=FL-r*i,d=d1+i*.34;B.box(F,a,z,y-r-(i===n?.3:0),y,d-.34,d,i?'ft':'f');B.box(F,a,z,g-.4,y,i?d-.34:Math.max(d0,d-2),d,'lr')}return g}
// ---- Hyde Park Corner: an end block. s0..s1 along the front, O its openings, name on the fascia of the shop
function endblock(ctx,s0,s1,O,e,name,col,PL,FLS){const{B,GH}=ctx,low=B.low,F=lit(B,U(s0,0),U(s1,0),9.5,41,1,1),ops=O.map(([a,z])=>[a-s0,z-s0]),L=F.L;
  const g=Math.min(GH(...F.at(.5,.6).slice(0,2)),GH(...F.at(L-.5,.6).slice(0,2)))-.5;
  storeys(ctx,F,ops.map(o=>[...o,'b']),[R1],{});storeys(ctx,F,ops.map(o=>[...o,'cccc']),R5);
  // open arcade before the shops
  let s=0,bi=0;const D=2.1;for(const[a,z]of[...ops,[L,L]]){const FL=FLS[bi++];here(B,F,(s+a)/2);B.bake=true;set(B,MAT.ASHLAR,STN);B.panel(F,s,a,PL,L0);set(B,MAT.GRANITE,GRA);B.panel(F,s,a,g,PL,.03);if(!low)B.box(F,s,a,PL-.02,PL,0,.03,'t');B.bake=false;grooves(B,F,s,a,PL,L0,4,0,.4);if(z>a){set(B,MAT.ASHLAR,STN);const w=[.9,.5,.5,.85];for(const[q,n]of[[a,1],[z,-1]]){B.q(F,[q,PL,0],[q,PL,-D],[q,L0,-D],[q,L0,0],[n,0,0],'s',w);set(B,MAT.GRANITE,GRA);B.q(F,[q,g,.03],[q,g,-D],[q,PL,-D],[q,PL,.03],[n,0,0],'s',[.85,.6,.6,.9]);set(B,MAT.ASHLAR,STN)}B.q(F,[a,L0,0],[z,L0,0],[z,L0,-D],[a,L0,-D],[0,-1,0],'t',[.7,.7,.45,.45]);shop(B,F,a,z,-D,name,col,FL);{const n=Math.round((FL-GH(...F.at((a+z)/2,.5).slice(0,2)))/.16);if(n>0)landing(ctx,F,a+.02,z-.02,-D,-.1,n-1,{fl:FL});else{set(B,MAT.YORK,PAV);B.q(F,[a,FL,.3],[z,FL,.3],[z,FL,-D],[a,FL,-D],[0,1,0],'t',[1,1,.6,.6])}};
        const m=(a+z)/2;if(!low){here(B,F,m,'hi');const q=F.at(m,-.95);set(B,MAT.PLAIN,BRD);B.lathe(q[0],q[1],[[.26,L0],[.26,L0-.05],[.03,L0-.07],[.03,L0-.48],[.24,L0-.5],[.24,L0-.57]],8);set(B,MAT.PLAIN,[214,206,184]);B.lathe(q[0],q[1],[[.19,L0-.57],[.19,L0-1.3]],8);set(B,MAT.PLAIN,BRD);for(let k=0;k<8;k++){const t=k*Math.PI/4+.2,c=Math.cos(t)*.21,v=Math.sin(t)*.21;B.lathe(q[0]+c,q[1]+v,[[.022,L0-1.3],[.022,L0-.55]],4)}B.lathe(q[0],q[1],[[.24,L0-1.3],[.24,L0-1.37],[.05,L0-1.42]],8)}ctx.glow.push([...F.at(m,-.95).slice(0,2),L0-1.5,.5]);
        for(const e of[a+.62,z-.62]){const q=F.at(e,-.55);here(B,F,e,low?'hero':'hi');set(B,MAT.PLAIN,BRL);B.lathe(q[0],q[1],[[.46,FL],[.5,FL+.06],[.52,FL+.62],[.58,FL+.66],[.58,FL+.76],[.5,FL+.78]],12);ball(B,q[0],q[1],FL+.86,.5,LEA2);if(!low){const r=rng(Math.round(e*100));B.m=MAT.PLAIN;for(let i=0;i<26;i++){const a=r()*6.28,k=.2+r()*.32,p=[q[0]+Math.cos(a)*k,q[1]+Math.sin(a)*k],h=FL+1.02+r()*.25;B.c=i%3?FLW:[204,120,120];const G=bare(p,[p[0]+.07,p[1]+.05]);B.q(G,[0,h,0],[.09,h,0],[.09,h+.08,0],[0,h+.08,0],[0,1,0])}}set(B,MAT.BARK,[96,80,62]);B.lathe(q[0],q[1],[[.035,FL+1],[.03,FL+1.8]],5);ball(B,q[0],q[1],FL+2.15,.52,LEAF)}}s=z}
  here(B,F,L/2);set(B,MAT.ASHLAR,STP);B.bake=true;B.box(F,0,L,L0,L1,-.55,0,'fb');B.bake=false;set(B,MAT.PLAIN,JT);joint(B,F,0,L,L0);joint(B,F,0,L,L1);
  // entablature over the first floor
  set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,0,L,C0,C0+.72);B.bake=false;if(!low)for(const[a,z]of ops){B.q(F,[a,C0,0],[z,C0,0],[z,C0,-.6],[a,C0,-.6],[0,-1,0],'t',[.6,.6,.3,.3])}corn(B,F,C0+.66,C1,.34);corn(B,F,K0,K1,.38);
  for(let i=0;i<=3;i++){const p=i?ops[i-1][1]:0,q=i<3?ops[i][0]:L;flood(B,F,(p+q)/2,C1)}
  loggia(ctx,F,ops,e);ctx.colliders.push(...ops.reduce((l,[a,z],i)=>{l.push(['w',...F.at(i?ops[i-1][1]:0,0).slice(0,2),...F.at(a,0).slice(0,2)]);if(i===2)l.push(['w',...F.at(z,0).slice(0,2),...F.at(L,0).slice(0,2)]);return l},[]));return F}
function shop(B,F,a,z,d,name,col,FL){const low=B.low,y=15.7,t=14,te=name.c[2]>200;here(B,F,(a+z)/2);set(B,MAT.PLAIN,BRD);B.panel(F,a,z,y,L0,d);B.box(F,a,z,FL,FL+.34,d,d+.06,'ft');glass(B,F,a,z,FL+.34,t,d,4,Math.round(a*9)&255,BRD);glass(B,F,a,z,t,y,d,4,Math.round(a*11)&255,BRD);if(!low){if(te){set(B,MAT.PLAIN,col);B.panel(F,a+.3,z-1.15,t+.1,y-.06,d+.02)}const w=te?1.7:1.75,c=te?(a+z)/2-.5:(a+z)/2+.1,h=te?14.62:14.1;sign(B,F,c-w/2,c+w/2,h,h+w*64/name.q.w,te?d+.03:d+.14,name.q,name.c)}
  set(B,MAT.PLAIN,BRD);for(const s of low?[a+1.4,z-1.1]:[a+.06,a+1.0,(a+z)/2-.1,z-1.15,z-.06])B.box(F,s-.06,s+.06,FL,s===(a+z)/2-.1&&!low?t:y,d,d+.08,'flr');if(!low)B.box(F,a,z,t-.06,t+.08,d,d+.07,'ftb')}
// ---- the open storey under the top cornice: stone piers, planters and a rail between them, dark glazing three metres back. e: 0 none, 1 open at the left end, 2 at the right
function loggia(ctx,F,ops,e,o={}){const{B}=ctx,low=B.low,L=F.L,IN=.13,D=o.D||3;let s=0;const h0=K1,h1=T0;[...ops,[L,L]].forEach(([a,z],i)=>{const p=s,q=a;here(B,F,(p+q)/2);set(B,MAT.ASHLAR,STN);B.bake=true;if(q-p>.05)B.box(F,p,q,h0-.02,h1,-IN-.75,-IN,'flr');B.bake=false;
    if(z>a){here(B,F,(a+z)/2);set(B,MAT.PLAIN,[44,42,41]);B.box(F,a,z,h0,h0+.72,-.95,-.3,'ft');hedge(B,F,a+.05,z-.05,h0+.66,h0+1.15,-.9,-.36,LEAF,low?.5:.32);pane(B,F,a,z,h0+.72,-1.0,{t:1.25})}s=z});
  here(B,F,L/2);const back=ops.map(([a,z])=>[e===1?Math.max(a,CW+.1):a,e===2?Math.min(z,L-CW+.3):z]);set(B,MAT.PLAIN,DKW);B.panel(F,e===1?CW:0,e===2?L-CW:L,h0,h1,-D);for(const[a,z]of back)glass(B,F,a+.1,z-.5,h0+.1,h1-.32,-D+.03,4,Math.round(a*7)&255,DK);set(B,MAT.PLAIN,DK);if(!low)for(const[a,z]of back)for(const t of[.02,.33,.66,1])B.box(F,a+.1+(z-a-.6)*t-.05,a+.1+(z-a-.6)*t+.05,h0+.1,h1-.32,-D+.03,-D+.1,'flr');
  set(B,MAT.ASHLAR,[206,203,194]);B.bake=true;B.q(F,[0,h1,0],[L,h1,0],[L,h1,-D],[0,h1,-D],[0,-1,0],'t',[.75,.75,.5,.5]);set(B,MAT.YORK,PAV);B.q(F,[0,h0,0],[L,h0,0],[L,h0,-D],[0,h0,-D],[0,1,0],'t',[1,1,.6,.6]);B.bake=false;corn(B,F,T0,T1,.4,{m0:o.m0,m1:o.m1})}
// the short return where an end block steps back to the side street. flip: the block lies to the left of the corner
function returns(ctx,a,b,near){const PL=near?11.8:12.5,FL=near?10.56:12.03;const{B,GH}=ctx,F=lit(B,a,b,9.5,41,0,0),L=F.L,low=B.low,x=near?[L-4.22,L-1.5]:[1.5,4.22],ops=near?[[.05,L-1.27]]:[[1.27,L-.05]];const k=near?{m0:0,m1:1}:{m0:1,m1:0};
  const g=GH(...F.at(L/2,.5).slice(0,2))-.6;storeys(ctx,F,ops.map(o=>[...o,'f']),[R1]);storeys(ctx,F,ops.map(o=>[...o,'f']),R5,{});B.bake=true;here(B,F,L/2);set(B,MAT.ASHLAR,STN);const[p,q]=ops[0];B.panel(F,0,p,PL,L0);B.panel(F,q,L,PL,L0);B.box(F,0,L,L0,L1,-.55,0,'fb');set(B,MAT.GRANITE,GRA);B.panel(F,0,p,g,PL,.03);B.panel(F,q,L,g,PL,.03);B.panel(F,p,q,g,FL,-.02);set(B,MAT.ASHLAR,STN);B.panel(F,0,L,C0,C0+.72);B.bake=false;
  set(B,MAT.ASHLAR,STN);B.q(F,[p,L0,0],[q,L0,0],[q,L0,-1.5],[p,L0,-1.5],[0,-1,0],'t',[.6,.6,.4,.4]);for(const[s,n]of[[p,1],[q,-1]])B.q(F,[s,FL,0],[s,FL,-1.5],[s,L0,-1.5],[s,L0,0],[n,0,0],'s',[.9,.5,.5,.85]);set(B,MAT.YORK,PAV);B.q(F,[p,FL,0],[q,FL,0],[q,FL,-1.5],[p,FL,-1.5],[0,1,0],'t');set(B,MAT.PLAIN,BRD);B.panel(F,p,q,FL,L0,-1.5);glass(B,F,p+.1,q-.1,FL+.3,L0-.7,-1.46,4,91,BRD);
  corn(B,F,C0+.66,C1,.34,k);corn(B,F,K0,K1,.38,k);
  // the corner loggia seen from the side
  here(B,F,L/2);set(B,MAT.ASHLAR,STN);B.bake=true;if(near)B.box(F,L-1.3,L,K1-.02,T0,-.75,-.13,'flr');else B.box(F,0,1.3,K1-.02,T0,-.75,-.13,'flr');B.bake=false;corn(B,F,T0,T1,.4,k);set(B,MAT.ASHLAR,[206,203,194]);B.q(F,[0,T0,0],[L,T0,0],[L,T0,-CW],[0,T0,-CW],[0,-1,0],'t');set(B,MAT.PLAIN,[44,42,41]);B.box(F,p,q,K1,K1+.72,-.95,-.3,'ft');hedge(B,F,p+.05,q-.05,K1+.66,K1+1.15,-.9,-.36,LEAF,low?.5:.32);pane(B,F,p,q,K1+.72,-1,{t:1.25});ctx.colliders.push(['w',...a,...b]);return F}
// ---- the middle of the Hyde Park Corner front with the hotel door
function middle(ctx){const{B,GH}=ctx,low=B.low,s0=SI,F=lit(B,U(SI,RC),U(SJ,RC),9.5,41,0,0),L=F.L,ops=CP.map(([a,z])=>[a-s0,z-s0]),G=-3.45,PF=-3.1;   // glass and lower pier faces behind the upper wall
  storeys(ctx,F,ops.map(o=>[...o,'ffff']),R5,{gr:()=>0,fd:.35});here(B,F,L/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,0,L,C0,C0+.72);B.q(F,[0,C0,0],[L,C0,0],[L,C0,G],[0,C0,G],[0,-1,0],'t',[.8,.8,.5,.5]);B.bake=false;corn(B,F,C0+.66,C1,.34,{m0:0,m1:0});corn(B,F,K0,K1,.38,{m0:0,m1:0});loggia(ctx,F,ops,0,{m0:0,m1:0});
  // returns of the end blocks down to the pavement
  const g=landing(ctx,F,4.05,L-4.05,G-.3,1.9,4);set(B,MAT.YORK,PAV);for(const[p,q]of[[0,4.05],[L-4.05,L]])B.q(F,[p,FL-.01,1.2],[q,FL-.01,1.2],[q,FL-.01,G-.3],[p,FL-.01,G-.3],[0,1,0],'t',[.9,.9,.7,.7]);
  const piers=CP.slice(0,4).map((c,i)=>(c[1]+CP[i+1][0])/2-s0);
  for(const c of piers){here(B,F,c);B.bake=true;set(B,MAT.ASHLAR,STN);B.box(F,c-1.25,c+1.25,FL,C0,G-.4,PF,'flr');B.bake=false;set(B,MAT.GRANITE,[196,194,186]);if(!low)B.box(F,c-1.27,c+1.27,FL,FL+.55,PF-.3,PF+.02,'flrt');
    // the bracket: panelled face under the entablature, sides and underside sweeping back to the pier
    set(B,MAT.ASHLAR,STP);const w=.83,W=1.25,y0=19.5,y1=C0+.7,d=.3,yb=18.35;B.box(F,c-w,c+w,y0,y1,0,d,'flr');if(!low){set(B,MAT.ASHLAR,STN);for(const[q,r,u,v]of[[c-w,c+w,y0,y0+.1],[c-w,c+w,y1-.1,y1],[c-w,c-w+.1,y0,y1],[c+w-.1,c+w,y0,y1]])B.box(F,q,r,u,v,d,d+.045,'flrtb')}
    set(B,MAT.ASHLAR,STP);B.q(F,[c-w,y0,d],[c+w,y0,d],[c+W,yb,PF+.02],[c-W,yb,PF+.02],[0,-.94,.34],'t',[.85,.85,.6,.6]);for(const e of[-1,1]){B.q(F,[c+e*w,y0,d],[c+e*w,C0+.02,d],[c+e*W,C0+.02,PF],[c+e*W,yb,PF],[e*.99,0,.12],'s',[.9,.8,.5,.6])}flood(B,F,c,C1)}
  // tall glazing between the piers
  const gl=[[0,piers[0]-1.25],...[0,1,2].map(i=>[piers[i]+1.25,piers[i+1]-1.25]),[piers[3]+1.25,L]];gl.forEach(([a,z],i)=>{here(B,F,(a+z)/2);const dr=i===2;set(B,MAT.PLAIN,[44,42,40]);B.box(F,a,z,19.0,C0,G,G+.12,'fb');glass(B,F,a,z,16.3,19.0,G,4,60+i,BRD);glass(B,F,a,z,FL,16.3,G,4,(70+i*3)&255,BRD);set(B,MAT.PLAIN,BRL);for(const t of low?[.25,.75]:[0,.17,.5,.83,1]){const s=a+.05+(z-a-.1)*t;if(t===.5&&!dr)continue;B.box(F,s-.05,s+.05,FL,19.0,G,G+.1,'flr')}if(!low){B.box(F,a,z,16.25,16.4,G,G+.12,'ftb');if(dr){B.box(F,a+.8,z-.8,14.9,15.05,G,G+.12,'ftb');for(const s of[a+1.3,(a+z)/2-.22,(a+z)/2+.22,z-1.3])B.box(F,s-.02,s+.02,13,14.2,G+.12,G+.18,'flr')}}
      if(i===0||i===4){ // long planters with clipped balls
        const p=a+.1,q=z-.1,d0=1.1,d1=2.1,y=12.0;set(B,MAT.PLAIN,[50,48,47]);B.box(F,p,q,g-.3,y,d0,d1,'flrt');if(!low)B.box(F,p,q,y-.12,y+.04,d0,d1+.03,'flrt');hedge(B,F,p+.08,q-.08,y,y+.28,d0+.1,d1-.12,[214,214,204],.22);hedge(B,F,p+.08,q-.08,y+.1,y+.62,d0+.05,d0+.5,LEAF);for(let k=0;k<5;k++){const w=F.at(p+.45+(q-p-.9)*k/4,(d0+d1)/2);set(B,MAT.BARK,[90,76,60]);B.lathe(w[0],w[1],[[.03,y],[.03,y+1]],4);ball(B,w[0],w[1],y+1.25,.38)}ctx.colliders.push(['w',...F.at(p,d1).slice(0,2),...F.at(q,d1).slice(0,2)]);if(!low){here(B,F,(a+z)/2,'hi');rail(B,F,a,z,y,d0-.1,{t:1.1})}}});
  // the canopy: a long fluted bronze blade hung from the brackets
  const ca=26.5-s0,cz=50.4-s0,cd=2.1,y0=16.14,y1=16.7,ch=.55;here(B,F,L/2);B.bake=true;set(B,MAT.PLAIN,[50,45,41]);const ed=[[ca,G+.3],[ca,cd-ch*1.2],[ca+ch,cd],[cz-ch,cd],[cz,cd-ch*1.2],[cz,G+.3]];for(let i=0;i<5;i++){const[a,d]=ed[i],[z,e]=ed[i+1],N=Math.hypot(z-a,e-d);B.q(F,[a,y0,d],[z,y0,e],[z,y1,e],[a,y1,d],[-(e-d)/N,0,(z-a)/N]);if(i<4&&i>0||1)B.q(F,[a,y0,d],[z,y0,e],[z,y0,G+.3],[a,y0,G+.3],[0,-1,0],'t',[.6,.6,.4,.4]),B.q(F,[a,y1,d],[z,y1,e],[z,y1,G+.3],[a,y1,G+.3],[0,1,0],'t')}B.bake=false;
  if(!low){here(B,F,L/2,'hi');set(B,MAT.PLAIN,[66,58,51]);B.box(F,ca+ch,cz-ch,y1-.05,y1,cd,cd+.05,'ftb');B.box(F,ca+ch,cz-ch,y0,y0+.05,cd,cd+.05,'ftb');for(let s=ca+ch+.1;s<cz-ch;s+=.2){if(s>35.9-s0&&s<40.6-s0)continue;B.box(F,s-.05,s+.05,y0+.05,y1-.05,cd,cd+.035,'flr')}}
  here(B,F,38.2-s0);const q=ctx.txt('THE PENINSULA','serif'),w=4.35,hh=w*64/q.w;sign(B,F,38.25-s0-w/2,38.25-s0+w/2,(y0+y1)/2-hh/2,(y0+y1)/2+hh/2,cd+.02,q,[236,224,196]);
  set(B,MAT.PLAIN,[120,112,100]);for(const c of piers)for(const e of low?[0]:[-.95,.95]){const a=F.at(c+e,.0+.4),r=.022;B.lathe(a[0],a[1],[[r,y1],[r,19.6]],4)}
  for(const c of[2,3].map(i=>gl[i-1]).concat([gl[3]]))ctx.glow.push([...F.at((c[0]+c[1])/2,0).slice(0,2),15.6,.8]);
  // plates by the door, handrails on the steps
  if(!low){here(B,F,L/2,'hi');set(B,MAT.PLAIN,[60,52,46]);for(const c of[piers[1],piers[2]])B.box(F,c-.36,c+.36,13.85,14.12,PF,PF+.03,'flrtb');set(B,MAT.PLAIN,BRD);for(const s of[piers[1]+.2,piers[2]-.2]){const a=[s,FL+.9,1.5],z=[s,g+1.05,3.3];for(const[p,r]of[[a,z]])B.q(F,[p[0]-.03,p[1],p[2]],[p[0]+.03,p[1],p[2]],[r[0]+.03,r[1],r[2]],[r[0]-.03,r[1],r[2]],[0,.9,.4],'t');for(const[h,y,d]of[[FL,FL+.9,1.5],[g+.1,g+1.05,3.3]])B.box(F,s-.025,s+.025,h,y,d-.025,d+.025,'flrtb')}}
  // guardian lions on stone blocks
  for(const[sg,k]of[[31.27,'penlion'],[44.45,'penlioness']]){const s=sg-s0,d=2.85,LB=11.82,q=F.at(s,d),hd=(Math.atan2(T[1],-T[0])*180/Math.PI+360)%360;here(B,F,s);set(B,MAT.GRANITE,[186,185,180]);B.bake=true;B.box(F,s-.72,s+.72,g-.3,LB,d-.95,d+.95,'flrt');B.bake=false;ctx.statues.push({k,fig:1,x:q[0],y:q[1],h:LB-.01,hd,s:1.13,look:[[.86,.85,.80,.5],[.90,.89,.85,.5],1,90]});const a=F.at(s-.6,d+.9),b=F.at(s+.6,d+.9);ctx.colliders.push(['w',...a.slice(0,2),...b.slice(0,2)],['w',...F.at(s-.6,d-.9).slice(0,2),...a.slice(0,2)],['w',...b.slice(0,2),...F.at(s+.6,d-.9).slice(0,2)])}
  return F}
// ---- Grosvenor Crescent
function northwest(ctx){const{B,GH}=ctx,low=B.low,F=lit(B,NW0,W0,9.5,37,1,1),L=F.L,ks=['cccc','cccc','ffff','ffff','ffff','ffff','ffff','cccc','cccc'],ops=NWO.map((o,i)=>[...o,ks[i]]),g=[0,20,45,L].map(s=>GH(...F.at(Math.min(L-.3,Math.max(.3,s)),.6).slice(0,2)));
  storeys(ctx,F,ops,R5,{e:-1,gr:i=>i<3||i>6});{const w1=[[6.1,8.55],[12.75,15.3],[19.4,23.3],[26.2,30],[32.9,36.6],[39.6,43.3],[46.6,50.3],[54.75,57.3],[61.45,64.3]];storeys(ctx,F,w1.map(([a,z])=>[a-.01,z+.01,'p']),[[L1-.2,C0]],{pw:.01,gr:i=>i<3||i>6,ng:5,sill:.6})}here(B,F,L/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,0,L,C0,C0+.72);B.bake=false;corn(B,F,C0+.66,C1,.34);corn(B,F,K0,K1,.38);
  const gm=Math.min(...g)-.6,TP=16.68,a=19.5,m=41.3,z=50.55;   // glazed front and carriage entry under the canopy
  const solid=(p,q,y0=PL)=>{here(B,F,(p+q)/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,p,q,y0,L1-.2);set(B,MAT.GRANITE,GRA);B.panel(F,p,q,gm,y0,.03);B.bake=false};
  const win=(p,q,y0,y1)=>{solid(p,q,y0>PL?PL:y0);};
  // tall windows at the ends, cut as openings: [a,z,sill,head]
  const W=[[5.5,9.45,11.1,15.07],[12.1,15.9,11,15],[54.1,57.95,10.85,14.9],[60.9,64.95,10.9,14.85]];
  const part=(s0,s1,list)=>{let s=s0;for(const[p,q,y0,y1]of[...list,[s1,s1]]){if(p>s){solid(s,p);grooves(B,F,s,p,PL,L1-.3,6,0,.4)}if(q>p){here(B,F,(p+q)/2);B.bake=true;set(B,MAT.ASHLAR,STN);B.panel(F,p,q,y1,L1-.2);set(B,MAT.GRANITE,GRA);B.panel(F,p,q,gm,y0);B.bake=false;reveal(B,F,p,q,y0,y1,.5);set(B,MAT.GRANITE,GRA);B.q(F,[p,y0,.03],[q,y0,.03],[q,y0,-.5],[p,y0,-.5],[0,1,0],'t');set(B,MAT.ASHLAR,STN);B.q(F,[p,y1,0],[q,y1,0],[q,y1,-.5],[p,y1,-.5],[0,-1,0],'t',[.6,.6,.4,.4]);glass(B,F,p,q,y0,y1,-.45,4,Math.round(p*9)&255,FRM);set(B,MAT.PLAIN,BRL);for(const[e,f,u,v]of[[p,p+.14,y0,y1],[q-.14,q,y0,y1],[p,q,y0,y0+.22],[p,q,y1-.16,y1]])B.box(F,e,f,u,v,-.45,-.34,'flrtb')}s=q}};
  part(0,a,W.slice(0,2));part(z,L,W.slice(2));
  here(B,F,(a+z)/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,a,z,TP,L1-.2);B.bake=false;
  const gl=g[1]-.02,D=2;set(B,MAT.ASHLAR,STN);B.q(F,[a,gm,0],[a,gm,-D],[a,TP,-D],[a,TP,0],[1,0,0],'s',[.9,.5,.5,.8]);B.q(F,[a,TP,0],[m,TP,0],[m,TP,-D],[a,TP,-D],[0,-1,0],'t',[.6,.6,.4,.4]);
  glass(B,F,a,m,12,14.9,-D,4,131,BRD);glass(B,F,a,m,14.9,TP,-D,4,137,BRD);set(B,MAT.PLAIN,BRL);const n=low?6:12;for(let i=0;i<=n;i++){const s=a+.06+(m-a-.12)*i/n;B.box(F,s-.06,s+.06,gm,TP,-D,-D+.14,'flr')}B.box(F,a,m,14.82,14.98,-D,-D+.14,'ftb');set(B,MAT.GRANITE,GRA);B.box(F,a,m,gm,12,-D,-D+.08,'ft');
  // terrace: clipped hedge behind a dark kerb, three parasols
  hedge(B,F,a+.4,m-1.2,gl,gl+1.15,.55,1.15,LEAF);ctx.colliders.push(['w',...F.at(a+.4,1.1).slice(0,2),...F.at(m-1.2,1.1).slice(0,2)]);
  // carriage entry, open through to the court
  const Y=11.45,DP=24.05,cs=47.45;B.bake=true;set(B,MAT.SETT,[150,147,140]);{const g0=s=>GH(...F.at(s,.5).slice(0,2))+.02;for(let i=0;i<6;i++){const p=m+(z-m)*i/6,q=m+(z-m)*(i+1)/6;B.q(F,[p,g0(p),.3],[q,g0(q),.3],[q,Y,-9],[p,Y,-9],[0,1,.08],'t',[1,1,.8,.8])}for(let i=0;i<8;i++){const p=a+(m-a)*i/8,q=a+(m-a)*(i+1)/8;B.q(F,[p,g0(p),.3],[q,g0(q),.3],[q,g0(q),-D],[p,g0(p),-D],[0,1,0],'t',[1,1,.7,.7])}B.q(F,[m,Y,-9],[z,Y,-9],[z,Y,-DP],[m,Y,-DP],[0,1,0],'t',[.8,.8,.7,.7])}set(B,MAT.ASHLAR,[214,210,198]);B.q(F,[m,TP,0],[z,TP,0],[z,TP,-DP],[m,TP,-DP],[0,-1,0],'t',[.6,.6,.45,.45]);B.q(F,[z,gm,0],[z,gm,-DP],[z,TP,-DP],[z,TP,0],[-1,0,0],'s',[.9,.5,.5,.8]);B.q(F,[m,gm,-D],[m,gm,-DP],[m,TP,-DP],[m,TP,-D],[1,0,0],'s',[.9,.5,.5,.8]);B.panel(F,cs,z,gm,TP,-DP);B.bake=false;
  {const a=F.at(z-.12,-DP+.3),b=F.at(z-.12,-.6),G=bare(a,b);here(B,G,10);hedge(B,G,.5,G.L-.4,Y+.5,TP-.5,-.1,.12,LEAF,.5)}
  ctx.glow.push([...F.at(46,-4).slice(0,2),15.6,1],[...F.at(46,-14).slice(0,2),15.6,1]);
  // canopy
  {const p=a+.1,q=50.9,d=2.35,y0=15.9,y1=16.5,c=.8;here(B,F,(p+q)/2);B.bake=true;set(B,MAT.PLAIN,[50,45,41]);B.q(F,[p,y0,d],[q-c,y0,d],[q-c,y1,d],[p,y1,d],[0,0,1]);B.q(F,[q-c,y0,d],[q,y0,d-c],[q,y1,d-c],[q-c,y1,d],[.707,0,.707]);B.q(F,[q,y0,d-c],[q,y0,0],[q,y1,0],[q,y1,d-c],[1,0,0],'s');B.q(F,[p,y0,d],[p,y0,0],[p,y1,0],[p,y1,d],[-1,0,0],'s');for(const[y,n,o]of[[y0,-1,[.6,.6,.4,.4]],[y1,1,[1,1,1,1]]]){B.q(F,[p,y,d],[q-c,y,d],[q-c,y,-.02],[p,y,-.02],[0,n,0],'t',o);B.q(F,[q-c,y,d],[q,y,d-c],[q,y,-.02],[q-c,y,-.02],[0,n,0],'t',o)}B.bake=false;if(!low){here(B,F,30,'hi');set(B,MAT.PLAIN,[66,58,51]);B.box(F,p,q-c,y1-.05,y1,d,d+.05,'ftb');B.box(F,p,q-c,y0,y0+.05,d,d+.05,'ftb');for(let s=p+.1;s<q-c;s+=.22)B.box(F,s-.05,s+.05,y0+.05,y1-.05,d,d+.035,'flr')}
    const t=ctx.txt('THE PENINSULA','serif'),w=2.6,hh=w*64/t.w;sign(B,F,q-c-w-.3,q-c-.3,(y0+y1)/2-hh/2,(y0+y1)/2+hh/2,d+.045,t,[206,176,104])}
  for(const[p,q]of[[0,5.75],[9.8,12.3],[16.3,19.75],[50.1,53.9],[57.7,60.6],[64.6,L]])flood(B,F,(p+q)/2,C1);
  ctx.colliders.push(['w',...NW0,...W0]);return F}
// ---- Halkin Street
function southeast(ctx){const{B,GH}=ctx,low=B.low,F=lit(B,S0,E0,7.5,37,1,1),L=F.L,ops=SEO.map(([a,z],i)=>[a,z,i%2?'ccccc':'ccggg']),HD=13.72,Y0=16.5,gs=s=>GH(...F.at(Math.min(L-.3,Math.max(.3,s)),.6).slice(0,2)),gm=Math.min(gs(0),gs(20),gs(40),gs(L))-.6;
  storeys(ctx,F,ops,RS,{gr:i=>!i||i>8,ng:4,gi:.3,e:1,fd:.2});
  // rusticated lower wall: string course, dashed line, openings with level heads
  here(B,F,L/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,0,L,HD,Y0);B.bake=false;corn(B,F,Y0,L1+.02,.3);corn(B,F,K0,K1,.38);set(B,MAT.PLAIN,JT);joint(B,F,0,L,15.85);joint(B,F,0,L,14.5);set(B,MAT.PLAIN,GRV);if(!low)for(let k=0;k<9;k++){const c=(SEO[k][0]+SEO[k][1])/2;B.q(F,[c-3.1,15.2,.004],[c+3.1,15.2,.004],[c+3.1,15.24,.004],[c-3.1,15.24,.004],[0,0,1])}
  // [a,z,sill or null for ground,kind]
  const O=[[1.8,6.75,0,'w'],[9.45,11.5,0,'d'],[15.9,18.2,0,'n'],[21,26.5,0,'h'],[28.5,32.7,0,'h'],[34.75,40.4,0,'h'],[43.3,46,0,'r'],[50.5,53.75,9.67,'w'],[58,61.25,9.6,'w']];let s=0;
  for(const[a,z,y,k]of[...O,[L,L]]){const G=gs((a+z)/2),g=Math.min(gs(s),gs(a))-.5,pg=Math.max(gs(s),gs(a))+.75;here(B,F,(s+a)/2);B.bake=true;set(B,MAT.ASHLAR,STN);B.panel(F,s,a,pg,HD);set(B,MAT.GRANITE,GRA);B.panel(F,s,a,g,pg,.03);B.bake=false;if(a-s>.9)grooves(B,F,s,a,pg-.2,HD,4,0,s>44?.55:.02);if(z<=a)break;
    const dp=k==='w'?.45:k==='h'?4.5:k==='r'?1.6:1.2,y0=y||G-.1;reveal(B,F,a,z,y?y0:g,HD,dp,k==='h'?STN.map(v=>v*.8):STN);set(B,MAT.ASHLAR,k==='h'?STN.map(v=>v*.7):STN);B.q(F,[a,HD,0],[z,HD,0],[z,HD,-dp],[a,HD,-dp],[0,-1,0],'t',[.6,.6,.35,.35]);if(y){set(B,MAT.GRANITE,GRA);B.panel(F,a,z,g,y0);B.q(F,[a,y0,0],[z,y0,0],[z,y0,-dp],[a,y0,-dp],[0,1,0],'t')}else{set(B,MAT.YORK,PAV);B.q(F,[a,G+.03,.1],[z,G+.03,.1],[z,G+.03,-dp],[a,G+.03,-dp],[0,1,0],'t',[1,1,.6,.6])}
    if(k==='w'){glass(B,F,a,z,y0,HD,-dp,4,Math.round(a*13)&255,FRM);set(B,MAT.PLAIN,BRL.map(v=>v*.8));for(const[e,f,u,v]of[[a,a+.16,y0,HD],[z-.16,z,y0,HD],[a,z,y0,y0+.25],[a,z,HD-.18,HD]])B.box(F,e,f,u,v,-dp,-.3,'flrtb')}
    else{set(B,MAT.ASHLAR,STN.map(v=>v*(k==='h'?.55:.9)));B.panel(F,a,z,g,HD,-dp);if(k==='d'){set(B,MAT.PLAIN,BRD);B.panel(F,a+.2,z-.2,G,HD-.3,-dp+.03);B.box(F,(a+z)/2-.02,(a+z)/2+.02,G,HD-.3,-dp+.03,-dp+.05,'f')}
      if(k==='n'){const q=F.at((a+z)/2,-.5);ball(B,q[0],q[1],G+.9,.62)}
      if(k==='r'){const q=F.at(z-.75,-.65);B.m=MAT.GRASS;B.c=[52,76,40];B.lathe(q[0],q[1],[[.34,G],[.42,G+.8],[.3,G+2],[.05,G+3.4]],7);const r=F.at(a+.85,-.5);ball(B,r[0],r[1],G+.7,.75,LEA2)}
      if(k==='h'){ // colonnade with a planted trough hung under the lintel, the residents' door behind it
        for(let y=G+1;y<HD;y+=.75){set(B,MAT.PLAIN,GRV);if(!low)B.panel(F,a,z,y,y+.04,-dp+.01)}set(B,MAT.PLAIN,[34,32,31]);B.box(F,a+.02,z-.02,11.95,12.55,-1.0,-.3,'fb');hedge(B,F,a+.05,z-.05,12.5,HD,-.95,-.25,LEAF,.28);if(a>28&&a<30){set(B,MAT.PLAIN,BRD);B.panel(F,a+.4,z-.4,G,G+2.7,-dp+.03);glass(B,F,a+.7,z-.7,G+.1,G+2.55,-dp+.05,4,77,BRL)}ctx.glow.push([...F.at((a+z)/2,-2.4).slice(0,2),12,.45])}}
    s=z}
  // pots with small trees between the columns
  for(const s of[19.6,27.5,33.7]){const q=F.at(s,.95),h=gs(s);here(B,F,s);set(B,MAT.PLAIN,[150,148,142]);B.box(F,s-.5,s+.5,h-.1,h+.75,.45,1.45,'flrt');maple(B,q[0],q[1],h+.7,3.6,[74,80,48],.07);ctx.colliders.push([q[0],q[1],.55])}
  ctx.colliders.push(['w',...S0,...E0]);return F}
// ---- back to the neighbours
function rear(ctx){const{B,GH}=ctx,F=lit(B,W0,S0,7.5,37,1,1),L=F.L,n=10,p=(L-8)/n,ops=Array.from({length:n},(_,i)=>[4+i*p+1.9,4+(i+1)*p-1.9,'ffff']);storeys(ctx,F,ops,R5,{gr:()=>0});here(B,F,L/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,0,L,Math.min(GH(...W0),GH(...S0))-1.5,C1);B.bake=false;corn(B,F,K0,K1,.38);B.box(F,0,L,C1-.35,C1,0,.12,'ftb');ctx.colliders.push(['w',...W0,...S0]);return F}
// ---- set-back storeys
const Q={a:24.6,z:54.5,f:22.9,b:52.1};        // the court in s and w
const RE=64.4,RE7=61.2,RE8=60.3,WT=1.05,WS=76.575;
const flat=(ctx,P,h,up=1,holes=[])=>ctx.B.poly(P,holes,h,up,ctx.triF);
const rect=(a,z,f,b)=>[U(a,f),U(z,f),U(z,b),U(a,b)];
const win3=(B,F,a,z,y0,y1,d,sd,n=3)=>{glass(B,F,a,z,y0,y1,d,4,sd,DK);set(B,MAT.PLAIN,DK);for(let i=0;i<=n;i++){if(B.low&&i%n)continue;const s=a+(z-a)*i/n;B.box(F,s-.05,s+.05,y0,y1,d,d+.07,'flr')}if(!B.low)B.box(F,a,z,y1-.07,y1,d,d+.07,'fb')};
const lampv=(ctx,F,s,h,d)=>{const{B}=ctx;if(B.low)return;here(B,F,s,'hi');set(B,MAT.PLAIN,[196,164,92]);const q=F.at(s,d+.12);B.lathe(q[0],q[1],[[0,h],[.05,h+.03],[.05,h+.2],[.035,h+.22],[.035,h+.5],[.05,h+.52],[.05,h+.7],[0,h+.73]],6);ctx.glow.push([q[0],q[1],h+.35,.18])};
function upper(ctx){const{B}=ctx,low=B.low,hole=[rect(Q.a,Q.z,Q.f,Q.b)];
  // terraces
  B.bake=true;B.sel(...U(38,10),'hero');set(B,MAT.YORK,[176,172,160]);flat(ctx,[U(0,4.6),U(0,RE),U(WS,RE),U(WS,4.6),N1,NW0,W0,S0,E0,E1],K1-.03);
  set(B,MAT.YORK,[182,178,166]);flat(ctx,[U(0,0),U(WS,0),U(WS,4.5),U(WS-WT,4.5),U(WS-WT,RE),U(0,RE)],T1-.05,1,hole);B.bake=false;
  // storey behind the side terraces
  for(const[a,b,O,rv]of[[U(WS-WT,RO),U(WS-WT,RE),NWO.map(([p,q])=>[p+.07+4.54-RO,q+.07+4.54-RO]),0],[U(0,RE),U(0,RO),SEO.map(([p,q])=>[p-72.27+RE-.2,q-72.27+RE+.3]),1]]){const F=lit(B,a,b,35,41,0,0),L=F.L,ops=O.filter(([p,q])=>p>.5&&q<L-.3);let s=0;{ // the open corner beside it: stone jamb, dark glazing three metres in, soffit and cornice
      const X=rv?[L,L+RO-4.54]:[4.54-RO,0],e=rv?L:0,n=rv?1:-1;here(B,F,e);B.bake=true;set(B,MAT.ASHLAR,STN);B.q(F,[e,K1-.05,0],[e,K1-.05,-CW],[e,T0,-CW],[e,T0,0],[n,0,0],'s',[.9,.5,.5,.8]);set(B,MAT.ASHLAR,[206,203,194]);B.q(F,[X[0],T0,0],[X[1],T0,0],[X[1],T0,-CW],[X[0],T0,-CW],[0,-1,0],'t',[.7,.7,.45,.45]);set(B,MAT.PLAIN,DKW);const I=rv?[L,L+RO-3]:[3-RO,0];B.panel(F,...I,K1-.05,T0,-CW);B.bake=false;glass(B,F,I[0]+.3,I[1]-.3,K1+.1,T0-.32,-CW+.03,4,rv?77:93,DK);corn(B,F,T0,T1,.4,{m0:0,m1:0,a:X[0],z:X[1]})}for(const[p,q]of[...ops,[L,L]]){here(B,F,(s+p)/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,s,p,K1-.05,T0);B.bake=false;if(q>p){reveal(B,F,p,q,K1,T0,.7);set(B,MAT.PLAIN,BRZ);B.panel(F,p,q,T0-.6,T0,-.65);win3(B,F,p,q,K1,T0-.6,-.68,Math.round(p*11)&255,3);set(B,MAT.ASHLAR,STN);B.q(F,[p,T0,0],[q,T0,0],[q,T0,-.7],[p,T0,-.7],[0,-1,0],'t',[.6,.6,.4,.4])}s=q}for(let j=0;j<ops.length-1;j++)lampv(ctx,F,(ops[j][1]+ops[j+1][0])/2,K1+1.9,0);corn(B,F,T0,T1,.4,{m0:0,m1:0})
    // planting and rail along the edge of the terrace
    ;const G=rv?bare(S0,E0):bare(NW0,W0),n=Math.round(G.L/8);for(let i=0;i<n;i++){const p=.3+(G.L-.6)*i/n,q=.3+(G.L-.6)*(i+1)/n;here(B,G,(p+q)/2);hedge(B,G,p,q,K1-.02,K1+.62,-.95,-.2,[92,96,58],low?.8:.42);here(B,G,(p+q)/2,low?'hero':'hi');pane(B,G,p,q,K1,-.95,{t:1.1})}}
  {const F=bare(U(WS-WT,RE),U(0,RE)),L=F.L;here(B,F,L/2);set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,0,L,K1-.05,T0);B.bake=false;corn(B,F,T0,T1,.3,{m0:0,m1:0});for(let i=0;i<10;i++)win3(B,F,3+i*7.1,7.4+i*7.1,K1+.3,T0-.5,.04,i*9+5)}
  // two dark storeys
  const W7=[[14.8,19.6],[21.6,26.6],[28.5,33.5],[35.5,40.4],[42.2,47.2],[49.1,54],[55.9,60.7],[62.7,67.5],[69.4,73.1]],W8=[[14.55,19.5],[21.6,26.45],[28.4,33.2],[35.1,40],[42,46.6],[48.4,53],[55.3,60],[62,66.7],[66.9,70.9]];
  const E7=[[3.6,6],[7.9,12.9]],E8=[[5.9,7.6],[8.0,12.6]];
  const tier=(s0,s1,f,b,h0,h1,wf,i)=>{const P=rect(s0,s1,f,b);P.forEach((p,k)=>{const F=bare(p,P[(k+1)%4]),L=F.L;here(B,F,L/2);set(B,MAT.PLAIN,DKW);B.bake=true;B.panel(F,0,L,h0,h1);B.bake=false;const list=k===0?wf.map(([a,z])=>[a-s0,z-s0]):Array.from({length:Math.floor((L-2)/6.9)},(_,j)=>{const m=Math.floor((L-2)/6.9),x=(L-m*6.9)/2+j*6.9;return[x+.95,x+5.95]});list.forEach(([a,z],j)=>{here(B,F,(a+z)/2);win3(B,F,a,z,h0+.05,h1-.18,.03,(j*23+k*41+i*77)&255)});for(let j=0;j<list.length-1;j++)lampv(ctx,F,(list[j][1]+list[j+1][0])/2,h0+1.35,0)})};
  tier(3.4,73.2,5.3,RE7,T1-.05,SL[0],[...E7,...W7],0);
  // slab between them: dark fascia, pale soffit
  {const P=rect(2.4,73.6,3.8,RE7+1);B.bake=true;P.forEach((p,k)=>{const F=bare(p,P[(k+1)%4],1,1);here(B,F,F.L/2);set(B,MAT.PLAIN,[46,47,49]);B.mould(F,0,F.L,[[-.25,SL[0]-.12],[0,SL[0]],[.06,SL[0]+.04],[.06,SL[1]-.05],[0,SL[1]],[-.1,SL[1]]],{m0:1,m1:1})});B.sel(...U(38,10),'hero');set(B,MAT.PLAIN,[64,63,61]);flat(ctx,P,SL[0]-.1,-1,hole);set(B,MAT.YORK,[168,165,156]);flat(ctx,P,SL[1]-.02,1,hole);B.bake=false}
  tier(5.6,71,7.2,RE8,SL[1]-.03,EV-.85,[...E8,...W8],1);
  // glass balustrades
  for(const[P,h]of[[[U(.7,1),U(WS-.7,1),U(WS-.7,4.4),U(WS-WT-.35,4.4),U(WS-WT-.35,RE-.4),U(.7,RE-.4)],T1-.03],[rect(2.7,73.3,4.1,RE7+.7),SL[1]-.03]])P.forEach((p,k)=>{const F=bare(p,P[(k+1)%P.length]),n=Math.ceil(F.L/26);for(let i=0;i<n;i++){here(B,F,(i+.5)*F.L/n);pane(B,F,F.L*i/n,F.L*(i+1)/n,h,0,{t:1})}});
  // roof: broad dark eaves rising outward, pergola slats over the middle of the front
  {const Pi=[5.6,71,7.2,RE8],Po=[4.0,72.5,4.65,RE8+1.5],I=rect(...Pi),O=rect(...Po);B.bake=true;B.sel(...U(38,10),'hero');for(let k=0;k<4;k++){const a=I[k],b=I[(k+1)%4],c=O[(k+1)%4],d=O[k],F=bare(d,c,1,1),y0=EV-.9,y1=EV;here(B,F,F.L/2);set(B,MAT.PLAIN,[60,60,62]);const D=k===0?2.55:k===2?1.5:k===1?1.5:1.6,e0=k===0?1.6:k===1?2.55:k===2?1.5:1.5,e1=k===0?1.5:k===1?1.5:k===2?1.6:2.55;
      if(k)B.q(F,[0,y1,0],[F.L,y1,0],[F.L-e1,y0,-D],[e0,y0,-D],[0,-.94,.33],'t',[.9,.9,.5,.5]);
      else{const cut=CP.map(([p,q])=>[p-.1-4,q+.1-4]);let s=0;const at=(p,y,d)=>[p,y,d];for(const[p,q]of[...cut,[F.L,F.L]]){B.q(F,[s,y1,0],[p,y1,0],[p===F.L?F.L-e1:p,y0,-D],[s===0?e0:s,y0,-D],[0,-.94,.33],'t',[.9,.9,.5,.5]);if(q>p){const n=low?3:7;for(let i=0;i<n;i++){const t=(i+.5)/n,y=y1+(y0-y1)*t;B.box(F,p,q,y-.02+.3*t,y+.05+.3*t,-D*t-.1,-D*t+.1,'ftb')}if(!low)for(const m of[p,(2*p+q)/3,(p+2*q)/3,q])B.box(F,m-.05,m+.05,y1-.25,y1+.05,-D,0,'flrb');set(B,MAT.PLAIN,[60,60,62])}s=q}}
      set(B,MAT.PLAIN,[44,45,47]);B.mould(F,0,F.L,[[0,y1-.02],[.06,y1],[.06,y1+.24],[0,y1+.28],[-.5,y1+.3]],{m0:1,m1:1})}
    B.sel(...U(38,10),'hero');set(B,MAT.LEAD,[136,137,136]);const N=rect(Po[0]+.45,Po[1]-.45,5.6,Po[3]-.45),M=rect(Po[0]+.45,SI-.2,3.4,5.7),M2=rect(SJ+.2,Po[1]-.45,3.4,5.7);flat(ctx,N,EV+.3,1,hole);flat(ctx,M,EV+.3);flat(ctx,M2,EV+.3);flat(ctx,rect(SI-.2,SJ+.2,5.3,5.7),EV+.3);
    // plant behind low screens
    for(const[a,z,f,b]of[[14,22.5,26,50],[56.5,66,24,46],[28,50,11,19]]){const P=rect(a,z,f,b);P.forEach((p,k)=>{const F=bare(p,P[(k+1)%4]);here(B,F,F.L/2);set(B,MAT.PLAIN,[112,113,113]);B.panel(F,0,F.L,EV+.28,EV+1.55)});B.sel(...U((a+z)/2,(f+b)/2),'hero');set(B,MAT.LEAD,[128,129,128]);flat(ctx,P,EV+1.55)}B.bake=false}}
// ---- the court: four stone walls, climbers and espaliered green to the first floor, two Japanese maples
function court(ctx){const{B}=ctx,low=B.low,P=rect(Q.a,Q.z,Q.f,Q.b).reverse(),y=11.45;B.sel(...U(39,37),'hero');B.bake=true;set(B,MAT.SETT,[172,168,158]);flat(ctx,rect(Q.a,Q.z,Q.f,Q.b),y,1);B.bake=false;
  const rows=[[L1,C0+.5,.3],...R5.slice(0,3),[BD[2][1],K0,.14],[K1,T0-.1,.3],[T1+.1,SL[0]-.3,.3],[SL[1]+.1,EV-.5,.3]];
  P.forEach((p,k)=>{const F=lit(B,p,P[(k+1)%4],10.5,48.5,0,0),L=F.L,n=4,w=(L-3)/n,ops=Array.from({length:n},(_,i)=>[1.5+i*w+1.3,1.5+(i+1)*w-1.3,'f']);storeys(ctx,F,ops,rows,{gr:()=>0});here(B,F,L/2);set(B,MAT.ASHLAR,STN);B.bake=true;
    // the carriage entry comes through the wall on the Grosvenor Crescent side
    const mid=Math.abs((p[0]+P[(k+1)%4][0])/2-U(Q.z,37)[0])<1&&Math.abs((p[1]+P[(k+1)%4][1])/2-U(Q.z,37)[1])<1;let o=null;if(mid){const q=new Frame([NW0,W0]),on=s=>{const r=q.at(s,-24.05);return(r[0]-F.ax)*F.tx+(r[1]-F.ay)*F.ty},u=[on(41.3),on(47.45)].sort((a,b)=>a-b);o=[Math.max(.02,u[0]),Math.min(L-.02,u[1])]}
    if(o){B.panel(F,0,o[0],y-.5,L1);B.panel(F,o[1],L,y-.5,L1);B.panel(F,o[0],o[1],16.68,L1)}else B.panel(F,0,L,y-.5,L1);B.panel(F,0,L,rows.at(-1)[1],EV+.3);B.bake=false;
    set(B,MAT.ASHLAR,STP);B.box(F,0,L,L1-.5,L1-.1,0,.25,'ftb');B.box(F,0,L,K0+.1,K1-.02,0,.25,'ftb');
    for(const[a,z]of o?[[1,o[0]-.5],[o[1]+.5,L-1]]:[[1,L/2-3],[L/2+3,L-1]])if(z-a>1)hedge(B,F,a,z,y,L1-.7,.02,.3,LEAF,.55);
    if(!o){here(B,F,L/2);set(B,MAT.PLAIN,BRD);B.panel(F,L/2-2.6,L/2+2.6,y,15.3,.02);glass(B,F,L/2-2.4,L/2+2.4,y+.1,15.1,.04,4,k*31,BRL);set(B,MAT.PLAIN,[80,66,50]);B.box(F,L/2-4,L/2+4,15.5,15.85,0,2.6,'flrtb');ctx.glow.push([...F.at(L/2,1.6).slice(0,2),14.8,.7])}});
  for(const[s,w]of[[33,31],[46,43]]){const q=U(s,w);B.sel(...q,'hero');set(B,MAT.GRANITE,GRA);B.lathe(q[0],q[1],[[2.2,y],[2.2,y+.55],[1.95,y+.57]],low?10:20);B.m=MAT.GRASS;B.c=LEA2;B.lathe(q[0],q[1],[[1.95,y+.5],[0,y+.66]],low?10:20);maple(B,q[0],q[1],y+.5,5.4,[138,62,44])}}
// ---- true levels before the front: foot of the walls as the photographs give it, blended into the survey within four metres; the hotel's steps and the shop floors
const FOOT=[[0,10.5],[8,10.6],[14.3,10.72],[21.7,10.84],[38,11.02],[54,11.26],[65,11.62],[70,11.9],[WS,12.03]],foot=s=>{let i=1;while(i<FOOT.length-1&&FOOT[i][0]<s)i++;const[a,p]=FOOT[i-1],[b,q]=FOOT[i];return p+(q-p)*Math.max(0,Math.min(1,(s-a)/(b-a)))};
export function deck(x,y,raw){const X=x-A[0],Y=y-A[1],s=X*T[0]+Y*T[1],d=X*T[1]-Y*T[0];if(s<0||s>WS||d>4||d<-5.2)return null;const mid=s>SI&&s<SJ;
  if(mid){const e=d+RC;if(e<1.9)return s>SI+4.05&&s<SJ-4.05?FL:null;if(e<3.25&&s>SI+4.05&&s<SJ-4.05)return FL-(FL-foot(s))*(e-1.9)/1.36}
  if(d<-.1){if(d<-2.1||mid)return mid?foot(s):null;for(const[O,H]of[[EP,[10.6,10.72,10.85]],[NP,[11.7,11.75,11.95]]])for(let i=0;i<3;i++)if(s>O[i][0]&&s<O[i][1])return H[i];return null}
  const f=foot(s),k=Math.max(0,Math.min(1,d/4)),q=raw?raw(A[0]+T[0]*s+T[1]*4,A[1]+T[1]*s-T[0]*4):f;return Math.max(f+(q-f)*k,raw?raw(x,y)-.02:f)}
// ---- paving carried up to the foot of the walls, following the ground
function skirt(ctx){const{B,GH}=ctx;B.bake=false;const ease=(s,a,b)=>Math.max(0,Math.min(1,(s-a)/(b-a))),front=s=>4.8+1.2*(1-ease(s,15,22))+2.2*ease(s,51,57);
  for(const[a,b,w,lo]of[[U(0,0),U(WS,0),front,.05],[U(0,4.54),U(0,0),()=>2.4,.45],[U(WS,0),U(WS,4.54),()=>2.4,.45],[E0,U(0,4.54),()=>2.4,.45],[U(WS,4.54),NW0,()=>2.4,.45],[NW0,W0,s=>5+1.4*ease(s,16,24),.45],[S0,E0,()=>2.5,.45]]){const F=bare(a,b),n=Math.max(1,Math.round(F.L/2)),g=(s,d)=>{const q=F.at(s,Math.max(lo,d));return GH(q[0],q[1])+.012},K=[1,.62,.3,0];
    for(let i=0;i<n;i++){const p=F.L*i/n,q=F.L*(i+1)/n,P=K.map(k=>{const d=k*w(p);return[p,g(p,d-.02),k?d:-.3]}),R=K.map(k=>{const d=k*w(q);return[q,g(q,d-.02),k?d:-.3]});here(B,F,(p+q)/2);set(B,MAT.YORK,PAV);for(let j=1;j<4;j++)B.q(F,P[j-1],R[j-1],R[j],P[j],[0,1,0],'t');
      const u=P[0],v=R[0];B.q(F,[u[0],u[1]-.45,u[2]],[v[0],v[1]-.45,v[2]],v,u,[0,0,1])}}}
// ---- put together
const HULL=[U(SI,RC),U(SI,0),U(0,0),U(0,4.54),E0,S0,W0,NW0,U(WS,4.54),U(WS,0),U(SJ,0),U(SJ,RC)];
export function plan(ctx){const{D,inst:I}=ctx;for(const b of D.b)if(IDS.includes(b.i)||IDS.includes(b.o))b.hero=KEY;
  const inn=(x,y)=>{if(inPoly(HULL,x,y))return true;const s=(x-A[0])*T[0]+(y-A[1])*T[1],d=(x-A[0])*T[1]-(y-A[1])*T[0];return s>SI-1&&s<SJ+1&&d>-3&&d<2.6},near=(x,y)=>{const F=[[NW0,W0],[S0,E0]];return F.some(([a,b])=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],s=(x-a[0])*t[0]+(y-a[1])*t[1],d=(x-a[0])*t[1]-(y-a[1])*t[0];return s>0&&s<l&&d>-1&&d<1.7})},street=(x,y)=>[[NW0,W0],[S0,E0]].some(([a,b])=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],s=(x-a[0])*t[0]+(y-a[1])*t[1],d=(x-a[0])*t[1]-(y-a[1])*t[0];return s>-1&&s<l-4&&d>-1&&d<6.5}),out=(x,y)=>inn(x,y)||near(x,y);
  if(D.pt?.tree){const k=D.pt.tree.map(t=>!out(t[0],t[1])&&!street(t[0],t[1]));D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const n in I)if(Array.isArray(I[n])&&n!=='tree')I[n]=I[n].filter(q=>!Array.isArray(q)||!out(q[0],q[1]));
  const hit=p=>p.some?.(q=>out(q[0],q[1]));if(D.fence)D.fence=D.fence.filter(f=>!hit(f[1]));
  // the subway stairs before the north end have iron railings, not walls
  if(D.fence)D.fence=D.fence.map(f=>f[0]===1&&f[1].every(([x,y])=>{const s=(x-A[0])*T[0]+(y-A[1])*T[1],d=(x-A[0])*T[1]-(y-A[1])*T[0];return s>50&&s<78&&d>2&&d<9})?[0,...f.slice(1)]:f);if(D.gates)D.gates=D.gates.filter(g=>!out(g[0],g[1]))}
export function build(ctx){const{B}=ctx;B.flag=0;B.ao=1;B.emis=0;B.bake=false;
  const m={q:ctx.txt('MOUAWAD','sans'),c:[226,214,186]},a={q:ctx.txt('Asprey','serif'),c:[230,232,222]};
  endblock(ctx,0,SI,EP,1,m,[44,40,38],11.8,[10.6,10.72,10.85]);middle(ctx);endblock(ctx,SJ,WS,NP,2,a,[98,150,138],12.5,[11.7,11.75,11.95]);
  // inner returns where the middle stands back
  for(const[p,q,PL]of[[U(SI,0),U(SI,RC),11.8],[U(SJ,RC),U(SJ,0),12.5]]){const F=lit(B,p,q,9.5,41,0,0),L=F.L;here(B,F,L/2);B.bake=true;set(B,MAT.ASHLAR,STN);B.panel(F,0,L,PL,K0);B.panel(F,0,L,K1-.02,T0);set(B,MAT.GRANITE,GRA);B.panel(F,0,L,9.5,PL,.03);B.bake=false;const e=p[0]===U(SI,0)[0]?{m0:1,m1:-1}:{m0:-1,m1:1};corn(B,F,C0+.66,C1,.34,e);corn(B,F,K0,K1,.38,e);corn(B,F,T0,T1,.4,e);
    const G=bare(p[0]===U(SI,0)[0]?q:U(SJ,RC+3.5),p[0]===U(SI,0)[0]?U(SI,RC+3.5):p);here(B,G,1);set(B,MAT.ASHLAR,STN);B.panel(G,0,G.L,9.5,C0);ctx.colliders.push(['w',...p,...q])}
  returns(ctx,U(0,4.54),U(0,0),1);returns(ctx,U(WS,0),U(WS,4.54),0);
  // narrow faces between the end blocks and the side streets
  for(const[p,q,k]of[[E0,U(0,4.54),0],[U(WS,4.54),NW0,1]]){const PL=k?12.5:11.8;const F=lit(B,p,q,8,37,0,0),L=F.L;here(B,F,L/2);B.bake=true;set(B,MAT.ASHLAR,STN);B.panel(F,0,L,PL,K0);set(B,MAT.GRANITE,GRA);B.panel(F,0,L,8,PL,.03);B.bake=false;const e=k?{m0:0,m1:1}:{m0:1,m1:0};corn(B,F,K0,K1,.38,e);if(k)corn(B,F,C0+.66,C1,.34,e);else corn(B,F,16.5,L1+.02,.3,e);set(B,MAT.PLAIN,JT);for(const r of BD)for(const y of r)joint(B,F,0,L,y);here(B,F,L/2);hedge(B,F,.1,L-.1,K1-.02,K1+.62,-.95,-.2,[92,96,58],.42);pane(B,F,0,L,K1,-.95,{t:1.1})}
  skirt(ctx);northwest(ctx);rear(ctx);southeast(ctx);upper(ctx);court(ctx)}
