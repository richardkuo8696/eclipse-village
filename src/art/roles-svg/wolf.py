from lib import *
def wolf(tint=None,iris=('#fff3a8','#ffc53a','#d9761a','#5a2408'),glow='#ffb030',extra=None,sky={}):
    r=random.Random(7);D,B=night(r,(384,300,250),**sky);X=384
    G=lambda u,y,a,b,su,sv:math.exp(-((u-a)/su)**2-((y-b)/sv)**2)
    # 毛色：由幾團顏色疊出狼的臉
    spots=[(0,330,150,120,'#454d64',1.6),(150,330,70,90,'#2b3247',1.5),(0,400,24,110,'#1f2538',2.6),(66,384,30,17,'#dfe4ee',2.6),(120,455,40,26,'#2f3547',1.4),(0,555,27,75,'#4b4b5a',3.4),(58,620,30,50,'#f2f5fb',3.2),(66,520,26,46,'#8a8f9f',2.2),(112,600,20,60,'#6b748c',2.0),(95,520,38,40,'#aeb7c9',1.6),(172,560,52,80,'#eef2fa',2.6),(240,560,34,120,'#333b52',2.4),(0,745,75,50,'#eef2fa',2.6),(205,690,50,70,'#5d6780',2.0),(0,900,120,170,'#d3dae8',1.7),(150,860,70,190,'#8e99b1',1.6),(290,900,110,260,'#3b4459',1.8),(0,1120,120,140,'#a9b3c8',1.5)]
    def col(x,y):
        u=abs(x-X);c=[70*.25,78*.25,100*.25];w=.25
        for a,b,su,sv,h,k in spots:
            q=G(u,y,a,b,su,sv)*k;h=rgb(h);w+=q
            for i in range(3):c[i]+=h[i]*q
        q='#%02x%02x%02x'%tuple(int(v/w) for v in c);return tint(q) if tint else q
    # 右半輪廓
    head=[(0,262),(70,262),(120,280),(170,330),(205,400),(228,470),(262,545),(268,610),(236,668),(196,712),(140,752),(80,790),(0,806)]
    def hw(y):
        for(a,b)in zip(head,head[1:]):
            if a[1]<=y<=b[1] and b[1]>a[1]:return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])
        return 0
    light=lambda x,y:.62+.38*max(0,min(1,(x-150)/480))
    def tone(c,x,y,r,edge=0,dark=0):
        c=mix(c,'#0d1433',max(0,.40-.40*light(x,y))+dark);c=mix(c,'#0a0f28',.0+.20*r.random()) if r.random()<.5 else mix(c,'#ffffff',.10*r.random())
        return mix(c,'#bcd4ff',edge)
    # 身體
    body=mir([(0,640),(200,650),(300,760),(352,900),(384,1060),(400,1200)]);B.append(path(sm([(X+x,y) for x,y in body]),'#232a40'))
    S=[]
    for i in range(5200):
        y=640+(1175-640)*r.random();t=(y-640)/512;m=210+190*min(1,t*1.4)**.8;u=(r.random()*2-1);x=X+u*m;S.append((y,x,u,m))
    S.sort(key=lambda s:-s[0]+r.random()*46)
    for y,x,u,m in S:
        e=max(0,abs(u)-.86)/.14;a=math.pi/2-u*.75+r.gauss(0,.13)+.10*math.sin(y*.03+x*.02);L=r.uniform(52,96);B.append(strand(x,y-20,a,L,r.uniform(7,12),tone(col(x,y),x,y,r,.62*e*(1 if x>X else .55)*r.random(),.16*max(0,1-(y-690)/130) if y<820 and abs(x-X)<240 else 0),r.gauss(0,.10)))
    # 頭下陰影
    B.append(blur(20,[ell(X,835,190,60,'#0a1028',opacity='.62')]))
    # 耳朵
    for s in(-1,1):
        E=[(62,300),(96,205),(150,92),(172,64),(196,120),(222,230),(222,350),(150,360)];P=[(X+s*x,y) for x,y in E];B.append(path(sm(P,True,7),'#2c3449'))
        I=[(104,300),(122,215),(160,122),(172,104),(184,150),(200,240),(196,320)];B.append(path(sm([(X+s*x,y) for x,y in I]),'#3d2f3f'));B.append(blur(7,[path(sm([(X+s*(x*.6+62),y*.7+80) for x,y in I]),'#120c1c',opacity='.8')]))
        for i in range(330):   # 外緣短毛
            t=r.random();q=at(E[:7],t);jx=r.uniform(0,20)*(1 if t<.45 else -1);x,y=X+s*(q[0]+jx*.6),q[1]+r.uniform(0,16);a=-math.pi/2+s*(.30 if t<.5 else .12)+r.gauss(0,.18);lit=(.75 if s>0 else .45) if t>.42 else .15
            B.append(strand(x,y+14,a,r.uniform(20,40),r.uniform(4,7),tone(mix('#4c556c','#262d42',r.random()),x,y,r,lit*r.random())))
        for i in range(110):   # 耳內長毛
            t=r.random();x=X+s*(100+70*t+r.gauss(0,5));y=330-40*t*r.random();a=-math.pi/2+s*(.05+.38*(1-t))+r.gauss(0,.10);B.append(strand(x,y,a,r.uniform(80,175)*(1-.25*t),r.uniform(4,8),tone(mix('#8d97ad','#d9dfec',r.random()),x,y,r,0,.10+.25*r.random()),s*.10))
    B.append(path(sm([(X+x,y) for x,y in mir([(x*.95,y) for x,y in head])]),'#333b50'))
    B.append(blur(20,[ell(X-52,650,58,60,'#8c95ab'),ell(X+52,650,58,60,'#a3adc4'),ell(X,760,80,40,'#8c95ab')]))
    # 臉毛：由鼻子往外長，離鼻子遠的先畫
    N=(X,632);S=[]
    while len(S)<8800:
        y=r.uniform(262,806);m=hw(y);x=X+r.uniform(-1,1)*m
        u=abs(x-X);
        S.append(((math.hypot((x-N[0])*1.0,(y-N[1])*(.85 if y<632 else 1.5))),x,y,m))
    S.sort(key=lambda s:-s[0]+r.random()*20)
    for d,x,y,m in S:
        u=x-X;dx,dy=u,(y-N[1])*.9
        if y>640:dx,dy=u*.75,60+(y-640)*.6
        if abs(u)>95 and y>420:dy+=140*min(1,(abs(u)-95)/90)*min(1,(y-420)/120)
        if abs(u)<46 and y<632:dx*=.55;dy-=30
        a=math.atan2(dy,dx)+r.gauss(0,.13);k=min(1,max(0,(d-60)/210));L=13+44*k*r.uniform(.75,1.2)+(26 if abs(u)>170 and y>460 else 0)
        e=max(0,abs(u)/max(m,1)-.84)/.16;shd=.30*math.exp(-((abs(u)-78)/30)**2-((y-520)/60)**2)+(.22*math.exp(-(u/170)**2-((y-792)/26)**2))+(.12 if u<0 else 0)*min(1,abs(u)/160)+.34*math.exp(-((abs(u)-118)/17)**2-((y-650)/70)**2)
        B.append(strand(x,y,a,L,2.6+6.2*k,tone(col(x,y),x,y,r,(.70 if u>0 else .35)*e*r.random(),shd),r.gauss(0,.09)))
    # 眼睛
    for s in(-1,1):
        ex,ey=X+s*92,452;P=lambda q:[(X+s*x,y) for x,y in q]
        B.append(blur(12,[ell(ex,ey,54,32,'#0a0e20',opacity='.70')]));B.append(blur(4,[path(sm(P([(38,498),(58,470),(66,476),(50,540),(40,560)])),'#141a2e',opacity='.75')]))
        B.append(path(sm(P([(44,486),(66,450),(100,426),(136,428),(148,440),(126,466),(92,478),(66,480)]),True,6),'#090a14'))
        eye=sm(P([(60,474),(74,450),(102,436),(130,439),(138,444),(118,462),(92,470)]),True,6);D.append('<clipPath id="e%d"><path d="%s"/></clipPath>'%(s+1,eye));D.append(rg('ir%d'%(s+1),ex+s*8,452,27,list(zip((0,.45,.8,1),iris))))
        B.append(g(['<rect width="768" height="1152" fill="#2b1a14"/>',ell(ex+s*8,452,25,25,'url(#ir%d)'%(s+1)),*[line([(ex+s*8+9*math.cos(q),452+9*math.sin(q)),(ex+s*8+22*math.cos(q),452+22*math.sin(q))],'#8a4610',1,opacity='.55') for q in[i*.35 for i in range(18)]],ell(ex+s*8,452,8.5,8.5,'#05050a'),blur(4,[ell(ex,434,52,10,'#05050c',opacity='.85')]),ell(ex+s*8+7,444,4.6,4.2,'#ffffff'),ell(ex+s*8-8,461,2.4,2,'#ffe9b0',opacity='.8')],clip_path='url(#e%d)'%(s+1)))
        B.append(blur(20,[ell(ex+s*8,452,30,20,glow,opacity='.35')]))
        for i in range(46):   # 眉骨的毛蓋住上眼線
            t=i/45;x=X+s*(44+100*t);y=462-50*math.sin(min(1,t*1.15)*1.45)+4;B.append(strand(x,y+r.uniform(-3,2),-math.pi/2+s*(.75+.35*t)+r.gauss(0,.15),r.uniform(14,26),r.uniform(3.5,6),tone(mix('#262c40','#59627a',r.random()),x,y,r)))
    # 鼻
    D+=[lg('ns',0,596,0,672,[(0,'#5a6076'),(.35,'#23263a'),(1,'#07080f')])]
    B.append(blur(7,[ell(X,668,60,22,'#0c1022',opacity='.6')]))
    B.append(path(sm([(X+x,y) for x,y in mir([(0,596),(34,598),(53,612),(50,634),(30,650),(14,668),(0,672)])]),'url(#ns)'))
    for s in(-1,1):B.append(path(sm([(X+s*x,y) for x,y in[(14,632),(26,620),(42,622),(44,632),(30,640),(20,645)]]),'#020205'))
    B.append(blur(2,[path(sm([(X-26,606),(X-4,601),(X+26,604),(X+20,611),(X-14,612)]),'#c4d4f8',opacity='.75')]));B.append(line([(X,640),(X,700)],'#07080f',4))
    # 嘴
    for s in(-1,1):
        q=[(X,700),(X+s*22,711),(X+s*54,717),(X+s*84,716),(X+s*106,722)];B.append(blur(4,[line([(x,y+7) for x,y in q],'#0a0d1c',15,opacity='.7')]));B.append(line(q,'#05060c',5))
        B.append(path(poly([(X+s*56,717),(X+s*63,743),(X+s*73,717)]),'#f4f2e6'));B.append(path(poly([(X+s*56,717),(X+s*60,730),(X+s*64,718)]),'#c0c4d4',opacity='.6'))
        for i in range(12):x,y=X+s*r.uniform(38,86),r.uniform(630,682);B.append(ell(x,y,2,2,'#1a1f33',opacity='.8'))
        for i in range(7):x,y=X+s*r.uniform(50,84),r.uniform(640,680);B.append(line([(x,y),(x+s*70,y-8+i*5),(x+s*r.uniform(130,175),y+i*13-6)],'#eef4ff',1.3,opacity='.55'))
    if extra:extra(D,B,r)
    D+=[rg('vg',X,520,760,[(0,'#000',0),(.62,'#000',0),(1,'#050a24',.8)]),lg('ft',0,900,0,1152,[(0,'#0a1238',0),(1,'#0a1238',.75)])]
    B+=['<rect width="768" height="1152" fill="url(#ft)"/>','<rect width="768" height="1152" fill="url(#vg)"/>']+snow(r,70)
    return doc(D,B)

def hushwolf():
    """噤聲狼：紫白色的狼，嘴巴被布條纏住"""
    def wrap(D,B,r):
        X=384;D.append(lg('wr',200,0,570,0,[(0,'#1a1230'),(.5,'#4a3a86'),(1,'#2a1f52')]))
        for i,(y,h,u,b) in enumerate([(676,54,214,26),(716,52,206,30),(758,44,176,30)]):
            t=[(X-u,y-14),(X-u*.5,y+b*.55),(X,y+b),(X+u*.5,y+b*.55),(X+u,y-14)];q=[(x,yy+h) for x,yy in t]
            B.append(blur(7,[path(sm(t,False)+'L'+sm([(x,yy+10) for x,yy in q[::-1]],False)[1:]+'Z','#05030f',opacity='.7')]));B.append(path(sm(t,False)+'L'+sm(q[::-1],False)[1:]+'Z','url(#wr)'))
            for k in range(3):B.append(line([(x,yy+10+k*14) for x,yy in t],'#9a86e0' if k==0 else '#120a28',2,opacity='.45'))
        for a in(-1,1):B.append(line([(X-38,706-a*30+22),(X+38,706+a*30+22)],'#e8dcff',10));B.append(line([(X-38,703-a*30+22),(X+38,703+a*30+22)],'#ffffff',3,opacity='.8'))
        for s in(-1,1):   # 布條邊緣被毛蓋住
            for i in range(170):x,y=X+s*r.uniform(168,226),r.uniform(648,806);B.append(strand(x,y,math.pi/2-s*(.95)+r.gauss(0,.25),r.uniform(26,54),r.uniform(5,9),mix('#6a5f9a','#e8e2ff',r.random()),r.gauss(0,.1)))
    def tint(c):
        l=sum(rgb(c))/765;return ramp(['#1c1440','#4a3f7c','#9c92c8','#e6e0fa','#ffffff'],l*1.12)
    return wolf(tint,('#ffffff','#e6b0ff','#9a40e8','#3a0a6a'),'#c070ff',wrap,dict(top='#120a3a',bot='#5a3f9a',mist='#b090f0'))
