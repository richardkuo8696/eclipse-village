# 多夜模式的新身分：女巫、守衛
from people import *
def flask(D,B,x,y,k,c,id,mark,r):
    """藥水瓶：c＝藥水顏色，mark＝瓶身圖案"""
    D+=[rg('fk'+id,x,y,250*k,[(0,mix(c,'#ffffff',.35),.8),(.4,c,.32),(1,c,0)]),lg('fq'+id,0,-20,0,110,[(0,mix(c,'#ffffff',.6)),(.4,c),(1,mix(c,'#000020',.45))])];B.append(ell(x,y,250*k,250*k,'url(#fk%s)'%id))
    o=[(-24,-130),(24,-130),(23,-62),(74,0),(76,64),(38,108),(-38,108),(-76,64),(-74,0),(-23,-62)];q=[path(sm(o,True,8),'#dff0ff',opacity='.30'),path(sm([(-68,2),(68,2),(70,60),(36,101),(-36,101),(-70,60)],True,8),'url(#fq%s)'%id),ell(0,2,68,10,mix(c,'#ffffff',.7))]
    q+=[ell(r.uniform(-52,52),r.uniform(14,84),R:=r.uniform(3,8),R,'#ffffff',opacity='.5') for _ in range(12)]+[mark,path(sm(o,True,8),'none',stroke='#eefaff',stroke_width=5,opacity='.85'),line([(-54,4),(-60,46),(-42,80)],'#ffffff',7,opacity='.7'),'<rect x="-20" y="-164" width="40" height="42" rx="7" fill="#a87040"/><rect x="-20" y="-164" width="14" height="42" rx="6" fill="#e0a868"/><rect x="-32" y="-132" width="64" height="15" rx="7" fill="#eefaff"/>',line([(-22,-92),(0,-84),(22,-92)],'#d8b060',6)]
    B.append(g(q,transform='translate(%s %s) scale(%s)'%(x,y,k)))
HEART='<path d="M0 86C-46 52-44 20-22 20C-8 20 0 32 0 38C0 32 8 20 22 20C44 20 46 52 0 86Z" fill="#fffbe8"/>'
SKULL='<path d="M0 16C30 16 40 36 36 54C34 64 24 66 22 72L20 86H-20L-22 72C-24 66-34 64-36 54C-40 36-30 16 0 16Z" fill="#f4ecff"/><circle cx="-14" cy="48" r="9" fill="#2a0a3a"/><circle cx="14" cy="48" r="9" fill="#2a0a3a"/><path d="M0 57L5 67H-5Z" fill="#2a0a3a"/><path d="M-9 76V86M0 76V86M9 76V86" stroke="#2a0a3a" stroke-width="3"/>'
def witch():
    r=random.Random(51);D,B=night(r,(200,250,140),True,'#08201e','#2f7a5c','#9af0b0')
    for i in range(5):B.append('<path transform="translate(%d %d) scale(%s) rotate(%d)" d="M0 0C-6-10-18-12-22-6C-32-20-52-18-62-8C-48-8-42 2-38 10C-28 4-18 8-12 16L0 26L12 16C18 8 28 4 38 10C42 2 48-8 62-8C52-18 32-20 22-6C18-12 6-10 0 0Z" fill="#06100f"/>'%(r.uniform(420,740),r.uniform(60,360),f(r.uniform(.45,.9)),r.randrange(-20,20)))
    C=['#0c0a10','#2c1a20','#6a3428','#b8623c'];body(D,B,r,'#3a2450');backhair(B,r,C,880,60);neck(D,B,'fair')
    B.append(path(sm([(300,694),(384,772),(468,694),(560,780),(540,1190),(228,1190),(208,780)],True,8),'#24163a'));B+=folds(r,('#0c0616','#b090e0'),[[(320,800),(332,940),(318,1120)],[(448,800),(436,940),(452,1120)]],14)
    B+=[line([(X-s*40+0,820+i*62),(X+s*40,866+i*62)],'#8ae06a',5) for i in range(5) for s in(-1,1)]
    fd,fb=face('w',X,430,1.03,dict(skin=('#e2b294','#a66a58','#48223c','#ffe2c8'),side=-1,jaw=.86,open=.84,tilt=8,gaze=(4,2),eye=('#0e3a14','#4ab83a','#d8ff9a'),sclera='#ece6de',hollow=.5,socket=.62,brow=('#2a1414','#6a3428'),browh=-39,browa=10,browc=1.3,brown=90,browj=1.8,browd=.34,browg=.05,mouth=41,smile=10,lip=('#5a1a44','#8a2f62','#f0a0c8'),full=1.0,nose=.92,lash=5.2,lashes=1,glint='#c0ff90'),r);D+=fd;B+=fb+[ell(X+46,522,4,4,'#4a2018')]
    # 波浪長髮
    for s in(-1,1):
        gd=[[(X+s*(b+w*math.sin(t*1.5+p)),236+t*92) for t in range(8)] for b,w,p in((104,14,2.6),(136,20,2.2),(172,24,1.9))];gd=[[(X+s*30*(i+1),232)]+q[1:] for i,q in enumerate(gd)];B+=hair(gd,190,C,15,r,5,lambda q,z,s=s:(.74 if s<0 else .46)*(.3+.7*z.random()))
    # 尖帽
    D+=[lg('wh',190,0,580,0,[(0,'#160c24'),(.35,'#4a2f72'),(.6,'#6a4a9a'),(1,'#1c102e')])];B.append(blur(12,[path(sm([(226,344),(384,376),(544,344),(534,400),(384,410),(236,400)]),'#080410',opacity='.75')]))
    B.append(path(sm([(236,310),(268,220),(300,130),(356,60),(440,22),(540,40),(596,96),(566,92),(500,84),(478,120),(500,220),(532,310),(384,346)],True,7),'url(#wh)'));B+=folds(r,('#0a0514','#c8a8ff'),[[(330,130),(300,210),(286,280)],[(440,70),(420,150),(430,260)],[(360,100),(420,120),(476,110)]],14)
    B+=[path(sm([(240,276),(384,312),(526,276),(532,326),(384,364),(236,326)],True,9),'#4a9a3a'),line([(242,280),(384,316),(524,280)],'#c0ff90',3,opacity='.7'),'<rect x="350" y="300" width="68" height="60" rx="8" fill="#e0b050"/><rect x="364" y="313" width="40" height="34" rx="4" fill="#2f6a28"/><rect x="350" y="300" width="68" height="7" rx="3" fill="#fff0b0"/>']
    br=[(36,352),(130,336),(238,314),(384,352),(530,314),(640,336),(732,352),(640,400),(530,396),(384,408),(238,396),(128,400)];B+=[path(sm(br),'url(#wh)'),line([(40,352),(130,337),(238,316),(384,354),(530,316),(640,337),(728,352)],'#b898f0',3,opacity='.75')]
    # 解藥與毒藥
    flask(D,B,160,900,1.0,'#f0a83a','a',HEART,r);flask(D,B,608,900,1.0,'#a040e0','b',SKULL,r)
    fist(B,168,1046,.84,'fair',-1,'#3a2450',3);fist(B,600,1046,.84,'fair',1,'#3a2450',3)
    for i in range(46):B.append(ell(r.uniform(60,710),r.uniform(560,1100),*(2*[1+2.6*r.random()]),r.choice(['#ffe090','#d8a0ff','#c0ff90']),opacity='%.2f'%r.uniform(.4,.9)))
    return finish(D,B,200,240,'#c0ffb0',.45,amb='#020c0a')
def steel(D,id,x0,x1):D.append(lg(id,x0,0,x1,0,[(0,'#2a3244'),(.25,'#7a889e'),(.42,'#f4f8ff'),(.6,'#8a98b0'),(.82,'#4a566c'),(1,'#a8b4c8')]))
def guard():
    r=random.Random(52);D,B=[lg('sw',0,0,0,H,[(0,'#1a1824'),(1,'#3a3040')])],['<rect width="768" height="1152" fill="url(#sw)"/>']
    for y in range(0,1152,72):   # 石牆
        for i in range(-1,7):
            x=i*132+(66 if y//72%2 else 0)+r.uniform(-4,4);B.append('<rect x="%s" y="%s" width="124" height="64" rx="9" fill="%s"/>'%(f(x),y+3,mix('#2e2a3a','#524a5c',r.random())));B.append(line([(x+10,y+9),(x+112,y+8)],'#8a809a',2.4,opacity='.35'))
    for x in(84,684):   # 火把
        D.append(rg('to%d'%x,x,210,330,[(0,'#fff0b0',.95),(.2,'#ffb040',.6),(1,'#ff7a20',0)]));B+=[ell(x,210,330,330,'url(#to%d)'%x),path(poly([(x-13,290),(x+13,290),(x+8,440),(x-8,440)]),'#5a3820'),'<rect x="%d" y="274" width="48" height="24" rx="6" fill="#8a7a5a"/>'%(x-24),path(sm([(x,110),(x+20,180),(x+34,230),(x+16,280),(x-16,280),(x-34,232),(x-18,190)]),'#ff8a20'),path(sm([(x+2,166),(x+17,226),(x+8,274),(x-10,274),(x-18,230)]),'#ffe070')]
    steel(D,'st',150,620);body(D,B,r,'#7a1c2c');neck(D,B,'tan')
    # 鎖子甲與胸甲
    B.append(path(sm([(290,560),(478,560),(520,690),(560,800),(208,800),(248,690)],True,8),'#4a5468'))
    for y in range(600,800,13):
        for i in range(-13,14):
            x=X+i*13+(6 if y//13%2 else 0)
            if abs(x-X)<96+(y-560)*.38:B.append('<path d="M%s %da6 6 0 0 0 12 0" fill="none" stroke="%s" stroke-width="2.4"/>'%(f(x-6),y,'#b8c4d8' if x>X else '#8a96ac'))
    B+=[path(sm([(222,770),(300,730),(384,756),(468,730),(546,770),(560,900),(540,1190),(228,1190),(208,900)],True,8),'url(#st)'),line([(224,772),(300,733),(384,759),(468,733),(544,772)],'#ffd46a',8)]
    fd,fb=face('g0',X,404,1.06,dict(skin=SK['tan'],side=1,jaw=1.14,open=.80,tilt=3,gaze=(0,0),eye=('#2a1a10','#7a5228','#d8a860'),hollow=.55,socket=.7,age=.3,brow=('#140e0c','#3a2a22'),browh=-32,browa=10,browc=.6,browd=.4,mouth=37,smile=1,lip=('#7a3c36','#a8604e','#f0b498'),full=.85,nose=1.08,glint='#ffd080'),r);D+=fd;B+=fb
    for i in range(420):
        y=r.uniform(496,612);u=r.uniform(-1,1)*(118-.62*max(0,y-520))
        if abs(u)<44 and 524<y<556 or abs(u)<70 and y<514:continue
        B.append(strand(X+u,y,math.pi/2+u*.004+r.gauss(0,.3),r.uniform(4,8),1.5,'#2a1a14',0,.5))
    # 頭盔：開面、護頰、護鼻、紅羽
    steel(D,'hm',220,550)
    B+=hair([[(384,96),(300,30),(180,40),(110,150)],[(384,96),(330,-10),(190,-20),(70,110)],[(388,100),(400,-20),(300,-60),(150,-10)]],170,['#5a0a18','#b01c30','#f0506a','#ffa0a8'],22,r,9)
    helm=[(232,330),(226,230),(262,140),(330,98),(384,90),(438,98),(506,140),(542,230),(536,330),(470,318),(410,336),(384,350),(358,336),(298,318)];B+=[blur(12,[path(sm([(236,330),(384,372),(532,330),(520,380),(248,380)]),'#0a0608',opacity='.7')]),path(sm(helm,True,7),'url(#hm)')]
    for s in(-1,1):   # 護頰
        ck=[(X+s*158,300),(X+s*112,322),(X+s*116,430),(X+s*84,520),(X+s*92,590),(X+s*132,570),(X+s*164,470)];B+=[blur(7,[path(sm(ck,True,8),'#0a0608',opacity='.6',transform='translate(%d 6)'%(-s*7))]),path(sm(ck,True,8),'url(#hm)'),line([(X+s*113,326),(X+s*117,430),(X+s*85,520),(X+s*92,586)],'#ffd46a',5)]+[ell(X+s*138,y,7,7,'#ffe08a') for y in(350,440,520)]
    B+=[path(poly([(370,318),(398,318),(396,440),(384,462),(372,440)]),'url(#hm)'),line([(372,322),(373,438),(384,458)],'#ffffff',2.4,opacity='.8'),line([(236,322),(298,312),(358,330),(384,342),(410,330),(470,312),(532,322)],'#ffd46a',9),path(sm([(370,92),(398,92),(400,240),(384,326),(368,240)],True,9),'#e0b050'),line([(376,100),(374,240),(383,310)],'#fff4c0',4)]
    for s in(-1,1):   # 肩甲
        for i in range(3):p=[(X+s*(150+i*14),690+i*50),(X+s*(238+i*20),676+i*52),(X+s*(318+i*14),742+i*58),(X+s*(336+i*10),822+i*56),(X+s*(250+i*16),776+i*54),(X+s*(166+i*14),766+i*48)];B+=[blur(7,[path(sm(p),'#05060c',opacity='.55',transform='translate(0 10)')]),path(sm(p),'url(#st)' if s<0 else '#7e8ca4'),blur(4,[line([(x,y+12) for x,y in p[:3]],'#ffffff',8,opacity='.55')]),line(p[3:]+[p[0]],'#ffd46a',4)]
    # 大盾：月亮紋章
    D+=[lg('sf',180,760,600,1150,[(0,'#4a86d8'),(.45,'#1f4c9a'),(1,'#0a1c48')])];sh=mir([(0,742),(110,768),(206,756),(214,900),(178,1040),(90,1150),(0,1200)]);P=lambda k:path(sm([(X+x*k,960+(y-960)*k) for x,y in sh],True,8),'#ffffff')
    S=lambda k,c,**q:path(sm([(X+x*k,970+(y-970)*k) for x,y in sh],True,8),c,**q)
    B+=[blur(20,[S(1.04,'#04040a',opacity='.8')]),S(1,'url(#st)'),S(.95,'#e0b050'),S(.90,'url(#sf)'),blur(7,[path(sm([(236,790),(330,800),(300,900),(250,960)]),'#b8dcff',opacity='.45')]),'<g transform="translate(384 950)" stroke="#7a5212" stroke-width="4" stroke-linejoin="round"><path fill="#ffd976" d="M-84 -92H-56V-70H-34V-92H-12V-70H12V-92H34V-70H56V-92H84V-34L64 -14V84H84V112H-84V84H-64V-14L-84 -34Z"/><path fill="#16356e" d="M-26 112V52A26 28 0 0 1 26 52V112Z"/><path fill="#16356e" d="M-9 -30H9V8H-9Z"/><path fill="none" stroke="#fff6cc" d="M-78 -36H78M-60 -8V80"/></g>']
    B+=[x for a,b in((-176,794),(176,794),(-184,930),(184,930),(-128,1066),(128,1066)) for x in(ell(X+a,b,12,12,'#8a6018'),ell(X+a-2,b-3,8,8,'#ffe9a0'))]
    return finish(D,B,640,220,'#ffb060',.5,amb='#06040c')
