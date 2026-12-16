/* Laman Makmal enjin: sambung UI dengan EngineLab */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const L = window.EngineLab;
  const pct = x => Math.round(Math.max(0, Math.min(1, x)) * 100);
  const KAT = { ICE: "Enjin pembakaran", NEV: "Elektrik (NEV)", Motosikal: "Motosikal" };
  const INFO0 = "<b>Komponen dipilih</b><p>Ketik atau tekan Enter pada satu komponen untuk menyimpan maklumatnya di sini.</p>";

  const sel = $("#lab-model");
  Object.keys(KAT).forEach(k => {
    const og = document.createElement("optgroup"); og.label = KAT[k];
    KENDERAAN.filter(v => v.kategori === k).forEach(v => { const o = document.createElement("option"); o.value = v.id; o.textContent = v.jenama + " " + v.model; og.appendChild(o); });
    sel.appendChild(og);
  });

  const chalBox = $("#lab-chal-box"), xBtn = $("#lab-explode"), cBtn = $("#lab-chal");
  const lab = new L.Lab({
    svg: $("#lab-svg"), tip: $("#lab-tip"),
    onLoad, onFrame,
    onSelect: (id, I, live) => {
      const G = window.GLOSARI && GLOSARI[id];
      $("#lab-info").innerHTML = `<b>${I.n}</b>${G ? `<i lang="en">${G.en}</i><p class="simple">${G.s}</p>` : ""}<p>${I.t}</p><em id="lab-info-live">${live || ""}</em>`;
      if (tour.on) tourSeen(id);
    },
    onSelectLive: t => { const e = $("#lab-info-live"); if (e) e.textContent = t || ""; },
    onSeen: n => { if (n >= 8 && window.Deruman) Deruman.award("jurutera"); },
    onSoundChange: on => { const b = $("#lab-sound"); b.setAttribute("aria-pressed", on); b.textContent = "Bunyi: " + (on ? "hidup" : "mati"); },
    onRunChange: on => setPower(on),
    onChallenge: chal
  });
  window.__lab = lab;

  /* ----- kawalan ----- */
  const thr = $("#lab-thr"), thrV = $("#lab-thr-v"), rev = $("#lab-rev");
  const setThr = x => { lab.setThrottle(x / 100); thrV.textContent = Math.round(x) + "%"; };
  thr.addEventListener("input", () => setThr(+thr.value));
  const hold = on => { rev.classList.toggle("held", on); setThr(on ? 100 : +thr.value); };
  rev.addEventListener("pointerdown", e => { e.preventDefault(); rev.setPointerCapture(e.pointerId); hold(true); });
  ["pointerup", "pointercancel"].forEach(ev => rev.addEventListener(ev, () => hold(false)));
  rev.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); hold(true); } });
  rev.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") hold(false); });
  rev.addEventListener("contextmenu", e => e.preventDefault());

  const power = $("#lab-power");
  function setPower(on) { power.setAttribute("aria-pressed", on); power.textContent = on ? "Matikan enjin" : "Hidupkan enjin"; }
  power.addEventListener("click", () => { const on = power.getAttribute("aria-pressed") !== "true"; setPower(on); lab.setRun(on); });
  $("#lab-sound").addEventListener("click", () => lab.setSound(!lab.sound));
  $$("#lab-ts button").forEach(b => b.addEventListener("click", () => { $$("#lab-ts button").forEach(x => x.setAttribute("aria-pressed", x === b)); lab.setTimeScale(+b.dataset.ts); }));
  $$("#lab-mode button").forEach(b => b.addEventListener("click", () => { $$("#lab-mode button").forEach(x => x.setAttribute("aria-pressed", x === b)); lab.setMode(b.dataset.lmode); thrName(); }));
  $$("[data-layer]").forEach(c => c.addEventListener("change", () => lab.setLayer(c.dataset.layer, c.checked)));
  function thrName() {
    const m = lab.st.mode, ev = lab.cfg && lab.cfg.ev;
    $("#lab-thr-name").textContent = !ev ? (lab.cfg && lab.cfg.diesel ? "Pedal pecut" : "Pedal pendikit") : m === "regen" ? "Kekuatan brek regeneratif" : m === "charge" ? "Pedal (tidak digunakan)" : "Pedal pecut";
    thr.disabled = ev && m === "charge"; rev.disabled = thr.disabled;
  }

  /* ----- leraikan / cantumkan ----- */
  function setExplodeBtn(on) { xBtn.setAttribute("aria-pressed", on); xBtn.textContent = on ? "Cantumkan semula" : (lab.cfg && lab.cfg.ev ? "Leraikan komponen" : "Leraikan enjin"); }
  xBtn.addEventListener("click", () => {
    const on = xBtn.getAttribute("aria-pressed") !== "true";
    if (lab.chal) { lab.endChallenge(); chalBox.hidden = true; cBtn.textContent = "Cabaran pasang semula"; setExplodeBtn(false); return; }
    lab.explode(on); setExplodeBtn(on);
  });
  cBtn.addEventListener("click", () => {
    if (lab.chal) { lab.endChallenge(); chalBox.hidden = true; cBtn.textContent = "Cabaran pasang semula"; setExplodeBtn(false); return; }
    if (tour.on) tourEnd();
    lab.setFocus(null); sysBtns(null);
    lab.startChallenge(); setExplodeBtn(true); cBtn.textContent = "Hentikan cabaran";
  });
  function chal(s) {
    chalBox.hidden = false;
    if (s.finished) {
      const t = Math.round(s.secs), xp = Math.max(10, 40 - s.wrong * 5);
      chalBox.innerHTML = `<b>${lab.cfg.ev ? "Semua komponen" : "Enjin"} berjaya dipasang!</b><span class="good">${s.total} komponen · ${t} saat · ${s.wrong} kesilapan</span><small>+${xp} XP</small>`;
      if (window.Deruman) { Deruman.addXP(xp); Deruman.toast(`<b>Cabaran selesai</b><br><small>+${xp} XP · ${lab.v.model}</small>`); }
      cBtn.textContent = "Cabaran pasang semula"; setExplodeBtn(false);
      setTimeout(() => { if (!lab.chal) chalBox.hidden = true; }, 6000);
      return;
    }
    const fb = s.miss ? `<span class="bad">Belum lagi: ${s.miss} dipasang kemudian.</span>` : s.ok ? `<span class="good">Betul: ${s.ok} dipasang.</span>` : "";
    chalBox.innerHTML = `<b>Pasang: ${s.name}</b><small>Langkah ${s.done + 1} daripada ${s.total}. Klik komponen itu pada gambar.</small>${fb}`;
  }


  /* ----- lawatan berpandu ----- */
  const tour = { on: false, i: 0 };
  const tourBox = $("#lab-tour"), tourBtn = $("#lab-tour-btn");
  function tourSteps() {
    const c = lab.cfg, v = lab.v;
    if (c.ev) return [
      { t: "Kenali kereta elektrik", d: `Di kiri ialah ${v.jenama} ${v.model}. Bateri besar terletak di bawah lantai, motor di hadapan. Kereta ini tiada tangki minyak dan tiada ekzos.`, part: "bateri", sys: null },
      { t: "Tenaga keluar dari bateri", d: "Tekan dan tahan butang merah \u201cTahan: pecut\u201d. Lihat arus kuning (DC) keluar dari bateri menuju ke penyongsang.", part: "kabel", sys: "tenaga" },
      { t: "Penyongsang menukar elektrik", d: "Penyongsang menukar DC kepada tiga fasa AC (merah, hijau, biru). Arus ini masuk ke motor.", part: "inverter", sys: "tenaga" },
      { t: "Motor berputar", d: "Gegelung pemegun menyala bergilir dan menarik magnet pada pemutar. Itulah sebab motor berputar.", part: "rotor", sys: "tenaga" },
      { t: "Mengecas semula", d: "Tekan \u201cRegenerasi\u201d di atas. Ketika memperlahan, motor menjadi penjana dan arus mengalir balik ke bateri.", part: "bateri", sys: null },
      { t: "Cuba pasang sendiri", d: "Tekan \u201cCabaran pasang semula\u201d dan susun semula komponen kereta elektrik mengikut turutan.", part: null, sys: null }
    ];
    return [
      { t: "Kenali kenderaan", d: `Di kiri ialah ${v.jenama} ${v.model}. Enjin berada ${c.moto ? "di tengah motosikal" : "di hadapan"}, tangki di ${c.moto ? "bawah tempat duduk" : "bawah tempat duduk belakang"}, dan paip ekzos menuju ke belakang. Gambar besar di kanan ialah enjin yang dipotong dua.`, part: "carEnjin", sys: null },
      { t: "Bahan api datang dari tangki", d: "Ikut garisan kuning. Pam dalam tangki menolak bahan api melalui paip dan penapis ke penyuntik.", part: "penyuntik", sys: "fuel" },
      { t: "Udara masuk ke enjin", d: "Ikut garisan biru. Udara ditapis, kemudian masuk melalui injap masuk apabila injap itu terbuka." + (c.turbo ? " Turbo memaksa lebih banyak udara masuk." : ""), part: "injapMasuk", sys: "air" },
      { t: "Empat lejang", d: c.diesel ? "Omboh turun (sedutan), naik (mampatan), diesel disembur dan terbakar sendiri lalu menolak omboh turun (kuasa), kemudian naik semula menolak asap keluar (ekzos). Lihat jalur silinder di kiri." : "Omboh turun (sedutan), naik (mampatan), palam pencucuh memercik dan letupan menolak omboh turun (kuasa), kemudian naik menolak asap keluar (ekzos). Lihat jalur silinder di kiri.", part: "omboh", sys: null },
      { t: "Asap keluar", d: "Ikut garisan jingga. Gas panas keluar melalui injap ekzos, dibersihkan oleh pemangkin, dan keluar di belakang kenderaan.", part: "injapEkzos", sys: "exh" },
      { t: "Minyak melincirkan", d: "Ikut garisan coklat. Pam minyak menghantar minyak dari sump ke aci engkol dan aci sesondol supaya logam tidak bergeser.", part: "pamMinyak", sys: "oil" },
      c.cool === "udara" ? { t: "Penyejukan udara", d: "Enjin ini tiada radiator. Sirip pada silinder membuang haba ke angin semasa motosikal bergerak.", part: "jaket", sys: "cool" }
        : { t: "Enjin disejukkan", d: "Ikut garisan hijau kebiruan. Bila enjin panas (sekitar 82 °C), termostat terbuka dan cecair penyejuk mengalir ke radiator.", part: "termostat", sys: "cool" },
      { t: "Cuba leraikan dan pasang", d: "Tekan \u201cCabaran pasang semula\u201d. Klik komponen mengikut turutan, bermula dengan aci engkol. Selamat mencuba!", part: null, sys: null }
    ];
  }
  function tourShow() {
    const S = tourSteps(), st = S[tour.i];
    tourBox.hidden = false;
    tourBox.innerHTML = `<div class="tour-head"><span>Langkah ${tour.i + 1} daripada ${S.length}</span><button type="button" class="tour-x" aria-label="Tutup lawatan">\u00d7</button></div>
      <b>${st.t}</b><p>${st.d}</p>
      <div class="tour-nav"><button type="button" class="btn btn-ghost btn-small" data-t="-1" ${tour.i ? "" : "disabled"}>Sebelumnya</button>
      <button type="button" class="btn btn-yellow btn-small" data-t="1">${tour.i === S.length - 1 ? "Selesai" : "Seterusnya"}</button></div>
      <div class="tour-dots">${S.map((_, k) => `<i class="${k === tour.i ? "on" : k < tour.i ? "done" : ""}"></i>`).join("")}</div>`;
    const S2 = lab.setFocus(st.sys);
    sysBtns(st.sys);
    $("#lab-steps").innerHTML = S2 ? S2.steps.map(x => `<li>${x}</li>`).join("") : "";
    lab.svg.querySelectorAll(".part.tour").forEach(x => x.classList.remove("tour"));
    if (st.part) { lab.svg.querySelectorAll(`.part[data-id="${st.part}"]`).forEach(x => x.classList.add("tour")); lab.select(st.part); }
    tourBox.querySelector(".tour-x").onclick = tourEnd;
    tourBox.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
      const n = tour.i + +b.dataset.t;
      if (n >= S.length) { tourEnd(); if (window.Deruman) { Deruman.addXP(15); Deruman.toast("<b>Lawatan selesai</b><br><small>+15 XP</small>"); } return; }
      tour.i = Math.max(0, n); tourShow();
    });
  }
  function tourSeen() {}
  function tourStart() { if (lab.chal) { lab.endChallenge(); chalBox.hidden = true; cBtn.textContent = "Cabaran pasang semula"; } if (lab.exploded()) { lab.explode(false); setExplodeBtn(false); } tour.on = true; tour.i = 0; tourBtn.setAttribute("aria-pressed", "true"); tourShow(); }
  function tourEnd() { tour.on = false; tourBox.hidden = true; tourBtn.setAttribute("aria-pressed", "false"); lab.setFocus(null); sysBtns(null); $("#lab-steps").innerHTML = ""; lab.svg.querySelectorAll(".part.tour").forEach(x => x.classList.remove("tour")); }
  tourBtn.addEventListener("click", () => tour.on ? tourEnd() : tourStart());

  /* ----- fokus sistem ----- */
  function sysBtns(active) { $$("#lab-sys button").forEach(b => b.setAttribute("aria-pressed", b.dataset.sys === (active || ""))); }
  function renderSystems(S) {
    $("#lab-sys").innerHTML = `<button data-sys="" aria-pressed="true">Semua</button>` + Object.keys(S).map(k => `<button data-sys="${k}" aria-pressed="false">${S[k].nama}</button>`).join("");
    $("#lab-steps").innerHTML = "";
    $$("#lab-sys button").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.sys || null; sysBtns(k);
      const s = lab.setFocus(k);
      $("#lab-steps").innerHTML = s ? s.steps.map(x => `<li>${x}</li>`).join("") : "";
    }));
  }

  /* ----- model ----- */
  function pickModel(id, push) {
    const v = KENDERAAN.find(x => x.id === id) || KENDERAAN[1];
    sel.value = v.id;
    $("#lab-info").innerHTML = INFO0;
    chalBox.hidden = true; cBtn.textContent = "Cabaran pasang semula";
    lab.load(v);
    setExplodeBtn(false);
    if (tour.on) { tour.i = 0; tourShow(); }
    if (push) { const u = new URL(location.href); u.searchParams.set("m", v.id); history.replaceState(null, "", u); }
  }
  sel.addEventListener("change", () => pickModel(sel.value, true));
  const step = d => { const i = KENDERAAN.findIndex(v => v.id === sel.value); pickModel(KENDERAAN[(i + d + KENDERAAN.length) % KENDERAAN.length].id, true); };
  $("#lab-prev").addEventListener("click", () => step(-1));
  $("#lab-next").addEventListener("click", () => step(1));

  function onLoad(v, c, R, S) {
    $("#lab-summary").innerHTML = `<b>${v.jenama} ${v.model}</b> · ${v.enjin} · ${v.kuasa} PS · ${v.tork} Nm`;
    $("#lab-photo").innerHTML = window.fotoHTML ? fotoHTML(v, { w: 320, eager: true }) : "";
    setPower(true);
    power.hidden = c.ev; $("#lab-mode").hidden = !c.ev; $("#lab-sound").hidden = c.ev;
    $$("#lab-mode button").forEach((x, i) => x.setAttribute("aria-pressed", i === 0));
    thr.value = 0; setThr(0); thrName();
    $("#r-rpm-u").textContent = c.ev ? "rpm motor" : "rpm";
    $("#r-bars").innerHTML = (c.ev ? [["soc", "Cas bateri (demonstrasi)"], ["pw", "Kuasa ke motor / regenerasi"]] : [["air", "Aliran udara"], ["fuel", "Aliran bahan api"]].concat(c.turbo ? [["boost", "Tekanan turbo"]] : []))
      .map(([k, t]) => `<div class="bar"><span>${t}</span><i><u data-bar="${k}"></u></i></div>`).join("");
    $("#lab-flags").innerHTML = ""; lastFlags = "";
    const lay = $("#lab-layers");
    ["fuel", "air", "exh", "oil"].forEach(k => { const i = lay.querySelector(`[data-layer="${k}"]`); i.parentElement.hidden = c.ev; });
    lay.querySelector('[data-layer="cool"]').parentElement.hidden = c.cool === "udara";
    renderSystems(S);
    diff(v, c); tasks(v, c);
    document.title = `${v.jenama} ${v.model} · Makmal enjin — Deruman`;
  }

  function diff(v, c) {
    const li = [];
    if (c.ev) {
      li.push(`<b>Penggerak:</b> ${v.enjin}.`);
      li.push(`<b>Tenaga:</b> ${v.bahanApi}. Tiada tangki bahan api, ekzos atau minyak enjin.`);
      li.push(`<b>Transmisi:</b> ${v.transmisi}. Motor menghasilkan tork penuh dari 0 rpm.`);
      li.push(`<b>Regenerasi:</b> motor menjadi penjana dan mengecas bateri semasa memperlahan.`);
    } else {
      li.push(`<b>Enjin:</b> ${v.enjin}.`);
      li.push(`<b>Kedudukan:</b> ${c.moto ? "di tengah rangka motosikal" : c.rwd ? "di hadapan, memacu roda belakang" : "melintang di hadapan, memacu roda hadapan"}.`);
      li.push(`<b>Silinder:</b> ${c.n}. ${c.n > 1 ? "Susunan penyalaan " + L.FIRING_TXT[c.n] + ", satu letupan setiap " + (720 / c.n) + "° putaran aci engkol." : "Satu letupan bagi setiap dua pusingan aci engkol."}`);
      li.push(`<b>Suntikan:</b> ${c.inj === "rail" ? "common rail diesel bertekanan sangat tinggi, terus ke dalam silinder" : c.inj === "direct" ? "terus ke dalam silinder (GDi) dengan pam tekanan tinggi" : "ke liang masuk (suntikan port)"}.`);
      li.push(`<b>Pengecasan udara:</b> ${c.turbo ? "pengecas turbo dengan interkuler" : "aspirasi asli, tiada turbo"}.`);
      li.push(`<b>Pencucuhan:</b> ${c.diesel ? "tiada palam pencucuh; diesel menyala kerana haba mampatan (palam pijar membantu ketika sejuk)" : "palam pencucuh dan gegelung pada setiap silinder"}.`);
      if (c.vvt) li.push(`<b>Pemasaan injap:</b> berubah (${c.vtec ? "VTEC" : "VVT"}) mengikut rpm dan beban.`);
      li.push(`<b>Penyejukan:</b> ${c.cool === "udara" ? "udara melalui sirip pada silinder" : "cecair dengan pam air, termostat dan radiator"}.`);
    }
    $("#lab-diff").innerHTML = li.map(x => `<li>${x}</li>`).join("");
  }
  function tasks(v, c) {
    const t = c.ev ? [
      "Tekan pedal pecut. Perhatikan tiga fasa AC (merah, hijau, biru) bergerak ke depan dan ke belakang, dan gegelung pemegun menyala bergilir.",
      "Tukar ke Regenerasi pada kelajuan tinggi. Ke arah mana arus mengalir antara bateri dan penyongsang?",
      "Tukar ke Mengecas. Ikuti tenaga dari port melalui OBC ke bateri. Adakah motor berputar?",
      "Tekan Cabaran pasang semula dan pasang semua komponen mengikut turutan yang betul."
    ] : [
      "Pilih \"Bahan api\" dalam panel Ikut aliran, kemudian ikuti bahan api dari tangki dalam kereta hingga ke penyuntik.",
      c.turbo ? "Tekan pedal penuh. Berapa lama turbo mengambil masa untuk memecut? Perhatikan udara bertukar jingga selepas pemampat dan biru semula selepas interkuler." : c.diesel ? "Cari palam pencucuh. Tiada! Bagaimana diesel menyala?" : "Lepaskan pedal ketika rpm tinggi. Apa yang berlaku kepada aliran bahan api? (pemotongan bahan api nyah-pecut)",
      c.cool === "udara" ? "Enjin ini disejukkan udara. Cari sirip dan bandingkan dengan Honda City yang mempunyai radiator." : "Perhatikan suhu penyejuk. Bila termostat terbuka, ke mana cecair penyejuk mula mengalir?",
      "Tekan Leraikan enjin, lihat setiap komponen, kemudian cuba Cabaran pasang semula tanpa silap."
    ];
    $("#lab-tasks").innerHTML = t.map(x => `<li>${x}</li>`).join("");
  }

  /* ----- bacaan masa nyata ----- */
  let lastFlags = "";
  function onFrame(st, R, c, x) {
    $("#r-rpm").textContent = Math.round(st.rpm).toLocaleString("ms-MY");
    const bars = {}, flags = [];
    if (c.ev) {
      $("#r-sub").textContent = st.mode === "charge" ? "Mengecas bateri" : st.mode === "regen" ? "Brek regeneratif" : st.rpm > 20 ? "Frekuensi AC ≈ " + (st.rpm / 60 * 4).toFixed(0) + " Hz" : "Motor berhenti";
      $("#r-temp").textContent = "";
      bars.soc = st.soc / 100; bars.pw = Math.abs(st.dc);
      if (st.mode === "regen") flags.push(["Arus mengalir ke bateri", ""]);
      if (st.mode === "charge") flags.push(["Sedang mengecas", ""]);
    } else {
      const k = R.cyls[0];
      $("#r-sub").textContent = `${(st.rpm / 60 * c.n / 2).toFixed(1)} letupan sesaat · silinder 1: ${L.STROKE_NAMES[k.stroke].toLowerCase()}`;
      $("#r-temp").innerHTML = c.cool === "udara" ? `Suhu enjin <b>${Math.round(st.temp)} °C</b> · disejukkan udara` : `Suhu penyejuk <b>${Math.round(st.temp)} °C</b> · termostat ${st.tOpen > 0.05 ? "terbuka " + pct(st.tOpen) + "%" : "tertutup"}`;
      bars.air = st.air; bars.fuel = st.fuel; bars.boost = st.boost;
      if (!st.run) flags.push(["Enjin mati", ""]);
      if (st.cut) flags.push(["Pemotongan bahan api (nyah-pecut)", ""]);
      if (c.turbo && st.boost > 0.5) flags.push(["Turbo memberi rangsangan", ""]);
      if (st.rpm >= st.red * 0.97 && st.thr > 0.9) flags.push(["Had rpm", ""]);
      if (c.cool !== "udara" && st.run && st.tOpen < 0.05) flags.push(["Enjin sejuk: termostat tertutup", "cool"]);
    }
    if (x) flags.splice(0, flags.length, [lab.chal ? "Cabaran pasang semula" : "Paparan terurai: enjin dihentikan", ""]);
    const fl = flags.map(f => f[0]).join("|");
    if (fl !== lastFlags) { lastFlags = fl; $("#lab-flags").innerHTML = flags.map(f => `<span class="${f[1]}">${f[0]}</span>`).join(""); }
    for (const k in bars) { const u = $(`[data-bar="${k}"]`); if (u) u.style.width = pct(bars[k]) + "%"; }
  }

  /* mula */
  const q = new URLSearchParams(location.search).get("m");
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { $$("#lab-ts button").forEach(b => b.setAttribute("aria-pressed", b.dataset.ts === "0.02")); lab.setTimeScale(0.02); }
  pickModel(q || "myvi", false);
  try { if (!localStorage.getItem("deruman.tour")) { localStorage.setItem("deruman.tour", "1"); if (document.documentElement.classList.contains("mudah")) setTimeout(() => { if (!lab.chal && !lab.exploded() && !tour.on) tourStart(); }, 700); } } catch (e) {}
})();
