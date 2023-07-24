const startButton = document.getElementById("startStopwatch");
const resetButton = document.getElementById("resetStopwatch");
const displayStopwatch = document.getElementById("displayStopwatch");

displayStopwatch.textContent = `00:00:00`;
displayStopwatch.style.fontSize = '26px';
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
	let hour = Math.floor(stopwatchTime / 3600).toString().padStart(2, '0');
	let min = Math.floor((stopwatchTime % 3600) / 60).toString().padStart(2, '0');
	let sec = (stopwatchTime % 60).toString().padStart(2, '0');

	++stopwatchTime;
	displayStopwatch.textContent = `${hour}:${min}:${sec}`;
	console.log(`${hour}:${min}:${sec}`);
}

function resetStopwatch() {
	clearInterval(stopwatchInterval);
	stopwatchTime = 1;
	stopwatchRun = false;
	startButton.textContent = "Секундомер";
	resetButton.style.display = 'none';
	displayStopwatch.textContent = `00:00:00`;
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