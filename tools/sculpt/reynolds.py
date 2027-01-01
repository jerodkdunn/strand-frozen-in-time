"""Sir Joshua Reynolds (Alfred Drury, 1931): coat, waistcoat and breeches, palette and brushes on the left arm, a brush held out in the right hand as he steps back from the canvas."""
from dress import *
def reynolds(cell=.0062,tris=17000):
    c=Clay((-.70,-.06,-.46),(.70,2.02,.66),cell,.03)
    P={'thigh.R':(-.03,-1,-.06),'shin.R':(.02,-1,-.16),'foot.R':(-.55,-.3,1),'thigh.L':(.0,-1,.20),'shin.L':(.05,-1,-.06),'foot.L':(.22,-.3,1),'spine':(-3,2,0),'neck':(-14,2,0),'head':(-30,10,0),
       'arm.R':(-.90,-.22,.36),'fore.R':(-.20,.95,.20),'hand.R':(.10,.98,.16,-35),'curl.R':(40,60,68,70,70),'arm.L':(.46,-.88,-.10),'fore.L':(.50,-.02,.86),'hand.L':(.45,.02,.9,-60),'curl.L':(35,45,52,55,58)}
    m=Man(c,P,sex='male',age='old',muscle='averagemuscle',more={'head-age-incr':.35});J=m.j
    dressed(m,coat=.016,sleeve=.017,breech=.013,gap=((.030,1.36),(.060,1.20),(.085,1.06),(.15,.90)));shoes(c,m)
    for s in'LR':
        k=J['lowerleg01.'+s];d=J['foot.'+s]-k;d/=np.linalg.norm(d);ring(c,k+d*.060,d,.0570,.0062,.0012);ring(c,k+d*.080,d,.0555,.0045,.001)
        t=J['toe1-1.'+s]-J['foot.'+s];t[1]=0;t/=np.linalg.norm(t);w=np.cross((0,1,0),t);b=J['foot.'+s]+t*.075+V(0,-.012,0);b=c.skin([b+V(0,.03,0)])[0];c.tube([b-w*.020,b+w*.020,b+w*.020+t*.022,b-w*.020+t*.022,b-w*.020],.0045,.001,1)
    for s in'LR':
        h=J['upperarm01.'+s];e=J['lowerarm01.'+s];w=J['wrist.'+s];c.tube([h+V(0,-.012,0),seg(h,e,.5),e,seg(e,w,.45),seg(e,w,.72)],[.074,.069,.066,.060,.058],.030,5)
    c.ell(m.trunk([[0,1.13,.035]])[0],(.135,.15,.105),.05);c.ell(m.trunk([[0,1.33,.0]])[0],(.16,.12,.115),.05);c.ell(m.trunk([[0,1.06,-.025]])[0],(.168,.13,.118),.05)
    for g in(-1,1):c.tube(m.trunk([[g*.060,1.445,.075],[g*.105,1.36,.118],[g*.135,1.22,.126],[g*.150,1.08,.110],[g*.160,1.00,.090]]),[.030,.040,.040,.038,.034],.014,12,flat=.42,axis=(g*.5,0,1))
    skirts(m,edge=.10,gap=.62,hem=.46,flare=.42,waist=1.05,nf=5,amp=.014,seed=4,out=.020,curve=.85)
    skirts(m,edge=.002,gap=.16,hem=.75,flare=.20,waist=1.06,nf=3,amp=.006,seed=2,out=.012,curve=.9)
    for s in'LR':
        k=J['lowerleg01.'+s];h=J['upperleg01.'+s];c.tube([h+(k-h)*.35,h+(k-h)*.7,k+V(0,-.03,.004)],[.088,.076,.064],.02,4)
    c.folds(sleeve_folds(m,'L',.007)+sleeve_folds(m,'R',.007)+[(m.trunk([[g*.11,1.10,.07]])[0],.09,(g*1.,-.5,.2),.0035) for g in(-1,1)]+[(J['lowerleg01.'+s]+V(0,.04,.02),.10,(1,.4,.2),.004) for s in'LR'],.014)
    c.crisp(1.2,.013,.005)
    # waistcoat edge, its buttons, pocket flaps, broad turned-back cuffs
    m.line([(0,1.40,.12),(0,1.2,.17),(0,.98,.16)],.008,.005,ridge=False);buttons(m,[(.014,1.36-.045*i,.16) for i in range(8)],.0085,mir=False);buttons(m,[(.075+.006*i,1.34-.05*i,.15) for i in range(6)],.0105)
    for g in(-1,1):m.line([(g*.10,1.02,.12),(g*.15,1.00,.07),(g*.175,1.01,.0)],.010,.006)
    for s in'LR':cuff(m,s,1,.66,.95,.058)
    collar(m,.030,.060,.30,1)
    hands(c,m,(7,1,2))
    # lace at the throat and wrists
    for i in range(5):p=m.trunk([[.0,1.43-.022*i,.125]])[0];c.tube([p+V(-.022-.006*i,0,.0),p+V(0,-.010,.014),p+V(.022+.006*i,0,.0)],[.008,.012,.008],.003,4,flat=.6,axis=(0,0,1))
    for s in'LR':
        e=J['lowerarm01.'+s];w=J['wrist.'+s];d=(w-e)/np.linalg.norm(w-e);ring(c,w-d*.006,d,.041,.007,.002)
    # his own hair, curled at the sides and tied behind
    shell_head(m,n=150,L=.060,seed=4,sideburn=True);H=lambda x,y,z:m.at('head',(x,y,z))
    for g in(-1,1):
        for y in(1.655,1.628):c.tube([H(g*.088,y,.075),H(g*.094,y,.040),H(g*.090,y,.005)],[.012,.016,.013],.003,4)
    c.tube([H(0,1.64,-.055),H(0,1.56,-.075),H(0,1.47,-.085)],[.024,.018,.012],.005,4);ring(c,H(0,1.575,-.072),V(0,1,.1),.022,.006,.001)
    # palette: a kidney of wood over the left thumb, brushes under it
    h=(J['finger3-1.L']*.6+J['wrist.L']*.4)+V(0,.036,.0);u=V(.90,.06,.42);u/=np.linalg.norm(u);n=V(-.06,.99,.05);n-=u*(n@u);n/=np.linalg.norm(n);w=np.cross(n,u);G=[]
    for r in np.linspace(.02,1,7):G.append([h+u*.09+(u*math.cos(a)*.21*(1-.22*max(0,math.cos(a-2.6))**3)+w*math.sin(a)*.150)*r for a in np.linspace(0,6.2832,41)])
    c.sheet(np.array(G),.0095,.002)
    for i in range(5):d=V(.16-.05*i,.95,.16-.10*i);d/=np.linalg.norm(d);o=h+u*(-.03+.006*i)+w*(-.01+.006*i);c.tube([o-d*.10,o+d*.17],[.0068,.0062],.001,2);c.tube([o+d*.17,o+d*.225],[.0085,.005],.001,2)
    a=J['finger2-1.R']*.6+J['finger1-2.R']*.4+V(0,.004,.012);d=V(.16,.95,.10);d/=np.linalg.norm(d);c.tube([a-d*.09,a+d*.13],[.0070,.0062],.001,2);c.tube([a+d*.13,a+d*.185],[.0085,.004],.001,2)
    fl=min(J['foot.L'][1],J['foot.R'][1])-.082;c.ell((0,fl-.02,.03),(.34,.035,.32),.006,box=.01);c.floor(fl-.05);hc=m.at('head',(0,1.66,.08));return c.mesh(tris,.11,focus=(tuple(map(float,hc)),.17,1.8))
if __name__=='__main__':
    import sys;q=float(sys.argv[1]) if len(sys.argv)>1 else .0062;save('reynolds',reynolds(q),os.path.dirname(os.path.abspath(__file__))+'/../../mesh')
