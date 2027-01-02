# What each building in the borough is made of -> data/look.json {index:[style letter, floors, colour or 0]}. Order of trust: a style given by hand, mapped material, mapped colour,
# use and height, then the district's habit. Houses built as one row get one answer.  python3 -I tools/look.py
import os,sys,json,math,colorsys,numpy as np,shapely
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from streets import *
# the building habits of each district: centre, reach, shares of style letters
D=[('Belgravia',-1900,-1250,430,'N75 G8 V12 S5'),('Pimlico',-1050,-2250,560,'N66 V22 G8 D4'),('Knightsbridge',-2900,-1100,520,'V52 N26 S14 G8'),('South Kensington',-3700,-1250,480,'V46 N44 S6 G4'),('Bayswater',-4200,450,620,'N66 V22 G6 S6'),('Lancaster Gate',-3400,350,450,'N64 V20 G8 S8'),
 ('Paddington',-3500,900,420,'N34 V42 G14 M10'),('Westbourne',-4900,900,560,'N56 V34 G6 M4'),('Maida Vale',-4500,2000,650,'V52 N36 G6 D6'),('Little Venice',-3900,1350,380,'N72 V20 G8'),('West Kilburn',-5700,2100,650,'V84 G10 N6'),('St Johns Wood',-3000,2350,700,'N38 V34 G16 D12'),('Lisson Grove',-3100,1450,380,'V48 G26 D16 N10'),
 ('Marylebone',-1950,1000,520,'G48 V30 S12 N10'),('Portman',-2500,750,380,'G54 V22 N12 S12'),('Harley Street',-1500,900,350,'G46 V24 S22 N8'),('Fitzrovia',-1000,900,330,'G44 V34 S14 N8'),('Mayfair',-1950,-100,560,'V38 G26 S28 N8'),('Regent Street',-1130,250,230,'S72 V12 G10 N6'),('Soho',-800,350,360,'G46 V28 N14 S12'),
 ('St Jamess',-900,-330,360,'S50 G20 N14 D10 V6'),('Victoria',-1000,-1350,430,'V46 S22 D16 G10 N6'),('Westminster',-500,-1450,380,'G34 V34 S20 D12'),('Millbank',-350,-1950,420,'V50 D26 S12 G12'),('Covent Garden',-150,350,420,'V38 G32 S22 N8'),('Temple',620,150,300,'V44 S34 G22'),('Regents Park',-2100,2000,700,'N78 G12 V10')]
# streets whose fronts are known to be of a kind
ST_={'Regent Street':'S100','Piccadilly':'S78 V10 D12','Oxford Street':'S46 D20 V16 M18','Pall Mall':'S72 N16 V12',"St James's Street":'S56 V20 G10 D14',"St. James's Street":'S56 V20 G10 D14',"St. James's Square":'S36 G36 N16 V12','Victoria Street':'M62 D20 S10 V8','Portland Place':'S42 G26 N32','Park Lane':'S58 D22 V20',
'Aldwych':'S100','Kingsway':'S92 D8','Eaton Square':'N100','Eaton Place':'N100','Belgrave Square':'N100','Chester Square':'N100','Wilton Crescent':'S80 N20','Belgrave Place':'N100','Upper Belgrave Street':'N100','Lower Belgrave Street':'N80 G20','Eccleston Square':'N100','Warwick Square':'N100',"St George's Square":'N100',"St. George's Square":'N100','Cambridge Street':'N92 G8','Gloucester Street':'N90 G10','Sussex Street':'N92 G8','Warwick Way':'N80 V20','Belgrave Road':'N92 S8','Lupus Street':'N80 V20','Winchester Street':'N95 G5','Alderney Street':'N88 G12',
'Grosvenor Square':'V72 S28','Mount Street':'V96 S4','South Audley Street':'V80 S10 N10','Duke Street':'V74 S26','North Audley Street':'V70 S30','Brook Street':'G34 V26 S26 N14','Grosvenor Street':'V36 G26 S30 N8','New Bond Street':'S52 V26 G12 N10','Old Bond Street':'S62 V22 N16','Savile Row':'G56 S28 V16','Berkeley Square':'G44 S34 V12 N10','Curzon Street':'G44 V22 S22 N12',
'Harley Street':'G44 S26 V16 N14','Wimpole Street':'G46 S20 V20 N14','Wigmore Street':'S30 V40 G30','Cavendish Square':'G34 S46 N20','Portman Square':'G22 V40 D38','Manchester Square':'G70 S16 V14','Montagu Square':'G100','Bryanston Square':'G74 N26','Dorset Square':'G100','Gloucester Place':'G96 V4','Baker Street':'V36 G22 D26 S16','Marylebone High Street':'V72 G20 N8','Marylebone Road':'S36 V30 D18 N16',
'Carlton House Terrace':'N100','Cumberland Terrace':'N100','Chester Terrace':'N100','Park Crescent':'N100','Park Square East':'N100','Park Square West':'N100','York Terrace East':'N100','York Terrace West':'N100','Cornwall Terrace':'N100','Hanover Terrace':'N100','Sussex Place':'N100','Outer Circle':'N92 G8',
'Shaftesbury Avenue':'V64 S28 D8','Charing Cross Road':'V66 S20 D14','Old Compton Street':'G46 V34 N20','Dean Street':'G52 V26 N14 S8','Frith Street':'G58 V24 N18','Greek Street':'G58 V26 N16','Jermyn Street':'V40 S46 G14','Haymarket':'S70 V12 D18','Leicester Square':'V30 S34 M36','Coventry Street':'S60 V20 M20',
'Sussex Gardens':'N84 G16','Gloucester Terrace':'N100','Westbourne Terrace':'N100','Cleveland Square':'N100','Craven Hill':'N96 V4','Lancaster Gate':'N100','Leinster Gardens':'N100','Queensway':'V54 N30 D16','Porchester Terrace':'N76 V24','Bayswater Road':'N50 V30 D20','Westbourne Grove':'N58 V36 G6','Hyde Park Gardens':'N100','Sussex Square':'N100','Hyde Park Square':'N64 D36','Edgware Road':'V46 D26 M14 S14',
'Warwick Avenue':'N92 V8','Randolph Avenue':'N66 V34','Clifton Gardens':'N92 V8','Blomfield Road':'N100','Maida Avenue':'N80 V20','Elgin Avenue':'V92 N8','Maida Vale':'V86 D14','Lauderdale Road':'V100','Castellain Road':'V96 N4','Sutherland Avenue':'N56 V44','Hamilton Terrace':'N74 G26','Abbey Road':'V54 N34 D12','Prince Albert Road':'V56 D34 N10','Wellington Road':'V56 D44',
'Vincent Square':'V88 S12','Millbank':'S48 D32 M20','Horseferry Road':'S36 D30 M24 V10','Great Peter Street':'V54 G20 D26','Lord North Street':'G100','Smith Square':'G76 S24','Barton Street':'G100','Cowley Street':'G100','Queen Annes Gate':'G96 S4',"Queen Anne's Gate":'G96 S4','Petty France':'M40 D34 S26','Buckingham Palace Road':'S40 V24 D22 M14','Buckingham Gate':'N30 V40 S30','Grosvenor Gardens':'S88 V12','Grosvenor Place':'S72 N18 D10','Ebury Street':'G72 V14 N14','Knightsbridge':'V54 S34 D12','Sloane Street':'V70 S20 N10','Brompton Road':'V56 S26 N18','Montpelier Square':'N66 G34','Ennismore Gardens':'S30 N70','Rutland Gate':'N84 V16','Princes Gate':'N72 V28',"Prince's Gate":'N72 V28','Exhibition Road':'V50 N20 S30','Kensington Gore':'V84 N16','Fleet Street':'S52 V24 G12 D12','Chancery Lane':'V40 S30 D20 G10','Carey Street':'V60 S40','Strand':'S70 V14 G8 D8'}
def main():
    B=L('buildings');G=[Polygon(xy(q['p'][0])).buffer(0) for q in B];by={q['id']:i for i,q in enumerate(B)}
    rn=lambda i,k=0:((i*7919+k*104729+13)*2654435761%2**32)/2**32
    P0=np.array([d[1:3] for d in D],float);SGM=np.array([d[3] for d in D],float);WT=[{z[0]:float(z[1:]) for z in d[4].split()} for d in D]
    def habit(x,y):
        w=np.exp(-((P0[:,0]-x)**2+(P0[:,1]-y)**2)/(2*(SGM*.55)**2))+1e-9;w/=w.sum();o={}
        for a,t in zip(w,WT):
            for k,v in t.items():o[k]=o.get(k,0)+a*v
        return o
    def hue(c):
        try:r,g,b=[int(c[i:i+2],16)/255 for i in(1,3,5)]
        except Exception:return None
        h,s,v=colorsys.rgb_to_hsv(r,g,b);h*=360
        if c.upper() in('#778899','#000000'):return None          # the mapping tool's default greys say nothing
        if v>.86 and s<.13:return 'N'
        if s<.1:return 'S' if v>.5 else 'M'
        if h<24 or h>335:return 'R' if s>.3 else 'V'
        if h<62:return 'S' if v>.84 and s<.28 else 'Y' if v>.6 else 'V'
        return None
    # rows: neighbours that touch, of like height and size, were built together
    par=list(range(len(B)))
    def fd(a):
        while par[a]!=a:par[a]=par[par[a]];a=par[a]
        return a
    T=STRtree(G);AR=[g.area for g in G]
    for i,g in enumerate(G):
        if B[i].get('part_of') or not B[i].get('h') or AR[i]>420:continue
        for j in T.query(g.buffer(.4)):
            if j<=i or B[j].get('part_of') or not B[j].get('h') or AR[j]>420:continue
            if abs(B[i]['h']+(B[i].get('g') or 0)-B[j]['h']-(B[j].get('g') or 0))<1.7 and .55<AR[i]/max(1,AR[j])<1.8 and g.distance(G[j])<.4:par[fd(i)]=fd(j)
    grp={}
    for i in range(len(B)):grp.setdefault(fd(i),[]).append(i)
    SM={'brick':'B','stone':'S','plaster':'N','concrete':'M','glass':'M','metal':'M','wood':'V','timber_framing':'V'}
    HAND=json.load(open('tools/style.json')) if os.path.exists('tools/style.json') else {}
    from streets_known import K as K_;ST_.update({k:v for k,v in K_.items() if k not in ST_})
    R_=[(q['n'],g) for q,g in SG() if q.get('n') in ST_ and q['t']=='road'];RT=STRtree([g for _,g in R_]);out={}
    def onst(i):
        g=G[i];c=[(R_[k][1].distance(g),R_[k][0]) for k in RT.query(g.buffer(17))];return min(c) if c else (99,0)
    for r,ms in grp.items():
        c=np.mean([G[i].centroid.coords[0] for i in ms],0);h=habit(*c);w_=onst(r)
        if w_[0]<16:h={z[0]:float(z[1:]) for z in ST_[w_[1]].split()}
        vote={}
        for i in ms:
            q=B[i];m=SM.get(q.get('osm_facade_material'));u=hue(q.get('osm_facade_color') or '')
            if m:vote[m]=vote.get(m,0)+3
            if u:vote[u]=vote.get(u,0)+1.5
        k=max(vote,key=vote.get) if vote else None;k=None if k and w_[0]<16 and max(h.values())>90 and not SM.get(B[r].get('osm_facade_material')) else k;R=rn(r);brick={z:h.get(z,0)+.5 for z in'VG'}
        if k=='B':k='R' if R<brick['V']/sum(brick.values()) else 'Y'
        col=0
        if k=='R':s='V';col=[[144,94,76],[132,82,66],[152,106,82],[140,98,82]][int(rn(r,3)*4)]
        elif k=='Y':s='G' if R<.65 or h.get('G',0)>h.get('V',0) else 'V';col=[[164,144,112],[148,132,108],[134,114,92],[156,138,104]][int(rn(r,3)*4)]
        elif k in('S','N','M','V'):s=k
        else:
            t=sum(h.values());a=0
            for s,v in h.items():
                a+=v/t
                if R<a:break
        for i in ms:
            q=B[i];z=s;H=q.get('h') or 0;a=AR[i];cl=q.get('osm_class');fl=q.get('osm_num_floors');cc=col;big=a>900
            if not k and not(w_[0]<16 and max(h.values())>70):
                if cl in('office','commercial') and H>26 and big:z='D' if rn(i,2)<.4 else 'M' if rn(i,2)<.8 else 'S'
                elif cl=='apartments' and H>24 and z in'NG':z='V' if rn(r,4)<.7 else 'D'
                elif cl in('hospital','university','college','school') and a>500:z='V' if rn(i,2)<.55 else 'D' if rn(i,2)<.75 else 'M'
                elif cl=='hotel' and big:z='S' if rn(i,2)<.6 else 'V'
                elif cl in('industrial','warehouse','garages','garage','shed','parking','service'):z='V'
                if H>38 and z not in'SP':z='M';cc=0
                elif H>31 and big and z in'NG':z='M' if rn(i,2)<.5 else 'D';cc=0
            elif H>45 and z in'VGN' and not q.get('osm_facade_material'):z='M';cc=0
            if cl in('church','chapel','cathedral'):z='W'
            # small roofs behind the houses: plain brick
            if a<45 and H<7:z='G';cc=cc or [148,132,108]
            v=[z,fl if fl and 1<=fl<60 else 0,cc]
            if not PACK and str(i) in HAND:g=HAND[str(i)];v=[g[0],g[1] if len(g)>1 and g[1] else v[1],g[2] if len(g)>2 else 0]
            out[i+OFF]=v
    json.dump(out,open(PD+'look.json','w'),separators=(',',':'))
    import collections;print(len(out),collections.Counter(v[0] for v in out.values()),'rows',sum(len(m)>2 for m in grp.values()))
if __name__=='__main__':main()
