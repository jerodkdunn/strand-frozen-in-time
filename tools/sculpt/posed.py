from fig import *
from body import *
import pickle
q,_=pickle.load(open('/tmp/s/sc/nelpose.pkl','rb'))
c=Clay((-.75,-.08,-.5),(.8,2.05,.7),.0072,.02);person(c,{},sub=1);save('rest',c.mesh(12000,.12),sys.argv[1],.01)
c=Clay((-.75,-.08,-.5),(.8,2.05,.7),.0072,.02);j,*_=person(c,q,sub=1);print({k:j[k].round(2).tolist() for k in('head','upperarm01.L','wrist.L','foot.L','foot.R','toe1-1.R')});save('posed',c.mesh(12000,.12),sys.argv[1],.01)
