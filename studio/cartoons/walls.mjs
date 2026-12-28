// "Over the wall", film 5, second set: Small kindnesses. Paint surfaces, sky, land and the sea are generated gouache plates;
// the two people (one rig, mother and child at any age), walls, light, props, gulls and all movement are drawn in code.
function film() {
  const W = 1080, H = 1920, TAU = Math.PI * 2, { sin, cos, hypot, atan2, abs, max, min, floor, PI } = Math;
  const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d'); };
  const main = $('#c').getContext('2d'), layer = mk(); let g = layer, now = 0, LW = 6.5, TXS = .55, CAM = { s: 1, x: 0, y: 0 };
  const IM = n => document.getElementById('walls-' + n);
  const two = t => floor(t * 12 + 1e-6) / 12, lin = x => x, inn = x => x * x * x, sm = x => x * x * (3 - 2 * x), back = x => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
  const keys = (t, k) => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) return mix(k[i - 1][1], k[i][1], (k[i][2] || io)(p(t, k[i - 1][0], k[i][0]))); return k[k.length - 1][1]; };
  const keyv = (t, k) => k[0][1].map((_, i) => keys(t, k.map(q => [q[0], q[1][i], q[2]])));
  const wob = (t, a, f, d) => t < 0 ? 0 : a * sin(t * f * TAU) * Math.exp(-t * d), blink = (t, ...at) => max(0, ...at.map(a => 1 - abs(t - a) / .1)) > .3 ? 1 : 0;
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), lerpc = (a, b, k) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(mix(v, B[i], cl(k))).toString(16).padStart(2, '0')).join(''); }, ramp = (k, ...c) => { const i = min(c.length - 2, floor(cl(k) * (c.length - 1))); return lerpc(c[i], c[i + 1], cl(k) * (c.length - 1) - i); };
  const at = (x, y, s, r, f) => { g.save(); g.translate(x, y); if (r) g.rotate(r); Array.isArray(s) ? g.scale(s[0], s[1]) : g.scale(s, s); f(); g.restore(); };
  const zoom = () => { const m = g.getTransform(); return Math.sqrt(abs(m.a * m.d - m.b * m.c)) || 1; };
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]], mid = (a, b, k = .5) => [mix(a[0], b[0], k), mix(a[1], b[1], k)], pol = (a, l) => [sin(a) * l, -cos(a) * l]; // pol: angle from straight up, + forward

  // ---------- gouache ----------
  const INK = '#5E3529', SHADE = '#4A4E9E', LIT = '#FFE9B0';
  const texCache = {}, tex = (n, col) => { const k = n + col; if (!texCache[k]) { const i = IM(n), c = mk(i.naturalWidth, i.naturalHeight); c.drawImage(i, 0, 0); if (col) { c.globalCompositeOperation = 'source-in'; c.fillStyle = col; c.fillRect(0, 0, c.canvas.width, c.canvas.height); } texCache[k] = g.createPattern(c.canvas, 'repeat'); } return texCache[k]; };
  const dry = (P, col, a = 1, s = 1, rot = 0, n = 'brush') => { const T = tex(n, col); T.setTransform(new DOMMatrix().rotate(rot).scale(TXS * s / zoom())); g.save(); g.globalAlpha *= a; g.fillStyle = T; g.fill(P); g.restore(); };
  // Every line is redrawn eight times a second with a hair of difference, as a hand would.
  const cr = (pts, open, k = .5) => { const sd = floor(now * 8 + 1e-6) % 3, am = k ? 2 / zoom() : 0; pts = pts.map((q, i) => [q[0] + (rnd(i * 3 + sd * 17 + pts.length) - .5) * am, q[1] + (rnd(i * 5 + sd * 29 + pts.length + 2) - .5) * am]); const P = new Path2D(), n = pts.length, q = i => open ? pts[cl(i, 0, n - 1)] : pts[(i + n) % n]; P.moveTo(...pts[0]); for (let i = 0; i < (open ? n - 1 : n); i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; P.bezierCurveTo(b[0] + (c[0] - a[0]) * k / 3, b[1] + (c[1] - a[1]) * k / 3, c[0] - (d[0] - b[0]) * k / 3, c[1] - (d[1] - b[1]) * k / 3, c[0], c[1]); } if (!open) P.closePath(); return P; };
  const S = (pts, open) => cr(pts, open), poly = pts => cr(pts, false, 0), ell = (x, y, a, b, r = 0) => { const P = new Path2D(); P.ellipse(x, y, max(.1, a), max(.1, b), r, 0, TAU); return P; }, box = (x, y, w, h) => { const P = new Path2D(); P.rect(x, y, w, h); return P; };
  const lw = k => LW * (k || 1) / zoom();
  const line = (P, col = INK, w = 1, px) => { g.lineJoin = g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = px ? w : lw(w); g.stroke(P); };
  const inside = (P, f) => { g.save(); g.clip(P); f(); g.restore(); };
  // One silhouette from several shapes ({p, w} = a limb as a fat stroke), then paint with a dry second coat.
  const sil = (items, fill, k = 1, o = {}) => { const l = lw(k); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = o.ink || INK; items.forEach(i => { g.lineWidth = (i.w || 0) + 2 * l; g.stroke(i.p || i); }); g.fillStyle = g.strokeStyle = fill; items.forEach(i => { if (i.w) { g.lineWidth = i.w; g.stroke(i.p); } else g.fill(i.p || i); }); if (o.dry !== 0) items.forEach(i => { if (!i.w) dry(i, '#FFF3DC', o.dry ?? .2, 1, o.rot ?? 80); }); };
  // Painted shadow side: the part of P not covered by P moved by (dx, dy), with a second, broken dry edge.
  const side = (P, dx, dy, col, a = .5) => inside(P, () => { const out = k => { const Q = new Path2D(); Q.rect(-3000, -3000, 6000, 6000); Q.addPath(P, new DOMMatrix().translate(dx * k, dy * k)); return Q; }; g.save(); g.globalAlpha *= a; g.fillStyle = col; g.fill(out(1), 'evenodd'); const T = tex('brush', col); T.setTransform(new DOMMatrix().rotate(80).scale(TXS * .7 / zoom())); g.fillStyle = T; g.fill(out(1.9), 'evenodd'); g.restore(); });

  // ---------- the two of them, at any age 0..1 ----------
  const MUM = a => ({ kind: 'mum', a, leg: keys(a, [[0, 395, lin], [.5, 320, lin], [1, 205, lin]]), torso: keys(a, [[0, 235], [.5, 215, lin], [1, 172, lin]]), r: mix(76, 71, a), neck: mix(24, 2, a), hunch: a * a * 34, stoop: a * a * .3, hw: mix(98, 86, a), wc: mix(58, 56, a), coatLen: keys(a, [[0, 205], [.5, 180, lin], [1, 118, lin]]), arm: mix(245, 195, a), aw: mix(42, 38, a), lgw: mix(30, 27, a), bs: mix(1, .88, a), coat: ramp(a, '#D5452B', '#C8664F', '#CDA093'), coatSh: ramp(a, '#8E2A38', '#8E4650', '#94707E'), skin: '#C98B60', skinSh: '#9A5A4A', nose: '#BC7450', hair: ramp(a, '#3B2421', '#6E5A55', '#F1E9DC'), hairHi: ramp(a, '#6B4438', '#CFC4B8', '#CDBFB4'), legc: '#6A4550', boot: '#4B2E33', hand: mix(.92, .88, a) });
  const KID = a => ({ kind: 'kid', a, leg: keys(a, [[0, 92], [.5, 215, lin], [1, 480, lin]]), torso: keys(a, [[0, 88], [.5, 148, lin], [1, 280, lin]]), r: keys(a, [[0, 64], [.5, 69, lin], [1, 74, lin]]), neck: keys(a, [[0, 0], [.5, 12, lin], [1, 40, lin]]), hunch: 0, stoop: 0, hw: keys(a, [[0, 50], [.5, 58, lin], [1, 94, lin]]), wc: keys(a, [[0, 38], [.5, 44, lin], [1, 60, lin]]), coatLen: keys(a, [[0, 24], [.5, 52, lin], [1, 235, lin]]), arm: keys(a, [[0, 98], [.5, 175, lin], [1, 300, lin]]), aw: keys(a, [[0, 27], [.5, 32, lin], [1, 42, lin]]), lgw: keys(a, [[0, 24], [.5, 26, lin], [1, 32, lin]]), bs: keys(a, [[0, .62], [.5, .84, lin], [1, 1.06, lin]]), coat: ramp(a, '#3D8A68', '#357A60', '#2C6455'), coatSh: ramp(a, '#235A5C', '#1F4F58', '#1B3F50'), skin: '#D69C6E', skinSh: '#A5654F', nose: '#C9805A', hair: '#4A2A20', hairHi: '#7E4C36', legc: ramp(a, '#E9DCC4', '#C9B9A6', '#54424C'), boot: '#E3A836', hand: keys(a, [[0, .62], [.5, .82, lin], [1, .96, lin]]) });

  // Hand. Wrist at the origin, pointing along +x; s = -1 mirrors the thumb. Units: palm about 34 long.
  const FING = { open: [[-.62, 27], [-.2, 33], [.16, 33], [.52, 26]], soft: [[-.3, 24], [-.08, 30], [.14, 30], [.36, 24]], flat: [[-.14, 26], [-.04, 31], [.06, 31], [.16, 26]], point: [[-.08, 38], [.35, 12], [.5, 10], [.65, 8]], fist: [[-.3, 9], [-.05, 10], [.2, 10], [.45, 8]], cup: [[.25, 22], [.35, 25], [.45, 25], [.55, 20]] };
  function hand(f, x, y, r, pose = 'soft', s = 1, k = 1) {
    const F = FING[pose] || FING.soft, fw = 12.5; at(x, y, [f.hand * k, f.hand * k * s], r, () => {
      const strokes = F.map(([a, l], i) => { const b = [24, -13 + i * 8.7]; return { p: S([b, [b[0] + cos(a) * l * .55, b[1] + sin(a) * l * .55], [b[0] + cos(a * 1.1) * l, b[1] + sin(a * 1.1) * l + (pose === 'soft' ? 2 : 0)]], true), w: fw - (i === 3 ? 1.5 : 0) }; });
      const th = pose === 'fist' ? [[8, -12], [22, -20], [34, -14]] : pose === 'flat' ? [[6, -10], [18, -20], [32, -22]] : [[4, -10], [12, -24], [22, -34]];
      const palm = ell(14, 0, 21, 18); if (pose === 'fist' || pose === 'point') strokes.push(ell(28, 3, 14, 15));
      sil([{ p: S(th, true), w: fw }, ...strokes, palm], f.skin, .85, { dry: 0 }); if (pose !== 'open') F.slice(1).forEach((q, i) => { const b = [26, -8.6 + i * 8.7]; line(S([b, [b[0] + cos(q[0]) * q[1] * .62, b[1] + sin((q[0] + F[i][0]) / 2) * q[1] * .62]], true), f.skinSh, .5); });
    });
  }

  // Head, r = 100 units, chin about y = 100. tx -1.4..1.4 turns it, ty nods it (+ is down). All features sit on one ball.
  function head(f, o = {}) {
    const { ty = 0, back: bk } = o, tx = o.tx ?? .62, A = tx * .95, mum = f.kind === 'mum', old = mum ? f.a : 0, X = (th, r = 86) => sin(th + A) * r, C = th => cos(th + A), dir = tx < 0 ? -1 : 1, sd = min(1, abs(tx) / .6), Y = y => y + ty * 26, fy = mum ? 1 : .96;
    const face = S([[-90, -14], [-76, -72], [0, -102], [76, -72], [90, -14], [mum ? 80 : 88, 46], [mum ? 46 : 54, 90 * fy], [0, 101 * fy], [mum ? -46 : -54, 90 * fy], [mum ? -80 : -88, 46]]);
    const cow = o.cow || 0, back1 = q => q[1] > -30 && q[0] * dir > 0 ? [q[0] * mix(1, .72, sd), mix(q[1], -34, sd)] : q;
    // hair behind
    if (mum && !bk) { const bx = -X(PI / 2 - .001, 1) * 0 - sin(A) * 78, by = -104 + abs(sin(A)) * 26 + ty * -16, B = S([[bx - 36, by + 2], [bx - 26, by - 26], [bx + 2, by - 38], [bx + 30, by - 24], [bx + 36, by + 4], [bx + 22, by + 28], [bx - 20, by + 28]]); sil([B], f.hair, 1, { dry: .1 }); side(B, 9, 7, f.hairHi, .5); line(S([[bx - 18, by - 8], [bx, by - 20], [bx + 18, by - 6], [bx + 6, by + 8]], true), f.hairHi, .6); }
    const cap = mum ? S([[-98, 10], [-94, -56], [-52, -104], [0, -115], [54, -104], [95, -56], [98, 10], [80, 40], [-80, 40]].map(back1)) : S([[-104, 34], [-110, -24], [-92, -78], [-48, -112], [4, -121], [56, -110], [96, -74], [110, -22], [102, 34], [70, 48], [-70, 48]].map(back1));
    if (!mum) { const cx = -sin(A) * 26; [[-14, -46, -.25], [8, -58, .1], [26, -38, .5]].forEach(([dx, l, a], i) => { const a2 = a + cow * (1 + i * .2), P = S([[cx + dx - 11, -104], [cx + dx + sin(a2) * 24 - 8, -104 + l * .55], [cx + dx + sin(a2) * 24 + sin(a2 + .7 * dir * -1) * 26, -104 + l], [cx + dx + sin(a2) * 24 + 8, -104 + l * .45], [cx + dx + 13, -104]]); sil([P], f.hair, 1, { dry: 0 }); }); }
    if (!bk) sil([cap], f.hair, 1, { dry: .1 });
    if (bk) { // back of the head
      sil([-1, 1].map(s => ell(s * 96, 12, 13, 21)), f.skin, 1); const N = S(mum ? [[-97, -4], [-94, -56], [-54, -103], [0, -114], [54, -103], [94, -56], [97, -4], [66, 66], [0, 84], [-66, 66]] : [[-106, -10], [-94, -76], [-48, -112], [4, -121], [56, -110], [96, -74], [107, -10], [88, 52], [60, 88], [38, 70], [16, 94], [-10, 74], [-34, 92], [-58, 72], [-86, 60]]); sil([N], f.hair, 1, { dry: .12 }); side(N, -16, -10, f.hairHi, .45);
      if (mum) [[-50, 60, -20, -80], [0, 78, 0, -90], [50, 60, 20, -80]].forEach(q => line(S([[q[0], q[1]], [q[0] * 1.2, -10], [q[2], q[3]]], true), f.hairHi, .6)); if (mum) { const B = S([[-38, -86], [-28, -118], [0, -132], [30, -118], [38, -86], [22, -62], [-22, -62]]); sil([B], f.hair, 1, { dry: .1 }); line(S([[-18, -94], [0, -110], [18, -92], [4, -80]], true), f.hairHi, .6); } return;
    }
    sil([face], f.skin, 1, { dry: .08 }); side(face, 15 * -(o.lightX ?? -1), -10, f.skinSh, o.sh ?? .34);
    inside(face, () => { // cheeks and freckles
      [-.72, .72].forEach(th => { const c = C(th); if (c < .1) return; const P = ell(X(th, 82), Y(34), 21 * max(.4, c), 14); g.globalAlpha = .75; dry(P, '#E0573F', .8, .5, 0); g.fillStyle = '#E0573F'; g.globalAlpha = .16 + (o.blush || 0) * .3; g.fill(P); g.globalAlpha = 1; if (!mum) [[-9, -7], [1, -11], [10, -5], [-3, -1]].forEach(q => { g.fillStyle = '#9A5236'; g.fill(ell(X(th, 82) + q[0] * c, Y(28) + q[1], 2.6, 2.4)); }); });
    });
    // features
    const brows = [], lid = o.lid ?? 0, big = o.big ?? 1, ex = (o.ex || 0) * 8, ey = (o.ey || 0) * 7;
    [-1, 1].forEach(s => { const th = s * .43, c = C(th); if (c < .12) return; const x = X(th, 84), y = Y(-6), k = max(.6, c), l = (s < 0 ? o.lidN : o.lidF) ?? lid, sm2 = o.joy || 0;
      if (sm2 > .5) line(S([[x - 15 * k, y + 6], [x - 6 * k, y - 7], [x + 6 * k, y - 7], [x + 15 * k, y + 6]], true), INK, 1.15);
      else if (l > .85) line(S([[x - 15 * k, y - 1], [x - 5 * k, y + 6], [x + 5 * k, y + 6], [x + 15 * k, y - 1]], true), INK, 1.1);
      else { const E = ell(x + ex * k, y + ey, 11.5 * k * big, 14.5 * big), B = box(x - 40, y - 15 * big + 29 * big * l + ey, 80, 60); g.save(); g.clip(B); g.fillStyle = '#3A1E1C'; g.fill(E); g.fillStyle = '#FFF8E8'; g.fill(ell(x + ex * k + 3.5 * k, y + ey - 5 * big, 3.8 * big, 4.6 * big)); if (o.glint) g.fill(ell(x + ex * k - 4 * k, y + ey + 5 * big, 2.4 * big, 2.4 * big)); g.restore();
        if (l > .1 || mum) line(S([[x - 15 * k, y - 13 * big + 29 * big * l + ey + 3], [x - 8 * k, y - 16.6 * big + 29 * big * l + ey], [x, y - 18 * big + 29 * big * l + ey], [x + 8 * k, y - 16.6 * big + 29 * big * l + ey], [x + 15 * k, y - 13 * big + 29 * big * l + ey + 3]], true), INK, .8); }
      if (old > .35) { g.globalAlpha = p(old, .35, .7) * .8; line(S([[x - 13 * k, y + 21], [x, y + 25], [x + 12 * k, y + 20]], true), f.skinSh, .55); if (s * dir < 0 || !sd) [[-2], [6]].forEach(([d], i) => line(S([[x - dir * (sd ? 1 : -s * dir) * 21, y + d], [x - dir * (sd ? 1 : -s * dir) * 31, y + d + (i ? 6 : -5)]], true), f.skinSh, .5)); g.globalAlpha = 1; }
      brows.push(() => { const br = (s < 0 ? o.browN : o.browF) ?? o.brow ?? 0, t = (o.browT ?? .25) * s, by = Y(-39) - br * 13; line(S([[x - 19 * k, by + 4 + t * -9], [x - 7 * k, by - 3 + t * -3], [x + 7 * k, by - 3 + t * 3], [x + 19 * k, by + 4 + t * 9]], true), mum && old > .3 ? lerpc('#4A2C26', '#A8988C', old) : '#36201B', 1.6); }); });
    if (old > .5) { g.globalAlpha = p(old, .5, .9) * .7; line(S([[X(-.3), Y(-68)], [X(0, 80), Y(-71)], [X(.3), Y(-68)]], true), f.skinSh, .5); g.globalAlpha = 1; }
    // nose
    { const b = X(0, 84), tip = sin(A) * 112, lerpP = (P, Q) => P.map((q, i) => mid(q, Q[i], sd)), F = lerpP([[-12, 4], [-17, 20], [0, 31], [17, 20], [11, 6]], [[b - 1 * dir, -4], [tip * .5 + b * .5 + 3 * dir, 1], [tip + 9 * dir, 13], [tip + 1 * dir, 29], [b - 11 * dir, 29]]).map(q => [q[0], Y(q[1])]); const P = S(F); g.fillStyle = f.nose; g.fill(P); dry(P, '#FFE7C8', .16, .5, 0); line(S(F, true), INK, .9); }
    // mouth
    { const c = max(.35, cos(A)), m = sin(A) * 84, w = 25 * (.55 + .45 * c) * (o.wide ?? 1), sl = o.smile ?? .4, op = o.open || 0, y = Y(60) - op * 4, u = -sl * 13;
      if (op > .06) { const M = S([[m - w, y + u * .6], [m, y + (sl > 0 ? 4 : -4) - op * 6], [m + w, y + u * .6], [m + w * .72, y + op * 24 + 4], [m, y + op * 36 + 6], [m - w * .72, y + op * 24 + 4]]); sil([M], '#7E2B33', .85, { dry: 0 }); inside(M, () => { g.fillStyle = '#E27A6C'; g.fill(ell(m, y + op * 36 + 9, w * .7, op * 15 + 3)); if (sl > .2) { g.fillStyle = '#FFF6E6'; g.fill(box(m - w, y - 14, w * 2, 14 + op * 5)); } }); line(M, INK, .85); }
      else line(S([[m - w, y + u], [m - w * .4, y + u * -.1], [m + w * .4, y + u * -.1], [m + w, y + u]], true), INK, 1);
      if (sl > .5) [-1, 1].forEach(s => { if (C(s * .5) > .3) line(S([[m + s * (w + 6), y + u - 7], [m + s * (w + 9), y + u + 1], [m + s * (w + 5), y + u + 7]], true), f.skinSh, .6); });
      if (old > .4) { g.globalAlpha = p(old, .4, .8) * .7; [-1, 1].forEach(s => { if (C(s * .6) > .2) line(S([[m + s * (w + 3), Y(34)], [m + s * (w + 13), Y(50)], [m + s * (w + 11), Y(66)]], true), f.skinSh, .55); }); g.globalAlpha = 1; } }
    // hair in front and the ear, following the ball
    const hl = th => { const a = abs(th); return mum ? (a < 1.1 ? mix(-74, -14, (a / 1.1) ** 1.6) : a < 1.62 ? mix(-14, 30, (a - 1.1) / .52) : mix(30, 62, cl((a - 1.62) / .4))) : (a < .85 ? -62 + [0, 13, -6, 10, -4, 12, 0][floor((th + .85) / .245)] : a < 1.25 ? mix(-46, 8, (a - .85) / .4) : a < 1.62 ? 14 : mix(14, 66, cl((a - 1.62) / .5))); };
    const pts = [], n = 14, AA = abs(A), lift = max(0, (o.brow || 0) - .2) * 11; for (let i = 0; i <= n; i++) { const th = -PI / 2 + PI * i / n, y = hl(th - AA); pts.push([dir * sin(th) * (mum ? 97 : th > 0 ? 107 - 9 * sd : 107), Y(y) - (y < -30 ? lift : 0) + (i === 0 && !mum ? 6 : 0)]); }
    const topo = (mum ? [[95, -56], [54, -104], [0, -115], [-52, -104], [-94, -56]] : [[mix(110, 101, sd), mix(-30, -48, sd)], [96, -76], [56, -110], [4, -121], [-48, -112], [-92, -78], [-110, -30]]).map(q => [q[0] * dir, q[1]]), Hf = S([...pts, ...topo]);
    g.fillStyle = f.hair; g.fill(Hf); dry(Hf, f.hairHi, .28, .8, 70); side(Hf, 14 * (o.lightX ?? -1) * -1, 9, f.hairHi, .26); line(Hf, INK, .9);
    if (mum) [-.9, -.45, 0, .45, .9].forEach(k => { const a = k * 1.1 - A * 0, x0 = X(a, 90), bx = -sin(A) * 60; if (C(a) > .15) line(S([[x0, Y(hl(a)) - 6], [mid([x0, 0], [bx, 0], .4)[0] * 1.12, -88 + abs(k) * 20], [bx, -100 + abs(sin(A)) * 22]], true), f.hairHi, .55); });
    brows.forEach(q => q());
    [-1, 1].forEach(s => { const th = s * 1.5, c = C(th); if (c < -.25) return; const x = X(th, 94), E = ell(x, Y(10), 9 + 7 * max(0, c), 19); sil([E], f.skin, .9, { dry: 0 }); line(S([[x - 3 * s * .5, Y(2)], [x + 4, Y(8)], [x, Y(17)]], true), f.skinSh, .6); if (mum) sil([ell(x, Y(34), 6, 7)], '#F2C84E', .7, { dry: 0 }); });
  }

  // Two-bone limb: elbow or knee of the chain a -> b. s = +1 bends to one side, -1 to the other.
  const ik = (a, b, l1, l2, s) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = cl(hypot(dx, dy), 1, l1 + l2 - .5), A = atan2(dy, dx), c = Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [a[0] + cos(A - c * s) * l1, a[1] + sin(A - c * s) * l1]; };
  const reach = (a, b, l) => { const d = hypot(b[0] - a[0], b[1] - a[1]); return d <= l ? b : mid(a, b, l / d); };
  // Joints of a figure in side view, facing right. Ground is y = 0.
  function joints(f, o = {}) {
    const lean = (o.lean || 0) + f.stoop, hip = o.hip || [o.x || 0, -(f.leg) * (1 - (o.sq || 0) * .62) + (o.dy || 0)], T = f.torso * (1 - (o.slump || 0)), up = pol(lean, 1), fw = [-up[1], up[0]];
    const sh = [hip[0] + up[0] * T, hip[1] + up[1] * T], na = lean * .6 + f.stoop * .8 + (o.neckA || 0), hd = add(sh, [sin(na) * (f.neck + f.r * .92), -cos(na) * (f.neck + f.r * .92)]);
    return { f, o, lean, hip, sh, up, fw, hd, T, na, shN: add(sh, [fw[0] * f.wc * .1 - up[0] * f.torso * .14, fw[1] * f.wc * .1 - up[1] * f.torso * .14]), shF: add(sh, [fw[0] * f.wc * .42 - up[0] * f.torso * .14, fw[1] * f.wc * .42 - up[1] * f.torso * .14]) };
  }
  function boot(f, x, y, r) { at(x, y, f.bs, r || 0, () => { const B = S([[-17, -50], [-19, -22], [-24, -4], [-20, 1], [44, 1], [50, -9], [40, -22], [20, -29], [17, -50]]); sil([B], f.boot, 1, { dry: .18 }); line(S([[-20, -7], [10, -7], [46, -7]], true), INK, .6); }); }
  function leg(j, w) { const { f, o } = j, F = (w ? o.fN : o.fF) || [j.hip[0] + (w ? -14 : 20), 0, 0], h = add(j.hip, w ? [-f.hw * .12, -4] : [f.hw * .16, -4]), tk = cl((abs(F[2] || 0) - .5) / .4), an = [F[0] + sin(F[2] || 0) * 38 * f.bs * tk, F[1] - 38 * f.bs * mix(1, cos(F[2] || 0), tk)], l = max((f.leg - 28) * .5, o.legMin || 4), K = ik(h, an, l, l, o.kneeBack ? -1 : 1), _ = tk > .5 && !o.free ? K[1] = min(K[1], -f.lgw * .5 - 1) : 0, K2 = (w ? o.kN : o.kF) || K; const L = { p: S([h, mid(h, K2, .5), mid(h, K2, .9), K2, mid(K2, an, .1), mid(K2, an, .5), an], true), w: f.lgw }; sil([L], f.legc, 1, { dry: 0 }); g.save(); g.globalAlpha *= w ? .16 : .42; line(L.p, f.coatSh, f.lgw * (w ? .5 : 1), true); g.restore(); j[w ? 'kn' : 'kf'] = K2; j[w ? 'an' : 'af'] = an; if (f.kind === 'kid' && f.a < .75) { g.save(); g.lineCap = 'butt'; for (let k = .3; k < 1; k += .17) { const q = mid(K2, an, k), a = atan2(an[1] - K2[1], an[0] - K2[0]); g.strokeStyle = '#C4553F'; g.lineWidth = f.lgw * .28; g.beginPath(); g.moveTo(q[0] - sin(a) * f.lgw * .5, q[1] + cos(a) * f.lgw * .5); g.lineTo(q[0] + sin(a) * f.lgw * .5, q[1] - cos(a) * f.lgw * .5); g.stroke(); } g.restore(); } boot(f, F[0], F[1], F[2]); }
  function coat(j) {
    const { f, o, hip, sh, up, fw } = j, sq = o.sq || 0, sw = o.swing || 0, gy = o.free ? 1e9 : max((o.fN || [0, 0])[1], (o.fF || [0, 0])[1]), hem = [hip[0] + sw * f.coatLen * .5 + (o.hemX || 0), min(gy - 8, hip[1] + f.coatLen * (o.hemK ?? 1))], hw = f.hw * (1 + min(sq, .4) * .2) * (o.hemW ?? 1), v = (k, w) => [sh[0] + (hip[0] - sh[0]) * k + fw[0] * w, sh[1] + (hip[1] - sh[1]) * k + fw[1] * w], b = o.br || 0, hu = f.hunch;
    // the knee in front carries the cloth: it lies on the thigh, turns down just behind the knee and hangs with a straight hem
    const K = o.free || !j.kf ? null : j.kf[0] > j.kn[0] || j.kf[1] < j.kn[1] - 40 ? j.kf : j.kn, bend = K ? cl(1 - (gy - hip[1]) / f.leg) : 0, kq = K ? sm(cl(bend * 5 - .35)) * sm(cl((K[0] - hip[0] - f.hw * .5) / 70)) * cl((hem[1] + 30 - K[1]) / 50) : 0;
    const bk = v(.32, -f.wc * .82 - hu * .7 - b), F0 = [hem[0] + hw * .98 + sw * 10, hem[1] - 2], B0 = [hem[0] - hw * 1.02 + sw * 10, hem[1] - 5]; let P, D = F0, HF = F0;
    if (kq < .01) P = S([v(-.02, f.wc * .34), v(.16, f.wc * .74), v(.5, f.wc * .86 + b), v(1, f.hw * .74), mid(v(1, f.hw * .8), [hem[0] + hw * .98, hem[1]], .5), F0, [hem[0] + hw * .3, hem[1] + 7], [hem[0] - hw * .45, hem[1] + 5], B0, mid(v(1, -f.hw * .72), [hem[0] - hw, hem[1]], .5), v(1, -f.hw * .72), v(.7, -f.wc * .84 - hu * .3), bk, v(.04, -f.wc * .62 - hu * .25), v(-.05, -f.wc * .16)]);
    else {
      const th = [K[0] - hip[0], K[1] - hip[1]], tl = hypot(th[0], th[1]) || 1, n = [th[1] / tl, -th[0] / tl], up2 = n[1] > 0 ? [-n[0], -n[1]] : n, q = .76, lift = f.lgw * .5 + 7; // top of the thigh
      const d1 = [hip[0] + th[0] * q + up2[0] * lift, hip[1] + th[1] * q + up2[1] * lift], drop = max(f.coatLen * .46, f.coatLen - tl * q), hy0 = min(gy - 80 * f.bs, d1[1] + drop + lift), hy = mix(hy0, min(hy0, K[1] + f.lgw * .95), sm(cl((d1[0] - (K === j.kf ? j.af : j.an)[0] + 6) / 50))), by = min(gy - 8, hem[1], hy + 26), lap = v(1, f.hw * .5);
      D = mid(mid(v(1, f.hw * .8), F0, .5), d1, kq); HF = [mix(F0[0], d1[0] + 5 + sw * 8, kq), mix(F0[1], hy, kq)]; const HB = [mix(B0[0], hip[0] - hw * .92, kq), mix(B0[1], by, kq)], top = mid(v(1, f.hw * .74), mid(lap, d1, .34), kq), e = (A, C, r) => mid(A, C, min(.45, r / (hypot(C[0] - A[0], C[1] - A[1]) || 1)));
      P = S([v(-.02, f.wc * .34), v(.16, f.wc * .74), v(.5, f.wc * .86 + b), v(.88, f.wc * .9), top, e(D, top, 22), [D[0] + 3, D[1] + 5], e(D, HF, 24), mid(D, HF, .6), e(HF, D, 9), HF, e(HF, HB, 9), mid(HF, HB, .35), mid(HF, HB, .7), e(HB, HF, 9), HB, e(HB, v(1, -f.hw * .72), 9), mid(v(1, -f.hw * .72), HB, .5), v(1, -f.hw * .72), v(.7, -f.wc * .84 - hu * .3), bk, v(.04, -f.wc * .62 - hu * .25), v(-.05, -f.wc * .16)]);
    }
    const kv = (k, w) => { const A = v(k, w); if (kq < .01 || k <= 1) return A; const T = mid(v(1, w), [D[0] - 26, D[1] + 26], cl((k - 1) * 1.7)); return mid(A, T, kq); };
    sil([P], f.coat, 1, { dry: .2, rot: 84 }); side(P, 24, -8, f.coatSh, .5); j.coatP = P;
    inside(P, () => { // front edge, buttons, pocket, folds
      const e = [v(.02, f.wc * .3), v(.5, f.wc * .52), v(1, f.hw * .42), mid([hem[0] + hw * .5, hem[1] + 10], [mix(hip[0], HF[0], .62), HF[1] + 14], kq)]; line(S(e, true), f.coatSh, .8); const nb = f.coatLen > 100 ? 4 : 3; for (let i = 0; i < nb; i++) { const q = kv(.2 + i * (f.coatLen > 100 ? .34 : .3), f.wc * .5 + i * 2 + 4); sil([ell(q[0] + 4, q[1], f.kind === 'mum' ? 6.5 : 5, f.kind === 'mum' ? 6.5 : 5)], f.kind === 'mum' ? '#F2C84E' : '#F4E7CC', .7, { dry: 0 }); }
      if (f.coatLen > 90) { const q = v(1.05, -2), s = f.torso / 235; line(S([[q[0] - 26 * s, q[1] - 4], [q[0] + 18 * s, q[1] + 2], [q[0] + 16 * s, q[1] + 44 * s], [q[0] - 24 * s, q[1] + 40 * s], [q[0] - 26 * s, q[1] - 2]], true), f.coatSh, .75); line(S([[hem[0] - hw * .5, hem[1]], [hem[0] - hw * .42 + sw * -14, mix(hip[1], hem[1], .45)]], true), f.coatSh, .8); }
      if (kq > .15) { g.globalAlpha = kq; line(S([[D[0] - 12, D[1] + 16], [D[0] - 20, mix(D[1], HF[1], .45)], [D[0] - 16, HF[1] + 4]], true), f.coatSh, .8); line(S([v(.98, f.hw * .1), mid(v(1, 0), D, .45), mid(v(1, 0), [D[0], D[1] + 34], .72)], true), f.coatSh, .8); g.globalAlpha = 1; }
      if (f.kind === 'mum' && f.a > .45) { const q = v(.86, -f.wc * .1); at(q[0] - 16, q[1] + (f.coatLen * .55), 1, -.1, () => { const Q = poly([[-19, -19], [20, -17], [18, 20], [-18, 18]]); g.fillStyle = '#A9B98C'; g.fill(Q); dry(Q, '#FFF3DC', .3); g.setLineDash([lw(1.6), lw(1.9)]); line(Q, INK, .6); g.setLineDash([]); }); }
    });
    if (f.kind === 'kid') { const H = S([v(-.06, f.wc * .3), v(.1, -f.wc * .2), v(.22, -f.wc * .95), v(0, -f.wc * 1.12), v(-.1, -f.wc * .55)]); sil([H], f.coat, .9, { dry: .16 }); }
    else { const s = f.wc; const Kk = S([v(-.09, s * .2), v(.0, s * .58), v(.2, s * .62), v(.1, s * .12), v(.06, -s * .5), v(-.06, -s * .5)]); sil([Kk], f.coat, .9, { dry: .16 }); }
  }
  function arm(j, w) { // w 1 near, 0 far. target [x, y, handAngle, pose, thumbSide, elbowSide]
    const { f, o } = j, a = w ? j.shN : j.shF, tq = (w ? o.hN : o.hF) || [a[0] + 16, a[1] + f.arm * .93, 1.4], t0 = typeof tq === 'function' ? tq(a, f) : tq, l = f.arm * .5, t = reach(a, t0, f.arm * .995), E = ik(a, t, l, l, t0[5] ?? -1), an = t0[2] ?? atan2(t[1] - E[1], t[0] - E[0]);
    const wr = mid(E, t, .97), L = { p: S([a, mid(a, E, .55), E, mid(E, wr, .5), wr], true), w: f.aw }; hand(f, t[0], t[1], an, t0[3], t0[4] ?? 1); sil([L], w ? f.coat : lerpc(f.coat, f.coatSh, .35), 1, { dry: 0 }); g.save(); g.globalAlpha *= .4; g.translate(-f.aw * .2, f.aw * .16); line(S([a, E, wr], true), f.coatSh, f.aw * .34, true); g.restore();
    if (w) { g.save(); g.lineCap = 'round'; g.strokeStyle = f.coat; g.lineWidth = f.aw * .9; g.stroke(S([a, mid(a, E, .22)], true)); g.restore(); }
    return E;
  }
  const neck = j => { const { f, sh, hd } = j; sil([{ p: S([add(sh, [0, 6]), mid(sh, hd, .6)], true), w: f.r * .5 }], f.skin, 1); };
  const face = (j, h) => { const { f, hd, o } = j; at(hd[0], hd[1], f.r / 100, (o.tilt || 0) + j.na * .35, () => head(f, h || o.face)); };
  function figure(f, o) { const j = joints(f, o); arm(j, 0); leg(j, 0); leg(j, 1); coat(j); neck(j); coatCollar(j); face(j); if (o.over) o.over(j); arm(j, 1); return j; }
  const coatCollar = () => { };
  // One on the other's shoulders. L lower, U upper; the upper pose is given relative to the seat.
  function carry(L, lo, U, uo) {
    const j = joints(L, lo), up = max(0, L.neck + 2 * L.r - 16 - U.torso - U.neck), seat = add(j.sh, [-L.wc * .32 + (uo.sx || 0) - up * .1, -up * 1.18 + (uo.sy || 0)]), th = max(U.leg * .46, 66), kx = seat[0] + L.wc * .5 + th * .55, kn = [kx, j.sh[1] - 4], ft = [kx + 6 + (uo.kick || 0), kn[1] + th * 1.1];
    const u = joints(U, { ...uo, hip: seat, free: true, hemK: uo.hemK ?? Math.min(1, 60 / U.coatLen), fF: [ft[0] + 16, ft[1] - 8, .35], kF: add(kn, [12, -8]), fN: [ft[0], ft[1], .25], kN: kn });
    const ank = [ft[0] - 2, ft[1] - 40 * U.bs];
    lo = { ...lo, hN: lo.hN || [ank[0] - 12, ank[1] + 4, -.35, 'fist'], hF: lo.hF || [ank[0] + 20, ank[1] - 4, -.35, 'fist'] }; j.o = lo;
    arm(u, 0); leg(u, 0); arm(j, 0); leg(j, 0); leg(j, 1); coat(u); coat(j); leg(u, 1); neck(j); neck(u); if (uo.arms === 'back') arm(u, 1); face(j); arm(j, 1); if (!uo.arms) arm(u, 1); face(u); if (uo.arms === 'front') arm(u, 1); return { j, u, seat, ft };
  }

  // ---------- compositing and camera ----------
  const both = f => { f(main); f(layer); }, reset = c => c.setTransform(1, 0, 0, 1, 0, 0);
  const cam = (s = 1, cx = 540, cy = 960, rot = 0) => { CAM = { s, cx, cy }; both(c => { reset(c); c.translate(540, 960); c.scale(s, s); if (rot) c.rotate(rot); c.translate(-cx, -cy); }); };
  const on = (c, f) => { const o = g; g = c; f(); g = o; }, full = f => { main.save(); reset(main); f(main); main.restore(); };
  const tmp = mk(), glazeOn = (P, col, a, op) => { tmp.save(); reset(tmp); tmp.globalCompositeOperation = 'copy'; tmp.drawImage(layer.canvas, 0, 0); tmp.globalCompositeOperation = 'source-in'; tmp.setTransform(layer.getTransform()); tmp.fillStyle = col; tmp.fill(P); tmp.restore(); full(c => { c.globalCompositeOperation = op; c.globalAlpha = a; c.drawImage(tmp.canvas, 0, 0); }); };
  // people are painted in the layer, then glazed: [path, colour, strength, blend] only where there is paint
  const flush = glaze => { full(c => c.drawImage(layer.canvas, 0, 0)); if (glaze) glaze.forEach(q => glazeOn(...q)); layer.save(); reset(layer); layer.clearRect(0, 0, W, H); layer.restore(); };
  const grain = a => full(c => { const T = tex('grain'); T.setTransform(new DOMMatrix().translate((floor(now * 8) % 3) * 131, (floor(now * 8) % 3) * 77)); c.globalAlpha = a; c.fillStyle = T; c.fillRect(0, 0, W, H); });
  const tintAll = (col, a, op = 'multiply') => full(c => { c.globalCompositeOperation = op; c.globalAlpha = a; c.fillStyle = col; c.fillRect(0, 0, W, H); });
  const plate = (n, x, y, w, h) => main.drawImage(IM(n), x, y, w, h);
  const off = (dx, dy, an, pose, ts, es) => (a, f) => [a[0] + dx * f.arm, a[1] + dy * f.arm, an, pose, ts, es];

  // ---------- walls ----------
  const WALL = { chalk: { cop: '#FFFAEE', edge: '#8E8AA8', base: '#F0E7D6', gr: '#CBD39B', gr2: '#A9B974' }, pistachio: { cop: '#D6E8B2', edge: '#5F8455', base: '#B4CF8C', gr: '#DCC9A0', gr2: '#C0A578' }, rose: { cop: '#F2B7A8', edge: '#8C3F4C', base: '#D67D70', gr: '#F4F2EE', gr2: '#C9D3E8', tint: '#D3DDF3' }, butter: { cop: '#FFF0B8', edge: '#B97D3A', base: '#F8CF68', gr: '#D9A877', gr2: '#B97B4C', tint: '#FFE6C4' }, lilac: { cop: '#D8CCE2', edge: '#66547C', base: '#AE9DBC', gr: '#B9A08F', gr2: '#8C7468', tint: '#F6CDB8' } };
  // A broken painted edge: many short bristle marks along a line.
  const bristle = (x0, y0, x1, y1, col, n, len, w, a = .9) => { g.save(); g.strokeStyle = col; g.lineCap = 'round'; g.globalAlpha *= a; const L = hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; for (let i = 0; i < n; i++) { const k = rnd(i * 3 + n), l = len * (.4 + rnd(i * 7 + 1)), j = (rnd(i * 5 + 2) - .5) * w * 2.2; g.lineWidth = w * (.3 + rnd(i + 9)); g.beginPath(); g.moveTo(x0 + ux * k * L - uy * j, y0 + uy * k * L + ux * j); g.lineTo(x0 + ux * (k * L + l) - uy * j, y0 + uy * (k * L + l) + ux * j); g.stroke(); } g.restore(); };
  const shadeLine = h => [[34, -h], [-2600, -h + 2600 * .3], [-2600, 900], [34, 900]];
  // The wall from the side: a cliff of colour that runs out of the picture on the right.
  function block(k, h, o = {}) {
    const c = WALL[k], P = poly([[0, -h], [2600, -h], [2600, 900], [0, 900]]);
    g.fillStyle = c.base; g.fill(P); inside(P, () => { g.drawImage(IM(k), -60 - (o.tx || 0), -h - 40, 1340, 2382); g.fillStyle = c.edge; g.globalAlpha = .5; g.fill(box(0, -h, 40, 2000)); g.globalAlpha = .75; dry(box(0, -h, 74, 2000), c.edge, .45, .8, 90); g.globalAlpha = 1; dry(box(0, -h + 10, 2600, 70), SHADE, .22, 1, 0); });
    bristle(2, -h, 2, 700, c.edge, 60, 60, 5, .35);
    const C = poly([[-25, -h - 34], [-18, -h - 40], [2600, -h - 40], [2600, -h + 2], [-18, -h + 2], [-25, -h - 5]]); g.fillStyle = c.cop; g.fill(C); dry(C, c.edge, .22, .7, 0); line(C, INK, .9); g.fillStyle = '#FFF6CF'; g.fill(box(-16, -h - 37, 2600, 8)); line(S([[1, -h + 6], [-1, -h * .6], [1, -h * .3], [0, 0]], true), INK, .75);
  }
  const wallCrop = (k, w = W, h = H, ox = 0, oy = 0, s = 1.2) => g.drawImage(IM(k), ox, oy, 941 * s, 1672 * s);
  // Light from the other side: dry fans of butter above the edge.
  const rays = (h, u, a = .5, cx = 760) => { g.save(); g.clip(box(-3000, -h - 3000, 6000, 3000)); for (let i = 0; i < 9; i++) { const an = -2.86 + i * .27 + sin(u * .5 + i) * .03, w = .05 + rnd(i) * .07, P = poly([[cx, -h + 260], [cx + cos(an - w) * 2300, -h + 260 + sin(an - w) * 2300], [cx + cos(an + w) * 2300, -h + 260 + sin(an + w) * 2300]]); g.fillStyle = '#FFE9A6'; g.globalAlpha = a * (.13 + .1 * sin(u * 1.3 + i * 2)); g.fill(P); g.globalAlpha = a * (.5 + .16 * sin(u * 1.1 + i * 3)); dry(P, '#FFF4CC', 1, 1.6, an * 57.3); } g.restore(); };
  function ground(k, u) {
    const c = WALL[k], P = S([[-3000, 4], [-1500, -6], [-700, 3], [-300, -3], [0, 0], [600, 2], [600, 1200], [-3000, 1200]]); g.fillStyle = c.gr; g.fill(P); dry(P, c.gr2, .6, 1.3, 2); g.save(); g.clip(P); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .62; g.fillStyle = '#A9B2E6'; g.fill(box(-3000, -20, 3600, 1300)); g.globalAlpha = .3; dry(box(-3000, -20, 3600, 190), '#7F88D0', 1, 1.2, 0); g.restore(); line(S([[-3000, 4], [-1500, -6], [-700, 3], [-300, -3], [0, 0]], true), INK, .7);
    if (k === 'rose') { [[-620, 70, 190], [-20, 44, 120], [-1100, 50, 260]].forEach(([x, h, w]) => { const Q = S([[x - w, 4], [x - w * .5, -h * .7], [x, -h], [x + w * .6, -h * .6], [x + w, 4]]); g.fillStyle = '#FBFAF6'; g.fill(Q); side(Q, 14, 14, '#AFC0E6', .6); }); }
    else for (let i = 0; i < 26; i++) { const x = -1500 + i * 60 + rnd(i) * 40, y = 26 + rnd(i + 5) * 260, s = 8 + rnd(i + 3) * 16; if (k === 'butter') { at(x, y, 1, rnd(i) * 6, () => { const L = S([[-s, 0], [0, -s * .5], [s, 0], [0, s * .5]]); g.fillStyle = ['#C8502E', '#E3A23A', '#A5402F'][i % 3]; g.fill(L); }); } else if (k !== 'lilac') [[-6, -.8], [0, -1.1], [7, -.7]].forEach(([d, h]) => line(S([[x + d, y], [x + d * 1.8 + sin(u * 2 + i) * 2, y + h * s]], true), c.gr2, 3.2, true)); else { g.fillStyle = '#7A6660'; g.fill(ell(x, y, s * .7, s * .4)); } }
  }
  const foot = (x, w = 90, a = .36) => { main.save(); main.globalAlpha = a; main.fillStyle = '#3A3B78'; main.fill(ell(x - 16, 4, w, 11)); main.globalAlpha = a * .5; main.fill(ell(x - w * .9, 7, w * 1.5, 8)); main.restore(); };
  // Whole side stage: far land, light, ground, wall, then people in the layer.
  function stage(k, h, u, o, people, front) {
    const c = WALL[k]; full(m => { const px = -(CAM.cx + 150) * .12; const fy = (CAM.cy + 440) * .1; if (o.land === 'far') { m.drawImage(IM('far'), -222 + px, -293 - fy, 1525, 2710); m.fillStyle = '#D2DBAC'; m.fillRect(0, 1440 - fy, W, 700); on(m, () => { TXS = 1; dry(box(0, 1400 - fy, W, 90), '#D2DBAC', 1, 1, 0); TXS = .55; }); } else m.drawImage(IM('land'), -70 + px, -60 - fy, 1220, 2168); if (c.tint) { m.globalCompositeOperation = 'multiply'; m.fillStyle = c.tint; m.fillRect(0, 0, W, H); } });
    on(main, () => { rays(h, u, o.rays ?? .55); if (o.behind) o.behind(); ground(k, u); block(k, h, o); });
    people(); const all = box(-3000, -4000, 5000, 5000), gr = (c, d) => { const G = tmp.createLinearGradient(0, -h - 20, -.3 * 78, -h + 78); G.addColorStop(d ? 1 : 0, c + '00'); G.addColorStop(d ? 0 : 1, c + 'ff'); return G; }; flush([[all, gr('#B4B8EC', 0), .46, 'multiply'], [all, gr('#FFDC96', 1), .5, 'soft-light'], [all, gr('#FFE3A0', 1), .07, 'source-over']]);
    if (front) { front(); flush(); }
  }

  // ---------- props ----------
  function bag(x, y, o = {}) { const q = o.sq || 0; at(x, y, [1 + q * .16, 1 - q * .22], o.r || 0, () => { const hy = o.held ? -128 : -110 + q * 10; [-1, 1].forEach(d => line(S([[-30, -84], [-24, hy], [24, hy], [30, -84]].map(p => [p[0] + d * 4, p[1] + d * 3]), true), INK, 11, true)); line(S([[-28, -84], [-22, hy + 2], [22, hy + 2], [28, -84]], true), '#7A4630', 6, true); const B = S([[-72, -4], [-80, -40], [-66, -84], [0, -90], [66, -84], [80, -40], [72, -4], [0, 2]]); sil([B], '#C08A45'); side(B, 16, -8, '#7D4A3A', .5); inside(B, () => { g.fillStyle = '#7A4630'; g.fill(box(-90, -80, 180, 13)); g.fillStyle = '#E8C06A'; g.fill(box(-9, -84, 18, 20)); }); line(S([[-70, -66], [0, -70], [70, -66]], true), INK, .7); (o.a || 0) > .3 && at(40, -32, 1, .12, () => { const Q = poly([[-15, -15], [15, -14], [14, 15], [-15, 14]]); g.fillStyle = '#D58F83'; g.fill(Q); line(Q, INK, .6); }); (o.a || 0) > .6 && at(-38, -30, 1, -.1, () => { const Q = poly([[-14, -12], [15, -13], [13, 13], [-14, 12]]); g.fillStyle = '#8FA6CC'; g.fill(Q); line(Q, INK, .6); }); }); }
  const BK = [['#C8573F', 150, 26], ['#5D7FA8', 134, 20], ['#E7B84C', 142, 24], ['#6E8F5E', 122, 18], ['#EADDC6', 130, 22], ['#8A5A86', 118, 20]];
  function books(x, n, j) { let y = 0; for (let i = 0; i < n; i++) { const [c, w, h] = BK[i], d = (rnd(i + 2) - .5) * 26 + sin(j * 1.3 + i) * j * i * .5; at(x + d, y, 1, 0, () => { const B = poly([[-w / 2, -1], [-w / 2 - 3, -h / 2], [-w / 2, -h + 1], [w / 2, -h + 1], [w / 2, -1]]); sil([B], c); g.fillStyle = '#F7EED9'; g.fill(box(w / 2 - 15, -h + 5, 14, h - 10)); side(B, 10, -4, '#53345A', .35); }); y -= h; } return y; }
  function chair(x, r = 0) { at(x, 0, 1, r, () => { const c = '#B5763F', L = (a, b) => ({ p: S([a, b], true), w: 13 }); sil([L([-58, -6], [-52, -130]), L([-64, -300], [-52, -130]), L([-22, -6], [-24, -126]), L([56, -6], [50, -130])], c, 1, { dry: 0 }); [-270, -225, -180].forEach(y => sil([S([[-66, y], [-30, y - 6], [-24, y + 14], [-62, y + 18]])], '#C98A4C')); const T = S([[-66, -146], [62, -146], [66, -132], [60, -122], [-64, -122], [-70, -134]]); sil([T], '#D59A58'); side(T, 8, -7, '#7D4A3A', .5); line(S([[-54, -60], [52, -60]], true), INK, 1.5); }); }
  function gull(x, y, s, ph, dir = -1, o = {}) { at(x, y, [s * dir, s], o.r || 0, () => { const u = sin(ph), wing = (sx, sh) => S([[0, -4], [sx * 40, -22 - u * 26], [sx * 86, -6 - u * 52 + 8], [sx * 128, 16 - u * 74 + 12], [sx * 84, 12 - u * 46 + 8], [sx * 40, 8 - u * 14], [0, 12]]); const c = o.col || '#FFFDF6'; sil([wing(-1)], c, .8, { dry: .1 }); sil([S([[-44, 2], [-26, -12], [16, -14], [38, -20], [54, -14], [60, -6], [40, 4], [10, 14], [-24, 12], [-58, 14]])], c, .8, { dry: .1 }); sil([wing(1)], c, .8, { dry: .1 }); [-1, 1].forEach(sx => { g.fillStyle = '#7F88A6'; g.fill(S([[sx * 100, 4 - u * 58 + 10], [sx * 128, 16 - u * 74 + 12], [sx * 96, 14 - u * 54 + 10]])); }); g.fillStyle = '#E8953A'; g.fill(poly([[58, -13], [78, -7], [58, -4]])); g.fillStyle = '#3A1E1C'; g.fill(ell(48, -12, 2.6, 2.6)); }); }
  const FLY = {
    confetti: (h, u) => { const C = ['#F2C84E', '#D5452B', '#8DB56A', '#FFFAEE', '#E08A8A', '#6F8FD0']; for (let i = 0; i < 46; i++) { const t = (u * .62 + rnd(i) * 1.3) % 1.3, x = 160 + rnd(i + 3) * 380 - t * (330 + rnd(i + 7) * 420), y = -h + 60 - sin(min(1, t * 1.5) * PI * .62) * (300 + rnd(i + 11) * 330) + t * t * 420; if (x > -10 && y > -h - 20) continue; at(x, y, [1, .35 + .65 * abs(sin(u * 7 + i))], u * 4 * (rnd(i) - .5) + i, () => { g.fillStyle = C[i % 6]; const s = 8 + rnd(i) * 9; g.fill(box(-s, -s * .6, s * 2, s * 1.2)); }); } },
    snow: (h, u) => { for (let i = 0; i < 80; i++) { const t = (u * (.2 + rnd(i) * .16) + rnd(i + 2)) % 1, x = 620 - t * 1500 + sin(u * 2 + i) * 20 - rnd(i + 5) * 260, y = -h - 520 + rnd(i + 9) * 900 + t * 620; if (x > -20 && y > -h - 34) continue; g.fillStyle = '#FFFFFF'; g.globalAlpha = .95; const s = 4 + rnd(i) * 8; g.fill(ell(x, y, s * 1.5, s, -.4)); g.globalAlpha = 1; } },
    planes: (h, u) => { [[0, 1, -190], [.5, .8, -330], [.95, 1.15, -290], [1.3, .7, -430]].forEach(([d, s, hy], i) => { const t = u - d + .3; if (t < 0) return; const x = 330 - t * 640, y = -h + hy + 230 * Math.exp(-t * 3.2) + sin(t * 3 + i) * 46; at(x, y, [-s, s], sin(t * 3 + i + 1.2) * .3, () => { sil([poly([[70, 0], [-56, -34], [-34, 2]])], '#FFFDF6', .8, { dry: .08 }); sil([poly([[70, 0], [-34, 2], [-40, 30]])], '#C9D0E4', .8, { dry: .08 }); }); }); },
    sparks: (h, u) => { for (let i = 0; i < 7; i++) { const t = (u * .5 + i / 7) % 1, x = 420 - t * 1000 + i * 12, r = 50 + t * 130; if (x > -r * .3 && t < .06) continue; g.globalAlpha = 1 - t * t; const P = S([[-r, 0], [-r * .6, -r * .7], [r * .1, -r * .9], [r * .8, -r * .5], [r, r * .1], [r * .3, r * .55], [-r * .5, r * .5]].map(q => [q[0] + x, q[1] - h - 110 - t * 170])); g.fillStyle = '#F2E5E4'; g.fill(P); side(P, 24, 26, '#B79CC0', .55); g.globalAlpha = 1; } for (let i = 0; i < 40; i++) { const t = (u * 1.5 + rnd(i) * 1) % 1, x = 260 - t * (300 + rnd(i + 3) * 520), y = -h + 20 - sin(min(1, t * 1.4) * 2.2) * (160 + rnd(i + 8) * 300) + t * t * 160; if (x > -10 && y > -h - 30) continue; g.globalAlpha = 1 - t * .7; line(S([[x, y], [x + 16, y - 9 + t * 20]], true), i % 3 ? '#FF9A3C' : '#FFE27A', 7, true); } g.globalAlpha = 1; },
    balloons: (h, u) => { [['#D5452B', -60, 0], ['#F2C84E', -230, .2], ['#6F8FD0', -380, .06], ['#8DB56A', 40, .3]].forEach(([c, x, d], i) => { const t = u + .35 - d, y = -h + 160 - t * 620, X = x + sin(t * 3 + i) * 14 - t * 90; if (X > -30 && y > -h - 130) return; line(S([[X, y + 56], [X + sin(t * 5) * 10, y + 110], [X, y + 170]], true), INK, .5); const B = ell(X, y, 48, 58, .1); sil([B], c, 1, { dry: .16 }); side(B, 12, -10, '#53345A', .3); }); },
    bubbles: (h, u) => { for (let i = 0; i < 18; i++) { const t = (u * .5 + rnd(i)) % 1, x = 260 - t * 760 - rnd(i + 3) * 180, y = -h - t * 420 - rnd(i + 5) * 160 - 90, r = 12 + rnd(i + 1) * 34; if (x > -r - 20 && y > -h - r - 40) continue; g.globalAlpha = .4; g.fillStyle = '#FFFFFF'; g.fill(ell(x, y, r, r)); g.globalAlpha = 1; line(ell(x, y, r, r), '#FFFFFF', .9); line(S([[x - r * .5, y - r * .2], [x - r * .3, y - r * .5]], true), '#E58FA0', .8); } },
    kite: (h, u) => { const x = -210 - u * 160, y = -h - 330 + sin(u * 5) * 40; line(S([[x + 8, y + 40], [x + 160, y + 210], [120, -h - 40]], true), INK, .55); at(x, y, 1, -.35 + sin(u * 5) * .12, () => { sil([poly([[0, -92], [58, -10], [0, 88], [-58, -10]])], '#D5452B'); g.fillStyle = '#F2C84E'; g.fill(poly([[0, -92], [58, -10], [0, -10]])); g.fill(poly([[0, 88], [-58, -10], [0, -10]])); line(S([[0, 88], [16, 130], [-8, 165], [12, 210]], true), INK, .6); }); },
    leaves: (h, u) => { for (let i = 0; i < 22; i++) { const t = (u * .6 + rnd(i)) % 1, x = 240 - t * 980 + rnd(i + 3) * 120, y = -h - 260 + rnd(i + 4) * 340 + sin(t * 7 + i) * 50 + t * 160; if (x > -20 && y > -h - 40) continue; at(x, y, 1, t * 8 + i, () => { const L = S([[-22, 0], [0, -11], [24, 0], [0, 11]]); g.fillStyle = ['#C8502E', '#E3A23A', '#8DB56A'][i % 3]; g.fill(L); }); } },
    gulls: (h, u) => { gull(260 - u * 330, -h - 190 + sin(u * 2) * 30, .8, u * 9); gull(420 - u * 300, -h - 350 + sin(u * 2 + 1) * 24, .5, u * 10 + 1); },
  };

  // ---------- people from the back, from the front and from above ----------
  function backFig(f, o = {}) { if (o.x0) { g.save(); g.translate(o.x0, 0); const r = backFig(f, { ...o, x0: 0 }); g.restore(); return r; } // ground between the feet, looking away from us. hands: aL, aR [x, y, angle, pose, thumb] from the shoulder line
    const sq = o.sq || 0, hipY = (o.hipY ?? -f.leg * (1 - sq * .5)) + (o.dy || 0), shY = hipY - f.torso * (1 - sq * .12), hw = f.hw * (1 + sq * .25), hem = min(-4, hipY + f.coatLen * (o.hemK ?? 1)), lx = o.lean || 0, w = f.wc;
    if (!o.noLegs) [-1, 1].forEach(s => { const F = (s < 0 ? o.fL : o.fR) || [s * f.hw * .3, 0], h = [s * f.hw * .26, hipY], K = [mix(h[0], F[0], .5) + s * sq * 26, mix(h[1], F[1] - 34 * f.bs, .5)]; sil([{ p: S([h, K, [F[0], F[1] - 34 * f.bs]], true), w: f.lgw }], f.legc, 1, { dry: 0 }); if (f.kind === 'kid' && f.a < .75) [.25, .5, .75].forEach(k => { const y = mix(K[1], F[1] - 34 * f.bs, k), x = mix(K[0], F[0], k); line(S([[x - f.lgw * .5, y], [x + f.lgw * .5, y]], true), '#C4553F', f.lgw * .26, true); }); at(F[0], F[1], f.bs, (F[2] || 0), () => { const B = S([[-17, -48], [-21, -12], [-19, 0], [19, 0], [21, -12], [17, -48]]); sil([B], f.boot); line(S([[-20, -8], [20, -8]], true), INK, .6); }); });
    const arms = [[-1, o.aL], [1, o.aR]].map(([s, t]) => { const a = [lx + s * w * .92, shY + 22], q = t ? [a[0] + t[0], a[1] + t[1]] : [a[0] + s * 24, a[1] + f.arm * .94], l = f.arm * .5, E = ik(a, q, l, l, t && t[5] !== undefined ? t[5] : s * -1), an = t && t[2] !== undefined ? t[2] : PI / 2; return () => { hand(f, q[0], q[1], an, (t && t[3]) || 'soft', (t && t[4]) || s); sil([{ p: S([a, E, q], true), w: f.aw }], f.coat, 1, { dry: 0 }); g.save(); g.globalAlpha *= .3; line(S([a, E, q], true), f.coatSh, f.aw * .3, true); g.restore(); }; });
    if (!o.armsFront) arms.forEach(q => q()); if (o.under) o.under();
    const P = S([[lx - w * .3, shY - 10], [lx - w * .95, shY + 10], [lx * .6 - w * 1.12, mix(shY, hipY, .45)], [-hw * .86, hipY], [-hw + (o.swing || 0), hem], [-hw * .4, hem + 7], [hw * .4, hem + 6], [hw + (o.swing || 0), hem - 1], [hw * .86, hipY], [lx * .6 + w * 1.12, mix(shY, hipY, .45)], [lx + w * .95, shY + 10], [lx + w * .3, shY - 10]]);
    sil([P], f.coat, 1, { dry: .2, rot: 84 }); side(P, 22, -4, f.coatSh, .5); inside(P, () => { line(S([[lx, shY + 30], [0, hipY], [0, hem + 10]], true), f.coatSh, .8); if (f.coatLen > 90) line(S([[-w * .7, hipY - 14], [w * .7, hipY - 14]], true), f.coatSh, .9); });
    if (f.kind === 'kid') { const H = S([[lx - w * .8, shY - 4], [lx - w * .72, shY + 26], [lx, shY + f.r * .8], [lx + w * .72, shY + 26], [lx + w * .8, shY - 4], [lx, shY - 14]]); sil([H], f.coat, .9); side(H, 8, -8, f.coatSh, .5); } else sil([S([[lx - w * .62, shY + 6], [lx - w * .5, shY - 16], [lx + w * .5, shY - 16], [lx + w * .62, shY + 6], [lx, shY + 14]])], f.coat, .9);
    at(lx * 1.3 + (o.hx || 0), shY - f.neck - f.r * .82 + (o.hy || 0), f.r / 100, o.hr || 0, () => head(f, o.face || { back: true, cow: o.cow }));
    if (o.armsFront) arms.forEach(q => q()); return { shY, hipY };
  }
  // Facing us, for the shots from over the edge. Origin at the base of the neck. hL, hR: [x, y, angle, pose, thumb]; eL, eR: elbows
  function bust(f, o) {
    const w = f.wc, br = o.br || 0, P = S([[-w * .42, -8], [-w * 1.0, 10 - br], [-w * 1.42, 60], [-w * 1.55, 200], [-w * 1.6, 420], [w * 1.6, 420], [w * 1.55, 200], [w * 1.42, 60], [w * 1.0, 10 - br], [w * .42, -8]]);
    if (f.kind === 'kid') sil([S([[-w * 1.0, 6], [-w * .9, -20], [0, -30], [w * .9, -20], [w * 1.0, 6]])], f.coat);
    sil([P], f.coat, 1, { dry: .2 }); side(P, 18, -8, f.coatSh, .5); inside(P, () => { line(S([[4, 10], [6, 420]], true), f.coatSh, .8); [70, 150].forEach(y => sil([ell(-8, y, f.kind === 'mum' ? 8 : 6, f.kind === 'mum' ? 8 : 6)], f.kind === 'mum' ? '#F2C84E' : '#F4E7CC', .7, { dry: 0 })); });
    sil([{ p: S([[0, 16], [o.hx * .5 || 0, -f.neck - 14]], true), w: f.r * .54 }], f.skin, 1);
    [-1, 1].forEach(s => { const C = S([[s * 3, 26], [s * w * .56, 14], [s * w * .62, -14], [s * w * .36, -20]]); sil([C], f.coat, .9); });
    if (o.locks) o.locks();
    at(o.hx || 0, -f.neck - f.r * .9 + (o.hy || 0), f.r / 100, o.tilt || 0, () => head(f, { sh: .22, ...o.face }));
    [[-1, o.hL, o.eL], [1, o.hR, o.eR]].forEach(([s, q, e]) => { if (!q) return; const a = [s * w * 1.12, 34], l = f.arm * .5, E = e || ik(a, q, l, l, s * (q[5] ?? -1)); const wr = q; hand(f, q[0], q[1], q[2], q[3], q[4] ?? s); sil([{ p: S([a, E, wr], true), w: f.aw }], f.coat, 1, { dry: 0 }); g.save(); g.lineCap = 'round'; g.strokeStyle = f.coat; g.lineWidth = f.aw * .92; g.stroke(S([a, mid(a, E, .2)], true)); g.restore(); g.save(); g.globalAlpha *= .35; g.translate(-f.aw * .18, f.aw * .16); line(S([a, E, wr], true), f.coatSh, f.aw * .32, true); g.restore(); });
  }
  const grip = (f, x, y, s) => at(x, y, f.hand * 1.05, 0, () => { sil([ell(0, -10, 24, 13), ...[-18, -6, 6, 18].map((d, i) => ({ p: S([[d, -10], [d * 1.04, 4], [d * 1.04, 17 - abs(d) * .18]], true), w: 11.5 })), { p: S([[s * -20, -8], [s * -33, -2]], true), w: 11 }], f.skin, .8, { dry: 0 }); [-12, 0, 12].forEach(d => line(S([[d, -4], [d, 10]], true), f.skinSh, .5)); });
  // Light thrown up from water: broken bands that slide over whoever looks at it.
  const glints = (u, a) => { [[0, 1], [900, -.7]].forEach(([d, v]) => { const T = tex('brush', '#FFF0B0'); T.setTransform(new DOMMatrix().translate(sin(u * 1.1 + d) * 60 * v, u * 50 * v + d).rotate(-7 * v).scale(1.5, 1.1)); full2(c => { c.globalAlpha = a * .7 * (.7 + .3 * sin(u * 2.6 + d)); c.fillStyle = T; c.fillRect(0, 0, W, H); }); }); }, full2 = f => { layer.save(); reset(layer); layer.globalCompositeOperation = 'source-atop'; f(layer); layer.restore(); };
  function reverse(k, land, u, s, edge, draw, hands, o = {}) { // over the top of the wall, looking back at whoever looks over it
    cam(1); const c = WALL[k]; full(m => { m.filter = 'blur(2px)'; m.drawImage(IM(land), -90 + (o.px || 0), -200 + (o.py || 0), 1260, 2239); m.filter = 'none'; });
    TXS = .9; at2(540 + (o.x || 0), edge, s, draw); glints(u, o.gl ?? .2); flush([[box(-50, -50, 1200, 2100), '#FFD98A', .45, 'soft-light']]);
    on(main, () => { inside(box(0, edge, W, H - edge), () => { g.fillStyle = c.base; g.fill(box(0, 0, W, H)); wallCrop(k, W, H, -30, edge - 60, 1.25); }); dry(box(0, edge + 74, W, 150), SHADE, .3, 1.4, 0); const C = S([[-60, edge - 6], [260, edge - 10], [700, edge - 5], [1140, edge - 8], [1140, edge + 80], [600, edge + 86], [-60, edge + 80]]); g.fillStyle = c.cop; g.fill(C); dry(C, c.edge, .2, 1, 0); g.fillStyle = '#FFF3C2'; g.fill(box(0, edge - 4, W, 22)); line(C, INK, 1.1); });
    if (hands) { at2(540 + (o.x || 0), edge, s, hands); glints(u, .12); flush(); } TXS = .55;
  }
  const at2 = (x, y, s, f) => on(layer, () => at(x, y, s, 0, f));
  // Straight-on wall, people from behind: the shot that opens and closes the film.
  function facade(k, top, gy, o, people) {
    const c = WALL[k]; if (!o.noSky) full(m => m.drawImage(IM('sky'), -60, max(top, 0) - 1300, 1500, 1500)); if (o.over) on(main, o.over);
    on(main, () => { inside(box(-200, top, 1480, gy - top + 40), () => { g.fillStyle = c.base; g.fill(box(-200, top, 1480, 2400)); g.drawImage(IM(k), -80, top - 40, 1240, 2203); }); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#DDE0F8'; g.fill(box(-200, top, 1480, gy - top)); g.restore(); dry(box(-200, top + 30, 1480, 70), SHADE, .16, 1.6, 0); });
    on(main, () => { const C = S([[-220, top - 26], [200, top - 30], [700, top - 25], [1300, top - 29], [1300, top + 22], [600, top + 27], [-220, top + 23]]); g.fillStyle = c.cop; g.fill(C); dry(C, c.edge, .22, .8, 0); g.fillStyle = '#FFF3BE'; g.fill(box(-220, top - 25, 1520, 13)); line(C, INK, .9); });
    on(main, () => { const G = poly([[-220, gy], [200, gy - 4], [700, gy + 2], [1300, gy - 3], [1300, 2300], [-220, 2300]]); inside(G, () => { g.drawImage(IM('ground'), -220, gy - 20, 1540, 1540); g.fillStyle = '#CBD98F'; g.globalAlpha = .5; g.fill(G); g.globalAlpha = .95; g.globalCompositeOperation = 'multiply'; g.fillStyle = '#A3BEF2'; g.fill(poly([[-240, gy - 30], [1320, gy - 30], [1320, 1836], [700, 1815], [200, 1842], [-240, 1822]])); g.globalAlpha = .6; dry(box(-220, 1800, 1540, 90), '#9FAAE4', 1, 1.4, 0); }); line(S([[-220, gy], [200, gy - 6], [700, gy + 3], [1300, gy - 4]], true), INK, .8); for (let i = 0; i < 16; i++) { const x = -40 + i * 74 + rnd(i) * 40, y = gy + 8 + rnd(i + 3) * 14, s = 12 + rnd(i + 8) * 16; [[-7, -.8], [0, -1.2], [8, -.7]].forEach(([d, h]) => line(S([[x + d, y], [x + d * 1.8 + sin(now * 1.6 + i) * 3, y + h * s]], true), '#7F8F5B', 4, true)); } });
    people(); flush([[box(-300, top, 1700, 2400), '#C4C8F2', .6, 'multiply'], [box(-300, -400, 1700, 400 + top), '#FFD98A', .4, 'soft-light']]);
  }
  // The sea. The plate is cut into thin strips that breathe, more the nearer they are; sun strokes flicker on top.
  function sea(u, x, y, w, push = 0) { const I = IM('sea'), iw = I.naturalWidth, ih = I.naturalHeight, k = w / iw, hz = .3435, n = 210; main.drawImage(I, 0, 0, iw, ih * hz + 1, x - 40 - sin(u * .05) * 18, y - 14, w + 80, ih * hz * k + 15); const y0 = ih * hz, hh = ih - y0; for (let i = 0; i < n; i++) { const a = i / n, d = a * a, sy = y0 + a * hh, dy = (sin(a * 26 - u * 1.7) * 9 + sin(a * 11 - u * .9) * 13) * d, dx = sin(a * 40 + u * 1.4) * (2 + 9 * a), ss = cl(sy - dy, y0, ih - hh / n - 1); main.drawImage(I, 0, ss, iw, hh / n + 1.5, x - 14 + dx, y + (y0 + a * hh) * k, w + 28, hh / n * k + 1.6); }
    on(main, () => { g.lineCap = 'round'; for (let i = 0; i < 60; i++) { const a = rnd(i) ** 1.5, q = (u * (.7 + rnd(i + 4) * .6) + rnd(i + 2)) % 1, yy = y + (y0 + (.01 + a * .62) * hh) * k, xx = x + w * (.505 + (rnd(i + 6) - .5) * (.16 + a * .3)); g.globalAlpha = sin(q * PI) * .95; g.strokeStyle = i % 4 ? '#FFF6CE' : '#FFFFFF'; g.lineWidth = (3 + a * 9) * w / 1080; const l = (12 + a * 60) * w / 1080 * (.5 + rnd(i + 11)); g.beginPath(); g.moveTo(xx - l, yy); g.quadraticCurveTo(xx, yy - 3 - a * 5, xx + l, yy + 1); g.stroke(); } g.globalAlpha = 1; }); }
  // A strip of wall that passes close to the lens, moving the story one wall to the right.
  function band(k, x) { full(() => on(main, () => { reset(main); const w = 1500; g.save(); g.translate(x, 0); g.fillStyle = WALL[k].base; g.fill(box(0, 0, w, H)); g.drawImage(IM(k), 0, -60, w, w * 1.777); g.globalAlpha = .2; g.fillStyle = SHADE; g.fill(box(0, 0, w, H)); g.globalAlpha = 1; for (let i = 0; i < 420; i++) { const y = rnd(i) * H, l = 30 + rnd(i + 3) ** 2 * 230 + 60 * (1 + sin(y / 130)), r = i % 2; g.fillStyle = lerpc(WALL[k].base, WALL[k].edge, .1 + rnd(i + 7) * .2); g.fill(ell(r ? w : 0, y, l, 2 + rnd(i + 5) * 6)); } g.restore(); })); }

  // ---------- acting helpers ----------
  const walk = (f, X, dist, stride, hh = 34) => { const ph = dist / (stride / .6), ft = q => { q = (q % 1 + 1) % 1; if (q < .6) return [X + stride * (.5 - q / .6), 0, 0]; const s = (q - .6) / .4; return [X + stride * (-.5 + sm(s)), -sin(s * PI) * hh * f.bs, s < .5 ? sin(s * TAU) * .5 : -sin((s - .5) * TAU) * .25]; }, sw = cos(ph * TAU); return { x: X, fN: ft(ph), fF: ft(ph + .5), dy: -abs(sin(ph * TAU)) * 7 * f.bs, swing: sw * .12, hN: off(-.38 * sw, .88, PI / 2 + sw * .4, 'soft'), hF: off(.38 * sw, .88, PI / 2 - sw * .4, 'soft') }; };
  const blend = (a, b, k) => (s, f) => { const A = typeof a === 'function' ? a(s, f) : a, B = typeof b === 'function' ? b(s, f) : b; return k < .5 ? [mix(A[0], B[0], k), mix(A[1], B[1], k), mix(A[2], B[2], k), A[3], A[4], A[5]] : [mix(A[0], B[0], k), mix(A[1], B[1], k), mix(A[2], B[2], k), B[3], B[4], B[5] ?? A[5]]; };
  const pose = (t, k) => { let i = 0; while (i < k.length - 1 && t >= k[i + 1][0]) i++; if (i === k.length - 1) return k[i][1]; const [t1, b, dur = .2, ez = io] = k[i + 1], q = p(t, t1 - dur, t1); return q > 0 ? blend(k[i][1], b, ez(q)) : k[i][1]; };
  // The story told with the hands, the same for a child of five and for a woman of seventy: big, waves, a bird.
  const TELL = { up: [off(-.5, -.78, -2.2, 'open', -1, 1), off(.66, -.7, -.7, 'open', 1)], wide: [off(-.72, -.5, -2.5, 'open', -1), off(.86, -.34, -.35, 'open', 1)], wave: u => [off(.86 + sin(u * 9) * .08, -.1 + sin(u * 9) * .16, .1 + cos(u * 9) * .5, 'flat', 1), off(.92 + sin(u * 9) * .06, -.26 + sin(u * 9 + 1) * .13, .1 + cos(u * 9 + 1) * .5, 'flat', 1)], flap: u => [off(-.7, -.32 - sin(u * 15) * .4, -2.8 + sin(u * 15) * .7, 'flat', -1), off(.8, -.32 - sin(u * 15) * .4, -.35 - sin(u * 15) * .7, 'flat', 1)] };
  const eh = (h, d) => (a, f) => [max(-24 + d, a[0] + f.arm * .62 + d), -h - 45, .04, 'flat', -1], edgeHands = h => [eh(h, 0), eh(h, 26)];
  // front versions for the shots from over the edge
  const FT = (A, u) => ({ rest: [[-.62, .12, -1.9, 'soft', 1], [.62, .12, -1.24, 'soft', -1]], up: [[-.72, -.72, -2.1, 'open', 1], [.72, -.72, -1.04, 'open', -1]], wide: [[-.86, -.42, -2.6, 'open', 1], [.86, -.42, -.54, 'open', -1]], wave: [[-.8 + sin(u * 8) * .16, -.02 + cos(u * 8) * .12, -2.9 + sin(u * 8) * .4, 'flat', 1], [.8 + sin(u * 8) * .16, -.02 + cos(u * 8 + 1) * .12, -.25 + sin(u * 8) * .4, 'flat', -1]], flap: [[-1.05, -.24 + sin(u * 14) * .34, -2.9 - sin(u * 14) * .6, 'flat', 1], [1.05, -.24 + sin(u * 14) * .34, -.24 + sin(u * 14) * .6, 'flat', -1]], cheeks: [[-.44, -.2, -1.2, 'soft', 1], [.44, -.2, -1.94, 'soft', -1]] })[A];
  const fpose = (f, u, k, fx = 1) => { let i = 0; while (i < k.length - 1 && u >= k[i + 1][0]) i++; const n = k[min(i + 1, k.length - 1)], q = n === k[i] ? 0 : io(p(u, n[0] - .22, n[0])), A = FT(k[i][1], u), B = FT(n[1], u); return A.map((a, s) => { const b = B[s], m = a.map((v, j) => typeof v === 'number' ? mix(v, b[j], q) : q < .5 ? v : b[j]); return [m[0] * f.arm * fx, m[1] * f.arm + 34, m[2], m[3], m[4]]; }); };
  const HY = 838, SIDE = 1.2;
  const sideCam = (dx = 0, s = SIDE, cy = -442, rot = 0) => cam(s, -150 + dx, cy, rot);

  // ---------- shots. u = seconds since the shot began, d = its length ----------
  const S_ = {
    // A wall. A child who is not nearly tall enough.
    hook(u, d) {
      const t = two(u), f = KID(0), top = 318, gy = 1480, J = (t0, dur, h) => { const q = p(t, t0, t0 + dur); return q > 0 && q < 1 ? 4 * h * q * (1 - q) : 0; }, y = J(.34, .46, 105) + J(1.26, .54, 150), air = y > 0;
      const sq = keys(t, [[0, .1], [.26, .95], [.36, 0, out], [.8, 0], [.86, .8, out], [1.0, .3], [1.18, 1.05], [1.28, 0, out], [1.8, 0], [1.87, .95, out], [2.1, .2, back], [2.3, 0]]), reachUp = t < .3 ? p(t, .1, .3) : t < .82 ? 1 : t < 1.0 ? .4 : t < 1.85 ? 1 : max(0, 1 - p(t, 1.9, 2.15));
      const kick = air ? sin(t * 34) * 13 : 0, look = p(t, 2.12, 2.3);
      cam(mix(1.0, 1.045, sm(u / d)), 470, 1100); facade('chalk', top, gy, { over: () => { rays(-top, u, .75, 560); gull(mix(1000, 60, p(u, .25, 1.75)), top - 74 + sin(u * 5) * 22 + 46 * p(u, .25, .6), .92, u * 13); if (u > 1.5) gull(mix(1120, 640, p(u, 1.5, 2.8)), top - 120 + sin(u * 4) * 14, .6, u * 14); } }, () => {
        on(main, () => { g.globalAlpha = .34 * (1 - y / 320); g.fillStyle = '#3A3B78'; g.fill(ell(452, gy + 58, 58 - y * .12, 12)); g.globalAlpha = 1; });
        at(452, gy + 56 - y, 1.12, air ? sin(t * 20) * .05 : 0, () => backFig(f, { sq, fL: [-16, 0 - max(0, kick), kick * .02], fR: [16, 0 - max(0, -kick), kick * .02], cow: (air ? -.5 + p(t, .8, 1) : 0) + wob(t - .8, .5, 4, 5) + wob(t - 1.8, .6, 4, 4), swing: wob(t - .8, 8, 4, 6) + wob(t - 1.8, 10, 4, 5), hy: -6 * reachUp + sq * 8,
          aL: [mix(-34, -44 + (air ? sin(t * 38) * 8 : 0), reachUp), mix(84, -122, reachUp), mix(1.8, -1.75, reachUp), reachUp > .5 ? 'open' : 'soft'], aR: [mix(34, 48 - (air ? sin(t * 38) * 8 : 0), reachUp), mix(84, -126, reachUp), mix(1.3, -1.38, reachUp), reachUp > .5 ? 'open' : 'soft'],
          face: look > .35 ? { tx: mix(-1.7, -.95, look), ty: -.35 * look, brow: .8, browT: .9, smile: -.15, wide: .7, lid: blink(u, 2.55), cow: wob(t - 2.2, .4, 4, 4) } : null }));
      });
    },
    // She comes in from the left with her bag, as she always will.
    come(u, d) {
      const t = two(u), m = MUM(0), k = KID(0), xs = mix(-860, -340, sm(p(t, 0, 1.15)) * .35 + p(t, 0, 1.15) * .65), wk = t < 1.15, bend = keys(t, [[1.05, 0], [1.38, 1], [1.5, 1], [1.8, 0]]), put = t > 1.42, turn = t > .62, armsUp = p(t, 1.6, 1.82), bounce = turn && t < 1.5 ? 0 : abs(sin(t * 10.5)) * 16 * p(t, 1.7, 1.8);
      sideCam(keys(u, [[0, -60], [d, -10]]), mix(1.12, 1.2, sm(u / d)), mix(-505, -442, sm(u / d)));
      stage('chalk', HY, u, { behind: () => gull(700 - u * 420, -HY - 210 + sin(u * 3) * 26, .7, u * 11) }, () => {
        foot(xs, 92); foot(-120, 46);
        const w = wk ? walk(m, xs, xs + 860, 210) : { x: xs, fN: [xs - 16, 0], fF: [xs + 26, 0] };
        const bx = xs - 44 - 86 * p(t, 1.12, 1.42), by = wk ? -96 + w.dy : mix(-96, 0, out(p(t, 1.12, 1.42))), hx0 = put ? null : [bx - 2, by - 122, PI / 2, 'fist'];
        const kidPose = { x: -118, dy: -bounce, sq: keys(t, [[0, 0], [.1, .5], [.22, 0], [.3, .5], [.4, 0], [1.5, 0], [1.6, .4], [1.72, 0]]), lean: turn ? -.06 : .08 };
        const kf = { cow: sin(t * 14) * .1 };
        const kidFig = () => turn ? at(-118, 0, [-1, 1], 0, () => figure(k, { ...kidPose, x: 0, fN: [-14, -bounce * .8], fF: [18, -bounce], hN: blend(off(-.1, .9, 1.7, 'soft'), off(-.5, -.8, -2.2, 'open', -1, 1), armsUp), hF: blend(off(.2, .9, 1.4, 'soft'), off(.72, -.7, -.8, 'open'), armsUp), face: { ty: -.75, brow: .7, browT: .5, smile: mix(.1, .95, armsUp), open: armsUp * .55, lid: blink(u, 1.2), ...kf } })) : figure(k, { ...kidPose, fN: [-132, 0, t % .3 < .16 ? .3 : 0], fF: [-100, 0, t % .3 < .16 ? .3 : 0], hN: [-16, -245 - sin(t * 12) * 14, -1.35, 'open'], hF: [-2, -262 + sin(t * 12) * 14, -1.4, 'open'], face: { ty: -.8, brow: .6, smile: -.1, wide: .8, ...kf } });
        kidFig(); if (put) bag(bx, 0, { sq: wob(t - 1.42, .8, 3, 7) });
        figure(m, { ...w, lean: bend * .2 + (wk ? .04 : 0), sq: bend * .5, hN: hx0 || blend([bx + 10, -118, PI / 2, 'soft', 1, -1], off(-.02, .93, 1.6, 'soft'), p(t, 1.5, 1.85)), face: { ty: mix(mix(.35, .45, bend), t > 2.05 ? .5 : -.6, p(t, 1.75, 1.95)), tx: .66, smile: .75, brow: t > 1.8 && t < 2.1 ? .8 : .25, lid: blink(u, .8, 2.1) }, over: hx0 ? () => bag(bx, by, { held: 1, r: wk ? sin(t * 9) * .05 : 0 }) : null });
      });
    },
    // Down on her heels, up he goes, and then the slow heavy way up into the light.
    lift(u, d) {
      const t = two(u), m = MUM(0), k = KID(0), sq = keys(t, [[0, 0], [.42, .86], [.6, .91], [.82, .82], [1.1, .85], [1.2, .95, out], [1.4, .88], [1.84, .52, sm], [2.04, .6], [2.6, .06, sm], [2.72, 0]]), rN = keys(t, [[.1, 0], [.4, 1.15], [1.4, 1.15], [1.84, .7], [2.02, .6], [2.4, 0]]), hop2 = (a, b) => sin(p(t, a, b) * PI), fN2 = [keys(t, [[0, -370], [.1, -370], [.4, -436], [2.02, -436], [2.44, -140]]), -26 * cl((rN - .4) / .7) - 34 * hop2(2.02, 2.44) - 14 * hop2(.1, .4), rN], fF2 = [keys(t, [[0, -306], [.06, -306], [.32, -118]]), -22 * hop2(.06, .32), 0], on_ = t >= 1.16, strain = max(p(t, .6, .7) * (1 - p(t, .82, .9)), p(t, 1.2, 1.35)) * (1 - p(t, 2.45, 2.7)), x = keys(t, [[0, -340], [.42, -274], [1.3, -266], [2.02, -214], [2.55, -112]]), shake = strain * sin(t * 46) * 3.2, lean = keys(t, [[0, .02], [.42, .46], [.62, .5], [.84, .2], [.95, .24], [1.16, .1], [1.34, .42], [1.84, .26], [2.04, .05], [2.26, .2], [2.64, .05]]) + strain * sin(t * 31) * .012;
      const up = sm(p(u, 1.15, 2.75)); sideCam(-10, mix(1.2, 1.5, up), mix(-442, -640, up));
      stage('chalk', HY, u + 2.5, { behind: () => gull(640 - u * 260, -HY - 230 + sin(u * 3) * 26, .7, u * 11) }, () => {
        foot(x, 110); foot(fF2[0] + 10, 46); if (t > .3 && t < 2.1) foot(fN2[0] + 10, 40); bag(-540, 0);
        const mo = { x: x + shake, sq, lean, fN: fN2, fF: fF2, br: strain * 5, face: { tx: .62, ty: keys(t, [[0, .5], [.5, .35], [.8, -.1], [1.05, -.6], [1.3, .1], [2.3, -.1], [2.7, -.55]]), lid: strain > .4 ? .95 : blink(u, .4), browT: strain * -.5 + .3, brow: strain > .4 ? -.5 : .4, smile: strain > .4 ? -.2 : .8, wide: strain > .4 ? 1.25 : 1, blush: strain } };
        const jq = joints(m, mo), seat0 = [jq.sh[0] - 25, jq.sh[1] - 76];
        if (!on_) { // hands under his arms, a heave to the chest, a breath, and over her head
          const kx = keys(t, [[0, -118], [.3, -128], [.62, -128], [.82, -140, sm], [.94, -140], [1.16, seat0[0], sm]]), ky = keys(t, [[.56, 0], [.62, 8], [.82, -150, sm], [.94, -138], [1.06, -470, lin], [1.16, seat0[1] + 92, lin]]), hold = p(t, .3, .48), over = t > 1.03, dang = t > .62 ? sin(t * 26) * 9 : 0, hd = d => (a, f) => mid([a[0] + f.arm * .2, a[1] + f.arm * .8], [kx + (over ? -10 : 26) + d, ky - 118], hold);
          if (ky > -4) foot(kx, 44); const jm = over ? null : figure(m, { ...mo, hN: hd(0), hF: hd(-14) });
          const kd = { x: 0, dy: ky, sq: keys(t, [[.4, 0], [.56, .45], [.7, .1]]), lean: over ? .1 : -.1, fN: [-14 + dang, ky + (t > .62 ? 10 : 0), t > .62 ? .4 : 0], fF: [18 - dang, ky + (t > .62 ? 4 : 0), t > .62 ? .5 : 0], hN: over ? off(.5, -.5, -.7, 'open') : off(.6, -.35, -.5, 'soft'), hF: off(.8, -.3, -.4, 'open'), face: { ty: -.3, brow: .8, smile: 1, open: .6, joy: t > .7 && t < .98 ? 1 : 0, cow: ky < -4 ? .5 : 0 } };
          at(kx, 0, [over ? 1 : -1, 1], over ? 0 : (t > .62 ? .07 : 0), () => figure(k, kd)); if (jm) arm(jm, 1); else figure(m, { ...mo, hN: hd(0), hF: hd(26) }); }
        else { const reachT = p(t, 2.3, 2.62), wb = strain * sin(t * 9) * .1, hh0 = joints(m, mo).hd; carry(m, mo, k, { lean: .06 + wb * .8 + reachT * .3, neckA: wb * -.6, sy: 0, kick: sin(t * 8) * 5 * strain, hN: blend([hh0[0] + 22, hh0[1] - 62, .3, 'soft'], [-24, -HY - 44, .05, 'flat', -1], reachT), hF: blend([hh0[0] + 50, hh0[1] - 52, .5, 'soft'], [2, -HY - 46, .05, 'flat', -1], reachT), face: { ty: mix(mix(.25, -.2, p(t, 1.7, 2.2)), -.1, reachT), brow: .5 + reachT * .5, big: 1 + reachT * .15, smile: .5 + reachT * .4, open: strain * .22 + reachT * .5, cow: wb * -4 } }); }
      }, () => { });
    },
    // The face, from the other side. Whatever it is, we only get the face.
    see(u, d) {
      const t = two(u), f = KID(0), rise = keys(t, [[0, 150], [.2, 130], [.42, 60, out], [.5, 64], [.86, -4, out], [1.2, 2], [1.34, 8], [1.46, -34, back], [d, -28]]), told = t > 1.3;
      reverse('chalk', 'land', u, 4.25, 1370, () => { const h = told ? fpose(f, u, [[0, 'rest'], [1.52, 'up'], [1.86, 'wide']]) : null, o = { hL: h && h[0], hR: h && h[1], face: { tx: keys(t, [[0, 0], [.9, 0], [1.05, .35], [1.25, .3], [1.45, 0]]), ty: keys(t, [[0, -.5], [.8, -.2], [1.3, -.1], [1.5, -.35]]), brow: keys(t, [[0, .1], [.6, .6], [.9, 1.2]]), big: keys(t, [[.4, 1], [.85, 1.35]]), glint: 1, browT: .5, lid: blink(u, .62), smile: keys(t, [[.7, .1], [1.1, .9]]), open: keys(t, [[.75, .0], [.95, .45], [1.3, .5], [1.5, 1.05]]), cow: sin(t * 7) * .22, ex: keys(t, [[.9, 0], [1.05, 1], [1.3, .8], [1.45, 0]]), blush: .4 }, tilt: keys(t, [[1.4, 0], [1.6, .06], [1.9, -.05]]) };
        at(0, rise + 30, 1, 0, () => bust(f, o)); }, () => { if (!told) { [-1, 1].forEach(s => { const q = p(t, s < 0 ? .02 : .12, s < 0 ? .14 : .25); if (q > 0) grip(f, s * 74, 8 - 34 * (1 - q) ** 2, s); }); } }, { px: u * -14, gl: .26 });
      on(layer, () => { const q = p(u, .72, 1.28); if (q > 0 && q < 1) { g.save(); reset(g); gull(mix(1500, -420, q), 560 + sin(q * 3) * -80, 3.1, u * 16); g.restore(); flush(); } });
    },
    // She cannot see any of it. She listens.
    tell(u, d) {
      const t = two(u), m = MUM(0), k = KID(0), W1 = TELL.wave(t), h = i => pose(t, [[0, TELL.up[i]], [.34, TELL.wide[i]], [.78, W1[i]], [1.5, TELL.up[i]]]);
      cam(mix(2.0, 2.12, sm(u / d)), -96, -752); stage('chalk', HY, u + 5, { rays: .5 }, () => {
        const nod = keys(t, [[.55, 0], [.68, .5], [.82, 0], [.96, .45], [1.1, 0]]);
        carry(m, { x: -112, lean: .03 + sin(t * 3) * .015, br: sin(t * 3) * 2, face: { tx: .55, ty: -.62 + nod, ey: -.4, brow: keys(t, [[0, .2], [.3, .5], [1.2, .5], [1.35, 1.35]]), browT: keys(t, [[1.2, .1], [1.4, .7]]), smile: .85, open: keys(t, [[1.25, 0], [1.42, .3], [1.75, .1]]), wide: keys(t, [[1.25, 1], [1.42, .7]]), lid: blink(u, .42, 1.12) } }, k, { arms: 'back', lean: .14 + sin(t * 9) * .03, neckA: .02, kick: sin(t * 11) * 6, hN: h(0), hF: h(1), face: { tx: .6, ty: keys(t, [[0, -.1], [.4, .3], [1.1, .3], [1.4, .55]]), brow: .9, smile: 1, open: .5 + .45 * abs(sin(t * 8)), cow: sin(t * 9) * .2 } });
      });
    },
    // Bigger! She sways with it, and holds.
    big(u, d) {
      const t = two(u), m = MUM(0), k = KID(0), fl = TELL.flap(t), sw = sin(t * 7.5);
      sideCam(-20, 1.24, -470); stage('chalk', HY, u + 7, { behind: () => FLY.gulls(HY, u + .1) }, () => {
        foot(-125 + sw * 16, 96); bag(-430, 0);
        const st = p((t * 1.19) % 1, 0, .5), r = sw > 0; carry(m, { x: -122 + sw * 24, lean: sw * .07, sq: .05 + abs(sw) * .05, fN: [-142 + sw * 10, r ? 0 : -16 * abs(sw), r ? 0 : .25], fF: [-88 + sw * 20, r ? -20 * abs(sw) : 0, r ? -.25 : 0], swing: -sw * .16, face: { ty: -.5, smile: 1, open: .5, joy: 1, brow: .6 } }, k, { lean: .02 - sw * .13, neckA: -sw * .06, sy: -abs(sw) * 8, kick: sw * 12, hN: fl[0], hF: fl[1], face: { ty: -.2, joy: t > .7 ? 1 : 0, brow: 1, smile: 1, open: 1, cow: -sw * .5 } });
      });
      if (u > d - .17) band('chalk', mix(1240, -200, p(u, d - .17, d)));
    },
    // The next wall is a little higher. On her toes.
    w2(u, d) {
      const t = two(u), m = MUM(.22), k = KID(.25), h = 838, toe = keys(t, [[0, 0], [.42, 0], [.72, 1, back], [1.55, 1], [1.7, .55], [1.86, 1.05]]), sq = keys(t, [[0, .1], [.3, .04], [.5, .2], [.7, 0, out]]), tr = toe * sin(t * 40) * 2.2, hn = i => pose(t, [[0, edgeHands(h)[i]], [.95, edgeHands(h)[i]], [1.2, TELL.up[i]], [1.55, TELL.flap(t)[i], .15]]);
      sideCam(-230 * (1 - out(p(u, 0, .6)))); stage('pistachio', h, u, { behind: () => FLY.confetti(h, u + 1) }, () => {
        foot(-105, 92); bag(-400, 0, { a: .22 });
        carry(m, { x: -100 + tr, dy: -42 * toe, sq, lean: .02 + toe * .03, fN: [-122, -20 * toe, .44 * toe], fF: [-74, -20 * toe, .44 * toe], face: { tx: .6, ty: -.45, smile: .8, brow: .5, lid: toe > .8 && t < 1.2 ? .95 : blink(u, .25), open: keys(t, [[1.3, 0], [1.45, .4]]), blush: toe * .5 } }, k, { lean: .16, sy: -10 * wob(t - .7, 1, 3, 5), kick: sin(t * 9) * 5, hN: hn(0), hF: hn(1), face: { ty: keys(t, [[0, -.7], [.6, -.5], [.8, -.05]]), brow: keys(t, [[.6, .2], [.82, 1.1]]), big: keys(t, [[.6, 1], [.82, 1.2]]), smile: keys(t, [[.6, .2], [.85, 1]]), open: keys(t, [[.65, 0], [.85, .8]]), cow: wob(t - .7, .6, 3, 3) } });
      }, () => FLY.confetti(h, u + .2));
      if (u < .17) band('chalk', mix(-200, -1640, p(u, 0, .17))); if (u > d - .17) band('pistachio', mix(1240, -200, p(u, d - .17, d)));
    },
    // On her bag, in the snow.
    w3(u, d) {
      const t = two(u), m = MUM(.42), k = KID(.45), h = 850, s1 = p(t, .2, .42), s2 = p(t, .42, .8), B = 78, hy = -m.leg * (1 - keys(t, [[.2, .1], [.42, .3], [.82, .02, sm]]) * .62) - B * sm(s2), q = wob(t - .82, 1, 2.6, 3), x = mix(-150, -104, sm(s2)) + q * 10;
      sideCam(-230 * (1 - out(p(u, 0, .6)))); stage('rose', h, u, {}, () => {
        foot(-104, 100); bag(-104, 0, { a: .42, sq: sm(s2) * .8 + abs(q) * .5 }); const y1 = -mix(0, B - 6, sm(s1)) - sin(s1 * PI) * 26, y2 = -mix(0, B - 6, sm(p(t, .5, .74))) - sin(p(t, .5, .74) * PI) * 26;
        const strain = p(t, .4, .55) * (1 - p(t, .85, 1.05));
        carry(m, { hip: [x, hy], lean: mix(.12, .03, s2) + q * .06, fN: [mix(-170, -128, sm(p(t, .5, .74))), y2, 0], fF: [mix(-126, -76, sm(s1)), y1, 0], br: strain * 4, face: { tx: .6, ty: mix(.1, -.5, p(t, .8, 1.1)), lid: strain > .3 ? .95 : blink(u, 1.4), brow: strain ? -.4 : .5, browT: strain * -.4 + .2, smile: strain > .3 ? -.1 : .85, blush: .6 } }, k, { lean: .14 - q * .16, kick: q * 14, arms: 'back', hN: pose(t, [[0, (a, f) => [a[0] + 40, a[1] + 60, 1, 'soft']], [.95, edgeHands(h)[0]], [1.35, TELL.wide[0]]]), hF: pose(t, [[0, off(.62, -.2, -.2, 'open')], [.95, edgeHands(h)[1]], [1.35, TELL.wide[1]]]), face: { ty: mix(.1, -.1, s2), brow: 1, smile: 1, open: keys(t, [[.8, .1], [1, .7]]), joy: t > 1.45 ? 1 : 0, cow: q * .7 } });
      }, () => FLY.snow(h, u));
      if (u < .17) band('pistachio', mix(-200, -1640, p(u, 0, .17))); if (u > d - .17) band('rose', mix(1240, -200, p(u, d - .17, d)));
    },
    // On every book in the house.
    w4(u, d) {
      const t = two(u), m = MUM(.62), k = KID(.62), h = 856, wj = Math.exp(-t * 1.1), sw = sin(t * 11) * wj, pop = keys(t, [[0, .5], [.2, .62], [.5, -.02, back], [.7, 0]]);
      sideCam(-230 * (1 - out(p(u, 0, .6)))); stage('butter', h, u, {}, () => {
        foot(-104, 96); bag(-420, 0, { a: .62 }); const y = books(-104, 5, wj * 5 * sin(t * 11));
        carry(m, { hip: [-104 + sw * 20, -m.leg * (1 - pop * .2) + y], lean: .02 + sw * .09, fN: [-128 + sw * 9, y, 0], fF: [-78 + sw * 9, y, 0], swing: -sw * .2, face: { tx: .6, ty: -.4, smile: .7, brow: .7, lid: blink(u, .5, 1.2), open: .15 + abs(sw) * .4 } }, k, { lean: .14 - sw * .2, kick: sw * 20, hN: pose(t, [[0, edgeHands(h)[0]], [.72, edgeHands(h)[0]], [.95, off(.7, -.62, -.75, 'point')], [1.35, TELL.up[0]]]), hF: edgeHands(h)[1], face: { ty: mix(-.3, -.3, p(t, .4, .6)), tx: .7, brow: 1, smile: 1, open: keys(t, [[.4, .1], [.65, .7], [1.1, .4], [1.3, .9]]), cow: -sw * .6 } });
      }, () => FLY.planes(h, u + .2));
      if (u < .17) band('rose', mix(-200, -1640, p(u, 0, .17))); if (u > d - .17) band('butter', mix(1240, -200, p(u, d - .17, d)));
    },
    // On a chair, carried all this way.
    w5(u, d) {
      const t = two(u), m = MUM(.76), k = KID(.76), h = 862, pop = keys(t, [[0, .7], [.22, .82], [.62, 0, sm]]), jt = sin(u * 60) * 3 * sin(p(u, .3, 1.4) * PI), sway = wob(t - .62, 1, 2.4, 2.5);
      sideCam(-230 * (1 - out(p(u, 0, .6))) + jt, SIDE, -442 + jt * .6); stage('lilac', h, u, { behind: () => { } }, () => {
        foot(-104, 90); bag(-420, 0, { a: .76 }); chair(-104, sway * .02);
        carry(m, { hip: [-104 + sway * 8, -m.leg * (1 - pop * .15) - 146], lean: .03 + sway * .05, fN: [-128, -146, 0], fF: [-80, -146, 0], face: { tx: .6, ty: -.4, smile: .75, brow: pop > .3 ? -.3 : .5, lid: pop > .25 ? .95 : blink(u, 1.1), blush: .6 } }, k, { lean: .16 - sway * .1, hN: pose(t, [[0, edgeHands(h)[0]], [.85, edgeHands(h)[0]], [1.08, TELL.up[0]]]), hF: edgeHands(h)[1], face: { ty: -.1, brow: .9, smile: 1, open: keys(t, [[.4, .2], [.7, .9]]), joy: t > 1 ? 1 : 0, cow: -.3 + sin(t * 20) * .25 } });
      }, () => FLY.sparks(h, u + .4));
      if (u < .17) band('butter', mix(-200, -1640, p(u, 0, .17))); if (u > d - .17) band('lilac', mix(1240, -200, p(u, d - .17, d)));
    },
    // Faster now, almost a dance. One arm less every time.
    d1(u, d) { const t = two(u), m = MUM(.82), k = KID(.8), h = 866, pop = beat(t); sideCam(-30 * (1 - out(p(u, 0, .3)))); stage('rose', h, u, { tx: 160, behind: () => FLY.balloons(h, u) }, () => { foot(-104, 90); bag(-104, 0, { a: .8, sq: .7 }); const y = -76; carry(m, { hip: [-104, -m.leg * (1 - pop * .15) + y], lean: .04, fN: [-128, y], fF: [-78, y], face: { ty: -.4, smile: .9, joy: pop < .2 ? 1 : 0, brow: .5 } }, k, { lean: .1, hN: TELL.up[0], hF: TELL.up[1], face: { ty: -.3, smile: 1, open: .9, brow: 1, cow: -pop } }); }, () => FLY.balloons(h, u)); },
    d2(u, d) { const t = two(u), m = MUM(.86), k = KID(.85), h = 866, pop = beat(t), ly = mix(-182, -110, cl(pop)); sideCam(-30 * (1 - out(p(u, 0, .3)))); stage('pistachio', h, u, { tx: 220 }, () => { foot(-210, 90); bag(-420, 0, { a: .86 }); figure(k, { hip: [-62, ly - k.leg * (1 - pop * .3)], lean: .1, fN: [-104, ly, 0], fF: [-40, ly - 60, .5], hN: edgeHands(h)[0], hF: off(.5, -.8, -.9, 'open'), face: { ty: -.2, smile: 1, open: .8, brow: 1, cow: -pop } }); const hh = [-108, ly + 8, .1, 'cup', 1]; figure(m, { x: -232, sq: .42 + pop * .35, lean: .3, hN: hh, hF: [-96, ly + 8, .1, 'cup', 1], face: { ty: -.6, smile: .6, brow: .2, lid: pop > .2 ? .95 : 0, blush: .6 } }); }, () => FLY.bubbles(h, u + 1)); },
    d3(u, d) { const t = two(u), m = MUM(.9), k = KID(.9), h = 868, pop = beat(t); sideCam(-30 * (1 - out(p(u, 0, .3)))); stage('butter', h, u, { tx: 300 }, () => { foot(-90, 90); foot(-220, 80); bag(-420, 0, { a: .9 }); chair(-76, pop * -.03); figure(k, { hip: [-86, -146 - k.leg * (1 - pop * .24 - .12)], lean: .22, fN: [-110, -146], fF: [-60, -146], hN: edgeHands(h)[0], hF: TELL.up[1], face: { ty: -.1, smile: 1, open: .7, brow: 1, cow: -pop } }); figure(m, { x: -232, sq: .12, lean: .1, hN: [-146, -232, -.1, 'fist'], hF: [-134, -262, -.1, 'fist'], face: { ty: -.7, smile: .9, brow: .7 } }); }, () => FLY.kite(h, u)); },
    d4(u, d) { const t = two(u), m = MUM(.94), k = KID(.95), h = 870, pop = beat(t); sideCam(-30 * (1 - out(p(u, 0, .3)))); stage('lilac', h, u, { tx: 120 }, () => { foot(-90, 100); foot(-340, 80); bag(-90, 0, { a: .94, sq: .6 }); figure(k, { hip: [-92, -78 - k.leg * (1 - pop * .24 - .06)], lean: .14, fN: [-114, -78], fF: [-64, -78], hN: edgeHands(h)[0], hF: edgeHands(h)[1], face: { ty: -.1, smile: 1, open: .8, brow: 1, cow: -pop } }); figure(m, { x: -346 + (1 - pop) * 16, sq: .1 + pop * .2, lean: .24, hN: [-190, -296 - (1 - pop) * 30, -.6, 'flat'], hF: [-178, -346 - (1 - pop) * 30, -.6, 'flat'], face: { ty: -.5, smile: .7, lid: .95, brow: -.1, blush: .6 } }); }, () => FLY.leaves(h, u + 1)); },
    d5(u, d) { const t = two(u), m = MUM(.97), k = KID(.98), h = 872, pop = beat(t), hop = abs(sin(t * 8.4)) * 26; sideCam(-30 * (1 - out(p(u, 0, .3)))); stage('chalk', h, u, { tx: 260, behind: () => FLY.gulls(h, u + .4) }, () => { foot(-100, 100); foot(-300, 80); bag(-440, 0, { a: .97 }); figure(k, { x: -96, dy: -34 * (1 - pop), sq: pop * .3, lean: .12, fN: [-118, -22, .42], fF: [-66, -22, .42], hN: edgeHands(h)[0], hF: edgeHands(h)[1], face: { ty: -.1, smile: 1, open: .8, brow: 1, cow: -pop } }); figure(m, { x: -292, dy: -hop, fN: [-306, -hop, hop * .015], fF: [-270, -hop, hop * .015], lean: -.18, neckA: -.2, hN: off(.3, .5, .2, 'open'), hF: off(.6, .3, 0, 'open'), face: { ty: -1, smile: .8, brow: 1.1, open: .25 } }); }); if (u > d - .17) band('chalk', mix(1240, -200, p(u, d - .17, d))); },
  };
  const beat = t => keys(t, [[0, .75], [.12, .8], [.3, -.06, back], [.42, 0]]);
  const HL = 865;
  Object.assign(S_, {
    // The highest wall. Nobody has to be lifted any more.
    tall(u, d) {
      const t = two(u), k = KID(1), m = MUM(1), wk = p(t, 0, .78), x = mix(-560, -112, wk * .6 + sm(wk) * .4), h1 = p(t, .82, 1.08), tip = keys(t, [[1.05, 0], [1.2, -.22], [1.42, 1, back]]), mw = p(t, .15, 1.5), mx = mix(-1000, -505, mw), sit = keys(t, [[1.5, 0], [1.56, -.1], [1.86, 1]]);
      sideCam(keys(u, [[0, -210], [1.1, -110, out]]), 1.1, -480); stage('chalk', HL, u, { tx: 420, land: 'far', behind: () => { if (u > 1) gull(620 - (u - 1) * 420, -HL - 190 + sin(u * 3) * 26, .7, u * 11); } }, () => {
        foot(x, 100); foot(mx, 76);
        const w = wk < 1 ? walk(k, x, x + 560, 330, 42) : { x, fN: [x - 24, -22 * max(0, tip), .4 * max(0, tip)], fF: [x + 30, -22 * max(0, tip), .4 * max(0, tip)] };
        const by = sit > 0 || mw >= 1 ? 0 : -78; if (mw >= 1) bag(mx - 4, 0, { a: 1, sq: max(0, sit) * .8 });
        if (mw < 1) { const q = walk(m, mx, mx + 1000, 150, 26); figure(m, { ...q, lean: .06, hN: [mx + 60, -126 + q.dy, PI / 2, 'fist'], face: { ty: -.2, smile: .7, lid: blink(u, .5) }, over: () => bag(mx + 62, -4 + q.dy * .5 - 2, { held: 1, a: 1, r: sin(t * 9) * .05 }) }); }
        else figure(m, { hip: [mix(mx + 60, mx, sit), mix(-m.leg, -100, max(0, sit)) - (sit < 0 ? 0 : 0)], sq: max(0, sit) * .8, lean: mix(0, -.12, max(0, sit)), fN: [mx + 84, 0], fF: [mx + 116, 0], hN: off(.3, .72, 1.1, 'soft'), hF: off(.55, .66, 1, 'soft'), face: { ty: mix(.1, -.7, max(0, sit)), smile: .85, brow: .5 } });
        figure(k, { ...w, dy: w.dy ?? -28 * tip, sq: tip < 0 ? -tip : 0, lean: .03 + h1 * .1, hN: h1 ? blend(off(.1, .9, 1.4, 'soft'), eh(HL, 0), h1) : w.hN, hF: h1 ? blend(off(.2, .9, 1.4, 'soft'), eh(HL, 26), h1) : w.hF, face: { tx: .62, ty: mix(-.35, -.05, p(t, 1.1, 1.4)), brow: keys(t, [[1.1, .2], [1.45, 1]]), big: keys(t, [[1.15, 1], [1.45, 1.15]]), smile: keys(t, [[1.1, .3], [1.5, 1]]), open: keys(t, [[1.25, 0], [1.5, .6]]), cow: -h1 * .3 + sin(t * 9) * .12 } });
      });
      if (u < .17) band('chalk', mix(-200, -1640, p(u, 0, .17)));
    },
    // The same light, the same gulls. A laugh, and a turn to tell her.
    laugh(u, d) {
      const t = two(u), f = KID(1), rise = keys(t, [[0, 60], [.34, 0, back]]), turn = p(t, 1.28, 1.48);
      reverse('chalk', 'far', u, 3.35, 1400, () => { const L = f.arm;
        at(0, rise - 44, 1, 0, () => bust(f, { hx: turn * 4, br: sin(t * 13) * 3 * p(t, .7, .9), hL: [-30, 34, .1, 'flat', 1], eL: [-150, 40], hR: [mix(34, 128, io(turn)), mix(34, -96, io(turn)), mix(PI, 4.5, turn), turn > .5 ? 'open' : 'flat', -1], eR: [mix(150, 158, turn), mix(40, 34, turn)], tilt: keys(t, [[.7, 0], [.86, -.07], [1.0, .03], [1.14, -.05], [1.28, 0], [1.5, .06]]), face: { tx: keys(t, [[0, -.1], [.5, .15], [1.26, .1], [1.48, -.62]]), ty: keys(t, [[0, -.3], [.75, -.1], [.9, -.55], [1.2, -.4], [1.46, .3]]), brow: keys(t, [[0, .4], [.35, 1.1], [1.3, .9]]), browT: .4, big: keys(t, [[0, 1], [.35, 1.25], [.8, 1.1]]), glint: 1, joy: t > .74 && t < 1.27 ? 1 : 0, smile: 1, open: keys(t, [[0, .15], [.4, .5], [.75, .8], [.86, 1.05], [.95, .7], [1.04, 1.05], [1.14, .7], [1.3, .55], [1.5, .8]]), cow: sin(t * 7) * .22, blush: .35 } })); }, null, { px: u * -14, gl: .24 });
      on(layer, () => { const q = p(u, .12, .74); if (q > 0 && q < 1) { g.save(); reset(g); gull(mix(1500, -420, q), 480 + sin(q * 3) * -80, 3.1, u * 16); g.restore(); flush(); } });
    },
    // Far down there. Small, on her bag, waiting to be told, as always.
    down(u, d) {
      const t = two(u), m = MUM(1), z = mix(1, 1.13, sm(p(u, .2, d))), gx = 560, gy = 1010;
      cam(z, 540, 1000); const nod = keys(t, [[.75, 0], [.88, .5], [1.02, 0], [1.14, .35], [1.26, 0]]), ask = p(t, .5, .7);
      on(main, () => { g.drawImage(IM('ground'), -260, -140, 1600, 2200); g.globalAlpha = .4; g.fillStyle = '#CBD98F'; g.fill(box(-300, -200, 1700, 2400)); g.globalAlpha = 1;
        for (let i = 0; i < 34; i++) { const x = rnd(i) * 1200 - 60, y = rnd(i + 40) * 1500, s = 10 + rnd(i + 3) * 12; [[-6, -.7], [0, -1], [7, -.6]].forEach(([a, b]) => line(S([[x + a, y], [x + a * 1.8 + sin(u * 2 + i) * 2, y + b * s]], true), '#93A265', 3.4, true)); }
        // the shadow of the wall, and of the one who leans on it
        g.save(); g.globalCompositeOperation = 'multiply'; const hx = 330 + sin(u * 1.4) * 3, HP = S([[-300, 640], [60, 638], [120, 636], [176, 632], [206, 574], [272, 552], [286, 512], [258, 466], [246, 400], [262, 336], [292, 306], [282, 262], [312, 292], [326, 236], [344, 290], [374, 262], [376, 308], [404, 340], [416, 402], [402, 468], [376, 512], [390, 552], [456, 574], [486, 632], [540, 636], [620, 638], [1400, 640], [1400, 1100], [1400, 2300], [500, 2300], [-300, 2300], [-300, 1100]].map(q => [q[0] + hx - 330, q[1]])); g.fillStyle = '#A0BDF2'; g.fill(HP); g.restore(); dry(box(-300, 636, 1700, 60), '#8C96DA', .35, 1.2, 0); });
      // seen from above: a head, a coat like a bell, two boots
      on(main, () => { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .5; g.fillStyle = '#6E76B8'; g.fill(ell(gx - 34, gy + 70, 150, 44)); g.restore(); });
      at(gx, gy, 1.12, 0, () => { at(8, 98, [1.16, .82], 0, () => bag(0, 0, { a: 1, sq: 1 })); [-1, 1].forEach(s => at(s * 30, 112, .8, s * .14, () => { const B = S([[-20, -26], [-22, 6], [-14, 20], [14, 20], [22, 6], [20, -26]]); sil([B], m.boot); }));
        const P = S([[-30, -46], [-74, -14], [-104, 52], [-92, 88], [0, 100], [92, 88], [104, 52], [74, -14], [30, -46]]); sil([P], m.coat); side(P, 18, -8, m.coatSh, .5); inside(P, () => { line(S([[2, -20], [4, 104]], true), m.coatSh, .8); [6, 46].forEach(y => sil([ell(-9, y, 7, 7)], '#F2C84E', .7, { dry: 0 })); at(56, 62, 1, .1, () => { const Q = poly([[-15, -14], [15, -13], [14, 14], [-15, 13]]); g.fillStyle = '#A9B98C'; g.fill(Q); line(Q, INK, .6); }); });
        [-1, 1].forEach(s => { sil([{ p: S([[s * 66, 0], [s * 84, 44], [s * 40, 66]], true), w: 34 }], m.coat, 1, { dry: 0 }); hand(m, s * 40, 66, s < 0 ? .5 : PI - .5, 'soft', s < 0 ? -1 : 1, .85); });
        at(0, -62 - ask * 3, m.r / 100, sin(t * 2.4) * .03 + ask * .06, () => head(m, { tx: -.16, ty: -1.0 + nod * .9, brow: mix(.4, 1.25, ask), browT: .5, big: 1.12, smile: .95, open: keys(t, [[.45, 0], [.62, .22], [1.3, .1]]), lid: blink(u, .3, 1.5), ey: -.5, sh: .2, joy: 0 })); });
      flush([[box(-300, -300, 1700, 2600), '#C0C4F0', .5, 'multiply']]);
      // the edge we look over, and the hands on it
      cam(mix(1, 1.05, sm(u / d)), 540, 960); on(main, () => { const y = 1610, C = poly([[-200, y], [1300, y], [1300, 2100], [-200, 2100]]); g.fillStyle = WALL.chalk.cop; g.fill(C); inside(C, () => { g.globalAlpha = .7; g.drawImage(IM('chalk'), -100, y - 300, 1300, 2300); g.globalAlpha = 1; g.fillStyle = '#FFF3C2'; g.fill(box(-200, y, 1500, 26)); }); line(S([[-200, y], [400, y - 4], [1300, y + 2]], true), INK, 1.3); });
      const f = KID(1); at(0, 0, 1, 0, () => { sil([{ p: S([[70, 2100], [170, 1830], [226, 1700]], true), w: 150 }, { p: S([[1010, 2100], [912, 1830], [856, 1700]], true), w: 150 }], f.coat); hand(f, 232, 1690, -1.32, 'flat', 1, 3.1); hand(f, 850, 1690, -1.82, 'flat', -1, 3.1); }); flush([[box(-300, -300, 1700, 2600), '#FFD98A', .4, 'soft-light']]);
    },
    // The laugh goes. The wall under the hands. And her.
    know(u, d) {
      const t = two(u), f = KID(1), sink = keys(t, [[1.5, 0], [d + .02, 250, inn]]);
      reverse('chalk', 'far', u + 3, 3.55, 1400, () => { at(0, -44 + sink, 1, 0, () => bust(f, { hL: [-30, 34 - 0, .1, 'flat', 1], eL: [-150, 40], hR: [mix(128, 40, io(p(t, .1, .5))), mix(-96, 34, io(p(t, .1, .5))), mix(4.5, PI + .1, p(t, .1, .5)), t < .3 ? 'soft' : 'flat', -1], eR: [156, mix(34, 40, p(t, .1, .5))], tilt: keys(t, [[0, .05], [.5, .0], [1.2, -.03]]), br: sin(t * 3) * 3, face: { tx: keys(t, [[0, -.62], [.55, -.62], [.78, 0], [1.05, 0], [1.25, -.5]]), ty: keys(t, [[0, .35], [.55, .4], [.78, .75], [1.05, .75], [1.25, .4]]), ey: .5, ex: keys(t, [[0, -.4], [.6, -.5], [.78, 0], [1.05, 0], [1.25, -.7]]), brow: keys(t, [[0, .7], [.5, .35], [1.25, .7]]), browT: keys(t, [[.1, .3], [.55, 1.1], [1.2, 1.7]]), big: 1.1, glint: 1, smile: keys(t, [[0, .9], [.45, .05], [.9, -.25], [1.35, -.05]]), open: keys(t, [[0, .5], [.35, .12], [.55, 0], [.85, .16], [1.1, .1]]), wide: keys(t, [[0, 1], [.5, .7]]), lid: blink(u, .5, 1.08), cow: sin(t * 5) * .16 } })); }, null, { px: -30, gl: .12 });
    },
    // Down where she is. This is what she has been looking at.
    level(u, d) {
      const t = two(u), m = MUM(1), k = KID(1), gy = 1470, dn = keys(t, [[0, 0], [.42, 1.12, sm], [.6, 1]]), look = keys(t, [[1.05, 0], [1.28, 1]]), up = keys(t, [[.35, 0], [.6, 1], [1.0, 1], [1.2, 0]]);
      cam(mix(1.0, 1.05, sm(u / d)), 560, 1220); facade('chalk', -260, gy, {}, () => {
        on(main, () => { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .55; g.fillStyle = '#7B84C4'; g.fill(ell(370, gy + 62, 170, 20)); g.fill(ell(715, gy + 66, 150, 20)); g.restore(); });
        at(370, gy + 60, 1.12, 0, () => { bag(0, 0, { a: 1, sq: .9 }); backFig(m, { hipY: -84, hemK: .55, noLegs: 1, hr: sin(t * 2) * .02 + keys(t, [[1.3, 0], [1.5, .07]]), hy: -4, aL: [-36, 118, 1.9, 'soft', 1], aR: [36, 118, 1.2, 'soft', -1], br: 0, face: t > 1.42 ? { tx: mix(1.75, 1.15, p(t, 1.42, 1.62)), ty: -.35, smile: .9, brow: .8, lid: 0 } : null }); });
        at(720, gy + 66, 1.12, 0, () => backFig(k, { sq: dn * 1.16, dy: dn * 74, hemK: 1, hr: up * -.04, hy: up * 10, lean: -6 * dn, cow: wob(t - .42, .5, 3, 4) - up * .3, aL: [-44 - 20 * dn, 190 + 0 * dn, 1.8, 'soft'], aR: [mix(40, 96, dn), mix(270, 190, dn), 1.3, 'soft'], fL: [-46, 0], fR: [46, 0], face: look > .35 ? { tx: mix(-1.8, -1.05, look), ty: mix(-.3, .18, look), brow: .8, browT: 1.4, smile: keys(t, [[1.3, -.1], [1.7, .45]]), lid: blink(u, 1.62), cow: 0 } : null }));
      });
    },
    // Climb on. Me? Oh, stop it. Is anybody looking?
    offer(u, d) {
      const t = two(u), k = KID(1), m = MUM(1), duck = keys(t, [[0, .0], [2.1, 0], [2.4, 1], [2.96, 1], [3.08, 1.25, out], [3.3, 1]]), X = -250, pat = p(t, .15, .3) * (1 - p(t, .95, 1.1)), pz = abs(sin((t - .3) * 9)) * 16 * pat, climb = t >= 2.98;
      sideCam(mix(-150, -95, sm(p(u, 2.2, d))), mix(1.27, 1.32, sm(p(u, 2, d))), -355); stage('chalk', HL, u, { tx: 420, land: 'far' }, () => {
        foot(X, 130); foot(X + 154, 46); foot(-575, 80); bag(-485, 0, { a: 1, sq: keys(t, [[2.52, 0], [2.64, .9], [2.96, .9], [3.06, 0]]) });
        const ko = { hip: [X, -206 + duck * 12], sq: .9, lean: mix(.16, .62, min(1.1, duck)), slump: duck * .1, fN: [X - 122, -26, 1.15], fF: [X + 144, 0], face: t < 1.9 ? { tx: keys(t, [[0, .4], [.14, -.9], [2, -.9]]), ty: -.05, smile: .9, brow: .9, browT: .5, open: keys(t, [[.2, 0], [.35, .4], [1.0, .4], [1.2, .05]]), lid: blink(u, .9) } : { tx: .62, ty: keys(t, [[1.9, 0], [2.4, .5]]), smile: climb ? .3 : .8, lid: climb && t < 3.3 ? .95 : blink(u, 2.2), brow: .3, blush: climb ? .8 : .2 } };
        const jk = joints(k, ko); ko.hN = (a, f) => pat > .05 ? [a[0] - 44, a[1] - 4 - pz, -2.6, 'flat', -1, 1] : climb ? [jk.sh[0] + 96, jk.sh[1] + 60, -.4, 'fist'] : [X + 146, -258 + duck * 14, .7, 'soft']; ko.hF = climb ? [jk.sh[0] + 120, jk.sh[1] + 46, -.4, 'fist'] : [X + 172, -262 + duck * 14, .7, 'soft'];
        if (!climb) {
          const no = p(t, .62, .8) * (1 - p(t, 1.5, 1.7)), wv = sin(t * 15) * .5, who = t > 1.62 && t < 2.26, st = p(t, 2.3, 2.54), hop = p(t, 2.56, 2.98), sway = sin(t * 9) * no;
          const mo = { x: -575, dy: 0, lean: -.1 * no + st * .05, br: no * sin(t * 26) * 3 };
          mo.hN = no > .02 ? blend(off(.2, .8, 1.3, 'soft'), off(.5, .12 + wv * .16, -1.0 + wv, 'open', 1), no) : who ? off(.32, .1, -1.2, 'soft') : off(.22, .82, 1.3, 'soft'); mo.hF = no > .02 ? blend(off(.36, .8, 1.3, 'soft'), off(.72, .06 - wv * .16, -1.0 - wv, 'open', 1), no) : off(.4, .8, 1.3, 'soft');
          mo.face = { tx: .62 + sway * .28, ty: keys(t, [[0, -.2], [.6, .1], [1.6, 0], [2.3, .1]]), smile: 1, joy: no > .5 && t > .86 ? 1 : 0, brow: keys(t, [[.2, .3], [.4, 1.2], [.7, .7], [2.3, .9]]), browT: .5, open: keys(t, [[.35, .1], [.5, .35], [.75, .8], [1.5, .6], [1.7, .05], [2.25, .05], [2.4, .3]]), lid: blink(u, 1.95), blush: .5 + no * .5 };
          if (who) { const lk = t < 1.94; mo.face = { tx: lk ? 1.25 : .9, ty: .05, smile: .5, wide: .7, brow: .9, big: 1.05, ex: lk ? .6 : .5, blush: .8, lid: 0 }; }
          const B = 74; if (st > 0) { const sx = mix(-575, -485, sm(st)); Object.assign(mo, { hip: [sx, -m.leg * (1 - .1 * sin(st * PI)) - B * sm(st)], x: undefined, fN: [mix(-590, -503, sm(p(t, 2.4, 2.54))), -B * sm(p(t, 2.4, 2.54)) - sin(p(t, 2.4, 2.54) * PI) * 20], fF: [mix(-554, -461, sm(p(t, 2.3, 2.44))), -B * sm(p(t, 2.3, 2.44)) - sin(p(t, 2.3, 2.44) * PI) * 20], hN: [jk.sh[0] - 10, jk.sh[1] - 20, .4, 'soft'], hF: [jk.sh[0] + 20, jk.sh[1] - 26, .4, 'soft'] }); }
          if (hop > 0) { const s0 = [-485, -m.leg - B], s1 = [jk.sh[0] - 34, jk.sh[1] - 26], a1 = sm(p(hop, 0, .4)), a2 = sm(p(hop, .4, 1)), bkp = q => [mix(jk.hip[0] - 62, jk.sh[0] - 66, q), mix(jk.hip[1] - 18, jk.sh[1] + 20, q)], b1 = bkp(0), b2 = bkp(.5), h1 = [-436, -300]; Object.assign(mo, { hip: mid(mid(s0, h1, a1), s1, a2), sq: .3, fN: [...(a2 < .55 ? mid([-503, -B], b1, a1) : b2), mix(0, -.5, a1)], fF: a2 <= 0 ? [-461, -B, .35 * a1] : [...mid(b1, b2, .75), -.5] }); if (a1 < 1) mo.fN[1] -= 34 * sin(a1 * PI); mo.face = { ...mo.face, lid: .95, open: .3, brow: .9 }; }
          if (who && t < 1.94) { figure(k, ko); at(-575, 0, [-1, 1], 0, () => figure(m, { ...mo, x: 0 })); } else if (hop > 0 || st > .3) { figure(k, ko); figure(m, mo); } else { figure(m, mo); figure(k, ko); }
        } else { const h0 = jk.hd; carry(k, ko, m, { lean: -.02 + wob(t - 3, .12, 3, 5), arms: 'back', hN: [h0[0] - 52, h0[1] - 26, 1.9, 'soft', 1, -1], hF: off(.7, .1 - wob(t - 3, .5, 3, 5), .1, 'open'), face: { ty: .2, smile: .7, open: keys(t, [[3.0, .5], [3.25, .15]]), brow: 1.1, browT: .6, lid: t < 3.2 ? .95 : 0, blush: .8 } }); }
      });
    },
    // The same slow way up, the other way round.
    up(u, d) {
      const t = two(u), k = KID(1), m = MUM(1), sq = keys(t, [[0, .96], [.2, 1.0], [.62, .6, sm], [.86, .68], [1.5, .12, sm], [1.75, .08]]), rN = keys(t, [[.2, 1.15], [.62, .75], [.86, .7], [1.24, 0]]), fN2 = [keys(t, [[.84, -372], [1.26, -158]]), -26 * cl((rN - .4) / .7) - 34 * sin(p(t, .84, 1.26) * PI), rN], fF2 = [-106, 0], strain = p(t, .05, .2) * (1 - p(t, 1.5, 1.7)), x = keys(t, [[0, -250], [.25, -250], [1.0, -226], [1.5, -128]]), sway = strain * sin(t * 8.5) * .09, shake = strain * sin(t * 46) * 3;
      const q = sm(p(u, .1, 1.7)); sideCam(mix(-95, 10, q), mix(1.32, 1.42, q), mix(-355, -780, q)); stage('chalk', HL, u + 3.5, { tx: 420, land: 'far', rays: .8, behind: () => gull(700 - u * 300, -HL - 250 + sin(u * 3) * 26, .7, u * 11) }, () => {
        foot(x, 130); foot(-96, 46); if (t < .9) foot(-362, 40); bag(-485, 0, { a: 1 });
        const ko = { x: x + shake, sq, lean: keys(t, [[0, .52], [.62, .3], [.86, .04], [1.1, .16], [1.55, .03]]) + sway * .4, fN: fN2, fF: fF2, br: strain * 4, face: { tx: .62, ty: keys(t, [[0, .4], [1.4, .1], [1.8, -.6]]), lid: strain > .4 ? .95 : 0, brow: strain > .4 ? -.4 : .8, browT: strain > .4 ? -.12 : .5, smile: strain > .4 ? -.15 : .9, wide: strain > .4 ? 1.2 : 1, blush: strain } }, jk = joints(k, ko), h0 = jk.hd, lit = p(t, 1.45, 1.7);
        carry(k, ko, m, { arms: 'back', lean: .02 - sway * 1.2 + lit * .12, neckA: sway * .8 + lit * .1, kick: sway * 60, hN: blend([h0[0] - 52, h0[1] - 26, 1.9, 'soft', 1, -1], eh(HL, 0), p(t, 1.72, 1.98)), hF: blend(off(keys(t, [[0, .7], [.9, .82], [1.4, .5]]), keys(t, [[0, .1], [.62, -.12], [1.4, -.62]]) + sway * .8, keys(t, [[0, .1], [1.4, -.8]]), 'open'), eh(HL, 26), p(t, 1.6, 1.9)), face: { ty: mix(.25, -.15, lit), lid: t < 1.62 && t > .3 ? .95 : 0, big: 1 + p(t, 1.7, 1.9) * .3, brow: keys(t, [[0, .9], [.4, .1], [1.5, .3], [1.85, 1.3]]), browT: .8, smile: keys(t, [[0, .6], [.4, .1], [1.6, .2], [2.1, .7]]), open: keys(t, [[0, .2], [.3, .08], [1.6, .05], [1.95, .55]]), wide: keys(t, [[1.6, 1], [1.95, .75]]) } });
      });
      const fl = p(u, d - .5, d); if (fl > 0) full(c => { const G = c.createRadialGradient(900, 700, 60, 900, 700, 1500); G.addColorStop(0, `rgba(255,248,222,${fl})`); G.addColorStop(1, `rgba(255,240,196,${fl * fl})`); c.fillStyle = G; c.fillRect(0, 0, W, H); });
    },
    // Over the wall.
    sea(u, d) {
      const go = io(p(u, 0, 1.25)), z = mix(1.12, 1.0, out(p(u, 0, d))), edge = mix(1240, 2140, go);
      full(() => on(main, () => { reset(main); g.translate(540, 700); g.scale(z, z); g.translate(-540, -700); sea(u, 0, mix(70, 0, go), 1080); g.save(); gull(mix(1240, 260, p(u, .5, d + .6)), 330 + sin(u * 2.4) * 26, .62, u * 9); gull(mix(1360, 420, p(u, .6, d + .9)), 250 + sin(u * 2.2 + 1) * 22, .4, u * 10 + 1); gull(mix(-200, 560, p(u, .9, d + 1.4)), 560 + sin(u * 2) * 20, .34, u * 10 + 2, 1); gull(mix(1500, -300, p(u, 1.5, 2.6)), 980 - sin(p(u, 1.5, 2.6) * 3) * 120, 1.7, u * 12); g.restore(); reset(main);
        if (edge < 2060) { g.save(); g.fillStyle = WALL.chalk.base; g.fill(box(-20, edge, 1120, 900)); g.drawImage(IM('chalk'), -40, edge - 30, 1200, 2130); const C = poly([[-60, edge - 6], [1140, edge - 10], [1140, edge + 104], [-60, edge + 100]]); g.fillStyle = WALL.chalk.cop; g.fill(C); g.fillStyle = '#FFF3C2'; g.fill(box(-60, edge - 6, 1200, 26)); line(C, INK, 1.3); g.restore(); } }));
      const w = 1 - p(u, 0, .7); if (w > 0) { tintAll('#FFF6DC', w, 'source-over'); }
    },
    // Her face, and then her hands, exactly the way the child did it.
    her(u, d) {
      const t = two(u), f = MUM(1), told = t > 1.0, h = told ? fpose(f, u, [[0, 'cheeks'], [1.22, 'up'], [1.56, 'wide'], [1.95, 'up']], .84) : null, zz = keys(t, [[0, 1], [.98, 1], [1.26, .74, io]]);
      reverse('chalk', 'far', u, 3.45, 1400, () => { at(0, keys(t, [[0, -40], [.9, -36], [1.05, -26], [1.18, -30, back]]), zz, 0, () => bust(f, { br: sin(t * 4) * 4, hL: h ? h[0] : FT('cheeks', u)[0].map((v, i) => i < 2 ? v * f.arm + (i ? 34 : 0) : v), hR: h ? h[1] : FT('cheeks', u)[1].map((v, i) => i < 2 ? v * f.arm + (i ? 34 : 0) : v), eL: h ? null : [-112, 62], eR: h ? null : [112, 62], tilt: keys(t, [[0, 0], [.7, -.05], [1.15, 0], [1.4, .07], [1.75, -.06]]), face: { tx: keys(t, [[0, -.12], [.7, .14], [1.2, 0]]), ty: keys(t, [[0, -.35], [1, -.25], [1.25, -.45]]), brow: keys(t, [[0, 1.1], [1, .9], [1.2, 1.2]]), browT: .8, big: 1.28, glint: 1, lid: blink(u, .62), smile: keys(t, [[0, .55], [.6, .9]]), open: keys(t, [[0, .28], [.9, .3], [1.2, .95], [1.5, .75], [1.8, 1]]), blush: .5, joy: t > 1.6 ? 1 : 0 } })); }, null, { px: u * -14 - 20, gl: .24 });
      on(layer, () => { const q = p(u, .3, .92); if (q > 0 && q < 1) { g.save(); reset(g); gull(mix(1500, -420, q), 430 + sin(q * 3) * -80, 3.1, u * 16); g.restore(); flush(); } });
    },
    // The one below cannot see a thing. Listens, and nods.
    nod(u, d) {
      const t = two(u), m = MUM(1), k = KID(1), W1 = [off(.72 + sin(t * 9) * .1, -.5 + sin(t * 9) * .16, .1 + cos(t * 9) * .5, 'flat', 1), off(1.0 + sin(t * 9) * .06, -.42 + sin(t * 9 + 1) * .14, .1 + cos(t * 9 + 1) * .5, 'flat', 1)], h = i => pose(t, [[0, TELL.wide[i]], [.3, W1[i]], [1.0, TELL.up[i]], [1.35, TELL.wide[i]]]);
      cam(mix(1.96, 2.06, sm(u / d)), -100, -868); stage('chalk', HL, u + 5, { tx: 420, land: 'far', rays: .5 }, () => {
        const n = keys(t, [[.4, 0], [.54, .55], [.7, 0], [.84, .5], [1.0, 0]]);
        carry(k, { x: -118, sq: .12, lean: .03 + sin(t * 3) * .012, face: { tx: .55, ty: -.66 + n, ey: -.4, brow: keys(t, [[0, .3], [.3, .5], [1.05, .5], [1.2, 1.3]]), browT: keys(t, [[1.05, .2], [1.25, .8]]), smile: .9, open: keys(t, [[1.1, 0], [1.28, .3], [1.6, .15]]), wide: keys(t, [[1.1, 1], [1.28, .75]]), lid: blink(u, .3, .98), glint: 1 } }, m, { arms: 'back', lean: .1 + sin(t * 9) * .025, neckA: -.12, kick: sin(t * 10) * 6, hN: h(0), hF: h(1), face: { tx: .6, ty: keys(t, [[0, -.2], [.4, .2], [1, .2], [1.3, .4]]), brow: 1, smile: 1, open: .5 + .4 * abs(sin(t * 8)), joy: t < .5 ? 1 : 0, big: 1.1 } });
      });
    },
    // One wall, two people, and for the first time both sides of it.
    end(u, d) {
      const t = two(u), k = KID(1), m = MUM(1), top = 850, gy = 1520, s = .84, z = mix(1.16, 1, out(p(u, 0, 2.3)));
      cam(z, 540, 960); full(() => { reset(main); main.translate(540, 960); main.scale(z, z); main.translate(-540, -960); sea(u + 1.4, -60, -335, 1200); });
      on(main, () => { gull(mix(1060, 420, p(u, 0, d + 1)), 300 + sin(u * 2.4) * 22, .6, u * 9); gull(mix(1140, 560, p(u, 0, d + 1)), 236 + sin(u * 2.1 + 1) * 18, .4, u * 10 + 1); gull(mix(-40, 330, p(u, 0, d + 1)), 520 + sin(u * 2) * 16, .36, u * 10 + 2, 1); });
      facade('chalk', top, gy, { noSky: 1 }, () => {
        on(main, () => { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .55; g.fillStyle = '#7B84C4'; g.fill(ell(530, gy + 52, 110, 15)); g.fill(ell(268, gy + 40, 76, 12)); g.restore(); });
        at(262, gy + 40, s, 0, () => bag(0, 0, { a: 1 })); const sw = sin(t * 2.2) * .012, W1 = sin(t * 8);
        at(540, gy + 50, s, sw, () => { const kq = .13, hp = -k.leg * (1 - kq * .5), sh = hp - k.torso * .985; const nd = keys(t, [[1.1, 0], [1.26, 1], [1.44, 0], [1.62, .9], [1.82, 0], [2.5, 0], [2.68, .8], [2.88, 0]]); sil([{ p: S([[-18, sh + 20], [-52, sh - 34]], true), w: k.r * .56 }], k.skin, 1); backFig(k, { sq: kq, hx: -84, hy: 14 + nd * 9, hr: -.12 - nd * .13, face: { tx: -1.0, ty: -.45 + nd * .5, smile: .95, joy: t > 1.5 ? 1 : 0, lid: blink(u, .7), brow: .7, cow: sin(t * 3) * .1 }, aL: [-46, -24, -.9, 'fist', -1, 1], aR: [46, -24, -2.2, 'fist', 1, -1] });
          const tl = pose1(u, [[0, 'wide'], [.7, 'up'], [1.5, 'wide'], [2.3, 'up']]); backFig(m, { x0: 36, hipY: sh + 2, hemK: .62, noLegs: 1, swing: sin(t * 3) * 5, hr: sin(t * 5) * .05, hx: sin(t * 5) * 3, lean: sin(t * 2.6) * 4, aL: tl(-1), aR: tl(1) }); });
      });
    },
  });
  // telling, seen from behind: named poses with quick eased changes
  const BT = (n, s, u) => ({ wave: [s * 150 + sin(u * 8) * 16, -10 + cos(u * 8) * 22, s < 0 ? PI + sin(u * 8) * .4 : sin(u * 8) * .4, 'flat'], up: [s * 92, -168, s < 0 ? -2.0 : -1.14, 'open'], wide: [s * 176, -66 + sin(u * 3) * 5, s < 0 ? -2.75 : -.39, 'open'] })[n];
  const pose1 = (u, k) => s => { let i = 0; while (i < k.length - 1 && u >= k[i + 1][0]) i++; const n = k[min(i + 1, k.length - 1)], q = n === k[i] ? 0 : io(p(u, n[0] - .24, n[0])), a = BT(k[i][1], s, two(u)), b = BT(n[1], s, two(u)); let an = a[2], bn = b[2]; if (s < 0) { if (an > 0) an -= TAU; if (bn > 0) bn -= TAU; } return [mix(a[0], b[0], q), mix(a[1], b[1], q), mix(an, bn, q), q < .5 ? a[3] : b[3], s < 0 ? -1 : 1]; };

  // model sheet for the author, past the end of the film
  function model(t) { main.setTransform(1, 0, 0, 1, 0, 0); main.fillStyle = '#EFE6D3'; main.fillRect(0, 0, W, H); g = main; const n = floor(t) - 900;
    if (n === 0) { LW = 5; at(0, 960, .95, 0, () => { figure(MUM(0), { x: 150, face: {} }); figure(MUM(.5), { x: 430 }); figure(MUM(1), { x: 700 }); }); at(0, 1860, .9, 0, () => { figure(KID(0), { x: 130 }); figure(KID(.5), { x: 420 }); figure(KID(1), { x: 750, hN: [900, -640, -.6, 'open'] }); }); }
    if (n === 1) { LW = 8; [MUM(0), MUM(.5), MUM(1), KID(0), KID(.5), KID(1)].forEach((f, i) => { [0, .8, 1.25].forEach((tx, k) => at(200 + k * 340, 190 + i * 300, 1.15, 0, () => head(f, { tx, smile: [.4, .8, -.2][k], open: [0, .6, .2][k], brow: [0, .7, -.2][k], browT: [0, 0, .6][k] }))); }); }
    if (n === 2) { LW = 6; at(0, 1000, 1, 0, () => { carry(MUM(0), { x: 260, face: { ty: -.3 } }, KID(0), { hN: [400, -860, -.3, 'open'] }); carry(MUM(.5), { x: 720, sq: .5, lean: .2 }, KID(.5), {}); }); at(0, 1890, .85, 0, () => { carry(KID(1), { x: 350, lean: .08 }, MUM(1), { hN: [520, -960, -.4, 'open'] }); figure(MUM(1), { x: 900, sq: .3, lean: .2 }); }); }
    if (n === 4) { LW = 5; [[MUM(0), 183], [KID(1), 226]].forEach(([f, l], r) => at(0, 620 + r * 640, .62, 0, () => { [0, .25, .5, .7, .86].forEach((q, i) => { const x = 200 + i * 340, hx = x - 60 + 60 * (1 - q); figure(f, { hip: [hx, -f.leg * (1 - q * .62)], sq: q, lean: q * .3, fN: q > .6 ? [hx - 165, -6, 1.15] : [x - 60 - 90 * q, 0, q * .5], fF: [x + 40 + 60 * q, 0] }); }); })); at(0, 1860, .62, 0, () => { figure(MUM(1), { x: 200, sq: .5, lean: .2 }); figure(MUM(.5), { x: 520, sq: .7, lean: .2 }); figure(KID(0), { x: 850, sq: .6 }); figure(KID(1), { x: 1100, sq: .5, lean: .1 }); figure(MUM(0), { x: 1450, sq: .5, lean: .2 }); }); }
    if (n === 3) { LW = 8; Object.keys(FING).forEach((k, i) => { hand(MUM(0), 150 + (i % 3) * 300, 300 + floor(i / 3) * 300, 0, k, 1, 3); }); at(300, 1300, 2, 0, () => head(KID(0), { back: true })); at(800, 1300, 2, 0, () => head(MUM(1), { back: true })); } }
  let ready = false; const order = Object.keys(SHOTS.at);
  function seek(t) {
    if (!ready && !(ready = [...document.images].every(i => i.complete && i.naturalWidth))) return; now = t; g = layer; reset(layer); layer.clearRect(0, 0, W, H); layer.globalAlpha = main.globalAlpha = 1; TXS = .55; LW = 6.5;
    if (t >= 900) return model(t);
    t = min(t, SHOTS.dur - 1e-4); let id = order[0]; for (const k of order) if (t >= SHOTS.at[k][0] - 1e-6) id = k;
    const [a, d] = SHOTS.at[id]; reset(main); main.fillStyle = '#EFE6D3'; main.fillRect(0, 0, W, H); S_[id](t - a, d); grain(.1);
  }
  return seek;
}

// name, length in seconds
const CUT = [['hook', 2.8], ['come', 2.5], ['lift', 3.1], ['see', 2.1], ['tell', 1.9], ['big', 1.4], ['w2', 2.1], ['w3', 1.9], ['w4', 1.7], ['w5', 1.6], ['d1', .5], ['d2', .5], ['d3', .5], ['d4', .5], ['d5', .75], ['tall', 2.1], ['laugh', 2.0], ['down', 1.9], ['know', 1.9], ['level', 2.0], ['offer', 3.4], ['up', 2.3], ['sea', 3.2], ['her', 2.2], ['nod', 1.7], ['end', 3.2]];
const T = { at: {}, dur: 0 }; for (const [k, d] of CUT) { T.at[k] = [T.dur, d]; T.dur = +(T.dur + d).toFixed(3); }
const IMG = ['brush', 'grain', 'chalk', 'pistachio', 'rose', 'butter', 'lilac', 'sky', 'land', 'far', 'ground', 'sea'];
// The theme is one question of four notes and its answer. The child sings it over every wall, a little quicker each time;
// it stops when the grown child looks down, and the mother gets it back over the sea.
const ASK = [67, 71, 74, 76], ANS = [79, 76, 74, 71, 72, 74, 67];
function sound(s) {
  const A = k => T.at[k][0], pl = (t, n, g = .17, o = {}) => s.pluck(t, n, { gain: g, ...o }), up = (t, ns, dt, g = .16, o = {}) => ns.forEach((n, i) => pl(t + i * dt, n, g, { pan: (i % 2 ? .22 : -.22), ...o }));
  const thud = (t, g = .3, f = 90, pan = 0) => { s.glide(t, .16, f, f * .45, { gain: g, pan, send: .08 }); s.air(t, .07, { gain: g * .5, low: 120, high: 900, pan, send: .05, shape: x => (1 - x) ** 2 }); };
  const step = (t, g = .1, pan = 0) => { s.glide(t, .08, 130, 70, { gain: g, pan, send: .05 }); s.air(t, .08, { gain: g * .9, low: 500, high: 2600, pan, send: .05, shape: x => (1 - x) ** 2 }); };
  const swish = (t, d = .3, g = .1, lo = 300, hi = 1800, pan = 0) => s.air(t, d, { gain: g, low: lo, high: hi, pan, send: .15 });
  const cry = (t, g = .05, pan = .4, k = 1) => [[0, .13, 1050, 1500], [.15, .2, 1520, 1000], [.42, .11, 1050, 1440], [.55, .16, 1450, 980]].forEach(([d, l, a, b]) => s.glide(t + d, l, a * k, b * k, { gain: g, pan, send: .6, trem: 38, shape: x => sin(x) })), sin = x => Math.sin(Math.PI * x);
  const creak = (t, d, f0, f1, g = .08) => s.glide(t, d, f0, f1, { gain: g, trem: 23, send: .1, shape: x => Math.sin(Math.PI * x) }), huff = (t, d = .25, g = .1, f = 700) => s.air(t, d, { gain: g, low: f * .5, high: f * 2.4, send: .05, shape: x => Math.sin(Math.PI * x) ** 1.5 });
  const pop = (t, g = .1, f = 500, pan = 0) => s.glide(t, .06, f, f * 2.2, { gain: g, pan, send: .2 }), wave = (t, d = 2.4, g = .1, pan = 0) => s.air(t, d, { gain: g * .95, low: 90, high: 430, pan, send: .2, shape: x => x < .38 ? (x / .38) ** 1.6 : ((1 - x) / .62) ** 1.8 }), laugh = (t, n = 4, f = 330, g = .07) => { for (let i = 0; i < n; i++) s.glide(t + i * .125, .09, f * (1.12 - i * .035), f * (.94 - i * .035), { gain: g, trem: 0, send: .15, shape: x => Math.sin(Math.PI * x) }); };
  let e = A('hook'); cry(e + .3, .06, .5); cry(e + 1.75, .035, .7, 1.1); swish(e + .3, .3, .08); thud(e + .82, .3, 120); step(e + .98, .06); swish(e + 1.22, .36, .1); thud(e + 1.81, .36, 110); [[.36, 74], [.44, 79], [1.28, 76], [1.38, 81]].forEach(([t, n]) => pl(e + t, n, .13, { dur: 1 })); pl(e + 2.15, 67, .12); pl(e + 2.4, 66, .1); s.pad(e, 2.8, [55, 62], { gain: .03, attack: .6, release: .8 });
  e = A('come'); [.05, .34, .62, .9, 1.14].forEach((t, i) => step(e + t, .13, -.6 + i * .12)); thud(e + 1.44, .32, 80, -.2); creak(e + 1.42, .14, 320, 210, .05); [[.05, 55], [.62, 59], [1.14, 62]].forEach(([t, n]) => pl(e + t, n, .13)); [1.72, 1.84, 1.96].forEach((t, i) => pl(e + t, [74, 76, 79][i], .12, { dur: .8 })); step(e + 1.9, .05, .2); step(e + 2.2, .05, .2);
  e = A('lift'); swish(e + .1, .4, .07, 200, 900); step(e + .5, .1); swish(e + .62, .26, .07); huff(e + .64, .22, .12); swish(e + .94, .24, .1, 300, 1500); s.glide(e + .98, .2, 430, 640, { gain: .05, send: .2, shape: sin }); thud(e + 1.17, .3, 100); huff(e + 1.2, .2, .09); s.glide(e + 1.15, 1.45, 98, 147, { gain: .12, trem: 9, send: .1, shape: x => Math.sin(Math.PI * x) ** .7 }); creak(e + 1.35, .45, 170, 210, .05); creak(e + 2.05, .5, 190, 260, .05); huff(e + 1.2, .5, .06, 500); huff(e + 1.95, .55, .07, 560); [55, 57, 59, 62, 64, 66, 67].forEach((n, i) => pl(e + 1.3 + i * .19, n, .08 + i * .012, { dur: .9 })); s.pad(e + 2.2, 1.6, [67, 74, 79], { gain: .03, attack: .7, release: .6 }); step(e + 2.62, .07, .3);
  e = A('see'); up(e + .72, [79, 83, 86, 91], .07, .1, { dur: 2, send: .6 }); s.pad(e + .5, 3.2, [55, 62, 67, 71], { gain: .034, attack: .6, release: 1 }); swish(e + .74, .5, .15, 200, 1400, .2); cry(e + .8, .045, 0); up(e + 1.3, ASK, .16, .19); swish(e + 1.3, .25, .06, 600, 3000);
  e = A('tell'); ANS.forEach((n, i) => pl(e + .05 + i * .22, n, .16)); [55, 60, 62].forEach((n, i) => pl(e + .05 + i * .6, n, .13)); [.55, .9].forEach(t => s.glide(e + t, .16, 210, 180, { gain: .05, shape: sin })); s.glide(e + 1.32, .26, 200, 300, { gain: .06, shape: sin });
  e = A('big'); [0, .42, .84, 1.24].forEach((t, i) => { thud(e + t, .16, 110, i % 2 ? .3 : -.3); pl(e + t, [55, 62, 59, 62][i], .14); }); laugh(e + .3, 4, 560, .06); laugh(e + .62, 5, 330, .06); up(e + .1, [79, 83, 86, 83, 79, 83, 86], .17, .1, { dur: .7 }); cry(e + .3, .04, .6); swish(e + 1.2, .4, .2, 160, 1200);
  // walls: the same question, each time from a different room of the year
  const wall = (k, tr, dt) => { const t = A(k); swish(t - .05, .3, .12, 160, 1000); return t; };
  e = wall('w2'); [.05, .2, .55, .75].forEach((t, i) => pop(e + t, .09, 420 + i * 90, .5)); [[.5, 67], [.72, 74]].forEach(([t, n]) => s.glide(e + t, .2, 440 * 2 ** ((n - 69) / 12), 440 * 2 ** ((n - 69) / 12), { gain: .05, trem: 0, pan: .5, send: .5, shape: x => 1 - x })); creak(e + .52, .24, 260, 380, .06); up(e + .78, ASK, .15, .18); up(e + 1.38, ANS.slice(0, 4), .15, .15); [55, 62, 59].forEach((n, i) => pl(e + .1 + i * .6, n, .13)); for (let i = 0; i < 4; i++) thud(e + .1 + i * .5, .07, 75, .5);
  e = wall('w3'); s.air(e, 1.9, { gain: .05, low: 350, high: 1000, pan: .4, send: .5, shape: x => Math.sin(Math.PI * x) * (.6 + .4 * Math.sin(x * 14)) }); for (let i = 0; i < 9; i++) { pl(e + .1 + i * .2, 98, .028, { dur: .3, pan: .5 }); pl(e + .1 + i * .2, 103, .02, { dur: .3, pan: .5 }); } step(e + .4, .09); creak(e + .45, .35, 180, 240, .05); thud(e + .8, .22, 85); up(e + .92, ASK.map(n => n - 2), .14, .18); pl(e + .1, 53, .13); pl(e + .8, 60, .13); laugh(e + 1.45, 3, 500, .045);
  e = wall('w4'); [.1, .5, .95, 1.3].forEach((t, i) => swish(e + t, .4, .06, 900, 3200, .6 - i * .35)); [.08, .26, .44].forEach((t, i) => { thud(e + t, .13, 150 - i * 12); creak(e + t, .1, 420, 300, .03); }); up(e + .52, ASK.map(n => n + 2), .13, .18); up(e + 1.06, [81, 78, 76, 73], .13, .14); pl(e + .1, 57, .13); pl(e + .6, 61, .13); pl(e + 1.1, 64, .12);
  e = wall('w5'); for (let i = 0; i < 12; i++) thud(e + .1 + i * .125, .06 + .07 * Math.sin(Math.PI * i / 12), 62, .5 - i * .06); [523, 659].forEach(f => s.glide(e + .12, .5, f, f * .985, { gain: .045, pan: .5, send: .7, shape: x => Math.sin(Math.PI * x) ** .5 })); creak(e + .2, .4, 200, 260, .05); up(e + .66, ASK.map(n => n + 4), .12, .17); up(e + 1.16, [83, 80, 78], .12, .13); pl(e + .1, 59, .13); pl(e + .6, 64, .13);
  ['d1', 'd2', 'd3', 'd4', 'd5'].forEach((k, i) => { const t = A(k), r = [55, 57, 59, 60, 62][i]; thud(t + .02, .26, 95); step(t + .25, .09, .3); pl(t, r, .17, { dur: .8 }); pl(t + .25, r + 7, .12, { dur: .6 }); up(t + .12, [ASK[0], ASK[1], ASK[2]].map(n => n + [0, 2, 4, 5, 7][i]), .12, .15, { dur: .8 }); if (i < 4) pop(t + .28, .06, 500 + i * 80, .4); }); cry(A('d5') + .25, .04, .5); step(A('d5') + .45, .06, -.4);
  // nobody has to be lifted
  e = A('tall'); swish(e - .05, .3, .1, 160, 1000); [.02, .3, .56, .8].forEach((t, i) => step(e + t, .13, -.4 + i * .15)); [.35, .6, .85, 1.1, 1.35].forEach((t, i) => step(e + t, .05, -.8 + i * .1)); thud(e + 1.6, .14, 85, -.6); [[.02, 55], [.56, 62]].forEach(([t, n]) => pl(e + t, n, .13)); s.pad(e + 1.0, 3.3, [55, 62, 67, 71], { gain: .034, attack: .9, release: .7 });
  e = A('laugh'); up(e + .08, [79, 83, 86, 91], .07, .1, { dur: 2, send: .6 }); swish(e + .12, .5, .15, 200, 1400, .2); cry(e + .2, .045, 0); laugh(e + .76, 5, 260, .08); up(e + 1.3, ASK, .13, .19);
  // and she is not beside him
  e = A('down'); pl(e + .1, 79, .1, { dur: 2.4, send: .6 }); pl(e + .62, 67, .13, { dur: 2 }); s.air(e, 1.9, { gain: .03, low: 200, high: 700, send: .4 }); s.glide(e + .56, .22, 230, 330, { gain: .035, send: .5, shape: sin });
  e = A('know'); pl(e + .55, 74, .11, { dur: 2.4, send: .6 }); pl(e + 1.15, 72, .11, { dur: 2.4, send: .6 }); huff(e + .72, .4, .03, 500); swish(e + 1.5, .4, .06, 200, 900);
  e = A('level'); step(e + .4, .1, .2); thud(e + .44, .14, 80, .2); s.pad(e + .2, 2.2, [43, 50, 55], { gain: .045, attack: .9, release: .8 }); [[.65, 67], [1.05, 71], [1.5, 74]].forEach(([t, n]) => pl(e + t, n, .13, { dur: 2.2, send: .5 }));
  e = A('offer'); [.32, .67, .98].forEach(t => thud(e + t, .1, 170, .2)); [0, .3, .6, .9, 1.2, 1.5, 1.8, 2.1].forEach((t, i) => pl(e + t + .1, [55, 62, 59, 62, 60, 64, 62, 66][i], .12, { dur: .5, bright: .2 })); laugh(e + .8, 5, 400, .06); [1.66, 1.97].forEach((t, i) => pl(e + t, [78, 77][i], .09, { dur: .4 })); step(e + 2.48, .08, -.3); step(e + 2.62, .08, -.3); creak(e + 2.6, .2, 300, 220, .05); swish(e + 2.72, .3, .08); thud(e + 3.0, .3, 90); huff(e + 3.04, .22, .1); laugh(e + 3.12, 2, 420, .04);
  e = A('up'); s.glide(e + .1, 1.4, 82, 123, { gain: .13, trem: 9, send: .1, shape: x => Math.sin(Math.PI * x) ** .7 }); creak(e + .25, .4, 150, 190, .05); creak(e + .95, .5, 170, 240, .05); huff(e + .15, .45, .06, 420); huff(e + .9, .5, .07, 480); [55, 57, 59, 62, 64, 66, 67, 69, 71, 74].forEach((n, i) => pl(e + .25 + i * .19, n, .08 + i * .01, { dur: 1 })); s.pad(e + 1.2, 1.5, [67, 74, 79, 83], { gain: .032, attack: 1, release: .4 });
  // the sea
  e = A('sea'); s.pad(e + .25, A('end') - e + 1.2, [43, 50, 59, 62], { gain: .05, attack: 1.4, release: 1.6 }); s.pad(e + .6, 4.6, [67, 71, 74], { gain: .026, attack: 1.6, release: 1.6 }); wave(e + .15, 2.5, .2, -.2); wave(e + 1.9, 2.5, .15, .3); wave(e + 3.9, 2.5, .09, -.3); wave(e + 5.7, 2.4, .08, .2); [[.5, 67], [1.05, 71], [1.6, 74], [2.3, 76]].forEach(([t, n]) => { pl(e + t, n, .2, { dur: 3, send: .6 }); pl(e + t, n - 12, .1, { dur: 3, send: .5 }); }); pl(e + .3, 43, .2, { dur: 3 }); pl(e + 1.6, 50, .15, { dur: 3 }); cry(e + 1.1, .05, .5); cry(e + 2.1, .03, -.5, 1.15);
  e = A('her'); cry(e + .32, .035, .1); swish(e + .32, .5, .09, 200, 1300, .1); huff(e + .1, .5, .03, 600); up(e + 1.14, ASK, .16, .2); pl(e + .05, 48, .16, { dur: 2.4 }); pl(e + 1.14, 55, .15, { dur: 2 });
  e = A('nod'); ANS.forEach((n, i) => pl(e + .02 + i * .21, n, .17)); [55, 60, 62].forEach((n, i) => pl(e + .02 + i * .55, n, .14)); [.5, .84].forEach(t => s.glide(e + t, .16, 150, 128, { gain: .06, shape: sin })); laugh(e + .1, 3, 420, .035);
  e = A('end'); wave(e - .2, 2.6, .17, -.2); wave(e + 1.5, 2.2, .1, .25); [[.1, 67], [.42, 71], [.74, 74], [1.06, 79], [1.7, 78], [2.02, 74], [2.36, 79]].forEach(([t, n]) => { pl(e + t, n, .18, { dur: 2.6, send: .55 }); }); [[.1, 43], [1.06, 48], [1.7, 50], [2.36, 43]].forEach(([t, n]) => pl(e + t, n, .18, { dur: 2.8 })); cry(e + .7, .04, .4); cry(e + 2.0, .03, -.4, 1.12);
}
export default {
  dur: T.dur, poster: 1.5, sound,
  css: `#c{position:absolute;inset:0}.src{position:absolute;left:-9999px;top:0}`,
  html: img => `<div class="src">${IMG.map(n => `<img id="walls-${n}" src="${img('walls-' + n)}">`).join('')}</div><canvas id="c" width="1080" height="1920"></canvas>`,
  js: 'const SHOTS=' + JSON.stringify(T) + ';const seek=(' + film + ')()',
};
