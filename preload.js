const { contextBridge, webUtils, ipcRenderer } = require("electron");

const ctx = {
  getFilePath: (file) => {
    return webUtils.getPathForFile(file);
  },
  sendToMain: (data) => {
    ipcRenderer.send("img:upload", data);
  },
  msgFromMain: (ev) => {
    return new Promise((resolved) => {
      ipcRenderer.on("tags:investigated", (event, data) => {
        resolved(data);
      });
    });
    // console.log("pre", msg);
  }
};

contextBridge.exposeInMainWorld("ctx", ctx);
