"""The four bronze groups at the corners of the Gladstone memorial (after Hamo Thornycroft): Brotherhood, Education, Courage, Aspiration. Each a seated woman with those she cares for.
Life size, seat edge at y 0, facing out along the corner's diagonal (+z). python clement_groups.py <outdir> name..."""
from clement_men import *
from vicmem import *
from clement_men import wig,refit
def lap(c,m,hem,ease=.012,spread=0.,parts=(4,8,9),r=.016):
    """cloth falling from the lap and knees alone: an outstretched arm must not hang a curtain"""
    return soft(c,fall(c,np.where(np.isin(m.L,parts),m.body,np.maximum(m.body,.35)).astype(np.float32)-ease*m.s,(0,-1,0),spread,hem),r*m.s)
def waves(c,m,n=10):
    """hair parted in the middle and drawn back in waves over the ears"""
    H=lambda *p:m.at('head',p);s=m.s*m.fit[2]
    for g in(-1,1):
        for i in range(n):u=i/(n-1);c.tube([H(g*.003,1.758+.030*min(1,u*3)-.02*max(0,u-.5),.104-.15*u),H(g*.034,1.738+.030*u,.112-.15*u),H(g*.068,1.700+.022*u,.082-.125*u),H(g*.085,1.655+.015*u,.040-.080*u),H(g*.082,1.615+.01*u,.000-.055*u),H(g*.055,1.605,-.060-.02*u)],np.array([.006,.011,.0125,.012,.010,.006])*s,.002,4,gn=3,gd=.34,gp=i)
FEM=dict(sex='female',age='young',muscle='averagemuscle')
def kid(c,to,up,front,hup,hf,s,reach,seed=4,cl=None,P={},shape=KID,hair=.055):
    """a child as its own piece of clay, joined to what is there"""
    B=fresh(c);Q={'curl.L':(14,26,28,30,32),'curl.R':(14,26,28,30,32),'foot.L':(.15,-.3,1),'foot.R':(-.15,-.3,1)};Q.update(P)
    b=place(c,Q,up,front,hup,hf,V(*to),s,{k:(V(*a),p) for k,(a,p) in reach.items()},**shape);J=b.j
    if cl:   # a short jacket and knee-length trousers
        k=s/.75;c.F=b.pad({3:.026,4:.034,5:.026,6:.022,8:.034,9:.004,10:.012},.020).astype(np.float32);T=lambda *p:b.trunk([p])[0]
        for q in'LR':
            h=J['upperleg01.'+q];n=J['lowerleg01.'+q];a=J['foot.'+q];d=(a-n)/np.linalg.norm(a-n);c.tube([h*.7+n*.3,h*.3+n*.7,n,n+d*.045*k],np.array([.082,.074,.066,.064])*k,.02,4);e=J['lowerarm01.'+q];w=J['wrist.'+q];c.tube([e,e*.5+w*.5,e*.12+w*.88],np.array([.050,.048,.044])*k,.02,3);ring(c,e*.12+w*.88,(w-e)/np.linalg.norm(w-e),.042*k,.006,.002)
            y=a[1]-.05*k;f=(J['toe1-1.'+q]*.5+J['toe5-1.'+q]*.5)-a;f[1]=0;f/=np.linalg.norm(f);o=V(a[0],max(.03,y),a[2]);c.tube([o-f*.03*k,o+f*.06*k,o+f*.13*k],np.array([.034,.038,.028])*k,.01,3)
        R_=lambda y,r,z,o=0:[T((r+o)*math.sin(v),y,.01+(z+o)*math.cos(v)) for v in np.linspace(0,TAU,34)]
        ys=((1.045,.085,.070),(.98,.118,.098),(.88,.124,.108),(.78,.126,.112),(.70,.138,.124),(.635,.150,.134));c.sheet(np.array([R_(*v) for v in ys]).transpose(1,0,2),.013,.008);c.tube(R_(.745,.131,.116,.012),.011,.002,2,flat=.6,axis=(0,1,0))
        for v in(.96,.90,.84,.69):c.ell(c.skin([T(0,v,.14)])[0],(.0085,)*3,.001)
        c.tube([c.skin([T(0,v,.14)])[0] for v in(1.0,.9,.8,.66)],.0035,.001,2);c.sheet(np.array([[T((.056+.050*u)*math.sin(v),1.085-.045*u,.0+(.056+.058*u)*math.cos(v)) for u in np.linspace(0,1,5)] for v in np.linspace(.15,TAU-.15,40)]),.009,.003)
        c.folds([(J['lowerarm01.'+q],.08,(1,.3,.2),.009) for q in'LR']+[((J['upperleg01.'+q]*.4+J['lowerleg01.'+q]*.6),.11,(.4,-1,.1),.010) for q in'LR']+[(T(g*.07,.84,.1),.10,(g*.6,-1,0),.008) for g in(-1,1)],.018);hands(c,b,(1,2,7))
    else:c.F=b.body.copy()
    curls(b,90,hair,seed);face(c,b,1.1);add(c,B);return b
def skirt(c,rows,t=.018,body=.040,k=.030):
    rows=np.array(rows,float);cloth(c,rows+[0,-.030,-.035],body,0,0,k,3);cloth(c,rows,t,0,0,k,3)
def seated(kind,cell=.0072,tris=18500):
    bro,edu,cou,asp=(kind==k for k in('glbro','gledu','glcou','glasp'));c=Clay((-.66,-.02,-.40),(.72 if edu or asp else .60,1.98 if cou else 1.72 if asp else 1.40,.84),cell,.03)
    P={'spine':(0,-4,0),'neck':(0,-4,0),'foot.L':(.15,-.35,.93),'foot.R':(-.15,-.35,.93),'curl.L':(12,24,26,28,30),'curl.R':(12,24,26,28,30),'hand.L':(0,-.3,1,0),'hand.R':(0,-.3,1,0)};fl=(.17,.09,.37);fr=(-.14,.09,.34);to=(0,.50,-.05)
    if bro:up,fo,hu,hf=(-.05,1,.24),(-.12,-.1,1),(-.22,.90,.36),(-.34,-.62,.80);R={'R':(V(-.34,.90,.26),(-.9,-.5,-.1)),'L':(V(.10,.66,.33),(.9,-.5,-.1))};P['hand.R']=(-.5,-.3,.8,0);P['hand.L']=(-.8,-.1,.5,0)
    if edu:up,fo,hu,hf=(.04,1,.42),(.16,-.1,1),(.10,.94,.30),(.58,-.20,.86);R={'L':(V(.56,.98,.50),(.3,-.8,-.2)),'R':(V(-.26,.82,.34),(-.9,-.5,-.1))};P['hand.L']=(.82,.02,.55,-10);P['curl.L']=(10,4,62,66,68);P['hand.R']=(.3,-.4,.8,0)
    if cou:up,fo,hu,hf=(.03,1,.02),(.10,0,1),(-.04,1,.05),(.34,-.10,.92);R={'R':(V(-.46,1.36,.12),(-.9,-.2,.0)),'L':(V(.35,.60,.26),(.9,-.2,-.2))};P['hand.R']=(-.25,.80,.45,80);P['hand.L']=(.1,-.6,.75,0);P['curl.R']=(30,76,80,82,84);P['curl.L']=(30,60,64,66,68);fr=(-.15,.13,.38)
    if asp:up,fo,hu,hf=(.02,1,-.02),(.10,.1,1),(-.06,.98,-.26),(.40,.34,.86);R={'L':(V(.50,1.28,.26),(.6,-.7,.1)),'R':(V(-.16,.62,.30),(-.9,-.4,-.1))};P['hand.L']=(.55,.72,.40,70);P['curl.L']=(6,10,12,14,18);P['hand.R']=(.5,-.2,.8,0);fl=(.10,.09,.38);fr=(-.06,.09,.37)
    R['fL']=(V(*fl),(.12,.4,1));R['fR']=(V(*fr),(-.12,.4,1))
    m=place(c,P,up,fo,hu,hf,V(*to),1.0,R,**FEM);J=m.j;body=m.body;T=lambda *p:m.trunk([p])[0];H=lambda *p:m.at('head',p);kL,kR=J['lowerleg01.L'],J['lowerleg01.R']
    c.F=np.minimum(m.pad({3:.018,4:.018,5:.008,8:.02,9:.02},.014),body).astype(np.float32);slab(c,(0,.19,-.16),(.27,.22,.18));c.F=join(c.F,lap(c,m,.02,.016,.10),.03)
    # the skirt: from lap to knees and down in one fall
    a,b=kL,kR;y=lambda p,dx,dy,dz:tuple(p+V(dx,dy,dz));mid=(a+b)/2
    rows=[[(-.25,.57,-.06),(-.14,.62,.0),(0,.59,.02),(.14,.62,.0),(.25,.57,-.06)],
          [(b[0]-.13,.53,.12),y(b,0,.085,-.14),(mid[0],mid[1]+.02,.14),y(a,0,.085,-.14),(a[0]+.13,.53,.12)],
          [y(b,-.14,-.04,-.05),y(b,-.01,.050,.050),y(mid,0,-.05,.020),y(a,.01,.050,.050),y(a,.14,-.04,-.05)],
          [(b[0]-.16,.28,b[2]-.02),(b[0]-.01,.30,b[2]+.095),(mid[0],.26,mid[2]+.055),(a[0]+.01,.30,a[2]+.095),(a[0]+.17,.28,a[2]-.02)],
          [(b[0]-.19,.05,b[2]-.04),(b[0]-.01,.085,b[2]+.115),(mid[0],.06,mid[2]+.10),(a[0]+.01,.085,a[2]+.115),(a[0]+.20,.04,a[2]-.04)],
          [(b[0]-.20,.012,b[2]-.04),(b[0]-.01,.055,b[2]+.120),(mid[0],.02,mid[2]+.11),(a[0]+.01,.055,a[2]+.120),(a[0]+.21,.012,a[2]-.04)]]
    for k in range(2,6):
        q=list(rows[k][0]);q[0]+=.055 if not asp else 0;rows[k][0]=tuple(q)
        if edu:q=list(rows[k][4]);q[0]-=.055;rows[k][4]=tuple(q)
    skirt(c,rows)
    # cloth down each side of the seat
    for g,p,w in((1,a,1.),(-1,b,.8)):
        if g<0 and(bro or edu or cou) or edu:w=.1
        cloth(c,[[(g*.22,.58,-.20),(g*.25,.57,-.04),(p[0]+g*.12,.52,.12)],[(g*.27,.44,-.22),(g*.31,.42,-.02),(p[0]+g*.16,.40,.17)],[(g*.28,.22,-.22),(g*(.31+.05*w),.20,.0),(p[0]+g*(.14+.06*w),.18,.20)],[(g*.29,.012,-.22),(g*(.32+.07*w),.012,.0),(p[0]+g*(.15+.08*w),.012,.22)]],.016,2.4,.028,.012,4+g,(.35,1.))
    sash={'glbro':[(.05,.60,.10),(.19,.585,.18),(.31,.40,.24),(.34,.18,.27),(.37,.02,.28)],'gledu':[(-.10,.60,.06),(-.23,.58,.02),(-.31,.42,.04),(-.33,.22,.06),(-.35,.01,.08)],'glcou':[(-.10,.60,.05),(-.22,.60,.0),(-.31,.50,-.06),(-.33,.25,-.10),(-.36,.02,-.10)],'glasp':[(-.12,.60,.04),(.06,.60,.14),(.24,.50,.16),(.30,.26,.20),(.33,.02,.23)]}[kind]
    ribbon(c,sash,.20,.012,3,.030,.012,((0,1,.3),(0,.6,1),(1 if sash[-1][0]>0 else -1,0,.4)),(.5,1.,1.1,1.2),4)
    if bro or edu:cloth(c,[[(-.20,.66,-.15),(0,.68,-.20),(.20,.66,-.15)],[(-.27,.46,-.27),(0,.48,-.33),(.27,.46,-.27)],[(-.29,.20,-.34),(0,.20,-.37),(.29,.20,-.34)],[(-.30,.02,-.35),(0,.02,-.38),(.30,.02,-.35)]],.03,3.,.018,.02,6)
    calm(c,.9)
    sd={'glbro':.5,'gledu':-.35,'glcou':.35,'glasp':.15}[kind]
    pleat(c,lambda p:np.stack([p[:,0]*.55+sd,-np.ones(len(p)),.12+0*p[:,0]],1),lambda p:np.clip((.47-p[:,1])*9,0,1)*np.clip((p[:,2]-.02)*8,.3,1),.024,.105,.60,11,.22,1.,.45)
    pleat(c,lambda p:np.stack([np.sign(p[:,0])*.5+p[:,0],-.35*np.ones(len(p)),np.ones(len(p))*.9],1),lambda p:np.clip((p[:,1]-.48)*14,0,1)*np.clip((.66-p[:,1])*14,0,1)*np.clip((p[:,2]+.02)*8,0,1),.011,.060,.40,5,.3)
    # bodice, gathered at a girdle, the neck open
    wy=T(0,1.0,0)[1];W=(m.L==3)|(m.L==4);pleat(c,lambda p:np.stack([-(p[:,0]-to[0])*.9,-np.ones(len(p)),.1+0*p[:,0]],1),lambda p:np.clip((p[:,1]-.60)*9,0,1)*np.clip((T(0,1.20,.1)[1]-p[:,1])*8,0,1)*np.clip((.17-np.abs(p[:,0]-T(0,1.1,0)[0]))*16,0,1),.011,.045,.30,8,.28)
    for dy,rr in((0,.012),(-.022,.009)):c.tube(c.skin([T(math.sin(q)*.125,1.055+dy,.022+math.cos(q)*.105) for q in np.linspace(0,TAU,34)]),rr,.003,2)
    c.tube(c.skin([T(math.sin(q)*.140,1.345-.060*math.cos(q)+.035*abs(math.sin(q)),.030+math.cos(q)*.13) for q in np.linspace(-1.5,1.5,24)]),.0085,.004,2)
    for q,g in(('L',1),('R',-1)):  # puffed short sleeves
        h=J['upperarm01.'+q];e=J['lowerarm01.'+q]
        if cou and g<0:continue
        n=e-h;c.tube([h-n*.06+V(0,.012,0),h+n*.22,h+n*.44,h+n*.56],[.060,.074,.070,.052],.012,6,gn=7,gd=.16);ring(c,h+n*.57,n/np.linalg.norm(n),.052,.008,.002)
    c.crisp(.8,.020,.008)
    bare(c,m,(1,2));bare(c,m,(3,),T(0,1.37,.07),.115 if not cou else .15);hands(c,m,(7,));w=(m.L==6);c.F=np.where(gaussian_filter(w.astype(np.float32),.8)>.5,np.minimum(c.F,body),c.F).astype(np.float32)
    if cou:bare(c,m,(5,),V(*J['upperarm01.R']),.25)
    face(c,m,1.25);s=m.s*m.fit[2];F=[(tuple(map(float,H(0,1.66,.08))),.14,1.9)]
    # sandalled toes under the hem
    for f in(fl,fr):c.ell(V(f[0],.030,f[2]+.13),(.040,.026,.055),.010);[c.ell(V(f[0]-.030+.015*i,.022,f[2]+.18-.006*abs(i-1.5)),(.0085,.011,.016),.003) for i in range(5)]
    if bro:
        coif(c,m,(0,1.655,-.090),.040,15)
        waves(c,m)
        b1=kid(c,(-.44,.53,.24),(-.02,1,-.03),(.50,0,.86),(.02,1,-.22),(.66,.38,.70),.75,{'L':((-.29,.56,.42),(.4,-.6,-.6)),'R':((-.55,.42,.24),(-.8,-.4,-.4)),'fL':((-.385,.050,.37),(.2,.2,1)),'fR':((-.50,.050,.26),(-.1,.2,1))},5)
        ribbon(c,[(-.42,.56,.09),(-.44,.38,.08),(-.44,.20,.09),(-.44,.02,.10)],.15,.012,2,.022,.012,(0,0,1),(.7,1,1.2),9)
        b2=kid(c,(.02,.70,.15),(.18,1,-.12),(-.30,-.1,1),(.0,1,.05),(-.45,.10,.90),.98,{'L':((.06,.79,.30),(.7,-.5,.2)),'R':((-.12,.76,.28),(-.7,-.5,.2)),'fL':((.08,.50,.40),(.2,.6,.8)),'fR':((-.07,.47,.41),(-.2,.6,.8))},7,shape=dict(sex='male',age='baby',muscle='averagemuscle'),hair=.04)
        F+=[(tuple(map(float,q.at('head',(0,1.66,.06)))),.11,1.7) for q in(b1,b2)]
    if edu:
        waves(c,m)
        # a kerchief tied behind, its ends hanging to the shoulder
        c.frame(H(0,1.698,-.022),m.G['head']);c.ell((0,0,0),(.100*s,.098*s,.112*s),.004);c.frame()
        for i in range(6):q=i/5;e=math.sqrt(1-(.93*q)**2);c.tube([H(math.sin(v)*.097*e,1.702+.086*q+.016*math.cos(v)*(1-q),-.010+math.cos(v)*.116*e) for v in np.linspace(0,TAU,34)],.0070,.004,2,gn=3,gd=.22)
        k=H(0,1.650,-.110);c.ell(k,(.024,.020,.020),.006);ribbon(c,[k,k+V(-.03,-.07,-.05),k+V(-.02,-.18,-.05),k+V(-.04,-.28,-.03)],.10,.009,2,.012,.006,(0,0,1),(.5,1,1.2),3)
        b1=kid(c,(-.40,.56,.24),(.04,1,.05),(.10,0,1),(.02,1,.0),(.25,.05,.97),.79,{'R':((-.50,.84,.60),(-.5,-.7,.0)),'L':((-.26,.60,.44),(.5,-.5,-.4)),'fL':((-.34,.055,.30),(.1,.2,1)),'fR':((-.46,.055,.22),(-.1,.2,1))},5,True,{'hand.R':(-.15,.05,1,0),'curl.R':(10,6,60,64,66)},hair=.045)
        b2=kid(c,(.40,.34,.18),(-.10,1,.20),(-.35,-.1,.92),(-.1,1,.1),(-.55,-.15,.85),.68,{'L':((.38,.50,.42),(.8,-.5,.0)),'R':((.24,.52,.40),(-.6,-.5,.0)),'fL':((.47,.05,.34),(.4,.7,.7)),'fR':((.33,.05,.38),(-.1,.8,.6))},8,True,hair=.05)
        for o,rt,w_ in((V(-.02,.665,.27),rot(8,24,0),.135),(V(.31,.545,.44),rot(-25,40,0),.085)):   # open books
            c.frame(o,rt);[c.sheet(np.array([[V(g*w_*q,.010+.024*math.sin(min(1,q*1.7)*1.57)*(1-.5*q),z*w_*.78) for z in(-1,-.5,0,.5,1)] for q in np.linspace(0,1,10)]),.013,.002) for g in(-1,1)];c.ell((0,-.002,0),(w_+.012,.006,w_*.84),.001,box=.003);c.frame()
        F+=[(tuple(map(float,q.at('head',(0,1.66,.06)))),.11,1.7) for q in(b1,b2)]
    if cou:
        # the lion's scalp for a hood, its mane and hide down her back
        c.frame(H(0,1.705,-.012),m.G['head']);c.ell((0,.004,-.004),(.102*s,.096*s,.120*s),.006);c.frame();mz=H(0,1.745,.105);R_=m.G['head'];c.frame(mz,R_)
        c.ell((0,.004,.0),(.048,.030,.060),.014);c.ell((0,-.010,.046),(.034,.022,.028),.010);c.ell((0,.004,.074),(.014,.009,.010),.003)
        for g in(-1,1):c.ell((g*.034,.026,-.006),(.020,.012,.022),.006);c.cut('ell',(g*.032,.016,.022),(.010,.006,.010),.003);c.ell((g*.074,.030,-.050),(.020,.026,.012),.006,(g*25,0,0));c.cut('ell',(g*.072,.030,-.038),(.011,.016,.009),.003);c.tube([(g*.016,-.026,.055),(g*.020,-.048,.056)],[.007,.002],.002,2)
        c.frame();g_=np.random.default_rng(5)
        for i in range(90):
            u=g_.uniform(-1,1);v=g_.random();q=c.skin([H(u*.105,1.74-.26*v,.02-.12*(1-u*u)-.03*v)])[0];d=R_@V(u*.5,-1,-.25);p0=g_.random()*6;c.tube([q,q+d*.030+V(.010*math.sin(p0),0,-.014),q+d*.062+V(.012*math.cos(p0),0,-.008),q+d*.088],[.006,.014,.012,.002],.003,4,gn=3,gd=.35)
        cloth(c,[[T(-.15,1.315,-.05),T(0,1.33,-.11),T(.15,1.315,-.05)],[T(-.20,1.12,-.12),T(0,1.13,-.16),T(.20,1.12,-.12)],[(-.25,.66,-.27),(0,.68,-.30),(.26,.66,-.27)],[(-.29,.30,-.33),(0,.30,-.35),(.31,.30,-.33)],[(-.31,.02,-.34),(0,.02,-.36),(.35,.02,-.34)]],.020,2.,.022,.014,6,(.3,1.))
        for g in(-1,1):p=c.skin([T(g*.085,1.265,.12)])[0];c.tube([T(g*.14,1.325,.0),p,c.skin([T(g*.018,1.17,.15)])[0]],[.030,.026,.022],.010,4,flat=.6,axis=(0,0,1))
        # curved sabre
        f=(J['finger2-1.R']+J['finger5-1.R'])/2;d=V(.10,.90,.42);d/=np.linalg.norm(d);x=V(.75,.35,-.55);x-=d*(x@d);x/=np.linalg.norm(x);S_=[f-d*.085,f+d*.05];c.tube(S_,[.014,.014],.002,2);c.ell(S_[0],(.019,)*3,.003);o=f+d*.055;c.tube([o-x*.055,o+x*.055],[.009,.009],.002,2);c.tube([o+x*.05,f+x*.065,f-d*.08+x*.02],[.007,.007,.006],.002,5)
        B=[o+d*t+x*(.02*math.sin(t*7)+.34*t*t) for t in np.linspace(0,.50,12)];c.sheet(np.array([[p+x*(w_*(.016+.010*math.sin(i/11*3)) if i<11 else 0) for w_ in(-1,-.5,0,.5,1)] for i,p in enumerate(B)]),.0085,.001)
        b1=kid(c,(-.40,.54,.22),(.14,1,.04),(.66,0,.75),(.20,1,.0),(.72,.20,.66),.76,{'L':((-.17,.80,.20),(.5,-.5,.6)),'R':((-.24,.66,.30),(-.5,-.6,.6)),'fL':((-.36,.06,.34),(.2,.2,1)),'fR':((-.49,.05,.20),(-.1,.2,1))},5)
        ribbon(c,[(-.42,.54,.08),(-.46,.36,.05),(-.46,.18,.02),(-.45,.02,.02)],.16,.012,2,.022,.012,(0,0,1),(.6,1,1.2),9)
        # the serpent she holds by the neck
        h_=(J['finger2-1.L']+J['finger5-1.L'])/2;Z=[h_+V(-.02,.09,.09),h_+V(.0,.05,.06),h_+V(.01,-.01,.01),h_+V(.05,-.12,-.03),V(.42,.30,.16),V(.36,.14,.34),V(.24,.05,.50),V(.06,.045,.58),V(-.10,.05,.55),V(-.06,.05,.47),V(.10,.045,.50),V(.26,.045,.60),V(.36,.04,.52)];c.tube(Z,[.018,.022,.026,.032,.038,.042,.044,.043,.040,.036,.030,.020,.006],.004,7);c.ell(Z[0]+V(-.006,.010,.016),(.024,.018,.034),.006,(0,-20,0));[c.ell(Z[0]+V(-.006+g*.017,.022,.024),(.006,.006,.007),.001) for g in(-1,1)]
        F+=[(tuple(map(float,b1.at('head',(0,1.66,.06)))),.11,1.7)]
    if asp:
        waves(c,m)
        c.frame(H(0,1.722,-.028),m.G['head']);c.ell((0,0,0),(.099*s,.086*s,.106*s),.006);c.frame()
        V0=[[H(math.sin(q)*.060,1.800,-.030+math.cos(q)*.070) for q in np.linspace(1.3,TAU-1.3,9)],[H(math.sin(q)*.100,1.735,-.010+math.cos(q)*.108) for q in np.linspace(1.25,TAU-1.25,9)],[H(math.sin(q)*.112,1.630,-.016+math.cos(q)*.118) for q in np.linspace(1.35,TAU-1.35,9)],[H(math.sin(q)*.130,1.520,-.03+math.cos(q)*.125) for q in np.linspace(1.35,TAU-1.35,9)],[T(math.sin(q)*.185,1.36,-.05+math.cos(q)*.13) for q in np.linspace(1.35,TAU-1.35,9)],[T(math.sin(q)*.235,1.15,-.06+math.cos(q)*.14) for q in np.linspace(1.35,TAU-1.35,9)],[V(.29*math.sin(q),.62,-.14+.15*math.cos(q)) for q in np.linspace(1.35,TAU-1.35,9)],[V(.32*math.sin(q),.30,-.17+.16*math.cos(q)) for q in np.linspace(1.35,TAU-1.35,9)],[V(.35*math.sin(q),.02,-.18+.17*math.cos(q)) for q in np.linspace(1.35,TAU-1.35,9)]];cloth(c,V0,.011,4.,.016,.006,6,(.3,1.3))
        h=J['upperarm01.L'];e=J['lowerarm01.L'];n=e-h;ribbon(c,[e-n*.1,h*.5+e*.5+V(0,-.10,-.02),h+V(.06,-.20,-.05),V(.33,.60,-.10)],.24,.012,3,.026,.010,(1,0,.3),(.5,1.,1.2,1.1),12)
        c.frame(V(.27,.665,.16),rot(14,10,-4))      # the tablets
        for k in(0,1):c.ell((0,.030*k,-.010*k),(.125,.013,.165),.001,(k*7,0,0),box=.003);c.ell((0,.030*k-.001,-.010*k),(.119,.009,.169),.001,(k*7,0,0),box=.002)
        c.frame()
    c.floor(0);solid(c);return c.mesh(tris,.30,focus=F)
if __name__=='__main__':
    for k in sys.argv[2:]:save(k,seated(k),sys.argv[1],.02)
