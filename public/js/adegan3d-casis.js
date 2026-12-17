/* =========================================================
   Deruman — adegan 3D Bab 6 (Stereng), 7 (Brek), 8 (Suspensi & tayar)
   stereng, geometri, cakera, gelendong, abs, suspensi, macpherson, tayar
   ========================================================= */
(function () {
  "use strict";
  const A = window.ADEGAN3D, T = window.THREE;
  const D2R = Math.PI / 180;
  const ikut = (c, s, dt, k = 5) => c + (s - c) * Math.min(1, dt * k || 1);
  const silX = (B, r, h, w, g, o = {}) => B.sil(r, h, w, g, Object.assign({ rz: Math.PI / 2 }, o));
  const silZ = (B, r, h, w, g, o = {}) => B.sil(r, h, w, g, Object.assign({ rx: Math.PI / 2 }, o));
  function roda(B, induk, r = 0.34, lebar = 0.22, o = {}) {
    const g = B.kumpulan(induk, o);
    B.torus(r - 0.08, 0.09, 0x2C3040, g, { kasar: 0.9 }).scale.set(1, 1, lebar / 0.18);
    B.sil(r - 0.1, lebar * 0.8, 0xC8CDD8, g, { rx: Math.PI / 2, logam: 0.6 });
    for (let i = 0; i < 5; i++) B.kotak(0.05, r - 0.1, lebar * 0.82, 0x8E97AA, g, { rz: i / 5 * Math.PI * 2 }).geometry.translate(0, (r - 0.1) / 2, 0);
    B.kotak(0.06, 0.02, lebar + 0.01, 0xFF9100, g, { y: r - 0.005 });
    return g;
  }
  const m4 = new T.Matrix4(), Cc = new T.Vector3();
  function antara(o, a, b) { // letak silinder (paksi y, tinggi 1) di antara dua titik
    const d = new T.Vector3().subVectors(b, a), L = d.length();
    o.position.copy(a).addScaledVector(d, 0.5); o.scale.set(1, L, 1);
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
  }

  /* ================= RAK & PINION (+ EPS) ================= */
  A.stereng = function (B, cfg) {
    const { W } = B, eps = !!cfg.eps;
    const Y0 = 0.35, ZR = -0.22, PIV = 1.25, ARM = 0.08, PIN_R = 0.06;
    const rumah = B.bhg("rumahRak"); silX(B, 0.07, 1.2, 0xC8CDD8, rumah, { y: Y0, z: ZR, legap: 0.4 });
    const rak = B.bhg("rak"); const rakG = B.kumpulan(rak, { y: Y0, z: ZR });
    silX(B, 0.035, 1.5, 0xA9B1C2, rakG, { logam: 0.6 });
    for (let i = 0; i < 14; i++) B.kotak(0.018, 0.03, 0.04, 0x596178, rakG, { x: -0.2 + i * 0.03, z: 0.035 });
    const pin = B.bhg("pinion", B.akar, { x: 0, y: Y0, z: ZR + 0.085 }); const pinG = B.gear(10, PIN_R, 0.08, W.oren, pin, { rx: Math.PI / 2, lubang: 0.012 });
    const tiang = B.bhg("tiang");
    const pTiang = [new T.Vector3(0, Y0 + 0.05, ZR + 0.085), new T.Vector3(0, 0.75, 0.25), new T.Vector3(0, 1.15, 0.85)];
    B.paip(pTiang, 0.025, 0x8E97AA, tiang, { seg: 40 });
    B.bola(0.045, W.oren, tiang, { x: 0, y: 0.75, z: 0.25 });
    const sr = B.bhg("rodaStereng", B.akar, { x: 0, y: 1.2, z: 0.9, rx: -1.0 });
    const srG = B.kumpulan(sr); B.torus(0.3, 0.03, 0x2C3040, srG, { rx: Math.PI / 2 }); B.sil(0.07, 0.06, 0x2C3040, srG, {});
    [0, 2.2, 4.1].forEach(a => B.kotak(0.3, 0.025, 0.05, 0x3A4157, srG, { rz: 0, ry: a, x: 0 }).geometry.translate(0.15, 0, 0));
    B.kotak(0.04, 0.03, 0.06, W.oren, srG, { z: -0.3 });
    const rod = B.bhg("rodIkat"), rodM = [B.sil(0.02, 1, 0x6E778C, rod, {}), B.sil(0.02, 1, 0x6E778C, rod, {})];
    const rodaS = B.bhg("roda"), rd = [], buku = B.bhg("buku");
    [1, -1].forEach(s => {
      const hub = B.kumpulan(rodaS, { x: s * PIV, y: Y0 });
      const w = roda(B, hub, 0.34, 0.22, {}); w.rotation.y = Math.PI / 2;
      const k = B.kumpulan(buku, { x: s * PIV, y: Y0 }); B.sil(0.03, 0.28, 0x596178, k, {}); B.kotak(0.03, 0.03, 0.24, 0x596178, k, { x: -s * ARM / 2, z: ZR / 2 });
      rd.push({ s, hub, w, k });
    });
    let ecu = null, motor = null, zA = null, sensor = null;
    if (eps) {
      motor = B.bhg("motorEPS", B.akar, { x: 0.12, y: 0.95, z: 0.55 });
      B.sil(0.1, 0.28, W.biru, motor, { rz: Math.PI / 2, x: 0.14 }); B.sil(0.075, 0.1, 0x596178, motor, { rx: -1.0 });
      sensor = B.bhg("sensorTork", B.akar, { x: 0, y: 1.02, z: 0.66, rx: -1.0 }); B.torus(0.05, 0.018, W.kuning, sensor, { rx: Math.PI / 2 });
      ecu = B.bhg("ecu", B.akar, { x: 0.65, y: 0.95, z: 0.85 }); B.kotak(0.32, 0.08, 0.24, 0x1D2142, ecu, {}); B.kotak(0.08, 0.05, 0.08, W.biru, ecu, { x: 0.12, y: 0.06 });
      const lk = B.lengkung([[0.06, 1.05, 0.68], [0.4, 1.12, 0.8], [0.6, 1.0, 0.85], [0.45, 0.95, 0.6], [0.3, 0.95, 0.55]]);
      B.paip(lk, 0.008, W.biru, ecu, {}); zA = B.zarah(lk, 6, 0x00B7CD, B.akar, { saiz: 0.02 });
    }
    const arm = s => new T.Vector3(-s * ARM, 0, ZR);
    const rotY = (v, d) => new T.Vector3(v.x * Math.cos(d) + v.z * Math.sin(d), v.y, -v.x * Math.sin(d) + v.z * Math.cos(d));
    const dalamRak = (s, xr) => new T.Vector3(s * 0.62 + xr, Y0, ZR);
    const luar = (s, d) => new T.Vector3(s * PIV, Y0, 0).add(rotY(arm(s), d));
    const LT = dalamRak(1, 0).distanceTo(luar(1, 0));
    function sudut(s, xr) { let lo = -0.9, hi = 0.9; const f = d => dalamRak(s, xr).distanceTo(luar(s, d)) - LT; const tanda = f(lo) < f(hi) ? 1 : -1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; (f(m) * tanda > 0) ? hi = m : lo = m; } return (lo + hi) / 2; }
    let t = 0, dw = 0, putar = 0;
    return {
      kitar: 720, kamera: { th: 0.3, ph: 0.92, jarak: 0.8 },
      lukis(theta, dt, k) {
        t += dt;
        const sasar = k.arah === "kiri" ? 1 : k.arah === "kanan" ? -1 : k.arah === "lurus" ? 0 : Math.sin(t * 0.8);
        dw = ikut(dw, sasar, dt, 2.5);
        const sw = dw * 1.6, xr = dw * 0.075;
        srG.rotation.y = -sw; pinG.rotation.z = xr / PIN_R; rakG.position.x = xr;
        let dd = [];
        rd.forEach((R, i) => {
          const d = sudut(R.s, xr); dd.push(d);
          R.hub.rotation.y = d; R.k.rotation.y = d;
          putar += 0; R.w.rotation.z = -t * 3;
          antara(rodM[i], dalamRak(R.s, xr), luar(R.s, d));
        });
        if (eps) { const bantu = Math.abs(sasar - dw) > 0.02 || k.arah; zA.kemas(t * 1.5, !!bantu); motor.children[0].material.emissive.set(0x00B7CD); motor.children[0].material.emissiveIntensity = bantu ? 0.4 : 0; }
        const kiri = Math.abs(dd[1] / D2R), kanan = Math.abs(dd[0] / D2R);
        const belok = Math.abs(dw) < 0.05 ? null : dw > 0 ? "kiri" : "kanan";
        return { lencana: belok ? `Membelok ke ${belok}` : "Roda lurus", sub: belok ? `Roda dalam ${Math.round(Math.max(kiri, kanan))}° · roda luar ${Math.round(Math.min(kiri, kanan))}°` : "Stereng di tengah" };
      }
    };
  };

  /* ================= GEOMETRI RODA ================= */
  A.geometri = function (B) {
    const { W } = B;
    const tanah = B.kumpulan(); B.kotak(2.6, 0.02, 1.3, 0xF4E2BC, tanah, { y: -0.01, legap: 0.6 });
    const garis = B.bhg("garis");
    const rodaB = B.bhg("roda"), paksi = B.bhg("paksiStereng"), R = [];
    [1, -1].forEach(s => {
      const pos = B.kumpulan(rodaB, { x: s * 0.95, y: 0.36 });
      const toe = B.kumpulan(pos), cam = B.kumpulan(toe);
      const w = roda(B, rodaB, 0.36, 0.24, {}); cam.add(w); w.rotation.y = Math.PI / 2;
      B.kotak(0.012, 0.95, 0.012, W.dakwat, garis, { x: s * 0.95, y: 0.47, legap: 0.6 });
      B.kotak(0.012, 0.012, 1.3, W.dakwat, garis, { x: s * 0.95, y: 0.005, legap: 0.6 });
      const satah = B.kotak(0.01, 0.95, 0.01, W.merah, cam, { y: 0.1 });
      const pk = B.kumpulan(paksi, { x: s * 0.95, y: 0.36 }); const batang = B.sil(0.018, 1.05, W.oren, pk, {});
      R.push({ s, toe, cam, pk, satah });
    });
    const t0 = { c: 0, t: 0, k: 0 };
    return {
      kitar: 720, kamera: { th: 0.35, ph: 1.2, jarak: 0.85 },
      lukis(theta, dt, k) {
        const m = k.mod || "lurus", E = 8 * D2R;
        const sas = { c: m === "camberPositif" ? E : m === "camberNegatif" ? -E : 0, t: m === "toeIn" ? E : m === "toeOut" ? -E : 0, k: m === "caster" ? 2 * E : 0 };
        t0.c = ikut(t0.c, sas.c, dt, 4); t0.t = ikut(t0.t, sas.t, dt, 4); t0.k = ikut(t0.k, sas.k, dt, 4);
        R.forEach(r => {
          r.toe.rotation.y = -r.s * t0.t;           // toe: depan roda ke dalam
          r.cam.rotation.z = -r.s * t0.c;           // camber: atas roda ke luar (positif)
          r.cam.children.forEach(c => { if (c !== r.satah && c.rotation) c.rotation.z = -theta * D2R * 2; });
          r.pk.rotation.set(-t0.k, 0, -r.s * t0.c * 0.5);
        });
        const nama = { lurus: ["Roda selari", "Rujukan: garis hitam"], camberPositif: ["Camber positif", "Atas roda condong ke luar"], camberNegatif: ["Camber negatif", "Atas roda condong ke dalam"], toeIn: ["Toe-in", "Hadapan roda menghala ke dalam"], toeOut: ["Toe-out", "Hadapan roda menghala ke luar"], caster: ["Caster", "Paksi stereng condong ke belakang"] }[m];
        return { lencana: nama[0], sub: nama[1] + " · sudut dibesarkan supaya jelas" };
      }
    };
  };

  /* ================= BREK CAKERA & HIDRAULIK ================= */
  A.cakera = function (B) {
    const { W } = B;
    const pedal = B.bhg("pedal", B.akar, { x: -1.85, y: 0.95 });
    const lengan = B.kumpulan(pedal); B.kotak(0.04, 0.7, 0.04, 0x6E778C, lengan, { y: -0.35 }); B.kotak(0.2, 0.08, 0.26, 0x2C3040, lengan, { y: -0.7, x: 0.03 });
    const tolak = B.kumpulan(pedal); silX(B, 0.012, 0.35, 0x8E97AA, tolak, { x: 0.18, y: -0.22 });
    const pg = B.bhg("penggalak", B.akar, { x: -1.35, y: 0.75 }); silX(B, 0.3, 0.3, 0x3A4157, pg, {}); silX(B, 0.31, 0.04, 0x596178, pg, { x: 0.12 });
    const si = B.bhg("silinderInduk", B.akar, { x: -0.95, y: 0.75 }); silX(B, 0.07, 0.42, 0xC8CDD8, si, { legap: 0.55 });
    const ombohSI = silX(B, 0.065, 0.08, W.oren, si, { x: -0.12 });
    const tk = B.bhg("takungan", B.akar, { x: -0.95, y: 0.98 }); B.kotak(0.32, 0.18, 0.18, 0xFFFFFF, tk, { legap: 0.45 }); B.kotak(0.3, 0.1, 0.16, 0xD9A441, tk, { y: -0.03, legap: 0.8 });
    const pb = B.bhg("paipBrek");
    const lk = B.lengkung([[-0.74, 0.75, 0], [-0.4, 0.75, 0.1], [0.1, 1.15, 0.2], [0.75, 1.2, 0.25], [1.0, 1.02, 0.12]]);
    B.paip(lk, 0.018, 0xC98048, pb, {});
    const ck = B.bhg("cakera", B.akar, { x: 1.0, y: 0.45 }); const ckP = B.kumpulan(ck);
    silZ(B, 0.48, 0.035, 0xB8C0CF, ckP, { z: 0.035, logam: 0.6, kasar: 0.35 }); silZ(B, 0.48, 0.035, 0xB8C0CF, ckP, { z: -0.035, logam: 0.6, kasar: 0.35 });
    for (let i = 0; i < 18; i++) B.kotak(0.015, 0.3, 0.04, 0x8E97AA, ckP, { rz: i / 18 * Math.PI * 2 }).geometry.translate(0, 0.33, 0);
    silZ(B, 0.16, 0.18, 0x9DA5B7, ckP, { z: 0.06 }); for (let i = 0; i < 5; i++) silZ(B, 0.018, 0.06, 0x596178, ckP, { x: 0.1 * Math.cos(i * 1.2566), y: 0.1 * Math.sin(i * 1.2566), z: 0.16 });
    const ang = B.bhg("angkup", B.akar, { x: 1.0, y: 0.45 });
    const badanA = B.kotak(0.34, 0.16, 0.3, W.merah, ang, { y: 0.44, z: 0, legap: 0.85 });
    const pad = B.bhg("pad"), padM = [];
    [1, -1].forEach(s => { padM.push(B.kotak(0.3, 0.11, 0.028, 0x7C5A44, pad, { x: 1.0, y: 0.89, z: s * 0.07 })); });
    const ombohA = silZ(B, 0.05, 0.06, 0xC8CDD8, ang, { y: 0.44, z: 0.12 });
    const z1 = B.zarah(lk, 18, 0xE07A2E, B.akar, { saiz: 0.02 });
    let s = 0, w = 9, t = 0, tekan = 0, panas = 0;
    return {
      kitar: 720, kamera: { th: 0.45, ph: 1.15, jarak: 0.82 },
      lukis(theta, dt, k) {
        t += dt;
        const sas = k.tekan ?? (Math.sin(t * 0.9) > 0.25 ? 1 : 0);
        tekan = ikut(tekan, sas, dt, 6);
        lengan.rotation.z = -tekan * 0.25; tolak.position.x = tekan * 0.05;
        ombohSI.position.x = -0.12 + tekan * 0.12;
        padM.forEach((p, i) => p.position.z = (i ? -1 : 1) * (0.07 - tekan * 0.015));
        ombohA.position.z = 0.12 - tekan * 0.015;
        w = ikut(w, tekan > 0.5 ? 1.5 : 9, dt, tekan > 0.5 ? 1.2 : 0.6); s += w * dt; ckP.rotation.z = -s;
        panas = ikut(panas, tekan > 0.5 ? 1 : 0, dt, 0.5);
        ckP.children.slice(0, 2).forEach(m => { m.material.emissive.set(0xFF5A1F); m.material.emissiveIntensity = panas * 0.3; });
        z1.kemas(t * (0.2 + tekan * 0.6), tekan > 0.1, 0.6 + tekan * 0.6);
        return { lencana: tekan > 0.5 ? "Pedal ditekan: pad mengapit cakera" : "Pedal dilepaskan", sub: `Tekanan hidraulik ${Math.round(tekan * 80)} bar (anggaran)` };
      }
    };
  };

  /* ================= BREK GELENDONG ================= */
  A.gelendong = function (B) {
    const { W } = B;
    const plat = B.bhg("plat"); silZ(B, 0.5, 0.03, 0x8E97AA, plat, { z: -0.17 });
    const gel = B.bhg("gelendong"); const gelP = B.kumpulan(gel);
    silZ(B, 0.52, 0.32, 0xB8C0CF, gelP, { buka: true, legap: 0.35, logam: 0.5 }); silZ(B, 0.52, 0.03, 0xB8C0CF, gelP, { z: 0.16, legap: 0.25 });
    for (let i = 0; i < 5; i++) silZ(B, 0.02, 0.05, 0x596178, gelP, { x: 0.12 * Math.cos(i * 1.2566), y: 0.12 * Math.sin(i * 1.2566), z: 0.19 });
    const kasut = B.bhg("kasut"), K = [];
    [1, -1].forEach(s => {
      const pivot = B.kumpulan(kasut, { x: s * 0.06, y: -0.36 });
      const shape = []; for (let i = 0; i <= 20; i++) { const a = -Math.PI / 2 + s * (0.25 + i / 20 * 2.55); shape.push([0.47 * Math.cos(a) - s * 0.06, 0.47 * Math.sin(a) + 0.36]); }
      for (let i = 20; i >= 0; i--) { const a = -Math.PI / 2 + s * (0.25 + i / 20 * 2.55); shape.push([0.41 * Math.cos(a) - s * 0.06, 0.41 * Math.sin(a) + 0.36]); }
      B.ekstrud(shape, 0.14, 0x7C5A44, pivot, {});
      const sh2 = shape.map(([x, y]) => { const dx = x + s * 0.06, dy = y - 0.36, r = Math.hypot(dx, dy), f = r > 0.44 ? 0.405 / r : 0.38 / r; return [dx * f - s * 0.06, dy * f + 0.36]; });
      B.ekstrud(sh2, 0.1, 0x9DA5B7, pivot, {});
      K.push({ s, pivot });
    });
    const sr = B.bhg("silinderRoda", B.akar, { y: 0.36 }); silX(B, 0.05, 0.26, 0xC8CDD8, sr, {});
    const omb = [silX(B, 0.045, 0.05, W.merah, sr, { x: 0.1 }), silX(B, 0.045, 0.05, W.merah, sr, { x: -0.1 })];
    const spr = B.bhg("springBalik"); const sp = B.spring(0.025, 10, 0.006, W.kuning, spr, { y: 0.25, rz: Math.PI / 2, x: 0.25 });
    const pel = B.bhg("pelaras", B.akar, { y: -0.3 }); silX(B, 0.03, 0.24, 0x596178, pel, {}); B.gear(14, 0.045, 0.03, W.oren, pel, { ry: Math.PI / 2 });
    const bt = B.bhg("brekTangan", B.akar, { x: 0.33, y: 0.0 }); const tuil = B.kumpulan(bt, { y: -0.25 });
    B.kotak(0.04, 0.5, 0.03, 0x3A4157, tuil, { y: 0.25, z: 0.09 });
    B.paip([[0.0, 0.0, 0.09], [0.05, -0.3, 0.2], [0.35, -0.55, 0.45]], 0.012, 0x6E778C, tuil, {});
    let s = 0, w = 6, tekan = 0, t = 0;
    return {
      kitar: 720, kamera: { th: 0.35, ph: 1.25, jarak: 0.95 },
      lukis(theta, dt, k) {
        t += dt; const sas = k.tangan ? 1 : k.tekan ?? (Math.sin(t * 0.9) > 0.25 ? 1 : 0); tekan = ikut(tekan, sas, dt, 6);
        tuil.rotation.z = k.tangan ? -tekan * 0.12 : 0;
        K.forEach(({ s: sg, pivot }) => pivot.rotation.z = -sg * tekan * 0.05);
        omb[0].position.x = 0.1 + tekan * 0.025; omb[1].position.x = -0.1 - tekan * 0.025;
        sp.scale.y = 0.5 + tekan * 0.07; sp.position.x = 0.25 + tekan * 0.035;
        w = ikut(w, tekan > 0.5 ? 1 : 6, dt, tekan > 0.5 ? 1.2 : 0.6); s += w * dt; gelP.rotation.z = -s;
        return { lencana: tekan > 0.5 ? (k.tangan ? "Brek tangan: kabel menolak kasut" : "Kasut brek menekan gelendong") : "Spring menarik kasut kembali", sub: k.tangan ? "Tanpa minyak brek: kabel dan tuil sahaja" : "Silinder roda menolak kedua-dua kasut keluar" };
      }
    };
  };

  /* ================= ABS ================= */
  A.abs = function (B) {
    const { W } = B;
    const jalan = B.kumpulan(); B.kotak(1.4, 0.02, 3.2, 0x6E778C, jalan, { y: -0.01 });
    const jalur = []; for (let i = 0; i < 10; i++) jalur.push(B.kotak(0.08, 0.025, 0.18, 0xFFF1D1, jalan, { x: 0.45, y: 0.0, z: -1.5 + i * 0.33 }));
    const kesan = B.kotak(0.18, 0.024, 0.01, 0x1D2142, jalan, { y: 0.002, z: 0, legap: 0 });
    const rodaB = B.bhg("roda", B.akar, { y: 0.38, ry: Math.PI / 2 }); const rodaG = roda(B, rodaB, 0.38, 0.24, {});
    const cak = B.bhg("cakera", B.akar, { y: 0.38, x: -0.18, ry: Math.PI / 2 }); const cakG = B.kumpulan(cak); silZ(B, 0.22, 0.03, 0xB8C0CF, cakG, { logam: 0.6 });
    const ang = B.bhg("angkup", B.akar, { y: 0.6, x: -0.18 }); B.kotak(0.12, 0.12, 0.18, W.merah, ang, {});
    const gel = B.bhg("gelangPengesan", B.akar, { y: 0.38, x: -0.25, ry: Math.PI / 2 }); const gelG = B.gear(30, 0.15, 0.03, 0x8E97AA, gel, { lubang: 0.09 });
    const sen = B.bhg("sensorLaju", B.akar, { x: -0.27, y: 0.58 }); B.sil(0.025, 0.12, 0x1D2142, sen, {}); B.sil(0.012, 0.04, W.biru, sen, { y: -0.07 });
    const mod = B.bhg("modulatorABS", B.akar, { x: -0.95, y: 0.75, z: -0.3 }); B.kotak(0.36, 0.26, 0.3, 0x8E97AA, mod, {}); const injap = []; for (let i = 0; i < 4; i++) injap.push(B.sil(0.03, 0.08, W.kuning, mod, { x: -0.12 + i * 0.08, y: 0.17 }));
    const ecu = B.bhg("ecu", B.akar, { x: -0.95, y: 1.0, z: -0.3 }); B.kotak(0.3, 0.07, 0.24, 0x1D2142, ecu, {});
    const lkP = B.lengkung([[-0.77, 0.75, -0.3], [-0.5, 0.85, -0.1], [-0.25, 0.75, 0.0], [-0.18, 0.66, 0.0]]); B.paip(lkP, 0.014, 0xC98048, mod, {});
    const lkS = B.lengkung([[-0.27, 0.64, 0], [-0.5, 1.05, -0.1], [-0.8, 1.0, -0.3]]); B.paip(lkS, 0.008, W.biru, sen, {});
    const zP = B.zarah(lkP, 10, 0xC98048, B.akar, { saiz: 0.025 }), zS = B.zarah(lkS, 4, 0x00B7CD, B.akar, { saiz: 0.018 });
    let t = 0, v = 1, wr = 1, s = 0, jarak = 0, fasa = 0, tekanan = 0;
    return {
      kitar: 720, kamera: { th: -0.95, ph: 1.15, jarak: 0.85 },
      lukis(theta, dt, k) {
        t += dt; const m = k.mod || "abs";
        fasa += dt; if (fasa > 5) { fasa = 0; v = 1; wr = 1; }
        const brek = fasa > 0.8;
        if (brek && v > 0) v = Math.max(0, v - dt * (m === "kunci" ? 0.22 : 0.3));
        if (!brek) { wr = v; tekanan = 0; }
        else if (m === "kunci") { wr = ikut(wr, 0, dt, 12); tekanan = 1; }
        else if (m === "biasa") { wr = v; tekanan = 0.5; }
        else { const nadi = (Math.sin(t * 30) + 1) / 2; tekanan = 0.4 + 0.6 * nadi; wr = ikut(wr, v * (0.8 + 0.15 * (1 - nadi)), dt, 15); }
        if (v <= 0) wr = 0;
        jarak += v * dt * 3;
        jalur.forEach((j, i) => { j.position.z = ((-1.5 + i * 0.33 - jarak) % 3.3 + 3.3) % 3.3 - 1.65; });
        s += wr * dt * 8; rodaG.rotation.z = -s; cakG.rotation.z = -s; gelG.rotation.z = -s;
        const gelincir = v > 0.05 && wr < v * 0.3; kesan.material.opacity = gelincir ? 0.8 : 0; kesan.scale.z = gelincir ? 80 : 1; kesan.position.z = gelincir ? -0.4 : 0;
        injap.forEach((p, i) => { p.material.emissive.set(0xFF9100); p.material.emissiveIntensity = m === "abs" && brek && v > 0 ? (Math.sin(t * 30 + i) > 0 ? 0.8 : 0) : 0; });
        zP.kemas(t * (m === "abs" ? 0.4 * Math.sin(t * 30) : 0.5), brek && v > 0); zS.kemas(t * 1.5, true);
        const kmh = Math.round(v * 60), rkmh = Math.round(wr * 60);
        return { lencana: `Kereta ${kmh} km/j · roda ${rkmh} km/j`, sub: gelincir ? "Roda terkunci: tayar menggelongsor, stereng tidak berkesan" : m === "abs" && brek && v > 0 ? "ABS melepaskan dan menekan semula brek beberapa kali sesaat" : brek ? "Membrek" : "Memandu" };
      }
    };
  };

  /* ================= SPRING & PENYERAP HENTAK ================= */
  A.suspensi = function (B) {
    const { W } = B;
    const jalan = B.kumpulan(); B.kotak(3.4, 0.04, 0.8, 0x6E778C, jalan, { y: -0.02 });
    const bonggol = B.sil(0.18, 0.7, 0xFFC83D, jalan, { rx: Math.PI / 2, y: -0.06, seg: 24 });
    const rodaB = B.bhg("roda"); const rodaG = roda(B, rodaB, 0.32, 0.24, {});
    const badan = B.bhg("badan"); B.kotak(1.3, 0.35, 0.9, 0x00B7CD, badan, {}); B.kotak(1.1, 0.25, 0.7, 0xD2F3F7, badan, { y: 0.28, legap: 0.8 });
    const spr = B.bhg("spring"); const sprM = B.spring(0.16, 7, 0.022, W.merah, spr, {});
    const pen = B.bhg("penyerapHentak"); const tiub = B.sil(0.07, 0.5, 0xFFFFFF, pen, { legap: 0.35 }); const rodP = B.sil(0.025, 0.5, 0xC8CDD8, pen, { logam: 0.7 });
    const minyak = B.sil(0.065, 0.44, W.minyak, pen, { legap: 0.55 });
    const omb = B.bhg("ombohPenyerap"); const ombM = B.sil(0.064, 0.04, 0x3A4157, omb, {});
    const zO = []; for (let i = 0; i < 3; i++) zO.push(B.bola(0.012, 0xFFF1D1, omb, { x: -0.03 + i * 0.03, tiadaFokus: true }));
    let yb = 0.95, vb = 0, xB = 2, t = 0, yw = 0.32, ywL = 0.32;
    return {
      kitar: 720, kamera: { th: 0.25, ph: 1.28, jarak: 0.9 },
      lukis(theta, dt, k) {
        t += dt; dt = Math.min(dt, 0.033);
        const lambat = k.perlahanSim ? 0.5 : 1;
        xB -= dt * 1.3 * lambat; if (xB < -1.8) xB = 1.8;
        bonggol.position.x = xB;
        const tinggi = Math.abs(xB) < 0.3 ? 0.16 * Math.cos(xB / 0.3 * Math.PI / 2) ** 2 : 0;
        ywL = yw; yw = 0.32 + tinggi; const vw = dt ? (yw - ywL) / dt : 0;
        const c = k.mod === "tanpa" ? 0.4 : 7.5, kk = 90, m = 1, rehat = 0.95;
        for (let i = 0; i < 4; i++) { const h = dt / 4; const a = (-kk * (yb - yw - (rehat - 0.32)) - c * (vb - vw)) / m; vb += a * h; yb += vb * h; }
        rodaB.position.y = yw; rodaG.rotation.z += dt * 4;
        badan.position.y = yb + 0.2;
        const atas = yb + 0.02, bawah = yw + 0.0, L = atas - bawah;
        sprM.position.y = bawah + 0.05; sprM.scale.y = L - 0.07;
        tiub.position.y = bawah + 0.3; minyak.position.y = bawah + 0.3;
        omb.position.y = Math.min(bawah + 0.5, atas - 0.18); rodP.position.y = (omb.position.y + atas) / 2; rodP.scale.y = (atas - omb.position.y) / 0.5;
        zO.forEach((z, i) => { z.position.y = Math.sin(t * 20 + i) * 0.02 * Math.min(1, Math.abs(vb - vw)); z.visible = Math.abs(vb - vw) > 0.05; });
        const goyang = Math.abs(yb - (yw + rehat - 0.32)) > 0.01;
        return { lencana: k.mod === "tanpa" ? "Tanpa penyerap hentak" : "Dengan penyerap hentak", sub: goyang ? (k.mod === "tanpa" ? "Badan terus melantun" : "Lantunan diredam dengan cepat") : "Badan stabil" };
      }
    };
  };

  /* ================= SUSPENSI MACPHERSON ================= */
  A.macpherson = function (B) {
    const { W } = B;
    const badan = B.kumpulan(); B.kotak(0.5, 0.25, 0.6, 0xE1E6EE, badan, { x: -0.55, y: 1.4, legap: 0.7 }); B.kotak(1.2, 0.12, 0.3, 0xD9DEE8, badan, { x: -0.6, y: 0.12, legap: 0.7 });
    const menara = B.bhg("menaraStrut", B.akar, { x: -0.35, y: 1.3 }); B.sil(0.13, 0.08, 0x3A4157, menara, {});
    const rodaB = B.bhg("roda"); const hub = B.kumpulan(rodaB); const w = roda(B, hub, 0.36, 0.24, {}); w.rotation.y = Math.PI / 2;
    const buku = B.bhg("buku"); const bukuG = B.kumpulan(buku); B.kotak(0.08, 0.38, 0.12, 0x596178, bukuG, { y: 0.02 }); B.kotak(0.06, 0.06, 0.22, 0x596178, bukuG, { y: -0.04, z: -0.13 });
    const strut = B.bhg("strut"); const tiub = B.sil(0.05, 1, 0xC8CDD8, strut, {}); const rodS = B.sil(0.02, 1, 0x9DA5B7, strut, {});
    const spr = B.spring(0.11, 6, 0.016, W.merah, strut, {}); const pinggan = B.sil(0.14, 0.02, 0x596178, strut, {});
    const lengan = B.bhg("lenganBawah"); const l1 = B.sil(0.025, 1, 0x6E778C, lengan, {}), l2 = B.sil(0.025, 1, 0x6E778C, lengan, {});
    const sb = B.bhg("sendiBebola"); const sbM = B.bola(0.04, W.oren, sb, {});
    const arb = B.bhg("barAntiGuling"); const arbB = B.sil(0.02, 1, W.biruTua, arb, {}), arbL = B.sil(0.012, 1, W.biruTua, arb, {});
    const ri = B.bhg("rodIkat"); const riM = B.sil(0.016, 1, 0x3A4157, ri, {});
    const P1 = new T.Vector3(-0.85, 0.12, 0.2), P2 = new T.Vector3(-0.85, 0.12, -0.25), TOP = new T.Vector3(-0.35, 1.3, 0);
    let t = 0, lan = 0, stg = 0;
    return {
      kitar: 720, kamera: { th: 0.75, ph: 1.15, jarak: 0.85 },
      lukis(theta, dt, k) {
        t += dt;
        lan = ikut(lan, k.lantun ? 0.14 * Math.sin(t * 2.2) : 0, dt, 6); stg = ikut(stg, k.stereng ? 0.4 * Math.sin(t * 1.1) : 0, dt, 5);
        const LA = 0.75, sud = Math.asin(T.MathUtils.clamp(lan / LA, -0.5, 0.5));
        const BJ = new T.Vector3(-0.85 + LA * Math.cos(sud), 0.12 + LA * Math.sin(sud), 0);
        sbM.position.copy(BJ); antara(l1, P1, BJ); antara(l2, P2, BJ);
        const tengah = BJ.clone().add(new T.Vector3(0.05, 0.25, 0));
        bukuG.position.copy(tengah); bukuG.rotation.y = stg;
        hub.position.set(BJ.x + 0.22, tengah.y, 0); hub.rotation.y = stg; w.rotation.z = -t * 3;
        const bawah = tengah.clone().add(new T.Vector3(0, 0.15, 0));
        const paksi = new T.Vector3().subVectors(TOP, bawah), Ls = paksi.length(); paksi.normalize();
        const tiubAtas = bawah.clone().addScaledVector(paksi, 0.55);
        antara(tiub, bawah, tiubAtas); antara(rodS, tiubAtas, TOP);
        const pgg = bawah.clone().addScaledVector(paksi, 0.42);
        pinggan.position.copy(pgg); pinggan.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), paksi);
        spr.position.copy(pgg); spr.quaternion.copy(pinggan.quaternion); spr.scale.y = pgg.distanceTo(TOP) - 0.06;
        const arbP = new T.Vector3(-0.75, 0.32, -0.45), hujung = new T.Vector3(BJ.x - 0.1, BJ.y + 0.1, -0.45);
        antara(arbB, new T.Vector3(-1.6, 0.32, -0.45), arbP); antara(arbL, hujung, bawah.clone().add(new T.Vector3(-0.03, 0.15, -0.05)));
        antara(riM, new T.Vector3(-1.0, 0.3, -0.3), tengah.clone().add(new T.Vector3(-0.22 * Math.sin(stg), -0.04, -0.24 * Math.cos(stg))));
        return { lencana: k.lantun ? "Roda melantun" : k.stereng ? "Roda dipusing" : "Suspensi MacPherson", sub: k.lantun ? "Strut memendek, lengan bawah berayun" : k.stereng ? "Strut berpusing bersama buku stereng" : "Strut = spring + penyerap hentak" };
      }
    };
  };

  /* ================= LAPISAN TAYAR ================= */
  A.tayar = function (B) {
    const { W } = B;
    const akarT = B.kumpulan(B.akar, { y: 0.95 }); const putar = B.kumpulan(akarT, { rx: Math.PI / 2 });
    const PHI0 = 0.35, PHI = Math.PI * 2 - 0.9;
    function lathe(id, profil, warna, o = {}) {
      const g = B.bhg(id, putar);
      const geo = new T.LatheGeometry(profil.map(([r, y]) => new T.Vector2(r, y)), 96, PHI0, PHI);
      B.mesh(geo, warna, g, Object.assign({ duaMuka: true, kasar: 0.85 }, o));
      // muka keratan pada dua hujung
      [PHI0, PHI0 + PHI].forEach(a => {
        const sh = new T.Shape(); profil.forEach(([r, y], i) => i ? sh.lineTo(r, y) : sh.moveTo(r, y));
        const m = B.mesh(new T.ShapeGeometry(sh), warna, g, Object.assign({ duaMuka: true, kasar: 0.9 }, o));
        m.rotation.set(0, a - Math.PI / 2, 0);
      });
      return g;
    }
    const W2 = 0.24;
    lathe("bunga", [[0.86, -W2], [0.96, -W2 + 0.02], [0.965, 0], [0.96, W2 - 0.02], [0.86, W2], [0.86, -W2]], 0x2C3040);
    lathe("taliPinggang", [[0.835, -W2 + 0.02], [0.857, -W2 + 0.02], [0.857, W2 - 0.02], [0.835, W2 - 0.02], [0.835, -W2 + 0.02]], 0xB8C0CF, { logam: 0.7, kasar: 0.3 });
    lathe("lapisBadan", [[0.6, -W2 + 0.025], [0.72, -W2 - 0.005], [0.82, -W2 + 0.01], [0.83, 0], [0.82, W2 - 0.01], [0.72, W2 + 0.005], [0.6, W2 - 0.025], [0.6, W2 - 0.045], [0.71, W2 - 0.015], [0.805, W2 - 0.03], [0.81, 0], [0.805, -W2 + 0.03], [0.71, -W2 + 0.015], [0.6, -W2 + 0.045], [0.6, -W2 + 0.025]], 0xFFC83D);
    lathe("dindingSisi", [[0.6, -W2 + 0.005], [0.72, -W2 - 0.035], [0.86, -W2 - 0.005], [0.86, -W2 + 0.01], [0.72, -W2 - 0.008], [0.6, -W2 + 0.025], [0.6, -W2 + 0.005]], 0x3A4157);
    lathe("dindingSisi", [[0.6, W2 - 0.005], [0.72, W2 + 0.035], [0.86, W2 + 0.005], [0.86, W2 - 0.01], [0.72, W2 + 0.008], [0.6, W2 - 0.025], [0.6, W2 - 0.005]], 0x3A4157);
    const manik = B.bhg("manik", putar); [-1, 1].forEach(s => B.torus(0.6, 0.022, 0xC98048, manik, { y: s * (W2 - 0.03), logam: 0.7, arka: PHI }).rotation.set(Math.PI / 2, 0, Math.PI / 2 - PHI0 - PHI));
    lathe("rim", [[0.3, -0.2], [0.56, -0.2], [0.6, -W2 - 0.02], [0.62, -W2 - 0.02], [0.6, -W2 + 0.03], [0.5, -0.06], [0.5, 0.06], [0.6, W2 - 0.03], [0.62, W2 + 0.02], [0.6, W2 + 0.02], [0.56, 0.2], [0.3, 0.2]], 0xC8CDD8, { logam: 0.6, kasar: 0.35 });
    const alur = B.kumpulan(B.bahagian.bunga);
    [-0.1, 0, 0.1].forEach(y => { const m = B.mesh(new T.TorusGeometry(0.962, 0.012, 6, 96, PHI), 0x1D2142, alur, {}); m.rotation.set(Math.PI / 2, 0, Math.PI / 2 - PHI0 - PHI); m.position.y = y; });
    let t = 0;
    return {
      kitar: 720, kamera: { th: 0.65, ph: 1.2, jarak: 0.95 },
      lukis(theta, dt, k) {
        t += dt; putar.rotation.y = k.diam ? putar.rotation.y : t * 0.25;
        return { lencana: "Keratan tayar radial", sub: "Satu bahagian dipotong untuk menunjukkan lapisan" };
      }
    };
  };
})();
