#!/usr/bin/env python3
"""Fotos dos trabalhos da Vitória (spec fotos-servicos-01).

Aplica a marca d'água do estúdio e gera as versões web (480/800/1200 px,
AVIF + WebP) em src/assets/img/estudio/, no mesmo padrão do
scripts/optimize-media.sh. Rodar só quando trocar ou adicionar fotos:

    python3 scripts/fotos-trabalhos.py

Precisa do Pillow com suporte a AVIF (pip install pillow).

A marca d'água é o logotipo compacto marfim (brand/_build/marca-dagua.png),
centralizado na horizontal e a 78% da altura: assim ela continua visível
quando o site recorta a foto (quadrado, 4:5, 5:4 ou faixa larga).
Fotos que já vieram com a marca da Vitória entram sem uma segunda marca.
"""
from pathlib import Path

from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-studio"
OUT = ROOT / "src/assets/img/estudio"
LOGO = ROOT / "brand/_build/marca-dagua.png"

LARGURAS = (480, 800, 1200)
LOGO_LARGURA = 0.28   # fração da largura da foto
LOGO_ALTURA_Y = 0.78  # centro da marca, em fração da altura
OPACIDADE = 0.72

# nome-seo, arquivo original, aplicar marca d'água
FOTOS = [
    ("extensao-de-cilios-guarulhos", "WhatsApp Image 2026-12-19 at 15.52.27.jpeg", True),
    ("unhas-degrade-detalhe-dourado", "WhatsApp Image 2026-12-19 at 23.48.31 (1).jpeg", True),
    ("design-de-sobrancelhas-antes-depois", "WhatsApp Image 2026-12-19 at 23.48.31.jpeg", True),
    ("sobrancelhas-henna-etapas", "WhatsApp Image 2026-12-19 at 23.48.32 (1).jpeg", True),
    ("laminacao-de-sobrancelhas", "WhatsApp Image 2026-12-19 at 23.48.32 (2).jpeg", True),
    ("cilios-naturais-curvados", "WhatsApp Image 2026-12-19 at 23.48.32 (3).jpeg", True),
    ("cilios-naturais-antes-depois", "WhatsApp Image 2026-12-19 at 23.48.32.jpeg", True),
    ("unha-antes-depois", "WhatsApp Image 2026-12-19 at 23.48.33 (1).jpeg", True),
    ("pedicure-rosa-guarulhos", "WhatsApp Image 2026-12-19 at 23.48.33 (2).jpeg", True),
    ("design-de-sobrancelhas-guarulhos", "WhatsApp Image 2026-12-19 at 23.48.33.jpeg", True),
    ("sobrancelhas-design-resultado", "WhatsApp Image 2026-12-19 at 23.48.34 (1).jpeg", True),
    ("francesinha-rosa-flor", "WhatsApp Image 2026-12-19 at 23.48.34.jpeg", True),
    ("extensao-de-cilios-antes-depois", "WhatsApp Image 2026-12-19 at 23.48.35 (1).jpeg", False),
    ("francesinha-branca-flor", "WhatsApp Image 2026-12-19 at 23.48.35.jpeg", True),
    ("extensao-de-cilios-resultado", "WhatsApp Image 2026-12-19 at 23.48.36.jpeg", False),
]


def marca(foto: Image.Image, logo: Image.Image) -> Image.Image:
    w, h = foto.size
    lw = round(w * LOGO_LARGURA)
    lh = round(logo.height * lw / logo.width)
    mark = logo.resize((lw, lh), Image.LANCZOS)
    alpha = mark.getchannel("A").point(lambda a: round(a * OPACIDADE))
    mark.putalpha(alpha)
    # sombra suave para a marca aparecer também em fundos claros
    shadow = Image.new("RGBA", mark.size, (36, 31, 33, 0))
    shadow.putalpha(mark.getchannel("A").point(lambda a: round(a * 0.45)))
    pad = max(4, round(w * 0.012))
    canvas = Image.new("RGBA", (lw + 2 * pad, lh + 2 * pad), (0, 0, 0, 0))
    canvas.alpha_composite(shadow, (pad, pad))
    canvas = canvas.filter(ImageFilter.GaussianBlur(pad / 2))
    canvas.alpha_composite(mark, (pad, pad))
    x = (w - canvas.width) // 2
    y = round(h * LOGO_ALTURA_Y - canvas.height / 2)
    base = foto.convert("RGBA")
    base.alpha_composite(canvas, (x, y))
    return base.convert("RGB")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    logo = Image.open(LOGO).convert("RGBA")
    for nome, arquivo, aplicar in FOTOS:
        foto = ImageOps.exif_transpose(Image.open(SRC / arquivo)).convert("RGB")
        if aplicar:
            foto = marca(foto, logo)
        for alvo in LARGURAS:
            largura = min(alvo, foto.width)
            altura = round(foto.height * largura / foto.width)
            img = foto.resize((largura, altura), Image.LANCZOS)
            img.save(OUT / f"{nome}-{alvo}.webp", quality=78, method=6)
            img.save(OUT / f"{nome}-{alvo}.avif", quality=55)
        print("ok", nome)


if __name__ == "__main__":
    main()
