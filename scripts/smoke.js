// Test: node_modules/.bin/electron scripts/smoke.js — runs the app in a temp profile, sells through the till, checks files on disk.
const { app, BrowserWindow } = require('electron');
const path = require('path'), fs = require('fs'), os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'shop-smoke-'));
app.setPath('userData', tmp);
require('../main.js');
const w = ms => new Promise(r => setTimeout(r, ms));
app.whenReady().then(async () => {
  await w(2500);
  const win = BrowserWindow.getAllWindows()[0];
  win.webContents.setBackgroundThrottling(false); win.show();
  win.webContents.on('console-message', e => { if (!/Autofocus/.test(e.message)) console.log('CONSOLE', e.message); });
  const step = async (label, code) => { const r = await win.webContents.executeJavaScript(`(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];${code}})()`); console.log('STEP', label, JSON.stringify(r)); await w(500); return r; };
  const bill = `return {lines:$$('#lines .ln').map(x=>x.innerText.replace(/\\s+/g,' ').trim()),total:$('#t-rev').textContent,profit:$('#t-pf').textContent,editor:!$('#editor').hidden,active:$('#lines .ln.on')?.dataset.i,field:$('#editor .on')?.className}`;
  try {
    await step('starter', `$('[data-go="starter"]').click();return 'ok'`); await w(1500);
    await step('tabs', `return $$('.stabs [data-st]').map(b=>b.innerText.trim()+':'+b.getAttribute('aria-selected'))`);
    await step('tap item', `const t=$$('#s-tiles .tile');t[0].click();return t.length+' tiles'`);
    await step('after tap', bill);
    await step('type 200', `['2','0','0'].forEach(k=>$('#editor [data-k="'+k+'"]').click());return 'ok'`);
    await step('bill', bill);
    await step('tap same again', `$$('#s-tiles .tile')[0].click();return $('#s-tiles .tile .inb')?.textContent`);
    await step('bill x2', bill);
    await step('minus one', `$('#editor [data-q="-1"]').click();return 'ok'`);
    await step('bill x1', bill);
    await step('bulk + typing', `$('#editor [data-m="bulk"]').click();return $('#editor [data-m="bulk"]').getAttribute('aria-pressed')`);
    await step('second item, no price', `$$('#s-tiles .tile')[1].click();return 'ok'`);
    await step('done too early', `$('#doneSale').click();return {toast:$('#toast')?.innerText,...(${'(()=>{' + bill.replace('return ', 'return ') + '})()'})}`);
    await step('remove line 2', `$('#lines [data-rm="1"]').click();return $$('#lines .ln').length`);
    await step('done', `$('#doneSale').click();return 'ok'`); await w(400);
    await step('bill panel', `return {title:$('#pn-t').textContent,profit:$('.okbox b')?.textContent,dir:document.dir,urduFont:document.fonts.check('16px "Noto Nastaliq Urdu"')}`);
    await step('close', `$('#pn-x').click();return 'ok'`);
    await step('list tab', `$('.stabs [data-st="list"]').click();return 'ok'`);
    await step('list', `return {badge:$('#st-n').textContent,days:$$('#regList .dayh').map(d=>d.innerText.replace(/\\s+/g,' ')),rows:$$('#regList .bl').length,kpis:$$('#regList .kpi b').map(b=>b.textContent)}`);
    await step('ranges', `const o={};['today','yday','tw','lw','tm','lm','l3','ty','ly'].forEach(r=>o[r]=rangeOf(r).join('..'));return o`);
    await step('last week', `$('#regList [data-r="lw"]').click();return 'ok'`);
    await step('lw', `return {rows:$$('#regList .bl').length,empty:!!$('#regList .emptyl')}`);
    await step('pick dates', `$('#regList [data-r="custom"]').click();return 'ok'`);
    await step('date boxes', `return $$('#regList .dpick input[type=date]').length+' date boxes'`);
    await step('open bill from list', `$('#regList [data-r="today"]').click();return 'ok'`);
    await step('click bill', `$('#regList .bl').click();return $('#pn-t').textContent`);
    await step('close2', `$('#pn-x').click();return 'ok'`);
    await step('profit add sale', `location.hash='profit';return 'ok'`); await w(500);
    await step('press add sale', `$('#v-profit [data-go="addSale"]').click();return 'ok'`); await w(500);
    await step('back on till', `return {hash:location.hash,tab:$('.stabs [aria-selected=true]')?.dataset.st,newVisible:!$('#regNew').hidden}`);
    await step('keyboard', `$$('#s-tiles .tile')[2].click();return 'ok'`);
    await step('type 4 5 on keyboard', `['4','5'].forEach(k=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})));return 'ok'`);
    await step('after typing 45', bill);
    if (process.env.SHOTS) { fs.writeFileSync(process.env.SHOTS + '/till.png', (await win.webContents.capturePage()).toPNG());
      await step('to list', `$('.stabs [data-st="list"]').click();return 'ok'`); fs.writeFileSync(process.env.SHOTS + '/list.png', (await win.webContents.capturePage()).toPNG()); }
    const d = p => JSON.parse(fs.readFileSync(path.join(tmp, 'data', p + '.json'), 'utf8'));
    const s = d('sales')[0];
    console.log('FILES products', d('products').length, 'sales', d('sales').length, 'items', JSON.stringify(s.items.map(i => [i.name, i.qty, i.price, i.mode])), 'total', s.total, 'profit', s.profit, 'stock of sold item', d('products').find(p => p.id === s.items[0].pid).stock);
  } catch (e) { console.log('SMOKE FAIL', e.message); }
  app.exit(0);
});
