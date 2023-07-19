//Таймаут

function sayMyName(name) {
  console.log("My name is " + name);
}
setTimeout(sayMyName, 5000, "Nataliya");
sayMyName("Nataliya");

//Таймер обратного отсчета
const countdownTimeout = (seconds) => {
  setTimeout(function timer() {
    seconds--;
    if (seconds === 0) {
      console.log("время вышло");
    } else {
      console.log("осталось секунд: " + seconds);
      setTimeout(timer, 1000);
    }
  }, 1000);
};
countdownTimeout(10);

const countdownInterval = (seconds) => {
  const timerId = setInterval(() => {
    if (seconds === 1) {
      console.log("время вышло");
      clearInterval(timerId);
    } else {
      seconds--;
      console.log("осталось секунд: " + seconds);
    }
  }, 1000);
};
countdownInterval(10);
