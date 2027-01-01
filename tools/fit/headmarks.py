"""The chief points of the three admirals' heads read by hand from enlarged photographs (two cameras each), and the head solved from them:
place, turn and size, the three proportions, then how far each point stands from the resting head. Writes face2_<name>.npz for headkit.Head."""
import numpy as np,json,os,sys
H=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H,H+'/../sculpt']
from scipy.optimize import least_squares
from scipy.interpolate import RBFInterpolator
from facefit import euler
from pier import proj
SV=json.load(open(H+'/pier.json'))
# name of point : marks of the resting face whose middle it is
ID=dict(nas=[168],gla=[9],tip=[1,4],sub=[2],alR=[129],alL=[358],biR=[55,107],biL=[285,336],bpR=[52,105],bpL=[282,334],boR=[46,70],boL=[276,300],eoR=[33],eoL=[263],eiR=[133],eiL=[362],euR=[159],euL=[386],elR=[145],elL=[374],mR=[61],mL=[291],ut=[0],pa=[13,14],lb=[17],fo=[200],me=[152])
PX=dict(
beatty={'224':dict(nas=(622,208),gla=(622,198),tip=(623,242),sub=(623,262),alR=(606,252),alL=(639,250),biR=(609,205),biL=(632,204),bpR=(594,200),bpL=(654,198),boR=(574,206),boL=(673,208),eoR=(573,229),eoL=(672,229),eiR=(608,221),eiL=(637,221),euR=(590,216),euL=(653,216),elR=(590,229),elL=(653,228),mR=(591,287),mL=(652,287),ut=(622,276),pa=(622,282),lb=(622,291),fo=(622,297),me=(622,322),earTR=(537,233),earTL=(706,230),earBR=(553,288),earBL=(692,285),earOR=(533,243),earOL=(709,243),cr=(612,125),t1R=(542,180),t1L=(699,180)),
 '226':dict(nas=(648,176),gla=(648,165),tip=(650,238),sub=(649,262),alR=(627,245),alL=(671,244),biR=(634,171),biL=(664,169),bpR=(610,164),bpL=(692,162),boR=(577,170),boL=(714,171),eoR=(573,203),eoL=(717,201),eiR=(627,192),eiL=(669,191),euR=(599,187),euL=(692,186),elR=(600,205),elL=(690,203),mR=(596,300),mL=(694,298),ut=(647,284),pa=(647,291),lb=(647,304),fo=(647,313),me=(647,347),earTR=(508,202),earTL=(773,200),earBR=(535,288),earBL=(752,285),earOR=(504,212),earOL=(776,212),cr=(640,44),t1R=(516,120),t1L=(757,120))},
jellicoe={'218':dict(nas=(655,222),gla=(654,205),tip=(656,265),sub=(657,287),alR=(631,280),alL=(672,278),biR=(643,207),biL=(665,207),bpR=(618,201),bpL=(686,202),boR=(594,216),boL=(704,218),eoR=(598,237),eoL=(704,241),eiR=(634,236),eiL=(665,236),euR=(617,223),euL=(687,227),elR=(618,243),elL=(688,246),mR=(611,303),mL=(683,310),ut=(652,300),pa=(652,306),lb=(652,317),fo=(652,324),me=(649,353),earTR=(537,236),earTL=(716,251),earBR=(553,303),earBL=(710,312),earOR=(529,250),earOL=(722,262),cr=(630,132),t1R=(551,180),t1L=(706,180),t2R=(540,220),t2L=(714,220)),
 '219':dict(nas=(721,218),gla=(717,195),tip=(727,274),sub=(722,309),alR=(690,299),alL=(750,300),biR=(700,198),biL=(740,200),bpR=(668,188),bpL=(770,192),boR=(632,214),boL=(797,216),eoR=(636,239),eoL=(797,250),eiR=(692,237),eiL=(746,240),euR=(668,218),euL=(775,222),elR=(668,247),elL=(775,253),mR=(662,338),mL=(768,350),ut=(708,331),pa=(712,338),lb=(712,355),fo=(712,372),me=(715,411),earTR=(552,255),earBR=(565,350),earOR=(534,278))},
cunningham={'231':dict(nas=(645,186),gla=(645,160),tip=(652,241),sub=(650,265),alR=(622,251),alL=(674,249),biR=(628,160),biL=(668,160),bpR=(588,151),bpL=(692,150),boR=(551,172),boL=(722,166),eoR=(557,199),eoL=(719,198),eiR=(622,198),eiL=(672,196),euR=(590,186),euL=(697,185),elR=(590,205),elL=(697,204),mR=(584,314),mL=(697,313),ut=(645,292),pa=(645,302),lb=(645,319),fo=(645,327),me=(645,363),earTR=(470,188),earTL=(768,190),earBR=(500,300),earBL=(750,301),earOR=(452,235),earOL=(785,226),cr=(620,40),t1R=(474,110),t1L=(746,110),t2R=(469,160),t2L=(749,160)),
 '233':dict(nas=(680,265),gla=(680,236),tip=(690,327),sub=(683,352),alR=(655,341),alL=(709,336),biR=(662,256),biL=(700,258),bpR=(625,243),bpL=(730,246),boR=(590,280),boL=(757,276),eoR=(597,293),eoL=(758,302),eiR=(652,287),eiL=(708,298),euR=(630,267),euL=(735,274),elR=(630,297),elL=(736,309),mR=(622,401),mL=(726,402),ut=(671,378),pa=(672,386),lb=(672,403),fo=(672,416),me=(676,463),earTR=(505,303),earTL=(793,324),earBR=(548,408),earBL=(775,422),earOR=(481,340),earOL=(811,350),cr=(650,158),t1R=(514,240),t1L=(776,240),t2R=(510,290),t2L=(778,290))})
EXTRA=dict(cr=(0,None,.005),t1R=(-.0745,1.700,-.005),t1L=(.0745,1.700,-.005),t2R=(-.077,1.668,-.005),t2L=(.077,1.668,-.005))
def solve(n,verbose=True):
    from body import shaped,base
    Z=np.load(f'{H}/face_{n}.npz');M=Z['M'];v=shaped();f=base()[1];u=np.unique(f);v=v-[0,v[f].reshape(-1,3)[:,1].min(),0];hd=v[u];hd=hd[hd[:,1]>1.5];K={};c0=np.array([0,1.63,.05])
    for k,i in ID.items():K[k]=M[i].mean(0)
    ear=hd[(np.abs(hd[:,0])>.0735)&(hd[:,2]<.07)&(hd[:,2]>.0)&(hd[:,1]>1.57)&(hd[:,1]<1.67)]
    for g,s in(('R',-1),('L',1)):e=ear[ear[:,0]*s>0];K['earT'+g]=e[e[:,1].argmax()];K['earB'+g]=e[e[:,1].argmin()];K['earO'+g]=e[np.abs(e[:,0]).argmax()]
    for k,p in EXTRA.items():K[k]=np.array(p,float)+0. if k!='cr' else hd[(hd@np.array([0,.90,.43])-3*np.abs(hd[:,0])).argmax()]   # the crown as a low lens sees it: the front of the skull's top
    ks=list(K);X0=np.array([K[k] for k in ks]);ph=list(PX[n]);mir=[ks.index(k[:-1]+('L' if k[-1]=='R' else 'R')) if k[-1] in 'RL' and k[:-1]+'L' in ks else i for i,k in enumerate(ks)]
    w=np.array([2.5 if k=='cr' or k[0]=='t' and k[1].isdigit() else 1.8 if k[:3]=='ear' or k in('me','fo','boR','boL') else 1. for k in ks]);R0=Z['R'];N=len(ks);zs=np.array([.006 if k[:3]!='ear' else .010 for k in ks])
    def un(q):R=R0@euler(q[:3]);return R,Z['t']+q[3:6]*.1,float(Z['s'])*np.exp(q[6]),np.exp(q[7:10]),q[10:].reshape(N,3)*.01
    def place(q):R,t,s,a,d=un(q);return s*((X0-c0)*a+d)@R.T+t
    def res(q):
        Y=place(q);_,_,s,a,d=un(q);r=[]
        for k in ph:
            P=proj(SV['C'][k],Y,SV['sz'][k]);e=np.array([[*(P[i]-PX[n][k][m])] if m in PX[n][k] else (0,0) for i,m in enumerate(ks)]);r.append((e/(1.6*w)[:,None]).ravel())
        m=d[mir]*[-1,1,1];return np.concatenate(r+[d[:,0]/.007,d[:,1]/.007,d[:,2]/zs,((d-m)/.0035).ravel(),q[:3]/.25,q[3:5]/.5,[q[5]/.25,q[6]/.3],np.array([q[7]+q[8]+q[9]])/.01,q[7:10]/.10,[(q[9]-.5*(q[7]+q[8]))/.05]])
    o=least_squares(res,np.zeros(10+3*N),loss='soft_l1',f_scale=2.5,max_nfev=60);q=o.x;R,t,s,a,d=un(q);Y=place(q)
    for k in ph:P=proj(SV['C'][k],Y,SV['sz'][k]);e={m:np.round(P[i]-PX[n][k][m]).astype(int).tolist() for i,m in enumerate(ks) if m in PX[n][k]};E=np.array(list(e.values()));print(n,k,'median miss px',round(float(np.median(np.hypot(*E.T))),1),{m:x for m,x in e.items() if np.hypot(*x)>4})
    print('scale %.3f'%s,'proportions across/up/deep',a.round(3),'turn',np.degrees(q[:3]).round(1),'moved',(q[3:6]*.1).round(3),'point shifts mm rms',(np.sqrt((d**2).mean(0))*1000).round(1))
    rb=RBFInterpolator(X0,d,kernel='linear',smoothing=.002);T=lambda P:(P-c0)*a+rb(P)+c0
    Tm=T(X0);hh=dict(beatty=.0080,jellicoe=.0028,cunningham=.0036)[n]      # the outlines read from the photographs include the hair: the skull lies under it
    sh=dict(beatty=-.0015,jellicoe=-.0075,cunningham=-.0080)[n]
    for k in ks:
        if k[:2] in('cr','t1','t2'):Tm[ks.index(k),0]+=sh
        if k=='cr':Tm[ks.index(k)]-=np.array([0,.9,.43])*hh
        elif k[:2] in('t1','t2'):Tm[ks.index(k),0]*=(1.05 if n=='beatty' else 1)-.5*hh/.075
    np.savez(f'{H}/face2_{n}.npz',R=R,t=t,s=s,M=M,N=T(M),S=X0,T=Tm,a=a,ks=ks);X=T(X0);g=lambda k:X[ks.index(k)];top=g('cr')[1];h=top-g('me')[1]
    print('  of head height: brow %.2f eye %.2f nose base %.2f mouth %.2f  | width temples/height %.2f ears/height %.2f'%tuple([(top-y)/h for y in((g('bpR')+g('bpL'))[1]/2,(g('elR')+g('euR'))[1]/2,g('sub')[1],g('pa')[1])]+[(g('t1L')-g('t1R'))[0]/h,(g('earOL')-g('earOR'))[0]/h]));return q
if __name__=='__main__':
    for n in sys.argv[1:] or PX:solve(n)
