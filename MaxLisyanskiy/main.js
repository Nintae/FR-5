document.addEventListener("DOMContentLoaded", () => {
  const btnTimer = document.getElementById("btnTimer");

  let time = 0;
  let isLaunched = false;
  let interval = null;

  btnTimer.onclick = () => {
    if (!isLaunched) {
      isLaunched = true;
      interval = setInterval(() => {
        time++;
        console.log("Прошло секунд:", time);
      }, 1000);
    } else {
      isLaunched = false;
      clearInterval(interval);
    }
  };
});
