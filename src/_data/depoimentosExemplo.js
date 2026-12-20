// Depoimentos de EXEMPLO, só para o Matheus avaliar o layout na prévia (spec melhorias-04).
// Não são depoimentos reais: nomes, textos, notas e datas são inventados.
// Nunca aparecem em produção: o Netlify define CONTEXT=production no build do site no ar,
// e aí esta lista fica vazia. Depoimentos reais vão em src/_data/atendimentos.js,
// com `autorizado: true`.
const exemplos = [
  {
    nome: "Cliente A",
    servico: "Unhas",
    destaque: "Saí de lá apaixonada pelas unhas.",
    texto: "Atendimento sem pressa, acabamento caprichado e a francesinha durou semanas.",
    data: "2026-12-10",
  },
  {
    nome: "Cliente B",
    servico: "Cílios",
    foto: "extensao-de-cilios-antes-depois",
    alt: "Antes e depois de extensão de cílios",
    data: "2026-12-05",
  },
  {
    nome: "Cliente C",
    servico: "Sobrancelhas",
    destaque: "Finalmente uma sobrancelha com a minha cara.",
    texto: "Ela estudou o meu rosto antes de começar e o resultado ficou natural.",
    data: "2026-11-28",
  },
];

export default process.env.CONTEXT === "production" ? [] : exemplos;
