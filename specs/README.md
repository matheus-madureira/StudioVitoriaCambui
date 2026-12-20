# Specs: como evoluímos o site

O site evolui por **Spec-Driven Development**. Nenhuma mudança relevante vai para o código sem uma spec aprovada, e nenhuma spec é dada como concluída sem evidência de QA.

## Papéis

| Papel | Quem | Faz |
|---|---|---|
| Dona do produto | Vitória e Matheus | define objetivos e **confirma dados do negócio** (horários, preços, serviços) |
| Supervisor | Codex | escreve ou revisa requisitos, propõe melhorias, audita cada entrega contra os critérios de aceite |
| Implementação | Claude Code | escreve o design e as tarefas, implementa, roda a QA e registra evidências |

## Fluxo

```
1. requirements.md   O QUÊ e POR QUÊ: objetivo, público, requisitos, critérios de aceite numerados
        │            ↳ supervisor revisa · dona confirma os dados de negócio
2. design.md         COMO: arquivos tocados, decisões, alternativas descartadas, riscos
        │            ↳ supervisor revisa antes de codar
3. backlog.md        TAREFAS pequenas (P0/P1/P2), cada uma ligada a critérios de aceite
        │
4. implementação     um commit por tarefa ou grupo coeso, mensagem citando a spec (ex.: "spec site-v1: …")
        │
5. QA                `npm run build && npm run check` + capturas por viewport + checagens da spec
        │            ↳ evidência registrada na tabela de QA do backlog.md
6. aceite            supervisor confere cada critério → spec marcada como concluída
```

## Regras

- **Dados não confirmados não vão ao ar.** Horário, preço, coordenada, avaliação, promoção ou alegação técnica só entram depois da confirmação da dona, e a confirmação fica registrada na spec.
- **Uma fonte de verdade:** dados do negócio ficam em `src/_data/site.js` e `src/_data/services.js`. A spec cita o campo, não repete o valor.
- **Critério de aceite verificável:** cada critério precisa poder ser checado por comando, captura ou inspeção objetiva.
- **QA mínima de toda entrega:** build sem erro, `npm run check` sem erros, sem overflow horizontal em 360, 390, 430, 768 e 1440 px, um H1 por página e JSON-LD válido.
- Deploy de produção só depois do aceite.

## Specs

| Pasta | Status | Resumo |
|---|---|---|
| [site-v1](site-v1/) | em aceite | primeira versão: páginas, SEO local, WhatsApp, rotas, e-mail |

Para começar uma nova: copie [`_template/`](_template/) para `specs/<nome-curto>/` e preencha o `requirements.md`.
