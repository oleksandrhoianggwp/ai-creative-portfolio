const tin = (x, y, t, s = 96, name = '') => `<div class="tin" style="left:${x}px;top:${y}px;font-size:${s}px"><b>${t}</b><i>${name}</i></div>`;
const logo = (c, s) => `<span style="font:700 ${s}px/1 'Barlow Condensed';letter-spacing:-.01em;color:${c}">Tenpast</span>`;
export const css = `
body{font-family:Barlow;color:#3A1540;background:#FF6400}h1,.big{font-family:'Barlow Condensed';font-weight:700;line-height:.86;letter-spacing:-.015em}
.tin{position:absolute;transform:translate(-50%,-50%);text-align:center;color:#FFF6E6;filter:blur(.3px);opacity:.95;white-space:nowrap}
.tin b{display:block;font:700 1em/.9 'Barlow Condensed';letter-spacing:-.01em}.tin i{display:block;font:600 .25em/1.2 Barlow;margin-top:.5em}
.col{position:absolute;font-size:32px;line-height:1.22;font-weight:600}
.cup{position:absolute;-webkit-mask:radial-gradient(closest-side,#000 82%,transparent)}
`;
export const ads = {
  'tenpast-1': {
    formats: ['4x5', '9x16'],
    html: (f, img) => f === '9x16' ? `<img class="bg" src="${img('tenpast-pack-tall')}">
      <div class="abs" data-copy style="left:56px;top:256px">${logo('#3A1540', 72)}</div><p class="abs" data-copy style="right:56px;top:266px;font-size:42px;font-weight:600;color:#fff">First tin $9</p>
      <h1 class="abs" data-copy style="left:50px;top:352px;font-size:208px;white-space:nowrap">What time do<br>you drink it?</h1>
      ${tin(211, 1038, '06:10', 104, 'Dark roast')}${tin(543, 1038, '10:10', 104, 'Filter roast')}${tin(875, 1038, '21:10', 104, 'Decaf')}
      <p class="col" data-copy style="left:60px;top:1284px;width:270px;font-size:35px">Dark, loud, out the door.</p><p class="col" data-copy style="left:392px;top:1284px;width:290px;font-size:35px">Bright filter for the second cup.</p><p class="col" data-copy style="left:760px;top:1284px;width:290px;font-size:35px;color:#fff">Decaf that still tastes like coffee.</p>` : `<img class="bg" src="${img('tenpast-pack')}">
      <h1 class="abs" data-copy style="left:50px;top:60px;font-size:212px;white-space:nowrap">What time do<br>you drink it?</h1>
      <p class="col" data-copy style="left:56px;top:640px;width:270px">Dark, loud, out the door.</p>
      <p class="col" data-copy style="left:392px;top:640px;width:290px">Bright filter for the second cup.</p>
      <p class="col" data-copy style="left:752px;top:640px;width:290px;color:#fff">Decaf that still tastes like coffee.</p>
      ${tin(203, 990, '06:10', 100, 'Dark roast')}${tin(539, 990, '10:10', 100, 'Filter roast')}${tin(873, 990, '21:10', 100, 'Decaf')}
      <div class="abs" data-copy style="left:56px;bottom:46px">${logo('#3A1540', 68)}</div>
      <p class="abs" data-copy style="right:52px;bottom:52px;font-size:36px;font-weight:600;color:#fff">First tin $9</p>`,
  },
  'tenpast-2': {
    formats: ['4x5', '9x16'],
    html: (f, img) => f === '9x16' ? `<img class="bg" src="${img('tenpast-2-tall')}">
      <div class="abs" data-copy style="left:56px;top:256px">${logo('#FFC98F', 72)}</div>
      <h1 class="abs" data-copy style="left:50px;top:352px;font-size:212px;white-space:nowrap;color:#FFC98F">3 pm coffee.<br>3 am ceiling.</h1>
      ${tin(543, 1096, '21:10', 106, 'Decaf')}
      <p class="col" data-copy style="left:56px;top:764px;width:900px;font-size:42px;color:#fff">21:10 is our decaf. Lights out on time.</p>` : `<img class="bg" src="${img('tenpast-2')}">
      <h1 class="abs" data-copy style="left:50px;top:60px;font-size:212px;white-space:nowrap;color:#FFC98F">3 pm coffee.<br>3 am ceiling.</h1>
      <p class="col" data-copy style="left:56px;top:486px;width:560px;font-size:40px;color:#fff">21:10 is our decaf. Same cup, same ritual, lights out on time.</p>
      ${tin(540, 938, '21:10', 112, 'Decaf')}
      <div class="abs" data-copy style="left:56px;bottom:46px">${logo('#FFC98F', 68)}</div>`,
  },
  'tenpast-3': {
    formats: ['1x1', '4x5'],
    html: (f, img) => { const v = f === '4x5'; return `<style>body{background:#FB6404}</style>
      <img class="abs" src="${img('tenpast-3')}" style="width:${v ? 1240 : 1060}px;left:${v ? 178 : 262}px;top:${v ? 214 : 16}px;-webkit-mask:linear-gradient(90deg,transparent 1%,#000 11%),linear-gradient(transparent 1%,#000 12%,#000 90%,transparent 99%);-webkit-mask-composite:source-in">
      <h1 class="abs" data-copy style="left:50px;top:${v ? 60 : 44}px;font-size:${v ? 206 : 144}px;white-space:nowrap;color:#3A1540">Your first tin</h1>
      <div class="big abs" data-copy style="left:36px;top:${v ? 316 : 178}px;font-size:${v ? 860 : 740}px;line-height:.86;color:#FFF3DD;letter-spacing:-.035em">$9</div>
      <div class="abs" style="left:0;right:0;bottom:0;height:${v ? 200 : 172}px;background:#3A1540;color:#FFF3DD"><p class="col" data-copy style="left:56px;top:${v ? 50 : 38}px;width:640px;font-size:39px">Pick your time of day. After that $17 a tin, and you can skip any month.</p>
      <div class="abs" data-copy style="right:52px;top:${v ? 62 : 48}px">${logo('#FFF3DD', 80)}</div></div>`; },
  },
  'tenpast-4': {
    formats: ['4x5', '9x16'],
    html: (f, img) => f === '9x16' ? `<img class="bg" src="${img('tenpast-4-tall')}">
      <div class="abs" data-copy style="left:56px;top:256px">${logo('#fff', 72)}</div>
      <h1 class="abs" data-copy style="left:50px;top:346px;font-size:158px;white-space:nowrap;color:#FF8A3C">Nobody else is up.</h1>
      ${tin(752, 1304, '06:10', 76, 'Dark roast')}` : `<style>body{background:#F26A1B}</style><div class="abs" style="left:0;top:262px;width:1080px;height:1088px;overflow:hidden"><img src="${img('tenpast-4')}" style="position:absolute;width:1080px;top:-140px;left:0">${tin(746, 756, '06:10', 80, 'Dark roast')}</div>
      <h1 class="abs" data-copy style="left:50px;top:56px;font-size:158px;white-space:nowrap;color:#3A1540">Nobody else is up.</h1>
      <div class="abs" data-copy style="left:56px;bottom:46px">${logo('#fff', 68)}</div>`,
  },
};
