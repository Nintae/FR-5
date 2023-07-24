let secundomerButton = document.querySelector('.secundomer-button');
let stopButton = document.querySelector('.stop');
let pauseButton = document.querySelector('.pause');
let seconds = 0;
let minutes = 0;
let hours = 0;
function timer() {
  seconds++;
  if (seconds === 60) {
    minutes++;
    seconds = 0;
  }
  if (minutes === 60) {
    hours++;
    minutes = 0;
  }
  console.log(
    `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  );
}
secundomerButton.addEventListener('click', () => {
  interval = setInterval(timer, 1000);
});
pauseButton.addEventListener('click', () => {
  clearInterval(interval);
});
stopButton.addEventListener('click', () => {
  clearInterval(interval);
  seconds = 0;
  minutes = 0;
  hours = 0;
});
