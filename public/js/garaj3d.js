/* =========================================================
   Deruman — Garaj 3D
   1) Hero: kereta 3D yang terurai menjadi zarah di bawah kursor
      dan bercantum semula (diadaptasi daripada "hover-particle-dissolve",
      MengTo/Skills, lesen MIT).
   2) Rak: kenderaan 3D yang berpusing ikut kursor (diadaptasi daripada
      "3d-feature-objects", MengTo/Skills, lesen MIT).
   Model dibina daripada siluet sisi (window.SILUET) setiap jenis badan.
   Memerlukan js/vendor/three.min.js (Three.js, MIT).
   ========================================================= */
(function () {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  /* Warna cat (gaya mainan, bukan warna rasmi pengeluar) */
  const CAT = {
    axia: 0x2F8CFF, myvi: 0xE8384F, bezza: 0xC9D2DC, ativa: 0xFFC83D, alza: 0x16B88A, saga: 0xF3F5F8,
    x50: 0xFF7A2F, x70: 0x3A4A7A, s70: 0x8E9BB0, emas7: 0x5FE3F2, city: 0x9A2E3F, vios: 0xE9EDF2,
    civicr: 0xF5F7FA, hilux: 0xE9EEF3, dmax: 0xD9622B, atto3: 0x7A5CFF, y15: 0x1E7FD8, ex5: 0xC0392B
  };
  const warna = id => CAT[id] ?? 0x2F8CFF;

  /* ---------- Penghurai laluan SVG ringkas (M L Q A Z, mutlak) ---------- */
  function svgToShapes(d, map) {
    const tok = d.match(/[MLQAZ]|-?\d*\.?\d+/g);
    const shapes = []; let s = null, i = 0, cx = 0, cy = 0, cmd = "";
    const num = () => parseFloat(tok[i++]);
    while (i < tok.length) {
      if (/[MLQAZ]/.test(tok[i])) cmd = tok[i++];
      if (cmd === "M") { cx = num(); cy = num(); s = new THREE.Shape(); shapes.push(s); s.moveTo(...map(cx, cy)); cmd = "L"; }
      else if (cmd === "L") { cx = num(); cy = num(); s.lineTo(...map(cx, cy)); }
      else if (cmd === "Q") { const qx = num(), qy = num(); cx = num(); cy = num(); s.quadraticCurveTo(...map(qx, qy), ...map(cx, cy)); }
      else if (cmd === "A") {
        const r = num(); num(); num(); const large = num(), sweep = num(); const x = num(), y = num();
        arcPts(cx, cy, x, y, r, large, sweep).forEach(p => s.lineTo(...map(p[0], p[1])));
        cx = x; cy = y;
      } else if (cmd === "Z") { s.closePath(); cmd = ""; }
      else i++;
    }
    return shapes;
  }
  function arcPts(x1, y1, x2, y2, r, large, sweep) {
    const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, d2 = dx * dx + dy * dy;
    r = Math.max(r, Math.sqrt(d2));
    const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (r * r - d2) / d2));
    const ccx = k * dy + (x1 + x2) / 2, ccy = -k * dx + (y1 + y2) / 2;
    let a1 = Math.atan2(y1 - ccy, x1 - ccx), a2 = Math.atan2(y2 - ccy, x2 - ccx), da = a2 - a1;
    if (sweep && da < 0) da += Math.PI * 2; if (!sweep && da > 0) da -= Math.PI * 2;
    const out = []; for (let j = 1; j <= 14; j++) { const a = a1 + da * j / 14; out.push([ccx + r * Math.cos(a), ccy + r * Math.sin(a)]); }
    return out;
  }
  function bboxOf(d) {
    const n = d.match(/-?\d*\.?\d+/g).map(Number); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    // ambil pasangan koordinat sahaja daripada arahan M/L/Q (A diabaikan: ia sudah di dalam kotak)
    d.replace(/([MLQ])([^MLQAZ]*)/g, (_, c, a) => { const v = a.match(/-?\d*\.?\d+/g) || []; for (let k = 0; k + 1 < v.length; k += 2) { x0 = Math.min(x0, +v[k]); x1 = Math.max(x1, +v[k]); y0 = Math.min(y0, +v[k + 1]); y1 = Math.max(y1, +v[k + 1]); } });
    return { x0, x1, y0, y1 };
  }

  /* ---------- Bahan: cat berkilat + kaca + hakisan zarah ---------- */
  const EROSI = [
    "uniform vec3 brush; uniform float amount;",
    "float erosion(vec3 p){",
    " float grain=.05*sin(dot(p,vec3(17.,11.,13.)))+.03*cos(dot(p,vec3(-13.,27.,21.)));",
    " return clamp(.06+distance(p,brush)*.62+grain,.04,1.6);",
    "}"
  ].join("\n");
  function bahanCat(color, shared, glassY) {
    return new THREE.ShaderMaterial({
      uniforms: Object.assign({ uColor: { value: new THREE.Color(color) }, uWaist: { value: glassY } }, shared),
      vertexShader: "varying vec3 home,n,v,wn; void main(){home=position; wn=normal; vec4 p=modelViewMatrix*vec4(position,1.); n=normalMatrix*normal; v=-p.xyz; gl_Position=projectionMatrix*p;}",
      fragmentShader: EROSI + [
        "uniform vec3 uColor; uniform float uWaist; varying vec3 home,n,v,wn;",
        "void main(){ if(erosion(home)<amount) discard;",
        " vec3 N=normalize(n), V=normalize(v);",
        " vec3 base=uColor; float gloss=1.;",
        " if(home.y>uWaist && abs(wn.z)<.55 && wn.y<.965){ base=vec3(.05,.09,.15); gloss=1.6; }",
        " vec3 L=normalize(vec3(-.45,.85,.6)); float dif=max(dot(N,L),0.);",
        " vec3 R=reflect(-V,N); float spec=pow(max(dot(R,L),0.),48.)*gloss;",
        " float rim=pow(1.-max(dot(N,V),0.),2.6);",
        " vec3 env=mix(vec3(.08,.06,.16),vec3(.45,.75,1.),smoothstep(-.3,.6,R.y));",
        " vec3 c=base*(.28+.72*dif)+env*.22*gloss+vec3(1.)*spec*.9+vec3(.17,.83,.95)*rim*.55;",
        " gl_FragColor=vec4(c,1.);}"
      ].join("\n")
    });
  }

  /* ---------- Pembina model ---------- */
  const LEBAR = { hatchback: 1.44, sedan: 1.52, suv: 1.62, mpv: 1.58, pikap: 1.66 };
  const phong = (c, s = 60) => new THREE.MeshPhongMaterial({ color: c, shininess: s, specular: 0x8899aa });
  const tayar = phong(0x14161c, 8), rim = phong(0xcfd8e3, 90), krom = phong(0xb8c4d2, 100), gelap = phong(0x2a3140, 30);
  const lampuD = new THREE.MeshBasicMaterial({ color: 0xFFF4C8 }), lampuB = new THREE.MeshBasicMaterial({ color: 0xFF3A4F });

  function tirus(geo, waist, roof, half) {
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k), y = p.getY(k); let z = p.getZ(k);
      const t = THREE.MathUtils.smoothstep(y, waist, roof);
      const xn = Math.min(1, Math.abs(x) / half);
      z *= (1 - .2 * t) * (1 - .1 * Math.pow(xn, 4));
      p.setZ(k, z);
    }
    p.needsUpdate = true;
  }
  function roda(g, x, y, z, r, w) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 32), tayar); t.rotation.x = Math.PI / 2; t.position.set(x, y, z); g.add(t);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r * .62, r * .62, w + .02, 24), rim); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); g.add(m);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(r * .2, r * .2, w + .04, 16), gelap); h.rotation.x = Math.PI / 2; h.position.set(x, y, z); g.add(h);
    for (let s = 0; s < 5; s++) { const b = new THREE.Mesh(new THREE.BoxGeometry(r * 1.05, r * .12, w + .03), krom); b.position.set(x, y, z); b.rotation.z = s * Math.PI / 5; g.add(b); }
  }

  /* Pulangkan { group, body (Mesh untuk zarah), mats[] } dengan uniform hakisan bersama */
  function bina(v, shared) {
    const g = new THREE.Group(), mats = [];
    if (v.badan === "motosikal") return binaMoto(v, shared, g, mats);
    const b = window.SILUET[v.badan] || window.SILUET.sedan;
    const bb = bboxOf(b.body), r = (b.big ? 28 : 26), ground = 118 + r;
    const cxs = (bb.x0 + bb.x1) / 2, S = 100;
    const map = (x, y) => [(x - cxs) / S, (ground - y) / S];
    const W = LEBAR[v.badan] || 1.5, half = (bb.x1 - bb.x0) / 2 / S;
    const winBox = bboxOf(b.win), waist = (ground - winBox.y1) / S - .02, roof = (ground - bb.y0) / S;

    const opt = { depth: W, bevelEnabled: true, bevelThickness: .07, bevelSize: .045, bevelSegments: 4, curveSegments: 10 };
    const body = new THREE.ExtrudeGeometry(svgToShapes(b.body, map), opt); body.translate(0, 0, -W / 2); tirus(body, waist, roof, half);
    const mat = bahanCat(warna(v.id), shared, waist); mats.push(mat);
    const mesh = new THREE.Mesh(body, mat); g.add(mesh);

    const kaca = new THREE.ExtrudeGeometry(svgToShapes(b.win, map), { depth: W + .17, bevelEnabled: false, curveSegments: 8 });
    kaca.translate(0, 0, -(W + .17) / 2); tirus(kaca, waist, roof, half);
    const kmat = bahanCat(0x0c1626, shared, 99); mats.push(kmat);
    g.add(new THREE.Mesh(kaca, kmat));

    const [w1, w2] = b.wheels, ry = (ground - 118) / S, rr = (r - 2) / S, zw = W / 2 - .06;
    [w1, w2].forEach(wx => { roda(g, (wx - cxs) / S, ry, zw, rr, .24); roda(g, (wx - cxs) / S, ry, -zw, rr, .24); });

    // lampu hadapan (kiri, x kecil) dan belakang
    const front = (bb.x0 - cxs) / S, back = (bb.x1 - cxs) / S, ly = (ground - (v.badan === "pikap" || v.badan === "suv" ? 84 : 94)) / S;
    [1, -1].forEach(sg => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(.05, .07, .3), lampuD); hl.position.set(front + .01, ly, sg * (W / 2 - .24)); g.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(.05, .07, .26), lampuB); tl.position.set(back - .01, ly + .02, sg * (W / 2 - .22)); g.add(tl);
    });
    if (v.badan === "pikap") { // bak belakang terbuka
      const bed = new THREE.Mesh(new THREE.BoxGeometry(1.25, .05, W - .1), gelap); bed.position.set((310 - cxs) / S + .02, (ground - 70) / S - .03, 0); g.add(bed);
    }
    g.userData = { len: half * 2, height: roof };
    return { group: g, body: mesh, mats };
  }

  function binaMoto(v, shared, g, mats) {
    const S = 100, ground = 146, cxs = 202, map = (x, y) => [(x - cxs) / S, (ground - y) / S];
    const P = (x, y) => new THREE.Vector3((x - cxs) / S, (ground - y) / S, 0);
    const d = "M140,48 L162,42 L176,90 L198,99 L226,97 L238,76 L298,70 L326,62 L322,84 L294,98 L262,102 L232,110 L196,114 L160,106 Z";
    const body = new THREE.ExtrudeGeometry(svgToShapes(d, map), { depth: .34, bevelEnabled: true, bevelThickness: .06, bevelSize: .04, bevelSegments: 4, curveSegments: 8 });
    body.translate(0, 0, -.17);
    const mat = bahanCat(warna(v.id), shared, 99); mats.push(mat);
    const mesh = new THREE.Mesh(body, mat); g.add(mesh);
    const seat = new THREE.ExtrudeGeometry(svgToShapes("M206,66 Q252,52 310,58 L308,68 Q258,64 212,74 Z", map), { depth: .3, bevelEnabled: true, bevelThickness: .03, bevelSize: .02, bevelSegments: 2 });
    seat.translate(0, 0, -.15); g.add(new THREE.Mesh(seat, phong(0x15171d, 20)));
    const tiub = (a, b, r = .035, m = krom) => { const len = a.distanceTo(b), c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), m); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); g.add(c); return c; };
    [.09, -.09].forEach(z => { const a = P(112, 114), b = P(146, 44); a.z = b.z = z; tiub(a, b); const c = P(292, 114), e = P(232, 104); c.z = e.z = z; tiub(c, e, .03, gelap); });
    const hb = tiub(new THREE.Vector3((150 - cxs) / S, (ground - 38) / S, -.42), new THREE.Vector3((150 - cxs) / S, (ground - 38) / S, .42), .028, gelap);
    const eng = new THREE.Mesh(new THREE.BoxGeometry(.46, .36, .34), phong(0x8d99a8, 70)); eng.position.copy(P(206, 112)); g.add(eng);
    const ex = tiub(P(214, 124), P(322, 100), .045, krom);
    [112, 292].forEach(x => {
      const c = P(x, 114), t = new THREE.Mesh(new THREE.TorusGeometry(.29, .07, 14, 40), tayar); t.position.copy(c); g.add(t);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .08, 24), rim); m.rotation.x = Math.PI / 2; m.position.copy(c); g.add(m);
    });
    const hl = new THREE.Mesh(new THREE.SphereGeometry(.07, 16, 12), lampuD); hl.position.copy(P(136, 56)); g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(.05, .05, .16), lampuB); tl.position.copy(P(328, 64)); g.add(tl);
    void hb; void ex;
    g.scale.setScalar(1.3);
    g.userData = { len: 3.4, height: 1.4 };
    return { group: g, body: mesh, mats };
  }

  /* Sampel titik di permukaan, berwajaran luas segi tiga */
  function sampel(geo, count) {
    const pos = geo.attributes.position, nor = geo.attributes.normal, idx = geo.index ? geo.index.array : null;
    const tri = idx ? idx.length / 3 : pos.count / 3, at = k => idx ? idx[k] : k;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), T = new THREE.Triangle(a, b, c);
    const cum = new Float32Array(tri); let total = 0;
    for (let t = 0; t < tri; t++) { a.fromBufferAttribute(pos, at(3 * t)); b.fromBufferAttribute(pos, at(3 * t + 1)); c.fromBufferAttribute(pos, at(3 * t + 2)); total += T.getArea(); cum[t] = total; }
    let seed = 913; const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const homes = new Float32Array(count * 3), normals = new Float32Array(count * 3), seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      let lo = 0, hi = tri - 1; const pick = rnd() * total;
      while (lo < hi) { const m = (lo + hi) >>> 1; if (cum[m] < pick) lo = m + 1; else hi = m; }
      const u = Math.sqrt(rnd()), w = rnd(), ws = [1 - u, u * (1 - w), u * w];
      for (let j = 0; j < 3; j++) { const n = at(lo * 3 + j); for (let k = 0; k < 3; k++) { homes[i * 3 + k] += pos.array[3 * n + k] * ws[j]; normals[i * 3 + k] += nor.array[3 * n + k] * ws[j]; } }
      seeds[i] = rnd();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(homes, 3));
    g.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
    g.setAttribute("seed", new THREE.BufferAttribute(seeds, 1));
    return g;
  }

  /* Pentas bercahaya di bawah kereta */
  function pentas(scene) {
    const cv = document.createElement("canvas"); cv.width = cv.height = 256;
    const x = cv.getContext("2d"), gr = x.createRadialGradient(128, 128, 10, 128, 128, 128);
    gr.addColorStop(0, "rgba(44,213,242,.55)"); gr.addColorStop(.45, "rgba(60,90,255,.22)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(2.8, 64), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = -.005; scene.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.35, .018, 8, 160), new THREE.MeshBasicMaterial({ color: 0x2CD5F2, transparent: true, opacity: .85 }));
    ring.rotation.x = -Math.PI / 2; scene.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.6, .008, 8, 160), new THREE.MeshBasicMaterial({ color: 0x7A5CFF, transparent: true, opacity: .6 }));
    ring2.rotation.x = -Math.PI / 2; scene.add(ring2);
    const sh = document.createElement("canvas"); sh.width = sh.height = 128;
    const y = sh.getContext("2d"), g2 = y.createRadialGradient(64, 64, 4, 64, 64, 64); g2.addColorStop(0, "rgba(0,0,0,.6)"); g2.addColorStop(1, "rgba(0,0,0,0)");
    y.fillStyle = g2; y.fillRect(0, 0, 128, 128);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = .002; scene.add(shadow);
    return { ring, ring2, shadow };
  }
  function lampu(scene) {
    scene.add(new THREE.HemisphereLight(0xcfe8ff, 0x2a2440, .9));
    for (const [x, y, z, i, c] of [[-3, 4, 5, 1.1, 0xffffff], [3, 2, -3, 1.0, 0x8fd8ff], [2, -2, 3, .45, 0xffc6a0]]) {
      const l = new THREE.DirectionalLight(c, i); l.position.set(x, y, z); scene.add(l);
    }
  }

  /* =========================================================
     HERO: kereta terurai menjadi zarah
     ========================================================= */
  function mountHero(canvas, opts) {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .1, 60);
    lampu(scene); const deco = pentas(scene);
    const turn = new THREE.Group(); scene.add(turn);
    const brush = { value: new THREE.Vector3() }, amount = { value: 0 }, clock = { value: 0 }, density = { value: 1 };
    const shared = { brush, amount };
    const dustMat = new THREE.ShaderMaterial({
      uniforms: { brush, amount, clock, density, uColor: { value: new THREE.Color() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: EROSI + [
        "uniform float clock,density; attribute float seed; varying float alpha,tone;",
        "void main(){ float d=erosion(position); float freed=smoothstep(d-.05,d+.14,amount);",
        " alpha=freed*smoothstep(0.,.06,amount); tone=seed;",
        " float spread=seed<.65?.07:(seed<.91?.32:.85);",
        " vec3 flow=vec3(sin(position.y*3.+clock*1.3+seed*4.),cos(position.z*4.+clock+seed*3.),sin(position.x*3.-clock));",
        " vec3 p=position+freed*spread*(normalize(normal)*.6+flow*.5+vec3(.35,.3,0.));",
        " gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); gl_PointSize=density*(1.4+2.*seed);}"
      ].join("\n"),
      fragmentShader: "uniform vec3 uColor; varying float alpha,tone; void main(){float r=length(gl_PointCoord-.5); if(r>.5||alpha<.01) discard; vec3 c=mix(uColor,vec3(.85,.97,1.),tone*.7); if(tone>.93) c=vec3(.17,.83,.95); if(tone>.975) c=vec3(1.,.72,.35); gl_FragColor=vec4(c,alpha*(1.-smoothstep(.25,.5,r)));}"
    });
    let car = null, grains = null, example = new THREE.Vector3();
    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), aim = new THREE.Vector3();
    let inside = false, active = false, preview = false, rev = false, raf = 0, prev = 0, visible = true, spin = -.6;

    function buang() {
      if (!car) return;
      turn.remove(car.group); car.group.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      car.mats.forEach(m => m.dispose());
      if (grains) { grains.geometry.dispose(); }
    }
    function set(v) {
      buang();
      car = bina(v, shared);
      const L = car.group.userData.len; car.group.position.y = 0; turn.add(car.group);
      const n = v.badan === "motosikal" ? 9000 : 22000;
      grains = new THREE.Points(sampel(car.body.geometry, n), dustMat); grains.frustumCulled = false; car.group.add(grains);
      dustMat.uniforms.uColor.value.setHex(warna(v.id)).lerp(new THREE.Color(0xffffff), .25);
      // titik contoh untuk butang pratonton: atas bumbung bahagian hadapan
      example.set(-L * .12, car.group.userData.height * .8, car.body.geometry.boundingBox ? 0 : .5);
      car.body.geometry.computeBoundingBox(); const bb = car.body.geometry.boundingBox; example.set((bb.min.x + bb.max.x) / 2 - .3, bb.max.y * .75, bb.max.z);
      frame(); schedule();
    }
    function frame() {
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      density.value = Math.min(devicePixelRatio || 1, 2); renderer.setPixelRatio(density.value); renderer.setSize(w, h, false);
      camera.aspect = w / h; const fit = 7.6 / Math.min(1, camera.aspect * .95);
      camera.position.set(0, fit * .3, fit); camera.lookAt(0, .45, 0); camera.updateProjectionMatrix();
    }
    function schedule() { if (!raf && !document.hidden && visible) raf = requestAnimationFrame(draw); }
    function pick() {
      if (!inside || !car) { active = false; return; }
      ray.setFromCamera(ptr, camera);
      const p = ray.intersectObject(car.body, false)[0]; active = !!p;
      if (p) { car.body.worldToLocal(aim.copy(p.point)); if (!amount.value) brush.value.copy(aim); }
    }
    function draw(now) {
      raf = 0; const dt = Math.min(.06, (now - prev) / 1000 || .016); prev = now;
      const still = motion.matches;
      if (!still && !active && amount.value < .02) spin += dt * .32;
      turn.rotation.y = still ? -.6 : spin;
      turn.position.y = rev && !still ? (Math.random() - .5) * .025 : 0;
      deco.ring.rotation.z += still ? 0 : dt * .4; deco.ring2.rotation.z -= still ? 0 : dt * .25;
      turn.updateMatrixWorld(true); pick();
      const target = !still && (active || preview) ? 1 : 0;
      brush.value.lerp(active ? aim : preview ? example : brush.value, 1 - Math.exp(-16 * dt));
      amount.value = still ? 0 : THREE.MathUtils.damp(amount.value, target, target ? 7.5 : 3.5, dt);
      if (!target && amount.value < .001) amount.value = 0;
      clock.value = now / 1000; if (grains) grains.visible = amount.value > 0;
      renderer.render(scene, camera);
      if (!still || target || amount.value > 0) schedule();
    }
    function move(e) {
      const r = canvas.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
      inside = true; schedule();
    }
    const release = () => { inside = false; active = false; schedule(); };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    ["pointerleave", "pointercancel"].forEach(ev => canvas.addEventListener(ev, release));
    canvas.addEventListener("pointerup", e => { if (e.pointerType === "touch") release(); });
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", () => { if (document.hidden) release(); else schedule(); });
    new IntersectionObserver(es => { visible = es[0].isIntersecting; schedule(); }).observe(canvas);
    new ResizeObserver(() => { frame(); schedule(); }).observe(canvas);
    motion.addEventListener("change", schedule);
    return {
      set,
      preview(on) { preview = on; if (on && !amount.value) brush.value.copy(example); schedule(); },
      rev(on) { rev = on; schedule(); }
    };
  }

  /* =========================================================
     RAK: kenderaan berpusing ikut kursor (satu pemapar dikongsi)
     ========================================================= */
  function mountShelf(cards, getVehicle) {
    const render = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    render.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    const noErode = { brush: { value: new THREE.Vector3(99, 99, 99) }, amount: { value: 0 } };
    const states = cards.map(card => {
      const surface = card.querySelector("canvas"), v = getVehicle(card.dataset.id);
      const scene = new THREE.Scene(); lampu(scene);
      const deco = pentas(scene); deco.ring2.visible = false; deco.ring.scale.setScalar(.85); deco.shadow.scale.setScalar(.9);
      const root = new THREE.Group(); scene.add(root);
      const car = bina(v, noErode); root.add(car.group);
      const base = -.65;
      const camera = new THREE.PerspectiveCamera(30, 1, .1, 40);
      return { card, surface, ctx: surface.getContext("2d"), scene, camera, root, near: false, dirty: true, hover: false, x: 0, spin: 0, angle: base, base };
    });
    let raf = 0, previous = 0;
    function schedule() { if (!raf && !document.hidden) raf = requestAnimationFrame(tick); }
    function tick(time) {
      raf = 0; const dt = Math.min(.05, (time - previous) / 1000 || .016); previous = time;
      for (const s of states) {
        if (!s.near) continue;
        if (s.hover && !motion.matches) s.spin += dt * .58;
        const target = s.base + (s.hover && !motion.matches ? s.spin + s.x * .7 : 0);
        const delta = Math.atan2(Math.sin(target - s.angle), Math.cos(target - s.angle));
        const moving = !motion.matches && (s.hover || Math.abs(delta) > .001);
        if (!s.dirty && !moving) continue;
        s.angle += moving ? delta * (1 - Math.exp(-10 * dt)) : delta; s.root.rotation.y = s.angle;
        const w = s.surface.clientWidth, h = s.surface.clientHeight; if (!w || !h) continue;
        render.setSize(w, h, false);
        if (s.surface.width !== render.domElement.width || s.surface.height !== render.domElement.height) { s.surface.width = render.domElement.width; s.surface.height = render.domElement.height; }
        s.camera.aspect = w / h; const fit = 7.2 / Math.min(1, w / h * .95);
        s.camera.position.set(0, fit * .32, fit); s.camera.lookAt(0, .42, 0); s.camera.updateProjectionMatrix();
        render.render(s.scene, s.camera); s.ctx.clearRect(0, 0, s.surface.width, s.surface.height); s.ctx.drawImage(render.domElement, 0, 0);
        s.dirty = false; if (moving) schedule();
      }
    }
    const release = s => { s.hover = false; s.spin = 0; s.dirty = true; schedule(); };
    const io = new IntersectionObserver(es => { for (const e of es) { const s = states.find(q => q.card === e.target); s.near = e.isIntersecting; s.dirty = true; if (!s.near) release(s); } schedule(); }, { rootMargin: "100px" });
    for (const s of states) {
      io.observe(s.card); new ResizeObserver(() => { s.dirty = true; schedule(); }).observe(s.surface);
      s.card.addEventListener("pointermove", e => {
        if (e.pointerType === "touch" || motion.matches) return;
        const r = s.surface.getBoundingClientRect(); s.hover = true; s.x = THREE.MathUtils.clamp(2 * (e.clientX - r.left) / r.width - 1, -1, 1); schedule();
      });
      ["pointerleave", "pointercancel"].forEach(k => s.card.addEventListener(k, () => release(s)));
      const b = s.card.querySelector("[data-turn]"); if (b) b.addEventListener("click", () => { s.base += Math.PI / 4; s.dirty = true; schedule(); });
    }
    window.addEventListener("blur", () => states.forEach(release));
    document.addEventListener("visibilitychange", () => { if (document.hidden) states.forEach(release); else schedule(); });
    schedule();
  }

  function webglOK() { try { const c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch (e) { return false; } }

  window.Garaj3D = { mountHero, mountShelf, ok: () => !!window.THREE && webglOK(), warna };
})();
