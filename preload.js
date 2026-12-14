const { contextBridge } = require('electron');

// API mínima exposta à interface. Nenhum acesso direto ao Node.js no renderer.
contextBridge.exposeInMainWorld('nexus', {
  appName: 'NexusMC',
  appVersion: '0.1.0'
});
