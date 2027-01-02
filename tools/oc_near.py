"""oc_near.py <id> <name> [drop below this height of the model, m] : one OpenCities model (survey/landmarks) for use up close -> src/oc_<name>.js, drawn by src/oc_kit.js.
Flat faces are gathered; every wall over 3.5 m wide gets its own patch of baked light, and what sits on it shares that patch."""
import sys,json,struct,base64,numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
S='/home/user/london-digital-twin/survey/landmarks';ID,NM=sys.argv[1:3];m=next(q for q in json.load(open(S+'/models.json')) if q['id']==ID)
b=open(f'{S}/glb/{ID}.glb','rb').read();l=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+l]);o=28+l
def acc(i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];n=a['count']*{'SCALAR':1,'VEC3':3}[a['type']];return np.frombuffer(b,{5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']],n,o+v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],-1)
look_glass=lambda n:n.split()[0] in('glass','lit') or n.split('#')[1] in('39434b','38424a','414c54')
FC=[];MT=[];WN=0
def wind(P,T,n,A):
    """some makers wind a closed solid inside out, or a face against its neighbours (their viewer draws both sides): every shell is made to agree with itself and closed ones to face out"""
    T=T.copy();n=n.copy();e={}
    for t,(a,c,d) in enumerate(T):
        for u,v in((a,c),(c,d),(d,a)):e.setdefault((min(u,v),max(u,v)),[]).append((t,u<v))
    nb=[[] for _ in T]
    for r in e.values():
        if len(r)==2:(t,a),(u,b)=r;nb[t].append((u,a==b));nb[u].append((t,a==b))
    seen=np.full(len(T),-1);flip=np.zeros(len(T),bool);shells=[]
    for s in range(len(T)):
        if seen[s]>=0:continue
        q=[s];seen[s]=len(shells);k=0
        while k<len(q):
            t=q[k];k+=1
            for u,same in nb[t]:
                if seen[u]<0:seen[u]=seen[s];flip[u]=flip[t]^same;q.append(u)
        q=np.array(q);f=flip[q];
        if A[q][f].sum()>A[q][~f].sum():flip[q]=~f
        shells.append(q)
    Z=np.where(flip[:,None],T[:,::-1],T);op=np.zeros(len(shells),bool)
    for r in e.values():
        if len(r)%2:
            for t,_ in r:op[seen[t]]=True
    for i,q in enumerate(shells):
        g=P[Z[q]]-P[Z[q]].mean((0,1));v=np.einsum('ij,ij->i',np.cross(g[:,0],g[:,1]),g[:,2]).sum()/6
        if not op[i] and v<-1e-6:flip[q]=~flip[q]
    T[flip]=T[flip][:,::-1];n[flip]*=-1;return T,n,int(flip.sum())
for q in j['meshes'][0]['primitives']:
    nm=j['materials'][q['material']]['name'];MT.append(nm);p=acc(q['attributes']['POSITION']).astype(float);p=np.c_[p[:,0]+m['x'],-p[:,2]+m['y'],p[:,1]+m['z']];ix=acc(q['indices']).ravel().astype(int)
    r,iv=np.unique(np.round(p*100).astype(int),axis=0,return_inverse=True);P=r/100;T=iv.ravel()[ix].reshape(-1,3);n=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]);A=np.linalg.norm(n,axis=1);k=A>2e-4;T=T[k];n=n[k]/A[k,None];A=A[k]/2
    gl=look_glass(nm)
    if not gl:T,n,wn=wind(P,T,n,A);WN+=wn
    e={};I=[];J=[] # panes may be wound either way round: taken as one, and turned to face out with their wall
    for t,(a,c,d) in enumerate(T):
        for u,v in((a,c),(c,d),(d,a)):
            f=(min(u,v),max(u,v))
            for s in e.get(f,()):
                if (abs(n[s]@n[t]) if gl else n[s]@n[t])>.9995:I.append(s);J.append(t)
            e.setdefault(f,[]).append(t)
    _,lb=connected_components(coo_matrix((np.ones(len(I)),(I,J)),(len(T),)*2),False)
    for c in range(lb.max()+1):
        t=np.where(lb==c)[0]
        if gl:k=n[t]@n[t[0]]<0;T[t[k]]=T[t[k]][:,::-1];n[t[k]]*=-1
        N=(n[t]*A[t,None]).sum(0);N/=np.linalg.norm(N);u,iv=np.unique(T[t].ravel(),return_inverse=True);FC.append(dict(gl=gl,m=len(MT)-1,n=N,a=A[t].sum(),p=P[u],t=iv.reshape(-1,3),w=-1))
W=[];FL=0
for f in FC:
    n=f['n'];f['c']=f['p'].mean(0)
    if abs(n[2])>.2 or f['a']<6 or f['gl']:continue
    h=np.hypot(n[0],n[1]);d=np.array([-n[1],n[0]])/h;s=f['p'][:,:2]@d;z=f['p'][:,2]
    if np.ptp(s)<3.5 or np.ptp(z)<2.5:continue
    nn=np.array([n[0],n[1]])/h;k=f['p'][0,:2]@nn;a=d*s.min()+nn*k;c=d*s.max()+nn*k;f['w']=len(W);W.append([a,c,z.min(),z.max(),nn,d])
for f in FC:
    if f['w']>=0:continue
    be=None
    for i,(a,c,z0,z1,nn,d) in enumerate(W):
        q=f['c'];s=(q[:2]-a)@d;L=np.hypot(*(c-a));e=(q[:2]-a)@nn
        if -.4<s<L+.4 and z0-.6<q[2]<z1+.6 and -1.3<e<1.6:
            v=abs(e)+(0 if (abs(f['n'][:2]@nn)>.9 if f['gl'] else f['n'][:2]@nn>-.1) else 3)
            if be is None or v<be[0]:be=(v,i)
    if be and be[0]<3:
        f['w']=be[1]
        if f['gl'] and f['n'][:2]@W[be[1]][4]<0:f['n']=-f['n'];f['t']=f['t'][:,::-1];FL+=1
# --- what the eye would meet: rays against every triangle
TR=np.concatenate([f['p'][f['t']] for f in FC]);OW=np.repeat(np.arange(len(FC)),[len(f['t']) for f in FC]);TN=np.array([f['n'] for f in FC])[OW];TA=TR[:,0];E1=TR[:,1]-TA;E2=TR[:,2]-TA;LO=TR.min(1);HI=TR.max(1)
def hits(o,d,far):
    """first hits of one ray: distances and triangle numbers"""
    q=o+d*far;a=np.minimum(o,q)-.01;b=np.maximum(o,q)+.01;k=np.where(((LO<=b)&(HI>=a)).all(1))[0]
    h=np.cross(d,E2[k]);det=(E1[k]*h).sum(1);ok=abs(det)>1e-9;k=k[ok];h=h[ok];det=det[ok];s=o-TA[k];u=(s*h).sum(1)/det;g=np.cross(s,E1[k]);v=g@d/det;t=(E2[k]*g).sum(1)/det;m=(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6)&(t>1e-4)&(t<far);z=np.argsort(t[m]);return t[m][z],k[m][z]
out=dbl=0
for i,f in enumerate(FC):
    n=f['n'];g=f['p'][f['t']];c=g.mean(1);f['wide']=(f['gl'] or MT[f['m']].endswith('33302e')) and abs(n[2])<.3 and np.hypot(*np.ptp(f['p'][:,:2],0))>8*np.ptp(f['p'][:,2])
    if f['gl'] or MT[f['m']].endswith('33302e'):
        S=np.concatenate([c,*[c+(g[:,k]-c)*.85 for k in range(3)]]);e=0
        for o in S:
            t,k=hits(o+n*.62,-n,.62-.0005);t=t[OW[k]!=i]
            if len(t):e=max(e,.62-t[0])
        f['push']=e+.03 if e else (.012 if f['gl'] else 0);out+=e>0
    b=c[np.argmax(np.linalg.norm(np.cross(g[:,1]-g[:,0],g[:,2]-g[:,0]),axis=1))];t,k=hits(b-n*.003,-n,400.);f['dbl']=not f['gl'] and (not len(t) or TN[k[0]]@-n<0);dbl+=f['dbl']
for f in FC:
    if f.get('push'):f['p']=f['p']+f['n']*f['push']
print('panes brought forward',out,'faces shown from both sides',dbl)
FC=[f for f in FC if not f['wide']] # long dark strips are joints in the source, not windows
FC.sort(key=lambda f:(f['m'],f['w']));x0,y0,z0=[float(round(v)) for v in(m['x'],m['y'],m['z'])]
V=[];X=[];G=[]
for f in FC:
    V.append(np.round((f['p']-[x0,y0,z0])*100).astype('<i2'));X.append(f['t'].astype('<u2'));G+=[f['m']|(256 if f['a']>.9 else 0)|(512 if f['dbl'] else 0),f['w'],len(f['p']),len(f['t'])]
E=lambda a:base64.b64encode(a.tobytes()).decode();open(f'src/oc_{NM}.js','w').write(f"// {m['name']}: shapes from OpenCities (opencities.dev, {m['made_by']}), (c) OpenStreetMap contributors, {m['licence']}; made by tools/oc_near.py\nexport default"+json.dumps(dict(o=[x0,y0,z0],m=MT,w=[[*[round(float(v),2) for v in(*a,*c,z0_,z1_)]] for a,c,z0_,z1_,_,_ in W],g=E(np.array(G,'<i2')),v=E(np.concatenate(V)),t=E(np.concatenate(X))),separators=(',',':'))+';\n')
print('faces turned',WN,'panes turned',FL);print(ID,'faces',len(FC),'walls with light',len(W),'of',sum(f['w']>=0 for f in FC),'big for headset',sum(len(f['t']) for f in FC if f['a']>.9),'of',sum(len(f['t']) for f in FC));import os;print(os.path.getsize(f'src/oc_{NM}.js')//1024,'KB');A=sorted(W,key=lambda w:-np.hypot(*(w[1]-w[0])));print([(np.hypot(*(w[1]-w[0])).round(1),round(w[3]-w[2],1)) for w in A[:12]])
if '-v' in sys.argv:
    d=[];
    for f in FC:
        if f['gl'] and f['w']>=0:
            a,c,_,_,nn,_=W[f['w']];e=(f['p'][:,:2]-a)@nn;d.append((e.min(),e.max(),f['a'],len(f['t'])))
    d=np.array(d);print(len(d),np.percentile(d[:,0],[5,25,50,75,95]).round(3),np.percentile(d[:,1]-d[:,0],[50,90,99]).round(3),'tris per pane',np.bincount(d[:,3].astype(int))[:8],'areas',np.percentile(d[:,2],[10,50,90]).round(2));print('glass not on a wall',sum(f['gl'] and f['w']<0 for f in FC))
if '-w' in sys.argv:
    from collections import Counter
    K=Counter();TR=np.concatenate([f['p'][f['t']] for f in FC]);OW=np.repeat(np.arange(len(FC)),[len(f['t']) for f in FC]);TN=np.array([f['n'] for f in FC])[OW];TA=TR[:,0];E1=TR[:,1]-TA;E2=TR[:,2]-TA;LO=TR.min(1);HI=TR.max(1);ex=[]
    for i,f in enumerate(FC):
        if not f['gl'] or abs(f['n'][2])>.3:continue
        for c in f['p'][f['t']].mean(1):
            t,k=hits(c+f['n']*6,-f['n'],6-.0005);k2=OW[k]
            if len(k2) and k2[0]!=i:
                g=FC[k2[0]];K[MT[g['m']],round(6-t[0],1),'front' if g['n']@f['n']>0 else 'back']+=1;ex.append((i,c.round(1),k2[0]))
            else:K['clear']+=1
    print(K.most_common(20));print(ex[:5])
