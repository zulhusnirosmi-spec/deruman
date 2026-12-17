/* Deruman — Bab 2: Udara & bahan api · Bab 3: Penyalaan & elektrik */
window.PELAJARAN = (window.PELAJARAN || []).concat([
  /* ===================== BAB 2: UDARA & BAHAN API ===================== */
  {
    id: "udara", bab: "udara", tajuk: "Saluran udara masuk",
    adegan: { jenis: "udara", pendikit: 0.9 },
    cangkuk: "Untuk membakar 1 kg petrol, enjin memerlukan hampir 15 kg udara. Jadi kerja pertama enjin ialah bernafas: udara yang bersih, dalam jumlah yang betul.",
    gambaran: [
      "Udara masuk melalui muncung di hadapan kereta, kemudian melalui penapis udara yang memerangkap habuk dan pasir. Habuk yang terlepas boleh menggores dinding silinder dari dalam.",
      "Selepas penapis, sensor aliran jisim udara (MAF) mengukur berapa banyak udara yang sedang masuk. ECU memerlukan nombor ini untuk mengira jumlah petrol. Sesetengah enjin menggunakan sensor tekanan manifold (MAP) untuk tujuan yang sama.",
      "Badan pendikit ialah plat bulat di dalam saluran. Dalam kereta moden, pedal minyak tidak ditarik dengan kabel: sensor pada pedal menghantar isyarat kepada ECU, dan ECU memutar plat pendikit dengan motor elektrik. Sistem ini dipanggil pendikit elektronik (drive-by-wire).",
      "Manifold masuk mengagihkan udara kepada setiap silinder. Setiap pelari (runner) dibuka ke port masuk satu silinder, dan udara hanya mengalir ketika injap masuk silinder itu terbuka."
    ],
    rajah: [{ jenis: "langkah", selepas: 1, tajuk: "Laluan udara", item: [["Muncung", "udara luar masuk"], ["Penapis", "habuk diperangkap"], ["Sensor MAF", "jumlah udara diukur"], ["Pendikit", "aliran dikawal"], ["Manifold", "diagih ke 4 silinder"]] }],
    fakta: "Ketika melahu (idle), plat pendikit hampir tertutup. Ketika pedal ditekan penuh, plat terbuka hampir 90°.",
    amaran: "Jangan hidupkan enjin tanpa penapis udara. Pasir dan serpihan boleh tersedut terus ke dalam silinder.",
    petunjuk: [["#2EB8CF", "Udara masuk"], ["#00B7CD", "Isyarat elektrik"]],
    komponen: [
      ["penapisUdara", "Penapis udara", "Elemen kertas berlipat yang memerangkap habuk. Diganti mengikut jadual servis."],
      ["sensorMAF", "Sensor aliran jisim udara (MAF)", "Mengukur jisim udara yang masuk dan menghantar bacaan kepada ECU."],
      ["pendikit", "Badan pendikit", "Plat yang berputar untuk mengawal jumlah udara. Diputar oleh motor elektrik."],
      ["pedal", "Pedal minyak", "Sensornya memberitahu ECU sejauh mana pedal ditekan."],
      ["ecu", "ECU (komputer enjin)", "Membaca sensor pedal dan MAF, kemudian mengarahkan motor pendikit."],
      ["manifold", "Manifold masuk", "Kebuk dan pelari yang mengagihkan udara kepada setiap silinder."],
      ["enjin", "Enjin", "Menyedut udara melalui injap masuk setiap silinder mengikut giliran."]
    ],
    langkah: [
      { t: "Udara ditapis", d: "Udara luar melalui penapis udara. Habuk dan pasir tertinggal pada elemen penapis.", bahagian: ["penapisUdara"], pendikit: 0.25 },
      { t: "Udara diukur", d: "Sensor MAF mengukur jisim udara yang mengalir dan menghantar bacaan kepada ECU.", bahagian: ["sensorMAF", "ecu"], pendikit: 0.25, isyarat: true },
      { t: "Pedal ditekan, pendikit terbuka", d: "Pemandu menekan pedal. ECU membaca sensor pedal dan memutar plat pendikit supaya lebih banyak udara masuk.", bahagian: ["pedal", "ecu", "pendikit"], pendikit: 1.45, isyarat: true },
      { t: "Manifold mengagihkan udara", d: "Udara memenuhi manifold dan masuk ke silinder yang injap masuknya sedang terbuka, mengikut susunan 1-3-4-2.", bahagian: ["manifold", "enjin"], pendikit: 0.9, perlahan: true }
    ],
    uji: [
      ["Apakah fungsi sensor MAF?", ["Mengukur jumlah udara yang masuk ke enjin", "Menapis habuk", "Mengukur suhu minyak enjin", "Mengawal brek"], "ECU perlu tahu jumlah udara untuk mengira jumlah petrol yang betul."],
      ["Dalam sistem pendikit elektronik, apa yang memutar plat pendikit?", ["Motor elektrik yang diarahkan oleh ECU", "Kabel terus dari pedal", "Tekanan minyak enjin", "Tali sawat masa"], "Pedal hanya menghantar isyarat; ECU yang membuka pendikit melalui motor elektrik."],
      ["Ketika enjin melahu, plat pendikit…", ["Hampir tertutup", "Terbuka penuh", "Ditanggalkan", "Berputar laju"], "Enjin melahu hanya memerlukan sedikit udara."]
    ]
  },
  {
    id: "bahanapi", bab: "udara", tajuk: "Sistem bahan api",
    adegan: { jenis: "bahanapi" },
    cangkuk: "Petrol perlu dihantar dari tangki di belakang kereta ke enjin di hadapan, dalam jumlah yang tepat, puluhan kali dalam satu saat.",
    gambaran: [
      "Pam elektrik di dalam tangki menolak petrol melalui paip bahan api ke enjin. Penapis bahan api memerangkap kotoran supaya penyuntik tidak tersumbat.",
      "Rel bahan api menyimpan petrol bertekanan (sekitar 3 hingga 4 bar bagi suntikan port) untuk semua penyuntik. Penyuntik ialah injap elektrik yang dibuka oleh ECU selama beberapa milisaat sahaja.",
      "Setiap penyuntik menyembur ketika silinder di bawahnya sedang menyedut udara, jadi suntikan juga mengikut susunan penyalaan 1-3-4-2.",
      "ECU melaraskan tempoh penyuntik terbuka supaya nisbah udara kepada petrol kekal sekitar 14.7 : 1 mengikut berat. Pada nisbah ini, petrol boleh terbakar dengan lengkap."
    ],
    rajah: [{ jenis: "jadual", selepas: 1, tajuk: "Dua cara menyuntik petrol", kepala: ["Perkara", "Suntikan port", "Suntikan terus (GDI)"], baris: [["Tempat semburan", "Port masuk, sebelum injap", "Terus ke dalam silinder"], ["Tekanan biasa", "≈ 3 – 4 bar", "≈ 100 – 200 bar atau lebih"], ["Kelebihan", "Ringkas, murah", "Lebih jimat dan berkuasa"]], nota: "Angka tekanan ialah julat biasa; nilai tepat berbeza mengikut enjin." }],
    fakta: "Jangan biarkan tangki hampir kosong. Petrol di sekeliling pam membantu menyejukkan pam itu.",
    amaran: "Petrol sangat mudah terbakar. Lepaskan tekanan sistem dan jauhkan sebarang api atau percikan sebelum membuka paip bahan api.",
    petunjuk: [["#FF9100", "Petrol"], ["#00B7CD", "Isyarat ECU"]],
    komponen: [
      ["tangki", "Tangki bahan api", "Menyimpan petrol, biasanya di bawah tempat duduk belakang."],
      ["pamBA", "Pam bahan api", "Pam elektrik di dalam tangki yang menolak petrol ke enjin."],
      ["penapisBA", "Penapis bahan api", "Memerangkap zarah halus supaya penyuntik tidak tersumbat."],
      ["rel", "Rel bahan api", "Mengagihkan petrol bertekanan kepada penyuntik setiap silinder."],
      ["penyuntik", "Penyuntik", "Injap elektrik yang menyembur kabus petrol ke dalam udara yang masuk."],
      ["ecu", "ECU (komputer enjin)", "Menentukan bila dan berapa lama setiap penyuntik terbuka."]
    ],
    langkah: [
      { t: "Pam menolak petrol", d: "Pam di dalam tangki menolak petrol ke dalam paip bahan api.", bahagian: ["tangki", "pamBA"] },
      { t: "Petrol ditapis", d: "Penapis bahan api memerangkap kotoran sebelum petrol sampai ke enjin.", bahagian: ["penapisBA"] },
      { t: "Rel menyimpan tekanan", d: "Rel bahan api dipenuhi petrol bertekanan, sedia untuk keempat-empat penyuntik.", bahagian: ["rel"] },
      { t: "ECU membuka penyuntik", d: "ECU menghantar denyut elektrik. Penyuntik silinder yang sedang menyedut terbuka dan menyembur kabus petrol, mengikut susunan 1-3-4-2.", bahagian: ["ecu", "penyuntik"], perlahan: true }
    ],
    uji: [
      ["Di manakah pam bahan api elektrik biasanya dipasang?", ["Di dalam tangki bahan api", "Di atas enjin", "Di dalam radiator", "Pada paip ekzos"], "Pam diletakkan di dalam tangki dan disejukkan oleh petrol di sekelilingnya."],
      ["Nisbah udara kepada petrol yang ideal ialah sekitar…", ["14.7 : 1", "1 : 1", "5 : 1", "50 : 1"], "Pada nisbah 14.7 : 1 mengikut berat, semua petrol boleh bertindak balas dengan oksigen."],
      ["Apakah yang mengawal tempoh penyuntik terbuka?", ["ECU", "Pedal brek", "Termostat", "Pam minyak"], "ECU mengira tempoh suntikan berdasarkan bacaan sensor."]
    ]
  },
  {
    id: "ekzos", bab: "udara", tajuk: "Ekzos & penukar bermangkin",
    adegan: { jenis: "ekzos" },
    cangkuk: "Gas yang keluar dari silinder panas, bising dan mengandungi gas beracun. Sistem ekzos membawanya keluar dengan selamat, merawatnya dan memperlahankan bunyinya.",
    gambaran: [
      "Manifold ekzos mengumpul gas dari setiap silinder. Gas ini mengandungi karbon monoksida (CO), hidrokarbon yang tidak terbakar (HC) dan nitrogen oksida (NOx).",
      "Penukar bermangkin tiga hala (three-way catalytic converter) mempunyai sarang lebah seramik bersalut logam platinum, paladium dan rodium. Logam ini membantu tindak balas yang menukar CO dan HC kepada karbon dioksida dan air, dan menukar NOx kepada nitrogen.",
      "Sensor oksigen sebelum penukar memberitahu ECU sama ada campuran terlalu kaya atau terlalu cair. Sensor kedua selepas penukar memeriksa sama ada penukar masih berfungsi.",
      "Penyenyap (muffler) mempunyai kebuk dan sekatan yang memantulkan gelombang bunyi supaya bunyi ekzos menjadi lebih perlahan sebelum gas keluar melalui paip ekor."
    ],
    rajah: [{ jenis: "jadual", selepas: 1, tajuk: "Apa yang ditukar oleh penukar bermangkin", kepala: ["Gas masuk", "Bahaya", "Ditukar kepada"], baris: [["CO (karbon monoksida)", "Beracun", "CO₂"], ["HC (hidrokarbon)", "Menyebabkan asbut", "CO₂ + H₂O"], ["NOx (nitrogen oksida)", "Hujan asid, asbut", "N₂ (+ O₂)"]], nota: "Penukar mula berfungsi dengan baik selepas mencapai suhu kerjanya, kira-kira beberapa ratus darjah Celsius." }],
    fakta: "Penukar bermangkin hanya berkesan selepas panas, sebab itu kebanyakan pencemaran berlaku dalam beberapa minit pertama selepas enjin dihidupkan.",
    amaran: "Jangan hidupkan enjin di dalam garaj tertutup. Karbon monoksida tidak berbau dan boleh membawa maut. Paip ekzos dan penukar juga sangat panas selepas enjin dimatikan.",
    petunjuk: [["#DF301C", "Gas toksik"], ["#B8C2CF", "Gas selepas dirawat"]],
    komponen: [
      ["enjin", "Enjin", "Menolak gas terbakar keluar semasa lejang ekzos setiap silinder."],
      ["manifoldEkzos", "Manifold ekzos", "Paip yang mengumpul gas ekzos dari setiap silinder ke satu saluran."],
      ["sensorO2", "Sensor oksigen", "Sensor hulu membantu ECU melaraskan campuran; sensor hilir memeriksa penukar."],
      ["penukarBermangkin", "Penukar bermangkin", "Sarang lebah bersalut logam berharga yang menukar gas beracun kepada gas yang kurang berbahaya."],
      ["penyenyap", "Penyenyap (muffler)", "Kebuk dan sekatan yang mengurangkan bunyi ekzos."],
      ["paipEkor", "Paip ekor", "Hujung sistem ekzos tempat gas keluar ke udara."]
    ],
    langkah: [
      { t: "Gas keluar dari silinder", d: "Setiap kali injap ekzos terbuka, gas panas ditolak ke manifold ekzos, mengikut susunan 1-3-4-2.", bahagian: ["enjin", "manifoldEkzos"], perlahan: true },
      { t: "Sensor oksigen membaca", d: "Sensor oksigen hulu mengukur oksigen dalam gas. ECU menggunakannya untuk mengekalkan campuran sekitar 14.7 : 1.", bahagian: ["sensorO2"] },
      { t: "Penukar merawat gas", d: "Dalam penukar yang panas, CO, HC dan NOx bertindak balas pada salutan logam dan keluar sebagai CO₂, H₂O dan N₂.", bahagian: ["penukarBermangkin"], panas: true },
      { t: "Penyenyap memperlahankan bunyi", d: "Gelombang bunyi dipantulkan dan diserap dalam kebuk penyenyap sebelum gas keluar melalui paip ekor.", bahagian: ["penyenyap", "paipEkor"], bunyi: true }
    ],
    uji: [
      ["Apakah fungsi utama penukar bermangkin?", ["Menukar gas beracun kepada gas yang kurang berbahaya", "Menambah kuasa enjin", "Menyejukkan enjin", "Menapis habuk udara"], "Salutan logamnya membantu CO, HC dan NOx bertindak balas menjadi CO₂, H₂O dan N₂."],
      ["Kenapa enjin tidak boleh dihidupkan di dalam garaj tertutup?", ["Karbon monoksida beracun boleh terkumpul", "Enjin akan terlalu sejuk", "Bateri akan rosak", "Tayar akan kempis"], "CO tidak berbau dan tidak berwarna, tetapi boleh membawa maut."],
      ["Sensor oksigen hilir (selepas penukar) digunakan untuk…", ["Memeriksa sama ada penukar bermangkin masih berfungsi", "Mengukur tekanan tayar", "Mengira kelajuan kereta", "Menghidupkan kipas radiator"], "Jika bacaan sebelum dan selepas penukar hampir sama, penukar mungkin sudah lemah."]
    ]
  },

  /* ===================== BAB 3: PENYALAAN & ELEKTRIK ===================== */
  {
    id: "penyalaan", bab: "penyalaan", tajuk: "Palam pencucuh & gegelung",
    adegan: { jenis: "penyalaan" },
    cangkuk: "Pada 3,000 rpm, palam pencucuh dalam setiap silinder memercik 25 kali dalam satu saat, dan setiap percikan mesti berlaku pada masa yang tepat.",
    gambaran: [
      "Sensor aci engkol membaca roda bergigi (roda reluktor) yang berputar bersama aci engkol. Daripada isyarat ini, ECU tahu kedudukan setiap omboh dan kelajuan enjin.",
      "Enjin moden mempunyai satu gegelung di atas setiap palam pencucuh (coil-on-plug). Gegelung mempunyai dua lilitan: lilitan primer dengan ratusan lilitan dawai tebal, dan lilitan sekunder dengan puluhan ribu lilitan dawai halus.",
      "ECU mengalirkan arus 12 V melalui lilitan primer untuk membina medan magnet. Apabila ECU memutuskan arus itu, medan magnet runtuh dan menghasilkan voltan yang sangat tinggi dalam lilitan sekunder, cukup untuk melompat merentasi celah palam sebagai percikan.",
      "Gegelung menyala satu demi satu mengikut susunan penyalaan 1-3-4-2, tepat pada hujung lejang mampatan setiap silinder."
    ],
    rajah: [{ jenis: "langkah", selepas: 2, tajuk: "Dari 12 V kepada percikan", item: [["Bateri 12 V", "membekal arus"], ["ECU", "mengalirkan arus primer"], ["Medan magnet", "terbina dalam gegelung"], ["Arus diputus", "medan runtuh"], ["Voltan tinggi", "puluhan ribu volt"], ["Percikan", "di celah palam"]] }],
    fakta: "Voltan percikan biasanya antara 20,000 hingga 40,000 volt, tetapi arusnya sangat kecil dan berlangsung kurang daripada 2 milisaat.",
    amaran: "Jangan sentuh gegelung atau wayar palam ketika enjin hidup. Voltan tinggi boleh menyebabkan renjatan.",
    petunjuk: [["#00B7CD", "Isyarat ECU"], ["#3BB273", "Isyarat sensor"], ["#DF301C", "Bekalan 12 V"]],
    komponen: [
      ["bateri", "Bateri 12 V", "Membekalkan tenaga elektrik kepada sistem penyalaan."],
      ["sensorEngkol", "Sensor aci engkol", "Membaca gigi roda reluktor untuk mengesan kedudukan dan kelajuan aci engkol."],
      ["ecu", "ECU (komputer enjin)", "Mengira masa percikan dan menghidupkan atau memutuskan arus gegelung."],
      ["gegelung", "Gegelung penyalaan", "Menaikkan 12 V kepada puluhan ribu volt. Satu gegelung untuk setiap palam."],
      ["palam", "Palam pencucuh", "Voltan tinggi melompat merentasi celahnya sebagai percikan."],
      ["omboh", "Omboh", "Kedudukannya menentukan bila percikan diperlukan."]
    ],
    langkah: [
      { t: "Sensor membaca aci engkol", d: "Setiap kali gigi roda reluktor melintasi sensor, satu denyut dihantar kepada ECU.", bahagian: ["sensorEngkol"] },
      { t: "ECU mengira masa", d: "ECU mengira bila setiap omboh hampir sampai ke atas pada hujung lejang mampatan.", bahagian: ["ecu", "omboh"] },
      { t: "Gegelung dicas", d: "ECU mengalirkan arus melalui lilitan primer. Medan magnet terbina di dalam gegelung.", bahagian: ["gegelung", "bateri"], lilitan: true, perlahan: true },
      { t: "Percikan sebelum TMA", d: "ECU memutuskan arus. Medan magnet runtuh, voltan tinggi terhasil, dan percikan melompat di celah palam sedikit sebelum TMA.", bahagian: ["palam", "gegelung"], lilitan: true, perlahan: true }
    ],
    uji: [
      ["Fungsi gegelung penyalaan ialah…", ["Menaikkan 12 V kepada voltan yang sangat tinggi", "Menyimpan petrol", "Menyejukkan palam pencucuh", "Mengecas bateri"], "Percikan memerlukan puluhan ribu volt untuk melompat merentasi celah palam."],
      ["Voltan tinggi dalam gegelung terhasil apabila…", ["Arus primer diputuskan dan medan magnet runtuh", "Bateri dicas penuh", "Omboh berada di bawah", "Kipas radiator berputar"], "Perubahan medan magnet yang mendadak mengaruh voltan tinggi dalam lilitan sekunder."],
      ["Apakah yang memberitahu ECU kedudukan aci engkol?", ["Sensor aci engkol", "Sensor oksigen", "Termostat", "Penapis udara"], "Sensor aci engkol membaca roda bergigi pada aci engkol."]
    ]
  },
  {
    id: "masa", bab: "penyalaan", tajuk: "Masa penyalaan",
    adegan: { jenis: "silinder", enjin: "petrol", masa: 15 },
    adegan2d: { jenis: "silinder", enjin: "petrol", lapis: "penyalaan" },
    cangkuk: "Campuran udara-petrol tidak meletup serta-merta. Ia terbakar dalam masa beberapa milisaat, jadi percikan mesti dimulakan sedikit lebih awal.",
    gambaran: [
      "Tolakan paling berkesan berlaku apabila tekanan gas paling tinggi sedikit selepas omboh melepasi TMA (takat mati atas), sekitar 10° hingga 15° selepas TMA. Untuk itu, percikan dimulakan sebelum TMA. Ini dipanggil pendahuluan penyalaan.",
      "Pada rpm tinggi, omboh bergerak lebih laju tetapi masa pembakaran hampir sama. ECU memajukan percikan lebih awal supaya pembakaran masih sempat mencapai puncaknya pada masa yang betul.",
      "Jika percikan terlalu lewat, gas masih terbakar ketika omboh sudah jauh turun. Tolakan menjadi lemah, kuasa berkurang dan ekzos menjadi lebih panas.",
      "Jika percikan terlalu awal, tekanan naik ketika omboh masih bergerak ke atas. Campuran boleh meletup tidak terkawal dan menghasilkan bunyi ketukan (knocking). Sensor ketukan pada blok enjin mengesan getaran ini dan ECU melewatkan percikan."
    ],
    rajah: [{ jenis: "jadual", selepas: 1, tajuk: "Kesan masa percikan", kepala: ["Masa percikan", "Apa berlaku", "Kesan"], baris: [["Terlalu lewat", "Pembakaran lambat mencapai puncak", "Kuasa berkurang, ekzos panas"], ["Tepat", "Puncak tekanan sedikit selepas TMA", "Kuasa dan kecekapan terbaik"], ["Terlalu awal", "Tekanan naik ketika omboh masih naik", "Ketukan, boleh merosakkan omboh"]] }],
    fakta: "Petrol RON 97 lebih tahan ketukan berbanding RON 95. Enjin yang direka untuk RON 95 tidak bertambah kuasa dengan ketara hanya kerana diisi RON 97.",
    petunjuk: [["#8FDDEA", "Udara dan petrol"], ["#FF9100", "Terbakar"], ["#DF301C", "Ketukan / ekzos"]],
    komponen: [
      ["palam", "Palam pencucuh", "Memercik pada sudut yang ditetapkan oleh ECU."],
      ["omboh", "Omboh", "Kedudukannya semasa percikan menentukan sama ada tolakan berkesan."],
      ["aciEngkol", "Aci engkol", "Sudutnya diukur dalam darjah sebelum atau selepas TMA."],
      ["aciSesondol", "Aci sesondol", "Membuka injap; tidak mengawal masa percikan dalam enjin moden."]
    ],
    langkah: [
      { t: "Masa yang tepat", d: "Percikan sekitar 15° sebelum TMA. Pembakaran mencapai tekanan puncak sedikit selepas TMA dan menolak omboh dengan kuat.", masa: 15, jarak: [300, 480], perlahan: true, bahagian: ["palam", "omboh"] },
      { t: "Terlalu lewat", d: "Percikan 10° selepas TMA. Omboh sudah mula turun sebelum gas sempat menolak. Kuasa berkurang.", masa: -10, jarak: [300, 480], perlahan: true, bahagian: ["palam", "omboh"] },
      { t: "Terlalu awal: ketukan", d: "Percikan 40° sebelum TMA. Tekanan naik ketika omboh masih naik, menyebabkan ketukan. Lihat enjin bergegar.", masa: 40, jarak: [300, 480], perlahan: true, bahagian: ["palam", "omboh"] },
      { t: "Pendahuluan pada rpm tinggi", d: "Pada rpm tinggi, ECU memajukan percikan, contohnya kepada 30° sebelum TMA, supaya pembakaran masih tepat pada masanya.", masa: 30, jarak: [300, 480], bahagian: ["palam", "aciEngkol"] }
    ],
    uji: [
      ["Kenapa percikan dimulakan sebelum TMA?", ["Campuran memerlukan sedikit masa untuk terbakar", "Supaya injap sempat terbuka", "Untuk menyejukkan omboh", "Supaya bateri dicas"], "Pembakaran mengambil masa, jadi percikan dimulakan awal supaya tekanan puncak berlaku sedikit selepas TMA."],
      ["Apakah kesan percikan terlalu awal?", ["Ketukan enjin", "Enjin lebih jimat tanpa kesan buruk", "Injap tidak terbuka", "Bateri lemah"], "Tekanan naik ketika omboh masih naik dan campuran meletup tidak terkawal."],
      ["Apakah yang dilakukan ECU apabila sensor ketukan mengesan ketukan?", ["Melewatkan percikan", "Memajukan percikan lagi", "Mematikan kipas", "Menambah tekanan tayar"], "Melewatkan percikan menurunkan tekanan puncak dan menghentikan ketukan."]
    ]
  },
  {
    id: "pengecasan", bab: "penyalaan", tajuk: "Bateri, pemula & alternator",
    adegan: { jenis: "pengecasan", mod: "cas" },
    cangkuk: "Bateri menghidupkan enjin, kemudian enjin mengecas semula bateri. Tiga komponen ini bekerja dalam satu bulatan.",
    gambaran: [
      "Apabila kunci dipulas atau butang START ditekan, motor pemula menarik arus yang sangat besar daripada bateri, biasanya lebih 100 ampere. Solenoid menolak gear pinion kecil supaya bertaut dengan gear gelang pada roda tenaga, lalu memutar enjin.",
      "Sebaik sahaja enjin hidup, pinion ditarik keluar. Jika tidak, enjin yang laju akan memutar motor pemula terlalu laju dan merosakkannya.",
      "Alternator dipacu oleh tali sawat aksesori dari takal aci engkol. Ia menjana arus ulang-alik (AC) yang ditukar kepada arus terus (DC) oleh diod, dan pengatur voltan mengekalkan voltan sistem sekitar 13.8 hingga 14.7 V.",
      "Ketika enjin hidup, alternator membekalkan tenaga kepada lampu, penghawa dingin dan peralatan lain, dan mengecas semula bateri. Bateri yang penuh dan berehat biasanya menunjukkan sekitar 12.6 V."
    ],
    rajah: [{ jenis: "jadual", selepas: 2, tajuk: "Bacaan voltan biasa", kepala: ["Keadaan", "Voltan", "Maksud"], baris: [["Enjin mati, bateri penuh", "≈ 12.6 V", "Bateri sihat"], ["Enjin mati, bateri lemah", "di bawah ≈ 12.2 V", "Perlu dicas atau diperiksa"], ["Enjin hidup", "≈ 13.8 – 14.7 V", "Alternator sedang mengecas"]], nota: "Nilai sebenar berbeza sedikit mengikut jenis bateri dan suhu." }],
    fakta: "Lampu bateri pada papan pemuka menyala jika alternator tidak mengecas, bukan semata-mata kerana bateri lemah.",
    amaran: "Bateri mengeluarkan gas hidrogen yang mudah terbakar. Tanggalkan terminal negatif (−) dahulu dan pasang semula terminal itu paling akhir, dan pakai cermin mata keselamatan.",
    petunjuk: [["#FF9100", "Arus ke motor pemula"], ["#3BB273", "Arus mengecas"], ["#FFC83D", "Arus ke beban"]],
    komponen: [
      ["bateri", "Bateri 12 V", "Menyimpan tenaga kimia dan membekalkan arus besar untuk menghidupkan enjin."],
      ["motorPemula", "Motor pemula", "Motor elektrik dengan pinion yang bertaut pada roda tenaga untuk memutar enjin."],
      ["rodaTenaga", "Roda tenaga & gear gelang", "Cakera berat pada hujung aci engkol. Gigi di tepinya bertaut dengan pinion pemula."],
      ["alternator", "Alternator", "Menjana elektrik ketika enjin hidup untuk mengecas bateri dan membekal beban."],
      ["taliSawat", "Tali sawat aksesori", "Memindahkan putaran dari takal aci engkol kepada alternator dan pam air."],
      ["lampu", "Beban elektrik", "Lampu, penghawa dingin, radio dan peralatan lain yang menggunakan elektrik."],
      ["enjin", "Enjin", "Diputar oleh pemula, kemudian hidup dan memutar alternator."]
    ],
    langkah: [
      { t: "Motor pemula memutar enjin", d: "Solenoid menolak pinion supaya bertaut dengan gear gelang. Arus besar dari bateri memutar motor pemula, dan enjin berputar perlahan.", mod: "hidupkan", bahagian: ["bateri", "motorPemula", "rodaTenaga"] },
      { t: "Enjin hidup, pinion dilepas", d: "Enjin mula berputar sendiri. Pinion ditarik keluar supaya motor pemula tidak berputar terlalu laju.", mod: "hidup", bahagian: ["motorPemula", "enjin"] },
      { t: "Alternator mengecas bateri", d: "Tali sawat memutar alternator. Arus yang dijana mengecas semula bateri.", mod: "cas", bahagian: ["alternator", "taliSawat", "bateri"] },
      { t: "Alternator membekal beban", d: "Apabila lampu dan peralatan lain dihidupkan, alternator membekalkan tenaganya terus sambil mengecas bateri.", mod: "beban", bahagian: ["alternator", "lampu"] }
    ],
    uji: [
      ["Apakah yang memutar enjin ketika dihidupkan?", ["Motor pemula melalui gear gelang roda tenaga", "Alternator", "Pam air", "Kipas radiator"], "Pinion motor pemula bertaut pada gigi roda tenaga dan memutar aci engkol."],
      ["Voltan sistem ketika enjin hidup dan mengecas biasanya sekitar…", ["13.8 – 14.7 V", "6 V", "24 – 28 V", "220 V"], "Voltan mesti lebih tinggi daripada voltan bateri supaya arus mengalir masuk ke bateri."],
      ["Terminal bateri manakah yang ditanggalkan dahulu?", ["Negatif (−)", "Positif (+)", "Kedua-duanya serentak", "Tidak penting"], "Menanggalkan negatif dahulu mengelakkan litar pintas jika spana tersentuh badan kereta."]
    ]
  }
]);
