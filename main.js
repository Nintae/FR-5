const startButton = document.getElementById("startStopwatch");
const resetButton = document.getElementById("resetStopwatch");
const displayStopwatch = document.getElementById("displayStopwatch");
const fixStopwatch = document.getElementById("fixStopwatch");
const fixButton = document.getElementById("fixButton");

displayStopwatch.innerHTML = `00:00:00`;
displayStopwatch.style.fontSize = '30px';
resetButton.style.display = 'none';
fixButton.style.display = 'none';

let stopwatchRun = false;
let stopwatchTime = 1;
let stopwatchInterval;
let stopwatchValues = [];

function startStopwatch() {
	resetButton.style.display = 'inline';
	fixButton.style.display = 'inline';
	if (stopwatchRun) {
		clearInterval(stopwatchInterval);
		stopwatchRun = false;
		startButton.innerHTML = "Возобновить";
		fixButton.style.display = 'none';
		console.log('Пауза');
	} else {
		stopwatchInterval = setInterval(runStopwatch, 1000);
		stopwatchRun = true;
		startButton.innerHTML = "Пауза";
	}
}

function runStopwatch() {
	let hour = Math.floor(stopwatchTime / 3600).toString().padStart(2, '0');
	let min = Math.floor((stopwatchTime % 3600) / 60).toString().padStart(2, '0');
	let sec = (stopwatchTime % 60).toString().padStart(2, '0');

	++stopwatchTime;
	displayStopwatch.innerHTML = `${hour}:${min}:${sec}`;
	console.log(`${hour}:${min}:${sec}`);
}

function resetStopwatch() {
	clearInterval(stopwatchInterval);
	stopwatchTime = 1;
	stopwatchRun = false;
	startButton.innerHTML = "Секундомер";
	resetButton.style.display = 'none';
	fixButton.style.display = 'none';
	displayStopwatch.innerHTML = `00:00:00`;
	stopwatchValues = [];
	fixStopwatch.innerHTML = '';
	console.clear();
}

fixButton.addEventListener("click", function () {
	let stopwatchValue = displayStopwatch.innerHTML;
	stopwatchValues.push(stopwatchValue);
	fixStopwatch.innerHTML = stopwatchValues.join("<br>");
})

startButton.addEventListener("click", function () {
	if (startButton.innerHTML === "Секундомер") {
		console.log('Старт');
	}
	startStopwatch();
});
resetButton.addEventListener("click", function () {
	console.log('Сброс');
	setTimeout(resetStopwatch, 300);
});