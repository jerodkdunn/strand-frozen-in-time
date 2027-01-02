// Ornamental lamps: the scanned three-lantern standard with the cherubs on the south corners of Trafalgar Square,
// and the ship-topped standards before Admiralty Arch, modelled from two photographs of them.
import{MAT,Frame}from'./builder.js?v=aeb3b9e0';
import{ring,disc}from'./stmartin.js?v=aeb3b9e0';
import{lump}from'./orders.js?v=aeb3b9e0';
import{archLampAt}from'./arch.js?v=aeb3b9e0';
const BLK=[24,26,27],BRZ=Object.assign([62,66,56],{mt:.8}),set=(B,m,c)=>{B.m=m;B.c=c};
export const ORNATE=[[-421.6,-229.6,40],[-335.1,-227.6,-30]];
const glowing=(B,fn,e=165,c=[255,238,204])=>{set(B,MAT.PLAIN,c);B.flag=6;B.emis=e;fn();B.flag=0;B.emis=0};
export function lamps(ctx){const{B,GH}=ctx,low=B.low,n=low?10:16;B.flag=0;B.emis=0;B.bake=false;
  for(const[x,y,hd]of ORNATE){const g=GH(x,y)-.02,a=hd*Math.PI/180,L=[-Math.cos(a),Math.sin(a)],F=[Math.sin(a),Math.cos(a)];(ctx.statues??=[]).push({k:'lamp',x,y,h:g,hd,s:1});ctx.colliders.push([x,y,.75]);B.sel(x,y,'hero');
    // turned tin hats and glass bowls on the three arms
    for(const[u,v]of[[-.053,.868],[-.742,-.439],[.755,-.427]]){const px=x+L[0]*u+F[0]*v,py=y+L[1]*u+F[1]*v;set(B,MAT.PLAIN,BRZ);B.lathe(px,py,[[.02,5.1],[.2,5.09],[.21,5.135],[.40,5.145],[.415,5.17],[.40,5.195],[.29,5.225],[.2,5.265],[.15,5.32],[.118,5.37],[.102,5.42],[.11,5.455],[.165,5.49],[.165,5.51],[.12,5.55],[.07,5.6],[.036,5.64],[.022,5.67],[.038,5.705],[.02,5.74],[0,5.79]].map(p=>[p[0],p[1]+g]),n);
      glowing(B,()=>B.lathe(px,py,[[0,4.80],[.055,4.81],[.115,4.86],[.148,4.94],[.155,5.02],[.15,5.1]].map(p=>[p[0],p[1]+g]),n));ctx.glow?.push([px,py,g+4.7,.85])}}
  // ---- the lamps at Admiralty Arch
  for(const[x,y,tx,ty]of archLampAt()){const g=GH(x,y)-.02,at=u=>[x+tx*u,y+ty*u],F=new Frame([[x-tx*2,y-ty*2],[x+tx*2,y+ty*2]]);F.R=null;B.sel(x,y,'hero');ctx.colliders.push([x,y,.6]);const G=(p)=>p.map(q=>[q[0],q[1]+g]);set(B,MAT.PLAIN,BLK);
    // square plinth with canted corners, bulbous foot, fluted shaft
    B.lathe(x,y,G([[.56,-.1],[.56,.16],[.47,.24],[.44,.3],[.40,1.05],[.43,1.12],[.45,1.2],[.38,1.28],[.33,1.42],[.36,1.5],[.3,1.58],[.2,1.72],[.17,1.95],[.21,2.0],[.21,2.06],[.145,2.14]]),8);
    for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4,p=[x+Math.cos(a)*.38,y+Math.sin(a)*.38];B.lathe(p[0],p[1],G([[.11,.2],[.1,1.05],[.14,1.16],[.12,1.3],[.05,1.42],[0,1.46]]),6)}
    {const m=low?10:20;B.lathe(x,y,G([[.132,2.14],[.098,5.55]]),m);if(!low)for(let i=0;i<14;i++){const a=i/14*6.2832,c=Math.cos(a),s=Math.sin(a),V=(r,h,d)=>B.v(x+c*r-s*d,y+s*r+c*d,g+h,c,s,0,0,h,1/2048,1/2048,.9),q=[V(.142,2.16,-.012),V(.142,2.16,.012),V(.108,5.53,.009),V(.108,5.53,-.009)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}
    B.lathe(x,y,G([[.1,5.5],[.15,5.55],[.15,5.6],[.095,5.66],[.11,5.9],[.15,6.0],[.13,6.08],[.07,6.14],[.1,6.2],[.06,6.26],[.05,6.32]]),n);
    // the seal between the arms, and the galleon above it
    for(const e of[-1,1]){const S=e>0?F:new Frame([F.p[1],F.p[0]]);S.R=null;disc(B,S,2,g+6.62,.245,.06,18,1);ring(B,S,2,g+6.62,.2,.285,0,.085,18);ring(B,S,2,g+6.62,.11,.14,.05,.075,12);for(let k=0;k<5;k++)lump(B,S,2+Math.cos(k*1.257+1.57)*.06,g+6.62+Math.sin(k*1.257+1.57)*.06,.02,.05,.025,.06,k*1.257)}
    B.lathe(x,y,G([[.05,6.88],[.09,6.95],[.05,7.0]]),8);
    {const hull=[[-.2,7.2],[-.17,7.06],[-.05,6.99],[.08,7.0],[.19,7.09],[.25,7.25]];for(let i=0;i<hull.length-1;i++)for(const e of[-1,1]){const S=e>0?F:new Frame([F.p[1],F.p[0]]);S.R=null;const a=hull[i],b=hull[i+1],s0=2+e*a[0],s1=2+e*b[0];B.q(S,[s0,g+a[1],.02],[s1,g+b[1],.02],[s1,g+7.14+Math.abs(b[0])*.35,.075],[s0,g+7.14+Math.abs(a[0])*.35,.075],[0,-.3,1])}
      for(const[u,h]of[[-.09,7.46],[.03,7.58],[.13,7.44]]){const p=at(u);B.lathe(p[0],p[1],G([[.009,7.08],[.007,h]]),4);for(const e of[-1,1]){const S=e>0?F:new Frame([F.p[1],F.p[0]]);S.R=null;const c=2+e*u;B.q(S,[c-.06,g+7.2,.0],[c+.06,g+7.2,.0],[c+.05,g+h-.08,.03],[c-.05,g+h-.08,.03],[0,0,1]);B.q(S,[c+.06,g+7.2,-.0],[c-.06,g+7.2,-.0],[c-.05,g+h-.08,.03],[c+.05,g+h-.08,.03],[0,0,-1])}}}
    // curled arms and the two caged egg lanterns
    for(const e of[-1,1]){const S=e>0?F:new Frame([F.p[1],F.p[0]]);S.R=null;set(B,MAT.PLAIN,BLK);for(const T of[F,new Frame([F.p[1],F.p[0]])]){T.R=null;const c=T===F?2+e*.33:2-e*.33;ring(B,T,c,g+6.5,.13,.19,0,.03,14,e*(T===F?1:-1)>0?Math.PI:Math.PI*1.0,e*(T===F?1:-1)>0?Math.PI*2.1:Math.PI*-.1)}
      const p=at(e*.56);B.box(F,2+e*.4-(e<0?.18:.04),2+e*.4+(e<0?.04:.18),g+6.68,g+6.74,-.025,.025,'flrtb');set(B,MAT.PLAIN,BLK);
      B.lathe(p[0],p[1],G([[.15,6.42],[.235,6.44],[.235,6.49],[.17,6.53],[.2,6.58],[.2,6.62],[.13,6.66],[.12,6.74],[.15,6.78],[.06,6.86],[.03,6.92],[0,6.98]]),n);glowing(B,()=>B.lathe(p[0],p[1],G([[.03,5.93],[.085,5.98],[.155,6.12],[.2,6.27],[.215,6.37],[.2,6.43]]),n),150,[250,244,226]);
      set(B,MAT.PLAIN,BLK);B.lathe(p[0],p[1],G([[0,5.78],[.03,5.82],[.02,5.86],[.065,5.9],[.07,5.96],[.045,5.98]]),8);if(!low)for(let k=0;k<6;k++){const a=k*Math.PI/3,c=Math.cos(a),s=Math.sin(a),Q=[[.07,5.96],[.16,6.11],[.207,6.26],[.222,6.37],[.21,6.44]];for(let i=0;i<4;i++){const V=(r,h,d)=>B.v(p[0]+c*r-s*d,p[1]+s*r+c*d,g+h,c,s,0,0,0,1/2048,1/2048,1),q=[V(Q[i][0]+.008,Q[i][1],-.008),V(Q[i][0]+.008,Q[i][1],.008),V(Q[i+1][0]+.008,Q[i+1][1],.008),V(Q[i+1][0]+.008,Q[i+1][1],-.008)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}
      ctx.glow?.push([p[0],p[1],g+5.75,1])}}
  B.emis=0;B.flag=0}
