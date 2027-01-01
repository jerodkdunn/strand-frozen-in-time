"""Seated Chinese guardian lion in white marble, 1.95 m with its block, as it stands by the steps of the Peninsula hotel at Hyde Park Corner.
Proportions from two street photographs: block .42 m, chin at 1.40, head as wide as three quarters of the block. cub=True gives the companion."""
import sys,math,numpy as np
from clay import *
def lion(cell=.009,tris=18000,cub=False):
    c=Clay((-.68,-.02,-.80),(.68,2.06,.80),cell,.05);Y=.42
    # ---- trunk, rump, haunches
    c.tube([(0,.66,-.30),(0,.88,-.20),(0,1.12,-.02),(0,1.32,.06)],[.26,.31,.31,.28],.05,flat=1.0)
    c.ell((0,1.02,.12),(.31,.28,.24),.06).ell((.13,1.04,.245),(.135,.16,.085),.03,mir=True).ell((0,.80,.10),(.19,.24,.20),.06)
    c.ell((.235,.70,-.20),(.20,.275,.33),.05,(0,-14,0),mir=True)
    c.tube([(.33,.56,.02),(.385,.50,.14),(.39,.485,.22)],[.13,.10,.085],.04,mir=True)
    c.ell((.39,.487,.27),(.105,.072,.14),.03,mir=True)
    for i in range(4):c.ell((.305+.056*i,.472,.375-.02*abs(i-1.5)),(.034,.052,.055),.008,mir=True)
    c.cut('tube',[(.36,.95,.00),(.45,.85,.12),(.465,.72,.15)],[.006,.020,.006],.03,mir=True)
    # ---- shoulders and forelegs: his right leg stands, his left paw rests on the ball or the cub
    c.ell((.235,1.04,.10),(.145,.24,.20),.045,(0,16,0),mir=True)
    c.tube([(-.265,1.04,.17),(-.29,.80,.27),(-.285,.62,.33),(-.285,.50,.35)],[.145,.118,.104,.112],.03)
    c.ell((-.285,.492,.43),(.125,.078,.165),.03)
    for i in range(4):c.ell((-.385+.067*i,.478,.565-.022*abs(i-1.5)),(.038,.058,.060),.008)
    c.tube([(.265,1.04,.17),(.325,.90,.32),(.325,.80,.40)],[.145,.120,.102],.03)
    c.ell((.325,.795,.47),(.115,.066,.135),.03)
    for i in range(4):c.ell((.325-.096+.064*i,.772,.578-.02*abs(i-1.5)),(.035,.056,.052),.008)
    for x,y,z in((-.30,.74,.385),):c.score([(x-.06,y+.12,z-.06),(x-.02,y,z),(x-.02,y-.14,z+.02)],.03,.008)
    # flame curls on shoulder and knee
    for x0,cy,cz,q in((.385,1.06,.10,.085),(.44,.76,-.22,.12),(.425,.60,-.33,.07)):
        t=np.linspace(0,3.4*math.pi,30);k=np.linspace(1,.12,30)*q;c.score(np.stack([np.full(30,x0),cy+k*np.cos(t),cz+k*np.sin(t)],1),.026,.011,n=1,mir=True)
        for a in range(3):c.score([(x0,cy+q*math.cos(2.2+a*.5),cz-q*math.sin(2.2+a*.5)),(x0,cy+q*1.5*math.cos(2.4+a*.5),cz-q*1.5*math.sin(2.4+a*.5)),(x0,cy+q*1.9*math.cos(2.9+a*.5),cz-q*1.9*math.sin(2.9+a*.5))],.024,.010,mir=True)
    if cub:   # a small cub on its back, looking up at her
        c.ell((.325,.56,.40),(.13,.13,.19),.03).ell((.325,.60,.60),(.092,.088,.085),.02).ell((.325,.585,.68),(.045,.035,.03),.012)
        for e in(-1,1):c.ell((.325+e*.07,.67,.58),(.026,.032,.018),.01).tube([(.325+e*.10,.60,.50),(.325+e*.125,.68,.46)],[.036,.028],.012).tube([(.325+e*.11,.56,.28),(.325+e*.135,.64,.26)],[.040,.030],.012)
    else:
        c.ell((.325,.595,.42),(.178,.178,.178),.01)
        for a in range(3):
            t=np.linspace(0,2*math.pi,25);u=a*math.pi/3;c.score(np.stack([.325+.178*np.cos(t)*math.cos(u),.595+.178*np.sin(t),.42+.178*np.cos(t)*math.sin(u)],1),.022,.009,n=1)
    # tail: a flame standing against the back
    c.tube([(0,.62,-.52),(0,.82,-.56),(0,1.05,-.45),(0,1.25,-.40)],[.07,.10,.085,.015],.03);
    for e in(-1,1):c.tube([(e*.03,.72,-.55),(e*.13,.86,-.53),(e*.10,1.00,-.50),(e*.05,.96,-.54)],[.05,.055,.035,.01],.015).score([(e*.03,.66,-.64),(e*.045,.88,-.66),(e*.02,1.10,-.54)],.02,.008)
    body=c.copy()
    # ---- head, turned to his left and carried low on the chest
    R=rot(22,0,0);o=(.03,1.60,.17);c.F[:]=1e3;c.frame(o,R)
    c.ell((0,.02,-.02),(.235,.235,.23),.04).ell((0,-.035,.10),(.19,.14,.14),.03,box=.05)
    c.ell((.082,-.080,.200),(.100,.062,.084),.028,(20,0,-10),box=.052,mir=True).ell((0,-.070,.235),(.05,.035,.05),.02)                                  # broad upper lip
    c.ell((0,.012,.262),(.060,.050,.062),.025).ell((.052,-.006,.262),(.038,.034,.042),.012,mir=True)          # nose
    c.tube([(0,.13,.19),(0,.07,.235)],[.045,.045],.02)
    c.cut('ell',(.050,-.022,.302),(.016,.013,.022),.006,mir=True)
    c.cut('ell',(.105,.062,.235),(.066,.048,.05),.02,mir=True)
    c.ell((.108,.050,.200),(.042,.036,.044),.006,mir=True);c.cut('ell',(.110,.048,.246),(.012,.012,.014),.003,mir=True)
    for P,r in(([(.028,.078,.262),(.085,.118,.252),(.155,.135,.200),(.205,.095,.135)],[.022,.032,.032,.010]),([(.035,.135,.225),(.09,.180,.200),(.165,.190,.135),(.20,.24,.07)],[.014,.028,.026,.008]),([(.065,.012,.235),(.115,.004,.225),(.170,.025,.175)],[.010,.014,.008])):c.tube(P,r,.012,mir=True)
    c.ell((.15,-.055,.13),(.075,.085,.09),.04,mir=True)
    # open mouth with teeth, tongue and bearded jaw
    c.cut('ell',(0,-.160,.20),(.165,.022,.17),.008);c.tube([(-.155,-.150,.10),(-.11,-.200,.20),(0,-.212,.238),(.11,-.200,.20),(.155,-.150,.10)],[.030,.030,.034,.030,.030],.014).ell((0,-.225,.10),(.15,.06,.13),.04)
    c.ell((0,-.187,.18),(.07,.016,.085),.01)
    for x in(.022,.066):c.ell((x,-.136,.285-x*.35),(.018,.020,.012),.004,mir=True).ell((x,-.186,.250-x*.3),(.016,.016,.010),.004,mir=True)
    c.tube([(.108,-.125,.258),(.106,-.178,.25)],[.017,.006],.004,mir=True)
    for i in range(7):x=-.15+.05*i;z=.235-abs(x)*.75;c.tube([(x,-.215,z),(x*1.04,-.262,z+.022),(x*1.08,-.312,z+.004),(x*1.1,-.335,z+.030)],[.026,.030,.022,.006],.005,flat=.8,axis=(0,0,1))
    for q in range(3):c.cut('ell',(.085+.035*q,-.062,.305-.018*q),(.006,.006,.02),.004,mir=True)
    c.ell((.235,.085,.02),(.035,.075,.055),.015,(40,0,-18),mir=True);c.cut('ell',(.252,.082,.055),(.016,.048,.030),.008,(40,0,-18),mir=True)
    c.score([(.215,-.05,.14),(.19,-.12,.13),(.16,-.17,.14)],.02,.006,mir=True)
    head=c.copy()
    # ---- mane: rows of snail curls over the crown, cheeks and neck
    c.F[:]=1e3;c.ell((0,.01,-.09),(.285,.290,.240),.05).tube([(0,-.10,-.10),(0,-.30,-.13),(0,-.52,-.16)],[.285,.300,.29],.05)
    M=c.copy();W=lambda p:(p-np.array(o))@R
    def where(p):
        q=W(p);f=(q[:,2]>.06-.25*np.clip(q[:,1]-.10,0,1))&(np.abs(q[:,0])<.235);return ~f&(q[:,1]>-.50)&~((q[:,1]<-.2)&(q[:,2]>.02+.30*(-.2-q[:,1])))
    c.frame();P=c.surface(M,300,where,3);print('curls',len(P))
    for p in P:
        g=c.grad(M,p,cell*2);a=np.cross(g,[.1,1,.2]);a/=np.linalg.norm(a);b=np.cross(g,a);q=p-g*.020;c.ell(q,(.049,)*3,.003)
        t=np.linspace(0,3.6*math.pi,26);r=np.linspace(.040,.004,26);h=np.sqrt(np.maximum(.049**2-r**2,0));c.cut('tube',q+a*(r*np.cos(t))[:,None]+b*(r*np.sin(t))[:,None]+g*h[:,None],.0095,.002,1)
    mane=c.copy()
    c.F[:]=1e3;c.grow(body,0);c.grow(mane,0,.02);c.grow(head,0,.012)
    # collar and bell
    t=np.linspace(-.5,.5,13)*math.pi*1.25;c.tube(np.stack([.30*np.sin(t),1.215-.055*np.cos(t),.08+.285*np.cos(t)],1),.026,.006,2)
    c.ell((0,1.075,.385),(.062,.066,.062),.008).tube([(0,1.145,.375),(0,1.19,.36)],[.022,.022],.006);c.score([(-.045,1.06,.43),(0,1.055,.45),(.045,1.06,.43)],.016,.010)
    for e in(-1,1):c.tube([(e*.13,1.20,.335),(e*.15,1.10,.355),(e*.145,1.02,.345)],[.018,.034,.008],.008)
    # the block: plinth, die with a sunk panel on each face
    c.ell((0,.065,0),(.535,.065,.66),.004,box=.01).ell((0,.24,0),(.475,.185,.60),.004,box=.008)
    for z in(.60,-.60):c.cut('ell',(0,.27,z),(.40,.10,.014),.003,box=.004)
    for x in(.475,-.475):c.cut('ell',(x,.27,0),(.014,.10,.52),.003,box=.004)
    for z in(.588,-.588):
        t=np.linspace(-1,1,33);c.score(np.stack([.36*t,.27+.045*np.sin(t*9.4),np.full(33,z)],1),.022,.010,n=1,ridge=True)
        for i in range(6):u=-.30+.12*i;e=1 if i%2 else -1;k=np.linspace(0,1,14);c.score(np.stack([u+.036*(1-k*.8)*np.cos(k*7),.27-e*.030+.036*(1-k*.8)*np.sin(k*7),np.full(14,z)],1),.016,.009,n=1,ridge=True)
    c.floor(0);c.crisp(1.0,.022,.010);m=c.mesh(tris,.35,focus=[((.06,1.58,.34),.27,1.9)]);m['vf']=m['v'].copy();return m
if __name__=='__main__':
    out=sys.argv[1];cell=float(sys.argv[2]) if len(sys.argv)>2 else .009
    for n,k in(('penlion',False),('penlioness',True)):
        if len(sys.argv)>3 and sys.argv[3]!=n:continue
        m=lion(cell,18000,k)
        if k:   # her companion stands on the other side and looks the other way
            for q in('v','vf','n'):m[q]=m[q]*[-1,1,1]
            m['f']=m['f'][:,::-1];m['F']=m['F'][::-1];m['lo']=np.array([-(m['lo'][0]+(m['F'].shape[0]-1)*m['c']),*m['lo'][1:]])
        save(n,m,out,.03)
