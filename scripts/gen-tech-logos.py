# Genera public/sprites/logo_*.png: logos de tecnologías reinterpretados en pixel art 16x16.
# Uso: python3 scripts/gen-tech-logos.py public/sprites   (requiere Pillow; la vista previa sale en preview.png)
import math, sys
from PIL import Image

N = 16
OUT = sys.argv[1]

def hexc(h, a=255):
    h = h.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)

def from_map(rows, pal):
    im = Image.new("RGBA", (N, N), (0, 0, 0, 0))
    for y, r in enumerate(rows):
        for x, c in enumerate(r):
            if c in pal:
                im.putpixel((x, y), hexc(pal[c]))
    return im

def shade(im, dark_of):
    """Oscurece los píxeles cuyo vecino de abajo o derecha es transparente."""
    out = im.copy()
    for y in range(N):
        for x in range(N):
            p = im.getpixel((x, y))
            if p[3] == 0 or p[:3] not in dark_of:
                continue
            below = im.getpixel((x, y + 1))[3] if y + 1 < N else 0
            right = im.getpixel((x + 1, y))[3] if x + 1 < N else 0
            if below == 0 or right == 0:
                out.putpixel((x, y), hexc(dark_of[p[:3]]))
    return out

def outline(im, color="#070d1f"):
    """Contorno oscuro de 1 px alrededor de la silueta (dentro de 16x16)."""
    out = im.copy()
    for y in range(N):
        for x in range(N):
            if im.getpixel((x, y))[3]:
                continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < N and 0 <= ny < N and im.getpixel((nx, ny))[3]:
                    out.putpixel((x, y), hexc(color))
                    break
    return out

logos = {}

# --- Python: serpiente azul y su giro de 180° en amarillo -------------------
blue = [
    "....BBBBBB......",
    "...BBWBBBBB.....",
    "...BBBBBBBB.....",
    "...BBBBBBBB.....",
    "........BBB.....",
    ".BBBBBBBBBB.....",
    "BBBBBBBBBBB.....",
    "BBBBBBBBBB......",
    "BBBBB...........",
    "BBBB............",
    "BBBB............",
    ".BBB............",
    "................",
    "................",
    "................",
    "................",
]
rows = [list(r) for r in blue]
for y in range(N):
    for x in range(N):
        c = blue[N - 1 - y][N - 1 - x]
        if c == "B":
            rows[y][x] = "Y"
        elif c == "W":
            rows[y][x] = "W"
im = from_map(["".join(r) for r in rows], {"B": "#3776ab", "Y": "#ffd43b", "W": "#ffffff"})
logos["python"] = shade(im, {(0x37, 0x76, 0xab): "#245582", (0xff, 0xd4, 0x3b): "#e0a400"})

# --- TypeScript: cuadro azul con "TS" ---------------------------------------
ts = [
    ".BBBBBBBBBBBBBB.",
    "BBBBBBBBBBBBBBBB",
    "BBBBBBBBBBBBBBBB",
    "BBBBBBBBBBBBBBBB",
    "BBBBBBBBBBBBBBBB",
    "BBBBBBBBBBBBBBBB",
    "BBBBBBBBBBBBBBBB",
    "BBBWWWWWWBBWWWWB",
    "BBBWWWWWWBWWBBBB",
    "BBBBBWWBBBWWBBBB",
    "BBBBBWWBBBBWWWBB",
    "BBBBBWWBBBBBBWWB",
    "BBBBBWWBBBBBBWWB",
    "BBBBBWWBBBWWWWBB",
    "BBBBBBBBBBBBBBBB",
    ".BBBBBBBBBBBBBB.",
]
logos["ts"] = from_map(ts, {"B": "#3178c6", "W": "#ffffff"})

# --- FastAPI: círculo verde azulado con rayo --------------------------------
im = Image.new("RGBA", (N, N), (0, 0, 0, 0))
for y in range(N):
    for x in range(N):
        if (x - 7.5) ** 2 + (y - 7.5) ** 2 <= 7.9 ** 2:
            im.putpixel((x, y), hexc("#05998b"))
bolt = {2: (9, 11), 3: (8, 10), 4: (7, 9), 5: (6, 8), 6: (5, 7), 7: (4, 11), 8: (8, 10), 9: (7, 9), 10: (6, 8), 11: (5, 7), 12: (4, 6)}
for y, (a, b) in bolt.items():
    for x in range(a, b):
        im.putpixel((x, y), hexc("#ffffff"))
logos["fastapi"] = shade(im, {(0x05, 0x99, 0x8b): "#04756a"})

# --- Django: cuadro verde oscuro con "dj" -----------------------------------
dj = [
    ".GGGGGGGGGGGGGG.",
    "GGGGGGGGGGGGGGGG",
    "GGGGGGGGGGGGGGGG",
    "GGGGGGWWGGGGGGGG",
    "GGGGGGWWGGWWGGGG",
    "GGGGGGWWGGWWGGGG",
    "GGGGGGWWGGGGGGGG",
    "GGGWWWWWGGWWGGGG",
    "GGWWGGWWGGWWGGGG",
    "GGWWGGWWGGWWGGGG",
    "GGWWGGWWGGWWGGGG",
    "GGWWGGWWGGWWGGGG",
    "GGGWWWWWGGWWGGGG",
    "GGGGGGGGGGWWGGGG",
    "GGGGGGGGWWWGGGGG",
    ".GGGGGGGGGGGGGG.",
]
logos["django"] = from_map(dj, {"G": "#0c4b33", "W": "#ffffff"})

# --- React: átomo cian (tres órbitas y núcleo) -------------------------------
im = Image.new("RGBA", (N, N), (0, 0, 0, 0))
cx = cy = 7.5
for ang in (0, 60, 120):
    r = math.radians(ang)
    for i in range(2000):
        t = 2 * math.pi * i / 2000
        x0, y0 = 7.4 * math.cos(t), 2.9 * math.sin(t)
        x = cx + x0 * math.cos(r) - y0 * math.sin(r)
        y = cy + x0 * math.sin(r) + y0 * math.cos(r)
        px, py = int(round(x)), int(round(y))
        if 0 <= px < N and 0 <= py < N:
            im.putpixel((px, py), hexc("#61dafb"))
for x, y in ((7, 7), (8, 7), (7, 8), (8, 8)):
    im.putpixel((x, y), hexc("#61dafb"))
logos["react"] = im

# --- PostgreSQL: cabeza de elefante azul con contorno claro -----------------
pg = [
    "................",
    "....OOOOOOO.....",
    "...OEEEEEEEOO...",
    "..OEEEEEEEEEEO..",
    ".OEEEEEEEEEEEEO.",
    ".OEEEEEEEWEEEEO.",
    ".OEEEEEEEEEEEEO.",
    ".OEEOEEEEEEEEEO.",
    "..OOOEEEEEEEEO..",
    "....OEEEOEEEO...",
    "....OEEEOOEEO...",
    "....OEEO..OEEO..",
    "....OEEO...OO...",
    "....OEEO........",
    ".....OEEO.......",
    "......OO........",
]
logos["data"] = from_map(pg, {"O": "#ffffff", "E": "#336791", "W": "#ffffff"})

# --- Docker: ballena con contenedores ---------------------------------------
dk = [
    "................",
    ".......BB.......",
    ".......BB.......",
    "................",
    "....BB.BB.......",
    "....BB.BB.......",
    "................",
    ".BB.BB.BB.BB..B.",
    ".BB.BB.BB.BB.BB.",
    "BBBBBBBBBBBBBBBB",
    "BBBBBBBBBBBBBBB.",
    "BBBWBBBBBBBBBB..",
    ".BBBBBBBBBBBB...",
    "..BBBBBBBBBB....",
    "....BBBBBB......",
    "................",
]
logos["docker"] = from_map(dk, {"B": "#2496ed", "W": "#ffffff"})

# --- Google (OAuth): "G" de cuatro colores ----------------------------------
im = Image.new("RGBA", (N, N), (0, 0, 0, 0))
cols = {"b": "#4285f4", "g": "#34a853", "y": "#fbbc05", "r": "#ea4335"}
for y in range(N):
    for x in range(N):
        dx, dy = x - 7.5, y - 7.5
        d = math.hypot(dx, dy)
        th = math.degrees(math.atan2(dy, dx))
        if 3.6 <= d <= 7.6:
            if -45 <= th < -6:
                continue
            if -6 <= th <= 45:
                c = "b"
            elif 45 < th <= 135:
                c = "g"
            elif th > 135 or th < -150:
                c = "y"
            else:
                c = "r"
            im.putpixel((x, y), hexc(cols[c]))
for y in (7, 8):
    for x in range(8, 16):
        if math.hypot(x - 7.5, y - 7.5) <= 7.6:
            im.putpixel((x, y), hexc(cols["b"]))
logos["auth"] = im

# --- Gemini (IA): destello de cuatro puntas en degradado --------------------
im = Image.new("RGBA", (N, N), (0, 0, 0, 0))
c1, c2 = hexc("#4f8ff7"), hexc("#b06cf0")
for y in range(N):
    for x in range(N):
        dx, dy = abs(x - 7.5), abs(y - 7.5)
        if dx ** 0.62 + dy ** 0.62 <= 7.9 ** 0.62:
            t = min(1, max(0, ((x - y) + 15) / 30))
            col = tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3)) + (255,)
            im.putpixel((x, y), col)
logos["ia"] = im

for k, v in logos.items():
    v.save(f"{OUT}/logo_{k}.png")

# Vista previa ×8 sobre el fondo de las casillas
names = list(logos)
prev = Image.new("RGBA", (len(names) * 160, 160), hexc("#121a3a"))
for i, k in enumerate(names):
    prev.alpha_composite(logos[k].resize((128, 128), Image.NEAREST), (i * 160 + 16, 16))
prev.save(f"{OUT}/preview.png")
print(names)
