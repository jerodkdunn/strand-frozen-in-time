from fitpose import *
SH={'measure-shoulder-dist-decr':.7}
v=shaped(sex='male',age='young',muscle='averagemuscle',more=SH);v=v-[0,v[base()[1]].reshape(-1,3)[:,1].min(),0]
start={'spine':(0,2,0),'neck':(-8,0,0),'head':(-22,0,0),'arm.R':(-.35,-.93,-.05),'fore.R':(.75,.05,.62),'arm.L':(.35,-.93,.05),'fore.L':(.3,-.85,.42),'thigh.R':(-.10,-.94,.33),'shin.R':(-.05,-.98,.15),'thigh.L':(.05,-.97,-.06),'shin.L':(.04,-.94,-.30),'curl.L':50,'curl.R':10}
front={'eyeR':(868,405),'eyeL':(968,425),'nose':(908,462),'chin':(925,560),'earR':(745,480,.5),'pit':(905,680),'upperarm01.R':(585,690),'lowerarm01.R':(525,985),'wrist.R':(985,945,.7),'upperarm01.L':(1075,880,.5),'lowerarm01.L':(1170,1235,.7),'wrist.L':(1320,1535),'finger3-1.L':(1450,1545,.7),'crotch':(950,1330),'lowerleg01.R':(830,1600),'foot.R':(870,2045)}
back={'nape':(490,925),'upperarm01.L':(375,975),'lowerarm01.L':(345,1190),'wrist.L':(285,1385),'finger3-1.L':(215,1420,.7),'upperarm01.R':(755-90,1050,.8),'lowerarm01.R':(690,1275),'eyeL':(420,860,.3)}
def fit(verbose=True):return solve(v,start,[((-32,-37,0,math.log(1450),900,2100),front),((158,-34,0,math.log(760),500,2000),back)],verbose=verbose,level=(.06,.3,.2),ground=4)
if __name__=='__main__':
    import pickle;q,c,J=fit();pickle.dump((q,c),open('/tmp/s/sc/nelpose.pkl','wb'));print({k:tuple(np.round(x,2)) if hasattr(x,'__len__') else x for k,x in q.items()});print([a.round(2).tolist() for a in c])
def pose_():
    import pickle,os
    if not os.path.exists('/tmp/s/sc/nelpose.pkl'):pickle.dump(fit(False)[:2],open('/tmp/s/sc/nelpose.pkl','wb'))
    return pickle.load(open('/tmp/s/sc/nelpose.pkl','rb'))
