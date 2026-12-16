/* =========================================================
   Makmal enjin — simulasi komponen dan aliran bagi setiap model
   Rajah skematik (bukan skala sebenar). Setiap model dilukis
   daripada data kenderaan: bilangan silinder, turbo, jenis suntikan,
   diesel, motor elektrik. Halakan kursor ke komponen untuk maklumat.
   ========================================================= */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const $ = (s, r = document) => r.querySelector(s);
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const rad = d => d * Math.PI / 180;
  const pct = x => Math.round(clamp(x) * 100) + "%";

  function el(tag, attrs, parent, text) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    if (text != null) e.textContent = text;
    return e;
  }
  const hexA = h => h[0] === "#" ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h.match(/\d+/g).map(Number);
  function mixc(a, b, t) {
    t = clamp(t); const A = hexA(a), B = hexA(b);
    return "rgb(" + A.map((x, i) => Math.round(x + (B[i] - x) * t)).join(",") + ")";
  }
  function rect(p, x, y, w, h, fill, stroke, rx) {
    return el("rect", { x, y, width: w, height: h, rx: rx || 0, fill: fill || "none", stroke: stroke || "none", "stroke-width": stroke ? 1.5 : 0 }, p);
  }
  function lab(p, x, y, txt, anchor) { return el("text", { x, y, class: "lbl", "text-anchor": anchor || "middle" }, p, txt); }

  /* ---------------- Konfigurasi setiap model ---------------- */
  function configFor(v) {
    const j = v.bunyi.jenis, txt = v.enjin || "";
    return {
      jenis: j, ev: j === "ev", moto: j === "moto", diesel: j === "diesel",
      n: v.silinder || 0,
      turbo: j === "turbo" || j === "diesel",
      vvt: /VVT|VTEC/i.test(txt),
      pmsm: /magnet kekal/i.test(txt),
      inj: j === "diesel" ? "rail" : /TGDi|VTEC Turbo/i.test(txt) ? "direct" : "port",
      cool: v.id === "ex5" ? "udara" : "cecair",
      red: v.bunyi.redline, idle: v.bunyi.idle || 0
    };
  }
  const FIRING = { 1: [0], 3: [0, 1, 2], 4: [0, 2, 3, 1] };
  const FIRING_TXT = { 1: "1 silinder (satu letupan setiap dua pusingan)", 3: "1-2-3", 4: "1-3-4-2" };
  const STROKE_NAMES = ["Sedutan", "Mampatan", "Kuasa", "Ekzos"];

  /* ---------------- Teks maklumat komponen ---------------- */
  function infoFor(v, c) {
    const I = {}, add = (id, n, t) => { I[id] = { n, t }; };
    const dsl = c.diesel, dir = c.inj === "direct", port = c.inj === "port";
    if (c.ev) {
      add("bateri", "Bateri voltan tinggi", "Menyimpan tenaga elektrik dalam ratusan sel litium. " + (/LFP/.test(v.bahanApi) ? "Kimia LFP (litium ferum fosfat) tahan lama dan stabil terhadap haba, tetapi ketumpatan tenaganya lebih rendah daripada kimia NMC." : "") + " Kapasiti diukur dalam kWh; semakin besar, semakin jauh jarak perjalanan.");
      add("bms", "Sistem pengurusan bateri (BMS)", "Memantau voltan dan suhu setiap kumpulan sel, menyeimbangkan caj antara sel, dan menghadkan arus pengecasan atau nyah cas untuk melindungi bateri.");
      add("penyejuk", "Pinggan penyejuk bateri", "Cecair penyejuk mengalir di bawah bateri untuk menyerap haba ketika memecut laju atau mengecas pantas, dan memanaskan bateri ketika terlalu sejuk.");
      add("port", "Port pengecasan", "Soket untuk sambungan pengecas. Pengecasan AC melalui pengecas dalam kenderaan (OBC). Pengecasan pantas DC membekalkan arus terus yang memintas OBC.");
      add("obc", "Pengecas dalam kenderaan (OBC)", "Menukar arus ulang-alik (AC) dari soket rumah atau wallbox kepada arus terus (DC) yang sesuai untuk bateri.");
      add("inverter", "Penyongsang (inverter)", "Menukar DC bateri kepada AC tiga fasa. Frekuensi AC menentukan kelajuan motor dan amplitudnya menentukan tork. Semasa brek regeneratif, ia bekerja sebaliknya: AC daripada motor ditukar semula kepada DC untuk mengecas bateri.");
      add("kabel", "Kabel voltan tinggi (DC)", "Kabel oren membawa arus terus voltan tinggi dari bateri ke penyongsang. Arah aliran terbalik semasa brek regeneratif dan pengecasan.");
      add("fasa", "Tiga fasa AC", "Tiga wayar (U, V, W) membawa arus ulang-alik yang berbeza fasa 120°. Gabungannya menghasilkan medan magnet yang berputar dalam motor. Perhatikan aliran bergerak ke depan dan ke belakang kerana arus AC bertukar arah.");
      add("stator", "Pemegun (stator)", "Belitan kuprum tetap yang dialiri arus tiga fasa untuk menghasilkan medan magnet berputar. Setiap gegelung menyala bergilir mengikut fasa.");
      add("rotor", "Pemutar (rotor)", c.pmsm ? "Pemutar bermagnet kekal. Ia ditarik oleh medan magnet berputar daripada pemegun dan sentiasa mengikutnya (segerak)." : "Bahagian yang berputar dan menghantar tork ke gear. Motor EV menghasilkan tork maksimum sejak 0 rpm kerana medan magnet berputar boleh dikawal serta-merta.");
      add("motor", "Motor elektrik", (v.enjin || "") + ". Tiada pembakaran, tiada injap, tiada minyak enjin. Motor sama juga boleh menjadi penjana ketika kenderaan memperlahan.");
      add("gear", "Gear reduksi (gear tunggal)", "Motor berputar sangat laju (sehingga belasan ribu rpm), jadi sepasang gear mengurangkan kelajuan kira-kira 8 hingga 10 kali sebelum sampai ke roda. Tiada kotak gear berbilang kelajuan, " + (v.transmisi || "") + ".");
      add("tayar", "Aci pacu dan roda", "Menghantar tork dari gear reduksi ke tayar. Semasa brek regeneratif, roda memutarkan motor yang bertindak sebagai penjana.");
      add("dcdc", "Penukar DC-DC", "Menurunkan voltan tinggi bateri kepada 12 V untuk lampu, paparan, wiper dan komputer kenderaan.");
      add("bateri12", "Bateri 12 V", "Bateri kecil untuk sistem aksesori dan untuk menghidupkan kenderaan sebelum kontaktor voltan tinggi menyambung bateri utama.");
      return I;
    }
    add("tangki", "Tangki bahan api", "Menyimpan " + v.bahanApi + ". " + (c.moto ? "Pada motosikal, tangki biasanya terletak di atas rangka." : "Kebanyakan kereta moden meletakkan pam di dalam tangki supaya bahan api turut menyejukkan pam."));
    add("pamBA", "Pam bahan api", dsl ? "Pam tekanan rendah menghantar diesel ke pam tekanan tinggi. Diesel mesti bersih kerana penyuntik sangat halus." : dir ? "Pam elektrik menghantar petrol bertekanan rendah ke pam tekanan tinggi yang dipacu enjin." : "Pam elektrik menolak petrol ke rel pada tekanan sekitar 3 hingga 4 bar. ECU mengubah kelajuan pam mengikut keperluan enjin.");
    add("penapisBA", "Penapis bahan api", dsl ? "Menapis kotoran dan memisahkan air daripada diesel. Air dalam diesel boleh merosakkan penyuntik tekanan tinggi." : "Menapis zarah kecil sebelum bahan api sampai ke penyuntik supaya tidak tersumbat.");
    if (dir || dsl) add("pamTT", dsl ? "Pam tekanan tinggi (common rail)" : "Pam tekanan tinggi (GDi)", (dsl ? "Dipacu secara mekanikal oleh enjin untuk menaikkan tekanan diesel sekitar 1,500 hingga 2,200 bar pada enjin diesel moden." : "Dipacu secara mekanikal oleh enjin untuk menaikkan tekanan petrol sekitar 150 hingga 350 bar, supaya petrol boleh disembur terus ke dalam silinder."));
    add("rel", dsl ? "Rel bersama bertekanan tinggi" : dir ? "Rel bahan api (tekanan tinggi)" : "Rel bahan api", dsl ? "Satu rel menyimpan diesel bertekanan tinggi dan mengagihkannya kepada semua penyuntik. Tekanan hampir sama pada semua rpm, jadi ECU hanya mengawal bila dan berapa lama penyuntik terbuka." : "Menyimpan dan mengagihkan petrol bertekanan kepada setiap penyuntik. Tekanan yang stabil memastikan semua silinder menerima kuantiti sama.");
    add("penyuntik", dsl ? "Penyuntik diesel" : dir ? "Penyuntik terus (GDi)" : "Penyuntik petrol (port)", dsl ? "Menyembur diesel ke dalam udara yang sudah sangat panas pada hujung lejang mampatan. Diesel terbakar sendiri tanpa palam pencucuh. Satu kitar boleh mempunyai beberapa suntikan kecil untuk mengurangkan bunyi dan pelepasan." : dir ? "Menyembur petrol terus ke dalam silinder semasa lejang sedutan. Penyejatan di dalam silinder menyejukkan udara, membolehkan nisbah mampatan dan kuasa lebih tinggi." : "Menyembur kabus halus ke lubang masuk, di hadapan injap masuk. ECU mengawal tempoh terbuka (dalam milisaat) supaya nisbah udara kepada petrol kekal sekitar 14.7:1.");
    if (dsl) add("glow", "Palam pijar", "Memanaskan ruang pembakaran ketika enjin sejuk. Udara termampat sahaja mungkin belum cukup panas untuk menyalakan diesel pada suhu rendah.");
    else add("palam", "Palam pencucuh dan gegelung", "Gegelung menaikkan voltan 12 V kepada puluhan ribu volt. Percikan melompat di celah palam sedikit sebelum omboh sampai ke atas (kemaraan pencucuhan), supaya tekanan puncak berlaku tepat selepas TMA.");
    add("penapisUdara", "Penapis udara", "Menapis habuk dan pasir sebelum udara masuk ke enjin. Penapis yang tersumbat mengurangkan aliran udara dan meningkatkan penggunaan bahan api.");
    if (!dsl) add("pendikit", "Badan pendikit", "Pada petrol, pedal pendikit sebenarnya mengawal jumlah udara. Plat kupu-kupu terbuka luas apabila anda menekan pedal. ECU menyuntik bahan api mengikut udara yang masuk.");
    add("plenum", "Manifold masuk", "Ruang yang mengagihkan udara kepada setiap silinder melalui paip larian. Panjang larian mempengaruhi pada rpm mana enjin menghasilkan tork terbaik.");
    add("injapMasuk", "Injap masuk", "Terbuka pada lejang sedutan untuk membenarkan " + (port ? "campuran udara dan petrol" : "udara") + " masuk. Ditutup oleh spring apabila cam berputar menjauh.");
    add("injapEkzos", "Injap ekzos", "Terbuka pada lejang ekzos untuk membuang gas terbakar. Injap ini sangat panas kerana gas yang melaluinya boleh mencecah ratusan darjah Celsius.");
    add("aciSesondol", "Aci sesondol (camshaft)", "Cam menolak injap untuk membukanya. Aci sesondol berputar separuh kelajuan aci engkol, kerana satu kitar penuh memerlukan dua pusingan aci engkol." + (c.vvt ? " Enjin ini mempunyai pemasaan injap berubah (" + (/VTEC/.test(v.enjin) ? "VTEC" : "VVT") + ") yang melaraskan masa buka injap mengikut rpm dan beban." : ""));
    add("omboh", "Omboh", "Menerima tekanan gas dan menolak rod penyambung. Cincin omboh mengedap silinder dan menyapu minyak daripada dinding.");
    add("rod", "Rod penyambung", "Menghubungkan omboh ke aci engkol dan menukar gerakan turun-naik kepada putaran.");
    add("aciEngkol", "Aci engkol", c.n > 1 ? "Menerima tolakan daripada semua omboh. Susunan penyalaan " + FIRING_TXT[c.n] + " menjadikan letupan berjarak sama (" + (720 / c.n) + "° setiap satu)." : "Menerima tolakan satu omboh. Hanya satu letupan bagi setiap dua pusingan, sebab itu putarannya tidak rata tanpa roda tenaga yang berat.");
    add("rodaTenaga", "Roda tenaga (flywheel)", "Cakera berat yang menyimpan tenaga putaran supaya putaran lebih licin di antara letupan. Gigi di pinggirnya digunakan oleh motor penghidup.");
    add("transmisi", c.moto ? "Kotak gear dan rantai" : "Transmisi", (v.transmisi || "") + ". Menukar nisbah antara putaran enjin dan roda supaya enjin kekal dalam julat rpm yang cekap.");
    add("tayar", c.moto ? "Roda belakang" : "Roda", "Menerima tork akhir daripada transmisi untuk menggerakkan kenderaan.");
    add("kepala", "Kepala silinder", "Menutup bahagian atas silinder dan memuatkan injap, aci sesondol, palam atau penyuntik serta laluan udara dan ekzos. Gasket mengedap sambungan dengan blok.");
    add("blok", "Blok silinder", "Rangka utama enjin yang mengandungi silinder dan ruang aci engkol. Biasanya aloi aluminium pada kereta kecil moden atau besi tuang pada enjin diesel besar.");
    add("jaket", c.cool === "udara" ? "Sirip penyejuk udara" : "Jaket penyejuk", c.cool === "udara" ? "Enjin ini disejukkan oleh udara. Sirip menambah luas permukaan supaya haba dibuang oleh udara yang mengalir semasa bergerak." : "Air penyejuk mengalir mengelilingi silinder untuk menyerap haba dan membawanya ke radiator. Tanpanya, enjin akan terlampau panas dalam beberapa minit.");
    add("sump", "Sump minyak", "Takungan minyak enjin di bahagian bawah. Minyak dipam ke bahagian bergerak, kemudian menitis kembali ke sini.");
    add("pamMinyak", "Pam minyak", "Dipacu oleh aci engkol. Menolak minyak melalui penapis ke bering aci engkol dan aci sesondol. Minyak membentuk lapisan nipis yang mengelakkan logam bergeser dan turut membawa haba.");
    add("penapisMinyak", "Penapis minyak", "Memerangkap serpihan logam halus dan karbon supaya minyak yang sampai ke bering bersih. Ganti bersama minyak enjin mengikut jadual servis.");
    add("manifoldEkzos", "Manifold ekzos", "Mengumpul gas panas dari setiap silinder ke satu paip. Suhunya boleh mencecah ratusan darjah Celsius.");
    add("lambda", "Sensor oksigen (lambda)", dsl ? "Mengukur oksigen dalam ekzos. Diesel sentiasa beroperasi dengan udara berlebihan, jadi data ini digunakan untuk mengawal EGR dan pelepasan." : "Mengukur oksigen dalam ekzos. ECU melaras tempoh suntikan sedikit demi sedikit untuk mengekalkan nisbah udara:petrol hampir 14.7:1 supaya pemangkin berfungsi dengan baik.");
    add("pemangkin", dsl ? "Pemangkin pengoksidaan diesel" : "Penukar bermangkin tiga hala", dsl ? "Mengoksidakan CO dan hidrokarbon yang tidak terbakar kepada CO₂ dan air. Membantu menaikkan suhu ekzos untuk penjanaan semula DPF." : "Platinum, paladium dan rodium memangkinkan tindak balas yang menukar CO, hidrokarbon dan NOx kepada CO₂, air dan nitrogen. Ia hanya berkesan apabila sudah panas dan nisbah udara:petrol hampir 14.7:1.");
    if (dsl) add("dpf", "Penapis zarah diesel (DPF)", "Memerangkap jelaga daripada ekzos diesel. Apabila penuh, suhu ekzos dinaikkan untuk membakar jelaga (penjanaan semula).");
    add("muffler", "Peredam bunyi", "Ruang dan paip berlubang di dalamnya memperlahankan denyutan tekanan ekzos supaya bunyi akhir lebih senyap.");
    add("ecu", "ECU (komputer enjin)", "Membaca sensor (aliran udara, putaran aci engkol, suhu, oksigen) beberapa ratus kali sesaat, kemudian mengawal penyuntik" + (dsl ? "" : ", pencucuhan") + (c.turbo ? " dan tekanan turbo" : "") + ".");
    if (c.turbo) {
      add("pemampat", "Pemampat turbo", "Roda pemampat memampatkan udara masuk. Udara yang dimampatkan menjadi panas (lihat warna aliran bertukar kemerahan) dan mengandungi lebih oksigen. Ia berputar pada aci yang sama dengan turbin.");
      add("turbin", "Turbin turbo", "Gas ekzos memutarkan turbin yang menggerakkan pemampat. Tenaga yang biasanya terbuang melalui ekzos digunakan semula. Turbin perlu masa untuk memecut, itulah sebab wujudnya lengah turbo.");
      add("interkuler", "Interkuler", "Menyejukkan udara yang dipanaskan oleh pemampat. Udara sejuk lebih tumpat, jadi lebih banyak oksigen masuk dan risiko ketukan enjin berkurang.");
    }
    return I;
  }

  /* ---------------- Pembina rajah ---------------- */
  function newReg(info) { return { flows: [], info, cyls: [], extra: {} }; }
  function part(R, g, id) {
    g.classList.add("part"); g.dataset.id = id; g.setAttribute("tabindex", "0"); g.setAttribute("role", "button");
    g.setAttribute("aria-label", R.info[id] ? R.info[id].n : id);
    return g;
  }
  const P = (R, parent, id) => part(R, el("g", null, parent), id);
  function pipe(R, parent, d, kind, o = {}) {
    const g = el("g", { class: "pipe" }, parent);
    el("path", { d, class: "tube", "stroke-width": o.w || 11 }, g);
    const f = el("path", { d, class: "flow " + kind + (o.cls ? " " + o.cls : ""), "stroke-dasharray": "0.1 " + (o.gap || 12) }, g);
    if (o.sw) f.setAttribute("stroke-width", o.sw);
    if (o.color) f.style.stroke = o.color;
    const F = { f, gap: o.gap || 12, k: o.k || 300, fn: o.fn, acc: 0 };
    R.flows.push(F);
    return g;
  }

  function defsFor(svg) {
    const d = el("defs", null, svg);
    const fl = el("radialGradient", { id: "gFlame" }, d);
    el("stop", { offset: "0", "stop-color": "#FFF1B8" }, fl); el("stop", { offset: ".45", "stop-color": "#FFB347" }, fl); el("stop", { offset: "1", "stop-color": "#E4572E", "stop-opacity": ".15" }, fl);
    const hatch = el("pattern", { id: "pHatch", width: 6, height: 6, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, d);
    el("rect", { width: 6, height: 6, fill: "#39424C" }, hatch); el("line", { x1: 0, y1: 0, x2: 0, y2: 6, stroke: "#6B7683", "stroke-width": 2 }, hatch);
    return d;
  }

  /* ---------- Enjin pembakaran dalam ---------- */
  function buildICE(svg, v, c, R) {
    const n = c.n, S = n === 1 ? 0 : n === 3 ? 112 : 104, W = 64, cx0 = n === 1 ? 500 : 470;
    const xs = Array.from({ length: n }, (_, i) => cx0 + (i - (n - 1) / 2) * S);
    const xL = xs[0], xR = xs[n - 1];
    const Y = { hdr: 150, plen: 200, rail: 250, ceil: 302, cy: 457, r: 33, L: 98, gal: 500 };
    const TX = 902, TUR = 780;
    const pinTDC = Y.cy - (Y.r + Y.L);
    const defs = defsFor(svg);
    const g = {}; ["exh", "body", "oil", "air", "fuel", "cyl", "comp"].forEach(k => g[k] = el("g", { class: "L-" + k }, svg));
    const dsl = c.diesel, dir = c.inj === "direct", port = c.inj === "port", noThrottle = dsl;

    /* --- Ekzos (lapisan belakang) --- */
    const exhFn = st => st.exh;
    const hdrEnd = c.turbo ? TUR - 26 : TX;
    pipe(R, g.exh, `M ${xL + 40} ${Y.hdr} H ${hdrEnd}`, "exh hot", { w: 14, fn: exhFn, k: 480, gap: 14 });
    if (c.turbo) pipe(R, g.exh, `M ${TUR + 26} ${Y.hdr} H ${TX} V 222`, "exh hot", { w: 14, fn: exhFn, k: 480, gap: 14 });
    else pipe(R, g.exh, `M ${TX} ${Y.hdr} V 222`, "exh hot", { w: 14, fn: exhFn, k: 480, gap: 14 });
    pipe(R, g.exh, `M ${TX} 266 V ${dsl ? 290 : 352}`, "exh warm", { w: 14, fn: exhFn, k: 480, gap: 14 });
    if (dsl) pipe(R, g.exh, `M ${TX} 330 V 352`, "exh warm", { w: 14, fn: exhFn, k: 480, gap: 14 });
    pipe(R, g.exh, `M ${TX} 422 V 450 H 985`, "exh cool", { w: 14, fn: exhFn, k: 480, gap: 14 });
    part(R, g.exh.children[0], "manifoldEkzos");

    /* --- Badan enjin --- */
    const bx0 = xL - W / 2 - 12, bx1 = xR + W / 2 + 12;
    const blok = P(R, g.body, "blok");
    rect(blok, bx0, 302, bx1 - bx0, 206, "#2A3139", "#4A5560", 3);
    rect(blok, bx0, 425, bx1 - bx0, 83, "#1D2227");
    const jak = P(R, g.body, "jaket");
    xs.forEach(x => {
      if (c.cool === "udara") {
        for (let y = 312; y < 420; y += 9) { rect(jak, x - W / 2 - 18, y, 18, 3, "#7B8791"); rect(jak, x + W / 2, y, 18, 3, "#7B8791"); }
      } else {
        rect(jak, x - W / 2 - 9, 302, 9, 123, "#3A7CA5").setAttribute("fill-opacity", ".5");
        rect(jak, x + W / 2, 302, 9, 123, "#3A7CA5").setAttribute("fill-opacity", ".5");
      }
    });
    const kepala = P(R, g.body, "kepala");
    rect(kepala, bx0, 238, bx1 - bx0, 64, "#323B45", "#4A5560", 3);
    const sump = P(R, g.body, "sump");
    el("path", { d: `M ${bx0} 508 H ${bx1} L ${bx1 - 22} 566 H ${bx0 + 22} Z`, fill: "#2A3139", stroke: "#4A5560", "stroke-width": 1.5 }, sump);
    el("path", { d: `M ${bx0 + 14} 544 H ${bx1 - 14} L ${bx1 - 24} 564 H ${bx0 + 24} Z`, fill: "#C98B2B", "fill-opacity": ".45" }, sump);
    xs.forEach(x => rect(g.body, x - W / 2, 302, W, 123, "#12161A"));

    /* --- Aci engkol dan roda tenaga --- */
    const fwX = xR + 108, trX0 = xR + 148, trX1 = xR + 238, trCx = (trX0 + trX1) / 2;
    const shaft = P(R, g.body, "aciEngkol");
    el("line", { x1: xL - 36, y1: Y.cy, x2: fwX, y2: Y.cy, stroke: "#56616C", "stroke-width": 10, "stroke-linecap": "round" }, shaft);
    const fw = P(R, g.body, "rodaTenaga");
    const fwG = el("g", null, fw);
    el("circle", { cx: fwX, cy: Y.cy, r: 32, fill: "#3A444E", stroke: "#6B7683", "stroke-width": 2 }, fwG);
    el("circle", { cx: fwX, cy: Y.cy, r: 32, fill: "none", stroke: "#8B96A1", "stroke-width": 4, "stroke-dasharray": "3 5" }, fwG);
    el("circle", { cx: fwX, cy: Y.cy, r: 8, fill: "#12161A" }, fwG); el("line", { x1: fwX, y1: Y.cy - 24, x2: fwX, y2: Y.cy - 10, stroke: "#F2B705", "stroke-width": 3 }, fwG);
    R.extra.fw = { g: fwG, cx: fwX, cy: Y.cy };
    const tr = P(R, g.body, "transmisi");
    rect(tr, trX0, 425, trX1 - trX0, 66, "#323B45", "#6B7683", 6);
    const trG = el("g", null, tr);
    el("circle", { cx: trX0 + 24, cy: 458, r: 14, fill: "none", stroke: "#8B96A1", "stroke-width": 5, "stroke-dasharray": "3 3" }, trG);
    el("circle", { cx: trX1 - 26, cy: 458, r: 20, fill: "none", stroke: "#8B96A1", "stroke-width": 5, "stroke-dasharray": "3 3" }, trG);
    R.extra.trA = { cx: trX0 + 24, cy: 458 }; R.extra.trB = { cx: trX1 - 26, cy: 458 }; R.extra.trG = trG;
    const wy = 614, wr = 46;
    const tay = P(R, g.body, "tayar");
    el("line", { x1: trCx + 6, y1: 491, x2: trCx + 6, y2: wy, stroke: "#56616C", "stroke-width": 8 }, tay);
    const wG = el("g", null, tay);
    el("circle", { cx: trCx + 6, cy: wy, r: wr, fill: "#14181C", stroke: "#4A5560", "stroke-width": 6 }, wG);
    el("circle", { cx: trCx + 6, cy: wy, r: wr - 14, fill: "#3A444E" }, wG);
    for (let a = 0; a < 5; a++) el("line", { x1: trCx + 6, y1: wy, x2: trCx + 6, y2: wy - (wr - 14), stroke: "#8B96A1", "stroke-width": 4, transform: `rotate(${a * 72} ${trCx + 6} ${wy})` }, wG);
    R.extra.wheel = { g: wG, cx: trCx + 6, cy: wy };

    /* --- Silinder --- */
    const order = FIRING[n], off = [];
    order.forEach((cyl, slot) => { off[cyl] = slot * 720 / n; });
    xs.forEach((x, i) => {
      const cg = el("g", null, g.cyl);
      const clip = el("clipPath", { id: "clip" + i }, defs); rect(clip, x - W / 2, 302, W, 123);
      const gas = el("rect", { x: x - W / 2, y: 302, width: W, height: 10, fill: "#6EC1EA", "fill-opacity": ".3" }, cg);
      const fg = el("g", { "clip-path": `url(#clip${i})` }, cg);
      const flame = el("circle", { cx: x, cy: 306, r: 2, fill: "url(#gFlame)", opacity: 0 }, fg);
      const spray = el("polygon", { points: "", fill: "#FFD257", "fill-opacity": ".85", opacity: 0 }, fg);

      /* injap & cam */
      const mkValve = (vx, id) => {
        const vg = P(R, cg, id), m = el("g", null, vg);
        rect(m, vx - 1.5, 277, 3, 25, "#B8C0C8");
        rect(m, vx - 9, 301, 18, 4, "#D5DBE1", "#8B96A1", 1);
        return m;
      };
      const vIn = mkValve(x - 22, "injapMasuk"), vEx = mkValve(x + 22, "injapEkzos");
      const mkCam = cxm => {
        const cgp = P(R, cg, "aciSesondol"), m = el("g", null, cgp);
        el("circle", { cx: cxm, cy: 272, r: 5, fill: "#9AA4AD" }, m);
        el("polygon", { points: `${cxm - 4},${272 - 2} ${cxm},${272 - 13} ${cxm + 4},${272 - 2}`, fill: "#C7CED6" }, m);
        return m;
      };
      const camIn = mkCam(x - 22), camEx = mkCam(x + 22);

      /* laluan masuk & ekzos dalam kepala */
      const rin = pipe(R, g.air, `M ${x - 40} ${Y.plen} V 262 C ${x - 40} 284, ${x - 24} 286, ${x - 22} 302`, "air", { w: 11, fn: st => st.air * (0.12 + 0.88 * R.cyls[i].liftIn / 8), k: 420 });
      const rex = pipe(R, g.exh, `M ${x + 22} 302 C ${x + 24} 286, ${x + 40} 284, ${x + 40} 262 V ${Y.hdr}`, "exh hot", { w: 11, fn: st => st.exh * (0.12 + 0.88 * R.cyls[i].liftEx / 8), k: 480, gap: 14 });
      part(R, rin, "plenum"); part(R, rex, "manifoldEkzos");

      /* penyuntik */
      let injBody = null, portSpray = null;
      if (port) {
        const ig = P(R, cg, "penyuntik");
        rect(ig, x - 47, 240, 14, 26, "#C7CED6", "#8B96A1", 2); rect(ig, x - 44, 266, 8, 6, "#8B96A1");
        portSpray = el("polygon", { points: `${x - 40},272 ${x - 34},298 ${x - 22},300`, fill: "#F2B705", "fill-opacity": ".8", opacity: 0 }, cg);
      } else if (dir) {
        const ig = P(R, cg, "penyuntik");
        el("line", { x1: x - 44, y1: 254, x2: x - 31, y2: 300, stroke: "#C7CED6", "stroke-width": 7, "stroke-linecap": "round" }, ig);
        rect(ig, x - 52, 240, 16, 16, "#C7CED6", "#8B96A1", 2);
      } else {
        const ig = P(R, cg, "penyuntik");
        rect(ig, x - 5, 252, 10, 48, "#C7CED6", "#8B96A1", 2); el("polygon", { points: `${x - 5},300 ${x + 5},300 ${x},305`, fill: "#8B96A1" }, ig);
        const gp = P(R, cg, "glow"); rect(gp, x + 9, 262, 4, 40, "#E4572E");
      }
      let coil = null;
      if (!dsl) {
        const pg = P(R, cg, "palam");
        rect(pg, x - 3, 232, 6, 70, "#C7CED6", "#8B96A1", 1);
        coil = rect(pg, x - 10, 208, 20, 26, "#7F2F2F", "#C9473C", 3);
      }

      /* omboh, rod, engkol */
      const rodP = P(R, cg, "rod");
      const rod = el("line", { x1: x, y1: pinTDC, x2: x, y2: Y.cy - Y.r, stroke: "#6B7683", "stroke-width": 9, "stroke-linecap": "round" }, rodP);
      el("circle", { cx: x, cy: Y.cy - Y.r, r: 0, fill: "#12161A" }, rodP);
      const pistP = P(R, cg, "omboh");
      const pG = el("g", null, pistP);
      rect(pG, x - 30, pinTDC - 14, 60, 28, "#8B96A1", "#C7CED6", 2);
      [0, 5, 10].forEach(d => el("line", { x1: x - 30, y1: pinTDC - 14 + 3 + d * 0.9, x2: x + 30, y2: pinTDC - 14 + 3 + d * 0.9, stroke: "#3A444E", "stroke-width": 1.5 }, pG));
      el("circle", { cx: x, cy: pinTDC, r: 5, fill: "#3A444E" }, pG);
      const crP = P(R, cg, "aciEngkol");
      const kG = el("g", null, crP);
      el("circle", { cx: x, cy: Y.cy, r: 34, fill: "#3A444E", stroke: "#56616C", "stroke-width": 2 }, kG);
      el("path", { d: `M ${x - 34} ${Y.cy} A 34 34 0 0 0 ${x + 34} ${Y.cy} Z`, fill: "#222930" }, kG);
      el("circle", { cx: x, cy: Y.cy - Y.r, r: 8, fill: "#C7CED6", stroke: "#56616C", "stroke-width": 2 }, kG);
      el("circle", { cx: x, cy: Y.cy, r: 5, fill: "#12161A" }, kG);

      const spark = el("polygon", { points: `${x},302 ${x - 5},308 ${x - 1},307.5 ${x - 3},312 ${x + 5},305 ${x + 1},306`, fill: "#FFF7B0", opacity: 0 }, cg);
      R.cyls.push({ x, off: off[i], gas, flame, spray, portSpray, spark, coil, vIn, vEx, camIn, camEx, pG, rod, kG, liftIn: 0, liftEx: 0, phi: 0, stroke: 0 });
      /* tiub oil kepada engkol */
      pipe(R, g.oil, `M ${x} ${Y.gal} V ${Y.cy + 36}`, "oil", { w: 8, fn: st => st.oil, k: 200, gap: 9 });
    });

    /* --- Sistem minyak enjin --- */
    pipe(R, g.oil, `M ${xL + 14} 552 H ${xL - 100} V 538`, "oil", { w: 8, fn: st => st.oil, k: 200, gap: 9 });
    pipe(R, g.oil, `M ${xL - 100} 510 V ${Y.gal} H ${xR + 60} V 272 H ${xR + 46}`, "oil", { w: 8, fn: st => st.oil, k: 200, gap: 9 });
    const poC = P(R, g.comp, "pamMinyak");
    el("circle", { cx: xL - 100, cy: 552, r: 16, fill: "#3A444E", stroke: "#C98B2B", "stroke-width": 2 }, poC); el("path", { d: `M ${xL - 108} 552 h 16 M ${xL - 100} 544 v 16`, stroke: "#C98B2B", "stroke-width": 2 }, poC);
    const pfO = P(R, g.comp, "penapisMinyak");
    rect(pfO, xL - 116, 512, 32, 26, "#C98B2B", "#8A5A12", 4);
    lab(g.comp, xL - 100, 580, "Pam minyak"); lab(g.comp, xL - 122, 530, "Penapis minyak", "end");
    lab(g.comp, cx0, 586, "Sump minyak");

    /* --- Sistem udara --- */
    const filt = P(R, g.comp, "penapisUdara");
    rect(filt, 40, 18, 92, 36, "url(#pHatch)", "#6B7683", 4); lab(g.comp, 86, 70, "Penapis udara");
    const air1 = st => st.air;
    if (c.turbo) {
      pipe(R, g.air, `M 132 36 H ${TUR} V 44`, "air", { w: 11, fn: air1, k: 420 });
      pipe(R, g.air, `M ${TUR - 26} 72 H 692`, "air hotAir", { w: 11, fn: air1, k: 420, cls: "charge" });
      pipe(R, g.air, `M 558 72 H 180 V ${Y.plen}`, "air", { w: 11, fn: air1, k: 420 });
      const ic = P(R, g.comp, "interkuler");
      rect(ic, 558, 52, 134, 40, "#2A3139", "#6B7683", 4);
      for (let x = 568; x < 686; x += 8) el("line", { x1: x, y1: 56, x2: x, y2: 88, stroke: "#5F6973", "stroke-width": 2 }, ic);
      lab(g.comp, 625, 108, "Interkuler");
      /* turbo */
      const pm = P(R, g.comp, "pemampat"), tb = P(R, g.comp, "turbin");
      el("circle", { cx: TUR, cy: 72, r: 28, fill: "#2A3139", stroke: "#6B7683", "stroke-width": 2 }, pm);
      el("circle", { cx: TUR, cy: 150, r: 28, fill: "#2A3139", stroke: "#B5543A", "stroke-width": 2 }, tb);
      rect(g.comp, TUR - 4, 100, 8, 20, "#56616C");
      const mkImp = (parent, cy, col) => { const m = el("g", null, parent); for (let a = 0; a < 6; a++) el("path", { d: `M ${TUR} ${cy} L ${TUR + 3} ${cy - 22} L ${TUR + 10} ${cy - 18} Z`, fill: col, transform: `rotate(${a * 60} ${TUR} ${cy})` }, m); el("circle", { cx: TUR, cy, r: 4, fill: "#12161A" }, m); return m; };
      R.extra.impC = { g: mkImp(pm, 72, "#8DB8EC"), cx: TUR, cy: 72 }; R.extra.impT = { g: mkImp(tb, 150, "#E4572E"), cx: TUR, cy: 150 };
      lab(g.comp, TUR + 44, 76, "Pemampat", "start"); lab(g.comp, TUR + 36, 176, "Turbin", "start");
    } else {
      pipe(R, g.air, `M 132 36 H 180 V ${Y.plen}`, "air", { w: 11, fn: air1, k: 420 });
    }
    if (!noThrottle) {
      const th = P(R, g.comp, "pendikit");
      rect(th, 164, 118, 32, 30, "#323B45", "#6B7683", 3);
      const tp = el("line", { x1: 180, y1: 122, x2: 180, y2: 144, stroke: "#F2B705", "stroke-width": 4, "stroke-linecap": "round" }, th);
      R.extra.thr = { el: tp, cx: 180, cy: 133 };
      lab(g.comp, 198, 124, "Pendikit", "start");
    }
    const pl = pipe(R, g.air, `M 180 ${Y.plen} H ${xR - 40}`, "air", { w: 18, fn: air1, k: 420, sw: 5 });
    part(R, pl, "plenum"); lab(g.comp, (xL + xR) / 2 - 70, 190, "Manifold masuk");
    const hdrLab = lab(g.comp, xL + 56, 142, "Manifold ekzos", "start"); hdrLab.setAttribute("fill", "#C98B6B");

    /* --- Sistem bahan api --- */
    const fuelFn = st => st.fuel;
    const hpF = dir || dsl, rEnd = dsl ? xR : xR - 40, rStart = xL - 52;
    const tkP = P(R, g.comp, "tangki");
    rect(tkP, 30, 598, 140, 70, "#2A3139", "#6B7683", 12); rect(tkP, 36, 630, 128, 32, "#F2B705", null, 8).setAttribute("fill-opacity", ".3");
    lab(g.comp, 100, 690, "Tangki bahan api");
    pipe(R, g.fuel, `M 90 626 V 250 H ${hpF ? 160 : rStart}`, "fuel", { w: 9, fn: fuelFn, k: 260, gap: 10 });
    if (hpF) pipe(R, g.fuel, `M 200 250 H ${rStart}`, "fuel hp", { w: 11, fn: fuelFn, k: 300, gap: 9 });
    part(R, pipe(R, g.fuel, `M ${rStart} 250 H ${rEnd}`, "fuel" + (hpF ? " hp" : ""), { w: 14, fn: fuelFn, k: 300, gap: 10 }), "rel");
    lab(g.comp, rStart - 8, hpF ? 216 : 268, "Rel bahan api", "end");
    const pp = P(R, g.comp, "pamBA"); el("circle", { cx: 90, cy: 628, r: 15, fill: "#3A444E", stroke: "#F2B705", "stroke-width": 2 }, pp); el("path", { d: "M 82 628 h 16 M 90 620 v 16", stroke: "#F2B705", "stroke-width": 2 }, pp);
    const pf = P(R, g.comp, "penapisBA"); rect(pf, 76, 420, 28, 34, "#F2B705", "#8A6A05", 4); el("line", { x1: 76, y1: 437, x2: 104, y2: 437, stroke: "#8A6A05", "stroke-width": 2 }, pf);
    lab(g.comp, 112, 440, "Penapis", "start"); lab(g.comp, 126, 632, "Pam", "start");
    if (hpF) {
      const hp = P(R, g.comp, "pamTT"); el("circle", { cx: 180, cy: 250, r: 20, fill: "#3A444E", stroke: "#FFD257", "stroke-width": 3 }, hp);
      el("path", { d: "M 170 250 h 20 M 180 240 v 20", stroke: "#FFD257", "stroke-width": 2 }, hp);
      lab(g.comp, 180, 286, "Pam tekanan tinggi");
    }
    const ecu = P(R, g.comp, "ecu"); rect(ecu, 36, 96, 84, 40, "#323B45", "#6B7683", 5); lab(ecu, 78, 122, "ECU").classList.add("ecu");

    /* --- Pemangkin, lambda, peredam --- */
    const lb = P(R, g.comp, "lambda"); el("circle", { cx: TX, cy: 198, r: 9, fill: "#3A444E", stroke: "#8DB8EC", "stroke-width": 2 }, lb); lab(g.comp, TX - 16, 202, "Sensor O₂", "end");
    const cat = P(R, g.comp, "pemangkin"); rect(cat, TX - 28, 222, 56, 44, "#323B45", "#E4572E", 8);
    for (let i = 0; i < 5; i++) el("line", { x1: TX - 18 + i * 9, y1: 228, x2: TX - 18 + i * 9, y2: 260, stroke: "#B5543A", "stroke-width": 3 }, cat);
    lab(g.comp, TX - 36, 248, dsl ? "DOC" : "Pemangkin", "end");
    if (dsl) { const dp = P(R, g.comp, "dpf"); rect(dp, TX - 28, 290, 56, 40, "#323B45", "#9AA4AD", 8); for (let i = 0; i < 5; i++) el("line", { x1: TX - 18 + i * 9, y1: 296, x2: TX - 18 + i * 9, y2: 324, stroke: "#6B7683", "stroke-width": 3, "stroke-dasharray": "4 3" }, dp); lab(g.comp, TX - 36, 314, "DPF", "end"); }
    const mf = P(R, g.comp, "muffler"); rect(mf, TX - 34, 352, 68, 70, "#2A3139", "#9AA4AD", 14);
    el("path", { d: `M ${TX - 22} 366 H ${TX + 22} M ${TX - 22} 387 H ${TX + 22} M ${TX - 22} 408 H ${TX + 22}`, stroke: "#6B7683", "stroke-width": 3 }, mf);
    lab(g.comp, TX - 42, 392, "Peredam", "end"); lab(g.comp, 960, 438, "Ke udara", "end");
    lab(g.comp, trCx, 512, v.transmisi ? (v.transmisi.length > 22 ? v.transmisi.slice(0, 20) + "…" : v.transmisi) : "Transmisi");

    /* ---------- kemas kini setiap bingkai ---------- */
    const GAS = { air: "#6EC1EA", mix: "#C9D86B", hot: "#FFB347", warm: "#C8532E", ash: "#7A838C" };
    const ignAt = dsl ? 362 : 345;
    R.update = function (st) {
      const live = st.run;
      R.cyls.forEach((k, i) => {
        const phi = ((st.theta - k.off) % 720 + 720) % 720;
        k.phi = phi; k.stroke = Math.floor(phi / 180) % 4;
        const a = rad(phi % 360), sa = Math.sin(a), ca = Math.cos(a);
        const pinY = Y.cy - (Y.r * ca + Math.sqrt(Y.L * Y.L - Y.r * Y.r * sa * sa));
        k.pG.setAttribute("transform", `translate(0 ${(pinY - pinTDC).toFixed(2)})`);
        k.rod.setAttribute("y1", pinY.toFixed(2)); k.rod.setAttribute("x2", (k.x + Y.r * sa).toFixed(2)); k.rod.setAttribute("y2", (Y.cy - Y.r * ca).toFixed(2));
        k.kG.setAttribute("transform", `rotate(${(phi % 360).toFixed(1)} ${k.x} ${Y.cy})`);
        const top = pinY - 14;
        k.gas.setAttribute("height", Math.max(1, top - 302).toFixed(1));
        k.liftIn = phi < 190 ? Math.sin(Math.PI * phi / 190) * 8 : 0;
        k.liftEx = phi > 530 ? Math.sin(Math.PI * (phi - 530) / 190) * 8 : 0;
        k.vIn.setAttribute("transform", `translate(0 ${k.liftIn.toFixed(2)})`); k.vEx.setAttribute("transform", `translate(0 ${k.liftEx.toFixed(2)})`);
        k.camIn.setAttribute("transform", `rotate(${(180 + (phi - 95) / 2).toFixed(1)} ${k.x - 22} 272)`);
        k.camEx.setAttribute("transform", `rotate(${(180 + (phi - 625) / 2).toFixed(1)} ${k.x + 22} 272)`);

        /* gas dalam silinder */
        const burning = live && !st.cut;
        const fuelIn = port || (dir && phi > 100 && phi < 400);
        let base = fuelIn ? GAS.mix : GAS.air, op = 0.3, col = base;
        if (phi < 180) { op = 0.28; }
        else if (phi < 360) { op = 0.3 + 0.45 * (phi - 180) / 180; }
        else if (phi < 540) {
          const b = burning ? clamp((phi - ignAt) / 55) : 0;
          const cool = clamp((phi - 400) / 140);
          if (burning) col = mixc(base, mixc(GAS.hot, cool > 0.55 ? GAS.ash : GAS.warm, cool), b);
          op = burning ? (0.35 + 0.5 * b * (1 - cool * 0.6)) : 0.3 - 0.1 * (phi - 360) / 180;
        } else { col = burning ? GAS.ash : GAS.air; op = burning ? 0.45 : 0.25; }
        k.gas.setAttribute("fill", col); k.gas.setAttribute("fill-opacity", op.toFixed(2));

        /* nyalaan */
        const fl = burning && phi >= ignAt && phi < 470;
        if (fl) {
          const t = (phi - ignAt) / 60;
          k.flame.setAttribute("r", (3 + 40 * clamp(t)).toFixed(1)); k.flame.setAttribute("cy", dsl ? 306 : 306);
          k.flame.setAttribute("opacity", (phi < 400 ? 0.95 : 0.95 * (1 - (phi - 400) / 70)).toFixed(2));
        } else k.flame.setAttribute("opacity", 0);
        if (k.spark) k.spark.setAttribute("opacity", burning && !dsl && phi >= 340 && phi < 352 ? 1 : 0);
        if (k.coil) k.coil.setAttribute("fill", burning && !dsl && phi >= 336 && phi < 352 ? "#E8A33D" : "#7F2F2F");

        /* semburan bahan api */
        const w = dsl ? 22 + 30 * st.load : port ? 40 + 120 * st.load : 36 + 70 * st.load;
        const st0 = dsl ? 346 : port ? 690 : 40;
        const rel = ((phi - st0) % 720 + 720) % 720;
        const spraying = live && !st.cut && rel < w;
        if (k.portSpray) k.portSpray.setAttribute("opacity", spraying ? 0.9 : 0);
        if (dir) {
          if (spraying) { k.spray.setAttribute("points", `${k.x - 31},304 ${k.x - 27},304 ${k.x + 12},334 ${k.x - 14},338`); k.spray.setAttribute("opacity", 0.9); } else k.spray.setAttribute("opacity", 0);
        } else if (dsl) {
          if (spraying) { k.spray.setAttribute("points", `${k.x - 3},304 ${k.x + 3},304 ${k.x + 20},336 ${k.x - 20},336`); k.spray.setAttribute("opacity", 0.85); } else k.spray.setAttribute("opacity", 0);
        }
      });
      if (R.extra.thr) R.extra.thr.el.setAttribute("transform", `rotate(${(88 * (1 - st.open)).toFixed(1)} ${R.extra.thr.cx} ${R.extra.thr.cy})`);
      const fwA = st.crank; R.extra.fw.g.setAttribute("transform", `rotate(${fwA.toFixed(1)} ${R.extra.fw.cx} ${R.extra.fw.cy})`);
      const ratio = 1 / 2.6;
      R.extra.trG.children[0].setAttribute("transform", `rotate(${fwA.toFixed(1)} ${R.extra.trA.cx} ${R.extra.trA.cy})`);
      R.extra.trG.children[1].setAttribute("transform", `rotate(${(-fwA * ratio * 1.4).toFixed(1)} ${R.extra.trB.cx} ${R.extra.trB.cy})`);
      R.extra.wheel.g.setAttribute("transform", `rotate(${(fwA * 0.12).toFixed(1)} ${R.extra.wheel.cx} ${R.extra.wheel.cy})`);
      if (R.extra.impC) {
        const s = st.spin;
        R.extra.impC.g.setAttribute("transform", `rotate(${s.toFixed(1)} ${R.extra.impC.cx} ${R.extra.impC.cy})`);
        R.extra.impT.g.setAttribute("transform", `rotate(${s.toFixed(1)} ${R.extra.impT.cx} ${R.extra.impT.cy})`);
      }
    };
    return { n, off };
  }

  /* ---------- Kenderaan elektrik ---------- */
  function buildEV(svg, v, c, R) {
    const defs = defsFor(svg);
    const g = {}; ["body", "pipe", "comp"].forEach(k => g[k] = el("g", { class: "L-" + k }, svg));
    const dcFn = st => st.dc, chFn = st => st.chg;

    /* bateri */
    const bt = P(R, g.body, "bateri");
    rect(bt, 120, 470, 470, 110, "#2A3139", "#6B7683", 10);
    R.extra.cells = [];
    for (let r = 0; r < 3; r++) for (let q = 0; q < 14; q++) R.extra.cells.push(rect(bt, 134 + q * 32.5, 482 + r * 32, 26, 26, "#3AB795", null, 3));
    lab(g.comp, 355, 604, "Bateri voltan tinggi " + (/LFP/.test(v.bahanApi) ? "(LFP)" : ""));
    const th = P(R, g.body, "penyejuk"); rect(th, 120, 584, 470, 6, "#3A7CA5", null, 3);
    const bms = P(R, g.comp, "bms"); rect(bms, 350, 420, 90, 36, "#323B45", "#8DB8EC", 5); lab(bms, 395, 443, "BMS").classList.add("ecu");
    el("line", { x1: 395, y1: 456, x2: 395, y2: 470, stroke: "#8DB8EC", "stroke-width": 2, "stroke-dasharray": "3 3" }, g.pipe);

    /* pengecasan */
    const pt = P(R, g.comp, "port"); rect(pt, 30, 296, 54, 48, "#323B45", "#6B7683", 6); el("circle", { cx: 57, cy: 320, r: 12, fill: "#12161A", stroke: "#3AB795", "stroke-width": 2 }, pt); lab(g.comp, 57, 366, "Port cas");
    pipe(R, g.pipe, "M 84 320 H 150", "chg", { w: 9, fn: chFn, k: 300, gap: 10 });
    const ob = P(R, g.comp, "obc"); rect(ob, 150, 296, 90, 48, "#323B45", "#3AB795", 5); lab(ob, 195, 325, "OBC").classList.add("ecu");
    pipe(R, g.pipe, "M 195 344 V 470", "chg", { w: 9, fn: chFn, k: 300, gap: 10 });

    /* kabel HV */
    const hv = pipe(R, g.pipe, "M 560 470 V 382", "dc", { w: 14, fn: dcFn, k: 360, gap: 11 }); part(R, hv, "kabel");

    /* penyongsang */
    const inv = P(R, g.comp, "inverter"); rect(inv, 500, 290, 130, 92, "#323B45", "#F2B705", 8);
    el("path", { d: "M 520 320 H 560 M 520 340 H 540 M 570 330 q 10 -14 20 0 t 20 0", stroke: "#F2B705", "stroke-width": 2.5, fill: "none" }, inv);
    lab(g.comp, 565, 276, "Penyongsang");

    /* DC-DC + 12 V */
    pipe(R, g.pipe, "M 600 290 V 232", "dc", { w: 9, fn: st => st.dc * 0.15 + st.run * 0.05, k: 200, gap: 10 });
    const dd = P(R, g.comp, "dcdc"); rect(dd, 540, 190, 100, 42, "#323B45", "#8DB8EC", 5); lab(dd, 590, 216, "DC-DC").classList.add("ecu");
    pipe(R, g.pipe, "M 640 211 H 680", "lv", { w: 7, fn: st => st.run ? 0.35 : 0, k: 160, gap: 9 });
    const b12 = P(R, g.comp, "bateri12"); rect(b12, 680, 190, 60, 42, "#323B45", "#8DB8EC", 5); lab(b12, 710, 216, "12 V").classList.add("ecu");

    /* tiga fasa */
    const PH = [["#E4572E", 0], ["#3AB795", 120], ["#3E7CB1", 240]];
    const phg = el("g", null, g.pipe); part(R, phg, "fasa");
    PH.forEach(([col, ph], i) => pipe(R, phg, `M 630 ${322 + i * 13} H 706`, "ph", { w: 6, fn: st => Math.sin(rad(st.eAng + ph)) * st.ac, k: 240, gap: 9, color: col }));

    /* motor */
    const mx = 770, my = 335;
    const mo = P(R, g.comp, "motor"); el("circle", { cx: mx, cy: my, r: 72, fill: "#1D2227", stroke: "#6B7683", "stroke-width": 2 }, mo);
    const stG = P(R, g.comp, "stator"); R.extra.coils = [];
    for (let k = 0; k < 6; k++) {
      const a = k * 60 - 90, cx = mx + 56 * Math.cos(rad(a)), cy = my + 56 * Math.sin(rad(a));
      const r = rect(stG, cx - 11, cy - 9, 22, 18, PH[k % 3][0], null, 4); r.setAttribute("transform", `rotate(${a + 90} ${cx} ${cy})`); R.extra.coils.push(r);
    }
    const roP = P(R, g.comp, "rotor"); const rg = el("g", null, roP);
    el("circle", { cx: mx, cy: my, r: 38, fill: "#4A5560", stroke: "#8B96A1", "stroke-width": 2 }, rg);
    [0, 90, 180, 270].forEach((a, i) => { const m = rect(rg, mx - 7, my - 36, 14, 16, i % 2 ? "#3E7CB1" : "#D7262E", null, 2); m.setAttribute("transform", `rotate(${a} ${mx} ${my})`); });
    el("circle", { cx: mx, cy: my, r: 8, fill: "#12161A" }, rg); el("line", { x1: mx, y1: my - 10, x2: mx, y2: my - 30, stroke: "#FFF", "stroke-width": 2, opacity: .6 }, rg);
    R.extra.rotor = { g: rg, cx: mx, cy: my };
    lab(g.comp, mx, my + 96, "Motor elektrik");

    /* gear */
    const gr = P(R, g.comp, "gear"); const gg = el("g", null, gr);
    const g1 = el("circle", { cx: 862, cy: 335, r: 16, fill: "#323B45", stroke: "#8B96A1", "stroke-width": 6, "stroke-dasharray": "3.5 3.5" }, gg);
    const g2 = el("circle", { cx: 896, cy: 362, r: 28, fill: "#323B45", stroke: "#8B96A1", "stroke-width": 6, "stroke-dasharray": "5 4" }, gg);
    el("line", { x1: 842, y1: 335, x2: 846, y2: 335, stroke: "#56616C", "stroke-width": 8 }, gg);
    R.extra.g1 = { el: g1, cx: 862, cy: 335 }; R.extra.g2 = { el: g2, cx: 896, cy: 362 };
    lab(g.comp, 866, 400, "Gear reduksi", "end");
    const tay = P(R, g.comp, "tayar");
    el("line", { x1: 896, y1: 390, x2: 896, y2: 470, stroke: "#56616C", "stroke-width": 8 }, tay);
    const wG = el("g", null, tay);
    el("circle", { cx: 896, cy: 520, r: 50, fill: "#14181C", stroke: "#4A5560", "stroke-width": 6 }, wG); el("circle", { cx: 896, cy: 520, r: 34, fill: "#3A444E" }, wG);
    for (let a = 0; a < 5; a++) el("line", { x1: 896, y1: 520, x2: 896, y2: 488, stroke: "#8B96A1", "stroke-width": 4, transform: `rotate(${a * 72} 896 520)` }, wG);
    R.extra.wheel = { g: wG, cx: 896, cy: 520 };
    lab(g.comp, 896, 588, "Roda");

    R.update = function (st) {
      const soc = st.soc / 100;
      R.extra.cells.forEach((cell, i) => { const on = (i + 1) / R.extra.cells.length <= soc + 0.001; cell.setAttribute("fill-opacity", on ? 0.95 : 0.12); cell.setAttribute("fill", st.mode === "charge" ? "#7BE0B5" : "#3AB795"); });
      R.extra.rotor.g.setAttribute("transform", `rotate(${st.crank.toFixed(1)} ${R.extra.rotor.cx} ${R.extra.rotor.cy})`);
      R.extra.coils.forEach((r, k) => { const inten = Math.max(0, Math.cos(rad(st.eAng - k * 60))); r.setAttribute("fill-opacity", (0.25 + 0.75 * inten * (st.run ? 1 : 0.3)).toFixed(2)); });
      R.extra.g1.el.setAttribute("transform", `rotate(${(st.crank * 0.6).toFixed(1)} ${R.extra.g1.cx} ${R.extra.g1.cy})`);
      R.extra.g2.el.setAttribute("transform", `rotate(${(-st.crank * 0.6 * 16 / 28).toFixed(1)} ${R.extra.g2.cx} ${R.extra.g2.cy})`);
      R.extra.wheel.g.setAttribute("transform", `rotate(${(st.crank * 0.1).toFixed(1)} ${R.extra.wheel.cx} ${R.extra.wheel.cy})`);
    };
    return { n: 0, off: [] };
  }

  /* ================== Pengawal makmal ================== */
  class Lab {
    constructor(opts) {
      this.o = opts;
      this.svg = opts.svg; this.tip = opts.tip;
      this.st = { run: true, thr: 0, load: 0, open: 0.1, rpm: 0, theta: 0, crank: 0, eAng: 0, boost: 0, spin: 0, cut: false, ts: 0.05, flowScale: 1, mode: "drive", soc: 72, air: 0, fuel: 0, exh: 0, oil: 0, dc: 0, ac: 0, chg: 0, red: 6000, idle: 800 };
      this.sel = null; this.hover = null; this.seen = new Set(); this.snd = null; this.sound = false;
      this._last = 0; this._ro = 0; this.visible = true;
      this.bind();
      this.raf = requestAnimationFrame(t => this.tick(t));
    }
    bind() {
      const svg = this.svg, tip = this.tip, stage = svg.parentElement;
      const at = e => e.target.closest && e.target.closest(".part");
      svg.addEventListener("pointerover", e => { const p = at(e); if (p) this.show(p, e); });
      svg.addEventListener("pointermove", e => { const p = at(e); if (p) { if (p !== this.hover) this.show(p, e); else this.place(e.clientX, e.clientY); } });
      svg.addEventListener("pointerout", e => { const p = at(e); if (p && !p.contains(e.relatedTarget)) this.hide(); });
      svg.addEventListener("focusin", e => { const p = at(e); if (p) { const r = p.getBoundingClientRect(); this.show(p, null, r.left + r.width / 2, r.top + r.height / 2); } });
      svg.addEventListener("focusout", () => this.hide());
      svg.addEventListener("pointerdown", e => { const p = at(e); if (p) this.select(p.dataset.id); });
      svg.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && at(e)) { e.preventDefault(); this.select(at(e).dataset.id); } });
      document.addEventListener("visibilitychange", () => { this.visible = !document.hidden; });
      if ("IntersectionObserver" in window) new IntersectionObserver(es => { this.visible = es[0].isIntersecting && !document.hidden; }).observe(stage);
    }
    show(p, e, cx, cy) {
      const id = p.dataset.id; this.hover = p;
      this.svg.querySelectorAll(".part.hl").forEach(x => x.classList.remove("hl")); p.classList.add("hl");
      this.tipId = id; this.renderTip();
      this.tip.hidden = false;
      this.place(e ? e.clientX : cx, e ? e.clientY : cy);
      this.seen.add(this.vid + ":" + id);
      this.o.onSeen && this.o.onSeen(this.seen.size);
    }
    hide() { this.hover = null; this.tip.hidden = true; this.svg.querySelectorAll(".part.hl").forEach(x => x.classList.remove("hl")); }
    place(cx, cy) {
      const r = this.svg.parentElement.getBoundingClientRect(), t = this.tip;
      let x = cx - r.left + 16, y = cy - r.top + 18;
      const w = t.offsetWidth || 260, h = t.offsetHeight || 120;
      if (x + w > r.width - 6) x = cx - r.left - w - 16;
      if (y + h > r.height - 6) y = cy - r.top - h - 14;
      t.style.left = Math.max(6, x) + "px"; t.style.top = Math.max(6, y) + "px";
    }
    renderTip() {
      const I = this.R.info[this.tipId]; if (!I) return;
      const live = this.liveText(this.tipId);
      this.tip.innerHTML = `<b>${I.n}</b><span>${I.t}</span>${live ? `<em>${live}</em>` : ""}`;
    }
    select(id) {
      this.sel = id; const I = this.R.info[id]; if (!I) return;
      this.svg.querySelectorAll(".part.sel").forEach(x => x.classList.remove("sel"));
      this.svg.querySelectorAll(`.part[data-id="${id}"]`).forEach(x => x.classList.add("sel"));
      this.o.onSelect && this.o.onSelect(id, I, this.liveText(id));
    }
    liveText(id) {
      const st = this.st, c = this.cfg, R = this.R, k0 = R.cyls[0];
      const rpm = Math.round(st.rpm).toLocaleString("ms-MY");
      switch (id) {
        case "aciEngkol": case "rodaTenaga": return c.ev ? "" : `${rpm} rpm${c.n ? " · " + (st.rpm / 60 * c.n / 2).toFixed(1) + " letupan sesaat (Hz)" : ""}`;
        case "omboh": case "rod": return k0 ? "Silinder 1: lejang " + STROKE_NAMES[k0.stroke].toLowerCase() : "";
        case "injapMasuk": return k0 ? "Silinder 1: " + (k0.liftIn > 0.3 ? "terbuka " + pct(k0.liftIn / 8) : "tertutup") : "";
        case "injapEkzos": return k0 ? "Silinder 1: " + (k0.liftEx > 0.3 ? "terbuka " + pct(k0.liftEx / 8) : "tertutup") : "";
        case "pendikit": return "Bukaan: " + pct(st.open);
        case "penapisUdara": case "plenum": return "Aliran udara (relatif): " + pct(st.air);
        case "tangki": case "pamBA": case "penapisBA": case "rel": case "pamTT": return st.cut ? "Bekalan dipotong semasa nyah-pecut" : "Aliran bahan api (relatif): " + pct(st.fuel);
        case "penyuntik": return !st.run ? "" : st.cut ? "Tidak menyuntik: pemotongan bahan api semasa nyah-pecut" : "Tempoh suntikan (relatif): " + pct(st.load);
        case "palam": return c.diesel ? "" : "Percikan: sekali bagi setiap dua pusingan aci engkol";
        case "pemampat": case "turbin": case "interkuler": return "Tekanan rangsangan (relatif): " + pct(st.boost);
        case "manifoldEkzos": case "pemangkin": case "dpf": case "muffler": return "Aliran ekzos (relatif): " + pct(st.exh);
        case "lambda": return c.diesel ? "" : st.cut || !st.run ? "" : "Nisbah udara:petrol dikekalkan ≈ 14.7:1";
        case "pamMinyak": case "penapisMinyak": case "sump": return "Aliran minyak (relatif): " + pct(st.oil);
        case "aciSesondol": return "Putaran: " + Math.round(st.rpm / 2).toLocaleString("ms-MY") + " rpm (separuh aci engkol)";
        case "bateri": return `Cas: ${Math.round(st.soc)}% (nilai demonstrasi)`;
        case "motor": case "rotor": case "stator": return `${rpm} rpm · medan berputar ${(st.rpm / 60 * 4).toFixed(0)} Hz`;
        case "inverter": case "kabel": case "fasa": return st.mode === "regen" ? "Arah arus: motor ke bateri (regenerasi)" : st.mode === "charge" ? "Tidak aktif ketika mengecas" : "Kuasa (relatif): " + pct(st.dc);
        case "obc": case "port": return st.mode === "charge" ? "Sedang mengecas" : "Tidak mengecas";
        default: return "";
      }
    }
    load(v) {
      const prevSound = this.sound;
      if (this.snd) { this.snd.stop(); this.snd = null; }
      this.v = v; this.vid = v.id; this.cfg = configFor(v);
      const c = this.cfg, svg = this.svg;
      svg.innerHTML = ""; this.hide();
      this.R = newReg(infoFor(v, c));
      svg.setAttribute("viewBox", "0 0 1000 700");
      const built = c.ev ? buildEV(svg, v, c, this.R) : buildICE(svg, v, c, this.R);
      this.built = built;
      const st = this.st;
      st.red = c.ev ? v.bunyi.redline : v.bunyi.redline; st.idle = c.idle;
      st.run = true; st.rpm = c.idle; st.theta = 0; st.boost = 0; st.mode = "drive"; st.soc = 72; st.thr = 0;
      this.sel = null;
      this.applyLayers();
      this.tickState(0.016);
      this.R.update(st);
      this.o.onLoad && this.o.onLoad(v, c, built, this.R);
      if (prevSound && this.o.soundEnabled) this.setSound(true);
    }
    applyLayers() {
      const L = this.layers || { fuel: true, air: true, exh: true, oil: true, lbl: true, cab: true };
      this.layers = L;
      const cl = this.svg.classList;
      ["fuel", "air", "exh", "oil", "lbl"].forEach(k => cl.toggle("no-" + k, !L[k]));
    }
    setLayer(k, on) { this.layers[k] = on; this.applyLayers(); }
    setThrottle(x) { this.st.thr = clamp(x); if (this.snd) this.snd.setThrottle(this.st.thr); }
    setRun(on) {
      this.st.run = on;
      if (on && !this.cfg.ev) this.st.rpm = Math.max(this.st.rpm, 250);
      if (!on && this.snd) { this.snd.stop(); this.snd = null; this.o.onSoundChange && this.o.onSoundChange(false); this.sound = false; }
    }
    setMode(m) { this.st.mode = m; }
    setTimeScale(ts) { this.st.ts = ts; this.st.flowScale = 0.45 + 0.55 * clamp((ts - 0.02) / 0.1); }
    async setSound(on) {
      if (on) {
        if (!window.EngineSound) return;
        if (!this.st.run) this.setRun(true);
        const s = new EngineSound(engineProfile(this.v)); this.snd = s; this.sound = true;
        await s.start(); s.rpm = this.st.rpm; s.setThrottle(this.st.thr);
        window.Deruman && Deruman.heardSound && Deruman.heardSound(this.v.id);
      } else { if (this.snd) this.snd.stop(); this.snd = null; this.sound = false; }
      this.o.onSoundChange && this.o.onSoundChange(this.sound);
    }
    /* model fizik ringkas bagi rpm, aliran dan rangsangan */
    tickState(dt) {
      const st = this.st, c = this.cfg, v = this.v;
      const thr = st.thr, ev = c.ev;
      if (ev) {
        if (st.mode === "drive") {
          const target = thr * st.red * 0.9;
          const rate = target > st.rpm ? 1.4 : 0.5;
          st.rpm += (target - st.rpm) * Math.min(1, rate * dt);
        } else if (st.mode === "regen") {
          st.rpm *= Math.exp(-dt * (0.12 + 0.9 * thr));
        } else st.rpm *= Math.exp(-dt * 3);
        if (st.rpm < 5 && st.mode !== "drive") st.rpm = 0;
        const rn = st.rpm / st.red;
        const pw = st.mode === "drive" ? thr * (0.15 + 0.85 * rn) + (rn > 0.02 ? 0.05 : 0) : st.mode === "regen" ? -rn * thr * 1.1 : 0;
        st.dc = Math.abs(pw) > 0.01 ? clamp(Math.abs(pw) * 1.2 + 0.05) * Math.sign(pw) : 0;
        st.ac = clamp(Math.abs(pw) * 1.4 + (rn > 0.02 ? 0.1 : 0));
        st.chg = st.mode === "charge" ? 0.9 : 0;
        st.soc = clamp(st.soc / 100 + (pw > 0 ? -pw * 0.004 : pw < 0 ? -pw * 0.003 : 0) * dt * 6 + (st.mode === "charge" ? 0.012 * dt : 0)) * 100;
        if (st.soc >= 100 && st.mode === "charge") st.chg = 0;
        st.air = st.fuel = st.exh = st.oil = 0;
        return;
      }
      const run = st.run, idle = st.idle, red = st.red;
      st.load = run ? clamp(thr) : 0;
      let target = run ? idle + thr * (red - idle) : 0;
      if (this.snd && typeof this.snd.rpm === "number" && run) { st.rpm = this.snd.rpm; }
      else {
        const rate = thr > 0.05 && st.rpm < target ? (c.diesel ? 2.2 : c.moto ? 5 : 3.2) : run ? 1.6 : 2.4;
        if (run && st.rpm < idle * 0.9 && st.rpm < 700) { st.rpm += (idle - st.rpm) * Math.min(1, 3 * dt) + 120 * dt; }
        else st.rpm += (target - st.rpm) * Math.min(1, rate * dt);
        if (!run && st.rpm < 30) st.rpm = 0;
      }
      const rn = clamp(st.rpm / red);
      st.open = c.diesel ? 1 : 0.1 + 0.9 * thr;
      st.cut = run && !c.diesel && thr < 0.03 && st.rpm > st.idle * 1.35;
      const airBase = c.diesel ? rn * (0.78 + 0.22 * thr) : rn * (0.18 + 0.82 * st.open);
      st.air = st.rpm > 20 ? clamp(0.14 + 0.86 * clamp(airBase * 1.15)) : 0;
      st.fuel = !run || st.cut ? 0 : c.diesel ? clamp(0.1 + 0.9 * clamp(rn * (0.15 + 0.85 * thr) * 1.3)) : st.air;
      if (st.rpm < 20) st.fuel = 0;
      st.exh = st.air;
      st.oil = st.rpm > 20 ? clamp(0.25 + 0.75 * rn) : 0;
      /* turbo */
      const bt = c.turbo && run && thr > 0.12 ? clamp((st.rpm - 1400) / (red * 0.55 - 1400)) * (0.3 + 0.7 * thr) : 0;
      st.boost += (bt - st.boost) * (1 - Math.exp(-dt * (bt > st.boost ? 1.6 : 3)));
      const spinT = c.turbo && run ? 0.15 + 0.85 * st.boost : 0;
      st.spinRate = spinT;
    }
    tick(t) {
      this.raf = requestAnimationFrame(tt => this.tick(tt));
      if (!this.R || !this.visible) { this._last = t; return; }
      const dt = Math.min(0.05, (t - this._last) / 1000 || 0.016); this._last = t;
      if (this.paused) return;
      const st = this.st, c = this.cfg;
      this.tickState(dt);
      /* sudut aci engkol (gerakan perlahan untuk dilihat) */
      const dps = Math.min(st.rpm * 6 * st.ts, c.ev ? 1500 : 1080);
      st.crank = (st.crank + dps * dt) % 3600;
      if (!c.ev) st.theta = (st.theta + dps * dt) % 720;
      else st.eAng = (st.eAng + dps * 4 * dt) % 360, st.theta = 0;
      if (c.turbo) st.spin = (st.spin + (st.spinRate || 0) * 1200 * (0.3 + st.ts * 6) * dt) % 360;
      this.R.update(st);
      for (const F of this.R.flows) {
        const val = F.fn ? F.fn(st) : 0;
        const a = Math.abs(val);
        if (a < 0.01) { F.f.style.opacity = 0; continue; }
        F.acc += val * F.k * st.flowScale * dt;
        F.f.setAttribute("stroke-dashoffset", (-F.acc % (F.gap + 0.1)).toFixed(2));
        F.f.style.opacity = Math.min(1, 0.35 + a * 0.9).toFixed(2);
      }
      this._ro += dt;
      if (this._ro > 0.1) {
        this._ro = 0;
        this.o.onFrame && this.o.onFrame(st, this.R, c);
        if (this.hover) this.renderTip();
        if (this.sel && this.o.onSelectLive) this.o.onSelectLive(this.liveText(this.sel));
      }
    }
  }

  window.EngineLab = { Lab, configFor, FIRING_TXT, STROKE_NAMES };
})();
