"""One passer-by at a time: body, pose, clothes hung in order from the skin outwards, and the finished parts."""
from crowd_bake import *
import time,hashlib,pickle
from body import _joint
CACHE=os.environ.get("CROWD_CACHE","/tmp/crowd_cache/");os.makedirs(CACHE,exist_ok=True)
T0=1.3
# a dark hollow just behind the lips, in head units from the mouth joint (the lips close .043 below it)
GAP=[(-.043,-.056,.050),(.043,-.056,.050),(.043,-.031,.050),(-.043,-.031,.050),(0,-.043,.0975),(-.0215,-.031,.082),(0,-.031,.092),(.0215,-.031,.082),(-.0215,-.056,.082),(0,-.056,.092),(.0215,-.056,.082)]
GAPF=[(0,8,5),(0,5,3),(8,9,4),(8,4,5),(4,6,5),(9,10,4),(10,7,4),(4,7,6),(10,1,2),(10,2,7)]
class Who:
    def __init__(w,h,pose,shoes='shoes_shoes01',shoe_scale=1.,sole=True):
        w.h=h;w.parts=[];w.layers=[];w.coll=[];w.todo=[];w.key='';w.t=time.time()
        if shoes:
            x,P,W,_=proxy(h,shoes);c=comps(P,len(x));n=np.bincount(c);k=np.isin(c,np.argsort(-n,kind='stable')[:2]);w.shoe=pick(x,P,k,W);w.sock=pick(x,P,~k,W);h.set(pose,(w.shoe[0],w.shoe[2]))
        else:w.shoe=None;h.set(pose)
        w.say('posed')
    def say(w,*a):print('%.0fs'%(time.time()-w.t),*a,flush=True)
    def put(w,x,W):return w.h.skin(x,W,w.h.G,w.h.H)
    def add(w,v,f,g,**k):
        d=dict(k);q=part(v,f,g,d.pop('ex',None),d.pop('imp',1.),d.pop('n',None),d.pop('name',''));q.update(d);w.parts.append(q);return q
    def colliders(w,feet=True):
        o=[bodycoll(w.h,grow=.0)]
        if w.shoe is not None and feet:o.append(skincoll(w.h,w.shoe[0],tris(w.shoe[1]),w.shoe[2]));o+=[skincoll(w.h,w.sock[0],tris(w.sock[1]),w.sock[2])] if len(w.sock[0]) else []
        return o+[clothcoll(c) for c in w.layers[-2:]]
    def fall(w,v,f,W,goal,**o):
        k={q:o.pop(q) for q in('wind','settle','selfr','sub','g','mu','damp','T','lead') if q in o};feet=o.pop('feet',False);c=Cloth(v,f,W,goal,**o);c.tag=tags(W,o.get('legs_',feet));k['tag']=c.tag;hs=hashlib.md5(b''.join(np.ascontiguousarray(a).tobytes() for a in(c.v.round(5),c.f,c.goal.round(4),c.L.round(6),c.al,c.wd,c.thk,w.h.G.round(5),w.h.H.round(5)))+repr((sorted((a,b) for a,b in k.items() if a!='tag'),feet,w.key,'t6')).encode()).hexdigest();w.key=hs;fn=CACHE+hs+'.npy'
        if os.path.exists(fn):c.track=list(np.load(fn));c.x=c.track[-1].astype(float)
        else:c.fall(w.h,w.colliders(feet),**{'T':T0,**k});np.save(fn,np.array(c.track,np.float32))
        w.layers.append(c);w.say('fell',len(v));return c
    def tuck(w,x,outer,gap=.003,reach=.03):
        """press a lower layer back under the one above it"""
        n=normals(outer.x,outer.f);t=cKDTree(outer.x);d,i=t.query(x);s=((x-outer.x[i])*n[i]).sum(1);k=(d<reach)&(s>-gap);x=x.copy();x[k]-=n[i[k]]*(s[k]+gap)[:,None];return x
    def person(w,look=(0,0),pockets='',**o):
        h=w.h;x,Q,W,ex,dk,n0=flesh(h,**o);v=w.put(x,W);f=tris(Q)
        for sd in pockets:q=W[:,[i for i,n in enumerate(BN) if n.startswith(('wrist','finger','metacarpal')) and n.endswith('.'+sd)]].sum(1)>.35;f=f[~q[f].any(1)]       # a hand in a pocket is not seen
        hd=f[:,0]<n0;fo=[(h.on('head',h.v[_joint('joint-mouth')].mean(0)+[0,.03*h.h/1.75,.0]),.055*h.h/1.75,9.)]+[(h.on('head',h.v[np.unique(GR['helper-%s-eye'%q])].mean(0)+V(0,.010,.01)),.024*h.h/1.75,45.) for q in 'lr']
        for m,imp in((hd,45),(~hd,6)):
            g=f[m];u,i=np.unique(g,return_inverse=True);w.add(v[u],i.reshape(-1,3),SKIN,ex=ex[u],dark=dk[u],imp=imp,solid=True)
        w.focus=fo
        # the dark behind the lips
        M=facemap(h);q=M['mouth']+np.array(GAP)*M['s'];Wh=np.zeros((len(GAP),len(BN)),np.float32);Wh[:,BI['head']]=1;w.add(w.put(q,Wh),np.array(GAPF),DARK,solid=True,imp=3)
        x,f,W,e=eyes(h,look);w.add(w.put(x,W),f,EYE,ex=e,imp=30,floor=(160,36,3))
        y,q,Wn=pick(h.v,GR['body'],(h.v[:,1]>h.J[SK['bones']['neck01']['head']][1]-.12)&(np.abs(h.v[:,0])<.18),WM)
        return w
    def feet(w,g=SHOE,sole=SOLE,solepart=None,sockg=SOCK):
        x,P,W=w.shoe
        x,Q,W=split(x,P,W);v=w.put(x,W);f=tris(Q);c=v[f].mean(1)
        # the sole: what lies low on the resting shoe
        r=x[f].mean(1);lo=r[:,1].min();s=r[:,1]<lo+(solepart or .022);fn=np.cross(x[f[:,1]]-x[f[:,0]],x[f[:,2]]-x[f[:,0]])
        for m,gg,imp in((~s,g,2.5),(s,sole,1.5)):
            if m.any():a,b=sub2(v,f[m]);w.add(a,b,gg,imp=imp)
        x,P,W=w.sock
        if sockg is not None and len(x):w.add(w.tuck(w.put(x,W),w.layers[0],.004,.05) if w.layers else w.put(x,W),tris(P),sockg,imp=.6,solid=True)
    def cloth(w,c,g,fg=None,imps={},skip=(),**k):
        """a fallen garment; fg: garment number for each triangle, when it is of several stuffs"""
        if fg is None:return w.add(c.x,c.f,g,**k)
        n=normals(c.x,c.f);im=k.pop('imp',1.)
        for q in set(np.unique(fg))-set(skip):u,i=np.unique(c.f[fg==q],return_inverse=True);w.add(c.x[u],i.reshape(-1,3),int(q),n=n[u],imp=imps.get(int(q),im),**k)
    def hair(w,V_,imp=3.):v,f,W=V_;return w.add(w.put(v,W),f,HAIR,imp=imp,solid=True)
def sub2(v,f):u,i=np.unique(f,return_inverse=True);return v[u],i.reshape(-1,3)
def skincoll(h,v,f,W):
    def fn(t):G,H=h.at(t);x=h.skin(v,W,G,H);return x,normals(x,f),t
    return Coll(fn,tags(W,body=True),.12)
def outfit(h,name,sel,div=0):
    """part of a ready-made suit of clothes: sel(list of components by size)->which; refined div times"""
    x,P,W,_=proxy(h,name);c=comps(P,len(x));k=np.argsort(-np.bincount(c),kind='stable');ids=[k[i] for i in(sel if hasattr(sel,'__len__') else [sel])];x,P,W=pick(x,P,np.isin(c,ids),W)
    for _ in range(div):x,P,W=split(x,P,W)
    return x,tris(P),W
WALK=dict(L=dict(z=.33,x=.07,yaw=6,pitch=19,toe=6,reach=.995),R=dict(z=-.36,x=-.07,yaw=-7,pitch=-33,toe=29,reach=.97))
RELAX=([(6,10,8),(14,26,20),(18,30,22),(22,32,24),(26,34,26)],1.5)
ROOT='/tmp/s/ag/crowd/'
def finish(w,name,P={},cy=.92,H=1.95,A=(0,60,120,180,240,300)):
    """keep the full figure, and photograph it"""
    for q in w.todo:q()
    p=w.parts;v=np.vstack([q['v'] for q in p]);o=np.cumsum([0]+[len(q['v']) for q in p]);f=np.vstack([q['f']+a for q,a in zip(p,o)]);n=np.vstack([normals(q['v'],q['f']) for q in p]);m=dict(v=v,f=f,n=n,a=np.concatenate([q.get('dark',np.ones(len(q['v']))) for q in p]),g=np.concatenate([np.full(len(q['v']),q['g']) for q in p]),ex=np.vstack([q['ex'] for q in p]))
    hp=w.h.on('head',w.h.v[_joint('joint-mouth')].mean(0)+[0,.045,-.05]);fd=w.h.G[BI['head']]@V(0,0,1);yaw=math.degrees(math.atan2(fd[0],fd[2]))
    pickle.dump(dict(parts=p,focus=w.focus,P=P,cy=cy,H=H,face=dict(at=tuple(hp),yaw=yaw)),open(CACHE+name+'.pkl','wb'));m['a']=m['a']*shade(v,f,n,.006,60);views(m,ROOT+f'out/h_{name}.jpg',P,face=dict(at=tuple(hp),yaw=yaw),cy=cy,H=H,A=A);w.say('drawn',len(f))
def fitted(p,w,most=.0078):
    """the dark wall behind a mouth, set to this face: at the height where the lips really meet, and behind the skin everywhere"""
    X=w[1]-w[0];Y=w[3]-w[0];k=np.linalg.norm(X)/.079;X=X/np.linalg.norm(X);Y=Y/np.linalg.norm(Y);Z=np.cross(X,Y);c=w[4];s=np.vstack([b['v'] for b in p if b['g']==SKIN and b.get('solid')])-c;s=np.stack([s@X,s@Y,s@Z],1)/k;s=s[(np.abs(s)<[.06,.035,.07]).all(1)]
    def front(x,y,a=.004,b=.0025):q=s[(np.abs(s[:,0]-x)<a)&(np.abs(s[:,1]-y)<b),2];return q.max() if len(q) else np.nan
    ys=np.arange(-.022,.0221,.0005);P=np.array([front(0,y,.004,.0009) for y in ys]);P=np.interp(ys,ys[~np.isnan(P)],P[~np.isnan(P)]);D=np.array([min(P[max(0,i-12):i].max(),P[i+1:i+13].max())-P[i] if -.0078<ys[i]<(.0118 if k<.87 else most) else -1 for i in range(len(ys))]);y0=ys[D.argmax()]
    G=np.array(GAP)[:,:2]*.906;G[:,1]-=G[4,1];G[:,1]=y0+G[:,1]*.75;V_=np.array([(x,y,front(x,y)) for x,y in G]);V_[:,2]=np.where(np.isnan(V_[:,2]),np.nanmin(V_[:,2])-.01,V_[:,2])-np.array([.016]*4+[.0035,.010,.008,.010,.010,.008,.010]);o=np.arange(len(V_))!=4;V_[o,2]=np.minimum(V_[o,2],front(V_[4,0],y0)-.006)
    for _ in range(12):       # wherever it comes too near the outside it is drawn back
        bad=0
        for t in GAPF:
            for a in np.linspace(0,1,7):
                for b in np.linspace(0,1-a,max(2,int(7*(1-a)))):
                    q=V_[t[0]]*(1-a-b)+V_[t[1]]*a+V_[t[2]]*b
                    if abs(q[1]-y0)>.0016:
                        e=q[2]-front(q[0],q[1])+.0035
                        if e>0:V_[[i for i in t if i!=4],2]-=e*.7;bad=max(bad,e)
                        if e>0 and 4 in t:V_[4,2]-=e*.25
        if bad<.0003:break
    print('mouth: lips meet at %.1f mm, wall %.1f mm behind them'%(y0*1000,(front(0,y0)-V_[4,2])*1000));return c+k*(V_[:,:1]*X+V_[:,1:2]*Y+V_[:,2:]*Z)
def bake(name,budgets=(9000,2500,600,700,250)):
    k=dict(wheelchair=(1.1,1.3,2.,1.8,2.),parent=(1.25,1.4,1.6,1.6,1.6),traveller=(1,1,1.2,1.2,1.25),courier=(1,1,1.1,1.1,1.1)).get(name,(1,)*5);budgets=[int(a*b) for a,b in zip(budgets,k)]      # two people, or a chair, take more
    t=time.time();D=pickle.load(open(CACHE+name+'.pkl','rb'));p=D['parts']
    if name=='hijabi':      # nothing of the neck shows under the scarf
        c=[q['v'][4] for q in p if q['g']==DARK and len(q['v'])==len(GAP)][0]
        for q in p:
            if q['g']==SKIN:m_=q['v'][q['f']].mean(1);q['f']=q['f'][~((m_[:,1]<c[1]-.0225)&(m_[:,1]>c[1]-.20)&(np.linalg.norm(m_[:,[0,2]]-c[[0,2]]*[1,.4],axis=1)<.13))]
    for q in p:      # (the man in the overcoat has a nose that hangs low over the lip)
        if q['g']==DARK and len(q['v'])==len(GAP):q['v']=fitted(p,q['v'],.003 if name=='overcoat' else .0078)
    R=raw(p);print('%.0fs seen'%(time.time()-t),flush=True);L=lods(R,p,budgets,D['focus'])
    for m in L[:2]:          # the hollow behind the lips is too narrow a thing for the count of what is seen: put back whole
        for q in p:
            if q['g']==DARK and len(q['v'])==len(GAP):
                # and the ledge of the lower lip just before it, facing the sky within the closed mouth, is in the dark
                c=q['v'][4];X=q['v'][1]-q['v'][0];Y=q['v'][3]-q['v'][0];w_=np.linalg.norm(X);X=X/w_;w_*=.72;Y=Y/np.linalg.norm(Y);r=(m['v']-c)/w_;k=(m['g']==SKIN)&(np.abs(r@X)<.5)&(np.abs(r@Y)<.20)&(np.linalg.norm(r,axis=1)<.55);m['a']=np.where(k,m['a']*(1-.97*np.clip((m['n']@Y-.30)/.30,0,1)),m['a'])
                # the inside of the lips and the cheeks beside them, seen through the parted mouth from the side: dark backs
                cc=m['v'][m['f']].mean(1)-c;Z_=np.cross(X,Y);tt=m['f'][(m['g'][m['f']]==SKIN).all(1)&(np.abs(cc@X)<1.05*w_)&(np.abs(cc@Y-.05*w_)<.24*w_)&(cc@Z_>-1.3*w_)];i_,tt=np.unique(tt,return_inverse=True);o=len(m['v']);nk=len(i_)
                m.update(v=np.vstack([m['v'],m['v'][i_]]),f=np.vstack([m['f'],tt.reshape(-1,3)[:,::-1]+o]),n=np.vstack([m['n'],-m['n'][i_]]),a=np.r_[m['a'],np.full(nk,.15)],g=np.r_[m['g'],np.full(nk,DARK)],ex=np.vstack([m['ex'],np.zeros((nk,2))]));print('mouth backs',tt.size//3)
                o=len(m['v']);m.update(v=np.vstack([m['v'],q['v']]),f=np.vstack([m['f'],q['f']+o]),n=np.vstack([m['n'],normals(q['v'],q['f'])]),a=np.r_[m['a'],np.full(len(GAP),.15)],g=np.r_[m['g'],np.full(len(GAP),DARK)],ex=np.vstack([m['ex'],np.zeros((len(GAP),2))]))
    np.savez_compressed(ROOT+'mesh/crowd_'+name+'.npz',**{f'{k}{i}':m[k].astype(np.float32 if k in('v','n','a','ex') else np.int32) for i,m in enumerate(L) for k in m});print({int(k):int((L[0]['g'][L[0]['f'][:,0]]==k).sum()) for k in np.unique(L[0]['g'])},'%.0fs'%(time.time()-t),[len(m['f']) for m in L],[len(m['v']) for m in L],flush=True);show(name)
def zoom(name,i,at,h,yaws=(0,90,180,270),out='z',pitch=4,W=500):
    D=pickle.load(open(CACHE+name+'.pkl','rb'));p=D['parts']
    if i<0:m=dict(v=np.vstack([q['v'] for q in p]),f=np.vstack([q['f']+a for q,a in zip(p,np.cumsum([0]+[len(q['v']) for q in p]))]),n=np.vstack([q['n'] if q['n'] is not None else normals(q['v'],q['f']) for q in p]),g=np.concatenate([np.full(len(q['v']),q['g']) for q in p]),ex=np.vstack([q['ex'] for q in p]));m['a']=None
    else:z=np.load(ROOT+'mesh/crowd_'+name+'.npz');m={k:z[f'{k}{i}'] for k in('v','f','n','a','g','ex')}
    sheet([shoot(m['v'],m['f'],m['n'],colour(m,D['P']),dict(yaw=y,pitch=pitch,at=at,h=h),W=W,H=W,ao=m['a'],cull=i>=0) for y in yaws],4,ROOT+f'out/{out}.jpg')
def show(name):
    D=pickle.load(open(CACHE+name+'.pkl','rb'));z=np.load(ROOT+'mesh/crowd_'+name+'.npz');L=[{k:z[f'{k}{i}'] for k in('v','f','n','a','g','ex')} for i in range(5)];cy,H=D['cy'],D['H'];views(L[0],ROOT+f'out/c_{name}.jpg',D['P'],face=D['face'],cy=cy,H=H,cull=1)
    sheet([shoot(m['v'],m['f'],m['n'],colour(m,D['P']),dict(yaw=25,pitch=4,at=(0,cy,0),h=H),W=400,H=620,ao=m['a'],cull=1) for m in L],5,ROOT+f'out/l_{name}.jpg')
if __name__=='__main__':
    import sys
    for n in sys.argv[1:]:bake(n)
