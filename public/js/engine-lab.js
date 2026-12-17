/* =========================================================
   Makmal enjin v2 — keratan rentas enjin sebenar + kereta di sebelah
   Kiri: kenderaan (kedudukan enjin, tangki, ekzos, radiator) dan
         jalur semua silinder mengikut susunan penyalaan.
   Kanan: keratan rentas silinder 1 dengan aliran bahan api, udara,
          ekzos, minyak dan penyejuk. Boleh dileraikan dan dicantum.
   ========================================================= */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const rad = d => d * Math.PI / 180;
  const pct = x => Math.round(clamp(x) * 100) + "%";
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function el(tag, attrs, parent, text) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    if (text != null) e.textContent = text;
    return e;
  }
  const hexA = h => h[0] === "#" ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h.match(/\d+/g).map(Number);
  function mixc(a, b, t) { t = clamp(t); const A = hexA(a), B = hexA(b); return "rgb(" + A.map((x, i) => Math.round(x + (B[i] - x) * t)).join(",") + ")"; }
  const R_ = (p, x, y, w, h, fill, stroke, rx, sw) => el("rect", { x, y, width: w, height: h, rx: rx || 0, fill: fill || "none", stroke: stroke || "none", "stroke-width": stroke ? (sw || 1.5) : 0 }, p);
  const C_ = (p, cx, cy, r, fill, stroke, sw) => el("circle", { cx, cy, r, fill: fill || "none", stroke: stroke || "none", "stroke-width": stroke ? (sw || 1.5) : 0 }, p);
  const PA = (p, d, fill, stroke, sw, extra) => el("path", Object.assign({ d, fill: fill || "none", stroke: stroke || "none", "stroke-width": stroke ? (sw || 1.5) : 0 }, extra || {}), p);
  const T_ = (p, x, y, t, anchor, cls) => el("text", { x, y, class: cls || "lbl", "text-anchor": anchor || "middle" }, p, t);

  /* ---------------- Konfigurasi setiap model ---------------- */
  function configFor(v) {
    const j = v.bunyi.jenis, txt = v.enjin || "";
    return {
      jenis: j, ev: j === "ev", moto: j === "moto", diesel: j === "diesel",
      n: v.silinder || 0,
      turbo: j === "turbo" || j === "diesel",
      vvt: /VVT|VTEC/i.test(txt), vtec: /VTEC/i.test(txt),
      pmsm: /magnet kekal/i.test(txt),
      inj: j === "diesel" ? "rail" : /TGDi|1\.5TD|VTEC Turbo/i.test(txt) ? "direct" : "port",
      cool: /penyejukan udara/i.test(txt) ? "udara" : "cecair",
      rwd: v.badan === "pikap",
      red: v.bunyi.redline, idle: v.bunyi.idle || 0
    };
  }
  const FIRING = { 1: [0], 3: [0, 1, 2], 4: [0, 2, 3, 1] };
  const FIRING_TXT = { 1: "1 silinder (satu letupan setiap dua pusingan)", 3: "1-2-3", 4: "1-3-4-2" };
  const STROKE_NAMES = ["Sedutan", "Mampatan", "Kuasa", "Ekzos"];
  const GAS = { air: "#6EC1EA", mix: "#B9D46A", hot: "#FFB347", warm: "#D8622F", ash: "#7A838C" };
  const STROKE_COL = ["#6EC1EA", "#B9D46A", "#FFB347", "#A9B3BD"];

  /* ---------------- Teks maklumat komponen ---------------- */
  function infoFor(v, c) {
    const I = {}, add = (id, n, t) => { I[id] = { n, t }; };
    const dsl = c.diesel, dir = c.inj === "direct", port = c.inj === "port";
    add("tayar", c.moto ? "Roda belakang (roda pacu)" : "Roda pacu", c.moto ? "Rantai memindahkan tork dari kotak gear ke roda belakang." : c.rwd ? "Pikap ini memacu roda belakang melalui aci pacu (dan keempat-empat roda pada varian 4x4)." : "Kenderaan ini memacu roda hadapan. Enjin, kotak gear dan aci pacu berada di hadapan, jadi ruang kabin lebih luas.");
    if (c.ev) {
      add("carMotor", "Unit pacuan elektrik", "Motor, penyongsang dan gear reduksi digabungkan dalam satu unit di hadapan. Lihat keratan di sebelah.");
      add("bateri", "Bateri voltan tinggi", "Ratusan sel litium dalam modul, dipasang rata di bawah lantai supaya pusat graviti rendah. " + (/LFP/.test(v.bahanApi) ? "Kimia LFP (litium ferum fosfat) tahan lama dan stabil terhadap haba, tetapi ketumpatan tenaganya lebih rendah daripada NMC." : ""));
      add("bms", "Sistem pengurusan bateri (BMS)", "Memantau voltan dan suhu setiap kumpulan sel, menyeimbangkan caj, dan menghadkan arus untuk melindungi bateri.");
      add("plat", "Plat penyejuk bateri", "Cecair penyejuk mengalir di bawah modul untuk membuang haba semasa memecut atau mengecas pantas.");
      add("port", "Port pengecasan", "AC (rumah atau wallbox) melalui pengecas dalam kenderaan (OBC). Pengecasan pantas DC membekalkan arus terus ke bateri tanpa melalui OBC.");
      add("obc", "Pengecas dalam kenderaan (OBC)", "Menukar arus ulang-alik (AC) daripada soket kepada arus terus (DC) untuk bateri.");
      add("inverter", "Penyongsang (inverter)", "Transistor kuasa (IGBT atau SiC) menukar DC bateri kepada AC tiga fasa. Frekuensi AC menentukan kelajuan motor; amplitud menentukan tork. Semasa regenerasi, ia menukar AC daripada motor kembali kepada DC.");
      add("kabel", "Kabel voltan tinggi", "Kabel oren membawa arus terus ratusan volt dari bateri ke penyongsang. Arah arus terbalik semasa regenerasi.");
      add("fasa", "Bar bas tiga fasa (U, V, W)", "Tiga konduktor membawa AC yang berbeza fasa 120°. Gabungannya menghasilkan medan magnet berputar dalam pemegun.");
      add("stator", "Pemegun (stator)", "Teras besi berlapis dengan belitan kuprum. Belitan U, V, W dialiri arus bergilir untuk menghasilkan medan magnet berputar.");
      add("rotor", "Pemutar (rotor)", c.pmsm ? "Pemutar dengan magnet kekal (8 kutub dalam rajah). Ia ditarik oleh medan berputar dan berputar seiring dengannya (segerak)." : "Pemutar dengan magnet kekal yang ditarik oleh medan berputar pemegun. Tork maksimum tersedia dari 0 rpm.");
      add("motor", "Perumah motor", (v.enjin || "") + ". Perumah aluminium dengan jaket penyejuk. Tiada pembakaran, injap atau minyak enjin.");
      add("gear", "Gear reduksi", "Motor berputar sangat laju, jadi pinion kecil memacu gear besar untuk mengurangkan kelajuan dan menggandakan tork. " + (v.transmisi || "") + ".");
      add("dcdc", "Penukar DC-DC", "Menurunkan voltan tinggi kepada 12 V untuk lampu, paparan dan komputer kenderaan.");
      add("bateri12", "Bateri 12 V", "Membekalkan sistem aksesori dan menghidupkan komputer sebelum kontaktor voltan tinggi disambung.");
      add("radiator", "Radiator", "Membuang haba daripada cecair penyejuk motor, penyongsang dan bateri ke udara.");
      add("pamAir", "Pam penyejuk elektrik", "Mengedarkan cecair penyejuk melalui plat bateri, jaket motor dan penyongsang.");
      add("hos", "Paip penyejuk", "Membawa cecair penyejuk antara radiator, bateri, motor dan penyongsang.");
      return I;
    }
    add("carEnjin", "Enjin (" + (c.moto ? "di tengah rangka" : c.rwd ? "membujur di hadapan" : "melintang di hadapan") + ")", (v.enjin || "") + ". Gambar di sebelah ialah keratan rentas silinder 1 enjin ini.");
    add("salurUdara", "Salur masuk udara", "Udara segar diambil dari kawasan gril (atau bawah tempat duduk pada motosikal) yang lebih sejuk daripada ruang enjin.");
    add("tangki", "Tangki bahan api", "Menyimpan " + v.bahanApi + ". " + (c.moto ? "Pada motosikal, tangki berada di atas rangka." : "Diletakkan di bawah tempat duduk belakang, jauh daripada zon hentaman hadapan."));
    add("pamBA", "Pam bahan api (dalam tangki)", "Pam elektrik di dalam tangki menolak bahan api ke enjin. Bahan api di sekelilingnya turut menyejukkan pam, sebab itu jangan biarkan tangki hampir kosong.");
    add("paipBA", "Paip bahan api", "Paip logam membawa bahan api dari tangki ke enjin.");
    add("penapisBA", "Penapis bahan api", dsl ? "Menapis kotoran dan memisahkan air daripada diesel. Air boleh merosakkan penyuntik tekanan tinggi." : "Menapis zarah halus supaya penyuntik tidak tersumbat.");
    if (dir || dsl) add("pamTT", dsl ? "Pam tekanan tinggi (common rail)" : "Pam tekanan tinggi (GDi)", dsl ? "Dipacu enjin, menaikkan tekanan diesel kepada sekitar 1,500 hingga 2,200 bar." : "Dipacu oleh aci sesondol, menaikkan tekanan petrol kepada sekitar 150 hingga 350 bar supaya boleh disembur terus ke dalam silinder.");
    add("rel", dsl ? "Rel bersama (common rail)" : "Rel bahan api", (dsl ? "Paip tebal yang menyimpan diesel bertekanan tinggi untuk semua penyuntik." : "Paip yang mengagihkan bahan api bertekanan kepada penyuntik setiap silinder.") + " Dalam keratan rentas, rel kelihatan sebagai bulatan kerana ia memanjang sepanjang enjin.");
    add("penyuntik", dsl ? "Penyuntik diesel" : dir ? "Penyuntik terus (GDi)" : "Penyuntik petrol (port)", dsl ? "Menyembur diesel ke dalam udara yang sangat panas pada hujung lejang mampatan. Diesel terbakar sendiri tanpa palam pencucuh." : dir ? "Menyembur petrol terus ke dalam silinder semasa lejang sedutan. Penyejatan menyejukkan udara, jadi nisbah mampatan boleh lebih tinggi." : "Menyembur kabus petrol ke liang masuk di hadapan injap masuk. ECU mengawal tempoh buka (milisaat) supaya nisbah udara:petrol kekal ≈ 14.7:1.");
    if (dsl) add("palam", "Palam pijar", "Memanaskan ruang pembakaran ketika enjin sejuk, kerana udara termampat mungkin belum cukup panas untuk menyalakan diesel.");
    else add("palam", "Palam pencucuh dan gegelung", "Gegelung menaikkan 12 V kepada puluhan ribu volt. Percikan berlaku sedikit sebelum omboh sampai ke atas (TMA) supaya tekanan puncak berlaku tepat selepas TMA.");
    add("penapisUdara", "Penapis udara", "Kotak dengan elemen kertas berlipat yang memerangkap habuk dan pasir sebelum udara masuk ke enjin.");
    if (!dsl) add("pendikit", "Badan pendikit", "Plat kupu-kupu yang terbuka apabila pedal ditekan. Pada enjin petrol, pedal sebenarnya mengawal jumlah udara; ECU menambah petrol mengikut udara yang masuk.");
    add("plenum", "Manifold masuk", "Plenum (ruang udara) dan paip larian yang mengagihkan udara kepada setiap silinder. Plenum memanjang sepanjang enjin, jadi kelihatan bulat dalam keratan rentas.");
    add("liangMasuk", "Liang masuk", "Laluan dalam kepala silinder yang membawa " + (port ? "campuran udara dan petrol" : "udara") + " ke injap masuk. Bentuknya dilengkung supaya aliran berpusar dan bercampur dengan baik.");
    add("liangEkzos", "Liang ekzos", "Laluan dalam kepala silinder yang membawa gas panas dari injap ekzos ke manifold ekzos.");
    add("ruang", "Ruang pembakaran", "Ruang di antara bumbung kepala silinder dan atas omboh. Bumbung berbentuk pent (seperti bumbung rumah) memberi ruang untuk injap condong dan palam di tengah.");
    add("injapMasuk", "Injap masuk dan spring", "Terbuka semasa lejang sedutan. Cam menolak tappet ke bawah untuk membuka injap; spring menutupnya semula. Kepala injap masuk lebih besar supaya lebih banyak udara masuk.");
    add("injapEkzos", "Injap ekzos dan spring", "Terbuka semasa lejang ekzos untuk membuang gas terbakar. Injap ini sangat panas kerana dilalui gas beratus darjah Celsius.");
    add("aciSesondol", "Aci sesondol (DOHC)", "Dua aci sesondol di atas kepala silinder: satu untuk injap masuk, satu untuk injap ekzos. Ia berputar separuh kelajuan aci engkol, dipacu oleh rantai atau tali sawat pemasaan." + (c.vvt ? " Enjin ini mempunyai " + (c.vtec ? "VTEC" : "VVT") + " yang mengubah masa buka injap mengikut rpm dan beban." : ""));
    add("penutup", "Penutup injap", "Penutup di atas kepala silinder yang menutup aci sesondol dan menahan minyak daripada terpercik keluar. Rajah ini menunjukkannya dipotong supaya isinya kelihatan.");
    add("kepala", "Kepala silinder", "Menutup bahagian atas silinder dan memuatkan liang, injap, aci sesondol, palam serta jaket penyejuk. Gasket kepala mengedap sambungan dengan blok.");
    add("omboh", "Omboh dan cincin", "Menerima tekanan gas dan menolak rod penyambung. Dua cincin mampatan mengedap gas, cincin ketiga mengikis minyak dari dinding silinder." + (dsl ? " Omboh diesel mempunyai mangkuk di atasnya tempat diesel disembur." : ""));
    add("rod", "Rod penyambung", "Menghubungkan omboh ke pin engkol, menukar gerakan turun-naik kepada putaran. Hujung besar mempunyai bering yang dilincirkan minyak dari aci engkol.");
    add("aciEngkol", "Aci engkol", "Pin engkol berputar mengelilingi jurnal utama. Pemberat imbang di sebelah bertentangan mengurangkan getaran." + (c.n > 1 ? " Susunan penyalaan " + FIRING_TXT[c.n] + " menjadikan letupan berjarak " + (720 / c.n) + "°." : ""));
    add("blok", "Blok silinder", "Rangka utama enjin: lubang silinder, jaket air dan ruang aci engkol. Corak berjalur menunjukkan bahagian logam yang dipotong.");
    add("jaket", c.cool === "udara" ? "Sirip penyejuk udara" : "Jaket penyejuk", c.cool === "udara" ? "Enjin ini disejukkan udara. Sirip menambah luas permukaan supaya haba dibuang oleh angin semasa bergerak." : "Saluran di sekeliling silinder dan dalam kepala silinder. Cecair penyejuk menyerap haba pembakaran dan membawanya ke radiator.");
    if (c.cool !== "udara") {
      add("pamAir", "Pam air", "Dipacu oleh tali sawat enjin. Mengedarkan cecair penyejuk melalui blok, kepala silinder dan radiator.");
      add("termostat", "Termostat", "Injap yang bergantung pada suhu. Tertutup ketika enjin sejuk supaya cecair hanya berpusing dalam enjin (laluan pintas) dan enjin cepat panas. Terbuka sekitar 82 °C untuk menghantar cecair ke radiator.");
      add("radiator", "Radiator", "Tiub nipis dan sirip di hadapan kenderaan. Udara yang melalui sirip menyejukkan cecair penyejuk sebelum ia kembali ke pam.");
      add("hos", "Hos radiator", "Hos atas membawa cecair panas dari termostat ke radiator; hos bawah membawa cecair sejuk kembali ke pam air. Hos pintas digunakan ketika termostat tertutup.");
    }
    add("sump", "Sump minyak", "Takungan minyak di bawah enjin. Minyak dipam ke atas, kemudian menitis kembali ke sini.");
    add("pickup", "Penapis jaring (pickup)", "Jaring di hujung paip sedutan yang menghalang serpihan besar masuk ke pam minyak.");
    add("pamMinyak", "Pam minyak", "Dipacu aci engkol. Menyedut minyak dari sump dan menolaknya melalui penapis ke galeri minyak.");
    add("penapisMinyak", "Penapis minyak", "Memerangkap serpihan logam dan karbon halus. Diganti bersama minyak enjin mengikut jadual servis.");
    add("galeri", "Galeri minyak", "Saluran gerudi dalam blok yang membawa minyak bertekanan ke bering aci engkol dan naik ke aci sesondol. Minyak kemudian menitis kembali ke sump.");
    add("manifoldEkzos", "Manifold ekzos", "Mengumpul gas panas dari semua silinder ke satu paip. Suhunya boleh mencecah ratusan darjah Celsius.");
    add("lambda", "Sensor oksigen (lambda)", dsl ? "Mengukur oksigen dalam ekzos untuk mengawal EGR dan pelepasan." : "Mengukur oksigen dalam ekzos. ECU melaras tempoh suntikan untuk mengekalkan nisbah udara:petrol hampir 14.7:1.");
    add("pemangkin", dsl ? "Pemangkin pengoksidaan diesel (DOC)" : "Penukar bermangkin tiga hala", dsl ? "Mengoksidakan CO dan hidrokarbon kepada CO₂ dan air, dan memanaskan ekzos untuk penjanaan semula DPF." : "Logam berharga dalam sarang lebah seramik menukar CO, hidrokarbon dan NOx kepada CO₂, air dan nitrogen.");
    if (dsl) add("dpf", "Penapis zarah diesel (DPF)", "Memerangkap jelaga. Apabila penuh, suhu ekzos dinaikkan untuk membakar jelaga (penjanaan semula).");
    add("paipEkzos", "Paip ekzos", "Membawa gas dari enjin ke belakang kenderaan.");
    add("muffler", "Peredam bunyi", "Ruang dan paip berlubang yang mengurangkan denyutan tekanan ekzos supaya bunyi lebih senyap.");
    add("transmisi", c.moto ? "Kotak gear" : "Kotak gear", (v.transmisi || "") + ". Menukar nisbah putaran enjin kepada roda supaya enjin kekal dalam julat rpm yang cekap.");
    if (c.turbo) {
      add("pemampat", "Pemampat turbo", "Roda pemampat memampatkan udara masuk. Udara termampat menjadi panas (warna aliran bertukar jingga) dan mengandungi lebih oksigen.");
      add("turbin", "Turbin turbo", "Gas ekzos memutarkan turbin yang berkongsi aci dengan pemampat. Turbin perlu masa untuk memecut, itulah lengah turbo (turbo lag).");
      add("interkuler", "Interkuler", "Penukar haba yang menyejukkan udara selepas pemampat. Udara sejuk lebih tumpat, jadi lebih banyak oksigen masuk ke silinder.");
    }
    return I;
  }

  /* Langkah aliran mengikut sistem */
  function systemsFor(v, c) {
    if (c.ev) return {
      tenaga: { nama: "Tenaga ke roda", parts: ["bateri", "bms", "kabel", "inverter", "fasa", "stator", "rotor", "motor", "gear", "tayar", "carMotor"], flows: ["dc", "ph"],
        steps: ["Bateri (DC)", "Kabel voltan tinggi", "Penyongsang: DC → AC tiga fasa", "Belitan pemegun: medan magnet berputar", "Pemutar berputar", "Gear reduksi", "Roda"] },
      cas: { nama: "Pengecasan", parts: ["port", "obc", "bateri", "bms"], flows: ["chg"], steps: ["Port pengecasan (AC)", "Pengecas dalam kenderaan: AC → DC", "BMS mengawal arus", "Bateri"] },
      cool: { nama: "Penyejuk", parts: ["pamAir", "plat", "motor", "radiator", "hos"], flows: ["cool"], steps: ["Pam penyejuk", "Plat penyejuk bateri", "Jaket motor", "Radiator", "Kembali ke pam"] }
    };
    const turbo = c.turbo, dsl = c.diesel, hp = dsl || c.inj === "direct";
    const S = {
      fuel: { nama: "Bahan api", parts: ["tangki", "pamBA", "paipBA", "penapisBA", "pamTT", "rel", "penyuntik", "ruang"], flows: ["fuel"],
        steps: ["Tangki bahan api", "Pam dalam tangki", "Paip bahan api", "Penapis bahan api"].concat(hp ? ["Pam tekanan tinggi"] : []).concat(["Rel bahan api", "Penyuntik", c.inj === "port" ? "Liang masuk, kemudian silinder" : "Terus ke dalam silinder"]) },
      air: { nama: "Udara", parts: ["salurUdara", "penapisUdara", "pemampat", "interkuler", "pendikit", "plenum", "liangMasuk", "injapMasuk", "ruang"], flows: ["air"],
        steps: ["Salur masuk", "Penapis udara"].concat(turbo ? ["Pemampat turbo", "Interkuler"] : []).concat(dsl ? [] : ["Badan pendikit"]).concat(["Manifold masuk", "Liang masuk", "Injap masuk", "Silinder (lejang sedutan)"]) },
      exh: { nama: "Ekzos", parts: ["ruang", "injapEkzos", "liangEkzos", "manifoldEkzos", "turbin", "lambda", "pemangkin", "dpf", "paipEkzos", "muffler"], flows: ["exh"],
        steps: ["Silinder (lejang ekzos)", "Injap ekzos", "Liang ekzos", "Manifold ekzos"].concat(turbo ? ["Turbin turbo"] : []).concat(["Sensor oksigen", dsl ? "DOC" : "Penukar bermangkin"]).concat(dsl ? ["DPF"] : []).concat(["Paip ekzos", "Peredam", "Keluar ke udara"]) },
      oil: { nama: "Minyak enjin", parts: ["sump", "pickup", "pamMinyak", "penapisMinyak", "galeri", "aciEngkol", "rod", "aciSesondol"], flows: ["oil"],
        steps: ["Sump", "Penapis jaring", "Pam minyak", "Penapis minyak", "Galeri minyak", "Bering aci engkol dan rod", "Naik ke aci sesondol", "Menitis kembali ke sump"] }
    };
    if (c.cool !== "udara") S.cool = { nama: "Penyejuk", parts: ["pamAir", "jaket", "termostat", "radiator", "hos"], flows: ["cool"],
      steps: ["Pam air", "Jaket blok silinder", "Jaket kepala silinder", "Termostat (buka ≈ 82 °C)", "Hos atas", "Radiator", "Hos bawah, kembali ke pam"] };
    else S.cool = { nama: "Penyejukan udara", parts: ["jaket"], flows: [], steps: ["Haba pembakaran", "Dinding silinder", "Sirip", "Angin semasa bergerak membawa haba pergi"] };
    return S;
  }

  /* ---------------- Pembantu lukisan ---------------- */
  function newReg(info) { return { flows: [], info, xg: {}, xorder: [], cyls: [], strip: [], extra: {} }; }
  function part(R, g, id) {
    g.classList.add("part"); g.dataset.id = id; g.setAttribute("tabindex", "0"); g.setAttribute("role", "button");
    g.setAttribute("aria-label", R.info[id] ? R.info[id].n : id);
    return g;
  }
  const P = (R, parent, id) => part(R, el("g", null, parent), id);
  function X(R, parent, id, dx, dy, name, lx, ly) {
    const g = el("g", { class: "xg", "data-x": id }, parent);
    R.xg[id] = { g, dx, dy, e: 0, target: 0, delay: 0, name };
    R.xorder.push(id);
    if (name && lx != null) T_(g, lx - dx, ly - dy, name, "middle", "xlbl");
    return g;
  }
  function pipe(R, parent, d, kind, o = {}) {
    const g = el("g", { class: "pipe" + (o.duct ? " duct" : ""), "data-k": kind.split(" ")[0] }, parent);
    const w = o.w || 12;
    if (!o.bare) {
      el("path", { d, class: "tube-o", "stroke-width": w + 3 }, g);
      el("path", { d, class: "tube", "stroke-width": w }, g);
    }
    const f = el("path", { d, class: "flow " + kind, "stroke-dasharray": "0.1 " + (o.gap || 13) }, g);
    if (o.sw) f.setAttribute("stroke-width", o.sw);
    if (o.color) f.style.stroke = o.color;
    R.flows.push({ f, gap: o.gap || 13, k: o.k || 300, fn: o.fn, acc: 0, kind: kind.split(" ")[0] });
    if (o.part) part(R, g, o.part);
    return g;
  }
  function defsFor(svg) {
    const d = el("defs", null, svg);
    const lg = (id, stops, x2, y2) => { const g = el("linearGradient", { id, x1: 0, y1: 0, x2: x2 == null ? 0 : x2, y2: y2 == null ? 1 : y2 }, d); stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, g)); };
    lg("gSteelH", [[0, "#6E7A86"], [0.45, "#C9D1D9"], [1, "#5E6974"]], 1, 0);
    lg("gSteelV", [[0, "#C9D1D9"], [1, "#6A7682"]]);
    lg("gPiston", [[0, "#7F8B97"], [0.35, "#D8DEE4"], [0.7, "#AAB4BE"], [1, "#6E7A86"]], 1, 0);
    lg("gCover", [[0, "#5A6673"], [1, "#2E3640"]]);
    lg("gSump", [[0, "#4A5562"], [1, "#2C333B"]]);
    lg("gHot", [[0, "#9A5A3A"], [1, "#5A3A2C"]]);
    lg("gRad", [[0, "#3B4651"], [1, "#2A323A"]], 1, 0);
    const fl = el("radialGradient", { id: "gFlame" }, d);
    el("stop", { offset: "0", "stop-color": "#FFF4C2" }, fl); el("stop", { offset: ".45", "stop-color": "#FFB347" }, fl); el("stop", { offset: "1", "stop-color": "#E4572E", "stop-opacity": ".1" }, fl);
    const cut = el("pattern", { id: "pCut", width: 7, height: 7, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, d);
    el("rect", { width: 7, height: 7, fill: "#56616D" }, cut); el("line", { x1: 0, y1: 0, x2: 0, y2: 7, stroke: "#6C7884", "stroke-width": 2.2 }, cut);
    const cutH = el("pattern", { id: "pCutHead", width: 7, height: 7, patternUnits: "userSpaceOnUse", patternTransform: "rotate(-45)" }, d);
    el("rect", { width: 7, height: 7, fill: "#5B6775" }, cutH); el("line", { x1: 0, y1: 0, x2: 0, y2: 7, stroke: "#72808E", "stroke-width": 2.2 }, cutH);
    const filt = el("pattern", { id: "pFilter", width: 8, height: 8, patternUnits: "userSpaceOnUse" }, d);
    el("rect", { width: 8, height: 8, fill: "#C9B98A" }, filt); el("path", { d: "M0 0 L4 8 L8 0", stroke: "#9C8B5C", fill: "none", "stroke-width": 1.5 }, filt);
    return d;
  }
  function spring(x, yTop, yBot, w, coils) {
    let d = `M ${x} ${yTop}`; const h = (yBot - yTop) / (coils * 2);
    for (let i = 0; i < coils * 2; i++) d += ` L ${x + (i % 2 ? -w / 2 : w / 2)} ${(yTop + h * (i + 0.5)).toFixed(1)}`;
    return d + ` L ${x} ${yBot}`;
  }

  /* ================= Kenderaan di sebelah (kiri) ================= */
  function buildVehicle(svg, v, c, R) {
    const g = el("g", { class: "veh" }, svg);
    T_(g, 200, -12, v.jenama + " " + v.model, "middle", "ttl");
    T_(g, 200, 12, c.ev ? "Kedudukan komponen elektrik" : "Kedudukan enjin dan sistem", "middle", "sub");
    const box = el("g", { transform: "translate(12 40) scale(0.94)" }, g);
    const fuel = st => st.fuel * 0.8, exh = st => st.exh * 0.8, air = st => st.air * 0.8;
    if (c.moto) {
      const wy = 114;
      el("ellipse", { cx: 200, cy: 150, rx: 150, ry: 5, fill: "#0E1215" }, box);
      PA(box, "M112,114 L142,48 M130,42 L158,38 M142,52 Q170,64 196,90 L236,102", "none", "#56616C", 6, { "stroke-linecap": "round" });
      PA(box, "M236,102 L292,114", "none", "#56616C", 7, { "stroke-linecap": "round" });
      PA(box, "M134,46 Q150,40 160,52 L188,84 L170,92 Q150,72 134,58 Z", "#2A3139", "#8B96A1", 1.4, { "fill-opacity": 0.8 });
      PA(box, "M212,62 L302,58 Q322,58 330,66 L316,76 L222,82 Z", "#2A3139", "#8B96A1", 1.4, { "fill-opacity": 0.75 });
      R_(box, 214, 54, 84, 8, "#3A444E", null, 4);
      const tk = P(R, box, "tangki"); PA(tk, "M228,64 L292,62 Q300,64 298,72 L232,78 Q226,72 228,64 Z", "#2E3742", "#F2B705", 1.5);
      const pp = P(R, box, "pamBA"); C_(pp, 244, 70, 4, "#F2B705");
      pipe(R, box, "M240,76 Q222,84 206,88", "fuel", { w: 4, sw: 2.2, gap: 6, k: 120, fn: fuel, part: "paipBA" });
      const en = P(R, box, "carEnjin");
      PA(en, "M164,88 L206,84 L232,92 L234,116 L196,120 L168,108 Z", "#6B7683", "#C7CED6", 1.5);
      R_(en, 160, 86, 14, 22, "#56616C", "#C7CED6", 2, 1.2);
      if (c.cool === "udara") for (let i = 0; i < 4; i++) PA(en, `M${176 + i * 6},86 V106`, "none", "#9AA4AD", 1.2);
      else { const rd = P(R, box, "radiator"); R_(rd, 146, 62, 10, 28, "#2A3B48", "#6EA9C7", 2, 1.2); }
      const tr = P(R, box, "transmisi"); C_(tr, 226, 106, 7, "#3A444E", "#8B96A1");
      const su = P(R, box, "salurUdara"); R_(su, 196, 66, 22, 13, "#323B45", "#8DB8EC", 3, 1.2);
      pipe(R, box, "M204,79 L196,86", "air", { w: 4, sw: 2.2, gap: 6, k: 120, fn: air });
      pipe(R, box, "M162,104 Q160,124 196,124 L262,116", "exh hot", { w: 5, sw: 2.4, gap: 6, k: 140, fn: exh, part: "paipEkzos" });
      const mf = P(R, box, "muffler"); PA(mf, "M258,108 L322,98 Q330,102 326,110 L262,122 Z", "#3A444E", "#9AA4AD", 1.4);
      pipe(R, box, "M328,104 L344,102", "exh cool", { w: 3, bare: true, sw: 2.4, gap: 6, k: 140, fn: exh });
      R.extra.vehWheels = [{ x: 112, y: wy, r: 30 }, { x: 292, y: wy, r: 30 }];
      C_(box, 112, wy, 30, "#14181C", "#4A5560", 6); C_(box, 112, wy, 10, "#3A444E");
      const ty = P(R, box, "tayar");
      PA(ty, "M226,99 L292,107 M226,113 L292,121", "none", "#C7CED6", 1.6, { "stroke-dasharray": "3 2" });
      C_(ty, 292, wy, 30, "#14181C", "#F2B705", 6); C_(ty, 292, wy, 10, "#3A444E");
    } else {
      const b = window.SILUET[v.badan] || window.SILUET.sedan;
      const wr = b.big ? 23 : 21;
      el("ellipse", { cx: 200, cy: 140, rx: 180, ry: 6, fill: "#0E1215" }, box);
      PA(box, b.body, "#2A3139", "#8B96A1", 1.6, { "fill-opacity": 0.55 });
      PA(box, b.win, "#3B4A57", null, 0, { "fill-opacity": 0.5 });
      const wy = b.big ? 114 : 116;
      if (c.ev) {
        const bt = P(R, box, "bateri"); R_(bt, 118, 104, 168, 11, "#2F5E4E", "#3AB795", 2, 1.4);
        for (let i = 0; i < 8; i++) R_(bt, 121 + i * 20.6, 106.5, 18, 6, "#3AB795", null, 1);
        const mo = P(R, box, "carMotor"); R_(mo, 52, 88, 44, 22, "#4A5560", "#F2B705", 4, 1.4);
        const po = P(R, box, "port"); R_(po, 328, 74, 12, 9, "#323B45", "#5EE0A8", 2, 1.2);
        pipe(R, box, "M118,110 L96,104", "dc", { w: 5, sw: 2.6, gap: 6, k: 150, fn: st => st.dc, part: "kabel" });
        pipe(R, box, "M328,79 L300,96 L286,106", "chg", { w: 4, sw: 2.2, gap: 6, k: 140, fn: st => st.chg });
        const rd = P(R, box, "radiator"); R_(rd, 28, 88, 7, 22, "#2A3B48", "#6EA9C7", 2, 1.2);
      } else {
        const rd = P(R, box, "radiator"); R_(rd, 28, 86, 7, 24, "#2A3B48", "#6EA9C7", 2, 1.2);
        const su = P(R, box, "salurUdara"); R_(su, 36, 84, 10, 6, "#323B45", "#8DB8EC", 2, 1);
        pipe(R, box, "M44,87 L58,86", "air", { w: 4, sw: 2.2, gap: 6, k: 120, fn: air });
        const en = P(R, box, "carEnjin");
        R_(en, 54, 82, 46, 28, "#6B7683", "#C7CED6", 4, 1.4);
        for (let i = 0; i < c.n; i++) R_(en, 59 + i * (36 / c.n), 85, 36 / c.n - 3, 9, "#3A444E", null, 1);
        const tr = P(R, box, "transmisi"); PA(tr, "M100,88 L118,92 L118,108 L100,110 Z", "#4A5560", "#A9B3BD", 1.2);
        if (c.rwd) PA(box, `M118,104 L${b.wheels[1]},${wy}`, "none", "#A9B3BD", 2.4, { "stroke-dasharray": "5 3" });
        pipe(R, box, `M70,110 L76,119 L128,119`, "exh hot", { w: 5, sw: 2.4, gap: 6, k: 140, fn: exh, part: "paipEkzos" });
        pipe(R, box, `M128,119 L${b.wheels[1] - 30},119`, "exh warm", { w: 5, sw: 2.4, gap: 6, k: 140, fn: exh, part: "paipEkzos" });
        const mf = P(R, box, "muffler"); R_(mf, b.wheels[1] - 30, 115, 50, 9, "#3A444E", "#9AA4AD", 4, 1.2);
        pipe(R, box, `M${b.wheels[1] + 20},119 L${b.wheels[1] + 40},119`, "exh cool", { w: 3, bare: true, sw: 2.4, gap: 6, k: 140, fn: exh });
        const tkx = b.wheels[1] - 88;
        const tk = P(R, box, "tangki"); R_(tk, tkx, 99, 52, 15, "#2E3742", "#F2B705", 3, 1.4);
        const pp = P(R, box, "pamBA"); C_(pp, tkx + 12, 106, 4, "#F2B705");
        pipe(R, box, `M${tkx},110 L130,113 L98,111`, "fuel", { w: 4, sw: 2.2, gap: 6, k: 120, fn: fuel, part: "paipBA" });
      }
      const drv = c.rwd ? 1 : 0;
      b.wheels.forEach((x, i) => {
        const wg = i === drv ? P(R, box, "tayar") : el("g", null, box);
        C_(wg, x, wy, wr, "#14181C", i === drv ? "#F2B705" : "#4A5560", 4); C_(wg, x, wy, wr * 0.45, "#3A444E");
      });
      R.extra.vehWheels = b.wheels.map(x => ({ x, y: wy, r: wr }));
    }
    R.extra.vehSpokes = R.extra.vehWheels.map(w => el("path", { d: `M${w.x},${w.y - w.r * 0.42} L${w.x},${w.y + w.r * 0.42} M${w.x - w.r * 0.42},${w.y} L${w.x + w.r * 0.42},${w.y}`, stroke: "#8B96A1", "stroke-width": 2, fill: "none", "pointer-events": "none" }, box));
    const ex = c.moto ? 12 + 186 * 0.94 : 12 + 77 * 0.94, ey = 40 + (c.moto ? 100 : 96) * 0.94;
    PA(g, `M${ex},${ey} L416,-80 M${ex},${ey} L416,800`, "none", "#F2B705", 1, { "stroke-dasharray": "4 6", opacity: 0.3, class: "zoomline", "pointer-events": "none" });
    C_(g, ex, ey, 5, "#F2B705").setAttribute("pointer-events", "none");
  }

  /* jalur semua silinder + petunjuk */
  function buildStrip(svg, v, c, R) {
    const g = el("g", { class: "strip" }, svg);
    const n = c.n, bw = 52, gap = 22, tot = n * bw + (n - 1) * gap, x0 = 200 - tot / 2 + bw / 2;
    T_(g, 200, 236, n > 1 ? `Semua ${n} silinder · susunan penyalaan ${FIRING_TXT[n]}` : "Satu silinder", "middle", "sub");
    const D = 262, CYs = 382, Rs = 22, Ls = 62, pinT = CYs - Rs - Ls;
    R_(g, 200 - tot / 2 - 18, D - 6, tot + 36, 150, "url(#pCut)", "#6B7683", 4);
    const order = FIRING[n] || [0];
    order.forEach((cyl, slot) => { R.strip[cyl] = { off: slot * 720 / n }; });
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (bw + gap), k = R.strip[i];
      R_(g, x - bw / 2, D, bw, 108, "#0F1317");
      k.gas = R_(g, x - bw / 2, D, bw, 10, GAS.air); k.gas.setAttribute("fill-opacity", 0.8);
      k.rod = el("line", { x1: x, y1: pinT, x2: x, y2: CYs - Rs, stroke: "#8B96A1", "stroke-width": 7, "stroke-linecap": "round" }, g);
      k.pg = el("g", null, g); R_(k.pg, x - bw / 2 + 2, pinT - 12, bw - 4, 24, "url(#gPiston)", "#5E6974", 2, 1);
      C_(g, x, CYs, Rs + 6, "#3A444E", "#56616C");
      k.pin = C_(g, x, CYs - Rs, 6, "#C7CED6");
      T_(g, x, D + 172, i + 1, "middle", "num");
      k.lbl = T_(g, x, D + 194, "", "middle", "lblS");
      if (i === 0) R_(g, x - bw / 2 - 6, D - 10, bw + 12, 214, "none", "#F2B705", 6, 2);
      Object.assign(k, { x, D, CYs, Rs, Ls, pinT, bw });
    }
    T_(g, 200, D + 230, "Kotak kuning: silinder 1, yang dipotong di sebelah", "middle", "lblS").setAttribute("fill", "#F2B705");
    const lg = el("g", { class: "legend" }, svg);
    T_(lg, 30, 538, "Dalam silinder", "start", "sub");
    [[GAS.air, "Udara"], [GAS.mix, "Udara + petrol"], [GAS.hot, "Pembakaran"], [GAS.ash, "Gas ekzos"]].forEach(([col, t], i) => { const x = 30 + (i % 2) * 180, y = 568 + Math.floor(i / 2) * 30; R_(lg, x, y - 14, 20, 20, col, null, 4); T_(lg, x + 30, y + 2, t, "start", "lblS"); });
    T_(lg, 30, 650, "Aliran", "start", "sub");
    [["#F2B705", "Bahan api"], ["#7FD1F5", "Udara"], ["#FF7A45", "Ekzos"], ["#D79A3B", "Minyak"], ["#4FD1C5", "Penyejuk"]].forEach(([col, t], i) => { const x = 30 + (i % 3) * 122, y = 680 + Math.floor(i / 3) * 30; R_(lg, x, y - 7, 24, 6, col, null, 3); T_(lg, x + 32, y + 2, t, "start", "lblS"); });
  }

  /* ================= Keratan rentas enjin (kanan) ================= */
  function buildICE(svg, v, c, R) {
    defsFor(svg);
    const CX = 830, DECK = 340, BW = 68, CY = 600, CR = 52, RL = 170, PIN_TDC = CY - CR - RL;
    const dsl = c.diesel, dir = c.inj === "direct", port = c.inj === "port", liquid = c.cool !== "udara";
    const L = {}; ["back", "duct", "fix", "cyl", "mov", "top", "lbl"].forEach(k => L[k] = el("g", { class: "L-" + k }, svg));
    buildVehicle(L.lbl, v, c, R);
    buildStrip(L.lbl, v, c, R);
    const air = st => st.air, fuel = st => st.fuel, oil = st => st.oil, exHot = st => st.exh;
    const c1 = () => R.cyls[0];
    R.cyls.push({ liftIn: 0, liftEx: 0, stroke: 0, phi: 0 });

    /* ---------- Penyejuk (radiator & hos) ---------- */
    if (liquid) {
      const rd = P(R, L.fix, "radiator");
      R_(rd, 428, 330, 54, 18, "#323B45", "#6B7683", 4); R_(rd, 428, 582, 54, 18, "#323B45", "#6B7683", 4);
      R_(rd, 432, 348, 46, 234, "url(#gRad)", "#4A5560", 1);
      for (let y = 354; y < 580; y += 7) PA(rd, `M432 ${y} H478`, "none", "#52606C", 1.2);
      for (let x = 440; x < 476; x += 9) PA(rd, `M${x} 348 V582`, "none", "#6EA9C7", 2, { opacity: 0.6 });
      T_(L.lbl, 455, 624, "Radiator");
      pipe(R, L.duct, "M680 299 H520 Q470 299 470 322 V332", "cool", { w: 10, duct: true, fn: st => st.cRad, k: 220, part: "hos" });
      pipe(R, L.duct, "M455 600 V646 H610 Q626 646 626 630 V470 H661", "cool", { w: 10, duct: true, fn: st => st.cRad, k: 220, part: "hos" });
      pipe(R, L.duct, "M672 310 V451", "cool", { w: 7, duct: true, fn: st => st.cByp, k: 200, part: "hos" });
    }

    /* ---------- Udara masuk ---------- */
    const XI = X(R, L.back, "x-intake", -70, -10, "Sistem masuk", 450, 200);
    const fil = P(R, XI, "penapisUdara");
    R_(fil, 455, 26, 120, 54, "#2E3640", "#6B7683", 8); R_(fil, 467, 38, 96, 30, "url(#pFilter)", null, 3);
    T_(XI, 515, 100, "Penapis udara");
    if (c.turbo) {
      pipe(R, L.duct, "M575 53 H1130 V128", "air", { w: 14, duct: true, fn: air, k: 420 });
      pipe(R, L.duct, "M1098 160 H1065 V105 H762", "air charge", { w: 13, duct: true, fn: air, k: 420 });
      pipe(R, L.duct, "M640 105 H600 V" + (dsl ? 212 : 165), "air", { w: 13, duct: true, fn: air, k: 420 });
      const ic = P(R, XI, "interkuler");
      R_(ic, 640, 84, 122, 42, "#2A3139", "#6B7683", 5);
      for (let x = 648; x < 758; x += 6) PA(ic, `M${x} 88 V122`, "none", "#5F6973", 2);
      T_(XI, 701, 78, "Interkuler");
    } else {
      pipe(R, L.duct, "M575 53 H600 V165", "air", { w: 14, duct: true, fn: air, k: 420 });
    }
    if (!dsl) {
      const th = P(R, XI, "pendikit");
      R_(th, 582, 164, 36, 38, "#4A5560", "#8B96A1", 4);
      C_(th, 600, 183, 13, "#1B2025");
      R.extra.thr = el("line", { x1: 600, y1: 171, x2: 600, y2: 195, stroke: "#F2B705", "stroke-width": 4, "stroke-linecap": "round" }, th);
      T_(XI, dir ? 626 : 574, 188, "Pendikit", dir ? "start" : "end");
      pipe(R, XI, "M600 202 V214", "air", { w: 14, fn: air, k: 420 });
    }
    const pl = P(R, XI, "plenum");
    C_(pl, 600, 250, 38, "#3E4853", "#7B8794", 3); C_(pl, 600, 250, 30, "#1B2025");
    pipe(R, XI, "M600 250 C640 250 672 258 702 262", "air", { w: 22, fn: st => st.air * (0.25 + 0.75 * c1().liftIn / 9), k: 420, part: "plenum" });
    T_(XI, 538, 252, "Manifold", "end"); T_(XI, 538, 270, "masuk", "end");

    /* ---------- Blok silinder ---------- */
    const blk = P(R, L.fix, "blok");
    PA(blk, `M712 ${DECK} H948 V525 L978 560 V640 H682 V560 L712 525 Z M${CX - BW} ${DECK} V525 H${CX + BW} V${DECK} Z M726 640 V536 Q726 525 740 525 H920 Q934 525 934 536 V640 Z`, "url(#pCut)", "#7B8794", 1.6, { "fill-rule": "evenodd" });
    R_(blk, CX - BW, DECK, BW * 2, 185, "#0F1317");
    PA(blk, `M726 640 V536 Q726 525 740 525 H920 Q934 525 934 536 V640 Z`, "#151A1F");
    PA(blk, `M${CX - BW - 3} ${DECK} V525 M${CX + BW + 3} ${DECK} V525`, "none", "#9AA6B2", 3);
    C_(blk, CX, CY, 31, "#151A1F", "#8B96A1", 4);
    T_(L.lbl, 990, 545, "Blok silinder", "start");
    const jk = P(R, L.fix, "jaket");
    if (liquid) {
      R_(jk, 728, 352, 20, 160, "#1F4A55", null, 4); R_(jk, 912, 352, 20, 160, "#1F4A55", null, 4);
      pipe(R, jk, "M698 470 H738 V354", "cool", { w: 10, bare: true, fn: st => st.cPump, k: 220, sw: 4 });
      pipe(R, jk, "M738 506 H922 V354", "cool", { w: 10, bare: true, fn: st => st.cPump, k: 220, sw: 4 });
    } else {
      for (let y = 350; y < 520; y += 14) { R_(jk, 680, y, 32, 6, "#7B8794", null, 2); R_(jk, 948, y, 32, 6, "#7B8794", null, 2); }
      for (let y = 214; y < 334; y += 14) { R_(jk, 668, y, 32, 6, "#7B8794", null, 2); R_(jk, 960, y, 32, 6, "#7B8794", null, 2); }
    }
    const gal = P(R, L.fix, "galeri");
    pipe(R, gal, "M682 586 H806", "oil", { w: 7, bare: true, fn: oil, k: 200, gap: 10, sw: 4 });
    pipe(R, gal, "M718 586 V214 H932", "oil", { w: 7, bare: true, fn: oil, k: 200, gap: 10, sw: 4 });
    pipe(R, gal, "M940 222 V520 L955 610", "oil", { w: 7, bare: true, fn: st => st.oil * 0.6, k: 150, gap: 12, sw: 3.5 });
    const pfo = P(R, L.fix, "penapisMinyak");
    R_(pfo, 652, 562, 30, 50, "#C98B2B", "#8A5A12", 5); PA(pfo, "M652 574 H682 M652 600 H682", "none", "#8A5A12", 2);
    T_(L.lbl, 644, 584, "Penapis", "end"); T_(L.lbl, 644, 602, "minyak", "end");

    /* ---------- Sump ---------- */
    const XS = X(R, L.fix, "x-sump", 0, 95, "Sump", 830, 790);
    const sp = P(R, XS, "sump");
    PA(sp, "M682 640 H978 L962 700 Q958 714 944 714 H716 Q702 714 698 700 Z", "url(#gSump)", "#7B8794", 1.6);
    PA(sp, "M694 684 H966 L962 700 Q958 710 944 710 H716 Q702 710 698 700 Z", "#C98B2B", null, 0, { "fill-opacity": 0.6 });
    T_(XS, 990, 700, "Sump minyak", "start");

    /* ---------- Pam minyak & pickup ---------- */
    const XO = X(R, L.cyl, "x-opump", -150, 40, "Pam minyak", 588, 640);
    const pk = P(R, XO, "pickup");
    pipe(R, pk, "M792 700 V672 Q792 650 768 640 L752 632", "oil", { w: 8, fn: oil, k: 200, gap: 10 });
    R_(pk, 776, 696, 32, 12, "#8B96A1", "#C7CED6", 3);
    const po = P(R, XO, "pamMinyak");
    pipe(R, po, "M723 625 H690 L682 612", "oil", { w: 7, fn: oil, k: 200, gap: 10 });
    C_(po, 738, 625, 15, "#3A444E", "#C98B2B", 2.5); PA(po, "M730 625 h16 M738 617 v16", "none", "#C98B2B", 2);

    /* ---------- Aci engkol ---------- */
    const XC = X(R, L.mov, "x-crank", 0, 60, "Aci engkol", 830, 704);
    const crP = P(R, XC, "aciEngkol");
    const crG = el("g", null, crP);
    PA(crG, `M${CX - 66} ${CY} A66 66 0 0 0 ${CX + 66} ${CY} Z`, "url(#gSteelV)", "#5E6974", 1.5);
    PA(crG, `M${CX - 24} ${CY} L${CX - 20} ${CY - CR} A20 20 0 0 1 ${CX + 20} ${CY - CR} L${CX + 24} ${CY} Z`, "#8F9AA6", "#5E6974", 1.5);
    C_(crG, CX, CY, 22, "#B9C2CB", "#5E6974", 2);
    C_(crG, CX, CY - CR, 17, "#D5DBE1", "#5E6974", 2);
    C_(crG, CX, CY - CR, 5, "#C98B2B");
    R.extra.crG = crG;
    T_(XC, 990, 632, "Aci engkol", "start");

    /* ---------- Omboh & rod ---------- */
    const XP = X(R, L.mov, "x-piston", 0, -90, "Omboh & rod", 830, 296);
    const rodP = P(R, XP, "rod");
    const rod = el("line", { x1: CX, y1: PIN_TDC, x2: CX, y2: CY - CR, stroke: "url(#gSteelH)", "stroke-width": 20, "stroke-linecap": "round" }, rodP);
    const rodS = C_(rodP, CX, PIN_TDC, 14, "#AEB8C2", "#5E6974", 2);
    const rodB = C_(rodP, CX, CY - CR, 25, "none", "#AEB8C2", 8);
    const pisP = P(R, XP, "omboh");
    const pG = el("g", null, pisP);
    const crown = PIN_TDC - 34;
    PA(pG, `M${CX - BW + 2} ${crown} H${CX + BW - 2} V${crown + 48} L${CX + BW - 8} ${crown + 76} H${CX - BW + 8} L${CX - BW + 2} ${crown + 48} Z`, "url(#gPiston)", "#5E6974", 1.5);
    [6, 13, 21].forEach((d, i) => R_(pG, CX - BW + 2, crown + d, BW * 2 - 4, i === 2 ? 4 : 3, i === 2 ? "#2A3139" : "#3A444E"));
    if (dsl) PA(pG, `M${CX - 34} ${crown} Q${CX} ${crown + 30} ${CX + 34} ${crown}`, "#2A3139", "#5E6974", 1.2);
    C_(pG, CX, PIN_TDC, 12, "#5E6974", "#3A444E", 2);
    T_(L.lbl, 990, 470, "Omboh", "start"); T_(L.lbl, 990, 500, "Rod penyambung", "start");

    /* ---------- Gas dalam silinder ---------- */
    const gas = el("path", { d: "", fill: GAS.air, "fill-opacity": 0.5, class: "gas" }, L.cyl);
    const flame = C_(L.cyl, CX, 306, 2, "url(#gFlame)"); flame.setAttribute("class", "gas"); flame.setAttribute("opacity", 0);
    const ruang = P(R, L.cyl, "ruang"); PA(ruang, `M${CX - BW + 6} 336 L${CX} 302 L${CX + BW - 6} 336 Z`, "#000", null, 0, { "fill-opacity": 0.01 });

    /* ---------- Kepala silinder ---------- */
    const XH = X(R, L.fix, "x-head", 0, -110, "Kepala silinder", 830, 84);
    const hd = P(R, XH, "kepala");
    PA(hd, `M700 205 H960 V${DECK} H${CX + BW} L${CX + BW - 6} 334 L${CX} 300 L${CX - BW + 6} 334 L${CX - BW} ${DECK} H700 Z`, "url(#pCutHead)", "#7B8794", 1.6);
    R_(hd, 700, DECK - 3, 260, 3, "#2A3139");
    if (liquid) {
      const hj = P(R, XH, "jaket");
      PA(hj, "M724 234 H936 V250 H724 Z", "#1F4A55");
      pipe(R, hj, "M922 344 V242 H702", "cool", { w: 10, bare: true, fn: st => st.cPump, k: 220, sw: 4 });
      pipe(R, hj, "M738 344 V250", "cool", { w: 10, bare: true, fn: st => st.cPump, k: 220, sw: 4 });
      const tm = P(R, XH, "termostat");
      R_(tm, 680, 288, 24, 22, "#4A5560", "#4FD1C5", 4, 1.6);
      R.extra.tmv = el("line", { x1: 684, y1: 299, x2: 700, y2: 299, stroke: "#4FD1C5", "stroke-width": 3 }, tm);
      T_(L.lbl, 666, 322, "Termostat", "end", "lblS");
    }
    const lm = pipe(R, XH, `M700 263 C735 265 766 284 ${CX - 38} 314`, "air", { w: 20, fn: st => st.air * (0.1 + 0.9 * c1().liftIn / 9), k: 420, part: "liangMasuk" });
    const le = pipe(R, XH, `M${CX + 38} 314 C894 284 925 265 960 263`, "exh hot", { w: 20, fn: st => st.exh * (0.1 + 0.9 * c1().liftEx / 9), k: 480, gap: 14, part: "liangEkzos" });
    lm.querySelector(".tube").setAttribute("class", "tube port"); le.querySelector(".tube").setAttribute("class", "tube port");
    [[CX - 38, -22], [CX + 38, 22]].forEach(([sx, a]) => { const gg = el("g", { transform: `rotate(${a} ${sx} 318)` }, hd); R_(gg, sx - 6, 318 - 92, 12, 34, "#8B96A1", "#5E6974", 2, 1); });

    /* ---------- Injap & aci sesondol ---------- */
    const XVi = X(R, L.top, "x-vin", -125, 45, "Injap masuk", 650, 388);
    const XVe = X(R, L.top, "x-vex", 115, 60, "Injap ekzos", 1000, 400);
    const XCm = X(R, L.top, "x-cams", 0, -155, "Aci sesondol", 830, 30);
    const mkValve = (sx, ang, id, big) => {
      const sy = 318;
      const vg = P(R, id === "injapMasuk" ? XVi : XVe, id), rot = el("g", { transform: `rotate(${ang} ${sx} ${sy})` }, vg);
      const sprP = el("path", { d: "", fill: "none", stroke: "#D4AE3A", "stroke-width": 2.6 }, rot);
      const mv = el("g", null, rot);
      const hw = big ? 22 : 19;
      PA(mv, `M${sx - hw} ${sy} L${sx + hw} ${sy} L${sx + 4} ${sy - 9} L${sx - 4} ${sy - 9} Z`, "#D5DBE1", "#5E6974", 1.2);
      R_(mv, sx - 2.5, sy - 120, 5, 112, "#C7CED6");
      R_(mv, sx - 12, sy - 118, 24, 5, "#8B96A1");
      R_(mv, sx - 15, sy - 134, 30, 16, "#AEB8C2", "#5E6974", 3, 1);
      const cg = P(R, XCm, "aciSesondol"), crot = el("g", { transform: `rotate(${ang} ${sx} ${sy})` }, cg), cm = el("g", null, crot);
      const ccx = sx, ccy = sy - 149;
      PA(cm, `M${ccx - 15} ${ccy} A15 15 0 1 1 ${ccx + 15} ${ccy} Q${ccx + 12} ${ccy + 16} ${ccx} ${ccy + 25} Q${ccx - 12} ${ccy + 16} ${ccx - 15} ${ccy} Z`, "url(#gSteelV)", "#5E6974", 1.4);
      C_(cm, ccx, ccy, 5, "#3A444E");
      return { mv, sprP, cm, sx, sy, ccx, ccy };
    };
    const vIn = mkValve(CX - 38, -22, "injapMasuk", true), vEx = mkValve(CX + 38, 22, "injapEkzos", false);
    T_(L.lbl, 990, 196, "Aci sesondol", "start");
    T_(L.lbl, 990, 226, "Injap & spring", "start");
    T_(L.lbl, 990, 330, "Kepala silinder", "start");

    /* ---------- Penutup injap ---------- */
    const XCv = X(R, L.back, "x-cover", 0, -205, "Penutup injap", 830, -40);
    const cv = P(R, XCv, "penutup");
    R_(cv, 716, 152, 228, 54, "#1B2025").setAttribute("fill-opacity", 0.8);
    PA(cv, "M704 206 V168 Q704 140 736 140 H924 Q956 140 956 168 V206 H944 V170 Q944 152 924 152 H736 Q716 152 716 170 V206 Z", "url(#gCover)", "#7B8794", 1.4);

    /* ---------- Palam / palam pijar ---------- */
    const XPl = X(R, L.top, "x-plug", 150, -150, dsl ? "Palam pijar" : "Palam & gegelung", dsl ? 1012 : 982, dsl ? 66 : -52);
    const pg = P(R, XPl, "palam");
    let coil = null, spark = null;
    if (dsl) {
      el("line", { x1: CX + 30, y1: 232, x2: CX + 14, y2: 306, stroke: "#E4572E", "stroke-width": 6, "stroke-linecap": "round" }, pg);
      R.extra.glow = C_(pg, CX + 15, 304, 6, "#FF7A45");
    } else {
      R_(pg, CX - 5, 246, 10, 56, "#D5DBE1", "#8B96A1", 2, 1);
      R_(pg, CX - 10, 236, 20, 14, "#8B96A1", "#5E6974", 2, 1);
      coil = R_(pg, CX - 12, 118, 24, 120, "#7F2F2F", "#C9473C", 6, 1.4);
      R_(pg, CX - 16, 112, 32, 16, "#3A444E", "#6B7683", 3, 1);
      spark = el("polygon", { points: `${CX},300 ${CX - 6},309 ${CX - 1},308 ${CX - 3},316 ${CX + 6},305 ${CX + 1},306`, fill: "#FFF7B0", opacity: 0, class: "gas" }, L.cyl);
      T_(L.lbl, 848, 132, "Gegelung", "start", "lblS");
    }

    /* ---------- Bahan api ---------- */
    const pfb = P(R, L.fix, "penapisBA"); R_(pfb, 430, 120, 34, 20, "#F2B705", "#8A6A05", 4); PA(pfb, "M447 120 V140", "none", "#8A6A05", 2);
    T_(L.lbl, 412, 112, "Dari tangki", "start", "lblS").setAttribute("fill", "#F2B705");
    pipe(R, L.duct, "M406 130 H430", "fuel", { w: 8, duct: true, fn: fuel, k: 260, gap: 10, part: "paipBA" });
    const XJ = X(R, L.top, "x-inj", dsl ? 260 : dir ? -150 : -60, dsl ? -130 : dir ? 40 : -40, "Penyuntik", dsl ? 1100 : dir ? 530 : 615, dsl ? -30 : dir ? 400 : 138);
    const inj = P(R, XJ, "penyuntik");
    let sprayPts;
    if (dsl) {
      pipe(R, L.duct, "M464 130 H683", "fuel", { w: 8, duct: true, fn: fuel, k: 260, gap: 10, part: "paipBA" });
      const hp = P(R, L.fix, "pamTT"); C_(hp, 700, 130, 17, "#3A444E", "#FFD257", 3); PA(hp, "M691 130 h18 M700 121 v18", "none", "#FFD257", 2);
      T_(L.lbl, 700, 166, "Pam tekanan tinggi", "middle", "lblS");
      pipe(R, L.duct, "M717 130 H768", "fuel hp", { w: 8, duct: true, fn: fuel, k: 300, gap: 9 });
      const rl = P(R, XJ, "rel"); C_(rl, 780, 128, 12, "#5B4A12", "#FFD257", 3);
      pipe(R, XJ, `M792 128 Q${CX} 124 ${CX} 150`, "fuel hp", { w: 6, fn: fuel, k: 300, gap: 9 });
      R_(inj, CX - 7, 150, 14, 132, "#C7CED6", "#5E6974", 3, 1.2); PA(inj, `M${CX - 5} 282 L${CX + 5} 282 L${CX} 302 Z`, "#8B96A1");
      sprayPts = `${CX - 3},302 ${CX + 3},302 ${CX + 34},330 ${CX - 34},330`;
      T_(L.lbl, 798, 112, "Rel", "start", "lblS");
    } else if (dir) {
      pipe(R, L.duct, "M464 130 H534 Q548 130 548 144 V330 H561", "fuel", { w: 8, duct: true, fn: fuel, k: 260, gap: 10, part: "paipBA" });
      const hp = P(R, L.fix, "pamTT"); C_(hp, 578, 330, 17, "#3A444E", "#FFD257", 3); PA(hp, "M569 330 h18 M578 321 v18", "none", "#FFD257", 2);
      T_(L.lbl, 578, 368, "Pam tekanan tinggi", "middle", "lblS");
      pipe(R, L.duct, "M595 330 H687", "fuel hp", { w: 8, duct: true, fn: fuel, k: 300, gap: 9 });
      const rl = P(R, XJ, "rel"); C_(rl, 698, 330, 11, "#5B4A12", "#FFD257", 3);
      el("line", { x1: 708, y1: 327, x2: CX - BW + 2, y2: 334, stroke: "#C7CED6", "stroke-width": 9, "stroke-linecap": "round" }, inj);
      sprayPts = `${CX - BW + 2},332 ${CX - BW + 4},337 ${CX + 10},378 ${CX - 22},392`;
    } else {
      pipe(R, L.duct, "M464 130 H640 Q656 130 656 146 V179", "fuel", { w: 8, duct: true, fn: fuel, k: 260, gap: 10, part: "paipBA" });
      const rl = P(R, XJ, "rel"); C_(rl, 656, 192, 12, "#5B4A12", "#F2B705", 3);
      el("line", { x1: 666, y1: 202, x2: 684, y2: 246, stroke: "#C7CED6", "stroke-width": 9, "stroke-linecap": "round" }, inj);
      R_(inj, 660, 196, 14, 14, "#C7CED6", "#5E6974", 2, 1);
      sprayPts = `684,246 690,250 ${CX - 40},306 ${CX - 54},298`;
      T_(L.lbl, 636, 196, "Rel", "end", "lblS");
    }
    const spray = el("polygon", { points: sprayPts, fill: "#FFD257", "fill-opacity": 0.9, opacity: 0, class: "gas" }, L.cyl);

    /* ---------- Ekzos & turbo ---------- */
    const XE = X(R, L.back, "x-exhaust", 76, 0, c.turbo ? "Ekzos & turbo" : "Sistem ekzos", 1120, 620);
    const mx = P(R, XE, "manifoldEkzos");
    if (c.turbo) {
      pipe(R, mx, "M960 263 H1094", "exh hot", { w: 22, fn: exHot, k: 480, gap: 14 });
      const tb = P(R, XE, "turbin");
      PA(tb, "M1130 246 A34 34 0 1 1 1096 280 L1096 262 Q1100 246 1130 246 Z", "url(#gHot)", "#B5543A", 2);
      C_(tb, 1130, 280, 24, "#2A3139");
      const pm = P(R, XE, "pemampat");
      PA(pm, "M1130 126 A34 34 0 1 1 1096 160 L1096 142 Q1100 126 1130 126 Z", "#4A5560", "#8DB8EC", 2);
      C_(pm, 1130, 160, 24, "#2A3139");
      R_(XE, 1123, 194, 14, 52, "#56616C", "#8B96A1", 3);
      const mkImp = (parent, cy, col) => { const m = el("g", null, parent); for (let a = 0; a < 7; a++) PA(m, `M1130 ${cy} L1133 ${cy - 21} Q1140 ${cy - 18} 1142 ${cy - 12} Z`, col, null, 0, { transform: `rotate(${a * 51.4} 1130 ${cy})` }); C_(m, 1130, cy, 4, "#12161A"); return m; };
      R.extra.impC = mkImp(pm, 160, "#8DB8EC"); R.extra.impT = mkImp(tb, 280, "#FF8A5B");
      T_(XE, 1168, 166, "Pemampat", "start", "lblS"); T_(XE, 1168, 286, "Turbin", "start");
      pipe(R, XE, "M1130 314 V390", "exh hot", { w: 18, fn: exHot, k: 480, gap: 14 });
    } else {
      pipe(R, mx, "M960 263 H1104 Q1130 263 1130 290 V390", "exh hot", { w: 20, fn: exHot, k: 480, gap: 14 });
    }
    T_(L.lbl, 990, 296, "Manifold ekzos", "start");
    const lb = P(R, XE, "lambda"); R_(lb, 1144, 350, 22, 9, "#8B96A1", "#C7CED6", 2); C_(lb, 1170, 354, 5, "#8DB8EC");
    T_(XE, 1094, 360, "Sensor O₂", "end", "lblS");
    const ct = P(R, XE, "pemangkin");
    R_(ct, 1102, 390, 56, 74, "#3A444E", "#E4572E", 12, 2);
    for (let x = 1110; x < 1152; x += 7) PA(ct, `M${x} 398 V456`, "none", "#B5543A", 2.5);
    T_(XE, dsl ? 1166 : 1094, 432, dsl ? "DOC" : "Pemangkin", dsl ? "start" : "end");
    let yOut = 464;
    if (dsl) {
      pipe(R, XE, "M1130 464 V494", "exh warm", { w: 18, fn: exHot, k: 480, gap: 14 });
      const dp = P(R, XE, "dpf"); R_(dp, 1102, 494, 56, 70, "#3A444E", "#9AA4AD", 12, 2);
      for (let x = 1110; x < 1152; x += 7) PA(dp, `M${x} 502 V556`, "none", "#6B7683", 2.5, { "stroke-dasharray": "5 3" });
      T_(XE, 1166, 534, "DPF", "start");
      yOut = 564;
    }
    pipe(R, XE, `M1130 ${yOut} V700`, "exh warm", { w: 18, fn: exHot, k: 480, gap: 14, part: "paipEkzos" });
    PA(XE, "M1120 702 L1130 722 L1140 702 Z", "#C8532E");
    T_(XE, 1130, 744, "Ke peredam", "middle", "lblS");

    /* ---------- Pam air ---------- */
    if (liquid) {
      const XW = X(R, L.top, "x-wpump", -60, -40, "Pam air", 620, 470);
      const wp = P(R, XW, "pamAir");
      C_(wp, 680, 470, 19, "#3A444E", "#4FD1C5", 2.5);
      R.extra.wpImp = el("g", null, wp);
      for (let a = 0; a < 6; a++) PA(R.extra.wpImp, "M680 470 L684 455 L689 458 Z", "#4FD1C5", null, 0, { transform: `rotate(${a * 60} 680 470)` });
      T_(L.lbl, 654, 506, "Pam air", "end");
    }

    /* ---------- kemas kini ---------- */
    const ignAt = dsl ? 362 : 345;
    const stripPin = (k, phi) => { const a = rad(phi % 360), sa = Math.sin(a), ca = Math.cos(a); return { y: k.CYs - (k.Rs * ca + Math.sqrt(k.Ls * k.Ls - k.Rs * k.Rs * sa * sa)), px: k.x + k.Rs * sa, py: k.CYs - k.Rs * ca }; };
    R.update = function (st) {
      const live = st.run && st.rpm > 20, burning = live && !st.cut;
      const phi = ((st.theta % 720) + 720) % 720, k = R.cyls[0];
      k.phi = phi; k.stroke = Math.floor(phi / 180) % 4;
      const a = rad(phi % 360), sa = Math.sin(a), ca = Math.cos(a);
      const pinY = CY - (CR * ca + Math.sqrt(RL * RL - CR * CR * sa * sa));
      const bx = CX + CR * sa, by = CY - CR * ca;
      pG.setAttribute("transform", `translate(0 ${(pinY - PIN_TDC).toFixed(2)})`);
      rod.setAttribute("y1", pinY.toFixed(1)); rod.setAttribute("x2", bx.toFixed(1)); rod.setAttribute("y2", by.toFixed(1));
      rodS.setAttribute("cy", pinY.toFixed(1)); rodB.setAttribute("cx", bx.toFixed(1)); rodB.setAttribute("cy", by.toFixed(1));
      R.extra.crG.setAttribute("transform", `rotate(${(phi % 360).toFixed(1)} ${CX} ${CY})`);
      k.liftIn = phi < 200 ? Math.sin(Math.PI * phi / 200) * 9 : 0;
      k.liftEx = phi > 520 ? Math.sin(Math.PI * (phi - 520) / 200) * 9 : 0;
      [[vIn, k.liftIn, 100], [vEx, k.liftEx, 620]].forEach(([V, lift, peak]) => {
        V.mv.setAttribute("transform", `translate(0 ${lift.toFixed(2)})`);
        V.sprP.setAttribute("d", spring(V.sx, V.sy - 113 + lift, V.sy - 84, 22, 5));
        V.cm.setAttribute("transform", `rotate(${(180 + (phi - peak) / 2).toFixed(1)} ${V.ccx} ${V.ccy})`);
      });
      const top = pinY - 34;
      gas.setAttribute("d", `M${CX - BW} ${top.toFixed(1)} V${DECK} L${CX - BW + 6} 334 L${CX} 300 L${CX + BW - 6} 334 L${CX + BW} ${DECK} V${top.toFixed(1)} Z`);
      const fuelIn = port || (dir && phi > 60 && phi < 400);
      const base = dsl ? GAS.air : fuelIn ? GAS.mix : GAS.air;
      let col = base, op = 0.45;
      if (phi < 180) op = 0.4;
      else if (phi < 360) op = 0.4 + 0.35 * (phi - 180) / 180;
      else if (phi < 540) {
        const b = burning ? clamp((phi - ignAt) / 40) : 0, cool = clamp((phi - 400) / 140);
        if (burning) col = mixc(base, mixc(GAS.hot, cool > 0.55 ? GAS.ash : GAS.warm, cool), b);
        op = burning ? 0.5 + 0.4 * b * (1 - cool * 0.5) : 0.4;
      } else { col = burning ? GAS.ash : base; op = 0.5; }
      if (!live) { col = "#3A444E"; op = 0.4; }
      gas.setAttribute("fill", col); gas.setAttribute("fill-opacity", op.toFixed(2));
      if (burning && phi >= ignAt && phi < 470) {
        const t = (phi - ignAt) / 55; flame.setAttribute("r", (4 + 58 * clamp(t)).toFixed(1)); flame.setAttribute("cy", dsl ? 320 : 308);
        flame.setAttribute("opacity", (phi < 410 ? 0.95 : 0.95 * (1 - (phi - 410) / 60)).toFixed(2));
      } else flame.setAttribute("opacity", 0);
      if (spark) spark.setAttribute("opacity", burning && phi >= 338 && phi < 352 ? 1 : 0);
      if (coil) coil.setAttribute("fill", burning && phi >= 330 && phi < 352 ? "#E8A33D" : "#7F2F2F");
      if (R.extra.glow) R.extra.glow.setAttribute("opacity", st.temp < 50 && st.run ? 0.95 : 0.15);
      const w = dsl ? 18 + 26 * st.load : port ? 50 + 110 * st.load : 40 + 70 * st.load;
      const s0 = dsl ? 348 : port ? 610 : 40;
      const rel = ((phi - s0) % 720 + 720) % 720;
      spray.setAttribute("opacity", burning && rel < w ? 0.9 : 0);
      if (R.extra.thr) R.extra.thr.setAttribute("transform", `rotate(${(85 * (1 - st.open)).toFixed(1)} 600 183)`);
      if (R.extra.impC) { R.extra.impC.setAttribute("transform", `rotate(${st.spin.toFixed(1)} 1130 160)`); R.extra.impT.setAttribute("transform", `rotate(${st.spin.toFixed(1)} 1130 280)`); }
      if (R.extra.wpImp) R.extra.wpImp.setAttribute("transform", `rotate(${(st.crank * 0.8).toFixed(1)} 680 470)`);
      if (R.extra.tmv) R.extra.tmv.setAttribute("transform", `rotate(${(-80 * st.tOpen).toFixed(1)} 692 299)`);
      R.strip.forEach(s => {
        const ph = ((st.theta - s.off) % 720 + 720) % 720, sk = Math.floor(ph / 180) % 4, p = stripPin(s, ph);
        s.pg.setAttribute("transform", `translate(0 ${(p.y - s.pinT).toFixed(2)})`);
        s.rod.setAttribute("y1", p.y.toFixed(1)); s.rod.setAttribute("x2", p.px.toFixed(1)); s.rod.setAttribute("y2", p.py.toFixed(1));
        s.pin.setAttribute("cx", p.px.toFixed(1)); s.pin.setAttribute("cy", p.py.toFixed(1));
        s.gas.setAttribute("height", Math.max(1, p.y - 12 - s.D).toFixed(1));
        s.gas.setAttribute("fill", !live ? "#3A444E" : sk === 2 ? (burning ? GAS.hot : GAS.air) : sk === 3 ? GAS.ash : dsl ? GAS.air : GAS.mix);
        s.lbl.textContent = STROKE_NAMES[sk]; s.lbl.setAttribute("fill", STROKE_COL[sk]);
        s.stroke = sk;
      });
      R.extra.vehSpokes.forEach((s, i) => { const w = R.extra.vehWheels[i]; s.setAttribute("transform", `rotate(${st.wheel.toFixed(1)} ${w.x} ${w.y})`); });
    };
    R.assembly = ["x-crank", "x-piston", "x-opump", "x-sump", "x-head", "x-vin", "x-vex", "x-cams", "x-cover", "x-plug", "x-inj", "x-intake", "x-exhaust"].concat(liquid ? ["x-wpump"] : []);
  }

  /* ================= Kenderaan elektrik ================= */
  function buildEV(svg, v, c, R) {
    defsFor(svg);
    const L = {}; ["back", "duct", "fix", "top", "lbl"].forEach(k => L[k] = el("g", { class: "L-" + k }, svg));
    buildVehicle(L.lbl, v, c, R);
    const lgd = el("g", { class: "legend" }, L.lbl);
    T_(lgd, 30, 250, "Warna aliran", "start", "sub");
    [["#F2B705", "Arus terus (DC) dari bateri"], ["#E4572E", "Fasa U"], ["#3AB795", "Fasa V"], ["#3E7CB1", "Fasa W"], ["#5EE0A8", "Arus pengecasan"], ["#4FD1C5", "Cecair penyejuk"], ["#8DB8EC", "12 V"]].forEach(([col, t], i) => {
      const y = 286 + i * 32; R_(lgd, 30, y - 7, 26, 6, col, null, 3); T_(lgd, 66, y + 1, t, "start", "lblS");
    });
    T_(lgd, 30, 540, "Tukar mod dalam panel kawalan:", "start", "lblS");
    T_(lgd, 30, 566, "Memandu, Regenerasi atau Mengecas", "start", "lblS").setAttribute("fill", "#F2B705");
    const dcFn = st => st.dc, chFn = st => st.chg, coolFn = st => st.cPump;

    /* bateri */
    const XB = X(R, L.fix, "x-bat", 0, 30, "Pek bateri", 730, 600);
    const bt = P(R, XB, "bateri");
    R_(bt, 450, 580, 560, 104, "#2A3139", "#6B7683", 10, 2);
    R.extra.cells = [];
    for (let m = 0; m < 8; m++) {
      R_(bt, 462 + m * 68, 592, 62, 78, "#1E2329", "#4A5560", 4, 1);
      for (let q = 0; q < 6; q++) R.extra.cells.push(R_(bt, 467 + m * 68 + q * 9.5, 598, 7.5, 66, "#3AB795", null, 2));
    }
    T_(XB, 730, 716, "Bateri voltan tinggi " + (/LFP/.test(v.bahanApi) ? "(LFP)" : ""));
    const XPl = X(R, L.back, "x-plate", 0, 100, "Plat penyejuk", 730, 778);
    const plt = P(R, XPl, "plat"); R_(plt, 450, 686, 560, 10, "#1F4A55", "#4FD1C5", 4, 1);
    pipe(R, XPl, "M454 691 H1006", "cool", { w: 6, bare: true, fn: coolFn, k: 220, sw: 4 });
    const XM = X(R, L.fix, "x-bms", 40, -60, "BMS", 560, 470);
    const bms = P(R, XM, "bms"); R_(bms, 470, 540, 100, 34, "#323B45", "#8DB8EC", 5); T_(bms, 520, 562, "BMS", "middle", "chip");

    /* pengecasan */
    const XC = X(R, L.fix, "x-chg", -40, -40, "Port & OBC", 495, 232);
    const pt = P(R, XC, "port"); R_(pt, 440, 290, 60, 56, "#323B45", "#6B7683", 8); C_(pt, 470, 318, 16, "#12161A", "#5EE0A8", 2.5); [[-6, -4], [6, -4], [0, 6]].forEach(([dx, dy]) => C_(pt, 470 + dx, 318 + dy, 3, "#5EE0A8"));
    T_(XC, 470, 368, "Port cas");
    const ob = P(R, XC, "obc"); R_(ob, 530, 290, 100, 56, "#323B45", "#3AB795", 6); T_(ob, 580, 323, "OBC", "middle", "chip");
    pipe(R, L.duct, "M500 318 H530", "chg", { w: 9, duct: true, fn: chFn, k: 300, gap: 10 });
    pipe(R, L.duct, "M580 346 V580", "chg", { w: 9, duct: true, fn: chFn, k: 300, gap: 10 });

    /* DC-DC & 12 V */
    const XD = X(R, L.fix, "x-dcdc", -40, -20, "DC-DC & 12 V", 668, 376);
    const dd = P(R, XD, "dcdc"); R_(dd, 660, 410, 96, 42, "#323B45", "#8DB8EC", 5); T_(dd, 708, 436, "DC-DC", "middle", "chip");
    const b12 = P(R, XD, "bateri12"); R_(b12, 660, 470, 96, 42, "#323B45", "#8DB8EC", 5); T_(b12, 708, 496, "12 V", "middle", "chip");
    pipe(R, L.duct, "M708 580 V514", "dc", { w: 7, duct: true, fn: st => st.run ? 0.25 + Math.abs(st.dc) * 0.1 : 0, k: 200, gap: 10 });
    pipe(R, XD, "M690 470 V452", "lv", { w: 6, fn: st => st.run ? 0.4 : 0, k: 160, gap: 9 });

    /* kabel HV & penyongsang */
    pipe(R, L.duct, "M980 580 V540 H1040 V245 H990", "dc", { w: 14, duct: true, fn: dcFn, k: 360, gap: 12, part: "kabel" });
    const XI = X(R, L.top, "x-inv", 0, -104, "Penyongsang", 900, 80);
    const inv = P(R, XI, "inverter");
    R_(inv, 810, 200, 180, 90, "#323B45", "#F2B705", 8, 2);
    for (let i = 0; i < 3; i++) { R_(inv, 826 + i * 52, 214, 40, 26, "#1E2329", "#8B96A1", 3, 1); T_(inv, 846 + i * 52, 231, "IGBT", "middle", "tiny"); }
    PA(inv, "M826 262 H872 M826 272 H852 M886 266 q10 -14 20 0 t20 0 t20 0", "none", "#F2B705", 2.5);
    T_(XI, 900, 188, "Penyongsang (DC → AC)");
    const MX = 900, MY = 440;
    const PH = ["#E4572E", "#3AB795", "#3E7CB1"];
    const phg = el("g", null, XI); part(R, phg, "fasa");
    PH.forEach((col, i) => pipe(R, phg, `M${860 + i * 40} 290 V318`, "ph", { w: 8, fn: st => Math.sin(rad(st.eAng + i * 120)) * st.ac, k: 240, gap: 9, color: col }));

    /* motor */
    const mo = P(R, L.fix, "motor");
    C_(mo, MX, MY, 128, "#2E3640", "#7B8794", 3);
    C_(mo, MX, MY, 118, "none", "#1F4A55", 10);
    pipe(R, mo, `M${MX - 118} ${MY} A118 118 0 1 1 ${MX + 118} ${MY} A118 118 0 1 1 ${MX - 118} ${MY}`, "cool", { w: 6, bare: true, fn: coolFn, k: 220, sw: 4 });
    T_(L.lbl, MX - 132, MY + 120, "Motor elektrik", "end");
    const stG = P(R, L.fix, "stator"); R.extra.coils = [];
    C_(stG, MX, MY, 104, "none", "#56616C", 26);
    for (let k = 0; k < 12; k++) { const r = R_(stG, MX - 9, MY - 100, 18, 26, PH[k % 3], null, 3); r.setAttribute("transform", `rotate(${k * 30} ${MX} ${MY})`); R.extra.coils.push(r); }
    const XR = X(R, L.top, "x-rotor", -200, -150, "Pemutar", 700, 206);
    const roP = P(R, XR, "rotor"); const rg = el("g", null, roP);
    C_(rg, MX, MY, 70, "url(#gSteelV)", "#5E6974", 2);
    for (let i = 0; i < 8; i++) { const m = R_(rg, MX - 12, MY - 66, 24, 14, i % 2 ? "#3E7CB1" : "#D7262E", null, 2); m.setAttribute("transform", `rotate(${i * 45} ${MX} ${MY})`); }
    C_(rg, MX, MY, 22, "#3A444E", "#8B96A1", 2); C_(rg, MX, MY, 7, "#12161A");

    /* gear & roda */
    const XG = X(R, L.fix, "x-gear", 40, -110, "Gear reduksi", 1150, 300);
    const gr = P(R, XG, "gear");
    R_(gr, MX + 20, MY - 8, 160, 16, "#8B96A1", "#5E6974", 3);
    const g1 = el("g", null, gr), g2 = el("g", null, gr);
    C_(g1, 1080, MY, 24, "#4A5560", "#AEB8C2", 6).setAttribute("stroke-dasharray", "4 3.5");
    C_(g2, 1140, MY + 52, 56, "#3A444E", "#AEB8C2", 7).setAttribute("stroke-dasharray", "6 4");
    C_(g2, 1140, MY + 52, 9, "#12161A"); PA(g2, `M1140 ${MY + 8} V${MY + 96}`, "none", "#8B96A1", 3);
    T_(L.lbl, 1140, MY - 30, "Gear reduksi");
    const XW = X(R, L.fix, "x-wheel", 30, 70, "Roda", 1170, 640);
    const ty = P(R, XW, "tayar");
    R_(ty, 1134, MY + 52, 12, 140, "#56616C");
    const wG = el("g", null, ty);
    C_(wG, 1140, 650, 62, "#14181C", "#F2B705", 7); C_(wG, 1140, 650, 40, "#3A444E");
    for (let a = 0; a < 5; a++) PA(wG, "M1140 650 V612", "none", "#8B96A1", 5, { transform: `rotate(${a * 72} 1140 650)` });
    /* penyejuk */
    const rd = P(R, L.fix, "radiator"); R_(rd, 430, 400, 44, 140, "url(#gRad)", "#6B7683", 4); for (let y = 408; y < 536; y += 7) PA(rd, `M432 ${y} H472`, "none", "#52606C", 1.2);
    T_(L.lbl, 424, 474, "Radiator", "end");
    const pa = P(R, L.fix, "pamAir"); C_(pa, 452, 562, 14, "#3A444E", "#4FD1C5", 2.5);
    pipe(R, L.duct, "M452 540 V548", "cool", { w: 7, duct: true, fn: coolFn, k: 200, gap: 10, part: "hos" });
    pipe(R, L.duct, "M452 576 V720 H1020 V700", "cool", { w: 7, duct: true, fn: coolFn, k: 200, gap: 10, part: "hos" });
    pipe(R, L.duct, `M1020 691 H1060 V${MY + 128} H${MX}`, "cool", { w: 7, duct: true, fn: coolFn, k: 200, gap: 10, part: "hos" });
    pipe(R, L.duct, `M${MX - 128} ${MY - 30} H${MX - 150} V176 H452 V400`, "cool", { w: 7, duct: true, fn: coolFn, k: 200, gap: 10, part: "hos" });

    R.update = function (st) {
      const soc = st.soc / 100;
      R.extra.cells.forEach((cell, i) => { const on = (i + 1) / R.extra.cells.length <= soc + 0.001; cell.setAttribute("fill-opacity", on ? 0.95 : 0.12); cell.setAttribute("fill", st.mode === "charge" ? "#7BE0B5" : "#3AB795"); });
      rg.setAttribute("transform", `rotate(${st.crank.toFixed(1)} ${MX} ${MY})`);
      R.extra.coils.forEach((r, k) => { const inten = Math.max(0, Math.cos(rad(st.eAng - k * 120))); r.setAttribute("fill-opacity", (0.25 + 0.75 * inten * (st.rpm > 5 ? 1 : 0.2)).toFixed(2)); });
      g1.setAttribute("transform", `rotate(${st.crank.toFixed(1)} 1080 ${MY})`);
      g2.setAttribute("transform", `rotate(${(-st.crank * 24 / 56).toFixed(1)} 1140 ${MY + 52})`);
      wG.setAttribute("transform", `rotate(${(-st.crank * 24 / 56).toFixed(1)} 1140 650)`);
      R.extra.vehSpokes.forEach((s, i) => { const w = R.extra.vehWheels[i]; s.setAttribute("transform", `rotate(${st.wheel.toFixed(1)} ${w.x} ${w.y})`); });
    };
    R.assembly = ["x-bat", "x-plate", "x-bms", "x-rotor", "x-gear", "x-wheel", "x-inv", "x-dcdc", "x-chg"];
  }

  /* ================== Pengawal makmal ================== */
  class Lab {
    constructor(opts) {
      this.o = opts; this.svg = opts.svg; this.tip = opts.tip;
      this.st = { run: true, thr: 0, load: 0, open: 0.1, rpm: 0, theta: 0, crank: 0, wheel: 0, eAng: 0, boost: 0, spin: 0, spinRate: 0, cut: false, ts: 0.05, flowScale: 1, mode: "drive", soc: 72, air: 0, fuel: 0, exh: 0, oil: 0, dc: 0, ac: 0, chg: 0, red: 6000, idle: 800, temp: 32, tOpen: 0, cPump: 0, cRad: 0, cByp: 0 };
      this.layers = { fuel: true, air: true, exh: true, oil: true, cool: true, lbl: true };
      this.seen = new Set(); this.snd = null; this.sound = false; this.focus = null; this.chal = null;
      this._last = 0; this._ro = 0; this.visible = true;
      this.bind();
      this.raf = requestAnimationFrame(t => this.tick(t));
    }
    bind() {
      const svg = this.svg, stage = svg.parentElement;
      const at = e => e.target.closest && e.target.closest(".part");
      svg.addEventListener("pointerover", e => { const p = at(e); if (p) this.show(p, e); });
      svg.addEventListener("pointermove", e => { const p = at(e); if (p) { if (p !== this.hover) this.show(p, e); else this.place(e.clientX, e.clientY); } });
      svg.addEventListener("pointerout", e => { const p = at(e); if (p && !p.contains(e.relatedTarget)) this.hide(); });
      svg.addEventListener("focusin", e => { const p = at(e); if (p) { const r = p.getBoundingClientRect(); this.show(p, null, r.left + r.width / 2, r.top + r.height / 2); } });
      svg.addEventListener("focusout", () => this.hide());
      const act = e => { const p = at(e); if (!p) return; if (this.chal) { const xg = p.closest(".xg"); this.tryAssemble(xg && xg.dataset.x); } else this.select(p.dataset.id); };
      svg.addEventListener("click", act);
      svg.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && at(e)) { e.preventDefault(); act(e); } });
      document.addEventListener("visibilitychange", () => { this.visible = !document.hidden; });
      if ("IntersectionObserver" in window) new IntersectionObserver(es => { this.visible = es[0].isIntersecting && !document.hidden; }).observe(stage);
    }
    show(p, e, cx, cy) {
      const id = p.dataset.id; this.hover = p;
      this.svg.querySelectorAll(".part.hl").forEach(x => x.classList.remove("hl"));
      this.svg.querySelectorAll(`.part[data-id="${id}"]`).forEach(x => x.classList.add("hl"));
      this.tipId = id; this.renderTip(); this.tip.hidden = !this.R.info[id];
      this.place(e ? e.clientX : cx, e ? e.clientY : cy);
      this.seen.add(this.vid + ":" + id); this.o.onSeen && this.o.onSeen(this.seen.size);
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
      const xg = this.hover && this.hover.closest(".xg");
      const hint = this.chal ? `<em>${xg && xg.dataset.x === this.chal.queue[0] ? "Klik untuk memasang komponen ini" : "Klik komponen yang perlu dipasang seterusnya"}</em>` : "";
      const G = window.GLOSARI && GLOSARI[this.tipId], easy = document.documentElement.classList.contains("mudah");
      if (easy && G) this.tip.innerHTML = `<b>${G.ms}</b><i lang="en">${G.en}</i><span>${G.s}</span>${live ? `<em>${live}</em>` : ""}${hint || "<small>Klik untuk penerangan penuh</small>"}`;
      else this.tip.innerHTML = `<b>${I.n}</b>${G ? `<i lang="en">${G.en}</i>` : ""}<span>${I.t}</span>${live ? `<em>${live}</em>` : ""}${hint}`;
    }
    select(id) {
      this.sel = id; const I = this.R.info[id]; if (!I) return;
      this.svg.querySelectorAll(".part.sel").forEach(x => x.classList.remove("sel"));
      this.svg.querySelectorAll(`.part[data-id="${id}"]`).forEach(x => x.classList.add("sel"));
      this.o.onSelect && this.o.onSelect(id, I, this.liveText(id));
    }
    liveText(id) {
      const st = this.st, c = this.cfg, k0 = this.R.cyls[0];
      if (this.exploded()) return "";
      const rpm = Math.round(st.rpm).toLocaleString("ms-MY");
      switch (id) {
        case "aciEngkol": return `${rpm} rpm · ${(st.rpm / 60 * c.n / 2).toFixed(1)} letupan sesaat`;
        case "omboh": case "rod": case "ruang": return k0 ? "Silinder 1: lejang " + STROKE_NAMES[k0.stroke].toLowerCase() : "";
        case "injapMasuk": return k0 ? (k0.liftIn > 0.3 ? "Terbuka " + pct(k0.liftIn / 9) : "Tertutup") : "";
        case "injapEkzos": return k0 ? (k0.liftEx > 0.3 ? "Terbuka " + pct(k0.liftEx / 9) : "Tertutup") : "";
        case "liangMasuk": return k0 ? (k0.liftIn > 0.3 ? "Udara sedang mengalir masuk" : "Menunggu injap masuk dibuka") : "";
        case "liangEkzos": return k0 ? (k0.liftEx > 0.3 ? "Gas ekzos sedang keluar" : "Injap ekzos tertutup") : "";
        case "pendikit": return "Bukaan: " + pct(st.open);
        case "penapisUdara": case "plenum": case "salurUdara": return "Aliran udara (relatif): " + pct(st.air);
        case "tangki": case "pamBA": case "penapisBA": case "rel": case "pamTT": case "paipBA": return st.cut ? "Bekalan dipotong semasa nyah-pecut" : "Aliran bahan api (relatif): " + pct(st.fuel);
        case "penyuntik": return !st.run ? "" : st.cut ? "Tidak menyuntik: pemotongan bahan api nyah-pecut" : "Tempoh suntikan (relatif): " + pct(st.load * 0.85 + 0.15);
        case "palam": return c.diesel ? (st.temp < 50 ? "Menyala: enjin masih sejuk" : "Padam: enjin sudah panas") : "Sekali bagi setiap dua pusingan aci engkol";
        case "pemampat": case "turbin": case "interkuler": return "Tekanan rangsangan (relatif): " + pct(st.boost);
        case "manifoldEkzos": case "pemangkin": case "dpf": case "muffler": case "paipEkzos": return "Aliran ekzos (relatif): " + pct(st.exh);
        case "sump": case "pamMinyak": case "penapisMinyak": case "galeri": case "pickup": return "Aliran minyak (relatif): " + pct(st.oil);
        case "aciSesondol": return Math.round(st.rpm / 2).toLocaleString("ms-MY") + " rpm (separuh aci engkol)";
        case "termostat": return `Suhu ${Math.round(st.temp)} °C · ${st.tOpen > 0.05 ? "terbuka " + pct(st.tOpen) : "tertutup"}`;
        case "radiator": case "hos": return c.ev ? "Aliran penyejuk: " + pct(st.cPump) : `Aliran ke radiator: ${pct(st.cRad)}`;
        case "pamAir": case "jaket": return c.ev || c.cool === "udara" ? "" : `Suhu penyejuk ${Math.round(st.temp)} °C`;
        case "bateri": return `Cas: ${Math.round(st.soc)}% (demonstrasi)`;
        case "motor": case "rotor": case "stator": return `${rpm} rpm · medan berputar ${(st.rpm / 60 * 4).toFixed(0)} Hz`;
        case "inverter": case "kabel": case "fasa": return st.mode === "regen" ? "Arah arus: motor → bateri (regenerasi)" : st.mode === "charge" ? "Tidak aktif ketika mengecas" : "Kuasa (relatif): " + pct(Math.abs(st.dc));
        case "obc": case "port": return st.mode === "charge" ? "Sedang mengecas" : "Tidak mengecas";
        default: return "";
      }
    }
    load(v) {
      const prevSound = this.sound;
      if (this.snd) { this.snd.stop(); this.snd = null; this.sound = false; }
      this.chal = null;
      this.v = v; this.vid = v.id; this.cfg = configFor(v);
      const c = this.cfg, svg = this.svg;
      svg.innerHTML = ""; svg.setAttribute("class", ""); this.hide();
      this.R = newReg(infoFor(v, c));
      svg.setAttribute("viewBox", "0 -90 1240 900");
      (c.ev ? buildEV : buildICE)(svg, v, c, this.R);
      this.systems = systemsFor(v, c);
      svg.querySelectorAll(".xlbl").forEach(t => t.parentNode.appendChild(t));
      const st = this.st;
      st.red = v.bunyi.redline; st.idle = c.idle;
      st.run = true; st.rpm = c.idle; st.theta = 0; st.boost = 0; st.mode = "drive"; st.soc = 72; st.thr = 0; st.temp = 32;
      this.sel = null; this.focus = null;
      this.applyLayers(); this.tickState(0.016); this.R.update(st);
      this.o.onLoad && this.o.onLoad(v, c, this.R, this.systems);
      if (prevSound && !c.ev) this.setSound(true); else this.o.onSoundChange && this.o.onSoundChange(false);
    }
    applyLayers() { const cl = this.svg.classList; ["fuel", "air", "exh", "oil", "cool", "lbl"].forEach(k => cl.toggle("no-" + k, !this.layers[k])); }
    setLayer(k, on) { this.layers[k] = on; this.applyLayers(); }
    setFocus(sys) {
      this.focus = sys || null;
      const S = sys && this.systems[sys];
      this.svg.classList.toggle("focus", !!S);
      this.svg.querySelectorAll(".part").forEach(p => p.classList.toggle("on", !!S && S.parts.includes(p.dataset.id)));
      this.svg.querySelectorAll(".pipe").forEach(p => p.classList.toggle("on", !!S && S.flows.includes(p.dataset.k)));
      return S;
    }
    setThrottle(x) { this.st.thr = clamp(x); if (this.snd) this.snd.setThrottle(this.st.thr); }
    setRun(on) {
      this.st.run = on;
      if (!on && this.snd) { this.snd.stop(); this.snd = null; this.sound = false; this.o.onSoundChange && this.o.onSoundChange(false); }
    }
    setMode(m) { this.st.mode = m; }
    setTimeScale(ts) { this.st.ts = ts; this.st.flowScale = 0.45 + 0.55 * clamp((ts - 0.02) / 0.1); }
    async setSound(on) {
      if (on) {
        if (!window.EngineSound) return;
        if (!this.st.run) { this.setRun(true); this.o.onRunChange && this.o.onRunChange(true); }
        const s = new EngineSound(engineProfile(this.v)); this.snd = s; this.sound = true;
        await s.start(); s.rpm = this.st.rpm; s.setThrottle(this.st.thr);
        window.Deruman && Deruman.heardSound && Deruman.heardSound(this.v.id);
      } else { if (this.snd) this.snd.stop(); this.snd = null; this.sound = false; }
      this.o.onSoundChange && this.o.onSoundChange(this.sound);
    }

    /* ---------- leraian & cantuman ---------- */
    exploded() { const X = this.R && this.R.xg; if (!X) return false; for (const k in X) if (X[k].e > 0.001 || X[k].target > 0) return true; return false; }
    explode(on) {
      const ids = this.R.xorder;
      const order = on ? this.R.assembly.slice().reverse() : this.R.assembly.slice();
      ids.forEach(id => { const g = this.R.xg[id]; const i = order.indexOf(id); g.target = on ? 1 : 0; g.delay = (i < 0 ? 0 : i) * 0.06; g.g.classList.remove("placed"); });
      this.svg.classList.toggle("exploded", on);
      this.hide();
    }
    startChallenge() {
      this.explode(true);
      this.chal = { queue: this.R.assembly.filter(id => this.R.xg[id]), done: 0, wrong: 0, t0: performance.now() };
      this.svg.classList.add("challenge");
      this.o.onChallenge && this.o.onChallenge(this.chalState());
    }
    chalState() { const c = this.chal; if (!c) return null; const next = c.queue[0]; return { next, name: next ? this.R.xg[next].name : null, done: c.done, total: c.done + c.queue.length, wrong: c.wrong, secs: (performance.now() - c.t0) / 1000 }; }
    tryAssemble(gid) {
      const c = this.chal; if (!c || !gid || !this.R.xg[gid]) return;
      if (this.R.xg[gid].target === 0) return;
      if (gid === c.queue[0]) {
        c.queue.shift(); c.done++;
        const g = this.R.xg[gid]; g.target = 0; g.delay = 0; g.g.classList.add("placed");
        const st = this.chalState();
        if (!c.queue.length) { this.chal = null; this.svg.classList.remove("challenge", "exploded"); this.o.onChallenge && this.o.onChallenge(Object.assign(st, { finished: true })); }
        else this.o.onChallenge && this.o.onChallenge(Object.assign(st, { ok: this.R.xg[gid].name }));
      } else {
        c.wrong++;
        const g = this.R.xg[gid].g; g.classList.remove("nope"); void g.getBBox(); g.classList.add("nope");
        this.o.onChallenge && this.o.onChallenge(Object.assign(this.chalState(), { miss: this.R.xg[gid].name }));
      }
    }
    endChallenge() { if (!this.chal) return; this.chal = null; this.svg.classList.remove("challenge"); this.explode(false); }

    /* model fizik ringkas */
    tickState(dt) {
      const st = this.st, c = this.cfg;
      const thr = st.thr;
      if (c.ev) {
        if (st.mode === "drive") { const target = thr * st.red * 0.9; st.rpm += (target - st.rpm) * Math.min(1, (target > st.rpm ? 1.4 : 0.5) * dt); }
        else if (st.mode === "regen") st.rpm *= Math.exp(-dt * (0.12 + 0.9 * thr));
        else st.rpm *= Math.exp(-dt * 3);
        if (st.rpm < 5 && st.mode !== "drive") st.rpm = 0;
        const rn = st.rpm / st.red;
        const pw = st.mode === "drive" ? thr * (0.15 + 0.85 * rn) + (rn > 0.02 ? 0.05 : 0) : st.mode === "regen" ? -rn * thr * 1.1 : 0;
        st.dc = Math.abs(pw) > 0.01 ? clamp(Math.abs(pw) * 1.2 + 0.05) * Math.sign(pw) : 0;
        st.ac = clamp(Math.abs(pw) * 1.4 + (rn > 0.02 ? 0.1 : 0));
        st.chg = st.mode === "charge" && st.soc < 100 ? 0.9 : 0;
        st.soc = clamp(st.soc / 100 + (pw > 0 ? -pw * 0.004 : -pw * 0.003) * dt * 6 + (st.mode === "charge" ? 0.012 * dt : 0)) * 100;
        st.cPump = clamp(0.3 + Math.abs(st.dc) * 0.6 + st.chg * 0.4);
        st.air = st.fuel = st.exh = st.oil = 0;
        return;
      }
      const run = st.run, idle = st.idle, red = st.red;
      st.load = run ? thr : 0;
      const target = run ? idle + thr * (red - idle) : 0;
      if (this.snd && typeof this.snd.rpm === "number" && run) st.rpm = this.snd.rpm;
      else {
        const rate = thr > 0.05 && st.rpm < target ? (c.diesel ? 2.2 : c.moto ? 5 : 3.2) : run ? 1.6 : 2.4;
        if (run && st.rpm < idle * 0.9) st.rpm += (idle - st.rpm) * Math.min(1, 3 * dt) + 120 * dt;
        else st.rpm += (target - st.rpm) * Math.min(1, rate * dt);
        if (!run && st.rpm < 30) st.rpm = 0;
      }
      const rn = clamp(st.rpm / red);
      st.open = c.diesel ? 1 : 0.08 + 0.92 * thr;
      st.cut = run && !c.diesel && thr < 0.03 && st.rpm > idle * 1.35;
      const airBase = c.diesel ? rn * (0.78 + 0.22 * thr) : rn * (0.18 + 0.82 * st.open);
      st.air = st.rpm > 20 ? clamp(0.14 + 0.86 * clamp(airBase * 1.15)) : 0;
      st.fuel = !run || st.cut || st.rpm < 20 ? 0 : c.diesel ? clamp(0.1 + 0.9 * clamp(rn * (0.15 + 0.85 * thr) * 1.3)) : st.air;
      st.exh = st.air;
      st.oil = st.rpm > 20 ? clamp(0.25 + 0.75 * rn) : 0;
      const bt = c.turbo && run && thr > 0.12 ? clamp((st.rpm - 1400) / (red * 0.55 - 1400)) * (0.3 + 0.7 * thr) : 0;
      st.boost += (bt - st.boost) * (1 - Math.exp(-dt * (bt > st.boost ? 1.6 : 3)));
      st.spinRate = c.turbo && run ? 0.15 + 0.85 * st.boost : 0;
      /* suhu & termostat (dipercepat untuk demonstrasi) */
      const heat = run && st.rpm > 20 ? 1.8 + 4 * st.load + 1.5 * rn : 0;
      st.tOpen = c.cool === "udara" ? 0 : clamp((st.temp - 82) / 8);
      const cooling = c.cool === "udara" ? (st.temp - 30) * 0.05 * (0.4 + rn) : st.tOpen * (st.temp - 30) * 0.12 + (run ? 0 : (st.temp - 30) * 0.01);
      st.temp = Math.max(30, Math.min(105, st.temp + (heat - cooling) * dt));
      st.cPump = c.cool === "udara" ? 0 : st.rpm > 20 ? clamp(0.3 + 0.7 * rn) : 0;
      st.cRad = st.cPump * st.tOpen; st.cByp = st.cPump * (1 - st.tOpen);
    }
    tick(t) {
      this.raf = requestAnimationFrame(tt => this.tick(tt));
      if (!this.R || !this.visible) { this._last = t; return; }
      const dt = Math.min(0.05, (t - this._last) / 1000 || 0.016); this._last = t;
      const st = this.st, c = this.cfg, R = this.R;
      this.tickState(dt);
      let anyX = false;
      for (const id in R.xg) {
        const g = R.xg[id];
        if (g.delay > 0) g.delay -= dt;
        else if (g.e !== g.target) { const s = dt / 0.7; g.e = g.target > g.e ? Math.min(g.target, g.e + s) : Math.max(g.target, g.e - s); }
        const k = ease(g.e);
        if (k > 0.0005) g.g.setAttribute("transform", `translate(${(g.dx * k).toFixed(1)} ${(g.dy * k).toFixed(1)})`); else g.g.removeAttribute("transform");
        if (g.e > 0.001 || g.target > 0) anyX = true;
      }
      this.svg.classList.toggle("xing", anyX);
      if (!anyX) {
        const dps = Math.min(st.rpm * 6 * st.ts, c.ev ? 1500 : 1080);
        st.crank = (st.crank + dps * dt) % 3600;
        st.wheel = (st.wheel + (c.ev ? dps * 0.12 : dps * 0.1 * clamp(st.thr * 1.5 + (st.rpm > st.idle * 1.2 ? 0.4 : 0))) * dt) % 360;
        if (!c.ev) st.theta = (st.theta + dps * dt) % 720; else st.eAng = (st.eAng + dps * 4 * dt) % 360;
        if (c.turbo) st.spin = (st.spin + st.spinRate * 1200 * (0.3 + st.ts * 6) * dt) % 360;
        R.update(st);
        for (const F of R.flows) {
          const val = F.fn ? F.fn(st) : 0, a = Math.abs(val);
          if (a < 0.01) { F.f.style.opacity = 0; continue; }
          F.acc += val * F.k * st.flowScale * dt;
          F.f.setAttribute("stroke-dashoffset", (-F.acc % (F.gap + 0.1)).toFixed(2));
          F.f.style.opacity = Math.min(1, 0.4 + a * 0.9).toFixed(2);
        }
      }
      this._ro += dt;
      if (this._ro > 0.1) {
        this._ro = 0;
        this.o.onFrame && this.o.onFrame(st, R, c, anyX);
        if (this.hover) this.renderTip();
        if (this.sel && this.o.onSelectLive) this.o.onSelectLive(this.liveText(this.sel));
      }
    }
  }

  window.EngineLab = { Lab, configFor, FIRING_TXT, STROKE_NAMES };
})();
