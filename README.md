# Deruman — Platform Pembelajaran Automotif

Projek VTE3023 Teknologi dalam P&P TVET (UPSI). Laman web statik (HTML, CSS, JavaScript) tentang
jenis enjin, simulasi 4 lejang, kenderaan Malaysia, bunyi enjin, enjin 3D (VR/AR), nota OER dan kuiz.

## Struktur folder

```
deruman/
├── public/                 ← SEMUA fail laman web (inilah yang dimuat naik)
│   ├── index.html          Laman utama + studio bunyi
│   ├── kenderaan.html      Katalog kenderaan Malaysia + perbandingan bunyi
│   ├── enjin.html          Jenis enjin, simulasi 4 lejang, enjin 3D VR/AR
│   ├── nota.html           Nota OER (CC BY-SA 4.0), boleh dicetak ke PDF
│   ├── kuiz.html           Kuiz 4 tahap, XP, lencana, papan skor
│   ├── css/style.css
│   ├── js/                 data.js (data kenderaan), engine-audio.js (penjana bunyi), dll.
│   ├── img/                Ikon aplikasi
│   ├── manifest.webmanifest + sw.js   (PWA / m-learning luar talian)
│   └── _headers
├── functions/api/chat.js   Chatbot AI (Cloudflare Pages Function + Workers AI)
└── wrangler.toml           Konfigurasi Cloudflare (folder output + binding AI)
```

## Pemetaan kepada 5 elemen rubrik

| Elemen | Di mana dalam laman |
|---|---|
| Kecerdasan Buatan (AI) | Chatbot "Cikgu Enjin AI" (butang biru di setiap halaman). Mod AI sebenar melalui Cloudflare Workers AI; mod sandaran pangkalan pengetahuan jika fungsi AI tiada. |
| Gamifikasi | kuiz.html: 4 tahap berkunci, XP + bonus masa, 5 pangkat, 9 lencana, papan skor, cabaran "Teka bunyi enjin". |
| Mobile Learning | Reka bentuk responsif, boleh dipasang sebagai aplikasi (PWA), halaman yang pernah dibuka berfungsi luar talian. |
| OER | nota.html: 8 topik berlesen CC BY-SA 4.0, butang cetak/simpan PDF. |
| VR / AR | enjin.html#xr: enjin 3D Three.js; mod VR (WebXR, set kepala) dan AR (Chrome Android + ARCore). |

## Cara terbitkan ke Cloudflare

### Pilihan A — Paling pantas (drag & drop, tanpa AI sebenar)
1. Log masuk ke dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Upload assets** (drag and drop).
2. Namakan projek, cth `deruman`.
3. Seret **folder `public`** (atau zip kandungannya) dan tekan **Deploy**.
4. Laman siap di `https://deruman.pages.dev`.

Nota: muat naik drag & drop **tidak menyokong folder `functions`**, jadi chatbot akan berjalan dalam
"mod pangkalan pengetahuan" (masih berfungsi, tetapi bukan model AI).

### Pilihan B — Penuh dengan AI sebenar (disyorkan untuk markah AI penuh)
Cara 1: Wrangler (perlukan Node.js di komputer)
```bash
cd deruman
npx wrangler login
npx wrangler pages project create deruman      # sekali sahaja
npx wrangler pages deploy
```
Wrangler membaca `wrangler.toml`, memuat naik folder `public` dan fungsi `functions/api/chat.js`,
dan menyambung binding Workers AI bernama `AI`.

Cara 2: GitHub
1. Muat naik keseluruhan folder `deruman` ke repositori GitHub.
2. Cloudflare → Workers & Pages → Create → Pages → **Connect to Git** → pilih repositori.
3. Build command: (kosongkan). Build output directory: `public`.
4. Deploy. Fail `wrangler.toml` menetapkan binding AI secara automatik.
   Jika chatbot masih "mod luar talian", buka Settings → Bindings → tambah **Workers AI** dengan nama `AI`, kemudian deploy semula.

Uji AI: buka `https://<projek>.pages.dev/api/chat` — sepatutnya memaparkan `{"ok":true,...}`.

### Kos (untuk laporan)
- Cloudflare Pages: pelan percuma.
- Workers AI: peruntukan percuma 10,000 Neurons sehari; melebihi had memerlukan pelan Workers Paid.
- Three.js, fon Barlow (Fontsource), Web Audio API, WebXR: sumber terbuka / percuma.

## Mengemas kini kandungan
- **Tambah kenderaan:** salin satu objek dalam `public/js/data.js` dan ubah nilainya.
  `badan` mesti salah satu: hatchback, sedan, suv, mpv, pikap, motosikal.
- **Rakaman bunyi sebenar:** letak fail (cth `public/audio/myvi.mp3`) dan isi `rakaman: "audio/myvi.mp3"`.
  Gunakan rakaman sendiri atau rakaman berlesen CC0 (cth dari Freesound) dan nyatakan sumbernya.
- **Tukar model AI:** edit senarai `MODELS` dalam `functions/api/chat.js`.
- Selepas mengubah fail, naikkan versi `CACHE` dalam `public/sw.js` (cth `deruman-v2`) supaya pengguna dapat versi baharu.

## Penafian
Spesifikasi kenderaan ialah anggaran untuk tujuan pendidikan; semak brosur rasmi pengeluar.
Bunyi enjin dijana secara digital (Web Audio API) berdasarkan bilangan silinder dan rpm, bukan rakaman sebenar.
