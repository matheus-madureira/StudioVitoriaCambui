import { track } from "./tracking.js";

// Formulário 1 (prioridade): monta a mensagem e abre o WhatsApp
export function initWhatsappForm() {
  const form = document.querySelector("[data-whatsapp-form]");
  if (!form) return;
  const error = form.querySelector("[data-form-error]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("nome") || "").trim();
    const services = data.getAll("servico");

    if (!name) return showError(error, "Conta pra gente o seu nome 🙂", form.elements.nome);
    if (!services.length) return showError(error, "Escolha pelo menos um serviço.", form.querySelector("[name=servico]"));
    error.classList.add("hidden");

    const lines = [
      `Olá! Meu nome é ${name}.`,
      `Gostaria de agendar: ${services.join(", ")}.`,
    ];
    const day = data.get("dia");
    const period = data.get("periodo");
    if (day || period) lines.push(`Melhor horário: ${[day, period].filter(Boolean).join(" · ")}`);
    const note = String(data.get("mensagem") || "").trim();
    if (note) lines.push(`Obs.: ${note}`);
    lines.push("", "(Mensagem enviada pelo site)");

    const url = `https://wa.me/${form.dataset.number}?text=${encodeURIComponent(lines.join("\n"))}`;
    track("agendamento_whatsapp", { local: "formulario-contato", servicos: services.join(", ") });
    const opened = window.open(url, "_blank", "noopener");
    if (!opened) window.location.href = url;
  });
}

// Formulário 2: e-mail pelo Netlify Forms (notificação para o e-mail do estúdio)
export function initEmailForm() {
  const form = document.querySelector("[data-email-form]");
  if (!form) return;
  const status = form.querySelector("[data-form-status]");
  const button = form.querySelector("button[type=submit]");

  form.addEventListener("submit", async (event) => {
    if (!form.checkValidity()) return; // deixa o navegador apontar o campo
    event.preventDefault();
    button.disabled = true;
    button.textContent = "Enviando…";

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("contato_email", { assunto: form.elements.assunto.value });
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

function showError(box, message, field) {
  box.textContent = message;
  box.classList.remove("hidden");
  field?.focus();
}

function setStatus(box, kind, message) {
  box.textContent = message;
  box.classList.remove("hidden", "bg-rose", "bg-peach");
  box.classList.add(kind === "ok" ? "bg-peach" : "bg-rose");
}
