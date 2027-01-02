"""What the garden statues share: the loft and fold brushes of koreatools without its table of cameras."""
import sys,types
if 'koreacam' not in sys.modules:
    q=types.ModuleType('koreacam');q.U=q.T=q.ray=None;q.CAM={};sys.modules['koreacam']=q
from koreatools import loft,fold,nrm,ss
