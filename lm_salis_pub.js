// The ground floor of the Salisbury: the painted timber front with gilt capitals and fascias, etched and brilliant-cut glass, the bar behind it, the winged boys
// over the corner door, lanterns, baskets, boards and the clock. Beside it the white stone front of the locksmiths in the foot of the gabled half.
import{MAT}from'./builder.js?v=bfe8897f';
import{sign}from'./facade.js?v=bfe8897f';
import{etch,cut,strip}from'./lm_salis_glass.js?v=bfe8897f';
const PI=Math.PI,cos=Math.cos,sin=Math.sin;
const GR=[17,38,35],GR2=[11,27,25],GI=[168,126,58],GP=[124,103,70],GD=[78,62,38],TB=[84,53,35],TD=[62,34,20],CR=[226,214,180],BK=[20,21,23],BZ=[96,66,38];
export function pub(X){const{K,B,ctx,low,F,e,E,C,S,LE,LC,LS,brick,tc,pl,Z0,rod,stem,IR,nub}=X,{set,bake,fr,at,fine,mld,run,slab,wall,jamb,back,ring,disc,box,arc,poly,op,lump}=K;
  const gr=(c=GR)=>pl(c),gilt=(c=GI)=>pl(c,12),tim=(c=TB)=>pl(c),glow=(f,c=[255,206,128],v=200)=>{pl(c,6);B.emis=v;f();B.emis=0;B.flag=0};
  const P3=(G,s,d,h)=>{const p=G.at(s,d);return[p[0],p[1],h]},FL=18.97,ZF=22.34,ZC=22.84;
  const word=(G,t,f,c,y,h,d,col,w=2*Math.min(c,G.L-c)-.05)=>{const q=ctx.txt?.(t,f);if(!q)return;const r=q.w/64*h*1.0,k=Math.min(1,w/r);sign(B,G,c-r*k/2,c+r*k/2,y-h*k*.5,y+h*k*.5,d,q,col)};
  const glass=(G,a,z,y0,y1,d)=>{const M=B.M;pl([150,178,172],13);B.M=B.mesh('clear');B.panel(G,a,z,y0,y1,d);B.M=M;B.flag=0};
  const sky=G=>Object.create(G,{R:{value:null,writable:true}});
  let sd=17;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  // ---- the front itself. The corner stands back 20 cm and the cornice swells over it
  const GC=fr(E(12.1),S(.3),Z0,23),LG=GC.L,CX=LG/2+.03,DW=.8;
  const top=[E(5.36),E(11.35),C(.03,.38),C(2.6,.46),S(.95),S(LS)];
  const bays={e:[[5.42,6.2,0],[7.2,9.3,1],[9.85,11.56,2]],s:[[.78,2.66,2],[3.2,5.2,1],[6.18,9.0,3]]};
  const IN=.24,SB=20.0,HD=22.06;
  bake(true,()=>{for(const[G,o,L,a,z]of[[F.e,e,bays.e,5.36,12.1],[F.s,s=>s,bays.s,.3,LS]]){at(G,o((a+z)/2));gr();wall(G,o(a),o(z),Z0,ZC,L.map(([p,q,k])=>({a:o(p),z:o(q),y0:k===1?FL:SB,y1:HD,r:0})));for(const[p,q,k]of L){gr(GR2);jamb(G,{a:o(p),z:o(q),y0:k===1?FL:SB,y1:HD,r:0},0,-IN,{sill:k===1?0:1})}}
    at(GC,CX);gr();const dr=op(CX,DW*2,FL,21.78,.3);wall(GC,0,LG,Z0,22.3,[dr]);jamb(GC,dr,0,-.34,{sill:0});
    gr();run(top,[[0,ZC-.06],[.05,ZC-.04],[.05,ZC+.02],[.1,ZC+.08],[.22,ZC+.14],[.28,ZC+.17],[.3,ZC+.27],[.34,ZC+.33],[.34,ZC+.38],[0,ZC+.42]],{sel:'hero',tol:.04});
    set(MAT.LEAD,X.LEAD);poly([E(5.36,-.02),E(11.3,-.02),E(LE,-.3),C(LC,-.3),S(.9,-.02),S(LS,-.02),S(LS,.02),S(.95,.02),C(2.6,.5),C(.03,.42),E(11.35,.02),E(5.36,.02)],ZC+.41)});
  // swelling sides under the cornice, from the piers out to the brackets
  const lo=[E(11.35),E(12.1),C(.28,-.215),C(.28,.02)],W3=(p,h)=>[p[0],p[1],h];
  const face=(P,n)=>{const id=P.map(p=>B.v(p[0],p[1],p[2],...n,p[0]+p[1],p[2],1/2048,1/2048,.8));for(let i=1;i+1<P.length;i++)B.tri(id[0],id[i],id[i+1])};
  const nrm=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;return n.map(q=>q/l)};
  const sheet=(P,out)=>{let n=nrm(P[0],P[1],P[2]);if(n[0]*out[0]+n[1]*out[1]+n[2]*out[2]<0)n=n.map(q=>-q);face(P,n)};
  at(GC,CX);gr(GR2);{const o1=[.9,.3,-.4],o2=[-.2,1,-.4];sheet([W3(E(11.35),22.3),W3(E(12.1),22.3),W3(C(.03,.38),ZC),W3(E(11.35),ZC)],o1);sheet([W3(E(12.1),22.3),W3(C(.3,-.2),22.3),W3(C(.03,.38),ZC)],o1);
    sheet([W3(S(.95),22.3),W3(S(.3),22.3),W3(C(2.6,.46),ZC),W3(S(.95),ZC)],o2);sheet([W3(S(.3),22.3),W3(C(2.5,-.2),22.3),W3(C(2.6,.46),ZC)],o2)}
  // the ribbed shell that fills the swell over the door
  {const nu=low?10:18,nv=low?3:15,nr=5,x0=.3,x1=2.5,cx=(x0+x1)/2,A=[],f=F.c.at(0,0),cr=t=>low?0:Math.abs(sin(t*nr*PI));
    for(let i=0;i<=nu;i++){const u=i/nu*2-1,x=cx+u*(x1-x0)/2,base=21.72+.58*Math.pow(Math.abs(u),2.2),row=[];for(let j=0;j<=nv;j++){const t=j/nv,rb=cr(t)*.055*Math.min(1,(1-Math.abs(u))*5),a=t*PI/2;row.push([x,base+(ZC-base)*sin(a)-rb*sin(a),-.2+.62*(1-cos(a))+rb*cos(a),t])}A.push(row)}
    gr();const id=A.map(r=>r.map(([x,h,d,t])=>{const p=C(x,d),a=t*PI/2,w=low?0:.75*cos(t*nr*PI)*Math.sign(sin(t*nr*PI)||1)*-1,nd=cos(a)+w*sin(a)*-1,nh=-sin(a)+w*-cos(a),l=Math.hypot(nd,nh);return B.v(p[0],p[1],h,f[4]*nd/l,f[5]*nd/l,nh/l,x,h,1/2048,1/2048,low?.8:.3+.7*cr(t))}));
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){B.tri(id[i][j],id[i+1][j],id[i+1][j+1]);B.tri(id[i][j],id[i+1][j+1],id[i][j+1])}
    // cheeks between the shell and the canted sides
    gr(GR2);for(const[c,q]of[[0,C(.03,.38)],[nu,C(2.6,.46)]])for(let j=0;j<nv;j++){const P=[A[c][j],A[c][j+1]].map(([x,h,d])=>W3(C(x,d),h));sheet([W3(q,ZC),...P],[f[4],f[5],-.5])}}
  // ---- pilasters: fluted or panelled shafts, gilt capitals
  // one acanthus leaf: a grooved tongue that stands off the bell and rolls over at its tip
  const tongue=(G,P,w)=>{const I=P.map(([s,h,d,k],i)=>{const q=w*k,o=[[-q,-.35*q,-.6],[0,0,0],[q,-.35*q,.6]];return o.map(([x,z,m])=>B.fv(G,s+x,h,d+z,m,i===P.length-1?-.3:.15,.78,s+x,h,[.5,.72,.95,1][Math.min(3,i+(i===P.length-1?1:0))]))});for(let i=0;i+1<I.length;i++)for(let j=0;j<2;j++){B.tri(I[i][j],I[i][j+1],I[i+1][j+1]);B.tri(I[i][j],I[i+1][j+1],I[i+1][j])}};
  const cap=(G,a,z,d)=>{const y0=21.76,y1=22.26,c=(a+z)/2,w=z-a;if(low){pl(GP);box(G,a-.03,z+.03,y0,y1,d,d+.07,'flrtb');return}
    pl(GD);box(G,a,z,y0,y1,d,d+.03,'flr');pl(GP);box(G,a-.05,z+.05,y1-.06,y1,d-.02,d+.17,'flrtb');box(G,a-.02,z+.02,y1-.1,y1-.06,d-.02,d+.13,'flrb');box(G,a-.02,z+.02,y0-.02,y0+.035,d-.02,d+.07,'flrtb');const n=Math.max(2,Math.round(w/.21)),q=w/n;
    for(let i=0;i<n;i++){const x=a+q*(i+.5);tongue(G,[[x,y0+.03,d+.04,.6],[x,y0+.16,d+.06,1],[x,y0+.29,d+.11,.8],[x,y0+.27,d+.16,.35]],q*.3);for(const g of[-1,1]){tongue(G,[[x+g*q*.12,y0+.03,d+.03,.5],[x+g*q*.36,y0+.14,d+.05,.8],[x+g*q*.44,y0+.22,d+.09,.2]],q*.2);nub(G,x+g*q*.3,y1-.13,q*.16,.045,.13,d)}}};
  const pil=(G,a,z,d=.07,o={})=>{const c=(a+z)/2,w=z-a;at(G,c);gr();box(G,a,z,Z0,21.78,0,d,'flr');if(o.cap!==0)cap(G,a,z,d);gr();box(G,a-.03,z+.03,Z0,19.28,d-.01,d+.05,'flrt');box(G,a,z,22.24,ZC,0,d,'flr');
    fine(G,c,()=>{const q=.07,y=[19.42,21.6];if(w>.4){gr();for(const[x0,x1,h0,h1]of[[a+q,a+q+.025,...y],[z-q-.025,z-q,...y],[a+q,z-q,y[0],y[0]+.025],[a+q,z-q,y[1]-.025,y[1]]])box(G,x0,x1,h0,h1,d,d+.022,'flrtb');gilt();B.panel(G,a+q+.03,z-q-.03,20.6,20.612,d+.004);B.panel(G,a+q+.03,z-q-.03,20.66,20.672,d+.004)}
      gr();mld(G,a-.04,z+.04,[[d,19.28],[d+.05,19.28],[d+.05,19.31],[d,19.37]])})};
  for(const[a,z]of[[6.24,7.16],[9.34,9.8],[11.6,12.08]])pil(F.e,e(a),e(z));
  for(const[a,z]of[[.32,.74],[2.7,3.16],[5.24,6.14],[9.04,9.5]])pil(F.s,a,z);
  for(const[a,z]of[[.03,CX-DW-.06],[CX+DW+.06,LG-.03]]){pil(GC,a,z);fine(GC,(a+z)/2,()=>{const c=a<1?z-.16:a+.16;pl(GP);box(GC,c-.15,c+.15,21.98,22.05,.05,.72,'flrtb');box(GC,c-.12,c+.12,21.9,21.98,.05,.62,'flrb');for(let j=0;j<5;j++){const t=j/4;box(GC,c-.105,c+.105,21.9-.07*(j+1),21.9-.07*j,.05,.46-.34*Math.sin(t*1.5),'flrb')}tongue(GC,[[c,21.5,.12,.5],[c,21.62,.2,1],[c,21.8,.36,1],[c,21.9,.5,.5]],.09);nub(GC,c,21.5,.06,.07,.1,.08);nub(GC,c,21.41,.035,.05,.07,.08)})}
  // stallrisers with raised panels, sills
  for(const[G,o,L]of[[F.e,e,bays.e],[F.s,s=>s,bays.s]])for(const[p,q,k]of L){if(k===1)continue;const a=o(p),z=o(q);at(G,(a+z)/2);gr();mld(G,a-.03,z+.03,[[0,SB-.12],[.05,SB-.11],[.09,SB-.05],[.09,SB],[-.1,SB+.03]]);const n=Math.max(1,Math.round((z-a)/.7));fine(G,(a+z)/2,()=>{for(let i=0;i<n;i++){const x0=a+(z-a)*i/n+.05,x1=a+(z-a)*(i+1)/n-.05;gr();mld(G,x0,x1,[[0,19.25],[.035,19.25],[.035,19.28],[.012,19.31],[.012,19.69],[.035,19.72],[.035,19.75],[0,19.75]]);gilt();B.panel(G,x0+.06,x1-.06,19.345,19.352,.014);B.panel(G,x0+.06,x1-.06,19.648,19.655,.014)}})}
  // ---- fascia plates: gilt letters on dark gold, tilted to the street, a brass line and lamp bar under them
  const plate=(G,a,z,t)=>{const c=(a+z)/2,y0=22.4,y1=22.83;at(G,c);pl([66,54,30]);const q=[[a,y0,.07],[z,y0,.07],[z,y1,.16],[a,y1,.16]];B.q(G,...q,[0,-.2,.98]);gr(GR2);for(const s of[a,z])B.q(G,[s,y0,0],[s,y0,.07],[s,y1,.16],[s,y1,0],[s===a?-1:1,0,0],'s');
      gilt();if(!low){box(G,a-.03,z+.03,y0-.035,y0,0,.1,'flrb');for(const s of[a-.02,z-.01])B.q(G,[s,y0,.085],[s+.03,y0,.085],[s+.03,y1,.17],[s,y1,.17],[0,-.2,.98])}
      const T=fr(G.at(a,.118).slice(0,2),G.at(z,.118).slice(0,2));word(T,t,'serif',T.L/2,(y0+y1)/2,.36,.004,[40,30,14]);word(T,t,'serif',T.L/2-.008,(y0+y1)/2+.008,.36,.012,[228,184,96]);
      fine(G,c,()=>{gilt();for(const g of[-1,1]){const w=(z-a)/2-.12;for(let i=0;i<3;i++)lump(G,c+g*(w-.07*i),(y0+y1)/2,.045-.008*i,.085-.02*i,.035,.11);}})};
  plate(F.e,e(5.46),e(6.16),'90');plate(F.e,e(7.22),e(9.26),'SALISBURY');plate(F.e,e(9.88),e(11.5),'BUFFET');plate(F.s,.84,1.4,'90');plate(F.s,3.24,5.2,'SALISBURY');plate(F.s,6.2,9.0,'THE SALISBURY');
  // ---- windows: a timber frame with turned and carved columns, an arched middle light, etched glass
  const turned=(G,s,y0,y1,d,r)=>{const p=G.at(s,d),H=y1-y0,v=[[1.5,0],[1.5,.05],[.9,.075],[1.0,.1],[1.45,.18],[1.3,.27],[.8,.32],[1.15,.345],[.8,.37],[.95,.5],[.75,.85],[1.1,.87],[.8,.89],[1.4,.96],[1.5,1]].map(([a,t])=>[a*r,y0+t*H]);tim([92,54,31]);B.lathe(p[0],p[1],low?v.filter((_,i)=>i%5===0||i===14):v,low?5:7);
      if(!low){pl(GP);for(let i=0;i<4;i++)for(const g of[-1,1])nub(G,s+g*r*.55*(i%2?1:.6),y0+H*(.13+.04*i),r*.5,H*.022,r*.55,d+r*.85,g*.7)}};
  const window_=(G,a,z,kind,t)=>{const c=(a+z)/2,d=-.17,gd=d-.015,fw=.06;at(G,c);tim();for(const[x0,x1,h0,h1]of[[a,a+fw,SB,HD],[z-fw,z,SB,HD],[a,z,SB,SB+.07],[a,z,HD-.07,HD]])box(G,x0,x1,h0,h1,d-.07,d+.02,'flrtb');
      const n=kind===0?1:3,wd=z-a-2*fw,M=kind===0?[]:[a+fw+wd*.3,z-fw-wd*.3],lim=[a+fw,...M,z-fw];for(const m of M)turned(G,m,SB+.07,HD-.07,d-.02,.045);
      for(let i=0;i<n;i++){const x0=lim[i]+(i?.045:0),x1=lim[i+1]-(i<n-1?.045:0),m=(x0+x1)/2,w=x1-x0,mid=n===1||i===1,hh=mid?HD-.1:HD-.07;glass(G,x0,x1,SB+.07,HD-.07,gd-.03);
        if(mid){tim();const R=w/2,sp=hh-R;if(!low)arc(G,m,sp,[[R-.045,gd],[R-.045,d+.02],[R,d+.02],[R+.01,gd]],12);const k=low?5:10;for(let j=0;j<k;j++){const u=PI*j/k,v=PI*(j+1)/k,p=[m+R*cos(u),sp+R*sin(u)],q=[m+R*cos(v),sp+R*sin(v)];tim(TD);B.q(G,[q[0],q[1],d-.03],[p[0],p[1],d-.03],[p[0],HD-.07,d-.03],[q[0],HD-.07,d-.03],[0,0,1])}}
        etch(X,sky(G),x0+.02,x1-.02,SB+.1,mid?hh-w/2+w*.42:hh-.05,gd-.02,mid?1:0,mid?t:null,mid)}};
  window_(F.e,e(5.42),e(6.2),0,['FINE','REAL ALES','& GIN']);window_(F.e,e(9.85),e(11.56),2,['CLASSIC','PUB','FOOD']);window_(F.s,.78,2.66,2,['WINES','&','SPIRITS']);window_(F.s,6.18,9.0,3,['THE','SALISBURY','']);
  // ---- doors: brown timber, glazed above with cut glass, brass plates and pulls
  const leaf=(G,a,z,y0,y1,d)=>{const w=z-a,st=.1;tim();for(const[x0,x1,h0,h1]of[[a,a+st,y0,y1],[z-st,z,y0,y1],[a+st,z-st,y0,y0+.22],[a+st,z-st,y1-.13,y1],[a+st,z-st,y0+.82,y0+.94]])box(G,x0,x1,h0,h1,d-.05,d,'flrtb');tim(TD);B.panel(G,a+st,z-st,y0+.22,y0+.82,d-.025);glass(G,a+st,z-st,y0+.94,y1-.13,d-.025);
      fine(G,(a+z)/2,()=>{tim([104,62,36]);mld(G,a+st+.05,z-st-.05,[[d-.025,y0+.29],[d,y0+.31],[d,y0+.73],[d-.025,y0+.75]]);cut(X,sky(G),a+st,z-st,y0+.94,y1-.13,d-.02);gilt([196,150,70]);B.panel(G,a+.02,z-.02,y0+.03,y0+.19,d+.004)});};
  const pair=(G,a,z,y0,y1,d)=>{const m=(a+z)/2;leaf(G,a+.02,m-.008,y0,y1,d);leaf(G,m+.008,z-.02,y0,y1,d);if(!low){gilt([204,158,74]);for(const g of[-1,1]){const s=m+g*.06;rod(P3(G,s,d+.07,y0+.95),P3(G,s,d+.07,y0+1.4),.014,5);for(const y of[.97,1.38])rod(P3(G,s,d,y0+y),P3(G,s,d+.07,y0+y),.012,4)}}};
  for(const[G,a,z]of[[F.e,e(7.2),e(9.3)],[F.s,3.2,5.2]]){at(G,(a+z)/2);const d=-.5,w=z-a,x0=a+.28,x1=z-.28;gr(GR2);for(const s of[a,z])B.q(G,[s,FL,-IN],[s,FL,d],[s,HD,d],[s,HD,-IN],[s===a?1:-1,0,0],'s');B.q(G,[a,HD,d],[z,HD,d],[z,HD,-IN],[a,HD,-IN],[0,-1,0],'t');
    tim();for(const[p,q]of[[a,x0],[x1,z]]){box(G,p,q,FL,HD,d-.05,d,'flr');fine(G,(p+q)/2,()=>{tim([104,62,36]);mld(G,p+.05,q-.05,[[d,19.2],[d+.02,19.22],[d+.02,20.0],[d,20.02]]);mld(G,p+.05,q-.05,[[d,20.15],[d+.02,20.17],[d+.02,21.2],[d,21.22]])})}
    box(G,x0,x1,21.32,21.44,d-.05,d+.04,'ftb');pair(G,x0,x1,FL,21.32,d-.01);const m=(x0+x1)/2;tim();box(G,m-.04,m+.04,21.44,HD,d-.05,d,'flr');glass(G,x0,x1,21.44,HD,d-.03);etch(X,sky(G),x0+.03,m-.06,21.47,HD-.04,d-.02,2);etch(X,sky(G),m+.06,x1-.03,21.47,HD-.04,d-.02,2);
    set(MAT.YORK,[172,164,150]);B.q(G,[a,FL,.02],[z,FL,.02],[z,FL,d],[a,FL,d],[0,1,0],'t');box(G,a,z,Z0,FL,.0,.02,'f')}
  {const a=CX-DW,z=CX+DW,d=-.36;at(GC,CX);tim();box(GC,a,a+.09,FL,21.5,d-.06,d,'flr');box(GC,z-.09,z,FL,21.5,d-.06,d,'flr');box(GC,a,z,21.34,21.46,d-.06,d+.03,'ftb');pair(GC,a+.09,z-.09,FL,21.34,d-.01);glass(GC,a+.05,z-.05,21.46,21.74,d-.03);etch(X,sky(GC),a+.25,z-.25,21.48,21.72,d-.02,2);set(MAT.YORK,[172,164,150]);B.q(GC,[a,FL,.02],[z,FL,.02],[z,FL,d-.1],[a,FL,d-.1],[0,1,0],'t');box(GC,a,z,Z0,FL,0,.02,'f')}
  // ---- the bar seen through the glass: dark panelling, arched mirrors, lamps, seats in red plush
  {const Q=[E(5.42,-.3),E(11.9,-.3),C(.1,-.55),C(2.7,-.55),S(.5,-.3),S(9.6,-.3),S(9.6,-3.1),S(3.6,-3.1),E(8.3,-3.1),E(5.42,-3.1)];
    B.ao=.34;const wallsI=[[S(9.6,-.3),S(9.6,-3.1)],[S(9.6,-3.1),S(3.6,-3.1)],[S(3.6,-3.1),E(8.3,-3.1)],[E(8.3,-3.1),E(5.42,-3.1)],[E(5.42,-3.1),E(5.42,-.3)]];
    const pts=[E(5.42,-.25),E(12.0,-.25),S(.4,-.25),S(9.6,-.25),S(9.6,-3.1),S(3.6,-3.1),E(8.3,-3.1),E(5.42,-3.1)];at(F.e,e(9));tim([60,26,18]);poly(pts,18.88);set(MAT.PLAIN,[92,30,24]);poly(pts,22.5,-1);
    for(const[q,p]of wallsI){const G=fr(p,q);at(F.e,e(9));B.cx=Math.floor((p[0]+640)/80);tim([84,42,22]);B.panel(G,0,G.L,18.88,22.5,0);if(low){continue}
      const n=Math.max(1,Math.round(G.L/1.5));for(let i=0;i<n;i++){const s=G.L*(i+.5)/n,w=G.L/n;tim([120,66,34]);box(G,s-w/2,s-w/2+.1,18.96,22.1,0,.06,'flr');B.ao=.5;pl([66,60,50],12);B.panel(G,s-w/2+.2,s+w/2-.1,20.0,21.6,.01);B.ao=.34;gilt();box(G,s-w/2+.16,s+w/2-.06,21.6,21.68,0,.04,'fb');}
      tim([120,66,34]);box(G,0,G.L,22.08,22.2,0,.14,'fb');box(G,0,G.L,19.8,19.9,0,.1,'ft')}
    B.ao=1;
    // sconces and the chandelier's warm points
    const lit=[];for(const[s,f]of[[6.0,E],[7.6,E],[9.9,E],[11.2,E],[1.2,S],[2.9,S],[4.6,S],[6.6,S],[8.2,S]])lit.push([...f(s,-2.95),21.15]);for(const p of[E(10.6,-1.7),S(1.9,-1.6),S(7.4,-1.7)])for(let i=0;i<(low?3:6);i++){const a=i/(low?3:6)*2*PI;lit.push([p[0]+.26*cos(a),p[1]+.26*sin(a),21.55+(i%2)*.1,1])}
    glow(()=>{for(const[x,y,h,c]of lit)B.lathe(x,y,[[.012,h-.09],[.055,h-.02],[.05,h+.05],[.012,h+.09]],low?4:6)},[255,190,104],215);
    if(!low){gilt();for(const p of[E(10.6,-1.7),S(1.9,-1.6),S(7.4,-1.7)]){B.lathe(p[0],p[1],[[.05,21.2],[.09,21.32],[.05,21.42],[.02,21.5],[.02,22.5]],6);for(let i=0;i<6;i++){const a=i/6*2*PI,o=r=>[p[0]+r*cos(a),p[1]+r*sin(a)];stem([[...o(.04),21.3],[...o(.17),21.24],[...o(.26),21.36+(i%2)*.1],[...o(.26),21.46+(i%2)*.1]],.011,3)}}}
    // banquettes: their backs stand inside the glass, crowned with a rail
    for(const[G,a,z]of[[F.e,e(9.9),e(11.5)],[F.s,.85,2.6],[F.s,6.3,8.9]]){at(G,(a+z)/2);B.ao=.5;tim([96,54,28]);box(G,a,z,18.97,20.5,-.5,-.43,'flrt');box(G,a,z,20.48,20.56,-.56,-.34,'flrtb');pl([112,22,26]);B.q(G,[a,19.0,-.51],[z,19.0,-.51],[z,20.5,-.51],[a,20.5,-.51],[0,0,-1]);B.ao=1}
    // bronze nymphs with their sprays of lamps stand on the rails
    for(const[f,s,d]of low?[[E,10.72,-.46],[S,1.72,-.46]]:[[E,10.72,-.46],[S,1.72,-.46],[S,7.6,-.46]]){const p=f(s,d),q=f(s,d+1),hd=Math.atan2(q[0]-p[0],q[1]-p[1])*180/PI;if(low){pl(BZ);B.lathe(p[0],p[1],[[.12,20.56],[.07,20.62],[.06,20.95],[.075,21.0],[.03,21.1],[.045,21.2],[0,21.3]],5)}else ctx.statues.push({k:'salisnymph',fig:1,x:p[0],y:p[1],h:20.56,hd,s:1,look:[[.30,.19,.095,.75],[.50,.33,.17,.6],0,170]});const a=hd*PI/180,fw=[sin(a),cos(a)],lf=[-cos(a),sin(a)];
      const L=(u,v,h)=>[p[0]+lf[0]*u+fw[0]*v,p[1]+lf[1]*u+fw[1]*v,20.56+h];glow(()=>{for(const q of NL){const[x,y,h]=L(...q);B.lathe(x,y,[[.012,h-.075],[.045,h-.03],[.05,h+.01],[.03,h+.045],[0,h+.055]],low?4:7)}},[255,196,112],225)}
  }
  // ---- the winged boys at the brackets and the cartouche between them
  const hdC=(()=>{const a=C(1,0),b=C(1,1);return Math.atan2(b[0]-a[0],b[1]-a[1])*180/PI})(),LK=[[.30,.22,.12,.8],[.50,.39,.24,.7],0,190];
  for(const[s,m]of[[.33,0],[2.33,1]]){const p=C(s,.42);ctx.statues.push({k:m?'salisboyr':'salisboy',fig:1,x:p[0],y:p[1],h:22.05,hd:hdC,s:.88,look:LK})}
  {const p=C(1.34,.0);ctx.statues.push({k:'salisarms',fig:1,x:p[0],y:p[1],h:21.72,hd:hdC,s:1,look:LK})}
  // ---- lanterns on iron brackets
  const lantern=(G,s,d,yt,H=.72)=>{const p=G.at(s,d),y=yt-H,k=H/.72;at(G,Math.min(G.L-.1,Math.max(.1,s)));pl(BK);const L=(r,n=low?4:6)=>B.lathe(p[0],p[1],(low&&r.length>6?r.filter((_,i)=>i%2===0||i===r.length-1):r).map(([a,t])=>[a*k,y+t*k]),n);L([[0,-.06],[.03,-.05],[.06,0],[.1,.02],[.1,.05]]);L([[.2,.46],[.22,.5],[.2,.53],[.13,.6],[.09,.62],[.09,.65],[.03,.69],[.02,.74],[0,.76]]);glow(()=>L([[.092,.06],[.178,.46]]),[255,214,146],120);if(!low)glow(()=>L([[.02,.12],[.05,.2],[.04,.3],[0,.33]],5),[255,236,190],250);
      pl(BK);if(!low)for(let i=0;i<6;i++){const a=(i)/6*2*PI,o=(r,t)=>[p[0]+r*k*cos(a),p[1]+r*k*sin(a),y+t*k];rod(o(.098,.05),o(.187,.47),.011,3)}
      const A=P3(G,s,d,y-.04),W=P3(G,s,.05,y-.16);rod(W,[A[0],A[1],y-.16],.018,4);rod([A[0],A[1],y-.16],A,.018,4);if(!low){const Q=[];for(let i=0;i<=8;i++){const t=i/8*PI*1.5;Q.push(P3(G,s,.08+(d-.1)*(i/8),y-.19-.2*sin(t/1.5)))}stem(Q,.011,3)}ctx.glow.push([p[0],p[1],y+.2,.5])};
  lantern(F.e,e(7.31),.72,22.77);lantern(F.s,2.3,.8,23.12);lantern(F.s,9.0,.75,22.9);
  // the pavement runs on to the walls, which stand up to a metre inside the survey's line
  {const O=[[-312.3,108.8],[-313.15,115.1],[-313.78,122.7],[-314.5,128.35],[-316.4,130.2],[-318.6,129.7],[-323,128.7],[-327.8,127.6]],I=[E(-7.2,-.4),E(-.2,-.4),E(7.3,-.4),E(12.1,-.4),S(.3,-.4),S(2,-.4),S(5.5,-.4),S(10.2,-.4)],f0=B.flag;B.sel(-316,125,'ground');set(MAT.YORK,[142,137,129],1);const V=([x,y])=>B.v(x,y,ctx.raw(x,y)-.012,0,0,1,x,y,0,0,1),n=3;for(let i=0;i+1<O.length;i++)for(let k=0;k<n;k++){const L=(A,t)=>[A[i][0]+(A[i+1][0]-A[i][0])*t,A[i][1]+(A[i+1][1]-A[i][1])*t],a=V(L(O,k/n)),b=V(L(O,(k+1)/n)),c=V(L(I,(k+1)/n)),d=V(L(I,k/n));B.tri(a,b,c);B.tri(a,c,d)}B.flag=f0}
  // ---- two tall street lamps the survey lacks: one at the kerb before the corner door, one in the Court with its no-cycling plate
  for(const[x,y,H,sg]of[[-313.18,129.71,8.35,0],[...S(1.66,2.73),6.05,1]]){const g=ctx.GH(x,y)-.02,k=H-1.05,n=low?6:10,L=(r,m=n)=>B.lathe(x,y,(low&&r.length>6?r.filter((_,i)=>i%2===0||i===r.length-1):r).map(([a,t])=>[a,g+t]),m);B.sel(x,y,'hero');ctx.colliders.push([x,y,.22]);pl(BK);L([[.19,0],[.19,.12],[.15,.2],[.145,1.25],[.11,1.36]]);gilt([150,118,60]);L([[.12,1.36],[.135,1.4],[.11,1.5],[.11,1.62],[.13,1.68],[.08,1.74]]);pl(BK);L([[.07,1.74],[.05,k-.25],[.08,k-.2],[.04,k-.1],[.05,k],[.12,k+.04]]);glow(()=>L([[.11,k+.05],[.2,k+.52]],low?5:8),[255,226,172],110);pl(BK);L([[.25,k+.5],[.26,k+.55],[.2,k+.68],[.11,k+.78],[.1,k+.84],[.03,k+.9],[.03,k+1.0],[0,k+1.05]]);ctx.glow.push([x,y,g+k+.3,1]);
    if(sg){for(const[a,b]of[[S(1.66-.36,2.66),S(1.66+.36,2.66)],[S(1.66+.36,2.8),S(1.66-.36,2.8)]]){const Q=fr(a,b),c=Q.L/2,h=g+2.9;B.sel(x,y,'hero');pl([238,238,234]);disc(Q,c,h,.25,0,18);pl([196,28,36]);ring(Q,c,h,.235,.3,0,.012,low?8:20);if(!low){pl([26,26,28]);for(const e of[-1,1])ring(Q,c+e*.1,h-.04,.05,.063,0,.006,10);for(const[p,q]of[[[-.1,-.04],[-.04,.05]],[[-.04,.05],[.07,.05]],[[.1,-.04],[.06,.08]],[[-.04,.05],[0,-.04]],[[0,-.04],[.07,.05]]])strip(X,Q,[[c+p[0],h+p[1]],[c+q[0],h+q[1]]],.012,.006)}}}}
  // ---- leaves
  const LV=[[66,92,44],[88,112,58],[52,76,40],[112,128,82],[42,62,34]];
  const leaves=(c,r,n,o={})=>{n=low?Math.round(n*.14):n;const k0=low?2.4:1;for(let i=0;i<n;i++){const a=rnd()*2*PI,u=rnd()*2-1,q=Math.sqrt(1-u*u),k=.72+.34*rnd(),N=[q*cos(a),q*sin(a),u*(o.up?Math.abs(u)/Math.abs(u||1):1)];if(o.up)N[2]=Math.abs(u);const p=[c[0]+N[0]*r[0]*k,c[1]+N[1]*r[0]*k,c[2]+N[2]*r[1]*k-(o.trail&&i%3===0?rnd()*o.trail:0)];leafAt(p,N,(.042+.032*rnd())*k0,i)}};
  const leafAt=(p,N,s,i,c)=>{pl(c||LV[i%5]);const b=rnd()*6.28,t=Math.abs(N[2])>.9?[1,0,0]:[-N[1],N[0],0],l=Math.hypot(...t),T=t.map(v=>v/l),U=[N[1]*T[2]-N[2]*T[1],N[2]*T[0]-N[0]*T[2],N[0]*T[1]-N[1]*T[0]],D=[0,1,2].map(j=>T[j]*cos(b)+U[j]*sin(b)),V=[0,1,2].map(j=>-T[j]*sin(b)+U[j]*cos(b)),m=[N[0],N[1],N[2]+.5].map((v,_,z)=>v/Math.hypot(...z)),P=(x,y,o=0)=>B.v(p[0]+D[0]*x*s+V[0]*y*s+N[0]*o*s,p[1]+D[1]*x*s+V[1]*y*s+N[1]*o*s,p[2]+D[2]*x*s+V[2]*y*s+N[2]*o*s,...m,x,y,1/2048,1/2048,.55+.45*rnd());const q=[P(-1.1,0),P(0,-.55,.3),P(1.2,0,-.2),P(0,.55,.3)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3]);};
  const flowers=(c,r,n)=>{for(let i=0;i<(low?0:n);i++){const a=rnd()*6.28,q=.4+.7*rnd();leafAt([c[0]+r[0]*q*cos(a),c[1]+r[0]*q*sin(a),c[2]+r[1]*(.7+.5*rnd())],[cos(a)*.5,sin(a)*.5,.7],.028,0,i%3?[226,196,60]:[226,222,210])}};
  const basket=(s,d,G)=>{const p=G.at(s,d),h=21.26;at(G,Math.min(G.L-.1,Math.max(.1,s)));tim([72,48,32]);B.lathe(p[0],p[1],[[.05,h-.21],[.15,h-.17],[.21,h-.06],[.225,h+.02],[.19,h+.02]],low?6:10);if(!low){pl(BK);for(let i=0;i<3;i++){const a=i*2.09;rod([p[0]+.21*cos(a),p[1]+.21*sin(a),h],[p[0],p[1],h+.5],.005,3)}}
      pl(BK);rod([p[0],p[1],h+.5],P3(G,s,0,h+.5),.014,4);rod([p[0],p[1],h+.3],[p[0],p[1],h+.52],.006,3);leaves([p[0],p[1],h+.05],[.27,.17],64,{trail:.3,up:1});flowers([p[0],p[1],h+.08],[.25,.17],14)};
  basket(e(12.3),.3,F.e);basket(e(9.57),.36,F.e);basket(e(6.7),.36,F.e);basket(-.02,.34,F.s);basket(2.93,.36,F.s);basket(5.7,.36,F.s);
  const trough=(G,a,z,d)=>{at(G,(a+z)/2);const y=23.24;pl([30,30,28]);box(G,a,z,y,y+.17,d-.13,d+.1,'flrt');const n=Math.max(1,Math.round((z-a)/.3));for(let i=0;i<n;i++){const s=a+(z-a)*(i+.5)/n,p=G.at(s,d);leaves([p[0],p[1],y+.17],[.17,.13],12,{up:1,trail:i%2?.34:0});flowers([p[0],p[1],y+.18],[.14,.14],5)}};
  trough(F.e,e(7.95),e(8.7),.16);trough(F.e,e(8.9),e(9.65),.16);trough(F.s,2.9,4.6,.16);trough(F.s,6.7,8.4,.16);{const b=F.b2;trough(b,.55,1.6,.2);trough(F.b1,F.b1.L-1.0,F.b1.L-.3,.2);trough(F.b3,.3,1.0,.2)}
  // ---- boards: Lord Salisbury in an oval, hung from an arm under the brewer's green board
  const portrait=(G,s,d0,d1,y0,y1)=>{const a=G.at(s,d0),b=G.at(s,d1);at(G,s);pl(BK);rod(P3(G,s,0,y1+.06),P3(G,s,d1+.1,y1+.06),.02,4);rod(P3(G,s,0,y1+.42),P3(G,s,d0+.5,y1+.1),.012,3);
      for(const g of[1,-1]){const H=g>0?fr(b.slice(0,2),a.slice(0,2)):fr(a.slice(0,2),b.slice(0,2)),L=H.L,c=L/2,t=.03,ym=(y0+y1)/2+.07;gilt([170,134,70]);box(H,0,L,y0,y1,0,t,'flrtb');pl([216,200,158]);B.panel(H,.035,L-.035,y0+.035,y1-.035,t+.003);
        const el=(x,y,rx,ry,dd,col,n=low?8:16)=>{pl(col);const z=B.fv(H,x,y,dd,0,0,1,0,0,1),I=[];for(let i=0;i<=n;i++){const u=i*2*PI/n;I.push(B.fv(H,x+cos(u)*rx,y+sin(u)*ry,dd,0,0,1,cos(u),sin(u),1))}for(let i=0;i<n;i++)B.tri(z,I[i],I[i+1])};
        el(c,ym,L*.40,.40,t+.005,[122,92,44]);el(c,ym,L*.37,.375,t+.007,[140,140,176]);
        // black coat within the oval, collar, beard, face and bald crown
        pl([22,22,26]);{const n=low?6:12,R=[L*.365,.37],I=[];for(let i=0;i<=n;i++){const u=PI+.25+(PI-.5)*i/n;I.push([c+cos(u)*R[0],ym+sin(u)*R[1]])}slab(H,[...I,[c+.2,ym-.02],[c+.1,ym+.04],[c-.1,ym+.04],[c-.2,ym-.02]],t+.008,t+.010,{edge:false})}
        el(c,ym+.02,.055,.06,t+.011,[224,220,212],10);el(c,ym+.13,.092,.125,t+.012,[206,160,138]);el(c,ym+.06,.082,.095,t+.013,[74,60,54],12);el(c,ym+.105,.05,.022,t+.0135,[60,48,44],8);el(c,ym+.215,.07,.04,t+.0135,[222,182,160],10);
        if(!low){pl([40,32,30]);for(const g2 of[-1,1]){B.panel(H,c+g2*.036-.016,c+g2*.036+.016,ym+.15,ym+.158,t+.0145);B.panel(H,c+g2*.036-.009,c+g2*.036+.009,ym+.132,ym+.142,t+.0145);el(c+g2*.088,ym+.09,.016,.05,t+.0125,[74,60,54],8)}pl([180,132,112]);B.panel(H,c-.008,c+.008,ym+.1,ym+.145,t+.0145);
          gilt([150,112,52]);for(const gx of[-1,1])for(const gy of[-1,1]){ring(H,c+gx*(L/2-.1),(y0+y1)/2+gy*((y1-y0)/2-.1),.02,.035,t,t+.014,7)}}
        word(H,'THE SALISBURY','serif',c,y0+.1,.11,t+.008,[40,34,28],L-.3);
        const y2=y1+.1;pl([18,46,36]);box(H,-.06,L+.06,y2,y2+.2,0,.03,'flrtb');word(H,'GREENE KING','serif',c,y2+.1,.13,.036,[226,216,184])}};
  portrait(F.e,e(10.5),.26,1.06,23.02,24.05);portrait(F.s,5.98,.47,1.24,23.1,24.18);
  // ---- the clock box
  {const s0=.81,s1=1.56,d=1.98,y0=25.58,y1=26.81,G=fr(C(s0,d),C(s1,d)),L=G.L;at(F.c,1.2);pl([26,26,28]);box(G,0,L,y0,y1,-.2,0,'flrtb');B.q(G,[0,y0,-.2],[L,y0,-.2],[L,y1,-.2],[0,y1,-.2],[0,0,-1]);rod(P3(F.c,1.18,.58,26.1),P3(F.c,1.18,1.8,26.1),.03,4);rod(P3(F.c,1.18,.58,26.7),P3(F.c,1.18,1.8,26.7),.022,4);const H=fr(C(s1,d-.2),C(s0,d-.2));
    for(const Q of[G,H]){at(F.c,1.2);pl([240,238,230]);B.emis=70;B.panel(Q,.035,L-.035,y0+.27,y1-.18,.006);pl([222,160,38]);B.panel(Q,.035,L-.035,y0+.03,y0+.25,.006);pl([26,26,28]);B.emis=0;word(Q,'THE SALISBURY','serif',L/2,y1-.09,.13,.006,[238,228,196]);word(Q,'PUB & RESTAURANT','serif',L/2,y0+.14,.1,.012,[30,26,20]);const cy=y0+.66,R=.29;
      if(!low){pl([30,30,30]);for(let i=0;i<12;i++){const a=i/12*2*PI,r0=R*(i%3?.84:.76),p=q=>[L/2+sin(a)*q,cy+cos(a)*q];strip(X,Q,[p(r0),p(R)],i%3?.014:.026,.012)}ring(Q,L/2,cy,R+.01,R+.018,.006,.011,24)}pl([20,20,20]);for(const[a,r,w]of[[10*PI/6+.35,.17,.026],[20*PI/30,.25,.018]])strip(X,Q,[[L/2-sin(a)*.05,cy-cos(a)*.05],[L/2+sin(a)*r,cy+cos(a)*r]],w,.016)}
    if(!low){gilt();const P=g=>{const q=[];for(let i=0;i<=6;i++){const a=i/6*PI*1.6,r=.13-.1*i/6;q.push(P3(G,L/2+g*(.2-r*cos(a)),-.1,y1+.05+r*sin(a)))}return q};for(const g of[-1,1])stem(P(g),.014,3);lump(G,L/2,y1+.1,.06,.1,.05,-.12)}}
  // name on the first-floor glass of the bay, and its crown
  {const G=F.b2,c=G.L/2;at(G,c);word(G,'THE','serif',c,24.62,.1,-.085,[214,220,216]);word(G,'SALISBURY','serif',c,24.42,.24,-.085,[222,228,224]);if(!low){pl([206,214,212]);for(const g of[-1,1]){const q=[];for(let i=0;i<=8;i++){const a=i/8*PI*1.5,r=.13*(1-.08*i);q.push([c+g*(.16-r*cos(a)),24.16+r*.6*sin(a)])}strip(X,G,q,t=>.022*(1-.6*t),-.084)}lump(G,c,24.17,.05,.07,.01,-.088);word(G,'RESTAURANT','serif',c,23.93,.12,-.085,[214,220,216])}}
  // street names, uplighters under the bay, a bust on the cornice
  {const G=F.s;at(G,1.3);const q=(y0,y1,a,z,t,c)=>{pl([236,234,226]);box(G,a,z,y0,y1,0,.025,'flrtb');t.forEach(([w,h,y,k])=>word(G,w,'sans',(a+z)/2,y,h,.03,k))};q(24.15,24.51,.83,1.76,[["ST. MARTIN'S",.15,24.43,[24,24,26]],['COURT WC2',.15,24.31,[24,24,26]],['CITY OF WESTMINSTER',.055,24.2,[180,30,36]]]);q(23.95,24.1,.83,2.2,[["ST. MARTIN'S COURT",.12,24.025,[60,60,62]]]);
    for(const[Q,s]of[[F.b1,.2],[F.b2,.2],[F.b2,F.b2.L-.2],[F.b3,F.b3.L-.15],[G,1.25]]){at(Q,s);pl(BK);box(Q,s-.07,s+.07,23.28,23.34,.1,.2,'flrt');pl([190,92,44]);B.emis=80;B.panel(Q,s-.13,s+.13,23.36,23.56,Q===G?.01:.106);B.emis=0;const p=Q.at(s,.25);ctx.glow.push([p[0],p[1],23.5,.35])}
    const p=G.at(1.95,.26);set(MAT.STUCCO,[196,180,142]);B.lathe(p[0],p[1],[[.1,23.24],[.1,23.27],[.05,23.3],[.045,23.33],[.16,23.37],[.17,23.44],[.06,23.5],[.05,23.53],[.085,23.6],[.088,23.66],[.05,23.72],[0,23.74]],low?5:9)}
  // ---- the awning down the Court
  {const G=F.s,a=.52,z=9.5,y=22.36,d=2.25,yf=21.74;at(G,5);const nv=[9,11,18],n=low?4:12;pl(nv);for(let i=0;i<n;i++){const s0=a+(z-a)*i/n,s1=a+(z-a)*(i+1)/n;for(const g of[1,-1]){const o=g>0?0:-.012;B.q(G,[s0,yf+o,d],[s1,yf+o,d],[s1,y+o,.16],[s0,y+o,.16],[0,g*.96,g*.28],'t')}}
    pl(nv);B.panel(G,a,z,yf-.2,yf,d);B.q(G,[a,yf-.2,d-.01],[z,yf-.2,d-.01],[z,yf,d-.01],[a,yf,d-.01],[0,0,-1]);for(const s of[a,z]){for(const g of[-1,1])B.q(G,[s,yf-.2,d],[s,yf,d],[s,y,.16],[s,y-.06,.16],[g,0,0],'s')}pl([214,216,220]);box(G,a,z,yf-.02,yf+.025,d-.005,d+.03,'flrtb');pl([40,42,48]);box(G,a-.03,z+.03,y-.02,y+.07,.07,.2,'flrtb');
    if(!low){for(const s of[a+.4,(a+z)/2,z-.4]){rod(P3(G,s,.1,21.7),P3(G,s+.25,1.2,21.62),.018,4);rod(P3(G,s+.25,1.2,21.62),P3(G,s,d-.03,yf-.03),.018,4)}}
    const wd=fr(G.at(a,d+.004).slice(0,2),G.at(z,d+.004).slice(0,2));for(const c of[1.8,4.5,7.2])word(wd,'THE SALISBURY','serif',c,yf-.11,.14,.003,[214,206,176])}
  // menu frames on the piers and a chalk board by the corner door
  for(const[G,s]of[[F.e,e(11.86)],[F.s,.53]]){at(G,s);gilt();box(G,s-.15,s+.15,20.0,20.5,.07,.1,'flrtb');pl([240,232,206]);B.emis=40;B.panel(G,s-.125,s+.125,20.03,20.47,.104);B.emis=0;if(!low){pl([90,84,76]);for(let i=0;i<7;i++)B.panel(G,s-.09,s+.09-.03*(i%3),20.1+i*.05,20.115+i*.05,.106)}}
  const abd=(x,y,hd,T)=>{const g=ctx.GH(x,y),a=hd*PI/180,t=[-cos(a),sin(a)],n=[sin(a),cos(a)],w=.33;B.sel(x,y,'hero');for(const k of[1,-1]){const p=[x+n[0]*k*.2,y+n[1]*k*.2],L=[p[0]-t[0]*w*k,p[1]-t[1]*w*k],R=[p[0]+t[0]*w*k,p[1]+t[1]*w*k],G=fr(L,R),dy=-.16/1.1,Y=v=>g+v,D=v=>-.17*v/1.12;
      tim([176,128,66]);B.q(G,[0,Y(.02),0],[G.L,Y(.02),0],[G.L,Y(1.14),D(1.14)],[0,Y(1.14),D(1.14)],[0,.15,.98]);pl([26,27,28]);B.q(G,[.05,Y(.1),.006],[G.L-.05,Y(.1),.006],[G.L-.05,Y(1.08),D(1.08)+.02],[.05,Y(1.08),D(1.08)+.02],[0,.15,.98]);
      T.forEach(([s,h,y])=>{const q=ctx.txt?.(s,'serif');if(!q)return;const v=Math.min((G.L-.14),q.w/64*h)/2,M=fr(G.at(0,D(y)+.03).slice(0,2),G.at(G.L,D(y)+.03).slice(0,2));B.sel(x,y_(y,p),'hero');sign(B,M,G.L/2-v,G.L/2+v,Y(y)-h/2,Y(y)+h/2,0,q,[232,230,222])})}ctx.colliders.push([x,y,.35])},y_=(h,p)=>p[1];
  {const p=E(12.35,.95);abd(...p,55,[['FISH',.22,.94],['& CHIPS',.13,.76],['SERVED HERE',.09,.62],['SUNDAY',.1,.45],['ROASTS',.15,.3]])}
  white(X,{word,glass,glow,P3,pair:leaf,tim,gilt,rod,leaf})}
// lamp heads of the nymphs: left, forward, up from the rail
export const NL=[[.20,.07,.605],[-.19,.05,.565],[.10,.03,.745],[-.11,.06,.745]];
// ---- the white stone front of 91-92: the arched doorway of the locksmiths with its carved cartouche, and the shop to the south begins at the next house
function white(X,U){const{K,B,ctx,low,F,e,E,pl,Z0}=X,{set,bake,fr,at,fine,mld,run,wall,jamb,ring,disc,box,lump,slab}=K,{word,glass,glow,tim,gilt}=U,G=F.e,ST=[222,214,196],st=(c=ST)=>set(MAT.STUCCO,c),d=.02,FL=18.9;
  const A=e(2.42),Zz=e(5.12),hd=22.04,lv={a:e(.2),z:e(1.0),y0:Z0,y1:22.0,r:0},R=.34;
  bake(true,()=>{at(G,e(2));st();wall(G,0,e(5.36),Z0,22.9,[lv,{a:A,z:Zz,y0:FL,y1:hd,r:0}],d);jamb(G,lv,d,d-.12);jamb(G,{a:A,z:Zz,y0:FL,y1:hd,r:0},d,d-.7);B.q(G,[e(5.36),Z0,-.05],[e(5.36),Z0,d+.1],[e(5.36),23.0,d+.1],[e(5.36),23.0,-.05],[1,0,0],'s');
    run([E(-6.85,.02),E(5.36,.02)],[[0,22.8],[.05,22.82],[.05,22.9],[.12,22.95],[.2,22.98],[.24,23.06],[.3,23.12],[.3,23.2],[0,23.24]],{sel:'hero'});
    for(const[a,z]of[[-.72,.12],[1.08,1.95],[5.14,5.36]]){const p=e(a),q=e(z);st();box(G,p,q,Z0,22.0,d,d+.1,'flr');box(G,p,q,22.0,22.8,d,d+.07,'flr');if(z-a>.5){mld(G,p-.03,q+.03,[[d+.1,21.5],[d+.13,21.52],[d+.13,21.6],[d+.1,21.62],[d+.1,21.72],[d+.19,21.8],[d+.19,21.9],[d+.05,21.94]]);box(G,p-.02,q+.02,Z0,19.3,d+.1,d+.15,'flrt')}}
    // the frame over the arch breaks forward
    mld(G,e(1.3),e(5.3),[[d,22.2],[d+.08,22.22],[d+.08,22.3],[d+.14,22.36],[d+.14,22.42],[d,22.46]])});
  // rounded shoulders of the opening
  st();for(const[c,g]of[[A,1],[Zz,-1]]){const n=low?3:7,P=[[c,hd]];for(let i=0;i<=n;i++){const t=PI/2*i/n;P.push([c+g*R*(1-Math.cos(t)),hd-R*(1-Math.sin(t))])}slab(G,g>0?P.reverse():P,d-.3,d+.001)}
  fine(G,e(3.3),()=>{st([206,196,176]);const c=e(3.18),y=22.6;lump(G,c,y,.17,.2,.14,d+.05);ring(G,c,y,.15,.19,d+.05,d+.15,14);for(const g of[-1,1]){for(let i=0;i<6;i++){const t=i/5;lump(G,c+g*(.24+.4*t),y+.06*Math.sin(t*5)-.02*t,.085*(1-.45*t),.07*(1-.3*t),.1-.05*t,d+.05,g*(.5-t))}lump(G,c+g*.16,y+.2,.07,.05,.11,d+.05,g*.5);lump(G,c+g*.18,y-.18,.06,.06,.1,d+.05)}lump(G,c,y+.24,.06,.06,.13,d+.05);
    const q=ctx.txt?.('91','serif');if(q)sign(B,G,c-.12,c+.12,y-.1,y+.1,d+.2,q,[120,104,80]);
    // capitals carved on the two big piers
    for(const[a,z]of[[-.72,.12],[1.08,1.95]])for(let i=0;i<4;i++){const s=e(a+(z-a)*(i+.5)/4);lump(G,s,21.7,.075,.085,.09,d+.1)}});
  // doorway: dark timber, glazed, with the blue kiosk of the locksmiths inside it
  tim([48,34,26]);at(G,e(3.7));B.panel(G,A,Zz,FL,hd,d-.7);if(!low)for(const[a,z]of[[2.55,3.35]]){mld(G,e(a),e(z),[[d-.7,19.1],[d-.66,19.12],[d-.66,20.0],[d-.7,20.02]]);mld(G,e(a),e(z),[[d-.7,20.15],[d-.66,20.17],[d-.66,21.2],[d-.7,21.22]])}
  glow(()=>B.panel(G,e(2.6),e(4.9),21.62,21.94,d-.69),[214,176,96],90);
  const NV=[22,44,92];pl(NV);box(G,e(3.45),e(5.1),FL,21.34,d-.6,d-.12,'flrt');pl([236,236,230]);at(G,e(4.2));word(G,'V&P FOX','heavy',e(4.28),21.14,.17,d-.112,[238,238,234]);word(G,'MASTER LOCKSMITHS','sans',e(4.28),20.97,.11,d-.112,[226,226,226]);['KEYS CUT','LOCKS FITTED','SAFES OPENED','SHOE REPAIRS','ENGRAVING'].forEach((t,i)=>word(G,t,'sans',e(4.5),20.62-.2*i,.1,d-.112,[222,222,226]));glass(G,e(3.55),e(3.98),20.0,20.85,d-.11);pl([214,214,208]);B.panel(G,e(3.55),e(3.98),20.0,20.85,d-.115);if(!low){pl([120,112,84]);for(let i=0;i<4;i++)for(let j=0;j<6;j++)B.panel(G,e(3.6+j*.063),e(3.625+j*.063),20.05+i*.2,20.17+i*.2,d-.108)}
  {const s=e(4.62),y0=21.5,y1=22.08;for(const g of[1,-1]){const a=G.at(s,.16),b=G.at(s,1.16),H=g>0?fr(b.slice(0,2),a.slice(0,2)):fr(a.slice(0,2),b.slice(0,2)),L=H.L;at(G,s);pl(NV);B.emis=40;box(H,0,L,y0,y1,0,.05,'flrtb');B.emis=0;word(H,'V&P FOX','heavy',L/2,y1-.1,.13,.054,[240,240,236]);word(H,'MASTER LOCKSMITHS','sans',L/2,y1-.2,.07,.054,[232,232,232]);pl([236,238,240]);if(!low){ring(H,L*.52,y0+.18,.07,.11,.05,.06,14);ring(H,L*.28,y0+.18,.03,.055,.05,.06,10);B.panel(H,L*.33,L*.78,y0+.165,y0+.195,.056);B.panel(H,L*.7,L*.73,y0+.1,y0+.18,.056);B.panel(H,L*.76,L*.79,y0+.1,y0+.18,.056)}}}
  // louvred panel
  at(G,e(.6));st([214,206,190]);B.panel(G,lv.a,lv.z,Z0,22.0,d-.12);if(low){pl([120,120,116]);B.panel(G,lv.a+.06,lv.z-.06,21.1,21.95,d-.11)}else fine(G,e(.6),()=>{pl([70,70,68]);B.panel(G,lv.a+.06,lv.z-.06,21.08,21.97,d-.11);st([216,210,196]);for(let i=0;i<12;i++){const y=21.1+i*.073;B.q(G,[lv.a+.06,y,d-.045],[lv.z-.06,y,d-.045],[lv.z-.06,y+.05,d-.1],[lv.a+.06,y+.05,d-.1],[0,.74,.67],'f')}mld(G,lv.a+.1,lv.z-.1,[[d-.12,19.2],[d-.09,19.22],[d-.09,20.8],[d-.12,20.82]])})}
