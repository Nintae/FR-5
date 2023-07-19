function intervalOut(num) {
  let intervalId = setInterval(function () {
    console.log(`Осталось секунд ${num--}`);
    if (num < 0) {
      console.log("Время вышло");
      clearInterval(intervalId);
    }
  }, 1000);
}

function timeOut(num) {
  console.log(`Осталось секунд ${num--}`);
  let timerId = setTimeout(timeOut, 1000, num);
  if (num < 0) {
    console.log("Время вышло");
    clearTimeout(timerId);
  }
}
