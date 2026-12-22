"""Trilha da abertura: música de pré-jogo do próprio jogo (virada em 5,0 s), estalo de cada refletor, chuva e torcida.
Uso: python3 som.py saida.wav [noite|dia] [chuva 0|1]   (rodar na pasta cena-abertura)"""
import numpy as np,subprocess,sys,wave
R=48000;D=8.0;n=int(R*D);t=np.arange(n)/R;rg=np.random.default_rng(7);VIR=5.0;B=.615
def ler(f,ini=0,dur=D):
    b=subprocess.run(["ffmpeg","-v","error","-ss",str(ini),"-t",str(dur),"-i",f,"-f","f32le","-ac","2","-ar",str(R),"-"],capture_output=True).stdout
    a=np.frombuffer(b,np.float32).reshape(-1,2);o=np.zeros((n,2));o[:min(n,len(a))]=a[:n];return o
def banda(x,a,b):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(F*np.clip((f-a)/(a*.5+1)+.5,0,1)*np.clip((b-f)/(b*.3)+.5,0,1),len(x))
def poe(o,s,q,g,pan=0):
    i=int(q*R);m=min(len(s),n-i);o[i:i+m,0]+=s[:m]*g*(1-max(0,pan));o[i:i+m,1]+=s[:m]*g*(1+min(0,pan))
mix=np.zeros((n,2));mus=ler("../snd/prejogo.mp3",7.56-VIR);mix+=mus*(.45+.55*np.clip((t-3.5)/1.5,0,1))[:,None]*.80*np.clip(t/.3,0,1)[:,None]
LUZ=sys.argv[2] if len(sys.argv)>2 else 'noite';CH=len(sys.argv)>3 and sys.argv[3]!='0'
ch=banda(rg.standard_normal(n),900,9000);mix+=np.stack([ch,np.roll(ch,997)],1)*(.028 if CH else 0)
cr=ler("../snd/jogo/torcida.mp3");mix+=cr*(.10+.30*np.clip((t-1)/4,0,1))[:,None]
x=np.arange(int(.9*R))/R;L=[VIR-B*(8-k) for k in range(1,7)]
baq=np.sin(2*np.pi*(52*x+38*(1-np.exp(-x*30))/30*2))*np.exp(-x*8);est=banda(rg.standard_normal(len(x)),1200,7000)*np.exp(-x*55);met=sum(np.sin(2*np.pi*f*x)*np.exp(-x*k) for f,k in[(412,14),(987,20),(1623,26)])*.10
zum=np.sin(2*np.pi*120*x)*np.clip(x*8,0,1)*np.exp(-x*3.2)*.10
def palma(k):
    o=np.zeros(int(.35*R));r=np.random.default_rng(100+k)
    for _ in range(26):
        a=int(abs(r.normal(0,.016))*R);y=np.arange(int(.06*R))/R;b=banda(r.standard_normal(len(y)),700,3800)*np.exp(-y*75)*r.uniform(.3,1);o[a:a+len(b)]+=b[:len(o)-a]
    return o/np.abs(o).max()
if LUZ=='dia':
    for i,q in enumerate(L+[VIR-B]):
        poe(mix,palma(i),q,.34,-.35);poe(mix,palma(i+50),q+.004,.34,.35);poe(mix,baq*.5,q,.30)
        if i>=3:poe(mix,palma(i+90),q+B/2,.24,0)
else:
  for i,q in enumerate(L):poe(mix,baq*.95+est*1.0+met+zum,q,.42,[-.6,.6,-.35,.35,-.1,.1][i])
sub=np.clip((x-.0)/.62,0,1)**2.6*banda(rg.standard_normal(len(x)),300,6000)*(x<.62);poe(mix,sub,VIR-.62,.20)
X=np.arange(int(2.6*R))/R;boom=np.sin(2*np.pi*(38*X+60*(1-np.exp(-X*16))/16))*np.exp(-X*2.3)+banda(rg.standard_normal(len(X)),200,5000)*np.exp(-X*13)*.8;poe(mix,boom,VIR,.62)
g=ler("../snd/jogo/gol.mp3",0,3.0);i=int(VIR*R);mix[i:]+=g[:n-i]*.50
mix*=np.clip((D-t)/.45,0,1)[:,None];mix=np.tanh(mix/np.abs(mix).max()*1.9)*.89
w=wave.open(sys.argv[1],"wb");w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((mix*32767).astype("<i2").tobytes());w.close()
