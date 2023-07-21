const nodes = Array.from(document.body.childNodes); // массив из узлов коллекции
nodes.forEach(node => {console.log(node);}) // все узлы из массива коллекции

// Получаем доступ к body
const body = document.body;

// Получаем первый дочерний элемент - firstChild
const firstChildElement = body.firstElementChild;

// Получаем последний дочерний элемент с использованием свойства lastChild
const lastChildElement = body.lastChild.previousElementSibling; // .previousElementSibling из-за скрипта LiveServer

// Можно получить текст элемента из свойства textContent
console.log(firstChildElement.textContent); // Первый абзац
console.log(lastChildElement.textContent); // Третий абзац

const mainParagraphElement = document.getElementById('mainParagraph');
console.log(mainParagraphElement.textContent); // Второй абзац

const elements = document.querySelectorAll("ul > li:last-child");
for (const element of elements) {
	console.log(element.innerHTML); // "пятый", "five"
}

const hoveredElements = document.querySelectorAll(':hover');
console.log(hoveredElements);

let clickCount = 0;
document.addEventListener('click', event => {
	const { target } = event;
	const { textContent } = target;
	if (clickCount >= 5) {
		console.log("Достаточно");
		clickCount = 0;
	} else {
		console.log(textContent);
		clickCount++;
	}
});

const element = document.querySelector("ul > li:last-child");
console.log(element.innerHTML); // "пятый"