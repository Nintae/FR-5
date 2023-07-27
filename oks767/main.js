// Изменение цвета по клику
const elem = document.getElementById('change-bg');
const bgColor = elem.getAttribute('data-color'); //получаем атрибут с цветом из кнопки
const body = document.querySelector('.body');
elem.addEventListener('click', () => {
  body.style.backgroundColor = bgColor; //устанавливаем цвет фона по клику на кнопку
});
// Создать функцию, которая будет менять цвет фона страницы каждые 2 секунды на случайный цвет из заранее определенного списка
const red = 'red';
const blue = 'blue';
const green = 'green';
const orange = 'orange';
let i = 0;

const changeColor = () => {
  const colors = [red, blue, orange, green];
  body.style.backgroundColor = colors[i];
  i = (i + 1) % colors.length;
};
setInterval(changeColor, 2000);
