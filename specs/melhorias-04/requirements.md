# Spec melhorias-04: rodada de ajustes de 2026-12-20 (noite)

Pedido do Matheus, em cima do PR #8 (fotos por serviço). Merge só com o ok dele.

## Requisitos

- R1. **Fotos de sobrancelha de cabeça para baixo.** As duas fotos tiradas com a cliente deitada saem do site (dados, script e arquivos). A galeria fica com 19 fotos + o vídeo, e só a parede ocupa duas colunas, sem buracos em 4, 3 e 2 colunas.
- R2. **Textos 1px maiores no tablet e desktop.** A partir de 768px, `text-xs` a `text-xl`, o corpo do texto, a etiqueta (eyebrow), os botões e os tamanhos fixos pequenos (0,7 a 1,0625rem) ganham 1px. Títulos (`text-2xl` para cima e os títulos em serifa) não mudam. Celular igual.
- R3. **Rodapé.** Botão com o logo do WhatsApp e a palavra "WhatsApp" (o nome acessível continua "Agendar pelo WhatsApp"). Em Contato, só o número (a palavra WhatsApp fica só para leitor de tela). Links dourados ficam dourados no hover, só com sublinhado.
- R4. **Faixa Agendamento.** O fundo rosa continua; no lugar da foto da Vitória, uma grade com até 12 fotos dos atendimentos (sem fotos do estúdio), esmaecida (25%, multiply, tons de cinza), 3 colunas no celular, 4 no tablet e 6 no desktop.
- R5. **Capa do vídeo.** Quadro em 21,4 s, o mais nítido da cena da maca e da parede de esmaltes (medido pela nitidez das bordas entre 17 e 25 s), tirado do vídeo original e salvo com qualidade 88. Arquivo renomeado para `tour-estudio-capa.webp`. O vídeo original tem 478×850 px, então a capa não passa dessa resolução.
- R6. **Cartão fidelidade.** No tablet e desktop, a foto ocupa 40% da largura (antes 50%) e o texto fica com o resto. `sizes` acompanha (40vw) para o navegador escolher a versão certa.
- R7. **Faixa de serviços da home.** Fundo ink; palavras em destaque no rosa-claro (peach); as outras em cinza.
- R8. **Sobre, tour.** O recorte do canto ficava com um fio escuro na curva (o anti-aliasing do canto arredondado do vídeo aparecia por baixo do recorte). O recorte agora fica fora da área com overflow-hidden.
- R9. **Contato.** Só o bloco do formulário e dos cards ganha fundo ink; formulário e cards continuam brancos, com o recorte na cor do fundo e o botão de seta claro para não sumir no escuro. O topo da página não muda.
- R10. **Depoimentos de exemplo.** Três cards no layout de referência (nome, serviço, ícone @ no canto, citação, estrelas e data; o do meio com foto e play), marcados na tela como "Exemplo de layout · depoimentos fictícios". Vêm de `src/_data/depoimentosExemplo.js`, que fica vazio quando o Netlify faz o build de produção (`CONTEXT=production`). Nunca vão para o site no ar nem para o JSON-LD.
- R11. **Microsoft Clarity.** O ID vem da variável `MICROSOFT_CLARITY_PROJECT_ID` (o nome antigo `CLARITY_ID` continua aceito), nunca fixo no código. Carrega só depois do aceite de cookies, como já fazia.

## Observação sobre qualidade de imagem

As fotos originais do estúdio e dos atendimentos têm de 720 a 1280 px de largura (vieram pelo WhatsApp). O site já serve a maior versão disponível para cada tamanho de tela; para mais nitidez em telas grandes, é preciso mandar os arquivos originais da câmera.
