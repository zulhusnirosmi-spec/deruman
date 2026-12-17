/* =========================================================
   Deruman — adegan 3D Bab 2 & 3
   udara (saluran masuk), bahanapi, ekzos,
   penyalaan (gegelung atas palam), pengecasan (bateri, pemula, alternator).
   ========================================================= */
(function () {
  "use strict";
  const A = window.ADEGAN3D, T = window.THREE;
  const D2R = Math.PI / 180, mod = (a, n) => ((a % n) + n) % n;
  const SUSUN4 = [1, 3, 4, 2];
  const fasaSil = (th, no) => mod(th - SUSUN4.indexOf(no) * 180, 720); // sudut kitar silinder ke-no

  /* Enjin 4 silinder ringkas (blok + kepala), silinder sepanjang x */
  function enjinRingkas(B, induk, o = {}) {
    const g = B.kumpulan(induk, { x: o.x ?? 0 });
    B.kotak(1.6, 0.8, 0.8, 0xE1E6EE, g, { y: 0.4 });
    B.kotak(1.62, 0.26, 0.78, 0xCBD2DE, g, { y: 0.93 });
    B.kotak(1.5, 0.08, 0.6, 0xF0A33A, g, { y: 1.1 });
    const xs = [-0.57, -0.19, 0.19, 0.57];
    return { g, xs };
  }

  /* ================= SALURAN UDARA ================= */
  A.udara = function (B) {
    const { W } = B;
    const enjin = B.bhg("enjin"); const { xs } = enjinRingkas(B, enjin);
    const manifold = B.bhg("manifold");
    B.kotak(1.5, 0.26, 0.3, 0xBFC6D3, manifold, { y: 1.45, z: 0.78, legap: 0.55 });
    const pelari = xs.map(x => { const lk = B.lengkung([[x, 1.36, 0.72], [x, 1.25, 0.95], [x, 0.95, 0.85], [x, 0.85, 0.42]]); B.paip(lk, 0.07, 0xBFC6D3, manifold, { legap: 0.5 }); return lk; });
    const pend = B.bhg("pendikit", B.akar, { x: -1.05, y: 1.45, z: 0.78 });
    B.sil(0.13, 0.2, 0x6C7489, pend, { rz: Math.PI / 2, buka: true });
    B.torus(0.13, 0.02, 0x4D556B, pend, { ry: Math.PI / 2, x: -0.1 }); B.torus(0.13, 0.02, 0x4D556B, pend, { ry: Math.PI / 2, x: 0.1 });
    const plat = B.sil(0.12, 0.014, W.oren, pend, { rz: Math.PI / 2 });
    B.kotak(0.12, 0.16, 0.1, 0x3A4157, pend, { y: 0.0, z: 0.2 });
    const maf = B.bhg("sensorMAF", B.akar, { x: -1.45, y: 1.45, z: 0.78 });
    B.sil(0.11, 0.3, 0x2C3040, maf, { rz: Math.PI / 2 }); B.kotak(0.1, 0.12, 0.08, W.biru, maf, { y: 0.15 });
    const pen = B.bhg("penapisUdara", B.akar, { x: -2.0, y: 1.42, z: 0.78 });
    B.kotak(0.55, 0.36, 0.6, 0x3A4157, pen, { legap: 0.55 });
    for (let i = 0; i < 9; i++) B.kotak(0.012, 0.3, 0.54, W.krim, pen, { x: -0.2 + i * 0.05 });
    B.paip([[-0.6, 0, 0], [-0.28, 0, 0]], 0.1, 0x3A4157, pen);
    const pedal = B.bhg("pedal", B.akar, { x: -2.1, y: 0.15, z: 1.35 });
    const lengan = B.kumpulan(pedal);
    B.kotak(0.04, 0.5, 0.04, 0x6E778C, lengan, { y: 0.25 }); B.kotak(0.16, 0.24, 0.04, 0x2C3040, lengan, { y: 0.1, z: 0.03 });
    const ecu = B.bhg("ecu", B.akar, { x: -1.2, y: 0.35, z: 1.35 });
    B.kotak(0.42, 0.1, 0.32, 0x1D2142, ecu, {}); B.kotak(0.1, 0.06, 0.12, W.biru, ecu, { x: 0.18, y: 0.07 });
    const wayar = B.kumpulan();
    const lkW1 = B.lengkung([[-2.1, 0.55, 1.35], [-1.7, 0.5, 1.4], [-1.42, 0.38, 1.35]]);
    const lkW2 = B.lengkung([[-1.0, 0.38, 1.35], [-1.0, 0.9, 1.2], [-1.05, 1.45, 0.98]]);
    const lkW3 = B.lengkung([[-1.45, 1.58, 0.78], [-1.5, 1.0, 1.2], [-1.3, 0.38, 1.35]]);
    [lkW1, lkW2, lkW3].forEach(l => B.paip(l, 0.012, 0x00B7CD, wayar, { legap: 0.8 }));
    const lkUtama = B.lengkung([[-2.65, 1.42, 0.78], [-2.0, 1.42, 0.78], [-1.45, 1.45, 0.78], [-1.05, 1.45, 0.78], [-0.75, 1.45, 0.78]]);
    B.paip([[-2.28, 1.45, 0.78], [-1.6, 1.45, 0.78]], 0.1, 0x9FE3EE, wayar, { legap: 0.35 });
    const zU = B.zarah(lkUtama, 34, 0x2EB8CF, B.akar, { saiz: 0.03 });
    const zP = pelari.map(l => B.zarah(l, 10, 0x2EB8CF, B.akar, { saiz: 0.028 }));
    const zS = [lkW1, lkW2, lkW3].map(l => B.zarah(l, 4, 0x00B7CD, B.akar, { saiz: 0.02 }));
    let t = 0, buka = 0.3, aliran = 0;
    return {
      kitar: 720, kamera: { th: 0.55, ph: 1.12, jarak: 0.85 },
      lukis(theta, dt, k) {
        const th = mod(theta, 720);
        const sasar = k.pendikit ?? 0.9; buka += (sasar - buka) * Math.min(1, dt * 4 || 1);
        plat.rotation.z = Math.PI / 2 - buka; lengan.rotation.x = -buka * 0.35;
        aliran += dt * (0.15 + buka * 0.35); t += dt;
        const skala = 0.5 + buka / 1.5 * 0.7;
        zU.kemas(aliran, true, skala);
        zP.forEach((z, i) => { const c = fasaSil(th, i + 1); z.kemas(aliran * 1.4, c < 200, skala); });
        zS.forEach(z => z.kemas(t * 0.8, !!k.isyarat));
        const pct = Math.round(buka / (Math.PI / 2) * 100);
        return { lencana: `Pendikit terbuka ${pct}%`, sub: pct < 25 ? "Melahu (idle)" : pct > 70 ? "Pedal ditekan penuh" : "Memandu biasa" };
      }
    };
  };

  /* ================= SISTEM BAHAN API ================= */
  A.bahanapi = function (B) {
    const { W } = B;
    const enjin = B.bhg("enjin"); const { xs } = enjinRingkas(B, enjin, { x: -0.6 });
    const tangki = B.bhg("tangki", B.akar, { x: 1.75, y: 0.3, z: -0.1 });
    B.kotak(1.1, 0.5, 0.8, 0xB9C2D2, tangki, { legap: 0.35 });
    const aras = B.kotak(1.04, 0.28, 0.74, 0xFFC83D, tangki, { y: -0.1, legap: 0.75 });
    const pam = B.bhg("pamBA", B.akar, { x: 1.55, y: 0.3, z: -0.1 });
    B.sil(0.09, 0.42, 0x3A4157, pam, {}); B.sil(0.11, 0.05, 0x6E778C, pam, { y: 0.27 });
    const pen = B.bhg("penapisBA", B.akar, { x: 0.55, y: 0.18, z: 0.7 });
    B.sil(0.09, 0.32, W.biruTua, pen, { rz: Math.PI / 2 });
    const rel = B.bhg("rel");
    B.sil(0.05, 1.5, 0x8E97AA, rel, { rz: Math.PI / 2, x: -0.6, y: 1.32, z: 0.55, logam: 0.6 });
    const lkPaip = B.lengkung([[1.55, 0.58, -0.1], [1.4, 0.6, 0.3], [1.0, 0.2, 0.7], [0.72, 0.18, 0.7], [0.38, 0.18, 0.7], [0.3, 0.6, 0.7], [0.25, 1.32, 0.55], [-0.6, 1.32, 0.55], [-1.32, 1.32, 0.55]]);
    B.paip(lkPaip, 0.025, 0xFF9100, rel, { legap: 0.55, seg: 160 });
    const pny = B.bhg("penyuntik"), semburan = [];
    xs.forEach(x => {
      const g = B.kumpulan(pny, { x: x - 0.6, y: 1.12, z: 0.55, rx: 0.25 });
      B.sil(0.04, 0.24, 0x2C3040, g, {}); B.sil(0.015, 0.06, 0x9AA3B5, g, { y: -0.15 });
      semburan.push(B.mesh(new T.ConeGeometry(0.07, 0.22, 16, 1, true), 0xFFC83D, g, { y: -0.29, rx: Math.PI, legap: 0.6, tiadaFokus: true, duaMuka: true }));
    });
    const ecu = B.bhg("ecu", B.akar, { x: 0.6, y: 1.25, z: 1.15 });
    B.kotak(0.45, 0.1, 0.34, 0x1D2142, ecu, {}); B.kotak(0.1, 0.06, 0.12, W.biru, ecu, { x: 0.18, y: 0.07 });
    const lkW = xs.map(x => B.lengkung([[0.4, 1.28, 1.08], [x - 0.6, 1.5, 0.9], [x - 0.6, 1.28, 0.62]]));
    const wayarE = B.kumpulan(); lkW.forEach(l => B.paip(l, 0.01, 0x00B7CD, wayarE, { legap: 0.8 }));
    const zB = B.zarah(lkPaip, 46, 0xFF9100, B.akar, { saiz: 0.028 });
    const zW = lkW.map(l => B.zarah(l, 3, 0x00B7CD, B.akar, { saiz: 0.022 }));
    let t = 0;
    return {
      kitar: 720, kamera: { th: 0.55, ph: 1.1, jarak: 0.85 },
      lukis(theta, dt, k) {
        const th = mod(theta, 720); t += dt;
        zB.kemas(t * 0.12);
        let aktif = 0;
        semburan.forEach((s, i) => { const c = fasaSil(th, i + 1), on = c > 20 && c < 130; s.visible = on; if (on) { aktif = i + 1; s.scale.setScalar(0.8 + Math.random() * 0.3); } zW[i].kemas(t * 1.2, on); });
        aras.scale.y = 1;
        return { lencana: aktif ? `Penyuntik ${aktif} menyembur` : "Petrol dalam rel bertekanan", sub: "Ikut susunan penyalaan 1-3-4-2" };
      }
    };
  };

  /* ================= EKZOS & PENUKAR BERMANGKIN ================= */
  A.ekzos = function (B) {
    const { W } = B;
    const enjin = B.bhg("enjin"); const { xs } = enjinRingkas(B, enjin, { x: -1.5 });
    const man = B.bhg("manifoldEkzos");
    const lkRunner = xs.map(x => B.lengkung([[x - 1.5, 0.75, 0.42], [x - 1.5, 0.72, 0.62], [-1.5 + x * 0.35, 0.5, 0.82], [-0.95, 0.42, 0.85]]));
    lkRunner.forEach(l => B.paip(l, 0.05, 0xB59A92, man, { legap: 0.7 }));
    const lkHulu = B.lengkung([[-0.95, 0.42, 0.85], [-0.6, 0.35, 0.85], [-0.25, 0.35, 0.85]]);
    B.paip(lkHulu, 0.07, 0xB59A92, man, { legap: 0.5 });
    const o2 = B.bhg("sensorO2");
    [[-0.55, 0.43, 0.85], [0.85, 0.43, 0.85]].forEach(([x, y, z]) => { B.sil(0.025, 0.16, 0x2C3040, o2, { x, y: y + 0.05, z }); B.sil(0.04, 0.04, W.kuning, o2, { x, y: y + 0.13, z }); });
    const cat = B.bhg("penukarBermangkin", B.akar, { x: 0.3, y: 0.35, z: 0.85 });
    const badan = B.sil(0.22, 0.7, 0xC5CCD8, cat, { rz: Math.PI / 2, legap: 0.35 });
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i * i + j * j <= 10) B.kotak(0.6, 0.045, 0.045, 0xD9A441, cat, { y: i * 0.05, z: j * 0.05, legap: 0.85 });
    B.sil(0.07, 0.15, 0xC5CCD8, cat, { r2: 0.22, rz: Math.PI / 2, x: -0.42 }); B.sil(0.22, 0.15, 0xC5CCD8, cat, { r2: 0.07, rz: Math.PI / 2, x: 0.42 });
    const lkTengah = B.lengkung([[-0.25, 0.35, 0.85], [0.3, 0.35, 0.85], [0.85, 0.35, 0.85]]);
    const lkHilir = B.lengkung([[0.85, 0.35, 0.85], [1.2, 0.33, 0.85], [1.4, 0.3, 0.85]]);
    B.paip(lkHilir, 0.07, 0xB59A92, man, { legap: 0.5 });
    const sen = B.bhg("penyenyap", B.akar, { x: 1.85, y: 0.3, z: 0.85 });
    B.kotak(0.85, 0.36, 0.55, 0xA7AFBF, sen, { legap: 0.35 });
    [-0.2, 0.05, 0.25].forEach(x => B.kotak(0.03, 0.34, 0.53, 0x6E778C, sen, { x, legap: 0.8 }));
    const ekor = B.bhg("paipEkor");
    const lkEkor = B.lengkung([[2.27, 0.3, 0.85], [2.6, 0.28, 0.85], [2.85, 0.25, 0.85]]);
    B.paip(lkEkor, 0.06, 0x8E97AA, ekor, {}); B.sil(0.08, 0.12, 0xD9DEE8, ekor, { rz: Math.PI / 2, x: 2.85, y: 0.25, z: 0.85 });
    const lkSen = B.lengkung([[1.4, 0.3, 0.85], [1.7, 0.36, 0.85], [1.95, 0.24, 0.85], [2.27, 0.3, 0.85]]);
    const zR = lkRunner.map(l => B.zarah(l, 8, 0xDF301C, B.akar, { saiz: 0.032 }));
    const zH = B.zarah(lkHulu, 12, 0xA23A22, B.akar, { saiz: 0.035 });
    const zT = B.zarah(lkTengah, 18, 0xA23A22, B.akar, { saiz: 0.03 });
    const zL = B.zarah(lkHilir, 10, 0xB8C2CF, B.akar, { saiz: 0.035 });
    const zS = B.zarah(lkSen, 12, 0xB8C2CF, B.akar, { saiz: 0.035 });
    const zE = B.zarah(lkEkor, 10, 0xDDE3EA, B.akar, { saiz: 0.04 });
    const gelombang = [0, 1, 2].map(() => B.torus(0.2, 0.012, W.biru, sen, { ry: Math.PI / 2, legap: 0.8, tiadaFokus: true }));
    let t = 0;
    return {
      kitar: 720, kamera: { th: 0.25, ph: 1.15, jarak: 0.78 },
      lukis(theta, dt, k) {
        const th = mod(theta, 720); t += dt;
        zR.forEach((z, i) => { const c = fasaSil(th, i + 1); z.kemas(t * 0.9, c > 540); });
        zH.kemas(t * 0.5); zL.kemas(t * 0.5); zS.kemas(t * 0.45); zE.kemas(t * 0.5);
        zT.kemas(t * 0.3); const tc = new T.Color();
        zT.mesh.material.color.copy(tc.set(0xA23A22).lerp(new T.Color(0xB8C2CF), 0.5));
        gelombang.forEach((g, i) => { const u = (t * 0.8 + i / 3) % 1; g.position.x = -0.4 + u * 0.8; g.scale.setScalar(1.4 - u * 1.1); g.material.opacity = (1 - u) * (k.bunyi ? 0.9 : 0); });
        badan.material.emissive.set(0xFF6A00); badan.material.emissiveIntensity = k.panas ? 0.25 + 0.1 * Math.sin(t * 6) : 0;
        return { lencana: "Gas ekzos mengalir", sub: "Merah: gas toksik · Kelabu: selepas dirawat" };
      }
    };
  };

  /* ================= PENYALAAN: GEGELUNG ATAS PALAM ================= */
  A.penyalaan = function (B, cfg) {
    const { W } = B;
    const asas = A.baris(B, { n: 4 });
    const BB = asas.BUMBUNG;
    const geg = B.bhg("gegelung"), gegs = [];
    asas.sil.forEach(s => {
      const g = B.kumpulan(geg, { x: s.x, y: BB + 0.62 });
      B.sil(0.075, 0.32, 0x2C3040, g, {}); B.kotak(0.2, 0.1, 0.14, 0x1D2142, g, { y: 0.2, x: 0.04 });
      const lilit = B.sil(0.078, 0.18, W.tembaga, g, { y: -0.02, legap: 0.0, tiadaFokus: true });
      gegs.push({ g, lilit, badan: g.children[0] });
    });
    const roda = B.bhg("sensorEngkol");
    const xEnd = asas.sil[0].x - 0.45;
    const reluktor = B.gear(24, 0.22, 0.04, 0x8E97AA, roda, { x: xEnd, ry: Math.PI / 2, lubang: 0.05 });
    B.sil(0.03, 0.14, 0x1D2142, roda, { x: xEnd, y: 0.32 }); B.sil(0.02, 0.06, W.biru, roda, { x: xEnd, y: 0.24 });
    B.sauhKe("sensorEngkol", xEnd, 0.36, 0);
    const ecu = B.bhg("ecu", B.akar, { x: -0.2, y: 0.2, z: 1.05 });
    B.kotak(0.5, 0.1, 0.36, 0x1D2142, ecu, {}); B.kotak(0.1, 0.06, 0.12, W.biru, ecu, { x: 0.2, y: 0.07 });
    const bat = B.bhg("bateri", B.akar, { x: 2.3, y: 0.3, z: 0.5 });
    B.kotak(0.55, 0.4, 0.35, 0x2C3040, bat, {}); B.kotak(0.55, 0.05, 0.35, W.merah, bat, { y: 0.22 });
    B.sil(0.03, 0.06, W.merah, bat, { x: -0.18, y: 0.27 }); B.sil(0.03, 0.06, 0x9AA3B5, bat, { x: 0.18, y: 0.27 });
    const wayar = B.kumpulan();
    const lkBat = B.lengkung([[2.12, 0.6, 0.5], [1.8, 1.9, 0.3], [0.0, 1.95, 0.1], [-1.3, 1.82, 0.0]]);
    B.paip(lkBat, 0.012, W.merah, wayar, { legap: 0.8 });
    const lkSig = asas.sil.map(s => B.lengkung([[-0.2, 0.28, 0.88], [s.x * 0.5, 0.9, 0.7], [s.x, BB + 0.85, 0.12]]));
    lkSig.forEach(l => B.paip(l, 0.009, W.biru, wayar, { legap: 0.7 }));
    const lkSen = B.lengkung([[xEnd, 0.4, 0], [xEnd - 0.1, 0.5, 0.6], [-0.45, 0.25, 1.05]]);
    B.paip(lkSen, 0.009, W.hijau, wayar, { legap: 0.8 });
    const zSig = lkSig.map(l => B.zarah(l, 4, 0x00B7CD, B.akar, { saiz: 0.025 }));
    const zSen = B.zarah(lkSen, 5, 0x3BB273, B.akar, { saiz: 0.022 });
    const zBat = B.zarah(lkBat, 12, 0xDF301C, B.akar, { saiz: 0.022 });
    let t = 0;
    return {
      kitar: 720, kamera: { th: 0.35, ph: 1.15, jarak: 0.9 },
      lukis(theta, dt, k) {
        const r = asas.lukis(theta, dt, { n: 4 }); t += dt;
        const th = mod(theta, 720);
        reluktor.rotation.x = 0; reluktor.rotation.z = th * D2R;
        let api = null;
        gegs.forEach((G, i) => {
          const s = asas.sil[i], c = mod(th + s.fasa, 720);
          const cas = c > 300 && c < 348, pecah = c >= 340 && c < 362;
          G.badan.material.emissive.set(pecah ? 0xFFD24A : 0x00B7CD);
          G.badan.material.emissiveIntensity = pecah ? 0.8 : cas ? 0.25 : 0;
          G.lilit.material.opacity = k.lilitan ? 0.85 : 0;
          zSig[i].kemas(t * 1.6, cas || pecah);
          if (pecah) api = asas.sil.indexOf(s) + 1;
        });
        zSen.kemas(t * 1.2, true); zBat.kemas(t * 0.4, true);
        return { lencana: api ? `Gegelung ${api} memercikkan palam` : r.lencana, sub: "Susunan penyalaan 1-3-4-2" };
      }
    };
  };

  /* ================= BATERI, MOTOR PEMULA, ALTERNATOR ================= */
  A.pengecasan = function (B) {
    const { W } = B;
    const enjin = B.bhg("enjin");
    B.kotak(1.5, 1.0, 0.9, 0xE1E6EE, enjin, { y: 0.75 }); B.kotak(1.5, 0.3, 0.86, 0xCBD2DE, enjin, { y: 1.4 });
    const takal = B.kumpulan(enjin, { x: 0, y: 0.45, z: 0.5 });
    B.sil(0.16, 0.08, 0x6E778C, takal, { rx: Math.PI / 2 }); B.kotak(0.3, 0.03, 0.09, 0x3A4157, takal, {});
    const pamAir = B.kumpulan(enjin, { x: -0.4, y: 1.05, z: 0.5 });
    B.sil(0.12, 0.08, 0x6E778C, pamAir, { rx: Math.PI / 2 }); B.kotak(0.22, 0.03, 0.09, 0x3A4157, pamAir, {});
    const alt = B.bhg("alternator", B.akar, { x: 0.55, y: 1.2, z: 0.45 });
    B.sil(0.22, 0.34, 0xC5CCD8, alt, { rx: Math.PI / 2, z: -0.12 });
    for (let i = 0; i < 10; i++) B.kotak(0.02, 0.42, 0.3, 0x9AA3B5, alt, { rz: i / 10 * Math.PI, z: -0.12 });
    const altP = B.kumpulan(alt, { z: 0.05 }); B.sil(0.08, 0.08, 0x6E778C, altP, { rx: Math.PI / 2 }); B.kotak(0.15, 0.025, 0.09, 0x3A4157, altP, {});
    const tali = B.bhg("taliSawat");
    const bulat = [[0, 0.45, 0.17], [-0.4, 1.05, 0.13], [0.55, 1.2, 0.09]], titik = [];
    bulat.forEach(([cx, cy, r]) => { for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; titik.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } });
    titik.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const sl = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const bw = [], at = [];
    titik.forEach(p => { while (bw.length >= 2 && sl(bw[bw.length - 2], bw[bw.length - 1], p) <= 0) bw.pop(); bw.push(p); });
    [...titik].reverse().forEach(p => { while (at.length >= 2 && sl(at[at.length - 2], at[at.length - 1], p) <= 0) at.pop(); at.push(p); });
    const lkTali = new T.CatmullRomCurve3(bw.slice(0, -1).concat(at.slice(0, -1)).map(([x, y]) => new T.Vector3(x, y, 0.5)), true, "centripetal");
    B.paip(lkTali, 0.018, 0x2C3040, tali, { tertutup: true, seg: 200, segR: 6 });
    const giginTali = B.zarah(lkTali, 40, 0xFFF1D1, tali, { saiz: 0.014 }); const PJ = lkTali.getLength();
    const rt = B.bhg("rodaTenaga", B.akar, { x: 0, y: 0.45, z: -0.55 });
    const ring = B.gear(60, 0.6, 0.05, 0x9AA3B5, rt, { lubang: 0.1, dalam: 0.03 }); B.sil(0.55, 0.04, 0x6E778C, ring, { rx: Math.PI / 2 });
    const pem = B.bhg("motorPemula");
    const PX = 0.66 * Math.cos(-0.5), PY = 0.45 + 0.66 * Math.sin(-0.5);
    const pemG = B.kumpulan(pem, { x: PX, y: PY });
    B.sil(0.13, 0.42, 0x3A4157, pemG, { rx: Math.PI / 2, z: -0.9 }); B.sil(0.07, 0.25, 0x6E778C, pemG, { rx: Math.PI / 2, z: -0.95, y: 0.17 });
    const pinion = B.gear(9, 0.065, 0.05, W.kuning, pemG, { lubang: 0.015, dalam: 0.025 });
    const bat = B.bhg("bateri", B.akar, { x: 1.6, y: 0.3, z: 0.4 });
    B.kotak(0.55, 0.42, 0.36, 0x2C3040, bat, {}); B.kotak(0.55, 0.05, 0.36, W.merah, bat, { y: 0.23 });
    B.sil(0.03, 0.06, W.merah, bat, { x: -0.18, y: 0.28 }); B.sil(0.03, 0.06, 0x9AA3B5, bat, { x: 0.18, y: 0.28 });
    const lampu = B.bhg("lampu", B.akar, { x: -1.45, y: 0.7, z: 0.6 });
    const mentol = B.bola(0.14, 0xFFF4C2, lampu, { sinar: 0xFFE680, kuatSinar: 0 }); B.sil(0.18, 0.12, 0x6E778C, lampu, { r2: 0.1, rz: Math.PI / 2, x: 0.12 });
    const kabel = B.kumpulan();
    const lkBP = B.lengkung([[1.42, 0.58, 0.4], [1.1, 0.3, 0.0], [PX + 0.1, PY, -0.8]]);
    const lkAB = B.lengkung([[0.55, 1.42, 0.35], [1.1, 1.3, 0.4], [1.42, 0.58, 0.42]]);
    const lkAL = B.lengkung([[0.4, 1.35, 0.45], [-0.6, 1.7, 0.6], [-1.3, 0.85, 0.6]]);
    [lkBP, lkAB, lkAL].forEach(l => B.paip(l, 0.016, W.merah, kabel, { legap: 0.75 }));
    const zBP = B.zarah(lkBP, 12, 0xFF9100, B.akar, { saiz: 0.032 }), zAB = B.zarah(lkAB, 10, 0x3BB273, B.akar, { saiz: 0.03 }), zAL = B.zarah(lkAL, 12, 0xFFC83D, B.akar, { saiz: 0.028 });
    let sudut = 0, w = 0, t = 0, z0 = -0.47;
    const NAMA = { hidupkan: "Motor pemula memutar enjin", hidup: "Enjin hidup, pemula dilepaskan", cas: "Alternator mengecas bateri", beban: "Alternator membekal beban elektrik" };
    return {
      kitar: 720, kamera: { th: 0.75, ph: 1.15, jarak: 0.85 },
      lukis(theta, dt, k) {
        const m = k.mod || "cas"; t += dt;
        const sasar = m === "hidupkan" ? 2.2 : 12; w += (sasar - w) * Math.min(1, dt * 3); if (!dt) w = sasar;
        sudut += w * dt;
        takal.rotation.z = -sudut; pamAir.rotation.z = -sudut * 0.17 / 0.13; altP.rotation.z = -sudut * 0.17 / 0.09;
        ring.rotation.z = -sudut;
        const masuk = m === "hidupkan"; z0 += ((masuk ? -0.55 : -0.42) - z0) * Math.min(1, dt * 6 || 1);
        pinion.position.z = z0;
        pinion.rotation.z = masuk ? sudut * 0.6 / 0.065 : pinion.rotation.z * 0.98;
        giginTali.kemas(-(sudut * 0.17) / PJ);
        zBP.kemas(t * 0.9, masuk); zAB.kemas(t * 0.5, m === "cas" || m === "beban" || m === "hidup"); zAL.kemas(t * 0.5, m === "beban");
        mentol.material.emissiveIntensity = m === "beban" ? 1.2 : 0;
        const rpm = Math.round(w / 12 * 800 / 50) * 50;
        return { lencana: NAMA[m], sub: `Aci engkol sekitar ${masuk ? 250 : rpm} rpm` };
      }
    };
  };
})();
