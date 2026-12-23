const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('shopAPI', {
  load: () => ipcRenderer.invoke('load'),
  save: (k, v) => ipcRenderer.invoke('save', k, v),
  saveSync: (k, v) => ipcRenderer.sendSync('saveSync', k, v),
  copy: text => ipcRenderer.invoke('copy', text),
  saveFile: (name, data) => ipcRenderer.invoke('saveFile', name, data),
  openFile: () => ipcRenderer.invoke('openFile'),
  openBackups: () => ipcRenderer.invoke('openBackups'),
  print: html => ipcRenderer.invoke('print', html),
  appVersion: () => ipcRenderer.invoke('appVersion'),
  updateReady: () => ipcRenderer.invoke('updateReady'),
  onUpdateReady: cb => ipcRenderer.on('update-ready', (e, v) => cb(v)),
  installUpdate: () => ipcRenderer.invoke('installUpdate')
});
