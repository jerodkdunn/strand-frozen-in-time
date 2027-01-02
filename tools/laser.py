"""laser.py : the 1 m national laser survey (survey/surface in the private repository) in the walkthrough's own metres.
   from laser import surface,ground ; surface(x,y) -> metres above sea level (arrays), NaN where nothing was measured"""
import os,gzip,numpy as np
D=next((d for d in(os.environ.get('LASER',''),'survey/surface','../london-digital-twin/survey/surface','/home/user/london-digital-twin/survey/surface') if d and os.path.isdir(d)),None)
_c={}
def _tile(kind,e,n):
    k=(kind,e,n)
    if k not in _c:
        f=f'{D}/{kind}_{e}_{n}.bin'
        if not os.path.exists(f):_c[k]=None
        else:
            b=np.frombuffer(gzip.decompress(open(f,'rb').read()),'u1').reshape(2,-1);d=(b[0].astype('u2')|(b[1].astype('u2')<<8)).reshape(2000,2000);a=np.cumsum(d,axis=1,dtype='u2').astype('i2');_c[k]=np.where(a==-32768,np.nan,a/np.float32(100)).astype('f4')[::-1]
    return _c[k]
def osgb(x,y):
    a,b,c,d=.9988906,.0254889,-.0254780,.9988946;u=np.asarray(x,float)+82.2625;v=np.asarray(y,float)+53.8087;q=a*d-b*c;return (d*u-b*v)/q+530300,(a*v-c*u)/q+180600
def _cell(kind,i,j): # i,j: whole metres east and north
    o=np.full(i.shape,np.nan,'f4');te=(i-524500)//2000*2000+524500;tn=(j-177500)//2000*2000+177500
    for e in np.unique(te):
        for n in np.unique(tn):
            m=(te==e)&(tn==n)
            if m.any():
                t=_tile(kind,int(e),int(n))
                if t is not None:o[m]=t[j[m]-n,i[m]-e]
    return o
def read(kind,x,y,near=False):
    e,n=osgb(x,y);e=e-.5;n=n-.5
    if near:return _cell(kind,np.round(e).astype(int),np.round(n).astype(int))
    i=np.floor(e).astype(int);j=np.floor(n).astype(int);a=e-i;b=n-j
    return (_cell(kind,i,j)*(1-a)+_cell(kind,i+1,j)*a)*(1-b)+(_cell(kind,i,j+1)*(1-a)+_cell(kind,i+1,j+1)*a)*b
surface=lambda x,y,near=False:read('surface',x,y,near)
ground=lambda x,y,near=False:read('ground',x,y,near)
