/* =========================================================
   Deruman — adegan 3D Bab 4 (Transmisi) & Bab 5 (Pacuan)
   klac, gearManual, planet, cvt, aci, pembeza, cv
   ========================================================= */
(function () {
  "use strict";
  const A = window.ADEGAN3D, T = window.THREE;
  const D2R = Math.PI / 180;
  const X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), Z = new T.Vector3(0, 0, 1);
  const lerp = (a, b, t) => a + (b - a) * t;
  const ikut = (cur, sasar, dt, k = 5) => cur + (sasar - cur) * Math.min(1, dt * k || 1);
  /* Silinder sepanjang paksi x */
  const silX = (B, r, h, w, g, o = {}) => B.sil(r, h, w, g, Object.assign({ rz: Math.PI / 2 }, o));
  /* Gear sepanjang paksi x (gear() asalnya pada satah XY) */
  const gearX = (B, n, r, t, w, g, o = {}) => B.gear(n, r, t, w, g, Object.assign({ ry: Math.PI / 2 }, o));
  /* Gear dalaman (gelang) */
  function gearGelang(B, n, rDalam, rLuar, tebal, warna, induk, o = {}) {
    const s = new T.Shape(); s.absarc(0, 0, rLuar, 0, Math.PI * 2, false);
    const h = new T.Path(), d = 0.035;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, da = Math.PI * 2 / n;
      [[a0, rDalam + d], [a0 + da * 0.18, rDalam], [a0 + da * 0.5, rDalam], [a0 + da * 0.68, rDalam + d]].forEach(([a, rr], k) => { const x = rr * Math.cos(a), y = rr * Math.sin(a); (i === 0 && k === 0) ? h.moveTo(x, y) : h.lineTo(x, y); });
    }
    h.closePath(); s.holes.push(h);
    const g = new T.ExtrudeGeometry(s, { depth: tebal, bevelEnabled: false, curveSegments: 48 }); g.translate(0, 0, -tebal / 2);
    return B.mesh(g, warna, induk, Object.assign({ logam: 0.45, kasar: 0.4 }, o));
  }
  /* Roda kenderaan (paksi putaran = z setempat) */
  function roda(B, induk, r = 0.32, lebar = 0.22, o = {}) {
    const g = B.kumpulan(induk, o);
    B.torus(r - 0.08, 0.09, 0x2C3040, g, { kasar: 0.9, s: 1 }).scale.set(1, 1, lebar / 0.18);
    B.sil(r - 0.1, lebar * 0.8, 0xC8CDD8, g, { rx: Math.PI / 2, logam: 0.6 });
    for (let i = 0; i < 5; i++) B.kotak(0.05, r - 0.1, lebar * 0.82, 0x8E97AA, g, { rz: i / 5 * Math.PI * 2 }).geometry.translate(0, (r - 0.1) / 2, 0);
    B.kotak(0.06, 0.02, lebar + 0.01, 0xFF9100, g, { y: r - 0.005 });
    return g;
  }

  /* ================= KLAC ================= */
  A.klac = function (B) {
    const { W } = B;
    const enjin = B.bhg("enjin");
    B.blokKerat(0.9, 1.1, 1.0, [], 0xE1E6EE, enjin, { x: -1.35, y: -0.5 });
    silX(B, 0.12, 0.5, W.logam2, enjin, { x: -0.95 });
    const rt = B.bhg("rodaTenaga", B.akar, { x: -0.72 });
    const rtP = B.kumpulan(rt);
    silX(B, 0.62, 0.12, 0x9DA5B7, rtP, { logam: 0.55 }); gearX(B, 64, 0.66, 0.06, 0xB8C0CF, rtP, { lubang: 0.6, dalam: 0.03 });
    const pen = B.bhg("penutupKlac", B.akar, { x: -0.48 });
    const penP = B.kumpulan(pen);
    silX(B, 0.6, 0.2, 0x8E97AA, penP, { buka: true, mula: 0, panjang: Math.PI * 1.25, legap: 0.7 });
    const cak = B.bhg("cakeraKlac", B.akar, { x: -0.63 });
    const cakP = B.kumpulan(cak);
    silX(B, 0.5, 0.03, 0x9DA5B7, cakP, {});
    const lapik = [silX(B, 0.5, 0.012, 0xC9A27A, cakP, { x: -0.022, r2: 0.5, kasar: 0.95 }), silX(B, 0.5, 0.012, 0xC9A27A, cakP, { x: 0.022, kasar: 0.95 })];
    silX(B, 0.12, 0.08, 0x6E778C, cakP, {});
    for (let i = 0; i < 6; i++) B.spring(0.025, 4, 0.006, 0x3A4157, cakP, { rz: Math.PI / 2, y: 0.18 * Math.cos(i * 1.047), z: 0.18 * Math.sin(i * 1.047), x: -0.05 }).scale.set(1, 0.1, 1);
    const plat = B.bhg("platTekanan", B.akar, { x: -0.56 });
    const platP = B.kumpulan(plat); silX(B, 0.52, 0.07, 0xB8C0CF, platP, { logam: 0.55 }); silX(B, 0.25, 0.08, 0xFFF1D1, platP, { legap: 0 });
    const spr = B.bhg("springDiafragma", B.akar, { x: -0.43 });
    const sprP = B.kumpulan(spr), jari = [];
    for (let i = 0; i < 16; i++) { const j = B.kumpulan(sprP, { rx: i / 16 * Math.PI * 2 }); const m = B.kotak(0.015, 0.34, 0.07, 0xFFC83D, j, {}); m.geometry.translate(0, 0.25, 0); jari.push(j); }
    const galas = B.bhg("galasPelepas", B.akar, { x: -0.25 });
    B.torus(0.1, 0.035, 0x3A4157, galas, { ry: Math.PI / 2 }); silX(B, 0.09, 0.12, 0x6E778C, galas, { x: 0.06 });
    const garpu = B.bhg("garpu", B.akar, { x: -0.18, y: -0.05 });
    const garpuP = B.kumpulan(garpu); B.kotak(0.05, 0.9, 0.06, 0x596178, garpuP, { y: 0.15, z: 0.16, rz: -0.25 });
    const aci = B.bhg("aciInput");
    const aciP = B.kumpulan(aci); silX(B, 0.05, 1.5, 0xA9B1C2, aciP, { x: 0.15, logam: 0.6 });
    const gb = B.bhg("kotakGear"); B.blokKerat(0.7, 1.0, 0.9, [], 0xD9DEE8, gb, { x: 0.65, y: -0.45, legap: 0.55 });
    const pedal = B.bhg("pedal", B.akar, { x: 0.1, y: 0.95, z: 0.55 });
    const pedalP = B.kumpulan(pedal); B.kotak(0.04, 0.5, 0.04, 0x6E778C, pedalP, { y: -0.25 }); B.kotak(0.18, 0.06, 0.24, 0x2C3040, pedalP, { y: -0.5, z: 0.03 });
    B.paip([[0, -0.05, 0], [-0.08, -0.15, -0.2], [-0.22, -0.33, -0.4]], 0.015, 0x3A4157, pedal);
    let sE = 0, sD = 0, w = 0, tekan = 0;
    return {
      kitar: 720, kamera: { th: 0.5, ph: 1.25, jarak: 0.8 },
      lukis(theta, dt, k) {
        const sasar = k.klac ?? 0; tekan = ikut(tekan, sasar, dt, 3);
        const ruang = tekan * 0.07;
        plat.position.x = -0.56 + ruang; spr.position.x = -0.43 + ruang * 0.2; galas.position.x = -0.25 - tekan * 0.07;
        jari.forEach(j => j.children[0].rotation.z = -tekan * 0.25);
        garpuP.rotation.z = tekan * 0.2; pedalP.rotation.x = tekan * 0.6;
        cak.position.x = -0.63 + ruang * 0.4;
        const wE = 7, gelincir = tekan < 0.25 ? 0 : tekan > 0.8 ? 1 : (tekan - 0.25) / 0.55;
        w = ikut(w, wE * (1 - gelincir), dt, tekan > 0.8 ? 1.2 : 4);
        sE += wE * dt; sD += w * dt;
        [rtP, penP, platP, sprP].forEach(g => g.rotation.x = sE); cakP.rotation.x = sD; aciP.rotation.x = sD;
        const panas = tekan > 0.3 && tekan < 0.8;
        lapik.forEach(l => { l.material.emissive.set(0xFF6A00); l.material.emissiveIntensity = panas ? 0.5 : 0; });
        return { lencana: tekan < 0.25 ? "Klac bertaut" : tekan > 0.8 ? "Klac bebas (pedal ditekan)" : "Separuh klac: menggelincir", sub: `Enjin ${Math.round(wE / 7 * 2000)} rpm · aci input ${Math.round(w / 7 * 2000)} rpm` };
      }
    };
  };

  /* ================= KOTAK GEAR MANUAL ================= */
  A.gearManual = function (B) {
    const { W } = B;
    const YO = 0.5, CI = 0.3, RI = 0.2;
    const PAS = { "1": [0.12, 0.33, 0.17, "12"], "2": [-0.25, 0.29, 0.21, "12"], "3": [-0.6, 0.24, 0.26, "34"], "5": [0.45, 0.17, 0.33, "5R"] };
    const SYN = { "34": -0.82, "12": -0.065, "5R": 0.625 };
    const kes = B.bhg("kotakGear"); B.blokKerat(2.4, 1.3, 1.25, [], 0xE3E7EF, kes, { x: -0.05, y: -0.45, legap: 0.35, kerat: false });
    const inp = B.bhg("aciInput"); const inpP = B.kumpulan(inp, { y: YO });
    silX(B, 0.05, 0.7, 0xA9B1C2, inpP, { x: -1.25 }); const gIn = gearX(B, 20, RI, 0.1, 0x7FD4E0, inpP, { x: -1.0, lubang: 0.03 });
    const law = B.bhg("aciLawan"); const lawP = B.kumpulan(law);
    silX(B, 0.045, 2.0, 0xA9B1C2, lawP, { x: -0.1 }); gearX(B, 30, CI, 0.1, 0x9DA5B7, lawP, { x: -1.0, lubang: 0.03 });
    const out = B.bhg("aciOutput"); const outP = B.kumpulan(out, { y: YO });
    silX(B, 0.045, 2.0, 0xA9B1C2, outP, { x: 0.15 });
    const gOut = B.bhg("gearOutput"), gearO = {}, gearC = {};
    Object.entries(PAS).forEach(([n, [x, ro, rc]]) => {
      const g = B.kumpulan(gOut, { y: YO }); gearX(B, Math.round(ro * 100), ro, 0.1, 0x9FE3EE, g, { x, lubang: 0.04 }); gearO[n] = g;
      gearC[n] = gearX(B, Math.round(rc * 100), rc, 0.1, 0x9DA5B7, lawP, { x, lubang: 0.03 });
    });
    const xR = 0.82, gR = B.kumpulan(gOut, { y: YO }); gearX(B, 30, 0.3, 0.1, 0xF4B3A6, gR, { x: xR, lubang: 0.04 }); gearO.R = gR;
    gearC.R = gearX(B, 13, 0.13, 0.1, 0x9DA5B7, lawP, { x: xR, lubang: 0.02 });
    const idl = B.bhg("gearPengantara"); const idlP = B.kumpulan(idl, { x: xR, y: 0.143, z: 0.18 }); gearX(B, 10, 0.1, 0.1, 0xFF9100, idlP, { lubang: 0.02 });
    const syn = B.bhg("penyegerak"), sel = {};
    Object.entries(SYN).forEach(([id, x]) => { const g = B.kumpulan(syn, { x, y: YO }); silX(B, 0.16, 0.1, 0xFFC83D, g, {}); B.torus(0.16, 0.02, 0xE9A21A, g, { ry: Math.PI / 2 }); sel[id] = g; });
    const tuil = B.bhg("tuil", B.akar, { x: -0.2, y: 1.05 });
    const tuilP = B.kumpulan(tuil); B.sil(0.025, 0.7, 0x3A4157, tuilP, { y: 0.35 }); B.bola(0.08, 0x2C3040, tuilP, { y: 0.72 });
    const NISBAH = { N: null, "4": 1 }, ARAH_TUIL = { N: [0, 0], "1": [-1, 1], "2": [-1, -1], "3": [0, 1], "4": [0, -1], "5": [1, 1], R: [1, -1] };
    ["1", "2", "3", "5"].forEach(n => NISBAH[n] = (CI / RI) * (PAS[n][1] / PAS[n][2])); NISBAH.R = -(CI / RI) * (0.3 / 0.13);
    let sIn = 0, sC = 0, sOut = 0, sG = {}, sI = 0, wOut = 0, kedudukan = { "34": 0, "12": 0, "5R": 0 }, tx = 0, tz = 0;
    Object.keys(gearO).forEach(n => sG[n] = 0);
    return {
      kitar: 720, kamera: { th: 0.6, ph: 1.12, jarak: 0.82 },
      lukis(theta, dt, k) {
        const gear = String(k.gear ?? "1");
        const wIn = 5, wC = -wIn * RI / CI;
        sIn += wIn * dt; sC += wC * dt;
        inpP.rotation.x = sIn; lawP.rotation.x = sC;
        Object.keys(PAS).forEach(n => { sG[n] += -wC * PAS[n][2] / PAS[n][1] * dt; gearO[n].rotation.x = sG[n]; });
        const wI = -wC * 0.13 / 0.1; sI += wI * dt; idlP.rotation.x = sI;
        sG.R += -wI * 0.1 / 0.3 * dt; gearO.R.rotation.x = sG.R;
        const r = NISBAH[gear]; wOut = ikut(wOut, r ? wIn / r : 0, dt, 3); sOut += wOut * dt; outP.rotation.x = sOut;
        const mahu = { "34": gear === "3" ? 1 : gear === "4" ? -1 : 0, "12": gear === "1" ? 1 : gear === "2" ? -1 : 0, "5R": gear === "5" ? -1 : gear === "R" ? 1 : 0 };
        Object.entries(sel).forEach(([id, g]) => { kedudukan[id] = ikut(kedudukan[id], mahu[id], dt, 6); g.position.x = SYN[id] + kedudukan[id] * 0.07; g.rotation.x = sOut; });
        const [ax, az] = ARAH_TUIL[gear] || [0, 0]; tx = ikut(tx, ax, dt, 6); tz = ikut(tz, az, dt, 6);
        tuilP.rotation.z = -tx * 0.3; tuilP.rotation.x = -tz * 0.3;
        Object.entries(gearO).forEach(([n, g]) => g.children.forEach(m => { if (m.material.emissive) { m.material.emissive.set(0xFF9100); m.material.emissiveIntensity = n === gear ? 0.45 : 0; } }));
        gIn.material.emissive.set(0xFF9100); gIn.material.emissiveIntensity = gear === "4" ? 0.45 : 0;
        const rpm = r ? Math.round(3000 / Math.abs(r) / 10) * 10 : 0;
        return { lencana: gear === "N" ? "Neutral: aci output tidak dipacu" : gear === "R" ? `Gear undur · nisbah ${Math.abs(r).toFixed(2)} : 1` : `Gear ${gear} · nisbah ${r.toFixed(2)} : 1`, sub: gear === "N" ? "Gear berputar bebas pada aci output" : `Enjin 3,000 rpm → aci output ${rpm.toLocaleString("ms-MY")} rpm${gear === "R" ? " (arah terbalik)" : ""}` };
      }
    };
  };

  /* ================= SET GEAR PLANET ================= */
  A.planet = function (B) {
    const { W } = B;
    const NS = 24, NP = 12, NR = 48, RS = 0.24, RP = 0.12, RR = 0.48;
    const mat = B.bhg("gearMatahari"); const matP = B.kumpulan(mat);
    B.gear(NS, RS, 0.16, W.kuning, matP, { lubang: 0.04 }); B.sil(0.04, 1.0, 0xA9B1C2, matP, { rx: Math.PI / 2, z: 0.45 });
    const bawa = B.bhg("pembawa"); const bawaP = B.kumpulan(bawa);
    B.sil(0.42, 0.03, 0x596178, bawaP, { rx: Math.PI / 2, z: -0.13, legap: 0.85 }); B.sil(0.08, 0.6, 0x6E778C, bawaP, { rx: Math.PI / 2, z: -0.45 });
    const pl = B.bhg("gearPlanet"), planet = [];
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * Math.PI * 2, g = B.kumpulan(bawaP, { x: (RS + RP) * Math.cos(a), y: (RS + RP) * Math.sin(a) });
      B.sil(0.025, 0.28, 0x3A4157, g, { rx: Math.PI / 2, z: -0.04 });
      const p = B.kumpulan(pl); B.gear(NP, RP, 0.14, W.biru, p, { lubang: 0.03 }); planet.push({ a, p });
    }
    const gel = B.bhg("gearGelang"); const gelP = B.kumpulan(gel);
    gearGelang(B, NR, RR, 0.6, 0.16, 0xC8CDD8, gelP, {});
    const band = B.bhg("brekBand"); const bandM = B.torus(0.635, 0.03, 0xDF301C, band, { arka: Math.PI * 1.8, rz: 0.3 }); bandM.scale.set(1, 1, 3);
    const kl = B.bhg("klacPegang", B.akar, { z: -0.62 });
    const klP = []; for (let i = 0; i < 4; i++) klP.push(B.sil(0.36, 0.02, i % 2 ? 0xC9A27A : 0x9DA5B7, kl, { rx: Math.PI / 2, z: i * 0.035 - 0.05 }));
    const MOD = {
      kurang: { teks: "Gear rendah: gelang dipegang", in: "s", tahan: "r" },
      terus: { teks: "Gear terus: semua berputar bersama", in: "s", kunci: true },
      od: { teks: "Overdrive: matahari dipegang", in: "c", tahan: "s" },
      undur: { teks: "Undur: pembawa dipegang", in: "s", tahan: "c" }
    };
    let ang = { s: 0, c: 0, r: 0 }, ws = 0, wc = 0, wr = 0, apit = 0, kunci = 0, tahanS = 0;
    return {
      kitar: 720, kamera: { th: 0.35, ph: 1.25, jarak: 0.95 },
      lukis(theta, dt, k) {
        const m = MOD[k.mod || "kurang"], w = 4;
        let s, c, r;
        if (m.kunci) { s = c = r = w; }
        else if (m.tahan === "r") { s = w; r = 0; c = s * NS / (NS + NR); }
        else if (m.tahan === "c") { s = w; c = 0; r = -s * NS / NR; }
        else { c = w; s = 0; r = c * (NS + NR) / NR; }
        ws = ikut(ws, s, dt, 3); wc = ikut(wc, c, dt, 3); wr = ikut(wr, r, dt, 3);
        ang.s += ws * dt; ang.c += wc * dt; ang.r += wr * dt;
        matP.rotation.z = -ang.s; bawaP.rotation.z = -ang.c; gelP.rotation.z = -ang.r;
        const wp = (wc * (RS + RP) - ws * RS) / RP;
        planet.forEach(P => { const a = P.a - ang.c; P.p.position.set((RS + RP) * Math.cos(a), (RS + RP) * Math.sin(a), 0); P.p.userData.s = (P.p.userData.s || 0) + wp * dt; P.p.rotation.z = -P.p.userData.s; });
        apit = ikut(apit, m.tahan === "r" ? 1 : 0, dt, 5); bandM.scale.set(1 - apit * 0.035, 1 - apit * 0.035, 3);
        bandM.material.emissive.set(0xFF9100); bandM.material.emissiveIntensity = apit * 0.5;
        kunci = ikut(kunci, m.tahan === "c" || m.kunci ? 1 : 0, dt, 5);
        klP.forEach((d, i) => { d.position.z = (i * 0.035 - 0.05) * (1 - kunci * 0.4); });
        const nisbah = { kurang: (NS + NR) / NS, terus: 1, od: NR / (NS + NR), undur: -NR / NS }[k.mod || "kurang"];
        return { lencana: m.teks, sub: `Nisbah ${Math.abs(nisbah).toFixed(2)} : 1${nisbah < 0 ? " (arah terbalik)" : ""}` };
      }
    };
  };

  /* ================= CVT ================= */
  A.cvt = function (B) {
    const { W } = B;
    const X1 = -0.62, X2 = 0.62, D = X2 - X1, RMIN = 0.12, RMAX = 0.36, LEBAR = 0.06;
    const panjang = (r1, r2) => { const f = Math.asin((r2 - r1) / D); return 2 * D * Math.cos(f) + r1 * (Math.PI - 2 * f) + r2 * (Math.PI + 2 * f); };
    const L0 = panjang(0.24, 0.24);
    const r2Bagi = r1 => { let lo = RMIN * 0.5, hi = RMAX * 1.5; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; panjang(r1, m) > L0 ? hi = m : lo = m; } return (lo + hi) / 2; };
    function takal(id, x) {
      const g = B.bhg(id, B.akar, { x }), sp = B.kumpulan(g);
      const tetap = B.sil(RMAX + 0.03, 0.14, 0xB8C0CF, sp, { r2: 0.05, rx: Math.PI / 2, logam: 0.6, kasar: 0.3 });
      const gerak = B.sil(0.05, 0.14, 0xD9DEE8, sp, { r2: RMAX + 0.03, rx: Math.PI / 2, logam: 0.6, kasar: 0.3, legap: 0.45 });
      B.sil(0.035, 1.0, 0x8E97AA, sp, { rx: Math.PI / 2, z: 0.0 });
      return { g, sp, tetap, gerak };
    }
    const P1 = takal("takalPemacu", X1), P2 = takal("takalDipacu", X2);
    const inp = B.bhg("aciInput"); B.sil(0.05, 0.6, 0x6E778C, inp, { rx: Math.PI / 2, x: X1, z: -0.7 });
    const out = B.bhg("aciOutput"); B.sil(0.05, 0.6, 0x6E778C, out, { rx: Math.PI / 2, x: X2, z: 0.7 });
    const tali = B.bhg("taliCVT");
    const N = 90, im = new T.InstancedMesh(new T.BoxGeometry(0.025, 0.035, LEBAR * 1.6), B.bahan(0x3A4157, { logam: 0.6, kasar: 0.35 }), N);
    tali.add(im); im.frustumCulled = false;
    const band = new T.InstancedMesh(new T.BoxGeometry(0.03, 0.008, LEBAR * 1.2), B.bahan(0xFFC83D, { logam: 0.5 }), N); tali.add(band); band.frustumCulled = false;
    const dummy = new T.Object3D();
    let r1 = 0.24, s = 0, a1 = 0, a2 = 0, t = 0;
    function titik(u, r1, r2, out) {
      const f = Math.asin((r2 - r1) / D), au = Math.PI / 2 + f;
      const seg = [r1 * (Math.PI - 2 * f), D * Math.cos(f), r2 * (Math.PI + 2 * f), D * Math.cos(f)], Lt = seg.reduce((a, b) => a + b, 0);
      let d = ((u % Lt) + Lt) % Lt;
      if (d < seg[0]) { const a = au + d / r1; out.set(X1 + r1 * Math.cos(a), r1 * Math.sin(a), Math.PI / 2 + a); return; } d -= seg[0];
      const al = au + Math.PI - 2 * f;
      if (d < seg[1]) { const p = d / seg[1]; const ax = X1 + r1 * Math.cos(al), ay = r1 * Math.sin(al), bx = X2 + r2 * Math.cos(al), by = r2 * Math.sin(al); out.set(lerp(ax, bx, p), lerp(ay, by, p), al + Math.PI / 2); return; } d -= seg[1];
      if (d < seg[2]) { const a = al + d / r2; out.set(X2 + r2 * Math.cos(a), r2 * Math.sin(a), Math.PI / 2 + a); return; } d -= seg[2];
      const p = d / seg[3]; const ax = X2 + r2 * Math.cos(au), ay = r2 * Math.sin(au), bx = X1 + r1 * Math.cos(au), by = r1 * Math.sin(au); out.set(lerp(ax, bx, p), lerp(ay, by, p), au + Math.PI / 2);
    }
    const v3 = new T.Vector3();
    return {
      kitar: 720, kamera: { th: 0.35, ph: 0.95, jarak: 0.9 },
      lukis(theta, dt, k) {
        t += dt;
        const sasar = k.nisbah === "rendah" ? RMIN : k.nisbah === "tinggi" ? 0.33 : k.nisbah === "tengah" ? 0.22 : 0.225 + 0.105 * Math.sin(t * 0.6);
        r1 = ikut(r1, sasar, dt, 2); const r2 = r2Bagi(r1);
        [[P1, r1], [P2, r2]].forEach(([P, r]) => { const c = 0.14 * (r - 0.05) / (RMAX - 0.02); P.tetap.position.z = -LEBAR / 2 - 0.07 + c; P.gerak.position.z = LEBAR / 2 + 0.07 - c; });
        const w1 = 6; s += w1 * r1 * dt; a1 += w1 * dt; a2 += w1 * r1 / r2 * dt;
        P1.sp.rotation.z = -a1; P2.sp.rotation.z = -a2;
        for (let i = 0; i < N; i++) {
          titik(-s + i * (L0 / N), r1, r2, v3);
          dummy.position.set(v3.x, v3.y, 0); dummy.rotation.set(0, 0, v3.z); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix);
          dummy.position.set(v3.x, v3.y, 0); dummy.updateMatrix(); band.setMatrixAt(i, dummy.matrix);
        }
        im.instanceMatrix.needsUpdate = true; band.instanceMatrix.needsUpdate = true;
        const n = r2 / r1;
        return { lencana: `Nisbah ${n.toFixed(2)} : 1`, sub: n > 1.6 ? "Seperti gear rendah: kuat memecut" : n < 0.8 ? "Seperti overdrive: jimat ketika laju" : "Nisbah pertengahan" };
      }
    };
  };

  /* ================= ACI PACUAN & SENDI UNIVERSAL ================= */
  A.aci = function (B) {
    const { W } = B;
    const GB = new T.Vector3(-1.25, 0.55, 0), DIFF0 = new T.Vector3(1.2, 0.3, 0);
    const kg = B.bhg("kotakGear", B.akar, { x: -1.75, y: 0.55 }); B.kotak(0.8, 0.55, 0.55, 0xD9DEE8, kg, {}); silX(B, 0.05, 0.3, 0xA9B1C2, kg, { x: 0.45 });
    const sg = B.bhg("sendiGelongsor", B.akar, { x: -1.22, y: 0.55 }); silX(B, 0.07, 0.24, 0x8E97AA, sg, {});
    for (let i = 0; i < 8; i++) silX(B, 0.072, 0.012, 0x596178, sg, { x: -0.1 + i * 0.03 });
    function yok(induk) {
      const g = B.kumpulan(induk);
      B.kotak(0.06, 0.24, 0.06, 0x9DA5B7, g, { x: -0.02 }); B.kotak(0.12, 0.04, 0.06, 0x9DA5B7, g, { x: 0.04, y: 0.12 }); B.kotak(0.12, 0.04, 0.06, 0x9DA5B7, g, { x: 0.04, y: -0.12 });
      return g;
    }
    const uj = B.bhg("sendiUniversal");
    const yA1 = B.kumpulan(uj), yA2 = B.kumpulan(uj), sA = B.kumpulan(uj), yB1 = B.kumpulan(uj), yB2 = B.kumpulan(uj), sB = B.kumpulan(uj);
    [yA1, yB1].forEach(g => yok(g)); [yA2, yB2].forEach(g => { const y = yok(g); y.rotation.y = Math.PI; });
    [sA, sB].forEach(g => { B.sil(0.025, 0.3, W.oren, g, {}); B.sil(0.025, 0.3, W.oren, g, { rz: Math.PI / 2 }); B.bola(0.045, 0xE9A21A, g, {}); });
    const aciG = B.bhg("aciPacuan"); const tiub = B.kumpulan(aciG);
    silX(B, 0.075, 1, 0xC8CDD8, tiub, { logam: 0.55 });
    const pem = B.bhg("pembeza"); const pemG = B.kumpulan(pem);
    B.bola(0.3, 0xB8C0CF, pemG, {}).scale.set(1, 1, 0.85); silX(B, 0.09, 0.3, 0x8E97AA, pemG, { x: -0.25 });
    const gand = B.bhg("aciGandar"); const gandG = B.kumpulan(gand);
    B.sil(0.07, 1.6, 0xA9B1C2, gandG, { rx: Math.PI / 2 });
    const rodaG = [roda(B, gandG, 0.38, 0.22, { z: 0.85 }), roda(B, gandG, 0.38, 0.22, { z: -0.85 })];
    const m4 = new T.Matrix4(), tmp = new T.Vector3(), Ab = new T.Vector3(), Bb = new T.Vector3(), C = new T.Vector3();
    const letakBasis = (o, x, y, p) => { C.crossVectors(x, y).normalize(); m4.makeBasis(x, y, C); o.quaternion.setFromRotationMatrix(m4); o.position.copy(p); };
    let psi = 0, t = 0, bounce = 0;
    return {
      kitar: 720, kamera: { th: 0.55, ph: 1.2, jarak: 0.82 },
      lukis(theta, dt, k) {
        t += dt; psi += 6 * dt;
        bounce = ikut(bounce, k.lantun ? 0.18 * Math.sin(t * 2.4) : 0, dt, 8);
        const diff = DIFF0.clone(); diff.y += bounce;
        pemG.position.copy(diff); gandG.position.copy(diff);
        rodaG.forEach(r => r.rotation.z = -psi * 0.3);
        const pA = GB.clone(), pB = diff.clone().add(new T.Vector3(-0.42, 0, 0));
        const ax = tmp.subVectors(pB, pA).normalize().clone();
        const panjangAci = pA.distanceTo(pB);
        // sendi A: yok gearbox pada paksi X
        Ab.set(0, Math.cos(psi), Math.sin(psi));
        Bb.crossVectors(ax, Ab).normalize();
        letakBasis(yA1, X.clone(), Ab.clone(), pA);
        letakBasis(sA, Ab.clone(), Bb.clone(), pA);
        letakBasis(yA2, ax.clone(), Bb.clone(), pA);
        // tiub aci
        letakBasis(tiub, ax.clone(), Bb.clone(), pA.clone().addScaledVector(ax, panjangAci / 2));
        tiub.scale.set(panjangAci - 0.16, 1, 1);
        // sendi B: aci -> pembeza (paksi X)
        const Bb2 = Bb.clone(); const Ab2 = new T.Vector3().crossVectors(X, Bb2).normalize();
        letakBasis(yB1, ax.clone(), Bb2.clone(), pB);
        letakBasis(sB, Bb2.clone(), Ab2.clone(), pB);
        letakBasis(yB2, X.clone(), Ab2.clone(), pB);
        sg.position.x = -1.22 + bounce * 0.05;
        const sudut = Math.round(Math.asin(Math.abs(ax.y)) / D2R);
        return { lencana: k.lantun ? "Gandar belakang melantun" : "Aci pacuan berputar", sub: `Sudut aci ${sudut}° · panjang ${(panjangAci * 100).toFixed(0)} cm (skala)` };
      }
    };
  };

  /* ================= PEMBEZA ================= */
  A.pembeza = function (B, cfg = {}) {
    const { W } = B;
    function bevel(r, n, w, induk, o) {
      const g = B.kumpulan(induk, o);
      B.sil(r * 0.55, r * 0.55, w, g, { r2: r, rx: Math.PI / 2, logam: 0.5, kasar: 0.4 });
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; B.kotak(0.022, 0.03, r * 0.5, w === 0 ? 0 : 0x7C869C, g, { x: Math.cos(a) * r * 0.82, y: Math.sin(a) * r * 0.82, z: r * 0.05, rz: a, rx: 0 }); }
      return g;
    }
    const pin = B.bhg("pinionPacu"); const pinP = B.kumpulan(pin, { x: -0.68 });
    silX(B, 0.05, 0.9, 0xA9B1C2, pinP, { x: -0.55 }); B.sil(0.07, 0.18, 0xFF9100, pinP, { r2: 0.15, rz: -Math.PI / 2, x: -0.02 });
    const mah = B.bhg("gearMahkota"), pemb = B.bhg("pembawaPembeza");
    const cage = B.kumpulan(pemb);
    const mahG = B.kumpulan(mah);
    B.gear(41, 0.55, 0.08, 0xFFC83D, mahG, { z: 0.0, lubang: 0.32, dalam: 0.04 });
    B.sil(0.36, 0.05, 0x9DA5B7, mahG, { rx: Math.PI / 2, buka: true });
    B.kotak(0.05, 0.62, 0.05, 0x596178, cage, { z: -0.0 }); B.torus(0.33, 0.02, 0x596178, cage, { ry: 0 });
    const lab = B.bhg("gearLabah"), spider = [];
    [1, -1].forEach(s => { const g = B.kumpulan(lab); B.sil(0.05, 0.1, 0x00B7CD, g, { r2: 0.1, y: 0 }); spider.push({ g, s }); });
    const sisi = B.bhg("gearSisi"), sisiG = [];
    [1, -1].forEach(s => { const g = B.kumpulan(sisi, { z: s * 0.17 }); B.sil(0.06, 0.1, 0x3BB273, g, { r2: 0.13, rx: s > 0 ? Math.PI / 2 : -Math.PI / 2 }); sisiG.push(g); });
    const gand = B.bhg("aciGandar"), gandG = [];
    [1, -1].forEach(s => { const g = B.kumpulan(gand); B.sil(0.04, 0.95, 0xA9B1C2, g, { rx: Math.PI / 2, z: s * 0.68 }); gandG.push(g); });
    const rodaB = B.bhg("roda"), rodaG = [roda(B, rodaB, 0.4, 0.24, { z: 1.22 }), roda(B, rodaB, 0.4, 0.24, { z: -1.22 })];
    const rumah = B.kumpulan(); B.bola(0.62, 0xD9DEE8, rumah, { legap: 0.18 }).scale.set(1, 1, 0.7);
    const lsd = !!cfg.lsd, pek = [];
    if (lsd) {
      const pk = B.bhg("pekKlac");
      [1, -1].forEach(s => { const g = B.kumpulan(pk, { z: s * 0.3 }); for (let i = 0; i < 6; i++) pek.push(B.sil(0.16, 0.014, i % 2 ? 0xC9A27A : 0x9DA5B7, g, { rx: Math.PI / 2, z: s * (i * 0.022 - 0.05) })); });
    }
    let aC = 0, aL = 0, aR = 0, aSp = 0, aP = 0, d = 0;
    return {
      kitar: 720, kamera: { th: 0.75, ph: 1.15, jarak: 0.9 },
      lukis(theta, dt, k) {
        const wc = 3;
        const sasar = k.belok === "kiri" ? 0.35 : k.belok === "kanan" ? -0.35 : k.belok === "licin" ? (lsd ? -0.2 : -1) : 0;
        d = ikut(d, sasar, dt, 2.5);
        const wL = wc * (1 - d), wR = wc * (1 + d); // z+ = kanan
        aC += wc * dt; aL += wL * dt; aR += wR * dt; aP += wc * (0.55 / 0.15) * dt;
        aSp += (wR - wL) / 2 * (0.13 / 0.1) * dt;
        mahG.rotation.z = -aC; cage.rotation.z = -aC; pinP.rotation.x = aP;
        spider.forEach(({ g, s }) => { const a = -aC + (s > 0 ? Math.PI / 2 : -Math.PI / 2); g.position.set(0.17 * Math.cos(a), 0.17 * Math.sin(a), 0); g.rotation.set(0, 0, a - Math.PI / 2); g.children[0].rotation.y = aSp * s; });
        sisiG[0].rotation.z = -aR; sisiG[1].rotation.z = -aL; gandG[0].rotation.z = -aR; gandG[1].rotation.z = -aL;
        rodaG[0].rotation.z = -aR; rodaG[1].rotation.z = -aL;
        const pr = Math.round(wR / wc * 100), pl = Math.round(wL / wc * 100);
        pek.forEach(p => { p.rotation.y = 0; if (p.material.emissive) { p.material.emissive.set(0xFF6A00); p.material.emissiveIntensity = Math.min(0.6, Math.abs(d) * (k.belok === "licin" ? 3 : 0.8)); } });
        return { lencana: Math.abs(d) < 0.03 ? "Jalan lurus: kedua-dua roda sama laju" : k.belok === "licin" ? (lsd ? "LSD: pek klac menghantar tork ke roda yang mencengkam" : "Satu roda tergelincir") : "Membelok: roda luar lebih laju", sub: `Roda kiri ${pl}% · roda kanan ${pr}% kelajuan pembawa` };
      }
    };
  };

  /* ================= SENDI CV (PACUAN RODA HADAPAN) ================= */
  A.cv = function (B) {
    const { W } = B;
    const tr = B.bhg("transaksel", B.akar, { y: 0.45 }); B.kotak(0.9, 0.6, 0.55, 0xD9DEE8, tr, {}); B.kotak(0.5, 0.35, 0.45, 0xC8CDD8, tr, { y: 0.45, x: -0.15 });
    const dal = B.bhg("sendiCVDalam"), luar = B.bhg("sendiCVLuar"), aciB = B.bhg("aciPacuan"), but = B.bhg("but"), rodaB = B.bhg("roda");
    const sisi = [1, -1].map(s => {
      const pIn = new T.Vector3(s * 0.55, 0.38, 0);
      const dG = B.kumpulan(dal, { x: pIn.x, y: pIn.y }); silX(B, 0.1, 0.14, 0x9DA5B7, dG, {});
      const tri = B.kumpulan(dG); for (let i = 0; i < 3; i++) B.sil(0.02, 0.16, W.oren, tri, { rx: i / 3 * Math.PI * 2, y: 0 }).geometry.translate(0, 0.08, 0);
      const lG = B.kumpulan(luar); B.bola(0.1, 0xB8C0CF, lG, { legap: 0.55 });
      const bola = B.kumpulan(lG); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; B.bola(0.03, W.kuning, bola, { y: 0.075 * Math.cos(a), z: 0.075 * Math.sin(a) }); }
      const aG = B.kumpulan(aciB); silX(B, 0.035, 1, 0xA9B1C2, aG, {});
      const b1 = B.kumpulan(but), b2 = B.kumpulan(but);
      [b1, b2].forEach(b => { for (let i = 0; i < 5; i++) B.torus(0.07 - i * 0.008, 0.02, 0x2C3040, b, { ry: Math.PI / 2, x: i * 0.03 }); });
      const hub = B.kumpulan(rodaB); const rd = roda(B, hub, 0.36, 0.24, { ry: 0 });
      return { s, pIn, dG, tri, lG, bola, aG, b1, b2, hub, rd };
    });
    const m4 = new T.Matrix4(), Cc = new T.Vector3();
    const letakBasis = (o, x, y, p) => { Cc.crossVectors(x, y).normalize(); m4.makeBasis(x, y, Cc); o.quaternion.setFromRotationMatrix(m4); o.position.copy(p); };
    let psi = 0, t = 0, stg = 0, lan = 0;
    return {
      kitar: 720, kamera: { th: 0.4, ph: 1.12, jarak: 0.9 },
      lukis(theta, dt, k) {
        t += dt; psi += 5 * dt;
        stg = ikut(stg, k.stereng ? 0.45 * Math.sin(t * 1.2) : 0, dt, 6);
        lan = ikut(lan, k.lantun ? 0.14 * Math.sin(t * 2.2) : 0, dt, 6);
        sisi.forEach(S => {
          const pOut = new T.Vector3(S.s * 1.25, 0.32 + lan * S.s, 0);
          const ax = new T.Vector3().subVectors(pOut, S.pIn).normalize().multiplyScalar(S.s);
          const L = S.pIn.distanceTo(pOut);
          const up = new T.Vector3(0, Math.cos(psi), Math.sin(psi)); const yv = up.clone().sub(ax.clone().multiplyScalar(up.dot(ax))).normalize();
          letakBasis(S.aG, ax, yv, S.pIn.clone().lerp(pOut, 0.5)); S.aG.scale.set(L - 0.12, 1, 1);
          S.tri.rotation.x = psi;
          letakBasis(S.lG, ax, yv, pOut);
          const keluar = new T.Vector3().subVectors(pOut, S.pIn).normalize();
          letakBasis(S.b1, keluar, yv, S.pIn.clone().addScaledVector(keluar, 0.08));
          letakBasis(S.b2, keluar.clone().negate(), yv, pOut.clone().addScaledVector(keluar, -0.08));
          S.hub.position.set(S.s * 1.45, pOut.y, 0); S.hub.rotation.set(0, Math.PI / 2 + stg, 0);
          S.rd.rotation.z = -psi * S.s;
        });
        return { lencana: k.stereng ? "Roda dipusing, kelajuan kekal" : k.lantun ? "Roda melantun, kelajuan kekal" : "Aci pacuan memacu roda hadapan", sub: "Sendi CV: halaju putaran sama walaupun bersudut" };
      }
    };
  };
})();
