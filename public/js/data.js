/* =========================================================
   Deruman — data kenderaan Malaysia
   Spesifikasi ialah angka pengeluar yang dibundarkan (anggaran).
   Semak brosur rasmi sebelum digunakan dalam penilaian.
   Medan "bunyi" mengawal penjana bunyi enjin (js/engine-audio.js).
   Medan "rakaman" boleh diisi laluan fail audio sebenar, cth "audio/myvi.mp3".
   ========================================================= */
window.KENDERAAN = [
  {
    id: "axia", jenama: "Perodua", model: "Axia", badan: "hatchback", kategori: "ICE",
    enjin: "1.0L 1KR-VE, 3 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 998, silinder: 3, kuasa: 67, tork: 91, transmisi: "D-CVT",
    info: "Kereta paling mampu milik di Malaysia. Enjin 3 silinder ringan dan jimat, sesuai untuk pemanduan bandar.",
    bunyi: { jenis: "petrol", idle: 850, redline: 6500, nada: 150, kasar: 0.35, turbo: 0 }, rakaman: null
  },
  {
    id: "myvi", jenama: "Perodua", model: "Myvi 1.5", badan: "hatchback", kategori: "ICE",
    enjin: "1.5L 2NR-VE, 4 silinder sebaris, Dual VVT-i", bahanApi: "Petrol RON95",
    cc: 1496, silinder: 4, kuasa: 103, tork: 136, transmisi: "D-CVT",
    info: "Antara kereta paling laris di Malaysia. Enjin 4 silinder dengan pemasaan injap berubah (VVT-i) di kedua-dua aci sesondol.",
    bunyi: { jenis: "petrol", idle: 750, redline: 6500, nada: 170, kasar: 0.25, turbo: 0 }, rakaman: null
  },
  {
    id: "bezza", jenama: "Perodua", model: "Bezza 1.3", badan: "sedan", kategori: "ICE",
    enjin: "1.3L 1NR-VE, 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1329, silinder: 4, kuasa: 95, tork: 119, transmisi: "D-CVT",
    info: "Sedan kompak tempatan. Berkongsi keluarga enjin NR dengan Myvi.",
    bunyi: { jenis: "petrol", idle: 750, redline: 6300, nada: 180, kasar: 0.22, turbo: 0 }, rakaman: null
  },
  {
    id: "ativa", jenama: "Perodua", model: "Ativa", badan: "suv", kategori: "ICE",
    enjin: "1.0L 1KR-VET turbo, 3 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 996, silinder: 3, kuasa: 98, tork: 140, transmisi: "D-CVT",
    info: "Perodua pertama dengan pengecas turbo. Turbo menambah tork tanpa membesarkan enjin.",
    bunyi: { jenis: "turbo", idle: 800, redline: 6000, nada: 140, kasar: 0.35, turbo: 0.6 }, rakaman: null
  },
  {
    id: "alza", jenama: "Perodua", model: "Alza", badan: "mpv", kategori: "ICE",
    enjin: "1.5L 2NR-VE, 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1496, silinder: 4, kuasa: 106, tork: 138, transmisi: "D-CVT",
    info: "MPV 7 tempat duduk untuk keluarga. Enjin sama keluarga dengan Myvi 1.5.",
    bunyi: { jenis: "petrol", idle: 750, redline: 6300, nada: 160, kasar: 0.25, turbo: 0 }, rakaman: null
  },
  {
    id: "saga", jenama: "Proton", model: "Saga", badan: "sedan", kategori: "ICE",
    enjin: "1.3L VVT, 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1332, silinder: 4, kuasa: 95, tork: 120, transmisi: "Automatik 4 kelajuan",
    info: "Nama Saga digunakan sejak kereta nasional pertama pada 1985. Model kini memakai enjin VVT 1.3L.",
    bunyi: { jenis: "petrol", idle: 800, redline: 6200, nada: 165, kasar: 0.3, turbo: 0 }, rakaman: null
  },
  {
    id: "x50", jenama: "Proton", model: "X50", badan: "suv", kategori: "ICE",
    enjin: "1.5L TGDi turbo, 3 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1477, silinder: 3, kuasa: 177, tork: 255, transmisi: "7DCT (klac berkembar)",
    info: "SUV kompak berasaskan platform BMA Geely. Suntikan terus (GDi) dan turbo memberi kuasa tinggi daripada 3 silinder.",
    bunyi: { jenis: "turbo", idle: 800, redline: 6200, nada: 125, kasar: 0.4, turbo: 0.8 }, rakaman: null
  },
  {
    id: "x70", jenama: "Proton", model: "X70", badan: "suv", kategori: "ICE",
    enjin: "1.5L TGDi turbo, 3 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1477, silinder: 3, kuasa: 177, tork: 255, transmisi: "7DCT (klac berkembar)",
    info: "SUV Proton pertama, dibangunkan bersama Geely. Versi kini berkongsi enjin dengan X50.",
    bunyi: { jenis: "turbo", idle: 780, redline: 6000, nada: 115, kasar: 0.38, turbo: 0.75 }, rakaman: null
  },
  {
    id: "s70", jenama: "Proton", model: "S70", badan: "sedan", kategori: "ICE",
    enjin: "1.5L TGDi turbo, 3 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1477, silinder: 3, kuasa: 150, tork: 226, transmisi: "7DCT (klac berkembar)",
    info: "Sedan berasaskan Geely Emgrand. Contoh enjin kecil bertenaga tinggi melalui turbo.",
    bunyi: { jenis: "turbo", idle: 800, redline: 6200, nada: 130, kasar: 0.35, turbo: 0.65 }, rakaman: null
  },
  {
    id: "emas7", jenama: "Proton", model: "e.MAS 7", badan: "suv", kategori: "NEV",
    enjin: "Motor elektrik tunggal (pacuan roda hadapan)", bahanApi: "Elektrik (bateri LFP)",
    cc: 0, silinder: 0, kuasa: 218, tork: 320, transmisi: "Gear tunggal",
    info: "Kenderaan elektrik bateri (BEV) pertama Proton. Tiada enjin pembakaran, jadi tiada bunyi ekzos.",
    bunyi: { jenis: "ev", idle: 0, redline: 14000, nada: 0, kasar: 0, turbo: 0 }, rakaman: null
  },
  {
    id: "city", jenama: "Honda", model: "City", badan: "sedan", kategori: "ICE",
    enjin: "1.5L i-VTEC DOHC, 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1498, silinder: 4, kuasa: 121, tork: 145, transmisi: "CVT",
    info: "Sedan popular di Malaysia. Turut ditawarkan dalam versi hibrid e:HEV.",
    bunyi: { jenis: "petrol", idle: 700, redline: 6800, nada: 190, kasar: 0.18, turbo: 0 }, rakaman: null
  },
  {
    id: "vios", jenama: "Toyota", model: "Vios", badan: "sedan", kategori: "ICE",
    enjin: "1.5L 2NR-FE Dual VVT-i, 4 silinder sebaris", bahanApi: "Petrol RON95",
    cc: 1496, silinder: 4, kuasa: 106, tork: 138, transmisi: "CVT",
    info: "Sedan kompak Toyota. Enjin keluarga NR yang sama digunakan oleh beberapa model Perodua.",
    bunyi: { jenis: "petrol", idle: 700, redline: 6400, nada: 175, kasar: 0.22, turbo: 0 }, rakaman: null
  },
  {
    id: "civicr", jenama: "Honda", model: "Civic Type R", badan: "hatchback", kategori: "ICE",
    enjin: "2.0L VTEC Turbo, 4 silinder sebaris", bahanApi: "Petrol RON97",
    cc: 1996, silinder: 4, kuasa: 315, tork: 420, transmisi: "Manual 6 kelajuan",
    info: "Hatchback prestasi tinggi. Contoh bagaimana turbo dan reka bentuk ekzos menghasilkan bunyi yang lebih agresif.",
    bunyi: { jenis: "turbo", idle: 900, redline: 7200, nada: 120, kasar: 0.6, turbo: 0.9 }, rakaman: null
  },
  {
    id: "hilux", jenama: "Toyota", model: "Hilux 2.8", badan: "pikap", kategori: "ICE",
    enjin: "2.8L 1GD-FTV turbodiesel, 4 silinder sebaris", bahanApi: "Diesel",
    cc: 2755, silinder: 4, kuasa: 204, tork: 500, transmisi: "Automatik 6 kelajuan",
    info: "Pikap yang lazim di ladang dan tapak projek. Enjin diesel menyala melalui mampatan, bukan palam pencucuh.",
    bunyi: { jenis: "diesel", idle: 700, redline: 4400, nada: 95, kasar: 0.55, turbo: 0.45 }, rakaman: null
  },
  {
    id: "dmax", jenama: "Isuzu", model: "D-Max 3.0", badan: "pikap", kategori: "ICE",
    enjin: "3.0L 4JJ3-TCX turbodiesel, 4 silinder sebaris", bahanApi: "Diesel",
    cc: 2999, silinder: 4, kuasa: 190, tork: 450, transmisi: "Automatik 6 kelajuan",
    info: "Pikap diesel bertork tinggi untuk kerja berat.",
    bunyi: { jenis: "diesel", idle: 680, redline: 4200, nada: 85, kasar: 0.6, turbo: 0.4 }, rakaman: null
  },
  {
    id: "atto3", jenama: "BYD", model: "Atto 3", badan: "suv", kategori: "NEV",
    enjin: "Motor elektrik segerak magnet kekal", bahanApi: "Elektrik (bateri Blade LFP)",
    cc: 0, silinder: 0, kuasa: 204, tork: 310, transmisi: "Gear tunggal",
    info: "Antara EV paling popular di Malaysia. Tork maksimum tersedia serta-merta dari 0 rpm.",
    bunyi: { jenis: "ev", idle: 0, redline: 15000, nada: 0, kasar: 0, turbo: 0 }, rakaman: null
  },
  {
    id: "y15", jenama: "Yamaha", model: "Y15ZR", badan: "motosikal", kategori: "Motosikal",
    enjin: "150cc SOHC 4 injap, 1 silinder, penyejukan cecair", bahanApi: "Petrol RON95",
    cc: 150, silinder: 1, kuasa: 15, tork: 14, transmisi: "Manual 5 kelajuan",
    info: "Motosikal kapcai kegemaran anak muda Malaysia. Satu silinder menghasilkan bunyi 'dentum' yang jelas.",
    bunyi: { jenis: "moto", idle: 1400, redline: 10500, nada: 220, kasar: 0.45, turbo: 0 }, rakaman: null
  },
  {
    id: "ex5", jenama: "Honda", model: "EX5", badan: "motosikal", kategori: "Motosikal",
    enjin: "110cc SOHC, 1 silinder, penyejukan udara", bahanApi: "Petrol RON95",
    cc: 109, silinder: 1, kuasa: 8.5, tork: 9, transmisi: "Rotari 4 kelajuan",
    info: "Motosikal ikonik untuk kegunaan harian dan penghantaran. Enjin ringkas dan mudah diselenggara.",
    bunyi: { jenis: "moto", idle: 1500, redline: 8500, nada: 240, kasar: 0.3, turbo: 0 }, rakaman: null
  }
];

window.JENIS_BADAN = {
  hatchback: "Hatchback", sedan: "Sedan", suv: "SUV", mpv: "MPV", pikap: "Pikap", motosikal: "Motosikal"
};
