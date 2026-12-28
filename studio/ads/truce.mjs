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
    formats: ['4x5', '9x16'],
    html: (f, img) => f === '9x16' ? `<img class="bg" src="${img('truce-1-tall')}">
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
    formats: ['4x5', '1x1'],
    html: (f, img) => f === '1x1' ? `<img class="bg" src="${img('truce-2')}" style="height:1350px;top:-132px">
      <h1 class="abs" data-copy style="left:56px;top:44px;font-size:84px;white-space:nowrap;color:#F9CF3A">Four things in it.<br>There is no fifth.</h1>
      <svg class="ink" viewBox="0 0 1080 1080"><path d="M112 440C130 510 250 552 392 544"/><path d="M930 664C860 660 770 638 690 603"/><path d="M206 860C230 800 330 758 440 718"/><path d="M800 860C770 800 700 748 600 668"/></svg>
      <div class="call" data-copy style="left:56px;top:380px"><b>Oat</b></div><div class="call" data-copy style="left:900px;top:680px"><b>Shea</b></div>
      <div class="call" data-copy style="left:56px;top:876px"><b>Ceramides</b></div><div class="call" data-copy style="left:760px;top:876px"><b>Squalane</b></div>
      <div class="abs" data-copy style="left:56px;bottom:44px">${logo('#F9CF3A', 58)}</div>
      <p class="abs" data-copy style="right:56px;bottom:48px;color:#F9CF3A;font-size:35px;font-weight:600">The Barrier Balm, $38</p>` : `<img class="bg" src="${img('truce-2')}">
      <h1 class="abs" data-copy style="left:60px;top:60px;font-size:92px;white-space:nowrap;color:#F9CF3A">Four things in it.<br>There is no fifth.</h1>
      <svg class="ink" viewBox="0 0 1080 1350"><path d="M112 596C130 660 250 690 392 676"/><path d="M930 806C860 800 770 770 690 735"/><path d="M236 1040C250 960 330 890 440 850"/><path d="M790 1050C770 980 700 900 600 800"/></svg>
      <div class="call" data-copy style="left:60px;top:532px"><b>Oat</b></div>
      <div class="call" data-copy style="left:900px;top:820px"><b>Shea</b></div>
      <div class="call" data-copy style="left:60px;top:1058px;width:420px"><b>Ceramides</b></div>
      <div class="call" data-copy style="left:640px;top:1066px;width:400px"><b>Squalane</b></div>
      <div class="abs" data-copy style="left:60px;bottom:46px">${logo('#F9CF3A', 60)}</div>
      <p class="abs" data-copy style="right:60px;bottom:52px;color:#F9CF3A;font-size:33px;font-weight:600">The Barrier Balm, 50 ml, $38</p>`,
  },
  'truce-3': {
    formats: ['4x5', '1x1'],
    html: (f, img) => f === '1x1' ? `<style>.p{position:absolute;top:0;width:540px;height:1080px;overflow:hidden}.p img{position:absolute;-webkit-mask:linear-gradient(transparent,#000 18%)}</style>
      <div class="p" style="left:0;background:#828282"><img src="${img('truce-3a')}" style="width:560px;left:-10px;top:520px">
        <h1 class="abs" data-copy style="left:44px;top:52px;font-size:118px;color:#fff">Nine steps.</h1></div>
      <div class="p" style="left:540px;background:#6B0219"><img src="${img('truce-3b')}" style="width:780px;left:-108px;top:304px">
        ${pack(272, 838, 76)}<h1 class="abs" data-copy style="left:44px;top:52px;font-size:118px;color:#F9CF3A">One.</h1>
        <p class="abs" data-copy style="left:48px;top:186px;width:420px;font-size:36px;font-weight:600;line-height:1.2;color:#F9CF3A">The Barrier Balm. Morning, night, done.</p></div>` : `<style>.p{position:absolute;left:0;width:1080px;overflow:hidden}.p img{position:absolute;width:1080px}</style>
      <div class="p" style="top:0;height:675px"><img src="${img('truce-3a')}" style="top:-240px">
        <h1 class="abs" data-copy style="left:60px;top:44px;font-size:150px;color:#fff">Nine steps.</h1></div>
      <div class="p" style="top:675px;height:675px"><img src="${img('truce-3b')}" style="top:-300px;left:206px"><img src="${img('truce-3b')}" style="top:-300px;left:-873px;transform:scaleX(-1)">
        ${pack(731, 446, 104)}
        <h1 class="abs" data-copy style="left:60px;top:44px;font-size:150px;color:#F9CF3A">One.</h1>
        <p class="abs" data-copy style="left:64px;bottom:52px;width:300px;font-size:36px;font-weight:600;line-height:1.2;color:#F9CF3A">The Barrier Balm. Morning, night, done.</p></div>`,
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
