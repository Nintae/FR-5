/ функция, которая выводит в консоль мое имя /;

function sayMyName() {
  console.log("Yulia");
}

/ функция обратного отсчета /;

setTimeout(sayMyName, 5000);

function countdown(seconds) {
  console.log(`осталось секунд: ${seconds}`);
  function time() {
    seconds--;
    if (seconds == 0) {
      console.log("время вышло");
      return;
    }
    console.log(`осталось секунд: ${seconds}`);
    setTimeout(time, 1000);
  }
  setTimeout(time, 1000);
}

countdown(10);
