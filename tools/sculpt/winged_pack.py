# packs the two meshes of the Winged Figure (normal and headset) into the end of src/lm_jlewis.js, with its own soft shading
import sys,base64,struct,numpy as np,json
import winged as G
RODS=json.load(open('tools/sculpt/winged_rods.json'));out=[]
def soft(V,N,F,a):
    # the coarse shelter values are spread over the skin (same side only) until no ray noise is left
    from scipy.spatial import cKDTree
    a=np.clip(a,.3,1);T=cKDTree(V)
    for r in(.35,.25):
        b=np.empty_like(a)
        for i,j in enumerate(T.query_ball_point(V,r)):
            j=np.array(j);w=np.clip(N[j]@N[i],0,1)**2*np.exp(-((V[j]-V[i])**2).sum(1)/(r*r*.35));b[i]=(w*a[j]).sum()/max(w.sum(),1e-9)
        a=b
    return np.clip(.25+.95*a,.45,1)
for h in(.10,.24):
    r,l,_,_=G.build(h);V=np.r_[r['V'],l['V']];N=np.r_[r['N'],l['N']];F=np.r_[r['F'],l['F']+len(r['V'])];r2,l2,_,_=G.build(.3);VV=np.r_[r2['V'],l2['V']];FF=np.r_[r2['F'],l2['F']+len(r2['V'])]
    a=soft(V,N,F,G.ao(V,N,FF,VV,40));q=np.round((V-[4.3,0,37])*1000).astype(int);b=b''.join(struct.pack('<hhhbbbB',*map(int,q[i]),*[int(round(k*127)) for k in N[i]],int(a[i]*255)) for i in range(len(V)))+F.astype('<u2').tobytes();out.append((len(V),len(F),base64.b64encode(b).decode()));print(h,len(V),len(F),len(b),a.min().round(2),a.mean().round(2))
import re;p='src/lm_jlewis.js';js=open(p).read();new='// The two sheets of the Winged Figure as solved from the photographs (made by tools/sculpt/winged_pack.py): positions in mm on the Holles Street wall, normals, shade, triangles; r = rods.\nconst WING=['+','.join('{v:%d,t:%d,b:"%s"%s}'%(v,t,b,',r:'+json.dumps(RODS,separators=(',',':')) if i==0 else '') for i,(v,t,b) in enumerate(out))+'];\n'
open(p,'w').write(js[:js.index('// The two sheets of the Winged Figure')]+new)
