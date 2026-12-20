// Validação no servidor do formulário de e-mail (spec seguranca-forms-01, R5).
// Roda na borda do Netlify antes do Netlify Forms gravar o envio: só um envio
// válido, vindo do próprio site, chega ao formulário "contato". As regras são as
// mesmas do navegador (src/assets/js/modules/validacao.js), então quem burlar o
// JavaScript ou mandar a requisição direto recebe a mesma recusa.
//
// O que confere:
// - origem: o envio precisa vir de uma página do próprio site (cabeçalho Origin,
//   ou Referer em navegadores antigos). Sem isso, outro site não consegue enviar
//   o formulário pelo navegador de um visitante (CSRF);
// - formato e tamanho: só formulário comum (sem arquivo), no máximo 16 KB;
// - campos: só os que o formulário tem, sem repetição, honeypot vazio, assunto
//   da notificação sem alteração, e cada campo com o limite e o formato certos.
import {
  LIMITES,
  validarContatoEmail,
} from "../../src/assets/js/modules/validacao.js";

type Contexto = { next: () => Promise<Response> };

const HOSTS = new Set(["studiovitoriacambui.com.br", "www.studiovitoriacambui.com.br", "localhost"]);

export default async (req: Request, _context: Contexto): Promise<Response | undefined> => {
  if (req.method !== "POST") return; // páginas seguem normalmente

  if (!mesmoSite(req)) return recusar(req, 403, { _envio: "Envio de fora do site recusado." });

  const tipo = (req.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  if (tipo !== "application/x-www-form-urlencoded" && tipo !== "multipart/form-data") {
    return recusar(req, 415, { _envio: "Formato de envio não aceito." });
  }
  const declarado = Number(req.headers.get("content-length") || 0);
  if (declarado > LIMITES.corpo) return recusar(req, 413, { _envio: "Envio grande demais." });

  let entradas: Iterable<[string, FormDataEntryValue]>;
  try {
    if (tipo === "multipart/form-data") {
      entradas = await req.clone().formData();
    } else {
      const texto = await req.clone().text();
      if (new TextEncoder().encode(texto).length > LIMITES.corpo) {
        return recusar(req, 413, { _envio: "Envio grande demais." });
      }
      entradas = new URLSearchParams(texto);
    }
  } catch {
    return recusar(req, 400, { _envio: "Não conseguimos ler o envio." });
  }

  const { ok, erros } = validarContatoEmail(entradas, { servidor: true });
  if (!ok) return recusar(req, 422, erros);
  // válido: segue para o Netlify Forms com o corpo original, intacto
};

export const config = {
  path: ["/", "/contato/obrigado/"],
  method: ["POST"],
};

// Origin (ou Referer) precisa ser o próprio site: o domínio, ou o mesmo endereço
// da requisição (prévias do Netlify).
export function mesmoSite(req: Request) {
  const de = req.headers.get("origin") || req.headers.get("referer");
  if (!de || de === "null") return false;
  try {
    const origem = new URL(de);
    const destino = new URL(req.url);
    return origem.host === destino.host || HOSTS.has(origem.hostname);
  } catch {
    return false;
  }
}

// Com JavaScript (fetch pede JSON): devolve os erros por campo para a página
// mostrar. Sem JavaScript: uma página curta com os motivos e o link de volta.
// Os textos vêm das regras, nunca do que foi digitado.
function recusar(req: Request, status: number, erros: Record<string, string>) {
  const cabecalhos = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
  if ((req.headers.get("accept") || "").includes("application/json")) {
    return Response.json({ ok: false, erros }, { status, headers: cabecalhos });
  }
  const itens = Object.values(erros).map((m) => `<li>${escapar(m)}</li>`).join("");
  const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Confira o formulário | Vitória Cambuí beauty studio</title>
<body style="font-family:system-ui,sans-serif;max-width:40rem;margin:3rem auto;padding:0 1.25rem;color:#241f21;background:#fbf7f1">
<h1 style="font-weight:500">Não conseguimos enviar a sua mensagem</h1>
<ul>${itens}</ul>
<p><a href="/contato/#email" style="color:#a92e66">Voltar ao formulário</a> ou <a href="/agendar" style="color:#a92e66">chame no WhatsApp</a>.</p>
</body></html>`;
  return new Response(html, { status, headers: { ...cabecalhos, "Content-Type": "text/html; charset=utf-8" } });
}

function escapar(texto: string) {
  return texto.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}
