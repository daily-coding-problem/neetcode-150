// The Daily Coding Problem banner layout. node kit.js writes ../banner.png and ../banner.gif.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { execFileSync } = require('child_process');
const puppeteer = require('puppeteer-core');
const config = require('./neetcode-150.js');

const W = 1600;
const H = 800;
const out = path.join(__dirname, 'out');

const css = `
@font-face{font-family:Geist;src:url(assets/GeistVF.woff);font-weight:100 900}
@font-face{font-family:GM;src:url(assets/GeistMono-Variable.woff2);font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
body{width:${W}px;height:${H}px;background:#F7F5FF;color:#211B42;font-family:Geist;overflow:hidden;position:relative;-webkit-font-smoothing:antialiased}
.edge{position:absolute;left:0;top:0;bottom:0;width:16px;background:#5145DD}
.box{position:absolute;inset:0;border:2px solid #DDD7F4;border-left:0}
.left{position:absolute;left:56px;top:48px;width:392px;bottom:48px}
.org{display:flex;align-items:center;gap:14px;font-size:22px;font-weight:500;color:#615A7E}
.org img{width:44px;height:44px;display:block}
.name{font-weight:600;letter-spacing:-.02em;line-height:1.08;margin-top:22px}
.sub{font-size:26px;line-height:1.25;color:#615A7E;margin-top:12px;text-wrap:balance}
.rule{height:2px;background:#DDD7F4;margin:22px 0 18px}
.item{height:62px;display:flex;align-items:center;font-size:31px;font-weight:500;color:#615A7E;padding-left:20px;border-radius:12px;margin-left:-4px}
.item.on{background:#5145DD;color:#fff;font-weight:600}
.win{position:absolute;left:484px;top:40px;width:1076px;height:644px;border-radius:16px;overflow:hidden;border:2px solid #DDD7F4;background:#fff}
.bar{height:60px;display:flex;align-items:center;padding:0 28px;font:500 23px GM;border-bottom:2px solid #DDD7F4;white-space:pre}
.bar b{color:#5145DD;font-weight:600}.bar .r{margin-left:auto;color:#615A7E}
.body{position:absolute;left:0;right:0;top:60px;bottom:0;overflow:hidden}
.mono{padding:22px 24px;font:400 21.8px/35px GM;white-space:pre-wrap;overflow-wrap:anywhere}
.k{color:#5145DD}.s,.n{color:#A8471C}
.fade{position:absolute;left:0;right:0;bottom:0;height:70px;background:linear-gradient(#ffffff00,#fff)}
.cap{position:absolute;left:484px;width:1076px;top:706px;text-align:center;font-size:31px;font-weight:500;letter-spacing:-.005em}
`;

// shown is the fraction of the code already on screen, for the moving banner.
const html = (c, i, shown) => {
  const lines = c.items[i].code.split('\n');
  const code = lines.slice(0, Math.ceil(lines.length * shown)).join('\n');
  const menu = c.items.map((x, j) => `<div class="item${j === i ? ' on' : ''}">${x.label.replace('&', '&amp;')}</div>`).join('');
  return `<!doctype html><meta charset=utf8><base href="${pathToFileURL(__dirname).href}/"><style>${css}</style>
<div class="box"></div><div class="edge"></div>
<div class="left"><div class="org"><img src="assets/avatar.png">Daily Coding Problem</div><div class="name" style="font-size:${c.size}px">${c.name}</div><div class="sub">${c.sub}</div><div class="rule"></div>${menu}</div>
<div class="win"><div class="bar">${c.items[i].bar}</div><div class="body"><div class="mono">${code}</div></div></div>
<div class="cap">${c.items[i].caption}</div>`;
};

(async () => {
  if (!process.env.CHROME) throw new Error('Set CHROME to a Chrome or chrome-headless-shell program; see README.md');
  const c = config();
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out);
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME,
    args: ['--hide-scrollbars', '--allow-file-access-from-files'],
    headless: 'shell',
  });
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H });

  const shot = async (i, shown, file) => {
    const source = path.join(out, 'page.html');
    fs.writeFileSync(source, html(c, i, shown));
    await page.goto(pathToFileURL(source).href, { waitUntil: 'load' });
    const faults = await page.evaluate(async () => {
      await document.fonts.ready;
      const found = [];
      // A long solution runs under the fade; one that fits is shown without it.
      const body = document.querySelector('.body');
      if (body.firstElementChild.offsetHeight > body.clientHeight) body.insertAdjacentHTML('beforeend', '<div class="fade"></div>');
      const bottom = document.querySelector('.left').getBoundingClientRect().bottom;
      for (const item of document.querySelectorAll('.item')) {
        if (item.scrollWidth > item.clientWidth || item.getBoundingClientRect().bottom > bottom) found.push(`menu: ${item.textContent}`);
      }
      if (document.querySelector('.cap').scrollHeight > 60) found.push('caption wraps');
      const bar = document.querySelector('.bar');
      if (bar.scrollWidth > bar.clientWidth) found.push('window title overflows');
      return found;
    });
    if (faults.length) throw new Error(`${c.items[i].label}: ${faults.join('; ')}`);
    await page.screenshot({ path: file });
  };

  try {
    await shot(0, 1, path.join(__dirname, '../banner.png'));
    let list = '';
    let last;
    let n = 0;
    for (let i = 0; i < c.items.length; i++) {
      await shot(i, 1, path.join(out, `state-${i}.png`));
      for (const [shown, seconds] of [[0.12, 0.35], [0.4, 0.3], [0.7, 0.3], [1, 2.1]]) {
        last = `frame-${String(n++).padStart(3, '0')}.png`;
        await shot(i, shown, path.join(out, last));
        list += `file '${last}'\nduration ${seconds}\n`;
      }
    }
    // ffmpeg's concat reader ignores the final duration unless the last file is listed again.
    fs.writeFileSync(path.join(out, 'list.txt'), `${list}file '${last}'\n`);
  } finally {
    await browser.close();
  }
  execFileSync(
    'ffmpeg',
    ['-v', 'error', '-y', '-f', 'concat', '-i', 'list.txt', '-vf',
      'fps=10,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
      '-loop', '0', path.join(__dirname, '../banner.gif')],
    { cwd: out, stdio: 'inherit' },
  );
  console.log('wrote brand/banner.png and brand/banner.gif');
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
