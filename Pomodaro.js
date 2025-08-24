const WORK_TIME=25;
const SHORT_TIME=5;
const LONG_TIME=15;
document.addEventListener("DOMContentLoaded", function () {
  let timer;
  let timeLeft = WORK_TIME * 60;
  let isRunning = false;
  let mode = "work";
  let cycleCount = 0;

  const timerDisplay = document.querySelector("#timer-display");
  const startBtn = document.getElementById("start");
  const resetBtn = document.getElementById("reset");
  const skipBtn = document.getElementById("skip");
  const workTab = document.getElementById("workTab");
  const shortTab = document.getElementById("shortTab");
  const longTab = document.getElementById("longTab");
  const cycleCounter = document.getElementById("cycle-counter");


  // -------- Timer functions --------
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }

  function updateDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);
  }

  function updateCycleCounter() {
    if (cycleCount === 0) {
      cycleCounter.textContent = "No cycle completed yet.";
    } else {
      cycleCounter.textContent = "";
      for (let i = 0; i < cycleCount; i++) {
        cycleCounter.textContent += "🍅 ";
      }
    }
  }

  function switchMode(newMode) {
    clearInterval(timer);
    isRunning = false;
    startBtn.textContent = "Start";
    mode = newMode;

    if (mode === "work") {
      timeLeft = WORK_TIME * 60;
    } else if (mode === "short") {
      timeLeft = SHORT_TIME * 60;
    } else if (mode === "long") {
      timeLeft = LONG_TIME * 60;
    }
    updateDisplay();
  }

  function startTimer() {
    if (!isRunning) {
      timer = setInterval(countdown, 1000);
      isRunning = true;
      startBtn.textContent = "Pause";
    } else {
      clearInterval(timer);
      isRunning = false;
      startBtn.textContent = "Start";
    }
  }

  function countdown() {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      clearInterval(timer);
      isRunning = false;

      if (mode === "work") {
        cycleCount++;
        updateCycleCounter();
        if (cycleCount % 4 === 0) {
          switchMode("long");
        } else {
          switchMode("short");
        }
      } else {
        switchMode("work");
      }

      if (settings.autoStart) {
        startTimer();
      }
    }
  }

  // -------- Button events --------
  startBtn.addEventListener("click", startTimer);

  resetBtn.addEventListener("click", function () {
    clearInterval(timer);
    isRunning = false;
    startBtn.textContent = "Start";
    switchMode(mode);
  });

  skipBtn.addEventListener("click", function () {
    clearInterval(timer);
    isRunning = false;
    startBtn.textContent = "Start";

    if (mode === "work") {
      cycleCount++;
      updateCycleCounter();
      if (cycleCount % 4 === 0) {
        switchMode("long");
      } else {
        switchMode("short");
      }
    } else {
      switchMode("work");
    }
  });

  // -------- Tab events --------
  workTab.addEventListener("click", () => switchMode("work"));
  shortTab.addEventListener("click", () => switchMode("short"));
  longTab.addEventListener("click", () => switchMode("long"));

  // -------- Keyboard shortcuts --------
  document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
      event.preventDefault();
      startTimer();
    } else if (event.key.toLowerCase() === "r") {
      resetBtn.click();
    } else if (event.key.toLowerCase() === "n") {
      skipBtn.click();
    }
  });

  // -------- Initialize --------
  updateDisplay();
  updateCycleCounter();
});
