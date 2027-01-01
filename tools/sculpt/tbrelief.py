"""Carved stone of the Temple Bar memorial: the trophies hung down the pilasters (two patterns) and the portrait medallions with arms above and a drop below. Flat backs; z is out of the wall, y runs up from the foot."""
from clay import *
V=np.array
def panel(w,h,cell):c=Clay((-w/2-.02,-.02,-.05),(w/2+.02,h+.02,.13),cell,.01);c.ell((0,h/2,-.02),(w/2,h/2,.022),.002,box=.002);return c
def leaf(c,p,a,L,w,z=.0):
    a=math.radians(a);d=V([math.sin(a),math.cos(a),0]);p=V([p[0],p[1],z+.004]);c.tube([p,p+d*L*.35+V([0,0,.018]),p+d*L*.75+V([0,0,.020]),p+d*L+V([0,0,.004])],[w*.35,w*.62,w*.45,w*.08],.004,5,flat=.45,axis=(0,0,1));c.score([p+V([0,0,.02]),p+d*L*.5+V([0,0,.03]),p+d*L*.95],.008,.005,.02)
def rod(c,a,b,r,z=.012):c.tube([(a[0],a[1],z),(b[0],b[1],z)],[r,r],.002,2)
def shield(c,x,y,w,h,z=.012):
    c.ell((x,y+h*.12,z),(w*.5,h*.36,.020),.004,box=.006);c.tube([(x,y-h*.05,z),(x,y-h*.48,z)],[w*.46,w*.06],.01,4,flat=.42,axis=(0,0,1))
    for e in(-1,1):c.tube([(x+e*w*.42,y+h*.42,z+.012),(x+e*w*.60,y+h*.56,z+.018),(x+e*w*.66,y+h*.40,z+.014)],[.012,.011,.008],.004,4);c.tube([(x+e*w*.46,y-.02,z+.01),(x+e*w*.60,y-h*.12,z+.012),(x+e*w*.44,y-h*.22,z+.01)],[.009,.010,.006],.004,4)
    c.ell((x,y,z+.018),(w*.22,h*.20,.012),.003)
def helmet(c,x,y,r):
    c.ell((x,y,.03),(r*.8,r,.038),.006);c.tube([(x-r*.9,y-r*.35,.03),(x,y-r*.5,.062),(x+r*.9,y-r*.35,.03)],.009,.003,4);c.tube([(x,y+r*.8,.05),(x+r*.5,y+r*1.5,.045),(x+r*1.2,y+r*1.2,.03),(x+r*1.25,y+r*.3,.02)],[.016,.022,.020,.006],.006,5);c.cut('ell',(x,y-r*.15,.072),(r*.5,r*.14,.014),.002)
def ribbon(c,y,w):
    for e in(-1,1):c.tube([(0,y,.03),(e*w*.35,y+.030,.032),(e*w*.60,y+.008,.026),(e*w*.38,y-.018,.022),(0,y,.026)],.0085,.003,5,flat=.7,axis=(0,0,1));c.tube([(0,y,.026),(e*w*.25,y-.045,.018),(e*w*.50,y-.055,.022),(e*w*.55,y-.095,.012)],[.008,.009,.008,.004],.003,5)
    c.ell((0,y,.036),(.016,.016,.014),.003)
def trophy(k,cell=.0042,tris=2600):
    H=1.86;c=panel(.17,H,cell);y=H-.06;ribbon(c,y,.11);rod(c,(0,y),(0,.05),.006,.008)
    for j in range(3):
        y0=H-.20-j*.60;q=(j+k)%3
        if q==0:    # crossed swords behind a shield
            for e in(-1,1):rod(c,(e*.066,y0+.02),(-e*.066,y0-.30),.0085,.014);rod(c,(e*.078,y0-.018),(e*.036,y0-.006),.007,.02);c.ell((e*.070,y0+.035,.016),(.012,.012,.012),.002)
            shield(c,0,y0-.15,.115,.20,.022);[leaf(c,(e*.01,y0-.27),180-e*28,.11,.030) for e in(-1,1)];leaf(c,(0,y0-.26),180,.13,.034)
        elif q==1:    # a helmet over banners and oak
            for e in(-1,1):rod(c,(e*.03,y0-.25),(e*.070,y0+.05),.0065,.012);c.sheet([[(e*(.030+.048*u+.003*math.sin(v*9)),y0+.03-.17*v,.016+.010*math.sin(u*7+v*3)) for v in np.linspace(0,1,9)] for u in np.linspace(0,1,7)],.010,.003)
            helmet(c,0,y0-.06,.044);[leaf(c,(e*.012,y0-.14),180-e*a,.12,.034) for e in(-1,1) for a in(22,55)];leaf(c,(0,y0-.17),180,.14,.036);c.ell((0,y0-.16,.03),(.020,.020,.016),.003)
        else:    # lyre, scroll and a bunch of fruit
            for e in(-1,1):c.tube([(e*.012,y0-.14,.016),(e*.062,y0-.09,.022),(e*.040,y0-.02,.022),(e*.066,y0+.03,.016)],[.010,.013,.010,.007],.003,6)
            rod(c,(-.05,y0-.015),(.05,y0-.015),.007,.022);[rod(c,(x,y0-.015),(x*.5,y0-.13),.0035,.018) for x in(-.022,0,.022)]
            g=np.random.default_rng(7+k)
            for i in range(26):t=i/26;r=.046*(1-t*.75);a=i*2.4;c.ell((math.cos(a)*r*.9,y0-.19-.16*t,.014+.022*(1-abs(math.cos(a)))),(.016,.016,.016),.002)
            [leaf(c,(e*.02,y0-.16),180-e*62,.085,.036) for e in(-1,1)]
        ribbon(c,y0-.385,.085) if j<2 else None
    c.crisp(.8,.01,.004);return c.mesh(tris,.05)
def portrait(cell=.0048,tris=3600):
    H=1.9;c=panel(.34,H,cell);cy=1.06
    R=lambda a,r:(r*.86*math.sin(a),cy+r*math.cos(a),.018)
    c.cut('ell',(0,cy,.02),(.125,.145,.018),.003);A=np.linspace(0,6.2832,49);c.tube([R(a,.168) for a in A],.013,.002,2);c.tube([R(a,.143) for a in A],.006,.002,2)
    for i in range(30):    # laurel round the frame
        a=i*6.2832/30;p=R(a,.193);c.tube([p,(p[0]+.030*math.sin(a+1.1),p[1]+.030*math.cos(a+1.1),.026)],[.013,.004],.003,2,flat=.6,axis=(0,0,1))
    # head and shoulders, three-quarter relief
    c.ell((0,cy+.030,.030),(.043,.056,.046),.008);c.ell((.004,cy+.004,.038),(.032,.036,.038),.01);c.ell((-.004,cy+.060,.022),(.049,.038,.044),.005);c.tube([(0,cy-.03,.025),(0,cy-.06,.020)],[.030,.036],.012,2);c.tube([(-.088,cy-.118,.008),(-.045,cy-.080,.024),(0,cy-.078,.030),(.045,cy-.080,.024),(.088,cy-.118,.008)],[.020,.030,.034,.030,.020],.015,4);c.ell((0,cy-.11,.02),(.075,.035,.030),.01)
    c.tube([(0,cy+.040,.070),(.002,cy+.020,.083)],[.007,.010],.005,2);[c.ell((e*.018,cy+.040,.070),(.009,.006,.006),.003,sub=True) for e in(-1,1)];[c.tube([(e*.008,cy+.049,.073),(e*.030,cy+.047,.062)],[.005,.004],.004,2) for e in(-1,1)];c.ell((.001,cy+.004,.073),(.013,.0045,.008),.003);c.tube([(0,cy+.0,.066),(0,cy-.025,.060)],[.026,.018],.01,2)
    shield(c,0,1.56,.17,.25,.016);c.tube([(-.05,1.70,.03),(0,1.735,.04),(.05,1.70,.03)],[.018,.026,.018],.01,4);[c.ell((x,1.755+.012*(x==0),.036),(.011,.018,.012),.003) for x in(-.045,-.022,0,.022,.045)]
    [leaf(c,(e*.02,1.42),180-e*a,.13,.034) for e in(-1,1) for a in(35,70)];[leaf(c,(e*.09,1.60),e*a,.12,.034) for e in(-1,1) for a in(20,-15)]
    ribbon(c,.80,.14);rod(c,(0,.80),(0,.1),.006,.008)
    for j in range(5):
        y=.70-j*.135;s=1-.12*j;[leaf(c,(e*.012,y),180-e*a,.125*s,.040*s) for e in(-1,1) for a in(30,68)];c.ell((0,y-.01,.026),(.021*s,.024*s,.018),.003)
    leaf(c,(0,.12),180,.11,.034);c.crisp(.8,.01,.004);return c.mesh(tris,.05)
if __name__=='__main__':save('tbtroph0',trophy(0),sys.argv[1],.010);save('tbtroph1',trophy(1),sys.argv[1],.010);save('tbport',portrait(),sys.argv[1],.012)
