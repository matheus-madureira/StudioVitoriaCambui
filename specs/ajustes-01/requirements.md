# Ajustes de 20/12/2026: requisitos

Pedidos do Matheus em 20/12/2026, para subir direto em produção depois de testados.

## R1. Endereço a partir da localização atual (página Localização)

Ao tocar em "Usar minha localização", o campo "De onde você vai sair?" recebe o endereço da posição da pessoa (rua, número quando houver, bairro, cidade e UF), e não o texto "Minha localização atual". A pessoa só corrige a rua ou o número.

Critérios de aceite:
1. Com a localização permitida, o campo mostra "Rua X, 123 - Bairro, Cidade - UF" (o número só quando a base tiver).
2. Funciona sem a `GOOGLE_MAPS_API_KEY`: sem a chave, ou se o Google negar, a função usa o OpenStreetMap (Nominatim). Com a chave e a Geocoding API ativa, usa o Google.
3. Quando o endereço vem do OpenStreetMap, a mensagem abaixo do campo dá o crédito "© colaboradores do OpenStreetMap".
4. Se a pessoa negar a localização: "Não conseguimos acessar sua localização. Digite o endereço de partida."
5. Se a posição vier mas nenhum endereço for achado: o campo fica "Minha localização atual", a rota sai das coordenadas e a mensagem explica isso.
6. A política de privacidade cita o OpenStreetMap.

## R2. Card "Invernada, Guarulhos · Ver como chegar" (início)

1. Fundo do card no rosa claro (`peach`); círculo do ícone preto (`ink`) e ícone rosa claro.
2. Ao passar o mouse ou focar pelo teclado, "Ver como chegar →" ganha sublinhado, como os links do rodapé, com a linha dourada.
3. Texto legível: o Matheus sugeriu letras brancas e link dourado, mas sobre o rosa claro o contraste seria 1,5:1 (branco) e 1,7:1 (dourado), abaixo dos 4,5:1 mínimos. O texto fica escuro (`ink` 11:1 e `ink-soft` 6,5:1).

## R3. Pilha de polaroids (fundo verde) passa sozinha

Vale em todas as páginas que usam `partials/polaroid-stack.njk` (início e Atendimentos).

1. Troca de foto a cada 3 segundos, com transição em CSS: a foto da frente desliza para a esquerda e some, a de trás vem para a frente, e o texto ao lado entra suave.
2. Setas, teclado e arrastar continuam; troca manual recomeça a contagem.
3. Pausa com o mouse em cima, com o foco do teclado dentro, fora da tela e com a aba escondida.
4. Com "reduzir movimento" no sistema, não passa sozinha nem anima.
5. Leitor de tela: sem anúncio a cada troca automática (`aria-live="off"` enquanto passa sozinha).
