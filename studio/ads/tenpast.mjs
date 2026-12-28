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
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('tenpast-pack')}">
      <h1 class="abs" data-copy style="left:50px;top:60px;font-size:212px;white-space:nowrap">What time do<br>you drink it?</h1>
      <p class="col" data-copy style="left:56px;top:640px;width:270px">Dark, loud, out the door.</p>
      <p class="col" data-copy style="left:392px;top:640px;width:290px">Bright filter for the second cup.</p>
      <p class="col" data-copy style="left:752px;top:640px;width:290px;color:#fff">Decaf that still tastes like coffee.</p>
      ${tin(203, 990, '06:10', 100, 'Dark roast')}${tin(539, 990, '10:10', 100, 'Filter roast')}${tin(873, 990, '21:10', 100, 'Decaf')}
      <div class="abs" data-copy style="left:56px;bottom:46px">${logo('#3A1540', 68)}</div>
      <p class="abs" data-copy style="right:52px;bottom:52px;font-size:36px;font-weight:600;color:#fff">First tin $9</p>`,
  },
  'tenpast-2': {
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('tenpast-2')}">
      <h1 class="abs" data-copy style="left:50px;top:60px;font-size:216px;white-space:nowrap;color:#FFC98F">3 pm coffee.<br>3 am ceiling.</h1>
      <p class="col" data-copy style="left:56px;top:486px;width:560px;font-size:40px;color:#fff">21:10 is our decaf. Same cup, same ritual, lights out on time.</p>
      ${tin(540, 938, '21:10', 112, 'Decaf')}
      <div class="abs" data-copy style="left:56px;bottom:46px">${logo('#FFC98F', 68)}</div>`,
  },
  'tenpast-3': {
    formats: ['1x1'],
    html: (f, img) => `<img class="abs" src="${img('tenpast-3')}" style="width:1240px;left:250px;top:-60px"><img class="abs" src="${img('tenpast-3')}" style="width:1240px;left:-988px;top:-60px;transform:scaleX(-1)">
      <h1 class="abs" data-copy style="left:50px;top:56px;font-size:150px;white-space:nowrap;color:#3A1540">Your first tin:</h1>
      <div class="big abs" data-copy style="left:36px;top:196px;font-size:760px;line-height:.86;color:#FFF3DD;letter-spacing:-.035em">$9</div>
      <p class="col" data-copy style="left:56px;bottom:50px;width:620px;font-size:40px;color:#3A1540">Pick your time of day. After that $17 a tin, and you can skip any month.</p>
      <div class="abs" data-copy style="right:52px;bottom:50px">${logo('#3A1540', 76)}</div>`,
  },
  'tenpast-4': {
    formats: ['4x5'],
    html: (f, img) => `<style>body{background:#F26A1B}</style><div class="abs" style="left:0;top:262px;width:1080px;height:1088px;overflow:hidden"><img src="${img('tenpast-4')}" style="position:absolute;width:1080px;top:-140px;left:0">${tin(746, 756, '06:10', 80, 'Dark roast')}</div>
      <h1 class="abs" data-copy style="left:50px;top:56px;font-size:178px;white-space:nowrap;color:#3A1540">Nobody else is up.</h1>
      <div class="abs" data-copy style="left:56px;bottom:46px">${logo('#fff', 68)}</div>`,
  },
};
