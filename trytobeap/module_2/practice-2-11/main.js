let body = document.body;
let backgroundColor = body.style.backgroundColor;
let button = document.getElementById('change-bg')

let styles = getComputedStyle(body);
console.log(styles.backgroundColor);

const colors = ['red', 'blue', 'green', 'orange', 'magenta', 'black', 'brown'];
let randomColor;


// function changeBackgroundColor(colors, randomColor) {
//   randomColor = colors[Math.floor(Math.random() * colors.length)];

//   body.style.backgroundColor = randomColor;

//   console.log(`randomColor - ${randomColor}`);
//   console.log(styles.backgroundColor);
// }

button.addEventListener('click', () => {
  randomColor = colors[Math.floor(Math.random() * colors.length)];

  body.style.backgroundColor = randomColor;

  console.log(`randomColor - ${randomColor}`);
  console.log(styles.backgroundColor);
  console.log('\n');
});