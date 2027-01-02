// The small pieces of Knightsbridge station: the glass stair house beside the Mandarin Oriental, the railed stair before Harvey Nichols, the two flights at Hans Crescent.
import{MAT}from'./builder.js?v=bfe8897f';
import{cutOut,mend,well}from'./lm_cx_kit.js?v=bfe8897f';
import{WHITE,BLUE,BLK}from'./lm_kbridge_kit.js?v=bfe8897f';
export const PAV=[[-2619.99,-854.85],[-2623.52,-855.53],[-2620.1,-870.17],[-2616.26,-869.3]];
const un=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l,l]};
// a flight or pair of flights: o = middle of the top edge, t = way down, W wide, L long
const flight=(o,t,W,L)=>{const n=[-t[1],t[0]],P=(s,u)=>[o[0]+t[0]*s+n[0]*u,o[1]+t[1]*s+n[1]*u];return{o,t,n,W,L,P,ring:[P(0,-W/2),P(L,-W/2),P(L,W/2),P(0,W/2)]}};
const tp=un([-2618.18,-869.735],[-2621.755,-855.19]);
export const A=flight([-2618.18+tp[0]*.55,-869.735+tp[1]*.55],tp,2.3,9.4); // within the glass house
const th=un([-2604.4,-894.6],[-2600.1,-892.9]);export const H=flight([-2604.4+.53,-894.6-1.3],th,1.9,6.2); // 1.4 m nearer the shop front than the map's point, so that it stands clear of the mapped kerb
const tc=un([-2782.1,-1093.1],[-2772.02,-1101.69]);export const C=flight([-2782.1,-1093.1],tc,2.2,tc[2]);
export const WELLS=[A,H,C];
export function stnPlan(ctx){const{D}=ctx,n0=D.g.v.length/3;for(const w of WELLS)cutOut(D,w.ring.map(p=>[...p]));for(const[x,y]of[[-2620,-862],[-2602,-893],[-2777,-1097]])mend(D,n0,[(x-25)*100,(y-25)*100,(x+25)*100,(y+25)*100])}
export function stn(ctx,K){const{B,low,set,bake,at,fr,op,box,fine,pl,sub,text,rod,sweep,along,sheet,stairs,topOf,face,lid,GH,tube}=K,raw=ctx.raw||GH,PI=Math.PI;
  const line=(w,o)=>{// walls and steps of a well
    const g=Math.max(raw(...w.P(-.4,0)),raw(...w.P(-.4,w.W/2)))+.004,d=o.d,W=well([[w.P(0,w.W/2),w.P(0,-w.W/2)],[w.P(w.L,w.W/2),w.P(w.L,-w.W/2)]],o.two?[[0,g],[.3,g],[w.L*.36,g-d],[w.L*.64,g-d],[w.L-.3,g],[w.L,g]]:[[0,g],[.3,g],[Math.min(w.L-.6,.3+d*1.72),g-d],[w.L,g-d]]);topOf(g);
    if(o.two){const half=well([[w.P(0,w.W/2),w.P(0,-w.W/2)],[w.P(w.L*.5,w.W/2),w.P(w.L*.5,-w.W/2)]],[[0,g],[.3,g],[w.L*.36,g-d],[w.L*.5,g-d]]),back=well([[w.P(w.L,-w.W/2),w.P(w.L,w.W/2)],[w.P(w.L*.5,-w.W/2),w.P(w.L*.5,w.W/2)]],[[0,g],[.3,g],[w.L*.36,g-d],[w.L*.5,g-d]]);for(const q of[half,back])stairs(q,{step:[122,120,116],nose:[214,206,170],floor:[104,102,98],dark:.2})}else stairs(W,{step:o.step||[122,120,116],nose:[214,206,170],floor:[104,102,98],dark:.2});
    // tiled lining
    for(const s of[-1,1]){const a=w.P(0,s*w.W/2),b=w.P(w.L,s*w.W/2);pl(o.tile||[206,204,194]);face([[...a,g-d-.1],[...b,g-d-.1],[...b,g+.02],[...a,g+.02]],[-w.n[0]*s,-w.n[1]*s],[.35,.35,.9,.9])}
    if(!o.two){const a=w.P(w.L,-w.W/2),b=w.P(w.L,w.W/2);pl([44,46,50]);face([[...a,g-d-.1],[...b,g-d-.1],[...b,g+.02],[...a,g+.02]],[-w.t[0],-w.t[1]],[.3,.3,.7,.7]);pl([250,246,230]);B.emis=150;const m=w.P(w.L-.05,0),q=w.n;face([[m[0]-q[0]*.5,m[1]-q[1]*.5,g-.55],[m[0]+q[0]*.5,m[1]+q[1]*.5,g-.55],[m[0]+q[0]*.5,m[1]+q[1]*.5,g-.45],[m[0]-q[0]*.5,m[1]-q[1]*.5,g-.45]],[-w.t[0],-w.t[1]]);B.emis=0}
    return g};
  // ================================================================ the glass stair house
  {const P=PAV,g=Math.max(...P.map(p=>raw(...p)),10.3),T=g+3.62,RF=g+3.95;const g0=line(A,{d:3.1,step:[112,112,110],tile:[196,198,196]});B.sel(-2619,-862,'hero');
    {/* paving round the well */pl([150,148,142]);const R=(...v)=>K.face(v.map(p=>[...p,g0+.002]),[0,0,1],.7),W0=A.P(0,A.W/2),E0=A.P(0,-A.W/2),W1=A.P(A.L,A.W/2),E1=A.P(A.L,-A.W/2);R(P[2],P[3],E0,W0);R(P[3],P[0],E1,E0);R(P[0],P[1],W1,E1);R(P[1],P[2],W0,W1)}
    const S=[[P[0],P[1]],[P[1],P[2]],[P[3],P[0]]];// back, west side, east side
    for(const[i,[a,b]]of S.entries()){const F=fr(a,b),L=F.L,n=Math.max(2,Math.round(L/1.24)),z=L-(i===1?1.1:0),s0=i===2?1.1:0;at(F,L/2);set(MAT.ASHLAR,[190,186,174]);bake(true,()=>box(F,0,L,g-.4,g+.52,-.24,.02,'flrtk'));B.panel(fr(b,a),0,L,g-.4,g+.52,.24);set(MAT.PLAIN,[92,66,44]);box(F,s0,z,g+.52,g+.6,-.2,.05,'flrt');
      // clear lower lights, grey opaque band over them
      set(MAT.PLAIN,[104,118,122],13);{const M0=B.M;B.M=B.mesh('clear');for(const G of[F])B.panel(G,s0,z,g+.6,g+2.55,-.06);B.M=M0;B.flag=0}for(const G of[F,fr(b,a)]){const k=G!==F,d=k?.12:-.06;set(MAT.PLAIN,[158,164,166]);B.panel(G,k?L-z:s0,k?L-s0:z,g+2.55,T,d)}
      for(let k=0;k<=n;k++){const s=s0+(z-s0)*k/n;set(MAT.PLAIN,[46,49,53]);box(F,Math.max(0,s-.035),Math.min(L,s+.035),g+.6,T,-.14,-.02,low?'f':'flr');if(!low)box(F,s-.03,s+.03,g+.6,T,-.16,-.14,'k')}set(MAT.PLAIN,[62,66,70]);box(F,s0,z,g+2.52,g+2.59,-.12,-.03,low?'f':'ftb');box(F,s0,z,T-.06,T,-.12,0,'fb');
      if(!low)fine(F,L/2,()=>{pl([120,126,128]);for(let k=0;k<n;k++){const s=s0+(z-s0)*(k+.5)/n;box(F,s-.004,s+.004,g+2.6,T-.06,-.058,-.055,'f')}});ctx.colliders.push(['w',...a,...b])}
    // pale roof slab
    const O=P.map((p,i)=>p),cx=(P[0][0]+P[2][0])/2,cy=(P[0][1]+P[2][1])/2,gr=P.map(p=>{const l=Math.hypot(p[0]-cx,p[1]-cy);return[p[0]+(p[0]-cx)/l*.34,p[1]+(p[1]-cy)/l*.34]});set(MAT.STUCCO,[206,206,202]);B.sel(cx,cy,'hero');bake(true,()=>{for(let i=0;i<4;i++){const F=fr(gr[i],gr[(i+1)%4]);B.panel(F,0,F.L,T,RF)}B.poly(gr,[],RF,1,ctx.triF)});pl([176,178,178]);B.emis=14;B.poly(gr,[],T,-1,ctx.triF);B.emis=0;
    // the dark steel gateway at the pavement
    const F=fr(P[2],P[3]),L=F.L,K0=[48,51,56];at(F,L/2);set(MAT.PLAIN,K0);bake(true,()=>{for(const[a,z]of[[-.12,.42],[L-.42,L+.12]])box(F,a,z,g-.3,g+3.3,-.9,.22,'flrk');box(F,-.12,L+.12,g+2.62,g+3.55,-.9,.22,'flrtbk')});
    pl([26,34,116]);B.emis=26;box(F,.2,L-.2,g+2.78,g+3.2,.22,.26,'flrtb');B.emis=0;text(F,'KNIGHTSBRIDGE STATION',L/2,g+2.99,.28,.268,WHITE,'sans',L-.7,90);if(!low)text(F,'Mind the steps',L/2,g+2.69,.09,.226,[220,220,220],'sans',1.2,40);
    pl([24,40,120]);B.emis=34;box(F,.02,.3,g+1.1,g+2,.22,.245,'flrtb');B.emis=0;if(!low){text(F,'WAY IN',.16,g+1.85,.07,.25,WHITE,'sans',.24,50);pl([230,230,228]);for(let i=0;i<5;i++)box(F,.05,.27,g+1.2+i*.11,g+1.24+i*.11,.245,.248,'f')}
    for(let i=0;i<4;i++){const s=L*.5,d=-1.6-i*2.6;pl([255,250,238]);B.emis=170;const p=F.at(s-.5,d),q=F.at(s+.5,d),e=.07;B.q(F,[s-.5,T-.02,d+e],[s+.5,T-.02,d+e],[s+.5,T-.02,d-e],[s-.5,T-.02,d-e],[0,-1,0],'t');B.emis=0}{const p=F.at(L/2,-1.5);ctx.glow.push([p[0],p[1],T-.3,.7])}
    // blue handrails down both sides
    for(const s of[-1,1]){const p=[...A.P(-.1,s*(A.W/2-.09)),g0+.95],q=[...A.P(.4,s*(A.W/2-.09)),g0+.95],r=[...A.P(5.6,s*(A.W/2-.09)),g0-2.1];set(MAT.PLAIN,[36,84,190]);tube(p,q,.028,6);tube(q,r,.028,6)}
    ctx.colliders.push(['w',...A.P(.3,-A.W/2),...A.P(.3,A.W/2)]);for(const s of[-1,1])ctx.colliders.push(['w',...F.at(s<0?0:L,.2).slice(0,2),...F.at(s<0?0:L,-1).slice(0,2)]);
    // roundel on the roof over the front corner nearest the hotel
    {const p=F.at(.7,.05),hd=Math.atan2(F.nx,F.ny)*180/PI;B.sel(p[0],p[1],'hero');pl([48,51,56]);B.lathe(p[0],p[1],[[.045,g+3.5],[.045,g+4.5]],6);K.pole(p[0],p[1],g+4.75,hd,.5,{solid:1,e:40})}
    // the yellow-topped map post on the pavement beside it
    {const p=F.at(-1.6,1.3),h=GH(p[0],p[1]),hd=Math.atan2(F.nx,F.ny)*180/PI;B.sel(p[0],p[1],'hero');set(MAT.PLAIN,[34,38,44]);K.bx(p[0],p[1],hd+90,.62,.14,h,h+2.3);pl([246,206,40]);K.bx(p[0],p[1],hd+90,.63,.15,h+2.3,h+2.48);ctx.colliders.push([p[0],p[1],.35])}}
  // ================================================================ the railed stair before Harvey Nichols, open at its west end
  const rail=(w,g,o={})=>{const e=.16,path=o.two?null:[w.P(0,-w.W/2-e),w.P(w.L+e,-w.W/2-e),w.P(w.L+e,w.W/2+e),w.P(0,w.W/2+e)],L=o.two?[[w.P(0,-w.W/2-e),w.P(w.L,-w.W/2-e)],[w.P(w.L,w.W/2+e),w.P(0,w.W/2+e)]]:[path];
    for(const p of L){const c=p[0];B.sel(...c,'hero');set(MAT.ASHLAR,[176,172,160]);bake(true,()=>sweep(p,[[-.14,-.3],[-.14,.3],[-.1,.36],[.1,.36],[.14,.3],[.14,-.3]],g));pl([26,27,30]);if(low){sheet(p,g+.36,0,.86);sweep(p,[[-.03,.82],[-.03,.88],[.03,.88],[.03,.82]],g+.36)}else{sweep(p,[[-.03,.84],[-.03,.9],[.03,.9],[.03,.84]],g+.36);sweep(p,[[-.02,.08],[-.02,.12],[.02,.12],[.02,.08]],g+.36);B.sel(...c,'hi');for(const[x,y]of along(p,.13))tube([x,y,g+.36],[x,y,g+1.22],.011,4);B.sel(...c,'hero');for(const[x,y]of along(p,1.9)){B.lathe(x,y,[[.035,g+.36],[.035,g+1.28],[.05,g+1.31],[.04,g+1.38],[0,g+1.41]],6)}}
      for(let i=0;i<p.length-1;i++)ctx.colliders.push(['w',...p[i],...p[i+1]])}
    for(const s of[-1,1]){const u=s*(w.W/2-.08),a=[...w.P(.2,u),g+.95],b=[...w.P(w.L*(o.two?.36:.8),u),g+.95-(o.two?2.9:2.9)];set(MAT.PLAIN,[190,192,194]);tube(a,b,.024,5);if(o.two){const c=[...w.P(w.L-.2,u),g+.95],d=[...w.P(w.L*.64,u),g+.95-2.9];tube(c,d,.024,5)}}};
  {const g=line(H,{d:2.9});rail(H,g);const p=H.P(-.15,H.W/2+.35),hd=Math.atan2(H.t[0],H.t[1])*180/PI;B.sel(...p,'hero');pl([40,42,46]);B.lathe(p[0],p[1],[[.1,g],[.1,g+.06],[.05,g+.1],[.05,g+2.9]],8);K.pole(p[0],p[1],g+3.35,hd+90,.5,{solid:1,e:40});ctx.colliders.push([p[0],p[1],.12]);ctx.colliders.push(['w',...H.P(.3,-H.W/2),...H.P(.3,H.W/2)]);
    // blue plate over the top step, on the post and a second one
    const q=H.P(-.15,-H.W/2-.35),F=fr(p,q);pl([40,42,46]);B.lathe(q[0],q[1],[[.1,g],[.1,g+.06],[.05,g+.1],[.05,g+2.75]],8);for(const G of[F,fr(q,p)]){at(G,G.L/2);pl(BLUE);B.emis=26;box(G,0,G.L,g+2.3,g+2.68,-.02,.035,'flrtb');B.emis=0;text(G,'KNIGHTSBRIDGE STATION',G.L/2,g+2.49,.22,.042,WHITE,'sans',G.L-.3,70)}ctx.colliders.push([q[0],q[1],.12])}
  // ================================================================ Hans Crescent: two flights that meet under the pavement
  {const g=line(C,{d:2.9,two:1});rail(C,g,{two:1});const hd=Math.atan2(C.t[0],C.t[1])*180/PI;for(const[s,k]of[[-.15,1],[C.L+.15,-1]]){const p=C.P(s,k*(C.W/2+.34)),q=C.P(s,-k*(C.W/2+.34));B.sel(...p,'hero');pl([40,42,46]);for(const r of[p,q]){B.lathe(r[0],r[1],[[.1,g],[.1,g+.06],[.05,g+.1],[.05,g+2.75]],8);ctx.colliders.push([r[0],r[1],.12])}K.pole(p[0],p[1],g+3.2,hd+90,.42,{solid:1,e:36});for(const G of[fr(p,q),fr(q,p)]){at(G,G.L/2);pl(BLUE);B.emis=26;box(G,0,G.L,g+2.3,g+2.68,-.02,.035,'flrtb');B.emis=0;text(G,'KNIGHTSBRIDGE STATION',G.L/2,g+2.49,.22,.042,WHITE,'sans',G.L-.3,70)}const a=C.P(s<0?.3:C.L-.3,-C.W/2),b=C.P(s<0?.3:C.L-.3,C.W/2);ctx.colliders.push(['w',...a,...b])}}
}
