(function () {
  const $ = s => document.querySelector(s);
  const TYPES = [
    { id: "petrol", nama: "Petrol", prinsip: "Campuran udara dan petrol dimampatkan oleh omboh, kemudian dinyalakan oleh palam pencucuh pada hujung lejang mampatan. Letupan menolak omboh ke bawah dan memutar aci engkol.",
      plus: ["Licin dan senyap", "Boleh berputar pada rpm tinggi", "Kos penyelenggaraan rendah"], minus: ["Tork rendah pada rpm rendah berbanding diesel", "Kecekapan haba sederhana"], contoh: "Perodua Myvi, Proton Saga, Honda City, Toyota Vios" },
    { id: "diesel", nama: "Diesel", prinsip: "Hanya udara disedut dan dimampatkan dengan nisbah sangat tinggi sehingga suhunya melebihi takat nyala diesel. Diesel kemudian disuntik pada tekanan tinggi dan terbakar sendiri tanpa palam pencucuh.",
      plus: ["Tork tinggi untuk menarik beban", "Jimat bahan api pada beban berat", "Tahan lasak"], minus: ["Lebih bising dan bergetar", "Pelepasan NOx dan jelaga perlu dirawat", "Enjin lebih berat"], contoh: "Toyota Hilux, Isuzu D-Max, lori dan bas" },
    { id: "turbo", nama: "Turbo", prinsip: "Pengecas turbo terdiri daripada turbin di laluan ekzos dan pemampat di laluan masuk pada aci yang sama. Gas ekzos memutar turbin, pemampat memaksa udara tambahan masuk, jadi lebih banyak bahan api boleh dibakar.",
      plus: ["Kuasa besar daripada enjin kecil (downsizing)", "Jimat bahan api ketika memandu santai"], minus: ["Lengah turbo (turbo lag)", "Suhu dan tekanan lebih tinggi; perlu minyak enjin berkualiti"], contoh: "Proton X50, X70, S70, Perodua Ativa" },
    { id: "hibrid", nama: "Hibrid", prinsip: "Enjin pembakaran dalam digabungkan dengan motor elektrik dan bateri. Motor membantu ketika memecut dan bertolak; brek regeneratif menukar tenaga kinetik kepada elektrik semasa memperlahankan kenderaan.",
      plus: ["Jimat bahan api dalam trafik bandar", "Pelepasan lebih rendah"], minus: ["Sistem lebih kompleks", "Bateri menambah berat dan kos"], contoh: "Honda City e:HEV, Toyota Corolla Cross Hybrid" },
    { id: "ev", nama: "Elektrik", prinsip: "Bateri litium membekalkan arus terus kepada penyongsang (inverter), yang menukarnya kepada arus ulang-alik untuk memutar motor elektrik. Tiada pembakaran, tiada injap, tiada kotak gear berbilang kelajuan.",
      plus: ["Tork serta-merta dari 0 rpm", "Tiada pelepasan ekzos", "Penyelenggaraan mekanikal minimum"], minus: ["Masa mengecas lebih lama daripada mengisi minyak", "Bergantung pada rangkaian pengecas"], contoh: "Proton e.MAS 7, BYD Atto 3" },
    { id: "moto", nama: "Motosikal", prinsip: "Kebanyakan motosikal di Malaysia menggunakan enjin 4 lejang satu silinder (110–150 cc). Satu letupan bagi setiap dua pusingan menghasilkan bunyi berdentum yang jelas. Enjin 2 lejang lama melengkapkan kitar dalam satu pusingan.",
      plus: ["Ringan, ringkas, jimat", "Mudah diselenggara di bengkel kecil"], minus: ["Getaran lebih ketara", "Kuasa terhad"], contoh: "Yamaha Y15ZR, Honda EX5, Honda RS-X" }
  ];
  const tabs = $("#type-tabs"), panel = $("#type-panel");
  tabs.innerHTML = TYPES.map((t, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}">${t.nama}</button>`).join("");
  function show(i) {
    const t = TYPES[i];
    tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.i == i));
    panel.innerHTML = `<div><h3>Bagaimana ia berfungsi</h3><p>${t.prinsip}</p><p><b>Contoh di Malaysia:</b> ${t.contoh}</p></div>
      <div><h3>Kelebihan</h3><ul>${t.plus.map(x => `<li>${x}</li>`).join("")}</ul><h3 style="margin-top:1.5rem">Kekurangan</h3><ul>${t.minus.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
  }
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
  show(0);

  /* Simulasi */
  const DESC = {
    petrol: ["Injap masuk terbuka. Omboh bergerak dari TMA ke TMB dan menyedut campuran udara-petrol.", "Kedua-dua injap tertutup. Omboh naik dan memampatkan campuran.", "Palam pencucuh memercik berhampiran TMA. Letupan menolak omboh ke bawah; inilah satu-satunya lejang yang menghasilkan kerja.", "Injap ekzos terbuka. Omboh naik dan menolak gas terbakar keluar."],
    diesel: ["Injap masuk terbuka. Hanya udara disedut masuk.", "Udara dimampatkan dengan nisbah tinggi sehingga sangat panas.", "Penyuntik menyembur diesel ke dalam udara panas; diesel terbakar sendiri dan menolak omboh.", "Injap ekzos terbuka dan gas terbakar dikeluarkan."]
  };
  let mode = "petrol";
  const list = $("#strokes");
  function renderList(active) {
    list.innerHTML = FourStroke.STROKES.map((s, i) => `<li class="${i === active ? "on" : ""}"><b>${s.nama}</b>${DESC[mode][i]}</li>`).join("");
  }
  const sim = new FourStroke($("#sim"), { speed: 140, onStroke: i => renderList(i) });
  renderList(0);
  const play = $("#sim-play");
  play.onclick = () => { play.textContent = sim.toggle() ? "Jeda" : "Main"; };
  $("#sim-next").onclick = () => { sim.next(); play.textContent = "Main"; };
  const sp = $("#sim-speed");
  sp.oninput = () => { sim.o.speed = +sp.value; $("#sim-speed-v").textContent = sp.value < 120 ? "Sangat perlahan" : sp.value < 300 ? "Perlahan" : sp.value < 500 ? "Sederhana" : "Laju"; };
  document.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => {
    mode = b.dataset.mode; sim.o.mode = mode;
    document.querySelectorAll("[data-mode]").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderList(sim.stroke());
  });
})();
