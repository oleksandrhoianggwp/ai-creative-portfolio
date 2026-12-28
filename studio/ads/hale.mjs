const logo = (c, s) => `<span class="h" style="font-size:${s}px;color:${c};line-height:.8;white-space:nowrap">Hale &amp; Heavy</span>`;
export const css = `
body{font-family:'Bricolage Grotesque Variable';color:#1A2FC4;background:#F9C1C5}
h1,.h{font-weight:800;font-stretch:75%;font-variation-settings:'opsz' 96;letter-spacing:-.045em;line-height:.8}
.s{font-weight:600;line-height:1.2;letter-spacing:-.01em}
.btn{display:inline-block;background:#1A2FC4;color:#FDDF3C;font-weight:750;padding:.6em .9em;white-space:nowrap}
`;
export const ads = {
  'hale-2': {
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('hale-2')}" style="top:40px"><div class="abs" style="left:0;top:0;width:1080px;height:44px;background:#FDDF3C"></div>
      <h1 class="abs" data-copy style="left:44px;top:58px;font-size:262px;white-space:nowrap">The jar won.<br>Once.</h1>
      <p class="abs s" data-copy style="left:470px;top:330px;width:560px;font-size:39px">Grip is trainable at any age. We coach it twice a week, from fifty up.</p>
      <div class="abs" data-copy style="left:48px;bottom:52px">${logo('#1A2FC4', 78)}</div>`,
  },
  'hale-3': {
    formats: ['4x5'],
    html: (f, img) => `<style>body{background:#FBC1C5}.r{position:absolute;left:0;width:1080px;border-top:4px solid #1A2FC4;height:112px;font-size:62px;letter-spacing:-.03em;font-weight:700}.r b{position:absolute;left:48px;top:19px;font-weight:800}.r span{position:absolute;left:330px;top:19px;font-weight:500}.on{background:#1A2FC4;color:#FDDF3C}.on span{font-weight:800}</style>
      <h1 class="abs" data-copy style="left:44px;top:56px;font-size:204px;white-space:nowrap">Two sessions.<br>That’s the week.</h1>
      ${['Nothing', 'Lift, 40 minutes', 'Nothing', 'Nothing', 'Lift, 40 minutes', 'Show off', 'Lie down'].map((t, i) => `<div class="r ${i === 1 || i === 4 ? 'on' : ''}" style="top:${420 + i * 112}px"><b>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</b><span>${t}</span></div>`).join('')}
      <div class="abs" style="left:0;right:0;top:1204px;border-top:4px solid #1A2FC4"></div>
      <div class="abs" data-copy style="left:48px;bottom:50px">${logo('#1A2FC4', 78)}</div>
      <p class="abs s" data-copy style="right:48px;bottom:44px;font-size:37px;text-align:right">Coached strength,<br>from fifty up</p>`,
  },
  'hale-4': {
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('hale-4')}">
      <h1 class="abs" data-copy style="left:44px;top:58px;font-size:206px;white-space:nowrap;color:#FBC1C5">First three<br>are on us.</h1>
      <p class="abs s" data-copy style="right:48px;top:236px;width:300px;font-size:39px;color:#fff">Three coached sessions. No card, no lycra.</p>
      <div class="abs" data-copy style="left:48px;bottom:46px">${logo('#fff', 78)}</div>
      <div class="abs" data-copy style="right:48px;bottom:40px;font-size:36px"><span class="btn" style="background:#FDDF3C;color:#1A2FC4">Pick a Tuesday</span></div>`,
  },
};
