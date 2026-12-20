// Atendimentos e bastidores do estúdio: página /atendimentos/ e seção da home
// (spec atendimentos-01). Só fotos e vídeos reais do estúdio.
//
// Para incluir um atendimento:
//   1. coloque a foto original em assets-studio/ e gere as versões web com
//      scripts/optimize-media.sh (nome-480/800/1200, .avif e .webp);
//   2. acrescente um item abaixo. Os primeiros itens aparecem na pilha de fotos.
//
// servico: "unhas" | "cilios" | "sobrancelhas" | "estudio" (filtro da página)
// depoimento: SÓ com autorização da cliente por escrito (ex.: no WhatsApp).
//   depoimento: { texto: "…", nome: "Primeiro nome e inicial", autorizado: true }
//   Sem `autorizado: true`, o depoimento não aparece no site.
export default [
  {
    foto: "extensao-de-cilios-guarulhos",
    servico: "cilios",
    titulo: "Extensão de cílios",
    texto: "Fios leves aplicados um a um sobre os cílios naturais, com o efeito escolhido junto com a cliente antes de começar.",
    alt: "Vitória Cambuí com materiais de extensão de cílios e o resultado no olhar",
  },
  {
    foto: "cartela-de-cores-esmaltes",
    servico: "unhas",
    titulo: "A escolha da cor",
    texto: "Antes da manicure, a cliente escolhe a cor na cartela do estúdio, do nude ao vermelho clássico.",
    alt: "Cartela de cores de esmaltes em tons nude e vermelho",
  },
  {
    foto: "estudio-de-beleza-guarulhos",
    servico: "estudio",
    titulo: "O espaço",
    texto: "Maca confortável, luz boa para o trabalho fino e a parede verde que virou marca do estúdio.",
    alt: "Interior do estúdio com maca rosa, tapete pink e parede verde",
  },
  {
    foto: "bancada-cafe-detalhes",
    servico: "estudio",
    titulo: "Recepção",
    texto: "Um cafezinho e alguns mimos esperando por quem chega para o atendimento.",
    alt: "Bandeja dourada com café, biscoitos e balas para as clientes",
  },
  {
    foto: "cartao-fidelidade",
    servico: "estudio",
    titulo: "Cartão fidelidade",
    texto: "Um cartão para cada serviço, carimbado a cada visita. No décimo atendimento, o serviço sai de graça.",
    alt: "Cartões fidelidade de unhas, cílios e sobrancelhas sobre uma bandeja",
  },
  {
    foto: "vitoria-cambui-lash-nail-designer",
    servico: "estudio",
    titulo: "Vitória Cambuí",
    texto: "Lash, nail e brow designer e dona do estúdio. É ela quem faz cada atendimento.",
    alt: "Vitória Cambuí de terno branco sentada sobre um vidro de esmalte vermelho",
  },
  {
    foto: "parede-estudio-logo",
    servico: "estudio",
    titulo: "Nossa parede",
    texto: "O logo dourado do estúdio na parede de mármore, logo na entrada.",
    alt: "Parede de mármore com o logo dourado do estúdio",
  },
];
