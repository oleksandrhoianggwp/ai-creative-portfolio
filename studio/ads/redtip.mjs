const logo = (c, s) => `<span class="logo" style="color:${c};font-size:${s}px">redt<em>ı</em>p</span>`;
export const css = `
body{font-family:'Schibsted Grotesk Variable';color:#14202B;background:#BBD0E0}
h1{font-weight:800;letter-spacing:-.045em;line-height:.93}
.logo{font-weight:800;letter-spacing:-.05em;line-height:1;white-space:nowrap}.logo em{font-style:normal;position:relative}.logo em::after{content:'';position:absolute;left:50%;top:.13em;width:.2em;height:.25em;border-radius:50% 50% 45% 45%;background:var(--dot,#E0261B);transform:translateX(-50%)}
.btn{display:inline-block;background:#E0261B;color:#fff;font-weight:700;padding:.62em 1em;white-space:nowrap}
.ui{position:absolute;background:#fff;font-size:33px;color:#14202B}
.ui table{width:100%;border-collapse:collapse}.ui td,.ui th{padding:21px 0;border-top:2px solid #DCE4EA;text-align:right;font-weight:500}.ui th{font-size:26px;color:#536675;border:0;padding:6px 0 12px}.ui td:first-child,.ui th:first-child{text-align:left}
.ui .hit td{background:#FFE9E4;font-weight:800;font-size:42px;letter-spacing:-.025em;padding:30px 0 34px;white-space:nowrap}.ui .hit td:last-child{font-size:138px;line-height:.8;letter-spacing:-.05em}.ui .hit td:nth-child(2){font-size:86px;line-height:.8}.ui .hit td:first-child{box-shadow:-48px 0 0 #FFE9E4}.ui .hit td:last-child{box-shadow:130px 0 0 #FFE9E4}.ui .hit td:last-child{color:#C41A10}
`;
export const ads = {
  'redtip-1': {
    formats: ['4x5', '1x1', '1.91x1'],
    wide: img => `<img class="abs" src="${img('redtip-1-wide')}" style="width:1200px;left:0;top:-52px">
      <h1 class="abs" data-copy style="left:46px;top:44px;font-size:88px;white-space:nowrap">One of these<br>invoices is wrong.</h1>
      <div class="abs" data-copy style="left:50px;bottom:28px">${logo('#14202B', 46)}</div>
      <div class="abs" data-copy style="right:46px;top:52px;font-size:28px"><span class="btn">Book a demo</span></div>`,
    html: (f, img) => f === '1x1' ? `<img class="bg" src="${img('redtip-1')}" style="height:1350px;top:-262px">
      <h1 class="abs" data-copy style="left:50px;top:48px;font-size:118px;white-space:nowrap">One of these<br>invoices is wrong.</h1>
      <div class="abs" data-copy style="left:56px;bottom:34px">${logo('#14202B', 70)}</div>
      <div class="abs" data-copy style="right:52px;bottom:30px;font-size:33px"><span class="btn">Book a demo</span></div>` : `<img class="bg" src="${img('redtip-1')}">
      <h1 class="abs" data-copy style="left:50px;top:58px;font-size:120px;white-space:nowrap">One of these<br>invoices is wrong.</h1>
      <p class="abs" data-copy style="left:56px;top:320px;font-size:39px;font-weight:550;width:580px;line-height:1.25">Redtip checks every line against its order and stops the one that doesn’t fit.</p>
      <div class="abs" data-copy style="left:56px;bottom:42px">${logo('#14202B', 70)}</div>
      <div class="abs" data-copy style="right:52px;bottom:34px;font-size:34px"><span class="btn">Book a demo</span></div>`,
  },
  'redtip-2': {
    formats: ['4x5', '9x16'],
    html: (f, img) => { const v = f === '9x16'; return `<style>body{background:#C0D1DE}</style><img class="bg" src="${img(v ? 'redtip-2-tall' : 'redtip-2')}" style="${v ? 'top:112px;-webkit-mask:linear-gradient(transparent,#000 16%)' : ''}">
      <h1 class="abs" data-copy style="left:0;right:0;text-align:center;top:${v ? 336 : 46}px;font-size:${v ? 140 : 132}px;white-space:nowrap">In case of<br>month-end.</h1>
      <p class="abs" data-copy style="left:0;right:0;text-align:center;top:${v ? 622 : 310}px;font-size:${v ? 39 : 37}px;font-weight:600;line-height:1.2">Or let Redtip match invoices to orders all month.</p>
      <div class="abs" data-copy style="${v ? 'left:0;right:0;text-align:center;top:252px' : 'left:56px;bottom:42px'}">${logo('#14202B', v ? 76 : 70)}</div>
      <div class="abs" data-copy style="${v ? 'left:0;right:0;text-align:center;top:690px;font-size:38px' : 'right:52px;bottom:34px;font-size:34px'}"><span class="btn">Book a demo</span></div>`; },
  },
  'redtip-3': {
    formats: ['4x5', '9x16', '1.91x1'],
    wide: () => `<style>body{background:#E0261B}.ui td,.ui th{padding:14px 0}.ui .hit td{padding:18px 0 24px}</style>
      <h1 class="abs" data-copy style="left:46px;top:46px;font-size:92px;color:#fff;white-space:nowrap">It asks<br>before<br>it pays.</h1>
      <p class="abs" data-copy style="left:50px;top:326px;width:340px;font-size:27px;line-height:1.2;font-weight:600;color:#fff">You make the call. Redtip makes sure there is one.</p>
      <div class="abs" data-copy style="left:50px;top:426px;font-size:27px"><span class="btn" style="background:#14202B">Book a demo</span></div>
      <div class="abs" data-copy style="left:50px;bottom:42px;--dot:#14202B">${logo('#fff', 50)}</div>
      <div class="ui" style="left:440px;top:56px;width:1016px;height:688px;padding:36px 130px 0 48px;transform:scale(.75);transform-origin:0 0">
        <div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:42px;letter-spacing:-.02em">Invoice 20417</b><span style="font-size:32px;color:#536675">against order 8816</span></div>
        <table style="margin-top:20px"><tr><th>Line</th><th>Ordered</th><th>Invoiced</th></tr><tr><td>Hex bolts M8, box</td><td>40</td><td>40</td></tr><tr class="hit"><td>Desk lamps, black</td><td>12</td><td>120</td></tr></table>
        <p style="margin-top:24px;font-size:37px;line-height:1.25;font-weight:600">That is 10 times what you ordered. Hold it and ask the supplier?</p>
        <div style="margin-top:26px;font-size:34px"><span class="btn">Hold and ask</span><span class="btn" style="background:none;color:#14202B;box-shadow:inset 0 0 0 3px #14202B;margin-left:18px">Pay anyway</span></div>
      </div>`,
    html: f => `<style>body{background:#E0261B}${f === '9x16' ? '.f9x16 .ad{top:290px!important;transform:scale(.82);transform-origin:0 0}.f9x16 .ui{width:1200px!important;height:640px!important;padding-right:101px!important}.f9x16 .ui{padding-top:30px!important}.f9x16 .hit td{padding:14px 0 20px}.f9x16 .ui p{margin-top:16px!important}.f9x16 .ui p+div{margin-top:20px!important}.f9x16 .lg{top:254px!important;left:56px;right:auto!important}.f9x16 .end{top:1170px;bottom:auto!important;width:560px!important;font-size:33px!important}.f9x16 .cta{top:1170px;bottom:auto!important}' : ''}</style><div class="ad abs" style="left:0;top:0;width:1080px">
      <h1 class="abs" data-copy style="left:50px;top:56px;font-size:158px;color:#fff;white-space:nowrap">It asks before<br>it pays.</h1>
      <div class="ui" style="left:150px;top:416px;width:1010px;height:744px;padding:44px 130px 0 48px">
        <div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:40px;letter-spacing:-.02em">Invoice 20417</b><span style="font-size:28px;color:#536675">against order 8816</span></div>
        <table style="margin-top:26px"><tr><th>Line</th><th>Ordered</th><th>Invoiced</th></tr><tr><td>Hex bolts M8, box</td><td>40</td><td>40</td></tr><tr class="hit"><td>Desk lamps, black</td><td>12</td><td>120</td></tr></table>
        <p style="margin-top:30px;font-size:35px;line-height:1.3;font-weight:600">That is 10 times what you ordered. Hold it and ask the supplier?</p>
        <div style="margin-top:30px;font-size:31px"><span class="btn">Hold and ask</span><span class="btn" style="background:none;color:#14202B;box-shadow:inset 0 0 0 3px #14202B;margin-left:18px">Pay anyway</span></div>
      </div>
      </div><p class="abs end" data-copy style="left:56px;bottom:44px;width:420px;font-size:35px;line-height:1.2;font-weight:600;color:#fff">${f === '9x16' ? 'You make the call.<br>Redtip makes sure there is one.' : 'You make the call.<br>Redtip makes sure<br>there is one.'}</p><div class="abs cta" data-copy style="right:56px;bottom:62px;font-size:35px"><span class="btn" style="background:#14202B">Book a demo</span></div>
      <div class="abs lg" data-copy style="right:56px;top:268px;--dot:#14202B">${logo('#fff', 76)}</div>`,
  },
  'redtip-4': {
    formats: ['4x5', '1x1'],
    html: (f, img) => f === '1x1' ? `<img class="bg" src="${img('redtip-4')}" style="height:1350px;top:-190px;left:-140px">
      <img class="bg" src="${img('redtip-4')}" style="height:1350px;top:-190px;left:939px;transform:scaleX(-1)">
      <h1 class="abs" data-copy style="left:112px;top:92px;font-size:102px;color:#F3E6D6;width:600px;filter:blur(.4px);opacity:.96"><span style="font-size:250px;line-height:.8;display:block;margin-bottom:22px;letter-spacing:-.06em">14</span>ways an invoice goes wrong</h1>
      <div class="abs" data-copy style="right:52px;top:56px">${logo('#14202B', 70)}</div>
      <p class="abs" data-copy style="left:766px;top:560px;width:290px;font-size:42px;line-height:1.15;font-weight:700;letter-spacing:-.02em">Free checklist for finance teams</p>
      <div class="abs" data-copy style="left:766px;top:736px;font-size:36px"><span class="btn" style="background:#14202B">Get the PDF</span></div>` : `<img class="bg" src="${img('redtip-4')}">
      <p class="abs" data-copy style="right:56px;top:50px;text-align:right;font-size:36px;line-height:1.15;font-weight:700;letter-spacing:-.02em">Free checklist<br>for finance teams</p>
      <div class="abs" data-copy style="right:56px;bottom:56px;font-size:36px"><span class="btn" style="background:#14202B">Get the PDF</span></div>
      <h1 class="abs" data-copy style="left:252px;top:282px;font-size:102px;color:#F3E6D6;width:600px;filter:blur(.4px);opacity:.96"><span style="font-size:250px;line-height:.8;display:block;margin-bottom:22px;letter-spacing:-.06em">14</span>ways an invoice goes wrong</h1>
      <div class="abs" data-copy style="left:56px;top:50px">${logo('#14202B', 72)}</div>`,
  },
};
