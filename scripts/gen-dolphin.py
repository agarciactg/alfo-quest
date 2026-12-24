# Genera public/sprites/sheets/dolphin-swim.png: delfín original en pixel art,
# 2 frames de 24x12 mirando a la derecha (cola arriba / cola abajo).
# Uso: python3 scripts/gen-dolphin.py public/sprites/sheets   (requiere Pillow)
import sys
from PIL import Image

PAL = {"D": "#24466f", "B": "#5b9bd5", "L": "#8cc0ec", "W": "#e2f3fc", "E": "#070d1f"}

TAIL_UP = [
    "............DD..........",
    "...........DBD..........",
    "........DDDDBBDDD.......",
    "DD....DDLLLLLLLLLDD.....",
    "DBD..DBLLBBBBBBBBBBDD...",
    ".DBDDBBBBBBBBBBBBBBEBD..",
    "..DBBBBBBBBBBBBBBBBBBBDD",
    "..DDBBBWWWWWWWWWWWWWWWWD",
    "....DDWWWWWWWWWWWWWDDDD.",
    "......DDDWWWWWWWDDD.....",
    "..........DBBD..........",
    "...........DD...........",
]
TAIL_DOWN = [
    "............DD..........",
    "...........DBD..........",
    "........DDDDBBDDD.......",
    "......DDLLLLLLLLLDD.....",
    ".....DBLLBBBBBBBBBBDD...",
    "....DBBBBBBBBBBBBBBEBD..",
    "..DDBBBBBBBBBBBBBBBBBBDD",
    "..DBBBBWWWWWWWWWWWWWWWWD",
    ".DBDDDWWWWWWWWWWWWWDDDD.",
    "DBD...DDDWWWWWWWDDD.....",
    "DD........DBBD..........",
    "...........DD...........",
]


def rgba(h):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4)) + (255,)


sheet = Image.new("RGBA", (48, 12), (0, 0, 0, 0))
for f, rows in enumerate((TAIL_UP, TAIL_DOWN)):
    assert len(rows) == 12 and all(len(r) == 24 for r in rows)
    for y, r in enumerate(rows):
        for x, c in enumerate(r):
            if c in PAL:
                sheet.putpixel((f * 24 + x, y), rgba(PAL[c]))
sheet.save(f"{sys.argv[1]}/dolphin-swim.png")
