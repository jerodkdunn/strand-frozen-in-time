"""The mermaid's body, posed through the real cameras: her own photograph, and her twin the Triton (mirrored) for how far forward or back each joint lies."""
from near import *
from fitpose import marks
from body import *
from scipy.optimize import least_squares
SH=dict(sex='female',age='young',muscle='averagemuscle',more={'measure-napetowaist-dist-incr':.9,'measure-waisttohip-dist-incr':.5,'neck-scale-vert-incr':.3,'measure-upperarm-length-incr':.9,'measure-lowerarm-length-incr':.3,'upperarm-muscle-incr':.7,'upperarm-shoulder-muscle-incr':.5,'lowerarm-muscle-incr':.8,'upperarm-scale-depth-incr':.5,'upperarm-scale-horiz-incr':.4,'lowerarm-scale-depth-incr':.5,'lowerarm-scale-horiz-incr':.5,'measure-wrist-circ-incr':.5,'measure-waist-circ-incr':.35,'measure-underbust-circ-incr':.5})
def fit(shape,start,views,pts={},size=1.55,verbose=True,stiff=1.,sz=.08):
    """views: [(Near, {mark:(px,py[,weight])})]; pts: {mark:(x,y,z,weight)}; the cameras stay put, the body moves"""
    v=shaped(**shape);v=v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0];M=marks(v);sk=base()[2];jj=lambda k:v[sk['joints'][k]].mean(0);vb=v[np.unique(base()[1])];back=lambda y:vb[(abs(vb[:,0])<.02)&(abs(vb[:,1]-y)<.025)][:,2].min();y1,y2=jj('spine02____head')[1],jj('spine05____head')[1]+.02;M['backU']=('spine02',V(0,y1,back(y1)));M['backL']=('spine05',V(0,y2,back(y2)));K=[k for k in start if k not in('move',) and not k.startswith('curl')];tw=('root','spine','neck','head')
    x0=np.concatenate([np.array(start[k][:3],float)/(40. if k.partition('.')[0] in tw else 1) for k in K]+[np.array(start['move']),[size]]);n=3*len(K);w=np.concatenate([dict(spine=np.array([5.,6.,8.]),neck=np.array([6.,6.,8.]),head=np.array([3.,3.,5.]),root=np.array([2.5,.3,3.5])).get(k.partition('.')[0],np.full(3,.6)) for k in K])
    def P(x):
        q=dict(start)
        for i,k in enumerate(K):q[k]=tuple(x[3*i:3*i+3]*(40. if k.partition('.')[0] in tw else 1))+tuple(start[k][3:])
        q['move']=tuple(x[n:n+3]/x[n+3]);return q
    def J(x):q=pose(v,P(x),only=M);return {k:p*x[n+3] for k,p in q.items()}
    def f(x):
        q=J(x);r=[(x[:n]-x0[:n])*w*.25*stiff,[(x[n+3]-size)/sz]]
        for s,m in views:
            k=list(m);e=(s.px(np.array([q[j] for j in k]))-np.array([m[j][:2] for j in k],float))/s.m;r.append((e*40*np.array([m[j][2] if len(m[j])>2 else 1. for j in k])[:,None]).ravel())
        for k,p in pts.items():r.append((q[k]-np.array(p[:3]))*40*p[3])
        return np.concatenate(r)
    R=least_squares(f,x0,loss='soft_l1',f_scale=1.,max_nfev=80);q=J(R.x)
    if verbose:
        print('size',R.x[n+3].round(3))
        for s,m in views:k=list(m);e=(s.px(np.array([q[j] for j in k]))-np.array([m[j][:2] for j in k],float))/s.m*100;print({j:x.round(1).tolist() for j,x in zip(k,e)})
        print({k:((q[k]-np.array(p[:3]))*100).round(1).tolist() for k,p in pts.items()})
    return P(R.x),float(R.x[n+3]),q,v
Z1=lambda x,y,w=1.:(x/2+60,y/2+740,w);Z2=lambda x,y,w=1.:(x/2+560,y/2+740,w)
def mermaid(verbose=True):
    c=Clay((-1,-1,-1),(1,1,1),.1);M=Near(c,cams()['243'],photo(243),own_m);m=lambda k,w:(*(TW[k]*[-1,1,1]),w)
    her={'eyeR':Z2(497,183,2),'nose':Z2(558,226,2),'chin':Z2(522,308,2),'earR':Z2(405,212,1.5),'eyeL':Z2(553,180,1),'nape':Z2(385,275,.6),'upperarm01.R':Z2(495,390),'lowerarm01.R':Z2(735,450,1.3),'wrist.R':Z2(1055,452,1.3),'finger3-1.R':Z2(1135,430,.8),'upperarm01.L':Z1(1190,345),'lowerarm01.L':Z1(800,395,1.2),'upperleg01.R':Z2(110,690,.3),'backU':Z1(1215,415,.8),'backL':Z1(975,600,.8)}
    pts={'eyeR':m('eyeL',.15),'nose':m('nose',.15),'chin':m('chin',.15),'lowerarm01.L':(.66,1.27,.18,.25),'wrist.L':(.86,1.20,.62,.4),'wrist.R':(-1.07,1.25,.94,.8),'lowerarm01.R':(-.72,1.24,.76,.4),'root':(.0,.86,-.16,.35)}
    S={'root':(-5,-50,0),'spine':(-5,12,0),'neck':(-12,15,0),'head':(-35,15,0),'arm.R':(-.75,.0,.65),'fore.R':(-.5,-.02,.86),'hand.R':(-.5,-.1,.86,0),'arm.L':(.95,-.15,-.1),'fore.L':(.3,-.1,.95),'hand.L':(.3,-.2,.9,0),'thigh.R':(-.5,-.35,.75),'shin.R':(-.3,-.9,.1),'thigh.L':(.6,-.35,.65),'shin.L':(.4,-.9,.1),'curl.R':(8,24,26,28,30),'curl.L':(8,24,26,28,30),'move':(0,-.4,-.3)}
    C=cams();F=Near(c,C['244'],photo(244),own_m);face={'eyeR':(390,155,2),'eyeL':(590,163,2),'nose':(510,262,2),'chin':(487,490,2),'earR':(243,235,1),'earL':(712,255,1)}
    return fit(SH,S,[(M,her),(F,face)],pts,size=1.69,sz=.02,verbose=verbose)
def cached(name,f,new=False):
    import pickle;p=O_+f'out/{name}.pkl'
    if new or not os.path.exists(p):pickle.dump(f()[:3],open(p,'wb'))
    return pickle.load(open(p,'rb'))
if __name__=='__main__':
    P,s,q=cached('merpose',mermaid,True);print({k:np.round(x,2).tolist() for k,x in P.items()});print({k:q[k].round(2).tolist() for k in('root','spine01','neck01','upperarm01.R','lowerarm01.R','wrist.R','upperarm01.L','lowerarm01.L','wrist.L','upperleg01.R','upperleg01.L','nose','crown')})
