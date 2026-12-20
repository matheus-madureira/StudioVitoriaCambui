// Avaliações de clientes (spec avaliacoes-01). Textos reais, enviados pelo estúdio
// com autorização de cada cliente. Nome: primeiro nome e inicial do sobrenome.
// Um card só aparece no site quando `nome` e `texto` estão preenchidos.
const avaliacoes = [
  {
    nome: "Victoria S.",
    servico: "Cílios · volume brasileiro",
    texto: "Profissional fantástica, sempre com qualidade no atendimento e um atendimento impecável.",
  },
  {
    nome: "Lilian S.",
    servico: "Sobrancelhas · laminação",
    texto: "Não tinha colocado muita expectativa no começo, porém o atendimento me surpreendeu, assim como o estúdio e o espaço. Tudo muito impecável e lindo.",
  },
  {
    nome: "Marinês M.",
    servico: "Unhas · manicure e pedicure",
    texto: "Já sou cliente há mais de 1 ano, não me arrependo. Excelente profissional, gosto muito do atendimento.",
  },
  {
    nome: "Lorrayne S.",
    servico: "Unhas · manicure",
    texto: "Amo fazer os atendimentos de manicure com ela. O preço é muito acessível e a qualidade é incomparável.",
  },
];

export default avaliacoes.filter((a) => a.nome && a.texto);
