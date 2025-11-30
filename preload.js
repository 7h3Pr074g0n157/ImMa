const { contextBridge, webUtils, ipcRenderer } = require("electron");

const ctx = {
  getFilePath: (file) => {
    return webUtils.getPathForFile(file);
  },
  sendToMain: (data) => {
    ipcRenderer.send("img:upload", data);
  },
  msgFromMain: (ev) => {
    // console.log(ev);
    let msg = {};
    ipcRenderer.on("tags:investigated", (event, data) => {
      msg = {
        ev: ev,
        event: event,
        data: data
      };
      return msg;
    });
    console.log("pre", msg);
    return msg;
  }
};

contextBridge.exposeInMainWorld("ctx", ctx);
