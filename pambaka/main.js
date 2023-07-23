function countdown (seconds) {
    if (seconds > 0) {
        let timerId = setTimeout(function tick() {
            console.log(`Time's left: ${seconds--}s`);
            timerId = setTimeout(tick, 1000);
            
            if (seconds <= 0) { 
                clearTimeout(timerId);
                let secondsLeft = 1 - (Math.ceil(seconds) - seconds);
                setTimeout(() => console.log(`Time's up!`), secondsLeft * 1000);
            } 
        }, 1000.5);
    }
    else {
        console.log(`Time's up!`)
    }
}

function countdownWithInterval (seconds) {
    if (seconds > 0) {
        let timerId = setInterval(function tick() {
            console.log(`Time's left: ${seconds--}s`);
            if (seconds <= 0) { 
                clearInterval(timerId);
                let secondsLeft = 1 - (Math.ceil(seconds) - seconds);
                setTimeout(() => console.log(`Time's up!`), secondsLeft * 1000);
            } 
        }, 1000);
    }
    else {
        console.log(`Time's up!`)
    }
}

countdown(6);
// countdownWithInterval(5);
