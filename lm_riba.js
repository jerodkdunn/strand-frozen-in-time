// The Royal Institute of British Architects, 66 Portland Place (George Grey Wornum, 1932-34): a plain cube of Portland stone with a great bronze-framed window
// over the bronze doors, two free-standing pillars with carved figures, five carved figures along Weymouth Street; and Field Marshal Sir George White on his
// horse (John Tweed, 1922) in the middle of Portland Place. Both street fronts are measured from street photographs solved together with the surveyed outline.
// Plan: v runs east along Weymouth Street and e north along Portland Place, both from the corner between them; h is metres above sea level.
import{MAT,Frame}from'./builder.js?v=dd270d3e';
import{sign}from'./facade.js?v=dd270d3e';
import{kit,claim}from'./lm_picc_kit.js?v=dd270d3e';
const KEY='riba',ID=25863,C0=[-1560.6,1254.54],TS=[.9648,.2631],TW=[-.2645,.9644];
const P=(v,e)=>[C0[0]+TS[0]*v+TW[0]*e,C0[1]+TS[1]*v+TW[1]*e];
const loc=(x,y)=>{const a=x-C0[0],b=y-C0[1];return[a*TS[0]+b*TS[1],a*TW[0]+b*TW[1]]};
// levels
const FL=28.6,PL=28.92,ST0=32.2,ST1=32.68,BD=47.68,TOP=48.5,V1=41.35,E1=20.7,LN=32.7;
const ST=[194,186,171],SD=[180,172,156],BZ=[90,95,83],BK=[150,134,112],RF=[120,118,112];
const BAY=3.556,SX=i=>9.05+BAY*i;             // the nine bays along Weymouth Street
const WX=[3.14,6.93,10.72],MX=[15.96,29.4],CX=22.68; // along Portland Place, from the north end
const RE=.4,RS=12.62;                         // the three northern bays stand back by this much, as far as here
const GW=[-1572.25,1226.1];                  // the statue
const G0=27.72;                               // the pavement before the door
// ---- the terrace before the door: two raised slabs, three steps spreading between them
const inT=(v,e)=>{const d=-v,s=LN-e;if(d<0||d>2.75||s<12.9||s>35.3)return null;
  if(s>=25.5&&d<2.02){if(s>32.7){const q=Math.hypot(Math.max(0,s-33.3),Math.max(0,d-.02));if(s>33.3&&q>2)return null}return 28.34}
  if(s<19.4&&d<1.75)return 28.28;
  if(s<25.5){if(d<1.4)return FL;if(d<1.85)return 28.37;if(d<2.3)return 28.15}return null};
export function deck(x,y,raw){const[v,e]=loc(x,y);if(v<-9||v>3||e<-4||e>37)return null;const t=inT(v,e);return t}
export function plan(ctx){
  // the survey's ground sinks into the basements beside the walls: carry the pavement level through to them
  {const g=ctx.D.hc;for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const[v,e]=loc(g.x0+i*g.d,g.y0+j*g.d);if(v>-9&&v<50&&e>-9&&e<35){const o=j*g.nx+i;g.v[o]=Math.max(g.v[o],2772-Math.round(Math.max(0,v)*1.05))}const q=Math.hypot(g.x0+i*g.d-GW[0],g.y0+j*g.d-GW[1]);if(q<24&&g.v[j*g.nx+i]>2700)g.v[j*g.nx+i]+=Math.round(45*Math.min(1,(24-q)/13))}}
  claim(ctx,[ID],KEY,[[P(-2.6,-1.4),P(44.6,-1.4),P(44.6,7),P(41,20),P(35,32),P(-2.6,32.6)],[[GW[0]-3,GW[1]-3.5],[GW[0]+3,GW[1]-3.5],[GW[0]+3,GW[1]+3.5],[GW[0]-3,GW[1]+3.5]]])}
export function build(ctx){
  const K=kit(ctx),{B,low,set,bake,fr,at,fine,wall,jamb,box,poly,op}=K,GH=ctx.GH;B.ao=1;
  const st=(k=1,c=ST)=>set(MAT.ASHLAR,c.map(v=>v*k)),bz=(k=1)=>set(MAT.PLAIN,BZ.map(v=>v*k)),pl=(k=1,c=ST)=>set(MAT.STUCCO,c.map(v=>v*k));
  const W=fr(P(0,LN),P(0,0),27.4,TOP,{res:.7,k1:1}),S=fr(P(0,0),P(V1,0),27.2,TOP,{res:.7,k0:1,k1:1}),Lw=fr(P(V1,0),P(44.62,0),27.2,41.8,{res:.8});
  // ---- metal window in an opening: m = [mullion positions 0..1], v = thin bars, n = rows
  const q=(F,a,z,y0,y1,d)=>B.q(F,[a,y0,d],[z,y0,d],[z,y1,d],[a,y1,d],[0,0,1]);
  function win(F,o,d,D,g={}){const w=o.z-o.a,g0=d-D;st(.96);jamb(F,o,d,g0-.02);
    if(low){K.pane(F,o,g0,g.n?1:4,BZ);return}
    K.pane(F,o,g0,4,BZ);const k=B.kind;at(F,(o.a+o.z)/2,'hi');bz();const f=.055;
    for(const[a,z,b,t]of[[o.a,o.a+f,o.y0,o.y1],[o.z-f,o.z,o.y0,o.y1],[o.a,o.z,o.y0,o.y0+f],[o.a,o.z,o.y1-f*1.6,o.y1]])q(F,a,z,b,t,g0+.03);
    for(const m of g.m||[])B.box(F,o.a+m*w-.032,o.a+m*w+.032,o.y0,o.y1,g0,g0+.075,'flr');
    bz(.95);for(const m of g.v||[])q(F,o.a+m*w-.013,o.a+m*w+.013,o.y0,o.y1,g0+.022);
    for(let i=1;i<(g.n||1);i++){const y=o.y0+(o.y1-o.y0)*i/g.n,t=i===g.h?.028:.014;q(F,o.a,o.z,y-t,y+t,g0+.026)}B.kind=k;at(F,(o.a+o.z)/2,'hero')}
  // plain raised surround, a fillet at its outer edge; head = a small projecting head moulding
  function frame(F,a,z,y0,y1,t,d,o={}){st(1.02);const x=.03;const A=a-t,Z=z+t,Y=y1+(o.top??t);
    for(const[u,w]of[[A,a],[z,Z]])box(F,u,w,y0,Y,d,d+x,'flr');box(F,a,z,y1,Y,d,d+x,'fb');if(o.sill)box(F,A,Z,y0-t*.9,y0,d,d+x,'flrb');
    if(!low){st(.97);for(const[u,w]of[[A-.035,A],[Z,Z+.035]])box(F,u,w,y0-(o.sill?t*.9:0),Y,d,d+.055,'flr');
      if(o.hood)B.mould(F,A-.06,Z+.06,[[d,Y],[d+.05,Y],[d+.07,Y+.03],[d+.12,Y+.05],[d+.12,Y+.09],[d,Y+.11]],{m0:1e-9,m1:1e-9});else box(F,A-.035,Z+.035,Y,Y+.035,d,d+.055,'flrtb')}}
  const T4=[1/6,5/6],T4v=[1/3,.5,2/3],SM={m:[.2,.8],v:[.4,.6],n:3,h:2};
  // ---- ground storey: sunk-jointed blocks between the openings, flat arches over them
  function rustic(F,s0,s1,ops,d=0,sk=[]){const CH=(ST0-.06-PL)/7,X=.032,J=.026;st(low?1:.74);
    wall(F,s0,s1,PL,ST0,ops,d);
    if(low)return;const R=[];
    for(let r=0;r<7;r++){const y0=PL+r*CH,y1=y0+CH,cut=[...ops.filter(o=>o.y0<y1-.1&&o.y1>y0+.1).map(o=>[o.a,o.z]),...(r===6?ops.filter(o=>o.arch).map(o=>[o.a-.24,o.z+.24]):[]),...sk.filter(k=>k[2]<y1-.05&&k[3]>y0+.05)].sort((a,b)=>a[0]-b[0]);
      let s=s0;for(const c of[...cut,[s1,s1]]){if(c[0]-s>.12)R.push([s,c[0],y0,y1,r]);s=Math.max(s,c[1])}}
    for(const[a,z,y0,y1,r]of R){const w=z-a,n=w>1.5&&w<2.4?3:Math.max(1,Math.round(w/.86)),c=[a];
      if(n===3&&w<2.4){const e=r&1?.19:.36;c.push(a+w*e,z-w*e)}else for(let i=1;i<n;i++)c.push(a+w*(i+(r&1?.22:-.22))/n);c.push(z);
      for(let i=0;i<c.length-1;i++){const m=(c[i]+c[i+1])/2;at(F,m,'hi');st(.975+.05*((i*7+r*5+(a*3|0))%4)/3);const u=c[i]+J,v=c[i+1]-J;B.box(F,u,v,y0+J,y1-J,d,d+X,'flrtb')}}
    for(const o of ops)if(o.arch){const m=(o.a+o.z)/2,y0=PL+6*CH+.0,y1=ST0-.04,w=o.z-o.a;at(F,m,'hi');for(let i=0;i<5;i++){const e=(k,t)=>{const u=k/5-.5;return m+u*(w+t*.44)};st(1.0+.02*(i&1));const x=X+(i===2?.012:0),a=e(i,0)+J*.6,b=e(i+1,0)-J*.6,c=e(i+1,1)-J*.6,f=e(i,1)+J*.6;
      B.q(F,[a,y0,d+x],[b,y0,d+x],[c,y1,d+x],[f,y1,d+x],[0,0,1]);B.q(F,[a,y0,d],[a,y0,d+x],[f,y1,d+x],[f,y1,d],[-1,0,0],'s',[.6,.9,.9,.6]);B.q(F,[b,y0,d],[b,y0,d+x],[c,y1,d+x],[c,y1,d],[1,0,0],'s',[.6,.9,.9,.6]);B.q(F,[a,y0,d],[b,y0,d],[b,y0,d+x],[a,y0,d+x],[0,-1,0],'t',[.5,.5,.6,.6])}}}
  const plinth=(F,a,z,g,d=0)=>{st(.95);B.mould(F,a,z,[[d+.12,g],[d+.12,PL-.1],[d+.05,PL-.03],[d+.05,PL],[d,PL]])};
  const string=(F,a,z,d=0,o={})=>{st(1.01);B.mould(F,a,z,low?[[d,ST0],[d+.14,ST0+.1],[d+.14,ST1-.1],[d,ST1]]:[[d,ST0],[d+.05,ST0],[d+.06,ST0+.05],[d+.13,ST0+.08],[d+.14,ST0+.12],[d+.14,ST1-.14],[d+.1,ST1-.1],[d+.1,ST1-.03],[d,ST1]],o)};
  // the cornice: a fillet, a tall cove leaning out, a plain lip
  const crown=(F,a,z,d=0,o={})=>{st(1.0);if(!low)B.mould(F,a,z,[[d,BD-.05],[d+.035,BD-.03],[d+.035,BD+.03],[d,BD+.04]],o);
    B.mould(F,a,z,low?[[d,47.95],[d+.34,48.27],[d+.44,48.3],[d+.44,TOP],[d-.5,TOP]]:[[d,47.93],[d+.03,47.93],[d+.05,48.0],[d+.12,48.12],[d+.22,48.21],[d+.34,48.26],[d+.34,48.3],[d+.44,48.31],[d+.44,TOP-.03],[d+.41,TOP],[d-.5,TOP]],o)};
  // ================================================================ Portland Place
  {at(W,W.L/2);const up=[],gf=[],mk=(c,w,y0,y1,o)=>{const p=op(c,w,y0,y1,0,o);(y1<ST0+.1?gf:up).push(p);return p};
    const N=[],M=[];
    for(const c of WX){N.push(mk(c,1.28,45.4,46.62,{g:SM}),mk(c,1.28,42.2,43.78,{g:{m:[.25,.75],n:3,h:2}}),mk(c,1.38,38.87,40.84,{g:{m:[.25,.75],n:3,h:2}}),mk(c,1.38,35.2,37.45,{g:{m:[.25,.75],n:4,h:2}}),mk(c,1.7,ST1,34.72,{g:{m:[.25,.75],v:[.5],n:4,h:2}}));
      const door=c===WX[0];mk(c,1.57,door?FL+.15:29.14,31.62,{arch:1,wing:1,door,g:{m:[.25,.75],v:[.5],n:4,h:3}})}
    for(const c of MX){M.push(mk(c,1.28,45.4,46.62,{g:SM}),mk(c,1.48,38.85,40.72,{g:{m:[.25,.75],v:[.5],n:3,h:2}}),mk(c,1.8,ST1,37.45,{g:{m:T4,v:T4v,n:6,h:3}}));mk(c,1.54,29.14,31.53,{arch:1,g:{m:[.5],v:[1/6,1/3,2/3,5/6],n:5,h:4}})}
    const big=op(CX,4.05,ST1+.16,42.05),D=op(22.6,3.66,FL,31.95),slot=[op(19.52,.34,29.96,30.82),op(25.7,.34,29.96,30.82)];
    bake(true,()=>{st();wall(W,0,RS,ST0,BD+.3,up.filter(o=>o.z<RS),-RE);wall(W,RS,LN,ST0,BD+.3,[...M,big],0);
      B.q(W,[RS,PL-.3,-RE],[RS,PL-.3,0],[RS,TOP,0],[RS,TOP,-RE],[-1,0,0],'s')});
    bake(true,()=>{rustic(W,1.05,RS,gf.filter(o=>o.wing),-RE);rustic(W,RS,LN,[...gf.filter(o=>!o.wing),D,...slot],0,[[20.37,24.83,PL,ST0],[19.3,19.74,29.9,30.9],[25.48,25.92,29.9,30.9]]);st(.97);wall(W,0,1.05,G0-.6,ST0,[],-RE-.1);B.q(W,[1.05,G0,-RE-.1],[1.05,G0,-RE],[1.05,ST0,-RE],[1.05,ST0,-RE-.1],[-1,0,0],'s')});
    for(const[a,z]of[[1.05,WX[0]-.79],[WX[0]+.79,RS]])plinth(W,a,z,G0-.5,-RE);for(const[a,z]of[[RS,20.37],[24.83,LN]])plinth(W,a,z,G0-.5);
    string(W,1.05,RS,-RE);string(W,RS,20.5);string(W,24.85,LN);st(1.01);box(W,20.5,24.85,ST0,ST1,0,.14,'fltr');
    crown(W,0,RS,-RE);bake(true,()=>crown(W,RS,LN));
    // openings
    for(const o of[...up,...gf]){const d=o.a<RS?-RE:0;if(o.door){st(.95);jamb(W,o,d,d-.4);set(MAT.PLAIN,[74,46,38]);at(W,o.a+.5);q(W,o.a,o.z,o.y0,o.y1,d-.38);if(!low){at(W,o.a+.5,'hi');set(MAT.PLAIN,[58,36,30]);for(const g of[0,1])for(let i=0;i<3;i++)box(W,o.a+.12+g*.74,o.a+.68+g*.74,o.y0+.15+i*.92,o.y0+.95+i*.92,d-.38,d-.35,'flrtb')}at(W,16);continue}
      win(W,o,d,d?.18:.22,o.g)}
    for(const c of[...WX,...MX]){const d=c<RS?-RE:0;frame(W,c-.64,c+.64,45.4,46.62,.1,d,{sill:1});}
    for(const c of MX){frame(W,c-.74,c+.74,38.85,40.72,.15,0,{sill:1,hood:1});frame(W,c-.9,c+.9,ST1,37.45,.2,0,{hood:1})}
    for(const c of WX)frame(W,c-.85,c+.85,ST1,34.72,.18,-RE,{top:0});
    // the three small balconies
    for(const c of WX){const a=c-1.17,z=c+1.17,d=-RE,x=d+.72;st(.94);at(W,c);B.mould(W,a,z,[[d,34.83],[d+.5,34.95],[x-.02,34.98],[x,35.02],[x,35.17],[d,35.19]],{m0:1e-9,m1:1e-9});rail(W,a+.04,z-.04,35.18,1.0,d+.66,1,d,.155)}
    // ---- the great window
    {const o=big,dp=.62,g0=-dp;st(.96);at(W,CX);jamb(W,o,0,g0-.05);frame(W,o.a,o.z,ST1,o.y1,.62,0,{top:.6,hood:0});
      st(1.02);box(W,o.a-.05,o.z+.05,ST1,o.y0,-.1,.17,'flrt');
      for(const[y0,y1,n]of[[o.y0,38.02,7],[38.66,o.y1,5]]){K.pane(W,{...o,y0,y1},g0,low?1:4,BZ);if(low)continue;at(W,CX,'hi');for(let i=0;i<6;i++){const a=o.a+(i+.07)*.675,z=a+.58;bz(.92);for(const t of[1/3,2/3])q(W,a+(z-a)*t-.014,a+(z-a)*t+.014,y0,y1,g0+.022);for(let j=0;j<=n;j++){const y=y0+(y1-y0)*j/n,h=j%n?.016:.06;q(W,a,z,Math.max(y0,y-h),Math.min(y1,y+h),g0+.03)}}at(W,CX)}
      bz(1.06);q(W,o.a,o.z,38.0,38.68,g0+.05);bz();for(let i=0;i<=6;i++){const s=o.a+i*.675,w=i%6?.05:.06;B.box(W,Math.max(o.a,s-w),Math.min(o.z,s+w),o.y0,o.y1,g0,g0+.15,low?'f':'flr')}
      if(!low){at(W,CX,'hi');bz(.9);for(const y of[38.0,38.66])box(W,o.a,o.z,y-.03,y+.03,g0,g0+.08,'ftb')}
      // iron rail with the Institute's letters worked into it
      at(W,CX,'hi');bz(.8);const y=o.y0,r=y+.72;B.box(W,o.a+.02,o.z-.02,r-.025,r+.02,-.05,-.01,'ftb');B.box(W,o.a+.02,o.z-.02,y+.05,y+.08,-.05,-.01,'ftb');if(!low)for(let i=0;i<=26;i++){const s=o.a+.04+i*(4.05-.08)/26;if(Math.abs(s-CX)>1.05||i%26===0)B.box(W,s-.012,s+.012,y,r,-.045,-.02,'flr')}
      const t=ctx.txt('RIBA','serif');sign(B,W,CX-.95,CX+.95,y+.07,r-.02,-.03,t,BZ.map(v=>v*.75));at(W,CX)}
    // ---- the doorway and the bronze doors
    {const o=D;st(1.02);at(W,CX);bake(true,()=>{for(const[u,z]of[[20.4,o.a],[o.z,24.8]])box(W,u,z,FL,ST0,0,.07,'flr');box(W,o.a,o.z,o.y1,ST0,0,.07,'fb')});if(!low){at(W,CX,'hi');for(const[u,z]of[[20.34,20.42],[24.78,24.86]])box(W,u,z,FL,ST0-.0,.0,.12,'flr');st(1.0);B.mould(W,20.3,24.9,[[.07,ST0-.1],[.14,ST0-.08],[.16,ST0-.02],[.16,ST0]],{m0:1e-9,m1:1e-9});at(W,CX)}
      const dp=.62,m=(o.a+o.z)/2;st(.9);jamb(W,o,.07,-1.97,{sill:0});
      // inner porch: dark walls, a glazed screen; the north leaf shut, the south leaf folded back
      set(MAT.PLAIN,[30,30,28]);q(W,o.a,o.z,FL,o.y1,-1.95);K.pane(W,{a:m,z:o.z-.15,y0:FL+.05,y1:31.2,r:0},-1.88,3,[150,124,66]);
      set(MAT.PLAIN,[52,62,52]);B.box(W,o.a,m-.01,FL+.03,o.y1,-dp-.07,-dp+.01,'flr');B.q(W,[o.z-.07,FL+.03,-dp],[o.z-.07,FL+.03,-dp-1.25],[o.z-.07,o.y1,-dp-1.25],[o.z-.07,o.y1,-dp],[-1,0,0],'s',[.8,.5,.5,.7]);
      set(MAT.YORK,[176,168,150]);poly([W.at(o.a,-1.95),W.at(o.z,-1.95),W.at(o.z,.1),W.at(o.a,.1)].map(p=>p.slice(0,2)),FL+.02)}
    for(const o of slot){st(.88);jamb(W,o,0,-.16);K.back(W,o,-.16,.6)}
    const t=ctx.txt('ROYAL INSTITUTE OF BRITISH ARCHITECTS','serif');at(W,CX,'hi');sign(B,W,19.72,25.7,32.37,32.58,.146,t,[128,118,100]);for(const a of[19.83,25.16])sign(B,W,a,a+.37,30.28,30.62,.036,ctx.txt('66','serif'),[128,118,100]);at(W,CX)}
  // ---- railing: uprights with a small knop, a flat top rail; short = with returns to the wall
  function rail(F,a,z,y,ht,d,ret,dw,p=.2){const c=BZ.map(v=>v*1.12);set(MAT.PLAIN,c);const G=[F];const m=(a+z)/2;at(F,m,'hi');
    const seg=(E,s0,s1)=>{B.box(E,s0,s1,y+ht-.045,y+ht,-.02,.02,'ft');B.q(E,[s0,y+ht-.045,-.02],[s1,y+ht-.045,-.02],[s1,y+ht,-.02],[s0,y+ht,-.02],[0,0,-1]);B.box(E,s0,s1,y+.04,y+.075,-.015,.015,'f');
      const n=Math.max(1,Math.round((s1-s0)/(low?p*2.5:p)));for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n,big=!low&&i%2===0,w=low?.016:big?.014:.009;for(const e of[1,-1])B.q(E,[s-w,y,e*.008],[s+w,y,e*.008],[s+w,y+ht+(big?.06:0),e*.008],[s-w,y+ht+(big?.06:0),e*.008],[0,0,e]);if(!low){for(const e of[1,-1])B.q(E,[s,y,-w*e],[s,y,w*e],[s,y+ht,w*e],[s,y+ht,-w*e],[e,0,0],'s');if(big&&ht>.8)for(const e of[1,-1])B.q(E,[s-.026,y+.3,e*.02],[s+.026,y+.3,e*.02],[s+.026,y+.38,e*.02],[s-.026,y+.38,e*.02],[0,0,e])}}};
    const q0=F.at(a,d).slice(0,2),q1=F.at(z,d).slice(0,2),mk=(p,r)=>{const E=new Frame([p,r]);E.R=null;return E};const E=mk(q0,q1);seg(E,0,E.L);if(ret)for(const s of[a,z]){const E2=mk(F.at(s,dw).slice(0,2),F.at(s,d).slice(0,2));const o=p;seg(E2,.02,E2.L)}at(F,m)}
  // ================================================================ Weymouth Street
  {at(S,20);const up=[],gf=[];const X0=3.83;
    for(const c of[X0,...[0,1,2,3,4,5,6,7,8].map(SX)]){const f=c===X0;up.push(op(c,1.28,45.4,46.62,0,{g:SM}),op(c,f?1.8:1.82,ST1+.0,37.4,0,{g:{m:T4,v:T4v,n:6,h:3}}));if(!f)up.push(op(c,1.49,38.25,40.68,0,{g:{m:[.14,.86],v:[.28,.42,.58,.72],n:3,h:2}}));
      const door=c===SX(8);gf.push(op(c,1.5,door?28.3:28.92,31.5,0,{arch:1,g:{m:[1/6,5/6],v:[1/3,.5,2/3],n:5,h:3}}))}
    bake(true,()=>{st();wall(S,0,V1,ST0,BD+.3,up)});bake(true,()=>rustic(S,0,V1,gf));
    {let s=0;const dr=[SX(8)-.75,SX(8)+.75];plinth(S,0,dr[0],27.0);plinth(S,dr[1],V1,27.0)}
    string(S,0,V1);bake(true,()=>crown(S,0,V1));
    for(const o of[...up,...gf])win(S,o,0,.24,o.g);
    for(const c of[X0,...[0,1,2,3,4,5,6,7,8].map(SX)]){at(S,c);frame(S,c-.64,c+.64,45.4,46.62,.1,0,{sill:1});frame(S,c-.905,c+.905,ST1,37.4,.19,0,c===X0?{hood:1}:{});if(c!==X0)frame(S,c-.745,c+.745,38.2,40.68,.15,0,{hood:1})}
    // the long balcony
    const a=6.98,z=39.56;at(S,14);st(.97);bake(true,()=>{for(const[u,w]of[[a,23.3],[23.3,z]]){at(S,(u+w)/2);B.mould(S,u,w,[[0,37.78],[.06,37.8],[.78,37.9],[.86,37.94],[.9,38.0],[.9,38.2],[0,38.22]],{m0:1e-9,m1:1e-9})}});
    for(let i=0;i<4;i++)rail(S,a+.04+i*(z-a-.08)/4,a+.04+(i+1)*(z-a-.08)/4,38.2,1.07,.84,0,0,.243);for(const s of[a+.04,z-.04]){const A=S.at(s,0).slice(0,2),C=S.at(s,.84).slice(0,2);const E=new Frame(s<20?[A,C]:[C,A]);E.R=null;rail(E,.02,E.L,38.2,1.07,0,0,0,.243)}
    // ---- the lower bay at the east end
    at(Lw,1.5);const lo=[op(1.35,1.5,ST1,37.5,0,{g:{m:T4,v:T4v,n:6,h:3}}),op(1.25,1.15,28.3,31.35,0,{g:{m:[.5],n:3,h:2}})];
    bake(true,()=>{st();wall(Lw,0,Lw.L,ST0,41.7,[lo[0]])});bake(true,()=>rustic(Lw,0,Lw.L,[lo[1]]));plinth(Lw,0,.67,27);plinth(Lw,1.83,Lw.L,27);string(Lw,0,Lw.L);frame(Lw,.6,2.1,ST1,37.5,.2,0,{hood:1});for(const o of lo)win(Lw,o,0,.24,o.g);st(.95);box(Lw,0,Lw.L,41.7,41.78,-.4,.04,'ftb')}
  // ================================================================ the other sides, roofs, and the storeys set back above
  {const bk=(pts,y0,y1,c,o={})=>{const F=fr(...pts,y0,y1,{res:1.1});at(F,F.L/2);set(c===ST?MAT.ASHLAR:MAT.BRICK,c);bake(true,()=>wall(F,0,F.L,y0,y1));return F};
    const e0=bk([P(V1,0),P(V1,E1)],27,TOP,ST),n1=bk([P(V1,E1),P(36.2,E1)],27,TOP,BK),e2=bk([P(36.2,E1),P(36.2,LN)],27,46,BK),n2=bk([P(36.2,LN),P(12.8,LN)],27,46,BK),n3=bk([P(12.8,LN),P(0,LN)],27,TOP,ST),e3=bk([P(12.8,E1),P(12.8,LN)],46,TOP,BK),n4=bk([P(36.2,E1),P(12.8,E1)],46,TOP,BK),l1=bk([P(44.62,0),P(44.62,7.7)],27,41.78,ST),l2=bk([P(44.62,7.7),P(V1,7.7)],27,41.78,BK);
    crown(e0,0,e0.L,0,{m0:1});
    // plain windows at the back, in rows
    for(const[F,y1]of[[e0,0],[n1,46],[e2,45],[n2,45],[l2,40]])if(y1)for(let y=30;y<y1-2;y+=3.7)for(let s=2;s<F.L-1.5;s+=3.5){at(F,s);if(F===n2&&(s<3||y<34))continue;K.pane(F,op(s,1.3,y,y+1.9),.02,0,[196,196,188])}
    const roof=(p,h)=>{set(MAT.LEAD,RF);B.sel(...p[0],'hero');poly(p,h)};const pr=TOP-.35;
    bake(true,()=>{roof([P(.1,.1),P(V1-.1,.1),P(V1-.1,E1-.1),P(12.7,E1-.1),P(12.7,LN-.1),P(.5,LN-.1)],pr);roof([P(12.8,E1),P(36.2,E1),P(36.2,LN),P(12.8,LN)],46);roof([P(V1,0),P(44.62,0),P(44.62,7.7),P(V1,7.7)],41.6)});
    // storeys set back on the roof, with their own windows and balcony to the street
    const R=[[6.8,4.1],[38.6,4.1],[38.6,18.6],[6.8,18.6]].map(p=>P(...p)),RT=55.2;
    for(let i=0;i<4;i++){const F=fr(R[i],R[(i+1)%4],pr,RT,{res:1});at(F,F.L/2);const ops=i===0?[1,2,3,4,5,6].map(k=>op(SX(k)-6.8,1.3,51.7,54.0,0,{g:{m:[.25,.75],n:3,h:2}})):[];st(.97);bake(true,()=>wall(F,0,F.L,pr,RT,ops));for(const o of ops)win(F,o,0,.2,o.g);st(1);B.mould(F,0,F.L,[[0,RT-.3],[.1,RT-.26],[.14,RT-.1],[.14,RT],[-.3,RT]],{m0:1,m1:1});
      if(i===0){st(.95);box(F,4.3,26.2,51.3,51.5,0,.7,'flrtb');rail(F,4.4,26.1,51.5,1.0,.62,1,0,.4)}}
    bake(true,()=>roof(R,RT-.02));
    const stack=(v0,e0,v1,e1,h,c)=>{const p=[[v0,e0],[v1,e0],[v1,e1],[v0,e1]].map(q=>P(...q));for(let i=0;i<4;i++){const F=fr(p[i],p[(i+1)%4]);at(F,F.L/2);set(MAT.ASHLAR,c);B.panel(F,0,F.L,pr,h);B.mould(F,0,F.L,[[0,h-.16],[.07,h-.12],[.07,h],[-.1,h]],{m0:1,m1:1})}B.sel(...p[0],'hero');poly(p,h)};
    stack(36.1,1.5,39,3.9,54.2,SD);stack(2.2,14.7,4.6,16.6,50.5,[166,148,112]);stack(14,8,24,13,56.6,[150,150,146]);
    // flagstaff
    const f=P(1.9,9.4);set(MAT.PLAIN,[226,224,216]);B.sel(...f,'hero');B.lathe(...f,[[.085,pr],[.075,52],[.05,55.6],[.05,55.65],[.09,55.7],[.08,55.82],[0,55.86]],8);
    const fg=new Frame([f,[f[0]+.35,f[1]-.28]]);fg.R=null;set(MAT.PLAIN,[40,50,92]);for(const e of[1,-1]){B.q(fg,[.05,53.6,0],[fg.L*.8,53.2,.1*e*0],[fg.L,54.9,0],[.05,55.5,0],[0,0,e])}}
  // ================================================================ the two pillars
  for(const s of[CX-3.56,CX+3.56]){const[x,y]=W.at(s,.84);const g=s<CX?28.28:28.34;B.sel(x,y,'hero');const Q=fr(W.at(s-.5,1.34).slice(0,2),W.at(s+.5,1.34).slice(0,2));st(1);box(Q,0,1,g-.1,28.72,-1,0,'flrt');const Q2=fr(W.at(s+.5,.34).slice(0,2),W.at(s-.5,.34).slice(0,2));box(Q2,0,1,g-.1,28.72,-1,0,'flr');
    bake(true,()=>B.lathe(x,y,[[.44,28.72],[.44,28.8],[.38,28.86],[.345,28.9],[.338,31.5],[.322,34.52],[.345,34.56],[.345,34.62],[.323,34.65],[.323,34.868],[.2,34.87]],low?12:22));
    // the round back of the carved head: the figure stands before it
    {const t=Math.atan2(TS[1],TS[0]),pr=[[.324,34.86],[.324,36.56]];for(let j=1;j<=6;j++){const a=j/6*Math.PI/2;pr.push([.324*Math.cos(a),36.56+.376*Math.sin(a)])}B.lathe(x,y,pr,low?8:12,{a0:t-Math.PI/2-.04,a1:t+Math.PI/2+.04})}
    ctx.colliders.push([x,y,.45])}
  // ================================================================ terrace, steps, flower boxes, area walls
  {const at3=(s,d)=>W.at(s,d).slice(0,2),step=(p,h,g,c=[188,181,166])=>{set(MAT.YORK,c);B.sel(...p[0],'hero');poly(p,h);const n=p.length;st(.93);for(let i=0;i<n;i++){const F=fr(p[i],p[(i+1)%n]);if(F.L<.03)continue;if(g<h-.25&&!low)B.mould(F,0,F.L,[[-.03,g],[-.03,h-.16],[.02,h-.13],[.03,h-.06],[0,h]],{m0:1e-9,m1:1e-9});else B.panel(F,0,F.L,g,h)}};
    // a plan seen from above runs anticlockwise: inner edge north to south... outer edge back
    const ar=(c,r,a0,a1,n)=>[...Array(n+1).keys()].map(i=>{const t=(a0+(a1-a0)*i/n)*Math.PI/180;return at3(c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r)});
    const rt=[at3(25.5,0),at3(25.5,2.0),at3(33.2,2.0),...ar([33.2,0],2,90,0,low?4:8)].reverse();step(rt,28.34,27.5);
    const lf=[at3(13.0,-RE+.01),at3(13.0,1.72),at3(19.4,1.72),at3(19.4,0)].reverse();step(lf,28.28,27.3);
    for(const[d,h,x]of[[2.3,28.15,.9],[1.85,28.37,.45],[1.4,FL,0]]){const e=[at3(19.35-x,0),...[0,1,2,3,4,5].map(i=>{const t=i*Math.PI/10;return at3(19.95-x-.6*Math.cos(t),d-.6+.6*Math.sin(t))}),at3(25.0+(2.3-d)*.3,d),at3(25.5,d-.25),at3(25.5,0)].reverse();step(e,h,h-(h<28.2?.75:.24),[194,187,172])}
    for(const c of MX){st(.98);const F=fr(at3(c-1.15,.62),at3(c+1.15,.62));const g=c<CX?28.28:28.34;at(F,1);B.mould(F,0,F.L,[[-.06,g],[-.06,g+.24],[0,g+.3],[0,g+.42],[-.1,g+.42]],{m0:1e-9,m1:1e-9});box(F,0,F.L,g,g+.42,-.6,-.06,'lr');set(MAT.PLAIN,[70,58,40]);B.sel(...at3(c,.4),'hero');poly([at3(c-1.1,0),at3(c-1.1,.56),at3(c+1.1,.56),at3(c+1.1,0)].reverse(),g+.4);if(!low)for(let i=0;i<26;i++){const s=c-.95+i*.076,d=.28+.13*((i*7)%5)/4-.06,h=g+.4;set(MAT.PLAIN,[[92,88,48],[112,92,56],[78,84,44]][i%3]);const[x,y]=at3(s,d);B.sel(x,y,'hi');B.lathe(x,y,[[.05,h],[.085,h+.09],[.05,h+.19],[0,h+.22]],4)}}
    // low wall and railing round the area, to Weymouth Street and north of the door
    const A=fr(P(-.2,-1.15),P(39.2,-1.15)),g=s=>GH(...A.at(s,.5));
    const sg=(a,z,h)=>{st(.86);at(A,(a+z)/2);bake(true,()=>{box(A,a,z,g((a+z)/2)-.5,h,-.3,0,'flrt');const B2=fr(A.at(z,-.3).slice(0,2),A.at(a,-.3).slice(0,2));B.panel(B2,0,B2.L,h-1.2,h)});rail(A,a+.05,z-.05,h,h>28.3?1.02:1.2,-.15,0,0,.16)};
    sg(0,4.6,28.35);sg(4.6,18.2,28.16);sg(19.3,26,28.16);sg(26,39.2,28.16);
    set(MAT.YORK,[150,146,136]);B.sel(...P(20,-.5),'hero');poly([P(0,-.9),P(39.2,-.9),P(39.2,0),P(0,0)],27.74);
    const N=fr(at3(.6,1.35),at3(8.4,1.35)),ng=27.55;st(.9);bake(true,()=>{at(N,4);box(N,0,N.L,ng-.7,28.25,-.3,0,'flrt');const V=fr(at3(8.4,1.5),at3(13.0,1.5));at(V,2);box(V,0,V.L,ng-.5,29.2,-.55,0,'flrt');B.mould(V,0,V.L,[[0,29.1],[.06,29.14],[.06,29.24],[-.6,29.24]],{m0:1e-9,m1:1e-9});const V2=fr(at3(13,.95),at3(8.4,.95));B.panel(V2,0,V2.L,27.2,29.2)});rail(N,.05,N.L-.05,28.25,.95,-.15,0,0,.16);
    set(MAT.YORK,[150,146,136]);poly([at3(.6,-RE),at3(.6,1.05),at3(13,1.05),at3(13,-RE)].reverse(),27.76);
    const c=(p,q)=>ctx.colliders.push(['w',...p,...q]);c(P(0,0),P(20,0));c(P(20,0),P(44.6,0));c(P(0,LN),P(0,0));c(P(-.2,-1.15),P(39.2,-1.15));c(P(39.2,-1.15),P(39.2,0));c(at3(.6,1.35),at3(13,1.5));c(at3(13,1.5),at3(13,0))}
  statue(ctx,K)}
// ---- Sir George White: a tall pedestal of pale stone with a sunk panel each side, a bronze plate under the hoofs
const SH=[Math.sin(162*Math.PI/180),Math.cos(162*Math.PI/180)];  // the way he faces: south down Portland Place
function statue(ctx,K){const{B,low,set,fr,box,poly}=K,g=28.45,[gx,gy]=GW,R=[SH[1],-SH[0]],at=(a,b)=>[gx+SH[0]*a+R[0]*b,gy+SH[1]*a+R[1]*b]; // a forward, b to his right
  B.sel(gx,gy,'hero');const C=[192,184,166],rect=(l,w)=>[at(-l,-w),at(l,-w),at(l,w),at(-l,w)].reverse(),VG=[150,166,148];
  // four walls of one course, drawn from a profile: [half width added, height]
  const course=(l,w,prof,c,bk)=>{const p=rect(l,w);const go=()=>{for(let i=0;i<4;i++){const F=fr(p[i],p[(i+1)%4]);set(MAT.STUCCO,c);B.mould(F,0,F.L,prof,{m0:1,m1:1})}};bk?B&&K.bake(true,go):go()};
  course(2.24,1.42,[[0,g-.3],[0,28.58],[-.03,28.62],[-.62,28.62]],C.map(v=>v*.95));
  course(1.69,.93,low?[[0,28.60],[0,29.00],[-.26,29.45]]:[[0,28.60],[0,28.98],[-.04,29.02],[-.09,29.04],[-.11,29.10],[-.17,29.17],[-.17,29.24],[-.22,29.27],[-.22,29.43],[-.26,29.47]],C);
  {const p=rect(1.42,.70);for(let i=0;i<4;i++){const F=fr(p[i],p[(i+1)%4]),L=F.L,side=L>2,a=side?.34:.28,ops=side?[{a:a,z:L-a,y0:29.72,y1:30.84,r:0}]:[];set(MAT.STUCCO,C);if(!side){const d=0;K.wall(F,0,L,29.45,31.02,[],d);continue}
    K.wall(F,0,L,29.45,31.02,ops,0);K.jamb(F,ops[0],0,-.045);set(MAT.STUCCO,C.map(v=>v*1.02));K.back(F,ops[0],-.045);B.sel(...F.at(L/2,0).slice(0,2),'hi');
    const T=[['FIELD MARSHAL',.5,30.66],['SIR GEORGE STUART WHITE',.86,30.5],['V.C. G.C.B. O.M. G.C.S.I.',.74,30.34],['G.C.M.G. G.C.I.E. G.C.V.O.',.8,30.18],['BORN 1835          DIED 1912',.95,29.9]];for(const[t,w,y]of T)sign(B,F,L/2-w*1.05,L/2+w*1.05,y-.055,y+.055,-.041,ctx.txt(t,'serif'),[136,128,110]);B.sel(gx,gy,'hero')}}
  course(1.42,.70,low?[[0,30.98],[.1,31.03],[.1,31.14],[-.3,31.4]]:[[0,30.94],[.03,30.95],[.04,30.99],[.09,31.02],[.11,31.06],[.11,31.13],[.07,31.16],[-.02,31.2],[-.12,31.28],[-.2,31.4]],VG);
  set(MAT.STUCCO,VG);poly(rect(1.22,.50),31.4);
  for(const[p,q]of[[0,1],[1,2],[2,3],[3,0]]){const r=rect(2.24,1.42);ctx.colliders.push(['w',...r[p],...r[q]])}
  ctx.statues.push({k:'riba_white',fig:1,x:gx,y:gy,h:31.4+.106*1.17,hd:162,s:1.17,look:[[.030,.029,.026,.62],[.085,.082,.072,.55],0,120]});
  // ---- the carved stone figures of the Institute
  const LK=[[.67,.615,.525,.10],[.50,.455,.38,.22],1,1.2],wall=(k,p,nx,ny,h)=>ctx.statues.push({k:'riba_'+k,fig:1,x:p[0],y:p[1],h,hd:Math.atan2(nx,ny)*180/Math.PI,s:1,look:LK});
  for(const[k,v,h]of[['old',8.995,41.26],['drafter',16.395,41.15],['wren',23.435,41.23],['gazer',30.54,41.21],['mate',37.555,41.22]])wall(k,P(v,.0),-TW[0],-TW[1],h);
  wall('aspire',P(.0,LN-22.65),-TS[0],-TS[1],43.38);
  {const c=(20.77+22.59)/2;ctx.statues.push({k:'riba_door',fig:1,x:P(.63,LN-c)[0],y:P(.63,LN-c)[1],h:FL+.03,hd:Math.atan2(-TS[0],-TS[1])*180/Math.PI,s:1,look:[[.075,.088,.072,.40],[.17,.20,.165,.55],0,60]})}
  for(const[k,s]of[['maid',CX-3.56],['man',CX+3.56]])wall(k,P(-.84,LN-s),-TS[0],-TS[1],34.72)}
