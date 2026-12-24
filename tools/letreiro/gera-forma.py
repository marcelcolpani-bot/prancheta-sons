"""Letras próprias do Elástico FC, geométricas, quadradas de canto redondo, A sem travessa.
Uso: python3 gera-forma.py ../../cena-abertura/letreiro-forma.js"""
import json,sys
from shapely.geometry import Polygon,box,Point
from shapely.ops import transform,unary_union
from shapely import segmentize
def rr(x0,y0,x1,y1,tl=0,tr=0,br=0,bl=0):
    p=box(x0,y0,x1,y1)
    for r,cx,cy,sx,sy in((tl,x0,y1,1,-1),(tr,x1,y1,-1,-1),(br,x1,y0,-1,1),(bl,x0,y0,1,1)):
        if r:p=p.difference(box(*sorted((cx,cx+sx*r))[:1],*sorted((cy,cy+sy*r))[:1],max(cx,cx+sx*r),max(cy,cy+sy*r)).difference(Point(cx+sx*r,cy+sy*r).buffer(r,quad_segs=24)))
    return p
P=Polygon
def letras(w,S,H):
    a=H;b=100-H;m0=50-H*.47;m1=50+H*.47;R=S*.80;q=S*.30
    E=rr(0,0,w,100,tl=R*.8).difference(rr(S,a,w+9,m0,tl=q,bl=q)).difference(rr(S,m1,w+9,b,tl=q,bl=q)).difference(box(w-w*.09,a,w+9,b))
    L=rr(0,0,w*.94,100).difference(rr(S,a,w*2,120,bl=q))
    il=lambda y:-6+S*.93+y*(w*.42+6)/100
    ir=lambda y:w*1.10-S*.90-y*w*.24/100
    ap=(w*1.10-S*1.83+6)/((w*.66+6)/100);y1,y2=a*.50,a*1.22
    A=P([(-6,0),(w*.42,100),(w*.86,100),(w*1.10,0)]).difference(P([(il(-1),-1),(il(y1),y1),(ir(y1),y1),(ir(-1),-1)])).difference(P([(il(y2),y2),(il(ap),ap),(ir(y2),y2)]))
    Sg=rr(0,0,w,100,tl=R,br=R).difference(rr(S,m1,w+9,b,tl=q,bl=q)).difference(rr(-9,a,w-S,m0,tr=q,br=q))
    k=lambda cx,cy,sx,sy,r:box(min(cx,cx+sx*r),min(cy,cy+sy*r),max(cx,cx+sx*r),max(cy,cy+sy*r)).difference(Point(cx+sx*r,cy+sy*r).buffer(r,quad_segs=24))
    Sg=Sg.difference(k(0,m0,1,1,R*.8)).difference(k(w,m1,-1,-1,R*.8))
    T=box(0,b,w,100).union(box(w/2-S/2,0,w/2+S/2,100));I=box(0,0,S,100)
    C=rr(0,0,w,100,tl=R,bl=R).difference(rr(S,a,w+9,b,tl=q,bl=q));O=rr(0,0,w,100,R,R,R,R).difference(rr(S,a,w-S,b,q,q,q,q))
    F=rr(0,0,w,100,tl=0).difference(rr(S,m1,w+9,b,tl=q,bl=q)).difference(rr(S,-9,w+9,m0-1,tl=q)).difference(box(w-w*.10,-1,w+9,b))
    return E,L,A,Sg,T,I,C,O,F,C
def forma(w,S,H,incl,queda,pe,g,esp):
    G=letras(w,S,H);x=0;L=[];c=w*.56;ac=P([(c-9,110),(c+10,110),(c+21,125.5),(c+4,125.5)]);kern={2:-S*.05,3:g*.2,4:-S*.05,5:g*.25,6:g*.15,9:0};pos=[]
    for i,p in enumerate(G):
        if i==8:n=x-g;x+=esp
        x+=kern.get(i,0);pos.append(x);x+=p.bounds[2]+g
    W=x-g+incl*100
    def war(X,Y,Z=None):
        r=[],[]
        for a,b in zip(X,Y):
            a=a+b*incl;yd=100-b;u=max(0,min(1,a/W));v=yd/100;s=(1-u)**2.1
            r[0].append(a-pe*(1-u)**5*max(0,v)**1.6);r[1].append(yd+queda*s*max(0,v))
        return r
    for i,p in enumerate(G):
        if i==2:p=p.union(ac)
        p=transform(war,segmentize(transform(lambda X,Y,Z=None:([a+pos[i] for a in X],Y),p),2.5)).simplify(.03)
        d="".join("M"+"L".join(f"{a:.1f} {b:.1f}" for a,b in r.coords[:-1])+"Z" for q in getattr(p,"geoms",[p]) for r in [q.exterior,*q.interiors]);b=p.bounds;L.append({"d":d,"x":round(b[0],1),"w":round(b[2]-b[0],1)})
    # o traço acompanha a base esticada: fino, engrossa e afina
    base=lambda u:100+queda*(1-u)**2.1
    N=60;c=[];e=[]
    for i in range(N+1):
        k=i/N;u=-.075+k*.93;y=base(u)+13+7*(1-k)**2;t=8.6*(k**.75*(1-k))**.8*2.0;c.append((u*W,y-t*.35));e.append((u*W,y+t*.65))
    t1="M"+"L".join(f"{a:.1f} {b:.1f}" for a,b in c+e[::-1])+"Z"
    return{"W":round(W,1),"N":round(L[7]["x"]+L[7]["w"],1),"FX":L[8]["x"],"L":L,"t1":t1,"cy":round((-33+base(0)+24)/2,1),"y0":-38,"y1":round(base(0)+30,1)}

orig=letras
def letras(w,S,H):
    G=list(orig(w,S,H));b=w*1.12;c=b/2;k=(c-S*.62)/100;ap=(c-S*1.12)/k   # A simétrico: a ponta fica no meio da base
    A=P([(0,0),(k*100,100),(b-k*100,100),(b,0)]).difference(P([(S*1.12-k,-1),(c,ap),(b-S*1.12+k,-1)]))
    G[2]=A;return G
TRI=True   # triângulo turquesa dentro do A (escolha do Marcel, 24/dez)
f=forma(92,22,20,0,0,0,9,30);W=f["W"]
f.update(t1=f"M0 121L{W*.5:.1f} 119.3L{W} 121L{W*.5:.1f} 122.7Z",cy=47,q=0,s0=0,s1=1,dy=21,cx=.5,lg=1.05,reto=1)
if TRI:c=f["L"][2]["x"]+f["L"][2]["w"]/2;f["tri"]=f"M{c-8.5:.1f} 92L{c+8.5:.1f} 92L{c:.1f} 75.5Z"
open(sys.argv[1],"w").write("/* gerado por tools/letreiro/gera-forma.py */\nwindow.ELForma="+json.dumps(f,separators=(",",":"))+";\n")
