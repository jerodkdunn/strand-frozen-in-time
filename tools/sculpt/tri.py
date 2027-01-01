"""where a thing is in the figure's own space, from the pixels it has in two or more of the solved photographs"""
from erospose import *
Q=json.load(open('eros_pose.json'));CM={int(k):np.array(a) for k,a in Q['cams'].items()}
PL=dict(h=252.186,k=1.221,z=28.341,x=-824.22,y=10.57)   # the statue's place in the map, from photographs 58 and 63 (py/place.py)
WC=json.load(open('../../cams.json'));SZ={58:(1280,851),63:(1280,944)};sys.path.insert(0,os.path.abspath('../../py'))
from ba import BA
_b=BA();_J0=pose(body(),{k:tuple(a) for k,a in Q['pose'].items()},only=marks(body()))
FT=_J0['toe2-1.L']
def world(X):h=np.radians(PL['h']);c,s=np.cos(h),np.sin(h);X=(np.atleast_2d(X)-FT)*PL['k'];return np.stack([PL['x']-c*X[:,0]+s*X[:,2],PL['y']+s*X[:,0]+c*X[:,2],PL['z']+X[:,1]],1)
def wcam(n,X):c=WC[str(n)];sz=SZ[n];return _b.proj(False,sz,np.array([*c['p'],c['yaw'],c['pitch'],c['roll'],np.log(max(sz)/2/np.tan(np.radians(c['fov']/2))),c['shift']]),world(X))
def px(k,p):return wcam(k,p)[0] if k in SZ else cam(CM[k],np.asarray(p,float)[None],VIEWS[k][0],C0)[0]
def sc(k):return 44. if k==58 else 50. if k==63 else math.exp(CM[k][3])
def tri(m,g=(0,1.3,0)):
    f=lambda p:np.concatenate([(px(k,p)-np.array(q))/sc(k)*(.6 if k in SZ else 1)*100 for k,q in m.items()]);r=least_squares(f,g,loss='soft_l1',f_scale=3);return r.x,f(r.x)
def see(p,ns=(59,60,61,62,64)):return {k:cam(CM[k],np.atleast_2d(np.asarray(p,float)),VIEWS[k][0],C0).round(0).astype(int).tolist() for k in ns}
if __name__=='__main__':
    T={'Rtip':{60:(355,78),61:(445,177),64:(335,69),62:(390,260),58:(900,20)},'Rwrist':{60:(520,340),61:(580,390),64:(400,200),62:(440,345),58:(929,40)},'Ltip':{60:(1195,555),61:(1127,607),64:(751,393),62:(631,445),58:(993,30),59:(645,77)},'Larc':{60:(920,432),61:(905,503),64:(610,317),62:(547,402)},'Llow':{60:(605,940),61:(655,875),63:(500,167)},'bowT':{59:(445,203),60:(852,415),61:(866,532),64:(613,364),62:(549,432)},'bowB':{59:(472,516),60:(663,972),61:(737,990),64:(529,657),62:(489,597)},'grip':{59:(437,340),60:(805,675),61:(843,752),64:(594,512),62:(529,517)},'hornT':{60:(830,540),61:(856,642),64:(607,435),62:(537,498)},'hornB':{60:(752,745),61:(800,815),64:(568,560),62:(522,539)},
     'curl':{60:(222,752),61:(362,742),64:(262,473),62:(355,474)},'R2':{60:(290,140),61:(393,232),64:(302,125),62:(375,277),58:(898,34)},'R3':{60:(253,235),61:(368,322),64:(283,190),62:(362,306),58:(901,50)},'R4':{60:(262,350),61:(375,415),64:(292,268),62:(362,345),58:(906,67)}}
    for k,m in T.items():
        p,e=tri(m);print(k,p.round(3).tolist(),'miss cm',np.abs(e).round(1).tolist(),'in59',see(p,(59,))[59],'in63',px(63,p).round(0),'58',px(58,p).round(0))
    J=pose(body(),{k:tuple(a) for k,a in Q['pose'].items()},only=marks(body()))
    for k in('nose','crown','chin','nape','pit','navel','crotch',S+'L',S+'R',E_+'L',E_+'R',W+'L',W+'R',H+'L',H+'R',K+'L',K+'R',A+'L',A+'R',T_ if 0 else 'toe2-1.L','toe2-1.R'):print(k,J[k].round(3).tolist())
