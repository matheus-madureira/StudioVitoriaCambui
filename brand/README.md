# Kit de marca · Vitória Cambuí beauty studio

Abra **`guia-da-marca.html`** no navegador para ver tudo: paleta, versões do logo, regras de uso e ícones.

Os logos foram reconstruídos em vetor a partir das imagens em `../logos-icons/`. O monograma VC foi vetorizado, e o nome foi recomposto com fontes reais e convertido em contorno. As fotos de `../assets-studio/` não foram alteradas.

## Paleta

| Cor | HEX | Uso |
|---|---|---|
| Rosa (principal) | `#F3CCBE` | cor da marca, fundos, ícone do app |
| Preto | `#241F21` | logo, textos, rodapé |
| Rosa estúdio | `#C93C7C` | destaques, botões, “&” do logo |
| Marfim | `#FBF7F1` | fundo do site |
| Areia | `#EFE4DA` | fundo alternativo |
| Rosé | `#F4DCE6` | fundos suaves e cartões |
| Verde jardim | `#2F4234` | cor de apoio |
| Ouro | `#C3A063` | somente links, por enquanto |
| Cinza escuro | `#9C9B98` | textos secundários |

## Estrutura

```
logos/<assinatura>/
  svg/        vetor: site, editores (Figma, Canva, Illustrator)
  pdf/        vetor: gráfica (cartão, fachada, adesivo)
  png/        transparente, 512 / 1024 / 2048 px de largura
  webp/       transparente (sem perdas), 512 / 1024 / 2048 px
  com-fundo/  logo aplicado sobre as cores da paleta (svg, png, webp)
```

Assinaturas: `assinatura-principal` (vertical), `assinatura-horizontal`, `logotipo`, `logotipo-compacto`, `monograma`.

Cores de cada uma: `principal` (fundos claros), `negativo` (fundo preto), `preto`, `branco`, `rosa-estudio`, `rosa`, `marfim`.

```
app-icons/
  ios/AppIcon.appiconset/                  Xcode 14+: 1024 + versões escura e tingida (iOS 18)
  ios/AppIcon-todos-os-tamanhos.appiconset/ todos os tamanhos (20 a 1024 px) para projetos antigos
  ios/icon-composer-camadas/                camadas SVG para o Icon Composer (iOS 26)
  android/res/                              copiar para app/src/main/res
    mipmap-*/ic_launcher(_round).png        ícones legados 48dp (mdpi a xxxhdpi)
    mipmap-*/ic_launcher_foreground.png     camada do ícone adaptativo (108dp)
    mipmap-*/ic_launcher_monochrome.png     ícone temático (Android 13+)
    mipmap-anydpi-v26/ic_launcher*.xml      ícone adaptativo
    drawable-*/ic_stat_notification.png     ícone de notificação (silhueta branca)
    drawable/*_vector.xml, ic_splash_logo.xml  versões vetoriais (opcionais)
    values/ic_launcher_background.xml       cor de fundo #F3CCBE
  android/google-play/                      ícone 512 e feature graphic 1024x500
  expo/                                     icon, adaptive-icon, monochrome, splash e app.json.exemplo

web/                         copie para a raiz do site
  favicon.ico (16/32/48), favicon.svg, favicon-*.png
  apple-touch-icon.png (180), icon-192/512, icon-maskable-192/512
  site.webmanifest
  og-image.jpg / .webp (1200x630, prévia de link)
  img/                       logos do site em SVG + WebP @1x/@2x/@3x
  head-snippet.html          tags prontas para colar no <head>

redes-sociais/               avatar 1080x1080 (rosa e preto) para Instagram/WhatsApp
```

## Regerar

Para mudar uma cor, a proporção ou um texto, edite `_build/lockups.py` e rode:

```bash
cd brand/_build
python -m venv .venv && .venv/bin/pip install uharfbuzz fonttools pillow numpy opencv-python-headless potracer
.venv/bin/python build.py
```

Requer `rsvg-convert` (librsvg) e `magick` (ImageMagick 7). As fontes e as licenças OFL estão em `_build/fonts/`.
