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

  // Determine the correct path based on environment
  const indexPath = path.join(__dirname, 'dist/angular-desktop-app/browser/index.html');
  
  win.loadFile(indexPath);
  win.webContents.on('did-fail-load', (e, code, desc, url) => {
    console.error('FAILED LOAD:', url);
    console.error('Attempted to load from:', indexPath);
  });
}



app.whenReady().then(createWindow);
