// ЗАДАЧА №1:

const button = document.getElementById('change-bg');

function changeColor() {
	const body = document.getElementById('bodyPage');
	let value = button.getAttribute('data-color');
	body.setAttribute('bgcolor', value);
}

button.addEventListener('click', changeColor);

// ЗАДАЧА №2:

let element = document.querySelector('.my-class');
let styles = getComputedStyle(element);
console.log(styles);

