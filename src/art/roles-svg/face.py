# 寫實比例的人臉：先鋪膚色，再疊柔邊的陰影和亮面，最後畫清楚的五官
from lib import *
def face(id,cx,cy,k,o,r):
    """cx,cy＝兩眼中點；k＝縮放。回傳 defs, 圖層（臉部座標：眼距 ±58，下巴約 y=200）"""
    S=o['skin'];base,sh,dp,hi=S;D=[];F=[];M=lambda p:mir(p)
    jaw=o.get('jaw',1);out=sm(M([(0,-190),(72,-182),(116,-130),(130,-50),(128,30),(119*(.5+.5*jaw),92),(94*jaw,146),(52*jaw,188),(20,204),(0,206)]),True,6)
    D.append('<clipPath id="%sf"><path d="%s"/></clipPath>'%(id,out));L=o.get('side',-1)   # 光從哪邊來
    D.append(lg(id+'g',-130*-L,0,130*-L,40,[(0,mix(base,hi,.35)),(.45,base),(.8,sh),(1,mix(sh,dp,.6))]))
    # 耳
    for s in(-1,1):F.append(path(sm([(s*122,-26),(s*146,-34),(s*152,0),(s*142,44),(s*124,56)]),mix(base,sh,.75 if s==L else 1)));F.append(blur(4,[path(sm([(s*130,-12),(s*142,-16),(s*142,12),(s*132,34)]),dp,opacity='.6')]))
    F.append(path(out,'url(#%sg)'%id));A=[]
    e=lambda x,y,a,b,c,op:ell(x,y,a,b,c,opacity=op)
    # 大塊明暗
    A.append(blur(20,[e(0,-190,150,48,dp,.55),e(-126,40,34,120,dp,.45),e(126,40,34,120,dp,.55),e(0,214,110,32,dp,.65),*[path(sm([(s*122,36),(s*84,66),(s*58,112),(s*82,150),(s*124,110)]),sh,opacity=o.get('hollow',.8)) for s in(-1,1)]]))
    A.append(blur(12,[*[e(s*58,-8,46,26,dp,o.get('socket',.6)) for s in(-1,1)],*[path(sm([(s*16,-34),(s*26,-8),(s*20,36),(s*34,78),(s*20,84),(s*12,40)]),dp if s!=L else sh,opacity=.62 if s!=L else .4) for s in(-1,1)],e(0,176-14,34,10,dp,.35)]))
    A.append(blur(12,[e(0,-112,70,34,hi,.55),*[e(s*82,42,27,16,hi,.62 if s==L else .30) for s in(-1,1)],e(0,186,22,11,hi,.42)]))
    A.append(blur(7,[path(sm([(-8,-26),(8,-26),(9,30),(13,62),(0,72),(-13,62),(-9,30)]),hi,opacity='.75'),e(0,98,33,8,dp,.7),e(0,160,30,8,dp,.5),*[e(s*60,-37,40,7,hi,.35) for s in(-1,1)]]))
    if o.get('flush'):A.append(blur(20,[*[e(s*80,52,38,24,o['flush'],.5) for s in(-1,1)],e(0,66,20,14,o['flush'],.45)]))
    if o.get('bags'):
        for s in(-1,1):A+= [blur(7,[path(sm([(s*26,14),(s*58,26),(s*94,12),(s*88,34),(s*58,45),(s*32,34)]),'#5a3048',opacity=o['bags'])]),blur(2,[line([(s*28,18),(s*56,36),(s*92,20)],dp,3,opacity='.75'),line([(s*34,16),(s*58,26),(s*86,14)],hi,2.4,opacity='.35')])]
    # 皺紋
    w=o.get('age',0)
    if w:
        q=[]
        for s in(-1,1):q+=[line([(s*32,74),(s*52,98),(s*60,132)],dp,5,opacity=w),line([(s*102,-12),(s*118,-20)],dp,2.4,opacity=w*.8),line([(s*103,-3),(s*121,-3)],dp,2.4,opacity=w*.8),line([(s*101,6),(s*117,14)],dp,2.4,opacity=w*.8),line([(s*9,-46),(s*7,-26)],dp,3.2,opacity=w)]
        for i,y in enumerate((-88,-108,-128)):q.append(line([(-62+i*6,y+3),(-28,y-3),(0,y+2),(28,y-3),(62-i*6,y+3)],dp,3,opacity=w*.8));q.append(line([(-60+i*6,y+8),(-28,y+2),(0,y+7),(28,y+2),(60-i*6,y+8)],hi,2.4,opacity=w*.4))
        A.append(blur(2,q))
    # 鼻
    n=o.get('nose',1);A.append(blur(4,[e(0,72,16*n,13,hi,.45),*[e(s*21*n,78,10,11,mix(base,sh,.6),.8) for s in(-1,1)],*[line([(s*20*n,62),(s*33*n,76),(s*28*n,90)],dp,5,opacity=.55) for s in(-1,1)]]))
    A.append(path(sm([(-25*n,88),(-14,84),(0,93),(14,84),(25*n,88),(12,95),(0,98),(-12,95)]),mix(dp,'#1a0808',.35),opacity='.75'));A.append(blur(2,[*[e(s*12.5*n,88,7.5,4,'#1a0a0a',.95) for s in(-1,1)],e(-4 if L<0 else 4,68,5,4,'#ffffff',.40)]))
    # 眼
    op=o.get('open',1);gz=o.get('gaze',(0,0));tl=o.get('tilt',0)
    for s in(-1,1):
        c='%se%d'%(id,s+1);T=[(28,5),(42,-9*op),(60,-13*op),(78,-8*op-tl),(90,1-tl)];U=[(76,10*min(1,op+.25)),(58,13*min(1,op+.25)),(42,11*min(1,op+.25))]
        P=lambda q:[(s*x,y) for x,y in q];eye=sm(P(T+U),True,6);D.append('<clipPath id="%s"><path d="%s"/></clipPath>'%(c,eye));ix,iy=s*59+gz[0],-1+gz[1];C=o['eye'];D.append(rg(c+'i',f(ix),f(iy+3),15,[(0,C[2]),(.55,C[1]),(1,C[0])]))
        A.append(blur(4,[path(sm(P([(24,8),(40,-20*op-4),(62,-26*op-4),(84,-20*op-tl-2),(97,2-tl),(76,18),(44,18)])),dp,opacity='.55')]))
        A.append(g(['<rect x="-140" y="-60" width="280" height="120" fill="%s"/>'%o.get('sclera','#d8cfc6'),blur(4,[e(s*30,4,8,12,'#a86a60',.55),e(s*90,2,9,12,'#8a5a58',.5)]),ell(ix,iy,15,15,'url(#%si)'%c),*[line([(ix+6*math.cos(t),iy+6*math.sin(t)),(ix+13*math.cos(t),iy+13*math.sin(t))],C[0],1,opacity='.5') for t in[i*.42 for i in range(15)]],ell(ix,iy,15,15,'none',stroke='#0c0a10',stroke_width='2.2',opacity='.8'),ell(ix,iy,6.4,6.4,'#050507'),blur(4,[path(sm(P([(24,6),(42,-10*op),(60,-14*op),(80,-9*op-tl),(94,0-tl),(80,-26),(44,-28)])),'#0a0608',opacity='.75')]),ell(ix+(5 if L>0 else -5),iy-4,3.4,3.2,'#ffffff'),ell(ix+(-5 if L>0 else 5),iy+6,2,1.6,o.get('glint','#ffffff'),opacity='.8')],clip_path='url(#%s)'%c))
        A.append(line(P([(26,7)]+T[1:]+[(97,2-tl)]),'#120a0c',o.get('lash',4.2)));A.append(line(P([(34,12)]+U[::-1]+[(90,3-tl)]),mix(dp,'#1a0a0a',.4),1.8,opacity='.8'));A.append(blur(2,[line(P([(40,-20*op-5),(60,-25*op-6),(82,-19*op-tl-5),(96,-7-tl)]),dp,3.2,opacity='.85')]));A.append(blur(2,[line(P([(38,17),(58,20),(80,16)]),hi,2.4,opacity='.4')]))
        if o.get('lashes'):
            for i in range(9):
                t=i/8;x,y=at(T,.25+.75*t);A.append(strand(s*x,y,-math.pi/2+s*(-.25+1.15*t),9+5*t,2.4,'#0c0608'))
        # 眉
        bh=o.get('browh',-44);ba=o.get('browa',0)
        for i in range(o.get('brown',70)):
            t=r.random();x=26+76*t;y=bh+ba*(1-t)-13*math.sin(math.pi*min(1,t*1.05)*.85)*o.get('browc',1)+9*max(0,t-.6)/.4+r.gauss(0,o.get('browj',4.2)*(1-.62*t));A.append(strand(s*x,y,(lambda q:-q if s>0 else math.pi+q)(o.get('browd',.95)*(1-t)-.12*t)+r.gauss(0,o.get('browg',.14)),r.uniform(11,20),r.uniform(2,3.6),mix(o['brow'][0],o['brow'][1],r.random())))
    # 嘴
    mw=o.get('mouth',38);my=o.get('mouthy',130);mc=o.get('smile',0);lp=o['lip'];full=o.get('full',1)
    cl=[(-mw,my-mc),(-mw*.5,my+1),(-mw*.14,my-2),(0,my+1),(mw*.14,my-2),(mw*.5,my+1),(mw,my-mc)]
    A.append(path(sm(cl+[(mw*.55,my-9*full),(mw*.16,my-13*full),(0,my-9*full),(-mw*.16,my-13*full),(-mw*.55,my-9*full)],True,7),lp[0]));A.append(path(sm(cl+[(mw*.6,my+13*full),(mw*.25,my+18*full),(-mw*.25,my+18*full),(-mw*.6,my+13*full)],True,7),lp[1]))
    A.append(blur(2,[ell(-4*-L,my+9*full,mw*.34,3.4*full,lp[2],opacity='.65'),line([(-mw*.2,my-13*full),(0,my-9*full),(mw*.2,my-13*full)],hi,2,opacity='.4')]));A.append(line(cl,'#2a0f10',2.6));A.append(blur(4,[*[e(s*(mw+4),my-mc+1,7,7,dp,.6) for s in(-1,1)],e(0,my+25*full,mw*.6,5,dp,.55)]))
    A+=o.get('extra',[])
    F.append(g(A,clip_path='url(#%sf)'%id))
    return D,[g(F,transform='translate(%s %s) rotate(%s) scale(%s)'%(cx,cy,o.get('rot',0),k))]
def folds(r,cs,lines,w=18):
    """布料皺褶：柔邊暗線＋旁邊的亮線"""
    d,h=cs;q=[]
    for p in lines:q+=[blur(7,[line(p,d,w*r.uniform(.8,1.3),opacity='.5')]),blur(4,[line([(x+w*.8,y-2) for x,y in p],h,w*.30,opacity='.26')])]
    return q
def noise(id,op=.10,fq=.9):return ['<filter id="%s" x="0" y="0" width="100%%" height="100%%"><feTurbulence type="fractalNoise" baseFrequency="%s" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.4 -.35"/></filter>'%(id,fq)],['<rect width="768" height="1152" filter="url(#%s)" opacity="%s" style="mix-blend-mode:overlay"/>'%(id,op)]
