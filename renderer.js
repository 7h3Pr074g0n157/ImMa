window.addEventListener("DOMContentLoaded", mainRenderer);

function mainRenderer() {
  const input = document.getElementById("input");
  const figure = document.getElementById("figure");
  const tagList = document.getElementById("tagList");

  input.addEventListener("change", inputFieldHandler);
  setDragAndDrop(figure);
}

function dropHandler(event) {
  preventDefaults(event);
  const file = event.dataTransfer.files[0];
  const path = window.ctx.getFilePath(file);
  window.ctx.sendToMain(path);
  buildImage(path);
  window.ctx.msgFromMain("dropHandler");
}

function inputFieldHandler(event) {
  preventDefaults(event);
  const file = event.target.files[0];
  const path = window.ctx.getFilePath(file);

  window.ctx.sendToMain(path);
  buildImage(path);
  const data = window.ctx.msgFromMain("inputFieldHandler");
  console.log("rend", data);
}

function buildImage(src) {
  if (figure.children[0]) figure.children[0].remove();
  const img = document.createElement("img");
  img.src = src;
  figure.appendChild(img);
}

function setDragAndDrop() {
  figure.addEventListener("dragover", preventDefaults);
  figure.addEventListener("dragenter", preventDefaults);
  figure.addEventListener("dragleave", preventDefaults);
  figure.addEventListener("drop", dropHandler);
}

function preventDefaults(event) {
  event.preventDefault();
  event.stopPropagation();
}

// function creatTagEntries(key, value) {
//   const li = document.createElement("li");
//   li.classList = "tag";
//   li.textContent = key + ": " + value;
//   return li;
// }
