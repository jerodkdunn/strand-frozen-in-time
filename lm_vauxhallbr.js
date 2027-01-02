// Vauxhall Bridge (1906; Sir Alexander Binnie and Sir Maurice Fitzmaurice, with W. E. Riley): five steel arches on granite piers, painted red, yellow and blue, and eight bronze women by F. W. Pomeroy (upstream) and Alfred Drury (downstream).
import{MAT,Frame}from'./builder.js?v=b81dfdda';import{balustrade}from'./facade.js?v=b81dfdda';import{BR,kit,level,clearBridge,fenceWalk,mix,clamp}from'./lm_bridge_kit.js?v=b81dfdda';
const b=BR['Vauxhall Bridge'],W=b.W;
const PIER=[-73.68,-25.15,24.84,73.98],HW=1.35,SPAN=[[-115.6,-75.2],[-72.15,-26.7],[-23.6,23.3],[26.4,72.45],[75.5,115.4]],SPR=5.6,RIB=.75,AP=11.3,FR=13.15,PIN=11.78;
const RED=[108,37,35],RED2=[92,31,30],YEL=[184,140,58],YELD=[164,122,48],BLUE=[66,74,88],WHITE=[196,192,184],DARK=[70,68,64],GRN=[86,82,74],GRD=[58,57,50],WET=[40,44,36],STONE=[112,109,100];
// upstream faces from Westminster: Agriculture, Architecture, Engineering, Pottery; downstream: Science, Fine Arts, Local Government, Education
const FIG={1:['vx_agriculture','vx_architecture','vx_engineering','vx_pottery'],'-1':['vx_science','vx_finearts','vx_government','vx_education']};
const LOOK=[[.050,.033,.024,.38],[.072,.066,.052,.35],0,420];
export function plan(ctx){clearBridge(ctx,b);const{D}=ctx,t=D.pt.tree,k=t.map(p=>{const[s,d]=b.sd(...p);return!(Math.abs(s)>108&&Math.abs(s)<136&&Math.abs(d)<19)});D.pt.tree=t.filter((_,i)=>k[i]);D.th=D.th.filter((_,i)=>k[i])}
const arch=([a,c])=>{const m=(a+c)/2,r=(c-a)/2,y=b.H(m)-1.68;return s=>{const u=(s-m)/r;return SPR+(y-SPR)*(1-u*u)}};
export function build(ctx){const{B}=ctx,K=kit(ctx,b),{F,low,at,set,H,face,sweep,bar,strut,rail,post,stack}=K;B.ao=1;B.emis=0;B.flag=0;B.R=null;
  const steps=(a,c,n)=>Array.from({length:n+1},(_,i)=>mix(a,c,i/n));
  for(const S of SPAN){const[a,c]=S,A=arch(S),n=low?10:18,X=steps(a,c,n),m=(a+c)/2;at(m);const top=s=>H(s)-1.42;
    B.bake=true;
    for(const g of[1,-1]){const d=g*AP,lo=X.map(s=>[s,A(s)]),hi=X.map(s=>[s,A(s)+RIB]);
      // yellow arch plate between its flanges
      set(MAT.PLAIN,YEL);face(lo,hi,d,g,[.85,.85,1,1]);B.bake=false;for(const[L,t]of[[lo,.05],[hi,-.05]]){const o=g*(AP+.2),U=L.map(p=>[p[0],p[1]+t]);set(MAT.PLAIN,t>0?WHITE:YEL);face(t>0?L:U,t>0?U:L,o,g);if(!low||t<0)sweep(t>0?U:L,d,o,1);if(!low||t>0)sweep(t>0?L:U,t>0?g*(AP-.3):d,o,-1,[.5,.5,.8,.8])}B.bake=true;
      // dark blue girder under the cornice
      const f=(x,y)=>[g*x,y];set(MAT.PLAIN,BLUE);rail([f(AP-.3,-1.44),f(AP+.06,-1.44),f(AP+.06,-1.0)],X)}
    // steel ribs, the floor they carry and their cross frames
    set(MAT.PLAIN,DARK);sweep(X.map(s=>[s,H(s)-.9]),-AP,AP,-1,[.4,.4,.4,.4]);B.bake=false;
    const N=low?4:10,M=low?8:12,Y=steps(a,c,M);for(let k=1;k<N;k++){const d=-AP+k*2*AP/N,lo=Y.map(s=>[s,A(s)+.04]),hi=Y.map(s=>[s,A(s)+.68]);set(MAT.PLAIN,[120,116,108]);sweep(lo,d-.18,d+.18,-1,[.75,.75,.75,.75]);if(!low){face(lo,hi,d-.02,-1,[.7,.7,.45,.45]);face(lo,hi,d+.02,1,[.7,.7,.45,.45])}}
    if(!low)for(let i=1;i<M;i++){const s=Y[i];strut([s,A(s)+.34,-AP+.1],[s,A(s)+.34,AP-.1],.2,.5)}
    // white posts standing on the arch, with the diagonal bracing between the ribs seen behind
    const PN=Math.round((c-a)/1.66),pw=(c-a)/PN;
    for(const g of[1,-1])for(let i=0;i<=PN;i++){const s=clamp(a+i*pw,a+.1,c-.1),y=A(s)+RIB,t=top(s)-.02;at(s);
        // stiffeners across the yellow plate
        if(!low||i%2===0){set(MAT.PLAIN,YELD);const u=g*(AP+.17);B.q(F,[s-.04,A(s)+.05,u],[s+.04,A(s)+.05,u],[s+.04,y-.05,u],[s-.04,y-.05,u],[0,0,g]);if(!low)for(const[e,k]of[[-.04,-1],[.04,1]])B.q(F,[s+e,A(s)+.05,g*AP],[s+e,A(s)+.05,u],[s+e,y-.05,u],[s+e,y-.05,g*AP],[k,0,0],'s',[.6,.85,.85,.6])}
        if(t-y<.2||i===0||i===PN)continue;set(MAT.PLAIN,WHITE);const q0=g*(AP-.12),q1=g*(AP+.14),w=.12,lo=Math.min(q0,q1),hi=Math.max(q0,q1);
        if(low)B.q(F,[s-w,y,q1],[s+w,y,q1],[s+w,t,q1],[s-w,t,q1],[0,0,g]);else{post(s-w,s+w,y,t,lo,hi,g>0?'flr':'lrk',1);if(t-y>.6){const cw=.24,ch=Math.min(.3,(t-y)*.4);for(const k of[-1,1])B.q(F,[s+k*w,t-ch,q1],[s+k*cw,t-.06,q1],[s+k*cw,t,q1],[s+k*w,t,q1],[0,0,g])}}
        if(!low&&t-y>1&&i<PN-1&&i>0&&g*1){const s2=s+pw,y2=A(s2)+RIB,t2=top(s2);if(t2-y2>.9){set(MAT.PLAIN,[112,108,102]);const d=g*(AP-1.1);strut([s,y+.1,d],[s2,t2-.1,d],.09,.7);strut([s,t-.1,d],[s2,y2+.1,d],.09,.7)}}}}
  // ---- cornice and railings between the pylons
  const ends=[-115.2,...PIER.flatMap(s=>[s-HW,s+HW]),115.2];
  for(const g of[1,-1])for(let j=0;j<ends.length;j+=2){const a=ends[j],c=ends[j+1],n=Math.round((c-a)/2.55),p=(c-a)/n,S=steps(a,c,low?Math.ceil(n/2):n),f=(x,y)=>[g*(W+x),y],out=pr=>rail(pr.map(q=>f(...q)),S);at((a+c)/2);B.bake=true;
      // the great red half-round, white fillets, blue band, red sill
      set(MAT.PLAIN,WHITE);if(!low)out([[-.62,-1.04],[-.34,-1.04],[-.34,-.98]]);set(MAT.PLAIN,RED);out(low?[[-.5,-1],[.1,-.98],[.42,-.72],[.42,-.45],[.3,-.28]]:[[-.34,-1],[-.05,-1.02],[.22,-.96],[.4,-.82],[.47,-.64],[.44,-.46],[.32,-.31]]);
      set(MAT.PLAIN,WHITE);out([[.32,-.31],[.38,-.31],[.38,-.24],[.22,-.24]]);set(MAT.PLAIN,BLUE);out([[.22,-.24],[.22,.05]]);set(MAT.PLAIN,RED);out(low?[[.3,.05],[.3,.2],[-.02,.2]]:[[.22,.05],[.3,.07],[.3,.15],[.24,.2],[-.02,.2]]);
      // inner side: blue kicking plate, moulded red base
      set(MAT.PLAIN,BLUE);out([[-.02,.2],[-.02,-.01]].map(q=>[q[0]-.0,q[1]]));if(!low){set(MAT.PLAIN,RED);out([[.05,.42],[-.02,.42],[-.1,.36],[-.13,.28],[-.1,.2],[-.02,.17]]);out([[.24,.2],[.24,.38],[.16,.42],[.05,.42]])}else{set(MAT.PLAIN,RED);out([[.2,.2],[.2,.42],[-.1,.42],[-.1,.2]])}
      // top rail
      out(low?[[0,.95],[.24,.95],[.24,1.14],[0,1.14],[0,.95]]:[[.02,.93],[.22,.93],[.25,.98],[.25,1.12],[.2,1.16],[.04,1.16],[-.01,1.12],[-.01,.98],[.02,.93]]);B.bake=false;
      for(let i=0;i<=n;i++){const s=a+i*p;at(s);if(i&&i<n){set(MAT.PLAIN,RED);const y=H(s),[x,z]=g>0?[W+.01,W+.23]:[-W-.23,-W-.01];post(s-.11,s+.11,y+.4,y+.95,x,z,'flrk')}
        if(i<n){const nb=low?4:11,u0=s+.15,u1=s+p-.15;set(MAT.PLAIN,YEL);for(let k=0;k<nb;k++){const e=mix(u0,u1,(k+.5)/nb),w=low?.1:.045,y=H(e),z0=y+.41,z1=y+.94,[x,z]=g>0?[W+.07,W+.16]:[-W-.16,-W-.07];B.q(F,[e-w,z0,z],[e+w,z0,z],[e+w,z1,z],[e-w,z1,z],[0,0,1]);B.q(F,[e-w,z0,x],[e+w,z0,x],[e+w,z1,x],[e-w,z1,x],[0,0,-1]);if(!low)for(const[q,o]of[[e-w,-1],[e+w,1]])B.q(F,[q,z0,x],[q,z0,z],[q,z1,z],[q,z1,x],[o,0,0],'s',[.7,.85,.85,.7])}}}}
  // ---- granite piers, red pylons, bronze women
  const nose=(hw,hl,n)=>{const o=[];for(const g of[1,-1])for(let i=0;i<=n;i++){const t=Math.PI*i/n;o.push([g*hw*Math.cos(t),g*(hl+hw*Math.sin(t))])}return o};
  PIER.forEach((p,j)=>{at(p);B.bake=true;const ns=low?5:10,fn=k=>nose(2.2+k,16.3,ns).map(q=>[p+q[0],q[1]]);fn.c=[p,0];
    set(MAT.GRANITE,WET);stack(fn,[[.3,-4],[.3,-1.6],[.02,-1.4],[0,2.4]],false);set(MAT.GRANITE,GRD);stack(fn,low?[[0,2.4],[0,3.5],[.1,3.6],[.1,3.85]]:[[0,2.4],[0,3.45],[.12,3.55],[.12,3.85],[.04,3.95]],false);set(MAT.GRANITE,[84,80,70]);stack(fn,low?[[.1,3.85],[-.6,4.3],[-1.6,4.5]]:[[.04,3.95],[-.3,4.16],[-.8,4.36],[-1.3,4.48],[-1.9,4.54]]);
    set(MAT.GRANITE,GRN);post(p-1.62,p+1.62,4.2,4.95,-FR-.3,FR+.3,'flrtk');
    set(MAT.PLAIN,RED2);post(p-HW+.1,p+HW-.1,4.9,H(p)-.2,-W+.6,W-.6,'lr',.8);
    for(const g of[1,-1]){const T=H(p)+2.0,bx=(s0,s1,h0,h1,x0,x1,o)=>post(p+s0,p+s1,h0,h1,Math.min(g*x0,g*x1),Math.max(g*x0,g*x1),o);at(p,'hero',g*FR);B.bake=true;
      // the shaft: sides, back to the footway, cap
      set(MAT.PLAIN,RED);bx(-HW,HW,4.95,T,PIN,FR-.14,'lrtk'.replace('k',g>0?'k':'f'));
      const fz=(s0,s1,h0,h1,x,c)=>{if(c)B.c=c;B.q(F,[p+s0,h0,g*x],[p+s1,h0,g*x],[p+s1,h1,g*x],[p+s0,h1,g*x],[0,0,g])},ff=g>0?'f':'k',fb=(s0,s1,h0,h1,x0,x1,o='lrtb')=>bx(s0,s1,h0,h1,x0,x1,o+ff);
      // the frame round the niche, standing forward of the yellow ground
      B.bake=false;fb(-HW,HW,4.95,5.25,FR-.14,FR+.06);for(const e of[-1,1]){const u=e*(HW-.11),v=e*(HW-.27);fb(Math.min(u,v),Math.max(u,v),5.25,T,FR-.14,FR,'lrt');fz(e<0?-HW:HW-.11,e<0?-HW+.11:HW,5.25,T,FR-.139);if(!low){const c=B.c;B.c=[150,66,58];for(let h=5.45;h<T-.05;h+=.3)fz(e*(HW-.19)-.022,e*(HW-.19)+.022,h,h+.044,FR+.006);B.c=c}}fb(-HW+.27,HW-.27,T-.42,T,FR-.14,FR,'tb');fb(-HW+.27,HW-.27,5.82,6.12,FR-.14,FR,'tb');
      {const c=[200,192,172],q=g*(FR-.5),f=g*(FR-.01),a=HW-.27,i=HW-.44,t=T-.42;fz(-i,i,6.12,t,FR-.5,[190,160,98]);B.c=c;for(const e of[-1,1])B.q(F,[p+e*a,6.12,f],[p+e*i,6.12,q],[p+e*i,t-.15,q],[p+e*a,t,f],[-e,0,g*.3]);B.q(F,[p-a,t,f],[p+a,t,f],[p+i,t-.15,q],[p-i,t-.15,q],[0,-1,g*.3]);B.q(F,[p-a,6.12,f],[p+a,6.12,f],[p+i,6.12,q],[p-i,6.12,q],[0,1,0]);B.c=RED}fz(-HW+.27,HW-.27,5.25,5.82,FR-.13,[150,146,144]);B.c=RED2;fb(-HW-.05,HW+.05,T,T+.07,FR-1.9,FR+.05);bx(-HW-.05,HW+.05,T,T+.07,PIN,FR+.05,'lrtb'+(g>0?'k':'f'));
      if(!low){B.c=[120,116,114];for(let i=0;i<7;i++)fb(-.95+i*.28,-.8+i*.28,5.34,5.72,FR-.13,FR-.08,'lrt');
        // a sunk panel on the side toward the footway
        set(MAT.PLAIN,RED2);const ib=PIN-.02;B.q(F,[p-HW+.25,H(p)+.3,g*ib],[p+HW-.25,H(p)+.3,g*ib],[p+HW-.25,T-.3,g*ib],[p-HW+.25,T-.3,g*ib],[0,0,-g])}
      // stone block and the figure
      const z=(T-12)*.42;set(MAT.PLAIN,[150,144,148]);fb(-.74,.74,6.3+z,7.1+z,FR-.13,FR+.66);fb(-.8,.8,7.1+z,7.2+z,FR-.45,FR+.72);
      const k=FIG[g][j],[x,y]=b.pt(p,g*(FR+.22));ctx.statues.push({k,fig:1,x,y,h:7.2+z,hd:(90-b.a+(g>0?90:-90)+360)%360,s:k==='vx_agriculture'?2.35:2.5,look:LOOK});
      // the navigation lamps on their iron frame
      set(MAT.PLAIN,[74,92,92]);const d=g*16;post(p-.55,p+.55,5.75,6.02,d-.3,d+.3,'flrtbk');if(!low){for(const[u,v]of[[-.5,-.25],[.5,-.25],[.5,.25],[-.5,.25]])strut([p+u,4.3,d+v],[p+u,5.75,d+v],.06,1);post(p-.7,p+.7,5.68,5.75,d-.4,d+.4,'flrtbk')}}});
  // ---- abutments, kerb of the cycle track, lamps
  for(const e of[-1,1])abut(ctx,K,e);
  set(MAT.CONCRETE,[168,166,158]);B.bake=false;for(let s=-112;s<112;s+=8){at(s+4);const S=low?[s,s+7.2]:[s,s+3.6,s+7.2],y=q=>H(q)-.11;for(const[x,z,n]of[[-5.92,-5.92,-1],[-5.5,-5.5,1]])for(let i=0;i<S.length-1;i++)B.q(F,[S[i],y(S[i]),x],[S[i+1],y(S[i+1]),x],[S[i+1],y(S[i+1])+.14,x],[S[i],y(S[i])+.14,x],[0,0,n]);for(let i=0;i<S.length-1;i++)B.q(F,[S[i],y(S[i])+.14,-5.92],[S[i+1],y(S[i+1])+.14,-5.92],[S[i+1],y(S[i+1])+.14,-5.5],[S[i],y(S[i])+.14,-5.5],[0,1,0],'t')}
  for(const s of[-98,-63,-36,-9,18,45,72,99])for(const g of[1,-1]){const d=g>0?8.1:-10.1,y=H(s),[x,z]=b.pt(s,d);at(s);set(MAT.PLAIN,[38,42,44]);B.lathe(x,z,[[.13,y-.05],[.13,y+1.3],[.085,y+1.35],[.055,y+9.4]],low?4:8);K.strut([s,y+9.35,d],[s,y+9.6,d-g*1.5],.07,1);post(s-.12,s+.12,y+9.53,y+9.68,Math.min(d-g*1.35,d-g*2),Math.max(d-g*1.35,d-g*2),'flrtbk');ctx.glow.push([...b.pt(s,d-g*1.7),y+9.45,1]);ctx.colliders.push([x,z,.16])}
  for(const p of PIER)for(const g of[1,-1])ctx.colliders.push(['w',...b.pt(p-HW,g*(PIN-.05)),...b.pt(p+HW,g*(PIN-.05))]);
  fenceWalk(ctx,b,W-.22)}
// granite blocks that stop the ironwork at each bank, then a stone balustrade down to the street
function abut(ctx,K,e){const{B,F,low,set,post,H}=K,f=e*115.4,L=(s0,s1)=>[Math.min(s0,s1),Math.max(s0,s1)];K.at(f);B.bake=true;
  {const[a,c]=L(f,f+e*3);set(MAT.GRANITE,GRD);post(a,c,-3,3.4,-W-.4,W+.4,'flrk');set(MAT.GRANITE,STONE);post(a,c,3.4,H(f)-.25,-W-.3,W+.3,'flrk')}
  for(const g of[1,-1]){const bx=(s0,s1,h0,h1,x0,x1,o='flrtk')=>{const[u,v]=L(s0,s1);post(u,v,h0,h1,Math.min(g*x0,g*x1),Math.max(g*x0,g*x1),o)},y=level(b,e*118),T=y+2.55,s0=f-e*.3,s1=e*121.6,I=W-.05,O=14.9;
    set(MAT.GRANITE,GRD);bx(s0,s1,-3,3.2,W-.5,O+.25);set(MAT.GRANITE,STONE);bx(s0,s1,3.2,y-.9,W-.3,O+.12);bx(s0,s1,y-.9,T-.5,I,O);
    const cap=(x,h0,h1)=>bx(s0-e*x,s1+e*x,h0,h1,I-x,O+x,'flrtbk');cap(.1,T-.5,T-.36);cap(.24,T-.36,T-.1);cap(.16,T-.1,T+.05);
    // low wall and balustrade onward
    const r0=s1,r1=e*133,n=low?2:3;set(MAT.GRANITE,STONE);for(let i=0;i<n;i++){const u=mix(r0,r1,i/n),v=mix(r0,r1,(i+1)/n),yy=Math.min(level(b,u),level(b,v));bx(u,v,-2,yy+.16,W+.02,W+.52);
      const[p0,p1]=[b.pt(u,g*(W+.5)),b.pt(v,g*(W+.5))],fwd=g>0===e>0,G=new Frame(fwd?[p0,p1]:[p1,p0]);G.R=null;B.bake=false;bx(u,v,yy+.9,yy+1.08,W-.02,W+.56,'flrtbk');if(!low){const m=Math.round(Math.abs(v-u-e*.9)/.34);for(let k=0;k<m;k++){const[x,z]=b.pt(mix(u,v-e*.6,(k+.6)/m),g*(W+.27));B.lathe(x,z,[[.1,yy+.16],[.07,yy+.24],[.125,yy+.4],[.06,yy+.66],[.1,yy+.9]],5)}}else{bx(u,v,yy+.16,yy+.9,W+.18,W+.34,'fk')}B.bake=true;bx(v-e*.6,v,yy+.16,yy+1.2,W-.06,W+.6)}
    if(e>0&&g<0)bx(109.6,s0,-2,6.3,14.4,15.1);
    const wl=(a,c,d,z)=>ctx.colliders.push(['w',...b.pt(a,g*d),...b.pt(c,g*z)]);wl(s1,s1,I,O);wl(s1,r1,W,W)}B.bake=false}
