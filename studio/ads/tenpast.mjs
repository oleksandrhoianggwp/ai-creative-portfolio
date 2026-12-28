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
      <div class="abs" data-copy style="left:56px;top:256px">${logo('#3A1540', 72)}</div>
      <h1 class="abs" data-copy style="left:50px;top:352px;font-size:208px;white-space:nowrap">What time do<br>you drink it?</h1>
      ${tin(211, 1038, '06:10', 104, 'Dark roast')}${tin(543, 1038, '10:10', 104, 'Filter roast')}${tin(875, 1038, '21:10', 104, 'Decaf')}
      <p class="col" data-copy style="left:60px;top:1284px;width:270px;font-size:35px">Dark, loud, out the door.</p><p class="col" data-copy style="left:392px;top:1284px;width:290px;font-size:35px">Bright filter for the second cup.</p><p class="col" data-copy style="left:760px;top:1284px;width:290px;font-size:35px">Decaf that still tastes like coffee.</p>
      <p class="col" data-copy style="left:60px;top:1424px;font-size:35px;white-space:nowrap">First tin $9, then $17 a month. Skip or cancel any time.</p>` : `<img class="bg" src="${img('tenpast-pack')}">
      <h1 class="abs" data-copy style="left:50px;top:60px;font-size:212px;white-space:nowrap">What time do<br>you drink it?</h1>
      <p class="col" data-copy style="left:56px;top:640px;width:270px">Dark, loud, out the door.</p>
      <p class="col" data-copy style="left:392px;top:640px;width:290px">Bright filter for the second cup.</p>
      <p class="col" data-copy style="left:752px;top:640px;width:290px">Decaf that still tastes like coffee.</p>
      ${tin(203, 990, '06:10', 100, 'Dark roast')}${tin(539, 990, '10:10', 100, 'Filter roast')}${tin(873, 990, '21:10', 100, 'Decaf')}
      <div class="abs" data-copy style="left:56px;bottom:46px">${logo('#3A1540', 68)}</div>
      <p class="abs" data-copy style="right:52px;bottom:42px;font-size:31px;line-height:1.2;font-weight:600;text-align:right">First tin $9, then $17 a month.<br>Skip or cancel any time.</p>`,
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
    html: (f, img) => { const v = f === '4x5', k = v ? 1 : .8, x = v ? 0 : 216, l = (a, b, t, n, r) => `<div class="tin" style="left:${x + a * k}px;top:${b * k}px;font-size:${92 * k}px;transform:translate(-50%,-50%) rotate(${r}deg)"><b>${t}</b><i>${n}</i></div>`; return `<style>body{background:#FE6100}</style>
      <img class="abs" src="${img('tenpast-3')}" style="width:${1080 * k}px;height:${1350 * k}px;left:${x}px;top:0;${v ? '' : '-webkit-mask:linear-gradient(90deg,transparent,#000 22%)'}">
      ${l(776, 350, '06:10', 'Dark roast', 2.2)}${l(757, 692, '10:10', 'Filter roast', 1.4)}${l(745, 1036, '21:10', 'Decaf', 0)}
      <h1 class="abs" data-copy style="left:50px;top:${v ? 60 : 46}px;font-size:${v ? 170 : 172}px;white-space:nowrap;color:#3A1540">Your first<br>tin</h1>
      <div class="big abs" data-copy style="left:40px;top:${v ? 420 : 356}px;font-size:${v ? 640 : 620}px;line-height:.86;color:#FFF3DD;letter-spacing:-.035em">$9</div>
      <p class="col" data-copy style="left:56px;bottom:${v ? 52 : 40}px;width:560px;font-size:${v ? 39 : 35}px">Then $17 a month for the time of day you pick. Skip or cancel any time.</p>
      <div class="abs" data-copy style="right:52px;bottom:${v ? 50 : 40}px">${logo('#3A1540', 72)}</div>`; },
  },
  'tenpast-4': {
    formats: ['4x5', '9x16'],
    html: (f, img) => { const v = f === '9x16'; return `<img class="bg" src="${img(v ? 'tenpast-4-tall' : 'tenpast-4')}">
      ${v ? '<div class="tin" style="left:671px;top:1176px;font-size:35px"><b>06:10</b></div>' : '<div class="tin" style="left:707px;top:872px;font-size:32px"><b>06:10</b></div>'}
      ${v ? `<div class="abs" data-copy style="left:56px;top:256px">${logo('#FF8A3C', 72)}</div>` : ''}
      <h1 class="abs" data-copy style="left:50px;top:${v ? 350 : 56}px;font-size:${v ? 214 : 206}px;white-space:nowrap;color:#FF8A3C">Nobody else<br>is up.</h1>
      <p class="col" data-copy style="${v ? 'left:56px;top:1396px;width:940px;font-size:40px;white-space:nowrap' : 'right:52px;bottom:124px;text-align:right;font-size:34px'};color:#fff">06:10, the dark roast. First tin $9,${v ? ' ' : '<br>'}then $17 a month.</p>
      ${v ? '' : `<div class="abs" data-copy style="left:56px;bottom:128px">${logo('#FF8A3C', 72)}</div>`}`; },
  },
};
