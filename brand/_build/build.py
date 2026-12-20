"""Gera todo o kit de marca Vitória Cambuí a partir dos vetores.

    python build.py            (de dentro de brand/_build, com o venv ativo)

Requer: rsvg-convert, ImageMagick 7 (magick), Python com
uharfbuzz, fonttools (e para retraçar o monograma: opencv, potracer).
"""
import json
import re
import shutil
import subprocess
from pathlib import Path

from lockups import (BACKGROUNDS, COLORWAYS, INK, IVORY, LOCKUPS,
                     MONO_D, MONO_H, MONO_W, PEACH, PINK, WHITE, monogram,
                     mono_width, on_background)

ROOT = Path(__file__).resolve().parent.parent
LOGOS = ROOT / "logos"
APPS = ROOT / "app-icons"
WEB = ROOT / "web"
SOCIAL = ROOT / "redes-sociais"

LOGO_WIDTHS = (512, 1024, 2048)
FAVICON_STROKE = 14  # engrossa o traço fino do V nos tamanhos minúsculos


# ------------------------------------------------------------------ utilidades
def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)


def svg2png(svg_path, png_path, width=None, height=None, opaque_bg=None):
    png_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["rsvg-convert", str(svg_path), "-o", str(png_path)]
    if width:
        cmd += ["-w", str(width)]
    if height:
        cmd += ["-h", str(height)]
    if opaque_bg:
        cmd += ["-b", opaque_bg]
    subprocess.run(cmd, check=True)
    if opaque_bg:  # sem canal alfa (exigência App Store / apple-touch-icon)
        subprocess.run(["magick", str(png_path), "-alpha", "off", f"PNG24:{png_path}"], check=True)


def svg2pdf(svg_path, pdf_path):
    pdf_path.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["rsvg-convert", "-f", "pdf", str(svg_path), "-o", str(pdf_path)], check=True)


def png2webp(png_path, webp_path, lossless=True, quality=86):
    webp_path.parent.mkdir(parents=True, exist_ok=True)
    opts = (["-define", "webp:lossless=true", "-quality", "100"] if lossless
            else ["-quality", str(quality)])
    subprocess.run(["magick", str(png_path), *opts, "-define", "webp:method=6", str(webp_path)],
                   check=True)


def render(svg_text, png_path, size, opaque_bg=None):
    tmp = png_path.with_suffix(".tmp.svg")
    write(tmp, svg_text)
    svg2png(tmp, png_path, width=size, height=size, opaque_bg=opaque_bg)
    tmp.unlink()


def inner(svg):
    return re.search(r"<svg[^>]*>(.*)</svg>", svg, re.S).group(1)


# ------------------------------------------------------------------ ícone
def icon_svg(size, fg, bg=None, glyph=0.56, shape="square", stroke=0.0):
    """Monograma centralizado num quadrado de `size` px.

    glyph  altura do monograma em fração do lado
    shape  square | rounded | circle   (fundo; ignorado se bg=None)
    """
    h = size * glyph
    w = mono_width(h)
    x, y = (size - w) / 2, (size - h) / 2
    back = ""
    if bg:
        if shape == "circle":
            back = f'<circle cx="{size/2}" cy="{size/2}" r="{size/2}" fill="{bg}"/>'
        elif shape == "rounded":
            r = size * 0.225
            back = f'<rect width="{size}" height="{size}" rx="{r:.2f}" fill="{bg}"/>'
        else:
            back = f'<rect width="{size}" height="{size}" fill="{bg}"/>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" '
            f'width="{size}" height="{size}">{back}{monogram(x, y, h, fg, stroke)}</svg>')


def vector_drawable(viewport, glyph, color, name):
    """VectorDrawable Android com o monograma (escala perfeita em qualquer dpi)."""
    h = viewport * glyph
    s = h / MONO_H
    tx = (viewport - MONO_W * s) / 2
    ty = (viewport - h) / 2
    path_data = MONO_D.replace("M", " M").strip()
    return f'''<?xml version="1.0" encoding="utf-8"?>
<!-- {name}: gerado por brand/_build/build.py -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="{viewport}dp"
    android:height="{viewport}dp"
    android:viewportWidth="{viewport}"
    android:viewportHeight="{viewport}">
    <group
        android:scaleX="{s:.6f}"
        android:scaleY="{s:.6f}"
        android:translateX="{tx:.4f}"
        android:translateY="{ty:.4f}">
        <path
            android:fillColor="{color}"
            android:fillType="evenOdd"
            android:pathData="{path_data}"/>
    </group>
</vector>
'''


# ------------------------------------------------------------------ logos
BG_CANVAS = {
    "assinatura-principal": (2048, 2048, 0.70),
    "assinatura-horizontal": (2400, 1200, 0.78),
    "logotipo": (2400, 1200, 0.78),
    "logotipo-compacto": (2400, 1200, 0.72),
    "monograma": (2048, 2048, 0.50),
}


def build_logos():
    for lname, fn in LOGOS_ORDER:
        base = LOGOS / lname
        for cname, (color, accent) in COLORWAYS.items():
            svg, _, _ = fn(color, accent)
            stem = f"{lname}-{cname}"
            svg_path = base / "svg" / f"{stem}.svg"
            write(svg_path, svg)
            svg2pdf(svg_path, base / "pdf" / f"{stem}.pdf")
            for w in LOGO_WIDTHS:
                png = base / "png" / f"{stem}-{w}px.png"
                svg2png(svg_path, png, width=w)
                png2webp(png, base / "webp" / f"{stem}-{w}px.webp")
        cw, ch, ratio = BG_CANVAS[lname]
        for bname, (bg, color, accent) in BACKGROUNDS.items():
            stem = f"{lname}-{bname}"
            svg_path = base / "com-fundo" / f"{stem}.svg"
            write(svg_path, on_background(fn, bg, color, accent, cw, ch, ratio))
            png = base / "com-fundo" / f"{stem}.png"
            svg2png(svg_path, png)
            png2webp(png, base / "com-fundo" / f"{stem}.webp", lossless=False, quality=92)


LOGOS_ORDER = list(LOCKUPS.items())


# ------------------------------------------------------------------ iOS
IOS_LEGACY = [
    # (idiom, pontos, escala)
    ("iphone", "20x20", 2), ("iphone", "20x20", 3),
    ("iphone", "29x29", 2), ("iphone", "29x29", 3),
    ("iphone", "40x40", 2), ("iphone", "40x40", 3),
    ("iphone", "60x60", 2), ("iphone", "60x60", 3),
    ("ipad", "20x20", 1), ("ipad", "20x20", 2),
    ("ipad", "29x29", 1), ("ipad", "29x29", 2),
    ("ipad", "40x40", 1), ("ipad", "40x40", 2),
    ("ipad", "76x76", 1), ("ipad", "76x76", 2),
    ("ipad", "83.5x83.5", 2),
    ("ios-marketing", "1024x1024", 1),
]


def build_ios():
    ios = APPS / "ios"
    # Xcode 14+: tamanho único 1024 + variantes iOS 18 (escuro e tingido)
    modern = ios / "AppIcon.appiconset"
    render(icon_svg(1024, INK, PEACH), modern / "AppIcon-1024.png", 1024, opaque_bg=PEACH)
    render(icon_svg(1024, PEACH), modern / "AppIcon-1024-dark.png", 1024)
    render(icon_svg(1024, WHITE, "#000000"), modern / "AppIcon-1024-tinted.png", 1024,
           opaque_bg="#000000")
    subprocess.run(["magick", str(modern / "AppIcon-1024-tinted.png"), "-colorspace", "Gray",
                    str(modern / "AppIcon-1024-tinted.png")], check=True)
    write(modern / "Contents.json", json.dumps({
        "images": [
            {"filename": "AppIcon-1024.png", "idiom": "universal", "platform": "ios",
             "size": "1024x1024"},
            {"appearances": [{"appearance": "luminosity", "value": "dark"}],
             "filename": "AppIcon-1024-dark.png", "idiom": "universal", "platform": "ios",
             "size": "1024x1024"},
            {"appearances": [{"appearance": "luminosity", "value": "tinted"}],
             "filename": "AppIcon-1024-tinted.png", "idiom": "universal", "platform": "ios",
             "size": "1024x1024"},
        ],
        "info": {"author": "xcode", "version": 1},
    }, indent=2) + "\n")

    # Conjunto completo por tamanho (projetos antigos / frameworks que exigem)
    legacy = ios / "AppIcon-todos-os-tamanhos.appiconset"
    images = []
    for idiom, pts, scale in IOS_LEGACY:
        px = round(float(pts.split("x")[0]) * scale)
        fname = f"Icon-{pts.split('x')[0]}@{scale}x.png" if idiom != "ios-marketing" \
            else "Icon-1024.png"
        out = legacy / fname
        if not out.exists():
            render(icon_svg(1024, INK, PEACH), out, px, opaque_bg=PEACH)
        images.append({"filename": fname, "idiom": idiom, "scale": f"{scale}x", "size": pts})
    write(legacy / "Contents.json",
          json.dumps({"images": images, "info": {"author": "xcode", "version": 1}}, indent=2) + "\n")

    # Camadas para o Icon Composer (iOS 26 / Liquid Glass)
    comp = ios / "icon-composer-camadas"
    write(comp / "01-monograma.svg", icon_svg(1024, INK, glyph=0.56))
    write(comp / "01-monograma-escuro.svg", icon_svg(1024, PEACH, glyph=0.56))
    write(comp / "LEIA-ME.txt",
          "Icon Composer (Xcode 26): crie um novo ícone, defina o fundo como cor sólida "
          f"{PEACH} (modo claro) e {INK} (modo escuro) e arraste 01-monograma.svg como camada.\n"
          "Ative o efeito Liquid Glass na camada se quiser o brilho do sistema.\n")


# ------------------------------------------------------------------ Android
ANDROID_DPI = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
ADAPTIVE_GLYPH = 0.44  # cabe no círculo seguro de 66dp dentro dos 108dp


def build_android():
    res = APPS / "android" / "res"
    for dpi, k in ANDROID_DPI.items():
        mip = res / f"mipmap-{dpi}"
        n48, n108 = round(48 * k), round(108 * k)
        render(icon_svg(n48, INK, PEACH, 0.52, "rounded"), mip / "ic_launcher.png", n48)
        render(icon_svg(n48, INK, PEACH, 0.50, "circle"), mip / "ic_launcher_round.png", n48)
        render(icon_svg(n108, INK, glyph=ADAPTIVE_GLYPH), mip / "ic_launcher_foreground.png", n108)
        render(icon_svg(n108, WHITE, glyph=ADAPTIVE_GLYPH), mip / "ic_launcher_monochrome.png", n108)
        # ícone de notificação: silhueta branca, 24dp
        n24 = round(24 * k)
        render(icon_svg(n24, WHITE, glyph=0.90, stroke=FAVICON_STROKE * 0.8),
               res / f"drawable-{dpi}" / "ic_stat_notification.png", n24)

    adaptive = '''<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
    <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>
</adaptive-icon>
'''
    write(res / "mipmap-anydpi-v26" / "ic_launcher.xml", adaptive)
    write(res / "mipmap-anydpi-v26" / "ic_launcher_round.xml", adaptive)
    write(res / "values" / "ic_launcher_background.xml", f'''<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">{PEACH}</color>
    <color name="splash_background">{PEACH}</color>
</resources>
''')
    # versões vetoriais (opcionais) — nítidas em qualquer densidade
    write(res / "drawable" / "ic_launcher_foreground_vector.xml",
          vector_drawable(108, ADAPTIVE_GLYPH, INK, "foreground"))
    write(res / "drawable" / "ic_launcher_monochrome_vector.xml",
          vector_drawable(108, ADAPTIVE_GLYPH, WHITE, "monochrome"))
    write(res / "drawable" / "ic_splash_logo.xml",
          vector_drawable(288, 0.40, INK, "Android 12+ splash: windowSplashScreenAnimatedIcon"))

    play = APPS / "android" / "google-play"
    render(icon_svg(512, INK, PEACH), play / "icone-512.png", 512, opaque_bg=PEACH)
    fg = play / "feature-graphic-1024x500.svg"
    write(fg, on_background(LOCKUPS["assinatura-horizontal"], PEACH, INK, PINK, 1024, 500, 0.72))
    svg2png(fg, play / "feature-graphic-1024x500.png", opaque_bg=PEACH)
    fg.unlink()


def build_expo():
    expo = APPS / "expo"
    render(icon_svg(1024, INK, PEACH), expo / "icon.png", 1024, opaque_bg=PEACH)
    render(icon_svg(1024, INK, glyph=ADAPTIVE_GLYPH), expo / "adaptive-icon.png", 1024)
    render(icon_svg(1024, WHITE, glyph=ADAPTIVE_GLYPH), expo / "adaptive-icon-monochrome.png", 1024)
    render(icon_svg(1024, INK, glyph=0.50), expo / "splash-icon.png", 1024)
    render(icon_svg(1024, PEACH, glyph=0.50), expo / "splash-icon-dark.png", 1024)
    render(icon_svg(48, INK, PEACH, 0.72, "rounded", FAVICON_STROKE), expo / "favicon.png", 48)
    write(expo / "app.json.exemplo", json.dumps({"expo": {
        "icon": "./assets/images/icon.png",
        "ios": {"icon": {"light": "./assets/images/icon.png",
                         "dark": "./assets/images/icon.png"}},
        "android": {"adaptiveIcon": {
            "foregroundImage": "./assets/images/adaptive-icon.png",
            "monochromeImage": "./assets/images/adaptive-icon-monochrome.png",
            "backgroundColor": PEACH}},
        "web": {"favicon": "./assets/images/favicon.png"},
        "plugins": [["expo-splash-screen", {
            "image": "./assets/images/splash-icon.png", "imageWidth": 200,
            "resizeMode": "contain", "backgroundColor": PEACH,
            "dark": {"image": "./assets/images/splash-icon-dark.png", "backgroundColor": INK}}]],
    }}, indent=2, ensure_ascii=False) + "\n")


# ------------------------------------------------------------------ Web
def build_web():
    # favicon.svg: o navegador escala, então usa traço engrossado moderado
    write(WEB / "favicon.svg", icon_svg(64, INK, PEACH, 0.72, "rounded", FAVICON_STROKE * 0.75))
    for n in (16, 32, 48):
        render(icon_svg(n, INK, PEACH, 0.74, "rounded", FAVICON_STROKE), WEB / f"favicon-{n}x{n}.png", n)
    subprocess.run(["magick", *[str(WEB / f"favicon-{n}x{n}.png") for n in (16, 32, 48)],
                    str(WEB / "favicon.ico")], check=True)
    render(icon_svg(180, INK, PEACH), WEB / "apple-touch-icon.png", 180, opaque_bg=PEACH)
    for n in (192, 512):
        render(icon_svg(n, INK, PEACH, 0.56, "rounded"), WEB / f"icon-{n}.png", n)
        render(icon_svg(n, INK, PEACH, ADAPTIVE_GLYPH), WEB / f"icon-maskable-{n}.png", n,
               opaque_bg=PEACH)
    write(WEB / "site.webmanifest", json.dumps({
        "name": "Vitória Cambuí · beauty studio",
        "short_name": "Vitória Cambuí",
        "lang": "pt-BR",
        "start_url": "/",
        "display": "standalone",
        "background_color": IVORY,
        "theme_color": IVORY,
        "icons": [
            {"src": "/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
            {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
            {"src": "/icon-maskable-192.png", "sizes": "192x192", "type": "image/png",
             "purpose": "maskable"},
            {"src": "/icon-maskable-512.png", "sizes": "512x512", "type": "image/png",
             "purpose": "maskable"},
        ],
    }, indent=2, ensure_ascii=False) + "\n")

    # imagem de compartilhamento (WhatsApp, Instagram, Facebook…)
    og = WEB / "og-image.svg"
    write(og, on_background(LOCKUPS["assinatura-principal"], PEACH, INK, PINK, 1200, 630, 0.74))
    svg2png(og, WEB / "og-image.png", opaque_bg=PEACH)
    subprocess.run(["magick", str(WEB / "og-image.png"), "-quality", "90",
                    str(WEB / "og-image.jpg")], check=True)
    png2webp(WEB / "og-image.png", WEB / "og-image.webp", lossless=False, quality=90)
    (WEB / "og-image.png").unlink()
    og.unlink()

    # logos prontos para o site (SVG + WebP @1x/@2x/@3x)
    img = WEB / "img"
    site_logos = [
        ("assinatura-horizontal", "principal", "height", 56),
        ("assinatura-horizontal", "negativo", "height", 56),
        ("logotipo-compacto", "principal", "height", 64),
        ("logotipo-compacto", "negativo", "height", 64),
        ("logotipo-compacto", "marfim", "height", 64),
        ("assinatura-principal", "principal", "width", 320),
        ("assinatura-principal", "negativo", "width", 320),
        ("monograma", "principal", "height", 64),
        ("monograma", "negativo", "height", 64),
        ("monograma", "marfim", "height", 64),
    ]
    for lname, cname, dim, base in site_logos:
        color, accent = COLORWAYS[cname]
        svg, _, _ = LOCKUPS[lname](color, accent)
        stem = f"{lname}-{cname}"
        svg_path = img / f"{stem}.svg"
        write(svg_path, svg)
        for mult in (1, 2, 3):
            px = base * mult
            png = img / f"{stem}@{mult}x.png"
            svg2png(svg_path, png, **{dim: px})
            png2webp(png, img / f"{stem}@{mult}x.webp")
            png.unlink()

    _, hw, hh = LOCKUPS["assinatura-horizontal"](INK, PINK)
    header_w = round(56 * hw / hh)
    write(WEB / "head-snippet.html", f'''<!-- Ícones e compartilhamento: copie os arquivos de brand/web/ para a raiz do site -->
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="{IVORY}">

<!-- Open Graph (WhatsApp, Instagram, Facebook) — troque o domínio -->
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Vitória Cambuí · beauty studio">
<meta property="og:title" content="Vitória Cambuí · beauty studio — Unhas, cílios e sobrancelhas">
<meta property="og:description" content="Estúdio de beleza em Guarulhos, SP. Manicure, cílios e sobrancelhas com hora marcada.">
<meta property="og:image" content="https://SEU-DOMINIO.com.br/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Logo Vitória Cambuí beauty studio">
<meta name="twitter:card" content="summary_large_image">

<!-- Logo no cabeçalho (SVG é o ideal: nítido e leve). Fallback WebP: -->
<a href="#top" class="brand" aria-label="Vitória Cambuí beauty studio">
  <img src="/img/assinatura-horizontal-principal.svg" width="{header_w}" height="56"
       alt="Vitória Cambuí beauty studio">
</a>

<!-- Exemplo com WebP em alta densidade -->
<img src="/img/assinatura-horizontal-principal@1x.webp"
     srcset="/img/assinatura-horizontal-principal@2x.webp 2x,
             /img/assinatura-horizontal-principal@3x.webp 3x"
     width="{header_w}" height="56" alt="Vitória Cambuí beauty studio">

<!-- Rodapé (fundo preto): use a versão negativo -->
<img src="/img/logotipo-compacto-negativo.svg" height="64" alt="Vitória Cambuí beauty studio">
''')


def build_social():
    render(icon_svg(1080, INK, PEACH, 0.46), SOCIAL / "avatar-1080-rosa.png", 1080, opaque_bg=PEACH)
    render(icon_svg(1080, PEACH, INK, 0.46), SOCIAL / "avatar-1080-preto.png", 1080, opaque_bg=INK)
    for f in SOCIAL.glob("avatar-*.png"):
        subprocess.run(["magick", str(f), "-quality", "92", str(f.with_suffix(".jpg"))], check=True)


if __name__ == "__main__":
    for d in (LOGOS, APPS, WEB, SOCIAL):
        if d.exists():
            shutil.rmtree(d)
    build_logos(); print("logos ok")
    build_ios(); print("ios ok")
    build_android(); print("android ok")
    build_expo(); print("expo ok")
    build_web(); print("web ok")
    build_social(); print("redes sociais ok")
