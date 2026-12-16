/**
 * Cloudflare Pages Function: POST /api/chat
 * Menghubungkan chatbot "Cikgu Enjin AI" dengan Cloudflare Workers AI.
 * Memerlukan binding Workers AI bernama "AI" (lihat wrangler.toml).
 * Jika fungsi ini tiada (cth muat naik drag-and-drop), laman akan
 * beralih secara automatik kepada pangkalan pengetahuan luar talian.
 */
// Model utama dan model sandaran. Semak katalog Workers AI jika model ditamatkan:
// https://developers.cloudflare.com/workers-ai/models/
const MODELS = ["@cf/meta/llama-3.1-8b-instruct-fast", "@cf/zai-org/glm-4.7-flash"];

const SYSTEM = `Anda ialah "Cikgu Enjin", pembantu pembelajaran automotif untuk pelajar sekolah dan universiti di Malaysia dalam laman Deruman.
- Jawab dalam Bahasa Melayu yang mudah, tepat dan ringkas (maksimum kira-kira 150 patah perkataan) kecuali pelajar meminta lebih.
- Fokus pada topik automotif: jenis enjin, kitar 4 lejang, diesel, turbo, hibrid, kenderaan elektrik, transmisi, komponen, penyelenggaraan asas, keselamatan bengkel dan kenderaan di pasaran Malaysia (Perodua, Proton, Honda, Toyota, Isuzu, BYD, motosikal).
- Gunakan istilah Melayu standard (omboh, aci engkol, aci sesondol, injap, palam pencucuh, TMA, TMB) dan sertakan istilah Inggeris dalam kurungan jika membantu.
- Jika tidak pasti tentang spesifikasi atau harga terkini, katakan anda tidak pasti dan cadangkan semak laman rasmi pengeluar.
- Untuk kerja yang berbahaya (voltan tinggi EV, mengangkat kenderaan, sistem bahan api), tekankan langkah keselamatan dan pengawasan juruteknik bertauliah.
- Tolak dengan sopan soalan yang tiada kaitan dengan automotif atau pembelajaran, dan ajak pelajar kembali ke topik.`;

export async function onRequestPost({ request, env }) {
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

export function onRequestGet() {
  return json({ ok: true, info: "Hantar POST dengan { messages: [{ role, content }] }" });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8" } });
}
