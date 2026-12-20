# Melhorias 01: tarefas e QA

## Tarefas

- [x] T1. Tirar o cartão "Ligar" da página Contato (R1, critério 1).
- [x] T2. Encurtar a mensagem do WhatsApp em `site.js` e no `/agendar` (R2, critério 2).
- [x] T3. Localização com transporte público e carro, Google Maps em nova aba e estado na URL (R3 a R5, critérios 3 a 5).
- [x] T4. Rodapé em 1024 a 1366 px e `.eyebrow` em General Sans (R6, critério 6).
- [x] T5. Capa do vídeo em 4 s e cache da capa (R7, critério 7).
- [x] T6. Reordenar a galeria (R8, critério 8).
- [x] T7. Botões no padrão de medidas do QuintoAndar e `.btn-lg` (R9, critério 9).
- [x] T8. Textos menores +1 px (R10, critério 10).
- [x] T9. Botão do primeiro bloco preto com rosa principal no mobile (R11, critério 11).
- [x] T10. Foto antes dos indicadores no hero mobile e passada de contraste (R12, critério 12).
- [x] T11. QA visual na prévia do Netlify e registro abaixo (critério 13).

## Registro de QA

| Data | Commit | Viewport/comando | Resultado | Próxima ação |
|---|---|---|---|---|
| 2026-12-20 | `b61d151` | `npm run build` · `npm run check` | Aprovado: 16 arquivos, 10 páginas, 0 erros e 0 avisos. | — |
| 2026-12-20 | prévia `deploy-preview-1` | 1280×720 | Aprovado: hero com botões de 56 px em semibold, sem sombra; rodapé com o e-mail numa linha e títulos em General Sans. | — |
| 2026-12-20 | prévia `deploy-preview-1` | 1024×700 | Aprovado: rodapé em 4 colunas, e-mail quebra só antes do `@`; "Guarulhos — SP" ficou junto depois do ajuste deste commit. | — |
| 2026-12-20 | prévia `deploy-preview-1` | 500×900 (menor largura do navegador de QA) | Aprovado: botão do hero preto com texto `#F3CCBE`, foto do estúdio no primeiro viewport, barra fixa rosa. | Supervisor: conferir 360, 390 e 430 px num navegador local. |
| 2026-12-20 | prévia `deploy-preview-1` | `/localizacao/` | Aprovado: só transporte público e carro; "Carro" abriu o Google Maps em outra aba com a rota de carro; a URL ganhou `?de=…&modo=driving`; ao abrir `?de=…&modo=transit` o campo, o mapa com a rota e o bloco "Sua rota" voltaram. | — |
| 2026-12-20 | prévia `deploy-preview-1` | galeria e contato | Aprovado: ordem vídeo, O espaço, Detalhes, Fidelidade; Contato sem "Ligar"; links do WhatsApp com "gostaria de realizar um agendamento." | — |
