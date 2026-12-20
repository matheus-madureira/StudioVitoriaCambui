// Função de evento do Netlify: roda sozinha após cada deploy bem-sucedido.
// Em produção, envia as URLs do sitemap ao IndexNow (Bing, Yandex, Seznam,
// Naver…), que passam a reindexar o site em minutos em vez de dias.
// O Google não usa IndexNow: para ele, o sitemap no Search Console basta.

import key from "../../src/_data/indexNowKey.js";

const SITE = "https://studiovitoriacambui.com.br";

export default async (req: Request) => {
  const { payload } = await req.json().catch(() => ({ payload: {} }));
  if (payload?.context && payload.context !== "production") {
    return new Response("ignorado: não é produção");
  }

  const sitemap = await fetch(`${SITE}/sitemap.xml`).then((r) => r.text());
  const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key,
      keyLocation: `${SITE}/${key}.txt`,
      urlList,
    }),
  });
  console.log(`IndexNow: ${res.status} para ${urlList.length} URLs`);
  return new Response(`IndexNow ${res.status}`);
};
