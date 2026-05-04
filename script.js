let letter = document.querySelector(".letter");
let history = document.querySelector(".history");
let wpmDisplay = document.querySelector("#wpm");
let countDisplay = document.querySelector("#count");

let keyCount = 0;
let startTime = Date.now();

function playSound() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.value = 600;
  gain.gain.value = 0.05;

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.05);
}

function formatKey(key) {
  if (key === " ") return "SPACE";
  if (key === "Enter") return "ENTER";
  if (key === "Backspace") return "DEL";
  if (key === "ArrowUp") return "⬆";
  if (key === "ArrowDown") return "⬇";
  if (key === "ArrowLeft") return "⬅";
  if (key === "ArrowRight") return "➡";
  return key.toUpperCase();
}

function updateWPM() {
  let minutes = (Date.now() - startTime) / 60000;
  let wpm = Math.round((keyCount / 5) / minutes);
  wpmDisplay.textContent = isFinite(wpm) ? wpm : 0;
}

function animate() {
  letter.style.transform = "scale(1.2)";
  setTimeout(() => {
    letter.style.transform = "scale(1)";
  }, 120);
}

function handleKey(key) {
  let formatted = formatKey(key);

  letter.textContent = formatted;
  animate();

  let item = document.createElement("div");
  item.className = "key";
  item.textContent = formatted;
  history.prepend(item);

  if (history.children.length > 25) {
    history.removeChild(history.lastChild);
  }

  keyCount++;
  countDisplay.textContent = keyCount;
  updateWPM();

  playSound();
}
window.addEventListener("keydown", (e) => {
  handleKey(e.key);
});

window.addEventListener("click", () => {
  handleKey("Tap");
});
