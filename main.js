const nodes = Array.from(document.body.childNodes);
nodes.forEach(node => {console.log(node);})

const body = document.querySelector("body");

let firstChildElement = body.firstChild;
while (firstChildElement.textContent !== "Первый абзац") {
	firstChildElement = firstChildElement.nextSibling;
}
let lastChildElement = body.lastChild;
while (lastChildElement.textContent !== "Третий абзац") {
	lastChildElement = lastChildElement.previousSibling;
}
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