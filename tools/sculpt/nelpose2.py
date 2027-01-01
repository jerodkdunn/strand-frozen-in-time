"""Nelson's pose from two photographs, from his left front and his right front. Both look up at 41 degrees: the iron ring round the drum under his feet is a true circle,
and its curve together with the drum's width against the sky gives the slope (40 +-3 in each)."""
from fitpose import *
SH={'measure-neck-height-incr':.8,'measure-shoulder-dist-decr':.0,'head-scale-vert-incr':.35,'head-scale-horiz-incr':.25}
start={'root':(0,0,0),'spine':(0,2,0),'neck':(-4,0,0),'head':(-8,0,0),'arm.R':(-.35,-.93,-.12),'fore.R':(.85,.02,.50),'arm.L':(.35,-.93,-.02),'fore.L':(.45,-.85,.30),'thigh.R':(-.06,-.97,.22),'shin.R':(-.02,-.99,-.05),'thigh.L':(.10,-.99,-.04),'shin.L':(.03,-.99,-.10),'curl.L':50,'curl.R':10}
left={'eyeL':(513,507),'nose':(493,538),'chin':(512,575),'pit':(530,614),'upperarm01.L':(655,612),'lowerarm01.L':(680,692),'wrist.L':(660,722),'finger3-1.L':(640,735),'upperarm01.R':(482,720,.5),'lowerarm01.R':(468,782),'wrist.R':(508,705,.6),'crotch':(540,842),'lowerleg01.R':(472,960),'foot.R':(470,1090,.6),'lowerleg01.L':(612,945),'foot.L':(617,1088,.8)}
right={'eyeR':(648,297),'eyeL':(664,299),'nose':(657,305),'chin':(655,324),'earR':(629,310,.15),'pit':(650,340),'upperarm01.R':(597,342),'lowerarm01.R':(590,392),'wrist.R':(662,385,.6),'wrist.L':(705,493),'finger3-1.L':(722,500),'lowerarm01.L':(683,450,.5),'crotch':(657,440),'lowerleg01.R':(641,488),'foot.R':(640,556),'lowerleg01.L':(662,520,.5),'foot.L':(645,602,.5)}
def body_():
    v=shaped(sex='male',age='young',muscle='averagemuscle',more=SH);return v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0]
def fit(verbose=True):return solve(body_(),start,[((57,-41,0,math.log(400),560,800),left),((-39,-41,0,math.log(175),640,430),right)],verbose=verbose,level=(.05,2.,.2),ground=2)
def pose_():
    import pickle;p=os.path.dirname(os.path.abspath(__file__))+'/../../out/nelpose2.pkl'
    if not os.path.exists(p):pickle.dump(fit(False)[:2],open(p,'wb'))
    return pickle.load(open(p,'rb'))
if __name__=='__main__':
    import pickle;q,c,J=fit();pickle.dump((q,c),open('../../out/nelpose2.pkl','wb'));print({k:tuple(np.round(x,2)) if hasattr(x,'__len__') else x for k,x in q.items()});print([a.round(2).tolist() for a in c])
