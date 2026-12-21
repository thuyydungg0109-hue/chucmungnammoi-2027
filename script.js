const snow = document.querySelector(".snow");
for (let i = 0; i < 75; i++) {
  const flake = document.createElement("span");
  flake.className = "flake";
  flake.textContent = "❄";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = (8 + Math.random() * 13) + "px";
  flake.style.animationDuration = (5 + Math.random() * 9) + "s";
  flake.style.animationDelay = (-Math.random() * 12) + "s";
  snow.appendChild(flake);
}

const message = document.getElementById("message");
document.querySelectorAll(".gift").forEach(gift => {
  gift.addEventListener("click", () => {
    message.textContent = gift.dataset.message;
    gift.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.35) rotate(12deg)" }, { transform: "scale(1)" }],
      { duration: 420 }
    );
  });
});

// Tạo giai điệu Noel đơn giản bằng Web Audio; chỉ phát sau khi người dùng nhấn nút.
let audioContext = null;
let playing = false;
let timer = null;
const musicButton = document.getElementById("musicButton");
const notes = [659, 659, 659, 659, 659, 659, 659, 784, 523, 587, 659];
let noteIndex = 0;

function playNote() {
  if (!audioContext || !playing) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = notes[noteIndex % notes.length];
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.24);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.26);
  noteIndex++;
}
musicButton.addEventListener("click", async () => {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === "suspended") await audioContext.resume();
  playing = !playing;
  if (playing) {
    musicButton.textContent = "♫ Tắt nhạc Noel";
    playNote();
    timer = setInterval(playNote, 330);
  } else {
    clearInterval(timer);
    musicButton.textContent = "♫ Bật nhạc Noel";
  }
});
