const button = document.querySelector('.button');
const background = document.querySelector('.background');
const colors = ['red', 'blue', 'green', 'orange'];
const randomColor = colors[Math.floor(Math.random() * colors.length)];
let style = getComputedStyle(background);
let stBc = style.backgroundColor;
console.log(stBc);

function switchBackground() {
    background.style.backgroundColor = 'red';
}

button.addEventListener('click', switchBackground);
button.classList.add('ebat');
console.log(button.classList.contains('ebatb'));