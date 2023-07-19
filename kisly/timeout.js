function countdownTimeout(number) {
    const timeout = setTimeout(function counting() {
        if(number > 1){
            number--;
            console.log('секунд осталось: ', number);
            setTimeout(counting, 1000);
        } else {
            console.log('время вышло!');
        }
     }, 1000)
     if(number == 0) {
        clearTimeout(timeout);
     }
}


function countdownInterval(number) {
    const interval = setInterval(function() {
        if(number > 1){
            number--;
            console.log('секунд осталось: ', number);
        } else {
            console.log('время вышло!');
            clearInterval(interval);
        }
     }, 1000)
     if(number == 0) {
        clearInterval(interval);
     }
}

