const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(
    path.join(__dirname, 'dist/angular-desktop-app/browser/index.html')
  );
  win.webContents.on('did-fail-load', (e, code, desc, url) => {
  console.error('FAILED LOAD:', url);
});
}



app.whenReady().then(createWindow);
