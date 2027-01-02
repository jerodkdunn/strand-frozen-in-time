// Underground entrances, one line each, set down from street photographs (source photo numbers and what is guessed are in the audit that came with this file).
// at = middle of the top step's edge (stairs), or the middle of the front on its wall (fronts). hd = compass way the steps go down, or the way a front faces.
// k: stair | front | fascia (a band bent round a corner, path walked with the street on the right) (gate: [stretch, where 0..1, width, height] of the lit way in) | pole
// stair: w, l size; s surround picc|west|bars|plain|green|gilt|brick; g sign over the top step picc|west|portal|plate|none; t the words; pole [u,v,h,R] roundel on a post beside it
// front: w length, h middle of the band above the pavement, H its height, c band navy|blue|purple|black; t words; tx where they sit (0..1); d how far it stands out; door width of the lit way in
//        open: a hall without doors; d 0 and no words: nothing but the sign box. box [s,h,half size,words on a black box under it]
//        flag [s,h,R] a roundel standing out from the wall, disc [s,h,R] one flat on it, pip small discs at both ends of the words
const PSX='PUBLIC SUBWAY';
export const SITES=[
  // Piccadilly Circus: lantern posts, a dark bar with the roundel in the middle of it, cast iron rails
  {n:'Piccadilly Circus',k:'stair',at:[-871.3,21.4],hd:117,w:1.7,l:4.3,s:'picc',g:'picc',t:PSX},
  {n:'Piccadilly Circus',k:'stair',at:[-857.3,-2.9],hd:6.6,w:1.75,l:4.1,s:'picc',g:'picc',t:PSX},
  {n:'Piccadilly Circus',k:'stair',at:[-848.55,-25.35],hd:110.3,w:2.25,l:6.3,s:'picc',g:'picc',t:PSX},
  {n:'Piccadilly Circus',k:'stair',at:[-793.05,34.2],hd:271,w:2.8,l:5.5,s:'picc',g:'picc',t:PSX},
  {n:'Piccadilly Circus',k:'stair',at:[-825,-22.3],hd:15,w:2.8,l:6,s:'picc',g:'picc',t:PSX},
  // Westminster: the tall hooped post with a roundel in it
  {n:'Westminster',k:'stair',at:[-265.4,-951.1],hd:-174,w:2.7,l:6.5,fit:1,s:'west',g:'west',t:'Westminster Station',t2:'Public Subway · Toilets'},
  {n:'Westminster',k:'stair',at:[-234,-952.9],hd:-177.4,w:2.4,l:7.5,fit:1,s:'west',g:'west',t:'Westminster Station',t2:'Public Subway'},
  {n:'Westminster',k:'stair',at:[-84.6,-958.5],hd:184,w:2,l:5,s:'west',g:'west',t:'Westminster Station',t2:'Public Subway'},
  // Green Park: the stone and copper pavilion in the park
  {n:'Green Park',k:'front',at:[-1397.5,-350.9],hd:-38.3,b:25275,w:9,h:3.45,H:.5,c:'navy',t:'GREEN PARK STATION',d:.18,door:4.4,flag:[8.3,3.6,.45]},
  {n:'Green Park',k:'front',at:[-1419.6,-372.6],hd:231.7,b:25275,w:5.2,h:3.45,H:.5,c:'navy',t:'GREEN PARK STATION',d:.18,door:3.2},
  // Victoria
  {n:'Victoria',k:'front',at:[-1479,-1473.3],hd:2,b:24561,w:9,h:3.75,H:.56,c:'navy',t:'VICTORIA STATION',d:.45,door:5,flag:[8.4,5.4,.5]},
  {n:'Victoria',k:'front',at:[-1474,-1505],hd:180,b:24561,w:9,h:3.75,H:.56,c:'navy',t:'VICTORIA STATION',d:.45,door:5,flag:[.6,5.4,.5]},
  {n:'Victoria',k:'front',at:[-1322.9,-1435.5],hd:257,b:24641,w:6,h:3.7,H:.6,c:'navy',t:'VICTORIA STATION',d:.2,door:4.4,flag:[5.6,4.3,.45]},
  // Bond Street
  {n:'Bond Street',k:'front',at:[-1818,502.1],hd:-13.3,b:10096,w:9,h:3.5,H:.68,c:'navy',t:'BOND STREET STATION',edge:1,d:.45,door:6.2,open:1,flag:[8.5,4.9,.47]},
  {n:'Bond Street',k:'front',at:[-1894.2,443],hd:253,b:10663,w:4.4,h:4,H:.5,c:'black',t:'',d:0,box:[2.2,3.95,.42,'WEST ONE']},
  {n:'Bond Street',k:'front',at:[-1842,473.5],hd:73,b:10665,w:4.4,h:3.9,H:.45,c:'black',t:'BOND STREET STATION',d:.2,door:3,box:[4.1,4.8,.42]},
  {n:'Bond Street',k:'front',at:[-1829,529.5],hd:257.6,b:10103,w:6,h:3.9,H:.55,c:'navy',t:'BOND STREET STATION',d:.25,door:4,flag:[5.5,5,.45]},
  {n:'Bond Street',k:'front',at:[-1820.6,404],hd:73,b:10660,w:10,h:4.3,H:.6,c:'purple',t:'BOND STREET STATION',d:.15,door:7,flag:[9.4,5.4,.5]},
  {n:'Bond Street',k:'front',at:[-1532.5,474.5],hd:-16.5,b:25760,w:10,h:4.3,H:.6,c:'purple',t:'BOND STREET STATION',d:.15,door:7,flag:[9.4,5.4,.5]},
  // Marble Arch: the black gateway with the big roundel through its beam; the plain subway in the park
  {n:'Marble Arch',k:'stair',at:[-2463.4,382.3],hd:-17.2,w:2.4,l:7.9,fit:1,s:'bars',g:'portal'},
  {n:'Marble Arch',k:'stair',at:[-2484.13,226.85],hd:-14.7,w:2,l:4.5,s:'plain',g:'plate',t:'SUBWAY'},
  {n:'Marble Arch',k:'front',at:[-2488,353.6],hd:-12,b:9424,w:4,h:2.9,H:.34,c:'navy',t:'MARBLE ARCH STATION',d:.1,flag:[3.7,2.75,.34]},
  // Hyde Park Corner
  {n:'Hyde Park Corner',k:'stair',at:[-2092,-748.1],hd:83.2,w:2.8,l:6.9,fit:1,s:'plain',g:'plate',t:'HYDE PARK CORNER STATION',pole:[1.75,5.2,3.3,.45]},
  {n:'Hyde Park Corner',k:'stair',at:[-2136,-748],hd:71.6,w:2.4,l:5,s:'plain',g:'plate',t:'PUBLIC SUBWAY'},
  {n:'Hyde Park Corner',k:'stair',at:[-2111.65,-784.67],hd:-109.8,w:2.4,l:5,s:'plain',g:'plate',t:'HYDE PARK CORNER STATION'},
  {n:'Hyde Park Corner',k:'stair',at:[-2022,-760],hd:253,w:2.4,l:5,s:'plain',g:'plate',t:'PUBLIC SUBWAY'},
  // Knightsbridge
  {n:'Knightsbridge',k:'front',at:[-2619.4,-869.5],hd:166.5,b:12652,w:3.7,h:3.6,H:.42,c:'black',t:'KNIGHTSBRIDGE STATION',d:.25,door:3,disc:[1.85,4.95,.4,.25]},
  {n:'Knightsbridge',k:'front',at:[-2692,-928.2],hd:133.5,b:12673,w:6,h:3.9,H:.55,c:'navy',t:'KNIGHTSBRIDGE STATION',d:.25,door:4,flag:[5.5,5,.45]},
  {n:'Knightsbridge',k:'stair',at:[-2772.02,-1101.69],hd:-49.5,w:2.4,l:5,s:'plain',g:'plate',t:'KNIGHTSBRIDGE STATION',pole:[1.75,.1,3.3,.42]},
  // Lancaster Gate: one long band, the words over the doors at its right, a roundel on the wall above
  {n:'Lancaster Gate',k:'front',at:[-3657.8,224.2],hd:168.6,b:8140,w:19,h:4.3,H:.52,c:'black',t:'LANCASTER GATE STATION',tx:.75,d:.3,door:6.5,dx:.75,disc:[12.9,6.4,.62]},
  {n:'Queensway',k:'front',at:[-4480.4,86],hd:81.7,b:6535,w:6.4,h:3.7,H:.5,c:'navy',t:'QUEENSWAY STATION',d:.3,door:4,flag:[5.9,6.2,.52]},
  {n:'Bayswater',k:'front',at:[-4510.8,283.2],hd:83,b:6417,w:9,h:3.75,H:.5,c:'navy',t:'BAYSWATER STATION',d:2.3,door:5,roof:1,flag:[8.5,5,.45]},
  // Paddington
  {n:'Paddington',k:'front',at:[-3675,635],hd:-40.7,b:7556,w:11,h:3.9,H:.8,c:'blue',t:'PADDINGTON STATION',d:1.7,door:7,flag:[.7,5.1,.5]},
  {n:'Paddington',k:'stair',at:[-3641.72,696.96],hd:138.5,w:2.4,l:5,s:'plain',g:'plate',t:'PADDINGTON UNDERGROUND STATION'},
  {n:'Paddington',k:'pole',at:[-3786,934],hd:45,h:3.4,R:.45},
  // Edgware Road (Circle line): the faceted canopy round the corner
  {n:'Edgware Road',k:'fascia',path:[[-3153.3,1092.7],[-3147.2,1090.4],[-3140.8,1092.7]],out:2,h:3.9,H:.62,c:'navy',t:['EDGWARE ROAD STATION','EDGWARE ROAD STATION'],white:1,flag:1,gate:[1,.5,4.4,3.3]},
  // Regent's Park (guessed)
  {n:'Regent’s Park',k:'stair',at:[-1668.79,1533.5],hd:-112.3,w:2.4,l:5,s:'west',g:'plate',t:'REGENT’S PARK STATION',pole:[1.75,.1,3.3,.42]},
  {n:'Regent’s Park',k:'stair',at:[-1691,1528],hd:68,w:2.4,l:5,s:'west',g:'plate',t:'REGENT’S PARK STATION'},
  {n:'Warwick Avenue',k:'stair',at:[-4231.3,1506.9],hd:136,w:2.4,l:5,s:'green',g:'plate',t:'WARWICK AVENUE STATION',pole:[-1.8,.1,3.4,.42],glazed:1},
  {n:'Warwick Avenue',k:'stair',at:[-4263,1479.8],hd:128.9,w:2.4,l:5,s:'green',g:'plate',t:'WARWICK AVENUE STATION',pole:[1.8,.1,3.4,.42],glazed:1},
  {n:'St John’s Wood',k:'fascia',path:[[-3580.6,2761.3],[-3579.1,2756.5],[-3577.8,2755.1],[-3573.4,2753.6],[-3571,2753.8],[-3568,2754.8],[-3566.1,2756.6],[-3565.1,2758.4]],out:.5,h:3.55,H:.6,c:'navy',t:['','','ST JOHN’S WOOD STATION'],pole:[-3571.5,2750.4,3.5,.48]},
  {n:'Pimlico',k:'front',at:[-765.2,-2279],hd:280.2,b:22795,w:5,h:4.5,H:.5,c:'navy',t:'PIMLICO STATION',pip:1,d:.15,door:3.6},
  {n:'Pimlico',k:'stair',at:[-718.2,-2304.4],hd:-81.1,w:2.4,l:5,s:'brick',g:'none',pole:[1.75,-.2,3.4,.45]},
  {n:'Temple',k:'front',at:[612.5,131.6],hd:168.4,b:28559,w:10,h:3.2,H:.5,c:'navy',t:'TEMPLE STATION',d:.15,door:5,flag:[9.4,3.3,.45]},
  {n:'Royal Oak',k:'front',at:[-4583.2,1037.6],hd:280,b:15177,w:6,h:3.9,H:.55,c:'navy',t:'ROYAL OAK STATION',d:.2,door:3,flag:[5.5,5,.45]},
  {n:'Westbourne Park',k:'front',at:[-5415.6,1237],hd:63.5,b:2620,w:7,h:3.75,H:.34,c:'navy',t:'WESTBOURNE PARK STATION',d:.12,door:4,flag:[.5,4.75,.45]},
  // Tottenham Court Road
  {n:'Tottenham Court Road',k:'stair',at:[-526,752.1],hd:176,w:3.1,l:5.8,s:'gilt',g:'picc',t:PSX},
  {n:'Tottenham Court Road',k:'fascia',path:[[-549.2,704],[-549.7,716.3],[-557.9,723.5],[-576,723.2]],out:.35,h:4.3,H:.7,c:'navy',t:['','TOTTENHAM COURT ROAD STATION','TOTTENHAM COURT ROAD STATION'],flag:1,gate:[1,.67,6.2,3.3]},
  {n:'Tottenham Court Road',k:'front',at:[-795,672.5],hd:65.5,b:26476,w:10,h:4.3,H:.6,c:'purple',t:'TOTTENHAM COURT ROAD STATION',d:.15,door:7,flag:[9.4,5.4,.5]}];
// stations gone through with the photographs: whatever the list of entrances says about them beyond the lines above is not there (or has a file of its own)
export const DONE=/^(Piccadilly Circus|Westminster|Green Park|Victoria|Bond Street|Marble Arch|Hyde Park Corner|Knightsbridge|Lancaster Gate|Queensway|Bayswater|Paddington|Edgware Road|Regent.s Park|Warwick Avenue|St John.s Wood|Pimlico|Temple|Royal Oak|Westbourne Park|Tottenham Court Road|Great Portland Street|St James.s Park|Baker Street|Maida Vale|Marylebone|Goodge Street|Kilburn Park)\b/;
