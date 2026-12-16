(function () {
  const $ = s => document.querySelector(s);
  const PICK = ["axia", "myvi", "x50", "hilux", "y15", "atto3"];
  let sel = KENDERAAN.find(v => v.id === "myvi");

  const BADAN_NAMA = window.JENIS_BADAN || {};
  const namaPendek = v => v.model.replace(" 1.5", "").replace(" 2.8", "");
  const ada3D = window.Garaj3D && Garaj3D.ok();

  /* Studio bunyi */
  $("#hero-studio").innerHTML = VehiclesUI.studioHTML(false);
  let car3d = null;
  const studio = VehiclesUI.mountStudio($("#hero-studio"), () => sel, {
    onHold: on => { $("#studio").classList.toggle("revving", on); if (car3d) car3d.rev(on); }
  });
  const kind = $("#hero-studio [data-kind]");

  /* Kereta 3D dalam hero (foto sebagai sandaran jika WebGL tiada) */
  if (ada3D) {
    try { car3d = Garaj3D.mountHero($("#car3d"), {}); } catch (e) { console.error(e); car3d = null; }
  }
  if (!car3d) {
    $("#car3d").hidden = true; $("#hero-car").hidden = false; $("#btn-urai").hidden = true;
    document.querySelector(".pentas-3d").classList.add("tanpa-3d");
    const lead = document.querySelector(".hero-teks .lead"); if (lead) lead.textContent = "Kenali kereta, pikap, EV dan motosikal yang biasa dilihat di Malaysia. Pilih kenderaan, kemudian dengar bunyi enjinnya di bawah.";
    const bub = document.querySelector(".hero-maskot .maskot-bubble p"); if (bub) bub.textContent = "Pilih kenderaan di atas, kemudian tekan Dengar enjin!";
  }
  const urai = $("#btn-urai");
  urai.addEventListener("click", () => {
    const on = urai.getAttribute("aria-pressed") !== "true";
    urai.setAttribute("aria-pressed", on); urai.textContent = on ? "Cantumkan semula" : "Uraikan kereta";
    if (car3d) car3d.preview(on);
  });

  const chips = PICK.map(id => { const v = KENDERAAN.find(x => x.id === id); return `<button class="chip" data-id="${id}" aria-pressed="false">${namaPendek(v)}</button>`; }).join("");
  ["#hero-picker", "#studio-picker"].forEach(s => {
    $(s).innerHTML = chips;
    $(s).addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) choose(KENDERAAN.find(v => v.id === b.dataset.id)); });
  });
  function choose(v) {
    sel = v;
    if (car3d) car3d.set(v); else $("#hero-car").innerHTML = fotoHTML(v, { w: 960, eager: true, cls: "hero-photo" });
    $("#car-name").innerHTML = `<b>${v.jenama} ${v.model}</b> · ${BADAN_NAMA[v.badan] || v.badan}`;
    kind.textContent = VehiclesUI.KIND[v.bunyi.jenis];
    document.querySelectorAll("#hero-picker .chip, #studio-picker .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.id === v.id));
    if (urai.getAttribute("aria-pressed") === "true") urai.click();
    studio.change();
  }
  choose(sel);

  /* Garaj 3D: rak kenderaan berpusing */
  const grid = $("#garaj-grid");
  const RAK = ["axia", "saga", "x50", "alza", "hilux", "y15"];
  grid.innerHTML = RAK.map(id => {
    const v = KENDERAAN.find(x => x.id === id);
    const spec = v.cc ? `${v.cc.toLocaleString("ms-MY")} cc · ${v.kuasa} PS` : `Elektrik · ${v.kuasa} PS`;
    return `<article class="g-card" data-id="${id}" style="--cat:#${Garaj3D ? Garaj3D.warna(id).toString(16).padStart(6, "0") : "2CD5F2"}">
      <div class="g-head"><span class="g-badan">${BADAN_NAMA[v.badan] || v.badan}</span><h3>${namaPendek(v)}</h3><p>${v.jenama} · ${spec}</p></div>
      <div class="g-model">${ada3D ? `<canvas aria-label="Model 3D ${v.jenama} ${v.model}"></canvas>` : fotoHTML(v, { link: false })}</div>
      <div class="g-kaki">
        <button class="play-mini" aria-pressed="false" data-play="${id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z" fill="currentColor"/></svg><span>Dengar enjin</span></button>
        ${ada3D ? `<button class="pil" type="button" data-turn>Pusing</button>` : ""}
        <a class="pil" href="makmal.html?m=${id}">Simulasi</a>
      </div>
    </article>`;
  }).join("");
  VehiclesUI.bindCards(grid);
  if (ada3D) { try { Garaj3D.mountShelf([...grid.querySelectorAll(".g-card")], id => KENDERAAN.find(v => v.id === id)); } catch (e) { console.error(e); } }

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
