"""Richard I by Carlo Marochetti: the rider. Pose solved from four photographs at once (joints within a few centimetres), then mail, surcoat, belts, crowned helmet and sword."""
from dress import *
from lionhorse import on,march,strand,band,rivets,chain
from scipy.ndimage import gaussian_filter as gf
from richhead import SH,HP,HR,smin,links,head,place
P0={'root':(1.9,6.,-3.71),'spine':(3.91,6.53,-3.87),'neck':(-27.7,-.15,13.6),'head':(22.,-14.6,-3.9),'arm.R':(-.89,.43,.08),'fore.R':(-.42,.90,.11),'hand.R':(-.10,.98,.10),'arm.L':(.10,-.96,.22),'fore.L':(-.45,-.44,.76),'hand.L':(-.66,-.05,.66),'thigh.R':(-.48,-.53,.70),'shin.R':(-.11,-.99,.13),'foot.R':(-.22,-.42,.90),'thigh.L':(.58,-.50,.65),'shin.L':(.04,-.97,.23),'foot.L':(.34,-.42,.88),'curl.L':(20,60,70,70,66),'curl.R':(20,60,62,64,66)}
AT=(.012,1.209,.067);SC=2.027
def mail(c,m,mask,amp=.0055,p=.034):
    """ring rows run round every limb and level round the trunk"""
    J=m.j;I=np.argwhere((np.abs(c.F)<4*c.c)&mask);P=I*c.c+c.lo;lab=m.L[I[:,0],I[:,1],I[:,2]];T=np.zeros(len(P));U=np.zeros(len(P));done=np.zeros(len(P),bool)
    for s in'LR':
        side=(P[:,0]>J['neck01'][0])==(s=='L');cl=J['clavicle.'+s];sg=[((5,),J['upperarm01.'+s],J['lowerarm01.'+s]),((6,7),J['lowerarm01.'+s],J['wrist.'+s]),((8,),J['upperleg01.'+s],J['lowerleg01.'+s]),((9,),J['lowerleg01.'+s],J['foot.'+s]),((10,),J['foot.'+s],J['toe3-1.'+s])];o=0.
        for L_,a,b in sg:
            if L_[0]==8:o=0.
            d=b-a;l=np.linalg.norm(d);d/=l;k=np.isin(lab,L_)&side;q=P[k]-a;t=q@d;e=np.cross(d,[0.,.12,1.]);e/=np.linalg.norm(e);f=np.cross(d,e);an=np.arctan2(q@e,q@f);R={5:.155,6:.115,8:.19,9:.125,10:.10}[L_[0]];T[k]=o+t;U[k]=an*R;done|=k;o+=l
    k=~done;C=J['neck01'];q=P[k]-C;T[k]=-P[k][:,1]-.35*np.hypot(q[:,0],q[:,2]);U[k]=np.arctan2(q[:,0],q[:,2])*np.maximum(.16,np.hypot(q[:,0],q[:,2])).round(1)
    c.F[I[:,0],I[:,1],I[:,2]]-=(amp*(.75*links(T,U,p)+.55*np.cos(2*np.pi*(T/p-.5))-.26)).astype(np.float32)
def prof(u,crisp=1.):
    """section of a fold: a tight crest, a quick fall and a hollow on one side, a slow slope on the other"""
    return np.where(u<0,np.exp(-np.abs(u)**1.15*1.5),np.exp(-np.abs(u)**1.5*4.2)-.42*np.exp(-((u-.95)/.42)**2))
def pleats(c,co,lines,near=.045):
    """folds as lines in the unrolled cloth. co(p) gives the two cloth coordinates in metres and a weight; lines: (points, width, height)"""
    I=np.argwhere(np.abs(c.F)<near);p=I*c.c+c.lo;S,T,w=co(p);k=w>.001;I,S,T,w=I[k],S[k],T[k],w[k];h=np.zeros(len(S))
    for P,wd,ht in lines:
        Q=spline(np.array([(a,b,0.) for a,b in P]),8)[:,:2];L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))]);best=np.full(len(S),1e3);sg=np.zeros(len(S));tt=np.zeros(len(S));lo=Q.min(0)-2*wd;hi=Q.max(0)+2*wd;m=(S>lo[0])&(S<hi[0])&(T>lo[1])&(T<hi[1])
        if not m.any():continue
        A=np.stack([S[m],T[m]],1);b=best[m];g=sg[m];t=tt[m]
        for i in range(len(Q)-1):
            d=Q[i+1]-Q[i];l=np.linalg.norm(d);d=d/l;r=A-Q[i];u=np.clip(r@d,0,l);e=r-u[:,None]*d;n=np.linalg.norm(e,axis=1);q=n<b;b=np.where(q,n,b);g=np.where(q,np.sign(e[:,0]*d[1]-e[:,1]*d[0]),g);t=np.where(q,L[i]+u,t)
        x=t/L[-1];en=np.clip(np.minimum(x*4+.12,(1-x)*3.2+.0),0,1)**.8;h[m]+=ht*en*prof(b*g/(wd*(.6+.4*en)))
    c.F[I[:,0],I[:,1],I[:,2]]-=(h*w).astype(np.float32)
def headc(cell):
    """the head, kept on disk between trials"""
    import os;f=f'/tmp/s/out/w/head_{cell:.4f}.pkl';src=os.path.join(os.path.dirname(os.path.abspath(__file__)),'richhead.py')
    if os.path.exists(f) and os.path.getmtime(f)>os.path.getmtime(src):z=np.load(f,allow_pickle=True);h=Clay((-.27,-.46,-.30),(.27,.24,.30),cell,.03);h.F=z;return h
    h,_=head(cell);h.F.dump(f);return h
HEAD_IN=True    # the head goes into the same clay for trials, and is a finer piece of its own in the end
def build(cell=.008,parts='all'):
    c=Clay((-1.34,1.26,-.72),(1.22,5.30,1.52),cell,.03);m=Man(c,P0,scale=SC,at=AT,**SH);J=m.j;k_=np.isin(m.L,[10,11,12,13,14,15])|((m.L==7)&(m.I[...,0]<-.5));m.body=np.where(gf(k_.astype(np.float32),.8)>.35,np.maximum(m.body,.09),m.body).astype(np.float32);s=SC;X=m.I;tr=lambda *p:m.trunk([p])[0];hd=lambda *p:m.at('head',p)
    # ---- mail from head to foot
    M=smooth_cloth(m,m.pad({5:.012,6:.009,7:.004,3:.010,4:.010,8:.012,9:.010,10:.010}),.007).astype(np.float32);c.F=M
    for sd in'LR':
        g=1 if sd=='L' else -1;a=J['foot.'+sd];t=V(g*.27,-.16,.95);t/=np.linalg.norm(t);up=V(0,1,0);q_=V(t[2],0,-t[0]);sec=lambda u,y,w,h:[a+t*u+q_*w*math.cos(z_)+V(0,y+h*math.sin(z_),0) for z_ in np.linspace(0,2*math.pi,17)[:-1]]
        for i,(u,y,w,h) in enumerate(((-.12,-.10,.062,.060),(-.07,-.075,.082,.095),(.0,-.045,.088,.125),(.08,-.075,.088,.095),(.17,-.105,.094,.068),(.26,-.125,.098,.050),(.35,-.137,.080,.038),(.43,-.142,.046,.028),(.49,-.140,.014,.016))):
            if i:
                n_=7
                for k_ in range(n_):f_=(k_+.5)/n_;z=[p0*(1-f_)+q0*f_ for p0,q0 in zip(pr,(u,y,w,h))];c.ell(a+t*z[0]+V(0,z[1],0),(z[2],z[3],.034),.03,(math.degrees(math.atan2(t[0],t[2])),0,0))
            pr=(u,y,w,h)
        c.tube([a+V(0,-.02,-.01),a+V(0,.14,-.01)],[.092,.090],.03,3)
        k=J['lowerleg01.'+sd];c.ell(k+V(g*.01,.0,.03),(.125,.15,.13),.06)
    c.folds([(J['lowerarm01.R'],.18,(.5,.3,.5),.010),(J['lowerarm01.L'],.18,(.5,.3,.5),.010),(J['upperarm01.R']+V(.05,-.18,0),.22,(.6,.8,0),.012),(J['lowerleg01.R']+V(0,-.05,-.05),.16,(1,.2,.2),.009),(J['lowerleg01.L']+V(0,-.05,-.05),.16,(1,.2,.2),.009),(J['foot.R'],.14,(1,.1,.1),.008),(J['foot.L'],.14,(1,.1,.1),.008)],.028);c.crisp(.8,.03,.008);mail(c,m,np.isin(m.L,[2,3,4,5,6,7,8,9,10]));ML=c.F.copy();ML=np.where((m.I[...,1]>4.27)&(m.I[...,0]>-.26),1e3,ML).astype(np.float32);X_=m.I;ba=(X_[...,1]>4.02)&(X_[...,2]>-.06)&(np.abs(X_[...,0]-.115)<.16+.1*np.clip(4.25-X_[...,1],0,1));ML=np.where(ba,m.body-.004,ML).astype(np.float32)
    # ---- surcoat: close on the breast, cut deep under the arms
    S=smooth_cloth(m,m.pad({3:.024,4:.030,8:.026,5:.0}),.012).astype(np.float32);x,y,z=X[...,0],X[...,1],X[...,2]
    mid=np.interp(y,[3.0,3.4,3.8,4.2],[.02,.05,.10,.13]);armR=np.interp(y,[3.44,3.56,3.70,3.88,4.02,4.16],[-1.,-.62,-.40,-.29,-.235,-.20]);front=np.clip((z-.02)*3,0,1);armR=armR+(-.05)*front*(y<3.9);armL=np.interp(y,[3.44,3.56,3.7,3.9,4.1],[1.2,.80,.60,.50,.42])
    neck=y>4.13-.10*np.clip((z-.0)/.25,0,1);tl={k:0 for k in'LR'};ok=np.isin(m.L,[3,4,5])&(x>armR)&(x<armL)&~neck
    # over the thighs as far as the knee
    for sd in'LR':a=J['upperleg01.'+sd];b=J['lowerleg01.'+sd];d=b-a;l=np.linalg.norm(d);t=((X-a)@(d/l))/l;ok|=(m.L==8)&(t<.80+.05*np.sin(x*30))&((x>J['root'][0])==(sd=='L'))
    w=gf(ok.astype(np.float32),1.0)>.5;c.F=np.where(w,S,np.maximum(S,.02)).astype(np.float32);wk=gf(ok.astype(np.float32),1.6)>.02
    BF=c.F.copy();k=J
    # long folds: pulled from the left shoulder down to the right hip, from the breast to the girdle, and across the thighs
    ax=lambda y:np.stack([np.interp(y,[3.2,3.6,4.1],[.03,.06,.12]),np.interp(y,[3.2,3.6,4.1],[.06,.05,-.05])])
    def breast(p):
        q=ax(p[:,1]);an=np.arctan2(p[:,0]-q[0],p[:,2]-q[1]);ok=c.at(w_f,p);return an*.34,p[:,1],ok
    w_f=gf((w&np.isin(m.L,[3,4,5])&(y>3.26)).astype(np.float32),2.)
    pleats(c,breast,[([(.33,3.86),(.18,3.70),(.02,3.55),(-.12,3.42)],.060,.018),([(.36,3.76),(.24,3.62),(.10,3.49),(.02,3.40)],.050,.017),([(.22,3.88),(.05,3.74),(-.12,3.60),(-.22,3.47)],.055,.016),([(.42,3.66),(.32,3.54),(.20,3.42)],.050,.014),([(-.17,3.84),(-.165,3.72),(-.16,3.58),(-.18,3.42)],.036,.013),([(.06,3.60),(-.03,3.50),(-.08,3.41)],.034,.014),([(-.27,3.68),(-.27,3.56),(-.29,3.42)],.055,.010),([(-.40,3.66),(-.42,3.54),(-.44,3.42)],.05,.012),([(.62,3.92),(.80,3.72),(.96,3.44)],.065,.018),([(-.62,3.86),(-.78,3.66),(-.88,3.44)],.065,.016),([(.95,4.0),(1.02,3.75),(1.06,3.44)],.06,.014)])
    for sd in'LR':
        a=J['upperleg01.'+sd];b=J['lowerleg01.'+sd];g=1 if sd=='L' else -1;d=b-a;l=np.linalg.norm(d);d/=l;o=V(g*.45,.80,.30);o-=d*(o@d);o/=np.linalg.norm(o);e=np.cross(d,o)*g
        wt=gf((w&(m.L==8)&((x>J['root'][0])==(sd=='L'))).astype(np.float32),2.)
        def thigh(p):r=p-a;return r@d,np.arctan2(r@e,r@o)*.24,c.at(wt,p)
        # from the hip across the thigh towards the inner knee, then slack behind it
        pleats(c,thigh,[([(.03,-.14),(.20,-.05),(.38,.03),(.54,.07)],.060,.018),([(.00,-.02),(.16,.07),(.32,.13),(.46,.16)],.052,.016),([(.08,-.25),(.26,-.15),(.44,-.07),(.60,-.03)],.060,.018),([(.16,-.36),(.34,-.27),(.54,-.18)],.055,.018),([(-.02,.12),(.12,.20),(.28,.26)],.050,.014),([(.28,-.44),(.46,-.37),(.60,-.30)],.050,.016),([(.42,.02),(.52,.07),(.61,.15)],.04,.010),([(.0,.26),(.18,.33),(.36,.36)],.05,.014)])
        rr=np.linspace(0,6.283,41);hm=[]
        for t_ in rr:
            u_=.80*l+.03*math.sin(t_*3);R_=np.linspace(.40,.06,69);q_=a+d*u_+np.outer(R_,o*math.cos(t_)+e*math.sin(t_));h_=np.flatnonzero(np.ravel(c.at(c.F,q_))<0);hm.append(q_[h_[0]] if len(h_) else q_[-1])
        c.tube(hm,.015,.008,1)
    c.folds([(tr(0,1.25,.10),.42,(-.6,-.8,.1),.0025),(tr(0,1.2,-.10),.42,(-.4,-.9,.1),.004)],.020,seed=6);c.crisp(.9,.03,.010)
    # hem of the arm hole and neck
    # skirt between girdle and saddle, gathered in upright folds
    G=[]
    for i in range(97):
        an=i/96*2*math.pi;R=1+.055*(abs(math.sin(an*9.5))-.5)+.05*math.sin(an*7+1);G.append([m.trunk([[(.150+.055*v)*R*math.sin(an),1.075-.20*v,.008+(.112+.050*v)*R*math.cos(an)]])[0] for v in np.linspace(0,1,8)])
    c.F=np.where(wk,c.F,1e3).astype(np.float32);c.sheet(np.array(G),.024,.02);CL=c.F.copy()
    # the tail of the surcoat: from the hip behind the thigh down to a point beside the stirrup
    c.F=np.full_like(CL,1e3)
    for g in(1,-1):
        rows=[];nu,nv=61,40
        for u in np.linspace(0,1,nu):          # u: 0 front edge, 1 back edge
            col=[];low=np.interp(u,[0,.10,.22,.34,.6,.85,1],[1.60,1.44,1.40,1.55,1.72,1.80,1.86])
            for v in np.linspace(0,1,nv):
                y_=3.14-(3.14-low)*v;zf=np.interp(y_,[1.4,1.7,2.1,2.5,2.8,3.0,3.14],[.47,.50,.52,.46,.40,.30,.20]);zb=np.interp(y_,[1.4,1.8,2.3,2.8,3.0,3.14],[.16,.08,.04,-.04,-.10,-.14]);bx=np.interp(y_,[1.4,1.7,2.0,2.3,2.6,2.82,2.98,3.08,3.14],[.60,.63,.66,.665,.64,.575,.46,.37,.31])
                a_=np.clip((3.02-y_)*2.2,0,1);f=.046*a_*(math.exp(-((u-.05)/.055)**2)+.85*math.exp(-((u-.25-.05*v)/.055)**2)-.6*math.exp(-((u-.15)/.05)**2)+.36*math.exp(-((u-.52+.12*v)/.09)**2)-.30*math.exp(-((u-.38)/.05)**2)+.16*math.exp(-((u-.80+.10*v)/.10)**2)+.10*math.sin(v*7+u*5));col.append(V(g*(bx+f+.05*(1-u)*np.clip((2.4-y_),0,1)),y_,zf+(zb-zf)*u+.012*math.sin(v*9+u*4)*a_))
            rows.append(col)
        c.sheet(np.array(rows),np.array([[.014+.007*(v>.965)+.004*(u<.03) for v in np.linspace(0,1,nv)] for u in np.linspace(0,1,nu)]),.004)
        # the corner turned over on itself
        c.sheet(np.array([[V(g*(.645+.055*math.sin(a_*2.8+v)),1.60-.27*v*(1-1.1*abs(a_-.42))+.02*a_,.50-.20*a_-.06*v) for v in np.linspace(0,1,9)] for a_ in np.linspace(0,1,15)]),.014,.008)
    c.crisp(.9,.02,.008);HP_=c.F.copy()
    # ---- mail collar laid over his left shoulder and breast, its edge cut free and pleated
    F0=smin(CL,ML,0);c.F=F0.copy();N0=J['neck01']
    def fl(p):
        q=p-N0;r=np.hypot(q[:,0],q[:,2]);an=np.arctan2(q[:,0]+.02,q[:,2]);return r,an
    I=np.argwhere((np.abs(F0)<.09)&(m.I[...,1]<N0[1]+.10)&(np.abs(m.I-N0).max(-1)<.62));p=I*c.c+c.lo;r_,an=fl(p);q=p-N0
    # reach of the edge, measured down the slope of breast, shoulder and back
    dep=-q[:,1]*.95+np.hypot(q[:,0],q[:,2])*.55;lim=np.interp(an,[-3.2,-2.4,-1.4,-.62,-.52,-.12,.25,.7,1.3,2.0,3.2],[.30,.22,.10,.12,.10,.33,.60,.66,.50,.42,.30]);lim=lim+.012*np.abs(np.sin(an*11));ins=np.clip((lim-dep)/.012,0,1);head_=np.isin(m.L[I[:,0],I[:,1],I[:,2]],[6,7,8,9]);ins[head_]=0;pl=.5+.5*np.sin(an*15+dep*3);th=.026+.022*pl*np.clip((dep-.15)*3,0,1)*(an>-.2)*(an<2.4);th=th-.0072*(links(dep,an*np.maximum(.16,r_).round(1))-.35)
    G_=np.full_like(F0,1e3);G_[I[:,0],I[:,1],I[:,2]]=np.maximum(F0[I[:,0],I[:,1],I[:,2]]-th,(dep-lim)*.75);c.F=G_;COL=c.F.copy()
    # ---- head
    HEAD=place(c,headc(max(cell*.75,.006))) if HEAD_IN else np.full_like(F0,1e3)
    # ---- put together
    nk=gf(np.isin(m.L,[1,2]).astype(np.float32),1.)>.5;c.F=smin(smin(ML,CL,0),HP_,.0);c.F=np.where(nk&(y>4.22),1e3,c.F).astype(np.float32);c.F=smin(smin(c.F,COL,0),HEAD,.0);W0=c.F.copy()
    L_=lambda *p:HP+HR@V(*p)                       # mail hanging from the helmet beside the face to the collar
    n0=c.F.copy();c.F=np.full_like(n0,1e3);c.tube([L_(-.135,-.13,.02),L_(-.140,-.22,.015),L_(-.142,-.33,.02),V(-.10,4.17,.02),V(-.12,4.08,.10)],[.018,.026,.040,.060,.05],.004,6,flat=.6,axis=(1,0,.3));c.tube([L_(.135,-.13,.03),L_(.140,-.22,.04),L_(.150,-.33,.06),V(.27,4.12,.14),V(.31,4.0,.23)],[.018,.030,.050,.080,.07],.004,6,flat=.6,axis=(1,0,-.3))
    c.bump(lambda a,b,d:-.007*(links(-b,d+a)-.35),.03);c.F=smin(c.F,n0,.004)
    belts(c,m,W0,tr);sword(c,m);hands_(c,m);legs(c,m);return c,m
def belts(c,m,W0,tr):
    s=SC;rg=lambda y0,y1,r,n=65:np.array([m.trunk([[(.150+r)*math.sin(a),y0+(y1-y0)*(.5+.5*math.cos(a)),.008+(.112+r)*math.cos(a)]])[0] for a in np.linspace(0,2*math.pi,n)])
    c.wire(rg(1.088,1.075,.036),.013,1,6,1.);c.tube(rg(1.088,1.075,.030),.017,.004,1);c.tube(rg(1.079,1.066,.030),.013,.003,1)
    A=rg(1.036,.982,.040);B=rg(.970,.908,.052);S=np.stack([A*(1-v)+B*v for v in np.linspace(0,1,7)],1);c.sheet(S,.022,.002);c.tube(A,.016,.004,1);c.tube(B,.016,.004,1);C=(A+B)/2;ce=C.mean(0)
    for i in range(0,64):
        o=C[i]-ce;o[1]=0;o/=np.linalg.norm(o);t=np.cross(V(0,1,0),o);up=V(0,1,0)
        if i%5==0:
            q=C[i]+o*.018;c.ell(q,(.018,)*3,.002)
            for k in range(8):a=k*math.pi/4;c.ell(q+(t*math.cos(a)+up*math.sin(a))*.036,(.017,)*3,.004)
        elif i%5 in(2,3):
            for e in(.24,.76):c.ell(A[i]*(1-e)+B[i]*e+o*.013,(.009,)*3,.001)
    # the end of the belt, doubled through the buckle and hanging over the saddle bow
    a=m.trunk([[-.02,.955,.168]])[0];P=np.array([a,a+V(-.05,-.10,.05),a+V(-.10,-.24,.09),a+V(-.13,-.38,.10),a+V(-.13,-.44,.10)]);Q=spline(P,5);w=V(.055,.02,.02)
    for dz,e in((0,1.),(.030,.86)):q=Q[:int(len(Q)*e)]+V(-.012,0,dz);c.sheet(np.stack([q-w*.62,q,q+w*.62],1),.013,.001)
    c.tube([Q[-1]-w*.6+V(0,0,.015),Q[-1]+w*.6+V(0,0,.015)],.024,.004,2);b=a+V(0,.03,.01);c.tube([b+V(-.055,-.055,.02),b+V(-.055,.055,.02),b+V(.055,.055,.02),b+V(.055,-.055,.02),b+V(-.055,-.055,.02)],.012,.002,1)
PO=V(-.962,4.725,.155);AX=V(.019,.947,-.321);AX/=np.linalg.norm(AX)
def sword(c,m):
    b=PO+AX*.375;c.ell(PO,(.034,.046,.034),.004).tube([PO,b],[.024,.027],.004,3);[c.tube([PO+AX*(.05+.045*i)+V(.026*math.sin(t),0,.026*math.cos(t)) for t in np.linspace(0,6.283,9)],.007,.002,1) for i in range(2)]
    c.wire([(-1.135,5.155,.225),(-1.06,5.165,.155),b,(-.86,5.115,-.045),(-.775,5.055,-.115)],[.020,.024,.030,.024,.020],5,6);e=V(-.70,0,.70);e-=AX*(e@AX);e/=np.linalg.norm(e)
    tip=V(-.91,7.25,-.69);c.wire([b,b+(tip-b)*.3,b+(tip-b)*.75,b+(tip-b)*.95,tip],[.050,.047,.036,.026,.004],4,4,.24,np.cross(AX,e))
def hands_(c,m):
    """mail mittens: the right closed on the grip, the left on the reins"""
    J=m.j;w=J['wrist.R'];q=PO+AX*.215;c.frame();n0=c.F.copy();c.F=np.full_like(n0,1e3);d=q-w;fr=V(-.35,-.05,.93);fr-=AX*(fr@AX);fr/=np.linalg.norm(fr);sd=np.cross(AX,fr)
    c.tube([J['lowerarm01.R']*.18+w*.82,w*.6+q*.4-fr*.02,q-fr*.045-AX*.035],[.066,.058,.060],.02,4);c.ell(q-fr*.038,(.050,.078,.050),.02)
    for i in range(4):
        h=q+AX*(.060-.038*i);P=[h-fr*.050-sd*.050,h-fr*.0-sd*.060,h+fr*.044-sd*.036,h+fr*.054+sd*.010,h+fr*.022+sd*.042];c.tube(P,[.021,.0225,.0230,.0215,.018],.004,4)
    c.tube([q-fr*.045+sd*.040-AX*.02,q-fr*.0+sd*.056+AX*.022,q+fr*.040+sd*.040+AX*.050,q+fr*.056+sd*.0+AX*.060],[.026,.024,.022,.016],.006,4)
    c.bump(lambda a,b,e:-.0055*(links(a*AX[0]+b*AX[1]+e*AX[2],np.arctan2((a-q[0])*fr[0]+(e-q[2])*fr[2],(a-q[0])*sd[0]+(e-q[2])*sd[2])*.09,.033)-.35),.03);c.F=smin(n0,c.F,.012)
    hL=J['wrist.L']+(J['finger3-1.L']-J['wrist.L'])*.95;n0=c.F.copy();c.F=np.full_like(n0,1e3);c.ell(hL,(.085,.075,.090),.03)
    for i in range(4):h=hL+V(-.050+.004*i,.045-.036*i,.030);c.tube([h+V(.09,.01,.0),h+V(.06,.01,.075),h+V(-.02,.0,.085),h+V(-.05,-.01,.03)],[.026,.029,.028,.022],.006,4)
    c.tube([hL+V(.02,.06,-.02),hL+V(-.02,.075,.05),hL+V(-.05,.05,.09)],[.032,.030,.022],.01,4);c.bump(lambda a,b,e:-.005*(links(b,a+e,.033)-.35),.03);c.F=smin(n0,c.F,.012)
    # reins: two flat straps from the fist down to the saddle bow, and forward under the mane
    for P in([hL+V(-.05,.02,.06),hL+V(-.12,-.05,.12),hL+V(-.20,-.22,.13),hL+V(-.25,-.40,.10)],[hL+V(-.03,.01,.07),hL+V(-.05,-.07,.16),hL+V(-.12,-.20,.32),hL+V(-.16,-.30,.50)],[hL+V(.02,-.01,.08),hL+V(.02,-.09,.17),hL+V(.03,-.20,.32),hL+V(.04,-.30,.50)]):
        Q=spline(np.array(P),6);D=np.gradient(Q,axis=0);W=np.cross(D,V(.5,.2,.8));W/=np.linalg.norm(W,axis=1,keepdims=True);c.sheet(np.stack([Q-W*.032,Q,Q+W*.032],1),.012,.001)
def legs(c,m):
    J=m.j
    for sd in'LR':
        g=1 if sd=='L' else -1;a=J['foot.'+sd];t=V(g*.27,-.16,.95);t/=np.linalg.norm(t);so=a+t*.13+V(0,-.215,0);top=a+V(g*-.01,.235,.10);x=np.cross(V(0,1,0),t);x/=np.linalg.norm(x)
        c.wire([so-x*.10,so-x*.135+V(0,.10,0),top-x*.05,top+V(0,.03,0),top+x*.05,so+x*.135+V(0,.10,0),so+x*.10],.015,4,6);c.sheet(np.array([[so+x*u+t*v for v in(-.06,0,.06)] for u in(-.12,-.04,.04,.12)]),.016,.001)
        P=np.array([top+V(0,.02,0),top+V(g*-.06,.30,-.01),V(g*.60,2.62,.72),V(g*.50,2.90,.62)]);Q=spline(P,6);D=np.gradient(Q,axis=0);W=np.cross(D,V(g,0,.15));W/=np.linalg.norm(W,axis=1,keepdims=True);c.sheet(np.stack([Q-W*.030,Q,Q+W*.030],1),.014,.001);b=top+V(0,.05,0);c.ell(b,(.03,.03,.022),.004)
        # strap of the spur over the instep
        c.tube([a+t*.02+V(.105*math.sin(u),.0+.06*math.cos(u)*-1-.05,.115*math.cos(u)*1.0) for u in np.linspace(0,6.283,21)],.012,.003,1);h=a-t*.13+V(0,-.10,0);c.wire([h,h-t*.09,h-t*.16+V(0,-.01,0)],[.013,.011,.004],3,5)
def fig(tris=15000,cell=.0088):
    global HEAD_IN;HEAD_IN=False;c,m=build(cell);m.I=m.F=m.L=m.body=None;import gc;gc.collect();return c.mesh(tris,.30,focus=[((-.95,4.98,.03),.17,1.4)])
def fighead(tris=7000,cell=.0048):
    h=headc(cell);c=Clay(tuple(HP-V(.31,.44,.33)),tuple(HP+V(.31,.29,.33)),cell,.03);c.F=place(c,h);return c.mesh(tris,.18,focus=[(tuple(HP+HR@V(0,-.10,.12)),.15,1.5)])
if __name__=='__main__':
    import time;t=time.time()
    if 'head' in sys.argv:save('richhead',fighead(),sys.argv[1],.012)
    else:save('richard',fig(),sys.argv[1],.018)
    print(round(time.time()-t),'s')
