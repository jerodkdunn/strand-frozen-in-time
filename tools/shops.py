# Real businesses -> clean fascia names at their surveyed positions (Overture places).
import re,math
from shapely.geometry import Point
from shapely.strtree import STRtree
JUNK=re.compile(r'hotel|theatre|theater|house\b|clearance|station|event|agency|\bltd|limited|\bllc|service|online|\.com|consult|massage|escort|luggage|group|studio|school|academy|office|apart|property|tours?\b|ticket|repair|clean|penthouse|delivery|rental|vegan street|counter|psychic|parlour|roofing|management|dental|holloway bank|hdfc|breadline|health clinic|ramsbury|topshop|lewin|tesco bank|costa express|stage|the mall|elite|atleastly|xi home|algae|jubilee|empresa|closed|crypt|eno$|admiralty bar|cream dream|fig tree|shack|kclsu|meat market|fossils|urmi|lash|shoprc|stereo|pancs|plaza khao|eternity|breadline|benjys|sainsburys local$|macdonalds|\bmcd\b|3 henrietta|joafra|prima|cashmere|wild monkey|colou?r company|yhim|crepes|cut & grind|gluten|radio|e-one|bristol &|peak$|stranded in|^fashion|paper & script|american bar|^wolfox|links of|cellar door|greene king|gail keenan|bellafera|pretty willow|silver cross|doughnation|ted.s groom|cold & press|hebe hair|gaardz|restaurant 1890|casa manolo',re.I)
KEEP=re.compile(r'^(pret|tesco express|costa$|caff|starbucks|boots|waterstones|sainsbury.s local|co-op|m&s|mcdonald|burger king|greggs|leon|itsu|wasabi|five guys|three$|ee$|ryman|nando|pizza|prezzo|superdrug|wagamama|gail|hotel choc|twinings|patisserie|black sheep|honest|robert dyas|vodafone|o2|bill|c[oô]te|flat iron|apple c|h&m|the body|rituals|watchhouse|zizzi|bella|franco|the coal hole|savoy tap|lyceum tav|the wellington|the harp|sherlock|the chandos|halfway|garrick arms|the marquis|nell gw|the admiralty|barclays|lloyds|natwest|halifax|nationwide|coutts|drummonds|specsavers|cards galore|stanley gib|a\. h\. bald|the ivy|balthazar|frog|savoy grill|simpson|subway|tgi|smith & w|sticks|din tai|the real greek|thai sq|joe allen|christopher|london camera|itsu|itsu$|pizzaexpress|mulberry|burberry|the north face|chequers|hoka|oakley|hackett)',re.I)
FIX=[(r'^Pret A Manger.*','Pret A Manger'),(r'^GREGGS','Greggs'),(r'^Nandos.*',"Nando's"),(r'^Wagamama.*','wagamama'),(r'^Ryman.*','Ryman'),(r'^Prezzo.*','Prezzo'),(r'^Hotel Chocolat.*','Hotel Chocolat'),(r'^GAIL.*','GAIL’s Bakery'),(r'^Vyta.*','Vyta'),(r'^The Chandos.*','The Chandos'),(r'^Three$','Three'),(r'^Royal Bank.*','Drummonds'),(r'^itsu|^Itsu','itsu'),(r'^Simpson.*','Simpson’s in the Strand'),(r'^Ole & Steen.*','Ole & Steen'),(r'^SOHO Coffee.*','Soho Coffee'),(r'^Halfway.*','Halfway to Heaven'),(r'^Black Sheep.*','Black Sheep Coffee'),(r'^T\.? ?G\.? ?I.*','TGI Fridays'),(r'^Tortilla.*','Tortilla'),(r'^Bancone.*','Bancone'),(r'^Barclays.*','Barclays'),(r'^Nationwide.*','Nationwide'),(r'^Franco Manca.*','Franco Manca'),(r'^Colonel Saab.*','Colonel Saab'),(r'^Eneko.*','Eneko Basque'),(r'^Haxells.*','Haxells'),(r'^M&S.*','M&S Foodhall'),(r'^Lloyds.*','Lloyds Bank'),(r'^The Real Greek.*','The Real Greek'),(r'^A\. H\..*','A.H. Baldwin & Sons'),(r'^Oche.*','Oche'),(r'^Notes.*','Notes Coffee'),(r'^Smith & W.*','Smith & Wollensky')]
GOOD=('restaurant','cafe','coffee','shop','store','pub','bar','bakery','pharm','gift','book','clothing','salon','grocer','market','food','beauty','eatery','bistro','retail','apparel','ice_cream','dessert','bank')
# places the survey pins inside a neighbour or leaves out: name, x, y
EXTRA=[('Nell Gwynne Tavern',-13.5,49.6),('Tesco Express',-313,-282),('Tesco Express',-306,-283.5),('Pret A Manger',-416,-272),('Caffè Nero',-405,-279),('Waterstones',-299,-244),('Garrick Arms',-326,-292),('Co-op Food',-257,-168),('Drummonds',-357,-309),('Twinings',352,226),('Prezzo',-296,-234),('The Coal Hole',88,68),('Halfway to Heaven',-264,-160)]
def clean(n):
    n=re.split(r' - | \| |, ',n)[0]
    for a,b in FIX: n=re.sub(a,b,n)
    if n.startswith('Simpson'): return n
    return re.sub(r'( Covent Garden.*| London.*| Strand| Charing Cross.*|\.)$','',n).strip() or n
def shops(places,B,REG):
    E=[]
    for b in B:
        if b['hero']: continue
        c=list(b['g'].exterior.coords)
        for i,e in enumerate(b['e']):
            if e==2: E.append((b,c[i],c[i+1]))
    from shapely.geometry import LineString
    L=[LineString(e[1:]) for e in E];T=STRtree(L)
    C=[(n,x,y,3,8 if re.match('Tesco|Water|Co-op|Drum',n) else 7) for n,x,y in EXTRA]
    for r in places.itertuples():
        n=r.nm
        if not n or not REG.contains(r.g) or r.g.geom_type!='Point' or len(n)>38: continue
        cat=r.basic_category if isinstance(r.basic_category,str) else '';k=bool(KEEP.match(n))
        if JUNK.search(n) and not k: continue
        if not k and (r.confidence<.9 or not any(g in cat for g in GOOD)): continue
        n=clean(n)
        if len(n)>24 or not n or ord(max(n))>0x2122: continue
        C.append((n,r.g.x,r.g.y,1+r.confidence if k else r.confidence,7 if re.search('restaurant|cafe|coffee|pub|bar|bakery|bistro|eatery|dessert|ice',cat) else 9 if re.search('cloth|fashion|apparel|shoe|jewel',cat) else 8))
    C.sort(key=lambda c:(-c[3],c[0],c[1]));seen=[];cnt=0
    for b in B: b['sg']=[]
    for n,x,y,s,kind in C:
        if s<3 and any(m==n and abs(x-a)+abs(y-c)<45 for m,a,c in seen): continue
        P=Point(x,y);best=None
        for k in T.query(P.buffer(14)):
            d=L[k].distance(P);b=E[k][0]
            if not b['g'].buffer(.6).contains(P): d+=2.5
            if best is None or d<best[0]: best=(d,k)
        if not best or best[0]>14: continue
        b=E[best[1]][0]
        if len(b['sg'])>=24: continue
        q=L[best[1]].interpolate(L[best[1]].project(P));b['sg'].append([n,round(q.x*10),round(q.y*10),kind]);seen.append((n,x,y));cnt+=1
    print('shops',cnt)

# public buildings and hotels: only their named shops get shopfronts
FORMAL=[(-16,48.5),(-3,55),(-17,72),(-35,50),(-49.5,86),(-30,79),(-286,-172),(-185,-185),(113,133),(140,80),(125,45),(95,65),(191,205),(232,215),(-24,28),(16,50),(-265,10),(230,300),(255,315),(205,292),(-319,151),(-306,50),(205,270),(400,235),(330,260),(300,240),(-180,-200),(465,275),(-333,-350),(-370,-315),(430,300)]
def formal(B):
    for x,y in FORMAL:
        b=min((b for b in B if not b['hero']),key=lambda b:b['g'].distance(Point(x,y)))
        if b['g'].distance(Point(x,y))<12: b['fm']=1
# street nameplates: wherever a street-facing wall ends at a corner, name the street it faces
def plates(roads,B,REG):
    from shapely.geometry import LineString
    import math
    R=[(r.g,'Lancaster Place' if r.nm=='Waterloo Bridge' else r.nm) for r in roads.itertuples() if r.nm and r.subtype=='road' and r.g.intersects(REG)];T=STRtree([g for g,_ in R]);out=[]
    def street(x,y):
        P=Point(x,y);c=[(R[k][0].distance(P),R[k][1]) for k in T.query(P.buffer(17))];return min(c) if c else (99,'')
    for b in B:
        if b['hero'] or not REG.buffer(-15).contains(b['g'].centroid): continue
        c=list(b['g'].exterior.coords)
        for i,e in enumerate(b['e']):
            p,q=c[i],c[i+1];L=math.dist(p,q)
            if e!=2 or L<5.5: continue
            t=((q[0]-p[0])/L,(q[1]-p[1])/L);n=(t[1],-t[0])
            for s,o in((1.3,-7),(L-1.3,L+7)):
                m=(p[0]+t[0]*s+n[0]*3,p[1]+t[1]*s+n[1]*3);d,nm=street(*m)
                w=(p[0]+t[0]*o-n[0]*6,p[1]+t[1]*o-n[1]*6);d2,n2=street(*w)
                if d>14 or not nm or len(nm)>24 or not n2 or n2==nm or d2>9 or any(b2['g'].contains(Point(p[0]+t[0]*o*1.0-n[0]*1.5,p[1]+t[1]*o-n[1]*1.5)) for b2 in B if b2['g'].distance(Point(w))<12): continue
                x,y=p[0]+t[0]*s,p[1]+t[1]*s
                if any(a==nm and math.dist((u/10,v/10),(x,y))<13 for a,u,v in out): continue
                out.append([nm,round(x*10),round(y*10)])
    return out
