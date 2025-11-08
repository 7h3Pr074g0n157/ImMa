const { contextBridge, webUtils, ipcRenderer } = require("electron");

const ctx = {
  getFilePath: (file) => {
    return webUtils.getPathForFile(file);
  },
  sendToMain: (data) => {
    ipcRenderer.send("img:upload", data);
  }
};

contextBridge.exposeInMainWorld("ctx", ctx);

// export default ctx;
