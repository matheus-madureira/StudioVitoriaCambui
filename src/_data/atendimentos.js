// Atendimentos e bastidores do estúdio: página /atendimentos/ e seção da home
// (spec atendimentos-01). Só fotos e vídeos reais do estúdio.
//
// Para incluir um atendimento:
//   1. coloque a foto original em assets-studio/ e gere as versões web com
//      scripts/fotos-trabalhos.py (fotos de trabalho, com marca d'água) ou
//      scripts/optimize-media.sh (estúdio) — nome-480/800/1200, .avif e .webp;
//   2. acrescente um item abaixo. Os primeiros itens aparecem na pilha de fotos.
//
// servico: "unhas" | "cilios" | "sobrancelhas" | "estudio" (filtro da página)
// largo: true ocupa duas colunas na galeria (só para fotos horizontais);
// depoimento: SÓ com autorização da cliente por escrito (ex.: no WhatsApp).
//   depoimento: { texto: "…", nome: "Primeiro nome e inicial", autorizado: true }
//   Sem `autorizado: true`, o depoimento não aparece no site.
export default [
  {
    foto: "francesinha-branca-flor",
    servico: "unhas",
    titulo: "Francesinha com flor",
    texto: "Francesinha branca com uma flor em relevo e pontos de brilho na unha de destaque.",
    alt: "Unhas em francesinha branca com flor em relevo e strass",
  },
  {
    foto: "cilios-naturais-antes-depois",
    servico: "cilios",
    titulo: "Cílios naturais, antes e depois",
    texto: "Os mesmos cílios da cliente, antes e depois: mais curvados e com o olhar mais aberto.",
    alt: "Antes e depois de cílios naturais curvados, olho castanho",
  },
  {
    foto: "laminacao-de-sobrancelhas",
    servico: "sobrancelhas",
    titulo: "Laminação de sobrancelhas",
    texto: "Fios alinhados para cima, com a sobrancelha mais cheia e no lugar.",
    alt: "Sobrancelhas com os fios alinhados para cima depois da laminação",
  },
  {
    foto: "extensao-de-cilios-antes-depois",
    servico: "cilios",
    titulo: "Extensão de cílios, antes e depois",
    texto: "Antes e depois da extensão: mais volume e comprimento, com acabamento leve.",
    alt: "Antes e depois de extensão de cílios em olho verde",
  },
  {
    foto: "unhas-degrade-detalhe-dourado",
    servico: "unhas",
    titulo: "Degradê com dourado",
    texto: "Degradê do rosa ao branco, com flocos dourados em duas unhas.",
    alt: "Unhas curtas em degradê rosa e branco com flocos dourados",
  },
  {
    foto: "sobrancelhas-henna-etapas",
    servico: "sobrancelhas",
    titulo: "Design com henna",
    texto: "As três etapas: a sobrancelha antes, a henna aplicada e o resultado.",
    alt: "Sobrancelha em três etapas: antes, com henna e o resultado",
  },
  {
    foto: "cilios-naturais-curvados",
    servico: "cilios",
    titulo: "Curvatura dos cílios",
    texto: "Cílios naturais curvados e separados, sem extensão.",
    alt: "Olho com cílios naturais curvados e detalhe do antes",
  },
  {
    foto: "francesinha-rosa-flor",
    servico: "unhas",
    titulo: "Francesinha rosa",
    texto: "Unhas amendoadas com francesinha rosa e flores delicadas pintadas à mão.",
    alt: "Unhas amendoadas com francesinha rosa e flores brancas",
  },
  {
    foto: "design-de-sobrancelhas-antes-depois",
    servico: "sobrancelhas",
    titulo: "Design de sobrancelhas",
    texto: "Antes e depois do design: o formato acompanha o rosto da cliente.",
    alt: "Antes e depois de design de sobrancelhas",
  },
  {
    foto: "extensao-de-cilios-resultado",
    servico: "cilios",
    titulo: "Olhar marcado",
    texto: "Antes e depois de um olhar marcado, com fios leves e naturais.",
    alt: "Antes e depois de extensão de cílios em olho castanho",
  },
  {
    foto: "pedicure-rosa-guarulhos",
    servico: "unhas",
    titulo: "Pedicure rosa",
    texto: "Pedicure em rosa com brilho e um contorno de strass na unha do dedão.",
    alt: "Pés com esmalte rosa, unha com glitter e strass",
  },
  {
    foto: "sobrancelhas-design-resultado",
    servico: "sobrancelhas",
    titulo: "Sobrancelhas marcadas",
    texto: "Design com acabamento definido, nas duas sobrancelhas.",
    alt: "Antes e depois de sobrancelhas com design definido",
  },
  {
    foto: "unha-antes-depois",
    servico: "unhas",
    titulo: "Unha antes e depois",
    texto: "A mesma unha antes e depois do atendimento.",
    alt: "Antes e depois de uma unha, sem esmalte e com acabamento nude",
  },
  {
    foto: "design-de-sobrancelhas-guarulhos",
    servico: "sobrancelhas",
    titulo: "Antes e depois",
    texto: "Sobrancelhas da cliente antes e depois do design.",
    alt: "Antes e depois de design de sobrancelhas, cliente deitada na maca",
    largo: true,
  },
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
    largo: true,
  },
];
