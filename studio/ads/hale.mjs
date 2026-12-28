const logo = (c, s) => `<span class="h" style="font-size:${s}px;color:${c};line-height:.8;white-space:nowrap">Hale &amp; Heavy</span>`;
export const css = `
body{font-family:'Bricolage Grotesque Variable';color:#1A2FC4;background:#F9C1C5}
h1,.h{font-weight:800;font-stretch:75%;font-variation-settings:'opsz' 96;letter-spacing:-.012em;line-height:.82}
.s{font-weight:600;line-height:1.2;letter-spacing:-.01em}
.btn{display:inline-block;background:#1A2FC4;color:#FDDF3C;font-weight:750;padding:.6em .9em;white-space:nowrap}
`;
export const ads = {
  'hale-1': {
    formats: ['4x5', '9x16'],
    html: (f, img) => { const v = f === '9x16', btn = '<span class="btn" style="background:#FDDF3C;color:#1A2FC4">Start with two sessions</span>'; return `<style>body{background:#1530CB}</style><img class="abs" src="${img(v ? 'hale-1-tall' : 'hale-1')}" style="${v ? 'left:0;top:0;width:1080px;height:1920px' : 'width:890px;height:1112px;left:95px;top:236px;-webkit-mask:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent),linear-gradient(transparent,#000 9%);-webkit-mask-composite:source-in'}">
      <h1 class="abs" data-copy style="left:48px;top:${v ? 350 : 52}px;font-size:${v ? 150 : 146}px;white-space:nowrap;color:#FBC1C5">Carry your own<br>suitcase at eighty.</h1>
      <p class="abs s" data-copy style="left:52px;top:${v ? 660 : 344}px;width:290px;font-size:40px;color:#fff">Strength coaching from fifty up.</p>
      <div class="abs" data-copy style="${v ? 'left:52px;top:258px' : 'right:52px;top:348px'}">${v ? logo('#FDDF3C', 82) : '<span class="h" style="font-size:78px;color:#FDDF3C;display:block;text-align:right">Hale &amp;<br>Heavy</span>'}</div>`; },
  },
  'hale-2': {
    formats: ['4x5', '9x16'],
    html: (f, img) => f === '9x16' ? `<style>body{background:#FDDF32}</style><img class="bg" src="${img('hale-2-tall')}" style="top:190px;-webkit-mask:linear-gradient(transparent,#000 12%)">
      <div class="abs" data-copy style="left:52px;top:256px">${logo('#1A2FC4', 82)}</div>
      <h1 class="abs" data-copy style="left:44px;top:350px;font-size:246px;white-space:nowrap">The jar won.<br>Once.</h1>
      <p class="abs s" data-copy style="left:530px;top:590px;width:480px;font-size:40px">Grip is trainable at any age. We coach it twice a week, from fifty up.</p>` : `<img class="bg" src="${img('hale-2')}" style="top:40px"><div class="abs" style="left:0;top:0;width:1080px;height:44px;background:#FDDF3C"></div>
      <h1 class="abs" data-copy style="left:44px;top:54px;font-size:246px;white-space:nowrap">The jar won.<br>Once.</h1>
      <p class="abs s" data-copy style="left:530px;top:304px;width:500px;font-size:40px">Grip is trainable at any age. We coach it twice a week, from fifty up.</p>
      <div class="abs" data-copy style="left:48px;top:660px"><span class="h" style="font-size:86px;display:block">Hale &amp;<br>Heavy</span></div>`,
  },
  'hale-3': {
    formats: ['4x5', '9x16'],
    html: (f, img) => { const v = f === '9x16', y0 = v ? 690 : 420, h = v ? 92 : 112; return `<style>body{background:#FBC1C5}.r{position:absolute;left:0;width:1080px;border-top:4px solid #1A2FC4;height:${h}px;font-size:${v ? 54 : 62}px;letter-spacing:-.03em;font-weight:700}.r b{position:absolute;left:48px;top:${v ? 12 : 19}px;font-weight:800}.r span{position:absolute;left:330px;top:${v ? 12 : 19}px;font-weight:500}.on{background:#1A2FC4;color:#FDDF3C}.on span{font-weight:800}</style>
      ${v ? `<img class="abs" src="${img('hale-3')}" style="width:900px;left:90px;top:1210px;-webkit-mask:linear-gradient(transparent 14%,#000 30%),linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);-webkit-mask-composite:source-in"><div class="abs" data-copy style="left:52px;top:256px">${logo('#1A2FC4', 82)}</div>` : ''}
      <h1 class="abs" data-copy style="left:44px;top:${v ? 352 : 52}px;font-size:${v ? 184 : 190}px;white-space:nowrap">Two sessions.<br>That’s the week.</h1>
      ${['Nothing', 'Lift, 40 minutes', 'Nothing', 'Nothing', 'Lift, 40 minutes', 'Show off', 'Lie down'].map((t, i) => `<div class="r ${i === 1 || i === 4 ? 'on' : ''}" style="top:${y0 + i * h}px"><b>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</b><span>${t}</span></div>`).join('')}
      <div class="abs" style="left:0;right:0;top:${y0 + 7 * h}px;border-top:4px solid #1A2FC4"></div>
      ${v ? '' : `<div class="abs" data-copy style="left:48px;bottom:46px">${logo('#1A2FC4', 78)}</div><p class="abs s" data-copy style="right:48px;bottom:40px;font-size:37px;text-align:right">Coached strength,<br>from fifty up</p>`}`; },
  },
  'hale-4': {
    formats: ['4x5', '9x16'],
    html: (f, img) => { const v = f === '9x16'; return `<img class="bg" src="${img(v ? 'hale-4-tall' : 'hale-4')}">
      <h1 class="abs" data-copy style="left:44px;top:${v ? 352 : 54}px;font-size:${v ? 196 : 200}px;white-space:nowrap;color:#FBC1C5">First three<br>are on us.</h1>
      <div class="abs" data-copy style="${v ? 'left:52px;top:256px' : 'right:48px;top:72px'}">${v ? logo('#FDDF3C', 82) : '<span class="h" style="font-size:78px;color:#FDDF3C;display:block;text-align:right">Hale &amp;<br>Heavy</span>'}</div>
      <p class="abs s" data-copy style="${v ? 'left:65px;top:1414px;width:560px;font-size:42px;z-index:2' : 'left:48px;bottom:36px;width:520px;font-size:41px;z-index:2'};color:#fff">Three coached sessions. No card, no mirrors.</p>
      ${v ? '<div class="abs" style="left:0;right:0;top:1392px;bottom:0;background:#1A2FC4"></div><div class="abs" data-copy style="right:65px;top:1424px;font-size:42px"><span class="btn" style="background:#FDDF3C;color:#1A2FC4">Pick a Tuesday</span></div>' : '<div class="abs" style="left:0;right:0;bottom:0;height:170px;background:#1A2FC4"></div><div class="abs" data-copy style="right:48px;bottom:48px;font-size:38px"><span class="btn" style="background:#FDDF3C;color:#1A2FC4">Pick a Tuesday</span></div>'}`; },
  },
};
