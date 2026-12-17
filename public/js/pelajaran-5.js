/* Deruman — pelajaran tambahan supaya setiap bab mengikut senarai topik penuh */
window.PELAJARAN = (window.PELAJARAN || []).concat([
  {
    id: "2lejang", bab: "enjin", tajuk: "Enjin 2 lejang",
    adegan: { jenis: "duaLejang" },
    cangkuk: "Enjin 2 lejang melakukan kerja yang sama seperti enjin 4 lejang, tetapi dalam satu pusingan aci engkol sahaja. Setiap kali omboh turun, ia menghasilkan kuasa.",
    gambaran: [
      "Enjin ini tidak mempunyai injap atau aci sesondol. Sebaliknya, dinding silinder mempunyai lubang yang dipanggil port. Omboh sendiri membuka dan menutup port itu ketika bergerak naik dan turun.",
      "Ketika omboh naik, dua kerja berlaku serentak. Di atas omboh, campuran dimampatkan. Di bawah omboh, kotak engkol yang tertutup menjadi lebih besar, jadi campuran baharu disedut masuk melalui injap buluh.",
      "Ketika omboh turun selepas letupan, ia mula-mula membuka port ekzos dan gas terbakar keluar. Sedikit kemudian port pindah terbuka, dan campuran dari kotak engkol yang ditekan oleh omboh mengalir naik ke dalam silinder sambil menolak baki ekzos keluar.",
      "Kerana kotak engkol digunakan untuk campuran, minyak pelincir dicampur dengan petrol (2T). Sebahagian campuran segar turut terlepas ke ekzos, jadi enjin 2 lejang lebih mencemar dan berasap. Ia masih digunakan pada mesin rumput, gergaji rantai dan motosikal lama."
    ],
    rajah: [{ jenis: "jadual", selepas: 2, tajuk: "Satu pusingan engkol", kepala: ["Sudut engkol", "Di atas omboh", "Di bawah omboh (kotak engkol)"], baris: [["0° – 77°", "Kuasa", "Campuran ditekan"], ["77° – 98°", "Ekzos keluar", "Campuran ditekan"], ["98° – 262°", "Pindah: campuran baharu masuk", "Campuran mengalir ke silinder"], ["262° – 360°", "Mampatan, percikan", "Sedutan melalui injap buluh"]], nota: "Sudut port ialah contoh untuk model ini." }],
    fakta: "Paip ekzos berbentuk perut (kebuk pengembangan) pada motosikal 2 lejang memantulkan gelombang tekanan yang menolak campuran segar yang terlepas kembali ke dalam silinder.",
    petunjuk: [["#8FDDEA", "Campuran segar"], ["#FF9100", "Terbakar"], ["#DF301C", "Gas ekzos"]],
    komponen: [
      ["omboh", "Omboh", "Membuka dan menutup port ekzos dan port pindah ketika bergerak."],
      ["rod", "Rod penyambung", "Menyambung omboh kepada aci engkol."],
      ["aciEngkol", "Aci engkol", "Satu pusingan untuk satu kitar lengkap."],
      ["palam", "Palam pencucuh", "Menyala sekali dalam setiap pusingan."],
      ["portEkzos", "Port ekzos", "Lubang pada dinding silinder tempat gas terbakar keluar."],
      ["portPindah", "Port & saluran pindah", "Membawa campuran dari kotak engkol ke dalam silinder."],
      ["injapBuluh", "Injap buluh", "Kelopak nipis yang terbuka apabila kotak engkol bervakum, kemudian tertutup."],
      ["kotakEngkol", "Kotak engkol tertutup", "Menyimpan dan memampatkan sedikit campuran sebelum dipindahkan."],
      ["paipEkzos", "Kebuk pengembangan", "Paip ekzos berbentuk perut yang membantu mengisi silinder."]
    ],
    langkah: [
      { t: "Omboh naik: mampat & sedut", d: "Di atas, campuran dimampatkan. Di bawah, kotak engkol membesar dan campuran baharu disedut melalui injap buluh.", jarak: [180, 340], bahagian: ["omboh", "injapBuluh", "kotakEngkol"] },
      { t: "Percikan & kuasa", d: "Palam memercik sebelum omboh sampai ke atas. Gas panas menolak omboh ke bawah.", jarak: [330, 437], perlahan: true, bahagian: ["palam", "omboh"] },
      { t: "Port ekzos terbuka", d: "Omboh turun melepasi tepi port ekzos. Gas terbakar keluar ke kebuk pengembangan.", jarak: [70, 100], perlahan: true, bahagian: ["portEkzos", "paipEkzos"] },
      { t: "Port pindah terbuka", d: "Campuran yang ditekan di kotak engkol mengalir naik melalui saluran pindah dan mengisi silinder.", jarak: [95, 265], bahagian: ["portPindah", "kotakEngkol"] }
    ],
    uji: [
      ["Berapa pusingan aci engkol untuk satu kitar enjin 2 lejang?", ["Satu", "Dua", "Empat", "Setengah"], "Setiap kali omboh turun ia menghasilkan kuasa, jadi satu kitar ialah satu pusingan."],
      ["Apakah yang membuka dan menutup port dalam enjin 2 lejang?", ["Omboh", "Aci sesondol", "Spring injap", "ECU"], "Omboh melepasi tepi port ketika bergerak naik dan turun."],
      ["Kenapa enjin 2 lejang lebih berasap?", ["Minyak pelincir dicampur dan dibakar bersama petrol", "Ia tiada palam pencucuh", "Ia menggunakan diesel", "Ia tiada ekzos"], "Minyak 2T bercampur dengan petrol dan sebahagiannya terbakar atau terlepas ke ekzos."]
    ]
  },
  {
    id: "vvt", bab: "enjin", tajuk: "Pemasaan injap boleh ubah (VVT)",
    adegan: { jenis: "silinder", enjin: "petrol", vvt: 0 },
    adegan2d: { jenis: "silinder", enjin: "petrol" },
    cangkuk: "Enjin perlu bernafas dengan cara berbeza ketika melahu, ketika memandu biasa dan ketika memecut kuat. VVT mengubah masa injap masuk dibuka sambil enjin berjalan.",
    gambaran: [
      "Dalam enjin biasa, sudut aci sesondol berbanding aci engkol adalah tetap, jadi masa injap dibuka dan ditutup sentiasa sama. Itu satu kompromi untuk semua rpm.",
      "Dengan VVT, gear aci sesondol masuk digantikan oleh pemfasa: rumah luar dipacu tali sawat, dan rotor di dalamnya dipasang pada aci sesondol. Minyak enjin bertekanan memenuhi ruang di antara bilah rotor dan rumah, lalu memutar aci sesondol beberapa darjah ke hadapan atau ke belakang.",
      "Injap kawalan minyak (OCV) yang dikawal oleh ECU menentukan ruang mana yang diisi minyak. Apabila sesondol dimajukan, injap masuk dibuka lebih awal dan pertindihan dengan injap ekzos bertambah.",
      "Ketika melahu, pertindihan dikurangkan supaya enjin hidup dengan lancar. Ketika beban sederhana dan rendah hingga sederhana rpm, sesondol dimajukan untuk tork dan kecekapan yang lebih baik."
    ],
    rajah: [{ jenis: "jadual", selepas: 2, tajuk: "Kesan memajukan sesondol masuk (model)", kepala: ["Kedudukan", "Injap masuk dibuka", "Pertindihan"], baris: [["Asal (0°)", "10° sebelum TMA", "20°"], ["Dimajukan 20°", "30° sebelum TMA", "40°"], ["Dimajukan 40°", "50° sebelum TMA", "60°"]], nota: "Nilai ialah contoh untuk model ini; julat sebenar berbeza mengikut enjin." }],
    fakta: "Banyak enjin Perodua seperti dalam Myvi menggunakan Dual VVT-i, iaitu VVT pada kedua-dua aci sesondol masuk dan ekzos.",
    petunjuk: [["#E9A21A", "Minyak dalam pemfasa"], ["#00B7CD", "Bilah rotor"]],
    komponen: [
      ["pemfasa", "Pemfasa VVT", "Rumah dipacu tali sawat; rotor di dalamnya memutar aci sesondol relatif kepada rumah."],
      ["injapOCV", "Injap kawalan minyak (OCV)", "Solenoid yang menghala minyak ke ruang maju atau ruang lewat pemfasa."],
      ["ecu", "ECU", "Memutuskan berapa banyak sesondol dimajukan berdasarkan rpm dan beban."],
      ["aciSesondol", "Aci sesondol", "Sesondol masuk boleh dianjak; sesondol ekzos tetap dalam model ini."],
      ["injapMasuk", "Injap masuk", "Masa bukaannya berubah apabila sesondol dianjak."],
      ["injapEkzos", "Injap ekzos", "Bandingkan bila ia tertutup dengan bila injap masuk mula dibuka."],
      ["omboh", "Omboh", "Bergerak seperti biasa; hanya masa injap berubah."]
    ],
    langkah: [
      { t: "Melahu: tiada anjakan", d: "ECU mengekalkan sesondol pada kedudukan asal. Pertindihan injap kecil, jadi enjin melahu dengan lancar.", vvt: 0, bahagian: ["pemfasa", "injapMasuk"] },
      { t: "ECU membuka OCV", d: "OCV menghala minyak ke ruang maju pemfasa. Rotor berputar ke hadapan berbanding rumah.", vvt: 25, bahagian: ["injapOCV", "ecu", "pemfasa"] },
      { t: "Sesondol dimajukan", d: "Injap masuk kini dibuka lebih awal. Perhatikan injap masuk dan injap ekzos terbuka bersama lebih lama di hujung lejang ekzos.", vvt: 40, jarak: [600, 780], perlahan: true, bahagian: ["injapMasuk", "injapEkzos"] },
      { t: "Kembali ke asal", d: "Apabila keadaan berubah, minyak dihala ke ruang lewat dan sesondol kembali.", vvt: 0, bahagian: ["pemfasa"] }
    ],
    uji: [
      ["Apakah yang dianjak oleh sistem VVT?", ["Sudut aci sesondol berbanding aci engkol", "Panjang rod penyambung", "Saiz omboh", "Tekanan tayar"], "Pemfasa memutar aci sesondol beberapa darjah, jadi masa injap berubah."],
      ["Apakah yang menggerakkan pemfasa?", ["Minyak enjin bertekanan", "Spring injap", "Udara termampat", "Arus bateri terus ke sesondol"], "OCV menghala minyak enjin ke ruang di dalam pemfasa."],
      ["Apabila sesondol masuk dimajukan, pertindihan injap…", ["Bertambah", "Berkurang", "Kekal sama", "Hilang"], "Injap masuk dibuka lebih awal ketika injap ekzos belum tertutup."]
    ]
  },
  {
    id: "rotari", bab: "enjin", tajuk: "Enjin rotari",
    adegan: { jenis: "rotari" },
    cangkuk: "Enjin rotari (Wankel) tiada omboh yang turun naik. Satu rotor berbentuk segi tiga berputar di dalam rumah berbentuk bujur, dan melakukan empat lejang dengan setiap sisinya.",
    gambaran: [
      "Tiga hujung rotor sentiasa menyentuh dinding rumah, jadi rotor membahagikan ruang di dalamnya kepada tiga kebuk. Ketika rotor berputar, setiap kebuk membesar dan mengecil.",
      "Rotor dipasang pada lobus sipi aci eksentrik. Gear dalaman rotor bertaut dengan gear pegun pada rumah, jadi rotor berputar sekali untuk setiap tiga pusingan aci eksentrik.",
      "Setiap kebuk melalui sedutan, mampatan, kuasa dan ekzos dalam satu pusingan rotor. Port masuk dan port ekzos berada pada dinding rumah, jadi enjin ini tidak memerlukan injap. Dua palam pencucuh menyalakan kebuk yang paling kecil.",
      "Enjin rotari kecil, ringan dan licin pada rpm tinggi, tetapi kurang jimat bahan api dan kedap hujung rotornya mudah haus. Mazda menggunakannya dalam RX-7 dan RX-8, dan kini sebagai penjana dalam MX-30 R-EV."
    ],
    fakta: "Dalam enjin rotari, setiap pusingan aci eksentrik menghasilkan satu lejang kuasa, berbanding satu lejang kuasa setiap dua pusingan untuk satu silinder enjin 4 lejang.",
    petunjuk: [["#8FDDEA", "Sedutan & mampatan"], ["#FF9100", "Kuasa"], ["#DF301C", "Ekzos"]],
    komponen: [
      ["rotor", "Rotor", "Bentuk segi tiga dengan sisi melengkung. Kedap pada setiap hujungnya (merah)."],
      ["rumah", "Rumah rotor", "Dinding dalamnya berbentuk epitrokoid, seperti bujur yang sedikit kempis di tengah."],
      ["aciEksentrik", "Aci eksentrik", "Lobus sipinya memacu rotor; berputar tiga kali bagi setiap pusingan rotor."],
      ["gearPegun", "Gear pegun", "Gear tetap pada rumah yang memaksa rotor berputar pada kadar yang betul."],
      ["palam", "Palam pencucuh", "Dua palam menyalakan campuran ketika kebuk paling kecil."],
      ["portMasuk", "Port masuk", "Lubang pada rumah tempat campuran masuk."],
      ["portEkzos", "Port ekzos", "Lubang pada rumah tempat gas terbakar keluar."]
    ],
    langkah: [
      { t: "Tiga kebuk", d: "Perhatikan tiga kebuk berwarna di antara sisi rotor dan dinding rumah. Setiap satu berada pada lejang berbeza.", bahagian: ["rotor", "rumah"] },
      { t: "Sedutan", d: "Kebuk yang melepasi port masuk membesar dan menyedut campuran.", bahagian: ["portMasuk"], perlahan: true },
      { t: "Mampatan & percikan", d: "Kebuk itu mengecil sambil bergerak ke arah palam pencucuh, dan dinyalakan ketika paling kecil.", bahagian: ["palam"], perlahan: true },
      { t: "Kuasa & ekzos", d: "Gas panas menolak sisi rotor, memutar aci eksentrik, kemudian keluar melalui port ekzos.", bahagian: ["aciEksentrik", "portEkzos"] }
    ],
    uji: [
      ["Berapa kebuk terbentuk di dalam enjin rotari?", ["Tiga", "Satu", "Dua", "Empat"], "Rotor tiga sisi membahagikan rumah kepada tiga kebuk."],
      ["Berapa kali aci eksentrik berputar bagi setiap pusingan rotor?", ["Tiga kali", "Sekali", "Dua kali", "Enam kali"], "Gear dalaman dan gear pegun memberi nisbah 3 : 1."],
      ["Apakah kelemahan biasa enjin rotari?", ["Kurang jimat bahan api dan kedap hujung mudah haus", "Terlalu berat", "Tidak boleh berputar laju", "Memerlukan injap yang banyak"], "Bentuk kebuk yang panjang dan kedap hujung menyebabkan kehilangan."]
    ]
  },
  {
    id: "karburetor", bab: "udara", tajuk: "Karburetor",
    adegan: { jenis: "karburetor", pendikit: 0.9 },
    cangkuk: "Sebelum penyuntik dan ECU, petrol dicampur dengan udara oleh karburetor: satu alat tanpa elektronik yang menggunakan aliran udara itu sendiri untuk menyedut petrol.",
    gambaran: [
      "Udara turun melalui laras karburetor yang mempunyai bahagian sempit di tengah, dipanggil venturi. Udara mesti bergerak lebih laju untuk melalui bahagian sempit itu, dan udara yang laju mempunyai tekanan lebih rendah.",
      "Petrol disimpan dalam mangkuk apung di sebelah laras pada tekanan udara biasa. Satu saluran membawa petrol dari mangkuk, melalui jet utama, ke muncung di tengah venturi. Perbezaan tekanan menolak petrol keluar dari muncung sebagai titisan halus.",
      "Pelampung dan injap jarum mengekalkan aras petrol dalam mangkuk. Apabila petrol digunakan, pelampung turun dan injap jarum terbuka; apabila aras naik semula, pelampung menutup injap itu, sama seperti injap tangki tandas.",
      "Ketika melahu, pendikit hampir tertutup dan aliran udara melalui venturi terlalu lemah, jadi petrol datang dari port melahu kecil di bawah pendikit. Ketika enjin sejuk, plat cekik di atas ditutup supaya campuran menjadi lebih kaya."
    ],
    rajah: [{ jenis: "jadual", selepas: 1, tajuk: "Bahagian sempit membuat kerja", kepala: ["Tempat", "Kelajuan udara", "Tekanan"], baris: [["Atas laras", "Perlahan", "Biasa"], ["Venturi", "Laju", "Rendah"], ["Atas petrol dalam mangkuk", "Pegun", "Biasa: menolak petrol ke muncung"]] }],
    fakta: "Karburetor masih digunakan pada enjin kecil seperti mesin rumput dan motosikal lama. Kereta moden menggunakan suntikan bahan api kerana lebih tepat dan bersih.",
    petunjuk: [["#2EB8CF", "Udara"], ["#FF9100", "Petrol"]],
    komponen: [
      ["laras", "Laras", "Saluran utama tempat udara mengalir ke enjin."],
      ["venturi", "Venturi", "Bahagian sempit yang melajukan udara dan menurunkan tekanan."],
      ["muncung", "Muncung utama", "Tempat petrol keluar ke dalam aliran udara di venturi."],
      ["jetUtama", "Jet utama", "Palam tembaga berlubang tepat yang menghadkan aliran petrol."],
      ["mangkukApung", "Mangkuk apung", "Menyimpan petrol pada aras yang tetap."],
      ["pelampung", "Pelampung", "Naik turun mengikut aras petrol."],
      ["injapJarum", "Injap jarum", "Dibuka dan ditutup oleh pelampung untuk mengisi semula mangkuk."],
      ["pendikit", "Plat pendikit", "Dipusing oleh pedal; mengawal jumlah campuran yang masuk."],
      ["cekik", "Plat cekik", "Ditutup ketika enjin sejuk untuk campuran yang lebih kaya."]
    ],
    langkah: [
      { t: "Udara melalui venturi", d: "Udara memecut di bahagian sempit. Tekanannya menurun.", pendikit: 1.2, bahagian: ["laras", "venturi"] },
      { t: "Petrol disedut", d: "Tekanan biasa di atas mangkuk menolak petrol melalui jet utama dan keluar dari muncung.", pendikit: 1.2, bahagian: ["jetUtama", "muncung", "mangkukApung"] },
      { t: "Pelampung mengisi semula", d: "Apabila aras turun, pelampung turun dan injap jarum terbuka untuk membenarkan petrol masuk.", pendikit: 1.4, bahagian: ["pelampung", "injapJarum"] },
      { t: "Melahu", d: "Pendikit hampir tertutup. Aliran melalui venturi terlalu lemah untuk muncung utama.", pendikit: 0.15, bahagian: ["pendikit"] },
      { t: "Cekik untuk enjin sejuk", d: "Plat cekik ditutup supaya sedutan enjin menarik lebih banyak petrol dari muncung.", pendikit: 0.4, cekik: true, bahagian: ["cekik"] }
    ],
    uji: [
      ["Kenapa udara di venturi bertekanan rendah?", ["Udara bergerak lebih laju di bahagian sempit", "Venturi dipanaskan", "Ada pam vakum", "Udara disejukkan"], "Udara yang lebih laju mempunyai tekanan lebih rendah (prinsip Bernoulli)."],
      ["Apakah fungsi pelampung?", ["Mengekalkan aras petrol dalam mangkuk", "Mengawal kelajuan enjin", "Menapis udara", "Menyalakan campuran"], "Pelampung membuka dan menutup injap jarum."],
      ["Bilakah plat cekik ditutup?", ["Ketika enjin sejuk", "Ketika memecut laju", "Ketika membrek", "Ketika enjin panas melahu"], "Petrol sejuk lambat meruap, jadi campuran perlu lebih kaya."]
    ]
  },
  {
    id: "distributor", bab: "penyalaan", tajuk: "Pengagih (distributor)",
    adegan: { jenis: "distributor" },
    cangkuk: "Sebelum ECU, satu alat mekanikal kecil yang dipanggil pengagih menentukan bila setiap palam pencucuh menyala dan menghantar voltan tinggi kepada palam yang betul.",
    gambaran: [
      "Litar primer bermula di bateri 12 V, melalui lilitan primer gegelung, kemudian ke suis kecil di dalam pengagih yang dipanggil titik sentuh (points). Ketika titik sentuh tertutup, arus mengalir dan membina medan magnet dalam gegelung.",
      "Aci pengagih diputar oleh enjin pada separuh kelajuan aci engkol. Sesondol pada aci itu mempunyai empat bonjolan, satu untuk setiap silinder. Setiap bonjolan menolak titik sentuh terbuka.",
      "Apabila titik sentuh terbuka, arus terputus dan medan magnet runtuh. Lilitan sekunder yang mempunyai ribuan lilitan dawai halus menghasilkan sekitar 20,000 volt. Kondenser menyerap percikan kecil di titik sentuh supaya ia tidak cepat terbakar.",
      "Voltan tinggi mengalir ke tengah penutup pengagih. Pemutar di bawahnya berputar dan menghala kepada satu daripada empat menara, jadi voltan dihantar melalui wayar voltan tinggi ke palam yang betul, mengikut susunan 1-3-4-2."
    ],
    rajah: [{ jenis: "langkah", selepas: 2, tajuk: "Satu suku pusingan pengagih", item: [["Titik sentuh tutup", "arus primer membina"], ["Bonjolan sesondol", "menolak titik terbuka"], ["Medan runtuh", "≈ 20,000 V"], ["Pemutar", "menghala ke menara"], ["Palam", "memercik"]] }],
    fakta: "Titik sentuh haus dan perlu dilaraskan, sebab itu sistem ini digantikan oleh penyalaan elektronik yang menggunakan sensor dan transistor.",
    amaran: "Jangan sentuh wayar voltan tinggi atau penutup pengagih ketika enjin hidup.",
    petunjuk: [["#00B7CD", "Arus primer 12 V"], ["#DF301C", "Voltan tinggi"]],
    komponen: [
      ["bateri", "Bateri 12 V", "Membekalkan arus kepada litar primer."],
      ["gegelung", "Gegelung penyalaan", "Lilitan primer (biru) dan sekunder (tembaga) menaikkan voltan."],
      ["aciPengagih", "Aci & badan pengagih", "Diputar oleh enjin pada separuh kelajuan aci engkol."],
      ["sesondolPengagih", "Sesondol empat bonjolan", "Membuka titik sentuh empat kali setiap pusingan."],
      ["titikSentuh", "Titik sentuh", "Suis mekanikal yang memutuskan arus primer."],
      ["kondenser", "Kondenser", "Menyerap percikan pada titik sentuh dan membantu medan runtuh dengan cepat."],
      ["penutup", "Penutup pengagih", "Mempunyai menara tengah dan empat menara ke palam."],
      ["pemutar", "Pemutar", "Berputar dan menghala voltan ke menara yang betul."],
      ["wayarHT", "Wayar voltan tinggi", "Membawa voltan tinggi ke setiap palam."],
      ["palam", "Palam pencucuh", "Menyala mengikut susunan 1-3-4-2."]
    ],
    langkah: [
      { t: "Titik sentuh tertutup", d: "Arus 12 V mengalir melalui lilitan primer dan titik sentuh, membina medan magnet.", bahagian: ["bateri", "gegelung", "titikSentuh"], perlahan: true },
      { t: "Bonjolan membuka titik", d: "Sesondol berputar dan bonjolannya menolak titik sentuh terbuka. Arus terputus.", bahagian: ["sesondolPengagih", "titikSentuh", "kondenser"], perlahan: true },
      { t: "Voltan tinggi diagihkan", d: "Medan runtuh, voltan tinggi mengalir ke penutup, dan pemutar menghantarnya ke menara yang dihalanya.", bahagian: ["penutup", "pemutar", "wayarHT"], perlahan: true },
      { t: "Susunan 1-3-4-2", d: "Pemutar melalui menara mengikut susunan 1, 3, 4, 2, jadi palam menyala bergilir dengan jarak yang sama.", bahagian: ["palam", "pemutar"] }
    ],
    uji: [
      ["Apakah yang memutuskan arus primer dalam sistem pengagih lama?", ["Titik sentuh", "Pemutar", "Palam pencucuh", "Alternator"], "Bonjolan sesondol menolak titik sentuh terbuka."],
      ["Aci pengagih berputar pada kelajuan…", ["Separuh kelajuan aci engkol", "Sama dengan aci engkol", "Dua kali aci engkol", "Tidak berputar"], "Setiap palam menyala sekali dalam dua pusingan engkol."],
      ["Apakah fungsi pemutar?", ["Menghantar voltan tinggi ke menara palam yang betul", "Mengecas bateri", "Menyejukkan gegelung", "Mengukur kelajuan"], "Pemutar berputar dan menghala kepada setiap menara bergilir."]
    ]
  },
  {
    id: "penukartork", bab: "transmisi", tajuk: "Penukar tork",
    adegan: { jenis: "penukarTork", mod: "memecut" },
    cangkuk: "Kereta automatik boleh berhenti di lampu isyarat dalam gear D tanpa enjin mati. Ini kerana enjin dan kotak gear disambung oleh minyak, bukan klac geseran.",
    gambaran: [
      "Penukar tork berbentuk seperti donat yang dipenuhi minyak transmisi. Di dalamnya ada pendesak (pam) yang diikat pada enjin, dan turbin yang diikat pada aci input kotak gear.",
      "Pendesak melontar minyak ke arah bilah turbin, dan minyak itu menolak turbin supaya berputar. Ketika kereta berhenti, turbin pegun sementara pendesak terus berputar; minyak hanya berpusar.",
      "Stator di tengah membelokkan minyak yang kembali dari turbin supaya ia membantu pendesak, bukan melawannya. Ketika memecut dari keadaan berhenti, ini menggandakan tork, biasanya hingga sekitar dua kali.",
      "Apabila kelajuan turbin hampir sama dengan pendesak, stator berputar bebas pada klac satu halanya. Banyak penukar tork moden mempunyai klac kunci yang mengunci turbin pada enjin ketika kelajuan malar, supaya tiada tenaga hilang melalui gelinciran."
    ],
    rajah: [{ jenis: "jadual", selepas: 2, tajuk: "Tiga keadaan", kepala: ["Keadaan", "Turbin", "Stator", "Tork"], baris: [["Berhenti dalam D", "Pegun", "Dikunci", "Paling tinggi (tergelincir sepenuhnya)"], ["Memecut", "Lebih perlahan daripada pendesak", "Dikunci", "Digandakan"], ["Kelajuan malar", "Hampir sama", "Berputar bebas", "≈ 1 : 1"]] }],
    fakta: "Ketika kereta berhenti dalam gear D, enjin masih bekerja menolak minyak. Itu sebab kereta automatik bergerak perlahan (creep) apabila brek dilepaskan.",
    petunjuk: [["#FFC83D", "Pendesak"], ["#00B7CD", "Turbin"], ["#FF6A00", "Aliran minyak"]],
    komponen: [
      ["penutup", "Penutup & plat lentur", "Diikat pada aci engkol; memutar pendesak."],
      ["pendesak", "Pendesak (pam)", "Melontar minyak ke turbin."],
      ["turbin", "Turbin", "Diputar oleh minyak; diikat pada aci input kotak gear."],
      ["stator", "Stator", "Membelokkan minyak kembali ke pendesak; mempunyai klac satu hala."],
      ["klacKunci", "Klac kunci", "Mengunci turbin pada penutup ketika kelajuan malar."],
      ["aciInput", "Aci input", "Membawa putaran turbin ke kotak gear."]
    ],
    langkah: [
      { t: "Berhenti dalam D", d: "Pendesak berputar bersama enjin, tetapi turbin pegun kerana brek ditekan. Minyak berpusar kuat.", mod: "berhenti", bahagian: ["pendesak", "turbin"] },
      { t: "Memecut: tork digandakan", d: "Turbin mula berputar. Stator dikunci dan menghala semula minyak untuk membantu pendesak.", mod: "memecut", bahagian: ["stator", "turbin"] },
      { t: "Kelajuan malar", d: "Turbin hampir sama laju dengan pendesak. Stator berputar bebas.", mod: "pelayaran", bahagian: ["stator"] },
      { t: "Klac kunci", d: "Klac kunci mengunci turbin pada penutup. Tiada gelinciran, jadi lebih jimat.", mod: "kunci", bahagian: ["klacKunci", "penutup"] }
    ],
    uji: [
      ["Apakah yang menyambung enjin dengan kotak gear dalam penukar tork?", ["Minyak transmisi", "Klac geseran kering", "Rantai", "Tali sawat"], "Pendesak melontar minyak yang memutar turbin."],
      ["Apakah fungsi stator?", ["Menghala semula minyak untuk menggandakan tork", "Mengunci roda", "Menyejukkan enjin", "Menukar gear"], "Stator membelokkan minyak yang kembali supaya membantu pendesak."],
      ["Bilakah klac kunci digunakan?", ["Ketika kelajuan malar", "Ketika berhenti", "Ketika mengundur", "Ketika enjin dihidupkan"], "Mengunci menghapuskan gelinciran ketika memandu stabil."]
    ]
  },
  {
    id: "dct", bab: "transmisi", tajuk: "Transmisi klac berkembar (DCT)",
    adegan: { jenis: "dct", gear: 1 },
    cangkuk: "Transmisi klac berkembar menukar gear dalam sekelip mata tanpa memutuskan kuasa. Rahsianya: gear seterusnya sudah dipilih sebelum ditukar.",
    gambaran: [
      "DCT seperti dua kotak gear manual dalam satu rumah. Satu aci input (aci dalam) membawa gear ganjil 1, 3 dan 5. Satu lagi aci input berongga (aci luar) mengelilinginya dan membawa gear genap 2 dan 4.",
      "Setiap aci input mempunyai klacnya sendiri: K1 untuk gear ganjil dan K2 untuk gear genap. Komputer transmisi mengawal kedua-dua klac dan penyegerak, jadi pemandu tidak menekan pedal klac.",
      "Ketika memandu dalam gear 1 melalui K1, penyegerak pada aci luar sudah memilih gear 2, tetapi K2 masih terbuka. Untuk menukar gear, K1 dilepaskan sambil K2 bertaut pada masa yang sama. Kuasa beralih dari satu aci ke aci lain hampir tanpa putus.",
      "Kemudian gear 3 dipilih pada aci dalam yang kini bebas, sedia untuk pertukaran seterusnya. Proton X50 dan X70 menggunakan DCT 7 kelajuan."
    ],
    fakta: "Dalam kesesakan dan di bukit, elakkan menahan kereta DCT dengan pedal minyak. Gunakan brek, kerana klac yang menggelincir lama akan menjadi panas.",
    petunjuk: [["#FF9100", "Gear & klac yang sedang memacu"], ["#00B7CD", "Gear yang sudah sedia"]],
    komponen: [
      ["klacGanjil", "Klac K1 (ganjil)", "Memacu aci dalam untuk gear 1, 3 dan 5."],
      ["klacGenap", "Klac K2 (genap)", "Memacu aci luar untuk gear 2 dan 4."],
      ["aciDalam", "Aci input dalam", "Aci padu yang membawa gear ganjil."],
      ["aciLuar", "Aci input luar", "Aci berongga yang mengelilingi aci dalam dan membawa gear genap."],
      ["gearGanjil", "Gear ganjil", "Pasangan gear 1, 3 dan 5."],
      ["gearGenap", "Gear genap", "Pasangan gear 2 dan 4."],
      ["penyegerak", "Penyegerak", "Memilih gear lebih awal pada aci yang tidak sedang memacu."],
      ["aciOutput", "Aci output", "Menerima putaran daripada gear yang sedang memacu."]
    ],
    langkah: [
      { t: "Gear 1, gear 2 sedia", d: "K1 bertaut dan memacu gear 1. Penyegerak pada aci luar sudah memilih gear 2.", gear: 1, bahagian: ["klacGanjil", "gearGanjil", "penyegerak"] },
      { t: "Tukar ke gear 2", d: "K1 dilepaskan sambil K2 bertaut. Kuasa beralih ke aci luar dan gear 2 tanpa putus.", gear: 2, perlahan: true, bahagian: ["klacGanjil", "klacGenap"] },
      { t: "Gear 2, gear 3 sedia", d: "Kini aci dalam bebas, jadi penyegerak memilih gear 3 lebih awal.", gear: 2, bahagian: ["gearGenap", "penyegerak"] },
      { t: "Tukar ke gear 3", d: "K2 dilepaskan sambil K1 bertaut semula. Proses ini berulang untuk setiap gear.", gear: 3, perlahan: true, bahagian: ["klacGanjil", "gearGanjil"] }
    ],
    uji: [
      ["Kenapa DCT boleh menukar gear dengan sangat cepat?", ["Gear seterusnya sudah dipilih pada aci yang satu lagi", "Ia tidak mempunyai gear", "Ia menggunakan minyak sahaja", "Pemandu menekan klac dengan cepat"], "Pertukaran hanya melibatkan menukar klac yang bertaut."],
      ["Gear manakah dibawa oleh aci dalam dalam model ini?", ["Gear ganjil 1, 3 dan 5", "Gear genap 2 dan 4", "Gear undur sahaja", "Semua gear"], "Gear ganjil pada aci dalam, gear genap pada aci luar."],
      ["Ketika menukar gear dalam DCT…", ["Satu klac dilepaskan sambil satu lagi bertaut", "Kedua-dua klac dilepaskan lama", "Enjin dimatikan seketika", "Penukar tork dikunci"], "Pertindihan kedua-dua klac mengekalkan aliran kuasa."]
    ]
  },
  {
    id: "lsd", bab: "pacuan", tajuk: "Pembeza gelinciran terhad (LSD)",
    adegan: { jenis: "pembeza", lsd: true },
    cangkuk: "Pembeza biasa menghantar putaran ke roda yang paling mudah berputar. Jika satu roda di atas lumpur, kereta boleh tersekat. LSD mengehadkan perbezaan itu.",
    gambaran: [
      "LSD jenis plat mempunyai pek klac di antara gear sisi dan pembawa. Plat geseran ini ditekan oleh spring dan oleh daya daripada gear, jadi ia menentang gear sisi daripada berputar terlalu berbeza daripada pembawa.",
      "Ketika membelok biasa, perbezaan kelajuan kecil, dan pek klac menggelincir sedikit untuk membenarkan roda luar berputar lebih laju.",
      "Jika satu roda mula berputar laju di atas permukaan licin, pek klac menahan perbezaan itu. Sebahagian besar tork dihantar ke roda yang masih mencengkam, jadi kenderaan boleh bergerak.",
      "Ada juga LSD jenis gear heliks (seperti Torsen) dan kunci pembeza yang mengunci kedua-dua roda sepenuhnya untuk kegunaan luar jalan."
    ],
    fakta: "Bandingkan dengan pelajaran Pembeza: pada langkah 'Satu roda tergelincir', roda licin berputar dua kali laju. Dengan LSD, perbezaannya jauh lebih kecil.",
    petunjuk: [["#C9A27A", "Plat geseran"], ["#FF6A00", "Pek klac menahan"]],
    komponen: [
      ["pinionPacu", "Pinion pacu", "Memutar gear mahkota."],
      ["gearMahkota", "Gear mahkota", "Diikat pada pembawa."],
      ["pembawaPembeza", "Pembawa pembeza", "Memegang gear labah dan pek klac."],
      ["gearLabah", "Gear labah", "Membenarkan perbezaan kelajuan roda."],
      ["gearSisi", "Gear sisi", "Disambung kepada aci gandar."],
      ["pekKlac", "Pek klac", "Plat geseran yang mengehadkan perbezaan kelajuan antara roda."],
      ["roda", "Roda", "Bandingkan tanda oren untuk melihat kelajuan."]
    ],
    langkah: [
      { t: "Jalan lurus", d: "Kedua-dua roda sama laju. Pek klac tidak menggelincir.", bahagian: ["pembawaPembeza", "pekKlac"] },
      { t: "Membelok", d: "Roda luar lebih laju. Pek klac menggelincir sedikit untuk membenarkannya.", belok: "kiri", bahagian: ["pekKlac", "gearLabah"] },
      { t: "Satu roda di atas lumpur", d: "Roda licin cuba berputar laju, tetapi pek klac menahan dan menghantar tork ke roda yang mencengkam.", belok: "licin", bahagian: ["pekKlac", "roda"] }
    ],
    uji: [
      ["Apakah masalah yang diatasi oleh LSD?", ["Roda licin mengambil semua putaran", "Enjin terlalu panas", "Stereng terlalu berat", "Brek terkunci"], "LSD mengehadkan perbezaan kelajuan supaya tork sampai ke roda yang mencengkam."],
      ["Dalam LSD jenis plat, apakah yang mengehadkan perbezaan kelajuan?", ["Pek klac geseran", "Penukar tork", "Gear undur", "Sensor ABS"], "Plat geseran menentang gelinciran antara gear sisi dan pembawa."],
      ["Ketika membelok biasa, LSD…", ["Masih membenarkan roda luar lebih laju", "Mengunci kedua-dua roda", "Mematikan enjin", "Menghentikan roda dalam"], "Pek klac menggelincir sedikit apabila perbezaannya kecil."]
    ]
  },
  {
    id: "empatroda", bab: "pacuan", tajuk: "Pacuan empat roda (4WD)",
    adegan: { jenis: "empatRoda", mod: "2H" },
    cangkuk: "Pikap seperti Toyota Hilux boleh memilih sama ada memacu roda belakang sahaja atau keempat-empat roda. Tuil kecil di sebelah tuil gear membuat pilihan itu.",
    gambaran: [
      "Di belakang kotak gear terdapat kotak pindah (transfer case). Ia mempunyai satu output ke aci pacuan belakang dan satu output ke aci pacuan hadapan, biasanya dipacu oleh rantai.",
      "Dalam mod 2H, hanya aci belakang dipacu. Ini paling jimat dan sesuai untuk jalan biasa. Dalam mod 4H, kotak pindah mengunci aci hadapan pada aci belakang, jadi keempat-empat roda dipacu untuk jalan licin seperti lumpur atau pasir.",
      "Mod 4L menggunakan set gear tambahan dalam kotak pindah untuk mengurangkan kelajuan dan menggandakan tork, kira-kira 2.5 kali. Ia digunakan untuk mendaki bukit curam atau keluar dari lumpur dengan perlahan.",
      "Sistem separuh masa (part-time) tidak mempunyai pembeza tengah. Aci hadapan dan belakang dikunci bersama, jadi mod 4H dan 4L tidak patut digunakan di atas jalan berturap yang kering."
    ],
    rajah: [{ jenis: "jadual", selepas: 2, tajuk: "Memilih mod", kepala: ["Mod", "Roda dipacu", "Gunakan untuk"], baris: [["2H", "Belakang", "Jalan biasa"], ["4H", "Keempat-empat", "Jalan licin: lumpur, pasir, kerikil"], ["4L", "Keempat-empat, gear rendah", "Mendaki curam, keluar dari tersekat"]] }],
    amaran: "Jangan gunakan 4H atau 4L pada sistem separuh masa di atas jalan kering berturap. Roda hadapan dan belakang tidak boleh berputar pada kelajuan berbeza ketika membelok, dan tekanan dalam pacuan boleh merosakkannya.",
    petunjuk: [["#FF9100", "Tanda putaran aci"]],
    komponen: [
      ["enjin", "Enjin", "Menghasilkan kuasa."],
      ["kotakGear", "Kotak gear", "Memilih nisbah gear seperti biasa."],
      ["kotakPindah", "Kotak pindah", "Membahagi kuasa ke aci hadapan dan belakang; ada julat tinggi dan rendah."],
      ["aciBelakang", "Aci pacuan belakang", "Sentiasa dipacu."],
      ["aciHadapan", "Aci pacuan hadapan", "Hanya dipacu dalam 4H dan 4L."],
      ["pembezaBelakang", "Pembeza belakang", "Di dalam gandar hidup belakang."],
      ["pembezaHadapan", "Pembeza hadapan", "Memacu roda hadapan melalui aci dengan sendi CV."],
      ["roda", "Roda", "Empat roda; perhatikan tanda oren."]
    ],
    langkah: [
      { t: "2H: pacuan belakang", d: "Hanya aci belakang berputar. Aci hadapan tidak dipacu.", mod: "2H", bahagian: ["aciBelakang", "pembezaBelakang"] },
      { t: "4H: empat roda", d: "Kotak pindah mengunci aci hadapan. Kedua-dua aci berputar sama laju.", mod: "4H", bahagian: ["kotakPindah", "aciHadapan", "pembezaHadapan"] },
      { t: "4L: julat rendah", d: "Gear rendah dalam kotak pindah. Roda berputar lebih perlahan dengan tork yang lebih tinggi.", mod: "4L", bahagian: ["kotakPindah", "roda"] }
    ],
    uji: [
      ["Komponen manakah memilih 2H atau 4H?", ["Kotak pindah", "Pembeza belakang", "Klac", "Penukar tork"], "Kotak pindah menyambung atau memutuskan output ke aci hadapan."],
      ["Bilakah mod 4L sesuai digunakan?", ["Mendaki bukit curam atau keluar dari lumpur", "Memandu laju di lebuh raya", "Meletak kereta di bandar", "Menjimatkan bahan api"], "4L memberi tork tinggi pada kelajuan rendah."],
      ["Kenapa 4H tidak patut digunakan di jalan kering berturap pada sistem separuh masa?", ["Tiada pembeza tengah, jadi pacuan tertekan ketika membelok", "Enjin akan mati", "Brek tidak berfungsi", "Tayar akan kempis"], "Roda hadapan dan belakang perlu berputar pada kelajuan berbeza ketika membelok."]
    ]
  },
  {
    id: "bebola", bab: "stereng", tajuk: "Stereng bebola beredar",
    adegan: { jenis: "bebolaBeredar" },
    cangkuk: "Sebelum rak dan pinion menjadi biasa, kebanyakan kenderaan menggunakan kotak stereng bebola beredar. Ia masih digunakan pada lori dan sesetengah kenderaan berat.",
    gambaran: [
      "Aci stereng berakhir dengan cacing, iaitu skru panjang dengan alur heliks. Di sekeliling cacing ada nat bebola. Alur pada cacing dan nat dipenuhi bebola keluli.",
      "Apabila stereng dipusing, cacing berputar dan bebola bergolek di dalam alur, menolak nat ke hadapan atau ke belakang. Bebola yang sampai ke hujung nat kembali melalui tiub pengembali, jadi ia sentiasa beredar.",
      "Gigi pada bahagian bawah nat bertaut dengan gear sektor. Gear sektor berputar dan mengayun lengan pitman, yang menolak pautan ke roda.",
      "Bebola yang bergolek mengurangkan geseran dengan banyak berbanding skru yang menggelongsor terus pada nat, jadi stereng ringan walaupun beban roda berat."
    ],
    fakta: "Kotak stereng bebola beredar kuat dan tahan hentakan, sebab itu ia sesuai untuk lori dan kenderaan luar jalan dengan gandar hadapan yang berat.",
    petunjuk: [["#DF301C", "Bebola keluli"], ["#FFC83D", "Nat bebola"]],
    komponen: [
      ["rodaStereng", "Roda stereng", "Dipusing oleh pemandu."],
      ["aciStereng", "Aci stereng", "Membawa putaran ke cacing."],
      ["cacing", "Cacing", "Skru beralur heliks pada hujung aci stereng."],
      ["nutBebola", "Nat bebola", "Bergerak di sepanjang cacing; giginya memutar gear sektor."],
      ["bebola", "Bebola & tiub pengembali", "Bebola keluli yang bergolek dalam alur dan kembali melalui tiub."],
      ["gearSektor", "Gear sektor", "Diputar oleh nat; memutar aci lengan pitman."],
      ["lenganPitman", "Lengan pitman & pautan", "Mengayun dan menolak pautan ke roda."],
      ["kotakStereng", "Kotak stereng", "Rumah berisi minyak yang memegang semua komponen."]
    ],
    langkah: [
      { t: "Pusing stereng", d: "Aci stereng memutar cacing.", arah: "kiri", bahagian: ["rodaStereng", "aciStereng", "cacing"] },
      { t: "Bebola menolak nat", d: "Bebola bergolek dalam alur dan menolak nat di sepanjang cacing. Bebola kembali melalui tiub.", arah: "kiri", perlahan: true, bahagian: ["bebola", "nutBebola"] },
      { t: "Gear sektor & lengan pitman", d: "Nat memutar gear sektor, yang mengayun lengan pitman dan menolak pautan.", arah: "kanan", bahagian: ["gearSektor", "lenganPitman"] }
    ],
    uji: [
      ["Kenapa bebola digunakan di antara cacing dan nat?", ["Untuk mengurangkan geseran", "Untuk menambah berat", "Untuk menyejukkan minyak", "Untuk mengukur sudut"], "Bebola bergolek, jadi geseran jauh lebih kecil."],
      ["Ke manakah bebola pergi selepas sampai ke hujung nat?", ["Kembali melalui tiub pengembali", "Keluar dari kotak stereng", "Ke dalam enjin", "Ke tayar"], "Bebola beredar dalam satu laluan tertutup."],
      ["Apakah yang diayun oleh gear sektor?", ["Lengan pitman", "Rak", "Pinion", "Aci sesondol"], "Gear sektor dan lengan pitman berada pada aci yang sama."]
    ]
  },
  {
    id: "hadapan", bab: "suspensi", tajuk: "Suspensi hadapan (wishbone berkembar)",
    adegan: { jenis: "wishbone" },
    cangkuk: "Suspensi hadapan mesti membenarkan roda naik turun sambil memastikan tayar kekal rata di atas jalan. Wishbone berkembar menggunakan dua lengan berbentuk A untuk mengawal roda.",
    gambaran: [
      "Lengan atas dan lengan bawah dipasang pada rangka dengan pangsi bergetah, dan pada buku stereng dengan sendi bebola. Buku stereng memegang hab roda dan berpusing ketika stereng dipusing.",
      "Spring gegelung dan penyerap hentak (coil-over) dipasang di antara lengan bawah dan rangka. Ia menyokong berat dan meredam lantunan.",
      "Lengan atas biasanya lebih pendek daripada lengan bawah. Apabila roda naik, bahagian atas roda ditarik sedikit ke dalam, jadi camber menjadi lebih negatif. Ini membantu tayar luar kekal rata ketika badan kereta condong semasa membelok.",
      "Susunan ini digunakan pada roda hadapan pikap seperti Toyota Hilux dan Isuzu D-Max, kerana kuat dan memberi kawalan sudut roda yang baik."
    ],
    fakta: "Lihat lencana pada model: nilai camber berubah apabila roda naik dan turun.",
    petunjuk: [["#DF301C", "Spring"], ["#FF9100", "Sendi bebola"]],
    komponen: [
      ["rangka", "Rangka", "Tempat lengan dan spring dipasang."],
      ["lenganAtas", "Lengan atas", "Lengan berbentuk A yang lebih pendek."],
      ["lenganBawah", "Lengan bawah", "Lengan berbentuk A yang lebih panjang; menyokong spring."],
      ["sendiBebola", "Sendi bebola", "Menyambung lengan kepada buku stereng."],
      ["buku", "Buku stereng", "Memegang hab roda; berpusing pada sendi bebola."],
      ["springPenyerap", "Spring & penyerap hentak", "Menyokong berat dan meredam lantunan."],
      ["roda", "Roda", "Perhatikan sudutnya berubah sedikit ketika melantun."]
    ],
    langkah: [
      { t: "Dua lengan", d: "Lengan atas dan lengan bawah mengawal kedudukan buku stereng dan roda.", bahagian: ["lenganAtas", "lenganBawah", "sendiBebola"] },
      { t: "Roda melantun", d: "Roda naik turun. Kedua-dua lengan berayun dan spring termampat.", lantun: true, bahagian: ["springPenyerap", "lenganBawah"] },
      { t: "Perubahan camber", d: "Kerana lengan atas lebih pendek, bahagian atas roda bergerak ke dalam apabila roda naik.", lantun: true, perlahan: true, bahagian: ["lenganAtas", "buku", "roda"] }
    ],
    uji: [
      ["Berapa lengan kawalan dalam suspensi wishbone berkembar?", ["Dua", "Satu", "Tiga", "Tiada"], "Satu lengan atas dan satu lengan bawah."],
      ["Kenapa lengan atas dibuat lebih pendek?", ["Supaya camber menjadi lebih negatif apabila roda naik", "Supaya lebih ringan sahaja", "Supaya roda tidak berputar", "Supaya brek lebih kuat"], "Panjang berbeza mengubah sudut roda ketika melantun."],
      ["Apakah yang menyambung lengan kepada buku stereng?", ["Sendi bebola", "Tali sawat", "Rantai", "Gear sektor"], "Sendi bebola membenarkan buku berpusing dan bergerak."]
    ]
  },
  {
    id: "gandarhidup", bab: "suspensi", tajuk: "Gandar hidup belakang",
    adegan: { jenis: "gandarHidup" },
    cangkuk: "Di belakang pikap, roda kiri dan kanan disambung oleh satu gandar keras yang membawa pembeza dan aci gandar. Ia ringkas, kuat dan boleh membawa beban berat.",
    gambaran: [
      "Gandar hidup ialah tiub keluli yang mengandungi pembeza dan aci gandar. Ia dipanggil 'hidup' kerana ia memacu roda, bukan sekadar memegangnya.",
      "Gandar diikat dengan bolt U di atas spring daun. Spring daun ialah beberapa kepingan keluli melengkung yang disusun bertindih. Apabila termampat, kepingan melentur dan menjadi lebih rata.",
      "Hujung hadapan spring dipasang terus pada rangka, manakala hujung belakang dipasang melalui belenggu (shackle) yang boleh berayun, kerana spring menjadi lebih panjang apabila diratakan.",
      "Kerana kedua-dua roda disambung pada satu gandar, apabila satu roda naik bonggol, seluruh gandar condong dan roda yang satu lagi turut terjejas. Ini kurang selesa berbanding suspensi bebas, tetapi sangat kuat untuk beban."
    ],
    fakta: "Lebih banyak kepingan spring daun bermakna spring lebih keras dan boleh membawa beban lebih berat, sebab itu pikap kosong terasa melantun di belakang.",
    petunjuk: [["#FF9100", "Aci gandar & belenggu"]],
    komponen: [
      ["rumahGandar", "Rumah gandar", "Tiub keluli yang memegang pembeza dan aci gandar."],
      ["pembeza", "Pembeza", "Di tengah gandar; menerima aci pacuan."],
      ["aciGandar", "Aci gandar", "Membawa putaran dari pembeza ke roda."],
      ["springDaun", "Spring daun", "Kepingan keluli melengkung yang menyokong gandar."],
      ["belenggu", "Belenggu (shackle)", "Pautan berayun yang membenarkan spring memanjang."],
      ["penyerapHentak", "Penyerap hentak", "Meredam lantunan gandar."],
      ["rangka", "Rangka", "Badan kenderaan disokong di atas spring."],
      ["aciPacuan", "Aci pacuan", "Dari kotak gear ke pembeza."],
      ["roda", "Roda belakang", "Disambung keras melalui gandar."]
    ],
    langkah: [
      { t: "Satu gandar keras", d: "Roda kiri, roda kanan dan pembeza disambung oleh satu rumah gandar.", bahagian: ["rumahGandar", "pembeza", "aciGandar"] },
      { t: "Kedua-dua roda melantun", d: "Apabila kedua-dua roda naik, kedua-dua spring daun termampat dan belenggu berayun.", mod: "dua", bahagian: ["springDaun", "belenggu"] },
      { t: "Satu roda naik", d: "Apabila hanya satu roda naik bonggol, seluruh gandar condong dan roda yang satu lagi turut terjejas.", mod: "satu", perlahan: true, bahagian: ["rumahGandar", "roda"] }
    ],
    uji: [
      ["Kenapa gandar ini dipanggil 'gandar hidup'?", ["Ia memacu roda", "Ia berputar keseluruhannya", "Ia tiada spring", "Ia diperbuat daripada getah"], "Gandar hidup mengandungi pembeza dan aci yang memacu roda."],
      ["Apakah fungsi belenggu spring daun?", ["Membenarkan spring memanjang ketika diratakan", "Menyejukkan gandar", "Mengunci pembeza", "Menyambung brek"], "Spring yang rata lebih panjang, jadi satu hujungnya perlu berayun."],
      ["Apakah kelemahan gandar hidup?", ["Satu roda yang melantun menjejaskan roda yang satu lagi", "Ia tidak boleh membawa beban", "Ia terlalu lemah", "Ia tiada pembeza"], "Kedua-dua roda disambung keras pada gandar yang sama."]
    ]
  }
]);
