const sec = document.getElementById('mySekundomer');
let intervalId;
let currentNumber = 10;

function timer(number) {
    intervalId = setInterval(function() {
        if (number > 1) {
            number--;
            console.log(`Прошло секунд: ${number}`);
            currentNumber = number;
        } else {
            clearInterval(intervalId);
            intervalId = null;
        }
    }, 1000);
}

sec.addEventListener('click', function() {
    if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    } else {
        timer(currentNumber);
    }
});