// The Dilly, formerly the Piccadilly Hotel (Norman Shaw, 1905-08), survey buildings 24993 and 24994: the Piccadilly front with its open screen of
// columns, the gabled pavilion, the return to Piccadilly Place, the range behind the terrace, the Air Street end and the arch over Air Street.
// Measured from street photographs whose cameras were solved together with the front itself.
import{MAT,Frame}from'./builder.js?v=ae43ef97';
import{ionic,lump}from'./orders.js?v=ae43ef97';
import{sign,column}from'./facade.js?v=ae43ef97';
import{kit,claim,E}from'./lm_picc_kit.js?v=ae43ef97';
// S: along Piccadilly from the Piccadilly Place corner, d out into the street. W: down Piccadilly Place to that corner. N: Air Street, northwards
const A=[-988.53,-69.49],B0=[-937.14,-43.95],W0=[-1004.68,-38.69],N0=[-928.77,-28.24],N1=[-933.51,-16.42];
const LT=Math.hypot(B0[0]-A[0],B0[1]-A[1]),T=[(B0[0]-A[0])/LT,(B0[1]-A[1])/LT],P=(s,d)=>[A[0]+T[0]*s+T[1]*d,A[1]+T[1]*s-T[0]*d];
const OUT=[A,B0,[-941.95,-34.01],N0,N1,[-947.58,-22.38],[-949.14,-19.68],[-958.93,-24.77],[-961.18,-20.21],[-966.97,-22.77],[-966.38,-23.66],[-977.2,-28.49],[-978.27,-26.65],[-992.45,-32.99],W0];
const STONE=[194,188,175],ROUGH=[166,158,143],DARK=[30,32,31],WHITE=[228,227,220],LEADC=[112,118,122],SLATE=[84,88,94],IRON=[24,26,28],TAN=[152,132,98],BLACK=[22,22,23];
// the levels, metres above the sea
const H1=27.05,H2=30.6,HE=40.15,HC=41.62,SP=23.35,COL=s=>16.21+4.243*s,PAV=14.7,EAST=55.25,MID=7.35;
// the ten arches: centre, radius
const ARCH=[[4.08,2.42],[10.72,2.42],...[0,1,2,3,4,5,6].map(i=>[17.16+5.96*i,2.13])];
export function plan(ctx){claim(ctx,[24993,24994],'dilly',[OUT],{})}
export function build(ctx){
  const B=ctx.B,low=!!B.low,K=kit(ctx),{set,bake,fr,at,fine,mld,slab,op,wall,jamb,back,pane,arc,disc,box,balustrade,iron,poly,post}=K,{GH}=ctx,PI=Math.PI,cos=Math.cos,sin=Math.sin;
  const st=(k=1,m=MAT.ASHLAR)=>set(m,k===1?STONE:STONE.map(v=>v*k)),sm=(k=1)=>st(k,MAT.STUCCO),hero=(F,s)=>at(F,s??F.L/2,'hero'),seed=K.seed;
  B.sel(...A,'hero');B.ao=1;B.R=null;B.emis=0;B.flag=0;
  const S=fr(A,B0,18.4,52);hero(S);
  const lathe=(s,d,pr,n=8,F=S)=>{const q=F.at(s,d);for(let i=0;i<pr.length-1;i++)B.lathe(q[0],q[1],[pr[i],pr[i+1]],n,{F:F.R?F:null,s})};
  // channelled courses standing forward of the wall
  const crs=(F,a,z,y0,y1,d=0,o={})=>{if(z-a<.05)return;const{p=.38,x=.06,g=.045,m0=E,m1=E}=o;if(low)return;const n=Math.max(1,Math.round((y1-y0)/p)),q=(y1-y0)/n;for(let i=0;i<n;i++){const y=y0+i*q;B.mould(F,a,z,[[d,y+g*.15],[d+x,y+g],[d+x,y+q]],{m0,m1})}};
  // a moulding returned at both ends round something that stands d0 off the wall
  const ret=(F,a,z,d0,pr,o={})=>mld(F,a+d0,z-d0,pr,{m0:1,m1:1,...o});
  const cas=(F,p,d,t=1,c=WHITE,o)=>pane(F,p,d,t,c,o);
  // a plain window: opening already cut in the wall; frame, moulded surround, sill
  const win=(F,c,w,y0,y1,o={})=>{const p=op(c,w,y0,y1),dp=o.dp??.24,d=o.d||0;if(low){cas(F,p,d+.02);return}jamb(F,p,d-dp,d);cas(F,p,d-dp);fine(F,c,()=>{sm();const t=.15;if(o.arc!==0){B.box(F,c-w/2-t,c-w/2,y0,y1+t,d,d+.05,'fl');B.box(F,c+w/2,c+w/2+t,y0,y1+t,d,d+.05,'fr');B.box(F,c-w/2,c+w/2,y1,y1+t,d,d+.05,'fb')}if(o.sill!==0)B.box(F,c-w/2-.24,c+w/2+.24,y0-.14,y0,d,d+.13,'flrtb')});st()};
  // ================================================================ the street arches
  // one arch of the ground storey between a and z: piers of blocks, rough and smooth by turns; the wedges bend out at their tops into the courses
  function arches(F,list,a0,z0,g0,top=H1-.2,sp=SP){const NV=8,y0=g0+.95,n=7,ph=(sp-.5-y0)/n,X=j=>j%2?.06:.17,C=j=>j%2?STONE:ROUGH,dep=.95;
    const ed=i=>i<=0?a0:i>=list.length?z0:(list[i-1][0]+list[i-1][1]+list[i][0]-list[i][1])/2;
    bake(true,()=>{for(let i=0;i<=list.length;i++){const l=i?list[i-1][0]+list[i-1][1]:a0,r=i<list.length?list[i][0]-list[i][1]:z0,e0=i?1:0,e1=i<list.length?1:0;st();
        box(F,l-.1*e0,r+.1*e1,g0-.5,y0-.02,-dep,.16,'flrt');box(F,l,r,y0-.02,sp,-dep,0,'flr');
        for(let k=0;k<n;k+=low?2:1){set(MAT.ASHLAR,C(k));const x=X(k),e=k%2?0:.09;B.box(F,l-e*e0,r+e*e1,y0+k*ph+.02,y0+(k+1)*ph-.02,-dep*.55,x,'flrtb')}}
      st();list.forEach(([c,r],i)=>{const a=ed(i),z=ed(i+1);wall(F,a,z,sp,top,[op(c,2*r,sp-.01,sp+r,r)],0);jamb(F,op(c,2*r,sp-.01,sp+r,r),-dep,0,{sill:0})})});
    // impost
    for(let i=0;i<=list.length;i++){const l=i?list[i-1][0]+list[i-1][1]:a0,r=i<list.length?list[i][0]-list[i][1]:z0,e0=i?1:0,e1=i<list.length?1:0;st();if(low)box(F,l-.1*e0,r+.1*e1,sp-.45,sp-.1,-dep*.6,.16,'flrtb');else for(const[u,v,x]of[[sp-.46,sp-.36,.08],[sp-.36,sp-.2,.15],[sp-.2,sp-.08,.21]])B.box(F,l-x*.7*e0,r+x*.7*e1,u,v,-dep*.55,x,'flrtb')}
    // the wedges
    const hh=(top-sp)/NV,AA=81*PI/180/NV,g=.018;list.forEach(([c,r],i)=>{hero(F,c);for(const e of[-1,1]){const edg=(e<0?c-ed(i):ed(i+1)-c);for(let j=low?1:0;j<NV;j+=low?2:1){const x=X(j+1),q=j%2?.09:0,ri=r-q,t0=j*AA+g/r,t1=(j+1)*AA-g/r,b0=sp+j*hh+g,b1=sp+(j+1)*hh-g,R0=Math.min(j?(b0-sp)/sin(t0):9,edg/cos(t0)),R1=Math.min((b1-sp)/sin(t1),edg/cos(t1)),V=(u,d=x)=>[c+e*u[0],u[1],d],p0=[cos(t0)*ri,sp+sin(t0)*ri],p1=[cos(t1)*ri,sp+sin(t1)*ri],E0=[cos(t0)*R0,Math.min(b0,sp+sin(t0)*R0)],E1=[cos(t1)*R1,Math.min(b1,sp+sin(t1)*R1)];
        set(MAT.ASHLAR,C(j+1));B.q(F,V(p0),V(E0),V(E1),V(p1),[0,0,1]);const m=(t0+t1)/2,f=(u,v,nn,ao,d=0)=>B.q(F,V(u,d),V(v,d),V(v),V(u),nn,'s',ao);f(p0,p1,[-e*cos(m),-sin(m),0],[.5,.5,.8,.8],-dep*.5);f(p0,E0,[e*sin(t0),-cos(t0),0],[.35,.35,.6,.6]);f(p1,E1,[-e*sin(t1),cos(t1),0],[.6,.6,.95,.95]);
        if(edg-E0[0]>.04){B.q(F,V(E0),V([edg,b0]),V([edg,b1]),V(E1),[0,0,1]);f(E0,[edg,b0],[0,-1,0],[.35,.35,.6,.6]);f(E1,[edg,b1],[0,1,0],[.6,.6,.95,.95])}}}
      // the long keystone, a bracket for whatever stands over it
      st();const y=sp+r-.06,t=F===S&&i>1?H1-.22:H1-.03;if(low){slab(F,[[c-.3,y],[c+.3,y],[c+.42,t],[c-.42,t]],0,.45);return}fine(F,c,()=>{const KP=[[0,.24],[.25,.2],[.5,.24],[.75,.42],[.92,.66],[1,.7]],w=v=>.27+.13*v,Y=v=>y+(t-y-.12)*v;for(let k=0;k<KP.length-1;k++){const[u,d]=KP[k],[v,f]=KP[k+1];B.q(F,[c-w(u),Y(u),d],[c+w(u),Y(u),d],[c+w(v),Y(v),f],[c-w(v),Y(v),f],[0,-.3,.95]);for(const e of[-1,1])B.q(F,[c+e*w(u),Y(u),0],[c+e*w(u),Y(u),d],[c+e*w(v),Y(v),f],[c+e*w(v),Y(v),0],[e,0,0],'s',[.6,.9,.9,.6])}B.q(F,[c-.27,y,0],[c+.27,y,0],[c+.27,y,.24],[c-.27,y,.24],[0,-1,0],'t',[.3,.3,.5,.5]);box(F,c-.5,c+.5,t-.1,t,0,.8,'flrtb');box(F,c-.45,c+.45,t-.2,t-.1,0,.76,'flrb');for(const e of[-1,1])slab(F,[[c+e*.27,y+.02],[c+e*.5,y-.02],[c+e*.72,t-.3],[c+e*.4,t-.3]],0,.14)})})}
  // what fills an arch: fan glass, name board, shop glass
  function fill(F,c,r,g0,o={}){const d=-.8,SP=o.sp||23.35,c0=o.c||DARK,p=op(c,2*r-.02,SP-.05,SP+r-.02,r-.05);hero(F,c);set(MAT.PLAIN,c0);pane(F,p,d,4,c0);if(!low)arc(F,c,SP,[[r-.16,d+.02],[r-.16,d+.1],[r+.02,d+.1]],14);box(F,c-r,c+r,SP-1.05,SP-.05,d-.05,d+.14,'fbt');const nb=o.n??4;for(let k=1;k<nb;k++){const x=c-r+2*r*k/nb,h=SP+Math.sqrt(r*r-(x-c)**2)-.1;box(F,x-.045,x+.045,SP-.05,h,d,d+.07,'flr')}
    pane(F,op(c,2*r-.02,g0+.35,SP-1.05),d,4,c0);set(MAT.PLAIN,c0);box(F,c-r,c+r,g0-.3,g0+.35,d-.05,d+.08,'ft');for(const x of o.m||[-.36,.36])box(F,c+x*r-.05,c+x*r+.05,g0,SP-1.05,d-.02,d+.09,'flr');if(!low)box(F,c-r,c+r,SP-1.75,SP-1.68,d-.02,d+.07,'ftb');
    if(o.t&&!low){const q=ctx.txt(o.t,o.font||'serif');if(q)sign(B,F,c-r*(o.tw||.62),c+r*(o.tw||.62),SP-.82,SP-.3,d+.155,q,o.tc||[226,222,210])}}
  const gS=s=>GH(...P(s,.6)),g0=Math.min(...[0,10,20,30,40,50,57].map(gS));
  // the ground rises along the front: each pier runs down past it
  arches(S,ARCH,0,LT,g0);
  const TX=[['Caffè Concerto',[24,24,24],6],['Caffè Concerto',[24,24,24],6],['JOE & THE JUICE',[34,28,26],3],['JOE & THE JUICE',[34,28,26],3],0,0,0,0,0];
  ARCH.forEach(([c,r],i)=>fill(S,c,r,gS(c),{n:TX[i]?.[2]||(i>6?6:3),t:TX[i]?.[0],c:TX[i]?.[1]||BLACK,tw:i<2?.52:.5}));
  // ================================================================ first floor, and the strings that bound it
  const WP=[-2,-1,0,1,2].map(k=>MID+.1+2.24*k),WM=[...Array(9).keys()].flatMap(k=>{const m=(COL(k)+COL(k+1))/2;return[m-.94,m+.94]}),W1=[...WP.map(c=>[c,1.3]),...WM.map(c=>[c,1.12])],WT=29.62;
  hero(S);bake(true,()=>{st();wall(S,0,LT,H1-.2,H2-.3,W1.map(([c,w])=>op(c,w,H1,WT)))});
  W1.forEach(([c,w])=>{const p=op(c,w,H1,WT);hero(S,c);st();if(low){cas(S,p,.02,1,WHITE,{fw:.84,fh:1.5});return}jamb(S,p,-.34,0);cas(S,p,-.34,1,WHITE,{fw:.84,fh:1.5})});
  const STR=[[0,H2-.36],[.08,H2-.32],[.08,H2-.2],[.26,H2-.1],[.34,H2-.06],[.34,H2],[0,H2+.03]];
  bake(true,()=>{st();mld(S,0,LT,[[0,H1-.26],[.1,H1-.22],[.1,H1-.1],[.2,H1-.04],[.2,H1],[0,H1+.01]],{m0:1,m1:E});mld(S,0,LT,STR,{m0:1,m1:E})});
  // courses between the windows, bending up at the heads as on the arches below; keys under the string
  {let s=0;const X=[...W1.map(([c,w])=>[c-w/2,c+w/2]),[LT,LT]];X.forEach(([a,z],i)=>{hero(S,(s+a)/2);st();crs(S,s,a,H1,H2-.36,0,{p:.43,m0:i?1:1,m1:i<X.length-1?1:E});s=z});
    if(!low)W1.forEach(([c,w],i)=>fine(S,c,()=>{st();const y=WT+.01,t=H2-.37,m=(y+t)/2,d=.085,G=.014;slab(S,[[c-.15,y-.04],[c+.15,y-.04],[c+.22,t],[c-.22,t]],0,.15);
      for(const e of[-1,1]){const n=W1[i+e],o=n?Math.abs(n[0]-c)/2+(w-n[1])/4:1.1,V=(x,h)=>[c+e*x,h],h=w/2,q=.19+(h-.19)*.5,k=u=>.5*(u-y)/(t-y);if(o<h+.05)continue;
        slab(S,[V(.17,y),V(q-G,y),V(q+k(t)*.55-G,t),V(.24,t)],0,d);const E1=Math.min(o,h+k(m));slab(S,[V(q+G,y),V(h,y),V(E1,m+G),V(o,m+G),V(o,t),V(q+k(t)*.55+G,t)],0,d);if(o>h+.1)slab(S,[V(h+G*2,y),V(o,y),V(o,m-G),V(E1+G,m-G)],0,d)}}))}
  // small grilles before the pavilion's windows
  const grille=(F,a,z,y,ht,d)=>{if(low){iron(F,a,z,y,ht,d,IRON);return}fine(F,(a+z)/2,()=>{set(MAT.PLAIN,IRON);B.box(F,a,z,y+ht-.05,y+ht,d-.03,d+.03,'ftb');B.box(F,a,z,y+.02,y+.06,d-.02,d+.02,'ftb');B.box(F,a,z,y+ht-.2,y+ht-.17,d-.01,d+.01,'f');const n=Math.max(2,Math.round((z-a)/.33)),q=(z-a)/n;for(let i=0;i<=n;i++)B.box(F,a+i*q-.014,a+i*q+.014,y,y+ht,d-.01,d+.01,'f');for(let i=0;i<n;i++)for(const[v,k]of[[.64,1],[.3,-1]])scroll(F,a+(i+.5)*q,y+ht*v*.98,q*.36,k,d)})};
  const scroll=(F,c,h,r,k,d)=>{const m=r>.15?11:8;for(let j=0;j<m;j++){const a=j/m*5.4*k+(k>0?0:PI),b=(j+1)/m*5.4*k+(k>0?0:PI),q=r*(1-.55*j/m),v=r*(1-.55*(j+1)/m),Q=(t,r)=>[c+cos(t)*r,h+sin(t)*r,d];B.q(F,Q(a,q),Q(b,v),Q(b,v-.055),Q(a,q-.055),[0,0,1])}};
  for(const c of WP)grille(S,c-.66,c+.66,H1+.02,.82,.06);
  // the long balcony: a slab on the keystones, bellied ironwork with scrolled panels
  {const a=15.2,z=55.7,x=.95;hero(S,35);st(.92);bake(true,()=>box(S,a,z,H1-.24,H1,0,x,'flrb'));box(S,a,z,H1-.01,H1+.01,0,x,'t');
    const y=H1,ht=.92;if(low){iron(S,a,z,y,ht,x-.06,IRON);set(MAT.PLAIN,IRON);box(S,a,z,y+ht-.05,y+ht,x-.1,x-.04,'f')}
    else for(let s=a,i=0;s<z-.1;s+=2.131,i++){const e=Math.min(z,s+2.131);fine(S,(s+e)/2,()=>{set(MAT.PLAIN,IRON);const d=x-.08;B.box(S,s,e,y+ht-.05,y+ht,d-.03,d+.03,'ftb');B.box(S,s,e,y+.02,y+.06,d-.02,d+.02,'ftb');const v=s+1.05;for(let k=0;k<11;k++){const c=s+(k+.5)*1.05/11;B.q(S,[c-.018,y+.05,d],[c+.018,y+.05,d],[c+.018,y+.34,d+.13],[c-.018,y+.34,d+.13],[0,0,1]);B.q(S,[c-.018,y+.34,d+.13],[c+.018,y+.34,d+.13],[c+.018,y+ht-.04,d],[c-.018,y+ht-.04,d],[0,0,1])}
        B.box(S,v-.014,v+.014,y,y+ht+.1,d-.01,d+.02,'flr');B.box(S,e-.014,e+.014,y,y+ht+.1,d-.01,d+.02,'flr');for(const[u,w,r,k]of[[.2,.7,.19,1],[.88,.7,.19,-1],[.17,.27,.2,-1],[.91,.27,.2,1],[.54,.66,.2,1],[.54,.27,.19,-1],[.36,.48,.13,-1],[.72,.48,.13,1],[.38,.16,.1,1],[.7,.16,.1,-1],[.37,.84,.1,-1],[.71,.84,.1,1],[.54,1.02,.1,1]])scroll(S,v+u,y+ht*w,r,k,d+.02+.1*sin(PI*Math.min(1,w*1.4)))})}
    if(!low)for(const s of[a,z]){const q=P(s,0),q2=P(s,x-.08),G=s<30?new Frame([q,q2]):new Frame([q2,q]);G.R=null;iron(G,0,G.L,y,ht,0,IRON)}}
  // ================================================================ the pavilion
  const CORP=(d,y)=>[[d,y-.86],[d+.06,y-.81],[d+.06,y-.66],[d+.13,y-.6],[d+.16,y-.5],[d+.16,y-.36],[d+.44,y-.33],[d+.44,y-.16],[d+.5,y-.1],[d+.54,y],[d-.5,y+.06]];
  const consoles=(F,a,z,d,y,p=.42)=>{if(low)return;const n=Math.max(1,Math.round((z-a)/p)),q=(z-a)/n;fine(F,(a+z)/2,()=>{st(.95);for(let i=0;i<n;i++){const c=a+(i+.5)*q;B.box(F,c-q*.24,c+q*.24,y-.52,y-.33,d+.14,d+.4,'flrb',.85)}})};
  // tall window with pilaster strips, carved brackets, a segmental hood and a bowed balcony. c: centre; y0: floor
  function hoodWin(F,c,y0,o={}){const w=1.5,yt=y0+5.3,x0=o.d||0;hero(F,c);const p=op(c,w,y0+.12,yt,.22,{seg:1,n:low?2:6});if(low)cas(F,p,x0+.02);else{jamb(F,p,x0-.3,x0);cas(F,p,x0-.3)}
    sm();set(MAT.PLAIN,[226,224,216]);box(F,c-w/2,c+w/2,y0+2.25,y0+3.75,x0-.3,x0-.2,'fbt');sm();
    const R=2.6,half=1.72,a=Math.asin(half/R),yc=y0+6.66-R,pr=[[R-.5,x0+.05],[R-.36,x0+.14],[R-.3,x0+.5],[R-.16,x0+.56],[R-.05,x0+.74],[R,x0+.78],[R+.04,x0]];bake(true,()=>arc(F,c,yc,low?[[R-.45,x0],[R-.2,x0+.6],[R,x0+.78],[R+.04,x0]]:pr,low?4:12,PI/2-a,PI/2+a));
    if(!low)for(const e of[-1,1]){const y=yc+cos(a)*(R-.5);box(F,c+e*half*.91-.02,c+e*half*.91+.02,y,y+.45,x0,x0+.72,e<0?'fl':'fr')}
    for(const e of[-1,1]){const m=c+e*(w/2+.3);st();box(F,m-.17,m+.17,y0+.1,yt+.4,x0,x0+.13,'flr');if(low){box(F,m-.17,m+.17,yt-.1,yt+.75,x0,x0+.5,'flr');continue}fine(F,c,()=>{box(F,m-.21,m+.21,yt-.12,yt,x0,x0+.17,'flrtb');for(const[u,v,d]of[[0,.3,.22],[.3,.62,.42],[.62,.86,.58]])B.box(F,m-.15,m+.15,yt+u,yt+v,x0,x0+d,'flrb');st(.92);for(let k=0;k<5;k++)lump(B,F,m+e*.27,yt+.4-k*.26,.13-.012*k,.14,.16,x0,k);st()})}
    fine(F,c,()=>{st();slab(F,[[c-.17,yt-.02],[c+.17,yt-.02],[c+.25,yt+.82],[c-.25,yt+.82]],x0,x0+.42);for(const e of[-1,1]){slab(F,[[c+e*.3,yt-.04],[c+e*.62,yt-.14],[c+e*.8,yt+.24],[c+e*.38,yt+.36]],x0,x0+.16)}});
    if(o.bal===0)return;
    // the bowed balcony
    const n=low?4:8,H=1.78,bd=1.0,Q=(i,k=1)=>{const t=-1+2*i/n;return[c+t*H*(k<1?.97:1),x0+(.5+(bd-.5)*(1-t*t*t*t))*k]};for(let i=0;i<n;i++){const u=Q(i),v=Q(i+1),l=Math.hypot(v[0]-u[0],v[1]-u[1]),nn=[-(v[1]-u[1])/l,0,(v[0]-u[0])/l],U=(p,y,k=1)=>[c+(p[0]-c)*k,y,x0+(p[1]-x0)*k];st();
      for(const[h0,k0,h1,k1]of[[H2-.68,.55,H2-.28,.84],[H2-.28,.88,H2-.15,.97],[H2-.15,1,H2+.01,1]])B.q(F,U(u,h0,k0),U(v,h0,k0),U(v,h1,k1),U(u,h1,k1),k0<.6?[nn[0]*.5,-.7,nn[2]*.5]:nn,'f',k0<.6?[.5,.5,.6,.6]:null);
      B.q(F,U(u,H2+.01),U(v,H2+.01),[v[0],H2+.01,x0],[u[0],H2+.01,x0],[0,1,0],'t');const y=H2+.01,Z=.88,u2=Q(i,.96),v2=Q(i+1,.96);set(MAT.PLAIN,IRON);B.flag=10;for(const g of[1,-1]){const I=[[u2,0],[v2,0],[v2,1],[u2,1]].map(([p,t])=>B.fv(F,p[0],y+t*Z,p[1],nn[0]*g,0,nn[2]*g,i*l+(p===v2?l:0),t*1.14,1));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3])}B.flag=0;
      if(!low)fine(F,c,()=>{set(MAT.PLAIN,IRON);B.q(F,[u2[0],y+Z-.05,u2[1]+.03],[v2[0],y+Z-.05,v2[1]+.03],[v2[0],y+Z,v2[1]+.03],[u2[0],y+Z,u2[1]+.03],nn);if(i%2===0||i===n-1){const t=i===n-1?v2:u2;B.box(F,t[0]-.03,t[0]+.03,y,y+Z+.25,t[1]-.03,t[1]+.03,'flrt')}for(const[h,k]of[[.62,1],[.3,-1]])scroll(F,(u2[0]+v2[0])/2,y+h,.17,k,(u2[1]+v2[1])/2+.02)})}
    for(const e of[-1,1]){st();if(!low)fine(F,c,()=>{for(const[u,v,d]of[[H2-1.25,H2-.95,.2],[H2-.95,H2-.62,.42]])B.box(F,c+e*1.02-.2,c+e*1.02+.2,u,v,0,x0+d,'flrb')})}}
  const HW=[MID-3.12,MID+3.3],U3=[MID-2.95,MID+.05,MID+3.02],U4=[MID-2.68,MID+.02,MID+2.68];
  const rows=[[MID+.1,.85,31.4,33.25],...U3.map(c=>[c,1.12,37.62,39.05]),...U4.map(c=>[c,1.0,40.55,42.0]),...U4.map(c=>[c,.95,43.45,44.85])];
  const TRI=[op(MID,1.1,45.75,47.75,.3,{seg:1,n:4}),op(MID-1.42,.42,45.75,47.25),op(MID+1.42,.42,45.75,47.25)];
  const GX=4.72,AR=6.05,AY=51.0-AR; // the gable: half width over the shoulders, radius and centre of its crowning curve
  bake(true,()=>{sm();hero(S,MID);const O=[...rows.map(r=>op(...r)),...HW.map(c=>op(c,1.5,H2+.12,H2+5.3,.22,{seg:1,n:low?2:6}))];wall(S,0,PAV,H2,42,O);wall(S,MID-GX,MID+GX,42,47.9,[...O,...TRI]);
    // crowning curve of the gable, and its flanks with their scrolls
    const n=low?8:16,hw=4.85,a=Math.asin(hw/AR),arcP=[];for(let i=0;i<=n;i++){const t=-a+2*a*i/n;arcP.push([MID-sin(t)*AR,AY+cos(t)*AR])}slab(S,[[MID-GX,47.9],[MID+GX,47.9],...arcP],-.9,0);
    for(const e of[-1,1]){const c=low?[[6.3,41.9],[6.45,43.2],[5.9,44.4],[6.3,44.5],[6.3,44.95],[5.35,45.5],[5.05,46.8]]:[[6.25,41.9],[6.5,42.35],[6.62,42.95],[6.5,43.55],[6.1,44.0],[5.8,44.4],[6.3,44.5],[6.3,44.95],[5.85,45.05],[5.5,45.4],[5.2,46.0],[5.07,46.9]];slab(S,[[MID+e*GX,41.9],...c.map(([x,y])=>[MID+e*x,y]),[MID+e*GX,46.8]],-.9,0)}});
  rows.forEach(([c,w,y0,y1],i)=>{hero(S,c);win(S,c,w,y0,y1,{arc:i<4?undefined:0})});
  if(!low)for(const c of[...U4.map(c=>[c,43.0]),[MID+.02,40.0]])fine(S,c[0],()=>{sm(.96);slab(S,[[c[0]-.16,c[1]-.36],[c[0]+.16,c[1]-.36],[c[0]+.24,c[1]+.3],[c[0]-.24,c[1]+.3]],0,.07)});
  HW.forEach(c=>hoodWin(S,c,H2));
  // three lights under the gable's curve
  TRI.forEach((p,i)=>{if(!low)jamb(S,p,-.3,0);cas(S,p,low?.02:-.3)});st();box(S,MID-1.85,MID+1.85,45.5,45.75,0,.26,'flrtb');
  fine(S,MID,()=>{st();for(const e of[-1,1]){box(S,MID+e*.88-.3,MID+e*.88+.3,45.75,47.3,0,.1,'flr')}slab(S,[[MID-.16,47.5],[MID+.16,47.5],[MID+.24,48.5],[MID-.24,48.5]],0,.3)});
  // entablature across the gable, broken for the middle light, and the caps of the shoulders
  for(const e of[-1,1]){st();const a=e<0?MID-3.8:MID+1.85,z=e<0?MID-1.85:MID+3.8;mld(S,a,z,[[0,47.3],[.1,47.36],[.1,47.6],[.2,47.7],[.26,47.84],[0,47.9]]);const u=e<0?MID-4.78:MID+3.48,v=u+1.3;bake(true,()=>{box(S,u,v,45.6,47.75,0,.2,'flr');ret(S,u,v,.2,[[.2,47.6],[.25,47.66],[.25,47.8],[.34,47.88],[.38,48.0],[.58,48.04],[.58,48.2],[.66,48.34],[-.2,48.4]])});
    // shelf and scroll of the flank
    const q=e<0?MID-6.55:MID+4.65;bake(true,()=>ret(S,q,q+1.9,0,[[0,44.3],[.1,44.36],[.14,44.5],[.4,44.54],[.4,44.7],[.48,44.86],[-.9,44.94]]));if(!low)fine(S,q,()=>{const c=MID+e*5.95;st(.96);for(let k=0;k<3;k++)arc(S,c,43.0,[[.58-.19*k,0],[.58-.19*k,.16],[.47-.19*k,.2],[.45-.19*k,.04]],12,0,2*PI);disc(S,c,43.0,.12,.22,8)})}
  // the great moulding round the curve
  {const a=Math.asin(5.05/AR);bake(true,()=>{st();arc(S,MID,AY,low?[[AR-.75,0],[AR-.45,.3],[AR-.05,.84],[AR+.02,-.9]]:[[AR-1.3,0],[AR-1.28,.1],[AR-1.1,.1],[AR-1.08,0],[AR-.78,0],[AR-.74,.12],[AR-.6,.16],[AR-.52,.3],[AR-.3,.34],[AR-.28,.66],[AR-.14,.68],[AR-.02,.82],[AR+.03,-.9]],low?10:22,PI/2-a,PI/2+a)})}
  // the corbelled pair of stacks over its crown, with a niche between
  bake(true,()=>{hero(S,MID);st();for(const e of[-1,1]){const c=MID+e*.95;box(S,c-.45,c+.45,50.1,52.9,-1.2,.66,'flr');for(const[w,u,v]of[[.06,51.0,51.12],[.07,52.3,52.42],[.14,52.62,52.78],[.22,52.78,52.98]])box(S,c-.45-w,c+.45+w,u,v,-1.2-w,.66+w,'flrtb');box(S,c-.38,c+.38,52.98,53.3,-1.1,.5,'flrt');box(S,c-.55,c+.55,49.75,50.1,0,.6,'flrb');box(S,c-.42,c+.42,49.35,49.75,0,.34,'flrb')}
    box(S,MID-.5,MID+.5,50.1,52.9,-1.4,.2,'ft')});st(.55);{const p=op(MID,.66,50.5,52.5,.33);if(!low)back(S,p,.215,.6)}
  if(!low)fine(S,MID,()=>{st(.94);box(S,MID-1.5,MID+1.5,50.02,50.14,0,.86,'flrtb');for(const e of[-1,1]){const c=MID+e*.95;box(S,c-.3,c+.3,51.2,52.2,.66,.73,'flr')}for(let k=0;k<5;k++)lump(B,S,MID-.4+.2*k,49.75-.12*(2-Math.abs(k-2)),.16,.2,.34,.1,k)});
  {const q=P(MID,-.9);set(MAT.PLAIN,[222,222,218]);B.lathe(q[0],q[1],[[.07,53],[.05,60.5],[.11,60.55],[0,60.7]],6)}
  // the carved oval between the two hoods
  fine(S,MID+.1,()=>{const c=MID+.1,y=35.55;st(.9);box(S,c-.98,c+.98,y-1.0,y-.74,0,.3,'flrtb');arc(S,c,y,[[.56,-.05],[.56,.16],[.66,.24],[.78,.16],[.8,.02]],18,0,2*PI,1.1);set(MAT.PLAIN,[46,48,50]);disc(S,c,y,.57,.03,18,.7);st(.9);for(const e of[-1,1])for(const[u,v,r]of[[.8,.5,.2],[.84,.2,.16],[.86,-.1,.16],[.82,-.42,.2],[.56,.76,.18],[.28,.9,.16]])lump(B,S,c+e*u,y+v,r,r*1.15,.24,0,u*9+v*3);lump(B,S,c,y+.95,.2,.18,.3,0,1)});if(low){st(.8);box(S,MID-.85,MID+1.05,34.55,36.35,0,.15,'f')}
  // the corner piers, courses from foot to cornice, with a plain base and necking; the same at the far end of the front
  const pier=(a,z,d,y0=H2)=>{hero(S,(a+z)/2);bake(true,()=>{st(1,low?MAT.RUSTIC:MAT.ASHLAR);box(S,a,z,y0,HC-.7,-1.2,d,'flr')});st();box(S,a-.05,z+.05,y0,y0+1.2,-1.1,d+.07,'flrt');if(!low){const Y0=y0+1.2,n=Math.round((HC-1.4-Y0)/.382),q=(HC-1.4-Y0)/n,R=[P(a,-1.0),P(a,d),P(z,d),P(z,-1.0)],c=a<1?1:0;for(let i=0;i<n;i++){const y=Y0+i*q;K.run(c?R.slice(1):R,[[0,y+.007],[.06,y+.045],[.06,y+q]],c?{m0:1}:{})}}st();ret(S,a,z,d,[[d,HC-1.4],[d+.06,HC-1.35],[d+.06,HC-1.27],[d,HC-1.23]])};
  pier(0,1.78,.12);pier(13.0,PAV,.12);pier(EAST,LT,.12);
  const corn=(a,z,d,o={})=>{hero(S,(a+z)/2);bake(true,()=>{st();mld(S,a+(o.c0?0:d),z-d,CORP(d,HC+(o.dy||0)),{m0:1,m1:1,tol:.09})});consoles(S,a-.1,z+.1,d,HC+(o.dy||0))};
  // over the pavilion's piers the cornice breaks forward; only a short moulding runs on into the wall between them
  corn(0,2.3,.12,{c0:1});corn(12.4,PAV+.06,.12);for(const[a,z]of[[2.35,3.7],[11.0,12.35]]){st();bake(true,()=>ret(S,a,z,0,[[0,HC-.75],[.1,HC-.68],[.14,HC-.5],[.34,HC-.44],[.34,HC-.28],[.42,HC-.12],[0,HC-.08]]))}
  corn(EAST-.06,LT-.12,.12,{dy:.12});
  // ================================================================ the screen
  const ENT=[[-.14,HE],[-.14,HE+.2],[-.09,HE+.22],[-.09,HE+.44],[.0,HE+.5],[.04,HE+.6],[-.07,HE+.62],[-.07,HE+.7],[.1,HE+.78],[.12,HE+.92],[.24,HE+.96],[.24,HE+1.02],[.62,HE+1.05],[.62,HE+1.22],[.7,HE+1.28],[.78,HE+1.4],[-.3,HE+1.46]],ENB=[[0,HE],[0,HE+.5],[.1,HE+.56],[.1,HE+.9],[.45,HE+.95],[.45,HE+1.15],[.6,HE+1.38],[-.3,HE+1.46]];
  const c9=COL(0)-.8,cz=EAST;bake(true,()=>{hero(S,35);st();mld(S,PAV,cz,ENT,{tol:.08});
    const R=fr(P(cz,-1.0),P(PAV,-1.0));st();B.mould(R,0,R.L,low?[[0,HE],[0,HE+.9],[.5,HE+1],[.6,HE+1.38],[-.3,HE+1.46]]:ENB,{m0:E,m1:E});box(S,PAV,cz,HE,HE+.1,-1.0,-.14,'b',.8)});
  fine(S,35,()=>{});if(!low)for(let s=PAV+.1;s<cz;s+=5.06){const e=Math.min(cz-.05,s+5.06);fine(S,(s+e)/2,()=>{st(.96);const n=Math.round((e-s)/.33);for(let i=0;i<n;i++){const c=s+(i+.5)*(e-s)/n;B.box(S,c-.09,c+.09,HE+.79,HE+.94,.1,.34,'flb',.85)}})}
  const CD=-.54,CR=.5;for(let k=0;k<10;k++){const s=COL(k),eng=k<2||k>7;hero(S,s);st();bake(true,()=>box(S,s-.76,s+.76,H2,31.55,-1.25,.1,'flr'));box(S,s-.86,s+.86,31.5,31.66,-1.35,.2,'flrtb');
    if(low)column(B,S,s,CD,CR,31.95,HE,{seg:8,cap:.62,order:'ion'});else{ionic(B,S,s,CD,CR,31.95,HE,{cap:.72,pl:.28});B.bake=false}
    // the lower part of the engaged columns is cased in square blocks
    if(eng){const w=.6,y0=31.68,y1=35.0;st();bake(true,()=>B.box(S,s-w,s+w,y0,y1,-1.1,.0,'flrt'));if(!low)fine(S,s,()=>{const n=8,q=(y1-y0)/n,R=[P(s-w,-1.0),P(s-w,0),P(s+w,0),P(s+w,-1.0)];for(let i=0;i<n;i++){const y=y0+i*q,e=i>n-3?.03:0;K.run(R,[[0,y+.007],[.07-e,y+.06],[.07-e,y+q-.05],[0,y+q-.004]])}})}}
  // dark bowls on stems behind the balustrade, one to each open bay
  if(!low)for(let k=1;k<8;k++){const c=(COL(k)+COL(k+1))/2+.35,q=P(c,-.62);fine(S,c,()=>{set(MAT.PLAIN,IRON);B.lathe(q[0],q[1],[[.14,H2],[.03,H2+.1],[.03,H2+1.75],[.1,H2+1.82],[.24,H2+2.00],[.3,H2+2.25],[.22,H2+2.28],[.06,H2+2.45],[0,H2+2.55]],8)})}
  // balustrade between the pedestals
  for(let k=0;k<9;k++){st();const a=COL(k)+.78,z=COL(k+1)-.78;hero(S,(a+z)/2);if(low){bake(true,()=>box(S,a,z,H2,H2+.12,-.3,0,'ft'));box(S,a,z,H2+.72,H2+.86,-.32,.03,'ftb');K.balusters(S,a,z,H2+.12,H2+.72,-.15,.36,.07)}else{bake(true,()=>box(S,a,z,H2,H2+.12,-.3,0,'ft'));B.box(S,a,z,H2+.72,H2+.86,-.32,.03,'ftb');fine(S,(a+z)/2,()=>{st();K.balusters(S,a,z,H2+.12,H2+.72,-.15,.3,.085)})}}
  // the walled bays at the two ends of the screen: channelled, with an arched niche window and a small square one
  for(const[a,z,c]of[[PAV-.3,COL(1)+.72,COL(.5)],[COL(8)-.72,EAST+.1,COL(8.5)]]){const d=-1.05,N=op(c,1.55,31.5,34.35,.72),Q=op(c,.9,37.35,38.7);hero(S,c);bake(true,()=>{st(1,low?MAT.RUSTIC:MAT.ASHLAR);wall(S,a,z,H2-.1,HE+.1,[N,Q],d);jamb(S,N,d-.5,d);st();back(S,N,d-.5)});win(S,c,.9,37.35,38.7,{d});const gw=op(c,1.0,31.6,33.35);set(MAT.PLAIN,WHITE);cas(S,gw,d-.47);if(!low){fine(S,c,()=>{st();box(S,c-.66,c+.66,33.35,33.5,d-.5,d-.36,'fb');
      crs(S,a,c-.78,H2,34.3,d,{p:.44,m1:1});crs(S,c+.78,z,H2,34.3,d,{p:.44,m0:1});crs(S,a,z,35.15,37.1,d,{p:.44});crs(S,a,c-.72,37.1,HE-.2,d,{p:.44,m1:1});crs(S,c+.72,z,37.1,HE-.2,d,{p:.44,m0:1});
      // fan of wedges over the niche
      const M=7;for(let k=0;k<M;k++){const t0=PI*(.06+.88*k/M)+.012,t1=PI*(.06+.88*(k+1)/M)-.012,o=(t,r)=>[c+cos(t)*r,33.62+Math.min(1.5,sin(t)*r)];slab(S,[o(t0,.79),o(t0,1.55),o(t1,1.55),o(t1,.79)],d,d+(k===3?.2:.08))}})}
    const f=P(c+.05,.55);B.sel(f[0],f[1],'hero');set(MAT.PLAIN,[232,232,228]);B.lathe(f[0],f[1],[[.055,H2+.05],[.04,35.9],[.09,35.95],[0,36.05]],6)}
  for(const k of[3.5,5.5]){const f=P(COL(k),.55);B.sel(f[0],f[1],'hero');set(MAT.PLAIN,[232,232,228]);B.lathe(f[0],f[1],[[.055,H2+.05],[.04,36.2],[.09,36.25],[0,36.35]],6)}
  // obelisks on the cornice over the end bays, and the low lead roofs between them
  for(const k of[0,1,8,9]){const s=COL(k)+[-.5,-.6,,,,,,,.2,-.1][k];hero(S,s);st();bake(true,()=>{box(S,s-.42,s+.42,HC,HC+.62,-1.1,-.22,'flrt');const V=(w,y)=>[[s-w,y,-.66+w],[s+w,y,-.66+w],[s+w,y,-.66-w],[s-w,y,-.66-w]],a=V(.27,HC+.7),b=V(.14,HC+3.2),t=[s,HC+3.45,-.66];for(let i=0;i<4;i++){const j=(i+1)%4,nn=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0]][i];B.q(S,a[i],a[j],b[j],b[i],nn);B.q(S,b[i],b[j],t,t,nn)}});if(!low)box(S,s-.34,s+.34,HC+.62,HC+.72,-1.0,-.32,'flrtb')}
  const barrel=(a,z,d0,d1,y0,r,k=8)=>{const c=(a+z)/2,w=(z-a)/2;set(MAT.LEAD,LEADC);for(let i=0;i<k;i++){const t=PI*i/k,u=PI*(i+1)/k,m=(t+u)/2;B.q(S,[c-cos(t)*w,y0+sin(t)*r,d0],[c-cos(u)*w,y0+sin(u)*r,d0],[c-cos(u)*w,y0+sin(u)*r,d1],[c-cos(t)*w,y0+sin(t)*r,d1],[-cos(m)*r/w,sin(m),0],'t');B.q(S,[c-cos(t)*w,y0,d0],[c-cos(u)*w,y0,d0],[c-cos(u)*w,y0+sin(u)*r,d0],[c-cos(t)*w,y0+sin(t)*r,d0],[0,0,1])}};
  hero(S,18);bake(true,()=>{barrel(COL(0)+.4,COL(1)-.4,-.5,-5,HC,1.0,low?4:8);barrel(COL(8)+.4,COL(9)-.4,-.5,-5,HC,1.0,low?4:8)});
  // ================================================================ the wings and the range behind
  const DM=-13.5,DB=-24.0,WE=21.35,EW=49.55,HR=48.55,roofy=(q,y,m=MAT.LEAD,c=LEADC)=>{set(m,c);B.sel(...q[0],'hero');poly(q,y,1)};
  // court faces: each bay one tall window, a pair above the iron balcony, and a dormer. The long wall faces Piccadilly behind the columns
  {const C=fr(P(WE-6.6,DM),P(EW+1.5,DM),30,49),L=C.L,n=8,q=(L-.0)/n,o1=[],o2=[];for(let i=0;i<n;i++){const c=(i+.5)*q;for(const y of[34.9,38.7,42.4])o1.push(op(c,1.5,y-.6,y+1.75,.18,{seg:1,n:2}));o2.push(op(c-.72,.8,46.0,47.45),op(c+.72,.8,46.0,47.45))}hero(C);
    bake(true,()=>{sm();wall(C,0,L,30.4,HR-.5,[...o1,...o2]);st();mld(C,0,L,[[0,HR-.6],[.1,HR-.55],[.14,HR-.4],[.5,HR-.34],[.5,HR-.16],[.6,HR],[-.3,HR+.05]])});
    for(const p of[...o1,...o2]){hero(C,(p.a+p.z)/2);if(low)cas(C,p,.02);else{sm();jamb(C,p,-.2,0);cas(C,p,-.2)}}
    st(.85);box(C,1.5,L-1,45.5,45.78,0,.95,'flrtb');for(let i=0;i<=n*2&&!low;i++){const c=1.7+(L-2.9)*i/n/2;box(C,c-.12,c+.12,45.05,45.5,0,.6,'flrb')}iron(C,1.5,L-1,45.78,1,.88);hero(C);set(MAT.PLAIN,IRON);box(C,1.5,L-1,46.72,46.79,.84,.92,'ftb');if(!low){fine(C,L/2,()=>{set(MAT.PLAIN,IRON);for(let c=1.55;c<L-1;c+=.16)B.q(C,[c-.022,45.8,.89],[c+.022,45.8,.89],[c+.022,46.72,.89],[c-.022,46.72,.89],[0,0,1])})}if(!low)for(const p of o1)fine(C,p.a,()=>{sm(.97);const c=(p.a+p.z)/2;slab(C,[[c-.14,p.y1-.05],[c+.14,p.y1-.05],[c+.22,p.y1+.45],[c-.22,p.y1+.45]],0,.14);for(const e of[-1,1])slab(C,[[c+e*.3,p.y1-.05],[c+e*.62,p.y1-.1],[c+e*.84,p.y1+.3],[c+e*.4,p.y1+.34]],0,.08)})}
  // inner sides of the two wings with their bows
  for(const[s,g]of[[WE,1],[EW,-1]]){const F=g>0?fr(P(s,-1.0),P(s,DM),30,42.5):fr(P(s,DM),P(s,-1.0),30,42.5),L=F.L,c=g>0?4.3:L-4.3,o=[9.6].map(v=>g>0?v:L-v).flatMap(c=>[32,36,39.4].map(y=>op(c,1.15,y,y+1.9)));hero(F);bake(true,()=>{sm();wall(F,0,L,H2-.1,HC,o);st();mld(F,0,L,[[0,HC-.5],[.14,HC-.42],[.4,HC-.36],[.5,HC-.05],[0,HC]])});for(const p of o){if(low)cas(F,p,.02);else{sm();jamb(F,p,-.2,0);cas(F,p,-.2)}}
    // a round bow next the screen: banded below, three lights, a cornice with an iron rail
    const q=F.at(g>0?3.3:L-3.3,-.3).slice(0,2),n=low?8:16,r=2.2,A0=Math.atan2(F.ny,F.nx)-PI/2,sp=PI,bow=(pr,c=1)=>B.lathe(q[0],q[1],pr,n,{a0:A0,a1:A0+sp});hero(F,g>0?3.3:L-3.3);
    bake(true,()=>{sm();bow([[r,H2-.1],[r,33.7]]);bow([[r,35.75],[r,36.75]]);st();bow([[r,33.55],[r+.12,33.62],[r+.12,33.78],[r,33.84]]);bow([[r,36.5],[r+.08,36.56],[r+.1,36.75],[r+.34,36.84],[r+.4,37.05],[0,37.12]])});
    if(!low)fine(F,g>0?3.3:L-3.3,()=>{st();for(let y=H2+.1;y<33.3;y+=.44)bow([[r,y+.007],[r+.06,y+.05],[r+.06,y+.44]]);for(let y=35.8;y<36.4;y+=.34)bow([[r,y+.007],[r+.05,y+.04],[r+.05,y+.34]])});
    const nw=low?6:9;for(let i=0;i<nw;i++){const t=A0+sp*i/nw,u=A0+sp*(i+1)/nw,at2=(v,R)=>[q[0]+cos(v)*R,q[1]+sin(v)*R],G=new Frame([at2(t,r),at2(u,r)]);G.R=null;B.sel(...q,'hero');if(low?i%2:i%3===1)pane(G,op(G.L/2,G.L,33.8,35.75),-.03,1,WHITE);else{sm();B.panel(G,0,G.L,33.8,35.75,0)}
      const g2=new Frame([at2(t,r+.3),at2(u,r+.3)]);g2.R=null;iron(g2,0,g2.L,37.06,.98,0);set(MAT.PLAIN,IRON);B.box(g2,0,g2.L,37.98,38.05,-.03,.03,'ftb')}}
  // the terrace, and the glass house on it
  roofy([P(WE,-.3),P(EW,-.3),P(EW,DM),P(WE,DM)],H2+.02,MAT.YORK,[168,162,150]);
  {const a=25.2,z=46.2,F=fr(P(a,-3.6),P(z,-3.6)),L=F.L,n=low?7:14,q=L/n,FR=[176,178,176],pr=[[0,35.2],[-.22,36.1],[-.8,36.85],[-2.0,37.35],[-9.9,37.6]];for(let i=0;i<n;i++){hero(F,(i+.5)*q);pane(F,op((i+.5)*q,q,H2+.5,35.2),0,4,FR)}set(MAT.PLAIN,FR);hero(F);box(F,0,L,H2,H2+.5,-.1,.03,'ft');box(F,0,L,35.1,35.3,-.05,.06,'ftb');
    for(let j=0;j<pr.length-1;j++){const[d0,y0]=pr[j],[d1,y1]=pr[j+1],l=Math.hypot(d1-d0,y1-y0);set(MAT.PLAIN,j<1?[120,132,138]:[176,182,184]);B.q(F,[0,y0,d0],[L,y0,d0],[L,y1,d1],[0,y1,d1],[0,(d0-d1)/l,(y1-y0)/l],'t')}
    if(!low)fine(F,L/2,()=>{set(MAT.PLAIN,FR);for(let i=0;i<=n*2;i++){const s=i*q/2;if(i%2<1)box(F,s-.05,s+.05,H2,35.2,-.04,.07,'flr');for(let j=0;j<3;j++){const[d0,y0]=pr[j],[d1,y1]=pr[j+1];B.q(F,[s-.035,y0+.04,d0+.03],[s+.035,y0+.04,d0+.03],[s+.035,y1+.05,d1+.02],[s-.035,y1+.05,d1+.02],[0,.7,.7])}}});
    for(const[u,v]of[[P(z,-3.6),P(z,DM)],[P(a,DM),P(a,-3.6)]]){const G=fr(u,v);hero(G);pane(G,op(G.L/2,G.L,H2+.1,36.9),0,4,FR)}}
  // ---- Piccadilly Place: the low side of the pavilion, then the end of the tall range with a second, broader gable
  const W=fr(W0,A,18.4,52),WL=W.L,gW=Math.min(GH(...W.at(3,.6)),GH(...W.at(WL-3,.6))),WC=[22.5,27.0,31.75],GA=10.6,GZ=21.35,GC=(GA+GZ)/2;
  {const top=HC-.2,ys=[[37.62,39.05,1.12],[40.35,41.35,1.0]],o=[];for(const c of[2.6,6.9,...WC])for(const[a,b,w]of ys)o.push(op(c,w,a,b));for(const c of[2.6,6.9,22.5,27])o.push(op(c,1.2,32.2,34.9));for(const c of[2.6,6.9,GC-2.9,GC,GC+2.9,...WC])o.push(op(c,1.2,H1+.1,29.5));
    const gw=[-3.2,-1.05,1.05,3.2].map(v=>GC+v),go=[];for(const c of gw)for(const y of[32.2,35.6,38.8,42.0,44.9])go.push(op(c,.95,y,y+1.45));for(const c of gw.slice(0,3).concat(gw[3]))go.push(op(c,.9,47.7,49.0));for(const c of gw.slice(1,3))go.push(op(c,.85,50.0,51.0));
    const hw=op(WC[2],1.5,H2+.12,H2+5.3,.22,{seg:1,n:low?2:6});hero(W);
    bake(true,()=>{sm();wall(W,0,GA,H1,top,[...o]);wall(W,GA,GZ,H1,46.9,[...o,...go]);wall(W,GZ,WL,H1,top,[...o,hw]);
      const n=low?8:16,hx=(GZ-GA)/2,X=[];for(let i=0;i<=n;i++){const t=PI*i/n;X.push([GC+cos(t)*hx,46.9+5.9*sin(t)**.85])}for(let i=0;i<n;i++){const a=X[i+1],b=X[i],r=go.filter(p=>p.y1>46.9);/* strips of the curved head */void r}
      slabHoles(W,X,go.filter(p=>p.y0>46.9));st();for(let i=0;i<n;i++){const a=X[i],b=X[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nn=[(b[1]-a[1])/l,-(b[0]-a[0])/l,0];for(const[r0,d0,r1,d1]of[[-.45,.02,-.3,.2],[-.3,.2,-.05,.34],[-.05,.34,.05,-.8]])B.q(W,[a[0]+nn[0]*r0,a[1]+nn[1]*r0,d0],[b[0]+nn[0]*r0,b[1]+nn[1]*r0,d0],[b[0]+nn[0]*r1,b[1]+nn[1]*r1,d1],[a[0]+nn[0]*r1,a[1]+nn[1]*r1,d1],d1<0?nn:[0,0,1])}});
    for(const p of[...o,...go]){hero(W,(p.a+p.z)/2);if(low){cas(W,p,.02);continue}sm();jamb(W,p,-.22,0);cas(W,p,-.22);fine(W,p.a,()=>{sm();B.box(W,p.a-.2,p.z+.2,p.y0-.14,p.y0,0,.16,'flrtb');if(p.z-p.a>1.05&&p.y0>35){const t=.14;B.box(W,p.a-t,p.a,p.y0,p.y1+t,0,.05,'fl');B.box(W,p.z,p.z+t,p.y0,p.y1+t,0,.05,'fr');B.box(W,p.a,p.z,p.y1,p.y1+t,0,.05,'fb')}})}
    hoodWin(W,WC[2],H2,{bal:0});
    // ground storey of the side: arches like the front's near the corner, then plain
    const LA=[[GC,2.0],[GC+6.1,2.0],[WL-4.1,2.2]].map(v=>v);arches(W,LA,GC-3.2,WL,Math.min(gW,g0));LA.forEach(([c,r],i)=>fill(W,c,r,GH(...W.at(c,.5)),{n:4,c:BLACK}));bake(true,()=>{st(1,MAT.RUSTIC);wall(W,0,GC-3.2,gW-.5,H1,[op(2.4,2.2,gW,22.6),op(6.4,1.4,gW,22.4)])});set(MAT.PLAIN,[52,54,54]);for(const p of[op(2.4,2.2,gW,22.6),op(6.4,1.4,gW,22.4)])back(W,p,-.2,.6);
    bake(true,()=>{st();mld(W,0,WL,STR,{m0:E,m1:1});mld(W,0,WL,[[0,H1-.26],[.1,H1-.22],[.1,H1-.1],[.2,H1-.04],[.2,H1],[0,H1+.01]],{m0:E,m1:1});for(const[a,z]of[[0,GA],[GZ,WL-2.35]])mld(W,a,z,[[0,top-.3],[.08,top-.26],[.1,top-.14],[.3,top-.08],[.34,top+.06],[-.4,top+.1]])});
    crs(W,GC+3.9,WL,H1,H2-.36,0,{p:.43,m1:1});
    // the corner pier and its cornice, round the side
    bake(true,()=>{st(1,low?MAT.RUSTIC:MAT.ASHLAR);box(W,WL-1.78,WL,H2,HC-.7,-.2,.12,'fl')});st();box(W,WL-1.83,WL+.05,H2,H2+1.2,0,.19,'flt');crs(W,WL-1.78,WL,H2+1.2,HC-1.4,.12,{p:.382,m1:1});bake(true,()=>{st();mld(W,WL-2.2,WL,CORP(.12,HC),{m0:1,m1:1,tol:.09})});consoles(W,WL-2.2,WL+.1,.12,HC)}
  function slabHoles(F,X,ops){ // head of the gable over its windows: columns between upright cuts
    const fy=x=>{for(let i=0;i<X.length-1;i++){const[a,y]=X[i+1],[b,z]=X[i];if(x>=a-1e-6&&x<=b+1e-6)return y+(z-y)*(x-a)/Math.max(1e-6,b-a)}return X[0][1]},cs=[...new Set([...X.map(p=>p[0]),...ops.flatMap(p=>[p.a,p.z])])].sort((a,b)=>a-b);for(let i=0;i<cs.length-1;i++){const a=cs[i],b=cs[i+1];if(b-a<.005)continue;let y=46.9;for(const p of ops.filter(p=>p.a<a+.005&&p.z>b-.005).sort((p,q)=>p.y0-q.y0)){B.panel(F,a,b,y,p.y0,0);y=p.y1}B.q(F,[a,y,0],[b,y,0],[b,Math.max(y,fy(b)),0],[a,Math.max(y,fy(a)),0],[0,0,1])}}
  // ---- roofs. The pavilion's: a slated curve following its gable, down to the eaves on Piccadilly Place
  {const X=[[.35,HC-.08],[1.9,44.6],[2.9,47.9],...[-.62,-.3,0,.3,.62].map(t=>[MID+sin(t)*AR*.97,AY+cos(t)*AR*.97]),[11.8,47.9],[12.8,44.6],[14.3,HC]];set(MAT.SLATE,SLATE);hero(S,MID);bake(true,()=>{for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);B.q(S,[...a,-.85],[...b,-.85],[...b,DM-.6],[...a,DM-.6],[-(b[1]-a[1])/l,(b[0]-a[0])/l,0],'t')}
      for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1];sm(.9);B.q(S,[a[0],HC-.1,-.88],[b[0],HC-.1,-.88],[...b,-.88],[...a,-.88],[0,0,-1])}})}
  const dormer=(F,c,y,d,o={})=>{const w=o.w||.62,t=o.h||1.35,bk=d-(o.b||2.4);hero(F,c);sm();bake(true,()=>{box(F,c-w-.2,c+w+.2,y,y+t+.1,bk,d,'flr')});cas(F,op(c,w*2,y+.15,y+t),d+.02);sm();box(F,c-w-.32,c+w+.32,y+t+.05,y+t+.2,bk,d+.14,'flrb');const Y=y+t+.2;if(o.flat){set(MAT.LEAD,LEADC);box(F,c-w-.32,c+w+.32,Y,Y+.04,bk,d+.14,'t');return}slab(F,[[c-w-.32,Y],[c+w+.32,Y],[c,Y+.5]],d-.1,d+.06);set(MAT.LEAD,LEADC);for(const e of[-1,1])B.q(F,[c+e*(w+.36),Y-.02,d+.16],[c,Y+.54,d+.16],[c,Y+.54,bk],[c+e*(w+.36),Y-.02,bk],[e*.55,.83,0],'t')};
  for(const c of WC)dormer(W,c,HC+.45,c>30?-1.2:-.55,{b:2.6,h:1.5,w:.7});
  // the tall range: slated mansard, dormers, chimneys
  {const a=.55,z=58.6,y=HR+.05,N=fr(P(72.9,DB),P(0,DB));hero(N);bake(true,()=>{sm(.92);B.panel(N,0,N.L,41,HR-.4,0);st();mld(N,0,N.L,[[0,HR-.4],[.35,HR-.3],[.4,HR],[-.4,HR+.05]]);
      const X=[[DM-.35,y],[DM-1.9,51.3],[DM-3.6,52.5],[DB+3.6,52.5],[DB+1.9,51.3],[DB+.35,y]];X.slice(0,-1).forEach((u,i)=>{const v=X[i+1],l=Math.hypot(v[0]-u[0],v[1]-u[1]);set(i===2?MAT.LEAD:MAT.SLATE,i===2?LEADC:SLATE);B.q(S,[a,u[1],u[0]],[z,u[1],u[0]],[z,v[1],v[0]],[a,v[1],v[0]],[0,(u[0]-v[0])/l,(v[1]-u[1])/l],'t')})});
    // the cheek of the range where it stands over the lower roof by Piccadilly Place
    const G=fr(P(-.0,DM),P(WE-6.6,DM));hero(G);bake(true,()=>{sm();B.panel(G,0,G.L,HC-1,HR-.4,0);st();mld(G,0,G.L,[[0,HR-1.35],[.1,HR-1.3],[.14,HR-1.1],[.55,HR-1.05],[.55,HR-.85],[.68,HR-.66],[-.3,HR-.6]],{m0:1,m1:E});sm();B.panel(G,0,G.L,HR-.62,HR,-.3)});
    const CF=fr(P(0,DM-.9),P(58,DM-.9));for(const c of[12.3,16.9,21.5,26.2,30.8,35.5,40.1,44.8,49.4,54.1])dormer(CF,c,HR+.1,0,{w:.82,h:1.75,b:1.8});
    const BF=fr(P(58,DB+.9),P(0,DB+.9));if(!low)for(let c=4;c<56;c+=5.2)dormer(BF,c,HR+.1,0,{w:.68,h:1.5,b:1.8,flat:1})}
  const stack=(s,d,w,t,y0,y1,c=STONE,m=MAT.ASHLAR,pots=3)=>{const R=[P(s-w,d+t),P(s+w,d+t),P(s+w,d-t),P(s-w,d-t)];for(let i=0;i<4;i++){const F=fr(R[i],R[(i+1)%4]);hero(F);bake(true,()=>{set(m,c);B.panel(F,0,F.L,y0,y1-.5);st();B.mould(F,0,F.L,low?[[0,y1-.6],[.26,y1-.3],[.26,y1],[-.2,y1+.02]]:[[0,y1-1.1],[.07,y1-1.05],[.07,y1-.95],[0,y1-.9],[0,y1-.55],[.12,y1-.45],[.28,y1-.34],[.3,y1-.1],[.22,y1],[-.2,y1+.03]],{m0:1,m1:1})})}st(.8);poly(R,y1+.02,1);if(!low)for(let i=0;i<pots;i++){const q=P(s+(w>t?(i-(pots-1)/2)*w*1.5/pots:0),d+(w>t?0:(i-(pots-1)/2)*t*1.5/pots));set(MAT.PLAIN,[168,110,78]);B.sel(...q,'hi');B.lathe(q[0],q[1],[[.16,y1],[.13,y1+.7],[.17,y1+.75],[.17,y1+.85],[.1,y1+.85]],7)}};
  stack(1.9,DM-3.2,.75,.9,46,53.6);stack(33,DM-5.2,1.2,.6,52,55.2);stack(47,DM-5.2,1.2,.6,52,55.2);stack(17.5,DM-5.2,1.2,.6,52,55.2);
  // the brick stack on the far party wall, with the flank below it
  {const F=fr(P(LT,-1.2),P(LT,-10.9));hero(F);bake(true,()=>{set(MAT.BRICK,TAN);B.panel(F,0,F.L,35,42.6,0);sm(.9);B.panel(fr(P(LT,.2),P(LT,-1.2)),0,1.4,35,HC,0)});{const R=[P(56.95,-1.6),P(LT+.12,-1.6),P(LT+.12,-5.6),P(56.95,-5.6)];for(let i=0;i<4;i++){const G=fr(R[i],R[(i+1)%4]);hero(G);bake(true,()=>{set(MAT.BRICK,[150,122,86]);B.panel(G,0,G.L,41.5,46.7);for(const[u,v,d]of[[46.1,46.25,.05],[46.45,46.7,.06],[46.7,46.95,.12],[46.95,47.15,.05]])B.box(G,-d,G.L+d,u,v,-.1,d,'ftb')})}set(MAT.PLAIN,[150,132,112]);poly(R,47.14,1);if(!low)for(let i=0;i<5;i++){const q=P(57.2,-2+-.8*i);set(MAT.PLAIN,[168,110,78]);B.sel(...q,'hi');B.lathe(q[0],q[1],[[.14,47.1],[.12,47.7],[.15,47.78],[.08,47.8]],7)}}}
  // roofs of the wings, and everything lower at the back
  roofy([P(PAV-.5,-1.2),P(WE,-1.2),P(WE,DM),P(PAV-.5,DM)],HC);roofy([P(EW,-1.2),P(LT,-1.2),P(LT,-10.9),P(LT,DM),P(EW,DM)],HC);
  {const q=[P(0,DB),P(72.9,DB),N1,...OUT.slice(5)];roofy(q,42.3,MAT.LEAD,[128,130,128]);const X=OUT.slice(4);X.slice(0,-1).forEach((p,i)=>{const F=fr(p,X[i+1]);hero(F);bake(true,()=>{sm(.9);B.panel(F,0,F.L,38,42.9,0)})})
    const F=fr(W0,P(0,DB));hero(F);bake(true,()=>{set(MAT.SLATE,SLATE);B.q(F,[0,HC-.12,-.3],[GA,HC-.12,-.3],[GA,45,-2.6],[0,45,-2.6],[0,.6,.8],'t')});for(const c of[2.6,6.9])dormer(F,c,HC-.1,-.3,{b:2.2});roofy([F.at(0,-2.6),F.at(GA,-2.6),F.at(GA,-10),F.at(0,-10)].map(v=>[v[0],v[1]]),45)}
  // ================================================================ the Air Street end
  {const N=fr(N0,N1,18.4,49),L=N.L,g=Math.min(GH(...N.at(0,.6)),GH(...N.at(L,.6))),c=[1.9,4.9,7.9,10.9],o=[];for(const s of c)for(const[y,h,w]of[[H1+.15,2.3,1.15],[31.6,2.6,1.2],[35.4,2.2,1.15],[38.7,1.8,1.1],[42.4,1.8,1.05],[45.2,1.5,1.0]])o.push(op(s,w,y,y+h));hero(N);
    bake(true,()=>{sm();wall(N,0,L,H1,HR-.5,o);st();mld(N,0,L,STR);mld(N,0,L,[[0,H1-.26],[.1,H1-.22],[.2,H1-.04],[.2,H1],[0,H1+.01]]);mld(N,0,L,[[0,HC-.9],[.12,HC-.8],[.2,HC-.5],[.6,HC-.4],[.6,HC-.2],[.7,HC],[0,HC+.05]]);mld(N,0,L,[[0,HR-.6],[.14,HR-.4],[.5,HR-.34],[.6,HR],[-.3,HR+.05]])});
    for(const p of o){if(low){cas(N,p,.02);continue}sm();jamb(N,p,-.22,0);cas(N,p,-.22);fine(N,p.a,()=>{sm();B.box(N,p.a-.2,p.z+.2,p.y0-.14,p.y0,0,.16,'flrtb')})}crs(N,0,L,H1,H1+.1,0);
    const LA=[[L*.25,2.1],[L*.75,2.1]];arches(N,LA,0,L,g);LA.forEach(([c,r])=>fill(N,c,r,g+.1,{n:4,c:BLACK}));
    // its roof runs north and south, and shows a brick gable over the lower house in front
    const a=58.3,z=71.6,m=63.9,d0=-10.9,G=fr(P(LT,d0),P(72.05,d0)),y=HR-.2;hero(G);bake(true,()=>{set(MAT.BRICK,TAN);B.panel(G,0,G.L,37,y,0);const X=v=>v-LT;slab(G,[[X(a),y],[X(z),y],[X(m+1.3),53.2],[X(m-.6),53.2]],-.35,0);
      set(MAT.SLATE,SLATE);for(const[u,v,e]of[[a,m-.6,-1],[z,m+1.3,1]]){const l=Math.hypot(v-u,5);B.q(S,[u,y,d0-.2],[v,53.2,d0-.2],[v,53.2,DB],[u,y,DB],[e*5/l,Math.abs(v-u)/l,0],'t')}set(MAT.LEAD,LEADC);B.q(S,[m-.6,53.2,d0-.2],[m+1.3,53.2,d0-.2],[m+1.3,53.2,DB],[m-.6,53.2,DB],[0,1,0],'t');sm(.9);B.panel(fr(P(LT,DM),P(LT,d0)),0,2.6,HC-.5,HR,0)});
    {const q=fr(P(72.5,DB),P(57,DB));set(MAT.BRICK,TAN);hero(q);slab(q,[[.9,y],[14.2,y],[9.2,53.2],[7.3,53.2]],-.2,0)}
    stack(69.7,-11.7,1.45,.75,47.5,53.9,[196,193,184],MAT.STUCCO,5)}
  // ---- the arch over Air Street, seen from Piccadilly: a rusticated arch, a screen of two columns, and the blind lunette above them
  {const a=[-935.25,-12.5],z=[-927.95,-11.94],F=fr(a,z,18.4,50),L=F.L,c=L*.45,g=GH(...F.at(c,.5)),r=2.75,sp=22.35,dep=.9;hero(F);const O=op(c,2*r,g-.3,sp+r,r);
    bake(true,()=>{st();wall(F,0,L,g-.5,27.6,[O]);jamb(F,O,-dep,0,{sill:0});sm(.95);wall(F,0,L,27.6,49.3,[op(L/2,L-1.3,28.2,37.0),op(c-1.45,.72,39.95,41.6),op(c,1.5,39.95,41.6),op(c+1.45,.72,39.95,41.6),op(.45,.28,39.95,41.5),op(L-.55,.28,39.95,41.5)]);jamb(F,op(L/2,L-1.3,28.2,37.0),-1.5,0);sm(.9);{const Z=-8.2;for(const[s,e]of[[.65,1],[L-.65,-1]])B.q(F,[s,28.2,-1.5],[s,28.2,Z],[s,37.3,Z],[s,37.3,-1.5],[e,0,0],'s',[.7,.6,.45,.6]);B.q(F,[0,37.3,-1.5],[L,37.3,-1.5],[L,37.3,Z],[0,37.3,Z],[0,-1,0],'t',[.5,.5,.5,.5]);B.q(F,[0,28.15,-1.0],[L,28.15,-1.0],[L,28.15,Z],[0,28.15,Z],[0,1,0],'t')}
      st();mld(F,0,L,[[0,27.3],[.12,27.38],[.12,27.55],[.26,27.64],[.26,27.8],[0,27.86]]);mld(F,0,L,[[0,37],[.05,37.05],[.05,37.6],[.12,37.66],[.12,38.5],[.3,38.66],[.34,38.85],[.72,38.9],[.72,39.14],[.86,39.36],[0,39.46]]);mld(F,0,L,[[0,42.5],[.1,42.54],[.1,42.66],[0,42.7]]);mld(F,0,L,[[0,48.9],[.16,49.0],[.3,49.3],[.4,49.34],[.4,49.5],[-1.2,49.56]])});
    set(MAT.PLAIN,[52,56,60]);for(const p of[op(c-1.45,.72,39.95,41.6),op(c,1.5,39.95,41.6),op(c+1.45,.72,39.95,41.6),op(.45,.28,39.95,41.5),op(L-.55,.28,39.95,41.5)]){if(!low){st();jamb(F,p,-.2,0)}cas(F,p,low?.02:-.2)}
    for(const e of[-1,1]){st();hero(F,c);if(low)column(B,F,L/2+e*(L/2-1.55),-.7,.42,28.6,37,{seg:8});else{ionic(B,F,L/2+e*(L/2-1.55),-.7,.42,28.6,37,{cap:.6});B.bake=false}}
    fine(F,c,()=>{st(.97);const X=L*.46;arc(F,X,43.6,[[3.2,0],[3.2,-.01],[3.34,.1],[3.5,.14],[3.56,0]],20,0,PI,1.12);arc(F,X,44.6,[[.7,-.02],[.7,.1],[.84,.14],[.9,0]],16,0,2*PI);for(const e of[-1,1]){for(let k=0;k<6;k++)lump(B,F,X+e*(.5+.33*k),45.75-.42*sin(PI*k/5)+.0,.16,.11,.12,0,0);for(let k=0;k<7;k++)lump(B,F,X+e*2.25,45.6-k*.24,.1,.14,.1,0,1)}});
    cas(F,op(L*.46,1.38,43.91,45.29,.69),.02);
    // the wedges of the arch
    if(!low){const M=15;for(let k=0;k<M;k++){const t0=PI*k/M+.008,t1=PI*(k+1)/M-.008,Q=(t,R)=>[c+cos(t)*R,sp+sin(t)*R];const R=Math.min(27.2,9);slab(F,[Q(t0,r),...[t0,t1].map(t=>{const u=Math.min(4.6/Math.max(.05,sin(t)),(cos(t)>0?L-c:c)/Math.max(.05,Math.abs(cos(t))),4.9);return Q(t,u)}),Q(t1,r)],0,k===7?.3:k%2?.12:.06)}crs(F,0,c-r,g-.2,sp,0,{p:.5,x:.1,m1:1});crs(F,c+r,L,g-.2,sp,0,{p:.5,x:.1,m0:1})}
    const q=[a,z,[-931.6,-3.4],[-938.4,-4]];roofy(q,49.5);const R=fr([-931.9,-4.6],[-938.3,-5.2]);hero(R);bake(true,()=>{sm(.9);B.panel(R,0,R.L,41.6,49.5,0)})}
  // ---- the other side of Air Street, from the bridge down to Piccadilly (the flank of the corner block, in step with its Piccadilly front)
  {const F=fr([-931.31,-3.17],[-918.92,-34.41],17.4,47),L=F.L,s0=8.9,g=GH(...F.at(20,.6)),C=L-4.8,top=39.75,ST=[204,198,186],s1=(m=MAT.ASHLAR,k=1)=>set(m,ST.map(v=>v*k)),X=[10.9,13.9,16.9,19.9,22.5],rw=[[29.95,32.75],[34.1,36.3],[37.45,39.05]],o=X.flatMap(c=>rw.map(([a,b])=>op(c,1.3,a,b))),T=op(C,2.2,29.55,36.1,.6),T2=op(C,2.2,37.72,39.38);hero(F,20);
    const shops=[[9.4,14.9],[15.7,21.2]],O=op(C,4.6,g-.3,27.5,2.3),dr=op(22.75,1.5,g-.3,g+3);
    bake(true,()=>{s1(low?MAT.RUSTIC:MAT.ASHLAR);wall(F,0,L,g-.5,29,[...shops.map(([a,z])=>op((a+z)/2,z-a,g-.3,28.2)),O,dr]);s1();wall(F,0,L,29.3,top,[...o,T,T2]);jamb(F,O,-.8,0,{sill:0});jamb(F,T,-.4,0);for(const[a,z]of shops)jamb(F,op((a+z)/2,z-a,g-.3,28.2),-.5,0,{sill:0});
      const m={m0:E,m1:-1};mld(F,0,L,[[0,28.86],[.10,28.9],[.10,29.02],[.24,29.08],[.28,29.2],[.28,29.28],[0,29.36]],{m1:1});mld(F,0,L,[[0,39.7],[.1,39.76],[.1,40.1],[.2,40.2],[.24,40.5],[.95,40.6],[.95,40.9],[1.05,41.1],[1.15,41.45],[-.9,41.55]],{m1:1,tol:.05});
      set(MAT.SLATE,SLATE);mld(F,0,L,[[-.85,41.5],[-3.55,46.2]],{m1:1});s1(MAT.STUCCO,.9);void m});
    for(const p of o){if(low){cas(F,p,.02);continue}s1();jamb(F,p,-.28,0);cas(F,p,-.28);fine(F,p.a,()=>{s1();B.box(F,p.a-.2,p.z+.2,p.y0-.16,p.y0,0,.16,'flrtb');slab(F,[[(p.a+p.z)/2-.14,p.y1],[(p.a+p.z)/2+.14,p.y1],[(p.a+p.z)/2+.22,p.y1+.4],[(p.a+p.z)/2-.22,p.y1+.4]],0,.12)})}
    hero(F,C);s1();if(!low)jamb(F,T2,-.3,0);cas(F,T,-.38,1);cas(F,T2,low?.02:-.3,1);fill(F,C,2.3,g,{n:4,c:DARK,sp:25.2});for(const[a,z]of shops){hero(F,(a+z)/2);const c=(a+z)/2;set(MAT.PLAIN,DARK);box(F,a,z,g-.3,g+.5,-.5,-.38,'ft');box(F,a,z,25.1,26.1,-.5,-.3,'ftb');pane(F,op(c,z-a,g+.5,25.1),-.46,4,DARK);pane(F,op(c,z-a,26.1,28.2),-.46,4,DARK);for(let k=1;k<4;k++)box(F,a+(z-a)*k/4-.05,a+(z-a)*k/4+.05,g,28.2,-.46,-.36,'flr')}
    set(MAT.PLAIN,DARK);back(F,dr,-.25,.6);s1();jamb(F,dr,-.25,0);
    box(F,L-.04,L+.012,g-.3,28.84,-.06,.01,'fr');box(F,L-.04,L+.012,29.36,39.7,-.06,.01,'fr');
    // paving runs into the recesses
    set(MAT.YORK,[168,162,150]);for(const[a,z,d]of[[C-2.3,C+2.3,-.85],[9.4,14.9,-.5],[15.7,21.2,-.5],[22,23.5,-.3]]){const y=s=>GH(...F.at(s,.4).slice(0,2))+.015;hero(F,(a+z)/2);B.q(F,[a,y(a),.05],[z,y(z),.05],[z,y(z),d],[a,y(a),d],[0,1,0],'t')}s1();
    // hood and bowed iron balcony of the tall window
    bake(true,()=>arc(F,C,34.55,[[2.35,.04],[2.4,.3],[2.5,.34],[2.62,.62],[2.72,.66],[2.76,0]],low?4:12,PI/2-.72,PI/2+.72));box(F,C-1.9,C+1.9,29.3,29.55,0,.95,'flrtb');for(const e of[-1,1]){box(F,C+e*1.38-.2,C+e*1.38+.2,29.5,35.6,0,.14,'flr');box(F,C+e*1.38-.18,C+e*1.38+.18,35.5,36.3,0,.5,'flrb');box(F,C+e*1.1-.2,C+e*1.1+.2,28.5,29.3,0,.7,'flrb')}grille(F,C-1.85,C+1.85,29.55,.95,.88);s1();
    if(!low){crs(F,L-2.1,L,29.4,39.6,0,{p:.56,x:.075,m1:1});crs(F,C-3.0,C-2.0,29.4,39.6,0,{p:.56,x:.075});crs(F,C+2.35,L,g-.1,28.8,0,{p:.56,x:.09,m1:1});crs(F,23.6,C-2.35,g-.1,28.8,0,{p:.56,x:.09});crs(F,s0,9.35,g-.1,28.8,0,{p:.56,x:.09});crs(F,14.95,15.65,g-.1,28.8,0,{p:.56,x:.09});crs(F,21.25,21.95,g-.1,28.8,0,{p:.56,x:.09});
      fine(F,C,()=>{const M=13;s1();for(let k=0;k<M;k++){const t0=PI*k/M+.008,t1=PI*(k+1)/M-.008,r=2.3,Q=(t,R)=>[C+cos(t)*R,25.2+sin(t)*R],f=t=>Q(t,Math.min(3.55/Math.max(.05,sin(t)),3.3));slab(F,[Q(t0,r),f(t0),f(t1),Q(t1,r)],0,k===6?.3:k%2?.14:.09)}});
      consoles(F,0,L,.1,41.1,.7)}
    post([-931.31,-3.17],[-918.92,-34.41])}
  // ================================================================ street fittings of the hotel
  for(const[a,z]of[[44.7,49.6],[50.6,56.1]]){hero(S,(a+z)/2);set(MAT.PLAIN,BLACK);box(S,a,z,23.0,23.55,.1,2.7,'flr');set(MAT.PLAIN,[14,14,15]);box(S,a,z,23.02,23.03,.1,2.7,'b');const c=(a+z)/2;for(const[u,y,d,v,w,e]of[[0,23.55,2.7,.12,23.85,2.45],[.12,23.85,2.45,.5,24.05,1.7],[.5,24.05,1.7,.6,24.1,.1]]){B.q(S,[a+u,y,d],[z-u,y,d],[z-v,w,e],[a+v,w,e],[0,d-e,w-y].map(k=>k/Math.hypot(d-e,w-y)),'t');for(const[x,g]of[[a,1],[z,-1]])B.q(S,[x+g*u,y,d],[x+g*u,y,.1],[x+g*v,w,.1],[x+g*v,w,e],[-g*.9,.43,0],'s')}
    if(!low){const q=ctx.txt('DILLY','sans');if(q)sign(B,S,c-.62,c+.62,23.14,23.42,2.715,q,[222,214,190])}for(const e of[a+.1,z-.1])for(const d of[2.55]){const p=P(e,d);set(MAT.PLAIN,[238,236,226]);B.emis=90;B.lathe(p[0],p[1],[[0,23.6],[.13,23.65],[.19,23.8],[.13,23.96],[0,24.0]],low?6:8);B.emis=0;ctx.glow.push([p[0],p[1],23.8,.5])}}
  for(const s of[44.05,55.85]){fine(S,s,()=>{set(MAT.PLAIN,[222,216,202]);box(S,s-.55,s+.55,20.5,21.25,.17,.24,'flrtb');const q=ctx.txt('THE DILLY','serif');if(q)sign(B,S,s-.4,s+.4,20.76,21.0,.25,q,[40,38,34])})}
  for(let i=2;i<9;i++){const s=ARCH[i][0]+2.98;if(s<56)ctx.glow.push([...P(s,.5),28.9,.45])}
  // walkers keep out
  post(A,B0);post(W0,A);post(N0,N1);
}
