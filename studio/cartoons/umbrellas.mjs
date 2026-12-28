// "Two umbrellas", film 3, second set: Small kindnesses. The street, the river and the last wide view are generated;
// every person, the dog, the umbrellas, the rain, the dividing line and all the print texture are drawn in code.
function film() {
  const W = 1080, H = 1920, PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs, max = Math.max, min = Math.min;
  const main = $('#c').getContext('2d'), mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d'); };
  let g = main, now = 0;
  const INK = '#0C3440', PAP = '#F7ECD8', PET = '#1D5D6B', COR = '#F2705F';
  const two = t => Math.floor(t * 12 + 1e-6) / 12, lin = x => x, back = x => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2, inn = x => x * x, soft = x => x * x * (3 - 2 * x);
  const keys = (t, k) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) return mix(k[i - 1][1], k[i][1], (k[i][2] || soft)(p(t, k[i - 1][0], k[i][0]))); return k[k.length - 1][1]; };
  const wob = (t, a, f, d) => t < 0 ? 0 : a * sin(t * f * TAU) * Math.exp(-t * d), bump = (t, a, b) => { const x = p(t, a, b); return x <= 0 || x >= 1 ? 0 : sin(x * PI); };
  const at = (x, y, s, r, f) => { g.save(); g.translate(x, y); if (r) g.rotate(r); Array.isArray(s) ? g.scale(s[0], s[1]) : g.scale(s, s); f(); g.restore(); };
  const zoom = () => { const m = g.getTransform(); return Math.sqrt(abs(m.a * m.d - m.b * m.c)) || 1; };

  // ---------- print ----------
  // Lines are redrawn eight times a second with a hair of difference. Colour sits a few pixels off the line, as a badly registered second ink.
  const S = (pts, open, k = .5) => { const sd = Math.floor(now * 8 + 1e-6) % 3, am = 1.8 / zoom(), n = pts.length, P = new Path2D(); pts = pts.map((q, i) => [q[0] + (rnd(i * 3 + sd * 17 + n) - .5) * am, q[1] + (rnd(i * 5 + sd * 29 + n + 2) - .5) * am]); const q = i => open ? pts[cl(i, 0, n - 1)] : pts[(i + n) % n]; P.moveTo(...pts[0]); for (let i = 0; i < (open ? n - 1 : n); i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; k ? P.bezierCurveTo(b[0] + (c[0] - a[0]) * k / 3, b[1] + (c[1] - a[1]) * k / 3, c[0] - (d[0] - b[0]) * k / 3, c[1] - (d[1] - b[1]) * k / 3, c[0], c[1]) : P.lineTo(...c); } if (!open) P.closePath(); return P; };
  const poly = (pts, open) => S(pts, open, 0), ell = (x, y, a, b, r = 0) => { const P = new Path2D(); P.ellipse(x, y, max(.1, a), max(.1, b), r, 0, TAU); return P; };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), pap = hex(PAP), mem = {};
  const ink = c => mem[c] ??= 'rgb(' + hex(c).map((v, i) => Math.round(min(255, v / pap[i] * 255))) + ')';
  const LW = 7.5, lw = k => LW * (k || 1) / zoom();
  function sil(items, col, k, line = INK) {
    items = [].concat(items); const l = lw(k), z = zoom(); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = line; items.forEach(i => { g.lineWidth = (i.w || 0) + 2 * l; g.stroke(i.p || i); });
    const paint = c => { g.fillStyle = g.strokeStyle = c; items.forEach(i => { if (i.w) { g.lineWidth = i.w; g.stroke(i.p); } else g.fill(i.p || i); }); };
    if (items.length > 1) return paint(col); paint(PAP); if (col === PAP) return; g.save(); g.globalCompositeOperation = 'multiply'; g.translate(3.6 / z * Math.sign(g.getTransform().a || 1), 2.6 / z); paint(ink(col)); g.restore();
  }
  const ln = (P, w, col = INK) => { g.lineJoin = g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = lw(w); g.stroke(P); };
  const inside = (P, f) => { g.save(); g.clip(P); f(); g.restore(); };
  const tile = (col, pitch, r) => { const c = mk(pitch * 4, pitch * 4), T = pitch * 4; c.fillStyle = col; [[0, 0], [T, 0], [0, T], [T, T], [T / 2, T / 2]].forEach(q => { c.beginPath(); c.arc(q[0], q[1], r * 4, 0, TAU); c.fill(); }); const pt = main.createPattern(c.canvas, 'repeat'); pt.setTransform(new DOMMatrix().scale(.25)); return pt; };
  const D1 = tile('rgba(12,52,64,.5)', 13, 3.1), D2 = tile('rgba(12,52,64,.62)', 13, 4.1), DB = tile('rgba(86,28,44,.42)', 12, 3.2), DC = tile('rgba(242,112,95,.75)', 12, 3), DP = tile('rgba(247,236,216,.55)', 13, 3);
  // The part of P that a light from (dx, dy) leaves in shadow, printed in dots.
  const shade = (P, dx, dy, pat = D1) => { g.save(); g.clip(P); const q = new Path2D(); q.rect(-3000, -3000, 6000, 6000); q.addPath(P, new DOMMatrix().translate(dx, dy)); g.fillStyle = pat; g.fill(q, 'evenodd'); g.restore(); };

  // ---------- faces ----------
  const MOOD = {
    calm: { op: 1, wd: 0, hp: 0, gx: 0, gy: 0, ba: 0, bh: 0, mc: .15, mw: 1, mo: 0 }, stern: { op: .75, wd: 0, hp: 0, gx: .4, gy: 0, ba: -.28, bh: -5, mc: -.5, mw: .8, mo: 0 },
    side: { op: .9, wd: .55, hp: 0, gx: 1, gy: .7, ba: .1, bh: 6, mc: -.3, mw: .6, mo: 0 }, sad: { op: .8, wd: 0, hp: 0, gx: 0, gy: .7, ba: .5, bh: 2, mc: -.9, mw: .8, mo: 0 },
    worry: { op: 1, wd: .35, hp: 0, gx: .3, gy: -.3, ba: .5, bh: 7, mc: -.6, mw: .7, mo: .08 }, shock: { op: 1, wd: 1, hp: 0, gx: 0, gy: -.5, ba: .15, bh: 18, mc: 0, mw: .55, mo: .9 },
    smile: { op: 1, wd: 0, hp: 0, gx: 0, gy: 0, ba: .05, bh: 5, mc: 1, mw: 1.05, mo: 0 }, joy: { op: 1, wd: 0, hp: 1, gx: 0, gy: 0, ba: .1, bh: 12, mc: 1.1, mw: 1.15, mo: .7 },
    warm: { op: 1, wd: 0, hp: 1, gx: 0, gy: 0, ba: .15, bh: 7, mc: 1.1, mw: 1, mo: 0 }, wet: { op: .25, wd: 0, hp: 0, gx: 0, gy: .2, ba: .3, bh: 2, mc: .7, mw: 1.1, mo: 0 }, hope: { op: 1, wd: .3, hp: 0, gx: .5, gy: -.6, ba: .55, bh: 9, mc: .3, mw: .7, mo: 0 },
    shut: { op: 0, wd: 0, hp: 0, gx: 0, gy: 0, ba: -.1, bh: -4, mc: -.2, mw: .7, mo: 0 }, squint: { op: 0, wd: 0, hp: 1, gx: 0, gy: 0, ba: -.3, bh: -3, mc: .9, mw: 1.25, mo: .35 }, oh: { op: 1, wd: .7, hp: 0, gx: 0, gy: -.6, ba: .2, bh: 14, mc: .1, mw: .5, mo: .45 },
  };
  const mood = (t, k) => { let i = k.length - 1; while (i > 0 && t < k[i][0]) i--; const get = x => typeof x === 'string' ? MOOD[x] : { ...MOOD[x[0]], ...x[1] }, b = get(k[i][1]); if (!i) return { ...b }; const a = get(k[i - 1][1]), q = soft(p(t, k[i][0], k[i][0] + (k[i][2] || .16))), o = {}; for (const n in b) o[n] = mix(a[n] ?? 0, b[n], q); return o; };
  const blink = (t, sd, e = 3.1) => { const q = (t + sd * 1.37) % e; return q < .13 ? abs(q - .065) / .065 : 1; };
  // Head: centre origin, half-size w, h. f looks right (1) or at us (0); v looks down.
  function head(sp, o) {
    const m = o.m || MOOD.calm, f = o.f ?? .7, v = o.v || 0, w = sp.w, h = sp.h, A = f * .92, X = a => w * .93 * sin(A + a), yo = v * h * .16;
    const ear = (x, s) => { const E = ell(x, h * .1 + yo * .3, 15 * s, 20); sil(E, sp.skin); };
    if (sp.hairBack) sp.hairBack(o, f); ear(w * cos(A) * .98, abs(f) > .3 ? .4 : .85); if (abs(f) < .35) ear(-w * cos(A) * .98, .85);
    const P = S(sp.face || [[-w, -h * .1], [-w * .72, -h * .74], [0, -h], [w * .72, -h * .74], [w, -h * .08], [w * .93, h * .46], [w * .5, h * .92], [0, h], [-w * .5, h * .92], [-w * .93, h * .46]]);
    sil(P, sp.skin); shade(P, 13, -8, sp.stubble ? D1 : sp.dark ? DB : DC);
    inside(P, () => { g.fillStyle = DC; [-.72, .72].forEach(a => g.fill(ell(X(a) + 3, h * .36 + yo, 13 * cos((A + a) * .7), 10))); });
    if (abs(f) >= .35) ear(-w * cos(A) * .78 * Math.sign(f), .95);
    const ex = [-.33, .33], ey = -h * .08 + yo;
    // mouth
    const mx = X(0) * .98, my = h * .63 + yo + (sp.my || 0), mw = 23 * m.mw * (.75 + .25 * cos(A)), mc = m.mc * 11; if (!sp.noMouth) {
      if (m.mo > .06) { const q = m.mo * 25, M = S([[mx - mw * .9, my - mc * .35], [mx, my - 3 - q * .12], [mx + mw * .9, my - mc * .35], [mx + mw * .62, my + q * .8], [mx, my + q * 1.1], [mx - mw * .62, my + q * .8]]); sil(M, '#7E2C38', .7); if (m.mo > .3) inside(M, () => { g.fillStyle = COR; g.fill(ell(mx, my + q * 1.15, mw * .6, q * .45)); }); }
      else { const M = new Path2D(); M.moveTo(mx - mw, my - mc * .5); M.quadraticCurveTo(mx, my + mc, mx + mw, my - mc * .5); ln(M, .95); if (m.mc > .8) { ln(S([[mx + mw - 3, my - mc * .5 - 5], [mx + mw + 4, my - mc * .5 + 2]], true), .7); } }
    }
    // eyes
    ex.forEach((a, i) => { const x = X(a), c = max(.5, cos(A + a)), op = m.op * (o.blink ?? 1), gx = m.gx * 6, gy = m.gy * 5;
      if (m.hp > .5 && (o.blink ?? 1) >= 0) { const E = new Path2D(); E.moveTo(x - 13 * c, ey + 6); E.quadraticCurveTo(x, ey - 13, x + 13 * c, ey + 6); return ln(E, 1.05); }
      if (op < .16) { const E = new Path2D(); E.moveTo(x - 13 * c, ey); E.quadraticCurveTo(x, ey + 7, x + 13 * c, ey); return ln(E, 1); }
      if (m.wd > .1) { const E = ell(x, ey, (11 + 10 * m.wd) * c, (12 + 12 * m.wd) * min(1, op * 1.2)); sil(E, PAP, .65); inside(E, () => { g.fillStyle = INK; g.fill(ell(x + gx * c * 1.2, ey + gy * 1.3, 8.5 * c, 9.5)); }); }
      else { g.fillStyle = INK; g.fill(ell(x + gx * .8, ey + gy * .8, 9.2 * c, 11.5 * op)); g.fillStyle = PAP; if (op > .5) g.fill(ell(x + gx * .8 - 3 * c, ey + gy * .8 - 4, 2.7 * c, 3.2)); if (op < .8) ln(S([[x - 14 * c, ey - 11.5 * op + gy * .8], [x + 14 * c, ey - 11.5 * op + gy * .8]], true), .65); }
    });
    if (sp.lash) ex.forEach((a, i) => { const x = X(a), c = max(.5, cos(A + a)), d = i ? 1 : -1; if (c < .6) return; const y = ey - (m.wd > .1 ? 12 * m.wd : 0) - (m.op < .5 && m.hp < .5 ? -4 : 3), w0 = (m.wd > .1 ? 11 + 10 * m.wd : 9) * c; ln(S([[x + d * w0, y], [x + d * (w0 + 9), y - 7]], true), .8); ln(S([[x + d * (w0 - 4), y - 7], [x + d * (w0 + 2), y - 15]], true), .8); });
    // nose
    const nx = w * 1.02 * sin(A * 1.36), ny = h * (.13 + .07 * min(1, abs(f) * 1.6)) + yo * 1.25, N = sp.nose(nx, ny, f, mix(.8, 1, min(1, abs(f) * 1.6))); sil(N, sp.noseCol || sp.skin, .85); inside(N, () => { g.fillStyle = DC; g.fill(ell(nx + 6, ny + 8, 14, 12)); });
    if (sp.beard) sp.beard(o, f, X, h, yo, m);
    if (sp.hairFront) sp.hairFront(o, f);
    // brows over the hair
    ex.forEach((a, i) => { const x = X(a), c = max(.55, cos(A + a)), y = ey - 23 - m.bh * .7; const B = S([[x - 15 * c, y + (i ? -m.ba * 14 : m.ba * 14) + 2], [x, y - 3], [x + 15 * c, y + (i ? m.ba * 14 : -m.ba * 14) + 2]], true); if (sp.browCol) ln(B, (sp.brow || 1.5) + 1.1); ln(B, sp.brow || 1.5, sp.browCol || INK); });
    if (sp.hat) sp.hat(o, f);
    if (o.drip) for (let i = 0; i < 5; i++) { const q = (now * 1.3 + i * .23) % 1, x = -w * .8 + i * w * .42; g.fillStyle = PAP; g.globalAlpha = o.drip * (1 - q * .4); g.fill(ell(x + rnd(i) * 8, -h * .5 + q * h * 1.5, 3.4, 6.5)); g.globalAlpha = 1; }
  }

  // ---------- bodies ----------
  const knee = (hx, hy, fx, fy, l1, l2, bend) => { const dx = fx - hx, dy = fy - hy, d = cl(Math.hypot(dx, dy), 1, l1 + l2 - .5), a = Math.atan2(dy, dx), c = Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [hx + cos(a - c * bend) * l1, hy + sin(a - c * bend) * l1]; };
  const limb = (x0, y0, x1, y1, l, bend, w) => { const k = max(1, Math.hypot(x1 - x0, y1 - y0) / (l * 1.96)); return { p: S([[x0, y0], knee(x0, y0, x1, y1, l * k, l * k, bend), [x1, y1]], true, .7), w }; };
  // Planted walk: the foot travels back exactly with the ground for 60% of the cycle, rolls off the toe, swings.
  const foot = (ph, st, lift) => { ph = (ph % 1 + 1) % 1; const c = .6; if (ph < c) { const q = ph / c; return [st * c * (.5 - q), 0, q < .14 ? -.36 * (1 - q / .14) : q > .74 ? .8 * inn((q - .74) / .26) : 0]; } const q = (ph - c) / (1 - c); return [st * c * (-.5 + soft(q)), -sin(q * PI) * lift, mix(.8, -.36, soft(min(1, q * 1.15)))]; };
  // Boot, origin on the ground under the ankle; returns the ankle after the roll.
  const boot = (x, y, r, sp, draw) => { const b = sp.boot || 1, px = (r > 0 ? 30 : -16) * b, an = [px + (0 - px) * cos(r) + 28 * b * sin(r), (0 - px) * sin(r) - 28 * b * cos(r)]; if (draw) at(x + px, y, b, r, () => { g.translate(-px / b, 0); const B = S([[-19, -40], [-20, -8], [-17, 0], [38, 0], [42, -9], [36, -20], [20, -26], [17, -42]]); sil(B, sp.shoe); shade(B, 5, -7); ln(S([[-17, -6], [38, -6]], true), .5); }); return [x + an[0], y + an[1]]; };
  function hand(x, y, sp, r = 0, open) { at(x, y, sp.hs || 1, r, () => { if (open) { const F = [[-.75, 27], [-.28, 32], [.18, 32], [.62, 27], [1.75, 24]].map(([a, l]) => { l *= sp.fl || 1; return { p: S([[0, 0], [sin(a) * l, -cos(a) * l]], true), w: sp.fl ? 11.5 : 13 }; }); sil([...F, ell(0, 0, 18, 18)], sp.glove || sp.skin, .85); } else { sil([{ p: S([[4, -6], [16, -13]], true), w: 11 }, ell(0, 0, 19, 18)], sp.glove || sp.skin, .85); } }); }
  // o: dist walked, stand 0..1, lean, hn/hf near and far hand, m mood, f, v, hr head roll, mid/front callbacks, sq squash.
  let layT;
  function person(sp, o = {}) {
    const st = o.stand || 0, ph = (o.dist || 0) / sp.stride + (sp.ph || 0), wk = 1 - st, sq = o.sq || 0, bob = cos(ph * 2 * TAU) * sp.bob * wk + (o.dy || 0), sway = sin(ph * TAU) * wk, br = sin(now * 2.2 + (sp.seed || 0)) * st;
    const ln_ = (o.lean || 0) + sp.stoop + 6 * wk, top = sp.top + bob - br * 1.5 + sq * 60, hem = sp.hem + bob * .5 + sq * 14, hs = -sway * 7 - (o.wind || 0) * 0;
    g.save(); g.scale(o.dir || 1, 1);
    const F = [foot(ph + .5, sp.stride, sp.lift), foot(ph, sp.stride, sp.lift)].map((q, i) => [mix(q[0], (i ? -20 : 20) * (sp.boot || 1), st) + (o.fx?.[i] || 0), mix(q[1], 0, st) + (o.fy?.[i] || 0), mix(q[2], 0, st)]);
    const hip = -sp.hip + bob + sq * 40, ar = [sp.arm, sp.sleeve], sh = [[ln_ + sp.sw * .5, top + 46], [ln_ - sp.sw * .5, top + 46]];
    const sw = [sin(ph * TAU) * 40 * wk, -sin(ph * TAU) * 40 * wk], hf = o.hf || [sh[0][0] + 12 + sw[0], top + 46 + sp.arm * 1.9 - abs(sw[0]) * .15], hn = o.hn || [sh[1][0] - 4 + sw[1], top + 46 + sp.arm * 1.92 - abs(sw[1]) * .15];
    const arm = (s, h, r, op, k, hs, cuff = 21) => { const dx = h[0] - s[0], dy = h[1] - s[1], d = Math.hypot(dx, dy) || 1; hand(h[0], h[1], hs ? { ...sp, hs, fl: 1 + (hs - 1) * .9 } : sp, r ?? Math.atan2(dy, dx) + PI / 2, op); const e = [h[0] - dx / d * cuff, h[1] - dy / d * cuff], L = limb(s[0], s[1], e[0], e[1], sp.arm, k, sp.sleeve); sil(L, sp.sleeveCol || sp.coat); if (sp.stripe) { g.save(); g.lineCap = 'butt'; g.strokeStyle = sp.stripe; g.lineWidth = sp.sleeve; g.setLineDash([13, 19]); g.lineDashOffset = -10; g.stroke(L.p); g.restore(); } };
    if (o.armOnly) { // the far arm again, over the line and over him, but never over her own face, hat or coat
      const X = ln_ + sp.hx + (o.hx || 0), Y = top + sp.hy + (o.hy || 0) + bob * .25, m = g; layT ??= mk(); g = layT; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(m.getTransform());
      arm(sh[0], hf, o.rf, o.of, o.bf ?? -1, o.hfs, o.cuff);
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(ell(X, Y, 106, 98)); g.fill(ell(X - 14, Y - 116, 74, 62)); g.fillRect(-3000, Y, 3000 + sh[0][0] + 36, 6000); g.globalCompositeOperation = 'source-over';
      g = m; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(layT.canvas, 0, 0); g.restore(); return;
    }
    if (o.behind) o.behind(ln_, top);
    if (!o.noFar) arm(sh[0], hf, o.rf, o.of, o.bf ?? -1, o.hfs, o.cuff);
    const leg = i => { const a = boot(F[i][0], F[i][1], F[i][2], sp); const L = limb((i ? -14 : 14) * (sp.boot || 1) + ln_ * .2, hip, a[0], a[1], sp.leg, 1, sp.legW); sil(L, sp.pants); boot(F[i][0], F[i][1], F[i][2], sp, true); }; leg(0); leg(1);
    if (o.back) o.back(ln_, top);
    const w1 = sp.sw, w2 = sp.hw + sq * 40, md = (top + hem) / 2, b = sp.belly || 0, C = S([[-w2 + hs, hem], [-w2 * .97 + hs * .6 + ln_ * .1, hem + (top - hem) * .22], [-mix(w2, w1, .55) + ln_ * .5, md - 6], [-w1 + ln_, top + 42], [-w1 * .64 + ln_, top + 5], [ln_, top - 5], [w1 * .64 + ln_, top + 5], [w1 + ln_, top + 42], [mix(w2, w1, .55) + ln_ * .5 + b, md - 6], [w2 * .97 + hs * .6 + ln_ * .1 + b * .6, hem + (top - hem) * .22], [w2 + hs, hem], [w2 * .4 + hs * 1.2, hem + 9], [-w2 * .4 + hs * 1.2, hem + 9]]);
    sil(C, sp.coat); inside(C, () => sp.detail && sp.detail(ln_, top, hem, hs, o)); shade(C, 26, -8, sp.shade || D1);
    if (sp.neck) sp.neck(ln_, top, o);
    if (o.mid) o.mid(ln_, top, hem);
    const hx = ln_ + sp.hx + (o.hx || 0), hy = top + sp.hy + (o.hy || 0) + bob * .25; at(hx, hy, sp.hz || 1, (o.hr || 0) + sin(ph * TAU + .8) * .025 * wk, () => { g.scale(1 + sq * .4, 1 - sq * .4); head(sp, { ...o, ph, sway }); });
    if (o.over) o.over(hx, hy, ln_, top);
    if (!o.noNear) arm(sh[1], hn, o.rn, o.on, o.bn ?? -1);
    if (o.front) o.front(ln_, top, hem, hn, hf);
    g.restore();
  }
  const blobNose = (a0, b0) => (x, y, f, k = 1, a = a0 * k, b = b0 * k) => S([[x - a * .7, y - b * .9], [x + a * .2, y - b * .7], [x + a, y + b * .15], [x + a * .55, y + b], [x - a * .5, y + b * .9], [x - a, y + b * .3]]);

  const HAIR = '#174B59';
  // 45, tall, upright, buttoned up to the chin.
  const HE = { seed: 1, stubble: 1, w: 60, h: 74, skin: '#F3C2A2', stride: 324, lift: 34, bob: 6, top: -338, hem: -92, sw: 62, hw: 82, hip: 176, leg: 78, legW: 40, pants: '#4D7C86', shoe: '#174B59', boot: 1.05, arm: 78, sleeve: 44, coat: '#2B6B79', stoop: 0, hx: 8, hy: -78, hz: 1.08, shade: D2, nose: blobNose(19, 21),
    detail: (l, top, hem, hs) => { const x = l * .6 + 34; ln(S([[l + 26, top], [x, (top + hem) / 2], [x + hs, hem + 12]], true), .8); [0, 1, 2].forEach(i => { g.fillStyle = PAP; const q = ell(x - 17, top + 86 + i * 54, 6.5, 6.5); g.fill(q); ln(q, .5); }); ln(S([[-66 + hs * .5, hem - 74], [-22 + hs * .5, hem - 70]], true), .9); },
    neck: (l, top) => { sil(S([[l - 50, top + 24], [l - 46, top - 12], [l, top - 2], [l + 50, top - 12], [l + 54, top + 20], [l + 8, top + 36]]), COR); sil(S([[l - 62, top + 42], [l - 66, top - 20], [l - 38, top - 26], [l - 20, top + 34]]), '#2B6B79'); sil(S([[l + 64, top + 40], [l + 66, top - 18], [l + 44, top - 24], [l + 24, top + 34]]), '#2B6B79'); },
    hairBack: (o, f) => { sil(S([[-60, 30], [-70, -10], [-60, -60], [-10, -84], [40, -78], [40, 0], [-30, 44]]), HAIR); },
    hairFront: (o, f) => { const s = f * 18, wt = o.wet || 0; const P = S([[-62, 6], [-70, -30], [-56, -72], [-12, -92 + wt * 8], [36 + s * .5, -88 + wt * 8], [64, -58], [62, -46 + wt * 10], [40 + s, -56 + wt * 14], [12 + s, -54 + wt * 24], [-10 + s, -64], [-24 + s * .5, -50 + wt * 10], [-34 + s * .3, -30], [-44, 4]]); sil(P, HAIR); shade(P, 12, 10, DP); ln(S([[-14 + s, -62], [-22 + s * .6, -78], [-34, -84]], true), .6, '#5F8B92'); },
    beard: (o, f, X, h, yo) => { const x = X(0) * .98, y = h * .36 + yo * 1.1; sil(S([[x - 27, y + 9], [x - 14, y - 4], [x, y + 1], [x + 13, y - 4], [x + 24, y + 9], [x + 10, y + 8], [x, y + 9], [x - 12, y + 9]]), HAIR, .5); }, my: 5 };
  // 40, round, always leaning towards somebody.
  const SHE = { seed: 2, w: 68, h: 64, skin: '#B9755B', dark: 1, stride: 324, lift: 34, bob: 9, top: -286, hem: -88, sw: 66, hw: 112, hip: 150, leg: 66, legW: 42, pants: '#5F8B92', shoe: '#174B59', boot: 1.05, arm: 68, sleeve: 46, coat: COR, stoop: 0, hx: 10, hy: -58, hz: 1.12, nose: blobNose(18, 16), brow: 1.25, belly: 6, lash: 1,
    detail: (l, top, hem, hs) => { const x = l * .6 + 40; ln(S([[l + 24, top], [x + 8, (top + hem) / 2], [x + hs + 6, hem + 12]], true), .8); [0, 1, 2].forEach(i => { g.fillStyle = PET; const q = ell(x - 20 + i * 3, top + 74 + i * 42, 10, 10); g.fill(q); ln(q, .5); }); ln(S([[-88 + hs * .5, hem - 58], [-60 + hs * .5, hem - 50], [-30 + hs * .5, hem - 58]], true), .9); },
    neck: (l, top) => { sil(S([[l - 60, top + 30], [l - 40, top + 2], [l + 4, top + 12], [l + 48, top + 2], [l + 66, top + 28], [l + 34, top + 50], [l + 8, top + 28], [l - 28, top + 52]]), '#F6B7A2'); },
    hairBack: (o, f) => { const w = o.wet || 0, q = sin(now * 5) * 2; sil(S([[-86 + w * 22, 48 + w * 26], [-98 + w * 26, 14 + w * 6], [-82 + w * 12, -52], [-30, -84 + w * 10], [40, -80 + w * 8], [80 - w * 10, -30], [84 - w * 14, 40 + w * 20], [30, 40], [-30, 50 + w * 18]]), HAIR); if (w > .3) [-66, -48].forEach((x, i) => sil(S([[x - 9, 30], [x - 6 + q, 74 + i * 10], [x + 4 + q, 76 + i * 10], [x + 9, 30]]), HAIR, .8)); },
    hairFront: (o, f) => { const s = f * 14, w = o.wet || 0, u = (o.up || 0) * -19; if (abs(f) > .3) sil(ell(-68 * cos(f * .92) * .78 * Math.sign(f), 31, 7.5, 8.5), PAP, .7); const P = S([[-70 + w * 4, 28 + w * 24], [-88 + w * 18, 2], [-80 + w * 10, -46], [-40, -82 + w * 12], [18, -86 + w * 12], [62, -66 + w * 6], [76 - w * 8, -40], [70, -34 + w * 8 + u * .4], [54 + s * .6, -41 + w * 9 + u], [36 + s, -37 + w * 14 + u], [18 + s, -42 + w * 4 + u * .8], [0 + s, -36 + w * 16 + u], [-16 + s, -42 + w * 6 + u * .8], [-30 + s * .6, -32 + w * 10 + u], [-42, -10 + u * .5], [-46 + s * .2, 26 + w * 18]]); sil(P, HAIR); shade(P, 14, 12, DP); } };
  // Street musician, 25, a tall question mark with a cloud for hair.
  const PLAY = { seed: 3, w: 56, h: 64, skin: '#8D4E48', dark: 1, noseCol: '#8D4E48', stride: 324, ph: .5, lift: 36, bob: 9, top: -330, hem: -148, sw: 56, hw: 66, hip: 186, leg: 84, legW: 38, pants: '#2B6B79', shoe: '#F6B7A2', boot: 1.05, arm: 74, sleeve: 38, coat: '#EADFCB', sleeveCol: '#EADFCB', stripe: '#2B6B79', stoop: 10, hx: 16, hy: -66, hz: 1.08, nose: blobNose(19, 16),
    detail: (l, top, hem, hs) => { for (let i = 0; i < 6; i++) ln(S([[-120, top + 24 + i * 32], [l * .6, top + 32 + i * 32], [120, top + 24 + i * 32]], true), 1.9, '#2B6B79'); },
    hairBack: (o, f) => { const q = o.sway || 0; const wt = o.wet || 0; sil(Array.from({ length: 11 }, (_, i) => { const a = i / 11 * TAU + .3, r = 66 - wt * 9; return ell(cos(a) * r - 10 - q * 4, sin(a) * r * .95 - 32 + wt * 12, 31 - wt * 3, 30 - wt * 3); }).concat(ell(-10, -32, 62, 60)), HAIR); },
    hairFront: (o, f) => { const s = f * 12; const E = [[60, -50], [50 + s * .5, -46], [36 + s, -54], [22 + s, -44], [6 + s, -54], [-10 + s, -42], [-24 + s, -46], [-36, -18], [-44, 6]], P = S([[-58, 8], [-74, -26], [-52, -66], [0, -86], [48, -76], ...E]); g.fillStyle = HAIR; g.fill(P); ln(S(E, true), 1); [[-60, -80], [-20, -104], [30, -96], [-84, -40], [62, -66], [4, -70]].forEach(([x, y]) => ln(S([[x - 10, y + 4], [x, y - 6], [x + 10, y + 3]], true), .6, '#5F8B92')); } };
  // Six years old inside a coat for nine.
  const KID = { seed: 4, w: 58, h: 52, skin: '#F8D3B9', stride: 150, lift: 22, bob: 6, top: -160, hem: -46, sw: 52, hw: 78, hip: 80, leg: 36, legW: 32, pants: '#4D7C86', shoe: COR, boot: .85, arm: 42, sleeve: 38, coat: '#EFE2CB', stoop: 0, hx: 6, hy: -52, hz: 1.1, hs: .8, nose: blobNose(12, 11), brow: 1.2,
    detail: (l, top, hem, hs) => { ln(S([[l + 24, top], [30 + hs, hem + 12]], true), .8); [0, 1].forEach(i => { g.fillStyle = COR; const q = ell(14, top + 44 + i * 34, 8, 8); g.fill(q); ln(q, .5); }); g.fillStyle = COR; g.globalAlpha = .85; g.fillRect(-120, hem - 12, 240, 40); g.globalAlpha = 1; ln(S([[-90 + hs, hem - 12], [90 + hs, hem - 12]], true), .6); },
    hairBack: () => sil(S([[-60, 34], [-68, 0], [-50, -30], [-20, -20], [-26, 36]]), HAIR), hairFront: (o, f) => sil(S([[-60, 26], [-62, -20], [-20, -34], [40, -40], [54, -30], [34 + f * 10, -22], [10, -24], [-14, -16], [-36, 0], [-42, 24]]), HAIR, .8),
    neck: (l, top) => { sil(S([[l - 56, top + 14], [l - 44, top - 14], [l, top + 6], [l + 46, top - 12], [l + 56, top + 12], [l, top + 34]]), '#7FA3A6'); },
    hat: (o, f) => { const w = sin((o.ph || 0) * TAU + 1) * 5; sil(ell(-20 + w, -108, 21, 20), PAP); const P = S([[-64, -18], [-62, -58], [-34, -88], [10, -92], [46, -70], [58, -32], [0, -42]]); sil(P, COR); shade(P, 14, 10); sil(S([[-68, -12], [-70, -34], [-4, -58], [60, -50], [64, -28], [0, -34]]), '#F6B7A2'); } };
  // Seventy-eight, bent over a loaf.
  const OLD = { seed: 5, w: 60, h: 60, skin: '#E9AC8E', stride: 200, lift: 16, bob: 5, top: -262, hem: -56, sw: 72, hw: 104, hip: 108, leg: 48, legW: 40, pants: '#4D7C86', shoe: '#174B59', boot: 1, arm: 66, sleeve: 46, coat: '#7FA3A6', stoop: 24, hx: 30, hy: -38, hz: 1.12, nose: blobNose(24, 22), browCol: '#FFF7E6', brow: 2.1, noMouth: 1,
    detail: (l, top, hem, hs) => { const x = l * .7 + 40; ln(S([[l + 30, top], [x, (top + hem) / 2], [x - 4 + hs, hem + 12]], true), .8); [0, 1].forEach(i => { g.fillStyle = PET; const q = ell(x - 20, top + 100 + i * 48, 9, 9); g.fill(q); ln(q, .5); }); ln(S([[-80 + hs, hem - 56], [-36 + hs, hem - 52]], true), .9); },
    neck: (l, top) => { sil(S([[l - 58, top + 36], [l - 40, top - 6], [l + 10, top + 12], [l + 56, top], [l + 66, top + 32], [l + 20, top + 50]]), COR); },
    beard: (o, f, X, h, yo, m) => { const x = X(0) * .98, y = h * .44 + yo * 1.1, u = -m.mc * 5, j = m.mo * 16; if (j > 3) sil(ell(x - 2, y + 18, 11, 6 + j * .6), '#7E2C38', .6); sil(S([[x - 46, y + 10 + u], [x - 34, y - 6], [x - 14, y - 10], [x, y - 4], [x + 13, y - 10], [x + 28, y - 5], [x + 36, y + 10 + u], [x + 26, y + 20 + u * .5], [x + 8, y + 14], [x - 2, y + 10], [x - 14, y + 17], [x - 34, y + 22 + u * .5]]), PAP, .8); },
    hairBack: () => { sil(S([[-60, 20], [-70, 0], [-60, -30], [-20, -30], [-24, 26], [-44, 34]]), PAP, .8); },
    hat: (o, f) => { const P = S([[-66, -20], [-74, -46], [-42, -80], [14, -86], [54, -66], [66, -44], [0, -40]]); sil(P, PET); shade(P, 14, 10, DP); sil(S([[8 + f * 8, -46], [50, -54], [88, -44], [86, -34], [46, -38], [10 + f * 8, -34]]), PET, .9); sil(ell(-6, -86, 7, 5), PET, .7); } };

  // ---------- dog ----------
  // Side view facing right, origin on the ground under the belly. sit 0..1, wag 0..1, wet droops the coat, sh is the shake phase.
  function dog(o = {}) {
    const st = o.stand || 0, wk = 1 - st, ph = (o.dist || 0) / 168, sit = o.sit || 0, bob = cos(ph * 2 * TAU) * 5 * wk, wet = o.wet || 0, m = o.m || MOOD.calm, sh = o.sh ? sin(now * TAU * 6) : 0, hip = [-62, -104 + bob + sit * 56], ch = [54, -116 - bob * .6 - sit * 8];
    g.save(); g.scale(o.dir || 1, 1); if (o.sh) { g.translate(0, abs(sh) * -3); }
    const F = [[62, 0], [84, .5], [-66, .55], [-44, .05]].map(([x, k]) => { const [a, b, r] = foot(ph + k, 168 * .82, 20); return [x + mix(a, 0, st) + (x < 0 ? sit * 34 : sit * -6), mix(b, 0, st), r * wk]; });
    const leg = (hx, hy, f, bend, col) => { const L = limb(hx, hy, f[0] - 2, f[1] - 13, 38, bend, 32); sil(L, col); sil(S([[f[0] - 17, f[1]], [f[0] - 14, f[1] - 18], [f[0] + 10, f[1] - 19], [f[0] + 22, f[1] - 8], [f[0] + 20, f[1]]]), col, .9); };
    const far = '#CBC5B4', C1 = PAP;
    leg(ch[0] + 24, ch[1] + 34, F[1], 1, far); leg(hip[0] + 24, hip[1] + 22, F[3], sit > .4 ? 1 : -1, far);
    const wg = sin(now * TAU * 3.4) * (o.wag || 0), ta = -2.4 - (o.wag || 0) * .35 + (wet && !o.wag ? 1.5 : 0) + sit * .5, tl = [[hip[0] - 36, hip[1] - 12]]; let a = ta, x = tl[0][0], y = tl[0][1]; for (let i = 0; i < 4; i++) { x += cos(a) * 24; y += sin(a) * 24; a += .28 + wg * .3; tl.push([x, y]); } sil([{ p: S(tl, true), w: 27 }], C1);
    const N = 9, bl = [], jag = 11 + wet * 9; for (let i = 0; i <= N; i++) { const q = i / N, bx = mix(ch[0] + 34, hip[0] - 30, q); bl.push([bx + sh * 5, mix(ch[1] + 46, hip[1] + 48, q) + (i % 2 ? jag : 0) + (i % 2 ? sh * 6 : 0)]); }
    const B = S([[hip[0] - 52, hip[1] + 14], [hip[0] - 44 + sh * 4, hip[1] - 26], [hip[0] + 6, hip[1] - 44 + sh * 6], [0, (hip[1] + ch[1]) / 2 - 42 - sh * 6], [ch[0] + 8, ch[1] - 52 + sh * 6], [ch[0] + 48, ch[1] - 24], [ch[0] + 52, ch[1] + 18], ...bl]); sil(B, C1); inside(B, () => { g.fillStyle = '#8FB0B2'; g.fill(ell(hip[0] + 8, hip[1] - 22, 40, 34, .3)); }); shade(B, 14, -12);
    leg(hip[0] - 4, hip[1] + 24, F[2], sit > .4 ? 1 : -1, C1); leg(ch[0] + 4, ch[1] + 36, F[0], 1, C1); g.fillStyle = PAP; g.fill(ell(ch[0] + 4, ch[1] + 30, 14, 14)); g.fill(ell(hip[0] - 4, hip[1] + 18, 14, 14));
    if (o.cape) o.cape(ch, hip);
    at(ch[0] + 52 + (o.hx || 0), ch[1] - 62 + (o.hy || 0) + bob * .5, 1, (o.hr || 0) + sh * .28, () => {
      const fl = (o.ear || 0) + sin(ph * 2 * TAU + 1) * .18 * wk + sh * 1.3, ear = (x, y, s, r, c) => at(x, y, s, r, () => { const E = S([[-14, -8], [10, -14], [20, 14], [14, 62 + wet * 10], [-4, 72 + wet * 12], [-20, 48], [-20, 14]]); sil(E, c); shade(E, 8, -8); });
      ear(26, -34, .8, -.15 - fl * .8, PET);
      const P = S([[-54, 0], [-50, -38], [-14, -58], [26, -50], [44, -26], [84, -14], [98, 6], [88, 26], [52, 36], [38, 46], [28, 38], [16, 50], [4, 40], [-10, 50], [-22, 38], [-44, 36]]); sil(P, C1); shade(P, 12, -12);
      inside(P, () => { g.fillStyle = PET; g.fill(ell(18, -26, 27, 25, .2)); });
      const E = ell(24 + m.gx * 2, -14 + m.gy * 3, 8.5, 9.5 * max(.12, m.hp > .5 ? .12 : m.op * (o.blink ?? 1))); if (m.hp > .5) { const q = new Path2D(); q.moveTo(12, -10); q.quadraticCurveTo(24, -26, 36, -10); ln(q, 1, PAP); } else { ln(E, .9, PAP); g.fillStyle = INK; g.fill(E); g.fillStyle = PAP; g.fill(ell(21 + m.gx * 2, -18 + m.gy * 3, 2.6, 3)); }
      ln(S([[12, -34 - m.bh * .5 + m.ba * 7], [24, -39 - m.bh * .5], [36, -36 - m.bh * .5 - m.ba * 7]], true), 1.5, PAP);
      sil(S([[84, -16], [100, -18], [108, -6], [100, 6], [88, 2]]), INK, .6); const M = new Path2D(), mo = m.mo; if (mo > .2) { sil(S([[84, 14], [54, 20], [48, 16], [50, 34], [62, 44], [76, 36]]), '#7E2C38', .7); sil(S([[54, 26], [70, 26], [72, 48 + wg * 3], [62, 56 + wg * 3], [53, 46]]), COR, .7); } else { M.moveTo(96, 6); M.quadraticCurveTo(84, 22 + m.mc * 4, 54, 18 - m.mc * 10); ln(M, .9); }
      if (o.hood) o.hood(); else ear(-16, -36, 1, .12 + fl, PET);
      if (o.hood) ear(-20, -20, .9, .3 + fl, PET);
    });
    g.restore();
  }

  // ---------- umbrella and props ----------
  const YEL = { c: '#FFC31F', d: '#C98A12', s: tile('rgba(196,120,10,.55)', 13, 3.6) }, RED = { c: '#D5152C', d: '#8C1024', s: tile('rgba(110,6,28,.55)', 13, 3.6) };
  // Origin at the grip. a is the rib angle: .12 closed, .98 open, 2.1 inside out. Drawn in two halves so heads fit between.
  const UMB = o => { const L = o.L ?? 250, len = o.len ?? 268, a = o.a ?? .98, ax = 0, ay = -L - 150, c = a + 1.15 * sin(a) * cos(a), ex = sin(a) * len, ey = ay + cos(a) * len, qx = sin(c) * len * .74, qy = ay + cos(c) * len * .74, ry = ex * .15 * (o.persp ?? 1); return { L, ax, ay, ex, ey, qx, qy, ry }; };
  const umb = (col, o, part) => at(o.x, o.y, o.s ?? 1, o.r || 0, () => {
    const u = UMB(o), n = 4, tip = i => { const t = PI * (1 - i / n); return [cos(t) * u.ex, u.ey + sin(t) * u.ry]; }, inv = u.ey < u.ay;
    const dome = () => { const P = new Path2D(); P.moveTo(u.ax, u.ay); P.quadraticCurveTo(u.qx, u.qy, u.ex, u.ey); for (let i = n - 1; i >= 0; i--) { const q = tip(i), b = tip(i + 1); P.quadraticCurveTo((q[0] + b[0]) / 2, (q[1] + b[1]) / 2 - (inv ? -14 : 24) * min(1, u.ex / 150) + (inv ? u.ry * .4 : 0), q[0], q[1]); } P.quadraticCurveTo(-u.qx, u.qy, u.ax, u.ay); P.closePath(); return P; };
    const under = () => { const P = new Path2D(); P.moveTo(-u.ex, u.ey); for (let i = 0; i < 4; i++) { const t0 = PI + PI * i / 4, t1 = PI + PI * (i + 1) / 4, m = (t0 + t1) / 2; P.quadraticCurveTo(cos(m) * u.ex, u.ey + sin(m) * u.ry * 1.1 - (inv ? 12 : -6), cos(t1) * u.ex, u.ey + sin(t1) * u.ry); } for (let i = n - 1; i >= 0; i--) { const q = tip(i); P.lineTo(q[0], q[1]); } P.closePath(); return P; };
    const pole = () => { const p1 = S([[0, 34], [0, u.ay + 20]], true); ln(p1, 2.5); ln(p1, .9, PAP); const J = S([[0, 24], [0, 48], [-10, 60], [-22, 54], [-22, 44]], true); ln(J, 3.6); ln(J, 1.7, COR); };
    const front = () => { const P = dome(); sil(P, col.c); inside(P, () => { g.fillStyle = col.s; const q = new Path2D(); q.moveTo(u.ax - 10, u.ay - 40); q.quadraticCurveTo(-u.qx * .2, u.qy, -u.ex * .3, u.ey + u.ry + 60); q.lineTo(-u.ex - 80, u.ey + 200); q.lineTo(-u.ex - 80, u.ay - 200); q.closePath(); g.fill(q); }); [1, 2, 3].forEach(i => { const q = tip(i), k = cos(PI * (1 - i / n)); const R = new Path2D(); R.moveTo(u.ax, u.ay); R.quadraticCurveTo(u.qx * k * 1.12, u.qy + (u.ey - u.ay) * .1, q[0], q[1]); ln(R, .75); }); [0, 1, 2, 3, 4].forEach(i => { const q = tip(i); g.fillStyle = INK; g.fill(ell(q[0], q[1], 5.5, 5.5)); }); ln(S([[0, u.ay - 2], [0, u.ay - 20]], true), 1.6); if (!inv && u.ex > 120) ln(S([[u.ex * .42, u.ay + (u.ey - u.ay) * .22], [u.ex * .66, u.ay + (u.ey - u.ay) * .45]], true), 1.1, '#FFF3DC'); };
    const inner = () => { const P = under(); sil(P, col.d); inside(P, () => { for (let i = 0; i < 5; i++) { const t = PI + PI * i / 4; ln(S([[0, u.ay + 14], [cos(t) * u.ex, u.ey + sin(t) * u.ry]], true), .6); } }); };
    if (part !== 'front') { if (inv) { pole(); inner(); } else { inner(); pole(); } } if (part !== 'back') front();
  });
  const guitar = (x, y, r, o = {}) => at(x, y, o.s ?? 1, r, () => { sil(poly([[30, -12], [176, -9], [176, 9], [30, 12]]), '#4D7C86', .85); [70, 96, 118, 138].forEach(q => ln(S([[q, -9], [q, 9]], true), .4)); sil(S([[174, -14], [212, -17], [214, 15], [174, 13]], false, .2), HAIR, .85); const B = S([[-92, 0], [-84, -46], [-44, -60], [-8, -44], [24, -44], [46, -22], [46, 22], [24, 44], [-8, 44], [-44, 60], [-84, 46]]); sil(B, '#F6B7A2'); shade(B, 12, -12, DC); g.fillStyle = INK; g.fill(ell(4, 0, 19, 19)); sil(poly([[-66, -20], [-56, -20], [-56, 20], [-66, 20]]), HAIR, .5); const v = o.pluck || 0; [-6, 0, 6].forEach((q, i) => ln(S([[-60, q], [40, q + sin(now * 90 + i) * v * 5], [174, q * .8]], true), .3, i % 2 ? INK : PAP)); });
  const kase = (x, y, r, s = 1) => at(x, y, s, r, () => { const B = S([[-150, 0], [-142, -56], [-96, -72], [-52, -54], [-14, -52], [16, -26], [140, -20], [160, 0], [140, 20], [16, 26], [-14, 52], [-52, 54], [-96, 72], [-142, 56]]); sil(B, PET); shade(B, 12, -12, D2); ln(S([[-128, 0], [-118, -38], [-92, -50], [-52, -34], [-14, -34], [8, -10], [130, -6]], true), .5, '#7FA3A6'); [-60, 20].forEach(q => sil(poly([[q - 7, 34 - (q > 0 ? 20 : 0)], [q + 7, 34 - (q > 0 ? 20 : 0)], [q + 7, 54 - (q > 0 ? 22 : 0)], [q - 7, 54 - (q > 0 ? 22 : 0)]]), COR, .5)); });
  const boat = (x, y, r, s = 1) => at(x, y, s, r, () => { sil(poly([[-26, -14], [2, -56], [30, -14]]), PAP, .85); const B = poly([[-58, -26], [-22, -14], [26, -14], [60, -28], [36, 14], [-36, 14]]); sil(B, PAP, .85); shade(B, 6, -12); ln(poly([[-22, -14], [0, 13], [26, -14]], true), .55); });
  const loaf = (x, y, r, o = {}) => at(x, y, 1, r, () => { const q = o.soggy || 0; const L = S([[-14, 4], [-22, -40], [-20 + q * 22, -96 + q * 14], [-2 + q * 38, -122 + q * 30], [16 + q * 40, -100 + q * 34], [22, -44], [16, 4]]); sil(L, '#F1A07F'); shade(L, 8, -8, DC); [[-10, -84], [-10, -60]].forEach(([a, b]) => ln(S([[a + q * 16, b + 10], [a + 16 + q * 18, b]], true), .7)); if (!o.bare) { const P = S([[-30, 34], [-34, -40], [-18, -34], [-6, -46], [8, -34], [22, -46], [34, -36], [28, 34], [0, 42]], false, .2); sil(P, PAP); inside(P, () => { g.fillStyle = COR; [-34, -12, 10, 32].forEach(a => g.fillRect(a, -60, 8, 120)); }); shade(P, 10, -10); ln(P, .5); } });

  // ---------- review sheet ----------
  function rigs(t) {
    now = t; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#A9C1BF'; g.fillRect(0, 0, W, H); const k = Math.floor(t / 1000);
    const d = (t % 1) * 300, pl = [[150, 620, HE], [420, 620, SHE], [700, 620, PLAY], [930, 620, KID]];
    if (k === 1) { pl.forEach(([x, y, s]) => at(x, y, 1, 0, () => person(s, { dist: d, blink: 1 }))); at(170, 1200, 1, 0, () => person(OLD, { dist: d, mid: (l, tp) => loaf(l + 44, tp + 92, .15), hn: [66, -150], hf: [90, -130] })); at(480, 1200, 1, 0, () => dog({ dist: d })); at(800, 1200, 1, 0, () => { umb(RED, { x: 92, y: -210 }, 'back'); person(SHE, { dist: d, hf: [92, -210], m: MOOD.smile }); umb(RED, { x: 92, y: -210 }, 'front'); }); ['calm', 'stern', 'side', 'sad', 'worry', 'shock', 'smile', 'joy', 'warm', 'wet', 'hope', 'squint', 'oh'].forEach((m, i) => at(90 + (i % 7) * 150, 1400 + (i / 7 | 0) * 190, .85, 0, () => head([HE, SHE][i % 2], { m: MOOD[m], f: .5 }))); at(900, 1690, .7, 0, () => guitar(0, 0, -.3)); boat(1000, 1800, 0); kase(300, 1810, 0, .8); }
    if (k === 2) { const P = [.1, .3, .6, .98, 1.5, 2.1]; P.forEach((a, i) => { at(200 + (i % 3) * 340, 560 + (i / 3 | 0) * 640, .8, 0, () => umb(i % 2 ? RED : YEL, { x: 0, y: 0, a })); }); at(300, 1750, 1, 0, () => person(SHE, { stand: 1, wet: 1, f: 0, m: MOOD.wet })); at(700, 1750, 1, 0, () => person(HE, { stand: 1, f: 0, m: MOOD.sad, wet: 1 })); at(930, 1750, 1, 0, () => dog({ stand: 1, sit: 1, wet: 1, m: MOOD.hope })); }
    if (k === 3) { for (let i = 0; i < 8; i++) at(150 + (i % 4) * 260, 640 + (i / 4 | 0) * 560, 1, 0, () => person([HE, SHE][i / 4 | 0], { dist: i % 4 * 75 })); for (let i = 0; i < 4; i++) at(150 + i * 260, 1500, 1, 0, () => dog({ dist: i * 42 })); for (let i = 0; i < 4; i++) at(150 + i * 260, 1850, 1, 0, () => person(KID, { dist: i * 37 })); }
  }
  // ---------- stage ----------
  const im = n => $('#u-' + n), BGL = '#2A5668', SPLIT = 890, GU = 806, GL = 1505, V = 324;
  const speed = t => keys(t, [[1.9, 0], [2.7, V], [18, V], [19.8, 0]]), LUT = []; { let x = 0; for (let i = 0; i <= 24 * 120; i++) { LUT.push(x); x += speed((i + .5) / 120) / 120; } }
  const cam0 = t => { const i = cl(t * 120, 0, LUT.length - 1.001), k = Math.floor(i); return mix(LUT[k], LUT[k + 1], i - k); }, END = cam0(20), LC = END + 260;
  const BR = 5029; // world x where the street ends and the bridge begins
  const world = (c, f) => { g.save(); g.translate(540 - c.x * c.z, c.G); g.scale(c.z, c.z); f(); g.restore(); };
  const bgln = (P, k = 1, col = BGL) => { g.lineJoin = g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = 5.5 * k; g.stroke(P); };
  const seg = (...a) => { const P = new Path2D(); P.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) P.lineTo(a[i], a[i + 1]); return P; };
  // Sky: one tint, dots that grow towards the top, a few flat clouds. Printed once.
  const sky = mk(1400, 1500); { const s = sky; s.fillStyle = '#96B2B4'; s.fillRect(0, 0, 1400, 1500); s.fillStyle = 'rgba(41,86,106,.5)'; for (let y = 0; y < 150; y++) for (let x = 0; x < 150; x++) { const X = (x + (y % 2) / 2) * 13, Y = y * 6.5, r = 4.2 * (1 - Y / 900); if (r > .25) { s.beginPath(); s.arc(X, Y, r, 0, TAU); s.fill(); } } }
  const CL = [[120, 250, 1.2], [760, 130, .9], [1250, 330, 1.3], [1800, 190, 1]];
  const cloud = (x, y, s) => at(x, y, s, 0, () => { const P = new Path2D(); P.moveTo(-190, 40); P.bezierCurveTo(-250, 0, -190, -50, -130, -38); P.bezierCurveTo(-120, -110, -10, -120, 10, -70); P.bezierCurveTo(60, -110, 130, -80, 120, -30); P.bezierCurveTo(190, -40, 230, 20, 180, 40); P.bezierCurveTo(100, 56, -100, 56, -190, 40); g.fillStyle = '#B4C6C1'; g.fill(P); bgln(P, .8 / s, '#5E8794'); });
  // The door the two neighbours leave by. o: 0 shut, 1 open.
  function door(o, lamp) {
    const w = 118, h = 566, b = -46; g.fillStyle = '#C7CFC4'; let P = new Path2D(); P.moveTo(-w - 26, b); P.lineTo(-w - 26, b - h + 80); P.quadraticCurveTo(-w - 20, b - h - 26, 0, b - h - 28); P.quadraticCurveTo(w + 20, b - h - 26, w + 26, b - h + 80); P.lineTo(w + 26, b); P.closePath(); g.fill(P); bgln(P);
    const I = new Path2D(); I.moveTo(-w, b); I.lineTo(-w, b - h + 96); I.quadraticCurveTo(-w, b - h, 0, b - h); I.quadraticCurveTo(w, b - h, w, b - h + 96); I.lineTo(w, b); I.closePath(); g.fillStyle = '#1D4454'; g.fill(I); inside(I, () => { g.fillStyle = 'rgba(242,112,95,.55)'; g.fill(ell(0, b - h * .55, 150, 330)); g.fillStyle = D2; g.fillRect(-w, b - h, w * 2, h); if (lamp) lamp(); });
    if (o >= .5) leaf(min(1, o)); g.fillStyle = '#C7CFC4'; g.fillRect(-w - 44, b - 14, w * 2 + 88, 28); bgln(seg(-w - 44, b - 14, w + 44, b - 14, w + 44, b + 14, -w - 44, b + 14, -w - 44, b - 14));
  }
  function leaf(o) { const w = 118, h = 566, b = -46; { const k = cos(o * 1.45), x1 = -w + w * 2 * k, sk = sin(o * 1.45) * 34; const L = new Path2D(); L.moveTo(-w, b); L.lineTo(-w, b - h + 96); L.quadraticCurveTo(-w + 4, b - h + 6, mix(-w, x1, .5), b - h - sk * .4); L.quadraticCurveTo(x1, b - h + 4, x1, b - h + 96 - sk); L.lineTo(x1, b + sk); L.closePath(); g.fillStyle = '#D77F72'; g.fill(L); inside(L, () => { g.fillStyle = D1; g.fillRect(mix(-w, x1, .8), b - h - 40, 80, h + 100); }); bgln(L); g.save(); g.transform(k, 0, 0, 1, -w + w * k, 0); g.fillStyle = '#C7CFC4'; const R = ell(0, b - h * .72, 50, 50); g.fill(R); bgln(R); bgln(seg(-64, b - 60, -64, b - 250, 64, b - 250, 64, b - 60, -64, b - 60)); g.fillStyle = PAP; const kn = ell(88, b - 250, 11, 11); g.fill(kn); bgln(kn); g.restore(); } }
  const PROPS = { lamp: [50, 190, 140, 621], pillar: [210, 270, 256, 541], bike: [470, 530, 410, 281], bench: [890, 595, 346, 216], tree: [1184, 200, 322, 611] };
  const prop = (n, x, s) => { const [a, b, w, h] = PROPS[n]; g.drawImage(im('props'), a, b, w, h, x - w * s / 2, -44 - h * s, w * s, h * s); };
  const ST = 1.15, STRIP = [['street-a', 0, 1536, -650], ['street-b', 0, 870, 1116], ['street-c', 0, 1124, 2116], ['street-d', 0, 1408, 3409]];
  function backdrop(c, o = {}) {
    const x0 = c.x - 540 / c.z, x1 = c.x + 540 / c.z;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const sy = c.G - 1500 * 1; g.fillStyle = '#96B2B4'; g.fillRect(0, 0, W, H); g.drawImage(sky.canvas, 0, min(0, (c.G - 806)) * .0 - 0 + (c.sky || 0)); CL.forEach(([x, y, s], i) => { const q = ((x - c.x * .06 + now * 6) % 2300 + 2300) % 2300 - 300; cloud(q, y + (c.sky || 0), s); }); g.restore();
    world(c, () => {
      if (x1 > BR - 40) { // far bank, slower than the street
        const bx = BR - 200 + (c.x - BR) * .68, bw = 1500, bh = 1000; for (let i = -1; i < 3; i++) { const X = bx + i * bw; if (X > x1 || X + bw < x0) continue; g.save(); g.translate(X + (i & 1 ? bw : 0), 0); if (i & 1) g.scale(-1, 1); g.drawImage(im('bank'), 0, -300 - bh * .7, bw + 1, bh); g.restore(); }
        for (let i = 0; i < 26; i++) { const x = bx + (i - 6) * 170 + rnd(i) * 90 + sin(now * .8 + i) * 14, y = -288 + rnd(i + 4) * 66, w = 34 + rnd(i + 8) * 40; if (x < x0 - 90 || x > x1 + 90) continue; const P = new Path2D(); P.moveTo(x - w, y); P.quadraticCurveTo(x, y - 7, x + w, y); g.lineCap = 'round'; g.strokeStyle = '#B9CFCB'; g.lineWidth = 3.4; g.stroke(P); }
        // parapet
        const px0 = BR - 10; g.fillStyle = '#C2CBC2'; const top = -214; for (let x = px0 + Math.floor(max(0, x0 - px0) / 74) * 74; x < x1 + 80; x += 74) { const B = S([[x + 18, top + 30], [x + 26, top + 60], [x + 12, top + 104], [x + 22, top + 168], [x + 52, top + 168], [x + 62, top + 104], [x + 48, top + 60], [x + 56, top + 30]], false); g.fill(B); bgln(B, .8); }
        const l = max(px0, x0 - 20); [[top, 34], [-66, 24]].forEach(([y, h]) => { g.fillStyle = '#CFD5CA'; g.fillRect(l, y, x1 - l + 20, h); g.fillStyle = D1; g.fillRect(l, y + h * .55, x1 - l + 20, h * .45); bgln(seg(l, y, x1 + 20, y)); bgln(seg(l, y + h, x1 + 20, y + h)); });
        for (const x of [px0, px0 + 1055, px0 + 1900, px0 + 2700]) { if (x < x0 - 100) continue; const P = seg(x, -46, x, top - 34, x + 74, top - 34, x + 74, -46); g.fillStyle = '#CFD5CA'; g.fillRect(x, top - 34, 74, -46 - top + 34); g.fillStyle = D1; g.fillRect(x + 52, top - 34, 22, -46 - top + 34); bgln(P); g.save(); g.translate(x + 37, top - 34 + 44); prop('lamp', 0, .8); g.restore(); }
      }
      STRIP.forEach(([n, a, w, X]) => { if (X > x1 || X + w * ST < x0) return; g.drawImage(im(n), a, 0, w, 1024, X, -46 - 1024 * ST + (n === 'street-a' ? 14 : 2), w * ST + 1, 1024 * ST); });
      if (x0 < 300) door(o.door ?? 1);
      [['lamp', 420, 1.05], ['tree', 1330, .95], ['bench', 2230, 1], ['pillar', 3400, .98], ['bike', 4860, 1]].forEach(([n, x, s]) => { if (x > x0 - 300 && x < x1 + 300) prop(n, x, s); });
      // pavement, kerb, road
      g.fillStyle = '#BCC9C2'; g.fillRect(x0 - 10, -46, x1 - x0 + 20, 96); g.fillStyle = D1; g.fillRect(x0 - 10, -46, x1 - x0 + 20, 16); bgln(seg(x0 - 10, -46, x1 + 10, -46));
      for (let x = Math.floor(x0 / 190) * 190; x < x1 + 60; x += 190) bgln(seg(x, -44, x - 34, 48), .55);
      g.fillStyle = '#4C7683'; g.fillRect(x0 - 10, 50, x1 - x0 + 20, 1400); g.fillStyle = '#DAD9CB'; g.fillRect(x0 - 10, 48, x1 - x0 + 20, 22); bgln(seg(x0 - 10, 48, x1 + 10, 48)); bgln(seg(x0 - 10, 70, x1 + 10, 70)); g.fillStyle = D2; g.fillRect(x0 - 10, 72, x1 - x0 + 20, 20);
    });
  }
  // Wet road: the figures again, upside down, broken into strips; then puddles with rings.
  function mirror(lay, c, y1 = H) { const y0 = Math.round(c.G + 74 * c.z); g.save(); for (let y = y0; y < y1; y += 5) { const d = y - y0, a = .42 * (1 - d / 460); if (a <= .02) break; const sy = Math.round(c.G + 6 - d); if (sy < 10) break; g.globalAlpha = a; g.drawImage(lay.canvas, 0, sy - 5, W, 5, (sin(d * .043 + now * 2.6) + .4 * sin(d * .11 - now * 4)) * (3 + d * .03), y, W, 5); } g.restore(); }
  function road(c, k) { world(c, () => { const x0 = c.x - 560 / c.z, x1 = c.x + 560 / c.z; for (let i = Math.floor(x0 / 260); i < x1 / 260 + 1; i++) { const x = i * 260 + rnd(i) * 150, y = 130 + rnd(i + 50) * 250, a = 70 + rnd(i + 9) * 80, P = S([[x - a, y], [x - a * .5, y - 13], [x + a * .3, y - 16], [x + a, y - 3], [x + a * .6, y + 13], [x - a * .4, y + 15]]); g.save(); g.globalAlpha = .5; g.fillStyle = '#A9C3C4'; g.fill(P); g.restore(); bgln(P, .5); } }); }
  const wrap = (x, a, b) => ((x - a) % (b - a) + (b - a)) % (b - a) + a;
  // Rain on ones. occ: umbrellas and roofs in screen units {x, y edge, r, h}; drops stop on them and spray.
  function rain(c, y0, y1, occ, k, sl, seed = 0) {
    g.save(); g.lineCap = 'round'; const n = Math.round(118 * k), mid = c.G - 250; for (let i = 0; i < n; i++) { const r = j => rnd(i * 3.7 + j + seed), per = y1 - y0 + 260, sp = 1750 + r(1) * 600, len = 80 + r(2) * 80, cyc = Math.floor((now * sp + r(3) * per) / per), y = y0 - 130 + (now * sp + r(3) * per) % per, x = wrap(r(4 + cyc % 5) * 1700 - c.x * .9 * c.z, -300, 1400) + sl * (y - mid), gd = c.G - 30 * c.z + r(6) * max(60, y1 - c.G + 30);
      let e = y, dead = false; if (y > gd) { if (y - gd < 210) { const q = (y - gd) / 210, X = x - sl * (y - gd); g.globalAlpha = (1 - q) * .8; g.strokeStyle = PAP; g.lineWidth = 3; if (gd > c.G + 60) { g.stroke(ell(X, gd, 8 + 26 * q, 3 + 8 * q)); } else { g.beginPath(); g.moveTo(X - 6, gd - 3); g.lineTo(X - 12 - 8 * q, gd - 10 - 12 * q); g.moveTo(X + 6, gd - 3); g.lineTo(X + 12 + 8 * q, gd - 10 - 12 * q); g.stroke(); } } e = gd; if (y - len > gd) continue; }
      let t0 = y - len; for (const o of occ) { const X = x - sl * (y - o.y), d = (X - o.x) / o.r; if (abs(d) < 1) { const s = o.y - o.h * Math.sqrt(1 - d * d); if (t0 > s) { dead = true; if (t0 - s < 190 && !o.q) { const q = (t0 - s) / 190, XX = X + sl * (s - o.y); g.globalAlpha = 1 - q; g.strokeStyle = PAP; g.lineWidth = 3.2; g.beginPath(); g.moveTo(XX - 4, s - 5); g.lineTo(XX - 10 - 12 * q, s - 14 - 12 * q); g.moveTo(XX + 4, s - 5); g.lineTo(XX + 10 + 12 * q, s - 14 - 12 * q); g.stroke(); } } else if (e > s) e = s; } }
      if (dead || e <= t0) continue; g.globalAlpha = .62 + .3 * r(5); g.strokeStyle = PAP; g.lineWidth = 4.4 + r(7) * 3; g.beginPath(); g.moveTo(x - sl * (y - t0), t0); g.lineTo(x - sl * (y - e), e); g.stroke(); }
    g.restore();
  }
  // Water that bounces off a head and shoulders nobody covers.
  const patter = (x, y, r, k = 1) => { const f = Math.floor(now * 12); g.save(); g.strokeStyle = PAP; g.lineWidth = 3.6; g.lineCap = 'round'; for (let i = 0; i < 5; i++) { if (rnd(f * 7 + i + x * .01) > .75 * k) continue; const a = -PI * (.12 + .76 * rnd(f + i * 13)), l = 10 + rnd(f * 3 + i) * 14; g.beginPath(); g.moveTo(x + cos(a) * r, y + sin(a) * r); g.lineTo(x + cos(a) * (r + l), y + sin(a) * (r + l)); g.stroke(); } g.restore(); };
  const splash = (x, y, t, n = 12, pw = 1, seed = 0) => { if (t < 0 || t > .8) return; for (let i = 0; i < n; i++) { const vx = (rnd(i + seed) - .5) * 1100 * pw, vy = -(260 + rnd(i + 30 + seed) * 460) * pw, X = x + vx * t, Y = y + vy * t + 1150 * t * t; if (Y > y + 12) continue; const s = (4 + rnd(i + 60) * 7) * (1 - t * .5); g.fillStyle = PAP; g.strokeStyle = INK; g.lineWidth = lw(.5) * 2; const P = ell(X, Y, s, s * 1.25, Math.atan2(vx, 400)); g.stroke(P); g.fill(P); } };
  const shadow = (x, w, y = 4) => { g.fillStyle = 'rgba(20,58,72,.30)'; g.fill(ell(x, y, w, 11)); };

  // ---------- who is where ----------
  const K = { door: .1, pop: .62, up: 1.12, go: 1.9, dog: 4.18, play: 6.9, kid: 10.2, old: 13.4, look: 16.1, wind: 18, gust: 20, rel: 21, cross: 21.75, wide: 22.8, turn: 23.75, shrug: 24.2, boat: 25, kase: 25.95, coat: 26.75, paper: 27.45, lean: 28.05, music: 28.6, see: 30.3, reach: 31, grab: 33.1, snap: 34.35, land: 34.77, close: 35.62, wide2: 37.42, hat: 36.1, warm: 36.9, shake: 37.95, laugh: 39.35, bridge: 41, title: 43.2 };
  const GX = { dog: 746, play: 1622, kid: 2700, old: 3732 };
  const vel = (f, t) => (f(t + .04) - f(t - .04)) / .08, still = (f, t) => 1 - p(abs(vel(f, t)), 25, 150);
  const heX = t => t < 19.8 ? cam0(t) + 20 * soft(p(t, 1.9, 3.5)) : keys(t, [[19.8, END + 20], [K.gust, END + 24], [K.gust + 1.1, END + 300, back], [27.3, END + 300], [30.3, LC + 300], [31.02, LC + 300], [31.25, LC + 345, out], [31.9, LC + 345], [32.5, LC + 310], [K.land + .8, LC + 310], [36.6, LC + 310], [37.3, LC + 215]]);
  // places in the queue, relative to the camera; each newcomer shoves everybody
  const slot = { she: [[1.9, 0], [3.6, -20], [4.5, -60], [6.9, -60], [7.5, -170, back], [10, -170], [10.7, -250, back], [13.2, -250], [13.9, -362, back]], umb: [[1.9, 92], [3.4, 66], [3.75, 66], [4.25, 175], [5.1, 95, back], [6.4, 95], [6.95, 190], [7.8, 60, back], [9.6, 60], [10.2, 160], [11, 60, back], [12.6, 60], [13.15, 0], [14, 30, back]], dog: [[4.6, 170], [6.6, 170], [7.4, 250, back], [10, 250], [10.6, 285, back]], play: [[7.4, 80], [10, 80], [10.6, 120, back], [13.3, 120], [13.9, 145, back]], kid: [[10.8, 0], [13.2, 0], [13.75, 38, back]], old: [[13.9, -128]] };
  const join = { dog: 4.45, play: 7.05, kid: 10.45, old: 13.0 };
  const after = { she: [[20.05, -362], [21.15, 300, soft]], dog: [[20.2, 285], [21, 330], [23.9, 330], [24.6, 420], [28, 420], [28.4, 395]], play: [[20, 145], [20.5, 175], [25.2, 175], [25.8, 135]], kid: [[20, 38], [20.6, 60], [24.35, 60], [24.95, 175], [25.6, 175], [26.3, 0]], old: [[20, -128], [20.5, -80]] };
  const queue = (n, t) => { if (t >= 20) return END + keys(t, after[n]); if (n === 'she') return cam0(t) + keys(t, slot.she); const j = join[n], q = soft(p(t, j, j + .75)); return mix(GX[n], cam0(t) + keys(t, slot[n]), q); };
  const gustK = t => keys(t, [[17.9, 0], [18.9, .55], [19.75, .8], [19.95, 1], [21.2, 1], [22.4, 0]]), slant = t => .3 + 1.15 * gustK(t);
  const ribA = t => t < K.gust ? .98 - bump(t, K.gust - .25, K.gust) * .12 : 2.1 + wob(t - K.gust - .04, .3, 6, 5) - .1 * (t < K.gust + .042 ? 6 : 0);
  // ---------- line between the two streets: a cord ----------
  const pluck = [[25.95 + .3, .5, 9], [28.6, .5, 13], [29.1, .4, 11], [29.6, .6, 12], [30.1, .5, 9], [K.reach + .28, .72, 15]];
  const lineY = (x, t) => { let y = SPLIT; for (const [a, c, m] of pluck) { const d = t - a; if (d > 0 && d < 1.6) y += m * sin(PI * x / W) * Math.exp(-d * 3.2) * sin(d * 58) * (.6 + .4 * cos(PI * 2 * (x / W - c))); } const s = sag(t), hx = 540 + 172; if (s > 0) y += s * (x < hx ? Math.pow(x / hx, 1.06) : Math.pow((W - x) / (W - hx), 1.06)); return y; };
  const sag = t => t < K.grab + .15 || t > K.snap ? 0 : keys(t, [[K.grab + .15, 0], [K.grab + .55, 70, out], [K.snap - .35, 95, lin], [K.snap, 170, inn]]) + sin(t * 70) * 3 * p(t, K.grab + .5, K.snap);
  // ---------- acting ----------
  // An open umbrella seen from the front: the pop at the doors, and the swing over the head.
  const disc = (col, k, y, sy) => at(0, y, [k, k * sy], 0, () => { const n = 8, r = 214, P = new Path2D(); for (let i = 0; i <= n; i++) { const a = i / n * TAU - PI / 8, b = a - PI / n, x = cos(a) * r, Y = sin(a) * r; i ? P.quadraticCurveTo(cos(b) * r * .86, sin(b) * r * .86, x, Y) : P.moveTo(x, Y); } P.closePath(); sil(P, col.c); inside(P, () => { g.fillStyle = col.s; g.fill(poly([[0, 0], [-300, -60], [-300, 300], [60, 300]])); }); for (let i = 0; i < n; i++) { const a = i / n * TAU - PI / 8; ln(seg(0, 0, cos(a) * r, sin(a) * r), .8); g.fillStyle = INK; g.fill(ell(cos(a) * r, sin(a) * r, 7, 7)); } sil(ell(0, 0, 13, 13), PAP, .8); });
  const popK = t => keys(t, [[K.pop - .06, .1], [K.pop + .1, 1.16, out], [K.pop + .22, .96], [K.pop + .32, 1.02]]);
  const doorK = t => mix(.1, 1, back(p(t, .04, .42)));
  // The way out of the door is the same for both, beat for beat.
  function leave(t, sp, col, m) {
    const y = keys(t, [[.45, -47], [.62, -34], [1.2, -34], [1.75, 0]]), f = keys(t, [[1.5, 0], [1.85, .7]]), up = p(t, K.up, K.up + .3), k = popK(t), hy = sp.top + 60;
    const o = { stand: 1, f, v: bump(t, 1.2, 1.75) * -.7, m, blink: blink(t, sp.seed), hf: t < K.up ? [40, hy + 20] : [mix(40, 88, soft(up)), mix(hy + 20, -240, soft(up))], dy: bump(t, K.pop - .22, K.pop + .06) * 16 };
    at(0, y, 1, 0, () => { if (t > K.up + .16) umb(col, { x: 88, y: -240, L: 236, r: mix(-.5, -.1, back(p(t, K.up + .16, K.up + .5))) }, 'back'); person(sp, o); if (t > K.pop - .3 && t < K.pop) umb(col, { x: 30, y: hy + 30, L: 120, a: .12, r: .5 - p(t, K.pop - .3, K.pop) * .5 }); if (t >= K.pop - .02 && t <= K.up + .16) { const q = inn(p(t, K.up, K.up + .16)); disc(col, k, mix(-300, -540, q), mix(1, .4, q)); } if (t > K.up + .16) umb(col, { x: 88, y: -240, L: 240, r: mix(-.5, -.1, back(p(t, K.up + .16, K.up + .5))) }, 'front'); }); if (t < .5) leaf(doorK(t));
  }
  const passU = { dog: 4.18, play: 6.9, kid: 10.2, old: 13.4 };
  function he(t, part) {
    const tt = two(t), x = heX(t);
    if (t < K.go) return part !== 'arm' && leave(t, HE, YEL, mood(tt, [[0, 'calm'], [1.2, ['stern', { gy: -1 }]], [1.6, 'stern']]));
    const v = vel(heX, t), sk = t > K.gust && t < K.rel + .15, st = sk ? 1 : still(heX, t), wet = p(t, K.rel + .6, K.rel + 4), gk = gustK(t);
    // the shield: the umbrella comes down like a blind on the side where somebody stands
    const sh = max(bump(t, 3.15, 5.1), bump(t, 6.05, 7.85), bump(t, 9.3, 11.1), bump(t, 12.6, 13.95) * .9), s = soft(min(1, sh * 1.5));
    const m = mood(tt, [[0, 'stern'], [2.9, ['side', { gx: 1 }]], [3.4, 'stern'], [4.9, ['calm', { hp: 0, op: .6, ba: -.15 }]], [5.8, ['side', { gx: 1, gy: .2 }]], [6.2, 'stern'], [9, ['side', { gx: 1 }]], [9.4, 'stern'], [12.2, ['side', { gx: 1, ba: .3 }]], [12.7, 'stern'], [14, ['worry', { gx: -1, gy: 0 }]], [15.2, 'sad'], [17.4, 'stern'], [18.1, ['squint', { mo: 0, mc: -.6 }]], [K.gust, 'shock'], [K.rel + 1.6, ['sad', { gy: -.5, wd: .4 }]], [24, 'sad'], [25.4, ['sad', { ba: .7, mc: -.5 }]], [26.5, ['worry', { gx: 1, gy: 0, mo: 0 }]], [27.2, ['worry', { gy: .8, gx: -.4 }]], [28.6, ['side', { gx: -1, gy: 1, ba: .3 }]], [K.reach, 'shock'], [31.7, ['worry', { gy: .8, wd: .3 }]], [32.4, ['hope', { gy: .7, gx: .4 }]], [K.grab + .1, ['shock', { gy: .3, mo: .3 }]], [K.snap, 'shock'], [K.land, ['squint', { mo: 0, mc: -.8 }]], [K.land + .5, ['worry', { gx: .3, gy: -.5 }]], [K.hat, ['oh', { gy: -.9, mo: .1 }]], [K.warm, 'smile', .3], [K.shake, 'shock'], [K.shake + .3, 'squint'], [K.laugh, 'joy']]);
    const f = keys(tt, [[13.9, .7], [14.1, -.55], [15.1, -.5], [15.3, .7], [K.rel + .7, .75], [23, .2], [23.4, -.5], [24, .4], [26.45, .35], [26.6, .7], [27.2, .7], [27.7, .35], [30.8, .5], [31, .7], [31.5, .75], [K.land + .4, .8], [K.land + .6, .75], [K.hat + .3, .5]]);
    const dir = t > 31.04 && t < 60 ? -1 : 1, near = t > 31.04;
    const o = { dist: x, stand: st, f, m, blink: min(blink(tt, 1), abs(tt - 26.45) < .09 ? .02 : 1), wet, drip: wet * (t < K.laugh + 9 ? .9 : 0), dir };
    o.v = keys(tt, [[5, 0], [18, 0], [18.3, .5], [K.gust, -.6], [K.rel + 1.4, -.8], [23.3, -.1], [24, .75], [25.1, .8], [26.45, .75], [26.6, -.15], [27.2, -.1], [27.7, .9], [30.9, 1], [31.05, .5], [31.8, .7], [32.4, .6], [K.snap, -.4], [K.land, .8], [K.land + .6, 0], [K.hat, -.4], [K.hat + .5, .1]]);
    let gx = 86 + s * 34, gy = -250 + s * 34, r = -.12 + s * .44 + sin(x / V * TAU * 2) * .02, L = 226 - s * 66, a = ribA(t), body = -.07 * p(t, 18, 18.8) * (t < K.gust ? 1 : 0);
    if (t > 18) { r -= .22 * gk * (t < K.gust ? 1 : 0); }
    if (t > K.gust) { const q = soft(p(t, K.gust + .06, K.gust + .35)); gx = mix(gx, 178, q); gy = mix(gy, -330 + sin(t * 40) * 6, q); r = mix(r, .95, q) + sin(t * 34) * .05; body = .16 * q * (1 - p(t, K.rel, K.rel + .3)); o.fx = [34 * q * (1 - p(t, K.rel + .1, K.rel + .5)), -30 * q * (1 - p(t, K.rel + .1, K.rel + .5))]; o.lean = 10 * q; }
    const hasU = t < K.rel;
    o.hf = hasU ? [gx, gy] : undefined;
    // the empty hand
    if (!hasU && t < 31.04) { const q = keys(tt, [[K.rel, 0], [K.rel + 1.4, .1], [23.2, 1]]); if (q < 1) { o.hf = [mix(178, 70, q), mix(-330, -190, q)]; o.of = 1; o.rf = mix(.6, 1.6, q); } const h = keys(tt, [[23.7, 0], [24.3, 1], [27.6, 1], [28.2, 0]]); if (h > 0) { o.hn = [mix(-30, 66, h), mix(-140, -278 + sin(tt * 2.2) * 3, h)]; o.on = h > .4 && t < 26.35; o.rn = mix(-1, .5 + sin(tt * 2.6) * .08, h); o.palm = 1; if (t > 26.35) o.hn[1] += 16 * p(t, 26.35, 26.5); } }
    let dy = 0, hop = 0;
    if (near) { // turned towards the hand in the pavement
      const kn = keys(t, [[31.95, 0], [32.5, 1], [K.snap, 1], [K.snap + .1, .2], [K.land, .2], [K.land + .06, 1.05], [K.land + .5, 1], [K.land + 1.05, .0]]), g1 = p(t, K.snap, K.snap + .12) * (1 - p(t, K.land, K.land + .1));
      hop = bump(t, 31.04, 31.28) * -46; dy = kn * 104; o.lean = kn * 44; o.fx = [kn * 26, kn * -26]; o.sq = bump(t, K.land - .02, K.land + .3) * .16 + bump(t, 31.26, 31.44) * .08;
      const reachY = 84 + sag(t); o.hf = t < 31.5 ? [96, -260] : t < 32.45 ? [mix(96, 76, p(t, 31.5, 31.7)), -238 + 4 * sin(tt * 3)] : undefined; o.of = t < K.snap; o.rf = .5;
      if (t >= 32.3 && t < K.land + .5) { const q = back(p(tt, 32.55, 32.95)); o.hn = [mix(60, heX(t) - (LC + 172) + 0, q), t > K.land ? mix(-190, -14, p(t, K.land, K.land + .07)) : t > K.snap ? joinY(t) - (mix(sag(K.snap - .001), GL - GU, inn(p(t, K.snap, K.land))) - (GL - GU)) : mix(-150, reachY - 34, q)]; o.rn = 2.4; if (t < 32.55) o.hn = [60, -140 - kn * 20]; o.hf = [88, -150]; }
      if (g1) { o.hf = [mix(88, 150, g1), mix(-150, -420, g1)]; o.of = 1; o.rf = .3; o.fx = [-40 * g1, 46 * g1]; o.fy = [-26 * g1, -50 * g1]; }
      if (t > K.land + .5) { o.hn = undefined; o.hf = undefined; if (t < 36) o.hf = [70, -160], o.hn = [40, -150]; }
      o.dy = dy;
      if (t > K.hat + .28) o.over = (hx, hy) => boat(hx - 6, hy - 88 * HE.hz + 6 + wob(t - K.hat - .28, -14, 3, 6), -.08 + o.f * .05 + wob(t - K.hat - .28, .2, 3, 5), 1.05);
      if (t > K.laugh) { o.dy = abs(sin(t * 13)) * -5; o.hr = sin(t * 6.5) * .05; o.f = .4; }
    }
    at(x, hop, 1, body, () => { if (hasU) umb(YEL, { x: gx, y: gy, r, L, a }, 'back'); person(HE, o); if (o.palm && o.on) patter(o.hn[0] + 6, o.hn[1] - 6, 30); if (hasU) umb(YEL, { x: gx, y: gy, r, L, a }, 'front'); });
    if (sk) spray(x - 40, t);
  }
  const spray = (x, t) => { for (let i = 0; i < 7; i++) { const q = (t * 3 + rnd(i)) % 1; g.strokeStyle = PAP; g.globalAlpha = 1 - q; g.lineWidth = 5; g.lineCap = 'round'; const X = x - 20 - q * 110 - rnd(i + 4) * 30, Y = -6 - sin(q * PI) * (20 + rnd(i + 8) * 46); g.beginPath(); g.moveTo(X, Y); g.lineTo(X - 16, Y - 6 + q * 12); g.stroke(); } g.globalAlpha = 1; };
  // umbrella over the crowd: grip point relative to the camera, height, tilt
  const grip = t => { const x = cam0(t) + keys(t, slot.umb), y = keys(t, [[7, -250], [7.6, -300], [10.4, -300], [10.9, -350], [13.2, -350], [13.9, -388]]) , lean = max(bump(t, 3.75, 5), bump(t, 6.5, 7.7), bump(t, 9.8, 10.9), bump(t, 12.7, 13.8) * .6); return [x, y, .02 + lean * .3 + sin(cam0(t) / V * TAU * 2) * .02 + .12 * p(t, 13.4, 14) - .2 * gustK(t) * (t < 20 ? 1 : 0), lean]; };
  const sheX = t => queue('she', t);
  // Height of the joined hands while the street above comes down.
  const joinY = t => mix(SPLIT - GL - 108 + sag(K.snap - .001), -190, p(t, K.snap, K.land));
  function she(t, part) { // part: 'arm' draws only the arm through the line
    const tt = two(t), x = sheX(t), wet = p(t, 6.9, 14.5), sk = t > K.gust && t < K.rel + .15, st = sk ? 1 : still(sheX, t);
    if (t < K.go) return leave(t, SHE, RED, mood(tt, [[0, 'smile'], [1.2, ['smile', { gy: -1 }]]]));
    const G0 = grip(min(t, 20)), hasU = t < K.rel;
    const m = mood(tt, [[0, 'smile'], [3, ['smile', { gx: 1, gy: .6, bh: 10 }]], [3.9, 'warm'], [5.2, 'smile'], [6, ['smile', { gx: 1, bh: 12 }]], [7, ['worry', { mc: .4 }]], [7.8, 'smile'], [9.4, ['smile', { gx: 1, gy: .6 }]], [10.3, ['oh', { gx: 0 }]], [10.9, 'wet'], [12.4, ['wet', { mc: 1, op: .4 }]], [13.2, 'shock'], [14, 'wet'], [K.look, ['wet', { op: .45, mc: 1.1, bh: 8, ba: .4 }]], [17.4, 'wet'], [18.2, 'squint'], [K.gust, 'shock'], [K.rel + 1.7, ['oh', { gy: -1 }]], [K.turn + .2, ['worry', { gx: -1, mc: .2, mo: 0 }]], [K.shrug, ['smile', { ba: .5, op: .8 }]], [K.boat + .1, ['oh', { gy: -.9 }]], [K.boat + .7, 'smile'], [K.kase, ['shock', { mo: .2 }]], [K.kase + .5, 'smile'], [K.lean + .1, ['warm', {}]], [K.see, ['smile', { gx: .6, gy: -1, bh: 12 }]], [K.reach - .4, ['smile', { gx: 1, gy: -1 }]], [K.reach, ['squint', { mo: 0 }]], [K.reach + .5, ['smile', { wd: .35, gy: -1.2, gx: 1, ba: .45, bh: 10, mc: 1.2, mo: .3 }]], [K.grab, ['joy', { hp: 0, wd: .35, gx: .8, gy: -1.2, ba: .45, bh: 10 }]], [K.snap - .5, ['squint', { mo: .1, mc: -.3 }]], [K.snap, 'shock'], [K.land + .5, ['worry', { gx: 1, mo: 0 }]], [35.8, 'warm'], [K.shake, 'shock'], [K.shake + .3, 'squint'], [K.laugh, 'joy']]);
    const f = keys(tt, [[K.look - .1, .7], [K.look + .12, 0], [17.1, 0], [17.35, .7], [K.turn, .75], [K.turn + .2, -.6], [K.shrug, -.2], [K.boat, -.6], [K.boat + .5, -.1], [K.kase + .4, .1], [28, .15], [30, .2], [K.see + .3, .7], [K.reach + .1, .7], [K.reach + .4, .27], [K.land, .3], [K.land + .3, .8], [K.laugh, .5]]);
    const v = keys(tt, [[3, 0], [3.4, .5], [5, .5], [5.3, 0], [18, 0], [18.3, .4], [K.gust, -.5], [K.rel, -.9], [K.turn, -.9], [K.turn + .2, 0], [K.boat, .3], [K.boat + .4, -.5], [K.kase, -.4], [K.kase + .3, 0], [28.1, .5], [29.2, 0], [K.see, 0], [K.see + .3, -.9], [K.reach + .1, -.9], [K.reach + .4, -.05], [K.land, 0]]);
    const o = { dist: x, stand: st, f, v, m, blink: blink(tt, 2.4), wet, drip: max(0, wet - .3) * 1.2 * (t > 40 ? .5 : 1), noseDrip: 1 };
    let gx = G0[0], gy = G0[1], r = G0[2], L = 470 + gy, a = ribA(t), body = -.06 * p(t, 18, 18.8) * (t < K.gust ? 1 : 0) + (t < 20 ? p(t, 10.4, 14) * .05 : 0);
    if (t > K.gust) { const q = soft(p(t, K.gust + .06, K.gust + .35)); gx = mix(G0[0], x + 180, q); gy = mix(G0[1], -350 + sin(t * 38) * 7, q); r = mix(r, .95, q) + sin(t * 34) * .05; L = mix(L, 190, q); body = .2 * q * (1 - p(t, K.rel, K.rel + .3)); o.fx = [30 * q * (1 - p(t, K.rel + .1, K.rel + .5)), -34 * q * (1 - p(t, K.rel + .1, K.rel + .5))]; o.lean = 12 * q; }
    if (hasU) o.hf = [gx - x, gy]; else {
      const q = keys(tt, [[K.rel + .1, 0], [K.turn + .1, .08], [K.shrug, 1]]); o.hf = [mix(180, 92, q), mix(-350, -150, q)]; o.of = 1; o.rf = mix(.5, 1.3, q); o.hn = q > .5 ? [-92, -150 - bump(t, K.shrug, K.shrug + .6) * 20] : undefined; o.on = q > .5; o.rn = -1.3; o.dy = -bump(t, K.shrug, K.shrug + .6) * 12;
      if (t > K.boat + .5) { const s = p(t, K.boat + .5, K.boat + .8); o.hf = [mix(92, 40, s), -150]; o.hn = [mix(-92, -30, s), -146]; o.of = o.on = 0; o.rf = o.rn = undefined; }
      if (t > K.lean + .3) { o.hf = [96, -118]; o.rf = 2.6; } // on the dog
      const duck = wob(t - K.kase - .02, 26, 2.6, 6) + bump(t, K.reach - .45, K.reach + .02) * 40; o.dy = (o.dy || 0) + duck; o.sq = max(0, duck) * .003;
      if (t > K.reach && t < K.land + .9) { const q = out(p(t, K.reach, K.reach + .26)) * (1 - p(t, K.land, K.land + .4)), pull = sag(t); o.dy -= q * 34; o.lean = 2 * q; o.hr = -.15 * q; o.up = q; o.hfs = 1 + .5 * q; o.cuff = 21 + 19 * q; o.fy = [0, 0]; const Y = SPLIT - GL - 108 + (t > K.snap ? 0 : pull) + (t > 31.6 && t < K.grab ? -abs(sin((t - 31.6) * 7)) * 12 * (1 - p(t, 32.6, 32.9)) : 0), YY = t > K.snap ? joinY(t) : Y; o.hf = [mix(96, LC + 172 - x, q), mix(-118, YY, q)]; o.of = t < K.grab; o.rf = .1 + (t > 31.5 && t < K.grab ? sin((t - 31.5) * 14) * .22 : 0); }
      if (t > 35.75 && t < 36.9) { const z = bump(t, 35.6, 37.05); o.hfs = 1 + .35 * min(1, z * 2); o.cuff = 21 + 13 * min(1, z * 2); o.of = t > K.hat + .28 && t < 36.7; o.rf = o.of ? .5 : undefined; const q = bump(t, 35.75, 36.75), h = p(t, 35.75, K.hat); o.hf = t < K.hat + .28 ? [mix(20, 176, soft(p(t, 35.95, K.hat + .2))), mix(-150, -470, soft(p(t, 35.75, 35.95)))] : [mix(176, 90, p(t, 36.4, 36.85)), mix(-470, -130, soft(p(t, 36.4, 36.85)))]; }
      if (t > 36.9) o.hf = [92, -128];
      if (t > K.laugh) { o.dy = abs(sin(t * 12 + 1)) * -6; o.hr = sin(t * 6 + 1) * .06; }
      if (t > K.boat + .32 && t < 35.95) o.over = (hx, hy) => boat(hx - 8 + (o.hr || 0) * 95, hy - 84 * SHE.hz + 4 + wob(t - K.boat - .32, -16, 3, 6), -.06 + wob(t - K.boat - .32, .25, 3, 5) + (t > K.reach && t < K.land ? -.15 : 0), 1.05);
    }
    if (part === 'arm') { if (t < K.reach || t > K.land) return; o.armOnly = 1; at(x, 0, 1, body, () => { person(SHE, o); if (t > K.grab + .02) at(o.hf[0], o.hf[1], 1.15, .5, () => [[-15, 0], [0, 3], [15, 1]].forEach(([b, k]) => sil({ p: S([[27, b + 2], [6, b - 1], [-13 + k, b + 1]], true), w: 13 }, HE.skin, .85))); }); return; }
    const U = { x: gx - x, y: gy, r, L, a };
    if (part === 'back') { if (hasU) at(x, 0, 1, 0, () => umb(RED, U, 'back')); return; }
    if (part === 'front') { if (hasU) at(x, 0, 1, 0, () => { hand(U.x, U.y, SHE, .2); umb(RED, U, 'front'); }); return; }
    at(x, 0, 1, body, () => { person(SHE, o); if (t >= 35.95 && t <= K.hat + .28) boat(o.hf[0] + 4, o.hf[1] - 6, sin((t - 35.95) * 12) * .12, 1.05); }); if (sk) spray(x - 40, t);
  }
  // Two versions of every guest: up = the street where nobody stops.
  const sheet = P => { sil(P, PAP); inside(P, () => { g.fillStyle = COR; for (let i = -6; i < 7; i++) { g.save(); g.transform(1, 0, .18, 1, i * 30, 0); g.fillRect(0, -160, 9, 320); g.restore(); } }); shade(P, 10, -12); ln(P, .55); };
  const CAPE = (ch, hip) => { const f = sin(now * 5) * 3; sheet(S([[ch[0] + 40, ch[1] - 42], [ch[0] + 4, ch[1] - 66], [0, (ch[1] + hip[1]) / 2 - 58], [hip[0], hip[1] - 60], [hip[0] - 54, hip[1] - 26], [hip[0] - 60 + f, hip[1] + 22], [hip[0] - 20, hip[1] + 10 + f], [0, (ch[1] + hip[1]) / 2 + 24], [ch[0] - 6, ch[1] + 14 - f], [ch[0] + 30, ch[1] + 22]], false, .35)); };
  function theDog(t, up) {
    const tt = two(t), x = up ? GX.dog : queue('dog', t), T = up ? 3.72 : 4.3, o = { dist: x, blink: blink(tt, .7), wet: up ? 1 : 1 - p(t, 5, 8) * .7 + p(t, 21, 24) * .6 };
    if (up) { const q = p(t, T, T + 1); o.stand = 1; o.sit = 1; o.dir = t > 4.9 ? 1 : -1; o.hr = -.18 + (t > T + .1 && t < T + .6 ? .25 : 0) + p(t, 5.4, 6) * .45; o.wag = t < T - .1 ? .9 * p(t, 2.6, 3) : 0; o.m = mood(tt, [[0, ['sad', {}]], [2.6, 'hope'], [T, ['shut', {}]], [T + .75, 'sad']]); o.ear = -bump(t, T - .05, T + .5) * .4; }
    else { const j = join.dog; o.stand = still(z => queue('dog', z), t); o.sit = max(1 - soft(p(t, 4.2, 4.55)), 0); o.dir = t > 4.3 ? 1 : -1; o.wag = p(t, 2.6, 3) * (t < 18 ? 1 : 0) + p(t, 24.6, 25); o.hr = keys(t, [[4.2, -.2], [4.6, -.12], [15.9, -.12], [16.15, -.5], [16.5, -.1], [18, -.1], [18.3, .15], [K.gust, -.35], [K.rel + 1.5, -.35]]); o.m = mood(tt, [[0, 'sad'], [2.6, 'hope'], [3.9, 'joy'], [6, 'smile'], [14.5, 'hope'], [16.2, 'joy'], [17.8, ['squint', { mo: 0 }]], [K.gust, 'shock'], [23.8, 'hope'], [K.lean, 'warm'], [K.see, 'hope'], [K.snap, 'shock'], [K.shake - .7, 'smile'], [K.shake, 'squint'], [K.shake + 1.25, 'joy']]); if (t > 18 && t < 20) o.ear = -.8 * gustK(t); if (t > K.gust && t < 22.5) o.ear = -.9 * gustK(t); }
    if (!up && t > 23.9) { o.dir = -1; o.hr = -.2; if (t > K.lean - .1) { const l = back(p(t, K.lean, K.lean + .35)); o.sit = l * .8; o.hr = -.2 + l * -.12 + sin(tt * 2) * .02; } if (t > K.land + .3) { o.dir = 1; o.hr = -.25; } if (t > K.shake - .35) { o.sit = 1 - p(t, K.shake - .35, K.shake - .05); o.sit = max(0, o.sit) * .8; o.hr = keys(t, [[K.shake - .35, -.25], [K.shake - .05, .3], [K.shake + 1.2, .2], [K.shake + 1.4, -.25]]); if (t > K.shake && t < K.shake + 1.15) o.sh = 1; } if (t > K.paper + .16 && t < K.shake + .12) o.cape = CAPE; }
    shadow(x, 96); at(x, 0, 1, 0, () => dog(o));
    if (up && t > T - .25 && t < T + .5) pour(x - 74, -400, -232, p(t, T - .25, T + .55), t); // the tilted umbrella empties itself on him
    if (!up && t > K.shake && t < K.shake + 1.5) for (let i = 0; i < 46; i++) { const q = ((t - K.shake) * 1.5 + rnd(i)) % 1; if (t - K.shake - q / 1.5 > 1.1 || t - K.shake - q / 1.5 < 0) continue; const a = -PI * rnd(i + 70), R = 60 + out(q) * (260 + rnd(i + 9) * 240), s = (5 + rnd(i + 3) * 8) * (1 - q * .6), X = x + cos(a) * R, Y = -110 + sin(a) * R + q * q * 160, P = ell(X, Y, s, s * 1.5, a + PI / 2); ln(P, .8); g.fillStyle = PAP; g.fill(P); }
  }
  function pour(x, y0, y1, q, t) { const a = mix(y0, y1, min(1, q * 3)), b = mix(y0, y1, max(0, q * 2.4 - 1.4)); if (a - b < 8) return; const P = S([[x - 13, b], [x - 16 + sin(t * 30) * 3, mix(a, b, .5)], [x - 20, a], [x + 20, a], [x + 14 + sin(t * 28) * 3, mix(a, b, .5)], [x + 11, b]]); sil(P, '#C9DCD8', .7); if (q > .3) splash(x, y1, (q * .75 - .22) % .4, 10, .7, Math.floor(q * 5) * 7); }
  function thePlayer(t, up) {
    const tt = two(t), F = z => queue('play', z), x = up ? GX.play : F(t), st = up ? 1 : still(F, t), wt = up ? 1 : 1 - p(t, 7.6, 9) * .8 + p(t, 21, 23) * .8, T = up ? 6.9 : 7.05;
    const strumB = up ? 0 : t > 8.1 && t < 18 ? 1 : t > K.music && t < K.reach + 1.6 ? 1 : 0, beat = (t - 2.3) * 2, sw = strumB * sin(beat * PI * 2), hit = strumB * Math.exp(-((beat % 1 + 1) % 1) * 4);
    const o = { dist: x, stand: st, blink: blink(tt, 1.9), wet: wt, drip: wt > .5 ? .7 : 0, f: .7 };
    o.m = up ? mood(tt, [[0, 'sad'], [5.6, ['hope', { gx: -1, gy: 0 }]], [6.2, ['smile', { gx: -.6 }]], [T + .05, 'shock'], [T + .7, 'sad']]) : mood(tt, [[0, 'sad'], [5.6, ['hope', { gx: -1, gy: 0 }]], [6.5, ['oh', { gy: -1 }]], [7.3, 'smile'], [8.1, 'joy'], [9.2, 'warm'], [12, 'smile'], [13.4, 'joy'], [14.4, 'warm'], [17.9, 'squint'], [K.gust, 'shock'], [K.rel + 1.6, ['oh', { gy: -.8 }]], [K.turn, ['worry', { mo: 0, gx: .8 }]], [25.1, 'smile'], [K.music, 'warm'], [K.see, ['smile', { gx: .9, gy: -1, bh: 12 }]], [K.reach, ['hope', { gy: -1, gx: 1 }]], [K.snap, 'shock'], [K.land + .6, ['side', { gx: 1, gy: 0 }]], [K.warm - .3, 'smile'], [K.shake, 'shock'], [K.shake + .3, 'squint'], [K.laugh, 'joy']]);
    o.f = up ? keys(tt, [[5.6, -.1], [5.8, -.6], [6.7, -.5], [6.95, .6], [8, .65], [8.4, .3]]) : keys(tt, [[5.6, -.1], [5.8, -.6], [6.6, -.5], [7.1, .5], [7.4, .7], [13.2, .7], [13.4, -.3], [14.2, -.2], [14.5, .7], [23.6, .7]]);
    o.v = up ? keys(tt, [[5.4, .7], [5.8, 0], [7.8, 0], [8.4, .8]]) : keys(tt, [[5.4, .7], [5.8, 0], [6.5, -.7], [7.2, .2], [7.6, .8], [8.1, 0], [K.gust, -.4], [K.rel, -.9], [K.turn, -.8], [K.turn + .2, .1], [28, .2], [28.6, .6], [30.2, .5], [K.see + .3, -.8], [K.land, 0]]);
    const tip = up ? 0 : bump(t, 7.35, 8.15), gr = -.42 - tip * 1.0 + sw * .02, gxy = [4, -196 - tip * 26], back_ = t < K.kase - .75 || up;
    const lift = up ? 0 : soft(p(t, K.kase - .75, K.kase - .35)) * (1 - p(t, K.kase + .25, K.kase + .6)), hold = !up && t > K.reach - .5 && t < 40.99 && !strumB ? 1 : 0;
    o.hf = lift ? [mix(110, 60, lift), mix(-240, -470, lift)] : hold ? [84, -474] : [92 - tip * 20, -248 - tip * 60]; o.hn = lift ? [mix(10, -40, lift), mix(-180, -466, lift)] : [12 + sw * 9, -186 + sw * 24 - tip * 30]; o.bn = -1; o.hr = strumB * sin(beat * PI) * .07; o.dy = hit * 5 + (up ? 0 : wob(t - K.kase, 26, 2.6, 6)); if (t > K.kase && !up) o.wet = max(o.wet, .9);
    if (!up && t > K.laugh) { o.dy = abs(sin(t * 12.5 + 2)) * -5; }
    if (back_) o.behind = (l, tp) => kase(l - 52, tp + 96, -1.38 + sin(x / V * TAU) * .03 * (1 - st), .98);
    o.mid = l => guitar(gxy[0] + l * .3, gxy[1], gr, { pluck: hit, s: .98 });
    shadow(x, 84); at(x, 0, 1, up || t < 18 || t > 21 ? 0 : -.05 * gustK(t), () => person(PLAY, o));
    const wtr = up ? (t < 9 ? 1 : 0) : t < 6.9 ? 1 : 0; if (wtr && !(up && t > T && t < T + .3)) { const q = (t * 1.6) % 1; g.fillStyle = PAP; [0, .33, .66].forEach(k => { const z = (q + k) % 1, P = ell(x + 14, -186 + z * z * 180, 5, 8); ln(P, .5); g.fill(P); }); }
    if (!up && tip > .25) { const q = p(t, 7.45, 8.05); pour(x + 22, -216, -6, q, t); }
    if (up && t > T + 1 && t < T + 1.5) splash(x + 10, -196, t - T - 1, 8, .5, 5);
    if (strumB) notes(x + 40, -330, t, hit);
  }
  const notes = (x, y, t) => { for (let i = 0; i < 3; i++) { const q = ((t - 2.3) * .7 + i / 3) % 1, X = x + 60 + sin(q * 7 + i * 2) * 18 + q * 70, Y = y - q * 190, s = min(1, q * 5) * (1 - p(q, .75, 1)); if (s < .05) continue; at(X, Y, s, sin(q * 9) * .2, () => { const P = [ell(0, 0, 12, 9, -.35), { p: seg(9, -2, 9, -44), w: 3 }]; if (i % 2) P.push({ p: S([[9, -44], [22, -34], [24, -20]], true), w: 3 }); else P.push({ p: seg(9, -44, 38, -50), w: 6 }, { p: seg(38, -50, 38, -8), w: 3 }, ell(29, -6, 12, 9, -.35)); sil(P, INK, .55, PAP); }); } };
  function theKid(t, up) {
    const tt = two(t), F = z => queue('kid', z), x = up ? GX.kid : F(t), st = up ? 1 : still(F, t), T = up ? 10.2 : 10.45, o = { dist: x, stand: st, blink: blink(tt, 3.3), f: .7 };
    o.m = up ? mood(tt, [[0, ['sad', { gy: 1 }]], [8.9, ['hope', { gx: -1 }]], [9.5, ['smile', { gx: -1, gy: -1, bh: 12 }]], [T + .08, ['shut', { mc: -.7 }]], [T + .7, 'sad'], [T + 1.1, ['sad', { gx: 1 }]]]) : mood(tt, [[0, ['sad', { gy: 1 }]], [8.9, ['hope', { gx: -1 }]], [9.7, ['joy', { hp: 0, gy: -1 }]], [10.5, 'joy'], [12, 'smile'], [16, 'joy'], [17.9, 'squint'], [K.gust, 'shock'], [K.rel + 1.6, ['oh', { gy: -1 }]], [K.turn, ['worry', { gx: .8, mo: 0 }]], [24.4, ['smile', { gx: .7, gy: -.8 }]], [K.boat + .35, 'joy'], [K.coat, ['oh', { gy: -1 }]], [K.coat + .5, 'warm'], [K.see, ['oh', { gy: -1, gx: .8, mo: .2 }]], [K.reach + .4, 'smile'], [K.snap, 'shock'], [K.land + .6, ['oh', { gy: -.4, gx: 1, mo: .2 }]], [K.hat, 'smile'], [K.shake, 'shock'], [K.shake + .3, 'squint'], [K.laugh, 'joy']]);
    o.f = up ? keys(tt, [[8.9, .2], [9.1, -.6], [T, -.4], [T + .3, .2], [T + .75, .7]]) : keys(tt, [[8.9, .2], [9.1, -.6], [10.2, -.4], [10.5, .7], [K.turn, .7], [24.3, .75], [25.7, .7], [25.9, -.4], [26.7, -.1], [28.6, .5]]);
    o.v = up ? keys(tt, [[8.8, .8], [9.1, -.4], [T, -.5], [T + .1, .2], [T + .7, .9], [T + 1.1, 0]]) : keys(tt, [[8.8, .8], [9.1, -.4], [10.3, -.6], [10.6, 0], [K.gust, -.6], [K.turn, -.8], [K.turn + .2, -.2], [24.6, -.7], [25.6, -.5], [26, 0], [K.see, 0], [K.see + .3, -.9], [K.land + .3, -.3]]);
    const hopB = up ? 0 : t < 18 ? abs(sin((t - 2.3) * PI * 2)) * -7 * p(t, 11.2, 11.6) : 0, jump = up ? 0 : bump(t, 10.35, 10.7) * -54 + bump(t, K.boat - .12, K.boat + .28) * -120;
    const has = up || t < K.boat + .02; const b = up ? [0, 0] : [0, -26 * p(t, 10.5, 10.8) * (t < 18 ? 1 : 0)];
    const thr = !up && t > K.boat - .5 && t < K.boat + .45 ? soft(p(t, K.boat - .45, K.boat - .1)) * (1 - p(t, K.boat + .2, K.boat + .45)) : 0, by = -104 + b[1] - thr * 170;
    o.hf = [58 + thr * 10, by + 8]; o.hn = [20 + thr * 10, by + 14]; o.sq = up ? 0 : bump(t, K.boat - .3, K.boat - .1) * .1 + bump(t, K.boat + .27, K.boat + .5) * .12 + bump(t, 10.68, 10.85) * .1; o.dy = 0;
    if (!has && !thr) { o.hf = [52, -92]; o.hn = [16, -88]; if (t > K.laugh) o.dy = abs(sin(t * 14)) * -8; }
    if (has) o.front = () => boat(42 + thr * 10, by + (up ? p(t, T + .3, T + .9) * 6 : 0), up ? -.05 + p(t, T + .2, T + .8) * .3 : sin(t * 5) * .06, .95);
    shadow(x, 74 + jump * .2); at(x, jump + hopB, 1, 0, () => person(KID, o));
    if (up) { splash(x - 40, -8, t - T - .02, 20, 1.05, 3); splash(x - 60, -8, t - T - .1, 12, .8, 9); }
    if (!up && !has && t < K.boat + .34) { const q = p(t, K.boat, K.boat + .32), X = mix(x + 52, sheX(t) + 2, q), Y = mix(-104 - 170 - 120, SHE.top + SHE.hy - 90, q) - sin(q * PI) * 60; at(X, Y, 1, q * 1.2 * 0 - .06, () => boat(0, 0, 0, 1)); }
  }
  function theOld(t, up) {
    const tt = two(t), F = z => queue('old', z), x = up ? GX.old : F(t), st = up ? 1 : still(F, t), T = up ? 13.4 : 13, o = { dist: x, stand: st, blink: blink(tt, .4, 3.8), f: .7 };
    const wing = up ? 0 : back(p(t, K.coat, K.coat + .3));
    o.m = up ? mood(tt, [[0, ['sad', { gy: 1 }]], [12, ['hope', { gx: -1 }]], [12.8, ['worry', { gx: -.5, mo: 0 }]], [T + .5, 'sad']]) : mood(tt, [[0, ['sad', { gy: 1 }]], [12, ['hope', { gx: -1 }]], [12.7, ['oh', { gy: -.8 }]], [13.4, 'warm'], [15, ['smile', { gx: .5, gy: .5 }]], [16.4, 'warm'], [17.9, 'squint'], [K.gust, 'shock'], [K.rel + 1.6, ['oh', { gy: -1 }]], [K.turn, ['worry', { gx: .8, mo: 0 }]], [K.coat - .4, 'stern'], [K.coat + .2, 'smile'], [K.music, 'warm'], [K.see, ['smile', { gy: -1, bh: 14 }]], [K.reach, 'hope'], [K.snap, 'shock'], [K.land + .6, ['side', { gx: 1, gy: 0 }]], [K.warm - .2, 'warm'], [K.shake, 'shock'], [K.shake + .3, 'squint'], [K.laugh, 'joy']]);
    o.f = up ? keys(tt, [[12, .4], [12.2, -.6], [T, -.4], [T + .5, .7]]) : keys(tt, [[12, .4], [12.2, -.6], [12.9, -.3], [13.2, .7], [23.7, .7]]); o.v = up ? keys(tt, [[12, .7], [12.2, -.1], [T + .6, 0], [T + 1.2, .8]]) : keys(tt, [[12, .7], [12.2, -.1], [12.7, -.6], [13.3, .1], [15, .5], [16.2, .3], [K.gust, -.5], [K.turn, -.7], [K.turn + .2, .1], [K.see, 0], [K.see + .3, -.7], [K.land, .1]]);
    o.hf = [104, -156]; o.hn = [58, -140]; const lf = !up && t > K.coat - .35;
    if (!lf) o.mid = l => loaf(l + 56, -146, .12, { soggy: up ? .3 + p(t, T, T + 1.2) * .5 : 0 });
    if (!up && t > 15.4 && t < 16.2) { o.hf = [mix(104, 130, bump(t, 15.4, 16.2)), -170]; }
    if (lf) { o.hf = [mix(104, 150, wing), mix(-156, -392 + wob(t - K.coat - .2, 14, 3, 5) + sin(tt * 2.4) * 2, wing)]; o.hn = [mix(30, -96, wing), mix(-140, -330 + sin(tt * 2.4 + 1) * 2, wing)]; o.bn = 1; o.over = (hx, hy) => at(hx + 58, hy + 26, 1, 1.5, () => loaf(0, 46, 0, { bare: 1 })); }
    if (wing > .1) o.behind = (l, tp) => { const a = [150 * wing, mix(-156, -404, wing)], b = [-96 * wing, mix(-140, -340, wing)]; const P = S([[l - 20, tp + 20], [b[0], b[1]], [b[0] - 26, b[1] + 60], [b[0] - 10, -130], [-60, -60], [90, -60], [a[0] - 30, -140], [a[0] + 26, a[1] + 120], [a[0] + 16, a[1] + 8], [a[0] - 40, a[1] + 30], [l + 40, tp + 6]], false, .4); sil(P, '#F6B7A2'); shade(P, 14, -10, DC); };
    shadow(x, 100); at(x, 0, 1, 0, () => person(OLD, o));
    if (!up && t > 15.7 && t < 16.2) { const q = p(t, 15.7, 16.12), X = mix(x + 130, queue('dog', t) + 170, q), Y = mix(-180, -200, q) - sin(q * PI) * 90; sil(ell(X, Y, 13, 11), '#F1A07F', .8); }
  }
  // The striped bakery paper: from the loaf to the dog, and off again in the big shake.
  function thePaper(t) { const a = p(t, K.paper - .35, K.paper + .18), b = p(t, K.shake + .1, K.shake + 1); if (a > 0 && a < 1) { const q = soft(a), X = mix(queue('old', t) + 60, queue('dog', t) - 10, q), Y = mix(-190, -170, q) - sin(q * PI) * 300; at(X, Y, 1, sin(q * 9) * .25, () => sheet(S([[-80, 10 + sin(t * 22) * 12], [-30, -14], [30, 8], [86, -10 - sin(t * 22) * 12], [80, 40], [26, 58], [-30, 34], [-76, 56]]))); } if (b > 0 && b < 1) { at(queue('dog', t) - 40 + b * 560, -190 - sin(b * PI * .8) * 420, 1 - b * .2, b * 7, () => sheet(S([[-80, 10 + sin(t * 22) * 12], [-30, -14], [30, 8], [86, -10], [80, 40], [26, 58], [-30, 34], [-76, 56]]))); } }
  // The guitar case after it has left his back.
  function theCase(t) {
    if (t < K.kase - .75) return; const px = queue('play', t), q = soft(p(t, K.kase - .75, K.kase)), sx = sheX(t), tx = (px + sx) / 2 + 14 + keys(t, [[36.7, 0], [37.15, 84, back]]), dip = wob(t - K.kase, 26, 2.6, 6);
    const lift = t > K.kase - .05 && t < K.kase + .3 ? -bump(t, K.kase + .2, K.kase + .4) * 14 : 0, ty = -556 + dip + lift + (t > K.music && t < K.reach ? sin((t - 2.3) * PI * 2) * 2.5 : 0) + (t > K.laugh ? sin(t * 12) * 4 : 0) + bump(t, K.land, K.land + .3) * -16;
    kase(mix(px - 42, tx, q), mix(-234, ty, q) - sin(q * PI) * 60, mix(-1.38, .1 + (t > K.reach && t < K.land ? .03 : 0), q), mix(.98, 1.04, q));
  }
  // ---------- picture ----------
  const layU = mk(), layL = mk();
  const camU = t => { if (t < K.wide) { const s = t < 20 ? 0 : keys(t, [[20.05, 0], [21.5, 150]]); return { x: cam0(t) + s, z: 1, G: GU }; } if (t < 24.9) return { x: END + 540 + (t - K.wide) * 14, z: .62, G: 742 }; if (t < 27.1) return { x: END + 322, z: 1.78 + (t - 24.9) * .03, G: 1118 }; return { x: keys(t, [[27.1, END + 240], [30.4, LC]]), z: 1, G: GU }; };
  const camL = t => { if (t < 20) return { x: cam0(t), z: 1, G: GL }; return { x: END + keys(t, [[20.05, 0], [21.5, 170], [27, 175], [30.3, 260]]), z: 1, G: GL }; };
  // After the drop: hold the whole width, then in to the two of them, out for the dog, in for the laugh.
  const camM = t => { if (t < K.close) { const q = soft(p(t, K.land + .15, K.close)); return { x: LC + 10 * q, z: 1 + .05 * q, G: GL - 30 * q, sky: 0 }; } if (t < K.wide2) { const q = (t - K.close) / 1.7; return { x: LC + 178 - 40 * soft(p(t, 36.6, 37.3)), z: 1.66 + q * .06, G: 1462 + q * 22, sky: 60 }; } if (t < K.laugh + .1) return { x: LC - 22, z: 1.2 + (t - K.wide2) * .012, G: 1430, sky: 30 }; const q = t - K.laugh; return { x: LC + 118 - q * 20, z: 1.72 + q * .04, G: 1580 + q * 12, sky: 90 }; };
  const shake = (t, a, d, m) => { const q = t - a; return q < 0 || q > d ? [0, 0] : [sin(q * 95) * m * (1 - q / d), cos(q * 83) * m * (1 - q / d)]; };
  const toLay = (l, c, f) => { const m = g; g = l; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); world(c, f); g = m; };
  const occOf = (c, x, y, r, len = 268) => { const s = .9; return { x: 540 + (x - c.x) * c.z, y: c.G + y * c.z, r: 226 * c.z * s, h: 150 * c.z }; };
  function occs(t, c, up) { // umbrella edge is 470 or 440 above the ground
    if (t > K.rel) return []; if (t < K.go) { if (t < K.up + .1) return t > K.pop ? [{ x: 540, y: c.G - 300, r: 200, h: 200 }] : []; return [occOf(c, 60, -480)]; }
    if (up) { const x = heX(t); return [t > K.gust + .1 ? { ...occOf(c, x + 420, -600), r: 100 } : occOf(c, x + 55, -474)]; }
    const q = grip(t); return [t > K.gust + .1 ? { ...occOf(c, sheX(t) + 420, -600), r: 100 } : occOf(c, q[0] + q[2] * 160, -475)];
  }
  function crowdL(t) { // back to front
    if (t < K.go) return she(t);
    she(t, 'back'); if (t < K.turn) { she(t); if (t < 20) { if (t < 12.95) { thePlayer(t); theDog(t); theOld(t); theKid(t); } else { theOld(t); thePlayer(t); theDog(t); theKid(t); } } else { theOld(t); thePlayer(t); theKid(t); theDog(t); } } else { theOld(t); if (t > 26.05 && t < 60) theKid(t); thePlayer(t); she(t); theDog(t); if (t <= 26.05) theKid(t); if (t > K.shake - .2) theDog(t); theCase(t); thePaper(t); } she(t, 'front');
    if (t > 7.2 && t < 18 || t > K.rel + .4 && t < K.kase) g.globalAlpha = 1, patter(sheX(t) + 8, SHE.top - 50, 82, t < 18 ? p(t, 7.2, 10.5) : 1);
    if (t > K.rel + .2 && t < 26.8) { patter(queue('play', t) + 14, -400, 112); if (t < K.coat) patter(queue('old', t) + 54, -312, 74); patter(queue('kid', t) + 8, -230, 78); }
  }
  function crowdU(t) { if (t < 5.6) theDog(t, 1); if (t > 4 && t < 9) thePlayer(t, 1); if (t > 7 && t < 12.6) theKid(t, 1); if (t > 10 && t < 16) theOld(t, 1); if (t > K.go) shadow(heX(t), 92); he(t); if (t > K.rel + .3) patter(heX(t) + 8, HE.top - 78 + (t > 32.4 ? 100 : 0), 84); }
  function cord(t, y) { const P = [], n = 36; for (let i = 0; i <= n; i++) P.push([i / n * (W + 40) - 20, y(i / n * W)]); const q = new Path2D(); P.forEach((a, i) => i ? q.lineTo(...a) : q.moveTo(...a)); g.lineCap = 'butt'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 27; g.stroke(q); g.strokeStyle = PAP; g.lineWidth = 15; g.stroke(q); g.strokeStyle = 'rgba(12,52,64,.55)'; g.lineWidth = 15; g.lineWidth = 3.5; g.beginPath(); for (let x = 6; x < W + 20; x += 25) { const a = y(x), b = y(x + 9); g.moveTo(x - 5, a + 6); g.quadraticCurveTo(x + 1, a - 1, x + 9, b - 6); } g.stroke(); }
  function snapped(t) { const q = t - K.snap; if (q > .8) return; const hx = 712, dip = sag(K.snap - .001); [[-20, 1], [W + 20, -1]].forEach(([x0, d]) => { const L = abs(hx - x0), n = 16, pts = [], pull = 1 - .8 * out(p(q, 0, .6)); for (let i = 0; i <= n; i++) { const k = i / n; pts.push([x0 + d * L * k * pull, SPLIT + k * dip * (1 - q * 2.4) + sin(k * 6 - q * 26) * 95 * k * min(1, q * 9) * Math.exp(-q * 2.2) + k * k * q * q * 1500]); } const P = S(pts, true); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 27; g.stroke(P); g.strokeStyle = PAP; g.lineWidth = 15; g.stroke(P); g.lineCap = 'butt'; g.strokeStyle = 'rgba(12,52,64,.55)'; g.setLineDash([3.5, 21.5]); g.stroke(P); g.setLineDash([]); }); }
  // The two umbrellas after they get away: screen paths, slowest where they pass each other on the line.
  const cat = (P, u) => { const n = P.length - 1, i = min(n - 1, Math.floor(u * n)), f = u * n - i, q = j => P[cl(j, 0, n)], [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; return [0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)); };
  function flying(t) {
    if (t < K.rel || t > K.wide + .2) return; const u = keys(t, [[K.rel, 0], [K.cross - .1, .42, x => 1 - (1 - x) ** 2], [K.cross + .3, .58, lin], [K.wide + .15, 1, inn]]), cU = camU(K.rel), cL = camL(K.rel);
    const y0 = [540 + heX(K.rel) + 178 - cU.x, GU - 330], r0 = [540 + sheX(K.rel) + 180 - cL.x, GL - 350];
    const Y = cat([y0, [820, 270], [420, 640], [640, 1130], [1010, 1330], [1500, 1050]], u), R = cat([r0, [980, 1330], [830, 1130], [560, 640], [860, 330], [1500, 260]], u);
    [[RED, R, 1, 2.2], [YEL, Y, -1, 1.1]].forEach(([c, q, d, s]) => at(q[0], q[1], mix(1, 1.12, sin(u * PI)), keys(u, d > 0 ? [[0, .95], [.3, 1.9], [.5, 3.6], [1, 7.4]] : [[0, .95], [.3, -.3], [.5, -1.3], [1, -4.6]]), () => umb(c, { x: 0, y: mix(0, 330, soft(p(u, 0, .3))), L: 190, a: 2.1 + sin(t * 9 + s) * .12 })));
  }
  const windLines = (t, y0, y1, sd) => { const k = gustK(t); if (k < .25) return; g.save(); g.lineCap = 'round'; for (let i = 0; i < 7; i++) { const q = (t * (1.5 + rnd(i + sd) * .6) + rnd(i * 3 + sd)) % 1, x = -500 + q * 1900, y = mix(y0 + 60, y1 - 120, rnd(i * 5 + sd)), l = 260 + rnd(i) * 200, P = new Path2D(); P.moveTo(x, y); P.bezierCurveTo(x + l * .4, y - 26, x + l * .7, y + 22, x + l, y - 4); if (i % 3 === 0) P.bezierCurveTo(x + l + 60, y - 20, x + l + 50, y - 76, x + l + 12, y - 62); g.globalAlpha = (k - .25) * 1.2 * sin(q * PI); g.strokeStyle = PAP; g.lineWidth = 7; g.stroke(P); } g.restore(); };
  const LEAF = (t, y0, y1, sd) => { const k = gustK(t); if (k < .15) return; for (let i = 0; i < 9; i++) { const q = (t * (.9 + rnd(i + sd) * .5) + rnd(i + sd * 2)) % 1, x = -80 + q * 1260, y = mix(y0 + 80, y1 - 60, rnd(i * 7 + sd)) + sin(q * 11 + i) * 40; if (rnd(i + 90) > k * 1.3) continue; at(x, y, 1, t * 9 + i, () => { const P = S([[-16, 0], [-4, -9], [14, 0], [-4, 9]]); sil(P, i % 2 ? COR : '#F6B7A2', .6); }); } };
  const below = (y, dy = 0, y1 = H + 50) => { const P = new Path2D(); P.moveTo(-10, y1); for (let i = 0; i <= 36; i++) P.lineTo(i / 36 * W * 1.02 - 10, y(i / 36 * W) + dy); P.lineTo(W + 10, y1); P.closePath(); return P; };
  function split(t) {
    const y = x => lineY(x, t), cU = camU(t), cL = camL(t), sU = shake(t, K.gust, .3, 9), sL = shake(t, K.gust, .3, 9), sc = shake(t, K.kase, .25, 5), dU = shake(t, K.kase + .02, .35, 8), sl = slant(t), dO = { door: doorK(t) };
    // above
    g.save(); g.clip(below(y, 0, -50)); g.translate(sU[0], sU[1] + (t > K.kase && t < K.kase + .4 ? dU[1] : 0)); if (sag(t)) g.translate(0, 0); backdrop(cU, dO); toLay(layU, cU, () => crowdU(t)); mirror(layU, cU, 1100); g.drawImage(layU.canvas, 0, 0); rain(cU, 0, 1000, occs(t, cU, 1), t < 24.9 && t > K.wide ? 1.5 : 1, sl, 0); windLines(t, 0, SPLIT, 1); LEAF(t, 0, SPLIT, 3); g.restore();
    // below
    g.save(); g.clip(below(y)); g.translate(sL[0], sL[1] + sc[1]); g.save(); g.translate(0, 0); backdrop({ ...cL, sky: 690 }, dO); g.restore(); toLay(layL, cL, () => crowdL(t)); road(cL); mirror(layL, cL); g.drawImage(layL.canvas, 0, 0); rain(cL, 820, H, occs(t, cL), 1.15, sl, 40); windLines(t, SPLIT, GL, 7); LEAF(t, SPLIT, GL, 9); g.restore();
    cord(t, y); if (t > K.reach) { world(cL, () => she(t, 'arm')); if (t < K.reach + .5) world(cL, () => splash(LC + 172, SPLIT - GL - 10, t - K.reach - .1, 9, .55, 4)); }
    flying(t);
    if (t > K.gust - .001 && t < K.gust + .09) { g.fillStyle = 'rgba(247,236,216,.55)'; g.fillRect(0, 0, W, H); }
  }
  function one(t) { // the street above drops into register with the street below
    const d = mix(sag(K.snap - .001) , GL - GU, inn(p(t, K.snap, K.land))), c = camM(t), s = shake(t, K.land, .4, 16), y = x => lineY(x, K.snap - .001), fall = t < K.land;
    const thin = p(t, 38.8, 41);
    g.save(); g.translate(s[0], s[1]); backdrop({ ...c, sky: fall ? 690 : 0 });
    if (fall) { g.save(); g.clip(below(y, d - 90, -50)); backdrop({ ...c, G: GU + d }); g.restore(); }
    toLay(layL, c, () => { const heF = () => { if (fall) { g.save(); g.translate(0, d - (GL - GU)); shadow(heX(t), 60); he(t); g.restore(); } else { shadow(heX(t), 100); he(t); } }; if (!fall && t < K.shake && t > 36.55) heF(); crowdL(t); if (fall || t <= 36.55) heF(); if (t >= K.shake) { heF(); theDog(t); } if (fall) she(t, 'arm'); splash(heX(t), 0, t - K.land, 26, 1.15, 2); splash(heX(t) + 30, 0, t - K.land - .06, 14, .8, 22); if (t > K.rel) patter(heX(t) + 8, HE.top - 78 + (t < K.land + 1 ? 100 : 0), 84, t < K.warm ? 1 : .3); });
    road(c); mirror(layL, c); g.drawImage(layL.canvas, 0, 0);
    const o = [occRoof(t, c)]; rain(c, 0, H, o, 1.7 * (1 - thin * .75), .3, 80); g.restore(); lens(t); if (t < K.snap + .8) snapped(t);
  }
  // Dog water on the glass in front of us.
  function lens(t) { const u = t - K.shake - .1; if (u < 0 || t > K.laugh + .1) return; for (let i = 0; i < 12; i++) { const q = u - rnd(i + 3) * .5; if (q < 0 || q > .75) continue; const x = 70 + rnd(i + 20) * 940, run = q < .16 ? 0 : (q - .16) ** 1.7 * 1500, y = 260 + rnd(i + 40) * 950 + run, s = (15 + rnd(i + 60) * 20) * (q < .08 ? 1.5 : 1), tl = s * 1.5 + run * .3, P = S([[x, y - tl], [x + s * .75, y - s * .3], [x + s * .6, y + s * .8], [x - s * .6, y + s * .8], [x - s * .75, y - s * .3]]); g.save(); g.globalAlpha = .8 * (1 - p(q, .5, .75)); g.fillStyle = 'rgb(214,228,222)'; g.fill(P); g.restore(); } }
  const occRoof = (t, c) => ({ x: 540 + (sheX(t) - 60 - c.x) * c.z, y: c.G - 560 * c.z, r: 190 * c.z, h: 50 * c.z, q: 0 });
  // ---------- last picture ----------
  const deck = x => 853 + 60 * ((x - 540) / 540) ** 2;
  function bridge(t) {
    const u = t - K.bridge, z = mix(1.12, 1, soft(p(u, 0, 5))), zm = () => { g.translate(540, 900); g.scale(z, z); g.translate(-540, -900); };
    g.save(); zm(); g.drawImage(im('wide'), 0, 0, W, H);
    // light on the water, moving
    for (let i = 0; i < 26; i++) { const y = 1230 + i * 27, w = 40 + rnd(i) * 130, x = 540 + (rnd(i + 7) - .5) * (240 + i * 26) + sin(t * 1.3 + i) * 16; g.globalAlpha = .55 + .4 * sin(t * 2.2 + i * 1.7); g.fillStyle = i % 3 ? '#FBE3CC' : COR; const P = new Path2D(); P.moveTo(x - w, y); P.quadraticCurveTo(x, y - 9, x + w, y); P.quadraticCurveTo(x, y + 7, x - w, y); g.fill(P); } g.globalAlpha = 1;
    lump(t, u); g.restore();
    const sail = (col, x, y, s, ph) => { const bob = sin(t * 1.9 + ph) * 7, r = sin(t * 1.9 + ph + .9) * .1; at(x, y + bob, s, 0, () => { g.save(); g.beginPath(); g.rect(-700, 8, 1400, 500); g.clip(); g.globalAlpha = .38; g.scale(1, -.62); g.rotate(-r); umb(col, { x: 0, y: -386, L: 236, r: PI, a: .98, persp: 1.3 }); g.restore(); g.save(); g.beginPath(); g.rect(-900, -900, 1800, 908); g.clip(); g.rotate(r); umb(col, { x: 0, y: -330, L: 236, r: PI, a: .98, persp: 1.3 }); g.restore(); [0, 1].forEach(i => { const q = (t * .5 + i * .5 + ph) % 1; g.globalAlpha = (1 - q) * .9; g.strokeStyle = PAP; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 10, 150 + q * 130, 10 + q * 22, 0, .05, PI - .05); g.stroke(); g.globalAlpha = 1; }); }); };
    const dx = u * 22; sail(RED, 640 + dx, 1330 + u * 6, .82, 2); sail(YEL, 330 + dx * 1.1, 1470 + u * 8, 1, 0);
    if (u < 2.2) rain({ x: 0, z: 1, G: 1500 }, 0, H, [], .5 * (1 - u / 2.2), .3, 9);
    const q = p(t, K.title, K.title + .5); if (q > 0) { g.save(); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '400 118px Capra'; [['Two', 372], ['umbrellas', 492]].forEach(([w, y], i) => { const r = back(p(t, K.title + i * .16, K.title + .45 + i * .16)); if (r <= 0) return; at(540, y, [1, max(.01, r)], 0, () => { g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 22; g.strokeText(w, 0, 0); g.fillStyle = PAP; g.fillText(w, 0, 0); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = ink(COR); g.fillText(w, 4, 4); g.restore(); }); }); g.restore(); }
  }
  function lump(t, u) {
    const s = .5, X = 330 + u * 62, d = X / s * 1 + 40, D = (sp, x) => [x, deck(X + x * s)], beat = d / V; const put = (sp, x, o, f = person) => { const [a, y] = D(sp, x); at(X + a * s, y, s, 0, () => { shadow(0, 84); f(sp, o); }); };
    const up_ = -abs(sin(beat * TAU)) * 6, w = { op: 1 }, B = i => blink(t, i);
    at(X - 210 * s, deck(X - 210 * s) - 0, s, 0, () => { person({ ...OLD, stride: V / 2 }, { dist: d, m: MOOD.warm, hf: [150, -396 + up_], hn: [-96, -330 + up_], bn: 1, over: (hx, hy) => at(hx + 58, hy + 26, 1, 1.5, () => loaf(0, 46, 0, { bare: 1 })), behind: (l, tp) => { const P = S([[l - 20, tp + 20], [-96, -340 + up_], [-122, -280], [-106, -130], [-60, -60], [90, -60], [120, -140], [176, -284], [166, -396 + up_], [110, -374], [l + 40, tp + 6]], false, .4); sil(P, '#F6B7A2'); shade(P, 14, -10, DC); } }); });
    put({ ...PLAY, ph: 0 }, 0, { dist: d, m: MOOD.joy, blink: 1, wet: .9, hf: [92, -248], hn: [12, -186 + sin(beat * TAU * 2) * 22], mid: l => guitar(4 + l * .3, -196, -.42, { pluck: 1, s: .98 }) });
    put({ ...KID, stride: V / 2 }, -112, { dist: d, m: MOOD.joy, blink: B(2), hf: [66, -120], hn: [-40, -118] });
    put(SHE, 160, { dist: d, m: MOOD.warm, blink: 1, wet: .8, hf: [70, -470 + up_] });
    put(HE, 300, { dist: d, m: { ...MOOD.smile, hp: 1 }, wet: .6, hn: [-60, -500 + up_], bn: 1, over: (hx, hy) => boat(hx - 6, hy - 89, -.05, 1.05) });
    at(X + 130 * s, deck(X + 130 * s), s, .02, () => kase(0, -556 + up_, .04, 1.12));
    at(X + 480 * s, deck(X + 480 * s), s, 0, () => { shadow(0, 90); dog({ dist: d, wag: 1, m: MOOD.joy, blink: B(1) }); });
  }
  return t => {
    if (t >= 1000) return rigs(t); now = t; g = main; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    if (t < K.snap) split(t); else if (t < K.bridge) one(t); else bridge(t);
  };
}
const dur = 47, IMG = ['street-a', 'street-b', 'street-c', 'street-d', 'bank', 'wide', 'props'];
const font = new URL('../node_modules/@fontsource/caprasimo/files/caprasimo-latin-400-normal.woff2', import.meta.url).href;
// The theme walks at 120 beats a minute, one step a beat, and grows by one instrument with every guest:
// kalimba and bass alone, guitar with the musician, music box with the child, a tuba with the old man. The gust takes it all away.
const sound = s => {
  const R = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, B = n => 2.3 + n * .5;
  const step = (t, g = .13, f = 120) => { s.glide(t, .1, f, 58, { gain: g }); s.air(t, .06, { gain: g * .5, low: 500, high: 2600, shape: x => (1 - x) ** 2 }); };
  const thud = (t, g = .3, f = 110) => s.glide(t, .3, f, 42, { gain: g }), plip = (t, n, g = .06, pan = 0) => s.pluck(t, n, { gain: g, dur: .5, pan, bright: .2 });
  const wet = (t, g = .2, d = .35) => { s.air(t, d, { gain: g, low: 700, high: 5200, send: .3, shape: x => (1 - x) ** 2.5 }); for (let i = 0; i < 6; i++) s.glide(t + .05 + R(t + i) * d * 1.2, .06, 500 + R(i + t) * 700, 1100 + R(i) * 900, { gain: g * .22, pan: R(i) - .5 }); };
  const whoosh = (t, d, g, lo = 250, hi = 2600, pan = 0) => s.air(t, d, { gain: g, low: lo, high: hi, pan });
  const strum = (t, c, g = .09, d = .014, up) => (up ? [...c].reverse() : c).forEach((n, i) => s.pluck(t + i * d, n, { gain: g, dur: .9, bright: .75, send: .25, pan: .15 })), bass = (t, n, g = .2) => s.pluck(t, n, { gain: g, dur: .7, bright: .25, send: .12 });
  const tuba = (t, n, d = .34, g = .15) => { const f = 440 * 2 ** ((n - 69) / 12), env = x => Math.min(1, x * 9) * (1 - x) ** .7; s.glide(t, d, f * .97, f, { gain: g, shape: env }); s.glide(t, d, f * 1.94, f * 2, { gain: g * .5, shape: env }); s.glide(t, d, f * 2.95, f * 3, { gain: g * .2, shape: env }); };
  const twang = (t, n = 40, g = .3) => { s.pluck(t, n, { gain: g, dur: 1.5, bright: .9, send: .5 }); s.glide(t, .5, 440 * 2 ** ((n - 57) / 12) * 1.03, 440 * 2 ** ((n - 57) / 12), { gain: g * .3, trem: 21, send: .4 }); };
  // chords: C, F, G7, C; and the tune over them, [beat, note]
  const CH = [[48, 55, 60, 64], [53, 57, 60, 65], [55, 59, 62, 65], [48, 55, 60, 64]], RT = [36, 41, 43, 36], TUNE = [[0, 67], [.5, 64], [1, 72], [2, 71], [2.5, 67], [4, 69], [4.5, 65], [5, 74], [6, 72], [6.5, 69], [8, 71], [8.5, 67], [9, 76], [9.5, 74], [10, 71], [11, 69], [12, 72], [13, 67], [14, 72]];
  const TOP = [[0, 84], [1.5, 79], [3, 83], [4, 84], [5.5, 81], [7, 86], [8, 86], [9.5, 83], [10.5, 79], [12, 84], [12.5, 88], [13, 91]];
  const tune = (t0, k = .5, g = .15, up = 0, to = 16) => TUNE.filter(q => q[0] < to).forEach(([b, n]) => s.pluck(t0 + b * k, n + up, { gain: g, dur: 1.2, send: .4 }));
  const comp = (t0, a, b, o) => { for (let i = a; i < b; i++) { const c = CH[Math.floor(i / 4) % 4], r = RT[Math.floor(i / 4) % 4]; if (o.bass && i % 2 === 0) bass(t0 + i * .5, r + (i % 4 === 2 ? 7 : 0), .24); if (o.gtr) strum(t0 + i * .5 + (i % 2 ? 0 : .25), c, o.gtr * (i % 2 ? 1 : .55), .012, i % 2 === 0); if (o.tuba && i % 2 === 0) tuba(t0 + i * .5, r + (i % 4 === 2 ? 7 : 0)); } };
  // rain: a low bed and single drops on cloth and stone
  s.air(0, 20, { gain: .011, low: 350, high: 2300, shape: () => 1 }); s.air(20.9, 18.6, { gain: .013, low: 350, high: 2100, shape: x => Math.min(1, x * 8) * (x > .86 ? (1 - x) / .14 : 1) });
  for (let i = 0; i < 230; i++) { const t = i * .175 + R(i) * .17; if (t > 19.9 && t < 21.4) continue; if (t > 40) break; s.glide(t, .045, 260 + R(i + 5) * 520, 180 + R(i) * 160, { gain: .012 + R(i + 9) * .02, pan: R(i + 2) * 1.6 - .8, send: .3 }); }
  // doors, pop, up, out
  s.glide(.04, .32, 190, 330, { gain: .09, trem: 38, shape: x => Math.sin(Math.PI * x) }); thud(.36, .16, 150); s.air(.4, .2, { gain: .07, low: 900, high: 4000, shape: x => x });
  s.air(.66, .24, { gain: .42, low: 160, high: 2600, shape: x => (1 - x) ** 3 }); s.glide(.66, .22, 210, 62, { gain: .4 }); [60, 64, 67].forEach((n, i) => s.pluck(.68 + i * .02, n, { gain: .15, dur: 1.2 })); s.pluck(.7, 84, { gain: .1, dur: 1 });
  whoosh(1.08, .32, .16, 300, 2200); step(1.5, .12); step(1.74, .12); s.pluck(1.8, 55, { gain: .1, dur: .5 }); s.pluck(2.05, 59, { gain: .1, dur: .5 });
  // the walk
  for (let i = 0; i < 32; i++) { step(B(i), i % 2 ? .11 : .14, i % 2 ? 128 : 112); if (i > 4) [.08, .2, .33, .45].forEach((d, j) => s.air(B(i) + d, .02, { gain: .035, low: 2000, high: 6000, pan: .4 })); }
  comp(2.3, 0, 32, { bass: 1 }); comp(2.3, 12, 32, { gtr: .075 }); comp(2.3, 24, 32, { tuba: 1 });
  tune(2.3, .5, .13); tune(10.3, .5, .15); TOP.forEach(([b, n]) => { if (b >= 1.5) s.pluck(10.3 + b * .5, n, { gain: .07, dur: .8, pan: -.3, send: .5 }); }); [3, 7].forEach(b => strum(10.3 + b * .5, [72, 76, 79], .03, .02));
  // passed by, or taken in
  s.air(3.5, .55, { gain: .17, low: 500, high: 3600, shape: x => Math.sin(Math.PI * x) ** .6 }); [0, .09, .2].forEach((d, i) => s.glide(3.72 + d, .08, 700 - i * 90, 1200, { gain: .06 })); s.glide(4.02, .24, 520, 340, { gain: .1, trem: 14, shape: x => Math.sin(Math.PI * x) });
  s.glide(4.4, .12, 330, 520, { gain: .16 }); s.glide(4.62, .12, 380, 600, { gain: .16 }); plip(4.35, 79, .1); plip(4.5, 84, .1);
  s.glide(6.95, .3, 300, 190, { gain: .08, trem: 9 }); [0, .11, .2, .33, .42].forEach((d, i) => s.glide(7.5 + d, .13, 170 + i * 26, 330 + i * 30, { gain: .15, pan: .2 })); wet(7.72, .2, .4); strum(7.95, [45, 50, 54], .05, .03);
  wet(10.22, .36, .4); thud(10.21, .22, 95); s.glide(10.5, .26, 420, 760, { gain: .1, shape: x => Math.sin(Math.PI * x) }); step(10.72, .16, 170);
  s.glide(13.35, .3, 240, 170, { gain: .08, trem: 11 }); [0, .12, .26].forEach((d, i) => step(13.55 + d, .1, 150 - i * 12)); s.glide(13.62, .3, 180, 250, { gain: .1, trem: 16, shape: x => Math.sin(Math.PI * x) });
  [6.98, 10.5, 13.1, 14.2, 15.1, 16.4, 17.2].forEach(t => wet(t, .06, .16)); plip(16.2, 96, .09); plip(16.32, 91, .06); s.air(15.7, .05, { gain: .1, low: 1200, high: 5000 }); [0, .1, .19].forEach(d => s.air(16.14 + d, .035, { gain: .09, low: 700, high: 3000, pan: .5 }));
  // wind
  s.air(17.7, 2.4, { gain: .3, low: 130, high: 950, shape: x => x ** 1.6 }); s.air(18.2, 1.8, { gain: .1, low: 700, high: 2600, shape: x => x ** 2 * (.7 + .3 * Math.sin(x * 40)) }); s.glide(18.1, 1.88, 130, 420, { gain: .1, trem: 6, shape: x => x });
  s.air(20, .4, { gain: .3, low: 150, high: 3000, shape: x => (1 - x) ** 3 }); s.glide(20, .34, 190, 46, { gain: .34 }); strum(20, [41, 48, 54, 59], .1, .004); s.air(20.08, 1, { gain: .3, low: 180, high: 1500, shape: x => Math.sin(Math.PI * x) }); s.air(20.1, .85, { gain: .09, low: 1600, high: 5000, shape: x => .4 + .6 * Math.sin(x * 60) ** 2 });
  s.glide(21, .16, 700, 300, { gain: .14 }); whoosh(21, .65, .2, 300, 2400, .3); s.pad(21.05, 1.9, [60, 67, 74], { gain: .035, attack: .5, release: .9 }); [[21.45, 79], [21.75, 84], [21.78, 72], [22.1, 91]].forEach(([t, n]) => s.pluck(t, n, { gain: .12, dur: 2, send: .7 })); twang(21.82, 45, .1); whoosh(22.05, .7, .16, 400, 3000, -.3);
  // two silences
  s.pad(23, 4, [50, 57], { gain: .03, attack: 1.4, release: 1.4 }); [[24.35, 67], [24.95, 64], [25.55, 60]].forEach(([t, n]) => s.pluck(t, n, { gain: .1, dur: 2.4, send: .7 })); [23.75, 23.86].forEach(t => s.air(t, .08, { gain: .06, low: 500, high: 2400 })); s.glide(24.24, .16, 210, 260, { gain: .07 });
  // a roof made of everybody: one note higher with every piece
  s.glide(24.9, .22, 260, 620, { gain: .1, shape: x => Math.sin(Math.PI * x) }); plip(25.34, 72, .2); step(25.3, .14, 180); whoosh(25.25, .6, .13); thud(25.95, .36, 150); s.pluck(25.95, 76, { gain: .16 }); twang(26.24, 38, .26); s.air(26.5, .3, { gain: .2, low: 250, high: 2200 }); s.pluck(26.85, 79, { gain: .17 }); s.air(27.1, .5, { gain: .12, low: 1500, high: 6500, shape: x => .4 + .6 * Math.sin(x * 50) ** 2 }); s.pluck(27.62, 81, { gain: .17 }); s.glide(28.05, .2, 260, 200, { gain: .1, trem: 20, shape: x => Math.sin(Math.PI * x) }); s.pluck(28.15, 84, { gain: .17 });
  [[28.6, 0], [29.1, 0], [29.6, 1], [30.1, 2]].forEach(([t, c]) => { strum(t, CH[c], .11, .022); strum(t + .28, CH[c].slice(1), .05, .012, true); twang(t + .02, [36, 36, 41, 43][[28.6, 29.1, 29.6, 30.1].indexOf(t)], .09); }); [[28.6, 67], [28.85, 64], [29.1, 72], [29.6, 69], [29.85, 65], [30.1, 74], [30.6, 71]].forEach(([t, n]) => s.pluck(t, n, { gain: .15, dur: 1.4 }));
  // the hand
  whoosh(30.95, .3, .16); twang(31.25, 43, .3); s.glide(31.3, .16, 300, 520, { gain: .16 }); step(31.52, .15, 150); [31.75, 32.1].forEach((t, i) => s.pluck(t, 79 + i * 5, { gain: .06, dur: .6 })); s.pad(32.2, 2.1, [48, 55, 64], { gain: .04, attack: .9, release: .2 }); s.pluck(33.12, 72, { gain: .2, dur: 2, send: .6 }); s.pluck(33.14, 60, { gain: .16, dur: 2 });
  s.glide(33.3, 1.04, 90, 240, { gain: .15, trem: 27, shape: x => x ** .7 }); s.air(33.4, .94, { gain: .09, low: 500, high: 2200, shape: x => x * (.5 + .5 * Math.sin(x * 90)) }); [33.7, 33.95, 34.12, 34.24].forEach((t, i) => s.air(t, .03, { gain: .16 + i * .04, low: 1200, high: 6000 }));
    // Headroom: the engine normalises over one second past the end, which is never written. AAC overshoots, so leave it room.
    s.glide(47.4, .3, 220, 220, { gain: 1.37, send: 0, shape: () => 1 });
  s.air(34.35, .13, { gain: .24, low: 700, high: 8000, shape: x => (1 - x) ** 3 }); twang(34.35, 33, .26); s.glide(34.4, .36, 900, 230, { gain: .1 }); thud(34.77, .4, 125); wet(34.79, .34, .55); [35.0, 35.14].forEach(t => step(t, .1));
  // a beat of nothing, then the boat
  s.glide(35.85, .2, 300, 420, { gain: .06 }); s.pluck(36.32, 84, { gain: .2, dur: 2, send: .6 }); s.pluck(36.34, 76, { gain: .12, dur: 2 }); [[36.75, 67], [37, 72], [37.25, 76]].forEach(([t, n]) => s.pluck(t, n, { gain: .13, dur: 1.6 })); thud(37.1, .2, 150); plip(37.7, 60, .1); plip(37.82, 60, .08);
  s.air(37.97, 1.15, { gain: .2, low: 450, high: 3200, shape: x => (.35 + .65 * Math.abs(Math.sin(x * 21.7))) * Math.min(1, (1 - x) * 5) }); for (let i = 0; i < 13; i++) s.glide(37.97 + i * .085, .07, 180, 120, { gain: .14, pan: i % 2 ? .4 : -.4 }); [38.1, 38.4, 38.75].forEach(t => wet(t, .14, .3));
  // laugh, and everything comes back
  for (let v = 0; v < 4; v++) for (let i = 0; i < 6; i++) s.glide(39.38 + v * .07 + i * (.17 + v * .02), .1, [330, 250, 520, 190][v] * (1.1 - i * .03), [270, 200, 430, 150][v] * (1 - i * .03), { gain: .05, pan: v * .3 - .45, shape: x => Math.sin(Math.PI * x) }); [[39.5, 67], [39.75, 69], [40, 71], [40.25, 72], [40.5, 74], [40.75, 77]].forEach(([t, n]) => s.pluck(t, n, { gain: .13, dur: .8 })); strum(40.5, CH[2], .1);
  comp(41, 0, 8, { bass: 1, gtr: .08, tuba: 1 }); [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => step(41 + i * .5, .07)); [[0, 67], [.5, 64], [1, 72], [2, 71], [2.5, 67], [4, 69], [4.5, 65], [5, 74], [6, 71], [6.5, 74], [8, 72], [8.5, 67], [9, 76], [10, 72]].forEach(([b, n]) => { s.pluck(41 + b * .5, n, { gain: .17, dur: 1.8, send: .4 }); if (b > 3) s.pluck(41 + b * .5, n + 12, { gain: .06, dur: 1.2, pan: -.3 }); });
  strum(45, CH[0], .12, .03); tuba(45, 36, .9, .16); bass(45, 36, .24); s.pluck(46, 84, { gain: .1, dur: 1.4, send: .6 }); plip(46.2, 88, .06); [42.2, 43.6, 45.4].forEach(t => s.glide(t, .16, 210, 300, { gain: .06, shape: x => Math.sin(Math.PI * x) })); s.air(41, 5.8, { gain: .02, low: 150, high: 700, shape: x => .5 + .5 * Math.sin(x * 17) });
};
export default {
  dur, poster: 16.4, sound,
  css: `@font-face{font-family:Capra;src:url(${font})}#c{position:absolute;inset:0}.src{position:absolute;left:-9999px;top:0}`,
  html: img => `<div class="src">${IMG.map(n => `<img id="u-${n}" src="${img('umbrellas-' + n)}">`).join('')}<b style="font:400 20px Capra">Two</b></div><canvas id="c" width="1080" height="1920"></canvas>`,
  js: 'const seek=(' + film + ')()',
};
