const btn = document.getElementById("btn");

let stopwatchHour = 0;
let stopwatchMins = 0;
let stopwatchSec = 0;

let timer = null;
let isToggle = false;

function startStopwatch() {
  timer = setInterval(() => {
    stopwatchSec++;

    if (stopwatchSec < 10) {
      console.log(`${stopwatchHour}:` + `${stopwatchMins}:` + stopwatchSec);
    } else {
      console.log(
        `${stopwatchHour}:` + `${stopwatchMins}:` + "" + stopwatchSec
      );
    }
    if (stopwatchSec === 59) {
      stopwatchMins++;
      stopwatchSec = 0;
    }
    if (stopwatchMins === 59) {
      stopwatchHour++;
      stopwatchMins = 0;
    }
  }, 1000);
}

function stopStopwatch() {
  clearInterval(timer);
}

btn.addEventListener("click", () => {
  isToggle = !isToggle;

  isToggle ? startStopwatch() : stopStopwatch();
});
