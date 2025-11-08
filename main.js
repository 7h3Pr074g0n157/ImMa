const path = require("path");
const { app, BrowserWindow, ipcMain } = require("electron");
const { exiftool } = require("exiftool-vendored");

app.on("ready", () => {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js")
    }
  });

  mainWindow.webContents.openDevTools();
  mainWindow.loadFile("./main.html");
});

ipcMain.on("img:upload", async (event, payload) => {
  console.log(payload);
  const img = payload;
  const tags = await exiftool.read(img);
  console.log(tags);
  for (const tag in tags) {
    console.log(tag + ": " + tags[tag]);
  }
  // fs.readFile(payload.filePath, "utf-8", (err, data) => {
  //   console.log(data);
  // });
});
