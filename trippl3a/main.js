const input = document.querySelector('#login')
const button = document.querySelector('button')
const paragraph = document.querySelector('div > p:last-child')
const paragraphs = document.querySelectorAll('div > p')

console.log(input)
console.log(button)
console.log(paragraph)
paragraphs.forEach(el => console.log(el))