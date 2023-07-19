function countdown(number) {

  const timerId = setInterval(function timer() {
    console.log(`Осталось ${number} секунд!`);
    number--
    if (number == 0) {
      console.log('Отсчет завершен.');
      clearInterval(timerId)
    } 
  }, 1000);


}

countdown(125);