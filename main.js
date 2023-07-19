// Ваша задача:
// добавьте функцию sayMyName с выводом вашего имени в консоль
// отложите ее вызов на 5 секунд с помощью setTimeout
// в том же коде, попробуйте вызвать sayMyName  без setTimeout

function sayMyName (name) {
	console.log("Моё имя " + name);
}

setTimeout(sayMyName,5000, "Булат");
sayMyName("Булат");

// Ваша задача:
// Написать функцию обратного отсчета которая принимает кол-во секунд как аргумент и каждую секунду
// выводит сообщение о том сколько еще секунд осталось, а в самом конце сообщает о том, что время вышло.

setTimeout(console.log,6100,"Вариант 1 (setTimeout):");
function countdownTimeout (sec) {
	console.log("осталось секунд: " + sec);
	if (sec > 1) {
		setTimeout(countdownTimeout, 1000, sec - 1);
	} else {
		console.log("Время вышло");
	}
}

setTimeout(countdownTimeout,6150,10);

function countdownInterval(sec) {
	console.log("Вариант 2 (setInterval):")
	const intervalId = setInterval(() => {
		if (sec > 0) {
			console.log("осталось секунд: " + sec);
			sec--;
		} else {
			console.log("Время вышло");
			clearInterval(intervalId);
		}
	}, 1000);
}

setTimeout(countdownInterval,16150,10);