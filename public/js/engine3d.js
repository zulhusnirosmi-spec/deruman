/* Enjin 3D 4 silinder sebaris dengan WebXR (VR & AR) — Three.js */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const host = document.getElementById("viewer");
const info = document.getElementById("part-info");
const status = document.getElementById("xr-status");

const PARTS = {
  blok: ["Blok silinder", "Badan utama enjin yang menempatkan silinder. Diperbuat daripada aluminium atau besi tuang, dengan saluran untuk bahan penyejuk dan minyak."],
  kepala: ["Kepala silinder", "Menutup bahagian atas silinder dan menempatkan injap, aci sesondol, palam pencucuh dan penyuntik."],
  omboh: ["Omboh", "Bergerak naik turun dalam silinder. Menerima tolakan daripada letupan dan memindahkannya ke rod penyambung."],
  rod: ["Rod penyambung", "Menghubungkan omboh dengan aci engkol, menukar gerakan salingan kepada putaran."],
  engkol: ["Aci engkol", "Aci berputar yang menerima daya daripada semua omboh. Engkolnya disusun 180° supaya penyalaan berlaku mengikut susunan 1-3-4-2."],
  roda: ["Roda tenaga", "Cakera berat yang menyimpan tenaga putaran untuk melicinkan gerakan antara letupan dan menyambung ke klac."],
  gas: ["Kebuk pembakaran", "Warna menunjukkan lejang: biru untuk sedutan dan mampatan, jingga untuk kuasa, kelabu untuk ekzos."],
  takung: ["Takung minyak", "Bekas minyak enjin di bahagian bawah. Pam minyak mengedarkan minyak ke seluruh enjin."]
};

const W = () => host.clientWidth, H = () => host.clientHeight;
status.textContent = "Memuatkan model 3D…";
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
} catch (e) {
  status.textContent = "Model 3D tidak dapat dipaparkan: pelayar atau peranti ini tidak menyokong WebGL. Cuba Chrome, Edge atau Safari terkini, dan pastikan pecutan perkakasan (hardware acceleration) dihidupkan.";
  document.getElementById("xr-vr").disabled = document.getElementById("xr-ar").disabled = true;
  throw e;
}
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
renderer.setSize(W(), H());
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.xr.enabled = true;
host.prepend(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W() / H(), 0.01, 50);
camera.position.set(0.75, 0.55, 0.95);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.12, 0); controls.enableDamping = true; controls.minDistance = 0.4; controls.maxDistance = 3;

scene.add(new THREE.HemisphereLight(0xf3f5f7, 0x1e2329, 1.4));
const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(1, 2, 1.5); scene.add(sun);
const rim = new THREE.DirectionalLight(0x8db8ec, 1.0); rim.position.set(-1.5, 0.5, -1); scene.add(rim);

const engine = new THREE.Group(); scene.add(engine);
const pickables = [];
const mat = {
  steel: new THREE.MeshStandardMaterial({ color: 0xc9d0d7, metalness: 0.85, roughness: 0.3 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x39424c, metalness: 0.6, roughness: 0.5 }),
  yellow: new THREE.MeshStandardMaterial({ color: 0xf2b705, metalness: 0.4, roughness: 0.4 }),
  block: new THREE.MeshStandardMaterial({ color: 0x8a949e, metalness: 0.5, roughness: 0.6, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
  head: new THREE.MeshStandardMaterial({ color: 0x0e4c92, metalness: 0.4, roughness: 0.5, transparent: true, opacity: 0.55 }),
  bore: new THREE.MeshStandardMaterial({ color: 0xa9b3bd, metalness: 0.7, roughness: 0.3, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })
};
function tag(mesh, part) { mesh.userData.part = part; pickables.push(mesh); return mesh; }

// Dimensi (meter)
const N = 4, PITCH = 0.12, BORE = 0.08, R = 0.045, L = 0.14, PH = 0.06;
const xs = [...Array(N)].map((_, i) => (i - (N - 1) / 2) * PITCH);
const deckY = R + L + PH / 2 + 0.03;   // atas silinder
const headBottom = deckY;

// Blok & silinder
const block = tag(new THREE.Mesh(new THREE.BoxGeometry(PITCH * N + 0.04, deckY + 0.06, 0.2), mat.block), "blok");
block.position.y = (deckY - 0.06) / 2; engine.add(block);
xs.forEach(x => { const c = tag(new THREE.Mesh(new THREE.CylinderGeometry(BORE / 2 + 0.004, BORE / 2 + 0.004, deckY - R - 0.02, 32, 1, true), mat.bore), "blok"); c.position.set(x, (deckY + R + 0.02) / 2, 0); engine.add(c); });

// Kepala silinder
const headGroup = new THREE.Group(); engine.add(headGroup);
const head = tag(new THREE.Mesh(new THREE.BoxGeometry(PITCH * N + 0.04, 0.07, 0.18), mat.head), "kepala");
head.position.y = deckY + 0.035; headGroup.add(head);
[-0.04, 0.04].forEach(z => { const cam = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, PITCH * N, 16), mat.steel), "kepala"); cam.rotation.z = Math.PI / 2; cam.position.set(0, deckY + 0.085, z); headGroup.add(cam); });
xs.forEach(x => { const plug = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 12), mat.yellow), "kepala"); plug.position.set(x, deckY + 0.09, 0); headGroup.add(plug); });

// Takung minyak
const sumpGroup = new THREE.Group(); engine.add(sumpGroup);
const sump = tag(new THREE.Mesh(new THREE.BoxGeometry(PITCH * N, 0.06, 0.18), mat.dark), "takung");
sump.position.y = -R - 0.09; sumpGroup.add(sump);

// Aci engkol (berputar pada paksi-x)
const crankGroup = new THREE.Group(); engine.add(crankGroup);
const main = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, PITCH * N + 0.08, 24), mat.steel), "engkol");
main.rotation.z = Math.PI / 2; crankGroup.add(main);
const PHASE = [0, Math.PI, Math.PI, 0]; // engkol silinder 1-4
xs.forEach((x, i) => {
  const s = PHASE[i] === 0 ? 1 : -1;
  const pin = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.04, 20), mat.yellow), "engkol");
  pin.rotation.z = Math.PI / 2; pin.position.set(x, s * R, 0); crankGroup.add(pin);
  [-1, 1].forEach(d => {
    const web = tag(new THREE.Mesh(new THREE.BoxGeometry(0.012, R + 0.06, 0.05), mat.steel), "engkol");
    web.position.set(x + d * 0.026, s * (R / 2 - 0.01), 0); crankGroup.add(web);
  });
});
const fly = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.025, 48), mat.dark), "roda");
fly.rotation.z = Math.PI / 2; fly.position.x = xs[N - 1] + PITCH / 2 + 0.05; crankGroup.add(fly);
const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.006, 8, 64), mat.yellow); ring.rotation.y = Math.PI / 2; ring.position.x = fly.position.x; crankGroup.add(ring);

// Omboh, rod dan gas
const pistons = [], rods = [], gases = [];
xs.forEach(x => {
  const p = tag(new THREE.Mesh(new THREE.CylinderGeometry(BORE / 2, BORE / 2, PH, 32), mat.steel), "omboh"); engine.add(p); pistons.push(p);
  const r = tag(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.012, 1, 12), mat.dark), "rod"); engine.add(r); rods.push(r);
  const gm = new THREE.MeshBasicMaterial({ color: 0x4a90d9, transparent: true, opacity: 0.5, depthWrite: false });
  const g = tag(new THREE.Mesh(new THREE.CylinderGeometry(BORE / 2 - 0.002, BORE / 2 - 0.002, 1, 32), gm), "gas"); engine.add(g); gases.push(g);
});
const FIRE_OFFSET = [0, 540, 180, 360]; // susunan 1-3-4-2 (darjah kitar 720°)
const UP = new THREE.Vector3(0, 1, 0), tmp = new THREE.Vector3();
const cBlue = new THREE.Color(0x4a90d9), cOrange = new THREE.Color(0xf28c28), cGrey = new THREE.Color(0x8c949c);

let theta = 0, spinning = true, explode = 0, explodeTarget = 0;
function pose() {
  crankGroup.rotation.x = theta;
  xs.forEach((x, i) => {
    const a = theta + PHASE[i];
    const pinY = R * Math.cos(a), pinZ = R * Math.sin(a);
    const py = pinY + Math.sqrt(L * L - pinZ * pinZ);
    const p = pistons[i]; p.position.set(x, py + PH / 2 - 0.012, 0);
    const from = new THREE.Vector3(x, pinY, pinZ), to = new THREE.Vector3(x, py, 0);
    tmp.subVectors(to, from); const len = tmp.length();
    const rod = rods[i]; rod.scale.set(1, len, 1); rod.position.copy(from).addScaledVector(tmp, 0.5);
    rod.quaternion.setFromUnitVectors(UP, tmp.normalize());
    const top = py + PH - 0.012, hb = headBottom + explode * 0.18;
    const g = gases[i]; const h = Math.max(0.002, hb - top); g.scale.set(1, h, 1); g.position.set(x, top + h / 2, 0);
    const cyc = ((theta * 180 / Math.PI) - FIRE_OFFSET[i] + 7200) % 720;
    const st = Math.floor(cyc / 180), k = (cyc % 180) / 180;
    if (st <= 1) { g.material.color.copy(cBlue); g.material.opacity = st === 0 ? 0.2 + k * 0.3 : 0.5 + k * 0.3; }
    else if (st === 2) { g.material.color.copy(cOrange).lerp(cGrey, k * 0.6); g.material.opacity = 0.9 - k * 0.3; }
    else { g.material.color.copy(cGrey); g.material.opacity = 0.5 - k * 0.35; }
  });
  headGroup.position.y = explode * 0.18;
  sumpGroup.position.y = -explode * 0.12;
  mat.block.opacity = 0.22 - explode * 0.17;
}

// Pemilihan komponen
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
let down = null;
renderer.domElement.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener("pointerup", e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
  const r = renderer.domElement.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const order = ["omboh", "rod", "engkol", "roda", "kepala", "takung", "gas", "blok"];
  const hits = ray.intersectObjects(pickables, false).map(h => h.object.userData.part);
  if (!hits.length) return;
  const part = order.find(p => hits.includes(p));
  info.innerHTML = `<b>${PARTS[part][0]}</b>${PARTS[part][1]}`;
});

// Kawalan
const btnSpin = document.getElementById("x-spin"), btnEx = document.getElementById("x-explode");
btnSpin.onclick = () => { spinning = !spinning; btnSpin.setAttribute("aria-pressed", spinning); btnSpin.textContent = spinning ? "Jeda enjin" : "Hidupkan enjin"; };
btnEx.onclick = () => { explodeTarget = explodeTarget ? 0 : 1; btnEx.setAttribute("aria-pressed", !!explodeTarget); btnEx.textContent = explodeTarget ? "Paparan dipasang" : "Paparan terurai"; };

// Gelung
let last = performance.now();
function frame(now) {
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
  if (spinning) theta += dt * (renderer.xr.isPresenting ? 6 : 3.2);
  explode += (explodeTarget - explode) * Math.min(1, dt * 5);
  pose();
  if (!renderer.xr.isPresenting) controls.update();
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(frame);

new ResizeObserver(() => { if (renderer.xr.isPresenting) return; camera.aspect = W() / H(); camera.updateProjectionMatrix(); renderer.setSize(W(), H()); }).observe(host);

/* ---------------- WebXR ---------------- */
const btnVR = document.getElementById("xr-vr"), btnAR = document.getElementById("xr-ar");
let session = null;
const overlay = document.createElement("div");
overlay.id = "ar-overlay";
overlay.style.cssText = "display:none;position:fixed;inset:0;pointer-events:none";
overlay.innerHTML = '<button class="btn btn-primary" style="position:absolute;left:50%;bottom:28px;transform:translateX(-50%);pointer-events:auto">Keluar AR</button>';
document.body.appendChild(overlay);
overlay.querySelector("button").addEventListener("click", () => session && session.end());
const floor = new THREE.Mesh(new THREE.CircleGeometry(1.2, 48), new THREE.MeshStandardMaterial({ color: 0x2a3139, roughness: 0.9 }));
floor.rotation.x = -Math.PI / 2; floor.visible = false; scene.add(floor);
function placeFor(mode) {
  if (mode === "vr") { engine.position.set(0, 0.9, -0.9); engine.scale.setScalar(1.4); }
  else if (mode === "ar") { engine.position.set(0, -0.35, -0.7); engine.scale.setScalar(0.7); }
  else { engine.position.set(0, 0, 0); engine.scale.setScalar(1); }
}
async function start(mode) {
  if (session) { session.end(); return; }
  const type = mode === "vr" ? "immersive-vr" : "immersive-ar";
  const opt = mode === "vr" ? { optionalFeatures: ["local-floor", "bounded-floor"] } : { optionalFeatures: ["dom-overlay"], domOverlay: { root: overlay } };
  try {
    session = await navigator.xr.requestSession(type, opt);
  } catch (e) { status.textContent = "Sesi XR tidak dapat dimulakan: " + e.message; return; }
  renderer.xr.setReferenceSpaceType(mode === "vr" ? "local-floor" : "local");
  await renderer.xr.setSession(session);
  placeFor(mode);
  if (mode === "vr") { scene.background = new THREE.Color(0x1e2329); floor.visible = true; }
  else overlay.style.display = "block";
  if (window.Deruman) Deruman.addXP(10);
  const b = mode === "vr" ? btnVR : btnAR; b.textContent = mode === "vr" ? "Keluar VR" : "Keluar AR";
  session.addEventListener("end", () => {
    session = null; placeFor(null);
    scene.background = null; floor.visible = false; overlay.style.display = "none";
    btnVR.textContent = "Masuk mod VR"; btnAR.textContent = "Lihat dalam AR";
    camera.aspect = W() / H(); camera.updateProjectionMatrix(); renderer.setSize(W(), H());
  });
}
btnVR.onclick = () => start("vr");
btnAR.onclick = () => start("ar");

(async function check() {
  const msgs = [];
  if (!("xr" in navigator)) {
    btnVR.disabled = btnAR.disabled = true;
    status.textContent = "Pelayar ini tidak menyokong WebXR. Model 3D tetap boleh diputar di sini. Untuk VR gunakan Meta Quest Browser; untuk AR gunakan Chrome pada telefon Android yang menyokong ARCore.";
    return;
  }
  const [vr, ar] = await Promise.all(["immersive-vr", "immersive-ar"].map(t => navigator.xr.isSessionSupported(t).catch(() => false)));
  btnVR.disabled = !vr; btnAR.disabled = !ar;
  msgs.push(vr ? "VR disokong." : "VR tidak disokong pada peranti ini (perlukan set kepala VR).");
  msgs.push(ar ? "AR disokong." : "AR tidak disokong pada peranti ini (perlukan Chrome Android dengan ARCore).");
  status.textContent = msgs.join(" ");
})();
