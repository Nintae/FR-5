// Вариант функции с использованием setTimeout

// function countdownTimeout(seconds) {
// 	for (let i = seconds, j = 0; i > 0; i--) {
// 		setTimeout( () => console.log(`Осталось секунд: ${i}`), 1000 * j++);
// 	}

// 	setTimeout( () => console.log('Время вышло'), seconds * 1000)
// }

// countdownTimeout(10)



// Вариант функции с использованием setInterval

function countdownInterval(seconds) {
	for (let i = seconds, j = 0; i > 0; i--) {
		setTimeout( () => console.log(`Осталось секунд: ${i}`), 1000 * j++);
	}

	let intervalId = setInterval(() => console.log('Время вышло'), seconds * 1000); // запускаем интервал
	setTimeout( () => clearInterval(intervalId), seconds * 1001); // отменяем интервал
}

countdownInterval(10)
