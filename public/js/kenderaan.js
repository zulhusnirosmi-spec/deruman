(function () {
  const $ = s => document.querySelector(s);
  let kat = "all";
  const grid = $("#all-models"), badan = $("#f-badan"), cari = $("#f-cari");
  Object.entries(JENIS_BADAN).forEach(([k, v]) => badan.insertAdjacentHTML("beforeend", `<option value="${k}">${v}</option>`));
  function render() {
    const q = cari.value.trim().toLowerCase();
    const list = KENDERAAN.filter(v => (kat === "all" || v.kategori === kat) && (!badan.value || v.badan === badan.value) && (!q || `${v.jenama} ${v.model}`.toLowerCase().includes(q)));
    grid.innerHTML = list.map(VehiclesUI.cardHTML).join("");
    $("#f-count").textContent = `${list.length} kenderaan`;
    $("#empty").hidden = list.length > 0;
  }
  VehiclesUI.bindCards(grid);
  document.querySelectorAll(".tabs [role=tab]").forEach(t => t.addEventListener("click", () => {
    document.querySelectorAll(".tabs [role=tab]").forEach(x => x.setAttribute("aria-selected", x === t));
    kat = t.dataset.kat; VehiclesUI.stopCurrent(); render();
  }));
  badan.addEventListener("change", render); cari.addEventListener("input", render);
  render();
  const deep = location.hash.slice(1); const dv = KENDERAAN.find(v => v.id === deep);
  if (dv) VehiclesUI.openDetail(dv);

  /* ---- Perbandingan ---- */
  const A = $("#cmp-a"), B = $("#cmp-b"), rpmIn = $("#cmp-rpm"), note = $("#cmp-note");
  const opts = KENDERAAN.map(v => `<option value="${v.id}">${v.jenama} ${v.model}</option>`).join("");
  A.innerHTML = opts; B.innerHTML = opts; A.value = "axia"; B.value = "myvi";
  const get = el => KENDERAAN.find(v => v.id === el.value);
  function table() {
    const a = get(A), b = get(B);
    const fire = (v, r) => v.silinder ? `${((r / 60) * (v.silinder / 2)).toFixed(1)} Hz` : "Tiada (motor)";
    const r = +rpmIn.value;
    const rows = [["Enjin", a.enjin, b.enjin], ["Silinder", a.silinder || "—", b.silinder || "—"], ["Kuasa", a.kuasa + " PS", b.kuasa + " PS"], ["Tork", a.tork + " Nm", b.tork + " Nm"], ["Had rpm (redline)", a.silinder ? a.bunyi.redline.toLocaleString("ms-MY") : "—", b.silinder ? b.bunyi.redline.toLocaleString("ms-MY") : "—"], [`Frekuensi letupan pada ${r.toLocaleString("ms-MY")} rpm`, fire(a, Math.min(r, a.bunyi.redline)), fire(b, Math.min(r, b.bunyi.redline))]];
    $("#cmp-table").innerHTML = `<thead><tr><th></th><th>${a.model}</th><th>${b.model}</th></tr></thead>` + rows.map(x => `<tr><th>${x[0]}</th><td>${x[1]}</td><td>${x[2]}</td></tr>`).join("");
    $("#cmp-rpm-v").textContent = r.toLocaleString("ms-MY") + " rpm";
    const capped = [a, b].filter(v => v.silinder && v.bunyi.redline < r);
    note.textContent = capped.length ? `${capped.map(v => v.model).join(" dan ")} dihadkan pada redline ${capped.map(v => v.bunyi.redline.toLocaleString("ms-MY")).join(" / ")} rpm.` : "Bunyi dijana secara digital daripada bilangan silinder dan rpm.";
  }
  [A, B, rpmIn].forEach(el => el.addEventListener("input", () => { table(); if (cur) start(curWho); }));
  let cur = null, curWho = null, abTimer = null;
  function thrFor(v, r) { const p = v.bunyi; return p.jenis === "ev" ? Math.min(1, (r * 2.2) / p.redline) : Math.max(0, Math.min(1, (r - p.idle) / (p.redline - p.idle))); }
  function start(who) {
    const v = get(who === "a" ? A : B);
    curWho = who;
    cur = VehiclesUI.play(v, "cmp", () => { cur = null; });
    cur.setThrottle(thrFor(v, +rpmIn.value));
  }
  function stopAll() { clearInterval(abTimer); abTimer = null; VehiclesUI.stopCurrent(); }
  $("#cmp-play-a").onclick = () => { stopAll(); start("a"); };
  $("#cmp-play-b").onclick = () => { stopAll(); start("b"); };
  $("#cmp-stop").onclick = stopAll;
  $("#cmp-ab").onclick = () => {
    stopAll(); let n = 0; start("a");
    abTimer = setInterval(() => { n++; if (n >= 6) { stopAll(); return; } start(n % 2 ? "b" : "a"); }, 2500);
  };
  table();
})();
