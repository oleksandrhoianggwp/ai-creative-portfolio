const logo = (c, s) => `<span style="font:900 ${s}px/.8 'Darker Grotesque Variable';letter-spacing:-.05em;color:${c}">mizzle</span>`;
export const css = `
body{font-family:'Darker Grotesque Variable';color:#fff;background:#8F9693}
h1,.xl{font-weight:900;letter-spacing:-.05em;line-height:.68}
.b{display:inline-block;background:#fff;color:#23282B;font-weight:800;font-size:46px;line-height:1;padding:.42em .7em .56em;white-space:nowrap}
.t{font-weight:700;font-size:46px;line-height:1.0;letter-spacing:-.01em}
`;
export const ads = {
  'mizzle-1': {
    formats: ['4x5', '9x16', '1.91x1'],
    wide: img => `<img class="abs" src="${img('mizzle-1-wide')}" style="width:1200px;left:0;top:-10px">
      <h1 class="abs" data-copy style="left:40px;top:44px;font-size:290px;white-space:nowrap">outside</h1>
      <p class="abs t" data-copy style="left:52px;top:288px;font-size:58px;line-height:.86">is the forecast.</p>
      <div class="abs" data-copy style="left:50px;bottom:56px">${logo('#fff', 76)}</div>
      <div class="abs" data-copy style="left:300px;bottom:44px"><span class="b" style="font-size:36px">Shop, $190</span></div>`,
    html: (f, img) => f === '9x16' ? `<img class="bg" src="${img('mizzle-1-tall')}">
      <h1 class="abs" data-copy style="left:62px;top:330px;font-size:372px;white-space:nowrap">outside</h1>
      <img class="bg" src="${img('mizzle-1-tall-cut')}">
      <p class="abs t" data-copy style="left:68px;top:640px;font-size:66px;line-height:.86">is the<br>forecast.</p>
      <div class="abs" data-copy style="left:68px;top:1130px">${logo('#fff', 100)}</div>
      <div class="abs" data-copy style="right:65px;top:1150px"><span class="b">Shop, $190</span></div>` : `<img class="bg" src="${img('mizzle-1')}">
      <h1 class="abs" data-copy style="left:48px;top:40px;font-size:370px;white-space:nowrap">outside</h1>
      <img class="bg" src="${img('mizzle-1-cut')}">
      <p class="abs t" data-copy style="left:52px;top:342px;font-size:62px;line-height:.86">is the<br>forecast.</p>
      <div class="abs" data-copy style="left:46px;bottom:62px">${logo('#fff', 96)}</div>
      <p class="abs t" data-copy style="right:46px;top:348px;text-align:right;font-size:40px;white-space:nowrap">Every seam taped</p>
      <div class="abs" data-copy style="right:46px;bottom:46px"><span class="b" style="font-size:42px">Shop, $190</span></div>`,
  },
  'mizzle-2': {
    formats: ['4x5', '1x1', '1.91x1'],
    wide: img => `<img class="abs" src="${img('mizzle-2-wide')}" style="width:1300px;left:0;top:-30px">
      <h1 class="abs" data-copy style="left:42px;top:40px;font-size:188px;white-space:nowrap">It can’t<br>get in.</h1>
      <p class="abs t" data-copy style="left:50px;top:386px;font-size:34px;font-weight:700">The Standing Shell, $190<br>20,000 mm waterproof<br>Every seam taped</p>
      <div class="abs" data-copy style="left:50px;bottom:56px">${logo('#fff', 76)}</div>`,
    html: (f, img) => { const q = f === '1x1'; return `<img class="bg" src="${img('mizzle-2')}" style="${q ? 'height:1350px;top:-150px' : ''}">
      <div class="abs" style="left:-60px;top:${q ? 730 : 930}px;width:${q ? 720 : 830}px;height:${q ? 420 : 500}px;background:radial-gradient(closest-side,rgba(38,38,40,.97) 62%,transparent)"></div>
      <h1 class="abs" data-copy style="left:44px;top:${q ? 694 : 900}px;font-size:${q ? 226 : 264}px;white-space:nowrap">It can’t<br>get in.</h1>
      <p class="abs t" data-copy style="right:52px;top:${q ? 140 : 160}px;text-align:right;font-size:42px">The Standing Shell, $190<br>20,000 mm waterproof<br>Every seam taped</p>
      <div class="abs" data-copy style="right:52px;top:${q ? 44 : 60}px">${logo('#fff', 96)}</div>`; },
  },
  'mizzle-3': {
    formats: ['4x5'],
    html: (f, img) => `<style>body{background:#C9C9CD;color:#23282B}.g{position:absolute;overflow:hidden}.g img{position:absolute}.g b{position:absolute;left:28px;top:18px;font-weight:800;font-size:40px;letter-spacing:-.02em;color:#23282B}</style>
      ${[['3a', 'Signal', 0, 0, 664, 1120, 1010, -190, 0], ['3b', 'Moss', 664, 0, 416, 374, 470, -30, 0], ['3c', 'Ice', 664, 374, 416, 373, 470, -30, 0], ['3d', 'Marigold', 664, 747, 416, 373, 470, -30, 0]].map(([k, n, l, y, w, h, iw, ix, iy]) => `<div class="g" style="left:${l}px;top:${y}px;width:${w}px;height:${h}px"><img src="${img('mizzle-' + k)}" style="width:${iw}px;left:${ix}px;top:${iy}px"><b${k === '3d' ? ' style="left:20px;top:14px;font-size:36px"' : ''}>${n}</b></div>`).join('')}
      <div class="abs" style="left:0;right:0;bottom:0;height:230px;background:#23282B;color:#fff"><h1 class="abs" data-copy style="left:28px;top:18px;font-size:142px;line-height:.62;white-space:nowrap">Four colours.<br>No umbrella.</h1><div class="abs" data-copy style="right:44px;top:16px">${logo('#fff', 96)}</div><div class="abs" data-copy style="right:44px;bottom:28px"><span class="b" style="font-size:40px">Shop, $190</span></div></div>`,
  },
  'mizzle-4': {
    formats: ['9x16', '4x5'],
    html: (f, img) => { const v = f === '9x16', y = v ? '' : 'height:1920px;top:-430px'; return `<img class="bg" src="${img('mizzle-4')}" style="${y}">
      ${v ? '<h1 class="abs" data-copy style="left:56px;top:352px;font-size:404px;line-height:.7;white-space:nowrap">10:00</h1><h1 class="abs" data-copy style="left:66px;top:648px;font-size:108px;white-space:nowrap">on Friday</h1>' : '<h1 class="abs" data-copy style="left:38px;top:28px;font-size:440px;line-height:.7;white-space:nowrap">10:00</h1><h1 class="abs" data-copy style="left:46px;top:372px;font-size:110px;line-height:.76;white-space:nowrap">on<br>Friday</h1>'}
      <img class="bg" src="${img('mizzle-4-cut')}" style="${y}">
      <div class="abs" style="left:0;top:${v ? 880 : 960}px;width:${v ? 420 : 380}px;height:${v ? 440 : 390}px;background:radial-gradient(ellipse at 40% 55%,rgba(20,22,26,.86),transparent 70%)"></div>
      <p class="abs t" data-copy style="${v ? 'left:68px;top:1012px;font-size:54px' : 'left:46px;bottom:46px;font-size:52px'};line-height:.9">Drop 02.<br>120 shells,<br>one colour.<br>$190</p>
      <div class="abs" data-copy style="${v ? 'right:65px;top:1146px' : 'right:46px;bottom:58px'}"><span style="display:inline-block;background:#fff;color:#23282B;font-weight:800;font-size:${v ? 46 : 50}px;line-height:1;padding:.42em .7em .56em">Join the list</span></div>
      <div class="abs" data-copy style="${v ? 'left:68px;top:262px' : 'right:46px;top:396px'}">${logo('#fff', 100)}</div>`; },
  },
};
