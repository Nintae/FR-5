const input = document.getElementById('INPUT');
console.log(input);
const button = document.getElementById('BUTTON');
console.log(button.textContent); // посмотреть разницу
console.log(button.innerHTML); // посмотреть разницу

const DIV = document.querySelectorAll('div > p:last-child');
for (const p of DIV) {
    console.log(p.innerHTML);
}