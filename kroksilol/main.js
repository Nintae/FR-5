let timerInterval;
let seconds = 0;
let isRunning = false;

const toggleTimer = () => {
  const button = document.getElementById('timerButton');
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
    button.textContent = 'Продолжить';
    console.log('Пауза');
  } else {
    timerInterval = setInterval(() => {
      seconds++;
      console.log('Прошло секунд: ' + seconds);
    }, 1000);
    isRunning = true;
    button.textContent = 'Пауза || ';
  }
}

const timerBtn = document.getElementById('timerButton');
timerBtn.addEventListener('click', toggleTimer);