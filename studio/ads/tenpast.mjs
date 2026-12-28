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
    formats: ['4x5', '9x16', '1.91x1'],
    wide: img => `<img class="abs" src="${img('tenpast-pack-wide')}" style="width:1230px;left:0;top:-34px">
      <h1 class="abs" data-copy style="left:46px;top:46px;font-size:106px;white-space:nowrap">What time do<br>you drink it?</h1>
      ${tin(605, 364, '06:10', 64, 'Dark roast')}${tin(845, 364, '10:10', 64, 'Filter roast')}${tin(1079, 364, '21:10', 64, 'Decaf')}
      <p class="col" data-copy style="left:50px;top:262px;font-size:30px">First tin $9.10, then<br>$17 a month. Skip or<br>cancel any time.</p>
      <div class="abs" data-copy style="left:50px;bottom:44px">${logo('#3A1540', 58)}</div>`,
    html: (f, img) => f === '9x16' ? `<img class="bg" src="${img('tenpast-pack-tall')}"><img class="bg" src="${img('tenpast-pack-tall')}" style="top:86px">
      <div class="abs" data-copy style="left:56px;top:256px">${logo('#3A1540', 72)}</div>
      <h1 class="abs" data-copy style="left:50px;top:334px;font-size:196px;white-space:nowrap">What time do<br>you drink it?</h1>
      ${tin(211, 1124, '06:10', 104, 'Dark roast')}${tin(543, 1124, '10:10', 104, 'Filter roast')}${tin(875, 1124, '21:10', 104, 'Decaf')}
      <p class="col" data-copy style="left:56px;top:718px;font-size:40px;white-space:nowrap">First tin $9.10, then $17 a month.<br>Skip or cancel any time.</p>` : `<img class="bg" src="${img('tenpast-pack')}">
      <h1 class="abs" data-copy style="left:50px;top:60px;font-size:212px;white-space:nowrap">What time do<br>you drink it?</h1>
      <p class="col" data-copy style="left:56px;top:640px;width:270px">Dark, loud, out the door.</p>
      <p class="col" data-copy style="left:392px;top:640px;width:290px">Bright filter for the second cup.</p>
      <p class="col" data-copy style="left:752px;top:640px;width:290px;color:#FFF6E6">Decaf that still tastes like coffee.</p>
      ${tin(203, 990, '06:10', 100, 'Dark roast')}${tin(539, 990, '10:10', 100, 'Filter roast')}${tin(873, 990, '21:10', 100, 'Decaf')}
      <div class="abs" data-copy style="left:56px;bottom:46px">${logo('#3A1540', 68)}</div>
      <p class="abs" data-copy style="left:392px;bottom:40px;font-size:31px;line-height:1.16;font-weight:600;white-space:nowrap">First tin $9.10, then<br>$17 a month. Skip<br>or cancel any time.</p>`,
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
    formats: ['1x1', '4x5', '1.91x1'],
    wide: img => { const k = .57, x = 590, y = -52, l = (a, b, t, n, r) => `<div class="tin" style="left:${x + a * k}px;top:${y + b * k}px;font-size:${92 * k}px;transform:translate(-50%,-50%) rotate(${r}deg)"><b>${t}</b><i>${n}</i></div>`; return `<style>body{background:#FE6100}</style>
      <img class="abs" src="${img('tenpast-3')}" style="width:${1080 * k}px;height:${1350 * k}px;left:${x}px;top:${y}px;-webkit-mask:linear-gradient(90deg,transparent,#000 30%)">
      ${l(776, 350, '06:10', 'Dark roast', 2.2)}${l(757, 692, '10:10', 'Filter roast', 1.4)}${l(745, 1036, '21:10', 'Decaf', 0)}
      <h1 class="abs" data-copy style="left:46px;top:40px;font-size:84px;white-space:nowrap;color:#3A1540">Your first tin</h1>
      <div class="big abs" data-copy style="left:40px;top:122px;font-size:380px;line-height:.86;color:#FFF3DD;letter-spacing:-.035em;white-space:nowrap">$9<span class="abs" style="left:100%;top:.045em;font-size:.44em;margin-left:.09em;letter-spacing:0;border-bottom:.055em solid;padding-bottom:.02em">10</span></div>
      <p class="col" data-copy style="left:48px;bottom:44px;font-size:29px;white-space:nowrap">Always ten past. Then $17 a month<br>for the time of day you pick.</p>
      <div class="abs" data-copy style="left:560px;bottom:44px">${logo('#3A1540', 56)}</div>`; },
    html: (f, img) => { const v = f === '4x5', k = v ? 1 : .8, x = v ? 0 : 216, l = (a, b, t, n, r) => `<div class="tin" style="left:${x + a * k}px;top:${b * k}px;font-size:${92 * k}px;transform:translate(-50%,-50%) rotate(${r}deg)"><b>${t}</b><i>${n}</i></div>`; return `<style>body{background:#FE6100}</style>
      <img class="abs" src="${img('tenpast-3')}" style="width:${1080 * k}px;height:${1350 * k}px;left:${x}px;top:0;${v ? '' : '-webkit-mask:linear-gradient(90deg,transparent,#000 22%)'}">
      ${l(776, 350, '06:10', 'Dark roast', 2.2)}${l(757, 692, '10:10', 'Filter roast', 1.4)}${l(745, 1036, '21:10', 'Decaf', 0)}
      <h1 class="abs" data-copy style="left:50px;top:${v ? 96 : 60}px;font-size:${v ? 124 : 132}px;white-space:nowrap;color:#3A1540">Your first tin</h1>
      <div class="big abs" data-copy style="left:42px;top:${v ? 262 : 206}px;font-size:${v ? 482 : 510}px;line-height:.86;color:#FFF3DD;letter-spacing:-.035em;white-space:nowrap">$9<span class="abs" style="left:100%;top:.045em;font-size:.44em;margin-left:.09em;letter-spacing:0;border-bottom:.055em solid;padding-bottom:.02em">10</span></div>
      <p class="col" data-copy style="left:56px;top:${v ? 736 : 704}px;width:470px;font:700 ${v ? 66 : 62}px/1 'Barlow Condensed';color:#FFF3DD">Always ten past.</p>
      <p class="col" data-copy style="left:56px;bottom:${v ? 52 : 40}px;width:560px;font-size:${v ? 39 : 35}px">Then $17 a month for the time of day you pick. Skip or cancel any time.</p>
      <div class="abs" data-copy style="right:52px;bottom:${v ? 50 : 40}px">${logo('#3A1540', 72)}</div>`; },
  },
  'tenpast-4': {
    formats: ['4x5', '9x16'],
    html: (f, img) => { const v = f === '9x16'; return `<style>body{background:#02103F}</style><img class="bg" src="${img(v ? 'tenpast-4-tall' : 'tenpast-4')}" style="${v ? 'top:104px;-webkit-mask:linear-gradient(transparent,#000 12%)' : 'width:1404px;height:1755px;left:-240px;top:-186px;-webkit-mask:linear-gradient(transparent 11%,#000 24%)'}">
      ${v ? '<div class="tin" style="left:671px;top:1280px;font-size:35px"><b>06:10</b></div>' : '<div class="tin" style="left:679px;top:948px;font-size:42px"><b>06:10</b></div>'}
      ${v ? `<div class="abs" data-copy style="left:56px;top:256px">${logo('#FF8A3C', 72)}</div>` : ''}
      <h1 class="abs" data-copy style="left:50px;top:${v ? 334 : 56}px;font-size:${v ? 200 : 206}px;white-space:nowrap;color:#FF8A3C">Nobody else<br>is up.</h1>
      <p class="col" data-copy style="${v ? 'left:56px;top:718px;font-size:40px;white-space:nowrap' : 'right:52px;bottom:54px;text-align:right;font-size:35px;white-space:nowrap'};color:#fff">06:10, our dark roast coffee.<br>First tin $9.10, then $17 a month.${v ? ' ' : '<br>'}Cancel any time.</p>
      ${v ? '' : `<div class="abs" data-copy style="left:56px;bottom:60px">${logo('#FF8A3C', 72)}</div>`}`; },
  },
};
