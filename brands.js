import{MARK,WHO}from'./logos.js?v=1696f85c';
// How each real shop dresses its front: b fascia, f lettering, t text, y typeface, w bays wide, g projecting-sign glyph.
const W=[244,243,238],K=[20,20,22],GO=[214,176,92],CRM=[238,228,200];
const T=[
[/^Superdrug/,{b:[236,236,240],f:[226,0,122],t:'Superdrug',y:'heavy',w:2,g:'★',gb:[226,0,122]}],
[/^Ladbrokes/,{b:[206,18,32],f:W,t:'Ladbrokes',y:'heavy',w:2,g:'L'}],
[/^Burger King/,{b:[88,42,26],f:[245,235,220],t:'BURGER KING',y:'round',w:2,g:'BK',gb:[214,40,30],cafe:1}],
[/^Krispy Kreme/,{b:[238,240,238],f:[0,106,78],t:'Krispy Kreme',y:'script',w:2,g:'K',gb:[200,22,46],cafe:1}],
[/^Holland & Barrett/,{b:[0,82,64],f:W,t:'HOLLAND & BARRETT',y:'sans',w:2,g:'H'}],
[/^Mountain Warehouse/,{b:[22,44,76],f:W,t:'MOUNTAIN WAREHOUSE',y:'sans',w:2,g:'▲'}],
[/^Flight Centre/,{b:[210,20,36],f:W,t:'FLIGHT CENTRE',y:'sans',g:'F'}],
[/^Accessorize/,{b:[240,238,232],f:[150,30,90],t:'ACCESSORIZE',y:'serif',g:'A',gb:[150,30,90]}],
[/^Whittard/,{b:[22,62,74],f:[230,214,170],t:'WHITTARD of Chelsea',y:'serif',g:'W'}],
[/^Marugame/,{b:K,f:W,t:'MARUGAME UDON',y:'heavy',w:2,g:'M',gb:[196,30,36]}],
[/^Ellis Brigham/,{b:K,f:W,t:'ELLIS BRIGHAM',y:'sans',w:3,g:'EB'}],
[/^TAG Heuer/,{b:K,f:W,t:'TAG HEUER',y:'sans',g:'T',gb:[0,110,70]}],
[/^Tissot/,{b:[190,16,32],f:W,t:'TISSOT',y:'sans',g:'+'}],
[/^Guerlain/,{b:[24,22,20],f:GO,t:'GUERLAIN',y:'serif',g:'G'}],
[/^Ladur/,{b:[176,204,178],f:[150,116,52],t:'LADURÉE',y:'serif',w:2,g:'L',cafe:1}],
[/^Glossier/,{b:[240,206,212],f:[30,28,30],t:'Glossier.',y:'heavy',w:2,g:'G'}],
[/^Stanley Gibbons/,{b:[20,34,62],f:GO,t:'STANLEY GIBBONS',y:'serif',w:2,g:'SG'}],
[/^The Porterhouse/,{b:[30,34,36],f:GO,t:'THE PORTERHOUSE',y:'pub',w:3,g:'P',pub:1}],
[/^Silver Cross/,{b:[36,34,40],f:GO,y:'pub',w:2,g:'✚',pub:1}],
[/^Pret/,{b:[122,24,40],f:W,t:'★ PRET A MANGER ★',y:'sans',w:2,g:'★',cafe:1,a:[122,24,40]}],
[/^Tesco Express/,{b:[240,241,243],f:[0,72,150],parts:[['TESCO',[206,18,34],'heavy',.62],['express',[0,72,150],'sans',.62]],stripe:[0,72,150],w:3,g:'T',gb:[0,72,150]}],
[/^Caff. Nero/,{b:K,f:[120,176,226],t:'CAFFÈ NERO',y:'sans',w:2,g:'N',cafe:1}],
[/^Waterstones/,{b:K,f:W,t:'Waterstones',y:'serif',w:3,g:'W'}],
[/^Sainsbury/,{b:[238,112,24],f:W,t:"Sainsbury's Local",y:'heavy',w:2,g:'S'}],
[/^Co-op/,{b:[0,150,190],f:W,t:'co·op  food',y:'round',w:2,g:'co'}],
[/^Boots/,{b:[240,242,246],f:[16,44,120],t:'Boots',y:'script',w:2,g:'B',gb:[16,44,120]}],
[/^Costa/,{b:[108,20,50],f:W,t:'COSTA COFFEE',y:'sans',g:'C',cafe:1}],
[/^Starbucks/,{b:[16,88,62],f:W,t:'STARBUCKS',y:'sans',w:2,g:'★',cafe:1}],
[/^McDonald/,{b:[28,58,42],f:[250,190,24],t:"M  McDonald's",y:'heavy',w:2,g:'M'}],
[/^Greggs/,{b:[0,72,132],f:W,t:'GREGGS',y:'heavy',g:'G'}],
[/^itsu/,{b:[238,236,232],f:[214,30,110],t:'itsu',y:'round',w:2,g:'i',gb:[214,30,110]}],
[/^Wasabi/,{b:[40,44,40],f:[150,196,60],t:'wasabi',y:'round',g:'w'}],
[/^Leon/,{b:[238,234,220],f:[196,30,40],t:'LEON',y:'heavy',g:'L',gb:[196,30,40]}],
[/^Five Guys/,{b:[206,26,38],f:W,t:'FIVE GUYS',y:'heavy',w:2,g:'5'}],
[/^Black Sheep/,{b:K,f:W,t:'BLACK SHEEP COFFEE',y:'sans',g:'✶',cafe:1}],
[/^GAIL/,{b:[176,32,30],f:W,t:"GAIL's",y:'serif',g:'G',cafe:1}],
[/^PizzaExpress/,{b:K,f:W,t:'PizzaExpress',y:'serif',w:2,g:'P'}],
[/^Prezzo/,{b:[40,52,58],f:CRM,y:'round',w:2,g:'P'}],
[/^Bella Italia/,{b:[150,34,30],f:CRM,y:'script',g:'B'}],
[/^Nando/,{b:K,f:[220,40,40],t:"Nando's",y:'script',w:2,g:'N'}],
[/^Franco Manca/,{b:[34,60,92],f:W,y:'serif',g:'F'}],
[/^TGI/,{b:[190,24,34],f:W,t:'TGI FRIDAYS',y:'heavy',w:2,g:'F'}],
[/^wagamama/,{b:[24,24,26],f:[226,52,40],y:'round',w:2,g:'✶'}],
[/^Subway/,{b:[0,120,60],f:[250,200,30],t:'SUBWAY',y:'heavy',g:'S'}],
[/^Honest/,{b:[24,40,36],f:W,t:'HONEST BURGERS',y:'sans',g:'H'}],
[/^Three/,{b:K,f:W,t:'Three',y:'round',g:'3'}],[/^Vodafone/,{b:[222,0,0],f:W,t:'vodafone',y:'round',g:'●'}],[/^O2/,{b:[8,24,110],f:W,t:'O₂',y:'round',g:'O'}],
[/^H&M/,{b:[238,236,232],f:[206,10,30],t:'H&M',y:'script',w:4,g:'H'}],
[/^M&S/,{b:K,f:W,t:'M&S FOODHALL',y:'sans',w:3,g:'M'}],
[/^Superdrug/,{b:K,f:W,t:'Superdrug★',y:'round',w:2,g:'★'}],
[/^Ryman/,{b:[196,20,36],f:W,t:'Ryman',y:'heavy',g:'R'}],[/^Robert Dyas/,{b:[20,70,52],f:W,t:'ROBERT DYAS',y:'sans',w:2,g:'D'}],
[/^Specsavers/,{b:[0,122,64],f:W,t:'Specsavers',y:'round',w:2,g:'∞'}],
[/^Nationwide/,{b:[16,28,100],f:W,t:'Nationwide',y:'sans',w:2,g:'N'}],[/^NatWest/,{b:[70,24,110],f:W,t:'NatWest',y:'sans',w:2,g:'N'}],[/^Halifax/,{b:[0,82,164],f:W,t:'HALIFAX',y:'heavy',w:2,g:'X'}],[/^Lloyds/,{b:[0,92,66],f:W,t:'LLOYDS BANK',y:'sans',w:2,g:'L'}],[/^Barclays/,{b:[0,150,214],f:W,t:'BARCLAYS',y:'sans',w:2,g:'B'}],[/^Coutts/,{b:[60,54,46],f:GO,t:'COUTTS',y:'serif',w:3,g:'C'}],[/^Drummonds/,{b:[52,46,40],f:GO,t:'DRUMMONDS',y:'serif',w:2,g:'D'}],[/^Santander/,{b:[222,0,0],f:W,y:'sans',g:'S'}],
[/^Hotel Choc/,{b:K,f:W,t:'HOTEL CHOCOLAT',y:'sans',g:'H'}],[/^Twinings/,{b:[30,26,22],f:GO,t:'TWININGS',y:'serif',g:'T',a:0}],
[/^The Ivy/,{b:[26,58,42],f:GO,t:'THE IVY MARKET GRILL',y:'serif',w:3,g:'I',a:[26,58,42]}],[/^Balthazar/,{b:[150,26,26],f:GO,t:'BALTHAZAR',y:'serif',w:4,g:'B',a:[150,26,26]}],
[/^Apple/,{b:[190,188,184],f:W,t:'●',y:'round',w:3,g:'●'}],[/^Burberry/,{b:[186,160,122],f:K,t:'BURBERRY',y:'serif',w:2,g:'B'}],[/^The Body/,{b:[16,70,52],f:W,t:'THE BODY SHOP',y:'sans',g:'B'}],
[/^Simpson/,{b:[24,26,30],f:GO,t:'SIMPSON’S IN THE STRAND',y:'serif',w:3,g:'♞',a:[60,18,22]}],[/^Savoy Grill/,{b:[26,28,30],f:GO,t:'SAVOY GRILL',y:'serif',w:2,g:'G'}],
[/^Notes/,{b:[40,42,44],f:W,t:'NOTES',y:'sans',g:'♪',cafe:1}],[/^Costa|Soho Coffee|WatchHouse|Blank Street|Double Shot|Milk Train|Arabica|Nutshell|Le Pain/,{b:[50,62,56],f:CRM,y:'sans',g:'☕',cafe:1}],
[/^Nell Gw/,{pub:1,b:[34,88,64],f:GO,t:'NELL GWYNNE TAVERN',y:'pub',w:3,g:'♛'}],
[/^The Coal Hole/,{pub:1,b:[26,22,20],f:GO,coal:1,t:' ',y:'pub',w:1,g:'♛'}],
[/Harp|Chandos|Arms\b|Tavern|Wellington|Marquis|Sherlock|Halfway|Admiralty|Horse and|Chequers|Nell Gw|Savoy Tap|Old Shades|Retro Bar|Curmudgeon|Porterhouse|Beaufort/,{pub:1,f:GO,y:'pub',w:2,g:'♛'}],
];
// the boards other well-known shops hang over their doors, where no photograph shows this one: board, lettering
const D0=[[/^muji/i,[127,0,25]],[/^uniqlo|^hmv|^tk ?maxx|^(jd|jd sports)$|^post office|^iceland$|^kfc|^cex$|^amplifon|^vans$|^metro bank|^levi/i,[196,16,36]],[/^hsbc|^h\.? ?samuel|^three\b/i,[236,236,236],K],[/^pizza hut/i,[200,16,40]],[/^waitrose/i,[84,110,52]],[/^domino/i,[0,92,150]],[/^screwfix|^wh ?smith|^tsb\b|^vision express|^gap$|^odeon/i,[0,64,150]],[/^oxfam/i,[78,148,44]],[/^papa john/i,[0,90,62]],[/^taco bell/i,[92,36,130]],[/^sports ?direct|^europcar/i,[24,40,96]],[/^lego/i,[250,206,10],K],[/^ben ?(&|and) ?jerry/i,[88,164,214]],[/^chipotle/i,[92,24,10]],[/^lululemon/i,[236,236,234],[190,16,36]],[/^paul smith/i,[30,30,34]],
[/^(abercrombie|swarovski|hackett|breitling|boss$|hugo|pandora|sunglass hut|kiko|foot ?locker|rituals|barbour|sotheby|louis vuitton|dr\.? ?martens|carluccio|river island|stradivarius|massimo dutti|belstaff|moleskine|nike|skechers|asics|adidas|lacoste|camper|bottega|dolce|valentino|peak performance|arc.?teryx|lanvin|chanel|rimowa|mango$|urban outfitters|converse|diesel|banana republic|bershka|all ?saints|puma|hollister|the north face|superdry|timberland|fred perry|ben sherman|ralph lauren|polo ralph|nespresso|tumi|sony|new balance|under armour|michael kors|dyson|leica|emporio armani|prada|dior|gucci|versace|hublot|panerai)/i,[24,24,27]],[/^(cartier)/i,[110,14,28],GO],[/^tiffany/i,[120,200,196],K],[/^(mulberry|herm|l.occitane)/i,[60,44,34],CRM]];
const PC=[[22,46,36],[24,24,28],[92,22,26],[26,34,66],[62,30,20]];
const hash=n=>[...n].reduce((a,b)=>a*31+b.charCodeAt(0)|0,7)>>>0;
const mark=n=>{const m=n.trim().replace(/[’‘`]/g,"'");for(const[r,w,s]of WHO)if(r.test(m))return{w,s};return null};
export function brand(n){const q=look(n);q.L=mark(n);return q}
function look(n){
  for(const[r,b]of T)if(r.test(n)){const q={n,t:n,...b};if(q.pub){q.b=b.b||PC[hash(n)%PC.length];q.t=n.toUpperCase()}return q}
  for(const[r,b,f]of D0)if(r.test(n))return{n,t:n.toUpperCase(),b,f:f||W,y:'sans',w:2,g:n.replace(/^The /,'')[0].toUpperCase()};
  const h=hash(n);return{n,t:h%3?n:n.toUpperCase(),y:['serif','sans','script','hum','times','round'][h%6],g:n.replace(/^The /,'')[0].toUpperCase()}
}
// ---- lettering atlas: a shelf of 64 px rows, shared by every sign in town
import{SIGN}from'./signs.js?v=1696f85c';
export const SW=4096,SH=4096; // SH is the unit of the v coordinate; a busy piece may use two such sheets, one over the other
export function lettering(){
  const L=[],M=new Map(),F=new Uint16Array(SH*2/64);L.lost=0;
  const put=(k,w,o)=>{let c=M.get(k);if(c)return c;const r=F.findIndex(f=>f+w<=SW);if(r<0){if(!L.lost++)console.warn('lettering atlas full',k);return null}c={x:F[r],y:r*64,w,...o};F[r]+=w;M.set(k,c);L.push(c);return c};
  const AW={I:278,' ':278,'’':278,'.':278,J:556,M:833,W:944,L:611,T:611,F:611,Z:611,E:667,P:667,S:667,V:667,X:667,Y:667,G:778,O:778,Q:778},plate=t=>{const k='plate|'+t;let w=0;for(const c of t)w+=AW[c]??722;w=Math.ceil(w*.0535*.8);return put(k,w+8,{t,f:'plate',pw:w})};
  return{list:L,plate,txt:(t,f='sans')=>put(f+'|'+t,Math.min(1024,Math.max(64,Math.ceil(([...t].length*(f==='heavy'?33:f==='serif'||f==='pub'?31:29)+20)/32)*32)),{t,f}),fit:(t,f,w)=>put(f+'!'+t,Math.min(1024,w),{t,f,pw:Math.min(1024,w)-6}),glyph:(g,w=128)=>put('#'+g,w,{g}),logo:(i,j)=>put('$'+i+'.'+j,Math.min(1024,Math.ceil(MARK[i][0]/MARK[i][1]*60)+4),{g:'$'+i+'.'+j})}
}
const FONT={thin:'300 46px "Gill Sans","Century Gothic","Helvetica Neue","Liberation Sans",sans-serif',plate:'700 56px "Helvetica Neue",Arial,"Liberation Sans",sans-serif',sans:'700 44px "Helvetica Neue",Arial,sans-serif',heavy:'900 50px "Arial Black","Helvetica Neue",Arial,sans-serif',serif:'600 46px Georgia,"Times New Roman",serif',times:'700 44px "Times New Roman",serif',script:'italic 700 50px Georgia,serif',hum:'500 46px "Gill Sans","Trebuchet MS",sans-serif',round:'700 46px "Avenir Next Rounded","Nunito","Trebuchet MS",Arial,sans-serif',pub:'700 46px "Copperplate","Palatino Linotype",Palatino,Georgia,serif',deco:'600 50px Futura,"Century Gothic","Avenir Next",Arial,sans-serif'};
const G={ // masks for flags, roundels and the like, drawn in a w x 64 cell
  uw(c,w){c.lineWidth=13;c.beginPath();c.moveTo(0,0);c.lineTo(w,64);c.moveTo(w,0);c.lineTo(0,64);c.stroke();c.fillRect(w/2-11,0,22,64);c.fillRect(0,21,w,22)},
  ur(c,w){c.lineWidth=4.5;c.beginPath();c.moveTo(0,-3);c.lineTo(w/2,29);c.moveTo(w/2,29);c.lineTo(w,-3);c.moveTo(0,67);c.lineTo(w/2,35);c.lineTo(w,67);c.stroke();c.fillRect(w/2-6.5,0,13,64);c.fillRect(0,25.5,w,13)},
  ca(c,w){c.fillRect(0,0,w/4,64);c.fillRect(w*3/4,0,w/4,64);const L=[[0,-25],[5,-15],[11,-18],[8,-3],[17,-12],[19,-7],[27,-9],[24,-1],[28,2],[14,13],[16,18],[2,16],[2,27],[-2,27],[-2,16],[-16,18],[-14,13],[-28,2],[-24,-1],[-27,-9],[-19,-7],[-17,-12],[-8,-3],[-11,-18],[-5,-15]];c.beginPath();L.forEach((p,i)=>c[i?'lineTo':'moveTo'](w/2+p[0],32+p[1]));c.fill()},
  zr(c,w){c.fillRect(0,0,w,21)},zb(c,w){c.fillRect(0,43,w,21)},zg(c,w){c.lineWidth=13;c.beginPath();c.moveTo(-6,-6);c.lineTo(42,32);c.lineTo(w,32);c.moveTo(-6,70);c.lineTo(42,32);c.stroke()},
  zy(c){c.beginPath();c.moveTo(0,12);c.lineTo(27,32);c.lineTo(0,52);c.fill()},zk(c){c.beginPath();c.moveTo(0,17);c.lineTo(20,32);c.lineTo(0,47);c.fill()},
  gk(c,w){c.fillRect(0,0,w,10.7);c.fillRect(0,32,w,10.7)},gy(c,w){c.fillRect(0,10.7,w,10.7);c.fillRect(0,42.7,w,10.7)},gw(c,w){c.beginPath();c.arc(w/2,32,11,0,7);c.fill()},
  us(c,w){for(let i=0;i<13;i+=2)c.fillRect(0,i*4.93,w,4.93)},uc(c,w){c.fillRect(0,0,w*.42,34.5)},fl(c,w){c.fillRect(0,0,w/3,64)},fr(c,w){c.fillRect(w*2/3,0,w/3,64)},
  is(c,w){c.fillRect(0,0,w,21)},ig(c,w){c.fillRect(0,43,w,21)},ib(c,w){c.lineWidth=2;c.beginPath();c.arc(w/2,32,8,0,7);c.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.moveTo(w/2,32);c.lineTo(w/2+Math.cos(a)*8,32+Math.sin(a)*8);c.stroke()}},
  ring(c){c.lineWidth=11;c.beginPath();c.arc(32,32,24,0,7);c.stroke()},disc(c){c.beginPath();c.arc(32,32,30,0,7);c.fill()},
  left(c){c.beginPath();for(const[i,p]of[[10,42],[14,20],[22,27],[44,8],[54,18],[32,38],[40,46]].entries())c[i?'lineTo':'moveTo'](p[0],64-p[1]);c.fill()},
  swag(c,w){for(let i=0;i<9;i++){c.beginPath();c.arc(w/2+(i-4)*12,34+Math.cos((i-4)*.5)*10,7-Math.abs(i-4)*.7,0,7);c.fill()}},
  cart(c,w){c.lineWidth=5;c.beginPath();c.roundRect(11,5,w-16,54,27);c.stroke();c.fillRect(4,3,8,58)},
  // grains of granite
  speck(c,w){let a=7;const r=()=>(a=(a*16807)%2147483647)/2147483647;for(let i=0;i<w*2.3;i++){const k=.8+r()*r()*1.9;c.beginPath();c.ellipse(r()*w,r()*64,k*(.8+r()*.8),k,r()*3,0,7);c.fill()}},
  rail(c){c.lineWidth=7;c.beginPath();c.moveTo(4,24);c.lineTo(60,24);c.moveTo(4,40);c.lineTo(60,40);c.moveTo(20,8);c.lineTo(44,24);c.lineTo(20,40);c.lineTo(44,56);c.stroke()},
};
// A mark laid flat on a board: one sheet of lettering for each of its colours. `on` is the board's colour, `ink` the colour its letters take where the mark's own would vanish into it.
const far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
export const wide=i=>i>=0?MARK[i][0]/MARK[i][1]:0;
export function putMark(B,F,ctx,sign,i,c,y,W,H,d,on,ink,own=1){
  const M=MARK[i],h=Math.min(H,W*M[1]/M[0]),w=h*M[0]/M[1],one=M[2].length===1;B.emis=70;const gone=q=>q[3]>.25&&on&&(one&&!own||far(q,on)<95),turn=M[2].some(([q])=>gone(q));
  M[2].forEach(([q],j)=>{const e=ctx.logo(i,j);if(!e)return;const px=h/(M[1]*Math.min(60/M[1],(e.w-4)/M[0])),ow=e.w*px,oh=64*px;const col=gone(q)?ink:turn&&far(q,ink)<95?on:q;sign(B,F,c-ow/2,c+ow/2,y-oh/2,y+oh/2,d+j*.004,e,col.slice(0,3))});B.emis=0;return w}
export function drawLettering(list){
  const H=Math.min(SH*2,Math.ceil((list.reduce((m,q)=>Math.max(m,q.y),0)+64)/256)*256),PH=Math.min(H,2048),c=document.createElement('canvas'),o=new Uint8Array(SW*H);c.width=SW;c.height=PH;const x=c.getContext('2d',{willReadFrequently:true});
  for(let top=0;top<H;top+=PH){x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,SW,PH);x.translate(0,-top);x.fillStyle=x.strokeStyle='#fff';x.textAlign='center';x.textBaseline='middle';
  for(const q of list){if(q.y<top||q.y>=top+PH)continue;x.save();x.beginPath();x.rect(q.x+1,q.y+1,q.w-2,62);x.clip();x.translate(q.x,q.y);if(q.g?.[0]==='@'){const g=SIGN[q.g.slice(1)],k=Math.min(60/g[1],(q.w-4)/g[0]);x.translate((q.w-g[0]*k)/2,(64-g[1]*k)/2);x.scale(k,k);x.fill(new Path2D(g[3]),'evenodd')}else if(q.g?.[0]==='$'){const[i,j]=q.g.slice(1).split('.'),M=MARK[i],k=Math.min(60/M[1],(q.w-4)/M[0]);x.translate((q.w-M[0]*k)/2,(64-M[1]*k)/2);x.scale(k,k);x.fill(new Path2D(M[2][j][1]),'evenodd')}else if(q.g)G[q.g](x,q.w);else{x.font=FONT[q.f]||FONT.sans;const w=x.measureText(q.t).width;x.translate(q.w/2,34);x.scale(q.pw?q.pw/Math.max(1,w):Math.min(1.12,(q.w-10)/Math.max(1,w)),1);x.fillText(q.t,0,0)}x.restore()}
  for(let y=0;y<Math.min(PH,H-top);y+=256){const d=x.getImageData(0,y,SW,256).data;for(let i=0,k=(top+y)*SW;i<SW*256;i++)o[k+i]=d[i*4]}}c.width=c.height=1;return o
}
