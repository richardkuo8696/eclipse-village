from face import *
def insomniac():
    r=random.Random(5);D=[];B=[];X=384
    # 房間：木牆、斜格窗、窗外月亮
    D+=[lg('wall',0,0,0,H,[(0,'#120d16'),(.6,'#2a1b1c'),(1,'#1a1012')]),rg('cg',560,860,620,[(0,'#ffb050',.75),(.35,'#d8752a',.34),(1,'#d8752a',0)])]
    B.append('<rect width="768" height="1152" fill="url(#wall)"/>')
    for i in range(9):
        x=i*96+r.uniform(-6,6);B+=[path(poly([(x,0),(x+92,0),(x+92,H),(x,H)]),mix('#2c1d1e','#3a2624',r.random()))]+[line([(x+r.uniform(8,84),r.uniform(-50,900)),(x+r.uniform(8,84),r.uniform(200,1152))],'#170e12',1.6,opacity='.5') for _ in range(5)]+[line([(x+93,0),(x+93,H)],'#0a0609',6)]
    wx,wy,ww,wh=500,70,226,360;d2,b2=night(random.Random(3),(640,190,58),False,'#0a1a4c','#4a6fc0');D+=d2;D.append('<clipPath id="win"><rect x="%d" y="%d" width="%d" height="%d"/></clipPath>'%(wx,wy,ww,wh))
    roofs=[path(poly([(490,440),(490,360),(545,300),(600,356),(600,440)]),'#0b1230'),path(poly([(585,440),(585,372),(650,318),(735,380),(735,440)]),'#0f1838'),ell(560,388,8,11,'#ffc860'),ell(668,398,9,12,'#ffb648')]
    B.append(g(b2+roofs,clip_path='url(#win)'))
    for i in range(-6,12):
        for q in([(wx+i*46,wy),(wx+i*46+230,wy+wh)],[(wx+i*46,wy+wh),(wx+i*46+230,wy)]):B.append(g([line(q,'#0c0a10',5),line([(a+1.5,b) for a,b in q],'#5a5a78',1,opacity='.6')],clip_path='url(#win)'))
    for a,b,c,d in((wx-22,wy-22,ww+44,24),(wx-22,wy+wh,ww+44,34),(wx-22,wy-22,24,wh+50),(wx+ww,wy-22,24,wh+50)):B.append('<rect x="%d" y="%d" width="%d" height="%d" fill="#4a2f22"/><rect x="%d" y="%d" width="%d" height="4" fill="#8a5a38" opacity=".7"/>'%(a,b,c,d,a,b,c))
    B.append('<rect width="768" height="1152" fill="url(#cg)"/>')
    bg=B;B=[]
    # 毯子（後片）與身體
    D.append(lg('blk',0,560,768,1000,[(0,'#26304e'),(.5,'#3d4a72'),(1,'#7a5a56')]));bl=[(384,560),(250,590),(150,690),(70,830),(20,1010),(-20,1200),(790,1200),(760,1010),(700,830),(620,690),(520,590)]
    B.append(path(sm(bl),'url(#blk)'))
    # 睡衣領口與脖子
    B.append(path(sm([(316,560),(452,560),(462,680),(540,720),(500,900),(384,980),(268,900),(228,720),(306,680)]),'#cfc4b2'))
    D.append(lg('nk',300,0,470,0,[(0,'#8a5040'),(.55,'#c4835e'),(1,'#e0a070')]));B.append(path(sm([(312,520),(456,520),(456,650),(470,690),(384,800),(298,690),(312,650)]),'url(#nk)'));B.append(blur(12,[path(sm([(300,560),(468,560),(452,640),(384,680),(316,640)]),'#4a2022',opacity='.8')]))
    B+=[blur(4,[line([(352,690),(384,730),(416,690)],'#7a4234',6,opacity='.6')])]
    for s in(-1,1):B+=[path(sm([(X+s*76,650),(X+s*98,690),(X+s*60,790),(X+s*6,850),(X+s*2,810),(X+s*48,740)]),'#efe4d0' if s>0 else '#c8bcae'),blur(4,[line([(X+s*70,668),(X+s*56,750),(X+s*8,822)],'#8a7a70',5,opacity='.7')])]
    B+=folds(r,('#8a7c74','#fff4dc'),[[(300,760),(330,860),(350,980)],[(470,760),(440,860),(424,980)],[(384,860),(388,920),(380,990)]],12)+[ell(384,884+i*46,6,6,'#8a6a4a') for i in range(2)]
    # 毯子前片：左右兩邊往中間收
    for s in(-1,1):
        p=[(X+s*104,612),(X+s*168,628),(X+s*250,720),(X+s*330,860),(X+s*400,1060),(X+s*420,1200),(X-s*20,1200),(X+s*4,1080),(X+s*60,940),(X+s*112,800),(X+s*120,700)];B.append(path(sm(p),'url(#blk)'))
        B+=folds(r,('#141a30','#9aa6d0' if s<0 else '#ffbf86'),[[(X+s*150,650),(X+s*170,780),(X+s*130,940),(X+s*60,1100)],[(X+s*200,680),(X+s*240,840),(X+s*200,1010),(X+s*150,1160)],[(X+s*270,780),(X+s*320,930),(X+s*300,1130)],[(X+s*120,820),(X+s*84,960),(X+s*20,1080)]],20)
        ed=[(X+s*106,616),(X+s*122,700),(X+s*114,800),(X+s*62,940),(X+s*6,1080),(X-s*18,1190)]
        for i in range(420):x,y=at(ed,r.random());B.append(strand(x+r.gauss(0,5),y,math.pi/2+s*(.2)+r.gauss(0,.8),r.uniform(7,15),3,mix('#5a688f' if s<0 else '#a07a6c','#d8d8e8' if s<0 else '#ffd8a8',r.random()*.7)))
        for i in range(4):   # 格紋
            B.append(line([(X+s*(140+i*62),650+i*50),(X+s*(180+i*62),860+i*40),(X+s*(120+i*66),1160)],'#c8a060',3,opacity='.35'))
    # 頭髮後層
    C=['#1a100e','#3a2218','#5c3a24','#8a5a34']
    B.append(path(sm([(384,196),(270,214),(222,300),(226,420),(262,500),(510,500),(544,420),(548,300),(500,214)]),C[0]))
    fd,fb=face('n',384,392,1.06,dict(skin=('#c98a66','#93543f','#4a2222','#f6c493'),side=1,jaw=.96,open=.62,tilt=-5,gaze=(3,1),eye=('#2a1a12','#6a4426','#b07a40'),sclera='#d6b8ac',bags=.85,age=.6,hollow=.95,socket=.8,brow=('#1a100c','#4a2e1c'),browh=-40,browa=-12,browc=.5,mouth=34,smile=-2,lip=('#7a3c36','#a8604e','#e8a88a'),full=.75,glint='#ffc060',lash=4.6),r);D+=fd;B+=fb
    # 鬍渣
    for i in range(620):
        a=r.uniform(-1,1);y=r.uniform(494,606);u=a*(112-.62*max(0,y-520));
        if abs(u)<44 and 516<y<548 or (abs(u)<62 and y<514):continue
        B.append(strand(384+u,y,math.pi/2+a*.4+r.gauss(0,.3),r.uniform(4,9),1.5,mix('#2a1712','#5a382a',r.random()),0,.6))
    # 亂翹的頭髮
    sh=lambda s,q:.15+.55*s+.3*q.random()
    top=[[(384,226),(320,196),(256,224),(232,300),(240,390)],[(384,222),(340,190),(290,220),(266,290),(262,350)],[(384,220),(360,196),(326,226),(300,272),(286,300)],[(388,220),(384,200),(372,236),(350,264),(332,290)],[(392,220),(410,196),(424,232),(436,268),(444,300)],[(396,220),(440,192),(474,224),(484,280),(476,322)],[(400,222),(462,196),(510,230),(520,290),(512,350)],[(402,226),(486,204),(538,250),(548,330),(532,400)]]
    B+=hair(top,260,C,17,r,11,sh)
    for i in range(26):   # 睡亂翹起來的
        a=r.uniform(-2.7,-.45);x=384+118*math.cos(a);y=300+92*math.sin(a);L=r.uniform(50,96);b=a+r.gauss(0,.5);B.append(lock([(x,y),(x+L*.4*math.cos(a),y+L*.4*math.sin(a)),(x+L*.8*math.cos(b),y+L*.7*math.sin(b)),(x+L*math.cos(b+.6),y+L*math.sin(b+.6))],11,ramp(C,.3+.6*r.random())))
    B=bg+[g(B,transform='translate(-94 -60) scale(1.17)')]
    # 蠟燭
    cx=590;D+=[lg('wax',cx-34,0,cx+34,0,[(0,'#f8d8a0'),(.45,'#fff4d8'),(1,'#c88a4a')]),rg('fl',cx,776,190,[(0,'#fff6d0',.95),(.18,'#ffcf6a',.6),(1,'#ff9a30',0)])]
    B+=[ell(cx,1108,104,24,'#1a0f0a'),ell(cx,1096,98,22,'#8a5a2a'),ell(cx,1090,84,17,'#4a2a14'),path(sm([(cx+92,1092),(cx+140,1070),(cx+146,1110),(cx+96,1112)]),'none',stroke='#9a6830',stroke_width=11),path(sm([(cx-34,860),(cx-30,852),(cx+30,850),(cx+35,864),(cx+36,1092),(cx-36,1092)],True,8),'url(#wax)')]
    for x,y,l in((-30,862,70),(-12,866,120),(20,862,56),(32,866,100)):B.append(path(sm([(cx+x-7,y),(cx+x+7,y),(cx+x+7,y+l),(cx+x,y+l+10),(cx+x-7,y+l)],True,7),'#fff0cc',opacity='.95'))
    B+=[ell(cx,857,31,8,'#ffe9b0'),line([(cx,858),(cx+2,836)],'#2a1410',4),ell(cx,776,190,190,'url(#fl)'),path(sm([(cx,732),(cx+15,790),(cx+13,824),(cx,838),(cx-13,824),(cx-14,790)],True,6),'#ffb02e'),path(sm([(cx,764),(cx+8,804),(cx,832),(cx-8,804)],True,6),'#fff6c8'),ell(cx+1,832,6,7,'#6a8aff',opacity='.6')]
    D+=[rg('wl',cx,790,520,[(0,'#ffb35a',.60),(.5,'#ff8a3a',.18),(1,'#ff8a3a',0)]),rg('cl',90,260,560,[(0,'#5a80ff',.38),(1,'#5a80ff',0)]),rg('vg',400,560,780,[(0,'#000',0),(.6,'#000',0),(1,'#05030a',.82)])]
    B+=['<rect width="768" height="1152" fill="url(#wl)" style="mix-blend-mode:soft-light"/>','<rect width="768" height="1152" fill="url(#cl)" style="mix-blend-mode:screen"/>','<rect width="768" height="1152" fill="url(#vg)"/>']
    n=noise('nz');return doc(D+n[0],B+n[1])
