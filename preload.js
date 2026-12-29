const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('gojoAPI', {
  isElectron: true,
  minimize: () => ipcRenderer.send('win:minimize'),
  maximize: () => ipcRenderer.send('win:maximize'),
  close: () => ipcRenderer.send('win:close'),
  openExternal: (url) => ipcRenderer.invoke('app:openExternal', url),
  getSystemInfo: () => ipcRenderer.invoke('sys:info'),
  runTweak: (payload) => ipcRenderer.invoke('tweak:run', payload),
  ramClean: () => ipcRenderer.invoke('quick:ramClean')
});
