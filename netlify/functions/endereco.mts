// POST /api/endereco — transforma a localização do aparelho (lat, lng) num endereço
// legível ("Rua X, 123 - Bairro, Guarulhos - SP") para preencher o campo de partida
// da página Localização, onde a pessoa pode corrigir o número ou a rua
// (spec rodape-luxo-01, R3). Usa a Geocoding API do Google com a mesma chave da
// /api/rotas: GOOGLE_MAPS_API_KEY no Netlify (escopo: Functions), com a Geocoding API
// ativada no projeto do Google Cloud. Sem a chave, responde 503 e a página mantém
// "Minha localização atual", que já funciona com o Google Maps.
// Nada é guardado aqui: a função só repassa as coordenadas ao Google e devolve o texto.
import type { Config } from "@netlify/functions";

const ENDPOINT = "https://maps.googleapis.com/maps/api/geocode/json";

export default async (req: Request) => {
  const key = Netlify.env.get("GOOGLE_MAPS_API_KEY");
  if (!key) return json({ error: "indisponivel", fallback: true }, 503);
  if (!sameSite(req)) return json({ error: "origem_invalida" }, 403);

  let body: { lat?: unknown; lng?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "requisicao_invalida" }, 400);
  }
  const lat = Number(body.lat);
  const lng = Number(body.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return json({ error: "coordenadas_invalidas" }, 422);
  }

  const url = new URL(ENDPOINT);
  url.search = new URLSearchParams({
    latlng: `${lat.toFixed(5)},${lng.toFixed(5)}`,
    language: "pt-BR",
    region: "br",
    result_type: "street_address|premise|route",
    key,
  }).toString();

  try {
    const res = await fetch(url);
    const data = await res.json();
    const result = data.results?.[0];
    if (data.status !== "OK" || !result) return json({ error: "sem_endereco" }, 404);
    return json({ endereco: format(result.address_components ?? []) || result.formatted_address });
  } catch {
    return json({ error: "falha" }, 502);
  }
};

type Component = { long_name: string; short_name: string; types: string[] };

// "Rua X, 123 - Bairro, Cidade - UF", no formato que a pessoa costuma digitar
function format(components: Component[]) {
  const get = (type: string, short = false) => {
    const c = components.find((item) => item.types.includes(type));
    return c ? (short ? c.short_name : c.long_name) : "";
  };
  const rua = get("route");
  if (!rua) return "";
  const numero = get("street_number");
  const bairro = get("sublocality_level_1") || get("sublocality") || get("neighborhood");
  const cidade = get("administrative_area_level_2") || get("locality");
  const uf = get("administrative_area_level_1", true);
  const linha = [numero ? `${rua}, ${numero}` : rua, bairro].filter(Boolean).join(" - ");
  const local = [cidade, uf].filter(Boolean).join(" - ");
  return local ? `${linha}, ${local}` : linha;
}

export const config: Config = {
  path: "/api/endereco",
  method: "POST",
  rateLimit: { windowLimit: 15, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

function sameSite(req: Request) {
  const from = req.headers.get("origin") || req.headers.get("referer");
  if (!from) return false;
  try {
    const host = new URL(from).hostname;
    return (
      host === "studiovitoriacambui.com.br" ||
      host === "www.studiovitoriacambui.com.br" ||
      host.endsWith("--studiovitoriacambui.netlify.app") ||
      host === "studiovitoriacambui.netlify.app" ||
      host === "localhost"
    );
  } catch {
    return false;
  }
}
