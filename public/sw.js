/* Service worker Deruman: simpan halaman untuk kegunaan luar talian */
const CACHE = "deruman-v18";
const CORE = [
  "./", "index.html", "belajar.html", "css/belajar.css", "js/belajar-data.js", "js/belajar-adegan.js", "js/belajar.js", "kenderaan.html", "enjin.html", "makmal.html", "nota.html", "kuiz.html",
  "css/style.css", "css/ceria.css", "js/data.js", "js/silhouettes.js", "js/engine-audio.js", "js/gauge.js", "js/sim.js",
  "js/vehicles-ui.js", "js/app.js", "js/home.js", "js/garaj-foto.js", "js/kenderaan.js", "js/enjin.js", "js/engine-lab.js", "js/makmal.js", "js/glosari.js", "js/engine3d.js", "js/quiz.js",
  "manifest.webmanifest", "img/icon.svg", "img/icon-192.png", "img/icon-512.png"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== "GET" || u.pathname.startsWith("/api/")) return;
  if (u.origin !== self.location.origin && req.destination === "image") return; /* foto Wikimedia: biar pelayar urus terus */
  // Rangkaian dahulu, simpanan jika luar talian (termasuk fon & Three.js dari CDN)
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("index.html")))
  );
});
