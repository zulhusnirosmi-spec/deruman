/* Deruman — Bab 4: Transmisi · Bab 5: Pacuan */
window.PELAJARAN = (window.PELAJARAN || []).concat([
  /* ===================== BAB 4: TRANSMISI ===================== */
  {
    id: "klac", bab: "transmisi", tajuk: "Klac",
    adegan: { jenis: "klac", klac: 0 },
    cangkuk: "Enjin tidak boleh berhenti setiap kali kereta berhenti di lampu isyarat. Klac membolehkan enjin terus berputar sementara roda berhenti.",
    gambaran: [
      "Roda tenaga diikat pada hujung aci engkol, jadi ia sentiasa berputar bersama enjin. Plat tekanan dan penutupnya diikat pada roda tenaga dan turut berputar bersamanya.",
      "Cakera klac terletak di antara roda tenaga dan plat tekanan. Pusatnya bergerigi (splin) dan bergerak bersama aci input kotak gear. Kedua-dua mukanya dilapik bahan geseran.",
      "Apabila pedal dilepaskan, spring diafragma menekan plat tekanan supaya cakera terapit kuat. Geseran membuat cakera, roda tenaga dan aci input berputar bersama: klac bertaut.",
      "Apabila pedal ditekan, garpu menolak galas pelepas ke arah jari spring diafragma. Spring melentur dan menarik plat tekanan ke belakang. Cakera bebas, jadi aci input boleh berhenti walaupun enjin masih hidup."
    ],
    rajah: [{ jenis: "jadual", selepas: 3, tajuk: "Kedudukan pedal klac", kepala: ["Pedal", "Cakera", "Hasil"], baris: [["Dilepaskan", "Terapit kuat", "Kuasa enjin sampai ke kotak gear"], ["Separuh", "Terapit sedikit, menggelincir", "Kereta mula bergerak perlahan"], ["Ditekan penuh", "Bebas", "Boleh menukar gear atau berhenti"]] }],
    fakta: "Menahan kaki pada pedal klac ketika memandu (riding the clutch) membuat cakera menggelincir sedikit sepanjang masa dan cepat haus.",
    amaran: "Cakera klac lama mungkin mengandungi habuk berbahaya. Jangan tiup habuk dalam rumah klac dengan udara mampat; gunakan pembersih khas dan pakai pelitup muka.",
    petunjuk: [["#C9A27A", "Lapik geseran"], ["#FF9100", "Haba akibat gelinciran"]],
    komponen: [
      ["enjin", "Enjin", "Memutar aci engkol dan roda tenaga."],
      ["rodaTenaga", "Roda tenaga", "Cakera berat pada aci engkol. Satu muka geseran untuk cakera klac."],
      ["cakeraKlac", "Cakera klac", "Cakera berlapik geseran yang disambung kepada aci input kotak gear."],
      ["platTekanan", "Plat tekanan", "Menekan cakera klac ke roda tenaga."],
      ["penutupKlac", "Penutup klac", "Diikat pada roda tenaga dan memegang plat tekanan serta spring."],
      ["springDiafragma", "Spring diafragma", "Spring berbentuk piring yang memberi daya apitan. Jarinya ditolak oleh galas pelepas."],
      ["galasPelepas", "Galas pelepas", "Menolak jari spring diafragma apabila pedal ditekan."],
      ["garpu", "Garpu klac", "Tuil yang menggerakkan galas pelepas."],
      ["aciInput", "Aci input", "Aci kotak gear yang diputar oleh cakera klac."],
      ["pedal", "Pedal klac", "Ditekan oleh kaki kiri pemandu; tekanan hidraulik menggerakkan garpu."]
    ],
    langkah: [
      { t: "Pedal dilepaskan: bertaut", d: "Spring diafragma mengapit cakera. Roda tenaga, cakera dan aci input berputar pada kelajuan yang sama.", klac: 0, bahagian: ["springDiafragma", "platTekanan", "cakeraKlac"] },
      { t: "Pedal ditekan: bebas", d: "Galas pelepas menolak jari spring. Plat tekanan berundur dan cakera bebas. Aci input perlahan dan berhenti, tetapi enjin terus berputar.", klac: 1, bahagian: ["pedal", "galasPelepas", "garpu"] },
      { t: "Separuh klac", d: "Pedal dilepaskan perlahan-lahan. Cakera mula terapit tetapi masih menggelincir, jadi kereta boleh mula bergerak dengan lancar. Geseran menghasilkan haba.", klac: 0.55, bahagian: ["cakeraKlac"], perlahan: true },
      { t: "Lepaskan sepenuhnya", d: "Apabila kelajuan cakera sama dengan roda tenaga, pedal dilepaskan sepenuhnya dan gelinciran berhenti.", klac: 0, bahagian: ["cakeraKlac", "rodaTenaga"] }
    ],
    uji: [
      ["Apabila pedal klac ditekan penuh…", ["Cakera klac bebas dan aci input boleh berhenti", "Enjin berhenti", "Plat tekanan mengapit lebih kuat", "Roda tenaga berhenti"], "Galas pelepas menarik balik plat tekanan, jadi cakera tidak lagi terapit."],
      ["Komponen manakah yang mengapit cakera klac?", ["Plat tekanan dengan spring diafragma", "Galas pelepas", "Aci sesondol", "Pam minyak"], "Spring diafragma memberi daya kepada plat tekanan untuk mengapit cakera ke roda tenaga."],
      ["Kenapa tidak baik menahan kaki pada pedal klac?", ["Cakera menggelincir dan cepat haus", "Enjin akan terlalu sejuk", "Brek akan terkunci", "Minyak enjin berkurang"], "Tekanan kecil pada pedal sudah cukup untuk mengurangkan apitan dan menyebabkan gelinciran."]
    ]
  },
  {
    id: "manual", bab: "transmisi", tajuk: "Kotak gear manual",
    adegan: { jenis: "gearManual", gear: "1" },
    cangkuk: "Enjin paling bertenaga pada julat rpm tertentu sahaja. Kotak gear menukar nisbah putaran supaya enjin kekal dalam julat itu, sama ada kereta bergerak perlahan atau laju.",
    gambaran: [
      "Aci input diputar oleh klac. Gear kecilnya memutar aci lawan, yang membawa beberapa gear tetap dengan saiz berbeza. Setiap gear aci lawan sentiasa bertaut dengan satu gear pada aci output.",
      "Gear pada aci output berputar bebas. Ia hanya memacu aci output apabila penyegerak (synchromesh) digelongsorkan dan menguncinya. Penyegerak menyamakan kelajuan gear dan aci dahulu, supaya gear boleh ditukar tanpa bunyi berkeriut.",
      "Gear 1 menggunakan gear kecil memacu gear besar: aci output berputar perlahan tetapi tork bertambah, sesuai untuk mula bergerak. Gear 4 dalam model ini mengunci aci input terus pada aci output (nisbah 1 : 1). Gear 5 memacu gear kecil dengan gear besar, jadi aci output lebih laju daripada enjin (overdrive).",
      "Gear undur menggunakan gear pengantara (idler) di antara dua gear. Gear tambahan ini menterbalikkan arah putaran aci output."
    ],
    rajah: [{ jenis: "jadual", selepas: 2, tajuk: "Nisbah gear dalam model ini", kepala: ["Gear", "Nisbah", "Kegunaan"], baris: [["1", "2.91 : 1", "Mula bergerak, mendaki"], ["2", "2.07 : 1", "Memecut perlahan"], ["3", "1.38 : 1", "Jalan bandar"], ["4", "1.00 : 1", "Gear terus"], ["5", "0.77 : 1", "Lebuh raya, jimat"], ["Undur", "3.46 : 1", "Arah terbalik"]], nota: "Nisbah ini contoh sahaja. Setiap kenderaan mempunyai nisbahnya sendiri. Kotak gear pacuan roda hadapan biasanya hanya ada dua aci, tetapi prinsipnya sama." }],
    fakta: "Nisbah 2.91 : 1 bermaksud aci input berputar 2.91 kali untuk setiap satu pusingan aci output, dan tork digandakan kira-kira 2.91 kali (tolak sedikit kehilangan geseran).",
    petunjuk: [["#FF9100", "Gear yang sedang memacu"], ["#FFC83D", "Penyegerak"]],
    komponen: [
      ["aciInput", "Aci input", "Diputar oleh cakera klac pada kelajuan enjin."],
      ["aciLawan", "Aci lawan (countershaft)", "Membawa gear tetap yang sentiasa bertaut dengan gear aci output."],
      ["aciOutput", "Aci output", "Menghantar putaran ke aci pacuan atau pembeza."],
      ["gearOutput", "Gear aci output", "Berputar bebas sehingga dikunci oleh penyegerak."],
      ["penyegerak", "Penyegerak (synchromesh)", "Menyamakan kelajuan, kemudian mengunci gear yang dipilih pada aci output."],
      ["gearPengantara", "Gear pengantara (idler)", "Gear tambahan untuk gear undur yang menterbalikkan arah putaran."],
      ["tuil", "Tuil gear", "Menggerakkan garpu pemilih yang menggelongsorkan penyegerak."],
      ["kotakGear", "Rumah kotak gear", "Rumah logam berisi minyak gear yang melincirkan semua gear."]
    ],
    langkah: [
      { t: "Neutral", d: "Tiada penyegerak dikunci. Semua gear aci output berputar bebas, jadi aci output tidak dipacu.", gear: "N", bahagian: ["gearOutput"] },
      { t: "Gear 1", d: "Penyegerak 1-2 mengunci gear 1. Gear kecil aci lawan memacu gear besar: perlahan tetapi tork tinggi.", gear: "1", bahagian: ["penyegerak", "gearOutput", "aciOutput"] },
      { t: "Gear 2", d: "Penyegerak yang sama digelongsorkan ke arah gear 2. Nisbah lebih kecil, kelajuan bertambah.", gear: "2", bahagian: ["penyegerak", "gearOutput"] },
      { t: "Gear 3", d: "Penyegerak 3-4 mengunci gear 3.", gear: "3", bahagian: ["penyegerak", "gearOutput"] },
      { t: "Gear 4: gear terus", d: "Penyegerak 3-4 mengunci aci input terus pada aci output. Kedua-duanya berputar pada kelajuan sama (1 : 1).", gear: "4", bahagian: ["aciInput", "penyegerak", "aciOutput"] },
      { t: "Gear 5: overdrive", d: "Gear besar aci lawan memacu gear kecil aci output. Aci output lebih laju daripada enjin, sesuai untuk lebuh raya.", gear: "5", bahagian: ["penyegerak", "gearOutput"] },
      { t: "Undur", d: "Gear pengantara diletakkan di antara gear aci lawan dan gear undur. Aci output berputar ke arah bertentangan.", gear: "R", bahagian: ["gearPengantara", "gearOutput"] }
    ],
    uji: [
      ["Gear manakah memberi tork paling tinggi?", ["Gear 1", "Gear 5", "Gear 4", "Neutral"], "Gear 1 mempunyai nisbah paling besar, jadi tork digandakan paling banyak."],
      ["Apakah fungsi penyegerak (synchromesh)?", ["Menyamakan kelajuan sebelum mengunci gear", "Menyejukkan minyak gear", "Menterbalikkan arah putaran", "Menapis minyak gear"], "Kelajuan disamakan dahulu supaya gigi pengunci boleh bertaut dengan lancar."],
      ["Kenapa gear undur memerlukan gear pengantara?", ["Untuk menterbalikkan arah putaran", "Untuk menambah kelajuan", "Untuk menyejukkan gear", "Untuk menjimatkan minyak"], "Setiap pasangan gear menterbalikkan arah; satu gear tambahan menterbalikkannya sekali lagi."]
    ]
  },
  {
    id: "automatik", bab: "transmisi", tajuk: "Automatik: set gear planet",
    adegan: { jenis: "planet", mod: "kurang" },
    cangkuk: "Kotak gear automatik menukar gear tanpa pedal klac. Rahsianya ialah set gear planet: satu set gear kecil boleh memberi beberapa nisbah berbeza.",
    gambaran: [
      "Set gear planet mempunyai gear matahari di tengah, beberapa gear planet di sekelilingnya pada satu pembawa, dan gear gelang dengan gigi di bahagian dalam. Semuanya sentiasa bertaut.",
      "Untuk mendapat satu nisbah, satu bahagian dipacu, satu bahagian dipegang (oleh band brek atau klac cakera), dan bahagian ketiga menjadi output. Menukar bahagian yang dipegang menukar nisbah.",
      "Unit kawalan transmisi (TCU) dan badan injap hidraulik memilih klac dan band yang perlu dipegang mengikut kelajuan dan kedudukan pedal. Kotak gear automatik sebenar menggabungkan dua atau lebih set planet untuk mendapat 4 hingga 10 kelajuan.",
      "Kotak gear automatik konvensional tidak menggunakan klac biasa. Penukar tork (torque converter) yang berisi minyak memindahkan kuasa dari enjin, dan membenarkan kereta berhenti dalam gear D tanpa enjin mati."
    ],
    rajah: [{ jenis: "jadual", selepas: 1, tajuk: "Satu set planet, empat cara", kepala: ["Dipacu", "Dipegang", "Output", "Nisbah (model)"], baris: [["Matahari", "Gelang", "Pembawa", "3.00 : 1 (rendah)"], ["Dua bahagian dikunci", "—", "Semua", "1.00 : 1 (terus)"], ["Pembawa", "Matahari", "Gelang", "0.67 : 1 (overdrive)"], ["Matahari", "Pembawa", "Gelang", "2.00 : 1 (undur)"]], nota: "Model ini: matahari 24 gigi, planet 12 gigi, gelang 48 gigi." }],
    fakta: "Perodua menggunakan D-CVT dan Proton X50 menggunakan transmisi klac berkembar (DCT) 7 kelajuan. Kedua-duanya ialah jenis automatik yang berbeza daripada kotak gear planet konvensional.",
    petunjuk: [["#FFC83D", "Gear matahari"], ["#00B7CD", "Gear planet"], ["#DF301C", "Band brek"]],
    komponen: [
      ["gearMatahari", "Gear matahari", "Gear di tengah. Selalunya dipacu oleh aci input."],
      ["gearPlanet", "Gear planet", "Gear kecil yang berputar pada pin pembawa dan mengelilingi gear matahari."],
      ["pembawa", "Pembawa planet", "Memegang pin gear planet. Boleh menjadi input, output atau dipegang."],
      ["gearGelang", "Gear gelang", "Gear besar dengan gigi dalaman yang mengelilingi gear planet."],
      ["brekBand", "Band brek", "Jalur berlapik geseran yang mengikat gear gelang supaya tidak berputar."],
      ["klacPegang", "Klac cakera", "Pek cakera yang boleh memegang atau mengunci bahagian set planet."]
    ],
    langkah: [
      { t: "Gear rendah", d: "Gear matahari dipacu dan band brek memegang gear gelang. Gear planet merangkak di dalam gelang dan memutar pembawa dengan perlahan: tork tinggi.", mod: "kurang", bahagian: ["gearMatahari", "brekBand", "pembawa"] },
      { t: "Gear terus", d: "Klac mengunci dua bahagian bersama. Seluruh set berputar sebagai satu blok, nisbah 1 : 1.", mod: "terus", bahagian: ["klacPegang", "gearMatahari", "pembawa"] },
      { t: "Overdrive", d: "Pembawa dipacu dan gear matahari dipegang. Gear gelang berputar lebih laju daripada input.", mod: "od", bahagian: ["pembawa", "gearGelang"] },
      { t: "Undur", d: "Pembawa dipegang. Gear planet hanya berputar di tempatnya dan memutar gear gelang ke arah bertentangan.", mod: "undur", bahagian: ["pembawa", "gearPlanet", "gearGelang"] }
    ],
    uji: [
      ["Bagaimana set gear planet menukar nisbah?", ["Dengan memegang bahagian yang berbeza", "Dengan menukar saiz gear", "Dengan menanggalkan gear planet", "Dengan menukar minyak"], "Bahagian yang dipegang, dipacu dan menjadi output menentukan nisbah."],
      ["Apakah yang memegang gear gelang dalam gear rendah model ini?", ["Band brek", "Penyegerak", "Galas pelepas", "Pam air"], "Band brek mengikat gear gelang supaya pembawa menjadi output."],
      ["Komponen apakah yang menggantikan klac dalam kotak gear automatik konvensional?", ["Penukar tork", "Roda tenaga dua jisim", "Alternator", "Penapis udara"], "Penukar tork memindahkan kuasa melalui minyak dan membenarkan kereta berhenti dalam gear."]
    ]
  },
  {
    id: "cvt", bab: "transmisi", tajuk: "CVT",
    adegan: { jenis: "cvt" },
    cangkuk: "CVT tidak mempunyai gear 1, 2 atau 3. Ia mempunyai dua takal yang boleh mengubah saiz, jadi nisbahnya boleh berubah sedikit demi sedikit tanpa had.",
    gambaran: [
      "Setiap takal terdiri daripada dua kon yang bertentangan. Apabila kedua-dua kon dirapatkan, tali sawat ditolak keluar dan berpusing pada jejari besar. Apabila kon dijauhkan, tali sawat jatuh ke jejari kecil.",
      "Apabila takal pemacu kecil dan takal dipacu besar, nisbahnya tinggi seperti gear rendah. Apabila takal pemacu besar dan takal dipacu kecil, nisbahnya rendah seperti overdrive.",
      "Panjang tali sawat tetap, jadi apabila satu takal membesar, satu lagi mesti mengecil. Tali sawat CVT kereta biasanya diperbuat daripada ratusan blok keluli yang disusun pada gelang keluli, dan ia menolak, bukan menarik.",
      "Kerana nisbah boleh dilaraskan secara berterusan, CVT boleh mengekalkan enjin pada rpm yang paling cekap. Itu sebabnya bunyi enjin CVT kadang-kadang kekal pada satu nada ketika memecut."
    ],
    rajah: [{ jenis: "jadual", selepas: 1, tajuk: "Saiz takal dan nisbah", kepala: ["Takal pemacu", "Takal dipacu", "Kesan"], baris: [["Kecil", "Besar", "Tork tinggi, untuk mula bergerak"], ["Sederhana", "Sederhana", "Nisbah pertengahan"], ["Besar", "Kecil", "Laju dan jimat di lebuh raya"]] }],
    fakta: "D-CVT Perodua menambah laluan gear terpisah untuk kelajuan tinggi, supaya kurang beban pada tali sawat ketika memandu laju.",
    petunjuk: [["#3A4157", "Blok tali sawat keluli"], ["#FFC83D", "Gelang keluli"]],
    komponen: [
      ["takalPemacu", "Takal pemacu", "Diputar oleh enjin. Kon-konnya rapat atau jauh untuk mengubah jejari."],
      ["takalDipacu", "Takal dipacu", "Disambung ke roda. Jejarinya berubah bertentangan dengan takal pemacu."],
      ["taliCVT", "Tali sawat keluli", "Blok keluli pada gelang keluli yang menolak takal dipacu."],
      ["aciInput", "Aci input", "Membawa putaran enjin ke takal pemacu."],
      ["aciOutput", "Aci output", "Membawa putaran takal dipacu ke pembeza dan roda."]
    ],
    langkah: [
      { t: "Mula bergerak", d: "Takal pemacu kecil, takal dipacu besar. Nisbah tinggi memberi tork besar untuk bergerak dari keadaan berhenti.", nisbah: "rendah", bahagian: ["takalPemacu", "takalDipacu"] },
      { t: "Memecut", d: "Kon takal pemacu dirapatkan dan tali sawat naik ke jejari besar. Takal dipacu mengecil. Nisbah berubah dengan lancar.", nisbah: "tengah", bahagian: ["takalPemacu", "taliCVT"] },
      { t: "Laju di lebuh raya", d: "Takal pemacu besar dan takal dipacu kecil. Aci output berputar lebih laju daripada enjin.", nisbah: "tinggi", bahagian: ["takalDipacu", "aciOutput"] },
      { t: "Berubah tanpa langkah", d: "Lihat nisbah berubah ke atas dan ke bawah secara berterusan, tanpa lompatan gear.", bahagian: ["taliCVT"] }
    ],
    uji: [
      ["Bagaimana CVT mengubah nisbah?", ["Dengan mengubah jejari takal", "Dengan menukar gear planet", "Dengan menekan klac", "Dengan menukar tali sawat"], "Kon takal dirapatkan atau dijauhkan supaya tali sawat berpusing pada jejari berbeza."],
      ["Ketika mula bergerak, takal pemacu…", ["Kecil", "Besar", "Tidak berputar", "Dikunci"], "Takal pemacu kecil memacu takal dipacu yang besar, jadi tork tinggi."],
      ["Kenapa satu takal mesti mengecil apabila takal lain membesar?", ["Panjang tali sawat tetap", "Supaya minyak tidak tumpah", "Untuk menyejukkan tali sawat", "Supaya enjin berhenti"], "Tali sawat tidak boleh memanjang, jadi jumlah jejari mesti diimbangi."]
    ]
  },

  /* ===================== BAB 5: PACUAN ===================== */
  {
    id: "aci", bab: "pacuan", tajuk: "Aci pacuan & sendi universal",
    adegan: { jenis: "aci" },
    cangkuk: "Pada pikap pacuan roda belakang seperti Toyota Hilux, kotak gear di hadapan dan roda yang dipacu di belakang. Satu aci panjang menghubungkan kedua-duanya, walaupun gandar belakang sentiasa melantun.",
    gambaran: [
      "Aci pacuan (propeller shaft) ialah tiub keluli yang ringan tetapi kuat. Ia membawa putaran dari aci output kotak gear ke pembeza di gandar belakang.",
      "Sendi universal di setiap hujung aci membenarkan aci berputar walaupun bersudut. Ia terdiri daripada dua yok dan satu salib dengan bering jarum pada setiap hujungnya.",
      "Apabila gandar belakang naik dan turun, sudut aci berubah dan jaraknya juga berubah sedikit. Sendi gelongsor (slip yoke) pada hujung hadapan membenarkan aci memanjang dan memendek.",
      "Satu sendi universal yang bersudut menyebabkan kelajuan berubah-ubah sedikit dalam setiap pusingan. Dengan dua sendi yang disusun betul, perubahan ini saling membatalkan."
    ],
    fakta: "Bunyi 'klunk' apabila menukar dari D ke R pada pikap lama boleh menandakan bering sendi universal sudah longgar.",
    amaran: "Jangan bekerja di bawah kenderaan yang hanya disokong oleh jek. Gunakan penyokong kenderaan (jack stand) di tempat yang ditetapkan.",
    petunjuk: [["#FF9100", "Salib sendi universal"]],
    komponen: [
      ["kotakGear", "Kotak gear", "Aci outputnya memutar aci pacuan."],
      ["sendiGelongsor", "Sendi gelongsor", "Membenarkan aci memanjang dan memendek ketika gandar melantun."],
      ["sendiUniversal", "Sendi universal", "Yok dan salib yang membenarkan putaran melalui satu sudut."],
      ["aciPacuan", "Aci pacuan", "Tiub keluli yang membawa putaran ke gandar belakang."],
      ["pembeza", "Pembeza", "Menerima putaran aci pacuan dan membahagikannya kepada dua roda."],
      ["aciGandar", "Gandar & roda belakang", "Gandar yang naik turun mengikut permukaan jalan."]
    ],
    langkah: [
      { t: "Aci memindahkan putaran", d: "Aci output kotak gear memutar aci pacuan, yang memutar pinion pembeza di belakang.", bahagian: ["kotakGear", "aciPacuan", "pembeza"] },
      { t: "Sendi universal bersudut", d: "Pembeza lebih rendah daripada kotak gear, jadi aci bersudut. Perhatikan salib sendi universal berayun sambil berputar.", bahagian: ["sendiUniversal"], perlahan: true },
      { t: "Gandar melantun", d: "Apabila roda melalui bonggol, gandar naik turun. Sudut aci berubah dan sendi gelongsor melaraskan panjangnya.", lantun: true, bahagian: ["aciGandar", "sendiGelongsor", "sendiUniversal"] }
    ],
    uji: [
      ["Apakah fungsi sendi universal?", ["Membenarkan aci berputar walaupun bersudut", "Mengurangkan kelajuan", "Menyejukkan aci", "Menyambung klac"], "Yok dan salib membenarkan putaran dipindahkan melalui satu sudut."],
      ["Kenapa aci pacuan memerlukan sendi gelongsor?", ["Jarak antara kotak gear dan gandar berubah ketika melantun", "Untuk menukar gear", "Untuk mengecas bateri", "Untuk menapis minyak"], "Apabila gandar bergerak, panjang aci yang diperlukan berubah sedikit."],
      ["Aci pacuan panjang biasanya terdapat pada kenderaan…", ["Pacuan roda belakang atau 4 roda", "Pacuan roda hadapan sahaja", "Motosikal skuter", "Kereta elektrik bermotor roda"], "Kenderaan pacuan roda belakang perlu menghantar kuasa dari hadapan ke belakang."]
    ]
  },
  {
    id: "pembeza", bab: "pacuan", tajuk: "Pembeza",
    adegan: { jenis: "pembeza" },
    cangkuk: "Ketika membelok, roda luar perlu bergerak lebih jauh daripada roda dalam dalam masa yang sama. Pembeza membenarkan kedua-dua roda berputar pada kelajuan berbeza.",
    gambaran: [
      "Pinion pada hujung aci pacuan memutar gear mahkota yang besar. Gear mahkota diikat pada pembawa pembeza, jadi pembawa berputar bersamanya. Nisbah gear mahkota kepada pinion ialah nisbah pacuan akhir, biasanya sekitar 3 hingga 4.5 : 1.",
      "Di dalam pembawa ada gear labah (pinion pembeza) pada satu pin, dan dua gear sisi yang disambung kepada aci gandar kiri dan kanan.",
      "Di jalan lurus, kedua-dua roda sama laju. Gear labah tidak berputar pada pinnya; ia hanya membawa kedua-dua gear sisi berputar bersama pembawa.",
      "Ketika membelok, roda dalam menjadi perlahan. Gear labah mula berputar pada pinnya, dan roda luar menjadi lebih laju dengan jumlah yang sama. Purata kelajuan dua roda sentiasa sama dengan kelajuan pembawa."
    ],
    rajah: [{ jenis: "jadual", selepas: 3, tajuk: "Kelajuan roda (pembawa = 100%)", kepala: ["Keadaan", "Roda kiri", "Roda kanan"], baris: [["Jalan lurus", "100%", "100%"], ["Membelok ke kiri", "65%", "135%"], ["Membelok ke kanan", "135%", "65%"], ["Roda kanan atas lumpur licin", "0%", "200%"]], nota: "Baris terakhir menunjukkan kelemahan pembeza terbuka: roda yang licin berputar laju, roda yang mencengkam berhenti." }],
    fakta: "Pembeza gelinciran terhad (LSD) dan kunci pembeza pada pikap 4x4 mengatasi masalah satu roda tergelincir.",
    petunjuk: [["#FFC83D", "Gear mahkota"], ["#00B7CD", "Gear labah"], ["#3BB273", "Gear sisi"]],
    komponen: [
      ["pinionPacu", "Pinion pacu", "Gear kecil pada hujung aci pacuan yang memutar gear mahkota."],
      ["gearMahkota", "Gear mahkota", "Gear besar yang diputar oleh pinion dan diikat pada pembawa."],
      ["pembawaPembeza", "Pembawa pembeza", "Rangka yang berputar bersama gear mahkota dan memegang pin gear labah."],
      ["gearLabah", "Gear labah", "Berputar pada pinnya hanya apabila roda kiri dan kanan berbeza kelajuan."],
      ["gearSisi", "Gear sisi", "Disambung kepada aci gandar. Bertaut dengan gear labah."],
      ["aciGandar", "Aci gandar", "Memindahkan putaran dari gear sisi ke roda."],
      ["roda", "Roda", "Perhatikan tanda oren untuk membandingkan kelajuan roda kiri dan kanan."]
    ],
    langkah: [
      { t: "Jalan lurus", d: "Kedua-dua roda sama laju. Gear labah tidak berputar pada pin; semuanya berputar bersama pembawa.", bahagian: ["gearMahkota", "pembawaPembeza"] },
      { t: "Membelok ke kiri", d: "Roda kiri (dalam) menjadi perlahan. Gear labah berputar pada pinnya dan roda kanan (luar) menjadi lebih laju.", belok: "kiri", bahagian: ["gearLabah", "gearSisi"], perlahan: true },
      { t: "Membelok ke kanan", d: "Kali ini roda kanan di dalam dan roda kiri di luar. Gear labah berputar ke arah sebaliknya.", belok: "kanan", bahagian: ["gearLabah", "gearSisi"] },
      { t: "Satu roda tergelincir", d: "Jika satu roda berada di atas lumpur, ia berputar dua kali laju dan roda yang mencengkam berhenti. Kereta mungkin tidak bergerak.", belok: "licin", bahagian: ["roda", "gearLabah"] }
    ],
    uji: [
      ["Kenapa kenderaan memerlukan pembeza?", ["Roda luar perlu lebih laju daripada roda dalam ketika membelok", "Untuk menukar gear", "Untuk menghentikan kereta", "Untuk menyejukkan gandar"], "Roda luar bergerak lebih jauh dalam masa yang sama."],
      ["Di jalan lurus, gear labah…", ["Tidak berputar pada pinnya", "Berputar sangat laju", "Tertanggal", "Berputar ke belakang"], "Kedua-dua gear sisi sama laju, jadi tiada putaran relatif."],
      ["Apakah kelemahan pembeza terbuka?", ["Roda yang tergelincir mengambil semua putaran", "Ia terlalu berat", "Ia tidak boleh membelok", "Ia memerlukan klac"], "Kuasa mengalir ke roda yang paling mudah berputar."]
    ]
  },
  {
    id: "cv", bab: "pacuan", tajuk: "Sendi CV & pacuan roda hadapan",
    adegan: { jenis: "cv" },
    cangkuk: "Kebanyakan kereta di Malaysia, daripada Axia hingga Honda City, ialah pacuan roda hadapan. Roda hadapan perlu dipacu, dipusing dan melantun, semuanya serentak.",
    gambaran: [
      "Dalam kereta pacuan roda hadapan, kotak gear dan pembeza digabungkan dalam satu unit yang dipanggil transaksel. Dua aci pacuan pendek keluar dari transaksel ke roda kiri dan kanan.",
      "Roda hadapan dipusing oleh stereng dan naik turun mengikut suspensi, jadi sudut aci sentiasa berubah. Sendi universal biasa akan menyebabkan kelajuan roda berubah-ubah, jadi sendi halaju malar (CV joint) digunakan.",
      "Sendi CV luar biasanya jenis bebola: enam bebola keluli bergerak dalam alur antara gelang dalam dan gelang luar, dan kekal pada satah yang membahagi dua sudut aci. Inilah yang mengekalkan kelajuan sama.",
      "Sendi CV dalam biasanya jenis tripod yang boleh menggelongsor masuk dan keluar, supaya aci boleh berubah panjang ketika roda melantun. Setiap sendi dilindungi oleh but getah berisi gris."
    ],
    fakta: "Bunyi 'tik-tik-tik' ketika membelok tajam biasanya tanda sendi CV luar sudah haus, selalunya kerana but getah koyak dan gris keluar.",
    amaran: "Periksa but sendi CV ketika servis. But yang koyak membenarkan pasir masuk dan merosakkan sendi dengan cepat.",
    petunjuk: [["#FFC83D", "Bebola sendi CV"], ["#FF9100", "Tripod sendi dalam"]],
    komponen: [
      ["transaksel", "Transaksel", "Kotak gear dan pembeza dalam satu unit."],
      ["sendiCVDalam", "Sendi CV dalam (tripod)", "Membenarkan aci bersudut dan menggelongsor masuk keluar."],
      ["aciPacuan", "Aci pacuan pendek", "Membawa putaran dari transaksel ke setiap roda hadapan."],
      ["sendiCVLuar", "Sendi CV luar (bebola)", "Membenarkan sudut besar ketika roda dipusing, dengan kelajuan sama."],
      ["but", "But getah", "Penutup berlipat yang menyimpan gris dan menghalang kotoran."],
      ["roda", "Roda hadapan", "Dipacu, dipusing dan melantun pada masa yang sama."]
    ],
    langkah: [
      { t: "Memacu roda hadapan", d: "Transaksel memutar kedua-dua aci pacuan, dan sendi CV memindahkan putaran ke roda.", bahagian: ["transaksel", "aciPacuan"] },
      { t: "Roda dipusing", d: "Ketika stereng dipusing, sendi CV luar membenarkan sudut yang besar tetapi roda masih berputar pada kelajuan yang sama dengan aci.", stereng: true, bahagian: ["sendiCVLuar", "roda"] },
      { t: "Roda melantun", d: "Ketika roda naik turun, sendi CV dalam membenarkan aci bersudut dan berubah panjang.", lantun: true, bahagian: ["sendiCVDalam", "but"] }
    ],
    uji: [
      ["Kenapa roda hadapan menggunakan sendi CV, bukan sendi universal biasa?", ["Untuk mengekalkan kelajuan sama walaupun pada sudut besar", "Kerana lebih murah", "Untuk menyejukkan aci", "Untuk menambah tork"], "Sendi CV mengekalkan halaju putaran malar walaupun roda dipusing."],
      ["Apakah transaksel?", ["Kotak gear dan pembeza dalam satu unit", "Sejenis tayar", "Pam bahan api", "Sensor kelajuan"], "Pacuan roda hadapan menggabungkan kedua-duanya untuk menjimatkan ruang."],
      ["Apakah tanda biasa sendi CV luar yang haus?", ["Bunyi tik-tik ketika membelok tajam", "Lampu brek menyala", "Enjin terlalu panas", "Tayar cepat kempis"], "Sendi yang haus berbunyi apabila bersudut besar."]
    ]
  }
]);
