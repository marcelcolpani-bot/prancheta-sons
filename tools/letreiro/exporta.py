"""Letreiro parado com fundo transparente, em img/ui/letreiro.webp. Precisa do servidor local na raiz do jogo (porta 8123)."""
import base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch();p=b.new_page();p.goto("http://127.0.0.1:8123/cena-abertura/LEIA-ME.md")
    for f in("letreiro-forma.js","letreiro.js"):p.add_script_tag(url="/cena-abertura/"+f)
    d=p.evaluate("(()=>{const c=document.createElement('canvas');c.width=2000;c.height=1200;ELLetreiro.desenhar(c.getContext('2d'),1000,560,1640);return c.toDataURL()})()");b.close()
i=Image.open(io.BytesIO(base64.b64decode(d[22:])));a=i.split()[3].point(lambda v:255 if v>6 else 0);i=i.crop(a.getbbox());i=i.resize((960,round(960*i.height/i.width)),Image.LANCZOS);i.save("img/ui/letreiro.webp",quality=90);print(i.size)
