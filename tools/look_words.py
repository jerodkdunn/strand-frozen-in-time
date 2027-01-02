# LOOK RIGHT / LOOK LEFT at the kerbs of signalled crossings, wherever the survey read no such words itself. The side comes from the way the traffic runs there.
#   look_words.py file.json ...      (marks of type 26 and 27, drawn by src/looks.js; may be run again)
import json,os,sys,math,numpy as np
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
from shapely.geometry import *
from shapely.ops import unary_union
from shapely.strtree import STRtree
import streets,paint
SV=[w for w in json.load(open(streets.PD+'survey.json'))['words'] if 'LOOK' in w[3]] if os.path.exists(streets.PD+'survey.json') else []
WAY=[(q,g,paint.oneway(q)) for q,g in streets.SG() if q.get('t')=='road' and q.get('c') in streets.W or 'outroads' in str(q.get('_i',''))or q.get('c') in streets.W]
T=STRtree([g for _,g,_ in WAY])
def way(p,d):
    b=None
    for i in T.query(p.buffer(13)):
        q,g,one=WAY[i];s=g.project(p);u=np.subtract(g.interpolate(min(g.length,s+2)).coords[0],g.interpolate(max(0,s-2)).coords[0]);u=u/max(np.hypot(*u),1e-9);k=g.distance(p)+(6 if q['c']=='service' else 0)
        if abs(u@d)<.5 and(b is None or k<b[0]):b=(k,u,one)
    return b
OUT=[]
def words(D):
    D['mk']=[m for m in D['mk'] if m[0]<26];n=0
    R=unary_union([Polygon(np.reshape(p[0],(-1,2))/100,[np.reshape(h,(-1,2))/100 for h in p[1:] if len(h)>5]).buffer(0) for p in D['road'] if len(p[0])>5])
    Q=[(t,np.reshape(c,(-1,2))[[0,-1]]/100) for t,c in D['mk'] if t in(1,2) and len(c)>=4];Q=[(t,q) for t,q in Q if np.hypot(*(q[1]-q[0]))>(2.2 if t==2 else 4) and np.hypot(*(q[1]-q[0]))<40]
    C=[]
    for i,(t,a) in enumerate(Q):
        d=a[1]-a[0];l=np.hypot(*d);d=d/l;m=np.array([-d[1],d[0]])
        for s,b in Q[i+1:]:
            if s!=t or np.hypot(*(a.mean(0)-b.mean(0)))>12:continue
            e=b[1]-b[0];e=e/np.hypot(*e)
            if abs(d@e)<.96:continue
            h=(b-a[0])@d;w=((b-a[0])@m).mean()
            if not 2.1<abs(w)<6.2 or min(h.max(),l)-max(h.min(),0)<.5*min(l,np.ptp(h)):continue
            c=a[0]+m*w/2+d*(max(min(0,h.min()),-9)+max(l,h.max()))/2
            if any(np.hypot(*(c-z[0]))<5 and abs(d@z[1])>.8 for z in C):continue
            C.append((c,d,abs(w),t))
    for c,d,w,t in C:
        g=way(Point(c),d)
        if g is None:continue
        _,u,one=g;S=sorted([l for l in streets.lines(LineString([c-d*26,c+d*26]).intersection(R)) if l.length>2.4],key=lambda l:l.distance(Point(c)))
        if not S:continue
        k=[S[0]] # the carriageway itself, and its other half beyond a refuge
        for l in S[1:]:
            if min(l.distance(z) for z in k)<6.5 and(way(l.interpolate(.5,normalized=True),d) or[99])[0]<8:k.append(l)
        k=[np.array(l.coords)[[0,-1]] for l in k]
        if sum(np.hypot(*(l[1]-l[0])) for l in k)>34:continue
        for l in k:
            far=max(np.hypot(*(e-c)) for z in k for e in z)
            for a,b in((l[0],l[1]),(l[1],l[0])):
                f=(b-a)/np.hypot(*(b-a));r=np.array([f[1],-f[0]])
                ln=np.hypot(*(b-a))
                if t==1 and ln>24:continue
                v=way(Point(a+f*min(2.5,ln*.3)),d) or g # the lane nearest this kerb decides
                if v[2]:right=-(v[1]@r)>0
                elif len(k)>1:
                    others=np.mean([z.mean(0) for z in k if z is not l],0);right=(others-(a+b)/2)@f>0 # from the outer kerb the near lane comes from the right, from the refuge the far one from the left
                else:right=True
                p=a+f*.58
                if any((p[0]-s[0])**2+(p[1]-s[1])**2<20 for s in SV):continue
                al=min(2.5,w-.5)
                q=[p-r*al/2-f*.15,p+r*al/2-f*.15];D['mk'].append([26 if right else 27,[int(round(float(z)*100)) for x in q for z in x]])
                n+=1;OUT.append((float(p[0]),float(p[1]),'RIGHT' if right else 'LEFT'))
    return n
if __name__=='__main__':
    for f in sys.argv[1:]:
        st=os.stat(f);D=json.load(open(f));n=words(D);json.dump(D,open(f,'w'),separators=(',',':'));os.utime(f,(st.st_atime,st.st_mtime));print(os.path.basename(f),n)
