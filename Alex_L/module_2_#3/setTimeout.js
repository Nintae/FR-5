function countdown(a) {
  a--;
  setTimeout(function () {
    console.log("// осталось секунд: " + a);

    if (a === 1) {
      console.log("// время вышло");
    }
  }, 1000);

  if (a > 1) {
    setTimeout(countdown, 1000, a);
  }
}

countdown(10);
