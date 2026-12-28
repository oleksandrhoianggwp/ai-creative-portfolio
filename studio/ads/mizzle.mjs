const logo = (c, s) => `<span style="font:900 ${s}px/.8 'Darker Grotesque Variable';letter-spacing:-.05em;color:${c}">mizzle</span>`;
export const css = `
body{font-family:'Darker Grotesque Variable';color:#fff;background:#8F9693}
h1,.xl{font-weight:900;letter-spacing:-.06em;line-height:.68}
.t{font-weight:700;font-size:46px;line-height:1.0;letter-spacing:-.01em}
`;
export const ads = {
  'mizzle-1': {
    formats: ['4x5', '9x16'],
    html: (f, img) => f === '9x16' ? `<img class="bg" src="${img('mizzle-1-tall')}">
      <h1 class="abs" data-copy style="left:28px;top:404px;font-size:404px;white-space:nowrap">outside</h1>
      <img class="bg" src="${img('mizzle-1-tall-cut')}">
      <p class="abs t" data-copy style="left:46px;top:726px;font-size:66px;line-height:.86">is the<br>forecast.</p>
      <div class="abs" data-copy style="left:46px;top:1160px">${logo('#fff', 100)}</div>
      <p class="abs t" data-copy style="right:46px;top:1140px;text-align:right">The Standing<br>Shell, $190</p>` : `<img class="bg" src="${img('mizzle-1')}">
      <h1 class="abs" data-copy style="left:28px;top:92px;font-size:404px;white-space:nowrap">outside</h1>
      <img class="bg" src="${img('mizzle-1-cut')}">
      <p class="abs t" data-copy style="left:46px;top:404px;font-size:62px;line-height:.86">is the<br>forecast.</p>
      <div class="abs" data-copy style="left:46px;bottom:58px">${logo('#fff', 96)}</div>
      <p class="abs t" data-copy style="right:46px;bottom:46px;text-align:right">The Standing Shell<br>$190</p>`,
  },
  'mizzle-2': {
    formats: ['4x5', '1x1'],
    html: (f, img) => f === '1x1' ? `<img class="bg" src="${img('mizzle-2')}" style="height:1350px;top:-110px">
      <h1 class="abs" data-copy style="left:40px;top:600px;font-size:264px;white-space:nowrap">It can’t<br>get in.</h1>
      <p class="abs t" data-copy style="right:48px;top:780px;width:330px;text-align:right;font-size:42px">20K waterproof. Every seam taped.</p>
      <div class="abs" data-copy style="right:48px;bottom:52px">${logo('#fff', 96)}</div>` : `<img class="bg" src="${img('mizzle-2')}">
      <h1 class="abs" data-copy style="left:40px;top:800px;font-size:290px;white-space:nowrap">It can’t<br>get in.</h1>
      <p class="abs t" data-copy style="right:48px;top:1052px;width:330px;text-align:right;font-size:43px">20K waterproof. Every seam taped.</p>
      <div class="abs" data-copy style="right:48px;bottom:58px">${logo('#fff', 96)}</div>`,
  },
  'mizzle-3': {
    formats: ['4x5'],
    html: (f, img) => `<style>body{background:#C9C9CD;color:#23282B}.g{position:absolute;width:540px;height:560px;overflow:hidden}.g img{position:absolute;width:640px;left:-50px}.g b{position:absolute;left:28px;top:18px;font-weight:800;font-size:40px;letter-spacing:-.02em;color:#23282B}</style>
      ${[['3a', 'Signal', -20], ['3b', 'Moss', 0], ['3c', 'Ice', 0], ['3d', 'Marigold', -20]].map(([k, n, y], i) => `<div class="g" style="left:${i % 2 * 540}px;top:${(i >> 1) * 560}px"><img src="${img('mizzle-' + k)}" style="top:${y}px"><b>${n}</b></div>`).join('')}
      <div class="abs" style="left:0;right:0;bottom:0;height:230px;background:#23282B;color:#fff"><h1 class="abs" data-copy style="left:28px;top:18px;font-size:142px;line-height:.62;white-space:nowrap">Four colours.<br>No umbrella.</h1><div class="abs" data-copy style="right:44px;top:58px">${logo('#fff', 96)}</div><p class="abs t" data-copy style="right:44px;bottom:36px;font-size:42px">$190</p></div>`,
  },
  'mizzle-4': {
    formats: ['9x16', '4x5'],
    html: (f, img) => f === '4x5' ? `<img class="bg" src="${img('mizzle-4')}" style="height:1920px;top:-400px">
      <h1 class="abs" data-copy style="left:36px;top:36px;font-size:330px;white-space:nowrap">Friday<br>10:00</h1>
      <img class="bg" src="${img('mizzle-4-cut')}" style="height:1920px;top:-400px">
      <p class="abs t" data-copy style="left:46px;bottom:46px;font-size:54px;line-height:.9">Drop 02.<br>120 shells,<br>one colour.</p>
      <div class="abs" data-copy style="right:46px;bottom:58px">${logo('#fff', 104)}</div>` : `<img class="bg" src="${img('mizzle-4')}">
      <h1 class="abs" data-copy style="left:44px;top:362px;font-size:330px;white-space:nowrap">Friday<br>10:00</h1>
      <img class="bg" src="${img('mizzle-4-cut')}">
      <p class="abs t" data-copy style="left:58px;top:1290px;font-size:62px;line-height:.9">Drop 02.<br>120 shells,<br>one colour.</p>
      <p class="abs t" data-copy style="right:58px;top:1290px;font-size:62px;line-height:.9;text-align:right">Get the link<br>before it’s<br>public.</p>
      <div class="abs" data-copy style="left:56px;top:262px">${logo('#fff', 104)}</div>`,
  },
};
