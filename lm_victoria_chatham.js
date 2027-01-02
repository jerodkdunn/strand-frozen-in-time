// The South Eastern and Chatham front of Victoria Station (1909): white Portland stone, four mermaids, and the range that turns the corner into Wilton Road.
import{MAT,Frame}from'./builder.js?v=8b7ed1b1';
import{sign,balustrade}from'./facade.js?v=8b7ed1b1';
import{ionic}from'./orders.js?v=8b7ed1b1';
import*as K from'./lm_vickit.js?v=8b7ed1b1';
const{PI,cos,sin,mt,tone,bake,op,wall,chan,extr,arc,sweep,key,corn,strg,surr,seg,slope,coil,leaves,blk,rake,P,at,F2,poly,solid,rail,lump}=K;
const POR=[192,188,177],SLT=[72,74,78],LEADC=[118,122,124],PUR=[60,42,43],DK=[38,38,40],TIM=[46,34,33];
export const LOOK=[[.50,.48,.43,1],[.60,.57,.51,.7],1,140];
const G=4.0,VC=s=>-3.94-.03*(s-90),S1=115.6,S0=65.7,C=88.64,Y=s=>S1-s;
let B,low,ctx;const st=(k=1)=>mt(MAT.ASHLAR,tone(POR,k));
// paired consoles along the frieze
const consoles=(F,a,z,d,p=2.6)=>{const n=Math.max(1,Math.round((z-a)/p));for(let i=0;i<=n;i++)for(const e of[-.28,.28]){const s=a+(z-a)*i/n+e*(i===0?0:i===n?0:1)+(i===0?.2+e*.7:i===n?-.2+e*.7:0);if(s<a+.05||s>z-.05)continue;B.box(F,s-.1,s+.1,15.25,15.95,d,d+.42,low?'fb':'flrb',.9);if(!low)B.box(F,s-.08,s+.08,15.0,15.25,d,d+.2,'flrb',.85)}};
const main=(F,a,z,d)=>{st(.95);strg(F,a,z,14.98,.2,.14,d);B.panel(F,a,z,15.1,15.95,d);bake(()=>corn(F,a,z,15.85,.62,.95,d,{u:.2}));consoles(F,a,z,d)};
function tallWindow(F,x,w,y0,y1,d,o={}){const p=op(x,w,y0,y1,{D:.42,f:TIM,g:1});if(o.sur!==0)surr(F,p,d,.22,.09,{s:0});return p}
// a pedimented bay with its sunk arch, the window shrine and two mermaids
function bay(F,c,side){const d=.55,y0=G-.3;
  const door=op(c,1.9,G-.3,8.1,{D:.5,g:5,f:[70,74,80]});st();bake(()=>B.box(F,c-3.85,c+3.85,y0,20.4,-.05,d,'lr'));
  chan(F,c-3.85,c+3.85,y0,8.45,d,[door]);strg(F,c-3.85,c+3.85,8.42,.34,.16,d);solid(F,c-3.85,c+3.85);
  for(const e of[-1,1]){const a=e<0?c-3.85:c+2.1,z=e<0?c-2.1:c+3.85;chan(F,a,z,8.76,14.98,d);main(F,a,z,d);st();
    bake(()=>{B.panel(F,a,z,16.3,20.5,d-.3)});chan(F,a,z,16.45,18.0,d-.24,[],{c:.5});B.box(F,a+.3,z-.3,16.4,16.62,d-.3,d+.35,'flrtb');
    // the block over her head, from which the gable springs
    corn(F,a-.05,z+.05,20.45,.42,.55,d-.1);B.box(F,a+.2,z-.2,20.2,20.5,d-.3,d+.3,'flrb');
    // curved wall of the recess
    const n=low?3:6,rr=2.1;for(let i=0;i<n;i++){const t=PI/2*i/n,u=PI/2*(i+1)/n,q=t=>[c+e*(rr-1.0*(1-cos(t))),d-.05-1.0*sin(t)];const p=q(t),r=q(u);B.q(F,[p[0],8.76,p[1]],[r[0],8.76,r[1]],[r[0],18.3,r[1]],[p[0],18.3,p[1]],[-e*cos((t+u)/2),0,sin((t+u)/2)],'f',[.9-.06*i,.85-.06*i,.85-.06*i,.9-.06*i])}
    const q=F.at((a+z)/2,d+.1);ctx.statues.push({k:e>0?'vic_mermaid_r':'vic_mermaid_l',fig:1,x:q[0],y:q[1],h:16.62,hd:Math.atan2(F.nx,F.ny)*180/PI,s:2.15,look:LOOK})}
  // back of the recess with the half-round light
  const bd=d-1.05,lu=op(c,1.42,18.4,19.82,{r:1.42,D:.3});st(.97);bake(()=>wall(F,c-1.15,c+1.15,8.76,18.35,bd,[op(c,.56,11.3,14.95,{D:.3,f:TIM,g:1})]));
  {const r=2.2,R=3.1;st();bake(()=>{sweep(F,c,18.3,[[r-.75,bd],[r-.1,d-.35],[r,d-.3],[r,d-.02],[r+.1,d+.06],[r+.34,d+.08],[r+.4,d+.02],[r+.45,d-.02]],0,PI,16);wall(F,c-2.15,c+2.15,18.3,21.0,d-.3,[{...op(c,r,18.3,20.5,{r}),k:'open',D:.02}]);wall(F,c-1.5,c+1.5,18.28,20,bd,[{...lu,k:'open'}])});
    const p={...lu};mt(MAT.PLAIN,DK);K.back(F,p,bd-.3,.7);B.sel;for(const[u,w,t]of[[-.95,.32,19.3],[0,.46,19.75],[.95,.32,19.3]])wall(F,c+u-w,c+u+w,18.4,t,bd-.2,[op(c+u,w-.03,18.44,t-.02,{D:.02,f:TIM,g:3})]);st();for(const u of[-.55,.55])B.box(F,c+u-.1,c+u+.1,18.4,19.8,bd-.3,bd+.02,'flr');arc(F,c,20.25,.42,.5,bd+.1,bd+.16,0,2*PI,10,.7)}
  // the shrine: bracketed sill, two Ionic columns, a niche head, and the block with the wreath
  st();bake(()=>{B.box(F,c-1.7,c+1.7,10.55,10.95,bd,d+.55,'flrtb');B.box(F,c-1.5,c+1.5,10.1,10.55,bd,d+.35,'flrb')});for(const e of[-1,1])key(F,c+e*1.1,9.3,10.1,.14,.2,bd,d+.25);
  for(const e of[-1,1]){if(low){const q=F.at(c+e*1.12,d+.1);B.lathe(q[0],q[1],[[.28,10.95],[.24,11.2],[.2,14.2],[.3,14.4]],6)}else ionic(B,F,c+e*1.12,d+.1,.25,11.02,14.4,{});B.box(F,c+e*1.12-.42,c+e*1.12+.42,14.38,14.95,bd,d+.5,'flrtb');B.box(F,c+e*1.12-.34,c+e*1.12+.34,14.95,15.05,bd,d+.42,'flrt')}
  arc(F,c,15.0,.78,1.36,bd,d+.36,0,PI,12);sweep(F,c,15.0,[[.1,bd+.02],[.5,bd+.1],[.74,d-.1],[.78,d+.34]],0,PI,10);key(F,c,14.9,15.75,.16,.26,bd,d+.2);
  const bt=(h0,h1,w0,w1)=>extr(F,[[c-w0,h0],[c+w0,h0],[c+w1,h1],[c-w1,h1]],bd,d+.36);bt(15.9,16.5,1.36,1.5);{const w=1.5;extr(F,[[c-w,16.5],[c+w,16.5],[c+w,18.1],[c-w,18.1]],bd,d+.36)}B.box(F,c-1.72,c+1.72,18.1,18.36,bd,d+.55,'flrtb');B.box(F,c-.78,c+.78,16.75,18.0,d+.36,d+.44,'flrtb');
  arc(F,c,17.38,.36,.56,d+.44,d+.58,0,2*PI,12);if(!low)for(let i=0;i<14;i++){const a=i*PI/7;lump(B,F,c+cos(a)*.46,17.38+sin(a)*.46,.13,.1,.14,d+.5,a)}
  // open gable with its cartouche and garlands falling to the mermaids' hands
  const A=[[3.95,20.85],[0,23.15]];st();bake(()=>{extr(F,[[c-3.6,20.9],[c+3.6,20.9],[c,23.0]],d-1.6,d-.3,{side:0})});for(const e of[-1,1]){rake(F,c+e*3.98,20.84,c,23.05,.2,d-.3,d+.25);rake(F,c+e*4.05,21.02,c,23.27,.18,d-1.6,d+.5);if(!low)rake(F,c+e*3.8,20.68,c,22.9,.12,d-.3,d+.1)}
  st(.98);arc(F,c,21.2,.36,.66,d-.3,d+.3,0,2*PI,14,1.3);K.dome(F,c,21.2,.44,.62,d-.1,d+.42);B.box(F,c-.34,c+.34,22.02,22.3,d-.3,d+.34,'flrtb');if(!low){for(const e of[-1,1]){coil(F,c+e*.62,21.85,.34,d-.3,d+.34,e,PI,1.3);coil(F,c+e*.42,20.42,.26,d-.3,d+.3,-e,0,1.3);coil(F,c+e*.28,22.16,.2,d-.3,d+.42,e,PI/2,1.5);
      for(let i=0;i<4;i++){const x=1.3+.05*i,y=21.2+.3*i;rake(F,c+e*.75,20.95+i*.14,c+e*x,y,.17,d-.3,d+.06+.05*i);lump(B,F,c+e*(x+.06),y+.1,.17,.17,.3,d+.02,e);lump(B,F,c+e*(.95+.16*i),21.15+.2*i,.2,.16,.34,d+.02,i)}
      for(let i=0;i<15;i++){const t=PI/2-e*(.2+i*.078),R=2.84;lump(B,F,c+cos(t)*R,18.3+sin(t)*R*.97,i%3?.25:.32,i%2?.2:.26,.42,d-.08,t+i);if(i%3===1)coil(F,c+cos(t)*R,18.3+sin(t)*R*.97,.2,d-.1,d+.22,e,i,1.4)}}lump(B,F,c,22.35,.26,.16,.4,d-.1)}
  st(.96);bake(()=>{blk(F,c-3.75,c+3.75,20.9,23.55,-2.2,-1.0+.35,'lrf')});corn(F,c-3.95,c+3.95,23.5,.5,.35,-.65);B.box(F,c-3.3,c+3.3,24.0,24.35,-2.2,-.5,'flrt');for(const e of[-1,1])leaves(F,c+e*3.3-.4,c+e*3.3+.4,21.9,.15,-.62)
}
// purple-brown timber dormer with three lights under a low curved roof
function dormer(F,x,y,d,w=1.35){mt(MAT.PLAIN,PUR);blk(F,x-w,x+w,y,y+1.55,d-1.6,d,'lr');const sl=mt2=>mt2;void sl;wall(F,x-w,x+w,y,y+1.6,d,[op(x-w+.3,.19,y+.25,y+1.45,{D:.08,f:[226,224,216],g:3}),op(x,.62,y+.2,y+1.5,{D:.2,f:TIM}),op(x+w-.3,.19,y+.25,y+1.45,{D:.08,f:[226,224,216],g:3})]);B.box(F,x-w-.1,x+w+.1,y+1.5,y+1.62,d-.3,d+.16,'flrtb');mt(MAT.LEAD,[62,62,66]);arc(F,x,y+.62,1.36,1.5,d-1.8,d+.24,PI*.25,PI*.75,8);extr(F,[[x-.95,y+1.6],[x+.95,y+1.6],[x+.6,y+1.9],[x,y+2.02],[x-.6,y+1.9]],d-.2,d+.05,{side:0});mt(MAT.PLAIN,PUR);for(const e of[-.72,.72])B.box(F,x+e-.1,x+e+.1,y+.1,y+1.6,d,d+.12,'flr')}
// a lower wing: channelled ground floor, tall windows, balustrade and slate roof behind
function wing(F,a,z,xs,d,o={}){const gr=o.gr||[];st();chan(F,a,z,G-.3,8.45,d,gr);strg(F,a,z,8.42,.34,.16,d);solid(F,a,z,gr.filter(p=>p.k==='open'));const W=xs.map(x=>tallWindow(F,x,.72,11.45,14.75,d));wall(F,a,z,8.76,15.0,d,[...W,...(o.sm||[])]);
  for(const x of xs){for(const e of[-1,1]){B.box(F,x+e*1.05-.12,x+e*1.05+.12,13.7,14.95,d,d+.2,low?'f':'flrb')}B.box(F,x-1.2,x+1.2,14.9,15.05,d,d+.34,low?'ft':'flrtb');key(F,x,15.05,15.75,.34,.42,d,d+.16);B.box(F,x-1.05,x+1.05,11.2,11.44,d,d+.26,'flrtb');for(const e of[-1,1])B.box(F,x+e*.75-.14,x+e*.75+.14,10.75,11.2,d,d+.2,low?'f':'flrb')}
  for(const[p,q]of o.q||[])chan(F,p,q,8.76,14.98,d+.07);main(F,a,z,d);
  st();B.panel(F,a,z,16.4,17.0,d-.05);const px=[a];for(const x of xs)px.push(x-1.15,x+1.15);px.push(z);px.sort((p,q)=>p-q);for(let i=0;i<px.length-1;i+=2)if(px[i+1]-px[i]>.05)B.box(F,px[i],px[i+1],17.0,17.85,d-.5,d-.05,'flr');for(const x of xs){if(low){st(.6);B.panel(F,x-1.15,x+1.15,17,17.85,d-.3);st()}else{const n=8;for(let i=0;i<n;i++){const q=F.at(x-1.15+(i+.5)*2.3/n,d-.28);B.lathe(q[0],q[1],[[.09,17],[.06,17.1],[.12,17.4],[.05,17.7],[.09,17.85]],6)}}}B.box(F,a,z,17.82,18.06,d-.55,d+.06,'ftb');B.q(F,[a,16.4,d-.5],[z,16.4,d-.5],[z,17.85,d-.5],[a,17.85,d-.5],[0,0,-1]);
  mt(MAT.SLATE,SLT);bake(()=>{const h=o.hip||0;slope(F,a,z,17.5,d-.8,20.15,d-1.7,a,z-h*.5);slope(F,a,z-h*.5,20.15,d-1.7,20.9,d-4.2,a,z-h*1.6);if(h){B.q(F,[z,17.5,d-.8],[z,17.5,d-8],[z-h*.5,20.15,d-8],[z-h*.5,20.15,d-1.7],[.95,.3,0],'s');B.q(F,[z-h*.5,20.15,d-1.7],[z-h*.5,20.15,d-8],[z-h*1.6,20.9,d-8],[z-h*1.6,20.9,d-4.2],[.3,.95,0],'s')}});mt(MAT.LEAD,LEADC);B.box(F,a,z-(o.hip||0)*.5,20.08,20.2,d-1.9,d-1.6,'ftb');for(const x of xs)dormer(F,x,18.02,d-.95)}
export function chatham(){ctx=K.ctx;B=K.B;low=K.low;at(C,-4);const F=F2(S1,VC(S1),S0,VC(S0),G,21,.6),c=Y(C),q=5.32;
  // centre: the great segmental arch, three tall windows, the attic with its blocked lights, and the railway's name
  const arch={...op(c,5.42,G-.3,9.2,{r:2.35}),k:'open',D:1.0};st();chan(F,c-q-.02,c+q+.02,G-.3,10.9,0,[{...arch,a:c-q+.02,z:c+q-.02}]);
  {const n=low?7:15,R=i=>{const t=PI-PI*i/n;return[c+cos(t)*5.34,6.85+sin(t)*2.35,cos(t),sin(t)]};for(let i=0;i<n;i++){const p=R(i+.03),r=R(i+.97),k=i===(n>>1)?0:.72;if(!k)continue;extr(F,[[p[0],p[1]],[r[0],r[1]],[r[0]+r[2]*.3,r[1]+r[3]*k+.1],[p[0]+p[2]*.3,p[1]+p[3]*k+.1]],-.3,.14)}}
  // cartouche over the crown
  st(1.02);K.dome(F,c,10.45,.78,1.05,.1,.62);arc(F,c,10.5,.72,1.0,0,.62,0,2*PI,14,1.25);key(F,c,11.75,12.5,.28,.44,0,.5);if(!low){for(let i=-2;i<=2;i++)lump(B,F,c+i*.16,12.55+.1*(2-Math.abs(i)),.1,.16,.2,.25);for(const e of[-1,1]){coil(F,c+e*1.15,11.3,.42,.05,.5,e,PI,1.5);coil(F,c+e*1.25,9.95,.5,.05,.52,-e,0,1.5);for(const[u,h,r]of[[1.7,10.6,.36],[2.0,10.15,.34],[2.35,9.8,.34],[2.7,9.5,.28],[1.55,9.45,.34],[2.05,9.35,.3],[1.8,11.1,.26],[3.0,9.25,.22],[1.0,9.25,.32],[.5,9.15,.3]])lump(B,F,c+e*u,h,r,r*.8,.4,.06,e*u*2);rake(F,c+e*1.1,10.2,c+e*2.6,11.2,.16,0,.2)}}
  // first floor
  st();strg(F,c-q,c+q,10.85,.42,.34,0);const wx=[-2.78,0,2.78];const W=wx.map(u=>op(c+u,.66,11.42,14.85,{D:.5,f:TIM,g:1}));bake(()=>wall(F,c-q,c+q,10.9,15.0,0,W));for(const u of wx)for(const e of[-1,1]){const s=c+u+e*.95;B.box(F,s-.24,s+.24,11.3,14.95,0,.1,low?'f':'flr')}for(const u of[-4.17,-1.39,1.39,4.17]){const s=c+u;B.box(F,s-.4,s+.4,11.3,14.98,.1,.2,low?'f':'flr');B.box(F,s-.5,s+.5,14.3,14.5,.1,.3,low?'f':'flrtb');key(F,s,14.5,14.98,.3,.44,.1,.3);B.box(F,s-.34,s+.34,11.3,11.6,.2,.27,'flrt');if(!low)for(const e of[-1,1])B.box(F,s+e*.3-.07,s+e*.3+.07,14.0,14.3,.2,.28,'flrb')}
  main(F,c-q,c+q,0);
  st();bake(()=>B.panel(F,c-q,c+q,16.4,18.1,-.12));if(!low)for(const y of[16.9,17.4])B.box(F,c-q,c+q,y,y+.06,-.12,-.06,'fb');B.box(F,c-4.35,c+4.35,16.78,17.72,-.12,.02,'flrtb');strg(F,c-q,c+q,18.02,.3,.16,-.12);
  const aw=wx.map(u=>op(c+u,.43,18.5,19.85,{D:.4,f:DK,g:10}));chan(F,c-q,c+q,18.3,20.55,-.12,aw,{c:.38});for(const p of aw){const m=(p.a+p.z)/2;for(const e of[-1,1]){B.box(F,m+e*.56-.13,m+e*.56+.13,18.45,19.95,-.12,.0,'flrtb');for(const y of[18.75,19.4])B.box(F,m+e*.64-.24,m+e*.64+.24,y,y+.32,-.12,.1,low?'f':'flrtb')}B.box(F,m-.95,m+.95,18.3,18.45,-.12,.1,'flrtb');for(const[u,t]of[[0,20.5],[-.2,20.3],[.2,20.3]])key(F,m+u,19.82,t,.09,.13,-.12,u?.06:.12);B.box(F,m-.72,m+.72,19.9,20.0,-.12,.04,'flrtb')}
  bake(()=>{corn(F,c-q-.1,c+q+.1,20.5,.5,.5,-.12);B.mould(F,c-q,c+q,[[.2,21.0],[-.1,21.15],[-.1,21.3],[.12,21.5],[.18,21.75],[.1,22.0],[-.2,22.15],[-.2,22.25],[-.45,22.4],[-.7,22.55],[-1.0,22.6]],{m0:0,m1:0})});
  {const d=-1.0,w=6.33;st(1.02);bake(()=>{blk(F,c-w,c+w,20.9,25.0,-2.6,d,'flr')});corn(F,c-w-.12,c+w+.12,24.92,.42,.3,d);B.box(F,c-w+.1,c+w-.1,25.3,25.5,-2.6,d+.1,'flrt');const fr2=(x0,x1,y0,y1,t,x)=>{B.box(F,x0,x1,y0,y0+t,d,d+x,'flrtb');B.box(F,x0,x1,y1-t,y1,d,d+x,'flrtb');B.box(F,x0,x0+t,y0+t,y1-t,d,d+x,'flr');B.box(F,x1-t,x1,y0+t,y1-t,d,d+x,'flr')};fr2(c-5.1,c+5.1,22.72,24.78,.12,.1);for(const e of[-1,1]){B.box(F,c+e*4.75-.5,c+e*4.75+.5,22.72,23.0,d,d+.24,'flrtb');if(!low)for(let i=0;i<4;i++)B.box(F,c+e*(4.45+i*.2)-.05,c+e*(4.45+i*.2)+.05,22.5,22.78,d,d+.22,'flrb')}
    for(const[t,y,h,w2]of[['S O U T H E R N',23.82,.9,8.9],['R A I L W A Y .',22.84,.9,8.0]]){const q=ctx.txt(t,'serif');if(q){for(const[x,z,c2]of[[-.05,.05,[84,64,34]],[0,.07,[134,106,56]],[-.045,.09,[170,136,72]]])sign(B,F,c-w2/2+x,c+w2/2+x,y-x*.3,y+h-x*.3,d+z,q,c2)}}
    const fp=P(C,VC(C)+2);mt(MAT.PLAIN,[226,226,222]);B.lathe(fp[0],fp[1],[[.09,25.3],[.06,33.5],[.12,33.55],[0,33.75]],7)}
  for(const e of[-1,1]){st();chan(F,...(e<0?[c-5.33,c-5.31]:[c+5.31,c+5.33]),8.8,9,0);bay(F,c+e*9.17,e)}
  // west wing, against the iron porch
  const Wd=.25;wing(F,Y(75.66),Y(S0),[Y(73.3),Y(69.5)],Wd-.1,{hip:2.6,q:[[Y(66.9),Y(S0)]],gr:[op(Y(73.3),1.3,G-.3,7.7,{D:.5,g:5,f:[70,72,76]}),op(Y(69.5),1.3,G-.3,7.7,{D:.5,g:5,f:[70,72,76]})]});
  // east wing with the side arch
  wing(F,Y(109),Y(101.6),[Y(103.46),Y(107.25)],-.05,{gr:[{...op(Y(104.6),2.35,G-.3,9.3,{r:2.35}),sp:6.95,y1:8.38,D:.7,g:1,f:[120,104,72]},op(Y(108.1),.5,G,7.6,{D:.3,f:TIM})],sm:[]});
  {const x=Y(104.6);st();arc(F,x,6.1,2.3,2.75,-.05,.14,0,PI,16,.99);key(F,x,8.1,9.3,.2,.34,-.05,.24)}
  endPavilion(F,Y(S1),Y(109));
  // flanks: the wall the porch dies into
  {const H=F2(S0,VC(S0),S0,15.4,G,21,.7);at(S0,6);st();const o=[3.5,8.2,12.9].map(x=>op(x,.72,11.45,14.75,{D:.4,f:TIM,g:1}));solid(H,0,H.L);chan(H,0,H.L,G-.3,8.45,0,[op(12.6,1.6,G-.3,7.7,{D:.5,k:'dark'})]);bake(()=>wall(H,0,H.L,8.45,18.0,0,o));strg(H,0,H.L,8.42,.34,.16);for(const p of o)surr(H,p,0,.22,.09,{s:.2});main(H,0,H.L,0);B.box(H,0,H.L,17.82,18.06,-.5,.06,'ftb')}
  corner();stairs();
  // the roof behind the fronts, and its back wall over the sheds
  {at(90,6);mt(MAT.LEAD,LEADC);bake(()=>{poly([[S0+.5,VC(S0)+2],[S1-1,VC(S1)+3],[S1+10,15.8],[S0+.5,14.6]],20.9)});const H=F2(S0,14.8,103.5,15.6,G,22);mt(MAT.BRICK,[150,126,100]);const o=[];for(let i=0;i<9;i++)o.push(op(2.6+i*4.1,.7,16.6,19,{D:.2,f:[200,198,190]}));bake(()=>wall(H,0,H.L,9.2,20.95,0,o));
    st(.9);for(const[a,b,h]of[[75.7,101.6,24.2]]){const H=F2(a,-1.4,b,-1.4,0,0);B.panel(H,0,H.L,20.9,h)}}
  hall()
}
// the pavilion that ends the front, its round gable broken by a seated figure
function endPavilion(F,a,z){const c=(a+z)/2,d=.5;st();bake(()=>B.box(F,a,z,G-.3,16,-.05,d,'lr'));chan(F,a,z,G-.3,8.45,d,[op(c,1.7,G-.3,7.9,{D:.5,g:5,f:[66,70,76]})]);solid(F,a,z);strg(F,a,z,8.42,.34,.16,d);const p=op(c,.62,11.45,14.8,{D:.4,f:TIM,g:1});wall(F,a,z,8.76,15,d,[p]);surr(F,p,d,.2,.08);for(const[x,y]of[[a,a+1.5],[z-1.5,z]])chan(F,x,y,8.76,14.98,d+.08);
  for(const e of[-1,1]){if(low)B.box(F,c+e*1.2-.2,c+e*1.2+.2,10.9,14.5,d,d+.5,'flr');else ionic(B,F,c+e*1.2,d+.4,.25,11.02,14.4,{});B.box(F,c+e*1.2-.42,c+e*1.2+.42,14.38,15.0,d,d+.8,'flrtb')}B.box(F,c-1.75,c+1.75,10.55,10.95,d,d+.85,'flrtb');arc(F,c,15.0,.8,1.4,d,d+.7,0,PI,12);main(F,a,c-1.6,d);main(F,c+1.6,z,d);B.panel(F,c-1.6,c+1.6,15,16.4,d-.02);
  const r=3.05;bake(()=>{sweep(F,c,16.45,[[r-.5,d],[r-.45,d+.2],[r-.3,d+.3],[r-.2,d+.6],[r,d+.75],[r+.05,d-.6]],0,PI,18);const pts=[];for(let i=0;i<=16;i++){const t=PI*i/16;pts.push([c+cos(t)*(r-.3),16.4+sin(t)*(r-.3)])}extr(F,pts,-1.5,d,{side:0})});const o=op(c,1.25,16.75,18.0,{r:1.25});wall(F,c-1.25,c+1.25,16.75,18.0,d+.02,[{...o,D:.2,f:TIM,g:3}]);sweep(F,c,16.75,[[1.25,d],[1.3,d+.15],[1.55,d+.18],[1.6,d]],0,PI,10);if(!low)for(const e of[-1,1]){coil(F,c+e*2.05,17.1,.42,d,d+.2,e,PI/2,1.5);for(const[u,h]of[[1.9,18.1],[1.5,18.55],[.9,18.85],[2.35,17.6]])lump(B,F,c+e*u,h,.24,.2,.22,d,e*u)}key(F,c,17.9,19.3,.2,.4,d,d+.5);
  mt(MAT.SLATE,SLT);bake(()=>{slope(F,a+.2,z-.2,17.6,-1.2,20.3,-2.2,a+1,z-1);slope(F,a+1,z-1,20.3,-2.2,21.1,-4.5,a+2,z-2)});st();for(const e of[-1,1])stackS(F,c+e*2.6)}
const stackS=(F,x)=>{blk(F,x-.45,x+.45,17.5,22.2,-4.2,-3.1,'flr');blk(F,x-.62,x+.62,22.2,22.5,-4.4,-2.9,'flrtb')};
// round the corner into Wilton Road: the same order, plainer
function corner(){const p0=[S1,VC(S1)],far=[158.8,36.6],d=[far[0]-p0[0],far[1]-p0[1]],L=Math.hypot(...d),u=d.map(x=>x/L),R=6,A=[p0[0]+u[0]*R*.9,p0[1]+u[1]*R*.9];
  // the curved corner itself
  const pts=[];{const a0=[p0[0],p0[1]],n=6;for(let i=0;i<=n;i++){const t=i/n,q=(1-t)*(1-t),r=2*t*(1-t),w=t*t,mx=p0[0]+2.2,my=p0[1]+.2;pts.push(P(A[0]*q+mx*r+a0[0]*w,A[1]*q+my*r+a0[1]*w))}}const Fc=new Frame(pts,0,0);{const Rr=B.rect(Fc.L,17,.5);Rr.y0=G;Rr.pts=Fc.p;Fc.R=Rr}at(...p0);st();bake(()=>{B.panel(Fc,0,Fc.L,G-.3,18,0)});for(const y of[8.42,14.98])B.mould(Fc,0,Fc.L,[[0,y],[.16,y+.1],[.16,y+.3],[0,y+.36]]);B.mould(Fc,0,Fc.L,[[0,15.85],[.3,15.95],[.8,16.0],[.95,16.4],[0,16.5]]);B.mould(Fc,0,Fc.L,[[.06,17.82],[.06,18.06],[-.5,18.1]]);ctx.colliders.push(['w',...P(...p0),...P(...A)]);
  const F=F2(far[0],far[1],A[0],A[1],G,21,.7),n=12,w=F.L/n;at((A[0]+far[0])/2,(A[1]+far[1])/2);solid(F,0,F.L);const gr=[],mid=[],xs=[];for(let i=0;i<n;i++){const x=(i+.5)*w;xs.push(x);if(i%4===2)gr.push(op(x,1.5,G-.3,8.0,{r:1.5,D:.6,g:1,f:[60,48,44]}));else gr.push(op(x,1.45,G-.3,7.5,{D:.4,g:5,f:[54,56,60]}));mid.push(op(x,.72,11.45,14.75,{D:.4,f:TIM,g:1}))}
  st(.97);chan(F,0,F.L,G-.3,8.45,0,gr);strg(F,0,F.L,8.42,.34,.16);bake(()=>wall(F,0,F.L,8.76,15,0,mid));for(const p of mid){surr(F,p,0,.22,.09,{s:.22});key(F,(p.a+p.z)/2,14.75,15.1,.16,.24,0,.16)}for(let i=0;i<=n;i++){const s=Math.min(F.L-.35,Math.max(.35,i*w));B.box(F,s-.35,s+.35,8.8,14.98,0,.12,low?'f':'flr')}main(F,0,F.L,0);st();B.panel(F,0,F.L,16.4,18,-.05);B.box(F,0,F.L,17.82,18.06,-.55,.06,'ftb');B.q(F,[0,16.4,-.5],[F.L,16.4,-.5],[F.L,17.85,-.5],[0,17.85,-.5],[0,0,-1]);
  mt(MAT.SLATE,SLT);bake(()=>{slope(F,0,F.L,17.5,-.8,20.15,-1.7);slope(F,0,F.L,20.15,-1.7,20.9,-4.2)});for(let i=0;i<n;i++)dormer(F,xs[i],18.02,-.95);
  // roof and the gable ends of the wedge behind it
  mt(MAT.LEAD,LEADC);bake(()=>poly([[S1-1,VC(S1)+3],[A[0]-3,A[1]+3],[far[0]-3.1,far[1]],[103.6,37],[103.6,15.8]],20.9));
  {const H=F2(103.5,37,far[0],37,G,22);mt(MAT.BRICK,[150,126,100]);const o=[];for(let i=0;i<10;i++)o.push(op(3+i*5.2,.8,16.2,18.8,{D:.2,f:[200,198,190]}));bake(()=>{wall(H,0,H.L,9.2,20.95,0,o)});const J=F2(103.5,15.6,103.5,37,G,22);bake(()=>B.panel(J,0,J.L,G,20.95))}
}
// the booking hall behind the great arch: a plain vaulted way through to the trains
function hall(){const w=5.3,a=-3.4,b=14.8,t=8.9;at(C,6);for(const e of[-1,1]){const H=e<0?F2(C-w,a,C-w,b,G,9):F2(C+w,b,C+w,a,G,9);mt(MAT.STUCCO,[216,210,194]);B.emis=8;B.panel(H,0,H.L,G-.2,t);mt(MAT.PLAIN,[60,62,66]);for(const s of[4.5,9,13.5])B.box(H,s-1.5,s+1.5,G,7.0,0,.05,'flrt');B.emis=0;ctx.colliders.push(['w',...P(C+e*w,a),...P(C+e*w,b)])}mt(MAT.PLAIN,[226,222,210]);B.emis=14;const n=low?4:8;for(let i=0;i<n;i++){const q=i=>{const x=-w+2*w*i/n;return[C+x,7.2+(t-7.2)*Math.sqrt(1-(x/w)**2)*1.1]},p=q(i),r=q(i+1);K.Q3([[p[0],a,p[1]],[r[0],a,r[1]],[r[0],b,r[1]],[p[0],b,p[1]]],[-(r[1]-p[1])*-.0,0,-1],.8)}B.emis=0;
  mt(MAT.YORK,[190,184,170],1);poly([[C-w,VC(C)-.2],[C+w,VC(C)-.2],[C+w,b+.1],[C-w,b+.1]],G+.1);B.flag=0;for(const v of[0,5,10]){mt(MAT.PLAIN,[255,246,228]);B.emis=130;poly([[C-2,v],[C+2,v],[C+2,v+.4],[C-2,v+.4]],8.7,-1);B.emis=0;ctx.glow.push([...P(C,v),8.3,.7])}}
// the way down to the Underground on the pavement in front: a brick vent box with a canted concrete top, and stairs behind brick parapets under a glass hood
function stairs(){const a=92.2,m=99.2,z=104.7,v0=-17.9,v1=-9.5,g=4.1;const box=(s0,s1,w0,w1,h0,h1,f)=>{for(const[p,q]of[[[s1,w0],[s0,w0]],[[s0,w0],[s0,w1]],[[s0,w1],[s1,w1]],[[s1,w1],[s1,w0]]]){const F=F2(...p,...q,0,0);f(F,h0,h1)}};at(98,-14);
  mt(MAT.BRICK,[120,62,48]);box(m,z,v0,v1,g-.2,7.0,(F,h0,h1)=>B.panel(F,0,F.L,h0,h1));mt(MAT.CONCRETE,[112,108,100]);box(m,z,v0,v1,7,9.3,(F,h0,h1)=>{B.q(F,[-.25,h0,.25],[F.L+.25,h0,.25],[F.L-.3,h1,-.3],[.3,h1,-.3],[0,.25,.97]);B.q(F,[0,h0,0],[F.L,h0,0],[F.L+.25,h0,.25],[-.25,h0,.25],[0,-1,0]);if(F.L>6){const c=F.L/2;mt(MAT.PLAIN,[46,46,48]);for(let i=0;i<(low?3:9);i++){const n=low?3:9,t=i/n,y=7.35+1.5*t,d=.25-.55*(y-h0)/(h1-h0)+.03;B.q(F,[c-1.6,y,d],[c+1.6,y,d],[c+1.6,y+1.5/n*.6,d+.03],[c-1.6,y+1.5/n*.6,d+.03],[0,.3,.95])}mt(MAT.CONCRETE,[112,108,100])}});poly([[m+.3,v0+.3],[z-.3,v0+.3],[z-.3,v1-.3],[m+.3,v1-.3]],9.3);
  // stair well: parapets on three sides, open to the east end of the forecourt road
  mt(MAT.BRICK,[120,62,48]);for(const[p,q]of[[[m,v0],[a,v0]],[[a,v0],[a,v1]],[[a,v1],[m,v1]]]){const F=F2(...p,...q,0,0);const L=p[1]===v0&&q[1]===v0?[[0,F.L-3.4]]:[[0,F.L]];for(const[x,y]of L){K.blk(F,x,y,g-.2,g+1.15,-.3,0,'flr');mt(MAT.STUCCO,[176,176,172]);B.box(F,x-.04,y+.04,g+1.15,g+1.25,-.34,.04,'flrtb');mt(MAT.BRICK,[120,62,48]);ctx.colliders.push(['w',...F.at(x,0).slice(0,2),...F.at(y,0).slice(0,2)])}}
  mt(MAT.PLAIN,[20,20,22]);poly([[a+.3,v0+.02],[m,v0+.02],[m,v1-.3],[a+.3,v1-.3]],g+.06);{const F=F2(a+3.4,v0+.05,a+.3,v0+.05,0,0);for(let i=0;i<5;i++){mt(MAT.PLAIN,tone([150,148,142],1-.16*i));B.box(F,.1,F.L-.1,g+.07,g+.1,-.35*i-.35,-.35*i,'ft')}ctx.colliders.push(['w',...F.at(0,0).slice(0,2),...F.at(F.L,0).slice(0,2)])}
  mt(MAT.LEAD,[150,158,164]);{const q=(p,n)=>K.Q3(p,n);q([[a,v0+2.2,g+1.3],[m,v0+2.2,g+1.3],[m,v1-1,g+2.5],[a,v1-1,g+2.5]],[0,-.3,.95]);q([[a,v1,g+1.3],[m,v1,g+1.3],[m,v1-1,g+2.5],[a,v1-1,g+2.5]],[0,.8,.5])}for(const[p,q]of[[[m,v0],[z,v0]],[[z,v0],[z,v1]],[[z,v1],[m,v1]]])ctx.colliders.push(['w',...P(...p),...P(...q)])}
