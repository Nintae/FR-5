'use strict';
const changeColorButton = document.getElementById('change-bg');
const randomColorButton = document.getElementById('random-change-bg');
const BG_COLOR = changeColorButton.getAttribute('data-color');
const colors = ['red', 'blue', 'green', 'orange', 'yellow', 'pink', 'purple', 'black', 'white'];

let isChanged = false;
let intervalId;
let isIntervalRunning = false;
let currentColor;

changeColorButton.textContent = 'Изменить фон на ' + BG_COLOR;
randomColorButton.textContent = 'Рандомная смена фона каждые 2 сек';

changeColorButton.addEventListener('click', () => {
	if (!isChanged) {
		document.body.bgColor = BG_COLOR;
		changeColorButton.textContent = 'Вернуть white';
		randomColorButton.textContent = `Рандомная смена фона каждые 2 сек / ${BG_COLOR} =>`;
		isChanged = true;
	} else {
		document.body.bgColor = 'white';
		changeColorButton.textContent = 'Изменить фон на ' + BG_COLOR;
		randomColorButton.textContent = `Рандомная смена фона каждые 2 сек / ${document.body.bgColor} =>`;
		isChanged = false;
	}
})

function randomColorChange() {
	let randomColor;
	randomColor = colors[Math.floor(Math.random() * colors.length)];
	document.body.bgColor = randomColor;
	return randomColor;
}

randomColorButton.addEventListener('click', () => {
	if (isIntervalRunning) {
		randomColorButton.textContent = 'Рандомная смена фона каждые 2 сек';
		clearInterval(intervalId);
		isIntervalRunning = false;
	} else {
		intervalId = setInterval(() => {
			currentColor = randomColorChange();
			randomColorButton.textContent = `<= название цвета там ;) / Остановить`;
			isChanged = true;
			changeColorButton.textContent = 'Вернуть white / Цвет фона: ' + currentColor;
		}, 2000);
		isIntervalRunning = true;
	}
});