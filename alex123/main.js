const elem = document.getElementById('change-bg');
console.log(elem)
const color = elem.getAttribute('data-color')
console.log(color)

let toggle = false;
elem.addEventListener('click', () => {
  toggle = !toggle
  if (toggle) {
    document.body.style.backgroundColor = color
    // return
  } else {
    document.body.style.backgroundColor = ''
    // return
  }
  
})

const toggleBg = document.querySelector('.toggle-bg')
let onOff = false;
let timerId
toggleBg.addEventListener('click', () => {
  onOff = !onOff
  if (onOff) {
    timerId = setInterval(function () {
      const colors = ['red', 'blue', 'green', 'orange', 'yellow',
        '#535', '#65fa17', '#61e7c0'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)]
      console.log(randomColor)
      document.body.style.backgroundColor = randomColor
    }, 2000)
  } else {
    clearInterval(timerId)
    document.body.style.backgroundColor = ''
  }
})
//
// 
// 
const element = document.getElementById('my-class')
console.log(element)
const value = element.getAttribute('data-value')
console.log(value)
const text = element.textContent;
console.log(text)

const bgColor = element.style.backgroundColor
console.log(bgColor)

element.setAttribute('data-value', '111')
const value2 = element.getAttribute('data-value')
console.log(value2)

let element2 = document.querySelector('.my-class ')
console.log(element2);
// element2.className = 'new-class'
console.log(element2)

element2.classList.add('new-class')
element2.classList.remove('my-class')
element2.classList.toggle('second')
console.log(element2.classList.contains('new-class'))
console.log(element2.classList.contains('my-class'))
console.log(element2.classList.contains('second'))
element2.classList.toggle('second')
console.log(element2.classList.contains('second'))

element2.style.backgroundColor = 'green'
element2.style.height = '100px'

let styles = getComputedStyle(element2)
console.log(styles)
console.log(styles.backgroundColor)
console.log(styles.height)