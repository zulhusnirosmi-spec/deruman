/* =========================================================
   Deruman — kit pentas 3D
   Membina pentas three.js (r149, lesen MIT, vendor/three.min.js):
   kamera orbit, zum, pusing suku, grid lantai, label petunjuk
   dengan garis penunjuk, sorotan komponen dan pilih dengan klik.
   Setiap adegan dibina oleh fungsi dalam window.ADEGAN3D.
   ========================================================= */
(function () {
  "use strict";
  const T = window.THREE;
  if (!T) return;
  if (T.ColorManagement) T.ColorManagement.legacyMode = false;

  const W = {
    biru: 0x00B7CD, krim: 0xFFF1D1, oren: 0xFF9100, merah: 0xDF301C, dakwat: 0x1D2142, putih: 0xFFFFFF,
    logam: 0xC8CDD8, logam2: 0x9DA5B7, gelap: 0x596178, kerat: 0xFFD49A, getah: 0x2C3040, minyak: 0xE9A21A,
    penyejuk: 0x2EC4DB, udara: 0x8FDDEA, ekzos: 0xDF301C, tembaga: 0xC98048, hijau: 0x3BB273, kuning: 0xFFC83D,
    biruTua: 0x2C6FB7, ungu: 0x7B61C9
  };

  function bahan(warna, o = {}) {
    const m = new T.MeshStandardMaterial({
      color: warna, metalness: o.logam ?? 0.25, roughness: o.kasar ?? 0.55,
      transparent: !!o.lutsinar || (o.legap ?? 1) < 1, opacity: o.legap ?? 1,
      side: o.duaMuka ? T.DoubleSide : T.FrontSide, flatShading: !!o.rata,
      emissive: o.sinar ? new T.Color(o.sinar) : new T.Color(0x000000), emissiveIntensity: o.sinar ? (o.kuatSinar ?? 1) : 0,
      depthWrite: o.depthWrite ?? !((o.legap ?? 1) < 1)
    });
    return m;
  }

  /* ---------- Pembina: alat untuk adegan ---------- */
  function Pembina(akar) {
    const bahagian = {}, sauh = {}, zarahSemua = [];
    const B = {
      T, W, akar, bahagian, sauh,
      v: (x, y, z) => new T.Vector3(x, y, z),
      kumpulan(induk = akar, p) { const g = new T.Group(); induk.add(g); if (p) letak(g, p); return g; },
      /* Kumpulan yang mewakili satu komponen (boleh ditekan) */
      bhg(id, induk = akar, p) {
        let g = bahagian[id];
        if (!g) { g = new T.Group(); g.userData.part = id; induk.add(g); bahagian[id] = g; if (p) letak(g, p); }
        return g;
      },
      mesh(geo, warna, induk = akar, o = {}) {
        const m = new T.Mesh(geo, bahan(warna, o));
        induk.add(m); letak(m, o);
        if (o.tiadaFokus) m.userData.tiadaFokus = true;
        return m;
      },
      sil(r, h, warna, induk, o = {}) {
        const g = new T.CylinderGeometry(o.r2 ?? r, r, h, o.seg ?? 32, 1, !!o.buka, o.mula ?? 0, o.panjang ?? Math.PI * 2);
        return B.mesh(g, warna, induk, Object.assign({ duaMuka: !!o.buka }, o));
      },
      kotak(w, h, d, warna, induk, o = {}) { return B.mesh(new T.BoxGeometry(w, h, d), warna, induk, o); },
      bola(r, warna, induk, o = {}) { return B.mesh(new T.SphereGeometry(r, o.seg ?? 20, o.seg2 ?? 14), warna, induk, o); },
      torus(R, r, warna, induk, o = {}) { return B.mesh(new T.TorusGeometry(R, r, o.seg2 ?? 12, o.seg ?? 48, o.arka ?? Math.PI * 2), warna, induk, o); },
      lengkung(titik, tertutup) { return new T.CatmullRomCurve3(titik.map(p => Array.isArray(p) ? new T.Vector3(...p) : p), !!tertutup, "catmullrom", 0.2); },
      paip(titik, r, warna, induk, o = {}) {
        const lk = typeof titik.getPointAt === "function", c = lk ? titik : B.lengkung(titik, o.tertutup);
        const m = B.mesh(new T.TubeGeometry(c, o.seg ?? (lk ? 64 : Math.max(24, titik.length * 12)), r, o.segR ?? 12, !!o.tertutup), warna, induk, o);
        m.userData.lengkung = c; return m;
      },
      /* Gear: profil gigi diekstrud sepanjang paksi z, berpusat */
      gear(n, r, tebal, warna, induk, o = {}) {
        const s = new T.Shape(), d = o.dalam ?? Math.min(0.08, r * 0.16), lb = o.lubang ?? r * 0.28;
        for (let i = 0; i < n; i++) {
          const a0 = (i / n) * Math.PI * 2, da = Math.PI * 2 / n;
          const pts = [[a0, r - d], [a0 + da * 0.18, r], [a0 + da * 0.5, r], [a0 + da * 0.68, r - d]];
          pts.forEach(([a, rr], k) => { const x = rr * Math.cos(a), y = rr * Math.sin(a); (i === 0 && k === 0) ? s.moveTo(x, y) : s.lineTo(x, y); });
        }
        s.closePath();
        if (lb > 0) { const h = new T.Path(); h.absarc(0, 0, lb, 0, Math.PI * 2, true); s.holes.push(h); }
        const g = new T.ExtrudeGeometry(s, { depth: tebal, bevelEnabled: false, curveSegments: 6 });
        g.translate(0, 0, -tebal / 2);
        return B.mesh(g, warna, induk, Object.assign({ logam: 0.45, kasar: 0.4 }, o));
      },
      /* Bentuk 2D (senarai titik) diekstrud sepanjang z */
      ekstrud(titik, tebal, warna, induk, o = {}) {
        const s = new T.Shape(); titik.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath();
        const g = new T.ExtrudeGeometry(s, { depth: tebal, bevelEnabled: false, curveSegments: 16 }); g.translate(0, 0, -tebal / 2);
        return B.mesh(g, warna, induk, o);
      },
      /* Spring heliks sepanjang y, tinggi 1 (skala y untuk mampat) */
      spring(r, lilit, wayar, warna, induk, o = {}) {
        const pts = [], N = lilit * 24;
        for (let i = 0; i <= N; i++) { const a = i / 24 * Math.PI * 2; pts.push(new T.Vector3(r * Math.cos(a), i / N, r * Math.sin(a))); }
        const m = B.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), N * 2, wayar, 6, false), warna, induk, Object.assign({ logam: 0.5, kasar: 0.35 }, o));
        return m;
      },
      /* Blok yang dipotong separuh (separuh belakang sahaja), dengan lubang silinder separuh */
      blokKerat(lebar, dalam, tinggi, lubang, warna, induk, o = {}) {
        const s = new T.Shape(), x0 = -lebar / 2, x1 = lebar / 2;
        s.moveTo(x0, 0);
        [...lubang].sort((a, b) => a.x - b.x).forEach(({ x, r }) => {
          s.lineTo(x - r, 0);
          for (let i = 0; i <= 24; i++) { const a = Math.PI - (i / 24) * Math.PI; s.lineTo(x + r * Math.cos(a), r * Math.sin(a)); }
        });
        s.lineTo(x1, 0); s.lineTo(x1, dalam / 2); s.lineTo(x0, dalam / 2); s.closePath();
        const g = new T.ExtrudeGeometry(s, { depth: tinggi, bevelEnabled: false, curveSegments: 24 });
        g.rotateX(-Math.PI / 2); // (x, s, e) -> (x, e, -s)
        const m = B.mesh(g, warna, induk, Object.assign({ kasar: 0.7, logam: 0.15 }, o));
        // Muka keratan (warna berbeza supaya nampak dipotong)
        if (o.kerat !== false) {
          const tepi = [x0, ...[...lubang].sort((a, b) => a.x - b.x).flatMap(({ x, r }) => [x - r, x + r]), x1];
          for (let i = 0; i < tepi.length; i += 2) {
            const w = tepi[i + 1] - tepi[i]; if (w <= 0.001) continue;
            const p = B.mesh(new T.PlaneGeometry(w, tinggi), o.warnaKerat ?? W.kerat, m.parent, { duaMuka: true, kasar: 0.9, logam: 0 });
            p.position.set(m.position.x + (tepi[i] + tepi[i + 1]) / 2, m.position.y + tinggi / 2, m.position.z + 0.002);
          }
        }
        return m;
      },
      /* Zarah aliran di sepanjang lengkung */
      zarah(lengkung, n, warna, induk = akar, o = {}) {
        const geo = new T.SphereGeometry(o.saiz ?? 0.025, 8, 6);
        const mat = new T.MeshBasicMaterial({ color: warna, transparent: true, opacity: o.legap ?? 0.95, depthWrite: false });
        const im = new T.InstancedMesh(geo, mat, n); im.userData.tiadaFokus = true; im.frustumCulled = false;
        induk.add(im);
        const dummy = new T.Object3D(), tmp = new T.Vector3();
        const z = {
          mesh: im, warna: (c) => mat.color.set(c),
          kemas(t, nampak = true, skala = 1) {
            im.visible = nampak; if (!nampak) return;
            for (let i = 0; i < n; i++) {
              const u = ((i / n + t) % 1 + 1) % 1;
              lengkung.getPointAt(u, tmp); dummy.position.copy(tmp);
              const s = skala * (o.taper ? 0.4 + 0.6 * Math.sin(Math.PI * u) : 1); dummy.scale.setScalar(s);
              dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix);
            }
            im.instanceMatrix.needsUpdate = true;
          }
        };
        zarahSemua.push(z); return z;
      },
      /* Teks pada satah (nombor silinder, tanda) */
      teks(str, h, warna, induk = akar, o = {}) {
        const c = document.createElement("canvas"), x = c.getContext("2d"); c.width = 256; c.height = 128;
        x.fillStyle = o.latar || "#1D2142"; const rr = 40;
        x.beginPath(); x.roundRect ? x.roundRect(4, 4, 248, 120, rr) : x.rect(4, 4, 248, 120); x.fill();
        x.fillStyle = o.warnaTeks || "#FFFFFF"; x.font = "700 76px 'Baloo 2', system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(str, 128, 70);
        const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding;
        const m = new T.Mesh(new T.PlaneGeometry(h * 2, h), new T.MeshBasicMaterial({ map: tx, transparent: true, side: T.DoubleSide, depthWrite: false }));
        induk.add(m); letak(m, o); return m;
      },
      /* Titik sauh label (koordinat setempat bahagian) */
      sauhKe(id, x, y, z) { sauh[id] = new T.Vector3(x, y, z); },
      bahan
    };
    return B;
  }
  function letak(o, p) {
    if (p.x !== undefined) o.position.x = p.x; if (p.y !== undefined) o.position.y = p.y; if (p.z !== undefined) o.position.z = p.z;
    if (p.rx !== undefined) o.rotation.x = p.rx; if (p.ry !== undefined) o.rotation.y = p.ry; if (p.rz !== undefined) o.rotation.z = p.rz;
    if (p.s !== undefined) o.scale.setScalar(p.s);
  }

  /* ---------- Pentas ---------- */
  function Pentas(host, opsyen = {}) {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.domElement.className = "pentas-kanvas";
    host.prepend(renderer.domElement);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(32, 1, 0.05, 200);
    scene.add(new T.HemisphereLight(0xFFFFFF, 0xF3DDB0, 0.95));
    const dl = new T.DirectionalLight(0xFFFFFF, 0.85); dl.position.set(3, 6, 5); scene.add(dl);
    const dl2 = new T.DirectionalLight(0xCFF4FA, 0.35); dl2.position.set(-5, 2, -3); scene.add(dl2);

    let akar = null, adegan = null, grid = null, B = null, nama = {};
    const lapisLabel = document.createElement("div"); lapisLabel.className = "label-lapis"; host.appendChild(lapisLabel);
    const svgGaris = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svgGaris.setAttribute("class", "label-garis"); host.appendChild(svgGaris);

    const orbit = { th: 0.5, ph: 1.15, r: 6, sasaran: new T.Vector3(), lalai: null, kej: { th: 0.5, ph: 1.15, r: 6 } };
    const tetap = { label: true, grid: true, pusing: false, kurang: false };
    let fokus = { pilih: null, sorot: [], hover: null }, labelEl = {};
    let terbiar = 0;

    function saiz() {
      const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      svgGaris.setAttribute("viewBox", `0 0 ${w} ${h}`);
    }
    new ResizeObserver(saiz).observe(host);

    function muat(fn, cfg, senaraiKomponen) {
      if (akar) { scene.remove(akar); buang(akar); }
      akar = new T.Group(); scene.add(akar);
      B = Pembina(akar);
      adegan = fn(B, cfg || {});
      nama = {}; (senaraiKomponen || []).forEach(([id, n]) => nama[id] = n);
      // simpan bahan asal
      akar.traverse(o => {
        if (o.isMesh && !o.isInstancedMesh) {
          o.material = o.material.clone();
          o.userData.asal = { legap: o.material.opacity, lutsinar: o.material.transparent, sinar: o.material.emissive ? o.material.emissive.clone() : null, kuat: o.material.emissiveIntensity, dw: o.material.depthWrite };
        }
      });
      adegan.lukis && adegan.lukis(adegan.mula ?? 0, 0, {});
      akar.updateMatrixWorld(true);
      // bingkai kamera
      const box = new T.Box3().setFromObject(akar), sfera = box.getBoundingSphere(new T.Sphere());
      const k = adegan.kamera || {};
      orbit.sasaran.copy(k.sasaran ? new T.Vector3(...k.sasaran) : sfera.center);
      saiz();
      const fv = T.MathUtils.degToRad(camera.fov / 2), fh = Math.atan(Math.tan(fv) * (camera.aspect || 1));
      const jarak = (k.jarak ?? 1) * sfera.radius / Math.sin(Math.min(fv, fh)) * 1.02;
      orbit.lalai = { th: k.th ?? 0.55, ph: k.ph ?? 1.18, r: jarak };
      Object.assign(orbit.kej, orbit.lalai); Object.assign(orbit, { th: orbit.lalai.th, ph: orbit.lalai.ph, r: orbit.lalai.r * 1.25 });
      // grid lantai
      if (grid) scene.remove(grid);
      const gs = Math.ceil(sfera.radius * 4);
      grid = new T.GridHelper(gs, Math.max(8, Math.round(gs / 0.25)), 0xE7C58C, 0xF1DDB6);
      grid.position.copy(orbit.sasaran); grid.position.y = box.min.y - 0.02;
      grid.material.transparent = true; grid.material.opacity = 0.55; grid.visible = tetap.grid;
      scene.add(grid);
      // label
      lapisLabel.innerHTML = ""; labelEl = {};
      Object.keys(nama).forEach(id => {
        if (!B.bahagian[id]) return;
        const b = document.createElement("button"); b.type = "button"; b.className = "label3d"; b.textContent = nama[id]; b.dataset.part = id;
        b.addEventListener("click", e => { e.stopPropagation(); opsyen.onPilih && opsyen.onPilih(id); });
        b.addEventListener("pointerenter", () => setHover(id)); b.addEventListener("pointerleave", () => setHover(null));
        lapisLabel.appendChild(b); labelEl[id] = b;
      });
      // sauh lalai: atas tengah kotak sempadan setempat
      Object.entries(B.bahagian).forEach(([id, g]) => {
        if (B.sauh[id]) return;
        const sasar = g.children.length > 1 && g.children[0].isGroup ? g.children[0] : g;
        let bx = new T.Box3().setFromObject(sasar); if (bx.isEmpty()) bx = new T.Box3().setFromObject(g); if (bx.isEmpty()) return;
        const c = bx.getCenter(new T.Vector3()); c.y = bx.max.y - (bx.max.y - bx.min.y) * 0.15;
        B.sauh[id] = g.worldToLocal(c);
      });
      fokus = { pilih: null, sorot: [], hover: null }; gunaFokus();
      saiz();
      return adegan;
    }
    function buang(o) { o.traverse(c => { if (c.geometry) c.geometry.dispose(); if (c.material) (Array.isArray(c.material) ? c.material : [c.material]).forEach(m => m.dispose()); }); }

    /* ---- sorotan ---- */
    const OREN = new T.Color(W.oren), BIRU = new T.Color(W.biru);
    function idBagi(o) { while (o && o !== akar) { if (o.userData.part) return o.userData.part; o = o.parent; } return null; }
    function gunaFokus() {
      if (!akar) return;
      const { pilih, sorot, hover } = fokus;
      akar.traverse(o => {
        if (!o.isMesh || !o.userData.asal) return;
        const id = idBagi(o), a = o.userData.asal, m = o.material;
        let legap = a.legap, sinar = a.sinar, kuat = a.kuat;
        if (pilih) {
          if (id === pilih) { sinar = OREN; kuat = 0.38; }
          else if (!o.userData.tiadaFokus) legap = Math.min(a.legap, 0.16);
        } else if (sorot.length && id && sorot.includes(id)) { sinar = OREN; kuat = 0.28; }
        if (hover && id === hover && id !== pilih) { sinar = BIRU; kuat = 0.32; }
        m.opacity = legap; m.transparent = a.lutsinar || legap < 1; m.depthWrite = legap < 1 ? false : a.dw;
        if (m.emissive && sinar) { m.emissive.copy(sinar); m.emissiveIntensity = kuat; }
      });
      Object.entries(labelEl).forEach(([id, el]) => {
        el.classList.toggle("dipilih", id === pilih);
        el.classList.toggle("disorot", !pilih && sorot.includes(id));
        el.classList.toggle("malap", !!pilih && id !== pilih);
      });
    }
    function setHover(id) { if (fokus.hover !== id) { fokus.hover = id; gunaFokus(); host.style.cursor = id ? "pointer" : ""; } }

    /* ---- kawalan orbit ---- */
    const ptr = new Map(); let seret = null, pinch = 0;
    const ray = new T.Raycaster(), nd = new T.Vector2();
    function pilihDi(x, y) {
      if (!akar) return null;
      const r = renderer.domElement.getBoundingClientRect();
      nd.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(nd, camera);
      const hit = ray.intersectObject(akar, true).find(h => h.object.isMesh && !h.object.isInstancedMesh && h.object.visible && idBagi(h.object) && nama[idBagi(h.object)] && h.object.material.opacity > 0.2);
      return hit ? idBagi(hit.object) : null;
    }
    const kanvas = renderer.domElement;
    kanvas.addEventListener("pointerdown", e => {
      kanvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptr.size === 1) seret = { x: e.clientX, y: e.clientY, gerak: 0 };
      if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); seret = null; }
      terbiar = 0;
    });
    kanvas.addEventListener("pointermove", e => {
      if (!ptr.has(e.pointerId)) { if (e.pointerType === "mouse") setHover(pilihDi(e.clientX, e.clientY)); return; }
      const p = ptr.get(e.pointerId); const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (ptr.size === 2) {
        const [a, b] = [...ptr.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch) zum(pinch / d); pinch = d;
      } else if (seret) {
        seret.gerak += Math.abs(dx) + Math.abs(dy);
        orbit.kej.th -= dx * 0.008; orbit.kej.ph = T.MathUtils.clamp(orbit.kej.ph - dy * 0.006, 0.2, Math.PI - 0.25);
      }
      terbiar = 0;
    });
    const habis = e => {
      if (seret && seret.gerak < 6 && ptr.size === 1) { const id = pilihDi(e.clientX, e.clientY); opsyen.onPilih && opsyen.onPilih(id); }
      ptr.delete(e.pointerId); if (!ptr.size) seret = null; pinch = 0;
    };
    kanvas.addEventListener("pointerup", habis); kanvas.addEventListener("pointercancel", e => { ptr.delete(e.pointerId); seret = null; });
    kanvas.addEventListener("pointerleave", () => setHover(null));
    kanvas.addEventListener("wheel", e => { e.preventDefault(); zum(e.deltaY > 0 ? 1.1 : 1 / 1.1); terbiar = 0; }, { passive: false });
    function zum(f) { if (!orbit.lalai) return; orbit.kej.r = T.MathUtils.clamp(orbit.kej.r * f, orbit.lalai.r * 0.35, orbit.lalai.r * 2.4); }

    /* ---- label ---- */
    const tmp = new T.Vector3();
    function kemasLabel() {
      const w = host.clientWidth, h = host.clientHeight;
      lapisLabel.hidden = svgGaris.style.display = "";
      if (!tetap.label || !akar) { lapisLabel.hidden = true; svgGaris.style.display = "none"; return; }
      const titik = [];
      Object.entries(labelEl).forEach(([id, el]) => {
        const g = B.bahagian[id];
        let nampak = false; g.traverse(o => { if (o.isMesh && o.visible) nampak = true; });
        let p = g.visible && nampak; let v = null;
        if (p) { v = g.localToWorld(tmp.copy(B.sauh[id] || new T.Vector3())).project(camera); p = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1; }
        el.hidden = !p; if (!p) return;
        const sx = (v.x + 1) / 2 * w, sy = (1 - v.y) / 2 * h;
        titik.push({ id, el, sx, sy, kiri: sx < w / 2 });
      });
      let garis = "";
      [true, false].forEach(kiri => {
        const s = titik.filter(t => t.kiri === kiri).sort((a, b) => a.sy - b.sy);
        const jarak = 30; let akhir = -1e9;
        s.forEach(t => { t.ly = Math.max(t.sy, akhir + jarak, 18); akhir = t.ly; });
        // tolak ke atas jika melebihi bawah
        let had = h - 60; for (let i = s.length - 1; i >= 0; i--) { if (s[i].ly > had) s[i].ly = had; had = s[i].ly - jarak; }
        s.forEach(t => {
          const lw = t.el.offsetWidth || 90, lebar = Math.min(110, w * 0.16);
          let lx = kiri ? Math.min(t.sx - lebar, w * 0.5 - 60) - lw : Math.max(t.sx + lebar, w * 0.5 + 60);
          lx = T.MathUtils.clamp(lx, 6, w - lw - 6);
          t.el.style.transform = `translate(${lx}px, ${t.ly - 13}px)`;
          const ex = kiri ? lx + lw : lx;
          garis += `<path d="M${t.sx.toFixed(1)},${t.sy.toFixed(1)} L${(kiri ? ex + 10 : ex - 10).toFixed(1)},${t.ly.toFixed(1)} L${ex.toFixed(1)},${t.ly.toFixed(1)}" class="${t.el.className.replace("label3d", "").trim()}"/><circle cx="${t.sx.toFixed(1)}" cy="${t.sy.toFixed(1)}" r="3"/>`;
        });
      });
      svgGaris.innerHTML = garis;
    }

    /* ---- gelung ---- */
    function lukis(theta, dt, keadaan) {
      if (!akar || !adegan) return null;
      // turntable
      terbiar += dt;
      if (tetap.pusing && !tetap.kurang && terbiar > 4) { orbit.kej.th += Math.PI / 2; terbiar = -2; }
      const k = tetap.kurang ? 1 : 1 - Math.pow(0.0015, dt);
      orbit.th += (orbit.kej.th - orbit.th) * k; orbit.ph += (orbit.kej.ph - orbit.ph) * k; orbit.r += (orbit.kej.r - orbit.r) * k;
      const sp = Math.sin(orbit.ph);
      camera.position.set(orbit.sasaran.x + orbit.r * sp * Math.sin(orbit.th), orbit.sasaran.y + orbit.r * Math.cos(orbit.ph), orbit.sasaran.z + orbit.r * sp * Math.cos(orbit.th));
      camera.lookAt(orbit.sasaran);
      const hasil = adegan.lukis(theta, dt, keadaan || {}) || {};
      renderer.render(scene, camera);
      kemasLabel();
      return hasil;
    }

    return {
      renderer, scene, camera, muat, lukis,
      fokus(f) { Object.assign(fokus, f); gunaFokus(); },
      zum,
      pusingSuku() { orbit.kej.th += Math.PI / 2; terbiar = 0; },
      setSemula() { if (orbit.lalai) Object.assign(orbit.kej, orbit.lalai); terbiar = 0; },
      tetapan(t) { Object.assign(tetap, t); if (grid) grid.visible = tetap.grid; },
      get adegan() { return adegan; }
    };
  }

  window.Kit3D = { Pentas, W, bahan, sokong: () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } } };
  window.ADEGAN3D = window.ADEGAN3D || {};
})();
