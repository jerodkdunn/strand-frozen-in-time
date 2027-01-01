"""The three presidents of Grosvenor Square: Roosevelt (Reid Dick, 1948), Eisenhower (Dean, 1989), Reagan (Fagan, 2011).
python presidents.py [fdr] [ike] [reagan]   builds them one after another at full fineness and writes mesh/b_pres_*, dist/fig_pres_*{,-lo}
Each has its own file (pres_fdr.py ...); pres_cam.py matches cameras, pres_kit.py is the clay, pres_head.py the heads, pres_fig.py puts the parts
together and makes the two light meshes, pres_more.py holds the further photographs. Q=1.5 in the environment gives a quicker, coarser look."""
import os,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__))
if __name__=='__main__':
    for n in sys.argv[1:] or ('fdr','ike','reagan'):subprocess.run([sys.executable,os.path.join(D,f'pres_{n}.py'),'pack'],cwd=D,env={'Q':'1.0',**os.environ},check=True)
