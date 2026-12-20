# Formulários seguros e ajustes (20/12/2026): requisitos

> Status: implementado · Supervisor: Codex · Data: 2026-12-20

Pedidos do Matheus em 20/12/2026, todos no mesmo deploy.

- R1. Tirar o destaque "3 especialidades num só lugar" da página inicial.
- R2. Atendimentos (e galeria da página inicial): "Nossa parede" passa a "Nossa marca".
- R3. Botão verde do WhatsApp no rodapé abre com "Vim pelo site e gostaria de mais informações."
- R4. Formulários de contato (WhatsApp e e-mail) com validação no navegador: limites de tamanho, formato de nome, e-mail e telefone, opções só da lista, sem caracteres de controle ou invisíveis; erros por campo, em português, acessíveis (aria-invalid, aria-describedby, foco no primeiro erro).
- R5. Formulário de e-mail validado também no servidor, antes do Netlify Forms: origem do próprio site (CSRF), só formulário comum até 16 KB, só os campos conhecidos, honeypot vazio, assunto da notificação fixo, as mesmas regras de R4.
- R6. Cabeçalho CSP que limita para onde formulários enviam (`form-action`), `base-uri`, `object-src` e `frame-ancestors`, sem afetar scripts.
- R7. E-mails do formulário: descobrir por que falham e corrigir.
- R8. Cards de WhatsApp e e-mail no Contato: sem linhas finas em volta do recorte da seta, e-mail sem quebra no meio da palavra, rótulo sem aperto.
- R9. Menu mobile: Unhas, Cílios e Sobrancelhas em rosa claro (peach), sem borda, texto preto; no hover e no foco, fundo preto e texto rosa claro.
- R10. Links sublinhados em fundo claro em verde (ouro só no fundo escuro do rodapé).
- R11. Rótulo da categoria nos cards da galeria de Atendimentos em verde.
- R12. Varredura mobile (320–430 px) e correção do que aparecer.
- R13. Deploy de produção com build sem cache.

## Limites (referências)

| Campo | Limite | Referência |
|---|---|---|
| Nome | 2 a 70 | padrão de dados do governo do Reino Unido (GDS): nome completo até 70 |
| E-mail | até 254, parte local até 64 | RFC 5321 (e errata 1690) |
| Telefone | até 20 caracteres, 10 ou 11 dígitos com DDD (ou +55) | E.164 (até 15 dígitos) |
| Mensagem (e-mail) | 10 a 2000 | |
| Observação (WhatsApp) | até 500 | |

## O que não se aplica

- SQL injection: o site não tem banco de dados. Mesmo assim, nada digitado vira consulta, HTML ou cabeçalho.
- IDOR: não há endpoint que receba id de registro; os envios ficam no painel do Netlify, com login.

## Acrescentados no mesmo pacote

- R14. Botão "voltar ao topo" só no celular, seguindo o NN/g (página com mais de 4 telas, aparece depois de 1,5 tela ao rolar para cima ou no fim, canto inferior direito, com texto "Topo", 44 px de altura, respeita "reduzir movimento", some com o aviso de cookies aberto).
- R15. Barra fixa do celular e do tablet no formato curvo (topo arredondado com curva no meio, sem botão central): Agendar em rosa à esquerda, Localização à direita.
- R15 (refeita). A barra curva foi recusada pelo Matheus. Nova barra: cápsula escura flutuante com fundo desfocado, Agendar horário em rosa ocupando o espaço e Localização à direita (só ícone abaixo de 380 px).
- R16. Localização: CEP (8 dígitos, máscara 00000-000) ou endereço (4 a 200 caracteres), no navegador e em /api/rotas.
- R17. Telefone com máscara brasileira: (11) 91234-5678 ou (11) 1234-5678; DDD sem zero; celular começa com 9. Exemplos em todos os campos.
- R18. Botão Topo aparece depois de uma tela rolada e fica enquanto a pessoa estiver abaixo disso.
- R19. Links de e-mail do site com assunto "Gostaria de mais informações dos atendimentos" (o security.txt fica sem assunto, pelo padrão).
- R20. Revisão de segurança: cabeçalhos (CSP com frame-src e upgrade-insecure-requests, COOP), rel noopener noreferrer, limites de tamanho e formato nas funções, dados do Google no HTML só como número/cor, npm audit sem vulnerabilidades.
