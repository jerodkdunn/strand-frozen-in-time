"""John Doubleday's seated Brunel at Paddington Station: on a turned chair, one leg thrown over the other, his tall hat under his left hand.
Man-sized (soles at y 0, facing +z). python brunelseat.py <outdir>"""
from gunners import *
DY=.415
def brunel():
    c=Clay((-.52,.36,-.44),(.56,1.86,.86),.0058,.03)
    P={'thigh.R':(-.16,-.06,1),'shin.R':(-.02,-1,.16),'foot.R':(-.16,-.30,1),'thigh.L':(-.26,.20,1),'shin.L':(-.12,-.60,.80),'foot.L':(-.20,-.10,1),'spine':(2,6,0),'neck':(6,-3,0),'head':(14,0,0),
       'arm.R':(-.50,-.84,-.02),'fore.R':(.02,-.36,.93),'hand.R':(.10,-.55,.8,0),'arm.L':(.62,-.78,-.10),'fore.L':(-.42,-.42,.80),'hand.L':(-.25,-.62,.60,0),'curl.L':(18,26,26,28,34),'curl.R':(20,40,44,48,50)}
    m=Man(c,P,sex='male',age='old' if 0 else 'young',muscle='averagemuscle');J=m.j;print({k:J[k].round(2) for k in('wrist.L','wrist.R','foot.R','foot.L','lowerleg01.L','lowerleg01.R','upperleg01.L')})
    dressed(m,coat=.016,sleeve=.020,breech=.018,boot=.022,shoe=.010,gap=None);heavy(c,m,.012,.016)
    # trousers: loose tubes that break at the knee and over the boot
    for q,g in(('L',1),('R',-1)):
        h=J['upperleg01.'+q];k=J['lowerleg01.'+q];a=J['foot.'+q];d=(a-k)/np.linalg.norm(a-k);c.tube([h+(k-h)*.2,h*.45+k*.55,k+d*.02],[.098,.088,.074],.02,4);c.tube([k+d*.01,k+(a-k)*.45,k+(a-k)*.92],[.074,.068,.060],.012,4);ring(c,k+(a-k)*.95,d,.061,.006,.002)
        c.folds([(k+V(0,.01,-.02),.10,(1,.3*g,.2),.006),(k+(a-k)*.3,.09,tuple(d+V(.5,0,0)),.006),(h*.5+k*.5,.13,tuple((k-h)+V(.25*g,0,0)),.006),(h+(k-h)*.12+V(0,.05,0),.10,(1,.2,.5),.008),(a-d*.06,.06,(1,.2,0),.006)],.018)
    # frock coat: body, lapels, tails falling beside the seat
    hull(c,m,hem=.96,top=1.43,belt=1.09,ease=.016,flare=.03,nf=4,amp=.006,op=(.34,.20,.40),t=.010,seed=3,parts=(3,4))
    c.folds(sleeve_folds(m,'L',.006)+sleeve_folds(m,'R',.006)+[(m.trunk([[g*.12,1.16,.09]])[0],.09,(g,-.8,.2),.006) for g in(-1,1)],.016)
    for q in'LR':
        h=J['upperarm01.'+q];e=J['lowerarm01.'+q];w=J['wrist.'+q]
        for f,t_ in((.80,.5),(.90,-.4),(1.0,.35)):
            o=h*(1-min(1,f))+e*min(1,f);d=(e-h)/np.linalg.norm(e-h);x=np.cross(d,w-e);x/=np.linalg.norm(x);y=np.cross(x,d);c.cut('tube',[o+(y*math.cos(b)+x*math.sin(b))*.068+d*.030*t_*b for b in np.linspace(-1.5,1.5,9)],[.002,.009,.011,.009,.002],.008,3)
    cuff(m,'L',0,.80,.97,.045);cuff(m,'R',0,.80,.97,.045)
    for g in(-1,1):       # lapels: broad, notched, rolled
        K1=m.trunk([[g*.060,1.475,.045],[g*.066,1.40,.130],[g*.056,1.30,.150],[g*.034,1.19,.155]]);K2=m.trunk([[g*.095,1.470,.030],[g*.122,1.400,.112],[g*.098,1.32,.140],[g*.036,1.19,.155]]);K1=spline(K1,8);K2=spline(K2,8);S=np.stack([K1*(1-q)+K2*q+V(0,0,.016+.006*math.sin(q*3.1)) for q in np.linspace(0,1,9)],1);c.sheet(S,.0085,.002);c.score(S[6:9:2,3:].reshape(-1,3),.006,.006,.002) if 0 else None
    c.tube([m.at('neck01',(math.sin(a)*.076,1.478-.016*math.cos(a),.004+math.cos(a)*.072)) for a in np.linspace(.9,5.38,21)],.019,.006,2)
    # waistcoat with its buttons, high collar and a wide bow
    c.line if 0 else None;c.score(m.trunk([[0,1.40,.13],[0,1.25,.15],[0,1.12,.15]]),.006,.006,.002);buttons(m,[[.014,y,.16] for y in(1.36,1.31,1.26,1.21,1.16)],.0075,False)
    for i in range(3):ring(c,m.at('neck01',(0,1.478+.016*i,.016)),m.G['neck01']@V(0,1,.25),.060,.011,.004,.92)
    for g in(-1,1):o=m.at('neck01',(0,1.462,.088));c.tube([o,o+V(g*.030,.010,.006),o+V(g*.066,-.002,-.004)],[.010,.022,.015],.003,4,flat=.5,axis=(0,0,1))
    c.ell(m.at('neck01',(0,1.462,.096)),(.013,.015,.010),.003)
    wl=J['upperleg01.L'];wr=J['upperleg01.R']
    for g,w,ex in((1,wl,0),(-1,wr,0)):       # tails
        top=[V(g*.075,1.09,.155),V(g*.165,1.08,.09),V(g*.190,1.06,-.02),V(g*.13,1.06,-.13)];bot=[V(g*.225,.775,.285),V(g*.252,.80,.16),V(g*.258,.70,-.02),V(g*.205,.66,-.17)]
        lay(c,pleats(top,bot,3,.020,26,80,phase=.5,out=lambda u,g=g:(g*.95,.1,.25),start=.15,sharp=.7),.0085,.014,.004,.06)
    c.crisp(1.1,.013,.006);hands(c,m,(7,1,2))
    shoes(c,m)
    # the hat on his left thigh, crown outwards, hand upon it
    hl=(J['finger3-1.L']+J['wrist.L'])/2;ax=V(.86,-.10,-.42);ax/=np.linalg.norm(ax);o=hl+V(-.03,-.110,.03);print('hand',hl.round(2));K_=c.F;c.F=np.full_like(K_,1e3);c.tube([o,o+ax*.10,o+ax*.235],[.082,.078,.093],0,4);c.cut('ell',o+ax*(.235+.2),(.3,.3,.2),.002,(math.degrees(math.atan2(ax[0],ax[2])),math.degrees(math.asin(ax[1])),0),box=.002);c.ell(o,(.130,.118,.0085),.004,(math.degrees(math.atan2(ax[0],ax[2])),math.degrees(math.asin(ax[1])),0));c.cut('ell',o-ax*.215,(.3,.3,.2),.002,(math.degrees(math.atan2(ax[0],ax[2])),math.degrees(math.asin(ax[1])),0),box=.002);ring(c,o+ax*.022,ax,.084,.006,.001);c.F=np.minimum(K_,c.F)
    hands(c,m,(7,))
    # chair: round seat, turned fore legs, raked back legs, low hooped back
    sy=.415+.44;c.ell((0,sy-.012,.02),(.225,.030,.225),.006,box=.03);ring(c,V(0,sy-.035,.02),V(0,1,0),.205,.010,.002) if 0 else None
    for g in(-1,1):
        z=.195;prof=[(.0,.016),(.03,.022),(.05,.017),(.075,.026),(.10,.016),(.20,.021),(.30,.026),(.345,.018),(.36,.027),(.39,.027)];c.tube([V(g*.185,DY+y,z) for y,_ in prof],[r for _,r in prof],.002,3)
        c.tube([V(g*.20,DY,-.265),V(g*.18,DY+.2,-.215),V(g*.17,sy,-.185),V(g*.180,sy+.22,-.225),V(g*.185,sy+.42,-.285)],[.016,.019,.023,.019,.017],.003,5)
    c.tube([V(-.205,sy+.42,-.285),V(0,sy+.45,-.320),V(.205,sy+.42,-.285)],.026,.004,6,flat=.55,axis=(0,0,1));c.tube([V(-.18,sy+.20,-.222),V(0,sy+.20,-.245),V(.18,sy+.20,-.222)],.018,.003,5,flat=.6,axis=(0,0,1))
    # head: bald crown, hair brushed back over the ears, whiskers under the jaw
    H=lambda *p:m.at('head',p);shell_head(m,.8,7,190,L=.05) if 0 else None;g_=np.random.default_rng(3);S=m.G['head']
    for g in(-1,1):
        c.tube([H(g*.040,1.728,.120),H(g*.064,1.712,.080)],[.010,.014],.02,3) if 0 else None
        for i in range(46):
            a=g_.uniform(0,1);z0=.050-.11*a;y0=g_.uniform(1.655,1.735)-.03*a;q=c.skin([H(g*.078,y0-.015,z0)])[0];K=[];d0=S@V(g*.05,-.55+.3*g_.random(),-.85);ph=g_.random()*6
            for j in range(6):n=c.grad(m.F,q,.004);K.append(q+n*.004*math.sin(j/5*3.14+.15));d=d0-n*(d0@n);d/=np.linalg.norm(d);q=q+(d+np.cross(n,d)*.45*math.sin(ph+j))*.0125;q=q-n*(c.at(m.F,q)-.003)
            c.tube(K,[.004,.0080,.0095,.009,.006,.001],.0012,3,gn=4,gd=.36,gp=ph,flat=.7,axis=S@V(1,0,0))
    beard(c,m,.045,120,4,True,high=1.655)
    for g in(-1,1):c.score([H(g*.020,1.622,.150),H(g*.030,1.603,.145),H(g*.034,1.585,.135)],.006,.004,.004);c.score([H(g*.012,1.692,.155),H(g*.008,1.705,.157)],.005,.003,.003);c.tube([H(g*.012,1.672,.152),H(g*.032,1.679,.147),H(g*.052,1.668,.130)],[.005,.007,.004],.005,3)
    for y in(1.712,1.726):c.score([H(-.035,y,.140),H(0,y+.003,.152),H(.035,y,.140)],.005,.0022,.004)
    hc=m.at('head',(0,1.63,.09));print('head',hc.round(2));M=c.mesh(17500,.14,focus=[(tuple(hc),.15,1.7)]);M['v']=M['v']-[0,DY,0];M['lo']=np.asarray(M['lo'],float)-[0,DY,0];return M
if __name__=='__main__':save('brunelseat',brunel(),sys.argv[1] if len(sys.argv)>1 else '../../mesh')
