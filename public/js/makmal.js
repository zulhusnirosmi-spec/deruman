/* Laman Makmal enjin: sambung UI dengan EngineLab */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const L = window.EngineLab;
  const pct = x => Math.round(Math.max(0, Math.min(1, x)) * 100);
  const KAT = { ICE: "Enjin pembakaran", NEV: "Elektrik (NEV)", Motosikal: "Motosikal" };

  const sel = $("#lab-model");
  Object.keys(KAT).forEach(k => {
    const og = document.createElement("optgroup"); og.label = KAT[k];
    KENDERAAN.filter(v => v.kategori === k).forEach(v => { const o = document.createElement("option"); o.value = v.id; o.textContent = v.jenama + " " + v.model; og.appendChild(o); });
    sel.appendChild(og);
  });

  const lab = new L.Lab({
    svg: $("#lab-svg"), tip: $("#lab-tip"),
    onLoad: onLoad, onFrame: onFrame,
    onSelect: (id, I, live) => { $("#lab-info").innerHTML = `<b>${I.n}</b><p>${I.t}</p><em id="lab-info-live">${live || ""}</em>`; },
    onSelectLive: t => { const e = $("#lab-info-live"); if (e) e.textContent = t || ""; },
    onSeen: n => { if (n >= 8 && window.Deruman) Deruman.award("jurutera"); $("#lab-hint").hidden = true; },
    onSoundChange: on => { const b = $("#lab-sound"); b.setAttribute("aria-pressed", on); b.textContent = "Bunyi: " + (on ? "hidup" : "mati"); }
  });
  window.__lab = lab;

  /* ----- kawalan ----- */
  const thr = $("#lab-thr"), thrV = $("#lab-thr-v"), rev = $("#lab-rev");
  const setThr = x => { lab.setThrottle(x / 100); thrV.textContent = Math.round(x) + "%"; };
  thr.addEventListener("input", () => setThr(+thr.value));
  const hold = on => { rev.classList.toggle("held", on); if (on) setThr(100); else setThr(+thr.value); };
  rev.addEventListener("pointerdown", e => { e.preventDefault(); rev.setPointerCapture(e.pointerId); hold(true); });
  ["pointerup", "pointercancel"].forEach(ev => rev.addEventListener(ev, () => hold(false)));
  rev.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); hold(true); } });
  rev.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") hold(false); });
  rev.addEventListener("contextmenu", e => e.preventDefault());

  const power = $("#lab-power");
  power.addEventListener("click", () => {
    const on = power.getAttribute("aria-pressed") !== "true";
    power.setAttribute("aria-pressed", on); power.textContent = on ? "Matikan enjin" : "Hidupkan enjin";
    lab.setRun(on);
  });
  $("#lab-sound").addEventListener("click", () => {
    if (!lab.cfg || lab.cfg.ev && false) return;
    lab.setSound(!lab.sound);
  });
  $$("#lab-ts button").forEach(b => b.addEventListener("click", () => {
    $$("#lab-ts button").forEach(x => x.setAttribute("aria-pressed", x === b)); lab.setTimeScale(+b.dataset.ts);
  }));
  $$("#lab-mode button").forEach(b => b.addEventListener("click", () => {
    $$("#lab-mode button").forEach(x => x.setAttribute("aria-pressed", x === b)); lab.setMode(b.dataset.lmode); thrName();
  }));
  $$("[data-layer]").forEach(c => c.addEventListener("change", () => lab.setLayer(c.dataset.layer, c.checked)));
  function thrName() {
    const m = lab.st.mode, ev = lab.cfg && lab.cfg.ev;
    $("#lab-thr-name").textContent = !ev ? (lab.cfg && lab.cfg.diesel ? "Pedal pecut" : "Pedal pendikit") : m === "regen" ? "Kekuatan brek regeneratif" : m === "charge" ? "Pedal (tidak digunakan)" : "Pedal pecut";
    thr.disabled = ev && m === "charge"; rev.disabled = thr.disabled;
  }

  /* ----- model ----- */
  function pickModel(id, push) {
    const v = KENDERAAN.find(x => x.id === id) || KENDERAAN[1];
    sel.value = v.id;
    const nowSound = lab.sound;
    $("#lab-info").innerHTML = "<b>Komponen dipilih</b><p>Ketik atau tekan Enter pada satu komponen untuk menyimpan maklumatnya di sini.</p>";
    lab.o.soundEnabled = nowSound;
    lab.load(v);
    if (push) { const u = new URL(location.href); u.searchParams.set("m", v.id); history.replaceState(null, "", u); }
  }
  sel.addEventListener("change", () => pickModel(sel.value, true));
  const step = d => { const i = KENDERAAN.findIndex(v => v.id === sel.value); pickModel(KENDERAAN[(i + d + KENDERAAN.length) % KENDERAAN.length].id, true); };
  $("#lab-prev").addEventListener("click", () => step(-1));
  $("#lab-next").addEventListener("click", () => step(1));

  function onLoad(v, c) {
    $("#lab-summary").innerHTML = `<b>${v.jenama} ${v.model}</b> · ${v.enjin} · ${v.kuasa} PS · ${v.tork} Nm`;
    const power = $("#lab-power");
    power.setAttribute("aria-pressed", "true"); power.textContent = "Matikan enjin";
    $("#lab-power").hidden = c.ev; $("#lab-mode").hidden = !c.ev;
    $$("#lab-mode button").forEach((x, i) => x.setAttribute("aria-pressed", i === 0));
    $("#lab-sound").hidden = false;
    thr.value = 0; setThr(0); thrName();
    $("#r-rpm-u").textContent = c.ev ? "rpm motor" : "rpm";
    $("#r-bars").innerHTML = (c.ev ? [["soc", "Cas bateri (demonstrasi)"], ["pw", "Kuasa ke motor / regenerasi"]] : [["air", "Aliran udara"], ["fuel", "Aliran bahan api"]].concat(c.turbo ? [["boost", "Tekanan turbo"]] : []))
      .map(([k, t]) => `<div class="bar"><span>${t}</span><i><u data-bar="${k}"></u></i></div>`).join("");
    $("#r-strokes").innerHTML = c.ev ? "" : Array.from({ length: c.n }, (_, i) => `<span class="chip" data-cyl="${i}"><b>${i + 1}</b><em>Sedutan</em></span>`).join("");
    $("#r-strokes").hidden = c.ev;
    $("#lab-flags").innerHTML = "";
    diff(v, c); tasks(v, c);
    document.title = `${v.jenama} ${v.model} · Makmal enjin — Deruman`;
  }

  function diff(v, c) {
    const li = [];
    if (c.ev) {
      li.push(`<b>Penggerak:</b> ${v.enjin}.`);
      li.push(`<b>Tenaga:</b> ${v.bahanApi}. Tiada tangki bahan api, tiada ekzos dan tiada minyak enjin.`);
      li.push(`<b>Transmisi:</b> ${v.transmisi}. Motor menghasilkan tork penuh dari 0 rpm.`);
      li.push(`<b>Regenerasi:</b> tukar ke mod Regenerasi dan perhatikan arus mengalir kembali ke bateri.`);
    } else {
      li.push(`<b>Enjin:</b> ${v.enjin}.`);
      li.push(`<b>Silinder:</b> ${c.n}. Susunan penyalaan ${L.FIRING_TXT[c.n]}${c.n > 1 ? ", jadi satu letupan berlaku setiap " + (720 / c.n) + "° putaran aci engkol" : ""}.`);
      li.push(`<b>Suntikan:</b> ${c.inj === "rail" ? "common rail diesel bertekanan sangat tinggi, terus ke dalam silinder" : c.inj === "direct" ? "terus ke dalam silinder (GDi)" : "ke lubang masuk (suntikan port)"}.`);
      li.push(`<b>Pengecasan udara:</b> ${c.turbo ? "ada pengecas turbo dengan interkuler" : "aspirasi asli, tiada turbo"}.`);
      li.push(`<b>Pencucuhan:</b> ${c.diesel ? "tiada palam pencucuh; diesel menyala kerana haba mampatan" : "palam pencucuh dan gegelung"}.`);
      if (c.vvt) li.push(`<b>Pemasaan injap:</b> berubah (VVT/VTEC) mengikut rpm dan beban.`);
      li.push(`<b>Penyejukan:</b> ${c.cool === "udara" ? "udara (sirip pada silinder)" : "cecair (jaket air)"}.`);
      li.push(`<b>Transmisi:</b> ${v.transmisi}.`);
    }
    $("#lab-diff").innerHTML = li.map(x => `<li>${x}</li>`).join("");
  }
  function tasks(v, c) {
    const t = c.ev ? [
      "Mod Memandu: tekan pedal pecut dan perhatikan tiga fasa AC bergerak ke depan dan ke belakang.",
      "Perhatikan gegelung stator menyala bergilir, dan rotor mengikut medan magnet yang berputar.",
      "Tukar ke Regenerasi pada kelajuan tinggi. Apa yang berlaku kepada arah aliran antara bateri dan penyongsang?",
      "Tukar ke Mengecas dan lihat laluan tenaga dari port ke bateri. Adakah motor berputar?"
    ] : [
      "Hidupkan enjin, kemudian tahan butang pecut penuh. Bandingkan kadar aliran udara dan bahan api.",
      "Perhatikan lejang pada setiap silinder. Hanya satu daripada " + (c.n > 1 ? c.n + " silinder" : "empat lejang") + " menghasilkan kuasa pada satu-satu masa" + (c.n > 1 ? " (jika dikira berhampiran)" : "") + ".",
      c.turbo ? "Tekan pedal penuh. Berapa lama turbo mengambil masa untuk memecut? Lepaskan pedal dan lihat turbo memperlahan." : c.diesel ? "Cari palam pencucuh. Tiada! Bagaimana diesel menyala?" : "Lepaskan pedal ketika rpm tinggi. Apa yang berlaku kepada aliran bahan api? (pemotongan bahan api nyah-pecut)",
      "Matikan satu lapisan aliran (cth bahan api) untuk melihat komponen dengan lebih jelas, kemudian halakan kursor ke setiap komponen."
    ];
    $("#lab-tasks").innerHTML = t.map(x => `<li>${x}</li>`).join("");
  }

  /* ----- bacaan masa nyata ----- */
  let lastCyl = -1;
  function onFrame(st, R, c) {
    $("#r-rpm").textContent = Math.round(st.rpm).toLocaleString("ms-MY");
    const bars = {};
    if (c.ev) {
      $("#r-sub").textContent = st.mode === "charge" ? "Mengecas bateri" : st.mode === "regen" ? "Brek regeneratif" : st.rpm > 20 ? "Frekuensi AC ≈ " + (st.rpm / 60 * 4).toFixed(0) + " Hz" : "Motor berhenti";
      bars.soc = st.soc / 100; bars.pw = Math.abs(st.dc);
    } else {
      $("#r-sub").textContent = c.n ? (st.rpm / 60 * c.n / 2).toFixed(1) + " letupan sesaat · susunan " + L.FIRING_TXT[c.n].split(" ")[0] : "";
      R.cyls.forEach((k, i) => { const ch = $(`[data-cyl="${i}"]`); if (ch) { ch.dataset.s = k.stroke; ch.lastChild.textContent = L.STROKE_NAMES[k.stroke]; } });
      bars.air = st.air; bars.fuel = st.fuel; bars.boost = st.boost;
      const flags = [];
      if (!st.run) flags.push("Enjin mati");
      if (st.cut) flags.push("Pemotongan bahan api (nyah-pecut)");
      if (c.turbo && st.boost > 0.5) flags.push("Turbo memberi rangsangan");
      if (st.rpm >= st.red * 0.97 && st.thr > 0.9) flags.push("Had rpm");
      const fl = flags.join("|");
      if (fl !== lastCyl) { lastCyl = fl; $("#lab-flags").innerHTML = flags.map(f => `<span>${f}</span>`).join(""); }
    }
    for (const k in bars) { const u = $(`[data-bar="${k}"]`); if (u) u.style.width = pct(bars[k]) + "%"; }
    if (c.ev) { const f = st.mode + "|" + (st.chg > 0); if (f !== lastCyl) { lastCyl = f; $("#lab-flags").innerHTML = st.mode === "regen" ? "<span>Arus mengalir ke bateri</span>" : st.mode === "charge" ? "<span>Sedang mengecas</span>" : ""; } }
  }

  /* mula */
  const q = new URLSearchParams(location.search).get("m");
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { $$("#lab-ts button").forEach(b => b.setAttribute("aria-pressed", b.dataset.ts === "0.02")); lab.setTimeScale(0.02); }
  pickModel(q || "myvi", false);
})();
