"""One of the eight gilded maidens that carry the dome of St Marylebone church: a high-girt gown, one knee forward, one arm bent up over the head to the cornice, the other hand drawing the cloth at the hip.
Cut for a distance: one figure is shared by all eight. Model size 1.62 m to the crown with the feet at y=0."""
from vicmem import *
def maid(cell=.0085,tris=3200):
    c=Clay((-.50,-.08,-.40),(.56,2.02,.46),cell,.02)
    P={'root':(0,0,-5),'spine':(2,0,7),'neck':(0,0,-4),'head':(8,10,4),'arm.R':(-.74,.66,.10),'fore.R':(.84,.52,.10),'hand.R':(.8,.5,.1,0),'arm.L':(.50,-.84,-.16),'fore.L':(-.52,-.70,.46),'hand.L':(-.5,-.8,.3,0),
       'thigh.L':(.10,-1,.46),'shin.L':(.04,-1,-.34),'foot.L':(.25,-.45,1),'thigh.R':(-.05,-1,.0),'shin.R':(-.02,-1,-.03),'foot.R':(-.22,-.35,1),'curl.L':(25,45,55,60,60),'curl.R':(15,25,30,35,35)}
    m=Man(c,P,sex='female',age='young',muscle='averagemuscle');J=m.j;H=lambda *p:m.at('head',p);body=m.body.astype(np.float32).copy()
    c.F=np.full_like(c.F,1e3);gown(c,m,.03,1.12,.008,.045,(.004,.022),8,5,(0,-.02),cling=([0,40,80,180,280,320,360],[.35,.45,1,1.2,1,.8,.5]),top=1.31,t=.012,wave=.018);calm(c,.8);skirt=c.copy()
    def skin(a,y):
        o=m.trunk([[0,.9,.02]])[0];d=V(math.sin(a),0,math.cos(a));R=np.arange(.44,.04,-c.c*.7);v=c.at(skirt,V(o[0],y,o[2])+d*R[:,None]);i=np.argmax(v<0);return V(o[0],y,o[2])+d*(R[i] if v[i]<0 else .12)
    for i in range(15):a=-3.0+.42*i;c.score([skin(a+.25*(u-.3)*(-1 if a<.2 else 1)*.4,1.05-.98*u) for u in np.linspace(0,1,9)],.024,.024,.010,4)
    # a short overfold to the hips, cut in a zigzag
    sk=c.copy();c.F=np.full_like(c.F,1e3);gown(c,m,.90,1.14,.014,.012,(.005,.014),11,9,top=1.325,t=.012,wave=.0,blouse=0.,out=lambda a,q:.016*np.sin(np.radians(a)*11)*np.clip(q-.2,0,1));calm(c,.6);over=c.copy()
    c.F=np.minimum(np.minimum(sk,over),body)
    # cloth drawn up under the left hand, hair in a knot, and the pad that carries the stone
    p=J['finger3-1.L'];c.tube([p+V(0,.03,.02),p+V(.02,-.25,.03),p+V(.03,-.60,-.02)],[.02,.05,.065],.02,5,gn=5,gd=.3)
    face(c,m,1.);coif(c,m,puff=.012);c.crisp(1.2,.016,.010)
    c.ell((0,-.005,.02),(.23,.035,.20),.006,box=.01);c.floor(-.03);return c.mesh(tris,.16)
if __name__=='__main__':save('maryangel',maid(),os.path.dirname(os.path.abspath(__file__))+'/../../mesh')
