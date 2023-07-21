document.addEventListener("DOMContentLoaded", function contentDOM() {
  console.log(document.body);
});

for (const node of document.body.childNodes) {
  console.log(node);
}

const nodes = Array.from(document.body.childNodes);
console.log(nodes);
nodes.forEach((el) => console.log(el));

const TopicElement = document.getElementById("Topic");
console.log(TopicElement.textContent);

const pElement = document.querySelectorAll("p");
for (const element of pElement) {
  console.log(element.innerHTML);
}

const liElement = document.getElementById("Topic");
console.log(liElement.textContent);
