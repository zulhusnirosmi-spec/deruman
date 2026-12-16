/* Simulasi kitar 4 lejang (keratan rentas satu silinder) — window.FourStroke */
(function () {
  const STROKES = [
    { nama: "Sedutan", c: "#4A90D9" },
    { nama: "Mampatan", c: "#2F6FB8" },
    { nama: "Kuasa", c: "#F28C28" },
    { nama: "Ekzos", c: "#8C949C" }
  ];
  class FourStroke {
    constructor(canvas, opts) {
      this.c = canvas; this.g = canvas.getContext("2d");
      this.o = Object.assign({ mode: "petrol", compact: false, speed: 140 }, opts);
      this.theta = 0; this.playing = true; this.target = null; this.lastStroke = -1;
      this.parts = [];
      this.resize(); window.addEventListener("resize", () => this.resize());
      this.last = performance.now();
      const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce && this.o.compact) this.playing = false;
      const loop = now => { const dt = Math.max(0, Math.min(.05, (now - this.last) / 1000)); this.last = now; this.step(dt); this.draw(); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
    resize() {
      const r = this.c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      this.c.width = Math.max(1, r.width * d); this.c.height = Math.max(1, r.height * d);
      this.g.setTransform(d, 0, 0, d, 0, 0); this.W = r.width; this.H = r.height;
    }
    stroke() { return ((Math.floor(this.theta / 180) % 4) + 4) % 4; }
    step(dt) {
      if (this.playing) {
        this.theta += this.o.speed * dt;
        if (this.target !== null && this.theta >= this.target) { this.theta = this.target; this.target = null; this.playing = false; }
        if (this.theta >= 720) this.theta -= 720;
      }
      const s = this.stroke();
      if (s !== this.lastStroke) { this.lastStroke = s; this.o.onStroke && this.o.onStroke(s, STROKES[s]); }
      this.o.onAngle && this.o.onAngle(this.theta);
    }
    next() { const s = this.stroke(); this.target = ((s + 1) * 180) % 720 || 720; if (this.target === 720) { /* lilit */ } this.playing = true; }
    toggle() { this.playing = !this.playing; this.target = null; return this.playing; }
    draw() {
      const g = this.g, W = this.W, H = this.H, o = this.o;
      const S = Math.min(W, H * 0.9);
      const cx = W / 2, crankY = H - S * 0.19, r = S * 0.1, l = S * 0.29;
      const bore = S * 0.3, pistonH = S * 0.115;
      const th = this.theta * Math.PI / 180;
      const pinY = th2 => crankY - (r * Math.cos(th2) + Math.sqrt(l * l - (r * Math.sin(th2)) ** 2));
      const tdc = pinY(0), bdc = pinY(Math.PI);
      const headY = tdc - pistonH * 0.45 - S * 0.05;
      const py = pinY(th), ptop = py - pistonH * 0.45;
      const sIdx = this.stroke(), local = (this.theta % 180) / 180;
      g.clearRect(0, 0, W, H);

      // Ruang gas
      let gas = STROKES[sIdx].c, alpha = 0.55;
      if (sIdx === 0) alpha = 0.25 + local * 0.35;
      if (sIdx === 1) alpha = 0.6 + local * 0.3;
      if (sIdx === 2) { const k = local; gas = `rgb(${242 - k * 90},${140 - k * 40},${40 + k * 60})`; alpha = 0.95 - k * 0.3; }
      if (sIdx === 3) alpha = 0.6 - local * 0.4;
      if (o.mode === "diesel" && sIdx <= 1) gas = "#9EC5F0";
      g.globalAlpha = alpha; g.fillStyle = gas;
      g.fillRect(cx - bore / 2, headY, bore, ptop - headY);
      g.globalAlpha = 1;

      // Dinding silinder & kepala
      g.strokeStyle = "#A9B3BD"; g.lineWidth = Math.max(2, S * 0.012);
      g.beginPath(); g.moveTo(cx - bore / 2, headY); g.lineTo(cx - bore / 2, bdc + pistonH * 0.6); g.moveTo(cx + bore / 2, headY); g.lineTo(cx + bore / 2, bdc + pistonH * 0.6); g.stroke();
      g.fillStyle = "#39424C"; g.fillRect(cx - bore / 2 - S * 0.03, headY - S * 0.06, bore + S * 0.06, S * 0.06);

      // Port & injap
      const lift = (a, b) => (this.theta >= a && this.theta <= b) ? Math.sin(((this.theta - a) / (b - a)) * Math.PI) : 0;
      const inL = lift(0, 190), exL = lift(530, 720);
      const vw = bore * 0.26, vMax = S * 0.04;
      const port = (x, dir, col, open) => {
        g.fillStyle = "#2A3139";
        g.beginPath(); g.moveTo(x - vw / 2, headY - S * 0.06); g.lineTo(x + dir * S * 0.2, headY - S * 0.16); g.lineTo(x + dir * S * 0.2, headY - S * 0.1); g.lineTo(x + vw / 2, headY - S * 0.06); g.fill();
        g.globalAlpha = 0.25 + open * 0.6; g.fillStyle = col;
        g.beginPath(); g.moveTo(x - vw / 2 + 3, headY - S * 0.06); g.lineTo(x + dir * S * 0.2, headY - S * 0.15); g.lineTo(x + dir * S * 0.2, headY - S * 0.11); g.lineTo(x + vw / 2 - 3, headY - S * 0.06); g.fill();
        g.globalAlpha = 1;
      };
      const ix = cx - bore * 0.24, ex = cx + bore * 0.24;
      port(ix, -1, o.mode === "diesel" ? "#9EC5F0" : "#4A90D9", inL);
      port(ex, 1, "#8C949C", exL);
      const valve = (x, open) => {
        const y = headY + open * vMax;
        g.strokeStyle = "#E9EDF1"; g.lineWidth = Math.max(2, S * 0.008);
        g.beginPath(); g.moveTo(x, y - S * 0.12); g.lineTo(x, y); g.stroke();
        g.fillStyle = "#E9EDF1"; g.beginPath(); g.moveTo(x - vw / 2, y + 2); g.lineTo(x + vw / 2, y + 2); g.lineTo(x + vw * 0.2, y - 4); g.lineTo(x - vw * 0.2, y - 4); g.fill();
      };
      valve(ix, inL); valve(ex, exL);

      // Palam pencucuh / penyuntik
      g.fillStyle = "#C9D0D7"; g.fillRect(cx - S * 0.008, headY - S * 0.11, S * 0.016, S * 0.11);
      const fireWin = this.theta > 352 && this.theta < 385;
      if (fireWin && o.mode === "petrol") {
        g.fillStyle = "#F2B705"; g.beginPath(); g.arc(cx, headY + S * 0.01, S * (0.02 + Math.random() * 0.02), 0, Math.PI * 2); g.fill();
      }
      if (fireWin && o.mode === "diesel") {
        g.strokeStyle = "rgba(242,183,5,.9)"; g.lineWidth = 1.5;
        for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(cx, headY); g.lineTo(cx + i * S * 0.018, headY + S * 0.05 + Math.random() * S * 0.02); g.stroke(); }
      }

      // Zarah aliran
      if (inL > 0.15 && Math.random() < 0.6) this.parts.push({ x: ix - S * 0.18, y: headY - S * 0.13, vx: S * 0.6, vy: S * 0.35, c: o.mode === "diesel" ? "#9EC5F0" : "#7FB2F0", life: 0.5 });
      if (exL > 0.15 && Math.random() < 0.6) this.parts.push({ x: ex, y: headY - S * 0.06, vx: S * 0.6, vy: -S * 0.3, c: "#A9B3BD", life: 0.5 });
      g.globalAlpha = 0.85;
      this.parts = this.parts.filter(p => { p.x += p.vx / 60; p.y += p.vy / 60; p.life -= 1 / 60; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, S * 0.008, 0, Math.PI * 2); g.fill(); return p.life > 0; });
      g.globalAlpha = 1;

      // Omboh
      g.fillStyle = "#C9D0D7"; g.fillRect(cx - bore / 2 + 3, ptop, bore - 6, pistonH);
      g.strokeStyle = "#5F6973"; g.lineWidth = 1.5;
      for (let i = 1; i <= 2; i++) { g.beginPath(); g.moveTo(cx - bore / 2 + 3, ptop + i * pistonH * 0.18); g.lineTo(cx + bore / 2 - 3, ptop + i * pistonH * 0.18); g.stroke(); }

      // Aci engkol & rod
      const kx = cx + r * Math.sin(th), ky = crankY - r * Math.cos(th);
      g.fillStyle = "#39424C"; g.beginPath(); g.arc(cx, crankY, r * 1.55, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#2A3139"; g.beginPath(); g.arc(cx - Math.sin(th) * r * 0.8, crankY + Math.cos(th) * r * 0.8, r * 0.9, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#E9EDF1"; g.lineWidth = Math.max(4, S * 0.03); g.lineCap = "round";
      g.beginPath(); g.moveTo(cx, py); g.lineTo(kx, ky); g.stroke();
      g.fillStyle = "#F2B705"; g.beginPath(); g.arc(kx, ky, S * 0.016, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#E9EDF1"; g.beginPath(); g.arc(cx, py, S * 0.014, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#A9B3BD"; g.beginPath(); g.arc(cx, crankY, S * 0.012, 0, Math.PI * 2); g.fill();

      // Label
      const fs = o.compact ? Math.max(12, S * 0.045) : Math.max(12, S * 0.032);
      g.fillStyle = "#A9B3BD"; g.font = `500 ${fs}px Barlow, sans-serif`; g.textBaseline = "middle";
      const lx = cx + bore / 2 + S * 0.03;
      g.strokeStyle = "#5F6973"; g.setLineDash([4, 4]); g.lineWidth = 1;
      [[tdc - pistonH * 0.45, "TMA"], [bdc - pistonH * 0.45, "TMB"]].forEach(([y, t]) => {
        g.beginPath(); g.moveTo(cx - bore / 2 - S * 0.03, y); g.lineTo(lx - 4, y); g.stroke(); g.fillText(t, lx, y);
      });
      g.setLineDash([]);
      g.fillStyle = "#F3F5F7"; g.font = `600 ${o.compact ? fs * 1.5 : S * 0.06}px "Barlow Semi Condensed", sans-serif`; g.textAlign = "left";
      const tx = Math.max(16, W * 0.05), ty = Math.max(22, H * 0.07);
      g.fillText(STROKES[sIdx].nama, tx, ty);
      g.font = `500 ${fs}px Barlow, sans-serif`; g.fillStyle = "#A9B3BD";
      g.fillText(`Aci engkol ${Math.round(this.theta)}° · lejang ${sIdx + 1} daripada 4`, tx, ty + fs * 1.9);
    }
  }
  FourStroke.STROKES = STROKES;
  window.FourStroke = FourStroke;
})();
