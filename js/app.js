let seconds = 0;
let intervalId = null;
let running = false;

function formatTime() {
    const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
}

function render() {
    document.getElementById("timer").textContent = formatTime();
}

document.getElementById("startBtn").addEventListener("click", () => {
    if (running) return;

    running = true;

    setTimeout(() => {
        intervalId = setInterval(() => {
            seconds++;
            render();
        }, 1000);
    }, 1000);
});


document.getElementById("stopBtn").addEventListener("click", () => {
    running = false;
    clearInterval(intervalId);
});


document.getElementById("resetBtn").addEventListener("click", () => {
    running = false;
    clearInterval(intervalId);
    seconds = 0;
    render();
});


function render() {
    const timerEl = document.getElementById("timer");
    timerEl.textContent = formatTime();

    timerEl.classList.remove("pulse");

    setTimeout(() => {
        timerEl.classList.add("pulse");
    }, 10);
}

function render() {
    const timerEl = document.getElementById("timer");
    const bg = document.getElementById("pulse-layer");

    timerEl.textContent = formatTime();

    timerEl.classList.remove("pulse");
    setTimeout(() => {
        timerEl.classList.add("pulse");
    }, 10);

    bg.classList.remove("pulse-bg");
    setTimeout(() => {
        bg.classList.add("pulse-bg");
    }, 10);
}

function render() {
    const timerEl = document.getElementById("timer");
    const rings = document.getElementById("pulse-rings");
    const zoom = document.getElementById("pulse-zoom");

    timerEl.textContent = formatTime();

    timerEl.classList.remove("pulse");
    setTimeout(() => timerEl.classList.add("pulse"), 10);


    const ring = document.createElement("div");
    ring.classList.add("ring");
    rings.appendChild(ring);

    // Удаляем кольца через 1 секунду
    setTimeout(() => ring.remove(), 1000);


    zoom.classList.remove("zoom");
    setTimeout(() => zoom.classList.add("zoom"), 10);
}

