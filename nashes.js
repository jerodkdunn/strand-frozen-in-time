// The terraces round Regent's Park, one row each. Heights are metres above the pavement; numbers in v, p and lids are corners of the surveyed outline.
// n: corners expected. lv: floors. oy: foot and head of the giant order. ent: entablature. att/ath: attic storey all along. tp: parapet (bal balustrade, par blocking course).
// K: kinds of part. o order (cor, ion, dor, gdor), n bays, rec depth of wall behind the columns, gf ground storey (arc arcade, col low colonnade, open, chan channelled),
// antis/pil piers, pr paired columns, ped pediment rise, gr figures in it, st statues on it, ab attic block, dome, bc balcony, door + hs door bay in every house of hs bays.
const S={side:1,bw:3.3},BK={m:'brick',gf:'plain',bw:3.4};
const YK={C:{o:'ion',n:7,only:[1,2,3,4,5,6],pil:[0,7],rec:1.25,r:.5,ped:2.1,pa:[.11,.89],pdp:8,gf:'chan',ga:'r',tri3:[]},E:{o:'ion',n:5,antis:1,rec:1.25,r:.48,gf:'chan',tri3:[.17,.5,.83]},W:{o:'dor',n:15,rec:1.5,r:.27,gf:'col',ck:'plain',wm:'brick'},S:{...S,bw:2.9}};
const YH={bc:[118,106,90],lv:[0,4.1,7.9],oy:[4.1,10.9],ent:1.3,et:'dent',att:1,ath:2.6,tp:'par',ph:.75,back:{...BK,door:2,hs:3},K:YK};
const PS={lv:[0,4.5,8.9],oy:[4.5,12.6],ent:1.0,et:'dent',att:1,ath:2.8,tp:'bal',bh:.9,g:27.7,back:BK,K:{Q:{o:'ion',gf:'col',n:3,rec:.6,r:.25,bc:0,door:3,hs:3,ce:.7},S}};
const house=(e,d=11)=>({...PS,parts:[{v:[e,null],k:'Q'}],roofs:[{p:[e,e+1],d,h:2,hs:7.5}]});
const PC={lv:[0,4.6,9],oy:[4.6,12.6],ent:1.1,et:'dent',att:1,ath:2.9,tp:'bal',g:28.0,back:BK,K:{C:{o:'ion',pr:1,gf:'col',bw:3.45,rec:2.1,r:.27,ps:.37,ce:.85,door:2,hs:3},S}};
const BOWS={cx:[.15,.267,.384,.616,.733,.85],n:6,bw:2,ab:2.8,ad:9,gf:'chan'};
export const NT={
  // Sussex Place (Nash 1822-3): a shallow crescent of Corinthian columns on an arcaded podium, broken by ten canted towers under pointed domes
  19611:{n:82,lv:[0,4.4,8.5],oy:[4.4,11.9],ent:1.5,et:'dent',r:.47,tp:'par',ph:.8,back:BK,K:{
      R:{o:'cor',gf:'arc',rec:1.75,n:9,door:2,hs:3},Q:{o:'cor',gf:'arc',rec:1.75,n:7},C:{o:'cor',gf:'arc',rec:1.75,n:6,ped:2.5,gr:0,st:1},T:{n:3,gf:'chan',ga:'s',ab:2.4,ad:6.7,dome:5.5,da:3.0},L:{n:1,gf:'chan'},S},
    parts:[{v:[35,36],k:'S'},{v:[36,39],k:'T'},{v:[39,40],k:'L'},{v:[40,43],k:'T'},{v:[43,48],k:'Q'},{v:[48,51],k:'T'},{v:[51,52],k:'L'},{v:[52,55],k:'T'},{v:[55,56],k:'R'},{v:[56,59],k:'T'},{v:[59,60],k:'C'},{v:[60,63],k:'T'},{v:[63,64],k:'R'},{v:[64,67],k:'T'},{v:[67,68],k:'L'},{v:[68,71],k:'T'},{v:[71,76],k:'Q'},{v:[76,79],k:'T'},{v:[79,80],k:'L'},{v:[80,1],k:'T'},{v:[1,2],k:'S'}],
    roofs:[{p:[43,44,45,46,47,48,51,52,55,56,59,60,63,64,67,68,71,72,73,74,75,76],d:12.4,i:2.1,h:2.5,hs:8.4}]},
  // Hanover Terrace (Nash 1822-3): Roman Doric, three temple fronts with statues over a segment-headed loggia that runs the whole length
  19600:{n:34,lv:[0,4.7,9.2],oy:[4.7,12.7],ent:1.9,et:'tri',r:.54,tp:'par',ph:.8,back:BK,K:{
      C:{o:'dor',n:5,rec:1.95,gf:'arc',ped:2.5,gr:4,st:2.3,bc:'iron',pdp:10},E:{o:'dor',n:3,rec:1.95,gf:'arc',ped:1.9,gr:3,st:2.2,bc:'iron',pdp:10},W:{n:21,rec:1.95,gf:'arc',bc:'iron',door:2,hs:3},S},
    parts:[{v:[0,1],k:'S'},{v:[1,2],k:'E'},{v:[3,4],k:'W'},{v:[5,6],k:'C'},{v:[7,8],k:'W'},{v:[9,10],k:'E'},{v:[10,11],k:'S'}],
    roofs:[{p:[3,8],x:[9,9],d:13,i:2.4,h:2.8,man:1,dorm:3,hs:7.2}]},
  // Kent Terrace (1827), back to back with Hanover Terrace: four storeys, Ionic in antis at the centre and the ends, facing Park Road
  19596:{n:46,lv:[0,3.9,7.8],oy:[3.9,10.8],ent:1.3,et:'dent',att:1,ath:2.7,tp:'bal',bh:.9,r:.46,back:BK,seg:[[1,[[11.2,.55],[35.8,0],[17,.55],[35.8,0],[11.2,.55]]]],
    K:{C:{o:'ion',n:5,antis:1,rec:1.2,gf:'chan'},E:{o:'ion',n:3,antis:1,rec:1.2,gf:'chan'},W:{n:15,gf:'chan',bc:'iron',door:1,hs:3},S},
    parts:[{v:[1,1.005],k:'E'},{v:[1.01,1.015],k:'W'},{v:[1.02,1.025],k:'C'},{v:[1.03,1.035],k:'W'},{v:[1.04,2],k:'E'},{v:[2,3],k:'S'},{v:[0,1],k:'S'}],
    roofs:[{p:[1.01,1.035],x:[10.6,10.6],d:11.5,h:1.9,hs:6.1}]},
  // Clarence Terrace (Decimus Burton 1823): a centre and two wings, Corinthian, held together by screens of paired Ionic columns
  19612:{n:38,lv:[0,4.2,8.2],oy:[4.2,11.6],ent:1.5,et:'dent',r:.47,fl:1,tp:'bal',back:BK,seg:[[8,[[13.5,0],[14.3,-.7]]]],K:{
      C:{o:'cor',n:5,rec:1.7,gf:'chan',ped:1.8,gr:0,pdp:9},M:{n:5,gf:'chan',bc:'iron'},E:{o:'cor',n:4,rec:.75,gf:'chan',ab:2.5,ad:11},S:{...S,ab:0},X:{o:'ion',pr:1,np:3,n:4,rec:2.6,r:.36,fl:0,gf:'open',pd:.35,lv:[0,4.2],oy:[0,7.7],ent:1.1,ga:0},B:{bk:1,...BK,lv:[0,4.2],oy:[4.2,7.7],ent:1.1}},
    parts:[{v:[0,1],k:'E'},{v:[1,2],k:'S'},{v:[3,4],k:'S'},{v:[4,5],k:'X',lowp:[28,24]},{v:[6,7],k:'M'},{v:[8,8.005],k:'C'},{v:[8.01,9],k:'M'},{v:[10,11],k:'X',lowp:[21,20]},{v:[11,12],k:'S'},{v:[12,13],k:'E'},{v:[13,14],k:'S'},{v:[24,28],k:'B'},{v:[20,21],k:'B'},{v:[37,0],k:'S'}],
    lids:[[5,6,7,8,8.005,8.01,9,10,21,22,23,24],[0,1,2,3,4,28,29,30,31,32,33,34,35,36,37],[11,12,13,14,15,16,17,18,19,20]],lids2:[[[4,5,24,25,26,27,28],8.7],[[10,11,20,21],8.7]],
    roofs:[{p:[7,8.01],x:[13,13],d:12.5,man:1,dorm:2,h:2.8,hs:7}]},
  // Cornwall Terrace (Decimus Burton 1821-3): fluted Corinthian porticoes at the centre and ends with attics over them, long plain ranges between
  21607:{n:83,lv:[0,4.2,8.1],oy:[4.2,11.5],ent:1.5,et:'dent',r:.47,fl:1,tp:'bal',back:BK,K:{
      P:{o:'cor',rec:1.7,gf:'chan',ga:'r',ab:2.6,ad:12},A:{o:'cor',only:[],pil:[0,2],rec:.3,gf:'chan'},N:{n:1,gf:'chan'},R:{gf:'chan',bc:'iron'},X:{o:'cor',n:5,rec:.75,gf:'chan'},B:{n:3,gf:'chan',cary:1},S},
    parts:[{v:[82,0],k:'X'},{v:[81,82],k:'S'},{v:[0,1],k:'S'},{v:[1,2],k:'A',n:2},{v:[3,4],k:'N'},{v:[5,6],k:'P',n:3},{v:[7,8],k:'N'},{v:[9,10],k:'A',n:3,pil:[0,3]},{v:[11,12],k:'R',n:15},{v:[13,14],k:'A',n:2},{v:[15,16],k:'N'},{v:[17,18],k:'P',n:5},{v:[19,20],k:'N'},{v:[21,22],k:'A',n:2},{v:[23,24],k:'R',n:14},{v:[25,26],k:'A',n:2},{v:[27,28],k:'N'},{v:[29,30],k:'P',n:3},{v:[31,32],k:'A',n:4,pil:[0,4]},{v:[32,33],k:'S'},{v:[33,36],k:'B'},{v:[36,37],k:'S'},{v:[38,39],k:'S'}],
    roofs:[{p:[11,24],x:[24,20],d:12.3,man:1,dorm:2,i:1.5,h:2.9,hs:7.3}]},
  // York Terrace, west and east of York Gate (Nash, about 1822-6): Ionic temple front and end pavilions, brick ranges over a Doric loggia
  21634:{...YH,n:14,parts:[{v:[13,0],k:'E'},{v:[11,12],k:'W'},{v:[9,10],k:'C'},{v:[7,8],k:'W'},{v:[5,6],k:'E'},{v:[4,5],k:'S'},{v:[3,4],k:'S'},{v:[2,3],k:'S'}],roofs:[{p:[7,12],x:[14,14],d:11.3,i:2.2,h:1.7,hs:7.5}]},
  21626:{...YH,n:17,del:[3,4,5,6],seg:[[0,[[15.6,1.5],[35.6,0]]]],parts:[{v:[0,.005],k:'E'},{v:[.01,1],k:'W'},{v:[2,7],k:'C'},{v:[8,9],k:'W'},{v:[10,11],k:'E'},{v:[11,12],k:'S'},{v:[13,14],k:'S'}],roofs:[{p:[.01,9],x:[14,14],d:11.3,i:2.2,h:1.7,hs:7.5}]},
  // the detached pair at the west end, with two bows to the park, and the links beside it
  21605:{...YH,n:14,tp:'bal',bh:.9,K:{B:{n:3,gf:'chan',bc:0},M:{n:3,gf:'chan',ga:'r',bc:'iron'},N:{n:1,gf:'chan'},S},parts:[{v:[2,3],k:'N'},{v:[3,7],k:'B'},{v:[7,8],k:'M'},{v:[8,12],k:'B'},{v:[12,13],k:'N'}],roofs:[{p:[3,12],d:11,h:1.7,hs:8}]},
  21606:{...YH,n:4,K:{M:{n:4,gf:'chan',ga:'r',bc:'iron'}},parts:[{v:[2,3],k:'M'}],roofs:[{p:[2,3],d:10,h:1.5,hs:10}]},
  21601:{...YH,n:4,att:0,lv:[0,3.7,6.9],oy:[3.7,9.4],ent:.9,K:{M:{n:3,gf:'chan',ga:'r',bc:'iron'}},parts:[{v:[2,3],k:'M'}]},
  // Doric Villa, 19-20 York Terrace East: one Greek Doric temple front shared by two houses; the eastern half draws the whole portico
  21738:{n:6,g:29.1,lv:[0,4.1],oy:[0,7.3],ent:1.5,et:'tri',tp:'par',ph:.5,back:BK,K:{P:{o:'gdor',n:3,ext:5.5,rec:2.1,r:.5,fl:1,gf:'open',pd:.45,ped:1.9,pdp:12},E:{n:1,gf:'chan',blind:[0]},S},parts:[{v:[0,1],k:'P'},{v:[4,5],k:'E'},{v:[3,4],k:'S'}]},
  21737:{n:6,g:29.1,lv:[0,4.1],oy:[0,7.3],ent:1.5,et:'tri',tp:'par',ph:.5,back:BK,K:{P:{n:1,rec:2.1,gf:'open',skip:1},E:{n:1,gf:'chan',blind:[0]},S},parts:[{v:[4,5],k:'P'},{v:[0,1],k:'E'},{v:[1,2],k:'S'}]},
  // 21-22 York Terrace East: attached Corinthian portico over round-headed windows
  21736:{...YH,n:16,tp:'bal',bh:.9,K:{C:{o:'cor',n:5,rec:.7,r:.43,gf:'chan',ga:'r'},M:{n:2,gf:'chan',ga:'r',bc:'iron'},N:{n:1,gf:'chan',ga:'r'},S},parts:[{v:[1,2],k:'S'},{v:[2,3],k:'N'},{v:[4,5],k:'M'},{v:[6,7],k:'M'},{v:[8,9],k:'C'},{v:[10,11],k:'M'},{v:[12,13],k:'M'},{v:[14,15],k:'N'}],roofs:[{p:[7,10],x:[10,12],d:10.5,h:1.7,hs:8}]},
  // Ulster Terrace (about 1824): Ionic colonnade along the ground floor and a pair of full-height bows closing each end. Its east side is the first two houses of Park Square
  21752:{...PS,g:28.7,n:12,att:0,seg:[[4,[[1.3,.5],[5.3,.5,1.3],[1.5,.5],[5.3,.5,1.3],[1.3,.5],[27,0],[1.3,.5],[5.3,.5,1.3],[1.5,.5],[5.3,.5,1.3],[1.3,.5]]]],K:{...PS.K,
      U:{o:'ion',pr:1,np:10,gf:'col',n:10,rec:1.7,r:.25,ps:.35,ce:.75,door:2,hs:3},O:BOWS},parts:[{v:[1,2],k:'Q',ab:2.8,ad:11},{v:[3,4],k:'Q',n:4,rec:.9,ab:2.8,ad:12},{v:[4,4.045],k:'O',nr:2},{v:[4.05,4.055],k:'U'},{v:[4.06,5],k:'O'},{v:[5,6],k:'S'}],roofs:[{p:[4.05,4.055],x:[3,3],d:11.5,man:1,dorm:3,h:2.9,hs:7}]},
  // Park Square West (1823-5), house by house
  21751:house(6),21725:house(0),21724:house(0),21723:house(0),21721:house(0),21722:{...house(0),parts:[{v:[0,null],k:'Q',n:2,hs:2,door:2}]},21719:house(0),21720:house(0),21718:house(0),21717:house(0),
  21705:{...house(2),parts:[{v:[2,null],k:'Q',rec:.9}]},
  21704:{...PS,K:{...PS.K,M:{gf:'chan',bw:3.1,bc:'iron'}},parts:[{v:[0,1],k:'Q'},{v:[9,0],k:'M'},{v:[7,8],k:'M'},{v:[6,7],k:'S'}],roofs:[{p:[9,0],d:11.5,h:1.9,hs:7.7}]},
  // Park Crescent (1812-22): the long low curve of coupled Ionic columns, west and east of Portland Place
  21767:{...PC,n:10,smooth:[[7,9]],parts:[{v:[7,9],k:'C',term:[0,1]},{v:[9,0],k:'S'},{v:[0,1],k:'S'}],roofs:[{p:[7,8,9],d:12,i:3.3,h:2.3,hs:8}]},
  21779:{...PC,n:22,smooth:[[17,0]],parts:[{v:[17,0],k:'C',term:[1,0]},{v:[16,17],k:'S'}],roofs:[{p:[17,18,19,20,21,0],d:13,i:3.3,h:2.3,hs:8}]},
  21782:{...PC,n:36,smooth:[[25,1]],parts:[{v:[25,1],k:'C',term:[1,1]},{v:[24,25],k:'S'},{v:[1,2],k:'S'}],roofs:[{p:[25,26,27,28,29,30,31,32,33,34,35,0,1],d:13,i:3.3,h:2.3,hs:8}]}
};
