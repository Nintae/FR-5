const body = document.body;
const colorChangeButton = document.getElementById('change-bg');
const colorChangeToRandomButton = document.getElementById('random-change');
const color = colorChangeButton.getAttribute('data-color');

const colors = ['red', 'blue', 'green', 'orange'];

function changeColor() {
    body.setAttribute('style', `background-color: ${color}`);
}

colorChangeButton.addEventListener('click', changeColor);


function changeToRandomColor() {
    setInterval( ()=> {
    randomColor = colors[Math.floor(Math.random() * colors.length)];
    body.setAttribute('style', `background-color: ${randomColor}`);
    }, 2000)
}

colorChangeToRandomButton.addEventListener('click', changeToRandomColor);