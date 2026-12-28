"""Taças do Elástico FC em 3D (Blender/Cycles). Desenho próprio, nenhuma imita troféu real.
Uso: python3 tacas.py pasta tamanho amostras [nome nome ...]"""
import bpy,math,sys,time
from mathutils import Vector
out,RES,SPP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);so=sys.argv[4:]
def limpa():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(n,cor,metal=1,rug=.18,vidro=0,emi=0,coat=0):
    m=bpy.data.materials.get(n)
    if m:return m
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes["Principled BSDF"];I=b.inputs
    I["Base Color"].default_value=(*cor,1);I["Metallic"].default_value=metal;I["Roughness"].default_value=rug
    if vidro:I["Transmission Weight"].default_value=vidro;I["IOR"].default_value=1.45
    if emi:I["Emission Color"].default_value=(*cor,1);I["Emission Strength"].default_value=emi
    if coat:I["Coat Weight"].default_value=coat;I["Coat Roughness"].default_value=.05
    return m
def M(k):
    return {"ouro":lambda:mat("ouro",(1,.60,.16),rug=.16),"ouroF":lambda:mat("ouroF",(.95,.52,.13),rug=.42),"prata":lambda:mat("prata",(.93,.95,.97),rug=.20),"prataF":lambda:mat("prataF",(.70,.76,.82),rug=.42),
    "bronze":lambda:mat("bronze",(.80,.36,.14),rug=.22),"cobre":lambda:mat("cobre",(.74,.27,.13),rug=.34),"aco":lambda:mat("aco",(.60,.68,.74),rug=.28),
    "base":lambda:mat("base",(.012,.018,.024),metal=0,rug=.12,coat=1),"turq":lambda:mat("turq",(.02,.72,.58),metal=.35,rug=.14,emi=.22,coat=1),"vidro":lambda:mat("vidro",(.55,.97,.90),metal=0,rug=.03,vidro=.92,emi=.05),"cristal":lambda:mat("cristal",(.88,.97,1),metal=0,rug=.02,vidro=.95,emi=.06),"branco":lambda:mat("branco",(.9,.93,.95),metal=0,rug=.25,coat=1),"preto":lambda:mat("preto",(.02,.025,.03),metal=0,rug=.25,coat=1)}[k]()
def obj(n,v,f,m,suave=True):
    me=bpy.data.meshes.new(n);me.from_pydata(v,[],f);me.update();o=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(o);me.materials.append(M(m))
    if suave:
        for p in me.polygons:p.use_smooth=True
    return o
def curva(P,n=10):
    """Catmull-Rom; ponto repetido vira quina."""
    R=[]
    for i in range(len(P)-1):
        a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        if b==c:R.append(b);continue
        for k in range(n):
            t=k/n;R.append(tuple(.5*((2*b[j])+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return R+[P[-1]]
def torno(P,m,N=128,gomos=0,prof=0,z0=None,z1=None,lados=0,n=10):
    P=curva(P,n) if n else P;N=lados or N;v=[];f=[]
    for r,z in P:
        for i in range(N):
            a=2*math.pi*(i+(.5 if lados and lados!=6 else 0))/N;k=1
            if gomos and (z0 is None or z0<=z<=z1):
                w=1 if z0 is None else min(1,(z-z0)/.12,(z1-z)/.12);k=1-prof*w*abs(math.sin(a*gomos/2))**.6
            v.append((max(r,0)*k*math.cos(a),max(r,0)*k*math.sin(a),z))
    for j in range(len(P)-1):
        for i in range(N):f.append((j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i))
    o=obj("torno",v,f,m,not lados)
    if lados:
        b=o.modifiers.new("b","BEVEL");b.width=.018;b.segments=3;b.angle_limit=.5
    else:
        o.modifiers.new("n","WEIGHTED_NORMAL") if False else None
    return o
def tubo(P,r,m,res=12,fecha=False):
    c=bpy.data.curves.new("t","CURVE");c.dimensions="3D";c.bevel_depth=r;c.bevel_resolution=6;c.resolution_u=res;s=c.splines.new("BEZIER" if False else "NURBS");s.points.add(len(P)-1)
    for q,p in zip(s.points,P):q.co=(*p[:3],1);q.radius=p[3] if len(p)>3 else 1
    s.use_endpoint_u=not fecha;s.use_cyclic_u=fecha;s.order_u=4;c.use_fill_caps=True;o=bpy.data.objects.new("t",c);bpy.context.collection.objects.link(o);c.materials.append(M(m));return o
def alcas(P,r,m,vezes=2,giro=0):
    for i in range(vezes):
        a=giro+2*math.pi*i/vezes;tubo([(p[0]*math.cos(a),p[0]*math.sin(a),p[1],p[2] if len(p)>2 else 1) for p in P],r,m)
def placa(P,esp,m,y=0,bev=.02,z=0,esc=1):
    """Polígono (x,z) extrudado de frente."""
    n=len(P);v=[(x*esc,y-esp/2,q*esc+z) for x,q in P]+[(x*esc,y+esp/2,q*esc+z) for x,q in P];f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    o=obj("placa",v,f,m,False);b=o.modifiers.new("b","BEVEL");b.width=bev;b.segments=4;return o
def esfera(r,z,m,x=0,y=0,sub=5,faceta=False):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1 if faceta==1 else 2 if faceta==2 else sub,radius=r,location=(x,y,z));o=bpy.context.object;o.data.materials.append(M(m))
    if not faceta:bpy.ops.object.shade_smooth()
    else:
        b=o.modifiers.new("b","BEVEL");b.width=.012;b.segments=2
    return o
def bola(r,z,claro,escuro):
    """Bola de gomos: icosaedro truncado."""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1);o=bpy.context.object;import bmesh
    b=bmesh.new();b.from_mesh(o.data);bmesh.ops.bevel(b,geom=list(b.verts),offset=33.333,offset_type="PERCENT",segments=1,affect="VERTICES",profile=.5);bmesh.ops.remove_doubles(b,verts=b.verts,dist=.001)
    F=[([q.co.copy() for q in f.verts]) for f in b.faces];b.free();bpy.data.objects.remove(o)
    for V in F:
        c=sum(V,Vector())/len(V);m=escuro if len(V)==5 else claro;v=[];f=[];K=9;n=len(V)
        for j in range(K+1):
            for i in range(n):
                for s in range(6):
                    p=V[i].lerp(V[(i+1)%n],s/6);q=c.lerp(p,(j/K)*.965).normalized();h=r*(1-.028*(j/K)**9);v.append(tuple(q*h+Vector((0,0,z))))
        W=n*6
        for j in range(K):
            for i in range(W):f.append((j*W+i,j*W+(i+1)%W,(j+1)*W+(i+1)%W,(j+1)*W+i))
        obj("gomo",v,f,m)
    esfera(r*.968,z,"preto")
def tri(z,y,s,m="turq",esp=.05):placa([(-.5,-.42),(.5,-.42),(0,.46)],esp,m,y=y,z=z,esc=s,bev=.012)
def estrela(z,y,s,m,esp=.06):placa([((1 if i%2==0 else .42)*math.sin(i*math.pi/5),(1 if i%2==0 else .42)*math.cos(i*math.pi/5)) for i in range(10)],esp,m,y=y,z=z,esc=s,bev=.012)
def base(r=.62,h=.42,aro="ouro",lados=0,placaM=None):
    if lados:torno([(0,0),(r,0),(r,h*.62),(r*.86,h),(0,h)],"base",lados=lados,n=0);torno([(0,h*.62-.02),(r*1.012,h*.62-.02),(r*1.012,h*.62+.03),(0,h*.62+.03)],aro,lados=lados,n=0)
    else:
        torno([(0,0),(r-.02,0),(r-.02,0),(r,.02),(r,.02),(r,h*.60),(r,h*.60),(r*.985,h*.63),(r*.985,h*.63),(r*.80,h),(r*.80,h),(0,h)],"base",n=4)
        torno([(r*.99,h*.60),(r*1.02,h*.62),(r*1.02,h*.68),(r*.95,h*.70)],aro,n=4)
    ap=r*math.cos(math.pi/lados) if lados else r
    placa([(-.24,-.075),(.24,-.075),(.24,.075),(-.24,.075)],.03,aro,y=-ap-.004,z=h*.31,bev=.01);tri(h*.31,-ap-.028,.10,esp=.02)
def taca(P,m,esp=.03,**k):
    """Copa com parede: perfil de fora e de dentro."""
    dentro=[(max(r-esp,0),z+.012) for r,z in P if z>P[0][1]+.25][::-1];return torno(P+[(P[-1][0]-esp*.5,P[-1][1]+.02)]+dentro+[(0,dentro[-1][1])],m,**k)
# ---------------- as competições ----------------
def liga0():   # 1ª divisão: a grande, de ouro, alças largas, coroa de estrelas
    base(.66,.44,"ouro");torno([(.50,.44),(.46,.50),(.20,.62),(.13,.80),(.13,.80),(.20,.86),(.13,.92),(.13,.92),(.20,1.05),(.34,1.16)],"ouro")
    taca([(.0,1.10),(.30,1.13),(.52,1.36),(.62,1.75),(.60,2.15),(.66,2.42),(.72,2.50)],"ouro",gomos=16,prof=.05,z0=1.15,z1=1.72)
    torno([(.625,1.72),(.655,1.76),(.655,1.86),(.62,1.90)],"turq",n=5)
    alcas([(.58,1.30),(.86,1.28),(1.10,1.62,1.2),(1.06,2.10,1.25),(.86,2.38),(.66,2.28)],.055,"ouro");estrela(2.13,-.63,.13,"ouro")
def liga1():   # 2ª: prata, esguia, alças retas em V
    base(.60,.42,"prata",lados=8);torno([(.42,.42),(.40,.47),(.15,.60),(.10,.95),(.10,.95),(.17,1.0),(.10,1.05),(.10,1.05),(.16,1.2),(.28,1.32)],"prata")
    taca([(0,1.26),(.24,1.30),(.40,1.56),(.48,2.0),(.58,2.40),(.66,2.52)],"prata");torno([(.485,1.98),(.515,2.0),(.525,2.08),(.51,2.10)],"turq",n=5)
    alcas([(.36,1.46),(.60,1.44),(.86,1.75),(.98,2.20),(.84,2.42),(.60,2.36)],.042,"prata");tri(1.76,-.46,.20)
def liga2():   # 3ª: bronze, bojuda, alças redondas
    base(.60,.40,"bronze");torno([(.44,.40),(.40,.46),(.18,.58),(.14,.74),(.24,.86),(.36,.94)],"bronze")
    taca([(0,.88),(.34,.92),(.62,1.18),(.70,1.55),(.60,1.90),(.66,2.10)],"bronze",gomos=10,prof=.06,z0=.95,z1=1.6)
    torno([(.60,1.88),(.63,1.90),(.63,1.97),(.61,1.99)],"prata",n=5);alcas([(.64,1.24),(.92,1.20),(1.08,1.52),(.96,1.86),(.62,1.84)],.055,"bronze");tri(1.52,-.70,.22)
def liga3():   # 4ª: cobre e aço, a de quem começa
    base(.54,.38,"cobre",lados=6);torno([(.34,.38),(.30,.46),(.12,.56),(.10,.86),(.20,1.0)],"aco")
    taca([(0,.96),(.18,.98),(.42,1.16),(.50,1.50),(.48,1.82),(.54,1.92)],"cobre");torno([(.50,1.46),(.53,1.48),(.53,1.60),(.50,1.62)],"aco",n=5)
    alcas([(.44,1.22),(.66,1.18),(.78,1.46),(.70,1.74),(.48,1.74)],.04,"aco");tri(1.76,-.485,.15)
def nac():   # Copa Nacional: ânfora alta com tampa e louros
    base(.60,.42,"ouro");torno([(.42,.42),(.38,.5),(.16,.62),(.14,.76),(.22,.86)],"ouro")
    torno([(0,.82),(.22,.86),(.50,1.16),(.60,1.56),(.50,1.96),(.34,2.16),(.34,2.16),(.40,2.22),(.40,2.22),(.30,2.32),(.12,2.44),(.07,2.54),(0,2.55)],"prata",gomos=14,prof=.05,z0=.92,z1=1.62)
    torno([(.575,1.66),(.60,1.68),(.58,1.80),(.555,1.82)],"ouro",n=5);torno([(.335,2.14),(.415,2.17),(.415,2.23),(.38,2.25)],"ouro",n=5)
    alcas([(.55,1.30),(.86,1.24),(1.02,1.70),(.90,2.16),(.60,2.34),(.36,2.18)],.045,"ouro");bola(.17,2.68,"ouro","turq")
def est():   # Estadual: salva de prata em pé
    base(.62,.34,"ouro");placa([(-.12,0),(.12,0),(.09,.4),(-.09,.4)],.16,"ouro",z=.32)
    o=torno([(0,-.05),(.98,-.05),(1.02,-.02),(1.02,.02),(.98,.05),(.80,.06),(.76,.03),(.76,.03),(.40,.01),(0,.01)],"prata",gomos=24,prof=.0,n=5);o.rotation_euler=(math.radians(90),0,0);o.location=(0,0,1.56)
    a=torno([(.90,.055),(.93,.085),(.97,.07),(.98,.04)],"ouro",n=5);a.rotation_euler=(math.radians(90),0,0);a.location=(0,0,1.56)
    for i in range(12):
        t=2*math.pi*i/12;esfera(.032,1.56+.87*math.cos(t),"ouro",x=.87*math.sin(t),y=-.07,sub=3)
    tri(1.52,-.06,.78,esp=.07);estrela(2.06,-.05,.11,"ouro");estrela(1.05,-.05,.0801,"ouro")
def sup():   # Supercopa: duas asas, uma de cada campeão, seguram a bola
    base(.60,.42,"prata",lados=8);torno([(.36,.42),(.30,.52),(.15,.62),(.17,.74)],"aco")
    for s,m in((-1,"prata"),(1,"ouro")):
        for k in range(4):
            e=1-.17*k;tubo([(s*.05,-.02+.05*k,.68,1.5),(s*.34*e,-.05+.05*k,.92,1.7),(s*.74*e,-.03+.05*k,1.36,1.7),(s*.84*e,.05*k,1.88,1.35),(s*.66*e,.05*k,2.36-.16*k,.8),(s*.50*e,.05*k,2.60-.24*k,.15)],.062,m)
    bola(.42,1.72,"branco","turq")
def pra():   # Continental Prata: cilindro vazado com esfera
    base(.58,.42,"prata")
    for i in range(8):
        a=2*math.pi*i/8;tubo([(.36*math.cos(a),.36*math.sin(a),.42),(.20*math.cos(a+.5),.20*math.sin(a+.5),1.0),(.24*math.cos(a+1.0),.24*math.sin(a+1.0),1.5),(.46*math.cos(a+1.5),.46*math.sin(a+1.5),2.0)],.038,"prata")
    torno([(.44,1.98),(.52,2.0),(.54,2.08),(.44,2.10)],"prata",n=5);torno([(.22,1.18),(.27,1.2),(.27,1.28),(.22,1.3)],"turq",n=5);esfera(.40,2.28,"prata");torno([(.405,2.24),(.43,2.26),(.43,2.32),(.405,2.34)],"turq",n=5)
def cont():   # Copa Elite: asas de ouro em volta do cristal
    base(.66,.44,"ouro",lados=8);torno([(.40,.44),(.34,.54),(.16,.68),(.20,.84)],"ouro")
    torno([(0,.80),(.18,.84),(.40,1.30),(.46,1.75),(.30,2.20),(0,2.62)],"vidro",lados=8,n=0)
    for s in(-1,1):
        for k,(e,z) in enumerate(((1,0),(.80,.06),(.60,.12))):placa([(s*.14,0),(s*.62,.42),(s*1.02,1.30),(s*1.08,1.86),(s*.80,1.40),(s*.50,.88),(s*.20,.44)] [::s],.09,"ouro",z=.72+z,y=-.02-k*.075,esc=e,bev=.02)
    tri(1.66,-.40,.24)
def mund():   # Mundial de Clubes: globo de meridianos
    base(.62,.42,"ouro");torno([(.42,.42),(.36,.50),(.12,.66),(.10,1.0),(.18,1.14)],"ouro");esfera(.50,1.74,"turq")
    for i in range(6):
        a=math.pi*i/6;tubo([(.575*math.cos(t)*math.cos(a),.575*math.cos(t)*math.sin(a),1.74+.575*math.sin(t)) for t in[2*math.pi*j/28 for j in range(28)]],.026,"ouro",fecha=True)
    for q in(-.30,0,.30):
        r=math.sqrt(.575**2-q*q);tubo([(r*math.cos(t),r*math.sin(t),1.74+q) for t in[2*math.pi*j/36 for j in range(36)]],.026,"ouro",fecha=True)
    estrela(2.52,0,.17,"ouro");tubo([(0,0,2.30),(0,0,2.34),(0,0,2.38),(0,0,2.42)],.03,"ouro")
def smund():   # Supermundial: anéis em órbita
    base(.68,.46,"ouro",lados=8);torno([(.44,.46),(.38,.56),(.16,.72),(.15,.92),(.26,1.06)],"ouro");bola(.42,1.72,"ouro","preto")
    for k,(r,ix,iy,m) in enumerate(((.66,65,20,"prata"),(.80,70,-28,"ouro"),(.94,78,8,"turq"))):
        o=torno([(r,-.045),(r+.05,-.045),(r+.05,.045),(r,.045),(r,-.045)],m,n=0);o.rotation_euler=(math.radians(90-ix),math.radians(iy),0);o.location=(0,0,1.72)
    alcas([(.24,1.02),(.62,1.06),(.90,1.36),(.96,1.72)],.04,"ouro")
def natc():   # Seleções, continental: cristal lapidado
    base(.60,.42,"prata",lados=6);torno([(.34,.42),(.28,.54),(.18,.62),(.26,.74)],"prata",lados=6,n=0)
    torno([(0,.70),(.28,.74),(.50,1.16),(.58,1.70),(.36,2.18),(0,2.50)],"cristal",lados=6,n=0);torno([(0,1.0),(.16,1.2),(.20,1.6),(0,2.05)],"turq",lados=3,n=0)
    alcas([(.30,.70),(.72,.86),(.86,1.5),(.66,2.1),(.30,2.42)],.032,"prata",vezes=3,giro=math.radians(30))
def natm():   # Seleções, mundial: três lâminas de ouro que formam o A da marca, com a bola no meio
    base(.72,.44,"ouro",lados=6)
    for i in range(3):
        a=-math.pi/2+2*math.pi*i/3+math.pi/3;ca,sa=math.cos(a),math.sin(a);v=[];f=[];K=24
        for j in range(K+1):
            t=j/K;r=.60*(1-t)**.92+.035;z=.44+2.05*t;L=.20*(1-t)+.055;e=.075*(1-t)+.03
            for w,q in((-1,-1),(1,-1),(1,1),(-1,1)):v.append(((r+q*e)*ca-w*L*sa,(r+q*e)*sa+w*L*ca,z))
        for j in range(K):
            for q in range(4):f.append((j*4+q,j*4+(q+1)%4,(j+1)*4+(q+1)%4,(j+1)*4+q))
        o=obj("lamina",v,f,"ouro",False);b=o.modifiers.new("b","BEVEL");b.width=.018;b.segments=3;b.angle_limit=.6
    torno([(0,.62),(.17,.70),(.21,.98),(0,1.52)],"cristal",lados=3,n=0);torno([(.07,2.26),(.20,2.34),(.24,2.42),(.10,2.46)],"turq",n=5);bola(.40,2.80,"ouro","turq")
def natcc():   # Copa dos Campeões Continentais: colunas em leque
    base(.62,.42,"ouro",lados=6)
    for i in range(6):
        a=2*math.pi*i/6;tubo([(.12*math.cos(a),.12*math.sin(a),.42,1.4),(.15*math.cos(a),.15*math.sin(a),1.0,1.2),(.34*math.cos(a),.34*math.sin(a),1.6,1.1),(.70*math.cos(a),.70*math.sin(a),2.05,.9),(.78*math.cos(a),.78*math.sin(a),2.42,.3)],.07,"ouro" if i%2 else "prata")
    esfera(.36,2.12,"turq");tubo([(.40*math.cos(t),.40*math.sin(t),2.12+.10*math.sin(t)) for t in[2*math.pi*j/30 for j in range(30)]],.03,"ouro",fecha=True)
def natl():   # Liga das Seleções: fita dobrada
    base(.58,.42,"prata");v=[];f=[];K=90
    for j in range(K+1):
        t=2*math.pi*j/K;R=.62+.10*math.cos(2*t);cx,cz=R*math.sin(t),1.52-.86*math.cos(t);q=t*1.0
        for w in(-1,1):
            for e in(-1,1):
                nx,ny,nz=math.sin(q)*math.sin(t),math.cos(q),-math.sin(q)*math.cos(t);bx,by,bz=math.cos(q)*math.sin(t),-math.sin(q),-math.cos(q)*math.cos(t)
                v.append((cx+.17*w*nx+.035*e*bx,.17*w*ny+.035*e*by,cz+.17*w*nz+.035*e*bz))
    for j in range(K):
        a,b=j*4,(j+1)*4
        for p,q in((0,1),(1,3),(3,2),(2,0)):f.append((a+p,a+q,b+q,b+p))
    obj("fita",v,f,"prata");esfera(.30,1.52,"turq");tubo([(0,0,.40,1.6),(0,0,.52,1.2),(0,0,.66,1)],.12,"prata")
def opais():   # online: Copa do País
    base(.62,.42,"turq");torno([(.44,.42),(.38,.5),(.15,.62),(.12,.88),(.24,1.02)],"ouro");taca([(0,.96),(.22,1.0),(.50,1.26),(.56,1.70),(.52,2.06),(.60,2.24)],"vidro",esp=.05)
    for i in range(4):
        a=math.pi/4+math.pi*i/2;tubo([(p*math.cos(a),p*math.sin(a),z) for p,z in((.20,.98),(.52,1.18),(.62,1.66),(.56,2.04),(.63,2.26))],.032,"ouro")
    torno([(.585,2.20),(.64,2.24),(.64,2.30),(.585,2.32)],"ouro",n=5);bola(.27,1.50,"ouro","preto")
def osup():   # online: Supercopa do País
    base(.58,.38,"prata",lados=4);placa([(-.10,0),(.10,0),(.08,.4),(-.08,.4)],.14,"prata",z=.36)
    placa([(-.66,.62),(-.70,1.62),(0,1.86),(.70,1.62),(.66,.62),(.40,.18),(0,-.08)],.16,"prata",z=.72);placa([(-.66,.62),(-.70,1.62),(0,1.86),(.70,1.62),(.66,.62),(.40,.18),(0,-.08)],.14,"ouro",z=.90,y=-.06,esc=.80);tri(1.62,-.16,.66,esp=.10)
def otd():   # online: Taça das Divisões, quatro metais
    base(.62,.40,"aco",lados=8)
    for i,m in enumerate(("ouro","prata","bronze","cobre")):
        a=math.radians(-135+90*i+18);x,y=.30*math.cos(a),.30*math.sin(a);tubo([(x,y,.40),(x*1.0,y*1.0,.9),(x*.8,y*.8,1.3),(x*1.5,y*1.5,1.86)],.085,m)
    torno([(.36,1.80),(.52,1.84),(.52,1.92),(.36,1.96)],"aco",n=5);bola(.40,2.20,"branco","turq")
def pre():   # pré-temporada: copinho de aço
    base(.50,.34,"aco");torno([(.28,.34),(.24,.42),(.10,.52),(.10,.80),(.20,.92)],"aco");taca([(0,.88),(.20,.92),(.46,1.14),(.50,1.46),(.62,1.62)],"aco");torno([(.48,1.24),(.515,1.27),(.52,1.36),(.50,1.38)],"turq",n=5);bola(.30,1.72,"branco","preto")
def copa():   # Copa rápida: a coroa. Tigela aberta em oito pontas, bolinha turquesa em cada uma
    base(.60,.42,"ouro",lados=8);torno([(.40,.42),(.36,.48),(.13,.62),(.10,.86),(.10,.86),(.17,.92),(.10,.98),(.10,.98),(.20,1.10)],"ouro")
    taca([(0,1.04),(.26,1.08),(.56,1.28),(.68,1.56),(.70,1.72)],"ouro",gomos=8,prof=.05,z0=1.1,z1=1.6);torno([(.69,1.58),(.74,1.60),(.74,1.72),(.70,1.74)],"turq",n=5)
    for i in range(8):
        a=2*math.pi*(i+.5)/8;o=placa([(-.255,0),(.255,0),(.09,.36),(0,.74),(-.09,.36)],.05,"ouro",bev=.018);o.location=(.70*math.sin(a),-.70*math.cos(a),1.68);o.rotation_euler=(.16,0,a)
        esfera(.062,2.44,"turq",x=.82*math.sin(a),y=-.82*math.cos(a),sub=3)
    estrela(1.34,-.66,.13,"prata")
T=dict(liga0=liga0,liga1=liga1,liga2=liga2,liga3=liga3,nac=nac,est=est,sup=sup,pra=pra,cont=cont,mund=mund,smund=smund,natc=natc,natm=natm,natcc=natcc,natl=natl,opais=opais,osup=osup,otd=otd,pre=pre,copa=copa)
def cena():
    s=bpy.context.scene;s.render.engine="CYCLES";s.cycles.device="CPU";s.cycles.samples=SPP;s.cycles.use_denoising=True;s.cycles.max_bounces=8;s.render.film_transparent=True;s.render.resolution_x=RES;s.render.resolution_y=RES;s.view_settings.view_transform="AgX";s.view_settings.look="AgX - Punchy";s.view_settings.exposure=.35;s.render.image_settings.file_format="PNG";s.render.image_settings.color_mode="RGBA"
    w=bpy.data.worlds.new("w");s.world=w;w.use_nodes=True;n=w.node_tree.nodes;l=w.node_tree.links;bg=n["Background"];tc=n.new("ShaderNodeTexCoord");sp=n.new("ShaderNodeSeparateXYZ");r=n.new("ShaderNodeValToRGB");l.new(tc.outputs["Generated"],sp.inputs[0]);mr=n.new("ShaderNodeMapRange");mr.inputs[1].default_value=-1;l.new(sp.outputs[2],mr.inputs[0]);l.new(mr.outputs[0],r.inputs[0]);l.new(r.outputs[0],bg.inputs[0])
    c=r.color_ramp;c.elements[0].color=(.030,.050,.058,1);c.elements[1].color=(.35,.55,.62,1);e=c.elements.new(.48);e.color=(.045,.080,.090,1);e=c.elements.new(.56);e.color=(.22,.36,.40,1);bg.inputs[1].default_value=.9
    def luz(p,al,sx,sy,f,cor):
        d=bpy.data.lights.new("l","AREA");d.shape="RECTANGLE";d.size=sx;d.size_y=sy;d.energy=f;d.color=cor;o=bpy.data.objects.new("l",d);o.location=p;o.rotation_euler=(Vector(al)-Vector(p)).to_track_quat("-Z","Y").to_euler();bpy.context.collection.objects.link(o)
    luz((-3.2,-3.0,3.4),(0,0,1.4),1.1,3.6,330,(1,.96,.90));luz((3.4,-2.2,2.2),(0,0,1.4),.55,3.4,170,(.72,.95,1));luz((0,2.8,3.6),(0,0,1.6),3,1,230,(.74,1,.95));luz((0,-4.5,.5),(0,0,1.2),2.6,.5,60,(1,1,1));luz((.6,-5.2,3.6),(0,0,1.4),3.2,2.2,95,(.92,.98,1))
    cam=bpy.data.cameras.new("c");o=bpy.data.objects.new("c",cam);bpy.context.collection.objects.link(o);cam.lens=85;s.camera=o;return s,o
def monta(k):
    limpa();s,cam=cena();T[k]();bpy.context.view_layer.update()
    P=[q.matrix_world@Vector(b) for q in bpy.context.scene.objects if q.type in("MESH","CURVE") for b in q.bound_box];h=max(p.z for p in P);w=max(math.hypot(p.x,p.y*.7) for p in P);H=max(h,2*w*.98);d=H*1.09*85/36+.7;al=Vector((0,0,h/2));cam.location=al+Vector((0,-d*math.cos(.13),d*math.sin(.13)));cam.rotation_euler=(al-cam.location).to_track_quat("-Z","Y").to_euler()
    e=bpy.data.objects.new("eixo",None);bpy.context.collection.objects.link(e)
    for o in list(s.objects):
        if o.type in("MESH","CURVE"):m=o.matrix_world.copy();o.parent=e;o.matrix_world=m
    return s,e
if __name__=="__main__":
    import os;NQ=int(os.environ.get("GIRO","0"))
    for k in T:
        if so and k not in so:continue
        a=time.time();s,e=monta(k)
        if NQ:s.render.use_persistent_data=True
        for q in range(max(1,NQ)):
            if NQ:e.rotation_euler=(0,0,-2*math.pi*q/NQ)
            s.render.filepath=f"{out}/{k}/{q:03d}.png" if NQ else f"{out}/{k}.png";bpy.ops.render.render(write_still=True)
        print("TACA",k,round(time.time()-a,1),flush=True)
