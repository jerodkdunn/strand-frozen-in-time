"""The second group of the west basin, east side: a mermaid with a boy of her kind on her back. One photograph holds the whole group (236); its camera is solved from the
round stone, the gallery behind and the eye height (out/m236.py). Sideways and up everything is measured; how near or far each part lies is judged.
Space: 0 = middle of the top of the stone, y up, z the way she faces (left in the photograph), +x towards the camera."""
from merpose import *
import cv2
FW=(-392.65,-197.84,9.915);own_w,city_w=frame(FW,270-14.58)
def cam_w(c):return Near(c,cams()['236'],photo(236),own_w)
def S(M,px,py,x):
    """the point under a pixel that lies x metres this side of the middle"""
    d=M.dirs([(px,py)])[0];return M.P+d*((x-M.P[0])/d[0])
MO=dict(sex='female',age='young',muscle='averagemuscle',more={'head-scale-vert-incr':1.,'head-scale-horiz-incr':.7,'head-scale-depth-incr':.1,'forehead-trans-forward':1.,'forehead-nubian-incr':.4,'measure-napetowaist-dist-incr':.4,'upperarm-muscle-incr':.7,'upperarm-shoulder-muscle-incr':.5,'lowerarm-muscle-incr':.8,'upperarm-scale-depth-incr':.5,'upperarm-scale-horiz-incr':.5,'lowerarm-scale-depth-incr':.5,'lowerarm-scale-horiz-incr':.5,'measure-wrist-circ-incr':.5})
BO=dict(sex='male',age='child',muscle='averagemuscle',more={'head-scale-vert-incr':.3,'head-scale-horiz-incr':.3,'head-scale-depth-incr':.1})
def _pts(M,D):return {k:(*S(M,*v[:3]),v[3]) for k,v in D.items()}
def mother(verbose=True):
    c=Clay((-1,-1,-1),(1,1,1),.1);M=cam_w(c)
    m={'nose':(601,531,2),'chin':(622,546,2),'eyeL':(609,508,2),'crown':(634,473,1.5),'earL':(645,517,.6),'upperarm01.L':(708,564,.5),'lowerarm01.L':(790,606,1.5),'wrist.L':(740,655,1),'upperarm01.R':(652,548,2.)}
    p=_pts(M,{'nose':(603,530,.00,.5),'eyeL':(611,509,.07,.5),'upperarm01.L':(708,572,.24,.3),'upperarm01.R':(652,550,-.22,.5),'lowerarm01.L':(790,606,.27,.5),'wrist.L':(740,655,.36,.5),'root':(745,705,.05,1.2),'lowerarm01.R':(604,582,-.42,.5),'wrist.R':(580,622,-.32,.5),'navel':(697,655,.08,.6)})
    st={'root':(8,-28,0),'spine':(0,-30,0),'neck':(0,-12,0),'head':(0,-10,0),'arm.L':(.4,-.3,-.8),'fore.L':(.3,-.7,.6),'hand.L':(.1,-.8,.5,0),'arm.R':(-.4,-.3,.85),'fore.R':(.2,-.6,.75),'hand.R':(.6,-.2,.5,0),'thigh.L':(.35,-.3,.1),'shin.L':(.2,-.3,-.9),'thigh.R':(-.35,-.3,.1),'shin.R':(-.2,-.3,-.9),'curl.L':(8,20,22,24,26),'curl.R':(10,30,34,36,40),'move':(0,-.3,0)}
    return fit(MO,st,[(M,m)],p,size=1.72,sz=.012,verbose=verbose,stiff=2.)
def boy(verbose=True):
    c=Clay((-1,-1,-1),(1,1,1),.1);M=cam_w(c)
    m={'nose':(660,561,1.5),'chin':(669,573,1.),'crown':(694,513,1.5),'upperarm01.L':(727,540,1.6),'lowerarm01.L':(777,606,1.5),'wrist.L':(748,662,1.5),'upperarm01.R':(715,508,1),'lowerarm01.R':(752,500,1),'wrist.R':(790,502,1.2),'upperleg01.L':(832,556,1),'upperleg01.R':(826,536,.8)}
    p=_pts(M,{'nose':(662,560,.30,.4),'crown':(694,513,.36,.3),'upperarm01.L':(727,545,.44,.6),'upperarm01.R':(715,510,.17,.6),'lowerarm01.L':(777,606,.47,.6),'wrist.L':(748,662,.44,.6),'lowerarm01.R':(752,500,.10,.2),'wrist.R':(790,502,.04,.2),'root':(826,541,.28,1.2)})
    st={'root':(0,-88,0),'spine':(0,10,0),'neck':(-5,35,0),'head':(-15,15,0),'arm.L':(.1,-.8,-.5),'fore.L':(0,-.9,.3),'hand.L':(0,-.9,.2,0),'arm.R':(-.5,.1,-.8),'fore.R':(-.2,0,-.9),'hand.R':(0,0,-1,0),'thigh.L':(.05,0.02,-1),'shin.L':(0,0,-1),'thigh.R':(-.05,.25,-1),'shin.R':(0,0,-1),'curl.L':(8,16,18,20,22),'curl.R':(5,10,10,10,10),'move':(0,.6,0)}
    return fit(BO,st,[(M,m)],p,size=1.55,sz=.1,verbose=verbose,stiff=2.)
BB=dict(sex='male',age='baby',muscle='averagemuscle',more={})
def baby(verbose=True):
    c=Clay((-1,-1,-1),(1,1,1),.1);M=cam_w(c)
    m={'nose':(597,646,1),'chin':(603,657,1),'crown':(606,622,1),'upperarm01.L':(632,651,1),'upperarm01.R':(616,664,.7),'lowerarm01.L':(652,655,1),'wrist.L':(662,672,1),'navel':(641,672,1.)}
    p=_pts(M,{'nose':(597,646,.16,.5),'crown':(606,622,.08,.5),'upperarm01.L':(632,651,.08,.5),'upperarm01.R':(616,664,.08,.4),'root':(657,687,.06,1.),'lowerarm01.L':(652,655,.15,.4),'wrist.L':(662,672,.20,.4),'navel':(641,672,.14,.5)})
    st={'root':(70,0,45),'spine':(0,0,0),'neck':(0,0,0),'head':(-25,0,0),'arm.L':(.3,-.1,-.9),'fore.L':(.3,-.7,-.5),'hand.L':(.1,-.3,-.9,0),'arm.R':(.1,.2,.9),'fore.R':(-.3,.7,.5),'hand.R':(-.3,.7,.5,0),'thigh.L':(.05,-.7,-.7),'shin.L':(0,-.4,-.9),'thigh.R':(.05,-.7,-.7),'shin.R':(0,-.4,-.9),'curl.L':(5,15,15,15,15),'curl.R':(5,15,15,15,15),'move':(0,.5,0)}
    return fit(BB,st,[(M,m)],p,size=1.2,sz=.2,verbose=verbose,stiff=2.)
if __name__=='__main__':
    R=[]
    for k in('a',):pass
    for n,f in(('west_mother',mother),('west_boy',boy),('west_baby',baby)):P,s,q=cached(n,f,True);print(n,{k:np.round(x,2).tolist() for k,x in P.items()});R.append(q)
    c=Clay((-1,-1,-1),(1,1,1),.1);M=cam_w(c);im=photo(236).copy();print('eye',M.P.round(2),'px/m',M.m)
    for q,col in zip(R,((0,0,255),(255,160,0),(0,255,0))):
        for a,b in(('crown','nape'),('nape','spine01'),('spine01','spine03'),('spine03','root'),('upperarm01.L','lowerarm01.L'),('lowerarm01.L','wrist.L'),('upperarm01.R','lowerarm01.R'),('lowerarm01.R','wrist.R'),('upperarm01.L','upperarm01.R'),('upperleg01.L','upperleg01.R'),('nose','chin')):
            if a in q and b in q:u,v=M.px(np.array([q[a],q[b]]));cv2.line(im,tuple(int(x) for x in u),tuple(int(x) for x in v),col,2)
    from dress import Man
    c=Clay((-.7,.0,-1.3),(.9,2.1,1.5),.02);M=cam_w(c)
    for n,sh in(('west_mother',MO),('west_boy',BO),('west_baby',BB)):P,s,q=cached(n,None);P=dict(P);P['move']=tuple(np.array(P['move'])*s);m=Man(c,P,scale=s,sub=0,**sh);c.F=np.minimum(c.F,m.body)
    cv2.imwrite(O_+'out/w_body.jpg',M.look(420,440,1040,850,2))
    cv2.imwrite(O_+'out/w_pose.jpg',cv2.resize(im[440:850,420:1040],None,fx=2,fy=2))
