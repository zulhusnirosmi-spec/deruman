/* =========================================================
   Deruman — data kenderaan Malaysia
   Spesifikasi diambil daripada laman web / brosur rasmi pengeluar
   (disemak 17 Dis 2026). Medan "sumber" menyimpan pautan rujukan.
   kuasa = PS (kuasa kuda metrik), kw = kilowatt seperti dicetak pengeluar.
   Medan "bunyi" mengawal penjana bunyi enjin (js/engine-audio.js).
   Medan "rakaman" boleh diisi laluan fail audio sebenar, cth "audio/myvi.mp3".
   ========================================================= */
window.KENDERAAN = [
  {
    id: "axia", jenama: "Perodua", model: "Axia", badan: "hatchback", kategori: "ICE",
    enjin: "1.0L 1KR-VE, 3 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 998, silinder: 3, kuasa: 68, tork: 91, kw: 50, transmisi: "D-CVT",
    info: "Kereta paling mampu milik di Malaysia. Enjin 3 silinder ringan dan jimat, sesuai untuk pemanduan bandar.",
    bunyi: { jenis: "petrol", idle: 850, redline: 6500, nada: 150, kasar: 0.35, turbo: 0 }, rakaman: null,
    sumber: { nama: "perodua.com.my", url: "https://www.perodua.com.my/our-models/hatchback/axia" }
  },
  {
    id: "myvi", jenama: "Perodua", model: "Myvi 1.5", badan: "hatchback", kategori: "ICE",
    enjin: "1.5L 2NR-VE, 4 silinder sebaris, Dual VVT-i", bahanApi: "Petrol RON95",
    cc: 1496, silinder: 4, kuasa: 103, tork: 137, kw: 76, transmisi: "D-CVT",
    info: "Antara kereta paling laris di Malaysia. Enjin 4 silinder dengan pemasaan injap berubah (VVT-i) di kedua-dua aci sesondol.",
    bunyi: { jenis: "petrol", idle: 750, redline: 6500, nada: 170, kasar: 0.25, turbo: 0 }, rakaman: null,
    sumber: { nama: "perodua.com.my", url: "https://www.perodua.com.my/our-models/hatchback/myvi" }
  },
  {
    id: "bezza", jenama: "Perodua", model: "Bezza 1.3", badan: "sedan", kategori: "ICE",
    enjin: "1.3L 1NR-VE, 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1329, silinder: 4, kuasa: 95, tork: 121, kw: 70, transmisi: "D-CVT",
    info: "Sedan kompak tempatan. Berkongsi keluarga enjin NR dengan Myvi.",
    bunyi: { jenis: "petrol", idle: 750, redline: 6300, nada: 180, kasar: 0.22, turbo: 0 }, rakaman: null,
    sumber: { nama: "perodua.com.my", url: "https://www.perodua.com.my/our-models/sedan/bezza" }
  },
  {
    id: "ativa", jenama: "Perodua", model: "Ativa", badan: "suv", kategori: "ICE",
    enjin: "1.0L 1KR-VE Turbo, 3 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 998, silinder: 3, kuasa: 98, tork: 140, kw: 72, transmisi: "D-CVT",
    info: "Perodua pertama dengan pengecas turbo. Turbo menambah tork tanpa membesarkan enjin.",
    bunyi: { jenis: "turbo", idle: 800, redline: 6000, nada: 140, kasar: 0.35, turbo: 0.6 }, rakaman: null,
    sumber: { nama: "perodua.com.my", url: "https://www.perodua.com.my/our-models/suv/ativa" }
  },
  {
    id: "alza", jenama: "Perodua", model: "Alza", badan: "mpv", kategori: "ICE",
    enjin: "1.5L 2NR-VE, 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1496, silinder: 4, kuasa: 106, tork: 138, kw: 78, transmisi: "D-CVT",
    info: "MPV 7 tempat duduk untuk keluarga. Enjin sama keluarga dengan Myvi 1.5.",
    bunyi: { jenis: "petrol", idle: 750, redline: 6300, nada: 160, kasar: 0.25, turbo: 0 }, rakaman: null,
    sumber: { nama: "perodua.com.my", url: "https://www.perodua.com.my/our-models/mpv/new-alza" }
  },
  {
    id: "saga", jenama: "Proton", model: "Saga", badan: "sedan", kategori: "ICE",
    enjin: "1.5L i-GT (tanpa turbo), 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1499, silinder: 4, kuasa: 120, tork: 150, kw: 88, transmisi: "Automatik 4 kelajuan / CVT",
    info: "Nama Saga digunakan sejak kereta nasional pertama pada 1985. Saga baharu (2025) menukar enjin CamPro 1.3L kepada enjin i-GT 1.5L.",
    bunyi: { jenis: "petrol", idle: 800, redline: 6200, nada: 165, kasar: 0.3, turbo: 0 }, rakaman: null,
    sumber: { nama: "proton.com", url: "https://www.proton.com/en/models/saga" }
  },
  {
    id: "x50", jenama: "Proton", model: "X50", badan: "suv", kategori: "ICE",
    enjin: "i-GT 1.5TD (turbo, suntikan terus), 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1499, silinder: 4, kuasa: 181, tork: 290, kw: 133, transmisi: "7DCT (klac berkembar)",
    info: "SUV kompak Proton. Versi baharu memakai enjin i-GT 1.5TD: turbo + suntikan terus (TD) memberi kuasa tinggi daripada enjin 1.5L.",
    bunyi: { jenis: "turbo", idle: 800, redline: 6200, nada: 125, kasar: 0.4, turbo: 0.8 }, rakaman: null,
    sumber: { nama: "proton.com", url: "https://www.proton.com/en/models/x50" }
  },
  {
    id: "x70", jenama: "Proton", model: "X70", badan: "suv", kategori: "ICE",
    enjin: "i-GT 1.5TD (turbo, suntikan terus), 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1499, silinder: 4, kuasa: 181, tork: 290, kw: 133, transmisi: "7DCT (klac berkembar)",
    info: "SUV Proton pertama, dibangunkan bersama Geely. Versi kini berkongsi enjin i-GT 1.5TD dengan X50.",
    bunyi: { jenis: "turbo", idle: 780, redline: 6000, nada: 115, kasar: 0.38, turbo: 0.75 }, rakaman: null,
    sumber: { nama: "proton.com", url: "https://www.proton.com/en/models/x70" }
  },
  {
    id: "s70", jenama: "Proton", model: "S70", badan: "sedan", kategori: "ICE",
    enjin: "i-GT 1.5TD (turbo, suntikan terus), 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1499, silinder: 4, kuasa: 181, tork: 290, kw: 133, transmisi: "7DCT (klac berkembar)",
    info: "Sedan Proton. Ditawarkan dengan enjin i-GT 1.5 biasa atau 1.5TD bertubo; data di sini untuk 1.5TD.",
    bunyi: { jenis: "turbo", idle: 800, redline: 6200, nada: 130, kasar: 0.35, turbo: 0.65 }, rakaman: null,
    sumber: { nama: "proton.com", url: "https://www.proton.com/en/models/s70-flagship-premium" }
  },
  {
    id: "emas7", jenama: "Proton", model: "e.MAS 7", badan: "suv", kategori: "NEV",
    enjin: "Motor elektrik tunggal (pacuan roda hadapan)", bahanApi: "Elektrik (bateri LFP)",
    cc: 0, silinder: 0, kuasa: 218, tork: 320, kw: 160, transmisi: "Gear tunggal",
    info: "Kenderaan elektrik bateri (BEV) pertama Proton. Tiada enjin pembakaran, jadi tiada bunyi ekzos.",
    bunyi: { jenis: "ev", idle: 0, redline: 14000, nada: 0, kasar: 0, turbo: 0 }, rakaman: null,
    sumber: { nama: "emas.proton.com", url: "https://emas.proton.com/e-mas-7/" }
  },
  {
    id: "city", jenama: "Honda", model: "City", badan: "sedan", kategori: "ICE",
    enjin: "1.5L i-VTEC DOHC, 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1498, silinder: 4, kuasa: 121, tork: 145, kw: 89, transmisi: "CVT",
    info: "Sedan popular di Malaysia. Turut ditawarkan dalam versi hibrid e:HEV.",
    bunyi: { jenis: "petrol", idle: 700, redline: 6800, nada: 190, kasar: 0.18, turbo: 0 }, rakaman: null,
    sumber: { nama: "honda.com.my", url: "https://www.honda.com.my/model/city/spec" }
  },
  {
    id: "vios", jenama: "Toyota", model: "Vios", badan: "sedan", kategori: "ICE",
    enjin: "1.5L 2NR-VE Dual VVT-i, 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1496, silinder: 4, kuasa: 106, tork: 138, kw: 78, transmisi: "CVT 7 langkah",
    info: "Sedan kompak Toyota. Enjin keluarga NR yang sama digunakan oleh beberapa model Perodua.",
    bunyi: { jenis: "petrol", idle: 700, redline: 6400, nada: 175, kasar: 0.22, turbo: 0 }, rakaman: null,
    sumber: { nama: "toyota.com.my", url: "https://www.toyota.com.my/en/models/vios/new-vios-1-5e-at.html" }
  },
  {
    id: "civicr", jenama: "Honda", model: "Civic Type R", badan: "hatchback", kategori: "ICE",
    enjin: "2.0L VTEC Turbo, 4 silinder sebaris", bahanApi: "Petrol RON97",
    cc: 1996, silinder: 4, kuasa: 319, tork: 420, kw: 235, transmisi: "Manual 6 kelajuan",
    info: "Hatchback prestasi tinggi. Contoh bagaimana turbo dan reka bentuk ekzos menghasilkan bunyi yang lebih agresif.",
    bunyi: { jenis: "turbo", idle: 900, redline: 7200, nada: 120, kasar: 0.6, turbo: 0.9 }, rakaman: null,
    sumber: { nama: "honda.com.my", url: "https://www.honda.com.my/model/type-r" }
  },
  {
    id: "hilux", jenama: "Toyota", model: "Hilux 2.8", badan: "pikap", kategori: "ICE",
    enjin: "2.8L 1GD-FTV turbodiesel, 4 silinder sebaris", bahanApi: "Diesel",
    cc: 2755, silinder: 4, kuasa: 204, tork: 500, kw: 150, transmisi: "Automatik 6 kelajuan",
    info: "Pikap yang lazim di ladang dan tapak projek. Enjin diesel menyala melalui mampatan, bukan palam pencucuh.",
    bunyi: { jenis: "diesel", idle: 700, redline: 4400, nada: 95, kasar: 0.55, turbo: 0.45 }, rakaman: null,
    sumber: { nama: "toyota.com.my", url: "https://www.toyota.com.my/en/models/hilux/hilux-double-cab-2-8-rouge-at-4wd.html" }
  },
  {
    id: "dmax", jenama: "Isuzu", model: "D-Max 3.0", badan: "pikap", kategori: "ICE",
    enjin: "3.0L 4JJ3-TCX turbodiesel, 4 silinder sebaris", bahanApi: "Diesel",
    cc: 2999, silinder: 4, kuasa: 190, tork: 450, kw: 140, transmisi: "Automatik 6 kelajuan",
    info: "Pikap diesel bertork tinggi untuk kerja berat.",
    bunyi: { jenis: "diesel", idle: 680, redline: 4200, nada: 85, kasar: 0.6, turbo: 0.4 }, rakaman: null,
    sumber: { nama: "isuzu.net.my", url: "https://pickuptruck.isuzu.net.my/wp-content/uploads/2026/05/ISUZU-D-MAX-X-Terrain_Digital-Specsheet_A4_PM.pdf" }
  },
  {
    id: "atto3", jenama: "BYD", model: "Atto 3", badan: "suv", kategori: "NEV",
    enjin: "Motor elektrik segerak magnet kekal", bahanApi: "Elektrik (bateri Blade LFP)",
    cc: 0, silinder: 0, kuasa: 204, tork: 310, kw: 150, transmisi: "Gear tunggal",
    info: "Antara EV paling popular di Malaysia. Tork maksimum tersedia serta-merta dari 0 rpm.",
    bunyi: { jenis: "ev", idle: 0, redline: 15000, nada: 0, kasar: 0, turbo: 0 }, rakaman: null,
    sumber: { nama: "byd.com (Malaysia)", url: "https://www.byd.com/material/byd-site/my/product/atto3/BYD-ATTO-Malaysia.pdf" }
  },
  {
    id: "y15", jenama: "Yamaha", model: "Y15ZR", badan: "motosikal", kategori: "Motosikal",
    enjin: "149.7cc SOHC 4 injap, 1 silinder, penyejukan cecair", bahanApi: "Petrol RON95",
    cc: 150, silinder: 1, kuasa: 15.4, tork: 13.8, kw: 11.3, transmisi: "Manual 5 kelajuan",
    info: "Motosikal kapcai kegemaran anak muda Malaysia. Satu silinder menghasilkan bunyi 'dentum' yang jelas.",
    bunyi: { jenis: "moto", idle: 1400, redline: 10500, nada: 220, kasar: 0.45, turbo: 0 }, rakaman: null,
    sumber: { nama: "yamaha-motor.com.my", url: "https://www.yamaha-motor.com.my/portfolio_page/y15zr/" }
  },
  {
    id: "ex5", jenama: "Honda", model: "EX5", badan: "motosikal", kategori: "Motosikal",
    enjin: "110cc SOHC, 1 silinder, penyejukan udara", bahanApi: "Petrol RON95",
    cc: 109, silinder: 1, kuasa: 8.7, tork: 8.6, kw: 6.37, transmisi: "Rotari 4 kelajuan",
    info: "Motosikal ikonik untuk kegunaan harian dan penghantaran. Enjin ringkas dan mudah diselenggara.",
    bunyi: { jenis: "moto", idle: 1500, redline: 8500, nada: 240, kasar: 0.3, turbo: 0 }, rakaman: null,
    sumber: { nama: "boonsiewhonda.com.my", url: "https://boonsiewhonda.com.my/honda-introduces-limited-edition-of-honda-ex5/" }
  }
];

window.JENIS_BADAN = {
  hatchback: "Hatchback", sedan: "Sedan", suv: "SUV", mpv: "MPV", pikap: "Pikap", motosikal: "Motosikal"
};

/* ---------------------------------------------------------
   Foto sebenar setiap model (Wikimedia Commons, lesen bebas).
   Imej dimuatkan terus dari Commons; kredit wajib dipaparkan.
   --------------------------------------------------------- */
window.FOTO = {
  axia:   { f: "2024 Perodua Axia 1.0 X front.jpg", h: "3e", by: "LuvsMG481", lic: "CC BY-SA 4.0" },
  myvi:   { f: "Perodua Myvi 1.5 VVT-i AV (III, Facelift) – f 13032025.jpg", h: "6b", by: "M 93", lic: "CC BY-SA 3.0 de" },
  bezza:  { f: "Perodua Bezza Advance.jpg", h: "51", by: "PAULTAN.ORG", lic: "CC BY-SA 4.0" },
  ativa:  { f: "2024 Perodua Ativa AV front.jpg", h: "87", by: "LuvsMG481", lic: "CC BY-SA 4.0" },
  alza:   { f: "Perodua Alza 1.5 VVT-i AV (II) – f 13032025.jpg", h: "18", by: "M 93", lic: "CC BY-SA 3.0 de" },
  saga:   { f: "Proton Saga 2019 White.jpg", h: "3a", by: "Fyc09913", lic: "CC BY 4.0", nota: "Saga generasi sebelum (2019)" },
  x50:    { f: "Proton X50 1.5 TGDi Flagship – f 13032025.jpg", h: "19", by: "M 93", lic: "CC BY-SA 3.0 de", nota: "X50 sebelum facelift" },
  x70:    { f: "2024 Proton X70 Executive front (1).jpg", h: "b7", by: "LuvsMG481", lic: "CC BY-SA 4.0", nota: "X70 model 2024" },
  s70:    { f: "Proton S70 1.5 T Flagship – f 13032025.jpg", h: "76", by: "M 93", lic: "CC BY-SA 3.0 de", nota: "S70 1.5T versi awal" },
  emas7:  { f: "Proton e.MAS 7 (ASEAN Unity Drive 2025).jpg", h: "d4", by: "Hdbdp4", lic: "CC BY 4.0" },
  city:   { f: "Honda City 1.5 i-VTEC V (VIII, Facelift) – f 22032025.jpg", h: "e7", by: "M 93", lic: "CC BY-SA 3.0 de" },
  vios:   { f: "Toyota Vios 1.5 VVT-i G (IV) – f 13032025.jpg", h: "a3", by: "M 93", lic: "CC BY-SA 3.0 de" },
  civicr: { f: "Honda Civic Type R (FL5) Washington DC Metro Area, USA.jpg", h: "7a", by: "OWS Photography", lic: "CC BY 4.0" },
  hilux:  { f: "2016 Toyota HiLux Invincible D-4D 4WD 2.4 Front.jpg", h: "1b", by: "Vauxford", lic: "CC BY-SA 4.0", nota: "Hilux 2016 (generasi sama, rupa lebih awal)" },
  dmax:   { f: "Isuzu D-Max (third generation) autoMOBIL Tübingen 2025 DSC 2758.jpg", h: "0d", by: "Alexander Migl", lic: "CC BY-SA 4.0" },
  atto3:  { f: "BYD Atto 3 1X7A6491.jpg", h: "3e", by: "Alexander Migl", lic: "CC BY-SA 4.0" },
  y15:    { f: "Yamaha Y15ZR.jpg", h: "fb", by: "Jolt737", lic: "CC BY-SA 4.0" },
  ex5:    { f: "Honda Ex5.jpg", h: "84", by: "ウェルワィ", lic: "CC BY-SA 3.0" }
};
window.LESEN_URL = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 3.0 de": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/"
};
window.fotoSrc = function (id, w) {
  if (!window.FOTO[id]) return "";
  /* dihidang oleh Worker (src/worker.js) dari cache Cloudflare; asal: Wikimedia Commons */
  return `/foto/${id}-${(w || 500) > 500 ? 960 : 500}.jpg`;
};
window.fotoPage = function (id) { const p = window.FOTO[id]; return p ? "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(p.f.replace(/ /g, "_")) : ""; };
/* <figure> foto + kredit; jika gagal dimuatkan, siluet dipaparkan */
window.fotoHTML = function (v, opt) {
  opt = opt || {};
  const p = window.FOTO[v.id];
  const sil = window.carSVG ? carSVG(v.badan) : "";
  if (!p) return `<div class="foto foto-none">${sil}</div>`;
  const credit = `${p.nota ? "Dalam foto: " + p.nota + ". " : ""}Foto: ${p.by}, ${p.lic}, Wikimedia Commons`;
  return `<figure class="foto${opt.cls ? " " + opt.cls : ""}">
    <img src="${fotoSrc(v.id, opt.w || 640)}" alt="${v.jenama} ${v.model}" loading="${opt.eager ? "eager" : "lazy"}" decoding="async"
      onerror="this.parentNode.classList.add('foto-fail')">
    <div class="foto-sil" aria-hidden="true">${sil}</div>
    <figcaption>${opt.link === false ? credit : `<a href="${fotoPage(v.id)}" target="_blank" rel="noopener">${credit}</a>`}</figcaption>
  </figure>`;
};
