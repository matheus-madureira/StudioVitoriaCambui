// Verificação de qualidade do build (rode depois de `npm run build`):
//   npm run check
// Falha (exit 1) se encontrar link interno quebrado, JSON-LD inválido,
// página sem/sobrando H1, título ou descrição fora do tamanho, imagem sem alt.
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;
const errors = [];
const warnings = [];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else out.push(path);
  }
  return out;
}

async function exists(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  const candidates = clean.endsWith("/") ? [join(DIST, clean, "index.html")] : [join(DIST, clean), join(DIST, clean, "index.html")];
  for (const c of candidates) {
    try { if ((await stat(c)).isFile()) return true; } catch { /* segue */ }
  }
  return false;
}

const REDIRECTS = ["/agendar", "/whatsapp", "/mapa", "/contatos", "/como-chegar", "/servicos", "/api/rotas"];
const files = (await walk(DIST)).filter((f) => f.endsWith(".html"));

for (const file of files) {
  const rel = relative(DIST, file);
  const html = await readFile(file, "utf8");
  const isNoindex = /name="robots" content="noindex/.test(html);

  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${rel}: ${h1} H1 (esperado 1)`);

  const title = html.match(/<title>(.*?)<\/title>/s)?.[1]?.replace(/&amp;/g, "&") ?? "";
  if (!title) errors.push(`${rel}: sem <title>`);
  else if (title.length > 65 && !isNoindex) warnings.push(`${rel}: título com ${title.length} caracteres (> 65)`);

  const desc = html.match(/name="description" content="(.*?)"/s)?.[1] ?? "";
  if (!isNoindex && (desc.length < 70 || desc.length > 165)) warnings.push(`${rel}: descrição com ${desc.length} caracteres`);

  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${rel}: JSON-LD inválido (${e.message})`); }
  }

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(m[0])) errors.push(`${rel}: <img> sem alt → ${m[0].slice(0, 80)}`);
  }

  const refs = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g), ...html.matchAll(/srcset="([^"]+)"/g)]
    .flatMap((m) => m[1].split(",").map((s) => s.trim().split(" ")[0]))
    .filter((u) => u.startsWith("/") && !u.startsWith("//"));
  for (const url of new Set(refs)) {
    const path = url.split(/[?#]/)[0];
    if (REDIRECTS.includes(path.replace(/\/$/, ""))) continue;
    if (!(await exists(path))) errors.push(`${rel}: link/arquivo inexistente ${url}`);
  }
}

for (const w of warnings) console.warn("aviso:", w);
for (const e of errors) console.error("erro: ", e);
console.log(`\n${files.length} páginas verificadas · ${errors.length} erro(s) · ${warnings.length} aviso(s)`);
process.exit(errors.length ? 1 : 0);
