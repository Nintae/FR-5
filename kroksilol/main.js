const button = document.getElementById('change-bg');
const rndButton = document.getElementById('random-bg');

const bgChange = () => {
    const color = button.getAttribute('data-color');
    document.body.setAttribute("style", `background-color: ${color};`);
}
    
button.addEventListener('click', bgChange);


let interval;
let rndChange = true;
const randomBgChange = () => {
    const button = document.getElementById('random-bg');
    const colors = ['red', 'blue', 'green', 'orange'];
    if (rndChange) {
        interval = setInterval(() => {
            button.textContent = 'Остановить смену фона';
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.setAttribute("style", `background-color: ${randomColor};`);
        }, 2000);
        rndChange = false;
    } else {
      clearInterval(interval);
      button.textContent = 'Продолжить смену фона';
      rndChange = true;
    }
  }

  rndButton.addEventListener('click',randomBgChange);