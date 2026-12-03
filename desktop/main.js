
'use strict';
const { app, BrowserWindow, Menu, Tray, shell, session } = require('electron');
const path = require('path');
const APP_URL = 'https://simbagram.de2.netrun.io';
const ORIGIN = new URL(APP_URL).origin;
const ICON = path.join(__dirname, 'build', 'icon.png');
let win = null, tray = null, quitting = false;
app.setAppUserModelId('io.simbagram.app');
if (!app.requestSingleInstanceLock()) { app.quit(); }
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });
function createWindow() {
  win = new BrowserWindow({ width: 1200, height: 800, minWidth: 380, minHeight: 520, backgroundColor: '#0e1621', title: 'Simbagram', icon: ICON, autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false } });
  win.loadURL(APP_URL);
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/i.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(ORIGIN) && !url.startsWith('file:')) { e.preventDefault(); if (/^https?:/i.test(url)) shell.openExternal(url); } });
  win.webContents.on('did-fail-load', (e, code, desc, url, isMain) => { if (isMain && code !== -3) win.loadFile(path.join(__dirname, 'offline.html')); });
  win.on('close', e => { if (!quitting) { e.preventDefault(); win.hide(); } });
}
app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => {
    cb(['media', 'notifications', 'clipboard-sanitized-write'].includes(permission) && wc.getURL().startsWith(ORIGIN));
  });
  Menu.setApplicationMenu(null);
  createWindow();
  tray = new Tray(ICON);
  tray.setToolTip('Simbagram');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Открыть Simbagram', click: () => { win.show(); win.focus(); } },
    { label: 'Перезагрузить', click: () => win.loadURL(APP_URL) },
    { type: 'separator' },
    { label: 'Выход', click: () => { quitting = true; app.quit(); } }
  ]));
  tray.on('click', () => { win.isVisible() ? win.focus() : win.show(); });
});
app.on('before-quit', () => { quitting = true; });
app.on('window-all-closed', () => {});
