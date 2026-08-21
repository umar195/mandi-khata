const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require('electron');
const path = require('path');
const db = require('./db');

let win;

async function createWindow() {
  await db.init(app.getPath('userData'));

  win = new BrowserWindow({
    width: 1420,
    height: 900,
    minWidth: 380,
    minHeight: 560,
    backgroundColor: '#F6F4EF',
    title: 'Mandi Khata',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });

  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));

  const menu = Menu.buildFromTemplate([
    {
      label: 'File',
      submenu: [
        { label: 'Backup abhi banayen', click: () => { const f = db.backupNow(); dialog.showMessageBox(win, { message: 'Backup ban gaya:\n' + f }); } },
        { label: 'Data folder kholen', click: () => shell.openPath(app.getPath('userData')) },
        { type: 'separator' },
        { label: 'Print / PDF', accelerator: 'CmdOrCtrl+P', click: () => win.webContents.print({}) },
        { type: 'separator' },
        { role: 'quit', label: 'Band karen' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload', label: 'Reload' },
        { role: 'zoomIn', label: 'Bara karen' },
        { role: 'zoomOut', label: 'Chhota karen' },
        { role: 'resetZoom', label: 'Zoom reset' },
        { role: 'togglefullscreen', label: 'Full screen' },
        { type: 'separator' },
        { role: 'toggleDevTools', label: 'Developer tools' }
      ]
    },
    {
      label: 'Madad',
      submenu: [
        {
          label: 'Mandi Khata ke bare mein',
          click: () => dialog.showMessageBox(win, {
            title: 'Mandi Khata',
            message: 'Mandi Khata — offline khata system\nVersion ' + app.getVersion(),
            detail: 'Database:\n' + db.getPath() + '\n\nBackups:\n' + db.getBackupDir()
          })
        }
      ]
    }
  ]);
  Menu.setApplicationMenu(menu);
}

ipcMain.handle('db:load', () => db.load());
ipcMain.handle('db:save', (_e, state) => db.save(state));
ipcMain.handle('db:backup', () => db.backupNow());
ipcMain.handle('db:info', () => ({ path: db.getPath(), backups: db.getBackupDir() }));

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
