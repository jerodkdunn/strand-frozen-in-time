"""The cast. python crowd_cast.py name ..."""
from crowd_wear import *
import sys
from crowd_kit import _joint
# every face its own: all invented, mixed from general shapes; lids a little lowered, as people's are out of doors
EASY={'eyes/eye-height2-decr':.42,'eyes/eye-height1-decr':.25,'eyes/eye-height3-decr':.30,'mouth/mouth-angles-up':.28}
FACE=dict(
 suit={'nose/nose-hump-incr':.5,'chin/chin-width-incr':.4,'head/head-square':.4,'eyes/eye-bag-incr':.3,'nose/nose-scale-horiz-incr':.2},
 overcoat={'nose/nose-hump-incr':.3,'nose/nose-width2-decr':.4,'chin/chin-prominent-incr':.3,'cheek/cheek-bones-incr':.3},
 puffer={'nose/nose-scale-vert-decr':.35,'nose/nose-point-up':.3,'cheek/cheek-volume-incr':.35,'mouth/mouth-scale-horiz-incr':.25,'mouth/mouth-angles-up':.5},
 hoodie={'nose/nose-width3-incr':.4,'mouth/mouth-lowerlip-volume-incr':.3,'chin/chin-width-decr':.3,'cheek/cheek-volume-incr':.2},
 dress={'nose/nose-scale-vert-incr':.3,'nose/nose-curve-concave':.3,'chin/chin-triangle':.4,'mouth/mouth-scale-horiz-incr':.35,'mouth/mouth-angles-up':.5,'eyebrows/eyebrows-angle-up':.3},
 hijabi={'nose/nose-hump-incr':.35,'nose/nose-scale-vert-incr':.2,'eyes/eye-scale-incr':.3,'mouth/mouth-lowerlip-volume-incr':.3,'chin/chin-height-decr':.2},
 backpacker={'nose/nose-scale-horiz-incr':.3,'nose/nose-curve-convex':.2,'cheek/cheek-bones-incr':.3,'chin/chin-width-incr':.2},
 traveller={'nose/nose-width2-decr':.2,'mouth/mouth-lowerlip-volume-incr':.3,'cheek/cheek-volume-incr':.4,'chin/chin-height-decr':.3,'mouth/mouth-angles-up':.5},
 oldman={'eyes/eye-bag-incr':.5,'eyes/eye-height2-decr':.5,'mouth/mouth-upperlip-volume-decr':.4,'nose/nose-point-down':.3},
 phoner={'nose/nose-scale-vert-decr':.2,'nose/nose-point-width-incr':.2,'chin/chin-prominent-decr':.2,'mouth/mouth-scale-horiz-decr':.2},
 talker={'nose/nose-curve-concave':.2,'cheek/cheek-volume-incr':.5,'chin/chin-height-decr':.3,'mouth/mouth-angles-up':.7,'mouth/mouth-scale-horiz-incr':.3,'eyes/eye-bag-incr':.3,'neck/neck-double-incr':.2},
 listener={'nose/nose-width3-incr':.3,'cheek/cheek-bones-incr':.3,'head/head-diamond':.3,'mouth/mouth-angles-up':.5},
 courier={'nose/nose-hump-incr':.4,'head/head-rectangular':.3,'chin/chin-prominent-incr':.3,'mouth/mouth-scale-horiz-incr':.2},
 waiting={'nose/nose-scale-horiz-decr':.3,'head/head-triangular':.2,'mouth/mouth-cupidsbow-incr':.3,'cheek/cheek-bones-incr':.3,'mouth/mouth-angles-up':.5},
 parent={'nose/nose-scale-vert-decr':.2,'cheek/cheek-volume-incr':.3,'mouth/mouth-angles-up':.7,'chin/chin-width-decr':.2},
 wheelchair={'nose/nose-curve-convex':.3,'head/head-rectangular':.3,'chin/chin-cleft-incr':.3,'mouth/mouth-angles-up':.5,'eyebrows/eyebrows-trans-down':.3})
NOW=['']
def Human(_H=Human,**k):k['more']={**EASY,**FACE.get(NOW[0],{}),**k.get('more',{})};return _H(**k)
def walk(phase=0,stride=1.,side='L',lean=3.,swing=1.,tw=8.,head=(0,0,0),yaw=5,bend=(0,0),**k):
    """phase 0 heel strike, 1 mid-stride (one foot passing), 2 push-off. side: the foot in front (or bearing)."""
    st=[({'z':.33*stride,'pitch':19,'toe':6},{'z':-.36*stride,'pitch':-33,'toe':29,'reach':.97}),({'z':.02,'pitch':0,'toe':0},{'z':-.20*stride,'pitch':-38,'toe':12,'lift':.10,'reach':.9}),({'z':.20*stride,'pitch':4,'toe':0},{'z':-.44*stride,'pitch':-44,'toe':38,'reach':.985})][phase]
    o='R' if side=='L' else'L';g=1 if side=='L' else -1;w_=.06 if phase!=1 else .045;S={side:dict(st[0],x=w_*g,yaw=yaw*g),o:dict(st[1],x=-w_*g,yaw=-yaw*g)};sw=[1,.15,.9][phase]*swing;t=[1,.1,.8][phase]*tw
    P=dict(root=(t*.5*-g*-1,-lean*.3,2.*g*(1 if phase!=1 else -1.5)),spine=(-t*1.4*g,-lean,-2.5*g*(1 if phase!=1 else -1.5)),neck=(t*.5*g+head[0]*.4,-3-head[1]*.4,head[2]*.4),head=(t*.4*g+head[0]*.6,3+lean*.6-head[1]*.6,head[2]*.6),step=S)
    # the arm swings against the leg
    for sd,q in((side,-1),(o,1)):
        m=1 if sd=='L' else -1;f_=q*sw;b=bend[0 if sd=='L' else 1];P['arm.'+sd]=(.15*m,-.96,.30*f_-.03);P['fore.'+sd]=(.05*m,-.93,.22*f_+.20+.10*max(f_,0)+b);P['hand.'+sd]=(-.03*m,-.95,.22*f_+.24+b,0);P['clav.'+sd]=(-5,4*f_);P['finger.'+sd]=RELAX
    P.update(k);return P
GRASP=([(25,20,15),(35,40,25),(38,42,28),(40,45,30),(42,46,32)],2)
FIST=([(20,25,25),(55,65,45),(60,68,48),(62,70,50),(62,70,50)],0)
def suit():
    h=Human(sex=1,race={'caucasian':.7,'asian':.3},age={'young':.45,'old':.55},weight=.25,muscle=.1,tall=1.79,more={'head/head-age-incr':.2})
    w=Who(h,walk(0,.92,'L',lean=2,swing=.85,head=(4,2,0)),'shoes_shoes01');trousers(w,'suit');suitcoat(w,tie=ACC)
    w.person(stubble=.35,look=(6,2));w.hair(crop(h,top=.018,side=.007,nape=.005,recede=.55,sweep=(.9,.4),seed=3,lump=.003));w.feet();finish(w,'suit',{OUTER:(.022,.027,.045),LEGS:(.022,.027,.045),ACC:(.25,.03,.04),SHIRT:(.62,.63,.64),SHOE:(.02,.017,.015),SOLE:(.02,.02,.02),HAIR:(.10,.09,.08)},cy=.92,H=1.95)
def overcoat():
    h=Human(sex=1,race={'caucasian':1},age={'young':.35,'old':.65},weight=.35,muscle=-.1,tall=1.81,more={'head/head-oval':.5,'nose/nose-scale-vert-incr':.4,'chin/chin-height-incr':.3,'head/head-age-incr':.3})
    w=Who(h,walk(0,1.,'R',lean=3,head=(-8,2,0)),'shoes_shoes01');trousers(w,'suit')
    suitcoat(w,long=.36,flare=.07,grow=.010,ease=.02,tie=None);scarf(w)
    w.person(look=(-4,0));w.hair(crop(h,top=.017,side=.009,recede=.5,sweep=(-.6,.5),seed=4));w.feet();finish(w,'overcoat',{OUTER:(.30,.20,.11),HAIR:(.22,.21,.20),ACC:(.10,.13,.17)})
def puffer():
    h=Human(sex=0,race={'caucasian':.5,'asian':.5},age={'young':1.},weight=-.1,muscle=.0,tall=1.67,more={'head/head-oval':.6,'hip/hip-scale-horiz-decr':.5})
    P=walk(0,.88,'R',lean=4,head=(4,2,0),bend=(.12,0));P['step']['L'].update(pitch=-26,toe=22);P['finger.R']=FIST;P['arm.L']=(.16,-.94,.20);P['fore.L']=(.02,-.50,.86);P['hand.L']=(-.10,-.35,.93,0)
    w=Who(h,P,'shoes_shoes05');slim(w)
    top(w,OUTER,quilt=.022,step=.115,zipper=.006,hem=.82,neck=1.53,chestl=.062,arm=.036,up=.040,soft=.034,legs=.05,ease=.02)
    w.person(stubble=0,lips=1.1);longhair(w,'hair_ponytail01');w.feet();carrier(w,'R');finish(w,'puffer',{OUTER:(.05,.08,.05),LEGS:(.06,.09,.16),SHOE:(.6,.6,.58),SOLE:(.65,.65,.62)},cy=.86,H=1.85)
def hoodie():
    h=Human(sex=.9,race={'african':.8,'caucasian':.2},age={'young':.8,'child':.2},weight=-.25,muscle=.1,tall=1.74,more={})
    P=walk(1,1.,'L',lean=5,swing=.6,head=(0,8,0));w=Who(h,P,'shoes_shoes05');trousers(w,'jeans',wide=.01)
    top(w,OUTER,hem=.90,neck=1.45,chestl=.038,arm=.026,ease=.09,ribs=True);hood(w)
    w.person(stubble=0);w.hair(crop(h,top=.012,side=.004,nape=.003,recede=.1,sweep=(0,0),wave=160,lump=.003,seed=6));w.feet();finish(w,'hoodie',{OUTER:(.20,.20,.21),LEGS:(.02,.022,.026),SKIN:(.16,.075,.045),SHOE:(.6,.6,.58),SOLE:(.65,.65,.62),HAIR:(.01,.008,.007)},cy=.88,H=1.9)
def dress():
    h=Human(sex=0,race={'caucasian':.8,'african':.2},age={'young':.9,'old':.1},weight=.15,muscle=0,tall=1.70)
    P=walk(0,1.0,'L',lean=2,head=(-6,2,2),bend=(.1,.1));P['step']['L'].update(z=.41,pitch=17);P['step']['R'].update(z=-.27,pitch=-20,toe=18)
    w=Who(h,P,'shoes_shoes05');skirt(w,top=1.07,hem=.34,flare=.13);under(w,neck=1.46)
    garment(w,'outfit_male_casualsuit05',0,OUTER,div=1,front=True,hold=lambda x:chest(h,x,1.2,.27,True))
    tights(w);w.person(lips=1.3);longhair(w,'hair_long01',thick=.006,below=.034);headcap(w,'beanie',ACC);w.feet();crossbag(w,'L');finish(w,'dress',{OUTER:(.05,.07,.11),LEGS:(.25,.05,.05),HAIR:(.10,.045,.02)},cy=.88,H=1.9)
def hijabi():
    h=Human(sex=0,race={'asian':.5,'african':.2,'caucasian':.3},age={'young':.8,'old':.2},weight=.1,tall=1.64)
    P=walk(0,.52,'L',lean=2,head=(2,10,0),swing=.3);P['step']['L'].update(pitch=7,toe=2);P['step']['R'].update(pitch=-14,toe=12);P['grip.R']=((-.07,1.10,.27),(-.6,-1,-.2),(.45,.45,.75),(.25,.55,-.8));P['finger.R']=GRASP;P['grip.L']=((.16,1.05,.23),(.6,-1,-.2),(-.45,.35,.8),(-.6,.3,-.6));P['finger.L']=GRASP
    w=Who(h,P,'shoes_shoes03');trousers(w,'slacks',wide=.03)
    suitcoat(w,long=.48,flare=.08,grow=.006,under=False);hijab(w)
    w.person(lips=1.1,look=(0,8));w.feet();phone(w,'R');tote(w,'L',size=(.42,.34,.11),hang=.27,back=.09);finish(w,'hijabi',{OUTER:(.07,.06,.05),ACC:(.33,.20,.16)},cy=.86,H=1.85)
LIGHT={SHOE:(.55,.55,.53),SOLE:(.62,.62,.60)}
def backpacker():
    h=Human(sex=1,race={'asian':.75,'caucasian':.25},age={'young':.85,'old':.15},weight=.05,muscle=.15,tall=1.77,more={'head/head-square':.3})
    P=walk(2,.95,'R',lean=2,head=(-3,-2,0))
    for sd,m in(('L',1),('R',-1)):P['grip.'+sd]=((.205*m,1.035,.105),(.55*m,-.1,-1),(-.55*m,-.80,.0),(-1*m,0,.3))
    w=Who(h,P,'shoes_shoes05');trousers(w,'jeans');garment(w,'outfit_male_casualsuit05',2,SHIRT,front=True,hold=lambda x:np.ones(len(x)),wind=(0,0,0),settle=.1)
    garment(w,'outfit_male_casualsuit05',0,OUTER,hold=lambda x:chest(h,x,1.2,.27,True),wind=(0,0,-2.));backpack(w)
    w.person(stubble=2,browk=1.2,pockets='LR');w.hair(crop(h,top=.017,side=.006,nape=.005,recede=.2,sweep=(.5,.3),seed=9));w.feet();finish(w,'backpacker',{OUTER:(.08,.085,.05),SHIRT:(.35,.38,.42),LEGS:(.03,.04,.07),HAIR:(.012,.010,.010),SKIN:(.36,.20,.13),BAG:(.03,.035,.045)},cy=.9,H=1.92)
def traveller():
    h=Human(sex=0,race={'african':.55,'caucasian':.45},age={'young':.75,'old':.25},weight=.3,tall=1.69)
    P=walk(0,.85,'L',lean=4,head=(7,0,0));P['step']['L'].update(z=.37);P['step']['R'].update(z=-.29,pitch=-16,toe=14);P['grip.R']=((-.25,.80,-.20),(-.3,-.2,-1),(-.1,-.80,-.55),(.15,.55,-.85));P['finger.R']=([(20,25,25),(50,60,40),(55,62,45),(55,62,45),(55,60,45)],1);P['clav.R']=(-5,-8)
    w=Who(h,P,'shoes_shoes03');slim(w,loose=(.006,.007,.010));suitcoat(w,long=.17,flare=.07,grow=.014,tie=None,flo=.98)
    w.person(lips=1.2);longhair(w,'hair_toigo_curled_under_bob',thick=.007);w.feet();suitcase(w,'R',(-.27,0,-.66));finish(w,'traveller',{OUTER:(.33,.05,.05),SKIN:(.22,.11,.065),HAIR:(.014,.011,.010),BAG:(.06,.07,.08)},cy=.86,H=1.85)
def oldman():
    h=Human(sex=1,race={'caucasian':1.},age={'old':1.},weight=.3,muscle=-.5,tall=1.70,more={'head/head-age-incr':.7,'nose/nose-scale-vert-incr':.5,'neck/neck-trans-forward':.6,'ears/ear-scale-incr':.4})
    P=walk(0,.62,'L',lean=11,swing=.5,tw=4,head=(4,-8,0));P['step']['L'].update(pitch=11);P['step']['R'].update(pitch=-20,toe=17);P['grip.R']=((-.27,.83,.19),(-.35,-.3,-1),(.05,-.45,.9),(.12,-.9,-.35));P['finger.R']=([(20,20,20),(38,60,35),(40,62,38),(42,62,40),(42,60,40)],1)
    w=Who(h,P,'shoes_shoes01');trousers(w,'suit',ease=1.05);suitcoat(w,long=.20,flare=.05,grow=.008,ease=.04,tie=ACC)
    w.person(look=(0,4));w.hair(crop(h,top=.010,side=.011,nape=.010,recede=1.,bald=.9,seed=12));headcap(w,'flat',BAG);specs(w);w.feet();stick(w,'R',(-.25,0,.34),METAL);finish(w,'oldman',{OUTER:(.22,.19,.13),HAIR:(.5,.49,.47),BAG:(.12,.10,.07),METAL:(.10,.045,.02),ACC:(.10,.02,.03)},cy=.84,H=1.8)
def stand(side='L',out=.03,lean=0,turn=0,spread=.11,ahead=.07,roll=3.5,head=(0,0,0),**k):
    """weight on one leg (side), the other eased forward; the hips over the bearing foot, the shoulders level above them"""
    o='R' if side=='L' else 'L';g=1 if side=='L' else -1;S={side:dict(z=-.02,x=g*(.045+out),yaw=8*g,pitch=0),o:dict(z=ahead,x=-g*(spread+.02),yaw=-22*g,pitch=0)}
    P=dict(move=(g*out,0,0),root=(turn*.3,0,roll*g),spine=(turn*.7,-lean,-1.6*roll*g),neck=(head[0]*.4,-3-head[1]*.5,.5*roll*g+head[2]*.4),head=(head[0]*.6,3-head[1]*.5,head[2]*.6),step=S)
    for sd in'LR':
        m=1 if sd=='L' else -1;P['arm.'+sd]=(.13*m,-.97,-.06);P['fore.'+sd]=(.02*m,-.95,.22);P['hand.'+sd]=(-.02*m,-.95,.2,0);P['clav.'+sd]=(-5,0);P['finger.'+sd]=RELAX
    P.update(k);return P
def phoner():
    h=Human(sex=1,race={'caucasian':.6,'asian':.4},age={'young':1.},weight=-.1,muscle=.0,tall=1.80,more={'head/head-oval':.4})
    P=stand('R',lean=4,head=(-4,24,0));P['grip.R']=((-.085,1.17,.27),(-.5,-1,-.1),(.30,.62,.60),(.10,.55,-.82));P['finger.R']=([(5,20,25),(25,30,20),(28,34,22),(32,38,24),(36,40,26)],2);P['grip.L']=((.20,.97,.07),(.5,-.1,-1),(-.25,-.9,.35),(-1,0,-.1))
    w=Who(h,P,'shoes_shoes05');trousers(w,'jeans');under(w,neck=1.455);garment(w,'outfit_male_casualsuit05',0,OUTER,hold=lambda x:chest(h,x,1.2,.27,True),wind=(0,0,0));hood(w,SHIRT,size=.85,r=.078)
    w.person(look=(0,14),stubble=.7);w.hair(crop(h,top=.017,side=.006,nape=.005,recede=.15,sweep=(.9,.1),front=-.004,seed=21,lump=.006));w.feet();phone(w,'R');finish(w,'phoner',{**LIGHT,OUTER:(.05,.05,.055),SHIRT:(.55,.53,.48),LEGS:(.10,.14,.22),HAIR:(.09,.05,.025)},cy=.9,H=1.92)
def talker():
    h=Human(sex=0,race={'caucasian':1.},age={'young':.5,'old':.5},weight=.45,tall=1.65)
    P=stand('L',lean=1,turn=5,head=(4,0,4));P['grip.R']=((-.20,1.12,.31),(-.6,-1,-.3),(.05,.45,.9),(.75,.55,-.1));P['finger.R']=([(0,5,5),(8,12,8),(14,18,12),(22,26,16),(30,32,20)],6);P['grip.L']=((.16,1.10,.20),(.7,-.6,-.5),(-.5,.75,.35),(-.5,-.2,-.8));P['finger.L']=GRASP
    w=Who(h,P,'shoes_shoes03');trousers(w,'slacks');suitcoat(w,long=.30,flare=.06,grow=.008,tie=None,under=True,wind=(0,0,0));scarf(w,seed=5,ends=(.30,.26))
    w.person(lips=1.2);longhair(w,'hair_culturalibre_hair_05',thick=.006);w.feet();tote(w,'L');finish(w,'talker',{OUTER:(.045,.06,.10),ACC:(.40,.25,.06),HAIR:(.16,.10,.05)},cy=.86,H=1.85)
def listener():
    h=Human(sex=1,race={'african':.6,'asian':.2,'caucasian':.2},age={'young':.4,'old':.6},weight=.55,muscle=.2,tall=1.79)
    P=stand('R',lean=-1,turn=-4,head=(-5,4,-4));
    for sd,m in(('L',1),('R',-1)):P['grip.'+sd]=((.205*m,.99,.06),(.6*m,-.1,-1),(-.3*m,-.9,.35),(-1*m,0,-.1))
    w=Who(h,P,'shoes_shoes01');trousers(w,'suit');suitcoat(w,long=.0,grow=.0,tie=None,wind=(0,0,0))
    w.person(stubble=.9);w.hair(crop(h,top=.006,side=.003,nape=.003,recede=.45,sweep=(0,0),wave=180,lump=.001,seed=31,strand=.0006));specs(w);w.feet();finish(w,'listener',{OUTER:(.13,.125,.12),LEGS:(.05,.05,.06),SKIN:(.13,.062,.038),HAIR:(.06,.06,.06),SHIRT:(.45,.52,.62)},cy=.9,H=1.92)
def courier():
    h=Human(sex=1,race={'caucasian':.5,'african':.3,'asian':.2},age={'young':1.},weight=-.15,muscle=.25,tall=1.76)
    P=stand('L',lean=5,head=(10,4,0));
    for sd,m in(('L',1),('R',-1)):P['grip.'+sd]=((.115*m,1.24,.20),(.8*m,-1,-.2),(-.35*m,.85,.1),(-.3*m,-.1,-1));P['finger.'+sd]=([(10,15,15),(60,70,40),(62,72,42),(64,74,42),(64,74,42)],0)
    w=Who(h,P,'shoes_shoes05');slim(w);top(w,OUTER,hem=.90,neck=1.475,chestl=.018,arm=.014,up=.010,ease=.045,zipper=.005,ribs=True,wind=(0,0,0))
    w.person(stubble=.6);w.hair(crop(h,top=.008,side=.006,recede=.2,seed=41));headcap(w,'helmet',ACC);w.feet();backpack(w,BAG,size=(.43,.45,.38),off=.06,r=.018,pocket=False,y=1.28);finish(w,'courier',{OUTER:(.60,.19,.02),LEGS:(.02,.02,.022),ACC:(.55,.55,.54),BAG:(.03,.30,.28),**LIGHT},cy=.9,H=1.92)
def waiting():
    h=Human(sex=0,race={'asian':.9,'caucasian':.1},age={'young':1.},weight=-.2,tall=1.66,more={'head/head-oval':.5})
    P=stand('R',out=.045,roll=5,turn=-8,head=(14,-1,3));P['grip.L']=((.15,1.17,.27),(.6,-1,-.1),(-.50,.25,.80),(-.55,.05,-.55));P['finger.L']=GRASP;P['grip.R']=((-.142,1.405,.095),(-.5,-1,.25),(.06,.93,-.36),(.97,-.05,.1));P['finger.R']=([(5,15,20),(30,35,20),(32,38,22),(34,40,24),(36,42,26)],2)
    w=Who(h,P,'shoes_shoes05');slim(w);suitcoat(w,long=.24,flare=.06,grow=.008,tie=None,wind=(0,0,0))
    w.person(lips=1.2,look=(4,0));longhair(w,'hair_rehmanpolanski_hair_bun_brown');w.feet();cup(w,'L');phone(w,'R',lift=.024,ahead=.045);crossbag(w,'R');finish(w,'waiting',{OUTER:(.34,.24,.15),LEGS:(.025,.03,.045),HAIR:(.010,.008,.008),**LIGHT},cy=.86,H=1.85)
def parent():
    h=Human(sex=0,race={'african':.3,'caucasian':.7},age={'young':.7,'old':.3},weight=.2,tall=1.70)
    P=walk(0,.72,'R',lean=3,swing=.5,head=(14,10,5));P['grip.L']=((.335,.845,.06),(.5,-.1,-1),(.12,-.97,.14),(.9,.05,-.1));P['finger.L']=([(20,20,15),(30,40,25),(32,42,26),(34,42,28),(36,42,28)],2)
    w=Who(h,P,'shoes_shoes05');slim(w);top(w,OUTER,hem=.78,neck=1.49,chestl=.026,arm=.020,up=.018,ease=.03,zipper=.006);hood(w,OUTER,size=.85)
    w.person(look=(6,8));longhair(w,'hair_toigo_curled_under_bob');w.feet()
    for q in w.todo:q()
    w.todo=[]
    c=Human(sex=.5,race={'african':.3,'caucasian':.7},age={'child':.8,'baby':.2},weight=.1,tall=1.10);ox=V(.58,0,.04);P=walk(1,.5,'L',lean=3,swing=.9,head=(-4,-10,0));hd=w.h.joint('finger3-1.L')-ox;P['grip.R']=(tuple(hd+V(.035,-.045,-.01)),(-.3,-1,-.6),(-.30,.93,.15),(-.75,-.1,-.35));P['finger.R']=([(10,10,10),(45,50,30),(48,52,30),(50,52,30),(52,52,30)],0)
    k=Who(c,P,'shoes_shoes05');trousers(k,'jeans',ease=1.0);top(k,ACC,quilt=.014,step=.07,zipper=.007,hem=.84,neck=1.45,chestl=.038,arm=.030,up=.024,ease=.02,edge=.02)
    k.person(stubble=0,look=(-4,-4));k.hair(crop(c,top=.020,side=.016,nape=.014,recede=-.1,front=-.008,sweep=(.5,-.2),seed=51,lump=.005));k.feet()
    for q in k.todo:q()
    for q in k.parts:q['v']=q['v']+ox;q['v'][:,1]+=0;w.parts.append(q)
    w.focus+=[(tuple(V(*a)+ox),b,m) for a,b,m in k.focus];w.extra_face=(tuple(c.on('head',c.v[_joint('joint-mouth')].mean(0)+[0,.045,-.05])+ox));finish(w,'parent',{**LIGHT,OUTER:(.28,.25,.07),ACC:(.45,.05,.06),LEGS:(.04,.05,.09),HAIR:(.05,.028,.015)},cy=.86,H=1.85)
def wheelchair():
    h=Human(sex=1,race={'caucasian':.8,'asian':.2},age={'young':.6,'old':.4},weight=.2,muscle=.25,tall=1.78);hip=h.J[SK['bones']['upperleg01.L']['head']];seat=.50
    P=dict(ground=False,move=(0,seat+.085-hip[1],-.07-hip[2]),root=(0,9,0),spine=(3,-14,0),neck=(6,-2,0),head=(8,4,0));
    for sd,m in(('L',1),('R',-1)):
        P['thigh.'+sd]=(.13*m,-.02,1);P['shin.'+sd]=(-.03*m,-.96,.28);P['foot.'+sd]=(.10*m,-.22,1);P['clav.'+sd]=(-3,3)
    P['grip.L']=((.285,.60,.14),(.7,.1,-1),(.02,-.62,.78),(-.55,-.7,-.3));P['grip.R']=((-.285,.64,.06),(-.7,.1,-1),(-.02,-.75,.65),(.55,-.6,-.3));P['finger.L']=P['finger.R']=([(15,20,15),(40,50,30),(42,52,32),(45,52,34),(46,50,34)],1)
    w=Who(h,P,'shoes_shoes05');trousers(w,'jeans',ease=1.01,wind=(0,0,0));top(w,OUTER,hem=.90,neck=1.49,chestl=.024,arm=.018,up=.012,ease=.045,ribs=True,wind=(0,0,0));hood(w,size=.9,r=.078)
    w.person(stubble=.8);w.hair(crop(h,top=.020,side=.009,recede=.3,sweep=(-.6,.4),seed=61));w.feet();low=min(w.parts[i]['v'][:,1].min() for i in range(len(w.parts)) if w.parts[i]['g'] in(SHOE,SOLE));pe=lambda *a,**k:w.add(*a,solid=True,**k);A=lambda *p:np.array(p,float);ft=np.vstack([q['v'] for q in w.parts if q['g']==SOLE]);fz=ft[:,2].mean()
    for m in(1,-1):
        c=A(m*.285,.305,-.06);Rw=rot(0,0,-3*m);a=np.linspace(0,2*math.pi,36,endpoint=False);ring=lambda r,x:np.stack([np.full(36,x),np.sin(a)*r,np.cos(a)*r],1)@Rw.T+c
        v,f=sweep(ring(.290,0),.0155,7,True);pe(v,f,DARK,imp=1.5);v,f=sweep(ring(.272,0),.008,5,True);pe(v,f,METAL);v,f=sweep(ring(.255,m*.032),.009,6,True);pe(v,f,METAL,imp=1.5)
        for k in range(14):t=2*math.pi*k/14;q=A(0,math.sin(t),math.cos(t));v,f=sweep(np.array([A(m*(.02 if k%2 else -.01),0,0)+q*.02,q*.272])@Rw.T+c,.0018,3,cap=False);pe(v,f,METAL,imp=3)
        v,f=sweep(np.array([c-A(m*.05,0,0),c+A(m*.03,0,0)]),.022,8);pe(v,f,METAL)
        cc=A(m*.215,.065,fz-.16);v,f=lathe([(0,-.014),(.057,-.014),(.065,-.008),(.065,.008),(.057,.014),(0,.014)],14,c=cc,R=rot(0,0,90));pe(v,f,DARK);v,f=sweep(curve([cc+A(m*.022,0,0),cc+A(m*.022,.07,.02),cc+A(0,.09,.03),cc+A(0,.17,.03)],8),.009,6);pe(v,f,METAL)
        v,f=sweep(curve([(m*.215,.935,-.40),(m*.215,.94,-.33),(m*.215,.90,-.285),(m*.215,.60,-.245),(m*.215,.44,-.235),(m*.215,.43,-.10),(m*.215,.43,.16),(m*.243,.40,fz-.16),(m*.243,low+.10,fz-.03),(m*.205,low-.012,fz)],40),.0125,7);pe(v,f,METAL,imp=1.3);v,f=sweep([(m*.215,.935,-.42),(m*.215,.938,-.34)],.017,7);pe(v,f,DARK)
        v,f=sweep([(m*.215,.43,-.06),(m*.24,.305,-.06)],.014,6);pe(v,f,METAL)
        v,f=rbox((m*.232,.545,.0),(.006,.19,.30),r=.002,n=1);pe(v,f,OUTER if 0 else DARK)
    v,f=sweep([(-.27,.305,-.06),(.27,.305,-.06)],.014,7);pe(v,f,METAL)
    v,f=rbox((0,seat-.035,.02),(.41,.06,.43),r=.022);pe(v,f,DARK)
    v,f=rbox((0,.70,-.262),(.425,.38,.022),R=rot(0,-5,0),r=.01,fn=lambda v:v+np.stack([0*v[:,0],0*v[:,0],-.03*np.cos(v[:,0]/.2125*math.pi/2)],1));pe(v,f,DARK)
    v,f=rbox((0,low-.010,fz),(.42,.012,.20),r=.004,n=1);pe(v,f,DARK)
    finish(w,'wheelchair',{**LIGHT,OUTER:(.03,.10,.16),LEGS:(.06,.09,.15),HAIR:(.10,.055,.03)},cy=.70,H=1.55)
if __name__=='__main__':
    import sys
    for n in sys.argv[1:]:NOW[0]=n;globals()[n]()
