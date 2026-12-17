(function () {
  const $ = s => document.querySelector(s);
  const PICK = ["axia", "myvi", "x50", "hilux", "y15", "atto3"];
  let sel = KENDERAAN.find(v => v.id === "myvi");

  const BADAN_NAMA = window.JENIS_BADAN || {};
  const namaPendek = v => v.model.replace(" 1.5", "").replace(" 2.8", "").replace(" 1.3", "").replace(" 3.0", "");
  const WARNA = { axia: "#2CD5F2", saga: "#4F8BFF", x50: "#7A5CFF", alza: "#22C98A", hilux: "#FFB020", y15: "#FF5C7A" };

  /* Studio bunyi */
  $("#hero-studio").innerHTML = VehiclesUI.studioHTML(false);
  let car = null;
  const studio = VehiclesUI.mountStudio($("#hero-studio"), () => sel, {
    onHold: on => { $("#studio").classList.toggle("revving", on); if (car) car.rev(on); }
  });
  const kind = $("#hero-studio [data-kind]");

  /* Hero: foto sebenar yang terurai menjadi zarah (foto biasa jika kanvas gagal) */
  try { car = GarajFoto.mountHero($("#car3d")); } catch (e) { console.error(e); car = null; }
  function tanpaZarah() {
    car = null;
    $("#car3d").hidden = true; $("#hero-car").hidden = false; $("#btn-urai").hidden = true;
    document.querySelector(".pentas-3d").classList.add("tanpa-3d");
    const lead = document.querySelector(".hero-teks .lead"); if (lead) lead.textContent = "Kenali kereta, pikap, EV dan motosikal yang biasa dilihat di Malaysia. Pilih kenderaan, kemudian dengar bunyi enjinnya di bawah.";
    const bub = document.querySelector(".hero-maskot .maskot-bubble p"); if (bub) bub.textContent = "Pilih kenderaan di atas, kemudian tekan Dengar enjin!";
    $("#hero-car").innerHTML = fotoHTML(sel, { w: 960, eager: true, cls: "hero-photo" });
  }
  if (!car) tanpaZarah();
  const urai = $("#btn-urai");
  urai.addEventListener("click", () => {
    const on = urai.getAttribute("aria-pressed") !== "true";
    urai.setAttribute("aria-pressed", on); urai.textContent = on ? "Cantumkan semula" : "Uraikan foto";
    if (car) car.preview(on);
  });

  const chips = PICK.map(id => { const v = KENDERAAN.find(x => x.id === id); return `<button class="chip" data-id="${id}" aria-pressed="false">${namaPendek(v)}</button>`; }).join("");
  ["#hero-picker", "#studio-picker"].forEach(s => {
    $(s).innerHTML = chips;
    $(s).addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) choose(KENDERAAN.find(v => v.id === b.dataset.id)); });
  });
  function kredit(v) {
    const p = FOTO[v.id]; if (!p) return "";
    return `${p.nota ? "Dalam foto: " + p.nota + ". " : ""}Foto: <a href="${fotoPage(v.id)}" target="_blank" rel="noopener">${p.by}, ${p.lic}, Wikimedia Commons</a>${v.sumber ? ` · Spesifikasi: <a href="${v.sumber.url}" target="_blank" rel="noopener">${v.sumber.nama}</a>` : ""}`;
  }
  function choose(v) {
    sel = v;
    if (car) car.set(v).catch(e => { console.error(e); tanpaZarah(); });
    else $("#hero-car").innerHTML = fotoHTML(v, { w: 960, eager: true, cls: "hero-photo" });
    const spec = v.cc ? `${v.cc.toLocaleString("ms-MY")} cc · ${v.kuasa} PS · ${v.tork} Nm` : `Elektrik · ${v.kuasa} PS · ${v.tork} Nm`;
    $("#car-name").innerHTML = `<b>${v.jenama} ${v.model}</b> · ${spec}`;
    $("#car-kredit").innerHTML = kredit(v);
    kind.textContent = VehiclesUI.KIND[v.bunyi.jenis];
    document.querySelectorAll("#hero-picker .chip, #studio-picker .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.id === v.id));
    if (urai.getAttribute("aria-pressed") === "true") { urai.setAttribute("aria-pressed", "false"); urai.textContent = "Uraikan foto"; }
    studio.change();
  }
  choose(sel);

  /* Garaj: rak foto kenderaan sebenar */
  const grid = $("#garaj-grid");
  const RAK = ["axia", "saga", "x50", "alza", "hilux", "y15"];
  grid.innerHTML = RAK.map(id => {
    const v = KENDERAAN.find(x => x.id === id);
    const spec = v.cc ? `${v.cc.toLocaleString("ms-MY")} cc · ${v.kuasa} PS · ${v.tork} Nm` : `Elektrik · ${v.kuasa} PS · ${v.tork} Nm`;
    return `<article class="g-card" data-id="${id}" style="--cat:${WARNA[id] || "#2CD5F2"}">
      <div class="g-head"><span class="g-badan">${BADAN_NAMA[v.badan] || v.badan}</span><h3>${namaPendek(v)}</h3><p>${v.jenama} · ${spec}</p></div>
      <div class="g-model">${fotoHTML(v, { w: 960 })}<i class="g-kilau" aria-hidden="true"></i></div>
      <p class="g-enjin">${v.enjin}${v.sumber ? ` · <a href="${v.sumber.url}" target="_blank" rel="noopener">sumber: ${v.sumber.nama}</a>` : ""}</p>
      <div class="g-kaki">
        <button class="play-mini" aria-pressed="false" data-play="${id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z" fill="currentColor"/></svg><span>Dengar enjin</span></button>
        <a class="pil" href="makmal.html?m=${id}">Simulasi</a>
      </div>
    </article>`;
  }).join("");
  VehiclesUI.bindCards(grid);
  GarajFoto.mountShelf([...grid.querySelectorAll(".g-card")]);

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
