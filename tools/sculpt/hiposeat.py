"""The seated terracotta figure on the piers of the gable of the London Hippodrome: a youth on a low block with a cloth over his knees, leaning back on one hand.
Seat block foot at y 0, facing +z. python hiposeat.py <outdir>"""
from hippochariot import *
def seated():
    c=Clay((-.50,-.01,-.42),(.50,1.42,.62),.0072,.02)
    P={'root':(0,4,0),'move':(0,-.44,0),'thigh.R':(-.16,-.10,1),'shin.R':(-.02,-1,-.22),'foot.R':(-.12,-.35,1),'thigh.L':(.20,.06,1),'shin.L':(.10,-1,.26),'foot.L':(.16,-.20,1),'spine':(6,10,-5),'neck':(-8,2,0),'head':(-16,4,4),
       'arm.R':(-.34,-.86,.30),'fore.R':(.28,-.42,.86),'hand.R':(.2,-.35,.9,0),'arm.L':(.46,-.88,-.22),'fore.L':(.06,-1,.06),'hand.L':(.1,-.55,.5,0),'curl.L':(10,14,18,18,18),'curl.R':(14,22,26,26,24)}
    m=Man(c,P,scale=.90,at=(0,-.05,0),age='young',muscle='maxmuscle');J=m.j;c.F=np.minimum(c.F,m.body);print({k:J[k].round(2) for k in('wrist.L','wrist.R','foot.L','foot.R','head','upperleg01.L','lowerleg01.L','lowerleg01.R')})
    hip=(J['upperleg01.L']+J['upperleg01.R'])/2;kl,kr=J['lowerleg01.L'],J['lowerleg01.R'];al,ar=J['foot.L'],J['foot.R']
    # one cloth drawn over both knees, hanging at the sides and dropped to the feet
    nu,nv=91,60;S=np.zeros((nu,nv,3));
    for i in range(nu):
        u=i/(nu-1)*2-1;w=(u+1)/2
        v=np.clip(u*1.45,-1,1);w=(v+1)/2;z=np.sign(u)*max(0,abs(u)-.69)/.31;dr=V(z*.045,-.30*abs(z),0)
        K_=kr*(1-w)+kl*w+V(v*.075,.070-.040*(1-v*v),.045)+dr*.9;H_=hip+V(v*.19,.135-.05*v*v,.08)+dr*.8;A_=ar*(1-w)+al*w+V(v*.10+z*.05,-.0,.055+.03*(1-v*v)-.10*abs(z));A_[1]=.045
        for j in range(nv):
            q=j/(nv-1);t=q/.42 if q<.42 else 1;a_=abs(z)
            if q<.42:p=H_*(1-t)+K_*t+V(0,-.03*math.sin(math.pi*t)*(1-abs(v)),0);r=.006+.016*a_
            else:s=(q-.42)/.58;p=K_*(1-s)+A_*s+V(0,0,.05*math.sin(math.pi*min(1,s*1.6))*(1-s)*(1-a_));r=.020*min(1,s*2.5)+.006
            f=math.sin(u*19+.9*q*3)+.45*math.sin(u*33-2*q);S[i,j]=p+V(.25*r*math.cos(u*19)+a_*np.sign(u)*r*f,(.6 if q<.42 else 0)*r*f*(1-a_),(0 if q<.42 else 1)*r*f*(1-a_))
    c.sheet(S,.009,.004)
    # cloak round the shoulders
    nu,nv=61,40;S=np.zeros((nu,nv,3))
    for i in range(nu):
        u=i/(nu-1)*2-1;s0=m.trunk([[u*.17,1.41-.03*u*u,-.080+.08*u*u]])[0]
        for j in range(nv):q=j/(nv-1);k=.004+.022*q;S[i,j]=s0*(1-q)+V(u*.30,.13,-.28+.06*u*u)*q+V(.3*k*math.cos(u*11),0,k*(math.sin(u*11+1.5*q)+.4*math.sin(u*21)))
    c.sheet(S,.009,.004)
    # hair parted and knotted, a low diadem
    hd=m.at('head',(0,1.668,.006));up=unit(m.at('head',(0,1.80,-.02))-hd);f=m.at('head',(0,1.655,.12))-hd;f=unit(f-up*(f@up));x=np.cross(up,f);g=np.random.default_rng(5)
    for i in range(190):
        z=g.uniform(-.55,1);a=g.uniform(0,6.283);r=math.sqrt(max(0,1-z*z));d=x*math.sin(a)*r+f*math.cos(a)*r+up*z;cf=d@f
        if cf>.30 and z<.42 or cf>-.15 and z<-.1:continue
        o=hd+up*.004+x*(d@x)*.066+f*(d@f)*.080+up*z*.082;w=-f*.8+up*-.35+x*g.uniform(-.5,.5);w-=d*(w@d);w/=np.linalg.norm(w)+1e-6;s=np.cross(d,w);L=g.uniform(.030,.050);c.tube([o+w*L*t+d*(.006+.012*math.sin(t*3.1))+s*.010*math.sin(t*4+i) for t in np.linspace(0,1,5)],[.006,.0105,.010,.007,.002],.002,3)
    c.ell((0,.145,-.02),(.27,.145,.30),.006,box=.012);c.ell((0,.022,.12),(.31,.022,.44),.003,box=.008);c.crisp(.8,.014,.005);c.floor(0.);return c,m.at('head',(0,1.66,.07))
if __name__=='__main__':
    c,h=seated();m=c.mesh(13000,.3,focus=[(tuple(map(float,h)),.15,1.5)]);save('hiposeat',m,sys.argv[1] if len(sys.argv)>1 else '../../mesh',.02);print(len(m['f']))
