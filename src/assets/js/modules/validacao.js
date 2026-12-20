// Regras dos formulários de contato (spec seguranca-forms-01).
// Módulo puro, sem DOM: o mesmo arquivo roda no navegador (forms.js) e no servidor
// (netlify/edge-functions/validar-contato.ts), então as regras nunca divergem.
//
// O site não tem banco de dados nem login. Os riscos reais aqui são: HTML/script
// injetado no texto (XSS no painel ou no e-mail de notificação), quebra de linha
// em campos de uma linha (injeção de cabeçalho de e-mail), caracteres invisíveis
// que escondem texto, campos inesperados e envios gigantes ou automáticos.

// Limites (referências na spec): nome 70 (padrão de dados do governo do Reino Unido,
// GDS), e-mail 254 (RFC 5321, parte local até 64), telefone 15 caracteres com máscara,
// "(11) 91234-5678" (no servidor aceita até 20, para "+55 11 91234-5678" colado sem JavaScript), mensagem 2000 e observação 500.
export const LIMITES = Object.freeze({
  nome: { min: 2, max: 70 },
  email: { max: 254, local: 64 },
  telefone: { max: 20 },
  mensagem: { min: 10, max: 2000 },
  observacao: { max: 500 },
  origem: { min: 4, max: 200 }, // endereço de partida na página Localização
  corpo: 16 * 1024, // tamanho máximo do envio inteiro, em bytes
});

export const ASSUNTOS = Object.freeze(["Dúvida sobre serviços", "Noivas e eventos", "Parcerias", "Outro assunto"]);
export const DIAS = Object.freeze(["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"]);
export const PERIODOS = Object.freeze(["Manhã", "Tarde", "Fim do dia"]);

// Assunto do e-mail de notificação do Netlify Forms (campo oculto, valor fixo)
export const ASSUNTO_NOTIFICACAO = "Novo contato pelo site · %{submissionId}";

// Campos aceitos no formulário de e-mail; qualquer outro é recusado no servidor.
export const CAMPOS_EMAIL = Object.freeze([
  "form-name", "subject", "empresa", "nome", "telefone", "email", "assunto", "mensagem", "consentimento",
]);

// Controle (menos \t \n \r), DEL e C1; caracteres invisíveis e de direção de texto
// (usados para esconder ou inverter trechos); substitutos UTF-16 soltos.
const CONTROLE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g;
const INVISIVEIS = /[\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g;
const QUEBRA = /[\r\n\u2028\u2029]/;

/** Texto de uma linha: normaliza, tira controle e invisíveis, junta espaços. */
export function limparLinha(valor) {
  return String(valor ?? "")
    .normalize("NFC")
    .replace(CONTROLE, "")
    .replace(INVISIVEIS, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Texto de várias linhas: como acima, mas mantém as quebras (no máximo 2 seguidas). */
export function limparTexto(valor) {
  return String(valor ?? "")
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(CONTROLE, "")
    .replace(INVISIVEIS, "")
    .replace(/[^\S\n]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const tamanho = (texto) => [...texto].length; // conta letras, não unidades UTF-16

// Letras (com acento), espaço, apóstrofo, hífen e ponto: "Ana Maria D'Ávila-Souza Jr."
const NOME = /^[\p{L}\p{M}][\p{L}\p{M} '’.-]*$/u;
// Parte local do e-mail no padrão do HTML (WHATWG); domínio com rótulos de até 63
// caracteres e terminação só com letras (.com, .com.br, .beauty).
const EMAIL_LOCAL = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
const EMAIL_DOMINIO = /^(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;
// Sinais de marcação ou código onde não fazem sentido (nome, telefone)
const MARCACAO = /[<>{}[\]\\`$=;|]/;

export function validarNome(bruto) {
  if (QUEBRA.test(String(bruto ?? ""))) return { erro: "O nome precisa ficar em uma linha só." };
  const valor = limparLinha(bruto);
  if (!valor) return { erro: "Conta pra gente o seu nome." };
  if (tamanho(valor) < LIMITES.nome.min) return { erro: "O nome precisa ter pelo menos 2 letras." };
  if (tamanho(valor) > LIMITES.nome.max) return { erro: `O nome pode ter até ${LIMITES.nome.max} caracteres.` };
  if (MARCACAO.test(valor) || !NOME.test(valor)) {
    return { erro: "Use só letras, espaços, apóstrofo e hífen no nome." };
  }
  return { valor };
}

export function validarEmail(bruto) {
  if (QUEBRA.test(String(bruto ?? ""))) return { erro: "Confira o e-mail: ele precisa ficar em uma linha só." };
  const valor = limparLinha(bruto).replace(/\s/g, "");
  if (!valor) return { erro: "Informe o seu e-mail para a resposta." };
  if (valor.length > LIMITES.email.max) return { erro: `O e-mail pode ter até ${LIMITES.email.max} caracteres.` };
  const arroba = valor.lastIndexOf("@");
  const local = valor.slice(0, arroba);
  const dominio = valor.slice(arroba + 1).toLowerCase();
  if (
    arroba < 1 ||
    local.length > LIMITES.email.local ||
    dominio.length > 253 ||
    !EMAIL_LOCAL.test(local) ||
    !EMAIL_DOMINIO.test(dominio)
  ) {
    return { erro: "Confira o e-mail. Exemplo: nome@exemplo.com.br" };
  }
  return { valor: `${local}@${dominio}` };
}

// Telefone brasileiro, opcional. Fica só com os dígitos (tira +55 colado), aceita
// celular com 11 dígitos, (11) 91234-5678, e fixo com 10, (11) 1234-5678.
// DDD de 11 a 99 sem zero; celular começa com 9; fixo com 2 a 5.
export function soDigitosTelefone(bruto) {
  let digitos = String(bruto ?? "").replace(/\D/g, "");
  if (digitos.length > 11 && digitos.startsWith("55")) digitos = digitos.slice(2);
  return digitos.slice(0, 11);
}

/** Máscara enquanto digita: (11) 91234-5678 ou (11) 1234-5678. */
export function formatarTelefone(bruto) {
  const d = soDigitosTelefone(bruto);
  if (!d) return "";
  if (d.length <= 2) return `(${d}`;
  const ddd = d.slice(0, 2);
  const resto = d.slice(2);
  if (resto.length <= 4) return `(${ddd}) ${resto}`;
  const corte = d.length === 11 ? 5 : 4;
  return `(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}`;
}

export function validarTelefone(bruto) {
  const texto = String(bruto ?? "");
  if (QUEBRA.test(texto)) return { erro: "O telefone precisa ficar em uma linha só." };
  const valor = limparLinha(texto);
  if (!valor) return { valor: "" };
  if (valor.length > LIMITES.telefone.max || !/^\+?[\d\s().-]+$/.test(valor)) {
    return { erro: "Use só números no telefone. Ex.: (11) 91234-5678" };
  }
  let d = valor.replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  const celular = /^[1-9]{2}9\d{8}$/.test(d);
  const fixo = /^[1-9]{2}[2-5]\d{7}$/.test(d);
  if (!celular && !fixo) return { erro: "Informe um celular com DDD. Ex.: (11) 91234-5678" };
  return { valor: formatarTelefone(d) };
}

export function validarMensagem(bruto, { min = LIMITES.mensagem.min, max = LIMITES.mensagem.max, opcional = false } = {}) {
  const valor = limparTexto(bruto);
  if (!valor) return opcional ? { valor: "" } : { erro: "Escreva a sua mensagem." };
  if (!opcional && tamanho(valor) < min) return { erro: `Escreva um pouco mais: pelo menos ${min} caracteres.` };
  if (tamanho(valor) > max) return { erro: `A mensagem pode ter até ${max} caracteres (agora tem ${tamanho(valor)}).` };
  return { valor };
}

/** Valor que precisa ser exatamente um da lista (select, rádio, caixa marcada). */
export function validarOpcao(bruto, opcoes, { opcional = false, erro = "Escolha uma das opções." } = {}) {
  const valor = limparLinha(bruto);
  if (!valor && opcional) return { valor: "" };
  return opcoes.includes(valor) ? { valor } : { erro };
}

/**
 * Formulário de e-mail (Netlify Forms). Recebe pares [nome, valor] (FormData ou
 * URLSearchParams) e devolve { ok, dados, erros }, com erros por campo.
 * `servidor: true` também recusa campos fora da lista e o robô do honeypot.
 */
export function validarContatoEmail(entradas, { servidor = false } = {}) {
  const valores = new Map();
  const erros = {};
  for (const [chave, valor] of entradas) {
    if (typeof valor !== "string") {
      erros._envio = "Este formulário não aceita arquivos.";
      continue;
    }
    if (servidor && !CAMPOS_EMAIL.includes(chave)) {
      erros._envio = "O envio trouxe um campo que o formulário não tem.";
      continue;
    }
    // form-name pode vir duas vezes igual (o Netlify acrescenta o seu ao publicar)
    if (valores.has(chave) && !(chave === "form-name" && valores.get(chave) === valor)) {
      erros._envio = "O envio trouxe um campo repetido.";
    }
    valores.set(chave, valor);
  }

  if (servidor) {
    if (valores.get("form-name") !== "contato") erros._envio = "Formulário desconhecido.";
    if (valores.has("subject") && valores.get("subject") !== ASSUNTO_NOTIFICACAO) erros._envio = "Assunto alterado.";
    if (valores.get("empresa")) erros._envio = "Envio recusado."; // honeypot: só robô preenche
  }

  const dados = {};
  const regras = {
    nome: () => validarNome(valores.get("nome")),
    telefone: () => validarTelefone(valores.get("telefone")),
    email: () => validarEmail(valores.get("email")),
    assunto: () => validarOpcao(valores.get("assunto"), ASSUNTOS, { erro: "Escolha um assunto da lista." }),
    mensagem: () => validarMensagem(valores.get("mensagem")),
    consentimento: () =>
      valores.get("consentimento") === "sim"
        ? { valor: "sim" }
        : { erro: "Para responder, precisamos do seu de acordo com a política de privacidade." },
  };
  for (const [campo, regra] of Object.entries(regras)) {
    const { valor, erro } = regra();
    if (erro) erros[campo] = erro;
    else dados[campo] = valor;
  }
  return { ok: Object.keys(erros).length === 0, dados, erros };
}

/** Formulário do WhatsApp (só no navegador: monta o texto e abre o wa.me). */
export function validarAgendamento(entradas, servicosValidos) {
  const valores = new Map();
  const servicos = [];
  for (const [chave, valor] of entradas) {
    if (chave === "servico") servicos.push(valor);
    else valores.set(chave, valor);
  }
  const erros = {};
  const dados = {};

  const nome = validarNome(valores.get("nome"));
  if (nome.erro) erros.nome = nome.erro;
  else dados.nome = nome.valor;

  const escolhidos = [...new Set(servicos.map(limparLinha))];
  if (!escolhidos.length) erros.servico = "Escolha pelo menos um serviço.";
  else if (!escolhidos.every((s) => servicosValidos.includes(s))) erros.servico = "Escolha os serviços da lista.";
  else dados.servicos = escolhidos;

  const dia = validarOpcao(valores.get("dia"), DIAS, { opcional: true, erro: "Escolha um dia da lista." });
  if (dia.erro) erros.dia = dia.erro;
  else dados.dia = dia.valor;

  const periodo = validarOpcao(valores.get("periodo"), PERIODOS, { opcional: true, erro: "Escolha um período da lista." });
  if (periodo.erro) erros.periodo = periodo.erro;
  else dados.periodo = periodo.valor;

  const obs = validarMensagem(valores.get("mensagem"), { max: LIMITES.observacao.max, opcional: true });
  if (obs.erro) erros.mensagem = obs.erro;
  else dados.mensagem = obs.valor;

  return { ok: Object.keys(erros).length === 0, dados, erros };
}

// Ponto de partida da página Localização. Se a pessoa digita números, é um CEP
// (8 dígitos, máscara 00000-000); com letras, é um endereço (4 a 200 caracteres,
// em uma linha, sem sinais de código). O valor só vai para o Google codificado na URL.
const CEP_PARCIAL = /^\d[\d.\s-]*$/;

/** Máscara enquanto digita, só quando o campo tem cara de CEP. */
export function formatarCep(bruto) {
  const texto = String(bruto ?? "");
  if (!CEP_PARCIAL.test(texto.trim())) return texto;
  const d = texto.replace(/\D/g, "").slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

export function validarOrigem(bruto) {
  if (QUEBRA.test(String(bruto ?? ""))) return { erro: "Digite o endereço em uma linha só." };
  const valor = limparLinha(bruto);
  if (!valor) return { erro: "Digite um CEP, endereço, bairro ou estação para abrir a rota." };
  if (CEP_PARCIAL.test(valor)) {
    const d = valor.replace(/\D/g, "");
    if (d.length !== 8 || /^0{5}/.test(d)) return { erro: "O CEP tem 8 números. Ex.: 07145-270" };
    return { valor: `${d.slice(0, 5)}-${d.slice(5)}`, cep: true };
  }
  if (tamanho(valor) < LIMITES.origem.min) return { erro: "Digite um pouco mais do endereço: rua e número, bairro ou estação." };
  if (tamanho(valor) > LIMITES.origem.max) return { erro: `O endereço pode ter até ${LIMITES.origem.max} caracteres.` };
  if (/[<>{}[\]\\`$=;|]/.test(valor) || !/\p{L}/u.test(valor)) {
    return { erro: "Use só letras, números e a pontuação normal de endereço." };
  }
  return { valor };
}
