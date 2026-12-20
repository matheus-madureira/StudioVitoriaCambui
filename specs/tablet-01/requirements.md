# Tablet (20/12/2026): requisitos

Pedido do Matheus em 20/12/2026, para subir direto em produção depois de testado.

## R1. Painel de cookies sem rolagem no tablet e no desktop

1. De 768 px para cima, o painel "Sua privacidade importa" tem letras, espaços e botões menores e cabe inteiro na tela, sem rolagem vertical, em telas de 1024 × 600 para cima.
2. No celular (até 767 px), nada muda.

## R2. Rodapé no tablet

1. De 640 a 1023 px: a marca ocupa a linha de cima (texto à esquerda, botão do WhatsApp à direita) e os blocos Onde estamos, Horários, Contato e Serviços ficam em duas colunas equilibradas.
2. De 1024 a 1279 px: três colunas, sem quebrar o e-mail nem o endereço no meio.
3. De 1280 px para cima: as quatro colunas de antes.
4. Sem a faixa clara entre o rodapé e a barra fixa de agendamento (até 1023 px); a linha de direitos e os links Privacidade e Cookies ficam alinhados.

## R3. Revisão de todas as páginas no tablet (768 a 1024 px, em pé e deitado)

1. Sem overflow horizontal em 360, 390, 430, 768, 820, 1024 e 1440 px.
2. Fotos grandes não ocupam mais que uma tela no tablet em pé (início, serviços, sobre).
3. Blocos que ficavam sobrando no tablet ganham um arranjo próprio: terceiro card de serviço na horizontal, cartão fidelidade em três colunas, "O estúdio" e "Sobre" em duas colunas, galeria alinhada com o texto.
4. Celular e desktop sem regressão.

## R4. Faixa "Agendamento" na página Localização

Pedido do Matheus em 20/12/2026 (mesmo pacote): a faixa rosa "Seu próximo momento começa aqui" (`partials/cta-band.njk`, a mesma das outras páginas) entra logo acima do rodapé na página Localização.
