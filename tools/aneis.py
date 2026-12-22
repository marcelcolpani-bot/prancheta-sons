"""Limpa a sobra turquesa e branca do recorte dos anéis de escudo, repintando na cor do metal. Uso: python3 tools/aneis.py original.webp saida.webp"""
import sys,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd
A=np.array(Image.open(sys.argv[1]).convert('RGBA'));n=A.shape[0]//4
for k in range(16):
    s=np.s_[k//4*n:(k//4+1)*n,k%4*n:(k%4+1)*n];t=A[s].copy();h=cv2.cvtColor(t[...,:3],cv2.COLOR_RGB2HSV);H,S,V=[h[...,i].astype(int) for i in range(3)];d=nd.distance_transform_edt(t[...,3]>40)
    if k in(0,1,5,10,12):
        m=nd.binary_dilation(((H>65)&(H<125)&(S>28)),iterations=2)|((S<75)&(V>120)&(d<5.5));m&=(d<16)
        v=np.clip(V/255.*.62+.10,0,.80)[...,None];ramp=np.concatenate([255*np.clip(v*1.12,0,1),205*v**1.15,95*v**1.7],-1)
    elif k in(6,7,13):
        m=((H>70)&(H<120)&(S>35));v=V[...,None].astype(float);ramp=np.concatenate([v*.80,v*.83,v*.87],-1)
    else:continue
    w=cv2.GaussianBlur(m.astype('float32'),(0,0),.9)[...,None];w=np.maximum(w,m[...,None]*1.);t[...,:3]=(t[...,:3]*(1-w)+ramp*w).clip(0,255).astype('uint8')
    if k in(1,5,12): # aro liso: o lado direito tem rebarba dupla, então vira o espelho do esquerdo
        cx,cy={1:(125.6,135.2),5:(125.4,138.2),12:(125.6,121.)}[k];yy,xx=np.mgrid[:n,:n].astype('float32')
        esp=cv2.remap(t.astype('float32')*np.dstack([t[...,3:]/255.]*3+[np.ones((n,n))]).astype('float32'),(2*cx-xx).astype('float32'),yy,cv2.INTER_LINEAR)
        ang=np.degrees(np.arctan2(yy-cy,xx-cx));fim=90 if k!=12 else 26;w=(np.clip((ang+44)/5,0,1)*np.clip((fim-ang)/(.5 if k!=12 else 4),0,1))[...,None]
        if k==12:w[yy>172]=0
        pre=np.dstack([t[...,:3]*(t[...,3:]/255.),t[...,3]]);r=pre*(1-w)+esp*w;t=np.dstack([r[...,:3]/np.maximum(r[...,3:]/255.,1e-3),r[...,3]]).clip(0,255).astype('uint8')
    a=t[...,3].astype('float32');t[...,3]=np.minimum(a,cv2.GaussianBlur(a,(0,0),.8)*1.15).clip(0,255).astype('uint8');A[s]=t
Image.fromarray(A).save(sys.argv[2],quality=90,method=6,exact=False)
