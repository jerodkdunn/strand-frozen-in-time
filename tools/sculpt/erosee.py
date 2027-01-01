from erosover import *
P=[np.load('../../mesh/%s.npz'%n) for n in('eros','eroshead','eroswl','eroswr')];o=np.cumsum([0]+[len(p['v']) for p in P]);z=dict(v=np.vstack([p['v'] for p in P]),f=np.vstack([p['f'].astype(int)+k for p,k in zip(P,o)]));Q=json.load(open('eros_pose.json'));sheet(z['v'].astype(float),z['f'].astype(int),Q['cams'],'eros_over',(60,61,59,64))
