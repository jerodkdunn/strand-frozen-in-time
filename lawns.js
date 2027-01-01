// The four lawns before the National Gallery: stone kerbs, laurel hedges, iron railings, and James II on his pedestal (all set out from two photographs).
import{MAT,Frame,rng}from'./builder.js?v=f27db031';
const LAWN=[ // back edge west to east, then the kerbed edge west to east
  [[[-449.9,-142.75],[-440,-139.98],[-432.2,-137.9],[-428.1,-137.5]],[[-449.9,-142.9],[-449.52,-144.6],[-448.72,-146.2],[-447.68,-147.48],[-446.04,-148.48],[-444.3,-149],[-442.08,-148.86],[-440,-148.34],[-426.06,-144.78],[-427.96,-137.56]]],
  [[[-424.4,-136.6],[-420.2,-135.4],[-415.4,-133.45]],[[-424.52,-136.6],[-422.66,-143.84],[-413.12,-141.22],[-415.24,-133.36]]],
  [[[-375.8,-122.9],[-370.6,-122.2],[-366.6,-121.1]],[[-375.98,-122.82],[-373.8,-131.04],[-364.42,-128.52],[-366.5,-121.06]]],
  [[[-362.9,-120.1],[-358.8,-118.9],[-332,-111.6]],[[-363.06,-120.1],[-361.12,-127.56],[-333.56,-120.16],[-331.66,-118.64],[-330.84,-117.94],[-330,-116.58],[-329.6,-114.6],[-330.4,-112.2],[-331.9,-111.5]]]];
export const JAMES=[-446.1,-145.5,165],JH=1.77;
export function lawns(ctx){const{B,GH,triF}=ctx,low=B.low,r=rng(41),set=(m,c)=>{B.m=m;B.c=c},STONE=[196,189,174],S1=1/2048;let top=null;B.flag=0;B.emis=0;B.ao=1;
  for(const[back,front]of LAWN){const all=[...front,...back.slice(1,-1).reverse()],cx=all.reduce((s,p)=>s+p[0],0)/all.length,cy=all.reduce((s,p)=>s+p[1],0)/all.length;const g=p=>GH(p[0],p[1]),lvl=Math.max(...all.map(g))+.16;top??=lvl;B.sel(cx,cy,'hero');B.bake=true;
    set(MAT.GRASS,[84,104,46]);B.poly(all,[],lvl,1,triF);
    // kerb: a broad flat-topped stone edging, cut to the fall of the ground
    const K=new Frame(front);K.R=null;set(MAT.ASHLAR,STONE);const lo=Math.min(...front.map(g))-.1;B.mould(K,0,K.L,[[.02,lo],[.02,lvl+.06],[-.02,lvl+.1],[-.3,lvl+.1],[-.32,lvl-.05]],{m0:1e-9,m1:1e-9});
    const F=new Frame(back);F.R=null;B.mould(F,.05,F.L-.05,[[.46,lvl-.1],[.46,lvl+.5],[.5,lvl+.53],[.5,lvl+.6],[.12,lvl+.6],[.12,lvl-.1]]);B.bake=false;
    // railings on the dwarf wall
    set(MAT.PLAIN,[24,25,26]);const h=lvl+.6;for(const y of[.1,.86,1.0])B.box(F,.1,F.L-.1,h+y,h+y+.045,.28,.33,'ftb');const st=low?.42:.135;for(let s=.12;s<F.L-.1;s+=st)B.box(F,s,s+.022,h,h+.9,.294,.316,'flr');for(let s=.1;s<F.L;s+=2.4){B.box(F,s-.03,s+.03,h,h+1.1,.275,.335,'flrt');if(!low){const p=F.at(s,.305);B.lathe(p[0],p[1],[[.02,h+1.1],[.05,h+1.16],[.02,h+1.22],[0,h+1.25]],6)}}
    // the hedge, clipped but leafy
    const n=Math.max(4,Math.round(F.L/(low?.7:.2))),pr=[[1.75,0],[1.86,.35],[1.8,.75],[1.62,1.0],[1.2,1.08],[.8,1.03],[.6,.85],[.56,.4]],rows=[];for(let i=0;i<=n;i++){const s=.15+(F.L-.3)*i/n,e=Math.min(1,Math.min(i,n-i)*.35+.55),row=[];for(let j=0;j<pr.length;j++){const[d,y]=pr[j],k=low?.03:.075,D=1.2+(d-1.2)*(i===0||i===n?.45:1)+(r()-.5)*k*2,Y=lvl+(y+(j?(r()-.5)*k*1.6:0))*e,p=F.at(s+(r()-.5)*.1,D),a=[.96,.95,.7,.45,.05,-.4,-.8,-.95][j]+(r()-.5)*.7,b=[.0,.1,.5,.85,1,.9,.5,.1][j]+(r()-.5)*.6,t=(r()-.5)*.8,l=Math.hypot(a,b,t)||1,q=.55+r()*.6;set(MAT.GRASS,[44*q+8,58*q+8,28*q+4]);
          row.push(B.v(p[0],p[1],Y,(p[4]*a+p[2]*t)/l,(p[5]*a+p[3]*t)/l,b/l,s,d+y,S1,S1,j?.55+.45*Math.min(1,y):.3))}rows.push(row)}
    for(let i=0;i<n;i++)for(let j=0;j<pr.length-1;j++){const a=rows[i][j],b=rows[i+1][j],c=rows[i+1][j+1],d=rows[i][j+1];B.tri(a,b,c);B.tri(a,c,d)}
    // loose leaves catch the light
    if(!low)for(let k=0;k<F.L*130;k++){const s=.3+r()*(F.L-.6),j=r()*(pr.length-1.01),i=j|0,f=j-i,d=pr[i][0]*(1-f)+pr[i+1][0]*f,y=pr[i][1]*(1-f)+pr[i+1][1]*f,e=Math.min(1,Math.min(s,F.L-s)*1.6+.4),ou=(d-1.2)*1.2,p=F.at(s,d+Math.sign(ou)*.05),Y=lvl+y*e+.02,u=r()*6.28,z=.028+r()*.03,t=r()*.9,q=.55+r()*.75;set(MAT.PLAIN,[26*q+5,42*q+7,13*q+3]);const N=[p[4]*ou+(r()-.5)*.8,p[5]*ou+(r()-.5)*.8,.55+y*.4],l=Math.hypot(...N),A=[Math.cos(u)*z,Math.sin(u)*z,(t-.45)*z],C=[-Math.sin(u)*z*.5,Math.cos(u)*z*.5,(r()-.5)*z],V=(a,c)=>B.v(p[0]+A[0]*a+C[0]*c,p[1]+A[1]*a+C[1]*c,Y+A[2]*a+C[2]*c,N[0]/l,N[1]/l,N[2]/l,0,0,S1,S1,.6+.4*y),v=[V(-1,0),V(0,-1),V(1,0),V(0,1)];B.tri(v[0],v[1],v[2]);B.tri(v[0],v[2],v[3])}
    for(const e of[0,n]){const s=e?F.L-.12:.12,m=F.at(s,1.2),q=e?1:-1,c=B.v(m[0],m[1],lvl+.35,m[2]*q,m[3]*q,.2,0,0,S1,S1,.8),R=rows[e];for(let j=0;j<pr.length-1;j++){B.tri(c,R[j],R[j+1])}}}
  // James II: a tapering Portland pedestal on two steps
  const[x,y,hd]=JAMES,g=top-.04,a=hd*Math.PI/180,U=[-Math.cos(a),Math.sin(a)],V=[Math.sin(a),Math.cos(a)];B.sel(x,y,'hero');B.bake=true;set(MAT.ASHLAR,[206,198,180]);
  const quad=(p,nn)=>{const i=p.map(q=>B.v(x+U[0]*q[0]+V[0]*q[1],y+U[1]*q[0]+V[1]*q[1],g+q[2],U[0]*nn[0]+V[0]*nn[1],U[1]*nn[0]+V[1]*nn[1],nn[2],q[0]+q[1],q[2],S1,S1,1));B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])};
  const pr=[[.75,-.4],[.75,.34],[.54,.36],[.54,.60],[.52,.66],[.42,.74],[.40,.80],[.36,1.52],[.38,1.56],[.43,1.62],[.45,1.65],[.45,1.75],[.43,JH],[0,JH]];for(let i=0;i<pr.length-1;i++){const[r0,h0]=pr[i],[r1,h1]=pr[i+1],l=Math.hypot(h1-h0,r1-r0),nh=-(r1-r0)/l,nr=(h1-h0)/l;for(const[c,s]of[[1,0],[0,1],[-1,0],[0,-1]]){const P=(t,r,h)=>[c*r-s*t,s*r+c*t,h];quad([P(-r0,r0,h0),P(r0,r0,h0),P(r1,r1,h1),P(-r1,r1,h1)],[c*nr,s*nr,nh])}}
  B.bake=false;(ctx.statues??=[]).push({k:'james',x,y,h:g+JH-.018,hd,s:1});ctx.colliders.push([x,y,.95])}
