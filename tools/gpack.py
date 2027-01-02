"""gpack.py file.json ... : rewrites the big number lists of a published piece in place as differences, so they travel about a third lighter. src/unpack.js reads them back; pieces not packed still load."""
import sys,json,base64,numpy as np
def enc(a,k):
    a=np.asarray(a,np.int64).reshape(-1,k);d=np.diff(a,axis=0,prepend=np.zeros((1,k),np.int64));return pl(np.where(d<0,-2*d-1,2*d).astype(np.uint32).T.ravel(),k)
def high(t):
    # points are numbered as first used: each corner says how far back from the newest point it lies, 0 for a new one
    f=t.ravel();w=np.maximum.accumulate(np.r_[-1,f])[:-1]+1;return pl((w-f).astype(np.uint32),1)
def pl(z,k):
    n=4 if z.max(initial=0)>>24 else 3 if z.max(initial=0)>>16 else 2
    return [k,n,len(z),base64.b64encode(b''.join((z>>(8*i)&255).astype(np.uint8).tobytes() for i in range(n))).decode()]
def order(v,i):
    # triangles in strips of neighbours, points numbered as they are first used
    v=np.asarray(v).reshape(-1,3);t=np.asarray(i).reshape(-1,3);c=v[t][:,:,:2].mean(1);kd=v[t[:,0],2];b=800.;X=np.floor(c[:,0]/b).astype(int);Y=np.floor(c[:,1]/b).astype(int);o=np.lexsort((c[:,1],c[:,0],np.where(X%2==0,Y,-Y),X));t=t[o]
    t=np.stack([t[np.arange(len(t)),(np.argmin(t,1)+k)%3] for k in range(3)],1);f=t.ravel();u,ix=np.unique(f,return_index=True);s=u[np.argsort(ix)];m=np.zeros(len(v),int);m[s]=np.arange(len(s));return v[s],m[t]
if __name__=='__main__':
    for f in sys.argv[1:]:
        D=json.load(open(f))
        if 'gz' in D or not D.get('g'):continue
        v,t=order(D['g']['v'],D['g']['i']);D['gz']=[enc(v,3),high(t)];del D['g']
        for k in('road','mk','pt','walk'):pass
        json.dump(D,open(f,'w'),separators=(',',':'),ensure_ascii=False)
