document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const changeBgBtn = document.getElementById("changeBgBtn");
  const changeRandomBgBtn = document.getElementById("changeRandomBgBtn");

  let interval;

  function onClearInterval() {
    clearInterval(interval);
    interval = null;
  }

  changeBgBtn.addEventListener("click", () => {
    onClearInterval();

    const color = changeBgBtn.getAttribute("data-color");
    if (color) body.style.backgroundColor = color;

    console.log(getComputedStyle(body).backgroundColor);
  });

  changeRandomBgBtn.addEventListener("click", () => {
    const colors = ["green", "pink", "yellow", "blue", "chocolate"];

    if (!interval) {
      interval = setInterval(() => {
        body.style.backgroundColor =
          colors[Math.floor(Math.random() * colors.length)];
      }, 2000);
    } else {
      onClearInterval();
    }
  });
});
