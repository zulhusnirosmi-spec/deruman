/* Deruman — Bab 1: Enjin (kandungan pelajaran) */
window.PELAJARAN = (window.PELAJARAN || []).concat([
 {
  "id": "kitar4",
  "tajuk": "Kitar 4 lejang",
  "adegan": {
   "jenis": "silinder",
   "enjin": "petrol"
  },
  "cangkuk": "Hampir semua kereta petrol di Malaysia, daripada Axia hingga Honda City, bekerja dengan cara yang sama: membakar sedikit petrol dalam silinder tertutup, berulang-ulang, sangat laju.",
  "gambaran": [
   "Omboh bergerak turun naik di dalam silinder. Rod penyambung menghubungkannya ke aci engkol, yang menukar gerakan turun naik itu kepada putaran, sama seperti kaki anda memutar pedal basikal. Setiap kali omboh bergerak sekali ke atas atau ke bawah, itu dikira satu lejang.",
   "Satu kitar ada empat lejang: masuk, mampat, letup, keluar. Hanya lejang ketiga yang menolak omboh. Tiga lejang yang lain digerakkan oleh momentum aci engkol.",
   "Satu kitar mengambil dua pusingan aci engkol (720°). Aci sesondol berputar separuh kelajuan aci engkol, jadi setiap injap terbuka sekali sahaja dalam setiap kitar.",
   "Perhatikan injap dengan teliti: dalam enjin sebenar, injap masuk dibuka sedikit sebelum omboh sampai ke atas dan ditutup sedikit selepas omboh sampai ke bawah. Masa tambahan ini membolehkan lebih banyak udara masuk dan gas ekzos keluar sepenuhnya."
  ],
  "fakta": "Pada 3,000 rpm, setiap silinder melengkapkan 25 kitar dalam satu saat.",
  "petunjuk": [
   [
    "#8FDDEA",
    "Udara dan petrol"
   ],
   [
    "#FF9100",
    "Terbakar"
   ],
   [
    "#DF301C",
    "Gas ekzos"
   ]
  ],
  "komponen": [
   [
    "penapisUdara",
    "Penapis udara",
    "Menapis habuk dan pasir daripada udara sebelum masuk ke enjin."
   ],
   [
    "pendikit",
    "Badan pendikit",
    "Plat yang terbuka apabila pedal minyak ditekan. Ia mengawal jumlah udara yang masuk."
   ],
   [
    "penyuntik",
    "Penyuntik petrol",
    "Menyembur kabus petrol halus ke dalam udara yang sedang masuk."
   ],
   [
    "injapMasuk",
    "Injap masuk",
    "Terbuka untuk membenarkan udara dan petrol masuk ke silinder, kemudian menutup rapat."
   ],
   [
    "aciSesondol",
    "Aci sesondol",
    "Sesondol (cam) menolak injap supaya terbuka; spring menutupnya semula. Berputar separuh kelajuan aci engkol."
   ],
   [
    "palam",
    "Palam pencucuh",
    "Memercik sedikit sebelum omboh sampai ke atas dan menyalakan campuran."
   ],
   [
    "injapEkzos",
    "Injap ekzos",
    "Terbuka untuk membenarkan gas terbakar keluar dari silinder."
   ],
   [
    "omboh",
    "Omboh",
    "Bergerak turun naik di dalam silinder. Cincinnya mengedap celah dengan dinding silinder."
   ],
   [
    "rod",
    "Rod penyambung",
    "Menyambung omboh kepada aci engkol."
   ],
   [
    "aciEngkol",
    "Aci engkol",
    "Menukar gerakan turun naik omboh kepada putaran. Pemberat imbangnya mengurangkan getaran."
   ],
   [
    "taliSawat",
    "Tali sawat masa",
    "Menghubungkan gear aci engkol (12 gigi) dengan gear aci sesondol (24 gigi). Gear sesondol dua kali lebih besar, jadi ia berputar separuh kelajuan."
   ]
  ],
  "langkah": [
   {
    "t": "Sedutan: masuk",
    "d": "Injap masuk terbuka dan omboh bergerak turun. Udara disedut masuk, dan penyuntik menyembur petrol ke dalam udara itu.",
    "jarak": [
     0,
     180
    ],
    "bahagian": [
     "injapMasuk",
     "penyuntik",
     "omboh"
    ]
   },
   {
    "t": "Mampatan: mampat",
    "d": "Kedua-dua injap tertutup. Omboh naik dan memampatkan campuran udara-petrol ke dalam ruang kecil di bahagian atas.",
    "jarak": [
     180,
     340
    ],
    "bahagian": [
     "omboh"
    ]
   },
   {
    "t": "Kuasa: letup",
    "d": "Palam pencucuh memercik sedikit sebelum omboh sampai ke atas. Campuran terbakar, dan gas panas menolak omboh ke bawah dengan kuat. Inilah satu-satunya lejang yang menghasilkan kuasa.",
    "jarak": [
     340,
     540
    ],
    "bahagian": [
     "palam",
     "omboh",
     "aciEngkol"
    ]
   },
   {
    "t": "Ekzos: keluar",
    "d": "Injap ekzos terbuka dan omboh naik, menolak gas terbakar keluar ke paip ekzos. Kemudian kitar bermula semula.",
    "jarak": [
     540,
     720
    ],
    "bahagian": [
     "injapEkzos",
     "omboh"
    ]
   }
  ],
  "uji": [
   [
    "Lejang manakah yang menghasilkan kuasa?",
    [
     "Kuasa (letup)",
     "Sedutan (masuk)",
     "Mampatan (mampat)",
     "Ekzos (keluar)"
    ],
    "Hanya lejang kuasa ditolak oleh gas panas. Tiga lejang yang lain digerakkan oleh momentum aci engkol."
   ],
   [
    "Berapa pusingan aci engkol diperlukan untuk satu kitar 4 lejang?",
    [
     "Dua pusingan",
     "Satu pusingan",
     "Empat pusingan",
     "Setengah pusingan"
    ],
    "Setiap lejang ialah setengah pusingan, jadi empat lejang memerlukan dua pusingan (720°)."
   ],
   [
    "Semasa lejang mampatan, injap berada dalam keadaan…",
    [
     "Kedua-dua tertutup",
     "Kedua-dua terbuka",
     "Injap masuk sahaja terbuka",
     "Injap ekzos sahaja terbuka"
    ],
    "Kedua-dua injap mesti tertutup supaya campuran tidak terlepas semasa dimampat."
   ]
  ],
  "bab": "enjin",
  "adegan2d": {
   "jenis": "silinder",
   "enjin": "petrol"
  },
  "rajah": [
   {
    "jenis": "lejang4",
    "enjin": "petrol",
    "selepas": 1,
    "tajuk": "Empat lejang dalam satu kitar",
    "nota": "Omboh bergerak turun, naik, turun, naik. Hanya lejang ketiga yang menolak; tiga yang lain digerakkan oleh aci engkol."
   },
   { "jenis": "gear2", "selepas": 2, "nota": "Gear aci sesondol mempunyai dua kali ganda gigi gear aci engkol, jadi ia berputar sekali bagi setiap dua pusingan aci engkol." },
   { "jenis": "carta", "selepas": 3, "nota": "Halakan tetikus pada carta (atau tekan kekunci anak panah) untuk membaca keadaan pada setiap sudut engkol." },
   {
    "jenis": "jadual",
    "selepas": 3,
    "tajuk": "Jadual lejang dan injap",
    "kepala": [
     "Lejang",
     "Sudut engkol",
     "Omboh",
     "Injap masuk",
     "Injap ekzos"
    ],
    "baris": [
     [
      "Sedutan",
      "0° – 180°",
      "turun",
      "buka",
      "tutup"
     ],
     [
      "Mampatan",
      "180° – 360°",
      "naik",
      "tutup",
      "tutup"
     ],
     [
      "Kuasa",
      "360° – 540°",
      "turun",
      "tutup",
      "tutup"
     ],
     [
      "Ekzos",
      "540° – 720°",
      "naik",
      "tutup",
      "buka"
     ]
    ],
    "nota": "Jadual ini dipermudah. Dalam enjin sebenar, injap dibuka sedikit awal dan ditutup sedikit lewat."
   }
  ]
 },
 {
  "id": "diesel",
  "tajuk": "Enjin diesel",
  "adegan": {
   "jenis": "silinder",
   "enjin": "diesel"
  },
  "cangkuk": "Enjin diesel tidak mempunyai palam pencucuh. Ia memampatkan udara sehingga cukup panas untuk menyalakan diesel dengan sendirinya.",
  "gambaran": [
   "Pikap seperti Toyota Hilux dan Isuzu D-Max memakai enjin diesel. Enjin ini menyedut udara sahaja, kemudian memampatkannya jauh lebih kuat daripada enjin petrol: nisbah mampatan sekitar 15 : 1 hingga 18 : 1, berbanding sekitar 10 : 1 hingga 13 : 1 bagi enjin petrol. Udara yang dimampat sekuat itu menjadi sangat panas.",
   "Pada hujung lejang mampatan, penyuntik menyembur diesel bertekanan sangat tinggi ke dalam udara panas itu, dan diesel terbakar serta-merta. Inilah yang dipanggil penyalaan mampatan.",
   "Enjin diesel moden menggunakan sistem rel bersama (common rail): satu pam menaikkan tekanan diesel melebihi 1,500 bar dan menyimpannya di dalam rel untuk semua penyuntik."
  ],
  "fakta": "Toyota Hilux 2.8 menghasilkan tork maksimum 500 Nm seawal 1,600 rpm. Tork tinggi pada rpm rendah memudahkan kenderaan menarik beban berat.",
  "petunjuk": [
   [
    "#CDEFF5",
    "Udara sahaja"
   ],
   [
    "#FF9100",
    "Terbakar"
   ],
   [
    "#DF301C",
    "Gas ekzos"
   ]
  ],
  "komponen": [
   [
    "penapisUdara",
    "Penapis udara",
    "Menapis habuk daripada udara. Enjin diesel tidak memerlukan pendikit untuk mengawal udara."
   ],
   [
    "injapMasuk",
    "Injap masuk",
    "Membenarkan udara sahaja masuk ke silinder."
   ],
   [
    "rel",
    "Rel bersama (common rail)",
    "Paip tebal yang menyimpan diesel bertekanan tinggi untuk semua penyuntik."
   ],
   [
    "penyuntik",
    "Penyuntik diesel",
    "Menyembur diesel terus ke dalam silinder pada hujung lejang mampatan."
   ],
   [
    "palamPijar",
    "Palam pijar",
    "Memanaskan ruang pembakaran ketika enjin masih sejuk, supaya enjin mudah dihidupkan."
   ],
   [
    "injapEkzos",
    "Injap ekzos",
    "Membenarkan gas terbakar keluar dari silinder."
   ],
   [
    "omboh",
    "Omboh",
    "Bahagian atasnya berbentuk mangkuk, tempat diesel disembur dan terbakar."
   ],
   [
    "aciEngkol",
    "Aci engkol",
    "Menerima tolakan kuat daripada omboh dan menukarnya kepada putaran."
   ]
  ],
  "langkah": [
   {
    "t": "Sedutan: udara sahaja",
    "d": "Injap masuk terbuka dan omboh turun, menyedut udara. Tiada bahan api dicampur pada peringkat ini.",
    "jarak": [
     0,
     180
    ],
    "bahagian": [
     "injapMasuk",
     "omboh"
    ]
   },
   {
    "t": "Mampatan: udara menjadi panas",
    "d": "Omboh naik dan memampatkan udara dengan sangat kuat sehingga suhunya melebihi takat nyala sendiri diesel.",
    "jarak": [
     180,
     340
    ],
    "bahagian": [
     "omboh"
    ]
   },
   {
    "t": "Suntikan dan kuasa",
    "d": "Penyuntik menyembur diesel ke dalam udara panas. Diesel terbakar dengan sendirinya dan menolak omboh ke bawah.",
    "jarak": [
     340,
     540
    ],
    "bahagian": [
     "penyuntik",
     "rel",
     "omboh"
    ]
   },
   {
    "t": "Ekzos: keluar",
    "d": "Injap ekzos terbuka dan omboh naik, menolak gas terbakar keluar.",
    "jarak": [
     540,
     720
    ],
    "bahagian": [
     "injapEkzos"
    ]
   }
  ],
  "uji": [
   [
    "Apakah yang menyalakan diesel di dalam silinder?",
    [
     "Udara panas hasil mampatan",
     "Palam pencucuh",
     "Percikan daripada gegelung",
     "Palam pijar pada setiap lejang"
    ],
    "Udara yang dimampat sangat kuat menjadi cukup panas untuk menyalakan diesel. Ini dipanggil penyalaan mampatan."
   ],
   [
    "Bilakah palam pijar digunakan?",
    [
     "Ketika enjin sejuk dihidupkan",
     "Pada setiap lejang kuasa",
     "Ketika kenderaan memecut",
     "Semasa lejang ekzos"
    ],
    "Palam pijar memanaskan ruang pembakaran supaya enjin sejuk mudah dihidupkan."
   ],
   [
    "Berbanding enjin petrol, nisbah mampatan enjin diesel…",
    [
     "Lebih tinggi",
     "Lebih rendah",
     "Sama sahaja",
     "Tiada mampatan"
    ],
    "Enjin diesel memerlukan mampatan tinggi (sekitar 15 : 1 hingga 18 : 1) supaya udara cukup panas."
   ]
  ],
  "bab": "enjin",
  "adegan2d": {
   "jenis": "silinder",
   "enjin": "diesel"
  },
  "rajah": [
   {
    "jenis": "lejang4",
    "enjin": "diesel",
    "selepas": 0,
    "tajuk": "Empat lejang enjin diesel",
    "nota": "Lejang yang sama, tetapi udara sahaja disedut dan diesel disuntik pada hujung mampatan."
   },
   {
    "jenis": "jadual",
    "selepas": 2,
    "tajuk": "Petrol lawan diesel",
    "kepala": [
     "Perkara",
     "Petrol",
     "Diesel"
    ],
    "baris": [
     [
      "Cara menyala",
      "Percikan palam pencucuh",
      "Udara panas akibat mampatan"
     ],
     [
      "Yang disedut",
      "Udara + petrol",
      "Udara sahaja"
     ],
     [
      "Nisbah mampatan",
      "≈ 10 – 13 : 1",
      "≈ 15 – 18 : 1"
     ],
     [
      "Kawalan kuasa",
      "Pendikit mengawal udara",
      "Jumlah diesel yang disuntik"
     ],
     [
      "Contoh di Malaysia",
      "Perodua Myvi, Honda City",
      "Toyota Hilux, Isuzu D-Max"
     ]
    ]
   }
  ]
 },
 {
  "id": "silinder",
  "tajuk": "3 silinder lawan 4 silinder",
  "adegan": {
   "jenis": "baris",
   "n": 4
  },
  "cangkuk": "Perodua Axia dan Ativa memakai enjin 3 silinder. Myvi, Bezza dan Saga memakai enjin 4 silinder. Apakah bezanya?",
  "gambaran": [
   "Setiap silinder melalui kitar 4 lejang yang sama, tetapi tidak serentak. Letupan disusun secara bergilir supaya aci engkol ditolak dengan sekata.",
   "Enjin 4 silinder: letupan berlaku setiap 180° putaran aci engkol, dengan susunan penyalaan 1-3-4-2. Sentiasa ada satu silinder dalam lejang kuasa, jadi enjin berputar dengan lancar.",
   "Enjin 3 silinder: letupan berlaku setiap 240°, dengan susunan 1-2-3. Enjin ini lebih kecil, ringan dan jimat, tetapi sedikit lebih bergetar. Sebab itu bunyinya berbeza."
  ],
  "fakta": "Perodua Axia: 1.0L, 3 silinder, 998 cc. Perodua Myvi: 1.5L, 4 silinder, 1,496 cc.",
  "petunjuk": [
   [
    "#8FDDEA",
    "Udara dan petrol"
   ],
   [
    "#FF9100",
    "Lejang kuasa"
   ],
   [
    "#DF301C",
    "Gas ekzos"
   ]
  ],
  "komponen": [
   [
    "omboh",
    "Omboh",
    "Setiap silinder mempunyai ombohnya sendiri. Semuanya disambung kepada satu aci engkol."
   ],
   [
    "palam",
    "Palam pencucuh",
    "Menyala mengikut susunan penyalaan, satu silinder pada satu masa."
   ],
   [
    "aciEngkol",
    "Aci engkol",
    "Pin engkolnya disusun pada sudut berbeza supaya letupan berlaku bergilir."
   ],
   [
    "susunan",
    "Susunan penyalaan",
    "Turutan silinder yang menyala: 1-3-4-2 bagi 4 silinder, 1-2-3 bagi 3 silinder."
   ]
  ],
  "langkah": [
   {
    "t": "Enjin 4 silinder",
    "d": "Letupan berlaku setiap 180°. Perhatikan omboh 1 dan 4 bergerak bersama, begitu juga omboh 2 dan 3.",
    "n": 4,
    "bahagian": [
     "omboh"
    ]
   },
   {
    "t": "Ikut susunan 1-3-4-2",
    "d": "Lihat palam pencucuh menyala bergilir: silinder 1, kemudian 3, kemudian 4, kemudian 2.",
    "n": 4,
    "perlahan": true,
    "bahagian": [
     "palam",
     "susunan"
    ]
   },
   {
    "t": "Enjin 3 silinder",
    "d": "Letupan berlaku setiap 240°, mengikut susunan 1-2-3. Jarak antara letupan lebih panjang.",
    "n": 3,
    "bahagian": [
     "omboh",
     "susunan"
    ]
   },
   {
    "t": "Kenapa 3 silinder?",
    "d": "Kurang silinder bermakna kurang geseran dan berat, jadi lebih jimat petrol. Kelemahannya, enjin sedikit lebih bergetar.",
    "n": 3,
    "bahagian": [
     "aciEngkol"
    ]
   }
  ],
  "uji": [
   [
    "Susunan penyalaan biasa bagi enjin 4 silinder sebaris ialah…",
    [
     "1-3-4-2",
     "1-2-3-4",
     "4-3-2-1",
     "1-4-2-3"
    ],
    "Susunan 1-3-4-2 mengagihkan letupan dengan sekata di sepanjang aci engkol."
   ],
   [
    "Dalam enjin 3 silinder, letupan berlaku setiap…",
    [
     "240°",
     "180°",
     "120°",
     "360°"
    ],
    "Satu kitar ialah 720°. Dibahagi 3 silinder, setiap letupan berjarak 240°."
   ],
   [
    "Kenderaan manakah memakai enjin 3 silinder?",
    [
     "Perodua Axia",
     "Perodua Myvi 1.5",
     "Proton Saga",
     "Honda City"
    ],
    "Axia memakai enjin 1KR-VE 1.0L, 3 silinder."
   ]
  ],
  "bab": "enjin",
  "adegan2d": {
   "jenis": "baris",
   "n": 4
  }
 },
 {
  "id": "turbo",
  "tajuk": "Pengecas turbo",
  "adegan": {
   "jenis": "turbo"
  },
  "cangkuk": "Pengecas turbo menggunakan gas ekzos, yang biasanya dibuang begitu sahaja, untuk memaksa lebih banyak udara masuk ke dalam enjin.",
  "gambaran": [
   "Gas ekzos yang panas dan laju memutar roda turbin. Turbin disambung dengan satu aci kepada roda pemampat di bahagian udara masuk, jadi kedua-duanya berputar bersama, boleh melebihi 100,000 rpm.",
   "Pemampat memaksa udara masuk dengan tekanan lebih tinggi. Udara yang dimampat menjadi panas, jadi penyejuk antara (intercooler) menyejukkannya semula supaya udara lebih padat.",
   "Lebih banyak udara bermakna lebih banyak bahan api boleh dibakar. Hasilnya, enjin kecil boleh menghasilkan kuasa seperti enjin yang lebih besar."
  ],
  "fakta": "Perodua Ativa 1.0L turbo menghasilkan 98 PS, hampir sama dengan Perodua Myvi 1.5L tanpa turbo (103 PS).",
  "petunjuk": [
   [
    "#DF301C",
    "Gas ekzos"
   ],
   [
    "#00B7CD",
    "Udara segar"
   ],
   [
    "#FF9100",
    "Udara termampat (panas)"
   ]
  ],
  "komponen": [
   [
    "enjin",
    "Enjin",
    "Menghasilkan gas ekzos yang memutar turbin, dan menerima udara termampat daripada pemampat."
   ],
   [
    "turbin",
    "Roda turbin",
    "Diputar oleh gas ekzos yang keluar dari enjin."
   ],
   [
    "aciTurbo",
    "Aci turbo",
    "Menyambung turbin dengan pemampat supaya kedua-duanya berputar bersama."
   ],
   [
    "pemampat",
    "Roda pemampat",
    "Menyedut udara segar dan memampatkannya ke arah enjin."
   ],
   [
    "penyejukAntara",
    "Penyejuk antara (intercooler)",
    "Menyejukkan udara termampat supaya lebih padat sebelum masuk ke enjin."
   ],
   [
    "wastegate",
    "Injap wastegate",
    "Membuka laluan pintas untuk gas ekzos apabila tekanan sudah cukup, supaya turbo tidak berputar terlalu laju."
   ],
   [
    "penapisUdara",
    "Penapis udara",
    "Menapis udara segar sebelum masuk ke pemampat."
   ]
  ],
  "langkah": [
   {
    "t": "Gas ekzos keluar dari enjin",
    "d": "Selepas lejang kuasa, gas panas ditolak keluar ke manifold ekzos dan dihalakan ke turbo.",
    "bahagian": [
     "enjin"
    ],
    "aliran": "ekzos"
   },
   {
    "t": "Turbin berputar",
    "d": "Gas ekzos memutar roda turbin dengan sangat laju sebelum keluar ke paip ekzos.",
    "bahagian": [
     "turbin",
     "aciTurbo",
     "wastegate"
    ],
    "aliran": "ekzos"
   },
   {
    "t": "Pemampat memampatkan udara",
    "d": "Aci turbo memutar roda pemampat, yang menyedut udara segar melalui penapis dan memampatkannya.",
    "bahagian": [
     "pemampat",
     "penapisUdara"
    ],
    "aliran": "udara"
   },
   {
    "t": "Udara disejukkan dan masuk ke enjin",
    "d": "Penyejuk antara menyejukkan udara termampat. Udara yang lebih padat masuk ke enjin, jadi lebih banyak bahan api boleh dibakar.",
    "bahagian": [
     "penyejukAntara",
     "enjin"
    ],
    "aliran": "sejuk"
   },
   {
    "t": "Wastegate mengawal tekanan",
    "d": "Apabila tekanan udara sudah mencukupi, injap wastegate terbuka. Sebahagian gas ekzos memintas turbin supaya turbo tidak berputar terlalu laju.",
    "bahagian": [
     "wastegate",
     "turbin"
    ],
    "aliran": "wastegate"
   }
  ],
  "uji": [
   [
    "Apakah yang memutar roda turbin?",
    [
     "Gas ekzos",
     "Tali sawat enjin",
     "Motor elektrik",
     "Udara daripada penapis"
    ],
    "Turbin diputar oleh tenaga gas ekzos yang biasanya dibuang."
   ],
   [
    "Fungsi penyejuk antara (intercooler) ialah…",
    [
     "Menyejukkan udara termampat supaya lebih padat",
     "Menyejukkan minyak enjin",
     "Menyejukkan gas ekzos",
     "Menyejukkan bateri"
    ],
    "Udara sejuk lebih padat, jadi lebih banyak oksigen masuk ke enjin."
   ],
   [
    "Kenapa enjin turbo yang kecil boleh berkuasa tinggi?",
    [
     "Lebih banyak udara masuk, jadi lebih banyak bahan api dibakar",
     "Ombohnya lebih besar",
     "Ia membakar petrol tanpa udara",
     "Paip ekzosnya lebih panjang"
    ],
    "Kuasa bergantung pada jumlah udara dan bahan api yang dibakar. Turbo menambah udara."
   ]
  ],
  "bab": "udara",
  "adegan2d": {
   "jenis": "turbo"
  }
 },
 {
  "id": "elektrik",
  "tajuk": "Hibrid dan elektrik",
  "adegan": {
   "jenis": "hibrid",
   "mod": "ev"
  },
  "cangkuk": "Semakin banyak kereta di jalan raya Malaysia memakai motor elektrik, sama ada bersama enjin (hibrid) atau tanpa enjin langsung (elektrik).",
  "gambaran": [
   "Kenderaan elektrik bateri (BEV), seperti Proton e.MAS 7 dan BYD Atto 3, tidak mempunyai enjin. Bateri membekalkan arus terus kepada penyongsang, yang menukarnya kepada arus ulang-alik untuk memutar motor.",
   "Kenderaan hibrid (HEV), seperti Honda City e:HEV, mempunyai enjin petrol dan motor elektrik. Bateri kecilnya dicas oleh enjin dan oleh brek; ia tidak dicas di soket.",
   "Hibrid plag masuk (PHEV), seperti Proton e.MAS 7 PHEV, mempunyai bateri lebih besar yang boleh dicas di soket, dengan enjin sebagai sandaran.",
   "Semua jenis ini menggunakan brek regeneratif: semasa kenderaan diperlahankan, motor bertindak sebagai penjana dan mengecas semula bateri."
  ],
  "amaran": "Kabel berwarna oren membawa voltan tinggi. Jangan sentuh atau buka tanpa latihan khas.",
  "petunjuk": [
   [
    "#00B7CD",
    "Tenaga elektrik"
   ],
   [
    "#FF9100",
    "Tenaga mekanikal (putaran)"
   ]
  ],
  "komponen": [
   [
    "bateri",
    "Bateri voltan tinggi",
    "Menyimpan tenaga elektrik dalam ratusan sel litium."
   ],
   [
    "penyongsang",
    "Penyongsang (inverter)",
    "Menukar arus terus (DC) daripada bateri kepada arus ulang-alik (AC) untuk motor, dan sebaliknya semasa mengecas."
   ],
   [
    "motor",
    "Motor elektrik",
    "Memutar roda. Semasa brek regeneratif, ia bertindak sebagai penjana."
   ],
   [
    "enjin",
    "Enjin petrol",
    "Hanya ada pada hibrid (HEV dan PHEV). Membantu memacu roda atau menjana elektrik."
   ],
   [
    "gear",
    "Gear reduksi",
    "Mengurangkan kelajuan putaran motor dan menambah tork ke roda."
   ],
   [
    "roda",
    "Roda",
    "Menerima putaran daripada motor, enjin atau kedua-duanya."
   ],
   [
    "soket",
    "Soket pengecasan",
    "Hanya ada pada PHEV dan BEV. Membekalkan tenaga daripada grid ke bateri."
   ]
  ],
  "langkah": [
   {
    "t": "Mod elektrik sahaja",
    "d": "Bateri membekalkan tenaga melalui penyongsang kepada motor, yang memutar roda. Enjin (jika ada) tidak hidup. Ini cara BEV bergerak sepanjang masa.",
    "mod": "ev",
    "bahagian": [
     "bateri",
     "penyongsang",
     "motor"
    ]
   },
   {
    "t": "Hibrid: enjin dan motor",
    "d": "Ketika memecut, hibrid menggunakan enjin dan motor bersama untuk kuasa lebih.",
    "mod": "hibrid",
    "bahagian": [
     "enjin",
     "motor",
     "gear"
    ]
   },
   {
    "t": "Brek regeneratif",
    "d": "Ketika kenderaan diperlahankan, roda memutar motor. Motor menjadi penjana dan tenaga mengalir kembali ke bateri.",
    "mod": "regen",
    "bahagian": [
     "roda",
     "motor",
     "bateri"
    ]
   },
   {
    "t": "Mengecas di soket",
    "d": "Hanya PHEV dan BEV boleh dicas di soket. Tenaga daripada grid mengecas bateri ketika kenderaan berhenti.",
    "mod": "cas",
    "bahagian": [
     "soket",
     "bateri"
    ]
   }
  ],
  "uji": [
   [
    "Bateri hibrid biasa (HEV) dicas oleh…",
    [
     "Enjin dan brek regeneratif",
     "Soket di rumah sahaja",
     "Panel solar",
     "Stesen pengecasan sahaja"
    ],
    "HEV tidak mempunyai soket; baterinya dicas oleh enjin dan brek regeneratif."
   ],
   [
    "Fungsi penyongsang (inverter) ialah…",
    [
     "Menukar arus terus bateri kepada arus ulang-alik untuk motor",
     "Menyimpan tenaga elektrik",
     "Menyejukkan motor",
     "Menukar gear secara automatik"
    ],
    "Motor kenderaan elektrik menggunakan arus ulang-alik, manakala bateri menyimpan arus terus."
   ],
   [
    "Semasa brek regeneratif, motor elektrik…",
    [
     "Bertindak sebagai penjana dan mengecas bateri",
     "Berhenti sepenuhnya",
     "Memutar roda lebih laju",
     "Menghidupkan enjin"
    ],
    "Roda memutar motor, jadi motor menjana elektrik yang dihantar ke bateri."
   ]
  ],
  "bab": "enjin",
  "adegan2d": {
   "jenis": "ev"
  }
 },
 {
  "id": "penyejukan",
  "tajuk": "Sistem penyejukan",
  "adegan": {
   "jenis": "silinder",
   "enjin": "petrol",
   "lapis": "penyejukan"
  },
  "cangkuk": "Kurang daripada separuh tenaga petrol menjadi gerakan; selebihnya menjadi haba. Sistem penyejukan membuang haba itu supaya enjin tidak rosak.",
  "gambaran": [
   "Cecair penyejuk, iaitu campuran air dan antibeku, mengalir di dalam jaket di sekeliling silinder dan kepala silinder untuk menyerap haba pembakaran.",
   "Pam air, yang dipacu oleh tali sawat enjin, mengedarkan cecair itu. Termostat tertutup ketika enjin sejuk supaya enjin cepat panas, dan terbuka pada sekitar 80–90 °C untuk menghantar cecair ke radiator.",
   "Di radiator, udara yang melalui sirip, dibantu oleh kipas, menyejukkan cecair sebelum ia kembali ke enjin."
  ],
  "amaran": "Jangan buka penutup radiator ketika enjin panas. Cecair bertekanan boleh menyembur keluar dan melecurkan kulit.",
  "petunjuk": [
   [
    "#DF301C",
    "Cecair panas"
   ],
   [
    "#00B7CD",
    "Cecair sejuk"
   ]
  ],
  "komponen": [
   [
    "jaket",
    "Jaket penyejuk",
    "Saluran di sekeliling silinder tempat cecair menyerap haba."
   ],
   [
    "pamAir",
    "Pam air",
    "Mengedarkan cecair penyejuk ke seluruh enjin dan radiator."
   ],
   [
    "termostat",
    "Termostat",
    "Injap yang terbuka apabila enjin mencapai suhu kerja."
   ],
   [
    "hos",
    "Hos radiator",
    "Hos atas membawa cecair panas ke radiator; hos bawah membawa cecair sejuk kembali."
   ],
   [
    "radiator",
    "Radiator",
    "Tiub dan sirip nipis yang membuang haba ke udara."
   ],
   [
    "kipas",
    "Kipas radiator",
    "Menarik udara melalui radiator, terutamanya ketika kenderaan bergerak perlahan."
   ]
  ],
  "langkah": [
   {
    "t": "Jaket menyerap haba",
    "d": "Cecair dalam jaket di sekeliling silinder menyerap haba daripada pembakaran.",
    "jarak": [
     0,
     720
    ],
    "bahagian": [
     "jaket"
    ],
    "panas": false
   },
   {
    "t": "Pam mengedarkan cecair",
    "d": "Pam air menolak cecair penyejuk mengelilingi enjin. Ketika enjin masih sejuk, termostat tertutup dan cecair hanya beredar di dalam enjin supaya enjin cepat panas.",
    "jarak": [
     0,
     720
    ],
    "bahagian": [
     "pamAir"
    ],
    "panas": false
   },
   {
    "t": "Termostat terbuka",
    "d": "Apabila suhu mencapai sekitar 80–90 °C, termostat terbuka dan cecair panas mengalir ke radiator melalui hos atas.",
    "jarak": [
     0,
     720
    ],
    "bahagian": [
     "termostat",
     "hos"
    ]
   },
   {
    "t": "Radiator menyejukkan",
    "d": "Udara dan kipas menyejukkan cecair di radiator. Cecair sejuk kembali ke pam melalui hos bawah.",
    "jarak": [
     0,
     720
    ],
    "bahagian": [
     "radiator",
     "kipas"
    ]
   }
  ],
  "uji": [
   [
    "Bilakah termostat terbuka?",
    [
     "Apabila enjin mencapai suhu kerja",
     "Ketika enjin masih sejuk",
     "Setiap kali brek ditekan",
     "Apabila tangki penuh"
    ],
    "Termostat tertutup ketika sejuk supaya enjin cepat panas, kemudian terbuka sekitar 80–90 °C."
   ],
   [
    "Kenapa penutup radiator tidak boleh dibuka ketika enjin panas?",
    [
     "Cecair panas bertekanan boleh menyembur keluar",
     "Radiator akan beku",
     "Enjin akan mati",
     "Minyak enjin akan tumpah"
    ],
    "Sistem penyejukan bertekanan; cecair panas boleh menyembur dan melecurkan kulit."
   ],
   [
    "Apakah yang mengedarkan cecair penyejuk?",
    [
     "Pam air",
     "Pam minyak",
     "Kipas radiator",
     "Penyuntik"
    ],
    "Pam air dipacu oleh tali sawat enjin."
   ]
  ],
  "bab": "enjin",
  "adegan2d": {
   "jenis": "silinder",
   "enjin": "petrol",
   "lapis": "penyejukan"
  }
 },
 {
  "id": "pelinciran",
  "tajuk": "Sistem pelinciran",
  "adegan": {
   "jenis": "silinder",
   "enjin": "petrol",
   "lapis": "pelinciran"
  },
  "cangkuk": "Tanpa minyak enjin, logam bergesel dengan logam, dan enjin boleh rosak dalam beberapa minit sahaja.",
  "gambaran": [
   "Minyak enjin disimpan di dalam sump di bawah enjin. Pam minyak, yang dipacu oleh aci engkol, menyedut minyak melalui penapis jaring dan menolaknya melalui penapis minyak.",
   "Minyak bertekanan mengalir di dalam galeri minyak ke bering aci engkol, rod penyambung dan aci sesondol. Ia membentuk lapisan nipis antara permukaan logam, dan turut membantu menyejukkan serta membersihkan enjin.",
   "Minyak kemudian menitis kembali ke sump, dan kitaran ini berulang selagi enjin hidup."
  ],
  "fakta": "Gred SAE 5W-30: nombor sebelum W (winter) menunjukkan kelikatan ketika sejuk, dan nombor selepasnya menunjukkan kelikatan pada suhu kerja.",
  "petunjuk": [
   [
    "#E0A43A",
    "Minyak enjin"
   ]
  ],
  "komponen": [
   [
    "sump",
    "Sump minyak",
    "Takungan minyak di bawah enjin."
   ],
   [
    "pickup",
    "Penapis jaring",
    "Jaring di hujung paip sedutan yang menghalang serpihan besar masuk ke pam."
   ],
   [
    "pamMinyak",
    "Pam minyak",
    "Dipacu aci engkol. Menyedut minyak dan menolaknya dengan tekanan."
   ],
   [
    "penapisMinyak",
    "Penapis minyak",
    "Memerangkap serpihan logam dan karbon halus. Diganti bersama minyak enjin."
   ],
   [
    "galeri",
    "Galeri minyak",
    "Saluran di dalam blok yang membawa minyak ke bering dan aci sesondol."
   ],
   [
    "aciEngkol",
    "Bering aci engkol",
    "Menerima minyak bertekanan supaya aci engkol berputar tanpa bergesel."
   ],
   [
    "aciSesondol",
    "Aci sesondol",
    "Turut dilincirkan oleh minyak dari galeri."
   ]
  ],
  "langkah": [
   {
    "t": "Minyak disedut dari sump",
    "d": "Pam minyak menyedut minyak dari sump melalui penapis jaring.",
    "jarak": [
     0,
     720
    ],
    "bahagian": [
     "sump",
     "pickup",
     "pamMinyak"
    ]
   },
   {
    "t": "Minyak ditapis",
    "d": "Minyak ditolak melalui penapis minyak untuk membuang serpihan halus.",
    "jarak": [
     0,
     720
    ],
    "bahagian": [
     "penapisMinyak"
    ]
   },
   {
    "t": "Galeri ke bering",
    "d": "Minyak bertekanan mengalir dalam galeri ke bering aci engkol dan naik ke aci sesondol.",
    "jarak": [
     0,
     720
    ],
    "bahagian": [
     "galeri",
     "aciEngkol",
     "aciSesondol"
    ]
   },
   {
    "t": "Kembali ke sump",
    "d": "Minyak menitis kembali ke sump dan diedarkan semula.",
    "jarak": [
     0,
     720
    ],
    "bahagian": [
     "sump"
    ]
   }
  ],
  "uji": [
   [
    "Di manakah minyak enjin disimpan?",
    [
     "Di dalam sump",
     "Di dalam radiator",
     "Di dalam tangki bahan api",
     "Di dalam kepala silinder"
    ],
    "Sump ialah takungan minyak di bawah enjin."
   ],
   [
    "Selain melincirkan, minyak enjin juga…",
    [
     "Membantu menyejukkan dan membersihkan enjin",
     "Menyalakan campuran",
     "Menambah tekanan tayar",
     "Mengecas bateri"
    ],
    "Minyak membawa haba dan kotoran keluar dari bahagian yang bergerak."
   ],
   [
    "Dalam gred 5W-30, \"5W\" merujuk kepada…",
    [
     "Kelikatan ketika sejuk",
     "Kelikatan pada suhu kerja",
     "Berat minyak",
     "Jumlah liter minyak"
    ],
    "W bermaksud winter: bacaan kelikatan pada suhu rendah."
   ]
  ],
  "bab": "enjin",
  "adegan2d": {
   "jenis": "silinder",
   "enjin": "petrol",
   "lapis": "pelinciran"
  }
 }
]);
