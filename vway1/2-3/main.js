function countdown(num) {
    console.log(`осталось секунд: ${num}`);
    let timeoutId = setTimeout(countdown, 1000, --num);

    if (num === 0) {
        clearTimeout(timeoutId)
        console.log("время вышло")
    };
};
 
countdown(10);


function countdown(num) {
    let timeoutId = setInterval(function() {
        console.log(`осталось секунд: ${num}`);
        if (num === 0) {
            clearInterval(timeoutId);
            console.log("время вышло")
        }
        --num;
    }, 1000);
};
 
countdown(10);