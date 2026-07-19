let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCount = 0;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPauseBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsList = document.getElementById("lapsList");

function startPause() {
    if (!isRunning) {
        // Start state
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateTime, 10); // Update every 10ms
        startPauseBtn.textContent = "Pause";
        startPauseBtn.classList.add("running");
        lapBtn.disabled = false;
        isRunning = true;
    } else {
        // Pause state
        clearInterval(timerInterval);
        elapsedTime = Date.now() - startTime;
        startPauseBtn.textContent = "Start";
        startPauseBtn.classList.remove("running");
        lapBtn.disabled = true;
        isRunning = false;
    }
}

function updateTime() {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}

function formatTime(time) {
    let hrs = Math.floor(time / 3600000);
    let mins = Math.floor((time % 3600000) / 60000);
    let secs = Math.floor((time % 60000) / 1000);
    let ms = Math.floor((time % 1000) / 10);

    // Pad digits to ensure 2-character uniformity
    hrs = String(hrs).padStart(2, "0");
    mins = String(mins).padStart(2, "0");
    secs = String(secs).padStart(2, "0");
    ms = String(ms).padStart(2, "0");

    return `${hrs}:${mins}:${secs}.${ms}`;
}

function recordLap() {
    if (isRunning) {
        lapCount++;
        const li = document.createElement("li");
        li.innerHTML = `Lap ${lapCount} <span>${formatTime(elapsedTime)}</span>`;
        lapsList.prepend(li); // Show newest laps at the top
    }
}

function resetStopwatch() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    lapCount = 0;
    
    display.textContent = "00:00:00.00";
    startPauseBtn.textContent = "Start";
    startPauseBtn.classList.remove("running");
    lapBtn.disabled = true;
    lapsList.innerHTML = "";
}