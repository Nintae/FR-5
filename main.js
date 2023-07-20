// добавьте функцию sayMyName с выводом вашего имени в консоль
// отложите ее вызов на 10 секунд с помощью setTimeout
// в том же коде, попробуйте вызвать sayMyName без setTimeout

function sayMyName (name) {
	console.log("Моё имя " + name);
}

setTimeout(sayMyName,10000, "Булат");
sayMyName("Булат");

// Ваша задача:
// Написать функцию обратного отсчета которая принимает кол-во секунд как аргумент и каждую секунду
// выводит сообщение о том сколько еще секунд осталось, а в самом конце сообщает о том, что время вышло.

setTimeout(console.log,0,"Вариант 1 (setTimeout):");
function countdownTimeout (sec) {
	console.log(declensionWords(sec));
	if (sec > 1) {
		setTimeout(countdownTimeout, 1000, --sec);
	} else {
		setTimeout(console.log, 950, "Время вышло");
	}
}

setTimeout(countdownTimeout,0,10);

function countdownInterval(sec) {
	console.log("Вариант 2 (setInterval):")
	const intervalId = setInterval(() => {
		if (sec > 0) {
			console.log(declensionWords(sec--));
		} else {
			console.log("Время вышло");
			clearInterval(intervalId);
		}
	}, 1000);
}

setTimeout(countdownInterval,11000,10);

// склонение слов обратного отсчёта
function declensionWords(sec) {
	let specialCase = sec > 10 && sec < 15 || sec > 110 && sec < 115;
	let ordinaryCase = sec < 5 && sec > 1 || sec % 10 < 5 && sec % 10 > 1;
	let unitCase = sec === 1 || sec % 10 === 1;

	if (specialCase) {
		return `осталось ${sec} секунд`;
	} else if (ordinaryCase) {
		return `осталось ${sec} секунды`;
	} else if (unitCase) {
		return `осталась ${sec} секунда`;
	} else {
		return `осталось ${sec} секунд`;
	}
}