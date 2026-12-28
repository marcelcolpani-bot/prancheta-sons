"""CAMPEÃO e ACESSO com a letra do logo. Uso: python3 palavras.py ../../js/letras-marca.js"""
import sys,json,os
arg=sys.argv[1];sys.argv=["x",os.devnull];sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"gera-forma.py")).read();exec(compile(src,"gera-forma.py","exec"))
w,S,H=84,24,21;G=letras(w,S,H);E_,L_,A_,S_,T_,I_,C_,O_=G[:8];R=S*.80;q=S*.30;a,b=H,100-H
Mw=w*1.14;M_=P([(0,0),(0,100),(S*1.12,100),(Mw/2,46),(Mw-S*1.12,100),(Mw,100),(Mw,0),(Mw-S,0),(Mw-S,62),(Mw/2+4,16),(Mw/2-4,16),(S,62),(S,0)])
P_=rr(0,0,w,100,tr=R,tl=0).difference(rr(S,a+24,w-S*.95,b,tl=q,bl=q,tr=q,br=q)).difference(box(S,-9,w+9,a+3)).difference(box(w-R,a+2,w+1,a+3+R).difference(Point(w-R,a+3+R).buffer(R,quad_segs=24)))
def til(p):
    c=p.bounds[2]/2;return p.union(P([(c+x,y) for x,y in((-24,110),(-15,124),(-1,124),(10,118),(14,125),(25,125),(16,110),(2,110),(-9,116),(-13,110))]))
def pal(L,g=8):
    x=0;o=[]
    for p in L:
        d="".join("M"+"L".join(f"{X+x:.1f} {100-Y:.1f}" for X,Y in r.coords[:-1])+"Z" for z in getattr(p,"geoms",[p]) for r in [z.exterior,*z.interiors]);o.append(d);x+=p.bounds[2]+g
    return{"w":round(x-g,1),"l":o}
W={"CAMPEAO":pal([C_,A_,M_,P_,E_,til(A_),O_]),"ACESSO":pal([A_,C_,E_,S_,S_,O_])}
open(arg,"w").write("/* gerado por tools/letreiro/palavras.py: palavras grandes com a letra do logo */\nvar LMARCA="+json.dumps(W,separators=(",",":"))+";\n")
