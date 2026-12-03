import sys
from PIL import Image, ImageOps
ilu = Image.open(sys.argv[1]).convert('RGB')
logo = Image.open(sys.argv[2]).convert('RGB')
def recorte(img, umbral=40):
    m = ImageOps.invert(img).convert('L').point(lambda v: 255 if v > umbral else 0)
    return img.crop(m.getbbox())
ilu = recorte(ilu)
from PIL import ImageFilter, ImageChops
GROSOR = int(sys.argv[4]) if len(sys.argv) > 4 else 7
def engrosar(img, cond, tam):
    px = img.load(); m = Image.new('L', img.size, 0); pm = m.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b_ = px[x, y]
            if cond(r, g, b_): pm[x, y] = 255
    sl = Image.new('RGB', img.size, 'white'); sl.paste(img, mask=m)
    out = img.copy(); out.paste(sl.filter(ImageFilter.MinFilter(tam)), mask=m.filter(ImageFilter.MaxFilter(tam)))
    return out
L = lambda r, g, b_: (r * 299 + g * 587 + b_ * 114) // 1000
# contornos azules: bien gruesos
ilu = engrosar(ilu, lambda r, g, b_: L(r, g, b_) < 170 and b_ - r > 35, GROSOR)
# líneas grises/negras del boyero: un poco más gruesas (no las doradas del panel)
ilu = engrosar(ilu, lambda r, g, b_: L(r, g, b_) < 130 and abs(b_ - r) <= 35 and not (r - b_ > 15), 3)
# margen para que el engrosado no quede cortado
ilu = ImageOps.expand(ilu, border=GROSOR, fill='white')
# Logo PEON con su rayo completo, sin el personaje ni "CERCAS ELÉCTRICAS"
F = 2103 / 2000
x0, y0 = int(500 * F), int(165 * F)
w = logo.crop((x0, y0, 2103, int(1150 * F)))
px = w.load()
def es_rojo(p): return p[0] > 170 and p[1] < 110 and p[2] < 110
ini = []
for y in range(w.height):
    inicio = None
    for x in range(0, min(w.width - 8, int(600 * F))):
        if all(es_rojo(px[x + k, y]) for k in range(8)):
            inicio = x; break
    ini.append(inicio)
for y in range(w.height):
    if y > 380:  # debajo del brazo: respetar las puntas del zigzag
        vec = [v for v in ini[max(0, y - 14):y + 15] if v is not None]
        inicio = min(vec) if vec else None
    else:
        inicio = ini[y]
    limite = (inicio - 6) if inicio is not None else int(600 * F)
    for x in range(0, max(0, limite)):
        px[x, y] = (255, 255, 255)
# borrar "CERCAS ELÉCTRICAS"
from PIL import ImageDraw
ImageDraw.Draw(w).rectangle((int(1080 * F) - x0, int(790 * F) - y0, w.width, w.height), fill=(255, 255, 255))
w = recorte(w, 60)
w.save('palabra.png')
print(ilu.size, w.size)

PROP = float(sys.argv[3]) if len(sys.argv) > 3 else 0.6
def componer(lado, caja, fondo):
    """Ilustración arriba y PEON abajo, dentro de un cuadrado 'caja' centrado."""
    lienzo = Image.new('RGBA', (lado, lado), fondo)
    sep = int(caja * 0.03)
    wp = int(caja * PROP)
    hp = int(w.height * wp / w.width)
    hi = caja - hp - sep
    wi = int(ilu.width * hi / ilu.height)
    if wi > caja:
        wi = caja; hi = int(ilu.height * wi / ilu.width)
    total = hi + sep + hp
    y0 = (lado - total) // 2
    a = ilu.resize((wi, hi), Image.LANCZOS)
    b = w.resize((wp, hp), Image.LANCZOS)
    def pegar(img, x, y):
        # blanco -> transparente para poder usar fondo transparente
        rgba = img.convert('RGBA'); L = ImageOps.invert(img.convert('L'))
        rgba.putalpha(L.point(lambda v: min(255, v * 3)))
        base = Image.new('RGBA', img.size, (255, 255, 255, 0))
        lienzo.alpha_composite(Image.alpha_composite(base, rgba), (x, y))
    pegar(a, (lado - wi) // 2, y0)
    pegar(b, (lado - wp) // 2, y0 + hi + sep)
    return lienzo

blanco = (255, 255, 255, 255)
solo = componer(1024, 740, blanco).convert('RGB')        # iPhone / web / tiendas
from PIL import ImageDraw as _D
B = 36
_m = Image.new('L', (1024, 1024), 0)
_D.Draw(_m).rounded_rectangle((B, B, 1023 - B, 1023 - B), radius=int(1024 * 0.2237) - B, fill=255)
_negro = Image.new('RGB', (1024, 1024), 'black'); _negro.paste(solo, mask=_m); solo = _negro
solo.save('icon-only.png')
fg = componer(1024, 740, (255, 255, 255, 0))             # Android adaptable: zona segura
fg.save('icon-foreground.png')
fondo = Image.new('RGB', (1024, 1024), 'black')
d_ = _D.Draw(fondo); r_ = int(1024 * 0.455); c_ = 512
d_.ellipse((c_ - r_, c_ - r_, c_ + r_, c_ + r_), fill='white')
fondo.save('icon-background.png')
# Vista previa: cuadrado iOS redondeado y círculo Android
from PIL import ImageDraw
prev = Image.new('RGB', (1100, 560), (230, 230, 235))
m = Image.new('L', (512, 512), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 511, 511), 115, fill=255)
prev.paste(solo.resize((512, 512), Image.LANCZOS), (20, 24), m)
fgc = Image.alpha_composite(fondo.convert('RGBA'), fg).convert('RGB')
vis = fgc.resize((512, 512), Image.LANCZOS)  # capacitor-assets ya aplica el inset: la imagen entera es lo visible
c = Image.new('L', (512, 512), 0); ImageDraw.Draw(c).ellipse((0, 0, 511, 511), fill=255)
prev.paste(vis, (568, 24), c)
chico = Image.new('RGB', (1100, 760), (230, 230, 235)); chico.paste(prev, (0, 0))
fondo_cel = Image.new('RGB', (1100, 200), (40, 70, 110)); chico.paste(fondo_cel, (0, 560))
x = 40
for tam in (140, 96, 64):
    mm = Image.new('L', (tam, tam), 0); ImageDraw.Draw(mm).rounded_rectangle((0, 0, tam - 1, tam - 1), int(tam * 0.2237), fill=255)
    chico.paste(solo.resize((tam, tam), Image.LANCZOS), (x, 590), mm); x += tam + 30
x = 600
for tam in (140, 96, 64):
    cc = Image.new('L', (tam, tam), 0); ImageDraw.Draw(cc).ellipse((0, 0, tam - 1, tam - 1), fill=255)
    chico.paste(fgc.resize((tam, tam), Image.LANCZOS), (x, 590), cc); x += tam + 30
chico.save('vista-previa.png')
