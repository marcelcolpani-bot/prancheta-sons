"""Gera img/esc/simbolos*C.webp: contorno de cada símbolo do escudo. Cada célula tem 9% de folga em volta (o CSS amplia 1,18x). Rodar se mudar a arte dos símbolos."""
import numpy as np,cv2
from PIL import Image
M=.09;N=120;E=6.5 # E = espessura em % da célula
for nome,rows in(("simbolos",2),("simbolos2",5),("simbolos3",1)):
    a=np.array(Image.open(f"img/esc/{nome}.webp").convert("RGBA"))[...,3];H,W=a.shape;w,h=W/16,H/rows;o=np.zeros((rows*N,16*N),np.uint8)
    for r in range(rows):
        for c in range(16):
            t=a[round(r*h):round((r+1)*h),round(c*w):round((c+1)*w)].copy()
            m=(t>40).astype(np.uint8);q,lb,st,_=cv2.connectedComponentsWithStats(m)
            for i in range(1,q): # sobra do vizinho na beirada
                if st[i,4]<.004*t.size:t[lb==i]=0
            n=round(N/(1+2*M));S=4;g=cv2.resize(t,(n*S,n*S),interpolation=cv2.INTER_AREA if t.shape[0]>n*S else cv2.INTER_CUBIC);p=(N*S-n*S)//2
            b=np.zeros((N*S,N*S),np.uint8);b[p:p+n*S,p:p+n*S]=g
            k=int(E/100*n*S);d=cv2.dilate(b,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*k+1,2*k+1)));o[r*N:(r+1)*N,c*N:(c+1)*N]=cv2.resize(d,(N,N),interpolation=cv2.INTER_AREA)
    z=np.zeros(o.shape+(4,),np.uint8);z[...,3]=o;Image.fromarray(z).save(f"img/esc/{nome}C.webp",quality=80,method=6)
