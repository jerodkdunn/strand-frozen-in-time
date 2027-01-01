// see scanned.js. Plinths are drawn here from the measurements of the scans; u runs to the figure's right, v the way it faces.
import{Frame,MAT}from'./builder.js?v=3e2a98a6';import{sign}from'./facade.js?v=3e2a98a6';
const R=Math.PI/180;
const face=(x,y,hd)=>{const a=hd*R,f=[Math.sin(a),Math.cos(a)];return(u,v)=>[x+f[1]*u+f[0]*v,y-f[0]*u+f[1]*v]};
const rect=(W,w,d,u=0,v=0)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(p=>W(p[0]+u,p[1]+v));
// how a corner mitres: the tangent of half its turn, less than nothing where it turns inwards
const turn=(P,i)=>{const n=P.length,a=P[(i+n-1)%n],p=P[i],b=P[(i+1)%n],x=p[0]-a[0],y=p[1]-a[1],u=b[0]-p[0],v=b[1]-p[1];return Math.tan(Math.atan2(x*v-y*u,x*u+y*v)/2)};
// a long block with round ends set in from its corners: half width w, half length l, ends of radius r
const bow=(W,w,l,r,n=10)=>{const P=[];for(const s of[1,-1]){P.push([w*s,-l*s],[w*s,l*s]);for(let i=0;i<=n;i++){const a=i/n*180*R;P.push([Math.cos(a)*r*s,(l+Math.sin(a)*r)*s])}}return P.map(p=>W(...p))};
// a ring of walls with one moulded outline all round it, closed on top. P: corners anticlockwise from above; pr: [out,height]... upwards; k: how the corners mitre
function ring(ctx,P,pr,o={}){const{B}=ctx,n=P.length,k=o.k;for(let i=0;i<n;i++){const F=new Frame([P[i],P[(i+1)%n]],k??turn(P,i),k??turn(P,(i+1)%n));F.R=null;B.mould(F,0,F.L,pr)}
  if(o.top===0)return;const d=pr.at(-1)[0],Q=P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],s=Math.hypot(p[0]-a[0],p[1]-a[1]),t=Math.hypot(b[0]-p[0],b[1]-p[1]),n0=[(p[1]-a[1])/s,-(p[0]-a[0])/s],n1=[(b[1]-p[1])/t,-(b[0]-p[0])/t],m=1+n0[0]*n1[0]+n0[1]*n1[1];return[p[0]+(n0[0]+n1[0])*d/m,p[1]+(n0[1]+n1[1])*d/m]});B.poly(Q,[],pr.at(-1)[1],1,ctx.triF)}
// letters on a side of a block of half width w: d how far out that side stands, h middle of the line, s its letter height
function line(ctx,W,w,d,h,s,t,c,side=0){const q=ctx.txt?.(t,'serif');if(!q)return;const V=[(u,v)=>W(u,v),(u,v)=>W(v,-u),(u,v)=>W(-u,-v),(u,v)=>W(-v,u)][side],F=new Frame([V(w,d),V(-w,d)]);F.R=null;const l=Math.min(q.w/64*s/2,w*.95);sign(ctx.B,F,w-l,w+l,h-s/2,h+s/2,.006,q,c)}
const DARK=[66,60,49],BRLET=[186,166,112],CUT=[92,86,76];
// several lines under one another from height h down
const lines=(ctx,W,w,d,h,s,gap,T,c,side=0)=>T.forEach((t,i)=>line(ctx,W,w,d,h-i*s*gap,Array.isArray(t)?s*t[1]:s,Array.isArray(t)?t[0]:t,c,side));
// a shape standing out from a wall: its outline P (unit size, x along the wall, y up) at s,h, scaled k, between depths d and d+t, its edge bevelled
const RIDER=[.50,.57,.465,.515,.40,.555,.345,.44,.33,.37,.43,.335,.50,.30,.56,.20,.53,.185,.47,.265,.40,.285,.29,.30,.36,.20,.35,.10,.31,.09,.315,.19,.22,.29,.05,.275,-.10,.30,-.20,.24,-.30,.15,-.42,.09,-.43,.05,-.46,.06,-.455,.12,-.35,.20,-.33,.27,-.45,.21,-.53,.20,-.54,.235,-.46,.265,-.37,.33,-.36,.42,-.46,.44,-.58,.38,-.57,.42,-.46,.50,-.34,.515,-.20,.52,-.08,.50,-.07,.56,-.06,.66,-.02,.76,-.01,.80,-.02,.86,.02,.90,.065,.89,.08,.84,.06,.79,.075,.75,.17,.66,.16,.63,.07,.67,.06,.58,.10,.53,.20,.56,.29,.66,.35,.73,.37,.76,.385,.72,.44,.66];
function raised(ctx,F,P,s,h,k,d,t){const{B}=ctx,Q=[];for(let i=0;i<P.length;i+=2)Q.push([P[i],P[i+1]]);let A=0;Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length];A+=p[0]*q[1]-q[0]*p[1]});if(A<0)Q.reverse();const n=Q.length,f=Q.map(p=>B.fv(F,s+p[0]*k,h+p[1]*k,d+t,0,0,1,p[0],p[1],1));
  for(const[a,b,c]of ctx.triF(Q,[]))B.tri(f[a],f[b],f[c]);Q.forEach((p,i)=>{const q=Q[(i+1)%n],x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y),e=(z,v,o)=>B.fv(F,s+z[0]*k+y/l*o,h+z[1]*k-x/l*o,v,y/l*.9,-x/l*.9,.4,0,0,.75),a=e(p,d,.004),b=e(q,d,.004),c=e(q,d+t,0),m=e(p,d+t,0);B.tri(a,b,c);B.tri(a,c,m)})}
const start=(ctx,x,y,m,c)=>{const B=ctx.B;B.sel(x,y,'hero');B.bake=true;B.flag=0;B.emis=0;B.ao=1;B.m=m;B.c=c;return B};
const oct=(W,r,sq=1)=>[...Array(8)].map((_,i)=>{const a=(i*45+22.5)*R;return W(r/Math.cos(22.5*R)*Math.sin(a)*-1,r/Math.cos(22.5*R)*Math.cos(a)*sq)});
const round=(x,y,r,n)=>[...Array(n)].map((_,i)=>[x+r*Math.cos(i/n*2*Math.PI),y+r*Math.sin(i/n*2*Math.PI)]);
// paving round a fountain that follows the ground, from radius a to b
const apron=(ctx,x,y,a,b,n,m,c)=>{const B=ctx.B;B.flag=1;B.m=m;B.c=c;let L=null;const k=Math.max(2,Math.round((b-a)/1.5));for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,C=Math.cos(t),S=Math.sin(t),N=[...Array(k+1)].map((_,j)=>{const r=a+(b-a)*j/k,u=x+r*C,v=y+r*S;return B.v(u,v,ctx.GH(u,v)+.035,0,0,1,u,v,0,0,1)});if(L)for(let j=0;j<k;j++){B.tri(L[j],L[j+1],N[j+1]);B.tri(L[j],N[j+1],N[j])}L=N}B.flag=0};
const PORT=[196,190,174],YORKC=[150,142,126];
// bronze left out in the park: brown where hands and rain keep it clean, green on the tops
const GREY=[150,148,144],PINK=[168,140,128];
// dark brown bronze, a little green where the rain lies
const MARBLE=[[.60,.585,.54,1],[.70,.69,.64,.6],1,110];
const WORN=[[.40,.375,.325,1],[.33,.34,.275,.6],1,110];
const CROWN=[[.31,.298,.265,1],[.27,.29,.215,.6],1,110];
const BRONZE=[[.041,.039,.032,.45],[.072,.094,.076,.5],0,210];
const SCROLL=[[.066,.052,.031,.38],[.088,.095,.068,.5],0,230];
const PARK=[[.056,.051,.039,.40],[.105,.140,.112,.55],0,230];
// the pillar of the Sullivan memorial: [height, half width]
const SULL=[[.565,.58],[.60,.515],[.62,.495],[.68,.458],[.72,.428],[.80,.422],[.815,.435],[.845,.435],[.86,.378],[.92,.352],[.98,.343],[1.10,.328],[1.28,.31],[1.52,.287],[1.76,.263],[2.0,.241],[2.3,.212],[2.36,.209],[2.37,.226],[2.44,.226],[2.455,.192],[2.5,.177],[2.53,.164],[2.602,.161]];
// the Buxton memorial's spire: how far its flats stand out at each height, and its bands of enamel: [from, to, colour]
const SPIRE=[[4.5,1.47],[4.7,1.43],[5,1.38],[5.4,1.28],[5.8,1.17],[6.2,1.07],[6.6,.97],[7,.87],[7.4,.75],[7.8,.64],[8.2,.53],[8.6,.43],[9,.31],[9.4,.22],[9.8,.14],[10.2,.085],[10.3,.07]],OCHRE=[89,78,61],ENAMEL=[[4.5,5.28,[110,99,106]],[5.28,5.34,[64,64,84]],[5.34,5.78,[101,116,115]],[5.78,5.92,[105,95,86]],[5.92,6.14,[94,107,104]],[6.14,6.3,[103,103,109]],[6.3,6.42,[106,96,103]],[6.42,6.48,OCHRE],[6.48,6.85,[95,104,103]],[6.85,8,[109,109,112]],[8,8.06,OCHRE],[8.06,8.36,[92,106,105]],[8.36,9.18,[106,107,114]],[9.18,9.62,[92,104,104]],[9.62,10.3,[83,85,89]]];
function buxton(ctx,x,y,g,hd){const W=face(x,y,hd),low=ctx.B.low,B=start(ctx,x,y,MAT.YORK,YORKC),T=ctx.triF,S=h=>{let i=1;while(SPIRE[i][0]<h-1e-6)i++;const[a,p]=SPIRE[i-1],[b,q]=SPIRE[i];return p+(q-p)*(h-a)/(b-a)},c8=1/Math.cos(22.5*R),GR=[132,130,122],RED=[94,68,65],PINKM=[116,88,78];
  const L=(u,v,P,n,c,m=MAT.PLAIN)=>{B.m=m;B.c=c;const p=W(u,v);B.lathe(p[0],p[1],P.map(q=>[q[0],g+q[1]]),n)},disc=(u,v,r,h,c,n=12)=>{B.c=c;const p=W(u,v);B.poly(round(p[0],p[1],r,n),[],g+h,1,T)};
  ring(ctx,oct(W,2.5),[[0,g-.3],[0,g+.06]]);ring(ctx,oct(W,2.14),[[0,g+.05],[0,g+.17]]);ring(ctx,oct(W,1.96),[[0,g+.16],[0,g+.28]]);
  // on four sides a granite wall between two gabled buttresses, a sill sloping out from it
  for(let k=0;k<4;k++){const V=face(x,y,hd+k*90);B.m=MAT.GRANITE;B.c=GR;B.bake=true;ring(ctx,rect(V,.62,.1,0,1.46),[[0,g+.27],[0,g+.74]]);B.bake=false;
    {const v=(u,w,h)=>{const p=V(u,w),n=V(0,1);return B.v(p[0],p[1],g+h,(n[0]-x)*.6,(n[1]-y)*.6,.8,u,w)},a=v(-.58,1.95,.2),b=v(.58,1.95,.2),c=v(.58,1.54,.5),d=v(-.58,1.54,.5);B.tri(a,b,c);B.tri(a,c,d)}
    for(const s of[-1,1]){const Q=face(x,y,hd+k*90+s*22.5),f=new Frame([Q(.2,2.07),Q(-.2,2.07)]),e=.16;f.R=null;const r=new Frame([Q(.2,1.3),Q(.2,2.07)]),l=new Frame([Q(-.2,2.07),Q(-.2,1.3)]);r.R=l.R=null;for(const q of[r,l]){B.panel(q,0,q.L,g+.1,g+.45);B.q(q,[0,g+.45,0],[q.L,g+.45,0],[q.L,g+.69,-.2],[0,g+.69,-.2],[0,.64,.77],'f')}B.panel(f,0,.4,g+.1,g+.45);{const a=B.fv(f,0,g+.45,0,0,0,1,0,.45,1),b=B.fv(f,.4,g+.45,0,0,0,1,.4,.45,1),c=B.fv(f,.2,g+.69,0,0,0,1,.2,.69,1);B.tri(a,b,c)}}
    // the middle shaft of the two lights
    const p=[[.115,.27],[.115,.74],[.09,.78],[.1,.8],[.1,.9],[.06,.96],[.056,1],[.054,2.18]],m=V(0,1.43);B.m=MAT.PLAIN;B.c=[122,120,118];B.lathe(m[0],m[1],p.map(q=>[q[0],g+q[1]]),10)}
  // eight piers: a granite drum, a red base, four clustered shafts of Devonshire marble
  for(let k=0;k<8;k++){const a=(22.5+k*45)*R,u=Math.sin(a)*1.61,v=Math.cos(a)*1.61;B.bake=true;L(u,v,[[.245,.27],[.245,.9],[.235,.94]],16,GR,MAT.GRANITE);B.bake=false;disc(u,v,.24,.94,PINKM,16);L(u,v,[[.235,.93],[.24,.97],[.215,1],[.215,1.06],[.235,1.085],[.2,1.12],[.14,1.14]],16,PINKM);
    for(let j=0;j<4;j++){const b=a+(45+j*90)*R;L(u+Math.sin(b)*.108,v+Math.cos(b)*.108,[[.088,1.1],[.083,1.16],[.082,2.2]],low?6:10,RED)}L(u,v,[[.09,1.1],[.09,2.2]],6,[84,44,42])}
  // the great middle shaft over its four granite basins
  B.bake=true;L(0,0,[[.3,.27],[.27,.34],[.27,.55],[.42,.72]],16,GR,MAT.GRANITE);B.bake=false;for(let j=0;j<4;j++){const a=(45+j*90)*R,u=Math.sin(a)*.32,v=Math.cos(a)*.32;L(u,v,[[.1,.5],[.24,.6],[.31,.72],[.32,.8],[.3,.82],[.27,.8],[.22,.74]],16,GR,MAT.GRANITE);B.flag=8;disc(u,v,.27,.765,[60,92,96],14);B.flag=0}
  L(0,0,[[.36,.78],[.36,.86],[.3,.9],[.3,1.06],[.27,1.1],[.245,1.13],[.24,2.2]],16,[134,134,134]);for(let j=0;j<4;j++){const a=j*90*R;L(Math.sin(a)*.29,Math.cos(a)*.29,[[0,.9],[.06,.94],[.075,1],[.055,1.06],[0,1.09]],8,PINKM)}
  // spire
  B.bake=true;B.m=MAT.PLAIN;for(const[a,b,c]of ENAMEL){B.c=c;const H=[a,...SPIRE.map(q=>q[0]).filter(h=>h>a+.02&&h<b-.02),b],r=S(a);ring(ctx,oct(W,r),H.map(h=>[S(h)-r,g+h]),{top:b>10.2?1:0})}B.bake=false;
  for(const h of[5.92,6.88,8.37,9.19]){B.c=OCHRE;ring(ctx,oct(W,S(h)),[[0,g+h-.05],[.05,g+h-.035],[.06,g+h],[.045,g+h+.03],[-.02,g+h+.055]],{top:0})}
  for(let k=0;k<8;k++){const a=(22.5+k*45)*R,sa=Math.sin(a),ca=Math.cos(a),w=.042,P=(o,t,h)=>W(sa*o+ca*t,ca*o-sa*t),O=W(0,0),N=(o,t)=>{const p=W(sa*o+ca*t,ca*o-sa*t);return[p[0]-O[0],p[1]-O[1]]},nr=N(1,0),nl=N(0,-1),nt=N(0,1);B.c=[126,108,80];
    const H=SPIRE.map(q=>q[0]).filter(h=>h<=9.8);for(let i=0;i<H.length-1;i++){const q=[H[i],H[i+1]].map(h=>{const o=S(h)*c8;return[o-.02,o+.045,h]});for(const[t0,o0,t1,o1,n]of[[-w,1,w,1,nr],[-w,0,-w,1,nl],[w,1,w,0,nt]]){const v=(e,t,o)=>{const p=P(e[o],t);return B.v(p[0],p[1],g+e[2],n[0]*.95,n[1]*.95,.25,t,e[2])},A=v(q[0],t0,o0),b=v(q[0],t1,o1),c=v(q[1],t1,o1),d=v(q[1],t0,o0);B.tri(A,b,c);B.tri(A,c,d)}}
    B.c=[132,125,110];for(const h of[6.05,7,7.67,8.42,9.24]){const o=S(h)*c8,z=.6+.4*S(h)/1.2,C=(d,P,n)=>{const p=W(sa*(o+d),ca*(o+d));B.lathe(p[0],p[1],P.map(e=>[e[0]*z,g+h+e[1]*z]),n)};C(.07,[[0,-.1],[.045,-.05],[.05,.02],[0,.07]],6);C(.13*z,[[0,-.02],[.06,.03],[.065,.07],[.03,.12],[0,.13]],low?5:7)}}
  // blue stars on the lowest band, two to a face
  B.c=[44,52,98];for(let k=0;k<8;k++){const V=face(x,y,hd+k*45),h=5.56,o=S(h)+.012,sl=(S(5.8)-S(5.34))/.46;for(const s of[-1,1]){const v=(r,a,d)=>{const t=r*Math.cos(a)*.95,p=V(s*.23+r*Math.sin(a),o+d+sl*t),n=V(0,1);return B.v(p[0],p[1],g+h+t,(n[0]-x)*.95,(n[1]-y)*.95,.25,r,a)},m=v(0,0,.05);for(let i=0;i<12;i++){const a=i*30*R;B.tri(m,v(i%2?.06:.13,a,0),v(i%2?.13:.06,a+30*R,0))}}}
  L(0,0,[[.1,10.1],[.11,10.2],[.17,10.25],[.11,10.31],[.06,10.37],[.055,10.5],[.1,10.54],[.18,10.58],[.17,10.63],[.05,10.67],[.05,10.78],[.12,10.82],[.2,10.87],[.19,10.92],[.05,10.96],[.055,11.03],[.14,11.1],[.24,11.16],[.22,11.22],[.1,11.27],[0,11.3]],8,[132,126,112])}
export const SC=[
  // Sir George Frampton, 1912: the stump rises straight from a low stone kerb, its front to the path and the Long Water
  {k:'sc_peterpan',at:[-3698.12,-130.52],hd:78,h:.16,r:2.2,post:1.3,look:PARK,foot(ctx,x,y,g){const B=start(ctx,x,y,MAT.YORK,YORKC);ring(ctx,oct(face(x,y,78),1.28),[[0,g-.3],[0,g+.13],[-.03,g+.16]])}},
  // G. F. Watts, 1907: a great block of grey granite in the long oval where the avenues meet
  {k:'sc_physenergy',at:[-3864.6,-336.43],hd:157,h:2.28,r:3.2,post:2,look:BRONZE,foot(ctx,x,y,g){const W=face(x,y,157),B=start(ctx,x,y,MAT.GRANITE,GREY);ring(ctx,rect(W,1.22,2.32),[[0,g-.35],[0,g+.2],[-.04,g+.24]]);ring(ctx,rect(W,.98,2.08),[[0,g+.24],[0,g+.52],[-.07,g+.6]]);ring(ctx,rect(W,.9,2.),[[0,g+.6],[-.03,g+1.14],[-.045,g+1.15],[-.045,g+1.165],[-.03,g+1.175],[-.06,g+1.72],[-.075,g+1.73],[-.075,g+1.745],[-.06,g+1.755],[-.09,g+2.27]]);B.bake=false;
    B.m=MAT.PLAIN;B.c=[70,62,48];const F=new Frame([W(.865,.42),W(.865,-.42)].reverse());F.R=null;B.box(F,0,F.L,g+1.24,g+1.66,0,.02);line(ctx,(u,v)=>W(u,v),.4,.888,g+1.55,.075,'PHYSICAL ENERGY',[176,160,118],1);line(ctx,W,.4,.888,g+1.42,.06,'G. F. WATTS O.M. R.A.',[176,160,118],1);line(ctx,W,.4,.888,g+1.32,.05,'1817 – 1904',[176,160,118],1)}},
  // Adrian Jones, 1924, set up again here in 1961: the steps up from Serpentine Road lead straight to it, its stone screen stands behind
  {k:'sc_cavalry',at:[-2274,-568.1],hd:257,h:2.3,r:4.6,post:2.1,look:BRONZE,foot(ctx,x,y,g){const W=face(x,y,257),B=start(ctx,x,y,MAT.ASHLAR,PORT);
    ring(ctx,rect(W,1.5,2.15),[[0,g-.5],[0,g+.17],[-.02,g+.19]]);ring(ctx,rect(W,1.16,1.8),[[0,g+.19],[0,g+.38],[-.02,g+.4]]);ring(ctx,rect(W,.84,1.46),[[0,g+.4],[0,g+.58],[-.03,g+.66],[-.07,g+.7],[-.1,g+.74],[-.1,g+1.74],[-.06,g+1.78],[-.06,g+1.8],[-.12,g+1.82],[-.12,g+2.18],[-.06,g+2.2],[-.06,g+2.25],[-.16,g+2.3]]);
    // the screen
    ring(ctx,rect(W,3.1,.5,0,-3.6),[[0,g-.6],[0,g+.32],[-.04,g+.38]]);ring(ctx,rect(W,2.8,.3,0,-3.6),[[0,g+.38],[0,g+2.62],[.05,g+2.66],[.09,g+2.74],[.09,g+2.86],[0,g+2.94]]);B.bake=false;
    B.m=MAT.PLAIN;B.c=DARK;{const F=new Frame([W(1.9,-3.3),W(-1.9,-3.3)]);F.R=null;B.box(F,0,F.L,g+.62,g+2.12,0,.05);B.mould(F,0,F.L,[[.05,g+.58],[.09,g+.6],[.09,g+.66],[.05,g+.68]]);B.mould(F,0,F.L,[[.05,g+2.06],[.09,g+2.08],[.09,g+2.14],[.05,g+2.16]])}
    const S=(u,v)=>W(u,v-3.3);line(ctx,S,2.6,0,g+2.38,.24,'CAVALRY OF THE EMPIRE',CUT);if(!B.low){line(ctx,S,1.8,.05,g+1.96,.13,'1914   1919',BRLET);['1ST AND 2ND LIFE GUARDS · ROYAL HORSE GUARDS','DRAGOON GUARDS · DRAGOONS · HUSSARS · LANCERS','THE YEOMANRY REGIMENTS','THE INDIAN CAVALRY','THE AUSTRALIAN LIGHT HORSE','THE CANADIAN CAVALRY','THE NEW ZEALAND MOUNTED RIFLES','THE SOUTH AFRICAN MOUNTED RIFLES'].forEach((t,i)=>line(ctx,S,1.75,.05,g+1.78-i*.14,.09,t,BRLET))}
    lines(ctx,W,.7,1.36,g+1.58,.085,1.45,['ERECTED BY THE','CAVALRY OF THE EMPIRE','IN MEMORY OF COMRADES','WHO GAVE THEIR LIVES','IN THE WAR 1914 – 1919','ALSO IN THE WAR','1939 – 1945'],CUT);
    // a band of galloping horsemen in low relief runs round under the top
    B.c=DARK;B.m=MAT.PLAIN;const P=rect(W,.72,1.34);P.forEach((p,i)=>{const F=new Frame([p,P[(i+1)%4]],1,1);F.R=null;B.c=DARK;B.mould(F,0,F.L,[[0,g+1.82],[.025,g+1.84],[.025,g+2.16],[0,g+2.18]]);if(B.low)return;const n=Math.round(F.L/.4);B.c=[104,94,72];for(let k=0;k<n;k++)raised(ctx,F,RIDER,(k+.5)*F.L/n,g+1.845,.345,.025,.017)})}},
  // John Gibson, 1836: marble, turned to the road with the river behind him
  {k:'sc_huskisson',at:[-753.5,-2686.5],hd:343,h:1.53,r:2.2,post:1.2,look:MARBLE,foot(ctx,x,y,g){const W=face(x,y,343),B=start(ctx,x,y,MAT.YORK,YORKC);ring(ctx,rect(W,1.02,.96),[[0,g-.3],[0,g+.03]]);B.m=MAT.ASHLAR;B.c=[196,192,182];
    ring(ctx,rect(W,.9,.84),[[0,g],[0,g+.13]]);ring(ctx,rect(W,.79,.73),[[0,g+.13],[0,g+.365]]);ring(ctx,rect(W,.68,.62),[[0,g+.365],[0,g+.6]]);ring(ctx,rect(W,.573,.51),[[0,g+.6],[0,g+.735],[-.02,g+.765],[-.045,g+.785]]);
    ring(ctx,rect(W,.497,.433),[[0,g+.78],[-.003,g+1.37],[-.02,g+1.385],[-.045,g+1.39]]);ring(ctx,rect(W,.415,.367),[[0,g+1.38],[0,g+1.545]]);B.bake=false;lines(ctx,W,.47,.435,g+1.17,.075,1.5,['WILLIAM HUSKISSON',['STATESMAN',.8],['BORN 1770  DIED 1830',.7]],[104,98,88])}},
  // Georges Malissard, 1930: a copy of his Foch at Cassel, at the south tip of the gardens, looking over the street to the station
  {k:'sc_foch',at:[-1571.8,-1489.02],hd:115,h:2.56,r:3.4,post:1.7,look:BRONZE,foot(ctx,x,y,g){const W=face(x,y,115),B=start(ctx,x,y,MAT.ASHLAR,PORT),n=12;ring(ctx,rect(W,1.5,2.95),[[0,g-.3],[0,g+.17],[-.02,g+.19]]);ring(ctx,bow(W,1.1,1.78,.86,n),[[0,g+.19],[0,g+.42],[-.05,g+.5],[-.11,g+.54]]);
    ring(ctx,bow(W,.97,1.74,.76,n),[[0,g+.52],[-.02,g+1.84],[.02,g+1.88],[.06,g+1.96],[.07,g+2.03],[.02,g+2.05]]);ring(ctx,bow(W,.69,1.5,.55,n),[[0,g+2.04],[0,g+2.53],[-.03,g+2.565]]);B.bake=false;
    for(const s of[1,3]){line(ctx,W,1.6,.958,g+1.58,.26,'FOCH',CUT,s);lines(ctx,W,1.6,.968,g+1.22,.13,1.5,['I AM CONSCIOUS OF HAVING SERVED ENGLAND','AS I SERVED MY OWN COUNTRY'],CUT,s)}}},
  // Edwin Russell and Lorne McKean, 1970: an S-shaped scroll balanced on a round domed plinth, its text to the crossing of the paths
  {k:'sc_suffragette',at:[-840.3,-1293.7],hd:55,h:.755,r:1.5,post:.75,look:SCROLL,foot(ctx,x,y,g){const W=face(x,y,55),B=start(ctx,x,y,MAT.YORK,YORKC),n=32,o=r=>[...Array(n)].map((_,i)=>{const a=-i/n*360*R;return W(r*Math.sin(a),r*Math.cos(a))});
    ring(ctx,o(1.15),[[0,g-.3],[0,g+.06],[-.02,g+.08]]);B.m=MAT.PLAIN;B.c=PORT;ring(ctx,o(.54),[[0,g+.07],[-.02,g+.37],[0,g+.38],[-.025,g+.625],[-.045,g+.63],[-.045,g+.67],[-.09,g+.715],[-.18,g+.75],[-.3,g+.775],[-.45,g+.787]]);B.bake=false}},
  // Giovanni Fontana after Scheemakers, 1874, in the middle of Leicester Square: marble, on a square pedestal with a dolphin at each corner, in a round basin
  {k:'sc_shakespeare',at:[-519.32,64.14],hd:180,h:2.5,r:3.9,post:3.75,look:MARBLE,more:[45,135,225,315].map(a=>({k:'sc_dolphin',dx:1.07*Math.sin(a*R),dy:1.07*Math.cos(a*R),h:.8,hd:a})),foot(ctx,x,y,g){const W=face(x,y,180),B=start(ctx,x,y,MAT.GRANITE,GREY),n=32,C=[204,200,190];
    apron(ctx,x,y,3.5,8.6,n,MAT.YORK,[158,152,140]);B.m=MAT.GRANITE;B.c=GREY;ring(ctx,round(x,y,3.55,n),[[0,g-.7],[0,g+.34],[.05,g+.38],[.05,g+.5],[.02,g+.52]],{top:0});{const A=round(x,y,3.57,n),I=round(x,y,3.16,n);for(let i=0;i<n;i++){const j=(i+1)%n,v=(q,h)=>B.v(q[0],q[1],h,0,0,1,q[0],q[1]),a=v(A[i],g+.52),b=v(A[j],g+.52),c=v(I[j],g+.52),d=v(I[i],g+.52);B.tri(a,b,c);B.tri(a,c,d);const F=new Frame([I[j],I[i]]);F.R=null;B.panel(F,0,F.L,g-.1,g+.52)}}
    ring(ctx,round(x,y,2.05,n),[[0,g+.2],[0,g+.56],[-.03,g+.6]]);ring(ctx,round(x,y,1.72,n),[[0,g+.6],[0,g+.77],[-.03,g+.8]]);
    B.m=MAT.PLAIN;B.c=C;ring(ctx,rect(W,.93,.86),[[0,g+.8],[0,g+.98],[-.04,g+1.02],[-.07,g+1.06],[-.13,g+1.1],[-.13,g+2.08],[-.10,g+2.1],[-.10,g+2.14],[-.05,g+2.18],[.03,g+2.25],[.05,g+2.3],[.05,g+2.38],[-.02,g+2.41],[-.02,g+2.5]]);B.bake=false;
    B.flag=8;B.c=[70,112,116];B.poly(round(x,y,3.2,n),[],g+.37,1,ctx.triF);B.flag=0;lines(ctx,W,.7,.733,g+1.72,.11,1.7,['WILLIAM','SHAKESPEARE',['1564 – 1616',.75]],[120,114,102])}},
  // Sir John Steell, 1884: on a tree stump with his quill, the plough at his side; grey Aberdeen granite
  {k:'sc_burns',at:[54.15,-147.94],hd:140,h:1.765,r:2.2,post:1.35,look:BRONZE,foot(ctx,x,y,g){const W=face(x,y,140),B=start(ctx,x,y,MAT.GRANITE,GREY);ring(ctx,rect(W,1.1,1.24),[[0,g-.3],[0,g+.155],[-.02,g+.175]]);ring(ctx,rect(W,.862,1.01),[[0,g+.17],[0,g+.44],[-.03,g+.47],[-.09,g+.5],[-.115,g+.55],[-.135,g+.6],[-.19,g+.63],[-.2,g+.66]]);
    ring(ctx,rect(W,.655,.803),[[0,g+.65],[0,g+1.41],[.03,g+1.43],[.035,g+1.46],[.06,g+1.5],[.115,g+1.54],[.125,g+1.55],[.125,g+1.61],[.145,g+1.63],[.15,g+1.69],[.10,g+1.71],[.015,g+1.765]]);B.bake=false;
    B.m=MAT.PLAIN;B.c=[64,58,46];ring(ctx,rect(W,.655,.815),[[0,g+1.74],[0,g+1.77]]);lines(ctx,W,.6,.806,g+1.3,.095,1.35,['ROBERT BURNS',['1759 – 1796',.75],['THE POETIC GENIUS OF MY COUNTRY',.66],['FOUND ME AT THE PLOUGH AND THREW',.66],['HER INSPIRING MANTLE OVER ME',.66]],[60,58,56])}},
  // Cecil Brown, 1921: a small bronze of a trooper on his camel over a Portland stone plinth with two reliefs (they belong to the figure's mesh)
  {k:'sc_camelcorps',at:[64.23,-157.54],hd:55,h:1.745,r:1.6,post:.75,look:BRONZE,foot(ctx,x,y,g){const W=face(x,y,55),B=start(ctx,x,y,MAT.YORK,YORKC);ring(ctx,rect(W,.62,.8),[[0,g-.3],[0,g+.03]]);B.m=MAT.PLAIN;B.c=[192,187,172];
    ring(ctx,rect(W,.391,.557),[[0,g],[0,g+.655],[-.012,g+.67],[-.045,g+.72],[-.068,g+.75],[-.073,g+.77]]);ring(ctx,rect(W,.317,.477),[[0,g+.765],[0,g+1.675],[-.045,g+1.735],[-.05,g+1.745]]);ring(ctx,rect(W,.185,.285,0,-.045),[[0,g+1.73],[0,g+1.765]]);B.bake=false;
    B.c=DARK;for(const s of[0,2]){const q=(u,v)=>s?W(-u,-v):W(u,v),F=new Frame([q(.262,.477),q(-.262,.477)]);F.R=null;B.c=DARK;B.box(F,0,F.L,g+.915,g+1.588,0,.012);lines(ctx,W,.25,.489,g+1.5,.05,1.5,['IMPERIAL','CAMEL CORPS'],BRLET,s)}
    lines(ctx,W,.54,.392,g+.55,.05,1.4,['TO THE GLORIOUS AND IMMORTAL MEMORY','OF THE OFFICERS, N.C.O.s AND MEN OF THE','IMPERIAL CAMEL CORPS, BRITISH, AUSTRALIAN,','NEW ZEALAND, INDIAN, WHO FELL IN ACTION','OR DIED OF WOUNDS AND DISEASE IN EGYPT,','SINAI AND PALESTINE, 1916, 1917, 1918'],CUT,3);
    lines(ctx,W,.54,.392,g+.57,.05,1.35,['ENGAGEMENTS',['1916',.9],['ROMANI · BAHARIA · MAZAR · DAKHLA · MAGHDABA',.9],['1917',.9],['RAFA · HASSANA · GAZA · SANA REDOUBT · BEERSHEBA',.9],['BIR KHU WEILFE · HILL 265',.9],['1918',.9],['AMMAN · JORDAN VALLEY · MUDAWAR',.9]],CUT,1)}},
  // Sir William Goscombe John, 1903: the bust on a tapering pillar of granite, and Music in bronze weeping against it; towards his theatre
  {k:'sc_sullivan',at:[203.49,-34.99],hd:320,h:0,r:2.4,post:1.15,look:BRONZE,foot(ctx,x,y,g){const V=face(x,y,320),W=(u,v)=>V(u+.005,v-.084),S=(w,a,b)=>ring(ctx,rect(W,w,w),[[0,g+a],[0,g+b-.01],[-.01,g+b]]),B=start(ctx,x,y,MAT.GRANITE,GREY),w0=SULL[0][1],D=h=>{let i=1;while(SULL[i][0]<h)i++;const[a,p]=SULL[i-1],[b,q]=SULL[i];return p+(q-p)*(h-a)/(b-a)};
    ring(ctx,rect(V,1.186,1.186),[[0,g-.3],[0,g+.085],[-.008,g+.095]]);S(.913,.09,.218);S(.583,.21,.567);ring(ctx,rect(W,w0,w0),SULL.map(([h,w])=>[w-w0,g+h]));B.bake=false;
    const t=(h,s,T,side)=>line(ctx,W,D(h)*.96,D(h)+.011,g+h,s,T,[58,55,52],side);['IS LIFE A BOON?','IF SO, IT MUST BEFALL','THAT DEATH, WHENE’ER HE CALL,','MUST CALL TOO SOON.'].forEach((T,i)=>t(1.72-i*.1,.05,T,1));t(1.28,.036,'W. S. GILBERT',1);
    for(const s of[2,3]){t(1.7,.075,'ARTHUR',s);t(1.58,.075,'SULLIVAN',s);t(1.44,.05,'1842 – 1900',s)}}},
  // Caius Gabriel Cibber, 1681: what the weather has left of him, his back to the little timbered house in the middle of Soho Square
  {k:'sc_charles',at:[-673.33,627.08],hd:336,h:.47,r:2.2,post:.8,look:WORN,foot(ctx,x,y,g){const W=face(x,y,336),B=start(ctx,x,y,MAT.YORK,[128,124,116]);ring(ctx,rect(W,1.05,1.05),[[0,g-.3],[0,g+.02]]);B.m=MAT.PLAIN;B.c=[134,120,90];
    ring(ctx,rect(W,.6,.607),[[0,g],[0,g+.1],[-.025,g+.13],[-.07,g+.14]]);ring(ctx,rect(W,.398,.456),[[0,g+.13],[0,g+.33],[.02,g+.345],[.055,g+.365],[.06,g+.38],[.06,g+.43],[.045,g+.45],[.02,g+.455],[.01,g+.475]]);B.bake=false;
    B.c=[34,46,44];{const F=new Frame([W(.235,.456),W(-.235,.456)]);F.R=null;B.box(F,0,F.L,g+.14,g+.325,0,.06)}line(ctx,W,.22,.518,g+.275,.055,'CHARLES II',[196,194,180]);line(ctx,W,.22,.518,g+.205,.03,'BY CAIUS GABRIEL CIBBER',[196,194,180])}},
  // Samuel Sanders Teulon and Charles Buxton, 1865, moved here in 1957: a fountain for the end of slavery; the stone crown comes from the scan, a bay at a time
  {k:'sc_buxton',at:[-154.5,-1518.5],hd:5,h:0,r:4.2,post:2.15,look:CROWN,more:[...[90,180,270].map(a=>({k:'sc_buxton',dx:0,dy:0,hd:5+a})),...[45,135,225,315].map(a=>({k:'sc_buxtonb',dx:0,dy:0,hd:5+a}))],foot(ctx,x,y,g){apron(ctx,x,y,2.3,3.9,32,MAT.YORK,[156,150,138]);buxton(ctx,x,y,g,5)}},
  // John Hanning Speke, by Philip Hardwick, 1866: an obelisk of polished red granite, all of it plain, so drawn here from the scan's measurements (1 unit of the scan = .74 m)
  {at:[-3925.7,-87.9],hd:256,r:3.4,post:1.75,foot(ctx,x,y,g){const q=.74,W=face(x,y,256),B=start(ctx,x,y,MAT.YORK,YORKC);apron(ctx,x,y,1.5,3,40,MAT.YORK,[150,144,130]);B.bake=true;B.m=MAT.PLAIN;B.c=[98,74,68];
    const S=(w,P,o)=>ring(ctx,rect(W,w*q,w*q),P.map(p=>[(p[0]-w)*q,g+p[1]*q]),o);
    S(2.05,[[2.05,-.3],[2.05,.27],[2.03,.3]]);S(1.69,[[1.69,.29],[1.6,.67],[1.57,.71]]);S(1.25,[[1.25,.7],[1.15,1.08],[1.12,1.12]]);S(.83,[[.83,1.11],[.825,1.16],[.8,1.19],[.775,2.13],[.76,2.17],[.73,2.19]]);S(.64,[[.64,2.18],[.63,2.23],[.545,2.57],[.52,2.61]]);
    S(.43,[[.43,2.6],[.392,4.25],[.35,6.25],[.305,7.9],[.262,9.0],[.235,9.22],[.16,9.58],[.085,9.82],[.01,10]]);B.bake=false;
    const T=(h,z,t)=>line(ctx,W,.775*q,.795*q,g+h*q,z,t,[196,176,150]);T(2.0,.075,'IN MEMORY OF');T(1.815,.125,'SPEKE');T(1.565,.07,'VICTORIA NYANZA');T(1.42,.07,'AND THE NILE');T(1.27,.07,'1864')}},
  // King's Reach, 1936: a granite pylon astride the river wall, a bronze tablet on each face, a boy and a river god's mask at each end. Only the land side is in the scan, so the river side repeats it
  {k:'sc_reach',at:[749.58,117.62],hd:357,h:0,r:2.6,post:0,look:BRONZE,more:[0,180].map(a=>({k:'sc_reacharms',dx:0,dy:0,hd:357+a})),foot(ctx,x,y,g){const q=.44,B=start(ctx,x,y,MAT.ASHLAR,[150,146,137]),S=(W,w,d,P,o)=>ring(ctx,rect(W,w*q,d*q),P.map(p=>[p[0]*q,g+p[1]*q]),o),W=face(x,y,357);
    S(W,3.6,.89,[[.13,-6],[.13,.55],[.1,.63],[0,.8],[0,3.55]]);
    S(W,2.45,1.17,[[.13,-6],[.13,.55],[.1,.63],[0,.8],[0,7.0],[.04,7.03],[.04,7.07],[.1,7.16],[.1,7.33],[-.02,7.38],[-.02,7.62],[.0,7.68],[.04,7.76],[.07,7.9],[.085,8.2],[.06,8.26],[-.02,8.3],[-.03,8.72],[-.1,8.78]]);
    B.bake=false;for(const a of[0,180]){const V=face(x,y,357+a),F=new Frame([V(1.6*q,1.17*q),V(-1.6*q,1.17*q)]);F.R=null;const P=(s0,s1,h0,h1,d,c,m=MAT.PLAIN)=>{B.m=m;B.c=c;B.box(F,s0*q,s1*q,g+h0*q,g+h1*q,0,d*q,'flrt')};
      P(.04,3.16,2.1,6.45,.07,[40,40,37]);P(.14,3.06,6.45,7.08,.07,[40,40,37]);
      // the moulded frame round the tablet, and the field within it a little greener
      for(const[a0,a1,b0,b1]of[[.04,3.16,2.1,2.2],[.04,.13,2.2,6.45],[3.07,3.16,2.2,6.45],[.14,.23,6.38,7.0],[2.97,3.06,6.38,7.0],[.23,2.97,6.91,7.0]])P(a0,a1,b0,b1,.11,[54,52,46]);P(.2,3.0,2.27,6.34,.078,[43,45,42]);
      const T=(h,z,t)=>line(ctx,V,1.4*q,(1.17+.08)*q,g+h*q,z,t,[150,146,120]);T(6.0,.17,"KING'S REACH");['SO NAMED IN HONOUR OF','THE TWENTY-FIFTH YEAR','OF THE REIGN OF','KING GEORGE V'].forEach((t,i)=>T(5.25-i*.4,.085,t));T(3.3,.1,'1910   1935');
      // the little upright flutes of the frieze, clear of the arms
      B.c=[112,108,100];for(const s of[-1,1])for(let i=0;i<5;i++){const u=1.6-s*(1.4+i*.17)*1;P(u-.035,u+.035,7.42,7.59,.012,[120,116,108])}}}},
];
