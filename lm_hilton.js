// London Hilton on Park Lane (Lewis Solomon, Kaye & Partners, 1963): a tower of three wings on a two-storey podium.
// Measured from five photographs whose cameras were solved together with the surveyed ground plan. Each wing has its own axes: u runs outward from the
// centre along the wing, v to its left; heights are above sea level.
import{MAT,Frame}from'./builder.js?v=e64df3ad';
import{glass,sign}from'./facade.js?v=e64df3ad';
import{flag}from'./palace.js?v=e64df3ad';
const C=[-1908.87,-471.27],AZ={W:245.67,N:7.03,S:125.25},D={};for(const k in AZ){const a=AZ[k]*Math.PI/180;D[k]=[Math.sin(a),Math.cos(a)]}
const P=(k,u,v)=>{const d=D[k];return[C[0]+d[0]*u-d[1]*v,C[1]+d[1]*u+d[0]*v]};
// plan of a wing: half width, root and end of the curtain wall, splay, pier, balcony corner and bow, blank end slab
const W=8.36,U0=5.75,U1=19.06,UC=21.56,UN=23.11,VN=4.3,NT=.62,UB=24.22,VB=3.45,BB=.9,UE=21.33,VE=4.53,US=22.58,VS=5.66,SB=2.7,PV=W-3.3;
// levels: splayed walls, end slabs and roof storey, first bedroom sill and storey height, podium deck
const HC=110.73,HS=114.32,S0=101.2,PT=2.92,NW=23,HR=HC-.45,DK=29.35,DT=29.74;
const K=h=>21.7+(h-21.6)*1.007; // readings off the rectified photographs to final levels
const FT=K(99.95),CON=[183,174,161],CON2=[165,157,145],PALE=[204,195,180],PAN=[54,58,63],JNT=[34,36,38],SPN=[57,68,60],BRO=[84,72,65],FRM=[188,180,160],FIN=[208,202,190],RED=[92,73,67],DKF=[40,42,44],WHT=[236,236,232],STN=[196,188,174],GLS=[126,134,134],RIB=[196,184,166];
const BAY=[8.12,12.42,16.78],FX=[10.28,14.62],WW=1.31;
const set=(B,m,c)=>{B.m=m;B.c=c};
const fr=(B,a,b,res,h0,h1)=>{const F=new Frame([a,b]);if(res){F.R=B.rect(F.L,h1-h0,res);F.R.y0=h0;F.R.pts=F.p}else F.R=null;return F};
const bow=(k,u,v,b,n,t0=-1,t1=1)=>Array.from({length:n+1},(_,i)=>{const t=t0+(t1-t0)*i/n;return P(k,u+b*(1-t*t),v*t)});
const patch=(B,F,L,res,h0,h1)=>{F.R=B.rect(L,h1-h0,res);F.R.L=F.L;F.R.y0=h0;F.R.pts=F.p};
const curve=(p)=>{const F=new Frame(p);F.R=null;return F};
function flat(B,ctx,p,h,up=1){B.poly(p,[],h,up,ctx.triF)}
// one side of a wing: three bays of windows between projecting fins
function side(ctx,k,s){const{B}=ctx,low=B.low,a=P(k,s>0?U1:U0,s*W),b=P(k,s>0?U0:U1,s*W),F=fr(B,a,b,.9,DK,HC),S=u=>s>0?U1-u:u-U0,L=F.L,at=(u,f)=>f(S(u));
  const R=(u0,u1)=>[Math.min(S(u0),S(u1)),Math.max(S(u0),S(u1))],seed0={W:3,N:57,S:111}[k]+(s>0?0:29),c=P(k,12,s*W);B.sel(c[0],c[1],'hero');
  const top=K(104.05),hd=S0+1.98,bot=S0-PT*(NW-1)-1.25;
  // dark slate panels: piers from top to bottom, and the plain panels over the top windows
  B.bake=true;set(B,MAT.PLAIN,PAN);let q=U0;for(const c of[...BAY,99]){const e=c>90?U1:c-WW;B.panel(F,...R(q,e),bot,top-.3,0);if(c<90){B.panel(F,...R(c-WW,c+WW),hd,top-.3,0);q=c+WW}}
  B.bake=false;
  for(let i=0;i<NW;i++){const y=S0-PT*i;for(let j=0;j<3;j++){const[a,z]=R(BAY[j]-WW,BAY[j]+WW),sd=(seed0+i*7+j*37+i*j)&255;
    // drawn blinds and curtains show from outside as pale panes in place of the glass
    const m=(a+z)/2,bl=(sd*73+41)%100,bc=[[176,175,168],[160,158,150],[186,183,172]][sd%3],gl=(u,w,p,q)=>glass(B,F,u,w,p,q,-.09,4,(sd+Math.round(u*9))&255,FRM),cl=(u,w,p,q)=>{set(B,MAT.PLAIN,bc);B.panel(F,u,w,p,q,-.09)},y1=y+1.53,y2=y+1.94;
    if(bl<16)cl(a,z,y,y2);else if(bl<38){cl(a,z,y,y1);gl(a,z,y1,y2)}else if(low&&bl>55)glass(B,F,a,z,y,y+1.98,-.09,3,sd,FRM);
    else{gl(a,z,y1,y2);if(bl<56){const q=y+.45+(bl%4)*.2;cl(a,z,q,y1);gl(a,m,y,q);gl(m,z,y,q)}else if(bl<76){cl(a,a+.5,y,y1);cl(z-.5,z,y,y1);gl(a+.5,m,y,y1);gl(m,z-.5,y,y1)}else{gl(a,m,y,y1);gl(m,z,y,y1)}}
    set(B,MAT.PLAIN,SPN);B.panel(F,a,z,y-(i<NW-1?PT-1.98:1.25),y,-.05);
    if(!low){set(B,MAT.PLAIN,FRM);B.box(F,a,z,y+1.91,y+1.98,-.09,.05,'fb');B.box(F,a,z,y-.02,y+.07,-.09,.06,'ft');B.box(F,a,z,y+1.5,y+1.55,-.09,-.01,'fb');B.box(F,m-.03,m+.03,y+.05,y+1.5,-.09,-.02,'flr');
      for(const e of[a,z-.06])B.box(F,e,e+.06,y-(PT-1.98),y+1.98,-.09,.05,'flr')}}}
  if(!low){set(B,MAT.PLAIN,JNT);for(let i=0;i<=NW;i++){const y=S0-PT*i+2.0;let q=U0+.2;for(const c of[...BAY,99]){const e=c>90?U1:c-WW;B.panel(F,...R(q,e),y-.035,y+.035,.012);q=c+WW}}}
  // fins
  set(B,MAT.CONCRETE,FIN);for(const u of FX)B.box(F,S(u)-.13,S(u)+.13,K(34.4),K(109.1),0,.3,low?'flr':'flrtb');
  for(const[u0,u1]of[[U0-.02,U0+.3],[U1-.16,U1]])B.box(F,...R(u0,u1),DK,HC-(u0<9?.9:0),0,u0<9?.22:.06,'flrtb');
  // shadow gap, brown band, terrace of the top-floor restaurant with its glass balustrade
  const f1=K(104.75),rl=K(105.95),gt=K(107.55),[a0,a1]=R(U0+.3,U1-.16);
  set(B,MAT.PLAIN,JNT);B.panel(F,a0,a1,top-.3,top,-.25);B.q(F,[a0,top-.3,0],[a1,top-.3,0],[a1,top-.3,-.25],[a0,top-.3,-.25],[0,1,0],'t');
  set(B,MAT.PLAIN,BRO);B.box(F,a0,a1,top,f1,-.25,.06,'ftb');set(B,MAT.CONCRETE,CON2);B.q(F,[a0,f1,0],[a1,f1,0],[a1,f1,-1.5],[a0,f1,-1.5],[0,1,0],'t',[1,1,.6,.6]);
  const cells=[[U0+.3,FX[0]-.13],[FX[0]+.13,FX[1]-.13],[FX[1]+.13,U1-.16]];
  cells.forEach(([u0,u1],j)=>{const[a,z]=R(u0,u1),n=low?1:3,w=(z-a)/n;for(let i=0;i<n;i++){glass(B,F,a+i*w+.03,a+i*w+w-.03,f1+.05,rl-.06,-.02,4,201+i+j*3,[104,114,114]);}
    for(let i=0;i<n;i++)glass(B,F,a+i*w,a+i*w+w,f1,gt+.9,-1.5,4,77+i*5+j*3,DKF);
    set(B,MAT.PLAIN,WHT);B.box(F,a,z,rl-.06,rl,-.05,.03,low?'f':'ftb');if(!low)for(let i=0;i<=6;i++){const x=a+(z-a)*i/6;B.box(F,x-.02,x+.02,f1,rl-.05,-.03,.02,'flr')}});
  // slatted canopy sloping up to the ribbed fascia
  const c0=K(107.45),c1=K(108.55),ft=K(109.75);set(B,MAT.PLAIN,[30,30,32]);B.q(F,[a0,c0+.25,-1.5],[a1,c0+.25,-1.5],[a1,c1+.1,-.02],[a0,c1+.1,-.02],[0,-.8,.6],'t');
  {const n=low?8:16,w=(a1-a0)/n;for(let i=0;i<n;i++){const x=a0+(i+.25)*w;set(B,MAT.PLAIN,PALE);B.q(F,[x,c0,-1.4],[x+w*.52,c0,-1.4],[x+w*.52,c1,-.06],[x,c1,-.06],[0,-.8,.6],'t')}}
  set(B,MAT.PLAIN,BRO);B.box(F,a0,a1,c1,ft,-.3,.02,'fb');set(B,MAT.CONCRETE,CON2);B.q(F,[a0,ft,.02],[a1,ft,.02],[a1,ft,-.3],[a0,ft,-.3],[0,1,0],'t');
  if(!low){set(B,MAT.PLAIN,PALE);for(let x=a0+.4;x<a1;x+=.79)B.box(F,x-.02,x+.02,c1,ft,.02,.06,'flr')}
  // dark undercroft above the podium deck
  set(B,MAT.PLAIN,DKF);B.panel(F,...R(U0,U1),DK,bot,-.35);B.q(F,[0,bot,0],[L,bot,0],[L,bot,-.35],[0,bot,-.35],[0,-1,0],'t');
  if(!low)for(let j=0;j<3;j++)glass(B,F,...R(BAY[j]-1.6,BAY[j]+1.6),DK+.3,bot-1.4,-.33,4,90+j,DKF)}
// concrete wall with the joints of its storey-high panels
function wall(ctx,a,b,h0,h1,o={}){const{B}=ctx,F=fr(B,a,b,.9,h0,h1);B.sel((a[0]+b[0])/2,(a[1]+b[1])/2,'hero');B.bake=true;set(B,MAT.CONCRETE,o.c||CON);B.panel(F,0,F.L,h0,h1);B.bake=false;joints(B,F,F.L,h0,h1,o.n||Math.max(1,Math.round(F.L/1.2)));return F}
function joints(B,F,L,h0,h1,n){if(B.low)return;set(B,MAT.PLAIN,[140,133,121]);for(let i=-3;i<24;i++)for(const e of[0,-.45]){const y=FT-PT*i+e;if(y>h0+.2&&y<h1-.2)B.panel(F,0,L,y-.016,y+.016,.012)}
  for(let i=1;i<n;i++){const x=L*i/n;B.panel(F,x-.011,x+.011,h0,h1,.01)}}
// splayed corner walls on the W wing end in free-standing piers; between them the bowed balconies
function west(ctx){const{B}=ctx,low=B.low,k='W',n=low?6:14;for(const s of[-1,1]){const g=s>0?(a,b)=>[b,a]:(a,b)=>[a,b],pr=(a,b,c)=>wall(ctx,...g(a,b),DK,HC,c);
    pr(P(k,U1,s*W),P(k,UC,s*VN));pr(P(k,UC,s*VN),P(k,UN,s*VN),{n:1});const e=pr(P(k,UN,s*VN),P(k,UN,s*(VN-NT)),{n:1,c:PALE});
    wall(ctx,...g(P(k,UN,s*(VN-NT)),P(k,21.3,s*(VN-NT))),DK,HC,{n:1,c:RED})}
  const c=P(k,UN,0);B.sel(c[0],c[1],'hero');const V=VN-NT,ub=21.9,Bk=fr(B,P(k,ub,-V),P(k,ub,V)),arc=bow(k,UB,VB,BB,n),Fb=curve(arc),Sd=[fr(B,P(k,ub,-VB),P(k,UB,-VB)),fr(B,P(k,UB,VB),P(k,ub,VB))];
  const plate=[P(k,ub,-VB),...arc,P(k,ub,VB)];
  const band=(h0,h1,d=0,f='f')=>{B.box(Fb,0,Fb.L,h0,h1,d-.18,d,f);for(const S of Sd)B.box(S,0,S.L,h0,h1,d-.18,d,f)};
  for(let i=0;i<22;i++){const y=FT-PT*i,up=y+PT-.45,ht=i?up:K(103);set(B,MAT.CONCRETE,CON);B.bake=true;
    if(i<21){band(y-.45,y);set(B,MAT.CONCRETE,CON2);flat(B,ctx,plate,y-.45,-1)}flat(B,ctx,plate,y,1);B.bake=false;
    // glass balustrade with a pale rail
    set(B,MAT.PLAIN,GLS);for(const X of[Fb,...Sd])B.panel(X,X===Fb?0:.3,X.L,y+.1,y+1.1,-.06);
    if(!low){set(B,MAT.PLAIN,FRM);for(let j=0;j<=8;j++){const x=Math.min(Fb.L-.04,Math.max(.04,Fb.L*j/8));B.box(Fb,x-.022,x+.022,y,y+1.1,-.07,-.03,'flr')}}
    set(B,MAT.PLAIN,FRM);if(!low)band(y+1.1,y+1.17,-.02,'ftb');else B.panel(Fb,0,Fb.L,y+1.08,y+1.17,-.03);
    // windows behind, set between red-brown flanks
    set(B,MAT.PLAIN,RED);B.panel(Bk,0,V-2.45,y,ht);B.panel(Bk,V+2.45,2*V,y,ht);const w=4.9/5;if(low)glass(B,Bk,V-2.45,V+2.45,y+.05,ht-.05,.02,3,i*11,FRM);else for(let j=0;j<5;j++)glass(B,Bk,V-2.45+j*w,V-2.45+j*w+w,y+.05,ht-.05,.02,j%2?3:4,i*11+j*(i%3),FRM)}
  // blank bowed panel under the lowest balcony, and the bowed window on the deck
  const pb=FT-PT*21,p0=K(33);B.bake=true;set(B,MAT.CONCRETE,CON2);B.panel(Fb,0,Fb.L,p0,pb);for(const S of Sd)B.panel(S,0,S.L,p0,pb);flat(B,ctx,plate,p0,-1);B.bake=false;
  {const F=curve(bow(k,UB-.9,VB-.05,BB,n)),m=low?3:7;for(let j=0;j<m;j++)glass(B,F,F.L*j/m,F.L*(j+1)/m,DK,p0,0,4,31+j,FRM)}
  // the restaurant's bow: ledge, five-light window in dark frames, parapet
  const h1=K(103),h2=K(104.7),h3=K(108.3);B.bake=true;set(B,MAT.CONCRETE,CON);B.panel(Fb,0,Fb.L,h1,h2);B.panel(Fb,0,Fb.L,h3,HC);for(const S of Sd){B.panel(S,0,S.L,h1,h2);B.panel(S,0,S.L,h3,HC)}flat(B,ctx,plate,h1,-1);flat(B,ctx,plate,h3,-1);flat(B,ctx,plate,h2,1);flat(B,ctx,plate,HC-.3,1);
  B.box(Fb,0,Fb.L,HC-.6,HC,-.25,0,'tk');B.bake=false;
  {const F=curve(bow(k,UB-.2,VB-.14,BB,n)),w=F.L/5,T=K(105.95);for(let j=0;j<5;j++){glass(B,F,j*w,j*w+w,h2,T,0,4,41+j,DKF);glass(B,F,j*w,j*w+w,T,h3,0,4,51+j,DKF);if(!low){set(B,MAT.PLAIN,DKF);B.box(F,j*w-.06,j*w+.06,h2,h3,0,.1,'flr')}}set(B,MAT.PLAIN,DKF);B.box(F,0,F.L,T-.06,T+.06,0,.08,'ftb');B.box(F,0,F.L,h3-.22,h3,0,.08,'fb');B.box(F,0,F.L,h2,h2+.1,0,.08,'ft');
    for(const s of[-1,1]){const S=s<0?fr(B,P(k,ub,-VB+.14),P(k,UB-.2,-VB+.14)):fr(B,P(k,UB-.2,VB-.14),P(k,ub,VB-.14));glass(B,S,0,S.L,h2,h3,0,3,66,DKF)}}
  set(B,MAT.PLAIN,WHT);if(!low)band(h1+.28,h1+.34,.14,'ftb')}
const j0=S=>S.p[0][0]>0?1:2;
// the two blind wings: splay, slatted stair slit, and a bowed slab standing higher than the rest
function blind(ctx,k){const{B}=ctx,low=B.low;for(const s of[-1,1]){const g=s>0?(a,b)=>[b,a]:(a,b)=>[a,b];wall(ctx,...g(P(k,U1,s*W),P(k,UE,s*VE)),DK,HC);
    const a=P(k,UE-.1,s*(VE-.1)),b=P(k,US-.1,s*(VS-.28)),F=fr(B,...g(a,b));B.sel(a[0],a[1],'hero');set(B,MAT.PLAIN,[74,70,64]);B.panel(F,0,F.L,DK,HS-.2,-.45);
    set(B,MAT.CONCRETE,CON2);const step=low?PT:PT/4;for(let y=DK+.6;y<HS-.3;y+=step)B.q(F,[0,y,.02],[F.L,y,.02],[F.L,y+.1,-.42],[0,y+.1,-.42],[0,.97,.2],'t'),low||B.panel(F,0,F.L,y-.1,y,.02);
    wall(ctx,...g(P(k,US-.45,s*(VS-.12)),P(k,US,s*VS)),DK,HS,{n:1,c:PALE});
    // the edge of the splay above the roof and the back of the slit
    set(B,MAT.CONCRETE,CON2);B.bake=true;const R=fr(B,...g(P(k,UE,s*PV),P(k,US-.45,s*(VS-.12))));B.panel(R,0,R.L,HR,HS);B.bake=false}
  const n=low?6:16,F=curve(bow(k,US,VS,SB,n)),c=P(k,US,0);patch(B,F,13.6,.9,DK,HS);B.sel(c[0],c[1],'hero');B.bake=true;set(B,MAT.CONCRETE,CON);B.panel(F,0,F.L,DK,HS);B.bake=false;
  if(!low){set(B,MAT.PLAIN,[140,133,121]);for(let i=-4;i<24;i++)for(const e of[0,-.45]){const y=FT-PT*i+e;if(y<HS-.2)B.panel(F,0,F.L,y-.016,y+.016,.014)}for(let i=1;i<10;i++)B.panel(F,F.L*i/10-.011,F.L*i/10+.011,DK,HS,.014)}}
// inner corner between side +1 of wing p and side -1 of wing q: a stack of small balconies in a hollow
function corner(ctx,p,q){const{B}=ctx,low=B.low,a=P(p,U0,W),b=P(q,U0,-W),F=fr(B,a,b),L=F.L,n=low?4:8,hol=(dep,e=0)=>curve(Array.from({length:n+1},(_,i)=>{const t=i/n;return F.at(e+(L-2*e)*t,-dep*Math.sqrt(Math.max(0,1-(2*t-1)**2)))})),In=hol(1.5),Fr=hol(.3),c=F.at(L/2,0);B.sel(c[0],c[1],'hero');
  const poly=(X,Y)=>[...X,...[...Y].reverse()],ring=Array.from({length:n+1},(_,i)=>F.at(L*i/n,-1.5*Math.sqrt(Math.max(0,1-(2*i/n-1)**2)))),front=Array.from({length:n+1},(_,i)=>F.at(L*i/n,-.3*Math.sqrt(Math.max(0,1-(2*i/n-1)**2)))),lid=[...front.slice(0,-1),...ring.slice(1).reverse()];
  set(B,MAT.CONCRETE,[126,118,106]);B.bake=true;B.panel(In,0,In.L,DK,K(102.6));B.bake=false;
  for(let i=0;i<22;i++){const y=FT+.35-PT*i;set(B,MAT.CONCRETE,PALE);B.panel(Fr,0,Fr.L,y-.42,y);flat(B,ctx,lid,y,1);flat(B,ctx,lid,y-.42,-1);
    glass(B,Fr,.06,Fr.L-.06,y+.1,y+1,-.03,4,i*5,[104,114,114]);set(B,MAT.PLAIN,WHT);B.panel(Fr,0,Fr.L,y+1,y+1.07,0);glass(B,In,In.L*.28,In.L*.72,y,y+2.1,.1,4,i*13,FRM)}
  // blank panel, glazing and concrete band at the level of the restaurant
  const h0=K(102.6),h1=K(104.75),h2=K(107.5);B.bake=true;set(B,MAT.CONCRETE,PALE);B.panel(Fr,0,Fr.L,h0,h1);flat(B,ctx,lid,h0,-1);flat(B,ctx,lid,h1,1);set(B,MAT.CONCRETE,CON);B.panel(Fr,0,Fr.L,h2,HR+.1);{set(B,MAT.PLAIN,[96,90,82]);const m=low?2:4;for(let i=0;i<=m;i++){const x=Fr.L*(i+.01)/(m+.02);B.panel(Fr,Math.max(0,x-.03),Math.min(Fr.L,x+.03),K(108.8),HR+.1,.02)}B.panel(Fr,0,Fr.L,K(108.72),K(108.8),.02)}set(B,MAT.CONCRETE,CON);flat(B,ctx,lid,h2,-1);B.bake=false;
  glass(B,Fr,0,Fr.L,h1,h1+1.15,-.02,4,9,[104,114,114]);for(let i=0;i<2;i++)glass(B,In,In.L*i/2,In.L*(i+1)/2,h1,h2,.3,4,19+i,DKF);set(B,MAT.PLAIN,WHT);B.panel(Fr,0,Fr.L,h1+1.15,h1+1.21,0)}
// roof storey: pale ribbed walls following the three wings, curved in the inner corners; round plant drum; masts
function crown(ctx){const{B}=ctx,low=B.low,nx=low?4:9,runs=[],arc=(p,q)=>{const a=P(p,9.2,PV),b=P(q,9.2,-PV),x=P(p,2.9,PV);return Array.from({length:nx+1},(_,i)=>{const t=i/nx;return[0,1].map(j=>a[j]*(1-t)**2+2*x[j]*t*(1-t)+b[j]*t*t)})};
  const out=[];for(const[p,q]of[['W','S'],['S','N'],['N','W']]){const e=p==='W'?U1+.1:UE,g=q==='W'?U1+.1:UE,c=arc(p,q),pt=[P(p,e,PV),...c,P(q,g,-PV)];runs.push(pt);out.push(...pt)}
  B.sel(C[0],C[1],'hero');runs.push([P('W',U1+.1,-PV),P('W',U1+.1,PV)]);
  runs.forEach((pt,i)=>{const F=new Frame(pt);patch(B,F,i<3?32:10.2,.7,HR,HS);B.bake=true;set(B,MAT.CONCRETE,RIB);B.panel(F,0,F.L,HR,HS);B.bake=false;
    set(B,MAT.PLAIN,[104,97,88]);const st=low?1.36:.68;for(let x=st/2;x<F.L;x+=st)B.panel(F,x-.035,x+.035,HR,HS-.08,.02);set(B,MAT.CONCRETE,PALE);if(!low)B.box(F,0,F.L,HS-.1,HS+.04,-.2,.05,'ftbk')});
  B.bake=true;set(B,MAT.ASPHALT,[150,146,138]);
  // main roof round the roof storey, and the roof storey's own roof, a little below its parapet
  const main=[];for(const k of['W','S','N']){const m=k==='W'?[[UC,VN],[UN,VN],[UN,-VN],[UC,-VN]]:[[UE,VE],[UE,-VE]];main.push(P(k,U0,-W),P(k,U1,-W),...m.map(([u,v])=>P(k,u,-v)),P(k,U1,W),P(k,U0,W))}
  flat(B,ctx,main,HR,1);flat(B,ctx,out,HS-.5,1);for(const k of['N','S']){const a=bow(k,US,VS,SB,low?6:16);flat(B,ctx,[P(k,UE-.1,-PV),P(k,US-.45,-VS+.12),...a,P(k,US-.45,VS-.12),P(k,UE-.1,PV)],HS-.5,1)}B.bake=false;
  // round drum over the lifts
  const dc=[C[0]+2.3,C[1]-2.3],dh=117.35;B.bake=true;set(B,MAT.CONCRETE,RIB);B.lathe(dc[0],dc[1],[[3.5,HS-.6],[3.42,dh-.25],[3.6,dh-.2],[3.6,dh],[0,dh+.1]],low?12:28);B.bake=false;
  masts(ctx,dc,dh)}
function stick(B,x,y,h0,h1,r){const q=[[-r,-r],[r,-r],[r,r],[-r,r]];for(let i=0;i<4;i++){const a=q[(i+1)%4],b=q[i],F=new Frame([[x+a[0],y+a[1]],[x+b[0],y+b[1]]]);F.R=null;B.panel(F,0,F.L,h0,h1)}}
function dish(B,x,y,h,r,az){const d=[Math.sin(az),Math.cos(az)],t=[-d[1],d[0]],n=B.low?6:10,V=(a,k,o)=>B.v(x+t[0]*Math.cos(a)*r*k+d[0]*o,y+t[1]*Math.cos(a)*r*k+d[1]*o,h+Math.sin(a)*r*k,d[0]*(o<0?-1:1),d[1]*(o<0?-1:1),.05,a,k,1/2048,1/2048,1);for(const o of[.14,-.14]){const z=V(0,0,o),p=Array.from({length:n},(_,i)=>V(i/n*6.2832,1,o*.2+(o<0?-.01:.02)));for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];o>0?B.tri(z,a,b):B.tri(z,b,a)}}}
function masts(ctx,dc,dh){const{B}=ctx,low=B.low,rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);B.sel(C[0],C[1],'hero');
  const M=[];for(const k of['W','N','S'])for(const[u,v,h]of k==='W'?[[18.6,-4.6,6],[18.2,-2.2,9.5],[18.4,.6,8],[18.5,4.2,9.5],[15,4.7,7],[11.5,4.8,8.5],[13,-4.7,7],[9,-4.8,6]]:[[10.5,-4.7,3.4],[13.6,-4.6,8],[16,-4.7,7.2],[17.4,-4.5,9.6],[19.5,-4.4,6],[18.5,4.5,8.6],[14,4.7,7.4],[10.8,4.7,5.6],[21.5,0,5]])M.push([...P(k,u,v),h+rnd()*1.2-.6]);
  for(let i=0;i<(low?3:6);i++){const a=i*1.05;M.push([dc[0]+Math.cos(a)*3.1,dc[1]+Math.sin(a)*3.1,7.5+rnd()*3.5])}
  M.forEach(([x,y,h],i)=>{if(low&&i%3===1)return;const b=i>=25?dh-.3:HS-.5,c=rnd()<.3?[90,92,94]:[206,206,202];set(B,MAT.PLAIN,c);stick(B,x,y,b,b+h*.62,.085);stick(B,x,y,b+h*.62,b+h,.045);if(low)return;
    if(rnd()<.55){set(B,MAT.PLAIN,WHT);dish(B,x+.25,y-.2,b+1.2+rnd()*2.4,.28+rnd()*.3,rnd()*6.28)}if(rnd()<.45){set(B,MAT.PLAIN,WHT);stick(B,x-.18,y+.1,b+h*.35,b+h*.62,.1)}});
  // white panel aerials on the parapet, and the rails that carry the masts
  set(B,MAT.PLAIN,WHT);for(const[k,u,v]of[['S',9.6,-4.9],['S',24.6,1.4],['N',9.6,4.9],['N',24.4,-1.6]]){const q=P(k,u,v);stick(B,...q,HS-.3,HS+2.3,.2)}
  if(!low){set(B,MAT.PLAIN,[96,98,98]);for(const[k,u0,v0,u1,v1]of[['W',18.6,-4.6,18.5,4.2],['W',18.5,4.2,11.5,4.8],['S',13.6,-4.6,19.5,-4.4],['N',19,4.5,13.6,4.6],['N',13.6,-4.6,19.5,-4.4]]){const F=fr(B,P(k,u0,v0),P(k,u1,v1));for(const h of[1.2,2])B.box(F,0,F.L,HS+h,HS+h+.07,-.04,.04,'ftbk')}
    dishBig(B)}}
function dishBig(B){set(B,MAT.PLAIN,WHT);const q=P('S',7.4,-4.2);dish(B,...q,HS+.9,1,3.6);const r=P('W',13.8,4.4);dish(B,...r,HS+1,.9,3.4)}
// ---------------------------------------------------------------- podium: s runs south along the Park Lane front from its north end
const P1=[-1933.16,-483.35],FD=[.4335,-.9012],FN=[-.9012,-.4335],A0=-20.6,LF=41.5,Q=(s,d=0)=>[P1[0]+FD[0]*(s+A0)+FN[0]*d,P1[1]+FD[1]*(s+A0)+FN[1]*d];
const G0=23.83,G1=28.7,MUL=[1.25,2.12,5.15,8.15,10.2,13.15,16.1,18.15,21.1,24.05,26.1,29.05,32,34.05,37,39.95,40.85],SC=[Q(LF,-1.4),Q(46.7,-1.6)],E5=[-1836.19,-470.22],E6=[-1849.93,-428.46];
function rail(B,a,b,h){const F=fr(B,a,b),L=F.L,n=Math.round(L/1.9);set(B,MAT.PLAIN,WHT);B.sel(a[0],a[1],'hi');for(const y of[.45,.8,1.15])B.box(F,0,L,h+y-.025,h+y+.025,-.025,.025,B.low?'f':'ftbk');for(let i=0;i<=n;i++){const x=L*i/n;B.box(F,x-.025,x+.025,h,h+1.15,-.03,.03,B.low?'f':'flrk')}}
function podium(ctx){const{B,GH}=ctx,low=B.low,F=fr(B,Q(0),Q(LF),.5,18.5,DT),c=Q(LF/2);B.sel(c[0],c[1],'hero');const g=Math.min(GH(...Q(1,1)),GH(...Q(LF-1,1)))-.3;
  // stone frame, glass wall two storeys high
  B.bake=true;set(B,MAT.CONCRETE,STN);B.panel(F,0,LF,G1,DT);B.panel(F,0,1.25,g,G1);B.panel(F,40.85,LF,g,G1);B.bake=false;
  B.q(F,[1.25,G1,0],[40.85,G1,0],[40.85,G1,-.3],[1.25,G1,-.3],[0,-1,0],'t');B.q(F,[1.25,G0,0],[1.25,G0,-.3],[1.25,G1,-.3],[1.25,G1,0],[1,0,0],'s');B.q(F,[40.85,G0,0],[40.85,G0,-.3],[40.85,G1,-.3],[40.85,G1,0],[-1,0,0],'s');
  set(B,MAT.PLAIN,[120,116,106]);if(!low)for(let s=3;s<LF;s+=3)B.panel(F,s-.012,s+.012,G1,DT,.01);
  const T=[G0,26,26.75,G1],GR=[84,136,124];
  for(let i=0;i<MUL.length-1;i++){const a=MUL[i],b=MUL[i+1];const nar=b-a<2.4,g=(p,q,j)=>glass(B,F,a,b,p,q,-.3,4,i*9+j*31,FRM),s=(p,q,k)=>{set(B,MAT.PLAIN,GR.map(x=>x*k));B.panel(F,a,b,p,q,-.3)};
    // pale green curtains behind the glass close the narrow bays and the top of the wide ones
    if(nar){s(T[0],T[1],.72);s(T[1],T[2],.84);s(T[2],27.5,.8);s(27.5,G1,.95)}else{g(T[0],T[1],0);g(T[1],T[2],1);g(T[2],27.5,2);s(27.5,G1,.95)}
    if(!low){set(B,MAT.PLAIN,FRM);B.box(F,a-.04,a+.04,G0,G1,-.3,-.16,'flr')}}
  set(B,MAT.PLAIN,FRM);for(const y of[26,26.75])B.box(F,1.25,40.85,y-.03,y+.03,-.3,-.2,low?'f':'ftb');B.box(F,1.25,40.85,G0-.05,G0+.05,-.3,-.1,'ftb');
  // canted black fascia carrying the name, soffit with its lights
  const f0=22.43,f1=23.5;set(B,MAT.CONCRETE,CON2);B.q(F,[.6,f1,.34],[LF-.2,f1,.34],[40.85,G0-.05,-.1],[1.25,G0-.05,-.1],[0,.8,.6],'f');set(B,MAT.GRANITE,[26,27,30]);B.q(F,[.3,f0,.42],[LF-.1,f0,.42],[LF-.2,f1,.34],[.6,f1,.34],[0,.07,.997],'f');
  for(const[s,x]of[[.3,-1],[LF-.1,1]])B.q(F,[s,f0,0],[s,f0,.42],[s-x*.1,f1,.34],[s-x*.1,f1,0],[x,0,0],'s');
  B.q(F,[.3,f0,.42],[LF-.1,f0,.42],[LF-.1,f0,-3.2],[.3,f0,-3.2],[0,-1,0],'t',[.9,.9,.5,.5]);
  const t=ctx.txt?.('London Hilton on Park Lane','serif');if(t){const S=fr(B,Q(0,.42),Q(LF,.42));sign(B,S,15.3,26.3,22.62,23.4,.02,t,[238,238,236])}
  set(B,MAT.PLAIN,WHT);B.box(F,10.2,32,f0-.07,f0-.01,.3,.47,'fbt');
  if(!low)lit(B,()=>{for(let s=3;s<LF-2;s+=1.5)B.box(F,s-.06,s+.06,f0-.05,f0-.01,-.35,-.23,'fb')});for(let s=6;s<LF;s+=7){const p=Q(s,-.8);ctx.glow.push([p[0],p[1],f0-.3,.7])}
  // ground floor, set back under it
  const d=-3,gf=(a,b,f)=>{f(a,b)},gr=[112,110,108];set(B,MAT.GRANITE,gr);B.panel(F,1.25,40.85,g,f0,d);B.q(F,[1.25,g,0],[1.25,f0,0],[1.25,f0,d],[1.25,g,d],[1,0,0],'s');B.q(F,[40.85,g,0],[40.85,f0,0],[40.85,f0,d],[40.85,g,d],[-1,0,0],'s');
  const y0=GH(...Q(20,-2.5));for(const[a,b,ty,y1]of[[2,6.4,7,2.3],[14.2,16.2,3,2.3],[16.9,18.3,4,2.4],[18.3,19.7,4,2.4],[22.4,24.4,4,2.4],[25,26.6,3,2.3],[26.6,28.2,3,2.3],[28.4,30.2,4,2.3],[32,36.8,2,2.2],[38,39.2,4,2.2]])glass(B,F,a,b,y0+.12,y0+y1,d+.06,ty,Math.round(a*7),[150,140,116]);
  set(B,MAT.PLAIN,[92,92,94]);if(!low)for(const[a,b]of[[8,8.9],[11.2,13.2]])B.box(F,a,b,y0,y0+2.1,d,d+.05,'flrt');
  {const p=Q(21,d+.5);set(B,MAT.PLAIN,[150,140,116]);B.lathe(p[0],p[1],[[1.15,y0+2.15],[1.15,y0+2.45],[0,y0+2.45]],low?8:16);for(let i=0;i<4;i++){const a=.5+i*Math.PI/2,S=fr(B,[p[0]-Math.cos(a)*1.1*(i<2?1:0),p[1]-Math.sin(a)*1.1*(i<2?1:0)],[p[0]+Math.cos(a)*1.1,p[1]+Math.sin(a)*1.1]);if(i<2){glass(B,S,0,S.L,y0,y0+2.15,0,4,i,[150,140,116]);const S2=fr(B,[S.p[1][0],S.p[1][1]],[S.p[0][0],S.p[0][1]]);glass(B,S2,0,S2.L,y0,y0+2.15,0,4,i,[150,140,116])}}}
  // casino block at the corner of Hertford Street
  const sc=SC,Fw=fr(B,Q(LF,0),sc[0],.5,18.5,DT),Fc=fr(B,sc[0],sc[1],.5,18.5,DT),Fs=fr(B,sc[1],E5,.7,18.5,33),Hk=26.8;
  B.bake=true;set(B,MAT.ASHLAR,STN);B.sel(...sc[1],'hero');B.panel(Fw,0,Fw.L,g,DT);set(B,MAT.PLAIN,STN);const L=Fc.L,wa=.15,wb=L-.75;B.panel(Fc,0,wa,g,26.1);B.panel(Fc,wb,L,g,26.1);B.panel(Fc,wa,wb,g,23.5);B.panel(Fc,wa,wb,25.7,26.1);B.panel(Fc,0,L,26.25,Hk);set(B,MAT.PLAIN,DKF);B.panel(Fc,0,L,26.1,26.25,-.12);
  set(B,MAT.PLAIN,STN);const SL=15,Ls=Fs.L;B.panel(Fs,0,SL,g,26.1);B.panel(Fs,0,SL,26.25,Hk);set(B,MAT.PLAIN,DKF);B.panel(Fs,0,SL,26.1,26.25,-.12);B.bake=false;
  glass(B,Fc,wa,(wa+wb)/2,23.5,25.7,-.15,4,12,[150,150,140]);glass(B,Fc,(wa+wb)/2,wb,23.5,25.7,-.15,4,13,[150,150,140]);glass(B,Fc,1.2,L-.7,y0+.1,21.6,.02,2,77,[90,90,88]);
  // gilt louvres and a glazed top floor, set back behind the stone
  const up=(X,a,b,ly)=>{set(B,MAT.PLAIN,[60,50,30]);B.panel(X,a,b,Hk,ly,-.4);set(B,MAT.PLAIN,[138,112,60]);if(!low)for(let y=Hk+.1;y<ly-.05;y+=.16)B.q(X,[a,y,-.3],[b,y,-.3],[b,y+.1,-.38],[a,y+.1,-.38],[0,.6,.8],'f');else B.panel(X,a,b,Hk+.1,ly-.1,-.38);const n=Math.round((b-a)/2.4);for(let i=0;i<n;i++){const w=(b-a)/n;if(ly<29)glass(B,X,a+i*w,a+i*w+w,ly,29.1,-.4,4,i*3,DKF);set(B,MAT.PLAIN,STN);B.box(X,a+i*w-.08,a+i*w+.08,Hk,29.1,-.4,-.25,'flr')}set(B,MAT.PLAIN,STN);B.box(X,a-.3,b,29.1,29.35,-.5,-.15,'ftb')};up(Fc,0,L-.4,27.9);up(Fs,.4,SL,29.1);
  const ts=ctx.txt?.('Park Lane Collection','sans')||ctx.txt?.('Park Lane Collection','serif');if(ts){sign(B,Fc,.7,3.6,22.15,22.45,.03,ts,[60,58,54]);sign(B,Fs,.9,3.8,22.15,22.45,.03,ts,[60,58,54])}
  const tc=ctx.txt?.('CASINO','serif');if(tc)sign(B,Fs,1.1,3.5,24.9,25.35,.03,tc,[54,52,48]);
  // the long wing down Hertford Street and round the back: stone, with bands of windows (its detail is not seen in the photographs)
  const RH=33,rx=Ls-34,o=[[Fs,SL,rx,DT],[Fs,rx,Ls,RH]],N=[E6,[-1902.3,-442.73],[-1922.34,-450.81],[-1940.18,-462.75],Q(0,-.1)];
  const plainW=(X,a,b,h1,sd)=>{set(B,MAT.PLAIN,STN);B.bake=true;B.panel(X,a,b,g-1.5,h1);B.bake=false;B.box(X,a,b,h1-.2,h1,0,.08,'ftb');const n=Math.max(1,Math.round((b-a)/3.2)),w=(b-a)/n,fl=Math.floor((h1-21)/3.3);for(let j=0;j<fl;j++)for(let i=0;i<n;i++){const y=20.9+j*3.3;if(low&&(i+j)%2)continue;glass(B,X,a+(i+.5)*w-.75,a+(i+.5)*w+.75,y,y+1.9,.02,3,(i*7+j*29+sd)&255,[120,118,110]);if(!low){set(B,MAT.PLAIN,STN);B.box(X,a+(i+.5)*w-.85,a+(i+.5)*w+.85,y-.12,y,0,.1,'flrtb')}}};
  const BS=(X,s)=>{const q=X.at(s,0);B.sel(q[0],q[1],'hero')};
  for(const[X,a,b,h]of o){BS(X,(a+b)/2);plainW(X,a,b,h,3)}
  const Fe=fr(B,E5,E6,.9,17,RH);BS(Fe,20);plainW(Fe,0,Fe.L,RH,9);
  const m1=Fs.at(rx,0),Fn0=fr(B,E6,N[1],.9,17,RH),t1=34,m2=Fn0.at(t1,0);BS(Fn0,20);plainW(Fn0,0,t1,RH,5);plainW(Fn0,t1,Fn0.L,DT,6);
  for(let i=1;i<N.length-1;i++){const X=fr(B,N[i],N[i+1],.9,17,DT);BS(X,X.L/2);plainW(X,0,X.L,DT,i*11)}
  const Fi=fr(B,m2,m1);BS(Fi,Fi.L/2);set(B,MAT.PLAIN,STN);B.bake=true;B.panel(Fi,0,Fi.L,DK,RH);
  // decks
  set(B,MAT.ASPHALT,[146,143,136]);const P0=Fs.at(SL,0);flat(B,ctx,[Q(0,-.02),Q(LF,-.02),sc[0],sc[1],P0,m1,m2,N[1],N[2],N[3]],DK,1);flat(B,ctx,[m1,E5,E6,m2],RH-.1,1);B.bake=false;
  set(B,MAT.CONCRETE,STN);B.box(F,0,LF,DT-.02,DT,-.35,0,'tk');B.panel(fr(B,Q(LF,-.35),Q(0,-.35)),0,LF,DK,DT);
  rail(B,Q(.4,-.5),Q(LF-.3,-.5),DT-.05);rail(B,Q(LF-.3,-.5),Q(LF-.3,-9),DK);rail(B,Q(.3,-9),Q(.3,-.5),DK);
  // screens, tanks and ducts on the deck
  B.sel(...Q(5),'hero');const bx=(s0,s1,d0,d1,h0,h1,col)=>{set(B,MAT.PLAIN,col);const p=[Q(s0,d1),Q(s1,d1),Q(s1,d0),Q(s0,d0)];for(let i=0;i<4;i++){const X=fr(B,p[i],p[(i+1)%4]);B.panel(X,0,X.L,h0,h1)}flat(B,ctx,p,h1,1)};
  bx(2.6,7.8,-4.6,-4.4,DK+.9,DK+2.7,[222,222,218]);for(const s of[2.8,5.2,7.6])bx(s-.05,s+.05,-4.7,-4.6,DK,DK+2.7,[90,90,90]);if(!low){bx(12.5,13.4,-3.4,-2.6,DK,DK+1.2,[176,176,172]);bx(15,15.9,-3.2,-2.5,DK,DK+1.3,[176,176,172]);bx(33.5,37.5,-7,-5,DK,DK+1.3,[70,72,74]);bx(38,40.5,-9,-6.5,DK,DK+1.6,[120,120,118])}
  // four flagpoles
  const top=K(39.75);[[8.3,0],[15.2,1],[25.7,1],[32.4,0]].forEach(([s,b])=>{const p=Q(s,-.9);B.sel(...p,'hero');B.flag=0;set(B,MAT.PLAIN,WHT);B.lathe(p[0],p[1],[[.09,DK],[.085,DK+4],[.05,top],[.1,top+.06],[.06,top+.18],[0,top+.2]],low?5:8);flag(ctx,p[0],p[1],top-1.75,3,1.6,b?{az:-.5,col:[34,92,160]}:{az:-.5})})}
const lit=(B,f)=>{set(B,MAT.PLAIN,[255,240,214]);B.flag=6;B.emis=120;f();B.flag=0;B.emis=0};
export function plan(ctx){const D=ctx.D,I=new Set([11542,11543]);for(const b of D.b)if(I.has(b.i)||I.has(b.o))b.hero='hilton';
  const R=[Q(-.3,.6),Q(LF+.2,.6),Q(LF,-1.2),Q(46.9,-1.4),E5,E6,[-1902.3,-442.73],[-1922.34,-450.81],[-1940.18,-462.75]],inside=(x,y)=>{let c=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
  clear(ctx,inside)}

function clear(ctx,inn){const{D,inst:I}=ctx;if(D.pt?.tree){const k=D.pt.tree.map(t=>!inn(t[0],t[1]));D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}
  for(const n in I)if(Array.isArray(I[n]))I[n]=I[n].filter(q=>!Array.isArray(q)||!inn(q[0],q[1]))}
export function build(ctx){const{B}=ctx;B.flag=0;B.emis=0;B.ao=1;B.p2=0;
  for(const k of['W','N','S'])for(const s of[1,-1])side(ctx,k,s);
  west(ctx);blind(ctx,'N');blind(ctx,'S');corner(ctx,'W','S');corner(ctx,'S','N');corner(ctx,'N','W');crown(ctx);podium(ctx);B.bake=false;B.flag=0;B.emis=0}
