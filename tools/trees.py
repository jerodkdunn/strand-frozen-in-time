"""trees.py: every public tree of Westminster and its neighbours from the London Public Realm Trees list (GLA, OGL v3), with its species, height and spread;
heights refined by the laser survey, and trees the list does not hold (private gardens and squares) kept from the laser survey and the open map.  -> data/trees.json rows [x,y,kind,width,height,from]"""
import json,re,math,zlib,numpy as np
from scipy.spatial import cKDTree
N=json.load(open('/tmp/s/tr/near.json'));L=json.load(open('/tmp/s/wm/new/trees.json'))['rows'];FX=json.load(open('data/fix.json')).get('notree',[])
# 0 plane, 3 broad dome (oak, chestnut, maple), 4 tall oval (lime, ash, beech), 5 upright (pear, ginkgo, hornbeam), 6 small and spreading (cherry, apple, thorn), 7 birch, 8 willow, 9 conifer, 10 purple-leaved
G=dict(Platanus=0,Quercus=3,Aesculus=3,Castanea=3,Acer=3,Juglans=3,Catalpa=3,Paulownia=3,Morus=3,Tilia=4,Fraxinus=4,Fagus=4,Ulmus=4,Liriodendron=4,Ailanthus=4,Robinia=4,Gleditsia=4,Pterocarya=4,Zelkova=4,Sophora=4,Styphnolobium=4,Celtis=4,Cannabaceae=4,Pyrus=5,Ginkgo=5,Carpinus=5,Alnus=5,Populus=5,Liquidambar=5,Sorbus=5,Corylus=5,Ilex=5,Nyssa=5,Prunus=6,Malus=6,Crataegus=6,Magnolia=6,Amelanchier=6,Ligustrum=6,Koelreuteria=6,Laurus=6,Cercis=6,Parrotia=6,Sambucus=6,Ficus=6,Laburnum=6,Oleaceae=6,Syringa=6,Cornus=6,Betula=7,Salix=8,Cupressus=9,Chamaecyparis=9,Cupressocyparis=9,Pinus=9,Metasequoia=9,Taxodium=9,Sequoia=9,Sequoiadendron=9,Taxus=9,Cedrus=9,Picea=9,Abies=9,Thuja=9)
def kind(s):
    if re.search(r'urpurea|issardii|cerasifera|igra\b.*Prunus|Crimson King|Goldsworth',s):return 10
    if re.search(r'caprea',s):return 6
    if re.search(r'pseudoplatanus|saccharinum',s):return 3
    if re.search(r'campestre|rubrum',s) :return 5
    return G.get(s.split()[0] if s.split() else '',4)
def band(s,d,r):
    v=[float(z) for z in re.findall(r'\d+\.?\d*',s)]
    if not v:return None
    if '<' in s:return v[0]*(.55+.4*r),v[0]*.4,v[0]
    if '+' in s:return v[0]+1,v[0],v[0]+4
    if len(v)>1:return v[0]+(v[1]-v[0])*(.2+.6*r),max(v[0],1.5),v[1]
    return max(v[0],1),v[0]*.9,v[0]*1.15
P=np.array([t[:2] for t in L]);H=np.array([t[3] or 0 for t in L]);LT=cKDTree(P);seen=set();R=[]
for x,y,bo,ma,sp,nm,loc,age,ca,he,gi in N:
    k=(round(x*2),round(y*2))
    if k in seen or any(math.hypot(x-a,y-b)<r for a,b,r in FX):continue
    seen.add(k);r=(zlib.crc32(f'{x},{y}'.encode())%1000)/1000;K=kind(sp);h=band(he,0,r);w=band(ca,0,(r*7)%1);g=[float(z) for z in re.findall(r'\d+\.?\d*',gi)]
    q=[i for i in LT.query_ball_point((x,y),max(2.5,(w[0] if w else 5)*.42)) if 3<=H[i]<=36];lh=max((H[i] for i in q),default=0)
    if h is None:h=(lh or (sum(g)/len(g)*.22+3 if g else 8),0,99)
    hh=min(max(lh,h[1]),h[2]*1.12) if lh else h[0]
    if w is None:w=(hh*(.55,0,0,.7,.55,.42,.8,.5,.8,.4,.75)[K],0,0)
    ww=min(max(w[0],hh*.22,1.2),max(hh*1.5,3),28);hh=max(2.2,min(hh,38))
    R.append([round(x,2),round(y,2),K,round(ww,1),round(hh,1),1])
A=np.array(R);T=cKDTree(A[:,:2]);n=len(R)
# what the list does not hold: kept only where no listed crown already stands for it
for t in L:
    x,y,_,h,mp,sp=t
    if any(math.hypot(x-a,y-b)<r for a,b,r in FX):continue
    if not mp and (not h or h<5 or h>32):continue
    d,i=T.query((x,y),k=4)
    if any(e<(4 if mp else max(4,A[j,3]*.62+1)) for e,j in zip(d,i)):continue
    r=(zlib.crc32(f'{x},{y}'.encode())%1000)/1000;h=h or 7+4*r;K=kind(sp) if sp and len(str(sp))>3 else (0 if h>17 else 4 if r<.45 else 3 if r<.7 else 6 if h<9 else 5)
    R.append([round(x,2),round(y,2),K,round(h*(.62,0,0,.72,.58,.45,.8,.5,.8,.4,.75)[K],1),round(h,1),2 if mp else 0])
# trees the summer street photographs show are not there, and laser echoes off walls and ledges that were taken for crowns
GO={tuple(g) for g in json.load(open('data/tree_gone.json'))};m=len(R);R=[r for r in R if tuple(r[:2]) not in GO];n=sum(r[5]==1 for r in R);print('not there',m-len(R))
json.dump(R,open('data/trees.json','w'),separators=(',',':'))
import collections;B=[r for r in R if -5300<r[0]<1000 and -3000<r[1]<3400];print(n,'listed',len(R)-n,'others');print(collections.Counter(r[2] for r in R[:n]),collections.Counter(r[2] for r in R[n:]));print('h',np.percentile(A[:,4],[5,25,50,75,95]),'w',np.percentile(A[:,3],[5,25,50,75,95]))
