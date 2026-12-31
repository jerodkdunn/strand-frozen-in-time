"""Pose a real body to photographs. Each photograph gets its own camera (far-off lens: a rotation, a scale, a shift); all cameras and all joints are solved
together, so that every part is placed by its relation to all the others in every picture, with true bone lengths holding them to each other."""
from body import *
from scipy.optimize import least_squares
def marks(v):
    """landmarks of the head and trunk on the resting body: name -> (bone, point)"""
    f=base()[1];u=np.unique(f);p=v[u];hd=p[p[:,1]>p[:,1].max()-.27];c=hd[abs(hd[:,0])<.012];nose=c[c[:,2].argmax()];eL=v[_g('joint-l-eye')].mean(0);eR=v[_g('joint-r-eye')].mean(0);low=c[(c[:,1]<nose[1]-.05)&(c[:,1]>nose[1]-.10)];chin=low[low[:,2].argmax()];top=hd[hd[:,1].argmax()];ear=hd[hd[:,0].argmax()]
    M={'nose':('head',nose),'eyeL':('head',eL+[0,0,.012]),'eyeR':('head',eR+[0,0,.012]),'chin':('head',chin-[0,.01,0]),'crown':('head',top),'earL':('head',ear),'earR':('head',ear*[-1,1,1])};s=base()[2];J=lambda k:v[s['joints'][k]].mean(0)
    pit=J('neck01____head')+[0,.0,.06];M['pit']=('spine01',pit);M['nape']=('neck01',J('neck01____head')+[0,.02,-.06]);M['crotch']=('root',[0,J('upperleg01.L____head')[1]-.075,.02]);M['navel']=('spine05',J('spine04____head')+[0,0,.12]);return M
from body import _joint as _g
def cam(a,p):
    """a: yaw,pitch,roll (deg), log scale, x, y -> pixels of points p"""
    y,q,r=np.radians(a[:3]);X=np.array([math.cos(y),0,-math.sin(y)]);D=np.array([math.sin(y)*math.cos(q),math.sin(q),math.cos(y)*math.cos(q)]);U=np.cross(D,X);cr,sr=math.cos(r),math.sin(r);x=p@X;h=p@U;s=math.exp(a[3]);return np.stack([a[4]+s*(x*cr-h*sr),a[5]-s*(x*sr+h*cr)],1)
def solve(v,start,views,extra={},stiff=1.,level=(.01,.03,.12),free=None,verbose=True,ground=0):
    """start: pose dictionary; views: [(camera guess, {mark:(px,py[,weight])})]; extra: more marks. Returns pose, cameras, table of misses."""
    M=marks(v);M.update(extra);K=[k for k in start if k!='move' and not k.startswith('curl') and (free is None or k in free)];x0=np.concatenate([np.array(start[k][:3],float)/(1 if k.partition('.')[0] not in('root','spine','neck','head') else 40.) for k in K]);n=len(x0);C0=[np.array(c,float) for c,_ in views]
    wt=np.concatenate([np.full(3,14. if k=='spine' else 8. if k.partition('.')[0] in('root','neck','head') else 3. if k=='thigh.L' else 1.) for k in K]);level=np.array(level);sc=np.array([1,1,1,.03,20,20]);dim=[c[3] for c in C0]
    def P(x):
        q=dict(start)
        for i,k in enumerate(K):d=x[3*i:3*i+3]*(40. if k.partition('.')[0] in('root','spine','neck','head') else 1);q[k]=tuple(d)+tuple(start[k][3:])
        return q
    def f(x):
        q=pose(v,P(x[:n]),only=M);r=[(x[:n]-x0)*.12*stiff*wt]
        for i in range(len(views)):r.append(x[n+6*i:n+6*i+3]*5*level)
        for i,(c,m) in enumerate(views):
            a=C0[i]+x[n+6*i:n+6*i+6]*sc*5;k=list(m);px=np.array([m[j][:2] for j in k],float);w=np.array([m[j][2] if len(m[j])>2 else 1. for j in k]);s=math.exp(a[3]);r.append(((cam(a,np.array([q[j] for j in k]))-px)/s*8*w[:,None]).ravel())     # misses in body metres
        if ground:r.append(np.array([(q['foot.L']-q['foot.R'])[1]*8*ground]))
        return np.concatenate(r)
    R=least_squares(f,np.concatenate([x0,np.zeros(6*len(views))]),loss='soft_l1',f_scale=.5,max_nfev=60);q=P(R.x[:n]);cams=[C0[i]+R.x[n+6*i:n+6*i+6]*sc*5 for i in range(len(views))];J=pose(v,q,only=M);T=[]
    for (c,m),a in zip(views,cams):
        k=list(m);e=(cam(a,np.array([J[j] for j in k]))-np.array([m[j][:2] for j in k]))/math.exp(a[3])*100;T.append({j:e[i].round(1).tolist() for i,j in enumerate(k)})
    if verbose:
        for a,t in zip(cams,T):print('camera yaw %.0f pitch %.0f roll %.0f'%tuple(a[:3]),'mean miss %.1f cm'%np.mean([math.hypot(*e) for e in t.values()]),{k:e for k,e in t.items() if math.hypot(*e)>4})
    return q,cams,J
