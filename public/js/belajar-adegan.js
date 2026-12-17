/* =========================================================
   Deruman — adegan beranimasi untuk belajar.html (SVG 2D)
   Setiap adegan: bina(svg, cfg) -> { lukis(theta, t, keadaan) }
   theta = sudut kitar 0..720 (dua pusingan aci engkol)
   Setiap komponen ialah <g data-part="..."> yang boleh ditekan.
   ========================================================= */
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const INK = "#1D2142", CYAN = "#00B7CD", OREN = "#FF9100", MERAH = "#DF301C";
  const LOGAM = "#D9DCE3", LOGAM2 = "#B9BFCB", LOGAM3 = "#8D95A5", DALAM = "#F6E7C6";
  const UDARA = "#8FDDEA", UDARA_D = "#CDEFF5", PETROL = "#FFB648", MINYAK = "#E0A43A", SEJUK = "#7FD3E3";

  function el(tag, a, p, txt) {
    const e = document.createElementNS(NS, tag);
    if (a) for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]);
    if (p) p.appendChild(e);
    if (txt != null) e.textContent = txt;
    return e;
  }
  const g = (p, part, extra) => el("g", Object.assign(part ? { "data-part": part } : {}, extra || {}), p);
  const rect = (p, x, y, w, h, f, r, s, sw) => el("rect", { x, y, width: w, height: h, rx: r || 0, fill: f || "none", stroke: s === undefined ? INK : s, "stroke-width": s === null ? 0 : (sw || 2) }, p);
  const circ = (p, cx, cy, r, f, s, sw) => el("circle", { cx, cy, r, fill: f || "none", stroke: s === undefined ? INK : s, "stroke-width": s === null ? 0 : (sw || 2) }, p);
  const path = (p, d, f, s, sw, ex) => el("path", Object.assign({ d, fill: f || "none", stroke: s === undefined ? INK : s, "stroke-width": s === null ? 0 : (sw || 2), "stroke-linejoin": "round", "stroke-linecap": "round" }, ex || {}), p);
  const teks = (p, x, y, t, ex) => el("text", Object.assign({ x, y, class: "a-teks", "text-anchor": "middle" }, ex || {}), p, t);
  const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); const A = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), B = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return "rgb(" + A.map((x, i) => Math.round(x + (B[i] - x) * t)).join(",") + ")"; };
  const mod = (a, n) => ((a % n) + n) % n;

  /* aliran bergerak: garis putus-putus yang dianimasikan */
  function aliran(p, d, warna, lebar, part) {
    const gg = g(p, part);
    path(gg, d, null, warna, lebar + 4, { opacity: 0.25 });
    const a = path(gg, d, null, warna, lebar, { "stroke-dasharray": "2 12", class: "a-alir" });
    return { g: gg, a };
  }
  function geser(al, t, laju, hidup) { al.a.setAttribute("stroke-dashoffset", (-t * (laju || 40)).toFixed(1)); al.a.style.opacity = hidup === false ? 0 : 1; }

  /* titik zarah di sepanjang garis poli */
  function laluan(pts) {
    const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    return u => { let s = u * L; for (let i = 0; i < seg.length; i++) { if (s <= seg[i]) { const k = s / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; } s -= seg[i]; } return pts[pts.length - 1]; };
  }

  /* ---- profil sesondol: bulatan asas r=11 + cuping (hujung r=22) ----
     Bukaan injap dikira daripada bentuk yang sama yang dilukis,
     jadi sesondol sentiasa menyentuh penolak (tappet rata). */
  const CAM_R = 11, CAM_W = 30;
  const camR = psi => Math.abs(psi) < CAM_W ? CAM_R + 11 * Math.pow(Math.cos(Math.PI * psi / (2 * CAM_W)), 2) : CAM_R;
  const CAM_D = (() => { let d = ""; for (let p = -180; p <= 180; p += 3) { const r = camR(p), a = p * Math.PI / 180; d += (d ? " L" : "M") + (r * Math.sin(a)).toFixed(2) + "," + (r * Math.cos(a)).toFixed(2); } return d + " Z"; })();
  const CAM_LIFT = (() => { const t = []; for (let a = -180; a <= 180; a++) { let m = 0; for (let p = -60; p <= 60; p += 0.5) m = Math.max(m, camR(p) * Math.cos((p - a) * Math.PI / 180)); t.push(Math.max(0, m - CAM_R)); } return t; })();
  const angkat = a => CAM_LIFT[Math.round(mod(a + 180, 360))] || 0;

  /* ======================= ADEGAN 1: SILINDER ======================= */
  function silinder(svg, cfg) {
    const dsl = cfg.enjin === "diesel", lap = cfg.lapis || null;
    const lebarKiri = lap === "bahanapi" || lap === "penyejukan";
    svg.setAttribute("viewBox", lebarKiri ? "-80 -24 540 528" : "-4 -24 468 528");
    const akar = g(svg);
    const CX = 230, CY = 392, R = 46, L = 150, PIN = 43, OH = 62;

    /* ---- lapisan belakang: penyejukan / bahan api / minyak ---- */
    const bel = g(akar);

    /* kotak engkol + sump */
    const blokG = g(akar, "blok");
    path(blokG, "M130,306 V438 Q130,468 160,468 H300 Q330,468 330,438 V306 Z", LOGAM);
    rect(blokG, 146, 306, 168, 132, DALAM, 0, null);
    const sumpG = g(akar, "sump");
    path(sumpG, "M150,438 H310 V476 Q310,490 296,490 H164 Q150,490 150,476 Z", LOGAM2);
    path(sumpG, "M152,462 H308 V476 Q308,488 296,488 H164 Q152,488 152,476 Z", MINYAK, null);
    /* blok silinder */
    rect(blokG, 130, 148, 200, 160, LOGAM, 4);
    rect(blokG, 168, 148, 124, 160, DALAM, 0, null);
    const kepalaG = g(akar, "kepala");
    rect(kepalaG, 130, 82, 200, 68, LOGAM, 4);
    const jaketG = g(akar, "jaket");
    const jk = [rect(jaketG, 141, 158, 16, 138, SEJUK, 6, INK, 1.5), rect(jaketG, 303, 158, 16, 138, SEJUK, 6, INK, 1.5), rect(jaketG, 141, 90, 14, 30, SEJUK, 5, INK, 1.5), rect(jaketG, 305, 90, 14, 30, SEJUK, 5, INK, 1.5)];

    /* gas di dalam silinder */
    const gas = path(akar, "", UDARA, null);

    const engkolG = g(akar, "aciEngkol");
    const putar = g(engkolG);
    path(putar, "M-44,0 A44,44 0 0 0 44,0 Q24,12 0,12 Q-24,12 -44,0 Z", LOGAM2);
    el("line", { x1: 0, y1: 0, x2: 0, y2: -R, stroke: LOGAM3, "stroke-width": 24, "stroke-linecap": "round" }, putar);
    circ(putar, 0, -R, 9, "#fff");
    circ(engkolG, CX, CY, 12, "#fff");

    /* rod + engkol */
    const rodG = g(akar, "rod");
    const rod = el("line", { stroke: LOGAM3, "stroke-width": 16, "stroke-linecap": "round" }, rodG);
    const rodIn = el("line", { stroke: "#C7CCD6", "stroke-width": 10, "stroke-linecap": "round" }, rodG);
    const pinE = circ(rodG, 0, 0, 12, "none", INK, 2);
    /* omboh */
    const ombohG = g(akar, "omboh");
    const omb = rect(ombohG, 170, 0, 120, OH, "#C7CCD6", 6);
    const cincin = [0, 1, 2].map(i => el("line", { x1: 172, x2: 288, stroke: LOGAM3, "stroke-width": 2 }, ombohG));
    const mangkuk = dsl ? path(ombohG, "", DALAM, INK, 1.5) : null;
    const pinO = circ(ombohG, CX, 0, 7, "#fff");

    /* kepala silinder + liang */
    const salurMasuk = path(akar, "M40,100 H176 Q214,100 214,136 L182,136 Q182,122 174,122 H40 Z", dsl ? UDARA_D : UDARA, INK, 2);
    const salurEkz = path(akar, "M420,100 H284 Q246,100 246,136 L278,136 Q278,122 286,122 H420 Z", "#F2C9C3", INK, 2);
    /* dinding paip di luar kepala */
    path(akar, "M40,96 H130 M40,126 H130 M330,96 H420 M330,126 H420", null, LOGAM3, 3);

    /* zarah aliran */
    const zMasuk = [], zEkz = [];
    const lMasuk = laluan([[42, 111], [176, 111], [198, 132]]), lEkz = laluan([[262, 132], [284, 111], [418, 111]]);
    for (let i = 0; i < 9; i++) { zMasuk.push(circ(akar, 0, 0, 3.2, dsl ? "#4FB8CB" : "#0796A8", null)); zEkz.push(circ(akar, 0, 0, 3.2, MERAH, null)); }

    /* injap */
    function injap(part, x) {
      const gg = g(akar, part);
      const spring = path(gg, "", null, LOGAM3, 2);
      const batang = el("line", { x1: x, x2: x, stroke: INK, "stroke-width": 4, "stroke-linecap": "round" }, gg);
      const kepala = path(gg, "", "#fff", INK, 2);
      const baldi = rect(gg, x - 9, 0, 18, 8, "#fff", 2, INK, 1.5);
      return { x, spring, batang, kepala, baldi };
    }
    const iM = injap("injapMasuk", 198), iE = injap("injapEkzos", 262);
    /* aci sesondol */
    const camG = g(akar, "aciSesondol");
    function cam(x) { const r = g(camG, null, { transform: `translate(${x},50)` }); const k = g(r); path(k, CAM_D, LOGAM2); circ(r, 0, 0, 3.5, INK, null); return k; }
    const cM = cam(198), cE = cam(262);

    /* palam / penyuntik */
    let percik = null, semburD = null, semburP = null;
    if (!dsl) {
      const palG = g(akar, "palam");
      rect(palG, 223, 64, 14, 40, "#fff", 4); rect(palG, 220, 102, 20, 12, LOGAM3, 2);
      path(palG, "M230,114 V134 M225,135 H235", null, INK, 2.5);
      percik = g(akar, null, { opacity: 0, transform: "translate(0,6)" });
      path(percik, "M230,120 L233,128 L242,126 L235,132 L240,140 L230,135 L220,140 L225,132 L218,126 L227,128 Z", "#FFE14D", OREN, 1.5);
      const gegG = g(akar, "gegelung");
      rect(gegG, 217, 26, 26, 38, INK, 5, INK);
      el("line", { x1: 222, x2: 238, y1: 36, y2: 36, stroke: "#FFF1D1", "stroke-width": 2 }, gegG);
      el("line", { x1: 222, x2: 238, y1: 44, y2: 44, stroke: "#FFF1D1", "stroke-width": 2 }, gegG);
      /* penyuntik port + rel */
      const pyG = g(akar, "penyuntik");
      rect(pyG, 143, 64, 14, 30, "#fff", 4); rect(pyG, 147, 92, 6, 9, LOGAM3, 1);
      semburP = path(akar, "M150,101 L138,121 L162,121 Z", PETROL, null, 0, { opacity: 0 });
      const relG = g(akar, "rel"); circ(relG, 150, 56, 9, PETROL);
      /* pendikit + penapis udara */
      const pdG = g(akar, "pendikit");
      circ(pdG, 96, 111, 13, "none", LOGAM3, 2);
      el("line", { x1: 96, y1: 101, x2: 96, y2: 121, stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round", transform: "rotate(62 96 111)" }, pdG);
    } else {
      const pyG = g(akar, "penyuntik");
      rect(pyG, 224, 38, 12, 92, "#fff", 4); rect(pyG, 227, 128, 6, 9, LOGAM3, 1);
      semburD = g(akar, null, { opacity: 0 });
      [-50, -25, 0, 25, 50].forEach(a => path(semburD, `M230,138 L${230 + Math.sin(a * Math.PI / 180) * 44},${138 + Math.cos(a * Math.PI / 180) * 16}`, null, PETROL, 4));
      const relG = g(akar, "rel"); rect(relG, 200, 22, 60, 14, PETROL, 7);
      const pjG = g(akar, "palamPijar");
      path(pjG, "M196,92 L208,138", null, INK, 6); path(pjG, "M196,92 L208,138", null, "#FFCF70", 2.5);
    }
    const pnG = g(akar, "penapisUdara");
    rect(pnG, 2, 84, 38, 54, "#fff", 6);
    for (let i = 0; i < 5; i++) path(pnG, `M${8 + i * 6},90 V132`, null, LOGAM3, 1.5);
    teks(akar, 400, 92, "ke ekzos", { class: "a-label" });

    /* ---------- lapisan khas ---------- */
    const L_ = { alir: [] };
    if (lap === "bahanapi") {
      const tG = g(bel, "tangki"); rect(tG, -72, 388, 96, 80, "#fff", 12); rect(tG, -70, 418, 92, 48, PETROL, 10, null);
      teks(tG, -24, 410, "Tangki", { class: "a-label" });
      const pG = g(bel, "pamBA"); rect(pG, -50, 424, 18, 36, LOGAM2, 4);
      const fG = g(bel, "penapisBA"); rect(fG, -52, 240, 22, 44, "#fff", 6); path(fG, "M-52,252 H-30 M-52,262 H-30 M-52,272 H-30", null, LOGAM3, 1.5);
      L_.alir.push(aliran(bel, "M-41,424 V284 M-41,240 V56 H141", PETROL, 4, "paipBA"));
      const eG = g(akar, "ecu"); rect(eG, 344, -18, 72, 34, INK, 8); teks(eG, 380, 4, "ECU", { class: "a-label a-terang" });
      L_.wayar = path(akar, "M344,-1 H170 V78 H157", null, CYAN, 2, { "stroke-dasharray": "5 5" });
    }
    if (lap === "penyalaan") {
      const bG = g(akar, "bateri"); rect(bG, 372, 408, 70, 44, "#fff", 6); rect(bG, 382, 400, 12, 8, INK, 1); rect(bG, 420, 400, 12, 8, MERAH, 1, null); teks(bG, 407, 436, "12 V", { class: "a-label" });
      const sG = g(akar, "sensorEngkol"); rect(sG, 326, 386, 22, 14, CYAN, 3);
      const eG = g(akar, "ecu"); rect(eG, 344, -18, 72, 34, INK, 8); teks(eG, 380, 4, "ECU", { class: "a-label a-terang" });
      L_.wS = path(akar, "M348,393 H452 V-1 H416", null, CYAN, 2.5);
      L_.wB = path(akar, "M407,400 V380 H452", null, INK, 2.5);
      L_.wG = path(akar, "M344,-1 H243 V26", null, CYAN, 2.5);
    }
    if (lap === "penyejukan") {
      const rG = g(bel, "radiator"); rect(rG, -74, 300, 58, 160, "#fff", 8);
      for (let i = 0; i < 9; i++) path(rG, `M-70,${316 + i * 16} H-20`, null, LOGAM3, 1.5);
      const kG = g(bel, "kipas"); L_.kipas = g(kG, null); circ(kG, -45, 380, 26, "none", INK, 2);
      for (let i = 0; i < 4; i++) path(L_.kipas, `M0,0 Q10,-6 0,-22 Q-6,-10 0,0`, CYAN, INK, 1.2, { transform: `rotate(${i * 90})` });
      const tG = g(akar, "termostat"); rect(tG, 110, 78, 20, 18, "#fff", 4); path(tG, "M114,87 H126", null, MERAH, 3);
      const pG = g(bel, "pamAir"); L_.pam = g(pG); circ(pG, 108, 320, 15, "#fff"); for (let i = 0; i < 3; i++) path(L_.pam, "M0,0 L0,-11", null, INK, 2.5, { transform: `rotate(${i * 120})` });
      L_.alir.push(aliran(bel, "M110,87 H-45 V300", MERAH, 6, "hos"));
      L_.alir.push(aliran(bel, "M-45,460 V482 H108 V335", CYAN, 6, "hos"));
      L_.alir.push(aliran(bel, "M123,320 H149 V296", CYAN, 6, "hos"));
      L_.jaketAlir = aliran(akar, "M149,290 V160 M311,160 V290", SEJUK, 4, "jaket");
    }
    if (lap === "pelinciran") {
      const pkG = g(akar, "pickup"); path(pkG, "M230,482 V474", null, INK, 4); rect(pkG, 214, 474, 32, 8, LOGAM3, 2);
      const pmG = g(akar, "pamMinyak"); rect(pmG, 282, 446, 30, 20, "#fff", 5); L_.pamM = circ(pmG, 297, 456, 5, MINYAK, INK, 1.5);
      const fG = g(akar, "penapisMinyak"); rect(fG, 334, 404, 28, 46, MINYAK, 8); path(fG, "M334,418 H362 M334,432 H362", null, INK, 1.5);
      L_.alir.push(aliran(akar, "M230,474 V456 H282 M312,456 H348 V450", MINYAK, 4, "galeri"));
      L_.alir.push(aliran(akar, "M348,404 V312 H322 V70 H272", MINYAK, 4, "galeri"));
      L_.alir.push(aliran(akar, "M348,392 H244", MINYAK, 4, "galeri"));
    }


    function injapLukis(I, lift) {
      const x = I.x;
      I.batang.setAttribute("y1", 69 + lift); I.batang.setAttribute("y2", 131 + lift);
      I.kepala.setAttribute("d", `M${x - 16},${137 + lift} L${x + 16},${137 + lift} L${x + 5},${129 + lift} L${x - 5},${129 + lift} Z`);
      I.baldi.setAttribute("y", CAM_R + 50 + lift);
      const y0 = 71 + lift, y1 = 88, n = 6; let d = `M${x},${y0}`;
      for (let i = 1; i <= n; i++) d += ` L${x + (i % 2 ? 7 : -7)},${y0 + (y1 - y0) * i / n}`;
      I.spring.setAttribute("d", d);
    }

    function lukis(theta, t) {
      const th = mod(theta, 720), phi = th * Math.PI / 180;
      const pinY = CY - (R * Math.cos(phi) + Math.sqrt(L * L - Math.pow(R * Math.sin(phi), 2)));
      const top = pinY - PIN;
      omb.setAttribute("y", top); pinO.setAttribute("cy", pinY);
      cincin.forEach((c, i) => { c.setAttribute("y1", top + 9 + i * 7); c.setAttribute("y2", top + 9 + i * 7); });
      if (mangkuk) mangkuk.setAttribute("d", `M206,${top} Q230,${top + 20} 254,${top}`);
      putar.setAttribute("transform", `translate(${CX},${CY}) rotate(${th})`);
      const px = CX + R * Math.sin(phi), py = CY - R * Math.cos(phi);
      [rod, rodIn].forEach(r => { r.setAttribute("x1", px); r.setAttribute("y1", py); r.setAttribute("x2", CX); r.setAttribute("y2", pinY); });
      pinE.setAttribute("cx", px); pinE.setAttribute("cy", py);

      const aM = th / 2 - 45, aE = th / 2 - 315;           /* puncak bukaan: 90° (masuk), 630° (ekzos) */
      const liftM = angkat(aM), liftE = angkat(aE);
      injapLukis(iM, liftM); injapLukis(iE, liftE);
      cM.setAttribute("transform", `rotate(${aM})`);
      cE.setAttribute("transform", `rotate(${aE})`);

      /* warna gas */
      let c;
      const asas = dsl ? UDARA_D : UDARA;
      if (th < 180) c = asas;
      else if (th < 348) c = dsl ? mix(UDARA_D, "#A9E3EE", (th - 180) / 168) : mix(UDARA, "#5FC9DC", (th - 180) / 168);
      else if (th < 372) c = OREN;
      else if (th < 540) c = mix(OREN, MERAH, (th - 372) / 168);
      else c = mix(MERAH, "#E9A59B", (th - 540) / 180);
      gas.setAttribute("fill", c);
      gas.setAttribute("d", `M168,${top} V146 L182,136 H278 L292,146 V${top} Z`);
      if (percik) percik.setAttribute("opacity", th > 342 && th < 362 ? 1 : 0);
      if (semburP) semburP.setAttribute("opacity", th > 10 && th < 150 ? 0.85 : 0);
      if (semburD) semburD.setAttribute("opacity", th > 344 && th < 378 ? 1 : 0);

      /* zarah */
      zMasuk.forEach((z, i) => { const u = mod(i / zMasuk.length + th / 180, 1); const [x, y] = lMasuk(u); z.setAttribute("cx", x); z.setAttribute("cy", y); z.setAttribute("opacity", liftM > 1.5 ? 1 : 0); });
      zEkz.forEach((z, i) => { const u = mod(i / zEkz.length + th / 180, 1); const [x, y] = lEkz(u); z.setAttribute("cx", x); z.setAttribute("cy", y); z.setAttribute("opacity", liftE > 1.5 ? 1 : 0); });

      /* lapisan */
      L_.alir.forEach(a => geser(a, t, 30, true));
      if (L_.jaketAlir) geser(L_.jaketAlir, t, 20, true);
      if (L_.kipas) L_.kipas.setAttribute("transform", `translate(-45,380) rotate(${(t * 400) % 360})`);
      if (L_.pam) L_.pam.setAttribute("transform", `translate(108,320) rotate(${(t * 300) % 360})`);
      if (L_.wayar) { const on = th > 10 && th < 150; L_.wayar.setAttribute("stroke", on ? OREN : CYAN); L_.wayar.setAttribute("stroke-width", on ? 3 : 2); }
      if (L_.wS) { const near = Math.abs(mod(th, 360) - 330) < 20; L_.wS.setAttribute("stroke", near ? OREN : CYAN); }
      if (L_.wG) { const on = th > 300 && th < 362; L_.wG.setAttribute("stroke", on ? OREN : CYAN); L_.wG.setAttribute("stroke-width", on ? 4 : 2.5); }
      if (L_.pamM) L_.pamM.setAttribute("r", 4 + Math.abs(Math.sin(t * 6)) * 2);

      const lj = th < 180 ? 0 : th < 360 ? 1 : th < 540 ? 2 : 3;
      const NAMA = dsl ? ["Sedutan: udara sahaja", "Mampatan: udara menjadi panas", "Suntikan dan kuasa", "Ekzos: keluar"] : ["Sedutan: masuk", "Mampatan: mampat", "Kuasa: letup", "Ekzos: keluar"];
      return { lencana: `Lejang ${lj + 1} · ${NAMA[lj]}`, sub: `${Math.round(th)}° daripada 720°` };
    }
    return { lukis, kitar: true };
  }

  /* ======================= ADEGAN 2: BARIS SILINDER ======================= */
  function baris(svg, cfg) {
    svg.setAttribute("viewBox", "0 0 460 400");
    const akar = g(svg);
    let n = cfg.n || 4, nodes = [];
    function bina() {
      while (akar.firstChild) akar.removeChild(akar.firstChild);
      nodes = [];
      const W = n === 4 ? 92 : 116, x0 = (460 - W * n) / 2;
      const engkolG = g(akar, "aciEngkol");
      path(engkolG, `M${x0 - 6},300 H${x0 + W * n + 6}`, null, LOGAM3, 8);
      const order = n === 4 ? [1, 3, 4, 2] : [1, 2, 3];
      const fire = {}; order.forEach((c, i) => fire[c] = i * (720 / n));
      for (let i = 0; i < n; i++) {
        const cx = x0 + W * i + W / 2, bw = W - 30;
        rect(akar, cx - bw / 2 - 8, 70, bw + 16, 124, LOGAM, 4);
        rect(akar, cx - bw / 2, 70, bw, 124, DALAM, 0, null);
        const gas = rect(akar, cx - bw / 2, 70, bw, 50, UDARA, 0, null);
        rect(akar, cx - bw / 2 - 8, 46, bw + 16, 26, LOGAM2, 4);
        nodes.push({ cx, bw, gas, fire: fire[i + 1] });
      }
      const ombohG = g(akar, "omboh"), palamG = g(akar, "palam");
      nodes.forEach((N, i) => {
        const cx = N.cx, bw = N.bw;
        N.rod = el("line", { stroke: LOGAM3, "stroke-width": 9, "stroke-linecap": "round" }, ombohG);
        N.omb = rect(ombohG, cx - bw / 2 + 2, 0, bw - 4, 40, "#C7CCD6", 5);
        rect(palamG, cx - 5, 30, 10, 24, "#fff", 3);
        N.pc = path(palamG, `M${cx},70 L${cx + 3},74 L${cx + 9},73 L${cx + 5},76 L${cx + 8},80 L${cx},78 L${cx - 8},80 L${cx - 5},76 L${cx - 9},73 L${cx - 3},74 Z`, "#FFE14D", OREN, 1, { opacity: 0 });
        circ(engkolG, cx, 300, 7, "#fff");
        teks(akar, cx, 330, String(i + 1), { class: "a-nombor" });
      });
      const susun = g(akar, "susunan");
      teks(susun, 230, 366, "Susunan penyalaan", { class: "a-label" });
      nodes.chip = order.map((c, i) => { const x = 230 + (i - (n - 1) / 2) * 40; const r = rect(susun, x - 15, 374, 30, 22, "#fff", 8, INK, 1.5); teks(susun, x, 390, String(c), { class: "a-label" }); return { r, c }; });
    }
    bina();
    function lukis(theta, t, k) {
      if (k && k.n && k.n !== n) { n = k.n; bina(); }
      let kuasa = 0;
      nodes.forEach((N, i) => {
        const a = mod(theta - N.fire + 360, 720);           /* 360 = saat menyala */
        const phi = a * Math.PI / 180;
        const pinY = 300 - (28 * Math.cos(phi) + Math.sqrt(172 * 172 - Math.pow(28 * Math.sin(phi), 2)));
        const top = pinY - 22;
        N.omb.setAttribute("y", top);
        N.rod.setAttribute("x1", N.cx + 28 * Math.sin(phi)); N.rod.setAttribute("y1", 300 - 28 * Math.cos(phi)); N.rod.setAttribute("x2", N.cx); N.rod.setAttribute("y2", pinY);
        N.gas.setAttribute("height", Math.max(0, top - 70));
        let c = a < 180 ? UDARA : a < 350 ? mix(UDARA, "#5FC9DC", (a - 180) / 170) : a < 372 ? OREN : a < 540 ? mix(OREN, MERAH, (a - 372) / 168) : mix(MERAH, "#E9A59B", (a - 540) / 180);
        N.gas.setAttribute("fill", c);
        N.pc.setAttribute("opacity", a > 345 && a < 372 ? 1 : 0);
        if (a >= 360 && a < 540) kuasa = i + 1;
      });
      nodes.chip.forEach(ch => ch.r.setAttribute("fill", ch.c === kuasa ? OREN : "#fff"));
      return { lencana: `${n} silinder · letupan setiap ${720 / n}°`, sub: kuasa ? `Silinder ${kuasa} dalam lejang kuasa` : "" };
    }
    return { lukis, kitar: true };
  }

  /* ======================= ADEGAN 3: TURBO ======================= */
  function turbo(svg) {
    svg.setAttribute("viewBox", "0 0 460 420");
    const akar = g(svg);
    /* paip */
    const ekz = aliran(akar, "M150,168 H226 Q262,168 262,140 V112 H278", MERAH, 8, null);
    const ekz2 = aliran(akar, "M322,96 H448", MERAH, 8, null);
    const udara1 = aliran(akar, "M398,292 H334", CYAN, 8, null);
    const udara2 = aliran(akar, "M300,326 V372 H262", OREN, 8, null);
    const udara3 = aliran(akar, "M150,372 H22 V262 H30", OREN, 8, null);
    teks(akar, 420, 86, "ke ekzos", { class: "a-label" });
    /* enjin */
    const eG = g(akar, "enjin");
    rect(eG, 30, 130, 120, 180, LOGAM, 10);
    rect(eG, 60, 150, 60, 96, DALAM, 0, null);
    const gas = rect(eG, 60, 150, 60, 40, OREN, 0, null);
    const omb = rect(eG, 62, 0, 56, 30, "#C7CCD6", 4);
    teks(eG, 90, 300, "Enjin", { class: "a-label" });
    /* wastegate */
    const wG = g(akar, "wastegate");
    path(wG, "M262,140 Q300,190 330,128 L332,104", null, MERAH, 3, { "stroke-dasharray": "4 4" });
    circ(wG, 296, 160, 8, "#fff");
    /* turbin */
    const tG = g(akar, "turbin");
    path(tG, "M300,62 A38,38 0 1 1 262,104 L262,120 L282,112 A20,20 0 1 0 300,82 Z", "#F7C1B9");
    circ(tG, 300, 100, 34, "#F7C1B9");
    const roda1 = g(tG); for (let i = 0; i < 10; i++) path(roda1, "M0,-6 Q8,-18 0,-28", null, MERAH, 3, { transform: `rotate(${i * 36})` });
    circ(tG, 300, 100, 7, INK, null);
    teks(tG, 300, 50, "Turbin", { class: "a-label" });
    /* aci */
    const aG = g(akar, "aciTurbo"); rect(aG, 290, 138, 20, 116, LOGAM2, 4); const aciPutar = path(aG, "M300,140 V252", null, INK, 2, { "stroke-dasharray": "6 6" });
    /* pemampat */
    const pG = g(akar, "pemampat");
    circ(pG, 300, 292, 34, "#BFEFF6");
    const roda2 = g(pG); for (let i = 0; i < 10; i++) path(roda2, "M0,-6 Q-8,-18 0,-28", null, "#0796A8", 3, { transform: `rotate(${i * 36})` });
    circ(pG, 300, 292, 7, INK, null);
    teks(pG, 300, 344, "Pemampat", { class: "a-label", x: 352 });
    /* penapis udara */
    const fG = g(akar, "penapisUdara"); rect(fG, 398, 268, 46, 48, "#fff", 8); for (let i = 0; i < 5; i++) path(fG, `M${404 + i * 8},274 V310`, null, LOGAM3, 1.5);
    /* penyejuk antara */
    const iG = g(akar, "penyejukAntara"); rect(iG, 150, 350, 112, 44, "#fff", 8);
    for (let i = 0; i < 9; i++) path(iG, `M${160 + i * 11},356 V388`, null, CYAN, 2);
    teks(iG, 206, 412, "Penyejuk antara", { class: "a-label" });
    function lukis(theta, t, k) {
      const a = mod(theta, 360) * Math.PI / 180;
      const top = 156 + 56 * (1 - Math.cos(a)) / 2;
      omb.setAttribute("y", top); gas.setAttribute("height", top - 150);
      gas.setAttribute("fill", mix(OREN, MERAH, (1 - Math.cos(a)) / 2));
      const sp = t * 900;
      roda1.setAttribute("transform", `translate(300,100) rotate(${sp % 360})`);
      roda2.setAttribute("transform", `translate(300,292) rotate(${sp % 360})`);
      aciPutar.setAttribute("stroke-dashoffset", (-t * 80).toFixed(1));
      const f = k && k.aliran;
      [ekz, ekz2].forEach(x => geser(x, t, 60, !f || f === "ekzos"));
      [udara1, udara2, udara3].forEach(x => geser(x, t, 60, !f || f === "udara"));
      return { lencana: "Turbo berputar melebihi 100,000 rpm", sub: "Diperlahankan supaya boleh dilihat" };
    }
    return { lukis, kitar: false };
  }

  /* ======================= ADEGAN 4: HIBRID / ELEKTRIK ======================= */
  function ev(svg) {
    svg.setAttribute("viewBox", "0 0 460 380");
    const akar = g(svg);
    const P = {
      enjinGear: "M134,92 H268", motorGear: "M310,152 V118",
      gearRoda: "M310,70 V40 H404 V196", batInv: "M230,262 V214", invMotor: "M262,190 H276",
      soketBat: "M78,300 H150"
    };
    const A = {};
    A.enjinGear = aliran(akar, P.enjinGear, OREN, 6); A.motorGear = aliran(akar, P.motorGear, OREN, 6);
    A.gearRoda = aliran(akar, P.gearRoda, OREN, 6); A.batInv = aliran(akar, P.batInv, CYAN, 6);
    A.invMotor = aliran(akar, P.invMotor, CYAN, 6); A.soketBat = aliran(akar, P.soketBat, CYAN, 6);
    const AR = {};
    AR.batInvR = aliran(akar, "M230,214 V262", CYAN, 6); AR.invMotorR = aliran(akar, "M276,190 H262", CYAN, 6);
    AR.motorGearR = aliran(akar, "M310,118 V152", OREN, 6); AR.gearRodaR = aliran(akar, "M404,196 V40 H310 V70", OREN, 6);
    /* kabel oren voltan tinggi (statik) */
    path(akar, "M224,262 V214 M236,262 V214", null, "#FF9100", 2, { opacity: 0.6 });
    /* enjin */
    const eG = g(akar, "enjin");
    rect(eG, 30, 50, 104, 90, LOGAM, 10); rect(eG, 60, 62, 44, 64, DALAM, 0, null);
    const eOmb = rect(eG, 62, 0, 40, 22, "#C7CCD6", 4); const eGas = rect(eG, 60, 62, 44, 20, OREN, 0, null);
    teks(eG, 82, 160, "Enjin", { class: "a-label" });
    /* gear */
    const gG = g(akar, "gear"); const gp = g(gG); circ(gG, 310, 92, 24, LOGAM2);
    for (let i = 0; i < 10; i++) rect(gp, -4, -30, 8, 9, LOGAM3, 1, null).setAttribute("transform", `rotate(${i * 36})`);
    circ(gG, 310, 92, 6, INK, null);
    teks(gG, 352, 96, "Gear", { class: "a-label" });
    /* motor */
    const mG = g(akar, "motor"); circ(mG, 310, 176, 30, "#fff"); const rotor = g(mG);
    for (let i = 0; i < 4; i++) rect(rotor, -6, -22, 12, 14, i % 2 ? MERAH : CYAN, 2, null).setAttribute("transform", `rotate(${i * 90})`);
    teks(mG, 310, 226, "Motor", { class: "a-label" });
    /* penyongsang */
    const iG = g(akar, "penyongsang"); rect(iG, 190, 168, 72, 46, INK, 8); teks(iG, 226, 196, "DC ⇄ AC", { class: "a-label a-terang" });
    teks(iG, 226, 160, "Penyongsang", { class: "a-label" });
    /* bateri */
    const bG = g(akar, "bateri"); rect(bG, 150, 262, 160, 66, "#fff", 10);
    const sel = []; for (let i = 0; i < 6; i++) sel.push(rect(bG, 160 + i * 24, 274, 18, 42, CYAN, 3, INK, 1.2));
    teks(bG, 230, 350, "Bateri voltan tinggi", { class: "a-label" });
    /* soket */
    const sG = g(akar, "soket"); rect(sG, 30, 282, 48, 36, "#fff", 8); circ(sG, 46, 300, 4, INK, null); circ(sG, 62, 300, 4, INK, null);
    teks(sG, 54, 338, "Soket", { class: "a-label" });
    /* roda */
    const rG = g(akar, "roda"); circ(rG, 404, 250, 46, INK); circ(rG, 404, 250, 30, LOGAM); const ruji = g(rG);
    for (let i = 0; i < 5; i++) path(ruji, "M0,0 V-26", null, LOGAM3, 4, { transform: `rotate(${i * 72})` });
    const MOD = {
      ev: { on: ["batInv", "invMotor", "motorGear", "gearRoda"], enjin: false, roda: 1, nama: "Elektrik sahaja" },
      hibrid: { on: ["enjinGear", "batInv", "invMotor", "motorGear", "gearRoda"], enjin: true, roda: 1.4, nama: "Hibrid: enjin dan motor" },
      regen: { on: ["gearRodaR", "motorGearR", "invMotorR", "batInvR"], enjin: false, roda: 0.7, nama: "Brek regeneratif" },
      cas: { on: ["soketBat"], enjin: false, roda: 0, nama: "Mengecas di soket" }
    };
    let jalan = 0;
    function lukis(theta, t, k) {
      const m = MOD[(k && k.mod) || "ev"];
      Object.keys(A).forEach(x => geser(A[x], t, 50, m.on.includes(x)));
      Object.keys(AR).forEach(x => geser(AR[x], t, 50, m.on.includes(x)));
      jalan += 0; const rp = t * 160 * m.roda;
      ruji.setAttribute("transform", `translate(404,250) rotate(${rp % 360})`);
      gp.setAttribute("transform", `translate(310,92) rotate(${(-rp * 2) % 360})`);
      rotor.setAttribute("transform", `translate(310,176) rotate(${m.on.includes("invMotor") || m.on.includes("invMotorR") ? (t * 500) % 360 : 0})`);
      const a = mod(theta, 360) * Math.PI / 180, top = m.enjin ? 66 + 34 * (1 - Math.cos(a)) / 2 : 100;
      eOmb.setAttribute("y", top); eGas.setAttribute("height", top - 62); eGas.setAttribute("fill", m.enjin ? OREN : DALAM);
      const isi = m.on.includes("soketBat") || m.on.includes("batInvR") ? (t * 0.6) % 1 : 1;
      sel.forEach((s, i) => s.setAttribute("fill", i / 6 < isi ? CYAN : "#fff"));
      return { lencana: m.nama, sub: "" };
    }
    return { lukis, kitar: false };
  }

  window.Adegan = { silinder, baris, turbo, ev };
})();
