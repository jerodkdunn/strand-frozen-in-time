# Where the laser survey says each building really stands -> data/outline.json {row:[[x,y,dx,dy per corner (m, cm)], one list per ring]}, read by streets.py.
# Corners shared by neighbours move together, so terraces stay joined. A landmark drawn by a file of its own moves in one piece (-> src/moved.js) where
# the survey is clear about it, and otherwise stays where that file puts it.
#   /tmp/s/venv/bin/python tools/outline.py      (needs /tmp/s/shf/{hough.pkl,C.npy,heroes.json,heroes_key.json}; tools/heroes_list.mjs makes the last two)
import os,sys,json,math,numpy as np,shapely;sys.path.insert(0,'/tmp/s/shf')
from solve2 import *
H=json.load(open('/tmp/s/shf/heroes.json'));HS=set();CM={} # CM: row of the first piece -> rows of the map under it
for t_,v in H.items():
    if t_!='core':HS|={i for i,_ in v}
    else:
        c=json.load(open('/home/user/strand/dist/core.json'));by={b_['i']:b_ for b_ in c['b']}
        for i,_ in v:
            p=by[i]['p'];g=Polygon([(p[a]/100,p[a+1]/100) for a in range(0,len(p),2)]).buffer(0)
            for j in T.query(g):
                if P[j].intersection(g).area>.5*min(P[j].area,g.area):HS.add(ids[j]);CM.setdefault(i,set()).add(ids[j])
L=grids(-.05);d,sd,loc=solve(0,sn=2.,sl=1.5,L=L,it=6);val(d)
s2=np.maximum(sd,.25).mean(1)**2
# measured from photographs: counts as much as it is trusted
ob={28459:[((-2.5,-1.0),.5)],28478:[((-2.0,.5),.5)]}
for q in json.load(open('/tmp/s/mly/pc/fronts.json')):
    if q.get('outline_shift') and not q.get('shift_unsure') and q.get('trust',0)>=2:ob.setdefault(q['b'],[]).append((q['outline_shift'][:2],.35 if q['trust']==3 else .7))
for i,v in ob.items():
    if i in K:
        k_=K[i];w0=1/s2[k_];W_=w0;m=d[k_]*w0
        for s,e in v[:3]:m=m+np.array(s)/e**2;W_+=1/e**2
        d[k_]=m/W_;s2[k_]=1/W_
dv=d-loc;a=np.hypot(*dv.T);d=loc+dv*np.minimum(1,3.5/np.maximum(a,1e-6))[:,None] # nothing strays more than 3.5 m from its neighbourhood
pin=np.array([i in HS for i in ids])
# landmarks: one move each
STAY=set('bondst edgeware hpcorner tcrcorner lsqs lsqe lsqn lsqw marylebone trafsmall paddington hydecorner lords cx wmstn embstn piccst lsqstn oxcirc grnpk onealdwych italian marble pedward quad circus helios'.split())
KR={}
for t_,v in json.load(open('/tmp/s/shf/heroes_key.json')).items():
    if t_!='core':
        for i,_,k in v:KR.setdefault(k,set()).add(i)
CK={}
for i,_,k in json.load(open('/tmp/s/shf/heroes_key.json'))['core']:
    if k=='lyceum':CK.setdefault(k,[]).append(i);KR.setdefault(k,set()).update(CM.get(i,()))
rig={};MV={}
for k,R in sorted(KR.items()):
    R=[i for i in R if i in K and not any(i in q for h,q in KR.items() if h!=k and i in rig)];J=[K[i] for i in R]
    if not k or k in STAY or not J:continue
    w=np.array([P[j].area/s2[j] for j in J]);D_=d[J];m=(D_*w[:,None]).sum(0)/w.sum();r0=np.sqrt((w*(D_**2).sum(1)).sum()/w.sum());r1=np.sqrt((w*((D_-m)**2).sum(1)).sum()/w.sum());e=math.sqrt(s2[J].min())
    ok=np.hypot(*m)>max(.6,1.2*e) and r1<.65*r0;print('%-14s n%-2d move %5.2f %5.2f  off by %.2f -> %.2f  sd %.2f %s'%(k,len(J),*m,r0,r1 if ok else r0,e,'' if ok else 'stays'))
    if ok:
        c_=[int(round(v*100)) for v in m];MV[k]={'d':c_,'b':sorted(R),**({'c':sorted(CK[k])} if k in CK else {})}
        for i in R:rig[i]=c_
        if k=='albert':MV['alberthall']=MV[k] # one file, two places
open('/home/user/strand/src/moved.js','w').write('// How far (cm east, north) the laser survey puts each landmark from the outline its file was built on, and its rows of the map. Made by tools/outline.py.\nexport const MOVED='+json.dumps(MV,separators=(',',':'))+';\n')
d[pin]=0
def disp(pt,k_=None):
    m=np.zeros(2);w_=0
    for j in (T.query(pt.buffer(.35)) if k_ is None or 1 else ()):
        if j==k_ or P[j].distance(pt)<.35:
            if pin[j]:return tuple(rig.get(ids[j],(0,0)))
            m=m+d[j]/s2[j];w_+=1/s2[j]
    return tuple(int(round(c*100)) for c in (m/w_ if w_ else d[k_]))
AV=np.concatenate([np.array(r).reshape(-1,2) for i in ids for r in b[i]['p']]);VT=cKDTree(AV);R2=lambda v:round(float(v),2);out={};ne=0
for k_,i in enumerate(ids):
    if pin[k_]:
        if i in rig:out[i]=[[c for v in (lambda V:V[:-1] if len(V)>1 and np.allclose(V[0],V[-1]) else V)(np.array(r,float).reshape(-1,2)) for c in (R2(v[0]),R2(v[1]),*rig[i])] for r in b[i]['p']]
        continue
    rs=[]
    for r in b[i]['p']:
        V=np.array(r,float).reshape(-1,2)
        if len(V)>1 and np.allclose(V[0],V[-1]):V=V[:-1]
        o=[]
        for a_,c_ in zip(V,np.roll(V,-1,0)):
            o+=[R2(a_[0]),R2(a_[1]),*disp(shapely.Point(a_),k_)];l=math.dist(a_,c_)
            if l<1.2:continue
            u=(c_-a_)/l;q=AV[VT.query_ball_point((a_+c_)/2,l/2+.1)]-a_;t_=q@u;e=abs(q@np.array([-u[1],u[0]]));x=-9
            for v in sorted(t_[(e<.3)&(t_>.5)&(t_<l-.5)]):
                if v-x>.5:g=a_+u*v;o+=[R2(g[0]),R2(g[1]),*disp(shapely.Point(g),k_)];x=v;ne+=1
        rs.append(o)
    out[i]=rs
print('joints added',ne)
# parts of a building go with it
byid={b[i].get('id'):i for i in ids}
for i,q in enumerate(b):
    o=byid.get(q.get('part_of'))
    if o is not None and o in out:
        e=np.array(out[o][0]).reshape(-1,4)
        out[i]=[[c for v in np.array(r,float).reshape(-1,2) for c in (R2(v[0]),R2(v[1]),*(int(z) for z in e[np.argmin(((e[:,:2]-v)**2).sum(1)),2:]))] for r in q['p']]
json.dump(out,open(os.environ.get('OUTJ','/home/user/strand/data/outline.json'),'w'),separators=(',',':'))
M=np.array([np.hypot(*np.array(r[0]).reshape(-1,4)[:,2:].T).mean()/100 for r in out.values()]);print(len(out),'moved; mean corner move',np.percentile(M,[10,50,90,99]).round(2),'pinned',int(pin.sum()))
