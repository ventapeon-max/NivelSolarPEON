import sys
from PIL import Image, ImageOps
ilu = Image.open(sys.argv[1]).convert('RGB')
logo = Image.open(sys.argv[2]).convert('RGB')
def recorte(img, umbral=40):
    m = ImageOps.invert(img).convert('L').point(lambda v: 255 if v > umbral else 0)
    return img.crop(m.getbbox())
ilu = recorte(ilu)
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
solo = componer(1024, 800, blanco).convert('RGB')        # iPhone / web / tiendas
solo.save('icon-only.png')
fg = componer(1024, 700, (255, 255, 255, 0))             # Android adaptable: zona segura
fg.save('icon-foreground.png')
Image.new('RGB', (1024, 1024), 'white').save('icon-background.png')
# Vista previa: cuadrado iOS redondeado y círculo Android
from PIL import ImageDraw
prev = Image.new('RGB', (1100, 560), (230, 230, 235))
m = Image.new('L', (512, 512), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 511, 511), 115, fill=255)
prev.paste(solo.resize((512, 512), Image.LANCZOS), (20, 24), m)
fgc = Image.alpha_composite(Image.new('RGBA', (1024, 1024), blanco), fg).convert('RGB')
vis = fgc.resize((512, 512), Image.LANCZOS)  # capacitor-assets ya aplica el inset: la imagen entera es lo visible
c = Image.new('L', (512, 512), 0); ImageDraw.Draw(c).ellipse((0, 0, 511, 511), fill=255)
prev.paste(vis, (568, 24), c)
prev.save('vista-previa.png')
