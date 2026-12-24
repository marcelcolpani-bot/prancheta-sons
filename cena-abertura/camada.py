"""Grava só a camada do nome (PNG transparente, 60 fps, de 4,3 s a 8 s). Uso: python3 camada.py v|h dia|noite pasta [quadros soltos em s]"""
import sys,base64,os
from playwright.sync_api import sync_playwright
f,luz,out=sys.argv[1:4];W,H=(1080,1920) if f=='v' else (1920,1080);os.makedirs(out,exist_ok=True);T=[float(x) for x in sys.argv[4:]]
with sync_playwright() as pw:
    b=pw.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);p=b.new_page(viewport={"width":300,"height":300});p.on("pageerror",lambda e:print("ERRO",e))
    p.goto(f"http://127.0.0.1:8123/cena-abertura/index.html?w={W}&h={H}&parado=1&luz={luz}");p.evaluate("ELLogo.pronto.then(()=>1)")
    for i in ([round(t*60) for t in T] if T else range(258,480)):
        open(f"{out}/{i:04d}.png","wb").write(base64.b64decode(p.evaluate("t=>soLogo(t)",i/60)[22:]))
    b.close()
