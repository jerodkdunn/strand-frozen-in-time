// Great Portland Street Station (C. W. Clark, 1930), survey building 28908, with its three canopies (28906, 28907, 28909).
// An island of cream faience: two round ends, three flat fronts standing a little forward, shops in the round parts, a low slate roof.
// Plan, openings and heights measured on street photographs with solved cameras. Metres above sea level.
import{MAT,Frame}from'./builder.js?v=bfe8897f';
import{openRing}from'./lm_picc_kit.js?v=bfe8897f';
import{ug,claim,NAVY,IVORY,BLACK,IRON,E}from'./lm_ug_kit.js?v=bfe8897f';
export const NUM=[28908,28906,28907,28909];
const C=-1477.87,R=10.05,YS=1546.5,YN=1552.7,PI=Math.PI,rad=a=>a*PI/180;
const P0=(y,a,r=R)=>[C+Math.cos(a)*r,y+Math.sin(a)*r];
const arcP=(y,a0,a1,n,r)=>Array.from({length:n+1},(_,i)=>P0(y,rad(a0+(a1-a0)*i/n),r));
const A1=[-1467.5,1544.7],A2=[-1467.55,1552.1],N1=[-1472.54,1561.5],N2=[-1483.19,1561.5],W1=[-1488.2,1553.45],W2=[-1488.2,1546];
const OUT=[A1,A2,...arcP(YN,0,58,6),N1,N2,...arcP(YN,122,176,6),W1,W2,...arcP(YS,182,350,16)];
export function plan(ctx){
  const D=ctx.D;ctx.gpRings=NUM.map(i=>D.b.find(b=>b.i===i)).filter(Boolean).map(b=>ctx.un(b.p));ctx.gpRings.slice(1).forEach(q=>openRing(D,q));
  claim(ctx,NUM,'portgt',[OUT,[[-1467.4,1545.6],[-1465.1,1547],[-1465.1,1550.8],[-1467.5,1552.1]]])}
export function build(ctx){
  const K=ug(ctx),{B,low,set,bake,fr,at,fine,mld,run,op,wall,jamb,back,pane,arc,ring,disc,box,slab,poly,slope,pl,blocks,say}=K;
  B.R=null;B.ao=1;B.flag=0;B.emis=0;
  const FA=[196,174,151],FA2=[206,185,162],GAP=[118,102,86],GR=[14,118,40],PLB=[22,23,24],G=28.5,BOT=27.9,PL=29.2,AR=32.28,ST=33.0,S1=33.55,SI=34.04,HE=35.43,CO=35.6,PA=36.5;
  const sayW=(F,t,c,y,H,d,col,w,f='hum')=>{const q=ctx.txt(t,f);if(q)say(F,t,c,y,H,d,col,f,w/(q.w/64*H))};
  const sayC=(F,t,c,y,H,d,cl,w,f)=>{const g=fr(F.at(c-w/2-.05,d).slice(0,2),F.at(c+w/2+.05,d).slice(0,2));at(F,c);sayW(g,t,g.L/2,y,H,.02+w*w/80,cl,w,f);at(F,c)};
  // round wall: a path of short straight pieces; its baked light covers y0..y1
  const round=pts=>{const F=new Frame(pts),r=B.rect(F.L,PA-BOT,.9);r.y0=BOT;r.pts=F.p;F.R=r;return F};
  const k=low?.5:1,CNE=round([[C+R,1552.1],...arcP(YN,0,58,14*k)]),CNW=round(arcP(YN,122,175.7,14*k)),CS=round(arcP(YS,181.8,350.5,44*k));
  const FE=fr(A1,A2,BOT,PA),FN=fr(N1,N2,BOT,PA),FW=fr(W1,W2,BOT,PA),RD=[.9,1.1,.9];
  // ---- mouldings, the same all the way round
  const STR=[[0,ST],[.05,33.02],[.08,33.1],[.34,33.2],[.4,33.22],[.4,33.38],[.37,33.42],[.12,33.5],[.06,S1],[0,S1]],COR=[[0,CO],[.05,35.63],[.07,35.7],[.22,35.73],[.25,35.76],[.25,35.84],[.22,35.89],[.04,35.94],[0,35.95]],ARC=[[0,AR],[.03,AR],[.03,32.35],[.06,32.37],[.06,32.42],[0,32.43]],PAR=[[0,35.95],[0,PA-.03],[.015,PA-.03],[.015,PA],[-.3,PA],[-.3,36.0]];
  // ---- upper floor
  const wop=c=>op(c,1.1,SI,HE),BL={bw:.56,bh:.3,v:.35,j:.8,off:.02};
  function win(F,c,i){const p=wop(c),d=-.2;at(F,c);pl(FA);jamb(F,p,0,d);pane(F,p,d-.02,4,IVORY,{fw:1,seed:(i*67+31)&255});
    pl([222,220,208]);const f=d+.04,t=.035,a=p.a,z=p.z;box(F,a,a+t,SI,HE,d,f,'flr');box(F,z-t,z,SI,HE,d,f,'flr');box(F,a,z,SI,SI+t*1.3,d,f,'ft');box(F,a,z,HE-t,HE,d,f,'fb');for(const x of[a+.2,z-.2])box(F,x-t/2,x+t/2,SI,HE,d,f+.01,low?'f':'flr');for(const y of[SI+.15,HE-.27])box(F,a,z,y-t/2,y+t/2,d,f+.012,low?'f':'ftb');if(!low)box(F,c-.012,c+.012,SI+.16,HE-.28,d,f-.01,'f');
    pl(FA2);bake(true,()=>{for(const[x,y]of[[a-.13,a],[z,z+.13]])box(F,x,y,SI-.02,HE+.13,0,.05,'flr');box(F,a,z,HE,HE+.13,0,.05,'fb');box(F,a-.17,z+.17,SI-.14,SI-.03,0,.09,'flrtb')});
    if(!low){at(F,c,'hi');pl(FA);for(const[x,y]of[[a-.035,a],[z,z+.035]])box(F,x,y,SI,HE+.035,.05,.07,'flr');box(F,a-.035,z+.035,HE,HE+.035,.05,.07,'fb');box(F,a-.16,z+.16,HE+.12,HE+.16,0,.08,'flrtb')}}
  // sunk panel: a raised frame with a small cap and sill
  function sunk(F,a,z){const c=(a+z)/2;at(F,c);pl(FA2);if(!low)bake(true,()=>{box(F,a-.03,z+.03,SI-.14,SI-.07,0,.07,'flrtb');box(F,a-.03,z+.03,HE+.08,HE+.15,0,.06,'flrtb')});fine(F,c,()=>{for(const[x,y]of[[a,a+.045],[z-.045,z]])box(F,x,y,SI-.06,HE+.08,.012,.04,'flr');box(F,a,z,HE+.03,HE+.08,.012,.04,'fb');box(F,a,z,SI-.06,SI-.02,.012,.04,'ft')})}
  function upper(F,cs,pans,i0=0){const O=cs.map(wop);at(F,F.L/2);bake(true,()=>{pl(FA);wall(F,0,F.L,S1,CO,O)});if(!low)blocks(F,0,F.L,S1,CO,O,FA,{...BL,seed:i0+9});cs.forEach((c,i)=>win(F,c,i+i0));for(const[a,z]of pans)sunk(F,a,z)}
  const between=(cs,w)=>cs.slice(1).map((c,i)=>[(c+cs[i])/2-w/2,(c+cs[i])/2+w/2]);
  function round_(F,cs,w,ends,seed){const L=F.L;upper(F,cs,[...between(cs,w).filter((_,i)=>cs[i+1]-cs[i]>2.1),...ends],seed);at(F,L/2);pl(FA);bake(true,()=>{mld(F,0,L,COR,{tol:.03});mld(F,0,L,PAR,{tol:.01});B.panel(F,0,L,AR,ST)});if(!low){blocks(F,0,L,35.95,PA-.03,[],FA,{...BL,bh:.26,seed:seed+3});blocks(F,0,L,32.43,ST,[],FA,{...BL,off:.026,bw:.9,bh:.57,seed:seed+5})}}
  // ---- a flat front: banded corners above, channelled stone below with a round arch and two square openings
  const fronts=[];
  function front(F,ret,o){const L=F.L,c=o.c,ra=.9,sp=31.02,OH=31.33,sq=o.sq,OP=[op(c,2*ra,BOT,sp+ra,ra,{n:low?8:18}),...sq.map(([a,z])=>op((a+z)/2,z-a,BOT,OH))];
    const t=[F.tx,F.ty],n=[F.nx,F.ny],A=F.at(0,0),Z=F.at(L,0),bk=(p,e)=>[p[0]-n[0]*e,p[1]-n[1]*e],path=[bk(A,ret[0]),[A[0],A[1]],[Z[0],Z[1]],bk(Z,ret[1])],RL=fr(path[0],path[1]),RR=fr(path[2],path[3]);
    upper(F,o.w,o.pans,o.seed);at(F,L/2);pl(FA);bake(true,()=>{for(const p of[COR,PAR,STR,ARC])run(path,p,{sel:'hero',tol:.03});B.panel(F,0,L,AR,ST);for(const g of[RL,RR]){at(g,g.L/2);B.panel(g,0,g.L,BOT,CO)}});
    if(!low){blocks(F,0,L,35.95,PA-.03,[],FA,{...BL,bh:.26,seed:o.seed});blocks(F,0,L,32.43,ST,[],FA,{...BL,off:.026,bw:.9,bh:.57,seed:o.seed+1})}
    // parapet: a step up, then a very flat gable
    {const[a,z]=o.step,m=(a+z)/2,q=[[a,PA-.02],[z,PA-.02],[z,PA+.24],[m+.4,PA+.42],[m-.4,PA+.42],[a,PA+.24]];at(F,m);pl(FA);slab(F,q,-.3,0);const g=fr(F.at(L,-.3).slice(0,2),F.at(0,-.3).slice(0,2));slab(g,q.map(p=>[L-p[0],p[1]]),-.02,0,{edge:false});fine(F,m,()=>{pl(GAP);B.panel(F,a,z,PA+.1,PA+.108,.004);for(let s=a+.55,i=0;s<z-.2;s+=.3,i++)B.panel(F,s,s+.007,i%2?PA:PA+.1,i%2?PA+.1:PA+.24,.004)})}
    // banded corners of the upper floor, on the front and round on the returns
    for(const[g,a,z]of[[F,0,.52],[F,L-.52,L],[RL,Math.max(0,RL.L-.5),RL.L],[RR,0,Math.min(.5,RR.L)]]){at(g,(a+z)/2);pl(FA2);bake(true,()=>{for(let i=0;i<7;i++){const y=S1+.06+i*.285,w=i%2?.0:.07,x0=a===0?a:a+(.07-w),x1=a===0?z-(.07-w):z;if(low){if(!i)box(g,a,z,S1,CO,0,.05,'f')}else B.box(g,x0-(a?0:.05),x1+(a?.05:0),y,y+.25,0,.05,'flrtb')}})}
    // channelled lower wall
    at(F,c);const dg=-.045;bake(true,()=>{pl(low?FA:GAP);wall(F,0,L,PL,low?AR:AR+.08,OP,low?0:dg);pl(PLB);wall(F,0,L,BOT,PL,OP,0)});
    const row=(a,z,y0,y1)=>{if(z-a<.03)return;at(F,(a+z)/2);B.box(F,a,z,y0,y1,dg,0,'flrtb')},g=.014,rows=8,bh=(OH-PL)/rows;
    if(!low){pl(FA);const clear=[...OP].sort((p,q)=>p.a-q.a);for(let i=0;i<rows;i++){const y0=PL+i*bh+g,y1=PL+(i+1)*bh-g;let x=0;for(const p of clear){let a=p.a,z=p.z;if(p.r>.1&&y0>sp){const h=Math.sqrt(Math.max(0,ra*ra-(y0-sp)**2));a=c-h;z=c+h}row(x,a,y0,y1);x=z}row(x,L,y0,y1)}
      // over the arch: the stones turn from level courses into a fan
      const J=[[.345,1.42,31.33],[.5,1.36,31.6],[.72,1.1,31.88],[.96,.86,32.15],[1.2,.5,AR],[1.42,.17,AR]];
      for(const m of[-1,1]){for(let i=0;i<J.length-1;i++){const[t0,e0,y0]=J[i],[t1,e1,y1]=J[i+1],far=m<0?c:L-c,q=[];const pa=(t,r)=>[Math.cos(t)*r,sp+Math.sin(t)*r];const a0=pa(t0,ra),a1=pa(t1,ra),am=pa((t0+t1)/2,ra);
          if(i<3)q.push([far,y0+g],[far,y1-g],[e1,y1-g],[a1[0]+.005,a1[1]-g],am,[a0[0]+.01,a0[1]+g],[e0,y0+g]);else if(i===3)q.push([far,y0+g],[far,y1-g],[e1+g,y1-g],[a1[0]+g,a1[1]-g*.4],am,[a0[0]+.01,a0[1]+g],[e0,y0+g]);else q.push([e0-g,y0-g],[a0[0]-g*.6,a0[1]+g*.5],am,[a1[0]+g,a1[1]],[e1+g,y1-g]);
          at(F,c+m*.9);slab(F,q.map(p=>[c+m*p[0],p[1]]),dg,0)}}}
    // keystones
    at(F,c);pl(FA2);slab(F,[[c-.12,sp+ra-.03],[c+.12,sp+ra-.03],[c+.19,AR],[c-.19,AR]],-.05,.07);if(!low)slab(F,[[c-.07,sp+ra+.03],[c+.07,sp+ra+.03],[c+.13,AR-.05],[c-.13,AR-.05]],.07,.1);
    for(const[a,z]of sq){const m=(a+z)/2;at(F,m);slab(F,[[m-.13,OH-.05],[m+.13,OH-.05],[m+.19,OH+.42],[m-.19,OH+.42]],-.05,.06);if(!low){slab(F,[[m-.07,OH],[m+.07,OH],[m+.12,OH+.36],[m-.12,OH+.36]],.06,.09);box(F,m-.19,m+.19,OH+.37,OH+.42,0,.1,'flrtb')}}
    for(const p of OP){at(F,(p.a+p.z)/2);pl(FA);bake(true,()=>jamb(F,{...p,y0:PL},0,-.3,{sill:0}));pl(PLB);for(const[x,s]of[[p.a,1],[p.z,-1]])B.q(F,[x,BOT,0],[x,BOT,-.3],[x,PL,-.3],[x,PL,0],[s,0,0],'s')}
fronts.push([F,OP]);return OP}
  // walled-up opening
  const shut=(F,p,d=-.28)=>{at(F,(p.a+p.z)/2);bake(true,()=>{pl(FA.map(v=>v*.94));back(F,{...p,y0:PL},d,.85);pl(PLB);B.panel(F,p.a,p.z,BOT,PL,d+.03);box(F,p.a,p.z,PL-.01,PL,d,d+.03,'t')});fine(F,(p.a+p.z)/2,()=>{pl(GAP);for(let y=PL+.3;y<p.y1-.15;y+=.305){const h=p.r>.1&&y>p.y1-p.r?Math.sqrt(p.r**2-(y-p.y1+p.r)**2):(p.z-p.a)/2,c=(p.a+p.z)/2;B.panel(F,c-h,c+h,y,y+.006,d+.006);const o=Math.round(y*3.3)%2?.14:-.16;if(h>.3)B.panel(F,c+o,c+o+.006,y-.3,y,d+.006)}})};
  const OE=front(FE,[.55,.55],{c:3.72,sq:[[.86,1.96],[5.48,6.6]],w:[2.39,5.05],pans:[[.68,1.52],[3.28,4.16],[5.92,6.76]],step:[1.15,6.3],seed:11}),ON=front(FN,[.6,.6],{c:5.33,sq:[[1.5,2.9],[7.76,9.16]],w:[2.1,4.29,6.52,8.73],pans:[[.66,1.24],[2.88,3.5],[5.1,5.72],[7.32,7.94],[9.44,10.0]],step:[1.6,9.05],seed:23}),OW=front(FW,[.5,.5],{c:3.72,sq:[[.92,2.02],[5.45,6.58]],w:[2.33,4.87],pans:[[.66,1.48],[3.17,4.03],[5.72,6.76]],step:[1.15,6.3],seed:37});
  // ---- rounds
  const wNE=[1.8,4.1,6.62,9.1],wNW=[1.5,3.86,6.14,8.35],wS=[2.3,4.85,7.4,9.95,12.48,15.07,16.95,19.6,22.25,24.94,27.4];
  round_(CNE,wNE,.66,[[.45,.95],[9.97,10.5]],51);round_(CNW,wNW,.6,[[.2,.62],[9.12,9.38]],67);round_(CS,wS,.84,[[.65,1.45],[13.62,14.22],[17.8,18.4],[28.25,29.05]],83);
  for(const[F,skip]of[[CNE,null],[CNW,null],[CS,[13.4,18.4]]])for(const[a,z]of skip?[[0,skip[0]],[skip[1],F.L]]:[[0,F.L]]){at(F,(a+z)/2);pl(FA);bake(true,()=>{mld(F,a,z,STR,{tol:.03});mld(F,a,z,ARC,{tol:.03})})}
  // the middle of the south side stands forward under the string course
  {const F=CS,a=13.4,z=18.4,q=.12;at(F,(a+z)/2);pl(FA);bake(true,()=>{mld(F,a,z,STR.map(([d,h])=>[d+q,h]),{tol:.03});mld(F,a,z,ARC.map(([d,h])=>[d+q,h]),{tol:.03});box(F,a,z,AR,ST,0,q,'flr')});if(!low)blocks(F,a,z,32.43,ST,[],FA,{...BL,off:.026,bw:.9,bh:.57,seed:3,d:q})}
  // ---- ground floor of the round parts
  const sh=(a,z,y1=AR,y0=BOT)=>op((a+z)/2,z-a,y0,y1),OS=[sh(1.05,8.75),sh(10.5,12.1,31.72,29.55),sh(19.65,21.25,31.72,29.55),sh(23.3,28.85)],OM=[sh(13.75,18.05,31.9)];
  {const F=CS;for(const[a,z,d,O]of[[0,13.4,0,OS],[18.4,F.L,0,OS],[13.4,18.4,.12,OM]]){at(F,(a+z)/2);bake(true,()=>{pl(FA);if(d)box(F,a,z,BOT,AR,0,d,'lr');wall(F,a,z,BOT,AR,O,d)});if(!low)blocks(F,a,z,28.3,AR,O.filter(p=>p.a>=a&&p.z<=z),FA,{...BL,seed:a*3|0,d:d?d+.002:0})}
    for(const p of[...OS,...OM]){at(F,(p.a+p.z)/2);pl(FA);bake(true,()=>{for(const[x,s]of[[p.a,1],[p.z,-1]])B.q(F,[x,p.y0,p===OM[0]?.12:0],[x,p.y0,-.35],[x,p.y1,-.35],[x,p.y1,p===OM[0]?.12:0],[s,0,0],'s',[.8,.5,.5,.8]);box(F,p.a,p.z,p.y1,p.y1+.02,-.35,p===OM[0]?.12:0,'b')})}
    for(const p of[OS[1],OS[2]]){at(F,(p.a+p.z)/2);pl(FA2);bake(true,()=>{for(const[x,y]of[[p.a-.12,p.a],[p.z,p.z+.12]])box(F,x,y,p.y0,p.y1+.12,0,.05,'flr');box(F,p.a,p.z,p.y1,p.y1+.12,0,.05,'fb');box(F,p.a-.16,p.z+.16,p.y0-.1,p.y0,-.3,.09,'flrtb')});pl([30,31,33]);box(F,p.a,p.z,p.y0,p.y0+.06,-.25,-.2,'ft');sroom(F,p.a,p.z,p.y0,p.y1,-.24,-1.9,{lamps:1});box(F,p.a,p.z,31.1,31.15,-.24,-.2,low?'f':'ftb')}}
  // room seen through shop glass; follows the curve
  function sroom(F,a,z,y0,y1,d,D,o={}){const c=(a+z)/2,w=o.wall||[70,58,48];at(F,c);bake(true,()=>{pl(w);B.panel(F,a,z,y0,y1,D,[.4,.4,.5,.5]);for(const[s,g]of[[a,1],[z,-1]])B.q(F,[s,y0,d],[s,y0,D],[s,y1,D],[s,y1,d],[g,0,0],'s',[.45,.3,.4,.5]);pl([72,62,52]);box(F,a,z,y0-.02,y0,D,d,'t',.5);pl([96,90,80]);box(F,a,z,y1,y1+.02,D,d,'b')});
    if(!low){at(F,c,'hi');if(o.shelf)for(let y=y0+.25;y<y1-.3;y+=.42){pl([170,166,156]);box(F,a+.1,z-.1,y-.02,y,d-.4,d-.12,'ftb');let i=0;for(let s=a+.22;s<z-.2;s+=.17,i++){pl(i%3?[28,24,22]:[92,58,34]);box(F,s-.05,s+.05,y,y+.1,d-.36,d-.14,'flrt')}}
      if(o.lamps){for(let s=a+.5,i=0;s<z-.25;s+=1.05,i++){const p=F.at(s,d-.7-.35*(i%2));pl([240,214,164]);B.emis=150;B.lathe(p[0],p[1],[[.01,y1-.72],[.1,y1-.66],[.1,y1-.56],[.02,y1-.5]],7);B.emis=0;pl([86,62,42]);box(F,s-.28,s+.28,y0+.62,y0+.67,d-1.1,d-.55,'flrt');box(F,s-.03,s+.03,y0,y0+.62,d-.85,d-.8,'flr')}}}
    at(F,c);set(MAT.PLAIN,[70,84,90],13);B.M=B.mesh('clear');B.panel(F,a,z,y0,y1,d);B.flag=0;at(F,c)}
  // sloping blind with a short hanging edge
  function blind(F,a,z,h0,d0,h1,d1,col,v=.16,trim){const c=(a+z)/2,br=F.breaks(a,z),l=Math.hypot(h0-h1,d1-d0),n=[0,(d1-d0)/l,(h0-h1)/l];at(F,c);for(let i=0;i<br.length-1;i++){const s=br[i],t=br[i+1];pl(col);B.q(F,[s,h1,d1],[t,h1,d1],[t,h0,d0],[s,h0,d0],n);pl(col.map(x=>x*.6));B.q(F,[s,h1,d1-.01],[t,h1,d1-.01],[t,h0-.03,d0],[s,h0-.03,d0],n.map(x=>-x),'f',[.6,.6,.4,.4])}
    pl(col);B.panel(F,a,z,h1-v,h1,d1);pl(col.map(x=>x*.6));const g=fr(F.at(z,d1-.012).slice(0,2),F.at(a,d1-.012).slice(0,2));if(F.L<1)B.panel(g,0,g.L,h1-v,h1);for(const[s,m]of[[a,-1],[z,1]]){pl(col);for(const q of[1,-1])B.q(F,[s+m*q*.004,h1,d0],[s+m*q*.004,h1,d1],[s+m*q*.004,h0,d0],[s+m*q*.004,h0,d0],[m*q,0,0],'s')}if(trim){pl(trim);box(F,a,z,h1-.015,h1+.02,d1-.02,d1+.02,'ftb')}}
  // dark shop front with its sign board: posts at the given places, stall riser, glass
  function shop(F,a,z,o){const d=-.3,y1=o.y1||31.35,col=o.col||[24,26,28],c=(a+z)/2;at(F,c);pl(col);box(F,a,z,BOT,29.05,d-.1,d+.06,'ft');sroom(F,a,z,29.05,y1,d,-2.3,{lamps:1});for(const s of o.posts)box(F,s-.045,s+.045,29.05,y1,d,d+.07,low?'f':'flr');pl(o.sign||[14,16,18]);box(F,a,z,y1,AR-.012,d-.1,-.06,'fb');pl(o.edge||[90,92,92]);for(const y of[y1,AR-.1])box(F,a,z,y,y+.045,-.06,-.03,'ftb')}
  // south-west restaurant: open passage, dark front, red blind
  {const F=CS;shop(F,2.5,8.75,{posts:[2.55,3.9,5.3,6.9,8.7],edge:[24,96,104]});at(F,1.8);pl([14,16,18]);box(F,1.05,2.5,31.35,AR-.012,-.4,-.06,'fb');pl([24,96,104]);for(const y of[31.35,AR-.05])box(F,1.05,2.5,y,y+.045,-.06,-.03,'ftb');deep(F,1.05,2.5,30.8);pl([30,32,34]);box(F,1.05,2.5,30.8,31.35,-.4,-.2,'fb');pl([206,202,190]);for(const s of[1.14,2.44])box(F,s-.05,s+.05,BOT,30.85,-.3,-.18,'flr');box(F,1.1,2.5,30.78,30.86,-.3,-.18,'ftb');blind(F,2.35,8.4,31.5,0,31.0,.75,[92,24,30],.1,[214,210,200]);sayC(F,'CAFE',2.95,31.84,.24,-.045,[92,190,190],.5);
    // middle: navy blind over an open front
    shopM();
    // south-east: coffee shop and a passage under a cream board
    shop(F,23.3,27.0,{posts:[23.36,24.6,25.9,26.95],sign:[12,28,26]});deep(F,27.0,28.85,31.3);at(F,27.9);pl([214,206,186]);box(F,27.0,28.84,31.3,AR-.02,-.3,-.05,'flrb');blind(F,23.2,27.15,31.5,-.05,31.28,.3,[30,30,34],.1,[206,206,200]);sayC(F,'CAFE AND BISTRO',25.1,31.82,.27,-.045,[214,214,200],2.3);pl([24,26,28]);at(F,27);box(F,26.92,27.06,BOT,31.3,-2,-.1,'flr')}
  function deep(F,a,z,y1){at(F,(a+z)/2);bake(true,()=>{pl([40,38,36]);B.panel(F,a,z,BOT,y1,-2.2,[.4,.4,.3,.3]);for(const[s,g]of[[a,1],[z,-1]])B.q(F,[s,BOT,-.1],[s,BOT,-2.2],[s,y1,-2.2],[s,y1,-.1],[g,0,0],'s',[.6,.35,.3,.5]);box(F,a,z,y1,y1+.02,-2.2,-.1,'b');set(MAT.YORK,[128,124,116]);box(F,a,z,G-.02,G+.03,-2.2,0,'t',.7)})}
  function shopM(){const F=CS,a=13.75,z=18.05;at(F,15.9);bake(true,()=>{set(MAT.YORK,[116,108,98]);box(F,a,z,G,G+.05,-3.4,.1,'ft',.7)});sroom(F,a+.02,z-.02,G+.05,31.9,-1.0,-3.4,{lamps:1,wall:[92,64,42]});at(F,15.9);pl(FA);for(const[s,g]of[[a,1],[z,-1]])B.q(F,[s,BOT,-.35],[s,BOT,-1],[s,31.9,-1],[s,31.9,-.35],[g,0,0],'s',[.6,.4,.4,.5]);box(F,a,z,31.9,31.92,-1,-.35,'b');pl([40,34,30]);for(const s of[13.85,14.9,16.9,17.95])box(F,s-.04,s+.04,G,31.9,-1,-.93,'flr');box(F,a,z,30.9,30.96,-1,-.93,'f');
    blind(F,12.75,18.55,32.05,.14,31.2,1.25,[17,28,54],.18,[206,210,214]);sayC(F,'RESTAURANT',15.7,31.1,.14,1.256,[220,222,226],1.3)}
  // ---- columned shop bays of the two northern rounds
  const col=(F,s,d=-.3)=>{const p=F.at(s,d);at(F,s);pl(FA2);B.lathe(p[0],p[1],low?[[.25,28.7],[.22,32.05],[.3,32.28]]:[[.31,28.72],[.325,28.77],[.31,28.84],[.265,28.88],[.25,28.94],[.246,30],[.22,31.9],[.24,31.93],[.24,31.97],[.22,31.99],[.225,32.08],[.3,32.16],[.3,32.18]],low?8:18);const g=fr(F.at(s-.32,d+.32).slice(0,2),F.at(s+.32,d+.32).slice(0,2)),w=g.L;at(g,w/2);box(g,0,w,32.18,AR,-.64,0,'flrb');box(g,-.02,w+.02,BOT,28.72,-.66,.02,'flrt');fine(F,s,()=>{pl(GAP);for(let y=29.45;y<31.8;y+=.5)B.lathe(p[0],p[1],[[.252-(y-29)*.0105,y],[.252-(y-29)*.0105,y+.007]],14)})};
  function bays(F,cols,pil,gaps){const L=F.L;at(F,L/2);bake(true,()=>{pl(FA.map(v=>v*.92));for(const[a,z,d]of gaps)box(F,a,z,BOT,AR,d-.5,d,'flr');pl(FA);for(const[a,z]of pil){at(F,(a+z)/2);box(F,a,z,BOT,AR,-.95,-.42,'flr');if(!low){box(F,a-.03,z+.03,32.16,AR,-.95,-.38,'flrb');box(F,a-.02,z+.02,28.7,28.86,-.95,-.39,'flrt')}}for(const[a,z]of[[0,pil[0][0]],[pil[pil.length-1][1],L]])if(z-a>.02)box(F,a,z,BOT,AR,-.95,-.42,'flr');pl(FA.map(v=>v*.9));box(F,0,L,AR,AR+.02,-.95,0,'b');set(MAT.YORK,[142,136,126]);box(F,0,L,G-.1,G+.06,-.95,-.05,'ft')});bake(true,()=>{pl(FA.map(v=>v*.9));for(const[x,g]of[[.004,1],[L-.004,-1]])B.q(F,[x,BOT,0],[x,BOT,-1],[x,AR,-1],[x,AR,0],[g,0,0],'s',[.7,.45,.4,.6])});for(const s of cols)col(F,s)}
  bays(CNW,[1.27,4.84,5.5,9.0],[[.2,.75],[4.56,5.76],[9.3,9.42]],[[.7,1.8,-.36],[8.6,9.415,-.6]]);bays(CNE,[.62,4.3,4.96,8.75],[[0,.4],[4.02,5.24],[9.1,9.7]],[[9.65,10.765,-.45]]);
  // north-west: the green shoe shop, one canted window and one shop door beside a show case
  {const F=CNW,P=(s,d)=>F.at(s,d).slice(0,2),green=(c=1)=>pl(GR.map(v=>v*c));
    const J=[fr(P(1.76,-.3),P(3.88,.02)),fr(P(3.88,.02),P(4.5,-.5))];J.forEach((g,j)=>{const L=g.L;at(g,L/2);green();box(g,0,L,BOT,29.22,-.1,0,'f');box(g,-.02,L+.02,29.2,29.27,-.1,.04,'ft');box(g,0,L,31.5,32.16,-.1,.03,'fb');box(g,0,L,31.02,31.1,-.08,.03,'ftb');for(const s of j?[.03,L-.03]:[.03,L*.52,L-.03])box(g,s-.035,s+.035,29.27,31.5,-.08,.02,'flr');if(!low)for(const y of[29.85,30.42])box(g,0,L,y-.014,y+.014,-.06,.01,'ftb');const M=B.M;set(MAT.PLAIN,[70,84,90],13);B.M=B.mesh('clear');B.panel(g,0,L,29.27,31.5,-.05);B.M=M;B.flag=0});
    {const p=P(3.88,.0);at(F,3.1);green();B.lathe(p[0],p[1],[[.055,BOT],[.055,32.16]],low?4:8)}at(F,3.1);green(.8);poly([P(1.76,-.3),P(3.88,.02),P(4.5,-.5),P(4.5,-1),P(1.76,-1)],32.16);bake(true,()=>{pl([176,172,160]);B.panel(F,1.76,4.5,29.2,31.6,-1.5,[.6,.6,.7,.7]);for(const[s,g]of[[1.78,1],[4.48,-1]])B.q(F,[s,29.2,-.35],[s,29.2,-1.5],[s,31.6,-1.5],[s,31.6,-.35],[g,0,0],'s',[.7,.5,.5,.7]);pl([120,112,98]);poly([P(1.76,-.3),P(3.88,0),P(4.5,-.5),P(4.5,-1.5),P(1.76,-1.5)],29.24);poly([P(1.76,-.3),P(3.88,0),P(4.5,-.5),P(4.5,-1.5),P(1.76,-1.5)],31.56,-1)});
    if(!low)((f)=>f())(()=>{for(const y of[29.5,29.95]){pl([188,186,178]);box(F,1.95,4.2,y-.02,y,-1.0,-.65,'ftb');for(let s=2.05,i=0;s<4.1;s+=.15,i++){pl(i%4?[26,22,20]:[104,62,36]);box(F,s-.045,s+.045,y,y+.1,-.95,-.68,'flrt')}}});
    {const g=J[0];fine(g,1,()=>{pl([232,234,228]);B.panel(g,g.L*.5-.62,g.L*.5+.62,31.56,31.76,.036);sayW(g,'SHOE REPAIRS',g.L*.5,31.66,.15,.04,[24,26,24],1.1);ring(g,g.L*.5,31.96,.13,.16,.03,.045,18)})}
    const d=-.62;at(F,7.05);green();box(F,5.78,8.66,31.35,32.2,d-.1,-.4,'fb');for(const s of[5.83,6.5,7.98,8.6])box(F,s-.05,s+.05,BOT,31.35,d-.06,d+.06,'flr');box(F,5.78,6.5,31,31.1,d,d+.05,'ftb');box(F,5.86,6.45,BOT,29.1,d-.03,d+.02,'f');box(F,7.94,8.66,BOT,29.25,d-.05,d+.04,'ft');
    sroom(F,5.8,8.62,G+.05,31.35,d-.02,-2.2,{wall:[190,188,180],shelf:0});
    const q=[P(6.54,d),P(6.66,-.05),P(7.84,-.05),P(7.98,d)];for(let i=0;i<3;i++){const g=fr(q[i],q[i+1]);at(g,g.L/2);green();box(g,0,g.L,BOT,29.1,-.05,0,'f');box(g,-.02,g.L+.02,29.07,29.13,-.05,.03,'ft');box(g,0,g.L,30.66,31.5,-.05,0,'fb');for(const s of[.02,g.L-.02])box(g,s-.02,s+.02,29.1,30.7,-.03,.01,'flr');const M=B.M;set(MAT.PLAIN,[70,84,90],13);B.M=B.mesh('clear');B.panel(g,0,g.L,29.1,30.66,-.02);B.M=M;B.flag=0}
    at(F,7.25);green(.8);poly(q,31.5);bake(true,()=>{pl([186,184,174]);B.panel(F,6.6,7.93,29.1,30.66,d+.02,[.7,.7,.7,.7]);poly(q,29.12);poly(q,30.64,-1)});if(!low)((f)=>f())(()=>{for(const y of[29.4,29.72,30.04,30.36]){pl([196,194,186]);box(F,6.76,7.74,y-.015,y,-.5,-.22,'ftb');for(let s=6.84,i=0;s<7.72;s+=.15,i++){pl(i%3?[24,20,18]:[112,70,40]);box(F,s-.045,s+.045,y,y+.09,-.46,-.24,'flrt')}}pl([232,234,228]);B.panel(F,6.65,7.75,31.62,31.8,-.39);sayC(F,'SHOES',7.2,31.71,.16,-.385,[24,26,24],.5);ring(F,7.2,32.0,.12,.15,-.4,-.385,18);pl([202,38,34]);B.panel(F,6.98,7.53,30.28,30.5,-.03);sayC(F,'SALE',7.255,30.39,.18,-.02,[240,240,236],.42)})}
  // north-east: a dark coffee shop with a white badge on its blind, and a bar behind a deep black blind
  {const F=CNE;for(const[a,z,s]of[[.4,4.02,[20,20,22]],[5.24,9.1,[58,18,60]]]){const c=(a+z)/2,d=-.62;at(F,c);pl([20,21,23]);box(F,a,z,BOT,28.95,d-.08,d+.06,'ft');for(const u of[a+.05,a+(z-a)*.34,a+(z-a)*.67,z-.05])box(F,u-.045,u+.045,28.95,31.5,d,d+.07,low?'f':'flr');sroom(F,a,z,28.95,31.5,d,-2.4,{lamps:1});at(F,c);pl(s);box(F,a,z,31.5,AR,d-.1,-.5,'fb')}
    blind(F,.95,3.9,32.1,-.48,31.05,.45,[20,20,22],.25);{const c=2.4,a=[32.1,-.48],b=[31.05,.45],n=low?14:28,V=(s,t)=>[c+s,b[0]+(a[0]-b[0])*t,b[1]+(a[1]-b[1])*t+.03],q=[0,.66,.75],rg=(r0,r1,col)=>{pl(col);for(let i=0;i<n;i++){const u=i*2*PI/n,v=(i+1)*2*PI/n,X=(t,r)=>V(Math.cos(t)*r*1.3,.5+Math.sin(t)*r*.62);B.q(F,X(u,r0),X(u,r1),X(v,r1),X(v,r0),[0,.66,.75])}};at(F,c);rg(.44,.78,[224,224,218]);}
    blind(F,5.35,8.4,31.5,-.45,30.55,1.2,[18,18,20],.2);sayC(F,'BAR',6.3,31.86,.3,-.49,[206,110,200],.5)}
  // ---- what stands in the openings of the three fronts
  for(const p of OW)shut(FW,p);shut(FE,OE[2]);for(const p of[ON[1],ON[2]])shut(FN,p);
  fine(FW,1.5,()=>{pl([26,27,28]);for(const s of[1.02,1.82])box(FW,s-.06,s+.1,30.86,31.02,-.28,-.26,'f')});
  function hall(F,p){const a=p.a,z=p.z,D=-4.2,fl=G+.04,c=(a+z)/2,w=1.9,y1=32.2;at(F,c);bake(true,()=>{set(MAT.YORK,[126,122,114]);B.q(F,[c-w,fl,0],[c+w,fl,0],[c+w,fl,D],[c-w,fl,D],[0,1,0],'t',[.9,.9,.5,.5]);pl([150,142,122]);for(const[s,g]of[[c-w,1],[c+w,-1]])B.q(F,[s,fl,-.3],[s,fl,D],[s,y1,D],[s,y1,-.3],[g,0,0],'s',[.45,.4,.35,.4]);B.panel(F,c-w,c+w,fl,y1,D,[.45,.45,.4,.4]);B.q(F,[c-w,y1,-.3],[c+w,y1,-.3],[c+w,y1,D],[c-w,y1,D],[0,-1,0],'t',[.4,.4,.3,.3])});
    pl([24,40,80]);box(F,c-w,c+w,fl,29.9,D,D+.03,'f');pl([18,18,20]);box(F,c-.9,c+.9,fl,30.9,D,D+.06,'f');pl([238,230,206]);B.emis=150;B.flag=6;for(const e of[-1.1,-2.6])B.q(F,[c-.6,y1-.03,e],[c+.6,y1-.03,e],[c+.6,y1-.03,e-.16],[c-.6,y1-.03,e-.16],[0,-1,0],'t');for(const s of[-.45,.2])B.panel(F,c+s,c+s+.34,31.0,31.14,-1.6);B.emis=0;B.flag=0;ctx.glow.push([...F.at(c,-.8).slice(0,2),31.4,.7]);
    fine(F,c,()=>{pl(IRON);for(const m of[-1,1])for(let i=0;i<6;i++)box(F,c+m*(.84-i*.035)-.007,c+m*(.84-i*.035)+.007,fl,sp0(.84-i*.035),-.34,-.31,'flr')})}
  const sp0=x=>31.02+Math.sqrt(Math.max(0,.81-x*x));
  hall(FE,OE[0]);hall(FN,ON[0]);
  // poster frames with a globe lamp over each, and the ticket window with its board
  for(const[F,S]of[[FE,[2.42,5.1]],[FN,[3.66,7.0]]])for(const s of S){at(F,s);pl([26,26,28]);box(F,s-.34,s+.34,29.5,30.66,0,.07,'flrtb');pl([196,206,210]);B.panel(F,s-.27,s+.27,29.58,30.5,.074);fine(F,s,()=>{pl([70,92,116]);for(let i=0;i<5;i++)B.panel(F,s-.2,s+.2-(i%3)*.07,30.3-i*.14,30.33-i*.14,.08);pl([26,26,28]);slab(F,[[s-.2,30.66],[s+.2,30.66],[s+.12,30.8],[s,30.95],[s-.12,30.8]],0,.04);box(F,s-.012,s+.012,30.86,30.89,0,.2,'flrtb')});const g=F.at(s,.2);pl([240,232,206]);B.emis=70;B.lathe(g[0],g[1],[[.02,30.5],[.1,30.54],[.14,30.64],[.1,30.76],[.03,30.8]],low?6:12);B.emis=0;ctx.glow.push([g[0],g[1],30.64,.35])}
  {const p=OE[1],F=FE,c=(p.a+p.z)/2;at(F,c);pl([34,35,37]);bake(true,()=>B.panel(F,p.a,p.z,BOT,OH_(),-.28));pl([226,226,216]);box(F,p.a-.08,p.z+.02,30.72,31.26,-.02,.05,'flrtb');pl([70,74,80]);box(F,c-.02,p.z-.06,29.3,30.5,-.28,-.2,'flrt');pl([24,62,142]);box(F,p.a+.05,c-.1,BOT,29.7,-.28,-.1,'flrt');fine(F,c,()=>{pl([50,52,56]);for(const[a,b,y]of[[.1,.95,31.06],[.1,.7,30.88]])B.panel(F,p.a+a,p.a+b,y,y+.09,.056)})}
  function OH_(){return 31.33}
  // ---- canopies: navy steel, splayed at the ends, glass between the ribs, hung on rods
  function canopy(F,c,wl,wf,D,rods,t2){const y0=32.74,y1=33.3,P=(s,d)=>F.at(0,0).slice(0,2).map((v,i)=>v+[F.tx,F.ty][i]*s+[F.nx,F.ny][i]*d),q=[P(c-wl,.05),P(c-wf,D),P(c+wf,D),P(c+wl,.05)],S=[fr(q[0],q[1]),fr(q[1],q[2]),fr(q[2],q[3])],NV=[10,12,28],NT=[11,12,46];
    S.forEach((g,i)=>{at(g,g.L/2);bake(true,()=>{pl(NV);B.panel(g,0,g.L,y0,y1)});pl([17,19,36]);const m0=i?.35:E,m1=i<2?.35:E;mld(g,0,g.L,[[0,y1-.03],[.025,y1-.03],[.025,y1],[-.05,y1+.01]],{m0,m1});mld(g,0,g.L,[[0,y0],[.025,y0],[.025,y0+.03],[0,y0+.035]],{m0,m1});pl(NT);B.panel(g,.1,g.L-.1,y0+.06,y1-.06,.012);const h=fr(q[i+1].map((v,j)=>v-[g.nx,g.ny][j]*.06),q[i].map((v,j)=>v-[g.nx,g.ny][j]*.06));pl(NV);B.panel(h,0,h.L,y0,y1-.1,0,[.6,.6,.5,.5])});
    sayW(S[1],'GREAT PORTLAND STREET STATION',S[1].L/2,(y0+y1)/2,.34,.02,[226,228,234],S[1].L*.76);for(const g of[S[0],S[2]])if(t2){sayW(g,'GREAT PORTLAND',g.L/2,(y0+y1)/2+.1,.25,.02,[226,228,234],g.L*.74);sayW(g,'STREET',g.L/2,(y0+y1)/2-.12,.25,.02,[226,228,234],g.L*.3)}else sayW(g,'GREAT PORTLAND STREET',g.L/2,(y0+y1)/2,.28,.02,[226,228,234],g.L*.82);
    at(F,c);pl([64,66,72]);poly(q,y1-.03);pl([170,178,170]);poly(q,y0+.2,-1,[],{ao:.8});
    pl(NV);box(S[1],0,S[1].L,y0,y0+.06,-.5,-.06,'fb');box(F,c-wl+.2,c+wl-.2,y0,y0+.16,.02,.22,'fb');{const g=fr(P(c+wf,D-.56),P(c-wf,D-.56));B.panel(g,0,g.L,y0,y0+.2)}
    const n=Math.round(wf*2/1.55);for(let i=0;i<=n;i++){const s=c-wf+2*wf*i/n,a=P(s+.07,.05),z=P(s+.07,D-.5),g=fr(a,z);at(F,s);B.panel(g,0,g.L,y0+.02,y0+.2);B.panel(fr(P(s-.07,D-.5),P(s-.07,.05)),0,g.L,y0+.02,y0+.2);B.q(F,[s-.07,y0+.02,.05],[s+.07,y0+.02,.05],[s+.07,y0+.02,D-.5],[s-.07,y0+.02,D-.5],[0,-1,0],'t',[.5,.5,.8,.8]);if(!low&&i<n)for(let j=1;j<4;j++){const x=s+2*wf/n*j/4;at(F,x,'hi');box(F,x-.014,x+.014,y0+.16,y0+.2,.2,D-.5,'lrb')}at(F,c)}
    for(let i=0;i<4;i++){const s=c-wf*.72+wf*1.44*i/3,p=P(s,D-.29);at(F,s);pl([150,148,140]);if(!low)B.lathe(p[0],p[1],[[.11,y0-.012],[.13,y0-.004],[.13,y0+.01]],10);pl([250,222,160]);B.emis=170;const r=.1;B.q(F,[s-r,y0-.014,D-.29-r],[s+r,y0-.014,D-.29-r],[s+r,y0-.014,D-.29+r],[s-r,y0-.014,D-.29+r],[0,-1,0],'t');B.emis=0;ctx.glow.push([p[0],p[1],y0-.05,.4])}
    // rods: from a boss on the wall out to the front of the canopy
    for(const s of rods){const h=34.72,e=[D-.55,y1+.02],l=Math.hypot(e[0]-.06,h-e[1]),u=[0,(e[0]-.06)/l,(h-e[1])/l];at(F,s);pl([178,160,138]);box(F,s-.13,s+.13,h-.13,h+.13,0,.06,'flrtb');pl([34,36,48]);const r=.02;for(const[x0,x1,nn]of[[-r,r,u],[r,-r,u.map(v=>-v)]])B.q(F,[s+x0,e[1]+nn[1]*r,e[0]+nn[2]*r],[s+x1,e[1]+nn[1]*r,e[0]+nn[2]*r],[s+x1,h+nn[1]*r,.06+nn[2]*r],[s+x0,h+nn[1]*r,.06+nn[2]*r],nn);for(const m of[-1,1])B.q(F,[s+m*r,e[1]-r,e[0]],[s+m*r,e[1]+r,e[0]],[s+m*r,h+r,.06],[s+m*r,h-r,.06],[m,0,0],'s');fine(F,s,()=>{for(const t of[.42,.58]){const d=.06+(e[0]-.06)*t,y=h+(e[1]-h)*t;box(F,s-.045,s+.045,y-.045,y+.045,d-.05,d+.05,'flrtb')}})}}
  canopy(FE,3.72,3.45,1.95,2.35,[1.3,6.12]);canopy(FN,5.33,5.0,3.3,2.3,[3.2,7.62]);canopy(FW,3.72,3.45,2.0,2.55,[1.1,6.1],1);
  // ---- small things on the south-west wall
  fine(CS,1.05,()=>{pl([92,88,92]);box(CS,.95,1.22,34.62,34.9,0,.04,'flrtb');pl([60,58,62]);for(let i=0;i<5;i++)B.panel(CS,.97,1.2,34.65+i*.05,34.67+i*.05,.044)});
  // the pavement runs on under the canopies, where the survey has buildings
  B.sel(C,YN,'hero');for(const q of ctx.gpRings||[]){set(MAT.YORK,[168,160,146]);poly(q,(x,y)=>ctx.GH(x,y)+.012)}
  // ---- roof: gutter, then a low slate mound cut off flat
  B.sel(C,YS+3,'hero');bake(true,()=>{set(MAT.LEAD,[112,112,110]);const m=low?8:20;poly([...arcP(YS,180,360,m,9.95),...arcP(YN,0,58,m/2,9.9),[-1472.6,1561.3],[-1483.1,1561.3],...arcP(YN,122,180,m/2,9.9)],36.02)});
  {const m=low?8:22,h=m/2,lay=t=>{const r=9.35+(5.1-9.35)*t,o=arcP(YS,180,360,m,r),e=(s)=>Array.from({length:h+1},(_,i)=>{const u=s>0?i/h:1-i/h,a=rad(61*u),b=[9.35*Math.cos(a),YN+9.35*Math.sin(a)-.1],q=[5.1-1.0*u*u,1551.6+4.1*u];return[C+s*(b[0]+(q[0]-b[0])*t),b[1]+(q[1]-b[1])*t]});return[...o,...e(1),...e(-1)]},LV=[[0,36.0],[.17,37.3],[.45,38.45],[.72,39.05],[1,39.3]],RG=LV.map(([t,y])=>[lay(t),y]);
    set(MAT.SLATE,[66,63,62]);for(let i=0;i<RG.length-1;i++)slope(RG[i][0],RG[i+1][0],RG[i][1],RG[i+1][1],{sel:'hero'});B.sel(C,YS+4,'hero');set(MAT.LEAD,[104,104,102]);poly(RG[4][0],39.3);
    pl([122,124,124]);for(const[x,y,w,z]of[[C-1.5,1549,.8,40.3],[C+1.6,1552.3,.55,40.0]]){const q=[[x-w,y-w],[x+w,y-w],[x+w,y+w],[x-w,y+w]];for(let i=0;i<4;i++){const g=fr(q[i],q[(i+1)%4]);B.panel(g,0,g.L,39.3,z)}poly(q,z)}}
}
