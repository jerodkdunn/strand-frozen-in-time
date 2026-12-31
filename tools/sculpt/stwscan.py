"""George IV, Charles I, Edith Cavell and the fountain triton from Scan the World's scans (CC BY-NC-SA 4.0: zenodo.org/records/21677961,
21166251, 21171394, 21679621). python stwscan.py <name> [clay]   clay: reuse the sealed surface"""
from scan import *
import sys
D='/tmp/s/scan/nc/'
def turn(v,yaw):a=math.radians(yaw);return v@np.array([[math.cos(a),0,-math.sin(a)],[0,1,0],[math.sin(a),0,math.cos(a)]])
def longest(v,f):P=v[f];return np.stack([np.linalg.norm(P[:,i]-P[:,(i+1)%3],axis=1) for i in range(3)],1).max(1)
def shell(v,f):
    u,i=np.unique(np.round(v,4),axis=0,return_inverse=True);return biggest(u,i.ravel()[f]),u
def pts(v,f,k=None,fill=0):
    """oriented points for sealing; extra points on big triangles so flat parts aren't sparse"""
    n=normals(v,f);u=np.unique(f);P=[v[u]];N=[n[u]];T=v[f];c=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);a=.5*np.linalg.norm(c,axis=1)
    if fill:
        g=np.random.default_rng(1);m=np.minimum((a/fill**2).astype(int),400);i=np.repeat(np.arange(len(f)),m);r=g.random((len(i),2));s=r.sum(1)>1;r[s]=1-r[s];P.append(T[i,0]+(T[i,1]-T[i,0])*r[:,:1]+(T[i,2]-T[i,0])*r[:,1:]);N.append(c[i]/(2*a[i,None]))
    P=np.vstack(P);N=np.vstack(N);ok=np.linalg.norm(N,axis=1)>.5;return P[ok],N[ok]
def george():
    z=np.load(D+'george_raw.npz');f,v=shell(z['v'].astype(float),z['f'].astype(np.int64));T=v[f];c=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);a=np.linalg.norm(c,axis=1);up=c[:,1]>.995*a
    h,e=np.histogram(T[up][:,:,1].mean(1),400,weights=a[up]);top=max(e[i+1] for i in range(400) if h[i]>.12*h.max());print('plinth top',top);k=(v[:,1]>top-.6);f=f[k[f].all(1)]
    s=2.82/(v[:,1].max()-top);b=v[np.unique(f)];m=(b.min(0)+b.max(0))/2;v=(v-[m[0],top,m[2]])*s;m=(v[:,1]>1.0)&(v[:,1]<1.4);v[:,0]-=np.median(v[m,0]);print('size',v[np.unique(f)].min(0),v[np.unique(f)].max(0),'edge',np.median(longest(v,f)));return pts(v,f,fill=.012)
def charles():
    z=np.load(D+'charles_raw.npz');f,v=shell(z['v'].astype(float),z['f'].astype(np.int64));a=math.radians(38);v=v@np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]]).T
    e=longest(v,f);c=np.array([-98.1,87.3,65.7]);d=np.array([-.47,.83,-.3]);d/=np.linalg.norm(d);t=(v-c)@d;r=np.linalg.norm(v-c-np.outer(t,d),axis=1);bat=((r<2.0)&(abs(t)<15.5))[f].all(1);g=f[(e<1.6)|bat];g=biggest(v,g)
    m=(v[:,1]>42)&(v[:,1]<62);u=np.unique(g);p=v[u];p=p[(p[:,1]>45)&(p[:,1]<62)][:,[0,2]];w,U=np.linalg.eigh(np.cov(p.T));ax=U[:,1]*np.sign(U[1,1]);yaw=-28.;print('faces kept',len(g),'of',len(f),'heading',yaw);v=turn(v,-yaw)
    w=np.array([-.255,.964,-.068]);w/=np.linalg.norm(w);x=np.cross(w,[0,0,1.]);x/=np.linalg.norm(x);v=v@np.array([x,w,np.cross(x,w)]).T     # level the three planted hooves, as in the photographs
    p=v[u];y0=np.percentile(p[:,1],.05);s=2.94/(p[:,1].max()-y0);m=(p.min(0)+p.max(0))/2;v=(v-[m[0],y0,m[2]])*s;q=v[u];q=q[(q[:,1]>1.05)&(q[:,1]<1.4)];v[:,0]-=np.median(q[:,0]);print('size',v[u].min(0),v[u].max(0),'edge',np.median(longest(v,g)));return pts(v,g,fill=.012)
def triton():
    z=np.load(D+'triton_raw.npz');f,v=shell(z['v'].astype(float),z['f'].astype(np.int64));v=np.stack([v[:,2],v[:,1],-v[:,0]],1);s=1.80/(v[:,1].max()-3.);b=v[np.unique(f)];q=b[b[:,1]<5];m=(q.min(0)+q.max(0))/2;v=(v-[m[0],3.,m[2]])*s;print('size',v.min(0),v.max(0),'edge',np.median(longest(v,f)));return pts(v,f,fill=.012)
def cavell():
    z=np.load(D+'cavell_raw.npz');f,v=shell(z['v'].astype(float),z['f'].astype(np.int64));v=np.stack([-v[:,2],v[:,1],v[:,0]],1)
    f=f[((v[f][:,:,2]>np.where(v[f][:,:,1]>50,61.2,60.3))&(v[f][:,:,1]>43.4)).all(1)];top=v[np.unique(f)];top=top[top[:,1].argmax()];s=1.63/(top[1]-44.2);f=f[(abs(v[f][:,:,0]-top[0]+1.)*s<np.where(v[f][:,:,1]>72,.40,.30)).all(1)];f=biggest(v,f);u=np.unique(f);b=v[u];q=b[b[:,1]<60];m=(q.min(0)+q.max(0))/2;v=(v-[m[0],44.2,m[2]])*s;print('size',v[u].min(0),v[u].max(0),'edge',np.median(longest(v,f)));return pts(v,f,fill=.008)
def lamp():
    # the three-lantern standard by Admiralty Arch (artfletch, CC BY 4.0, zenodo.org/records/10332855): cut from its pavement, stood upright by the axis of its shaft
    z=np.load(D+'lamp_raw.npz');v=z['v'].astype(float);f=z['f'].astype(np.int64);hi=v[:,1].max();g=-17.62;c=v[f].mean(1)
    f=f[c[:,1]>g];f=biggest(v,f);u=np.unique(f);q=v[u]
    mid=lambda a,b:(lambda w:(w.min(0)+w.max(0))/2)(q[(q[:,1]>a)&(q[:,1]<b)][:,[0,2]])
    lo=mid(g,g+1.2);up=mid(-6.2,-3.6);print('foot',lo,'shaft',up);w=np.array([up[0]-lo[0],-4.9-(g+.6),up[1]-lo[1]]);w/=np.linalg.norm(w);x=np.cross(w,[0,0,1.]);x/=np.linalg.norm(x);R=np.array([x,w,np.cross(x,w)]);o=np.array([lo[0],g,lo[1]]);v=(v-o)@R.T;s=5.8/v[u][:,1].max();v*=s;print('size',v[u].min(0),v[u].max(0),'scale',s,'edge',np.median(longest(v,f)))
    a=v[u];a=a[(a[:,1]>4.95)&(a[:,1]<5.2)];np.save('/tmp/s/scan/nc/lamp_top.npy',a);return pts(v,f,fill=.012)
def james():
    # James II by Grinling Gibbons's workshop, outside the National Gallery (Scan the World, CC BY-NC-SA 4.0, zenodo.org/records/21678252): the printed block below the feet goes
    z=np.load(D+'james_raw.npz');v=z['v'].astype(float);v=np.stack([v[:,0],-v[:,2],v[:,1]],1);f,v=shell(v,z['f'].astype(np.int64));u=np.unique(f);q=v[u];h,e=np.histogram(q[:,1],300);print('levels',e[np.argsort(h)[-5:]].round(1))
    k=v[:,1]>5.2;f=f[k[f].all(1)];top=7.2;b=v[np.unique(f)];w=b[(b[:,1]>8)&(b[:,1]<20)];m=(w.min(0)+w.max(0))/2;s=2.12/(b[:,1].max()-top);v=(v-[m[0],top,m[2]])*s;print('size',v[np.unique(f)].min(0),v[np.unique(f)].max(0),'edge',np.median(longest(v,f)));return pts(v,f,fill=.012)
def sphinx():
    # one of the pair at Cleopatra's Needle (Scan the World, CC BY-NC-SA 4.0, zenodo.org/records/21671073): off its block, facing +z, 5.8 m nose to tail
    z=np.load(D+'sphinx_raw.npz');v=z['v'].astype(float);v=np.stack([v[:,2],v[:,1],-v[:,0]],1);f,v=shell(v,z['f'].astype(np.int64));T=v[f];c=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);a=np.linalg.norm(c,axis=1);up=c[:,1]>.995*a;h,e=np.histogram(T[up][:,:,1].mean(1),400,weights=a[up]);top=e[h.argmax()+1];print('block top',top,e[np.argsort(h)[-4:]])
    k=v[:,1]>top-.9;f=f[k[f].all(1)];b=v[np.unique(f)];w=b[b[:,1]>top+1.2];lo,hi=w.min(0),w.max(0);s=5.8/(hi[2]-lo[2]);head=w[w[:,1]>hi[1]-8];v=(v-[(head[:,0].min()+head[:,0].max())/2,top,(lo[2]+hi[2])/2])*s;print('size',(w.min(0)-w.max(0))*s,'scale',s,'edge',np.median(longest(v,f)));return pts(v,f,fill=.02)
def figure(k,H,up=None,base=0.,yaw=0.,parts=0,strut=None):
    # Parliament Square and Whitehall bronzes (Scan the World, CC BY-NC-SA 4.0): stood upright, off the printed foot, to their real height
    z=np.load(D+k+'_raw.npz');v=z['v'].astype(float)
    if up=='z-':v=np.stack([v[:,0],-v[:,2],v[:,1]],1)
    if up=='z+':v=np.stack([v[:,0],v[:,2],-v[:,1]],1)
    f=z['f'].astype(np.int64)
    if not parts:f,v=shell(v,f)
    u=np.unique(f);b=v[u];h=np.ptp(b[:,1]);y0=b[:,1].min()+base*h;m0=(b.min(0)+b.max(0))/2;t=b[b[:,1]>b[:,1].min()+.45*h];m=np.median(t,0);s=H/(b[:,1].max()-y0);v=(v-[m[0],y0,m[2]])*s;v=turn(v,yaw)
    if strut:
        # a printer's prop: a thin round post standing by itself between the foot and the arm (x, z from the middle of the figure, radius, from, to)
        q=np.median(v[u],0);c=v[f].mean(1);d=np.hypot(c[:,0]-q[0]-strut[0],c[:,2]-q[2]-strut[1]);k=(d<strut[2])&(c[:,1]>strut[3])&(c[:,1]<strut[4]);print('prop',k.sum());f=f[~k];u=np.unique(f)
    print('size',v[u].min(0).round(2),v[u].max(0).round(2),'edge',np.median(longest(v,f)));return pts(v,f,fill=.014)
churchill=lambda:figure('churchill',3.66,'z+',yaw=180.)
lloydgeorge=lambda:figure('lloydgeorge',2.55,parts=1)
palmerston=lambda:figure('palmerston',2.75,'z-',strut=(.44,-.01,.052,.13,1.72))
peel=lambda:figure('peel',2.9)
women=lambda:figure('women',6.7)
RAW=dict(churchill=churchill,lloydgeorge=lloydgeorge,palmerston=palmerston,peel=peel,women=women,sphinx=sphinx,james=james,lamp=lamp,george=george,charles=charles,triton=triton,cavell=cavell)
DEEP=dict(churchill=10,lloydgeorge=10,palmerston=10,peel=10,women=9,sphinx=10,james=10,lamp=10,cavell=9)
def ramp(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def ball(V,c,r,s=.06):return 1-ramp(np.linalg.norm(V-np.array(c),axis=1),r,r+s)
# how hard to clean each part (metres): broad smooth bodies most, faces and hands least
def soft(k,V):
    y=V[:,1]
    if k in('churchill','lloydgeorge','palmerston','peel'):H=dict(churchill=3.66,lloydgeorge=2.55,palmerston=2.75,peel=2.9)[k];return .0065-.0042*ramp(y,H*.84,H*.87)
    if k=='women':return np.full(len(V),.007)
    if k=='lamp':return .0075-.004*ramp(y,1.7,1.9)*(1-ramp(y,2.7,2.85))+.003*(1-ramp(y,.55,.7))+.002*ramp(y,3.,3.1)*(1-ramp(y,4.1,4.2))
    if k=='sphinx':return .011-.0085*ball(V,(0,1.98,1.45),.55,.15)-.004*ramp(V[:,2],.6,1.1)
    if k=='james':return .0062-.0042*ramp(y,1.80,1.86)
    if k=='charles':return .013-.0085*ramp(y,2.45,2.60)-.004*ramp(y,1.75,1.95)*(V[:,2]<.45)-.003*(V[:,2]<-.95)
    if k=='triton':return .015-.0128*ball(V,(-.35,1.6,.6),.25)
    if k=='cavell':return .010-.0065*ramp(y,1.28,1.36)-.005*(ball(V,(.19,.76,.1),.09,.03)+ball(V,(-.22,.76,.1),.09,.03)).clip(0,1)
    if k=='george':return .008-.0058*ramp(y,2.35,2.45)
ARG=dict(churchill=dict(edge=.45,grain=2.5),lloydgeorge=dict(edge=.45,grain=2.5),palmerston=dict(edge=.45,grain=2.5),peel=dict(edge=.45,grain=2.5),women=dict(edge=.45,grain=2.5),sphinx=dict(edge=.45,grain=2.5),james=dict(edge=.45,grain=2.5),lamp=dict(edge=.5,grain=3.,k=40,it=3),charles=dict(edge=.5,grain=3.),triton=dict(edge=.5,grain=3.5),cavell=dict(edge=.6,grain=5.,it=4),george=dict(edge=.45,grain=3.))
TRI=dict(churchill=(.0068,26000,((0,3.4,.1),.3,2.6)),lloydgeorge=(.005,24000,((0,2.38,.05),.2,2.6)),palmerston=(.0054,24000,((0,2.56,.05),.22,2.6)),peel=(.0056,24000,((0,2.7,.05),.22,2.6)),women=(.0125,34000,((0,4.5,0),1.,1.2)),sphinx=(.0092,28000,((0,1.98,1.45),.55,2.2)),james=(.0042,26000,((0,1.98,.0),.2,2.8)),lamp=(.0068,30000,((0,2.3,0),.75,1.8)),charles=(.0052,24000,((0,2.70,.08),.24,2.8)),triton=(.0048,24000,((-.35,1.6,.6),.27,2.6)),cavell=(.0034,13000,((0,1.5,.03),.17,2.8)),george=(.0052,24000,((0,2.62,.05),.24,2.8)))
def finish(k,V,F):
    V=denoise(V,F,s=soft(k,V),log=k,**ARG[k]);cell,tris,fo=TRI[k];c=clay(V,F,cell);print('grid',c.F.shape,flush=True)
    X,Y,Z=[(np.arange(c.n[i])*cell+c.lo[i]).astype(np.float32) for i in range(3)];X=X[:,None,None];Y=Y[None,:,None];Z=Z[None,None,:]
    if k=='cavell':     # the wall behind her: a plain skirt back, and nothing left of the rubble round her hem
        c.F=np.maximum(c.F,-.178+Y*.042-Z).astype(np.float32);e=((np.abs(X-.012)/.285)**3+(np.abs(Z-.035)/.222)**3)**(1/3)-1;c.F=np.where(Y<.62,np.maximum(c.F,e*.2+np.maximum(0,Y-.45)*-1.2),c.F).astype(np.float32)
    if k=='lamp':     # tin hats and glass are too thin to scan well: cut them out, clean turned ones go in their place (src/lamps.js)
        for x,z in((-.053,.868),(-.742,-.439),(.755,-.427)):
            r=np.hypot(X-x,Z-z);hat=np.maximum(r-.48,5.125-Y);bowl=np.maximum(np.maximum(r-.168,4.79-Y),Y-5.2);c.F=np.maximum(c.F,-np.minimum(hat,bowl)).astype(np.float32)
    if k=='charles':     # stubs of the printing struts under the belly
        b=lambda x,a,d,s:np.clip((x-a)/s,0,1)*np.clip((d-x)/s,0,1)
        from scipy.ndimage import gaussian_filter
        m=b(Y,.93,1.26,.05)*b(Z,-.72,.02,.06)*np.clip((.02-X)/.05,0,1)*np.clip((X+.42)/.05,0,1);c.F=(c.F*(1-m)+gaussian_filter(c.F,3.2)*m).astype(np.float32)
    deepen(c,np.float32(1),5.,.45);cut(c,dict(triton=-.06,george=.014,james=.016,sphinx=.03).get(k,-.004));return c.mesh(tris,.2,focus=fo)
if __name__=='__main__':
    k=sys.argv[1]
    if sys.argv[-1]!='clay':
        P,N=RAW[k]();V,F=seal(P,N,DEEP.get(k,10));F=biggest(V,F,least=2500 if k=='lloydgeorge' else None);print(k,'sealed',len(V),V.min(0).round(2),V.max(0).round(2));np.savez(D+k+'_seal.npz',v=V.astype(np.float32),f=F.astype(np.int32))
    z=np.load(D+k+'_seal.npz');v=z['v'].astype(float)
    if k=='women':
        # its title is set in real letters in the walk, so the panels under it are planed flat
        b=(v[:,1]>1.)&(v[:,1]<2.)&(abs(v[:,0])<2.3);v[b&(v[:,2]>.6),2]=.766;v[b&(v[:,2]<-.6),2]=-.674
    if sys.argv[-1]!='seal':save(k,finish(k,v,z['f'].astype(np.int64)),'/tmp/s/scan/out',.022)
