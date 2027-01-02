// Thames House, Millbank (Sir Frank Baines, 1929-30): two great Portland stone blocks joined by a link that is set back behind a coffered triumphal arch.
// Plan from the survey outline; bays counted and every level solved together from six photographs with their cameras. Heights are above sea level, map coordinates throughout.
import{MAT,Frame}from'./builder.js?v=2d380640';
import{sign,balustrade}from'./facade.js?v=2d380640';
import{lump,swag}from'./orders.js?v=2d380640';
import{lit,bare,flat,inPoly,clear}from'./lm_parklane_kit.js?v=2d380640';
import{set,ring,STN,RUS,PALE,GRN,GRN2,FRM,IRON,SOOT,BRZ,here,pane,storey,O,flare,string,corn,cap,mask,iron,col,inset,ribbed,doors,flag,glazed,fine}from'./lm_millbankkit.js?v=2d380640';
export const NUM=[23288],AT=[-213,-1760],RADIUS=75;
// ---------------------------------------------------------------- plan
const SE2=[-185.31,-1846.01],SA=[-189.27,-1764.02],SA2=[-190.94,-1762.05],X1=[-205.39,-1762.76],X2=[-206.52,-1758.82],X3=[-206.58,-1754.86],X4=[-205.85,-1750.69],NA2=[-191.63,-1749.87],NA=[-189.95,-1747.33],NE=[-192.15,-1701.57],ND=[-211.59,-1678.29],NH=[-236.84,-1676.83],NH2=[-239.33,-1678.89],
 NW=[-235.87,-1750.09],NW2=[-233.51,-1752.23],Y1=[-222.42,-1751.95],Y2=[-221.45,-1756.08],Y3=[-221.42,-1760.1],Y4=[-221.93,-1764.12],SW2=[-233.14,-1764.59],SW=[-235.02,-1766.93],SZ=[-231.32,-1848.87],SZ2=[-228.91,-1850.97],SE=[-187.6,-1848.4],AL=[-190.83,-1764.0],AR=[-191.74,-1747.92];
const ALL=[SE2,SA,SA2,X1,X2,X3,X4,NA2,NA,NE,ND,NH,NH2,NW,NW2,Y1,Y2,Y3,Y4,SW2,SW,SZ,SZ2,SE];
// ---------------------------------------------------------------- levels: window sills and heads, strings, cornices
export const G=[7.13,9.37],S1=11.01,F1=[11.01,13.25],S2=14.74,F2=[14.74,17.14],S3=18.64,F3=[18.64,20.99],S4=22.57,F4=[22.57,24.44],CL=26.55,MZ=[26.93,28.5],S6=29.2,F6=[29.3,32.25],F7=[33.82,35.19],UA=35.75,UC=37.0,PT=38.3,RG=45.6,W=1.44,W7=1.95;
export const ROWS=[F1,F2,F3,F4];
const UD=-2.05,FH=11.1; // the upper storeys stand back from the face
const eq=(a,n,p)=>Array.from({length:n},(_,i)=>a+i*p);
const shift=(F,U,s)=>{const q=F.at(s,0);return(q[0]-U.ax)*U.tx+(q[1]-U.ay)*U.ty};
// upper-storey plan: the cut corners are smaller above the cornice
const cut=(P,cs,k)=>{const Q=P.map(p=>[...p]);for(const[i,j]of cs){const n=P.length,a=P[(i+n-1)%n],b=P[i],c=P[j],d=P[(j+1)%n],u=[b[0]-a[0],b[1]-a[1]],v=[d[0]-c[0],d[1]-c[1]],D=u[0]*v[1]-u[1]*v[0],t=((c[0]-a[0])*v[1]-(c[1]-a[1])*v[0])/D,V=[a[0]+u[0]*t,a[1]+u[1]*t];Q[i]=[V[0]+(b[0]-V[0])*k,V[1]+(b[1]-V[1])*k];Q[j]=[V[0]+(c[0]-V[0])*k,V[1]+(c[1]-V[1])*k]}return Q};
// ---------------------------------------------------------------- one street face, pavement to main cornice
function lower(ctx,a,b,o){const{B,GH}=ctx,low=B.low,F=lit(B,[a,b],3,26.6,.9),L=F.L,cols=o.cols,mid=L/2,g=Math.min(GH(...F.at(.5,.6).slice(0,2)),GH(...F.at(L-.5,.6).slice(0,2)),GH(...F.at(mid,.6).slice(0,2)))-.4,c=(s,k='hero')=>here(B,F,s,k);F.R.y0=3;
  const cutAt=[0];while(L-cutAt.at(-1)>55)cutAt.push(cutAt.at(-1)+41);cutAt.push(L);const st=o.stair??-1,doors=new Set([...(o.doors||[]),...(o.minor||[])]),aed=new Set(o.aed||[]),n=o.fl??5,plain=o.plain;
  for(let k=0;k<cutAt.length-1;k++){const s0=cutAt[k],s1=cutAt[k+1],inn=(j)=>cols[j]>s0&&cols[j]<s1,ids=cols.map((_,j)=>j).filter(inn);c((s0+s1)/2);
    // ground storey: granite all through on the north block, a granite plinth under Portland stone on the south
    const gr=o.granite,pl=gr?S1-.72:o.plinth??6.95,gw=ids.filter(j=>!doors.has(j)&&j!==st).map(j=>O([cols[j]],W,...G)[0]);
    set(B,MAT.GRANITE,GRN);if(gr)storey(B,F,s0,s1,g,pl,withDoors(gw,o,cols,ids,g),{kx:2.15});else{const bs=o.base?ids.filter(j=>j!==st).map(j=>O([cols[j]],W,o.base[0],o.base[1])[0]):withDoors([],o,cols,ids,g,pl);storey(B,F,s0,s1,g,pl,bs,{kx:2.15});set(B,MAT.ASHLAR,STN);storey(B,F,s0,s1,pl,S1-.72,[...gw,...(st>=0&&inn(st)?[[cols[st]-W*.45,cols[st]+W*.45,6.95+1.2,10.1]]:[]),...withDoors([],o,cols,ids,g,9.5)].sort((a,b)=>a[0]-b[0]))}
    set(B,MAT.ASHLAR,STN);B.bake=true;{let u=s0;for(const j of[...(o.doors||[])].sort((a,b)=>a-b).filter(j=>ids.includes(j))){B.panel(F,u,cols[j]-1.15,S1-.72,S1);u=cols[j]+1.15}B.panel(F,u,s1,S1-.72,S1)}B.bake=false;
    // three rusticated storeys and the fourth with its plain heads
    const mk=(r,hw=W)=>ids.filter(j=>j!==st).map(j=>O([cols[j]],hw,...r)[0]);
    const half=st>=0&&inn(st)?[[S1+.1,12.0,14.2],[S2,15.9,18.2],[S3,19.7,22.3]]:null,sw=half?half.map(([,p,q])=>O([cols[st]],W*.9,p,q)[0]):[];
    const so=(l,i)=>half?[...l,sw[i]].sort((a,b)=>a[0]-b[0]):l;set(B,MAT.RUSTIC,RUS);
    storey(B,F,s0,s1,S1,S2-.35,so(mk(F1),0),{rev:STN});storey(B,F,s0,s1,S2-.35,S3-.35,so(mk(F2),1),{rev:STN});storey(B,F,s0,s1,S3-.35,S4-.35,so(mk(F3),2),{rev:STN});storey(B,F,s0,s1,S4-.35,F4[1],mk(F4),{rev:STN});
    set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,s0,s1,F4[1],CL);B.bake=false;
    if(half&&!low){set(B,MAT.ASHLAR,STN);pane(B,F,cols[st]-.55,cols[st]+.55,24.0,24.4,.02,3,1.6,2);for(const[,p,q]of half)flare(B,F,cols[st],W*.9,q,q+.72,5)}
    for(const j of ids){const x=cols[j];if(j===st)continue;c(x,'hi');const k=plain?3:5;
      if(!doors.has(j)){flare(B,F,x,W,G[1],S1-.66,k,.06,gr?GRN:PALE);if(o.base&&!low)flare(B,F,x,W,o.base[1],o.base[1]+.75,3,.03)}
      if(!o.minor?.includes(j))flare(B,F,x,W,F1[1],F1[1]+.85,k,.06);if(!aed.has(j)){flare(B,F,x,W,F2[1],F2[1]+.85,k);flare(B,F,x,W,F3[1],F3[1]+.85,k)}
      if(!low&&!plain&&!doors.has(j)){B.mould(F,x-W/2-.12,x+W/2+.12,[[0,G[0]-.16],[.09,G[0]-.13],[.09,G[0]-.02],[0,G[0]]])}}
    // little entablatures between the ground-floor lintels, with scrolls at their ends, and the sunk panels below them
    if(!low&&!plain)for(let j=ids[0]-1;j<=ids.at(-1);j++){const p=j<0?null:cols[j],q=cols[j+1],lo=p==null?(o.p0??1.6)+.15:doors.has(j)?p+2.35:p+W/2+.34,hi=q==null?L-(o.p1??1.6)-.15:doors.has(j+1)?q-2.35:q-W/2-.34;if(hi-lo<.3||j===st||j+1===st)continue;c((lo+hi)/2,'hi');set(B,gr?MAT.GRANITE:MAT.ASHLAR,gr?GRN:STN);
      B.mould(F,lo,hi,[[0,9.3],[.08,9.34],[.08,9.5],[.04,9.53],[.04,9.62],[.17,9.72],[.17,9.8],[0,9.84]],{m0:0,m1:0});B.box(F,lo+.1,hi-.1,9.86,10.1,0,.05,'flrt');
      if(!gr&&hi-lo>1.2){const a=lo+.25,z=hi-.25;for(const[u,v,y,w]of[[a,z,8.95,9.03],[a,z,7.3,7.38]])B.box(F,u,v,y,w,0,.05,'ftb');for(const u of[a,z-.08])B.box(F,u,u+.08,7.38,8.95,0,.05,'flr')}}
    // strings
    for(const[h,x]of[[S1,.2],[S2,.12],[S3,.12],[S4,.12]]){let u=s0;if(h===S1)for(const j of[...(o.doors||[])].sort((a,b)=>a-b).filter(j=>ids.includes(j))){string(B,F,u,cols[j]-2,h,{x,t:.66});u=cols[j]+2}string(B,F,u,s1,h,{x,t:h===S1?.66:.34})}
    if(!low){set(B,MAT.ASHLAR,STN);B.mould(F,s0,s1,[[0,F4[1]+.02],[.05,F4[1]+.06],[.05,F4[1]+.26],[.12,F4[1]+.32],[.12,F4[1]+.4],[0,F4[1]+.44]]);
      for(let j=ids[0]-1;j<=ids.at(-1);j++){const p=j<0?null:cols[j],q=cols[j+1],lo=p==null?(o.p0??1.6):p+W/2,hi=q==null?L-(o.p1??1.6):q-W/2;if(hi-lo>.4){B.mould(F,lo,hi,[[0,F4[1]-.3],[.07,F4[1]-.24],[.07,F4[1]-.12],[.13,F4[1]-.06],[.13,F4[1]+.02]],{m0:0,m1:0})}}}
    corn(B,F,s0,s1,CL,.95,{m0:k?0:o.k0||0,m1:k<cutAt.length-2?0:o.k1||0,mod:!plain});
  }
  // plain corner piers and their caps
  for(const[w,s0,s1,m0,m1]of[[o.p0??1.6,0,o.p0??1.6,o.k0||0,0],[o.p1??1.6,L-(o.p1??1.6),L,0,o.k1||0]]){if(w<.3)continue;c((s0+s1)/2);B.bake=true;set(B,MAT.ASHLAR,STN);const d=.24,k0=m0*d,k1=m1*d;B.q(F,[s0-k0,S1,d],[s1+k1,S1,d],[s1+k1,24.3,d],[s0-k0,24.3,d],[0,0,1]);B.box(F,s0,s1,S1,24.3,0,d,(m0?'':'l')+(m1?'':'r'));
    set(B,MAT.ASHLAR,STN);const o2={m0,m1};B.mould(F,s0,s1,low?[[d,24.2],[d+.25,24.6],[d+.35,25.05],[.1,25.1]]:[[d,24.1],[d+.07,24.14],[d+.07,24.26],[d+.02,24.3],[d+.02,24.5],[d+.14,24.58],[d+.3,24.74],[d+.34,24.96],[d+.42,25.04],[d+.42,25.12],[.1,25.2]],o2);
    for(const[a,z,gr]of o.granite?[[g,S1-.6,1]]:[[g,o.plinth??6.95,1],[o.plinth??6.95,S1-.6,0]]){set(B,gr?MAT.GRANITE:MAT.ASHLAR,gr?GRN:STN);B.q(F,[s0-k0*1.3,a,d*1.3],[s1+k1*1.3,a,d*1.3],[s1+k1*1.3,z,d*1.3],[s0-k0*1.3,z,d*1.3],[0,0,1]);if(!m0)B.box(F,s0,s1,a,z,0,d*1.3,'l');if(!m1)B.box(F,s0,s1,a,z,0,d*1.3,'r')}set(B,MAT.ASHLAR,STN);B.mould(F,s0,s1,[[d*1.3,S1-.62],[d*1.3+.05,S1-.5],[d,S1-.45],[d,S1-.12],[d+.14,S1-.06],[d,S1]],o2);B.bake=false}
  for(const j of o.doors||[])great(ctx,F,cols[j],g);for(const j of o.minor||[])minor(ctx,F,cols[j],g,o);for(const j of aed)aedicule(ctx,F,cols[j]);
  ctx.colliders.push(['w',...a,...b]);return F}
// holes for the doorways
const withDoors=(l,o,cols,ids,g,top)=>{const r=[...l],lo=top===undefined||top<9,hi=top===undefined||top>9;for(const[L,w]of[[o.doors,1.15],[o.minor,.62]])for(const j of L||[])if(ids.includes(j)){const gr=w>1,end=gr?S1-.72:8.9,y0=top===undefined?g+.02:top<9?g+.02:o.plinth,y1=top!==undefined&&top<9?o.plinth:end;r.push([cols[j]-w,cols[j]+w,y0,y1,-1,.28,(lo&&hi?0:lo?1:2)|(gr?1:0)])}return r.sort((a,b)=>a[0]-b[0])};
// the two bronze-doored entrances either side of the arch: granite frame, arch with trophies, deep entablature
function great(ctx,F,c,g){const{B}=ctx,low=B.low;here(B,F,c,'hero');const fl=g+.55,sp=9.55,r=1.12,top=12.75;set(B,MAT.GRANITE,GRN);
  // frame wall standing forward of the face, pierced by the arch
  const x=.3,n=low?6:14,wd=2.25;B.box(F,c-wd,c-r,g,sp,0,x,'flr');B.box(F,c+r,c+wd,g,sp,0,x,'flr');for(let i=0;i<n;i++){const t=Math.PI*(n-i)/n,u=Math.PI*(n-i-1)/n,p=[c+Math.cos(t)*r,sp+Math.sin(t)*r],q=[c+Math.cos(u)*r,sp+Math.sin(u)*r];B.q(F,[p[0],p[1],x],[q[0],q[1],x],[q[0],top,x],[p[0],top,x],[0,0,1]);B.q(F,[p[0],p[1],-.5],[q[0],q[1],-.5],[q[0],q[1],x],[p[0],p[1],x],[-Math.cos((t+u)/2),-Math.sin((t+u)/2),0],'s',[.4,.4,.8,.8]);
    if(!low){const P=(R,t)=>[c+Math.cos(t)*R,sp+Math.sin(t)*R],a=P(r,t),b=P(r,u),d=P(r+.34,u),e=P(r+.34,t);B.q(F,[...a,x+.07],[...b,x+.07],[...d,x+.07],[...e,x+.07],[0,0,1]);B.q(F,[...e,x],[...d,x],[...d,x+.07],[...e,x+.07],[Math.cos((t+u)/2),Math.sin((t+u)/2),0],'s')}}
  B.box(F,c-wd,c-r,sp,top,0,x,'fl');B.box(F,c+r,c+wd,sp,top,0,x,'fr');for(const e of[-1,1]){B.q(F,[c+e*r,g,-.5],[c+e*r,g,x],[c+e*r,sp,x],[c+e*r,sp,-.5],[-e,0,0],'s',[.4,.8,.8,.4]);
    // outer pilasters stepping down to scrolled feet
    B.box(F,c+e*1.9-.28,c+e*1.9+.28,g,top-.05,x,x+.14,'flrt');if(!low){B.box(F,c+e*1.9-.4,c+e*1.9+.4,7.3,7.62,x,x+.3,'flrtb');B.box(F,c+e*1.9-.34,c+e*1.9+.34,7.05,7.3,x,x+.22,'flrb');B.box(F,c+e*1.9-.4,c+e*1.9+.4,g,g+.9,x,x+.24,'flrt');B.box(F,c+e*(r+.17)-.25,c+e*(r+.17)+.25,sp-.16,sp+.02,x,x+.13,'flrtb')}}
  // trophies in the spandrels
  if(!low){const C=GRN.map(v=>v*1.06),D=GRN.map(v=>v*.86);for(const e of[-1,1]){for(let i=0;i<9;i++){const t=.30+i*.125,R=r+.56+.05*Math.sin(i*2.1),px=c+e*Math.cos(t)*R,py=sp+Math.sin(t)*R,a=e*(t-.2);set(B,MAT.GRANITE,i%2?C:D);lump(B,F,px,py,.15,.15,.17,x,0);for(const k of[-1,1])lump(B,F,px+e*Math.cos(t)*.15*k,py+Math.sin(t)*.15*k,.075,.19,.11,x,a+k*.7)}
      set(B,MAT.GRANITE,C);lump(B,F,c+e*1.42,12.1,.15,.42,.14,x,e*-.35);lump(B,F,c+e*1.2,12.3,.12,.34,.12,x,e*.9);lump(B,F,c+e*1.5,11.65,.11,.3,.12,x,e*.3)}
    set(B,MAT.GRANITE,C);B.box(F,c-.26,c+.26,11.25,11.95,x,x+.2,'flrtb');lump(B,F,c,11.25,.26,.24,.2,x);set(B,MAT.GRANITE,D);B.box(F,c-.17,c+.17,11.38,11.86,x+.2,x+.24,'flrtb');set(B,MAT.GRANITE,C);B.box(F,c-.25,c+.25,12.0,12.12,x,x+.24,'flrtb');for(const k of[-1,0,1])lump(B,F,c+k*.17,12.24,.08,.15,.16,x+.03,k*-.25)}
  set(B,MAT.GRANITE,GRN);B.bake=true;B.mould(F,c-wd,c+wd,[[x,top-.05],[x+.08,top],[x+.08,top+.2],[x+.02,top+.24],[x+.02,top+.62],[x+.2,top+.74],[x+.62,top+.86],[x+.66,top+1.02],[x+.74,top+1.1],[0,top+1.2]],{m0:1,m1:1});B.bake=false;
  doors(B,F,c-r,c+r,fl,sp-.15,low?.03:-.5,sp+r-.02);set(B,MAT.GRANITE,GRN);for(let i=0;i<2;i++)B.box(F,c-1.5,c+1.5,g,g+.4+i*.15,0,.75-i*.35,'flrt')}
// the lesser entrances: a plain opening in a tall moulded frame, carved panel, the window above framed with ears
function minor(ctx,F,c,g,o){const{B}=ctx,low=B.low;here(B,F,c,'hi');const M=o.granite?MAT.GRANITE:MAT.ASHLAR,C=o.granite?GRN:STN;here(B,F,c);set(B,MAT.PLAIN,[26,25,26]);B.panel(F,c-.62,c+.62,g,8.9,low?.03:-.27);here(B,F,c,'hi');set(B,M,C);const w=1.55;
  B.box(F,c-w,c-.62,g,10.35,0,.12,'flrt');B.box(F,c+.62,c+w,g,10.35,0,.12,'flrt');B.box(F,c-.62,c+.62,8.9,10.35,0,.12,'fb');
  cap(B,F,c-w,c+w,S1+.05,.5,{t:.7,c:C});
  if(!low){for(const e of[-1,1]){B.box(F,c+e*.78-.1,c+e*.78+.1,g,9.05,.12,.2,'flrt');B.box(F,c+e*1.42-.1,c+e*1.42+.1,g,10.2,.12,.18,'flrt')}B.box(F,c-.88,c+.88,8.92,9.12,.12,.2,'flrtb');set(B,M,C.map(v=>v*.82));if(o.granite)mask(B,F,c,9.35,1.6,0,.12);else{lump(B,F,c,9.75,.22,.3,.14,.12);for(const e of[-1,1])for(let k=0;k<3;k++)lump(B,F,c+e*(.28+k*.13),9.95-k*.16,.1,.3-k*.03,.1,.12,e*(.5+k*.2));lump(B,F,c,10.12,.1,.1,.16,.12);lump(B,F,c,9.45,.2,.1,.1,.12)}
    set(B,MAT.ASHLAR,PALE);for(const e of[-1,1]){B.box(F,c+e*(W/2+.16)-.14,c+e*(W/2+.16)+.14,F1[0],F1[1]+.55,0,.12,'flrt');lump(B,F,c+e*1.35,F1[0]+.35,.22,.35,.16,0,e*.6);lump(B,F,c+e*1.5,F1[0]+.1,.28,.12,.18,0,0)}B.box(F,c-W/2,c+W/2,F1[1],F1[1]+.3,0,.1,'fb');cap(B,F,c-1.3,c+1.3,F1[1]+.95,.32,{t:.5});
    set(B,MAT.PLAIN,IRON);B.box(F,c-.62,c-.55,g,8.9,-.27,-.2,'fr');B.box(F,c+.55,c+.62,g,8.9,-.27,-.2,'fl');B.box(F,c-.02,c+.02,g,8.9,-.27,-.22,'f')}}
// third-floor window between half columns on a bracketed bow balcony; the window below it has a curved head
function aedicule(ctx,F,c){const{B}=ctx,low=B.low;here(B,F,c,'hero');const y=S3-.35,top=F3[1]+1.05;set(B,MAT.ASHLAR,STN);
  if(!low){B.box(F,c-1.02,c+1.02,S3,top-.2,0,.1,'flr');/* surround */set(B,MAT.PLAIN,[30,31,33]);}
  // re-open the window on the raised panel
  pane(B,F,c-W/2+.06,c+W/2-.06,F3[0]+.05,F3[1],low?.05:.11,c*7|0);set(B,MAT.ASHLAR,PALE);
  if(!low){for(const e of[-1,1])B.box(F,c+e*(W/2+.02)-.08,c+e*(W/2+.02)+.08,F3[0],F3[1]+.16,.1,.2,'flrt');B.box(F,c-W/2+.06,c+W/2-.06,F3[1],F3[1]+.16,.1,.2,'fb');mask(B,F,c,F3[1]+.1,.8,(c|0)%3,.16)}
  for(const e of[-1,1]){const s=c+e*1.22;set(B,MAT.ASHLAR,STN);B.box(F,s-.27,s+.27,y-.5,y+.55,0,.5,low?'flrt':'flrtb');if(!low){B.box(F,s-.22,s+.22,y-.85,y-.5,0,.34,'flrb');B.box(F,s-.17,s+.17,y-1.1,y-.85,0,.2,'flrb');col(B,F,s,.26,.19,y+.55,top-.2,{})}else B.box(F,s-.17,s+.17,y+.55,top-.2,0,.38,'flr')}
  cap(B,F,c-1.5,c+1.5,top+.42,.3,{d:.42,t:.62});set(B,MAT.ASHLAR,STN);B.box(F,c-1.5,c+1.5,top-.2,top+.42,0,.42,'lr');
  if(!low){B.box(F,c-1.5,c+1.5,top-.21,top-.2,0,.42,'b');lump(B,F,c,top+.05,.3,.16,.12,.42);for(const e of[-1,1])lump(B,F,c+e*.42,top+.07,.25,.09,.09,.42,e*.3)}
  // bow balcony
  const n=low?4:10,R=.95,pt=(i,k,w=.32)=>{const t=Math.PI*(i/n-.5)*-1;return[c-Math.sin(t)*R*k,w+Math.cos(t)*.72*k]},Y=y+.02;
  for(let i=0;i<n;i++){const p=pt(i,1),q=pt(i+1,1),u=pt(i,.62,.1),v=pt(i+1,.62,.1),m=(p[0]+q[0])/2-c,nx=m/R,l=Math.hypot(nx,.8);set(B,MAT.ASHLAR,PALE);B.q(F,[p[0],Y-.16,p[1]],[q[0],Y-.16,q[1]],[q[0],Y,q[1]],[p[0],Y,p[1]],[nx/l,0,.8/l]);B.q(F,[u[0],Y-.5,u[1]],[v[0],Y-.5,v[1]],[q[0],Y-.16,q[1]],[p[0],Y-.16,p[1]],[nx*.5,-.6,.6],'f',[.45,.45,.75,.75]);B.q(F,[p[0],Y,p[1]],[q[0],Y,q[1]],[q[0],Y,.1],[p[0],Y,.1],[0,1,0],'t');
    set(B,MAT.PLAIN,IRON);B.q(F,[p[0],Y+.86,p[1]],[q[0],Y+.86,q[1]],[q[0],Y+.92,q[1]],[p[0],Y+.92,p[1]],[nx/l,0,.8/l]);if(!low)for(const k of[0,.34,.67]){const s=p[0]+(q[0]-p[0])*k,d=p[1]+(q[1]-p[1])*k;B.q(F,[s-.014,Y,d],[s+.014,Y,d],[s+.014,Y+.88,d],[s-.014,Y+.88,d],[nx/l,0,.8/l])}}
  if(!low){set(B,MAT.ASHLAR,PALE);flare(B,F,c,W,F2[1],F2[1]+.5,3,.03)}}
// ---------------------------------------------------------------- above the cornice: mezzanine, tall windows with iron balconies, attic windows, crowning cornice, parapet
// o.kind[j]: 'p' plain lintel, 'm' mask keystone, 'd' pedimented window; o.cs: [[s,...]] groups of columns; o.log: [s0,s1] open loggia
function upper(ctx,F0,a,b,o){const{B}=ctx,low=B.low,F=lit(B,[a,b],26.4,38.4,.9),L=F.L,cols=(o.cols||[]).map(s=>o.own?s:shift(F0,F,s)),kn=o.kind||cols.map(()=>'p'),here_=(s,k='hero')=>here(B,F,s,k);F.R.y0=26.4;const k0=o.k0??0,k1=o.k1??0,cs=(o.cs||[]).map(g=>g.map(s=>o.own?s:shift(F0,F,s))),log=o.log&&o.log.map(s=>o.own?s:shift(F0,F,s));
  const cutAt=[0];while(L-cutAt.at(-1)>55)cutAt.push(cutAt.at(-1)+41);cutAt.push(L);const inL=s=>log&&s>log[0]&&s<log[1];
  for(let k=0;k<cutAt.length-1;k++){const s0=cutAt[k],s1=cutAt[k+1],ids=cols.map((_,j)=>j).filter(j=>cols[j]>s0&&cols[j]<s1);here_((s0+s1)/2);
    const seg=(h0,h1,ws,mat,c,ou)=>{set(B,mat,c);if(log&&ou){storey(B,F,s0,log[0],h0,h1,ws.filter(w=>w[1]<log[0]),{rev:STN});storey(B,F,log[1],s1,h0,h1,ws.filter(w=>w[0]>log[1]),{rev:STN});storey(B,F,log[0],log[1],h0,h1,ws.filter(w=>inL(w[0])),{rev:STN,d:-2.3});}else storey(B,F,s0,s1,h0,h1,ws,{rev:STN,kx:ou===7?2:2.15})};
    const mk=(r,w)=>ids.map(j=>O([cols[j]],w,...r)[0]);
    seg(CL-.1,S6-.05,mk(MZ,W*(log?.9:1)),MAT.ASHLAR,STN);seg(S6-.05,F7[0]-.35,mk(F6,W*.97),MAT.RUSTIC,RUS,1);seg(F7[0]-.35,UA-.1,mk(F7,W7),MAT.ASHLAR,STN,1);
    set(B,MAT.ASHLAR,STN);B.bake=true;B.panel(F,s0,s1,UA-.1,PT-.1);B.bake=false;
    for(const j of ids){const x=cols[j],d=inL(x)?-2.3:0;here_(x,'hi');if(!low){set(B,MAT.ASHLAR,PALE);B.box(F,x-.13,x+.13,MZ[1]-.02,MZ[1]+.34,0,.08,'flrb');}
      if(!inL(x)){if(kn[j]==='p')flare(B,F,x,W,F6[1],F6[1]+.85,5);else if(kn[j]==='m'){if(!low)flare(B,F,x,W,F6[1],F6[1]+.8,3,.02,STN);mask(B,F,x,F6[1]+.12,1.25,j,.1)}else if(kn[j]==='d'){set(B,MAT.ASHLAR,STN);for(const e of[-1,1])B.box(F,x+e*(W/2+.14)-.13,x+e*(W/2+.14)+.13,S6,F6[1]+.3,0,.13,'flrt');B.box(F,x-W/2,x+W/2,F6[1]+.02,F6[1]+.3,0,.13,'fb');cap(B,F,x-W/2-.35,x+W/2+.35,F6[1]+.92,.34,{t:.5});if(!low)for(const e of[-1,1])B.box(F,x+e*(W/2+.38)-.11,x+e*(W/2+.38)+.11,F6[1]-.15,F6[1]+.45,0,.26,'flrb')}}
      iron(B,F,x-W/2-.16,x+W/2+.16,S6,.92,.36,d+(d?2.05:0))}
    if(!low)for(let j=ids[0];j<=ids.at(-1);j++){const p=cols[j],q=cols[j+1];if(kn[j]==='m'&&kn[j+1]!==undefined&&!cs.some(g=>g.some(s=>s>p&&s<q))&&q-p-W7>.7){const a=p+W7/2+.3,z=q-W7/2-.3;here_((a+z)/2,'hi');set(B,MAT.ASHLAR,PALE);B.box(F,a,z,F7[0]+.1,F7[1]-.1,0,.07,'flrtb');B.box(F,a+.14,z-.14,F7[0]+.24,F7[1]-.24,.07,.1,'flrtb')}}
    string(B,F,s0,s1,S6,{x:.2,t:.3});string(B,F,s0,s1,F7[0]-.02,{x:.08,t:.3});
    // quoined ends: deep channels wrapping the corner
    if(!low&&o.quoin)for(const[u,v]of[[0,o.quoin],[L-o.quoin,L]])if(u>=s0-.1&&v<=s1+.1){set(B,MAT.ASHLAR,STN);for(let i=0;i<13;i++){const y=S6+.1+i*.48,w=i%2?0:.22;B.box(F,u===0?0:u-w,u===0?v+w:L,y,y+.4,0,.07,u===0?'frtb':'fltb')}}
    set(B,MAT.ASHLAR,STN);corn(B,F,s0,s1,UC,.62,{m0:k?0:k0,m1:k<cutAt.length-2?0:k1,mod:false});
    B.bake=true;set(B,MAT.ASHLAR,STN);B.mould(F,s0,s1,[[0,PT-.24],[.06,PT-.2],[.06,PT-.03],[0,PT],[-.4,PT],[-.4,PT-1.3]],{m0:k?0:k0,m1:k<cutAt.length-2?0:k1});B.bake=false}
  // columns and the piece of entablature that comes forward over them
  for(const g of cs){const x0=g[0]-.62,x1=g.at(-1)+.62,d=.42,mid=(x0+x1)/2;here_(mid);set(B,MAT.ASHLAR,STN);B.bake=true;B.box(F,x0,x1,UA-.1,UC-.5,-.02,d,'flrb');B.box(F,x0,x1,UC,PT,-.02,d+.02,'flr');B.box(F,x0,x1,PT-.01,PT,-.4,d+.02,'t');B.bake=false;corn(B,F,x0,x1,UC,.62,{d,m0:1,m1:1,mod:false});
    if(!o.noped)for(const s of g){here_(s,'hero');set(B,MAT.ASHLAR,STN);B.box(F,s-.55,s+.55,CL+.1,S6-.1,0,.34,'flrt');if(!low)B.mould(F,s-.55,s+.55,[[.34,S6-.32],[.42,S6-.26],[.42,S6-.12],[.3,S6-.1]],{m0:1,m1:1});B.box(F,s-.5,s+.5,S6-.1,S6,0,.32,'flrt');
      const free=log&&s>log[0]+.5&&s<log[1]-.5;col(B,F,s,.02,.37,S6,UA-.08,{free})}}
  if(log){here_((log[0]+log[1])/2);B.bake=true;set(B,MAT.ASHLAR,STN);for(const[s,e]of[[log[0],1],[log[1],-1]])B.q(F,[s,S6,0],[s,S6,-2.3],[s,UA-.1,-2.3],[s,UA-.1,0],[e,0,0],'s',[.8,.45,.4,.7]);B.q(F,[log[0],S6-.05,0],[log[1],S6-.05,0],[log[1],S6-.05,-2.3],[log[0],S6-.05,-2.3],[0,1,0],'t',[.9,.9,.5,.5]);B.q(F,[log[0],UA-.1,0],[log[1],UA-.1,0],[log[1],UA-.1,-2.3],[log[0],UA-.1,-2.3],[0,-1,0],'t',[.6,.6,.3,.3]);B.bake=false}
  return F}
// ---------------------------------------------------------------- the arch
function arch(ctx){const{B,GH}=ctx,low=B.low;const F=lit(B,[AL,AR],5,28,.5),L=F.L,c=L/2,r=5.72,sp=12.5,dz=-8.7,n=low?10:28,AT=25.65,PA=26.45,HW=6.1;F.R.y0=5;here(B,F,c);
  const y0=5.2,P=(R,t,d)=>[c+Math.cos(t)*R,sp+Math.sin(t)*R,d];B.bake=true;set(B,MAT.ASHLAR,STN);
  for(const e of[0,1]){const a=e?c+r:0,z=e?L:c-r;B.panel(F,a,z,y0,sp);}
  set(B,MAT.RUSTIC,RUS);fine(B,()=>{for(let i=0;i<n;i++){const t=Math.PI*(n-i)/n,u=Math.PI*(n-i-1)/n,p=P(r,t,0),q=P(r,u,0);B.q(F,p,q,[q[0],21.7,0],[p[0],21.7,0],[0,0,1])}for(const e of[0,1])B.panel(F,e?c+r:0,e?L:c-r,sp,21.7)});
  // barrel: jambs, then the coffer floors, then the ribs standing down from them
  const cof=low?0:.24,m=5,nn=low?10:17;set(B,MAT.ASHLAR,PALE);
  for(const e of[-1,1])B.q(F,[c+e*r,y0,0],[c+e*r,y0,dz],[c+e*r,sp,dz],[c+e*r,sp,0],[-e,0,0],'s',[.9,.6,.55,.85]);
  for(let i=0;i<nn;i++){const t=Math.PI*i/nn,u=Math.PI*(i+1)/nn,k=(t+u)/2;B.q(F,P(r+cof,t,0),P(r+cof,u,0),P(r+cof,u,dz),P(r+cof,t,dz),[-Math.cos(k),-Math.sin(k),0],'s',[.62,.62,.5,.5])}B.bake=false;
  if(!low){const N=nn,hw=.17/r;for(let j=0;j<=m;j++){const d0=dz+(-dz)*(j/m)-(j===0?0:.2)+(j===m?-.45:0),d1=d0+(j===0?.45:j===m?.65:.4);for(let i=0;i<N;i++){const t=Math.PI*i/N,u=Math.PI*(i+1)/N,k=(t+u)/2,nn_=[-Math.cos(k),-Math.sin(k),0];B.q(F,P(r,t,d0),P(r,u,d0),P(r,u,d1),P(r,t,d1),nn_,'s',[.85,.85,.85,.85]);if(j<m)B.q(F,P(r,t,d1),P(r,u,d1),P(r+cof,u,d1),P(r+cof,t,d1),[0,0,1],'f',[.8,.8,.5,.5]);if(j>0)B.q(F,P(r,t,d0),P(r,u,d0),P(r+cof,u,d0),P(r+cof,t,d0),[0,0,-1],'f',[.8,.8,.5,.5])}}
    for(let i=0;i<=N;i++){const t=Math.PI*i/N,a=t-hw,b=t+hw,k=[-Math.cos(t),-Math.sin(t),0];B.q(F,P(r,a,0),P(r,b,0),P(r,b,dz),P(r,a,dz),k,'s',[.85,.85,.7,.7]);for(const[g,s]of[[a,-1],[b,1]])B.q(F,P(r,g,0),P(r,g,dz),P(r+cof,g,dz),P(r+cof,g,0),[-Math.sin(t)*s,Math.cos(t)*s,0],'s',[.8,.7,.45,.5])}
    // a raised block in every coffer
    for(let i=0;i<N;i++)for(let j=0;j<m;j++){const t=Math.PI*(i+.5)/N,d=dz+(-dz)*(j+.5)/m,q=.1,a=P(r+cof-.1,t-q*.55,d-.4),b=P(r+cof-.1,t+q*.55,d-.4),e=P(r+cof-.1,t+q*.55,d+.4),f=P(r+cof-.1,t-q*.55,d+.4);B.q(F,a,b,e,f,[-Math.cos(t),-Math.sin(t),0],'s',[.95,.95,.95,.95])}}
  // archivolt: a broad plain band and a roll round its edge; imposts, key
  set(B,MAT.ASHLAR,PALE);for(let i=0;i<n;i++){const t=Math.PI*(n-i)/n,u=Math.PI*(n-i-1)/n,k=(t+u)/2;for(const[R0,R1,d,e]of low?[[r,r+1.15,.16,1]]:[[r,r+.86,.14,0],[r+.86,r+1.02,.2,0],[r+1.02,r+1.18,.34,1]]){B.q(F,P(R0,t,d),P(R0,u,d),P(R1,u,d),P(R1,t,d),[0,0,1]);if(!low)B.q(F,P(R0,t,0),P(R0,u,0),P(R0,u,d),P(R0,t,d),[-Math.cos(k),-Math.sin(k),0],'s',[.5,.5,.7,.7]);if(e)B.q(F,P(R1,t,0),P(R1,u,0),P(R1,u,d),P(R1,t,d),[Math.cos(k),Math.sin(k),0],'s')}}
  for(const e of[-1,1]){const a=e<0?c-r-1.14:c+r-.01,z=e<0?c-r+.01:c+r+1.14;B.box(F,a,z,y0,sp-.55,0,.16,'flr');B.mould(F,a,z,[[.16,sp-.66],[.24,sp-.6],[.24,sp-.44],[.38,sp-.24],[.46,sp-.1],[.46,sp-.01],[0,sp+.05]],{m0:1,m1:1});
    // impost carried through the passage
    const q0=F.at(c+e*r,0),q1=F.at(c+e*r,dz),J=e<0?bare([q0,q1].map(p=>[p[0],p[1]])):bare([q1,q0].map(p=>[p[0],p[1]]));B.mould(J,0,J.L,[[0,sp-.5],[.08,sp-.44],[.08,sp-.3],[.22,sp-.14],[.26,sp],[0,sp+.05]],{m0:0,m1:0});
    // granite block in the angle, and the bracketed stand of the figure on top of it
    const o=e<0?[0,HW-4.3-.0]:[L-1.8,L],u=e<0?0:o[0],v=e<0?1.8:L;const g=Math.min(GH(...F.at(c+e*7,2).slice(0,2)),5.9)-.5,X=1.35;here(B,F,c+e*7,'hero');set(B,MAT.GRANITE,GRN);B.bake=true;B.box(F,u,v,g,10.2,0,X,e<0?'fr':'fl');B.bake=false;const s=c+e*7.35;
    if(!low){B.box(F,u,v,6.95,7.1,X,X+.06,'ft'+(e<0?'r':'l'));B.box(F,s-.55,s+.55,8.65,10.2,X,X+.22,'flrb');set(B,MAT.ASHLAR,STN);B.q(F,[u,10.2,X],[v,10.2,X],[v,10.5,X-.3],[u,10.5,X-.3],[0,.7,.7])}
    set(B,MAT.ASHLAR,PALE);B.box(F,u,v,10.45,10.5,0,X-.3,'t');B.box(F,s-.62,s+.62,10.5,10.95,0,X-.35,'flrt');B.box(F,s-.5,s+.5,10.95,FH,0,X-.5,'flrt')}
  here(B,F,c,'hi');B.box(F,c-.5,c+.5,sp+r-.25,sp+r+1.45,0,.5,'flrtb');if(!low){{const q=F.at(c,.5);ctx.statues.push({k:'marms',fig:1,x:q[0],y:q[1],h:sp+r+.02,hd:88,s:.68,look:[[.74,.71,.62,1],[.82,.79,.70,.6],1,55]})}set(B,MAT.ASHLAR,PALE);for(const e of[-1,1])B.box(F,c+e*.5-.1,c+e*.5+.1,sp+r+1.2,sp+r+1.5,0,.62,'flrtb');B.box(F,c-.56,c+.56,sp+r-.28,sp+r-.12,0,.6,'flrtb')}
  // frieze storey: four windows and carved arms between
  here(B,F,c);const w=1.8,wx=[-5.66,-1.89,1.89,5.66].map(v=>c+v);set(B,MAT.ASHLAR,STN);storey(B,F,0,L,21.7,AT,O(wx,w,22.5,24.35));string(B,F,0,L,22.3,{x:.14,t:.5});
  here(B,F,c,'hi');for(const s of[-3.78,0,3.78]){const x=c+s;set(B,MAT.ASHLAR,STN);if(low)B.box(F,x-.75,x+.75,22.6,24.2,0,.08,'f');else{set(B,MAT.ASHLAR,STN.map(v=>v*.72));B.panel(F,x-.78,x+.78,22.5,24.35,.02);set(B,MAT.ASHLAR,STN);B.box(F,x-.84,x+.84,22.45,22.55,0,.1,'flrt');B.box(F,x-.84,x+.84,24.3,24.4,0,.07,'flrb');for(const e of[-1,1])B.box(F,x+e*.8-.05,x+e*.8+.05,22.55,24.3,0,.07,'flr');const q=F.at(x,.02);ctx.statues.push({k:'marms',fig:1,x:q[0],y:q[1],h:22.56,hd:88,s:1.08,look:[[.74,.71,.62,1],[.82,.79,.70,.6],1,55]})}}
  if(!low)for(const e of[-1,1]){const x=c+e*7.25;set(B,MAT.ASHLAR,STN.map(v=>v*.74));B.panel(F,x-.42,x+.42,22.55,24.3,.02);set(B,MAT.ASHLAR,STN);for(const k of[-1,1])B.box(F,x+k*.46-.05,x+k*.46+.05,22.5,24.35,0,.07,'flr');B.box(F,x-.51,x+.51,24.3,24.4,0,.07,'fb');B.box(F,x-.51,x+.51,22.45,22.55,0,.1,'ft');set(B,MAT.ASHLAR,PALE);
    // shield with a raised edge, ribbon and crest
    const S=[[-.28,23.75],[-.28,23.2],[0,22.8],[.28,23.2],[.28,23.75]],M=[x,23.4,.2];for(let i=0;i<5;i++){const p=S[i],q=S[(i+1)%5],nx=(q[1]-p[1]),ny=-(q[0]-p[0]),l=-Math.hypot(nx,ny)||1;B.q(F,[x+p[0],p[1],0],[x+q[0],q[1],0],[x+q[0],q[1],.13],[x+p[0],p[1],.13],[nx/l,ny/l,0],'s',[.6,.6,1,1]);const v=[[x+p[0],p[1],.13],[x+q[0],q[1],.13],M].map((w,k)=>B.fv(F,...w,k<2?nx/l*.3:0,k<2?ny/l*.3:0,.95,w[0],w[1],1));B.tri(...v)}
    lump(B,F,x,24.0,.16,.16,.16);for(const k of[-1,1]){lump(B,F,x+k*.3,23.95,.1,.2,.1,0,k*.9);lump(B,F,x+k*.25,22.8,.08,.26,.1,0,k*.9)}}
  here(B,F,c);corn(B,F,0,L,AT,.8,{step:.5});B.bake=true;set(B,MAT.ASHLAR,STN);B.mould(F,0,L,[[-.05,AT+.1],[-.05,PA-.16],[.04,PA-.12],[.04,PA],[-.5,PA],[-.5,AT]],{m0:0,m1:0});
  // back of the arch block and its roof
  const b0=F.at(0,dz),b1=F.at(L,dz),K=bare([[b1[0],b1[1]],[b0[0],b0[1]]]);set(B,MAT.RUSTIC,RUS);for(let i=0;i<n;i++){const t=Math.PI*(n-i)/n,u=Math.PI*(n-i-1)/n,p=[c+Math.cos(t)*r,sp+Math.sin(t)*r],q=[c+Math.cos(u)*r,sp+Math.sin(u)*r];B.q(K,[p[0],p[1],0],[q[0],q[1],0],[q[0],AT+.3,0],[p[0],AT+.3,0],[0,0,1])}for(const e of[0,1])B.panel(K,e?c+r:0,e?L:c-r,y0,AT+.3);
  set(B,MAT.LEAD,[140,142,140]);flat(ctx,[AL,AR,[b1[0],b1[1]],[b0[0],b0[1]]],AT+.25,1);B.bake=false;
  ctx.colliders.push(['w',...AL,...F.at(c-r,0).slice(0,2)],['w',...F.at(c+r,0).slice(0,2),...AR]);return F}
// statues of St George and Britannia by C. S. Jagger beside the arch
function figures(ctx,F){const c=F.L/2;for(const[e,k]of[[-1,'mgeorge'],[1,'mbritannia']]){const q=F.at(c+e*7.35,.42);ctx.statues.push({k,fig:1,x:q[0],y:q[1],h:FH-.02,hd:88,s:k==='mgeorge'?1.72:1.76,look:[[.74,.71,.62,1],[.82,.79,.70,.6],1,55]})}}
// ---------------------------------------------------------------- forecourt under the arch: steps, platform, three doors, lamps
function court(ctx,A){const{B,GH}=ctx,low=B.low,fl=6.29,c=A.L/2,SD=-9.3,HW=6.1,so=c+.2;B.sel(-200,-1756,'hero');const P=(s,d)=>A.at(s,d).slice(0,2);
  // screen with the three doors: pilaster strips, two-part entablature
  {const F=lit(B,[P(so-HW,SD),P(so+HW,SD)],5,14,.7),L=F.L,m=L/2,ht=13.3,D=[m-3.84,m,m+3.84],dh=9.45;F.R.y0=5;here(B,F,m);set(B,MAT.ASHLAR,STN);B.bake=true;storey(B,F,0,L,5,12.0,D.map(x=>[x-.92,x+.92,fl,dh,-1]),{dp:.6});if(low)B.bake=true;B.panel(F,0,L,12,ht);B.bake=false;
    for(const x of D){glazed(B,F,x-.92,x+.92,fl,dh,low?.05:-.5);if(!low){flare(B,F,x,1.84,dh,dh+.95,3,.04);set(B,MAT.ASHLAR,STN)}}
    here(B,F,m,'hi');set(B,MAT.ASHLAR,STN);if(!low)for(const x of[.35,m-1.92-.4,m-1.92+.4,m+1.92-.4,m+1.92+.4,L-.35])B.box(F,x-.22,x+.22,fl+.7,11.3,0,.1,'flr');
    B.mould(F,0,L,low?[[0,11.3],[.15,11.5],[0,11.6]]:[[0,11.24],[.06,11.28],[.06,11.42],[.16,11.5],[.16,11.56],[0,11.6]]);B.mould(F,0,L,[[0,12.2],[.08,12.3],[.08,12.5],[.3,12.8],[.36,13.0],[.36,13.1],[-.3,13.3]]);set(B,MAT.GRANITE,GRN2);if(!low)for(const[u,v]of[[0,D[0]-1],[D[0]+1,D[1]-1],[D[1]+1,D[2]-1],[D[2]+1,L]])B.box(F,u,v,fl,fl+.7,0,.12,'flrt');
    B.sel(...P(c,SD-2),'hero');B.bake=true;set(B,MAT.LEAD,[140,142,140]);B.poly([P(so-HW,SD),P(so+HW,SD),X4,X3,X2,X1],[],ht-.25,1,ctx.triF);B.bake=false;ctx.colliders.push(['w',...F.p[0],...F.p[1]])}
  // the curved wall standing behind it
  [[X1,X2],[X2,X3],[X3,X4]].forEach(([a,b],i)=>{const F=lit(B,[a,b],12.5,38.4,.7),c=F.L/2;F.R.y0=12.5;here(B,F,c);B.bake=true;
    const r=[[14.3,16.9],[18.5,20.9],[22.5,24.5]];set(B,MAT.RUSTIC,RUS);let h=12.5;for(const[p,q]of r){const e=q+.95;storey(B,F,0,F.L,h,e,[[c-.82,c+.82,p,q]]);if(!low)flare(B,F,c,1.64,q,q+.7,3,.03);string(B,F,0,F.L,p-.02,{t:.3});h=e}set(B,MAT.ASHLAR,STN);B.panel(F,0,F.L,h,CL);corn(B,F,0,F.L,CL,.5,{mod:false});
    set(B,MAT.RUSTIC,RUS);storey(B,F,0,F.L,CL,PT,[[c-.68,c+.68,...F6]],{});if(!low)iron(B,F,c-.85,c+.85,S6,.92,.3);pane(B,F,c-.95,c+.95,...F7,.02,i*7);corn(B,F,0,F.L,UC,.5,{mod:false})});
  // flanks of the passage: one tall window low down beside the doors, upper windows over the lobby roof
  for(const[a,b]of[[SA2,X1],[X4,NA2]]){const F=lit(B,[a,b],12.5,38.4,.9);F.R.y0=12.5;here(B,F,F.L/2);const s=a===SA2,e=s?[8.6,F.L]:[0,F.L-8.6],m=(e[0]+e[1])/2;B.bake=true;set(B,MAT.RUSTIC,RUS);B.panel(F,e[0],e[1],12.5,CL+1);for(const[p,q]of[F2,F3,F4])pane(B,F,m-.7,m+.7,p,q,.03,p*3|0);corn(B,F,e[0],e[1],CL,.5,{mod:false});B.bake=false;ctx.colliders.push(['w',...a,...b]);
    if(!low){here(B,F,F.L/2,'hi');for(const u of[3.2,6.4]){const x=s?u:F.L-u,d=.41;set(B,MAT.ASHLAR,STN);pane(B,F,x-.65,x+.65,7.3,9.9,d+.02,u*9|0);B.box(F,x-.85,x+.85,7.12,7.3,d,d+.1,'flrtb');for(const k of[-1,1])B.box(F,x+k*.73-.08,x+k*.73+.08,7.3,10.0,d,d+.08,'flr');B.box(F,x-.81,x+.81,9.9,10.1,d,d+.1,'flrb');B.box(F,x-.7,x+.7,10.5,11.5,d,d+.05,'flrtb')}}}
  // platform and steps across the mouth
  B.sel(-196,-1756,'base');B.bake=true;set(B,MAT.YORK,[196,190,176]);B.flag=1;B.poly([P(c-5.72,-1.5),P(c+5.72,-1.5),P(c+5.9,SD),P(c-5.9,SD)],[],fl,1,ctx.triF);B.flag=0;
  const n=6,g0=Math.min(GH(...P(c,1.6)),5.9)-.04,R=4.0;set(B,MAT.ASHLAR,[204,197,180]);for(let i=0;i<n;i++){const h=g0+(fl-g0)*(i+1)/n,d=-1.15+(n-1-i)*.38;B.box(A,c-R,c+R,g0-.5,h,d-.38,d,'ft')}B.bake=false;
  for(const e of[-1,1]){const s=c+e*4.15,o=c+e*5.72;set(B,MAT.ASHLAR,STN);B.box(A,s-.5,s+.5,g0-.4,6.66,-.2,.95,'flrt');{const u=c+e*3.7,v=c+e*4.0,a=Math.min(u,v),z=Math.max(u,v);for(const[x,q]of[[a,-1],[z,1]])B.q(A,[x,g0-.4,-.2],[x,g0-.4,-2.9],[x,7.1,-2.9],[x,6.62,-.2],[q,0,0],'s');B.q(A,[a,6.62,-.2],[z,6.62,-.2],[z,7.1,-2.9],[a,7.1,-2.9],[0,.98,.18],'t');B.q(A,[a,g0-.4,-2.9],[z,g0-.4,-2.9],[z,7.1,-2.9],[a,7.1,-2.9],[0,0,-1])}
    // ramp from the pavement up to the platform beside the jamb
    set(B,MAT.YORK,[190,184,170]);const a=Math.min(s+e*.5,o),z=Math.max(s+e*.5,o);B.q(A,[a,g0,1.1],[z,g0,1.1],[z,fl+.01,-3],[a,fl+.01,-3],[0,.99,.1],'t');lampPost(ctx,...P(s,.3),6.66,1);lampPost(ctx,...P(so+e*1.92,SD+.55),fl,0);
    if(!low){set(B,MAT.PLAIN,IRON);const r=(s0,h0,d0,s1,h1,d1)=>B.q(A,[s0,h0,d0],[s1,h1,d1],[s1,h1+.05,d1],[s0,h0+.05,d0],[0,0,1]);r(s+e*.5,7.3,.95,c+e*6.15,7.1,1.5);r(c+e*6.15,7.1,1.5,c+e*8,6.75,1.55);for(const[x,h,d]of[[5.3,7.24,1.2],[6.15,7.12,1.5],[7.1,6.93,1.53],[7.95,6.77,1.55]])B.box(A,c+e*x-.02,c+e*x+.02,g0-.2,h,d-.02,d+.02,'flr')}ctx.colliders.push([...P(s,.1),.8])}}
// globe lamp on a fluted standard with a broad moulded base
function lampPost(ctx,x,y,h,big){const{B}=ctx,low=B.low,s=big?1.25:.9;B.sel(x,y,'hi');if(!big){set(B,MAT.ASHLAR,STN);const F=bare([[x+.3,y-.3],[x+.3,y+.3]]);for(const q of ring([[x+.3,y-.3],[x+.3,y+.3],[x-.3,y+.3],[x-.3,y-.3]])){const G=bare(q);B.panel(G,0,G.L,h,h+.5)}B.poly([[x+.3,y-.3],[x+.3,y+.3],[x-.3,y+.3],[x-.3,y-.3]],[],h+.5,1,ctx.triF);h+=.5}set(B,MAT.PLAIN,IRON);
  B.lathe(x,y,(low?[[.2,0],[.08,.5],[.06,2],[.14,2.15]]:[[.24,0],[.24,.08],[.17,.14],[.2,.3],[.1,.46],[.13,.6],[.065,.72],[.06,1.3],[.09,1.36],[.05,1.44],[.045,2],[.11,2.08],[.13,2.16]]).map(([r,z])=>[r*s,h+z*s]),low?6:10);set(B,MAT.PLAIN,[236,232,218]);const R=.24*s,y0=h+2.16*s+R*.9;B.lathe(x,y,[[.1*s,y0-R],[R*.8,y0-R*.6],[R,y0],[R*.8,y0+R*.6],[R*.3,y0+R*.95]],low?6:12);set(B,MAT.PLAIN,IRON);B.lathe(x,y,[[R*.4,y0+R*.9],[R*.3,y0+R*1.1],[R*.5,y0+R*1.2],[R*.1,y0+R*1.5],[R*.18,y0+R*1.65],[0,y0+R*1.9]],low?4:8);ctx.glow?.push([x,y,y0,big?1:.7])}
// ---------------------------------------------------------------- roofs, courts, flags, chimneys
const YEL=[196,166,112],YEL2=[204,176,124],COP=[100,108,90];
function top(ctx,Q,w,yellow,o){const{B}=ctx,low=B.low,E=inset(Q,1.0),R=inset(Q,1.0+w/2),I=inset(Q,1.0+w),h0=PT-.75;
  ribbed(ctx,E,R,I,h0,RG,h0-.3,i=>yellow.includes(i)?YEL:COP,{rib:i=>yellow.includes(i)?.63:0});
  // gutter between parapet and eaves
  B.bake=true;set(B,MAT.LEAD,[132,132,126]);const In=inset(Q,.35),n=Q.length;for(let i=0;i<n;i++){const j=(i+1)%n;B.sel(...Q[i],'hero');B.poly([In[i],In[j],E[j],E[i]],[],h0,1,ctx.triF)}
  // the yellow front range ends in hips that lap over the green side ranges
  for(const[i,at]of o.hips){const j=(i+1)%n,a=at?E[j]:E[i],r=at?R[j]:R[i],F=bare([E[i],E[j]]),L=F.L,t=((r[0]-E[i][0])*F.tx+(r[1]-E[i][1])*F.ty),run=w/2,H=RG-h0,l=Math.hypot(run,H),nm=[0,run/l,H/l],s0=at?L:0,s1=at?L-(L-t)*1.9:t*1.9,x=.05,hv=bare([a,r]);B.sel(...a,'hero');set(B,MAT.LEAD,YEL);const V=[[s0,h0+x,x],[s1,h0+x,x],[t,RG+x,-run+x]].map(p=>B.fv(F,...p,...nm,p[0],p[1],1));B.tri(...V)}
  // court: plain white walls, rows of windows, flat floor
  const K=[...I].reverse();ring(K).forEach(([a,b],k)=>{const F=bare([a,b]);here(B,F,F.L/2);B.bake=true;set(B,MAT.BRICK,[196,190,178]);B.panel(F,0,F.L,11,h0-.3);B.bake=false;const n=Math.max(1,Math.round(F.L/(low?6.6:3.3)));for(let j=0;j<n;j++)for(const y of[14.7,18.6,22.5,26.4,30.2])if(!low||y>18)pane(B,F,(j+.5)*F.L/n-.8,(j+.5)*F.L/n+.8,y,y+2,.02,j*7+k*3+y|0)});
  B.bake=true;B.sel(...I[0],'hero');set(B,MAT.LEAD,[150,150,146]);flat(ctx,I,11.2,1);B.bake=false}
function flue(ctx,x,y,h0,h1,r,n){const{B}=ctx;B.sel(x,y,'hero');set(B,MAT.PLAIN,[176,178,178]);for(let i=0;i<n;i++)B.lathe(x+i*r*2.3*.05,y+i*r*2.3,[[r,h0],[r,h1],[r*.7,h1],[r*.7,h1-.5]],B.low?6:10)}
// carved plinth with crouching supporters and the flagstaff
function staff(ctx,F,s,y){const{B}=ctx,low=B.low;here(B,F,s,'hero');set(B,MAT.ASHLAR,PALE);B.box(F,s-1.5,s+1.5,y-.3,y+.55,-1.9,.15,'flrt');B.box(F,s-.75,s+.75,y+.55,y+1.7,-1.5,-.1,'flrt');B.box(F,s-.9,s+.9,y+1.7,y+1.95,-1.65,.05,'flrtb');
  const q=F.at(s,-.8);if(!low){for(const e of[-1,1]){lump(B,F,s+e*1.05,y+.95,.38,.5,.5,-.9,e*.4);lump(B,F,s+e*1.2,y+1.45,.2,.24,.34,-.75);lump(B,F,s+e*.75,y+.8,.2,.4,.3,-.2,e*.3)}swag(B,F,s,y+1.5,.55,.35,.1,7)}
  B.lathe(...q.slice(0,2),[[.5,y+1.95],[.42,y+2.1],[.3,y+2.4],[.4,y+2.7],[.44,y+2.9],[.24,y+3.1]],low?6:12);set(B,MAT.PLAIN,[236,236,232]);B.lathe(...q.slice(0,2),[[.17,y+3.0],[.13,y+12],[.07,y+20.5],[.13,y+20.55],[.13,y+20.75],[0,y+20.85]],low?5:8);flag(B,q[0],q[1],y+20.2)}
// ---------------------------------------------------------------- bridgehead obelisks (Sir Reginald Blomfield with G. Topham Forrest, 1932): granite, with a pineapple on top
function obelisk(ctx,x,y,a){const{B,GH}=ctx,low=B.low,g=GH(x,y)-.5,G=[92,86,78],LT=[190,183,166];B.sel(x,y,'hero');const c=Math.cos(a),s=Math.sin(a),pt=(r,i)=>{const[u,v]=[[1,-1],[1,1],[-1,1],[-1,-1]][i];return[x+r*(u*c-v*s),y+r*(u*s+v*c)]};B.bake=true;
  const H=g+.5,T=21.75,prof=[[1.62,g],[1.62,H+.5],[1.42,H+.62],[1.42,H+1.35],[1.2,H+1.5],[1.14,H+1.6],[1.14,H+3.45],[1.24,H+3.5],[1.34,H+3.62],[1.58,H+3.74],[1.58,H+3.95],[1.24,H+4.05],[1.2,H+4.6],[1.3,H+4.68],[1.3,H+4.82],[1.1,H+5.0],[1.06,H+5.4],[1.14,H+5.48],[1.14,H+5.58],[.96,H+5.72],[.58,T-.35],[.34,T]];
  for(let k=0;k<prof.length-1;k++){const[r0,h0]=prof[k],[r1,h1]=prof[k+1];set(B,MAT.GRANITE,k<3?GRN2:G);for(let i=0;i<4;i++){const j=(i+1)%4,F=bare([pt(r0,i),pt(r0,j)]),L=F.L,d=r0-r1,l=Math.hypot(h1-h0,d)||1;B.q(F,[0,h0,0],[L,h0,0],[L-d,h1,-d],[d,h1,-d],[0,d/l,(h1-h0)/l],Math.abs(d)>Math.abs(h1-h0)?'t':'f');
      if(k===5&&!low){set(B,MAT.ASHLAR,LT);B.box(F,.38,L-.38,h0+.25,h1-.25,0,.03,'flrt');set(B,MAT.GRANITE,G)}}}
  B.bake=false;const y0=T-.03;set(B,MAT.ASHLAR,[176,164,138]);B.lathe(x,y,[[.34,y0],[.4,y0+.08],[.2,y0+.18],[.22,y0+.26],[.4,y0+.38],[.42,y0+.44]],low?6:12);const sh=(t)=>.16+.4*Math.pow(Math.sin(Math.PI*(.16+.80*t)),.8);
  B.lathe(x,y,[0,.2,.4,.6,.8,1].map(t=>[sh(t)*.9,y0+.42+t*1.28]),low?6:12);if(!low){for(let j=0;j<6;j++){const t=.08+j*.15,R=sh(t)*.9,n=10;for(let i=0;i<n;i++){const k=(i+j%2*.5)*Math.PI*2/n,cx=x+Math.cos(k)*R,cy=y+Math.sin(k)*R,F=bare([[cx-Math.sin(k+Math.PI)*-.1,cy+Math.cos(k+Math.PI)*-.1],[cx+Math.sin(k+Math.PI)*-.1,cy-Math.cos(k+Math.PI)*-.1]]);const h=y0+.42+t*1.28,w=R*.3,V=[[F.L/2-w,h,0],[F.L/2,h-.11,0],[F.L/2+w,h,0],[F.L/2,h+.13,0]],m=[F.L/2,h,.09];for(let q=0;q<4;q++){const A=V[q],Z=V[(q+1)%4],nn=[(A[0]+Z[0]-F.L)/w*.35,(A[1]+Z[1]-2*h)*2.2,.75],l=Math.hypot(...nn);const id=[A,Z,m].map(p=>B.fv(F,...p,nn[0]/l,nn[1]/l,nn[2]/l,p[0],p[1],p===m?1:.5));B.tri(...id)}}}}
  ctx.colliders.push([x,y,2.1])}
export const OBELISKS=[[-157.0,-1695.3],[-152.5,-1654.6]];
// ---------------------------------------------------------------- put together
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(NUM.includes(b.i)||NUM.includes(b.o))b.hero='thameshouse';clear(ctx,(x,y)=>inPoly([SE2,SA,NA,NE,ND,NH,NH2,NW,SW,SZ,SZ2,SE],x,y)||Math.hypot(x+188,y+1756)<5||OBELISKS.some(o=>Math.hypot(o[0]-x,o[1]-y)<2.6))}
export function build(ctx){const{B}=ctx,low=B.low;B.flag=0;B.ao=1;B.emis=0;
  const LE=82.09,LN=45.81,LD=30.33,LS=41.39,e1=2.95,pe=(LE-2*e1)/20,E=eq(e1,21,pe),N=[2.95,6.77,10.59,...eq(14.05,6,3.456),34.79,38.6,42.42].slice(0,12),Dc=eq(2.3,7,4.25),Hc=eq(3.9,5,4.35),Sc=eq(3.33,12,3.19);
  const K=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]];return Math.tan(Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1])/2)},kc=.41,kSE=K(SZ2,SE,SE2),kE2=K(SE,SE2,SA),kNE=K(NA,NE,ND),kND=K(NE,ND,NH),kH=K(ND,NH,NH2),kH2=K(NH,NH2,NW),kW=K(NH2,NW,NW2),kW2=K(NW,NW2,Y1),kS=K(Y4,SW2,SW),kS2=K(SW2,SW,SZ),kZ=K(SW,SZ,SZ2),kZ2=K(SZ,SZ2,SE);
  // street faces
  const fE=lower(ctx,SE2,SA,{cols:E,p0:1.7,p1:1.6,k0:kE2,k1:1,doors:[19],minor:[1],aed:[1,4,7,10,13,16,19],plinth:6.95}),fN=lower(ctx,NA,NE,{cols:N,granite:1,p0:1.6,p1:2.2,k0:1,k1:kNE,doors:[1],aed:[1,4,7,10]}),fD=lower(ctx,NE,ND,{cols:Dc,granite:1,p0:.25,p1:1.1,k0:kNE,k1:kND,minor:[3],aed:[3]}),
   fH=lower(ctx,ND,NH,{cols:Hc,granite:1,p0:1.2,p1:1.6,k0:kND,k1:kH}),fS=lower(ctx,SZ2,SE,{cols:Sc,p0:1.5,p1:1.7,k0:kZ2,k1:kSE,stair:8,base:[4.35,5.75],plinth:6.05});
  const fW1=lower(ctx,NH2,NW,{cols:eq(3.6,20,3.37),plain:1,p0:1.7,p1:1.7,k0:kH2,k1:kW,base:[4.35,5.75],plinth:6.05}),fW2=lower(ctx,SW,SZ,{cols:eq(3.6,23,3.404),plain:1,p0:1.7,p1:1.7,k0:kS2,k1:kZ,base:[4.35,5.75],plinth:6.05});
  // cut corners
  for(const[a,b,w,g,q0,q1]of[[SE,SE2,1,0,kSE,kE2],[SA,AL,0,0,1,0],[AR,NA,0,1,0,1],[NH,NH2,1,1,kH,kH2],[NW,NW2,0,0,kW,kW2],[SW2,SW,0,0,kS,kS2],[SZ,SZ2,1,0,kZ,kZ2]])corner(ctx,a,b,w,g,q0??kc,q1??kc);
  // the recess on Thorney Street
  for(const[a,b]of[[NW2,Y1],[Y1,Y2],[Y2,Y3],[Y3,Y4],[Y4,SW2]])back(ctx,a,b);
  const A=arch(ctx);figures(ctx,A);court(ctx,A);
  // upper storeys
  const Sp=[SE2,SA,SA2,SW2,SW,SZ,SZ2,SE],Np=[NA2,NA,NE,ND,NH,NH2,NW,NW2];
  const Su=inset(Sp,-UD),Nu=inset(Np,-UD),k2=.41,mids=(c,i,j)=>[(c[i-1]+c[i])/2,(c[i]+c[i+1])/2];
  const kE=E.map((_,i)=>i===0||i===20?'p':i%6===1?'d':'m'),kN=N.map((_,i)=>i===0||i===11?'p':i===1||i===10?'d':'m'),half=(c,i)=>(c[i]+c[i+1])/2;
  const uE=upper(ctx,fE,Su[0],Su[1],{cols:E,kind:kE,k0:k2,k1:k2,quoin:.9,cs:[[half(E,0),half(E,1)],[half(E,6),half(E,7),half(E,8),half(E,9),half(E,10),half(E,11),half(E,12),half(E,13)],[half(E,18),half(E,19)]]});
  const uN=upper(ctx,fN,Nu[1],Nu[2],{cols:N,kind:kN,k0:k2,k1:.33,quoin:.9,cs:[[half(N,0),half(N,1)],[half(N,9),half(N,10)]]});
  // the face to the roundabout: paired columns at the ends and a five-bay open loggia between
  const DL=30.33,dc=[2.35,5.5,8.9,12.05,15.2,18.35,21.5,24.85,28.0],dk=['p','d','l','l','l','l','l','d','p'];upper(ctx,fD,Nu[2],Nu[3],{cols:dc,kind:dk,k0:.33,k1:.45,quoin:.9,cs:[[3.9,7.1,10.45,13.6,16.8,19.95,23.25,26.45]],log:[7.1,23.25]});
  upper(ctx,fH,Nu[3],Nu[4],{cols:Hc,k0:.45,k1:k2,quoin:.9});upper(ctx,fS,Su[6],Su[7],{cols:Sc,k0:k2,k1:k2,quoin:.9});upper(ctx,fW1,Nu[5],Nu[6],{cols:eq(3.6,20,3.37),k0:k2,k1:k2});upper(ctx,fW2,Su[4],Su[5],{cols:eq(3.6,23,3.404),k0:k2,k1:k2});
  for(const[a,b]of[[Su[1],Su[2]],[Su[3],Su[4]],[Su[5],Su[6]],[Su[7],Su[0]],[Nu[0],Nu[1]],[Nu[4],Nu[5]],[Nu[6],Nu[7]]]){const F=new Frame([a,b]);upper(ctx,F,a,b,{cols:[],own:1,k0:k2,k1:k2,quoin:F.L/2-.01})}
  // sides to the recesses
  for(const[a,b]of[[Su[2],Su[3]],[Nu[7],Nu[0]]]){const F=new Frame([a,b]),L=F.L;upper(ctx,F,a,b,{own:1,cols:[2.2,5.0,7.8,10.6,L-10.6,L-7.8,L-5,L-2.2],k0:k2,k1:k2,quoin:.7})}
  // link roof, blocks' roofs
  B.sel(-214,-1757,'hero');B.bake=true;set(B,MAT.LEAD,[138,140,136]);flat(ctx,[X1,X2,X3,X4,Y1,Y2,Y3,Y4],PT-.6,1);B.bake=false;
  // lead flats behind the main cornice
  B.bake=true;for(const[P,U]of[[Sp,Su],[Np,Nu]])for(let i=0;i<8;i++){const j=(i+1)%8;B.sel(...P[i],'hero');set(B,MAT.LEAD,[140,141,136]);B.poly([P[i],P[j],U[j],U[i]],[],CL+.16,1,ctx.triF)}B.bake=false;
  const V=(P,cs)=>{const Q=cut(P,cs,0);return Q.filter((p,i)=>!cs.some(([a])=>a===i))};
  top(ctx,inset(V(Sp,[[1,2],[3,4],[5,6],[7,0]]),-UD),13.2,[0],{hips:[[1,0],[3,1]]});top(ctx,inset(V(Np,[[0,1],[4,5],[6,7]]),-UD),13.2,[0,1],{hips:[[4,1],[2,0]]});
  staff(ctx,uE,shift(fE,uE,E[10]),PT);staff(ctx,uN,shift(fN,uN,(N[5]+N[6])/2),PT);
  flue(ctx,-206.2,-1781,40,49.3,.42,3);flue(ctx,-207.5,-1712,40,49.3,.42,3);
  for(const[x,y]of OBELISKS)obelisk(ctx,x,y,Math.PI*.05);
  // bollards along the kerb
  if(ctx.inst?.bollard){const bl=(a,b,off)=>{const F=bare([a,b]),n=Math.floor(F.L/1.55);for(let i=0;i<=n;i++){const p=F.at(F.L*i/n,off);ctx.inst.bollard.push([p[0],p[1],0,1.05])}};bl([-185.75,-1837],[-189.1,-1767.5],4.6);bl([-189.4,-1744],NE,5.4);bl([-193.5,-1700],[-210.5,-1679.7],6.0);bl([-189.2,-1766],[-189.9,-1746],5.3)}}
// cut corner between two faces: one window to a storey where it is wide enough
function corner(ctx,a,b,w,gr,k0,k1){const{B,GH}=ctx,low=B.low,F=lit(B,[a,b],3,26.6,.9),L=F.L,c=L/2,g=GH(...F.at(c,.6).slice(0,2))-.5;F.R.y0=3;here(B,F,c);const d=.24,o=(h0,h1,dd)=>B.q(F,[-k0*dd,h0,dd],[L+k1*dd,h0,dd],[L+k1*dd,h1,dd],[-k0*dd,h1,dd],[0,0,1]);B.bake=true;
  const wd=w?1.5:0,sg=(h0,h1,r,dd)=>{if(!w||!r)return o(h0,h1,dd);if(low){o(h0,h1,dd);B.bake=false;pane(B,F,c-wd/2,c+wd/2,r[0],r[1],dd+.03,h0*7|0);B.bake=true;return}B.panel(F,-k0*dd,c-wd/2,h0,h1,dd);B.panel(F,c+wd/2,L+k1*dd,h0,h1,dd);B.panel(F,c-wd/2,c+wd/2,h0,r[0],dd);B.panel(F,c-wd/2,c+wd/2,r[1],h1,dd);B.bake=false;const y=dd-.3;for(const[s,e]of[[c-wd/2,1],[c+wd/2,-1]])B.q(F,[s,r[0],dd],[s,r[0],y],[s,r[1],y],[s,r[1],dd],[e,0,0],'s',[.85,.5,.5,.8]);B.q(F,[c-wd/2,r[1],dd],[c+wd/2,r[1],dd],[c+wd/2,r[1],y],[c-wd/2,r[1],y],[0,-1,0],'t',[.6,.6,.35,.35]);B.q(F,[c-wd/2,r[0],dd],[c+wd/2,r[0],dd],[c+wd/2,r[0],y],[c-wd/2,r[0],y],[0,1,0],'t',[1,1,.6,.6]);pane(B,F,c-wd/2,c+wd/2,r[0],r[1],y,h0*7|0);B.bake=true};
  set(B,MAT.GRANITE,GRN);if(gr)sg(g,S1-.6,G,d*1.3);else{o(g,6.95,d*1.3);set(B,MAT.ASHLAR,STN);sg(6.95,S1-.6,G,d*1.3)}set(B,MAT.ASHLAR,STN);B.mould(F,0,L,[[d*1.3,S1-.62],[d*1.3+.05,S1-.5],[d,S1-.45],[d,S1-.12],[d+.14,S1-.06],[d,S1]],{m0:k0,m1:k1});
  sg(S1,S2,F1,d);sg(S2,S3,F2,d);sg(S3,24.3,F3,d);B.mould(F,0,L,low?[[d,24.2],[d+.25,24.6],[d+.35,25.05],[.1,25.1]]:[[d,24.1],[d+.07,24.14],[d+.07,24.26],[d+.02,24.3],[d+.02,24.5],[d+.14,24.58],[d+.3,24.74],[d+.34,24.96],[d+.42,25.04],[d+.42,25.12],[.1,25.2]],{m0:k0,m1:k1});B.panel(F,0,L,24.3,CL);corn(B,F,0,L,CL,.95,{m0:k0,m1:k1});
  if(w&&!low)for(const r of[G,F1,F2,F3]){set(B,MAT.ASHLAR,STN);B.mould(F,c-wd/2-.2,c+wd/2+.2,[[d,r[0]-.16],[d+.1,r[0]-.1],[d+.1,r[0]-.02],[d,r[0]]])}
  B.bake=false;ctx.colliders.push(['w',...a,...b])}
// the recess to Thorney Street: plain versions of the same storeys
function back(ctx,a,b){const{B,GH}=ctx,low=B.low,F=lit(B,[a,b],3,38.4,.9),L=F.L,n=Math.max(1,Math.round(L/3.6)),cs=eq(L/n/2,n,L/n),g=GH(...F.at(L/2,.5).slice(0,2))-.5,tall=L<6;F.R.y0=3;here(B,F,L/2);set(B,MAT.ASHLAR,STN);B.bake=true;storey(B,F,0,L,g,S1-.35,O(cs,1.3,...G));set(B,MAT.RUSTIC,RUS);storey(B,F,0,L,S1-.35,S2-.35,O(cs,1.3,...F1));storey(B,F,0,L,S2-.35,S3-.35,O(cs,1.3,...F2));storey(B,F,0,L,S3-.35,S4-.35,O(cs,1.3,...F3));storey(B,F,0,L,S4-.35,CL,O(cs,1.3,...F4));for(const h of[S1,S2,S3,S4])string(B,F,0,L,h,{t:.34});corn(B,F,0,L,CL,.7,{mod:false});
  if(tall){set(B,MAT.RUSTIC,RUS);storey(B,F,0,L,CL,PT,O(cs,1.2,...F6));for(const c of cs)pane(B,F,c-.85,c+.85,...F7,.02,c|0);corn(B,F,0,L,UC,.5,{mod:false})}B.bake=false;ctx.colliders.push(['w',...a,...b])}
