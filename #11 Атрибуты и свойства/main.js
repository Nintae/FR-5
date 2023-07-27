const elem = document.getElementById('change-bg');
const value = elem.getAttribute('data-color');
const body = document.querySelector('body')
const backgroundColor = body.style

function buttonClickHandler() {
    // backgroundColor.cssText = `background-color: ${value};`
    body.setAttribute("style", `background-color: ${value};`)
}

elem.addEventListener("click", buttonClickHandler);

const colors = ['red', "black", `${value}` , 'blue', 'green', 'orange'];

function RandomBackColor() {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    body.setAttribute("style", `background-color: ${randomColor};`)
}

const intervalId = setInterval(RandomBackColor, 2000);