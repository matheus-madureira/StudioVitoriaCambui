"""Converte texto em contornos SVG (texto vetorizado), com shaping HarfBuzz.

Assim os SVGs dos logos não dependem de fontes instaladas no computador
de quem abre o arquivo — padrão da indústria para arquivos de marca.
"""
from functools import lru_cache

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


@lru_cache(maxsize=None)
def _load(path, wght):
    font = TTFont(path)
    axes = {}
    if "fvar" in font:
        for axis in font["fvar"].axes:
            if axis.axisTag == "wght" and wght is not None:
                axes["wght"] = max(axis.minValue, min(axis.maxValue, wght))
            elif axis.axisTag == "opsz":
                axes["opsz"] = axis.maxValue
            else:
                axes[axis.axisTag] = axis.defaultValue
        font = instantiateVariableFont(font, axes)
    blob = hb.Blob.from_file_path(path)
    face = hb.Face(blob)
    hbfont = hb.Font(face)
    if axes:
        hbfont.set_variations(axes)
    return font, hbfont


def text_path(text, font_path, size, x=0.0, y=0.0, wght=None, tracking=0.0,
              features=None, anchor="start"):
    """Retorna (d, bbox, largura) do texto como path SVG.

    size     tamanho em unidades do SVG (equivalente ao font-size)
    tracking espaçamento extra entre letras em em (0.14 = 140/1000)
    anchor   start | middle | end, relativo a x
    bbox     (xmin, ymin, xmax, ymax) em coordenadas SVG
    """
    font, hbfont = _load(font_path, wght)
    upem = font["head"].unitsPerEm
    scale = size / upem

    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(hbfont, buf, features or {"kern": True, "liga": True, "calt": True})

    glyph_order = font.getGlyphOrder()
    gs = font.getGlyphSet()
    track = tracking * upem

    placed = []
    pen_x = 0.0
    n = len(buf.glyph_infos)
    for i, (info, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
        name = glyph_order[info.codepoint]
        placed.append((name, pen_x + pos.x_offset, pos.y_offset))
        pen_x += pos.x_advance + (track if i < n - 1 else 0)
    total = pen_x

    if anchor == "middle":
        x -= total * scale / 2
    elif anchor == "end":
        x -= total * scale

    svg_pen = SVGPathPen(gs)
    bounds = BoundsPen(gs)
    for name, gx, gy in placed:
        # fonte: y para cima; SVG: y para baixo
        t = (scale, 0, 0, -scale, x + gx * scale, y - gy * scale)
        gs[name].draw(TransformPen(svg_pen, t))
        gs[name].draw(TransformPen(bounds, t))

    return svg_pen.getCommands(), bounds.bounds, total * scale


def advance(text, font_path, size, wght=None, tracking=0.0):
    """Largura de avanço do texto, incluindo o tracking após o último glifo."""
    _, _, w = text_path(text, font_path, size, wght=wght, tracking=tracking)
    return w + tracking * size
