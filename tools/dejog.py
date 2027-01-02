# kerbs as they are laid: the little steps where two photographs disagree by a hand's breadth are drawn out into one line; true corners and bays stay
import numpy as np
from scipy.ndimage import gaussian_filter1d
from shapely.geometry import Polygon,LinearRing
from shapely.ops import unary_union
def ring(w,st=.4):
    q=np.asarray(w,float)[:,:2];l=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
    if l[-1]<14:return w
    n=int(l[-1]/st);s=np.linspace(0,l[-1],n,endpoint=False);p=np.c_[np.interp(s,l,q[:,0]),np.interp(s,l,q[:,1])];g=lambda a,k:np.c_[gaussian_filter1d(a[:,0],k,mode='wrap'),gaussian_filter1d(a[:,1],k,mode='wrap')]
    m=g(p,4.);d=np.hypot(*(p-m).T);w_=np.clip((d-.26)/.2,0,1);w_=np.clip(gaussian_filter1d((w_>0).astype(float),3.,mode='wrap')*1.6,0,1)[:,None];o=m*(1-w_)+p*w_
    return LinearRing(o).simplify(.025)
def smooth(g):
    o=[]
    for p in(g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type!='Polygon' or p.is_empty:continue
        q=Polygon(ring(p.exterior.coords),[ring(h.coords) for h in p.interiors]);q=q if q.is_valid else q.buffer(0);o.append(q if abs(q.area-p.area)<.06*p.area+4 else p)
    return unary_union(o)
