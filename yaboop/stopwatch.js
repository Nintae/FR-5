button = document.getElementById('stopwatchButton')

let timer;
let seconds = 0;

function buttonClickHandler() {
    if (timer) {
        timer = clearInterval(timer)
    }
    else {
        timer = setInterval(() => {
            seconds++;
            console.log(`Прошло секунд: ${seconds}`)
        }, 1000)
    }
}

button.addEventListener('click', buttonClickHandler);