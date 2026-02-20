let timeLeft = 25 * 60; // 25 minutes in seconds
let timerId = null;
let sessions = localStorage.getItem('focusSessions') || 0;

const timerDisplay = document.getElementById('timer');
const sessionDisplay = document.getElementById('session-count');
sessionDisplay.innerText = sessions;

function updateDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    timerDisplay.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (timerId !== null) return;
    
    timerId = setInterval(() => {
        timeLeft--;
        updateDisplay();
        if (timeLeft === 0) {
            clearInterval(timerId);
            timerId = null;
            sessions++;
            localStorage.setItem('focusSessions', sessions);
            sessionDisplay.innerText = sessions;
            alert("Focus session complete! Take a break.");
            resetTimer();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerId);
    timerId = null;
}

function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateDisplay();
}

document.getElementById('start').addEventListener('click', startTimer);
document.getElementById('pause').addEventListener('click', pauseTimer);
document.getElementById('reset').addEventListener('click', resetTimer);