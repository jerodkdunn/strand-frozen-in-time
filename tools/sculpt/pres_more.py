"""Further photographs of the three, each matched to points already fixed by the first ones: (camera, landmarks of the head)."""
import os
from pres_head import *
def rayhit(name,cam,uv):
    """where the lines of sight through uv meet the last light mesh"""
    z=np.load(W+f'/mesh/b_pres_{name}.npz');v=z[f'pres_{name}_v'];f=z[f'pres_{name}_f'];C,d=cam.ray(np.asarray(uv,float));a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]];O=[]
    for r in d:
        p=np.cross(r,c-a);det=((b-a)*p).sum(1);det=np.where(np.abs(det)<1e-12,1e-12,det);t=C-a;u=(t*p).sum(1)/det;q=np.cross(t,b-a);w=(q@r)/det;s=((c-a)*q).sum(1)/det;k=(u>=-1e-6)&(w>=-1e-6)&(u+w<=1+1e-6)&(s>0);O.append(C+r*s[k].min() if k.any() else np.full(3,np.nan))
    return np.array(O)
SOLVED={"r2": [10.5994, 6.2709, -0.0933, 6681.8097, 0.913, 8.3175, 0.4708], "f2": [-3.1356, 4.9569, -1.9311, 8217.2638, -0.7731, 30.611, -1.6193], "i1": [45.7731, 2.6517, -0.326, 9082.1919, 0.1408, 37.6108, 0.224]}   # what match() gave; kept fixed so that the figure is never fitted to itself. REFIT=1 solves again
def match(tag,cam0,name,cam,pairs,prior,free=(0,1,2,3,4,5,6),sz=.015,fix=(),square=False):
    """pairs: [(pixel in the first photograph, pixel here[, depth z if the line of sight meets an edge])]; each depth may move a little (sz)"""
    if tag in SOLVED and not os.environ.get('REFIT'):cam0.p=np.array(SOLVED[tag]);return cam0
    Q=rayhit(name,cam,[p[0] for p in pairs]);z0=np.array([p[2] if len(p)>2 else q[2] for p,q in zip(pairs,Q)]);k=np.flatnonzero(~np.isnan(z0));A1=np.array([p[0] for p in pairs],float)[k];uv=np.array([p[1] for p in pairs],float)[k];z0=z0[k];free=list(free);p0=cam0.p.copy();sc=np.array([5,1,.3,500,3,3,1.])[free]
    def split(x):p=p0.copy();p[free]=p0[free]+x[:len(free)]*sc;return p,z0+x[len(free):-1]*sz
    def r(x):
        p,z=split(x);P=np.array([cam.on(a,q) for a,q in zip(A1,z)]);fx=((cam0.px(np.array([a for a,_ in fix])+V(0,0,x[-1]*.08),p)-np.array([b for _,b in fix]))/3).ravel() if len(fix) else [];return np.r_[fx,x[-1],p[6]/(.25 if square else .7),[(p[0]+p[4])/.5] if square else [],((cam0.px(P,p)-uv)/6).ravel(),(z-z0)/sz,[(p[a]-v)/g for a,(v,g) in prior.items()]]
    o=least_squares(r,np.zeros(len(free)+len(k)+1),loss='soft_l1',f_scale=2.);p,z=split(o.x);cam0.p=p;P=np.array([cam.on(a,q) for a,q in zip(A1,z)]);e=np.linalg.norm(cam0.px(P)-uv,axis=1);print(tag,p.round(2),'miss px',dict(zip(k.tolist(),e.round(1).tolist())),'base front moved',round(o.x[-1]*.08,3),'mm moved in depth',((z-z0)*1e3).round().tolist());return cam0
def sheet(b1,z1,b2,z2,x0,L):
    """marks read off two enlarged crops side by side"""
    return [((b1[0]+u/z1,b1[1]+v/z1),(b2[0]+(p-x0)/z2,b2[1]+q/z2),*d) for (u,v),(p,q),*d in L]
def reagan2(A):
    c=Cam('r2',(1920,2560),4,7,-.1,3500,0,8,0);c=match('r2',c,'reagan',A,sheet((400,743),.6551,(563,0),.5819,593,[((294,533),(875,513)),((285,616),(869,590)),((189,348),(781,334)),((408,416),(982,391)),((370,414),(950,389)),((301,142),(893,125),.03),((447,354),(1018,330),-.02),((185,1322),(768,1256)),((380,1322),(950,1252)),((420,812),(1005,764))]),{0:(4,8),1:(7,1.5),2:(-.1,.04),3:(3500,1500)})
    q=lambda x,y:(940+(x-1040)/4,200+y/4)
    return c,{k:q(*p) for k,p in {'glab':(1508,395),'nasion':(1500,475),'tip':(1447,650),'subn':(1475,715),'ala.R':(1420,672),'lipu':(1475,790),'mouth':(1480,812),'corner.R':(1330,828),'corner.L':(1640,835),'lipl':(1480,885),'crease':(1470,912),'chinb':(1450,1005),'eyei.R':(1440,525),'eyeo.R':(1285,515),'eyet.R':(1340,490),'eyeb.R':(1340,538),'eyei.L':(1590,550),'eyeo.L':(1690,540),'browi.R':(1480,445),'browm.R':(1380,435),'browo.R':(1285,448),'browi.L':(1560,440),'browm.L':(1650,440),'browo.L':(1725,458),'eart.R':(1125,615),'earl.R':(1172,830),'eart.L':(1925,620),'earl.L':(1800,895)}.items()}
def fdr2(A):
    c=Cam('f2',(1920,2891),-4,5.5,-1.63,5000,0,22,0);c=match('f2',c,'fdr',A,sheet((1202,85),1.0417,(189,168),.5218,574,[((301,531),(915,477)),((345,596),(971,534)),((420,548),(1057,508)),((421,609),(1063,572)),((209,322),(803,291),.085),((137,1272),(709,1263),.27),((343,507),(965,444)),((312,993),(942,933),.20),((333,136),(943,135),.03),((463,793),(1117,790),.08),((437,440),(1088,378))]),{0:(-4,8),1:(5.5,1.5),2:(-1.63,.12),3:(5000,2000)},sz=.03,square=True,fix=[((A.on((1506,1330),.35)[0]-.395,-.004,.40),(274,2597)),((A.on((1506,1330),.35)[0]+.395,-.004,.40),(1577,2597))])
    q=lambda x,y:(755+x/6.314,420+y/6.314)
    return c,{k:q(*p) for k,p in {'glab':(910,440),'nasion':(905,560),'tip':(915,832),'subn':(885,1060),'ala.R':(750,1010),'ala.L':(1070,1010),'lipu':(880,1172),'mouth':(885,1212),'corner.R':(590,1300),'corner.L':(1205,1330),'lipl':(890,1330),'crease':(895,1372),'eyei.R':(745,735),'eyeo.R':(450,810),'eyet.R':(610,640),'eyeb.R':(600,775),'eyei.L':(1040,740),'eyeo.L':(1330,840),'eyet.L':(1150,645),'eyeb.L':(1180,800),'browi.R':(850,490),'browm.R':(700,470),'browo.R':(490,540),'browi.L':(950,500),'browm.L':(1100,485),'browo.L':(1340,590),'eart.R':(85,1170),'earl.R':(165,1690),'eart.L':(1670,1130),'earl.L':(1580,1745)}.items()}
def ike2(A):
    c=Cam('i1',(1920,1294),25,5,-.6,4500,0,20,0);c=match('i1',c,'ike',A,sheet((936,1080),5.2486,(479,621),.8127,956,[((95,125),(1048,398)),((331,331),(1119,458)),((824,346),(1713,277)),((819,430),(1701,349)),((725,452),(1507,391)),((557,362),(1331,385)),((551,309),(1338,340)),((861,174),(1815,93)),((388,95),(1302,218))]),{0:(25,12),1:(5,2),2:(-.6,.4),3:(4500,2000)})
    return c,{'tip':(852,468),'subn':(868,512),'ala.L':(935,492),'ala.R':(826,505),'mouth':(888,552),'corner.L':(970,568),'corner.R':(818,602),'lipu':(888,540),'lipl':(892,582),'crease':(888,608),'eyei.L':(955,422),'eyeo.L':(1052,430),'eyet.L':(1002,393),'eyeb.L':(1000,437),'browi.L':(925,385),'browm.L':(990,357),'browo.L':(1052,372),'eart.L':(1190,505),'earl.L':(1166,642)}
def shape(H,cam,d):
    """the head keeps the pose the first photographs gave it; this camera is turned to it, so the further view only speaks about form"""
    import copy;c=copy.copy(cam);c.p=cam.p.copy();n=list(d);P=np.array([H.put(H.lm(k)) for k in n]);uv=np.array([d[k] for k in n],float)
    e=c.fit(P,uv,{0:(c.p[0],12),1:(c.p[1],.4),2:(c.p[2],.5),3:(c.p[3],400),6:(c.p[6],3)});print('turned to the head',c.p.round(2),'miss px',dict(zip(n,e.round(0).astype(int).tolist())));return c,d
def views(tag,A):
    c=dict(r=reagan2,f=fdr2,i=ike2)[tag](A)[0]
    return {'r':[('d',c,(660,160,1380,2260),.6,1.7,False),('e',c,(930,180,1190,540),3.4,1.7,True)],'f':[('d',c,(220,400,1620,2760),.55,1.7,False),('e',c,(740,410,1040,780),3.,1.5,True)],'i':[('d',c,(440,40,1920,1294),.75,2.1,True)]}[tag]
if __name__=='__main__':
    import pres_reagan,pres_fdr,pres_ike
    for n,f,A in(('r',reagan2,pres_reagan.A),('f',fdr2,pres_fdr.A),('i',ike2,pres_ike.A)):f(A)
