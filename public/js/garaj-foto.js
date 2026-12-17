/* =========================================================
   Deruman — Garaj foto
   Foto sebenar kenderaan (Wikimedia Commons, dihidang dari /foto/)
   dipecahkan kepada zarah piksel di atas kanvas 2D:
   - halakan kursor: zarah di bawah kursor terbang seperti debu,
     kemudian kembali ke tempat asal;
   - "Uraikan": seluruh foto terurai dari kiri ke kanan;
   - tukar kenderaan: foto lama terurai, foto baharu bercantum.
   Idea kesan diilhamkan oleh MengTo/Skills "hover-particle-dissolve"
   (MIT), ditulis semula untuk foto 2D tanpa WebGL.
   ========================================================= */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cache = {};
  function loadImg(src) {
    if (!cache[src]) cache[src] = new Promise((ok, no) => {
      const im = new Image(); im.decoding = "async";
      im.onload = () => ok(im); im.onerror = () => { delete cache[src]; no(new Error("foto gagal: " + src)); };
      im.src = src;
    });
    return cache[src];
  }
  function rrect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  function mountHero(canvas, opt) {
    opt = opt || {};
    const ctx = canvas.getContext("2d");
    const buf = document.createElement("canvas"), bctx = buf.getContext("2d", { willReadFrequently: true });
    const refl = document.createElement("canvas"), rctx = refl.getContext("2d");
    let W = 0, H = 0, dpr = 1, box = null;
    let img = null, base32 = null, img32 = null, imgData = null;
    let N = 0, hx, hy, sx, sy, heat, col, seed;
    let cell = 6;
    let g = 0, gTarget = 0, pending = null, rev = false, ptr = null, running = false, t0 = performance.now();
    let current = null, busy = false;

    function layout() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
      canvas.width = W; canvas.height = H; buf.width = W; buf.height = H;
      if (img) build(img);
    }

    function build(im) {
      img = im;
      const a = im.naturalWidth / im.naturalHeight;
      cell = Math.max(3, Math.round(4 * dpr));
      let bh = H * 0.74, bw = bh * a;
      if (bw > W * 0.92) { bw = W * 0.92; bh = bw / a; }
      bw = Math.floor(bw / cell) * cell; bh = Math.floor(bh / cell) * cell;   /* gandaan saiz sel: tiada jalur tertinggal */
      box = { x: Math.round((W - bw) / 2), y: Math.round(H * 0.04), w: bw, h: bh, r: Math.round(18 * dpr) };
      bctx.clearRect(0, 0, W, H);
      bctx.save(); rrect(bctx, box.x, box.y, box.w, box.h, box.r); bctx.clip();
      bctx.drawImage(im, box.x, box.y, box.w, box.h); bctx.restore();
      imgData = bctx.getImageData(0, 0, W, H);           /* dibaling jika kanvas tercemar */
      img32 = new Uint32Array(imgData.data.buffer);
      base32 = new Uint32Array(img32);
      refl.width = box.w; refl.height = Math.round(box.h * 0.32);
      const cols = Math.floor(box.w / cell), rows = Math.floor(box.h / cell);
      N = cols * rows;
      hx = new Float32Array(N); hy = new Float32Array(N); sx = new Float32Array(N); sy = new Float32Array(N);
      heat = new Float32Array(N); col = new Uint32Array(N); seed = new Float32Array(N);
      let k = 0;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) {
        const x = box.x + i * cell, y = box.y + j * cell;
        hx[k] = x; hy[k] = y;
        col[k] = base32[(y + (cell >> 1)) * W + x + (cell >> 1)];
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2 + (i / cols - 0.5) * 0.9;
        const m = (60 + Math.random() * Math.random() * 260) * dpr;
        sx[k] = Math.cos(ang) * m + 30 * dpr; sy[k] = Math.sin(ang) * m;
        seed[k] = Math.random();
      }
    }

    function draw(t) {
      const sh = rev ? (Math.random() - 0.5) * 4 * dpr : 0;
      ctx.clearRect(0, 0, W, H);
      if (!box) return;
      /* cahaya lantai */
      const cy = box.y + box.h + 6 * dpr;
      const gl = ctx.createRadialGradient(W / 2, cy, 0, W / 2, cy, box.w * 0.62);
      gl.addColorStop(0, `rgba(44,213,242,${0.28 * (1 - g * 0.6)})`); gl.addColorStop(1, "rgba(44,213,242,0)");
      ctx.fillStyle = gl; ctx.fillRect(0, cy - box.w * 0.2, W, box.w * 0.4);
      /* pantulan di lantai */
      const rh = refl.height;
      rctx.globalCompositeOperation = "source-over"; rctx.clearRect(0, 0, box.w, rh);
      rctx.save(); rctx.translate(0, rh); rctx.scale(1, -1);
      rctx.drawImage(buf, box.x, box.y + box.h - rh, box.w, rh, 0, 0, box.w, rh); rctx.restore();
      rctx.globalCompositeOperation = "destination-out";
      const fade = rctx.createLinearGradient(0, 0, 0, rh);
      fade.addColorStop(0, "rgba(0,0,0,.55)"); fade.addColorStop(1, "rgba(0,0,0,1)");
      rctx.fillStyle = fade; rctx.fillRect(0, 0, box.w, rh);
      ctx.globalAlpha = 0.55; ctx.drawImage(refl, box.x + sh, box.y + box.h + 5 * dpr); ctx.globalAlpha = 1;
      /* foto / zarah */
      ctx.drawImage(buf, sh, 0);
      /* bingkai neon */
      ctx.save(); ctx.globalAlpha = 0.85 * (1 - g); ctx.lineWidth = 1.5 * dpr;
      ctx.strokeStyle = "rgba(44,213,242,.65)"; ctx.shadowColor = "rgba(44,213,242,.6)"; ctx.shadowBlur = 18 * dpr;
      rrect(ctx, box.x + sh, box.y, box.w, box.h, box.r); ctx.stroke(); ctx.restore();
    }

    function step(now) {
      const t = (now - t0) / 1000;
      const dg = gTarget - g;
      g += Math.sign(dg) * Math.min(Math.abs(dg), Math.max(0.012, Math.abs(dg) * (dg > 0 ? 0.07 : 0.05)));
      if (pending && g >= 0.995) { const p = pending; pending = null; build(p); gTarget = 0; }
      let active = g > 0.002 || rev;
      if (img32) {
        img32.set(base32);
        const R = 80 * dpr, R2 = R * R;
        const px = ptr ? ptr.x : -1e9, py = ptr ? ptr.y : -1e9;
        const gw = g * 1.45;
        /* laluan 1: kosongkan sel yang sedang bergerak */
        for (let k = 0; k < N; k++) {
          let h = heat[k];
          const dx = hx[k] - px, dy = hy[k] - py;
          if (dx * dx + dy * dy < R2) h += (1 - h) * 0.3; else h *= 0.955;
          if (h < 0.002) h = 0;
          heat[k] = h;
          const e = Math.max(h, Math.min(1, Math.max(0, gw - (hx[k] - box.x) / box.w * 0.45)));
          if (e > 0.004) {
            active = true;
            const x0 = hx[k] | 0, y0 = hy[k] | 0;
            for (let yy = 0; yy < cell; yy++) img32.fill(0, (y0 + yy) * W + x0, (y0 + yy) * W + x0 + cell);
          }
        }
        /* laluan 2: lukis zarah di kedudukan baharu */
        for (let k = 0; k < N; k++) {
          const e = Math.max(heat[k], Math.min(1, Math.max(0, gw - (hx[k] - box.x) / box.w * 0.45)));
          if (e <= 0.004) continue;
          const s = e * e * (3 - 2 * e);
          if (seed[k] > 1.35 - s) continue;               /* zarah menipis apabila jauh */
          const wob = Math.sin(t * 2.2 + seed[k] * 40) * 6 * dpr * s;
          const x = (hx[k] + sx[k] * s + wob) | 0, y = (hy[k] + sy[k] * s + Math.cos(t * 1.7 + seed[k] * 30) * 4 * dpr * s) | 0;
          const d = Math.max(1, Math.round(cell * (1 - 0.55 * s)));
          if (x < 0 || y < 0 || x + d >= W || y + d >= H) continue;
          const c = col[k];
          for (let yy = 0; yy < d; yy++) img32.fill(c, (y + yy) * W + x, (y + yy) * W + x + d);
        }
        bctx.putImageData(imgData, 0, 0);
      }
      draw(t);
      if (active || pending || g !== gTarget) requestAnimationFrame(step);
      else running = false;
    }
    function kick() { if (!running) { running = true; requestAnimationFrame(step); } }

    canvas.addEventListener("pointermove", e => {
      if (reduce) return;
      const r = canvas.getBoundingClientRect();
      ptr = { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr }; kick();
    });
    canvas.addEventListener("pointerleave", () => { ptr = null; kick(); });
    new ResizeObserver(() => { layout(); kick(); }).observe(canvas);
    layout();

    return {
      async set(v) {
        current = v.id;
        const im = await loadImg(fotoSrc(v.id, 960));
        if (current !== v.id) return;
        if (!img || reduce) { build(im); g = reduce ? 0 : 1; gTarget = 0; kick(); return; }
        pending = im; gTarget = 1; kick();
      },
      preview(on) { if (reduce) return; gTarget = on ? 1 : 0; kick(); },
      rev(on) { rev = on; kick(); }
    };
  }

  /* -------- Rak foto: kad condong mengikut kursor -------- */
  function mountShelf(cards) {
    if (reduce) return;
    cards.forEach(card => {
      const fig = card.querySelector(".g-model");
      if (!fig) return;
      let raf = 0, tx = 0, ty = 0;
      const apply = () => { raf = 0; fig.style.setProperty("--rx", (tx * 14).toFixed(2) + "deg"); fig.style.setProperty("--ry", (-ty * 10).toFixed(2) + "deg");
        fig.style.setProperty("--gx", (50 + tx * 50).toFixed(1) + "%"); fig.style.setProperty("--gy", (50 + ty * 50).toFixed(1) + "%"); };
      card.addEventListener("pointermove", e => {
        const r = fig.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
        ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        fig.classList.add("condong"); if (!raf) raf = requestAnimationFrame(apply);
      });
      card.addEventListener("pointerleave", () => { tx = ty = 0; fig.classList.remove("condong"); if (!raf) raf = requestAnimationFrame(apply); });
    });
  }

  window.GarajFoto = { mountHero, mountShelf };
})();
