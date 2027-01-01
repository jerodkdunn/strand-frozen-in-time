"""a head from the front, three-quarter and side, in its own frame"""
from headkit import *
def cams(d=1.6,y=1.63):
    o=[]
    for a in(0,40,90):r=np.radians(a);o.append(np.array([d*np.sin(r),y+.05,.05+d*np.cos(r),-r,-.03,0,np.log(3.6)]))
    return o
def show(h,F=None,z=1.,y=1.63,w=.40,hh=.34):
    I=[];im=np.zeros((1000,1000,3),np.uint8)
    for q in cams(y=y):p=PS(h.c,q,(1000,1000),im);hw=w/2*3600/1.6*z*.5/z;I.append(p.look(500-hw,500-hh*1125,500+hw,500+hh*1125,z,F=F,panes=2)[:,int(2*hw*z):])
    return np.hstack(I)
def close(h,z=3.2):
    """eyes and mouth, large"""
    q=cams()[0];p=PS(h.c,q,(1000,1000),np.zeros((1000,1000,3),np.uint8));r=cams()[1];p2=PS(h.c,r,(1000,1000),p.im);c=p.px(np.array([0,1.605,.14]))[0];d=p2.px(np.array([0,1.605,.12]))[0];return np.hstack([p.look(c[0]-130,c[1]-145,c[0]+130,c[1]+125,z,panes=2)[:,int(260*z):],p2.look(d[0]-130,d[1]-145,d[0]+130,d[1]+125,z,panes=2)[:,int(260*z):]])
if __name__=='__main__':
    h=Head('../fit/'+sys.argv[1],.0016,low=1.50);h.c.crisp(.6,.006,.002);a=close(h,2.2);b=show(h);cv2.imwrite('../../out/hl.jpg',np.vstack([a,cv2.resize(b,(a.shape[1],int(b.shape[0]*a.shape[1]/b.shape[1])))]))
