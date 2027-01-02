// New Zealand House (Robert Matthew, 1963): a glass tower of thin stone-edged floors standing on a four-storey glass podium.
// Plan from the survey outlines; storeys, bays and levels measured in two photographs with the survey corners as control.
import{MAT,Frame}from'./builder.js?v=3c857997';
import{sign}from'./facade.js?v=3c857997';
import{S,PI,cos,sin,mt,bake,at,near,h1,win,wall,bare,poly,xy,rod,walls,face,apron,flat,round}from'./lm_haymarket_kit.js?v=3c857997';
const G=11,STONE=[164,158,147],WEATH=[148,142,132],BEAM=[138,131,120],DK=[34,35,37],STEEL=[132,128,120],BAR=[92,94,92],GL=[120,126,126],SIL=[196,198,196];
const T=[[-611.37,-227.22],[-624.79,-201.96],[-642.01,-211.06],[-628.58,-236.33]];            // tower SE, NE, NW, SW
const P=[[-600.68,-229.89],[-625.70,-184.57],[-633.59,-188.93],[-632.35,-191.17],[-663.7,-208.44],[-639.88,-250.68]];
const H0=36.96,ST=3.41,N=13,R0=80.24,R1=81.4,                                                   // slab tops, roof slab
  B1=[17.23,18.32],B2=[21.28,22.08],B3=[25.09,26.06],B4=[29.13,30.41];                          // podium bands
const LONG=[.42,2.86,1.9,2.86,2.86,1.9,2.86,1.9,2.86,2.86,1.9,2.86,.42],SHORT=[1.35,2.86,2.86,1.9,1.9,1.9,2.86,2.86,1.35]; // bays; 2.86 = two panes butted
let sd=1;
function tower(){const B=S.B,low=S.low;
  for(let i=0;i<4;i++){const F=wall([T[i],T[(i+1)%4]],30,R1+.1,1.2,1,1),L=F.L,w=i%2?SHORT:LONG,k=(L+.0)/w.reduce((a,b)=>a+b),X=[0];for(const v of w)X.push(X[X.length-1]+v*k);const m=xy(F,L/2);at(m);
    const d=-.3,X2=X.slice();X2[0]=.3;X2[X2.length-1]=L-.3;
    bake(true,()=>{for(let j=0;j<N;j++){const y=H0+j*ST;mt(MAT.CONCRETE,STONE);B.mould(F,0,L,[[-.05,y-.5],[.3,y-.34],[.62,y-.25]],{m0:1,m1:1});mt(MAT.CONCRETE,STONE,1.12);B.mould(F,0,L,[[.62,y-.25],[.62,y-.03],[.58,y],[d-.05,y+.03]],{m0:1,m1:1});
        mt(MAT.CONCRETE,BEAM);B.mould(F,0,L,[[d-.02,y-.98],[-.16,y-.98],[-.1,y-.55],[-.05,y-.5]],{m0:1,m1:1})}
      // the open top floor, dark under a deep flat roof
      const t=H0+(N-1)*ST;mt(MAT.PLAIN,DK);B.mould(F,0,L,[[-1.9,t+.02],[-1.9,R0]],{m0:1,m1:1});
      mt(MAT.CONCRETE,WEATH,.9);B.mould(F,0,L,[[-1.9,R0],[.05,R0]],{m0:1,m1:1});mt(MAT.CONCRETE,STONE,1.02);B.mould(F,0,L,[[.05,R0],[.05,R1-.05],[.0,R1],[-.5,R1]],{m0:1,m1:1})});
    bake(false,()=>{for(let j=0;j<N;j++){const y1=H0+j*ST-.98,y0=j?H0+(j-1)*ST+.03:30;
        for(let n=0;n<w.length;n++){const a=X2[n],b=X2[n+1],two=w[n]>2.5&&!low,lv=i===3&&n===5&&j<7;const top=lv?y1-.5:y1;if(lv){mt(MAT.PLAIN,[74,76,76]);B.panel(F,a,b,top,y1,d+.02);if(!low)near(()=>{mt(MAT.PLAIN,[120,122,120]);for(let q=0;q<4;q++)B.box(F,a+.05,b-.05,top+.06+q*.12,top+.1+q*.12,d+.02,d+.06,'ft')})}
          sd=(sd*53+n*7+j*3+17)&255;if(two){const c=(a+b)/2;win(F,a,c,y0,top,d,4,sd,GL,.04);win(F,c,b,y0,top,d,4,sd+91,GL,.04)}else win(F,a,b,y0,top,d,4,sd,GL,.04);
          if(n){mt(MAT.PLAIN,BAR);B.box(F,a-.045,a+.045,y0,y1,d,d+.09,low?'f':'flr')}}
        if(!low)near(()=>{mt(MAT.PLAIN,BAR,.8);B.box(F,.3,L-.3,y1-.05,y1,d,d+.06,'fb');B.box(F,.3,L-.3,y0,y0+.06,d,d+.06,'ft')})}
      // arris where glass meets glass
      mt(MAT.PLAIN,BAR);for(let j=0;j<N;j++){const y1=H0+j*ST-.98,y0=j?H0+(j-1)*ST+.03:30;B.box(F,.27,.36,y0,y1,d-.02,d+.04,'fl')}
      // posts of the open top floor
      const t=H0+(N-1)*ST;mt(MAT.PLAIN,[120,118,112]);for(let s=1.4;s<L;s+=2.86)B.box(F,s-.07,s+.07,t,t+1.05,-.55,-.41,low?'f':'flr')
      mt(MAT.PLAIN,[120,118,112]);B.box(F,.5,L-.5,t+1.0,t+1.07,-.52,-.45,'ftb')})}
  const c=[-626.7,-219.1];at(c);bake(true,()=>{mt(MAT.LEAD,[128,126,120]);poly(T,R1-.12)});
  // lift house set well back on the roof
  const u=new Frame([T[1],T[0]]).n[0],v=[u[1],-u[0]],q=(a,b)=>[c[0]+u[0]*a+v[0]*b,c[1]+u[1]*a+v[1]*b],K=[q(-5,-3),q(5,-3),q(5,3),q(-5,3)].reverse();for(let i=0;i<4;i++){const F=wall([K[i],K[(i+1)%4]],R1-.2,R1+1.5,1.2);bake(true,()=>{mt(MAT.CONCRETE,WEATH);B.panel(F,0,F.L,R1-.2,R1+1.4)})}bake(true,()=>poly(K,R1+1.4))}
const SP=5.63,CS=8.4;
// one street side of the podium. off = distance of the first main joint from s=0, dir = which end is the open corner
function street(i,o){const B=S.B,low=S.low,F=wall([P[i],P[(i+1)%P.length]],G-.6,B4[1]+.1,1,o.k0,o.k1),L=F.L;at(xy(F,L/2));const d=-.14,J=[0];for(let s=o.off;s<L-.3;s+=SP)J.push(s);J.push(L);
  const t0=o.terr?o.terr[0]:0,t1=o.terr?o.terr[1]:0;             // open terrace between these on the third level
  bake(true,()=>{const bd=(h,c)=>{mt(MAT.CONCRETE,c);B.mould(F,0,L,[[-.5,h[0]],[0,h[0]],[0,h[1]-.02],[-.03,h[1]],[-.5,h[1]]],{m0:o.k0,m1:o.k1})};bd(B1,STONE);bd(B2,WEATH);bd(B3,WEATH);mt(MAT.CONCRETE,WEATH,.97);B.mould(F,0,L,[[-.6,B4[0]],[0,B4[0]],[0,B4[1]-.03],[-.04,B4[1]],[-.55,B4[1]],[-.55,B4[1]-.6]],{m0:o.k0,m1:o.k1});
    // soffit over the pavement and the dark front of the ground floor, set back
    if(o.shop){mt(MAT.PLAIN,[92,89,84]);B.q(F,[o.k0?0:0,B1[0],-.5],[L,B1[0],-.5],[L,B1[0],-3.4],[0,B1[0],-3.4],[0,-1,0],'t',[.8,.8,.5,.5]);mt(MAT.GRANITE,[84,82,80]);B.panel(F,o.k0?3:0,o.k1?L-3:L,G-.6,G+1.0,-3)}else{mt(MAT.CONCRETE,WEATH,.9);B.panel(F,0,L,G-.6,B1[0],-.1)}});
  if(o.shop)apron(F,0,L,.3,-3.2);
  bake(false,()=>{for(const[y0,y1,lv]of[[B1[1],B2[0],1],[B2[1],B3[0],2],[B3[1],B4[0],3]]){
      for(let k=0;k<J.length-1;k++){let a=J[k],b=J[k+1];if(lv===3&&t1>t0){if(a>=t0-.01&&b<=t1+.01)continue;if(a<t0&&b>t0)b=t0;if(a<t1&&b>t1)a=t1;if(a>=t0&&b<=t1)continue}
        const n=Math.max(1,Math.round((b-a)/1.41));if(low){sd=(sd*29+k*11+7)&255;win(F,a,b,y0,y1,d,4,sd,GL,.03)}else for(let q=0;q<n;q++){sd=(sd*29+k*11+q*5+7)&255;win(F,a+(b-a)*q/n,a+(b-a)*(q+1)/n,y0+.1,y1-.06,d,4,sd,GL,.03)}
        mt(MAT.PLAIN,SIL,.86);if(a>.1)B.box(F,a-.07,a+.07,y0,y1,d-.02,d+.1,'flr')}
      for(const[a,b]of lv===3&&t1>t0?[[0,t0],[t1,L]]:[[0,L]])if(b-a>.1){mt(MAT.PLAIN,SIL);B.box(F,a,b,y0,y0+.1,d-.03,-.02,'ft');mt(MAT.PLAIN,DK);B.panel(F,a,b,y1-.07,y1,d+.05)}}
    if(o.shop){const a=o.k0?3:0,b=o.k1?L-3:L,n=Math.round((b-a)/2.8);for(let k=0;k<n;k++){const x=a+(b-a)*k/n,y=a+(b-a)*(k+1)/n;sd=(sd*37+k*5+3)&255;win(F,x,y,G+.1,B1[0]-.5,-2.98,4,sd,[60,62,62],.02);mt(MAT.PLAIN,STEEL,.6);B.box(F,x-.05,x+.05,G-.3,B1[0]-.5,-3,-2.88,low?'f':'flr');if(k%5===2&&!low){B.box(F,x+.1,y-.1,G+2.5,G+2.6,-2.98,-2.9,'ftb');B.box(F,(x+y)/2-.05,(x+y)/2+.05,G-.2,G+2.5,-2.98,-2.9,'flr')}}mt(MAT.PLAIN,DK);B.panel(F,a,b,B1[0]-.5,B1[0],-2.9)}});
  // the white rail of the terrace, doubled by a dark handrail
  if(t1>t0)bake(false,()=>{const y=B3[1];mt(MAT.PLAIN,[226,227,224]);B.box(F,Math.max(t0,0),t1,y+.42,y+.86,-.34,-.28,'ftb');B.box(F,Math.max(t0,0),t1,y+.42,y+.86,-.34,-.34,'f');mt(MAT.PLAIN,[86,82,76]);B.box(F,t0,t1,y+1.16,y+1.24,-.36,-.26,'ftb');mt(MAT.PLAIN,[222,223,220]);for(let s=t0+.5;s<t1;s+=1.41)B.box(F,s-.03,s+.03,y,y+1.16,-.33,-.27,low?'f':'flr')});
  return F}
const column=(F,s,d,y0,y1,r=.42)=>{const p=xy(F,s,d);mt(MAT.PLAIN,STEEL,.66);S.B.lathe(p[0],p[1],[[r,y0],[r,y1-.32],[r*.9,y1-.3],[r*.9,y1]],S.low?8:18);return p};
function podium(){const B=S.B,low=S.low;
  const E=street(0,{k0:1,k1:0,off:2.1,shop:1,terr:[0,10.34]}),W=street(5,{k0:0,k1:1,off:3.1,shop:1,terr:[8.5,44.4]});
  // the two bare sides: along the arcade, and the piece that shows above the theatre's low rear
  street(4,{k0:1,k1:1,off:3,shop:0});
  bake(true,()=>{for(const i of[1,2,3]){const F=wall([P[i],P[(i+1)%6]],26,B4[1],1.2);mt(MAT.CONCRETE,WEATH);B.panel(F,0,F.L,26,B4[1])}});
  const mid=[-633,-217];at(mid);
  // terrace floor and back wall, roof
  const a=xy(E,10.34),b=xy(E,10.34,-7.6),c=xy(W,8.5,-7.6),e=xy(W,8.5);bake(true,()=>{mt(MAT.YORK,[150,146,138]);poly([P[0],a,b,c,e],B3[1]+.02);mt(MAT.CONCRETE,[104,100,94]);poly([P[0],a,b,c,e],B4[0],-1);mt(MAT.PLAIN,[104,104,102]);poly(P,B4[1]-.5);mt(MAT.PLAIN,[92,89,84]);});
  {const F=wall([c,b],B3[1],B4[0],1);at(b);bake(true,()=>{mt(MAT.PLAIN,DK);B.panel(F,0,F.L,B4[0]-.4,B4[0],.01)});bake(false,()=>{const n=Math.round(F.L/2.8);for(let k=0;k<n;k++){sd=(sd*31+k)&255;win(F,F.L*k/n,F.L*(k+1)/n,B3[1],B4[0]-.4,0,4,sd,GL,.03);mt(MAT.PLAIN,BAR);B.box(F,F.L*k/n-.05,F.L*k/n+.05,B3[1],B4[0],0,.1,'flr')}});
    const K=wall([b,a],B3[1],B4[0],1),K2=wall([e,c],B3[1],B4[0],1);bake(false,()=>{for(const k of[K,K2])for(let q=0;q<4;q++)win(k,k.L*q/4,k.L*(q+1)/4,B3[1],B4[0],0,4,(sd+=13)&255,GL,0)})}
  // steel-clad columns: the street row and, above, the terrace row
  // the door: a thin dark canopy with the name beneath it, and a wall of black granite beside
  at(xy(E,26));bake(true,()=>{mt(MAT.GRANITE,[40,40,44]);B.box(E,28.5,34.1,G-.4,B1[0]-.45,-3,-2.84,'flr')});
  bake(false,()=>{mt(MAT.PLAIN,[30,31,33]);B.box(E,19.2,26.2,15.2,15.48,-2.95,-.95,'flrtb');B.box(E,20.2,25.4,13.75,14.2,-2.95,-2.78,'flrtb');sign(B,E,20.5,25.1,13.8,14.15,-2.77,S.ctx.txt?.('NEW ZEALAND HOUSE','sans'),[220,222,220]);B.box(E,35.6,43,14.7,14.95,-2.97,-2.8,'ftb');mt(MAT.PLAIN,[206,208,206]);for(const s of[21.3,22.7,24.1])B.box(E,s-.03,s+.03,12.2,13.1,-2.9,-2.82,low?'f':'flr');mt(MAT.PLAIN,[36,84,150]);if(!low){const q=[];for(const p of round(31.3,13.9,.25,14))q.push(p);flat(E,q,[],-2.82)}});
  bake(true,()=>{for(let k=0;k<6;k++){const s=1.5+CS*k;at(xy(E,s));const p=column(E,s,-1.3,G-.4,B1[0]);S.ctx.colliders.push([...p,.45]);if(k<1)column(E,s,-1.3,B3[1],B4[0],.34);if(k===1)column(E,s-.4,-1.3,B3[1],B4[0],.34)}
    for(let k=1;k<5;k++){const s=W.L-1.5-CS*k;at(xy(W,s));const p=column(W,s,-1.3,G-.6,B1[0]);S.ctx.colliders.push([...p,.45]);if(s>9)column(W,s,-1.3,B3[1],B4[0],.34)}});
  // lights in the ceilings
  bake(false,()=>{const lamp=(F,s,d,y,on)=>{const p=xy(F,s,d);B.emis=0;mt(MAT.PLAIN,[62,62,62]);B.lathe(p[0],p[1],[[.24,y],[.22,y-.12],[.17,y-.13]],low?6:12);mt(MAT.PLAIN,on?[255,214,140]:[206,208,204]);if(on)B.emis=low?0:160;B.lathe(p[0],p[1],[[.17,y-.13],[.0,y-.14]],low?6:12);B.emis=0};
    for(const d of[-2.2,-5]){for(let s=3.2;s<10;s+=2.8){at(xy(E,s));lamp(E,s,d,B4[0],0)}for(let s=9.6;s<W.L-5.5;s+=low?5.6:2.8){at(xy(W,s));lamp(W,s,d,B4[0],0)}}
    for(let s=2.8;s<E.L-1;s+=4.2){const p=xy(E,s,-1.6);at(p);lamp(E,s,-1.6,B1[0],1);S.ctx.glow.push([p[0],p[1],B1[0]-.3,.5])}for(let s=2.8;s<W.L-3;s+=4.2){at(xy(W,s));lamp(W,s,-1.6,B1[0],1)}
    // flagstaff and the flag hanging from it
    const f=xy(E,.75,-.75);at(f);mt(MAT.PLAIN,[222,214,190]);B.lathe(f[0],f[1],[[.11,B4[1]-.6],[.08,B4[1]+8.6],[.14,B4[1]+8.65],[.12,B4[1]+8.85],[0,B4[1]+8.9]],low?6:10);flag(f,B4[1]+6.1)});
  walls([xy(W,0),xy(W,0,-3),xy(W,W.L-3,-3),xy(E,E.L,-3),xy(E,E.L)])}
// dark blue ensign hanging in folds, the union in the upper corner
function flag(f,y){const B=S.B,w=2.5,h=1.5,n=S.low?4:10,u=[-.55,-.83],P=(s,t)=>{const a=s*w*.52,b=Math.sin(s*9+t*1.5)*.16*s;return[f[0]+.1*u[0]+u[0]*a-u[1]*b,f[1]+.1*u[1]+u[1]*a+u[0]*b,y-t*h-s*s*1.25-s*.25]};
  const q=(s0,s1,t0,t1,c)=>{mt(MAT.PLAIN,c);for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,x0=Math.max(a,s0),x1=Math.min(b,s1);if(x1<=x0)continue;const Q=[P(x0,t1),P(x1,t1),P(x1,t0),P(x0,t0)];for(const z of[1,-1]){const N=[u[1]*-z,u[0]*z,0];face(Q,N)}}};
  const BL=[24,32,86],WH=[226,226,222],RD=[176,24,34];q(0,.5,0,.07,BL);q(0,1,.5,1,BL);q(.5,1,0,.5,BL);q(0,.5,.07,.19,BL);q(0,.5,.31,.5,BL);q(0,.5,.19,.215,WH);q(0,.5,.215,.285,RD);q(0,.5,.285,.31,WH)}
export const nz=()=>{sd=1;tower();podium()};
