"""From the dressed figure to light meshes: what is never seen is thrown away, shade is measured, and each part is thinned to its share."""
from crowd_parts import *
from crowd_look import *
from crowd_thin import thin
def swell(v,F,back=False):
    for ce,r0,m in(F[::-1] if back else F):
        d=v-np.array(ce);r=np.linalg.norm(d,axis=1,keepdims=True)
        v=np.array(ce)+d*(np.where(r<r0*m,1/m,1-r0*(m-1)/np.maximum(r,1e-9)) if back else np.where(r<r0,m,1+r0*(m-1)/np.maximum(r,1e-9)))
    return v
def raw(parts,px=.0035,nd=110):
    """one mesh of all that shows"""
    off=0;V_=[];F_=[];N_=[];K=[];T=[]
    for i,p in enumerate(parts):n=p['n'] if p['n'] is not None else normals(p['v'],p['f']);V_.append(p['v']);F_.append(p['f']+off);N_.append(n);K.append(np.full(len(p['v']),i));T.append(np.full(len(p['f']),i));off+=len(p['v'])
    v=np.vstack(V_);f=np.vstack(F_);n=np.vstack(N_);k=np.concatenate(K);t=np.concatenate(T);ex=np.vstack([p['ex'] for p in parts]);dk=np.concatenate([p.get('dark',np.ones(len(p['v']))) for p in parts]);A,B=seen(v,f,px,nd,ring=8);a=shade(v,f,n);return dict(v=v,f=f,n=n,k=k,t=t,ex=ex,a=a,dk=dk,front=A,back=B)
def grow(f,keep,nv,times=1):
    for _ in range(times):m=np.zeros(nv,bool);m[f[keep]]=True;keep=m[f].any(1)
    return keep
LEV=5
def even(f,s,nv,it=14):
    """what is seen, in whole patches: specks and pinholes of the mask are smoothed away"""
    q=s.astype(float);c=np.maximum(np.bincount(f.ravel(),minlength=nv),1)
    for _ in range(it):a=np.bincount(f.ravel(),np.repeat(q,3),nv)/c;q=a[f].mean(1)
    k=q>.35;l=comps_f(f[k],nv);n=np.bincount(l[f[k][:,0]],minlength=l.max()+1);m=k.copy();l0=comps_f(f,nv);whole=np.bincount(l0[f[:,0]],minlength=l0.max()+1);m[k]=(n[l[f[k][:,0]]]>60)|(whole[l0[f[k][:,0]]]<600)
    k=~m;l=comps_f(f[k],nv);n=np.bincount(l[f[k][:,0]],minlength=l.max()+1);r=m.copy();r[k]=n[l[f[k][:,0]]]<250;return grow(f,r,nv,1)
def lods(R,parts,budgets,focus=(),minpx=3):
    """budgets: triangles for each fineness. The whole figure is thinned at once; parts compete by their worth. Returns a list of dicts v,n,a,g,ex,f"""
    v,f=R['v'],R['f'];nv=len(v);out=[];s=(R['front']>=minpx)|((R['back']>=minpx*4)&np.array([not p.get('solid') for p in parts])[R['t']]);k=even(f,s,nv);f=f[k];im=np.array([p['imp'] for p in parts])[R['k']].astype(float)
    wm=np.concatenate([p.get('worth',np.ones(len(p['v']))) for p in parts]);im*=wm;fc=np.array([1. if p['g'] in(SKIN,EYE) else .12 for p in parts])[R['k']]
    for c,r0,m in focus:d=np.linalg.norm(v-np.array(c),axis=1);im*=1+m*fc*np.exp(-(d/r0)**2)
    u,ix=np.unique(f,return_inverse=True);x=v[u];q=ix.reshape(-1,3);im=im[u];key=R['k'][u];l=comps_f(q,len(x));lo=np.full((l.max()+1,3),1e9);hi=-lo;np.minimum.at(lo,l,x);np.maximum.at(hi,l,x);size=np.linalg.norm(hi-lo,axis=1)[l];src=None;T=[cKDTree(x[key==i]) if (key==i).any() else None for i in range(len(parts))];ID=[np.flatnonzero(key==i) for i in range(len(parts))]
    e_=np.concatenate([q[:,[0,1]],q[:,[1,2]],q[:,[2,0]]]);df=np.abs(R['ex'][u][e_[:,0]]-R['ex'][u][e_[:,1]]).max(1);g_=np.zeros(len(x));np.maximum.at(g_,e_[:,0],df);im*=1+40*np.clip(g_*3,0,1)*(R['ex'][u].max(1)>-1)
    N=R['n'][u];A_=R['a'][u]*np.clip(R['dk'][u],0,1.2);E=R['ex'][u]
    def dress(y,g,own,lv):
        n=np.zeros_like(y);a=np.zeros(len(y));e=np.zeros((len(y),2));fl=normals(y,g)
        for i in np.unique(own):
            m=own==i;d,j=T[i].query(y[m],k=min(5,len(ID[i])));d=d.reshape(m.sum(),-1);j=ID[i][j].reshape(m.sum(),-1);w=1/(d+(3e-4,1.5e-3,4e-3,4e-3,6e-3)[lv])**2;nn=N[j];w=w*np.clip((nn*fl[m][:,None]).sum(2)+.3,.02,1);w/=w.sum(1,keepdims=True);n[m]=(nn*w[...,None]).sum(1);a[m]=(A_[j]*w).sum(1);e[m]=(E[j]*w[...,None]).sum(1)
        bad=(n*fl).sum(1)<.15;n=n+(.1,.4,.9,.9,1.2)[lv]*fl;n[bad]=fl[bad];return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-9),a,e
    cur=(x,q,key,im)
    for lv,B in enumerate(budgets):
        if lv>=2:
            if lv==2:S=solid(R,parts,focus)
            out.append(far(S,B,lv));continue
        B_=B*.97
        for turn in range(4):
            X,Q,K_,I_=cur;mn=(.0,.012,.05,.05,.09)[lv]
            if mn:
                l=comps_f(Q,len(X));lo=np.full((l.max()+1,3),1e9);hi=-lo;np.minimum.at(lo,l,X);np.maximum.at(hi,l,X);z=np.linalg.norm(hi-lo,axis=1)[l];ok=z[Q[:,0]]>mn;X,Q,K_,I_=sub(X,Q,(z>mn),K_,I_)
            pw=(1,.85,.35,.4,.2)[lv];y,g,src,_=thin(X,Q,int(B_),I_**pw,edgew=.6 if lv<2 else .15,reg=2e-9);ow=K_[src]
            A,K=seen(y,g,(.0035,.005,.008,.008,.011)[lv],(90,70,60,60,50)[lv]);sol=np.array([bool(p.get('solid')) for p in parts])[ow[g[:,0]]];fr=A>=2;bk=(K>=np.maximum(5,.03*(A+K)))&~sol;tot=fr.sum()+bk.sum()
            if B*.96<=tot<=B*1.02 or turn==3:break
            if os.environ.get('DBG'):print(lv,turn,int(B_),len(g),tot,fr.sum(),bk.sum(),np.bincount(np.array([p['g'] for p in parts])[ow[g[:,0]]]))
            B_*=B/tot
        n,a,e=dress(y,g,ow,lv);c=np.array([p['g'] for p in parts])[ow];m=len(y);g2=np.vstack([g[fr],g[bk][:,::-1]+m]);Y=np.vstack([y,y]);n2=np.vstack([n,-n]);a2=np.r_[a,a*.5];c2=np.r_[c,c];e2=np.vstack([e,e]);u2,ix=np.unique(g2,return_inverse=True);out.append(dict(v=Y[u2],f=ix.reshape(-1,3),n=n2[u2],a=np.clip(a2[u2],0,1),g=c2[u2],ex=np.clip(e2[u2],0,1)))
        if lv<1:cur=(y,g,ow,I_[src])
    return out
def relax(v,f,it=3):
    for k in range(it):
        for a in(.5,-.52):
            s=np.zeros_like(v);n=np.zeros(len(v))
            for i,j in((0,1),(1,2),(2,0)):
                for c in range(3):s[:,c]+=np.bincount(f[:,i],v[f[:,j],c],len(v))
                n+=np.bincount(f[:,i],minlength=len(v))
            v=v+a*(s/np.maximum(n,1)[:,None]-v)
    return v
def tidy(f,lab,nv,least=40):
    """smooth the patches of a labelled surface and do away with crumbs"""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    m=len(f);A=coo_matrix((np.ones(3*m),(np.repeat(np.arange(m),3),f.ravel())),shape=(m,nv)).tocsr();lab=lab.copy()
    for _ in range(4):
        S=np.stack([A@(A.T@(lab==k).astype(float)) for k in range(13)],1);S[np.arange(m),lab]+=1;lab=S.argmax(1)
    e=np.sort(np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]),1);t=np.tile(np.arange(m),3);o=np.lexsort((e[:,1],e[:,0]));e=e[o];t=t[o];k=(e[1:]==e[:-1]).all(1);a,b=t[:-1][k],t[1:][k]
    for _ in range(6):
        q=lab[a]==lab[b];c=connected_components(coo_matrix((np.ones(q.sum()),(a[q],b[q])),shape=(m,m)),directed=False)[1];n=np.bincount(c);bad=n[c]<least
        if not bad.any():break
        S=np.stack([np.where(lab==k,1.,0)*~bad for k in range(13)],1);S=A@(A.T@S);r=bad&(S.max(1)>0);lab[r]=S[r].argmax(1)
    return lab
def solid(R,parts,focus,c=.011):
    """the whole figure as one closed skin: what no line of sight reaches is inside"""
    from skimage.measure import marching_cubes
    v,f=R['v'],R['f'];lo=v.min(0)-3*c;n=np.ceil((v.max(0)+3*c-lo)/c).astype(int);I=np.stack(np.meshgrid(*[np.arange(m)*c+o for m,o in zip(n,lo)],indexing='ij'),-1).reshape(-1,3);out=np.zeros(len(I),np.float32);ce=v.mean(0);px=.005
    for d in dirs(70,-.6):
        r,u=frames(d);q=v-ce;P=np.stack([q@r/px,-(q@u)/px,q@d],1);mn=P[:,:2].min(0)-2;P[:,:2]-=mn;W,H=(P[:,:2].max(0)+3).astype(int);Z,_,_,_=zbuf(P,f,H,W,0);q=I-ce;x=np.round(q@r/px-mn[0]).astype(int);y=np.round(-(q@u)/px-mn[1]).astype(int);ok=(x>=0)&(y>=0)&(x<W)&(y<H);z=np.full(len(I),-1e9);z[ok]=Z[y[ok],x[ok]];out=np.maximum(out,np.clip((q@d-z)/c+.5,0,1))
    # gaps and hollows narrower than five centimetres are filled, and what is left inside is solid
    from scipy.ndimage import distance_transform_edt as edt,label
    o3=out.reshape(n);a,b,d=(v[f[:,i]] for i in range(3));fn=np.cross(b-a,d-a);fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-12;
    for i_,j_ in((0,0),(1,0),(0,1),(.5,0),(0,.5),(.5,.5),(1/3,1/3)):      # thin cloth counts too, as thick as two cells
        for k in(.3,1.0,1.7):q=np.clip(np.round((a*(1-i_-j_)+b*i_+d*j_-fn*k*c-lo)/c).astype(int),1,np.array(n)-2);o3[q[:,0],q[:,1],q[:,2]]=0
    a_=edt(o3>.5)-edt(o3<=.5);rr=.026/c;wide=edt(a_<rr)-edt(a_>=rr);B_=np.minimum(rr-wide,a_);l_,_=label(B_>0);B_=np.where((B_>0)&(l_!=l_[0,0,0]),-2,B_);F=np.clip(B_/4+.5,0,1);F=gaussian_filter(F.astype(np.float32),.6);y,g,_,_=marching_cubes(F,.5);y=y*c+lo;fl=normals(y,g);G=np.array([np.interp(0,[0],[0])]);d,j=cKDTree(v).query(y+fl*.006);
    if ((R['n'][j]*fl).sum(1)>0).mean()<.5:g=g[:,::-1];fl=-fl
    # the nearest thing that shows and faces the same way
    vis=np.zeros(len(v),bool);vis[f[(R['front']>=3)|(R['back']>=8)]]=True;id_=np.flatnonzero(vis);d,j=cKDTree(v[id_]).query(y,k=32);w=d-.010*np.abs((R['n'][id_[j]]*fl[:,None]).sum(2))-.35*np.clip(((v[id_[j]]-y[:,None])*fl[:,None]).sum(2),-.06,.03);j=id_[j[np.arange(len(y)),w.argmin(1)]];t=(v[j]-y);t=fl*(t*fl).sum(1,keepdims=True);y=y+np.clip(t,-.012,.012);y=relax(y,g,3);g_=np.array([p['g'] for p in parts])[R['k'][j]];fj=g[:,0];lab=np.array([np.bincount(a).argmax() for a in g_[g]])
    l=comps_f(g,len(y));keep=np.bincount(l)[l]>60;u,i=np.unique(g[keep[g[:,0]]],return_inverse=True);lab=lab[keep[g[:,0]]];g=i.reshape(-1,3);y=y[u];j=j[u];im=np.array([{SKIN:5,EYE:5,HAIR:8,SHOE:.9,SOLE:.7,SOCK:.7,SHIRT:1,ACC:1.5}.get(k,1.) for k in range(13)])[g_[u]]
    for ce_,r0,m in focus:im*=1+3*np.exp(-(np.linalg.norm(y-np.array(ce_),axis=1)/(r0*1.2))**2)
    lab=np.where(lab==EYE,SKIN,lab);lab=np.where((lab==DARK)&((lab==DARK).mean()<.05),OUTER,lab);lab=np.where((lab==SOCK)&((lab==SOCK).mean()<.03),LEGS,lab);lab=tidy(g,lab,len(y),160);rods=[]
    for p in parts:      # sticks and handles too thin for the skin
        if p['g']==METAL and p.get('solid') and len(p['v'])>20:
            q=p['v'];ce=q.mean(0);E_=np.linalg.svd(q-ce,full_matrices=False)[2];t=(q-ce)@E_.T;e=np.ptp(t,axis=0)
            if e[0]>.45 and e[1]<.16*e[0]:a=t[:,0];lo_=q[a<a.min()+.03].mean(0);hi_=q[a>a.max()-.06].mean(0);rods.append((lo_,hi_,E_[1],E_[2]))
    return dict(rods=rods,v=y,f=g,lab=lab,im=im,a=R['a'][j],ex=R['ex'][j]*(g_[u]==SKIN)[:,None],n=normals(y,g))
def far(S,B,lv):
    if lv==4:S=dict(S,lab=tidy(S['f'],np.array([0,1,2,3,4,5,6,7,4,0,10,11,12])[S['lab']],len(S['v']),150),im=np.where(S['im']>2,S['im']*1.5,S['im']))
    y,g,src,ft=thin(S['v'],S['f'],B,S['im'],edgew=.06 if lv<4 else .02,reg=2e-8,lab=S['lab'],sliver=.04 if lv<4 else .012);lab=S['lab'][ft];T=cKDTree(S['v']);d,j=T.query(y,k=12);fl=normals(y,g);n=S['n'][j].mean(1)+.6*fl;n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;a=S['a'][j].mean(1);ex=S['ex'][j].mean(1);key=g*16+lab[:,None];u,i=np.unique(key,return_inverse=True);o=u//16;m=dict(v=y[o],f=i.reshape(-1,3),n=n[o],a=np.clip(a[o],0,1),g=u%16,ex=np.clip(ex[o],0,1))
    for p0,p1,r,q in S['rods']:
        k=len(m['v']);t=np.arange(3)*2*math.pi/3;e=r[None]*np.cos(t)[:,None]+q[None]*np.sin(t)[:,None];F=np.array([(k+i,k+(i+1)%3,k+3+(i+1)%3) for i in range(3)]+[(k+i,k+3+(i+1)%3,k+3+i) for i in range(3)]);X=np.vstack([p0+e*.012,p1+e*.012]);c_=np.cross(X[F[:,1]-k]-X[F[:,0]-k],X[F[:,2]-k]-X[F[:,0]-k])
        if (c_*(X[F-k].mean(1)-(p0+p1)/2)).sum()<0:F=F[:,::-1]
        m=dict(v=np.vstack([m['v'],X]),f=np.vstack([m['f'],F]),n=np.vstack([m['n'],e,e]),a=np.r_[m['a'],np.full(6,.8)],g=np.r_[m['g'],np.full(6,METAL)],ex=np.vstack([m['ex'],np.zeros((6,2))]))
    return m
PAL={SKIN:(.56,.33,.22),HAIR:(.045,.028,.018),OUTER:(.045,.055,.085),LEGS:(.06,.065,.075),SHOE:(.03,.022,.018),BAG:(.10,.07,.045),SHIRT:(.62,.65,.70),ACC:(.25,.03,.04),SOLE:(.02,.02,.02),EYE:(.62,.60,.57),METAL:(.35,.36,.38),SOCK:(.03,.03,.035),DARK:(.012,.012,.014)}
def colour(m,P={}):
    Q={**PAL,**P};C=np.array([Q[k] for k in range(13)])[m['g'].astype(int)];e=m['ex'];s=m['g']==SKIN;C[s]=C[s]*(1-e[s,:1])+C[s]*[1.0,.52,.50]*e[s,:1];C[s]=C[s]*(1-e[s,1:])+np.array(Q[HAIR])*e[s,1:];y=m['g']==EYE;C[y]=C[y]*(1-e[y,:1])+np.array([.07,.045,.025])*e[y,:1];C[y]*=1-e[y,1:]*.95;return C
def views(m,out,P={},H=1.95,cy=.92,W=430,HH=900,A=(0,60,120,180,240,300),face=None,cull=0):
    C=colour(m,P);k=lambda c,w,h:shoot(m['v'],m['f'],m['n'],C,c,W=w,H=h,ao=m['a'],cull=cull)
    L=[k(dict(yaw=a,pitch=4,at=(0,cy,0),h=H),W,HH) for a in A]
    if face is not None:
        fy=[face['yaw']+q for q in(5,45,95)];I=[k(dict(yaw=q,pitch=2,at=face['at'],h=.36),HH//2,HH//2) for q in fy]+[k(dict(yaw=face['yaw']-40,pitch=2,at=face['at'],h=.36),HH//2,HH//2)];S=Image.new('RGB',(HH,HH));[S.paste(i,(q%2*HH//2,q//2*HH//2)) for q,i in enumerate(I)];L.append(S)
    w=sum(i.width for i in L);S=Image.new('RGB',(w,HH));x=0
    for i in L:S.paste(i,(x,0));x+=i.width
    if w>2000:S=S.resize((2000,HH*2000//w),Image.LANCZOS)
    S.save(out,quality=90)
