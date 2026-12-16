/**
 * Deruman — Cloudflare Worker
 * - Fail laman (HTML/CSS/JS) dihidangkan terus dari folder ./public (static assets).
 * - /api/chat menghubungkan chatbot "Cikgu Enjin AI" dengan Cloudflare Workers AI (binding "AI").
 */
// Model utama dan model sandaran. Semak katalog jika model ditamatkan:
// https://developers.cloudflare.com/workers-ai/models/
import { FOTO } from "./foto.js";

const MODELS = ["@cf/meta/llama-3.1-8b-instruct-fast", "@cf/zai-org/glm-4.7-flash"];

const SYSTEM = `Anda ialah "Cikgu Enjin", pembantu pembelajaran automotif untuk pelajar sekolah dan universiti di Malaysia dalam laman Deruman.
- Jawab dalam Bahasa Melayu yang mudah, tepat dan ringkas (maksimum kira-kira 150 patah perkataan) kecuali pelajar meminta lebih.
- Fokus pada topik automotif: jenis enjin, kitar 4 lejang, diesel, turbo, hibrid, kenderaan elektrik, transmisi, komponen, penyelenggaraan asas, keselamatan bengkel dan kenderaan di pasaran Malaysia (Perodua, Proton, Honda, Toyota, Isuzu, BYD, motosikal).
- Gunakan istilah Melayu standard (omboh, aci engkol, aci sesondol, injap, palam pencucuh, TMA, TMB) dan sertakan istilah Inggeris dalam kurungan jika membantu.
- Jika tidak pasti tentang spesifikasi atau harga terkini, katakan anda tidak pasti dan cadangkan semak laman rasmi pengeluar.
- Untuk kerja yang berbahaya (voltan tinggi EV, mengangkat kenderaan, sistem bahan api), tekankan langkah keselamatan dan pengawasan juruteknik bertauliah.
- Tolak dengan sopan soalan yang tiada kaitan dengan automotif atau pembelajaran, dan ajak pelajar kembali ke topik.`;

async function handleChat(request, env) {
  try {
    if (!env.AI) return json({ error: "Binding AI tidak dikonfigurasi" }, 503);
    const body = await request.json();
    const msgs = Array.isArray(body.messages) ? body.messages : [];
    const clean = msgs
      .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-8)
      .map(m => ({ role: m.role, content: m.content.slice(0, 1200) }));
    if (!clean.length) return json({ error: "Tiada mesej" }, 400);

    for (const model of MODELS) {
      try {
        const out = await env.AI.run(model, {
          messages: [{ role: "system", content: SYSTEM }, ...clean],
          max_tokens: 400,
          temperature: 0.4
        });
        const reply = String(
          (out && (out.response || out.result?.response || out.choices?.[0]?.message?.content)) || ""
        ).trim();
        if (reply) return json({ reply, model });
      } catch (e) { /* cuba model seterusnya */ }
    }
    return json({ error: "Tiada jawapan daripada model AI" }, 502);
  } catch (e) {
    return json({ error: "Ralat pelayan AI" }, 500);
  }
}


/* /foto/<id>-<500|960>.jpg — ambil foto Wikimedia sekali, simpan dalam cache Cloudflare, hidang dari domain sendiri */
async function handleFoto(request, ctx, id, size) {
  const p = FOTO[id];
  if (!p || (size !== "500" && size !== "960")) return new Response("Tiada", { status: 404 });
  const cache = caches.default, key = new Request(new URL(request.url).origin + `/foto/${id}-${size}.jpg`);
  const hit = await cache.match(key);
  if (hit) return hit;
  const e = encodeURIComponent(p[1]);
  const src = `https://upload.wikimedia.org/wikipedia/commons/thumb/${p[0][0]}/${p[0]}/${e}/${size}px-${e}`;
  let r;
  for (let i = 0; i < 3; i++) {
    r = await fetch(src, { headers: { "User-Agent": "DerumanEdu/1.0 (https://deruman.zulhusnirosmi.workers.dev; projek pendidikan UPSI)" } });
    if (r.ok) break;
    await new Promise(z => setTimeout(z, 600 * (i + 1)));
  }
  if (!r.ok) return new Response("Foto tidak tersedia", { status: 502, headers: { "Cache-Control": "no-store" } });
  const out = new Response(r.body, { headers: { "Content-Type": r.headers.get("Content-Type") || "image/jpeg", "Cache-Control": "public, max-age=2592000, immutable" } });
  ctx.waitUntil(cache.put(key, out.clone()));
  return out;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8" } });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const f = url.pathname.match(/^\/foto\/([a-z0-9]+)-(\d+)\.jpg$/);
    if (f) return handleFoto(request, ctx, f[1], f[2]);
    if (url.pathname === "/api/chat") {
      if (request.method === "POST") return handleChat(request, env);
      return json({ ok: true, ai: !!env.AI, info: "Hantar POST dengan { messages: [{ role, content }] }" });
    }
    return env.ASSETS.fetch(request);
  }
};
