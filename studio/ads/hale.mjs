const logo = (c, s) => `<span class="h" style="font-size:${s}px;color:${c};line-height:.8;white-space:nowrap">Hale &amp; Heavy</span>`;
export const css = `
body{font-family:'Bricolage Grotesque Variable';color:#1A2FC4;background:#F9C1C5}
h1,.h{font-weight:800;font-stretch:75%;font-variation-settings:'opsz' 96;letter-spacing:-.012em;line-height:.82}
.s{font-weight:600;line-height:1.2;letter-spacing:-.01em}
.btn{display:inline-block;background:#1A2FC4;color:#FDDF3C;font-weight:750;padding:.6em .9em;white-space:nowrap}
`;
export const ads = {
  'hale-1': {
    formats: ['4x5', '9x16', '1.91x1'],
    wide: img => `<style>body{background:#1530CB}</style><img class="abs" src="${img('hale-1')}" style="width:712px;height:890px;left:530px;top:-114px;-webkit-mask:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)">
      <h1 class="abs" data-copy style="left:46px;top:46px;font-size:112px;white-space:nowrap;color:#FBC1C5">Carry your<br>own suitcase<br>at eighty.</h1>
      <p class="abs s" data-copy style="left:50px;top:350px;font-size:32px;color:#fff;white-space:nowrap">Strength coaching from fifty up.</p>
      <div class="abs" data-copy style="left:50px;top:416px;font-size:29px"><span class="btn" style="background:#FDDF3C;color:#1A2FC4">Try three free</span></div>
      <div class="abs" data-copy style="left:50px;bottom:46px">${logo('#FDDF3C', 60)}</div>`,
    html: (f, img) => { const v = f === '9x16', btn = '<span class="btn" style="background:#FDDF3C;color:#1A2FC4">Try three free</span>'; return `<style>body{background:#1530CB}</style><img class="abs" src="${img(v ? 'hale-1-tall' : 'hale-1')}" style="${v ? 'left:0;top:56px;width:1080px;height:1920px;-webkit-mask:linear-gradient(transparent,#000 8%)' : 'width:960px;height:1200px;left:82px;top:148px;-webkit-mask:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent),linear-gradient(transparent,#000 9%);-webkit-mask-composite:source-in'}">
      <h1 class="abs" data-copy style="left:48px;top:${v ? 340 : 52}px;font-size:${v ? 150 : 146}px;white-space:nowrap;color:#FBC1C5">Carry your own<br>suitcase at eighty.</h1>
      <p class="abs s" data-copy style="left:52px;top:${v ? 632 : 344}px;width:290px;font-size:40px;color:#fff">Strength coaching from fifty up.</p>
      <div class="abs" data-copy style="left:52px;${v ? 'top:806px;font-size:36px' : 'top:520px;font-size:35px'}">${btn}</div>
      <div class="abs" data-copy style="${v ? 'left:52px;top:258px' : 'right:52px;top:348px'}">${v ? logo('#FDDF3C', 82) : '<span class="h" style="font-size:78px;color:#FDDF3C;display:block;text-align:right">Hale &amp;<br>Heavy</span>'}</div>`; },
  },
  'hale-2': {
    formats: ['4x5', '9x16'],
    html: (f, img) => f === '9x16' ? `<style>body{background:#FDDF32}</style><img class="bg" src="${img('hale-2-tall')}" style="top:236px;left:40px;-webkit-mask:linear-gradient(transparent,#000 12%),linear-gradient(90deg,transparent,#000 12%);-webkit-mask-composite:source-in">
      <div class="abs" data-copy style="left:52px;top:256px">${logo('#1A2FC4', 82)}</div>
      <h1 class="abs" data-copy style="left:44px;top:350px;font-size:246px;white-space:nowrap">The jar won.<br>Once.</h1>
      <p class="abs s" data-copy style="left:530px;top:590px;width:480px;font-size:40px">Grip is trainable at any age. We coach it twice a week, from fifty up.</p>
      <div class="abs" data-copy style="left:52px;top:790px;font-size:36px"><span class="btn">Try three free</span></div>` : `<style>body{background:#FDDF32}</style><img class="bg" src="${img('hale-2')}" style="top:40px;left:44px;-webkit-mask:linear-gradient(90deg,transparent,#000 10%)"><div class="abs" style="left:0;top:0;width:1080px;height:44px;background:#FDDF3C"></div>
      <h1 class="abs" data-copy style="left:44px;top:54px;font-size:246px;white-space:nowrap">The jar won.<br>Once.</h1>
      <p class="abs s" data-copy style="left:530px;top:304px;width:500px;font-size:40px">Grip is trainable at any age. We coach it twice a week, from fifty up.</p>
      <div class="abs" data-copy style="left:48px;top:660px"><span class="h" style="font-size:86px;display:block">Hale &amp;<br>Heavy</span></div>
      <div class="abs" data-copy style="left:48px;top:846px;font-size:31px"><span class="btn">Try three free</span></div>`,
  },
  'hale-3': {
    formats: ['4x5', '9x16'],
    html: (f, img) => { const v = f === '9x16', y0 = v ? 630 : 396, h = v ? 74 : 104; return `<style>body{background:#FBC1C5}.r{position:absolute;left:0;width:1080px;border-top:4px solid #1A2FC4;height:${h}px;font-size:${v ? 46 : 58}px;letter-spacing:-.03em;font-weight:700}.r b{position:absolute;left:48px;top:${v ? 9 : 17}px;font-weight:800}.r span{position:absolute;left:330px;top:${v ? 9 : 17}px;font-weight:500}.on{background:#1A2FC4;color:#FDDF3C}.on span{font-weight:800}</style>
      ${v ? `<img class="abs" src="${img('hale-3-mul')}" style="width:900px;left:90px;top:1210px;mix-blend-mode:multiply"><div class="abs" data-copy style="left:52px;top:256px">${logo('#1A2FC4', 82)}</div>` : ''}
      <h1 class="abs" data-copy style="left:44px;top:${v ? 334 : 50}px;font-size:${v ? 170 : 186}px;white-space:nowrap">Two sessions.<br>That’s the week.</h1>
      ${['Nothing', 'Lift, 40 minutes', 'Nothing', 'Nothing', 'Lift, 40 minutes', 'Show off', 'Lie down'].map((t, i) => `<div class="r ${i === 1 || i === 4 ? 'on' : ''}" style="top:${y0 + i * h}px"><b>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</b><span>${t}</span></div>`).join('')}
      <div class="abs" style="left:0;right:0;top:${y0 + 7 * h}px;border-top:4px solid #1A2FC4"></div>
      ${v ? '<div class="abs" data-copy style="left:52px;top:1168px;font-size:34px"><span class="btn">Try three free</span></div>' : `<div class="abs" data-copy style="left:48px;bottom:112px">${logo('#1A2FC4', 86)}</div><p class="abs s" data-copy style="left:50px;bottom:46px;font-size:36px">Coached strength, from fifty up</p><div class="abs" data-copy style="right:48px;bottom:62px;font-size:40px"><span class="btn">Try three free</span></div>`}`; },
  },
  'hale-4': {
    formats: ['4x5', '9x16', '1.91x1'],
    wide: img => `<img class="abs" src="${img('hale-4-wide')}" style="width:1200px;left:0;top:-34px">
      <h1 class="abs" data-copy style="left:44px;top:46px;font-size:150px;line-height:.79;white-space:nowrap">First three<br>are on us.</h1>
      <p class="abs s" data-copy style="left:50px;top:312px;font-size:29px">Three coached strength<br>sessions, from fifty up.<br>No card, no mirrors.</p>
      <div class="abs" data-copy style="left:48px;top:438px;font-size:28px"><span class="btn">Pick a Tuesday</span></div>
      <div class="abs" data-copy style="left:48px;bottom:44px">${logo('#1A2FC4', 58)}</div>`,
    html: (f, img) => { const v = f === '9x16'; return `<style>body{background:#FEBECC}</style><img class="bg" src="${img(v ? 'hale-4-tall' : 'hale-4')}" style="${v ? 'top:236px;-webkit-mask:linear-gradient(transparent,#000 14%)' : ''}">
      <h1 class="abs" data-copy style="left:44px;top:${v ? 340 : 52}px;font-size:${v ? 232 : 236}px;line-height:.79;white-space:nowrap">First three<br>are on us.</h1>
      <p class="abs s" data-copy style="left:52px;top:${v ? 738 : 462}px;font-size:40px;white-space:nowrap">Three coached strength sessions,<br>from fifty up. No card, no mirrors.</p>
      <div class="abs" data-copy style="${v ? 'left:52px;top:852px;font-size:38px' : 'left:48px;bottom:36px;font-size:36px'}"><span class="btn">Pick a Tuesday</span></div>
      <div class="abs" data-copy style="${v ? 'left:52px;top:256px' : 'right:48px;bottom:58px'}">${logo('#1A2FC4', v ? 82 : 86)}</div>`; },
  },
};
