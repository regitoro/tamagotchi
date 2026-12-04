// Efectos de sonido 8-bit generados con Web Audio (sin archivos externos).
let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

// [frecuencia, inicio (s), duración (s), tipo de onda]
const SFX = {
  click: [[660, 0, 0.05]],
  feed: [[523, 0, 0.08], [659, 0.08, 0.08], [784, 0.16, 0.1]],
  play: [[784, 0, 0.07], [988, 0.07, 0.07], [1175, 0.14, 0.12]],
  bath: [[880, 0, 0.05], [1320, 0.06, 0.05], [990, 0.12, 0.05], [1480, 0.18, 0.08]],
  coin: [[988, 0, 0.06], [1319, 0.06, 0.14]],
  pet: [[1046, 0, 0.06], [1318, 0.07, 0.08]],
  hit: [[1400, 0, 0.04], [1760, 0.04, 0.05]],
  bad: [[220, 0, 0.12], [160, 0.12, 0.18]],
  sleep: [[523, 0, 0.15, "triangle"], [392, 0.15, 0.15, "triangle"], [262, 0.3, 0.25, "triangle"]],
  wake: [[262, 0, 0.1], [392, 0.1, 0.1], [523, 0.2, 0.15]],
  event: [[1200, 0, 0.06], [1200, 0.12, 0.06]],
  win: [[523, 0, 0.1], [659, 0.1, 0.1], [784, 0.2, 0.1], [1046, 0.3, 0.3]],
  ghost: [[440, 0, 0.25, "triangle"], [415, 0.25, 0.25, "triangle"], [392, 0.5, 0.25, "triangle"], [330, 0.75, 0.6, "triangle"]],
};

export function sfx(name) {
  if (muted || typeof window === "undefined") return;
  const seq = SFX[name];
  if (!seq) return;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    for (const [freq, start, dur, type = "square"] of seq) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now + start);
      gain.gain.exponentialRampToValueAtTime(0.06, now + start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    }
  } catch {
    // El navegador no soporta audio: se ignora en silencio.
  }
}
