/* =========================================================
   Deruman — kerangka bersama: header, footer, gamifikasi,
   chatbot AI, PWA. Dimuatkan pada setiap halaman.
   ========================================================= */
(function () {
  const PAGE = document.body.dataset.page || "home";
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------------- Gamifikasi: stor setempat ---------------- */
  const KEY = "deruman.v1";
  const def = { xp: 0, badges: [], visited: [], chats: 0, best: {}, name: "", sounds: [], mudah: true };
  let S;
  try { S = Object.assign({}, def, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = Object.assign({}, def); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  const RANKS = [
    { xp: 0, nama: "Pelatih" }, { xp: 100, nama: "Mekanik Muda" }, { xp: 300, nama: "Juruteknik" },
    { xp: 600, nama: "Jurutera Enjin" }, { xp: 1000, nama: "Pakar Automotif" }
  ];
  function rank(xp) {
    let i = 0; RANKS.forEach((r, k) => { if (xp >= r.xp) i = k; });
    const next = RANKS[i + 1];
    return { i, nama: RANKS[i].nama, next, pct: next ? (xp - RANKS[i].xp) / (next.xp - RANKS[i].xp) : 1 };
  }

  const BADGES = [
    { id: "pertama", nama: "Langkah pertama", syarat: "Siapkan mana-mana kuiz", g: "M32 18v28M24 26l8-8 8 8" },
    { id: "t1", nama: "Mekanik muda", syarat: "Skor 80% dalam Tahap 1", g: "M22 42l20-20M38 18a6 6 0 1 0 8 8" },
    { id: "t2", nama: "Pakar enjin", syarat: "Skor 80% dalam Tahap 2", g: "M20 40h24M24 40V26h16v14M28 26v-6h8v6" },
    { id: "t3", nama: "Jaguh tempatan", syarat: "Skor 80% dalam Tahap 3", g: "M18 38l4-10h20l4 10zM22 38v4M42 38v4" },
    { id: "t4", nama: "Telinga emas", syarat: "Skor 80% dalam Teka Bunyi", g: "M26 42c-4 0-6-4-6-10a12 12 0 0 1 24 0c0 6-6 6-6 12" },
    { id: "sempurna", nama: "Sempurna", syarat: "Skor 100% dalam satu tahap", g: "M32 18l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" },
    { id: "peneroka", nama: "Peneroka", syarat: "Lawati semua 6 halaman", g: "M32 18a14 14 0 1 0 0 28 14 14 0 1 0 0-28M36 28l-6 4-2 6 6-4z" },
    { id: "penyoal", nama: "Penyoal", syarat: "Tanya chatbot 3 kali", g: "M26 26a6 6 0 1 1 8 6c-2 1-2 2-2 4M32 42v1" },
    { id: "jurutera", nama: "Jurutera makmal", syarat: "Periksa 8 komponen dalam Makmal enjin", g: "M20 24h24v16H20zM26 24v-5h12v5M24 32h16" },
    { id: "pendengar", nama: "Pendengar", syarat: "Dengar 5 bunyi enjin berbeza", g: "M22 28v8h6l8 6V22l-8 6zM40 27a7 7 0 0 1 0 10" }
  ];
  const badgeSVG = (b, on) => `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l24 10v16c0 16-10 26-24 30C18 56 8 46 8 30V14z" fill="${on ? "#FFC83D" : "#D3DBF2"}" stroke="#1D2142" stroke-width="3"/><path d="${b.g}" fill="none" stroke="#1D2142" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function toast(html, icon) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.innerHTML = (icon || "") + `<div>${html}</div>`;
    t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 3200);
  }
  function addXP(n) { S.xp += n; save(); updateChip(); }
  function award(id) {
    if (S.badges.includes(id)) return false;
    const b = BADGES.find(x => x.id === id); if (!b) return false;
    S.badges.push(id); S.xp += 25; save(); updateChip();
    toast(`<b>Lencana baharu: ${b.nama}</b><br><small>+25 XP · ${b.syarat}</small>`, badgeSVG(b, true));
    document.dispatchEvent(new CustomEvent("deruman:update"));
    return true;
  }
  function heardSound(id) {
    if (!S.sounds.includes(id)) { S.sounds.push(id); save(); }
    if (S.sounds.length >= 5) award("pendengar");
  }

  window.Deruman = { S, save, addXP, award, toast, rank, RANKS, BADGES, badgeSVG, heardSound };


  /* ---------------- Maskot "Ombo" (omboh bertopi keselamatan) ---------------- */
  const maskot = (cls = "") => `<svg class="maskot-svg ${cls}" viewBox="0 0 120 150" aria-hidden="true">
    <ellipse cx="60" cy="145" rx="30" ry="4.5" fill="rgba(29,33,66,.18)"/>
    <rect x="52" y="104" width="16" height="30" rx="5" fill="#8E97C2" stroke="#1D2142" stroke-width="4"/>
    <circle cx="60" cy="134" r="9" fill="#8E97C2" stroke="#1D2142" stroke-width="4"/><circle cx="60" cy="134" r="3" fill="#1D2142"/>
    <g class="lengan-kiri"><path d="M22 80 Q8 86 10 100" fill="none" stroke="#1D2142" stroke-width="5" stroke-linecap="round"/></g>
    <g class="lengan-kanan"><path d="M98 80 Q112 70 110 56" fill="none" stroke="#1D2142" stroke-width="5" stroke-linecap="round"/><circle cx="110" cy="53" r="5" fill="#FFFFFF" stroke="#1D2142" stroke-width="3.5"/></g>
    <rect x="20" y="40" width="80" height="68" rx="16" fill="#D7E0F7" stroke="#1D2142" stroke-width="4"/>
    <path d="M20 58h80M20 66h80" stroke="#8E97C2" stroke-width="4"/>
    <path d="M22 44 Q22 8 60 8 Q98 8 98 44 Z" fill="#FFC83D" stroke="#1D2142" stroke-width="4" stroke-linejoin="round"/>
    <path d="M60 10V42" stroke="#1D2142" stroke-width="3" opacity=".35"/>
    <rect x="12" y="38" width="96" height="11" rx="5.5" fill="#FFC83D" stroke="#1D2142" stroke-width="4"/>
    <g class="mata"><circle cx="45" cy="82" r="9" fill="#fff" stroke="#1D2142" stroke-width="3"/><circle cx="75" cy="82" r="9" fill="#fff" stroke="#1D2142" stroke-width="3"/>
    <circle cx="47" cy="84" r="4.5" fill="#1D2142"/><circle cx="77" cy="84" r="4.5" fill="#1D2142"/><circle cx="48.5" cy="82" r="1.6" fill="#fff"/><circle cx="78.5" cy="82" r="1.6" fill="#fff"/></g>
    <ellipse cx="33" cy="95" rx="6" ry="3.5" fill="#FF9AAE"/><ellipse cx="87" cy="95" rx="6" ry="3.5" fill="#FF9AAE"/>
    <path d="M51 95 Q60 104 69 95" fill="#E8485A" stroke="#1D2142" stroke-width="3.5" stroke-linejoin="round"/>
  </svg>`;
  const FAKTA = [
    "Axia ada 3 silinder, Myvi 1.5 ada 4. Sebab itu bunyi enjin mereka berbeza.",
    "Enjin diesel tiada palam pencucuh. Udara dimampat sampai panas, lalu diesel terbakar sendiri.",
    "Pada 3,000 rpm, aci engkol berpusing 50 kali setiap saat!",
    "Turbo menggunakan gas ekzos yang terbuang untuk memutar turbin dan menolak lebih banyak udara masuk.",
    "Kereta elektrik tiada omboh langsung. Motornya boleh beri tork penuh sejak roda mula bergerak.",
    "Satu kitar 4 lejang memerlukan 2 pusingan aci engkol.",
    "Termostat hanya terbuka bila enjin sudah panas, kira-kira 80 hingga 90 °C.",
    "Minyak enjin bukan sahaja melincir. Ia juga membawa haba dari omboh.",
    "Honda EX5 disejukkan oleh udara. Itulah sebab enjinnya bersirip.",
    "Yamaha Y15ZR menggunakan enjin 150 cc satu silinder yang disejukkan cecair."
  ];
  const SAPA = {
    kenderaan: "Pilih satu kenderaan dan tekan Dengar enjin. Boleh teka mana satu paling kuat?",
    enjin: "Tekan main dan perhatikan omboh naik turun. Empat langkah sahaja!",
    makmal: "Halakan kursor ke komponen enjin. Saya akan terangkan fungsinya.",
    nota: "Baca sedikit demi sedikit. Istilah susah ada dalam glosari di bawah.",
    kuiz: "Jawab soalan, kumpul XP dan buka lencana baharu. Semoga berjaya!"
  };
  function mountMaskot() {
    let fi = Math.floor(Math.random() * FAKTA.length);
    const bubble = (teks, fakta) => `<div class="maskot-bubble">${teks ? `<p>${teks}</p>` : ""}${fakta ? `<p class="fakta"><b>Tahukah anda?</b> <span>${FAKTA[fi]}</span></p><button type="button" class="fakta-lain">Fakta lain</button>` : ""}</div>`;
    const wire = el => {
      const b = el.querySelector(".fakta-lain");
      if (b) b.addEventListener("click", () => { fi = (fi + 1) % FAKTA.length; el.querySelector(".fakta span").textContent = FAKTA[fi]; el.classList.remove("lompat"); void el.offsetWidth; el.classList.add("lompat"); });
    };
    document.querySelectorAll("[data-maskot]").forEach(el => { el.classList.add("maskot"); el.innerHTML = maskot() + bubble(el.dataset.maskot, false); });
    const ph = document.querySelector(".page-head .wrap");
    if (ph && !ph.querySelector(".maskot")) {
      const t = document.createElement("div"); t.className = "ph-text";
      while (ph.firstChild) t.appendChild(ph.firstChild);
      const m = document.createElement("div"); m.className = "maskot ph-maskot";
      m.innerHTML = bubble(SAPA[PAGE] || "", true) + maskot();
      ph.append(t, m); ph.classList.add("ph-grid"); wire(m);
    }
  }
  window.DerumanMaskot = maskot;

  /* ---------------- Header & footer ---------------- */
  const NAV = [
    ["home", "index.html", "Utama", "home"], ["belajar", "belajar.html", "Belajar", "cap"], ["kenderaan", "kenderaan.html", "Kenderaan", "car"], ["enjin", "enjin.html", "Enjin & simulasi", "piston"], ["makmal", "makmal.html", "Makmal enjin", "flask"],
    ["nota", "nota.html", "Nota", "book"], ["kuiz", "kuiz.html", "Kuiz", "game"]
  ];
  const IKON = {
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    car: '<path d="M3 16v-4l2.2-5A2 2 0 0 1 7 6h10a2 2 0 0 1 1.8 1l2.2 5v4"/><path d="M2 16h20v2a1 1 0 0 1-1 1h-2M5 19H3a1 1 0 0 1-1-1M3 12h18"/><circle cx="7" cy="16" r="2"/><circle cx="17" cy="16" r="2"/>',
    piston: '<rect x="6" y="3" width="12" height="9" rx="2"/><path d="M6 6.5h12M6 9h12M12 12v5"/><circle cx="12" cy="19" r="2.5"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 14h9"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h5v17H6a2 2 0 0 0-2 2zM20 5a2 2 0 0 0-2-2h-5v17h5a2 2 0 0 1 2 2z"/>',
    game: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="15.5" cy="11.5" r="1" fill="currentColor"/><circle cx="18" cy="13.8" r="1" fill="currentColor"/>'
  };
  const ikon = k => `<svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[k]}</svg>`;
  const logo = `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M7 29a15 15 0 1 1 26 0" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M29 24a10 10 0 0 0 1-4" stroke="#D7262E" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M20 22l8-9" stroke="#F2B705" stroke-width="3.2" stroke-linecap="round"/><circle cx="20" cy="22" r="2.6" fill="currentColor"/></svg>`;

  function mountHeader() {
    const h = document.createElement("header");
    h.className = "site-header always-solid hdr-siber";
    h.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html" aria-label="Deruman, laman utama"><span class="brand-box">${logo}</span><span class="brand-txt">Deruman<small>Pembelajaran automotif</small></span></a>
      <nav class="nav" id="nav" aria-label="Utama">${NAV.map(([id, href, t, k]) => `<a href="${href}"${id === PAGE ? ' aria-current="page"' : ""}>${ikon(k)}<span>${t}</span></a>`).join("")}</nav>
      <button class="mode-chip" type="button" id="mode-btn" aria-pressed="true" title="Mod mudah: tulisan lebih besar dan penerangan ringkas untuk pelajar sekolah">Mod mudah</button>
      <a class="xp-chip" href="kuiz.html" title="Mata pengalaman anda"><svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill="#FFC83D"/></svg><span id="xp-val">0 XP</span></a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav" aria-label="Buka menu"><svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    </div>`;
    document.body.prepend(h);
    const skip = document.createElement("a"); skip.className = "skip"; skip.href = "#main"; skip.textContent = "Langkau ke kandungan";
    document.body.prepend(skip);
    const mb = $("#mode-btn", h);
    const applyMode = () => { document.documentElement.classList.toggle("mudah", !!S.mudah); mb.setAttribute("aria-pressed", !!S.mudah); mb.innerHTML = `<i class="suis" aria-hidden="true"></i><span>Mod mudah</span>`; };
    applyMode();
    mb.addEventListener("click", () => { S.mudah = !S.mudah; save(); applyMode(); document.dispatchEvent(new CustomEvent("deruman:mode", { detail: S.mudah })); toast(S.mudah ? "<b>Mod mudah dihidupkan</b><br><small>Tulisan lebih besar dan penerangan ringkas</small>" : "<b>Mod mudah dimatikan</b><br><small>Penerangan penuh untuk pelajar lanjutan</small>"); });
    const btn = $(".menu-btn", h), nav = $("#nav", h);
    btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
    if (PAGE === "home") {
      const on = () => h.classList.toggle("solid", window.scrollY > window.innerHeight * 0.6);
      on(); window.addEventListener("scroll", on, { passive: true });
    }
  }
  function updateChip() { const el = $("#xp-val"); if (el) el.innerHTML = `<b>${S.xp} XP</b><span class="xp-rank"> · ${rank(S.xp).nama}</span>`; }

  function mountFooter() {
    const f = document.createElement("footer");
    f.className = "site-footer";
    f.innerHTML = `<div class="wrap">
      <div class="foot-grid">
        <div>
          <a class="brand" href="index.html" style="color:#F3F5F7">${logo}<span>Deruman</span></a>
          <p style="margin-top:1rem;max-width:36ch">Modul pembelajaran automotif berasaskan teknologi pintar untuk pelajar sekolah dan universiti di Malaysia.</p>
        </div>
        <div><h4>Teroka</h4><ul><li><a href="kenderaan.html">Kenderaan Malaysia</a></li><li><a href="enjin.html#jenis">Jenis enjin</a></li><li><a href="makmal.html">Makmal enjin (setiap model)</a></li><li><a href="enjin.html#simulasi">Simulasi 4 lejang</a></li><li><a href="enjin.html#xr">Enjin 3D, VR & AR</a></li></ul></div>
        <div><h4>Belajar</h4><ul><li><a href="nota.html">Nota terbuka (OER)</a></li><li><a href="kuiz.html">Kuiz & lencana</a></li><li><a href="#" data-open-chat>Tanya Cikgu Enjin AI</a></li></ul></div>
        <div><h4>Projek</h4><ul><li>VTE3023 Teknologi dalam P&P TVET</li><li>Fakulti Teknikal dan Vokasional, UPSI</li><li><a href="nota.html#lesen">Lesen CC BY-SA 4.0</a></li></ul></div>
      </div>
      <div class="foot-bottom">
        <p>© ${new Date().getFullYear()} Deruman. Kandungan nota dikongsi di bawah lesen Creative Commons BY-SA 4.0.</p>
        <p>Spesifikasi kenderaan diambil daripada laman web rasmi pengeluar (disemak Disember 2026); pautan sumber disertakan pada setiap kenderaan. Bunyi enjin dijana secara digital dan bukan rakaman kenderaan sebenar. Nama model ialah tanda dagangan pemilik masing-masing.</p>
      </div>
    </div>`;
    document.body.appendChild(f);
  }

  /* ---------------- Chatbot: Cikgu Enjin AI ---------------- */
  const KB = [
    { k: ["4 lejang", "empat lejang", "kitar otto", "lejang", "four stroke"], a: "Enjin 4 lejang melengkapkan satu kitar dalam 4 pergerakan omboh (2 pusingan aci engkol):\n1. Sedutan: injap masuk buka, omboh turun, campuran udara dan bahan api masuk.\n2. Mampatan: kedua-dua injap tutup, omboh naik memampatkan campuran.\n3. Kuasa: palam pencucuh menyalakan campuran, letupan menolak omboh ke bawah.\n4. Ekzos: injap ekzos buka, omboh naik menolak gas keluar.\nCuba simulasi di halaman Enjin & simulasi." },
    { k: ["2 lejang", "dua lejang", "two stroke"], a: "Enjin 2 lejang melengkapkan kitar dalam 2 pergerakan omboh (1 pusingan aci engkol). Ia ringkas dan ringan tetapi kurang cekap dan lebih mencemar kerana minyak pelincir dibakar bersama bahan api. Dulu biasa pada motosikal seperti Yamaha RXZ." },
    { k: ["diesel", "cucuhan mampatan", "beza petrol diesel", "petrol dan diesel"], a: "Enjin diesel menyala melalui mampatan: udara dimampatkan sehingga sangat panas (nisbah mampatan kira-kira 15:1 hingga 20:1), kemudian diesel disuntik dan terbakar sendiri. Tiada palam pencucuh. Enjin petrol pula memampatkan campuran udara-petrol (kira-kira 10:1 hingga 13:1) dan menyalakannya dengan palam pencucuh. Diesel memberi tork tinggi pada rpm rendah, sebab itu ia digunakan pada pikap seperti Toyota Hilux dan Isuzu D-Max." },
    { k: ["turbo", "pengecas turbo", "turbocharger", "tgdi"], a: "Pengecas turbo menggunakan gas ekzos untuk memutar turbin, yang memutar pemampat dan memaksa lebih banyak udara masuk ke silinder. Lebih udara bermakna lebih banyak bahan api boleh dibakar, jadi enjin kecil boleh menghasilkan kuasa besar. Contoh: enjin 1.0L turbo 3 silinder Perodua Ativa menghasilkan 98 PS, setanding enjin 1.5L tanpa turbo (Myvi 1.5: 103 PS)." },
    { k: ["hibrid", "hybrid", "hev", "phev", "e:hev"], a: "Kenderaan hibrid menggabungkan enjin pembakaran dalam dan motor elektrik.\n• HEV: bateri dicas oleh enjin dan brek regeneratif (cth Honda City e:HEV).\n• PHEV: bateri lebih besar dan boleh dicas melalui palam.\n• EREV/range extender: enjin hanya menjana elektrik untuk motor." },
    { k: ["ev", "elektrik", "kereta elektrik", "bev", "bateri", "motor elektrik"], a: "Kenderaan elektrik bateri (BEV) menggunakan motor elektrik yang dikuasakan bateri. Tiada enjin pembakaran, tiada ekzos dan tiada kotak gear berbilang kelajuan. Tork maksimum tersedia serta-merta dari 0 rpm. Contoh di Malaysia: Proton e.MAS 7 dan BYD Atto 3. Bunyi yang kedengaran ialah dengungan motor dan bunyi tayar." },
    { k: ["sesaran", "cc", "kapasiti enjin", "displacement"], a: "Sesaran enjin = π/4 × D² × L × N\nD = diameter lubang silinder, L = panjang lejang, N = bilangan silinder.\nContoh enjin 2NR-VE (Myvi 1.5): D = 7.25 cm, L = 9.06 cm, N = 4 → 0.7854 × 52.56 × 9.06 × 4 ≈ 1496 cc." },
    { k: ["nisbah mampatan", "compression ratio"], a: "Nisbah mampatan = (isi padu sesaran + isi padu kebuk pembakaran) ÷ isi padu kebuk pembakaran. Nisbah lebih tinggi biasanya lebih cekap tetapi memerlukan bahan api dengan nombor oktana lebih tinggi untuk mengelakkan ketukan (knocking)." },
    { k: ["rpm", "putaran"], a: "rpm (revolutions per minute) ialah bilangan pusingan aci engkol seminit. Takometer memaparkan nilai ini. Zon merah (redline) ialah had rpm selamat. Dalam enjin 4 lejang, frekuensi letupan = (rpm ÷ 60) × (bilangan silinder ÷ 2). Inilah yang menentukan 'pic' bunyi enjin." },
    { k: ["bunyi enjin", "deruman", "bunyi", "kenapa bunyi berbeza"], a: "Bunyi enjin berbeza kerana bilangan silinder, susunan silinder, susunan penyalaan, rpm, reka bentuk ekzos dan kehadiran turbo. Enjin 3 silinder kedengaran lebih 'kasar' dan tidak sekata, 4 silinder lebih licin, diesel ada bunyi ketukan, dan motosikal 1 silinder berbunyi 'dentum'. Cuba bandingkan dalam studio bunyi di halaman Kenderaan." },
    { k: ["kuasa kuda", "hp", "ps", "kw", "kuasa", "tork", "nm"], a: "Kuasa (kW, hp atau PS) ialah kadar kerja dilakukan; tork (Nm) ialah daya pusingan. Kuasa = tork × kelajuan sudut. 1 PS ≈ 0.7355 kW, 1 hp ≈ 0.7457 kW. Tork tinggi pada rpm rendah memudahkan menarik beban; kuasa tinggi memberi kelajuan maksimum." },
    { k: ["cvt", "d-cvt", "dct", "transmisi", "gear", "automatik", "manual"], a: "Jenis transmisi biasa:\n• Manual: pemandu menukar gear dengan klac.\n• Automatik (AT): penukar tork dan set gear planet.\n• CVT: tali sawat besi dan dua takal, nisbah berubah secara berterusan.\n• D-CVT (Perodua): CVT dengan laluan gear tambahan untuk kelajuan tinggi.\n• DCT (Proton 7DCT): dua klac, satu untuk gear ganjil dan satu untuk genap, pertukaran pantas." },
    { k: ["palam pencucuh", "spark plug", "penyalaan"], a: "Palam pencucuh menghasilkan percikan elektrik untuk menyalakan campuran udara-bahan api pada hujung lejang mampatan. Ia hanya terdapat pada enjin petrol. Palam haus menyebabkan enjin sukar dihidupkan, tersentak dan boros." },
    { k: ["minyak enjin", "pelinciran", "servis", "tukar minyak"], a: "Minyak enjin melincir, menyejuk dan membersihkan bahagian dalam enjin. Ikut jadual servis dalam buku manual pengeluar (biasanya mengikut jarak atau tempoh). Periksa paras minyak menggunakan batang celup ketika enjin sejuk dan kereta di tempat rata." },
    { k: ["penyejukan", "radiator", "overheat", "panas lampau", "coolant"], a: "Sistem penyejukan mengalirkan bahan penyejuk melalui jaket air enjin ke radiator menggunakan pam air, dikawal oleh termostat. Jika enjin panas lampau, berhenti di tempat selamat dan matikan enjin. Jangan buka penutup radiator semasa panas kerana cecair bertekanan boleh melecur." },
    { k: ["omboh", "piston", "rod penyambung", "aci engkol", "crankshaft"], a: "Omboh bergerak naik turun dalam silinder. Rod penyambung menghubungkan omboh ke aci engkol, yang menukar gerakan salingan (naik-turun) kepada gerakan putaran. Roda tenaga di hujung aci engkol melicinkan putaran." },
    { k: ["injap", "aci sesondol", "camshaft", "vvt", "dohc", "sohc"], a: "Aci sesondol membuka dan menutup injap masuk dan ekzos pada masa yang tepat. Ia berputar separuh kelajuan aci engkol. SOHC = satu aci sesondol, DOHC = dua aci sesondol. VVT (Variable Valve Timing) melaraskan masa injap mengikut rpm untuk kecekapan dan kuasa." },
    { k: ["silinder", "sebaris", "enjin v", "boxer", "susunan"], a: "Susunan silinder biasa:\n• Sebaris (inline): semua silinder dalam satu barisan, ringkas dan murah (kebanyakan kereta Malaysia).\n• V: dua baris membentuk huruf V, lebih padat untuk 6 silinder ke atas.\n• Mendatar/boxer: silinder berlawanan, pusat graviti rendah (Subaru, Porsche)." },
    { k: ["keselamatan bengkel", "keselamatan", "ppe", "bengkel"], a: "Asas keselamatan bengkel automotif: pakai kasut keselamatan, cermin mata dan sarung tangan yang sesuai; gunakan penyokong kenderaan (jack stand), bukan jek sahaja; putuskan terminal negatif bateri sebelum kerja elektrik; jangan sentuh bahagian enjin yang panas atau berputar; simpan bahan mudah terbakar jauh dari percikan." },
    { k: ["rotari", "wankel", "rx"], a: "Enjin rotari (Wankel) menggunakan rotor berbentuk segi tiga yang berputar dalam ruang bujur, menggantikan omboh. Ia padat dan licin pada rpm tinggi tetapi kurang cekap bahan api. Contoh terkenal: Mazda RX-7 dan RX-8." }
  ];
  const STOP = new Set("apa apakah itu ini yang dan atau ke di dari untuk dengan saya aku nak mahu boleh tak tidak bagaimana macam mana kenapa mengapa terangkan jelaskan beritahu tolong sikit cikgu the is a of what how".split(" "));
  const norm = s => s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}.:\s-]/gu, " ").replace(/\s+/g, " ").trim();

  function vehicleAnswer(q) {
    const list = window.KENDERAAN || [];
    const hits = list.filter(v => {
      const keys = [v.id, v.model.toLowerCase(), v.model.toLowerCase().split(" ")[0]];
      return keys.some(k => k.length > 1 && new RegExp(`(^|\\s)${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\s|$)`).test(q));
    });
    if (!hits.length) return null;
    const uniq = [...new Map(hits.map(v => [v.id, v])).values()];
    if (uniq.length >= 2) {
      const [a, b] = uniq;
      return `Perbandingan ${a.jenama} ${a.model} dan ${b.jenama} ${b.model}:\n• Enjin: ${a.enjin} | ${b.enjin}\n• Kuasa: ${a.kuasa} PS | ${b.kuasa} PS\n• Tork: ${a.tork} Nm | ${b.tork} Nm\n• Transmisi: ${a.transmisi} | ${b.transmisi}\n• Bahan api: ${a.bahanApi} | ${b.bahanApi}`;
    }
    const v = uniq[0], name = `${v.jenama} ${v.model}`;
    if (/\b(cc|sesaran|kapasiti)\b/.test(q)) return v.cc ? `${name} mempunyai sesaran ${v.cc} cc (${v.enjin}).` : `${name} ialah kenderaan elektrik, jadi tiada sesaran enjin (cc).`;
    if (/\b(kuasa|hp|ps|kw)\b/.test(q)) return `${name} menghasilkan ${v.kuasa} PS (${v.kw || (v.kuasa * 0.7355).toFixed(0)} kW)${v.sumber ? ` mengikut ${v.sumber.nama}` : ""}.`;
    if (/\btork|nm\b/.test(q)) return `${name} menghasilkan tork maksimum ${v.tork} Nm${v.sumber ? ` mengikut ${v.sumber.nama}` : ""}.`;
    if (/\b(gear|transmisi|kotak gear|cvt|dct)\b/.test(q)) return `${name} menggunakan transmisi ${v.transmisi}.`;
    if (/\b(minyak|bahan api|petrol|diesel|ron)\b/.test(q)) return `${name} menggunakan ${v.bahanApi}.`;
    if (/\b(silinder)\b/.test(q)) return v.silinder ? `${name} mempunyai ${v.silinder} silinder.` : `${name} tiada silinder kerana ia digerakkan motor elektrik.`;
    return `${name} (${window.JENIS_BADAN[v.badan]})\n• Enjin: ${v.enjin}\n• Kuasa: ${v.kuasa} PS, tork ${v.tork} Nm\n• Transmisi: ${v.transmisi}\n• Bahan api: ${v.bahanApi}\n${v.info}\n${v.sumber ? `Sumber: ${v.sumber.nama}\n` : ""}Anda boleh dengar bunyi enjinnya di halaman Kenderaan.`;
  }

  function localAnswer(text) {
    const q = norm(text);
    const v = vehicleAnswer(q); if (v) return v;
    const words = q.split(" ").filter(w => w && !STOP.has(w));
    let best = null, bestScore = 0;
    KB.forEach(e => {
      let s = 0;
      e.k.forEach(k => { if ((" " + q + " ").includes(" " + k + " ")) s += k.split(" ").length * 3; else k.split(" ").forEach(p => { if (p.length > 2 && words.includes(p)) s += 1; }); });
      if (s > bestScore) { bestScore = s; best = e; }
    });
    if (best && bestScore >= 2) return best.a;
    if (/^(hai|hi|helo|hello|salam|assalamualaikum)/.test(q)) return "Salam! Saya Cikgu Enjin. Tanya saya tentang jenis enjin, kitar 4 lejang, turbo, EV, transmisi atau mana-mana kenderaan seperti Myvi, X50 dan Hilux.";
    return "Saya belum pasti tentang soalan itu. Cuba tanya dengan kata kunci seperti: 4 lejang, diesel, turbo, hibrid, EV, sesaran, transmisi, atau nama kenderaan (Myvi, Saga, X50, Hilux, Atto 3).";
  }

  let apiDown = false;
  const history = [];
  async function askAI(text) {
    history.push({ role: "user", content: text });
    if (!apiDown && location.protocol.startsWith("http")) {
      try {
        const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 15000);
        const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.slice(-8) }), signal: ctl.signal });
        clearTimeout(to);
        if (r.ok) {
          const d = await r.json();
          if (d && d.reply) { history.push({ role: "assistant", content: d.reply }); setMode(true); return d.reply; }
        }
        apiDown = true;
      } catch (e) { apiDown = true; }
    }
    setMode(false);
    const a = localAnswer(text); history.push({ role: "assistant", content: a }); return a;
  }
  function setMode(ai) { const m = $("#chat-mode"); if (m) m.textContent = ai ? "Dikuasakan Cloudflare Workers AI" : "Mod pangkalan pengetahuan (luar talian)"; }

  function mountChat() {
    const fab = document.createElement("button");
    fab.className = "chat-fab"; fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "chat");
    fab.innerHTML = `<i class="avatar">${maskot()}</i><span>Tanya Cikgu Enjin</span>`;
    const box = document.createElement("section");
    box.className = "chat"; box.id = "chat"; box.setAttribute("aria-label", "Chatbot Cikgu Enjin AI");
    box.innerHTML = `<div class="chat-head"><i class="avatar">${maskot()}</i><div><b>Cikgu Enjin AI</b><small id="chat-mode">Pembantu pembelajaran automotif</small></div><button aria-label="Tutup chatbot">×</button></div>
      <div class="chat-log" id="chat-log" aria-live="polite"></div>
      <div class="chat-sugg">${["Apa itu 4 lejang?", "Beza petrol dan diesel", "Bagaimana turbo berfungsi?", "Spesifikasi Myvi"].map(s => `<button type="button">${s}</button>`).join("")}</div>
      <form class="chat-form"><label class="sr-only" for="chat-in">Soalan anda</label><input id="chat-in" class="input" autocomplete="off" placeholder="Tanya tentang enjin atau kereta…" maxlength="400"><button class="btn btn-primary btn-small" type="submit">Hantar</button></form>`;
    document.body.append(fab, box);
    const log = $("#chat-log", box), input = $("#chat-in", box);
    const add = (t, who) => { const m = document.createElement("div"); m.className = "msg " + who; m.textContent = t; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; };
    add("Salam! Saya Cikgu Enjin. Tanya apa-apa tentang enjin, kenderaan Malaysia, atau topik dalam nota.", "bot");
    const open = o => { box.classList.toggle("open", o); fab.setAttribute("aria-expanded", o); if (o) input.focus(); };
    fab.addEventListener("click", () => open(!box.classList.contains("open")));
    $(".chat-head button", box).addEventListener("click", () => open(false));
    document.addEventListener("click", e => { if (e.target.closest("[data-open-chat]")) { e.preventDefault(); open(true); } });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && box.classList.contains("open")) open(false); });
    async function send(text) {
      if (!text.trim()) return;
      add(text, "me"); input.value = "";
      const t = add("Sedang menaip…", "bot typing");
      const a = await askAI(text);
      t.classList.remove("typing"); t.textContent = a; log.scrollTop = log.scrollHeight;
      S.chats++; save(); if (S.chats >= 3) award("penyoal");
    }
    $(".chat-form", box).addEventListener("submit", e => { e.preventDefault(); send(input.value); });
    box.querySelectorAll(".chat-sugg button").forEach(b => b.addEventListener("click", () => send(b.textContent)));
  }

  /* ---------------- Mula ---------------- */
  mountHeader(); mountFooter(); mountChat(); mountMaskot(); updateChip();
  if (!S.visited.includes(PAGE)) { S.visited.push(PAGE); save(); }
  if (NAV.every(([id]) => S.visited.includes(id))) setTimeout(() => award("peneroka"), 800);

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
