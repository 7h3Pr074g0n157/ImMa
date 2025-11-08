// import ctx from "./preload";

function mainRenderer() {
  document.getElementById("input").addEventListener("change", (event) => {
    event.preventDefault();
    const file = event.target.files[0];
    const path = window.ctx.getFilePath(file);

    window.ctx.sendToMain(path);
    buildImage(path);
  });
}

function buildImage(src) {
  const img = document.createElement("img");
  img.src = src;

  document.getElementById("figure").appendChild(img);
}

window.addEventListener("DOMContentLoaded", mainRenderer);
