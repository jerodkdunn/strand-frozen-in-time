// Grosvenor House, Park Lane (Wimperis, Simpson & Guthrie, elevations by Lutyens, 1926-9): four brick wings running back from Park Lane, each stepped further
// from the road than the last, tied in pairs by cross wings, with stone bases, single-storey ranges along the pavements and stone pavilions on the roofs.
// Set out on the survey; levels come from three photographs whose cameras were solved together with it.
// u runs south along the fronts, v east from the north-west corner; heights are above sea level.
import{MAT,Frame}from'./builder.js?v=2d380640';
import{sign,balustrade,glass,pilaster}from'./facade.js?v=2d380640';
import{corinthian,corPilaster,ionPilaster,lump,swag}from'./orders.js?v=2d380640';
import{flag}from'./palace.js?v=2d380640';
import{bx,set,lit,bare,bays,flat,solid,run,clear,inPoly,front,sash,ring,open}from'./lm_parklane_kit.js?v=2d380640';
const A=163.3*Math.PI/180,SU=Math.sin(A),CU=Math.cos(A),L=(u,v)=>[-2312.62+SU*u-CU*v,23.2+CU*u+SU*v];
const BRI=[134,109,96],BRW=[160,104,82],STN=[196,189,172],STD=[168,161,145],WHT=[234,232,224],FRM=[241,240,234],BLK=[30,31,33],LEAD=[122,124,124],TILE=[120,104,92];
// storeys: stone base and its mezzanine, arched storey, five brick storeys to the corner notches, one more to the parapet
const C2=34.3,C1=38,ROW=[40.24,43.78,47.32,50.86,54.41,58.22],WH=2.13,WW=1.08,W0=[34.68,36.8],NT=56,TP=59,BD=60.25,LOW=31.02,TER=31.27,SP=2.95,SOOT=[128,123,111],CAP=[186,184,178];
const WIN=ROW.map(h=>[h-WH,h]);
// the four wings: u0,u1 north and south faces, v0,v1 west and east ends; cx = where the cross wing begins and ends
const WG=[{u0:0,u1:15.4,v0:0,v1:105.95},{u0:38.68,u1:54.6,v0:16.85,v1:105.75},{u0:69.58,u1:84.7,v0:30.6,v1:105.9},{u0:107.3,u1:124.7,v0:49.85,v1:107.55}];
const XW=[{u0:15.4,u1:38.68,v0:82.4,v1:99.3},{u0:84.7,u1:107.3,v0:85.4,v1:100.6}];
const fr=(B,a,b,h0,h1,res=.9)=>lit(B,[L(...a),L(...b)],h0,h1,res),fb=(a,b)=>bare([L(...a),L(...b)]);
const here=(B,F,s,k='hero')=>{const q=F.at(s,0);B.sel(q[0],q[1],k)};
const brick=(B,F,s0,s1,h0,h1,cols,rows,o={})=>{set(B,MAT.BRICK,BRI);front(B,F,s0,s1,h0,h1,cols,rows,{w:WW,rev:FRM,frame:FRM,...o,trim(a,z,y0,y1,j,i,low){if(low)return;set(B,MAT.BRICK,BRW);B.panel(F,a-.1,z+.1,y1,y1+.3,.012);set(B,MAT.PLAIN,[150,120,98]);B.box(F,a-.05,z+.05,y0-.09,y0,-.1,.05,'ft')}})};
// stone-framed round-headed window set in the brick two storeys tall
function niche(B,F,c,row){const y0=WIN[row][0]-.3,y1=ROW[row],n=B.low?6:12,r=.56,sp=y1+.45-r;set(B,MAT.ASHLAR,STN);const P=[[c-.95,y0-.35]];
  for(const[w,x,d]of[[.98,.05,0],[.78,.11,1]]){const R=w,a=[];for(let i=0;i<=n;i++){const t=Math.PI*(n-i)/n;a.push([c+Math.cos(t)*R,sp+.1+Math.sin(t)*R])}
    const inn=d?r:.78;for(let i=0;i<n;i++){const t0=Math.PI*(n-i)/n,t1=Math.PI*(n-i-1)/n,b=[[c+Math.cos(t0)*inn,sp+(d?0:.1)+Math.sin(t0)*inn],[c+Math.cos(t1)*inn,sp+(d?0:.1)+Math.sin(t1)*inn]];B.q(F,[b[0][0],b[0][1],x],[b[1][0],b[1][1],x],[a[i+1][0],a[i+1][1],x],[a[i][0],a[i][1],x],[0,0,1]);
        if(!B.low){const m=(t0+t1)/2;B.q(F,[a[i][0],a[i][1],0],[a[i+1][0],a[i+1][1],0],[a[i+1][0],a[i+1][1],x],[a[i][0],a[i][1],x],[Math.cos(m),Math.sin(m),0],'s')}}
    for(const e of[-1,1]){const p=c+e*R,q=c+e*inn;B.box(F,Math.min(p,q),Math.max(p,q),y0,sp+.1,0,x,'flr')}}
  B.box(F,c-1.08,c+1.08,y0-.2,y0,0,.2,'flrtb');B.box(F,c-1.0,c-.7,y0-.55,y0-.2,0,.12,'flrb');B.box(F,c+.7,c+1.0,y0-.55,y0-.2,0,.12,'flrb');B.box(F,c-.13,c+.13,sp+.55,sp+1.15,0,.2,'flrt');
  for(const e of[-1,1])B.box(F,c+e*.87-.13,c+e*.87+.13,sp-.02,sp+.14,0,.16,'flrtb');
  sash(B,F,c-r,c+r,y0+.02,sp,.03,c*7|0,FRM);glass(B,F,c-r,c+r,sp-.02,sp+r,.032,3,c*5|0,FRM,{arch:r})}
// arched storey in channelled stone; each window in a moulded frame with cut corners
function arched(B,F,s0,s1,cols){const low=B.low;set(B,MAT.ASHLAR,STN);const y0=34.95,sp=36.55,w=.56;front(B,F,s0,s1,C2,C1-.75,cols,[[y0,sp+.52]],{w:w*2,dp:.22,pane(a,z,p,q,d,j,i){sash(B,F,a,z,p,q,d,j*31+7,FRM)}});
  set(B,MAT.ASHLAR,STN);
  for(const c of cols){if(c-1.1<s0||c+1.1>s1)continue;const O=[[-1,y0-.05],[-.72,y0-.42],[.72,y0-.42],[1,y0-.05],[1,sp+.1],[.74,sp+.62],[.3,sp+.86],[-.3,sp+.86],[-.74,sp+.62],[-1,sp+.1]],I=[[-w,y0],[-w,y0],[w,y0],[w,y0],[w,sp],[w*.82,sp+.35],[w*.36,sp+.54],[-w*.36,sp+.54],[-w*.82,sp+.35],[-w,sp]];
    for(let i=0;i<10;i++){const j=(i+1)%10,a=O[i],b=O[j],p=I[i],q=I[j];B.q(F,[c+p[0],p[1],.05],[c+q[0],q[1],.05],[c+b[0],b[1],.1],[c+a[0],a[1],.1],[0,0,1]);if(!low){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;B.q(F,[c+a[0],a[1],0],[c+b[0],b[1],0],[c+b[0],b[1],.1],[c+a[0],a[1],.1],[dy/l,-dx/l,0],'s')}}
    // stone filling the corners above the arch
    for(const e of[-1,1]){B.q(F,[c+e*w,sp,.02],[c+e*w*.82,sp+.35,.02],[c+e*w*.82,sp+.54,.02],[c+e*w,sp+.54,.02],[0,0,1]);B.q(F,[c+e*w*.82,sp+.35,.02],[c+e*w*.36,sp+.54,.02],[c+e*w*.36,sp+.54,.02],[c+e*w*.82,sp+.54,.02],[0,0,1])}
    if(!low)B.box(F,c-.14,c+.14,sp+.5,C1-.72,0,.2,'flr')}
  if(!low){set(B,MAT.PLAIN,STD.map(v=>v*.7));for(let y=C2+.55;y<C1-.9;y+=.52){let s=s0;for(const c of[...cols,1e3]){const e=Math.min(c-1.02,s1);if(e-s>.1)B.panel(F,s,e,y,y+.035,.006);s=Math.max(s0,c+1.02)}}}}
// carved trophy hanging on the arched storey: fruit and ribbon
function trophy(B,F,c){if(B.low){set(B,MAT.ASHLAR,STD);B.box(F,c-.14,c+.14,C2+.5,C1-1,0,.14,'flrt');return}set(B,MAT.ASHLAR,STN.map(v=>v*.86));let h=C1-1;[.13,.09,.15,.12,.17,.13,.15,.12,.14,.1,.07].forEach((r,i)=>{lump(B,F,c+(i%2?.04:-.04),h,r,r*.9,r*.9,0,i);if(i%4===1)for(const e of[-1,1])lump(B,F,c+e*.15,h-.04,.07,.1,.07,0,e*.6);h-=r*1.55});set(B,MAT.ASHLAR,STN);B.box(F,c-.3,c+.3,C2+.02,C2+.5,0,.2,'flrt')}
const cor1=(B,F,s0,s1,o)=>{set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(F,s0,s1,[[0,C1-.78],[.06,C1-.72],[.06,C1-.5],[.14,C1-.44],[.36,C1-.3],[.4,C1-.14]],o);set(B,MAT.ASHLAR,SOOT);B.mould(F,s0,s1,[[.4,C1-.14],[.1,C1-.06],[.06,C1+.28],[0,C1+.3]],o);B.bake=false},
 cor2=(B,F,s0,s1,o)=>{set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(F,s0,s1,[[0,C2-1.2],[.05,C2-1.18],[.05,C2-.95],[.12,C2-.9],[.12,C2-.75],[.5,C2-.5],[.56,C2-.24]],o);set(B,MAT.ASHLAR,SOOT);B.mould(F,s0,s1,[[.56,C2-.24],[.5,C2-.16],[.14,C2-.05],[0,C2+.02]],o);B.bake=false};
const band=(B,F,s0,s1,o)=>{set(B,MAT.ASHLAR,[196,189,172]);B.bake=true;B.mould(F,s0,s1,[[0,TP-.05],[.04,TP],[.04,BD-.12],[.12,BD-.1],[.12,BD],[-.35,BD],[-.35,TP-.3]],o);B.bake=false},cope=(B,F,s0,s1,h)=>{set(B,MAT.ASHLAR,[186,180,166]);B.box(F,s0,s1,h-.1,h+.06,-.3,.06,'ftb')};
// Corinthian pilasters with their capitals, on tall plinths
function pil(B,F,c,g,p=2.6,w=.9){set(B,MAT.ASHLAR,STN);B.box(F,c-w*.62,c+w*.62,g,g+p,0,.2,'flrt');B.mould(F,c-w*.62,c+w*.62,[[.2,g+p-.2],[.24,g+p-.16],[.24,g+p-.04],[.14,g+p]],{m0:1,m1:1});if(B.low)pilaster(B,F,c,w,g+p,C2-1.18,.16);else{set(B,MAT.ASHLAR,CAP);corPilaster(B,F,c,w,g+p+.05,C2-1.18,.16)}}
// end of a wing: five bays, the outer two a storey lower
function end(ctx,F,g,o){const{B}=ctx,W=F.L,c=W/2,sp=o.sp||SP,cols=[-2,-1,0,1,2].map(k=>c+k*sp),low=B.low;here(B,F,c);const n=o.n;
  brick(B,F,0,W,C1+.3,NT,cols,WIN.slice(0,5),{skip:(j,i)=>j===2&&i===4});brick(B,F,n,W-n,NT,TP,cols,[WIN[5]]);niche(B,F,c,4);
  for(const[a,z]of[[0,n],[W-n,W]])cope(B,F,a,z,NT);o.band?band(B,F,n,W-n):cope(B,F,n,W-n,TP);
  arched(B,F,0,W,cols);cor1(B,F,0,W,{m0:1,m1:1});cor2(B,F,0,W,{m0:1,m1:1});
  const pc=[c-2*sp-1.35,c-2*sp+1.35,c+2*sp-1.35,c+2*sp+1.35].map(s=>Math.max(.5,Math.min(W-.5,s)));
  // what stands at the pavement: shops on Park Lane; on Park Street great openings in the middle and doors at the sides, or a plain row of windows between piers
  const wing4=o.plain,east=!o.west&&!wing4,M=east?[31.2,33.05]:wing4?[31.1,32.85]:[30.88,32.62],top=wing4?29.95:east?30.1:29.65;set(B,MAT.ASHLAR,STN);front(B,F,0,W,top,C2-1.2,cols,[M],{w:east?1.4:1.25,dp:.2,frame:FRM,keep:o.west});set(B,MAT.ASHLAR,STN);
  open(B,F,0,W,g,top,cols.map((q,j)=>wing4?[q-.68,q+.68,[[g+.5,26.3,2,j,BLK],[27.6,29.45,'sash',j,FRM]],.35]:east&&(j===0||j===4)?[q-.58,q+.58,[[g+.1,27.1,5,j,[62,46,40]],[28.25,30,'sash',j,FRM]],.35]:[q-(east?1.25:1.05),q+(east?1.25:1.05),[[g+.55,east?29.05:29.6,2,j,BLK]],.5]));
  if(wing4)for(let j=0;j<=5;j++){const q=Math.max(.5,Math.min(W-.5,c+(j-2.5)*(o.sp||SP)));set(B,MAT.ASHLAR,STN);B.box(F,q-.48,q+.48,g,29.6,0,.1,'flr');if(!low)B.mould(F,q-.48,q+.48,[[.1,29.55],[.16,29.6],[.13,29.7],[.24,29.85],[.24,29.95],[0,29.96]],{m0:1,m1:1})}
  if(wing4){set(B,MAT.ASHLAR,STN);B.mould(F,0,W,[[0,30.05],[.06,30.08],[.06,30.3],[.14,30.38],[.14,30.48],[0,30.52]])}
  if(east&&!low)for(const q of cols.slice(1,4)){set(B,MAT.PLAIN,BLK);B.box(F,q-1.25,q+1.25,29.05,30.05,-.5,.02,'flrb');B.box(F,q-1.3,q+1.3,28.98,29.1,0,.14,'flrtb')}
  if(!wing4)for(const q of pc)east?pil(B,F,q,g,27.05-g,1.0):pil(B,F,q,g);set(B,MAT.ASHLAR,STN);if(!low)for(const q of pc)trophy(B,F,q);else if(o.west)for(const q of pc)trophy(B,F,q);
  ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
// long side of a wing. segs: [s0,s1,base height,'stone'|'street'|'court']; dir: first bay from the west end
function flank(ctx,F,segs,cols,o){const{B}=ctx,W=F.L,n0=o.n0,n1=o.n1;
  const arch=o.arch||[],isA=(j,i,base)=>arch.some(([a,b])=>a===j&&b===i+base);
  // brick in lengths of about forty metres, so that each lies in its own block of the map
  const cut=[0];while(W-cut.at(-1)>60)cut.push(cut.at(-1)+40);cut.push(W);
  for(let k=0;k<cut.length-1;k++){const a=cut[k],z=cut[k+1],A0=Math.max(a,n0),Z0=Math.min(z,W-n1);here(B,F,(a+z)/2);brick(B,F,a,z,C1+.3,NT,cols,WIN.slice(0,5),{skip:(j,i)=>isA(j,i,0)});brick(B,F,A0,Z0,NT,TP,cols,[WIN[5]])}
  for(const[j,r]of arch){here(B,F,cols[j]);niche(B,F,cols[j],r)}
  const p0=o.west?0:W,bw=o.plain??13;here(B,F,W/2);if(n0)cope(B,F,0,n0,NT);if(n1)cope(B,F,W-n1,W,NT);
  if(o.rev){cope(B,F,W-n1-bw,W-n1,TP);band(B,F,n0,W-n1-bw)}else{cope(B,F,n0,n0+bw,TP);band(B,F,n0+bw,W-n1)}
  for(const[a,z,g,t]of segs){here(B,F,(a+z)/2);const inn=cols.filter(c=>c-.9>a&&c+.9<z);
    if(t==='stone'||t==='street'){arched(B,F,a,z,inn);cor1(B,F,a,z,o.m||{m0:0,m1:0})}else brick(B,F,a,z,C2,C1+.3,inn,[W0]);
    if(g>=C2-.5&&g<C2){B.bake=true;set(B,MAT.ASHLAR,STD);B.panel(F,a,z,g-.1,C2+.02);B.bake=false}
    if(g<C2-.5){set(B,MAT.ASHLAR,STN);const tall=g<26.8;front(B,F,a,z,tall?30:g,C2-1.2,inn,g<30.6?[[30.88,32.62]]:[],{w:1.25,dp:.2,frame:FRM});
      // at the ground: sashes along the streets, glazed openings between square piers round the court
      if(tall){set(B,MAT.ASHLAR,STN);if(t==='street'){front(B,F,a,z,g,30,inn,[[26.35,28.75]],{w:1.3,dp:.25,frame:FRM,keep:true});set(B,MAT.ASHLAR,STD);B.mould(F,a,z,[[0,29.5],[.08,29.54],[.08,29.7],[0,29.76]],{m0:0,m1:0});B.box(F,a,z,g,g+1.3,0,.1,'ft')}else open(B,F,a,z,g,30,inn.filter((q,j)=>j%2===0).map(q=>[q-1,q+1,[[g+.45,g+3.6,0,q*7|0,[78,60,48]]],.55]));set(B,MAT.ASHLAR,STN)}cor2(B,F,a,z,{m0:0,m1:0})}
    if(t!=='court'||g<29)ctx.colliders.push(['w',...F.at(a,0).slice(0,2),...F.at(z,0).slice(0,2)])}}
// stone pavilion: on each side a triumphal arch with four half columns; low tiled pyramid. half = the shallow ones over Park Street
function pavilion(ctx,u,v,wu,wv){const{B}=ctx,low=B.low,P=[L(u,v),L(u+wu,v),L(u+wu,v+wv),L(u,v+wv)],c=L(u+wu/2,v+wv/2);B.sel(...c,'hero');const y0=58.6,yb=60.45,yc=63.55,ye=64.72,yt=65.25;
  ring(P).forEach(([a,b],i)=>{const F=lit(B,[a,b],y0,65.4,.5),W=F.L,wide=W>7,m=W/2;B.bake=true;set(B,MAT.ASHLAR,STN);const O=wide?[[m-3.0,.34,59.3,62.65],[m,.62,59.3,63.1],[m+3.0,.34,59.3,62.65]]:[[m,.34,59.3,62.65]];let s=0;for(const[q,w,h0,h1]of O){B.panel(F,s,q-w,y0,ye);B.panel(F,q-w,q+w,y0,h0);B.panel(F,q-w,q+w,h1,ye);s=q+w}B.panel(F,s,W,y0,ye);B.bake=false;
    for(const[q,w,h0,h1]of O){const d=.5,ar=w>.5,sp=h1-w;for(const[x,e]of[[q-w,1],[q+w,-1]])B.q(F,[x,h0,0],[x,h0,-d],[x,h1,-d],[x,h1,0],[e,0,0],'s',[.8,.45,.4,.7]);B.q(F,[q-w,h1,0],[q+w,h1,0],[q+w,h1,-d],[q-w,h1,-d],[0,-1,0],'t',[.5,.5,.3,.3]);set(B,MAT.PLAIN,[46,47,50]);B.panel(F,q-w,q+w,h0,h1,-d);
      if(!low){set(B,MAT.PLAIN,[70,70,70]);for(let y=h0+.8;y<h1;y+=.8)B.box(F,q-w,q+w,y,y+.04,-d,-d+.04,'ft');B.box(F,q-.03,q+.03,h0,h1,-d,-d+.04,'flr')}set(B,MAT.ASHLAR,STN);
      if(ar){const n=low?6:12;for(let k=0;k<n;k++){const t=Math.PI*(n-k)/n,t1=Math.PI*(n-k-1)/n,pt=(r,t)=>[q+Math.cos(t)*r,sp+Math.sin(t)*r],p=pt(w,t),p1=pt(w,t1),o=pt(w+.28,t),o1=pt(w+.28,t1);B.q(F,[p[0],p[1],.08],[p1[0],p1[1],.08],[o1[0],o1[1],.08],[o[0],o[1],.08],[0,0,1]);B.q(F,[p[0],p[1],.02],[p1[0],p1[1],.02],[p1[0],h1+.01,.02],[p[0],h1+.01,.02],[0,0,1]);B.q(F,[o[0],o[1],0],[o1[0],o1[1],0],[o1[0],o1[1],.08],[o[0],o[1],.08],[Math.cos(t),Math.sin(t),0],'s')}
        B.box(F,q-.12,q+.12,sp+w-.05,sp+w+.5,0,.2,'flrt');for(const e of[-1,1]){B.box(F,q+e*(w+.14)-.14,q+e*(w+.14)+.14,h0,sp,0,.08,'flr');B.mould(F,q+e*(w+.3)-.34,q+e*(w+.3)+.34,[[0,sp-.16],[.12,sp-.12],[.16,sp],[0,sp+.02]])}}
      else{B.box(F,q-w-.16,q-w,h0,h1+.16,0,.07,'flrt');B.box(F,q+w,q+w+.16,h0,h1+.16,0,.07,'flrt');B.box(F,q-w,q+w,h1,h1+.16,0,.07,'fb');
        // stepped and lugged panel over the opening
        set(B,MAT.ASHLAR,STD);if(!low){B.box(F,q-.5,q+.5,h1+.3,h1+.42,0,.1,'flrtb');B.box(F,q-.3,q+.3,h1+.42,h1+.6,0,.07,'flrt');B.box(F,q-.38,q-.3,h1+.6,yc-.05,0,.05,'flr');B.box(F,q+.3,q+.38,h1+.6,yc-.05,0,.05,'flr')}set(B,MAT.ASHLAR,STN)}}
    const col=(wide?[-3.95,-1.9,1.9,3.95]:[-.95,.95]).map(k=>m+k);
    for(const q of col){const o=F.at(q,.02),az=Math.atan2(o[5],o[4]),r=.24,S=STN;set(B,MAT.ASHLAR,S);B.lathe(o[0],o[1],low?[[r*1.2,yb],[r,yb+.2],[r*.84,yc-.5]]:[[r*1.35,yb],[r*1.3,yb+.1],[r*1.08,yb+.14],[r*1.15,yb+.2],[r,yb+.26],[r,yb+1.2],[r*.84,yc-.52],[r*.95,yc-.48]],low?4:8,{a0:az-1.6,a1:az+1.6});
      set(B,MAT.ASHLAR,STN.map(v=>v*.82));B.lathe(o[0],o[1],low?[[r*.84,yc-.5],[r*1.5,yc-.06]]:[[r*.86,yc-.48],[r*1.0,yc-.3],[r*1.25,yc-.26],[r*1.0,yc-.24],[r*1.5,yc-.06]],low?4:8,{a0:az-1.6,a1:az+1.6});
      set(B,MAT.ASHLAR,STN);B.box(F,q-.34,q+.34,y0,yb,0,.36,'flrt');B.box(F,q-.33,q+.33,yc-.06,yc,0,.36,'flrb');
      // entablature broken forward over each column, with a little block above
      B.box(F,q-.3,q+.3,yc,yc+.58,0,.32,'flrb');if(low)B.box(F,q-.38,q+.38,yc+.62,yc+.95,0,.62,'flrtb');else{B.mould(F,q-.3,q+.3,[[.32,yc+.58],[.46,yc+.66],[.66,yc+.8],[.68,yc+.92],[.3,yc+1]],{m0:.5,m1:.5});B.box(F,q-.24,q+.24,yc+.98,yc+1.2,0,.4,'flrt')}}
    // base mould, impost course, entablature, attic with its slots under the eaves
    B.mould(F,0,W,[[0,yb-.3],[.1,yb-.24],[.12,yb-.05],[0,yb]],{m0:1,m1:1});if(!low)B.mould(F,0,W,[[0,62.3],[.05,62.33],[.05,62.45],[0,62.48]],{m0:1,m1:1});
    B.bake=true;B.mould(F,0,W,[[0,yc],[.06,yc+.02],[.06,yc+.25],[.1,yc+.28],[.05,yc+.3],[.05,yc+.56],[.16,yc+.62],[.38,yc+.76],[.42,yc+.9],[.06,yc+1],[.06,yt]],{m0:1,m1:1});B.bake=false;
    set(B,MAT.PLAIN,[40,40,42]);for(const q of wide?[m-2.9,m,m+2.9]:[m])B.panel(F,q-.3,q+.3,yt-.42,yt-.02,.07)});
  // tiled roof: eaves with rolls, four slopes, lead hips
  const E=.42,Q=[L(u-E,v-E),L(u+wu+E,v-E),L(u+wu+E,v+wv+E),L(u-E,v+wv+E)];B.bake=true;set(B,MAT.ASHLAR,STD);flat(ctx,Q,yt,-1);set(B,MAT.PLAIN,TILE);const hgt=yt+.16+Math.min(wu,wv)/2*.42,rd=(wu-wv)/2,cu=u+wu/2,cv=v+wv/2,r1=L(cu-Math.max(0,rd),cv-Math.max(0,-rd)),r2=L(cu+Math.max(0,rd),cv+Math.max(0,-rd));
  for(let i=0;i<4;i++){const a=Q[i],b=Q[(i+1)%4],F=bare([a,b]);B.bake=true;B.panel(F,0,F.L,yt,yt+.16);const t=i===0?[r1,r2]:i===1?[r2,r2]:i===2?[r2,r1]:[r1,r1];const mx=(a[0]+b[0])/2-c[0],my=(a[1]+b[1])/2-c[1],l=Math.hypot(mx,my),nv=[mx/l*.39,my/l*.39,.92],V=(p,h,s,w)=>B.v(p[0],p[1],h,...nv,s,w,1/2048,1/2048,1),I=[V(a,yt+.16,0,0),V(b,yt+.16,F.L,0),V(t[1],hgt,F.L,4),V(t[0],hgt,0,4)];B.tri(I[0],I[1],I[2]);if(t[0]!==t[1])B.tri(I[0],I[2],I[3]);B.bake=false;
    if(!low){const n=Math.round(F.L/.36);for(let k=0;k<n;k++)B.box(F,(k+.2)*F.L/n,(k+.8)*F.L/n,yt+.1,yt+.3,-.4,.05,'flrt')}}}
// notch walls, roofs
function crown(ctx,w,n0,n1,bn){const{B}=ctx,{u0,u1,v0,v1}=w,low=B.low;B.sel(...L((u0+u1)/2,(v0+v1)/2),'hero');
  for(const[v,n,e]of[[v0,n0,1],[v1,n1,-1]])for(const[u,f]of[[u0,1],[u1,-1]]){const a=[u,v+e*n],b=[u+f*n,v+e*n],c=[u+f*n,v],sgn=e*f>0;for(const[p,q]of sgn?[[a,b],[b,c]]:[[b,a],[c,b]]){const F=fb(p,q);B.bake=true;set(B,MAT.BRICK,BRI);B.panel(F,0,F.L,NT-.4,TP);B.bake=false;if(!low&&p[1]!==q[1]){sash(B,F,F.L/2-.5,F.L/2+.5,NT-.2,NT+1.9,.02,3,FRM)}cope(B,F,0,F.L,TP)}
    set(B,MAT.ASPHALT,[136,130,122]);B.bake=true;const q=[L(u,v),L(u+f*n,v),L(u+f*n,v+e*n),L(u,v+e*n)];flat(ctx,sgn?q:q.reverse(),NT-.35,1);B.bake=false}
  set(B,MAT.ASPHALT,[128,126,120]);B.bake=true;flat(ctx,[L(u0+n0,v0),L(u1-n0,v0),L(u1-n0,v0+n0),L(u1,v0+n0),L(u1,v1-n1),L(u1-n1,v1-n1),L(u1-n1,v1),L(u0+n1,v1),L(u0+n1,v1-n1),L(u0,v1-n1),L(u0,v0+n0),L(u0+n0,v0+n0)],TP-.25,1);B.bake=false}
// box of plant or lifts standing on a roof
function house(ctx,u0,u1,v0,v1,h0,h1,m=MAT.BRICK,c=BRI){const{B}=ctx,p=[L(u0,v0),L(u1,v0),L(u1,v1),L(u0,v1)];B.sel(...L((u0+u1)/2,(v0+v1)/2),'hero');B.bake=true;set(B,m,c);solid(ctx,p,h0,h1,{top:false});set(B,MAT.ASPHALT,[126,124,118]);flat(ctx,p,h1,1);B.bake=false}
// ---------------------------------------------------------------- the low ranges
const entab=(B,F,y,o)=>{set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(F,0,F.L,[[0,y-1.02],[.06,y-1],[.06,y-.8],[.1,y-.76],[.05,y-.72],[.05,y-.5],[.14,y-.44],[.4,y-.26],[.44,y-.1],[.1,y]],o);B.bake=false};
// bar windows of the north range: three great glazed bays between Ionic pilasters, and its arched south return
function northRange(ctx){const{B,GH}=ctx,low=B.low,u0=15.4,u1=39.45,v=11.2,g=Math.min(GH(...L(20,v-1)),GH(...L(38,v-1)))-.3,y=33.35,top=34.15;
  const F=fr(B,[u0,v],[u1,v],g,top,.5),S=s=>s-u0;here(B,F,12);B.bake=true;set(B,MAT.ASHLAR,STN);const O=[[16.1,21.3],[22.9,29.05],[30.4,35.4]];let s=0;for(const[a,z]of O){B.panel(F,s,S(a),g,y-1);B.panel(F,S(a),S(z),g,27);s=S(z)}B.panel(F,s,F.L,g,y-1);B.bake=false;
  for(const[a,z]of O){const p=S(a),q=S(z);for(const[x,e]of[[p,1],[q,-1]])B.q(F,[x,27,0],[x,27,-.5],[x,y-1,-.5],[x,y-1,0],[e,0,0],'s',[.8,.5,.4,.7]);B.q(F,[p,y-1,0],[q,y-1,0],[q,y-1,-.5],[p,y-1,-.5],[0,-1,0],'t',[.5,.5,.3,.3]);for(let i=0;i<3;i++){const c=p+(q-p)*[0,.28,.72,1][i],d=p+(q-p)*[0,.28,.72,1][i+1];glass(B,F,c,d,27,30.45,-.48,2,i*7+a|0,[56,40,32]);glass(B,F,c,d,30.55,y-1,-.48,3,i*9+a|0,[56,40,32])}set(B,MAT.PLAIN,[56,40,32]);B.box(F,p,q,30.4,30.6,-.5,-.36,'ftb')}
  set(B,MAT.ASHLAR,STN);for(const q of[22.1,29.7,36.0,38.9])ionPilaster(B,F,S(q),.85,g+.3,y-1.02,.14);if(!low){B.box(F,S(36.7),S(38.2),29.4,31.8,0,.05,'flrtb');set(B,MAT.ASHLAR,STD);B.panel(F,S(36.8),S(38.1),29.5,31.7,.06);glass(B,F,S(36.75),S(38.15),26.9,28.3,.02,2,9,BLK)}
  const R=fr(B,[u1,v],[u1,16.85],g,top,.5);set(B,MAT.ASHLAR,STN);B.bake=true;const m=R.L/2,w=1.35,sp=29.5,n=low?6:12;B.panel(R,0,m-w,g,y-1);B.panel(R,m+w,R.L,g,y-1);for(let i=0;i<n;i++){const t=Math.PI*(n-i)/n,t1=Math.PI*(n-i-1)/n,a=[m+Math.cos(t)*w,sp+Math.sin(t)*w],b=[m+Math.cos(t1)*w,sp+Math.sin(t1)*w];B.q(R,[a[0],a[1],0],[b[0],b[1],0],[b[0],y-1,0],[a[0],y-1,0],[0,0,1]);B.bake=false;B.q(R,[a[0],a[1],0],[b[0],b[1],0],[b[0],b[1],-.45],[a[0],a[1],-.45],[-Math.cos(t),-Math.sin(t),0],'s',[.7,.7,.4,.4]);const k=1.2;B.q(R,[a[0],a[1],.07],[b[0],b[1],.07],[m+(b[0]-m)*k,sp+(b[1]-sp)*k,.07],[m+(a[0]-m)*k,sp+(a[1]-sp)*k,.07],[0,0,1]);B.bake=true}B.bake=false;
  for(const[x,e]of[[m-w,1],[m+w,-1]])B.q(R,[x,g,0],[x,g,-.45],[x,sp,-.45],[x,sp,0],[e,0,0],'s',[.8,.5,.4,.7]);glass(B,R,m-w,m+w,g,sp+w,-.45,3,5,BLK,{arch:w});for(const q of[m-2.25,m+2.25])ionPilaster(B,R,q,.7,g+.3,y-1.02,.14);
  for(const X of[F,R]){entab(B,X,y,{m0:X===F?0:1,m1:X===F?1:0});set(B,MAT.ASHLAR,STD);B.bake=true;B.box(X,0,X.L,y,top,-.3,.02,'ft');B.bake=false;ctx.colliders.push(['w',...X.p[0],...X.p[1]])}if(!low){set(B,MAT.ASHLAR,STD);for(const q of[22.1,29.7,36,38.9])B.box(F,S(q)-.45,S(q)+.45,y,top+.08,0,.14,'flrt')}
  set(B,MAT.ASPHALT,[130,128,122]);B.bake=true;flat(ctx,[L(u0,v),L(u1,v),L(u1,16.85),L(38.68,16.85),L(38.68,67),L(u0,67)],y+.1,1);B.bake=false;
  // terrace in front: black plinth, glass screens between posts with globe lamps, flowers
  const T=[[21.5,8.6],[40.2,8.6],[40.2,11]];B.sel(...L(30,8.6),'hi');for(let i=0;i<2;i++){const X=fb(T[i],T[i+1]),b=GH(...L(...T[i]));set(B,MAT.GRANITE,[34,35,38]);B.box(X,0,X.L,b-.5,b+.55,-.3,0,'flrt');const k=Math.max(1,Math.round(X.L/2.1));for(let j=0;j<=k;j++){const s=X.L*j/k,o=X.at(s,-.15);set(B,MAT.PLAIN,BLK);bx(B,X,s-.09,s+.09,b+.5,b+1.75,-.24,-.06,'flrtk');set(B,MAT.PLAIN,[244,240,226]);if(!low)B.lathe(o[0],o[1],[[.03,b+1.75],[.13,b+1.85],[.15,b+1.95],[.1,b+2.07],[0,b+2.1]],8);ctx.glow.push([o[0],o[1],b+1.95,.25]);if(j<k){set(B,MAT.PLAIN,[146,164,160]);bx(B,X,s+.12,X.L*(j+1)/k-.12,b+.65,b+1.55,-.17,-.14,'fk')}}hedge(ctx,T[i],T[i+1],b+.5,.35,.5,.55)}}
// clipped planting: a ragged box of leaves with a few flowers
function hedge(ctx,a,b,h,H,w,d,fl=[196,70,60]){const{B}=ctx,F=fb(a,b),n=Math.max(1,Math.round(F.L/(B.low?1.6:.55)));for(let i=0;i<n;i++){const s0=F.L*i/n,s1=F.L*(i+1)/n,j=(i*37%11)/11;set(B,MAT.GRASS,[62+j*16,84+j*18,44]);const t=h+H*(.8+.3*j),e=-d-.02,f=-d-w*(.85+.2*(i*53%7)/7);bx(B,F,s0,s1,h,t,f,e,'flrtk');if(!B.low&&i%2){set(B,MAT.PLAIN,fl);for(let k=0;k<3;k++){const x=s0+(k+.5)*(s1-s0)/3;B.box(F,x-.05,x+.05,t-.04,t+.06,e-.2-k*.08,e-.1-k*.08,'flrt')}}}}
// range between the two southern wings: two storeys of stone with pilasters and a balustrade, stepping back with the road
function southRange(ctx){const{B,GH}=ctx,low=B.low,P=[[84.7,37.9],[99.82,37.9],[99.82,43.92],[99.82,49.85],[107.3,49.85]],y=C2-.3;
  [[P[0],P[1],5],[P[1],P[3],4],[P[3],P[4],2]].forEach(([a,b,n],i)=>{const g=Math.min(GH(...L(a[0],a[1]-1)),GH(...L(b[0],b[1]-1)))-.3,F=fr(B,a,b,g,35.2,.6);here(B,F,F.L/2);const c=bays(0,F.L,n,1).map(q=>q[0]);set(B,MAT.ASHLAR,STN);front(B,F,0,F.L,29.9,y-1,c,[[30.6,32.45]],{w:1.15,dp:.2,keep:!low});B.bake=true;let s=0;for(const q of c){B.panel(F,s,q-.85,g,29.9);B.panel(F,q-.85,q+.85,g,g+.45);B.panel(F,q-.85,q+.85,29.3,29.9);s=q+.85}B.panel(F,s,F.L,g,29.9);B.bake=false;
    for(const q of c){for(const[x,e]of[[q-.85,1],[q+.85,-1]])B.q(F,[x,g,0],[x,g,-.4],[x,29.3,-.4],[x,29.3,0],[e,0,0],'s',[.8,.5,.4,.7]);glass(B,F,q-.85,q+.85,g+.45,29.3,-.4,2,q*17|0,BLK)}
    for(let k=0;k<=n;k++)ionPilaster(B,F,Math.min(F.L-.42,Math.max(.42,F.L*k/n)),.74,g+1.1,y-1.02,.12);entab(B,F,y,{m0:i===1?-1:i===2?-1:0,m1:i===0?1:0});set(B,MAT.ASHLAR,STN);if(low)bx(B,F,0,F.L,y,y+.95,-.3,0,'ftk');else balustrade(B,F,0,F.L,y,.95,-.3,0);ctx.colliders.push(['w',...F.p[0],...F.p[1]])});
  B.sel(...L(96,52),'hero');set(B,MAT.ASPHALT,[130,128,122]);B.bake=true;flat(ctx,[L(84.7,37.9),L(99.82,37.9),L(99.82,49.85),L(107.3,49.85),L(107.3,62.6),L(84.7,62.6)],y+.02,1);B.bake=false}
// Park Street: tall windows between square piers
function eastRange(ctx,u0,u1,va,vb,x){const{B,GH}=ctx,v=Math.max(va,vb),low=B.low,g=Math.min(GH(...L(u0,v+1)),GH(...L(u1,v+1)))-.3,F=fr(B,[u1,vb],[u0,va],g,31.1,.5);here(B,F,F.L/2);const W=F.L,w0=3.2,n=10,p=(W-w0)/n,hs=Math.max(g+2.3,25.55),cp=29.95,S=[];for(let i=0;i<n;i++)S.push([i*p+.5,(i+1)*p-.5]);
  B.bake=true;set(B,MAT.ASHLAR,STN);let s=0;for(const[a,z]of S){B.panel(F,s,a,g,cp);B.panel(F,a,z,g,hs);s=z}B.panel(F,s,W-w0+.3,g,cp);set(B,MAT.STUCCO,WHT);B.panel(F,W-w0+.3,W-2,g,cp);B.panel(F,W-.7,W+.02,g,cp);B.panel(F,W-2,W-.7,g+3.4,27.6);set(B,MAT.ASHLAR,STN);B.panel(F,0,W,cp,30.1);B.bake=false;
  for(const[a,z]of S){for(const[q,e]of[[a,1],[z,-1]])B.q(F,[q,hs,0],[q,hs,-.55],[q,cp,-.55],[q,cp,0],[e,0,0],'s',[.8,.5,.35,.6]);B.q(F,[a,hs,0],[z,hs,0],[z,hs,-.55],[a,hs,-.55],[0,1,0],'t',[1,1,.6,.6]);B.q(F,[a,cp,0],[z,cp,0],[z,cp,-.55],[a,cp,-.55],[0,-1,0],'t',[.5,.5,.3,.3]);if(low)glass(B,F,a,z,hs,cp,-.55,1,a*9|0,BLK);else sash(B,F,a,z,hs,cp,-.55,a*9|0,BLK,1.6);
    if(!low){set(B,MAT.PLAIN,[44,42,40]);B.panel(F,a+.05,z-.05,g+.6,g+1.6,.01);set(B,MAT.PLAIN,[70,66,62]);for(let y=g+.65;y<g+1.55;y+=.13)B.box(F,a+.05,z-.05,y,y+.04,0,.04,'ft');set(B,MAT.ASHLAR,STN)}}
  if(!low)for(let i=0;i<=n;i++){const c=i*p;B.mould(F,Math.max(0,c-.5),c+.5,[[0,cp-.42],[.05,cp-.38],[.05,cp-.3],[.02,cp-.26],[.1,cp-.08],[.1,cp],[0,cp]],{m0:i?.6:0,m1:.6})}
  for(const[a,z,y0,y1]of[[W-2,W-.7,g,g+3.4],[W-2,W-.7,27.6,cp]]){set(B,MAT.STUCCO,WHT);for(const[q,e]of[[a,1],[z,-1]])B.q(F,[q,y0,0],[q,y0,-.9],[q,y1,-.9],[q,y1,0],[e,0,0],'s',[.9,.6,.4,.7]);B.q(F,[a,y1,0],[z,y1,0],[z,y1,-.9],[a,y1,-.9],[0,-1,0],'t',[.6,.6,.3,.3]);set(B,MAT.PLAIN,[62,46,40]);B.panel(F,a,z,y0,y1,-.85)}
  set(B,MAT.ASHLAR,STN);B.bake=true;B.mould(F,0,W,[[0,30.05],[.05,30.07],[.05,30.2],[.3,30.42],[.36,30.56]],{m0:0,m1:0});set(B,MAT.ASHLAR,SOOT);B.mould(F,0,W,[[.36,30.56],[.1,30.64],[.05,30.7],[-.3,31.05],[-.5,31.3]],{m0:0,m1:0});B.bake=false;
  set(B,MAT.ASPHALT,[130,128,122]);B.bake=true;flat(ctx,[L(u0,x),L(u1,x),L(u1,vb-.5),L(u0,va-.5)],31.2,1);B.bake=false;ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
// ---------------------------------------------------------------- the curved front with its free-standing columns
const CC=[49.03,38.55],CR=22.2,arcPt=(t,r=CR)=>[CC[0]+r*Math.sin(t),CC[1]-r*Math.cos(t)],T0=.262,T1=1.195;
function curve(ctx){const{B,GH}=ctx,low=B.low,N=low?14:28,path=(r,t0=T0,t1=T1,n=N)=>Array.from({length:n+1},(_,i)=>L(...arcPt(t0+(t1-t0)*i/n,r))),g=GH(...L(...arcPt(.7,23.2)))-.3;
  const F=new Frame(path(CR));F.R=B.rect(F.L,TER-g,.5);F.R.y0=g;F.R.pts=F.p;F.R.L=F.L;here(B,F,F.L/2);const W=F.L,col=[.322,.463,.602,.741,.881,1.024,1.15].map(t=>(t-T0)*CR*W/((T1-T0)*CR)),hd=29.8;
  // ground floor: square piers, painted white, with curtained windows between
  B.bake=true;set(B,MAT.STUCCO,WHT);let s=0;const O=[];for(let i=0;i<col.length-1;i++)O.push([col[i]+.5,col[i+1]-.5]);for(const[a,z]of O){B.panel(F,s,a,g,hd);s=z}B.panel(F,s,W,g,hd);B.panel(F,0,W,hd,TER);B.bake=false;
  O.forEach(([a,z],i)=>{const door=i===5,y0=door?g+.3:g+.5;for(const[q,e]of[[a,1],[z,-1]])B.q(F,[q,g,0],[q,g,-.5],[q,hd,-.5],[q,hd,0],[e,0,0],'s',[.9,.6,.5,.8]);B.q(F,[a,hd,0],[z,hd,0],[z,hd,-.5],[a,hd,-.5],[0,-1,0],'t',[.6,.6,.35,.35]);set(B,MAT.STUCCO,WHT);if(!door)B.box(F,a,z,g,y0,-.5,-.1,'ft');glass(B,F,a,z,y0,hd,-.48,door?5:2,i*23+4,door?[104,66,44]:[70,74,66]);
    if(!door&&!low){set(B,MAT.PLAIN,[206,214,196]);B.box(F,a,z,hd-.42,hd-.02,-.42,-.38,'fb');for(const e of[0,1]){const P=[[.62,hd-.35],[.5,hd-.75],[.34,hd-1.15],[.2,hd-1.5],[.24,hd-1.75],[.26,y0+.05]],X=w=>e?z-w:a+w;for(let k=0;k<5;k++){const p=P[k],q=P[k+1];B.q(F,[X(0),p[1],-.4],[X(p[0]),p[1],-.4],[X(q[0]),q[1],-.4],[X(0),q[1],-.4],[0,0,1],'f',[1,.8,.8,1])}}}});
  set(B,MAT.STUCCO,WHT);for(const q of col){B.box(F,q-.48,q+.48,g,hd-.06,0,.1,'flr');B.mould(F,q-.48,q+.48,[[.1,hd-.24],[.18,hd-.18],[.2,hd-.06],[0,hd-.04]],{m0:.8,m1:.8})}B.mould(F,0,W,[[0,TER-.1],[.08,TER-.06],[.1,TER],[-.5,TER+.01]],{m0:0,m1:0});
  // terrace, columns, entablature and its flat roof strip
  set(B,MAT.YORK,[164,156,142]);B.bake=true;flat(ctx,[...path(CR-.02),L(69.58,75.05),L(54.6,75.05)],TER,1);B.bake=false;
  set(B,MAT.ASHLAR,STN);const yc=37.24,H=new Frame(path(CR-.55));H.R=null;const E=new Frame(path(CR-.12));E.R=null;const k=H.L/W;
  for(let i=0;i<col.length-1;i++){const sc=col[i]*k;if(low){const q=H.at(sc,0);set(B,MAT.ASHLAR,STN);B.lathe(q[0],q[1],[[.5,TER],[.5,TER+.2],[.4,TER+.3],[.38,TER+2],[.31,yc-.85],[.33,yc-.8],[.5,yc-.15],[.55,yc]],10)}else{set(B,MAT.ASHLAR,STN);const f=H.at(sc,0),G=new Frame([[f[0]-f[2],f[1]-f[3]],[f[0]+f[2],f[1]+f[3]]]);G.R=null;corinthian(B,G,1,0,.38,TER+.14,yc,{plain:true,pl:.14})}}
  set(B,MAT.ASHLAR,STN);B.bake=true;const I=new Frame(path(CR-1.0).reverse());I.R=null;B.mould(E,0,E.L,[[0,yc],[0,yc+.28],[.04,yc+.3],[.04,yc+.46],[.1,yc+.5],[.02,yc+.54],[.02,yc+.86],[.14,yc+.95],[.42,yc+1.12],[.46,yc+1.28],[.1,yc+1.36],[.06,yc+1.9],[-.3,yc+1.9]],{m0:0,m1:0});B.panel(I,0,I.L,yc,yc+1.9);const o=path(CR-.12),q=path(CR-1.0);for(const[h,up]of[[yc,-1],[yc+1.9,1]])flat(ctx,[...o,...[...q].reverse()],h,up);B.bake=false;
  // clipped box between the columns
  for(let i=0;i<col.length-1;i++){const m=low?2:7;for(let j=0;j<m;j++){const a=col[i]*k+.55+(col[i+1]-col[i]-1.1)*k*j/m,z=a+(col[i+1]-col[i]-1.1)*k/m,e=Math.sin((j+.5)/m*Math.PI);set(B,MAT.GRASS,[64+j*5%13,88+(i*7+j*5)%15,40]);bx(B,H,a,z,TER,TER+.55+.35*e,-.35-.1*e,.25+.1*e,'flrtk')}}
  if(!low){const fl=[[col[2]-.9,{col:[226,226,230]}],[col[3]-.7,{}],[col[4]-.7,{col:[232,230,226]}]];for(const[s,o]of fl){const p=F.at(s,.1),e=F.at(s,2.2);set(B,MAT.PLAIN,[222,222,218]);pole(B,[p[0],p[1],29.7],[e[0],e[1],32.6],.035);flag(ctx,e[0]-.25*(e[0]-p[0]),e[1]-.25*(e[1]-p[1]),30.9,.9,1.7,{az:.9,...o})}}
  for(let i=0;i<F.p.length-1;i++)ctx.colliders.push(['w',...F.p[i],...F.p[i+1]])}
function pole(B,a,b,r,n=5){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d),u=d.map(v=>v/l),s=Math.abs(u[2])>.95?[1,0,0]:[-u[1],u[0],0],m=Math.hypot(...s),x=s.map(v=>v/m),y=[u[1]*x[2]-u[2]*x[1],u[2]*x[0]-u[0]*x[2],u[0]*x[1]-u[1]*x[0]];for(let i=0;i<n;i++){const t=[i,i+1].map(k=>k*6.28319/n),V=(p,t)=>{const c=Math.cos(t),s=Math.sin(t),N=[0,1,2].map(k=>x[k]*c+y[k]*s);return B.v(p[0]+N[0]*r,p[1]+N[1]*r,p[2]+N[2]*r,...N,t*r,0,1/2048,1/2048,1)},q=[V(a,t[0]),V(a,t[1]),V(b,t[1]),V(b,t[0])];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}}
// black canopies over the doors on Park Lane, with their names in gold
function canopy(ctx,F,a,z,y,txt,out=2.3){const{B}=ctx;here(B,F,(a+z)/2);set(B,MAT.PLAIN,BLK);B.box(F,a,z,y-.02,y+.78,0,out,'flrt');set(B,MAT.PLAIN,[206,200,186]);B.q(F,[a,y-.02,0],[z,y-.02,0],[z,y-.02,out],[a,y-.02,out],[0,-1,0],'t',[.5,.5,.9,.9]);const t=ctx.txt?.(txt,'serif');if(t){const w=Math.min(z-a-1,.5*t.w/64*1.25),m=(a+z)/2;sign(B,F,m-w/2,m+w/2,y+.1,y+.68,out+.01,t,[226,214,180])}
  set(B,MAT.PLAIN,BLK);if(!B.low)for(const s of[a+.15,z-.15]){const g=F.at(s,out-.15);B.lathe(g[0],g[1],[[.06,25.5],[.06,y]],6)}const c=F.at((a+z)/2,out/2);ctx.glow.push([c[0],c[1],y-.3,.9])}
// ---------------------------------------------------------------- entrance court on Park Street
function court(ctx){const{B,GH}=ctx,low=B.low,u0=54.6,u1=69.58,v=75.05,g=GH(...L(62,77)),F=fr(B,[u1,v],[u0,v],g-.4,C2+.1,.5),W=F.L,m=W/2;here(B,F,m);
  B.bake=true;set(B,MAT.ASHLAR,[212,205,188]);const d0=m-4.1,d1=m+4.3,dh=g+3.0;B.panel(F,0,d0,g-.4,dh);B.panel(F,d1,W,g-.4,dh);B.panel(F,0,W,dh,C2+.1);B.bake=false;
  B.mould(F,0,W,[[0,C2-.5],[.1,C2-.42],[.1,C2-.3],[.16,C2-.2],[.16,C2+.1],[-.5,C2+.1],[-.5,TER-.05]],{m0:0,m1:0});
  B.box(F,m-1.2,m+1.2,C2-.6,C2+.35,0,.24,'flrt');B.box(F,m-.75,m+.75,C2-.9,C2+.6,0,.3,'flrtb');set(B,MAT.ASHLAR,STD);if(!low){lump(B,F,m,C2+.0,.42,.5,.14,.3);B.box(F,m-.35,m+.35,C2+.6,C2+.75,0,.26,'flrt')}
  const t=ctx.txt?.('GROSVENOR HOUSE','serif');if(t)sign(B,F,m-4.3,m+4.3,g+6.55,g+7.75,.09,t,[44,42,40]);
  // doors under the glass canopy, which runs on along both sides of the court
  set(B,MAT.PLAIN,[88,58,40]);const nd=6,dw=(d1-d0)/nd;for(let i=0;i<nd;i++){glass(B,F,d0+i*dw+.06,d0+(i+1)*dw-.06,g+.05,dh-.06,-.3,5,i*13+3,[88,58,40])}B.box(F,d0,d1,dh-.1,dh,-.32,0,'fb');for(let i=0;i<=nd;i++)B.box(F,d0+i*dw-.07,d0+i*dw+.07,g,dh,-.32,-.12,'flr');const t2=ctx.txt?.('JW MARRIOTT HOTEL','sans');if(t2)sign(B,F,m-1.45,m+1.45,g+3.05,g+3.4,.05,t2,[210,226,250]);
  const y=g+4.1,cn=[172,190,188];set(B,MAT.PLAIN,cn);B.box(F,0,W,y,y+.1,0,4.2,'fb');B.q(F,[0,y+.1,4.2],[W,y+.1,4.2],[W,y+1.1,0],[0,y+1.1,0],[0,.97,.24],'t');set(B,MAT.PLAIN,[64,66,70]);B.box(F,0,W,y-.12,y+.06,4.14,4.24,'flrtb');
  const S=fb([u1,v+30],[u1,v]);set(B,MAT.PLAIN,cn);bx(B,S,2,26,y,y+.08,-.05,-.02,'ftbk');
  // that side canopy hangs on the south wing and is drawn from the wing's own face
  const X=fb([u1,v],[u1,v+24]);for(const[q,e]of[[X,1]]){const V=new Frame([q.p[1],q.p[0]]);V.R=null;set(B,MAT.PLAIN,cn);B.box(V,0,V.L,y,y+.08,0,2.8,'flrtb');set(B,MAT.PLAIN,[64,66,70]);B.box(V,0,V.L,y-.1,y+.05,2.74,2.84,'flrtb')}
  if(!low)for(let i=0;i<5;i++){const c=F.at(m,.1),a=(i-2)*.24,b=F.at(m+(i-2)*1.5,1.4);set(B,MAT.PLAIN,WHT);const top=C2+4.1-Math.abs(i-2)*.35,o=F.at(m+(i-2)*.75,.2);pole(B,[o[0],o[1],C2+.3],[b[0],b[1],top],.05);const q=i===2?{}:{col:[[40,70,140],[226,150,60],0,[232,230,226],[60,140,80]][i]};flag(ctx,b[0]-(b[0]-o[0])*.3,b[1]-(b[1]-o[1])*.3,top-1.9,1.5,1.5,{az:1.2,...q})}
  for(let i=0;i<5;i++){const q=F.at(m-4+i*2,2);ctx.glow.push([q[0],q[1],y-.3,.8])}
  // gate to the street: five openings between stone piers with lanterns
  const K=fb([u1,105.4],[u0,105.4]);here(B,K,m,'hero');const ps=[.55,4.1,10.0,13.0].map(s=>s);ps.forEach((s,i)=>{const b=GH(...L(u1-s,105.9))-.2;set(B,MAT.ASHLAR,STN);B.bake=true;bx(B,K,s-.46,s+.46,b,b+1.1,-.46,.46,'flrtk');bx(B,K,s-.42,s+.42,b+1.1,b+4.3,-.42,.42,'flrk');B.bake=false;for(const[a,z,e]of[[b+4.3,b+4.42,.48],[b+4.42,b+4.6,.54],[b+4.6,b+4.72,.48]])bx(B,K,s-e,s+e,a,z,-e,e,'flrtbk');
    const q=K.at(s,0),h=b+4.72;set(B,MAT.PLAIN,BLK);B.lathe(q[0],q[1],[[.16,h],[.05,h+.15],[.04,h+.35],[.16,h+.42]],6);set(B,MAT.PLAIN,[250,236,200]);B.emis=ctx.opt?.bake?0:60;B.lathe(q[0],q[1],[[.15,h+.42],[.27,h+.95]],6);B.emis=0;set(B,MAT.PLAIN,BLK);B.lathe(q[0],q[1],[[.31,h+.95],[.31,h+1.0],[.16,h+1.18],[.06,h+1.3],[.06,h+1.4],[0,h+1.5]],6);ctx.glow.push([q[0],q[1],h+.7,1]);ctx.colliders.push([q[0],q[1],.6])});
  const grille=(a,b,h)=>{const G=bare([a,b]),n=Math.round(G.L/(low?.5:.16));set(B,MAT.PLAIN,BLK);for(const y of[.15,1.2,3.1])bx(B,G,0,G.L,h+y,h+y+.06,-.03,.03,'ftk');for(let i=0;i<=n;i++){const s=G.L*i/n,y=3.3+.35*Math.abs(2*i/n-1);bx(B,G,s-.014,s+.014,h,h+y,-.014,.014,low?'fk':'flrk')}};
  B.sel(...L(62,105),'hi');const bb=GH(...L(62,106));for(const[a,z]of[[1.0,3.66],[10.45,12.55],[13.45,14.9]])grille(L(u1-a,105.4),L(u1-z,105.4),bb);grille(L(u1-4.6,105.3),L(u1-4.75,102.6),bb);grille(L(u1-9.5,105.3),L(u1-9.35,102.6),bb);
  // olive trees in tubs and brass bollards down the court
  for(let i=0;i<7;i++){tub(ctx,...L(67.6,79+i*3.4),i);if(i<4)tub(ctx,...L(58.2,84+i*3.6),i+3)}if(!low)for(let i=0;i<9;i++){const q=L(65.8,80+i*2.5),h=GH(...q);set(B,MAT.PLAIN,[176,142,78]);B.lathe(q[0],q[1],[[.1,h],[.1,h+.85],[.12,h+.87],[.12,h+.95],[0,h+.99]],8)}}
function tub(ctx,x,y,i){const{B,GH}=ctx,h=GH(x,y),low=B.low;B.sel(x,y,'hi');set(B,MAT.PLAIN,i%2?[84,80,74]:[48,46,46]);B.lathe(x,y,[[.24,h],[.36,h+.85],[.38,h+.9],[.3,h+.9]],low?6:10);set(B,MAT.GRASS,[66,86,50]);B.lathe(x,y,[[.3,h+.85],[.42,h+.95],[.34,h+1.12],[0,h+1.18]],low?6:9);set(B,MAT.BARK,[110,98,80]);B.lathe(x,y,[[.035,h+1.1],[.03,h+1.75]],5);set(B,MAT.GRASS,[86,102,70]);B.lathe(x,y,[[.05,h+1.68],[.36,h+1.85],[.44,h+2.12],[.34,h+2.42],[0,h+2.55]],low?6:9);ctx.colliders.push([x,y,.4])}
// ----------------------------------------------------------------
const OUT=[[69.58,105.6],[54.5,105.75],[-.5,106],[-.5,-.5],[16,-.5],[16,10.9],[39.8,10.9],[39.8,16.5],[54.7,16.5],[59.6,18.8],[63,20.8],[66,23],[68.6,26.7],[70,30.2],[85,30.6],[85,37.4],[100.1,37.5],[100.1,49.4],[125,49.4],[126,108.1],[69.58,106]].map(p=>L(...p));
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(b.i===11463||b.o===11463)b.hero='grosvenor';clear(ctx,(x,y)=>inPoly(OUT,x,y))}
export function build(ctx){const{B,GH}=ctx;ctx.glow||=[];B.flag=0;B.emis=0;B.ao=1;B.p2=0;
  const g=(u,v)=>GH(...L(u,v))-.35,NW=2.56,NE=2.3,step=(W,p=1.85,q=2.9)=>{const r=[];for(let s=p;s<W-1.1;s+=q)r.push(s);return r},rev=(a,W)=>a.map(s=>W-s).reverse();
  WG.forEach((w,i)=>{const{u0,u1,v0,v1}=w,D=v1-v0;
    const Fw=fr(B,[u0,v0],[u1,v0],g(u0+8,v0-1),TP),Fe=fr(B,[u1,v1],[u0,v1],g(u0+8,v1+1),TP);end(ctx,Fw,g(u0+8,v0-1),{n:NW,west:1});end(ctx,Fe,g(u0+8,v1+1),{n:NE,sp:2.78,plain:i===3});
    // south side runs east from the west end; north side runs west from the east end
    const Fs=fr(B,[u1,v0],[u1,v1],23,TP),Fn=fr(B,[u0,v1],[u0,v0],23,TP),cs=step(D,i===1?3.15:1.85,i===1?3.23:2.9),cn=rev(step(D),D),x=XW[i>>1];
    const mid=i===1||i===2,sgS=i===0?[[0,16.9,33,'stone'],[16.9,x.v0,33.4,'court'],[x.v1,D-3.7,31.2,'court'],[D-3.7,D,31.2,'stone']]:i===1?[[0,17.5,TER,'stone'],[17.5,75.05-v0,TER,'court'],[75.05-v0,D,g(u1,92),'court']]:i===2?[[0,17.5,33.9,'stone'],[17.5,x.v0-v0,33.9,'court'],[x.v1-v0,D-3.7,31.2,'court'],[D-3.7,D,31.2,'stone']]:[[0,D,g(u1,80),'street']];
    const W=D,nn=(a,z,...r)=>[W-z,W-a,...r],sgN=i===0?[nn(0,D,g(u0,60),'street')]:i===1?[nn(0,17.5,33.3,'stone'),nn(17.5,x.v0-v0,33.4,'court'),nn(x.v1-v0,D-3.7,31.2,'court'),nn(D-3.7,D,31.2,'stone')]:i===2?[nn(0,17.5,TER,'stone'),nn(17.5,75.05-v0,TER,'court'),nn(75.05-v0,D,g(u0,92),'court')]:[nn(0,17.5,34,'stone'),nn(17.5,x.v0-v0,34,'court'),nn(x.v1-v0,D-3.7,31.2,'court'),nn(D-3.7,D,31.2,'stone')];
    // bays behind a cross wing are left blank
    const hid=(a,b)=>s=>!(s>a-.7&&s<b+.7),hs=i===0||i===2?hid(x.v0-v0,x.v1-v0):()=>true,hn=i===1||i===3?hid(W-(x.v1-v0),W-(x.v0-v0)):()=>true,c1=cs.filter(hs),c2=(i===3?[2.24,5.7,...cn.filter(s=>s>7.5)]:cn).filter(hn);
    flank(ctx,Fs,sgS,c1,{n0:NW,n1:NE,west:1,arch:[[Math.min(7,c1.length-3),3]],plain:12});flank(ctx,Fn,sgN,c2,{n0:NE,n1:NW,rev:1,arch:[[c2.length-3,4],[c2.length-9,2]].filter(a=>a[0]>0),plain:12});crown(ctx,w,NW,NE);
    // the foot of the wing where it stands free in front of the low range beside it
    if(i===0||i===2){const a=0,z=i?7.35:11.3,top=i?C2:33.02,gr=g(u1+1.5,v0+4),inn=c1.filter(c=>c-.9>a&&c+.9<z);here(B,Fs,z/2);set(B,MAT.ASHLAR,STN);front(B,Fs,a,z,30.2,top,inn,[[30.88,32.62]],{w:1.25,dp:.2,frame:FRM});open(B,Fs,a,z,gr,30.2,inn.map(q=>[q-.85,q+.85,[[gr+.75,29.5,2,q*7|0,BLK]],.45]));set(B,MAT.ASHLAR,STN);if(i)cor2(B,Fs,a,z,{m0:0,m1:0});ctx.colliders.push(['w',...Fs.at(a,0).slice(0,2),...Fs.at(z,0).slice(0,2)])}});
  XW.forEach((x,k)=>{const W=x.u1-x.u0,cols=Array.from({length:10},(_,i)=>1.12+i*(W-2.24)/9);for(const e of[0,1]){const F=e?fr(B,[x.u1,x.v1],[x.u0,x.v1],27,TP):fr(B,[x.u0,x.v0],[x.u1,x.v0],27,TP);here(B,F,W/2);const b=e?31.2:27;brick(B,F,0,W,b,TP,cols,e?[W0,...WIN]:[W0,...WIN],{skip:(j,i)=>e&&j===2&&i===2});if(e)niche(B,F,cols[2],1);band(B,F,0,W)}
    B.sel(...L((x.u0+x.u1)/2,(x.v0+x.v1)/2),'hero');set(B,MAT.ASPHALT,[128,126,120]);B.bake=true;flat(ctx,[L(x.u0,x.v0),L(x.u1,x.v0),L(x.u1,x.v1),L(x.u0,x.v1)],TP-.2,1);B.bake=false;house(ctx,x.u0+7,x.u1-7,x.v0+4,x.v1-4,TP-.3,TP+3);
    // the light court behind it
    const v=k?62.6:67,f=27;B.bake=true;set(B,MAT.BRICK,BRI);const H=fb([x.u1,v],[x.u0,v]);B.panel(H,0,H.L,f,k?34.05:33.47);for(const S of[fb([x.u0,v],[x.u0,x.v0]),fb([x.u1,x.v0],[x.u1,v])])B.panel(S,0,S.L,f,C2+.02);set(B,MAT.ASPHALT,[126,122,114]);flat(ctx,[L(x.u0,v),L(x.u1,v),L(x.u1,x.v0),L(x.u0,x.v0)],f,1);B.bake=false});
  pavilion(ctx,2.9,2.15,9.6,9.6);pavilion(ctx,41.15,19,9.6,9.6);pavilion(ctx,72.1,32.75,9.6,9.6);pavilion(ctx,111.2,52,9.6,9.6);pavilion(ctx,109.6,100.95,9.6,3.95);pavilion(ctx,2.9,99.3,9.6,3.95);
  for(const[a,b,c,d,h]of[[42,51,40,52,2.2],[73,81,56,66,2.2],[4,12,38,50,2.2],[111,120,66,78,2.2],[4,11,70,76,1.6],[43,50,66,70,1.5]])house(ctx,a,b,c,d,TP-.3,TP+h,MAT.ASHLAR,[172,166,152]);
  // flags over the first and last pavilions
  for(const[u,v]of[[7.7,6.95],[116,56.8]]){const q=L(u,v);B.sel(...q,'hero');set(B,MAT.PLAIN,WHT);B.lathe(q[0],q[1],[[.08,67],[.05,73.2],[.1,73.25],[.1,73.4],[0,73.5]],B.low?4:7);flag(ctx,q[0],q[1],71.1,1.8,3.4,{az:u<50?.5:.7})}
  northRange(ctx);southRange(ctx);eastRange(ctx,15.4,38.68,105.75,105.65,XW[0].v1);eastRange(ctx,84.7,107.3,105.95,107.15,XW[1].v1);curve(ctx);court(ctx);
  const F2=fb([38.68,16.85],[54.6,16.85]),F3=fb([69.58,30.6],[84.7,30.6]),FS=fb([99.82,37.9],[99.82,49.85]);canopy(ctx,F2,5.9,15.2,29.75,'GROSVENOR HOUSE');canopy(ctx,F3,1,12.5,29.35,'THE GREAT ROOM');canopy(ctx,FS,5.6,11,29.2,'BALLROOM',1.8);
  B.bake=false;B.flag=0;B.emis=0}
