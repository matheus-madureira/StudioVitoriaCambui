// Serviços do estúdio. Cada categoria gera uma página em /servicos/<slug>/
// e entra no schema.org, no llms.txt e no WhatsApp pré-preenchido.
//
// about: texto do acordeão da página Sobre e do llms-full.txt (spec melhorias-02).
//
// Preços: preencha `price` (número, em reais) para exibir "a partir de" no
// site e no schema. Com null, o site mostra "valor sob consulta".

export default [
  {
    slug: "unhas",
    name: "Unhas",
    eyebrow: "Nail designer",
    title: "Manicure e Alongamento de Unhas em Guarulhos",
    h1: "Manicure, pedicure e alongamento de unhas em Guarulhos",
    headline: "Acabamento impecável, do começo ao fim.",
    metaDescription:
      "Manicure, pedicure, esmaltação em gel e alongamento em fibra em Guarulhos (SP). Atendimento com hora marcada no Vitória Cambuí beauty studio. Agende pelo WhatsApp.",
    photo: "francesinha-branca-flor",
    photoAlt: "Unhas em francesinha branca com flor em relevo e strass, feitas no estúdio",
    about: [
      "No estúdio, unhas são manicure e pedicure feitas com calma. A cutícula é tratada com delicadeza, o formato acompanha o desenho da sua mão e do seu pé e a esmaltação vai em camadas finas, para ficar uniforme e durar mais.",
      "Antes de começar, você escolhe a cor na cartela, do nude ao vermelho clássico. Na pedicure, os pés recebem lixa nas áreas que pedem atenção e uma hidratação no final.",
    ],
    summary:
      "Cutícula respeitada, lixa no ponto e esmalte que dura. Do clássico ao alongamento, com acabamento conferido em cada unha.",
    intro: [
      "Unha bem feita começa antes do esmalte: cutícula tratada com cuidado, formato pensado para a sua mão e uma base bem preparada para o acabamento durar mais.",
      "Você escolhe a cor na cartela do estúdio, do nude ao vermelho clássico, e a gente ajusta formato e comprimento junto com você.",
    ],
    items: [
      { name: "Manicure", price: null, description: "Cutilagem, formato, hidratação e esmaltação tradicional nas mãos." },
      { name: "Pedicure", price: null, description: "Cuidado completo dos pés: cutilagem, lixa, hidratação e esmaltação." },
      { name: "Esmaltação em gel", price: null, description: "Esmalte curado em cabine de LED, com brilho intenso e mais durabilidade que o esmalte comum." },
      { name: "Alongamento em fibra", price: null, description: "Alongamento com fibra de vidro para unhas mais longas, finas e naturais, com manutenção periódica." },
    ],
    care: [
      "Evite água quente e produtos de limpeza sem luvas nas primeiras horas.",
      "Hidrate cutículas e mãos todos os dias para o acabamento durar mais.",
      "No alongamento, faça a manutenção no prazo combinado para evitar descolamento.",
    ],
    faq: [
      { q: "Esmaltação em gel estraga a unha?", a: "Não, quando a aplicação e a remoção são feitas do jeito certo. A remoção é feita no estúdio, sem arrancar o produto, para preservar a unha natural." },
      { q: "Qual a diferença entre esmaltação em gel e alongamento?", a: "A esmaltação em gel cobre a unha natural com um esmalte mais resistente. O alongamento aumenta o comprimento da unha com fibra e precisa de manutenção periódica." },
    ],
  },
  {
    slug: "cilios",
    name: "Cílios",
    eyebrow: "Lash designer",
    title: "Extensão de Cílios em Guarulhos",
    h1: "Extensão de cílios em Guarulhos",
    headline: "Olhar realçado, no seu tempo.",
    metaDescription:
      "Extensão de cílios fio a fio, volume brasileiro e volume russo em Guarulhos (SP). Lash designer com hora marcada. Agende pelo WhatsApp.",
    photo: "lash-lifting-cilios",
    photoAlt: "Olho com cílios naturais curvados e separados depois do lash lifting, atendimento do estúdio",
    about: [
      "A extensão de cílios aplica fios sintéticos, leves, sobre os seus cílios naturais, um a um e sem tocar a pele. Você acorda com o olhar marcado e pode deixar o rímel de lado.",
      "Antes de aplicar, a gente avalia o formato do seu olho e a espessura dos seus fios para escolher a técnica: fio a fio, para um efeito natural, ou volume, para um olhar mais cheio. Você fica deitada, de olhos fechados, e como os cílios naturais se renovam, a manutenção repõe os fios que caíram.",
    ],
    summary:
      "Fio a fio, volume brasileiro ou volume russo: escolhemos juntas o efeito que combina com o seu olhar e com a sua rotina.",
    intro: [
      "Antes de aplicar, a gente olha o formato do seu olho, a espessura dos seus fios naturais e o efeito que você quer: mais natural para o dia a dia ou mais marcado.",
      "O procedimento é feito deitada, com os olhos fechados, num ambiente calmo. Muita cliente aproveita para cochilar.",
    ],
    items: [
      { name: "Extensão fio a fio", price: null, description: "Um fio sintético aplicado em cada cílio natural. Resultado natural, como rímel bem feito." },
      { name: "Volume brasileiro", price: null, description: "Fios em formato de Y que dão mais volume com leveza. O queridinho de quem quer olhar marcado sem exagero." },
      { name: "Volume russo", price: null, description: "Leques de fios ultrafinos para um olhar cheio e dramático." },
      { name: "Manutenção", price: null, description: "Reposição dos fios que caíram no ciclo natural. Feita em até 21 dias da aplicação." },
      { name: "Lash lifting", price: null, description: "Curvatura dos cílios naturais, que ficam mais levantados e separados, sem aplicar fios." },
    ],
    care: [
      "Não molhe os cílios nas primeiras 24 horas.",
      "Evite demaquilantes oleosos e rímel na extensão.",
      "Penteie os fios com a escovinha todos os dias e não puxe os cílios.",
    ],
    faq: [
      { q: "A extensão de cílios estraga os cílios naturais?", a: "Não, quando a aplicação respeita o peso que o seu fio natural aguenta e a cola fica longe da pálpebra. Por isso a escolha da técnica é feita junto com você." },
      { q: "De quanto em quanto tempo faço manutenção?", a: "A manutenção é feita em até 21 dias, quando ainda restam fios suficientes para repor sem precisar refazer tudo." },
    ],
  },
  {
    slug: "sobrancelhas",
    name: "Sobrancelhas",
    eyebrow: "Brow designer",
    title: "Design de Sobrancelhas em Guarulhos",
    h1: "Design de sobrancelhas em Guarulhos",
    headline: "O desenho que valoriza o seu rosto.",
    metaDescription:
      "Design de sobrancelhas com pinça ou linha, henna e laminação em Guarulhos (SP). Brow designer com hora marcada. Agende pelo WhatsApp.",
    photo: "laminacao-de-sobrancelhas",
    photoAlt: "Sobrancelhas com os fios alinhados para cima depois da laminação, atendimento do estúdio",
    about: [
      "O design de sobrancelhas começa pelo seu rosto: as proporções, o formato dos olhos e o desenho natural dos seus fios. A partir disso, a gente define o traçado e retira só o que está fora dele, com pinça ou linha.",
      "Para preencher falhas ou marcar mais o desenho, a henna colore fios e pele por alguns dias. Já a laminação alinha os fios e deixa a sobrancelha com aparência mais cheia e penteada.",
    ],
    summary:
      "Nada de formato padrão. A gente estuda o seu rosto, respeita o que já é seu e define o desenho que ilumina o olhar.",
    intro: [
      "Cada rosto pede um desenho. O design começa pela medição das proporções do seu rosto e pelo que você gosta, para chegar numa sobrancelha que pareça sua, só que mais bem resolvida.",
      "Dá para complementar com henna, que preenche falhas e marca o desenho, ou com laminação, que alinha e disciplina os fios.",
    ],
    items: [
      { name: "Design com pinça", price: null, description: "Desenho personalizado, com remoção fio a fio dos pelos fora do traçado." },
      { name: "Design com linha", price: null, description: "Remoção dos pelos com linha, rápida e precisa, ótima para peles sensíveis." },
      { name: "Design + henna", price: null, description: "Design personalizado com henna para preencher falhas e destacar o formato." },
      { name: "Laminação", price: null, description: "Tratamento que alinha os fios para cima, deixando a sobrancelha mais cheia e disciplinada." },
    ],
    care: [
      "Evite sol forte, piscina e esfoliação na região nas primeiras 24 horas.",
      "Com henna, não lave a região com sabonete no primeiro dia.",
      "Depois da laminação, não molhe os fios por 24 horas.",
    ],
    faq: [
      { q: "Quanto tempo dura a henna na sobrancelha?", a: "Na pele, a henna costuma durar alguns dias; nos fios, um pouco mais. A duração varia com o tipo de pele e os cuidados em casa." },
      { q: "Posso fazer design e laminação no mesmo dia?", a: "Sim. É comum fazer os dois na mesma sessão. Combine pelo WhatsApp para reservarmos o tempo certo." },
    ],
  },
];
