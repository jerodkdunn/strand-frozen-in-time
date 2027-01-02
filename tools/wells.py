"""wells.py : courtyards and light wells of the first district, from the 1 m laser roof grid in data/lidar. Prints what it finds, and draws a check picture with  wells.py draw x y half out.png"""
import json,gzip,sys,numpy as np,shapely
from shapely.geometry import Polygon,Point
Dd='data/lidar/';G=json.load(open(Dd+'grids.json'))
def grid(n):q=G[n];return np.frombuffer(gzip.open(Dd+q['file']).read(),'<i2').reshape(q['ny'],q['nx'])*q['scale']
R,D=grid('roofs'),grid('ground');x0,y0=G['roofs']['x0'],G['roofs']['y0'];ny,nx=R.shape;H=R-D
if __name__=='__main__' and sys.argv[1:2]==['draw']:
    from PIL import Image,ImageDraw
    x,y,h=map(float,sys.argv[2:5]);k=int(1000/(2*h));i0,j0=int(x-h-x0),int(y-h-y0);n=int(2*h);A=H[j0:j0+n,i0:i0+n]
    im=Image.fromarray(np.uint8(np.clip(A/40*255,0,255))[::-1]).resize((n*k,n*k),0).convert('RGB');d=ImageDraw.Draw(im);f=lambda p:[((a-x+h+.5)*k,(h-b+y-.5)*k) for a,b in p]
    for b in json.load(open('dist/core.json'))['b']:
        for r,c in [(b['p'],(255,90,0))]+[(q,(0,230,255)) for q in b.get('q',[])]:
            p=f(np.array(r).reshape(-1,2)/100);d.line(p+p[:1],fill=c,width=3)
    im.save(sys.argv[5]);print(G['roofs'],np.percentile(A,[5,50,95]))
# ---- find: for each building, line the scan up with the outline, then take every hole at least 5 m below the roof round it
from scipy.ndimage import label,binary_dilation,uniform_filter
X,Y=np.meshgrid(np.arange(nx)+x0,np.arange(ny)+y0)
def poly(r):return Polygon(np.array(r).reshape(-1,2)/100).buffer(0)
def local(g,pad=8):
    a,b,c,d=g.bounds;i0,i1=max(0,int(a-pad-x0)),min(nx,int(c+pad-x0)+2);j0,j1=max(0,int(b-pad-y0)),min(ny,int(d+pad-y0)+2);return slice(j0,j1),slice(i0,i1)
def shift(g,U):
    """where the scan stands against the map here: the offset (scan minus map, metres) that best matches roofs to outlines"""
    s=local(g,14);Hx=H[s]>4.5;x,y=X[s],Y[s];best=(-9,0,0)
    for a in np.arange(-5,5.1,1):
        for b in np.arange(-5,5.1,1):
            m=shapely.contains_xy(U,x-a,y-b);v=(Hx==m).mean()-.0008*np.hypot(a,b)
            if v>best[0]:best=(v,a,b)
    return best
def find(C):
    B=[b for b in C['b'] if not b.get('hero')];P={b['i']:poly(b['p']) for b in C['b']};L=list(P.values());T=shapely.STRtree(L);out={}
    for b in B:
        g=P[b['i']]
        if g.area<90:continue
        s=local(g)
        if min(H[s].shape)<5:continue
        near=shapely.union_all([L[k] for k in T.query(g.buffer(20))]);shapely.prepare(near);v,a,c=shift(g,near)
        q=g.buffer(-1.8);x,y=X[s]-a,Y[s]-c;A=H[s];m=shapely.contains_xy(q,x,y) if not q.is_empty else np.zeros(A.shape,bool)
        if m.sum()<30:continue
        roof=np.percentile(A[m],60);lo=m&(A<roof-5)&(A<roof*.72);lb,n=label(lo);W=[]
        for k in range(1,n+1):
            r=lb==k;ar=int(r.sum())
            if ar<9:continue
            rim=binary_dilation(r,iterations=3)&~r&m;rh=np.percentile(A[rim],60) if rim.any() else 0
            if rim.sum()<6 or rh-np.percentile(A[r],25)<5:continue
            edge=(binary_dilation(r,iterations=2)&~m).sum()/max(1,(binary_dilation(r,iterations=2)&~r).sum())
            W.append(dict(a=ar,c=(round(float(x[r].mean()),1),round(float(y[r].mean()),1)),fl=round(float(np.percentile(A[r],15)),1),rim=round(float(rh),1),edge=round(float(edge),2),xy=np.c_[x[r],y[r]]))
        out[b['i']]=dict(roof=round(float(roof),1),sh=(a,c),fit=round(float(v),2),area=g.area,W=W)
    return out
if __name__=='__main__' and sys.argv[1:2]==['find']:
    import pickle
    C=json.load(open('dist/core.json'));o=find(C);pickle.dump(o,open('/tmp/claude-0/s/761879774514/scratchpad/wells.pkl','wb'))
    n=sum(bool(v['W']) for v in o.values());print('looked at',len(o),'with wells',n,'wells',sum(len(v['W']) for v in o.values()),'area',sum(w['a'] for v in o.values() for w in v['W']))
    have={b['i'] for b in C['b'] if b.get('q')};print('map has',have)
    for i,v in sorted(o.items(),key=lambda t:-sum(w['a'] for w in t[1]['W']))[:45]:print(i,round(v['area']),v['roof'],v['sh'],v['fit'],[(w['a'],w['c'],w['fl'],w['rim'],w['edge']) for w in v['W']][:7])
