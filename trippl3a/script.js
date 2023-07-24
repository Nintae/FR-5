const toggleStopwatchButton = document.querySelector('#toggleStopwatch')
const resetButton = document.querySelector('#reset')
const secondsScreen = document.querySelector('#seconds')
let isStopwatchRunning = false
let milliseconds = 0
let stopwatchInterval;

const setMilliseconds = () => {
    milliseconds += 10
    secondsScreen.textContent = `${toSeconds(milliseconds)}:${formatMilliseconds(milliseconds)}`
}

function toSeconds(milliseconds) {
    let seconds = milliseconds / 1000 < 10 ? '0' : ''
    seconds += String(Math.floor(milliseconds / 1000))
    return seconds
}

function formatMilliseconds(milliseconds) {
    const formattedMilliseconds = String(Math.floor((milliseconds % 1000) / 10)) 
    return milliseconds % 1000 < 100 ? '0' + formattedMilliseconds : formattedMilliseconds
}

function resetStopwatch() {
    stopStopwatch()
    milliseconds = 0
    secondsScreen.textContent = '00.00'
    resetButton.disabled = true
    isStopwatchRunning = false
}

function runStopwatch() {
    stopwatchInterval = setInterval(setMilliseconds, 10)
    resetButton.disabled = false
}

function stopStopwatch() {
    clearInterval(stopwatchInterval)
}

toggleStopwatchButton.addEventListener('click', () => {
    isStopwatchRunning ? stopStopwatch() : runStopwatch()
    isStopwatchRunning = !isStopwatchRunning
})

resetButton.addEventListener('click', resetStopwatch)