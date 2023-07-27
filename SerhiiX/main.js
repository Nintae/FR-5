const changeBg = document.getElementById('change-bg');
const returnBg = document.getElementById('return-bg');
const body = document.body;

function changeBackground() {
  const value = changeBg.getAttribute('data-color');
  body.setAttribute('style', `background-color: ${value}`);
}

function returnBackground() {
  const value2 = returnBg.getAttribute('data-color');
  body.setAttribute('style', `background-color: ${value2}`);
}

const colors = ['green', 'black', 'yellow', 'white', 'red', 'blue'];

let timerId = setInterval(() => {
  for (let i = 0; i < colors.length; i++) {
    body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  }
}, 2000);
