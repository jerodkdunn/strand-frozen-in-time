// The Salisbury, 90 St Martin's Lane, on the corner of St Martin's Court: the red brick and terracotta house of 1892 and the public house in its foot.
// Survey buildings 470 (the corner), 457 (the gabled half over the white stone shops) and 458 (the brick house next door with the stone bay).
// Levels and widths were read from eight street photographs of October 2024 whose cameras were levelled and solved together.
// E runs north along St Martin's Lane, C crosses the corner, S runs west along St Martin's Court; s metres along, d out, h above the sea.
import{MAT}from'./builder.js?v=9e65f2b7';
import{kit,claim}from'./lm_picc_kit.js?v=9e65f2b7';
import{pub}from'./lm_salis_pub.js?v=9e65f2b7';
import{next}from'./lm_salis_next.js?v=9e65f2b7';
export const NUM=[470,457,458];
const line=(o,t)=>(s,d=0)=>[o[0]+t[0]*s+t[1]*d,o[1]+t[1]*s-t[0]*d],dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
const P0=[-313.67,115.04],P1=[-315.36,127.33],P2=[-317.66,128.86],P3=[-327.58,127.43],W1=[-326.95,120.34],W2=[-326.44,113.93];
export const E=line(P0,dir(P0,P1)),C=line(P1,dir(P1,P2)),S=line(P2,dir(P2,P3)),LE=12.4057,LC=2.7624,LS=10.0225;
const SW=[-325.6,106.36],SE=[-313.9,106.69];
export const SITE=[E(-6.85),P1,P2,P3,W1,W2,SW,SE];
export function plan(ctx){const own=b=>NUM.includes(b.i)||NUM.includes(b.o);if(!ctx.D.b?.some(own))return;claim(ctx,NUM,'salis',[SITE]);}
// colours: rubbed red brick, the terracotta painted a dull rose, white sashes, lead, black iron
export const BR=[143,81,64],TC=[116,64,56],TC2=[100,54,48],WH=[232,231,226],LEAD=[72,76,82],IR=[22,23,26],TILE=[128,62,58],CH=[150,90,60];
export function build(ctx){
  if(!ctx.D.b.some(b=>NUM.includes(b.i)||NUM.includes(b.o)))return;
  const K=kit(ctx),{B,low,set,bake,fr,at,fine,mld,run,slab,wall,jamb,pane,ring,disc,box,teeth,balustrade,poly,op,lump}=K;
  B.R=null;B.ao=1;B.flag=0;B.emis=0;B.p2=0;ctx.glow||=[];ctx.statues||=[];
  const brick=(c=BR)=>set(MAT.BRICK,c),tc=(c=TC)=>set(MAT.STUCCO,c),pl=(c,f=0)=>set(MAT.PLAIN,c,f);
  const Z0=18.3,ZP=23.0,ZG=36.05; // ground, top of the pub, gutter
  // ---- the lit walls. The gabled half stands 14 cm in front of the rest
  const PV=.14,GA=.02,GZ=6.46;
  const F={e:fr(E(-.72),E(LE),Z0,ZG),c:fr(C(0),C(LC),Z0,ZG),s:fr(S(0),S(LS),Z0,ZG),w1:fr(P3,W1,Z0,ZG),w2:fr(W1,W2,Z0,ZG),w3:fr(W2,E(-.72,-1),Z0,ZG),
    b1:fr(E(11.45),C(.2,.58),ZP,30),b2:fr(C(.2,.58),C(2.33,.6),ZP,30),b3:fr(C(2.33,.6),S(.8),ZP,30)};
  const e=s=>s+.72; // along F.e
  const X={K,B,ctx,low,F,e,E,C,S,LE,LC,LS,brick,tc,pl,Z0,ZP,ZG,PV,win,BR,TC,TC2,WH,LEAD,IR,TILE,CH,stem,rod,orn,vase,nub,P3:(G,s,d,h)=>{const p=G.at(s,d);return[p[0],p[1],h]}};
  // ---- a group of sash lights between terracotta mullions. L: [[a,z,arched],...]; yt: transom
  function win(G,d,L,y0,y1,yt,o={}){const a=L[0][0],z=L[L.length-1][1],p={a,z,y0,y1,r:0},r=o.r??.2,t=o.t??.13,f=o.frame||WH,c=o.tc||TC;
    return{p,draw(){const m=(a+z)/2;at(G,m);tc(c);jamb(G,p,d,d-r);
      for(let i=0;i+1<L.length;i++)box(G,L[i][1],L[i+1][0],y0,y1,d-r,d-.03,'flr');
      L.forEach(([x0,x1,ar],i)=>{const gd=d-r+.06;if(ar){const q=op((x0+x1)/2,x1-x0,y0,y1,(x1-x0)/2);tc(c);
            // the arched head cut out of the terracotta
            const n=low?5:10,cx=(x0+x1)/2,w=(x1-x0)/2,sp=y1-w;for(let k=0;k<n;k++){const u=Math.PI*k/n,v=Math.PI*(k+1)/n,A=[cx+w*Math.cos(u),sp+w*Math.sin(u)],D=[cx+w*Math.cos(v),sp+w*Math.sin(v)];B.q(G,[D[0],D[1],d-.03],[A[0],A[1],d-.03],[A[0],y1,d-.03],[D[0],y1,d-.03],[0,0,1]);if(!low)B.q(G,[A[0],A[1],d-.03],[D[0],D[1],d-.03],[D[0],D[1],gd],[A[0],A[1],gd],[-Math.cos((u+v)/2),-Math.sin((u+v)/2),0],'s',[.7,.7,.4,.4])}
            pane(G,q,gd,4,f);return}
        if(!yt){const ym=(y0+y1)/2;if(low)pane(G,op((x0+x1)/2,x1-x0,y0,y1),gd,0,f);else{pane(G,op((x0+x1)/2,x1-x0,y0,ym+.03),gd-.04,4,f);pane(G,op((x0+x1)/2,x1-x0,ym-.03,y1),gd,4,f)}return}
        if(low){pane(G,op((x0+x1)/2,x1-x0,y0,y1),gd,3,f);return}
        tc(c);box(G,x0,x1,yt-.05,yt+.05,d-r,d-.01,'fltrb'.replace(/[lr]/g,''));pane(G,op((x0+x1)/2,x1-x0,y0,yt-.05),gd,4,f);
        const n=o.up??(x1-x0>.6?2:1);tc(c);for(let k=0;k<n;k++){const q0=x0+(x1-x0)*k/n+(k?.03:0),q1=x0+(x1-x0)*(k+1)/n-(k<n-1?.03:0);pane(G,op((q0+q1)/2,q1-q0,yt+.05,y1),gd,4,f);if(k)box(G,q0-.06,q0,yt+.05,y1,d-r,d-.05,'flr')}});
      // the flat architrave and the label over it
      tc(c);if(o.plain){B.panel(G,a-.1,z+.1,y1,y1+.16,d+.02);return}
      if(low){B.panel(G,a-t,z+t,y1,y1+.14,d+.03);B.panel(G,a-t,a,y0,y1,d+.02);B.panel(G,z,z+t,y0,y1,d+.02)}
      else{for(const[p0,p1]of[[a-t,a],[z,z+t]])box(G,p0,p1,y0,y1,d,d+.025,'flr');mld(G,a-t-.02,z+t+.02,[[d,y1],[d+.03,y1],[d+.03,y1+.09],[d+.075,y1+.13],[d+.075,y1+.17],[d,y1+.2]])}
    }}}
  function rod(p,q,r=.02,n=4){const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d);if(l<1e-4)return;const t=d.map(v=>v/l),a=Math.abs(t[2])>.9?[1,0,0]:[-t[1],t[0],0],m=Math.hypot(...a),u=a.map(v=>v/m),w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],R=[p,q].map(c=>Array.from({length:n},(_,i)=>{const g=i*2*Math.PI/n+.78,N=[0,1,2].map(k=>u[k]*Math.cos(g)+w[k]*Math.sin(g));return B.v(c[0]+N[0]*r,c[1]+N[1]*r,c[2]+N[2]*r,...N,g*r,0,1/2048,1/2048,1)}));for(let i=0;i<n;i++){const j=(i+1)%n;B.tri(R[0][i],R[0][j],R[1][j]);B.tri(R[0][i],R[1][j],R[1][i])}}
  // a chain of points as a round bar
  function stem(P,r=.02,n=4){for(let i=0;i+1<P.length;i++)rod(P[i],P[i+1],typeof r==='function'?r(i/(P.length-1)):r,n)}
  // a small carved boss, four-sided but softly shaded
  function nub(G,s,h,rs,rh,d,x=0,t=0){const c=Math.cos(t),n=Math.sin(t),T=[[1,0,0],[.8,.62,.62],[0,1,1]],R=T.map(([k,z,w])=>k?[0,1,2,3].map(j=>{const a=j*Math.PI/2+.785,u=Math.cos(a)*rs*k*1.2,v=Math.sin(a)*rh*k*1.2,nu=Math.cos(a)*(1-w*.6),nv=Math.sin(a)*(1-w*.6),l=Math.hypot(nu,nv,.25+w);return B.fv(G,s+u*c-v*n,h+u*n+v*c,x+z*d,(nu*c-nv*n)/l,(nu*n+nv*c)/l,(.25+w)/l,u,v,z?.9:.45)}):[B.fv(G,s,h,x+d,0,0,1,0,0,1)]);for(let j=0;j<4;j++){const k=(j+1)%4;B.tri(R[0][j],R[0][k],R[1][k]);B.tri(R[0][j],R[1][k],R[1][j]);B.tri(R[1][j],R[1][k],R[2][0])}}
  // ornament down a pilaster: scrolled cap, a drop of husks and fruit, each piece undercut
  function orn(G,s,y0,y1,d,w,k=1){if(low){tc(TC2);B.panel(G,s-w*.35,s+w*.35,y0,y1,d+.05);return}const H=y1-y0,n=Math.max(4,Math.round(H/.2));tc();box(G,s-w/2,s+w/2,y1-.1,y1,d,d+.15,'flrb');box(G,s-w*.42,s+w*.42,y1-.16,y1-.1,d,d+.1,'flrb');
    for(const g of[-1,1]){nub(G,s+g*w*.34,y1-.2,.05,.06,.1,d);nub(G,s+g*w*.3,y0+.05,.04,.05,.06,d)}
    for(let i=0;i<n;i++){const t=(i+.5)/n,y=y1-.2-(H-.24)*t,r=w*(.34-.16*t)*(i%2?1:.8);nub(G,s,y,r*.72,.075,.13-.05*t,d);if(i%2===0)for(const g of[-1,1])nub(G,s+g*r*.95,y-.02,r*.45,.05,.07,d,g*.7)}}
  // the terracotta flame vases over the big pilasters
  function vase(x,y,h,k=1){const p=[[.0,0],[.19,0],[.19,.1],[.11,.14],[.09,.2],[.15,.27],[.21,.4],[.215,.52],[.16,.62],[.1,.67],[.12,.7],[.1,.75],[.055,.86],[.075,.93],[.035,1.02],[0,1.1]].map(([r,z])=>[r*k,h+z*k]);B.lathe(x,y,low?p.filter((_,i)=>i%2===0||i===15):p,10)}
  // ================================ upper walls
  const Le=[[8.0,8.67],[8.93,9.6]],PAV=c=>[[c-1.1,c-.57],[c-.4,c+.4,1],[c+.57,c+1.1]],SQ=c=>[[c-1.1,c-.57],[c-.4,c+.4],[c+.57,c+1.1]],CA=1.62,CB=4.86;
  const ops=[],e2=L=>L.map(([a,z,r])=>[e(a),e(z),r]),W_=(d,L,...r)=>{const w=win(F.e,d,e2(L),...r);ops.push([d,w]);return w};
  for(const[y0,y1,yt]of[[23.35,25.72,24.92],[26.88,28.85,28.08],[30.08,31.95,31.15],[33.15,34.95,34.28]])W_(0,Le,y0,y1,yt,{up:2});
  W_(PV,[[.36,.94],[1.1,1.68]],23.35,25.72,24.92);W_(PV,[[4.84,5.42],[5.58,6.16]],23.35,25.72,24.92);
  for(const c of[CA,CB]){W_(PV,PAV(c),26.88,28.85,28.08,{up:1});W_(PV,PAV(c),30.08,31.95,31.15,{up:1});W_(PV,SQ(c),33.15,34.95,34.28)}
  B.R=null;
  bake(true,()=>{brick();at(F.e,e(3));const pv=ops.filter(o=>o[0]===PV).map(o=>o[1].p),pw=ops.filter(o=>o[0]===0).map(o=>o[1].p);
    wall(F.e,e(.05),e(GZ),ZP,ZG,pv,PV);for(const[s,g]of[[.05,'l'],[GZ,'r']])box(F.e,e(s),e(s),0,0,0,0,'');
    B.q(F.e,[e(GZ),ZP,0],[e(GZ),ZP,PV],[e(GZ),ZG,PV],[e(GZ),ZG,0],[1,0,0],'s');B.q(F.e,[e(.05),ZP,0],[e(.05),ZP,PV],[e(.05),ZG,PV],[e(.05),ZG,0],[-1,0,0],'s');
    wall(F.e,0,e(.05),ZP,ZG,[],0);at(F.e,e(9));wall(F.e,e(GZ),e(11.45),ZP,ZG,pw,0);wall(F.e,e(11.45),e(LE),30,ZG,[],0);
    // the corner over the bay
    at(F.c,1);const c3=win(F.c,0,[[.5,1.24],[1.48,2.22]],30.1,31.95,31.15),c4=win(F.c,0,[[.5,1.24],[1.48,2.22]],33.2,34.98,34.3);brick();wall(F.c,0,LC,30,ZG,[c3.p,c4.p]);ops.push([0,c3],[0,c4]);
    // the side to the Court
    at(F.s,4);const sw=[];for(const c of[3.7,7.55])for(const[y0,y1]of[[23.55,25.75],[26.98,28.9],[30.1,32.02],[33.25,35.1]])sw.push(win(F.s,0,[[c-.83,c-.17],[c+.17,c+.83]],y0,y1,0,{r:.16}));brick();wall(F.s,.8,LS,ZP,ZG,sw.map(w=>w.p));wall(F.s,0,.8,30,ZG);for(const w of sw)ops.push([0,w]);
    // party walls and back
    brick([150,112,84]);at(F.w1,3);wall(F.w1,0,F.w1.L,Z0,ZG+.3);wall(F.w2,0,F.w2.L,Z0,ZG+.3);at(F.w3,6);wall(F.w3,0,F.w3.L,Z0,ZG+.3)});
  // the canted bay of the first and second floors
  const bw=[];{const BL=F.b1.L,BF=F.b2.L,BS=F.b3.L;bake(true,()=>{for(const[G,a,z]of[[F.b1,BL-1.02,BL-.3],[F.b2,.44,1.68],[F.b3,.3,1.02]]){const q=[[23.4,25.72,24.82],[26.9,28.92,28.1]].map(([y0,y1,yt])=>win(G,0,[[a,z]],y0,y1,yt,{up:2,t:.08,r:.17}));at(G,G.L/2);tc();wall(G,0,G.L,ZP,30,q.map(w=>w.p));bw.push([0,...q])}});
    for(const[,...q]of bw)for(const w of q)w.draw();
    if(!low)for(const[G,s]of[[F.b1,.2],[F.b2,.2],[F.b2,BF-.2],[F.b3,BS-.2]])fine(G,s,()=>{for(const[y,t]of[[24.0,25.75],[27.35,28.95]]){orn(G,s,y,t,0,.26);tc();box(G,s-.14,s+.14,y-.42,y-.02,0,.1,'flrt');box(G,s-.17,s+.17,y-.05,y+.01,0,.14,'flrtb')}});
    else for(const[G,s]of[[F.b2,.2],[F.b2,BF-.2]])for(const[y,t]of[[23.9,25.75],[27.3,28.95]])orn(G,s,y,t,0,.26);
    // leads, and the balustrade round them
    set(MAT.LEAD,LEAD);poly([C(.2,.58),C(2.33,.6),S(.8,0),C(LC,0),C(0,0),E(11.45,0)].reverse(),30.02);
    bake(true,()=>{tc();for(const G of[F.b1,F.b2,F.b3]){at(G,G.L/2);balustrade(G,G===F.b1?.05:0,G===F.b3?G.L-.05:G.L,30.0,.88,-.02,.2,G===F.b2?[[.13,.13],[G.L-.13,.13]]:G===F.b1?[[.12,.12]]:[[G.L-.12,.12]],.2)}})}
  for(const[,w]of ops)w.draw();
  // ================================ courses that run round the house
  const bayP=d=>[E(11.45),C(.2,.58),C(2.33,.6),S(.8)],pav=(q=0)=>q?[E(-.72,.25),E(-.02,.25),E(-.02,PV),E(GZ+.06,PV),E(GZ+.06,.25),E(7.2,.25),E(7.2)]:[E(-.72),E(.05),E(.05,PV),E(GZ,PV),E(GZ)];
  const STR=y=>[[0,y-.42],[.03,y-.42],[.05,y-.36],[.05,y-.1],[.09,y-.06],[.15,y-.03],[.15,y+.02],[.02,y+.07],[0,y+.07]],THIN=y=>[[0,y],[.04,y],[.06,y+.05],[.03,y+.1],[0,y+.11]];
  const course=(pts,pr,m=()=>tc())=>{m();run(pts,pr,{sel:'hero',tol:.03})};
  const ends=[S(2.42)];
  bake(true,()=>{for(const y of[26.62]){course([...pav(1),...bayP(),...ends],[[0,y-.28],[.04,y-.28],[.05,y-.1],[.09,y-.06],[.15,y-.03],[.15,y+.02],[.02,y+.07],[0,y+.07]])}
    course([...pav(),...bayP(),...ends],STR(29.92).slice(2));course([...pav(),P1,P2,...ends],STR(33.05).slice(2));
    // gutter cornice
    course([...pav(),P1,P2,S(LS)],[[0,35.5],[.05,35.52],[.05,35.68],[.1,35.72],[.13,35.8],[.24,35.9],[.3,35.97],[.3,36.02],[0,36.06]]);
    course([...pav(),P1,P2,S(LS)],[[.16,36.02],[.34,36.02],[.38,36.1],[.38,36.24],[.34,36.3],[.1,36.3]],()=>set(MAT.PLAIN,[30,31,35]))});
  if(!low){for(const y of[29.06,32.24])course([...pav(),...(y<30?bayP():[P1,P2]),...ends],THIN(y));course([...pav(1),...bayP(),...ends],THIN(25.96))}
  tc([150,80,70]);at(F.s,6);for(const y of[26.72,29.84,33.0])box(F.s,2.56,LS,y,y+.2,0,.035,'ftb');
  // ================================ the gabled half: big pilasters, vases, drops, and the aedicule
  for(const s of[-.37,6.84]){at(F.e,e(s));bake(true,()=>{tc();box(F.e,e(s)-.35,e(s)+.35,23.2,26.34,0,.24,'flr')});fine(F.e,e(s),()=>{tc(TC2);for(const[x0,x1,y0,y1]of[[-.25,-.2,23.9,25.75],[.2,.25,23.9,25.75],[-.25,.25,25.75,25.8],[-.25,.25,23.85,23.9]])box(F.e,e(s)+x0,e(s)+x1,y0,y1,.24,.265,'flrtb');tc();mld(F.e,e(s)-.37,e(s)+.37,[[.24,23.2],[.29,23.2],[.29,23.5],[.25,23.56]])});
    tc();at(F.e,e(s));const q=F.e.at(e(s),.13);vase(q[0],q[1],26.7,1.02);
    fine(F.e,e(s),()=>{orn(F.e,e(s)+(s<0?.15:-.12),27.85,28.95,.02,.24);orn(F.e,e(s),30.2,32.15,.02,.3);orn(F.e,e(s),33.3,35.35,.02,.28)});if(low){orn(F.e,e(s),30.2,32.1,0,.3);orn(F.e,e(s),33.3,35.3,0,.3)}}
  {const c=e(3.26),d=PV;at(F.e,c);bake(true,()=>{tc();box(F.e,c-1.12,c+1.12,23.2,25.05,d,d+.16,'flr');
      // apron sweeping out at the foot
      const q=low?4:8;for(const g of[-1,1]){let p=null;for(let i=0;i<=q;i++){const t=i/q,x=c+g*(1.12+.75*(1-Math.sin(t*Math.PI/2))),y=23.2+.57*(1-Math.cos(t*Math.PI/2));if(p){B.q(F.e,[c+g*1.12,p[1],d+.16],[p[0],p[1],d+.16],[x,y,d+.16],[c+g*1.12,y,d+.16],[0,0,1]);B.q(F.e,[p[0],p[1],d],[p[0],p[1],d+.16],[x,y,d+.16],[x,y,d],[g*.7,.7,0],'s')}p=[x,y]}}
      for(const g of[-1,1]){const x=c+g*.92;box(F.e,x-.17,x+.17,23.95,24.95,d+.16,d+.26,'flr')}
      mld(F.e,c-1.18,c+1.18,[[d+.16,24.95],[d+.3,24.97],[d+.3,25.07],[d+.24,25.1],[d+.24,25.22],[d+.32,25.28],[d+.42,25.34],[d+.42,25.42],[d,25.44]]);
      // curved pediment: tympanum and hood
      const n=low?6:14,R=1.12,cy=25.0,A0=.37,P=i=>{const t=A0+(Math.PI-2*A0)*i/n;return[Math.cos(t),Math.sin(t)]};for(let i=0;i<n;i++){const[a0,b0]=P(i),[a1,b1]=P(i+1),V=(u,v,r,z)=>[c+u*r*1.02,cy+v*r*1.02,z];tc();B.q(F.e,[c+a1*R,25.42,d+.14],[c+a0*R,25.42,d+.14],V(a0,b0,R,d+.14),V(a1,b1,R,d+.14),[0,0,1]);
        for(const[r0,z0,r1,z1,nn]of[[R-.1,.14,R-.1,.3,-1],[R-.1,.3,R,.42,0],[R,.42,R+.1,.42,0]])B.q(F.e,V(a1,b1,r0,d+z0),V(a0,b0,r0,d+z0),V(a0,b0,r1,d+z1),V(a1,b1,r1,d+z1),nn?[-(a0+a1)/2,-(b0+b1)/2,0]:[0,0,1],nn?'s':'f',nn?[.5,.5,.8,.8]:null);
        set(MAT.LEAD,[104,110,120]);B.q(F.e,V(a1,b1,R+.1,d+.42),V(a0,b0,R+.1,d+.42),V(a0,b0,R+.13,d-.02),V(a1,b1,R+.13,d-.02),[(a0+a1)/2,(b0+b1)/2,0],'s')}});
    fine(F.e,c,()=>{tc(TC2);for(const[x0,x1,y0,y1]of[[-.68,-.6,23.85,24.85],[.6,.68,23.85,24.85],[-.68,.68,24.85,24.92],[-.68,.68,23.78,23.85],[-.46,-.42,24.05,24.62],[.42,.46,24.05,24.62],[-.46,.46,24.62,24.66],[-.46,.46,24.01,24.05]])box(F.e,c+x0,c+x1,y0,y1,d+.16,d+.2,'flrtb');
      tc();for(const g of[-1,1]){orn(F.e,c+g*.92,24.1,24.9,d+.26,.2);for(const[y,r]of[[23.75,.11],[23.55,.07]])lump(F.e,c+g*(1.12+(y<23.7?.14:0)),y,r,r,.18,d+.12)}
      lump(F.e,c,25.72,.2,.17,.16,d+.14);for(const g of[-1,1]){lump(F.e,c+g*.3,25.66,.16,.1,.11,d+.14,g*-.4);lump(F.e,c+g*.55,25.56,.14,.07,.08,d+.14,g*-.35);lump(F.e,c+g*.17,25.88,.09,.08,.1,d+.14)}
      box(F.e,c-.13,c+.13,25.95,26.3,d+.2,d+.5,'flrtb');lump(F.e,c,26.12,.1,.13,.1,d+.5)})}
  // ================================ attic storey
  roof(X);
  pub(X);
  next(X);
  const cw=ctx.colliders;for(const[a,b]of[[E(-6.85),E(6.3)],[E(7.2),P1],[P2,S(LS)]])cw.push(['w',...a,...b]);cw.push(['w',...C(-.1,-.3),...C(LC,-.3)])
}
// gable, tile-hung slopes, dormers and stacks
function roof(X){const{K,B,low,F,e,E,C,S,LE,LC,LS,brick,tc,pl,win,ZG,PV,orn,rod,nub}=X,{at,set,bake,box,poly,run,mld,wall,fr,slab,fine,lump}=K,zt=38.5,z0=36.2;
  const tile=()=>set(MAT.BRICK,X.TILE),IN=(s,d)=>d;
  // tile-hung faces lean back a hand's breadth
  const face=(G,a,z,d0=-.02,d1=-.34)=>{at(G,(a+z)/2);tile();B.q(G,[a,z0,d0],[z,z0,d0],[z,zt,d1],[a,zt,d1],[0,.13,.99],'f')};
  bake(true,()=>{face(F.e,e(GZ_),e(LE)+.02);face(F.c,-.1,LC+.1);face(F.s,-.05,LS);
    // courses of fish-scale tiles throw a line of shade each
    // leads on top
    set(MAT.LEAD,X.LEAD);at(F.e,e(6));poly([E(-.72,-.3),E(LE,-.36),C(LC,-.3),S(LS,-.3),F.w2.p[0],F.w2.p[1]],zt);
    brick([150,112,84]);at(F.w2,3);for(const G of[F.w1,F.w2,F.w3])B.panel(G,0,G.L,ZG+.3,zt+.25);
  });
  if(!low)for(const[G,a,z]of[[F.e,e(GZ_),e(LE)],[F.c,0,LC],[F.s,0,LS]])fine(G,(a+z)/2,()=>{set(MAT.PLAIN,[86,40,38]);for(let i=1;i<14;i++){const y=z0+i*.165,d=-.02-.32*(y-z0)/(zt-z0);B.q(G,[a,y-.022,d+.014],[z,y-.022,d+.014],[z,y,d+.002],[a,y,d+.002],[0,-.5,.87],'f',[.5,.5,.7,.7])}});
  tc();B.bake=false;run([E(GZ_,-.33),E(LE,-.36),C(LC,-.36),S(LS,-.34)],[[-.02,zt-.06],[.06,zt-.04],[.06,zt+.05],[-.1,zt+.07]],{sel:'hero'});
  // ---- the gable: an attic front with two pairs of lights, its cornice, and the brick triangle above
  const L=[[[.98,1.55],[1.72,2.29]],[[4.2,4.77],[4.94,5.51]]].map(q=>win(F.e,PV-.04,q.map(([a,z])=>[e(a),e(z)]),36.42,37.95,37.28,{up:2}));
  bake(true,()=>{at(F.e,e(3));brick();wall(F.e,e(.02),e(6.5),z0,38.4,L.map(w=>w.p),PV-.04);for(const[s,g]of[[6.5,1],[.02,-1]]){tc();B.q(F.e,[e(s),z0,-.9],[e(s),z0,PV-.04],[e(s),38.5,PV-.04],[e(s),38.5,-.9],[g,0,0],'s')}
    tc();for(const s of[.25,6.27])box(F.e,e(s)-.22,e(s)+.22,z0,38.3,PV-.04,PV+.03,'flr');
    run([E(.02,-.6),E(.02,PV),E(6.5,PV),E(6.5,-.6)],[[-.04,38.22],[.02,38.24],[.02,38.4],[.1,38.48],[.16,38.56],[.24,38.62],[.24,38.72],[-.3,38.78]],{sel:'hero'});
    const g=[[e(1.25),38.7],[e(5.27),38.7],[e(5.27),39.62],[e(3.26),40.62],[e(1.25),39.62]];brick();slab(F.e,g,-.42,-.06);B.q(F.e,[g[0][0],38.7,-.42],[g[1][0],38.7,-.42],[g[2][0],39.62,-.42],[g[4][0],39.62,-.42],[0,0,-1]);
    // stone coping, then the slate roof behind it
    set(MAT.STUCCO,[176,150,134]);const c=[[e(1.15),39.56],[e(3.26),40.62],[e(5.37),39.56]];for(const[p,q]of[[c[0],c[1]],[c[1],c[2]]]){const n=q[1]>p[1]?-.43:.43;B.q(F.e,[p[0],p[1]+.02,0],[q[0],q[1]+.02,0],[q[0],q[1]+.14,0],[p[0],p[1]+.14,0],[0,0,1]);B.q(F.e,[p[0],p[1]+.14,0],[q[0],q[1]+.14,0],[q[0],q[1]+.14,-.5],[p[0],p[1]+.14,-.5],[n,.9,0],'t')}
    set(MAT.SLATE,[96,92,94]);at(F.e,e(3));for(const g1 of[-1,1])B.q(F.e,[e(3.26),40.55,-.4],[e(3.26),40.55,-9],[e(3.26+g1*2.9),38.5,-9],[e(3.26+g1*2.9),38.5,-.4],[g1*.58,.81,0],'t');brick();B.tri(...[[e(.36),38.5],[e(6.16),38.5],[e(3.26),40.55]].map(([s,h])=>B.fv(F.e,s,h,-9,0,0,-1,s,h,1)))});
  for(const w of L)w.draw();fine(F.e,e(6.27),()=>{orn(F.e,e(6.27),36.5,38.1,PV+.03,.3);orn(F.e,e(.25),36.5,38.1,PV+.03,.3);tc();for(const s of[.2,6.32])ball(X,F.e.at(e(s),.05),38.75,.62)});
  // ---- dormers
  const dorm=(G,c,w,two,o={})=>{const d=.02,a=c-w/2,z=c+w/2,hw=w/2+.34,q=win(G,d,two?[[a,c-.14],[c+.14,z]]:[[a,z]],36.42,37.98,0,{r:.14,t:.1});at(G,c);
    bake(true,()=>{tc();wall(G,c-hw,c+hw,z0,38.3,[q.p],d);for(const g of[-1,1]){const s=c+g*hw;B.q(G,[s,z0,-.5],[s,z0,d],[s,38.3,d],[s,38.3,-.5],[g,0,0],'s')}
      mld(G,c-hw-.08,c+hw+.08,[[d-.5,38.2],[d+.03,38.22],[d+.03,38.36],[d+.1,38.42],[d+.2,38.5],[d+.2,38.6],[d-.5,38.66]]);set(MAT.LEAD,X.LEAD);B.q(G,[c-hw,38.64,d],[c+hw,38.64,d],[c+hw,38.5,-2.2],[c-hw,38.5,-2.2],[0,1,0],'t')});q.draw();
    // swept consoles on the flanks
    for(const g of[-1,1]){const s=c+g*(hw+.16);tc();at(G,s);box(G,s-.16,s+.16,z0,36.55,-.4,d-.02,'flrt');if(!low)fine(G,s,()=>{for(const[y,r,x]of[[36.72,.15,.1],[36.98,.1,.06],[37.25,.09,.03],[37.52,.1,.02],[37.78,.13,.0]]){nub(G,s+g*(x-.03),y,r,.17,.16,d-.3);nub(G,s+g*(x-.03),y,r*.6,.12,.2,d-.12)}})}
    // bell-shaped head and ball
    const n=low?2:7,P=[];for(let i=0;i<=n;i++){const t=i/n;P.push([c-.62+.47*Math.pow(t,.55)*(1-.0*t)+.0,38.62+.5*(t<.5?2*t*t:1-2*(1-t)*(1-t))])}const poly_=[...P,...P.slice().reverse().map(([s,y])=>[2*c-s,y])].reverse();tc();slab(G,poly_,d-.22,d-.02);const p=G.at(c,d-.12);ball(X,p,39.1,1)};
  dorm(F.e,e(8.62),.82,0);dorm(F.c,1.34,.9,0);dorm(F.s,3.75,.85,0);dorm(F.s,7.6,1.66,1);
  // ---- stacks
  const stack=(G,a,z,d0,d1,y0,y1,pots,col=X.CH)=>{at(G,(a+z)/2);bake(true,()=>{brick(col);const H=[[d1,y1]];B.box(G,a,z,y0,y1-.4,d0,d1,'flr');B.q(G,[a,y0,d0],[z,y0,d0],[z,y1-.4,d0],[a,y1-.4,d0],[0,0,-1]);for(const[x,h0,h1]of[[.05,y1-.62,y1-.54],[.05,y1-.4,y1-.28],[.1,y1-.28,y1-.14],[.04,y1-.14,y1]]){B.box(G,a-x,z+x,h0,h1,d0-x,d1+x,'flrtb');B.q(G,[a-x,h0,d0-x],[z+x,h0,d0-x],[z+x,h1,d0-x],[a-x,h1,d0-x],[0,0,-1])}});
    const along=z-a>d1-d0;for(let i=0;i<pots;i++){const t=(i+.5)/pots,p=along?G.at(a+(z-a)*t,(d0+d1)/2):G.at((a+z)/2,d0+(d1-d0)*t);set(MAT.PLAIN,[198,190,176]);B.lathe(p[0],p[1],low?[[.13,y1-.02],[.14,y1+.36]]:[[.13,y1-.02],[.12,y1+.28],[.15,y1+.31],[.14,y1+.36],[.05,y1+.34]],low?5:7)}};
  stack(F.s,.22,1.82,-.95,.04,z0,41.0,4);
  // the lower half of the corner stack spreads to the west under a weathering
  bake(true,()=>{at(F.s,2);brick(X.CH);slab(F.s,[[1.82,z0],[2.38,z0],[2.34,37.5],[1.82,38.2]],-.95,.04)});
  stack(F.e,e(6.95),e(7.75),-4.4,-.35,zt-.4,42.2,5);stack(F.e,e(3.0),e(3.8),-3.3,-.6,zt-.2,42.4,4);stack(F.s,9.35,LS-.02,-2.6,-.1,z0,39.6,4);
  // rainwater pipes with their heads
  set(MAT.PLAIN,X.IR);for(const[G,s,d]of[[F.e,e(11.27),.1],[F.s,2.48,.1]]){at(G,s);const p=G.at(s,d);B.lathe(p[0],p[1],[[.055,23.3],[.055,35.5]],low?5:8);B.box(G,s-.11,s+.11,35.42,35.78,.0,.22,'flrtb');if(!low)for(const y of[25.9,29,32.2,35])B.box(G,s-.09,s+.09,y,y+.06,0,.17,'flrtb')}
  for(const[G,s]of[[F.e,e(10.2)],[F.e,e(6.9)],[F.c,2.52],[F.s,5.6],[F.s,9.1]]){const a=G.at(s,.02),b=G.at(s,-.24);at(G,s);rod([a[0],a[1],36.2],[b[0],b[1],38.5],.045,5)}
}
const GZ_=6.5;
function ball(X,p,h,k){const q=[[.16,0],[.1,.07],[.07,.13],[.13,.2],[.175,.3],[.175,.4],[.12,.5],[.04,.56],[0,.57]].map(([r,z])=>[r*k,h+z*k]);X.tc();X.B.lathe(p[0],p[1],q,X.low?7:12)}
