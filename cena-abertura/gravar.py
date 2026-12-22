"""Grava a cena em MP4 60 fps, com e sem o nome, na mesma passada.
Uso: python3 gravar.py v|h abertura|fundo pasta_saida [dia|noite] [chuva 0|1]   (servidor local na raiz do jogo: python3 -m http.server 8123)"""
import sys,base64,subprocess,time
from playwright.sync_api import sync_playwright
fmt,modo,out=sys.argv[1:4];luz=sys.argv[4] if len(sys.argv)>4 else 'noite';chuva=sys.argv[5] if len(sys.argv)>5 else '0';FPS=60;D=8 if modo=="abertura" else 9;W,H=(1080,1920) if fmt=="v" else (1920,1080)
def enc(f):return subprocess.Popen(["ffmpeg","-y","-v","error","-f","image2pipe","-c:v","mjpeg","-framerate",str(FPS),"-i","-","-vf","scale=out_color_matrix=bt709:out_range=tv,format=yuv420p","-c:v","libx264","-preset","medium","-crf","16","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-movflags","+faststart",f],stdin=subprocess.PIPE)
nome=f"{out}/{modo}-{luz}{'-chuva' if chuva!='0' else ''}-{W}x{H}";E=[enc(nome+"-sem-nome.mp4")]+([enc(nome+"-com-nome.mp4")] if modo=="abertura" else [])
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);p=b.new_page(viewport={"width":300,"height":300})
    p.goto(f"http://127.0.0.1:8123/cena-abertura/index.html?w={W}&h={H}&parado=1&modo={modo}&luz={luz}&chuva={chuva}&logo={'1' if len(E)>1 else '0'}");p.evaluate("ELLogo.pronto.then(()=>1)");a=time.time()
    for i in range(D*FPS):
        r=p.evaluate("t=>window.dois(t,.96)",i/FPS)
        for e,d in zip(E,r):e.stdin.write(base64.b64decode(d[23:]))
        if i%30==0:print(i,round(time.time()-a),"s",flush=True)
    b.close()
for e in E:e.stdin.close();e.wait()
print("pronto",nome,flush=True)
