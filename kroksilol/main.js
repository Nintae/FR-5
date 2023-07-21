console.log(document.body);

for (const node of document.body.childNodes) {
    console.log(node); // все узлы из коллекции
  }

const nodes = Array.from(document.body.childNodes);
console.log(nodes);  
nodes.forEach(el => console.log(el));

const mainParagraphElement = document.getElementById('mainParagraph');
console.log(mainParagraphElement.textContent); // Второй абзац

const pElement = document.querySelectorAll('p');
for (const element of pElement) {
    console.log(element.innerHTML); // "пятый", "five"
  }

const cssElement = document.querySelectorAll('ul');
for (const el of cssElement) {
    console.log(el.innerHTML);
}

const liElement = document.getElementById('magicLi');
console.log(liElement.textContent); // Второй абзац