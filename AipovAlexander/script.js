let num = 11;
function time() {
  num--;
  console.log(num);
  if (num <= 1) {
    console.log("Время вышло");
    clearInterval(timer);
  }
}
const timer = setInterval(time, 1000);

function timeOut() {
  num--;
  console.log(num);
  timerId = setTimeout(timeOut, 1000);
  if (num <= 1) {
    console.log("Время вышло");
    clearTimeout(timerId);
  }
}

let timerId = setTimeout(timeOut, 1000);
