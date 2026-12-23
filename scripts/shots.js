// Screenshots of every screen: node_modules/.bin/electron scripts/shots.js <outdir> [lang]
const { app, BrowserWindow } = require('electron');
const path = require('path'), fs = require('fs'), os = require('os');
const args = process.argv.filter(a => !a.startsWith('-') && !/electron|shots\.js$/i.test(a)); const out = args.find(a => a.startsWith('/')) || os.tmpdir(), lang = args.includes('en') ? 'en' : 'ur'; console.log('ARGS', JSON.stringify(process.argv.slice(1)), 'lang', lang);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'shop-shots-'));
app.setPath('userData', tmp);
require('../main.js');
const w = ms => new Promise(r => setTimeout(r, ms));
app.whenReady().then(async () => {
  await w(2500);
  const win = BrowserWindow.getAllWindows()[0];
  win.webContents.setBackgroundThrottling(false); win.show();
  win.webContents.on('console-message', e => { if (e.level === 'error' || e.level === 3) console.log('CONSOLE', e.message); });
  const js = c => win.webContents.executeJavaScript(`(()=>{${c}})()`);
  const shot = async n => { await w(700); fs.writeFileSync(path.join(out, n + '.png'), (await win.webContents.capturePage()).toPNG()); console.log('SHOT', n); };
  try {
    await js(`localStorage.setItem('shopmgr.lang','${lang}');location.reload()`); await w(2500);
    await shot('0-empty');
    await js(`document.querySelector('[data-go="seed"]').click()`); await w(1500);
    for (const v of ['sell', 'profit', 'products', 'categories']) { await js(`location.hash='${v}';scrollTo(0,0)`); await shot('1-' + v); }
    await js(`location.hash='sell'`); await w(600);
    await js(`document.querySelector('#s-tiles .tile').click()`); await shot('2-item-panel');
    await js(`document.querySelector('#pn-x').click()`); await w(500);
    await js(`location.hash='products'`); await w(600);
    await js(`document.querySelector('#p-tiles .tile:not(.add)')?.click()`); await shot('3-product-panel');
    await js(`document.querySelector('#pn-x').click()`); await w(500);
    await js(`document.querySelector('[data-go="settings"]').click()`); await shot('4-settings');
    await js(`document.querySelector('#pn-x').click()`); await w(500);
    win.setSize(900, 700); await js(`location.hash='sell';scrollTo(0,0)`); await shot('5-sell-small');
  } catch (e) { console.log('FAIL', e.message); }
  app.exit(0);
});
