const stopwatch = document.getElementById('stopwatch');

let seconds = 0;
let isClickStatus = false;
let timerId = null;

function startHandler() {
    if (!isClickStatus) {
        isClickStatus = true;
        timerId = setInterval(() => {
            console.log(`прошло секунд: ${seconds} `);
            seconds++;
        }, 1000);
    } else {
        clearInterval(timerId);
        isClickStatus = false;
    }
};

stopwatch.addEventListener('click', startHandler);
