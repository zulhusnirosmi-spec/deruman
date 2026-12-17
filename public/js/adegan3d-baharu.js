/* =========================================================
   Deruman — adegan 3D tambahan
   duaLejang, rotari, karburetor, distributor, penukarTork, dct,
   empatRoda, bebolaBeredar, wishbone, gandarHidup
   ========================================================= */
(function () {
  "use strict";
  const A = window.ADEGAN3D, T = window.THREE;
  const D2R = Math.PI / 180, mod = (a, n) => ((a % n) + n) % n;
  const ikut = (c, s, dt, k = 5) => c + (s - c) * Math.min(1, dt * k || 1);
  const silX = (B, r, h, w, g, o = {}) => B.sil(r, h, w, g, Object.assign({ rz: Math.PI / 2 }, o));
  const silZ = (B, r, h, w, g, o = {}) => B.sil(r, h, w, g, Object.assign({ rx: Math.PI / 2 }, o));
  const gearX = (B, n, r, t, w, g, o = {}) => B.gear(n, r, t, w, g, Object.assign({ ry: Math.PI / 2 }, o));
  function antara(o, a, b) { const d = new T.Vector3().subVectors(b, a), L = d.length(); o.position.copy(a).addScaledVector(d, 0.5); o.scale.set(1, L, 1); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); }
  function roda(B, induk, r = 0.34, lebar = 0.22, o = {}) {
    const g = B.kumpulan(induk, o);
    B.torus(r - 0.08, 0.09, 0x2C3040, g, { kasar: 0.9 }).scale.set(1, 1, lebar / 0.18);
    B.sil(r - 0.1, lebar * 0.8, 0xC8CDD8, g, { rx: Math.PI / 2, logam: 0.6 });
    for (let i = 0; i < 5; i++) B.kotak(0.05, r - 0.1, lebar * 0.82, 0x8E97AA, g, { rz: i / 5 * Math.PI * 2 }).geometry.translate(0, (r - 0.1) / 2, 0);
    B.kotak(0.06, 0.02, lebar + 0.01, 0xFF9100, g, { y: r - 0.005 });
    return g;
  }
  const GAS = { campuran: new T.Color(0x8FDDEA), mampat: new T.Color(0x5CCBE0), nyala: new T.Color(0xFFB020), panas: new T.Color(0xFF9100), ekzos: new T.Color(0xDF301C), kelabu: new T.Color(0xB9A9A6) };

  /* ================= ENJIN 2 LEJANG ================= */
  A.duaLejang = function (B) {
    const { W } = B;
    const RC = 0.22, L = 0.78, PT = 0.18, RB = 0.36, BUMBUNG = 1.24, EKZ = 0.98, PIN = 0.9;
    const top = a => RC * Math.cos(a * D2R) + Math.sqrt(L * L - Math.pow(RC * Math.sin(a * D2R), 2)) + PT;
    const blok = B.kumpulan();
    B.blokKerat(1.3, 1.2, BUMBUNG - 0.42, [{ x: 0, r: RB }], 0xE3E7EF, blok, { y: 0.42 });
    B.blokKerat(1.3, 1.2, 0.16, [], 0xD5DBE6, blok, { y: BUMBUNG });
    for (let i = 0; i < 6; i++) B.kotak(1.35, 0.025, 0.6, 0xC8CDD8, blok, { y: BUMBUNG + 0.2 + i * 0.05, z: -0.3 });
    const peti = B.bhg("kotakEngkol");
    B.blokKerat(1.35, 1.2, 0.87, [{ x: 0, r: 0.56 }], 0xD9DEE8, peti, { y: -0.45 });
    const isiPeti = B.sil(0.54, 0.6, 0x8FDDEA, peti, { rx: Math.PI / 2, y: 0.0, z: -0.3, legap: 0.25, tiadaFokus: true });
    // port ekzos (kanan) dan port pindah (kiri)
    const pe = B.bhg("portEkzos");
    B.kotak(0.24, EKZ - 0.84, 0.01, 0x2C3040, pe, { x: RB + 0.12, y: (EKZ + 0.84) / 2, z: 0.006 });
    const pp = B.bhg("portPindah");
    B.kotak(0.08, PIN - 0.78, 0.01, 0x2C3040, pp, { x: -RB - 0.04, y: (PIN + 0.78) / 2, z: 0.006 });
    const lkPindah = B.lengkung([[-0.3, -0.1, 0.05], [-0.48, 0.2, 0.05], [-0.5, 0.6, 0.05], [-0.45, 0.84, 0.05], [-0.3, 0.9, 0.05], [0.0, 1.05, 0.05]]);
    B.paip([[-0.3, -0.1, 0.02], [-0.48, 0.2, 0.02], [-0.5, 0.6, 0.02], [-0.42, 0.84, 0.02]], 0.05, 0x9FE3EE, pp, { legap: 0.4 });
    const paipE = B.bhg("paipEkzos");
    B.paip([[0.5, 0.91, 0], [0.75, 0.91, 0], [0.95, 0.85, 0]], 0.07, 0xB59A92, paipE, { legap: 0.6 });
    B.paip([[0.95, 0.85, 0], [1.3, 0.7, 0], [1.6, 0.45, 0]], 0.16, 0xB59A92, paipE, { legap: 0.45 });
    B.paip([[1.6, 0.45, 0], [1.75, 0.3, 0], [1.85, 0.0, 0]], 0.05, 0xB59A92, paipE, { legap: 0.6 });
    const lkEkz = B.lengkung([[0.05, 1.0, 0.05], [0.35, 0.92, 0.05], [0.75, 0.91, 0.05], [1.3, 0.7, 0.05], [1.75, 0.3, 0.05], [1.85, 0.0, 0.05]]);
    // injap buluh & karburetor kecil
    const reed = B.bhg("injapBuluh", B.akar, { x: -0.68, y: -0.05 });
    B.kotak(0.08, 0.26, 0.3, 0x596178, reed, {});
    const kelopak = [B.kotak(0.012, 0.22, 0.24, W.oren, reed, { x: 0.05 })];
    kelopak.forEach(k => k.geometry.translate(0, -0.11, 0)); kelopak[0].position.y = 0.11;
    B.paip([[-0.72, 0.1, 0], [-0.32, 0.05, 0], [-0.04, 0, 0]], 0.08, 0x9FE3EE, reed, { legap: 0.35 });
    B.kotak(0.22, 0.24, 0.24, 0x3A4157, reed, { x: -0.6, y: 0.08 });
    const lkMasuk = B.lengkung([[-1.45, 0.05, 0.05], [-1.0, 0.0, 0.05], [-0.68, -0.05, 0.05], [-0.4, -0.15, 0.05]]);
    // aci engkol, rod, omboh
    const engkol = B.bhg("aciEngkol"), putar = B.kumpulan(engkol);
    B.sil(0.09, 1.3, W.logam2, putar, { rx: Math.PI / 2, logam: 0.6 });
    [-0.13, 0.13].forEach(z => { const pts = []; for (let i = 0; i <= 20; i++) { const a = Math.PI + (i / 20 - 0.5) * 2.1; pts.push([0.36 * Math.sin(a), 0.36 * Math.cos(a)]); } pts.push([-0.09, RC + 0.06], [0.09, RC + 0.06]); B.ekstrud(pts, 0.06, 0xA9B1C2, putar, { z, logam: 0.55 }); });
    B.sil(0.075, 0.24, W.logam, putar, { rx: Math.PI / 2, y: RC });
    const rod = B.bhg("rod"); B.kotak(0.07, L - 0.16, 0.06, 0xB8C0CF, rod, { y: L / 2 }); B.sil(0.11, 0.08, 0xB8C0CF, rod, { rx: Math.PI / 2 }); B.sil(0.055, 0.07, 0xB8C0CF, rod, { rx: Math.PI / 2, y: L });
    const omboh = B.bhg("omboh"); B.sil(RB - 0.012, 0.3, 0xE9ECF2, omboh, { y: -0.15, logam: 0.55 });
    [-0.035, -0.07].forEach(y => B.torus(RB - 0.012, 0.007, 0x4B5266, omboh, { rx: Math.PI / 2, y }));
    B.sauhKe("omboh", 0.2, -0.05, 0.1);
    const gas = B.sil(RB - 0.015, 1, 0xffffff, B.akar, { legap: 0.62, tiadaFokus: true, kasar: 0.9, logam: 0 });
    const palam = B.bhg("palam", B.akar, { y: BUMBUNG });
    B.sil(0.03, 0.12, 0x9AA3B5, palam, { y: 0.06 }); B.sil(0.05, 0.08, 0x6E778C, palam, { y: 0.22, seg: 6 }); B.sil(0.035, 0.3, 0xFFFFFF, palam, { y: 0.4 });
    const bunga = B.bola(0.05, 0xFFF4A3, palam, { y: -0.01, sinar: 0xFFD24A, kuatSinar: 2.2, tiadaFokus: true });
    const zM = B.zarah(lkMasuk, 14, 0x2EB8CF, B.akar, { saiz: 0.028 }), zP = B.zarah(lkPindah, 16, 0x2EB8CF, B.akar, { saiz: 0.028 }), zE = B.zarah(lkEkz, 22, 0xDF301C, B.akar, { saiz: 0.03 });
    const c = new T.Color(); let t = 0;
    return {
      kitar: 360, kamera: { th: 0.35, ph: 1.2, jarak: 0.92 },
      lukis(theta, dt, k) {
        const a = mod(theta, 360); t += dt;
        putar.rotation.z = -a * D2R;
        const y = top(a); omboh.position.y = y;
        const px = RC * Math.sin(a * D2R), py = RC * Math.cos(a * D2R);
        rod.position.set(px, py, 0); rod.rotation.z = Math.atan2(px, y - PT - py);
        gas.scale.y = BUMBUNG - y; gas.position.y = (BUMBUNG + y) / 2;
        const ekzBuka = y < EKZ, pinBuka = y < PIN, naik = a > 180;
        if (a < 20 || a > 350) c.copy(GAS.nyala);
        else if (a < 77) c.copy(GAS.panas).lerp(GAS.ekzos, a / 77);
        else if (a < 180) c.copy(GAS.ekzos).lerp(GAS.campuran, pinBuka ? (a - 98) / 82 : 0);
        else c.copy(GAS.campuran).lerp(GAS.mampat, (a - 180) / 170);
        gas.material.color.copy(c); gas.material.emissive.copy(c); gas.material.emissiveIntensity = a > 345 || a < 60 ? 0.5 : 0.05;
        bunga.visible = a > 336 && a < 356; if (bunga.visible) bunga.scale.setScalar(0.7 + Math.random() * 0.8);
        const sedut = a > 200 && a < 345;
        kelopak[0].rotation.z = sedut ? 0.45 : 0;
        isiPeti.material.opacity = 0.18 + (naik ? 0.05 : 0.25);
        zM.kemas(t * 0.7, sedut); zP.kemas(t * 1.1, pinBuka && a < 260); zE.kemas(t * 0.9, ekzBuka && a < 283);
        const atas = a < 180 ? "Omboh turun: kuasa, kemudian ekzos dan pindah" : "Omboh naik: mampatan di atas, sedutan di bawah";
        return { lencana: atas, sub: `${Math.round(a)}° daripada 360° · satu pusingan satu kitar` };
      }
    };
  };

  /* ================= ENJIN ROTARI (WANKEL) ================= */
  A.rotari = function (B) {
    const { W } = B;
    const R = 0.5, E = 0.075, SAG = 0.085;
    const lengkungRumah = t => [E * Math.cos(3 * t) + R * Math.cos(t), E * Math.sin(3 * t) + R * Math.sin(t)];
    const rumah = B.bhg("rumah");
    const s = new T.Shape(); s.moveTo(-0.8, -0.6); s.lineTo(0.8, -0.6); s.lineTo(0.8, 0.6); s.lineTo(-0.8, 0.6); s.closePath();
    const lubang = new T.Path(); for (let i = 0; i <= 120; i++) { const [x, y] = lengkungRumah(i / 120 * Math.PI * 2); i ? lubang.lineTo(x, y) : lubang.moveTo(x, y); } s.holes.push(lubang);
    const g = new T.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false, curveSegments: 12 }); g.translate(0, 0, -0.15);
    B.mesh(g, 0xD5DBE6, rumah, { kasar: 0.7 });
    B.kotak(1.6, 1.2, 0.04, 0xC4CAD6, rumah, { z: -0.17 });
    const pm = B.bhg("portMasuk"); B.paip([[-1.3, -0.35, 0], [-0.9, -0.3, 0], [-0.56, -0.2, 0]], 0.07, 0x9FE3EE, pm, { legap: 0.5 });
    const pe = B.bhg("portEkzos"); B.paip([[-0.56, 0.2, 0], [-0.9, 0.3, 0], [-1.3, 0.38, 0]], 0.07, 0xF4B3A6, pe, { legap: 0.5 });
    const plg = B.bhg("palam"), bunga = [];
    [-0.12, 0.12].forEach(yy => { const p = B.kumpulan(plg, { x: 0.6, y: yy, rz: -Math.PI / 2 }); B.sil(0.03, 0.3, 0xFFFFFF, p, { y: 0.2 }); B.sil(0.04, 0.07, 0x6E778C, p, { y: 0.06, seg: 6 }); bunga.push(B.bola(0.04, 0xFFF4A3, p, { y: -0.03, sinar: 0xFFD24A, kuatSinar: 2.2, tiadaFokus: true })); });
    const gp = B.bhg("gearPegun"); B.gear(24, 0.16, 0.05, 0x9DA5B7, gp, { z: 0.12, lubang: 0.07 });
    const aci = B.bhg("aciEksentrik"); const aciP = B.kumpulan(aci);
    B.sil(0.06, 0.9, 0x8E97AA, aciP, { rx: Math.PI / 2 }); const lobus = B.sil(0.13, 0.1, W.kuning, aciP, { rx: Math.PI / 2, x: E, z: 0.04 });
    const rot = B.bhg("rotor"); const rotP = B.kumpulan(rot);
    const pr = [];
    for (let k = 0; k < 3; k++) {
      const a0 = k * 2 * Math.PI / 3, a1 = (k + 1) * 2 * Math.PI / 3;
      const p0 = [R * Math.cos(a0), R * Math.sin(a0)], p1 = [R * Math.cos(a1), R * Math.sin(a1)], mid = (a0 + a1) / 2;
      for (let i = 0; i < 16; i++) { const u = i / 16, bul = SAG * 4 * u * (1 - u); pr.push([p0[0] + (p1[0] - p0[0]) * u + Math.cos(mid) * bul, p0[1] + (p1[1] - p0[1]) * u + Math.sin(mid) * bul]); }
    }
    const rs = new T.Shape(); pr.forEach(([x, y], i) => i ? rs.lineTo(x, y) : rs.moveTo(x, y)); rs.closePath();
    const rh = new T.Path(); rh.absarc(0, 0, 0.2, 0, Math.PI * 2, true); rs.holes.push(rh);
    const rg = new T.ExtrudeGeometry(rs, { depth: 0.26, bevelEnabled: false }); rg.translate(0, 0, -0.13);
    B.mesh(rg, 0xB8C0CF, rotP, { logam: 0.5, kasar: 0.4 });
    B.gear(36, 0.22, 0.04, 0x7C869C, rotP, { z: 0.13, lubang: 0.19 });
    for (let k = 0; k < 3; k++) { const a = k * 2 * Math.PI / 3; B.kotak(0.03, 0.05, 0.27, W.merah, rotP, { x: R * Math.cos(a), y: R * Math.sin(a), rz: a }); }
    const ruang = [0, 1, 2].map(() => { const m = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, side: T.DoubleSide, depthWrite: false })); m.position.z = 0.135; B.akar.add(m); return m; });
    const zM = B.zarah(B.lengkung([[-1.35, -0.35, 0], [-0.9, -0.3, 0], [-0.5, -0.2, 0], [-0.3, -0.25, 0.05]]), 12, 0x2EB8CF, B.akar);
    const zE = B.zarah(B.lengkung([[-0.3, 0.25, 0.05], [-0.56, 0.2, 0], [-0.9, 0.3, 0], [-1.35, 0.38, 0]]), 12, 0xDF301C, B.akar);
    const warna = (tm, c) => {
      const d = mod(tm / D2R, 360);
      if (d >= 180 && d < 270) return c.copy(GAS.campuran);
      if (d >= 270 && d < 352) return c.copy(GAS.campuran).lerp(GAS.mampat, (d - 270) / 82);
      if (d >= 352 || d < 90) { const x = d >= 352 ? 0 : d / 90; return c.copy(GAS.nyala).lerp(GAS.ekzos, x); }
      return c.copy(GAS.ekzos).lerp(GAS.kelabu, (d - 90) / 90);
    };
    let t = 0;
    return {
      kitar: 1080, laju: 1.5, kamera: { th: 0.25, ph: 1.35, jarak: 0.82 },
      lukis(theta, dt) {
        t += dt;
        const phi = theta * D2R, psi = phi / 3;
        aciP.rotation.z = phi;
        rotP.position.set(E * Math.cos(phi), E * Math.sin(phi), 0); rotP.rotation.z = psi;
        let api = false;
        ruang.forEach((m, k) => {
          const t0 = psi + k * 2 * Math.PI / 3, t1 = t0 + 2 * Math.PI / 3, pts = [];
          for (let i = 0; i <= 20; i++) { const [x, y] = lengkungRumah(t0 + (t1 - t0) * i / 20); pts.push(new T.Vector2(x, y)); }
          for (let i = 15; i >= 1; i--) { const [lx, ly] = pr[k * 16 + i]; const ca = Math.cos(psi), sa = Math.sin(psi); pts.push(new T.Vector2(rotP.position.x + lx * ca - ly * sa, rotP.position.y + lx * sa + ly * ca)); }
          m.geometry.dispose(); m.geometry = new T.ShapeGeometry(new T.Shape(pts));
          const tm = (t0 + t1) / 2; warna(tm, m.material.color);
          const d = mod(tm / D2R, 360); if (d > 345 || d < 4) api = true;
        });
        bunga.forEach(b => { b.visible = api; if (api) b.scale.setScalar(0.7 + Math.random() * 0.8); });
        zM.kemas(t * 0.6); zE.kemas(t * 0.6);
        return { lencana: "Rotor berputar dalam rumah", sub: `Aci eksentrik ${Math.round(mod(theta, 360))}° · rotor berputar ⅓ kelajuan aci` };
      }
    };
  };

  /* ================= KARBURETOR ================= */
  A.karburetor = function (B) {
    const { W } = B;
    const profil = [[0.24, 0.1], [0.22, 0.25], [0.2, 0.5], [0.12, 0.72], [0.15, 0.85], [0.21, 1.05], [0.24, 1.25]];
    const laras = B.bhg("laras");
    B.mesh(new T.LatheGeometry(profil.map(([r, y]) => new T.Vector2(r, y)), 40), 0xC8CDD8, laras, { duaMuka: true, legap: 0.35, kasar: 0.4 });
    B.torus(0.24, 0.02, 0x596178, laras, { rx: Math.PI / 2, y: 1.25 }); B.torus(0.24, 0.02, 0x596178, laras, { rx: Math.PI / 2, y: 0.1 });
    const ven = B.bhg("venturi"); B.torus(0.125, 0.012, W.biru, ven, { rx: Math.PI / 2, y: 0.72 });
    const mk = B.bhg("mangkukApung", B.akar, { x: 0.62, y: 0.5 }); B.kotak(0.42, 0.5, 0.42, 0xFFFFFF, mk, { legap: 0.3 });
    const minyak = B.kotak(0.4, 0.3, 0.4, 0xFFC83D, mk, { y: -0.1, legap: 0.75 }); minyak.geometry.translate(0, 0.15, 0); minyak.position.y = -0.24;
    const pl = B.bhg("pelampung", B.akar, { x: 0.7, y: 0.5 }); const plG = B.kumpulan(pl);
    B.kotak(0.18, 0.1, 0.22, 0x3BB273, plG, { x: 0.05 }); B.kotak(0.2, 0.015, 0.03, 0x596178, plG, { x: -0.1 });
    const jr = B.bhg("injapJarum", B.akar, { x: 0.58, y: 0.78 }); const jarum = B.sil(0.012, 0.1, 0x8E97AA, jr, { r2: 0.0 });
    B.paip([[0.58, 0.82, 0], [0.58, 0.95, 0], [1.1, 0.95, 0]], 0.025, 0xFF9100, B.kumpulan(), { legap: 0.6 });
    const jet = B.bhg("jetUtama", B.akar, { x: 0.45, y: 0.28 }); B.sil(0.03, 0.05, 0xC98048, jet, { rz: Math.PI / 2 });
    const mc = B.bhg("muncung");
    const lkBA = B.lengkung([[0.45, 0.28, 0], [0.3, 0.28, 0], [0.2, 0.45, 0], [0.05, 0.7, 0], [0.0, 0.72, 0]]);
    B.paip(lkBA, 0.015, 0xFF9100, mc, { legap: 0.7 }); B.sil(0.018, 0.06, 0x8E97AA, mc, { y: 0.71 });
    const pd = B.bhg("pendikit", B.akar, { y: 0.22 }); const platP = B.sil(0.22, 0.012, W.oren, pd, {}); silZ(B, 0.01, 0.6, 0x596178, pd, {});
    const ck = B.bhg("cekik", B.akar, { y: 1.12 }); const platC = B.sil(0.21, 0.012, W.merah, ck, {}); silZ(B, 0.01, 0.6, 0x596178, ck, {});
    const lkUdara = [-0.12, 0, 0.12].map(x => B.lengkung([[x * 1.6, 1.45, 0], [x * 1.6, 1.15, 0], [x, 0.72, 0], [x * 1.6, 0.35, 0], [x * 1.6, -0.15, 0]]));
    const zU = lkUdara.map(l => B.zarah(l, 12, 0x2EB8CF, B.akar, { saiz: 0.022 }));
    const lkTitis = B.lengkung([[0, 0.7, 0], [0.02, 0.5, 0.02], [-0.02, 0.25, 0], [0.0, -0.1, 0]]);
    const zT = B.zarah(lkTitis, 12, 0xFFB020, B.akar, { saiz: 0.02 });
    const zJ = B.zarah(lkBA, 8, 0xFF9100, B.akar, { saiz: 0.016 });
    const lkMasuk = B.lengkung([[1.1, 0.95, 0], [0.58, 0.95, 0], [0.58, 0.75, 0], [0.58, 0.5, 0]]);
    const zI = B.zarah(lkMasuk, 8, 0xFF9100, B.akar, { saiz: 0.018 });
    let t = 0, aras = 0.24, buka = 0.3, cekik = 0;
    return {
      kitar: 720, kamera: { th: 0.45, ph: 1.25, jarak: 0.9 },
      lukis(theta, dt, k) {
        t += dt;
        buka = ikut(buka, k.pendikit ?? 0.9, dt, 3); cekik = ikut(cekik, k.cekik ? 1 : 0, dt, 3);
        platP.rotation.z = buka; platC.rotation.z = (1 - cekik) * 1.45;
        const aliran = Math.sin(buka) * (1 - cekik * 0.4);
        aras -= dt * aliran * 0.02; const bukaJarum = aras < 0.2; if (bukaJarum) aras += dt * 0.05; aras = Math.min(0.24, aras);
        minyak.scale.y = 0.4 + aras * 2.5; plG.position.y = (aras - 0.24) * 1.2 - 0.02; plG.rotation.z = (aras - 0.24) * 1.5;
        jarum.position.y = bukaJarum ? -0.035 : 0;
        const utama = buka > 0.4;
        zU.forEach(z => z.kemas(t * (0.2 + aliran * 0.5), true, 0.7 + aliran * 0.5));
        zT.kemas(t * (0.4 + aliran * 0.4), utama || cekik > 0.5); zJ.kemas(t * 0.4, utama || cekik > 0.5); zI.kemas(t * 0.4, bukaJarum);
        return { lencana: cekik > 0.5 ? "Cekik ditutup: campuran kaya untuk enjin sejuk" : utama ? "Venturi menyedut petrol dari muncung utama" : "Melahu: pendikit hampir tertutup", sub: `Pendikit ${Math.round(buka / 1.57 * 100)}% terbuka` };
      }
    };
  };

  /* ================= DISTRIBUTOR ================= */
  A.distributor = function (B) {
    const { W } = B;
    const bat = B.bhg("bateri", B.akar, { x: -1.7, y: 0.25, z: 0.5 }); B.kotak(0.5, 0.4, 0.34, 0x2C3040, bat, {}); B.kotak(0.5, 0.05, 0.34, W.merah, bat, { y: 0.22 });
    const geg = B.bhg("gegelung", B.akar, { x: -0.95, y: 0.85, z: 0.3 }); B.sil(0.11, 0.42, 0x2C3040, geg, { legap: 0.55 });
    const lilitP = B.sil(0.075, 0.3, W.biru, geg, { legap: 0.8 }), lilitS = B.sil(0.095, 0.3, W.tembaga, geg, { legap: 0.45 });
    B.sil(0.03, 0.06, 0x6E778C, geg, { y: 0.24 });
    const aciD = B.bhg("aciPengagih", B.akar, { y: 0.0 }); B.sil(0.17, 0.6, 0x8E97AA, aciD, { y: 0.4 }); const aciDP = B.kumpulan(aciD); B.sil(0.03, 0.9, 0x6E778C, aciDP, { y: 0.55 });
    const sesP = B.bhg("sesondolPengagih"); const ses = B.kumpulan(sesP, { y: 0.78 });
    const sh = []; for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2; const r = 0.06 + 0.018 * Math.pow(Math.abs(Math.cos(2 * a)), 6); sh.push([r * Math.cos(a), r * Math.sin(a)]); }
    B.ekstrud(sh, 0.05, 0x596178, ses, { rx: Math.PI / 2 });
    B.sil(0.19, 0.02, 0xC8CDD8, aciD, { y: 0.71 });
    const ts = B.bhg("titikSentuh", B.akar, { x: 0.09, y: 0.78 }); const lengan = B.kumpulan(ts, { x: 0.05, z: 0.06 });
    B.kotak(0.015, 0.03, 0.14, 0x9AA3B5, lengan, { z: -0.07 }); const kontak = B.bola(0.012, 0xFFF4A3, ts, { x: 0.0, z: 0.0, sinar: 0xFFD24A, kuatSinar: 0, tiadaFokus: true });
    const kon = B.bhg("kondenser", B.akar, { x: -0.13, y: 0.79, z: 0.08 }); B.sil(0.025, 0.1, 0xC98048, kon, { rz: Math.PI / 2 });
    const pt = B.bhg("penutup", B.akar, { y: 1.02 }); B.sil(0.2, 0.16, 0x1D2142, pt, { legap: 0.3 }); B.sil(0.03, 0.12, 0x1D2142, pt, { y: 0.14 });
    const SUDUT = { 1: 0, 3: 90, 4: 180, 2: 270 }, menara = {};
    Object.entries(SUDUT).forEach(([no, a]) => { const r = a * D2R; B.sil(0.025, 0.1, 0x1D2142, pt, { x: 0.16 * Math.cos(r), z: 0.16 * Math.sin(r), y: 0.1 }); menara[no] = [0.16 * Math.cos(r), 1.12, 0.16 * Math.sin(r)]; });
    const pmt = B.bhg("pemutar", B.akar, { y: 1.0 }); const pmtP = B.kumpulan(pmt); B.kotak(0.15, 0.02, 0.04, W.merah, pmtP, { x: 0.07 }); B.sil(0.03, 0.04, W.merah, pmtP, {});
    const kepala = B.kumpulan(); B.kotak(1.5, 0.3, 0.45, 0xD5DBE6, kepala, { x: 1.35, y: 0.5 });
    const plg = B.bhg("palam"), bunga = {}, xs = { 1: 0.8, 2: 1.15, 3: 1.5, 4: 1.85 };
    Object.entries(xs).forEach(([no, x]) => { const g = B.kumpulan(plg, { x, y: 0.66 }); B.sil(0.03, 0.24, 0xFFFFFF, g, { y: 0.1 }); bunga[no] = B.bola(0.05, 0xFFF4A3, g, { y: -0.04, sinar: 0xFFD24A, kuatSinar: 2.4, tiadaFokus: true }); B.teks(no, 0.07, 0, g, { y: 0.34 }); });
    const ht = B.bhg("wayarHT"), lkHT = {};
    Object.entries(menara).forEach(([no, [x, y, z]]) => { const l = B.lengkung([[x, y + 0.05, z], [x * 2 + 0.2, 1.4, z * 2], [xs[no], 1.1, 0.05], [xs[no], 0.95, 0]]); B.paip(l, 0.014, 0x2C3040, ht, {}); lkHT[no] = l; });
    const lkPusat = B.lengkung([[-0.95, 1.1, 0.3], [-0.5, 1.4, 0.2], [0, 1.2, 0]]); B.paip(lkPusat, 0.014, 0x2C3040, ht, {});
    const lkPrimer = B.lengkung([[-1.55, 0.48, 0.5], [-1.2, 0.7, 0.4], [-0.95, 0.62, 0.3], [-0.5, 0.75, 0.2], [0.12, 0.78, 0.06]]);
    B.paip(lkPrimer, 0.01, W.biru, B.kumpulan(), { legap: 0.8 });
    const zP = B.zarah(lkPrimer, 10, 0x00B7CD, B.akar, { saiz: 0.02 }), zC = B.zarah(lkPusat, 8, 0xDF301C, B.akar, { saiz: 0.025 });
    const zH = {}; Object.keys(lkHT).forEach(n => zH[n] = B.zarah(lkHT[n], 8, 0xDF301C, B.akar, { saiz: 0.025 }));
    let t = 0;
    return {
      kitar: 720, kamera: { th: 0.55, ph: 1.1, jarak: 0.85 },
      lukis(theta, dt) {
        t += dt; const th = mod(theta, 720), a = th / 2;
        aciDP.rotation.y = -a * D2R; ses.rotation.y = -a * D2R; pmtP.rotation.y = -a * D2R;
        const fasaLobus = mod(a + 45, 90);
        const buka = fasaLobus > 38 && fasaLobus < 52;
        lengan.rotation.y = buka ? 0.25 : 0;
        const no = { 0: "1", 1: "3", 2: "4", 3: "2" }[Math.floor(mod(a + 45, 360) / 90)];
        const pecik = fasaLobus > 44 && fasaLobus < 56;
        Object.entries(bunga).forEach(([n, b]) => { b.visible = pecik && n === no; if (b.visible) b.scale.setScalar(0.7 + Math.random() * 0.8); });
        kontak.material.emissiveIntensity = pecik ? 1.5 : 0;
        lilitP.material.emissive.set(0x00B7CD); lilitP.material.emissiveIntensity = buka ? 0 : 0.4;
        zP.kemas(t * 0.8, !buka); zC.kemas(t * 1.6, pecik); Object.entries(zH).forEach(([n, z]) => z.kemas(t * 1.6, pecik && n === no));
        return { lencana: pecik ? `Percikan di palam ${no}` : buka ? "Titik sentuh terbuka" : "Titik sentuh tertutup: arus mengalir dalam gegelung", sub: "Susunan penyalaan 1-3-4-2 · aci pengagih berputar separuh kelajuan engkol" };
      }
    };
  };

  /* ================= PENUKAR TORK ================= */
  A.penukarTork = function (B) {
    const { W } = B;
    const R0 = 0.42, r0 = 0.2;
    const tc = B.kumpulan(B.akar, { rz: -Math.PI / 2, y: 0.7 });
    const separuh = (b0, b1, dy) => { const p = []; for (let i = 0; i <= 20; i++) { const b = (b0 + (b1 - b0) * i / 20) * D2R; p.push(new T.Vector2(R0 + r0 * Math.cos(b), dy + r0 * Math.sin(b))); } return p; };
    const pen = B.bhg("pendesak", tc), tur = B.bhg("turbin", tc);
    B.mesh(new T.LatheGeometry(separuh(0, 180, 0.03), 48, Math.PI / 2, Math.PI), 0xFFC83D, pen, { duaMuka: true, legap: 0.3 });
    B.mesh(new T.LatheGeometry(separuh(180, 360, -0.03), 48, Math.PI / 2, Math.PI), 0x00B7CD, tur, { duaMuka: true, legap: 0.3 });
    const bilah = (warna, induk, atas, n) => {
      const g = B.kumpulan(induk);
      const sh = new T.Shape(); const pts = separuh(atas ? 0 : 180, atas ? 180 : 360, atas ? 0.03 : -0.03); sh.moveTo(R0, atas ? 0.03 : -0.03); pts.forEach(p => sh.lineTo(p.x, p.y)); sh.closePath();
      for (let i = 0; i < n; i++) { const m = B.mesh(new T.ShapeGeometry(sh), warna, g, { duaMuka: true, kasar: 0.5 }); m.rotation.y = i / n * Math.PI * 2; m.scale.set(0.98, 0.95, 1); }
      return g;
    };
    const bilP = bilah(0xE9A21A, pen, true, 18), bilT = bilah(0x00A3B8, tur, false, 18);
    const st = B.bhg("stator", tc); const stG = B.kumpulan(st);
    for (let i = 0; i < 12; i++) { const m = B.kotak(0.1, 0.07, 0.015, W.merah, stG, { ry: i / 12 * Math.PI * 2 }); m.geometry.translate(R0 - r0 + 0.02, 0, 0); }
    B.torus(R0 - r0 - 0.02, 0.02, 0x596178, stG, { rx: Math.PI / 2 });
    const tutup = B.bhg("penutup", tc); B.sil(0.66, 0.04, 0x9DA5B7, tutup, { y: -0.3, buka: false, legap: 0.35 }); B.gear(70, 0.72, 0.04, 0x8E97AA, tutup, { rx: Math.PI / 2, y: -0.32, lubang: 0.66, dalam: 0.03 });
    const kk = B.bhg("klacKunci", tc); const kkD = B.sil(0.55, 0.02, 0xC9A27A, kk, { y: -0.25 });
    const ai = B.bhg("aciInput", tc); const aiP = B.kumpulan(ai); B.sil(0.05, 1.1, 0x8E97AA, aiP, { y: 0.35 }); B.kotak(0.12, 0.02, 0.02, W.oren, aiP, { y: 0.8 });
    const pts = []; for (let i = 0; i <= 400; i++) { const u = i / 400, phi = u * Math.PI * 2 * 3, b = u * Math.PI * 2 * 14; pts.push(new T.Vector3((R0 + r0 * 0.6 * Math.cos(b)) * Math.cos(phi), r0 * 0.6 * Math.sin(b), (R0 + r0 * 0.6 * Math.cos(b)) * Math.sin(phi))); }
    const lkVorteks = new T.CatmullRomCurve3(pts, true); const zV = B.zarah(lkVorteks, 90, 0xFF6A00, tc, { saiz: 0.018 });
    const MOD = { berhenti: [0, 0, 1, "Kereta berhenti dalam D: turbin pegun, minyak berpusar kuat"], memecut: [0.5, 0, 0.6, "Memecut: stator dikunci, tork digandakan"], pelayaran: [0.9, 0.85, 0.15, "Kelajuan malar: stator berputar bebas"], kunci: [1, 1, 0, "Klac kunci: semuanya berputar bersama"] };
    let aP = 0, aT = 0, aS = 0, wT = 0, wS = 0, v = 0, t = 0, kunci = 0;
    return {
      kitar: 720, kamera: { th: 0.85, ph: 1.15, jarak: 0.9 },
      lukis(theta, dt, k) {
        const m = MOD[k.mod || "memecut"], wP = 6; t += dt;
        wT = ikut(wT, wP * m[0], dt, 2); wS = ikut(wS, wP * m[1], dt, 2); kunci = ikut(kunci, k.mod === "kunci" ? 1 : 0, dt, 4);
        aP += wP * dt; aT += wT * dt; aS += wS * dt;
        bilP.rotation.y = aP; bilT.rotation.y = aT; stG.rotation.y = aS; aiP.rotation.y = aT; kkD.rotation.y = aT;
        kkD.position.y = -0.25 - kunci * 0.03; kkD.material.emissive.set(0xFF9100); kkD.material.emissiveIntensity = kunci * 0.5;
        v += dt * (0.05 + m[2] * 0.25); zV.kemas(v, m[2] > 0.05);
        return { lencana: m[3], sub: `Pendesak 100% · turbin ${Math.round(wT / wP * 100)}%` };
      }
    };
  };

  /* ================= TRANSMISI KLAC BERKEMBAR (DCT) ================= */
  A.dct = function (B) {
    const { W } = B;
    const YI = 0.5;
    const PAS = { 1: [0.12, -0.15, "dalam"], 2: [0.17, -0.85, "luar"], 3: [0.2, 0.15, "dalam"], 4: [0.24, -0.6, "luar"], 5: [0.27, 0.45, "dalam"] };
    const kes = B.kumpulan(); B.blokKerat(2.4, 1.2, 1.2, [], 0xE3E7EF, kes, { x: -0.2, y: -0.4, legap: 0.3, kerat: false });
    const k1 = B.bhg("klacGanjil", B.akar, { x: -1.35, y: YI }), k2 = B.bhg("klacGenap", B.akar, { x: -1.18, y: YI });
    const d1 = [], d2 = [];
    for (let i = 0; i < 5; i++) d1.push(silX(B, 0.44, 0.015, i % 2 ? 0xC9A27A : 0x9DA5B7, k1, { x: i * 0.025 - 0.05 }));
    for (let i = 0; i < 5; i++) d2.push(silX(B, 0.3, 0.015, i % 2 ? 0xC9A27A : 0x9DA5B7, k2, { x: i * 0.025 - 0.05 }));
    const enjin = B.kumpulan(); silX(B, 0.06, 0.5, 0x6E778C, enjin, { x: -1.75, y: YI });
    const dalam = B.bhg("aciDalam"), luar = B.bhg("aciLuar");
    const dalamP = B.kumpulan(dalam, { y: YI }), luarP = B.kumpulan(luar, { y: YI });
    silX(B, 0.035, 1.9, 0xA9B1C2, dalamP, { x: -0.35 }); silX(B, 0.065, 0.75, 0xD9DEE8, luarP, { x: -0.8, legap: 0.85 });
    B.kotak(0.1, 0.02, 0.02, W.oren, dalamP, { x: 0.55, y: 0.04 }); B.kotak(0.1, 0.02, 0.02, W.oren, luarP, { x: -0.5, y: 0.075 });
    const gg = B.bhg("gearGanjil"), ge = B.bhg("gearGenap"), out = B.bhg("aciOutput"), outP = B.kumpulan(out);
    silX(B, 0.04, 2.0, 0xA9B1C2, outP, { x: -0.2 });
    const gearO = {};
    Object.entries(PAS).forEach(([n, [ri, x, aci]]) => {
      const bhg = +n % 2 ? gg : ge;
      gearX(B, Math.round(ri * 100), ri, 0.09, +n % 2 ? 0xFFC83D : 0x7FD4E0, aci === "dalam" ? dalamP : luarP, { x, lubang: 0.03 });
      const g = B.kumpulan(bhg, { x }); gearX(B, Math.round((0.5 - ri) * 100), 0.5 - ri, 0.09, +n % 2 ? 0xFFE08A : 0x9FE3EE, g, { lubang: 0.04 }); gearO[n] = g;
      B.teks(n, 0.06, 0, bhg, { x, y: -(0.5 - ri) - 0.1, z: 0.0 });
    });
    const sy = B.bhg("penyegerak"), syn = { "13": B.kumpulan(sy, { x: 0.0 }), "24": B.kumpulan(sy, { x: -0.72 }), "5": B.kumpulan(sy, { x: 0.6 }) };
    Object.values(syn).forEach(g => { silX(B, 0.12, 0.07, W.oren, g, {}); B.torus(0.12, 0.015, 0xE9A21A, g, { ry: Math.PI / 2 }); });
    const SX = { "13": 0.0, "24": -0.72, "5": 0.6 };
    const nisbah = n => (0.5 - PAS[n][0]) / PAS[n][0];
    let aE = 0, aD = 0, aL = 0, aO = 0, wO = 0, e1 = 1, e2 = 0, kd = { "13": 0, "24": 0, "5": 0 }, sudah = 1, t = 0;
    return {
      kitar: 720, kamera: { th: 0.6, ph: 1.1, jarak: 0.85 },
      lukis(theta, dt, k) {
        t += dt; const g = +(k.gear || 1), ganjil = g % 2 === 1, sedia = Math.min(5, g + 1);
        e1 = ikut(e1, ganjil ? 1 : 0, dt, 3); e2 = ikut(e2, ganjil ? 0 : 1, dt, 3);
        const wE = 5; wO = ikut(wO, wE / nisbah(g), dt, 2);
        const wDalam = e1 > 0.5 ? wE : wO * nisbah(ganjil ? g : (sedia % 2 ? sedia : g));
        const wLuar = e2 > 0.5 ? wE : wO * nisbah(!ganjil ? g : (sedia % 2 === 0 ? sedia : 2));
        aE += wE * dt; aD += wDalam * dt; aL += wLuar * dt; aO += wO * dt;
        [k1, k2].forEach(kk => kk.rotation.x = aE);
        dalamP.rotation.x = aD; luarP.rotation.x = aL; outP.rotation.x = -aO;
        Object.entries(gearO).forEach(([n, gr]) => { gr.rotation.x = -aO; gr.children.forEach(m => { if (m.material && m.material.emissive) { m.material.emissive.set(+n === g ? 0xFF9100 : 0x00B7CD); m.material.emissiveIntensity = +n === g ? 0.5 : (+n === sedia && sedia !== g ? 0.25 : 0); } }); });
        d1.forEach(d => { d.material.emissive.set(0xFF9100); d.material.emissiveIntensity = e1 * 0.45; }); d2.forEach(d => { d.material.emissive.set(0xFF9100); d.material.emissiveIntensity = e2 * 0.45; });
        const ada = n => g === n || sedia === n;
        const mahu = { "13": ada(1) ? -1 : ada(3) ? 1 : 0, "24": ada(2) ? -1 : ada(4) ? 1 : 0, "5": ada(5) ? -1 : 0 };
        Object.entries(syn).forEach(([id, s]) => { kd[id] = ikut(kd[id], mahu[id], dt, 6); s.position.x = SX[id] + kd[id] * 0.06; s.rotation.x = -aO; });
        const tukar = Math.abs(e1 - (ganjil ? 1 : 0)) > 0.05;
        return { lencana: tukar ? "Menukar gear: satu klac lepas, satu klac bertaut serentak" : `Gear ${g} melalui klac ${ganjil ? "ganjil (K1)" : "genap (K2)"}`, sub: g < 5 ? `Gear ${sedia} sudah sedia pada aci ${sedia % 2 ? "dalam" : "luar"}` : "Gear tertinggi" };
      }
    };
  };

  /* ================= PACUAN 4 RODA ================= */
  A.empatRoda = function (B) {
    const { W } = B;
    const rangka = B.kumpulan(); [0.45, -0.45].forEach(z => B.kotak(3.6, 0.1, 0.08, 0xC8CDD8, rangka, { y: 0.62, z, legap: 0.5 }));
    const en = B.bhg("enjin", B.akar, { x: -1.15, y: 0.75 }); B.kotak(0.6, 0.5, 0.5, 0xE1E6EE, en, {});
    const kg = B.bhg("kotakGear", B.akar, { x: -0.6, y: 0.62 }); B.kotak(0.5, 0.32, 0.32, 0xD9DEE8, kg, {});
    const kp = B.bhg("kotakPindah", B.akar, { x: -0.18, y: 0.5 }); B.kotak(0.34, 0.4, 0.42, W.oren, kp, { legap: 0.85 });
    const tuil = B.kumpulan(kp, { y: 0.2 }); B.sil(0.015, 0.3, 0x3A4157, tuil, { y: 0.15 }); B.bola(0.04, 0x2C3040, tuil, { y: 0.3 });
    const ab = B.bhg("aciBelakang"); const abP = B.kumpulan(ab); silX(B, 0.05, 1, 0xC8CDD8, abP, {}); B.kotak(0.12, 0.02, 0.105, W.oren, abP, { y: 0.05 });
    const ah = B.bhg("aciHadapan"); const ahP = B.kumpulan(ah); silX(B, 0.04, 1, 0xC8CDD8, ahP, {}); B.kotak(0.12, 0.02, 0.085, W.oren, ahP, { y: 0.04 });
    const pb = B.bhg("pembezaBelakang", B.akar, { x: 1.4, y: 0.34 }); B.bola(0.2, 0xB8C0CF, pb, {}); B.sil(0.06, 1.6, 0xA9B1C2, pb, { rx: Math.PI / 2 });
    const ph = B.bhg("pembezaHadapan", B.akar, { x: -1.35, y: 0.34, z: 0.12 }); B.bola(0.17, 0xB8C0CF, ph, {});
    const cvL = B.kumpulan(ph), cvR = B.kumpulan(ph); B.sil(0.03, 0.6, 0xA9B1C2, cvL, { rx: Math.PI / 2, z: 0.35 }); B.sil(0.03, 0.85, 0xA9B1C2, cvR, { rx: Math.PI / 2, z: -0.47 });
    const rd = B.bhg("roda"), rodaG = [[-1.35, 0.85], [-1.35, -0.85], [1.4, 0.85], [1.4, -0.85]].map(([x, z]) => roda(B, rd, 0.36, 0.24, { x, y: 0.36, z }));
    const pA = new T.Vector3(-0.01, 0.4, 0), pB = new T.Vector3(1.2, 0.34, 0), pC = new T.Vector3(-0.3, 0.33, 0.12), pD = new T.Vector3(-1.18, 0.34, 0.12);
    const pasang = (g, a, b) => { const d = new T.Vector3().subVectors(b, a), L = d.length(); g.position.copy(a).addScaledVector(d, 0.5); g.scale.set(L, 1, 1); g.quaternion.setFromUnitVectors(new T.Vector3(1, 0, 0), d.normalize()); };
    [pA, pB, pC, pD].forEach(p => B.bola(0.055, W.oren, B.akar, Object.assign({ tiadaFokus: false }, { x: p.x, y: p.y, z: p.z })));
    let aR = 0, aF = 0, aRoda = 0, wF = 0, t = 0;
    const MOD = { "2H": ["2H: roda belakang sahaja", 1, 0], "4H": ["4H: keempat-empat roda dipacu", 1, 1], "4L": ["4L: julat rendah, tork tinggi", 0.4, 1] };
    return {
      kitar: 720, kamera: { th: 0.75, ph: 0.95, jarak: 0.8 },
      lukis(theta, dt, k) {
        const [teks, f, depan] = MOD[k.mod || "2H"]; t += dt;
        wF = ikut(wF, depan ? 6 * f : 0, dt, 3);
        aR += 6 * f * dt; aF += wF * dt; aRoda += 6 * f / 3.7 * dt;
        pasang(abP, pA, pB); abP.rotateX(aR); pasang(ahP, pC, pD); ahP.rotateX(aF);
        rodaG.forEach(r => r.rotation.z = -aRoda);
        tuil.rotation.z = k.mod === "4L" ? 0.35 : k.mod === "4H" ? 0 : -0.35;
        return { lencana: teks, sub: k.mod === "4L" ? "Kotak pindah menggandakan tork kira-kira 2.5 kali" : depan ? "Aci hadapan dan belakang berputar sama laju" : "Aci hadapan tidak dipacu" };
      }
    };
  };

  /* ================= STERENG BEBOLA BEREDAR ================= */
  A.bebolaBeredar = function (B) {
    const { W } = B;
    const kotak = B.bhg("kotakStereng"); B.kotak(0.9, 0.62, 0.5, 0xC8CDD8, kotak, { y: 0.05, legap: 0.22 });
    const as = B.bhg("aciStereng"), asP = B.kumpulan(as, { y: 0.2 });
    silX(B, 0.035, 1.8, 0x8E97AA, asP, { x: -0.55 });
    const cac = B.bhg("cacing", B.akar, { y: 0.2 }); const cacP = B.kumpulan(cac);
    const ulir = B.spring(0.07, 9, 0.022, 0xA9B1C2, cacP, { rz: -Math.PI / 2, x: -0.32 }); ulir.scale.y = 0.64;
    silX(B, 0.055, 0.64, 0x9DA5B7, cacP, { x: 0 });
    const sr = B.bhg("rodaStereng", B.akar, { x: -1.45, y: 0.2, rz: Math.PI / 2 }); const srP = B.kumpulan(sr);
    B.torus(0.3, 0.03, 0x2C3040, srP, { rx: Math.PI / 2 }); [0, 2.1, 4.2].forEach(a => B.kotak(0.3, 0.025, 0.05, 0x3A4157, srP, { ry: a }).geometry.translate(0.15, 0, 0));
    const nut = B.bhg("nutBebola"); const nutG = B.kumpulan(nut, { y: 0.2 });
    B.kotak(0.32, 0.26, 0.26, 0xFFC83D, nutG, { legap: 0.35 });
    for (let i = 0; i < 6; i++) B.kotak(0.03, 0.06, 0.12, 0xE9A21A, nutG, { x: -0.1 + i * 0.04, y: -0.15 });
    const bb = B.bhg("bebola", nutG);
    const lk = (() => { const p = []; for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * Math.PI * 2 * 2.5; p.push(new T.Vector3(-0.13 + 0.26 * u, 0.085 * Math.cos(a), 0.085 * Math.sin(a))); } p.push(new T.Vector3(0.14, 0.2, 0.06), new T.Vector3(0, 0.22, 0.06), new T.Vector3(-0.14, 0.2, 0.06)); return new T.CatmullRomCurve3(p, true); })();
    B.paip(B.lengkung([[0.13, 0.1, 0.06], [0.14, 0.2, 0.06], [0, 0.22, 0.06], [-0.14, 0.2, 0.06], [-0.13, 0.1, 0.06]]), 0.025, 0x9DA5B7, bb, { legap: 0.5 });
    const zB = B.zarah(lk, 34, 0xDF301C, bb, { saiz: 0.018 }); zB.mesh.userData.tiadaFokus = false;
    const sek = B.bhg("gearSektor", B.akar, { y: -0.13 }); const sekP = B.kumpulan(sek);
    B.gear(24, 0.2, 0.12, W.biru, sekP, { lubang: 0.04, y: -0.04 }); silZ(B, 0.04, 0.9, 0x8E97AA, sekP, { y: -0.04, z: 0.2 });
    const pit = B.bhg("lenganPitman", B.akar, { y: -0.17, z: 0.62 }); const pitP = B.kumpulan(pit);
    B.kotak(0.08, 0.55, 0.05, 0x596178, pitP, {}).geometry.translate(0, -0.27, 0);
    const pautan = B.sil(0.02, 1, 0x6E778C, pit, {});
    let a = 0, sudut = 0, t = 0;
    return {
      kitar: 720, kamera: { th: 0.55, ph: 1.15, jarak: 0.85 },
      lukis(theta, dt, k) {
        t += dt;
        const sas = k.arah === "kiri" ? 1 : k.arah === "kanan" ? -1 : Math.sin(t * 0.7);
        sudut = ikut(sudut, sas, dt, 2.5); const ad = sudut * Math.PI * 1.6;
        a = ad;
        asP.rotation.x = a; cacP.rotation.x = a; srP.rotation.y = -a;
        const x = -a / (Math.PI * 2) * 0.06; nutG.position.x = x;
        sekP.rotation.z = -x / 0.2 * 1.0; pitP.rotation.z = -x / 0.2 * 1.0;
        zB.kemas(-a / (Math.PI * 2) * 0.45);
        const th2 = pitP.rotation.z, hL = new T.Vector3(0.55 * Math.sin(th2), -0.55 * Math.cos(th2), 0);
        antara(pautan, hL, new T.Vector3(1.0, hL.y, 0));
        return { lencana: Math.abs(sudut) < 0.05 ? "Stereng di tengah" : `Stereng dipusing ke ${sudut > 0 ? "kiri" : "kanan"}`, sub: "Bebola beredar mengurangkan geseran antara cacing dan nat" };
      }
    };
  };

  /* ================= SUSPENSI HADAPAN (WISHBONE BERKEMBAR) ================= */
  A.wishbone = function (B) {
    const { W } = B;
    const rangka = B.bhg("rangka"); B.kotak(0.3, 1.1, 0.7, 0xE1E6EE, rangka, { x: -0.95, y: 0.6, legap: 0.6 });
    const PB = new T.Vector3(-0.8, 0.3, 0), PA = new T.Vector3(-0.78, 0.92, 0), LB = 0.68, LA = 0.48, LK = 0.6;
    const la = B.bhg("lenganAtas"), lb = B.bhg("lenganBawah"), sb = B.bhg("sendiBebola"), bk = B.bhg("buku"), sp = B.bhg("springPenyerap"), rd = B.bhg("roda");
    const mk = (g, w) => [B.sil(0.025, 1, w, g, {}), B.sil(0.025, 1, w, g, {})];
    const laM = mk(la, 0x6E778C), lbM = mk(lb, 0x596178);
    const bjA = B.bola(0.045, W.oren, sb, {}), bjB = B.bola(0.05, W.oren, sb, {});
    const bukuM = B.sil(0.045, 1, 0x3A4157, bk, {});
    const hub = B.kumpulan(rd); const w = roda(B, hub, 0.38, 0.24, {}); w.rotation.y = Math.PI / 2;
    const tiub = B.sil(0.05, 1, 0xC8CDD8, sp, {}), rod = B.sil(0.02, 1, 0x9DA5B7, sp, {}), sprM = B.spring(0.1, 6, 0.016, W.merah, sp, {});
    const atas = new T.Vector3(-0.62, 1.15, 0);
    const z0 = new T.Vector3(0, 0, 0.18);
    let t = 0, lan = 0, c0 = null;
    return {
      kitar: 720, kamera: { th: 0.35, ph: 1.2, jarak: 0.85 },
      lukis(theta, dt, k) {
        t += dt; lan = ikut(lan, k.lantun ? 0.15 * Math.sin(t * 2) : 0, dt, 6);
        const sB = Math.asin(Math.max(-0.6, Math.min(0.6, lan / LB)));
        const BJB = new T.Vector3(PB.x + LB * Math.cos(sB), PB.y + LB * Math.sin(sB), 0);
        // sendi atas: bulatan (PA, LA) ∩ bulatan (BJB, LK)
        const d = PA.distanceTo(BJB), aa = (LA * LA - LK * LK + d * d) / (2 * d), h = Math.sqrt(Math.max(0, LA * LA - aa * aa));
        const ex = new T.Vector3().subVectors(BJB, PA).normalize();
        const p2 = PA.clone().addScaledVector(ex, aa);
        const c1 = new T.Vector3(p2.x + h * ex.y, p2.y - h * ex.x, 0), c2 = new T.Vector3(p2.x - h * ex.y, p2.y + h * ex.x, 0);
        const BJA = c1.y > c2.y ? c1 : c2;
        bjA.position.copy(BJA); bjB.position.copy(BJB);
        antara(laM[0], PA.clone().add(z0), BJA); antara(laM[1], PA.clone().sub(z0), BJA);
        antara(lbM[0], PB.clone().add(z0), BJB); antara(lbM[1], PB.clone().sub(z0), BJB);
        antara(bukuM, BJB, BJA);
        const kc = Math.atan2(BJA.x - BJB.x, BJA.y - BJB.y); if (c0 === null) c0 = kc; const camber = kc - c0;
        const pusat = BJB.clone().lerp(BJA, 0.45); hub.position.set(pusat.x + 0.2, pusat.y, 0); hub.rotation.set(0, 0, -camber);
        w.rotation.z = -t * 3;
        const bawah = PB.clone().lerp(BJB, 0.62).add(new T.Vector3(0, 0.03, 0));
        const paksi = new T.Vector3().subVectors(atas, bawah); const L = paksi.length(); paksi.normalize();
        const tengah = bawah.clone().addScaledVector(paksi, L * 0.55);
        antara(tiub, bawah, tengah); antara(rod, tengah, atas);
        sprM.position.copy(bawah.clone().addScaledVector(paksi, 0.12)); sprM.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), paksi); sprM.scale.y = L - 0.15;
        return { lencana: k.lantun ? "Roda melantun" : "Wishbone berkembar", sub: `Camber ${(camber / D2R).toFixed(1)}° · lengan atas lebih pendek` };
      }
    };
  };

  /* ================= GANDAR HIDUP BELAKANG ================= */
  A.gandarHidup = function (B) {
    const { W } = B;
    const rangka = B.bhg("rangka"); [0.55, -0.55].forEach(z => B.kotak(2.2, 0.12, 0.09, 0xC8CDD8, rangka, { y: 0.95, z, legap: 0.6 }));
    const gandar = B.kumpulan(B.akar, { y: 0.4 });
    const rg = B.bhg("rumahGandar", gandar); B.sil(0.07, 1.55, 0xC8CDD8, rg, { rx: Math.PI / 2, legap: 0.45 });
    const pb = B.bhg("pembeza", gandar); B.bola(0.22, 0xB8C0CF, pb, {}); silX(B, 0.08, 0.3, 0x8E97AA, pb, { x: -0.25 });
    const ag = B.bhg("aciGandar", gandar); const agP = B.kumpulan(ag); B.sil(0.035, 1.75, W.oren, agP, { rx: Math.PI / 2 });
    const rd = B.bhg("roda", gandar), rodaG = [0.95, -0.95].map(z => roda(B, rd, 0.38, 0.24, { z }));
    const aci = B.bhg("aciPacuan"); const aciP = B.kumpulan(aci); silX(B, 0.05, 1, 0xC8CDD8, aciP, {}); B.kotak(0.12, 0.02, 0.105, W.oren, aciP, { y: 0.05 });
    const sd = B.bhg("springDaun"), bl = B.bhg("belenggu"), ph = B.bhg("penyerapHentak");
    const daun = [0.55, -0.55].map(z => {
      const g = B.kumpulan(sd, { z });
      const kepingan = [];
      for (let i = 0; i < 5; i++) {
        const panj = 0.7 - i * 0.12, pts = [], pts2 = [];
        for (let j = 0; j <= 20; j++) { const u = j / 20 * 2 - 1, x = u * panj, y = 0.12 * (1 - u * u) * (panj / 0.7) - i * 0.022; pts.push([x, y]); pts2.unshift([x, y - 0.018]); }
        const m = B.ekstrud(pts.concat(pts2), 0.07, 0x596178, g, {}); kepingan.push(m);
      }
      const bel = B.kumpulan(bl, { x: 0.7, z }); const belM = B.kotak(0.03, 0.15, 0.05, W.oren, bel, {}); belM.geometry.translate(0, 0.075, 0);
      const pen = [B.sil(0.04, 1, 0xFFFFFF, ph, { legap: 0.7 }), B.sil(0.016, 1, 0x9DA5B7, ph, {})];
      return { g, bel, pen, z };
    });
    let t = 0, kiri = 0, kanan = 0, aR = 0;
    return {
      kitar: 720, kamera: { th: 0.9, ph: 1.15, jarak: 0.85 },
      lukis(theta, dt, k) {
        t += dt;
        const sK = k.mod === "satu" ? 0.16 * Math.max(0, Math.sin(t * 2)) : k.mod === "dua" ? 0.12 * Math.sin(t * 2) : 0;
        const sKanan = k.mod === "dua" ? 0.12 * Math.sin(t * 2) : 0;
        kiri = ikut(kiri, sK, dt, 8); kanan = ikut(kanan, sKanan, dt, 8);
        const tengahY = 0.4 + (kiri + kanan) / 2, cond = Math.atan2(kiri - kanan, 1.9);
        gandar.position.y = tengahY; gandar.rotation.x = -cond;
        aR += dt * 4; agP.rotation.z = -aR; rodaG.forEach(r => r.rotation.z = -aR);
        daun.forEach((D, i) => {
          const y = D.z > 0 ? 0.4 + kiri + 0.0 : 0.4 + kanan;
          D.g.position.y = y - 0.19; D.g.scale.y = 1 - (y - 0.4) * 2.2;
          D.bel.position.y = y - 0.1; D.bel.rotation.z = (y - 0.4) * 1.5;
          const bawahP = new T.Vector3(0.2, y - 0.05, D.z * 0.85), atasP = new T.Vector3(0.45, 0.95, D.z * 0.85);
          const tg = bawahP.clone().lerp(atasP, 0.55); antara(D.pen[0], bawahP, tg); antara(D.pen[1], tg, atasP);
        });
        const a = new T.Vector3(-1.4, 0.55, 0), b = new T.Vector3(-0.25, tengahY, 0), d = new T.Vector3().subVectors(b, a);
        aciP.position.copy(a).addScaledVector(d, 0.5); aciP.scale.set(d.length(), 1, 1); aciP.quaternion.setFromUnitVectors(new T.Vector3(1, 0, 0), d.clone().normalize()); aciP.rotateX(aR * 3.7);
        return { lencana: k.mod === "satu" ? "Satu roda naik: seluruh gandar condong" : k.mod === "dua" ? "Kedua-dua roda melalui bonggol" : "Gandar hidup belakang", sub: `Kecondongan gandar ${(cond / D2R).toFixed(1)}°` };
      }
    };
  };
})();
