// The Ritz, Piccadilly (Mewes & Davis, 1904-6), survey building 25222.
// Levels are metres above the sea and were measured from five photographs whose cameras were solved together (see tools/ritz_measure.py).
import{MAT}from'./builder.js?v=bfe8897f';
import{kit,inset,claim,E}from'./lm_picc_kit.js?v=bfe8897f';
import{swag}from'./orders.js?v=bfe8897f';
import{urn}from'./facade.js?v=bfe8897f';
const NE=[-1298.21,-269.76],NW=[-1355.63,-312.74],SW=[-1341.02,-338.03],SE=[-1276.01,-306.78];
const OUT=[NE,NW,SW,[-1317.69,-323.28],[-1302.18,-313.45],[-1298.15,-319.93],[-1294.07,-317.5],SE];
export const NUM=[25222];
const STONE=[190,182,165],STONED=[176,168,150],GRAN=[126,125,121],SLATE=[72,77,71],COP=[112,156,134],COPD=[72,108,94],LEAD=[92,98,106],CREAM=[226,220,200],IRON=[26,30,38],BLUE=[30,36,84],GILT=Object.assign([196,150,70],{mt:.95}),DARK=[30,30,32],PAVE=[150,145,134];
// levels
const SP=22.4,STR=25.5,F1=[25.62,28.25],F2=[29.05,31.87],F3=[33.08,35.6],CO=36.1,F4=[36.95,39.45],PB=40.4,PT=41.9,F5=[41.15,43.25],LG=43.5,RF=44.05,RT=52,DF=-1.35,SL=.34,dr=h=>DF-(h-RF)*SL;
const LP=71.724,LW=29.205,LA=43.16,WE=27.2,AE=LA-12.9;
const PC=[];for(let g=-2;g<3;g++)for(let b=-1;b<2;b++)PC.push({c:35.862+g*14.18+b*4.34,w:1.5,g:g+2,b:b+1});
const WC=[[3.13,1.57],[8.37,2.22],[13.6,2.22],[18.83,2.22],[24.07,1.6]].map(([c,w],b)=>({c,w,b}));
const AC=[[LA-3.24,1.55],[LA-9.79,1.5]].map(([c,w],b)=>({c,w,b}));
const ARCD=5.6,PIER=.95;
const line=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l];return(s,d)=>[a[0]+t[0]*s+t[1]*d,a[1]+t[1]*s-t[0]*d]};
const P=line(NE,NW),W=line(NW,SW),A=line(SE,NE),R2=p=>p.map(v=>Math.round(v*100)/100);
// the covered walk along Piccadilly: open to walkers, inside the survey's outline
export const walk=[[NE,[-1351.65,-309.74],NW,[-1354.6,-314.42],[-1353.03,-316.93],P(LP-.7,-ARCD+.35),P(.7,-ARCD+.35),[-1296.07,-273.05]].map(R2)];
const inR_=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};export const open=(x,y)=>walk.some(r=>inR_(r,x,y));
export function plan(ctx){claim(ctx,NUM,'ritz',[OUT])}
export function build(ctx){
  const K=kit(ctx),{B,low,set,bake,fr,at,fine,mld,run,slab,op,wall,jamb,pane,arc,ring,disc,box,teeth,balustrade,balusters,iron,poly,post,lump}=K,GH=ctx.GH,glow=(p,h,k)=>ctx.glow.push([p[0],p[1],h,k]),q=(F,a,b,c,d,n,pl,ao)=>B.q(F,a,b,c,d,n,pl,ao);
  B.sel(...P(30,0),'hero');B.R=null;B.ao=1;B.flag=0;B.emis=0;
  const FP=fr(NE,NW,18,45,{res:.8}),FW=fr(NW,SW,17.5,45,{res:.8}),FA=fr(SE,NE,17.5,45,{res:.8});
  const st=()=>set(MAT.ASHLAR,STONE),gr=()=>set(MAT.GRANITE,GRAN);
  // ---- granite street storey -------------------------------------------------------------------------------------------
  const LV=[22.5,22.98,23.5,24.03,24.56],THK=[.62,.8,.75,.7,.65],gT=24.86;
  // rusticated stones round one arch between a and z; open joints are real grooves
  function stones(F,a,z,c,r,g,o={}){const sp=SP+(1.7-r),lo=[];for(let h=LV[0]-.5;h>g-.3;h-=.5)lo.unshift(h);const J=.022,D=.045;
    const ang=LV.map((h,i)=>Math.asin(Math.min(.95,Math.max(.02,(h-sp)*[.8,.78,.74,.7,.65][i]/r))));
    for(const sd of[-1,1]){const e=sd<0?a:z,X=u=>c+sd*u,sl=(p)=>slab(F,p.map(([u,h])=>[X(u),h]),0,D),E0=sd*(e-c);
      const row=(h0,h1)=>{if(E0-r>.04){const s0=Math.min(X(r),X(E0)),s1=Math.max(X(r),X(E0));box(F,s0+(sd>0?0:0),s1,h0+J,h1-J,0,D,'flrtb')}};
      if(!o.noLow){for(let i=0;i<lo.length;i++)row(lo[i],lo[i+1]??LV[0]);if(lo.length&&lo[0]>g)row(g-.3,lo[0])}
      const pt=(t)=>[Math.cos(t)*r,sp+Math.sin(t)*r],kx=[0,.24,.36,.38,.37];
      for(let i=0;i<5;i++){const t0=ang[i],t1=i<4?ang[i+1]:1.2,p0=pt(t0),p1=pt(t1),h0=LV[i],h1=i<4?LV[i+1]:gT,k0=p0[0]+kx[i],k1=i<4?p1[0]+kx[i+1]:p1[0]+.22,Q=[[E0,h0+J]];
        if(k0<E0)Q.push([k0,h0+J]);Q.push([p0[0],p0[1]+J]);const n=3;for(let j=1;j<=n;j++){const t=t0+(t1-t0)*j/n;Q.push(pt(t))}const L=Q[Q.length-1];L[1]-=J;if(k1<E0)Q.push([k1,h1-J]);Q.push([E0,h1-J]);sl(Q)}
      const p1=pt(1.2),p2=pt(1.43);sl([[p1[0]-.02,p1[1]+J],pt(1.315),[p2[0]+.02,p2[1]],[p2[0]+.06,gT-J],[p1[0]+.19,gT-J]])}
    // keystone and its bearded mask
    const y=sp+r;slab(F,[[c-.2,y-.06],[c+.2,y-.06],[c+.29,gT],[c-.29,gT]],0,.16);const m=F.at(c,.13);ctx.statues.push({k:'ritzmask',fig:1,x:m[0],y:m[1],h:y-.08,hd:Math.atan2(m[4],m[5])*57.2958,s:1,look:[[.34,.34,.33,1],[.42,.42,.41,.6],1,120]})}
  const plat=(F,a,z,g,ops,d=0)=>{for(const o of ops){}wall(F,a,z,g,gT+.1,ops,d)};
  const string=(F,a,z,o={})=>{gr();mld(F,a,z,[[0,gT],[.1,24.94],[.1,25.06],[.2,25.1],[.2,25.34],[.24,STR],[0,STR+.06]],o)};
  const arch=(c,r,g)=>op(c,2*r,g,SP+1.7,r),gP=17.9;
  gr();at(FP,30);bake(true,()=>{
    const OP=PC.map(b=>arch(b.c,1.7,gP));for(let i=0;i<OP.length;i+=3)wall(FP,i?OP[i].a-1.8:0,i<12?OP[i+2].z+1.9:LP,gP,gT+.1,OP.slice(i,i+3));
    for(const o of OP)jamb(FP,o,0,-PIER,{sill:0});
    const OW=[arch(WC[0].c+.05,1.94,17),arch(WC[1].c,1.94,19.2),arch(WC[2].c,1.94,19.2),arch(WC[3].c,1.94,19.2),arch(WC[4].c,1.94,19.2)];wall(FW,0,WE,17,gT+.1,OW);jamb(FW,OW[0],0,-PIER,{sill:0});
    for(const o of OW.slice(1))jamb(FW,o,0,-.5);
    const OA=[arch(AC[0].c-.05,1.9,17.5),arch(AC[1].c,1.9,19.1)];wall(FA,AE,LA,17,gT+.1,OA);jamb(FA,OA[0],0,-PIER,{sill:0});jamb(FA,OA[1],0,-.5)});
  {const o=arch(AC[1].c,1.9,19.1),c=AC[1].c;at(FA,c);pane(FA,{...o,y1:SP-.5,r:0},-.45,2,CREAM,{fw:3.8,fh:2.8});pane(FA,{...o,y0:SP-.5},-.45,3,CREAM,{fw:3.8,fh:2});blind(FA,c,1.86,SP,1.1);gr()}

  const mid=(i)=>i<0?0:i>=14?LP:(PC[i].c+PC[i+1].c)/2;
  if(!low){at(FP,30,'hero');PC.forEach((b,i)=>stones(FP,i?mid(i-1)+.0:0,i<14?mid(i):LP,b.c,1.7,GH(...P(b.c,.5))));
    stones(FW,0,5.9,WC[0].c+.05,1.94,18.3);for(let i=1;i<5;i++)stones(FW,(WC[i-1].c+WC[i].c)/2,i<4?(WC[i].c+WC[i+1].c)/2:WE,WC[i].c,1.94,19.2);
    stones(FA,(AC[0].c+AC[1].c)/2,LA,AC[0].c-.05,1.9,18.4);stones(FA,AE,(AC[0].c+AC[1].c)/2,AC[1].c,1.9,18.4)}
  else for(const[F,Cs]of[[FP,PC],[FW,WC.slice(0,1)],[FA,AC]])for(const b of Cs){const y=SP+1.7;slab(F,[[b.c-.2,y-.06],[b.c+.2,y-.06],[b.c+.29,gT],[b.c-.29,gT]],0,.16)}
  string(FP,0,LP,{m0:tanh(FP,FA,1),m1:tanh(FW,FP,1)});string(FW,0,LW,{m0:tanh(FW,FP,1)});string(FA,0,LA,{m1:tanh(FP,FA,1)});
  function tanh(G,F,k){const a=Math.atan2(F.tx*G.ty-F.ty*G.tx,F.tx*G.tx+F.ty*G.ty);return Math.tan(a/2)*k}
  const mNW=tanh(FW,FP,1),mNE=tanh(FP,FA,1);
  // ---- the covered walk ------------------------------------------------------------------------------------------------
  {const e0=.66,FI=fr(P(e0,-ARCD),P(LP+.6,-ARCD),18,25,{res:.9}),L=FI.L;at(FI,30);gr();B.ao=.62;const D0=PC.map(b=>op(b.c-e0,2.9,GH(...P(b.c,-4))+(b.g===2||b.g<1?0:.55),24.0,1.45));
    wall(FI,0,L,gP,24.75,D0);for(const[i,o]of D0.entries()){const g=PC[i].g,door=g===2||i===1;jamb(FI,o,0,-.35,{sill:door?0:1});const t={...o,y0:o.y1-1.45-.05};if(door){pane(FI,{...o,y1:t.y0-.12,r:0},-.3,g===2?5:5,[70,50,34],{fw:2.9,fh:2.6});set(MAT.PLAIN,[62,45,32]);box(FI,o.a,o.z,t.y0-.12,t.y0+.02,-.35,-.22);gr()}else pane(FI,{...o,y1:t.y0,r:0},-.3,g<2?2:1,g<2?[44,40,38]:CREAM,{fw:2.9,fh:2.9});pane(FI,{...o,y0:t.y0+(door?.02:0)},-.3,1,CREAM,{fw:2.9,fh:1.5})}
    // back of the street piers, their cross ribs and the ceiling
    const FB=fr(P(LP,-PIER),P(0,-PIER)),OB=PC.map(b=>arch(LP-b.c,1.7,gP));at(FP,30);gr();wall(FB,1,LP-1,gP,24.75,OB);
    set(MAT.STUCCO,[214,208,192]);poly([P(.1,-PIER),P(LP+.1,-PIER),P(LP+.64,-ARCD-.1),P(e0,-ARCD-.1)],24.75,-1,[],{ao:.5});
    for(let i=0;i<14;i++){const s=mid(i),w=i%3===2?.55:.3,F=fr(P(s+w,0),P(s+w,-ARCD)),G=fr(P(s-w,-ARCD),P(s-w,0)),c=(PIER+ARCD)/2,o=op(c,ARCD-PIER-.2,24,24.6,.5,{seg:1,n:low?4:8});for(const H of[F,G])wall(H,PIER,ARCD,24,24.76,[i>=0?{...o,a:H===F?o.a:ARCD-o.z,z:H===F?o.z:ARCD-o.a}:o]);jamb(F,o,0,-2*w,{sill:0})}
    B.ao=1;// York paving of the walk, and a lantern in every bay
    B.sel(...P(30,-3),'base');set(MAT.YORK,PAVE,1);const h=(x,y)=>GH(x,y)+.012,n=low?12:36;for(let i=0;i<n;i++){const a=LP*i/n,z=LP*(i+1)/n;poly([P(a+(i?0:.05),-.3),P(z,-.3),P(z+(i===n-1?.64:0),-ARCD),P(a+(i?0:e0),-ARCD)],h,1)}B.flag=0;
    for(const b of PC){if(b.b!==1)continue;const p=P(b.c,-3.2);B.sel(...p,'hi');set(MAT.PLAIN,IRON);B.lathe(...p,[[.02,23.3],[.02,24.7]],4);B.lathe(...p,[[0,22.5],[.14,22.62],[.2,23.1],[.22,23.14],[.1,23.3],[0,23.32]],6);B.emis=46;set(MAT.PLAIN,[250,226,170]);B.lathe(...p,[[.15,22.66],[.19,23.06]],6);B.emis=0;glow(p,22.9,.7)}
    // the two ends: lobby doors under the Arlington Street arch
  }
  // ---- Portland stone above --------------------------------------------------------------------------------------------
  const gly=(F,c,y1,n=2)=>{at(F,c);st();if(low){B.box(F,c-.19,c+.19,y1-.85,y1,0,.13,'f');return}B.box(F,c-.18,c+.18,y1-.9,y1,0,.12,'flrb');fine(F,c,()=>{st();for(let i=-1;i<2;i++)B.box(F,c+i*.13-.045,c+i*.13+.045,y1-.78,y1,.12,.16,'flrb');B.box(F,c-.19,c+.19,y1-.9,y1-.78,0,.16,'flrtb');for(let i=-1;i<2;i++)lump(F,c+i*.13,y1-.97,.05,.08,.05,.05)})};
  const course=(F,a,z,h0,h1,d=.05)=>{if(low)return;const n=Math.round((h1-h0)/.47),p=(h1-h0)/n,g=.025,b=.03;for(let i=0;i<n;i++){const y=h0+i*p+g,v=h0+(i+1)*p-g;q(F,[a+b,y+b,d],[z-b,y+b,d],[z-b,v-b,d],[a+b,v-b,d],[0,0,1]);q(F,[a,y,0],[z,y,0],[z-b,y+b,d],[a+b,y+b,d],[0,-.85,.5],'f',[.45,.45,.75,.75]);q(F,[a+b,v-b,d],[z-b,v-b,d],[z,v,0],[a,v,0],[0,.85,.5])}};
  // French casements: frame, transom, a centre meeting stile and, in the wide openings, two side lights
  function sash(F,o,d,tr=.68){pane(F,o,d,4,CREAM);const w=o.z-o.a,h=o.y1-o.y0,c=(o.a+o.z)/2,e=d+.05,y=o.y0+h*tr,f=low?'f':'f';set(MAT.PLAIN,CREAM);const V=(x,r)=>B.box(F,x-r,x+r,o.y0,o.y1-(o.r?o.r*Math.min(1,Math.abs(x-c)/(w/2)):0),d,e,f);V(o.a+.05,.05);V(o.z-.05,.05);V(c,.06);if(w>2){V(c-w*.27,.04);V(c+w*.27,.04)}B.box(F,o.a,o.z,y-.05,y+.05,d,e+.01,f);B.box(F,o.a,o.z,o.y0,o.y0+.09,d,e,f);if(o.r){const C=crvs(o);for(let i=0;i<C.length-1;i++)q(F,[C[i][0],C[i][1]-.1,e],[C[i+1][0],C[i+1][1]-.1,e],[C[i+1][0],C[i+1][1],e],[C[i][0],C[i][1],e],[0,0,1])}else B.box(F,o.a,o.z,o.y1-.08,o.y1,d,e,f);st()}
  function window4(F,b){const o=op(b.c,b.w,...F4);jamb(F,o,0,-.34);sash(F,o,-.3);iron(F,o.a,o.z,F4[0],.95,-.06,IRON);fine(F,b.c,()=>{set(MAT.PLAIN,GILT,12);ring(F,b.c,F4[0]+.5,.15,.185,-.04,-.02,10);st();for(const e of[-1,1])B.box(F,b.c+e*(b.w/2+.2)-.05,b.c+e*(b.w/2+.2)+.05,F4[0],F4[1]+.35,0,.05,'flr');B.box(F,b.c-b.w/2-.25,b.c+b.w/2+.25,F4[1]+.28,F4[1]+.36,0,.06,'flrtb');slab(F,[[b.c-.17,F4[1]-.04],[b.c+.17,F4[1]-.04],[b.c+.23,F4[1]+.62],[b.c-.23,F4[1]+.62]],0,.12)})}
  function bay(F,b,bal,shut){const{c,w}=b,f=w/2+.5,X0=c-f,X1=c+f,o1=op(c,w,...F1),o2=op(c,w,...F2),o3=op(c,w,F3[0],F3[1],.3,{seg:1,n:low?4:8}),dd=-.1;
    wall(F,X0,X1,26.0,35.9,[o1,o2,o3],dd);jamb(F,{a:X0,z:X1,y0:26,y1:35.9,r:0},0,dd);wall(F,X0,X1,STR,26.0,[o1],0);
    for(const o of[o1,o2,o3]){jamb(F,o,dd,dd-.32);sash(F,o,dd-.28)}
    st();balustrade(F,o1.a,o1.z,F1[0],.9,-.03,.2,[],.24);
    iron(F,o2.a,o2.z,F2[0],.98,dd+.04,IRON);if(!bal)iron(F,o3.a-.02,o3.z+.02,F3[0],.92,dd+.14,IRON);
    st();box(F,o2.a-.06,o2.z+.06,F2[0]-.17,F2[0],dd,.02,'flrtb');if(!bal)box(F,o3.a-.3,o3.z+.3,F3[0]-.2,F3[0],dd,.2,'flrtb');
    fine(F,c,()=>{st();for(const e of[-1,1]){const x=c+e*(f+.1);B.box(F,x-.07,x+.07,STR+.1,35.9,0,.07,'flr');const y=c+e*(w/2+.16);B.box(F,y-.06,y+.06,26.5,32.25,dd,-.02,'flr');if(!bal){B.box(F,c+e*(w/2)-.09,c+e*(w/2)+.09,F3[0]-.4,F3[0]-.2,dd,.14,'flrb');lump(F,c+e*(w/2),F3[0]-.46,.07,.07,.06,.0)}}
      B.box(F,c-w/2-.24,c+w/2+.24,32.14,32.28,dd,0,'flrtb');B.box(F,o1.a,o1.z,28.28,28.86,dd-.1,dd-.02,'fl'.slice(0,1));ring(F,c,28.57,.14,.2,dd-.02,dd+.03,10);for(const e of[-1,1])B.box(F,c+e*.5-.18,c+e*.5+.18,28.42,28.72,dd-.02,dd+.02,'flrtb');
      if(!bal)slab(F,[[c-.15,F2[1]-.06],[c+.15,F2[1]-.06],[c+.23,F3[0]-.2],[c-.23,F3[0]-.2]],dd,.12);
      // hood of the segment-headed window with its little keystone
      const H=crvs(o3);for(let i=0;i<H.length-1;i++){const[a,y]=H[i],[z,v]=H[i+1];q(F,[a,y+.02,dd+.07],[z,v+.02,dd+.07],[z,v+.2,dd+.07],[a,y+.2,dd+.07],[0,0,1]);q(F,[a,y+.2,dd],[z,v+.2,dd],[z,v+.2,dd+.07],[a,y+.2,dd+.07],[0,1,0],'t');q(F,[a,y+.02,dd],[z,v+.02,dd],[z,v+.02,dd+.07],[a,y+.02,dd+.07],[0,-1,0],'t')}
      set(MAT.PLAIN,GILT,12);ring(F,c,F2[0]+.5,.16,.2,dd+.06,dd+.08,12)});
    if(bal)balcony(F,b)}
  const crvs=o=>{const r=[],n=8;for(let i=0;i<=n;i++){const x=o.a+(o.z-o.a)*i/n;r.push([x,K.crv(o,x)])}return r};
  function balcony(F,b){const c=b.c,w=b.w/2+.95,y=32.9;at(F,c);st();mld(F,c-w,c+w,[[0,y-.36],[.5,y-.32],[.5,y-.22],[.82,y-.2],[.95,y-.05],[.95,y]],{m0:1,m1:1});for(const e of[-1,1]){const S=[[0,y-.36],[.5,y-.32],[.5,y-.22],[.82,y-.2],[.95,y-.05],[.95,y]];const A0=F.at(c+e*w,0);}
    bake(true,()=>box(F,c-w-.95,c+w+.95,y-.02,y,-.1,.95,'t'));
    iron(F,c-w-.5,c+w+.5,y,.92,.84,IRON);for(const e of[-1,1]){const s=c+e*(w+.5),p=F.at(s,0),p2=F.at(s,.84),G=fr(e<0?[p[0],p[1]]:[p2[0],p2[1]],e<0?[p2[0],p2[1]]:[p[0],p[1]]);iron(G,0,G.L,y,.92,0,IRON)}
    for(const e of[-1,1]){const s=c+e*(b.w/2+.27);st();const pr=[[.06,30.95],[.16,31.2],[.14,31.6],[.24,32.0],[.5,32.25],[.56,y-.34]];for(let i=0;i<pr.length-1;i++){const[d0,h0]=pr[i],[d1,h1]=pr[i+1],l=Math.hypot(d1-d0,h1-h0);q(F,[s-.15,h0,d0],[s+.15,h0,d0],[s+.15,h1,d1],[s-.15,h1,d1],[0,-(d1-d0)/l,(h1-h0)/l]);for(const k of[-1,1])q(F,[s+k*.15,h0,0],[s+k*.15,h0,d0],[s+k*.15,h1,d1],[s+k*.15,h1,0],[k,0,0],'s')}
      fine(F,s,()=>{st();lump(F,s,32.3,.17,.2,.2,.42);lump(F,s,31.1,.17,.17,.1,.06);for(let i=0;i<5;i++)lump(F,s,30.75-i*.42,.11,.2,.07,0)})}
    fine(F,c,()=>{st();swag(B,F,c-.55,32.35,.9,.28,.16,.1);swag(B,F,c+.55,32.35,.9,.28,.16,.1)})}
  // one whole front between a and z; strips = rusticated pilaster strips
  function front(F,a,z,Bs,strips,pairs,bals,panels,cm,blank=[]){st();at(F,(a+z)/2);B.bake=true;
    let x=a;for(const b of Bs){const f=b.w/2+.5;wall(F,x,b.c-f,STR,CO+.1);x=b.c+f}wall(F,x,z,STR,CO+.1);for(const b of Bs)wall(F,b.c-b.w/2-.5,b.c+b.w/2+.5,35.9,CO+.1);
    wall(F,a,z,CO+.6,PB+.1,Bs.map(b=>op(b.c,b.w,...F4)),0);B.bake=false;
    for(const b of Bs){at(F,b.c);bay(F,b,bals.includes(b));st();window4(F,b)}
    at(F,(a+z)/2);st();mld(F,a,z,[[0,STR+.06],[.09,STR+.1],[.09,25.95],[0,26.02]].map(p=>p),{m0:cm[0],m1:cm[1]});
    for(const[s,t]of strips){at(F,(s+t)/2);st();course(F,s,t,26.02,CO-.02);course(F,s,t,CO+.68,PB);gly(F,(s+t)/2,CO)}for(const c of pairs)gly(F,c,CO);
    for(const[s,t]of panels)fine(F,(s+t)/2,()=>{st();const y0=37.5,y1=39.9,e=.05;B.box(F,s,t,y1-e,y1,0,.03,'ftb');B.box(F,s,t,y0,y0+e,0,.03,'ftb');B.box(F,s,s+e,y0,y1,0,.03,'flr');B.box(F,t-e,t,y0,y1,0,.03,'flr')});
    // the great cornice, its blocks, and the string under the parapet
    at(F,(a+z)/2);st();bake(true,()=>mld(F,a,z,[[0,CO-.12],[.12,CO],[.12,CO+.1],[.72,CO+.14],[.72,CO+.3],[.95,CO+.52],[.95,CO+.62],[0,CO+.74]],{m0:cm[0],m1:cm[1]}));
    at(F,(a+z)/2,'hi');teeth(F,a+.1,z-.1,CO,CO+.14,.1,.66,.62,.34);at(F,(a+z)/2);
    mld(F,a,z,[[0,PB-.05],[.1,PB+.05],[.22,PB+.16],[.22,PB+.3],[0,PB+.36]],{m0:cm[0],m1:cm[1]});
    // parapet: solid, with balusters before each window
    {const y=PB+.3,D=-.02,N=Bs.map(b=>[b.c-b.w/2-.55,b.c+b.w/2+.55]);let x=a;for(const[s,t]of N){box(F,x,s,y,PT-.16,D-.32,D,'flr');balusters(F,s+.06,t-.06,y+.14,PT-.16,D-.16,.27);box(F,s,t,y,y+.14,D-.3,D,'ft');x=t}box(F,x,z,y,PT-.16,D-.32,D,'flr');mld(F,a,z,[[D,PT-.18],[.1,PT-.14],[.1,PT],[D-.42,PT+.03]],{m0:cm[0],m1:cm[1]})}
    // set-back storey and its coping
    const d=-.7,k=cm.map(m=>m);B.bake=true;wall(F,a-k[0]*d*1,z+k[1]*d,PB+.3,LG,Bs.filter(b=>!b.dorm).map(b=>op(b.c,b.w,...F5)),d);B.bake=false;for(const b of Bs){if(b.dorm)continue;const o=op(b.c,b.w,...F5);jamb(F,o,d,d-.3);sash(F,o,d-.26)}
    st();mld(F,a,z,[[d,LG-.2],[d+.1,LG-.1],[d+.3,LG-.06],[d+.42,LG+.05],[d+.42,LG+.16],[d,LG+.2]],{m0:cm[0],m1:cm[1]});set(MAT.LEAD,LEAD);mld(F,a,z,[[d+.2,LG+.18],[d+.16,RF],[d,RF+.02]],{m0:cm[0],m1:cm[1]});
  }
  const G5=PC.map(b=>({...b,dorm:b.b===1&&b.g%2===0})),W5=WC.map(b=>({...b,dorm:b.b===2})),hw=.74;
  const sP=[[0,1.3]];for(let g=0;g<4;g++){const c=35.862+(g-1.5)*14.18;sP.push([c-hw,c+hw])}sP.push([LP-1.3,LP]);
  const prP=[];for(let g=0;g<5;g++)for(const e of[-1,1]){const c=35.862+(g-2)*14.18+e*2.17;prP.push(c-.36,c+.36)}
  const pn=(L,w)=>L.slice(0,-1).map((b,i)=>[b.c+b.w/2+w,L[i+1].c-L[i+1].w/2-w]);
  front(FP,0,LP,G5,sP,prP,G5.filter(b=>b.dorm||0),PC.filter((b,i)=>b.b<2).map(b=>[b.c+1.45,b.c+2.89]),[mNE,mNW]);
  front(FW,0,WE,W5,[[0,1.25],[4.83,6.26],[20.8,22.25],[25.83,WE]],[10.1,11.05,16.1,17.05],[W5[2]],[[9.9,12.05],[15.15,17.3]],[mNW,E]);
  const A5=AC.map(b=>({...b})).sort((a,b)=>a.c-b.c);front(FA,AE,LA,A5,[[AE,AE+1.25],[LA-1.3,LA]],[LA-4.9,LA-5.65,LA-7.4,LA-8.1],[],[[LA-8.55,LA-4.5]],[E,mNE]);
  fine(FA,LA-6.5,()=>{st();const s=LA-8.35,t=LA-4.7;for(const[a,z,y,v]of[[s,t,26.6,26.72],[s,t,34.7,34.82]])B.box(FA,a,z,y,v,0,.05,'flrtb');for(const a of[s,t-.12])B.box(FA,a,a+.12,26.6,34.8,0,.05,'flr');B.box(FA,s+.4,t-.4,27.0,34.4,0,.03,'flrtb')});
  // the plain return at the south end of the park front, and its drainpipe
  {const F=FW;at(F,28);st();B.bake=true;wall(F,WE,27.65,17,PT,[],-.1);wall(F,27.65,LW,17,27.4,[],-.6);const G=fr(W(27.65,-.1),W(27.65,-15.4),17,44);wall(G,0,G.L,27.4,PT);B.bake=false;box(F,WE,27.68,PT-.16,PT,-.5,0,'flrt');set(MAT.PLAIN,[70,84,78]);at(F,27.5,'hi');B.lathe(...W(WE+.2,-.02),[[.06,18],[.06,43]],6)}
  // ---- mansards --------------------------------------------------------------------------------------------------------
  const IN=(RT-RF)*SL,sl=()=>set(MAT.SLATE,SLATE);
  // a roof block: foot outline (anticlockwise), which sides slope, which are copper-edged street sides
  function block(foot,slopes,street){const n=foot.length,top=inset(foot,slopes.map(s=>s?IN*s:.0)),F=[];B.bake=true;for(let i=0;i<n;i++){const a=foot[i],b=foot[(i+1)%n],c=top[i],e=top[(i+1)%n],G=fr(a,b,RF,RT,{res:1.1}),l=p=>(p[0]-a[0])*G.tx+(p[1]-a[1])*G.ty,g=p=>(p[0]-a[0])*G.nx+(p[1]-a[1])*G.ny,dp=g(c),L=Math.hypot(RT-RF,dp);F.push({F:G,l0:l(c),l1:l(e),dp});at(G,G.L/2);sl();q(G,[0,RF,0],[G.L,RF,0],[l(e),RT,g(e)],[l(c),RT,g(c)],[0,-dp/L,(RT-RF)/L],'f',[.85,.85,1,1])}
    set(MAT.LEAD,LEAD);at(F[0].F,1);poly(top,RT+.7,1);B.bake=false;
    // green copper crest: roll, flutes and fillets
    const pr=[[0,RT-.35],[.2,RT-.28],[.24,RT-.08],[.08,RT+.02],[.1,RT+.45],[.3,RT+.55],[.38,RT+.72],[.26,RT+.86],[0,RT+.88],[-.4,RT+.88],[-.4,RT+.7]];set(MAT.PLAIN,COP);const ord=top;run(ord,pr,{closed:1,skip:[...Array(n).keys()].filter(i=>!street.includes(i)),sel:'hero',tol:.09});
    for(const i of street){const a=top[i],b=top[(i+1)%n],G=fr(a,b);at(G,G.L/2,'hi');set(MAT.PLAIN,COPD);teeth(G,.3,G.L-.3,RT+.02,RT+.45,.08,.17,.3,.5);at(G,G.L/2)}
    return{foot,top,F}}
  // copper strip lying on slope i, from foot position s0 to head position s1 (either edge), w wide to the side e
  function strip(bl,i,s0,s1,w,e,k=1){const{F,dp}=bl.F[i],L=Math.hypot(RT-RF,dp),ny=-dp/L,nz=(RT-RF)/L,t=.13,Q=(s,f,o)=>[s,RF+(RT-.2-RF)*f+ny*o,dp*f*(RT-.2-RF)/(RT-RF)+nz*o];at(F,(s0+s1)/2);set(MAT.PLAIN,COP);
    const a0=Math.min(s0,s0+e*w),a1=Math.max(s0,s0+e*w),b0=Math.min(s1,s1+e*w),b1=Math.max(s1,s1+e*w);q(F,Q(a0,0,t),Q(a1,0,t),Q(b1,1,t),Q(b0,1,t),[0,ny,nz]);for(const[u,v,sg]of[[a0,b0,-1],[a1,b1,1]])q(F,Q(u,0,0),Q(u,0,t),Q(v,1,t),Q(v,1,0),[sg,0,0],'s',[.6,.9,.9,.6]);
    if(!low&&k){for(const f of[.12,.88]){const x0=a0+(a1-a0)*f,y0=b0+(b1-b0)*f,r=.075;for(let j=0;j<4;j++){const T=j*Math.PI/4,U=(j+1)*Math.PI/4,c=(u,T)=>[Math.cos(T)*r,Math.sin(T)*r],[p0,o0]=c(0,T),[p1,o1]=c(0,U),m=(T+U)/2;q(F,Q(x0+p0,0,t+o0),Q(x0+p1,0,t+o1),Q(y0+p1,1,t+o1),Q(y0+p0,1,t+o0),[Math.cos(m),ny*Math.sin(m),nz*Math.sin(m)])}}
      B.sel(...F.at((s0+s1)/2,0).slice(0,2),'hi');set(MAT.PLAIN,COPD);for(let j=1;j<9;j++){const f=j/9,x=(a0+a1)/2+((b0+b1)/2-(a0+a1)/2)*f,c=Q(x,f,t+.01),e2=Q(x,f+.006,t+.01);q(F,[c[0]-w*.38,c[1],c[2]],[c[0]+w*.38,c[1],c[2]],[e2[0]+w*.38,e2[1],e2[2]],[e2[0]-w*.38,e2[1],e2[2]],[0,ny,nz])}}}
  const lion=(x,y,hd)=>ctx.statues.push({k:'ritzlion',fig:1,x,y,h:RT-1.05,hd,s:1,look:[[.15,.34,.25,.4],[.26,.48,.37,.7],1,90]});
  const hdg=(nx,ny)=>Math.atan2(nx,ny)*57.2958;
  // a small window lying in the slope, with a moulded lead frame
  function light(bl,i,c,h0,h1,w){const{F,dp}=bl.F[i],f=h=>dp*(h-RF)/(RT-RF),L=Math.hypot(RT-RF,dp),ny=-dp/L,nz=(RT-RF)/L,V=(s,h,o)=>[s,h+ny*o,f(h)+nz*o];at(F,c);set(MAT.LEAD,[74,80,92]);const t=.16,m=.2;
    for(const[a,z,y,v]of[[c-w/2-m,c+w/2+m,h1,h1+m],[c-w/2-m,c+w/2+m,h0-m,h0],[c-w/2-m,c-w/2,h0,h1],[c+w/2,c+w/2+m,h0,h1]]){q(F,V(a,y,t),V(z,y,t),V(z,v,t),V(a,v,t),[0,ny,nz]);if(!low)for(const[p,r,n]of[[V(a,y,0),V(a,v,0),[-1,0,0]],[V(z,y,0),V(z,v,0),[1,0,0]]]){const A=p[0]===a||1;q(F,p,[p[0],p[1]+ny*t,p[2]+nz*t],[r[0],r[1]+ny*t,r[2]+nz*t],r,n,'s')}if(!low){q(F,V(a,v,0),V(z,v,0),V(z,v,t),V(a,v,t),[0,nz,-ny],'t');q(F,V(a,y,0),V(z,y,0),V(z,y,t),V(a,y,t),[0,-nz,ny],'t')}}
    const M0=B.M;B.M=B.mesh(B.kind==='hero'?'hglass':'glass');const cc=B.c,ff=B.flag,mm=B.m,ee=B.emis;B.m=Math.round(w*12);B.emis=Math.round((h1-h0)*12);B.p2=K.seed();B.flag=0;B.c=CREAM;const I=[V(c-w/2,h0,.05),V(c+w/2,h0,.05),V(c+w/2,h1,.05),V(c-w/2,h1,.05)].map((p,k)=>B.fv(F,...p,0,ny,nz,k===1||k===2?1:0,k>1?1:0,.9));B.tri(I[0],I[1],I[2]);B.tri(I[0],I[2],I[3]);B.M=M0;B.c=cc;B.flag=ff;B.m=mm;B.emis=ee;B.p2=0}
  // upright lower dormer behind the railing, crowned with a cartouche
  function dormer(bl,i,c,w=1.25){const{F,dp}=bl.F[i],f=h=>dp*(h-RF)/(RT-RF),d=f(44.5)+.28,y=46.25;at(F,c);set(MAT.PLAIN,[176,170,154]);const o=op(c,w,RF+.15,y-.15);wall(F,c-w/2-.22,c+w/2+.22,RF,y,[o],d);pane(F,o,d-.1,0,CREAM,{fw:1.5,fh:2});for(const e of[-1,1])q(F,[c+e*(w/2+.22),RF,f(RF)],[c+e*(w/2+.22),RF,d],[c+e*(w/2+.22),y,d],[c+e*(w/2+.22),y,f(y)],[e,0,0],'s');set(MAT.LEAD,[60,64,70]);box(F,c-w/2-.34,c+w/2+.34,y,y+.14,f(y)-.1,d+.14,'flrtb');fine(F,c,()=>{set(MAT.LEAD,[52,54,58]);lump(F,c,y+.45,.28,.3,.18,d-.12);lump(F,c-.42,y+.24,.25,.12,.12,d-.05);lump(F,c+.42,y+.24,.25,.12,.12,d-.05)})}
  const ix=(f,g,a,b)=>{const p=f(0,a),q0=f(1,a),r=g(0,b),s=g(1,b),u=[q0[0]-p[0],q0[1]-p[1]],v=[s[0]-r[0],s[1]-r[1]],k=((r[0]-p[0])*v[1]-(r[1]-p[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return[p[0]+u[0]*k,p[1]+u[1]*k]};
  const cNW=ix(P,W,DF,DF),cNE=ix(P,A,DF,DF),gE=35.862-7.09,gW=35.862+7.09,g1=35.862+21.27,g5=35.862-21.27,DEP=-15.2;
  // north-west block: the whole park front
  const B1=block([P(g1,DF),cNW,W(25.3,DF),W(25.3,-15.4)],[1,1,.55,1],[0,1]);
  {const sN=B1.F[1],c0=.0,Lp=B1.F[0].F.L,w0=p=>p+0;strip(B1,0,Lp,B1.F[0].l1,.62,-1);strip(B1,1,0,sN.l0,.62,1);const o=(s)=>s-((cNW[0]-NW[0])*FW.tx+(cNW[1]-NW[1])*FW.ty);strip(B1,1,o(6.2),o(8.05),.85,1);strip(B1,1,o(20.95),o(19.05),.85,-1);strip(B1,1,o(25.3),sN.l1,.7,-1);strip(B1,0,0,B1.F[0].l0,.7,1);
    for(const c of[4.55,9.85])light(B1,1,o(c),48.75,50.1,1.15);for(const c of[18.25,22.68])light(B1,1,o(c),48.75,50.1,1.15);light(B1,1,o(13.6),49.4,50.4,2.2);for(const c of[4.05,9.0,18.6,23.2])dormer(B1,1,o(c));
    const oP=s=>s-g1;for(const c of[60.0,67.3])light(B1,0,oP(c),48.75,50.1,1.15);light(B1,0,oP(64.22),49.9,50.8,1.9);for(const c of[59.6,67.9])dormer(B1,0,oP(c));
    const T=B1.top,D=(p,nx,ny,k=.34)=>[p[0]+nx*k,p[1]+ny*k],nx=FP.nx+FW.nx,ny=FP.ny+FW.ny,l=Math.hypot(nx,ny);lion(...D(T[1],nx/l,ny/l),hdg(nx,ny));lion(...D(T[0],FP.nx,FP.ny),hdg(FP.nx,FP.ny));lion(...D(T[2],FW.nx,FW.ny),hdg(FW.nx,FW.ny));
    const W0=(s)=>{const p=W(s,DF-IN);return p};for(const s of[8.5,18.6])lion(...D(W0(s),FW.nx,FW.ny),hdg(FW.nx,FW.ny))}
  const B3=block([P(gE,DF),P(gW,DF),P(gW,DEP),P(gE,DEP)],[1,1,1,1],[0,1,3]);
  const cIN=(()=>{const a=A(LA-10.9,0),b=A(LA-10.9,-1),p=P(g5,0),q0=P(g5,-1),u=[b[0]-a[0],b[1]-a[1]],v=[q0[0]-p[0],q0[1]-p[1]],k=((p[0]-a[0])*v[1]-(p[1]-a[1])*v[0])/(u[0]*v[1]-u[1]*v[0]);return[a[0]+u[0]*k,a[1]+u[1]*k]})();
  const B5=block([P(g5,DF),cIN,A(LA-10.9,DF),cNE],[1,1,1,1],[0,2,3]);
  // its street sides are the last two and the west flank
  for(const bl of[B3]){const L=bl.F[0].F.L;strip(bl,0,0,bl.F[0].l0,.75,1);strip(bl,0,L,bl.F[0].l1,.75,-1);strip(bl,1,0,bl.F[1].l0,.6,1);strip(bl,3,bl.F[3].F.L,bl.F[3].l1,.6,-1);for(const c of[L/2-4.1,L/2+4.1])light(bl,0,c,48.75,50.1,1.15),dormer(bl,0,c);light(bl,0,L/2,49.9,50.8,1.9);for(const k of[0,1])lion(bl.top[k][0]+FP.nx*.34,bl.top[k][1]+FP.ny*.34,hdg(FP.nx,FP.ny))}
  {const bl=B5,n=bl.F.length,iA=n-2,iP=n-1,LAs=bl.F[iA].F.L,LPs=bl.F[iP].F.L;strip(bl,iA,LAs,bl.F[iA].l1,.62,-1);strip(bl,iP,0,bl.F[iP].l0,.62,1);strip(bl,iA,0,bl.F[iA].l0,.7,1);strip(bl,iP,LPs,bl.F[iP].l1,.75,-1);strip(bl,0,0,bl.F[0].l0,.6,1);
    for(const c of[LPs-3.1,3.2])light(bl,iP,c,48.75,50.1,1.15);light(bl,iP,LPs-7.0,49.9,50.8,1.9);for(const c of[LPs-3,2.9])dormer(bl,iP,c);light(bl,iA,LAs/2,49.7,50.9,1.9);
    // two bull's-eye windows either side of the Arlington Street gable
    for(const c of[2.05,LAs-2.05]){const{F,dp}=bl.F[iA],f=h=>dp*(h-RF)/(RT-RF),y=46.1,d=f(45.4)+.1;at(F,c);set(MAT.LEAD,[60,60,60]);B.ao=1;ring(F,c,y,.5,.78,d-.5,d,low?8:14);const s=op(c,1.04,y-.5,y+.5,.5);set(MAT.PLAIN,CREAM);pane(F,{a:c-.48,z:c+.48,y0:y-.4,y1:y+.48,r:.44},d-.12,1,CREAM,{fw:1,fh:1})}
    const T=bl.top,j=n-1,nx=FP.nx+FA.nx,ny=FP.ny+FA.ny,l=Math.hypot(nx,ny);lion(T[j][0]+nx/l*.34,T[j][1]+ny/l*.34,hdg(nx,ny));lion(T[0][0]+FP.nx*.34,T[0][1]+FP.ny*.34,hdg(FP.nx,FP.ny));lion(T[j-1][0]+FA.nx*.34,T[j-1][1]+FA.ny*.34,hdg(FA.nx,FA.ny))}
  // the lower ranges between the pavilions, set back behind a lead walk
  for(const[a,z]of[[g5,gE],[gW,g1]]){const D0=-3.5,F=fr(P(a,D0),P(z,D0),RF,51.5,{res:1.1}),k=-.34*7.2,L=F.L;at(F,L/2);sl();bake(true,()=>{q(F,[0,RF,0],[L,RF,0],[L,RF+7.2,k],[0,RF+7.2,k],[0,.32,.947]);set(MAT.LEAD,LEAD);poly([P(a,D0+k),P(z,D0+k),P(z,DEP),P(a,DEP)],RF+7.3,1)});set(MAT.LEAD,LEAD);mld(F,0,L,[[k,RF+7.0],[k+.2,RF+7.1],[k+.2,RF+7.35],[k-.1,RF+7.4]]);
    const bl={F:[{F,l0:0,l1:L,dp:-.34*(RT-RF)}]};for(let i=-1;i<2;i++){light(bl,0,L/2+i*4,48.5,49.8,1.15);dormer(bl,0,L/2+i*4)}
    }
  // walks at the foot of the roofs and the long iron rail
  at(FP,30);set(MAT.LEAD,LEAD);bake(true,()=>{poly([P(0,-.5),P(LP,-.5),P(LP,-3.6),P(0,-3.6)],RF-.02,1);poly([W(0,-.5),W(WE,-.5),W(WE,-3.2),W(0,-3.2)],RF-.02,1);poly([A(AE,-.5),A(LA,-.5),A(LA,-3),A(AE,-3)],RF-.02,1)});
  const cut=(F,a,z,h,hole)=>{let x=a;for(const[s,t]of hole){if(s>x)iron(F,x,s,h,1.0,-.62,IRON);x=t}if(z>x)iron(F,x,z,h,1.0,-.62,IRON)};
  const DH=1.55;cut(FP,.5,LP-.4,RF,[0,2,4].map(g=>35.862+(g-2)*14.18).map(c=>[c-DH,c+DH]));cut(FW,.5,WE-.1,RF,[[13.6-1.9,13.6+1.9]]);cut(FA,AE,LA-.5,RF,[[LA-6.52-DH,LA-6.52+DH]]);
  // ---- the great stone dormers -------------------------------------------------------------------------------------------
  function gable(F,c,w,o={}){const y0=PB+.3,d=-.12,W0=w/2+.72,yc=46.72,ap=48.05,ht=F5;at(F,c);st();const A1=op(c,w,...F5),A2=op(c,w,RF+.3,46.55,.28,{seg:1,n:low?4:8});
    B.bake=true;wall(F,c-W0,c+W0,y0,yc+.1,[A1,A2],d);for(const e of[-1,1])q(F,[c+e*W0,y0,-3.2],[c+e*W0,y0,d],[c+e*W0,yc+.3,d],[c+e*W0,yc+.3,-3.2],[e,0,0],'s',[.6,1,1,.6]);B.bake=false;
    for(const p of[A1,A2]){if(p===A1&&o.blind){st();K.back(F,p,d-.1);jamb(F,p,d,d-.1);continue}jamb(F,p,d,d-.35);sash(F,p,d-.3);st()}iron(F,A2.a,A2.z,A2.y0,.95,d+.03,IRON);
    // flanking consoles, leaf drops and garland strips
    for(const e of[-1,1]){const s=c+e*(w/2+.5);st();const pr=[[d+.06,45.15],[d+.14,45.4],[d+.12,45.9],[d+.3,46.35],[d+.5,46.6],[d+.5,yc]];for(let i=0;i<pr.length-1;i++){const[d0,h0]=pr[i],[d1,h1]=pr[i+1],l=Math.hypot(d1-d0,h1-h0);q(F,[s-.2,h0,d0],[s+.2,h0,d0],[s+.2,h1,d1],[s-.2,h1,d1],[0,-(d1-d0)/l,(h1-h0)/l]);for(const k of[-1,1])q(F,[s+k*.2,h0,d],[s+k*.2,h0,d0],[s+k*.2,h1,d1],[s+k*.2,h1,d],[k,0,0],'s')}
      fine(F,s,()=>{st();lump(F,s,46.4,.22,.22,.2,d+.34);for(let i=0;i<4;i++)lump(F,s,45.0-i*.24,.14-.02*i,.14,.09,d+.02);for(let i=0;i<14;i++)lump(F,c+e*(w/2+.13),41.0+i*.38,.1,.17,.07,d)})}
    // broken pediment: level shoulders, raking top, shield between
    const X=W0+.42,pj=.62;const CP=[[d,yc],[d+.3,yc+.06],[d+.3,yc+.14],[d+pj,yc+.24],[d+pj,yc+.34]];bake(true,()=>{for(const e of[-1,1]){const a=e<0?c-W0:c+w/2-.1,z=e<0?c-w/2+.1:c+W0;mld(F,a,z,CP,{m0:e<0?1:E,m1:e<0?E:1});
      // roof side of the dormer behind
      const s=c+e*W0,G=e<0?fr(F.at(s,-3.4).slice(0,2),F.at(s,d).slice(0,2)):fr(F.at(s,d).slice(0,2),F.at(s,-3.4).slice(0,2));mld(G,0,G.L,CP.map(([a,b])=>[a-d,b]),{m0:e<0?E:1,m1:e<0?1:E});
      // raking cornice and roof plane
      const H=(u,k)=>[c+e*u,yc+.3+(ap-yc-.3)*(1-u/X)+k],nh=(ap-yc-.3)/X,l=Math.hypot(1,nh),n=[e*nh/l,1/l,0];for(const[d0,d1,k]of[[-3.4,d+pj,.16]]){q(F,[...H(X,k),d0],[...H(X,k),d1],[...H(0,k),d1],[...H(0,k),d0],n,'t');q(F,[...H(X,-.02),d1],[...H(0,-.02),d1],[...H(0,k),d1],[...H(X,k),d1],[0,0,1]);q(F,[...H(X,-.02),d],[...H(X,-.02),d1],[...H(0,-.02),d1],[...H(0,-.02),d],[-n[0],-n[1],0],'t',[.4,.6,.6,.4]);q(F,[...H(X,-.02),d+.3],[...H(0,-.02),d+.3],[...H(0,-.16),d+.3],[...H(X,-.16),d+.3],[0,0,1],'f',[.7,.7,.7,.7])}}
      slab(F,[[c-X+.3,yc+.34],[c+X-.3,yc+.34],[c,ap-.05]],d-.2,d+.02,{edge:false});wall(F,c-w/2,c+w/2,46.5,yc+.4,[],d-.02)});
    fine(F,c,()=>{st();lump(F,c,47.05,.5,.72,.28,d);arc(F,c,47.05,[[.5,d],[.5,d+.3],[.62,d+.36],[.7,d+.3],[.7,d]],14,0,2*Math.PI,1.3);lump(F,c-.75,46.95,.35,.16,.14,d+.05);lump(F,c+.75,46.95,.35,.16,.14,d+.05);lump(F,c,46.25,.2,.16,.12,d+.02)});
    if(o.urn){const p=F.at(c,d+.1);at(F,c);st();B.lathe(p[0],p[1],[[.34,ap-.1],[.34,ap+.16],[.2,ap+.26],[.18,ap+.36],[.36,ap+.6],[.48,ap+.95],[.44,ap+1.0],[.5,ap+1.06],[.48,ap+1.14],[.3,ap+1.26],[.14,ap+1.34],[.13,ap+1.44],[.17,ap+1.54],[.08,ap+1.68],[0,ap+1.72]],low?7:12)}}
  for(const g of[0,2,4])gable(FP,35.862+(g-2)*14.18,1.5,{urn:1});gable(FW,13.6,2.15);gable(FA,LA-6.52,1.5,{urn:1,blind:1});
  // ---- chimneys: long stacks set square to the front, arched caps ---------------------------------------------------------
  function stack(f,s,d,len,w,h0,top){const c=[f(s-w/2,d),f(s+w/2,d),f(s+w/2,d-len),f(s-w/2,d-len)],ec=top-.68;B.sel(...c[0],'hero');st();bake(true,()=>c.forEach((p,i)=>{const n=c[(i+1)%4],G=fr(p,n,h0,top,{res:1.2});mld(G,0,G.L,[[0,h0],[0,ec-1.55],[.1,ec-1.5],[.1,ec-1.38],[.02,ec-1.34],[.02,ec-.9],[.08,ec-.86],[.08,ec-.78],[.0,ec-.74],[.06,ec-.2],[.3,ec-.08],[.36,ec],[.36,ec+.08]],{m0:1,m1:1})}));
    // segmental barrel cap
    const X=w/2+.36,n=low?5:9,R=(X*X+.6*.6)/1.2,G=fr(c[0],c[1]),y=x=>ec+.08+Math.sqrt(R*R-x*x)-R+.6,d1=.36,d0=-len-.36;let V=[...Array(n+1).keys()].map(i=>-X+2*X*i/n);for(let i=0;i<n;i++){const a=V[i],b=V[i+1],m=(a+b)/2,l=Math.hypot(b-a,y(b)-y(a));q(G,[w/2+a,y(a),d1],[w/2+b,y(b),d1],[w/2+b,y(b),d0],[w/2+a,y(a),d0],[-(y(b)-y(a))/l,(b-a)/l,0],'t')}
    const S=V.map(x=>[w/2+x,y(x)]);slab(G,[...S,[w/2+X,ec+.08],[w/2-X,ec+.08]].filter((p,i,A)=>i<n+1||1).slice(1,-2).concat([[w/2+X,ec+.08],[w/2-X,ec+.08]]),0,d1-.06,{edge:false});const G2=fr(c[2],c[3]);slab(G2,S.slice(1,-1).concat([[w/2+X,ec+.08],[w/2-X,ec+.08]]),0,d1-.06,{edge:false});
    fine(G,w/2,()=>{for(const g of[G,G2])for(let i=0;i<n;i++){const a=V[i],b=V[i+1];st();q(g,[w/2+a,y(a)-.14,d1],[w/2+b,y(b)-.14,d1],[w/2+b,y(b),d1],[w/2+a,y(a),d1],[0,0,1])}for(let k=0;k<4;k++)teeth(fr(c[k],c[(k+1)%4]),.1,[w,len][k%2]-.1,ec-.7,ec-.2,.02,.08,.5,.4);set(MAT.PLAIN,[150,96,70]);for(let i=0;i<5;i++){const p=f(s,d-len*(i+.5)/5);B.lathe(...p,[[.14,ec+.5],[.13,ec+1.05],[.16,ec+1.08],[.1,ec+1.1]],6)}})}
  stack(W,10.05,-4.25,3.7,1.72,RT-.6,57.05);stack(W,20.3,-4.25,3.7,1.72,RT-.6,56.7);stack(W,27.5,-3.55,3.9,1.8,PB,56.85);stack(P,62.3,-4.4,4,1.72,RT-.6,56.85);stack(P,9.4,-4.4,4,1.72,RT-.6,56.85);
  for(const s of[19.0,27.6,44.1,52.7])stack(P,s,-4.0,4.2,1.9,RF,55.9);stack(P,37.6,-9.5,4,1.8,RT,57.3);
  {const s=A(LA-12.3,-3.4);stack(A,LA-12.1,-3.4,2.6,1.3,43,51.2)}
  // ---- body behind: backs of the ranges, light courts ------------------------------------------------------------------------
  {const gb=()=>set(MAT.BRICK,[170,163,146]);at(FP,40);bake(true,()=>{const seg=(a,b,h0,h1)=>{const G=fr(a,b,h0,h1,{res:1.5});at(G,G.L/2);gb();wall(G,0,G.L,h0,h1);if(!low&&G.L>6){const n=Math.floor(G.L/3.2);for(let i=0;i<n;i++)for(const y of[26.2,29.5,33,36.9,40.4,44.4,47.9]){if(y<h0||y+1.9>h1)continue;const s=G.L*(i+.5)/n;B.bake=false;pane(G,{a:s-.55,z:s+.55,y0:y,y1:y+1.8,r:0},.02,0,CREAM);B.bake=true}}};
      seg(W(25.3,-15.4),P(g1,DEP),17.5,RF);seg(P(g1,DEP),P(gW,DEP),17.5,RF+7.3);seg(P(gW,DEP),P(gE,DEP),17.5,RF);seg(P(gE,DEP),P(g5,DEP),17.5,RF+7.3);seg(P(g5,DEP),cIN,RF-.1,RF+7.3);seg(P(g5,DEP),A(AE,-13),27.4,RF);seg(W(WE,-.7),W(WE,-15.4),PT-1,RF);seg(W(WE,-15.4),W(25.3,-15.4),27.3,RF);seg(W(LW,-.6),W(LW,-15.4),17,27.4);const s=A(AE,0),t=A(AE,-13);seg(t,s,33,RF);seg(t,A(0,-13),27.4,43.6);
      set(MAT.LEAD,LEAD);poly([W(25,-.5),W(WE,-.5),W(WE,-15.4),W(25,-15.4)],RF-.03,1);poly([W(WE,-.1),W(27.65,-.1),W(27.65,-15.4),W(WE,-15.4)],PT-.05,1);poly([W(27.65,-.6),W(LW,-.6),W(LW,-15.4),W(27.65,-15.4)],27.4,1);poly([A(AE,-.5),A(LA-10.5,-.5),cIN,P(g5,DEP),A(AE,-13)],RF-.03,1);
      // low roofs over the winter garden and kitchens
      const q0=W(LW,-14.6),q1=P(g1,DEP+.8);poly([q0,[-1317.69,-323.28],[-1302.18,-313.45],[-1298.15,-319.93],[-1294.07,-317.5],A(8,-6),A(AE,-6),P(9,DEP+.8),q1],27.4,1);
      const S=[[-1317.69,-323.28],[-1302.18,-313.45],[-1298.15,-319.93],[-1294.07,-317.5],SE];seg(W(LW,-12),S[0],17,27.4);for(let i=0;i<4;i++)seg(S[i],S[i+1],17,i===3?36.8:27.4)})}
  // ---- Arlington Street: the entrance front south of the corner pavilion -------------------------------------------------------
  {const F=FA,X=x=>LA-x,C=18.7,S2=25.3,Ws=[C-4.1,C+4.1],end=LA,lo0=17.3;at(F,X(C));gr();const g=GH(...A(X(C),.6)),door=op(X(C),3.4,g+.9,SP+1.7,1.7),GW=[];for(const w of Ws){GW.push(op(X(w),1.5,g+1.7,g+3.55),op(X(w),1.5,g+4.15,g+5.4))}
    const far=[28.2,33.2,37.3,41.2],FAr=[op(X(28.2),3.6,g+.9,SP+1.65,1.8),...far.slice(1).map(w=>op(X(w),1.6,g+1.2,23.6))],All=[door,...GW,...FAr];B.bake=true;wall(F,0,AE,lo0,gT+.1,All);B.bake=false;
    for(const o of All){gr();jamb(F,o,0,-.4);if(o===door){set(MAT.PLAIN,[96,62,38]);box(F,o.a,o.z,SP-.5,SP-.36,-.45,-.3);pane(F,{...o,y1:SP-.5,r:0},-.36,5,[104,66,40],{fw:3.4,fh:2.8});pane(F,{...o,y0:SP-.36},-.36,1,[104,66,40],{fw:3.4,fh:2})}else pane(F,o,-.34,o.z-o.a>3?2:0,CREAM,{fw:1.5,fh:2})}
    if(!low){at(F,X(C),'hi');gr();for(const[a,z]of[[X(C)+1.9,X(Ws[0])-.85],[X(Ws[0])+.85,AE],[X(S2),X(Ws[1])-.85],[X(Ws[1])+.85,X(C)-1.9]])course(F,a,z,g-.1,gT,.045)}
    // upper floors
    st();const d=-.15,cw=[...[C-4.1,C,C+4.1].map(c=>({c:X(c),w:1.5})),...[28.2,33.2,37.3,41.2].map(c=>({c:X(c),w:1.5}))],ec=32.9;const ops=cw.flatMap(b=>[op(b.c,b.w,F1[0],F1[1]),op(b.c,b.w,29.05,31.75)]),op3=cw.map(b=>op(b.c,b.w,34.0,35.6));at(F,X(C));B.bake=true;wall(F,0,AE,STR,ec,ops,d);wall(F,0,AE,ec+.3,36.6,op3,d-.5);B.bake=false;
    for(const o of ops){st();jamb(F,o,d,d-.32);sash(F,o,d-.28);if(o.y0>29)iron(F,o.a,o.z,o.y0,.95,d-.02,IRON);else{st();balustrade(F,o.a,o.z,F1[0],.9,d-.03,.2,[],.24)}}for(const o of op3){st();jamb(F,o,d-.5,d-.8);sash(F,o,d-.76)}
    st();mld(F,0,AE,[[d,ec-.5],[d+.1,ec-.4],[d+.1,ec-.1],[d+.45,ec],[d+.55,ec+.2],[d+.55,ec+.3],[d-.5,ec+.36]]);balustrade(F,0,AE,ec+.34,.9,d-.05,.24,[[.4,.5],...cw.flatMap(b=>[[b.c-1.35,.28],[b.c+1.35,.28]]),[AE-.4,.5]].sort((a,b)=>a[0]-b[0]),.27);mld(F,0,AE,[[d-.5,36.3],[d-.3,36.45],[d-.1,36.6],[d-.1,36.72],[d-.6,36.78]]);balustrade(F,0,AE,36.74,.85,d-.35,.22,[[.4,.5],...cw.map(b=>[b.c-2,.5]),[AE-.4,.5]].sort((a,b)=>a[0]-b[0]),.27);
    at(F,X(C),'hi');for(const[a,z]of[[X(S2)-.0,X(S2)+.9],[0,1]])course(F,a,z,STR+.5,ec-.5,d+.05);fine(F,X(C),()=>{st();for(const b of cw)for(const e of[-1,1])B.box(F,b.c+e*1.0-.07,b.c+e*1.0+.07,STR+.1,32.2,d,d+.07,'flr')});
    // slate roof rising to the back
    const G=fr(A(0,-1),A(AE,-1),36.8,44,{res:1.2});at(G,10);sl();const r0=36.8,r1=43.6;bake(true,()=>{q(G,[0,r0,0],[G.L,r0,0],[G.L,r1,-5],[0,r1,-5],[0,.59,.8]);set(MAT.LEAD,LEAD);poly([A(0,-6),A(AE,-6),A(AE,-13),A(0,-13)],r1,1);const E0=fr(A(0,-13),A(0,0),36,44);set(MAT.BRICK,[170,163,146]);q(E0,[0,r0,0],[12,r0,0],[7,r1,0],[0,r1,0],[0,0,1])});for(const s of[6,14,22]){set(MAT.LEAD,LEAD);const V=(a,h,o=.08)=>[a,h+.6*o,-(h-r0)*.735+.8*o];q(G,V(s,38.6),V(s+3.4,38.6),V(s+3.4,41),V(s,41),[0,.59,.8])}
    // steps, planters, canopy
    at(F,X(C));set(MAT.PLAIN,[206,200,188]);for(let i=0;i<5;i++)box(F,X(C)-1.75-(i===0?.3:0),X(C)+1.75+(i===0?.3:0),lo0,g+.9-.18*(i)-.0,-.4,.3+.3*(i),'flrt');for(const e of[-1,1]){box(F,X(C)+e*2.35-.5,X(C)+e*2.35+.5,lo0,g+1.05,0,1.5,'flrt');box(F,X(C)+e*2.35-.42,X(C)+e*2.35+.42,g+1.05,g+1.4,.4,1.24,'flrt');set(MAT.GRASS,[46,78,40]);const p=F.at(X(C)+e*2.35,.82);B.lathe(p[0],p[1],[[.3,g+1.4],[.42,g+1.62],[.3,g+1.9],[0,g+2.0]],8);set(MAT.PLAIN,[206,200,188])}
    blind(F,X(C),1.74,SP,1.5);
    canopy(F,X(C),g)}
  // a round-headed blue blind over a door or shop window
  function blind(F,c,r,y,out){set(MAT.PLAIN,BLUE);const n=low?6:12,K2=low?2:4;for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1)/n,m=(a+b)/2,Z=(t,k)=>{const u=k*Math.PI/2;return[c+Math.cos(t)*r,y-.1+Math.sin(t)*r*Math.cos(u),.06+out*Math.sin(u)]};for(let k=0;k<K2;k++){const u=(k+.5)/K2*Math.PI/2;const N0=[Math.cos(m)*Math.cos(u)*Math.cos(u)*r*out,Math.sin(m)*Math.cos(u)*r*out,Math.sin(m)**2*Math.sin(u)*r*r],nl=Math.hypot(...N0)||1,V4=[Z(a,k/K2),Z(b,k/K2),Z(b,(k+1)/K2),Z(a,(k+1)/K2)];q(F,...V4,N0.map(v=>v/nl));if(!low)q(F,...V4,N0.map(v=>-v/nl))}}box(F,c-r,c+r,y-.2,y-.08,.1,out+.06,'flr');set(MAT.PLAIN,[190,160,96]);box(F,c-r,c+r,y-.34,y-.2,.1,out+.05,'flr')}
  function canopy(F,c,g){const a=6.2,b=2.5,y=25.15,N=low?10:28,pt=(t,k)=>[c+Math.cos(t)*a*k,0,Math.sin(t)*b*k];at(F,c);const V=i=>Math.PI*i/N;
    B.ao=1;set(MAT.PLAIN,[186,196,190]);for(let i=0;i<N;i++){const A0=pt(V(i),1.04),A1=pt(V(i+1),1.04);q(F,[c+Math.cos(V(i))*a,y+.75,.02],[c+Math.cos(V(i+1))*a,y+.75,.02],[A1[0],y+.28,A1[2]],[A0[0],y+.28,A0[2]],[0,.9,.4],'t');q(F,[c+Math.cos(V(i))*a,y+.72,.02],[c+Math.cos(V(i+1))*a,y+.72,.02],[A1[0],y+.25,A1[2]],[A0[0],y+.25,A0[2]],[0,-.9,-.3],'t')}
    for(let i=0;i<N;i++){const p=pt(V(i),.97),r=pt(V(i+1),.97),P0=F.at(p[0],p[2]),P1=F.at(r[0],r[2]),G=fr(P1.slice(0,2),P0.slice(0,2)),H=fr(P0.slice(0,2),P1.slice(0,2));set(MAT.PLAIN,BLUE);for(const g2 of[G,H])q(g2,[0,y,.05],[g2.L,y,.05],[g2.L,y+.26,.05],[0,y+.26,.05],[0,0,1]);if(!low&&i%4===2){set(MAT.PLAIN,GILT,12);q(G,[0,y-.02,.09],[.1,y-.02,.09],[.1,y+.28,.09],[0,y+.28,.09],[0,0,1])}}
    fine(F,c,()=>{set(MAT.PLAIN,GILT,12);for(let k=0;k<5;k++){const t0=Math.PI*(k+.5)/6+.0,t1=Math.PI*(k+1.5)/6,n=9;for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n,p=pt(t,1),u=i/n*2-1,h=y-.05-.75*(1-u*u),w=F.at(p[0],p[2]+.06);B.lathe(w[0],w[1],[[0,h-.1],[.1+.03*(i%2),h],[0,h+.1]],5)}}});
    for(const e of[-1,1]){const s=c+e*(a-.12);set(MAT.PLAIN,BLUE);at(F,s);box(F,s-.07,s+.07,g+2.2,y,0,.1,'flrb');const n=low?4:8;for(let i=0;i<n;i++){const t=i/n,u=(i+1)/n,A0=[.1+1.0*Math.pow(t,1.5),g+2.6+(y-g-2.6)*t],A1=[.1+1.0*Math.pow(u,1.5),g+2.6+(y-g-2.6)*u];for(const k of[-1,1])q(F,[s+k*.05,A0[1],A0[0]-.1],[s+k*.05,A0[1],A0[0]],[s+k*.05,A1[1],A1[0]],[s+k*.05,A1[1],A1[0]-.1],[k,0,0],'s');q(F,[s-.05,A0[1],A0[0]],[s+.05,A0[1],A0[0]],[s+.05,A1[1],A1[0]],[s-.05,A1[1],A1[0]],[0,0,1])}
      const L=F.at(c+e*(a-1.1),1.1);B.sel(L[0],L[1],'hi');set(MAT.PLAIN,IRON);B.lathe(L[0],L[1],[[.02,g+4.9],[.02,y]],4);set(MAT.PLAIN,GILT,12);B.lathe(L[0],L[1],[[.36,g+4.5],[.3,g+4.75],[.12,g+4.9],[0,g+5]],8);B.emis=44;set(MAT.PLAIN,[252,230,176]);B.lathe(L[0],L[1],[[.18,g+3.7],[.3,g+4.45]],6);B.emis=0;set(MAT.PLAIN,BLUE);B.lathe(L[0],L[1],[[0,g+3.5],[.2,g+3.68],[.34,g+4.5],[.4,g+4.52]],6,{a0:0,a1:.01});glow([L[0],L[1]],g+4.1,1.1)}}
  // ---- park side: balcony over the restaurant, striped awning, terrace -----------------------------------------------------------
  {const F=FW,a=5.2,z=21.6;at(F,13);st();bake(true,()=>{box(F,a,z,STR-.5,STR,0,1.0,'flrtb')});balustrade(F,a+.05,z-.05,STR,1.0,.96,.28,[[a+.35,.36],[11.0,.36],[16.2,.36],[z-.35,.36]],.27);for(const e of[a+.05,z-.35]){box(F,e,e+.3,STR,STR+.98,0,.7,'flt')}
    at(F,13,'hi');st();for(const s of[5.6,10.95,16.25,21.2]){box(F,s-.3,s+.3,23.6,STR-.5,0,.55,'flrb');fine(F,s,()=>{st();lump(F,s,24.3,.22,.3,.2,.5)})}
    // awning stripes
    at(F,13);const n=low?16:52,A0=6.3,A1=21.9,y0=24.75,y1=22.7,d0=.5,d1=4.3;for(let i=0;i<n;i++){const s=A0+(A1-A0)*i/n,t=A0+(A1-A0)*(i+1)/n;set(MAT.PLAIN,low?[176,184,178]:i%2?[232,234,228]:[92,112,106]);q(F,[s,y0,d0],[t,y0,d0],[t,y1,d1],[s,y1,d1],[0,.88,.47],'f',[1,1,1,1]);q(F,[s,y0-.03,d0],[t,y0-.03,d0],[t,y1-.03,d1],[s,y1-.03,d1],[0,-.88,-.47],'f',[.6,.6,.7,.7]);q(F,[s,y1-.3,d1],[t,y1-.3,d1],[t,y1,d1],[s,y1,d1],[0,0,1])}
    set(MAT.PLAIN,[60,70,66]);for(const s of[A0+.2,13.4,A1-.2])for(const k of[-1,1])q(F,[s+k*.03,y1-.1,d1-.1],[s+k*.03,y1,d1],[s+k*.03,y1+.12,d1-.1],[s+k*.03,24,.1],[k,0,0],'s');
    // restaurant windows behind it
    for(let i=1;i<5;i++){const o=arch(WC[i].c,1.94,19.2);pane(F,o,-.45,1,CREAM,{fw:3.9,fh:4.7})}gr();
    // the raised terrace over the basement, its wall and green railings with urns
    const T0=7.0,T=(s,d)=>F.at(s,d).slice(0,2),yT=19.15,D1=7.2;B.sel(...T(14,4),'base');set(MAT.YORK,PAVE);poly([T(6.4,0),T(6.4,D1),T(LW,D1),T(LW,0)],yT,1);B.sel(...T(14,4),'hero');gr();const w0=fr(T(6.4,0),T(6.4,D1),17,20.2),w1=fr(T(6.4,D1),T(LW,D1),16.5,20.2),w2=fr(T(LW,D1),T(LW,0),16.5,20.2);
    bake(true,()=>{for(const g of[w0,w1,w2])wall(g,0,g.L,16.2,yT+.05)});st();for(const g of[w0,w1])balustrade(g,0,g.L,yT,.95,.05,.25,[[.2,.3],[g.L/2,.3],[g.L-.2,.3]],.3);post(T(6.4,0),T(6.4,D1));post(T(6.4,D1),T(LW,D1))}
  // tall railings towards Piccadilly, from the corner pier out over the park wall
  {const U=[[-1355.64,-320.94],[-1359.36,-322.84],[-1362.1,-324.55],[-1364.66,-326.25],[-1366.76,-327.89]],a=W(6.3,.2);const L=[a,...U];for(let i=0;i<L.length-1;i++){const p=L[i],r=L[i+1],F=fr(p,r),g=GH(...p);B.sel(...p,'hero');set(MAT.PLAIN,[34,58,52]);for(const k of[0]){iron(F,0,F.L,g+.55,1.05,0,[30,56,50]);iron(F,0,F.L,g+1.6,1.0,0,[30,56,50])}gr();box(F,0,F.L,g-.4,g+.55,-.2,.2,'flrt');const H=fr(r,p);box(H,0,H.L,g-.4,g+.55,-.2,.2,'f');post(p,r)}
    for(const u of U){const g=GH(...u);B.sel(...u,'hero');set(MAT.PLAIN,[30,52,48]);const F=fr([u[0]-.18,u[1]],[u[0]+.18,u[1]]);B.lathe(...u,[[.2,g+.4],[.2,g+2.75],[.27,g+2.8],[.27,g+2.9],[.1,g+2.98]],low?5:8);B.lathe(...u,[[.1,22.05],[.16,22.1],[.1,22.2],[.3,22.55],[.34,22.85],[.24,22.95],[.27,23.0],[.12,23.14],[.1,23.2],[.05,23.28],[0,23.3]],low?6:10)}}
  // ---- lettering in electric bulbs -------------------------------------------------------------------------------------------
  const BM={T:['1111','0110','0110','0110','0110'],H:['101','101','111','101','101'],E:['111','100','110','100','111'],R:['110','101','110','101','101'],I:['1','1','1','1','1'],Z:['1111','0001','0010','0100','1111'],O:['111','101','101','101','111'],L:['100','100','100','100','111'],S:['111','100','111','001','111'],A:['010','101','111','101','101'],U:['101','101','101','101','111'],N:['101','111','111','111','101'],C:['111','100','100','100','111'],B:['110','101','110','101','110'],T2:0};
  const SH={T:[3.8,[[0,5],[3.8,5],[3.8,3.95],[2.45,3.95],[2.45,0],[1.35,0],[1.35,3.95],[0,3.95]],[[.5,4.5],[1.43,4.5],[2.37,4.5],[3.3,4.5],[1.9,3.5],[1.9,2.5],[1.9,1.5],[1.9,.5]]],H:[3.3,[[0,0],[0,5],[1.1,5],[1.1,3.05],[2.2,3.05],[2.2,5],[3.3,5],[3.3,0],[2.2,0],[2.2,1.95],[1.1,1.95],[1.1,0]],[0,1,2,3,4].flatMap(i=>[[.55,i+.5],[2.75,i+.5]]).concat([[1.65,2.5]])],E:[3,[[0,0],[0,5],[3,5],[3,3.95],[1.1,3.95],[1.1,3.05],[3,3.05],[3,1.95],[1.1,1.95],[1.1,1.05],[3,1.05],[3,0]],[0,1,2,3,4].map(i=>[.55,i+.5]).concat([.5,2.5,4.5].flatMap(y=>[[1.5,y],[2.5,y]]))],R:[3.8,[[0,0],[0,5],[2.3,5],[3.2,4.6],[3.6,3.7],[3.3,2.8],[2.8,2.3],[3.8,0],[2.6,0],[1.6,1.95],[1.15,1.95],[1.15,0]],[0,1,2,3,4].map(i=>[.57,i+.5]).concat([[1.55,4.5],[2.5,4.4],[3.05,3.5],[2.5,2.6],[1.55,2.5],[2.45,1.5],[3,.5]]),[[1.15,4.05],[2.1,4.05],[2.5,3.5],[2.1,3.0],[1.15,3.0]]],I:[1.1,[[0,0],[1.1,0],[1.1,5],[0,5]],[0,1,2,3,4].map(i=>[.55,i+.5])],Z:[3.8,[[0,0],[0,1],[2.2,3.95],[.1,3.95],[.1,5],[3.7,5],[3.7,4.1],[1.55,1.05],[3.8,1.05],[3.8,0]],[[.55,.5],[1.45,.5],[2.35,.5],[3.3,.5],[.6,4.5],[1.5,4.5],[2.4,4.5],[3.2,4.5],[2.7,3.5],[2,2.5],[1.3,1.5]]]};
  function letters(F,text,c,y,h,d){const u=h/5,L=[...text],tot=(L.reduce((a,k)=>a+SH[k][0],0)+(L.length-1)*.75)*u;let s=c-tot/2;at(F,c);for(const k of L){const[w,P0,Bb,H]=SH[k],T=p=>p.map(([a,b])=>[s+a*u,y+b*u]);set(MAT.PLAIN,[190,152,66]);slab(F,T(P0),d-.1,d,{holes:H?[T(H)]:[],edge:!low});B.emis=120;set(MAT.PLAIN,[255,208,124],6);for(const[a,b]of Bb){const X=s+a*u,Y=y+b*u,e=u*.2;q(F,[X-e,Y-e,d+.02],[X+e,Y-e,d+.02],[X+e,Y+e,d+.02],[X-e,Y+e,d+.02],[0,0,1])}B.emis=0;B.flag=0;s+=(w+.75)*u}}
  function bulbs(F,text,c,y,h,d){if([...text].every(k=>SH[k]))return letters(F,text,c,y,h,d);const u=h/5,L=[...text],W0=L.map(k=>BM[k][0].length),tot=(W0.reduce((a,b)=>a+b,0)+(L.length-1)*.9)*u;let s=c-tot/2;at(F,c,'hi');for(const[i,k]of L.entries()){for(let r=0;r<5;r++){const row=BM[k][r];for(let j=0;j<row.length;j++){if(row[j]!=='1')continue;const x=s+(j+.5)*u,v=y+h-(r+.5)*u,tl=k==='T'&&r>0?.0:0;set(MAT.PLAIN,[186,150,66]);if(!low)B.box(F,x-u*.5,x+u*.5,v-u*.5,v+u*.5,d-.06,d,'flrtb');else B.box(F,x-u*.5,x+u*.5,v-u*.5,v+u*.5,d-.06,d,'f');if(k==='T'&&r>0&&j===2)continue;const X=k==='T'&&r>0?x+u*.5:x,e=u*.24;B.emis=110;set(MAT.PLAIN,[255,206,120],6);q(F,[X-e,v-e,d+.02],[X+e,v-e,d+.02],[X+e,v+e,d+.02],[X-e,v+e,d+.02],[0,0,1]);B.emis=0;B.flag=0}}s+=(W0[i]+.9)*u}}
  function grille(F,c,r,sp){fine(F,c,()=>{set(MAT.PLAIN,[44,60,110]);for(const e of[-1,1]){for(const y of[sp+.3,sp+.78])arc(F,c+e*.95,y,[[.2,-.4],[.2,-.36],[.24,-.36]],8,0,5.2);arc(F,c+e*.5,sp+r-.28,[[.1,-.4],[.1,-.36],[.13,-.36]],7,0,5)}arc(F,c,sp,[[r-.06,-.4],[r-.06,-.34],[r,-.34]],14)});at(F,c);set(MAT.PLAIN,[40,54,100]);for(const y of[sp,sp+.62,sp+1.22]){const x=Math.sqrt(Math.max(.01,r*r-(y-sp)**2));box(F,c-x,c+x,y-.03,y+.03,-.42,-.36,'ftb')}}
  {const s=WC[0].c+.05;grille(FW,s,1.94,SP-.24);bulbs(FW,'THE',s,SP+.78,.5,-.28);bulbs(FW,'RITZ',s,SP+.12,.54,-.28);glow(FW.at(s,1),SP+.5,.9);const t=AC[0].c-.05;grille(FA,t,1.9,SP-.2);bulbs(FA,'THE',t,SP+.78,.5,-.28);bulbs(FA,'RITZ',t,SP+.12,.54,-.28);glow(FA.at(t,1),SP+.5,.9);
    const G=PC.filter(b=>b.g===2);['HOTEL','RESTAURANT','CLUB'].forEach((w,i)=>{const b=G[2-i];grille(FP,b.c,1.7,SP);bulbs(FP,'RITZ',b.c,SP+.78,.42,-.28);bulbs(FP,w,b.c,SP+.16,w.length>6?.3:.42,-.28);glow(FP.at(b.c,1),SP+.5,.8)})}
  // ---- house flags on slanting poles over the arcade ------------------------------------------------------------------------------
  [7.5,21.7,30,41.7,50,64.2].forEach((s,i)=>{const F=FP;at(F,s,'hi');const a=[s,25.7,.1],l=3.6,dir=[0,.72,.69],e=[s,a[1]+dir[1]*l,a[2]+dir[2]*l];set(MAT.PLAIN,[226,224,214]);for(const k of[0,1,2,3]){const t=k*Math.PI/2,r=.04,o=[Math.cos(t)*r,Math.sin(t)*r*.7,-Math.sin(t)*r*.7],u=t+Math.PI/2,o2=[Math.cos(u)*r,Math.sin(u)*r*.7,-Math.sin(u)*r*.7],m=t+Math.PI/4;q(F,a.map((v,j)=>v+o[j]),a.map((v,j)=>v+o2[j]),e.map((v,j)=>v+o2[j]),e.map((v,j)=>v+o[j]),[Math.cos(m),Math.sin(m)*.7,-Math.sin(m)*.7])}
    const n=low?2:6,fl=1.9;for(let j=0;j<n;j++){const t0=j/n,t1=(j+1)/n,Q=(t,v)=>{const b=[e[0],e[1]-dir[1]*fl*t,e[2]-dir[2]*fl*t];return[b[0]+.12*Math.sin(t*9+v*2+i)*v,b[1]-1.35*v,b[2]-.1*v]};set(MAT.PLAIN,BLUE);for(const g of[1,-1])q(F,Q(t0,0),Q(t1,0),Q(t1,1),Q(t0,1),[g,0,.05],'s')}});
  // walkers cannot pass the walls of the covered way, nor its piers
  post(P(.2,-ARCD),P(LP-.2,-ARCD));PC.forEach((b,i)=>{const s=b.c+1.72,t=i<14?PC[i+1].c-1.72:LP;post(P(s,-.1),P(t,-.1));post(P(s,-PIER),P(t,-PIER));post(P(s,-.1),P(s,-PIER));if(i<14)post(P(t,-.1),P(t,-PIER))});post(P(0,-.1),P(PC[0].c-1.72,-.1));post(P(PC[0].c-1.72,-.1),P(PC[0].c-1.72,-PIER));post(W(5.2,0),W(LW,0));post(W(5.2,0),W(5.2,-3));post(A(0,0),A(LA-5.3,0));post(A(LA-5.3,0),A(LA-5.3,-3));post(SW,[-1317.69,-323.28]);post(SE,[-1294.07,-317.5]);
  B.ao=1;B.flag=0;B.emis=0;B.bake=false;B.R=null
}
