// Tower Bridge (Horace Jones and John Wolfe Barry, 1886-94): two gothic towers on river piers, lifting leaves between them, walkways above, side spans hung from curved lattice chains, abutment towers and approaches.
import{clearBridge}from'./lm_bridge_kit.js?v=4d62eca2';
import{tools,deck,pt,sd,H,level,kerb,edge,END,PC}from'./lm_twrbridge_kit.js?v=4d62eca2';
import{tower}from'./lm_twrbridge_tower.js?v=4d62eca2';
import{gate}from'./lm_twrbridge_gate.js?v=4d62eca2';
import{chains,sideParapets,sideUnder,bascules,walkways}from'./lm_twrbridge_iron.js?v=4d62eca2';
import{roadway,railings,piers,pierRails,lamps,approaches}from'./lm_twrbridge_land.js?v=4d62eca2';
import{rng}from'./builder.js?v=4d62eca2';
export{deck};
const ROWS=new Set([200772,200777,200778,200797,200798,200799,200800,201331,201332]);for(let i=201245;i<=201254;i++)ROWS.add(i);for(let i=201261;i<=201268;i++)ROWS.add(i);
export function plan(ctx){const{D}=ctx;for(const b of D.b)if(ROWS.has(b.i)||ROWS.has(b.o))b.hero='twrbridge';
  const keep=(ctx.inst.lamp||[]).filter(p=>{const[s,d]=sd(p[0],p[1]);return Math.abs(s)>144&&s>END[0]&&s<END[1]&&d>edge(s,-1)-2&&d<edge(s,1)+2});
  clearBridge(ctx,{pt,sd,W:9.6,k:[5.2,5.2],q:[-163,163],e:END,w:[-133.5,133],qm:1.2},{river:(x,y)=>{const[s,d]=sd(x,y);return s>-133&&s<132&&Math.abs(d)<31}});
  // lane lines and painted bicycles of the plan that now lie under the approaches
  const over=(x,y)=>{const[s,d]=sd(x,y);return s>END[0]&&s<END[1]&&d>edge(s,-1)-.3&&d<edge(s,1)+.3};
  D.mk=D.mk.filter(q=>{const p=q[1];for(let i=0;i<p.length;i+=2)if(over(p[i]/100,p[i+1]/100))return false;return true});D.bike=D.bike.filter(p=>!over(p[0],p[1]));
  // old fence lines stop where the approach now lies
  {const L=[];for(const q of D.fence||[]){const[t,l,...r]=q,P=[];let hit=0;for(let i=0;i<l.length;i++){if(i){const a=l[i-1],b=l[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2);for(let j=1;j<n;j++)P.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}P.push(l[i])}let c=[];for(const p of P){if(over(...p)){hit=1;if(c.length>1)L.push([t,c,...r]);c=[]}else c.push(p)}if(!hit)L.push(q);else if(c.length>1)L.push([t,c,...r])}D.fence=L;D.gates=(D.gates||[]).filter(p=>!over(...p))}
  {const t=D.pt.tree,k=t.map(p=>!over(...p));D.pt.tree=t.filter((_,i)=>k[i]);D.th=D.th.filter((_,i)=>k[i])}
  // lamps of the approaches step back behind the kerb
  const O=ctx.inst;for(const p of keep){const[s]=sd(p[0],p[1]),g=sd(p[0],p[1])[1]<(kerb(s,-1)+kerb(s,1))/2?-1:1,q=pt(s,kerb(s,g)+g*.55);O.lamp.push([q[0],q[1],...p.slice(2)])}
  // traffic keeps left between the kerbs: north on the upstream side
  const on=p=>{const[s,d]=sd(p[0],p[1]);return s>END[0]&&s<END[1]&&d>edge(s,-1)&&d<edge(s,1)},used=[];for(const k of['bus','cab','car'])O[k]=O[k].filter(p=>{if(!on(p))return true;if(Math.abs(sd(p[0],p[1])[0])>200)return true;return false});
  const ride=(k,s,g)=>{const a=pt(s,(kerb(s,-1)+kerb(s,1))/2+g*(Math.min(2.7,(kerb(s,1)-kerb(s,-1))/4+.2))),u=pt(s+1,(kerb(s+1,-1)+kerb(s+1,1))/2),v=pt(s-1,(kerb(s-1,-1)+kerb(s-1,1))/2),h=Math.atan2(u[0]-v[0],u[1]-v[1])*57.29578+(g>0?180:0);O[k].push([+a[0].toFixed(2),+a[1].toFixed(2),+h.toFixed(1),1]);used.push(a)};
  for(const[k,s]of[['car',-188],['bus',-164],['cab',-126],['car',-112],['car',-97],['bus',-70],['cab',-22],['car',-9],['car',16],['bus',78],['cab',96],['car',118],['car',160],['cab',186]])ride(k,s,-1);
  for(const[k,s]of[['car',190],['cab',158],['bus',126],['car',104],['car',88],['cab',66],['car',22],['bus',-4],['car',-76],['cab',-92],['car',-120],['bus',-152],['car',-180]])ride(k,s,1);
  O.person=O.person.filter(p=>!on(p));const r=rng(1894);for(let i=0;i<120;i++){const g=r()<.55?-1:1,s=(r()*2-1)*190,a=Math.abs(s),pier=a>32&&a<50.5,lo=Math.abs(kerb(s,g))+.9,hi=pier?15.5:Math.abs(edge(s,g))-.55;if(a>142&&a<152&&g<0)continue;let d=pier?11.4+r()*3:lo+r()*Math.max(0,hi-lo);if(a>132&&a<144)d=6+r()*1.1;d=s>150&&g<0?edge(s,g)+.6+r()*(Math.abs(edge(s,g)-kerb(s,g))-1.5):s>150?edge(s,g)-.6-r()*(edge(s,g)-kerb(s,g)-1.5):g*d;const p=pt(s,d);O.person.push([+p[0].toFixed(2),+p[1].toFixed(2),+((r()<.5?22.6:202.6)+(r()-.5)*24).toFixed(1),+(.93+r()*.12).toFixed(3),Math.floor(r()*5)])}}
export function build(ctx){const{B}=ctx,K=tools(ctx);B.R=null;B.ao=1;B.flag=0;B.emis=0;B.p2=0;
  for(const o of[-1,1])tower(K,PC[o<0?0:1],o);
  gate(K,138,1,0,{e0:10.7,e1:12.1,door:-9.85,tur:[[3.5,-10.9,1.5,16,30]]});
  gate(K,-139.15,-1,-.45,{e0:12.2,e1:11.7,tur:[[-.3,-12.1,1.75,8,29.6],[-.3,11.6,1.75,8,29.6]],lod:[[-4.5,4.9,-16.6,-12.2,14.6],[.9,5.2,11.1,15,15.35]]});
  chains(K);sideParapets(K);sideUnder(K);bascules(K);walkways(K);piers(K);roadway(K);approaches(K);const run=railings(K);pierRails(K,run);lamps(K);B.bake=false;B.flag=0;B.emis=0;B.p2=0}
