"""Six figures seen with the lens of a street photograph. python crowd_match.py folder_of_photos : writes cams.json and out/match_*.jpg (photo with the head blurred | the figure | its outline on the photo).
Each camera: which way it looks at the walker (yaw, 0 from the front, 90 from the walker's left), how high and how far it stands; the scale is set by the crown and the soles."""
import sys,json
from crowd_dress import *
from PIL import ImageFilter,ImageDraw
S='Stratford_Town_Centre_Link_pedestrain_crossing_Westfield_shopping_centre_London_England_%s.jpg'
# photo, crop (x0,y0,x1,y1 as shares), crown and soles as shares of the crop, middle of the hips, yaw, distance, camera height
M=dict(backpacker=('02',(.43,.34,.67,.85),.105,.915,.42,88,7,1.5),puffer=('14',(.32,.45,.70,.92),.07,.90,.50,-104,7,1.5),dress=('03',(.60,.37,.82,.88),.115,.92,.47,88,7,1.5),hijabi=('10',(.58,.45,.80,.93),.095,.905,.45,94,7,1.5),traveller=('04',(.48,.21,.77,.97),.075,.905,.45,-90,7,1.5),waiting=('12',(.36,.42,.54,.89),.105,.915,.45,-84,7,1.5))
def go(folder,names):
    cams={}
    for n,(k,b,top,low,mid,yaw,dist,eye) in M.items():
        cams[n]=dict(photo=(S%k).replace('_',' '),crop=b,crown=top,soles=low,middle=mid,yaw=yaw,distance=dist,camera_height=eye)
        if names and n not in names or not os.path.exists(CACHE+n+'.pkl'):continue
        im=Image.open(folder+'/1920_ain_crossing_Westfield_shopping_centre_London_England_%s_jpg.jpg'%k).convert('RGB');W,H=im.size;c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H)));HH=900;c=c.resize((int(c.width*HH/c.height),HH),Image.LANCZOS).point(lambda v:int(255*(v/255)**.65))
        D=pickle.load(open(CACHE+n+'.pkl','rb'));p=D['parts'];fn=ROOT+'mesh/crowd_'+n+'.npz'
        if os.path.exists(fn) and os.path.getmtime(fn)>os.path.getmtime(CACHE+n+'.pkl'):z=np.load(fn);m={q:z[q+'0'] for q in('v','f','n','a','g','ex')}
        else:m=dict(v=np.vstack([q['v'] for q in p]),f=np.vstack([q['f']+a for q,a in zip(p,np.cumsum([0]+[len(q['v']) for q in p]))]),n=np.vstack([q['n'] if q['n'] is not None else normals(q['v'],q['f']) for q in p]),g=np.concatenate([np.full(len(q['v']),q['g']) for q in p]),ex=np.vstack([q['ex'] for q in p]),a=None)
        v=m['v'];tall=v[:,1].max();h=tall/(low-top);cy=tall-(.5-top)*h;r=axes(yaw,0)[0];hip=v[(v[:,1]>.50*tall)&(v[:,1]<.56*tall)&np.isin(m['g'],(LEGS,OUTER))]@r;cx=(hip.min()+hip.max())/2-(mid-.5)*h*c.width/HH;at=r*cx+V(0,cy,0);pitch=math.degrees(math.atan2(eye-cy,dist))
        s=shoot(v,m['f'],m['n'],colour(m,D['P']),dict(yaw=yaw,pitch=pitch,at=at,h=h,dist=dist),W=c.width,H=HH,ao=m['a'],sun=(.55*(1 if yaw>0 else -1)*-1,.6,.5),cull=1);q=np.abs(np.asarray(s).astype(int)-np.asarray(s)[2,2]).sum(2)>12;e=q^(np.roll(q,2,0)&np.roll(q,-2,0)&np.roll(q,2,1)&np.roll(q,-2,1)&q)
        bl=c.copy();y0=int(HH*(top-.01));hh=int((low-top)*HH*.158);hx=int(c.width*mid);w_=int(hh*1.6);
        box=(max(0,hx-w_),y0,min(c.width,hx+w_),y0+hh);mk=Image.new('L',c.size,0);ImageDraw.Draw(mk).rounded_rectangle(box,20,fill=255);bl.paste(c.filter(ImageFilter.GaussianBlur(19)),(0,0),mk.filter(ImageFilter.GaussianBlur(5)))
        o=np.asarray(bl).copy();o[e]=(255,210,0);T=Image.new('RGB',(c.width*3,HH))
        for i,j in enumerate((bl,s,Image.fromarray(o))):T.paste(j,(i*c.width,0))
        T.save(ROOT+f'out/match_{n}.jpg',quality=88)
    json.dump(cams,open(ROOT+'cams.json','w'),indent=1)
go(sys.argv[1],sys.argv[2:])
