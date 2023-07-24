function stopCountdown(intervalId) {
    clearInterval(intervalId)
    console.log('время вышло')
}

function countdownInterval(seconds) {
    const intervalId = setInterval(() => {
        seconds--
        if (seconds === 0) {
            stopCountdown(intervalId)
            return
        }
        console.log(seconds)
    }, 1000)
}

// countdownInterval(10)


function countdownTimeout(seconds) {
    const timeoutId = setTimeout(() => {
        seconds--
        if (seconds !== 0) console.log(seconds)
        countdownTimeout(seconds)
    }, 1000)
    if (seconds === 0) {
        clearTimeout(timeoutId)
        console.log('время вышло')
    }
}

countdownTimeout(10)
