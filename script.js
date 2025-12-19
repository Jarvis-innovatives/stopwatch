let hours = 0;
let minutes = 0;
let seconds = 0;
let timer = null;

function updateDisplay() {
    const h = hours < 10 ? "0" + hours : hours;
    const m = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("time").textContent = h + ":" + m;
}

function start() {
    if (timer !== null) return; // prevent multiple intervals

    timer = setInterval(() => {
        seconds++;
        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
        updateDisplay();
    }, 1000); // 1 second interval
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();
    hours = 0;
    minutes = 0;
    seconds = 0;
    updateDisplay();
}

// Optional: attach to buttons automatically if HTML has these IDs
document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("stopBtn").addEventListener("click", stop);
document.getElementById("resetBtn").addEventListener("click", reset);
