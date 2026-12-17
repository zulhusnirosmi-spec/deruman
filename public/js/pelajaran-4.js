/* Deruman — Bab 6: Stereng · Bab 7: Brek · Bab 8: Suspensi & tayar */
window.PELAJARAN = (window.PELAJARAN || []).concat([
  /* ===================== BAB 6: STERENG ===================== */
  {
    id: "rakpinion", bab: "stereng", tajuk: "Stereng rak & pinion",
    adegan: { jenis: "stereng" },
    cangkuk: "Apabila stereng dipusing, gerakan bulat tangan anda ditukar menjadi gerakan lurus ke kiri dan ke kanan, kemudian menjadi sudut pada roda hadapan.",
    gambaran: [
      "Tiang stereng membawa putaran roda stereng ke pinion, iaitu gear kecil di hujung bawahnya. Pinion bertaut dengan rak, batang bergigi lurus di dalam rumah rak.",
      "Apabila pinion berputar, rak bergerak ke kiri atau ke kanan. Rod ikat di kedua-dua hujung rak menolak atau menarik lengan stereng pada buku roda, jadi roda berpusing pada pangsinya.",
      "Nisbah stereng kereta biasanya sekitar 12 hingga 20 : 1. Roda stereng perlu dipusing banyak darjah untuk setiap satu darjah sudut roda, jadi kawalan lebih halus dan ringan.",
      "Ketika membelok, roda dalam berada pada bulatan yang lebih kecil, jadi ia perlu berpusing lebih tajam daripada roda luar. Lengan stereng yang condong sedikit ke dalam (geometri Ackermann) menghasilkan perbezaan sudut ini secara automatik."
    ],
    fakta: "Lihat lencana pada model: ketika membelok, sudut roda dalam sentiasa lebih besar daripada roda luar.",
    petunjuk: [["#FF9100", "Pinion & sendi tiang"]],
    komponen: [
      ["rodaStereng", "Roda stereng", "Dipusing oleh pemandu."],
      ["tiang", "Tiang stereng", "Aci dengan sendi universal yang membawa putaran ke pinion."],
      ["pinion", "Pinion", "Gear kecil yang bertaut dengan rak."],
      ["rak", "Rak", "Batang bergigi yang bergerak ke kiri dan ke kanan."],
      ["rumahRak", "Rumah rak", "Melindungi rak dan pinion serta menyimpan gris."],
      ["rodIkat", "Rod ikat", "Menyambung hujung rak kepada lengan stereng pada buku roda."],
      ["buku", "Buku stereng & lengan", "Memegang hab roda dan berpusing pada pangsinya."],
      ["roda", "Roda hadapan", "Berpusing mengikut gerakan rak."]
    ],
    langkah: [
      { t: "Stereng di tengah", d: "Rak berada di tengah dan kedua-dua roda menghala lurus ke hadapan.", arah: "lurus", bahagian: ["rak", "pinion"] },
      { t: "Pusing ke kiri", d: "Pinion memutar dan menolak rak. Rod ikat memusingkan kedua-dua roda ke kiri. Roda kiri (dalam) berpusing lebih tajam.", arah: "kiri", bahagian: ["pinion", "rak", "rodIkat"] },
      { t: "Pusing ke kanan", d: "Rak bergerak ke arah bertentangan. Kali ini roda kanan menjadi roda dalam.", arah: "kanan", bahagian: ["rak", "rodIkat", "buku"] }
    ],
    uji: [
      ["Apakah fungsi pinion dalam sistem rak dan pinion?", ["Menukar putaran stereng kepada gerakan lurus rak", "Menyejukkan stereng", "Mengukur kelajuan roda", "Menyambung brek"], "Pinion berputar dan menolak rak bergigi ke kiri atau ke kanan."],
      ["Ketika membelok, roda manakah berpusing lebih tajam?", ["Roda dalam", "Roda luar", "Kedua-duanya sama", "Roda belakang"], "Roda dalam berada pada bulatan lebih kecil, jadi sudutnya lebih besar (geometri Ackermann)."],
      ["Nisbah stereng 15 : 1 bermaksud…", ["Roda stereng dipusing 15° untuk 1° sudut roda", "Roda berpusing 15 kali lebih cepat", "Stereng hanya boleh dipusing 15°", "Ada 15 gigi pada rak"], "Nisbah besar menjadikan stereng ringan dan kawalan halus."]
    ]
  },
  {
    id: "eps", bab: "stereng", tajuk: "Stereng kuasa elektrik (EPS)",
    adegan: { jenis: "stereng", eps: true },
    cangkuk: "Memusing roda kereta yang berhenti memerlukan daya yang besar. Stereng kuasa elektrik menambah daya itu dengan motor kecil, hanya apabila diperlukan.",
    gambaran: [
      "Sensor tork pada tiang stereng mengukur sejauh mana pemandu memulas stereng. Semakin kuat pulasan, semakin besar isyaratnya.",
      "ECU stereng membaca sensor tork dan kelajuan kenderaan, kemudian mengarahkan motor elektrik untuk menolak tiang (atau rak) ke arah yang sama dengan pulasan pemandu.",
      "Bantuan paling besar ketika meletak kereta pada kelajuan rendah, dan dikurangkan pada kelajuan tinggi supaya stereng terasa stabil di lebuh raya.",
      "Stereng kuasa hidraulik lama menggunakan pam yang dipacu enjin sepanjang masa. EPS hanya menggunakan tenaga ketika stereng dipusing, jadi ia lebih jimat bahan api."
    ],
    rajah: [{ jenis: "langkah", selepas: 1, tajuk: "Aliran bantuan EPS", item: [["Pemandu memulas", "stereng"], ["Sensor tork", "mengukur pulasan"], ["ECU", "mengira bantuan"], ["Motor EPS", "menolak tiang"], ["Rak", "menggerakkan roda"]] }],
    fakta: "Jika sistem EPS rosak, kereta masih boleh dipandu kerana sambungan mekanikal masih ada, tetapi stereng menjadi sangat berat.",
    amaran: "Jika lampu amaran stereng menyala, pandu dengan berhati-hati dan dapatkan pemeriksaan segera; stereng mungkin menjadi berat secara tiba-tiba.",
    petunjuk: [["#00B7CD", "Isyarat dan bantuan elektrik"]],
    komponen: [
      ["rodaStereng", "Roda stereng", "Dipulas oleh pemandu."],
      ["sensorTork", "Sensor tork", "Mengukur daya pulasan pemandu pada tiang stereng."],
      ["ecu", "ECU stereng", "Mengira jumlah bantuan berdasarkan tork dan kelajuan kenderaan."],
      ["motorEPS", "Motor EPS", "Motor elektrik dengan gear cacing yang menolak tiang stereng."],
      ["tiang", "Tiang stereng", "Menerima daya pemandu dan daya motor bersama-sama."],
      ["rak", "Rak", "Menggerakkan rod ikat dan roda."],
      ["roda", "Roda hadapan", "Dipusing dengan usaha yang jauh lebih kecil."]
    ],
    langkah: [
      { t: "Pemandu memulas stereng", d: "Pemandu mula memusing stereng ke kiri. Sensor tork mengesan pulasan.", arah: "kiri", bahagian: ["rodaStereng", "sensorTork"] },
      { t: "ECU mengira bantuan", d: "ECU membaca sensor tork dan kelajuan, lalu menghantar arus kepada motor.", arah: "kiri", bahagian: ["ecu"] },
      { t: "Motor membantu", d: "Motor EPS menolak tiang ke arah yang sama, jadi roda berpusing dengan mudah.", arah: "kanan", bahagian: ["motorEPS", "tiang", "rak"] },
      { t: "Lurus: tiada bantuan", d: "Apabila stereng tidak dipulas, motor tidak menggunakan tenaga.", arah: "lurus", bahagian: ["motorEPS"] }
    ],
    uji: [
      ["Apakah yang mengukur daya pulasan pemandu?", ["Sensor tork", "Sensor oksigen", "Sensor ABS", "Termostat"], "Sensor tork pada tiang stereng memberitahu ECU berapa banyak bantuan diperlukan."],
      ["Bilakah bantuan EPS paling besar?", ["Ketika meletak kereta pada kelajuan rendah", "Ketika memandu laju di lebuh raya", "Ketika enjin dimatikan", "Ketika membrek kecemasan"], "Daya untuk memusing roda paling besar ketika kereta perlahan atau berhenti."],
      ["Kenapa EPS lebih jimat daripada stereng kuasa hidraulik?", ["Motor hanya menggunakan tenaga ketika stereng dipusing", "Ia tidak mempunyai rak", "Ia menggunakan petrol", "Ia mengecas bateri"], "Pam hidraulik dipacu enjin sepanjang masa; motor EPS tidak."]
    ]
  },
  {
    id: "geometri", bab: "stereng", tajuk: "Geometri roda (penjajaran)",
    adegan: { jenis: "geometri", mod: "lurus" },
    cangkuk: "Roda kereta tidak dipasang tegak sempurna. Sudut kecil yang ditetapkan oleh pengeluar menentukan sama ada kereta bergerak lurus dan tayar haus sekata.",
    gambaran: [
      "Camber ialah kecondongan roda apabila dilihat dari hadapan. Camber positif bermaksud bahagian atas roda condong ke luar; camber negatif bermaksud bahagian atas condong ke dalam.",
      "Toe ialah arah hadapan roda apabila dilihat dari atas. Toe-in bermaksud hadapan kedua-dua roda menghala sedikit ke dalam; toe-out bermaksud menghala sedikit ke luar.",
      "Caster ialah kecondongan paksi stereng ke belakang apabila dilihat dari sisi. Caster positif membantu stereng kembali ke tengah selepas membelok dan menstabilkan kereta di jalan lurus.",
      "Sudut sebenar sangat kecil, biasanya kurang daripada beberapa darjah, dan nilainya ditetapkan oleh pengeluar. Model ini membesarkan sudut supaya mudah dilihat."
    ],
    rajah: [{ jenis: "jadual", selepas: 2, tajuk: "Tanda penjajaran tidak betul", kepala: ["Masalah", "Tanda biasa"], baris: [["Camber berlebihan", "Satu tepi bunga tayar haus lebih cepat"], ["Toe tidak betul", "Bunga tayar haus bergerigi (feathering)"], ["Caster tidak sama kiri dan kanan", "Kereta menarik ke satu sisi"]] }],
    fakta: "Melanggar lubang atau bonggol dengan kuat boleh mengubah penjajaran. Penjajaran biasanya diperiksa apabila tayar baru dipasang.",
    petunjuk: [["#DF301C", "Satah roda"], ["#FF9100", "Paksi stereng"], ["#1D2142", "Garis rujukan"]],
    komponen: [
      ["roda", "Roda hadapan", "Diputar mengikut sudut camber dan toe."],
      ["paksiStereng", "Paksi stereng", "Garis tempat roda berpusing; kecondongannya ke belakang ialah caster."],
      ["garis", "Garis rujukan", "Garis tegak dan garis lurus ke hadapan sebagai perbandingan."]
    ],
    langkah: [
      { t: "Roda selari", d: "Rujukan: roda tegak dan menghala lurus ke hadapan.", mod: "lurus", bahagian: ["garis"] },
      { t: "Camber positif", d: "Bahagian atas roda condong ke luar.", mod: "camberPositif", bahagian: ["roda"] },
      { t: "Camber negatif", d: "Bahagian atas roda condong ke dalam. Biasa pada kereta sukan untuk cengkaman ketika membelok.", mod: "camberNegatif", bahagian: ["roda"] },
      { t: "Toe-in", d: "Hadapan kedua-dua roda menghala sedikit ke dalam.", mod: "toeIn", bahagian: ["roda"] },
      { t: "Toe-out", d: "Hadapan kedua-dua roda menghala sedikit ke luar.", mod: "toeOut", bahagian: ["roda"] },
      { t: "Caster", d: "Paksi stereng condong ke belakang. Ini membantu stereng kembali ke tengah.", mod: "caster", bahagian: ["paksiStereng"] }
    ],
    uji: [
      ["Camber negatif bermaksud…", ["Bahagian atas roda condong ke dalam", "Bahagian atas roda condong ke luar", "Hadapan roda menghala ke dalam", "Paksi stereng condong ke belakang"], "Camber dilihat dari hadapan; negatif bermaksud atas roda ke arah badan kereta."],
      ["Apakah fungsi caster positif?", ["Membantu stereng kembali ke tengah dan stabil", "Mengurangkan berat kereta", "Menambah kuasa enjin", "Menyejukkan brek"], "Paksi yang condong ke belakang menghasilkan kesan pemulihan sendiri."],
      ["Tayar yang haus pada satu tepi sahaja mungkin disebabkan oleh…", ["Camber yang tidak betul", "Minyak enjin lama", "Bateri lemah", "Penapis udara kotor"], "Roda yang condong menekan satu tepi bunga lebih kuat."]
    ]
  },

  /* ===================== BAB 7: BREK ===================== */
  {
    id: "brekcakera", bab: "brek", tajuk: "Brek cakera & hidraulik",
    adegan: { jenis: "cakera" },
    cangkuk: "Kaki anda menekan pedal dengan daya yang kecil, tetapi brek boleh menghentikan kereta seberat satu tan. Rahsianya ialah tuil, penggalak dan hidraulik.",
    gambaran: [
      "Pedal brek ialah tuil yang menggandakan daya kaki. Penggalak brek (biasanya menggunakan vakum enjin) menambah daya itu lagi sebelum ia sampai ke silinder induk.",
      "Silinder induk menolak minyak brek ke dalam paip. Minyak tidak boleh dimampatkan, jadi tekanan yang sama sampai ke setiap roda serta-merta (prinsip Pascal). Omboh angkup yang lebih besar daripada omboh silinder induk menggandakan daya sekali lagi.",
      "Di roda, omboh angkup menolak pad brek ke cakera (rotor) yang berputar bersama roda. Geseran antara pad dan cakera menukar tenaga gerakan kepada haba.",
      "Cakera berliang (vented) mempunyai sirip di antara dua mukanya supaya udara boleh menyejukkannya. Brek yang terlalu panas menjadi kurang berkesan (brake fade)."
    ],
    rajah: [{ jenis: "langkah", selepas: 1, tajuk: "Daya bertambah di setiap peringkat", item: [["Kaki", "daya kecil"], ["Pedal", "tuil menggandakan daya"], ["Penggalak", "menambah daya"], ["Silinder induk", "menjana tekanan"], ["Angkup", "omboh besar mengapit pad"]] }],
    fakta: "Minyak brek menyerap air daripada udara. Air menurunkan takat didih minyak, sebab itu minyak brek perlu diganti mengikut jadual servis, biasanya setiap dua tahun.",
    amaran: "Bunyi berdecit ketika membrek boleh bermaksud pad brek sudah nipis. Periksa segera; pad yang habus boleh merosakkan cakera dan memanjangkan jarak berhenti.",
    petunjuk: [["#C98048", "Minyak brek bertekanan"], ["#FF5A1F", "Haba geseran"]],
    komponen: [
      ["pedal", "Pedal brek", "Tuil yang menggandakan daya kaki pemandu."],
      ["penggalak", "Penggalak brek", "Menggunakan vakum enjin untuk menambah daya tolakan pedal."],
      ["silinderInduk", "Silinder induk", "Omboh yang menolak minyak brek dan menjana tekanan."],
      ["takungan", "Takungan minyak brek", "Menyimpan minyak brek tambahan. Arasnya menurun apabila pad haus."],
      ["paipBrek", "Paip brek", "Paip logam dan hos yang membawa tekanan ke setiap roda."],
      ["angkup", "Angkup brek", "Memegang pad dan omboh yang menolak pad ke cakera."],
      ["pad", "Pad brek", "Bahan geseran yang mengapit cakera."],
      ["cakera", "Cakera (rotor)", "Cakera besi yang berputar bersama roda."]
    ],
    langkah: [
      { t: "Pedal ditekan", d: "Pedal menolak rod ke penggalak. Penggalak menambah daya dan menolak omboh silinder induk.", tekan: 1, bahagian: ["pedal", "penggalak", "silinderInduk"] },
      { t: "Tekanan sampai ke roda", d: "Minyak brek membawa tekanan melalui paip ke angkup.", tekan: 1, bahagian: ["paipBrek", "takungan"] },
      { t: "Pad mengapit cakera", d: "Omboh angkup menolak pad ke cakera. Geseran memperlahankan cakera dan cakera menjadi panas.", tekan: 1, bahagian: ["angkup", "pad", "cakera"] },
      { t: "Pedal dilepaskan", d: "Tekanan hilang, pad berundur sedikit dan cakera berputar bebas semula.", tekan: 0, bahagian: ["cakera"] }
    ],
    uji: [
      ["Kenapa minyak brek digunakan untuk memindahkan daya?", ["Ia tidak boleh dimampatkan, jadi tekanan sampai serta-merta", "Ia ringan", "Ia menyejukkan enjin", "Ia melincirkan tayar"], "Tekanan dalam cecair tertutup dipindahkan sama rata ke semua arah (prinsip Pascal)."],
      ["Apakah yang menukar tenaga gerakan kepada haba dalam brek cakera?", ["Geseran antara pad dan cakera", "Penggalak brek", "Takungan minyak", "Pedal brek"], "Pad mengapit cakera dan geseran menghasilkan haba."],
      ["Kenapa minyak brek perlu diganti mengikut jadual?", ["Ia menyerap air yang menurunkan takat didihnya", "Ia menjadi terlalu pekat seperti gris", "Ia mengecas bateri", "Ia berubah menjadi petrol"], "Minyak yang mengandungi air boleh mendidih ketika brek panas dan menyebabkan pedal lembut."]
    ]
  },
  {
    id: "gelendong", bab: "brek", tajuk: "Brek gelendong",
    adegan: { jenis: "gelendong" },
    cangkuk: "Banyak kereta kecil, termasuk Perodua Axia, masih menggunakan brek gelendong pada roda belakang. Ia murah, tahan lama dan mudah digabungkan dengan brek tangan.",
    gambaran: [
      "Gelendong ialah mangkuk besi yang berputar bersama roda. Di dalamnya ada dua kasut brek berlapik geseran yang dipasang pada plat sandar yang tidak berputar.",
      "Apabila pedal ditekan, minyak brek menolak dua omboh dalam silinder roda. Omboh menolak hujung atas kasut keluar sehingga lapik menekan permukaan dalam gelendong.",
      "Apabila pedal dilepaskan, spring balik menarik kedua-dua kasut ke dalam semula. Pelaras di bawah mengekalkan jarak yang kecil antara lapik dan gelendong apabila lapik semakin haus.",
      "Brek gelendong cenderung lebih panas dan lebih perlahan menyejuk berbanding brek cakera, sebab itu brek hadapan yang membuat kebanyakan kerja menghentikan kereta biasanya brek cakera."
    ],
    fakta: "Brek tangan pada banyak kereta menarik kabel yang menolak kasut brek gelendong belakang secara mekanikal, tanpa minyak brek.",
    amaran: "Habuk brek boleh berbahaya jika disedut. Jangan meniupnya dengan udara mampat; bersihkan dengan pembersih brek dan pakai pelitup muka.",
    petunjuk: [["#7C5A44", "Lapik geseran"]],
    komponen: [
      ["gelendong", "Gelendong", "Mangkuk besi yang berputar bersama roda."],
      ["kasut", "Kasut brek", "Dua kasut berlapik geseran yang ditolak ke permukaan dalam gelendong."],
      ["silinderRoda", "Silinder roda", "Dua omboh yang menolak kasut apabila menerima tekanan minyak brek."],
      ["springBalik", "Spring balik", "Menarik kasut kembali apabila pedal dilepaskan."],
      ["pelaras", "Pelaras", "Melaraskan jarak kasut apabila lapik semakin haus."],
      ["plat", "Plat sandar", "Plat tetap yang memegang semua komponen brek."],
      ["brekTangan", "Tuil & kabel brek tangan", "Ditarik oleh kabel brek tangan untuk menolak kasut secara mekanikal."]
    ],
    langkah: [
      { t: "Tekanan ke silinder roda", d: "Minyak brek menolak dua omboh silinder roda ke arah luar.", tekan: 1, bahagian: ["silinderRoda"] },
      { t: "Kasut menekan gelendong", d: "Kasut berayun keluar pada pangsinya dan lapik menekan gelendong. Geseran memperlahankan roda.", tekan: 1, bahagian: ["kasut", "gelendong"] },
      { t: "Spring menarik kembali", d: "Pedal dilepaskan. Spring balik menarik kasut ke dalam dan gelendong berputar bebas.", tekan: 0, bahagian: ["springBalik"] },
      { t: "Brek tangan", d: "Apabila brek tangan ditarik, kabel menarik tuil di dalam brek. Tuil menolak kasut ke gelendong tanpa menggunakan minyak brek, jadi kereta kekal pegun ketika diletak.", tangan: true, bahagian: ["brekTangan", "kasut"] }
    ],
    uji: [
      ["Dalam brek gelendong, apakah yang menolak kasut keluar?", ["Omboh silinder roda", "Spring balik", "Pelaras", "Gelendong"], "Tekanan minyak brek menolak omboh silinder roda, yang menolak kasut."],
      ["Apakah fungsi spring balik?", ["Menarik kasut kembali apabila pedal dilepaskan", "Menyejukkan gelendong", "Menambah tekanan minyak", "Mengukur kelajuan roda"], "Tanpa spring, kasut akan terus bergesel dengan gelendong."],
      ["Kenapa brek hadapan biasanya brek cakera?", ["Ia lebih cepat menyejuk dan brek hadapan membuat kebanyakan kerja", "Ia lebih murah", "Ia tidak memerlukan minyak brek", "Ia tidak pernah haus"], "Berat kereta beralih ke hadapan ketika membrek, jadi brek hadapan perlu menyerap lebih banyak haba."]
    ]
  },
  {
    id: "abs", bab: "brek", tajuk: "Sistem brek antikunci (ABS)",
    adegan: { jenis: "abs", mod: "abs" },
    cangkuk: "Roda yang terkunci menggelongsor, dan tayar yang menggelongsor tidak boleh membelok. ABS menghalang roda daripada terkunci supaya anda masih boleh mengawal stereng ketika membrek mengejut.",
    gambaran: [
      "Setiap roda mempunyai gelang pengesan bergigi dan sensor kelajuan. Sensor menghantar isyarat kepada ECU ABS, yang membandingkan kelajuan keempat-empat roda.",
      "Jika satu roda perlahan terlalu mendadak berbanding yang lain, roda itu hampir terkunci. ECU mengarahkan modulator hidraulik untuk menahan atau melepaskan tekanan brek pada roda itu.",
      "Sebaik sahaja roda berputar semula, tekanan dinaikkan lagi. Kitaran lepas dan tekan ini boleh berlaku lebih 10 kali dalam satu saat. Pemandu merasakan pedal bergetar dan mendengar bunyi berderak; itu normal.",
      "ABS membolehkan kereta dikemudi ketika membrek kuat. Ia tidak semestinya memendekkan jarak berhenti, terutamanya di atas kerikil atau pasir."
    ],
    rajah: [{ jenis: "jadual", selepas: 1, tajuk: "Membrek mengejut", kepala: ["Tanpa ABS", "Dengan ABS"], baris: [["Roda terkunci dan berhenti berputar", "Roda terus berputar sedikit"], ["Tayar menggelongsor", "Tayar masih mencengkam"], ["Stereng tidak berkesan", "Kereta masih boleh dikemudi"]] }],
    fakta: "Dalam kecemasan pada kereta ber-ABS: tekan pedal brek dengan kuat dan teruskan menekan walaupun pedal bergetar, sambil mengemudi mengelak halangan.",
    petunjuk: [["#00B7CD", "Isyarat sensor"], ["#C98048", "Tekanan brek"], ["#FF9100", "Injap modulator"]],
    komponen: [
      ["roda", "Roda", "Bandingkan kelajuannya dengan kelajuan kereta pada lencana."],
      ["gelangPengesan", "Gelang pengesan", "Gelang bergigi yang berputar bersama roda."],
      ["sensorLaju", "Sensor kelajuan roda", "Mengira gigi gelang pengesan untuk mengukur kelajuan roda."],
      ["ecu", "ECU ABS", "Mengesan roda yang hampir terkunci dan mengawal modulator."],
      ["modulatorABS", "Modulator hidraulik", "Injap yang menahan, melepas dan menaikkan semula tekanan brek setiap roda."],
      ["angkup", "Angkup brek", "Menerima tekanan yang dikawal oleh modulator."],
      ["cakera", "Cakera", "Berputar bersama roda."]
    ],
    langkah: [
      { t: "Membrek biasa", d: "Brek ditekan perlahan. Roda dan kereta menjadi perlahan bersama-sama; ABS tidak bertindak.", mod: "biasa", bahagian: ["roda", "sensorLaju"] },
      { t: "Brek mengejut tanpa ABS", d: "Roda terkunci serta-merta dan berhenti berputar sementara kereta masih bergerak. Tayar menggelongsor dan meninggalkan kesan.", mod: "kunci", bahagian: ["roda"] },
      { t: "Brek mengejut dengan ABS", d: "ECU mengesan roda hampir terkunci. Modulator melepaskan dan menekan semula tekanan berulang kali, jadi roda terus berputar.", mod: "abs", bahagian: ["modulatorABS", "ecu", "gelangPengesan"] }
    ],
    uji: [
      ["Apakah tujuan utama ABS?", ["Menghalang roda terkunci supaya kereta masih boleh dikemudi", "Menambah kuasa enjin", "Menyejukkan brek", "Menjimatkan minyak brek"], "Tayar yang masih berputar mengekalkan cengkaman sisi untuk membelok."],
      ["Bagaimana ECU ABS tahu roda hampir terkunci?", ["Daripada sensor kelajuan roda", "Daripada sensor oksigen", "Daripada tekanan tayar", "Daripada suhu enjin"], "Sensor kelajuan menunjukkan roda yang perlahan terlalu cepat."],
      ["Ketika ABS bertindak, pemandu patut…", ["Terus menekan pedal dengan kuat sambil mengemudi", "Melepaskan pedal segera", "Mengepam pedal berulang kali", "Menarik brek tangan"], "ABS melakukan kitaran lepas dan tekan sendiri; pemandu perlu terus menekan."]
    ]
  },

  /* ===================== BAB 8: SUSPENSI & TAYAR ===================== */
  {
    id: "penyerap", bab: "suspensi", tajuk: "Spring & penyerap hentak",
    adegan: { jenis: "suspensi", mod: "dengan" },
    cangkuk: "Spring membuat kereta selesa melalui bonggol, tetapi spring sahaja akan terus melantun. Penyerap hentak menghentikan lantunan itu.",
    gambaran: [
      "Spring gegelung menyokong berat badan kereta. Apabila roda melanggar bonggol, spring termampat dan menyerap hentakan supaya badan kereta tidak terhentak sama kuat.",
      "Spring yang termampat akan melantun semula, dan tanpa apa-apa untuk menghentikannya, badan kereta akan naik turun berkali-kali.",
      "Penyerap hentak (damper) ialah silinder berisi minyak. Omboh di dalamnya mempunyai lubang kecil dan injap. Apabila ia bergerak, minyak dipaksa melalui lubang itu, dan tenaga lantunan ditukar menjadi haba.",
      "Penyerap hentak yang haus membuat kereta terus berayun selepas bonggol, kurang mencengkam jalan dan memanjangkan jarak berhenti."
    ],
    fakta: "Ujian mudah: tekan satu penjuru kereta dengan kuat dan lepaskan. Jika badan melantun lebih daripada sekali atau dua kali, penyerap hentak mungkin sudah lemah.",
    petunjuk: [["#E9A21A", "Minyak penyerap"]],
    komponen: [
      ["badan", "Badan kereta", "Jisim yang disokong oleh spring."],
      ["spring", "Spring gegelung", "Menyokong berat dan menyerap hentakan dengan termampat."],
      ["penyerapHentak", "Penyerap hentak", "Silinder berisi minyak yang meredam gerakan spring."],
      ["ombohPenyerap", "Omboh & injap penyerap", "Memaksa minyak melalui lubang kecil untuk menukar tenaga kepada haba."],
      ["roda", "Roda", "Mengikut permukaan jalan dan bonggol."]
    ],
    langkah: [
      { t: "Dengan penyerap hentak", d: "Roda melalui bonggol. Spring termampat, dan penyerap hentak meredam lantunan dalam satu atau dua ayunan.", mod: "dengan", bahagian: ["spring", "penyerapHentak"] },
      { t: "Tanpa penyerap hentak", d: "Spring sahaja: badan kereta terus melantun lama selepas bonggol berlalu.", mod: "tanpa", bahagian: ["spring", "badan"] },
      { t: "Di dalam penyerap", d: "Perhatikan omboh penyerap bergerak dalam minyak. Minyak dipaksa melalui lubang kecil, menghasilkan rintangan.", mod: "dengan", perlahan: true, bahagian: ["ombohPenyerap"] }
    ],
    uji: [
      ["Apakah fungsi penyerap hentak?", ["Menghentikan lantunan spring", "Menyokong berat kereta", "Menambah kelajuan", "Menyejukkan tayar"], "Spring menyokong berat; penyerap hentak meredam gerakan."],
      ["Tenaga lantunan ditukar kepada…", ["Haba dalam minyak penyerap", "Elektrik", "Bunyi sahaja", "Udara termampat dalam tayar"], "Minyak yang dipaksa melalui lubang kecil menjadi panas."],
      ["Apakah tanda penyerap hentak sudah lemah?", ["Badan kereta terus berayun selepas bonggol", "Enjin terlalu panas", "Lampu brek tidak menyala", "Stereng menjadi ringan"], "Tanpa redaman, spring terus melantun."]
    ]
  },
  {
    id: "macpherson", bab: "suspensi", tajuk: "Suspensi MacPherson",
    adegan: { jenis: "macpherson" },
    cangkuk: "Hampir semua kereta kecil di Malaysia menggunakan suspensi MacPherson di hadapan. Ia ringkas, ringan dan menjimatkan ruang untuk enjin melintang.",
    gambaran: [
      "Strut MacPherson menggabungkan spring gegelung dan penyerap hentak dalam satu unit. Bahagian atasnya dipasang pada menara strut pada badan kereta dengan galas, supaya strut boleh berpusing.",
      "Bahagian bawah strut diikat pada buku stereng. Hujung bawah buku dihubungkan kepada lengan kawalan bawah melalui sendi bebola.",
      "Apabila roda melantun, lengan bawah berayun pada pangsinya dan strut memendek. Apabila stereng dipusing, keseluruhan strut dan buku berpusing pada paksi antara galas atas dan sendi bebola.",
      "Bar anti guling (anti-roll bar) menghubungkan suspensi kiri dan kanan. Ketika membelok, ia mengurangkan kecondongan badan kereta."
    ],
    fakta: "Bunyi ketukan dari hadapan ketika melalui jalan tidak rata boleh berpunca daripada sendi bebola, getah lengan bawah atau pautan bar anti guling yang haus.",
    amaran: "Spring strut yang dimampatkan menyimpan tenaga yang sangat besar. Jangan buka strut tanpa alat pemampat spring yang betul.",
    petunjuk: [["#DF301C", "Spring gegelung"], ["#FF9100", "Sendi bebola"]],
    komponen: [
      ["menaraStrut", "Menara strut & galas atas", "Tempat strut dipasang pada badan kereta; galas membenarkan strut berpusing."],
      ["strut", "Strut (spring + penyerap)", "Menyokong berat, meredam lantunan dan menjadi pangsi stereng."],
      ["buku", "Buku stereng", "Memegang hab roda; dipusing oleh rod ikat."],
      ["lenganBawah", "Lengan kawalan bawah", "Mengawal kedudukan roda dan berayun ketika roda melantun."],
      ["sendiBebola", "Sendi bebola", "Pangsi bawah yang membenarkan buku berpusing dan bergerak naik turun."],
      ["barAntiGuling", "Bar anti guling", "Bar kilasan yang mengurangkan kecondongan badan ketika membelok."],
      ["rodIkat", "Rod ikat", "Daripada rak stereng ke lengan buku stereng."],
      ["roda", "Roda", "Dipegang oleh buku dan hab."]
    ],
    langkah: [
      { t: "Roda melantun", d: "Roda naik turun. Lengan bawah berayun pada pangsinya dan strut memendek serta memanjang.", lantun: true, bahagian: ["lenganBawah", "strut"] },
      { t: "Roda dipusing", d: "Rod ikat menolak buku stereng. Strut berpusing bersama buku pada galas atas dan sendi bebola.", stereng: true, bahagian: ["rodIkat", "buku", "sendiBebola"] },
      { t: "Bar anti guling", d: "Pautan bar anti guling bergerak bersama suspensi dan memulas bar untuk mengurangkan kecondongan badan.", lantun: true, bahagian: ["barAntiGuling"] }
    ],
    uji: [
      ["Strut MacPherson menggabungkan…", ["Spring dan penyerap hentak", "Brek dan tayar", "Enjin dan kotak gear", "Radiator dan kipas"], "Satu unit strut memegang spring gegelung dan penyerap hentak."],
      ["Apakah yang menghubungkan buku stereng ke lengan bawah?", ["Sendi bebola", "Tali sawat", "Klac", "Sensor ABS"], "Sendi bebola membenarkan buku berpusing dan bergerak naik turun."],
      ["Fungsi bar anti guling ialah…", ["Mengurangkan kecondongan badan ketika membelok", "Menambah tekanan tayar", "Menghidupkan enjin", "Menyejukkan brek"], "Bar kilasan menentang perbezaan gerakan suspensi kiri dan kanan."]
    ]
  },
  {
    id: "tayar", bab: "suspensi", tajuk: "Tayar",
    adegan: { jenis: "tayar" },
    cangkuk: "Empat tompok getah, setiap satu sebesar tapak tangan, adalah satu-satunya bahagian kereta yang menyentuh jalan. Semua pecutan, brek dan belokan bergantung padanya.",
    gambaran: [
      "Tayar radial dibina berlapis. Bunga tayar di luar mencengkam jalan dan alurnya menyalurkan air keluar. Di bawahnya, tali pinggang keluli mengeraskan bahagian tapak supaya ia kekal rata di atas jalan.",
      "Lapisan badan (ply) daripada gentian poliester atau rayon membentuk struktur tayar dari manik ke manik. Dinding sisi daripada getah lentur melindungi lapisan ini.",
      "Manik ialah gelang dawai keluli di tepi dalam tayar. Ia mengunci tayar pada bibir rim supaya tayar tidak tercabut dan udara tidak bocor.",
      "Kod pada dinding sisi memberitahu saiz dan had tayar. Contohnya 205/55 R16 91V."
    ],
    rajah: [{ jenis: "jadual", selepas: 3, tajuk: "Membaca kod 205/55 R16 91V", kepala: ["Kod", "Maksud"], baris: [["205", "Lebar tayar 205 mm"], ["55", "Tinggi dinding sisi = 55% daripada lebar (≈ 113 mm)"], ["R", "Binaan radial"], ["16", "Untuk rim berdiameter 16 inci"], ["91", "Indeks beban: 615 kg setiap tayar"], ["V", "Kelajuan maksimum 240 km/j"]] }],
    fakta: "Penunjuk haus bunga (TWI) ialah bonggol kecil di dalam alur pada kedalaman 1.6 mm. Apabila bunga tayar sudah serata dengan penunjuk ini, tayar perlu diganti.",
    amaran: "Periksa tekanan tayar ketika tayar sejuk, ikut nilai pada pelekat di bingkai pintu pemandu, bukan nilai maksimum pada dinding sisi tayar.",
    petunjuk: [["#2C3040", "Bunga tayar"], ["#FFC83D", "Lapisan badan"], ["#C98048", "Manik"]],
    komponen: [
      ["bunga", "Bunga tayar", "Getah tebal beralur yang mencengkam jalan dan menyalurkan air."],
      ["taliPinggang", "Tali pinggang keluli", "Lapisan dawai keluli di bawah bunga yang mengekalkan tapak tayar rata."],
      ["lapisBadan", "Lapisan badan (ply)", "Gentian yang membentuk struktur tayar dari manik ke manik."],
      ["dindingSisi", "Dinding sisi", "Getah lentur di sisi tayar; tempat kod tayar dicetak."],
      ["manik", "Manik", "Gelang dawai keluli yang mengunci tayar pada rim."],
      ["rim", "Rim", "Roda logam tempat tayar dipasang."]
    ],
    langkah: [
      { t: "Bunga tayar", d: "Alur pada bunga tayar menyalurkan air keluar dari bawah tayar supaya tayar tidak terapung di atas air (aquaplaning).", bahagian: ["bunga"], diam: true },
      { t: "Tali pinggang keluli", d: "Tali pinggang keluli mengekalkan tapak tayar rata dan mengurangkan haus.", bahagian: ["taliPinggang"], diam: true },
      { t: "Lapisan badan & dinding sisi", d: "Lapisan badan memberi kekuatan; dinding sisi melentur untuk keselesaan.", bahagian: ["lapisBadan", "dindingSisi"], diam: true },
      { t: "Manik & rim", d: "Manik dawai keluli mengunci tayar pada bibir rim dan mengedap udara.", bahagian: ["manik", "rim"], diam: true }
    ],
    uji: [
      ["Dalam kod 205/55 R16, nombor 16 bermaksud…", ["Diameter rim 16 inci", "Lebar tayar 16 cm", "Tekanan 16 psi", "Umur tayar 16 bulan"], "Nombor selepas R ialah diameter rim dalam inci."],
      ["Apakah fungsi manik tayar?", ["Mengunci tayar pada rim", "Menyalurkan air", "Mengukur tekanan", "Menyejukkan brek"], "Gelang dawai keluli di manik memegang tayar pada bibir rim."],
      ["Bilakah tayar perlu diganti?", ["Apabila bunga serata dengan penunjuk haus 1.6 mm", "Apabila tayar kotor", "Setiap kali menukar minyak enjin", "Apabila dinding sisi berwarna hitam"], "Bunga yang terlalu cetek tidak dapat menyalurkan air dan cengkaman berkurang."]
    ]
  }
]);
