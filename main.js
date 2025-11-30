const path = require("path");
const { app, BrowserWindow, ipcMain } = require("electron");
const { exiftool } = require("exiftool-vendored");
let mainWindow;

app.whenReady().then(() => {
  mainWindow = createWindow(800, 800, "./main.html");
});

ipcMain.on("img:upload", async (event, payload) => {
  console.log(payload);
  const tags = await exiftool.read(payload);

  // console.log(tags);
  mainWindow.webContents.send("tags:investigated", tags);
});

function createWindow(width, height, file) {
  const wndw = new BrowserWindow({
    width: width,
    height: height,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js")
    }
  });
  wndw.webContents.openDevTools();
  wndw.loadFile(file);
  return wndw;
}
