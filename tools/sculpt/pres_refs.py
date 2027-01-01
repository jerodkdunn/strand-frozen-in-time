"""The photographs' cameras and what was read off them (pixels in refs/wm)."""
from pres_kit import *
def crop(ox,oy,k,d):return {n:(ox+u/k,oy+v/k) for n,(u,v) in d.items()}
# ---- Reagan, photograph 28: from below his left front, about 11 m off, a short telephoto
R28=Cam(28,(1920,2880),12,7.2,-.03,6500,0,12,0)
R28.fit([(0,0,.05),(0,1.83,.05),(0,.9,0)],[(835,2765),(858,960),(840,1900)],{5:(12,8)},free=(4,5,6))
LR28=crop(740,930,5,{'glab':(555,500),'nasion':(560,580),'tip':(555,745),'subn':(545,830),'ala.R':(450,785),'ala.L':(650,790),'lipu':(520,935),'mouth':(515,968),'corner.R':(345,965),'corner.L':(715,985),'lipl':(505,1030),'crease':(505,1072),'chinb':(480,1175),
 'eyei.R':(480,620),'eyei.L':(630,625),'eyeo.R':(292,640),'eyeo.L':(830,655),'browi.R':(505,520),'browi.L':(610,520),'browm.R':(390,512),'browm.L':(730,515),'browo.R':(275,580),'browo.L':(848,595),'eart.R':(125,748),'earl.R':(195,1030),'eart.L':(1035,750),'earo.L':(1078,800),'earl.L':(945,1055)})
# ---- Roosevelt, photograph 35 right half: 30 m off with a long lens; left half: closer, from his right
F35=Cam(35,(1920,1429),0,19.5,-1.85,11800,0,8,0)
F35.fit([(0,0,.08),(0,1.86,.05),(0,.9,0)],[(1495,1322),(1522,216),(1508,790)],None,free=(4,5,6))
LF35=crop(1400,190,4,{'hair':(478,165),'glab':(490,300),'nasion':(487,345),'tip':(480,458),'subn':(480,505),'ala.R':(432,480),'ala.L':(530,480),'lipu':(482,535),'mouth':(480,548),'corner.R':(408,548),'corner.L':(550,552),'lipl':(480,578),'crease':(480,596),'chinb':(485,690),
 'eyei.R':(455,368),'eyei.L':(520,368),'eyeo.R':(365,368),'eyeo.L':(620,378),'browi.R':(465,318),'browi.L':(518,316),'browm.R':(405,308),'browm.L':(575,310),'browo.R':(350,345),'browo.L':(636,350),'eart.R':(256,440),'earl.R':(285,565),'eart.L':(714,430),'earl.L':(678,580),'jowl.R':(330,620),'jowl.L':(632,620)})
