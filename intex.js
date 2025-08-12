let randomNumber;
let attempts;
let timeLeft;
let timerInterval;

function initGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    timeLeft = 30;

    document.getElementById('attemptCount').textContent = attempts;
    document.getElementById('msg').textContent = "";
    document.getElementById('msg').classList.remove("show");
    document.getElementById('guessInput').value = "";
    document.getElementById('btn').disabled = false;
    document.getElementById('timer').textContent = timeLeft;

    clearInterval(timerInterval);
    startTimer();

    document.getElementById('guessInput').focus();
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            display(`⏳ Time's up! The number was ${randomNumber}.`, "red");
            document.getElementById('btn').disabled = true;
        }
    }, 1000);
}

function guessing() {
    const input = document.getElementById('guessInput');
    const guess = parseInt(input.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        display("❌ Please enter a number between 1 and 100", "yellow");
        return;
    }

    attempts++;
    document.getElementById('attemptCount').textContent = attempts;

    if (guess === randomNumber) {
        display(`🎉 Correct! The number was ${randomNumber}. You won in ${attempts} attempts!`, "bluelight");
        document.getElementById('btn').disabled = true;
        clearInterval(timerInterval);
        startConfetti(); // 🎆 Confetti blast
    } 
    else if (guess < randomNumber) {
        display("📉 Too low! Try a higher number.", "orange");
    } 
    else {
        display("📈 Too high! Try a lower number.", "orange");
    }

    input.value = "";
    input.focus();
}

function display(message, color) {
    const msg = document.getElementById('msg');
    msg.textContent = message;
    msg.style.color = color;
    msg.classList.add("show");
}

function resetGame() {
    stopConfetti();
    initGame();
}

// 🎆 Confetti Effect
function startConfetti() {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 7,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 7,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}

function stopConfetti() {
    // Placeholder if needed later
}

window.onload = initGame;
