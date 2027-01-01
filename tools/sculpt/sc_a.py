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
def sherlock(go):
    # 2.70 m from sole to cap; the tapered block under him is drawn in scans_a.js. A clean closed scan
    v,f,_=raw(28);q=.30;v=turn(v*q,180);y0=.955*q;k=v[(v[:,1]>y0-.01)&(v[:,1]<y0+.12)];b=v[v[:,1]<.05];m=(b.min(0)+b.max(0))/2;print('block',(b.max(0)-b.min(0)).round(3),'centre',m.round(3));v-=[m[0],y0,m[2]];v,f=shell(v,f);h=v[v[:,1]>2.35];e=(h.min(0)+h.max(0))/2;print('head',e.round(3),h.min(0).round(2),h.max(0).round(2))
    c=clay(v,f,.0058);print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),4.,.8);deepen(c,ball3(c,(e[0],2.44,e[2]),.2),1.6,.5);cut(c,.0);done('sherlock',c,40000,focus=((e[0],2.44,e[2]),.24,2.3))
def columbus(go):
    # on his chair with charts and books, all on one bronze slab, 1.95 m high; whole as scanned
    v,f,_=raw(18);q=.195;v=v*q;b=v[v[:,1]<.05];m=(b.min(0)+b.max(0))/2;print('slab',(b.max(0)-b.min(0)).round(3));v-=[m[0],v[:,1].min(),m[2]];v,f=shell(v,f);h=v[v[:,1]>1.72];e=(h.min(0)+h.max(0))/2;print('head',e.round(3),h.min(0).round(2),h.max(0).round(2))
    c=clay(v,f,.0064);print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),4.,.85);deepen(c,ball3(c,(e[0],1.72,e[2]),.2),1.6,.5);cut(c,.004);done('columbus',c,44000,focus=((e[0],1.72,e[2]),.24,2.2))
def thames(go):
    # own sculpture after refs/reach/2.jpg: the head of Father Thames on the keystones of the Temple Stairs arch. z=0 is the face of the stone, y=0 the tip of the beard; every height measured off the photograph as a share of the 2.35 m from crown to beard tip
    c=Clay((-.62,-.02,-.06),(.62,2.42,.74),.0085,.05);r=np.random.default_rng(3)
    c.ell((0,1.80,.02),(.45,.56,.36));c.ell((0,1.42,.14),(.33,.46,.31));c.ell((0,1.02,.10),(.36,.40,.26))
    # headcloth, and its folds sweeping up from behind the ears to a knot above the brow
    c.ell((0,1.97,.0),(.515,.40,.42),.03)
    for s in(-1,1):
        for i in range(7):
            t=i/6;c.tube([(s*(.52-.02*i),1.50+.085*i,.02),(s*(.47-.05*i),1.66+.085*i,.25),(s*(.30-.03*i),1.83+.07*i,.395-.02*i),(s*.03,1.97+.055*i,.45-.035*i)],[.03,.048,.052,.03],.016,9)
    for i in range(3):c.tube([(-.10+.06*i,2.05-.03*i,.43),(.02+.05*i,2.16-.06*i,.44),(.16+.04*i,1.93-.05*i,.41)],[.02,.045,.018],.014,7)
    # short curls of the fringe under the cloth
    for i in range(13):x=-.36+.06*i;z=.43-.95*x*x;c.tube([(x,1.80,z),(x+.02,1.755,z+.03),(x-.01,1.715,z+.012)],[.030,.030,.012],.012,5)
    # brow: a heavy ledge with ragged eyebrows over deep sockets
    c.ell((0,1.62,.16),(.355,.24,.285),.06)
    for s in(-1,1):
        c.cut('ell',(s*.155,1.365,.475),(.125,.085,.115),.04)
        c.ell((s*.155,1.375,.37),(.062,.050,.05),.015);c.tube([(s*.085,1.345,.40),(s*.16,1.325,.425),(s*.235,1.35,.375)],[.014,.020,.012],.012,5)
        for i in range(9):t=i/8;x=s*(.045+.28*t);z=.455-.15*t*t;h=r.uniform(-.02,.02);c.tube([(x,1.505+.02*math.sin(t*3),z-.03),(x+s*.03,1.475+.02*math.sin(t*3),z+.045+h*.5),(x+s*(.045+h),1.425+.02*math.sin(t*3)+h,z+.045)],[.034,.040,.010],.028,5)
        c.ell((s*.225,1.255,.285),(.10,.075,.105),.07);c.cut('ell',(s*.235,1.09,.42),(.075,.12,.07),.07);c.ell((s*.062,1.185,.485),(.040,.036,.050),.03)
    c.tube([(0,1.50,.43),(0,1.36,.49),(0,1.235,.575),(0,1.18,.565)],[.046,.042,.054,.040],.04,9)
    # moustache: two long falls, parted under the nose, the mouth a dark slit between them
    for s in(-1,1):
        for i in range(5):
            o=i/4;c.tube([(s*(.035+.03*o),1.115-.01*i,.505-.03*o),(s*(.115+.06*o),1.00,.50-.05*o),(s*(.150+.075*o),.82-.03*i,.455-.06*o),(s*(.125+.10*o),.60-.07*((i*2)%5)/2,.40-.06*o)],[.036,.055,.048,.012],.014,10)
    c.cut('ell',(0,.94,.47),(.035,.13,.12),.03)
    # beard and hair: strings of different length, hanging wet
    for k in range(64):
        x=r.uniform(-.34,.34);a=abs(x)/.34;y0=r.uniform(.72,1.06)-.05*a;ye=max(.02,(.10+.42*a**1.6)+r.uniform(-.12,.30));z=.37-.20*a*a+r.uniform(-.03,.03);b=r.uniform(-.03,.03)
        c.tube([(x*.92,y0,z),(x+b,(y0*2+ye)/3,z+.015),(x-b,(y0+2*ye)/3,z*.62),(x+b*.6,ye,.045)],[.030,.036,.028,.010],.012,9)
    c.ell((0,.58,.06),(.33,.40,.17),.05)
    for s in(-1,1):
        for i in range(11):t=i/10;c.tube([(s*(.37+.08*t),1.60-.02*i,.27-.20*t),(s*(.395+.07*t+r.uniform(-.025,.025)),1.22,.25-.19*t),(s*(.385+.06*t+r.uniform(-.03,.03)),.92,.20-.14*t),(s*(.37+.05*t+r.uniform(-.03,.03)),.45+.35*t+r.uniform(-.08,.1),.05)],[.030,.034,.030,.010],.005,10)
    x,y,z=grid(c);c.F=np.maximum(c.F,-z+.0).astype(np.float32);done('thames',c,30000,ao=.3);unseen('thames',lambda p:p[...,2]<.004)
TY=.61
def tyndale(go):
    # 1 unit of the scan = .61 m: 2.75 m from sole to cap. Cut off above the moulded bronze base, which is drawn in scans_a.js with the pedestal
    v,f,_=raw(7);b=v[v[:,1]<.5];m=(b.min(0)+b.max(0))/2;v=turn(v-[m[0],5.46,m[2]],-.29)*TY;w=v[f][:,:,1].max(1)>-.12;v,f=shell(v,f[w]);h=v[v[:,1]>2.42];e=(h.min(0)+h.max(0))/2;print('head',e.round(3),h.min(0).round(2),h.max(0).round(2),'open',gaps(f))
    hd=(e[0],2.47,e[2]);near=ball(v,hd,.22);V=denoise(v,f,s=.0185-.0115*near,edge=.5,grain=3.5,it=4,move=4,k=48,log='tyndale');w=V[V[:,1]>2.60]
    for a in range(0,360,30):d=(np.degrees(np.arctan2(w[:,0]-e[0],w[:,2]-e[2]))-a+180)%360-180;k=w[np.abs(d)<12];r=np.hypot(k[:,0]-e[0],k[:,2]-e[2]);t=r>np.percentile(r,90);print(a,'rim r %.3f y %.3f top %.3f'%(r[t].mean(),k[t][:,1].mean(),np.percentile(k[:,1],97)))
    c=clay(V,f,.0086);del V,v,f,w,near;print('grid',c.F.shape,flush=True);deepen(c,np.float32(1),4.,1.0);deepen(c,ball3(c,hd,.22),1.6,.9)
    # the scan has no top to his cap: brim and soft crown after the photographs
    e=(e[0]-.038,0,e[2]+.083);X,Y,Z=grid(c);j=int((2.55-c.lo[1])/c.c)
    for q in range(j,c.F.shape[1]):y=float(c.lo[1]+q*c.c);w=np.where(np.hypot(X-e[0],Z-e[2])<.34,y+.014-CAP[0]-CAP[1]*(Z-e[2])-CAP[2]*(X-e[0]),-9.)[:,0,:];c.F[:,q]=np.maximum(c.F[:,q],w)
    R=ypr3(0,-math.degrees(math.atan(CAP[1])),math.degrees(math.atan(CAP[2])))
    for q,r,k in CAPS:c.frame((e[0],CAP[0],e[2]),R).ell(q,r,k=k)
    c.frame();cut(c,.018)
    # the gown hangs in straight pleats at the back: smooth the scan's pitting along their length only
    from scipy.ndimage import gaussian_filter1d
    y=c.lo[1]+np.arange(c.n[1])*c.c;y=(ramp(y,.5,.7)*(1-ramp(y,1.9,2.08))).astype(np.float32)[:,None];z=c.lo[2]+np.arange(c.n[2])*c.c;z=(1-ramp(z,-.06,.06)).astype(np.float32)[None];x=c.lo[0]+np.arange(c.n[0])*c.c
    for q in range(len(c.F)):w=y*z*float(ramp(x[q],-.34,-.26));c.F[q]=c.F[q]*(1-w)+gaussian_filter1d(c.F[q],6.,axis=0)*w
    done('tyndale',c,44000,focus=(hd,.25,2.2));unseen('tyndale',lambda p:p[...,1]<.024)
CAP=(2.690,.07,.06);CAPS=[((0,-.004,0),(.223,.035,.223),.012),((-.006,.036,-.012),(.168,.058,.165),.03),((.05,.06,.02),(.09,.036,.08),.03)]
def ypr3(y,p,r):
    a,b,g=map(math.radians,(y,p,r));A=np.array([[math.cos(a),0,math.sin(a)],[0,1,0],[-math.sin(a),0,math.cos(a)]]);B=np.array([[1,0,0],[0,math.cos(b),-math.sin(b)],[0,math.sin(b),math.cos(b)]]);C=np.array([[math.cos(g),-math.sin(g),0],[math.sin(g),math.cos(g),0],[0,0,1]]);return A@B@C
# the bench in New Bond Street, in units of the scan (1 = .155 m): x along it from its middle, h above the paving, z forward
ALK=.155
def albench(e=.06):
    """where the bench is: a test on points (x,h,z)"""
    zb=lambda h:np.where(h<1.7,-2.5,-2.5-np.maximum(0,h-2.6)*.235)          # back of the posts
    sb=lambda h:-2.36-.278*(h-3.1)                                          # back of the slats
    def inside(x,h,z):
        a=np.abs(x);o=np.zeros(len(x),bool)
        o|=(a>5.66)&(a<6.4)&(h<6.1)&(z>zb(h)-e-.05)&(z<zb(h)+.66+e)                # back posts
        o|=(a>5.6)&(a<6.45)&(h<2.7)&(z>.8)&(z<1.68)                               # front posts
        o|=(a>5.45)&(a<6.45)&(h>2.6)&(h<4.0)&(z>.7)&(z<1.68);o|=(a>4.9)&(h>1.2)&(h<2.4)&(z>.45)&(z<1.3)          # and the brackets under the front rail
        top=np.interp(z,[-3,-2.2,-.6,.7,1.3,1.75],[4.5,4.5,4.2,4.42,4.42,4.1]);o|=(a>5.5)&(a<6.5)&(h>3.7)&(h<top+e)&(z>-3)&(z<1.82)   # arms
        o|=(a>5.6)&(a<6.45)&(h>.55)&(h<1.15)&(z>-2.5)&(z<1.5);o|=(a>5.6)&(a<6.45)&(h>1.95)&(h<2.8)&(z>-2.5)&(z<1.5)
        o|=(a<6)&(h>1.9)&(h<2.87+e)&(z>.55)&(z<1.17+e);o|=(a<6)&(h>2.3)&(h<2.84+e)&(z>-2.3)&(z<1.17+e)      # front rail and seat
        o|=(a<6)&(h>1.85)&(h<2.95+e)&(z>-2.75)&(z<-2.1+e)
        o|=(a<6)&(h>2.8)&(h<5.2)&(z>sb(h)-e-.06)&(z<sb(h)+.3+e)
        o|=(a<6)&(h>4.9)&(h<6.0)&(z>sb(h)-.17-e)&(z<sb(h)+.42+e)
        return o
    return inside
def allies(go):
    # Lawrence Holofcener, 1995. The bench comes out of the scan and is drawn in scans_a.js; what is left is the two men, closed again where they touched it
    if go:
        v,f,_=raw(8);v=turn(v,1.36);v[:,1]-=.0095*v[:,0]+.0215*v[:,2]+1.574;v[:,0]-=.11;t=v[f].mean(1);w=(t[:,1]>.07)&~albench()(t[:,0],t[:,1],t[:,2]);w&=~((t[:,0]>5.12)&(t[:,1]>2.6)&(t[:,1]<3.95)&(t[:,2]>.25)&(t[:,2]<1.0));w&=~((t[:,0]>1.56)&(t[:,0]<1.85)&(t[:,1]>6.06)&(t[:,1]<6.4)&(t[:,2]<-2.6));v,f=shell(v,f[w],2,2000);print('left',len(f));u,f=np.unique(f,return_inverse=True);v=v[u]*ALK;f=f.reshape(-1,3);np.savez(W+'/raw/al_cut.npz',v=v.astype(np.float32),f=f.astype(np.int32));print(v.min(0).round(3),v.max(0).round(3));sealed('allies',v,f,9,.004,least=2000,weight=6.)
    V,F=held('allies');V[:,0]-=0;H=[]
    for w,t in((V[:,0]<-.2,1.14),(V[:,0]>.05,1.06)):
        h=V[w&(V[:,1]>t)];m=(h.min(0)+h.max(0))/2;H.append((m[0],t,m[2]));print('head',np.round(H[-1],3),h.min(0).round(2),h.max(0).round(2))
    V=denoise(V,F,s=.0062-.0034*np.maximum(ball(V,H[0],.15),ball(V,H[1],.15)),edge=.45,grain=3.,it=3,move=3,k=44,log='allies');c=clay(V,F,.0052);del V,F;print('grid',c.F.shape,flush=True)
    deepen(c,np.float32(1),4.,.8)
    for h in H:deepen(c,ball3(c,h,.14),1.6,.7)
    # flat where they sit and lean: that side is inside the slats
    X,Y,Z=grid(c);Y=Y[0];Z=Z[0];q=np.where((Z<.17)&(Y<.55)&(Y>.3),.425-Y,-9);r=np.where((Y>.46)&(Y<.78),(-2.36-.278*(Y/ALK-3.1)+.12)*ALK-Z,-9);m=np.maximum(q,r).astype(np.float32)
    for i in range(len(c.F)):c.F[i]=np.maximum(c.F[i],m)
    cut(c,.0);done('allies',c,64000,focus=[(h,.15,2.) for h in H],one=3000);unseen('allies',lambda p:(p[...,1]<.006)|((p[...,2]<.165)&(p[...,1]<.431)&(p[...,1]>.35)))
def jenner(go):
    # 1 unit of the scan = .365 m (the stone seat beside him is then .45 m high): seated 1.63 m, in his gown on a gothic chair. Cut off at the top of the bronze slab, which is drawn in scans_a.js
    k=.365;v,f,_=raw(10);v=turn((v-[-.05,5.50,0])*k,.75);w=v[f][:,:,1].max(1)>-.1;v,f=shell(v,f[w]);u,f=np.unique(f,return_inverse=True);v=v[u];f=f.reshape(-1,3);v[:,1]=np.maximum(v[:,1],-.12);h=v[v[:,1]>1.40];e=(h.min(0)+h.max(0))/2;print('box',v.min(0).round(2),v.max(0).round(2),'head',e.round(3),'open',gaps(f))
    hd=(e[0],1.49,e[2]);V=denoise(v,f,s=.0085-.0035*ball(v,hd,.16),edge=.45,grain=3.,it=3,move=3,k=44,log='jenner');c=clay(V,f,.0052);del V,v,f,w;print('grid',c.F.shape,flush=True)
    deepen(c,np.float32(1),4.,1.0);deepen(c,ball3(c,hd,.16),1.6,.7);cut(c,.026);done('jenner',c,44000,focus=(hd,.17,2.2));unseen('jenner',lambda p:p[...,1]<.032)
def sanmartin(go):
    # Juan Carlos Ferraro, 1994. 2.0 m from sole to crown here; a clean closed scan, its slab is drawn in scans_a.js
    v,f,_=raw(20);q=v[v[:,1]<.4];m=(q.min(0)+q.max(0))/2;print('slab',(q.max(0)-q.min(0)).round(3),'open',gaps(f));k=2.0/9.5;a=v[(v[:,1]>.3)&(v[:,1]<.7)];h=np.histogram(a[:,1],40);print('slab top',h[1][h[0].argmax()].round(3))
    v=(v-[m[0],.5,m[2]])*k;h=v[v[:,1]>1.76];e=(h.min(0)+h.max(0))/2;print('head',e.round(3));c=clay(v,f,.0052);del v,f;print('grid',c.F.shape,flush=True);hd=(e[0],1.84,e[2])
    deepen(c,np.float32(1),4.,.7);deepen(c,ball3(c,hd,.17),1.6,.6);cut(c,.004);done('sanmartin',c,44000,focus=(hd,.18,2.2));unseen('sanmartin',lambda p:p[...,1]<.010)
def henry(go):
    # Simoes de Almeida's Henry on his rock. A little over life size: 1.35 m from the plinth to the top of his hat. Clean closed scan
    v,f,_=raw(19);print('size',v.min(0).round(2),v.max(0).round(2),'open',gaps(f));k=1.35/(v[:,1].max()-v[:,1].min());q=v[v[:,1]<v[:,1].min()+.5];m=(q.min(0)+q.max(0))/2;print('foot',((q.max(0)-q.min(0))*k).round(3))
    v=(v-[m[0],v[:,1].min()+.02,m[2]])*k;h=v[(v[:,1]>1.0)&(v[:,1]<1.2)];print('ext',v.min(0).round(3),v.max(0).round(3));hd=v[(abs(v[:,1]-1.12)<.05)&(abs(v[:,0]-h[:,0].mean())<.25)];e=np.median(hd,0);print('head',e.round(3));c=clay(v,f,.0048);del v,f;print('grid',c.F.shape,flush=True);hd=(e[0],1.11,e[2]+.05)
    deepen(c,np.float32(1),4.,.6);deepen(c,ball3(c,hd,.15),1.6,.55);cut(c,.004);done('henry',c,60000,focus=(hd,.17,2.4));unseen('henry',lambda p:p[...,1]<.006)
def diana(go):
    # Feodora Gleichen's huntress with her shell pedestal, 1.35 m from toe to crown. Clean closed scan; y=0 under the block that stands in the bowl
    v,f,_=raw(30);print('size',v.min(0).round(2),v.max(0).round(2),'open',gaps(f));q=v[v[:,1]<v[:,1].min()+.25];m=(q.min(0)+q.max(0))/2;print('block',(q.max(0)-q.min(0)).round(3));k=1.35/6.62
    v=(v-[m[0],v[:,1].min()+.02,m[2]])*k;print('ext',v.min(0).round(3),v.max(0).round(3));h=v[(v[:,1]>1.62)&(abs(v[:,0])<.14)];e=(h.min(0)+h.max(0))/2;print('head',e.round(3));c=clay(v,f,.0052);del v,f;print('grid',c.F.shape,flush=True);hd=(e[0],1.79,e[2])
    deepen(c,np.float32(1),4.,.6);deepen(c,ball3(c,hd,.13),1.6,.55);cut(c,.004);done('diana',c,60000,focus=(hd,.14,2.4));unseen('diana',lambda p:p[...,1]<.006)
def dancer(go):
    # Enzo Plazzotta's Young Dancer with the wicker seat of her stool, 1.66 m from slab to hair knot. y=0 on the slab, x and z from its middle. The stool's canes are drawn in scans_a.js: the scan leaves out their arches and cross
    v,f,_=raw(34);print('size',v.min(0).round(2),v.max(0).round(2),'open',gaps(f));v=(v-[(v[:,0].min()+v[:,0].max())/2,v[:,1].min()+.4907,(v[:,2].min()+v[:,2].max())/2]);U=.1742;v=v*U;t=v[f][:,:,1].max(1)>.002;f=f[t];hd=v[v[:,1]>1.45];e=(hd.min(0)+hd.max(0))/2;print('head',e.round(3))
    # her head is bowed some nine degrees deeper in the photographs, and the tip of the nose shorter
    V=lambda *a:np.array(a,float);d=V(.50,-.42,.76);d/=np.linalg.norm(d);nb=v[(v[:,1]>1.40)&(v[:,1]<1.52)];tip=nb[(nb@d).argmax()];q=v[v[:,1]>1.585];bun=(q.min(0)+q.max(0))/2;print('nose',tip.round(3),'bun',bun.round(3))
    w=np.exp(-((v-tip)**2).sum(1)/(2*.016**2))[:,None];v=v+w*(V(0,.0045,0)-d*.0055)
    pv=V(.105,1.405,-.015);fx=d*[1,0,1];fx/=np.linalg.norm(fx);r_=np.cross(V(0,1,0),fx);p=v-pv;u=p@fx;h=p[:,1];w=np.clip((u*.6+h*.8+.015)/.055,0,1)*(v[:,1]>1.29)*(np.linalg.norm(v-V(.17,1.47,.05),axis=1)<.22);w=w*w*(3-2*w);an=np.radians(9)*w;side=p@r_;u,h=u*np.cos(an)+h*np.sin(an),h*np.cos(an)-u*np.sin(an);v=pv+np.outer(u,fx)+np.outer(h,V(0,1,0))+np.outer(side,r_)
    q=v[v[:,1]>1.585];hd=v[v[:,1]>1.43];bun=(q.min(0)+q.max(0))/2;e=(hd.min(0)+hd.max(0))/2;print('bun',bun.round(3),'head',e.round(3),hd.min(0).round(3),hd.max(0).round(3))
    # only what stands above the slab is laid into the clay, so the slab's faces go first
    c=clay(v,f,.0036,lo=(-.44,-.02,-.44),hi=(.50,1.70,.70));del v,f;print('grid',c.F.shape,flush=True)
    x,y,z=grid(c);L=[((-1.65,-.47),(-1.525,-.53)),((-.39,-1.955),(-.48,-1.72)),((-.28,.55),(-.262,.415)),((.865,-.86),(.655,-.70))];top=(4.69-.4907)*U
    for (a,b),(p,q) in L:
        t=np.clip(y/top,0,1);d_=np.hypot(x-(a+(p-a)*t)*U,z-(b+(q-b)*t)*U);w=y<top;c.F=np.where(w,np.maximum(c.F,.034-d_),c.F).astype(np.float32)
    d_=np.hypot(np.hypot(x+.37*U,z+.69*U)-1.28*U,y-1.27*U);c.F=np.where((z<.60*U)&(y<.5),np.maximum(c.F,.032-d_),c.F).astype(np.float32);del d_,w,t
    from scipy.ndimage import label
    l,n=label(c.F<0);k=np.bincount(l.ravel());print('pieces',sorted(k[1:])[::-1][:6]);c.F[(l>0)&(l!=k[1:].argmax()+1)]=.01;del l
    h=(e[0],1.515,e[2]+.03);deepen(c,np.float32(1),4.,.5);deepen(c,ball3(c,h,.13),1.6,.4)
    # combed hair: fine grooves running back from the brow into the knot, which the scan has smoothed away
    i0=[int((a-b)/c.c) for a,b in zip(V(.0,1.44,-.13),c.lo)];s_=tuple(slice(i,i+int(n_/c.c)) for i,n_ in zip(i0,(.33,.26,.33)));X=np.stack([np.broadcast_to(o,c.F.shape)[s_] for o in(x,y,z)],-1)
    hc=V(e[0],1.52,e[2]);A=bun-hc;A/=np.linalg.norm(A);P=X-hc;ax=P@A;r1=np.cross(A,d);r1/=np.linalg.norm(r1);r2=np.cross(r1,A);a1=P@r1;a2=P@r2;rad=np.hypot(a1,a2);ph=np.arctan2(a1,a2);print('axis',A.round(2))
    S_=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1));hair=S_((ax-HL)/.010+.5)*np.where(ax>.055,S_((rad-.046)/.015),1)*S_((.16-np.linalg.norm(X-hc,axis=-1))/.02);ph=ph+.05*np.sin(ax*60+ph*3);g=np.minimum(np.abs(np.sin(ph*17+.6*np.sin(ph*5)))*1.4,1)*.6+.4*np.minimum(np.abs(np.sin(ph*9.5+1.3+ax*12))*1.6,1);ear=np.minimum(np.linalg.norm(X-hc-.083*r1+.01*A,axis=-1),np.linalg.norm(X-hc+.083*r1+.01*A,axis=-1));hair*=S_((ear-.030)/.012);c.F[s_]+=(.0045*hair*(1-g)).astype(np.float32);print('hair cells',int((hair>.5).sum()))
    cut(c,.002);done('dancer',c,90000,focus=(h,.13,3.4))
HL=-.014
def caryatid(go):
    # own sculpture after refs/diana/3.jpg: one of the four bronze terms under the bowl of the Huntress fountain. y=0 under its plate, top of the capital 1.24; measured at 962 px to the metre
    from dress import Man,hands,V;Y=lambda p:(1250-p)/962
    c=Clay((-.33,-.01,-.12),(.33,1.25,.20),.0036,.012)
    bx=lambda lo,hi,r=.004,sub=False:_bx(c,lo,hi,r,sub)
    P={'arm.L':(.84,.60,-.02),'fore.L':(-.52,.86,.04),'hand.L':(-.45,.88,.10,80),'arm.R':(-.84,.60,-.02),'fore.R':(.52,.86,.04),'hand.R':(.45,.88,.10,80),'thigh.L':(-.10,-1,.05),'shin.L':(-.02,-1,-.02),'thigh.R':(.10,-1,.05),'shin.R':(.02,-1,-.02),'head':(4,0,0),'curl.L':(8,10,10,10,12),'curl.R':(8,10,10,10,12)}
    m=Man(c,P,scale=.585,at=(0,.186,.010),sex='female',age='young',muscle='averagemuscle',more={'head-age-incr':.3});X=m.I;b=m.body.copy();b=np.maximum(b,Y(700)-X[...,1]).astype(np.float32);c.F=np.minimum(c.F,b);T=lambda *q:m.trunk([q])[0];H=lambda *q:m.at('head',q);print('crown',H(0,1.78,0).round(3),'chin',H(0,1.56,.08).round(3),'hip',T(0,.93,.1).round(3),'hands',m.j['wrist.L'].round(3))
    # the pillar below, its sunk panel, foot, plinth and plate; the board behind
    R=[]
    for y,w,f in((Y(1078),.090,.040),(Y(900),.100,.050),(Y(740),.116,.066),(Y(600),.136,.075),(Y(520),.13,.055)):R.append([(-w/2,y,-.05),(-w/2,y,f),(w/2,y,f),(w/2,y,-.05)])
    for a,d in zip(R[:-1],R[1:]):_loft(c,a,d)
    bx((-.022,Y(1015),.03),(.022,Y(735),.10),.003,True);F0=c.F.copy();bx((-.019,Y(1012),-.02),(.019,Y(745),.036),.003)
    bx((-.056,Y(1040),-.06),(.056,Y(1024),.054),.003)
    for i in range(9):t=i/8;w=.046+.012*t*t;z=.046+.030*t**2.2;y=Y(1040+62*t);bx((-w,y-.010,-.06),(w,y+.001,z),.002)
    bx((-.058,Y(1206),-.075),(.058,Y(1104),.074),.003);bx((-.090,0,-.085),(.090,Y(1204),.128),.003);bx((-.060,.02,-.078),(.060,1.215,-.030),.003)
    # cloth round the hips, drawn up to a knot under the breast and falling in front to a stepped end
    n=60;A=np.linspace(-2.15,2.15,n);rows=[]
    for k in range(14):
        t=k/13;top=Y(405)-.030*np.abs(np.sin(A))**1.2;bot=Y(735)+.10*np.abs(A/2.15)**1.5-.012*np.cos(A*5);y=top*(1-t)+bot*t
        rx=np.interp(y,[Y(740),Y(640),Y(540),Y(470),Y(400)],[.063,.078,.090,.088,.076]);rz=np.interp(y,[Y(740),Y(640),Y(540),Y(470),Y(400)],[.066,.083,.088,.080,.072]);fo=.0045*np.sin(A*9+t*3)*(.3+t)+.003*np.sin(A*17-t*2);rows.append(np.stack([(rx+fo)*np.sin(A),y,.008+(rz+fo)*np.cos(A)],1))
    c.sheet(np.array(rows),.0055,.004);c.tube([V(s*.082,Y(400)-.006,-.012) for s in(1,)]+[V(.062,Y(420),.055),V(.015,Y(440),.088)],[.011,.013,.014],.006,6);c.tube([V(-.082,Y(400)-.006,-.012),V(-.062,Y(420),.055),V(-.015,Y(440),.088)],[.011,.013,.014],.006,6)
    c.ell((0,Y(445),.092),(.020,.024,.016),.006)
    for x,w,a,z_ in((-.018,.014,660,.094),(.000,.013,690,.100),(.019,.014,640,.093)):c.tube([V(x*.5,Y(455),.090),V(x,Y(540),z_+.008),V(x*1.05,Y(600),z_+.002),V(x*1.1,Y(a),z_-.006)],[w*.7,w,w,w*.85],.004,7)
    for s in(-1,1):
        for i in range(6):t=i/5;c.tube([V(s*.014,Y(450),.090),V(s*(.05+.012*t),Y(470+45*t),.066),V(s*.088,Y(460+110*t),.004-.02*t)],[.004,.0055,.003],.004,6)
    # head-cloth over the skull with a band at the brow, ribbed lappets down to the breast, and a fluted crown under the capital
    o=H(0,1.655,-.012);tp=float(H(0,1.775,0)[1]);zt=T(0,1.27,.105)[2];c.ell(o+V(0,.022,-.012),(.0545,.060,.058),.006);K=c.F.copy();c.F=np.minimum(c.F,b)
    fc=H(0,1.655,.075);c.cut('ell',fc+V(0,-.020,.030),(.0345,.046,.036),.004);c.F=np.minimum(c.F,b)
    for k in range(2):c.tube([V(.0475*np.sin(a),o[1]+.046-.0085*k+.004*np.cos(a),o[2]+.004+(.066+.002*k)*np.cos(a)) for a in np.linspace(-1.75,1.75,15)],.0042,.0015,3)
    for s in(-1,1):
        for i in range(8):
            t=i/7;x0=.040+.014*t;c.tube([V(s*(.022+.022*t),tp+.004,o[2]+.022-.050*t),V(s*(x0+.006),o[1]+.028,o[2]+.042-.066*t),V(s*(x0+.020+.012*t),o[1]-.050,o[2]+.036-.060*t),V(s*(.046+.036*t),Y(375)+.004*t,zt-.002-.040*t)],[.0052,.0066,.0074,.0062],.0015,9)
        c.tube([V(s*.044,Y(374),zt+.001),V(s*.084,Y(371),zt-.040)],.0055,.002,3)
    c.ell((0,Y(250),-.034),(.080,.12,.030),.008)
    for i in range(19):a=-2.1+4.2*i/18;c.tube([V(.050*np.sin(a),tp-.018,o[2]+.050*np.cos(a)),V(.063*np.sin(a),Y(110),o[2]+.054*np.cos(a)),V(.074*np.sin(a),Y(76),o[2]+.062*np.cos(a))],[.0068,.0078,.0088],.0015,5)
    c.ell((0,(tp+Y(76))/2,o[2]),(.050,.050,.046),.004)
    bx((-.168,Y(76),-.085),(.168,1.238,.120),.003);bx((-.155,Y(88),-.080),(.155,Y(74),.108),.003)
    hands(c,m,(1,2));c.floor(0);close(c,.0085,lambda x,y,z:(np.abs(x)<.105)&(z<.055+.03*(y<.9))&(y>.2));solidify(c);q=tuple(map(float,H(0,1.66,.08)));done('caryatid',c,30000,focus=(q,.10,1.8))
def close(c,r,where):
    """stop up gaps narrower than 2r where asked: swell the clay by r, then take r off again"""
    from scipy.ndimage import distance_transform_edt as edt
    d=edt(c.F>0)*c.c>r;q=r-edt(~d)*c.c;del d;x,y,z=grid(c);w=where(x,y,z);c.F=np.where(w,np.minimum(c.F,gaussian_filter(q.astype(np.float32),.7)+.3*c.c),c.F).astype(np.float32)
def solidify(c):
    """fill hollows shut up inside the clay: nobody sees them and they upset the lighter mesh"""
    from scipy.ndimage import label
    l=label(c.F>0)[0];o=l[0,-1,0];w=(l>0)&(l!=o);print('hollows filled',int(w.sum()));c.F[w]=-.004
def _bx(c,lo,hi,r=.004,sub=False):
    X,Y,Z=[np.arange(c.n[i])*c.c+c.lo[i] for i in range(3)];q=[np.abs(a-(l+h)/2)-(h-l)/2+r for a,l,h in zip((X[:,None,None],Y[None,:,None],Z[None,None,:]),lo,hi)];o=np.sqrt(sum(np.maximum(a,0)**2 for a in q))+np.minimum(np.maximum(np.maximum(q[0],q[1]),q[2]),0)-r
    c.F=(np.maximum(c.F,-o) if sub else np.minimum(c.F,o)).astype(np.float32)
def _loft(c,a,b):
    """a four-sided tapering block between two level rectangles (x0,y,z0)(x0,y,z1)(x1,y,z1)(x1,y,z0)"""
    X,Y,Z=[np.arange(c.n[i])*c.c+c.lo[i] for i in range(3)];a=np.array(a);b=np.array(b);t=((Y-a[0,1])/(b[0,1]-a[0,1])).clip(0,1);x1=(a[3,0]*(1-t)+b[3,0]*t)[None,:,None];z1=(a[1,2]*(1-t)+b[1,2]*t)[None,:,None];z0=a[0,2]
    o=np.maximum(np.maximum(np.abs(X)[:,None,None]-x1,np.maximum(Z[None,None,:]-z1,z0-Z[None,None,:])),np.maximum(a[0,1]-Y,Y-b[0,1])[None,:,None]-.002);c.F=np.minimum(c.F,o).astype(np.float32)
if __name__=='__main__':globals()[sys.argv[1]](sys.argv[-1]!='clay')
