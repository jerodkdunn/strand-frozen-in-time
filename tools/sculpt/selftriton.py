"""The sea people at the foot of the Queen of Time: a triton with a disc on either side (one mesh and its mirror image), and the two winged girls who kneel against the plinth."""
from vicmem import *
TAU=2*math.pi
def mirror(m):
    for k in('v','n'):m[k]=m[k]*[-1,1,1]
    m['f']=m['f'][:,::-1];F=m['F'][::-1];m['lo']=np.array([-(m['lo'][0]+(F.shape[0]-1)*m['c']),*m['lo'][1:]]);m['F']=F;return m
def triton(cell=.0062,tris=4600):
    """faces +z; the street is on his right"""
    c=Clay((-.46,-.02,-.78),(.46,1.26,.74),cell,.02)
    P={'spine':(0,6,0),'neck':(0,12,0),'head':(0,24,0),'arm.R':(-.30,-.80,.50),'fore.R':(.16,.10,.97),'hand.R':(.15,.35,.92,60),'arm.L':(.30,-.78,.52),'fore.L':(-.22,.12,.96),'hand.L':(-.25,.35,.90,-60),'curl.L':(15,28,34,38,42),'curl.R':(15,28,34,38,42),'thigh.L':(.0,-1,.3),'thigh.R':(.0,-1,.3)}
    m=Man(c,P,sex='male',age='young',muscle='maxmuscle',at=(0,-.64,-.06));J=m.j;H=lambda *p:m.at('head',p);c.F=np.where(gaussian_filter((m.L<8).astype(np.float32),.8)>.5,m.body,1e3).astype(np.float32);hip=m.trunk([[0,.93,.0]])[0]
    # fish from the hips down: forward over the wave, back under him and up into a tight coil
    o=V(-.04,.215,-.47);sp=[o+V(.05*math.cos(a*.5)*0-.012*a*0,-math.cos(a)*(.20-.0155*a),-math.sin(a)*(.20-.0155*a)) for a in np.linspace(0,TAU*1.75,24)];body=[hip+V(0,.10,0),hip,V(0,.20,.14),V(0,.105,.12),V(-.01,.07,-.08),V(-.03,.055,-.28)]+sp
    R=np.r_[[.145,.155,.135,.115,.100,.088],np.linspace(.078,.020,24)];c.tube(body,R,.03,5,flat=.86,axis=(0,1,0))
    # scales over the tail, in rows
    Q=spline(np.column_stack([np.array(body),R]),6)[8:];L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(Q[:,:3],axis=0),axis=1))];s=0;row=0
    while s<L[-1]*.93:
        q=np.array([np.interp(s,L,Q[:,j]) for j in range(4)]);d=np.array([np.interp(min(s+.02,L[-1]),L,Q[:,j]) for j in range(3)])-q[:3];d/=np.linalg.norm(d)+1e-9;u=np.cross(d,(1,0,0));u/=np.linalg.norm(u)+1e-9;w=np.cross(d,u);r=q[3];n=max(7,int(11*r/.1))
        for i in range(n):
            a=(i+.5*(row%2))*TAU/n;e=u*math.sin(a)+w*math.cos(a);p=q[:3]+e*r*(.86+.14*abs(math.cos(a))*.9);c.tube([p-d*.010+e*.004,p+d*.022+e*.007],[r*.24,r*.15],.002,2,flat=.45,axis=e)
        s+=.030+.16*r;row+=1
    # a girdle of weed, and fins
    for i in range(14):a=i*TAU/14;e=V(math.sin(a)*.150,0,math.cos(a)*.118);p=hip+e+V(0,.06,0);c.tube([p,p+e*.18+V(0,-.06,0),p+e*.10+V(0,-.15,0)],[.022,.030,.004],.005,4,flat=.4,axis=e)
    c.crisp(.8,.016,.006)
    c.hair(c.copy(),np.array([H(.078*math.sin(a)*math.cos(b),1.68+.085*math.sin(b),.0+.092*math.cos(a)*math.cos(b)) for b in(-.25,.15,.5,.9,1.3) for a in np.linspace(0,TAU,int(4+13*math.cos(b)),endpoint=False) if not(b<.45 and abs((a+math.pi)%TAU-math.pi)<.85)]),lambda p:V(0,-.55,-1),.10,(.018,.006),(.002,.022),.45,.005,6,.7,1.6,5,.4)
    o2=(J['wrist.L']+J['wrist.R'])/2+V(0,.10,.07);c.ell(o2,(.014,.135,.135),.003)
    c.tube([o2+V(-.016,math.sin(a)*.130,math.cos(a)*.130) for a in np.linspace(0,TAU,40)],.012,.001,1);face(c,m,1.);c.floor(0);print('disc',o2);return c.mesh(tris,.16,focus=(tuple(map(float,H(0,1.64,.08))),.12,1.7))
def girls(cell=.0080,tris=4200):
    c=Clay((-.02,-.02,-.42),(1.06,1.16,.42),cell,.02);x0=.44
    P={'root':(-62,12,0),'spine':(14,0,0),'neck':(-4,0,0),'head':(6,-8,0),'arm.L':(-.25,-.35,.90),'fore.L':(-.85,.35,.30),'hand.L':(-.9,.3,.2,0),'arm.R':(-.75,-.45,.50),'fore.R':(-.90,.30,.10),'hand.R':(-.9,.3,.0,0),'thigh.L':(-.35,-.86,.20),'shin.L':(.92,-.30,-.20),'thigh.R':(-.52,-.72,.25),'shin.R':(.92,-.24,-.20),'foot.L':(.9,-.4,0),'foot.R':(.9,-.4,0)}
    m=Man(c,P,scale=.80,sex='female',age='young',muscle='averagemuscle',at=(x0,-.34,0));J=m.j;lo=min(J[k][1] for k in('lowerleg01.L','lowerleg01.R'))-.05;c.F=m.body.copy()
    W=fall(c,np.where(np.isin(m.L,(4,8,9)),m.body-.010,np.maximum(m.body,.05)).astype(np.float32),(0,-1,0),.10,0.);c.F=np.minimum(c.F,soft(c,W,.014));pleat(c,lambda p:np.stack([.5*(p[:,0]-x0),np.full(len(p),-1.),np.zeros(len(p))],1),lambda p:np.clip((J['spine05'][1]-p[:,1])*9,0,1),.016,.036,.35,4,.25)
    c.F=np.where(np.isin(m.L,(1,2,5,6,7)),np.minimum(c.F,m.body),c.F);coif(c,m,(0,1.66,-.085),.036,10)
    b=m.trunk([[0,1.27,-.10]])[0]
    for z in(-.06,.08):wing(c,[b,b+V(.05,.20,z*1.2),b+V(.14,.40,z*1.5),b+V(.24,.50,z*1.7)],[b+V(.12,-.32,z),b+V(.32,-.18,z*1.3),b+V(.43,.10,z*1.5),b+V(.38,.36,z*1.6),b+V(.24,.50,z*1.7)],12,(.15,.0,1 if z>0 else -1),.045,.011,(.034,.030,.022,.010),bend=.02)
    c.crisp(.8,.016,.006);c.floor(0);h=c.mesh(tris//2,.16);n=len(h['v']);g=dict(h);F=h['F'];M=np.full((2*F.shape[0]-int(round(-2*h['lo'][0]/cell))-1,)+F.shape[1:],.1,np.float32);k=M.shape[0]-F.shape[0];M[k:]=F;M=np.minimum(M,M[::-1])
    g['v']=np.vstack([h['v'],h['v']*[-1,1,1]]);g['n']=np.vstack([h['n'],h['n']*[-1,1,1]]);g['f']=np.vstack([h['f'],h['f'][:,::-1]+n]);g['a']=np.r_[h['a'],h['a']];g['F']=M;g['lo']=np.array([-(M.shape[0]-1)*cell/2,*h['lo'][1:]]);g['body']=len(g['f']);return g
if __name__=='__main__':
    for k in(sys.argv[2:] or('a','b','girls')):
        if k=='girls':save('selfgirls',girls(),sys.argv[1],.014)
        else:m=triton();save('selftri'+k,m if k=='a' else mirror(m),sys.argv[1],.014)
