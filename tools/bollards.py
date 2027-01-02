# the bollards measured from street photographs (data/bollards.json: x, y, kind, height, times seen ...) packed for the page -> src/bollards.js
#   T tapered square black iron  R round cast iron with rings  S slant-topped steel  P plain post  N slim post with a pale band  W black and white wand
import json,glob,numpy as np,sys
sys.path.insert(0,'/home/user/strand/tools');import groundplan as gp
from matplotlib.path import Path
R='/home/user/strand/';B=[b for b in json.load(open(R+'data/bollards.json')) if b[2]!='K'];O=[];drop=0;seen=[]
for f in sorted(glob.glob(R+'data/area_*.json'))+['core']:
    n='core' if f=='core' else f.split('area_')[1][:-5];D,box,ac,dk,X,Y=gp.piece(n);I=[b for b in B if box[0]<=b[0]<box[2] and box[1]<=b[1]<box[3]]
    if not I:continue
    bl=[np.asarray(b['p'],float).reshape(-1,2)/100 for b in D['b']];bb=np.array([[*p.min(0),*p.max(0)] for p in bl]);rd=[[np.asarray(w,float).reshape(-1,2)/100 for w in P] for P in D['road']]
    for b in I:
        x,y=b[:2];ok=True
        for k in np.flatnonzero((bb[:,0]<x)&(bb[:,1]<y)&(bb[:,2]>x)&(bb[:,3]>y)):
            if Path(bl[k]).contains_point((x,y)):ok=False
        road=any(Path(P[0]).contains_point((x,y)) and not any(Path(h).contains_point((x,y)) for h in P[1:]) for P in rd)
        i,j=int((x-box[0])/.5),int((box[3]-y)/.5);a=ac[min(j,ac.shape[0]-1),min(i,ac.shape[1]-1)];d=dk[min(j,ac.shape[0]-1),min(i,ac.shape[1]-1)]
        if road and b[2]!='W': # measured a little over the kerb: set back on the pavement edge, or left out if it stands well into the road
            if d>.9:ok=False
            else:
                best=None
                for s in(1,-1):
                    q=(x+s*np.cos(a)*(d+.35),y+s*np.sin(a)*(d+.35))
                    if not any(Path(P[0]).contains_point(q) and not any(Path(h).contains_point(q) for h in P[1:]) for P in rd):best=q
                if best:x,y=best
                else:ok=False
        if not ok or any(abs(x-u)<.55 and abs(y-v)<.55 for u,v in seen):drop+=1;continue
        seen.append((x,y));O.append([round(x*10),round(y*10),'TRSPNW'.index(b[2]),int(round(90-np.degrees(a)))%90])
O.sort();json.dump(O,open('/tmp/s/boll_o.json','w'));open(R+'src/bollards.js','w').write("// written by tools/bollards.py: x and y in decimetres, kind, turn in degrees\nexport const KINDS='TRSPNW';\nconst D=["+','.join(','.join(map(str,o)) for o in O)+"];\nexport function bollardsIn([x0,y0,x1,y1]){const o=[];for(let i=0;i<D.length;i+=4){const x=D[i]/10,y=D[i+1]/10;if(x>=x0&&x<x1&&y>=y0&&y<y1)o.push([x,y,D[i+3],1,D[i+2]])}return o}\n// the mapped ones that no photograph shows take the kind of the nearest measured one\nexport function withKinds(list,box){const M=bollardsIn(box),o=M.slice();for(const b of list){if(b.length>4||M.some(m=>Math.hypot(m[0]-b[0],m[1]-b[1])<1.3))continue;let d=70,k=-1,t=0;for(const m of M){const e=Math.hypot(m[0]-b[0],m[1]-b[1]);if(e<d&&m[4]<2){d=e;k=m[4];t=m[2]}}o.push([b[0],b[1],t,1,k<0?(b[0]>-700&&b[1]>150?1:0):k])}return o}\n");print(len(O),'placed',drop,'left out')
