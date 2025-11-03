// const fs = require("fs");
const { app, BrowserWindow, ipcMain } = require("electron");
const { exiftool } = require("exiftool-vendored");

app.on("ready", () => {
  const mainWindow = new BrowserWindow({
    width: 500,
    height: 500,
    webPreferences: { nodeIntegration: true, contextIsolation: false }
  });

  mainWindow.loadFile("./index.html");
});

ipcMain.on("img:upload", async (event, payload) => {
  console.log(payload);
  const img = payload.filePath;
  const tags = await exiftool.read(img);
  console.log(tags)
  for (const tag in tags) {
    console.log(tag + ": " + tags[tag]);
  }
  // fs.readFile(payload.filePath, "utf-8", (err, data) => {
  //   console.log(data);
  // });
});
