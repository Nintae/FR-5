function countdown (seconds) {
    countdownInterval = 1000;
    timeLeft = seconds;

    while (seconds >= 0) {
        setTimeout(function () {
            if (timeLeft === 0) {
                console.log(`Time's up!`);
            }
            else {
                console.log(`Time's left: ${timeLeft--}s`);
            }
        }, countdownInterval);
        seconds--;
        countdownInterval += 1000;
    }
}

countdown(10);
