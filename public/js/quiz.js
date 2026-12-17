(function () {
  const $ = s => document.querySelector(s);
  const D = window.Deruman, S = D.S;

  const LEVELS = [
    { id: "t1", nama: "Tahap 1: Asas automotif", desc: "Sistem kenderaan, komponen dan keselamatan.", qs: [
      ["Sistem manakah yang memindahkan tork daripada enjin ke roda?", ["Transmisi", "Brek", "Stereng", "Suspensi"], 0, "Transmisi (klac, kotak gear, aci pacuan) memindahkan dan mengubah tork ke roda."],
      ["Komponen manakah yang menyerap hentakan daripada permukaan jalan?", ["Penyerap hentak", "Alternator", "Radiator", "Silinder induk"], 0, "Penyerap hentak ialah sebahagian sistem suspensi."],
      ["Apakah fungsi utama ECU dalam kenderaan moden?", ["Mengawal sistem enjin berdasarkan isyarat sensor", "Menyejukkan enjin", "Menyimpan bahan api", "Memutar roda tenaga"], 0, "ECU (Engine Control Unit) memproses data sensor dan mengawal suntikan bahan api serta penyalaan."],
      ["Alternator berfungsi untuk…", ["Menjana elektrik dan mengecas bateri ketika enjin hidup", "Menghidupkan enjin", "Mengawal suhu kabin", "Memampatkan udara"], 0, "Alternator digerakkan oleh tali sawat enjin dan menjana arus untuk sistem elektrik."],
      ["Penukar bermangkin (catalytic converter) dalam sistem ekzos…", ["Menukar gas berbahaya kepada gas kurang berbahaya", "Menambah kuasa enjin", "Mengurangkan berat kenderaan", "Menapis minyak enjin"], 0, "Pemangkin menukar CO, HC dan NOx kepada CO₂, H₂O dan N₂."],
      ["Apakah fungsi termostat dalam sistem penyejukan?", ["Mengawal aliran bahan penyejuk ke radiator", "Mengepam minyak", "Menyalakan bahan api", "Mengukur kelajuan"], 0, "Termostat tertutup ketika enjin sejuk supaya enjin cepat mencapai suhu kerja."],
      ["Sebelum bekerja di bawah kenderaan yang diangkat, anda mesti…", ["Menyokongnya dengan penyokong (jack stand)", "Menghidupkan enjin", "Membuka penutup radiator", "Bergantung pada jek sahaja"], 0, "Jek boleh tergelincir; penyokong kenderaan menyokong berat dengan selamat."],
      ["Kabel voltan tinggi pada kenderaan elektrik lazimnya berwarna…", ["Jingga", "Hijau", "Biru", "Hitam"], 0, "Warna jingga menandakan litar voltan tinggi yang berbahaya."]
    ] },
    { id: "t2", nama: "Tahap 2: Enjin dan simulasi", desc: "Kitar 4 lejang, diesel, turbo dan pengiraan.", qs: [
      ["Lejang manakah yang menghasilkan kerja mekanikal?", ["Kuasa", "Sedutan", "Mampatan", "Ekzos"], 0, "Hanya lejang kuasa menolak omboh hasil tekanan pembakaran."],
      ["Berapakah pusingan aci engkol bagi satu kitar enjin 4 lejang?", ["2 pusingan (720°)", "1 pusingan (360°)", "4 pusingan", "½ pusingan"], 0, "Empat lejang × 180° = 720°, iaitu dua pusingan."],
      ["Semasa lejang mampatan, injap masuk dan injap ekzos…", ["Kedua-duanya tertutup", "Kedua-duanya terbuka", "Hanya injap masuk terbuka", "Hanya injap ekzos terbuka"], 0, "Kedua-dua injap tertutup supaya campuran dapat dimampatkan."],
      ["Enjin diesel menyalakan bahan api melalui…", ["Haba mampatan udara", "Palam pencucuh", "Gegelung penyalaan", "Bateri"], 0, "Udara dimampat hingga sangat panas; diesel terbakar sendiri apabila disuntik."],
      ["Enjin 4 silinder dengan lubang 8 cm dan lejang 8 cm mempunyai sesaran kira-kira…", ["1,608 cc", "402 cc", "2,048 cc", "1,280 cc"], 0, "π/4 × 8² × 8 × 4 = 0.7854 × 64 × 32 ≈ 1,608 cc."],
      ["Enjin 4 silinder pada 3,000 rpm menghasilkan frekuensi letupan…", ["100 Hz", "50 Hz", "200 Hz", "25 Hz"], 0, "(3000 ÷ 60) × (4 ÷ 2) = 50 × 2 = 100 Hz."],
      ["Turbin dalam pengecas turbo diputar oleh…", ["Gas ekzos", "Tali sawat enjin", "Motor elektrik", "Aci sesondol"], 0, "Tenaga gas ekzos yang biasanya terbuang digunakan untuk memutar turbin."],
      ["Aci sesondol berputar pada kelajuan…", ["Separuh kelajuan aci engkol", "Sama dengan aci engkol", "Dua kali aci engkol", "Empat kali aci engkol"], 0, "Setiap injap dibuka sekali bagi setiap dua pusingan aci engkol."]
    ] },
    { id: "t3", nama: "Tahap 3: Kenderaan Malaysia", desc: "Kereta nasional, pikap, EV dan motosikal tempatan.", qs: [
      ["Apakah kenderaan elektrik bateri pertama Proton?", ["e.MAS 7", "X90", "Persona", "S70"], 0, "Proton e.MAS 7 ialah BEV pertama di bawah jenama Proton."],
      ["Berapakah bilangan silinder enjin 1.0L turbo Perodua Ativa?", ["3", "4", "6", "2"], 0, "Enjin 1KR-VE Turbo Ativa ialah 3 silinder sebaris, 998 cc."],
      ["Perodua Myvi menggunakan transmisi jenis…", ["D-CVT", "7DCT", "Manual 6 kelajuan", "Automatik 4 kelajuan"], 0, "D-CVT ialah CVT dengan laluan gear tambahan untuk kelajuan tinggi."],
      ["Pikap manakah menggunakan enjin turbodiesel 2.8 liter?", ["Toyota Hilux", "Proton X70", "Honda City", "Perodua Alza"], 0, "Toyota Hilux 2.8 menggunakan enjin 1GD-FTV."],
      ["Model Perodua pertama yang menggunakan pengecas turbo ialah…", ["Ativa", "Axia", "Bezza", "Alza"], 0, "Perodua Ativa menggunakan enjin 1.0L 1KR-VE Turbo."],
      ["Berapakah bilangan silinder enjin Yamaha Y15ZR?", ["1", "2", "3", "4"], 0, "Y15ZR menggunakan enjin 150cc satu silinder."],
      ["Proton X50 dibangunkan berasaskan platform pengeluar…", ["Geely", "Toyota", "Honda", "Daihatsu"], 0, "X50 berasaskan platform BMA Geely."],
      ["Kenderaan manakah tidak mempunyai sesaran enjin (cc)?", ["BYD Atto 3", "Honda EX5", "Proton Saga", "Isuzu D-Max"], 0, "Atto 3 ialah kenderaan elektrik bateri; ia menggunakan motor, bukan enjin."]
    ] },
    { id: "t4", nama: "Tahap 4: Teka bunyi enjin", desc: "Dengar bunyi enjin dan teka jenisnya.", audio: true, qs: [] }
  ];

  const GROUPS = [
    { label: "Petrol 4 silinder", ids: ["myvi", "city", "vios", "saga"] },
    { label: "Petrol 3 silinder turbo", ids: ["ativa"] },
    { label: "Petrol 4 silinder turbo", ids: ["x50", "s70", "civicr"] },
    { label: "Turbodiesel 4 silinder", ids: ["hilux", "dmax"] },
    { label: "Motosikal 1 silinder", ids: ["y15", "ex5"] },
    { label: "Motor elektrik", ids: ["atto3", "emas7"] }
  ];
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function audioQuestions() {
    return [...Array(5)].map(() => {
      const groups = shuffle(GROUPS).slice(0, 4);
      const pick = groups.map(g => { const id = rnd(g.ids); return KENDERAAN.find(v => v.id === id); });
      const ans = Math.floor(Math.random() * 4);
      return { q: "Dengar bunyi ini. Enjin jenis apakah yang menghasilkannya?", opts: groups.map((g, i) => `${g.label} (${pick[i].jenama} ${pick[i].model})`), a: ans, why: `Jawapan: ${groups[ans].label}. ${pick[ans].silinder ? `Pada idle ${pick[ans].bunyi.idle} rpm, frekuensi letupannya ${((pick[ans].bunyi.idle / 60) * (pick[ans].silinder / 2)).toFixed(1)} Hz.` : "Motor elektrik tiada letupan; hanya dengungan yang naik bersama kelajuan."}`, v: pick[ans] };
    });
  }

  /* ---- Paparan pemain, tahap, lencana, papan skor ---- */
  function unlocked(i) { return i === 0 || (S.best[LEVELS[i - 1].id] || 0) >= 60; }
  function renderPlayer() {
    const r = D.rank(S.xp);
    $("#p-xp").innerHTML = `${S.xp}<small>XP</small>`;
    $("#p-rank").textContent = r.nama;
    $("#p-next").textContent = r.next ? `${r.next.xp - S.xp} XP lagi ke ${r.next.nama}` : "Pangkat tertinggi dicapai";
    $("#p-bar").style.width = Math.round(r.pct * 100) + "%";
    $("#p-name").value = S.name || "";
  }
  function renderLevels() {
    $("#levels").innerHTML = LEVELS.map((l, i) => {
      const open = unlocked(i), best = S.best[l.id];
      return `<div class="level ${open ? "" : "locked"}"><h3>${l.nama}</h3><p>${l.desc}</p>
        <span class="best">${best != null ? `Skor terbaik ${best}%` : open ? "Belum dicuba" : `Dikunci: dapatkan 60% dalam tahap ${i}`}</span>
        <button class="btn ${open ? "btn-primary" : "btn-ghost"} btn-small" data-start="${i}" ${open ? "" : "disabled"}>${best != null ? "Main semula" : "Mula"}</button></div>`;
    }).join("");
  }
  function renderBadges() {
    $("#badges").innerHTML = D.BADGES.map(b => { const on = S.badges.includes(b.id); return `<div class="badge ${on ? "" : "off"}">${D.badgeSVG(b, on)}<b>${b.nama}</b><span>${b.syarat}</span></div>`; }).join("");
  }
  function boardData() {
    let b; try { b = JSON.parse(localStorage.getItem("deruman.board") || "[]"); } catch (e) { b = []; }
    if (S.name) { const me = b.find(x => x.name === S.name); if (me) me.xp = S.xp; else b.push({ name: S.name, xp: S.xp }); }
    b.sort((x, y) => y.xp - x.xp); try { localStorage.setItem("deruman.board", JSON.stringify(b.slice(0, 50))); } catch (e) {}
    return b;
  }
  function renderBoard() {
    const b = boardData();
    $("#board").innerHTML = b.length ? b.slice(0, 10).map((x, i) => `<tr class="${x.name === S.name ? "me" : ""}"><td>${i + 1}</td><td>${x.name.replace(/</g, "&lt;")}</td><td>${D.rank(x.xp).nama}</td><td>${x.xp}</td></tr>`).join("")
      : `<tr><td colspan="4" style="font-family:var(--f-body);font-weight:400;color:var(--steel)">Simpan nama anda di atas untuk muncul di papan skor.</td></tr>`;
  }
  function renderAll() { renderPlayer(); renderLevels(); renderBadges(); renderBoard(); }
  document.addEventListener("deruman:update", renderAll);

  $("#name-form").addEventListener("submit", e => { e.preventDefault(); const n = $("#p-name").value.trim().slice(0, 20); if (!n) return; S.name = n; D.save(); renderBoard(); D.toast(`Nama disimpan: <b>${n.replace(/</g, "&lt;")}</b>`); });
  $("#reset").addEventListener("click", () => {
    if (!confirm("Padam semua XP, lencana dan skor anda pada peranti ini?")) return;
    Object.assign(S, { xp: 0, badges: [], best: {}, chats: 0, sounds: [] }); D.save(); renderAll();
  });

  /* ---- Enjin kuiz ---- */
  const box = $("#quiz");
  let L, Q, i, score, xpGain, timer, tLeft, locked, snd;
  const TIME = 20;
  $("#levels").addEventListener("click", e => { const b = e.target.closest("[data-start]"); if (b && !b.disabled) start(+b.dataset.start); });

  function start(n) {
    L = LEVELS[n];
    Q = L.audio ? audioQuestions() : shuffle(L.qs).map(([q, o, a, why]) => { const idx = shuffle(o.map((_, k) => k)); return { q, opts: idx.map(k => o[k]), a: idx.indexOf(a), why }; });
    i = 0; score = 0; xpGain = 0;
    box.hidden = false; box.scrollIntoView({ behavior: "smooth", block: "start" }); box.focus({ preventScroll: true });
    show();
  }
  function stopSound() { if (snd) { snd.stop(); snd = null; } }
  function playClip(v) {
    stopSound(); snd = new EngineSound(engineProfile(v)); snd.start();
    const s = snd; [[700, 0.8], [1600, 0], [2400, 1], [3300, 0]].forEach(([t, th]) => setTimeout(() => { if (snd === s) s.setThrottle(th); }, t));
    setTimeout(() => { if (snd === s) stopSound(); }, 4600);
  }
  function show() {
    const q = Q[i]; locked = false; tLeft = TIME;
    box.innerHTML = `<div class="quiz-top"><span>${L.nama}</span><span>Soalan ${i + 1} / ${Q.length} · Skor ${score}</span></div>
      <div class="timer"><i id="tbar"></i></div>
      <p class="q">${q.q}</p>
      ${L.audio ? `<div class="listen"><button class="btn btn-primary" id="listen">Main bunyi</button></div>` : ""}
      <div class="options">${q.opts.map((o, k) => `<button class="opt" data-k="${k}"><kbd>${k + 1}</kbd><span>${o}</span></button>`).join("")}</div>
      <div id="after"></div>`;
    box.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => answer(+b.dataset.k)));
    if (L.audio) { $("#listen").onclick = () => playClip(q.v); playClip(q.v); }
    clearInterval(timer);
    const bar = $("#tbar");
    timer = setInterval(() => { tLeft -= 0.1; bar.style.width = Math.max(0, tLeft / TIME * 100) + "%"; if (tLeft <= 0) answer(-1); }, 100);
  }
  function answer(k) {
    if (locked) return; locked = true; clearInterval(timer);
    const q = Q[i], ok = k === q.a;
    const btns = box.querySelectorAll(".opt");
    btns.forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add("right"); else if (j === k) b.classList.add("wrong"); });
    let gain = 0;
    if (ok) { score++; gain = 10 + Math.round(Math.max(0, tLeft) / TIME * 5); xpGain += gain; }
    $("#after").innerHTML = `<div class="explain"><b>${ok ? `Betul! +${gain} XP` : k === -1 ? "Masa tamat." : "Belum tepat."}</b> ${q.why}</div>
      <p style="margin-top:1.2rem"><button class="btn btn-primary" id="next">${i + 1 < Q.length ? "Soalan seterusnya" : "Lihat keputusan"}</button></p>`;
    $("#next").onclick = () => { stopSound(); i++; i < Q.length ? show() : finish(); };
    $("#next").focus();
  }
  function finish() {
    stopSound();
    const pct = Math.round(score / Q.length * 100);
    const prev = S.best[L.id];
    if (prev == null || pct > prev) S.best[L.id] = pct;
    D.save(); D.addXP(xpGain);
    D.award("pertama");
    if (pct >= 80) D.award(L.id);
    if (pct === 100) D.award("sempurna");
    const nxt = LEVELS.indexOf(L) + 1;
    const opened = nxt < LEVELS.length && pct >= 60 && (prev == null || prev < 60);
    box.innerHTML = `<div class="quiz-top"><span>${L.nama}</span></div>
      <p class="q">Anda mendapat ${score} daripada ${Q.length} (${pct}%).</p>
      <p>+${xpGain} XP diperoleh. ${opened ? `<b>${LEVELS[nxt].nama} kini dibuka.</b>` : pct < 60 ? "Dapatkan 60% untuk membuka tahap seterusnya. Ulang kaji di halaman Nota dan cuba lagi." : ""}</p>
      <p style="display:flex;gap:.8rem;flex-wrap:wrap"><button class="btn btn-primary" id="again">Main semula</button>${nxt < LEVELS.length && unlocked(nxt) ? `<button class="btn btn-ghost" id="go-next">Ke ${LEVELS[nxt].nama.split(":")[0]}</button>` : ""}<a class="btn btn-ghost" href="nota.html">Ulang kaji nota</a></p>`;
    $("#again").onclick = () => start(LEVELS.indexOf(L));
    const gn = $("#go-next"); if (gn) gn.onclick = () => start(nxt);
    renderAll();
  }
  document.addEventListener("keydown", e => {
    if (box.hidden || locked || !/^[1-4]$/.test(e.key) || e.target.matches("input")) return;
    answer(+e.key - 1);
  });

  renderAll();
})();
