// POST /api/rotas — calcula rotas de transporte público e carro até o estúdio
// usando a Google Routes API. A chave fica SÓ aqui, na variável de ambiente
// GOOGLE_MAPS_API_KEY do Netlify (escopo: Functions). Sem a chave, responde
// 503 e a página cai para os links do Google Maps, que funcionam sem API.
import type { Config, Context } from "@netlify/functions";
import { validarOrigem } from "../../src/assets/js/modules/validacao.js";

const DESTINATION = "Rua Fluorita, 368 - Invernada, Guarulhos - SP, 07145-270";
const ENDPOINT = "https://routes.googleapis.com/directions/v2:computeRoutes";

const TRANSIT_FIELDS = [
  "routes.localizedValues",
  "routes.distanceMeters",
  "routes.legs.steps.travelMode",
  "routes.legs.steps.distanceMeters",
  "routes.legs.steps.staticDuration",
  "routes.legs.steps.localizedValues",
  "routes.legs.steps.transitDetails",
  "routes.legs.localizedValues",
].join(",");
const DRIVE_FIELDS = "routes.localizedValues,routes.distanceMeters,routes.description";

const VEHICLES: Record<string, string> = {
  BUS: "Ônibus", INTERCITY_BUS: "Ônibus intermunicipal", TROLLEYBUS: "Trólebus",
  SUBWAY: "Metrô", METRO_RAIL: "Metrô", HEAVY_RAIL: "Trem", COMMUTER_TRAIN: "Trem",
  RAIL: "Trem", TRAM: "VLT", LIGHT_RAIL: "VLT", SHARE_TAXI: "Lotação", FERRY: "Balsa",
};

type Origin = { address: string } | { location: { latLng: { latitude: number; longitude: number } } };

export default async (req: Request, context: Context) => {
  const key = Netlify.env.get("GOOGLE_MAPS_API_KEY");
  if (!key) return json({ error: "indisponivel", fallback: true }, 503);

  if (!sameSite(req)) return json({ error: "origem_invalida" }, 403);
  // corpo pequeno e em JSON: um endereço ou duas coordenadas não passam de 4 KB
  if (Number(req.headers.get("content-length") || 0) > 4096) return json({ error: "requisicao_grande" }, 413);
  if (!(req.headers.get("content-type") || "").includes("application/json")) return json({ error: "formato_invalido" }, 415);

  let body: { origem?: unknown; lat?: unknown; lng?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "requisicao_invalida" }, 400);
  }

  const origin = parseOrigin(body);
  if (!origin) return json({ error: "endereco_invalido" }, 422);

  try {
    const [transit, drive] = await Promise.all([
      compute(key, origin, "TRANSIT", TRANSIT_FIELDS),
      compute(key, origin, "DRIVE", DRIVE_FIELDS),
    ]);
    const transitRoutes = (transit.routes ?? []).slice(0, 3).map(summarizeTransit);
    const driveRoute = drive.routes?.[0];
    if (!transitRoutes.length && !driveRoute) return json({ error: "sem_rota" }, 404);

    return json({
      transit: transitRoutes,
      drive: driveRoute
        ? {
            duration: driveRoute.localizedValues?.duration?.text,
            distance: driveRoute.localizedValues?.distance?.text,
            via: driveRoute.description,
          }
        : null,
    });
  } catch (error) {
    console.error("rotas:", error);
    return json({ error: "falha_google", fallback: true }, 502);
  }
};

export const config: Config = {
  path: "/api/rotas",
  method: "POST",
  rateLimit: { windowLimit: 15, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

// ------------------------------------------------------------------ helpers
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

function parseOrigin(body: { origem?: unknown; lat?: unknown; lng?: unknown }): Origin | null {
  const lat = Number(body.lat);
  const lng = Number(body.lng);
  if (Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
    return { location: { latLng: { latitude: lat, longitude: lng } } };
  }
  if (typeof body.origem !== "string" || body.origem.length > 1000) return null;
  // mesmas regras do navegador: CEP com 8 dígitos ou endereço de 4 a 200 caracteres
  const { valor: address, erro } = validarOrigem(body.origem);
  if (erro || !address) return null;
  // ajuda o Google a resolver endereços curtos ("Rua X, 10") na região certa
  const withRegion = /guarulhos|s[aã]o paulo|\bsp\b|\d{5}-?\d{3}/i.test(address)
    ? address
    : `${address}, Guarulhos - SP`;
  return { address: withRegion };
}

async function compute(key: string, origin: Origin, mode: "TRANSIT" | "DRIVE", fields: string) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    signal: AbortSignal.timeout(9000),
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": fields,
    },
    body: JSON.stringify({
      origin,
      destination: { address: DESTINATION },
      travelMode: mode,
      ...(mode === "TRANSIT"
        ? { computeAlternativeRoutes: true }
        : { routingPreference: "TRAFFIC_AWARE" }),
      languageCode: "pt-BR",
      regionCode: "BR",
      units: "METRIC",
    }),
  });
  if (!res.ok) throw new Error(`${mode} ${res.status} ${await res.text()}`);
  return res.json();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function summarizeTransit(route: any) {
  const steps: Array<Record<string, unknown>> = [];
  let walkSeconds = 0;
  let walkMeters = 0;

  const flushWalk = () => {
    if (!walkSeconds) return;
    steps.push({
      type: "walk",
      minutes: Math.max(1, Math.round(walkSeconds / 60)),
      meters: walkMeters,
    });
    walkSeconds = 0;
    walkMeters = 0;
  };

  for (const step of route.legs?.[0]?.steps ?? []) {
    if (step.travelMode === "TRANSIT" && step.transitDetails) {
      flushWalk();
      const t = step.transitDetails;
      const line = t.transitLine ?? {};
      const type = line.vehicle?.type ?? "BUS";
      steps.push({
        type: "transit",
        vehicle: type,
        vehicleName: VEHICLES[type] ?? line.vehicle?.name?.text ?? "Transporte",
        line: line.nameShort || line.name,
        lineName: line.nameShort ? line.name : undefined,
        color: line.color,
        textColor: line.textColor,
        headsign: t.headsign,
        from: t.stopDetails?.departureStop?.name,
        to: t.stopDetails?.arrivalStop?.name,
        departure: t.localizedValues?.departureTime?.time?.text,
        arrival: t.localizedValues?.arrivalTime?.time?.text,
        stops: t.stopCount,
      });
    } else {
      walkSeconds += parseInt(step.staticDuration ?? "0", 10);
      walkMeters += step.distanceMeters ?? 0;
    }
  }
  flushWalk();

  const transitSteps = steps.filter((s) => s.type === "transit");
  return {
    duration: route.localizedValues?.duration?.text ?? route.localizedValues?.staticDuration?.text,
    distance: route.localizedValues?.distance?.text,
    departure: transitSteps[0]?.departure,
    arrival: (transitSteps.at(-1) as { arrival?: string } | undefined)?.arrival,
    summary: transitSteps.map((s) => `${s.vehicleName} ${s.line ?? ""}`.trim()).join(" → "),
    steps,
  };
}
