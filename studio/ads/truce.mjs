// Truce. Positions are measured on the photographs (1080-wide canvas units).
const logo = (c, s = 64) => `<span class="logo" style="color:${c};font-size:${s}px">Truce</span>`;
const pack = (x, y, s, extra = '') => `<div class="pack" style="left:${x}px;top:${y}px;font-size:${s}px;${extra}"><b>Truce</b><i>The Barrier Balm</i></div>`;
export const css = `
body{font-family:'Figtree Variable';color:#5A1020;background:#F0A8A0}
h1,.logo,.pack b,.cap{font-family:Caprasimo;font-weight:400;letter-spacing:-.02em;line-height:.96}
.pack{position:absolute;transform:translate(-50%,-50%);text-align:center;color:#5A1020;mix-blend-mode:multiply;filter:blur(.35px);white-space:nowrap}
.pack b{display:block;font-size:1em}.pack i{display:block;font-style:normal;font-weight:650;font-size:.2em;margin-top:.45em;letter-spacing:.01em}
.pill{display:inline-block;background:#5A1020;color:#F9CF3A;font-weight:700;border-radius:99px;padding:.62em 1.25em .66em;white-space:nowrap}
.call{position:absolute;color:#F9CF3A;font-size:33px;line-height:1.22;font-weight:500}.call b{display:block;font:400 52px/1 Caprasimo;margin-bottom:10px}
svg.ink{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#F9CF3A;stroke-width:4;stroke-linecap:round}
`;
// Outline of the lid in the photograph, in percent.
const LID = '76.20% 40.09%,75.97% 39.74%,75.28% 39.40%,74.14% 39.07%,72.57% 38.75%,70.60% 38.46%,68.26% 38.19%,65.59% 37.96%,62.64% 37.77%,59.46% 37.61%,56.10% 37.50%,52.62% 37.43%,49.07% 37.41%,45.53% 37.43%,42.05% 37.50%,38.69% 37.61%,35.51% 37.77%,32.56% 37.96%,29.89% 38.19%,27.55% 38.46%,25.58% 38.75%,24.01% 39.07%,22.87% 39.40%,22.18% 39.74%,21.94% 40.09%';
export const ads = {
  'truce-1': {
    formats: ['4x5', '9x16', '1x1', '1.91x1'],
    wide: img => `<img class="abs" src="${img('truce-1-wide')}" style="width:1200px;left:0;top:0">
      <h1 class="abs" data-copy style="left:48px;top:44px;font-size:72px;white-space:nowrap">You don’t need<br>another acid.</h1>
      <p class="abs" data-copy style="left:52px;top:200px;font-size:30px;font-weight:650;line-height:1.25">You need one balm<br>and some peace.</p>
      ${pack(1001, 513, 47)}
      <div class="abs" data-copy style="left:48px;bottom:48px;font-size:27px"><span class="pill">Shop The Barrier Balm, $38</span></div>`,
    html: (f, img) => f === '1x1' ? `<img class="abs" src="${img('truce-1-tall')}" style="width:1080px;left:0;top:-552px">
      <h1 class="abs" data-copy style="left:54px;top:40px;font-size:106px;white-space:nowrap">You don’t need<br>another acid.</h1>
      ${pack(769, 816, 70)}
      <div class="abs" data-copy style="left:54px;bottom:44px;font-size:34px"><span class="pill">Shop The Barrier Balm, $38</span></div>` : f === '9x16' ? `<img class="bg" src="${img('truce-1-tall')}">
      <h1 class="abs" data-copy style="left:60px;top:276px;font-size:132px;width:980px">You don’t need another acid.</h1>
      <p class="abs" data-copy style="left:66px;top:566px;font-size:44px;font-weight:650;width:900px">You need one balm and some peace.</p>
      <div class="abs" data-copy style="left:60px;top:652px;font-size:38px"><span class="pill">Shop The Barrier Balm, $38</span></div>
      ${pack(769, 1368, 70)}` : `<img class="bg" src="${img('truce-1')}">
      <h1 class="abs" data-copy style="left:60px;top:64px;font-size:132px;width:980px">You don’t need another acid.</h1>
      <p class="abs" data-copy style="left:66px;top:350px;font-size:42px;font-weight:650;width:900px">You need one balm and some peace.</p>
      ${pack(787, 1042, 78)}
      <div class="abs" data-copy style="left:60px;bottom:56px;font-size:36px"><span class="pill">Shop The Barrier Balm, $38</span></div>`,
  },
  'truce-2': {
    formats: ['4x5', '1x1', '1.91x1'],
    wide: img => `<style>body{background:#650018}</style><img class="abs" src="${img('truce-2')}" style="width:800px;left:470px;top:-216px;-webkit-mask:linear-gradient(90deg,transparent,#000 24%)">
      <h1 class="abs" data-copy style="left:48px;top:48px;font-size:62px;white-space:nowrap;color:#F9CF3A">Four things in it.<br>There is no fifth.</h1>
      <p class="abs cap" data-copy style="left:50px;top:222px;font-size:44px;line-height:1.16;color:#F2ABA3">Oat<br>Shea<br>Ceramides<br>Squalane</p>
      <div class="abs" data-copy style="left:48px;bottom:46px;font-size:25px"><span class="pill" style="background:#F9CF3A;color:#5A1020">Shop The Barrier Balm, $38</span></div>
      <div class="abs" data-copy style="right:44px;bottom:44px">${logo('#F9CF3A', 50)}</div>`,
    html: (f, img) => f === '1x1' ? `<img class="bg" src="${img('truce-2')}" style="height:1350px;top:-132px">
      <h1 class="abs" data-copy style="left:56px;top:44px;font-size:84px;white-space:nowrap;color:#F9CF3A">Four things in it.<br>There is no fifth.</h1>
      <svg class="ink" viewBox="0 0 1080 1080"><path d="M112 440C130 510 250 552 392 544"/><path d="M930 664C860 660 770 638 690 603"/><path d="M206 834C230 784 330 752 440 718"/><path d="M800 834C770 790 700 744 600 668"/></svg>
      <div class="call" data-copy style="left:56px;top:380px"><b>Oat</b></div><div class="call" data-copy style="left:900px;top:680px"><b>Shea</b></div>
      <div class="call" data-copy style="left:56px;top:850px"><b>Ceramides</b></div><div class="call" data-copy style="left:760px;top:850px"><b>Squalane</b></div>
      <div class="abs" data-copy style="left:56px;bottom:46px">${logo('#F9CF3A', 60)}</div>
      <div class="abs" data-copy style="right:56px;bottom:38px;font-size:32px"><span class="pill" style="background:#F9CF3A;color:#5A1020">Shop The Barrier Balm, $38</span></div>` : `<img class="bg" src="${img('truce-2')}">
      <h1 class="abs" data-copy style="left:60px;top:60px;font-size:92px;white-space:nowrap;color:#F9CF3A">Four things in it.<br>There is no fifth.</h1>
      <svg class="ink" viewBox="0 0 1080 1350"><path d="M112 596C130 660 250 690 392 676"/><path d="M930 806C860 800 770 770 690 735"/><path d="M236 1040C250 960 330 890 440 850"/><path d="M790 1050C770 980 700 900 600 800"/></svg>
      <div class="call" data-copy style="left:60px;top:532px"><b>Oat</b></div>
      <div class="call" data-copy style="left:900px;top:820px"><b>Shea</b></div>
      <div class="call" data-copy style="left:60px;top:1058px;width:420px"><b>Ceramides</b></div>
      <div class="call" data-copy style="left:640px;top:1066px;width:400px"><b>Squalane</b></div>
      <div class="abs" data-copy style="left:60px;bottom:58px">${logo('#F9CF3A', 66)}</div>
      <div class="abs" data-copy style="right:60px;bottom:50px;font-size:36px"><span class="pill" style="background:#F9CF3A;color:#5A1020">Shop The Barrier Balm, $38</span></div>`,
  },
  'truce-3': {
    formats: ['4x5', '1x1'],
    // The jar stands in front of the split: the lid strip above the line is the same photograph, clipped to the lid.
    html: (f, img) => { const q = f === '1x1', cut = q ? 640 : 880, k = q ? .8 : 1, H = q ? 1080 : 1350, x = q ? 330 : 215, y = q ? 239 : 375, low = (cut - y + 2) / k / 10.8; return `<style>.p{position:absolute;left:0;width:1080px;overflow:hidden}.p img{position:absolute}</style>
      <div class="p" style="top:0;height:${cut}px;background:#828282"><img src="${img('truce-3a')}" style="width:${q ? 1080 : 1240}px;left:${q ? 0 : -80}px;top:${q ? -258 : -196}px"><h1 class="abs" data-copy style="left:60px;top:${q ? 36 : 48}px;font-size:${q ? 132 : 164}px;color:#fff">Nine steps.</h1></div>
      <div class="p" style="top:${cut}px;height:${H - cut}px;background:#6B0219"><img src="${img('truce-3b')}" style="width:${1080 * k}px;top:${y - cut}px;left:${x}px;-webkit-mask:linear-gradient(90deg,transparent,#000 12%)">
        <h1 class="abs" data-copy style="left:60px;top:${q ? 36 : 44}px;font-size:${q ? 132 : 150}px;color:#F9CF3A">One.</h1>
        <p class="abs" data-copy style="left:64px;bottom:${q ? 46 : 52}px;width:300px;font-size:${q ? 34 : 37}px;font-weight:600;line-height:1.2;color:#F9CF3A">The Barrier Balm. Morning, night, done.</p></div>
      <div class="abs" style="left:0;top:0;width:1080px;height:${cut}px;overflow:hidden"><div class="abs" style="left:${x + 150 * k}px;top:${y + 486 * k}px;width:${690 * k}px;height:${240 * k}px;border-radius:50% 50% 0 0/60% 60% 0 0;background:rgba(14,12,14,.78);filter:blur(${16 * k}px)"></div></div>
      <img class="abs" src="${img('truce-3b')}" style="width:${1080 * k}px;top:${y}px;left:${x}px;clip-path:polygon(${LID},21.57% 43%,21.57% ${low}%,76.48% ${low}%,76.48% 43%)">
      ${pack(x + 525 * k, y + 746 * k, 104 * k)}`; },
  },
  'truce-4': {
    formats: ['4x5', '9x16'],
    html: (f, img) => f === '9x16' ? `<img class="bg" src="${img('truce-4-tall')}">
      <h1 class="abs" data-copy style="left:52px;top:264px;font-size:112px;white-space:nowrap">Your face called.</h1>
      <h1 class="abs" data-copy style="left:52px;top:432px;font-size:80px;white-space:nowrap">It wants<br>a night<br>off.</h1>
      <p class="abs" data-copy style="left:56px;top:700px;font-size:37px;font-weight:650;line-height:1.2">The Barrier<br>Balm, $38</p>
      <div class="abs" data-copy style="left:52px;top:1130px">${logo('#5A1020', 84)}</div>` : `<img class="bg" src="${img('truce-4')}" style="top:-70px">
      <h1 class="abs" data-copy style="left:48px;top:60px;font-size:102px;white-space:nowrap">Your<br>face<br>called.</h1>
      <div class="abs" style="left:0;right:0;bottom:0;height:296px;background:#6B0219;color:#F9CF3A;overflow:hidden"><img class="abs" src="${img('truce-3b')}" style="width:500px;left:590px;top:-164px;-webkit-mask:linear-gradient(90deg,transparent,#000 14%)">${pack(834, 188, 49)}
      <h1 class="abs" data-copy style="left:48px;top:44px;font-size:88px;white-space:nowrap">It wants<br>a night off.</h1>
      <p class="abs" data-copy style="left:52px;bottom:34px;font-size:35px;font-weight:600">The Barrier Balm, $38</p></div>`,
  },
};
