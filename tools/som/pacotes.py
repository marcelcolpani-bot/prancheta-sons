import subprocess,numpy as np,glob,os,json
U='/mnt/user-data/uploads/Downloads/music_2026-12-23T19-'
M={'samba-menu':'09-23-233','samba-central':'10-00-506','samba-gol':'10-06-646','decisao-menu':'10-15-483','decisao-central':'10-24-257','decisao-gol':'10-29-280','baile-menu':'10-38-288','baile-central':'10-46-260','baile-gol':'10-50-474','verao-menu':'10-57-949','verao-central':'11-05-136','verao-gol':'11-10-538','forro-menu':'11-21-089','forro-central':'11-28-378','forro-gol':'11-33-655','rock-menu':'11-40-445','rock-central':'11-47-101','rock-gol':'11-52-660','flip-menu':'12-01-536','flip-central':'12-09-140','flip-gol':'12-13-639','lofi-menu':'12-20-727','lofi-gol':'12-28-070'}
SR=44100
def le(f,af=None):
    c=['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-f','f32le','-ac','2','-ar',str(SR),'-']
    return np.frombuffer(subprocess.run(c,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
def grava(x,o,lufs,br):
    p='/tmp/x.f32';x.astype(np.float32).tofile(p);i=['-f','f32le','-ac','2','-ar',str(SR),'-i',p]
    r=subprocess.run(['ffmpeg','-hide_banner']+i+['-af',f'loudnorm=I={lufs}:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
    j=json.loads(r[r.rindex('{'):r.rindex('}')+1]);g=lufs-float(j['input_i']);
    subprocess.run(['ffmpeg','-v','error','-y']+i+['-af',f'volume={g:.2f}dB,alimiter=limit=0.84:level=false:attack=2:release=60','-b:a',br,'-ac','2','-map_metadata','-1',o],check=True)
def laco(x):
    F=int(1.2*SR);s=int(3*SR);D=64;m=x.mean(1);e=np.abs(m[:len(m)//D*D]).reshape(-1,D).max(1);f=SR/D
    a=e[int((s-F)/D):int((s+F)/D)];a=a-a.mean();best=(-9,0)
    for L in range(int(54*f),int(63*f)):
        i=int((s-F)/D)+L;b=e[i:i+len(a)]
        if len(b)<len(a) or (s+F)/D+L>(len(m)-2.5*SR)/D:break
        b=b-b.mean();c=float((a*b).sum()/(np.linalg.norm(a)*np.linalg.norm(b)+1e-9))
        if c>best[0]:best=(c,L)
    c,L=best;L=L*D
    # ajuste fino por amostra
    w=m[s-F//2:s];g=max(range(-200,201),key=lambda d:float((w*m[s-F//2+L+d:s+L+d]).sum()));L+=g
    y=x[s:s+L].copy();t=np.linspace(0,1,F)[:,None];y[-F:]=x[s+L-F:s+L]*np.cos(t*np.pi/2)+x[s-F:s]*np.sin(t*np.pi/2) if c<.6 else x[s+L-F:s+L]*(1-t)+x[s-F:s]*t
    return y,c,L/SR
for k,v in M.items():
    x=le(U+v+'Z.mp3');n=k.split('-');o=f'out/som-{n[0]}-{n[1]}.mp3'
    if n[1]=='gol':
        a=np.abs(x).max(1);i=max(0,int(np.argmax(a>.03))-400);y=x[i:i+8*SR].copy();q=int(.9*SR);y[-q:]*=np.linspace(1,0,q)[:,None]**1.5;grava(y,o,-14.3,'96k');print(k,'início cortado %.2fs'%(i/SR),'dur %.1f'%(len(y)/SR))
    else:
        y,c,L=laco(x);grava(y,o,-15.3,'64k');r=np.sqrt((y[:len(y)//SR*SR].reshape(-1,SR,2)**2).mean((1,2)));print(k,'emenda %.2f'%c,'dur %.1f'%L,'menor/médio %.2f'%(r.min()/r.mean()))
# lo-fi central: menu mais lento e abafado, sem gastar crédito
x=le(U+M['lofi-menu']+'Z.mp3','asetrate=44100*0.89,aresample=44100,lowpass=f=2600,highpass=f=45,acompressor=threshold=-22dB:ratio=3:attack=4:release=180,extrastereo=m=1.2,aecho=0.8:0.5:240:0.18')
y,c,L=laco(x);grava(y,'out/som-lofi-central.mp3',-16.5,'64k');print('lofi-central emenda %.2f dur %.1f'%(c,L))
