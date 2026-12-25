# Genera public/sprites/sheets/crab-walk.png: cangrejo caribeño original en
# pixel art (enemigo de la pantalla de inicio), 2 frames de 16x12 de frente:
# camina de lado alternando las patas y abriendo las pinzas.
# Uso: python3 scripts/gen-crab.py public/sprites/sheets   (requiere Pillow)
import sys
from PIL import Image

PAL = {
    "D": "#5a1208",  # contorno
    "R": "#e8412c",  # caparazón
    "L": "#ff8a6a",  # brillo
    "S": "#b8301e",  # sombra
    "W": "#ffffff",  # ojo
    "K": "#070d1f",  # pupila y cejas
}

FRAME_A = [
    "DD............DD",
    "DRD..........DRD",
    "DRD.K......K.DRD",
    ".DD.WK....KW.DD.",
    "..D.WK....KW.D..",
    "..DDDRRRRRRDDD..",
    ".DRRLLRRRRRRRRD.",
    ".DRLRRRRRRRRRSD.",
    ".DRRRRRRRRRRSSD.",
    "..DDSSSSSSSSDD..",
    ".D..D......D..D.",
    "D..D........D..D",
]
FRAME_B = [
    "................",
    "DD............DD",
    "DRD.K......K.DRD",
    "DDD.WK....KW.DDD",
    "..D.WK....KW.D..",
    "..DDDRRRRRRDDD..",
    ".DRRLLRRRRRRRRD.",
    ".DRLRRRRRRRRRSD.",
    ".DRRRRRRRRRRSSD.",
    "..DDSSSSSSSSDD..",
    "..D..D....D..D..",
    ".D..D......D..D.",
]


def rgba(h):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4)) + (255,)


sheet = Image.new("RGBA", (32, 12), (0, 0, 0, 0))
for f, rows in enumerate((FRAME_A, FRAME_B)):
    assert len(rows) == 12 and all(len(r) == 16 for r in rows), f
    for y, r in enumerate(rows):
        for x, c in enumerate(r):
            if c in PAL:
                sheet.putpixel((f * 16 + x, y), rgba(PAL[c]))
sheet.save(f"{sys.argv[1]}/crab-walk.png")
