"""Composição vetorial das assinaturas da marca Vitória Cambuí.

Todas as medidas derivam de CAP = altura da maiúscula do nome, para que as
proporções fiquem fixas em qualquer tamanho.
"""
import re
from pathlib import Path

from textpath import text_path, advance

HERE = Path(__file__).parent
SERIF = str(HERE / "fonts" / "CormorantGaramond-VF.ttf")
SCRIPT = str(HERE / "fonts" / "MonsieurLaDoulaise-Regular.ttf")

# ---------------------------------------------------------------- paleta
INK = "#241F21"     # preto
PEACH = "#F3CCBE"   # rosa principal
PINK = "#C93C7C"    # rosa estúdio (versão viva)
IVORY = "#FBF7F1"   # marfim
SAND = "#EFE4DA"    # areia
ROSE = "#F4DCE6"    # rosé
GREEN = "#2F4234"   # verde jardim
GOLD = "#C3A063"    # ouro (links)
GRAY = "#9C9B98"    # cinza escuro
WHITE = "#FFFFFF"

# ---------------------------------------------------------------- monograma
_mono_svg = (HERE / "monogram-traced.svg").read_text()
MONO_W, MONO_H = map(float, re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', _mono_svg).groups())
MONO_D = re.search(r' d="([^"]+)"', _mono_svg).group(1)


def monogram(x, y, h, fill, stroke=0.0):
    """Monograma VC com altura h, canto superior esquerdo em (x, y).

    stroke > 0 engrossa o traço (em unidades do monograma original), usado
    nas versões de favicon, onde o traço fino sumiria em 16–32 px.
    """
    s = h / MONO_H
    st = (f' stroke="{fill}" stroke-width="{stroke:.2f}" stroke-linejoin="round"'
          if stroke else "")
    return (f'<path fill="{fill}"{st} fill-rule="evenodd" '
            f'transform="translate({x:.2f} {y:.2f}) scale({s:.5f})" d="{MONO_D}"/>')


def mono_width(h):
    return h * MONO_W / MONO_H


# ---------------------------------------------------------------- textos
NAME = "VITÓRIA CAMBUÍ"
NAME_SIZE = 120.0
NAME_WGHT = 600
NAME_TRACK = 0.035
TAG_PARTS = ("LASH DESIGNER ", "&", " NAIL DESIGNER")
TAG_WGHT = 600
TAG_TRACK = 0.16
SCRIPT_TEXT = "beauty studio"

_, _hb, _ = text_path("H", SERIF, NAME_SIZE, wght=NAME_WGHT)
CAP = -_hb[1]  # altura da maiúscula


def _name(cx, baseline, color):
    d, bb, w = text_path(NAME, SERIF, NAME_SIZE, cx, baseline, wght=NAME_WGHT,
                         tracking=NAME_TRACK, anchor="middle")
    return f'<path fill="{color}" d="{d}"/>', bb


def _script(cx, top, name_width, color):
    # largura do script = 38% da largura do nome (proporção do original)
    _, bb0, w0 = text_path(SCRIPT_TEXT, SCRIPT, 100)
    size = 100 * (name_width * 0.38) / w0
    _, bb1, _ = text_path(SCRIPT_TEXT, SCRIPT, size)
    baseline = top - bb1[1]
    d, bb, _ = text_path(SCRIPT_TEXT, SCRIPT, size, cx, baseline, anchor="middle")
    return f'<path fill="{color}" d="{d}"/>', bb, baseline


def _tagline(cx, top, color, accent):
    size = NAME_SIZE * 0.235  # maiúscula da tagline ≈ 23% da do nome (como no original)
    _, hb_, _ = text_path("H", SERIF, size, wght=TAG_WGHT)
    tcap = -hb_[1]
    baseline = top + tcap
    widths = [advance(t, SERIF, size, TAG_WGHT, TAG_TRACK) for t in TAG_PARTS]
    total = sum(widths) - TAG_TRACK * size
    x = cx - total / 2
    out = []
    for text, w, col in zip(TAG_PARTS, widths, (color, accent, color)):
        d, _, _ = text_path(text, SERIF, size, x, baseline, wght=TAG_WGHT, tracking=TAG_TRACK)
        out.append(f'<path fill="{col}" d="{d}"/>')
        x += w
    return "".join(out), (cx - total / 2, top, cx + total / 2, baseline)


def _union(*bbs):
    return (min(b[0] for b in bbs), min(b[1] for b in bbs),
            max(b[2] for b in bbs), max(b[3] for b in bbs))


def _wrap(body, bb, pad=0.0):
    x0, y0, x1, y1 = bb
    x0 -= pad; y0 -= pad; x1 += pad; y1 += pad
    w, h = x1 - x0, y1 - y0
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.2f} {y0:.2f} {w:.2f} {h:.2f}" '
            f'width="{w:.0f}" height="{h:.0f}">{body}</svg>'), w, h


def _text_block(color, accent, tagline=True):
    """Nome + script (+ tagline) centrados em x=0, baseline do nome em y=0."""
    name, nbb = _name(0, 0, color)
    nw = nbb[2] - nbb[0]
    script, sbb, sbase = _script(0, 0.30 * CAP, nw, color)
    parts, bbs = [name, script], [nbb, sbb]
    if tagline:
        top = max(sbase + 0.42 * CAP, sbb[3] + 0.10 * CAP)
        tag, tbb = _tagline(0, top, color, accent)
        parts.append(tag); bbs.append(tbb)
    return "".join(parts), _union(*bbs), nbb


# ---------------------------------------------------------------- assinaturas
def lockup_monograma(color, accent=None):
    h = 1000.0
    return _wrap(monogram(0, 0, h, color), (0, 0, mono_width(h), h))


def lockup_logotipo(color, accent):
    body, bb, _ = _text_block(color, accent, tagline=True)
    return _wrap(body, bb)


def lockup_logotipo_compacto(color, accent):
    body, bb, _ = _text_block(color, accent, tagline=False)
    return _wrap(body, bb)


def lockup_principal(color, accent):
    """Monograma sobre o logotipo completo (assinatura vertical)."""
    body, bb, nbb = _text_block(color, accent, tagline=True)
    mh = 2.6 * CAP
    mw = mono_width(mh)
    my = nbb[1] - 0.42 * CAP - mh
    m = monogram(-mw / 2, my, mh, color)
    return _wrap(m + body, _union(bb, (-mw / 2, my, mw / 2, my + mh)))


def lockup_horizontal(color, accent):
    """Monograma | nome + script. Ideal para cabeçalho de site."""
    body, bb, nbb = _text_block(color, accent, tagline=False)
    top, bottom = nbb[1], bb[3]
    mh = (bottom - top) * 1.02
    mw = mono_width(mh)
    gap = 0.75 * CAP
    rule_w = max(2.0, CAP * 0.028)
    rule_x = bb[0] - gap
    mx = rule_x - gap - mw
    my = (top + bottom) / 2 - mh / 2
    m = monogram(mx, my, mh, color)
    rule = (f'<rect fill="{color}" x="{rule_x - rule_w / 2:.2f}" y="{my + mh * 0.08:.2f}" '
            f'width="{rule_w:.2f}" height="{mh * 0.84:.2f}"/>')
    return _wrap(m + rule + body, _union(bb, (mx, my, mx + mw, my + mh)))


LOCKUPS = {
    "assinatura-principal": lockup_principal,
    "assinatura-horizontal": lockup_horizontal,
    "logotipo": lockup_logotipo,
    "logotipo-compacto": lockup_logotipo_compacto,
    "monograma": lockup_monograma,
}

# cor principal, cor do "&"
COLORWAYS = {
    "principal": (INK, PINK),        # fundos claros: marfim, rosa, areia, rosé
    "negativo": (PEACH, PINK),       # fundo preto
    "preto": (INK, INK),             # monocromática
    "branco": (WHITE, WHITE),        # monocromática sobre foto/escuro
    "rosa-estudio": (PINK, PINK),    # destaque sobre marfim
    "rosa": (PEACH, PEACH),          # sobre preto ou verde
    "marfim": (IVORY, IVORY),        # sobre rosa estúdio, verde ou foto
}

# fundo, cor principal, cor do "&"
BACKGROUNDS = {
    "preto-sobre-rosa": (PEACH, INK, PINK),
    "rosa-sobre-preto": (INK, PEACH, PINK),
    "preto-sobre-marfim": (IVORY, INK, PINK),
    "preto-sobre-areia": (SAND, INK, PINK),
    "preto-sobre-rose": (ROSE, INK, PINK),
    "marfim-sobre-rosa-estudio": (PINK, IVORY, IVORY),
    "rosa-sobre-verde": (GREEN, PEACH, PEACH),
}


def on_background(lockup_fn, bg, color, accent, canvas_w, canvas_h, fill_ratio):
    """Assinatura centralizada num fundo de cor sólida."""
    svg, w, h = lockup_fn(color, accent)
    inner = re.search(r"<svg[^>]*>(.*)</svg>", svg, re.S).group(1)
    vb = list(map(float, re.search(r'viewBox="([^"]+)"', svg).group(1).split()))
    s = min(canvas_w * fill_ratio / w, canvas_h * fill_ratio / h)
    tx = canvas_w / 2 - (vb[0] + w / 2) * s
    ty = canvas_h / 2 - (vb[1] + h / 2) * s
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {canvas_w} {canvas_h}" '
            f'width="{canvas_w}" height="{canvas_h}"><rect width="100%" height="100%" fill="{bg}"/>'
            f'<g transform="translate({tx:.2f} {ty:.2f}) scale({s:.5f})">{inner}</g></svg>')
