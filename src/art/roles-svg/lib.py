# 手繪 SVG 身分圖的共用工具：平滑曲線、毛髮筆觸、混色、圖層
import math,random
W,H=768,1152
def rgb(c):return [int(c[i:i+2],16) for i in(1,3,5)]
def mix(a,b,t):
    t=max(0,min(1,t));A,B=rgb(a),rgb(b);return '#%02x%02x%02x'%tuple(round(A[i]+(B[i]-A[i])*t) for i in range(3))
def ramp(cs,t):
    t=max(0,min(.9999,t))*(len(cs)-1);i=int(t);return mix(cs[i],cs[i+1],t-i)
def f(v):return ('%.1f'%v).rstrip('0').rstrip('.')
def sm(p,closed=True,k=6):
    """通過所有點的平滑曲線"""
    n=len(p);g=(lambda i:p[i%n]) if closed else (lambda i:p[max(0,min(n-1,i))])
    d='M%s %s'%(f(p[0][0]),f(p[0][1]))
    for i in range(n if closed else n-1):
        a,b,c,e=g(i-1),g(i),g(i+1),g(i+2)
        d+='C%s %s %s %s %s %s'%tuple(map(f,(b[0]+(c[0]-a[0])/k,b[1]+(c[1]-a[1])/k,c[0]-(e[0]-b[0])/k,c[1]-(e[1]-b[1])/k,c[0],c[1])))
    return d+('Z' if closed else '')
def mir(p):
    """右半邊的點鏡射成整個輪廓（x 為離中線距離）"""
    return p+[(-x,y) for x,y in reversed(p) if abs(x)>.01]
def poly(p):return 'M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in p)+'Z'
def path(d,fill='none',**k):
    return '<path d="%s" fill="%s"%s/>'%(d,fill,''.join(' %s="%s"'%(a.replace('_','-'),v) for a,v in k.items()))
def line(p,c,w,**k):return path(sm(p,False),'none',stroke=c,stroke_width=w,stroke_linecap='round',stroke_linejoin='round',**k)
def ell(x,y,rx,ry,c,**k):return '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="%s"%s/>'%(f(x),f(y),f(rx),f(ry),c,''.join(' %s="%s"'%(a.replace('_','-'),v) for a,v in k.items()))
def g(items,**k):return '<g%s>%s</g>'%(''.join(' %s="%s"'%(a.replace('_','-'),v) for a,v in k.items()),''.join(items))
def strand(x,y,ang,L,w,c,bend=0,op=1):
    """一根毛：根部寬、尖端細"""
    dx,dy=math.cos(ang),math.sin(ang);nx,ny=-dy,dx
    tx,ty=x+dx*L+nx*bend*L,y+dy*L+ny*bend*L;mx,my=x+dx*L*.5-nx*bend*L*.12,y+dy*L*.5-ny*bend*L*.12;h=w/2
    d='M%s %sQ%s %s %s %sQ%s %s %s %sZ'%tuple(map(f,(x+nx*h*.6,y+ny*h*.6,mx+nx*h,my+ny*h,tx,ty,mx-nx*h,my-ny*h,x-nx*h*.6,y-ny*h*.6)))
    return '<path d="%s" fill="%s"%s/>'%(d,c,'' if op==1 else ' opacity="%s"'%f(op*1.0))
def lock(p,w,c,op=1):
    """一縷頭髮：沿曲線漸細"""
    n=len(p);L,R=[],[]
    for i,(x,y) in enumerate(p):
        a=p[max(0,i-1)];b=p[min(n-1,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];m=math.hypot(dx,dy) or 1;t=i/(n-1);h=w/2*(.45+.55*math.sin(math.pi*min(1,t*1.15+.12)))*(1-t**4)
        L.append((x-dy/m*h,y+dx/m*h));R.append((x+dy/m*h,y-dx/m*h))
    d=sm(L,False)+'L'+sm(R[::-1],False)[1:]+'Z'
    return '<path d="%s" fill="%s"%s/>'%(d,c,'' if op==1 else ' opacity="%.2f"'%op)
def at(p,t):
    """折線上 0..1 位置"""
    t=max(0,min(.9999,t))*(len(p)-1);i=int(t);u=t-i
    q=[p[max(0,i-1)],p[i],p[i+1],p[min(len(p)-1,i+2)]]
    return tuple(.5*(2*q[1][k]+(q[2][k]-q[0][k])*u+(2*q[0][k]-5*q[1][k]+4*q[2][k]-q[3][k])*u*u+(3*q[1][k]-q[0][k]-3*q[2][k]+q[3][k])*u**3) for k in(0,1))
def hair(guides,n,cols,w,r,jit=6,shade=None,op=1,order=None):
    """在幾條導引曲線之間內插出很多縷頭髮"""
    out=[]
    for i in range(n):
        s=r.random() if order is None else order(i/n,r);out_p=[]
        k=s*(len(guides)-1);a=min(int(k),len(guides)-2);u=k-a;jx,jy=r.gauss(0,jit),r.gauss(0,jit*.6);cut=.78+.22*r.random()
        for j in range(7):
            t=j/6*cut;A,B=at(guides[a],t),at(guides[a+1],t);out_p.append((A[0]+(B[0]-A[0])*u+jx*(.3+t),A[1]+(B[1]-A[1])*u+jy*(.3+t)))
        c=ramp(cols,(shade(s,r) if shade else r.random()));out.append(lock(out_p,w*(.6+.8*r.random()),c,op))
    return out
BLUR=[2,4,7,12,20,34,60]
def doc(defs,body):
    fl=''.join('<filter id="b%d" x="-60%%" y="-60%%" width="220%%" height="220%%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="%d"/></filter>'%(b,b) for b in BLUR)
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><defs>%s%s</defs>%s</svg>'%(W,H,W,H,fl,''.join(defs),''.join(body))
def rg(id,cx,cy,r,st,**k):return '<radialGradient id="%s" gradientUnits="userSpaceOnUse" cx="%s" cy="%s" r="%s"%s>%s</radialGradient>'%(id,cx,cy,r,''.join(' %s="%s"'%(a,v) for a,v in k.items()),stops(st))
def lg(id,x1,y1,x2,y2,st):return '<linearGradient id="%s" gradientUnits="userSpaceOnUse" x1="%s" y1="%s" x2="%s" y2="%s">%s</linearGradient>'%(id,x1,y1,x2,y2,stops(st))
def stops(st):return ''.join('<stop offset="%s" stop-color="%s"%s/>'%(s[0],s[1],'' if len(s)<3 else ' stop-opacity="%s"'%s[2]) for s in st)
def blur(b,items,**k):return g(items,filter='url(#b%d)'%b,**k)
# ── 背景 ──
def night(r,moon=(560,250,170),trees=True,top='#0b1640',bot='#3a5aa0',mist='#7fa4e0'):
    D=[lg('sky',0,0,0,H,[(0,top),(.55,mix(top,bot,.6)),(1,bot)])];x,y,R=moon
    D+=[rg('mglow',x,y,R*2.6,[(0,'#dfeaff',.75),(.38,'#8fb2ff',.35),(1,'#8fb2ff',0)]),rg('mface',x-R*.3,y-R*.3,R*1.5,[(0,'#fffdf2'),(.6,'#f3e4b8'),(1,'#d8b878')])]
    B=['<rect width="768" height="1152" fill="url(#sky)"/>',ell(x,y,R*2.6,R*2.6,'url(#mglow)')]
    for i in range(90):B.append(ell(r.random()*W,r.random()*620,*(2*[.6+r.random()*1.6]),'#dfe8ff',opacity='%.2f'%(.25+.7*r.random())))
    D.append('<clipPath id="mc"><circle cx="%s" cy="%s" r="%s"/></clipPath>'%(x,y,R))
    B.append(g([ell(x,y,R,R,'url(#mface)'),blur(7,[ell(x+R*a,y+R*b,R*c,R*c*.7,'#c9a468',opacity='.45') for a,b,c in[(-.3,-.2,.25),(.25,.3,.3),(-.35,.45,.16),(.4,-.35,.14)]]),blur(12,[ell(x+R*.62,y-R*.30,R*1.0,R*1.0,'#141c46',opacity='.93')])],clip_path='url(#mc)'))
    if trees:
        for lay,(yb,s,c) in enumerate([(700,.8,mix(top,bot,.75)),(800,1.1,mix(top,bot,.42)),(930,1.5,mix(top,'#000000',.15))]):
            for i in range(9 if lay<2 else 7):
                tx=(i+.5+r.uniform(-.35,.35))*W/(9 if lay<2 else 7);h=(300+140*r.random())*s;w=(70+20*r.random())*s;p=[(tx,yb-h)];q=[]
                for k in range(1,9):
                    t=k/8;ww=w*t**.85;yy=yb-h+h*t;p+=[(tx+ww*(1+.12*r.random()),yy),(tx+ww*.55,yy-h*.02)];q=[(tx-ww*.55,yy-h*.02),(tx-ww*(1+.12*r.random()),yy)][::-1]+q if 0 else [(tx-ww*(1+.12*r.random()),yy),(tx-ww*.55,yy-h*.02)][::-1]+q
                B.append(path(poly(p+[(tx,yb)]+[*q]),c))
            B.append(blur(34,[ell(W/2,yb-10,560,70,mist,opacity='.28')]))
            B.append('<rect y="%d" width="768" height="600" fill="%s"/>'%(yb,c))
    return D,B
def snow(r,n,c='#eaf2ff',ymin=0,ymax=H):return [ell(r.random()*W,r.uniform(ymin,ymax),*(2*[1+r.random()**3*5]),c,opacity='%.2f'%(.3+.6*r.random())) for _ in range(n)]
