# data/core.base.json + the Environment Agency's 1 m roof survey -> dist/core.json
# usage: node tools/roofkinds.mjs && python3 tools/lidar.py
import json,gzip,math,numpy as np,shapely
from shapely.geometry import Polygon,Point,box
from shapely.ops import unary_union
from scipy.ndimage import uniform_filter,label
Dd='data/lidar/';C=json.load(open('data/core.base.json'));K=json.load(open(Dd+'kinds.json'));G=json.load(open(Dd+'grids.json'))
def grid(n):q=G[n];return np.frombuffer(gzip.open(Dd+q['file']).read(),'<i2').reshape(q['ny'],q['nx'])*q['scale']
R,D=grid('roofs'),grid('ground');x0,y0=G['roofs']['x0'],G['roofs']['y0'];ny,nx=R.shape;H=R-D
def at(A,x,y):
    i=np.clip(np.round(np.asarray(x)-x0).astype(int),0,nx-1);j=np.clip(np.round(np.asarray(y)-y0).astype(int),0,ny-1);return A[j,i]
# Building 27: the survey shows a 22 m slab along Charing Cross Road and low ranges behind it
def split27():
    b=next(b for b in C['b'] if b['i']==27);q=np.array(b['p']).reshape(-1,2)/100;a,c=q[0],q[1];t=(c-a)/np.hypot(*(c-a));w=np.array([-t[1],t[0]])
    strip=Polygon([a-t*40,c+t*40,c+t*40+w*14.5,a-t*40+w*14.5]);g=Polygon(q).buffer(0)
    def ring(p):
        p=shapely.geometry.polygon.orient(max(polys(p),key=lambda z:z.area));r=np.array(p.exterior.coords[:-1]);r=np.array([v for u,v,w in zip(np.roll(r,1,0),r,np.roll(r,-1,0)) if abs((v-u)[0]*(w-u)[1]-(v-u)[1]*(w-u)[0])/max(np.hypot(*(w-u)),1e-6)>.12]);k=int(np.argmin(np.hypot(*(r-a).T)));return np.roll(r,-k,0)
    A,Bk=ring(g.intersection(strip)),ring(g.difference(strip.buffer(.001)))
    def mk(i,r,o,s,h,f):
        e=[]
        for u,v in zip(r,np.roll(r,-1,0)):
            m=(u+v)/2;d=v-u;L=max(np.hypot(*d),1e-9);n=np.array([d[1],-d[0]])/L*.5;e.append(0 if o.contains(Point(m+n)) else 1)
        return dict(i=i,p=[int(round(z*100)) for z in r.ravel()],s=s,f=f,h=h,e=e,nh=[0]*len(e))
    PA,PB=Polygon(A),Polygon(Bk);s=mk(27,A,PB,'K',22.3,6);s['e'][0]=2;r=mk(2701,Bk,PA,'M',9.6,2);r['rf']='flat';C['b'][C['b'].index(b)]=s;C['b'].append(r)
def polys(g):return [] if g.is_empty else [g] if g.geom_type=='Polygon' else [q for q in g.geoms if q.geom_type=='Polygon']
split27();K['27']='plant';K['2701']='flat'
next(b for b in C['b'] if b['i']==69)['s']='M' # Orion House: a 58 m slab, not brick
W=next(b for b in C['b'] if b['i']==76);W['s']='W';W['e'][0]=2;K['76']='gable' # the Welsh chapel
SKIP=set('''Radio Rooftop Bar|Bush House Arcade|Halfway II Heaven|Royal Ballet and Opera gift shop|Bucherer 1888|Pizza Hut|Covent Garden FX|Jubilee Market Hall Box Office|Jubilee Market Hall|Change Money|Savoy Hotel|Indigo|Afternoon tea|One Aldwych|The Resident Covent Garden|The North Face|Davidson Building|M&S Food|Jubilee Hall Sports Centre|Tom's Goft Shop|Anime Kingdom|Decorative Candles|Atef's Art Gallery|Koko Art|Covent Garden Signs|Fig Tree Games|Back To The Wall|Sweyn Forkbeard|Garden Teas & Coffees|Donshimon Design|The Maple Leaf|Henrietta Hotel|The Ivy|Fumo|Association of Teachers and Lecturers|Soho Coffee Co.|Crown Cafe Bar|Apple Store|The Rooftop St. James|The Trafalgar St. James London, Curio Collection by Hilton|Tourism Malaysia|Balthazar London|Me London|Caffe Concerto|Hotel Strand Continental|The Waldorf Hilton, London|Toni & Guy|The Retro Bar|Soho Coffee co.|Oystermen|Wilde Aparthotels Covent Garden|Charing Cross Police Station|A Slots|Coutts & Co|GAIL's|Hopkins & Jones Ltd|The Australia Centre'''.split('|'))
FIX={"Diptyque'":'Diptyque','Tofu Vegan (Strand)':'Tofu Vegan','Strand Post Office':'Post Office','LEON':'Leon'}
ns=0
for i,q in json.load(open(Dd+'signs_dropin.json')).items():
    b=next(b for b in C['b'] if b['i']==int(i));have={s[0] for s in b.get('sg',[])}
    for s in q:
        if s[0] in SKIP or s[0] in have:continue
        b.setdefault('sg',[]).append([FIX.get(s[0],s[0]),*s[1:]]);have.add(s[0]);ns+=1
TH=json.load(open(Dd+'tree_heights.json'));TH=TH if isinstance(TH,list) else TH.get('h',TH)
C['th']=[round(h*10) if h and h>=4 else 0 for h in TH];print('signs',ns,'trees',sum(1 for t in C['th'] if t),len(TH),len(C['pt']['tree']))
pts=lambda b:np.array(b['p']).reshape(-1,2)/100
P={b['i']:Polygon(pts(b)).buffer(0) for b in C['b']};ID={b['i']:b for b in C['b']}
# the scan and the map disagree by a few metres, differently from block to block: find the shift that lines each block up
X,Y=np.meshgrid(np.arange(nx)+x0,np.arange(ny)+y0);U=unary_union(list(P.values()));shapely.prepare(U);M=shapely.contains_xy(U,X,Y)
SH=[(a,b) for a in range(-5,6) for b in range(-5,6)]
SC=np.array([uniform_filter((((np.roll(np.roll(H,b,0),a,1))>4.5)==M).astype('f4'),71)-.0006*math.hypot(a,b) for a,b in SH])
def cells(p,inset):
    I=p.buffer(-inset);I=I if I.area>12 else p.buffer(-.7)
    if I.is_empty:return None
    a,b,c,d=p.bounds;u,v=np.meshgrid(np.arange(np.ceil(a),c),np.arange(np.ceil(b),d));return u,v,shapely.contains_xy(I,u,v)
# extra height the drawn roof has above the wall top
OVER={'mansard':2.0,'gable':2.0,'step':1.8,'plant':1.0};PEAK={'mansard':3.2,'gable':3.2,'step':3.1,'plant':3.1}
KEEP={297,371,27,2701} # a cleared site when it was scanned; a shaft too thin for a 1 m grid
ID[371]['h']=29.2;ID[371]['f']=8
stat=dict(h=0,up=0,rt=0,low=0)
def tidy(cs,p,dx,dy):
    g=unary_union([box(a-.5,b-.5,a+.5,b+.5) for a,b in cs]).buffer(1.2,join_style=2).buffer(-2.2,join_style=2).buffer(1.0,join_style=2).intersection(p.buffer(-.9))
    o=[]
    for q in polys(g):
        if q.area<22:continue
        m=q.minimum_rotated_rectangle
        q=m.intersection(p.buffer(-.9)) if q.area/m.area>.74 else q
        for z in polys(q):
            z=Polygon(z.exterior).simplify(1.5 if z.area<900 else 2.2)
            if z.is_valid and z.area>=22 and len(z.exterior.coords)<=44:o.append(shapely.geometry.polygon.orient(z))
    return o
for b in C['b']:
    if b.get('hero') or b['i'] in KEEP:continue
    p=P[b['i']];c=p.representative_point();j,i=round(c.y-y0),round(c.x-x0)
    if not(4<i<nx-5 and 4<j<ny-5):continue
    dx,dy=SH[int(np.argmax(SC[:,j,i]))];q=cells(p,1.6)
    if q is None or q[2].sum()<6:continue
    u,v,m=q;a=pts(b);n=np.roll(a,-1,0);L=np.hypot(*(n-a).T);e=np.array(b['e']);ref=e==2 if (e==2).any() else e==1 if (e==1).any() else e>=0
    gs=[];bd=[]
    for k in np.where(ref)[0]:
        w=np.array([(n-a)[k,1],-(n-a)[k,0]])/max(L[k],1e-6)
        for t in np.arange(.5,max(L[k],.6),1.):
            o=a[k]+(n[k]-a[k])*t/max(L[k],1e-6);gs.append(float(at(D,*(o+w*2-(dx,dy)))))
            for s in(1.6,2.6,3.6,4.6,5.6):
                z=o-w*s
                if p.contains(Point(z)):bd.append(float(at(R,z[0]-dx,z[1]-dy)))
    g=float(np.median(gs));V=at(R,u-dx,v-dy)-g;V[~m]=np.nan;x=V[m];p90=np.percentile(x,90);w=x[x>.55*p90]
    if len(w)<4:continue
    main=float(np.median(w)) if (x<.55*p90).mean()<.5 else float(np.median(x))
    if p.area>1200 and bd and (e==2).any(): # big blocks: the street wall is what the front few metres of roof say
        f=np.array(bd)-g;f=f[f>.5*main]
        if len(f)>20:main=min(main,float(np.percentile(f,45)))
    rf=K[str(b['i'])];h=main-OVER.get(rf,0)
    if main<8.5:h=main;rf=b['rf']='flat';stat['low']+=1
    h=round(max(3.4,h),1)
    if abs(h-b['h'])>1:
        b['h']=h;stat['h']+=1;stat['rt']+=2 in b['e'];sh=h/max(1,b['f'])
        if b['s'] in'PQ':b['f']=max(2,round(h/6.2))
        elif not 3.1<=sh<=4.5:b['f']=max(1,round((h-4.8)/3.65)+1)
    # what stands above that: fly towers, set-back floors, plant rooms
    top=b['h']+PEAK.get(rf,0);up=[]
    def rise(mask,base,d):
        lb,k=label(mask&(np.nan_to_num(V,nan=-9)>base+3))
        for r in range(1,k+1):
            s=lb==r
            if s.sum()<26:continue
            hh=float(np.percentile(V[s],35));Z=tidy(list(zip(u[s],v[s])),p,dx,dy)
            for z in Z:up.append([round(hh,1),[round(t*100) for xy in z.exterior.coords[:-1] for t in xy]])
            if Z and d<3:rise(s,hh,d+1)
    if p.area>90:rise(m,top,1)
    if up:b['up']=up;stat['up']+=len(up)
# party walls show only above the neighbour, so they follow the new heights
B=C['b'];T=shapely.STRtree([P[b['i']] for b in B])
for b in B:
    a=pts(b);n=np.roll(a,-1,0)
    for k,e in enumerate(b['e']):
        if e or b['nh'][k]>=99:continue
        d=n[k]-a[k];l=max(math.hypot(*d),1e-9);t=Point((a[k]+n[k])/2+np.array([d[1],-d[0]])/l*.45)
        c=[B[q]['h'] for q in T.query(t) if B[q] is not b and P[B[q]['i']].contains(t)]
        if c:b['nh'][k]=round(max(c),1)
json.dump(C,open('dist/core.json','w'),separators=(',',':'));print(stat)
