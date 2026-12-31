"""Baily's Nelson, posed to the photographs (nelpose.py): bicorne athwart, empty right sleeve pinned to the coat, left hand on the sword, a great knotted cable behind."""
from dress import *
import pickle,nelpose
def nelson(cell=.0046,tris=16000,stages=None):
    q,_=nelpose.pose_();q=dict(q);q['curl.L']=(25,38,52,60,64);q['hand.L']=(.42,-.62,.66,-35);q.update({'foot.R':(-.20,-.30,1.),'foot.L':(.45,-.28,.9)});c=Clay((-.62,-.03,-.62),(.62,2.06,.62),cell,.03)
    m=Man(c,q,more={**nelpose.SH,'head-age-incr':.35,'cheek-bones-incr':.6,'cheek-volume-decr':.7,'nose-hump-incr':.4,'chin-prominent-incr':.3,'neck-scale-horiz-incr':.4,'mouth-angles-down':.8} if 0 else {'head-age-incr':.35,'cheek-bones-incr':.6,'cheek-volume-decr':.7,'chin-prominent-incr':.3})
    J=m.j;fl=min(J['foot.L'][1],J['foot.R'][1]);wr=J['wrist.R'];el=J['lowerarm01.R'];m.drop([7],wr,.26);sd=wr-el;sd/=np.linalg.norm(sd)
    dressed(m,gap=((.004,1.09),(.045,1.01),(.105,.93),(.16,.80)))
    c.tube([el+sd*.12,seg(el,wr,.72)],[.048,.044],.006,3,flat=.80,axis=(0,.2,1))       # the empty sleeve, flat at its end
    up=V(0,1,0)-sd*sd[1];up/=np.linalg.norm(up);c.sheet([[seg(el,wr,.55)+sd*(.155*i/9)+up*(j/6-.5)*(.078+.018*i/9) for j in range(7)] for i in range(10)],.0165,.006)
    P=skirts(m,edge=.10,gap=.62,hem=.44,flare=.26,nf=6,amp=.011,seed=4,back=.05)
    legs=[(J['lowerleg01.'+s]+V(0,.02,.03),.08,(1 if s=='R' else -1,.35,.2),.0034) for s in'LR']+[(m.at('root',(0,.90,.10)),.12,(1,-.25,0),.0034)]+[(seg(J['upperleg01.'+s],J['lowerleg01.'+s],.35)+V(0,0,.07),.10,(.5 if s=='R' else -.5,-1,0),.0018) for s in'LR']
    c.folds(sleeve_folds(m,'L',.0048)+sleeve_folds(m,'R',.0048)+legs+[(m.trunk([[g*.13,1.10,.05]])[0],.08,(g*1.,-.5,.2),.0030) for g in(-1,1)]+[(m.trunk([[g*.15,1.36,.07]])[0],.07,(g*.5,-1,0),.0028) for g in(-1,1)],.017)
    c.crisp(1.2,.014,.005)
    # breeches: knee band, buckle and buttons; waistcoat points
    for s in'LR':
        k=J['lowerleg01.'+s];d=J['foot.'+s]-k;d/=np.linalg.norm(d);[ring(c,k+d*(.045+.016*i),d,.0585-.001*i,.0052,.002) for i in range(3)];o=V(-1 if s=='R' else 1,0,.2);c.studs([k+d*(.0-.022*i)+o*.055 for i in range(4)],.0075)
        f=J['toe1-1.'+s];t=f-J['foot.'+s];t/=np.linalg.norm(t);q0=seg(J['foot.'+s],f,.55)+V(0,.030,0);c.score([q0+V(-.04,0,0),q0+V(0,.01,.01),q0+V(.04,0,0)],.010,.004,.002,7,False,True)
    m.line([(-.10,1.005,.16),(-.03,.985,.17),(0,.955,.17),(.03,.985,.17),(.10,1.005,.16)],.012,.006);m.line([(0,1.30,.17),(0,1.12,.17),(0,.97,.17)],.008,.004,ridge=False)
    # coat: lapels turned back, double lace, buttons, pocket flap with three points
    m.line([(.012,1.43,.12),(.030,1.30,.17),(.034,1.20,.17),(.075,1.07,.17),(.118,.98,.16)],.010,.0055,True)
    m.line([(.030,1.44,.12),(.120,1.385,.14),(.122,1.26,.16),(.085,1.12,.17),(.075,1.07,.17)],.013,.0060,True);m.line([(.044,1.425,.12),(.105,1.375,.14),(.107,1.26,.16),(.075,1.13,.17)],.006,.003,True)
    buttons(m,[(.092-.0052*i*i*.12,1.375-.040*i,.16) for i in range(7)],.0105)
    for g in(-1,1):
        L=[m.trunk([[g*x,.975,z]])[0]-V(0,y,0) for x,y,z in((.135,.0,.13),(.20,.012,.05),(.225,.0,-.03))];c.score(L,.012,.006,.002,7,False,True);c.score([p-V(0,.045,0) for p in L],.010,.006,.002,7,False,True);c.studs([p-V(0,.062,0) for p in L],.010)
    m.line([(0,1.42,-.12),(0,1.25,-.12),(0,1.04,-.12)],.007,.004,ridge=False);m.line([(.045,1.42,-.12),(.105,1.27,-.12),(.055,1.04,-.12)],.007,.0035,True,ridge=False);buttons(m,[(.052,1.035,-.13)],.012)
    collar(m);[epaulette(m,s) for s in'LR'];cuff(m,'L',3)
    for f in(.075,.150):c.score([seg(el,wr,.55)+sd*f+up*y+V(0,0,.05)+0*sd for y in(-.05,-.02,.02,.05)],.006,.0035,.0015,6,False,True)
    # three round clasps down the cuff, the ribbon of the Bath across the breast, stars and medals
    for i in range(3):p=c.skin([seg(el,wr,.55)+sd*.128+up*(.026-.026*i)+V(0,0,.04)])[0];c.ell(p,(.010,.010,.006),.002);c.tube([p-sd*.010,p-sd*.045],.0042,.001,2)
    for k_ in(-.017,0,.017):m.line([(-.135,1.435,.12),(-.070+k_,1.33+k_*.6,.17),(.005+k_,1.20+k_*.6,.18),(.075+k_,1.08+k_*.4,.17),(.135+k_,.99,.13)],.013,.0052,k=.0015)
    def star(p,r):
        o=V(0,0,1);n=c.grad(c.F,p,.01);a=np.cross(n,[0,1,0]);a/=np.linalg.norm(a);b=np.cross(a,n);c.ell(p+n*.004,(r*.45,)*3,.002)
        for i in range(8):t=i*math.pi/4;e=a*math.cos(t)+b*math.sin(t);c.tube([p+n*.003,p+n*.003+e*r],[r*.24,r*.05],.001,2)
    for x,y,r in((.100,1.315,.034),(.140,1.262,.030),(.085,1.235,.030),(.125,1.195,.028)):star(c.skin(m.trunk([[x,y,.17]]))[0],r)
    pe=c.skin(m.trunk([[.012,1.335,.18]]))[0];ring(c,pe,c.grad(c.F,pe,.01),.021,.0045,.001);c.ell(pe,(.014,.017,.008),.002);m.line([(-.03,1.44,.12),(.010,1.36,.17)],.007,.004)
    # head
    face=np.isin(m.L,[1,2]);w=gaussian_filter(face.astype(np.float32),1);c.F=np.where(w>.5,np.minimum(c.F,m.body),c.F).astype(np.float32);shell_head(m,n=120,L=.055)
    H=m.G['head'];h0=m.at('head',(0,1.672,.052));o=(c.off.copy(),c.R.copy());c.frame(h0,H@rot(0,2,3));S=1.0
    for z,h,wd,bow in((-.058,.225,.198,-.014),(.066,.196,.192,.016)):
        nu,nv=81,30;P=np.zeros((nu,nv,3));T=np.zeros((nu,nv))
        for i in range(nu):
            x=(i/(nu-1)*2-1);top=h*(1-abs(x)**1.9)**.80-.006-.030*abs(x)**1.5;bot=.030*(1-x*x)-.040*abs(x)**1.6 if z>0 else .020-.050*abs(x)**1.6
            for j in range(nv):v_=j/(nv-1);y=bot+(max(top,bot+.004)-bot)*v_;zz=z*(1-abs(x)**2.2)*(1-.55*v_**1.6)+bow*math.sin(v_*math.pi)*(1-x*x)+.010*x*x;P[i,j]=(x*wd,y,zz);T[i,j]=.0062+.003*(v_<.05)
        c.sheet(P,T,.002)
    c.ell((0,.060,.002),(.088,.105,.066),.012);c.tube([(x*.188,.030*(1-x*x)-.040*abs(x)**1.6,.062*(1-abs(x)**2.2)+.010*x*x+.004) for x in np.linspace(-1,1,21)],.0055,.001,2)
    cx,cy=.070,.150;zc=.050;c.ell((cx,cy,zc),(.014,.014,.012),.002)                                # chelengk and cockade
    for i in range(14):a=i/14*6.283;c.tube([(cx+.010*math.cos(a),cy+.013*math.sin(a),zc),(cx+.026*math.cos(a),cy+.036*math.sin(a),zc+.004),(cx+.033*math.cos(a),cy+.046*math.sin(a),zc-.003)],[.004,.0062,.003],.0008,3)
    for i in range(7):a=(i-3)*.17;c.tube([(cx,cy+.03,zc-.006),(cx+.05*math.sin(a),cy+.085,zc-.012),(cx+.075*math.sin(a),cy+.115-.01*abs(i-3),zc-.030)],[.006,.0088,.004],.001,3)
    c.frame(*o)
    # sword: hand over the pommel, quillons, scabbard to the ground
    hd=J['finger3-1.L'];tip=V(J['foot.R'][0]+.32,fl-.055,J['foot.R'][2]+.13);ax=tip-hd;ax/=np.linalg.norm(ax);g0=hd+V(-.005,-.012,.0);cr=np.cross(ax,(0,0,1.));cr/=np.linalg.norm(cr)
    c.tube([g0,g0+ax*.085],[.0145,.0125],.002,3);c.ell(g0,(.017,.017,.017),.002);q0=g0+ax*.098;c.tube([q0-cr*.082+ax*-.010,q0-cr*.066+ax*.010,q0,q0+cr*.066-ax*.006,q0+cr*.082+ax*.012],[.011,.0085,.0125,.0085,.011],.002,4);c.wire([q0,seg(q0,tip,.5),tip],[.0155,.0150,.0115],3,8,.55,(0,0,1))
    for f in(.22,.48,.80):ring(c,seg(q0,tip,f),ax,.0165-.003*f,.0032,.001)
    # the cable: a thick three-strand rope, coiled and thrown over itself
    def rope(P,r,turns,n=10,k=.002):
        Q=spline(np.array(P,float),n);d=np.gradient(Q,axis=0);d/=np.linalg.norm(d,axis=1,keepdims=True);u=np.cross(d[0],[.2,.9,.3]);U=[]
        for e in d:u=u-e*(u@e);u/=np.linalg.norm(u);U.append(u)
        U=np.array(U);W=np.cross(d,U);L=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(Q,axis=0),axis=1))])
        for s in range(3):a=L*turns+s*2.094;c.tube(Q+(U*np.cos(a)[:,None]+W*np.sin(a)[:,None])*r*.52,r*.60,k,1,gn=5,gd=.10)
    fx,fz=(J['foot.R'][0]+J['foot.L'][0])/2-.06,min(J['foot.R'][2],J['foot.L'][2])-.20;y=fl-.075+.055
    for i,(Rr,dy) in enumerate(((.235,.0),(.245,.10),(.240,.20),(.225,.295),(.195,.385))):
        a0=i*.9;rope([(fx+Rr*math.cos(a+a0),y+dy+.016*math.sin(a*1.0+i),fz+Rr*.80*math.sin(a+a0)) for a in np.linspace(0,6.283,15)],.056,26)
    c.ell((fx,y+.17,fz),(.20,.25,.16),.02);rope([(fx-.20,y+.05,fz+.17),(fx-.10,y+.22,fz+.235),(fx+.02,y+.36,fz+.18),(fx+.03,y+.46,fz+.02),(fx+.04,y+.40,fz-.16),(fx+.10,y+.20,fz-.235),(fx+.16,y+.03,fz-.20)],.054,26);rope([(fx-.12,y+.42,fz-.05),(fx,y+.47,fz+.03),(fx+.13,y+.42,fz-.03)],.052,26)
    c.floor(fl-.075);hc=m.at('head',(0,1.68,.12));return c.mesh(tris,.11,focus=((float(hc[0]),float(hc[1])+.02,float(hc[2])),.19,2.1))
if __name__=='__main__':
    import time;t=time.time();save('nelson',nelson(),sys.argv[1],.012);print(round(time.time()-t),'s')
