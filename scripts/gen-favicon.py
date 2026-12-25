"""Genera los íconos del sitio a partir del sprite original `dev` (cara de Andrés).

Lienzo de 16x16: fondo ink, marco dorado de 1 px y la cabeza del protagonista.
Salida: src/app/favicon.ico (16/32/48), src/app/icon.png (192) y
src/app/apple-icon.png (180). Escalado entero con vecino más cercano.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
INK, GOLD = (7, 13, 31, 255), (255, 210, 63, 255)

dev = Image.open(ROOT / "public/sprites/dev.png").convert("RGBA")
head = dev.crop((2, 0, 14, 13))  # 12x13: pelo, cara y cuello

base = Image.new("RGBA", (16, 16), INK)
for i in range(16):
    for p in ((i, 0), (i, 15), (0, i), (15, i)):
        base.putpixel(p, GOLD)
base.alpha_composite(head, (2, 2))

def up(size: int) -> Image.Image:
    k = size // 16
    img = base.resize((16 * k, 16 * k), Image.NEAREST)
    if img.size[0] == size:
        return img
    out = Image.new("RGBA", (size, size), INK)
    out.paste(img, ((size - img.size[0]) // 2,) * 2)
    return out

app = ROOT / "src/app"
up(48).save(app / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
up(192).save(app / "icon.png")
up(180).save(app / "apple-icon.png")
up(256).save("/tmp/claude-1000/s/276188060129/scratchpad/favicon-preview.png")
