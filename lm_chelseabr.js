// Chelsea Bridge (1937; Rendel, Palmer and Tritton with G. Topham Forrest and E. P. Wheeler): a self-anchored suspension bridge in white steel with red hexagonal cables, violet railings, and golden galleons on the lamp standards at either end.
import{MAT,Frame}from'./builder.js?v=87c20b03';import{BR,kit,level,clearBridge,fenceWalk,mix,clamp}from'./lm_bridge_kit.js?v=87c20b03';
const b=BR['Chelsea Bridge'],W=b.W;
const TW=54,CD=8.25,TOP=28.6,LOWC=15.5,AN=91.6,END=112,GP=4.909,RP=GP/3,GT=1,PT=5.9;
const WHITE=[194,191,184],WHITE2=[176,176,171],RED=[118,44,40],NAVY=[40,42,62],VIO=[62,58,110],BLUEG=[116,128,140],GREY=[104,108,112],STEEL=[150,152,152],GRN=[78,73,71],GRD=[72,70,62],WET=[50,54,42],GOLD=Object.assign([168,136,74],{mt:.95});
export function plan(ctx){clearBridge(ctx,b)}
// height of the cable: between the towers, and down to its anchorage in the stiffening girder
const ANH=()=>b.H(AN)+1.55,cab=s=>{const a=Math.abs(s);if(a<=TW)return LOWC+(TOP-LOWC)*(a/TW)**2;const u=(a-TW)/(AN-TW);return mix(TOP,ANH(),u)-4*1.35*u*(1-u)};
const HANG=(()=>{const o=[];for(let i=-10;i<=10;i++)o.push(i*GP);for(let i=1;i<=7;i++)for(const g of[-1,1])o.push(g*(TW+i*GP));return o})();
export function build(ctx){const{B}=ctx,K=kit(ctx,b),{F,low,at,set,H,face,sweep,bar,strut,rail,post,stack}=K;B.ao=1;B.emis=0;B.flag=0;B.R=null;
  const steps=(a,c,n)=>Array.from({length:n+1},(_,i)=>mix(a,c,i/n)),secs=low?[[-106,-54],[-54,0],[0,54],[54,106.8]]:[[-106,-54],[-54,-18],[-18,18],[18,54],[54,106.8]];
  // ---- deck edge, floor and girders below
  for(const[a,c]of secs){const n=Math.round((c-a)/GP/(low?2:1)),X=steps(a,c,n);at((a+c)/2);B.bake=true;
    for(const g of[1,-1]){const f=(x,y)=>[g*x,y];
      // white steel fascia under the railing
      set(MAT.PLAIN,WHITE2);rail([f(W-.25,-.56),f(W+.18,-.56),f(W+.18,-.47),f(W+.1,-.45),f(W+.1,-.02),f(W+.2,.02),f(W+.2,.1),f(W-.1,.1),f(W-.1,0)],X);
      // the deep stiffening girder below the floor
      set(MAT.PLAIN,BLUEG);rail([f(CD+.3,-.2),f(CD+.3,-1.25)].reverse(),X);rail([f(CD-.3,-1.25),f(CD-.3,-.2)].reverse(),X);set(MAT.PLAIN,GREY);rail([f(CD-.45,-1.25),f(CD+.45,-1.25)],X);if(!low){rail([f(CD+.3,-1.25),f(CD+.45,-1.25),f(CD+.45,-1.19),f(CD+.3,-1.19)].slice(1),X)}}
    set(MAT.PLAIN,GREY);sweep(X.map(s=>[s,H(s)-.52]),-W,W,-1,[.45,.45,.45,.45]);B.bake=false;
    for(let i=0;i<n;i++){const s=X[i]+(low?0:0),y=H(s);at(s);
      for(const g of[1,-1]){const d0=g*(CD+.3),d1=g*(W-.1);
        // curved brackets that carry the footways
        set(MAT.PLAIN,WHITE2);const P=low?[[0,-1.15],[1,-.5]]:[[0,-1.15],[.35,-.98],[.7,-.74],[1,-.55]];for(let k=0;k<P.length-1;k++){const u=mix(d0,d1,P[k][0]),v=mix(d0,d1,P[k+1][0]);for(const[e,m]of[[-.05,-1],[.05,1]])B.q(F,[s+e,y+P[k][1],u],[s+e,y+P[k+1][1],v],[s+e,y-.45,v],[s+e,y-.45,u],[m,0,0],'s',[.8,.9,.6,.6]);B.q(F,[s-.12,y+P[k][1],u],[s+.12,y+P[k][1],u],[s+.12,y+P[k+1][1],v],[s-.12,y+P[k+1][1],v],[0,-1,0],'t',[.7,.7,.8,.8])}
        if(!low)post(s-.14,s+.14,y-.82,y-.54,Math.min(g*(W-.16),g*(W+.1)),Math.max(g*(W-.16),g*(W+.1)),'flrkb')}
      // cross girders between the main girders
      set(MAT.PLAIN,GREY);for(const[e,m]of[[-.04,-1],[.04,1]])B.q(F,[s+e,y-1.1,-CD+.3],[s+e,y-1.1,CD-.3],[s+e,y-.45,CD-.3],[s+e,y-.45,-CD+.3],[m,0,0],'s',[.6,.6,.45,.45]);B.q(F,[s-.14,y-1.1,-CD+.3],[s+.14,y-1.1,-CD+.3],[s+.14,y-1.1,CD-.3],[s-.14,y-1.1,CD-.3],[0,-1,0],'t',[.6,.6,.6,.6])}
    if(!low){set(MAT.PLAIN,GREY);for(const d of[-4.5,-1.5,1.5,4.5])sweep(X.map(s=>[s,H(s)-.78]),d-.1,d+.1,-1,[.55,.55,.55,.55])}}
  // ---- the girder above the floor, between road and footway: sloped and riveted toward the road
  for(const g of[1,-1])for(const[a,c]of[[-110.3,-TW-1.15],[-TW+1.15,TW-1.15],[TW+1.15,110.3]]){const n=Math.round((c-a)/GP/(low?3:1)),X=steps(a,c,n),f=(x,y)=>[g*x,y];B.bake=true;for(let i=0;i<n;i+=6){const Y=X.slice(i,i+7);at((Y[0]+Y[Y.length-1])/2);set(MAT.PLAIN,STEEL);
        set(MAT.PLAIN,[176,176,170]);rail([f(8.72,0),f(8.72,.94)],Y);rail([f(6.95,.9),f(6.5,-.1)],Y);set(MAT.PLAIN,[164,168,170]);rail((low?[f(6.95,.9),f(7.02,1),f(8.77,1),f(8.72,.92)]:[f(6.95,.9),f(6.9,.92),f(6.93,.98),f(7.06,1),f(8.77,1),f(8.79,.95),f(8.72,.92)]).reverse(),Y)}B.bake=false;
      if(!low){for(let s=a+RP;s<c-.3;s+=RP){const y=H(s);at(s,'hi');set(MAT.PLAIN,[150,152,150]);const q=(x0,h0,x1,h1)=>B.q(F,[s-.035,y+h0,g*x0],[s+.035,y+h0,g*x0],[s+.035,y+h1,g*x1],[s-.035,y+h1,g*x1],[0,.5,-g*.86]);q(6.48,-.08,6.915,.88);B.q(F,[s-.03,y+.02,g*8.74],[s+.03,y+.02,g*8.74],[s+.03,y+.92,g*8.74],[s-.03,y+.92,g*8.74],[0,0,g])}
        // rivets along the upper edge and the joints
        set(MAT.PLAIN,[188,188,182]);for(let s=a+.4;s<c;s+=.8){const y=H(s)+1.003;at(s,'hi');for(const x of[7.1,8.66]){const d=g*x;B.q(F,[s-.03,y,d-.03],[s+.03,y,d-.03],[s+.03,y+.012,d+.03],[s-.03,y+.012,d+.03],[0,1,0],'t')}}}}
  // ---- railings: white posts and rails, violet balusters
  for(const g of[1,-1])for(const[a,c]of secs){const n=Math.round((c-a)/RP),p=(c-a)/n,X=steps(a,c,low?Math.ceil(n/3):n),f=(x,y)=>[g*(W+x),y];at((a+c)/2);B.bake=true;set(MAT.PLAIN,WHITE);rail((low?[f(-.08,1.04),f(-.08,1.16),f(.18,1.16),f(.18,1.04)]:[f(-.1,1.07),f(-.1,1.13),f(-.06,1.16),f(.14,1.16),f(.18,1.13),f(.18,1.07),f(.1,1.03),f(-.02,1.03),f(-.1,1.07)]).reverse(),X);B.bake=false;
      set(MAT.PLAIN,VIO);for(const[h0,h1]of low?[[.9,1.03]]:[[.86,.91],[.985,1.03],[.14,.19]]){rail([f(.07,h0),f(.07,h1)],X);rail([f(0,h1),f(0,h0)],X);if(!low&&h0<.95)rail([f(.07,h1),f(0,h1)],X)}
      for(let i=0;i<=n;i++){const s=a+i*p,y=H(s);at(s);if(i<n){set(MAT.PLAIN,WHITE);if(low){const[x,z]=g>0?[W-.04,W+.12]:[-W-.12,-W+.04];post(s-.09,s+.09,y+.08,y+1.05,x,z,'fk')}else{for(const[e,m]of[[-.085,-1],[.085,1]])B.q(F,[s+e,y+.05,g*(W-.13)],[s+e,y+.05,g*(W+.16)],[s+e,y+1.05,g*(W+.12)],[s+e,y+1.05,g*(W-.03)],[m,0,0],'s',[.8,.9,.9,.8]);B.q(F,[s-.085,y+.05,g*(W-.13)],[s+.085,y+.05,g*(W-.13)],[s+.085,y+1.05,g*(W-.03)],[s-.085,y+1.05,g*(W-.03)],[0,0,-g]);B.q(F,[s-.085,y+.05,g*(W+.16)],[s+.085,y+.05,g*(W+.16)],[s+.085,y+1.05,g*(W+.12)],[s-.085,y+1.05,g*(W+.12)],[0,0,g])}
          set(MAT.PLAIN,VIO);const nb=low?2:8;for(let k=0;k<nb;k++){const e=s+.16+(p-.32)*(k+.5)/nb,w=low?.17:.028,yy=H(e);for(const[x,m]of[[0,-g],[.07,g]])B.q(F,[e-w,yy+.17,g*(W+x)],[e+w,yy+.17,g*(W+x)],[e+w,yy+.88,g*(W+x)],[e-w,yy+.88,g*(W+x)],[0,0,m]);if(!low)for(const[q,o]of[[e-w,-1],[e+w,1]])B.q(F,[q,yy+.17,g*W],[q,yy+.17,g*(W+.07)],[q,yy+.88,g*(W+.07)],[q,yy+.88,g*W],[o,0,0],'s',[.7,.85,.85,.7])}
          if(!low)for(let k=0;k<4;k++){const e=s+.27+(p-.54)*k/3,yy=H(e);for(const[x,m]of[[0,-g],[.07,g]])B.q(F,[e-.05,yy+.9,g*(W+x)],[e+.05,yy+.9,g*(W+x)],[e+.05,yy+.99,g*(W+x)],[e-.05,yy+.99,g*(W+x)],[0,0,m])}}}}
  // ---- towers on their river piers
  for(const e of[-1,1])tower(ctx,K,e*TW);
  // ---- cables, clamps and hangers
  for(const g of[1,-1]){const d=g*CD;for(const[a,c,n]of[[-AN,-TW,low?7:14],[-TW,TW,low?14:32],[TW,AN,low?7:14]]){at((a+c)/2);set(MAT.PLAIN,RED);B.bake=!low&&false;hexTube(K,steps(a,c,n).map(s=>[s,cab(s)]),d,.19)}
    for(const s of HANG){const y=cab(s),sl=(cab(s+.2)-cab(s-.2))/.4,l=Math.hypot(1,sl),u=[1/l,sl/l],y0=H(s)+GT;at(s);set(MAT.PLAIN,WHITE);hexTube(K,[-.42,-.34,.34,.42].map((t,i)=>[s+u[0]*t,y+u[1]*t]),d,i=>i===0||i===3?.2:.27,low);
      const L=y-y0;if(L<1.1)continue;const sock=(h0,h1,w)=>{if(low)B.lathe(...K.pt(s,d),[[w,h0],[w,h1]],4);else B.lathe(...K.pt(s,d),[[w*.5,h0],[w,h0+.05],[w*1.12,h0+.1],[w,h0+.15],[w,h1-.15],[w*1.12,h1-.1],[w,h1-.05],[w*.5,h1]],6)};
      // foot cast like a flared bracket, pin, sockets, rod
      const fh=Math.min(.95,L*.35);for(let k=0;k<2;k++){const r=[[.3,0],[.13,.3],[.1,.8],[.07,1]],hw=[.16,.12,.1,.07];for(let j=0;j<r.length-1;j++){if(low&&k)continue;const h0=y0+fh*r[j][1],h1=y0+fh*r[j+1][1];if(k===0){for(const m of[1,-1])B.q(F,[s-r[j][0],h0,d+m*hw[j]],[s+r[j][0],h0,d+m*hw[j]],[s+r[j+1][0],h1,d+m*hw[j+1]],[s-r[j+1][0],h1,d+m*hw[j+1]],[0,0,m])}else for(const m of[1,-1])B.q(F,[s+m*r[j][0],h0,d-hw[j]],[s+m*r[j][0],h0,d+hw[j]],[s+m*r[j+1][0],h1,d+hw[j+1]],[s+m*r[j+1][0],h1,d-hw[j+1]],[m,.3,0],'s')}}
      if(L>2.6){sock(y0+fh,y0+fh+.75,.1);sock(y-1.15,y-.4,.085)}strut([s,y0+fh*.9,d],[s,y-.2,d],.075,1)}
    // where the cable goes into the girder
    for(const e of[-1,1]){const s0=e*(AN-1.6),s1=e*(AN+1.1),s2=e*(AN+6.9),y0=b.H(AN)+.97,P=[[s0,y0],[e*(AN-.7),y0+1.3],[s1,y0+1.24],[s2,b.H(AN+7)+.97]];at(s1);set(MAT.PLAIN,WHITE);B.bake=true;for(const m of[1,-1]){const z=d+m*.4;B.q(F,[P[0][0],y0-.1,z],[P[3][0],P[3][1]-.05,z],[P[2][0],P[2][1],z],[P[1][0],P[1][1],z],[0,0,m])}for(let k=0;k<3;k++){const[u,h]=P[k],[v,i]=P[k+1],q=Math.hypot(v-u,i-h),N=[-(i-h)/q,(v-u)/q];if(N[1]<0){N[0]*=-1;N[1]*=-1}if(k===0){N[0]=-e*.8;N[1]=.6}B.q(F,[u,h,d-.4],[v,i,d-.4],[v,i,d+.4],[u,h,d+.4],[...N,0],'t')}B.bake=false}
    for(const s of[-TW-4*GP,-7*GP,7*GP,TW+4*GP])twin(ctx,K,s,d,g)}
  for(const e of[-1,1])abut(ctx,K,e);
  const C=ctx.colliders;for(const g of[1,-1])for(let s=-110;s<110;s+=27.5)for(const x of[6.45,8.75])C.push(['w',...b.pt(s,g*x),...b.pt(s+27.5,g*x),Math.min(H(s),H(s+27.5))-.3]);
  fenceWalk(ctx,b,W-.18)}
// six-sided tube along [s,h] points in the plane of the cable; r number or function of the index
function hexTube(K,P,d,r,cap=false){const{B,F}=K,R=i=>typeof r==='function'?r(i):r,n=P.length,ring=i=>{const a=P[Math.max(0,i-1)],c=P[Math.min(n-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1]),N=[-(c[1]-a[1])/l,(c[0]-a[0])/l];return Array.from({length:6},(_,k)=>{const t=k*Math.PI/3,x=Math.sin(t)*R(i),y=Math.cos(t)*R(i);return[P[i][0]+N[0]*y,P[i][1]+N[1]*y,d+x]})},S=P.map((_,i)=>ring(i));
  for(let i=0;i<n-1;i++){const a=P[i],c=P[i+1],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,N=[-(c[1]-a[1])/l,(c[0]-a[0])/l],T=[(c[0]-a[0])/l,(c[1]-a[1])/l],dr=(R(i)-R(i+1))/l;for(let k=0;k<6;k++){const m=(k+1)%6,t=(k+.5)*Math.PI/3,y=Math.cos(t),q=Math.hypot(1,dr);B.q(F,S[i][k],S[i+1][k],S[i+1][m],S[i][m],[(N[0]*y+T[0]*dr)/q,(N[1]*y+T[1]*dr)/q,Math.sin(t)/q],'f',y<-.2?[.65,.65,.65,.65]:null)}}}
// square frustum with half sizes [s,d]
function frus(K,s,d,r0,h0,r1,h1,ao=1){const{B,F}=K,C=(r,i)=>[[-r[0],-r[1]],[r[0],-r[1]],[r[0],r[1]],[-r[0],r[1]]][i%4],N=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const k=i%2?0:1,w=r0[k]-r1[k],l=Math.hypot(h1-h0,w)||1,n=(h1-h0)/l,a=C(r0,i),c=C(r0,i+1),e=C(r1,i+1),g=C(r1,i);B.q(F,[s+a[0],h0,d+a[1]],[s+c[0],h0,d+c[1]],[s+e[0],h1,d+e[1]],[s+g[0],h1,d+g[1]],[N[i][0]*n,w/l,N[i][1]*n],Math.abs(h1-h0)<Math.abs(w)?'t':'f',[ao,ao,ao,ao])}}
const TA=1,TB=1.27; // half length along the bridge, half width across
function tower(ctx,K,s0){const{B,F,low,at,set,post,stack,H,strut}=K,y=H(s0);at(s0);
  // granite pier with pointed, rounded ends
  B.bake=true;const nose=k=>{const o=[],hw=2.75+k,hl=12.2,tip=3.1+k*.6,n=low?4:6;for(const g of[1,-1])for(let i=0;i<=n;i++){const t=Math.PI*i/n,c=Math.cos(t),q=Math.sin(t);o.push([s0+g*hw*c,g*(hl+tip*q)])}return o};nose.c=[s0,0];
  set(MAT.GRANITE,WET);stack(nose,[[.35,-4],[.35,-1],[.05,-.8],[0,2.6]],false);set(MAT.GRANITE,GRD);stack(nose,low?[[0,2.6],[0,PT]]:[[0,2.6],[0,PT-.75],[.14,PT-.66],[.14,PT-.1],[.04,PT]]);
  // steel legs and cross beams standing on it
  set(MAT.PLAIN,WHITE2);post(s0-.5,s0+.5,y-2.0,y-1.1,-W+1.5,W-1.5,'flrbk',.7);for(const d of[-4.6,-1.6,1.6,4.6]){for(const e of[-1,1]){const q=(h0,h1,a,c,w)=>{for(const m of[1,-1])B.q(F,[s0+e*a-.16,h0,d+m*w],[s0+e*a+.16,h0,d+m*w],[s0+e*c+.16,h1,d+m*w],[s0+e*c-.16,h1,d+m*w],[0,0,m]);if(!low)for(const m of[1,-1])B.q(F,[s0+e*a+m*.16,h0,d-w],[s0+e*a+m*.16,h0,d+w],[s0+e*c+m*.16,h1,d+w],[s0+e*c+m*.16,h1,d-w],[m,0,0],'s')};q(PT,y-1.9,1.05,.35,.22)}}
  for(const g of[1,-1]){const d=g*CD;at(s0);B.bake=true;set(MAT.PLAIN,WHITE2);frus(K,s0,d,[TA+.35,TB+.45],PT,[TA,TB],PT+1.1,.85);frus(K,s0,d,[TA,TB],PT+1.1,[TA,TB],y-.5,.8);
    set(MAT.PLAIN,WHITE);const t0=[TA,TB],t1=[TA*.86,TB*.94],hT=TOP-1.75,hb=y-.5;frus(K,s0,d,t0,hb,t1,hT);
    // the dark base plates that grip the girder
    set(MAT.PLAIN,NAVY);frus(K,s0,d,[TA+.34,TB+.1],y+.0,[TA+.34,TB+.1],y+1.16);frus(K,s0,d,[TA+.34,TB+.1],y+1.16,[TA+.08,TB+.03],y+1.5);B.bake=false;
    if(!low){
      // plate joints: dark reveals up the corners, riveted strips
      set(MAT.PLAIN,[52,54,74]);const lerp=(h,k)=>mix(t0[k],t1[k],(h-hb)/(hT-hb));for(const[u,v]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const P=h=>[s0+u*(lerp(h,0)+.006),h,d+v*(lerp(h,1)-.085)],Q=h=>[s0+u*(lerp(h,0)+.006),h,d+v*(lerp(h,1)+.004)];B.q(F,P(y+1.5),Q(y+1.5),Q(hT),P(hT),[u,0,0],'s')}
      set(MAT.PLAIN,[190,188,184]);for(let h=y+2.6;h<hT-.3;h+=1.55)for(const u of[1,-1]){const a=lerp(h,0)+.012,w=lerp(h,1),c=lerp(h,1)+.012,z=lerp(h,0);B.q(F,[s0+u*a,h,d-w],[s0+u*a,h,d+w],[s0+u*a,h+.09,d+w],[s0+u*a,h+.09,d-w],[u,0,0],'s');B.q(F,[s0-z,h,d+u*c],[s0+z,h,d+u*c],[s0+z,h+.09,d+u*c],[s0-z,h+.09,d+u*c],[0,0,u])}}
    // gabled cap with the saddle housing over the cable
    set(MAT.PLAIN,WHITE);B.bake=true;frus(K,s0,d,[t1[0]+.06,t1[1]+.06],hT,[t1[0]+.06,t1[1]+.06],hT+.12);frus(K,s0,d,[t1[0]+.04,t1[1]+.04],hT+.12,[.5,.34],TOP-.12);B.bake=false;
    const n=low?5:9,R=.52;for(let i=0;i<n;i++){const A=t=>[s0+Math.cos(t)*R*1.15,TOP-.25+Math.sin(t)*R],p=A(Math.PI*i/n),q=A(Math.PI*(i+1)/n),t=Math.PI*(i+.5)/n;B.q(F,[p[0],p[1],d-.3],[q[0],q[1],d-.3],[q[0],q[1],d+.3],[p[0],p[1],d+.3],[Math.cos(t),Math.sin(t),0],'t');for(const m of[1,-1])B.tri(...[[s0,TOP-.25],p,q].map(c=>B.fv(F,c[0],c[1],d+m*.3,0,0,m,c[0],c[1],1)))}
    ctx.colliders.push(['w',...b.pt(s0-1.3,d-g*.95),...b.pt(s0+1.3,d-g*.95)],['w',...b.pt(s0-1.3,d+g*.95),...b.pt(s0+1.3,d+g*.95)])}}
function lampHead(ctx,K,s,d,h,w=.17){const{B,set}=K;set(MAT.PLAIN,[120,124,128]);frus(K,s,d,[.05,.05],h+.1,[.05,.05],h+.3);frus(K,s,d,[w*1.1,w*1.1],h-.05,[w*.5,w*.5],h+.12);B.flag=6;B.emis=ctx.opt.bake?0:110;B.c=[228,228,216];frus(K,s,d,[w*.82,w*.82],h-.42,[w,w],h-.05);B.flag=0;B.emis=0;B.c=[120,124,128];frus(K,s,d,[w*.86,w*.86],h-.46,[w*.86,w*.86],h-.42);ctx.glow.push([...b.pt(s,d),h-.25,1])}
// curved arm from the post out to the lamp
function arm(K,s,d,h,out,rise,w){const{low,set,strut}=K,n=low?3:6;set(MAT.PLAIN,[112,118,124]);let p=null;for(let i=0;i<=n;i++){const t=i/n,q=[s,h-.28*Math.sin(Math.PI*Math.min(1,t*1.2)*.6)+rise*t*t,d+out*t];if(p)strut(p,q,w,1);p=q}}
// plain twin lamps on a pair of slender uprights, in the line of the hangers
function twin(ctx,K,s,d,g){const{low,set,strut}=K,y=b.H(s)+GT,h=y+5.15;K.at(s);set(MAT.PLAIN,[186,188,188]);for(const e of low?[0]:[-.17,.17])strut([s+e,y,d],[s+e,h,d],.1,1);if(!low)for(const z of[.1,1.7,3.4,5.05])K.post(s-.24,s+.24,y+z,y+z+.1,d-.09,d+.09,'flrtbk');for(const o of[-1,1]){arm(K,s,d,h,o*1.5,.62,.075);lampHead(ctx,K,s,d+o*1.62,h+.38,.15)}}
// white standard with gilt edges, a coat of arms on each side, a mural crown and a golden galleon
function galleon(ctx,K,s,d,y){const{B,F,low,set,strut,post}=K;K.at(s);B.bake=true;set(MAT.PLAIN,WHITE);const T=y+5.35;frus(K,s,d,[.42,.42],y,[.36,.36],y+.16);frus(K,s,d,[.33,.33],y+.16,[.27,.27],T);B.bake=false;
  set(MAT.PLAIN,[158,128,80]);for(const[u,v]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const P=(h,o)=>{const r=mix(.33,.27,(h-y-.16)/(T-y-.16))+.008;return[r,o]};for(const k of[0,1]){const r0=.338,r1=.278,w=.07,A=(r,h,i)=>k?[s+u*(r-i*w),h,d+v*r]:[s+u*r,h,d+v*(r-i*w)];if(low&&k)continue;B.q(F,A(r0,y+.16,0),A(r0,y+.16,1),A(r1,T,1),A(r1,T,0),k?[0,0,v]:[u,0,0],k?'f':'s')}}
  // arms: cross of St George above, barry wavy blue and white below
  for(let k=0;k<4;k++){if(low&&k%2)continue;const[n0,n1]=[[1,0],[0,1],[-1,0],[0,-1]][k],o=.31,Q=(a,h,z)=>[s+n0*(o+z)+n1*a,h,d+n1*(o+z)-n0*a],N=[n0,0,n1],q=(a0,a1,h0,h1,z,c,pl)=>{B.c=c;B.q(F,Q(a0,h0,z),Q(a1,h0,z),Q(a1,h1,z),Q(a0,h1,z),N,n0?'s':'f')},h=T-1.35;
      q(-.36,.36,h+.1,h+1.12,.05,[216,214,208]);B.c=[216,214,208];B.tri(...[[-.36,h+.1],[.36,h+.1],[0,h-.1]].map(p=>{const v=Q(p[0],p[1],.05);return B.fv(F,...v,...N,p[0],p[1],1)}));
      if(!low){for(const[a0,a1,h0,h1]of[[-.36,-.33,h+.1,h+1.14],[.33,.36,h+.1,h+1.14],[-.36,.36,h+1.1,h+1.14]])q(a0,a1,h0,h1,.07,[150,152,150]);}
      q(-.33,.33,h+.86,h+.93,.06,[168,48,44]);q(-.045,.045,h+.74,h+1.08,.062,[168,48,44]);if(!low){q(-.09,.09,h+.82,h+.97,.066,[196,152,64])}
      const m=low?4:10;for(let j=0;j<3;j++)for(let i=0;i<m;i++){const a0=mix(-.33,.33,i/m),a1=mix(-.33,.33,(i+1)/m),w=a=>.035*Math.sin(a*19),hh=h+.15+j*.2;if(j===0&&Math.abs(a0+a1)/2>.26)continue;B.c=[84,150,196];B.q(F,Q(a0,hh+w(a0),.06),Q(a1,hh+w(a1),.06),Q(a1,hh+.1+w(a1),.06),Q(a0,hh+.1+w(a0),.06),N,n0?'s':'f')}}
  // the curved arms, the crown, the ship
  for(const o of[-1,1]){arm(K,s,d+o*.25,T-.02,o*1.75,1.05,.11);lampHead(ctx,K,s,d+o*2.05,T+.72,.21)}
  set(MAT.PLAIN,GOLD);frus(K,s,d,[.3,.3],T,[.36,.36],T+.1);frus(K,s,d,[.33,.33],T+.1,[.33,.33],T+.32);for(let k=0;k<4;k++)for(const a of low?[0]:[-.25,0,.25]){const[x,z]=[[1,0],[0,1],[-1,0],[0,-1]][k];post(s+x*.31-z*a-.055,s+x*.31-z*a+.055,T+.3,T+.45,d+z*.31+x*a-.055,d+z*.31+x*a+.055,'flrtk')}
  // hull along the roadway: sections from stern to stem
  const h=T+.42,HU=[[-.62,.16,.34,.30],[-.48,.2,.16,.27],[-.1,.23,.0,.2],[.28,.19,.05,.2],[.5,.1,.14,.3],[.66,.02,.28,.36]],sec=([x,w,lo,hi])=>[[x,hi,w],[x,mix(lo,hi,.35),w*.92],[x,lo,0],[x,mix(lo,hi,.35),-w*.92],[x,hi,-w]];
  for(let i=0;i<HU.length-1;i++){const a=sec(HU[i]),c=sec(HU[i+1]);for(let j=0;j<4;j++){const z=(a[j][2]+a[j+1][2]),n=j===0||j===3?[0,.1,Math.sign(z)]:[0,-.75,Math.sign(z)*.66];B.q(F,[s+a[j][0],h+a[j][1],d+a[j][2]],[s+c[j][0],h+c[j][1],d+c[j][2]],[s+c[j+1][0],h+c[j+1][1],d+c[j+1][2]],[s+a[j+1][0],h+a[j+1][1],d+a[j+1][2]],n,'f')}B.q(F,[s+a[0][0],h+a[0][1]-.03,d+a[0][2]],[s+c[0][0],h+c[0][1]-.03,d+c[0][2]],[s+c[4][0],h+c[4][1]-.03,d+c[4][2]],[s+a[4][0],h+a[4][1]-.03,d+a[4][2]],[0,1,0],'t')}
  B.q(F,[s-.62,h+.3,d-.16],[s-.62,h+.3,d+.16],[s-.62,h+.55,d+.13],[s-.62,h+.55,d-.13],[-1,0,0],'s');post(s-.62,s-.36,h+.28,h+.5,d-.17,d+.17,'flrtk');
  for(const[x,t,w]of[[-.4,1.12,.2],[-.02,1.5,.32],[.38,1.2,.24]]){strut([s+x,h+.1,d],[s+x,h+t,d],.04,1);
    // bellied sails, both faces
    for(const[y0,y1,k]of low?[[.38,t-.18,1]]:[[.36,.36+(t-.5)*.58,1],[.4+(t-.5)*.6,t-.14,.72]]){const n=low?2:4;for(let i=0;i<n;i++)for(let j=0;j<(low?1:2);j++){const J=low?1:2,P=(u,v)=>[s+x+.05+.16*k*Math.sin(Math.PI*(.15+.7*v))*(1-(u*2-1)**2*.6),h+mix(y0,y1,v),d+(u*2-1)*w*k*mix(1,.82,v)],u0=i/n,u1=(i+1)/n,v0=j/J,v1=(j+1)/J,c=(u0+u1)-1;for(const m of[1,-1])B.q(F,P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1),[m*.9,0,m*c*.5],'s')}}
    B.tri(...[[x,t],[x,t-.1],[x-.22,t-.05]].map(p=>B.fv(F,s+p[0],h+p[1],d+.01,0,0,1,0,0,1)));B.tri(...[[x,t],[x,t-.1],[x-.22,t-.05]].map(p=>B.fv(F,s+p[0],h+p[1],d-.01,0,0,-1,0,0,1)))}
  strut([s+.58,h+.3,d],[s+.95,h+.52,d],.035,1);ctx.colliders.push([...b.pt(s,d),.9])}
function abut(ctx,K,e){const{B,F,low,set,post,H}=K,w=e<0?b.w[0]:b.w[1],L=(s0,s1)=>[Math.min(s0,s1),Math.max(s0,s1)],bx=(g,s0,s1,h0,h1,x0,x1,o='flrtk')=>{const[u,v]=L(s0,s1);post(u,v,h0,h1,Math.min(g*x0,g*x1),Math.max(g*x0,g*x1),o)};K.at(w);B.bake=true;
  set(MAT.GRANITE,GRN);{const[a,c]=L(w,w+e*2);post(a,c,-3,H(w)-.95,-W-.1,W+.1,'flrtk')}
  for(const g of[1,-1]){const E=e<0?-129:128,n=low?3:6,Z=s=>level(b,s);
    // granite flank and parapet, rising and falling with the road
    for(let i=0;i<n;i++){const s0=mix(w,E,i/n),s1=mix(w,E,(i+1)/n),[u,v]=L(s0,s1),x0=g*(W-.02),x1=g*(W+.44),q=(a,c,d,m,nn,t)=>B.q(F,[u,a(u),d],[v,a(v),d],[v,c(v),m],[u,c(u),m],nn,t);set(MAT.GRANITE,GRN);q(()=>-1,s=>Z(s)+1.0,x1,x1,[0,0,g],'f');q(s=>Z(s)-.1,s=>Z(s)+1.0,x0,x0,[0,0,-g],'f');set(MAT.GRANITE,[120,114,104]);q(s=>Z(s)+1.0,s=>Z(s)+1.0,g*(W-.08),x0,[0,-1,0],'t');q(s=>Z(s)+1.0,s=>Z(s)+1.17,g*(W-.08),g*(W-.08),[0,0,-g],'f');q(s=>Z(s)+1.0,s=>Z(s)+1.17,g*(W+.5),g*(W+.5),[0,0,g],'f');q(s=>Z(s)+1.17,s=>Z(s)+1.17,g*(W-.08),g*(W+.5),[0,1,0],'t')}
    for(const s of[w,E]){const m=(s===w?-1:1)*e;B.c=GRN;B.q(F,[s,-1,g*(W-.02)],[s,-1,g*(W+.47)],[s,Z(s)+1.17,g*(W+.47)],[s,Z(s)+1.17,g*(W-.06)],[m,0,0],'s')}
    ctx.colliders.push(['w',...b.pt(w,g*W),...b.pt(E,g*W)]);
    // the end of the girder swells into a block that carries the galleon
    set(MAT.PLAIN,[176,176,170]);const s0=e*110.3,s1=e*112.9,y=Z(e*111.6);{const[u,v]=L(s0,s1),i0=e>0?0:.12,i1=e>0?.12:0,lo=[[u,6.43],[v,6.43],[v,8.98],[u,8.98]],hi=[[u+i0,6.93],[v-i1,6.93],[v-i1,8.9],[u+i0,8.9]],N=[[0,-1],[1,0],[0,1],[-1,0]];for(let i=0;i<4;i++){const j=(i+1)%4;B.q(F,[lo[i][0],y-.15,g*lo[i][1]],[lo[j][0],y-.15,g*lo[j][1]],[hi[j][0],y+GT,g*hi[j][1]],[hi[i][0],y+GT,g*hi[i][1]],[N[i][0]*.95,.25,g*N[i][1]*.95],N[i][0]?'s':'f')}B.q(F,...hi.map(p=>[p[0],y+GT,g*p[1]]),[0,1,0],'t')}
    B.bake=false;galleon(ctx,K,e*111.6,g*7.9,y+GT);ctx.colliders.push(['w',...b.pt(e*113,g*6.4),...b.pt(e*113,g*9)]);
    set(MAT.GRANITE,[150,148,140]);bx(g,e*112.3,e*113.4,Z(e*113)-.1,Z(e*113)+.72,W-2.5,W-1.5)}B.bake=false}
