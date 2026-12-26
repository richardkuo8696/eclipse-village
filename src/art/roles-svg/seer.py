from face import *
def hand(X,s,skin,r):
    """捧著水晶球的手：四指在球前、拇指在側"""
    q=[];b,d,dp,h=skin
    q.append(path(sm([(X+s*196,1010),(X+s*150,960),(X+s*96,985),(X+s*64,1050),(X+s*90,1110),(X+s*170,1120),(X+s*215,1070)]),d));q.append(blur(12,[ell(X+s*140,1050,50,40,b,opacity='.8')]))
    for i,(x0,y0,x1,y1,x2,y2,w) in enumerate([(150,1080,96,1072,44,1040,30),(150,1052,92,1030,48,992,32),(156,1022,104,992,66,950,32),(168,994,126,956,98,910,29)]):
        p=[(X+s*x0,y0),(X+s*x1,y1),(X+s*x2,y2)];q+=[blur(4,[line([(x,y+9) for x,y in p],'#1a0a14',w,opacity='.55')]),line(p,dp,w+3),line(p,mix(b,d,.35),w),blur(4,[line([(x+s*-2,y-w*.22) for x,y in p],h,w*.36,opacity='.75')])]
        a=math.atan2(y2-y1,s*(x2-x1));nx,ny=X+s*x2+6*math.cos(a),y2+6*math.sin(a);q.append('<g transform="translate(%s %s) rotate(%s)">%s%s</g>'%(f(nx),f(ny),f(math.degrees(a)),ell(0,-2,9,w*.27,'#e8b8a0'),ell(2,-4,4,w*.1,'#fff0e0',opacity='.8')))
        q.append(line([(X+s*(x1+8),y1-w*.35),(X+s*(x1-2),y1+w*.1)],dp,1.8,opacity='.6'))
    return q
def seer():
    r=random.Random(11);X=384;D,B=night(r,(470,290,230),False,'#0a0f3a','#3a3f9a')
    # 斗篷後片
    D+=[lg('cl',60,0,708,0,[(0,'#2a1f74'),(.35,'#4a3cb4'),(.7,'#38309a'),(1,'#1a1656')]),lg('in',X-150,0,X+150,0,[(0,'#0c1034'),(.5,'#1a1c50'),(1,'#080a26')]),lg('go',0,150,0,1152,[(0,'#fff0b0'),(.5,'#e0a848'),(1,'#9a6428')])]
    B.append(path(sm([(X,120),(300,140),(212,232),(178,380),(186,520),(150,640),(60,760),(0,930),(-30,1200),(798,1200),(768,930),(708,760),(618,640),(582,520),(590,380),(556,232),(468,140)]),'url(#cl)'))
    B.append(path(sm([(X,190),(300,214),(246,300),(236,430),(262,560),(300,660),(468,660),(506,560),(532,430),(522,300),(468,214)]),'url(#in)'))
    # 脖子與內衣
    B.append(path(sm([(326,560),(442,560),(446,660),(500,730),(384,860),(268,730),(322,660)]),'#c08a72'));B.append(blur(12,[path(sm([(310,560),(458,560),(446,650),(384,684),(322,650)]),'#3a1a34',opacity='.85')]))
    B.append(path(sm([(300,694),(340,706),(384,712),(428,706),(468,694),(560,780),(560,1160),(208,1160),(208,780)]),'#3a2f78'));B+=folds(r,('#17123e','#b8a8ff'),[[(320,730),(330,840),(310,960)],[(440,730),(430,850),(456,980)]],14)
    B.append(line([(300,696),(340,708),(384,714),(428,708),(468,696)],'url(#go)',7))
    # 頭髮後層
    C=['#0c0a1e','#1c1a44','#35327a','#6a6ac8']
    for s in(-1,1):
        gd=[[(X+s*20,226),(X+s*96,262),(X+s*136,380),(X+s*128,520),(X+s*150,680),(X+s*124,820)],[(X+s*20,226),(X+s*110,270),(X+s*146,390),(X+s*146,540),(X+s*176,690),(X+s*166,850)]];B+=hair(gd,70,C[:3],17,r,6)
    fd,fb=face('s',X,410,1.02,dict(skin=('#e8b498','#b0705e','#5a2c40','#ffe6d0'),side=-1,jaw=.80,open=.86,tilt=6,gaze=(0,3),eye=('#1a2a7a','#4a78e8','#b8dcff'),sclera='#eee4e2',hollow=.30,socket=.50,brow=('#141230','#2c2850'),browh=-37,browa=5,browc=1.0,brown=90,browj=1.8,browd=.30,browg=.05,mouth=33,smile=3,lip=('#a8485a','#cc6a72','#ffd0c8'),full=1.05,nose=.80,lash=5,lashes=1,flush='#e07080',glint='#9ae4ff'),r);D+=fd;B+=fb
    # 中分長髮
    for s in(-1,1):
        gd=[[(X+s*2,206),(X+s*46,214),(X+s*98,268),(X+s*122,360),(X+s*118,470),(X+s*132,600),(X+s*118,760)],[(X+s*2,204),(X+s*70,206),(X+s*126,280),(X+s*138,390),(X+s*136,520),(X+s*154,650),(X+s*150,800)]];B+=hair(gd,150,C,14,r,4,lambda q,z,s=s:(.72 if s<0 else .45)*(.3+.7*z.random()))
    for s in(-1,1):B+=hair([[(X+s*2,204),(X+s*30,232),(X+s*70,284),(X+s*112,348),(X+s*124,430)],[(X+s*2,204),(X+s*50,220),(X+s*96,270),(X+s*122,350),(X+s*126,440)]],60,C,12,r,3,lambda q,z,s=s:(.70 if s<0 else .45)*(.3+.7*z.random()))
    # 額飾
    B+=[line([(X-104,300),(X-60,318),(X,326),(X+60,318),(X+104,300)],'url(#go)',4),path(poly([(X,316),(X+13,336),(X,362),(X-13,336)]),'#7fe0ff',stroke='#ffe09a',stroke_width=3),path(poly([(X,316),(X-13,336),(X,338)]),'#e8fbff')]
    # 兜帽前緣（金邊）
    hood=[(X,150),(304,176),(238,262),(218,400),(240,540),(262,650)]
    for s in(-1,1):
        H1=[(X+s*(X-x),y) for x,y in hood];O=[(X+s*(X-x),y) for x,y in [(X,118),(292,140),(204,240),(176,390),(190,540),(204,690)]]
        B.append(path(sm(H1,False)+'L'+sm(O[::-1],False)[1:]+'Z','url(#cl)'));B.append(blur(7,[line([((a+c)/2,(b+d)/2) for (a,b),(c,d) in zip(H1,O)],'#8aa4ff' if s<0 else '#5a70d8',12,opacity='.45')]));B.append(blur(7,[line([(a-s*8,b+4) for a,b in H1],'#04061c',14,opacity='.7')]));B.append(line(H1,'url(#go)',8));B.append(line([(a+s*14,b-8) for a,b in H1],'url(#go)',2,opacity='.8'))
    # 斗篷前片
    for s in(-1,1):
        B.append(path(sm([(X+s*122,640),(X+s*200,680),(X+s*318,780),(X+s*392,960),(X+s*430,1200),(X+s*150,1200),(X+s*196,1060),(X+s*196,900),(X+s*150,760)]),'url(#cl)'));B+=folds(r,('#070c34','#9ab4ff'),[[(X+s*160,690),(X+s*230,820),(X+s*240,980),(X+s*220,1140)],[(X+s*220,720),(X+s*300,860),(X+s*320,1020),(X+s*310,1150)],[(X+s*290,800),(X+s*360,960),(X+s*376,1130)]],22)
        ed=[(X+s*120,644),(X+s*152,760),(X+s*198,900),(X+s*198,1060),(X+s*150,1200)];B+=[line(ed,'url(#go)',8),line([(x+s*16,y) for x,y in ed],'url(#go)',2)]
        for i in range(5):   # 月牙刺繡
            x,y=at(ed,.16+i*.17);x+=s*44;B.append('<path transform="translate(%s %s) rotate(%d)" d="M0-14A14 14 0 1 0 0 14A11 11 0 1 1 0-14Z" fill="#ffd98a" opacity=".85"/>'%(f(x),f(y),200 if s<0 else -20))
    B+=[ell(X-118,660,17,17,'url(#go)'),ell(X+118,660,17,17,'url(#go)'),line([(X-104,668),(X,700),(X+104,668)],'url(#go)',4),ell(X-118,660,8,8,'#7fe0ff'),ell(X+118,660,8,8,'#7fe0ff')]
    # 袖子、水晶球、手
    for s in(-1,1):
        B.append(path(sm([(X+s*160,1010),(X+s*230,960),(X+s*330,1010),(X+s*400,1200),(X+s*130,1200),(X+s*150,1110)]),'#30288c'));B+=folds(r,('#070c34','#9ab4ff'),[[(X+s*230,1010),(X+s*250,1080),(X+s*230,1160)],[(X+s*290,1030),(X+s*320,1140)]],16);B.append(line([(X+s*232,960),(X+s*168,1010),(X+s*150,1080),(X+s*146,1150)],'url(#go)',8))
    oy=950;D+=[rg('or',X-20,oy+20,136,[(0,'#ffffff'),(.18,'#c8f6ff'),(.45,'#58b4f0'),(.78,'#2a4ac0'),(1,'#141a66')]),rg('ogl',X,oy,330,[(0,'#9ae8ff',.85),(.42,'#6ab8ff',.34),(1,'#6ab8ff',0)]),'<clipPath id="oc"><circle cx="%d" cy="%d" r="128"/></clipPath>'%(X,oy)]
    B.append(ell(X,oy,330,330,'url(#ogl)'))
    sw=[]
    for i in range(16):
        a=i*.8;sw.append(line([(X+(20+i*7)*math.cos(a+j*.5),oy+(16+i*6)*math.sin(a+j*.5)) for j in range(5)],'#e8fbff' if i%2 else '#9a8aff',3+r.random()*8,opacity='%.2f'%r.uniform(.25,.6)))
    B.append(g([ell(X,oy,128,128,'url(#or)'),blur(4,sw),'<path d="M%d %dA40 40 0 1 0 %d %dA31 31 0 1 1 %d %dZ" fill="#fffbe0" opacity=".9" transform="rotate(-25 %d %d)"/>'%(X,oy-40,X,oy+40,X,oy-40,X,oy)]+[ell(X+r.uniform(-100,100),oy+r.uniform(-100,100),*(2*[1+2.4*r.random()]),'#ffffff',opacity='.9') for _ in range(34)],clip_path='url(#oc)'))
    B+=[ell(X,oy,128,128,'none',stroke='#d8f8ff',stroke_width=3,opacity='.8'),blur(4,[path(sm([(X-92,oy-60),(X-50,oy-104),(X,oy-114),(X-40,oy-92),(X-76,oy-50)]),'#ffffff',opacity='.9')])]
    for s in(-1,1):B+=hand(X,s,('#e8b498','#b0705e','#5a2c40','#ffe6d0'),r)
    D+=[rg('ol',X,930,640,[(0,'#7ad8ff',.55),(.5,'#5a8aff',.22),(1,'#5a8aff',0)]),rg('vg',X,540,790,[(0,'#000',0),(.6,'#000',0),(1,'#04041a',.8)])]
    B+=['<rect width="768" height="1152" fill="url(#ol)" style="mix-blend-mode:soft-light"/>','<rect width="768" height="1152" fill="url(#vg)"/>']+[ell(X+r.gauss(0,170),r.uniform(560,1130),*(2*[1+3*r.random()]),'#c8f2ff' if r.random()<.6 else '#ffe2a0',opacity='%.2f'%r.uniform(.4,.95)) for _ in range(60)]
    n=noise('nz');return doc(D+n[0],B+n[1])
