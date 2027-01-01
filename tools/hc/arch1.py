import sys;sys.path[:0]=['tools/hc','tools/sculpt']
import numpy as np
d=np.load('scan/arch.npz');v=d['v'].astype(float);f=d['f'];t=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);A=np.linalg.norm(t,axis=1);n=t/(A[:,None]+1e-12);m=v[f].mean(1);A/=2
def pk(ax,sg,cond,th):
    k=(n[:,ax]*sg>.97)&cond;h,e=np.histogram(m[k,ax],bins=np.arange(m[:,ax].min(),m[:,ax].max(),.05),weights=A[k]);h=np.convolve(h,[1,1,1],'same');o=[(round(e[i]+.025,2),round(h[i],1)) for i in range(1,len(h)-1) if h[i]>th and h[i]>=h[i-1] and h[i]>h[i+1]];return o
y=m[:,1]
print('tilt',[round(float(np.average(n[(n[:,1]>.98)&(y<-16)&(np.abs(m[:,0])<3)][:,i])),4) for i in(0,2)])
for nm,c in [('low -14.5..-3',(y>-13.5)&(y<-4)),('podium',(y<-14.8)),('entab',(y>-2.4)&(y<.6)),('attic',(y>.6)&(y<8))]:
    print(nm);print(' x-',pk(0,-1,c,2.5));print(' x+',pk(0,1,c,2.5));print(' z-',pk(2,-1,c,2.5));print(' z+',pk(2,1,c,2.5))
print('up',pk(1,1,y>-99,2.5));print('down',pk(1,-1,y>-99,2))
