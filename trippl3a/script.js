const runButton = document.querySelector('#run')
const stopButton = document.querySelector('#stop')
const resetButton = document.querySelector('#reset')
const secondsScreen = document.querySelector('#seconds')
let milliseconds = 0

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

function resetStopwatch(interval) {
    stopStopwatch(interval)
    milliseconds = 0
    secondsScreen.textContent = '00.00'
    resetButton.disabled = true
}

function runStopwatch() {
    const stopwatchInterval = setInterval(setMilliseconds, 10)
    runButton.disabled = true
    stopButton.disabled = false
    resetButton.disabled = false
    stopButton.addEventListener('click', () => stopStopwatch(stopwatchInterval))
    resetButton.addEventListener('click', () => resetStopwatch(stopwatchInterval))
}

function stopStopwatch(interval) {
    clearInterval(interval)
    runButton.disabled = false
    stopButton.disabled = true
}

runButton.addEventListener('click', runStopwatch)