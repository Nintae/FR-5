let button = document.getElementById("stopwatch");

let timer = null;
let seconds = 0;

button.addEventListener("click", function () {
  if (timer === null) {
    button.textContent = "Пауза";
    timer = setInterval(function () {
      seconds++;
      console.log(seconds + " секунд");
    }, 1000);
  } else {
    button.textContent = "Секундомер";
    clearInterval(timer);
    timer = null;
  }
});
