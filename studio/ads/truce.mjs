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
export const ads = {
  'truce-1': {
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('truce-1')}">
      <h1 class="abs" data-copy style="left:60px;top:64px;font-size:132px;width:980px">You don’t need another acid.</h1>
      <p class="abs" data-copy style="left:66px;top:350px;font-size:42px;font-weight:650;width:900px">You need one balm and two quiet weeks.</p>
      ${pack(787, 1042, 78)}
      <div class="abs" data-copy style="left:60px;bottom:56px;font-size:36px"><span class="pill">The Barrier Balm, $38</span></div>`,
  },
  'truce-2': {
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('truce-2')}">
      <h1 class="abs" data-copy style="left:60px;top:60px;font-size:92px;white-space:nowrap;color:#F9CF3A">Four things in it.<br>There is no fifth.</h1>
      <svg class="ink" viewBox="0 0 1080 1350"><path d="M112 596C130 660 250 690 392 676"/><path d="M930 806C860 800 770 770 690 735"/><path d="M236 1040C250 960 330 890 440 850"/><path d="M790 1050C770 980 700 900 600 800"/></svg>
      <div class="call" data-copy style="left:60px;top:532px"><b>Oat</b></div>
      <div class="call" data-copy style="left:900px;top:820px"><b>Shea</b></div>
      <div class="call" data-copy style="left:60px;top:1058px;width:420px"><b>Ceramides</b>The mortar between skin cells.</div>
      <div class="call" data-copy style="left:640px;top:1066px;width:400px"><b>Squalane</b>Slip, without the shine.</div>
      <div class="abs" data-copy style="left:60px;bottom:46px">${logo('#F9CF3A', 60)}</div>
      <p class="abs" data-copy style="right:60px;bottom:52px;color:#F9CF3A;font-size:33px;font-weight:600">The Barrier Balm, 50 ml, $38</p>`,
  },
  'truce-3': {
    formats: ['4x5'],
    html: (f, img) => `<style>.p{position:absolute;left:0;width:1080px;overflow:hidden}.p img{position:absolute;width:1080px}</style>
      <div class="p" style="top:0;height:675px"><img src="${img('truce-3a')}" style="top:-240px">
        <h1 class="abs" data-copy style="left:60px;top:44px;font-size:150px;color:#fff">Nine steps.</h1></div>
      <div class="p" style="top:675px;height:675px"><img src="${img('truce-3b')}" style="top:-300px;left:206px"><img src="${img('truce-3b')}" style="top:-300px;left:-873px;transform:scaleX(-1)">
        ${pack(731, 446, 104)}
        <h1 class="abs" data-copy style="left:60px;top:44px;font-size:150px;color:#F9CF3A">One.</h1>
        <p class="abs" data-copy style="left:64px;bottom:52px;width:300px;font-size:36px;font-weight:600;line-height:1.2;color:#F9CF3A">The Barrier Balm. Morning, night, done.</p></div>`,
  },
  'truce-4': {
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('truce-4')}" style="top:-70px">
      <h1 class="abs" data-copy style="left:48px;top:60px;font-size:102px;white-space:nowrap">Your<br>face<br>called.</h1>
      <div class="abs" style="left:0;right:0;bottom:0;height:262px;background:#5A1020;color:#F9CF3A"><h1 class="abs" data-copy style="left:48px;top:44px;font-size:86px;white-space:nowrap">It wants a night off.</h1>
      <p class="abs" data-copy style="left:52px;bottom:46px;font-size:35px;font-weight:600">One balm instead of the whole shelf. $38.</p><div class="abs" data-copy style="right:52px;bottom:42px">${logo('#F9CF3A', 58)}</div></div>`,
  },
};
