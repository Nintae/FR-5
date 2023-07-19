function countdown(sec) {
    console.log(`Запуск таймера на ${sec} секунд`)
    function subtraction() {
        switch (sec) {
            case 0:
                clearInterval(startTimer);
                console.log('Время вышло!');
                break
            case 1:
                console.log(`Осталась ${sec} секунда`);
                sec--;
                break
            case 2:
            case 3:
            case 4:
                console.log(`Осталось ${sec} секунды`);
                sec--;
                break
            default:
                console.log(`Осталось ${sec} секунд`);
                sec--;
                break
        }
    }
    let startTimer = setInterval(subtraction, 1000)
}

countdown(10);