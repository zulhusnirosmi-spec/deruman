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
├── src/worker.js           Worker: hidang laman + chatbot AI (/api/chat)
└── wrangler.jsonc          Konfigurasi Cloudflare (nama, assets, binding AI)
```

## Pemetaan kepada 5 elemen rubrik

| Elemen | Di mana dalam laman |
|---|---|
| Kecerdasan Buatan (AI) | Chatbot "Cikgu Enjin AI" (butang biru di setiap halaman). Mod AI sebenar melalui Cloudflare Workers AI; mod sandaran pangkalan pengetahuan jika fungsi AI tiada. |
| Gamifikasi | kuiz.html: 4 tahap berkunci, XP + bonus masa, 5 pangkat, 9 lencana, papan skor, cabaran "Teka bunyi enjin". |
| Mobile Learning | Reka bentuk responsif, boleh dipasang sebagai aplikasi (PWA), halaman yang pernah dibuka berfungsi luar talian. |
| OER | nota.html: 8 topik berlesen CC BY-SA 4.0, butang cetak/simpan PDF. |
| VR / AR | enjin.html#xr: enjin 3D Three.js; mod VR (WebXR, set kepala) dan AR (Chrome Android + ARCore). |

## Cara terbitkan ke Cloudflare (Workers + GitHub)

Projek ini ialah Cloudflare Worker dengan static assets:
- `public/` — fail laman web
- `src/worker.js` — menghidangkan laman dan mengendalikan `/api/chat` (Workers AI)
- `wrangler.jsonc` — nama projek `deruman`, folder assets dan binding `AI`

Langkah dashboard:
1. Workers & Pages → **Create application** → **Import a repository** → pilih akaun GitHub → pilih repo **deruman** → Next.
2. Project name: **deruman** (mesti sama dengan `name` dalam `wrangler.jsonc`).
3. Build command: kosongkan. Deploy command: `npx wrangler deploy` (lalai). Root directory: kosongkan.
4. **Create and deploy**. Laman live di `https://deruman.<subdomain>.workers.dev`.
5. Uji AI: buka `/api/chat` — sepatutnya `{"ok":true,"ai":true,...}`.

Setiap kali kod di GitHub (branch `main`) dikemas kini, Cloudflare akan deploy semula secara automatik.

### Kos (untuk laporan)
- Cloudflare Workers (static assets): pelan percuma.
- Workers AI: peruntukan percuma 10,000 Neurons sehari; melebihi had memerlukan pelan Workers Paid.
- Three.js, fon Barlow (Fontsource), Web Audio API, WebXR: sumber terbuka / percuma.

## Mengemas kini kandungan
- **Tambah kenderaan:** salin satu objek dalam `public/js/data.js` dan ubah nilainya.
  `badan` mesti salah satu: hatchback, sedan, suv, mpv, pikap, motosikal.
- **Rakaman bunyi sebenar:** letak fail (cth `public/audio/myvi.mp3`) dan isi `rakaman: "audio/myvi.mp3"`.
  Gunakan rakaman sendiri atau rakaman berlesen CC0 (cth dari Freesound) dan nyatakan sumbernya.
- **Tukar model AI:** edit senarai `MODELS` dalam `src/worker.js`.
- Selepas mengubah fail, naikkan versi `CACHE` dalam `public/sw.js` (cth `deruman-v2`) supaya pengguna dapat versi baharu.

## Penafian
Spesifikasi kenderaan ialah anggaran untuk tujuan pendidikan; semak brosur rasmi pengeluar.
Bunyi enjin dijana secara digital (Web Audio API) berdasarkan bilangan silinder dan rpm, bukan rakaman sebenar.

## Makmal enjin
`public/makmal.html` + `js/engine-lab.js`: simulasi skematik setiap model (3/4 silinder, turbo, diesel, motosikal, EV) dengan aliran bahan api, udara, ekzos dan minyak, serta tooltip komponen. Pautan terus: `makmal.html?m=myvi`.

## Garaj foto (halaman utama)

- `public/js/garaj-foto.js`: foto sebenar kenderaan (Wikimedia Commons) yang terurai menjadi zarah piksel di bawah kursor (hero) dan rak foto yang condong mengikut kursor. Kanvas 2D sahaja, tiada WebGL.
- Idea kesan zarah diilhamkan oleh [MengTo/Skills](https://github.com/MengTo/Skills) (`hover-particle-dissolve`, `3d-feature-objects`), lesen MIT.
- Foto dihidang melalui Worker (`/foto/<id>-960.jpg`) supaya kanvas boleh membaca pikselnya.

## Sumber spesifikasi

Angka enjin (cc, PS/kW, Nm) dalam `public/js/data.js` disemak dengan laman web atau brosur rasmi setiap pengeluar pada 17 Disember 2026. Setiap kenderaan ada medan `sumber` dengan pautan rujukan: Perodua (perodua.com.my), Proton (proton.com, emas.proton.com), Honda Malaysia (honda.com.my), UMW Toyota (toyota.com.my), Isuzu Malaysia (isuzu.net.my), BYD Malaysia (byd.com), Hong Leong Yamaha (yamaha-motor.com.my) dan Boon Siew Honda (boonsiewhonda.com.my). Foto Saga, X50, X70, S70 dan Hilux menunjukkan versi lebih awal kerana foto bebas lesen model terbaharu belum ada; kapsyen foto menyatakannya.
