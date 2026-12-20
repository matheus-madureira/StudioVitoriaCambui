# Tablet (20/12/2026): design

## R1
- `partials/consent.njk`: variantes `md:` no painel (puxador, título `text-lg`, textos `text-xs`, cards `py-2.5`, botões `min-h-8`/`min-h-10`). Fica em torno de 400 px de altura. Classes sem prefixo seguem iguais, então o celular não muda.

## R2
- `partials/footer.njk`: Serviços vira um bloco próprio. Grade `sm:grid-cols-2` com a marca em `sm:col-span-2` (flex: texto e botão); `lg:grid-flow-col` com três colunas e duas linhas (marca ocupa as duas); `xl:` volta às quatro colunas com Contato e Serviços empilhados na última.
- O espaço da barra fixa (`pb-[calc(4.75rem+safe-area)]`) sai do `<body>` e vai para o `<footer>`, que tem fundo escuro.

## R3
- `index.njk`: foto do topo `md:aspect-[3/2]`; terceiro serviço `md:flex-row`; fidelidade `md:grid-cols-3`; "O estúdio" `md:grid-cols-2`; galeria com o mesmo recuo do `.wrap` (`sm:px-8`, `lg:px-10`).
- `servicos/servico.njk`: foto do topo `md:aspect-[3/2]`.
- `sobre.njk`: duas colunas a partir de `md`, foto fixa ao rolar, valores em uma coluna no tablet.
- Descartado: mostrar o menu horizontal no tablet (cinco itens não cabem antes de 1280 px, decisão da spec atendimentos-01).
