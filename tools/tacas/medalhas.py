"""Medalhas das Conquistas e ícones 3D do Clube (Blender/Cycles). Relevo a partir dos traços da Lucide (licença ISC).
Uso: python3 medalhas.py pasta_lucide saida tamanho amostras [nomes]"""
import sys,os,math,time
LUC,out,RES,SPP=sys.argv[1:5];nomes=sys.argv[5:]
sys.argv=["tacas",out,RES,SPP];sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import tacas as t,bpy
from tacas import *
from svgelements import SVG,Path,Shape
from shapely.geometry import LineString,Polygon,MultiPolygon,Point
from shapely.ops import unary_union
from shapely import affinity
def traco(n,esp=2.5,cheio=False):
    g=[]
    for e in SVG.parse(f"{LUC}/{n}.svg",ppi=96).elements():
        if not isinstance(e,Shape):continue
        for sub in Path(e).as_subpaths():
            p=Path(sub);L=max(p.length(error=1e-3),.01);k=max(2,int(L*6));P=[p.point(i/k,error=1e-3) for i in range(k+1)];P=[(q.x,q.y) for q in P if q is not None]
            if len(set(P))<2:g.append(Point(P[0]).buffer(esp/2));continue
            if cheio and math.dist(P[0],P[-1])<.1:g.append(Polygon(P).buffer(esp/2))
            else:g.append(LineString(P).buffer(esp/2,quad_segs=10))
    u=unary_union(g);a,b,c,d=(0,0,24,24);u=affinity.scale(affinity.translate(u,-12,-12),1/12,-1/12,origin=(0,0));return u.simplify(.004)
def relevo(g,esc,y,esp,m,z=0,bev=.012,x=0):
    c=bpy.data.curves.new("r","CURVE");c.dimensions="2D";c.fill_mode="BOTH";c.extrude=esp/2;c.bevel_depth=bev;c.bevel_resolution=3
    for p in getattr(g,"geoms",[g]):
        for r in[p.exterior,*p.interiors]:
            C=list(r.coords)[:-1];s=c.splines.new("POLY");s.points.add(len(C)-1);s.use_cyclic_u=True
            for q,(X,Y) in zip(s.points,C):q.co=(X*esc,Y*esc,0,1)
    o=bpy.data.objects.new("r",c);o.rotation_euler=(math.pi/2,0,0);o.location=(x,y,z);bpy.context.collection.objects.link(o);c.materials.append(M(m));return o
def esmalte(n,cor):mat(n,cor,metal=.15,rug=.22,coat=1)
CORES=dict(car=(.01,.16,.20),tit=(.01,.17,.07),clube=(.02,.07,.24),jog=(.24,.02,.05),jogo=(.05,.07,.10),duel=(.085,.010,.018),ol=(.0,.34,.28),meta=(.10,.03,.22))
def pol(n,r=1,giro=0,r2=None):
    k=n*(2 if r2 else 1);return Polygon([((r if not r2 or i%2==0 else r2)*math.sin(giro+2*math.pi*i/k),(r if not r2 or i%2==0 else r2)*math.cos(giro+2*math.pi*i/k)) for i in range(k)])
def forma(c):
    if c=="car":return Polygon([(-.86,.80),(0,.98),(.86,.80),(.84,.05),(.62,-.50),(0,-1.0),(-.62,-.50),(-.84,.05)])
    if c=="tit":return Point(0,0).buffer(.95,quad_segs=48)
    if c=="clube":return pol(6,1.0)
    if c=="jog":return pol(8,1.0,math.pi/8)
    if c=="jogo":return pol(5,1.03)
    if c=="duel":return pol(4,1.12)
    if c=="ol":return pol(6,1.0,math.pi/6)
    return pol(14,1.02,0,.90)
def medalha(cat,ic,metal):
    esmalte("e_"+cat,CORES[cat]);f=forma(cat).buffer(-.10).buffer(.10,quad_segs=10);cx=1.4
    t._ALT["e_"+cat]=True
    relevo(f,1,0,.16,metal,z=cx,bev=.035);relevo(f.buffer(-.15,quad_segs=10).difference(f.buffer(-.155)),1,-.13,.02,metal,z=cx,bev=.02)
    d=f.buffer(-.17,quad_segs=10);o=relevo(d,1,-.115,.02,"base",z=cx,bev=.004);o.data.materials.clear();o.data.materials.append(bpy.data.materials["e_"+cat])
    if ic=="BOLA":
        n=len(bpy.context.scene.objects);bola(.46,cx-.02,"ouro","ouroF")
        for o in list(bpy.context.scene.objects)[n:]:o.location.y=-.06
        return
    relevo(traco(ic,2.0),.60 if cat not in("duel","car","jogo") else .54,-.17,.06,metal,z=cx-(.04 if cat=="jogo" else 0)+(.05 if cat=="car" else 0),bev=.022)
t._ALT={}
O,P_,B="ouro","prata","bronze"
MED=dict(acesso=("car","arrow-big-up",B),acesso3=("car","chevrons-up",P_),serieA=("car","crown",O),porao=("car","trending-up",O),anos10=("car","calendar-days",P_),anos25=("car","hourglass",O),fiel=("car","house",P_),rodado=("car","briefcase",B),exterior=("car","plane",P_),recomeco=("car","refresh-ccw",P_),
 liga1=("tit","trophy",P_),liga5=("tit","crown",O),copa=("tit","award",B),copa3=("tit","layers",P_),dobra=("tit","copy-check",P_),cont=("tit","earth",P_),triplice=("tit","gem",O),mund=("tit","globe",O),mund3=("tit","orbit",O),fora=("tit","stamp",B),paises3=("tit","map",P_),selecao=("tit","flag",O),
 dono=("clube","key-round",P_),est5=("clube","hammer",B),est10=("clube","building-2",P_),est15=("clube","castle",O),casa=("clube","ticket",O),visual=("clube","shirt",B),
 lenda=("jog","star",O),idolo=("jog","heart",P_),leal=("jog","handshake",B),craque=("jog","sparkles",O),joia=("jog","gem",P_),hat=("jog","target",B),
 vit1=("jogo","check",B),vit100=("jogo","medal",P_),vit500=("jogo","rocket",O),gol250=("jogo","cloud-lightning",P_),gol1000=("jogo","BOLA",O),goleada=("jogo","flame",B),virada=("jogo","rotate-ccw",P_),muralha=("jogo","brick-wall",P_),pens=("jogo","snowflake",P_),
 duel1=("duel","sword",B),duel10=("duel","swords",P_),duel50=("duel","skull",O),duel100=("duel","crown",O),dSeq=("duel","zap",B),freg=("duel","repeat",B),escada=("duel","mountain-snow",O),semana4=("duel","calendar-check",P_),fLenda=("duel","star",O),
 olFund=("ol","flag-triangle-right",B),olAcesso=("ol","arrow-big-up",P_),olA=("ol","crown",O),olTit=("ol","trophy",O),cq25=("meta","library",P_),zerou=("meta","infinity",O),cq50=("meta","badge-check",O))
def moeda(x,z,r=.62,y=0,rx=0):
    o=torno([(0,-.09),(r*.98,-.09),(r,-.07),(r,.07),(r*.98,.09),(r*.86,.09),(r*.84,.06),(0,.06)],"ouro",n=0);o.location=(x,y,z);o.rotation_euler=(rx,0,0);return o
def u_caixa():
    for i,(x,y) in enumerate([(-.42,.1),(-.38,.06),(-.45,.12),(-.40,.08),(-.42,.1)]):moeda(x,.12+i*.2,y=y)
    for i,x in enumerate([.62,.58]):moeda(x,.12+i*.2,y=-.3)
    moeda(.52,1.05,r=.66,y=-.35,rx=math.pi/2-.12)
def seta(m,sobe):
    g=traco("arrow-big-up",2.2,True);g=g if sobe else affinity.scale(g,1,-1,origin=(0,0));relevo(g,1.35,0,.34,m,z=1.2,bev=.07)
def u_entra():seta("turq",True)
def u_sai():mat("coral",(.86,.13,.07),metal=.35,rug=.2,emi=.15,coat=1);t._X["coral"]=1;seta("coral",False)
def u_rep():relevo(traco("star",2.6,True),1.3,0,.34,"ouro",z=1.2,bev=.09);relevo(traco("star",.6,True),.72,-.27,.06,"ouroF",z=1.2,bev=.03)
def cx(x,w,h,m,d=.7):
    o=placa([(-w/2,0),(w/2,0),(w/2,h),(-w/2,h)],d,m,bev=.04);o.location.x=x
def u_pos():cx(0,.74,1.45,"ouro");cx(-.76,.72,1.0,"prata");cx(.76,.72,.72,"bronze");estrela(1.02,-.37,.22,"ouroF")
def u_moral():
    mat("fogo",(.80,.055,.004),metal=.3,rug=.25,emi=.12);mat("fogo2",(1,.38,.01),metal=.1,rug=.25,emi=.55);t._X.update(fogo=1,fogo2=1)
    relevo(traco("flame",2.4,True),1.35,0,.36,"fogo",z=1.2,bev=.10);relevo(traco("flame",.5,True),.70,-.30,.08,"fogo2",z=.92,bev=.05)
def u_torcida():   # bandeira tremulando, com o triângulo da marca
    N=40;v=[];f=[]
    for j in range(2):
        for i in range(N+1):
            x=-.62+1.75*i/N;y=.13*math.sin(i/N*6.2)*min(1,i/8);v+=[(x,y-.03+j*.06,1.05+.05*math.sin(i/N*5)),(x,y-.03+j*.06,2.15+.05*math.sin(i/N*5))]
    W=2*(N+1)
    for i in range(N):
        a=2*i;f+=[(a,a+2,a+3,a+1),(W+a,W+a+1,W+a+3,W+a+2),(a,W+a,W+a+2,a+2),(a+1,a+3,W+a+3,W+a+1)]
    f+=[(0,1,W+1,W),(2*N,W+2*N,W+2*N+1,2*N+1)];obj("pano",v,f,"turq");torno([(0,0),(.07,0),(.07,2.35),(0,2.35)],"prata",n=0,N=32).location=(-.68,0,0);esfera(.12,2.40,"ouro",x=-.68)
    placa([(-.5,-.42),(.5,-.42),(0,.46)],.05,"prata",y=-.14,z=1.62,esc=.62,bev=.02).location.x=.2
def u_bolaouro():base(.5,.34,"ouro");torno([(.3,.34),(.12,.5),(.12,.7),(.3,.8)],"ouro");bola(.66,1.42,"ouro","ouroF")
t._X={}
_M=t.M
def M2(k):return bpy.data.materials[k] if k in t._X and k in bpy.data.materials else _M(k)
t.M=M2;M=M2
UI=dict(caixa=u_caixa,entra=u_entra,sai=u_sai,rep=u_rep,pos=u_pos,moral=u_moral,torcida=u_torcida,bolaouro=u_bolaouro)
t.T.clear()
for k,v in MED.items():t.T["m-"+k]=lambda v=v:medalha(*v)
for k,v in UI.items():t.T["u-"+k]=v
if __name__=="__main__":
    for k in list(t.T):
        if nomes and k not in nomes:continue
        a=time.time();s,e=t.monta(k)
        if k[:2]=="m-":e.rotation_euler=(0,0,math.radians(-13))
        if k[:2]=="u-" and k not in("u-caixa","u-pos","u-bolaouro"):e.rotation_euler=(0,0,math.radians(-24))
        s.render.filepath=f"{out}/{k}.png";bpy.ops.render.render(write_still=True);print("OK",k,round(time.time()-a,1),flush=True)
