// A small offline synthesiser. No samples, no third-party music. film.sound(s) schedules notes and noises on s.
import fs from 'node:fs';
const RATE = 44100, note = n => 440 * 2 ** ((n - 69) / 12);
export function writeWav(file, seconds, compose) {
  const N = Math.ceil((seconds + 1) * RATE), dry = [new Float32Array(N), new Float32Array(N)], wet = new Float32Array(N); let seed = 7;
  const noise = () => { seed = (seed * 16807) % 2147483647; return seed / 1073741823.5 - 1; };
  const put = (at, dur, gain, pan, send, f) => { const a = Math.max(0, Math.round(at * RATE)), n = Math.round(dur * RATE), l = Math.cos((pan + 1) * Math.PI / 4), r = Math.sin((pan + 1) * Math.PI / 4); for (let i = 0; i < n && a + i < N; i++) { const v = f(i / RATE, i / n) * gain; dry[0][a + i] += v * l; dry[1][a + i] += v * r; wet[a + i] += v * send; } };
  const s = {
    // Plucked music-box or kalimba tone. n is a MIDI note.
    pluck: (at, n, { gain = .2, dur = 1.8, pan = 0, send = .35, bright = .4 } = {}) => put(at, dur, gain, pan, send, t => { const w = 2 * Math.PI * note(n) * t; return (Math.sin(w) + bright * Math.sin(2 * w) * Math.exp(-6 * t) + bright * .5 * Math.sin(5.4 * w) * Math.exp(-18 * t)) * Math.exp(-3.2 * t) * Math.min(1, t * 400); }),
    // Slow soft chord or drone.
    pad: (at, dur, notes, { gain = .05, pan = 0, send = .5, attack = 1, release = 1.5 } = {}) => notes.forEach((n, k) => put(at, dur, gain, pan, send, t => { const f = note(n) * (1 + .0015 * Math.sin(2 * Math.PI * (.13 + k * .05) * t)), w = 2 * Math.PI * f * t; return (Math.sin(w) + .3 * Math.sin(2 * w + k) + .12 * Math.sin(3 * w)) * Math.min(1, t / attack) * Math.min(1, Math.max(0, (dur - t) / release)); })),
    // Filtered noise: wind, rustle, whoosh. low and high are cut-offs in Hz; shape(x) is the envelope over 0..1.
    air: (at, dur, { gain = .1, low = 200, high = 1200, pan = 0, send = .2, shape = x => Math.sin(Math.PI * x) } = {}) => { let a = 0, b = 0; const ka = 1 - Math.exp(-2 * Math.PI * high / RATE), kb = 1 - Math.exp(-2 * Math.PI * low / RATE); put(at, dur, gain, pan, send, (t, x) => { a += ka * (noise() - a); b += kb * (a - b); return (a - b) * 3 * shape(x); }); },
    // Sine that glides between two frequencies: thumps, drops, chirps, purrs.
    glide: (at, dur, f0, f1, { gain = .3, pan = 0, send = .15, shape = x => (1 - x) ** 2, trem = 0 } = {}) => { let ph = 0; put(at, dur, gain, pan, send, (t, x) => { ph += 2 * Math.PI * (f0 * (f1 / f0) ** x) / RATE; return Math.sin(ph) * Math.min(1, t * 300) * shape(x) * (trem ? .5 + .5 * Math.sin(2 * Math.PI * trem * t) : 1); }); },
  };
  compose(s);
  const L = new Float32Array(N), R = new Float32Array(N);
  [[1557, .8, L], [1617, .79, R], [1491, .8, L], [1422, .81, R], [1277, .8, L], [1356, .79, R]].forEach(([d, fb, bus]) => { const buf = new Float32Array(d); let j = 0, lp = 0; for (let i = 0; i < N; i++) { const y = buf[j]; lp += .45 * (y - lp); buf[j] = wet[i] + lp * fb; j = (j + 1) % d; bus[i] += y * .22; } });
  let peak = 0; for (let i = 0; i < N; i++) { L[i] += dry[0][i]; R[i] += dry[1][i]; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); }
  const g = peak ? .89 / peak : 1, end = Math.round(seconds * RATE), b = Buffer.alloc(44 + end * 4);
  b.write('RIFF', 0); b.writeUInt32LE(36 + end * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(RATE, 24); b.writeUInt32LE(RATE * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(end * 4, 40);
  for (let i = 0; i < end; i++) { const f = Math.min(1, i / 400, (end - i) / 2000); b.writeInt16LE(Math.round(L[i] * g * f * 32767), 44 + i * 4); b.writeInt16LE(Math.round(R[i] * g * f * 32767), 46 + i * 4); }
  fs.writeFileSync(file, b);
}
