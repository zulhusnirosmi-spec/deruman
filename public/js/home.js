(function () {
  const $ = s => document.querySelector(s);
  const PICK = ["axia", "myvi", "x50", "hilux", "y15", "atto3"];
  let sel = KENDERAAN.find(v => v.id === "myvi");

  /* Studio dalam hero */
  $("#hero-studio").innerHTML = VehiclesUI.studioHTML(false);
  const hero = $("#hero");
  const studio = VehiclesUI.mountStudio($("#hero-studio"), () => sel, {
    onHold: on => hero.classList.toggle("revving", on)
  });
  const kind = $("#hero-studio [data-kind]");
  function choose(v) {
    sel = v;
    $("#hero-car").innerHTML = fotoHTML(v, { w: 960, eager: true, cls: "hero-photo" });
    kind.textContent = VehiclesUI.KIND[v.bunyi.jenis];
    document.querySelectorAll("#hero-picker .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.id === v.id));
    studio.change();
  }
  $("#hero-picker").innerHTML = PICK.map(id => { const v = KENDERAAN.find(x => x.id === id); return `<button class="chip" data-id="${id}" aria-pressed="false">${v.model.replace(" 1.5", "").replace(" 2.8", "")}</button>`; }).join("");
  $("#hero-picker").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) choose(KENDERAAN.find(v => v.id === b.dataset.id)); });
  choose(sel);

  /* Kad model dengan tab */
  const grid = $("#home-models");
  function render(kat) {
    const list = KENDERAAN.filter(v => kat === "all" || v.kategori === kat);
    const pick = kat === "all" ? ["myvi", "saga", "x50", "hilux", "emas7", "y15"].map(id => list.find(v => v.id === id)) : list.slice(0, 6);
    grid.innerHTML = pick.map(VehiclesUI.cardHTML).join("");
  }
  VehiclesUI.bindCards(grid);
  document.querySelectorAll(".tabs [role=tab]").forEach(t => t.addEventListener("click", () => {
    document.querySelectorAll(".tabs [role=tab]").forEach(x => x.setAttribute("aria-selected", x === t));
    VehiclesUI.stopCurrent(); render(t.dataset.kat);
  }));
  render("all");

  /* Simulasi ringkas */
  new FourStroke($("#home-sim"), { compact: true, speed: 160 });

  /* Petunjuk pemasangan PWA */
  let deferred = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); deferred = e;
    const h = $("#install-hint"); h.innerHTML = `<button class="link" style="background:none;border:0;border-bottom:1.5px solid currentColor;cursor:pointer;padding:0;color:var(--blue)">Pasang aplikasi</button>`;
    h.querySelector("button").addEventListener("click", async () => { deferred.prompt(); deferred = null; });
  });
})();
