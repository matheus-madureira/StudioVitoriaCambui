# Site do Vitória Cambuí — especificação v1

## Objetivo

Transformar visitas de busca local em agendamentos para manicure, cílios e sobrancelhas. O WhatsApp é o caminho principal de agendamento; o e-mail facilita parcerias e contato profissional. A experiência deve ser mobile-first e completa em tablet e desktop.

## Público e intenção

- Pessoas em Guarulhos, especialmente Invernada e bairros atendidos, buscando serviços de manicure, extensão de cílios ou design de sobrancelhas.
- Visitantes vindos da Busca Google, Google Maps, redes sociais e indicação.
- Parceiros comerciais que precisam encontrar um canal de e-mail claro.

## Conteúdo e conversão

- Explicar rapidamente quem atende, quais serviços são oferecidos e onde fica o estúdio.
- Manter um CTA de WhatsApp fácil de encontrar no celular e oferecer links com mensagem inicial contextualizada por serviço.
- Disponibilizar um caminho de e-mail confiável para parcerias e contato profissional: endereço `mailto:` acessível e/ou formulário Netlify com notificações habilitadas e direcionadas ao endereço confirmado pelo estúdio.
- Mostrar endereço completo, telefone, horário confirmado e botão de rota no Google Maps.
- Usar fotos reais do estúdio, da profissional e dos serviços. Texto alternativo deve descrever a foto sem repetir palavras-chave.
- Não publicar preços, avaliações, horários, promoções, garantias de resultado ou alegações sobre esterilização sem confirmação do estúdio.

## SEO local e descoberta

- Cada página deve ter título, descrição, URL canônica, um H1 descritivo e links internos próprios.
- A página inicial apresenta “Vitória Cambuí”, serviços de beleza, Guarulhos e o bairro confirmado em texto natural.
- Criar páginas específicas para unhas, cílios e sobrancelhas com conteúdo útil e CTA próprio.
- Manter dados estruturados coerentes com o conteúdo visível: `BeautySalon`/`NailSalon`, endereço postal, telefone, mapa, horário e serviços. Não inserir horário ou coordenada aproximada como dado oficial.
- Publicar sitemap XML, `robots.txt`, favicon, imagem social e metadados Open Graph; URLs do sitemap devem ser canônicas e retornar conteúdo real.
- O site deve permitir verificação no Google Search Console e apontar para o Perfil da Empresa correto quando a URL oficial for fornecida.

## Direção visual

### Identidade que deve permanecer

Referência: `brand/README.md` e `brand/guia-da-marca.html`.

- Marfim `#FBF7F1` como fundo principal; areia `#EFE4DA` e rosé `#F4DCE6` como fundos secundários.
- Rosa principal `#F3CCBE`; rosa estúdio `#C93C7C` para ações e destaques; preto `#241F21` para texto e marca; verde jardim `#2F4234` como apoio.
- Usar Instrument Serif nos títulos e General Sans nos textos de interface, conforme os arquivos locais. Preservar o logo oficial e sua versão correta para cada fundo.
- Ouro `#C3A063` deve ficar restrito a links conforme o guia. Verificar contraste em texto pequeno antes de usar qualquer cor de marca em texto funcional.

### O que aproveitar das referências

As imagens em `templates-sites-inspirations/` são referências de composição, não de identidade ou conteúdo. A captura `078a97814356b6d5f322a63ea48710e5.webp` mostra uma apresentação editorial de nail studio com foto ampla e bastante respiro. As capturas `6b359e748654a484171cf950a3abfda3.webp`, `7cc6234c6dbe3fd1d37898c8e89965ee.webp` e `fdd7e158ca0a47dc19a9a02f2bc7869b.webp` ajudam com composição editorial, imagens em destaque e hierarquia de catálogo.

Adaptar essas ideias para conversão de serviços: hero com foto real, proposta de valor e CTA visíveis; cartões de serviço claros; prova visual do estúdio; localização e contato. Não reproduzir textos, joias, preços, cores, fontes ou elementos de e-commerce das referências.

## Requisitos responsivos e acessibilidade

- Projetar primeiro para 360–430 px de largura. CTA, navegação, textos e fotos devem caber sem rolagem horizontal ou elementos sobrepostos.
- Em tablet, reorganizar blocos para aproveitar colunas e manter leitura natural; em desktop, limitar largura de texto e evitar esticar imagens e linhas de leitura.
- Alvos de toque confortáveis, foco visível, navegação por teclado, contraste legível, hierarquia de títulos sem saltos e formulário com rótulos associados.
- Respeitar `prefers-reduced-motion`; movimento não pode esconder conteúdo nem bloquear interação.
- O CTA fixo no mobile deve respeitar a área segura do aparelho e não cobrir links, campos ou conteúdo do rodapé.

## Critérios de aceite

1. Um visitante de celular consegue identificar o estúdio, os três grupos de serviço, a localização e o CTA principal sem abrir o menu.
2. Cada serviço possui conteúdo exclusivo e abre uma conversa de WhatsApp que identifica o serviço escolhido.
3. O contato profissional por e-mail funciona sem depender de JavaScript: endereço `mailto:` acessível ou formulário detectado pelo Netlify e notificado para o endereço confirmado pelo estúdio.
4. Endereço, telefone, mapa e horários visíveis são idênticos aos dados estruturados e aos dados aprovados pela proprietária.
5. Nenhuma informação de horário, coordenada, avaliação, preço ou promessa sem confirmação aparece no site ou no schema.
6. A identidade visual usa os arquivos e tokens oficiais da marca; as referências inspiram composição, mantendo fotos e conteúdo do estúdio.
7. Páginas principais e de serviço têm metadados únicos, canônicos válidos, schema válido e links para navegação/contato.
8. Nenhuma das larguras de QA causa overflow horizontal, CTA encoberto, navegação sem saída ou texto ilegível.
9. O build gera as páginas, assets, sitemap e `robots.txt` sem links quebrados nem referências a arquivos removidos.

## Dados pendentes de aprovação da proprietária

- Horários atuais de atendimento por dia.
- Pino exato do Perfil da Empresa do Google e URL pública oficial do perfil.
- Link público correto de Instagram e eventual URL de avaliações.
- Confirmação das áreas/bairros atendidos e da oferta do cartão fidelidade.
- Confirmação das alegações sobre esterilização, atendimento individual e cuidados dos procedimentos.
- Confirmação de quais serviços e descrições estão disponíveis hoje.

Até a confirmação, manter dados duvidosos fora do conteúdo público e do JSON-LD. A referência atual no código, `src/_data/site.js`, sinaliza horários vindos de um HTML de exemplo e coordenadas a ajustar pelo pino do Google.
