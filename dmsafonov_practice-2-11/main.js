const colorButton = document.getElementById('colorButton');
const randomButton = document.getElementById('randomButton');
const body = document.getElementById('body');
const colors = ['red', 'blue', 'green', 'orange'];

function switchColor() {
    body.style.backgroundColor = colorButton.getAttribute('data-color');
}
function switchRandom() {
    setInterval(() => {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        body.style.backgroundColor = randomColor;
    }, 2000)
}

colorButton.addEventListener('click', switchColor)
randomButton.addEventListener('click', switchRandom)