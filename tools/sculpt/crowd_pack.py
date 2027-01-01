"""dist/crowd.bin and dist/crowd-lo.bin from mesh/crowd_*.npz. python crowd_pack.py
File: u32 length of a JSON head, the head, then one deflate-raw stream. The head lists for each figure and fineness the numbers of points and triangles and the lengths of its two byte strings;
triangles are coded against a list of the last edges and points used, points as differences from what their neighbours foretell."""
import base64,json,zlib,numpy as np,sys,os
ROOT='/tmp/s/ag/crowd/'
WALK=['suit','overcoat','puffer','hoodie','dress','hijabi','backpacker','traveller','parent','oldman'];STAND=['phoner','talker','listener','courier','wheelchair','waiting']
NAMES=WALK+STAND
def octa(n,b):
    n=n/np.abs(n).sum(1,keepdims=True);x,y,z=n.T;k=z<0;u=np.where(k,(1-np.abs(y))*np.where(x>=0,1,-1),x);v=np.where(k,(1-np.abs(x))*np.where(y>=0,1,-1),y);m=(1<<b-1)-1;return np.round(np.stack([u,v],1)*m).astype(int)+m
def encode(m,q,nb):
    """m: v (x left, y up, z forward), f, n, a, g, ex"""
    v=m['v']*[-1,1,-1];n=m['n']*[-1,1,-1];f=m['f'].astype(int);P=np.column_stack([np.round(v/q).astype(int),octa(n,nb),np.round(np.clip(m['a'],0,1)*63).astype(int),np.round(np.sqrt(np.clip(m['ex'],0,1))*15).astype(int)]);G=m['g'].astype(int)
    # points that became the same are made one
    K=np.column_stack([P,G]);K,i=np.unique(K,axis=0,return_inverse=True);f=i.ravel()[f];f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])];P=K[:,:-1];G=K[:,-1];nt=len(f)
    E={}
    for t in range(nt):
        for k in range(3):E.setdefault((f[t,k],f[t,(k+1)%3]),[]).append(t)
    done=np.zeros(nt,bool);new=np.full(len(P),-1);order=[];ops=bytearray();ext=bytearray();ef=[];vf=[];cur=0;pred=[]
    def varint(x):
        while x>127:ext.append(x&127|128);x>>=7
        ext.append(x)
    def see(x):
        if x in vf:vf.remove(x)
        vf.insert(0,x);del vf[14:]
    def emit(x,pr):new[x]=len(order);order.append(x);pred.append(pr)
    c=v[0]*0
    cen=P[f][:,:,:3].mean(1)
    for _ in range(nt):
        hit=None
        for i,(a,b,d) in enumerate(ef):       # an edge run the other way round
            for t in E.get((b,a),()):
                if not done[t]:hit=(i,t);break
            if hit:break
        if hit and hit[0]<15:
            i,t=hit;a,b,d=ef[i];k=[k for k in range(3) if f[t,k]==b and f[t,(k+1)%3]==a][0];c_=f[t,(k+2)%3]
            if new[c_]<0:lo=0;emit(c_,(new[a],new[b],new[d]))
            elif c_ in vf:lo=vf.index(c_)+1
            else:lo=15
            ops.append(i<<4|lo)
            if lo==15:varint(len(order)-new[c_])
            del ef[i];done[t]=True;see(c_);ef.insert(0,(b and a if 0 else a,c_,b)) if 0 else None;ef[:0]=[(a,c_,b),(c_,b,a)];del ef[15:]
        else:
            r=np.flatnonzero(~done)
            if order:
                l=P[order[-1],:3];t=r[np.argmin(((cen[r]-l)**2).sum(1))]
            else:t=r[0]
            ops.append(0xF0);done[t]=True;tri=f[t]
            for x in tri:
                if new[x]<0:varint(0);emit(x,(len(order)-1,)*3 if order else None)
                else:varint(len(order)-new[x])
                see(x)
            a,b,c_=tri;ef[:0]=[(a,b,c_),(b,c_,a),(c_,a,b)];del ef[15:]
    Q=P[order];GG=G[order];nv=len(Q);D=np.zeros((nv,8),int);gd=np.zeros(nv,np.uint8)
    for i,pr in enumerate(pred):
        if pr is None:z=np.zeros(8,int);gg=0
        else:
            a,b,d=pr;z=np.r_[Q[a,:3]+Q[b,:3]-Q[d,:3] if a!=b else Q[a,:3],(Q[a,3:]+Q[b,3:])>>1];gg=GG[a]
        D[i]=Q[i]-z;gd[i]=GG[i]^gg
    Z=np.where(D<0,-D*2-1,D*2);pl=[Z[:,k]&255 for k in range(8)]+[Z[:,k]>>8 for k in range(3)];assert (Z[:,:3]>>8).max()<256 and Z[:,3:].max()<256
    vb=b''.join(p.astype(np.uint8).tobytes() for p in pl)+gd.tobytes();return dict(v=nv,t=nt,q=q,b=nb,o=len(ops),e=len(ext)),bytes(ops),bytes(ext),vb
def pack(names,levels,out):
    H=[];A=[];B=[];C=[]
    for n in names:
        z=np.load(ROOT+'mesh/crowd_'+n+'.npz');L=[]
        for lv,q,nb in levels:h,o,e,v=encode({k:z[f'{k}{lv}'] for k in('v','f','n','a','g','ex')},q,nb);L.append(h);A.append(o);B.append(e);C.append(v)
        H.append(dict(n=n,l=L))
    co=zlib.compressobj(9,zlib.DEFLATED,-15,9);d=co.compress(b''.join(x for t in zip(A,B,C) for x in t))+co.flush();h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-len(h)%4);open(out,'wb').write(len(h).to_bytes(4,'little')+h+d);open(out[:-4]+'.txt','w').write(base64.b64encode(open(out,'rb').read()).decode());print(out,os.path.getsize(out),'points',sum(l['v'] for x in H for l in x['l']),'triangles',[sum(x['l'][k]['t'] for x in H) for k in range(len(levels))])
if __name__=='__main__':
    N=[n for n in NAMES if os.path.exists(ROOT+'mesh/crowd_'+n+'.npz')];print(N)
    pack(N,((0,.0007,7),(1,.0012,6),(2,.0025,6)),ROOT+'dist/crowd.bin');pack(N,((1,.0012,6),(3,.0025,6),(4,.004,5)),ROOT+'dist/crowd-lo.bin')
