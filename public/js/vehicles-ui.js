/* Kad kenderaan, panel butiran dan studio bunyi — dikongsi oleh index & kenderaan */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  let current = null; // { sound, owner }

  function stopCurrent() {
    if (current) { current.sound.stop(); current.onStop && current.onStop(); current = null; }
  }
  function play(v, owner, onStop) {
    stopCurrent();
    const s = new EngineSound(engineProfile(v));
    current = { sound: s, owner, onStop };
    s.start();
    window.Deruman && Deruman.heardSound(v.id);
    return s;
  }
  const firing = (v, rpm) => v.silinder ? ((rpm / 60) * (v.silinder / 2)) : 0;

  const icoPlay = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z" fill="currentColor"/></svg>`;
  const icoStop = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><rect x="8.5" y="8.5" width="7" height="7" fill="currentColor"/></svg>`;

  function cardHTML(v) {
    const third = v.cc ? `<div><b>${v.cc.toLocaleString("ms-MY")}</b><span>cc</span></div>` : `<div><b>BEV</b><span>elektrik</span></div>`;
    return `<article class="model" data-kat="${v.kategori}" data-id="${v.id}">
      <div class="model-fig photo"><span class="tag t-${v.kategori === "ICE" ? v.badan : v.kategori.toLowerCase()}">${v.kategori === "NEV" ? "Elektrik" : v.kategori === "Motosikal" ? "Motosikal" : JENIS_BADAN[v.badan]}</span>${fotoHTML(v, { link: false })}</div>
      <h3>${v.model}</h3>
      <p class="maker">${v.jenama} · ${JENIS_BADAN[v.badan]}</p>
      <div class="stats">${third}<div><b>${v.kuasa}</b><span>PS</span></div><div><b>${v.tork}</b><span>Nm tork</span></div></div>
      <div class="model-actions">
        <button class="play-mini" aria-pressed="false" data-play="${v.id}">${icoPlay}<span>Dengar enjin</span></button>
        <a class="link" href="#" data-detail="${v.id}">Butiran</a><a class="link" href="makmal.html?m=${v.id}">Simulasi enjin</a>
      </div>
    </article>`;
  }

  function bindCards(root) {
    root.addEventListener("click", e => {
      const p = e.target.closest("[data-play]");
      if (p) {
        const v = KENDERAAN.find(x => x.id === p.dataset.play);
        if (p.getAttribute("aria-pressed") === "true") { stopCurrent(); return; }
        const reset = () => { p.setAttribute("aria-pressed", "false"); p.innerHTML = `${icoPlay}<span>Dengar enjin</span>`; };
        const s = play(v, p, reset);
        p.setAttribute("aria-pressed", "true"); p.innerHTML = `${icoStop}<span>Henti</span>`;
        // hidup → dua kali tekan pedal → kembali idle
        const seq = [[600, 0.7], [1300, 0], [2100, 1], [3100, 0]];
        seq.forEach(([t, th]) => setTimeout(() => { if (current && current.sound === s) s.setThrottle(th); }, t));
        return;
      }
      const d = e.target.closest("[data-detail]");
      if (d) { e.preventDefault(); openDetail(KENDERAAN.find(x => x.id === d.dataset.detail)); }
    });
  }

  /* -------- Studio bunyi (digunakan dalam hero & panel butiran) -------- */
  function mountStudio(root, getVehicle, opts = {}) {
    const canvas = $(".tacho", root), rev = $(".rev-btn", root), power = $("[data-power]", root);
    const metaFire = $("[data-fire]", root);
    const tach = new Tacho(canvas, { dark: !opts.light });
    let s = null;
    const cfg = () => { const v = getVehicle(); tach.configure(v.bunyi.jenis === "ev" ? 16000 : Math.ceil((v.bunyi.redline + 800) / 1000) * 1000, v.bunyi.jenis === "ev" ? 14500 : v.bunyi.redline); };
    cfg();
    const update = rpm => {
      tach.set(rpm);
      const v = getVehicle();
      if (metaFire) metaFire.textContent = v.silinder ? `${firing(v, rpm).toFixed(1)} Hz` : `${(80 + rpm * 0.16).toFixed(0)} Hz (dengungan motor)`;
      opts.onRpm && opts.onRpm(rpm, v);
    };
    const setPower = on => {
      if (power) { power.setAttribute("aria-pressed", on); power.textContent = on ? "Matikan enjin" : "Hidupkan enjin"; }
    };
    const ensure = () => {
      if (s && current && current.sound === s) return s;
      s = play(getVehicle(), root, () => { s = null; setPower(false); update(0); });
      s.onUpdate = update; setPower(true);
      return s;
    };
    const hold = on => { rev.classList.toggle("held", on); if (on) ensure().setThrottle(1); else if (s) s.setThrottle(0); opts.onHold && opts.onHold(on); };
    rev.addEventListener("pointerdown", e => { e.preventDefault(); rev.setPointerCapture(e.pointerId); hold(true); });
    ["pointerup", "pointercancel"].forEach(ev => rev.addEventListener(ev, () => hold(false)));
    rev.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); hold(true); } });
    rev.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") hold(false); });
    rev.addEventListener("contextmenu", e => e.preventDefault());
    if (power) power.addEventListener("click", () => { if (s && current && current.sound === s) stopCurrent(); else ensure(); });
    const thr = $("[data-throttle]", root);
    if (thr) thr.addEventListener("input", () => { ensure().setThrottle(thr.value / 100); });
    return {
      change() { const was = s && current && current.sound === s; if (was) stopCurrent(); cfg(); update(0); if (was) ensure(); },
      stop() { if (s && current && current.sound === s) stopCurrent(); }
    };
  }

  let sid = 0;
  function studioHTML(light) {
    const id = "thr-" + (++sid);
    return `<div class="studio ${light ? "studio-light" : ""}">
      <canvas class="tacho" aria-label="Takometer"></canvas>
      <div class="studio-meta"><div>Frekuensi letupan<strong data-fire>0 Hz</strong></div><div style="text-align:right">Jenis bunyi<strong data-kind>—</strong></div></div>
      <button class="rev-btn" type="button"><span class="dot"></span>Tahan untuk menderum</button>
      <div class="studio-row">
        <button class="btn btn-ghost btn-small" type="button" data-power aria-pressed="false">Hidupkan enjin</button>
      </div>
      <div class="control" style="margin-top:1rem"><label for="${id}">Pendikit (throttle) <span>0–100%</span></label><input id="${id}" type="range" min="0" max="100" value="0" data-throttle></div>
      <p class="studio-note">Bunyi dijana secara digital berdasarkan bilangan silinder, rpm dan jenis enjin, bukan rakaman sebenar.</p>
    </div>`;
  }
  const KIND = { petrol: "Petrol aspirasi asli", turbo: "Petrol turbo", diesel: "Turbodiesel", ev: "Motor elektrik", moto: "Motosikal 1 silinder" };

  /* -------- Panel butiran -------- */
  let dlg;
  function openDetail(v) {
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.className = "sheet"; document.body.appendChild(dlg);
      dlg.addEventListener("close", () => { dlg._studio && dlg._studio.stop(); });
      dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    }
    const rows = [
      ["Pengeluar", v.jenama], ["Jenis badan", JENIS_BADAN[v.badan]], ["Kategori", v.kategori === "NEV" ? "Kenderaan tenaga baharu (EV)" : v.kategori === "ICE" ? "Enjin pembakaran dalam" : "Motosikal"],
      ["Enjin / motor", v.enjin], ["Sesaran", v.cc ? `${v.cc} cc` : "Tiada (elektrik)"], ["Silinder", v.silinder || "Tiada"],
      ["Kuasa maksimum", `${v.kuasa} PS (${v.kw || (v.kuasa * 0.7355).toFixed(0)} kW)`], ["Tork maksimum", `${v.tork} Nm`],
      ["Transmisi", v.transmisi], ["Bahan api", v.bahanApi]
    ];
    const f = v.silinder ? `<div class="formula"><b>Kira sendiri:</b> pada idle ${v.bunyi.idle} rpm, frekuensi letupan = (${v.bunyi.idle} ÷ 60) × (${v.silinder} ÷ 2) = <b>${firing(v, v.bunyi.idle).toFixed(1)} Hz</b>. Tekan pedal dan lihat nilai ini naik dalam studio bunyi.</div>`
      : `<div class="formula"><b>Tiada letupan:</b> motor elektrik berputar terus, jadi bunyinya ialah dengungan frekuensi tinggi yang naik bersama kelajuan.</div>`;
    dlg.innerHTML = `<button class="sheet-close" aria-label="Tutup">×</button>
      <div class="sheet-grid">
        <div class="sheet-main">
          <p class="maker" style="color:var(--steel);margin:0">${v.jenama}</p>
          <h2 style="margin-bottom:.5rem">${v.model}</h2>
          <div style="max-width:460px;margin:1rem 0" class="model-fig photo big">${fotoHTML(v, { w: 960, eager: true })}</div>
          <p>${v.info}</p>
          <table class="spec">${rows.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</table>
          ${v.sumber ? `<p class="sumber">Sumber spesifikasi: <a href="${v.sumber.url}" target="_blank" rel="noopener">laman rasmi ${v.sumber.nama}</a></p>` : ""}
          ${f}
          <p style="margin-top:1rem"><a class="btn btn-primary btn-small" href="makmal.html?m=${v.id}">Buka simulasi enjin ${v.model}</a></p>
          ${v.rakaman ? `<p style="margin-top:1rem"><b>Rakaman sebenar:</b></p><audio controls src="${v.rakaman}" style="width:100%"></audio>` : ""}
        </div>
        <div class="sheet-side"><h3>Studio bunyi</h3>${studioHTML(false)}</div>
      </div>`;
    $(".sheet-close", dlg).addEventListener("click", () => dlg.close());
    $("[data-kind]", dlg).textContent = KIND[v.bunyi.jenis];
    dlg.showModal();
    dlg._studio = mountStudio($(".sheet-side", dlg), () => v);
  }

  window.VehiclesUI = { play, cardHTML, bindCards, openDetail, mountStudio, studioHTML, stopCurrent, KIND };
})();
