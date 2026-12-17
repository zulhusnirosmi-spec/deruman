/* =========================================================
   Deruman — adegan 3D Bab 1: Enjin
   silinder (petrol/diesel + lapisan penyejukan/pelinciran),
   baris (3 atau 4 silinder), turbo, hibrid.
   Sudut kitar theta: 0–720° (0 = TMA awal lejang sedutan).
   ========================================================= */
(function () {
  "use strict";
  const A = window.ADEGAN3D, T = window.THREE;
  const D2R = Math.PI / 180;
  const mod = (a, n) => ((a % n) + n) % n;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* Profil sesondol & bukaan dengan pengikut rata (angkat ikut bentuk yang dilukis) */
  function bentukSesondol(rb, h, w) {
    const r = p => Math.abs(p) < w ? rb + h * Math.pow(Math.cos(Math.PI * p / (2 * w)), 2) : rb;
    const pts = []; for (let p = -180; p < 180; p += 4) pts.push([r(p) * Math.sin(p * D2R), -r(p) * Math.cos(p * D2R)]);
    const jadual = []; for (let a = -180; a <= 180; a++) { let m = 0; for (let p = -w; p <= w; p += 0.5) m = Math.max(m, r(p) * Math.cos((p - a) * D2R)); jadual.push(Math.max(0, m - rb)); }
    return { pts, angkat: a => jadual[Math.round(mod(a + 180, 360))] || 0 };
  }

  /* Warna gas ikut fasa kitar */
  const C = {
    campuran: new T.Color(0x8FDDEA), udara: new T.Color(0xCDEFF5), mampat: new T.Color(0x5CCBE0),
    nyala: new T.Color(0xFFB020), panas: new T.Color(0xFF9100), ekzos: new T.Color(0xDF301C), kelabu: new T.Color(0xB9A9A6)
  };
  function warnaGas(th, diesel, out) {
    if (th < 180) return out.copy(diesel ? C.udara : C.campuran);
    if (th < 345) return out.copy(diesel ? C.udara : C.campuran).lerp(C.mampat, (th - 180) / 165);
    if (th < 420) return out.copy(C.nyala).lerp(C.panas, Math.max(0, (th - 360) / 60));
    if (th < 540) return out.copy(C.panas).lerp(C.ekzos, (th - 420) / 120);
    return out.copy(C.ekzos).lerp(C.kelabu, (th - 540) / 180);
  }
  function lejang(th) {
    if (th < 180) return ["Lejang 1 · Sedutan", "masuk"];
    if (th < 360) return ["Lejang 2 · Mampatan", "mampat"];
    if (th < 540) return ["Lejang 3 · Kuasa", "letup"];
    return ["Lejang 4 · Ekzos", "keluar"];
  }

  /* ================= SILINDER TUNGGAL (keratan) ================= */
  A.silinder = function (B, cfg) {
    const { W } = B, diesel = cfg.enjin === "diesel", lapis = cfg.lapis || "";
    const luar = !lapis; // paip udara/ekzos penuh hanya untuk pelajaran asas
    const RC = 0.22, L = 0.78, PT = 0.18, RB = 0.36;
    const BUMBUNG = diesel ? 1.205 : 1.23, KEPALA = 1.55;
    const topOmboh = a => RC * Math.cos(a * D2R) + Math.sqrt(L * L - Math.pow(RC * Math.sin(a * D2R), 2)) + PT;

    // ---- Blok, kotak engkol, sump, kepala ----
    const blok = B.kumpulan();
    B.blokKerat(1.3, 1.3, BUMBUNG - 0.42, [{ x: 0, r: RB }], 0xE3E7EF, blok, { y: 0.42 });
    B.blokKerat(1.45, 1.3, 0.87, [{ x: 0, r: 0.56 }], 0xD9DEE8, blok, { y: -0.45 });
    const sump = B.bhg("sump");
    B.blokKerat(1.35, 1.2, 0.32, [], 0xC4CAD6, sump, { y: -0.77 });
    B.kotak(1.27, 0.15, 0.55, W.minyak, sump, { y: -0.67, z: -0.29, kasar: 0.2, logam: 0.1, legap: 0.92 });
    const kepala = B.kumpulan();
    B.blokKerat(1.3, 1.3, KEPALA - BUMBUNG, [], 0xD5DBE6, kepala, { y: BUMBUNG });
    B.kotak(1.1, 0.06, 0.7, 0xC2C9D6, kepala, { y: KEPALA + 0.03, z: -0.3 });

    // ---- Penyejukan: jaket pada muka keratan ----
    if (lapis === "penyejukan") {
      const jk = B.bhg("jaket");
      [-1, 1].forEach(s => {
        B.kotak(0.09, 0.62, 0.01, W.penyejuk, jk, { x: s * (RB + 0.13), y: 0.83, z: 0.006, legap: 0.95 });
        B.kotak(0.09, 0.16, 0.01, W.penyejuk, jk, { x: s * 0.5, y: 1.44, z: 0.006, legap: 0.95 });
      });
    }

    // ---- Aci engkol ----
    const engkol = B.bhg("aciEngkol");
    const putar = B.kumpulan(engkol);
    B.sil(0.09, 1.6, W.logam2, putar, { rx: Math.PI / 2, z: -0.15, logam: 0.6, kasar: 0.3 });
    [-0.13, 0.13].forEach(z => {
      const pts = [];
      for (let i = 0; i <= 20; i++) { const a = Math.PI + (i / 20 - 0.5) * 2.1; pts.push([0.36 * Math.sin(a), 0.36 * Math.cos(a)]); }
      pts.push([-0.09, RC + 0.06], [0.09, RC + 0.06]);
      B.ekstrud(pts, 0.06, 0xA9B1C2, putar, { z, logam: 0.55, kasar: 0.35 });
    });
    B.sil(0.075, 0.24, W.logam, putar, { rx: Math.PI / 2, y: RC, logam: 0.6, kasar: 0.3 });

    // ---- Rod ----
    const rod = B.bhg("rod");
    B.kotak(0.07, L - 0.16, 0.06, 0xB8C0CF, rod, { y: L / 2, logam: 0.5 });
    B.sil(0.11, 0.08, 0xB8C0CF, rod, { rx: Math.PI / 2, logam: 0.5 });
    B.sil(0.055, 0.07, 0xB8C0CF, rod, { rx: Math.PI / 2, y: L, logam: 0.5 });

    // ---- Omboh ----
    const omboh = B.bhg("omboh");
    B.sil(RB - 0.012, 0.3, 0xE9ECF2, omboh, { y: -0.15, logam: 0.55, kasar: 0.3 });
    [-0.035, -0.07, -0.105].forEach(y => B.torus(RB - 0.012, 0.007, 0x4B5266, omboh, { rx: Math.PI / 2, y }));
    if (diesel) B.sil(0.17, 0.012, 0xBFC6D3, omboh, { y: 0.001 });
    B.sil(0.045, 0.5, 0x8F98AB, omboh, { rx: Math.PI / 2, y: -PT });
    B.sauhKe("omboh", 0.2, -0.05, 0.1);

    // ---- Gas di atas omboh ----
    const gasM = B.sil(RB - 0.015, 1, 0xffffff, B.akar, { legap: 0.62, tiadaFokus: true, kasar: 0.9, logam: 0, seg: 40 });
    gasM.material.emissive = new T.Color(0x000000);

    // ---- Injap, spring, tapet, sesondol ----
    const PROF = bentukSesondol(0.075, 0.068, 30), CAMY = 0.72, TILT = 12 * D2R;
    function injap(id, x, kiri, warnaKepala) {
      const g = B.bhg(id, B.akar, { x, y: BUMBUNG, rz: kiri ? TILT : -TILT });
      const gerak = B.kumpulan(g);
      B.sil(0.13, 0.04, 0x9AA3B5, gerak, { r2: 0.025, y: 0.02 }).material.color.set(warnaKepala);
      B.sil(0.014, CAMY - 0.15, 0xA8B0C0, gerak, { y: (CAMY - 0.15) / 2 + 0.02 });
      const tapet = B.sil(0.07, 0.06, 0x8D96A9, gerak, { y: CAMY - 0.075 - 0.03 });
      const spr = B.spring(0.06, 6, 0.008, 0x56607A, g, { y: KEPALA - BUMBUNG + 0.02 });
      return { g, gerak, tapet, spr };
    }
    const iM = injap("injapMasuk", -0.17, true, 0x2EA9C2), iE = injap("injapEkzos", 0.17, false, 0xC9573C);
    const sesondol = B.bhg("aciSesondol");
    function cam(x) {
      const p = new T.Vector3(x, BUMBUNG, 0), dir = new T.Vector3(x < 0 ? -Math.sin(TILT) : Math.sin(TILT), Math.cos(TILT), 0);
      p.addScaledVector(dir, CAMY);
      const g = B.kumpulan(sesondol, { x: p.x, y: p.y, rz: x < 0 ? TILT : -TILT });
      const lobus = B.ekstrud(PROF.pts, 0.14, 0x7C869C, g, { logam: 0.55, kasar: 0.3 });
      B.sil(0.03, 1.5, 0x9AA3B5, g, { rx: Math.PI / 2, z: -0.1 });
      const gigi = B.gear(24, 0.2, 0.05, 0xFFC83D, g, { z: -0.74, lubang: 0.03 });
      return { g, lobus, gigi, pusat: p };
    }
    const camM = cam(-0.17), camE = cam(0.17);
    // ---- VVT: pemfasa pada sesondol masuk ----
    let fasa = null;
    if (cfg.vvt !== undefined) {
      const pf = B.bhg("pemfasa", B.akar, { x: camM.pusat.x, y: camM.pusat.y, rz: TILT });
      const rumah = B.kumpulan(pf, { z: -0.84 });
      B.sil(0.235, 0.09, 0xFFC83D, rumah, { rx: Math.PI / 2, legap: 0.4 });
      for (let i = 0; i < 4; i++) B.kotak(0.07, 0.06, 0.09, 0xE9A21A, rumah, { rz: i * Math.PI / 2 + Math.PI / 4 }).geometry.translate(0.17, 0, 0);
      const rotor = B.kumpulan(pf, { z: -0.84 });
      B.sil(0.09, 0.1, 0x596178, rotor, { rx: Math.PI / 2 });
      const minyak = [];
      for (let i = 0; i < 4; i++) {
        B.kotak(0.12, 0.035, 0.085, W.biru, rotor, { rz: i * Math.PI / 2 }).geometry.translate(0.14, 0, 0);
        const m = B.kotak(0.1, 0.05, 0.08, W.minyak, rotor, { rz: i * Math.PI / 2 - 0.3, legap: 0.85 }); m.geometry.translate(0.15, 0, 0); minyak.push(m);
      }
      const ocv = B.bhg("injapOCV", B.akar, { x: -0.55, y: KEPALA + 0.16, z: -0.35 });
      B.sil(0.045, 0.22, 0x2C3040, ocv, { rz: Math.PI / 2 }); B.kotak(0.06, 0.08, 0.06, W.biru, ocv, { x: -0.13 });
      const talian = B.kumpulan(); B.paip([[-0.5, KEPALA + 0.16, -0.35], [-0.45, KEPALA + 0.35, -0.6], [camM.pusat.x, camM.pusat.y, -0.8]], 0.016, W.minyak, talian, { legap: 0.8 });
      const ecu = B.bhg("ecu", B.akar, { x: -1.15, y: KEPALA + 0.55, z: -0.35 });
      B.kotak(0.4, 0.09, 0.3, 0x1D2142, ecu, {}); B.kotak(0.1, 0.06, 0.12, W.biru, ecu, { x: 0.15, y: 0.07 });
      B.paip([[-0.95, KEPALA + 0.55, -0.35], [-0.75, KEPALA + 0.45, -0.35], [-0.68, KEPALA + 0.18, -0.35]], 0.008, W.biru, talian, {});
      fasa = { rumah, rotor, minyak, adv: cfg.vvt };
    }
    B.sauhKe("aciSesondol", camM.pusat.x, camM.pusat.y + 0.12, 0);

    // ---- Tali sawat masa ----
    const tali = B.bhg("taliSawat");
    const gigiEngkol = B.gear(12, 0.1, 0.05, 0xFFC83D, putar, { z: -0.74, lubang: 0.03 });
    (function () {
      const bulat = [[0, 0, 0.12], [camM.pusat.x, camM.pusat.y, 0.22], [camE.pusat.x, camE.pusat.y, 0.22]], titik = [];
      bulat.forEach(([cx, cy, r]) => { for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; titik.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } });
      titik.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const silang = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
      const bawah = [], atas = [];
      titik.forEach(p => { while (bawah.length >= 2 && silang(bawah[bawah.length - 2], bawah[bawah.length - 1], p) <= 0) bawah.pop(); bawah.push(p); });
      [...titik].reverse().forEach(p => { while (atas.length >= 2 && silang(atas[atas.length - 2], atas[atas.length - 1], p) <= 0) atas.pop(); atas.push(p); });
      const hull = bawah.slice(0, -1).concat(atas.slice(0, -1));
      const lk = new T.CatmullRomCurve3(hull.map(([x, y]) => new T.Vector3(x, y, -0.74)), true, "centripetal");
      B.paip(lk, 0.012, 0x2C3040, tali, { tertutup: true, seg: 240, segR: 6 });
      tali.userData.lengkung = lk; tali.userData.panjang = lk.getLength();
    })();
    const giginTali = B.zarah(tali.userData.lengkung, 60, 0xFFF1D1, tali, { saiz: 0.012 });
    giginTali.mesh.userData.tiadaFokus = false;
    B.sauhKe("taliSawat", camE.pusat.x + 0.22, camE.pusat.y - 0.25, -0.74);

    // ---- Port masuk & ekzos ----
    const xUjung = luar ? 1.25 : 0.68;
    const lkMasuk = B.lengkung([[-xUjung - (luar ? 0.55 : 0), 1.42, 0], [-xUjung, 1.42, 0], [-0.55, 1.4, 0], [-0.28, 1.32, 0], [-0.17, 1.25, 0]]);
    const lkEkzos = B.lengkung([[0.17, 1.25, 0], [0.28, 1.32, 0], [0.55, 1.4, 0], [xUjung, 1.42, 0], [xUjung + (luar ? 0.25 : 0), 1.42, 0]]);
    const portM = B.kumpulan(), portE = B.kumpulan();
    B.paip(lkMasuk, 0.085, 0x9FE3EE, portM, { legap: 0.45, tiadaFokus: false });
    B.paip(lkEkzos, 0.085, 0xF4B3A6, portE, { legap: 0.45 });
    if (luar) {
      const penapis = B.bhg("penapisUdara");
      B.kotak(0.42, 0.42, 0.5, 0x3A4157, penapis, { x: -1.98, y: 1.42 });
      for (let i = 0; i < 7; i++) B.kotak(0.012, 0.3, 0.44, 0xFFF1D1, penapis, { x: -2.11 + i * 0.045, y: 1.42, z: 0.0 });
      if (!diesel) {
        const pend = B.bhg("pendikit", B.akar, { x: -1.32, y: 1.42 });
        B.sil(0.11, 0.14, 0x6C7489, pend, { rz: Math.PI / 2, buka: true });
        B.torus(0.11, 0.015, 0x4D556B, pend, { ry: Math.PI / 2, x: -0.07 }); B.torus(0.11, 0.015, 0x4D556B, pend, { ry: Math.PI / 2, x: 0.07 });
        pend.userData.plat = B.sil(0.1, 0.012, 0xFF9100, pend, { rz: Math.PI / 2 });
      }
      const ekz = B.kumpulan();
      B.paip([[1.5, 1.42, 0], [1.75, 1.38, 0], [1.9, 1.1, 0], [1.92, 0.4, 0]], 0.08, 0xB8A49E, ekz, { legap: 0.6 });
    }

    // ---- Palam pencucuh / penyuntik diesel ----
    let percikan = null, semburan = null;
    if (!diesel) {
      const palam = B.bhg("palam", B.akar, { x: 0, y: BUMBUNG });
      B.sil(0.03, 0.08, 0x9AA3B5, palam, { y: 0.04 });
      B.sil(0.05, 0.08, 0x6E778C, palam, { y: 0.26, seg: 6 });
      B.sil(0.035, 0.32, 0xFFFFFF, palam, { y: 0.46, kasar: 0.25 });
      B.sil(0.012, 0.06, 0x6E778C, palam, { y: 0.65 });
      percikan = B.bola(0.045, 0xFFF4A3, palam, { y: -0.01, sinar: 0xFFD24A, kuatSinar: 2.2, tiadaFokus: true });
      const pny = B.bhg("penyuntik", B.akar, { x: -0.5, y: 1.55, rz: 1.0 });
      B.sil(0.03, 0.22, 0x3A4157, pny, { y: 0.09 }); B.sil(0.012, 0.06, 0x9AA3B5, pny, { y: -0.04 });
      semburan = B.mesh(new T.ConeGeometry(0.06, 0.18, 16, 1, true), 0xFFC83D, pny, { y: -0.16, rx: Math.PI, legap: 0.55, tiadaFokus: true, duaMuka: true });
      B.sauhKe("penyuntik", 0, 0.2, 0);
    } else {
      const pny = B.bhg("penyuntik", B.akar, { x: 0, y: BUMBUNG });
      B.sil(0.03, 0.08, 0x9AA3B5, pny, { y: 0.03 }); B.sil(0.045, 0.62, 0x3A4157, pny, { y: 0.36 }); B.sil(0.05, 0.08, 0xFF9100, pny, { y: 0.66 });
      semburan = B.kumpulan(pny);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; B.mesh(new T.ConeGeometry(0.02, 0.2, 8, 1, true), 0xFFB020, semburan, { x: 0.1 * Math.cos(a), z: 0.1 * Math.sin(a), y: -0.07, rz: Math.cos(a) * 1.25, rx: -Math.sin(a) * 1.25, legap: 0.7, tiadaFokus: true }); }
      const rel = B.bhg("rel");
      B.sil(0.05, 1.3, 0x6E778C, rel, { rx: Math.PI / 2, x: 0, y: BUMBUNG + 0.92, logam: 0.6 });
      B.paip([[0, BUMBUNG + 0.87, 0], [0, BUMBUNG + 0.72, 0]], 0.012, 0x6E778C, rel);
      const pijar = B.bhg("palamPijar", B.akar, { x: -0.3, y: BUMBUNG + 0.02, rz: 0.75 });
      B.sil(0.016, 0.42, 0xC98048, pijar, { y: 0.21 }); B.sil(0.03, 0.1, 0x6E778C, pijar, { y: 0.38 });
      pijar.userData.hujung = B.bola(0.022, 0xFF9100, pijar, { y: 0.0, sinar: 0xFF6A00, kuatSinar: 0.0, tiadaFokus: true });
    }

    // ---- Zarah aliran ----
    const zM = B.zarah(lkMasuk, 26, diesel ? 0xBFEFF7 : 0x2EB8CF, B.akar, { saiz: 0.028 });
    const zE = B.zarah(lkEkzos, 26, 0xDF301C, B.akar, { saiz: 0.03 });

    // ---- Lapisan penyejukan ----
    let lap = {};
    if (lapis === "penyejukan") {
      const pam = B.bhg("pamAir", B.akar, { x: 0.95, y: 0.55, z: 0.25 });
      B.sil(0.15, 0.12, 0x6E778C, pam, { rx: Math.PI / 2 }); lap.bilah = B.gear(8, 0.1, 0.04, W.biru, pam, { z: 0.08, lubang: 0.02 });
      const term = B.bhg("termostat", B.akar, { x: 0.78, y: 1.62, z: 0.15 });
      B.sil(0.1, 0.16, 0x6E778C, term, {}); lap.injapT = B.sil(0.07, 0.02, W.kuning, term, { y: 0.04 });
      const rad = B.bhg("radiator", B.akar, { x: 1.75, y: 0.85 });
      B.kotak(0.14, 1.3, 1.1, 0x5E6B85, rad, {});
      for (let i = 0; i < 16; i++) B.kotak(0.16, 0.012, 1.08, 0xD9DEE8, rad, { y: -0.6 + i * 0.08 });
      B.kotak(0.2, 0.12, 1.12, 0x4D556B, rad, { y: 0.7 }); B.kotak(0.2, 0.12, 1.12, 0x4D556B, rad, { y: -0.7 });
      const kipas = B.bhg("kipas", B.akar, { x: 2.0, y: 0.85 });
      lap.kipasP = B.kumpulan(kipas, { ry: Math.PI / 2 });
      for (let i = 0; i < 5; i++) B.kotak(0.12, 0.42, 0.02, 0x3A4157, lap.kipasP, { rz: i / 5 * Math.PI * 2 }).geometry.translate(0, 0.24, 0);
      B.sil(0.07, 0.08, 0x3A4157, lap.kipasP, { rx: Math.PI / 2 });
      const hos = B.bhg("hos");
      const hosA = B.lengkung([[0.78, 1.72, 0.15], [1.1, 1.75, 0.15], [1.6, 1.5, 0.1], [1.68, 1.42, 0]]);
      const hosB = B.lengkung([[1.68, 0.25, 0], [1.4, 0.2, 0.2], [1.05, 0.4, 0.3], [0.95, 0.55, 0.32]]);
      B.paip(hosA, 0.045, 0x2C3040, hos); B.paip(hosB, 0.045, 0x2C3040, hos);
      const enjinL = B.lengkung([[0.95, 0.55, 0.25], [0.53, 0.6, 0.02], [0.53, 1.1, 0.02], [0.53, 1.45, 0.02], [0.75, 1.6, 0.15]]);
      const kiriL = B.lengkung([[-0.49, 0.6, 0.03], [-0.49, 1.2, 0.03], [-0.49, 1.45, 0.03]]);
      const pintas = B.lengkung([[0.78, 1.6, 0.25], [0.9, 1.2, 0.35], [0.95, 0.65, 0.3]]);
      const radL = B.lengkung([[1.68, 1.42, 0.06], [1.68, 0.8, 0.06], [1.68, 0.25, 0.06]]);
      lap.z = [B.zarah(enjinL, 16, 0xFF7A3D, B.akar), B.zarah(kiriL, 8, 0xFF7A3D, B.akar), B.zarah(hosA, 10, 0xFF5A30, B.akar), B.zarah(radL, 12, 0x2EC4DB, B.akar), B.zarah(hosB, 10, 0x2EC4DB, B.akar), B.zarah(pintas, 8, 0xFF9A5A, B.akar)];
    }
    // ---- Lapisan pelinciran ----
    if (lapis === "pelinciran") {
      const pick = B.bhg("pickup");
      const lkPick = B.lengkung([[-0.25, -0.68, 0.15], [-0.3, -0.5, 0.15], [-0.45, -0.32, 0.15], [-0.6, -0.3, 0.15]]);
      B.paip(lkPick, 0.03, 0x6E778C, pick); B.sil(0.08, 0.04, 0x9AA3B5, pick, { x: -0.25, y: -0.7, z: 0.15 });
      const pam = B.bhg("pamMinyak", B.akar, { x: -0.7, y: -0.28, z: 0.15 });
      B.sil(0.12, 0.1, 0x6E778C, pam, { rx: Math.PI / 2 }); lap.gearPam = B.gear(10, 0.08, 0.04, W.minyak, pam, { z: 0.07, lubang: 0.015 });
      const pen = B.bhg("penapisMinyak", B.akar, { x: -0.98, y: 0.1, z: 0.2 });
      B.sil(0.12, 0.3, W.biruTua, pen, {}); B.sil(0.125, 0.04, 0x3A4157, pen, { y: 0.17 });
      const gal = B.bhg("galeri");
      const lkA = B.lengkung([[-0.7, -0.28, 0.15], [-0.95, -0.1, 0.2], [-0.98, 0.05, 0.2]]);
      const lkB = B.lengkung([[-0.98, 0.25, 0.2], [-0.8, 0.4, 0.05], [-0.62, 0.9, 0.02], [-0.62, 1.6, 0.02], [-0.45, 1.9, 0.02], [camM.pusat.x, camM.pusat.y, 0.3]]);
      const lkC = B.lengkung([[-0.8, 0.4, 0.05], [-0.4, 0.05, 0.3], [0, 0, 0.3]]);
      [lkA, lkB, lkC].forEach(l => B.paip(l, 0.022, 0xE9A21A, gal, { legap: 0.55 }));
      const titis = B.lengkung([[0.15, -0.1, 0.1], [0.12, -0.4, 0.1], [0.1, -0.62, 0.1]]);
      lap.z = [B.zarah(lkPick, 8, 0xC77E00, B.akar), B.zarah(lkA, 6, 0xC77E00, B.akar), B.zarah(lkB, 18, 0xC77E00, B.akar), B.zarah(lkC, 8, 0xC77E00, B.akar), B.zarah(titis, 5, 0xC77E00, B.akar, { saiz: 0.02 })];
    }

    const tmpC = new T.Color();
    let tAliran = 0, tTali = 0, tLap = 0, tKipas = 0;
    return {
      kitar: 720, kamera: { th: 0.42, ph: 1.2, jarak: luar ? 0.98 : 1.02 },
      lukis(theta, dt, k) {
        const th = mod(theta, 720), a = mod(th, 360);
        putar.rotation.z = -a * D2R;
        const top = topOmboh(a);
        omboh.position.y = top;
        const px = RC * Math.sin(a * D2R), py = RC * Math.cos(a * D2R);
        rod.position.set(px, py, 0); rod.rotation.z = Math.atan2(px, top - PT - py);
        gasM.scale.y = BUMBUNG - top; gasM.position.y = (BUMBUNG + top) / 2;
        warnaGas(th, diesel, tmpC); gasM.material.color.copy(tmpC);
        const MASA = k.masa ?? 15, cucuh = 360 - MASA, lewat = MASA < 0, awal = MASA > 32;
        if (k.masa !== undefined && th > cucuh && th < 360) tmpC.copy(C.nyala).lerp(C.panas, (th - cucuh) / Math.max(1, MASA)), gasM.material.color.copy(tmpC);
        if (lewat && th >= 360 && th < cucuh) gasM.material.color.copy(C.mampat);
        const terbakar = th > cucuh && th < cucuh + 120;
        gasM.material.emissive.copy(tmpC); gasM.material.emissiveIntensity = terbakar ? (lewat ? 0.25 : 0.55) * (1 - (th - cucuh) / 120) : 0.08;
        const ketuk = awal && th > 345 && th < 375;
        B.akar.position.x = ketuk ? (Math.random() - 0.5) * 0.025 : 0;
        if (ketuk) { gasM.material.emissive.set(0xDF301C); gasM.material.emissiveIntensity = 0.9; }
        // sesondol
        let adv = 0;
        if (fasa) { fasa.adv += ((k.vvt ?? cfg.vvt) - fasa.adv) * Math.min(1, dt * 2 || 1); adv = fasa.adv; }
        const rM = -th / 2 + 55 - adv / 2, rE = -th / 2 + 305;
        if (fasa) { fasa.rumah.rotation.z = -th / 2 * D2R; fasa.rotor.rotation.z = rM * D2R; fasa.minyak.forEach(m => m.scale.set(0.2 + adv / 40, 1, 1)); }
        camM.lobus.rotation.z = rM * D2R; camE.lobus.rotation.z = rE * D2R;
        camM.gigi.rotation.z = camE.gigi.rotation.z = -th / 2 * D2R; gigiEngkol.rotation.z = 0;
        const lM = PROF.angkat(rM), lE = PROF.angkat(rE);
        [[iM, lM], [iE, lE]].forEach(([v, l]) => {
          v.gerak.position.y = -l;
          const atas = CAMY - 0.075 - l - 0.06, bawah = KEPALA - BUMBUNG + 0.02;
          v.spr.position.y = bawah; v.spr.scale.y = Math.max(0.05, atas - bawah);
        });
        // tali sawat
        tTali = (th * D2R * 0.12) / tali.userData.panjang;
        giginTali.kemas(-tTali, true);
        // aliran
        tAliran += dt;
        zM.kemas(tAliran * 0.9, lM > 0.004 && (k.aliran !== "tiada"), Math.min(1, lM / 0.03));
        zE.kemas(tAliran * 0.9, lE > 0.004 && (k.aliran !== "tiada"), Math.min(1, lE / 0.03));
        // percikan / suntikan
        if (percikan) { const on = th > cucuh - 4 && th < cucuh + 18; percikan.visible = on; percikan.scale.setScalar(on ? 0.7 + Math.random() * 0.9 : 1); }
        if (semburan) semburan.visible = diesel ? (th > 352 && th < 392) : (th > 20 && th < 150);
        if (B.bahagian.pendikit) B.bahagian.pendikit.userData.plat.rotation.y = (k.pendikit ?? 0.9);
        if (B.bahagian.palamPijar) { const h = B.bahagian.palamPijar.userData.hujung; h.material.emissiveIntensity = k.sejuk ? 1.6 : 0.15; }
        // lapisan
        tLap += dt;
        if (lapis === "penyejukan") {
          const buka = k.panas !== false;
          lap.bilah.rotation.z = -th * D2R; lap.injapT.position.y = buka ? 0.1 : 0.04;
          tKipas += dt * (buka ? 14 : 0); lap.kipasP.rotation.x = tKipas;
          const [zEn, zKi, zA, zR, zB, zP] = lap.z;
          zEn.kemas(tLap * 0.35); zKi.kemas(tLap * 0.35);
          zA.kemas(tLap * 0.4, buka); zR.kemas(tLap * 0.3, buka); zB.kemas(tLap * 0.4, buka); zP.kemas(tLap * 0.45, !buka);
        }
        if (lapis === "pelinciran") {
          lap.gearPam.rotation.z = -th * D2R;
          lap.z.forEach((z, i) => z.kemas(tLap * (i === 4 ? 0.6 : 0.4)));
        }
        const [ls, sub] = lejang(th);
        if (fasa) return { lencana: `Injap masuk dibuka ${Math.round(10 + adv)}° sebelum TMA`, sub: `Pertindihan injap ${Math.round(20 + adv)}° · sesondol dimajukan ${Math.round(adv)}°` };
        if (k.masa !== undefined) return { lencana: MASA > 0 ? `Percikan ${MASA}° sebelum TMA` : `Percikan ${-MASA}° selepas TMA`, sub: awal ? "Terlalu awal: ketukan enjin" : lewat ? "Terlalu lewat: tolakan lemah" : `${ls}: ${sub}` };
        return { lencana: `${ls}: ${sub}`, sub: `${Math.round(th)}° daripada 720°` };
      }
    };
  };

  /* ================= SILINDER SEBARIS (3 / 4) ================= */
  A.baris = function (B, cfg) {
    const { W } = B;
    const RC = 0.17, L = 0.6, PT = 0.14, RB = 0.28, JARAK = 0.78, BUMBUNG = 0.96;
    const top = a => RC * Math.cos(a * D2R) + Math.sqrt(L * L - Math.pow(RC * Math.sin(a * D2R), 2)) + PT;
    let n = 0, sil = [], engkol, step, susunan;
    const akarB = B.kumpulan();
    const ombohG = B.bhg("omboh"), palamG = B.bhg("palam"), engkolG = B.bhg("aciEngkol"), susG = B.bhg("susunan");
    function bina(nn) {
      [ombohG, palamG, engkolG, susG, akarB].forEach(g => { while (g.children.length) { const c = g.children.pop(); c.traverse(o => { o.geometry && o.geometry.dispose(); }); } });
      n = nn; step = n === 4 ? 180 : 240; susunan = n === 4 ? [1, 3, 4, 2] : [1, 2, 3];
      const xs = Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * JARAK);
      B.blokKerat(n * JARAK + 0.3, 1.0, BUMBUNG - 0.35, xs.map(x => ({ x, r: RB })), 0xE3E7EF, akarB, { y: 0.35 });
      B.blokKerat(n * JARAK + 0.3, 1.0, 0.2, [], 0xD5DBE6, akarB, { y: BUMBUNG });
      B.blokKerat(n * JARAK + 0.45, 1.0, 0.75, [], 0xD9DEE8, akarB, { y: -0.4, kerat: false, legap: 0.25 });
      engkol = B.kumpulan(engkolG);
      B.sil(0.07, n * JARAK + 0.3, W.logam2, engkol, { rz: Math.PI / 2, logam: 0.6, kasar: 0.3 });
      sil = xs.map((x, i) => {
        const no = i + 1, k = susunan.indexOf(no), fasa = -k * step; // fasa kitar silinder ini
        const ph = mod(fasa, 360) * D2R;
        [-0.12, 0.12].forEach(dx => B.kotak(0.05, RC + 0.12, 0.2, 0xA9B1C2, engkol, { x: x + dx, y: Math.cos(ph) * (RC / 2), z: Math.sin(ph) * (RC / 2), rx: ph }));
        B.sil(0.06, 0.26, W.logam, engkol, { rz: Math.PI / 2, x, y: RC * Math.cos(ph), z: RC * Math.sin(ph) });
        const om = B.kumpulan(ombohG, { x });
        B.sil(RB - 0.01, 0.24, 0xE9ECF2, om, { y: -0.12, logam: 0.55, kasar: 0.3 });
        [-0.03, -0.06].forEach(y => B.torus(RB - 0.01, 0.006, 0x4B5266, om, { rx: Math.PI / 2, y }));
        const rod = B.kumpulan(ombohG);
        B.kotak(0.06, L - 0.12, 0.05, 0xB8C0CF, rod, { y: L / 2, logam: 0.5 });
        B.sil(0.085, 0.07, 0xB8C0CF, rod, { rz: Math.PI / 2 });
        const gas = B.sil(RB - 0.012, 1, 0xffffff, akarB, { x, legap: 0.6, tiadaFokus: true, kasar: 0.9, logam: 0 });
        const pl = B.kumpulan(palamG, { x, y: BUMBUNG });
        B.sil(0.03, 0.42, 0xFFFFFF, pl, { y: 0.3 }); B.sil(0.04, 0.08, 0x6E778C, pl, { y: 0.12, seg: 6 });
        const bunga = B.bola(0.05, 0xFFF4A3, pl, { y: 0.0, sinar: 0xFFD24A, kuatSinar: 2.2, tiadaFokus: true });
        const tanda = B.teks(String(no), 0.12, 0, susG, { x, y: BUMBUNG + 0.68, z: 0.0 });
        return { x, fasa, om, rod, gas, bunga, tanda };
      });
      B.sauhKe("omboh", xs[0], 0.75, 0.2); B.sauhKe("palam", xs[n - 1], BUMBUNG + 0.5, 0); B.sauhKe("aciEngkol", xs[n - 1] + 0.3, 0, 0); B.sauhKe("susunan", xs[0], BUMBUNG + 0.7, 0);
    }
    bina(cfg.n || 4);
    const tmpC = new T.Color();
    return {
      kitar: 720, kamera: { th: 0.38, ph: 1.22, jarak: 0.95 },
      get sil() { return sil; }, BUMBUNG,
      lukis(theta, dt, k) {
        const mahu = k.n || cfg.n || 4; if (mahu !== n) { bina(mahu); this.binaSemula = true; }
        const th = mod(theta, 720);
        engkol.rotation.x = th * D2R;
        let kuasa = null;
        sil.forEach(s => {
          const c = mod(th + s.fasa, 720), a = mod(c, 360), t = top(a);
          s.om.position.y = t;
          const py = RC * Math.cos(a * D2R), pz = RC * Math.sin(a * D2R);
          s.rod.position.set(s.x, py, pz); s.rod.rotation.x = Math.atan2(-pz, t - PT - py);
          s.gas.scale.y = BUMBUNG - t; s.gas.position.y = (BUMBUNG + t) / 2;
          warnaGas(c, false, tmpC); s.gas.material.color.copy(tmpC);
          const on = c > 340 && c < 364; s.bunga.visible = on; if (on) s.bunga.scale.setScalar(0.7 + Math.random());
          if (c >= 360 && c < 540) kuasa = s;
          s.tanda.material.opacity = (c > 340 && c < 540) ? 1 : 0.45;
          s.tanda.scale.setScalar((c > 340 && c < 400) ? 1.25 : 1);
        });
        const no = kuasa ? sil.indexOf(kuasa) + 1 : null;
        return { lencana: no ? `Silinder ${no} sedang lejang kuasa` : "Enjin berputar", sub: `Susunan penyalaan ${susunan.join("-")} · setiap ${step}°` };
      }
    };
  };

  /* ================= PENGECAS TURBO ================= */
  A.turbo = function (B) {
    const { W } = B;
    const enjin = B.bhg("enjin");
    B.kotak(1.5, 0.9, 0.75, 0xDDE2EA, enjin, { y: 0.45 });
    B.kotak(1.45, 0.22, 0.7, 0xC7CDD9, enjin, { y: 1.01 });
    const tutup = [];
    for (let i = 0; i < 4; i++) tutup.push(B.sil(0.11, 0.04, 0x8FDDEA, enjin, { x: -0.54 + i * 0.36, y: 1.14, sinar: 0xFF9100, kuatSinar: 0 }));
    const manifold = B.kumpulan(enjin);
    for (let i = 0; i < 4; i++) B.paip([[-0.54 + i * 0.36, 0.75, 0.38], [-0.54 + i * 0.36, 0.78, 0.5], [0.4 + i * 0.05, 0.9, 0.5], [1.05, 1.0, 0.1]], 0.05, 0xB59A92, manifold, { seg: 40 });
    // turbo
    const TX = 1.35, TY = 1.05;
    const turbin = B.bhg("turbin", B.akar, { x: TX, y: TY, z: -0.2 });
    B.torus(0.24, 0.1, 0xB59A92, turbin, { arka: Math.PI * 1.55, legap: 0.55 });
    const rodaT = B.kumpulan(turbin);
    B.sil(0.05, 0.16, 0x7C869C, rodaT, { rx: Math.PI / 2 });
    for (let i = 0; i < 11; i++) B.kotak(0.16, 0.015, 0.12, 0xC98048, rodaT, { rz: i / 11 * Math.PI * 2 }).geometry.translate(0.1, 0, 0);
    const aci = B.bhg("aciTurbo");
    B.sil(0.03, 0.62, 0x9AA3B5, aci, { rx: Math.PI / 2, x: TX, y: TY, z: 0.1 });
    B.sil(0.12, 0.24, 0x6E778C, aci, { rx: Math.PI / 2, x: TX, y: TY, z: 0.1, legap: 0.5 });
    const pemampat = B.bhg("pemampat", B.akar, { x: TX, y: TY, z: 0.42 });
    B.torus(0.24, 0.1, 0x9FE3EE, pemampat, { arka: Math.PI * 1.55, rz: Math.PI, legap: 0.5 });
    const rodaP = B.kumpulan(pemampat);
    B.sil(0.045, 0.16, 0x9AA3B5, rodaP, { rx: Math.PI / 2 });
    for (let i = 0; i < 9; i++) B.kotak(0.17, 0.012, 0.14, 0xE9ECF2, rodaP, { rz: i / 9 * Math.PI * 2 }).geometry.translate(0.1, 0, 0);
    // wastegate
    const wg = B.bhg("wastegate", B.akar, { x: TX + 0.05, y: TY - 0.42, z: -0.2 });
    B.sil(0.06, 0.06, 0x6E778C, wg, {}); const plat = B.kotak(0.11, 0.015, 0.11, W.oren, wg, { y: 0.05 });
    // penapis & penyejuk antara
    const pen = B.bhg("penapisUdara", B.akar, { x: 2.25, y: 1.05, z: 0.75 });
    B.sil(0.22, 0.32, 0x3A4157, pen, { rz: Math.PI / 2 }); B.sil(0.18, 0.34, W.krim, pen, { rz: Math.PI / 2, legap: 0.9 });
    const ic = B.bhg("penyejukAntara", B.akar, { x: 0.0, y: -0.25, z: 1.0 });
    B.kotak(1.5, 0.5, 0.12, 0x5E6B85, ic, {});
    for (let i = 0; i < 12; i++) B.kotak(0.012, 0.46, 0.14, 0xD9DEE8, ic, { x: -0.66 + i * 0.12 });
    // laluan
    const lkEkz = B.lengkung([[-0.3, 0.8, 0.55], [0.5, 0.9, 0.5], [1.0, 1.0, 0.15], [TX - 0.24, TY, -0.2], [TX, TY, -0.2], [TX, TY, -0.55], [TX, 0.4, -0.75], [TX, -0.3, -0.8]]);
    const lkU1 = B.lengkung([[2.6, 1.05, 0.75], [2.05, 1.05, 0.75], [1.6, 1.05, 0.75], [TX, TY, 0.75], [TX, TY, 0.42]]);
    const lkU2 = B.lengkung([[TX, TY + 0.3, 0.42], [1.7, 0.95, 0.6], [1.45, 0.2, 0.95], [0.75, -0.25, 1.0]]);
    const lkU3 = B.lengkung([[-0.75, -0.25, 1.0], [-1.15, 0.1, 0.8], [-1.1, 0.75, 0.45], [-0.75, 0.75, 0.2]]);
    const paipU = B.kumpulan();
    B.paip(lkU1, 0.07, 0x9FE3EE, paipU, { legap: 0.35 }); B.paip(lkU2, 0.07, 0xFFCE8A, paipU, { legap: 0.35 }); B.paip(lkU3, 0.07, 0x9FE3EE, paipU, { legap: 0.35 });
    B.paip([[TX, TY, -0.4], [TX, TY, -0.6], [TX, 0.4, -0.78], [TX, -0.3, -0.82]], 0.075, 0xB59A92, paipU, { legap: 0.35 });
    const zE = B.zarah(lkEkz, 40, 0xDF301C, B.akar, { saiz: 0.035 });
    const zU1 = B.zarah(lkU1, 18, 0x2EB8CF), zU2 = B.zarah(lkU2, 22, 0xFF9100), zU3 = B.zarah(lkU3, 18, 0x2EB8CF);
    let w = 0, tA = 0, sudut = 0;
    return {
      kitar: 720, kamera: { th: 0.75, ph: 1.12, jarak: 0.92 },
      lukis(theta, dt, k) {
        const th = mod(theta, 720);
        const kuat = k.aliran === "wastegate" ? 1 : 0.75;
        w += ((dt ? 1 : 0) * kuat * 40 - w) * Math.min(1, dt * 1.5);
        sudut += w * dt; rodaT.rotation.z = -sudut; rodaP.rotation.z = -sudut;
        plat.rotation.x = k.aliran === "wastegate" ? -0.9 : 0;
        tutup.forEach((t, i) => { const c = mod(th - [0, 540, 180, 360][i], 720); t.material.emissiveIntensity = c > 360 && c < 450 ? 0.9 : 0; t.material.color.set(c > 360 && c < 540 ? 0xFF9100 : 0x8FDDEA); });
        tA += dt;
        const a = k.aliran;
        zE.kemas(tA * 0.35, !a || a === "ekzos" || a === "semua" || a === "wastegate");
        zU1.kemas(tA * 0.3, !a || a === "udara" || a === "semua" || a === "sejuk");
        zU2.kemas(tA * 0.3, !a || a === "udara" || a === "semua" || a === "sejuk");
        zU3.kemas(tA * 0.3, !a || a === "sejuk" || a === "semua");
        const rpm = Math.round(w / 40 * 150000 / 1000) * 1000;
        return { lencana: "Turbo berputar", sub: `Roda turbin sekitar ${rpm.toLocaleString("ms-MY")} rpm` };
      }
    };
  };

  /* ================= HIBRID & ELEKTRIK ================= */
  A.hibrid = function (B) {
    const { W } = B;
    const roda = B.bhg("roda"), rodaPutar = [];
    [[-1.25, 0.82], [-1.25, -0.82], [1.35, 0.82], [1.35, -0.82]].forEach(([x, z]) => {
      const g = B.kumpulan(roda, { x, y: 0.32, z });
      const p = B.kumpulan(g);
      B.torus(0.24, 0.085, 0x2C3040, p, { kasar: 0.85 });
      B.sil(0.19, 0.12, 0xC8CDD8, p, { rx: Math.PI / 2, logam: 0.6 });
      for (let i = 0; i < 5; i++) B.kotak(0.04, 0.3, 0.13, 0x9DA5B7, p, { rz: i / 5 * Math.PI * 2 });
      rodaPutar.push(p);
    });
    const gear = B.bhg("gear", B.akar, { x: -1.25, y: 0.32, z: 0.15 });
    B.kotak(0.4, 0.38, 0.38, 0x8E97AA, gear, {});
    B.sil(0.035, 1.3, 0x9AA3B5, gear, { rx: Math.PI / 2, z: -0.15 });
    const motor = B.bhg("motor", B.akar, { x: -1.25, y: 0.34, z: -0.33 });
    B.sil(0.2, 0.38, W.biru, motor, { rx: Math.PI / 2 });
    for (let i = 0; i < 6; i++) B.torus(0.205, 0.008, 0x1D2142, motor, { z: -0.15 + i * 0.06 });
    const enjin = B.bhg("enjin", B.akar, { x: -1.85, y: 0.5, z: 0.1 });
    B.kotak(0.5, 0.55, 0.7, 0xDDE2EA, enjin, {}); B.kotak(0.45, 0.15, 0.65, 0xFF9100, enjin, { y: 0.33 });
    B.paip([[-1.6, 0.42, 0.1], [-1.45, 0.34, 0.12]], 0.04, 0x9AA3B5, enjin);
    const inv = B.bhg("penyongsang", B.akar, { x: -0.55, y: 0.55, z: -0.1 });
    B.kotak(0.4, 0.22, 0.42, 0x3A4157, inv, {});
    for (let i = 0; i < 6; i++) B.kotak(0.02, 0.05, 0.4, 0x6E778C, inv, { x: -0.15 + i * 0.06, y: 0.13 });
    const bat = B.bhg("bateri", B.akar, { x: 0.45, y: 0.16, z: 0 });
    B.kotak(1.6, 0.1, 1.25, 0x1D2142, bat, { y: -0.04 });
    for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) B.kotak(0.17, 0.12, 0.2, j % 2 ? 0x00B7CD : 0x22A5C4, bat, { x: -0.7 + i * 0.2, y: 0.07, z: -0.48 + j * 0.24 });
    const soket = B.bhg("soket", B.akar, { x: 1.55, y: 0.65, z: 0.68 });
    B.kotak(0.12, 0.2, 0.2, 0x3A4157, soket, {}); B.sil(0.06, 0.05, W.hijau, soket, { rz: Math.PI / 2, x: 0.07 });
    const kabel = B.kumpulan();
    const lkBI = B.lengkung([[0.0, 0.25, -0.15], [-0.25, 0.45, -0.15], [-0.42, 0.55, -0.1]]);
    const lkIM = B.lengkung([[-0.7, 0.55, -0.2], [-0.95, 0.5, -0.33], [-1.08, 0.38, -0.33]]);
    const lkEG = B.lengkung([[-1.6, 0.42, 0.12], [-1.45, 0.34, 0.14]]);
    const lkSB = B.lengkung([[1.55, 0.6, 0.6], [1.35, 0.4, 0.45], [1.1, 0.25, 0.3]]);
    const lkMR = B.lengkung([[-1.25, 0.34, -0.2], [-1.25, 0.32, 0.15], [-1.25, 0.32, 0.6]]);
    [lkBI, lkIM, lkSB].forEach(l => B.paip(l, 0.03, 0xFF9100, kabel, { legap: 0.8 }));
    const z = {
      bi: B.zarah(lkBI, 10, 0x00B7CD, B.akar, { saiz: 0.035 }), im: B.zarah(lkIM, 10, 0x00B7CD, B.akar, { saiz: 0.035 }),
      eg: B.zarah(lkEG, 5, 0xFF9100, B.akar, { saiz: 0.04 }), sb: B.zarah(lkSB, 10, 0x3BB273, B.akar, { saiz: 0.035 }), mr: B.zarah(lkMR, 8, 0x00B7CD, B.akar, { saiz: 0.03 })
    };
    let t = 0, sudut = 0, laju = 0;
    const LABEL = { ev: "Mod elektrik sahaja", hibrid: "Enjin + motor", regen: "Brek regeneratif", cas: "Mengecas di soket" };
    return {
      kitar: 720, kamera: { th: 0.7, ph: 0.95, jarak: 0.82 },
      lukis(theta, dt, k) {
        const mod = k.mod || "ev"; t += dt;
        const sasar = mod === "cas" ? 0 : mod === "regen" ? 0.5 : mod === "hibrid" ? 1.4 : 1;
        laju += (sasar - laju) * Math.min(1, dt * 2); sudut += laju * dt * 6;
        rodaPutar.forEach(p => p.rotation.z = -sudut);
        const maju = mod !== "regen", tenaga = mod === "ev" || mod === "hibrid" || mod === "regen";
        z.bi.warna(mod === "regen" ? 0x3BB273 : 0x00B7CD); z.im.warna(mod === "regen" ? 0x3BB273 : 0x00B7CD); z.mr.warna(mod === "regen" ? 0x3BB273 : 0x00B7CD);
        z.bi.kemas(maju ? t * 0.6 : -t * 0.6, tenaga);
        z.im.kemas(maju ? t * 0.6 : -t * 0.6, tenaga);
        z.mr.kemas(maju ? t * 0.6 : -t * 0.6, tenaga);
        z.eg.kemas(t * 0.8, mod === "hibrid");
        z.sb.kemas(t * 0.5, mod === "cas");
        B.bahagian.enjin.children[1].material.emissiveIntensity = mod === "hibrid" ? 0.5 + 0.3 * Math.sin(t * 30) : 0;
        B.bahagian.enjin.children[1].material.emissive.set(0xFF6A00);
        return { lencana: LABEL[mod], sub: mod === "cas" ? "Kenderaan berhenti" : mod === "regen" ? "Tenaga kembali ke bateri" : "Roda dipacu" };
      }
    };
  };
})();
