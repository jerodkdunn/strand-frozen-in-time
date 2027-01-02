import{brand,SW,SH,putMark,wide}from'./brands.js?v=3c857997';
import{MAT,rng,Frame}from'./builder.js?v=3c857997';
import{ngWall}from'./gallery.js?v=3c857997';
import{smWall}from'./stmartin.js?v=3c857997';
import{myWall}from'./stmary.js?v=3c857997';
// ---------------------------------------------------------------- styles
const ST=[214,205,186],WH=[226,220,206],CR=[222,210,182],YB=[164,144,112],YB2=[148,132,108],RB=[144,94,76],RB2=[132,82,66],BR=[116,94,78],GR=[196,192,182];
const pick=(r,a)=>a[Math.floor(r()*a.length)];
export function styleOf(s,r){
  switch(s){
    case'S':case'T':return{bw:3.5+r()*.6,gf:5.0,mat:MAT.ASHLAR,gmat:MAT.RUSTIC,col:pick(r,[ST,[208,200,184],[220,212,196]]),trim:null,win:pick(r,['ped','hood','arch']),order:r()<.6,bal:true,roof:r()<.7?'mansard':'flat',dorm:true,frame:pick(r,[[236,234,226],[60,58,54],[236,234,226]]),ww:.42,cor:1,bars:0};
    case'P':return{bw:4.2,gf:5.6,mat:MAT.ASHLAR,gmat:MAT.RUSTIC,col:[212,204,188],win:'ped',order:true,bal:true,roof:'flat',frame:[236,234,226],ww:.38,cor:1.1,bars:0,noShop:true};
    case'Q':return{ng:1,bw:3.45,gf:4.6,mat:MAT.ASHLAR,gmat:MAT.RUSTIC,col:[212,205,190],win:'ped',ratio:.5,order:false,pils:true,bal:true,roof:'flat',frame:[120,112,96],ww:.32,cor:1.2,bars:1,noShop:true,noDoor:true};
    case'C':return{bw:5,gf:6,mat:MAT.ASHLAR,gmat:MAT.ASHLAR,col:[214,207,190],win:'arch',ratio:.62,order:false,bal:true,roof:'flat',frame:[70,72,72],ww:.36,cor:1.0,bars:1,noShop:true,noDoor:true};
    case'CB':return{bw:5.4,gf:10.2,mat:MAT.BRICK,gmat:MAT.BRICK,col:[142,100,80],trim:[206,194,170],win:'arch',order:false,bal:false,roof:'none',frame:[200,196,186],ww:.36,cor:.5,bars:1,noShop:true,noDoor:true};
    case'H':return{bw:3.7,gf:5.4,mat:MAT.ASHLAR,gmat:MAT.RUSTIC,col:[220,206,176],win:'ped',order:true,bal:true,roof:'mansard',dorm:true,frame:[236,234,226],ww:.42,cor:1.1,bars:0,noShop:true};
    case'N':return{bw:3.0+r()*.5,gf:4.3,mat:MAT.STUCCO,gmat:MAT.STUCCO,col:pick(r,[WH,CR,[232,228,218],[224,214,196]]),win:pick(r,['hood','ped','arch0']),order:r()<.55,bal:r()<.5,roof:r()<.5?'mansard':'flat',dorm:true,frame:[240,238,232],ww:.4,cor:.75,bars:0};
    case'V':return{bw:2.7+r()*.7,gf:4.5,mat:MAT.BRICK,gmat:MAT.BRICK,col:pick(r,[RB,RB2,[152,106,82],[140,98,82],YB]),trim:pick(r,[ST,[216,206,184],[186,150,120]]),win:pick(r,['arch','hood','ped','arch']),order:r()<.25,bal:r()<.3,roof:pick(r,['mansard','gable','mansard','flat']),dorm:true,frame:pick(r,[[236,234,226],[236,234,226],[48,54,48]]),ww:.44,cor:.7,bars:0,bands:true,quoin:r()<.5,bayw:r()<.35};
    case'G':return{bw:2.5+r()*.5,gf:3.9,mat:MAT.BRICK,gmat:MAT.BRICK,col:pick(r,[YB,YB2,BR,[134,114,92],[124,102,84]]),trim:pick(r,[[214,206,190],[200,190,170]]),win:'gauged',order:false,bal:false,roof:pick(r,['mansard','flat','mansard']),dorm:true,frame:[240,238,232],ww:.4,cor:.32,bars:0};
    case'D':return{bw:3.1,gf:5.0,mat:MAT.ASHLAR,gmat:MAT.ASHLAR,col:pick(r,[[216,209,194],[208,202,190]]),win:'plain',order:false,vert:true,bal:false,roof:'step',frame:pick(r,[[58,62,58],[70,80,74],[40,42,44]]),ww:.52,cor:.35,bars:1};
    case'M':return{bw:3.0,gf:4.6,mat:pick(r,[MAT.CONCRETE,MAT.PLAIN]),gmat:MAT.PLAIN,col:pick(r,[GR,[168,164,156],[120,118,114]]),win:'plain',order:false,bal:false,roof:'plant',frame:[44,46,50],ww:.8,cor:.12,bars:3,modern:true};
    case'K':return{bw:3.12,gf:5.75,mat:MAT.BRICK,gmat:MAT.PLAIN,col:[150,86,70],trim:null,win:'flush',ratio:.52,order:false,bal:false,roof:'plant',frame:[214,216,216],ww:.5,cor:.14,bars:1,steel:true};
    case'W':return{bw:4,gf:6.2,mat:MAT.ASHLAR,gmat:MAT.ASHLAR,col:[178,160,126],trim:null,win:'arch',order:false,bal:false,roof:'gable',frame:[70,74,78],ww:.4,cor:.4,bars:1,noShop:true,chapel:true};
    // Lutyens's Grosvenor Estate: silver-grey brick and white render in a chequerboard, one square to each window
    case'L':return{bw:2.55,gf:3.1,mat:MAT.BRICK,gmat:MAT.BRICK,col:[150,140,128],trim:[228,224,214],win:'flush',ratio:.56,order:false,bal:false,roof:'flat',frame:[240,238,232],ww:.42,cor:.4,bars:0,noShop:true,chk:true};
    case'B':return{bw:3.0,gf:5.0,mat:MAT.CONCRETE,gmat:MAT.CONCRETE,col:[176,170,158],win:'brut',order:false,bal:false,roof:'plant',frame:[52,50,48],ww:.66,cor:.2,bars:3,noShop:true};
  }
}
// ---------------------------------------------------------------- glass
// glass verts: uv in metres centred on pane; mat=(w*12,h*12,seed,type); col = frame colour, a = AO
export function glass(B,F,s0,s1,h0,h1,d,type,seed,frame,o={}){(F.win||=[]).push([s0,s1,h0,h1]);
  const M0=B.M,m=B.m,c=B.c,e=B.emis,p2=B.p2,f=B.flag;B.M=B.mesh(B.kind==='hero'?'hglass':'glass');
  const w=s1-s0,h=h1-h0;B.m=Math.min(255,Math.round(w*12));B.emis=Math.min(255,Math.round(h*12));B.p2=seed&255;B.flag=type;B.c=frame;
  const ap=o.arch||0,cx=(s0+s1)/2,hy=(h0+h1)/2,V=(s,y,ao)=>B.fv(F,s,y,d,0,0,1,(s-s0)/w,(y-h0)/h,ao);
  if(!ap){const a=V(s0,h0,.8),b=V(s1,h0,.8),q=V(s1,h1,.62),r=V(s0,h1,.62);B.tri(a,b,q);B.tri(a,q,r)}
  else{const sp=h1-ap,z=V(cx,hy,.8),pts=[[s0,h0],[s1,h0]];const n=B.low?5:8;for(let i=0;i<=n;i++){const t=Math.PI*i/n;pts.push([cx+Math.cos(t)*w/2,sp+Math.sin(t)*ap])}
    const ids=pts.map(p=>V(p[0],p[1],p[1]>sp?.62:.8));for(let i=0;i<ids.length;i++)B.tri(z,ids[i],ids[(i+1)%ids.length])}
  B.M=M0;B.m=m;B.c=c;B.emis=e;B.p2=p2;B.flag=f
}
// opening reveals
export function reveal(B,F,a,b,c,d,dep,arch){
  const sp=arch?d-arch:d;
  B.q(F,[a,c,0],[a,c,-dep],[a,sp,-dep],[a,sp,0],[1,0,0],'s',[.8,.5,.5,.85]);
  B.q(F,[b,c,0],[b,c,-dep],[b,sp,-dep],[b,sp,0],[-1,0,0],'s',[.8,.5,.5,.85]);
  B.q(F,[a,c,0],[b,c,0],[b,c,-dep],[a,c,-dep],[0,1,0],'t',[1,1,.6,.6]);
  if(!arch)B.q(F,[a,d,0],[b,d,0],[b,d,-dep],[a,d,-dep],[0,-1,0],'t',[.6,.6,.35,.35]);
  else{const n=B.low?5:8,cx=(a+b)/2,r=(b-a)/2;for(let i=0;i<n;i++){const t=Math.PI*i/n,u=Math.PI*(i+1)/n,p=[cx+Math.cos(t)*r,sp+Math.sin(t)*arch],q=[cx+Math.cos(u)*r,sp+Math.sin(u)*arch],tm=(t+u)/2;
    B.q(F,[p[0],p[1],0],[q[0],q[1],0],[q[0],q[1],-dep],[p[0],p[1],-dep],[-Math.cos(tm),-Math.sin(tm),0],'s',[.75,.75,.4,.4])}}
}
export function archFill(B,F,a,b,sp,arch,top){ // wall between arch curve and flat line `top`
  const n=B.low?5:8,cx=(a+b)/2,r=(b-a)/2;for(let i=0;i<n;i++){const t=Math.PI*(n-i)/n,u=Math.PI*(n-i-1)/n,p=[cx+Math.cos(t)*r,sp+Math.sin(t)*arch],q=[cx+Math.cos(u)*r,sp+Math.sin(u)*arch];
    B.q(F,[p[0],p[1],0],[q[0],q[1],0],[q[0],top,0],[p[0],top,0],[0,0,1])}
}
const prof=(d,h,x)=>[[d,h],[d+x*.12,h+x*.05],[d+x*.22,h+x*.2],[d+x*.55,h+x*.34],[d+x*.6,h+x*.5],[d+x*.95,h+x*.56],[d+x*.95,h+x*.78],[d+x,h+x*.95],[d,h+x]];
export function cornice(B,F,s0,s1,h,x,d=0,o={}){
  const b=B.bake;B.bake=true;B.mould(F,s0,s1,prof(d,h,x),o);B.bake=b;
  if(o.dent!==false&&x>.55&&!B.low){const n=Math.floor((s1-s0)/(x*.42)),st=(s1-s0)/n;for(let i=0;i<n;i++){const c=s0+(i+.5)*st;B.box(F,c-st*.26,c+st*.26,h+x*.2,h+x*.42,d,d+x*.5,'flrb',.8)}}
}
export const band=(B,F,s0,s1,h,t,x,o)=>B.mould(F,s0,s1,[[0,h],[x*.7,h],[x,h+t*.3],[x,h+t*.8],[x*.5,h+t],[0,h+t]],o);
export function pediment(B,F,a,b,h,x,d=0,seg=false,rise=null){
  const w=b-a,c=(a+b)/2,r=rise??w*.2;B.mould(F,a,b,[[d,h],[d+x*.6,h+x*.1],[d+x,h+x*.35],[d+x,h+x*.5],[d,h+x*.55]],{m0:0,m1:0});
  const y=h+x*.5,n=seg?8:2;const P=[];for(let i=0;i<=n;i++){const t=i/n;P.push([a+w*t,seg?y+r*Math.sin(Math.PI*(.12+t*.76))-r*Math.sin(Math.PI*.12):y+r*(1-Math.abs(t*2-1))])}
  for(let i=0;i<n;i++){const p=P[i],q=P[i+1],th=x*.42;
    B.q(F,[p[0],y,d+.02],[q[0],y,d+.02],[q[0],q[1],d+.02],[p[0],p[1],d+.02],[0,0,1],'f',[.75,.75,.55,.55]);
    B.q(F,[p[0],p[1],d+x],[q[0],q[1],d+x],[q[0],q[1]+th,d+x],[p[0],p[1]+th,d+x],[0,0,1]);
    const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
    B.q(F,[p[0],p[1]+th,d+x],[q[0],q[1]+th,d+x],[q[0],q[1]+th,d],[p[0],p[1]+th,d],[-dy/l,dx/l,0],'t');
    B.q(F,[p[0],p[1],d+x],[q[0],q[1],d+x],[q[0],q[1],d],[p[0],p[1],d],[dy/l,-dx/l,0],'t',[.6,.6,.4,.4])}
}
export function balustrade(B,F,s0,s1,h,ht=1.05,d0=-.32,d1=0,o={}){
  B.box(F,s0,s1,h,h+.2,d0,d1,'ftlr');B.box(F,s0,s1,h+ht-.2,h+ht,d0-.03,d1+.04,'ftblr');
  const L=s1-s0,np=Math.max(1,Math.round(L/(o.pier||3.6))),pw=.42;
  for(let i=0;i<=np;i++){const c=s0+pw/2+(L-pw)*i/np;B.box(F,c-pw/2,c+pw/2,h,h+ht+.05,d0-.05,d1+.05,'flrt');
    if(o.urn&&i%2===0&&!F.curved){const q=F.at(c,(d0+d1)/2);B.lathe(q[0],q[1],[[.1,h+ht],[.16,h+ht+.15],[.08,h+ht+.25],[.26,h+ht+.6],[.2,h+ht+.75],[.05,h+ht+1.05],[0,h+ht+1.1]],8)}}
  for(let i=0;i<np;i++){const a=s0+pw+(L-pw)*i/np,b=s0+(L-pw)*(i+1)/np,n=Math.floor((b-a)/.27);
    for(let k=0;k<n;k++){const c=a+(k+.5)*(b-a)/n,dm=(d0+d1)/2,r=.075;
      // tapered 4-sided baluster, two stages
      const y0=h+.2,y1=h+.2+(ht-.4)*.42,y2=h+ht-.2;
      if(B.low){if(k&1)continue;B.q(F,[c-.1,y0,dm],[c+.1,y0,dm],[c+.06,y2,dm],[c-.06,y2,dm],[0,0,1]);continue}
      for(const[A,Bb,ra,rb]of[[y0,y1,r*.7,r*1.35],[y1,y2,r*1.35,r*.6]]){
        B.q(F,[c-ra,A,dm+ra],[c+ra,A,dm+ra],[c+rb,Bb,dm+rb],[c-rb,Bb,dm+rb],[0,0,1]);
        B.q(F,[c-ra,A,dm-ra],[c-ra,A,dm+ra],[c-rb,Bb,dm+rb],[c-rb,Bb,dm-rb],[-1,0,0],'s');
        B.q(F,[c+ra,A,dm+ra],[c+ra,A,dm-ra],[c+rb,Bb,dm-rb],[c+rb,Bb,dm+rb],[1,0,0],'s')}}}
}
export function pilaster(B,F,c,w,h0,h1,x,kind=1){
  B.box(F,c-w/2-.06,c+w/2+.06,h0,h0+w*.55,0,x+.06,'flrt');B.box(F,c-w/2,c+w/2,h0+w*.55,h1-w*.95,0,x,'flr');
  const y=h1-w*.95;
  if(kind){ // simplified leafy/ionic capital: flared blocks and volutes
    B.mould(F,c-w/2,c+w/2,[[x,y],[x+.05,y+.04],[x+.02,y+.08],[x+.05,y+w*.5],[x+.14,y+w*.75],[x+.14,y+w*.95],[0,y+w*.95]],{m0:.6,m1:.6});
    for(const s of[-1,1])B.box(F,c+s*w*.45-w*.13,c+s*w*.45+w*.13,y+w*.42,y+w*.74,x,x+.15,'flrb')
  }else B.mould(F,c-w/2,c+w/2,[[x,y],[x+.06,y+.05],[x+.03,y+w*.4],[x+.12,y+w*.7],[x+.12,y+w*.95],[0,y+w*.95]],{m0:.6,m1:.6})
}
export function column(B,F,s,d,r,h0,h1,o={}){
  const q=F.at(s,d),H=h1-h0,cap=o.cap??r*2.1,pr=[];
  pr.push([r*1.32,h0],[r*1.36,h0+r*.12],[r*1.3,h0+r*.3],[r*1.08,h0+r*.38],[r*1.16,h0+r*.55],[r,h0+r*.7]);
  const y0=h0+r*.7,y1=h1-cap;for(let i=1;i<=4;i++){const t=i/4;pr.push([r*(1-.16*t*t),y0+(y1-y0)*t])}
  if(o.order==='cor')pr.push([r*.95,y1+.02],[r*.86,y1+cap*.08],[r*1.02,y1+cap*.35],[r*.95,y1+cap*.38],[r*1.18,y1+cap*.68],[r*1.08,y1+cap*.7],[r*1.42,y1+cap*.88]);
  else pr.push([r*.94,y1+.02],[r*.86,y1+cap*.25],[r*1.1,y1+cap*.55],[r*1.2,y1+cap*.75]);
  B.lathe(q[0],q[1],pr,o.seg||14,{F,s,ur:r});
  const a=r*1.42;B.box(F,s-a,s+a,h1-cap*.13,h1,d-a,d+a,'flrb');B.box(F,s-r*1.42,s+r*1.42,h0-r*.3,h0,d-r*1.42,d+r*1.42,'flrt');
  B.q(F,[s-a,h1-cap*.13,d-a],[s+a,h1-cap*.13,d-a],[s+a,h1,d-a],[s-a,h1,d-a],[0,0,-1]);
  if(o.order==='ion')for(const e of[-1,1])for(const g of[-1,1]){const c=s+e*r*1.12;B.box(F,c-r*.3,c+r*.3,h1-cap*.62,h1-cap*.13,g>0?d+r*.4:d-r*1.15,g>0?d+r*1.15:d-r*.4,'flrb')}
  if(o.order==='cor')for(let i=0;i<8;i++){const t=i*Math.PI/4+.4,c=Math.cos(t),z=Math.sin(t);B.box(F,s+c*r*1.05-r*.17,s+c*r*1.05+r*.17,y1+cap*.12,y1+cap*(i%2?.72:.45),d+z*r*1.05-r*.17,d+z*r*1.05+r*.17,'flrtb')}
}
const fr=(s,a)=>[s[0]*a,s[1]*a,s[2]*a];
// fronts drawn from photographs, by name (fronts.js)
export const FX={};
// ---------------------------------------------------------------- one street facade
export function facade(B,F,b,st,o){
  if(st.chapel&&F.L>15)return chapel(B,F,st,o);if(st.ng)return ngWall(B,F,b,st,o);if(b.hero==='stmartin')return smWall(B,F,b,st,o);if(b.hero==='stmary')return myWall(B,F,b,st,{...o,west:F.nx<0});
  if(b.fx&&FX[b.fx](B,F,b,st,o)!==false)return;
  const r=o.r,{L}=F,H=o.H,h0=o.h0,hb=o.hb;let trim=st.trim||fr(st.col,1.04);const top=h0+H;
  const set=(m,c)=>{B.m=m;B.c=c};
  const f=o.f,gf=f===1?H:Math.min(st.gf,H*.42),nf=f===1?0:Math.max(1,f-1);let fh=(H-gf-(st.cor>.6?.6:.2))/Math.max(1,nf);
  const jog=L<1.7,mg=jog?0:Math.min(.7,L*.06),nb=jog?0:Math.max(1,Math.round((L-2*mg)/st.bw)),w=nb?(L-2*mg)/nb:0;
  const lv=[];{let y=h0+gf;for(let i=0;i<nf;i++){lv.push([y,y+fh]);y+=fh}}
  // cornice height & attic: with an order the top storey sits above the main cornice
  const attic=st.order&&nf>=3&&!jog,corH=attic?lv[nf-1][0]-.15:top-(st.cor>.6?.5:.15);
  // ---- upper walls
  const X=j=>mg+j*w;
  for(let i=0;i<nf;i++){
    const[y0,y1]=lv[i];set(st.mat,st.col);
    if(jog){B.panel(F,0,L,y0,y1);continue}
    const last=i===nf-1,mn=i===0,ratio=st.ratio??(mn?.68:last?.52:.6);let ww=w*st.ww,wh=(y1-y0)*ratio,ys=y0+(y1-y0)*(st.modern?.12:.22);
    if(st.vert){wh=(y1-y0)*.66;ys=y0+(y1-y0)*.2}if(st.win==='brut'){wh=(y1-y0)*.5;ys=y0+(y1-y0)*.32}
    if(st.modern)wh=(y1-y0)*.8;
    const arch=(st.win==='arch'&&(i%2===0||nf<4))?ww*.5:(st.win==='arch0'&&mn)?ww*.5:st.win==='gauged'&&st.mat===2&&i<nf-1?0:0;
    const yt=ys+wh;if(yt>y1-.08&&!arch)wh=y1-.1-ys;const yT=ys+wh,sp=yT-arch;
    const strips=F.curved?[...Array(nb)].map((_,j)=>[j===0?0:X(j),j===nb-1?L:X(j+1)]):[[0,L]];
    for(const[a,c]of strips){B.panel(F,a,c,y0,ys);B.panel(F,a,c,yT,y1)}
    const dep=st.modern?.14:st.win==='brut'?.55:st.mat===2?.16:.26;
    for(let j=0;j<=nb;j++){const a=j===0?0:X(j-1)+w/2+ww/2,c=j===nb?L:X(j)+w/2-ww/2;set(st.mat,st.col);B.panel(F,a,c,ys,yT)}
    if(st.chk&&!o.lod)for(let j=i&1;j<nb;j+=2){const a=X(j),z=a+w,c=a+w/2,d=.014;set(MAT.STUCCO,trim);B.panel(F,a,c-ww/2,y0,y1,d);B.panel(F,c+ww/2,z,y0,y1,d);B.panel(F,c-ww/2,c+ww/2,y0,ys,d);B.panel(F,c-ww/2,c+ww/2,yT,y1,d)}
    for(let j=0;j<nb;j++){
      const c=X(j)+w/2,a=c-ww/2,z=c+ww/2,seed=(o.seed*7+i*31+j*57)&255;set(st.mat,st.col);
      if(arch)archFill(B,F,a,z,sp,arch,yT);
      reveal(B,F,a,z,ys,yT,dep,arch);
      glass(B,F,a,z,ys,yT,-dep,st.bars,seed,st.frame,{arch});
      if(o.lod)continue;
      set(st.trim?MAT.STUCCO:st.mat===2?MAT.STUCCO:st.mat,trim);
      if(st.modern||st.chk)continue;
      // the headset draws the trim round a window as flat bands
      if(B.low&&!st.vert&&st.win!=='brut'){const t=.17;B.box(F,a-.14,z+.14,ys-.16,ys,0,.12,'ft');if(st.win==='gauged'){set(MAT.STUCCO,fr(st.col,1.12));B.panel(F,a-.12,z+.12,yT,yT+.26,.012);continue}if(arch){B.panel(F,a-t,a,ys,sp,.02);B.panel(F,z,z+t,ys,sp,.02);const n=5,R=ww/2;for(let k=0;k<n;k++){const P=(u,q)=>[c+Math.cos(u)*q,sp+Math.sin(u)*q*arch/R,.02],t0=Math.PI*k/n,t1=Math.PI*(k+1)/n;B.q(F,P(t0,R),P(t0,R+t),P(t1,R+t),P(t1,R),[0,0,1])}continue}B.panel(F,a-t,a,ys,yT+t,.02);B.panel(F,z,z+t,ys,yT+t,.02);B.panel(F,a,z,yT,yT+t,.02);if(mn||i===1&&nf>3){const y=yT+t;if(st.win==='ped'&&mn)pediment(B,F,a-t-.12,z+t+.12,y+.12,.24,0,(j&1)===1&&st.order);else B.box(F,a-t-.08,z+t+.08,y+.06,y+.27,0,.18,'ftb')}continue}
      if(st.vert){B.box(F,a-.02,z+.02,yT,Math.min(y1+(y1-y0)*.2,yT+(y1-y0)*.34),0,.03,'f',.9);continue}
      B.box(F,a-.14,z+.14,ys-.16,ys,-.02,.16,'flrtb');// sill
      if(st.win==='brut'){B.box(F,a-.3,a-.05,y0,y1,0,.45,'flr');continue}
      if(st.steel){set(MAT.STUCCO,fr(st.col,.93));B.box(F,a-.14,a,ys-.16,yT+.1,0,.09,'flr');B.box(F,z,z+.14,ys-.16,yT+.1,0,.09,'flr');B.box(F,a,z,yT,yT+.1,0,.09,'fb');continue}
      if(st.win==='gauged'){ // rubbed brick lintel
        set(MAT.STUCCO,fr(st.col,1.12));B.panel(F,a-.12,z+.12,yT,yT+.26,.012);continue}
      const t=.17,x=.075;
      if(!arch){B.box(F,a-t,a,ys,yT+t,0,x,'flr');B.box(F,z,z+t,ys,yT+t,0,x,'flr');B.box(F,a,z,yT,yT+t,0,x,'fb')}
      else{B.box(F,a-t,a,ys,sp,0,x,'fl');B.box(F,z,z+t,ys,sp,0,x,'fr');B.box(F,a-t-.05,a+.02,sp-.14,sp,0,x+.06,'flrtb');B.box(F,z-.02,z+t+.05,sp-.14,sp,0,x+.06,'flrtb');
        const n=8,R=ww/2;for(let k=0;k<n;k++){const t0=Math.PI*k/n,t1=Math.PI*(k+1)/n,P=(t_,q)=>[c+Math.cos(t_)*q,sp+Math.sin(t_)*q*arch/R];const A=P(t0,R),Bq=P(t0,R+t),C=P(t1,R+t),D=P(t1,R),tm=(t0+t1)/2;
          B.q(F,[A[0],A[1],x],[Bq[0],Bq[1],x],[C[0],C[1],x],[D[0],D[1],x],[0,0,1]);B.q(F,[Bq[0],Bq[1],0],[C[0],C[1],0],[C[0],C[1],x],[Bq[0],Bq[1],x],[Math.cos(tm),Math.sin(tm),0],'s')}
        B.box(F,c-.11,c+.11,yT-.02,yT+.34,0,x+.09,'flrtb')}
      if((mn||(i===1&&nf>3))&&!arch){const y=yT+t;
        if(st.win==='ped'){B.box(F,a-t,z+t,y,y+.12,0,x*.7,'f');if(mn)pediment(B,F,a-t-.12,z+t+.12,y+.12,.24,0,(j&1)===1&&st.order);else B.mould(F,a-t-.08,z+t+.08,[[0,y+.1],[.1,y+.14],[.2,y+.26],[.2,y+.32],[0,y+.36]],{m0:0,m1:0})}
        else B.mould(F,a-t-.08,z+t+.08,[[0,y+.05],[.1,y+.09],[.2,y+.2],[.2,y+.27],[0,y+.31]],{m0:0,m1:0});
        for(const e of[a-t+.04,z+t-.16])B.box(F,e,e+.12,y-.18,y+.08,0,.13,'flrb')}
      else if(!arch&&!last)B.box(F,c-.1,c+.1,yT,yT+t+.12,0,x+.07,'flrtb');
      if(mn&&st.balc&&j%2===0){}
    }
    if(!jog&&!o.lod){
      set(st.trim?MAT.STUCCO:st.mat,trim);
      if(st.bands&&i>0)band(B,F,0,L,y0-.02,.2,.06);
      else if(!st.vert&&!st.modern&&!st.steel&&!st.order&&i>0&&(i<2||st.mat!==2))band(B,F,0,L,y0,.18,.07);
      if(st.modern){set(st.mat,fr(st.col,.9));B.box(F,0,L,y0-.14,y0+.1,0,.1,'ftb');for(let j=0;j<=nb;j++)B.box(F,Math.max(0,X(j)-.06),Math.min(L,X(j)+.06),y0,y1,0,.13,'flr')}
      if(st.win==='brut'){B.box(F,0,L,y0-.3,y0+.35,0,.32,'ftb')}
    }
  }
  if(!jog&&!o.lod&&nf){
    set(st.trim?MAT.STUCCO:st.mat,trim);
    if(st.pils){for(let j=0;j<=nb;j++)pilaster(B,F,Math.min(L-.42,Math.max(.42,X(j))),.8,lv[0][0]+.05,corH-.2,.22,1)}
    if(st.order){const a=lv[0][0]+.05,z=corH-.35;const pw=Math.min(.62,w*.2);for(let j=0;j<=nb;j++){if(nb>5&&j>1&&j<nb-1&&o.seed%3===0&&j%2)continue;pilaster(B,F,Math.min(L-pw/2-.02,Math.max(pw/2+.02,X(j))),pw,a,z,.2,1)}
      B.mould(F,0,L,[[0,corH-.42],[.1,corH-.4],[.1,corH-.22],[.14,corH-.18],[.14,corH-.02],[0,corH]])}
    if(st.vert)for(let j=0;j<=nb;j++){const c=Math.min(L-.25,Math.max(.25,X(j)));B.box(F,c-.24,c+.24,lv[0][0],lv[nf-1][0]+fh*.9,0,.16,'flrt')}
    if(st.quoin){const n=Math.floor((corH-lv[0][0])/.42);for(let k=0;k<n;k++){const y=lv[0][0]+k*.42,q=k&1?.62:.4;if(B.low){B.panel(F,0,q,y+.02,y+.4,.03);B.panel(F,L-q,L,y+.02,y+.4,.03)}else{B.box(F,0,q,y+.02,y+.4,0,.05,'frtb');B.box(F,L-q,L,y+.02,y+.4,0,.05,'fltb')}}}
    // projecting timber/stone oriel bays on Victorian fronts
    if(st.bayw&&nb>=2&&nf>=3){for(let j=o.seed%2;j<nb;j+=2){const c=X(j)+w/2,hw=w*.42,y0=lv[0][0]+.3,y1=lv[Math.min(1,nf-2)][1]-.15;set(MAT.STUCCO,trim);oriel(B,F,c,hw,y0,y1,fh,st,o.seed+j)}}
  }
  // the wall carries on up behind cornice and blocking course: without it a slot of sky shows under the balustrade
  if(nf){set(st.mat,st.col);B.panel(F,0,L,lv[nf-1][1],top+.04)}
  // ---- main cornice & parapet
  set(st.trim?MAT.STUCCO:st.mat,trim);
  cornice(B,F,0,L,corH,st.cor,0,{dent:!o.lod&&!jog&&st.cor>.6});
  if(attic&&!o.lod)band(B,F,0,L,top-.35,.35,.28);
  const pt=top+(st.bal?1.15:.95);
  if(st.bal&&L>3&&!o.lod){balustrade(B,F,0,L,top+.02,1.1,-.34,0,{urn:st.order&&o.seed%2===0&&o.H>12});}
  else{set(st.mat,st.col);B.panel(F,0,L,top,pt-.14);B.q(F,[0,top-.6,-.34],[L,top-.6,-.34],[L,pt,-.34],[0,pt,-.34],[0,0,-1]);set(MAT.STUCCO,trim);if(!F.curved)B.box(F,0,L,pt-.14,pt,-.4,.07,'ftb');else B.mould(F,0,L,[[0,pt-.14],[.07,pt-.14],[.07,pt],[-.4,pt]])}
  // ---- ground floor
  ground(B,F,b,st,{...o,gf,trim,nb,w,mg,X,jog,set});
}
function oriel(B,F,c,hw,y0,y1,fh,st,seed){
  const P=0.75,a=c-hw,z=c+hw,k=.42;const pts=[[a,0],[a+k,P],[z-k,P],[z,0]];
  for(let i=0;i<3;i++){const p=pts[i],q=pts[i+1],A=F.at(p[0],p[1]),C=F.at(q[0],q[1]),G=new Frame([[A[0],A[1]],[C[0],C[1]]],i===1?.35:0,i===1?.35:0);G.R=F.R;const L=G.L;
    // reuse parent lightmap at matching position
    G.at0=G.at;const sh=p[0],sc=(q[0]-p[0])/L;const fr0=G.R;G.R=fr0?{...fr0,x:fr0.x+(sh/fr0.L)*(fr0.w-1),w:1+(fr0.w-1)*(sc*L/fr0.L),L}:null;
    const n=Math.max(1,Math.round((y1-y0)/fh));
    for(let f=0;f<n;f++){const h0=y0+(y1-y0)*f/n,h1=y0+(y1-y0)*(f+1)/n;B.panel(G,0,L,h0,h0+.75);B.panel(G,0,L,h1-.3,h1);B.panel(G,0,.1,h0+.75,h1-.3);B.panel(G,L-.1,L,h0+.75,h1-.3);
      glass(B,G,.1,L-.1,h0+.75,h1-.3,-.06,0,seed*13+f*5+i,st.frame);B.mould(G,0,L,[[0,h1-.22],[.1,h1-.16],[.1,h1-.05],[0,h1]])}
  }
  const A=pts.map(p=>[p[0],p[1]]);
  for(const[y,n]of[[y1,1],[y0,-1]]){const i=A.map(p=>B.fv(F,p[0],y,p[1],0,n,0,p[0],p[1],n>0?1:.4));if(n>0){B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])}else{B.tri(i[0],i[2],i[1]);B.tri(i[0],i[3],i[2])}}
  B.box(F,c-.25,c+.25,y0-.5,y0,0,.4,'flrb')
}
const SHOP=[[22,40,34],[26,30,44],[52,20,22],[24,24,26],[36,44,40],[236,230,216],[62,46,34],[18,52,60],[88,24,24],[240,238,232],[40,40,42],[30,54,40]];
// the Charing Cross Road block, bay by bay from south to north: [name,kind,...] w window box, d door, h house door
const CCR=[['Ole & Steen','d'],['Razer','w'],['Razer','d',1],["Sainsbury's Local",'d'],["Sainsbury's Local",'w'],["Sainsbury's Local",'d',1],['Seoul Plaza','w'],['Seoul Plaza','d',1],['House of Spells','w'],['House of Spells','d',1],['Oseyo','w'],['Oseyo','d',1],['Side Quest','w'],['Side Quest','d',1],['Vale Royal House','h']];
const CCB={'Ole & Steen':[[40,40,42],[244,243,238],'OLE & STEEN','heavy',7],'Razer':[[14,15,16],[60,226,72],'RAZER','heavy',9],"Sainsbury's Local":[[34,36,44],[255,140,24],"Sainsbury's Local",'heavy',7,[240,120,20],[250,246,240]],'Seoul Plaza':[[40,150,74],[246,246,250],'SEOUL PLAZA','heavy',7,[112,84,196],[250,250,255]],'House of Spells':[[22,26,36],[226,184,70],'House of Spells','times',8],'Oseyo':[[232,232,230],[36,38,42],'oseyo','round',7],'Side Quest':[[250,216,10],[24,24,20],'SIDE QUEST','heavy',9],'Vale Royal House':[[40,38,37],[150,152,154],'VALE ROYAL HOUSE','sans',0]};
function steelfront(B,F,b,st,o){
  const{L}=F,{h0,hb,gf,set}=o,y1=h0+gf,n=CCR.length,w=L/n,DK=[50,49,48],BZ=[92,66,48],lod=o.lod;
  set(MAT.PLAIN,DK);B.box(F,0,L,y1-.34,y1,-.2,.36,'ftb');B.box(F,0,L,y1-.62,y1-.44,-.1,.24,'ftb');B.panel(F,0,L,y1-1.5,y1-.3,-.1);
  for(let k=0;k<n;k++){const q=CCR[k],br=CCB[q[0]],a=k*w,z=a+w,p=.44,A=a+p,Z=z-p,yb=y1-1.62,c=(A+Z)/2,seed=(o.seed*7+k*41)&255;
    // paired steel piers with their flanges
    set(MAT.PLAIN,DK);for(const[e,g]of[[a,A],[Z,z]]){B.box(F,e,g,hb,y1-.34,-.3,.12,'flr');}
    for(const e of[A-.07,Z])B.box(F,e,e+.07,hb,y1-.62,-.1,.32,'flr');
    // curved bronze panel, lit from above, over a second beam
    set(MAT.PLAIN,BZ);const hi=y1-.66,P=[];for(let i=0;i<=4;i++){const t=i/4*Math.PI/2;P.push([.22-.26*Math.sin(t),yb+(hi-yb)*(1-Math.cos(t))])}
    for(let i=0;i<4;i++){const u=P[i],v=P[i+1],e=[0,8,26,60][i];B.emis=e;B.c=[BZ,[112,78,52],[150,100,58],[214,146,74]][i];const dx=v[0]-u[0],dy=v[1]-u[1],l=Math.hypot(dx,dy);B.q(F,[A,u[1],u[0]],[Z,u[1],u[0]],[Z,v[1],v[0]],[A,v[1],v[0]],[0,-dx/l,dy/l],'f')}
    B.emis=0;set(MAT.PLAIN,DK);B.box(F,A,Z,yb-.16,yb+.02,-.3,.26,'ftb');
    const yt=yb-.16,sill=h0+.42,tr=h0+3.05,fcol=[44,40,38];
    if(k%2===0){B.emis=90;set(MAT.PLAIN,[255,206,140]);B.box(F,z-.05,z+.05,y1-1.35,y1-1.2,.12,.22,'flrb');B.emis=0}
    if(q[1]==='h'){set(MAT.PLAIN,[40,38,37]);B.box(F,A,Z,hb,yt-.75,-.4,-.22,'f');glass(B,F,A,Z,yt-.72,yt,-.25,0,seed,fcol);B.box(F,A+.3,Z-.3,h0+2.5,h0+2.56,-.24,-.16,'ftb');for(let i=0;i<=4;i++){const s=A+.6+(Z-A-1.2)*i/4;B.box(F,s-.03,s+.03,h0+.1,h0+2.5,-.24,-.17,'flr')}
      const e=o.txt?.(br[2],br[3]);if(e){const h=.26;sign(B,F,c-.1,c-.1+e.w/64*h,h0+2.7,h0+2.7+h,-.2,e,br[1])}continue}
    glass(B,F,A,Z,tr+.08,yt,-.3,br[4],(seed+9)&255,fcol);
    set(MAT.PLAIN,fcol);B.box(F,A,Z,tr,tr+.1,-.34,-.16,'ftb');
    const face=(s0,s1,y0,yy,dd,g=1)=>{set(MAT.PLAIN,br[0]);B.emis=br[0][0]>200&&g?46:0;B.box(F,s0,s1,y0,yy,dd-.1,dd,'flrtb');const e=o.txt?.(br[2],br[3]);if(e){B.emis=90;const h=Math.min((yy-y0)*.72,(s1-s0)*.9/(e.w/64)),W=e.w/64*h,m=(s0+s1)/2,y=(y0+yy)/2;sign(B,F,m-W/2,m+W/2,y-h/2,y+h/2,dd+.012,e,br[1])}B.emis=0};
    if(q[1]==='w'){ // a boxed display window standing proud of the piers
      set(MAT.PLAIN,fcol);B.box(F,A+.1,Z-.1,hb,sill,-.3,.1,'flrt');B.box(F,A+.1,A+.2,sill,tr,-.3,.1,'flr');B.box(F,Z-.2,Z-.1,sill,tr,-.3,.1,'flr');B.box(F,A+.1,Z-.1,tr-.1,tr,-.3,.1,'ftb');glass(B,F,A+.2,Z-.2,sill,tr-.1,.05,br[4],seed,fcol);
      if(q[0]==='Seoul Plaza'){set(MAT.PLAIN,br[0]);B.emis=20;B.box(F,A+.1,Z-.1,tr+.12,yt-.05,-.28,-.1,'ftb');B.emis=0;set(MAT.PLAIN,[24,84,44]);for(let i=1;i<14;i++){const s=A+.1+(Z-A-.2)*i/14;B.box(F,s-.03,s+.03,tr+.12,yt-.05,-.1,-.085,'f')}}
      else if(q[0]==='Side Quest')face(Z-2.6,Z-.25,tr-.75,tr-.12,.2)}
    else{ // doors in a deep bronze portal
      const dw=2.1,d0=c-dw/2,d1=c+dw/2,dt=h0+2.95;set(MAT.PLAIN,BZ);B.box(F,d0-.12,d0,hb,dt,-.3,.42,'flr');B.box(F,d1,d1+.12,hb,dt,-.3,.42,'flr');B.box(F,d0-.12,d1+.12,dt,dt+.12,-.3,.42,'flrtb');set(MAT.GRANITE,[110,108,106]);B.box(F,d0,d1,hb,h0+.1,-.3,.36,'ft');
      for(const[u,v]of[[d0+.04,c-.03],[c+.03,d1-.04]])glass(B,F,u,v,h0+.12,dt,-.16,5,(seed+v*3)&255,BZ);
      set(MAT.PLAIN,[176,132,70]);if(!lod)for(const e of[-.12,.12])B.box(F,c+e-.018,c+e+.018,h0+.8,h0+1.9,-.1,-.06,'flr');
      for(const[u,v]of[[A,d0-.12],[d1+.12,Z]]){set(MAT.PLAIN,fcol);B.box(F,u,v,hb,sill,-.3,-.12,'ft');glass(B,F,u,v,sill,tr,-.28,br[4],(seed+5)&255,fcol)}
      face(d0-.35,d1+.35,tr+.12,Math.min(yt-.06,tr+.8),.02)}
    if(q[2]&&!lod){ // flat rectangular sign high on the pier
      const s=z,y=y1-2.55,bc=br[5]||br[0],fg=br[6]||br[1];set(MAT.PLAIN,[60,58,56]);B.box(F,s-.07,s+.07,y-.06,y+1.76,.3,1.32,'flrtb');set(MAT.PLAIN,bc);B.emis=bc[0]>200?46:0;B.box(F,s-.085,s+.085,y,y+1.7,.36,1.26,'lr');
      const e=o.txt?.(br[2],br[3]);if(e){B.emis=90;const p=F.at(s,.36),q2=F.at(s,1.26),tx=p[2],ty=p[3];for(const g of[1,-1]){const G=new Frame(g>0?[[p[0]+tx*.09,p[1]+ty*.09],[q2[0]+tx*.09,q2[1]+ty*.09]]:[[q2[0]-tx*.09,q2[1]-ty*.09],[p[0]-tx*.09,p[1]-ty*.09]]);const h=Math.min(.5,1.6/(e.w/64)),W=e.w/64*h;sign(B,G,.45-h/2,.45+h/2,y+.85-W/2,y+.85+W/2,0,e,fg,{v:1})}}B.emis=0}
  }
}
// the Welsh chapel at 83 Charing Cross Road: rubble stone, triple round-headed lights, a porch at one end and a gabled tower bay at the other
function chapel(B,F,st,o){
  const{L}=F,{h0,hb,H}=o,set=(m,c)=>{B.m=m;B.c=c},top=h0+H,C=st.col,TR=[196,178,146],A0=L*.2,A1=L*.77,TEAL=[52,92,100];
  const hole=(list,s0,s1,y0,y1)=>{ // wall with round-headed or square openings, all on one row: [a,b,sill,head,arched,type,colour]
    set(MAT.ASHLAR,C);let x=s0;for(const[a,z,c,d,ar,ty,fc]of list){const r=ar?(z-a)/2:0;B.panel(F,x,a,y0,y1);B.panel(F,a,z,y0,c);if(ar)archFill(B,F,a,z,d-r,r,d);B.panel(F,a,z,d,y1);reveal(B,F,a,z,c,d,.42,r);glass(B,F,a,z,c,d,-.42,ty,(a*37+c*11)&255,fc||[84,88,92],{arch:r});x=z;
        if(!o.lod){set(MAT.STUCCO,TR);if(ar){const n=8,R=r,t=.2,sp=d-r,m=(a+z)/2;for(let k=0;k<n;k++){const t0=Math.PI*k/n,t1=Math.PI*(k+1)/n,p=(u,q)=>[m+Math.cos(u)*q,sp+Math.sin(u)*q,.09],i=p(t0,R),j=p(t0,R+t),l=p(t1,R+t),e=p(t1,R);B.q(F,i,j,l,e,[0,0,1])}B.box(F,a-t,a,c,sp,0,.09,'fl');B.box(F,z,z+t,c,sp,0,.09,'fr')}B.box(F,a-.2,z+.2,c-.2,c,-.02,.14,'flrtb');set(MAT.ASHLAR,C)}}
    B.panel(F,x,s1,y0,y1)};
  const y1=h0+2.6,y2=h0+7.2,y3=top-1.1,bay=(A1-A0)/2;
  // nave: basement grilles, lower lights, tall upper lights
  {const lo=[],md=[],hi=[];for(let k=0;k<4;k++){const c=A0+(k+.5)*bay/2;if(k===0)lo.push([c-.75,c+.75,h0+.05,h0+2.25,0,6,TEAL]);else lo.push([c-1.05,c+1.05,h0+.1,h0+2.1,0,0,[30,32,34]])}
    for(let k=0;k<2;k++){const c=A0+(k+.5)*bay;md.push([c-1.55,c-.95,h0+3.7,h0+5.6,1,1],[c-.42,c+.42,h0+3.6,h0+6.2,1,1],[c+.95,c+1.55,h0+3.7,h0+5.6,1,1]);hi.push([c-1.75,c-.95,y2+.9,y3-1.5,1,1],[c-.6,c+.6,y2+.9,y3-.7,1,1],[c+.95,c+1.75,y2+.9,y3-1.5,1,1])}
    hole(lo,A0,A1,hb,y1);hole(md,A0,A1,y1,y2);hole(hi,A0,A1,y2,top);
    if(!o.lod){set(MAT.STUCCO,TR);for(const y of[y1,y2])B.mould(F,A0,A1,[[0,y-.12],[.12,y-.06],[.16,y+.06],[0,y+.14]],{m0:0,m1:0});for(let k=0;k<2;k++){const c=A0+(k+.5)*bay;for(const e of[-2.1,-1.93,-.77,.77,1.93,2.1])B.box(F,c+e-.06,c+e+.06,y2+.3,y3-1.75,0,.17,'flrt')}
      set(MAT.ASHLAR,C);B.box(F,A0+bay-.35,A0+bay+.35,hb,top-.6,0,.34,'flrt');set(MAT.PLAIN,[30,32,34]);for(let k=1;k<4;k++){const c=A0+(k+.5)*bay/2;B.box(F,c-1.15,c+1.15,h0+.05,h0+1.25,.1,.5,'flrt')}}}
  // south porch: steps up into a deep round arch
  {const c=A0/2,w=Math.min(1.35,A0*.36);set(MAT.ASHLAR,C);const sp=h0+4.1,r=w,d=1.5;B.panel(F,0,c-w,hb,y2);B.panel(F,c+w,A0,hb,y2);archFill(B,F,c-w,c+w,sp,r,sp+r);B.panel(F,c-w,c+w,sp+r,y2);reveal(B,F,c-w,c+w,h0,sp+r,d,r);B.panel(F,c-w,c+w,h0+1.1,sp+r,-d);set(MAT.PLAIN,TEAL);B.box(F,c-.7,c+.7,h0+1.2,h0+3.5,-d,-d+.08,'flrt');
    set(MAT.GRANITE,[170,162,146]);for(let i=0;i<6;i++)B.box(F,c-w,c+w,h0+i*.19-.1,h0+(i+1)*.19,-d,.05-i*.24,'ft');
    hole([[c-.95,c-.25,y2+1.4,y2+4.2,1,1],[c+.25,c+.95,y2+1.4,y2+4.2,1,1]],0,A0,y2,top)}
  // north bay: number 83, teal doors under a blind arch, paired lights above
  {const c=(A1+L)/2;hole([[c-.95,c+.95,h0+.12,h0+2.9,0,6,TEAL]],A1,L,hb,h0+3.1);set(MAT.STUCCO,TR);B.box(F,c-1.5,c+1.5,h0+2.95,h0+3.25,0,.16,'flrtb');set(MAT.ASHLAR,C);B.panel(F,A1,L,h0+3.1,y2);
    if(!o.lod){set(MAT.STUCCO,TR);for(const[R,x]of[[1.45,.2],[1.2,.13]]){const n=10,sp=h0+3.3;for(let k=0;k<n;k++){const t0=Math.PI*k/n,t1=Math.PI*(k+1)/n,p=(u,q)=>[c+Math.cos(u)*q,sp+Math.sin(u)*q,x];B.q(F,p(t0,R-.2),p(t0,R),p(t1,R),p(t1,R-.2),[0,0,1])}}B.mould(F,A1,L,[[0,y2-.7],[.2,y2-.6],[.2,y2-.4],[.3,y2-.3],[0,y2-.2]],{m0:0,m1:0})}
    hole([[c-1.15,c-.35,y2+.8,y2+3.6,1,1],[c+.35,c+1.15,y2+.8,y2+3.6,1,1]],A1,L,y2,top);set(MAT.ASHLAR,C);if(!o.lod)for(const e of[A1,L-.5])B.box(F,e,e+.5,hb,top,0,.22,'flr')}
  set(MAT.STUCCO,TR);cornice(B,F,0,L,top-.4,st.cor,0,{dent:false});set(MAT.ASHLAR,C);B.panel(F,0,L,top,top+.8);B.q(F,[0,top-.6,-.34],[L,top-.6,-.34],[L,top+.8,-.34],[0,top+.8,-.34],[0,0,-1]);set(MAT.STUCCO,TR);B.box(F,0,L,top+.8,top+.92,-.4,.07,'ftb')
}
export function ground(B,F,b,st,o){
  if(st.steel&&F.L>60)return steelfront(B,F,b,st,o);
  const{L}=F,{h0,hb,gf,r,set,trim,jog}=o,y1=h0+gf,gc=st.gcol||(st.gmat===2&&st.trim?st.trim:st.col),wc=st.gcol||st.col;
  set(st.gmat===2?MAT.STUCCO:st.gmat,gc);
  if(jog){B.panel(F,0,L,hb,y1);if(!o.lod)band(B,F,0,L,y1-.3,.3,.12);return}
  const shop=o.shop;
  if(!shop){
    // formal ground storey: round-headed or square openings in rusticated stone, one entrance
    const{nb,w,X}=o,ww=w*.42,ys=h0+1.05,yT=y1-1.0,ar=st.mat===2||st.vert||st.modern?0:ww*.5,door=st.noDoor?-1:nb>>1;
    set(st.gmat,wc);
    const strips=F.curved?[...Array(nb)].map((_,j)=>[j===0?0:X(j),j===nb-1?L:X(j+1)]):[[0,L]];
    for(const[a,c]of strips){B.panel(F,a,c,yT,y1)}
    for(let j=0;j<=nb;j++){const a=j===0?0:X(j-1)+w/2+ww/2,c=j===nb?L:X(j)+w/2-ww/2;B.panel(F,a,c,hb,yT,0,[.72,.72,1,1])}
    for(let j=0;j<nb;j++){const c=X(j)+w/2,a=c-ww/2,z=c+ww/2,dr=j===door,y=dr?h0+.12:ys;if(dr&&b.i===294&&!o.lod)o.ctx.mosaicDoor={F,c,h0};if(dr)o.drs?.push([c,ww]);set(st.gmat,wc);if(!dr)B.panel(F,a,z,hb,y,0,[.72,.72,1,1]);else B.box(F,a-.3,z+.3,hb,y,-.3,.35,'flrt');
      if(ar)archFill(B,F,a,z,yT-ar,ar,yT);reveal(B,F,a,z,y,yT,.36,ar);glass(B,F,a,z,y,yT,-.36,dr?6:st.bars,(o.seed*3+j*17)&255,dr?pickc(o.seed):st.frame,{arch:ar});
      if(o.lod)continue;set(MAT.STUCCO,trim);if(!dr)B.box(F,a-.12,z+.12,y-.16,y,0,.14,'flrtb');if(ar)B.box(F,c-.15,c+.15,yT-.05,yT+.45,0,.14,'flrtb');
      if(dr&&!ar){B.box(F,a-.3,a-.02,h0,yT+.1,0,.2,'flr');B.box(F,z+.02,z+.3,h0,yT+.1,0,.2,'flr');B.mould(F,a-.45,z+.45,[[0,yT+.1],[.3,yT+.2],[.42,yT+.4],[.42,yT+.5],[0,yT+.55]],{m0:0,m1:0})}}
    if(!o.lod){set(st.gmat,fr(wc,.94));B.box(F,0,L,hb,h0+.62,0,.09,'ft')}
    set(st.mat===2?MAT.STUCCO:st.mat,trim);if(!o.lod)B.mould(F,0,L,[[0,y1-.38],[.06,y1-.36],[.1,y1-.18],[.26,y1-.12],[.26,y1],[0,y1+.03]]);
    return
  }
  // ---- shopfronts
  const n=o.n||Math.max(1,Math.round(L/(5.2+r()*2.2))),sw=L/n,py=y1-.42,fy=py-.72; // fascia fy..py
  set(MAT.STUCCO,gc);B.panel(F,0,L,py,y1);
  // every named shop takes the bay it stands in on the map; the big ones spread into free neighbours
  const slot=Array(n).fill(null);for(const q of o.shops||[]){const k0=Math.max(0,Math.min(n-1,Math.floor(q.s/sw)));for(const d of[0,1,-1,2,-2]){const k=k0+d;if(k>=0&&k<n&&!slot[k]){slot[k]={q,br:brand(q.n),main:1};break}}}
  for(let w=2;w<5;w++)for(let k=0;k<n;k++){const S=slot[k];if(!S||!S.main||(S.br.w||1)<w)continue;for(const d of[w>>1,-(w>>1),1,-1,2,-2]){const j=k+d,m=k+Math.sign(d);if(j>=0&&j<n&&!slot[j]&&(slot[m]===null||slot[m].br===S.br)){slot[j]={q:S.q,br:S.br};break}}}
  for(let k=0;k<n;k++){
    const a=k*sw,z=a+sw,pw=.26,S=slot[k],br=S?.br,col=br?.b||(o.fm&&o.fm!==3&&!S?[34,33,31]:pickc(o.seed+k*5)),lt=col[0]+col[1]>330;
    if(!(o.fm===2&&!S)){set(MAT.STUCCO,gc);for(const e of[a,z-pw]){B.box(F,e,e+pw,hb,py,-.12,.13,'flr');if(!o.lod){B.box(F,e-.03,e+pw+.03,hb,h0+.38,0,.18,'flrt');B.mould(F,e-.02,e+pw+.02,[[.13,py-.75],[.2,py-.55],[.3,py-.2],[.3,py],[0,py]],{m0:0,m1:0})}}}
    if(o.fm===2&&!S){ // no shop is recorded here: the ground floor of a house, with windows and now and then a door
      const m=Math.max(1,Math.round(sw/2.7)),bw=sw/m,yT=py-.5;for(let j=0;j<m;j++){const p=a+j*bw,q=p+bw,c=(p+q)/2,ww=Math.min(1.3,bw*.44),dr=j===0&&(o.seed+k)%3===0,y=dr?h0+.12:h0+1.05,u=c-ww/2,v=c+ww/2;const bk=st.gmat===2&&o.seed%5>1;set(st.gmat===2&&!bk?MAT.STUCCO:st.gmat,bk?st.col:gc);if(dr)o.drs?.push([c,ww]);B.panel(F,p,u,hb,yT);B.panel(F,v,q,hb,yT);B.panel(F,p,q,yT,py);B.panel(F,u,v,hb,y);reveal(B,F,u,v,y,yT,.24,0);glass(B,F,u,v,y,yT,-.24,dr?6:st.bars,(o.seed*3+k*7+j*17)&255,dr?pickc(o.seed+k):st.frame);if(!dr&&!o.lod){set(MAT.STUCCO,trim);B.box(F,u-.1,v+.1,y-.14,y,0,.12,'flrtb')}}
      continue}
    const a1=a+pw,z1=z-pw,W=z1-a1;
    set(MAT.PLAIN,col);B.box(F,a1,z1,fy,py,-.1,.1,'ftb');
    if(S&&o.txt){B.emis=70;const c=(a1+z1)/2,fc=br.f||(lt?[24,26,30]:pickS(o.seed+k)),my=(fy+py)/2;
      if(br.stripe){B.emis=0;set(MAT.PLAIN,br.stripe);for(let q=a1+.1;q<z1-.3;q+=.62)B.box(F,q,Math.min(z1-.05,q+.44),fy+.05,fy+.11,.1,.112,'f');B.emis=70}
      if(br.L&&!br.pub&&o.ctx?.logo&&(S.main||(k&1)&&br.w>2)){const w=br.L.w>=0?br.L.w:br.L.s,ar=wide(w),H=.6;B.emis=0;
          if(br.L.w>=0)putMark(B,F,o.ctx,sign,w,c,my,W*.94,H,.114,col,fc,!br.b);
          else{const e=o.txt(br.t.replace(/[★●]\s*|^M  /g,''),br.y),h=.5,g=ar*H,t=e?Math.min(1,(W*.94-g-.18)/(e.w/64*h)):0,ww=e?e.w/64*h*t:0,x=c-(g+.16+ww)/2;putMark(B,F,o.ctx,sign,w,x+g/2,my,g+.01,H,.114,col,fc);if(e&&ww>.3){B.emis=70;sign(B,F,x+g+.16,x+g+.16+ww,my-h*t/2,my+h*t/2,.114,e,fc);B.emis=0}}}
      else if(S.main||(k&1)&&br.w>2){if(br.parts){const cs=br.parts.map(p=>[o.txt(p[0],p[2]),p]);let tw=cs.reduce((s,[e,p])=>s+(e?e.w/64*p[3]:0),0),q=Math.min(1,W*.94/tw),x=c-tw*q/2;for(const[e,p]of cs)if(e){const h=p[3]*q,ww=e.w/64*h;sign(B,F,x,x+ww,my+.03-h/2,my+.03+h/2,.114,e,p[1]);x+=ww}}
        else if(!br.coal){const e=o.txt(br.t,br.y);if(e){const h=Math.min(.66,W*.94/(e.w/64)),ww=e.w/64*h;sign(B,F,c-ww/2,c+ww/2,my-h/2,my+h/2,.114,e,fc)}}}
      B.emis=0;if(S.main&&(br.cafe||br.pub))(o.front||[]).push({F,s0:a1,s1:z1,h0,br})}
    if(!o.lod){set(MAT.PLAIN,fr(col,.92));B.mould(F,a1,z1,[[.1,py-.06],[.2,py],[.24,py+.07],[0,py+.12]],{m0:0,m1:0})}
    // glazing with recessed doorway
    const dw=Math.min(1.25,W*.3),side=(o.seed+k)%3,da=side===0?a1:side===1?(a1+z1)/2-dw/2:z1-dw,dz=da+dw,rec=.85,sr=h0+.48,seed=(o.seed*11+k*29)&255;
    const win=(p,q)=>{if(q-p<.15)return;set(MAT.PLAIN,col);B.box(F,p,q,hb,sr,-.3,-.02,'ft',.85);glass(B,F,p,q,sr,fy,-.08,S?S.q.c||2:2,seed,col);
      const m=Math.max(1,Math.round((q-p)/1.7));for(let i=0;i<=m;i++){const c=p+(q-p)*i/m;B.box(F,Math.max(p,c-.035),Math.min(q,c+.035),sr,fy,-.1,-.01,'flr')}
      B.box(F,p,q,fy-.72,fy-.66,-.1,-.02,'ftb')};
    win(a1,da);win(dz,z1);
    // door recess
    set(MAT.PLAIN,fr(col,.8));B.q(F,[da,hb,-rec],[da,hb,-.05],[da,fy,-.05],[da,fy,-rec],[1,0,0],'s',[.4,.7,.6,.35]);B.q(F,[dz,hb,-.05],[dz,hb,-rec],[dz,fy,-rec],[dz,fy,-.05],[-1,0,0],'s',[.7,.4,.35,.6]);
    B.q(F,[da,fy,-rec],[dz,fy,-rec],[dz,fy,-.05],[da,fy,-.05],[0,-1,0],'t',[.3,.3,.5,.5]);set(MAT.GRANITE,[150,146,140]);B.q(F,[da,h0+.03,-rec],[dz,h0+.03,-rec],[dz,h0+.03,.05],[da,h0+.03,.05],[0,1,0],'t',[.4,.4,.8,.8]);
    glass(B,F,da,dz,h0+.03,fy,-rec,5,seed+3,col);
    if(!o.lod&&(br?br.a!==undefined?br.a:br.b?0:(o.seed+k*3)%4===0:(o.seed+k*3)%4===0)){ // awning
      const c=br?.a||AWN[(o.seed+k)%AWN.length];set(MAT.PLAIN,c);const y=fy+.02,D=1.25,e=.55;B.q(F,[a1,y,.12],[z1,y,.12],[z1,y-e,D],[a1,y-e,D],[0,.91,.42],'t');B.q(F,[a1,y,.12],[z1,y,.12],[z1,y-e,D],[a1,y-e,D],[0,-.91,-.42],'t',[.5,.5,.8,.8]);
      B.q(F,[a1,y-e-.22,D],[z1,y-e-.22,D],[z1,y-e,D],[a1,y-e,D],[0,0,1]);B.q(F,[a1,y-e-.22,D],[z1,y-e-.22,D],[z1,y-e,D],[a1,y-e,D],[0,0,-1],'f',[.6,.6,.6,.6])}
    if(S?.main&&!o.lod){ // projecting sign with the shop's initial or emblem, readable from along the street
      const LS=!br.pub&&br.L&&o.ctx?.logo?br.L.s>=0?br.L.s:wide(br.L.w)<3.4?br.L.w:-1:-1,s=side===0?z1-.12:a1+.12,R=br.pub?.42:.3,y=br.pub?py+.35:fy+.05,bc=LS>=0?[242,241,237]:br.gb||col,g=LS>=0?{w:64}:o.txt?.(br.g,br.pub?'pub':'heavy');set(MAT.PLAIN,[26,26,28]);B.box(F,s-.015,s+.015,y+R*2+.03,y+R*2+.06,0,.18+R*2,'flrtb');if(br.pub)B.box(F,s-.045,s+.045,y-.05,y+R*2+.05,.12,.2+R*2,'flrtb');set(MAT.PLAIN,bc);B.box(F,s-.055,s+.055,y,y+R*2,.16,.16+R*2,'flrtb');
      if(g){const p=F.at(s,.16),q=F.at(s,.16+R*2),tx=p[2],ty=p[3];B.emis=70;for(const e of[1,-1]){const G=new Frame(e>0?[[p[0]-tx*.058,p[1]-ty*.058],[q[0]-tx*.058,q[1]-ty*.058]]:[[q[0]+tx*.058,q[1]+ty*.058],[p[0]+tx*.058,p[1]+ty*.058]]);if(LS>=0){putMark(B,G,o.ctx,sign,LS,R,y+R,R*1.75,R*1.75,0,[242,241,237],[26,26,28]);continue}const w=Math.min(1.9,g.w/64);sign(B,G,R-R*w*.8/1,R+R*w*.8/1,y+R*.2,y+R*1.8,0,g,br.gb?[244,243,238]:br.f||(lt?[24,26,30]:[236,226,196]))}B.emis=0}}
  }
  set(st.mat===2?MAT.STUCCO:st.mat,trim);if(!o.lod)B.mould(F,0,L,[[0,y1-.3],[.1,y1-.26],[.16,y1-.1],[.34,y1-.05],[.34,y1+.05],[0,y1+.1]])
}
const AWN=[[70,20,24],[20,44,36],[30,34,60],[196,186,164],[34,34,36]];
const pickc=s=>SHOP[((s*37)>>>0)%SHOP.length],pickS=s=>[[236,226,196],[240,240,236],[214,178,96],[232,232,228]][((s*13)>>>0)%4];
// text sign: flag 2 cuts the letters out of the lettering atlas; o.v turns the text to read downwards
export function sign(B,F,s0,s1,h0,h1,d,e,col,o={}){if(!e)return;
  const m=B.m,c=B.c,f=B.flag;B.m=MAT.PLAIN;B.c=col;B.flag=2;const u0=(e.x+1.5)/SW,u1=(e.x+e.w-1.5)/SW,v1=(e.y+1.5)/SH,v0=(e.y+62.5)/SH,U=(x,y,s,h)=>B.fv(F,s,h,d,0,0,1,x,y,1);
  const q=o.v?[[u1,v0],[u1,v1],[u0,v1],[u0,v0]]:[[u0,v0],[u1,v0],[u1,v1],[u0,v1]],i=[[s0,h0],[s1,h0],[s1,h1],[s0,h1]].map((p,k)=>U(q[k][0],q[k][1],p[0],p[1]));B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3]);B.m=m;B.c=c;B.flag=f
}
export function urn(B,x,y,h,s=1){B.lathe(x,y,[[.3,h],[.3,h+.3],[.12,h+.4],[.16,h+.5],[.36,h+.85],[.34,h+1.05],[.4,h+1.1],[.14,h+1.25],[.05,h+1.5],[0,h+1.52]].map(p=>[p[0]*s,h+(p[1]-h)*s]),8)}
