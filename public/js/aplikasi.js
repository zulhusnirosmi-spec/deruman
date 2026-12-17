/* =========================================================
   Deruman — aplikasi pembelajaran utama (index.html)
   Pentas 3D (kit3d.js) · 8 bab · panel Gambaran / Komponen /
   Langkah / Uji · tetapan · chatbot Cikgu Enjin AI.
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const kurangSistem = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BABS = window.BAB, SEMUA = window.PELAJARAN.filter(p => BABS.some(b => b.id === p.bab));
  SEMUA.sort((a, b) => BABS.findIndex(x => x.id === a.bab) - BABS.findIndex(x => x.id === b.bab));

  /* ---- simpanan ---- */
  const KUNCI = "deruman.v1", KUNCI_B = "deruman.belajar", KUNCI_T = "deruman.tetapan";
  const baca = (k, d) => { try { return Object.assign({}, d, JSON.parse(localStorage.getItem(k) || "{}")); } catch (e) { return Object.assign({}, d); } };
  const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let S = baca(KUNCI, { xp: 0 }), PR = baca(KUNCI_B, { siap: {}, markah: {} });
  const TET = baca(KUNCI_T, { label: true, grid: true, pusing: false, kurang: kurangSistem });
  if (!S.visited) S.visited = [];
  ["home", "belajar"].forEach(v => { if (!S.visited.includes(v)) S.visited.push(v); }); simpan(KUNCI, S);
  const papXP = () => { $("#xp b").textContent = S.xp || 0; };
  papXP();

  /* ---- pentas ---- */
  const host = $("#pentas3d");
  const ada3D = window.Kit3D && Kit3D.sokong();
  let pentas = null;
  if (ada3D) {
    try { pentas = Kit3D.Pentas(host, { onPilih: id => pilihBahagian(id && id === pilih ? null : id) }); }
    catch (e) { pentas = null; }
  }
  if (pentas) pentas.tetapan(TET);
  const svg2d = $("#adegan2d");

  /* ---- keadaan ---- */
  let P = null, adegan = null, adegan2 = null, tab = "gambaran";
  let theta = 0, masa = 0, main = !TET.kurang, perlahan = false;
  let jarak = null, langkahAktif = -1, keadaan = {}, pilih = null;

  function muat(id, kekalTab) {
    P = SEMUA.find(p => p.id === id) || SEMUA[0];
    if (location.hash.slice(1) !== P.id) history.replaceState(null, "", "#" + P.id);
    document.title = P.tajuk + " — Deruman";
    keadaan = Object.assign({}, P.adegan);
    theta = P.adegan.mula ?? 0; jarak = null; langkahAktif = -1; pilih = null; masa = 0;
    setPerlahan(false);
    if (pentas && window.ADEGAN3D[P.adegan.jenis]) {
      host.classList.remove("tiada3d");
      adegan = pentas.muat(window.ADEGAN3D[P.adegan.jenis], P.adegan, P.komponen);
      svg2d.hidden = true; adegan2 = null;
    } else {
      adegan = null; host.classList.add("tiada3d");
      while (svg2d.firstChild) svg2d.removeChild(svg2d.firstChild);
      if (P.adegan2d && window.Adegan) { svg2d.hidden = false; adegan2 = Adegan[P.adegan2d.jenis](svg2d, P.adegan2d); $("#nota3d").hidden = true; }
      else { svg2d.hidden = true; adegan2 = null; $("#nota3d").hidden = false; }
    }
    $("#tajuk").textContent = P.tajuk;
    $("#petunjuk").innerHTML = (P.petunjuk || []).map(([c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join("");
    $("#petunjuk").hidden = !(P.petunjuk || []).length;
    tutupInfo();
    if (!kekalTab) tukarTab("gambaran"); else lukisTab();
    lukisJalur(); kedudukan(); lukisSatu(0);
    tutupMenu();
  }

  /* ---- tab ---- */
  function tukarTab(t) {
    tab = t;
    $$(".bel-tab button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === t));
    lukisTab(); $("#isi").scrollTop = 0;
  }
  $$(".bel-tab button").forEach(b => b.addEventListener("click", () => tukarTab(b.dataset.tab)));

  function rajah(r) {
    if (r.jenis === "jadual") {
      return `<figure class="rajah"><figcaption class="rajah-tajuk">${r.tajuk}</figcaption><div class="rajah-jadual"><table><thead><tr>${r.kepala.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${r.baris.map(b => `<tr>${b.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>${r.nota ? `<p class="rajah-nota">${r.nota}</p>` : ""}</figure>`;
    }
    if (r.jenis === "lejang4") {
      return `<figure class="rajah"><figcaption class="rajah-tajuk">${r.tajuk || "Empat lejang"}</figcaption><div class="rajah-empat" data-enjin="${r.enjin || "petrol"}"></div><p class="rajah-nota">${r.nota || ""}</p></figure>`;
    }
    if (r.jenis === "langkah") {
      return `<figure class="rajah"><figcaption class="rajah-tajuk">${r.tajuk}</figcaption><ol class="rajah-aliran">${r.item.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ol>${r.nota ? `<p class="rajah-nota">${r.nota}</p>` : ""}</figure>`;
    }
    return "";
  }
  function lukisEmpat(el) {
    if (!window.Adegan) return;
    const enjin = el.dataset.enjin, nama = [["Sedutan", "masuk", 95], ["Mampatan", "mampat", 300], ["Kuasa", "letup", 368], ["Ekzos", "keluar", 630]];
    el.innerHTML = nama.map(([n, s], i) => `<div><svg viewBox="-4 -24 468 528" role="img" aria-label="Lejang ${i + 1}: ${n}"></svg><b>${i + 1} · ${n}</b><small>${s}</small></div>`).join("");
    $$("svg", el).forEach((s, i) => { const a = Adegan.silinder(s, { enjin }); a.lukis(nama[i][2], 0, {}); s.querySelectorAll("text").forEach(t => t.remove()); });
  }

  function lukisTab() {
    const isi = $("#isi");
    if (tab === "gambaran") {
      const g = P.gambaran.map((t, i) => `<p>${t}</p>` + ((P.rajah || []).filter(r => (r.selepas ?? 0) === i).map(rajah).join(""))).join("");
      isi.innerHTML = `<p class="bel-cangkuk">${P.cangkuk}</p>` + g +
        (P.fakta ? `<div class="bel-fakta"><b>Tahukah anda?</b><span>${P.fakta}</span></div>` : "") +
        (P.amaran ? `<div class="bel-amaran"><b>Keselamatan</b><span>${P.amaran}</span></div>` : "") +
        `<p class="bel-nota">Seret untuk memusing model 3D. Tekan mana-mana komponen untuk mengetahui fungsinya.</p>`;
      $$(".rajah-empat", isi).forEach(lukisEmpat);
    } else if (tab === "komponen") {
      isi.innerHTML = `<ul class="bel-komp">` + P.komponen.map(([id, n, d]) =>
        `<li><button type="button" data-part="${id}" aria-pressed="${pilih === id}"><i></i><b>${n}</b><span>${d}</span></button></li>`).join("") + `</ul>`;
      $$("button", isi).forEach(b => b.addEventListener("click", () => pilihBahagian(pilih === b.dataset.part ? null : b.dataset.part)));
    } else if (tab === "langkah") {
      isi.innerHTML = `<ol class="bel-langkah">` + P.langkah.map((L, i) =>
        `<li><button type="button" data-i="${i}" aria-pressed="${langkahAktif === i}"><span class="no">${i + 1}</span><b>${L.t}</b><span>${L.d}</span></button></li>`).join("") + `</ol>` +
        `<p class="bel-nota">Tekan satu langkah untuk melihatnya dalam animasi. Tekan sekali lagi untuk kembali ke kitar penuh.</p>`;
      $$("button", isi).forEach(b => b.addEventListener("click", () => fokusLangkah(+b.dataset.i === langkahAktif ? -1 : +b.dataset.i)));
    } else lukisUji();
  }

  /* ---- pilih komponen ---- */
  const komp = id => P.komponen.find(k => k[0] === id);
  function pilihBahagian(id) {
    if (id && !komp(id)) id = null;
    pilih = id;
    if (id) { langkahAktif = -1; jarak = null; keadaan = Object.assign({}, P.adegan); }
    if (pentas && adegan) pentas.fokus({ pilih: id, sorot: [] });
    const k = id && komp(id);
    if (k) bukaInfo(k[1], k[2]); else tutupInfo();
    if (tab === "komponen" || tab === "langkah") lukisTab();
  }
  function bukaInfo(n, d) { const b = $("#info"); b.hidden = false; $("b", b).textContent = n; $("p", b).textContent = d; }
  function tutupInfo() { $("#info").hidden = true; }
  $(".bel-info-tutup").addEventListener("click", () => pilihBahagian(null));

  /* ---- fokus langkah ---- */
  function fokusLangkah(i) {
    langkahAktif = i; pilih = null; tutupInfo();
    keadaan = Object.assign({}, P.adegan);
    if (i < 0) { jarak = null; if (pentas && adegan) pentas.fokus({ pilih: null, sorot: [] }); }
    else {
      const L = P.langkah[i];
      Object.assign(keadaan, L);
      jarak = L.jarak || null; if (jarak) theta = jarak[0];
      setPerlahan(!!L.perlahan);
      if (pentas && adegan) pentas.fokus({ pilih: null, sorot: L.bahagian || [] });
      main = true; ikonMain();
    }
    if (tab === "langkah") lukisTab();
  }

  /* ---- uji ---- */
  function lukisUji() {
    const isi = $("#isi"), jaw = {};
    isi.innerHTML = P.uji.map((q, i) => {
      const susun = q[1].map((t, k) => ({ t, k })).sort(() => Math.random() - 0.5);
      return `<div class="bel-soalan" data-q="${i}"><h3>${i + 1}. ${q[0]}</h3><div class="bel-pilihan">` +
        susun.map(o => `<button type="button" data-k="${o.k}">${o.t}</button>`).join("") + `</div><p class="bel-sebab" hidden></p></div>`;
    }).join("") + `<div id="markah"></div>`;
    $$(".bel-soalan", isi).forEach(box => {
      const i = +box.dataset.q;
      $$("button", box).forEach(b => b.addEventListener("click", () => {
        if (jaw[i] != null) return;
        const betul = b.dataset.k === "0"; jaw[i] = betul;
        $$("button", box).forEach(x => { x.disabled = true; if (x.dataset.k === "0") x.classList.add("betul"); });
        if (!betul) b.classList.add("salah");
        const s = $(".bel-sebab", box); s.hidden = false;
        s.innerHTML = `<b>${betul ? "Tepat!" : "Belum tepat."}</b> ${P.uji[i][2]}`;
        if (Object.keys(jaw).length === P.uji.length) tamat(jaw);
      }));
    });
  }
  function tamat(jaw) {
    const betul = Object.values(jaw).filter(Boolean).length, n = P.uji.length, lama = PR.markah[P.id] || 0;
    let xp = 0;
    if (betul > lama) { xp = (betul - lama) * 10; PR.markah[P.id] = betul; S = baca(KUNCI, { xp: 0 }); S.xp = (S.xp || 0) + xp; simpan(KUNCI, S); papXP(); }
    PR.siap[P.id] = true; simpan(KUNCI_B, PR); lukisJalur();
    $("#markah").innerHTML = `<div class="bel-markah">${betul} daripada ${n} betul${xp ? ` · +${xp} XP` : ""}<small>${betul === n ? "Hebat! Teruskan ke pelajaran seterusnya." : "Cuba lagi untuk mendapatkan markah penuh."}</small></div><button type="button" class="bel-btn" id="cuba-lagi">Cuba lagi</button>`;
    $("#cuba-lagi").addEventListener("click", lukisUji);
  }

  /* ---- jalur pelajaran, menu bab & navigasi ---- */
  const dalamBab = b => SEMUA.filter(p => p.bab === b);
  function lukisJalur() {
    const bab = BABS.find(b => b.id === P.bab), nb = BABS.indexOf(bab) + 1;
    $("#btn-bab .n").textContent = nb; $("#btn-bab .t").textContent = bab.nama;
    const senarai = dalamBab(P.bab);
    $("#senarai").innerHTML = senarai.map((p, i) => `<li><button type="button" data-id="${p.id}" aria-current="${p.id === P.id}" class="${PR.siap[p.id] ? "siap" : ""}" aria-label="Pelajaran ${i + 1}: ${p.tajuk}"><span class="no">${PR.siap[p.id] ? "✓" : i + 1}</span><span class="t">${p.tajuk}</span><span class="s">${p.komponen.length} komponen</span></button></li>`).join("");
    $$("#senarai button").forEach(b => b.addEventListener("click", () => muat(b.dataset.id)));
    const aktif = $("#senarai [aria-current='true']"); if (aktif) aktif.scrollIntoView({ block: "nearest", inline: "nearest" });
    $("#menu-bab ol").innerHTML = BABS.map((b, i) => {
      const s = dalamBab(b.id), siap = s.filter(p => PR.siap[p.id]).length;
      return `<li><button type="button" data-b="${b.id}" aria-current="${b.id === P.bab}"><span class="n">${i + 1}</span><span><b>${b.nama}</b><small>${s.length} pelajaran · ${siap} selesai</small></span></button></li>`;
    }).join("");
    $$("#menu-bab button").forEach(b => b.addEventListener("click", () => muat(dalamBab(b.dataset.b)[0].id)));
  }
  function kedudukan() {
    const s = dalamBab(P.bab), i = s.indexOf(P), j = SEMUA.indexOf(P);
    $("#kedudukan").innerHTML = `<span>${BABS.find(b => b.id === P.bab).nama}</span> <i aria-hidden="true">›</i> Pelajaran ${i + 1} daripada ${s.length}`;
    $("#sebelum").disabled = j === 0; $("#seterusnya").disabled = j === SEMUA.length - 1;
  }
  $("#sebelum").addEventListener("click", () => { const j = SEMUA.indexOf(P); if (j > 0) muat(SEMUA[j - 1].id); });
  $("#seterusnya").addEventListener("click", () => { const j = SEMUA.indexOf(P); if (j < SEMUA.length - 1) muat(SEMUA[j + 1].id); });
  $("#jalur-kiri").addEventListener("click", () => $("#senarai").scrollBy({ left: -240, behavior: "smooth" }));
  $("#jalur-kanan").addEventListener("click", () => $("#senarai").scrollBy({ left: 240, behavior: "smooth" }));
  window.addEventListener("hashchange", () => { const id = location.hash.slice(1); if (P && id !== P.id && SEMUA.some(p => p.id === id)) muat(id); });

  /* ---- menu timbul (bab, tetapan) ---- */
  function bukaMenu(id, btn) {
    const m = $(id), buka = m.hidden;
    tutupMenu(); if (!buka) return;
    m.hidden = false; btn.setAttribute("aria-expanded", "true");
    const f = $("button, input", m); f && f.focus();
  }
  function tutupMenu() { ["#menu-bab", "#menu-tetapan"].forEach(i => $(i).hidden = true); $$("[aria-haspopup]").forEach(b => b.setAttribute("aria-expanded", "false")); }
  $("#btn-bab").addEventListener("click", e => { e.stopPropagation(); bukaMenu("#menu-bab", e.currentTarget); });
  $("#btn-tetapan").addEventListener("click", e => { e.stopPropagation(); bukaMenu("#menu-tetapan", e.currentTarget); });
  document.addEventListener("click", e => { if (!e.target.closest(".menu-timbul")) tutupMenu(); });

  /* ---- tetapan ---- */
  $$("#menu-tetapan input").forEach(i => {
    i.checked = !!TET[i.name];
    i.addEventListener("change", () => { TET[i.name] = i.checked; simpan(KUNCI_T, TET); if (pentas) pentas.tetapan(TET); if (i.name === "kurang" && i.checked) { main = false; ikonMain(); } });
  });
  $("#set-semula").addEventListener("click", () => {
    if (!confirm("Padam semua kemajuan pelajaran dan XP pada peranti ini?")) return;
    PR = { siap: {}, markah: {} }; simpan(KUNCI_B, PR); S = baca(KUNCI, { xp: 0 }); S.xp = 0; simpan(KUNCI, S); papXP(); lukisJalur(); tutupMenu();
  });

  /* ---- kawalan pandangan & animasi ---- */
  $("#v-zum-masuk").addEventListener("click", () => pentas && pentas.zum(1 / 1.25));
  $("#v-zum-keluar").addEventListener("click", () => pentas && pentas.zum(1.25));
  $("#v-pusing").addEventListener("click", () => pentas && pentas.pusingSuku());
  $("#v-semula").addEventListener("click", () => pentas && pentas.setSemula());
  function ikonMain() {
    $("#k-main").setAttribute("aria-label", main ? "Jeda" : "Main");
    $("#k-main").innerHTML = main ? `<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>` : `<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>`;
  }
  function setPerlahan(v) { perlahan = v; $("#k-laju").setAttribute("aria-pressed", v); }
  $("#k-main").addEventListener("click", () => { main = !main; ikonMain(); });
  $("#k-laju").addEventListener("click", () => setPerlahan(!perlahan));
  $("#k-langkah").addEventListener("click", () => { fokusLangkah((langkahAktif + 1) % P.langkah.length); if (tab !== "langkah") tukarTab("langkah"); });
  $("#k-ulang").addEventListener("click", () => { fokusLangkah(-1); main = true; ikonMain(); });
  document.addEventListener("keydown", e => {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "Escape") { tutupMenu(); if (pilih) pilihBahagian(null); }
    if ((e.key === "c" || e.key === "C") && !e.ctrlKey && !e.metaKey) { TET.label = !TET.label; simpan(KUNCI_T, TET); pentas && pentas.tetapan(TET); const i = $("#menu-tetapan input[name=label]"); if (i) i.checked = TET.label; }
    if (e.key === " " && (e.target === document.body || e.target.closest(".pentas-kanvas"))) { e.preventDefault(); main = !main; ikonMain(); }
    if (e.key === "ArrowRight" && e.altKey) $("#seterusnya").click();
    if (e.key === "ArrowLeft" && e.altKey) $("#sebelum").click();
  });
  ikonMain();

  /* ---- gelung ---- */
  function lukisSatu(dt) {
    let r = {};
    if (pentas && adegan) r = pentas.lukis(theta, dt, keadaan) || {};
    else if (adegan2) r = adegan2.lukis(theta, masa, keadaan) || {};
    $("#lencana").hidden = !r.lencana;
    $("#lencana b").textContent = r.lencana || "";
    $("#lencana span").textContent = r.sub || "";
  }
  let akhir = performance.now(), nampak = true;
  document.addEventListener("visibilitychange", () => { nampak = !document.hidden; akhir = performance.now(); });
  function gelung(now) {
    const dt = Math.min(0.05, (now - akhir) / 1000); akhir = now;
    if (nampak && P) {
      if (main) {
        masa += dt * (perlahan ? 0.35 : 1);
        theta += dt * (perlahan ? 36 : 120) * (adegan && adegan.laju || 1);
        const kitar = (adegan && adegan.kitar) || 720;
        if (jarak) { if (theta > jarak[1] || theta < jarak[0]) theta = jarak[0]; } else theta %= kitar;
      }
      lukisSatu(main ? dt * (perlahan ? 0.35 : 1) : 0);
    }
    requestAnimationFrame(gelung);
  }

  /* ---- chatbot: Cikgu Enjin AI ---- */
  const sejarah = [];
  function cariPelajaran(q) {
    const k = q.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 3);
    let best = null, sk = 0;
    SEMUA.forEach(p => {
      const teks = (p.tajuk + " " + p.komponen.map(c => c[1]).join(" ") + " " + p.cangkuk).toLowerCase();
      const s = k.filter(w => teks.includes(w)).length + (k.some(w => p.tajuk.toLowerCase().includes(w)) ? 2 : 0);
      if (s > sk) { sk = s; best = p; }
    });
    return sk >= 2 ? best : null;
  }
  async function tanya(teks) {
    sejarah.push({ role: "user", content: teks });
    try {
      const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: sejarah.slice(-8) }), signal: ctl.signal });
      clearTimeout(to);
      if (r.ok) { const d = await r.json(); if (d && d.reply) { sejarah.push({ role: "assistant", content: d.reply }); $("#chat-mod").textContent = "Dikuasakan Cloudflare Workers AI"; return { teks: d.reply, p: cariPelajaran(teks) }; } }
    } catch (e) {}
    $("#chat-mod").textContent = "Mod luar talian";
    const p = cariPelajaran(teks);
    return { teks: p ? `Saya tidak dapat menghubungi pelayan AI sekarang. Topik ini ada dalam pelajaran "${p.tajuk}": ${p.cangkuk}` : "Saya tidak dapat menghubungi pelayan AI sekarang. Cuba tanya dengan nama komponen, contohnya klac, pembeza, brek ABS atau turbo.", p };
  }
  function tambah(teks, siapa, p) {
    const m = document.createElement("div"); m.className = "msg " + siapa; m.textContent = teks;
    if (p) { const a = document.createElement("a"); a.href = "#" + p.id; a.className = "msg-pautan"; a.textContent = "Buka pelajaran: " + p.tajuk; m.appendChild(a); }
    $("#chat-log").appendChild(m); $("#chat-log").scrollTop = 1e6; return m;
  }
  function bukaChat(o) { $("#chat").hidden = !o; $("#btn-chat").setAttribute("aria-expanded", o); if (o) $("#chat-in").focus(); }
  $("#btn-chat").addEventListener("click", () => bukaChat($("#chat").hidden));
  $("#chat-tutup").addEventListener("click", () => bukaChat(false));
  $("#chat-form").addEventListener("submit", async e => {
    e.preventDefault(); const t = $("#chat-in").value.trim(); if (!t) return;
    tambah(t, "me"); $("#chat-in").value = "";
    const tunggu = tambah("Sedang menaip…", "bot typing");
    const j = await tanya(t); tunggu.remove(); tambah(j.teks, "bot", j.p);
    S = baca(KUNCI, { xp: 0 }); S.chats = (S.chats || 0) + 1; simpan(KUNCI, S);
  });
  $$("#chat .chat-sugg button").forEach(b => b.addEventListener("click", () => { $("#chat-in").value = b.textContent; $("#chat-form").requestSubmit(); }));
  tambah("Salam! Saya Cikgu Enjin. Tanya apa-apa tentang pelajaran automotif ini.", "bot");

  muat(location.hash.slice(1) || SEMUA[0].id);
  requestAnimationFrame(gelung);
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
