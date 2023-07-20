function sayMyName() {
    myName = 'Alex';
    return console.log(myName);
}

function sayHello() {
    return console.log('Hello,')
}

// setTimeout(sayMyName, 1000);
// sayHello()


// function countDown(seconds) {
//     console.log(`осталось секунд: ${seconds}`);
//     const timeoutId = setTimeout(countDown, 1000, --seconds);
//     if (seconds === 0) {
//         clearTimeout(timeoutId);
//         console.log('время вышло');
//     };
// };


// function countDown(seconds) {
//     let counter = logTimer();
//     const timeoutId = setInterval(() => {
//     console.log(`осталось секунд: ${seconds}`);
//     if (seconds === 0) {
//         clearInterval(timeoutId);
//         console.log("время вышло")
//         }
//     --seconds;
//     }, 1000);
// };


function logTimer(seconds, timeoutId) {
    let time = seconds;
    return function() {
        console.log(`осталось секунд: ${seconds}`);
        if (seconds === 0) {
            clearInterval(timeoutId);
            console.log("время вышло")
            }
        --seconds;
    }
}


function countDown(seconds) {
    let counter = logTimer(seconds);
    const timeoutId = setInterval(counter, 1000);
};

countDown(9);
