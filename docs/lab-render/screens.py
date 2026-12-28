from PIL import Image,ImageDraw
import math,random
random.seed(3)
def base(w,h): i=Image.new('RGB',(w,h),(6,13,24)); return i,ImageDraw.Draw(i)
i,d=base(1440,820)
d.rectangle((0,0,1440,34),fill=(14,26,44)); d.rectangle((0,34,230,820),fill=(9,19,34)); d.rectangle((1180,34,1440,820),fill=(9,19,34))
for k in range(16): d.rectangle((24+14*(k%3),70+k*38,24+14*(k%3)+random.randint(70,140),78+k*38),fill=(52,78,112))
for x in range(230,1180,40): d.line((x,34,x,820),fill=(12,24,42))
for y in range(34,820,40): d.line((230,y,1180,y),fill=(12,24,42))
# wireframe flange, isometric
cx,cy=700,430
def P(r,a,z): x=r*math.cos(a);y=r*math.sin(a);return(cx+(x-y)*.82,cy+(x+y)*.44-z)
col=(110,170,255)
for r,z in((270,0),(270,50),(150,50),(150,190),(110,190),(110,50),(60,0)):
    d.line([P(r,2*math.pi*k/120,z) for k in range(121)],fill=col,width=2)
for k in range(48):
    a=2*math.pi*k/48; d.line([P(270,a,0),P(270,a,50),P(150,a,50),P(150,a,190),P(110,a,190)],fill=(48,92,160),width=1)
for k in range(8):
    a=2*math.pi*k/8+.2; q=[(P(210,a,50)[0]+22*math.cos(t/10*math.pi),P(210,a,50)[1]+12*math.sin(t/10*math.pi)) for t in range(21)]; d.line(q,fill=(200,225,255),width=2)
d.line((430,700,970,700),fill=(230,238,250),width=2)
for k in range(9): y=80+k*46; d.rectangle((1206,y,1290,y+8),fill=(70,98,136)); d.rectangle((1320,y-4,1412,y+14),fill=(18,36,60))
d.rectangle((1206,560,1412,600),fill=(0,87,217)); i.save('s1.png')
i,d=base(360,180); d.rectangle((20,24,150,40),fill=(80,120,180)); d.rectangle((20,80,340,96),fill=(24,44,74)); d.rectangle((20,80,236,96),fill=(55,125,255))
for k in range(3): d.rectangle((20+k*110,124,110+k*110,156),fill=(20,40,66))
i.save('s2.png')
i,d=base(640,416)
for x in range(0,640,64): d.line((x,0,x,416),fill=(20,38,58))
for y in range(0,416,52): d.line((0,y,640,y),fill=(20,38,58))
d.line([(x,150+70*math.sin(x/38)) for x in range(640)],fill=(90,190,255),width=5)
d.line([(x,290-(60 if (x//70)%2 else 0)) for x in range(640)],fill=(255,190,70),width=5)
i.save('s3.png')
