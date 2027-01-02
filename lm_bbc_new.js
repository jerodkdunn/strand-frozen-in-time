// The additions of 2005-2011 round the piazza of Broadcasting House: the glass horseshoe, the stone John Peel Wing with its rounded end,
// the glass cone on its roof ("Breathing", Jaume Plensa), the north range to Portland Place, and the paving of the piazza.
// Map coordinates; heights in metres above sea level, set out from two matched photographs that share the same storeys.
import{MAT,Frame}from'./builder.js?v=9e65f2b7';
import{sign,glass}from'./facade.js?v=9e65f2b7';
import{shift,lerp,dist,curve}from'./lm_bbc_kit.js?v=9e65f2b7';
const PI=Math.PI,sin=Math.sin,cos=Math.cos;
export const SMOOTH=[196,191,180],ROUGH=[166,154,136],OPAL=[160,187,185],DK=[34,39,42],MET=[150,153,152];
// ---- the long wall: round the horseshoe, down the east arm and about the rounded end; S = metres along the surveyed line
const U0=[[-1455.13,984.24],[-1456.74,990.36],[-1456.86,992.47],[-1456.4,995.02],[-1455.12,996.66],[-1453.83,998.02],[-1452.77,999.05],[-1450.89,999.55],[-1448.8,1000.06],[-1446.4,999.87],[-1444.28,999.24],[-1442.59,997.89],[-1440.92,996.36],[-1439.43,994.13],[-1437.49,988.86],[-1432.47,976.26],[-1425.76,957.6]];
const PT=[],SA=[];{const C=curve(U0.slice(0,15),3),n=[0];for(let i=1;i<U0.length;i++)n.push(n[i-1]+dist(U0[i-1],U0[i]));C.forEach((p,i)=>{const k=Math.floor(i/3),f=(i%3)/3;PT.push(p);SA.push(39.3+(k<14?n[k]+(n[k+1]-n[k])*f:n[14]))});PT.push(U0[15],U0[16]);SA.push(39.3+n[15],39.3+n[16]);
  const E=curve([U0[16],[-1424.3,954.4],[-1421.3,952.1],[-1417,951.7],[-1412.9,953.6],[-1410.5,957.4],[-1409.4,963]],5);for(let i=1;i<E.length;i++){PT.push(E[i]);SA.push(SA[SA.length-1]+dist(E[i-1],E[i]))}}
export const SE=SA[SA.length-1];
export const at=s=>{let i=0;while(i<SA.length-2&&s>SA[i+1])i++;return lerp(PT[i],PT[i+1],(s-SA[i])/(SA[i+1]-SA[i]))};
let h,ctx,K,B,low;
// stretch of that wall from station a to b, set d metres out; loc() turns a station into the frame's own length
function run(a,b,d=0,hb,ht,res){const S=[a,...SA.filter(s=>s>a+.05&&s<b-.05),b],p=shift(S.map(at),d),F=hb==null?K.bare(p):K.fr(p,hb,ht,res??.9);F.loc=s=>{let i=0;while(i<S.length-2&&s>S[i+1])i++;return F.S[i]+(s-S[i])/(S[i+1]-S[i])*(F.S[i+1]-F.S[i])};return F}
const opal=(k=1)=>K.m(MAT.PLAIN,OPAL,k),dark=()=>K.m(MAT.PLAIN,DK),metal=()=>K.m(MAT.PLAIN,MET),smooth=(k=1)=>K.m(MAT.CONCRETE,SMOOTH,k),rough=(k=1)=>K.m(MAT.ASHLAR,ROUGH,k);
const LV=[31.5,32.9,34.4,36.9,38.5,41,42.9,45.3,46.8,49.1,51.1,53.4,54.9];
// openings in the milky outer skin: clear strips, and the deep slots where the stone boxes hang  [from, to, low, high]
const HOLE=[[40,69.6,32.9,34.4],[40,78.3,36.9,38.5],[40,69.6,41,42.9],[40,79.3,45.3,46.8],[40,69.8,49.1,51.1],[40,73,53.4,54.9],
  [58.5,66.3,32.9,38.5],[58.5,66.3,41,46.8],[59.7,66.3,49.1,57.6],[60.4,65,58.7,60.6],
  [78.3,87.6,31.5,35.4],[78.3,85.8,36.9,42.9],[79.3,85.7,45.3,51.3],[78.3,84.6,53.4,58],
  [90.4,94.3,32.9,34.4],[85.8,91.4,36.9,38.5],[90.4,94.3,41,42.9],[85.7,103.1,45.3,46.8],[88.8,103,49.1,51.1],[84.6,93.3,53.4,54.9],
  [94.3,111,31,45.3],[95.5,111,56.3,61],[103.1,111,45,51.1]];
const S0=39.9,TOP=59.9;
function cut(a,b,y){let I=[[a,b]];for(const[p,q,l,t]of HOLE)if(y>l&&y<t)I=I.flatMap(([s,z])=>{const o=[];if(p>s)o.push([s,Math.min(z,p)]);if(q<z)o.push([Math.max(s,q),z]);return q<=s||p>=z?[[s,z]]:o});return I.filter(([s,z])=>z-s>.05)}
function horseshoe(){const s1=104.9,F=run(S0,s1),G=run(39.3,s1,-.95,31.5,TOP,1.1);K.sel(at(68));
  // inner skin: dark wall with floors; then real glazing wherever the outer skin is open
  B.bake=true;dark();for(const[a,z,l,t]of[[39.3,95.5,31.5,TOP],[95.5,s1,45.1,56.2]])B.panel(G,G.loc(a),G.loc(z),l,t);B.bake=false;
  const ys=[...new Set([...HOLE.flatMap(q=>[q[2],q[3]]),31.5,56.3,57.5,TOP,...LV,35.65,39.75,44.1,47.95,52.2])].filter(y=>y>=31.5&&y<=TOP).sort((p,q)=>p-q);
  B.bake=false;let n=0;
  for(let i=0;i<ys.length-1;i++){const y0=ys[i],y1=ys[i+1];if(y1-y0<.05)continue;for(const[a,z]of cut(S0,s1,(y0+y1)/2)){const m=Math.max(1,Math.round((z-a)/(low?4:1.55)));for(let k=0;k<m;k++){const p=F.loc(a+(z-a)*k/m),q=F.loc(a+(z-a)*(k+1)/m);opal(.93+.12*(((n*37)%17)/17));n++;B.emis=14;B.panel(F,p+.012,q-.012,y0+.012,y1-.012,0);B.emis=0}
      // thickness of the sheet seen from below and at its ends
      if(low)continue;opal(.6);B.box(F,F.loc(a),F.loc(z),y0,y0+.05,-.07,-.005,'b')}}
  // blue light along the foot of each milky band
  for(const[y,l]of[[34.46,0],[38.56,0],[42.96,0],[46.86,0],[51.16,0],[54.96,0],[31.56,0]])for(const[a,z]of cut(S0,s1,y+.02)){K.m(MAT.PLAIN,[104,134,190]);B.emis=70;B.box(F,F.loc(a)+.02,F.loc(z)-.02,y,y+.14,.002,.006,'f');B.emis=0}
  // clear glass in the strips and slots
  for(const[a,z0,l,t0]of HOLE){if(l<31.5||a>94&&l<46||t0>58.5||a>=95.5)continue;const z=Math.min(z0,s1-.1),t=Math.min(t0,TOP),m=Math.max(1,Math.round((z-Math.max(a,S0))/(low?3.2:1.5))),a0=Math.max(a,S0),fl=Math.max(1,Math.round((t-l)/2.9));for(let j=0;j<fl;j++)for(let k=0;k<m;k++){const p=G.loc(a0+(z-a0)*k/m),q=G.loc(a0+(z-a0)*(k+1)/m),y0=l+(t-l)*j/fl,y1=l+(t-l)*(j+1)/fl;glass(B,G,p+.02,q-.02,y0+.03,y1-.03,.04,2,(K.seed+=37)&255,[70,80,82]);dark();B.box(G,p-.03,p+.03,y0,y1,.03,.12,low?'f':'flr')}
    dark();for(const y of[l,t])B.box(G,G.loc(a0),G.loc(z),y-.09,y+.09,0,.9,low?'b':'fb')}
  slots(F,G)}
function slots(F,G){const X=(a,b)=>[F.loc(a),F.loc(b)];K.sel(at(66));
  // rails across the slots, a stair behind
  if(!low)for(const[a,b,l,t]of HOLE.filter(q=>q[3]-q[2]>3.2&&q[0]<85&&q[3]<59)){metal();for(let y=l+.55;y<t;y+=.62){if(a<70){B.box(F,...X(a,61.3),y,y+.07,-.14,-.06,'ftb');B.box(F,...X(64.3,b),y,y+.07,-.14,-.06,'ftb')}else B.box(F,...X(a,a+1.9),y,y+.07,-.14,-.06,'ftb')}dark();K.bar(G,[G.loc(a+.4),l+.3],[G.loc(b-.5),l+3.4],.35,.3,.2)}
  // hanging boxes: a stone front with a clear glass case above
  const box=(a,b,y,hh,ht,d)=>{const[p,q]=X(a,b);smooth();B.box(F,p,q,y,y+hh,-.9,d,'flrtb');if(!low){K.m(MAT.PLAIN,[120,114,102]);B.box(F,p,q,y+hh*.52,y+hh*.52+.025,d,d+.004,'f');B.box(F,(p+q)/2-.012,(p+q)/2+.012,y,y+hh,d,d+.004,'f')}
    metal();B.box(F,p+.05,q-.05,y-.22,y-.05,-.9,d-.2,'flrb');const M=B.M;K.m(MAT.PLAIN,[170,205,212]);B.flag=13;B.M=B.mesh('clear');B.panel(F,p+.04,q-.04,y+hh,y+hh+ht,d-.05);B.M=M;B.flag=0;dark();for(const s of[p+.03,q-.03])B.box(F,s-.025,s+.025,y+hh,y+hh+ht,d-.1,d-.05,'flr')};
  box(61.3,64.4,34.8,1.4,2.2,.75);box(61.3,64.4,43.3,1.4,2.2,.75);box(61.3,64.4,52.1,1.4,1.7,.75);
  box(81,86.8,31.6,1.45,2.2,.9);box(81,85.6,39.3,1.45,2.0,.95);box(80.8,85.5,46.8,1.45,2.0,.95);
  opal(1.05);B.emis=14;B.panel(F,...X(61.4,64.3),54.8,57.4,.1);B.emis=0;
  // tall blue panes between the boxes
  for(const[l,t]of[[36.3,41],[44.8,49.1]]){const M=B.M;K.m(MAT.PLAIN,[120,168,196]);B.flag=13;B.M=B.mesh('clear');B.panel(F,...X(61.4,64.3),l+.1,t-.1,.02);B.M=M;B.flag=0}
  // letters: three white squares with the name cut in them
  {const q=i=>ctx.txt?.('BBC'[i],'sans')||ctx.txt?.('BBC'[i],'serif'),w=2.05;for(let i=0;i<3;i++){const c=F.loc(62.9)+(i-1)*2.3;K.m(MAT.PLAIN,[232,236,236]);B.emis=40;B.box(F,c-w/2,c+w/2,31.55,33.25,.12,.2,'flrtb');B.emis=0;sign(B,F,c-.68,c+.68,31.68,33.14,.215,q(i),[62,72,80])}}
}
// entrance under the glass: stone, revolving doors, stone again, then the deep dark shop front below the stone wing
function groundFloor(){K.sel(at(66));const g=27,F=run(39.6,88,-1.6,g,31.8,.8),x=s=>F.loc(s);B.bake=true;smooth(.98);B.panel(F,0,x(58.6),g,30.6);B.panel(F,x(68.4),F.L,g,31.75);B.bake=false;
  if(!low)for(const y of[28.6]){K.m(MAT.PLAIN,[110,104,94]);B.box(F,x(51),x(58.6),y,y+.03,0,.004,'f');B.box(F,x(68.4),F.L,y,y+.03,0,.004,'f')}
  dark();B.box(F,0,x(58.6),30.6,31.75,-.2,-.05,'f');const n=low?8:16;for(let i=0;i<n;i++){const a=x(58.6)+(x(68.4)-x(58.6))*i/n,z=x(58.6)+(x(68.4)-x(58.6))*(i+1)/n;glass(B,F,a,z,g,30.1,-.5,2,(i*53)&255,[80,76,68]);glass(B,F,a,z,30.1,31.7,-.5,2,(i*29+7)&255,DK);K.m(MAT.PLAIN,[126,116,98]);B.box(F,a-.035,a+.035,g,30.1,-.5,-.38,'flr')}
  metal();B.box(F,x(58.6),x(68.4),30.05,30.25,-.5,-.2,'ftb');for(const s of[58.6,68.4])B.q(F,[x(s),g,-.5],[x(s),g,0],[x(s),31.7,0],[x(s),31.7,-.5],[s<65?1:-1,0,0],'s');
  for(let i=0;i<3;i++){const p=F.at(x(60.4+i*3.1),-.7);K.m(MAT.PLAIN,[70,72,72]);B.lathe(p[0],p[1],[[1.25,27.1],[1.25,30.05]],low?8:18,{a0:0})}
  // soffit
  dark();B.box(F,0,F.L,31.72,31.8,-.6,2,'b');ctx.glow?.push([...at(61),30.8,1.3],[...at(66),30.8,1.3],[...at(52),30.8,1]);
  // the big screen on the right-hand wall
  K.m(MAT.PLAIN,[22,24,26]);B.box(F,x(81.5),x(85.8),28.3,30.3,0,.12,'flrtb');K.m(MAT.PLAIN,[60,96,150]);B.emis=40;B.panel(F,x(81.8),x(85.5),28.5,30.1,.125);B.emis=0;
  // below the stone wing
  const G=run(87.5,105.9,-4.2,g,31.2,.9);B.bake=true;smooth(.8);B.panel(G,0,G.loc(89.5),g,31.2);B.bake=false;const m=low?4:8,a0=G.loc(89.5);for(let i=0;i<m;i++){const a=a0+(G.L-a0)*i/m,z=a0+(G.L-a0)*(i+1)/m;glass(B,G,a+.03,z-.03,g+.5,31,-.05,2,(i*71)&255,DK);dark();B.box(G,a-.03,a+.03,g,31.1,-.05,.05,'flr')}dark();B.box(G,0,G.L,31.1,31.25,-.3,4.4,'b');K.m(MAT.GRANITE,[120,116,108]);B.box(G,a0,G.L,g,28.05,-.1,1.1,'ft');
  {const p=at(88),q=run(87.9,88.1,-4.3).at(.1,0),r=run(87.9,88.1,-1.6).at(.1,0);smooth(.9);const w=K.bare([[r[0],r[1]],[q[0],q[1]]]);B.panel(w,0,w.L,g,31.75)}
  // return wall of the recess on the left and the squared pier on the right
  const P=run(103,109.6,0);smooth(.95);B.box(P,P.loc(103.5),P.loc(105.6),g,31.3,-4.2,-.1,'flr');B.box(P,P.loc(108.4),P.loc(109.6),g,32.6,-4,0,'flr')}
function canopy(F,a,b,y,D,n,o={}){const s0=Math.min(a,b),s1=Math.max(a,b);metal();for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n,w=.05;B.q(F,[s-w,y+.34,0],[s-w,y+.02,0],[s-w,y+.2,D],[s-w,y+.34,D],[-1,0,0],'s');B.q(F,[s+w,y+.02,0],[s+w,y+.34,0],[s+w,y+.34,D],[s+w,y+.2,D],[1,0,0],'s');B.q(F,[s-w,y+.02,0],[s+w,y+.02,0],[s+w,y+.2,D],[s-w,y+.2,D],[0,-1,.2],'t');B.q(F,[s-w,y+.2,D],[s+w,y+.2,D],[s+w,y+.34,D],[s-w,y+.34,D],[0,0,1]);if(i<n){K.m(MAT.PLAIN,[140,164,162]);B.box(F,s+w,s+(s1-s0)/n-w,y+.36,y+.38,.1,D+.35,'flrtb');const c=s+(s1-s0)/n*.5;K.m(MAT.PLAIN,[186,186,180]);if(!low||i%2){const p=F.at(c,D*.72);B.lathe(p[0],p[1],[[.0001,y-.28],[.15,y-.28],[.15,y+.1],[.06,y+.12],[.06,y+.36]],low?6:10);K.m(MAT.PLAIN,[255,238,205]);B.emis=150;B.lathe(p[0],p[1],[[.0001,y-.285],[.12,y-.285]],8);B.emis=0;if(i%3===1)ctx.glow?.push([p[0],p[1],y-.5,.7])}metal()}}}
// ---- the stone wing
const GR=[32.8,36.9,41,45.3,49.5];
function stoneWing(){K.sel(at(114));const a=95.4,F=run(a,SE,0,27,54.2,.8),x=s=>F.loc(s);
  const sq=[33.9,38.05,42.2].map(y=>({a:x(99.7),z:x(101.3),y0:y,y1:y+1.6})),bw=[[38,39.8],[42.2,44],[46.4,48.2]].map(([y0,y1])=>({a:x(105.8),z:x(109.2),y0,y1,k:1})),tall={a:x(105.8),z:x(109.2),y0:31.3,y1:36.55,k:2},nook={a:x(105.6),z:x(109.2),y0:50.6,y1:54.2,k:3};
  const sl1={a:x(115.6),z:x(122),y0:47.1,y1:47.75,k:4},sl2={a:x(116.45),z:x(121.5),y0:42.95,y1:44.55,k:5},rec={a:x(117.3),z:x(120.85),y0:47.75,y1:54.2,k:6},gr={a:x(118.05),z:x(120.25),y0:34.55,y1:40.4,k:7},sl=[[116,116.4],[117.05,117.45],[120.8,121.1],[121.5,121.8]].map(([p,q])=>({a:x(p),z:x(q),y0:34.5,y1:36.9,k:8}));
  // further round, towards Duchess Street: the same family of openings
  const bk=[[124.5,126.1],[128.5,130.1]].flatMap(([p,q])=>[38.05,42.2,46.4].map(y=>({a:x(p),z:x(q),y0:y,y1:y+1.6}))),gfw=[[112.5,114.6],[116,117.4],[122.4,124]].map(([p,q])=>({a:x(p),z:x(q),y0:28.3,y1:30.5,k:9}));
  const ops=[...sq,...bw,tall,nook,sl1,sl2,rec,gr,...sl,...bk,...gfw,{a:0,z:x(108.4),y0:26,y1:31.3},{a:0,z:x(103),y0:44.65,y1:55}];
  B.bake=true;smooth();K.wall(F,0,x(109.4),27,54.2,ops);K.wall(F,x(109.4),F.L,36.9,54.2,[...ops,{a:sl2.a,z:sl2.z,y0:36.9,y1:42.95}]);rough();K.wall(F,x(109.4),F.L,27,36.9,ops);K.wall(F,sl2.a,sl2.z,36.9,42.95,[gr],-.06);B.bake=false;
  // joints between the great panels
  const jt=(s0,s1,y)=>{K.m(MAT.PLAIN,[74,68,58]);B.box(F,s0,s1,y,y+.05,-.05,.006,'f')},jv=(s,y0,y1)=>{K.m(MAT.PLAIN,[74,68,58]);B.box(F,s-.022,s+.022,y0,y1,-.05,.006,'f')};
  for(const y of GR)for(const[s0,s1]of y<34?[[0,x(105.8)],[x(109.2),F.L]]:y<37?[[0,sl[0].a],[sl[0].z,sl[1].a],[sl[1].z,gr.a],[gr.z,F.L]]:y<42?[[0,sl2.a],[sl2.z,F.L]]:y<46?[[x(103),F.L]]:[[x(103),rec.a],[rec.z,F.L]])jt(s0,s1,y);
  if(!low){for(const s of[105.7,109.35])jv(x(s),s<107?31.3:36.9,54.2);jv(x(119.2),27,34.5);jv(x(119.2),44.6,47.1);jv(x(121),27,34.5);jv(x(123.3),27,54.1);jv(x(127),27,54.1)}
  // windows in deep dark linings
  for(const o of ops){if(o.k===undefined){if(o.y0<27||o.y1>53.9)continue;dark();K.reveal(F,o,0,.35);glass(B,F,o.a,o.z,o.y0,o.y1,-.35,0,(K.seed+=37)&255,DK);B.box(F,(o.a+o.z)/2-.03,(o.a+o.z)/2+.03,o.y0,o.y1,-.35,-.28,'f')}
    else if(o.k===1||o.k===2){dark();K.reveal(F,o,0,.6);glass(B,F,o.a,o.z,o.y0,o.y1,-.6,2,(K.seed+=37)&255,DK);// clear case thrust out through the opening
      const a=o.a+(o.k===1?.1:.15),z=o.z-(o.k===1?.75:.5),y0=o.y0+.12,y1=o.y1-.12,d=o.k===1?.95:.55,M=B.M;K.m(MAT.PLAIN,[92,112,120]);B.flag=13;B.M=B.mesh('clear');B.box(F,a,z,y0,y1,-.5,d,'flrtb');B.M=M;B.flag=0;dark();B.box(F,a,z,y0-.05,y0,-.5,d,'flrb');for(const s of[a,z])B.box(F,s-.02,s+.02,y0,y1,d-.03,d+.01,'flr');B.box(F,a,z,y1,y1+.03,d-.04,d+.01,'ftb');if(o.k===2&&!low)for(let i=0;i<14;i++)B.box(F,a+.4,z-.2,y1-.3-i*.12,y1-.25-i*.12,-.3,-.2,'fb')}
    else if(o.k===3){smooth(.9);K.reveal(F,o,0,1.1);B.panel(F,o.a,o.z,o.y0,o.y1,-1.1);dark();B.box(F,o.z-1.1,o.z,o.y0+.02,o.y0+1.15,-1.09,-1.05,'flrt');B.box(F,o.a,o.z,o.y0-.05,o.y0+.03,-1.1,.03,'ft')}
    else if(o.k===4||o.k===5){dark();K.reveal(F,o,0,.8);const n=8;for(let i=0;i<n;i++){const a=o.a+(o.z-o.a)*i/n,z=o.a+(o.z-o.a)*(i+1)/n;if(o.k===5&&(i<2||i>5)){smooth(.85);B.panel(F,a+.02,z-.02,o.y0+.1,o.y1,-.3)}else glass(B,F,a,z,o.y0,o.y1,-.75,2,(i*31+o.k*9)&255,DK)}dark();B.box(F,o.a-.02,o.z+.02,o.y0-.05,o.y0+.1,-.8,.05,'ft')}
    else if(o.k===6){smooth(.93);B.bake=true;K.wall(F,o.a,o.z,48.75,54.2,[{a:x(118.1),z:x(119.9),y0:49.9,y1:54.2}],-.55);B.bake=false;dark();B.box(F,o.a,o.z,47.1,48.75,-.9,-.5,'b');const n=5;for(let i=0;i<n;i++)glass(B,F,o.a+(o.z-o.a)*i/n,o.a+(o.z-o.a)*(i+1)/n,47.1,48.75,-.72,2,(i*41)&255,DK);dark();B.box(F,o.a,o.z,48.66,48.8,-.72,-.5,'fb');smooth(.8);for(const[s,n2]of[[o.a,1],[o.z,-1]])B.q(F,[s,47.75,-.55],[s,47.75,0],[s,54.2,0],[s,54.2,-.55],[n2,0,0],'s',[.6,.9,.9,.6]);jtr(F,o,x)}
    else if(o.k===7||o.k===8){dark();K.reveal(F,o,0,.45);const n=o.k===7?3:1,m=o.k===7?3:1;for(let i=0;i<n;i++)for(let j=0;j<m;j++)glass(B,F,o.a+(o.z-o.a)*i/n+.02,o.a+(o.z-o.a)*(i+1)/n-.02,o.y0+(o.y1-o.y0)*j/m,o.y0+(o.y1-o.y0)*(j+1)/m-.04,-.45,2,(i*57+j*13+o.a*7)&255,[30,74,66]);dark();if(o.k===7){for(const k of[1/3,2/3])B.box(F,o.a+(o.z-o.a)*k-.05,o.a+(o.z-o.a)*k+.05,o.y0,o.y1,-.45,-.3,'flr');B.box(F,o.a,o.z,38.7,38.85,-.45,-.3,'ftb');K.m(MAT.PLAIN,[38,98,84]);B.box(F,o.a,o.z,37.5,37.95,-.45,-.4,'f')}}
    else if(o.k===9){K.m(MAT.PLAIN,[64,128,116]);K.reveal(F,o,0,.3);glass(B,F,o.a,o.z,o.y0,o.y1,-.3,2,(K.seed+=37)&255,[64,128,116]);B.box(F,o.a,o.z,o.y0-.08,o.y0+.1,-.3,.06,'ftb');B.box(F,(o.a+o.z)/2-.05,(o.a+o.z)/2+.05,o.y0,o.y1,-.3,-.2,'flr')}}
  // step of the wall where the glass rides over it, and its dark slot beside the glass
  dark();B.box(F,0,x(103),44.65,44.8,-1,.05,'ft');const e=run(94.1,95.7,-.8);dark();B.panel(e,0,e.L,31,45);if(!low){metal();for(let y=32;y<45;y+=.8)B.box(e,.2,e.L-.2,y,y+.06,.3,.4,'ftb')}smooth(.9);B.q(F,[0,31.3,-.9],[0,31.3,0],[0,44.65,0],[0,44.65,-.9],[-1,0,0],'s');B.q(F,[x(103),44.7,-1],[x(103),44.7,0],[x(103),54.2,0],[x(103),54.2,-1],[-1,0,0],'s');
  // oversailing roof in two blades, parted at the glass bay
  for(const[p,q,t0,t1]of[[103,117.4,.9,1.5],[120.5,SE,1.5,.7]]){const n=Math.ceil((q-p)/1.2);for(let i=0;i<n;i++){const s=p+(q-p)*i/n,z=p+(q-p)*(i+1)/n,D=t=>t0+(t1-t0)*(t-p)/(q-p),A=F.loc(s),Z=F.loc(z);K.m(MAT.PLAIN,[92,90,84]);B.q(F,[A,54.25,-.2],[Z,54.25,-.2],[Z,55.15,D(z)],[A,55.15,D(s)],[0,-1,.4],'t',[.5,.5,.9,.9]);K.m(MAT.PLAIN,[150,142,128]);B.q(F,[A,55.15,D(s)],[Z,55.15,D(z)],[Z,55.55,D(z)],[A,55.55,D(s)],[0,0,1]);K.m(MAT.LEAD,[132,134,132]);B.q(F,[A,55.55,D(s)],[Z,55.55,D(z)],[Z,55.7,-3.5],[A,55.7,-3.5],[0,1,0],'t')}for(const[s,n2]of[[p,-1],[q,1]]){const A=F.loc(s),D=s===p?t0:t1;K.m(MAT.PLAIN,[120,114,104]);B.q(F,[A,54.25,-.2],[A,55.15,D],[A,55.55,D],[A,55.7,-3.5],[n2,0,0],'s')}}
  K.m(MAT.LEAD,[120,122,120]);return F}
function jtr(F,o,x){ // glass bay hung in the slot at the head of the wall
  const a=x(118.15),z=x(119.85),M=B.M;K.m(MAT.PLAIN,[120,150,160]);B.flag=13;B.M=B.mesh('clear');B.box(F,a,z,50,55.65,-.5,.75,'flrb');B.M=M;B.flag=0;dark();for(const s of[a,z,(a+z)/2-.16,(a+z)/2+.16])B.box(F,s-.025,s+.025,50,55.65,.7,.76,'flr');B.box(F,a,z,49.95,50.02,-.55,.76,'flrtb');B.box(F,a,z,55.6,55.66,.68,.76,'ftb');glass(B,F,a,z,50,54.1,-.5,2,77,DK);K.m(MAT.PLAIN,[150,160,164]);if(!low)for(let i=0;i<12;i++)B.box(F,a+.1,z-.1,52.2+i*.13,52.26+i*.13,.3,.42,'ftb')}
// ---- storey set back over the glass, and the glass brow in front of it
function crown(){K.sel(at(66));const F=run(47,91,-4.6,TOP-.2,62.9,1),n=low?16:34;B.bake=true;dark();B.panel(F,0,F.L,TOP-.2,62.9);B.bake=false;for(let i=0;i<n;i++){const a=F.L*i/n,z=F.L*(i+1)/n;glass(B,F,a+.04,z-.04,TOP,61.7,.05,2,(i*37)&255,DK);glass(B,F,a+.04,z-.04,61.75,62.8,.05,2,(i*67)&255,DK);dark();B.box(F,a-.04,a+.04,TOP,62.9,.04,.14,'flr')}
  metal();B.box(F,0,F.L,62.9,63.35,-.5,1.1,'ftb');for(let i=0;i<=n/2;i++){const a=F.L*i/(n/2);K.m(MAT.PLAIN,[212,214,210]);B.box(F,a-.1,a+.1,62.6,63.55,1.1,1.6,'flrtb');metal();B.box(F,a-.04,a+.04,63.35,63.55,.2,3.0,'flrtb')}
  K.m(MAT.PLAIN,[176,200,196]);const m=low?10:24;for(let i=0;i<m;i++){const a=F.L*i/m+.02,z=F.L*(i+1)/m-.02;B.q(F,[a,63.58,.6],[z,63.58,.6],[z,63.95,3.1],[a,63.95,3.1],[0,.98,-.1],'t')}return F}
// ---- roofs and the sides away from the piazza: pale panels and ranks of windows (simplified: no clear photographs)
const NW=[-1502.81,1041.75],NE=[-1428.14,1062.53],EAST=[at(SE),[-1407.66,974.54],[-1407.21,979.14],[-1410.11,989.13],[-1411.79,995.42],[-1413.61,1001.58],[-1415.1,1008.38],[-1417.9,1018.1],[-1415.82,1018.29],NE];
export const NS=[-1491.6,997.6];
function side(P,h0,h1,rows,o={}){for(let i=0;i<P.length-1;i++){const F=K.fr([P[i],P[i+1]],h0,h1,1.3),L=F.L,ops=[];if(L<.5)continue;K.sel(lerp(P[i],P[i+1],.5));const n=Math.floor((L-.8)/3.1);for(const y of rows)for(let k=0;k<n;k++){const c=L/2+(k-(n-1)/2)*3.1,w=o.w||1.7;if(y+1.9<h1&&y>=h0+.3)ops.push({a:c-w/2,z:c+w/2,y0:y,y1:y+(y<31?2.6:1.75)})}B.bake=true;smooth(.95);K.wall(F,0,L,h0,h1,low?[]:ops);B.bake=false;for(const q of ops){if(!low){dark();K.reveal(F,q,0,.25)}glass(B,F,q.a,q.z,q.y0,q.y1,low?.02:-.25,0,(K.seed+=37)&255,DK)}if(!low)for(let y=rows[0]-1;y<h1;y+=4.05)if(y>h0+1){K.m(MAT.PLAIN,[96,90,80]);B.box(F,0,L,y,y+.04,-.03,.004,'f')}smooth();B.box(F,0,L,h1-.02,h1+.25,-.35,.05,'ftb')}}
const LVR=[28.4,33.6,37.65,41.7,45.75,49.8,53.85,57.2];
function north(){ // range to Portland Place: a stone slab with glass cases pushed through it
  const A=NW,Z=NS,F=K.fr([A,Z],27,57.5,.9),L=F.L;K.sel(lerp(A,Z,.5));const ops=[],cs=[];for(let k=0;k<9;k++){const c=4+k*(L-8)/8;for(let r=0;r<6;r++){const y=33.2+r*4.05;(k%3===1?cs:ops).push({a:c-(k%3===1?1.4:.7),z:c+(k%3===1?1.4:.7),y0:y,y1:y+(k%3===1?2.5:1.7)})}}const gf=[];for(let k=0;k<8;k++){const c=3.5+k*(L-7)/7;gf.push({a:c-1.9,z:c+1.9,y0:28,y1:31.5})}
  B.bake=true;smooth();K.wall(F,0,L,27,57.5,low?[]:[...ops,...cs,...gf]);B.bake=false;for(const o of[...ops,...gf]){if(!low){dark();K.reveal(F,o,0,.35)}glass(B,F,o.a,o.z,o.y0,o.y1,low?.02:-.35,o.y0<32?2:0,(K.seed+=37)&255,DK)}
  for(const o of cs){if(!low){dark();K.reveal(F,o,0,.4)}glass(B,F,o.a,o.z,o.y0,o.y1,low?.02:-.4,2,(K.seed+=37)&255,DK);const M=B.M;K.m(MAT.PLAIN,[92,112,120]);B.flag=13;B.M=B.mesh('clear');B.box(F,o.a+.1,o.z-.1,o.y0+.1,o.y1-.1,-.3,.9,'flrtb');B.M=M;B.flag=0;dark();B.box(F,o.a+.1,o.z-.1,o.y0+.04,o.y0+.1,-.3,.9,'flrb');B.box(F,o.a+.1,o.z-.1,o.y1-.1,o.y1-.06,-.3,.9,'flrt')}
  if(!low)for(let r=0;r<7;r++){K.m(MAT.PLAIN,[90,84,74]);B.box(F,0,L,32.2+r*4.05,32.25+r*4.05,-.04,.005,'f')}smooth();B.box(F,0,L,57.5,57.8,-.5,.08,'ftb');
  side([NE,NW],27,57.5,LVR);side(EAST,27,57.5,LVR);
  // set-back upper floors: glass behind a rail
  const inn=(P,d)=>shift(P,-d),top=[NE,NW,NS],q=inn(top,3.5);for(let i=0;i<2;i++){const G=K.fr([q[i],q[i+1]],57.5,61.3,1.2),n=Math.round(G.L/2.2);B.bake=true;dark();B.panel(G,0,G.L,57.5,61.3);B.bake=false;for(let k=0;k<n;k++)glass(B,G,G.L*k/n+.05,G.L*(k+1)/n-.05,57.8,61,.04,2,(k*37+i*90)&255,DK);metal();B.box(G,0,G.L,61.2,61.5,-.5,.7,'ftb')}
  // closing walls towards the 1932 building
  smooth(.9);const c=(P,a,b)=>{const G=K.bare(P);B.panel(G,0,G.L,a,b)};c([NS,at(39.3)],27,57.5);c([q[2],at(39.3)],57,61.3);
  // flat roofs
  const wing=[];for(let s=39.3;s<=95.5;s+=1.5)wing.push(at(s));const C=F0=>F0.map(p=>p.slice(0,2));K.m(MAT.LEAD,[126,129,128]);{const fl=[...wing];for(let s=96.7;s<=SE;s+=1.2)fl.push(at(s));K.flat(C([...fl,...EAST,NW,NS]),55.42);smooth(.9);const I=K.bare([...EAST].reverse().map(p=>p.slice(0,2)));B.panel(I,0,I.L,55.4,57.75,-.35);K.m(MAT.LEAD,[126,129,128])}K.flat(C([...wing.map((p,i)=>p),[-1410.5,990],[-1414.3,1008],[-1417.9,1018.1],NE,NW,NS]),57.52);
  const hi=F_=>C(F_);{const S=[];for(let s=49;s<=90;s+=1.5){const p=at(s),u=at(s+.1),l=dist(p,u);S.push([p[0]-(u[1]-p[1])/l*5,p[1]+(u[0]-p[0])/l*5])}const R=[...S,[-1414,996],[-1419,1017],[-1431.5,1058],q[1],q[2],[-1462,991]];K.flat(R,62.9);const w95=at(95.5).slice(0,2),Se=S[S.length-1];K.flat(C([...wing,...[...S].reverse(),[-1462,991],q[2]]),TOP-.1);smooth(.95);for(const e of[[w95,Se],[Se,w95]]){const E=K.bare(e);B.panel(E,0,E.L,57.5,TOP)}const G=K.bare([S[S.length-1],[-1414,996],[-1419,1017],[-1431.5,1058]]);smooth(.95);B.panel(G,0,G.L,57.5,62.9)}
  {const S=[];for(let s=95.5;s<=SE;s+=1.2)S.push(at(s));S.push(at(SE));K.m(MAT.LEAD,[122,125,124]);K.flat([...S,...EAST.slice(1,4)],55.6)}
  // plant rooms on the stone wing
  smooth(.96);const d1=at(100.5),bx=(x,y,w,l,a,h0,h1)=>{const u=[cos(a),sin(a)],P=[[-w,-l],[w,-l],[w,l],[-w,l]].map(([i,j])=>[x+u[0]*i-u[1]*j,y+u[1]*i+u[0]*j]);K.block(P,h0,h1)};bx(-1418.5,972,3.6,6.5,.33,55.5,58.4);K.m(MAT.PLAIN,[96,120,124]);bx(-1424.6,972.5,2.0,4.5,.33,55.5,59.6);K.m(MAT.PLAIN,[120,124,124]);bx(-1440,1030,10,8,.28,62.8,65.2);bx(-1470,1024,8,9,.28,62.8,64.6)}
function eastBlock(){ // five-storey range to Hallam Street and Duchess Street
  const P=[[-1413.6,956.1],[-1384.97,964.56],[-1389.11,982.07],[-1384.3,983.35],[-1389.91,987.15],[-1387.61,995.08],[-1410.11,989.13]];side(P,27,46.6,[28.4,32.6,36.4,40.2,43.9],{w:1.5});K.m(MAT.LEAD,[120,123,122]);K.flat([...P,[-1407.4,979],[-1407.7,974.5],[-1410.5,962]],46.6);smooth(.95);const Q=shift([...P.slice(0,3)],-3);for(let i=0;i<2;i++){const G=K.bare([Q[i],Q[i+1]]);B.panel(G,0,G.L,46.6,49.2);const n=Math.round(G.L/2.5);for(let k=0;k<n;k++)glass(B,G,G.L*k/n+.3,G.L*(k+1)/n-.3,47.1,48.8,.03,0,(k*37)&255,DK)}K.m(MAT.LEAD,[120,123,122]);K.flat([Q[0],Q[1],Q[2],[-1405,986],[-1407.5,974.5]],49.2)}
// ---- "Breathing": a cone of glass standing on its point end, ringed with steel, lit from below at night
function breathing(){const x=-1417.6,y=961.8,y0=55.7,y1=64.9,r0=.5,r1=.85,n=low?12:28,N=7;K.sel([x,y]);const P=(t,h,o=0)=>{const k=(h-y0)/(y1-y0),r=r0+(r1-r0)*k+o;return[x-k*.35+r*cos(t),y-k*.35+r*sin(t),h]};
  const M=B.M;K.m(MAT.PLAIN,[190,214,220]);B.flag=13;B.emis=36;B.M=B.mesh('clear');for(let i=0;i<n;i++){const a=i*2*PI/n,b=(i+1)*2*PI/n;K.face([P(a,y0),P(b,y0),P(b,y1),P(a,y1)],[cos(a),sin(a),-.1])}B.emis=0;B.M=M;B.flag=0;
  for(let j=0;j<=N;j++){const h1=y0+(y1-y0)*j/N;K.m(MAT.PLAIN,[176,180,180]);B.emis=30;const m=low?10:n;for(let i=0;i<m;i++)K.rod(P(i*2*PI/m,h1,.02),P((i+1)*2*PI/m,h1,.02),.07,{tri:1});B.emis=0}
  if(!low)for(let i=0;i<8;i++)K.rod(P(i*PI/4,y0),P(i*PI/4,y1),.03,{tri:1});K.m(MAT.PLAIN,[140,144,144]);B.lathe(x,y,[[1.15,55.5],[1.15,55.7],[.0001,55.7]],low?8:20);K.m(MAT.PLAIN,[214,232,255]);B.emis=220;B.lathe(x,y,[[.55,55.72],[.0001,55.73]],10);B.emis=0;ctx.glow?.push([x,y,58,1.4],[x,y,63,1.2])}
export function modern(q){h=q;({ctx,K,B,low}=q);horseshoe();groundFloor();
  {const F=run(54,78,-.3);K.sel(at(64));canopy(F,0,F.L,30.75,2.3,low?6:11);const G=run(86,109.2,0);K.sel(at(101));canopy(G,0,G.L,31.25,2.6,low?6:11)}
  stoneWing();crown();north();eastBlock();breathing()}
