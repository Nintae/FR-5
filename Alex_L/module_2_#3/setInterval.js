countdown(10);

function countdown(a) {
  let intervalId = setInterval(function count() {
    a--;
    console.log("// осталось секунд: " + a);
    if (a === 1) {
      console.log("// время вышло");
      clearInterval(intervalId);
    }
    return;
  }, 1000);
}
