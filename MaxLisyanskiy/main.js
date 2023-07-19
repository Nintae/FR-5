function sayMyName(name = "Max") {
  console.log(`My name is ${name}`);
}

setTimeout(sayMyName, 5000);
setTimeout(sayMyName);
setTimeout(() => sayMyName("Dima"), 0);
sayMyName("Oleg");

/****** ******/
function countdown(sec) {
  let time = sec;

  const interval = setInterval(() => {
    if (time > 1) {
      --time;
      console.log("осталось секунд:", time);
    } else {
      clearInterval(interval);
      console.log("время вышло");
    }
  }, 1000);
}
countdown(10);

/****** ******/
function countdownWithTimeout(sec) {
  let time = sec;

  setTimeout(function timeout() {
    --time;
    console.log("осталось секунд:", time);

    if (time > 1) {
      setTimeout(timeout, 1000);
    } else {
      console.log("время вышло");
    }
  }, 1000);
}
countdownWithTimeout(10);
