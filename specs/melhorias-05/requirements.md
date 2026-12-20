# Spec melhorias-05: cookies, localização da cliente e lash lifting

Pedido do Matheus, no PR #9. Referências escolhidas por ele (Dribbble): aviso de cookies em pílula com ícone, "Cookie settings", "Reject all" e "Accept all"; painel de privacidade com título, texto, link da política e três ações. Adaptados à identidade do estúdio, com o ferramental do site (Nunjucks, Tailwind e JS sem framework; nada de React).

## Requisitos

- R1. **Lash lifting.** Entra na lista de serviços de cílios (e na resposta da pergunta frequente sobre serviços). As duas fotos de cílios curvados passam a se chamar "Lash lifting" e "Lash lifting, antes e depois" (arquivos `lash-lifting-*`). O card e a página de Cílios usam a foto de lash lifting.
- R2. **Aviso de cookies.** Pílula branca flutuando embaixo (no celular, um cartão acima da barra de agendar): ícone de cookie em círculo peach, "Usamos cookies para melhorar a sua experiência no site.", "Preferências" (abre o painel), "Recusar" (areia) e "Aceitar" (rosa). Só aparece com GTM ou Clarity configurados, como antes.
- R3. **Painel de cookies.** O link Cookies do rodapé, o "Preferências" do aviso e o link da política de privacidade abrem um painel que sobe de baixo (`<dialog>` modal): alça para arrastar e fechar, botão de fechar, Esc e toque no fundo também fecham. No celular ocupa a largura toda; do tablet para cima vira um cartão flutuante centralizado. Itens: Essenciais (sempre ativos), Análise (interruptor; GA4 e Clarity) e Sua localização (usar ou apagar). Ações: Recusar tudo, Salvar escolhas, Aceitar tudo.
- R4. **Localização da cliente.** Na primeira visita, depois do aviso de cookies (nunca os dois juntos), aparece um convite no mesmo estilo: "Usar sua localização para calcular a rota até o estúdio?" com "Agora não" e "Usar localização". O pedido do navegador só aparece quando a pessoa toca em "Usar localização" (nada de pedido automático ao abrir a página). Se o navegador já tiver negado, o convite não aparece. Pergunta uma vez só.
- R5. **Onde fica e onde é usada.** A localização fica só no aparelho (localStorage `vc-origem`, com coordenadas de 5 casas e a data). Não é enviada a lugar nenhum ao salvar. Ela preenche o ponto de partida em Localização ("Minha localização atual"), e os botões "Abrir no Google Maps" da home e de Localização passam a abrir a rota a partir dela. Ela só sai do aparelho quando a pessoa pede a rota. O botão "Usar minha localização" da página Localização também salva. Dá para apagar no painel de cookies.
- R6. **Política de privacidade.** Novo item "Sua localização" explicando onde fica, para que serve e como apagar; o item de rotas diz que a localização só vai ao Google Maps quando a pessoa pede a rota; o de cookies diz como mudar a escolha.

- R7. **Rodapé.** Botão do WhatsApp no verde do estúdio (`#2F4234`) com texto marfim; no hover continua verde e o texto fica no dourado do rodapé. Logo do rodapé na versão toda branca (`logotipo-compacto-branco.svg`, copiado de `brand/logos/`). Fundo continua preto liso; a versão com detalhes de luxo no fundo fica numa prévia separada.

## Critérios de aceite

1. Fluxo testado em 1440 e 390 px: aviso → Preferências → interruptor → Salvar (grava `granted`, fecha painel e aviso) → convite de localização → Usar localização (grava `vc-origem`, link do Maps vira rota) → Localização com o campo preenchido → Apagar no painel limpa o campo → Esc fecha.
2. Build e `npm run check` sem erros; sem rolagem lateral nas páginas principais de 360 a 1440 px.
