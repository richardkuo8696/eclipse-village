# 其餘身分的人物：共用身體、頭髮、手、背景
from face import *
X=384
SK={'fair':('#e8b498','#b0705e','#5a2c40','#ffe6d0'),'tan':('#c98a66','#93543f','#4a2222','#f6c493'),'rosy':('#dca083','#a86450','#54262c','#ffdcc0'),'deep':('#9a6244','#643826','#2c1416','#d49a70')}
def wall(D,B,r,a='#120d16',b='#3a2624',dark='#0a0609'):
    B.append('<rect width="768" height="1152" fill="%s"/>'%a)
    for i in range(9):
        x=i*96+r.uniform(-6,6);B+=[path(poly([(x,0),(x+92,0),(x+92,H),(x,H)]),mix(b,a,r.random()*.5))]+[line([(x+r.uniform(8,84),r.uniform(-50,900)),(x+r.uniform(8,84),r.uniform(200,1152))],a,1.6,opacity='.5') for _ in range(5)]+[line([(x+93,0),(x+93,H)],dark,6)]
def roofs(D,B,r,cols=('#0c1434','#111c44'),base=760):
    for lay,c in enumerate(cols):
        x=-60
        while x<800:
            w=r.uniform(120,190);h=r.uniform(150,260);y=base+lay*70-r.uniform(0,70);B.append(path(poly([(x,1152),(x,y),(x-14,y),(x+w/2,y-h*.7),(x+w+14,y),(x+w,y),(x+w,1152)]),c));B.append(line([(x-14,y),(x+w/2,y-h*.7)],'#6a86d0',2.5,opacity='.5'))
            for k in(.3,.66):B.append('<rect x="%s" y="%s" width="24" height="34" rx="11" fill="#ffc860" opacity="%.2f"/>'%(f(x+w*k-12),f(y+24),r.uniform(.6,1)))
            x+=w+r.uniform(-10,24)
def neck(D,B,sk):
    b,d,dp,h=SK[sk];D.append(lg('nk',300,0,470,0,[(0,d),(.55,b),(1,mix(b,h,.4))]));B.append(path(sm([(316,520),(452,520),(454,650),(490,700),(384,800),(278,700),(314,650)]),'url(#nk)'));B.append(blur(12,[path(sm([(300,560),(468,560),(452,646),(384,684),(316,646)]),dp,opacity='.85')]))
def body(D,B,r,c,fold=('#0a0a14','#ffffff'),id='bd'):
    D.append(lg(id,40,0,740,0,[(0,mix(c,'#000000',.55)),(.4,c),(.72,mix(c,'#ffffff',.14)),(1,mix(c,'#000000',.45))]))
    B.append(path(sm([(384,600),(276,632),(160,690),(66,800),(14,980),(-30,1200),(798,1200),(754,980),(702,800),(608,690),(492,632)]),'url(#%s)'%id))
    B.extend(folds(r,(mix(c,'#000000',.75),mix(c,'#ffffff',.5)),[[(176,720),(150,880),(112,1040),(100,1150)],[(110,800),(70,960),(40,1120)],[(600,720),(630,880),(660,1040),(668,1150)],[(660,800),(710,960),(730,1120)],[(262,900),(240,1020),(240,1150)],[(506,900),(530,1020),(530,1150)]],22))
def shirt(B,r,c='#e8dcc8',btn='#8a6a4a'):
    B.append(path(sm([(306,672),(462,672),(492,860),(470,1190),(298,1190),(276,860)]),c));B.extend(folds(r,(mix(c,'#1a1020',.6),'#ffffff'),[[(320,800),(332,940),(322,1100)],[(446,800),(434,940),(446,1100)]],12));B.append(line([(384,800),(384,1160)],mix(c,'#1a1020',.45),3))
    if btn:
        for i in range(6):B+=[ell(384,846+i*62,8,8,btn),ell(382,843+i*62,4,4,mix(btn,'#ffffff',.6))]
def points(B,c):   # 襯衫領子
    for s in(-1,1):B.append(blur(4,[path(poly([(X+s*70,644),(X+s*4,742),(X+s*70,806),(X+s*104,690)]),'#0a0610',opacity='.6')]));B.append(path(poly([(X+s*72,636),(X+s*2,734),(X+s*66,796),(X+s*102,676)]),c if s>0 else mix(c,'#2a2040',.22)))
def lapels(B,c,edge,w=1):
    for s in(-1,1):
        p=[(X+s*76,640),(X+s*150,622),(X+s*206,700),(X+s*180,800),(X+s*196,830),(X+s*112,1010),(X+s*88,1190),(X+s*58*w,1190),(X+s*84*w,900)]
        B.append(blur(7,[path(sm(p,True,9),'#05030a',opacity='.6')]));B.append(path(sm(p,True,9),mix(c,'#ffffff',.10 if s>0 else -.0) if s>0 else mix(c,'#000000',.22)));B.append(line([(X+s*150,624),(X+s*204,702),(X+s*179,800),(X+s*194,830),(X+s*111,1008),(X+s*88,1180)],edge,4))
def fist(B,x,y,k,sk,s,cuff,n=4):
    """握住東西的手：四根手指橫握；s＝手背在哪一側"""
    b,d,dp,h=SK[sk];q=[path(sm([(s*30,-70),(s*84,-60),(s*104,10),(s*92,86),(s*30,84)]),d),blur(7,[ell(s*70,0,24,50,b,opacity='.8')])]
    for i in range(n):
        yy=-52+i*35;p=[(s*72,yy-3),(s*20,yy-7),(-s*36,yy+3)];q+=[blur(4,[line([(a,c+8) for a,c in p],'#1a0a10',28,opacity='.5')]),line(p,dp,34),line(p,mix(b,d,.3),31),blur(4,[line([(a,c-7) for a,c in p],h,10,opacity='.7')]),ell(-s*40,yy+1,8,9,'#eec0a8'),line([(s*16,yy-20),(s*20,yy-2)],dp,1.8,opacity='.6')]
    q+=[path(sm([(s*58,66),(s*118,30),(s*190,180),(s*220,330),(s*40,340),(s*30,180)]),cuff),path(sm([(s*44,78),(s*112,22),(s*128,50),(s*58,110)]),mix(cuff,'#ffffff',.25))];q+=folds(random.Random(2),(mix(cuff,'#000000',.7),mix(cuff,'#ffffff',.5)),[[(s*90,90),(s*120,190),(s*110,310)]],14)
    B.append(g(q,transform='translate(%s %s) scale(%s)'%(x,y,k)))
def shorthair(B,r,C,messy=8,n=280,lit=1,back=True):
    if back:B.insert(len(B),path(sm([(384,196),(270,214),(228,300),(236,420),(268,490),(500,490),(532,420),(540,300),(500,214)]),C[0]))
def fringe(B,r,C,messy=8,n=280,part=-30,length=1,side=1):
    """瀏海：從分線往兩邊"""
    p=X+part;L=length;gd=[[(p-4,214),(p-60,190),(X-122,240),(X-142,320),(X-134,320+80*L)],[(p-4,210),(p-50,196),(X-98,240),(X-116,290),(X-118,290+66*L)],[(p-2,208),(p-34,204),(X-70,236),(X-84,274),(X-92,274+34*L)],[(p,208),(p-6,216),(X-34,240),(X-40,264),(X-46,268+22*L)],[(p,208),(p+24,206),(X+24,236),(X+34,262),(X+38,266+22*L)],[(p+2,208),(p+60,196),(X+70,232),(X+88,270),(X+94,274+34*L)],[(p+4,210),(p+90,190),(X+108,236),(X+124,290),(X+122,290+66*L)],[(p+4,214),(p+110,184),(X+130,240),(X+146,320),(X+136,320+80*L)]]
    B.extend(hair(gd,n,C,15,r,messy,lambda q,z:(.15+.55*(q if side>0 else 1-q)+.3*z.random())))
def longhair(B,r,C,y1=800,side=1,n=170,w=14,out=0):
    for s in(-1,1):
        gd=[[(X+s*2,206),(X+s*46,214),(X+s*98,268),(X+s*122,360),(X+s*(120+out*.3),470),(X+s*(134+out*.6),(470+y1)/2),(X+s*(120+out),y1)],[(X+s*2,204),(X+s*70,204),(X+s*128,280),(X+s*142,390),(X+s*(142+out*.3),520),(X+s*(164+out*.7),(520+y1)/2),(X+s*(158+out),y1+30)]];B.extend(hair(gd,n,C,w,r,4,lambda q,z,s=s:(.75 if s==side else .42)*(.3+.7*z.random())))
def backhair(B,r,C,y1=840,out=20):
    for s in(-1,1):B.extend(hair([[(X+s*20,226),(X+s*96,262),(X+s*136,380),(X+s*130,520),(X+s*(150+out*.5),680),(X+s*(124+out),y1)],[(X+s*20,226),(X+s*112,270),(X+s*150,390),(X+s*150,540),(X+s*(180+out*.5),690),(X+s*(170+out),y1+30)]],80,C[:3],17,r,6))
def beard(B,r,C,n=1500,low=660,side=1,L=1,k=1):
    S=[]
    while len(S)<n:
        u=r.uniform(-1,1);y=r.uniform(438,low);m=136 if y<560 else 136-(y-560)*.72;x=X+u*m;a=abs(x-X)
        if y<500 and a<104+max(0,(470-y))*.7 or y<522 and a<88 or 536<y<562 and a<44:continue
        S.append((y,x,u))
    for y,x,u in sorted(S):
        a=math.pi/2-u*.32+r.gauss(0,.16)
        if y<538 and abs(x-X)<74:a=math.pi/2-(x-X)/74+r.gauss(0,.12)
        B.append(strand(x,y,a,r.uniform(20,38)*L*(.6 if y<540 else 1),r.uniform(3,5.4),ramp(C,.18+.30*(u*side+1)/2+.42*r.random()*(.6+.4*u*side)),r.gauss(0,.12)))
    B.append(line([(X-36,547),(X-16,549),(X,547),(X+16,549),(X+36,547)],'#1a0c0a',4))
def moustache(B,r,C,y=524,w=92,curl=0,n=150):
    for s in(-1,1):
        B.extend(hair([[(X+s*3,y-10),(X+s*w*.45,y-4),(X+s*w*.85,y+16-curl*.3),(X+s*(w+curl*.5),y+14-curl)],[(X+s*3,y+2),(X+s*w*.4,y+14),(X+s*w*.8,y+26),(X+s*(w+curl*.4),y+22-curl)]],n,C,8,r,1.6))
def finish(D,B,lx,ly,c,k=.5,sn=None,r=None,amb='#04061a'):
    D+=[rg('ml',lx,ly,640,[(0,c,k),(.5,c,k*.38),(1,c,0)]),rg('vg',X,530,785,[(0,'#000',0),(.6,'#000',0),(1,amb,.82)])]
    B+=['<rect width="768" height="1152" fill="url(#ml)" style="mix-blend-mode:soft-light"/>','<rect width="768" height="1152" fill="url(#vg)"/>']+(snow(r,sn) if sn else [])
    n=noise('nz');return doc(D+n[0],B+n[1])
def hoodpiece(D,B,c,trim,peak=0,id='hd'):
    D.append(lg(id,180,0,600,0,[(0,mix(c,'#000000',.45)),(.4,c),(.75,mix(c,'#ffffff',.16)),(1,mix(c,'#000000',.3))]))
    def back():
        B.append(path(sm([(X,118-peak),(296,140),(208,232),(176,380),(184,520),(170,660),(384,730),(598,660),(584,520),(592,380),(560,232),(472,140)]),'url(#%s)'%id));B.append(path(sm([(X,190),(300,214),(246,300),(236,430),(262,560),(300,680),(468,680),(506,560),(532,430),(522,300),(468,214)]),mix(c,'#000008',.8)))
    def front():
        h=[(X,168),(304,190),(246,272),(228,400),(246,540),(276,664)];o=[(X,116-peak),(288,138),(200,240),(172,390),(184,540),(178,700)]
        for s in(-1,1):
            a=[(X+s*(X-x),y) for x,y in h];b=[(X+s*(X-x),y) for x,y in o];B.append(path(sm(a,False)+'L'+sm(b[::-1],False)[1:]+'Z','url(#%s)'%id));B.append(blur(7,[line([((p+q)/2,(u+v)/2) for (p,u),(q,v) in zip(a,b)],mix(c,'#ffffff',.5),12,opacity='.35'),line([(p-s*8,u+4) for p,u in a],'#020208',14,opacity='.75')]));B.append(line(a,trim,6))
    return back,front
# ── 爪牙：身後有巨大的狼影 ──
def minion():
    r=random.Random(31);D,B=night(r,(384,260,240),True,'#1a0614','#7a1f2c','#ff7a6a')
    sil=[(0,190),(60,186),(100,40),(140,-20),(190,60),(214,200),(270,330),(330,470),(300,620),(380,800),(400,1160)];B.append(blur(4,[path(sm([(X+x*1.12,y*1.05+36) for x,y in mir(sil)]),'#0c0410',opacity='.93')]))
    for s in(-1,1):B+=[blur(12,[path(sm([(X+s*50,214),(X+s*150,160),(X+s*170,188),(X+s*96,228)]),'#ff3a2a')]),path(sm([(X+s*62,212),(X+s*150,170),(X+s*160,188),(X+s*96,220)]),'#ffb060')]
    q=len(B)
    bk,fr=hoodpiece(D,B,'#3a2430','#c8303a',14);body(D,B,r,'#33202c');bk();neck(D,B,'fair')
    C=['#12090c','#2c161c','#5a2c34','#8a4a4c'];fd,fb=face('m',X,404,1.06,dict(skin=('#d8a48c','#965a50','#3c1626','#ffd8c0'),side=1,jaw=.98,open=.68,tilt=9,gaze=(-3,1),eye=('#4a0a10','#d8303a','#ff9a80'),hollow=.95,socket=.8,brow=('#160a0e','#4a2228'),browh=-33,browa=15,browc=.7,browd=.4,mouth=42,smile=9,lip=('#7a3038','#a04a4c','#e8a098'),full=.7,glint='#ff8a70'),r);D+=fd;B+=fb;fringe(B,r,C,6,220,40,1.1);fr()
    # 狼牙項鍊
    B.append(line([(274,690),(320,790),(384,838),(448,790),(494,690)],'#1a0c10',7))
    for i,(x,y,a,k) in enumerate([(300,752,26,.8),(338,806,14,1),(384,836,0,1.35),(430,806,-14,1),(468,752,-26,.8)]):B.append('<g transform="translate(%d %d) rotate(%d) scale(%s)"><path d="M-15 0C-14 34-6 62 4 80C12 54 16 28 15 0Z" fill="#efe6d0"/><path d="M-15 0C-14 34-6 62 4 80C0 50-4 26-4 0Z" fill="#a8967c"/><rect x="-17" y="-9" width="34" height="14" rx="5" fill="#c8963a"/></g>'%(x,y,a,k))
    B=B[:q]+[g(B[q:],transform='translate(54 186) scale(.86)')]
    return finish(D,B,600,260,'#ff7a5a',.5,40,r,'#0c0208')
# ── 強盜：黑眼罩、贓物袋 ──
def thief():
    r=random.Random(32);D,B=night(r,(200,220,110),False,'#06182c','#1f5a70');roofs(D,B,r,('#08202e','#0c2c3a'),700)
    D.append(lg('sk',560,0,768,0,[(0,'#5a4634'),(.5,'#a88660'),(1,'#5a4430')]));B.append(path(sm([(560,560),(640,520),(740,560),(800,700),(790,860),(680,900),(580,820),(548,680)]),'url(#sk)'));B+=folds(r,('#2a1c12','#e8c898'),[[(620,540),(610,660),(640,800)],[(690,550),(720,680),(716,820)]],16)
    for i in range(9):x,y=r.uniform(590,720),r.uniform(500,540);B+=[ell(x,y,20,13,'#8a5a14'),ell(x,y-4,20,13,'#ffd050'),ell(x,y-4,13,8,'#d89a28')]
    bk,fr=hoodpiece(D,B,'#1f5a5c','#c8d4e0',0);body(D,B,r,'#1c4a50');bk();neck(D,B,'tan');fd,fb=face('t',X,404,1.06,dict(skin=SK['tan'],side=-1,jaw=1.0,open=.80,tilt=6,gaze=(6,0),eye=('#0a3a30','#28a888','#b0ffe0'),hollow=.6,brow=('#14100e','#3a2a20'),mouth=42,smile=10,lip=('#7a3c36','#a8604e','#f0b498'),full=.75),r);D+=fd
    # 眼罩（眼睛挖洞，畫在臉上）
    mk='M-134-30C-90-60-40-58 0-34C40-58 90-60 134-30C136 0 122 34 88 44C56 50 28 40 0 14C-28 40-56 50-88 44C-122 34-136 0-134-30Z';h=''.join('M%s 2C%s -20 %s -22 %s -6C%s 14 %s 20 %s 2Z'%tuple(f(s*v) for v in(24,42,76,96,80,42,24)) for s in(-1,1))
    B+=fb+['<g transform="translate(%d 404) scale(1.06)"><path d="%s%s" fill="#0d1218" fill-rule="evenodd"/><path d="M-120-34C-84-54-40-50 0-28C40-50 84-54 120-34" fill="none" stroke="#7a90a8" stroke-width="3" opacity=".7"/></g>'%(X,mk,h)]
    fringe(B,r,['#0e0a0a','#2a1c18','#4c3428','#7a5a40'],6,200,-40,.8,-1);fr()
    D.append(lg('sc',230,0,540,0,[(0,'#9adcc8'),(.4,'#2f9a86'),(1,'#0e4a48')]));B.append(path(sm([(384,664),(280,640),(240,690),(262,760),(340,806),(430,806),(506,760),(530,690),(488,640)]),'url(#sc)'));B+=folds(r,('#06302e','#c0ffe8'),[[(262,680),(330,736),(420,744),(508,690)],[(272,730),(340,776),(430,778)]],14)
    B.append(line([(560,1000),(590,800),(620,560)],'#4a3424',12));fist(B,574,900,.95,'tan',1,'#1c4a50');return finish(D,B,190,220,'#9ae8ff',.5,30,r)
# ── 搗蛋鬼：小丑帽、兩顆交換的光球 ──
def trickster():
    r=random.Random(33);D,B=night(r,(384,300,220),False,'#1c0a3c','#7a3aa0');
    for i in range(60):B.append('<rect x="%s" y="%s" width="%s" height="8" rx="2" fill="%s" transform="rotate(%d %s %s)" opacity=".85"/>'%(f(q:=r.random()*W),f(w:=r.random()*H),f(r.uniform(8,18)),r.choice(['#ff8ac0','#8ad8ff','#ffd860','#b08aff']),r.randrange(180),f(q),f(w)))
    body(D,B,r,'#7a2f98');B.append(path(sm([(384,640),(492,632),(608,690),(702,800),(754,980),(798,1200),(384,1200)],True,7),'#d84a88',opacity='.9'));B+=folds(r,('#4a1038','#ffb0d8'),[[(600,720),(630,880),(660,1040)],[(500,900),(530,1020),(530,1150)]],20)
    for i in range(4):B.append(path(poly([(X,800+i*92),(X+34,846+i*92),(X,892+i*92),(X-34,846+i*92)]),'#ffd860'));B.append(path(poly([(X,800+i*92),(X-34,846+i*92),(X,846+i*92)]),'#fff0b0'))
    C=['#5a1440','#a83470','#f07ab0','#ffc0dc'];backhair(B,r,C,760,30);neck(D,B,'fair')
    fd,fb=face('k',X,410,1.02,dict(skin=SK['fair'],side=-1,jaw=.84,open=1.0,tilt=6,gaze=(5,0),eye=('#4a1a7a','#a050e8','#ecc0ff'),sclera='#f0e6ea',hollow=.25,socket=.42,brow=('#6a1a48','#a83a70'),browh=-42,browa=6,browc=1.2,brown=90,browj=1.8,browd=.3,browg=.05,mouth=44,smile=13,lip=('#b03a5c','#d85a78','#ffd0d8'),full=.95,nose=.82,lash=5,lashes=1,flush='#ff7090'),r);D+=fd;B+=fb+[path(poly([(X-62,446),(X-54,462),(X-62,478),(X-70,462)]),'#8a3ad0')]
    longhair(B,r,C,700,-1,130,14,20)
    # 荷葉領
    for i in range(13):a=(i-6)/6;x=X+a*180;y=716+44*math.cos(a*1.5);B+=[path(poly([(X+a*70,650),(x-26,y),(x,y+46),(x+26,y)]),'#f8e8ff' if i%2 else '#ffd860'),line([(x,y+44),(X+a*70,664)],'#6a3a80',2,opacity='.4'),ell(x,y+52,9,9,'#ffd860'),ell(x-3,y+49,3,3,'#fff8d0')]
    # 帽子兩個角
    for s,c in((-1,'#6a3ac8'),(1,'#e04a90')):
        D.append(lg('j%d'%(s+1),X,0,X+s*300,0,[(0,mix(c,'#ffffff',.15)),(.6,c),(1,mix(c,'#000000',.4))]));B.append(path(sm([(X,296),(X,140),(X+s*70,84),(X+s*190,66),(X+s*290,160),(X+s*322,322),(X+s*292,330),(X+s*250,236),(X+s*180,206),(X+s*146,316),(X+s*70,300)],True,6),'url(#j%d)'%(s+1)));B.append(blur(7,[line([(X+s*40,130),(X+s*160,100),(X+s*250,180),(X+s*296,290)],'#ffffff',10,opacity='.35'),line([(X+s*150,290),(X+s*180,216),(X+s*240,240)],'#10041c',14,opacity='.6')]));B+=[ell(X+s*307,348,25,25,'#e8a830'),ell(X+s*307-8,340,9,8,'#fff4c0'),line([(X+s*307,350),(X+s*307,370)],'#5a3a08',5)]
    B.append(path(sm([(X-150,316),(X,284),(X+150,316),(X+148,340),(X,308),(X-148,340)]),'#ffd860'))
    # 光球與交換箭頭
    for x,c,i in((150,'#ff7ac0',0),(618,'#6ad0ff',1)):
        D.append(rg('q%d'%i,x-14,850,70,[(0,'#ffffff'),(.4,mix(c,'#ffffff',.4)),(1,c)]));D.append(rg('p%d'%i,x,866,170,[(0,c,.8),(1,c,0)]));B+=[ell(x,866,170,170,'url(#p%d)'%i),ell(x,866,62,62,'url(#q%d)'%i)]
    for s,c in((1,'#ff9ad0'),(-1,'#8ad8ff')):B.append('<g transform="translate(384 %d) scale(%d 1)"><path d="M-150 20C-80-50 80-50 138 6" fill="none" stroke="%s" stroke-width="9" stroke-linecap="round"/><path d="M160 30L112 14L150-22Z" fill="%s"/></g>'%(950 if s>0 else 1010,s,c,c) if s>0 else '<g transform="translate(384 1010) rotate(180)"><path d="M-150 20C-80-50 80-50 138 6" fill="none" stroke="%s" stroke-width="9" stroke-linecap="round"/><path d="M160 30L112 14L150-22Z" fill="%s"/></g>'%(c,c))
    return finish(D,B,300,200,'#ffc0f0',.5)
# ── 酒鬼 ──
def drunk():
    r=random.Random(34);D,B=[],[];wall(D,B,r,'#1c0f0a','#4a2c1a')
    for y in(170,360):
        B.append('<rect y="%d" width="768" height="22" fill="#6a4226"/><rect y="%d" width="768" height="4" fill="#b07a48"/>'%(y,y))
        for i in range(9):
            x=30+i*88+r.uniform(-10,10);c=r.choice(['#3a6a4a','#8a4a24','#6a2a3a','#c08a3a']);h=r.uniform(84,120);B+=[path(sm([(x-20,y),(x-21,y-h*.55),(x-8,y-h*.75),(x-7,y-h),(x+7,y-h),(x+8,y-h*.75),(x+21,y-h*.55),(x+20,y)],True,9),c),line([(x-12,y-10),(x-12,y-h*.5)],'#ffe8c0',4,opacity='.45')]
    B.append('<rect width="768" height="1152" fill="#1a0a06" opacity=".35"/>');k=len(B)
    body(D,B,r,'#4a5a3c');neck(D,B,'rosy');shirt(B,r);points(B,'#f0e4cc');lapels(B,'#4a5a3c','#c8a060')
    C=['#2a1408','#6a3818','#a8622c','#e0a060'];B.append(path(sm([(384,196),(270,214),(228,300),(236,420),(268,480),(500,480),(532,420),(540,300),(500,214)]),C[0]))
    fd,fb=face('d',X,398,1.08,dict(skin=('#e09a7c','#a85c48','#54222a','#ffd8b4'),side=1,jaw=1.12,open=.52,tilt=-6,gaze=(4,3),eye=('#3a2410','#8a6030','#e0b070'),sclera='#e8c0b4',hollow=.4,socket=.55,age=.4,bags=.35,brow=('#4a2410','#9a5a28'),browh=-46,browa=-8,browc=1.1,mouth=50,smile=16,lip=('#8a3a34','#c0665a','#ffc0a8'),full=.95,nose=1.22,flush='#e8303a',rot=6),r);D+=fd;B+=fb
    fringe(B,r,C,8,260,-24,.75);q=len(B)
    B=B[:k]+[g(B[k:],transform='rotate(-3 384 900)')]
    # 酒杯
    D+=[lg('mg',130,0,330,0,[(0,'#5a3418'),(.4,'#b87840'),(.7,'#8a5428'),(1,'#4a2a12')])];M=[path(sm([(120,800),(330,800),(322,1080),(130,1080)],True,12),'url(#mg)')]+[line([(120+i*42,806),(124+i*40,1076)],'#3a1e0c',4) for i in range(1,5)]
    for y in(850,1020):M+=['<rect x="116" y="%d" width="216" height="26" rx="8" fill="#6a7488"/><rect x="116" y="%d" width="216" height="6" rx="3" fill="#dfe8f8"/>'%(y,y)]
    for i in range(26):x,y=r.uniform(118,332),r.uniform(764,812);M.append(ell(x,y,R:=r.uniform(18,34),R*.85,mix('#fff8e8','#f0d8a8',r.random()*.7)))
    M+=[path(sm([(140,800),(166,800),(164,890),(152,906),(142,890)]),'#fff4dc'),*[ell(r.uniform(130,320),r.uniform(752,790),7,6,'#ffffff',opacity='.8') for _ in range(14)]]
    B+=M;fist(B,300,956,.98,'rosy',1,'#4a5a3c');
    for i in range(4):B.append(ell(520+i*34+r.uniform(-8,8),200-i*34,9+i*5,9+i*5,'none',stroke='#ffe8b0',stroke_width=3,opacity='.6'))
    return finish(D,B,620,240,'#ffb45a',.6,amb='#0c0402')
# ── 守夜人：兩個人、一盞燈 ──
def lantern(D,B,x,y,k=1,id='ln'):
    D+=[rg(id,x,y,260*k,[(0,'#fff0b0',.95),(.25,'#ffc050',.5),(1,'#ffa030',0)])];B.append(ell(x,y,260*k,260*k,'url(#%s)'%id));B.append(g(['<path d="M-34-74C-34-150 34-150 34-74" fill="none" stroke="#c8a050" stroke-width="7"/>',path(poly([(-52,-70),(0,-112),(52,-70)]),'#8a6020'),path(poly([(-52,-70),(0,-112),(0,-70)]),'#d8a848'),'<rect x="-46" y="-70" width="92" height="136" fill="#ffd070"/><rect x="-46" y="-70" width="92" height="136" fill="#ff9a2a" opacity=".35"/>',path(sm([(0,-44),(18,6),(12,40),(-12,40),(-18,6)],True,6),'#fffbe0'),*['<rect x="%d" y="-74" width="9" height="144" fill="#7a5418"/>'%q for q in(-50,-5,41)],'<rect x="-58" y="62" width="116" height="18" rx="5" fill="#a87828"/><rect x="-58" y="62" width="116" height="5" rx="2" fill="#ffe090"/>'],transform='translate(%s %s) scale(%s)'%(x,y,k)))
def twins():
    r=random.Random(35);D,B=night(r,(384,170,110),False);roofs(D,B,r)
    for id,dx,sd,sk,o,C in(('a',-168,1,'fair',dict(jaw=1.05,open=.8,tilt=2,gaze=(5,2),brow=('#2a1a12','#6a4a30'),browh=-36,browc=.7,mouth=36,smile=2,age=.35),['#22140c','#5a3820','#8a5c34','#c89058']),('b',168,-1,'rosy',dict(jaw=.86,open=.92,tilt=5,gaze=(-5,2),brow=('#4a2a12','#9a6a34'),browh=-40,browc=1,browj=1.8,browd=.3,browg=.05,mouth=34,smile=4,full=1,nose=.84,lash=5,lashes=1,hollow=.3,flush='#e88070'),['#5a3414','#b07a38','#e8b868','#fff0c0'])):
        q=[];d=[];
        if id=='b':backhair(q,r,C,760,14)
        body(d,q,r,'#23427c',id='bd'+id);nd=[];neck(nd,q,sk);d+=[x.replace('id="nk"','id="nk%s"'%id) for x in nd];q=[x.replace('url(#nk)','url(#nk%s)'%id) for x in q]
        q+=[path(sm([(300,650),(384,740),(468,650),(520,700),(400,860),(368,860),(248,700)]),'#16294e'),line([(300,652),(384,744),(468,652)],'#e8b850',6),line([(384,860),(384,1180)],'#e8b850',5)]+[ell(X+s*44,880+i*84,12,12,'#ffd870') for s in(-1,1) for i in range(4)]
        q.append(path(sm([(384,210),(270,224),(234,300),(242,420),(272,480),(496,480),(526,420),(534,300),(498,224)]),C[0]))
        fd,fb=face(id,X,404,1.06,dict(skin=SK[sk],side=sd,eye=('#1a2a4a','#4a78b0','#c0e0ff'),lip=('#8a443e','#b8685a','#ffc8b0'),glint='#ffd080',**o),r);d+=fd;q+=fb
        if id=='a':fringe(q,r,C,5,200,-20,.8,1);beard(q,r,C,420,600,1,.45)
        else:longhair(q,r,C,720,-1,110,14,10)
        # 巡夜帽
        q+=[blur(12,[ell(X,322,140,26,'#080610',opacity='.7')]),path(sm([(232,296),(214,190),(270,130),(384,112),(498,130),(554,190),(536,296),(384,330)]),'#1f3a74'),blur(7,[line([(250,190),(320,146),(420,140),(500,170)],'#8aa8f0',12,opacity='.5')]),path(sm([(230,262),(384,296),(538,262),(540,306),(384,342),(228,306)],True,8),'#e0a840'),path(sm([(230,304),(384,340),(538,304),(520,346),(384,376),(248,346)],True,7),'#0e1a38'),line([(250,340),(384,368),(518,340)],'#6a86c8',3,opacity='.7'),path(poly([(384,206),(402,236),(384,270),(366,236)]),'#8ae4ff',stroke='#ffe6a0',stroke_width=4)]
        D+=d;B.append(g(q,transform='translate(%s 190) scale(.84)'%(dx+61)))
    fist(B,390,752,.62,'fair',-1,'#23427c');lantern(D,B,384,930,1.3)
    return finish(D,B,384,860,'#ffc060',.7,30,r)
# ── 村民：草帽、麥穗 ──
def wheat(B,x,y,a,k,r):
    B.append('<g transform="translate(%s %s) rotate(%s) scale(%s)">'%(f(x),f(y),f(a),k)+line([(0,0),(3,-160),(0,-300)],'#c89a40',5)+''.join('<path d="M0 %d C%d %d %d %d %d %d C%d %d %d %d 0 %dZ" fill="%s"/>'%(-300-i*17,s*24,-306-i*17,s*26,-330-i*17,s*10,-348-i*17,s*2,-336-i*17,0,-320-i*17,-300-i*17,mix('#e8b04a','#fff0a8',r.random())) for i in range(9) for s in(-1,1))+''.join(line([(0,-330-i*14),(s*(26+i*3),-420-i*14)],'#f0d080',1.4,opacity='.7') for i in range(8) for s in(-1,1))+'</g>')
def villager():
    r=random.Random(36);D,B=night(r,(590,210,100),False,'#1a2a6a','#e08a5a','#ffc890');roofs(D,B,r,('#4a3a5a',),700)
    for i in range(70):wheat(B,r.uniform(-20,790),r.uniform(1020,1200),r.gauss(0,7),r.uniform(.5,.8),r)
    body(D,B,r,'#4a7a48');C=['#6a3c14','#c08438','#f0c468','#fff2bc'];backhair(B,r,C,820,24);neck(D,B,'rosy');shirt(B,r,'#f8f0dc',None)
    B+=[line([(X+s*46,800+i*56),(X-s*46,850+i*56)],'#8a5a34',6) for i in range(5) for s in(-1,1)];points(B,'#fff8e8');lapels(B,'#4a7a48','#ffe0a0',1.0)
    fd,fb=face('vl',X,414,1.02,dict(skin=SK['rosy'],side=1,jaw=.90,open=1.0,tilt=2,gaze=(0,1),eye=('#1a4a24','#4a9a50','#c8f0a8'),sclera='#f0e8e0',hollow=.25,socket=.38,brow=('#7a4a18','#b88440'),browh=-42,browa=-2,browc=1.1,brown=90,browj=1.8,browd=.3,browg=.05,mouth=40,smile=9,lip=('#a84a48','#cc6e64','#ffd0c0'),full=.95,nose=.88,lash=4.6,lashes=1,flush='#f07068'),r);D+=fd;B+=fb;longhair(B,r,C,760,1,170,14,14)
    # 草帽
    D+=[lg('sh',150,0,620,0,[(0,'#a87430'),(.45,'#e8b858'),(.8,'#fff0b0'),(1,'#c89040')])];B.append(blur(12,[path(sm([(230,320),(384,350),(540,320),(530,372),(384,386),(240,372)]),'#2a1408',opacity='.65')]));B.append(path(sm([(240,270),(256,170),(310,120),(384,108),(458,120),(512,170),(528,270),(384,310)]),'url(#sh)'))
    for i in range(12):t=i/11;B.append(line([(252+t*14,250-t*120),(384,284-t*150),(516-t*14,250-t*120)],'#a06c28',2,opacity='.5'))
    brim=[(70,330),(150,270),(246,240),(384,282),(522,240),(618,270),(698,330),(580,346),(384,350),(188,346)];B+=[path(sm([(240,226),(384,264),(528,226),(530,262),(384,304),(238,262)],True,8),'#c8483a'),path(sm(brim),'url(#sh)')]
    for i in range(130):x=r.uniform(90,680);u=(x-384)/310;y0=286+34*(1-u*u)*.6+30*u*u;B.append(line([(x,y0),(x+u*34,y0+26+20*r.random()*(1-abs(u)))],mix('#8a5a20','#fff0b0',r.random()),2.2,opacity='.6'))
    for i in range(7):wheat(B,190+i*7,1130,-26+i*8,.98,r)
    B.append(line([(172,980),(226,976)],'#c8483a',16));fist(B,206,1040,.85,'rosy',-1,'#f0e6d0');return finish(D,B,600,240,'#ffc880',.55,amb='#0a0820')
# ── 皮匠 ──
def scapegoat():
    r=random.Random(37);D,B=[],[];wall(D,B,r,'#160e0a','#44301f')
    for i,(x,c) in enumerate([(60,'#7a4a28'),(190,'#a8683a'),(590,'#5a3420'),(700,'#8a5430')]):B.append(line([(x,0),(x,70)],'#0c0806',5));B.append(path(sm([(x-60,70),(x,56),(x+60,70),(x+50,170),(x+76,300),(x+30,360),(x,330),(x-34,364),(x-72,300),(x-48,170)]),c));B.append(blur(7,[line([(x+30,90),(x+30,300)],'#e8b078',9,opacity='.35')]))
    body(D,B,r,'#6a7a94');neck(D,B,'deep');shirt(B,r,'#c8ccd8',None);points(B,'#dfe2ea')
    D.append(lg('ap',230,0,540,0,[(0,'#5a3018'),(.45,'#9a5c30'),(.8,'#c88848'),(1,'#7a4422')]));B.append(blur(7,[path(poly([(268,800),(500,800),(570,980),(580,1160),(188,1160),(198,980)]),'#120804',opacity='.6')]));B.append(path(sm([(276,796),(492,796),(504,890),(570,980),(584,1190),(184,1190),(198,980),(264,890)],True,9),'url(#ap)'));B.append(line([(278,810),(270,892),(212,984),(202,1180)],'#f0c890',3,stroke_dasharray='12 8'));B.append(line([(490,810),(498,892),(556,984),(566,1180)],'#f0c890',3,stroke_dasharray='12 8'));B.append(line([(284,810),(484,810)],'#f0c890',3,stroke_dasharray='12 8'))
    for s in(-1,1):B.append(line([(X+s*98,806),(X+s*122,700),(X+s*104,640)],'#7a4422',22));B.append(ell(X+s*96,822,12,12,'#ffd870'))
    B+=folds(r,('#2a1208','#ffd098'),[[(320,880),(300,1000),(310,1140)],[(450,880),(476,1000),(460,1140)]],16)
    C=['#0c0a0c','#241c1e','#4a3a38','#8a7468'];fd,fb=face('c',X,398,1.08,dict(skin=SK['deep'],side=1,jaw=1.12,open=.74,tilt=-3,gaze=(0,2),eye=('#1a0e08','#5a3418','#b07a40'),sclera='#dccabc',hollow=.55,socket=.7,age=.6,brow=('#0c0808','#342828'),browh=-38,browa=-10,browc=.8,mouth=40,smile=5,lip=('#5a2c26','#8a4c40','#d89a80'),full=1.0,nose=1.15),r)
    B.append(path(sm([(384,206),(276,220),(236,300),(240,400),(270,450),(498,450),(528,400),(532,300),(492,220)]),C[0]));D+=fd;B+=fb;beard(B,r,C,1100,630,1,.7);fringe(B,r,C,5,240,-46,.35)
    B.append(path(sm([(244,286),(384,254),(524,286),(526,318),(384,290),(242,318)],True,8),'#3a64b0'));B.append(line([(246,290),(384,258),(522,290)],'#a0c0ff',3,opacity='.7'))
    # 槌子
    B.append(g(['<rect x="-15" y="-190" width="30" height="400" rx="10" fill="#8a5a30"/><rect x="-15" y="-190" width="9" height="400" rx="4" fill="#d8a060"/><rect x="-92" y="-270" width="184" height="96" rx="16" fill="#6a7488"/><rect x="-92" y="-270" width="184" height="28" rx="12" fill="#dfe8f8"/><rect x="-104" y="-276" width="26" height="108" rx="8" fill="#98a4bc"/><rect x="78" y="-276" width="26" height="108" rx="8" fill="#4a5468"/>'],transform='translate(170 900) rotate(-12)'));fist(B,176,940,.92,'deep',-1,'#6a7a94')
    return finish(D,B,640,260,'#ffc070',.55,amb='#080402')
# ── 聽鐘人 ──
def bellringer():
    r=random.Random(38);D,B=night(r,(620,520,90),False,'#0a2a4a','#4a90a8');
    B+=[path(poly([(0,0),(768,0),(768,70),(0,70)]),'#3a2a22'),'<rect y="62" width="768" height="8" fill="#a87848"/>']+[path(poly([(x,0),(x+46,0),(x+46,1152),(x,1152)]),'#2c211e') for x in(0,722)]
    # 大鐘
    D.append(lg('be',130,0,640,0,[(0,'#5a3410'),(.25,'#c8882c'),(.42,'#fff0a8'),(.6,'#d89a38'),(1,'#5a3010')]));k=[(0,70),(46,72),(120,96),(156,180),(178,260),(226,312),(236,340),(0,352)];B.append(path(sm([(X+x,y) for x,y in mir(k)],True,8),'url(#be)'))
    for y,w in((120,136),(136,142),(286,208)):B.append(line([(X-w,y),(X,y+16),(X+w,y)],'#7a4a14',5,opacity='.7'))
    B.append(blur(12,[ell(X,352,230,24,'#1a0c04')]));q=len(B)
    body(D,B,r,'#2a6a74');C=['#7a8898','#b0bccc','#e0e8f0','#ffffff'];neck(D,B,'rosy');shirt(B,r,'#e8f0ee','#c89a40');lapels(B,'#2a6a74','#ffd880')
    B.append(path(sm([(384,206),(272,220),(228,300),(232,420),(262,500),(506,500),(536,420),(540,300),(496,220)]),C[0]))
    fd,fb=face('b',X,404,1.06,dict(skin=SK['rosy'],side=-1,jaw=1.05,open=.42,tilt=-5,gaze=(0,4),eye=('#1a4a5a','#3a90a8','#b0f0ff'),hollow=.7,socket=.65,age=.95,bags=.25,brow=('#98a4b4','#ffffff'),browh=-42,browa=-7,browc=1.0,mouth=36,smile=5,lip=('#8a4a44','#b06e62','#f0c0a8'),full=.7,nose=1.12),r);D+=fd;B+=fb;beard(B,r,C,1700,700,-1,1.45);moustache(B,r,C,526,84,0,130)
    fringe(B,r,C,8,220,0,1.0,-1)
    B=B[:q]+[g(B[q:],transform='translate(0 110)')]
    for i,R in enumerate((290,336,382)):
        for s in(-1,1):B.append(line([(X+s*R*math.cos(t),330+R*.62*math.sin(t)) for t in(-.35,0,.35,.62)],'#ffe49a',7-i,opacity='%.2f'%(.9-.22*i)))
    # 手靠在耳邊聽
    b,d,dp,h=SK['rosy'];hand=[path(sm([(-30,60),(-50,-10),(-20,-60),(30,-50),(50,20),(40,90)]),d)]
    for i in range(4):p=[(-26+i*20,10),(-34+i*20,-46-(8 if i in(1,2) else 0)),(-22+i*17,-96-(16 if i in(1,2) else 0))];hand+=[line(p,dp,25),line(p,mix(b,d,.2),22),blur(2,[line([(x-4,y) for x,y in p],h,7,opacity='.7')])]
    hand+=[path(sm([(-44,60),(44,70),(90,240),(110,460),(-60,460),(-50,240)]),'#2a6a74'),path(sm([(-52,56),(50,66),(56,100),(-52,92)]),'#ffd880')];B.append(g(hand,transform='translate(566 560) rotate(-14)'));return finish(D,B,300,200,'#ffe09a',.5)
# ── 煉金師 ──
def alchemist():
    r=random.Random(39);D,B=[],[];wall(D,B,r,'#0a1420','#1f3440')
    for y in(190,390):
        B.append('<rect y="%d" width="768" height="20" fill="#5a4a3a"/><rect y="%d" width="768" height="4" fill="#a89070"/>'%(y,y))
        for i in range(8):
            x=44+i*96+r.uniform(-10,10);c=r.choice(['#4ae0c0','#ff9a4a','#b080ff','#6ac0ff','#f06a9a']);B+=[blur(12,[ell(x,y-34,34,34,c,opacity='.45')]),ell(x,y-34,32,33,'#24404a'),path(sm([(x-31,y-36),(x+31,y-36),(x+22,y-8),(x,y-1),(x-22,y-8)]),c,opacity='.9'),'<rect x="%s" y="%s" width="16" height="42" fill="#3a5a66"/><rect x="%s" y="%s" width="22" height="13" rx="4" fill="#a87848"/>'%(f(x-8),y-100,f(x-11),y-108),line([(x-18,y-46),(x-20,y-28)],'#ffffff',4,opacity='.7')]
    B.append('<rect width="768" height="1152" fill="#04101a" opacity=".3"/>')
    body(D,B,r,'#d0dcea');neck(D,B,'fair');shirt(B,r,'#23345c','#7ff0e0');lapels(B,'#e4ecf6','#3ac8c0')
    C=['#5a6a80','#a8bcd0','#e4f0fa','#ffffff'];B.append(path(sm([(384,190),(262,206),(214,300),(220,430),(256,520),(512,520),(548,430),(554,300),(506,206)]),C[0]))
    fd,fb=face('l',X,404,1.05,dict(skin=SK['fair'],side=-1,jaw=.92,open=1.06,tilt=3,gaze=(-5,4),eye=('#0a4a4a','#30b8a8','#c8fff0'),hollow=.6,socket=.55,age=.3,brow=('#8494a8','#dfe8f0'),browh=-46,browa=4,browc=1.2,browd=.5,mouth=42,smile=11,lip=('#944a50','#bc6e6c','#ffd0c4'),full=.8,nose=.98,glint='#a0ffe8'),r);D+=fd;B+=fb;fringe(B,r,C,15,300,30,.8,-1)
    for i in range(54):a=r.uniform(-3.3,.16);x=X+122*math.cos(a);y=300+104*math.sin(a);L=r.uniform(60,124);b=a+r.gauss(0,.35);B.append(lock([(x,y),(x+L*.4*math.cos(a),y+L*.4*math.sin(a)),(x+L*.8*math.cos(b),y+L*.75*math.sin(b)),(x+L*math.cos(b+.4),y+L*math.sin(b+.4))],15,ramp(C,.25+.7*r.random())))
    # 護目鏡
    B.append(line([(244,300),(320,270),(384,264),(448,270),(524,300)],'#4a2c1c',24))
    for s in(-1,1):x=X+s*58;D.append(rg('gg%d'%(s+1),x-12,252,52,[(0,'#e8fffa'),(.5,'#4ad8c8'),(1,'#0e5a68')]));B+=[ell(x,266,54,52,'#7a5418'),ell(x,264,50,48,'#e8b850'),ell(x,264,40,38,'url(#gg%d)'%(s+1)),path(sm([(x-26,254),(x-6,236),(x+4,240),(x-18,264)]),'#ffffff',opacity='.8')]
    # 燒瓶
    D+=[rg('fk',176,900,300,[(0,'#8affe0',.85),(.4,'#4ae0c0',.35),(1,'#4ae0c0',0)]),lg('fq',0,840,0,990,[(0,'#d0fff0'),(.4,'#4ae8c0'),(1,'#0e8a88')])];B.append(ell(176,900,300,300,'url(#fk)'));o=[(150,700),(202,700),(200,790),(268,920),(252,980),(100,980),(84,920),(152,790)];B+=[path(sm(o,True,9),'#c8f0ff',opacity='.30'),path(sm([(118,858),(236,858),(262,922),(246,972),(106,972),(90,922)],True,9),'url(#fq)'),ell(176,858,60,10,'#e8fff6')]+[ell(r.uniform(112,240),r.uniform(870,960),R:=r.uniform(3,10),R,'#ffffff',opacity='.65') for _ in range(18)]+[path(sm(o,True,9),'none',stroke='#e8fbff',stroke_width=5,opacity='.85'),line([(150,810),(110,900)],'#ffffff',8,opacity='.75'),'<rect x="140" y="690" width="72" height="16" rx="8" fill="#e8fbff"/>']
    for i in range(6):B.append(blur(7,[ell(176+24*math.sin(i*1.3),660-i*46,20+i*8,18+i*6,'#8affe0',opacity='%.2f'%(.55-.07*i))]))
    fist(B,186,1040,.86,'fair',-1,'#d0dcea',3);return finish(D,B,180,860,'#7affe0',.6,amb='#020a12')
# ── 鎮長 ──
def mayor():
    r=random.Random(40);D,B=night(r,(150,230,100),False);roofs(D,B,r,('#0c1434',),760)
    B+=[path(poly([(560,1152),(560,340),(640,190),(720,340),(720,1152)]),'#1a2656'),path(poly([(546,344),(640,170),(734,344)]),'#5a3a8a'),ell(640,430,46,46,'#fff0c0'),ell(640,430,46,46,'none',stroke='#c89a40',stroke_width=8),line([(640,430),(640,402)],'#2a1a10',6),line([(640,430),(662,440)],'#2a1a10',6)]
    body(D,B,r,'#262f78');neck(D,B,'rosy');shirt(B,r,'#f4f0ea','#e0b050');points(B,'#ffffff');lapels(B,'#262f78','#ffd46a')
    # 領巾、綬帶、勳章
    B+=[path(sm([(330,716),(384,740),(438,716),(450,780),(410,870),(384,890),(358,870),(318,780)]),'#b82a48')]+folds(r,('#4a0a1c','#ff9ab0'),[[(350,740),(366,800),(380,870)],[(418,740),(402,800),(388,870)]],9)+[ell(384,746,15,17,'#ffe08a'),ell(381,742,6,7,'#fffbe0')]
    D.append(lg('sa',200,700,560,1150,[(0,'#7a1428'),(.5,'#d83a50'),(1,'#7a1428')]));B+=[path(poly([(196,700),(262,672),(620,1160),(520,1160)]),'url(#sa)'),line([(200,702),(524,1160)],'#ffd46a',6),line([(260,674),(616,1160)],'#ffd46a',6)]
    B.append(g([path(poly([(-24,-84),(24,-84),(10,-20),(-10,-20)]),'#3a64c8')]+[path(poly([(46*math.sin(i*math.pi/4),10-46*math.cos(i*math.pi/4)),(16*math.sin(i*math.pi/4+.39),10-16*math.cos(i*math.pi/4+.39)),(0,10),(16*math.sin(i*math.pi/4-.39),10-16*math.cos(i*math.pi/4-.39))]),'#ffd860' if i%2 else '#e8a830') for i in range(8)]+[ell(0,10,18,18,'#fff0b0'),ell(0,10,11,11,'#6ac8ff')],transform='translate(566 850)'))
    for s in(-1,1):   # 肩章
        B.append(path(sm([(X+s*190,690),(X+s*270,716),(X+s*320,790),(X+s*280,806),(X+s*200,760)]),'#ffd46a'))
        for i in range(16):t=i/15;x=X+s*(206+116*t);y=768+38*t-16*math.sin(t*3);B.append(line([(x,y),(x+s*4,y+48)],mix('#b87a20','#fff0a8',r.random()),6))
    C=['#5a6070','#98a0b0','#dde2ea','#ffffff'];B.append(path(sm([(384,230),(272,240),(230,310),(236,420),(264,470),(504,470),(532,420),(538,310),(496,240)]),C[0]))
    fd,fb=face('y',X,404,1.08,dict(skin=SK['rosy'],side=-1,jaw=1.15,open=.80,tilt=1,gaze=(0,0),eye=('#1a2a5a','#3a68b8','#c0dcff'),hollow=.45,socket=.62,age=.8,brow=('#7a8494','#f0f4fa'),browh=-38,browa=6,browc=.9,browd=.6,mouth=38,smile=5,lip=('#8a443e','#b46a5c','#f4c4ac'),full=.8,nose=1.18,flush='#e07060'),r);D+=fd;B+=fb
    for s in(-1,1):B.extend(hair([[(X+s*122,330),(X+s*146,390),(X+s*144,470),(X+s*112,540)],[(X+s*132,330),(X+s*168,400),(X+s*170,490),(X+s*136,566)]],90,C,12,r,5))
    moustache(B,r,C,524,104,34,190)
    B+=[ell(X+64,405,44,42,'#dff0ff',opacity='.16'),ell(X+64,405,44,42,'none',stroke='#ffd46a',stroke_width=6),line([(X+38,392),(X+58,374)],'#ffffff',5,opacity='.75'),line([(X+104,424),(X+136,520),(X+120,640),(X+150,760)],'#ffd46a',3)]
    # 高帽
    D+=[lg('th',220,0,550,0,[(0,'#0c0e24'),(.35,'#2c3468'),(.6,'#5a68b0'),(1,'#141838')])];B+=[blur(12,[path(sm([(230,320),(384,350),(540,320),(530,366),(384,382),(240,366)]),'#06040c',opacity='.75')]),path(sm([(246,290),(238,60),(228,20),(384,4),(540,20),(530,60),(522,290),(384,320)],True,9),'url(#th)'),path(sm([(245,226),(384,254),(523,226),(523,290),(384,322),(245,290)],True,9),'#b82a48'),line([(246,230),(384,258),(522,230)],'#ff9ab0',3,opacity='.7'),path(sm([(150,290),(246,282),(384,314),(522,282),(618,290),(560,336),(384,358),(208,336)],True,7),'url(#th)'),line([(152,290),(246,284),(384,316),(522,284),(616,290)],'#a8b8ff',3,opacity='.8')]
    return finish(D,B,190,230,'#c0d4ff',.45,24,r)
