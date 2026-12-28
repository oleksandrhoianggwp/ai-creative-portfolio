// "Night shift", film 1 of Through their eyes. Plates, the man and his hands are generated; the cat, the shadows,
// the eye frame, the glass, ripples, light and every overlay are drawn in code on one canvas.
function film() {
  const W = 1080, H = 1920, TAU = Math.PI * 2, cv = $('#c'), main = cv.getContext('2d');
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c.getContext('2d'); };
  const ink = mk(); let g = ink, now = 0;
  const two = t => Math.floor(t * 12 + 1e-6) / 12, sin = Math.sin, cos = Math.cos;
  const at = (x, y, s, r, f) => { g.save(); g.translate(x, y); if (r) g.rotate(r); Array.isArray(s) ? g.scale(s[0], s[1]) : g.scale(s, s); f(); g.restore(); };
  const zoom = () => { const m = g.getTransform(); return Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1; };
  // keys(t, [[time, value, ease]...]): value track, ease-in-out by default
  const keys = (t, k) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) return mix(k[i - 1][1], k[i][1], (k[i][2] || io)(p(t, k[i - 1][0], k[i][0]))); return k[k.length - 1][1]; };
  const lin = x => x, inn = x => x * x * x, back = x => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2, wob = (t, a, f, d) => t < 0 ? 0 : a * sin(t * f * TAU) * Math.exp(-t * d);

  // ---------- drawing primitives ----------
  // Every drawn line is redrawn eight times a second with a hair of difference, as a hand would.
  const cr = (pts, open, k = .5) => { const sd = Math.floor(now * 8 + 1e-6) % 3, am = k ? 2.2 / zoom() : 0; pts = pts.map((q, i) => [q[0] + (rnd(i * 3 + sd * 17 + pts.length) - .5) * am, q[1] + (rnd(i * 5 + sd * 29 + pts.length + 2) - .5) * am]); const P = new Path2D(), n = pts.length, q = i => open ? pts[cl(i, 0, n - 1)] : pts[(i + n) % n]; P.moveTo(...pts[0]); for (let i = 0; i < (open ? n - 1 : n); i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; P.bezierCurveTo(b[0] + (c[0] - a[0]) * k / 3, b[1] + (c[1] - a[1]) * k / 3, c[0] - (d[0] - b[0]) * k / 3, c[1] - (d[1] - b[1]) * k / 3, c[0], c[1]); } if (!open) P.closePath(); return P; };
  const S = (pts, open) => cr(pts, open, .5), poly = pts => cr(pts, false, 0), ell = (x, y, a, b, r = 0) => { const P = new Path2D(); P.ellipse(x, y, Math.max(.1, a), Math.max(.1, b), r, 0, TAU); return P; };
  let LW = 7, PAL;
  const lw = k => LW * (k || 1) / zoom();
  const sil = (items, fill, k) => { const l = lw(k); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = PAL.ink; items.forEach(i => { g.lineWidth = (i.w || 0) + 2 * l; g.stroke(i.p || i); }); g.fillStyle = g.strokeStyle = fill; items.forEach(i => { if (i.w) { g.lineWidth = i.w; g.stroke(i.p); } else g.fill(i.p || i); }); };
  const line = (P, col, w, px) => { g.lineJoin = g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = px ? w : lw(w); g.stroke(P); };
  const inside = (P, f) => { g.save(); g.clip(P); f(); g.restore(); };
  const rim = (P, dx, dy) => inside(P, () => { g.fillStyle = PAL.rim; g.fill(P); g.save(); g.translate(dx, dy); g.fillStyle = PAL.fur; g.fill(P); g.lineWidth = Math.abs(dx); g.strokeStyle = PAL.fur; g.translate(dx * .5, dy * .5); g.stroke(P); g.restore(); });
  const NIGHT = { far: '#281932', ink: '#1E1026', fur: '#33213B', rim: '#66456F', white: '#F4E9DA', whiteSh: '#CDB5AE', pink: '#D57A83', eye: '#D3DC72', whisk: '#EFE3D6' };
  const VIEW = { far: '#1A2050', ink: '#0E1030', fur: '#232A5C', rim: '#5A73B8', white: '#F2F7FF', whiteSh: '#B4C8EC', pink: '#E8CF7A', eye: '#F3E06A', whisk: '#F2F7FF' };
  const DAY = { far: '#2D1C36', ink: '#23122B', fur: '#3B2745', rim: '#7A5681', white: '#FFF7EB', whiteSh: '#E6CDC4', pink: '#E08A92', eye: '#D3DC72', whisk: '#FFF7EB' };

  // ---------- the cat ----------
  // Front head. 247 half-width. tx, ty turn; lid 0 wide..1 shut; grump slant; pw pupil width 0..1; lx, ly gaze.
  function ear(sx, r, o) { at(sx * 128, -138, 1, r * sx, () => { const P = S([[sx * -40, 70], [sx * -52, -10], [sx * -10, -84], [sx * 14, -104], [sx * 34, -98], [sx * 46, -30], [sx * 34, 70]]), I = S([[sx * -40, 40], [sx * -8, -62], [sx * 18, -84], [sx * 30, -60], [sx * 42, 30]]); sil([P], PAL.fur); if (!o.back) { g.fillStyle = PAL.pink; g.fill(I); } else { inside(P, () => { g.fillStyle = PAL.rim; g.fill(poly(sx < 0 ? [[80, 60], [70, -110], [-10, -110], [-52, 60], [-20, 60], [6, -60]].map(q => [-q[0], q[1]]) : [[-80, 60]])); }); } }); }
  function eye(x, y, k, o, side) {
    const lid = (side > 0 ? o.lidL : o.lidR) ?? o.lid ?? .22, low = o.low ?? 0, gr = (o.grump ?? 1) * -14 * side, a = 52 * k, b = 50, E = ell(x, y, a, b), top = y - b + lid * (2 * b - (low ? 0 : 14)) , bend = lid > .8 ? 26 * (o.smile ? -1 : 1) : -8;
    if (lid > .97) { const c = new Path2D(); c.moveTo(x - a, y + 6 - gr * .2); c.quadraticCurveTo(x, y + 6 + bend * 1.3, x + a, y + 6 + gr * .2); return line(c, PAL.lash || PAL.ink, 1.15 * (PAL.lash ? .9 : 1)); }
    const C = new Path2D(); C.moveTo(x - 90, top + gr * 1.5); C.quadraticCurveTo(x, top + bend, x + 90, top - gr * 1.5); C.lineTo(x + 90, y + 90); C.lineTo(x - 90, y + 90); C.closePath();
    line(E, PAL.ink, 2); g.save(); g.fillStyle = PAL.fur; g.fill(ell(x, y, a + lw(1), b + lw(1)));
    g.clip(C); line(E, PAL.ink, 2); g.fillStyle = PAL.eye; g.fill(E); g.clip(E);
    g.fillStyle = PAL.eyeSh || '#A9B455'; g.save(); g.translate(0, -b * 1.55); g.fill(ell(x, y, a * 1.3, b)); g.restore();
    const pw = o.pw ?? .2, px = x + (o.lx || 0) * 24 * k, py = y + (o.ly || 0) * 20, rx = mix(8, 43, pw) * k, ry = mix(38, 45, pw), Q = ell(px, py, rx, ry);
    g.fillStyle = PAL.ink; g.fill(Q); if (o.reflect) { g.save(); g.clip(Q); o.reflect(px, py, rx, ry, side); g.restore(); }
    g.globalAlpha *= o.hl ?? 1; g.fillStyle = '#FFFDF2'; g.fill(ell(px - rx * .42, py - ry * .45, mix(3, 9, pw), mix(5, 12, pw)));
    g.restore();
    g.save(); g.clip(ell(x, y, a + lw(1), b + lw(1))); const T = new Path2D(); T.moveTo(x - 90, top + gr * 1.5); T.quadraticCurveTo(x, top + bend, x + 90, top - gr * 1.5); line(T, PAL.ink, 1.7); g.restore();
  }
  const BLAZE = [[8, -172], [-2, -118], [24, -62], [17, -22], [44, 14], [84, 44], [106, 84], [96, 120], [80, 122], [66, 146], [46, 144], [28, 166], [-6, 168], [-26, 154], [-52, 146], [-66, 122], [-90, 118], [-100, 82], [-78, 44], [-40, 14], [-16, -26], [-22, -66], [-26, -104], [-10, -142]];
  const HEAD = () => S([[-247, 12], [-228, -78], [-160, -158], [-62, -193], [40, -195], [150, -164], [226, -82], [247, 12], [226, 98], [150, 168], [40, 199], [-50, 199], [-154, 168], [-228, 98]]);
  function headFront(o = {}) {
    const tx = o.tx || 0, ty = o.ty || 0, P = HEAD();
    g.save(); g.translate(-tx * 14, -ty * 6); ear(-1, o.earL || 0, o); ear(1, o.earR || 0, o); g.restore();
    sil([P], PAL.fur); rim(P, 26, 8);
    if (o.back) return;
    inside(P, () => { g.translate(tx * 58, ty * 34); at(0, 0, [1 - Math.abs(tx) * .1, 1], 0, () => {
      g.fillStyle = PAL.white; g.fill(S(BLAZE)); const m = o.mouth || 'frown';
      eye(-88, -26, tx < 0 ? 1 + tx * .3 : 1, o, 1); eye(94, -26, tx > 0 ? 1 - tx * .3 : 1, o, -1);
      const N = S([[-16, 2], [6, -1], [28, 2], [24, 14], [6, 27], [-12, 14]]); sil([N], PAL.pink, .8);
      const M = new Path2D();
      if (m === 'open') { line(S([[6, 28], [6, 40]], true), PAL.ink, 1); sil([ell(6, 72, 22 * (o.mo ?? 1), 30 * (o.mo ?? 1))], '#8C3A4A', .9); }
      else { M.moveTo(6, 28); M.lineTo(6, 46); const d = m === 'smile' ? 14 : m === 'flat' ? 3 : -22; if (m === 'smile') { M.moveTo(-34, 50); M.quadraticCurveTo(-14, 74, 6, 48); M.quadraticCurveTo(26, 74, 46, 50); } else { M.moveTo(-26, 46 - d); M.quadraticCurveTo(-8, 48, 6, 46); M.quadraticCurveTo(20, 48, 38, 46 - d); } line(M, PAL.ink, 1); }
    }); });
    const w = (o.whisk || 0); [[-1, 0], [1, 0]].forEach(([s]) => [[22, 34], [58, 58], [96, 80]].forEach(([y0, y1], i) => line(S([[s * (178 + (s * tx > 0 ? 6 : 0)) + tx * 26, y0 + w * (i - 1) * 6], [s * 150 + tx * 30, y0 * .55 + y1 * .45 - 3], [s * 118 + tx * 40, y1]], true), PAL.whisk, .62)));
  }
  // Head with shoulders for the close shots, in the same units as headFront.
  function bust(o = {}) { const sh = S([[-190, 120], [-290, 260], [-360, 460], [-380, 900], [380, 900], [364, 460], [296, 260], [194, 120], [0, 80]]); sil([sh], PAL.fur); rim(sh, 26, 8); inside(sh, () => { g.fillStyle = PAL.white; at(0, 770, 2.7, 0, () => g.fill(S(BIB))); }); headFront(o); }
  // Tail: a chain whose bend travels from the root to the tip, so the tip always arrives late.
  function tail(x, y, a, curl, len, w, amp, ph, fur) { const pts = [[x, y]], n = 9; for (let i = 1; i <= n; i++) { a += curl / n + amp * sin(ph - i * .55) / n * 2; x += cos(a) * len / n; y += sin(a) * len / n; pts.push([x, y]); } const P = S(pts, true); sil([{ p: P, w }], fur || PAL.fur); g.save(); g.translate(-w * .2, -w * .2); g.lineCap = 'round'; g.strokeStyle = PAL.rim; g.lineWidth = w * .24; g.stroke(S(pts.slice(1, -1), true)); g.restore(); return pts; }
  const paw = (x, y, a, b, r = 0, toes = true) => at(x, y, 1, r, () => { const P = S([[-a, b * .2], [-a * .8, -b * .8], [0, -b], [a * .8, -b * .8], [a * 1.02, b * .2], [a * .8, b * .9], [0, b], [-a * .8, b * .9]]); sil([P], PAL.white); if (toes) [-.3, .3].forEach(k => line(S([[a * k, b * .9], [a * k * .95, b * .25]], true), PAL.ink, .7)); });
  const BIB = [[-66, -258], [-72, -226], [-58, -204], [-56, -184], [-40, -178], [-36, -160], [-20, -158], [2, -130], [18, -156], [34, -160], [40, -180], [56, -186], [60, -206], [74, -226], [68, -258], [0, -270]];
  // Sitting, facing us. Origin on the ground. legs: optional function drawn over the chest.
  function sitFront(o = {}) {
    const b = o.breath || 0, sq = 1 + b * .02;
    if (o.tail !== false) tail(-110, -34, o.ta ?? 2.6, o.tc ?? 1.2, 150, 58, o.tw ?? .5, o.tp ?? 0);
    const B = S([[-70, -270], [-112 * sq, -196], [-146 * sq, -112], [-146 * sq, -44], [-108, -4], [0, 0], [110, -4], [149 * sq, -44], [150 * sq, -112], [116 * sq, -196], [74, -270], [0, -290]]);
    sil([B], PAL.fur); rim(B, 14, 6); inside(B, () => { g.fillStyle = PAL.white; at(3 + (o.hx || 0) * .3, b * -3, 1, 0, () => g.fill(S(BIB))); });
    [[-78, -17], [90, -17]].forEach(q => paw(q[0], q[1], 27, 19));
    if (!o.noLegs) { line(S([[-76, -120], [-66, -70], [-56, -30]], true), PAL.ink, .9); line(S([[80, -120], [72, -70], [66, -30]], true), PAL.ink, .9); line(S([[4, -118], [4, -26]], true), PAL.ink, 1.3); paw(-24, -13, 24, 17); if (!o.reach) paw(34, -13, 24, 17); }
    if (o.reach) { const [x, y] = o.reach, l = { p: S([[52, -196], [(52 + x) / 2 + 4, Math.max(-150, (y - 196) / 2 + 26)], [x, y]], true), w: 50 }; sil([l], PAL.fur); g.lineWidth = 60; g.strokeStyle = PAL.fur; g.stroke(S([[20, -190], [46, -192]], true)); at(x, y, 1, o.reachR ?? -1.35, () => paw(0, 0, 25, 19)); }
    if (o.legs) o.legs();
    at(3 + (o.hx || 0), -356 + (o.hy || 0) - b * 5, .55, o.hr || 0, () => headFront(o));
  }
  // Sitting, back to us.
  function sitBack(o = {}) {
    const b = o.breath || 0, sq = 1 + b * .02, fluff = o.fluff || 0;
    [[-112, -14], [116, -14]].forEach(q => paw(q[0], q[1], 30, 18, 0, false));
    const B = S([[-66, -276], [-108 * sq, -196], [-140 * sq, -112], [-140 * sq, -44], [-104, -4], [0, 4], [106, -4], [143 * sq, -44], [144 * sq, -112], [112 * sq, -196], [68, -276], [0, -290]]);
    const hy = -352 + (o.hy || 0) - b * 5, M = new DOMMatrix().translate(o.hx || 0, hy).rotate((o.hr || 0) * 57.3).scale(.55), Hd = new Path2D(); Hd.addPath(HEAD(), M);
    at(o.hx || 0, hy, .55, o.hr || 0, () => { ear(-1, o.earL || 0, { back: true }); ear(1, o.earR || 0, { back: true }); });
    sil([B, Hd], PAL.fur); rim(B, 14, 6); rim(Hd, 14, 5); g.fillStyle = PAL.fur; g.fill(S([[-50, -296], [54, -296], [66, -262], [0, -230], [-60, -262]]));
    tail(100, -30, o.ta ?? 3.3, o.tc ?? -.6, 190, 56 + fluff * 26, o.tw ?? .5, o.tp ?? 0);
  }
  // Two-bone leg from hip to foot. bend +1 knee forward, -1 backward.
  function knee(hx, hy, fx, fy, l1, l2, bend) { const dx = fx - hx, dy = fy - hy, d = cl(Math.hypot(dx, dy), 1, l1 + l2 - 1), a = Math.atan2(dy, dx), c = Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [hx + cos(a - c * bend) * l1, hy + sin(a - c * bend) * l1]; }
  const leg = (hx, hy, fx, fy, bend, w = 52) => { const k = Math.max(1, Math.hypot(fx - hx, fy - hy) / 112); return { p: S([[hx, hy], knee(hx, hy, fx, fy, 62 * k, 56 * k, bend), [fx, fy]], true), w }; };
  // Side head, facing right. Half-width 115.
  function headSide(o = {}) {
    const e1 = o.ear || 0; at(14, -84, 1, .1 + e1, () => { sil([S([[-34, 24], [-14, -26], [6, -40], [20, -28], [36, 20]])], PAL.fur); });
    const P = S([[-118, 8], [-104, -50], [-60, -88], [0, -99], [54, -88], [92, -54], [106, -20], [115, 6], [112, 34], [94, 66], [54, 90], [0, 98], [-60, 86], [-106, 50]]);
    sil([P], PAL.fur); rim(P, 14, 4);
    inside(P, () => {
      g.fillStyle = PAL.white; g.fill(S([[60, -84], [66, -60], [82, -34], [84, -8], [64, 14], [52, 40], [60, 62], [84, 66], [130, 50], [130, -20], [96, -60], [74, -84]]));
      at(52, -14, [.52, .56], 0, () => eye(0, 0, .98, { lid: .16, ...o }, -1));
    });
    sil([S([[100, -14], [116, -14], [118, -4], [108, 4]])], PAL.pink, .8); const M = new Path2D(); if (o.open) sil([ell(100, 34, 9, 12)], '#8C3A4A', .8); else { M.moveTo(108, 4); M.quadraticCurveTo(110, 16, 92, 28); line(M, PAL.ink, .9); }
    [[-22, 28], [-24, 44], [-18, 62]].forEach(([x, y], i) => line(S([[x, y + (i - 1) * 4], [16, 34 + i * 10]], true), PAL.whisk, .55));
    at(-38, -78, 1, e1, () => { const E = S([[-30, 26], [-16, -22], [2, -46], [16, -40], [30, -8], [46, 22]]); sil([E], PAL.fur); g.fillStyle = PAL.pink; g.fill(S([[-12, 20], [-2, -20], [6, -32], [18, -12], [32, 14]])); });
  }
  // Side body facing right. o.f = four feet [near front, far front, near hind, far hind], coordinates from the ground point under the belly.
  function side(o) {
    const hipX = o.hip?.[0] ?? -92, hipY = o.hip?.[1] ?? -168, chX = o.ch?.[0] ?? 92, chY = o.ch?.[1] ?? -172, arch = o.arch || 0, F = o.f;
    const lift = q => q[2] || 0;
    const L = [leg(chX + 6, chY + 46, F[0][0], F[0][1] - 26, 1), leg(chX + 34, chY + 40, F[1][0], F[1][1] - 26, 1), leg(hipX - 4, hipY + 40, F[2][0], F[2][1] - 26, -1, 58), leg(hipX + 28, hipY + 44, F[3][0], F[3][1] - 26, -1, 56)];
    const foot = q => paw(q[0] + 7, q[1] - 15, 27, 16, q[2] || 0);
    [1, 3].forEach(i => { sil([L[i]], PAL.far || '#261630'); }); PAL_white(() => { foot(F[1]); foot(F[3]); });
    tail(hipX - 66, hipY - 26, o.ta ?? 4.1, o.tc ?? 1, 220, 58, o.tw ?? .5, o.tp ?? 0);
    const mx = (hipX + chX) / 2, my = (hipY + chY) / 2;
    const B = S([[hipX - 92, hipY + 24], [hipX - 88, hipY - 46], [hipX - 34, hipY - 92], [mx, my - 104 - arch], [chX + 26, chY - 92], [chX + 78, chY - 40], [chX + 80, chY + 26], [chX + 44, chY + 74], [mx, my + 88 - arch * .7], [hipX + 10, hipY + 84], [hipX - 62, hipY + 78]]);
    sil([B, L[0], L[2]], PAL.fur); rim(B, 14, 12); g.save(); g.lineCap = 'round'; g.strokeStyle = PAL.fur; [L[0], L[2]].forEach(l => { g.lineWidth = l.w - 2; g.stroke(l.p); }); g.restore();
    inside(B, () => { g.fillStyle = PAL.white; g.fill(S([[chX + 4, chY - 60], [chX + 8, chY - 12], [chX + 20, chY + 2], [chX + 20, chY + 24], [chX + 36, chY + 32], [chX + 36, chY + 60], [chX + 62, chY + 78], [chX + 100, chY + 40], [chX + 120, chY - 20], [chX + 90, chY - 70]])); });
    line(S([[hipX + 26, hipY + 78], [hipX + 44, hipY + 64], [hipX + 52, hipY + 46]], true), PAL.ink, .9);
    foot(F[2]); foot(F[0]);
    at(chX + 88 + (o.hx || 0), chY - 96 + (o.hy || 0), 1.18, o.hr || 0, () => headSide(o));
  }
  const PAL_white = f => { const w = PAL.white; PAL = { ...PAL, white: PAL.whiteSh }; f(); PAL = { ...PAL, white: w }; };
  // Planted walk: the foot moves back with the ground for 62% of the step, then lifts and swings.
  const step = (ph, stride, lift) => { ph = (ph % 1 + 1) % 1; const st = .62; if (ph < st) return [stride * (.5 - ph / st), 0, 0]; const q = (ph - st) / (1 - st); return [stride * (-.5 + io(q)), -sin(q * Math.PI) * lift, sin(q * Math.PI) * .5 - (q > .7 ? .3 : 0)]; };
  const walk = (dist, o = {}) => { const st = 120, ph = dist / st * .62, f = [[98, 0], [128, .5], [-96, .78], [-66, .28]].map(([x, k]) => { const [dx, dy, r] = step(ph + k, st, 34); return [x + dx, dy, r]; }); const bob = sin(ph * TAU * 2) * 4; side({ f, hip: [-96, -176 + bob], ch: [96, -178 - bob], hx: sin(ph * TAU * 2 + .6) * 5, ...o }); };
  // Gallop: stretch, land on the front, gather, push off.
  const gallop = (ph, o = {}) => {
    const c = cos(ph * TAU), s = sin(ph * TAU), sw = (hx, hy, a, fold, r) => { const l = 146 - fold * 66; return [hx + sin(a) * l, hy + cos(a) * l + 26, -a * .75]; }, stretch = c;
    const hip = [-96 - stretch * 18, -190 - Math.max(0, s) * 26 + Math.max(0, -s) * 6], ch = [96 + stretch * 18, -190 + Math.max(0, s) * 14 - Math.max(0, -s) * 22], fold = x => Math.max(0, x);
    const f = [sw(ch[0], ch[1] + 40, 1.28 * cos(ph * TAU), fold(-sin(ph * TAU)), 0), sw(ch[0] + 26, ch[1] + 40, 1.28 * cos(ph * TAU - .7), fold(-sin(ph * TAU - .7)), 0), sw(hip[0], hip[1] + 40, -1.3 * cos(ph * TAU + .25), fold(sin(ph * TAU + .25)), 0), sw(hip[0] + 30, hip[1] + 40, -1.3 * cos(ph * TAU - .4), fold(sin(ph * TAU - .4)), 0)];
    side({ f, hip, ch, arch: -stretch * 34, ta: 3.5 + s * .25, tc: .5, tw: .9, tp: ph * TAU, hy: s * 8 - 6, hr: -.06 + s * .05, ear: -.35, lid: .05, ...o });
  };

  // Asleep on his back, belly up, head to the left. tw twitches the dreaming hind paw.
  function belly(o = {}) {
    const b = o.breath || 0, lx = (x, y, x2, y2, k = 1) => ({ p: S([[x, y], [(x + x2) / 2 - 8 * k, (y + y2) / 2 - 12], [x2, y2]], true), w: 48 }), d = o.dream || 0;
    tail(150, -34, .15, -.5, 170, 54, .35, o.tp || 0);
    const far = [lx(-40, -120, -30, -206), lx(110, -110, 150, -196 + d * 8, -1)]; sil(far, PAL.far || '#261630'); PAL_white(() => { paw(-30, -214, 24, 18, -2.7, false); paw(158, -204 + d * 10, 26, 18, 2.7 + d * .2, false); });
    const B = S([[-160, -60], [-130, -128], [-40, -158 - b * 9], [50, -164 - b * 10], [126, -132], [172, -78], [160, -18], [100, 2], [-90, 2], [-150, -16]]);
    sil([B], PAL.fur); rim(B, 12, 12); inside(B, () => { g.fillStyle = PAL.white; g.fill(S([[-180, -150], [-60, -170], [-20, -164], [-34, -146], [-24, -134], [-48, -122], [-46, -104], [-74, -100], [-84, -80], [-110, -84], [-140, -60]])); });
    const near = [lx(-84, -112, -100, -204 - b * 5), lx(84, -96, 96, -198 - b * 6 + d * 14, -1)]; sil(near, PAL.fur); inside(B, () => { near.forEach(l => { g.lineCap = 'round'; g.lineWidth = l.w; g.strokeStyle = PAL.fur; g.stroke(l.p); }); });
    paw(-104, -212 - b * 5, 25, 18, 2.6); paw(104, -208 - b * 6 + d * 16, 28, 19, -2.7 + d * .25);
    at(-214, -88 - b * 3, .53, -1.62 + b * .03 + (o.nod || 0), () => headFront({ lid: 1, mouth: 'smile', earL: .12, earR: -.1 + d * .1, whisk: d, ...o }));
  }

  // ---------- shadow creatures ----------
  const SH = '#0B0A26', GLOW = '#2B3585', PALE = '#F6F2C6';
  // w half width, h height, t clock for the wobble. Eyes look at lx, ly. Arms end in soft three-finger hands.
  function shade(o) {
    const { w, h, t = now } = o, k = o.k ?? 1, T2 = two(t), n = 18, pts = [], lean = o.lean || 0, nz = o.nz ?? 1;
    for (let i = 0; i <= n; i++) { const a = Math.PI * i / n, c = -cos(a), up = Math.pow(sin(a), .52), j = (sin(i * .9 + T2 * 5) * 5 + sin(i * 1.7 - T2 * 7) * 3) * nz * (w / 110) * (.45 + .55 * Math.abs(c)); const wd = w * (1 + (o.foot ?? .16) * (1 - up) ** 2 - (o.waist || 0) * sin(up * Math.PI)); pts.push([c * wd + lean * up * up * w + c * j, -h * up - Math.abs(c) * 0 + (sin(a)) * -j]); }
    for (let i = 1; i < 7; i++) { const x = w * (1.1 - i * .314); pts.push([x, (i % 2 ? 12 : -8) * (w / 110) + sin(T2 * 6 + i) * 4]); }
    const P = S(pts);
    g.save(); g.globalAlpha *= o.alpha ?? 1; g.shadowColor = 'rgba(11,10,38,.75)'; g.shadowBlur = (o.blur ?? 34) * zoom();
    (o.legs || []).forEach(([x, x2, y2, r = 0]) => { g.strokeStyle = g.fillStyle = SH; g.lineCap = 'round'; g.lineWidth = (o.legW || 20); g.stroke(S([[x, -20], [(x + x2) / 2 + 10, y2 / 2 - 4], [x2, y2]], true)); g.fill(ell(x2 + 14, y2 + 2, 26, 12, r)); });
    const arm = q => { const [x1, y1, x2, y2, sag = 40, aw = 22, spread = 1] = q; g.strokeStyle = SH; g.lineCap = 'round'; const M = [(x1 + x2) / 2, (y1 + y2) / 2 + sag], an = Math.atan2(y2 - M[1], x2 - M[0]); g.lineWidth = aw; g.stroke(S([[x1, y1], M, [x2, y2]], true)); [-.75, 0, .75].forEach((f, i) => { const wv = sin(T2 * 9 + i * 2) * .14, a1 = an + f * spread + wv, l = aw * (i === 1 ? 2.1 : 1.7); g.lineWidth = aw * .72; g.stroke(S([[x2, y2], [x2 + cos(a1) * l * .6, y2 + sin(a1) * l * .6], [x2 + cos(a1 + f * -.5) * l, y2 + sin(a1 + f * -.5) * l]], true)); }); };
    (o.armsBack || []).forEach(arm);
    g.fillStyle = SH; g.fill(P); g.shadowBlur = 0;
    inside(P, () => { g.strokeStyle = GLOW; g.lineWidth = w * .16; g.save(); g.translate(w * -.02, h * .012); g.stroke(P); g.restore(); g.fillStyle = SH; g.globalAlpha = 1; g.save(); g.translate(w * .1, h * .05); g.fill(P); g.restore(); });
    g.shadowBlur = (o.blur ?? 34) * .4 * zoom(); (o.arms || []).forEach(arm); g.shadowBlur = 0;
    // ink that comes loose and floats up
    g.fillStyle = SH; for (let i = 0; i < (o.drops ?? 5); i++) { const q = (t * (.5 + rnd(i) * .4) + rnd(i + 9)) % 1, x = (rnd(i + 3) * 2 - 1) * w * .8; g.fill(ell(x + lean * w + sin(t * 3 + i) * 8, -h * (.86 + q * .42) + Math.abs(rnd(i + 3) * 2 - 1) * h * .1, sin(Math.min(1, q * 3) * 1.57) * (1 - q) * w * .11, sin(Math.min(1, q * 3) * 1.57) * (1 - q) * w * .15)); }
    const e = o.eyes || {}, op = e.open ?? 1, s = (e.s ?? .24) * w, gx = (e.gap ?? .36) * w, ey = -h * (e.y ?? .7), ex = lean * w * .55 + (e.x || 0) * w;
    [[-1, 1, 1], [1, e.r ?? .86, 1.0]].forEach(([d, q]) => { const opn = cl(d > 0 ? e.openR ?? op : op, 0, 1.4); if (opn < .04) return; at(ex + d * gx + (e.lx || 0) * w * .1, ey + (d > 0 ? -4 : 0), 1, (e.tilt || 0) * d, () => { const E = ell(0, 0, s * q, s * q * 1.12 * opn); g.shadowColor = 'rgba(246,242,198,.55)'; g.shadowBlur = 22 * zoom(); g.fillStyle = PALE; g.fill(E); g.shadowBlur = 0; inside(E, () => { g.fillStyle = SH; const pr = s * (e.p ?? .3); g.fill(ell((e.lx || 0) * s * .48, (e.ly || 0) * s * .48, pr, pr * 1.1)); g.fillStyle = 'rgba(11,10,38,.12)'; g.fillRect(-s * 2, -s * 2, s * 4, s * 1.1); }); }); });
    if (o.mouth) { g.fillStyle = '#5A66B8'; g.fill(ell(ex + (e.lx || 0) * w * .1, ey + s * 1.9, s * .34 * o.mouth, s * .46 * o.mouth)); }
    g.restore();
  }

  // ---------- props ----------
  function glass(o = {}) { // origin: middle of the base
    const P = poly([[-40, 0], [-50, -150], [50, -150], [40, 0]]), s = o.slosh || 0, lv = o.level ?? -96;
    g.save(); g.fillStyle = PAL === VIEW ? 'rgba(234,244,255,.45)' : 'rgba(220,232,240,.28)'; g.fill(P);
    if (!o.empty) inside(P, () => { g.fillStyle = PAL === VIEW ? '#7FC0F5' : '#7FA3B8'; g.fill(poly([[-60, lv + s], [60, lv - s], [60, 10], [-60, 10]])); g.fillStyle = PAL === VIEW ? '#D9F0FF' : '#B9D0DA'; g.fill(poly([[-60, lv + s], [60, lv - s], [60, lv - s + 9], [-60, lv + s + 9]])); });
    line(P, PAL.ink, 1.1); line(S([[-32, -126], [-26, -40]], true), '#FFFFFF', .8); g.restore();
  }
  const SEG = [['a', [2, 0, 26, 0]], ['b', [28, 2, 28, 24]], ['c', [28, 28, 28, 50]], ['d', [2, 52, 26, 52]], ['e', [0, 28, 0, 50]], ['f', [0, 2, 0, 24]], ['g', [3, 26, 25, 26]]], DIG = { 1: 'bc', 2: 'abged', 3: 'abgcd' };
  function clock(on = true) { // alarm clock reading 3:12, origin at the bottom centre
    [[-62, -4], [62, -4]].forEach(q => sil([ell(q[0], q[1], 12, 8)], '#4A2436')); const B = S([[-88, -46], [-84, -92], [-40, -100], [40, -100], [84, -92], [88, -46], [84, -12], [40, -6], [-40, -6], [-84, -12]]);
    sil([B], '#7A3A34'); sil([poly([[-70, -88], [70, -88], [70, -20], [-70, -20]])], '#2A0F22', .7); g.save(); g.lineCap = 'round'; g.lineWidth = 7; g.shadowColor = '#FF8A4C'; g.shadowBlur = 16 * zoom();
    [[3, -60], [1, -16], [2, 26]].forEach(([d, x]) => SEG.forEach(([k, q]) => { const l = DIG[d].includes(k); if (!l) return; g.strokeStyle = '#FFB36B'; const L = new Path2D(); L.moveTo(x + q[0], -80 + q[1]); L.lineTo(x + q[2], -80 + q[3]); g.stroke(L); }));
    if (on) { g.fillStyle = '#FFB36B'; g.fill(ell(-13, -64, 4.5, 4.5)); g.fill(ell(-13, -42, 4.5, 4.5)); } g.restore();
  }
  // Sound you can see: flat rings on the floor (fy squash), or round ones in the air.
  function ripples(x, y, t, n = 3, r = 220, fy = .34, col = '#FFF6C2') { if (t < 0) return; for (let i = 0; i < n; i++) { const q = (t - i * .09) / .75; if (q <= 0 || q >= 1) continue; g.save(); g.globalAlpha = (1 - q) * .95; g.strokeStyle = col; g.lineWidth = mix(11, 3, q); g.stroke(ell(x, y, r * out(q), r * out(q) * fy)); g.restore(); } }
  const blob = (x, y, a, b, al) => { main.save(); main.globalAlpha = al; main.fillStyle = PAL === VIEW ? '#16205A' : '#1A0820'; main.fill(ell(x, y, a, b)); main.restore(); };
  // Broken glass: ballistic pieces that land and stay.
  function shards(x, y, t, n = 22, fy = .4) { for (let i = 0; i < n; i++) { const a = rnd(i) * TAU, sp = 130 + rnd(i + 40) * 330, vz = 320 + rnd(i + 80) * 620, G = 2400, tl = 2 * vz / G, q = Math.min(t, tl), z = vz * q - G * q * q / 2, s = 10 + rnd(i + 20) * 26, d = cos(a) * sp * q * 1.7; at(x + d, y + sin(a) * sp * q * fy - z, 1, a + q * 14 * (rnd(i + 5) - .5) * (t < tl ? 1 : 1), () => { const P = poly([[-s, s * .3], [s * .2, -s * .7], [s, s * .5]]); g.fillStyle = PAL === VIEW ? '#D6EEFF' : '#A9C4CC'; g.fill(P); line(P, PAL.ink, .7); }); } }
  function puddle(x, y, k) { if (k <= 0) return; const P = S([[-190, 0], [-140, -30], [-60, -26], [10, -40], [110, -28], [180, -6], [150, 26], [60, 22], [-20, 38], [-120, 26]].map(q => [x + q[0] * k, y + q[1] * k])); g.fillStyle = PAL === VIEW ? '#8CC8F5' : '#7F8FA0'; g.globalAlpha = .8; g.fill(P); g.globalAlpha = 1; line(P, PAL.ink, .7); line(S([[x - 90 * k, y - 8 * k], [x - 30 * k, y - 14 * k]], true), '#fff', .7); }

  // ---------- camera, plates, compositing ----------
  const both = f => { f(main); f(ink); }, IM = n => $('#' + n);
  const cam = (s = 1, cx = 540, cy = 960, fx = 540, fy = 960, rot = 0, free) => { if (!free && s >= 1) { cx = cl(cx, fx / s, W - (W - fx) / s); cy = cl(cy, fy / s, H - (H - fy) / s); } both(c => { c.setTransform(1, 0, 0, 1, 0, 0); c.translate(fx, fy); c.scale(s, s); if (rot) c.rotate(rot); c.translate(-cx, -cy); }); };
  const plate = (n, x = 0, y = 0, w = W, h = H) => main.drawImage(IM(n), x, y, w, h);
  const flush = () => { main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.drawImage(ink.canvas, 0, 0); main.restore(); ink.save(); ink.setTransform(1, 0, 0, 1, 0, 0); ink.clearRect(0, 0, W, H); ink.restore(); };
  const full = f => { main.save(); main.setTransform(1, 0, 0, 1, 0, 0); f(main); main.restore(); };
  const dim = a => full(c => { c.fillStyle = 'rgba(20,6,28,' + a + ')'; c.fillRect(0, 0, W, H); });
  const vignette = (a = .5) => full(c => { const G = c.createRadialGradient(540, 900, 520, 540, 900, 1250); G.addColorStop(0, 'rgba(24,8,32,0)'); G.addColorStop(1, 'rgba(24,8,32,' + a + ')'); c.fillStyle = G; c.fillRect(0, 0, W, H); });
  const motes = (t, col, x, y, w, h) => { for (let i = 0; i < 14; i++) { const q = (t * .06 * (1 + rnd(i)) + rnd(i + 2)) % 1; ink.save(); ink.globalAlpha = sin(q * Math.PI) * .55; ink.fillStyle = col; ink.fill(ell(x + rnd(i + 7) * w + sin(t + i) * 14, y + h * (1 - q), 3.2, 3.2)); ink.restore(); } };
  // The cat's own eye around everything he sees.
  function slit(open, pulse = 0) {
    const o = open * (1 + .012 * sin(now * 2.2)) + pulse, w = 636 * o, hh = 1010 + 130 * o, cy = 900;
    full(c => {
      const P = new Path2D(); P.moveTo(540, cy - hh); P.bezierCurveTo(540 + w * .55, cy - hh, 540 + w, cy - hh * .62, 540 + w, cy); P.bezierCurveTo(540 + w, cy + hh * .62, 540 + w * .55, cy + hh, 540, cy + hh); P.bezierCurveTo(540 - w * .55, cy + hh, 540 - w, cy + hh * .62, 540 - w, cy); P.bezierCurveTo(540 - w, cy - hh * .62, 540 - w * .55, cy - hh, 540, cy - hh); P.closePath();
      const R = new Path2D(); R.rect(-50, -50, W + 100, H + 100); R.addPath(P); c.save(); c.clip(R, 'evenodd'); c.fillStyle = '#C9CF5E'; c.fillRect(0, 0, W, H);
      c.lineCap = 'round'; for (let i = 0; i < 120; i++) { const a = i / 120 * TAU, j = rnd(i + 3), r1 = 1.02 + j * .1, r2 = 1.2 + rnd(i) * .5 + .02 * sin(now * 3 + i); c.strokeStyle = i % 3 ? '#A5AE45' : '#E6E88F'; c.lineWidth = 7 + j * 12; c.beginPath(); c.moveTo(540 + cos(a) * w * r1, cy + sin(a) * hh * .86 * r1); c.lineTo(540 + cos(a) * (w * r2 + 60), cy + sin(a) * (hh * .86 * r2 + 60)); c.stroke(); }
      c.restore(); c.lineJoin = 'round'; c.strokeStyle = 'rgba(14,16,48,.28)'; c.lineWidth = 58; c.stroke(P); c.strokeStyle = '#0E1030'; c.lineWidth = 30; c.stroke(P);
    });
  }
  const snap = (t, from = .55) => mix(from, 1, back(p(t, 0, .34)));
  const arm = (which, x, y, s, r, v, py = 0) => { // hand sheet; x, y = where the wrist lands
    const q = which === 'hang' ? [60, 50, 260, 1140, 175, 890] : [540, 90, 710, 970, 690, 780]; at(x, y, s, r, () => g.drawImage(IM(v ? 'cat-hands-v' : 'cat-hands'), q[0], q[1], q[2], q[3], q[0] - q[4], q[1] - q[5], q[2], q[3])); };

  // ---------- shots. u = seconds since the shot began, d = its length ----------
  const N_S1 = u => { // the idle of the opening frame, periodic enough to loop
    const f = two(u);
    return { fluff: out(p(f, .85, 1.05)), earL: keys(f, [[0, 0], [.2, 0], [.34, -.3], [.5, 0], [.8, 0], [.92, .18]]), earR: keys(f, [[0, 0], [.35, 0], [.5, .3], [.66, 0], [.8, 0], [.92, -.18]]), hr: keys(f, [[0, 0], [.2, 0], [.45, .1], [.75, .1], [.9, 0]]), hy: keys(f, [[0, 0], [.8, 0], [.92, -20], [1.1, -14]]), tw: keys(f, [[0, .5], [.7, .5], [1, 1.1]]), tp: f * 6, breath: sin(f * 3.4) }; };
  const room = (u, z) => { cam(z, 575, 1000, 540, 960); plate('cat-room'); g = ink; };
  const shots = {
    corner(u) { PAL = NIGHT; room(u, mix(1, 1.07, p(u, 0, 1.9))); motes(u, '#FFD9A0', 500, 1050, 380, 500); at(255, 757, .95, 0, () => clock(u % 1 < .5)); blob(560, 1408, 190, 30, .45); at(560, 1410, 1.12, 0, () => sitBack(N_S1(u))); flush(); const fl = (u > .54 && u < .6) || (u > .68 && u < 1.0); dim(fl ? .5 : .06); vignette(.5); if (u > .68 && u < 1.0) { cam(mix(1, 1.07, p(u, 0, 1.9)), 575, 1000, 540, 960); const op = keys(two(u), [[.68, .3], [.76, 1], [.9, 1], [.96, .1]]); at(607, 742, 1.15, 0, () => { g.shadowColor = 'rgba(246,242,198,.7)'; g.shadowBlur = 26; g.fillStyle = PALE; [[-34, 25], [32, 21]].forEach(([x, r]) => g.fill(ell(x, 0, r, r * 1.15 * op))); g.shadowBlur = 0; g.fillStyle = '#120A22'; if (op > .5) [[-32, 8], [33, 7]].forEach(([x, r]) => g.fill(ell(x, 8, r, r))); }); flush(); } },
    eyes(u) { // into his pupil, where the corner is not empty
      PAL = NIGHT; const f = two(u), zq = p(u, 1.32, 2), z = Math.pow(7.23, zq * zq * (3 - 2 * zq)), k = 2.08, q2 = p(u, 1.32, 1.66); const cx2 = mix(540, 540 - 84 * k + 1, io(q2)), cy2 = mix(890, 890 - 23.9 * k, io(q2)), fx2 = mix(540, 546, zq), fy2 = mix(890, 660, zq * zq); cam(z, cx2, cy2, fx2, fy2, 0, true);
      main.save(); main.filter = 'blur(10px)'; main.drawImage(IM('cat-table'), -260, -400, 1600, 2843); main.restore(); g = ink; LW = 12 * Math.sqrt(z);
      const op = keys(f, [[.62, 0], [.78, 1], [.98, 1], [1.02, .1], [1.1, 1]]), sq = wob(f - .45, .03, 3, 5);
      const refl = (x, y, rx, ry) => { g.fillStyle = '#4B3667'; g.fillRect(x - rx, y - ry, rx * 2, ry * 2); g.fillStyle = '#382651'; g.beginPath(); g.moveTo(x + 4, y - ry); g.lineTo(x + 4, y + 10); g.lineTo(x + rx, y + 20); g.lineTo(x + rx, y - ry); g.fill(); g.fillStyle = '#6B4A6E'; g.beginPath(); g.moveTo(x - rx, y + 24); g.lineTo(x + 4, y + 10); g.lineTo(x + rx, y + 22); g.lineTo(x + rx, y + ry); g.lineTo(x - rx, y + ry); g.fill(); const r = out(p(f, .4, .7)); at(x + 4, y + 24, .22, 0, () => { g.fillStyle = '#120A22'; g.fill(S([[-70, 6], [-56, -90 * r], [-20, -150 * r], [24, -146 * r], [58, -84 * r], [74, 6]])); g.fillStyle = PALE; g.fill(ell(-22, -98 * r, 15, 18 * op)); g.fill(ell(24, -100 * r, 13, 16 * op)); g.fillStyle = '#120A22'; if (op > .5) { const dn = mix(0, 6, p(f, 1.1, 1.3)); g.fill(ell(-20, -98 * r + dn, 5, 5.4)); g.fill(ell(25, -100 * r + dn, 4.6, 5)); } }); };
      at(540, 890, [k * (1 + sq), k * (1 - sq)], 0, () => bust({ hl: 1 - p(u, 1.32, 1.5), lid: keys(f, [[0, .26], [.3, .26], [.42, 1], [.5, .02]]), grump: keys(f, [[.4, 1], [.55, .3]]), pw: keys(f, [[.42, .06], [.75, .96, back]]), lx: 0, earL: keys(f, [[.4, 0], [.55, .18]]), earR: keys(f, [[.4, 0], [.55, -.18]]), whisk: keys(f, [[.4, 0], [.55, -2]]), reflect: u > .42 ? refl : null })); flush(); LW = 7;
      full(c => { c.fillStyle = 'rgba(18,10,34,' + p(u, 1.72, 1.96) + ')'; c.fillRect(0, 0, W, H); if (u > 1.72) { const kz = z / 7.23, ox = fx2 + (540 - 84 * k + 1 - cx2) * z, oy = fy2 + (890 - 23.9 * k - cy2) * z; c.globalAlpha = p(u, 1.72, 1.8); c.translate(ox, oy); c.scale(kz, kz); c.translate(-546, -660); [[470, 66], [622, 57]].forEach(([x, r]) => { c.fillStyle = PALE; c.fill(ell(x, 660, r, r * 1.12)); c.fillStyle = '#120A22'; c.fill(ell(x + 8, 688, 20, 22)); }); } });
    },
    title(u, d) {
      full(c => { c.fillStyle = '#120A22'; c.fillRect(0, 0, W, H); }); PAL = VIEW; cam(); g = ink; const f = two(u), bl = keys(f, [[0, 1], [.5, 1], [.58, .06], [.68, 1]]), lk = p(f, .06, .2) - p(f, .8, .95);
      g.shadowColor = 'rgba(246,242,198,.5)'; g.shadowBlur = 30; g.fillStyle = PALE; [[470, 66], [622, 57]].forEach(([x, r]) => { g.fill(ell(x, 660, r, r * 1.12 * bl)); }); g.shadowBlur = 0; inside(ell(470, 660, 66, 74 * bl), () => { g.fillStyle = '#120A22'; g.fill(ell(470 + 8, 660 + 28 + 6 * lk, 20, 22)); }); inside(ell(622, 660, 57, 64 * bl), () => { g.fillStyle = '#120A22'; g.fill(ell(622 + 4, 660 + 24 + 6 * lk, 18, 20)); });
      g.textAlign = 'center'; [...'Night'].concat([...'shift']).forEach((c, i) => { const row = i > 4, j = i % 5, q = back(p(u, .1 + i * .03, .3 + i * .03)), xs = row ? [330, 442, 527, 602, 706] : [322, 437, 530, 652, 763]; g.save(); g.translate(xs[j], row ? 1195 : 975); g.rotate((rnd(i + Math.floor(now * 6)) - .5) * .05); g.scale(q, q); g.font = '800 236px Night'; g.fillStyle = '#E9E88A'; if (q > .01) g.fillText(c, 0, 0); g.restore(); });
      g.font = '600 40px Night'; g.fillStyle = 'rgba(233,232,138,' + p(u, .4, .6) + ')'; g.fillText('Through their eyes', 540, 1290); flush();
    },
    peel(u) { // the shadow comes off the wall
      PAL = VIEW; const z = mix(1.34, 1.5, io(p(u, 0, 2.8))), f = two(u); cam(z, mix(600, 640, io(p(u, 2.1, 2.9))), 960, 540, 1010); plate('cat-room-v'); g = ink;
      const pop = p(f, 1.55, 1.8), a = keys(f, [[0, .12], [.5, .2], [.9, .55], [1.45, .62], [1.55, .5], [1.75, 1.18], [1.95, .94], [2.1, 1]]), w = keys(f, [[0, 120], [.9, 96], [1.55, 122], [1.75, 72], [1.95, 104], [2.1, 98]]), x = mix(607, 600, pop) + keys(f, [[2.25, 0], [2.7, 40]]), y = mix(1036, 1100, back(pop));
      const flat = 1 - p(f, .2, .9); if (flat > 0) { g.save(); g.globalAlpha = .5 * flat; g.fillStyle = SH; g.fill(S([[430, 1020], [470, 860], [540, 720], [607, 560], [650, 700], [700, 860], [715, 1040], [607, 1036]])); g.restore(); }
      if (pop > 0) { blob(x, y + 4, 120 * pop, 20, .5); ripples(x, y + 10, u - 1.8, 3, 250); }
      const br = u > 2.5 ? 1 : 0;
      at(x, y, 1, 0, () => shade({ w, h: 400 * a, nz: mix(2.2, 1, pop), drops: 7, lean: keys(f, [[1.75, 0], [2.0, -.35], [2.3, -.3], [2.5, .5]]), foot: mix(.5, .12, pop), eyes: { s: .27, open: keys(f, [[.55, 0], [.7, 1], [1.2, 1], [1.25, 0], [1.34, 1.1]]), openR: keys(f, [[.85, 0], [1, 1], [1.2, 1], [1.25, 0], [1.34, 1.1]]), y: .68, lx: keys(f, [[.95, 0], [1.05, -.9], [1.2, -.9], [1.34, 0], [1.9, 0], [2, -1], [2.25, -1], [2.4, 1]]), ly: .1 }, legs: pop > .5 ? [[-40, -46, 0], [36, 40, 0]] : [],
        arms: f > .95 ? [[-w * .7, -230 * a, mix(-w * .8, -w * 1.9, back(p(f, .95, 1.2))) + br * 90, mix(-200, -330, p(f, .95, 1.2)) * mix(1, .6, pop) + br * 50, 46, 19], [w * .7, -230 * a, mix(w * .8, w * 1.8, back(p(f, 1.15, 1.4))), mix(-200, -300, p(f, 1.15, 1.4)) * mix(1, .62, pop), 46, 19]] : [] }));
      flush(); cam(); at(300, 1900 - 60 * out(p(u, 0, .5)), 1.5, 0, () => sitBack({ hr: keys(f, [[1.9, .06], [2.3, .06], [2.6, .16]]), earL: keys(f, [[.6, 0], [.75, .2], [1.7, .2], [1.8, -.25]]), earR: keys(f, [[.6, 0], [.75, -.2]]), tail: 0, breath: sin(u * 3) })); flush(); slit(u < .5 ? mix(.02, 1, out(p(u, 0, .45))) : 1);
    },
    sneak(u) { // two of them on tiptoe; the shadow looks back, the cat admires the wall
      PAL = VIEW; const f = two(u), z = mix(1.02, 1.14, io(p(u, 0, 2.6))); cam(z, mix(490, 540, p(u, 0, 2.6)), 1060, 540, 980); plate('cat-bed-v'); g = ink; hang(true, f, 0);
      const stop = f > .95 && f < 1.78, X = keys(f, [[0, 190], [.95, 520, lin], [1.78, 520], [2.6, 740, lin]]), C = keys(f, [[0, -200], [.98, 165, lin], [1.78, 165], [2.6, 385, lin]]), st = X / 34, up = i => Math.max(0, sin(st + i * Math.PI));
      blob(X, 1376, 110, 18, .4); blob(C, 1392, 150, 20, .4); if (f > .92) ripples(X + 40, 1374, u - .95, 2, 170);
      at(X, 1370, 1, 0, () => shade({ w: 84, h: 330 + (stop ? -34 : 14 * Math.abs(sin(st))), t: u, lean: stop ? -.15 : .3, legs: [[-34, -40 + 26 * sin(st), -44 * up(0)], [30, 34 - 26 * sin(st), -44 * up(1)]].map(q => q), eyes: { s: .27, lx: stop && f > 1.12 ? -1 : .8, ly: stop ? .3 : 0, open: f > 1.05 && f < 1.12 ? .05 : 1, y: .7 }, arms: [[-50, -190, stop ? -92 : -60 + 14 * sin(st), stop ? -250 : -300 + 14 * cos(st), 20, 16], [54, -190, stop ? 96 : 104 + 14 * sin(st), stop ? -250 : -292 - 14 * cos(st), 20, 16]] , drops: 3 }));
      const look = stop && f > 1.14; at(C, 1388, .74, 0, () => walk(C / .74, { ta: 3.5, tc: look ? 2.2 : -.6, tw: look ? .2 : .7, tp: f * 6, lx: look ? -.2 : .8, ly: look ? -.95 : 0, hr: look ? -.22 : .05, hy: look ? -10 : 14, lid: look ? .02 : .22, grump: look ? 0 : 1, ear: look ? .1 : 0 }));
      flush(); slit(snap(u, .8));
    },
    stalk(u, d) { // one paw after the other
      PAL = VIEW; const f = two(u), D = u * 235, sc = 2.25; cam(1); main.save(); main.filter = 'blur(3px)'; main.drawImage(IM('cat-under-v'), 0 - D * sc, -930, 1890, 3360); main.restore(); g = ink; LW = 11;
      blob(300, 1492, 430, 34, .4); blob(1030, 1470, 190, 26, .4); const st = u * 11; at(1035 + sin(st) * 10, 1470, 2.3, 0, () => shade({ w: 84, h: 330, t: u, lean: .35, blur: 14, legs: [[-34, -44 + 26 * sin(st), -40 * Math.max(0, sin(st))], [30, 34 - 26 * sin(st), -40 * Math.max(0, -sin(st))]], drops: 3, eyes: { open: 0 } }));
      at(270, 1490, sc, 0, () => walk(two(u) * 235 + 40, { ta: 3.6, tc: -.5, tw: .7, tp: f * 6, lx: .95, ly: -.1, hy: 34 + sin(u * 11) * 5, hr: .06, lid: f > .62 && f < .7 ? 1 : .3, grump: 1.3, pw: .25, ear: -.05 })); LW = 7; flush(); slit(snap(u, .85));
    },
    reach(u, d) { // ink fingers, a sleeping hand
      PAL = VIEW; const f = two(u), z = mix(1.04, 1.24, io(p(u, 0, d))); cam(z, mix(500, 590, io(p(u, 0, d))), 1010, 540, 960); plate('cat-under-v'); g = ink;
      const tw = wob(f - 1.12, .05, 3.4, 3.2) , back1 = keys(f, [[1.1, 0], [1.22, 1], [1.55, 1], [2.1, 0]]), rch = keys(f, [[0, 0], [.4, .3], [.6, .34], [.95, .66], [1.1, .7], [2.05, .72], [2.45, .97]]);
      handUnder(tw + .012 * sin(u * 2)); blob(215, 1346, 170, 26, .45);
      const hx = mix(330, 612, rch) - back1 * 110, hy = mix(1120, 1088, rch) + back1 * 10;
      at(215, 1340, 1, 0, () => shade({ w: 150, h: 560 - back1 * 60, t: u, lean: mix(.3, .75, rch) - back1 * .4, drops: 6, eyes: { s: .25, lx: .95, ly: back1 ? -.1 : .35, open: f > 1.3 && f < 1.38 ? .06 : back1 ? 1.2 : .82, y: .72 }, mouth: back1 ? .9 : 0, legs: [[-70, -80, 0], [60, 74, 0]], arms: [[60, -330, hx - 215, hy - 1340, 70 - rch * 60, 26, .8], [-60, -300, -120 + 60 * rch, -250 - 60 * back1, 40, 22]] }));
      ripples(760, 1150, f - 1.12, 2, 130, .8); flush(); slit(snap(u, .85));
    },
    idea(u) { // the shadow, the glass, the shadow
      PAL = VIEW; const f = two(u); cam(1); main.save(); main.filter = 'blur(9px)'; main.drawImage(IM('cat-table-v'), -230, -330, 1560, 2772); main.restore(); g = ink; LW = 11;
      const lk = keys(f, [[0, 0], [.38, 0], [.5, 1], [1.0, 1], [1.12, 0]]), nar = p(f, 1.18, 1.32);
      const tx = mix(-.25, .75, lk), hy = wob(f - .45, 8, 3, 5);
      at(470, 900 + hy, 1.62, mix(-.05, .06, lk) + nar * -.04, () => bust({ tx, ty: mix(.55, .1, lk), lx: mix(-.35, .95, lk), ly: mix(.95, .25, lk), lid: f > .4 && f < .47 ? .9 : mix(mix(.14, .04, lk), .42, nar), low: 0, grump: mix(mix(1, .2, lk), 1.5, nar), pw: mix(.35, .85, lk) * (1 - nar * .7), earL: lk * .12, earR: lk * -.12 - nar * .1, whisk: sin(f * 5) * .6 }));
      LW = 12; const gl = lk * (1 - nar); at(872, 1545, 2.5, 0, () => glass({ slosh: sin(u * 5) * 2 })); if (f > .48) { g.save(); g.globalAlpha = 1 - p(u, .5, .95); [-.5, 0, .5].forEach(a => line(S([[872 + sin(a) * 300, 1130 - cos(a) * 60], [872 + sin(a) * 380, 1130 - cos(a) * 130]], true), '#FFF6C2', 1.2)); g.restore(); }
      LW = 7; flush(); slit(1, .05 * p(u, .4, .6) - .1 * nar);
    },
    push(u, d) { // slowly, and without breaking eye contact
      PAL = VIEW; const f = two(u), z = mix(1.14, 1.3, io(p(u, .2, 2.6))); cam(z, mix(520, 610, io(p(u, .6, 2.6))), 1190, 540, 960); plate('cat-table-v'); g = ink;
      const gx = keys(f, [[0, 640], [.55, 640], [.85, 726], [1.35, 726], [1.62, 806], [2.25, 806], [2.6, 893]]), tip = f < 2.6 ? 0 : keys(f, [[2.6, 0], [2.72, .22], [2.86, .08], [3.02, .5], [3.3, 1.7, inn]]), fall = inn(p(f, 2.98, 3.4)) * 1000;
      const px = keys(f, [[0, 500], [.2, 505], [.42, 560], [.55, 571], [.85, 657], [1, 640], [1.25, 640], [1.35, 657], [1.62, 737], [1.8, 725], [2.15, 725], [2.25, 737], [2.6, 824], [2.8, 838], [3.0, 800], [3.25, 640]]), py = keys(f, [[0, 1415], [.2, 1360], [.42, 1290], [.55, 1330], [2.6, 1330], [2.9, 1310], [3.2, 1400]]);
      const us = keys(f, [[1.7, 0], [1.82, 1], [2.1, 1], [2.2, 0]]), sm = p(f, 3.0, 3.1);
      blob(400, 1458, 210, 26, .4); blob(gx, 1452, 86, 15, tip > .3 ? 0 : .4);
      const s = 1.35, X = 395, Y = 1452; at(X, Y, s, 0, () => sitFront({ breath: sin(u * 3), hx: 8 + p(f, .3, .6) * 8 - us * 8, hr: mix(.05, 0, us), tx: mix(.5, 0, us), ty: mix(.5, 0, us), lx: mix(.75, 0, us), ly: mix(.95, 0, us), lid: f > 1.72 && f < 1.8 ? 1 : f > 2.0 && f < 2.1 ? .5 : .3, pw: .18, grump: 1.1, ta: 2.7, tw: .8, tp: f * 5, earR: -.1 * us, reach: [(px - X) / s, (py - Y) / s], mouth: sm ? 'flat' : 'frown' }));
      at(gx + (tip > 0 ? 62 : 0), 1452 + fall, 1.5, tip, () => { g.translate(tip > 0 ? -41 : 0, 0); glass({ slosh: wob(f - .85, 9, 3, 4) + wob(f - 1.62, 9, 3, 4) + (tip ? -tip * 40 : 0) }); });
      [.55, 1.35, 2.25].forEach(t => ripples(gx - 30, 1460, f - t, 2, 130, .28)); flush(); slit(1 - .08 * p(u, 2.2, 2.9));
    },
    smash(u) {
      PAL = VIEW; const hit = .62, f = two(u), t = u - hit, sh = t > 0 && t < .4 ? (1 - t / .4) * 22 : 0, z = 1.34; cam(z, 500 + sin(u * 91) * sh, mix(720, 1180, io(p(u, 0, hit))) + cos(u * 77) * sh, 540, 960); plate('cat-under-v'); g = ink;
      const gone = p(f, 1.35, 1.75), sc = out(p(f, hit, hit + .12)), X = 330 - inn(gone) * 760, sq = keys(f, [[hit, 1], [hit + .09, .62], [hit + .25, 1.1], [hit + .4, .8]]);
      handUnder(wob(t, .07, 3, 3)); blob(X, 1346, 150, 22, .45 * (1 - gone));
      if (gone < 1) at(X, 1340, [1 - gone * .3, 1], 0, () => shade({ w: mix(140, 92, sc) * (2 - sq), h: mix(520, 300, sc) * sq, t: u * (sc ? 2.4 : 1), nz: mix(1, 2.6, sc), lean: sc ? -.35 - gone : .35, drops: sc ? 9 : 5, eyes: { s: mix(.27, .4, sc), gap: .44, lx: sc ? .9 : .5, ly: sc ? .2 : -.95, open: sc ? 1.2 : 1.1, p: mix(.3, .16, sc), y: .68 }, mouth: sc * 1.5, legs: [[-40, -52 + (gone > 0 ? 30 * sin(u * 40) : 0), gone > 0 ? -20 : 0], [40, 52 - (gone > 0 ? 30 * sin(u * 40) : 0), 0]], arms: sc ? [[-60, -190, -110, -390 + 12 * sin(u * 44), 0, 20, 1.2], [60, -190, 116, -380 + 12 * cos(u * 44), 0, 20, 1.2]] : [[60, -330, 200, -210, 40, 26], [-60, -300, -110, -260, 40, 22]] }));
      const gx = mix(530, 560, p(u, 0, hit)), gy = mix(60, 1420, Math.pow(p(u, 0, hit), 1.55));
      if (t < 0) { at(gx, gy, 1.45, 1.7 + u * 5.2, () => { g.translate(0, 75); glass({ slosh: 30, level: -70 }); }); for (let i = 0; i < 9; i++) { const q = rnd(i) * .3 + .1; at(gx + (rnd(i + 5) - .5) * 190, gy - 110 - rnd(i + 8) * 260 * q * 3, 1, 0, () => { const D = ell(0, 0, 9 + rnd(i) * 14, 12 + rnd(i) * 22); g.fillStyle = '#8CC8F5'; g.fill(D); line(D, PAL.ink, .7); }); } }
      else { ripples(560, 1420, t, 5, 640, .36); puddle(560, 1425, out(p(t, 0, .35)) * 1.1); shards(560, 1420, t, 26); if (t < .13) { g.fillStyle = '#FFFDE6'; const st = []; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, r = i % 2 ? 330 : 120; st.push([560 + cos(a) * r * (1 + rnd(i) * .4), 1380 + sin(a) * r * .8]); } g.fill(poly(st)); } }
      flush(); slit(t < 0 ? 1 : keys(t, [[0, 1], [.08, .55], [.2, .55], [.5, 1]]));
    },
    sigh(u) { // what the person gets
      PAL = NIGHT; const f = two(u), down = f >= 2.95, close = u >= 1.2 && u < 2.88, z = close ? mix(1.42, 1.5, p(u, 1.2, 2.9)) : mix(1.12, 1.18, io(p(u, 0, 3.6))); close ? cam(z, 418, 720, 540, 830) : cam(z, 470, 930, 540, 900); LW = close ? 9 : 7; g = ink;
      if (!down) {
        plate('cat-bed-up'); const b = keys(f, [[0, -34], [.12, 14], [.28, -7], [.42, 0], [2.0, 0], [2.45, -14], [2.62, 10], [2.78, 12], [2.95, -10]]); const sh = keys(f, [[0, 0], [.35, 0], [.7, .06], [1.7, .06], [1.95, .09], [2.4, -.05], [2.62, .07]]); man(b, sh);
        if ((f > .55 && f < .66) || (f > .78 && f < .88) || (f > 1.62 && f < 1.78) || f > 2.2) manLids(b, sh);
        if (f > 2.5) { const q = p(u, 2.5, 3); g.save(); g.globalAlpha = 1 - q; [0, 1].forEach(i => line(S([[560 - 40 * q - i * 30, 712 + b + i * 10], [530 - 60 * q - i * 30, 722 + i * 14], [500 - 90 * q - i * 30, 712 + i * 18]], true), '#F0D8BE', .9)); g.restore(); }
      } else { const q = f - 2.95, b = wob(q + .04, 14, 3.2, 6); plate('cat-bed'); main.save(); main.clip(poly([[330, 560], [1080, 560], [1080, 1010], [330, 1010]])); main.translate(0, 1010); main.scale(1, 1 + b / 330); main.translate(0, -1010); plate('cat-bed'); main.restore(); if (q < .25) [[520, 640, -1], [700, 640, 1], [860, 660, 1]].forEach(([x, y, k]) => line(S([[x, y - q * 160], [x + 30 * k, y - 46 - q * 200]], true), '#F0D8BE', 1)); }
      blob(330, 1420, 210, 22, .3); puddle(330, 1420, .95); shards(330, 1416, 9, 20, .3);
      const lk = keys(f, [[.35, 0], [.5, 1], [1.3, 1], [1.42, 2], [2.1, 2], [2.2, 1], [3.05, 1], [3.15, 0]]); // 0 us, 1 him, 2 the ceiling
      const him = lk > 1 ? 2 - lk : lk, up = Math.max(0, lk - 1); at(140, 852, .56, 0, () => sitFront({ ta: 2.2, tc: 1.6, tw: .7, tp: f * 5, breath: sin(u * 3), tx: him * .7 - up * .7, ty: -up * .6 + him * .1, lx: him * .8 - up * .7, ly: him * -.1 - up * .9, lid: lk < .5 ? .3 : .12, grump: .3 + (lk < .5 ? .7 : 0), pw: .5, hr: him * .06 - up * .09, mouth: 'flat' }));
      LW = 7; flush(); dim(.04); vignette(.5);
    },
    many(u, d) { // he is not the only one on shift
      PAL = VIEW; const f = two(u), z = mix(1, 1.12, io(p(u, 0, d))); cam(z, 545, 1000, 540, 1000); plate('cat-door-v'); hall(); g = ink; g.save(); g.clip(DOOR);
      const E = [[360, 1235, 92, 300, .2], [700, 1235, 104, 380, .42], [545, 1235, 80, 220, .3], [470, 1200, 88, 520, .55], [770, 1180, 70, 620, .7], [330, 1180, 74, 640, .78], [620, 1160, 90, 760, .62]];
      [...E].sort((a, b) => b[3] - a[3]).forEach(([x, y, w, h, t0], i) => { const q = out(p(f, t0 - .15, t0 + .25)); at(x, y + 30 + (1 - q) * 120, 1, 0, () => shade({ w, h: h * mix(.7, 1, q), t: u + i, drops: 2, blur: 16, alpha: q, lean: sin(f * 2 + i) * .15, eyes: { s: .3, lx: 0, ly: .5, open: f > 1.1 + i * .04 && f < 1.17 + i * .04 ? .05 : keys(f, [[t0, 0], [t0 + .14, 1.15], [t0 + .3, 1]]), y: .72 } })); }); g.restore(); flush();
      cam(); const cr2 = keys(f, [[1.12, 0], [1.36, 1]]), go = inn(p(f, 1.42, 1.62)); at(540 + go * 60, 1690 + 70 * cr2 - go * 620, [1.42 * (1 + cr2 * .07) * (1 - go * .66), 1.42 * (1 - cr2 * .09) * (1 - go * .34)], 0, () => sitBack({ earL: keys(f, [[.12, 0], [.24, -.35], [.5, -.05]]), earR: keys(f, [[.12, 0], [.24, .35], [.5, .05]]), hr: keys(f, [[0, .14], [.2, .14], [.36, 0]]), fluff: p(f, .3, .5), tw: .9, tp: f * 9, hy: -10 * p(f, .15, .3) })); flush(); slit(snap(u));
    },
    chase(u) { // the 3 am sprint
      PAL = VIEW; const HW = 3412, sp = 1110, scr = cl(u * sp + 40 * u, 0, HW - W), f = two(u), by = sin(u * 15) * 7; cam(1, 540, 960 + by);
      for (let i = 0; i < 4; i++) { main.globalAlpha = 1 / (i + 1); main.drawImage(IM('cat-hall-v'), -scr - i * 13, 0, HW, H); } main.globalAlpha = 1; g = ink;
      // world position of the cat, with the leap over the sofa
      const cx = u * sp + 330, w0 = 1660, up = p(cx, w0 - 210, w0 + 200), seat = p(cx, w0 + 200, 2560), dn = p(cx, 2560, 3000); let y = 1560, air = 0, rot = 0; if (up > 0 && up < 1) { air = 1; y = mix(1560, 1190, up) - sin(up * Math.PI) * 230; rot = mix(-.5, .22, up); } else if (seat > 0 && seat < 1) y = 1190; else if (dn > 0 && dn < 1) { air = 1; y = mix(1190, 1560, dn) - sin(dn * Math.PI) * 210; rot = mix(-.3, .32, dn); }
      const sx = cx - scr;
      for (let i = 0; i < 5; i++) { const xw = cx + 420 + i * 165 + sin(u * 3 + i) * 40, on = xw > 1760 && xw < 2720, hop = Math.abs(sin(u * 13 + i * 1.3)), yy = (on ? 1185 : 1530 - (i % 2) * 70) - hop * 60, ww = 58 + (i % 3) * 16; const st = sin(u * 26 + i); if (xw - scr < 1300) at(xw - scr, yy, 1, .1, () => shade({ w: ww, h: 150 + (i % 3) * 46, t: u * 2 + i, drops: 5, lean: -.45, blur: 20, legW: 15, legs: [[-22, -24 + 34 * st, -10 - 14 * st], [22, 24 - 34 * st, -10 + 14 * st]], eyes: { s: .34, gap: .42, lx: -.95, ly: .1, open: 1.15, p: .2, y: .68 }, mouth: 1, arms: [[-30, -90, -74, -170 + 20 * sin(u * 30 + i), -10, 13, 1.1], [30, -90, 70, -176 + 20 * cos(u * 30 + i), -10, 13, 1.1]] })); }
      if (!air) blob(sx, y + 4, 170, 18, .4); const land = Math.max(0, 1 - Math.abs(cx - (w0 + 240)) / 130), ph = Math.floor(u * 12) / 12 * 2.4;
      at(sx, y, [1.02 * (1 + land * .12), 1.02 * (1 - land * .18)], rot, () => gallop(air ? (rot < 0 ? .97 : .12) : ph, { lx: .8, ta: air ? 3.3 : undefined }));
      if (u > .1) for (let i = 0; i < 3; i++) { const q = (u * 4.4 + i / 3) % 1; if (!air) at(sx - 150 - q * 200, y - 8 - q * 26, 1, 0, () => { g.globalAlpha = (1 - q) * .8; g.fillStyle = '#EAF4FF'; g.fill(ell(0, 0, 14 + q * 22, 10 + q * 16)); }); }
      for (let i = 0; i < 9; i++) { const q = (u * 2.6 + rnd(i)) % 1, yy = 330 + rnd(i + 4) * 1150; g.globalAlpha = .5; line(S([[1400 - q * 2100, yy], [1400 - q * 2100 + 260 + rnd(i) * 200, yy]], true), '#DCEBFF', .7); g.globalAlpha = 1; }
      flush(); slit(1, .03 * sin(u * 15));
    },
    rug(u, d, person) { // same frame twice: his version, then ours
      PAL = person ? NIGHT : VIEW; const f = two(u), k = person ? u + .0 : u; cam(person ? 1.05 : 1.05, 540, 1010, 540, 960); plate(person ? 'cat-living' : 'cat-living-v'); g = ink; const w0 = person ? 6.4 : 7.4, th = k * w0 + (person ? 7.4 * 1.3 : 0), list = [];
      const pos = a => [532 + cos(a) * 340, 1160 + sin(a) * 232, .5 + .13 * sin(a), -sin(a)];
      const stop = person ? p(u, 1.55, 1.75) : 0;
      list.push([pos(th), 'cat', th]); if (!person) for (let i = 0; i < 5; i++) { const a = th + .95 + i * .9; list.push([pos(a), i, a]); }
      list.sort((a, b) => a[0][1] - b[0][1]).forEach(([[x, y, s, dir], who, a]) => { const fl = Math.sign(dir || 1) * Math.max(.45, Math.min(1, Math.abs(dir) * 1.7)); blob(x, y + 4, 150 * s, 24 * s, .35);
        if (who === 'cat') at(x, y, [s * 1.35 * fl, s * 1.35], cos(a) * -.12 * fl, () => gallop(Math.floor(u * 12) / 12 * 2.4, { lx: .6 }));
        else at(x, y - 20 * Math.abs(sin(u * 14 + who)), [s * 1.25 * fl, s * 1.25], 0, () => shade({ w: 66 + who % 3 * 14, h: 190 + who % 2 * 60, t: u * 2 + who, drops: 4, lean: -.4, blur: 20, legs: [[-22, -24 + 30 * sin(u * 26 + who), -12], [22, 24 - 30 * sin(u * 26 + who), -4]], eyes: { s: .34, lx: -.95, open: 1.15, p: .2, y: .68 }, mouth: 1, arms: [[-34, -110, -80, -190 + 18 * sin(u * 28 + who), 0, 13, 1.1], [34, -110, 76, -196, 0, 13, 1.1]] })); });
      if (person) motes(u, '#FFD9A0', 380, 300, 500, 500); flush(); if (person) { dim(.05); vignette(.5); } else slit(1, .03 * sin(u * 15));
    },
    big(u, d) { // the last one does not run
      const f = two(u), z = mix(1, 1.06, io(p(u, 0, d))); PAL = VIEW; cam(z, 545, 1010, 540, 1000); plate('cat-door-v'); hall(); g = ink; const r = keys(f, [[.1, 0], [.75, .55], [1.0, .5], [1.75, 1]]), grab = out(p(f, 1.05, 1.3)), grab2 = out(p(f, 1.35, 1.6));
      giant(f, r, grab, grab2, { open: keys(f, [[.75, 0], [.95, .7], [1.8, .7], [2.0, 1.05]]), lx: 0, ly: .75 }); flush();
      const wx = keys(f, [[0, 60], [1.35, 505, lin]]), sit = f >= 1.5; if (!sit) { blob(wx, 1502, 110, 14, .4); at(wx, 1500, .6, 0, () => walk(wx / .6, { ta: 4.4, lx: .4, ly: -.9, lid: .1, ear: f > .9 ? -.2 : 0 })); } else { blob(540, 1502, 100, 14, .4); ripples(540, 1500, u - 1.5, 2, 230); const q = f - 1.5; at(540, 1500, [.66 * (1 + wob(q + .02, .12, 3, 8)), .66 * (1 - wob(q + .02, .14, 3, 8))], 0, () => sitBack({ hr: 0, hy: -p(f, 1.9, 2.1) * 10, tw: .6, tp: f * 7, breath: sin(u * 4), earL: keys(f, [[1.9, 0], [2.05, -.16]]), earR: keys(f, [[1.9, 0], [2.05, .16]]), fluff: p(f, 2, 2.2) })); }
      bedCorner(true); flush(); slit(1);
    },
    brave(u) {
      PAL = VIEW; const f = two(u); cam(1); main.save(); main.filter = 'blur(12px)'; main.drawImage(IM('cat-under-v'), -260, -500, 1600, 2843); main.restore(); g = ink; LW = 11;
      const sc = keys(f, [[0, 0], [.35, 1], [.85, 1], [1.02, 0]]), gu = f > .5 && f < .66, shx = sc * sin(u * 60) * 4;
      at(540 + shx, 960 + sc * 26, [1.72, 1.72 * (1 - sc * .03)], 0, () => bust({ ly: -.95 + (gu ? .8 : 0), lx: 0, ty: -.3 + sc * .3, pw: mix(.3, 1, sc), lid: mix(.24, 0, sc), grump: mix(1.5, -.9, sc), earL: -.62 * sc, earR: .62 * sc, mouth: 'frown', whisk: -2 * sc }));
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.restore(); LW = 7; flush();
      full(c => { const y = mix(-300, 1250, out(p(u, 0, .5))) - 260 * p(u, .9, 1.4); c.save(); c.filter = 'blur(26px)'; c.globalAlpha = .42; c.fillStyle = SH; c.beginPath(); c.moveTo(-60, -60); c.lineTo(1140, -60); c.lineTo(1140, y - 300); for (let i = 0; i <= 8; i++) c.lineTo(1080 - i * 135, y - 200 + 200 * sin(i / 8 * Math.PI) + (i % 2) * 26 * sin(u * 5)); c.lineTo(-60, y - 300); c.fill(); c.restore(); }); slit(1);
    },
    hand(u) { // his whole reward
      const hit = .55, f = two(u), t = f - hit, warm = p(u, hit + .25, hit + 2.0), R = 1500 * Math.pow(warm, 1.7), hx = 612, hy = 690;
      const draw = v => {
        PAL = v ? VIEW : NIGHT; const z = mix(1.14, 1.34, io(p(u, .3, 3.5))); cam(z, 545, 1110, 540, 960); plate(v ? 'cat-under-v' : 'cat-under'); g = ink; blob(545, 1492, 230, 30, .4);
        const sq = t < 0 ? 0 : keys(t, [[0, 0], [.09, .13], [.25, -.02], [.4, .035], [.6, .03]]), pat = t > 1 ? Math.max(0, sin((t - 1) * 4.2)) : 0, melt = p(f, hit + .75, hit + 1.7);
        const push = sq * 330 + pat * 12;
        at(545, 1490, [1.28 * (1 + sq * .35), 1.28 * (1 - sq * .4)], 0, () => sitFront({ breath: sin(u * mix(5, 2.4, melt)), hy: sq * 50 + pat * 7, hr: melt * .05 + pat * .025, tx: 0, ty: mix(-.25, .15, melt), lx: 0, ly: t < 0 ? -.9 : t < .3 ? 0 : -.95 * (1 - melt), pw: t < 0 ? .5 : mix(.78, .6, melt), lid: t < 0 ? .2 : t < .08 ? .95 : mix(0, 1, io(melt)), grump: t < 0 ? 1.2 : mix(-.5, 0, melt), earL: t < 0 ? 0 : mix(-.5, -.3, melt), earR: t < 0 ? 0 : mix(.5, .3, melt), mouth: melt > .7 ? 'smile' : t > 0 ? 'flat' : 'frown', ta: 2.7, tw: mix(.3, .9, melt), tp: f * 4 }));
        const dy = t < 0 ? mix(-560, 0, inn(p(u, .2, hit))) : 0; g.save(); g.clip(HEM); arm('flop', 700 + pat * -16, 800 + dy + push * .5, .9, .5 + (t < 0 ? .25 * (1 - p(u, .2, hit)) : wob(t, .05, 3, 5)) + pat * .03, v); g.restore();
        if (t > 0 && v) ripples(556, 880, u - hit, 2, 300, .7);
      };
      draw(true); flush(); const m = warm * 1.5; slit(1, m * .9);
      if (R > 1) { main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.beginPath(); const N = 160; for (let i = 0; i <= N; i++) { const a = i / N * TAU, r = R * (1 + .035 * sin(a * 5 + two(u) * 4)); main[i ? 'lineTo' : 'moveTo'](hx + cos(a) * r, hy + sin(a) * r); } main.save(); main.strokeStyle = '#FFD98A'; main.lineWidth = 26; main.stroke(); main.restore(); main.clip(); draw(false); flush(); main.setTransform(1, 0, 0, 1, 0, 0); const G = main.createRadialGradient(hx, hy, 40, hx, hy, 900); G.addColorStop(0, 'rgba(255,196,110,.2)'); G.addColorStop(1, 'rgba(255,170,90,0)'); main.fillStyle = G; main.fillRect(0, 0, W, H); main.restore(); }
    },
    fade(u) { // and the big one goes home
      const f = two(u), R = 1700 * out(p(u, .1, 1.5)), q = p(f, .55, 1.35);
      const draw = v => { PAL = v ? VIEW : NIGHT; cam(1.06, 545, 1010, 540, 1000); plate(v ? 'cat-door-v' : 'cat-door'); if (v) hall(); g = ink; giant(f, mix(1, .62, inn(q)), 1 - p(f, .35, .6), 1 - p(f, .45, .7), { open: f > .3 && f < .38 ? .06 : mix(1.05, .5, q), lx: 0, ly: .8 }, mix(1, .16, io(q)), 1 - p(f, 1.2, 1.42), -.0); flush();
        blob(540, 1502, 100, 14, .4); at(540, 1500, .66, 0, () => sitBack({ hr: .05, tw: .5, tp: f * 4, breath: sin(u * 2.4), earL: -.25, earR: .25 })); bedCorner(v); flush(); };
      draw(true); const hx = 560, hy = 1250; main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.beginPath(); for (let i = 0; i <= 160; i++) { const a = i / 160 * TAU, r = R * (1 + .035 * sin(a * 5 + two(u) * 4)); main[i ? 'lineTo' : 'moveTo'](hx + cos(a) * r, hy + sin(a) * r); } main.strokeStyle = '#FFD98A'; main.lineWidth = 26; main.stroke(); main.clip(); draw(false); main.restore(); vignette(.3 * p(u, .8, 1.5));
    },
    morning(u) {
      PAL = DAY; const f = two(u), z = mix(1.16, 1.24, io(p(u, 0, 3.4))); cam(z, 470, 1290, 540, 1190); plate('cat-morning'); g = ink; motes(u, '#FFFFFF', 200, 1100, 760, 520);
      const tw = f > .3 && f < .95 ? sin(f * 34) : 0, q = keys(f, [[.75, 0], [1.05, .42], [1.2, .42], [1.5, .8], [1.62, .8], [2.05, 1]]), lift = keys(f, [[1.5, 1], [2.05, 0]]), hug = f > 2.05 ? wob(f - 2.05, .06, 2.4, 5) : 0;
      main.save(); main.fillStyle = 'rgba(120,40,40,.22)'; main.fill(ell(430, 1514, 260, 24)); main.restore();
      at(450, 1512, [1.12 * (1 + hug), 1.12 * (1 - hug)], 0, () => belly({ breath: sin(u * 2.6), dream: tw || (f > 2.7 && f < 3 ? sin(f * 34) * .6 : 0), tp: f * 3, nod: keys(f, [[2.1, 0], [2.5, .1], [2.75, .07]]) }));
      if (q > 0) { const s = .9, x0 = 450 - 330 * s + (1 - q) * 900, y0 = 1524 - 1090 * s - lift * 26 - Math.abs(sin(q * Math.PI * 2.5)) * 16 * (q < 1 ? 1 : 0); main.save(); main.fillStyle = 'rgba(120,40,40,.2)'; main.fill(ell(x0 + 780, 1524, 320, 22)); main.restore(); at(x0 + 900 * s, y0 + 1080 * s, 1, -.05 * lift + .012 * sin(u * 2.2) * (q === 1 ? 1 : 0), () => { g.scale(s, s); g.translate(-900, -1080); g.drawImage(IM('cat-man'), 0, 0); if ((f > 2.4 && f < 2.52)) manDayLids(); }); }
      flush();
    },
    again(u) { // 3:12, one eye
      PAL = NIGHT; const f = two(u); cam(mix(1, 1.05, p(u, 0, 1.4))); main.save(); main.filter = 'blur(7px)'; main.drawImage(IM('cat-room'), -330, -560, 1500, 2665); main.restore(); g = ink; at(262, 700, 1.9, 0, () => clock(u % 1 < .5)); g.save(); flush(); g.restore(); LW = 11;
      const o1 = keys(f, [[.5, 1], [.64, .2], [.8, .3], [.95, .08]]), o2 = keys(f, [[1.02, 1], [1.12, .22]]), l = keys(f, [[.72, 0], [.82, 1]]); PAL = { ...NIGHT, lash: '#8A6694' };
      at(560, 1190 + keys(f, [[1.05, 0], [1.3, -70]]) + sin(u * 2.4) * 5, 1.62, keys(f, [[0, .16], [1.0, .16], [1.25, 0]]), () => loaf({ up: p(f, 1.05, 1.3), breath: sin(u * 2.4), lidL: o2, lidR: o1, lid: 1, lx: l * .85, ly: l * -.35, tx: l * .2, pw: keys(f, [[.8, .12], [.98, .75]]), grump: .8, earR: keys(f, [[.36, 0], [.46, .34], [.56, 0], [.66, .22], [.8, .1]]), earL: -.08, mouth: f < 1 ? 'smile' : 'frown', whisk: sin(f * 6) * .5 })); LW = 7; flush(); vignette(.45);
    },
    loop(u, d) { // lands exactly on the opening frame
      PAL = NIGHT; const f = two(u), hitT = .5; room(u, 1); at(255, 757, .95, 0, () => clock((u - d + 10) % 1 < .5)); motes(u - d, '#FFD9A0', 500, 1050, 380, 500);
      if (f < hitT) { const q = p(f, 0, hitT), x = mix(1190, 590, q), y = mix(1330, 1410, q) - sin(q * Math.PI) * 190; blob(x, 1410, 120, 20, .3); at(x, y, [-1.0, 1.0], mix(.3, -.35, q) * -1, () => gallop(mix(.95, 1.2, q), { ta: 3.4 })); }
      else { const e = p(u, hitT, d), i = N_S1(0), q = u - hitT, sq = q < d ? wob(q + .03, .16, 2.6, 7) * (1 - p(u, d - .2, d)) : 0; blob(560, 1408, 190, 30, .45); at(560, 1410, [1.12 * (1 + sq), 1.12 * (1 - sq)], 0, () => sitBack({ ...i, hr: .12 * (1 - out(p(f, .75, .95))), tp: (two(u) - two(d)) * 6, breath: sin((u - d) * 3.4) })); }
      flush(); dim(.06); vignette(.5);
    },
  };
  function loaf(o) { const b = o.breath * 5; const B = S([[-120, 60], [20, -90 - b], [240, -170 - b], [450, -120 - b], [560, 40], [590, 200], [540, 250], [100, 250], [-140, 240]]); sil([B], PAL.fur); rim(B, 22, 16); g.save(); g.translate(0, o.up * 62); [-120, 116].forEach(x => paw(x, 218, 74, 42)); g.restore(); headFront(o); }
  // ---------- pieces used by several shots ----------
  const hem = [[0, 560], [98, 215], [118, 250], [140, 285], [160, 300], [175, 303], [192, 300], [205, 290], [220, 250], [232, 212], [250, 200], [270, 198], [295, 215], [320, 235], [335, 246], [355, 250], [380, 245], [402, 238]].slice(1).map(q => [q[0] * 2.7, q[1] * 2.7 + 3]);
  const HEM = poly([...hem, [1090, 2000], [265, 2000]]), DOOR = poly([[262, 270], [836, 270], [836, 1237], [262, 1237]]);
  const hemB = [[248, 560], [255, 578], [275, 588], [300, 588], [318, 602], [340, 608], [360, 604], [385, 592], [440, 584]].map(q => [q[0] * 1.8, q[1] * 1.8 + 2]), HEMB = poly([...hemB, [800, 1400], [440, 1400]]);
  function handUnder(r) { g.save(); g.clip(HEM); arm('hang', 712, 880, .92, r, true); g.restore(); }
  function hang(v, f, r) { g.save(); g.clip(HEMB); arm('hang', 604, 1112, .3, r + .03 * sin(f * 2), v); g.restore(); }
  function hall() { main.save(); main.clip(DOOR); const G = main.createLinearGradient(0, 270, 0, 1237); G.addColorStop(0, '#33489C'); G.addColorStop(1, '#5E7FCB'); main.fillStyle = G; main.fillRect(200, 200, 700, 1100); main.fillStyle = '#7EA0DE'; main.fill(poly([[262, 1237], [420, 1130], [690, 1130], [836, 1237]])); main.strokeStyle = '#1A2258'; main.lineWidth = 6; main.stroke(poly([[262, 1237], [420, 1130], [690, 1130], [836, 1237]])); main.restore(); }
  function giant(f, r, gA, gB, eyes, wd = 1, al = 1) { if (al <= 0 || r <= .02) return; at(549, 1262, 1, 0, () => shade({ w: mix(150, 262, r) * wd, h: 1080 * r, t: f, nz: 1.6, foot: .1, drops: 9, blur: 46, alpha: al, lean: .06 * sin(f * 1.6), eyes: { s: .23, gap: .36, y: .74, ...eyes }, arms: [gA > 0 && [-120 * wd, -560 * r, mix(-160, -322, gA), mix(-420, -640, gA), 60, 44, .9], gB > 0 && [120 * wd, -560 * r, mix(160, 318, gB), mix(-420, -700, gB), 60, 44, .9]].filter(Boolean) })); }
  function bedCorner(v) { const P = S([[1140, 1062], [1080, 1068], [1039, 1077], [999, 1096], [962, 1131], [936, 1171], [907, 1217], [896, 1251], [902, 1291], [891, 1337], [888, 1372], [907, 1395], [941, 1403], [946, 1446], [966, 1475], [1010, 1490], [1080, 1567], [1140, 1600]]); g.save(); g.translate(770 - 886 * 1.7, 1230 - 1058 * 1.7); g.scale(1.7, 1.7); inside(P, () => g.drawImage(IM(v ? 'cat-room-v' : 'cat-room'), 0, 0, W, H)); line(P, PAL.ink, 1.5); g.restore(); }
  const SKIN = '#DE8950', SKIND = '#FEA768';
  const manClip = poly([[470, 440], [856, 440], [856, 800], [470, 800]]);
  const manT = (c, b, sh) => { c.translate(0, 860); c.transform(1, 0, sh, 1 - b / 400, 0, 0); };
  function man(b, sh) { main.save(); main.clip(manClip); manT(main, b, sh); main.translate(0, -860); plate('cat-bed-up'); main.restore(); }
  function manLids(b, sh) { g.save(); manT(g, b, sh); g.translate(0, -860); [[597, 625, 17, 14, -.1], [646, 612, 18, 14, -.1]].forEach(([x, y, w, h, r]) => { g.fillStyle = SKIN; g.fill(ell(x, y - 1, w + 1, h, r)); line(S([[x - w, y + 4], [x, y + 10], [x + w, y + 1]], true), NIGHT.ink, .85); }); g.restore(); }
  function manDayLids() { [[554, 463, 22, 17, -.3], [617, 441, 25, 19, -.3]].forEach(([x, y, w, h, r]) => { g.fillStyle = SKIND; g.fill(ell(x, y, w, h, r)); line(S([[x - w + 2, y + 12], [x + 2, y + 13], [x + w - 1, y - 2]], true), NIGHT.ink, .95); }); }

  const T = SHOTS, names = Object.keys(T);
  return t => {
    now = t; both(c => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; }); ink.clearRect(0, 0, W, H); main.fillStyle = '#120A22'; main.fillRect(0, 0, W, H); LW = 7;
    const n = names.findLast(k => t >= T[k][0] - 1e-6) || names[0], [a, b] = T[n];
    if (n === 'rugPerson') shots.rug(t - a, b - a, true); else shots[n](t - a, b - a);
  };
}
const D = [['corner', 1.6], ['eyes', 2], ['title', 1.25], ['peel', 2.9], ['sneak', 2.6], ['stalk', 1.3], ['reach', 2.55], ['idea', 1.6], ['push', 3.4], ['smash', 1.9], ['sigh', 3.7], ['many', 1.65], ['chase', 2.45], ['rug', 1.3], ['rugPerson', 1.75], ['big', 2.6], ['brave', 1.45], ['hand', 3.6], ['fade', 1.6], ['morning', 3.4], ['again', 1.35], ['loop', 1.05]];
const T = {}; let end = 0; for (const [n, d] of D) { T[n] = [+end.toFixed(3), +(end + d).toFixed(3)]; end += d; }
const dur = +end.toFixed(3), IMG = ['room', 'room-v', 'bed', 'bed-v', 'bed-up', 'under', 'under-v', 'table', 'table-v', 'hall-v', 'living', 'living-v', 'door', 'door-v', 'hands', 'hands-v', 'morning', 'man'];
const font = new URL('../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', import.meta.url).href;
function sound(s) {
  const at = (n, u = 0) => T[n][0] + u, R = n => { const x = Math.sin(n * 91.7) * 4371.5; return x - Math.floor(x); };
  const plip = (t, n, g = .16, o = {}) => s.pluck(t, n, { gain: g, dur: 1, ...o }), thud = (t, g = .3, f = 120) => { s.glide(t, .16, f, f * .4, { gain: g }); s.air(t, .06, { gain: g * .5, low: 80, high: 900, shape: x => (1 - x) ** 2 }); };
  const tick = (t, g = .05) => { s.air(t, .025, { gain: g * 2.4, low: 1800, high: 6500, send: .3, shape: x => (1 - x) ** 3 }); s.glide(t, .03, 1900, 1500, { gain: g * .5 }); };
  const pizz = (t, n, g = .22) => s.pluck(t, n, { gain: g, dur: .5, bright: .7, send: .22 }), whoosh = (t, d, g = .16, lo = 300, hi = 2600, pan = 0) => s.air(t, d, { gain: g, low: lo, high: hi, pan });
  const purr = (t, d, g = .3) => s.air(t, d, { gain: g, low: 45, high: 330, send: .05, shape: x => (.5 + .5 * Math.sin(2 * Math.PI * 23 * x * d)) * (.72 + .28 * Math.sin(2 * Math.PI * .8 * x * d)) * Math.min(1, x * d * 1.5, (1 - x) * d * 2) });
  const MINOR = [62, 65, 69, 68, 69, 65, 62], MAJOR = [62, 66, 69, 71, 69, 66, 74];
  // the room itself, all night
  s.air(0, at('morning'), { gain: .012, low: 60, high: 420, shape: () => 1 }); s.air(at('again'), dur - at('again'), { gain: .012, low: 60, high: 420, shape: () => 1 });
  // corner
  tick(.02); tick(1); s.glide(.66, .5, 58, 44, { gain: .3, shape: x => Math.sin(Math.PI * x) }); plip(.72, 81, .13); plip(.76, 80, .11); s.pad(.1, 2.2, [38, 45], { gain: .07, attack: .8, release: .6 }); plip(.42, 74, .05); plip(.66, 77, .05); [.54, .68, 1].forEach(t => s.air(t, .06, { gain: .07, low: 2500, high: 7000 })); s.pad(.95, 1.1, [56, 57], { gain: .03, attack: .5, release: .3 });
  // eyes
  let e = at('eyes'); tick(e + .05); plip(e + .4, 60, .1); s.glide(e + .46, .3, 190, 520, { gain: .13, shape: x => Math.sin(Math.PI * x) }); plip(e + .66, 81, .15); plip(e + .72, 80, .13); plip(e + 1.02, 88, .05); whoosh(e + 1.3, .72, .22, 150, 1700); s.glide(e + 1.3, .7, 90, 48, { gain: .22, shape: x => x });
  // title: the theme, dark
  e = at('title'); MINOR.forEach((n, i) => plip(e + .1 + i * .125, n + 12, .17, { dur: 1.6 })); [38, 50].forEach(n => s.pluck(e + .1, n, { gain: .2, dur: 2 })); plip(e + .54, 93, .04);
  // peel
  e = at('peel'); s.pad(e, 3, [50, 57, 63], { gain: .045, attack: .15, release: .8 }); whoosh(e, .5, .12, 700, 5000); plip(e + .58, 81, .17, { pan: -.2 }); plip(e + .88, 80, .17, { pan: .2 }); plip(e + 1.22, 90, .05); [[.95, -.3], [1.15, .3]].forEach(([t, p]) => s.glide(e + t, .26, 130, 290, { gain: .16, pan: p, trem: 28, shape: x => Math.sin(Math.PI * x) })); s.glide(e + 1.5, .22, 150, 620, { gain: .17, shape: x => x * (1 - x) * 4 }); thud(e + 1.8, .4, 130); plip(e + 2, 72, .08); plip(e + 2.38, 75, .1);
  // sneak: a pizzicato step for every foot
  e = at('sneak'); const st = [.02, .3, .58, .86, 1.82, 2.1, 2.36], bs = [50, 53, 56, 57, 50, 53, 56]; st.forEach((t, i) => { pizz(e + t, bs[i], .26); pizz(e + t + .14, bs[i] + 12, .09); }); s.glide(e + .95, .22, 340, 210, { gain: .13, trem: 34 }); plip(e + 1.14, 86, .1); plip(e + 1.46, 85, .06);
  e = at('stalk'); [.02, .3, .58, .86, 1.12].forEach((t, i) => { pizz(e + t, [57, 53, 56, 52, 51][i], .26); pizz(e + t + .14, [69, 65, 68, 64, 63][i], .09); });
  // reach
  e = at('reach'); s.pad(e, 1.1, [51, 57], { gain: .04, attack: .5, release: .1 }); s.pad(e + 1.5, 1.2, [52, 58, 64], { gain: .045, attack: 1, release: .1 }); [0, .2, .4, .6, .8].forEach((t, i) => pizz(e + .1 + t, 57 + i, .1)); plip(e + 1.12, 88, .14); s.glide(e + 1.18, .2, 420, 700, { gain: .1, trem: 22 }); [0, .16, .32, .48].forEach((t, i) => pizz(e + 2 + t, 62 + i, .1 + i * .02));
  // idea: tense, then a glass rings
  e = at('idea'); pizz(e + .02, 50, .2); plip(e + .45, 79, .12); s.glide(e + .5, 1.1, 2093, 2090, { gain: .12, send: .5, shape: x => (1 - x) ** 3 }); s.glide(e + .5, .8, 3951, 3945, { gain: .05, send: .5, shape: x => (1 - x) ** 3 }); pizz(e + 1.08, 56, .2); pizz(e + 1.24, 50, .3);
  // push
  e = at('push'); [[.55, .3], [1.35, .27], [2.25, .35]].forEach(([t, d], i) => { s.air(e + t, d, { gain: .16, low: 900, high: 3600, shape: x => .4 + .6 * Math.sin(x * 40) ** 2 }); s.glide(e + t, d, 640 + i * 60, 760 + i * 90, { gain: .035, trem: 45, shape: x => Math.sin(Math.PI * x) }); pizz(e + t, 50 + i, .3); pizz(e + t + .02, 38 + i, .24); }); tick(e + 1.82, .06); plip(e + 1.84, 74, .07);
  [2.72, 2.8, 2.88, 2.95].forEach((t, i) => s.glide(e + t, .2, 1900 + i * 40, 1890, { gain: .07, shape: x => (1 - x) ** 2 })); s.glide(e + 3.02, .98, 1500, 420, { gain: .1, shape: x => Math.min(1, x * 5) });
  // smash
  e = at('smash', .62); s.air(e, .5, { gain: .42, low: 1400, high: 9500, send: .5, shape: x => (1 - x) ** 4 }); s.glide(e, .3, 150, 42, { gain: .42 }); for (let i = 0; i < 26; i++) s.pluck(e + .01 + R(i) ** 2 * .75, 92 + Math.floor(R(i + 40) * 18), { gain: .1 * (1 - R(i) ** 2 * .7), dur: .5, pan: R(i + 9) * 1.4 - .7, send: .5 }); s.glide(e + .08, .5, 480, 1250, { gain: .2, trem: 17, pan: -.4, shape: x => Math.sin(Math.PI * x) }); s.glide(e + .73, .4, 1100, 160, { gain: .22, pan: -.6 }); whoosh(e + .73, .4, .2, 400, 3000, -.6);
  // sigh: no music at all
  e = at('sigh'); s.glide(e, .2, 150, 230, { gain: .16, trem: 30 }); thud(e + .1, .22, 90); [.5, 1, 1.5, 2, 3.4].forEach(t => tick(e + t, .045)); s.air(e + 2.02, .42, { gain: .13, low: 900, high: 3600, shape: x => x }); s.air(e + 2.48, .5, { gain: .24, low: 350, high: 2000, shape: x => (1 - x) ** 1.4 * Math.min(1, x * 12) }); s.glide(e + 2.5, .4, 150, 95, { gain: .1, shape: x => (1 - x) }); thud(e + 2.98, .42, 100); [0, .16, .3].forEach((t, i) => s.glide(e + 3.02 + t, .12, 260 - i * 30, 330 - i * 30, { gain: .07 - i * .02, trem: 40 })); plip(e + 3.18, 74, .09);
  // many
  e = at('many'); plip(e + .14, 86, .1); [.2, .3, .42, .55, .62, .7, .78].forEach((t, i) => plip(e + t + .06, [81, 80, 77, 75, 74, 71, 68][i], .14, { pan: i % 2 ? .4 : -.4 })); s.pad(e + .2, 1.5, [44, 50, 56], { gain: .05, attack: .5, release: .3 }); s.glide(e + 1.12, .28, 160, 90, { gain: .14, trem: 26 }); whoosh(e + 1.4, .3, .3, 300, 4000);
  // chase, music on, until the person looks
  e = at('chase'); const cEnd = at('rugPerson') - e, BPM = .1226; for (let i = 0; i * BPM < cEnd - .04; i++) { const b = [38, 50, 41, 50, 44, 50, 45, 50][i % 8] + (i >= 16 && i < 24 ? 1 : 0); pizz(e + i * BPM, b, i % 2 ? .13 : .3); if (i % 4 !== 3) pizz(e + i * BPM, [74, 77, 81, 0, 80, 81, 77, 0][i % 8] + (i >= 16 && i < 24 ? 1 : 0), .12); }
  for (let t = 0; t < cEnd; t += .4167) { const u = t; if ((u > 1.01 && u < 1.36) || (u > 2 && u < 2.4)) continue; thud(e + t + .03, .16, 170); thud(e + t + .12, .13, 190); } whoosh(e + 1.02, .35, .16); s.glide(e + 1.38, .3, 130, 250, { gain: .25, trem: 13 }); whoosh(e + 2.02, .35, .14); [.3, .9, 1.7, 2.7, 3.2].forEach((t, i) => s.glide(e + t, .22, 620 + i * 60, 980, { gain: .07, trem: 21, pan: .5 - i * .25, shape: x => Math.sin(Math.PI * x) }));
  // the same second, without him in it
  e = at('rugPerson'); for (let t = 0; t < 1.7; t += .4167) { thud(e + t + .03, .17, 170); thud(e + t + .13, .14, 190); } [.35, 1.35].forEach(t => tick(e + t, .05));
  // big
  e = at('big'); s.pad(e, 4.1, [26, 33, 38], { gain: .13, attack: 1.6, release: .5 }); s.pad(e + 1, 2.9, [50, 56], { gain: .035, attack: 1, release: .4 }); [.1, .36, .62, .88, 1.14].forEach((t, i) => pizz(e + t, 62 - (i % 2) * 3, .13)); plip(e + .85, 57, .16); plip(e + .9, 56, .14); [1.12, 1.42].forEach((t, i) => thud(e + t, .4, 95 - i * 10)); plip(e + 1.52, 74, .12); s.glide(e + 1.8, .7, 62, 46, { gain: .35, shape: x => Math.sin(Math.PI * x) });
  // brave
  e = at('brave'); [0, .42, .84, 1.24].forEach(t => { thud(e + t, .34, 72); thud(e + t + .14, .22, 66); }); s.glide(e + .5, .16, 330, 150, { gain: .15 }); [50, 57, 62].forEach(n => s.pluck(e + .98, n, { gain: .15, dur: 1.2 }));
  // hand: the theme again, in the light
  e = at('hand'); whoosh(e + .2, .36, .13, 200, 1500); thud(e + .55, .3, 105); s.pad(e + .85, at('morning') - e + 1.6, [50, 57, 66], { gain: .055, attack: 1.4, release: 2 }); MAJOR.forEach((n, i) => plip(e + 1.15 + i * .36, n + 12, .19, { dur: 2.4 })); [[1.15, 50], [2.23, 45], [3.31, 43]].forEach(([t, n]) => s.pluck(e + t, n, { gain: .17, dur: 2.4 })); purr(e + 1.3, at('morning') - e + .4, .34);
  // fade
  e = at('fade'); s.glide(e + .5, .9, 74, 40, { gain: .24, shape: x => Math.sin(Math.PI * x) }); s.air(e + .5, .9, { gain: .1, low: 300, high: 1800, shape: x => Math.sin(Math.PI * x) }); [0, .07, .15].forEach((t, i) => plip(e + 1.3 + t, 86 + i * 3, .07));
  // morning
  e = at('morning'); [[62, 0], [66, .3], [69, .6], [74, .9], [73, 1.5], [69, 1.8], [71, 2.1], [66, 2.4], [62, 2.7]].forEach(([n, t]) => plip(e + t, n + 12, .15, { dur: 2 })); [[43, 0], [45, 1.5], [38, 2.7]].forEach(([n, t]) => s.pluck(e + t, n, { gain: .15, dur: 2.4 })); [[.15, 2500], [.27, 2900], [.4, 2600], [1.9, 3100], [2.02, 2700], [2.7, 2550], [2.82, 3000]].forEach(([t, f], i) => s.glide(e + t, .07, f, f * 1.28, { gain: .035, pan: i % 2 ? .7 : -.6, send: .4 })); [.95, 1.45].forEach(t => thud(e + t, .12, 110)); s.air(e + 1.55, .55, { gain: .1, low: 300, high: 2200 }); purr(e + .4, 2.9, .2);
  // again
  e = at('again'); tick(e + .02); tick(e + 1.02); s.pad(e, dur - e, [38, 45], { gain: .07, attack: .7, release: .25 }); plip(e + .4, 84, .04); plip(e + .54, 81, .16); plip(e + .76, 72, .07); plip(e + 1.04, 80, .15);
  e = at('loop'); whoosh(e, .45, .14, 250, 2000); thud(e + .5, .34, 120); [62, 65, 69].forEach((n, i) => plip(e + .56 + i * .14, n + 12, .13, { dur: .5 }));
}
export default {
  dur, poster: T.big[0] + 2.4, sound,
  css: `@font-face{font-family:Night;src:url(${font});font-weight:200 800}#c{position:absolute;inset:0}.src{position:absolute;left:-9999px;top:0}`,
  html: img => `<div class="src">${IMG.map(n => `<img id="cat-${n}" src="${img('cat-' + n)}">`).join('')}<b style="font:800 20px Night">Night</b></div><canvas id="c" width="1080" height="1920"></canvas>`,
  js: 'const SHOTS=' + JSON.stringify(T) + ';const seek=(' + film + ')()',
};
