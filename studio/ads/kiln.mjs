const logo = (c, s) => `<span style="font:400 ${s}px/1 'Young Serif';letter-spacing:-.02em;color:${c};white-space:nowrap">Kiln Yard</span>`;
// 74 m2 plan, drawn to scale: 100 units = 1 m. One door per room, no swing meets another.
export const plan = (c, sofa, labels = true) => `<g fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round">
  <path stroke-width="22" stroke-linecap="square" d="M0 0H1060V700H0Z"/>
  <g stroke-width="13"><path d="M470 0V290M470 410V700M0 270H360M450 270H470M0 430H360M450 430H470M230 270V325M230 410V430"/></g>
  <g stroke="${sofa.bg}" stroke-width="24" stroke-linecap="butt"><path d="M90 0H250M500 0H590M0 320V380M0 500V545M240 700H370M620 700H760M850 700H990M1060 250V410M1060 480V620"/></g>
  <g stroke-width="4"><path d="M90 -9H250M90 9H250M-9 320V380M9 320V380M-9 500V545M9 500V545M240 691H370M240 709H370M620 691H760M620 709H760M850 691H990M850 709H990M1051 250V410M1069 250V410M1051 480V620M1069 480V620"/></g>
  <path d="M450 270V180A90 90 0 0 0 360 270M450 430V520A90 90 0 0 1 360 430M230 410H315A85 85 0 0 0 230 325M500 0V90A90 90 0 0 0 590 0"/>
  <path d="M640 11V76H1049M700 22h70v42h-70zM860 43a13 13 0 1 0 .1 0M900 43a13 13 0 1 0 .1 0M960 76V11"/>
  <path d="M16 50H216V220H16ZM68 50V220M26 62H60V128H26ZM26 142H60V208H26ZM300 14H456V66H300ZM378 14V66M16 566H216V686H16ZM68 566V686M26 592H60V660H26ZM396 556H458V688H396ZM396 622H458M256 640H346V686H256Z" stroke-width="4"/>
  <path d="M16 284H106V416H16ZM28 296H94V404H28ZM138 284H204V326H138ZM150 293H192V317H150ZM138 404H182V418H138ZM160 352a18 25 0 1 0 .1 0" stroke-width="4"/>
  <circle cx="650" cy="240" r="62"/><path d="M632 152h36M632 328h36M562 222v36M738 222v36" stroke-width="12" stroke-linecap="round"/></g>
  ${labels ? sofa.html : ''}`;
export const sofaAt = (x, y, r, fill, stroke) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-105" y="-46" width="210" height="92" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="5" ${fill === 'none' ? 'stroke-dasharray="14 11"' : ''}/><path d="M-80 -20H80V46M-80 -20V46M0 -20V46" fill="none" stroke="${stroke}" stroke-width="4" ${fill === 'none' ? 'stroke-dasharray="14 11"' : ''}/></g>`;
export const css = `
body{font-family:'Instrument Sans Variable';color:#F3EAD8;background:#0E4637}h1{font-family:'Young Serif';font-weight:400;letter-spacing:-.025em;line-height:1.0}
.btn{display:inline-block;background:#F3EAD8;color:#0E4637;font-weight:700;padding:.66em 1em;white-space:nowrap}
.s{font-weight:550;line-height:1.28}
`;
export const ads = {
  'kiln-1': {
    formats: ['4x5', '9x16', '1.91x1'],
    wide: img => `<img class="abs" src="${img('kiln-1-wide')}" style="width:1200px;left:0;top:-6px">
      <h1 class="abs" data-copy style="left:46px;top:46px;font-size:62px;white-space:nowrap">They fired bricks<br>here. You’d just be<br>making dinner.</h1>
      <p class="abs s" data-copy style="left:50px;top:258px;font-size:27px">42 homes in a former<br>brickworks in Ghent.</p>
      <div class="abs" data-copy style="left:48px;top:356px;font-size:27px"><span class="btn">See the homes</span></div>
      <div class="abs" data-copy style="left:48px;bottom:40px">${logo('#F3EAD8', 48)}</div>`,
    html: (f, img) => f === '9x16' ? `<img class="bg" src="${img('kiln-1-tall')}">
      <div class="abs" data-copy style="left:58px;top:256px">${logo('#F3EAD8', 64)}</div>
      <h1 class="abs" data-copy style="left:56px;top:336px;font-size:90px;white-space:nowrap">They fired bricks<br>here. You’d just be<br>making dinner.</h1>
      <p class="abs s" data-copy style="left:60px;top:624px;font-size:40px;white-space:nowrap">42 homes in a former brickworks in Ghent.</p>
      <div class="abs" data-copy style="left:58px;top:694px;font-size:34px"><span class="btn">See the homes</span></div>` : `<img class="bg" src="${img('kiln-1')}">
      <h1 class="abs" data-copy style="left:56px;top:54px;font-size:91px;white-space:nowrap">They fired bricks<br>here. You’d just be<br>making dinner.</h1>
      <div class="abs" data-copy style="left:58px;bottom:60px">${logo('#F3EAD8', 64)}</div>
      <p class="abs s" data-copy style="left:60px;top:346px;font-size:36px">42 homes in a former brickworks in Ghent.</p>
      <div class="abs" data-copy style="right:56px;bottom:52px;font-size:35px"><span class="btn">See the homes</span></div>`,
  },
  'kiln-2': {
    formats: ['4x5', '9x16', '1.91x1'],
    wide: () => `<svg class="abs" style="left:436px;top:62px" width="750" height="500" viewBox="-40 -30 1140 760">${plan('#F3EAD8', { bg: '#0E4637', html: `${sofaAt(780, 635, 180, '#D9552F', '#F3EAD8')}${sofaAt(535, 560, -90, 'none', '#F3EAD8')}${sofaAt(990, 330, 90, 'none', '#F3EAD8')}<g font-family="Young Serif" font-size="46" fill="#F3EAD8"><text x="898" y="652">Here?</text><text x="600" y="545">Here?</text><text x="846" y="206">Or here?</text></g>` })}</svg>
      <h1 class="abs" data-copy style="left:46px;top:46px;font-size:80px;white-space:nowrap">Where<br>would the<br>sofa go?</h1>
      <p class="abs s" data-copy style="left:50px;top:314px;width:350px;font-size:27px">Home 17, 74 m², two bedrooms. Get all 42 floor plans by email.</p>
      <div class="abs" data-copy style="left:48px;top:442px;font-size:27px"><span class="btn">Send me the plans</span></div>
      <div class="abs" data-copy style="left:48px;bottom:42px">${logo('#F3EAD8', 44)}</div>`,
    html: f => `${f === '9x16' ? `<style>.f9x16 h1{top:332px!important;font-size:118px!important}.f9x16 svg{top:578px!important;left:24px!important;width:860px!important;height:556px!important}.f9x16 .end{top:1146px;bottom:auto!important;font-size:35px!important}.f9x16 .cta{top:1152px;bottom:auto!important;right:65px!important;font-size:34px!important}</style><div class="abs" data-copy style="left:58px;top:256px">${logo('#F3EAD8', 64)}</div>` : ''}<h1 class="abs" data-copy style="left:56px;top:58px;font-size:140px;white-space:nowrap">Where would<br>the sofa go?</h1>
      <svg class="abs" style="left:0;top:384px" width="1080" height="700" viewBox="-40 -30 1140 760">${plan('#F3EAD8', { bg: '#0E4637', html: `${sofaAt(780, 635, 180, '#D9552F', '#F3EAD8')}${sofaAt(535, 560, -90, 'none', '#F3EAD8')}${sofaAt(990, 330, 90, 'none', '#F3EAD8')}<g font-family="Young Serif" font-size="38" fill="#F3EAD8"><text x="898" y="650">Here?</text><text x="600" y="545">Here?</text><text x="868" y="208">Or here?</text></g>` })}</svg>
      <p class="abs s end" data-copy style="left:58px;bottom:54px;width:560px;font-size:37px">Home 17, 74 m², two bedrooms.<br>Get all 42 floor plans by email.</p>
      <div class="abs cta" data-copy style="right:56px;bottom:58px;font-size:36px"><span class="btn">Send me the plans</span></div>`,
  },
  'kiln-3': {
    formats: ['4x5', '9x16'],
    html: (f, img) => { const v = f === '9x16'; return `<img class="bg" src="${img(v ? 'kiln-3-tall' : 'kiln-3')}" style="filter:contrast(1.08) brightness(1.06)"><div class="bg" style="mix-blend-mode:soft-light;background:linear-gradient(118deg,rgba(255,214,120,.0) 30%,rgba(255,206,110,.75) 52%,rgba(255,206,110,0) 78%)"></div>
      <h1 class="abs" data-copy style="left:0;right:0;top:${v ? 356 : 74}px;font-size:${v ? 118 : 116}px;text-align:center;white-space:nowrap">The sun gets<br>to the table<br>around four.</h1>
      <div class="abs" data-copy style="${v ? 'left:0;right:0;text-align:center;top:256px' : 'left:56px;bottom:50px'}">${logo('#F3EAD8', v ? 62 : 64)}</div>
      ${v ? '<div class="abs" data-copy style="left:0;right:0;top:744px;text-align:center;font-size:38px"><span class="btn">See the south-west homes</span></div>' : '<div class="abs" data-copy style="right:56px;bottom:46px;font-size:35px"><span class="btn">See the south-west homes</span></div>'}`; },
  },
  'kiln-4': {
    formats: ['4x5', '9x16', '1x1'],
    html: (f, img) => { const v = f === '9x16', q = f === '1x1', id = v ? 'kiln-4-tall' : 'kiln-4', at = q ? 'height:1350px;top:-120px' : '', [x, y, w, r] = v ? [330, 776, 420, -12] : q ? [318, 474, 436, -13] : [318, 594, 436, -13]; return `<img class="bg" src="${img(id)}" style="${at}">
      <svg class="abs" style="left:${x}px;top:${y}px;mix-blend-mode:multiply;opacity:.6;transform:rotate(${r}deg)" width="${w}" height="${w * .702}" viewBox="-40 -30 1140 760">${plan('#3b4a44', { bg: '#fff', html: '' }, false)}</svg>
      <img class="bg" src="${img(id + '-over')}" style="${at}">
      ${v ? `<div class="abs" data-copy style="left:58px;top:250px">${logo('#F3EAD8', 60)}</div>` : ''}
      <h1 class="abs" data-copy style="left:56px;top:${v ? 322 : q ? 40 : 58}px;font-size:${v ? 96 : q ? 100 : 122}px;white-space:nowrap">Stop viewing<br>flats on your<br>lunch break.</h1>
      <div class="abs" data-copy style="${v ? 'left:58px;top:626px;font-size:34px' : q ? 'left:56px;top:354px;font-size:32px' : 'left:56px;top:446px;font-size:35px'}"><span class="btn">Book a 20-minute video tour</span></div>
      ${v ? '' : `<div class="abs" data-copy style="right:56px;${q ? 'top:52px' : 'bottom:44px'}">${logo('#F3EAD8', q ? 52 : 62)}</div>`}`; },
  },
};
