import { track } from "./tracking.js";
import { formatarTelefone, validarAgendamento, validarContatoEmail } from "./validacao.js";

// Erros por campo, acessíveis (spec seguranca-forms-01, R4): cada campo tem um
// <p data-erro="nome"> ligado por aria-describedby; o campo inválido ganha
// aria-invalid="true" e o primeiro deles recebe o foco. Tudo com textContent:
// nada digitado vira HTML.
function mostrarErros(form, erros) {
  let primeiro = null;
  for (const box of form.querySelectorAll("[data-erro]")) {
    const campo = box.dataset.erro;
    const mensagem = erros[campo];
    box.textContent = mensagem || "";
    box.hidden = !mensagem;
    const alvo = form.elements[campo];
    const elementos = alvo instanceof RadioNodeList ? [...alvo] : alvo ? [alvo] : [];
    for (const el of elementos) {
      if (mensagem) el.setAttribute("aria-invalid", "true");
      else el.removeAttribute("aria-invalid");
    }
    if (mensagem && !primeiro) primeiro = elementos[0];
  }
  return primeiro;
}

// Depois da primeira tentativa, o erro some assim que a pessoa corrige o campo.
function revalidarAoEditar(form, validar) {
  let tentou = false;
  const atualizar = () => tentou && mostrarErros(form, validar().erros);
  form.addEventListener("input", atualizar);
  form.addEventListener("change", atualizar);
  return () => (tentou = true);
}

// Formulário 1 (prioridade): monta a mensagem e abre o WhatsApp.
// Não passa por servidor: o texto vai codificado no endereço do wa.me.
export function initWhatsappForm() {
  const form = document.querySelector("[data-whatsapp-form]");
  if (!form) return;
  const servicosValidos = [...form.querySelectorAll("[name=servico]")].map((input) => input.value);
  const validar = () => validarAgendamento(new FormData(form), servicosValidos);
  const marcarTentativa = revalidarAoEditar(form, validar);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    marcarTentativa();
    const { ok, dados, erros } = validar();
    const primeiro = mostrarErros(form, erros);
    if (!ok) return primeiro?.focus();

    const lines = [`Olá! Meu nome é ${dados.nome}.`, `Gostaria de agendar: ${dados.servicos.join(", ")}.`];
    if (dados.dia || dados.periodo) lines.push(`Melhor horário: ${[dados.dia, dados.periodo].filter(Boolean).join(" · ")}`);
    if (dados.mensagem) lines.push(`Obs.: ${dados.mensagem}`);
    lines.push("", "(Mensagem enviada pelo site)");

    const url = `https://wa.me/${form.dataset.number}?text=${encodeURIComponent(lines.join("\n"))}`;
    track("agendamento_whatsapp", { local: "formulario-contato", servicos: dados.servicos.join(", ") });
    // com "noopener" o window.open sempre devolve null e a página atual também mudaria:
    // abre a aba e corta o vínculo à mão; se o navegador bloquear, segue na mesma aba
    const aba = window.open(url, "_blank");
    if (aba) aba.opener = null;
    else window.location.href = url;
  });
}

// Formulário 2: e-mail pelo Netlify Forms. O servidor (edge function
// validar-contato) confere tudo de novo antes de aceitar o envio.
export function initEmailForm() {
  const form = document.querySelector("[data-email-form]");
  if (!form) return;
  const status = form.querySelector("[data-form-status]");
  const button = form.querySelector("button[type=submit]");
  const validar = () => validarContatoEmail(new FormData(form));
  const marcarTentativa = revalidarAoEditar(form, validar);

  // máscara do telefone: (11) 91234-5678 enquanto digita ou cola (tira o +55)
  const telefone = form.elements.telefone;
  telefone?.addEventListener("input", () => {
    const formatado = formatarTelefone(telefone.value);
    if (formatado !== telefone.value) telefone.value = formatado;
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    marcarTentativa();
    const { ok, dados, erros } = validar();
    const primeiro = mostrarErros(form, erros);
    if (!ok) {
      setStatus(status, "erro", "Confira os campos marcados.");
      return primeiro?.focus();
    }
    status.classList.add("hidden");
    button.disabled = true;
    button.textContent = "Enviando…";

    // envia os valores já limpos (sem espaços extras nem caracteres invisíveis)
    const body = new URLSearchParams({
      "form-name": form.getAttribute("name"),
      subject: form.elements.subject.value,
      empresa: form.elements.empresa.value,
      ...dados,
    });
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
        body: body.toString(),
      });
      if (res.status === 422) {
        // o servidor recusou um campo: mostra o motivo dele no campo certo
        const resposta = await res.json().catch(() => ({}));
        mostrarErros(form, resposta.erros || {})?.focus();
        setStatus(status, "erro", "Confira os campos marcados.");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      track("contato_email", { assunto: dados.assunto });
      form.reset();
      setStatus(status, "ok", "Mensagem enviada! Respondemos no e-mail que você informou.");
    } catch {
      setStatus(status, "erro", "Não conseguimos enviar agora. Tente de novo ou chame no WhatsApp.");
    } finally {
      button.disabled = false;
      button.textContent = "Enviar e-mail";
    }
  });
}

function setStatus(box, kind, message) {
  box.textContent = message;
  box.classList.remove("hidden", "bg-rose", "bg-peach");
  box.classList.add(kind === "ok" ? "bg-peach" : "bg-rose");
}
