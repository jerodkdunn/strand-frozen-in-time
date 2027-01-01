"""The statues of scans_a.js from real scans (sources and licences: CREDITS.txt). python -I sc_a.py <name> [clay]   clay: reuse the sealed surface"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
def peterpan(go):
    H=4.2;h=(.06,3.93,.07);v,f,_=raw(11);v,f=shell(v*H/10,f);print('open',gaps(f))     # already a closed, clean surface
    V=denoise(v,f,s=.0032-.0022*ball(v,h,.17),edge=.35,grain=2.5,it=2,move=2,log='peterpan');c=clay(V,f,.0062);print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),4.,.9);deepen(c,ball3(c,h,.17),1.6,.7);cut(c,0.);done('peterpan',c,44000,focus=(h,.2,2.4))
def physenergy(go):
    # nose to tail 3.80 m (Art UK); laid level by the underside of its own bronze base, which stays on
    v,f,_=raw(29);v,f=shell(v*.354,f);v=turn(upright(v,foot(v,f,.3)),-90);v[:,1]-=np.percentile(v[:,1],.3);m=centre(v,f,-1,.12);v-=[m[0],0,m[2]];u=v[np.unique(f)];print('size',u.min(0).round(3),u.max(0).round(3));extent(v,f,[.02,.1,.2],.02)
    v,f=tess(v,f,2);V=denoise(v,f,s=.0125-.009*ball(v,HEAD,.3),edge=.42,grain=3.5,it=3,move=2,k=40,log='physenergy');c=clay(V,f,.0085);print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),4.5,.7);cut(c,0.);done('physenergy',c,42000,focus=(HEAD,.28,2.2))
HEAD=(-.68,3.14,-.72)
def cavalry(go):
    # 5.2 m to the point of the sword (the horse stands 2.2 m at the withers); the bronze ground, cut ragged by the scanner, gets a flat slab under it
    v,f,_=raw(17);v,f=shell(v*.52,f);v=turn(v,-94)-[-.05,.1,0];h=(.305,3.5,-.09);v,f=tess(v,f,1);c=clay(v,f,.0092);print('grid',c.F.shape,flush=True);X,Y,Z=grid(c);b=np.maximum(np.maximum(np.abs(X)-.63,np.abs(Z)-1.2),np.maximum(.0-Y,Y-.2));c.F=np.minimum(c.F,b.clip(-.04,.04)).astype(np.float32)
    deepen(c,np.float32(1),3.5,.6);done('cavalry',c,46000,focus=(h,.26,2.3))
def curls(c,ce,r,n,ang,size=.02,rows=8,seed=2,lo=-.2,tight=1.1):
    """short waved locks laid over a skull the camera did not see: ce centre, r radii, from the crown down to ang radians"""
    g=np.random.default_rng(seed);T=c.F.copy();ce=np.array(ce);r=np.array(r)
    for i in range(n):
        a=i*2.399;t=ang*((i+.5)/n)**.55;d0=np.array([math.sin(t)*math.sin(a),math.cos(t),math.sin(t)*math.cos(a)]);p=ce+d0*r*1.25;ph=g.random()*6;k=0
        while c.at(T,p)>.002 and k<80:p=p-d0*.003;k+=1
        if k>=80:continue
        d=np.array([math.sin(a)+.3,-.5,math.cos(a)+.2]);P=[]
        for j in range(rows):q=c.grad(T,p,.006);p=p-q*(c.at(T,p)-.0005);P.append(p.copy());w=d-q*(d@q);w/=np.linalg.norm(w)+1e-9;w=w+np.cross(q,w)*tight*math.sin(ph+j*.9);p=p+w*size*.55
        c.tube(P,np.interp(np.linspace(0,1,rows),[0,.3,.7,1],[.25,.62,.55,.1])*size,.004,3,gn=3,gd=.35,gp=ph,flat=.7)
def features(c,o,u,n,w=.034,eye=-.022,mouth=-.112,k=1.):
    """eyes and mouth cut again where the scan's shade blurred them: o the root of the nose, u up the face, n out of it"""
    u=np.array(u,float);u/=np.linalg.norm(u);n=np.array(n,float);n-=u*(n@u);n/=np.linalg.norm(n);x=np.cross(u,n);T=c.F.copy();o=np.array(o,float)
    def on(a,b):
        p=o+x*a+u*b+n*.07
        for _ in range(90):
            if c.at(T,p)<.001:break
            p=p-n*.0015
        return p
    for s in(-1,1):
        q=on(s*w,eye);c.ell(tuple(q+n*.006*k),(.019*k,.011*k,.011*k),.008,sub=True);c.ell(tuple(q-n*.0115*k),(.0155*k,.0125*k,.0155*k),.003)
        L=[on(s*w+a*k,eye+b*k)+n*.0005 for a,b in((-.019,-.001),(-.010,.0085),(0,.0105),(.010,.0085),(.019,-.002))];c.tube(L,np.array([.002,.0034,.0038,.0034,.002])*k,.003,4)
        L=[on(s*w+a*k,eye+b*k)-n*.0006 for a,b in((-.017,-.003),(-.008,-.0085),(0,-.0095),(.008,-.0085),(.017,-.003))];c.tube(L,np.array([.0015,.0026,.0028,.0026,.0015])*k,.003,4)
    M=[on(a*k,mouth+b*k)+n*.0012 for a,b in((-.027,-.001),(-.013,.001),(0,-.0008),(.013,.001),(.027,-.001))];c.tube(M,np.array([.0022,.0036,.004,.0036,.0022])*k,.003,5,sub=True)
def huskisson(go):
    # figure 2.54 m from sole to crown; the scan stops at the brow line, where no camera looked down on him: the skull is closed and his short hair laid over it
    top=1.838
    if go:v,f,_=raw(6);v=v*.432;c=centre(v,f,1.45,1.7);v-=[c[0],top,c[2]];f=f[((v[f][:,:,1]>-.09)&((v[f][:,:,1]>.004)|(abs(v[f][:,:,0])<.5))).all(1)];v,f=shell(v,f);sealed('huskisson',v,f,9,0)
    V,F=held('huskisson');hc=(.04,2.40,.195);head=ball(V,(.04,2.36,.19),.24,.05);V=denoise(V,F,s=.0095-.0015*head,edge=.5,grain=3.5,it=4,log='huskisson');c=clay(V,F,.0049,.07);print('grid',c.F.shape,flush=True)
    deepen(c,np.float32(1),5.,.8);features(c,(.04,2.283,.322),(0,.77,.635),(0,-.635,.77));c.ell(hc,(.128,.142,.158),.03);curls(c,hc,(.128,.142,.158),70,1.45,.03);cut(c,.012);done('huskisson',c,30000,focus=((.04,2.35,.2),.22,2.6))
def foch(go):
    # 3.20 m from hoof to cap; parted from the modelled plinth that came with it, whose outline is drawn in scans_a.js
    v,f,_=raw(21);v=v*.372-[0,.517,0];h=(.02,2.93,.08);v,f=shell(v,f);k=v[v[:,1]>.02];c=clay(v,f,.0071,lo=(k[:,0].min()-.03,.006,k[:,2].min()-.03),hi=k.max(0)+.03);print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),4.,.7);done('foch',c,44000,focus=(h,.24,2.3))
def suffragette(go):
    # the scroll alone, its foot 0 at the crown of the domed plinth; its coarse lettering is smoothed a touch and cut a little deeper
    v,f,_=raw(32);v=(v-[.01,2.145,.345])*.33;b=(v[f][:,:,1]>-.004).all(1);v,f=shell(v,f[b]);c=clay(v,f,.0058,.03,lo=(v[:,0].min()-.03,.014,v[:,2].min()-.03));print('grid',c.F.shape,flush=True)
    from scipy.ndimage import median_filter
    c.F=median_filter(median_filter(c.F,3),3);deepen(c,np.float32(1),3.5,.6);done('suffragette',c,26000)
def shakespeare(go):
    # 2.80 m with the lectern he leans on; already clean and closed, so it is only sampled and cut a little deeper
    v,f,_=raw(27);v=v*.28;v,f=shell(v,f);c=clay(v,f,.0057,.03,lo=(v[:,0].min()-.03,.004,v[:,2].min()-.03));print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),3.5,.6);done('shakespeare',c,40000,focus=((-.09,2.49,-.06),.24,2.5),one=False)
def dolphin(go):
    # a heraldic dolphin standing on its chin against a pedestal, +z outwards: not from a scan
    c=Clay((-.26,0,-.24),(.26,1.28,.5),.0062,.02);S=[(0,.13,.26),(0,.155,.12),(0,.30,.03),(0,.50,.045),(0,.70,.10),(0,.87,.10),(0,1.0,.03)];R=[.075,.135,.15,.125,.095,.065,.04];c.tube(S,R,.02,8)
    c.ell((0,.16,.20),(.115,.105,.15),.05);c.ell((0,.23,.20),(.075,.06,.10),.04);c.tube([(0,.155,.28),(0,.17,.37),(0,.185,.43)],[.07,.055,.035],.03,6,flat=.8);c.tube([(0,.085,.25),(0,.07,.34),(0,.06,.40)],[.055,.045,.025],.02,6);c.ell((0,.118,.38),(.07,.016,.09),.012,sub=True)
    for s in(-1,1):
        c.ell((s*.088,.215,.255),(.034,.034,.034),.01);c.ell((s*.112,.215,.265),(.014,.014,.014),.006,sub=True);c.tube([(s*.045,.235,.305),(s*.083,.25,.265),(s*.100,.235,.20)],[.012,.02,.012],.01,5)
        for i in range(5):a=i/4;c.tube([(s*.11,.20+.03*i,.12),(s*(.19+.01*i),.20+.055*i,.09),(s*(.235-.01*i),.22+.075*i,.05)],[.018,.017,.006],.007,5)
        for i in range(6):c.tube([(s*.02,.99,.03),(s*(.05+.028*i),1.08+.012*(5-i),.05),(s*(.06+.034*i),1.13+.022*(5-i),.02-.01*i)],[.02,.022,.006],.008,5)
    c.tube([(0,.30,.15),(0,.42,.185),(0,.58,.20),(0,.74,.195),(0,.88,.15)],[.018,.045,.05,.04,.012],.012,8,flat=.45,axis=(1,0,0))
    for i in range(9):t=i/8;y=.36+.47*t;z=.165+.035*math.sin(t*3.1);c.tube([(0,y-.02,z-.02),(0,y+.02,z+.035),(0,y+.06,z+.05)],[.02,.014,.004],.01,4)
    for r in range(13):
        y=.32+.047*r;q=min(r/12,1);cz=np.interp(y,[.30,.50,.70,.87],[.03,.045,.10,.10]);w=np.interp(y,[.30,.50,.70,.87],[.15,.125,.095,.065])
        for k in range(11):
            a=(k+.5*(r%2))/11*2*math.pi;d=np.array([math.sin(a),0,math.cos(a)])
            if d[2]>.93:continue
            p=np.array([0,y,cz])+d*(w-.003);c.ell(tuple(p),(.040*(1-.45*q),.036,.0105),.004,(math.degrees(a),14,0))
    done('dolphin',c,12000)
def burns(go):
    # 2.43 m with the rough ground he sits on; cut from the scanned pedestal, which is drawn in scans_a.js
    v,f,_=raw(25);v=v*.42;q=v[abs(v[:,1]-1.1)<.3];m=(q.min(0)+q.max(0))/2;v-=[m[0],1.765,m[2]];v,f=shell(v,f);k=v[v[:,1]>.1];c=clay(v,f,.0063,.03,lo=(k[:,0].min()-.05,.008,k[:,2].min()-.05),hi=k.max(0)+.05);print('grid',c.F.shape,flush=True)
    deepen(c,np.float32(1),3.5,.65);done('burns',c,40000,focus=((-.085,2.26,-.24),.22,2.2))
def camelcorps(go):
    # the bronze alone: camel and rider, and the two reliefs from the sides of the plinth, brought forward to stand on its face
    v,f,_=raw(9);v=turn(v*.3,180);q=v[abs(v[:,1]-.3)<.2];m=(np.percentile(q,1,0)+np.percentile(q,99,0))/2;v-=[m[0],0,m[2]];v[:,0]-=.015*(v[:,1]-.3);y0=1.745;v[:,1]-=y0
    f=f[(v[f][:,:,1]>-.95).all(1)];u,i=np.unique(f,return_inverse=True);v=v[u];f=i.reshape(-1,3);v=denoise(v,f,s=.0072,edge=.5,grain=3.5,it=4,log='camel');k=v[v[:,1]>.03]
    c=clay(v,f,.0046,.03,lo=(-.37,-.9,k[:,2].min()-.03),hi=(.37,k[:,1].max()+.03,k[:,2].max()+.03));print('grid',c.F.shape,flush=True);x,y,z=(a if a.shape==c.F.shape else np.broadcast_to(a,c.F.shape) for a in grid(c)[:3]);R=c.F.copy();n=8;h=c.F.shape[0]//2
    R[n:]=np.where(x[n:]>0,c.F[:-n],R[n:]);R[:-n]=np.where(x[:-n]<0,c.F[n:],R[:-n]);b=np.maximum(np.maximum(abs(y+.499)-.343,abs(z+.007)-.296),.312-abs(x))
    R=np.maximum(R,b);T=c.F.copy();j=int(.962/.0046);i=int(.905/.0046)
    from scipy.ndimage import median_filter
    T[:,i:j]=median_filter(T[:,i-7:j+7],9)[:,7:-7];T=np.maximum(T,.014-y);c.F=np.where(y>-.06,T,R).astype(np.float32);deepen(c,np.float32(1),3.5,.85);done('camelcorps',c,40000,focus=((0,1.1,.0),.16,2.3),one=3000)
SULL=[(.565,.58),(.60,.515),(.62,.495),(.68,.458),(.72,.428),(.80,.422),(.815,.435),(.845,.435),(.86,.378),(.92,.352),(.98,.343),(1.10,.328),(1.28,.31),(1.52,.287),(1.76,.263),(2.0,.241),(2.3,.212),(2.36,.209),(2.37,.226),(2.44,.226),(2.455,.192),(2.5,.177),(2.53,.164),(2.602,.161)]
def sullivan(go):
    # 3.5 m in all. Only the bronze is kept, the bust and the mourner: the granite pillar and its steps are taken away by the very shape that scans_a.js draws
    v,f,_=raw(23);v=turn(v*.35,180);v=denoise(v,f,s=.0105,edge=.5,grain=3.5,it=4,log='sullivan');z1=1.19
    c=clay(v,f,.0064,.03,lo=(-.66,.1,-.34),hi=(.78,3.53,z1));print('grid',c.F.shape,flush=True);x,y,z=grid(c);e=.004;h=np.interp(y,[a for a,_ in SULL],[b for _,b in SULL])-e;box=lambda w,y1:np.maximum(np.maximum(abs(x+.005)-w,abs(z+.084)-w),y-y1)
    from scipy.ndimage import label;deepen(c,np.float32(1),4.,.8)
    V=[(h,2.612),(.583-e,.567),(.913-e,.218),(3.,.097)];P=np.minimum.reduce([box(w,t)*np.ones_like(c.F) for w,t in V]);m=.03;n=6
    # what the scan took for bronze on the faces of the granite: gone, unless the figure itself leans against it there
    l,_=label((c.F<0)&(P>m));q=np.bincount(l.ravel());q[0]=0;K=(l>0)&(q[l]>25000);print('pieces',np.sort(q)[-5:],flush=True);A=K.copy()
    for ax,sg in((2,-1),(2,1),(0,-1),(0,1),(1,-1)):
        side={0:x+.005,1:0*y+1,2:z+.084}[ax];T=K.copy()
        for i in range(n):T|=np.roll(T,sg,ax)
        A|=T&(side*-sg>0)
    c.F=np.maximum(c.F,-P);c.F=np.where((P<=m)&~A,np.maximum(c.F,2*c.c),c.F).astype(np.float32)
    c.F=np.maximum(c.F,(.104-y)*np.ones_like(c.F)).astype(np.float32);done('sullivan',c,44000,focus=((0,3.15,-.05),.24,2.2),one=20000)
def charles(go):
    # the king and the carved block under him, from the top of the sandstone plinth up; 1.95 m from his feet, and the crown of the head, which the scan closed smooth, gets its curls back
    v,f,_=raw(4);v=v*.33;q=v[abs(v[:,1]-.6)<.06];m=(np.percentile(q,1,0)+np.percentile(q,99,0))/2;v-=[m[0]-.007,.315+.475,m[2]-.037];k=v[v[:,1]>.1]
    f=f[(v[f][:,:,1]>-.25).all(1)];u,i=np.unique(f,return_inverse=True);v=v[u];f=i.reshape(-1,3);c=clay(v,f,.0054,.03,lo=(k[:,0].min()-.04,.004,k[:,2].min()-.04),hi=k.max(0)+.04);print('grid',c.F.shape,flush=True)
    deepen(c,np.float32(1),4.5,.9);h=k[k[:,1]>2.36];e=(h.max(0)+h.min(0))/2;print('crown',h.min(0),h.max(0));curls(c,(e[0],2.37,e[2]),(.11,.13,.125),50,1.05,.026,lo=-.2);done('charles',c,40000,focus=((e[0],2.33,e[2]),.2,2.4))
SPIRE=[(4.7,1.43),(5.0,1.38),(5.4,1.28),(5.8,1.17),(6.2,1.07),(6.6,.97),(7.0,.87),(7.4,.75),(7.8,.64),(8.2,.53),(8.6,.43),(9.0,.31),(9.4,.22),(9.8,.14),(10.2,.08)]
def bay(name,th):
    # one eighth of the stone crown from the capitals up, half a bay of the scan and its mirror, so that eight of them close without a seam; the walk sets four of each kind in a ring
    V=np.load('../../raw/bv.npy').astype(float)-[-.01,.70,.035];f=np.load('../../raw/1.npz')['f'] if os.path.exists('../../raw/1.npz') else np.load('../../raw/bf.npy')
    v=turn(V,-th);k=.0076;n=3;g=(v[f][:,:,0].min(1)<.95)&(v[f][:,:,0].max(1)>-.12)&(v[f][:,:,2].max(1)>-.12)&(v[f][:,:,1].max(1)>1.9)&(v[f][:,:,1].min(1)<5.6);f=f[g];u,i=np.unique(f,return_inverse=True);v=v[u];f=i.reshape(-1,3)
    c=clay(v,f,k,.03,lo=(-n*k,2.10,-.04),hi=(.83,5.42,1.99),air=(-1,-1,-1));print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),4.,.8);m=c.F.shape[0]-1-n
    F=c.F[n:];c.F=np.concatenate([F[:0:-1],F]);c.lo=np.array([-m*k,c.lo[1],c.lo[2]]);c.n=np.array(c.F.shape);x,y,z=grid(c);a=math.radians(22.5)
    w=abs(x)*math.cos(a)-z*math.sin(a)-.008;s=np.where(y>4.68,np.interp(y,[q[0] for q in SPIRE],[q[1] for q in SPIRE])-.03-z,-9.);c.F=np.maximum(np.maximum(c.F,w),np.maximum(s,2.165-y)).astype(np.float32);done(name,c,24000,one=300)
    # the cut sides and the back of the parapet lie against the next bay and the spire: nobody ever sees them
    P=f'{W}/mesh/sc_{name}.npz';m=dict(np.load(P));v,f=m['v'],m['f'];p=v[f];sd=(abs(abs(p[...,0])*math.cos(a)-p[...,2]*math.sin(a)-.006)<.0065).all(1)
    o=np.interp(p[...,1],[q[0] for q in SPIRE],[q[1] for q in SPIRE]);bk=((p[...,1]>4.66)&(p[...,2]<o+np.where(p[...,1]>4.85,.06,-.018))).all(1);f=f[~(sd|bk)];u,i=np.unique(f,return_inverse=True);print('kept',len(f),'of',len(p))
    for q in('v','n','vf','nf','a'):m[q]=m[q][u]
    m['f']=i.reshape(-1,3).astype(f.dtype);m['body']=len(f);np.savez(P,**m)
def buxton(go):bay('buxton',0)
def buxtonb(go):bay('buxtonb',45)
def unseen(name,pick):
    # drop the faces that lie against the stonework: nobody sees them, and big flats spoil the lightening
    P=f'{W}/mesh/sc_{name}.npz';m=dict(np.load(P));p=m['v'][m['f']];f=m['f'][~pick(p).all(1)];u,i=np.unique(f,return_inverse=True);print('kept',len(f),'of',len(p))
    for q in('v','n','vf','nf','a'):m[q]=m[q][u]
    m['f']=i.reshape(-1,3).astype(f.dtype);m['body']=len(f);np.savez(P,**m)
def reach(go,arms=False):
    # the river wall of the map is 1.22 m high, and so is the piece of it in the scan: that gives the scale. Only the bronzes are kept, a boy on each side under a river god's mask, and apart from them the arms and the two lion masks of the front
    v,f,_=raw(2);q=.44;v=turn((v-[.04,.97,-.60])*q,-.8);P0=v[(abs(v[:,1]-.75)<.05)&(v[:,2]>.4)];print('skew left',np.polyfit(P0[:,0],P0[:,2],1)[0]);hx,hz=2.46*q,1.17*q;e=.011
    def side(c,i,n):
        for k in range(1,n):c[i-k]=c[i]
    if not arms:
        c=clay(v,f,.0062,.03,lo=(-1.73,1.535,-.57),hi=(1.73,3.28,.57));print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),4.,.8);x,y,z=grid(c)
        cap=np.where(y>2.98,.05,0.)+np.where((y>3.06)&(abs(z)>.27),9.,0.);cap=np.where((y>2.93)&(abs(z)>.30),9.,cap)
        cap=np.where(abs(z)>.38,np.maximum(cap,.05),cap)
        c.F=np.maximum(np.maximum(c.F,hx+e+cap-abs(x)),1.565-y).astype(np.float32);i=int((hx+e+.004)/.0062);m=c.F.shape[0]/2
        a=int(round(m+i));b=int(round(m-i))-1
        for k in range(1,5):c.F[a-k]=np.minimum(c.F[a-k],c.F[a]);c.F[b+k]=np.minimum(c.F[b+k],c.F[b])
        done('reach',c,40000,focus=((0,2.3,0),1.2,1.),one=9000);return
    u=v[f].mean(1);f=f[(u[:,2]>.3)&(abs(u[:,0])<1.6)];i,j=np.unique(f,return_inverse=True);v=v[i];f=j.reshape(-1,3);v=denoise(v,f,s=.011,edge=.6,grain=4,it=5,log='arms')
    c=clay(v,f,.0056,.03,lo=(-1.5,.42,.36),hi=(1.5,4.08,.68),air=(0,-1,-1));print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),4.,1.1);x,y,z=grid(c);ax=abs(x-.004)
    o=np.ones_like(c.F)*9.
    # the masks: round, on the blocks beside the tablet
    for s in(-1,1):o=np.minimum(o,np.maximum(np.hypot(x-s*3.05*q,y-1.43*q)-.165,.935*q-.0+.012-z))
    X=ax/q;Y=y/q+.97;P=(Y>7.84)&(((X<.84)&(Y>8.1))|((X<1.28)&(Y<8.74)));o=np.minimum(o,np.where(P,np.where((X<.84)&(Y>8.1),.60+.60,.60+.56+.03)*q-z,9.))
    c.F=np.maximum(c.F,o);c.F=np.minimum(c.F,np.maximum(np.maximum(np.maximum(ax-.83*q,(8.74-Y)*q),np.maximum((Y-9.62)*q,z-(.60+.685)*q)),(.60+.60)*q-z)).astype(np.float32);done('reacharms',c,16000,one=2500);unseen('reacharms',lambda p:p[...,2]<np.where(p[...,1]<1.8,.935*q+.0155,np.where((abs(p[...,0])<.84*q)&(p[...,1]>7.13*q),1.2*q+.004,1.19*q+.004)))
def reacharms(go):reach(go,True)
if __name__=='__main__':globals()[sys.argv[1]](sys.argv[-1]!='clay')
