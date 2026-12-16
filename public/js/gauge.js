/* Takometer kanvas — window.Tacho */
(function () {
  class Tacho {
    constructor(canvas, opts) {
      this.c = canvas; this.x = canvas.getContext("2d");
      this.o = Object.assign({ max: 8000, red: 6500, dark: true }, opts);
      this.val = 0; this.shown = 0;
      this.resize(); window.addEventListener("resize", () => this.resize());
      const loop = () => { this.shown += (this.val - this.shown) * 0.35; this.draw(); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
    configure(max, red) { this.o.max = max; this.o.red = red; }
    set(v) { this.val = v; }
    resize() {
      const r = this.c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      this.c.width = Math.max(1, r.width * d); this.c.height = Math.max(1, r.height * d);
      this.x.setTransform(d, 0, 0, d, 0, 0); this.w = r.width; this.h = r.height;
    }
    draw() {
      const g = this.x, w = this.w, h = this.h, o = this.o;
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - 6;
      const a0 = Math.PI * 0.75, sweep = Math.PI * 1.5;
      const ang = v => a0 + sweep * Math.min(1, v / o.max);
      const fg = o.dark ? "#E9EDF1" : "#1E2329", mute = o.dark ? "rgba(233,237,241,.28)" : "rgba(30,35,41,.25)";
      g.clearRect(0, 0, w, h);
      g.lineCap = "butt";
      g.lineWidth = R * 0.05; g.strokeStyle = mute;
      g.beginPath(); g.arc(cx, cy, R * 0.9, a0, a0 + sweep); g.stroke();
      g.strokeStyle = "#D7262E";
      g.beginPath(); g.arc(cx, cy, R * 0.9, ang(o.red), a0 + sweep); g.stroke();
      g.strokeStyle = "#F2B705";
      g.beginPath(); g.arc(cx, cy, R * 0.9, a0, ang(this.shown)); g.stroke();
      const step = o.max > 12000 ? 2000 : 1000;
      g.fillStyle = fg; g.font = `600 ${Math.max(10, R * 0.11)}px "Barlow Semi Condensed", sans-serif`;
      g.textAlign = "center"; g.textBaseline = "middle";
      for (let v = 0; v <= o.max + 1; v += step) {
        const a = ang(v), c = Math.cos(a), s = Math.sin(a);
        g.strokeStyle = v >= o.red ? "#D7262E" : fg; g.lineWidth = 2;
        g.beginPath(); g.moveTo(cx + c * R * 0.76, cy + s * R * 0.76); g.lineTo(cx + c * R * 0.84, cy + s * R * 0.84); g.stroke();
        g.fillText(String(v / 1000), cx + c * R * 0.63, cy + s * R * 0.63);
      }
      const a = ang(this.shown);
      g.strokeStyle = "#D7262E"; g.lineWidth = Math.max(2, R * 0.025); g.lineCap = "round";
      g.beginPath(); g.moveTo(cx - Math.cos(a) * R * 0.1, cy - Math.sin(a) * R * 0.1);
      g.lineTo(cx + Math.cos(a) * R * 0.82, cy + Math.sin(a) * R * 0.82); g.stroke();
      g.fillStyle = fg; g.beginPath(); g.arc(cx, cy, R * 0.05, 0, Math.PI * 2); g.fill();
      g.font = `700 ${R * 0.2}px "Barlow Semi Condensed", sans-serif`;
      g.fillText(Math.round(this.shown).toLocaleString("ms-MY"), cx, cy + R * 0.42);
      g.font = `500 ${Math.max(10, R * 0.09)}px Barlow, sans-serif`; g.fillStyle = mute.replace(/\.2\d\)/, ".7)");
      g.fillText("rpm", cx, cy + R * 0.62);
    }
  }
  window.Tacho = Tacho;
})();
