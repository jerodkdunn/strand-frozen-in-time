# carved stone in open daylight: lift the occlusion stored with the shallow reliefs, then pack again. Safe to repeat.  soft.py name...
import numpy as np,sys
F=.40
for n in sys.argv[1:]:
    p=f'mesh/{n}.npz';z=dict(np.load(p));was=float(z['soft'][0]) if 'soft' in z else 1.
    z['a']=(1-F/was*(1-z['a'])).astype(np.float32);z['soft']=np.array([F]);np.savez_compressed(p,**z);print(n,np.percentile(z['a'],[2,50]).round(2))
