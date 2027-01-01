"""stage.py figure key baked name 'Title' 'what changed' [kind]: add (or replace) one step of a figure's making in studio/ (light mesh, relief picture, log.json)"""
import numpy as np,sys,json,os
from PIL import Image
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../studio/')
FIG={'churchill':('Churchill','bronze'),'lloydgeorge':('Lloyd George','bronze'),'palmerston':('Palmerston','bronze'),'peel':('Peel','bronze'),'women':('Women of the war','bronze'),'james':('James II','bronze'),'lamp':('Trafalgar lamp','bronze'),'sphinx':('Sphinx','bronze'),'nelson':('Nelson','stone'),'lion':('Lion','bronze'),'charles':('Charles I','bronze'),'george':('George IV','bronze'),'havelock':('Havelock','bronze'),'napier':('Napier','bronze'),'mermaid':('Mermaid','green'),'triton':('Triton','green'),'armsm':('Royal arms','stone'),'relief0':('Battle panel 1','bronze'),'relief1':('Battle panel 2','bronze'),'relief2':('Battle panel 3','bronze'),'relief3':('Battle panel 4','bronze'),'cavell':('Edith Cavell','marble'),'eleanor':('Eleanor Cross','stone'),'capital':('Capital','bronze'),'boudwomen':('Boudicca and daughters','bronze'),'boudh':('Boudicca’s horse','bronze'),'eros':('Eros','bronze'),'richard':('Richard I','bronze'),'cromwell':('Cromwell','bronze'),'america':('America, Albert Memorial','marble'),'merchild':('Mother and children, fountain','green')}
def add(fig,key,bk,name,title,note,px=1100,q=82,**more):
    z=np.load(bk+'.npz');v,n,a,f,u=[z[name+'_'+k] for k in('v','n','a','f','uv')];lo=v.min(0);hi=v.max(0);c=(hi-lo).max()/65535;file=f'{fig}-{key}'
    b=np.array([len(v),len(f)],'<u4').tobytes()+np.concatenate([lo,[c]]).astype('<f4').tobytes()+np.round((v-lo)/c).astype('<u2').tobytes()+np.round(np.clip(u,0,1)*65535).astype('<u2').tobytes()+f.astype('<u2').tobytes()+np.round(n*127).astype('i1').tobytes()+np.round(np.clip(a,0,1)*255).astype('u1').tobytes();open(D+file+'.bin','wb').write(b)
    im=Image.open(bk+'.png').convert('L');im.thumbnail((px,px),Image.LANCZOS);im.save(D+file+'.webp',quality=q,method=5)
    L=json.load(open(D+'log.json')) if os.path.exists(D+'log.json') else [];F=next((x for x in L if x['id']==fig),None)
    if not F:F=dict(id=fig,name=FIG[fig][0],kind=FIG[fig][1],mid=[round(float(x),3) for x in (lo+hi)/2],size=round(float(np.linalg.norm(hi-lo)),3),yaw=20,stages=[]);L.append(F);L.sort(key=lambda x:list(FIG).index(x['id']))
    w=float(2*np.hypot(*np.abs(v[:,[0,2]]-((lo+hi)/2)[[0,2]]).T).max());F.update(mid=[round(float(x),3) for x in (lo+hi)/2],tall=round(max(float(hi[1]-lo[1]),F.get('tall',0)),3),wide=round(max(w,F.get('wide',0)),3),floor=round(float(lo[1]),3));F.update(more);s=dict(key=key,file=file,title=title,note=note,rng=float(z[name+'_r'][0]),tris=int(len(f)),bytes=len(b)+os.path.getsize(D+file+'.webp'));i=next((i for i,x in enumerate(F['stages']) if x['key']==key),None)
    if i is None:F['stages'].append(s)
    else:F['stages'][i]=s
    open(D+'log.json','w').write('[\n'+',\n'.join(json.dumps(x) for x in L)+'\n]\n');print(file,len(b)//1024,'+',os.path.getsize(D+file+'.webp')//1024,'KB')
if __name__=='__main__':add(*sys.argv[1:7])
