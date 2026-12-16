/* =========================================================
   Deruman — penjana bunyi enjin (Web Audio API)
   Bunyi DIJANA secara matematik berdasarkan bilangan silinder,
   rpm dan jenis enjin. Ia anggaran pendidikan, bukan rakaman sebenar.
   Frekuensi letupan (Hz) = (rpm / 60) × (silinder / 2)
   ========================================================= */
(function () {
  const WORKLET = `
  class EnginePulse extends AudioWorkletProcessor {
    static get parameterDescriptors() {
      return [
        { name: 'rpm', defaultValue: 800, minValue: 0, maxValue: 20000, automationRate: 'k-rate' },
        { name: 'load', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' }
      ];
    }
    constructor(o) {
      super();
      const p = o.processorOptions || {};
      this.cyl = Math.max(1, p.cyl || 4);
      this.nada = p.nada || 150;
      this.kasar = p.kasar || 0.3;
      this.diesel = !!p.diesel;
      this.phase = 0; this.env = 0; this.t = 0; this.idx = 0;
      this.uneven = [];
      for (let i = 0; i < this.cyl; i++) this.uneven.push(1 + (Math.random() - 0.5) * this.kasar * 0.6);
    }
    process(inputs, outputs, params) {
      const out = outputs[0][0];
      const rpm = params.rpm[0], load = params.load[0];
      const f = (rpm / 60) * (this.cyl / 2);
      const inc = f / sampleRate;
      const period = f > 0 ? 1 / f : 1;
      const tau = Math.min(period * 0.55, 0.012 + this.kasar * 0.01);
      const decay = Math.exp(-1 / (tau * sampleRate));
      const w = 2 * Math.PI * (this.nada * (0.85 + load * 0.4)) / sampleRate;
      for (let i = 0; i < out.length; i++) {
        this.phase += inc;
        if (this.phase >= 1) {
          this.phase -= 1;
          this.idx = (this.idx + 1) % this.cyl;
          const jitter = 1 + (Math.random() - 0.5) * this.kasar * 0.35;
          this.env = this.uneven[this.idx] * jitter * (0.55 + load * 0.45);
          this.t = 0;
        }
        const n = Math.random() * 2 - 1;
        let s = Math.sin(w * this.t) * 0.7 + n * (0.25 + this.kasar * 0.4);
        if (this.diesel && this.t < 0.0025 * sampleRate) s += n * 1.4; // ketukan diesel
        out[i] = s * this.env;
        this.env *= decay; this.t++;
      }
      return true;
    }
  }
  registerProcessor('engine-pulse', EnginePulse);`;

  let ctx = null, workletReady = null;
  function getCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
      workletReady = ctx.audioWorklet.addModule(url);
    }
    return ctx;
  }

  function noiseBuffer(c) {
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function shaperCurve(amount) {
    const n = 1024, c = new Float32Array(n), k = amount * 40 + 1;
    for (let i = 0; i < n; i++) { const x = (i / n) * 2 - 1; c[i] = Math.tanh(k * x) / Math.tanh(k); }
    return c;
  }

  class EngineSound {
    constructor(profile) {
      this.p = Object.assign({ jenis: "petrol", idle: 800, redline: 6500, nada: 150, kasar: 0.3, turbo: 0 }, profile);
      this.cyl = profile.silinder || this.p.silinder || 4;
      this.rpm = this.p.jenis === "ev" ? 0 : this.p.idle;
      this.throttle = 0; this.running = false; this.limiter = 0;
      this.onUpdate = null;
    }
    async start() {
      const c = getCtx();
      if (c.state === "suspended") await c.resume();
      await workletReady;
      if (this.running) return;
      this.running = true;
      const p = this.p;
      this.master = c.createGain(); this.master.gain.value = 0;
      this.master.connect(c.destination);
      this.master.gain.setTargetAtTime(0.5, c.currentTime, 0.08);

      if (p.jenis === "ev") {
        // Motor elektrik: dengungan (whine) yang naik dengan rpm motor + bunyi jalan
        this.osc1 = c.createOscillator(); this.osc1.type = "sine";
        this.osc2 = c.createOscillator(); this.osc2.type = "triangle";
        this.g1 = c.createGain(); this.g1.gain.value = 0;
        this.g2 = c.createGain(); this.g2.gain.value = 0;
        this.osc1.connect(this.g1).connect(this.master);
        this.osc2.connect(this.g2).connect(this.master);
        this.road = c.createBufferSource(); this.road.buffer = noiseBuffer(c); this.road.loop = true;
        this.roadF = c.createBiquadFilter(); this.roadF.type = "lowpass"; this.roadF.frequency.value = 300;
        this.roadG = c.createGain(); this.roadG.gain.value = 0;
        this.road.connect(this.roadF).connect(this.roadG).connect(this.master);
        this.osc1.start(); this.osc2.start(); this.road.start();
      } else {
        this.node = new AudioWorkletNode(c, "engine-pulse", {
          processorOptions: { cyl: this.cyl, nada: p.nada, kasar: p.kasar, diesel: p.jenis === "diesel" }
        });
        this.shaper = c.createWaveShaper(); this.shaper.curve = shaperCurve(p.kasar); this.shaper.oversample = "2x";
        this.lp = c.createBiquadFilter(); this.lp.type = "lowpass"; this.lp.Q.value = 0.8;
        this.res = c.createBiquadFilter(); this.res.type = "peaking"; this.res.frequency.value = p.nada * 0.8; this.res.gain.value = 6; this.res.Q.value = 1.2;
        this.hp = c.createBiquadFilter(); this.hp.type = "highpass"; this.hp.frequency.value = 28;
        this.eg = c.createGain(); this.eg.gain.value = p.jenis === "moto" ? 0.55 : 0.75;
        this.node.connect(this.shaper).connect(this.res).connect(this.lp).connect(this.hp).connect(this.eg).connect(this.master);
        // Bunyi udara masuk
        this.air = c.createBufferSource(); this.air.buffer = noiseBuffer(c); this.air.loop = true;
        this.airF = c.createBiquadFilter(); this.airF.type = "bandpass"; this.airF.Q.value = 0.7;
        this.airG = c.createGain(); this.airG.gain.value = 0;
        this.air.connect(this.airF).connect(this.airG).connect(this.master);
        this.air.start();
        if (p.turbo > 0) {
          this.tOsc = c.createOscillator(); this.tOsc.type = "sine";
          this.tG = c.createGain(); this.tG.gain.value = 0;
          this.tOsc.connect(this.tG).connect(this.master); this.tOsc.start();
          this.boost = 0;
        }
      }
      this.last = performance.now();
      const loop = (now) => {
        if (!this.running) return;
        this.tick(Math.max(0, Math.min(0.05, (now - this.last) / 1000))); this.last = now;
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    }
    setThrottle(v) { this.throttle = Math.max(0, Math.min(1, v)); }
    tick(dt) {
      const p = this.p, c = ctx, t = c.currentTime;
      let thr = this.throttle;
      if (this.limiter > 0) { this.limiter -= dt; thr = 0; }
      const target = p.jenis === "ev" ? thr * p.redline : p.idle + thr * (p.redline - p.idle);
      const rate = thr > 0.05 && this.rpm < target ? (p.jenis === "diesel" ? 2.2 : p.jenis === "moto" ? 5 : 3.2) : 1.6;
      this.rpm += (target - this.rpm) * Math.min(1, rate * dt);
      if (p.jenis !== "ev" && this.rpm >= p.redline * 0.985 && thr > 0.9) this.limiter = 0.07; // pemotong had rpm
      const load = thr;
      if (p.jenis === "ev") {
        const f = 80 + this.rpm * 0.16;
        this.osc1.frequency.setTargetAtTime(f, t, 0.03);
        this.osc2.frequency.setTargetAtTime(f * 1.5, t, 0.03);
        const lvl = Math.min(1, this.rpm / 3000);
        this.g1.gain.setTargetAtTime(0.05 + lvl * 0.12 * (0.5 + load), t, 0.05);
        this.g2.gain.setTargetAtTime(lvl * 0.04, t, 0.05);
        this.roadG.gain.setTargetAtTime(Math.min(0.5, this.rpm / 12000), t, 0.1);
      } else {
        this.node.parameters.get("rpm").setValueAtTime(this.rpm, t);
        this.node.parameters.get("load").setValueAtTime(load, t);
        const fire = (this.rpm / 60) * (this.cyl / 2);
        this.lp.frequency.setTargetAtTime(Math.min(9000, 400 + fire * (6 + load * 10)), t, 0.03);
        this.airF.frequency.setTargetAtTime(500 + this.rpm * 0.25, t, 0.05);
        this.airG.gain.setTargetAtTime(0.015 + load * 0.08 * (this.rpm / p.redline), t, 0.05);
        if (this.tOsc) {
          const boostTarget = load > 0.3 && this.rpm > p.redline * 0.3 ? 1 : 0;
          if (this.boost > 0.6 && boostTarget === 0 && !this._bov) this.blowOff();
          this.boost += (boostTarget - this.boost) * Math.min(1, (boostTarget ? 1.2 : 4) * dt);
          if (this.boost < 0.3) this._bov = false;
          this.tOsc.frequency.setTargetAtTime(1800 + this.rpm * 0.7 * (0.6 + this.boost * 0.6), t, 0.05);
          this.tG.gain.setTargetAtTime(this.boost * p.turbo * 0.035, t, 0.06);
        }
      }
      if (this.onUpdate) this.onUpdate(this.rpm, this);
    }
    blowOff() { // bunyi "psshh" injap pelepas tekanan turbo
      this._bov = true;
      const c = ctx, src = c.createBufferSource(); src.buffer = noiseBuffer(c);
      const f = c.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 1800;
      const g = c.createGain(); g.gain.setValueAtTime(0.12 * this.p.turbo, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.45);
      src.connect(f).connect(g).connect(this.master); src.start(); src.stop(c.currentTime + 0.5);
    }
    stop() {
      if (!this.running) return;
      this.running = false; cancelAnimationFrame(this.raf);
      const c = ctx, t = c.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setTargetAtTime(0, t, 0.08);
      const nodes = [this.node, this.air, this.osc1, this.osc2, this.road, this.tOsc];
      setTimeout(() => {
        nodes.forEach(n => { try { n && n.stop && n.stop(); } catch (e) {} try { n && n.disconnect(); } catch (e) {} });
        try { this.master.disconnect(); } catch (e) {}
      }, 500);
      if (this.onUpdate) this.onUpdate(0, this);
    }
  }

  window.EngineSound = EngineSound;
  window.engineProfile = function (v) { return Object.assign({ silinder: v.silinder }, v.bunyi); };
})();
