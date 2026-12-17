/* =========================================================
   Deruman — aplikasi pelajaran (belajar.html)
   Panel: Gambaran / Komponen / Langkah / Uji
   Pentas: adegan beranimasi; komponen boleh ditekan.
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const NS = "http://www.w3.org/2000/svg";
  const kurangGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SENARAI = PELAJARAN.filter(p => (TOPIK.find(t => t.id === p.topik) || {}).siap);

  /* ---- simpanan: XP dikongsi dengan seluruh laman (deruman.v1) ---- */
  const KUNCI = "deruman.v1", KUNCI_B = "deruman.belajar";
  const baca = (k, d) => { try { return Object.assign({}, d, JSON.parse(localStorage.getItem(k) || "{}")); } catch (e) { return Object.assign({}, d); } };
  const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let S = baca(KUNCI, { xp: 0 }), B = baca(KUNCI_B, { siap: {}, markah: {} });
  if (!S.visited) S.visited = [];
  if (!S.visited.includes("belajar")) { S.visited.push("belajar"); simpan(KUNCI, S); }
  const papXP = () => { $("#bel-xp b").textContent = S.xp || 0; };
  papXP();

  /* ---- keadaan ---- */
  let P = null, adegan = null, tab = "gambaran";
  let theta = 0, masa = 0, main = !kurangGerak, perlahan = false;
  let jarak = null, langkahAktif = -1, keadaan = {}, pilih = null;
  const svg = $("#adegan");

  function defs() {
    const d = document.createElementNS(NS, "defs");
    d.innerHTML = `
      <filter id="garis-pilih" x="-20%" y="-20%" width="140%" height="140%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/>
        <feFlood flood-color="#FF9100"/><feComposite in2="d" operator="in" result="o"/>
        <feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="garis-hover" x="-20%" y="-20%" width="140%" height="140%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="d"/>
        <feFlood flood-color="#00B7CD"/><feComposite in2="d" operator="in" result="o"/>
        <feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>`;
    svg.appendChild(d);
  }

  /* ---- muat pelajaran ---- */
  function muat(id, kekalTab) {
    P = SENARAI.find(p => p.id === id) || SENARAI[0];
    if (location.hash.slice(1) !== P.id) history.replaceState(null, "", "#" + P.id);
    document.title = P.tajuk + " — Deruman";
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    defs();
    adegan = Adegan[P.adegan.jenis](svg, P.adegan);
    keadaan = { n: P.adegan.n, mod: P.adegan.jenis === "ev" ? "ev" : null, aliran: null };
    theta = kurangGerak ? 100 : 0; jarak = null; langkahAktif = -1; pilih = null; perlahan = false;
    $("#k-laju").setAttribute("aria-pressed", "false");
    $("#tajuk").textContent = P.tajuk;
    $("#petunjuk").innerHTML = (P.petunjuk || []).map(([c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join("");
    tutupInfo(); tandaPilih();
    if (!kekalTab) tukarTab("gambaran"); else lukisTab();
    lukisJalur(); kedudukan(); lukisSatu();
  }

  /* ---- tab ---- */
  function tukarTab(t) {
    tab = t;
    document.querySelectorAll(".bel-tab button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === t));
    lukisTab();
    $("#isi").scrollTop = 0;
  }
  document.querySelectorAll(".bel-tab button").forEach(b => b.addEventListener("click", () => tukarTab(b.dataset.tab)));

  function lukisTab() {
    const isi = $("#isi");
    if (tab === "gambaran") {
      isi.innerHTML = `<p class="bel-cangkuk">${P.cangkuk}</p>` +
        P.gambaran.map(t => `<p>${t}</p>`).join("") +
        (P.fakta ? `<div class="bel-fakta"><b>Tahukah anda?</b><span>${P.fakta}</span></div>` : "") +
        (P.amaran ? `<div class="bel-amaran"><b>Keselamatan</b><span>${P.amaran}</span></div>` : "") +
        `<p class="bel-nota">Tekan mana-mana komponen dalam animasi untuk mengetahui fungsinya.</p>`;
    } else if (tab === "komponen") {
      isi.innerHTML = `<ul class="bel-komp">` + P.komponen.map(([id, n, d]) =>
        `<li><button type="button" data-part="${id}" aria-pressed="${pilih === id}"><i></i><b>${n}</b><span>${d}</span></button></li>`).join("") + `</ul>`;
      isi.querySelectorAll("button").forEach(b => b.addEventListener("click", () => pilihBahagian(pilih === b.dataset.part ? null : b.dataset.part)));
    } else if (tab === "langkah") {
      isi.innerHTML = `<ol class="bel-langkah">` + P.langkah.map((L, i) =>
        `<li><button type="button" data-i="${i}" aria-pressed="${langkahAktif === i}"><span class="no">${i + 1}</span><b>${L.t}</b><span>${L.d}</span></button></li>`).join("") + `</ol>` +
        `<p class="bel-nota">Tekan satu langkah untuk melihatnya dalam animasi. Tekan sekali lagi untuk kembali ke kitar penuh.</p>`;
      isi.querySelectorAll("button").forEach(b => b.addEventListener("click", () => fokusLangkah(+b.dataset.i === langkahAktif ? -1 : +b.dataset.i)));
    } else {
      lukisUji();
    }
  }

  /* ---- pilih komponen ---- */
  function namaBahagian(id) { return P.komponen.find(k => k[0] === id); }
  function tandaPilih(senarai) {
    const set = senarai || (pilih ? [pilih] : []);
    svg.classList.toggle("ada-pilih", set.length > 0);
    svg.querySelectorAll("[data-part]").forEach(n => n.classList.toggle("pilih", set.includes(n.dataset.part)));
  }
  function pilihBahagian(id) {
    pilih = id;
    if (id) { langkahAktif = -1; jarak = null; }
    tandaPilih();
    const k = id && namaBahagian(id);
    if (k) bukaInfo(k[1], k[2]); else tutupInfo();
    if (tab === "komponen" || tab === "langkah") lukisTab();
  }
  svg.addEventListener("click", e => {
    const n = e.target.closest("[data-part]");
    if (n && namaBahagian(n.dataset.part)) pilihBahagian(pilih === n.dataset.part ? null : n.dataset.part);
    else if (pilih) pilihBahagian(null);
  });
  svg.addEventListener("mouseover", e => {
    const n = e.target.closest("[data-part]"), k = n && namaBahagian(n.dataset.part);
    svg.style.cursor = k ? "pointer" : "default";
    if (k) svg.setAttribute("aria-label", k[1]);
  });
  function bukaInfo(n, d) { const b = $("#info"); b.hidden = false; $("b", b).textContent = n; $("p", b).textContent = d; }
  function tutupInfo() { $("#info").hidden = true; }
  $(".bel-info-tutup").addEventListener("click", () => pilihBahagian(null));

  /* ---- fokus langkah ---- */
  function fokusLangkah(i) {
    langkahAktif = i; pilih = null; tutupInfo();
    if (i < 0) {
      jarak = null; keadaan.aliran = null; tandaPilih([]);
      if (P.adegan.jenis === "ev") keadaan.mod = "ev";
      if (P.adegan.n) keadaan.n = P.adegan.n;
    } else {
      const L = P.langkah[i];
      jarak = L.jarak || null;
      if (jarak) theta = jarak[0];
      if (L.n) keadaan.n = L.n;
      if (L.mod) keadaan.mod = L.mod;
      keadaan.aliran = L.aliran || null;
      setPerlahan(!!L.perlahan);
      tandaPilih(L.bahagian || []);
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
        susun.map(o => `<button type="button" data-k="${o.k}">${o.t}</button>`).join("") +
        `</div><p class="bel-sebab" hidden></p></div>`;
    }).join("") + `<div id="markah"></div>`;
    isi.querySelectorAll(".bel-soalan").forEach(box => {
      const i = +box.dataset.q;
      box.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
        if (jaw[i] != null) return;
        const betul = b.dataset.k === "0"; jaw[i] = betul;
        box.querySelectorAll("button").forEach(x => { x.disabled = true; if (x.dataset.k === "0") x.classList.add("betul"); });
        if (!betul) b.classList.add("salah");
        const s = $(".bel-sebab", box); s.hidden = false;
        s.innerHTML = `<b>${betul ? "Tepat!" : "Belum tepat."}</b> ${P.uji[i][2]}`;
        if (Object.keys(jaw).length === P.uji.length) tamat(jaw);
      }));
    });
  }
  function tamat(jaw) {
    const betul = Object.values(jaw).filter(Boolean).length, n = P.uji.length;
    const lama = B.markah[P.id] || 0;
    let xp = 0;
    if (betul > lama) { xp = (betul - lama) * 10; B.markah[P.id] = betul; S = baca(KUNCI, { xp: 0 }); S.xp = (S.xp || 0) + xp; simpan(KUNCI, S); papXP(); }
    B.siap[P.id] = true; simpan(KUNCI_B, B); lukisJalur();
    $("#markah").innerHTML = `<div class="bel-markah">${betul} daripada ${n} betul${xp ? ` · +${xp} XP` : ""}<small>${betul === n ? "Hebat! Teruskan ke pelajaran seterusnya." : "Cuba lagi untuk mendapatkan markah penuh."}</small></div>` +
      `<button type="button" class="bel-btn" id="cuba-lagi">Cuba lagi</button>`;
    $("#cuba-lagi").addEventListener("click", lukisUji);
  }

  /* ---- jalur pelajaran & navigasi ---- */
  function lukisJalur() {
    $("#topik").innerHTML = TOPIK.map(t => `<button role="tab" data-t="${t.id}" aria-selected="${t.id === P.topik}" ${t.siap ? "" : "disabled"}>${t.nama}${t.siap ? "" : " <small>(segera)</small>"}</button>`).join("");
    $("#topik").querySelectorAll("button:not(:disabled)").forEach(b => b.addEventListener("click", () => muat(SENARAI.find(p => p.topik === b.dataset.t).id)));
    const dalam = SENARAI.filter(p => p.topik === P.topik);
    $("#senarai").innerHTML = dalam.map((p, i) => `<li><button type="button" data-id="${p.id}" aria-current="${p.id === P.id}" class="${B.siap[p.id] ? "siap" : ""}"><span class="no">${B.siap[p.id] ? "✓" : i + 1}</span><span class="t">${p.tajuk}</span><span class="s">${p.komponen.length} komponen</span></button></li>`).join("");
    $("#senarai").querySelectorAll("button").forEach(b => b.addEventListener("click", () => muat(b.dataset.id)));
    const aktif = $("#senarai [aria-current='true']"); if (aktif) aktif.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function kedudukan() {
    const dalam = SENARAI.filter(p => p.topik === P.topik), i = dalam.indexOf(P), j = SENARAI.indexOf(P);
    $("#kedudukan").textContent = `${TOPIK.find(t => t.id === P.topik).nama} › Pelajaran ${i + 1} daripada ${dalam.length}`;
    $("#sebelum").disabled = j === 0; $("#seterusnya").disabled = j === SENARAI.length - 1;
  }
  $("#sebelum").addEventListener("click", () => { const j = SENARAI.indexOf(P); if (j > 0) muat(SENARAI[j - 1].id); });
  $("#seterusnya").addEventListener("click", () => { const j = SENARAI.indexOf(P); if (j < SENARAI.length - 1) muat(SENARAI[j + 1].id); });
  window.addEventListener("hashchange", () => { const id = location.hash.slice(1); if (P && id !== P.id) muat(id); });

  /* ---- kawalan ---- */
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
    if (e.key === " " && e.target === document.body) { e.preventDefault(); main = !main; ikonMain(); }
    if (e.key === "ArrowRight" && e.altKey) $("#seterusnya").click();
    if (e.key === "ArrowLeft" && e.altKey) $("#sebelum").click();
  });
  ikonMain();

  /* ---- gelung animasi ---- */
  function lukisSatu() {
    const r = adegan.lukis(theta, masa, keadaan) || {};
    $("#lencana b").textContent = r.lencana || "";
    $("#lencana span").textContent = r.sub || "";
  }
  let akhir = performance.now();
  function gelung(now) {
    const dt = Math.min(0.05, (now - akhir) / 1000); akhir = now;
    if (main && adegan) {
      masa += dt * (perlahan ? 0.35 : 1);
      theta += dt * (perlahan ? 36 : 120);
      if (jarak) { if (theta > jarak[1] || theta < jarak[0]) theta = jarak[0]; }
      else theta %= 720;
      lukisSatu();
    }
    requestAnimationFrame(gelung);
  }

  muat(location.hash.slice(1) || SENARAI[0].id);
  requestAnimationFrame(gelung);
})();
