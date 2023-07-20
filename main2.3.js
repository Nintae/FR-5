function countdown(num) {
    console.log(`До уничтожения планеты Земля осталось: ${num}`);
    let timeoutId = setTimeout(countdown, 1500, --num);

    if (num === 0) {
        clearTimeout(timeoutId)
        console.log("Земля уничтожена!")
    };
};

countdown(10);

function timer() {
	console.log('Mission completed return to base');
}
setTimeout(timer, 16000);