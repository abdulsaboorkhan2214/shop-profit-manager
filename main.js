const { app, BrowserWindow, ipcMain, dialog, Menu, shell, clipboard } = require('electron');
const path = require('path');
const fs = require('fs');
const { autoUpdater } = require('electron-updater');

const KINDS = ['products', 'sales', 'cats', 'shop'];
const dataDir = () => path.join(app.getPath('userData'), 'data');
const backupDir = () => path.join(app.getPath('userData'), 'backups');
const fileOf = k => path.join(dataDir(), k + '.json');

function readKind(k) {
  try { return JSON.parse(fs.readFileSync(fileOf(k), 'utf8')); } catch { return null; }
}
function writeKind(k, v) {
  if (!KINDS.includes(k)) throw new Error('bad kind');
  fs.mkdirSync(dataDir(), { recursive: true });
  const f = fileOf(k), tmp = f + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(v));
  fs.renameSync(tmp, f); // atomic replace, so a power cut never leaves half a file
}
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function dailyBackup() {
  try {
    fs.mkdirSync(backupDir(), { recursive: true });
    const f = path.join(backupDir(), `backup-${today()}.json`);
    if (fs.existsSync(f)) return;
    const all = { app: 'shop-profit-manager', v: 3 };
    for (const k of KINDS) all[k] = readKind(k);
    if (!all.products && !all.sales) return;
    fs.writeFileSync(f, JSON.stringify(all));
    const old = fs.readdirSync(backupDir()).filter(n => n.startsWith('backup-')).sort();
    old.slice(0, Math.max(0, old.length - 60)).forEach(n => fs.unlinkSync(path.join(backupDir(), n)));
  } catch (e) { console.error(e); }
}

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1300, height: 840, minWidth: 900, minHeight: 600,
    title: 'Shop Profit Manager', backgroundColor: '#ffffff', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://')) e.preventDefault(); });
}

ipcMain.handle('load', () => { const o = {}; for (const k of KINDS) o[k] = readKind(k); return o; });
ipcMain.handle('save', (e, k, v) => { writeKind(k, v); return true; });
ipcMain.on('saveSync', (e, k, v) => { try { writeKind(k, v); e.returnValue = true; } catch { e.returnValue = false; } });
ipcMain.handle('copy', (e, text) => { clipboard.writeText(String(text)); return true; });
ipcMain.handle('saveFile', async (e, name, data) => {
  const r = await dialog.showSaveDialog(win, { defaultPath: path.join(app.getPath('documents'), path.basename(String(name))) });
  if (r.canceled || !r.filePath) return false;
  fs.writeFileSync(r.filePath, data);
  return true;
});
ipcMain.handle('openFile', async () => {
  const r = await dialog.showOpenDialog(win, { filters: [{ name: 'Backup', extensions: ['json'] }], properties: ['openFile'], defaultPath: backupDir() });
  if (r.canceled || !r.filePaths[0]) return null;
  return fs.readFileSync(r.filePaths[0], 'utf8');
});
ipcMain.handle('openBackups', () => { fs.mkdirSync(backupDir(), { recursive: true }); return shell.openPath(backupDir()); });
ipcMain.handle('print', async (e, html) => {
  const w = new BrowserWindow({ show: false, webPreferences: { javascript: false, sandbox: true } });
  await w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(String(html)));
  return new Promise(res => w.webContents.print({ silent: false, printBackground: true }, ok => { w.close(); res(ok); }));
});

// Updates: when online, quietly download a newer version from GitHub Releases.
// It installs when the user taps "Update now", or by itself the next time the app is closed.
// Offline or any error: ignore and keep working.
let updateReady = false;
function checkUpdates() { autoUpdater.checkForUpdates().catch(() => {}); }
function setupUpdates() {
  if (!app.isPackaged) return;
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('error', e => console.error('update', e && e.message));
  autoUpdater.on('update-downloaded', info => {
    updateReady = true;
    if (win && !win.isDestroyed()) win.webContents.send('update-ready', info && info.version);
  });
  setTimeout(checkUpdates, 15000);
  setInterval(checkUpdates, 4 * 60 * 60 * 1000);
}
ipcMain.handle('appVersion', () => app.getVersion());
ipcMain.handle('updateReady', () => updateReady);
ipcMain.handle('installUpdate', () => { if (updateReady) setImmediate(() => autoUpdater.quitAndInstall(false, true)); return updateReady; });

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => { Menu.setApplicationMenu(null); dailyBackup(); createWindow(); setupUpdates(); });
  app.on('window-all-closed', () => app.quit());
}
