// The building over Tottenham Court Road station: a tower with a cut corner between two lower blocks, black steel over stone bands, shops below, and the open corner with its escalators.
// Measured from street photographs (see CREDITS.txt). x east, y north, h metres above sea level.
import{MAT}from'./builder.js?v=87c20b03';
import{kit2,PI,cos,sin,hyp,mix,sh,lerp,unit,bare}from'./lm_tcrcorner_kit.js?v=87c20b03';
const BLK=[33,34,36],IRN=[46,46,47],DRK=[54,52,50],CRM=[201,191,174],PANE=[30,32,34],WHT=[194,206,211],BRZ=Object.assign([168,159,149],{mt:.8}),BLUE=[38,34,104],TILE=[196,210,202];
// ---- plan, seen from above; every front is walked with the street on the right
export const A=[-550.9,714.7],BB=[-559.4,723.25],R7=[-542.76,670.11],O1=[-590.2,722.4],O2=[-608.5,719.5];
const TE=[-547.88,669.09],TW=[-607.55,715.07],TS=[[-607.55,715.07],[-606.22,702.5],[-601.1,703.36],[-584.87,662.74],[-583.2,661.55],[-550.3,665.84],[-547.88,669.09]];
const SA=[-578.81,653.16],SB=[-544.9,667.28],SE=(()=>{const c=[-545.05,669.15],L=[];for(let i=1;i<4;i++){const t=(-68+i*19)*PI/180;L.push([c[0]+cos(t)*1.95,c[1]+sin(t)*1.95])}return[SB,...L,R7]})();
const SW=(()=>{const c=[-579.5,655.1],L=[];for(let i=1;i<4;i++){const t=(200+i*23)*PI/180;L.push([c[0]+cos(t)*2,c[1]+sin(t)*2])}return[[-581.5,654.5],...L,SA]})();
const LV=[33.9,37.5,41.4,45.3,49.12,52.95,56.78,60.6],TOP=62.8,LOW=47,G=25.13,SOF=28.1,BT=28.53,GT=32.35,D0=-.28;
// the open corner
const J0=4.35,J1=7.44,J2=9.13,P1=lerp(A,BB,J0/hyp(BB[0]-A[0],BB[1]-A[1])),WX=-566.84,EX=-557.3,BY=704.6,PY=716.2;
export const HALL=[P1,BB,[WX,723.1],[WX,BY],[EX,BY],[EX,715.1],[-554.9,716.64]];
const PIT=[[WX+.9,PY],[WX+.9,BY],[EX-1.1,BY],[EX-1.1,PY]];
const ins=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
export const inHall=(x,y)=>ins(HALL,x,y)&&!ins(PIT,x,y),hallDeck=(x,y)=>ins(HALL,x,y)?G:null;
export const OUTLINE=[A,BB,O1,O2,TW,TS[1],TS[2],TS[3],...SW,...SE];
export function newBuilding(ctx){
  const T=kit2(ctx),{B,low,set,pl,fr,at,sel,face,hi,clear,win,office,logo,lit,shape,line,vert,words,ring,wallOff,glow,tube}=T;let sd=3;const seed=()=>sd=(sd*37+59)&255;
  const wall=(a,b,y0,y1,res=1.05)=>fr(a,b,y0,y1,{res});
  // ---- the steel and stone front: P = where the uprights stand, ks = which storeys; each bay is mesh, two panes, mesh
  function front(F,P,ks,o={}){const a=P[0],z=P[P.length-1],n=P.length-1,top=o.top;at(F,(a+z)/2);
    const y=ks.map(k=>{const l=LV[k],s1=k?l+.95:34.5;return{k,l,s1,g1:k?s1+2.02:36.78,nx:LV[k+1]}});
    for(const q of y){const sp=o.cream?CRM:DRK,L2=Math.min(q.nx,top??99);
      // spandrel, jointed
      B.bake=true;if(low||o.plain){pl(sp);B.panel(F,a,z,q.l,q.s1,D0);}else for(let i=0;i<n;i++){const u=P[i]+.09,v=P[i+1]-.09,w=v-u,m=w>4?3:w>2.4?2:1;for(let j=0;j<m;j++){pl(sh(sp,.97+.05*((i*3+j*5+q.k)%4)/2));B.panel(F,u+w*j/m+(j?.012:0),u+w*(j+1)/m-(j<m-1?.012:0),q.l,q.s1,D0)}pl(BLK);B.panel(F,u,v,q.l,q.s1,D0-.02)}
      pl(sp);B.q(F,[a,q.s1,D0],[z,q.s1,D0],[z,q.s1,D0-.34],[a,q.s1,D0-.34],[0,1,0],'t',[1,1,.6,.6]);B.bake=false;
      for(let i=0;i<n;i++){const u=P[i],v=P[i+1],w=v-u,ty=o.pat?o.pat[i%o.pat.length]:'M',ml=ty==='R'?0:w*(ty==='L'?.27:.215),mr=ty==='L'?0:w*(ty==='R'?.27:.215);
        (i*5+q.k*7+(o.cream?2:0))%8<6?mirror(F,u+.05,v-.05,q.s1,q.g1,D0-.34):office(F,u+.05,v-.05,q.s1,q.g1,D0-.34,PANE,(i*7+q.k*3)%7?bare(seed()):seed(),.5);at(F,(a+z)/2);
        if(w>1.6){pl(IRN);if(ml)B.panel(F,u+.08,u+ml,q.s1+.44,q.g1,D0-.2);if(mr)B.panel(F,v-mr,v-.08,q.s1+.44,q.g1,D0-.2);
          if(!low){pl(PANE);if(w>3.6)line(F,(u+ml+v-mr)/2,q.s1,q.g1,.05,D0-.325);
            if(!o.plain)hi(()=>{const e=ctx.txt('▮▮▮▮▮▮▮▮▮','sans');if(e)for(let r=0;r<9;r++)for(const[s0,s1]of[[u+.16,u+ml-.05],[v-mr+.05,v-.16]])if(s1-s0>.2)T.sign(B,F,s0,s1,q.s1+.46+r*.172,q.s1+.46+r*.172+.15,D0-.19,e,[66,70,72]);B.flag=0})}}
        pl(BLK);B.panel(F,u,v,q.g1,L2-.3,D0-.2)}
      // the black beam over the windows with its two lips, and the two rails in front of the glass
      pl(BLK);B.bake=!low;if(low)B.panel(F,a,z,L2-.42,L2-.02,D0+.06);else{B.box(F,a,z,L2-.4,L2-.03,D0-.3,D0+.05,'fb');B.box(F,a,z,L2-.44,L2-.37,D0,D0+.2,'ftb');B.box(F,a,z,L2-.07,L2-.01,D0,D0+.2,'ftb')}B.bake=false;
      if(!low){for(const h of[.27,.5])B.box(F,a,z,q.s1+h-.035,q.s1+h+.035,D0+.06,D0+.13,o.plain?'f':'ftb')}else B.panel(F,a,z,q.s1+.3,q.s1+.44,D0+.08)}
    // uprights
    const y0=LV[ks[0]],y1=top??LV[ks[ks.length-1]+1];pl(BLK);B.bake=!low;for(let i=0;i<=n;i++){const s=P[i];if(o.skipEnd&&(i===0||i===n))continue;at(F,s);const c=Math.max(a+.09,Math.min(z-.09,s));if(low&&o.plain)B.panel(F,c-.1,c+.1,y0,y1,.0);else{B.box(F,c-.05,c+.05,y0,y1,D0-.34,-.03,'lr');B.box(F,c-.11,c+.11,y0,y1,-.05,0,'flr')}}B.bake=false}
  // coated glass: the sky in it, a little green
  let n9=0;const i9=()=>(n9=(n9*5+3)%16)%3;
  function mirror(F,a,z,h0,h1,d){set(MAT.PLAIN,i9()?[98,160,150]:[82,132,130],12);B.panel(F,a,z,h0,h1,d);B.flag=0}
  const step=(a,z,n)=>[...Array(n+1).keys()].map(i=>mix(a,z,i/n));
  // the deep beam over the shops, with its perforated panels
  const beam=(F,a,z,P)=>{at(F,(a+z)/2);pl(BLK);B.bake=true;B.box(F,a,z,GT,GT+.28,-.5,-.02,low?'fb':'ftb');B.box(F,a,z,33.55,LV[0],-.5,-.0,low?'f':'ftb');pl(IRN);B.panel(F,a,z,GT+.28,33.55,-.2);B.bake=false;if(low)return;pl(BLK);for(const s of P)B.box(F,s-.1,s+.1,GT+.28,33.55,-.2,-.05,'flr');
    hi(()=>{const Q=[a,...P.filter(s=>s>a+.3&&s<z-.3),z];for(let i=0;i<Q.length-1;i++){const e=ctx.txt('▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪▪','sans');if(e)for(let r=0;r<7;r++)T.sign(B,F,Q[i]+.16,Q[i+1]-.16,GT+.3+r*.128,GT+.3+r*.128+.15,-.19,e,[60,63,65])}B.flag=0})};
  // ---- frames
  const C=wall(R7,A,25,47.2),S=wall(A,BB,25,63.4),O=wall(BB,O1,25,47.2),OB=wall(O1,O2,25,47.2),TC=wall(TE,A,33,63.4),TO=wall(BB,TW,33,63.4);
  const CP=[0,6.01,11.93,17.85,23.78,29.63,35.6,40.55],OP=[5.74,12.3,18.2,24.3,30.85],OBP=[0,6.5,12.8,OB.L];
  front(C,CP,[0,1,2],{cream:1});front(O,OP,[0,1,2],{cream:1});front(OB,OBP,[0,1,2],{cream:1});
  const sp=S.L;front(S,step(0,sp,4),[0,1,2,3,4,5,6],{pat:['L','R']});
  const l=TC.L,tc=[0,...[6,5,4,3,2,1,0].map(i=>l-4.9-5.92*i).filter(s=>s>1.5),l],to=[0,...step(5.74,TO.L,7)];
  front(TC,tc.slice(-2),[0,1,2],{top:LV[3]});front(TO,to.slice(0,2),[0,1,2],{top:LV[3]});front(TC,tc,[3,4,5,6]);front(TO,to,[3,4,5,6]);
  // attic of the lower blocks: a strip of glass, and a black frame standing over it
  const attic=(F,a,z,P)=>{at(F,(a+z)/2);pl(BLK);B.panel(F,a,z,LV[3]-.05,LV[3]+.12,D0);for(let i=0;i<P.length-1;i++)for(const[u,v]of low?[[.04,.96]]:[[.04,.48],[.56,.97]])win(F,mix(P[i],P[i+1],u),mix(P[i],P[i+1],v),LV[3]+.1,46.1,D0-.15,4,PANE,bare(seed()));at(F,(a+z)/2);pl(BLK);B.panel(F,a,z,LV[3]+.1,LOW-.2,D0-.2);B.bake=true;B.box(F,a,z,LOW-.24,LOW,-.6,0,'ftb');B.bake=false;for(const s of P){const c=Math.max(a+.1,Math.min(z-.1,s));B.box(F,c-.1,c+.1,LV[3],LOW-.2,D0-.2,-.02,'flr')}};
  attic(C,0,40.55,CP);attic(O,5.74,30.85,OP);attic(OB,0,OB.L,OBP);
  // ends of the lower blocks against the tower: tall black fins
  const fin=(p,q)=>{const F=wall(p,q,33,47.2);at(F,F.L/2);pl(BLK);B.bake=true;B.panel(F,0,F.L,LV[0],LOW,0);B.bake=false};
  fin(C.at(40.55,0),[-551.3,C.at(40.55,0)[1]-.1]);{const p=O.at(5.74,0).slice(0,2),q=TO.at(5.7,-.4).slice(0,2);fin(q,p)}
  // ---- south side and back
  const later=[];
  {const F=wall(SA,SB,25,47.2),P=step(0,F.L,6);front(F,P,[0,1,2],{cream:1});attic(F,0,F.L,P);beam(F,0,F.L,P);later.push(()=>south(F,P));
    for(const Q of[SE,SW])for(let i=0;i<Q.length-1;i++){const f=wall(Q[i],Q[i+1],25,47.2,.8);front(f,[0,f.L],[0,1,2],{cream:1,skipEnd:1,plain:1});attic(f,0,f.L,[0,f.L]);at(f,f.L/2);beam(f,0,f.L,[]);if(Q===SE)win(f,0,f.L,G+.1,GT,-.45,2,PANE,bare(9));else{set(MAT.METAL,[58,58,60]);B.panel(f,0,f.L,G-.3,GT,-.1)}}
    const f=wall(SE[2],SE[3],25,32.4,.8);at(f,f.L/2);vert(f,'STARBUCKS',f.L/2,30.6,.5,.16,[236,240,236],'sans')}
  for(const[a,b,k,pn]of[[[-584.85,662.69],SW[0],[0,1,2],2],[TS[2],TS[3],[0,1,2,3,4,5,6],7],[TS[1],TS[2],[0,1,2,3,4,5,6],1],[TS[0],TS[1],[0,1,2,3,4,5,6],2],[TS[3],TS[4],[3,4,5,6],1],[TS[4],TS[5],[3,4,5,6],6],[TS[5],TS[6],[3,4,5,6],1]]){const F=wall(a,b,25,63.4,1.4),P=step(0,F.L,pn);front(F,P,k,{plain:1,cream:k.length===3});if(k[0]===0){set(MAT.METAL,[62,62,64]);B.bake=true;B.panel(F,0,F.L,G-.4,LV[0],-.1);B.bake=false}if(k.length===3)attic(F,0,F.L,P)}
  // ---- top of the tower: a strip of glass under the black edge
  for(const[F,P]of[[S,step(0,sp,4)],[TC,tc],[TO,to]]){at(F,F.L/2);pl(BLK);B.panel(F,0,F.L,LV[7]-.02,LV[7]+.3,D0);for(let i=0;i<P.length-1;i++)win(F,P[i]+.15,P[i+1]-.15,LV[7]+.3,LV[7]+1.25,D0-.1,4,PANE,bare(seed()));at(F,F.L/2);pl(BLK);B.panel(F,0,F.L,LV[7]+1.25,TOP-.2,D0-.12);B.bake=true;B.box(F,0,F.L,TOP-.3,TOP,-.7,0,'ftb');B.bake=false;if(!low)for(const s of P){const c=Math.max(.1,Math.min(F.L-.1,s));B.box(F,c-.1,c+.1,LV[7],TOP-.28,D0-.1,-.03,'flr')}}
  for(let i=0;i<TS.length-1;i++){const F=wall(TS[i],TS[i+1],60,63.4,1.4);at(F,F.L/2);pl(BLK);B.bake=true;B.panel(F,0,F.L,LV[7]-.02,TOP,D0);B.bake=false}
  const poly=(p,h,c)=>{const m=p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]);sel(...m);set(MAT.LEAD,c);B.bake=true;B.poly(p,[],h,1,ctx.triF);B.bake=false};
  poly([A,BB,...TS].reverse().reverse(),TOP-.25,[98,98,98]);
  {const q=(s,d)=>C.at(s,d).slice(0,2);poly([q(40.55,-.1),[-551,709.9],TE,TS[5],TS[4],TS[3],[-584.85,662.69],...SW,...SE],LOW-.12,[112,112,110]);poly([O.at(5.74,-.1).slice(0,2),O1,O2,TW,TO.at(5.74,0).slice(0,2)],LOW-.12,[112,112,110])}
  // plant on the roof, set back
  {const p=[[-560,712],[-598,708],[-585,672],[-556,676]];sel(-575,692);for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4],F=fr(a,b);set(MAT.METAL,[96,97,98]);B.bake=true;B.panel(F,0,F.L,TOP-.3,TOP+2.6,0);B.bake=false}poly(p,TOP+2.6,[120,120,118])}
  // ---------------------------------------------------------------- shops
  const GP=[2.7,11.5,20.3,29.6,38.4];
  beam(C,0,C.L,[2.9,6.01,8.9,11.93,14.9,17.85,20.8,23.78,26.7,29.63,32.6,35.6,38.4,41.9]);beam(S,0,S.L,step(0,S.L,4));beam(O,0,30.85,[2.9,5.74,9.3,12.3,15.2,18.2,21.9,24.3,27.5]);beam(OB,0,OB.L,OBP);
  // black uprights between the shops, and the plinth
  const pier=(F,s,w=.62)=>{at(F,s);pl(BLK);B.bake=true;B.box(F,s-w/2,s+w/2,G-.3,GT,-.62,-.02,'flr');B.bake=false;if(!low)for(const e of[-w*.28,w*.28])B.box(F,s+e-.05,s+e+.05,G,GT,-.02,.08,'flr')};
  // one glazed bay: [from,to,kind of display below,kind above]; doors stand back
  const bay=(F,a,z,Q,o={})=>{const c=(a+z)/2,m0=o.m0??28.45,m1=o.m1??29.62;at(F,c);pl(BLK);B.box(F,a,z,G-.3,G+.13,-.62,-.3,'ft');
    Q.forEach(q=>{const[u0,u1,k,up,sdn]=q,u=mix(a,z,u0),v=mix(a,z,u1);if(k==='door'){pl(BLK);for(const[x,n]of[[u,1],[v,-1]])B.q(F,[x,G,-1.5],[x,G,-.42],[x,m0,-.42],[x,m0,-1.5],[n,0,0],'s',[.4,.8,.8,.4]);B.q(F,[u,m0,-1.5],[v,m0,-1.5],[v,m0,-.42],[u,m0,-.42],[0,-1,0],'t',[.3,.3,.5,.5]);pl([96,94,90]);B.q(F,[u,G+.02,-1.5],[v,G+.02,-1.5],[v,G+.02,-.3],[u,G+.02,-.3],[0,1,0],'t',[.4,.4,.8,.8]);win(F,u,v,G+.05,m0,-1.5,5,PANE,sdn??7)}else win(F,u,v,G+.13,m0,-.46,k,PANE,sdn??seed());
      at(F,c);pl(BLK);B.panel(F,u,v,m0,m1,-.44);if(q[5]){pl(q[5]);B.panel(F,u+.08,v-.08,m0+(q[6]??.62),m1-.06,-.42)}win(F,u,v,m1,GT-.12,-.46,up??2,PANE,(sdn??seed())+5);at(F,c);pl(BLK);if(!low){for(const x of[u,v])B.box(F,x-.045,x+.045,k==='door'?m0:G,GT,-.46,-.34,'flr');B.box(F,u,v,m0-.04,m0+.04,-.46,-.36,'ftb');B.box(F,u,v,m1-.04,m1+.04,-.46,-.36,'ftb')}})};
  // posters on lit screens: a model against a plain ground, cut off at the edge
  const poster=(F,s0,s1,h0,h1,d,k)=>{const P={lilac:[[206,192,226],[226,188,164],[62,44,40],[242,238,240]],warm:[[206,176,142],[232,192,160],[48,34,30],[88,112,92]],sky:[[138,182,206],[190,136,102],[30,24,24],[236,234,226]],sand:[[222,206,188],[150,104,78],[26,22,22],[200,96,64]],blush:[[236,204,202],[236,204,202],0,0]}[k],w=s1-s0,h=h1-h0,ell=(x,y,a,b,n=low?8:16)=>[...Array(n).keys()].map(i=>{const t=i*2*PI/n;return[x+cos(t)*a,y+sin(t)*b]}),cl=q=>q.map(p=>[Math.max(s0,Math.min(s1,p[0])),Math.max(h0,Math.min(h1,p[1]))]),put=(c,q,z)=>lit(c,46,()=>shape(F,cl(q),d+.006*z));
    lit(P[0],56,()=>B.panel(F,s0,s1,h0,h1,d));if(!P[2])return;const x=s0+w*.52,u=Math.min(w*.3,h*.16),y=h0+h*.72;put(sh(P[0],.93),[[s0,h0],[s1,h0],[s1,h0+h*.3],[s0,h0+h*.36]],1);put(P[2],ell(x-u*.08,y+u*.22,u*.66,u*.86),2);put(sh(P[1],.9),[[x-u*.2,y-u*1.2],[x+u*.22,y-u*1.2],[x+u*.24,y-u*.3],[x-u*.24,y-u*.3]],3);
    put(P[3],[[x-u*1.35,h0],[x+u*1.3,h0],[x+u*1.42,y-u*2.6],[x+u*1.2,y-u*1.45],[x+u*.5,y-u*1.05],[x,y-u*1.3],[x-u*.5,y-u*1.05],[x-u*1.25,y-u*1.5],[x-u*1.5,y-u*2.6]],4);put(P[1],ell(x+u*.02,y,u*.46,u*.62),5);put(P[2],[[x-u*.5,y+u*.1],[x-u*.3,y+u*.5],[x+u*.16,y+u*.42],[x+u*.46,y+u*.2],[x+u*.34,y+u*.72],[x-u*.2,y+u*.82]],6);if(!low)put(sh(P[3],.82),[[x-u*.05,h0],[x+u*.02,h0],[x+u*.03,y-u*1.3],[x-u*.02,y-u*1.3]],6)};
  const uq=(F,c,y,r,d)=>{pl([226,22,34]);B.emis=70;for(const e of[-1,1])B.box(F,c+e*r*1.07-r,c+e*r*1.07+r,y-r,y+r,d-.25,d,'flrtb');B.emis=0;const L=[['ユニ','クロ'],['UNI','QLO']];L.forEach((t,i)=>t.forEach((w,j)=>{const e=ctx.fit(w,'heavy',i?120:110);if(e){B.emis=90;T.sign(B,F,c+(i?1:-1)*r*1.07-r*.86,c+(i?1:-1)*r*1.07+r*.86,y+(j?-.86:.02)*r,y+(j?-.02:.86)*r,d+.01,e,[255,255,255]);B.emis=0}}));B.flag=0};
  // a small flag sign standing out from an upright, read from along the street
  const flag=(F,s,y,w,h,c,f)=>{const a=F.at(s,.06).slice(0,2),b=F.at(s,.06+w).slice(0,2);for(const[p,q]of[[a,b],[b,a]]){const g=fr(p,q),n=[g.nx*.045,g.ny*.045],H=fr([p[0]+n[0],p[1]+n[1]],[q[0]+n[0],q[1]+n[1]]);at(H,w/2);pl(c);B.emis=40;B.panel(H,0,w,y,y+h,0);B.emis=0;f(H,w/2,y+h/2)}pl(c);B.box(F,s-.045,s+.045,y,y+h,.06+w-.01,.06+w,'ftb')};
  const uqf=(H,c,y)=>{['UNI','QLO'].forEach((t,j)=>{const e=ctx.fit(t,'heavy',120);if(e)T.sign(B,H,c-.19,c+.19,y+(j?-.24:.0),y+(j?0:.24),.01,e,[255,255,255])});B.flag=0};
  const red=[222,24,34],PALE=[206,216,212];
  // Charing Cross Road, from the south
  for(const s of GP)pier(C,s);pier(C,.1,.3);
  bay(C,.25,2.4,[[0,1,7,2,11,[178,172,148],.3]]);
  bay(C,3,11.2,[[0,.36,7,2,23,[178,172,148],.3],[.36,.67,'door',2,31],[.67,1,7,2,43,[178,172,148],.3]],{m0:28.3});logo(C,'Starbucks',7.25,28.95,1.15,1.15,-.38,BLK,[240,240,236]);flag(C,2.7,28.6,.5,.5,[24,66,48],(H,c,y)=>logo(H,'Starbucks',c,y,.44,.44,.01,[24,66,48],[240,240,236]));
  bay(C,11.8,20,[[0,.33,8,2,51],[.33,.67,'door',2,61],[.67,1,8,2,71]],{m0:28.3,m1:29.5});at(C,15.9);pl([196,208,196]);B.emis=18;B.panel(C,11.95,19.85,28.42,29.44,-.35);B.emis=0;words(C,'DONUTELIER',15.9,29.02,.62,-.34,[168,126,58],'deco');words(C,'DOUGHNUTS & COFFEE',15.9,28.62,.26,-.34,[168,126,58],'deco');
  [[11.95,14.55,'sand'],[14.65,17.2,'blush'],[17.3,19.85,'blush']].forEach(([a,b,k])=>poster(C,a,b,29.66,GT-.2,-.34,k));
  {const c=15.6,y=31;lit([176,104,52],50,()=>T.disc(C,c,y,.86,-.32,low?10:20));lit([226,150,140],50,()=>T.disc(C,c,y+.03,.74,-.315,low?10:20));lit([232,196,196],60,()=>T.disc(C,c,y,.27,-.31,low?8:14))}
  bay(C,20.6,29.3,[[0,.34,9,2,0],[.34,.68,'door',2,13],[.68,1,9,2,24]]);poster(C,20.8,23.4,G+.3,29.3,-.34,'sky');poster(C,26.7,29.1,G+.3,29.3,-.34,'warm');flag(C,20.3,29,.62,.62,red,uqf);flag(C,29.6,29,.62,.62,red,uqf);
  bay(C,29.9,38.1,[[0,.33,9,2,3,PALE],[.33,.67,'door',2,14],[.67,1,9,2,35,PALE]]);uq(C,34,29.05,.56,-.1);
  // Oxford Street, going west
  for(const s of[J2+.33,12.4,21.9])pier(O,s);pier(O,30.5,.7);pier(OB,7,.6);pier(OB,12.9,.6);pier(OB,OB.L-.3,.5);
  bay(O,9.8,12.1,[[0,1,9,2,3,PALE]]);bay(O,12.7,21.6,[[0,.32,9,2,35,PALE],[.32,.66,'door',2,46],[.66,1,9,2,3,PALE]]);uq(O,16.95,29.05,.56,-.1);flag(O,12.4,29,.62,.62,red,uqf);
  bay(O,22.2,30.15,[[0,.33,9,2,67],[.33,.67,'door',2,78],[.67,1,9,2,89]]);poster(O,22.4,24.1,G+.4,30,-.34,'lilac');poster(O,27.6,29.2,G+.6,30,-.34,'sand');flag(O,30.5,29,.62,.62,red,uqf);
  const fas=(F,a,z,c)=>{at(F,(a+z)/2);pl(c);B.bake=true;B.box(F,a,z,28.5,29.75,-.44,-.12,'ftb');B.bake=false};
  bay(OB,.3,6.7,[[0,.36,8,2,5],[.36,.64,'door',2,16],[.64,1,8,2,27]]);fas(OB,.35,6.65,[18,18,19]);logo(OB,'ALDO',3.5,29.12,2.9,.8,-.11,[18,18,19],[206,168,98],0,0);
  bay(OB,7.3,12.6,[[0,.3,8,2,38],[.3,.7,'door',2,49],[.7,1,8,2,50]]);fas(OB,7.35,12.55,[22,20,22]);logo(OB,'KIKO',9.95,29.12,3.4,.75,-.11,[22,20,22],[244,240,240],0,0);if(!low)hi(()=>{for(let i=0;i<14;i++)for(const a of[7.4,11.05])lit([236,216,222],50,()=>B.panel(OB,a+i*.1,a+i*.1+.05,G+.3,28.3,-.34))});
  bay(OB,13.2,OB.L-.6,[[0,.5,8,2,61],[.5,1,8,2,72]]);
  function south(F,P){const n=P.length-1;for(let i=0;i<=n;i++)pier(F,Math.max(.3,Math.min(F.L-.3,P[i])),.5);for(let i=0;i<n;i++){const a=P[i]+.28,z=P[i+1]-.28;if(i>3)bay(F,a,z,[[0,.5,7,2,i*9],[.5,1,7,2,i*11]]);else if(i===3){bay(F,a,z,[[0,.25,4,4,bare(7)],[.25,.75,'door',4,bare(8)],[.75,1,4,4,bare(7)]],{m0:28.2});words(F,'SOHO PLACE',(a+z)/2,29,.6,-.4,[222,218,206],'hum')}
      else{at(F,(a+z)/2);B.bake=true;set(MAT.SLABS,[196,184,164]);B.panel(F,a,z,G-.3,30.2,-.4);set(MAT.METAL,[60,60,62]);B.panel(F,a,z,30.2,GT,-.45);B.bake=false}}}
  for(const f of later)f();
  // ---------------------------------------------------------------- the station's corner
  const WFP=(F,a,z,n,h0,h1,d,c)=>{at(F,(a+z)/2);pl(sh(c,.5));B.panel(F,a,z,h0,h1,d-.02);for(let i=0;i<n;i++){pl(sh(c,.985+.03*(i%2)));B.panel(F,mix(a,z,i/n)+.012,mix(a,z,(i+1)/n)-.012,h0+.01,h1-.01,d)}},steel=(F,a,z,h0,h1,d,n=1)=>{at(F,(a+z)/2);pl([46,44,42]);B.panel(F,a,z,h0,h1,d-.02);const R=low?1:3;for(let i=0;i<n;i++)for(let j=0;j<R;j++){pl(sh(BRZ,.95+.07*((i+j)%2)));B.panel(F,mix(a,z,i/n)+.01,mix(a,z,(i+1)/n)-.01,mix(h0,h1,j/R)+.01,mix(h0,h1,(j+1)/R)-.01,d)}B.flag=0};
  const band=(F,a,z,t,c)=>{at(F,(a+z)/2);set(MAT.PLAIN,[176,178,180],12);B.bake=true;B.box(F,a,z,SOF,BT,-.3,-.04,'ftb');B.bake=false;B.flag=0;pl(BLUE);B.emis=16;B.panel(F,a,z,SOF+.03,BT-.035,-.03);B.emis=46;if(t)words(F,'TOTTENHAM COURT ROAD STATION',c,(SOF+BT)/2-.01,.43,-.018,[240,240,244],'sans',4.75);B.emis=0};
  B.bake=true;pl([60,60,60]);at(C,42);B.panel(C,38.7,C.L,G-.3,GT,-.16);at(S,2);B.panel(S,0,J0,G-.3,GT,-.16);at(O,8.3);B.panel(O,J1,J2,G-.3,GT,-.16);B.bake=false;
  WFP(C,38.75,42.55,2,BT,GT,-.1,WHT);WFP(C,43.75,C.L,1,BT,GT,-.1,WHT);at(C,43.1);pl([40,41,43]);B.panel(C,42.55,43.75,27.1,GT,-.14);if(!low)hi(()=>{pl([92,94,96]);for(let h=27.15;h<GT-.1;h+=.16)B.box(C,42.6,43.7,h,h+.05,-.13,-.05,'ft')});
  steel(C,38.75,42.55,G-.1,SOF,-.1,2);steel(C,42.55,43.75,G-.1,27.1,-.1);steel(C,43.75,C.L,G-.1,SOF,-.1);band(C,38.75,42.55);band(C,43.75,C.L);
  WFP(S,0,J0,2,BT,GT,-.1,WHT);steel(S,0,J0,G-.1,SOF,-.1,2);band(S,0,S.L,1,8.55);band(O,0,J2,1,4.2);WFP(O,J1,J2,1,BT,GT,-.1,WHT);steel(O,J1,J2,G-.1,SOF,-.1,1);
  // tall glass over the band, a dim wall with the same pattern behind it
  for(const[F,a,z,n]of[[S,J0,S.L,5],[O,0,J1,5]]){at(F,(a+z)/2);for(let i=0;i<n;i++)clear(F,mix(a,z,i/n)+.01,mix(a,z,(i+1)/n)-.01,BT,GT,-.12,[120,140,148]);pl([64,68,70]);if(!low)for(let i=0;i<=n;i++)line(F,Math.max(a+.02,Math.min(z-.02,mix(a,z,i/n))),BT,GT,.03,-.13)}
  const dim=(p,q,y0,y1,ao)=>{const F=fr(p,q);at(F,F.L/2);pl(sh(TILE,.8));B.panel(F,0,F.L,y0,y1,0,[ao,ao,ao*.7,ao*.7]);return F};
  {const p=S.at(J0,-.3).slice(0,2),c=S.at(S.L-1.1,-2.6).slice(0,2),e=O.at(J1,-.3).slice(0,2),q=S.at(J0,-2.6).slice(0,2),g=O.at(J1,-2.6).slice(0,2);dots(dim(q,c,SOF+.05,GT,.17),30.3,.17,1);dots(dim(c,g,SOF+.05,GT,.17),30.3,.17,1);dim(p,q,SOF+.05,GT,.12);dim(g,e,SOF+.05,GT,.12);sel(...c);pl([70,72,74]);face([[...p,BT-.05],[...S.at(S.L,-.3).slice(0,2),BT-.05],[...e,BT-.05],[...g,BT-.05],[...c,BT-.05],[...q,BT-.05]],[0,0,1],.3);pl([60,62,64]);face([[...p,GT-.02],[...S.at(S.L,-.2).slice(0,2),GT-.02],[...e,GT-.02],[...g,GT-.02],[...c,GT-.02],[...q,GT-.02]],[0,0,-1],.3)}
  // the pattern: black stripes cut to circles and lozenges, turn about, in a bed of pale glass tiles
  function dots(F,y,ao,rows=2){hi(()=>{pl([64,74,70]);for(let h=y+1.1-1.9*(rows-1)-1.9;h<y+1.9;h+=.62)if(h>G+.1&&h<(rows>1?SOF:GT))B.panel(F,0,F.L,h,h+.022,.006,[ao,ao,ao,ao])});
    for(let r=0;r<rows;r++){const y0=y-r*1.72,n=Math.floor((F.L-.2)/2.25),o=(F.L-n*2.25)/2;for(let i=0;i<n;i++){const c=o+(i+.5)*2.25,R=1.02,k=(i+r)%2,m=low?5:10;pl([22,24,26]);for(let j=0;j<m;j++){const u=-R+(j+.28)*2*R/m,v=u+R/m*1.05,w=(u+v)/2,t=k?R-Math.abs(w):Math.sqrt(Math.max(0,R*R-w*w)),t0=k?R-Math.abs(u):Math.sqrt(Math.max(0,R*R-u*u)),t1=k?R-Math.abs(v):Math.sqrt(Math.max(0,R*R-v*v)),lim=h=>Math.max(rows>1?G:SOF+.1,Math.min(rows>1?SOF-.02:GT,h));if(t<.05)continue;B.q(F,[c+u,lim(y0-t0),.008],[c+v,lim(y0-t1),.008],[c+v,lim(y0+t1),.008],[c+u,lim(y0+t0),.008],[0,0,1],'f',[ao,ao,ao,ao])}}}}
  hall();
  function hall(){const Z=[WX,723.1-.16],q=HALL;
    // floor, soffit
    const fl=(p,h,c,up,ao)=>{const m=p.reduce((a,v)=>[a[0]+v[0]/p.length,a[1]+v[1]/p.length],[0,0]);sel(...m);set(MAT.PLAIN,c);B.ao=ao;B.emis=14;B.poly(p,[],h,up,ctx.triF);B.emis=0;B.ao=1};
    const j0=S.at(J0,-.1).slice(0,2),b1=S.at(S.L,.0).slice(0,2),j1=O.at(J1,-.1).slice(0,2);
    {const a=lerp(j0,b1,0),I0=[j0[0]-1.3,j0[1]-1.3],I1=[b1[0]-.55,b1[1]-1.32],I2=[j1[0]+.02,j1[1]-1.3],gz=p=>[...p,Math.min(G,ctx.GH(...p)+.012)],g0=p=>[...p,Math.min(G,Math.max(G-.12,ctx.raw(p[0]+(p===j1?0:.5),p[1]+.5)+.012))];sel(...b1);pl([104,104,104]);face([g0(j0),g0(b1),[...I1,G],[...I0,G]],[0,0,1],[.62,.62,.38,.38]);face([g0(b1),g0(j1),[...I2,G],[...I1,G]],[0,0,1],[.62,.62,.38,.38]);fl([[-554.9,716.64],[EX,715.1],[EX,PY+.9],[WX,PY+.9],I2,I1,I0],G,[104,104,104],1,.36)}fl([[EX,715.1],[EX,BY],[EX-1.1,BY],[EX-1.1,PY],[WX+.9,PY],[WX+.9,BY],[WX,BY],[WX,PY+.9],[EX,PY+.9]],G,[92,92,92],1,.3);
    // the lighter mat across the way in
    {const o=p=>[p[0]-1.35,p[1]-1.35],a=o(lerp(j0,b1,.12)),b=o(lerp(j0,b1,.86));fl([a,[a[0]-1.6,a[1]-1.6],[b[0]-1.6,b[1]-1.6],b],G+.012,[150,150,146],1,.42)}
    fl([j0,b1,j1,[WX,BY],[EX,BY],[EX,715.1],[-554.9,716.64]],SOF+.04,[92,94,96],-1,.5);
    // lamps let into the soffit
    for(const[x,y]of[[-557.5,719],[-561,720.5],[-564.5,720.8],[-560,717.3],[-564.5,717],[-562,711.5],[-559.5,714]]){sel(x,y);lit([250,247,236],60,()=>T.bx(x,y,45,.9,.16,SOF-.02,SOF+.03,'b'));glow(x,y,SOF-.3,.7)}
    // walls
    const wl=(a,b,ao,k)=>{const F=fr(a,b,G,SOF,{res:.9});at(F,F.L/2);B.bake=true;pl(TILE);B.emis=26;B.panel(F,0,F.L,G-.02,SOF+.04,0,[ao,ao,ao*.8,ao*.8]);B.emis=0;B.bake=false;if(k)dots(F,28.2,ao);return F};
    wl([WX,BY],[WX,723.05],.42,1);// the west wall looks east
    wl([EX,BY],[WX,BY],.3,1);wl([EX,715.1],[EX,BY],.3,1);
    {const F=wl([-554.9,716.64],[EX,715.1],.5),c=1.15;lit([255,226,176],44,()=>B.panel(F,c-.5,c+.5,G,G+2.15,.006));pl([44,46,48]);B.box(F,c-.58,c-.5,G,G+2.2,0,.06,'flr');B.box(F,c+.5,c+.58,G,G+2.2,0,.06,'flr');B.box(F,c-.58,c+.58,G+2.15,G+2.24,0,.06,'ftb');pl([60,60,58]);B.panel(F,c+.08,c+.5,G,G+2.1,.02)}
    for(const[a,b]of[[[...S.at(J0,0).slice(0,2)],[-554.9,716.64]],[[WX+.01,722],[WX+.01,723.12]]]){const F=fr(a,b);at(F,F.L/2);pl(BRZ);B.ao=.5;B.panel(F,0,F.L,G,SOF,.02);B.ao=1;B.flag=0}
    // the shaft the escalators go down
    {const[a,b,c,d]=PIT,lo=G-6.2;for(const[p,r]of[[b,a],[c,b],[d,c]]){const F=fr(p,r);at(F,F.L/2);pl(sh(TILE,.9));B.panel(F,0,F.L,lo,G,0,[.12,.12,.45,.45])}
      const g=.577,y0=PY-1.6,ly=v=>v<1.6?G:G-(v-1.6)*g;// the three stairs: a flat start, then thirty degrees down
      const Xs=[WX+1.15,WX+3.4,WX+5.68,EX-1.35].sort((a,b)=>a-b),pts=[[0,0]];
      for(let i=0;i<3;i++){const x0=Xs[i],x1=Xs[i+1],m=(x0+x1)/2;sel(m,PY-2);const st=low?6:24,run=(PY-BY-1.6)/st;pl([120,122,124]);face([[m-.52,PY,G+.01],[m+.52,PY,G+.01],[m+.52,PY-1.6,G+.01],[m-.52,PY-1.6,G+.01]],[0,0,1],.55);
        for(let k=0;k<st;k++){const u=y0-k*run,h=G-k*run*g,ao=Math.max(.14,.5-k/st*.4);pl([98,100,103]);face([[m-.52,u,h-run*g],[m+.52,u,h-run*g],[m+.52,u-run,h-run*g],[m-.52,u-run,h-run*g]],[0,0,1],ao);pl([60,62,64]);face([[m-.52,u,h-run*g],[m+.52,u,h-run*g],[m+.52,u,h],[m-.52,u,h]],[0,-1,0],ao);if(!low&&k<9){pl([214,184,40]);face([[m-.52,u-run+.03,h-run*g+.003],[m+.52,u-run+.03,h-run*g+.003],[m+.52,u-run,h-run*g+.003],[m-.52,u-run,h-run*g+.003]],[0,0,1],ao)}}
        // steel decks each side of the steps
        for(const[a1,b1]of[[x0,m-.52],[m+.52,x1]]){pl([158,161,163]);B.emis=8;face([[a1,y0,G+.06],[b1,y0,G+.06],[b1,BY,G+.06-(y0-BY)*g],[a1,BY,G+.06-(y0-BY)*g]],[0,0,1],[.5,.5,.15,.15]);face([[a1,PY,G+.06],[b1,PY,G+.06],[b1,y0,G+.06],[a1,y0,G+.06]],[0,0,1],.55);B.flag=B.emis=0}}
      // balustrades with round noses: outline in (v = way in, h)
      const N=low?4:9,nose=[...Array(N+1).keys()].map(i=>{const t=-PI/2-PI*i/N;return[-.55+cos(t)*.46,.56+sin(t)*.46]}),top=[...nose,[1.5,1.02]],E=PY-BY;
      for(const x of Xs){for(const e of[-1,1]){sel(x,PY);pl([172,175,177]);B.emis=8;const X=x+e*.09;const c=[-.55,.56];for(let i=0;i<N;i++)face([c,nose[i],nose[i+1]].map(p=>[X,PY-p[0],G+p[1]]),[e,0,0],.6);
          face([[-.55,.1],[1.5,.1],[1.5,1.02],[-.55,1.02]].map(p=>[X,PY-p[0],G+p[1]]),[e,0,0],[.5,.5,.6,.6]);face([[1.5,0],[E,-(E-1.5)*g],[E,1-(E-1.5)*g],[1.5,1.02]].map(p=>[X,PY-p[0],G+p[1]]),[e,0,0],[.45,.1,.12,.55]);B.flag=B.emis=0}
        pl([26,26,28]);for(let i=0;i<top.length;i++){const p=top[i],r=i+1<top.length?top[i+1]:[E,1-(E-1.5)*g],n=[r[1]-p[1],r[0]-p[0]];face([[x-.1,PY-p[0],G+p[1]+.02],[x+.1,PY-p[0],G+p[1]+.02],[x+.1,PY-r[0],G+r[1]+.02],[x-.1,PY-r[0],G+r[1]+.02]],i<N?[0,-(-.55-(p[0]+r[0])/2)*-1,(p[1]+r[1])/2-.56]:[0,0,1],.7)}
        pl([158,161,163]);B.emis=8;face([[x-.09,PY+1,G+.5],[x+.09,PY+1,G+.5],[x+.09,PY+.55,G+.02],[x-.09,PY+.55,G+.02]],[0,1,0],.5);B.flag=B.emis=0}
      T.post([WX,PY+1.05],[EX,PY+1.05]);T.post([EX,PY+1.05],[EX,715.1])}
    // the round steel column with its two blue rings
    {const x=BB[0],y=BB[1]-.72,r=.43;sel(x,y);pl([138,134,128]);B.bake=true;B.lathe(x,y,[[r+.03,G-.1],[r+.03,G+.06],[r,G+.07],[r,SOF+.04]],low?10:28);B.bake=false;B.flag=0;pl([28,92,206]);B.emis=12;for(const h of[26.0,26.72])B.lathe(x,y,[[r,h-.075],[r+.006,h-.075],[r+.006,h+.075],[r,h+.075]],low?10:28);B.emis=0;ctx.colliders.push([x,y,r])}
    // small signs under the soffit
    for(const[F,s]of[[S,7.3],[O,3.9]]){at(F,s);pl([214,216,214]);B.emis=30;B.box(F,s-.5,s+.5,27.72,28.0,-1.0,-.9,'flrtb');B.emis=0;pl([90,92,94]);B.panel(F,s-.44,s+.44,27.76,27.96,-.895)}
    // help point and map by the jamb
    at(O,J1+.5);pl([226,228,226]);B.emis=20;B.box(O,J1+.35,J1+.75,26.2,27.1,-.1,-.05,'flrtb');B.emis=0;pl([206,32,36]);B.panel(O,J1+.37,J1+.73,26.8,27.05,-.045);pl([24,60,150]);B.panel(O,J1+.37,J1+.73,26.3,26.5,-.045);
    const pts=[HALL[0],HALL[6],HALL[5],HALL[4]];wallOff(pts);wallOff([HALL[3],HALL[2]])}
  // roundels over the pavement, hung from the band
  for(const[F,s]of[[C,39.9],[O,8.45]]){const p=F.at(s,.62);ring(p[0],p[1],28.55,Math.atan2(F.tx,F.ty)*180/PI,.46,{solid:1});at(F,s);pl(BLK);B.box(F,s-.03,s+.03,28.5,28.6,-.1,.3,'lrtb')}
  // street names on the beam
  for(const[F,s,t,c]of[[O,10.6,'OXFORD STREET','W1'],[C,37.2,'CHARING CROSS ROAD','WC2']]){at(F,s);pl([242,242,238]);B.box(F,s-.55,s+.55,32.95,33.4,-.1,-.03,'flrtb');words(F,t,s-.1,33.2,.24,-.02,[20,20,20],'sans',.86);words(F,c,s+.42,33.06,.17,-.02,[196,30,34],'sans')}
  // what stops a walker: every front but the open corner
  wallOff([C.p[0],A,S.at(J0,0).slice(0,2)]);wallOff([O.at(J1,0).slice(0,2),O1,O2,TW]);wallOff([TS[3],...SW,...SE]);wallOff(TS.slice(0,4));
}
