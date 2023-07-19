const countdown = (seconds) => {
    let count = seconds;
    const timer = setInterval(() => {
      count--;
      console.log('Осталось секунд:', count);
      if (count === 0) {
        clearInterval(timer);
        console.log("Время вышло");
      }
    }, 1000);
  }


  const countdownTime = (seconds) => {
    setTimeout(function tick() {
      console.log("Осталось секунд:", seconds);
      seconds--;
  
      if (seconds >= 0) {
        setTimeout(tick, 1000);
      } else {
        console.log("Время вышло");
      }
    }, 1000);
  }
  
 countdown(10);
 countdownTime(15);
  