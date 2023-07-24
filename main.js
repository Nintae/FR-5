const startButton = document.getElementById("startStopwatch");
const resetButton = document.getElementById("resetStopwatch");

resetButton.style.display = 'none';

let stopwatchRun = false;
let stopwatchTime = 1;
let stopwatchInterval;

function startStopwatch() {
	resetButton.style.display = 'inline';
	if (stopwatchRun) {
		clearInterval(stopwatchInterval);
		stopwatchRun = false;
		startButton.textContent = "Возобновить";
		console.log('Пауза');
	} else {
		stopwatchInterval = setInterval(runStopwatch, 1000);
		stopwatchRun = true;
		startButton.textContent = "Пауза";
	}
}

function runStopwatch() {
	let inHour = Math.floor(stopwatchTime / 3600).toString().padStart(2, '0');
	let inMin = Math.floor((stopwatchTime % 3600) / 60).toString().padStart(2, '0');
	let inSec = (stopwatchTime % 60).toString().padStart(2, '0');

	++stopwatchTime;
	console.log(`${inHour}:${inMin}:${inSec}`);
}

function resetStopwatch() {
	clearInterval(stopwatchInterval);
	stopwatchTime = 1;
	stopwatchRun = false;
	startButton.textContent = "Секундомер";
	resetButton.style.display = 'none';
	console.clear();
}

startButton.addEventListener("click", function () {
	if (startButton.textContent === "Секундомер") {
		console.log('Старт');
	}
	startStopwatch();
});
resetButton.addEventListener("click", function () {
	console.log('Сброс');
	setTimeout(resetStopwatch, 300);
});