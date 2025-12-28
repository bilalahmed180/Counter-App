const infoBtn = document.getElementById("infoBtn");
const settingBtn = document.getElementById("settingBtn");
const themeBtn = document.getElementById("themeBtn");

const bgColor = document.getElementById("bgColor");
let l_btn = document.getElementById("l-btn");
let r_btn = document.getElementById("r-btn");
let reset = document.getElementById("Reset-btn");
let display = document.querySelector(".display")

let num = 0;

function nums() {
  display.textContent = num;
}

l_btn.addEventListener("click", function () {
  num--;
  nums();
})

r_btn.addEventListener("click", function () {
  num++;
  nums();
})

reset.addEventListener("click", function () {
  num = 0;
  nums();
})

function openModal(modal) {
  overlay.style.display = "block";
  modal.style.display = "block";
}

function closeModal() {
  overlay.style.display = "none";
  infoModal.style.display = "none";
  settingModal.style.display = "none";
}


infoBtn.onclick = () => openModal(infoModal);
settingBtn.onclick = () => openModal(settingModal);
themeBtn.onclick = () => document.body.classList.toggle("dark");


overlay.onclick = closeModal;
document.querySelectorAll(".close").forEach(btn =>
  btn.onclick = closeModal
);


bgColor.oninput = () => {
  document.body.style.background = bgColor.value;
};