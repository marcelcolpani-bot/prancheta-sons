import cairocffi as cairo, math, numpy as np, cv2
CW, CH, N = 152, 160, 16
S = 4  # desenha em 4x e reduz
W, Hh = CW*S, CH*S
def cell():
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, Hh); c = cairo.Context(surf)
    c.scale(S, S); c.set_source_rgba(1,1,1,1); return surf, c
def star(c, cx, cy, R, r, n=5, rot=-math.pi/2):
    for i in range(2*n):
        a = rot + i*math.pi/n; rr = R if i % 2 == 0 else r
        x, y = cx+rr*math.cos(a), cy+rr*math.sin(a)
        (c.move_to if i == 0 else c.line_to)(x, y)
    c.close_path()
def shield(c, x0, y0, w, h):
    c.move_to(x0, y0); c.line_to(x0+w, y0); c.line_to(x0+w, y0+h*0.55)
    c.curve_to(x0+w, y0+h*0.82, x0+w*0.62, y0+h*0.93, x0+w/2, y0+h)
    c.curve_to(x0+w*0.38, y0+h*0.93, x0, y0+h*0.82, x0, y0+h*0.55); c.close_path()
def clear(c):
    c.set_operator(cairo.OPERATOR_CLEAR)
def paint(c):
    c.set_operator(cairo.OPERATOR_OVER); c.set_source_rgba(1,1,1,1)
cx, cy = 76, 80
def bola_classica(c):
    c.save(); c.arc(cx, cy, 62, 0, 2*math.pi); c.fill_preserve(); c.clip(); clear(c)
    pent=lambda x,y,r,rot:[(x+r*math.cos(rot+j*2*math.pi/5), y+r*math.sin(rot+j*2*math.pi/5)) for j in range(5)]
    P=pent(cx,cy,21,-math.pi/2); c.move_to(*P[0]); [c.line_to(*p) for p in P[1:]]; c.close_path(); c.fill()
    c.set_line_width(4.5)
    for i in range(5):
        a=-math.pi/2+i*2*math.pi/5
        c.move_to(cx+21*math.cos(a),cy+21*math.sin(a)); c.line_to(cx+44*math.cos(a),cy+44*math.sin(a)); c.stroke()
        b=a+math.pi/5; Q=pent(cx+62*math.cos(b),cy+62*math.sin(b),17,b+math.pi); c.move_to(*Q[0]); [c.line_to(*p) for p in Q[1:]]; c.close_path(); c.fill()
        c.move_to(cx+44*math.cos(a),cy+44*math.sin(a)); c.line_to(cx+50*math.cos(a-0.32),cy+50*math.sin(a-0.32)); c.stroke()
        c.move_to(cx+44*math.cos(a),cy+44*math.sin(a)); c.line_to(cx+50*math.cos(a+0.32),cy+50*math.sin(a+0.32)); c.stroke()
    c.restore(); paint(c); c.set_line_width(7); c.arc(cx, cy, 59, 0, 2*math.pi); c.stroke()
def bola_moderna(c):
    c.arc(cx, cy, 62, 0, 2*math.pi); c.fill(); clear(c); c.set_line_width(6)
    c.move_to(cx-60, cy-12); c.curve_to(cx-25, cy-40, cx+25, cy+15, cx+60, cy-14); c.stroke()
    c.move_to(cx-48, cy+38); c.curve_to(cx-15, cy+8, cx+12, cy+44, cx+40, cy+46); c.stroke()
    c.move_to(cx-8, cy-61); c.curve_to(cx-22, cy-30, cx+10, cy-10, cx+2, cy+16); c.stroke()
    c.move_to(cx+2, cy+16); c.curve_to(cx-4, cy+35, cx+8, cy+50, cx+4, cy+62); c.stroke()
    paint(c)
def coroa(c):
    c.move_to(18, 120); c.line_to(14, 52); c.line_to(44, 82); c.line_to(76, 34); c.line_to(108, 82); c.line_to(138, 52); c.line_to(134, 120); c.close_path(); c.fill()
    c.rectangle(16, 126, 120, 16); c.fill()
    for x, y, r in ((14, 46, 8), (76, 27, 9), (138, 46, 8), (45, 74, 0)):
        if r: c.arc(x, y, r, 0, 2*math.pi); c.fill()
    clear(c)
    for x in (46, 76, 106): c.arc(x, 104, 7, 0, 2*math.pi); c.fill()
    paint(c)
def brasao_cruz(c):
    shield(c, 24, 14, 104, 132); c.fill(); clear(c)
    shield(c, 34, 24, 84, 108); c.fill(); paint(c)
    c.rectangle(68, 30, 16, 96); c.fill(); c.rectangle(40, 56, 72, 16); c.fill()
def escudo_faixa(c):
    shield(c, 24, 14, 104, 132); c.fill(); clear(c)
    c.save(); c.translate(76, 76); c.rotate(-0.72); c.rectangle(-90, -11, 180, 22); c.fill(); c.restore(); paint(c)
def triangulo(c):
    c.move_to(76, 16); c.line_to(140, 136); c.line_to(12, 136); c.close_path(); c.fill()
def tres_triangulos(c):
    # três picos lado a lado, o do meio mais alto
    for (x, top, w) in ((40, 62, 34), (76, 22, 40), (112, 62, 34)):
        c.move_to(x, top); c.line_to(x+w, 138); c.line_to(x-w, 138); c.close_path(); c.fill()
def losango_duplo(c):
    c.move_to(76, 10); c.line_to(136, 80); c.line_to(76, 150); c.line_to(16, 80); c.close_path(); c.fill(); clear(c)
    c.move_to(76, 28); c.line_to(121, 80); c.line_to(76, 132); c.line_to(31, 80); c.close_path(); c.fill(); paint(c)
    c.move_to(76, 44); c.line_to(107, 80); c.line_to(76, 116); c.line_to(45, 80); c.close_path(); c.fill()
def chevron(c):
    for dy in (0, 46):
        c.move_to(16, 54+dy); c.line_to(76, 18+dy); c.line_to(136, 54+dy); c.line_to(136, 80+dy); c.line_to(76, 44+dy); c.line_to(16, 80+dy); c.close_path(); c.fill()
def faixas_diag(c):
    c.save(); c.arc(cx, cy, 64, 0, 2*math.pi); c.clip()
    c.translate(cx, cy); c.rotate(-0.78)
    for k in (-2, 0, 2): c.rectangle(-90, k*20-9, 180, 18); c.fill()
    c.restore()
def linhas(c):
    for k in range(5):
        y = 26+k*24; c.rectangle(18, y, 116, 14); c.fill()
def anel(c):
    c.arc(cx, cy, 64, 0, 2*math.pi); c.fill(); clear(c); c.arc(cx, cy, 42, 0, 2*math.pi); c.fill(); paint(c)
    c.arc(cx, cy, 18, 0, 2*math.pi); c.fill()
def cruz(c):
    # cruz grega com pontas arredondadas
    def rr(x,y,w,h,r):
        c.new_sub_path(); c.arc(x+w-r,y+r,r,-math.pi/2,0); c.arc(x+w-r,y+h-r,r,0,math.pi/2); c.arc(x+r,y+h-r,r,math.pi/2,math.pi); c.arc(x+r,y+r,r,math.pi,1.5*math.pi); c.close_path()
    rr(cx-17, 14, 34, 132, 10); c.fill(); rr(10, cy-17, 132, 34, 10); c.fill()
def estrela_dupla(c):
    star(c, 50, 86, 44, 18); c.fill(); star(c, 108, 58, 34, 14); c.fill()
def raio(c, x, y, s):
    pts = [(0, 0), (34, 0), (18, 38), (38, 38), (-6, 110), (6, 56), (-14, 56)]
    c.move_to(x+pts[0][0]*s, y+pts[0][1]*s); [c.line_to(x+px*s, y+py*s) for px, py in pts[1:]]; c.close_path(); c.fill()
def raio_duplo(c):
    # um raio grande dentro de um círculo
    c.arc(cx, cy, 64, 0, 2*math.pi); c.fill(); clear(c)
    pts=[(84,18),(48,88),(74,88),(60,142),(106,64),(80,64),(98,18)]
    c.move_to(*pts[0]); [c.line_to(*p) for p in pts[1:]]; c.close_path(); c.fill(); paint(c)
def listras(c):
    c.save(); shield(c, 24, 14, 104, 132); c.clip()
    for k in range(5): c.rectangle(24+k*21+4, 14, 13, 132); c.fill()
    c.restore(); c.set_line_width(6); shield(c, 27, 17, 98, 126); c.stroke()
F = [bola_classica, bola_moderna, coroa, brasao_cruz, escudo_faixa, triangulo, tres_triangulos, losango_duplo,
     chevron, faixas_diag, linhas, anel, cruz, estrela_dupla, raio_duplo, listras]
NAMES = ["Bola clássica","Bola moderna","Coroa","Brasão com cruz","Escudo com faixa","Triângulo","Três picos","Losango duplo",
         "Divisas","Faixas diagonais","Linhas","Anel","Cruz","Estrela dupla","Raio","Listras"]
mask = np.zeros((CH, CW*N, 4), np.uint8); light = np.zeros_like(mask)
rng = np.random.default_rng(7)
for i, fn in enumerate(F):
    surf, c = cell(); fn(c); surf.flush()
    a = np.frombuffer(surf.get_data(), np.uint8).reshape(Hh, W, 4)[:, :, 3].copy()
    a = cv2.resize(a, (CW, CH), interpolation=cv2.INTER_AREA)
    m = mask[:, i*CW:(i+1)*CW]; m[:, :, :3] = 255; m[:, :, 3] = a
    # luz e sombra: relevo a partir da máscara (luz vindo de cima à esquerda), metal escovado
    af = a.astype(np.float32)/255
    hgt = cv2.GaussianBlur(af, (0, 0), 3.2)
    gx = cv2.Sobel(hgt, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(hgt, cv2.CV_32F, 0, 1, ksize=3)
    shade = (-gx*0.7 - gy*0.7)*2.2
    base = 0.56 - 0.16*(np.arange(CH)[:, None]/CH)
    brush = cv2.GaussianBlur(rng.normal(0, 1, (CH, CW)).astype(np.float32), (0, 0), sigmaX=9, sigmaY=0.6)*0.05
    v = np.clip(base + shade + brush, 0, 1)
    edge = np.clip(af - cv2.erode(af, np.ones((3, 3), np.uint8)), 0, 1)
    v = np.clip(v - edge*0.25, 0, 1)
    sv = v - 0.5
    g = np.where(sv > 0, 255, 0).astype(np.uint8)
    al = (np.clip(np.abs(sv)*2.4, 0, 1)*0.62*af*255).astype(np.uint8)
    l = light[:, i*CW:(i+1)*CW]; l[:, :, 0] = g; l[:, :, 1] = g; l[:, :, 2] = g; l[:, :, 3] = al
def save(arr, p):
    cv2.imwrite(p, cv2.cvtColor(arr, cv2.COLOR_RGBA2BGRA), [cv2.IMWRITE_WEBP_QUALITY, 92])
save(mask, "/home/claude/prancheta-sons/img/esc/simbolos3.webp")
save(light, "/home/claude/prancheta-sons/img/esc/simbolos3L.webp")
# prévia
pv = np.zeros((CH*2+20, CW*N, 3), np.uint8); pv[:] = (40, 60, 50)
am = mask[:, :, 3:4].astype(np.float32)/255; pv[:CH] = (pv[:CH]*(1-am) + 255*am).astype(np.uint8)
al = light[:, :, 3:4].astype(np.float32)/255; bg = np.full((CH, CW*N, 3), 120, np.uint8)
pv[CH+20:] = (bg*(1-al) + light[:, :, :3]*al).astype(np.uint8)
cv2.imwrite("/home/claude/ol/sym3.png", cv2.resize(pv, (CW*N//2, (CH*2+20)//2), interpolation=cv2.INTER_AREA))
print("ok")
