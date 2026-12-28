const logo = (c, s) => `<span style="font:400 ${s}px/1 'Young Serif';letter-spacing:-.02em;color:${c};white-space:nowrap">Kiln Yard</span>`;
// 74 m2 plan, drawn to scale: 100 units = 1 m
const plan = (c, sofa, labels = true) => `<g fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round">
  <path stroke-width="22" stroke-linecap="square" d="M0 0H1060V700H0Z"/>
  <g stroke-width="13"><path d="M470 0V205M470 300V320M470 405V410M470 495V700M0 320H100M195 320H300M385 320H470M250 320V360M250 445V500M0 500H250M250 500H290M380 500H470"/></g>
  <g stroke="${sofa.bg}" stroke-width="24" stroke-linecap="butt"><path d="M110 0H250M0 560V650M620 700H760M850 700H990M1060 250V410M1060 480V620M300 700H400M0 120V210"/></g>
  <g stroke-width="4"><path d="M110 -9H250M110 9H250M-9 560V650M9 560V650M620 691H760M620 709H760M850 691H990M850 709H990M1051 250V410M1069 250V410M1051 480V620M1069 480V620M300 691H400M300 709H400M-9 120V210M9 120V210"/></g>
  <path d="M470 205A95 95 0 0 0 375 300H470M100 320A95 95 0 0 1 195 415V320M300 320A85 85 0 0 0 385 235V320M250 360A85 85 0 0 0 165 445H250M290 500A90 90 0 0 1 380 590V500"/>
  <path d="M640 11V80H1049M700 22h70v46h-70zM860 45a13 13 0 1 0 .1 0M900 45a13 13 0 1 0 .1 0M960 80V11"/>
  <path d="M60 40H230V240H60ZM60 95H230M75 50H140V85H75ZM150 50H215V85H150ZM300 570H450V690H300M330 585h40v90h-40z" stroke-width="4"/>
  <path d="M20 345H105V480H20ZM35 360H90V465H35ZM130 440h55v45h-55zM150 345a26 20 0 1 0 .1 0" stroke-width="4"/>
  <circle cx="650" cy="240" r="62"/><path d="M632 152h36M632 328h36M562 222v36M738 222v36" stroke-width="12" stroke-linecap="round"/></g>
  ${labels ? sofa.html : ''}`;
const sofaAt = (x, y, r, fill, stroke) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-105" y="-46" width="210" height="92" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="5" ${fill === 'none' ? 'stroke-dasharray="14 11"' : ''}/><path d="M-80 -20H80V46M-80 -20V46M0 -20V46" fill="none" stroke="${stroke}" stroke-width="4" ${fill === 'none' ? 'stroke-dasharray="14 11"' : ''}/></g>`;
export const css = `
body{font-family:'Instrument Sans Variable';color:#F3EAD8;background:#0E4637}h1{font-family:'Young Serif';font-weight:400;letter-spacing:-.025em;line-height:1.0}
.btn{display:inline-block;background:#F3EAD8;color:#0E4637;font-weight:700;padding:.66em 1em;white-space:nowrap}
.s{font-weight:550;line-height:1.28}
`;
export const ads = {
  'kiln-1': {
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('kiln-1')}">
      <h1 class="abs" data-copy style="left:56px;top:58px;font-size:97px;white-space:nowrap">They fired bricks here.<br>You’d just be making<br>dinner.</h1>
      <p class="abs s" data-copy style="left:58px;bottom:50px;width:520px;font-size:36px">${logo('#F3EAD8', 62)}<br><span style="display:block;margin-top:14px">42 homes in a former brickworks. Ghent, by the water.</span></p>
      <div class="abs" data-copy style="right:56px;bottom:54px;font-size:34px"><span class="btn">See the homes</span></div>`,
  },
  'kiln-2': {
    formats: ['4x5'],
    html: () => `<h1 class="abs" data-copy style="left:56px;top:58px;font-size:140px;white-space:nowrap">Where would<br>the sofa go?</h1>
      <svg class="abs" style="left:0;top:384px" width="1080" height="700" viewBox="-40 -30 1140 760">${plan('#F3EAD8', { bg: '#0E4637', html: `${sofaAt(780, 610, 0, '#D9552F', '#F3EAD8')}${sofaAt(565, 480, -90, 'none', '#F3EAD8')}${sofaAt(960, 330, 90, 'none', '#F3EAD8')}<g font-family="Young Serif" font-size="38" fill="#F3EAD8"><text x="722" y="540">Here?</text><text x="630" y="470">Here?</text><text x="838" y="210">Or here?</text></g>` })}</svg>
      <p class="abs s" data-copy style="left:58px;bottom:54px;width:560px;font-size:37px">Home 17, 74 m², two bedrooms.<br>Get all 42 floor plans by email.</p>
      <div class="abs" data-copy style="right:56px;bottom:58px;font-size:36px"><span class="btn">Send me the plans</span></div>`,
  },
  'kiln-3': {
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('kiln-3')}">
      <h1 class="abs" data-copy style="left:330px;top:52px;font-size:86px;white-space:nowrap;color:#17291F">The sun gets<br>to the table<br>around four.</h1>
      <div class="abs" data-copy style="left:56px;bottom:52px">${logo('#F3EAD8', 66)}</div>
      <p class="abs s" data-copy style="right:56px;bottom:50px;font-size:35px;text-align:right">South-west homes, Ghent.<br>Viewings on Saturdays.</p>`,
  },
  'kiln-4': {
    formats: ['4x5'],
    html: (f, img) => `<img class="bg" src="${img('kiln-4')}">
      <svg class="abs" style="left:290px;top:600px;mix-blend-mode:multiply;opacity:.72;transform:rotate(-13deg)" width="470" height="330" viewBox="-40 -30 1140 760">${plan('#3b4a44', { bg: '#fff', html: '' }, false)}</svg>
      <h1 class="abs" data-copy style="left:56px;top:62px;font-size:128px;white-space:nowrap">Stop viewing<br>flats on your<br>lunch break.</h1>
      <div class="abs" data-copy style="left:56px;top:486px;font-size:35px"><span class="btn">Book a 20-minute video tour</span></div>
      <div class="abs" data-copy style="right:52px;bottom:44px">${logo('#F3EAD8', 62)}</div>`,
  },
};
