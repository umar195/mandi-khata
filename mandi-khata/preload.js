const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('rajaDB', {
  load: () => ipcRenderer.invoke('db:load'),
  save: state => ipcRenderer.invoke('db:save', state),
  backup: () => ipcRenderer.invoke('db:backup'),
  info: () => ipcRenderer.invoke('db:info')
});
