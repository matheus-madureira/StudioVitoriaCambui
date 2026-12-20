# Melhorias 03: terceira rodada do Matheus

> Status: em implementação · Supervisor: Codex · Data: 2026-12-20

## Objetivo

Aplicar a terceira rodada de ajustes do Matheus (2026-12-20): capa do vídeo, tempo e distância na rota, rodapé, ícones do Contato e cache.

## Contexto

Base: branch `claude/atendimentos` (PR #4, em `e544bb0`), que já inclui os PRs #2 e #3. Nenhum dos três foi para a `master` ainda.

## Requisitos

- R1. **Capa do vídeo.** Antes do play, o vídeo do tour mostra o quadro que o Matheus mandou (maca rosa e parede de esmaltes), em ~20,9 s do vídeo. Vale para a home, o Sobre e Atendimentos.
- R2. **Tempo e distância na rota.** O card "Sua rota" da Localização mostra, ao lado do resumo, o tempo estimado e os km do modo escolhido (carro ou transporte público). Os números vêm da função `/api/rotas` (Google Routes API) e só aparecem quando ela responde; sem a chave `GOOGLE_MAPS_API_KEY`, o card segue como antes. Nada de número inventado.
- R3. **Rodapé.** "Lives no YouTube" vira "Cursos no YouTube" (também nos `llms*.txt`). Os links da coluna Contato ganham sublinhado no hover, igual ao "Como chegar →".
- R4. **Contato: ícone de e-mail.** O "@" em texto vira um ícone de @ em SVG, no mesmo tamanho do ícone do WhatsApp do cartão de cima.
- R5. **Contato: botão "Enviar pelo WhatsApp"** com o ícone do WhatsApp visível (o desenho anterior saía como uma bolha lisa).
- R6. **Cache.** O site muda pouco: fotos, vídeo, logos e ícones ficam 8 h no navegador; CSS e `main.js` (endereço muda a cada build) ficam 1 ano; HTML e módulos JS seguem o padrão do Netlify, para nenhuma visita ver página velha depois de um deploy.

## Fora do escopo

- Criar conta, chave ou cobrança em serviço de mapas. Serviços gratuitos sem chave (servidores de demonstração do OSRM e Valhalla) proíbem uso comercial; por isso não foram usados.

## Critérios de aceite

1. O pôster do vídeo é o quadro de ~20,9 s.
2. Com a função respondendo, o card "Sua rota" mostra Tempo e Distância ao lado do texto (empilhado no celular) e troca os números ao trocar de modo, sem nova busca.
3. Sem resposta da função, o card fica igual ao de antes.
4. Rodapé com "Cursos no YouTube" e sublinhado no hover dos links de Contato.
5. `/contato/` com ícone de @ e ícone do WhatsApp no botão.
6. `netlify.toml` com os cabeçalhos de cache de R6.
7. `npm run build` e `npm run check` sem erros.
