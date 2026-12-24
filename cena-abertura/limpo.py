"""Cena sem o nome, com a bola driblando: regrava de 4,2 s em diante e cola no começo já gravado.
Uso: python3 limpo.py v|h dia|noite pasta   (sai abertura-LUZ-TAM-drible.mp4)"""
import sys,base64,subprocess,time
from playwright.sync_api import sync_playwright
f,luz,d=sys.argv[1:4];W,H=(1080,1920) if f=='v' else (1920,1080);I=252;n=f"{d}/abertura-{luz}-{W}x{H}"
FC=f"[0:v]trim=end_frame={I},setpts=PTS-STARTPTS,fps=60,setsar=1,format=yuv420p[a];[1:v]scale=out_color_matrix=bt709:out_range=tv,setsar=1,format=yuv420p[b];[a][b]concat=n=2:v=1[c]"
e=subprocess.Popen(["ffmpeg","-y","-v","error","-i",n+"-sem-nome.mp4","-f","image2pipe","-c:v","mjpeg","-framerate","60","-i","-","-filter_complex",FC,"-map","[c]","-c:v","libx264","-preset","veryfast","-crf","12","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709",n+"-drible.mp4"],stdin=subprocess.PIPE)
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);p=b.new_page(viewport={"width":300,"height":300});p.on("pageerror",lambda x:print("ERRO",x))
    p.goto(f"http://127.0.0.1:8123/cena-abertura/index.html?w={W}&h={H}&parado=1&luz={luz}&logo=0");p.evaluate("ELLogo.pronto.then(()=>1)");a=time.time()
    for i in range(I,480):
        e.stdin.write(base64.b64decode(p.evaluate("t=>dois(t,.96)[0]",i/60)[23:]))
        if i%40==0:print(i,round(time.time()-a),flush=True)
    b.close()
e.stdin.close();print("pronto",n,e.wait(),flush=True)
