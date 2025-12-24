const quotes = [
  "Practice makes a man perfect.",
  "Typing fast requires focus and consistency.",
  "Web development is a powerful skill.",
  "Success comes from daily practice.",
  "Learn, build, and improve every day."
];

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");

let time = 60;
let timer;
let currentQuote = "";

startBtn.addEventListener("click", startTest);

function startTest() {
  time = 60;
  inputEl.value = "";
  inputEl.disabled = false;
  inputEl.focus();
  timeEl.textContent = time;
  wpmEl.textContent = 0;
  accuracyEl.textContent = 0;

  currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.textContent = currentQuote;

  clearInterval(timer);
  timer = setInterval(updateTime, 1000);
}

function updateTime() {
  time--;
  timeEl.textContent = time;

  if (time === 0) {
    clearInterval(timer);
    finishTest();
  }
}

function finishTest() {
  inputEl.disabled = true;

  const wordsTyped = inputEl.value.trim().split(" ").length;
  const wpm = Math.round((wordsTyped / 60) * 60);
  wpmEl.textContent = wpm;

  let correct = 0;
  for (let i = 0; i < inputEl.value.length; i++) {
    if (inputEl.value[i] === currentQuote[i]) {
      correct++;
    }
  }

  const accuracy = Math.round((correct / currentQuote.length) * 100);
  accuracyEl.textContent = accuracy;
}
