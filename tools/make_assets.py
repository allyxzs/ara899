#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (PIL, determinístico)."""
import pathlib
from PIL import Image, ImageDraw, ImageFont

RAIZ = pathlib.Path(__file__).resolve().parent.parent
FUNDO = (35, 32, 29); CREME = (243, 233, 210); CINZA = (184, 171, 141)
CORES = [(232, 179, 75), (90, 169, 201), (143, 191, 111), (217, 123, 95)]  # Go TS Py Rust

def fonte(tam):
    for nome in ("DejaVuSerif.ttf", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(nome, tam)
        except OSError:
            continue
    return ImageFont.load_default()

CONTAGEM = [('Go', 26), ('TypeScript', 25), ('Python', 24), ('Rust', 24)]
def desenha(acesas=99):
    img = Image.new("RGB", (1200, 820), FUNDO)
    d = ImageDraw.Draw(img)
    d.text((48, 34), "Central Suprema Criativa", font=fonte(42), fill=CREME)
    d.text((48, 90), "painel sinóptico da família 8xx · 99 agentes (800–898) · portas 8000–8980",
           font=fonte(20), fill=CINZA)
    colunas, celula, x0, y0 = 11, 92, 64, 150
    for i in range(99):
        numero = 800 + i
        cx = x0 + (i % colunas) * celula + celula // 2
        cy = y0 + (i // colunas) * celula + celula // 2
        cor = CORES[[0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0][i]]
        acesa = i < acesas
        d.ellipse([cx - 34, cy - 34, cx + 34, cy + 34],
                  fill=tuple(c // 4 for c in cor) if acesa else (28, 26, 24),
                  outline=cor if acesa else (87, 78, 63), width=2)
        if acesa:
            d.ellipse([cx - 8, cy - 22, cx + 8, cy - 6], fill=cor)
        d.text((cx, cy + 14), str(numero), font=fonte(19),
               fill=CREME if acesa else CINZA, anchor="mm")
    y = y0 + 9 * celula + 26
    for i, (nome, n) in enumerate(CONTAGEM):
        x = 64 + i * 270
        d.ellipse([x, y - 8, x + 16, y + 8], fill=CORES[i])
        d.text((x + 26, y), f"{nome}: {n}", font=fonte(20), fill=CREME, anchor="lm")
    return img

def main():
    assets = RAIZ / "assets"; assets.mkdir(exist_ok=True)
    desenha(99).save(assets / "print.png")
    quadros = [desenha(n).resize((900, 615)) for n in (11, 33, 55, 77, 99, 99)]
    quadros[0].save(assets / "demo.gif", save_all=True, append_images=quadros[1:],
                    duration=650, loop=0)
    print("print.png e demo.gif gerados")

if __name__ == "__main__":
    main()
