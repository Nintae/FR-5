// __________________TASK WITH TIMEOUT__________________

function timeIsOver() {
    console.log(`время вышло`);
}

function countdown_timeout(sec) {
    for (let i = sec, ii = 1; i > 0; i--, ii++) {
        setTimeout(sayT = () => {
            console.log(`осталось секунд: ${ii}`);
        }, i * 1000);
    }
    setTimeout(timeIsOver, (sec + 1) * 1000);
}

countdown_timeout(5);


// __________________TASK WITH INTERVAL__________________

// function timeIsOver() {
//     console.log(`время вышло`);
// }

// let counter;

// function countdown_interval(sec) {
//     counter = sec;
//     message = () => {
//         if (counter == 1) {
//             clearInterval(intervalId);
//         }
//         console.log(`осталось ${counter} секунд`);
//         counter--;
//     }
//     intervalId = setInterval(message, 1000);

//     setTimeout(timeIsOver, (sec + 1) * 1000);
// }

// countdown_interval(5);