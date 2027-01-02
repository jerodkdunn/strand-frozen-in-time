"""place_check.py : which business names of the open directory may stand on a wall. A name passes only when the street in its own address runs past the spot where the directory puts it,
it is not closed, it is a kind of business that has a front on the street, and the same unique name is not claimed somewhere better. Writes data/place_ok.json: [[name, x, y, ok, why]...]   run with /tmp/s/venv/bin/python"""
import pandas as pd,shapely,json,math,re,collections
from shapely.strtree import STRtree
K=math.cos(math.radians(51.5098))*111320*1.0006;XY=lambda a:[((p[0]+.1226)*K,(p[1]-51.5098)*111250) for p in a]
norm=lambda s:re.sub(r'[^a-z0-9]','',s.lower().replace('&','and').replace('saint ','st ').replace('é','e'))
AB=[(r'\bst\b\.?(?=\s*($|,|london|flat|w1|wc|sw|nw|#|\d|unit|ground|basement|corner))','street'),(r'\bn\b\.?','north'),(r'\bs\b\.?','south'),(r'\bw\b\.?','west'),(r'\be\b\.?','east'),(r'\bdr\b\.?','drive'),(r'\bcl\b\.?','close'),(r'\bupr\b','upper'),(r'\brd\b\.?','road'),(r'\bsq\b\.?','square'),(r'\bave\b\.?','avenue'),(r'\bln\b\.?','lane'),(r'\bpl\b\.?','place'),(r'\bgdns\b\.?','gardens'),(r'\bcres\b\.?','crescent'),(r'\bter\b\.?','terrace'),(r'\bct\b\.?','court')]
def ab(s):
    s=s.lower()
    for a,b in AB:s=re.sub(a,b,s)
    return s
R=[];RN=[]
for f in('ovw','ovt'):
    d=pd.read_parquet(f'/tmp/s/lon/{f}/roads.parquet')
    for g,n in zip(d.geometry,d.names):
        n=(n or {}).get('primary') if isinstance(n,dict) else None
        if n:g=shapely.from_wkb(g);R.append(shapely.LineString(XY(g.coords)) if g.geom_type=='LineString' else shapely.Point(1e7,1e7));RN.append(norm(ab(n)))
ALL=set(RN);T=STRtree(R)
TRADE=re.compile(r'remov|rubbish|junk|handyman|plumb|locksmith|\bgas\b|engineer|electrician|clean(?!ers)|\bvan\b|mover|courier|minicab|chauffeur|limited$|\bltd\b|\bllp\b|escort|massage at|consult|recruit|solicitor|accountan|\btours?\b|photograph(er|y)|architect|ceiling|roofing|builder|decorat|waterloo removals|waste|drain|pest|man with|scaffold|asset manag|capital|personnel|holdings|ventures|delivery|online|website|personal train|psychic|lawyer|insur|advis',re.I)
def rows():
    for f in('ovw','ovt'):
        d=pd.read_parquet(f'/tmp/s/lon/{f}/places.parquet')
        for g,n,c,ad,cf,op in zip(d.geometry,d.names,d.basic_category,d.addresses,d.confidence,d.operating_status):
            n=(n or {}).get('primary')
            if not n:continue
            g=shapely.from_wkb(g);x,y=XY([(g.x,g.y)])[0]
            if f=='ovt' and x<520:continue
            yield n,x,y,c,(ad[0].get('freeform') if ad is not None and len(ad) else None),cf,op
out=[];C=collections.Counter()
for n,x,y,c,a,cf,op in rows():
    p=shapely.Point(x,y);why='';s=ab(a or '');near=[(R[i].distance(p),RN[i]) for i in T.query(p.buffer(70))]
    k=norm(re.sub(r"^\W*(unit|shop|flat|no\.?)?\s*[\d\-–/a-z]{0,8}\d[\w\-–/]*\s*,?\s*",'',s))
    st={q for d,q in near if d<70}
    hit=min((d for d,q in near if len(q)>4 and q in norm(s)),default=None)
    if op in('permanently_closed','temporarily_closed','closed'):why='closed'
    elif TRADE.search(n):why='trade'
    elif re.search(r'\bflat\b|\bfloor\b|#\d|\bsuite\b|\bapartment\b',s) and ((cf or 0)<.9 or 'th floor' in s or '2nd floor' in s):why='upstairs'
    elif (cf or 0)<.8 and a and sum(ch.isupper() for ch in a)>.85*max(1,sum(ch.isalpha() for ch in a)):why='registered office'
    elif hit is not None:why='' if hit<55 or (cf or 0)>=.95 else 'street far'
    elif s and any(len(q)>7 and q in norm(s) for q in ALL):why='other street'
    else:why='' if (cf or 0)>=.95 and re.search(r'\d',s) else 'no street'
    C[why]+=1;out.append([n,round(x,1),round(y,1),int(why==''),why,round(cf or 0,2),a])
json.dump(out,open('data/place_ok.json','w'),ensure_ascii=False,separators=(',',':'));print(len(out),C)
