// Вариант #1 (setInterval):

function countdown(number) {
	const intervalId = setInterval(function () {
		console.log(`осталось секунд: ${number--}`);
		if (0 >= number) {
			clearInterval(intervalId);
			console.log(`Время вышло`);
		}
	}, 1000);
};

countdown(10);

// Вариант #2 (setTimeout):

function countdown(number) {
	console.log(`осталось секунд: ${number--}`);
	const intervalId = setTimeout(countdown, 1000, number);
	if (0 >= number) {
		clearTimeout(intervalId);
		console.log(`Время вышло`);
	}
};

countdown(10);