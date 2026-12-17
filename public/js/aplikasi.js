/* =========================================================
   Deruman — aplikasi pembelajaran utama (index.html)
   Pentas 3D (kit3d.js) · 8 bab · panel Gambaran / Komponen /
   Langkah / Uji · tetapan · chatbot Cikgu Enjin AI.
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const kurangSistem = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BABS = window.BAB, SEMUA = window.PELAJARAN.filter(p => BABS.some(b => b.id === p.bab));
  const SUS = window.SUSUNAN || [];
  SEMUA.forEach(p => { if ((window.NAMA_BARU || {})[p.id]) p.tajuk = NAMA_BARU[p.id]; if ((window.TAMBAHAN || []).includes(p.id)) p.tambahan = true; });
  const kedudukanP = p => { const i = SUS.indexOf(p.id); return i < 0 ? 999 : i; };
  SEMUA.sort((a, b) => (BABS.findIndex(x => x.id === a.bab) - BABS.findIndex(x => x.id === b.bab)) || (kedudukanP(a) - kedudukanP(b)));

  /* ---- simpanan ---- */
  const KUNCI = "deruman.v1", KUNCI_B = "deruman.belajar", KUNCI_T = "deruman.tetapan";
  const baca = (k, d) => { try { return Object.assign({}, d, JSON.parse(localStorage.getItem(k) || "{}")); } catch (e) { return Object.assign({}, d); } };
  const simpan = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let S = baca(KUNCI, { xp: 0 }), PR = baca(KUNCI_B, { siap: {}, markah: {} });
  const TET = baca(KUNCI_T, { label: true, grid: true, pusing: false, kurang: kurangSistem });
  if (!S.visited) S.visited = [];
  ["home", "belajar"].forEach(v => { if (!S.visited.includes(v)) S.visited.push(v); }); simpan(KUNCI, S);
  const papXP = () => { $("#xp b").textContent = S.xp || 0; };
  papXP();

  /* ---- pentas ---- */
  const host = $("#pentas3d");
  const ada3D = window.Kit3D && Kit3D.sokong();
  let pentas = null;
  if (ada3D) {
    try { pentas = Kit3D.Pentas(host, { onPilih: id => pilihBahagian(id && id === pilih ? null : id) }); }
    catch (e) { pentas = null; }
  }
  if (pentas) pentas.tetapan(TET);
  const svg2d = $("#adegan2d");

  /* ---- keadaan ---- */
  let P = null, adegan = null, adegan2 = null, tab = "gambaran";
  let theta = 0, masa = 0, main = !TET.kurang, perlahan = false;
  let jarak = null, langkahAktif = -1, keadaan = {}, pilih = null;

  function muat(id, kekalTab) {
    P = SEMUA.find(p => p.id === id) || SEMUA[0];
    if (location.hash.slice(1) !== P.id) history.replaceState(null, "", "#" + P.id);
    document.title = P.tajuk + " — Deruman";
    keadaan = Object.assign({}, P.adegan);
    theta = P.adegan.mula ?? 0; jarak = null; langkahAktif = -1; pilih = null; masa = 0;
    setPerlahan(false);
    if (pentas && window.ADEGAN3D[P.adegan.jenis]) {
      host.classList.remove("tiada3d");
      adegan = pentas.muat(window.ADEGAN3D[P.adegan.jenis], P.adegan, P.komponen);
      svg2d.hidden = true; adegan2 = null;
    } else {
      adegan = null; host.classList.add("tiada3d");
      while (svg2d.firstChild) svg2d.removeChild(svg2d.firstChild);
      if (P.adegan2d && window.Adegan) { svg2d.hidden = false; adegan2 = Adegan[P.adegan2d.jenis](svg2d, P.adegan2d); $("#nota3d").hidden = true; }
      else { svg2d.hidden = true; adegan2 = null; $("#nota3d").hidden = false; }
    }
    $("#tajuk").textContent = P.tajuk;
    $("#petunjuk").innerHTML = (P.petunjuk || []).map(([c, n]) => `<span><i style="background:${c}"></i>${n}</span>`).join("");
    $("#petunjuk").hidden = !(P.petunjuk || []).length;
    tutupInfo();
    if (!kekalTab) tukarTab("gambaran"); else lukisTab();
    lukisJalur(); kedudukan(); lukisSatu(0);
    tutupMenu();
  }

  /* ---- tab ---- */
  function tukarTab(t) {
    tab = t;
    $$(".bel-tab button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === t));
    lukisTab(); $("#isi").scrollTop = 0;
  }
  $$(".bel-tab button").forEach(b => b.addEventListener("click", () => tukarTab(b.dataset.tab)));

  const IKON_BESAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const bingkai = (tajuk, isi, nota) => `<figure class="rajah"><div class="rajah-kepala"><figcaption class="rajah-tajuk">${tajuk}</figcaption><button type="button" class="rajah-besar" aria-label="Besarkan rajah: ${tajuk}">${IKON_BESAR}</button></div>${isi}${nota ? `<p class="rajah-nota">${nota}</p>` : ""}</figure>`;
  function rajah(r) {
    if (r.jenis === "jadual") return bingkai(r.tajuk, `<div class="rajah-jadual"><table><thead><tr>${r.kepala.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${r.baris.map(b => `<tr>${b.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`, r.nota);
    if (r.jenis === "lejang4") return bingkai(r.tajuk || "Empat lejang", `<div class="rajah-empat" data-enjin="${r.enjin || "petrol"}"></div><p class="rajah-petunjuk"><span><i style="background:#8FDDEA"></i>Udara${r.enjin === "diesel" ? "" : " dan petrol"}</span><span><i style="background:#FF9100"></i>Terbakar</span><span><i style="background:#DF301C"></i>Gas ekzos</span></p>`, r.nota);
    if (r.jenis === "langkah") return bingkai(r.tajuk, `<ol class="rajah-aliran">${r.item.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ol>`, r.nota);
    if (r.jenis === "carta") return bingkai(r.tajuk || "Satu kitar, dua pusingan", `<div class="rajah-carta" tabindex="0" role="img" aria-label="Carta omboh dan injap sepanjang 720 darjah. Halakan tetikus atau gunakan kekunci anak panah untuk membaca."></div><p class="rajah-petunjuk"><span><i style="background:#1D2142"></i>Omboh</span><span><i style="background:#00B7CD"></i>Injap masuk</span><span><i style="background:#DF301C"></i>Injap ekzos</span><span><i style="background:#FFC83D"></i>Percikan</span></p>`, r.nota);
    if (r.jenis === "gear2") return bingkai(r.tajuk || "Separuh kelajuan aci engkol", `<div class="rajah-gear">${svgGear2()}</div>`, r.nota);
    return "";
  }
  function svgGear2() {
    const gigi = (cx, cy, r, n) => { let d = ""; for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, da = Math.PI * 2 / n; [[a0, r - 6], [a0 + da * .2, r], [a0 + da * .5, r], [a0 + da * .7, r - 6]].forEach(([a, rr], k) => d += `${i || k ? "L" : "M"}${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); } return d + "Z"; };
    return `<svg viewBox="0 0 480 270" role="img" aria-label="Gear aci sesondol 24 gigi dipacu oleh gear aci engkol 12 gigi melalui tali sawat">
      <path d="M144,90 L174,198 A36,36 0 0 0 246,198 L276,90 A66,66 0 0 0 144,90 Z" stroke="#2C3040" stroke-width="5" fill="none" stroke-dasharray="10 5"><animate attributeName="stroke-dashoffset" from="0" to="-60" dur="1.4s" repeatCount="indefinite"/></path>
      <g><path d="${gigi(0, 0, 64, 24)}" fill="#FFC83D" stroke="#1D2142" stroke-width="2"/><circle r="14" fill="#fff" stroke="#1D2142" stroke-width="2"/><path d="M0,-14 V-52" stroke="#DF301C" stroke-width="5" stroke-linecap="round"/>
        <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="8s" repeatCount="indefinite" additive="sum"/></g>
      <g transform="translate(210,198)"><path d="${gigi(0, 0, 34, 12)}" fill="#FFC83D" stroke="#1D2142" stroke-width="2"/><circle r="8" fill="#fff" stroke="#1D2142" stroke-width="2"/><path d="M0,-8 V-26" stroke="#DF301C" stroke-width="4" stroke-linecap="round"/>
        <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="4s" repeatCount="indefinite" additive="sum"/></g>
      <text x="300" y="70" class="rg-t">Aci sesondol: 24 gigi</text><text x="300" y="88" class="rg-s">satu pusingan setiap kitar</text>
      <text x="262" y="205" class="rg-t">Aci engkol: 12 gigi</text><text x="262" y="223" class="rg-s">dua pusingan setiap kitar</text>
    </svg>`.replace('<g><path', '<g transform="translate(210,90)"><path');
  }
  function lukisCarta(el) {
    const W = 600, H = 250, X0 = 70, X1 = 585, sx = a => X0 + (X1 - X0) * a / 720;
    const RC = 0.22, L = 0.78, top = a => RC * Math.cos(a * Math.PI / 180) + Math.sqrt(L * L - Math.pow(RC * Math.sin(a * Math.PI / 180), 2));
    const tmin = top(180), tmax = top(0);
    const angkat = (a, o) => { const d = ((a - o) % 720 + 720) % 720; return d < 240 ? Math.pow(Math.sin(Math.PI * d / 240), 2) : 0; };
    const baris = [["Omboh", 42, a => (top(a) - tmin) / (tmax - tmin), "#1D2142"], ["Injap masuk", 132, a => angkat(a, 710), "#00B7CD"], ["Injap ekzos", 206, a => angkat(a, 490), "#DF301C"]];
    let svg = `<svg viewBox="0 0 ${W} ${H}">`;
    ["Sedutan", "Mampatan", "Kuasa", "Ekzos"].forEach((n, i) => svg += `<rect x="${sx(i * 180)}" y="8" width="${sx(180) - sx(0)}" height="226" fill="${["#E6F7FA", "#F2FBFD", "#FFF0DD", "#FDE6E2"][i]}"/><text x="${sx(i * 180 + 90)}" y="22" class="rc-l" text-anchor="middle">${n}</text>`);
    baris.forEach(([n, y0, f, w]) => {
      let d = ""; for (let a = 0; a <= 720; a += 4) d += `${a ? "L" : "M"}${sx(a).toFixed(1)},${(y0 + 46 - f(a) * 46).toFixed(1)}`;
      svg += `<text x="6" y="${y0 + 28}" class="rc-n">${n}</text><line x1="${X0}" x2="${X1}" y1="${y0 + 46}" y2="${y0 + 46}" stroke="#C9C2B0" stroke-dasharray="3 3"/><path d="${d}" fill="none" stroke="${w}" stroke-width="3"/>`;
    });
    svg += `<path d="M${sx(345)},40 l6,-10 l2,8 l7,-4" stroke="#E0A400" stroke-width="3" fill="none"/>`;
    [0, 180, 360, 540, 720].forEach(a => svg += `<text x="${sx(a)}" y="248" class="rc-a" text-anchor="middle">${a}°</text>`);
    svg += `<line class="rc-kursor" x1="0" x2="0" y1="8" y2="234" stroke="#FF9100" stroke-width="2"/><g class="rc-bacaan"><rect rx="6" width="210" height="44" fill="#1D2142"/><text x="8" y="18" class="rc-b1"></text><text x="8" y="35" class="rc-b2"></text></g></svg>`;
    el.innerHTML = svg;
    const s = $("svg", el), kur = $(".rc-kursor", el), bac = $(".rc-bacaan", el);
    let sudut = 250;
    const papar = a => {
      sudut = Math.max(0, Math.min(720, a)); const x = sx(sudut);
      kur.setAttribute("x1", x); kur.setAttribute("x2", x);
      const lj = ["Sedutan", "Mampatan", "Kuasa", "Ekzos"][Math.min(3, Math.floor(sudut / 180))];
      const om = Math.floor(sudut / 180) % 2 ? "omboh naik" : "omboh turun", im = angkat(sudut, 710) > 0.01 ? "buka" : "tutup", ie = angkat(sudut, 490) > 0.01 ? "buka" : "tutup";
      $(".rc-b1", el).textContent = `${Math.round(sudut)}° · ${lj} · ${om}`; $(".rc-b2", el).textContent = `Injap masuk ${im} · injap ekzos ${ie}`;
      bac.setAttribute("transform", `translate(${Math.min(x + 8, W - 215)},170)`);
    };
    s.addEventListener("pointermove", e => { const r = s.getBoundingClientRect(); papar(((e.clientX - r.left) / r.width * W - X0) / (X1 - X0) * 720); });
    el.addEventListener("keydown", e => { if (e.key === "ArrowRight") { papar(sudut + 15); e.preventDefault(); } if (e.key === "ArrowLeft") { papar(sudut - 15); e.preventDefault(); } });
    papar(sudut);
  }
  function hidupkanRajah(akar) {
    $$(".rajah-empat", akar).forEach(lukisEmpat); $$(".rajah-carta", akar).forEach(lukisCarta);
    $$(".rajah-besar", akar).forEach(b => b.addEventListener("click", () => {
      const d = $("#dialog-rajah"), f = b.closest(".rajah");
      $(".dialog-isi", d).innerHTML = f.outerHTML; $$(".rajah-besar", d).forEach(x => x.remove());
      $$(".rajah-empat", d).forEach(lukisEmpat); $$(".rajah-carta", d).forEach(lukisCarta);
      d.showModal();
    }));
  }
  function lukisEmpat(el) {
    if (!window.Adegan) return;
    const enjin = el.dataset.enjin, nama = [["Sedutan", "masuk", 95], ["Mampatan", "mampat", 300], ["Kuasa", "letup", 368], ["Ekzos", "keluar", 630]];
    el.innerHTML = nama.map(([n, s], i) => `<div><svg viewBox="-4 -24 468 528" role="img" aria-label="Lejang ${i + 1}: ${n}"></svg><b>${i + 1} · ${n}</b><small>${s}</small></div>`).join("");
    $$("svg", el).forEach((s, i) => { const a = Adegan.silinder(s, { enjin }); a.lukis(nama[i][2], 0, {}); s.querySelectorAll("text").forEach(t => t.remove()); });
  }

  function lukisTab() {
    const isi = $("#isi");
    if (tab === "gambaran") {
      const g = P.gambaran.map((t, i) => `<p>${t}</p>` + ((P.rajah || []).filter(r => (r.selepas ?? 0) === i).map(rajah).join(""))).join("");
      isi.innerHTML = `<p class="bel-cangkuk">${P.cangkuk}</p>` + g +
        (P.fakta ? `<div class="bel-fakta"><b>Tahukah anda?</b><span>${P.fakta}</span></div>` : "") +
        (P.amaran ? `<div class="bel-amaran"><b>Keselamatan</b><span>${P.amaran}</span></div>` : "") +
        `<p class="bel-nota">Seret untuk memusing model 3D. Tekan mana-mana komponen untuk mengetahui fungsinya.</p>`;
      hidupkanRajah(isi);
    } else if (tab === "komponen") {
      isi.innerHTML = `<ul class="bel-komp">` + P.komponen.map(([id, n, d]) =>
        `<li><button type="button" data-part="${id}" aria-pressed="${pilih === id}"><i></i><b>${n}</b><span>${d}</span></button></li>`).join("") + `</ul>`;
      $$("button", isi).forEach(b => b.addEventListener("click", () => pilihBahagian(pilih === b.dataset.part ? null : b.dataset.part)));
    } else if (tab === "langkah") {
      isi.innerHTML = `<ol class="bel-langkah">` + P.langkah.map((L, i) =>
        `<li><button type="button" data-i="${i}" aria-pressed="${langkahAktif === i}"><span class="no">${i + 1}</span><b>${L.t}</b><span>${L.d}</span></button></li>`).join("") + `</ol>` +
        `<p class="bel-nota">Tekan satu langkah untuk melihatnya dalam animasi. Tekan sekali lagi untuk kembali ke kitar penuh.</p>`;
      $$("button", isi).forEach(b => b.addEventListener("click", () => fokusLangkah(+b.dataset.i === langkahAktif ? -1 : +b.dataset.i)));
    } else lukisUji();
  }

  /* ---- pilih komponen ---- */
  const komp = id => P.komponen.find(k => k[0] === id);
  function pilihBahagian(id) {
    if (id && !komp(id)) id = null;
    pilih = id;
    if (id) { langkahAktif = -1; jarak = null; keadaan = Object.assign({}, P.adegan); }
    if (pentas && adegan) pentas.fokus({ pilih: id, sorot: [] });
    const k = id && komp(id);
    if (k) bukaInfo(k[1], k[2]); else tutupInfo();
    if (tab === "komponen" || tab === "langkah") lukisTab();
  }
  function bukaInfo(n, d) { const b = $("#info"); b.hidden = false; $("b", b).textContent = n; $("p", b).textContent = d; }
  function tutupInfo() { $("#info").hidden = true; }
  $(".bel-info-tutup").addEventListener("click", () => pilihBahagian(null));

  /* ---- fokus langkah ---- */
  function fokusLangkah(i) {
    langkahAktif = i; pilih = null; tutupInfo();
    keadaan = Object.assign({}, P.adegan);
    if (i < 0) { jarak = null; if (pentas && adegan) pentas.fokus({ pilih: null, sorot: [] }); }
    else {
      const L = P.langkah[i];
      Object.assign(keadaan, L);
      jarak = L.jarak || null; if (jarak) theta = jarak[0];
      setPerlahan(!!L.perlahan);
      if (pentas && adegan) pentas.fokus({ pilih: null, sorot: L.bahagian || [] });
      main = true; ikonMain();
    }
    if (tab === "langkah") lukisTab();
  }

  /* ---- uji ---- */
  function lukisUji() {
    const isi = $("#isi"), jaw = {};
    isi.innerHTML = P.uji.map((q, i) => {
      const susun = q[1].map((t, k) => ({ t, k })).sort(() => Math.random() - 0.5);
      return `<div class="bel-soalan" data-q="${i}"><h3>${i + 1}. ${q[0]}</h3><div class="bel-pilihan">` +
        susun.map(o => `<button type="button" data-k="${o.k}">${o.t}</button>`).join("") + `</div><p class="bel-sebab" hidden></p></div>`;
    }).join("") + `<div id="markah"></div>`;
    $$(".bel-soalan", isi).forEach(box => {
      const i = +box.dataset.q;
      $$("button", box).forEach(b => b.addEventListener("click", () => {
        if (jaw[i] != null) return;
        const betul = b.dataset.k === "0"; jaw[i] = betul;
        $$("button", box).forEach(x => { x.disabled = true; if (x.dataset.k === "0") x.classList.add("betul"); });
        if (!betul) b.classList.add("salah");
        const s = $(".bel-sebab", box); s.hidden = false;
        s.innerHTML = `<b>${betul ? "Tepat!" : "Belum tepat."}</b> ${P.uji[i][2]}`;
        if (Object.keys(jaw).length === P.uji.length) tamat(jaw);
      }));
    });
  }
  function tamat(jaw) {
    const betul = Object.values(jaw).filter(Boolean).length, n = P.uji.length, lama = PR.markah[P.id] || 0;
    let xp = 0;
    if (betul > lama) { xp = (betul - lama) * 10; PR.markah[P.id] = betul; S = baca(KUNCI, { xp: 0 }); S.xp = (S.xp || 0) + xp; simpan(KUNCI, S); papXP(); }
    PR.siap[P.id] = true; simpan(KUNCI_B, PR); lukisJalur();
    $("#markah").innerHTML = `<div class="bel-markah">${betul} daripada ${n} betul${xp ? ` · +${xp} XP` : ""}<small>${betul === n ? "Hebat! Teruskan ke pelajaran seterusnya." : "Cuba lagi untuk mendapatkan markah penuh."}</small></div><button type="button" class="bel-btn" id="cuba-lagi">Cuba lagi</button>`;
    $("#cuba-lagi").addEventListener("click", lukisUji);
  }

  /* ---- jalur pelajaran, menu bab & navigasi ---- */
  const dalamBab = b => SEMUA.filter(p => p.bab === b);
  function lukisJalur() {
    const bab = BABS.find(b => b.id === P.bab), nb = BABS.indexOf(bab) + 1;
    $("#btn-bab .n").textContent = nb; $("#btn-bab .t").textContent = bab.nama;
    const senarai = dalamBab(P.bab);
    const kubus = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
    $("#senarai").innerHTML = senarai.map((p, i) => `<li><button type="button" class="kad ${PR.siap[p.id] ? "siap" : ""}" data-id="${p.id}" aria-current="${p.id === P.id}" aria-label="Pelajaran ${i + 1}: ${p.tajuk}"><span class="no">${PR.siap[p.id] ? "✓" : i + 1}</span><span class="t">${p.tajuk}</span><span class="s">${kubus}${p.komponen.length} komponen${p.tambahan ? ` · <em>tambahan</em>` : ""}</span></button>${p.id === P.id ? `<button type="button" class="kad-main" aria-label="${main ? "Jeda" : "Main"} animasi">${main ? "❚❚" : "▶"}</button>` : ""}</li>`).join("");
    $$("#senarai .kad").forEach(b => b.addEventListener("click", () => muat(b.dataset.id)));
    $$("#senarai .kad-main").forEach(b => b.addEventListener("click", () => { main = !main; ikonMain(); lukisJalur(); }));
    const aktif = $("#senarai [aria-current='true']"); if (aktif) aktif.scrollIntoView({ block: "nearest", inline: "nearest" });
    $("#menu-bab ol").innerHTML = BABS.map((b, i) => {
      const s = dalamBab(b.id), siap = s.filter(p => PR.siap[p.id]).length;
      return `<li><button type="button" data-b="${b.id}" aria-current="${b.id === P.bab}"><span class="n">${i + 1}</span><span><b>${b.nama}</b><small>${s.length} pelajaran · ${siap} selesai</small></span></button></li>`;
    }).join("");
    $$("#menu-bab button").forEach(b => b.addEventListener("click", () => muat(dalamBab(b.dataset.b)[0].id)));
  }
  function kedudukan() {
    const s = dalamBab(P.bab), i = s.indexOf(P), j = SEMUA.indexOf(P);
    $("#kedudukan").innerHTML = `<span>${BABS.find(b => b.id === P.bab).nama}</span> <i aria-hidden="true">›</i> Pelajaran ${i + 1} daripada ${s.length}`;
    $("#sebelum").disabled = j === 0; $("#seterusnya").disabled = j === SEMUA.length - 1;
  }
  $("#sebelum").addEventListener("click", () => { const j = SEMUA.indexOf(P); if (j > 0) muat(SEMUA[j - 1].id); });
  $("#seterusnya").addEventListener("click", () => { const j = SEMUA.indexOf(P); if (j < SEMUA.length - 1) muat(SEMUA[j + 1].id); });
  $("#jalur-kiri").addEventListener("click", () => $("#senarai").scrollBy({ left: -240, behavior: "smooth" }));
  $("#jalur-kanan").addEventListener("click", () => $("#senarai").scrollBy({ left: 240, behavior: "smooth" }));
  window.addEventListener("hashchange", () => { const id = location.hash.slice(1); if (P && id !== P.id && SEMUA.some(p => p.id === id)) muat(id); });

  /* ---- menu timbul (bab, tetapan) ---- */
  function bukaMenu(id, btn) {
    const m = $(id), buka = m.hidden;
    tutupMenu(); if (!buka) return;
    m.hidden = false; btn.setAttribute("aria-expanded", "true");
    const f = $("button, input", m); f && f.focus();
  }
  function tutupMenu() { ["#menu-bab", "#menu-tetapan"].forEach(i => $(i).hidden = true); $$("[aria-haspopup]").forEach(b => b.setAttribute("aria-expanded", "false")); }
  $("#btn-bab").addEventListener("click", e => { e.stopPropagation(); bukaMenu("#menu-bab", e.currentTarget); });
  $("#btn-tetapan").addEventListener("click", e => { e.stopPropagation(); bukaMenu("#menu-tetapan", e.currentTarget); });
  document.addEventListener("click", e => { if (!e.target.closest(".menu-timbul")) tutupMenu(); });

  /* ---- tetapan ---- */
  $$("#menu-tetapan input").forEach(i => {
    i.checked = !!TET[i.name];
    i.addEventListener("change", () => { TET[i.name] = i.checked; simpan(KUNCI_T, TET); if (pentas) pentas.tetapan(TET); if (i.name === "kurang" && i.checked) { main = false; ikonMain(); } });
  });
  $("#set-semula").addEventListener("click", () => {
    if (!confirm("Padam semua kemajuan pelajaran dan XP pada peranti ini?")) return;
    PR = { siap: {}, markah: {} }; simpan(KUNCI_B, PR); S = baca(KUNCI, { xp: 0 }); S.xp = 0; simpan(KUNCI, S); papXP(); lukisJalur(); tutupMenu();
  });

  /* ---- kawalan pandangan & animasi ---- */
  $("#v-zum-masuk").addEventListener("click", () => pentas && pentas.zum(1 / 1.25));
  $("#v-zum-keluar").addEventListener("click", () => pentas && pentas.zum(1.25));
  $("#v-pusing").addEventListener("click", () => pentas && pentas.pusingSuku());
  $("#v-semula").addEventListener("click", () => pentas && pentas.setSemula());
  function ikonMain() {
    $("#k-main").setAttribute("aria-label", main ? "Jeda" : "Main");
    $("#k-main").innerHTML = main ? `<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>` : `<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>`;
  }
  function setPerlahan(v) { perlahan = v; $("#k-laju").setAttribute("aria-pressed", v); }
  $("#k-main").addEventListener("click", () => { main = !main; ikonMain(); lukisJalur(); });
  $("#dialog-rajah .dialog-tutup").addEventListener("click", () => $("#dialog-rajah").close());
  $("#dialog-rajah").addEventListener("click", e => { if (e.target.id === "dialog-rajah") e.target.close(); });
  $("#k-laju").addEventListener("click", () => setPerlahan(!perlahan));
  $("#k-langkah").addEventListener("click", () => { fokusLangkah((langkahAktif + 1) % P.langkah.length); if (tab !== "langkah") tukarTab("langkah"); });
  $("#k-ulang").addEventListener("click", () => { fokusLangkah(-1); main = true; ikonMain(); });
  document.addEventListener("keydown", e => {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "Escape") { tutupMenu(); if (pilih) pilihBahagian(null); }
    if ((e.key === "c" || e.key === "C") && !e.ctrlKey && !e.metaKey) { TET.label = !TET.label; simpan(KUNCI_T, TET); pentas && pentas.tetapan(TET); const i = $("#menu-tetapan input[name=label]"); if (i) i.checked = TET.label; }
    if (e.key === " " && (e.target === document.body || e.target.closest(".pentas-kanvas"))) { e.preventDefault(); main = !main; ikonMain(); }
    if (e.key === "ArrowRight" && e.altKey) $("#seterusnya").click();
    if (e.key === "ArrowLeft" && e.altKey) $("#sebelum").click();
  });
  ikonMain();

  /* ---- gelung ---- */
  function lukisSatu(dt) {
    let r = {};
    if (pentas && adegan) r = pentas.lukis(theta, dt, keadaan) || {};
    else if (adegan2) r = adegan2.lukis(theta, masa, keadaan) || {};
    $("#lencana").hidden = !r.lencana;
    $("#lencana b").textContent = r.lencana || "";
    $("#lencana span").textContent = r.sub || "";
  }
  let akhir = performance.now(), nampak = true;
  document.addEventListener("visibilitychange", () => { nampak = !document.hidden; akhir = performance.now(); });
  function gelung(now) {
    const dt = Math.min(0.05, (now - akhir) / 1000); akhir = now;
    if (nampak && P) {
      if (main) {
        masa += dt * (perlahan ? 0.35 : 1);
        theta += dt * (perlahan ? 36 : 120) * (adegan && adegan.laju || 1);
        const kitar = (adegan && adegan.kitar) || 720;
        if (jarak) { if (theta > jarak[1] || theta < jarak[0]) theta = jarak[0]; } else theta %= kitar;
      }
      lukisSatu(main ? dt * (perlahan ? 0.35 : 1) : 0);
    }
    requestAnimationFrame(gelung);
  }

  /* ---- chatbot: Cikgu Enjin AI ---- */
  const sejarah = [];
  function cariPelajaran(q) {
    const k = q.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 3);
    let best = null, sk = 0;
    SEMUA.forEach(p => {
      const teks = (p.tajuk + " " + p.komponen.map(c => c[1]).join(" ") + " " + p.cangkuk).toLowerCase();
      const s = k.filter(w => teks.includes(w)).length + (k.some(w => p.tajuk.toLowerCase().includes(w)) ? 2 : 0);
      if (s > sk) { sk = s; best = p; }
    });
    return sk >= 2 ? best : null;
  }
  async function tanya(teks) {
    sejarah.push({ role: "user", content: teks });
    try {
      const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: sejarah.slice(-8) }), signal: ctl.signal });
      clearTimeout(to);
      if (r.ok) { const d = await r.json(); if (d && d.reply) { sejarah.push({ role: "assistant", content: d.reply }); $("#chat-mod").textContent = "Dikuasakan Cloudflare Workers AI"; return { teks: d.reply, p: cariPelajaran(teks) }; } }
    } catch (e) {}
    $("#chat-mod").textContent = "Mod luar talian";
    const p = cariPelajaran(teks);
    return { teks: p ? `Saya tidak dapat menghubungi pelayan AI sekarang. Topik ini ada dalam pelajaran "${p.tajuk}": ${p.cangkuk}` : "Saya tidak dapat menghubungi pelayan AI sekarang. Cuba tanya dengan nama komponen, contohnya klac, pembeza, brek ABS atau turbo.", p };
  }
  function tambah(teks, siapa, p) {
    const m = document.createElement("div"); m.className = "msg " + siapa; m.textContent = teks;
    if (p) { const a = document.createElement("a"); a.href = "#" + p.id; a.className = "msg-pautan"; a.textContent = "Buka pelajaran: " + p.tajuk; m.appendChild(a); }
    $("#chat-log").appendChild(m); $("#chat-log").scrollTop = 1e6; return m;
  }
  function bukaChat(o) { $("#chat").hidden = !o; $("#btn-chat").setAttribute("aria-expanded", o); if (o) $("#chat-in").focus(); }
  $("#btn-chat").addEventListener("click", () => bukaChat($("#chat").hidden));
  $("#chat-tutup").addEventListener("click", () => bukaChat(false));
  $("#chat-form").addEventListener("submit", async e => {
    e.preventDefault(); const t = $("#chat-in").value.trim(); if (!t) return;
    tambah(t, "me"); $("#chat-in").value = "";
    const tunggu = tambah("Sedang menaip…", "bot typing");
    const j = await tanya(t); tunggu.remove(); tambah(j.teks, "bot", j.p);
    S = baca(KUNCI, { xp: 0 }); S.chats = (S.chats || 0) + 1; simpan(KUNCI, S);
  });
  $$("#chat .chat-sugg button").forEach(b => b.addEventListener("click", () => { $("#chat-in").value = b.textContent; $("#chat-form").requestSubmit(); }));
  tambah("Salam! Saya Cikgu Enjin. Tanya apa-apa tentang pelajaran automotif ini.", "bot");

  muat(location.hash.slice(1) || SEMUA[0].id);
  requestAnimationFrame(gelung);
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
